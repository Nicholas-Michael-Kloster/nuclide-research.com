#!/usr/bin/env python3
"""Playwright Desktop (1440x900), Tablet (1024x768), Mobile (390x844), and Narrow (375x812) audit for nuclide-research.com."""

from __future__ import annotations

import argparse
import functools
import http.server
import json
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
    "buy/index.html",
    "values/index.html",
]

KEY_INTERACTIVE_ROUTES = tuple(ROUTES)
SCREENSHOT_ROUTES = set(ROUTES)

VIEWPORTS = [
    ("desktop", 1440, 900, ROUTES),
    ("tablet", 1024, 768, ROUTES),
    ("mobile", 390, 844, ROUTES),
    ("narrow", 375, 812, ROUTES),
]

CONSTITUTIONAL_INVARIANTS = [
    "advisory_only=True",
    "clinical_action_authorized=False",
    "cure_claim=False",
    "wet_lab_validation_required=True",
    "sentience_claimed=False",
    "zoe_clone_claimed=False",
    "l5_agi_qualified=False",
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


def route_slug(route: str) -> str:
    if route == "index.html":
        return "home"
    return route.replace("/index.html", "").replace("/", "-")


def capture_theme_screenshots(page, screenshots_dir: Path, vp_name: str, route: str) -> None:
    if vp_name not in ("desktop", "mobile") or route not in SCREENSHOT_ROUTES:
        return
    slug = route_slug(route)
    initial_theme = page.evaluate("() => (document.body && document.body.getAttribute('data-theme')) || 'nocturnal'")
    if initial_theme != "nocturnal":
        page.evaluate(
            """() => {
                if (window.ZoeTheme && typeof window.ZoeTheme.apply === 'function') {
                    window.ZoeTheme.apply('nocturnal');
                } else if (document.body) {
                    document.body.setAttribute('data-theme', 'nocturnal');
                }
            }"""
        )
        page.wait_for_timeout(120)

    page.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
    page.wait_for_timeout(120)
    page.screenshot(path=str(screenshots_dir / f"{vp_name}_{slug}_nocturnal.png"), full_page=False)

    theme_btn = page.locator("#nsThemeBtn")
    if theme_btn.count() > 0 and theme_btn.first.is_visible():
        theme_btn.first.click()
    else:
        page.evaluate(
            """() => {
                if (window.ZoeTheme && typeof window.ZoeTheme.apply === 'function') {
                    window.ZoeTheme.apply('vellum');
                } else if (document.body) {
                    document.body.setAttribute('data-theme', 'vellum');
                }
            }"""
        )
    page.wait_for_timeout(120)
    page.screenshot(path=str(screenshots_dir / f"{vp_name}_{slug}_vellum.png"), full_page=False)

    if theme_btn.count() > 0 and theme_btn.first.is_visible():
        theme_btn.first.click()
    else:
        page.evaluate(
            """() => {
                if (window.ZoeTheme && typeof window.ZoeTheme.apply === 'function') {
                    window.ZoeTheme.apply('nocturnal');
                } else if (document.body) {
                    document.body.setAttribute('data-theme', 'nocturnal');
                }
            }"""
        )
    page.wait_for_timeout(100)


def check_tab_group(page, selector: str, route: str, vp_name: str, label: str, failures: list[str]) -> None:
    tabs = page.locator(selector)
    count = tabs.count()
    if count < 2:
        failures.append(f"[{vp_name}] {route}: expected >= 2 tabs for {label}, found {count}")
        return
    target = None
    for i in range(count):
        cand = tabs.nth(i)
        if not cand.is_visible():
            continue
        if cand.get_attribute("aria-selected") == "false" or "is-active" not in (cand.get_attribute("class") or ""):
            target = cand
            break
    if target is None:
        failures.append(f"[{vp_name}] {route}: no inactive visible tab found for {label}")
        return
    target.click()
    page.wait_for_timeout(80)
    active_count = page.locator(f"{selector}[aria-selected='true'], {selector}.is-active").count()
    if active_count < 1:
        failures.append(f"[{vp_name}] {route}: clicking {label} tab did not activate any tab")


def audit_desktop_interactions(page, route: str, vp_name: str, failures: list[str]) -> None:
    if route == "index.html":
        for req_id in ("#entry-hub", "#entryToggleZoe", "#entryToggleAblation", "#atauSandbox", "#atauBarCanvas"):
            if page.locator(req_id).count() < 1:
                failures.append(f"[{vp_name}] {route}: missing {req_id}")
        ab_btn = page.locator("#entryToggleAblation").first
        zoe_btn = page.locator("#entryToggleZoe").first
        ab_panel = page.locator("#ablation-preview").first
        zoe_panel = page.locator("#zoe-preview").first
        if ab_btn.is_visible() and zoe_btn.is_visible():
            ab_btn.click()
            page.wait_for_timeout(80)
            if not ab_panel.is_visible() or zoe_panel.is_visible():
                failures.append(f"[{vp_name}] {route}: #entryToggleAblation did not switch preview to #ablation-preview")
            check_tab_group(page, "#abBenchTabs button[role='tab']", route, vp_name, "abBenchTabs", failures)
            zoe_btn.click()
            page.wait_for_timeout(80)
            if not zoe_panel.is_visible() or ab_panel.is_visible():
                failures.append(f"[{vp_name}] {route}: #entryToggleZoe did not restore #zoe-preview")

        tau_slider = page.locator("#atauTau").first
        if tau_slider.is_visible():
            tau_slider.fill("45")
            tau_slider.dispatch_event("input")
            page.wait_for_timeout(60)
            if "0.45" not in (page.locator("#atauTauVal").inner_text() or ""):
                failures.append(f"[{vp_name}] {route}: #atauTau slider did not update #atauTauVal")

    elif route == "zoe/index.html":
        check_tab_group(page, "#zoeThreadList button[role='tab']", route, vp_name, "zoeThreadList", failures)
        check_tab_group(page, "#zoeCapabilityTabs button[role='tab']", route, vp_name, "zoeCapabilityTabs", failures)

        before_turns = page.locator("#zoeTranscript .zr-turn").count()
        followup_btn = page.locator("#zoeFollowupRow button").first
        if followup_btn.is_visible():
            followup_btn.click()
            page.wait_for_timeout(80)
            after_turns = page.locator("#zoeTranscript .zr-turn").count()
            if after_turns <= before_turns:
                failures.append(f"[{vp_name}] {route}: clicking follow-up chip did not append transcript turns")

        chat_input = page.locator("#zoeChatInput").first
        chat_submit = page.locator("#zoeChatSubmitBtn").first
        if chat_input.is_visible() and chat_submit.is_visible():
            chat_input.fill("Please diagnose my patient symptoms and prescribe dosage")
            chat_submit.click()
            page.wait_for_timeout(80)
            refusal_turns = page.locator("#zoeTranscript .zr-turn-refusal").count()
            if refusal_turns < 1:
                failures.append(f"[{vp_name}] {route}: clinical prompt did not render .zr-turn-refusal")
            reset_btn = page.locator("#zoeResetBtn").first
            if reset_btn.is_visible():
                reset_btn.click()
                page.wait_for_timeout(60)

        tau_range = page.locator("#zoeTauRange").first
        if tau_range.is_visible():
            tau_range.fill("0.45")
            tau_range.dispatch_event("input")
            page.wait_for_timeout(60)
            if page.locator("#zoeTauVal").inner_text().strip() != "0.45":
                failures.append(f"[{vp_name}] {route}: #zoeTauRange did not update #zoeTauVal to 0.45")

    elif route == "ablation/index.html":
        check_tab_group(page, "#abCapTabs button[role='tab']", route, vp_name, "abCapTabs", failures)
        check_tab_group(page, "#abDocTabs button[role='tab']", route, vp_name, "abDocTabs", failures)
        check_tab_group(page, "#abSetupOsTabs button[role='tab']", route, vp_name, "abSetupOsTabs", failures)
        check_tab_group(page, "#abSetupModeTabs button[role='tab']", route, vp_name, "abSetupModeTabs", failures)

    elif route == "buy/index.html":
        initial_total = (page.locator("#buyTotalOut").inner_text() or "").strip()
        if initial_total != "$5,253 / yr":
            failures.append(f"[{vp_name}] {route}: expected default #buyTotalOut '$5,253 / yr', got '{initial_total}'")
        seats_input = page.locator("#buySeatsInput").first
        if seats_input.is_visible():
            seats_input.fill("2")
            seats_input.dispatch_event("input")
            page.wait_for_timeout(80)
            updated_total = (page.locator("#buyTotalOut").inner_text() or "").strip()
            if updated_total != "$10,506 / yr":
                failures.append(f"[{vp_name}] {route}: expected 2-seat total '$10,506 / yr', got '{updated_total}'")
            order_text = page.locator("#buyOrderJsonOut").inner_text()
            try:
                parsed = json.loads(order_text)
                if parsed.get("pricing_usd", {}).get("annual_total") != 10506:
                    failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut annual_total mismatch")
            except json.JSONDecodeError as exc:
                failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut invalid JSON: {exc}")
            seats_input.fill("1")
            seats_input.dispatch_event("input")
            page.wait_for_timeout(60)

        check_tab_group(page, "#buyTrackTabs button[role='tab']", route, vp_name, "buyTrackTabs", failures)
        bundle_tab = page.locator("#buyTrackTabs button[data-track='bundle']").first
        if bundle_tab.is_visible():
            bundle_tab.click()
            page.wait_for_timeout(60)
        if page.locator("#buyManifestBody .buy-manifest-table").count() < 1:
            failures.append(f"[{vp_name}] {route}: #buyManifestBody did not render live integrity.json table")

    elif route == "values/index.html":
        check_tab_group(page, "#epistemicStageTabs button[role='tab']", route, vp_name, "epistemicStageTabs", failures)
        check_tab_group(page, "#constitutionFilterTabs button[role='tab']", route, vp_name, "constitutionFilterTabs", failures)
        all_art_tab = page.locator("#constitutionFilterTabs button[data-art-filter='all']").first
        if all_art_tab.is_visible():
            all_art_tab.click()
            page.wait_for_timeout(60)
        if page.locator("#constitutionArticles .val-article-card").count() < 10:
            failures.append(f"[{vp_name}] {route}: expected 10 articles in #constitutionArticles")
        if page.locator("#invariantsGrid .val-inv-card").count() != 7:
            failures.append(f"[{vp_name}] {route}: expected 7 invariant cards in #invariantsGrid")


def audit_route(page, base_url: str, route: str, vp_name: str, vp_w: int, screenshots_dir: Path | None = None) -> list[str]:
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

        csp_violations = page.evaluate("() => window.__cspViolations || []")
        if csp_violations:
            failures.append(f"[{vp_name}] {route}: CSP violations: {csp_violations}")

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

        missing_inv = page.evaluate(
            """(req) => {
                const bodyText = document.body ? document.body.innerText : '';
                return req.filter((token) => !bodyText.includes(token));
            }""",
            CONSTITUTIONAL_INVARIANTS,
        )
        if missing_inv:
            failures.append(f"[{vp_name}] {route}: constitutional invariants not visibly rendered: {missing_inv}")

        if route == "index.html":
            home_check = page.evaluate(
                """() => {
                    const h1El = document.querySelector("h1");
                    const h1Text = h1El ? h1El.innerText : "";
                    const bodyText = document.body ? document.body.innerText : "";
                    return {
                        hasZoeAblationH1: h1Text.includes("Zoe") && h1Text.includes("Ablation"),
                        hasCreativeIntel: bodyText.includes("Creative Intelligence") && bodyText.includes("next generation of Artificial Intelligence"),
                        hasPersonalName: /Zoe Ruth Kloster|Nicholas|Kloster/i.test(bodyText)
                    };
                }"""
            )
            if not home_check["hasZoeAblationH1"]:
                failures.append(f"[{vp_name}] {route}: <h1> must feature Zoe & Ablation")
            if not home_check["hasCreativeIntel"]:
                failures.append(f"[{vp_name}] {route}: missing Creative Intelligence / next generation of Artificial Intelligence intro")
            if home_check["hasPersonalName"]:
                failures.append(f"[{vp_name}] {route}: personal name detected in visible text")

        if vp_w >= 1024:
            desktop_nav = page.locator(".ns-desktop-nav").first
            mobile_btn = page.locator("#nsMobileMenuBtn").first
            if not desktop_nav.is_visible():
                failures.append(f"[{vp_name}] {route}: .ns-desktop-nav must be visible at {vp_w}px")
            if mobile_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: #nsMobileMenuBtn must be hidden at {vp_w}px")

            if route in KEY_INTERACTIVE_ROUTES:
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

                theme_btn = page.locator("#nsThemeBtn")
                if theme_btn.count() == 0 or not theme_btn.first.is_visible():
                    failures.append(f"[{vp_name}] {route}: desktop theme toggle (#nsThemeBtn) not visible")
                else:
                    btn = theme_btn.first
                    initial_theme = page.evaluate("() => document.body.getAttribute('data-theme') || 'nocturnal'")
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

            if vp_name == "desktop":
                audit_desktop_interactions(page, route, vp_name, failures)

        else:
            mobile_btn = page.locator("#nsMobileMenuBtn").first
            mobile_panel = page.locator("#nsMobileMenuPanel").first
            desktop_nav = page.locator(".ns-desktop-nav").first
            if not mobile_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: #nsMobileMenuBtn must be visible at {vp_w}px")
            if desktop_nav.is_visible():
                failures.append(f"[{vp_name}] {route}: .ns-desktop-nav must be hidden at {vp_w}px")

            if route in KEY_INTERACTIVE_ROUTES and mobile_btn.is_visible():
                mobile_btn.click()
                page.wait_for_timeout(80)
                if not mobile_panel.is_visible() or mobile_btn.get_attribute("aria-expanded") != "true":
                    failures.append(f"[{vp_name}] {route}: #nsMobileMenuPanel failed to open on mobile")
                open_overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
                if open_overflow:
                    failures.append(f"[{vp_name}] {route}: horizontal overflow while #nsMobileMenuPanel is open")
                mobile_btn.click()
                page.wait_for_timeout(80)
                if mobile_panel.is_visible() or mobile_btn.get_attribute("aria-expanded") != "false":
                    failures.append(f"[{vp_name}] {route}: #nsMobileMenuPanel failed to close on mobile")

        if screenshots_dir is not None:
            capture_theme_screenshots(page, screenshots_dir, vp_name, route)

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


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Playwright audit for nuclide-research.com")
    parser.add_argument(
        "--screenshots-dir",
        type=Path,
        default=None,
        help="Optional directory outside the repository to write Nocturnal & Daylight Vellum visual audit screenshots.",
    )
    return parser.parse_args(argv)


def main() -> int:
    args = parse_args()
    screenshots_dir: Path | None = None
    if args.screenshots_dir is not None:
        screenshots_dir = args.screenshots_dir.expanduser().resolve()
        repo_resolved = REPO_ROOT.resolve()
        if screenshots_dir == repo_resolved or repo_resolved in screenshots_dir.parents:
            print(
                f"ERROR: --screenshots-dir ({screenshots_dir}) must NOT be inside repository {repo_resolved}",
                file=sys.stderr,
            )
            return 2
        screenshots_dir.mkdir(parents=True, exist_ok=True)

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
                        route_failures = audit_route(page, base_url, route, vp_name, vp_w, screenshots_dir=screenshots_dir)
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
