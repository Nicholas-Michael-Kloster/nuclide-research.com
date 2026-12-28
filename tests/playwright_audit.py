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
EXPECTED_NAV = ["GEM", "Features", "Benchmarks"]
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


def measure_rule_of_3_geometry(page) -> dict[str, object]:
    """Compute the live rendered Rule of 3 symmetry score S_3(page) on desktop (1440x900)."""
    return page.evaluate("""() => {
        const W = window.innerWidth;
        const railNodes = [
            ...document.querySelectorAll('header .header-inner, main .dm-container, main .band > .section-inner')
        ].filter(el => {
            const r = el.getBoundingClientRect();
            return r.width > 100 && r.height > 0;
        });
        const d1Deltas = railNodes.map(el => {
            const r = el.getBoundingClientRect();
            return Math.abs(r.left - (W - r.right));
        });
        const deltaD1 = d1Deltas.length ? Math.max(...d1Deltas) : 99;

        const catBar = document.querySelector('.dm-cat-pills');
        let deltaPill = 0;
        let pillCount = 0;
        let pillWidthDelta = 0;
        let pillMinH = 99;
        if (catBar) {
            const r = catBar.getBoundingClientRect();
            deltaPill = Math.abs((r.left + r.right) / 2 - W / 2);
            const pills = [...catBar.querySelectorAll('[data-page-cat]')];
            pillCount = pills.length;
            const pRects = pills.map(p => p.getBoundingClientRect());
            pillWidthDelta = pRects.length ? (Math.max(...pRects.map(x => x.width)) - Math.min(...pRects.map(x => x.width))) : 99;
            pillMinH = pRects.length ? Math.min(...pRects.map(x => x.height)) : 0;
        }

        const triadSelectors = [
            '.dm-option-cards',
            '.os-quick-strip',
            '.dm-research-feed',
            '.how-steps-grid',
            '.gem-why-grid',
            '.rule3-strip'
        ];
        let maxRowDelta = 0;
        let triadsChecked = 0;
        const triadSamples = [];
        for (const sel of triadSelectors) {
            for (const grid of document.querySelectorAll(sel)) {
                const gRect = grid.getBoundingClientRect();
                if (gRect.width < 400 || gRect.height === 0) continue;
                const kids = [...grid.children].filter(el => {
                    const r = el.getBoundingClientRect();
                    return r.width > 0 && r.height > 0;
                });
                if (kids.length !== 3) continue;
                const rs = kids.map(k => k.getBoundingClientRect());
                const topD = Math.max(...rs.map(r => r.top)) - Math.min(...rs.map(r => r.top));
                const hD = Math.max(...rs.map(r => r.height)) - Math.min(...rs.map(r => r.height));
                const wD = Math.max(...rs.map(r => r.width)) - Math.min(...rs.map(r => r.width));
                const g1 = rs[1].left - rs[0].right;
                const g2 = rs[2].left - rs[1].right;
                const gutD = Math.abs(g1 - g2);
                const rowDelta = topD + hD + wD + gutD;
                maxRowDelta = Math.max(maxRowDelta, rowDelta);
                triadsChecked += 1;
                triadSamples.push({
                    sel,
                    widths: rs.map(r => Math.round(r.width * 10) / 10),
                    gutters: [Math.round(g1 * 10) / 10, Math.round(g2 * 10) / 10],
                    rowDelta: Math.round(rowDelta * 100) / 100,
                });
            }
        }
        const activePanel = [...document.querySelectorAll('[data-page-cat-panel]')].find(el => {
            const r = el.getBoundingClientRect();
            return !el.hidden && r.height > 0;
        });
        const bandHost = activePanel || document.querySelector('main');
        const activeBands = bandHost
            ? [...bandHost.children].filter(el => el.tagName === 'SECTION' && el.getBoundingClientRect().height > 0).length
            : 0;
        const cardSel = '.dm-option-card p, .dm-sys-card p, .dm-res-card p, .rule3-card p, .dm-feat-card p, .how-step-card p, .atlas-card p, .gem-why-card p, .gem-workflow-card p';
        const visCardWords = [...document.querySelectorAll(cardSel)]
            .filter(p => {
                if (p.closest('details, footer, table, #entries-archive, #counterexamples-lab, #model-registry, #field-guide-lab')) return false;
                const r = p.getBoundingClientRect();
                return r.width > 0 && r.height > 0;
            })
            .map(p => (p.innerText || '').trim().split(/\\s+/).filter(Boolean).length);
        const maxCardWords = visCardWords.length ? Math.max(...visCardWords) : 0;
        const mottoNodes = [...document.querySelectorAll('.hero-motto, .dm-foot-mission')];
        const mottoClean = mottoNodes.every(el => !/Nuclide\\s+Research/i.test(el.innerText || ''));

        const s3Score = Math.exp(-(deltaD1 + deltaPill + maxRowDelta) / 30.0);
        return {
            deltaD1: Math.round(deltaD1 * 100) / 100,
            deltaPill: Math.round(deltaPill * 100) / 100,
            pillCount,
            pillWidthDelta: Math.round(pillWidthDelta * 100) / 100,
            pillMinH: Math.round(pillMinH * 10) / 10,
            maxRowDelta: Math.round(maxRowDelta * 100) / 100,
            triadsChecked,
            triadSamples,
            s3Score: Math.round(s3Score * 10000) / 10000,
            activeBands,
            maxCardWords,
            mottoClean,
        };
    }""")


