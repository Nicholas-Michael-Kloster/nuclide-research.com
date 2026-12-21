#!/usr/bin/env python3
"""Automated LLM SEO, GEO & AI Visibility Auditor for nuclide-research.com and papers.nuclide-research.com.

Simulates non-JS AI crawler ingestion across local build artifacts and (optionally with --live)
live deployed HTTPS endpoints, validating:
  1. Crawlability & 9-AI-bot robots.txt + live User-Agent access
  2. Semantic HTML5 structure, single H1, meta/OG/canonical, and <details>/<summary> FAQs
  3. Schema.org JSON-LD syntax, @context/@type, canonical @id entity lock, dateModified freshness,
     and HTML5 parser safety (zero raw </script inside script blocks, zero unescaped literal <iframe prose)
  4. Anti-Cloaking & retrieval safety compliance (zero CSS-hidden SEO prose or prompt-comment stuffing)
  5. Cross-ecosystem provenance lock across nuclide-research.com, papers-nuclide-research, and llms*.txt
  6. TTFB, payload byte weight, and exact Local-vs-Live parity diagnostics.

Pure Python 3 standard library.
"""

from __future__ import annotations

import argparse
import html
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
PAPERS_DIST_DEFAULT = Path("/home/cowboy/research/papers-nuclide-research/dist")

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
    "portfolio/index.html",
    "projects/index.html",
    "ai-infra/index.html",
    "ablation/index.html",
    "zoe/index.html",
    "research/index.html",
    "equations/index.html",
    "evidence/index.html",
    "capabilities/index.html",
    "about/index.html",
    "certifications/index.html",
)

REQUIRED_CANONICAL_IDS = (
    "https://www.nuclide-research.com/#organization",
    "https://www.nuclide-research.com/#person",
    "https://www.nuclide-research.com/#website",
)

CORE_CVES = (
    "CVE-2026-76420",
    "CVE-2025-4364",
    "CVE-2026-76412",
    "CVE-2026-76413",
    "CVE-2026-76447",
    "CVE-2026-20241",
)

LIVE_WWW_ENDPOINTS = (
    ("www_home", "https://www.nuclide-research.com/"),
    ("www_ablation", "https://www.nuclide-research.com/ablation"),
    ("www_research", "https://www.nuclide-research.com/research"),
    ("www_zoe", "https://www.nuclide-research.com/zoe"),
    ("www_about", "https://www.nuclide-research.com/about"),
    ("www_certifications", "https://www.nuclide-research.com/certifications"),
    ("www_native_papers", "https://www.nuclide-research.com/papers"),
    ("www_native_paper19", "https://www.nuclide-research.com/papers/beyond-the-open-loop-scaling-frontier"),
    ("www_overview", "https://www.nuclide-research.com/overview"),
    ("www_ablation_overview", "https://www.nuclide-research.com/ablation-overview"),
    ("www_zoe_overview", "https://www.nuclide-research.com/zoe-overview"),
    ("www_credentials_overview", "https://www.nuclide-research.com/credentials-overview"),
    ("www_robots", "https://www.nuclide-research.com/robots.txt"),
    ("www_sitemap", "https://www.nuclide-research.com/sitemap.xml"),
    ("www_llms", "https://www.nuclide-research.com/llms.txt"),
    ("www_llms_full", "https://www.nuclide-research.com/llms-full.txt"),
)

LIVE_PAPERS_ENDPOINTS = (
    ("papers_root", "https://papers.nuclide-research.com/"),
    ("papers_paper19", "https://papers.nuclide-research.com/beyond-the-open-loop-scaling-frontier/"),
    ("papers_robots", "https://papers.nuclide-research.com/robots.txt"),
    ("papers_sitemap", "https://papers.nuclide-research.com/sitemap.xml"),
    ("papers_llms", "https://papers.nuclide-research.com/llms.txt"),
    ("papers_llms_full", "https://papers.nuclide-research.com/llms-full.txt"),
    ("papers_indexnow", "https://papers.nuclide-research.com/nuclide-indexnow-2026-4a9c7e1b8f0d.txt"),
)


