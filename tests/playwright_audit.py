#!/usr/bin/env python3
"""Headless Chromium QA verifier for all 3 OMR + GEM routes of nuclide-research.com (v52-editorial)."""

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
    ("research", "/research/"),
    ("gem", "/gem/"),
]
EXPECTED_NAV = ["Home", "Research", "GEM"]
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


def run_interactive_desktop_checks(page, base_url: str) -> dict[str, dict[str, object]]:
    checks: dict[str, dict[str, object]] = {}

    # 1. Home (/)
    page.goto(f"{base_url}/", wait_until="networkidle")
    page.wait_for_timeout(300)
    home_state = page.evaluate("""() => {
        const cs = getComputedStyle(document.body);
        const h1 = document.querySelector('main h1');
        return {
            theme: document.documentElement.getAttribute('data-theme'),
            surface: document.documentElement.getAttribute('data-surface'),
            bodyBg: cs.backgroundColor,
            brandText: (document.querySelector('header .brand-mark')?.innerText || '').trim(),
            h1Text: (h1?.innerText || '').trim(),
            heroPrism: Boolean(document.querySelector('.gem-prism-svg')),
            brandIcon: Boolean(document.querySelector('header .gem-brand-icon')),
            metricTiles: document.querySelectorAll('#sec-home-metrics .metric-tile').length,
            repoCards: document.querySelectorAll('#sec-home-systems .eco-repo-card').length,
            researchCards: document.querySelectorAll('#sec-home-research .res-highlight-card').length,
            spotlightImg: Boolean(document.querySelector('#sec-home-gem img')),
            footerVisible: Boolean(document.querySelector('footer.dm-footer')),
        };
    }""")

    page.locator("[data-eco-toggle]").click()
    eco_open = page.locator("[data-eco-menu]").is_visible()
    eco_items = page.locator("[data-eco-menu] .eco-item").count()
    page.keyboard.press("Escape")
    eco_closed = not page.locator("[data-eco-menu]").is_visible()

    page.locator("[data-nav-toggle]").click()
    drawer_open = page.locator("[data-nav-drawer]").is_visible()
    drawer_rows = page.locator("[data-nav-drawer] [data-drawer-acc]").count()
    page.locator('[data-drawer-acc="gem"]').click()
    drawer_sub = page.locator("#drawer-sub-gem").is_visible()
    page.locator("[data-nav-toggle]").click()
    drawer_closed = not page.locator("[data-nav-drawer]").is_visible()

    checks["home_v55_gem_obsidian"] = {
        "passed": (
            home_state["theme"] == "editorial"
            and home_state["surface"] == "gemma-dark"
            and home_state["bodyBg"] == "rgb(11, 11, 13)"
            and home_state["brandText"] == "Nuclide Research"
            and home_state["h1Text"] == "Researching LLMs with GEM"
            and home_state["heroPrism"]
            and home_state["brandIcon"]
            and home_state["metricTiles"] == 4
            and home_state["repoCards"] == 4
            and home_state["researchCards"] == 3
            and home_state["spotlightImg"]
            and home_state["footerVisible"]
            and eco_open and eco_items == 6 and eco_closed
            and drawer_open and drawer_rows == 2 and drawer_sub and drawer_closed
        ),
        "state": home_state,
    }

    # 2. Research (/research/) - Benchmark Observatory + 25 entries + F1-F20 counterexamples
    page.goto(f"{base_url}/research/", wait_until="networkidle")
    page.wait_for_timeout(250)
    page.locator('[data-bench-tab="entry024"]').click()
    bench024_vis = page.locator('[data-bench-panel="entry024"]').is_visible()
    bench025_hid = not page.locator('[data-bench-panel="entry025"]').is_visible()

    init_count = page.locator("#entries-count").inner_text()
    page.locator('[data-entry-filter="benchmarks"]').click()
    bench_count = page.locator("#entries-count").inner_text()
    page.fill("#entries-search", "Mamba-2")
    mamba_count = page.locator("#entries-count").inner_text()

    ce_init = page.locator("#ce-count").inner_text()
    page.locator('[data-ce-filter="cloud"]').click()
    ce_cloud = page.locator("#ce-count").inner_text()
    page.locator('[data-ce-filter="all"]').click()
    page.fill("#ce-search", "Placebo Mirage")
    ce_search = page.locator("#ce-count").inner_text()

    checks["research_entries_and_counterexamples"] = {
        "passed": (
            bench024_vis and bench025_hid
            and "25 of 25" in init_count
            and "1 of 25" in mamba_count
            and bench_count != init_count
            and "20 of 20" in ce_init
            and "1 of 20" in ce_cloud
            and "1 of 20" in ce_search
        ),
        "counts": [init_count, bench_count, mamba_count, ce_init, ce_cloud, ce_search],
    }

    # 3. GEM (/gem/) - 9-View Interactive Studio Stage + Install + Technical Reference Tabs
    page.goto(f"{base_url}/gem/", wait_until="networkidle")
    page.wait_for_timeout(300)
    thumb_count = page.locator("[data-studio-thumb]").count()
    page.locator('[data-studio-thumb="2"]').click()
    studio_title_2 = page.locator("#gem-studio-title").inner_text()
    page.locator("#gem-studio-expand").click()
    page.wait_for_timeout(150)
    lb_open = page.locator(".shot-lightbox").is_visible()
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    lb_closed = not page.locator(".shot-lightbox").is_visible()

    page.locator('[data-gem-os="macos"]').click()
    macos_visible = page.locator('[data-gem-os-panel="macos"]').is_visible()
    linux_hidden = not page.locator('[data-gem-os-panel="linux"]').is_visible()
    page.locator('[data-gem-kit="full"]').click()
    full_kit_vis = page.locator('[data-gem-kit-panel="full"]').is_visible()
    page.locator('[data-gem-ref-tab="cli"]').click()
    cli_vis = page.locator('[data-gem-ref-panel="cli"]').is_visible()
    checks["gem_workbench_interactive"] = {
        "passed": (
            thumb_count == 9
            and "Optics" in studio_title_2
            and lb_open and lb_closed
            and macos_visible and linux_hidden
            and full_kit_vis and cli_vis
        ),
        "thumb_count": thumb_count,
        "studio_title_2": studio_title_2,
    }

    return checks


