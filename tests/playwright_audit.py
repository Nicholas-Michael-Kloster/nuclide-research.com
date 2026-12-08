#!/usr/bin/env python3
"""Headless Chromium QA verifier for the 4-page Nuclide Research dark luxury showcase."""

from __future__ import annotations

import functools
import http.server
import json
from pathlib import Path
import shutil
import socketserver
import sys
import threading

REPO_ROOT = Path(__file__).resolve().parent.parent
ROUTES = [
    ("home", "/"),
    ("zoe", "/zoe/"),
    ("ablation", "/ablation/"),
    ("gem-os", "/gem-os/"),
]
VIEWPORTS = [
    ("desktop", 1440, 900),
    ("mobile", 390, 844),
]


def start_server(directory: Path):
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, fmt, *args):
            pass

    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def main() -> int:
    try:
        from playwright.sync_api import sync_playwright
    except Exception as exc:
        print(f"Playwright unavailable: {exc}", file=sys.stderr)
        return 2

    out_dir = Path("/home/cowboy/.gemini/antigravity-cli/brain/e3085dc5-307c-49b7-8fa4-41352b117ad7/scratch/qa_shots")
    out_dir.mkdir(parents=True, exist_ok=True)

    httpd, port = start_server(REPO_ROOT)
    results = []
    passed = True

    try:
        with sync_playwright() as p:
            chrome_bin = shutil.which("google-chrome") or shutil.which("google-chrome-stable") or shutil.which("chromium")
            launch_kwargs = {"headless": True}
            if chrome_bin:
                launch_kwargs["executable_path"] = chrome_bin
            browser = p.chromium.launch(**launch_kwargs)
            for vp_name, vw, vh in VIEWPORTS:
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=1)
                page = ctx.new_page()
                for slug, route in ROUTES:
                    url = f"http://127.0.0.1:{port}{route}"
                    console_errors = []
                    page.on("pageerror", lambda e: console_errors.append(str(e)))
                    page.goto(url, wait_until="networkidle")

                    metrics = page.evaluate("""() => {
                        const htmlStyle = getComputedStyle(document.documentElement);
                        const bodyStyle = getComputedStyle(document.body);
                        const overflowX = document.documentElement.scrollWidth > window.innerWidth;
                        const nestedScrollables = [...document.querySelectorAll('*')].filter(el => {
                            if (el === document.documentElement || el === document.body) return false;
                            const s = getComputedStyle(el);
                            const oy = s.overflowY;
                            return (oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2;
                        }).length;

                        const navLinks = [...document.querySelectorAll('nav a')].map(a => a.innerText.trim());
                        const clone = document.body.cloneNode(true);
                        clone.querySelectorAll('nav, svg, script, style, .skip-link').forEach(n => n.remove());
                        const visibleWords = (clone.innerText || '')
                            .match(/[A-Za-z0-9\\u2200]+(?:[-'][A-Za-z0-9\\u2200]+)*/g) || [];

                        const allVisibleText = document.body.innerText || '';
                        const textNodes = [...document.querySelectorAll('h1, h2, p, .stage-cta')];
                        const totalPageArea = window.innerWidth * Math.max(document.documentElement.scrollHeight, window.innerHeight);
                        let textBoxArea = 0;
                        for (const el of textNodes) {
                            const r = el.getBoundingClientRect();
                            textBoxArea += Math.max(0, r.width * r.height);
                        }
                        const visualAndNegativePct = Number(((1 - (textBoxArea / totalPageArea)) * 100).toFixed(1));

                        return {
                            htmlBg: htmlStyle.backgroundColor,
                            bodyBg: bodyStyle.backgroundColor,
                            overflowX,
                            scrollWidth: document.documentElement.scrollWidth,
                            innerWidth: window.innerWidth,
                            scrollHeight: document.documentElement.scrollHeight,
                            nestedScrollables,
                            navLinks,
                            bodyWordCount: visibleWords.length,
                            visualAndNegativePct,
                            has1009: /1,009|1009/.test(allVisibleText),
                            hasBrowserTools: /Browser Tools/i.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            hasGemsOs: /GEMS OS/i.test(allVisibleText),
                            hasThemeToggle: !!document.querySelector('[data-theme-toggle], #themeToggle')
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=True)

                    checks = {
                        "canvas_070709": metrics["htmlBg"] == "rgb(7, 7, 9)" and metrics["bodyBg"] == "rgb(7, 7, 9)",
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_4_nav": metrics["navLinks"] == ["Nuclide Research", "Zoe", "ABL\u2200TION", "GEM OS"],
                        "words_le_100": metrics["bodyWordCount"] <= 100,
                        "visual_ge_70": metrics["visualAndNegativePct"] >= 70.0,
                        "clean_text": not (metrics["has1009"] or metrics["hasBrowserTools"] or metrics["hasNuClide"] or metrics["hasGemsOs"] or metrics["hasThemeToggle"]),
                        "no_page_errors": len(console_errors) == 0,
                    }
                    ok = all(checks.values())
                    if not ok:
                        passed = False
                    results.append({
                        "slug": slug,
                        "viewport": vp_name,
                        "screenshot": str(shot_path),
                        "metrics": metrics,
                        "checks": checks,
                        "passed": ok,
                    })
                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(json.dumps({"passed": passed, "results": results}, indent=2))
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
