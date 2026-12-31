#!/usr/bin/env python3
"""Automated LLM SEO, GEO & AI Visibility Auditor for nuclide-research.com (Researching LLMs with GEM).

Pure Python 3 standard library. Validates the 3 clean routes, Schema.org JSON-LD,
anti-cloaking compliance, 9-AI-bot robots.txt, sitemap.xml, llms.txt, llms-full.txt,
and zero legacy content bleed.
"""

from __future__ import annotations

import argparse
import html.parser
import json
from pathlib import Path
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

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

EXPECTED_LOCAL_ROUTES = (
    "index.html",
    "research/index.html",
    "gem/index.html",
)

REQUIRED_CANONICAL_IDS = (
    "https://www.nuclide-research.com/#organization",
    "https://www.nuclide-research.com/#person",
    "https://www.nuclide-research.com/#website",
)

REQUIRED_OMR_TOKENS = (
    "Operational-Metacognition-Research",
    "LLM-Research-Dashboard",
    "conformal-llm-routing",
    "0.9688",
    "0.9588",
    "0.7809",
    "0.9991",
    "0.9992",
    "nemotron-3-nano:4b",
    "faster-whisper-base.en",
    "medgemma2:latest",
    "Rostlab/prot_bert",
    "amazon/chronos-t5-small",
    "NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1",
    "MIT/ast-finetuned-audioset-10-10-0.4593",
    "gem-tinyllama-f16lora-v2:latest",
    "2.7.0",
    "F28",
    "Entry 027",
    "Entry 030",
    "0.9182",
    "0823ddad",
    "d8d4c034",
    "0.7899",
    "4649d98e",
    "0.7786",
    "Frontal-Lobe",
    "https://papers.nuclide-research.com/",
)

LEGACY_BLEED_RE = re.compile(
    r"(?:CVE-2026-|ICSA-25-140-11|210\s+(?:verified\s+)?certifications|537\s+redacted|Dorothy\s+3D|SafeConvert|maison-zoe-hardware|Kevlar\s*&\s*CEROTTO|LabVIEW\s+8\.2|Versal\s+xcvp1802|\bRXVM\b|GEM\s+Dashboard)",
    re.IGNORECASE,
)

LIVE_WWW_ENDPOINTS = (
    ("www_home", "https://www.nuclide-research.com/"),
    ("www_research", "https://www.nuclide-research.com/research"),
    ("www_gem", "https://www.nuclide-research.com/gem"),
    ("www_robots", "https://www.nuclide-research.com/robots.txt"),
    ("www_sitemap", "https://www.nuclide-research.com/sitemap.xml"),
    ("www_llms", "https://www.nuclide-research.com/llms.txt"),
    ("www_llms_full", "https://www.nuclide-research.com/llms-full.txt"),
)


