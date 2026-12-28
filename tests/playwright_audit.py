#!/usr/bin/env python3
"""Playwright visual & functional audit for the dark maroon & gray Nuclide Research download site."""

from __future__ import annotations

import functools
import http.server
import socketserver
import sys
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
EDGE_ASSETS = REPO_ROOT / "workers" / "edge-assets"


def main() -> int:
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(EDGE_ASSETS))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"

    errors: list[str] = []
    try:
        with sync_playwright() as p:
            exe = next(
                (p for p in ("/usr/bin/brave-browser", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome") if Path(p).exists()),
                None,
            )
            browser = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
            for name, vp in (("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})):
                page = browser.new_page(viewport=vp)
                page.on("pageerror", lambda e: errors.append(f"{name} pageerror: {e}"))
                resp = page.goto(f"{base}/", wait_until="networkidle")
                if not resp or resp.status != 200:
                    errors.append(f"{name} HTTP {resp.status if resp else 'none'}")
                overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1")
                if overflow:
                    errors.append(f"{name} horizontal overflow detected")
                dl_count = page.locator('a[href^="/downloads/"]').count()
                if dl_count < 6:
                    errors.append(f"{name} expected >=6 direct /downloads/ links, got {dl_count}")
                bg = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
                if bg != "rgb(17, 17, 19)":
                    errors.append(f"{name} unexpected body bg: {bg}")
                page.screenshot(path=f"/tmp/nuclide_maroon_{name}.png", full_page=(name == "desktop"))

                # Verify zero-JS tab switching for History of GEM and Research Data
                page.locator('.tab-bar label[for="tab-history-of-gem"]').click()
                if not page.locator("#panel-history-of-gem").is_visible():
                    errors.append(f"{name} History of GEM panel did not become visible on tab click")
                if page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1"):
                    errors.append(f"{name} horizontal overflow on History of GEM tab")
                if name == "desktop":
                    page.screenshot(path="/tmp/nuclide_history_of_gem_desktop.png", full_page=True)

                page.locator('.tab-bar label[for="tab-research-data"]').click()
                if not page.locator("#panel-research-data").is_visible():
                    errors.append(f"{name} Research Data panel did not become visible on tab click")
                if page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1"):
                    errors.append(f"{name} horizontal overflow on Research Data tab")

                page.close()
            browser.close()
    finally:
        httpd.shutdown()

    if errors:
        for e in errors:
            print(f"FAIL: {e}", file=sys.stderr)
        return 1
    print("PLAYWRIGHT AUDIT PASS: desktop (1440x900) + mobile (390x844), zero overflow, dark maroon & gray verified")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
