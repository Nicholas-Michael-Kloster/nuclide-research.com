#!/usr/bin/env python3
"""Headless Chromium QA verifier for all 11 routes of nuclide-research.com."""

from __future__ import annotations

import functools
import http.server
import json
import os
from pathlib import Path
import shutil
import socketserver
import sys
import tempfile
import threading

REPO_ROOT = Path(__file__).resolve().parent.parent
ROUTES = [
    ("home", "/"),
    ("store", "/store/"),
    ("ablation", "/ablation/"),
    ("pricing", "/pricing/"),
    ("research", "/research/"),
    ("projects", "/projects/"),
    ("evidence", "/evidence/"),
    ("zoe", "/zoe/"),
    ("download", "/download/"),
    ("about", "/about/"),
    ("capabilities", "/capabilities/"),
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

    qa_env = os.environ.get("NUCLIDE_QA_DIR", "").strip()
    if qa_env:
        out_dir = Path(qa_env)
        out_dir.mkdir(parents=True, exist_ok=True)
    else:
        out_dir = Path(tempfile.mkdtemp(prefix="nuclide_qa_"))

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
                console_errors: list[str] = []
                page.on("pageerror", lambda e: console_errors.append(str(e)))
                for slug, route in ROUTES:
                    console_errors.clear()
                    url = f"http://127.0.0.1:{port}{route}"
                    page.goto(url, wait_until="networkidle")

                    deck_ok = True
                    if slug == "ablation":
                        before_cnt = page.locator("#ablation-deck-counter").inner_text().strip().upper()
                        before_src = page.locator("#ablation-deck-img").get_attribute("src") or ""
                        page.locator("#ablation-deck-next").click()
                        after_cnt = page.locator("#ablation-deck-counter").inner_text().strip().upper()
                        after_src = page.locator("#ablation-deck-img").get_attribute("src") or ""
                        deck_ok = (
                            before_cnt == "SLIDE 01 / 10"
                            and after_cnt == "SLIDE 02 / 10"
                            and "slide-01.png" in before_src
                            and "slide-02.png" in after_src
                        )
                        page.locator("#ablation-deck-prev").click()

                    metrics = page.evaluate("""() => {
                        const htmlStyle = getComputedStyle(document.documentElement);
                        const bodyStyle = getComputedStyle(document.body);
                        const mainEl = document.getElementById('main');
                        const overflowX = document.documentElement.scrollWidth > window.innerWidth;
                        const nestedScrollables = [...document.querySelectorAll('*')].filter(el => {
                            if (el === document.documentElement || el === document.body) return false;
                            const s = getComputedStyle(el);
                            const oy = s.overflowY;
                            return (oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2;
                        }).length;

                        const navLinks = [...document.querySelectorAll('nav a')].map(a => a.innerText.trim());
                        const allVisibleText = document.body.innerText || '';
                        const targetTopLinks = document.querySelectorAll('a[target="_top"]').length;

                        const hasFakeTerminal = !!document.querySelector('.terminal-chrome, .terminal-specimen');
                        const hasSerifItalicHeading = [...document.querySelectorAll('h1, h2')].some(h => {
                            const cs = getComputedStyle(h);
                            return cs.fontStyle === 'italic' || /serif/i.test(cs.fontFamily) && !/sans-serif/i.test(cs.fontFamily);
                        });
                        const brokenImages = [...document.querySelectorAll('img')].filter(img => img.complete && img.naturalWidth === 0).length;

                        return {
                            htmlBg: htmlStyle.backgroundColor,
                            bodyBg: bodyStyle.backgroundColor,
                            releaseAttr: mainEl ? mainEl.getAttribute('data-nuclide-release') : null,
                            buildAttr: mainEl ? mainEl.getAttribute('data-nuclide-build') : null,
                            overflowX,
                            scrollWidth: document.documentElement.scrollWidth,
                            innerWidth: window.innerWidth,
                            scrollHeight: document.documentElement.scrollHeight,
                            nestedScrollables,
                            navLinks,
                            targetTopLinks,
                            hasEmDash: /\\u2014/.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            hasThemeToggle: !!document.querySelector('[data-theme-toggle], #themeToggle'),
                            hasFakeTerminal,
                            hasSerifItalicHeading,
                            brokenImages
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=True)

                    checks = {
                        "canvas_light_ffffff": metrics["htmlBg"] == "rgb(255, 255, 255)" and metrics["bodyBg"] == "rgb(255, 255, 255)",
                        "v35_release_v39_build": metrics["releaseAttr"] == "v35" and metrics["buildAttr"] == "v39",
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_5_nav": metrics["navLinks"] == ["Home", "Store", "Research", "Zoe", "About"],
                        "no_target_top": metrics["targetTopLinks"] == 0,
                        "clean_text": not (metrics["hasEmDash"] or metrics["hasNuClide"] or metrics["hasThemeToggle"]),
                        "anti_cliche_clean": not (metrics["hasFakeTerminal"] or metrics["hasSerifItalicHeading"]),
                        "zero_broken_images": metrics["brokenImages"] == 0,
                        "deck_interactive": deck_ok,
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

    print(json.dumps({"passed": passed, "route_count": len(ROUTES), "qa_dir": str(out_dir), "results": results}, indent=2))
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
