#!/usr/bin/env python3
"""Automated IndexNow submission utility for Nuclide Research domains.

Submits updated canonical URLs (parsed from sitemap.xml plus /llms.txt and /llms-full.txt)
to https://api.indexnow.org/indexnow so Bing, DuckDuckGo, Yahoo, Ecosia, Copilot,
and ChatGPT Search (OAI-SearchBot) pick up changes rapidly.

Pure Python 3 standard library.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

DEFAULT_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"
DEFAULT_ENDPOINT = "https://api.indexnow.org/indexnow"
UA = "Nuclide-IndexNow-Client/1.0 (+https://www.nuclide-research.com/)"


def fetch_text(url: str, timeout: float = 15.0) -> tuple[int, str]:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as exc:
        return exc.code, exc.read().decode("utf-8", errors="replace")


def parse_sitemap_urls(xml_text: str, host: str) -> list[str]:
    root = ET.fromstring(xml_text)
    urls: list[str] = []
    prefix = f"https://{host}/"
    for elem in root.iter():
        if elem.tag.endswith("loc") and elem.text:
            u = elem.text.strip()
            if u.startswith(prefix) or u == f"https://{host}":
                urls.append(u)
    return urls


def dedupe_preserve(items: list[str]) -> list[str]:
    seen: set[str] = set()
    out: list[str] = []
    for x in items:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Submit Nuclide Research URLs to IndexNow.")
    ap.add_argument("--host", default="papers.nuclide-research.com", help="Target host (must serve /<key>.txt)")
    ap.add_argument("--key", default=DEFAULT_KEY, help="IndexNow key")
    ap.add_argument("--endpoint", default=DEFAULT_ENDPOINT, help="IndexNow API endpoint")
    ap.add_argument("--sitemap", default="", help="Optional local sitemap.xml path (defaults to https://<host>/sitemap.xml)")
    ap.add_argument("--extra-url", action="append", default=[], help="Additional URLs on --host to include")
    ap.add_argument("--verify-key-first", action="store_true", help="Verify https://<host>/<key>.txt returns HTTP 200 before posting")
    ap.add_argument("--dry-run", action="store_true", help="Print payload without posting")
    ap.add_argument("--json", action="store_true", help="Emit JSON report")
    args = ap.parse_args()

    host = args.host.strip().lower().removeprefix("https://").removeprefix("http://").rstrip("/")
    key = args.key.strip()
    key_location = f"https://{host}/{key}.txt"

    report: dict[str, object] = {
        "host": host,
        "key_location": key_location,
        "endpoint": args.endpoint,
        "dry_run": args.dry_run,
    }

    if args.verify_key_first:
        st, body = fetch_text(key_location)
        key_ok = st == 200 and body.strip() == key
        report["key_verification"] = {"status": st, "ok": key_ok}
        if not key_ok:
            report["ok"] = False
            report["error"] = (
                f"Key file verification failed at {key_location} (HTTP {st}). "
                "Deploy the key file at host root (or attach workers/ai_visibility_edge.js) before submitting."
            )
            if args.json:
                print(json.dumps(report, indent=2))
            else:
                print(report["error"], file=sys.stderr)
            return 2

    urls: list[str] = []
    if args.sitemap:
        sp = Path(args.sitemap)
        xml_text = sp.read_text(encoding="utf-8")
        urls.extend(parse_sitemap_urls(xml_text, host))
    else:
        sm_url = f"https://{host}/sitemap.xml"
        st, xml_text = fetch_text(sm_url)
        report["sitemap_fetch"] = {"url": sm_url, "status": st}
        if st == 200 and "<urlset" in xml_text:
            urls.extend(parse_sitemap_urls(xml_text, host))

    for discovery_rel in ("/llms.txt", "/llms-full.txt"):
        d_url = f"https://{host}{discovery_rel}"
        st, _ = fetch_text(d_url)
        if st == 200:
            urls.append(d_url)

    for extra in args.extra_url:
        if extra.startswith(f"https://{host}"):
            urls.append(extra)

    urls = dedupe_preserve(urls)[:10_000]
    report["url_count"] = len(urls)
    if not urls:
        report["ok"] = False
        report["error"] = f"No eligible URLs found for host {host}"
        print(json.dumps(report, indent=2) if args.json else report["error"], file=sys.stderr)
        return 1

    payload = {
        "host": host,
        "key": key,
        "keyLocation": key_location,
        "urlList": urls,
    }
    report["sample_urls"] = urls[:8]

    if args.dry_run:
        report["ok"] = True
        report["payload"] = payload
        print(json.dumps(report, indent=2))
        return 0

    req = urllib.request.Request(
        args.endpoint,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": UA,
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20.0) as resp:
            status = resp.status
            resp_body = resp.read().decode("utf-8", errors="replace").strip()
    except urllib.error.HTTPError as exc:
        status = exc.code
        resp_body = exc.read().decode("utf-8", errors="replace").strip()
    except Exception as exc:
        report["ok"] = False
        report["error"] = str(exc)
        print(json.dumps(report, indent=2) if args.json else str(exc), file=sys.stderr)
        return 1

    ok = status in (200, 202)
    report["http_status"] = status
    report["response_body"] = resp_body
    report["ok"] = ok

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"IndexNow POST {args.endpoint} for {host}: HTTP {status} ({len(urls)} URLs) ok={ok}")
        if resp_body:
            print(f"Response: {resp_body}")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