def launch_chromium(p):
    try:
        return p.chromium.launch(headless=True)
    except Exception:
        candidates = [
            "/usr/bin/google-chrome",
            "/usr/bin/google-chrome-stable",
            shutil.which("google-chrome"),
            "/snap/bin/brave",
            shutil.which("brave-browser"),
            shutil.which("chromium"),
        ]
        last_exc = None
        seen = set()
        for cand in candidates:
            if not cand or cand in seen or not Path(cand).exists():
                continue
            seen.add(cand)
            try:
                return p.chromium.launch(headless=True, executable_path=cand)
            except Exception as exc:
                last_exc = exc
        if last_exc is not None:
            raise last_exc
        raise


def main() -> int:
    from playwright.sync_api import sync_playwright

    shots_dir = Path(os.environ.get("NUCLIDE_QA_SHOTS_DIR", tempfile.mkdtemp(prefix="nuclide_qa_")))
    shots_dir.mkdir(parents=True, exist_ok=True)

    httpd, port = start_server(REPO_ROOT)
    base_url = f"http://127.0.0.1:{port}"
    failures: list[str] = []

    try:
        with sync_playwright() as p:
            browser = launch_chromium(p)
            for vp_name, w, h in VIEWPORTS:
                ctx = browser.new_context(viewport={"width": w, "height": h})
                page = ctx.new_page()
                console_errors: list[str] = []
                page.on("pageerror", lambda exc: console_errors.append(f"pageerror: {exc}"))
                page.on("console", lambda msg: console_errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)

                for slug, route in ROUTES:
                    console_errors.clear()
                    resp = page.goto(f"{base_url}{route}", wait_until="networkidle")
                    page.wait_for_timeout(200)
                    assert resp is not None and resp.status == 200, f"{vp_name} {route} HTTP {resp.status if resp else 'None'}"
                    metrics = page.evaluate("""() => {
                        const doc = document.documentElement;
                        const imgs = [...document.querySelectorAll('img')];
                        const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'));
                        const navLabels = [...document.querySelectorAll('header nav.site-nav a')].map(a => a.innerText.trim());
                        return {
                            overflowX: doc.scrollWidth - doc.clientWidth,
                            bg: getComputedStyle(document.body).backgroundColor,
                            brokenImgs,
                            navLabels,
                            h1Count: document.querySelectorAll('main h1').length,
                        };
                    }""")
                    if metrics["overflowX"] > 2:
                        failures.append(f"{vp_name} {route}: horizontal overflow {metrics['overflowX']}px")
                    if metrics["bg"] != "rgb(11, 11, 13)":
                        failures.append(f"{vp_name} {route}: unexpected bg {metrics['bg']}")
                    if metrics["brokenImgs"]:
                        failures.append(f"{vp_name} {route}: broken images {metrics['brokenImgs']}")
                    if vp_name == "desktop" and metrics["navLabels"] != EXPECTED_NAV:
                        failures.append(f"{vp_name} {route}: nav mismatch {metrics['navLabels']}")
                    if metrics["h1Count"] != 1:
                        failures.append(f"{vp_name} {route}: expected 1 H1, got {metrics['h1Count']}")
                    if console_errors:
                        failures.append(f"{vp_name} {route}: JS errors {console_errors}")

                    page.screenshot(path=str(shots_dir / f"{vp_name}_{slug}.png"), full_page=False)

                if vp_name == "desktop":
                    inter = run_interactive_desktop_checks(page, base_url)
                    for cname, cres in inter.items():
                        if not cres["passed"]:
                            failures.append(f"interactive {cname} failed: {cres}")
                    print("INTERACTIVE CHECKS:", json.dumps({k: v["passed"] for k, v in inter.items()}))
                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(f"PLAYWRIGHT SHOTS: {shots_dir}")
    if failures:
        print("PLAYWRIGHT FAILURES:", file=sys.stderr)
        for f in failures:
            print("  !", f, file=sys.stderr)
        return 1
    print(f"PLAYWRIGHT PASS: {len(ROUTES)} routes x {len(VIEWPORTS)} viewports, 0 errors, 0 broken images, 0 overflow.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