class NonJsExtractor(html.parser.HTMLParser):
    SKIP_TAGS = {"script", "style", "noscript", "svg"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.in_title = False
        self.in_h1 = False
        self.title_chunks: list[str] = []
        self.h1_chunks: list[str] = []
        self.h1_list: list[str] = []
        self.text_chunks: list[str] = []
        self.tag_counts: dict[str, int] = {}
        self.metas: dict[str, list[str]] = {}
        self.links: list[dict[str, str]] = []
        self.comments: list[str] = []
        self.cloaking_hits: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        self.tag_counts[t] = self.tag_counts.get(t, 0) + 1
        amap = {k.lower(): (v or "") for k, v in attrs}
        if t in self.SKIP_TAGS:
            self.skip_depth += 1
        if t == "title":
            self.in_title = True
        if t == "h1":
            self.in_h1 = True
            self.h1_chunks = []
        if t == "meta":
            key = (amap.get("name") or amap.get("property") or amap.get("http-equiv") or "").lower()
            val = amap.get("content", "")
            if key:
                self.metas.setdefault(key, []).append(val)
        elif t == "link":
            self.links.append(amap)

        st = amap.get("style", "")
        if st and re.search(
            r"(?:display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0\b|font-size\s*:\s*0(?:\D|$)|left\s*:\s*-\d{4}px)",
            st,
            re.IGNORECASE,
        ):
            self.cloaking_hits.append(f"<{t} style={st[:80]!r}>")

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t in self.SKIP_TAGS and self.skip_depth > 0:
            self.skip_depth -= 1
        if t == "title":
            self.in_title = False
        if t == "h1" and self.in_h1:
            self.in_h1 = False
            self.h1_list.append(" ".join("".join(self.h1_chunks).split()))

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_chunks.append(data)
        if self.in_h1:
            self.h1_chunks.append(data)
        if self.skip_depth == 0:
            self.text_chunks.append(data)

    def handle_comment(self, data: str) -> None:
        s = data.strip()
        if len(s) > 220:
            self.comments.append(s[:120])


def inspect_html(html_text: str, label: str) -> dict[str, object]:
    ext = NonJsExtractor()
    ext.feed(html_text)
    ext.close()

    plain = " ".join(" ".join(ext.text_chunks).split())
    words = [w for w in re.findall(r"[A-Za-z0-9_+#.-]+", plain) if w]

    open_scripts = len(re.findall(r"<script\b[^>]*>", html_text, re.IGNORECASE))
    close_scripts = len(re.findall(r"</script>", html_text, re.IGNORECASE))
    script_balanced = open_scripts == close_scripts

    jsonld_blocks: list[dict[str, object]] = []
    jsonld_errors: list[str] = []
    found_types: set[str] = set()
    found_ids: set[str] = set()

    def _collect_graph(node: object) -> None:
        if isinstance(node, dict):
            t = node.get("@type")
            if isinstance(t, str):
                found_types.add(t)
            elif isinstance(t, list):
                for item in t:
                    if isinstance(item, str):
                        found_types.add(item)
            nid = node.get("@id")
            if isinstance(nid, str):
                found_ids.add(nid)
            for v in node.values():
                _collect_graph(v)
        elif isinstance(node, list):
            for item in node:
                _collect_graph(item)

    for idx, m in enumerate(
        re.finditer(r'<script\b([^>]*)>([\s\S]*?)</script>', html_text, re.IGNORECASE)
    ):
        attrs, body = m.group(1), m.group(2)
        if re.search(r'type=["\']application/ld\+json["\']', attrs, re.IGNORECASE):
            if "</script" in body.lower():
                jsonld_errors.append(f"{label} jsonld#{idx}: raw </script inside JSON-LD")
            try:
                parsed = json.loads(body)
                if parsed.get("@context") != "https://schema.org":
                    jsonld_errors.append(f"{label} jsonld#{idx}: missing @context=https://schema.org")
                _collect_graph(parsed)
                jsonld_blocks.append({"index": idx, "bytes": len(body.encode("utf-8"))})
            except Exception as exc:
                jsonld_errors.append(f"{label} jsonld#{idx}: JSON parse error ({exc})")

    llms_alt = next(
        (
            lnk.get("href", "")
            for lnk in ext.links
            if lnk.get("rel", "").lower() == "alternate" and "llms" in lnk.get("href", "").lower()
        ),
        "",
    )

    naming_errors: list[str] = []
    if "\u2014" in html_text or ("&" + "mdash;") in html_text.lower():
        naming_errors.append(f"{label}: U+2014 em dash detected")
    m_bleed = LEGACY_BLEED_RE.search(html_text)
    if m_bleed:
        naming_errors.append(f"{label}: forbidden legacy or naming token detected ({m_bleed.group(0)!r})")

    return {
        "label": label,
        "bytes": len(html_text.encode("utf-8")),
        "title": " ".join("".join(ext.title_chunks).split()),
        "llms_alternate": llms_alt,
        "has_constitutional": "zoe-constitutional" in ext.metas,
        "word_count": len(words),
        "h1_count": len(ext.h1_list),
        "h1_first": ext.h1_list[0] if ext.h1_list else "",
        "main_count": ext.tag_counts.get("main", 0),
        "details_count": ext.tag_counts.get("details", 0),
        "figcaption_count": ext.tag_counts.get("figcaption", 0),
        "script_balanced": script_balanced,
        "jsonld_count": len(jsonld_blocks),
        "jsonld_types": sorted(found_types),
        "jsonld_ids": sorted(found_ids),
        "jsonld_errors": jsonld_errors,
        "anti_cloaking_hits": ext.cloaking_hits,
        "suspicious_long_comments": len(ext.comments),
        "naming_errors": naming_errors,
        "_plain_text": plain,
    }


def audit_local(repo_root: Path) -> dict[str, object]:
    errors: list[str] = []
    routes: list[dict[str, object]] = []

    for rel in EXPECTED_LOCAL_ROUTES:
        fp = repo_root / rel
        if not fp.is_file():
            errors.append(f"Missing route: {rel}")
            continue
        info = inspect_html(fp.read_text(encoding="utf-8"), rel)
        plain_text = str(info.pop("_plain_text", ""))
        routes.append(info)
        if not info["script_balanced"]:
            errors.append(f"{rel}: unbalanced <script> tags")
        if info["jsonld_count"] < 1:
            errors.append(f"{rel}: missing JSON-LD")
        errors.extend(info["jsonld_errors"])  # type: ignore[arg-type]
        errors.extend(info["naming_errors"])  # type: ignore[arg-type]
        if info["anti_cloaking_hits"]:
            errors.append(f"{rel}: CSS-hidden anti-cloaking hit {info['anti_cloaking_hits']}")
        if info["suspicious_long_comments"]:
            errors.append(f"{rel}: oversized HTML comment prose detected")
        if info["h1_count"] != 1:
            errors.append(f"{rel}: expected 1 <h1>, got {info['h1_count']}")
        if info["main_count"] != 1:
            errors.append(f"{rel}: expected 1 <main>, got {info['main_count']}")
        if not info["llms_alternate"]:
            errors.append(f"{rel}: missing <link rel='alternate' ... llms.txt>")
        for cid in REQUIRED_CANONICAL_IDS:
            if cid not in info["jsonld_ids"]:  # type: ignore[operator]
                errors.append(f"{rel}: missing canonical @id {cid}")
        if rel == "research/index.html":
            if int(info["figcaption_count"]) < 3:  # type: ignore[arg-type]
                errors.append(f"{rel}: expected >= 3 <figcaption> elements backing SVG benchmark charts, got {info['figcaption_count']}")
            for tok in ("Entry 051", "Entry 050", "Entry 040", "Entry 039", "Entry 038", "Entry 037", "Entry 036", "Entry 035", "Entry 034", "Entry 033", "Entry 032", "Entry 031", "Entry 030", "Entry 029", "Entry 028", "Entry 027", "Entry 026", "Entry 025", "Model Research Registry", "F1-F50", "F1-F43", "F1-F42", "5c58a856", "e67419ae", "4aa116b6", "99fe7b54", "cd9719cf", "4ae493c7", "9709e53f", "11acdec9", "39256508", "9f06feca", "0a06f73c", "90f680d2", "d8d4c034", "4649d98e", "0.7899", "0.7786", "e718d577", "0.9688", "0.9588", "0.7809", "0.9991", "0.9992", "0.9475", "0.9182", "91.5%", "9.0%", "2a6dd962", "9052b54e", "0823ddad", "123/200", "nemotron-3-nano:4b", "Rostlab/prot_bert", "TexasInstruments/YOLO26-Detection", "GEM-Zero", "DRI-Bench", "SyncGEM", "HexNet-DRI", "GEM-Proof", "Claire v1", "atau-proxy", "VisorBishop", "VisorGraph", "visorbait"):
                if tok not in plain_text:
                    errors.append(f"{rel}: non-SVG/non-JS plain text missing {tok!r}")
        elif rel == "gem/index.html":
            for tok in ("v2.7.0", "63,766.4"):
                if tok not in plain_text:
                    errors.append(f"{rel}: non-SVG/non-JS plain text missing {tok!r}")

    discovery: dict[str, object] = {}
    for rel in ("robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "nuclide-indexnow-2026-4a9c7e1b8f0d.txt"):
        fp = repo_root / rel
        exists = fp.is_file()
        size = fp.stat().st_size if exists else 0
        discovery[rel] = {"exists": exists, "bytes": size}
        if not exists or size == 0:
            errors.append(f"Missing or empty discovery asset: {rel}")
        else:
            raw = fp.read_text(encoding="utf-8")
            m_bleed = LEGACY_BLEED_RE.search(raw)
            if m_bleed:
                errors.append(f"{rel}: forbidden legacy or naming token ({m_bleed.group(0)!r})")

    rob_fp = repo_root / "robots.txt"
    if rob_fp.is_file():
        rob_txt = rob_fp.read_text(encoding="utf-8")
        missing_bots = [b for b in AI_BOTS if f"User-agent: {b}" not in rob_txt]
        if missing_bots:
            errors.append(f"robots.txt missing AI bot stanzas: {missing_bots}")
        if "Sitemap: https://papers.nuclide-research.com/sitemap.xml" not in rob_txt:
            errors.append("robots.txt missing papers.nuclide-research.com sitemap directive")

    sm_fp = repo_root / "sitemap.xml"
    if sm_fp.is_file():
        root = ET.fromstring(sm_fp.read_text(encoding="utf-8"))
        locs = [e.text for e in root.iter() if e.tag.endswith("loc") and e.text]
        lastmods = [e.text for e in root.iter() if e.tag.endswith("lastmod") and e.text]
        discovery["sitemap_urls"] = len(locs)
        if len(locs) != 3 or len(lastmods) != 3:
            errors.append(f"sitemap.xml expected 3 OMR+GEM routes, got locs={len(locs)}, lastmods={len(lastmods)}")

    llms_full_fp = repo_root / "llms-full.txt"
    if llms_full_fp.is_file():
        lf = llms_full_fp.read_text(encoding="utf-8")
        missing_toks = [t for t in REQUIRED_OMR_TOKENS if t not in lf]
        if missing_toks:
            errors.append(f"llms-full.txt missing OMR/GEM tokens: {missing_toks}")

    worker_fp = repo_root / "workers/ai_visibility_edge.js"
    wrangler_fp = repo_root / "workers/wrangler.toml"
    discovery["cloudflare_worker_ready"] = worker_fp.is_file() and wrangler_fp.is_file()
    if not discovery["cloudflare_worker_ready"]:
        errors.append("Missing workers/ai_visibility_edge.js or workers/wrangler.toml")

    return {
        "repo_root": str(repo_root),
        "routes_checked": len(routes),
        "routes": routes,
        "discovery": discovery,
        "errors": errors,
        "ok": len(errors) == 0,
    }


def fetch_url(url: str, user_agent: str, timeout: float = 15.0) -> dict[str, object]:
    t0 = time.perf_counter()
    req = urllib.request.Request(url, headers={"User-Agent": user_agent})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
            return {"url": url, "status": resp.status, "bytes": len(raw), "ttfb_ms": round((time.perf_counter() - t0) * 1000.0, 1)}
    except urllib.error.HTTPError as exc:
        return {"url": url, "status": exc.code, "bytes": 0, "ttfb_ms": round((time.perf_counter() - t0) * 1000.0, 1)}
    except Exception as exc:
        return {"url": url, "status": 0, "error": str(exc), "ttfb_ms": round((time.perf_counter() - t0) * 1000.0, 1)}


def audit_live() -> dict[str, object]:
    ua = "OAI-SearchBot/1.0 (+https://openai.com/searchbot)"
    endpoints = {key: fetch_url(url, ua) for key, url in LIVE_WWW_ENDPOINTS}
    errors = [
        f"Live endpoint {k} returned HTTP {endpoints[k]['status']}"
        for k in ("www_home", "www_research", "www_gem")
        if endpoints[k]["status"] != 200
    ]
    return {"endpoints": endpoints, "errors": errors, "ok": len(errors) == 0}


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit LLM SEO, GEO & AI Visibility for nuclide-research.com (OMR + GEM).")
    ap.add_argument("--repo-root", default=str(REPO_ROOT_DEFAULT))
    ap.add_argument("--live", action="store_true")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--fail-on-error", action="store_true")
    args = ap.parse_args()

    local_rep = audit_local(Path(args.repo_root))
    report: dict[str, object] = {"local": local_rep}
    overall_ok = bool(local_rep["ok"])
    if args.live:
        live_rep = audit_live()
        report["live"] = live_rep
        overall_ok = overall_ok and bool(live_rep["ok"])
    report["ok"] = overall_ok

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"LOCAL AUDIT: routes={local_rep['routes_checked']} ok={local_rep['ok']} errors={len(local_rep['errors'])}")
        for r in local_rep["routes"]:  # type: ignore[index]
            print(
                f"  - {r['label']:<22} words={r['word_count']:>5} h1={r['h1_count']} "
                f"jsonld={r['jsonld_count']} cloaking={len(r['anti_cloaking_hits'])} types={','.join(r['jsonld_types'])}"
            )
        if local_rep["errors"]:
            for e in local_rep["errors"]:  # type: ignore[index]
                print(f"  ! {e}", file=sys.stderr)
    return 1 if (args.fail_on_error and not overall_ok) else 0


if __name__ == "__main__":
    raise SystemExit(main())
