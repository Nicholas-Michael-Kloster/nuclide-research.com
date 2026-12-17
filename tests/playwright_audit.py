#!/usr/bin/env python3
"""Headless Chromium QA verifier for all 9 routes and interactive labs of nuclide-research.com (v50)."""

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
    ("projects", "/projects/"),
    ("ablation", "/ablation/"),
    ("zoe", "/zoe/"),
    ("equations", "/equations/"),
    ("research", "/research/"),
    ("evidence", "/evidence/"),
    ("capabilities", "/capabilities/"),
    ("about", "/about/"),
]
EXPECTED_NAV = ["Home", "Systems", "Equations", "Research", "Zoe", "About"]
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

    # 1. /equations/: preset -> tie3 + tau slider -> #eq-vol-out updates
    page.goto(f"{base_url}/equations/", wait_until="networkidle")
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
    checks["equations_volume_lab"] = {
        "passed": bool(after_vol) and after_vol != before_vol,
        "before_len": len(before_vol),
        "after": after_vol[:120],
    }

    # 2. /research/: search "Shannon" drops count < 39; reset returns to 39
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
    checks["research_monograph_filter"] = {
        "passed": (0 < filtered_num < 39) and (reset_num == 39),
        "filtered_text": filtered_text,
        "reset_text": reset_text,
    }

    # 3. /ablation/: click non-default [data-cp-tab] -> aria-selected="true" and panel switches
    page.goto(f"{base_url}/ablation/", wait_until="networkidle")
    tabs = page.locator("[data-cp-tab]")
    tab_count = tabs.count()
    target_tab = None
    target_key = ""
    for idx in range(tab_count):
        cand = tabs.nth(idx)
        if cand.get_attribute("aria-selected") != "true":
            target_tab = cand
            target_key = cand.get_attribute("data-cp-tab") or ""
            break
    if target_tab is not None and target_key:
        target_tab.click()
        is_selected = target_tab.get_attribute("aria-selected") == "true"
        panel = page.locator(f'[data-cp-panel="{target_key}"]')
        panel_visible = panel.is_visible() and (panel.get_attribute("hidden") is None)
        cp_ok = is_selected and panel_visible
    else:
        cp_ok = False
    checks["ablation_cyber_physical_tabs"] = {
        "passed": cp_ok,
        "selected_key": target_key,
    }

    # 4. /zoe/: click [data-sister-key="sage"] -> #sister-detail-panel updates + CSS layout regression; #lab-scan-btn -> [LAB_TERM_001]
    page.goto(f"{base_url}/zoe/", wait_until="networkidle")
    sister_before = page.locator("#sister-detail-panel").inner_text().strip()
    page.locator('[data-sister-key="sage"]').click()
    sister_after = page.locator("#sister-detail-panel").inner_text().strip()
    sister_style = page.evaluate("""() => {
        const panel = document.getElementById('sister-detail-panel');
        if (!panel) return { ok: false, reason: 'missing_panel' };
        const grid = panel.querySelector('.eq-metric-grid');
        const badge = panel.querySelector('.tier-badge');
        const pill = panel.querySelector('.platform-pill');
        if (!grid || !badge || !pill) {
            return { ok: false, reason: 'missing_elements', hasGrid: !!grid, hasBadge: !!badge, hasPill: !!pill };
        }
        const gridDisplay = getComputedStyle(grid).display;
        const badgeBg = getComputedStyle(badge).backgroundColor;
        const pillBg = getComputedStyle(pill).backgroundColor;
        const bRect = badge.getBoundingClientRect();
        const pRect = pill.getBoundingClientRect();
        const positiveSpacing = (pRect.left > bRect.right) || (pRect.top > bRect.bottom);
        const ok = (
            gridDisplay === 'grid'
            && badgeBg !== 'rgba(0, 0, 0, 0)'
            && pillBg !== 'rgba(0, 0, 0, 0)'
            && positiveSpacing
        );
        return {
            ok,
            gridDisplay,
            badgeBg,
            pillBg,
            positiveSpacing,
            hGap: pRect.left - bRect.right,
            vGap: pRect.top - bRect.bottom,
        };
    }""")
    sister_ok = bool(sister_after) and (sister_after != sister_before or "sage" in sister_after.lower()) and bool(sister_style.get("ok"))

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
        "sister_style": sister_style,
        "lab_ok": lab_ok,
        "raw_leaked": raw_leaked,
    }

    # 5. /projects/: click [data-gallery-filter="cli"], open visible .app-shot-frame img -> verify .shot-lightbox-close styling -> Escape closes .shot-lightbox
    page.goto(f"{base_url}/projects/", wait_until="networkidle")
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
        const borderStyle = cs.borderTopStyle;
        const borderColor = cs.borderTopColor;
        const bg = cs.backgroundColor;
        const ok = (
            btn.classList.contains('btn-on-dark')
            && borderStyle !== 'none'
            && borderColor !== 'rgba(0, 0, 0, 0)'
            && bg !== 'rgba(0, 0, 0, 0)'
            && bg !== 'rgb(239, 239, 239)'
        );
        return { ok, borderStyle, borderColor, bg };
    }""")
    page.keyboard.press("Escape")
    closed_ok = not lightbox.is_visible()
    checks["projects_gallery_and_lightbox"] = {
        "passed": filter_ok and opened_ok and bool(close_btn_style.get("ok")) and closed_ok,
        "visible_cli": visible_cli,
        "visible_non_cli": visible_non_cli,
        "opened_ok": opened_ok,
        "close_btn_style": close_btn_style,
        "closed_ok": closed_ok,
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
        out_dir = Path(tempfile.mkdtemp(prefix="nuclide_qa_"))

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
                        const navContainer = document.querySelector('nav.site-nav') || document.querySelector('header nav') || document.querySelector('nav');
                        const navLinks = navContainer ? [...navContainer.querySelectorAll('a')].map(a => a.innerText.trim()) : [];
                        const allVisibleText = document.body.innerText || '';
                        const targetTopLinks = document.querySelectorAll('a[target="_top"]').length;
                        const brokenImages = [...document.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).length;

                        return {
                            htmlBg: htmlStyle.backgroundColor,
                            bodyBg: bodyStyle.backgroundColor,
                            buildAttr: mainEl ? mainEl.getAttribute('data-nuclide-build') : null,
                            overflowX,
                            nestedScrollables,
                            navLinks,
                            targetTopLinks,
                            hasEmDash: /\\u2014/.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            brokenImages
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=True)

                    checks = {
                        "canvas_obsidian_0b0d11": (
                            metrics["htmlBg"] == "rgb(11, 13, 17)"
                            and metrics["bodyBg"] == "rgb(11, 13, 17)"
                        ),
                        "v50_build": metrics["buildAttr"] == "v50",
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_6_nav": metrics["navLinks"] == EXPECTED_NAV,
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
                    interactive_results = run_interactive_desktop_checks(page, base_url)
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
