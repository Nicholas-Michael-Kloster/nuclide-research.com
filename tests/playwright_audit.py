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
    "Research",
    "Papers",
    "Tools",
    "Equations",
    "Ablation",
    "Zoe",
    "AI Security",
    "About",
]
DARK_SURFACES = {
    "home", "portfolio", "projects", "ai-infra", "ablation", "zoe",
    "research", "equations", "evidence", "capabilities", "about", "certifications",
}
CERT_MULTI_AUTH_FORBIDDEN_RE = re.compile(
    r"(?:Emergency Management Institute|Idaho National Laboratory|National Emergency Response and Recovery Training Center|Center for Development of Security Excellence|Communications-Electronics Command|The Department of Defense Cyber Crime Center|\(DC3\)|\(FEMA\)|\(CISA\))"
)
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

    # 0. / (Exact deepmind.google Original 16-Ellipse Caustic Hero, Floating Switcher, 4-Row Drawer, Swipeable Systems, 1:1 Research, Clean Footer)
    page.goto(f"{base_url}/", wait_until="networkidle")
    page.wait_for_timeout(400)
    home_state = page.evaluate("""() => {
        const cs = getComputedStyle(document.body);
        const h1 = document.querySelector('main h1');
        const heroEllipses = document.querySelectorAll('.dm-hero-caustic-ring ellipse').length;
        const cardEllipses = document.querySelectorAll('.dm-poster-caustic ellipse').length;
        const heroParas = [...document.querySelectorAll('.dm-hero-fullbleed p')].length;
        const sysTaglines = [...document.querySelectorAll('.dm-sys-tagline')].map(p => (p.innerText || '').trim().split(/\\s+/).length);
        const resTitles = [...document.querySelectorAll('.dm-res-title')].map(h => (h.innerText || '').trim().split(/\\s+/).length);
        const headerBrandImgs = document.querySelectorAll('header .brand-mark img, header .brand-mark svg').length;
        return {
            theme: document.documentElement.getAttribute('data-theme'),
            htmlSurface: document.documentElement.getAttribute('data-surface'),
            mainSurface: document.getElementById('main')?.getAttribute('data-surface'),
            bodyBg: cs.backgroundColor,
            headerVisible: Boolean(document.querySelector('header.site-header')),
            headerBrandImgs,
            brandText: (document.querySelector('header .brand-mark')?.innerText || '').trim(),
            h1Text: (h1?.innerText || '').trim(),
            heroParas,
            heroEllipses,
            cardEllipses,
            systemsCount: document.querySelectorAll('.dm-systems-track .dm-sys-card').length,
            sysMaxWords: sysTaglines.length ? Math.max(...sysTaglines) : 99,
            researchCount: document.querySelectorAll('.dm-research-feed .dm-res-card').length,
            resMaxWords: resTitles.length ? Math.max(...resTitles) : 99,
            footerVisible: Boolean(document.querySelector('footer.dm-footer')),
            popups: document.querySelectorAll('#zoe-popup-fab, #y2k-popup-modal, #y2k-mobile-banner, #y2k-pop-fab, .gem-aes-bar, .gem-drive-dock').length,
        };
    }""")

    # Test floating Ecosystem Switcher popover
    page.locator("[data-eco-toggle]").click()
    eco_open_items = page.locator("[data-eco-menu] .eco-item").count()
    eco_visible = page.locator("[data-eco-menu]").is_visible()
    page.keyboard.press("Escape")
    eco_closed = not page.locator("[data-eco-menu]").is_visible()

    # Test full-screen 4-row menu drawer
    page.locator("[data-nav-toggle]").click()
    drawer_visible = page.locator("[data-nav-drawer]").is_visible()
    drawer_rows = page.locator("[data-nav-drawer] [data-drawer-acc]").count()
    drawer_actions = page.locator("[data-nav-drawer] .nav-drawer-action").count()
    page.locator('[data-drawer-acc="systems"]').click()
    drawer_sub_open = page.locator("#drawer-sub-systems").is_visible()
    page.locator("[data-nav-toggle]").click()
    drawer_closed = not page.locator("[data-nav-drawer]").is_visible()

    # Unified Obsidian Dark enforcement (zero light-mode toggles anywhere)
    theme_toggle_count = page.locator("[data-dm-theme-toggle]").count()

    checks["deepmind_home_caustic_switcher_drawer_and_cards"] = {
        "passed": (
            home_state["theme"] == "editorial"
            and home_state["htmlSurface"] == "gemma-dark"
            and home_state["mainSurface"] == "gemma-dark"
            and home_state["bodyBg"] == "rgb(11, 11, 13)"
            and theme_toggle_count == 0
            and home_state["headerVisible"]
            and home_state["headerBrandImgs"] == 0
            and home_state["brandText"] == "Nuclide Research"
            and home_state["h1Text"] == "Operational Metacognition"
            and home_state["heroParas"] == 0
            and home_state["heroEllipses"] == 16
            and home_state["cardEllipses"] == 16
            and home_state["systemsCount"] == 4
            and home_state["sysMaxWords"] <= 7
            and home_state["researchCount"] == 3
            and home_state["resMaxWords"] <= 9
            and home_state["footerVisible"]
            and home_state["popups"] == 0
            and eco_visible
            and eco_open_items == 6
            and eco_closed
            and drawer_visible
            and drawer_rows == 4
            and drawer_actions == 2
            and drawer_sub_open
            and drawer_closed
        ),
        "state": home_state,
        "eco": [eco_visible, eco_open_items, eco_closed],
        "drawer": [drawer_visible, drawer_rows, drawer_actions, drawer_sub_open, drawer_closed],
    }

    # 1. /portfolio/: 10-CVE Filter + 210-Certification Master Directory Filter/Search + SafeConvert <1 ms Escape Zeroization + Recruiter Dossier JSON/Text Builder
    page.goto(f"{base_url}/portfolio/", wait_until="networkidle")
    page.locator('[data-cve-filter="critical-high"]').click()
    cve_txt = page.locator("#pf-cve-count").inner_text().strip()
    page.locator('[data-cve-filter="all"]').click()
    cve_all_txt = page.locator("#pf-cve-count").inner_text().strip()

    pf_certs_total_rows = page.locator("#pf-certs-body tr[data-pf-cert-cat]").count()
    pf_certs_group_rows = page.locator("#pf-certs-body tr.cert-group-row").count()
    page.locator('[data-pf-cert-filter="fema"]').click()
    pf_fema_txt = page.locator("#pf-certs-count").inner_text().strip()
    page.locator('[data-pf-cert-filter="cisa"]').click()
    pf_cisa_txt = page.locator("#pf-certs-count").inner_text().strip()
    page.locator('[data-pf-cert-filter="dc3"]').click()
    pf_dc3_txt = page.locator("#pf-certs-count").inner_text().strip()
    page.locator('[data-pf-cert-filter="all"]').click()
    page.fill("#pf-certs-search", "ICSJWG Session 12")
    pf_icsjwg_txt = page.locator("#pf-certs-count").inner_text().strip()
    page.locator("#pf-certs-reset").click()
    pf_reset_txt = page.locator("#pf-certs-count").inner_text().strip()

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
            and pf_certs_total_rows == 210
            and pf_certs_group_rows == 13
            and "56 of 210" in pf_fema_txt
            and "47 of 210" in pf_cisa_txt
            and "89 of 210" in pf_dc3_txt
            and "1 of 210" in pf_icsjwg_txt
            and "210 of 210" in pf_reset_txt
            and "ZEROIZED" in safe_out
            and dossier_parsed.get("candidate") == "Nicholas Michael Kloster"
            and dossier_parsed.get("credentials", {}).get("fema") == 56
            and dossier_parsed.get("credentials", {}).get("cisa") == 47
            and dossier_parsed.get("credentials", {}).get("dod_cyber_crime_center") == 89
            and dossier_parsed.get("credentials", {}).get("earned_total") == 210
            and dossier_parsed.get("repositories", {}).get("github_public_total") == 37
            and "conformal-llm-routing" in dossier_parsed.get("repositories", {}).get("conformal_llm_routing", "")
            and "AI Reliability" in dossier_parsed.get("role_track", "")
        ),
        "cve_crit_high": cve_txt,
        "cve_all": cve_all_txt,
        "pf_certs_total_rows": pf_certs_total_rows,
        "pf_fema": pf_fema_txt,
        "pf_cisa": pf_cisa_txt,
        "pf_dc3": pf_dc3_txt,
        "pf_icsjwg": pf_icsjwg_txt,
        "pf_reset": pf_reset_txt,
        "safe_zeroized": "ZEROIZED" in safe_out,
    }

    # 2. /projects/: 180-Tool Directory (148 archive downloads incl. BARE, aimap, allium, tiptoe) + On-Site Viewer + Security OS + Lightbox
    page.goto(f"{base_url}/projects/", wait_until="networkidle")
    arsenal_bars = page.locator("#repos-arsenal-bars").count()
    repos_initial = page.locator("#repos-count-label").inner_text().strip()
    page.locator('[data-repo-filter="downloadable"]').click()
    repos_dl = page.locator("#repos-count-label").inner_text().strip()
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
    checks["projects_180tools_secos_and_lightbox"] = {
        "passed": (
            arsenal_bars == 0
            and "183 of 183" in repos_initial
            and "148 of 183" in repos_dl
            and "146 of 183" in repos_drive
            and ("1 of 183" in repos_search or "2 of 183" in repos_search)
            and "183 of 183" in repos_reset
            and ("of 183" in repos_bare and not repos_bare.startswith("Showing 183") and not repos_bare.startswith("Showing 0"))
            and viewer_vis
            and secos_after != secos_before
            and filter_ok
            and opened_ok
            and bool(close_btn_style.get("ok"))
            and closed_ok
        ),
        "arsenal_bars": arsenal_bars,
        "repos_initial": repos_initial,
        "repos_dl": repos_dl,
        "repos_drive": repos_drive,
        "repos_bare": repos_bare,
        "viewer_vis": viewer_vis,
        "repos_search": repos_search,
        "lightbox_ok": opened_ok and closed_ok,
    }

    # 3. /ai-infra/: 37 Integrated Tools, 33 Domains, 111 Platforms, 12 Threat Briefs Switcher (Zero "Essay"), and 537 Field Reports Search/Pagination
    page.goto(f"{base_url}/ai-infra/", wait_until="networkidle")
    tools_all_cnt = page.locator("#ai-tools-grid .ai-tool-card").count()
    page.locator('#ai-tools-stages [data-tool-stage="discover"]').click()
    tools_disc_cnt = page.locator("#ai-tools-grid .ai-tool-card").count()
    page.locator('#ai-tools-stages [data-tool-stage="all"]').click()
    cat_count = page.locator("#ai-atlas-cat-grid .atlas-card").count()
    plat_txt = page.locator("#ai-plat-count").inner_text().strip()
    wire_before = page.locator("#ai-wire-reader h3").inner_text().strip()
    brief_tool_chips = page.locator("#ai-wire-reader .dm-brief-tool-chip").count()
    page.locator("#ai-wires-tabs button").nth(2).click()
    wire_after = page.locator("#ai-wire-reader h3").inner_text().strip()
    ai_body_txt = page.locator("main").inner_text()
    no_essay_wording = not bool(re.search(r"\b(?:12\s+Essays|Essay\s+\d+|Previous\s+essay|Next\s+essay)\b", ai_body_txt, re.I))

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
    checks["ai_security_37tools_33dom_12briefs_537posts"] = {
        "passed": (
            tools_all_cnt == 37
            and tools_disc_cnt == 6
            and brief_tool_chips >= 2
            and no_essay_wording
            and cat_count == 33
            and "111 of 111" in plat_txt
            and bool(wire_after)
            and wire_after != wire_before
            and "537 of 537" in posts_initial
            and "Page 2 of" in page_two
            and "of 537" in posts_ollama
            and not posts_ollama.startswith("Matching 537")
            and cat_banner_vis
            and cat_banner_cleared
        ),
        "tools_all_cnt": tools_all_cnt,
        "tools_disc_cnt": tools_disc_cnt,
        "brief_tool_chips": brief_tool_chips,
        "no_essay_wording": no_essay_wording,
        "cat_count": cat_count,
        "plat_txt": plat_txt,
        "wire_switched": wire_after != wire_before,
        "posts_initial": posts_initial,
        "posts_ollama": posts_ollama,
        "cat_cross_filter": cat_banner_vis and cat_banner_cleared,
    }

    # 4. /equations/: Gemma obsidian dark surface + preset -> tie3 + tau slider -> #eq-vol-out updates + dynamic SVG waterline rendered
    page.goto(f"{base_url}/equations/", wait_until="networkidle")
    eq_surface = page.evaluate("""() => ({
        htmlSurface: document.documentElement.getAttribute('data-surface'),
        mainSurface: document.getElementById('main')?.getAttribute('data-surface'),
        bodyBg: getComputedStyle(document.body).backgroundColor,
    })""")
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
            eq_surface["htmlSurface"] == "gemma-dark"
            and eq_surface["mainSurface"] == "gemma-dark"
            and eq_surface["bodyBg"] == "rgb(11, 11, 13)"
            and lab_volume_exists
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
        "eq_surface": eq_surface,
        "lab_volume_exists": lab_volume_exists,
        "svg_rects": svg_bars,
        "res_curve_and_dot": [res_curve, res_dot],
        "cons_bars": cons_bars,
        "kong_paths": kong_paths,
        "after": after_vol[:120],
    }

    # 5. /research/: search "Shannon" drops count < 42; reset returns to 42; sort flips #01 <-> #42
    page.goto(f"{base_url}/research/", wait_until="networkidle")
    page.fill("#papers-search", "Shannon")
    filtered_text = page.locator("#papers-count").inner_text().strip()
    m_filtered = re.search(r"\d+", filtered_text)
    filtered_num = int(m_filtered.group(0)) if m_filtered else -1
    page.locator('[data-paper-filter="all"]').click()
    page.fill("#papers-search", "")
    reset_text = page.locator("#papers-count").inner_text().strip()
    m_reset = re.search(r"\d+", reset_text)
    reset_num = int(m_reset.group(0)) if m_reset else -1
    page.locator("#papers-sort-btn").click()
    first_id_desc = page.locator("#papers-grid [data-paper-id]").first.get_attribute("data-paper-id")
    checks["research_papers_filter"] = {
        "passed": (0 < filtered_num < 43) and (reset_num == 43) and first_id_desc == "43",
        "filtered_text": filtered_text,
        "reset_text": reset_text,
        "first_id_desc": first_id_desc,
    }

    # 6. /ablation/: Gemma obsidian dark surface + calm single-format Ablation Updates ledger + non-default [data-cp-tab] + zero floating popups
    page.goto(f"{base_url}/ablation/", wait_until="networkidle")
    ablation_surface = page.evaluate("""() => ({
        htmlSurface: document.documentElement.getAttribute('data-surface'),
        mainSurface: document.getElementById('main')?.getAttribute('data-surface'),
        bodyBg: getComputedStyle(document.body).backgroundColor,
    })""")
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
        "passed": (
            ablation_surface["htmlSurface"] == "gemma-dark"
            and ablation_surface["mainSurface"] == "gemma-dark"
            and ablation_surface["bodyBg"] == "rgb(11, 11, 13)"
            and cp_ok
            and upd_cards >= 5
            and pager_count >= 2
            and zero_popups
        ),
        "ablation_surface": ablation_surface,
        "selected_key": target_key,
        "upd_cards": upd_cards,
        "pager_count": pager_count,
        "zero_popups": zero_popups,
    }

    # 7. /zoe/: Gemma obsidian dark surface + click [data-sister-key="sage"] + 0-token router + Lab Redaction
    page.goto(f"{base_url}/zoe/", wait_until="networkidle")
    zoe_surface = page.evaluate("""() => ({
        htmlSurface: document.documentElement.getAttribute('data-surface'),
        mainSurface: document.getElementById('main')?.getAttribute('data-surface'),
        bodyBg: getComputedStyle(document.body).backgroundColor,
    })""")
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
    zoe_chapters = page.locator(".dm-zoe-chapter").count()
    page.fill("#zoe-papers-search", "Scyther")
    zoe_p_count = page.locator("#zoe-papers-count").inner_text().strip()
    page.fill("#zoe-papers-search", "")
    checks["zoe_sisters_and_lab_redaction"] = {
        "passed": (
            zoe_surface["htmlSurface"] == "gemma-dark"
            and zoe_surface["mainSurface"] == "gemma-dark"
            and zoe_surface["bodyBg"] == "rgb(11, 11, 13)"
            and sister_ok
            and lab_ok
            and zoe_chapters == 8
            and zoe_p_count.startswith("1 of 43")
        ),
        "zoe_surface": zoe_surface,
        "sister_ok": sister_ok,
        "lab_ok": lab_ok,
        "zoe_chapters": zoe_chapters,
        "zoe_p_count": zoe_p_count,
        "raw_leaked": raw_leaked,
    }

    # 8. /certifications/: 210 earned credentials in 2 clean columns (Certification + clean single Issuing Authority: 'Department of Defense Cyber Crime Center', 'FEMA', 'CISA', etc.) + zero PII IDs
    page.goto(f"{base_url}/certifications/", wait_until="networkidle")
    certs_init = page.locator("#certs-count").inner_text().strip()
    certs_headers = [
        page.locator("#certs-explorer-app thead th").nth(i).inner_text().strip()
        for i in range(page.locator("#certs-explorer-app thead th").count())
    ]
    certs_toggle_absent = page.locator("#certs-status-toggle").count() == 0
    cert_cell_texts = page.evaluate("""() => [...document.querySelectorAll('#certs-tbody td')].map(td => td.innerText.trim())""")
    cert_auth_texts = page.evaluate("""() => [...document.querySelectorAll('#certs-tbody tr td:nth-child(2)')].map(td => td.innerText.trim())""")
    cert_multi_auth_hits = [txt for txt in cert_auth_texts if CERT_MULTI_AUTH_FORBIDDEN_RE.search(txt)]
    page.locator("#certs-explorer-app").scroll_into_view_if_needed()
    page.screenshot(path=str(out_dir / "certifications_table_1440x900.png"), full_page=False)
    page.locator('[data-cert-agency="dc3"]').click()
    certs_dc3 = page.locator("#certs-count").inner_text().strip()
    page.locator('[data-cert-agency="cisa"]').click()
    certs_cisa = page.locator("#certs-count").inner_text().strip()
    page.locator('[data-cert-agency="fema"]').click()
    certs_fema = page.locator("#certs-count").inner_text().strip()
    page.locator('[data-cert-agency="all"]').click()
    page.fill("#certs-search", "Water and Wastewater Systems")
    certs_cyb = page.locator("#certs-count").inner_text().strip()
    page.locator("#certs-reset").click()
    certs_reset = page.locator("#certs-count").inner_text().strip()
    certs_dom_txt = page.locator("body").inner_text()
    certs_pii_leaks = [tok for tok in ("1505393089", "6656172", "1984890", "10152708", "uvmbu2zw5D", "XXXXXX7892") if tok.lower() in certs_dom_txt.lower()]
    dc3_track_cards = page.locator("#certs-dc3-domains .atlas-card").count()
    checks["certifications_ledger_and_privacy"] = {
        "passed": (
            certs_headers == ["Certification", "Issuing Authority"]
            and certs_toggle_absent
            and len(cert_cell_texts) == 420
            and len(cert_multi_auth_hits) == 0
            and "210 of 210" in certs_init
            and "89 of 210" in certs_dc3
            and "47 of 210" in certs_cisa
            and "56 of 210" in certs_fema
            and "1 of 210" in certs_cyb
            and "210 of 210" in certs_reset
            and dc3_track_cards == 11
            and len(certs_pii_leaks) == 0
        ),
        "headers": certs_headers,
        "cell_count": len(cert_cell_texts),
        "multi_auth_hits": cert_multi_auth_hits[:5],
        "init": certs_init,
        "dc3": certs_dc3,
        "cisa": certs_cisa,
        "fema": certs_fema,
        "cyb203": certs_cyb,
        "dc3_tracks": dc3_track_cards,
        "pii_leaks": certs_pii_leaks,
    }

    return checks