class NonJsExtractor(html.parser.HTMLParser):
    """Simulates a non-JS LLM HTTP fetcher parsing visible prose, semantics, and metadata."""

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
        self.citation_meta_count = 0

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
                if key.startswith("citation_"):
                    self.citation_meta_count += 1
        elif t == "link":
            self.links.append(amap)

        # Anti-cloaking check on inline styles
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

    # Validate JSON-LD blocks & HTML5 script balance
    open_scripts = len(re.findall(r"<script\b[^>]*>", html_text, re.IGNORECASE))
    close_scripts = len(re.findall(r"</script>", html_text, re.IGNORECASE))
    script_balanced = open_scripts == close_scripts

    jsonld_blocks: list[dict[str, object]] = []
    jsonld_errors: list[str] = []
    found_types: set[str] = set()
    found_ids: set[str] = set()
    has_date_modified = False

    def _collect_graph(node: object) -> None:
        nonlocal has_date_modified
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
            if "dateModified" in node or "datePublished" in node:
                has_date_modified = True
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

    canonical = next((lnk.get("href", "") for lnk in ext.links if lnk.get("rel", "").lower() == "canonical"), "")
    llms_alt = next(
        (
            lnk.get("href", "")
            for lnk in ext.links
            if lnk.get("rel", "").lower() == "alternate" and "llms" in lnk.get("href", "").lower()
        ),
        "",
    )

    naming_errors: list[str] = []
    if re.search(r"\bABL(?:A|\u2200)TION\s+v3\.0\b|\bSuper\s+ABL(?:A|\u2200)TION\b", html_text, re.IGNORECASE):
        naming_errors.append(f"{label}: forbidden ABLATION naming (v3.0 or Super)")
    if "\u2014" in html_text or ("&" + "mdash;") in html_text.lower():
        naming_errors.append(f"{label}: U+2014 em dash detected")

    return {
        "label": label,
        "bytes": len(html_text.encode("utf-8")),
        "title": " ".join("".join(ext.title_chunks).split()),
        "description": (ext.metas.get("description") or [""])[0],
        "canonical": canonical,
        "llms_alternate": llms_alt,
        "og_complete": all(k in ext.metas for k in ("og:title", "og:description", "og:url")),
        "has_constitutional": "zoe-constitutional" in ext.metas,
        "word_count": len(words),
        "h1_count": len(ext.h1_list),
        "h1_first": ext.h1_list[0] if ext.h1_list else "",
        "h2_count": ext.tag_counts.get("h2", 0),
        "main_count": ext.tag_counts.get("main", 0),
        "section_count": ext.tag_counts.get("section", 0),
        "details_count": ext.tag_counts.get("details", 0),
        "iframe_count": ext.tag_counts.get("iframe", 0),
        "citation_meta_count": ext.citation_meta_count,
        "script_balanced": script_balanced,
        "jsonld_count": len(jsonld_blocks),
        "jsonld_types": sorted(found_types),
        "jsonld_ids": sorted(found_ids),
        "has_date_signal": has_date_modified,
        "jsonld_errors": jsonld_errors,
        "anti_cloaking_hits": ext.cloaking_hits,
        "suspicious_long_comments": len(ext.comments),
        "naming_errors": naming_errors,
    }