def run_interactive_desktop_checks(page, base_url: str) -> dict[str, dict[str, object]]:
    checks: dict[str, dict[str, object]] = {}

    # 1. Home (/)
    page.goto(f"{base_url}/", wait_until="networkidle")
    page.wait_for_timeout(300)
    home_state = page.evaluate("""() => {
        const cs = getComputedStyle(document.body);
        const h1 = document.querySelector('main h1');
        const sysTaglines = [...document.querySelectorAll('.dm-sys-tagline')].map(p => (p.innerText || '').trim().split(/\\s+/).length);
        const resTitles = [...document.querySelectorAll('.dm-res-title')].map(h => (h.innerText || '').trim().split(/\\s+/).length);
        const sysTrack = document.querySelector('.dm-systems-track');
        const hdrInner = document.querySelector('header .header-inner');
        const firstCont = document.querySelector('main .dm-container');
        const hdrLeft = hdrInner ? Math.round(hdrInner.getBoundingClientRect().left) : -1;
        const contLeft = firstCont ? Math.round(firstCont.getBoundingClientRect().left) : -99;
        const optCards = [...document.querySelectorAll('.dm-option-cards .dm-option-card')];
        const optRects = optCards.map(c => c.getBoundingClientRect());
        const optTops = optRects.map(r => Math.round(r.top));
        const optHeights = optRects.map(r => Math.round(r.height));
        const optLefts = optRects.map(r => Math.round(r.left));
        const optOrder = optCards.map(c => {
            if (c.classList.contains('opt-blue')) return 'blue';
            if (c.classList.contains('opt-black')) return 'black';
            if (c.classList.contains('opt-pink')) return 'pink';
            return 'unknown';
        });
        const optImgs = [...document.querySelectorAll('.dm-option-media img')];
        const optImgsOk = optImgs.length === 3 && optImgs.every(i => i.complete && i.naturalWidth >= 600);
        return {
            theme: document.documentElement.getAttribute('data-theme'),
            surface: document.documentElement.getAttribute('data-surface'),
            bodyBg: cs.backgroundColor,
            brandText: (document.querySelector('header .brand-mark')?.innerText || '').trim(),
            h1Text: (h1?.innerText || '').trim(),
            heroParas: document.querySelectorAll('.dm-hero-fullbleed p').length,
            heroBadges: document.querySelectorAll('.hero-emblem-badge').length,
            ellipseCount: document.querySelectorAll('ellipse').length,
            mainSvgCount: document.querySelectorAll('main svg').length,
            legacyMediaCount: document.querySelectorAll('[src*="ultra-media"], [src*="hero-ring"]').length,
            optCount: optCards.length,
            optOrder,
            optTopDelta: optTops.length ? (Math.max(...optTops) - Math.min(...optTops)) : 99,
            optHeightDelta: optHeights.length ? (Math.max(...optHeights) - Math.min(...optHeights)) : 99,
            optRowIncreasing: optLefts.length === 3 && optLefts[0] < optLefts[1] && optLefts[1] < optLefts[2],
            optImgsOk,
            systemsCount: document.querySelectorAll('.dm-systems-track .dm-sys-card').length,
            systemsOverflowX: sysTrack ? (sysTrack.scrollWidth - sysTrack.clientWidth) : 99,
            railDeltaPx: Math.abs(hdrLeft - contLeft),
            chartPlaceholderCount: document.querySelectorAll('.dm-hero-specimen-svg, .dm-sys-svg, .dm-res-svg').length,
            sysMaxWords: sysTaglines.length ? Math.max(...sysTaglines) : 99,
            heroStageWidth: document.querySelector('.gem-hero-stage-shot img')?.naturalWidth || 0,
            osDownloadCount: document.querySelectorAll('#sec-home-download .os-card').length,
            spotlightWidth: document.querySelector('.gem-spotlight-shot img')?.naturalWidth || Math.round(document.querySelector('.gem-spotlight-shot svg')?.getBoundingClientRect().width || 0),
            footerVisible: Boolean(document.querySelector('footer.dm-footer')),
        };
    }""")

    # Verify Interactive Blue / Black / Pink Hero Stage tab switching + 25s Launch Film panel
    page.locator('[data-hero-view="operate"]').click()
    hero_op_vis = page.locator('[data-hero-panel="operate"]').is_visible()
    hero_in_hid = not page.locator('[data-hero-panel="inspect"]').is_visible()
    page.locator('[data-hero-view="secure"]').click()
    hero_sec_vis = page.locator('[data-hero-panel="secure"]').is_visible()
    page.locator('.gem-hero-film-btn[data-hero-film-open]').click()
    page.wait_for_timeout(350)
    hero_film_vis = page.locator('[data-hero-panel="film"]').is_visible()
    hero_film_ok = page.evaluate("""() => {
        const v = document.querySelector('.gem-hero-video');
        const s = v ? v.querySelector('source') : null;
        return Boolean(v && s && (s.getAttribute('src') || '').includes('gem-launch-ad.mp4') && !v.error);
    }""")
    page.locator('[data-hero-view="inspect"]').click()
    hero_in_back = page.locator('[data-hero-panel="inspect"]').is_visible()
    hero_film_paused = page.evaluate("() => Boolean(document.querySelector('.gem-hero-video')?.paused)")

    page.locator("[data-eco-toggle]").click()
    eco_open = page.locator("[data-eco-menu]").is_visible()
    eco_items = page.locator("[data-eco-menu] .eco-item").count()
    eco_ext = page.locator('[data-eco-menu] a[target="_blank"]').count()
    page.keyboard.press("Escape")
    eco_closed = not page.locator("[data-eco-menu]").is_visible()

    page.locator("[data-nav-toggle]").click()
    drawer_open = page.locator("[data-nav-drawer]").is_visible()
    drawer_rows = page.locator("[data-nav-drawer] [data-drawer-acc]").count()
    drawer_ext = page.locator('[data-nav-drawer] a[target="_blank"]').count()
    page.locator('[data-drawer-acc="gem"]').click()
    drawer_sub = page.locator("#drawer-sub-gem").is_visible()
    page.locator("[data-nav-toggle]").click()
    drawer_closed = not page.locator("[data-nav-drawer]").is_visible()

    home_s3 = measure_rule_of_3_geometry(page)
    checks["home_v52_editorial"] = {
        "passed": (
            home_state["theme"] == "editorial"
            and home_state["surface"] == "gemma-dark"
            and home_state["bodyBg"] == "rgb(11, 11, 13)"
            and home_state["brandText"] == "Nuclide Research |||"
            and home_state["h1Text"] == "GEM"
            and home_state["heroParas"] == 0
            and home_state["heroBadges"] == 0
            and home_state["ellipseCount"] == 0
            and home_state["mainSvgCount"] >= 1
            and home_state["legacyMediaCount"] == 0
            and home_state["optCount"] == 3
            and home_state["optOrder"] == ["blue", "black", "pink"]
            and home_state["optTopDelta"] <= 2
            and home_state["optHeightDelta"] <= 2
            and home_state["optRowIncreasing"]
            and home_state["optImgsOk"]
            and home_state["systemsCount"] == 4
            and home_state["systemsOverflowX"] == 0
            and home_state["railDeltaPx"] <= 2
            and home_state["chartPlaceholderCount"] == 0
            and home_state["sysMaxWords"] <= 7
            and home_state["heroStageWidth"] >= 1200
            and home_state["osDownloadCount"] == 4
            and home_state["spotlightWidth"] >= 680
            and hero_op_vis and hero_in_hid and hero_sec_vis and hero_film_vis and hero_film_ok and hero_in_back and hero_film_paused
            and home_state["footerVisible"]
            and eco_open and eco_items == 3 and eco_ext == 0 and eco_closed
            and drawer_open and drawer_rows == 2 and drawer_ext == 0 and drawer_sub and drawer_closed
            and home_s3["deltaD1"] <= 2.0
            and home_s3["maxRowDelta"] <= 4.0
            and home_s3["triadsChecked"] >= 2
            and home_s3["s3Score"] >= 0.95
            and home_s3["activeBands"] <= 5
            and home_s3["maxCardWords"] <= 30
            and home_s3["mottoClean"]
        ),
        "state": home_state,
        "rule_of_3": home_s3,
    }

    # 2. Research (/research/) - Rule of 3 Tabs: Overview | Benchmarks | Ledger
    page.goto(f"{base_url}/research/", wait_until="networkidle")
    page.wait_for_timeout(250)
    res_cat_labels = page.evaluate("""() => [...document.querySelectorAll('.dm-cat-pills [data-page-cat]')].map(b => b.innerText.trim())""")
    res_overview_s3 = measure_rule_of_3_geometry(page)
    # Switch to Ledger tab for Entries & Counterexamples checks
    page.locator('[data-page-cat="ledger"]').click()
    page.wait_for_timeout(150)
    res_ledger_s3 = measure_rule_of_3_geometry(page)
    init_count = page.locator("#entries-count").inner_text()
    page.locator('[data-entry-filter="benchmarks"]').click()
    bench_count = page.locator("#entries-count").inner_text()
    page.fill("#entries-search", "Mamba-2")
    mamba_count = page.locator("#entries-count").inner_text()
    page.locator('[data-entry-filter="all"]').click()
    page.fill("#entries-search", "")

    ce_init = page.locator("#ce-count").inner_text()
    page.locator('[data-ce-filter="cloud"]').click()
    ce_cloud = page.locator("#ce-count").inner_text()
    page.locator('[data-ce-filter="all"]').click()
    page.fill("#ce-search", "Placebo Mirage")
    ce_search = page.locator("#ce-count").inner_text()
    page.fill("#ce-search", "")

    checks["research_entries_and_counterexamples"] = {
        "passed": (
            res_cat_labels == ["Overview", "Benchmarks", "Ledger"]
            and res_overview_s3["pillCount"] == 3
            and res_overview_s3["deltaPill"] <= 2.0
            and res_overview_s3["s3Score"] >= 0.95
            and res_overview_s3["activeBands"] <= 5
            and res_overview_s3["maxCardWords"] <= 30
            and res_overview_s3["mottoClean"]
            and res_ledger_s3["s3Score"] >= 0.95
            and res_ledger_s3["activeBands"] <= 5
            and res_ledger_s3["maxCardWords"] <= 30
            and "38 of 38" in init_count
            and "2 of 38" in mamba_count
            and bench_count != init_count
            and "41 of 41" in ce_init
            and "1 of 41" in ce_cloud
            and "1 of 41" in ce_search
        ),
        "tabs": res_cat_labels,
        "overview_s3": res_overview_s3,
        "ledger_s3": res_ledger_s3,
        "counts": [init_count, bench_count, mamba_count, ce_init, ce_cloud, ce_search],
    }

    # Switch to Benchmarks tab for Model Research Registry & SVG charts
    page.locator('[data-page-cat="benchmarks"]').click()
    page.wait_for_timeout(150)
    res_bench_s3 = measure_rule_of_3_geometry(page)
    models_init = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="ssm"]').click()
    models_ssm = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="vision"]').click()
    models_vision = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="dense"]').click()
    models_dense = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="earth"]').click()
    models_earth = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="science"]').click()
    models_science = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="edgeai"]').click()
    models_edgeai = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="community"]').click()
    models_comm = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="vision"]').click()
    page.fill("#models-search", "zzzz_no_match")
    vision_nomatch = page.locator("#models-count").inner_text()
    vision_notice_vis = page.locator("#models-special-notice").is_visible()
    vision_notice_text = page.locator("#models-special-notice").inner_text()
    page.fill("#models-search", "")
    page.locator('[data-model-filter="all"]').click()
    page.fill("#models-search", "prot_bert")
    models_search = page.locator("#models-count").inner_text()
    page.fill("#models-search", "")

    # Cross-tab jump: Benchmarks -> Ledger via data-jump-entry & data-jump-ce
    page.locator('.model-card [data-jump-entry="026"]').first.click()
    page.wait_for_timeout(150)
    jump_entry_val = page.locator("#entries-search").input_value()
    jump_entry_count = page.locator("#entries-count").inner_text()
    ledger_active_after_entry = page.locator('[data-page-cat-panel="ledger"]').is_visible()

    page.locator('[data-page-cat="benchmarks"]').click()
    page.wait_for_timeout(120)
    page.locator('.model-card [data-jump-ce="F25"]').first.click()
    page.wait_for_timeout(150)
    jump_ce_val = page.locator("#ce-search").input_value()
    jump_ce_count = page.locator("#ce-count").inner_text()
    ledger_active_after_ce = page.locator('[data-page-cat-panel="ledger"]').is_visible()

    checks["research_model_registry"] = {
        "passed": (
            res_bench_s3["s3Score"] >= 0.95
            and res_bench_s3["activeBands"] <= 5
            and res_bench_s3["maxCardWords"] <= 30
            and "62 of 62" in models_init
            and "1 of 62" in models_ssm
            and "4 of 62" in models_vision
            and "14 of 62" in models_dense
            and "8 of 62" in models_earth
            and "7 of 62" in models_science
            and "13 of 62" in models_edgeai
            and "5 of 62" in models_comm
            and "0 of 62" in vision_nomatch
            and vision_notice_vis
            and "Pending N=200 Seal" not in vision_notice_text
            and "1 of 62" in models_search
            and jump_entry_val == "Entry 026"
            and "1 of 38" in jump_entry_count
            and ledger_active_after_entry
            and jump_ce_val == "F25"
            and "1 of 41" in jump_ce_count
            and ledger_active_after_ce
        ),
        "bench_s3": res_bench_s3,
        "counts": [
            models_init, models_ssm, models_vision, models_dense, models_earth, models_science,
            models_edgeai, models_comm, vision_nomatch, models_search, jump_entry_count, jump_ce_count,
        ],
    }

    # Switch back to Benchmarks tab for SVG charts + Entry 029..024 scorecards
    page.locator('[data-page-cat="benchmarks"]').click()
    page.wait_for_timeout(120)
    svg_count = page.locator(".bench-chart-svg").count()
    svg_26_text = page.locator(".bench-chart-svg").nth(2).text_content() or ""
    page.locator('.bench-chart-card [data-chart-metric="tqa"]').click()
    svg_tqa_text = page.locator(".bench-chart-svg").first.text_content() or ""
    page.locator('.bench-chart-card [data-chart-metric="trackb"]').click()
    svg_trackb_text = page.locator(".bench-chart-svg").nth(2).text_content() or ""
    page.locator('.bench-chart-card [data-chart-metric="entry027"]').click()
    svg_27_text = page.locator(".bench-chart-svg").nth(1).text_content() or ""
    page.locator('.bench-chart-card [data-chart-metric="entry028"]').click()
    svg_28_text = page.locator(".bench-chart-svg").nth(2).text_content() or ""
    tab38_vis = page.locator('[data-bench-panel="entry038"]').is_visible()
    page.locator('[data-bench-tab="entry037"]').click()
    tab37_vis = page.locator('[data-bench-panel="entry037"]').is_visible()
    page.locator('[data-bench-tab="entry036"]').click()
    page.wait_for_timeout(120)
    tab36_vis = page.locator('[data-bench-panel="entry036"]').is_visible()
    page.locator('[data-bench-tab="entry035"]').click()
    page.wait_for_timeout(120)
    tab35_vis = page.locator('[data-bench-panel="entry035"]').is_visible()
    page.locator('[data-bench-tab="entry034"]').click()
    tab34_vis = page.locator('[data-bench-panel="entry034"]').is_visible()
    page.locator('[data-bench-tab="entry028"]').click()
    tab28_vis = page.locator('[data-bench-panel="entry028"]').is_visible()
    page.locator('[data-bench-tab="entry027"]').click()
    tab27_vis = page.locator('[data-bench-panel="entry027"]').is_visible()
    page.locator('[data-bench-tab="entry026"]').click()
    tab26_vis = page.locator('[data-bench-panel="entry026"]').is_visible()
    page.locator('[data-bench-tab="entry025b"]').click()
    tab25b_vis = page.locator('[data-bench-panel="entry025b"]').is_visible()
    page.locator('[data-bench-tab="entry024"]').click()
    tab24_vis = page.locator('[data-bench-panel="entry024"]').is_visible()
    tab26_hid = not page.locator('[data-bench-panel="entry026"]').is_visible()

    checks["research_svg_and_tabs"] = {
        "passed": (
            svg_count == 3
            and "0.9992" in svg_26_text
            and "0.9991" in svg_26_text
            and "0.9475" in svg_28_text
            and "0.9182" in svg_27_text
            and "0.9618" in svg_tqa_text
            and "0.7809" in svg_trackb_text
            and tab38_vis
            and tab37_vis
            and tab36_vis
            and tab35_vis
            and tab34_vis
            and tab28_vis
            and tab27_vis
            and tab26_vis
            and tab25b_vis
            and tab24_vis
            and tab26_hid
        ),
        "svg_count": svg_count,
        "tab38_vis": tab38_vis,
        "tab37_vis": tab37_vis,
        "tab36_vis": tab36_vis,
        "tab35_vis": tab35_vis,
        "tab34_vis": tab34_vis,
        "tab28_vis": tab28_vis,
        "tab26_vis": tab26_vis,
        "tab25b_vis": tab25b_vis,
        "tab24_vis": tab24_vis,
    }

    # 25-Model Real-World Field Guide (7 Domains incl. Texas Instruments) & Context-First Primer
    fg_init = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="texas-instruments"]').click()
    fg_ti = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="government"]').click()
    fg_gov = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="university"]').click()
    fg_uni = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="satellite"]').click()
    fg_sat = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="weather"]').click()
    fg_wx = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="audio"]').click()
    fg_aud = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="protein"]').click()
    fg_pro = page.locator("#fg-count").inner_text()
    page.locator('[data-fg-filter="all"]').click()
    fg_all = page.locator("#fg-count").inner_text()

    primer_state = page.evaluate("""() => {
        const howSec = document.getElementById('sec-how-it-works');
        const benchSec = document.getElementById('sec-benchmarks');
        const bands = [...document.querySelectorAll('.band > .section-inner')].filter(el => el.getBoundingClientRect().height > 0).map(el => {
            const r = el.getBoundingClientRect();
            return { left: Math.round(r.left), right: Math.round(window.innerWidth - r.right) };
        });
        const minMargin = bands.length ? Math.min(...bands.map(b => Math.min(b.left, b.right))) : 0;
        const maxAsym = bands.length ? Math.max(...bands.map(b => Math.abs(b.left - b.right))) : 99;
        const visFg = document.querySelectorAll('#field-guide-lab .fg-card:not(.is-slice-hidden):not([hidden])').length;
        return {
            howSteps: document.querySelectorAll('#sec-how-it-works .how-step-card').length,
            benchSvgInsideBench: document.querySelectorAll('#sec-benchmarks .bench-chart-svg').length,
            readingKeyItems: document.querySelectorAll('#sec-benchmarks .bench-reading-key .bench-key-item').length,
            howBeforeBench: Boolean(howSec && benchSec && (howSec.compareDocumentPosition(benchSec) & Node.DOCUMENT_POSITION_FOLLOWING)),
            chartPlaceholders: document.querySelectorAll('.dm-hero-specimen-svg, .dm-sys-svg, .dm-res-svg, #sec-visual-atlas').length,
            whereUsedCount: document.querySelectorAll('.model-where-used').length,
            minBandMargin: minMargin,
            maxBandAsym: maxAsym,
            initialVisibleFg: visFg,
        };
    }""")
    page.locator("#fg-disclosure-row button").click()
    fg_expanded_vis = page.evaluate(
        "() => document.querySelectorAll('#field-guide-lab .fg-card:not(.is-slice-hidden):not([hidden])').length"
    )
    page.locator("#fg-disclosure-row button").click()

    page.locator('[data-cat-trigger="cloud"]').click()
    cat_cloud_count = page.locator("#models-count").inner_text()
    page.locator('[data-model-filter="all"]').click()

    # Check Overview filtration SVG + Paper Reader drawer, Benchmarks TI catalog drawer, Ledger OMR Archive drawer
    drawer_checks = {}
    page.locator('[data-page-cat="overview"]').click()
    page.wait_for_timeout(120)
    filtration_svg_ok = page.evaluate("""() => {
        const filSvg = document.querySelector('#sec-how-it-works .omr-filtration-svg');
        const filRect = filSvg ? filSvg.getBoundingClientRect() : null;
        return Boolean(filSvg && filRect && filRect.width > 0 && filRect.height > 0 && filSvg.querySelectorAll('ellipse').length === 0);
    }""")
    primer_state["filtrationSvgOk"] = filtration_svg_ok
    for cat_key, did in (("overview", "sec-paper-reader"), ("benchmarks", "sec-ti-catalog"), ("ledger", "sec-omr-archive")):
        page.locator(f'[data-page-cat="{cat_key}"]').click()
        page.wait_for_timeout(100)
        det = page.locator(f"details#{did}")
        summ = page.locator(f"details#{did} > summary")
        summ.scroll_into_view_if_needed()
        summ.click()
        is_open = det.evaluate("el => el.open")
        overflow_open = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
        summ.click()
        is_closed = not det.evaluate("el => el.open")
        drawer_checks[did] = {"open": is_open, "closed": is_closed, "overflow": overflow_open}

    # Test Entry 028 expandable on-site dossier in Ledger + cross-tab jump into Benchmarks + zero GitHub <a> links
    research_gh_links = page.locator('a[href*="github.com"]').count()
    page.locator('[data-page-cat="ledger"]').click()
    page.wait_for_timeout(120)
    page.fill("#entries-search", "Entry 028")
    page.wait_for_timeout(200)
    e28 = page.locator('details.dm-entry-dossier[data-entry-id="028"]')
    e28.evaluate("el => el.scrollIntoView({behavior: 'instant', block: 'center'})")
    page.wait_for_timeout(120)
    e28.locator("summary").click()
    e28_open = e28.evaluate("el => el.open")
    e28.locator('[data-jump-bench="entry028"]').click()
    page.wait_for_timeout(200)
    e28_jump_ok = page.locator('[data-bench-panel="entry028"]').is_visible() and page.locator('[data-page-cat-panel="benchmarks"]').is_visible()
    page.locator('[data-page-cat="ledger"]').click()
    page.wait_for_timeout(100)
    e28.evaluate("el => el.scrollIntoView({behavior: 'instant', block: 'center'})")
    e28.locator("summary").click()
    page.fill("#entries-search", "")

    checks["research_field_guide_and_context_primer"] = {
        "passed": (
            "25 of 25" in fg_init
            and "10 of 25" in fg_ti
            and "3 of 25" in fg_gov
            and "3 of 25" in fg_uni
            and "4 of 25" in fg_sat
            and "3 of 25" in fg_wx
            and "1 of 25" in fg_aud
            and "3 of 25" in fg_pro
            and "25 of 25" in fg_all
            and primer_state["howSteps"] == 3
            and primer_state["filtrationSvgOk"]
            and primer_state["benchSvgInsideBench"] == 3
            and primer_state["readingKeyItems"] == 3
            and primer_state["howBeforeBench"]
            and primer_state["chartPlaceholders"] == 0
            and primer_state["whereUsedCount"] == 62
            and primer_state["minBandMargin"] >= 40
            and primer_state["maxBandAsym"] <= 2
            and primer_state["initialVisibleFg"] == 6
            and fg_expanded_vis == 25
            and "4 of 62" in cat_cloud_count
            and research_gh_links == 0
            and e28_open
            and e28_jump_ok
            and all(v["open"] and v["closed"] and v["overflow"] <= 2 for v in drawer_checks.values())
        ),
        "counts": [fg_init, fg_ti, fg_gov, fg_uni, fg_sat, fg_wx, fg_aud, fg_pro, fg_all, cat_cloud_count],
        "primer": primer_state,
        "drawers": drawer_checks,
        "research_gh_links": research_gh_links,
        "e28_open": e28_open,
        "e28_jump_ok": e28_jump_ok,
    }

    # 3. GEM (/gem/) - Rule of 3 Tabs: Workspace | Security | Install
    page.goto(f"{base_url}/gem/", wait_until="networkidle")
    page.wait_for_timeout(300)
    gem_cat_labels = page.evaluate("""() => [...document.querySelectorAll('.dm-cat-pills [data-page-cat]')].map(b => b.innerText.trim())""")
    gem_ws_s3 = measure_rule_of_3_geometry(page)
    # Interactive 3-Column Visual Stage tour + Standard AI Chat vs. GEM + 4 Core Workflows (Workspace tab)
    page.locator('[data-gem-col="black"]').click()
    col_black_vis = page.locator('[data-gem-col-panel="black"]').is_visible()
    col_blue_hid = not page.locator('[data-gem-col-panel="blue"]').is_visible()
    page.locator('[data-gem-col="pink"]').click()
    col_pink_vis = page.locator('[data-gem-col-panel="pink"]').is_visible()
    page.locator('[data-gem-col="blue"]').click()
    why_count = page.locator("#sec-gem-why .gem-why-card").count()
    workflow_count = page.locator("#sec-gem-workflows .gem-workflow-card").count()

    shot_count = page.locator(".app-shot-frame img").count()
    workspace_widths = page.evaluate("""() => {
        return [...document.querySelectorAll('.app-shot-frame img')].map(img => ({
            src: img.getAttribute('src') || '',
            attrW: parseInt(img.getAttribute('width') || '0', 10),
            natW: img.naturalWidth || 0
        }));
    }""")
    hd_workspace_ok = (
        len([x for x in workspace_widths if x["attrW"] >= 1200 and x["natW"] >= 1200]) >= 8
    )
    page.locator(".app-shot-frame img").first.click()
    page.wait_for_timeout(150)
    lb_open = page.locator(".shot-lightbox").is_visible()
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    lb_closed = not page.locator(".shot-lightbox").is_visible()

    # Switch to Security tab: verify S_3 symmetry, 5-Model Attack-Vector Explorer & gem-supply-chain-vet.webp
    page.locator('[data-page-cat="security"]').click()
    page.wait_for_timeout(200)
    gem_sec_s3 = measure_rule_of_3_geometry(page)
    sec_panel_vis = page.locator("#sec-gem-security").is_visible()
    page.locator('[data-vet-model="model_d"]').click()
    vet_d_badge = page.locator("#vet-l1-badge").inner_text()
    vet_d_overall = page.locator("#vet-exp-overall").inner_text()
    page.locator('[data-vet-model="model_b"]').click()
    vet_b_badge = page.locator("#vet-l1-badge").inner_text()
    page.locator('[data-vet-model="model_c"]').click()
    vet_c_l3 = page.locator("#vet-l3-metric").inner_text()
    sec_shot_ok = page.evaluate("""() => {
        const img = document.querySelector('#sec-vet-inspector img');
        return Boolean(img && img.complete && img.naturalWidth >= 1200);
    }""")
    sec_ovf = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")

    # Switch to Install tab: verify OS/Kit tabs, S_3 symmetry, and 41-row CLI drawer
    page.locator('[data-page-cat="install"]').click()
    page.wait_for_timeout(200)
    gem_inst_s3 = measure_rule_of_3_geometry(page)
    page.locator('[data-gem-os="macos"]').click()
    macos_visible = page.locator('[data-gem-os-panel="macos"]').is_visible()
    linux_hidden = not page.locator('[data-gem-os-panel="linux"]').is_visible()
    page.locator('[data-gem-kit="full"]').click()
    full_kit_vis = page.locator('[data-gem-kit-panel="full"]').is_visible()

    cli_det = page.locator("details#sec-gem-cli-all")
    cli_summ = page.locator("details#sec-gem-cli-all > summary")
    cli_summ.scroll_into_view_if_needed()
    cli_summ.click()
    cli_open = cli_det.evaluate("el => el.open")
    cli_rows = cli_det.locator("tbody tr").count()
    cli_ovf = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
    cli_summ.click()
    cli_closed = not cli_det.evaluate("el => el.open")

    checks["gem_workbench_interactive"] = {
        "passed": (
            gem_cat_labels == ["Workspace", "Security", "Install"]
            and gem_ws_s3["pillCount"] == 3
            and gem_ws_s3["deltaPill"] <= 2.0
            and gem_ws_s3["s3Score"] >= 0.95
            and gem_ws_s3["activeBands"] <= 5
            and gem_ws_s3["maxCardWords"] <= 30
            and gem_ws_s3["mottoClean"]
            and gem_sec_s3["s3Score"] >= 0.95
            and gem_sec_s3["activeBands"] <= 5
            and gem_sec_s3["maxCardWords"] <= 30
            and gem_inst_s3["s3Score"] >= 0.95
            and gem_inst_s3["activeBands"] <= 5
            and gem_inst_s3["maxCardWords"] <= 30
            and col_black_vis
            and col_blue_hid
            and col_pink_vis
            and why_count == 3
            and workflow_count == 6
            and sec_panel_vis
            and "11 CRITICAL" in vet_d_badge
            and "0 TOKENS" in vet_d_overall
            and "0 CRITICAL FP" in vet_b_badge
            and "AUROC 1.0000" in vet_c_l3
            and sec_shot_ok
            and sec_ovf <= 2
            and macos_visible
            and linux_hidden
            and full_kit_vis
            and shot_count == 21
            and hd_workspace_ok
            and lb_open
            and lb_closed
            and cli_open
            and cli_closed
            and cli_rows == 75
            and cli_ovf <= 2
        ),
        "tabs": gem_cat_labels,
        "s3": {"workspace": gem_ws_s3, "security": gem_sec_s3, "install": gem_inst_s3},
        "col_tour": [col_black_vis, col_blue_hid, col_pink_vis],
        "vet_explorer": [vet_d_badge, vet_d_overall, vet_b_badge, vet_c_l3, sec_shot_ok],
        "why_count": why_count,
        "workflow_count": workflow_count,
        "shot_count": shot_count,
        "cli_rows": cli_rows,
        "cli_overflow": cli_ovf,
        "workspace_widths": workspace_widths,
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
                        const asyncImgs = imgs.filter(i => (i.getAttribute('decoding') || '').toLowerCase() === 'async').map(i => i.getAttribute('src'));
                        const navLabels = [...document.querySelectorAll('header nav.site-nav a')].map(a => a.innerText.trim());
                        const brandText = (document.querySelector('header .brand-mark')?.innerText || '').trim();
                        const ellipseCount = document.querySelectorAll('ellipse').length;
                        const mainSvgCount = document.querySelectorAll('main svg').length;
                        const legacyMediaCount = [...document.querySelectorAll('img, video, source')].filter(
                            el => /ultra-media|hero-ring/i.test(el.getAttribute('src') || '')
                        ).length;
                        return {
                            overflowX: doc.scrollWidth - doc.clientWidth,
                            bg: getComputedStyle(document.body).backgroundColor,
                            brokenImgs,
                            asyncImgs,
                            navLabels,
                            brandText,
                            ellipseCount,
                            mainSvgCount,
                            legacyMediaCount,
                            h1Count: document.querySelectorAll('main h1').length,
                            optMobileStack: (() => {
                                const cards = [...document.querySelectorAll('.dm-option-cards .dm-option-card')];
                                if (cards.length !== 3) return null;
                                const rects = cards.map(c => c.getBoundingClientRect());
                                return {
                                    count: cards.length,
                                    topsIncreasing: Math.round(rects[0].bottom) <= Math.round(rects[1].top) + 1 && Math.round(rects[1].bottom) <= Math.round(rects[2].top) + 1,
                                    imgsOk: [...document.querySelectorAll('.dm-option-media img')].every(i => i.complete && i.naturalWidth >= 600),
                                };
                            })(),
                        };
                    }""")
                    if vp_name == "mobile" and route == "/":
                        mob_opt = metrics.get("optMobileStack")
                        if not mob_opt or mob_opt["count"] != 3 or not mob_opt["topsIncreasing"] or not mob_opt["imgsOk"]:
                            failures.append(f"mobile /: option cards stacking check failed {mob_opt}")
                    if vp_name == "mobile" and route == "/research/":
                        for cat_key, did in (("benchmarks", "sec-ti-catalog"), ("ledger", "sec-omr-archive")):
                            page.locator(f'[data-page-cat="{cat_key}"]').click()
                            page.wait_for_timeout(100)
                            det = page.locator(f"details#{did}")
                            summ = page.locator(f"details#{did} > summary")
                            summ.scroll_into_view_if_needed()
                            summ.click()
                            mob_open = det.evaluate("el => el.open")
                            mob_ovf = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
                            summ.click()
                            mob_closed = not det.evaluate("el => el.open")
                            if not (mob_open and mob_closed and mob_ovf <= 2):
                                failures.append(f"mobile /research/ drawer {did} failed: open={mob_open} closed={mob_closed} ovf={mob_ovf}")
                    if vp_name == "mobile" and route == "/gem/":
                        page.locator('[data-page-cat="security"]').click()
                        page.wait_for_timeout(120)
                        mob_sec_ovf = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
                        if mob_sec_ovf > 2:
                            failures.append(f"mobile /gem/#security overflow {mob_sec_ovf}px")
                        page.locator('[data-page-cat="install"]').click()
                        page.wait_for_timeout(120)
                        det = page.locator("details#sec-gem-cli-all")
                        summ = page.locator("details#sec-gem-cli-all > summary")
                        summ.scroll_into_view_if_needed()
                        summ.click()
                        mob_open = det.evaluate("el => el.open")
                        mob_rows = det.locator("tbody tr").count()
                        mob_ovf = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
                        summ.click()
                        mob_closed = not det.evaluate("el => el.open")
                        if not (mob_open and mob_closed and mob_rows == 75 and mob_ovf <= 2):
                            failures.append(f"mobile /gem/ drawer sec-gem-cli-all failed: open={mob_open} closed={mob_closed} rows={mob_rows} ovf={mob_ovf}")
                    if metrics["overflowX"] > 2:
                        failures.append(f"{vp_name} {route}: horizontal overflow {metrics['overflowX']}px")
                    if metrics["bg"] != "rgb(11, 11, 13)":
                        failures.append(f"{vp_name} {route}: unexpected bg {metrics['bg']}")
                    if metrics["brokenImgs"]:
                        failures.append(f"{vp_name} {route}: broken images {metrics['brokenImgs']}")
                    if metrics["asyncImgs"]:
                        failures.append(f"{vp_name} {route}: unexpected decoding=async images {metrics['asyncImgs']}")
                    if metrics["ellipseCount"] != 0:
                        failures.append(f"{vp_name} {route}: forbidden <ellipse> elements ({metrics['ellipseCount']})")
                    if metrics["mainSvgCount"] < 1:
                        failures.append(f"{vp_name} {route}: expected >= 1 inline <svg> in <main>")
                    if metrics["legacyMediaCount"] != 0:
                        failures.append(f"{vp_name} {route}: forbidden ultra-media/hero-ring media ({metrics['legacyMediaCount']})")
                    if vp_name == "desktop" and metrics["navLabels"] != EXPECTED_NAV:
                        failures.append(f"{vp_name} {route}: nav mismatch {metrics['navLabels']}")
                    if metrics["brandText"] != "Nuclide Research |||":
                        failures.append(f"{vp_name} {route}: brandText mismatch {metrics['brandText']!r}")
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
