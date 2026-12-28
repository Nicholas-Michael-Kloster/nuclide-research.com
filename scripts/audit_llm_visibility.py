#!/usr/bin/env python3
"""Automated AI Visibility, JSON-LD, and Hygiene Auditor for nuclide-research.com."""

from __future__ import annotations

import argparse
import html.parser
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

REPO_ROOT_DEFAULT = Path(__file__).resolve().parent.parent

AI_BOTS = (
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Applebot-Extended",
)

EXPECTED_LOCAL_ROUTES = ("index.html", "gem/index.html", "research/index.html")
REQUIRED_CANONICAL_IDS = (
    "https://www.nuclide-research.com/#organization",
    "https://www.nuclide-research.com/#person",
    "https://www.nuclide-research.com/#website",
)


class SimpleExtractor(html.parser.HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.h1_count = 0
        self.main_count = 0
        self.metas: dict[str, list[str]] = {}
        self.links: list[dict[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        amap = {k.lower(): (v or "") for k, v in attrs}
        if t == "h1":
            self.h1_count += 1
        elif t == "main":
            self.main_count += 1
        elif t == "meta":
            k = (amap.get("name") or amap.get("property") or amap.get("http-equiv") or "").lower()
            if k:
                self.metas.setdefault(k, []).append(amap.get("content", ""))
        elif t == "link":
            self.links.append(amap)


def audit_local(repo_root: Path) -> dict[str, object]:
    errors: list[str] = []
    for rel in EXPECTED_LOCAL_ROUTES:
        fp = repo_root / rel
        if not fp.is_file():
            errors.append(f"Missing route: {rel}")
            continue
        raw = fp.read_text(encoding="utf-8")
        ext = SimpleExtractor()
        ext.feed(raw)
        ext.close()
        if ext.h1_count != 1:
            errors.append(f"{rel}: expected 1 <h1>, got {ext.h1_count}")
        if ext.main_count != 1:
            errors.append(f"{rel}: expected 1 <main>, got {ext.main_count}")
        if "zoe-constitutional" not in ext.metas:
            errors.append(f"{rel}: missing zoe-constitutional meta")
        if "\u2014" in raw:
            errors.append(f"{rel}: U+2014 em dash detected")
        if "buy.nuclide-research.com" in raw.lower():
            errors.append(f"{rel}: forbidden commercial portal URL detected")

        found_ids: set[str] = set()
        for m in re.finditer(r'<script[^>]*type="application/ld\+json"[^>]*>([\s\S]*?)</script>', raw):
            try:
                parsed = json.loads(m.group(1))
                for node in parsed.get("@graph", []):
                    if isinstance(node, dict) and isinstance(node.get("@id"), str):
                        found_ids.add(node["@id"])
            except Exception as exc:
                errors.append(f"{rel}: invalid JSON-LD ({exc})")
        for cid in REQUIRED_CANONICAL_IDS:
            if cid not in found_ids:
                errors.append(f"{rel}: missing canonical @id {cid}")

    for rel in ("robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "nuclide-indexnow-2026-4a9c7e1b8f0d.txt"):
        fp = repo_root / rel
        if not fp.is_file() or fp.stat().st_size == 0:
            errors.append(f"Missing or empty discovery asset: {rel}")
        else:
            txt = fp.read_text(encoding="utf-8")
            if "buy.nuclide-research.com" in txt.lower():
                errors.append(f"{rel}: forbidden commercial portal URL detected")

    rob = (repo_root / "robots.txt").read_text(encoding="utf-8") if (repo_root / "robots.txt").is_file() else ""
    for bot in AI_BOTS:
        if f"User-agent: {bot}" not in rob:
            errors.append(f"robots.txt missing {bot}")

    sm_fp = repo_root / "sitemap.xml"
    if sm_fp.is_file():
        ET.fromstring(sm_fp.read_text(encoding="utf-8"))

    return {"ok": len(errors) == 0, "errors": errors}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo-root", default=str(REPO_ROOT_DEFAULT))
    ap.add_argument("--fail-on-error", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    rep = audit_local(Path(args.repo_root))
    if args.json:
        print(json.dumps(rep, indent=2))
    else:
        print(f"LOCAL AUDIT: ok={rep['ok']} errors={len(rep['errors'])}")
        for e in rep["errors"]:
            print(f"  ! {e}", file=sys.stderr)
    return 1 if (args.fail_on_error and not rep["ok"]) else 0


if __name__ == "__main__":
    raise SystemExit(main())