def audit_local(repo_root: Path, papers_dist: Path) -> dict[str, object]:
    errors: list[str] = []
    warnings: list[str] = []
    routes: list[dict[str, object]] = []

    for rel in EXPECTED_LOCAL_ROUTES:
        fp = repo_root / rel
        if not fp.is_file():
            errors.append(f"Missing route: {rel}")
            continue
        info = inspect_html(fp.read_text(encoding="utf-8"), rel)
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

    # Audit local discovery assets
    discovery: dict[str, object] = {}
    for rel in ("robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "nuclide-indexnow-2026-4a9c7e1b8f0d.txt"):
        fp = repo_root / rel
        exists = fp.is_file()
        size = fp.stat().st_size if exists else 0
        discovery[rel] = {"exists": exists, "bytes": size}
        if not exists or size == 0:
            errors.append(f"Missing or empty discovery asset: {rel}")

    rob_fp = repo_root / "robots.txt"
    if rob_fp.is_file():
        rob_txt = rob_fp.read_text(encoding="utf-8")
        missing_bots = [b for b in AI_BOTS if f"User-agent: {b}" not in rob_txt]
        discovery["robots_missing_ai_bots"] = missing_bots
        if missing_bots:
            errors.append(f"robots.txt missing AI bot stanzas: {missing_bots}")

    sm_fp = repo_root / "sitemap.xml"
    if sm_fp.is_file():
        try:
            root = ET.fromstring(sm_fp.read_text(encoding="utf-8"))
            locs = [e.text for e in root.iter() if e.tag.endswith("loc") and e.text]
            lastmods = [e.text for e in root.iter() if e.tag.endswith("lastmod") and e.text]
            discovery["sitemap_urls"] = len(locs)
            discovery["sitemap_lastmods"] = len(lastmods)
            if len(locs) < 12 or len(lastmods) < 12:
                errors.append(f"sitemap.xml incomplete: locs={len(locs)}, lastmods={len(lastmods)}")
        except Exception as exc:
            errors.append(f"sitemap.xml XML parse error: {exc}")

    # Cross-ecosystem provenance lock
    provenance_checks: dict[str, object] = {}
    llms_full_fp = repo_root / "llms-full.txt"
    papers_idx_fp = papers_dist / "index.html"
    if llms_full_fp.is_file():
        lf = llms_full_fp.read_text(encoding="utf-8")
        missing_cves = [c for c in CORE_CVES if c not in lf]
        provenance_checks["llms_full_missing_cves"] = missing_cves
        if missing_cves:
            errors.append(f"llms-full.txt missing CVEs: {missing_cves}")
    if papers_idx_fp.is_file():
        pinfo = inspect_html(papers_idx_fp.read_text(encoding="utf-8"), "papers/dist/index.html")
        provenance_checks["papers_index_ids"] = pinfo["jsonld_ids"]
        provenance_checks["papers_index_types"] = pinfo["jsonld_types"]
        for cid in REQUIRED_CANONICAL_IDS:
            if cid not in pinfo["jsonld_ids"]:  # type: ignore[operator]
                errors.append(f"papers/dist/index.html missing canonical @id {cid}")
    else:
        warnings.append(f"papers dist not found at {papers_dist}")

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
        "provenance": provenance_checks,
        "errors": errors,
        "warnings": warnings,
        "ok": len(errors) == 0,
    }


def fetch_url(url: str, user_agent: str, timeout: float = 15.0) -> dict[str, object]:
    t0 = time.perf_counter()
    req = urllib.request.Request(url, headers={"User-Agent": user_agent})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            ttfb_ms = round((time.perf_counter() - t0) * 1000.0, 1)
            raw = resp.read()
            total_ms = round((time.perf_counter() - t0) * 1000.0, 1)
            return {
                "url": url,
                "status": resp.status,
                "final_url": resp.geturl(),
                "ttfb_ms": ttfb_ms,
                "total_ms": total_ms,
                "bytes": len(raw),
                "content_type": resp.headers.get("Content-Type", ""),
                "cache_control": resp.headers.get("Cache-Control", ""),
                "x_robots_tag": resp.headers.get("X-Robots-Tag", ""),
                "body": raw.decode("utf-8", errors="replace"),
            }
    except urllib.error.HTTPError as exc:
        ttfb_ms = round((time.perf_counter() - t0) * 1000.0, 1)
        return {
            "url": url,
            "status": exc.code,
            "final_url": url,
            "ttfb_ms": ttfb_ms,
            "total_ms": ttfb_ms,
            "bytes": 0,
            "content_type": exc.headers.get("Content-Type", "") if exc.headers else "",
            "cache_control": exc.headers.get("Cache-Control", "") if exc.headers else "",
            "x_robots_tag": exc.headers.get("X-Robots-Tag", "") if exc.headers else "",
            "body": "",
        }
    except Exception as exc:
        return {
            "url": url,
            "status": 0,
            "error": str(exc),
            "ttfb_ms": round((time.perf_counter() - t0) * 1000.0, 1),
            "total_ms": 0.0,
            "bytes": 0,
            "content_type": "",
            "cache_control": "",
            "x_robots_tag": "",
            "body": "",
        }


