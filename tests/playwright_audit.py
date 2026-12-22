#!/usr/bin/env python3
"""Headless Chromium QA verifier for all 12 Editorial Academic Press routes and interactive labs of nuclide-research.com (v52-editorial)."""

from __future__ import annotations

import functools
import http.server
import json
import os
from pathlib import Path
import re
import shutil
import socketserver
import sys
import tempfile
import threading

REPO_ROOT = Path(__file__).resolve().parent.parent
ROUTES = [
    ("home", "/"),
    ("portfolio", "/portfolio/"),
    ("projects", "/projects/"),
    ("ai-infra", "/ai-infra/"),
    ("ablation", "/ablation/"),
    ("zoe", "/zoe/"),
    ("research", "/research/"),
    ("equations", "/equations/"),
    ("evidence", "/evidence/"),
    ("capabilities", "/capabilities/"),
    ("about", "/about/"),
    ("certifications", "/certifications/"),
]
EXPECTED_NAV = [
    "Home",
    "Portfolio",
    "Software",
    "AI Infra",
    "Ablation",
    "Zoe",
    "Papers",
    "Equations",
    "About",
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


def run_interactive_desktop_checks(page, base_url: str, out_dir: Path) -> dict[str, dict[str, object]]:
    checks: dict[str, dict[str, object]] = {}

    # 0. / (Editorial Home): Warm archival paper theme, clean typography, zero popups, and Atlas tab switcher
    page.goto(f"{base_url}/", wait_until="networkidle")
    home_state = page.evaluate("""() => {
        const cs = getComputedStyle(document.body);
        return {
            theme: document.documentElement.getAttribute('data-theme'),
            bodyBg: cs.backgroundColor,
            popups: document.querySelectorAll('#zoe-popup-fab, #y2k-popup-modal, #y2k-mobile-banner, #y2k-pop-fab, .gem-aes-bar, .gem-drive-dock').length,
        };
    }""")
    page.locator('[data-atlas-tab="zoe"]').click()
    zoe_panel_vis = page.locator('[data-atlas-panel="zoe"]').is_visible()
    page.locator('[data-atlas-tab="portfolio"]').click()
    checks["editorial_home_and_zero_popups"] = {
        "passed": (
            home_state["theme"] == "editorial"
            and home_state["bodyBg"] == "rgb(255, 255, 255)"
            and home_state["popups"] == 0
            and zoe_panel_vis
        ),
        "state": home_state,
        "zoe_panel_vis": zoe_panel_vis,
    }

    # 1. /portfolio/: 10-CVE Filter + SafeConvert <1 ms Escape Zeroization + Recruiter Dossier JSON/Text Builder
    page.goto(f"{base_url}/portfolio/", wait_until="networkidle")
    page.locator('[data-cve-filter="critical-high"]').click()
    cve_txt = page.locator("#pf-cve-count").inner_text().strip()
    page.locator('[data-cve-filter="all"]').click()
    cve_all_txt = page.locator("#pf-cve-count").inner_text().strip()

    page.fill("#pf-safe-input", "4200")
    page.locator("#pf-safe-input").press("Escape")
    safe_out = page.locator("#pf-safe-out").inner_text()

    page.select_option("#pf-dossier-format", "json")
    dossier_json_raw = page.locator("#pf-dossier-out").inner_text().strip()
    dossier_parsed = json.loads(dossier_json_raw)
    checks["portfolio_cve_safeconvert_and_dossier"] = {
        "passed": (
            "4 of 10" in cve_txt
            and "10 of 10" in cve_all_txt
            and "ZEROIZED" in safe_out
            and dossier_parsed.get("candidate") == "Nicholas Michael Kloster"
            and dossier_parsed.get("repositories", {}).get("github_public_total") == 34
        ),
        "cve_crit_high": cve_txt,
        "cve_all": cve_all_txt,
        "safe_zeroized": "ZEROIZED" in safe_out,
    }

    # 2. /projects/: 144-Program Software Directory (incl. BARE & aimap) + On-Site Viewer + Drive Downloads + Security OS + Lightbox
    page.goto(f"{base_url}/projects/", wait_until="networkidle")
    arsenal_bars = page.locator("#repos-arsenal-bars svg rect").count()
    repos_initial = page.locator("#repos-count-label").inner_text().strip()
    page.locator('[data-repo-filter="drive-vault"]').click()
    repos_drive = page.locator("#repos-count-label").inner_text().strip()
    page.locator('[data-repo-filter="all"]').click()
    page.fill("#repos-search-input", "BARE")
    repos_bare = page.locator("#repos-count-label").inner_text().strip()
    page.locator(".software-inspect-btn").first.click()
    viewer_vis = page.locator("#software-viewer-panel").is_visible()
    page.fill("#repos-search-input", "VisorGraph")
    repos_search = page.locator("#repos-count-label").inner_text().strip()
    page.locator("#repos-reset-btn").click()
    repos_reset = page.locator("#repos-count-label").inner_text().strip()

    secos_before = page.locator("#secos-output").inner_text().strip()
    page.select_option("#secos-target", "versal")
    secos_after = page.locator("#secos-output").inner_text().strip()

    page.locator('[data-gallery-filter="cli"]').click()
    visible_cli = page.locator('[data-shot-cat="cli"]:not(.is-hidden)').count()
    visible_non_cli = page.locator('[data-shot-cat]:not([data-shot-cat="cli"]):not(.is-hidden)').count()
    filter_ok = visible_cli > 0 and visible_non_cli == 0

    page.locator(".app-shot-frame img >> visible=true").first.click()
    lightbox = page.locator(".shot-lightbox")
    opened_ok = lightbox.count() == 1 and lightbox.is_visible()
    close_btn_style = page.evaluate("""() => {
        const btn = document.querySelector('.shot-lightbox-close');
        if (!btn) return { ok: false, reason: 'missing_close_btn' };
        const cs = getComputedStyle(btn);
        return {
            ok: btn.classList.contains('btn-on-dark') && cs.borderTopStyle !== 'none' && cs.backgroundColor !== 'rgba(0, 0, 0, 0)',
            borderStyle: cs.borderTopStyle,
            bg: cs.backgroundColor
        };
    }""")
    page.keyboard.press("Escape")
    closed_ok = not lightbox.is_visible()
    checks["projects_144software_secos_and_lightbox"] = {
        "passed": (
            arsenal_bars == 8
            and "144 of 144" in repos_initial
            and "110 of 144" in repos_drive
            and "1 of 144" in repos_search
            and "144 of 144" in repos_reset
            and ("1 of 144" in repos_bare or "2 of 144" in repos_bare or "3 of 144" in repos_bare)
            and viewer_vis
            and secos_after != secos_before
            and filter_ok
            and opened_ok
            and bool(close_btn_style.get("ok"))
            and closed_ok
        ),
        "arsenal_bars": arsenal_bars,
        "repos_initial": repos_initial,
        "repos_drive": repos_drive,
        "repos_bare": repos_bare,
        "viewer_vis": viewer_vis,
        "repos_search": repos_search,
        "lightbox_ok": opened_ok and closed_ok,
    }

    # 3. /ai-infra/: 33 Categories, 111 Platforms, 12 Full Wires Switcher, and 515 Field Reports Search/Pagination
    page.goto(f"{base_url}/ai-infra/", wait_until="networkidle")
    cat_count = page.locator("#ai-atlas-cat-grid .atlas-card").count()
    plat_txt = page.locator("#ai-plat-count").inner_text().strip()
    wire_before = page.locator("#ai-wire-reader h3").inner_text().strip()
    page.locator("#ai-wires-tabs button").nth(2).click()
    wire_after = page.locator("#ai-wire-reader h3").inner_text().strip()

    posts_initial = page.locator("#ai-posts-count").inner_text().strip()
    page.locator("#ai-posts-next").click()
    page_two = page.locator("#ai-posts-page-info").inner_text().strip()
    page.fill("#ai-posts-search", "Ollama")
    posts_ollama = page.locator("#ai-posts-count").inner_text().strip()
    page.fill("#ai-posts-search", "")
    page.locator("#ai-atlas-cat-grid [data-cat-num]").first.click()
    cat_banner_vis = page.locator("#ai-active-cat-banner").is_visible()
    page.locator("#ai-clear-cat-btn").click()
    cat_banner_cleared = not page.locator("#ai-active-cat-banner").is_visible()
    checks["ai_infra_33cat_12wires_515posts"] = {
        "passed": (
            cat_count == 33
            and "111 of 111" in plat_txt
            and bool(wire_after)
            and wire_after != wire_before
            and "515 of 515" in posts_initial
            and "Page 2 of" in page_two
            and "of 515" in posts_ollama
            and not posts_ollama.startswith("Matching 515")
            and cat_banner_vis
            and cat_banner_cleared
        ),
        "cat_count": cat_count,
        "plat_txt": plat_txt,
        "wire_switched": wire_after != wire_before,
        "posts_initial": posts_initial,
        "posts_ollama": posts_ollama,
        "cat_cross_filter": cat_banner_vis and cat_banner_cleared,
    }

    # 4. /equations/: preset -> tie3 + tau slider -> #eq-vol-out updates + dynamic SVG waterline rendered
    page.goto(f"{base_url}/equations/", wait_until="networkidle")
    lab_volume_exists = page.locator("#lab-volume").count() == 1
    before_vol = page.locator("#eq-vol-out").inner_text().strip()
    page.select_option("#eq-vol-preset", "tie3")
    page.locator("#eq-vol-tau").evaluate(
        """el => {
            el.value = '0.20';
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }"""
    )
    after_vol = page.locator("#eq-vol-out").inner_text().strip()
    svg_bars = page.locator("#eq-vol-svg rect").count()
    res_curve = page.locator("#eq-res-svg polyline").count()
    res_dot = page.locator("#eq-res-svg circle").count()
    cons_bars = page.locator("#eq-cons-svg rect").count()
    kong_before = page.locator("#eq-kong-out").inner_text().strip()
    page.locator("#eq-kong-tmax").evaluate(
        """el => {
            el.value = '0.14';
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }"""
    )
    kong_after = page.locator("#eq-kong-out").inner_text().strip()
    kong_paths = page.locator("#eq-kong-svg path").count()
    checks["equations_volume_lab_and_svg"] = {
        "passed": (
            lab_volume_exists
            and bool(after_vol)
            and after_vol != before_vol
            and svg_bars >= 4
            and res_curve == 1
            and res_dot == 1
            and cons_bars >= 4
            and bool(kong_after)
            and kong_after != kong_before
            and kong_paths >= 3
        ),
        "lab_volume_exists": lab_volume_exists,
        "svg_rects": svg_bars,
        "res_curve_and_dot": [res_curve, res_dot],
        "cons_bars": cons_bars,
        "kong_paths": kong_paths,
        "after": after_vol[:120],
    }

    # 5. /research/: search "Shannon" drops count < 40; reset returns to 40; sort flips #01 <-> #40
    page.goto(f"{base_url}/research/", wait_until="networkidle")
    page.fill("#monograph-search", "Shannon")
    filtered_text = page.locator("#monograph-count").inner_text().strip()
    m_filtered = re.search(r"\d+", filtered_text)
    filtered_num = int(m_filtered.group(0)) if m_filtered else -1
    page.locator('[data-paper-filter="all"]').click()
    page.fill("#monograph-search", "")
    reset_text = page.locator("#monograph-count").inner_text().strip()
    m_reset = re.search(r"\d+", reset_text)
    reset_num = int(m_reset.group(0)) if m_reset else -1
    page.locator("#monograph-sort-btn").click()
    first_id_desc = page.locator("#monograph-grid [data-paper-id]").first.get_attribute("data-paper-id")
    checks["research_monograph_filter"] = {
        "passed": (0 < filtered_num < 40) and (reset_num == 40) and first_id_desc == "40",
        "filtered_text": filtered_text,
        "reset_text": reset_text,
        "first_id_desc": first_id_desc,
    }

    # 6. /ablation/: calm single-format Ablation Updates ledger + non-default [data-cp-tab] + zero floating popups
    page.goto(f"{base_url}/", wait_until="networkidle")
    home_bulletin_items = page.locator(".ablation-ticker-item").count()
    marquee_anim = page.eval_on_selector(".ablation-ticker-track", "el => getComputedStyle(el).animationName")
    page.goto(f"{base_url}/ablation/", wait_until="networkidle")
    upd_cards = page.locator("#ablation-updates-list .ablation-update-card").count()
    pager_count = page.locator(".ablation-updates-pager").count()
    zero_popups = page.locator("#zoe-popup-fab, #y2k-popup-modal, #y2k-mobile-banner").count() == 0

    tabs = page.locator("[data-cp-tab]")
    target_tab = None
    target_key = ""
    for idx in range(tabs.count()):
        cand = tabs.nth(idx)
        if cand.get_attribute("aria-selected") != "true":
            target_tab = cand
            target_key = cand.get_attribute("data-cp-tab") or ""
            break
    if target_tab is not None and target_key:
        target_tab.click()
        is_selected = target_tab.get_attribute("aria-selected") == "true"
        panel = page.locator(f'[data-cp-panel="{target_key}"]')
        cp_ok = is_selected and panel.is_visible() and (panel.get_attribute("hidden") is None)
    else:
        cp_ok = False
    checks["ablation_updates_and_tabs"] = {
        "passed": cp_ok and upd_cards >= 5 and home_bulletin_items == 3 and marquee_anim == "none" and pager_count >= 2 and zero_popups,
        "selected_key": target_key,
        "upd_cards": upd_cards,
        "home_bulletin_items": home_bulletin_items,
        "marquee_anim": marquee_anim,
        "pager_count": pager_count,
        "zero_popups": zero_popups,
    }

    # 7. /zoe/: click [data-sister-key="sage"] + 0-token router + Lab Redaction
    page.goto(f"{base_url}/zoe/", wait_until="networkidle")
    sister_before = page.locator("#sister-detail-panel").inner_text().strip()
    page.locator('[data-sister-key="sage"]').click()
    sister_after = page.locator("#sister-detail-panel").inner_text().strip()
    sister_ok = bool(sister_after) and (sister_after != sister_before or "sage" in sister_after.lower())

    page.locator("#lab-scan-btn").click()
    sanitized_out = page.locator("#lab-sanitized-output").inner_text()
    raw_leaked = [
        tok for tok in ("GENE-NOVEL-42", "Assay-X7", "CMPD-8841", "IRB-2026-0412", "/home/researcher/")
        if tok in sanitized_out
    ]
    lab_ok = ("[LAB_TERM_001]" in sanitized_out) and (len(raw_leaked) == 0)
    checks["zoe_sisters_and_lab_redaction"] = {
        "passed": sister_ok and lab_ok,
        "sister_ok": sister_ok,
        "lab_ok": lab_ok,
        "raw_leaked": raw_leaked,
    }

    # 8. /certifications/: 126 earned credentials in 4 clean columns (no Date/Hours/Status/In-Progress clutter) + zero PII IDs
    page.goto(f"{base_url}/certifications/", wait_until="networkidle")
    certs_init = page.locator("#certs-count").inner_text().strip()
    certs_headers = [
        page.locator("#certs-explorer-app thead th").nth(i).inner_text().strip()
        for i in range(page.locator("#certs-explorer-app thead th").count())
    ]
    certs_toggle_absent = page.locator("#certs-status-toggle").count() == 0
    page.locator("#certs-explorer-app").scroll_into_view_if_needed()
    page.screenshot(path=str(out_dir / "certifications_table_1440x900.png"), full_page=False)
    page.locator('[data-cert-agency="dc3"]').click()
    certs_dc3 = page.locator("#certs-count").inner_text().strip()
    page.locator('[data-cert-agency="all"]').click()
    page.fill("#certs-search", "CYB203")
    certs_cyb = page.locator("#certs-count").inner_text().strip()
    page.locator("#certs-reset").click()
    certs_reset = page.locator("#certs-count").inner_text().strip()
    certs_dom_txt = page.locator("body").inner_text()
    certs_pii_leaks = [tok for tok in ("1505393089", "6656172", "1984890", "10152708", "uvmbu2zw5D") if tok.lower() in certs_dom_txt.lower()]
    dc3_track_cards = page.locator("#certs-dc3-domains .atlas-card").count()
    checks["certifications_ledger_and_privacy"] = {
        "passed": (
            certs_headers == ["Code", "Credential / Course", "Issuing Authority", "Domain"]
            and certs_toggle_absent
            and "126 of 126" in certs_init
            and "62 of 126" in certs_dc3
            and "1 of 126" in certs_cyb
            and "126 of 126" in certs_reset
            and dc3_track_cards == 11
            and len(certs_pii_leaks) == 0
        ),
        "headers": certs_headers,
        "init": certs_init,
        "dc3": certs_dc3,
        "cyb203": certs_cyb,
        "dc3_tracks": dc3_track_cards,
        "pii_leaks": certs_pii_leaks,
    }

    return checks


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
        out_dir = Path(tempfile.mkdtemp(prefix="nuclide_v51_qa_"))

    httpd, port = start_server(REPO_ROOT)
    base_url = f"http://127.0.0.1:{port}"
    results = []
    interactive_results: dict[str, dict[str, object]] = {}
    passed = True

    try:
        with sync_playwright() as p:
            chrome_bin = (
                shutil.which("google-chrome")
                or shutil.which("google-chrome-stable")
                or shutil.which("chromium")
                or shutil.which("brave-browser")
                or shutil.which("brave")
                or ("/snap/bin/brave" if Path("/snap/bin/brave").is_file() else None)
            )
            launch_kwargs = {"headless": True}
            if chrome_bin:
                launch_kwargs["executable_path"] = chrome_bin
            browser = p.chromium.launch(**launch_kwargs)

            for vp_name, vw, vh in VIEWPORTS:
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, device_scale_factor=1)
                page = ctx.new_page()
                page_errors: list[str] = []
                console_errors: list[str] = []
                external_requests: list[str] = []
                failed_requests: list[str] = []

                def on_request(req):
                    rurl = req.url
                    if not (rurl.startswith(base_url) or rurl.startswith("data:")):
                        external_requests.append(rurl)

                def on_console(msg):
                    if msg.type == "error":
                        console_errors.append(msg.text)

                def on_response(res):
                    if res.status >= 400:
                        failed_requests.append(f"HTTP {res.status}: {res.url}")

                page.on("pageerror", lambda e: page_errors.append(str(e)))
                page.on("console", on_console)
                page.on("request", on_request)
                page.on("requestfailed", lambda req: failed_requests.append(f"{req.url}: {req.failure}"))
                page.on("response", on_response)

                for slug, route in ROUTES:
                    page_errors.clear()
                    console_errors.clear()
                    external_requests.clear()
                    failed_requests.clear()

                    url = f"{base_url}{route}"
                    page.goto(url, wait_until="networkidle")

                    metrics = page.evaluate("""() => {
                        const bodyStyle = getComputedStyle(document.body);
                        const mainEl = document.getElementById('main');
                        const overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
                        const nestedScrollables = [...document.querySelectorAll('*')].filter(el => {
                            if (el === document.documentElement || el === document.body) return false;
                            const s = getComputedStyle(el);
                            const oy = s.overflowY;
                            return (oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 2;
                        }).length;
                        const navContainer = document.querySelector('nav.site-nav') || document.querySelector('header nav');
                        const navLinks = navContainer ? [...navContainer.querySelectorAll('a')].map(a => a.innerText.trim()) : [];
                        const allVisibleText = document.body.innerText || '';
                        const targetTopLinks = document.querySelectorAll('a[target="_top"]').length;
                        const brokenImages = [...document.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).length;
                        const unwantedChrome = document.querySelectorAll('#zoe-popup-fab, #y2k-popup-modal, #y2k-mobile-banner, #y2k-pop-fab, .gem-aes-bar, .gem-drive-dock').length;

                        return {
                            theme: document.documentElement.getAttribute('data-theme'),
                            bodyBg: bodyStyle.backgroundColor,
                            buildAttr: mainEl ? mainEl.getAttribute('data-nuclide-build') : null,
                            overflowX,
                            nestedScrollables,
                            navLinks,
                            targetTopLinks,
                            hasEmDash: /\\u2014/.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            brokenImages,
                            unwantedChrome
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=False)

                    checks = {
                        "editorial_paper_theme": (
                            metrics["theme"] == "editorial"
                            and metrics["bodyBg"] == "rgb(255, 255, 255)"
                        ),
                        "v52_build": metrics["buildAttr"] == "v52-editorial",
                        "zero_popups_and_retro_chrome": metrics["unwantedChrome"] == 0,
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_9_nav": metrics["navLinks"] == EXPECTED_NAV,
                        "no_target_top": metrics["targetTopLinks"] == 0,
                        "clean_text": not (metrics["hasEmDash"] or metrics["hasNuClide"]),
                        "zero_broken_images": metrics["brokenImages"] == 0,
                        "no_page_errors": len(page_errors) == 0,
                        "no_console_errors": len(console_errors) == 0,
                        "no_external_requests": len(external_requests) == 0,
                        "no_failed_requests": len(failed_requests) == 0,
                    }
                    ok = all(checks.values())
                    if not ok:
                        passed = False
                    results.append({
                        "slug": slug,
                        "viewport": vp_name,
                        "screenshot": str(shot_path),
                        "checks": checks,
                        "passed": ok,
                    })

                if vp_name == "desktop":
                    page_errors.clear()
                    console_errors.clear()
                    external_requests.clear()
                    failed_requests.clear()
                    interactive_results = run_interactive_desktop_checks(page, base_url, out_dir)
                    interactive_runtime_ok = (
                        len(page_errors) == 0
                        and len(console_errors) == 0
                        and len(external_requests) == 0
                        and len(failed_requests) == 0
                    )
                    interactive_results["runtime_clean"] = {
                        "passed": interactive_runtime_ok,
                        "page_errors": list(page_errors),
                        "console_errors": list(console_errors),
                        "external_requests": list(external_requests),
                        "failed_requests": list(failed_requests),
                    }
                    if not all(v.get("passed", False) for v in interactive_results.values()):
                        passed = False

                if vp_name == "mobile":
                    page.goto(f"{base_url}/", wait_until="networkidle")
                    mob_popups = page.locator("#y2k-mobile-banner, #y2k-pop-fab, #y2k-popup-modal, #zoe-popup-fab").count()
                    mob_overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1")
                    mob_ok = (mob_popups == 0) and (not mob_overflow)
                    interactive_results["mobile_clean_zero_popups"] = {
                        "passed": mob_ok,
                        "popup_nodes": mob_popups,
                        "no_overflow_x": not mob_overflow,
                    }
                    if not mob_ok:
                        passed = False

                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(
        json.dumps(
            {
                "passed": passed,
                "route_count": len(ROUTES),
                "qa_dir": str(out_dir),
                "results": results,
                "interactive_checks": interactive_results,
            },
            indent=2,
        )
    )
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