def launch_chromium(p):
    try:
        return p.chromium.launch(headless=True)
    except Exception:
        candidates = [
            "/snap/bin/brave",
            "/usr/bin/brave-browser",
            shutil.which("brave-browser"),
            shutil.which("brave"),
            shutil.which("google-chrome"),
            shutil.which("google-chrome-stable"),
            shutil.which("chromium"),
        ]
        seen = set()
        last_exc = None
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
            browser = launch_chromium(p)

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
                        const navLinks = navContainer ? [...navContainer.querySelectorAll('a')].map(a => (a.innerText || a.textContent || '').trim()) : [];
                        const allVisibleText = document.body.innerText || '';
                        const targetTopLinks = document.querySelectorAll('a[target="_top"]').length;
                        const brokenImages = [...document.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).length;
                        const unwantedChrome = document.querySelectorAll('#zoe-popup-fab, #y2k-popup-modal, #y2k-mobile-banner, #y2k-pop-fab, .gem-aes-bar, .gem-drive-dock, .legal-note, .dm-provenance-quiet, [jscontroller="j1RDQb"], [jsname="bN97Pc"]').length;
                        const hasFooterOrBadgeText = /Report abuse|Page details|advisory_only=True|l5_agi_qualified=False|Citations, advisories, and machine index|llms\\.txt \\/ DOIs/i.test(allVisibleText);
                        const hasForbiddenFluff = /\\bmonographs?\\b|\\.zip\\b|\\(free\\)|\\bopen\\s+(?:tools|papers|research|software)\\b|downloadable\\s+tools|gem\\s+3\\.0|\\bv3\\.0\\b|\\bscreenshots\\b|module\\s+inventory|direct\\s+downloads|\\bcompendium\\b|(?<!visorplus-)\\bcorpora?\\b|\\btreatise\\b|\\binventory\\b|\\btelemetry\\b|\\bartifacts?\\b/i.test(allVisibleText);
                        const stockCubeImgs = [...document.querySelectorAll('img')].filter(img => /dm-(?:bt|news)-.+\\.webp/i.test(img.getAttribute('src') || '')).length;
                        const latestMedia = [...document.querySelectorAll('.dm-res-media')].map(el => {
                            const r = el.getBoundingClientRect();
                            return {w: Math.round(r.width), h: Math.round(r.height), ratio: r.height ? +(r.width / r.height).toFixed(2) : 0};
                        });
                        const heroVideo = document.querySelector('video.dm-hero-video');
                        const heroVideoOk = !heroVideo || Boolean(heroVideo.autoplay && heroVideo.loop && heroVideo.muted && heroVideo.playsInline && !heroVideo.controls);
                        const headerEl = document.querySelector('header.site-header');
                        const headerRect = headerEl ? headerEl.getBoundingClientRect() : null;
                        const heroEl = document.querySelector('.dm-hero-fullbleed');
                        const heroRect = heroEl ? heroEl.getBoundingClientRect() : null;

                        return {
                            theme: document.documentElement.getAttribute('data-theme'),
                            htmlSurface: document.documentElement.getAttribute('data-surface'),
                            mainSurface: mainEl ? mainEl.getAttribute('data-surface') : null,
                            bodyBg: bodyStyle.backgroundColor,
                            buildAttr: mainEl ? mainEl.getAttribute('data-nuclide-build') : null,
                            overflowX,
                            nestedScrollables,
                            navLinks,
                            targetTopLinks,
                            hasEmDash: /\\u2014/.test(allVisibleText),
                            hasNuClide: /NuClide/.test(allVisibleText),
                            hasFooterOrBadgeText,
                            hasForbiddenFluff,
                            stockCubeImgs,
                            latestMedia,
                            heroVideoOk,
                            headerHeight: headerRect ? Math.round(headerRect.height) : 0,
                            headerBg: headerEl ? getComputedStyle(headerEl).backgroundColor : '',
                            heroTop: heroRect ? Math.round(heroRect.top) : null,
                            brokenImages,
                            unwantedChrome
                        };
                    }""")

                    shot_path = out_dir / f"{slug}_{vp_name}_{vw}x{vh}.png"
                    page.screenshot(path=str(shot_path), full_page=False)

                    expected_surface = "gemma-dark" if slug in DARK_SURFACES else "light"
                    expected_bg = "rgb(11, 11, 13)" if slug in DARK_SURFACES else "rgb(255, 255, 255)"
                    latest_cards_ok = True
                    if slug == "home":
                        latest_cards_ok = (
                            len(metrics["latestMedia"]) == 3
                            and all(0.96 <= m["ratio"] <= 1.04 for m in metrics["latestMedia"])
                            and (vp_name != "mobile" or all(m["w"] >= 340 for m in metrics["latestMedia"]))
                        )
                    checks = {
                        "deepmind_surface_theme": (
                            metrics["theme"] == "editorial"
                            and metrics["htmlSurface"] == expected_surface
                            and metrics["mainSurface"] == expected_surface
                            and metrics["bodyBg"] == expected_bg
                        ),
                        "v52_build": metrics["buildAttr"] == "v52-editorial",
                        "zero_popups_disclaimers_and_google_chrome": metrics["unwantedChrome"] == 0 and not metrics["hasFooterOrBadgeText"] and metrics["stockCubeImgs"] == 0,
                        "latest_research_cards_1_1": latest_cards_ok,
                        "edge_to_edge_home_hero": (
                            True if slug != "home" else (
                                metrics["heroTop"] == 0
                                and metrics["headerBg"] == "rgba(0, 0, 0, 0)"
                                and metrics["headerHeight"] <= 72
                                and metrics["heroVideoOk"]
                            )
                        ),
                        "no_overflow_x": not metrics["overflowX"],
                        "no_nested_scroll": metrics["nestedScrollables"] == 0,
                        "exact_8_nav": metrics["navLinks"] == EXPECTED_NAV,
                        "no_target_top": metrics["targetTopLinks"] == 0,
                        "clean_text": not (metrics["hasEmDash"] or metrics["hasNuClide"] or metrics["hasForbiddenFluff"]),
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