def audit_live(local_report: dict[str, object]) -> dict[str, object]:
    ua_default = "OAI-SearchBot/1.0 (+https://openai.com/searchbot)"
    endpoints: dict[str, dict[str, object]] = {}
    live_errors: list[str] = []

    for key, url in (*LIVE_WWW_ENDPOINTS, *LIVE_PAPERS_ENDPOINTS):
        res = fetch_url(url, ua_default)
        body = str(res.pop("body", ""))
        ct = str(res.get("content_type", "")).lower()
        if res["status"] == 200 and "text/html" in ct:
            parsed = inspect_html(body, key)
            res["html_metrics"] = {
                "title": parsed["title"],
                "word_count": parsed["word_count"],
                "h1_count": parsed["h1_count"],
                "h1_first": parsed["h1_first"],
                "iframe_count": parsed["iframe_count"],
                "jsonld_count": parsed["jsonld_count"],
                "citation_meta_count": parsed["citation_meta_count"],
            }
        endpoints[key] = res

    # Required live checks (papers.* + www.* native routes must return HTTP 200)
    for req_key in (
        "www_home",
        "www_native_papers",
        "www_native_paper19",
        "papers_root",
        "papers_paper19",
        "papers_robots",
        "papers_sitemap",
        "papers_llms",
        "papers_llms_full",
        "papers_indexnow",
    ):
        if endpoints[req_key]["status"] != 200:
            live_errors.append(f"Live endpoint {req_key} returned HTTP {endpoints[req_key]['status']}")

    # Probe all 9 AI bots against both papers.* and www./papers
    bot_matrix: list[dict[str, object]] = []
    for bot in AI_BOTS:
        ua = f"Mozilla/5.0 (compatible; {bot}/1.0)"
        r_papers = fetch_url("https://papers.nuclide-research.com/", ua)
        r_www_native = fetch_url("https://www.nuclide-research.com/papers", ua)
        bot_matrix.append({
            "bot": bot,
            "papers_status": r_papers["status"],
            "papers_ttfb_ms": r_papers["ttfb_ms"],
            "www_papers_status": r_www_native["status"],
            "www_papers_ttfb_ms": r_www_native["ttfb_ms"],
        })
        if r_papers["status"] != 200 or r_www_native["status"] != 200:
            live_errors.append(
                f"AI bot {bot} blocked: papers={r_papers['status']} www/papers={r_www_native['status']}"
            )

    # Local-vs-Live gap comparison
    local_home = next((r for r in local_report["routes"] if r["label"] == "index.html"), {})  # type: ignore[index]
    live_home_m = endpoints["www_home"].get("html_metrics", {})
    live_ov_m = endpoints["www_overview"].get("html_metrics", {})
    live_papers_m = endpoints["papers_root"].get("html_metrics", {})
    gap_summary = {
        "local_home_words": local_home.get("word_count", 0),
        "local_home_jsonld": local_home.get("jsonld_count", 0),
        "live_www_home_words": live_home_m.get("word_count", 0) if isinstance(live_home_m, dict) else 0,
        "live_www_home_iframes": live_home_m.get("iframe_count", 0) if isinstance(live_home_m, dict) else 0,
        "live_www_home_jsonld": live_home_m.get("jsonld_count", 0) if isinstance(live_home_m, dict) else 0,
        "live_www_root_discovery_status": {
            "robots": endpoints["www_robots"]["status"],
            "sitemap": endpoints["www_sitemap"]["status"],
            "llms": endpoints["www_llms"]["status"],
            "llms_full": endpoints["www_llms_full"]["status"],
        },
        "live_www_overview_status": endpoints["www_overview"]["status"],
        "live_www_overview_words": live_ov_m.get("word_count", 0) if isinstance(live_ov_m, dict) else 0,
        "live_papers_root_words": live_papers_m.get("word_count", 0) if isinstance(live_papers_m, dict) else 0,
        "live_papers_root_jsonld": live_papers_m.get("jsonld_count", 0) if isinstance(live_papers_m, dict) else 0,
        "live_papers_root_ttfb_ms": endpoints["papers_root"]["ttfb_ms"],
        "live_papers_discovery_all_200": all(
            endpoints[k]["status"] == 200
            for k in ("papers_robots", "papers_sitemap", "papers_llms", "papers_llms_full", "papers_indexnow")
        ),
    }

    return {
        "endpoints": endpoints,
        "ai_bot_matrix": bot_matrix,
        "local_vs_live_gap": gap_summary,
        "errors": live_errors,
        "ok": len(live_errors) == 0,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Audit LLM SEO, GEO & AI Visibility across Nuclide Research.")
    ap.add_argument("--repo-root", default=str(REPO_ROOT_DEFAULT))
    ap.add_argument("--papers-dist", default=str(PAPERS_DIST_DEFAULT))
    ap.add_argument("--live", action="store_true", help="Also probe live https://www.nuclide-research.com and papers.nuclide-research.com")
    ap.add_argument("--json", action="store_true", help="Output full JSON report")
    ap.add_argument("--fail-on-error", action="store_true", help="Exit 1 if any audit errors are found")
    args = ap.parse_args()

    local_rep = audit_local(Path(args.repo_root), Path(args.papers_dist))
    report: dict[str, object] = {"local": local_rep}
    overall_ok = bool(local_rep["ok"])

    if args.live:
        live_rep = audit_live(local_rep)
        report["live"] = live_rep
        overall_ok = overall_ok and bool(live_rep["ok"])

    report["ok"] = overall_ok

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"LOCAL AUDIT: routes={local_rep['routes_checked']} ok={local_rep['ok']} errors={len(local_rep['errors'])}")
        for r in local_rep["routes"]:  # type: ignore[index]
            print(
                f"  - {r['label']:<26} words={r['word_count']:>5} h1={r['h1_count']} "
                f"jsonld={r['jsonld_count']} details={r['details_count']:>2} "
                f"cloaking={len(r['anti_cloaking_hits'])} types={','.join(r['jsonld_types'])}"
            )
        if local_rep["errors"]:
            print("LOCAL ERRORS:", file=sys.stderr)
            for e in local_rep["errors"]:  # type: ignore[index]
                print(f"  ! {e}", file=sys.stderr)
        if args.live:
            live_rep = report["live"]  # type: ignore[assignment]
            gap = live_rep["local_vs_live_gap"]  # type: ignore[index]
            print(f"\nLIVE AUDIT: ok={live_rep['ok']} errors={len(live_rep['errors'])}")  # type: ignore[index]
            print(
                f"  www. home: {gap['live_www_home_words']} words, {gap['live_www_home_iframes']} iframe, "
                f"{gap['live_www_home_jsonld']} JSON-LD (vs local {gap['local_home_words']} words, {gap['local_home_jsonld']} JSON-LD)"
            )
            print(
                f"  www. /overview: HTTP {gap['live_www_overview_status']} ({gap['live_www_overview_words']} non-JS words)"
            )
            print(
                f"  papers. root: {gap['live_papers_root_words']} words, {gap['live_papers_root_jsonld']} JSON-LD, "
                f"{gap['live_papers_root_ttfb_ms']} ms TTFB, discovery_all_200={gap['live_papers_discovery_all_200']}"
            )
            bots_ok = sum(
                1 for b in live_rep["ai_bot_matrix"] if b["papers_status"] == 200 and b["www_papers_status"] == 200  # type: ignore[index]
            )
            print(f"  AI Bots Allowed (both hosts): {bots_ok}/{len(AI_BOTS)}")
            if live_rep["errors"]:  # type: ignore[index]
                print("LIVE ERRORS:", file=sys.stderr)
                for e in live_rep["errors"]:  # type: ignore[index]
                    print(f"  ! {e}", file=sys.stderr)

    if args.fail_on_error and not overall_ok:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
