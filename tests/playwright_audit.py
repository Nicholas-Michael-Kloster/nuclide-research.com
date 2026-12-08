#!/usr/bin/env python3
"""Headless Chromium QA verifier for the 4-page 100% ABL∀TION commercial sales website."""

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
    ("overview", "/"),
    ("capabilities", "/capabilities/"),
    ("pricing", "/pricing/"),
    ("download", "/download/"),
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

    out_dir = Path("/home/cowboy/.gemini/antigravity-cli/brain/e3085dc5-307c-49b7-8fa4-41352b117ad7/scratch/qa_shots_ablation")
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

                    # Exercise interactive checkout builder on pricing desktop
                    checkout_verified = True
                    if slug == "pricing" and vp_name == "desktop":
                        page.click('[data-tier="pro"]')
                        pro_total = page.locator("#sum-total").inner_text().strip()
                        page.click('[data-tier="team"]')
                        page.click('#seat-inc')
                        page.click('#seat-inc')
                        team_total = page.locator("#sum-total").inner_text().strip()
                        # 5 seats * $1950 * 0.90 (10% volume) = $8,775
                        checkout_verified = (pro_total == "$790" and team_total == "$8,775")
                        # Reset to default 3 seats for clean screenshot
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
                        const allVisibleText = document.body.innerText || '';
                        const targetTopLinks = document.querySelectorAll('a[target="_top"]').length;

                        return {
                            htmlBg: htmlStyle.backgroundColor,
                            bodyBg: bodyStyle.backgroundColor,
                            overflowX,
                            scrollWidth: document.documentElement.scrollWidth,
                            innerWidth: window.innerWidth,
                            scrollHeight: document.documentElement.scrollHeight,
                            nestedScrollables,
                            navLinks,
                            targetTopLinks,
                            hasEmDash: /\\u2014/.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            hasThemeToggle: !!document.querySelector('[data-theme-toggle], #themeToggle')
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=True)

                    checks = {
                        "canvas_070709": metrics["htmlBg"] == "rgb(7, 7, 9)" and metrics["bodyBg"] == "rgb(7, 7, 9)",
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_4_nav": metrics["navLinks"] == ["Overview", "Capabilities", "Pricing", "Download"],
                        "no_target_top": metrics["targetTopLinks"] == 0,
                        "clean_text": not (metrics["hasEmDash"] or metrics["hasNuClide"] or metrics["hasThemeToggle"]),
                        "checkout_verified": checkout_verified,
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
