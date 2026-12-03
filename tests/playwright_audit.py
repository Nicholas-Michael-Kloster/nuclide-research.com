#!/usr/bin/env python3
"""Playwright Desktop (1440x900) and Mobile (390x844) audit for nuclide-research.com."""

from __future__ import annotations

import functools
import http.server
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
CHROME_PATH = "/usr/bin/google-chrome"

ROUTES = [
    "index.html",
    "zoe/index.html",
    "ablation/index.html",
    "sisters/index.html",
    "portfolio/index.html",
    "research/index.html",
    "systems/index.html",
    "talk/index.html",
    "support/index.html",
    "vault/index.html",
    "audit/index.html",
]

VIEWPORTS = [
    ("desktop", 1440, 900, ROUTES),
    ("mobile", 390, 844, ROUTES),
    ("narrow", 375, 812, ["index.html", "zoe/index.html", "sisters/index.html", "portfolio/index.html"]),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:
        return


class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


def start_ephemeral_server(root: Path) -> tuple[ThreadingHTTPServer, threading.Thread, str]:
    handler = functools.partial(QuietHandler, directory=str(root))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, thread, f"http://127.0.0.1:{port}"


def audit_route(page, base_url: str, route: str, vp_name: str, vp_w: int) -> list[str]:
    failures: list[str] = []
    console_errors: list[str] = []
    page_errors: list[str] = []
    http_errors: list[str] = []

    def on_console(msg) -> None:
        if msg.type == "error":
            console_errors.append(msg.text)

    def on_pageerror(err) -> None:
        page_errors.append(str(err))

    def on_response(resp) -> None:
        if resp.url.startswith(base_url) and resp.status >= 400:
            http_errors.append(f"{resp.status} {resp.url}")

    page.on("console", on_console)
    page.on("pageerror", on_pageerror)
    page.on("response", on_response)

    url = f"{base_url}/{route}"
    try:
        page.goto(url, wait_until="networkidle", timeout=20000)
        page.wait_for_timeout(150)

        # Scroll incrementally through page with instant behavior to trigger all lazy-loaded SVG/images
        page.evaluate(
            """async () => {
                const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
                for (let y = 0; y <= document.body.scrollHeight; y += step) {
                    window.scrollTo({ top: y, behavior: 'instant' });
                    await new Promise((r) => setTimeout(r, 40));
                }
                for (const img of document.querySelectorAll('img')) {
                    if (img.getClientRects().length > 0 && (!img.complete || img.naturalWidth <= 0)) {
                        img.scrollIntoView({ block: 'center', behavior: 'instant' });
                        await new Promise((r) => setTimeout(r, 150));
                        if (typeof img.decode === 'function') {
                            await img.decode().catch(() => {});
                        }
                    }
                }
                window.scrollTo({ top: 0, behavior: 'instant' });
            }"""
        )
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(120)

        # 1. CSP violations captured by init script
        csp_violations = page.evaluate("() => window.__cspViolations || []")
        if csp_violations:
            failures.append(f"[{vp_name}] {route}: CSP violations: {csp_violations}")

        # 2. Horizontal overflow check
        overflow = page.evaluate(
            """() => ({
                innerWidth: window.innerWidth,
                docScrollWidth: document.documentElement.scrollWidth,
                bodyScrollWidth: document.body ? document.body.scrollWidth : 0
            })"""
        )
        if overflow["docScrollWidth"] > overflow["innerWidth"] or overflow["bodyScrollWidth"] > overflow["innerWidth"]:
            failures.append(
                f"[{vp_name}] {route}: horizontal overflow "
                f"(innerWidth={overflow['innerWidth']}, "
                f"docScrollWidth={overflow['docScrollWidth']}, "
                f"bodyScrollWidth={overflow['bodyScrollWidth']})"
            )

        # 3. Broken images check (all visible images must finish decoding with naturalWidth > 0)
        broken_imgs = page.evaluate(
            """() => {
                const bad = [];
                for (const img of document.querySelectorAll('img')) {
                    const isHiddenLazy = img.loading === 'lazy' && img.getClientRects().length === 0;
                    if (isHiddenLazy) continue;
                    if (!img.complete || img.naturalWidth <= 0) {
                        bad.push(img.getAttribute('src') || '(no src)');
                    }
                }
                return bad;
            }"""
        )
        if broken_imgs:
            failures.append(f"[{vp_name}] {route}: broken <img> elements: {broken_imgs}")

        # 4. WCAG landmarks check
        landmarks = page.evaluate(
            """() => ({
                skipLinkCount: document.querySelectorAll('a.skip-link[href="#main-content"]').length,
                mainCount: document.querySelectorAll('main#main-content').length,
                h1Count: document.querySelectorAll('h1').length
            })"""
        )
        if landmarks["skipLinkCount"] < 1:
            failures.append(f"[{vp_name}] {route}: missing .skip-link[href='#main-content']")
        if landmarks["mainCount"] != 1:
            failures.append(f"[{vp_name}] {route}: expected 1 <main id='main-content'>, got {landmarks['mainCount']}")
        if landmarks["h1Count"] != 1:
            failures.append(f"[{vp_name}] {route}: expected 1 <h1>, got {landmarks['h1Count']}")

        if route == "index.html":
            const_check = page.evaluate(
                """() => {
                    const req = [
                        "advisory_only=True",
                        "clinical_action_authorized=False",
                        "cure_claim=False",
                        "wet_lab_validation_required=True",
                        "sentience_claimed=False",
                        "zoe_clone_claimed=False",
                        "l5_agi_qualified=False"
                    ];
                    const mainEl = document.querySelector("#main-content");
                    const visibleText = mainEl ? mainEl.innerText : document.body.innerText;
                    const missing = req.filter((token) => !visibleText.includes(token));
                    const careerEl = document.querySelector("#career");
                    const careerText = careerEl ? careerEl.innerText : "";
                    return {
                        missingInvariants: missing,
                        hasAnthropicInCareer: careerText.includes("Anthropic")
                    };
                }"""
            )
            if const_check["missingInvariants"]:
                failures.append(
                    f"[{vp_name}] {route}: constitutional invariants not visibly rendered in #main-content: "
                    f"{const_check['missingInvariants']}"
                )
            if not const_check["hasAnthropicInCareer"]:
                failures.append(f"[{vp_name}] {route}: #career missing Anthropic value-proposition copy")

        # 5. Responsive navigation checks
        if vp_w >= 1024:
            desktop_nav = page.locator(".ns-desktop-nav").first
            mobile_btn = page.locator("#nsMobileMenuBtn").first
            if not desktop_nav.is_visible():
                failures.append(f"[{vp_name}] {route}: .ns-desktop-nav must be visible at {vp_w}px")
            if mobile_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: #nsMobileMenuBtn must be hidden at {vp_w}px")

            # Directory modal + Theme toggle + Tab interaction on key routes
            if route in ("index.html", "ablation/index.html", "sisters/index.html", "portfolio/index.html"):
                map_btn = page.locator("#nsOpenMapBtn").first
                drawer = page.locator("#nuclideSplitDrawer").first
                if not map_btn.is_visible():
                    failures.append(f"[{vp_name}] {route}: #nsOpenMapBtn not visible")
                else:
                    map_btn.click()
                    page.wait_for_timeout(80)
                    if not drawer.is_visible() or map_btn.get_attribute("aria-expanded") != "true":
                        failures.append(f"[{vp_name}] {route}: #nuclideSplitDrawer failed to open")
                    search_input = page.locator("#nsDrawerSearch").first
                    if search_input.is_visible():
                        search_input.fill("ablation")
                        page.wait_for_timeout(60)
                        result_count = drawer.locator(".ns-dir-item").count()
                        if result_count < 1:
                            failures.append(f"[{vp_name}] {route}: #nsDrawerSearch 'ablation' returned 0 items")
                        search_input.fill("")
                    close_btn = drawer.locator(".ns-drawer-close").first
                    close_btn.click()
                    page.wait_for_timeout(80)
                    if drawer.is_visible() or map_btn.get_attribute("aria-expanded") != "false":
                        failures.append(f"[{vp_name}] {route}: #nuclideSplitDrawer failed to close")

                # Theme toggle check (#nsThemeBtn preferred, fallback to navbar [data-theme-toggle])
                theme_btn = page.locator("#nsThemeBtn")
                if theme_btn.count() == 0:
                    theme_btn = page.locator("#nuclideSplitBar button[data-theme-toggle].ns-desktop-only")
                if theme_btn.count() == 0 or not theme_btn.first.is_visible():
                    failures.append(f"[{vp_name}] {route}: desktop theme toggle (#nsThemeBtn) not visible")
                else:
                    btn = theme_btn.first
                    initial_theme = page.evaluate("() => document.body.getAttribute('data-theme') || 'vellum'")
                    btn.click()
                    page.wait_for_timeout(60)
                    toggled_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
                    if toggled_theme == initial_theme:
                        failures.append(f"[{vp_name}] {route}: theme toggle did not change data-theme from {initial_theme}")
                    btn.click()
                    page.wait_for_timeout(60)
                    restored_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
                    if restored_theme != initial_theme:
                        failures.append(f"[{vp_name}] {route}: theme toggle did not restore {initial_theme} (got {restored_theme})")

            # Tab / filter button interactivity check
            tabs = page.locator("button[role='tab']:visible")
            tab_count = tabs.count()
            if tab_count >= 2:
                target_tab = None
                for i in range(tab_count):
                    candidate = tabs.nth(i)
                    if candidate.get_attribute("aria-selected") == "false" or "is-active" not in (candidate.get_attribute("class") or ""):
                        target_tab = candidate
                        break
                if target_tab is not None:
                    target_tab.click()
                    page.wait_for_timeout(80)
                    became_active = (
                        target_tab.get_attribute("aria-selected") == "true"
                        or "is-active" in (target_tab.get_attribute("class") or "")
                    )
                    if not became_active:
                        failures.append(f"[{vp_name}] {route}: clicking tab '{target_tab.inner_text()}' did not activate it")

        else:
            mobile_btn = page.locator("#nsMobileMenuBtn").first
            mobile_panel = page.locator("#nsMobileMenuPanel").first
            desktop_nav = page.locator(".ns-desktop-nav").first
            if not mobile_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: #nsMobileMenuBtn must be visible at {vp_w}px")
            if desktop_nav.is_visible():
                failures.append(f"[{vp_name}] {route}: .ns-desktop-nav must be hidden at {vp_w}px")

            if route in ("index.html", "ablation/index.html", "sisters/index.html", "portfolio/index.html") and mobile_btn.is_visible():
                mobile_btn.click()
                page.wait_for_timeout(80)
                if not mobile_panel.is_visible() or mobile_btn.get_attribute("aria-expanded") != "true":
                    failures.append(f"[{vp_name}] {route}: #nsMobileMenuPanel failed to open on mobile")
                open_overflow = page.evaluate(
                    "() => document.documentElement.scrollWidth > window.innerWidth"
                )
                if open_overflow:
                    failures.append(f"[{vp_name}] {route}: horizontal overflow while #nsMobileMenuPanel is open")
                mobile_btn.click()
                page.wait_for_timeout(80)
                if mobile_panel.is_visible() or mobile_btn.get_attribute("aria-expanded") != "false":
                    failures.append(f"[{vp_name}] {route}: #nsMobileMenuPanel failed to close on mobile")

        if console_errors:
            failures.append(f"[{vp_name}] {route}: console errors: {console_errors}")
        if page_errors:
            failures.append(f"[{vp_name}] {route}: page errors: {page_errors}")
        if http_errors:
            failures.append(f"[{vp_name}] {route}: HTTP >=400 errors: {http_errors}")

    finally:
        page.remove_listener("console", on_console)
        page.remove_listener("pageerror", on_pageerror)
        page.remove_listener("response", on_response)

    return failures


def main() -> int:
    if not Path(CHROME_PATH).exists():
        print(f"ERROR: Chrome executable not found at {CHROME_PATH}", file=sys.stderr)
        return 2

    server, _thread, base_url = start_ephemeral_server(REPO_ROOT)
    all_failures: list[str] = []

    try:
        total_checks = 0
        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path=CHROME_PATH,
                headless=True,
                args=["--no-sandbox", "--disable-dev-shm-usage"],
            )
            try:
                for vp_name, vp_w, vp_h, vp_routes in VIEWPORTS:
                    context = browser.new_context(viewport={"width": vp_w, "height": vp_h})
                    context.add_init_script(
                        """() => {
                            window.__cspViolations = [];
                            document.addEventListener('securitypolicyviolation', (ev) => {
                                window.__cspViolations.push({
                                    violatedDirective: ev.violatedDirective,
                                    blockedURI: ev.blockedURI
                                });
                            });
                        }"""
                    )
                    page = context.new_page()
                    for route in vp_routes:
                        total_checks += 1
                        route_failures = audit_route(page, base_url, route, vp_name, vp_w)
                        status = "FAIL" if route_failures else "PASS"
                        print(f"[{status}] {vp_name:7s} ({vp_w}x{vp_h}) /{route}")
                        all_failures.extend(route_failures)
                    context.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()

    if all_failures:
        print("\nFAILURES:")
        for item in all_failures:
            print(f" - {item}")
        return 1

    print(f"\nALL {total_checks} ROUTE-VIEWPORT AUDITS PASSED.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
