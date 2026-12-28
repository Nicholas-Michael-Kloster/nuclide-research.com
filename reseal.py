#!/usr/bin/env python3
"""Deterministic integrity manifest and security audit resealer for nuclide-research.com.

Pure Python 3 standard library implementation. Generates integrity.json and
SHA256SUMS.site matching the SHA-384 binary Merkle tree specification.
"""

from __future__ import annotations

import base64
import datetime
import hashlib
import html.parser
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
EXCLUDED_DIRS = {".git", ".agents", ".wrangler", "tests", "node_modules", "__pycache__", "raw", "edge-assets"}
EXCLUDED_FILES = {"integrity.json", "SHA256SUMS.site", "GEMINI.md", "AGENTS.md"}
TEXT_AUDIT_EXTS = {".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml", ".py", ".md", ".txt"}


class HtmlPolicyInspector(html.parser.HTMLParser):
    """Inspects HTML tags for inline <style>, style= attributes, and on*= handlers."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=False)
        self.has_style_tag = False
        self.inline_styles: list[str] = []
        self.inline_handlers: list[str] = []
        self.csp_values: list[str] = []
        self.external_refs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag_l = tag.lower()
        if tag_l == "style":
            self.has_style_tag = True
        attr_map: dict[str, str] = {}
        for name, val in attrs:
            lname = name.lower()
            sval = val or ""
            attr_map[lname] = sval
            if lname == "style":
                self.inline_styles.append(tag_l)
            elif lname.startswith("on") and len(lname) > 2:
                self.inline_handlers.append(f"{tag_l}[{lname}]")
            if tag_l in ("script", "link", "img", "iframe", "source") and lname in ("src", "href"):
                url = sval.strip()
                if re.match(r"^https?://", url, re.IGNORECASE) and not url.lower().startswith(
                    ("https://nuclide-research.com", "https://www.nuclide-research.com")
                ):
                    self.external_refs.append(f"{tag_l}[{lname}={url}]")
        if tag_l == "meta":
            equiv = attr_map.get("http-equiv", "").strip().lower()
            if equiv == "content-security-policy" and attr_map.get("content"):
                self.csp_values.append(attr_map["content"])


def collect_site_files(root: Path) -> list[Path]:
    files: list[Path] = []
    for item in root.rglob("*"):
        if not item.is_file():
            continue
        rel = item.relative_to(root)
        if any(part in EXCLUDED_DIRS for part in rel.parts):
            continue
        if rel.as_posix() in EXCLUDED_FILES:
            continue
        files.append(item)
    files.sort(key=lambda p: p.relative_to(root).as_posix())
    return files


def compute_merkle_root_sha384(entries: list[dict[str, object]]) -> str:
    if not entries:
        return hashlib.sha384(b"nuclide-site-empty/v1").hexdigest()
    level: list[bytes] = []
    for entry in entries:
        leaf_payload = f"nuclide-site-leaf/v1\n{entry['path']}\n{entry['sha384']}".encode("utf-8")
        level.append(hashlib.sha384(leaf_payload).digest())
    node_prefix = b"nuclide-site-node/v1:"
    while len(level) > 1:
        if len(level) % 2 == 1:
            level.append(level[-1])
        next_level: list[bytes] = []
        for idx in range(0, len(level), 2):
            next_level.append(hashlib.sha384(node_prefix + level[idx] + level[idx + 1]).digest())
        level = next_level
    return level[0].hex()


def audit_security(root: Path, files: list[Path]) -> dict[str, object]:
    csp_checked: list[str] = []
    csp_missing: list[str] = []
    external_cdn_refs: list[str] = []
    inline_handlers: list[str] = []
    inline_styles: list[str] = []
    inline_style_tags: list[str] = []
    em_dash_files: list[str] = []

    for fpath in files:
        rel = fpath.relative_to(root).as_posix()
        ext = fpath.suffix.lower()
        if ext in TEXT_AUDIT_EXTS:
            raw_text = fpath.read_text(encoding="utf-8", errors="replace")
            if "\u2014" in raw_text or ("&" + "mdash;") in raw_text.lower():
                em_dash_files.append(rel)

        if ext != ".html":
            continue

        html_text = fpath.read_text(encoding="utf-8", errors="replace")
        inspector = HtmlPolicyInspector()
        inspector.feed(html_text)
        inspector.close()

        has_strict_csp = any(
            ("default-src 'self'" in csp and "script-src 'self'" in csp and "style-src 'self'" in csp)
            for csp in inspector.csp_values
        )
        if has_strict_csp:
            csp_checked.append(rel)
        else:
            csp_missing.append(rel)

        for ext_ref in inspector.external_refs:
            external_cdn_refs.append(f"{rel}: {ext_ref}")

        for h in inspector.inline_handlers:
            inline_handlers.append(f"{rel}: {h}")
        for s in inspector.inline_styles:
            inline_styles.append(f"{rel}: {s}")
        if inspector.has_style_tag:
            inline_style_tags.append(rel)

    passed = (
        len(csp_missing) == 0
        and len(external_cdn_refs) == 0
        and len(inline_handlers) == 0
        and len(inline_styles) == 0
        and len(inline_style_tags) == 0
        and len(em_dash_files) == 0
    )

    return {
        "external_cdn_refs": external_cdn_refs,
        "inline_event_handlers": inline_handlers,
        "inline_styles": inline_styles,
        "inline_style_tags": inline_style_tags,
        "advisory_legacy_inline_handlers": [],
        "em_dash_files": em_dash_files,
        "csp_checked_pages": sorted(csp_checked),
        "csp_missing_pages": sorted(csp_missing),
        "passed": passed,
    }


def reseal(root: Path = REPO_ROOT) -> int:
    files = collect_site_files(root)
    entries: list[dict[str, object]] = []
    sha256_lines: list[str] = []

    for fpath in files:
        rel = fpath.relative_to(root).as_posix()
        raw = fpath.read_bytes()
        digest_256 = hashlib.sha256(raw).hexdigest()
        digest_384_raw = hashlib.sha384(raw).digest()
        digest_384_hex = digest_384_raw.hex()
        sri = "sha384-" + base64.b64encode(digest_384_raw).decode("ascii")
        entries.append({
            "path": rel,
            "size_bytes": len(raw),
            "sha256": digest_256,
            "sha384": digest_384_hex,
            "sri": sri,
        })
        sha256_lines.append(f"{digest_256}  {rel}")

    merkle_root = compute_merkle_root_sha384(entries)
    audit = audit_security(root, files)
    now_utc = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    manifest = {
        "contract": "nuclide-site-integrity/v1",
        "site_name": "nuclide-research.com",
        "generated_at": now_utc,
        "hash_algorithm": "SHA-384",
        "file_count": len(entries),
        "merkle_root_sha384": merkle_root,
        "security_audit": audit,
        "files": entries,
    }

    (root / "integrity.json").write_text(
        json.dumps(manifest, indent=2) + "\n",
        encoding="utf-8",
    )
    (root / "SHA256SUMS.site").write_text(
        "\n".join(sha256_lines) + "\n",
        encoding="utf-8",
    )

    print(f"Resealed {len(entries)} files | Merkle SHA-384: {merkle_root[:24]}...")
    print(f"CSP checked pages: {len(audit['csp_checked_pages'])} | passed={audit['passed']}")
    if not audit["passed"]:
        print("Security audit failures:", json.dumps(audit, indent=2), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(reseal())
