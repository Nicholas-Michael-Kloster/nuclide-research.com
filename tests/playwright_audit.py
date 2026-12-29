#!/usr/bin/env python3
"""Headless Chromium Playwright QA Audit for nuclide-research.com (GEM-47 · Adapt · Advance · Surpass).

Verifies all 3 static routes (/, /gem/, /research/) across desktop (1440x900) and mobile (390x844):
  - Zero console errors, zero uncaught page errors, zero broken images
  - Zero horizontal overflow across all 5 tabs on desktop and mobile
  - Interactive checks: 5-tab navigation, Hero 3-way native GEM chart toggle,
    Appliances 3-domain switcher, GEM Studio 4-suite capability filter & Voice S0-S3 simulator,
    Security Vet/PTQ chart toggle, Click-to-Zoom Lightbox, 62-Model search, and Credits modal.
"""

from __future__ import annotations

import functools
import http.server
import json
from pathlib import Path
import shutil
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A002
        pass


def start_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def launch_chromium(p):
    for cand in ("/usr/bin/google-chrome", None, "/snap/bin/brave", shutil.which("chromium")):
        try:
            kwargs = {"headless": True}
            if cand:
                kwargs["executable_path"] = cand
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    raise RuntimeError("No Chromium executable available for Playwright audit")


def main() -> int:
    httpd, port = start_server(REPO_ROOT)
    base = f"http://127.0.0.1:{port}"
    report: dict[str, object] = {
        "console_errors": [],
        "page_errors": [],
        "broken_images": [],
        "overflow_px": {},
        "routes": {},
        "interactive": {},
    }

    try:
        with sync_playwright() as p:
            browser = launch_chromium(p)

            # Desktop 1440x900 across /, /gem/, /research/
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
            page = ctx.new_page()
            page.on("console", lambda m: report["console_errors"].append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: report["page_errors"].append(str(e)))

            for route, expected_tab in (("/", "home"), ("/gem/", "studio"), ("/research/", "research")):
                page.goto(f"{base}{route}", wait_until="networkidle")
                page.wait_for_timeout(200)
                active_panel = page.locator(".tab-panel.is-active").get_attribute("data-panel")
                h1_count = page.locator("h1").count()
                ov = page.evaluate("() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth)")
                report["routes"][route] = {"active_panel": active_panel, "expected_tab": expected_tab, "h1_count": h1_count}
                report["overflow_px"][f"desktop:{route}"] = ov

            # Full 5-tab sweep & interactive widget assertions on /
            page.goto(f"{base}/", wait_until="networkidle")
            page.wait_for_timeout(200)
            for tab in ("home", "appliances", "studio", "security", "research"):
                page.locator(f'.nav-tabs [data-tab="{tab}"]').click()
                page.wait_for_timeout(140)
                report["overflow_px"][f"desktop_tab:{tab}"] = page.evaluate(
                    "() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth)"
                )
                broken = page.evaluate(
                    """() => Array.from(document.querySelectorAll('.tab-panel.is-active img')).filter(im => {
                        const r = im.getBoundingClientRect();
                        return (r.width > 0 || r.height > 0) && (!im.complete || im.naturalWidth === 0);
                    }).map(im => im.getAttribute('src'))"""
                )
                for b in broken:
                    report["broken_images"].append(f"{tab}:{b}")

            # Interactive tests
            page.locator('.nav-tabs [data-tab="home"]').click()
            page.locator('[data-facility-view="split"]').click()
            page.wait_for_timeout(120)
            report["interactive"]["facility_split_src"] = page.locator("#hero-facility-img").get_attribute("src")

            page.locator('.nav-tabs [data-tab="appliances"]').click()
            page.wait_for_timeout(120)
            page.locator('[data-hero-chart="log"]').click()
            page.wait_for_timeout(120)
            report["interactive"]["hero_log_src"] = page.locator("#hero-gem-chart-img").get_attribute("src")
            page.locator('[data-domain="medical"]').click()
            page.wait_for_timeout(100)
            report["interactive"]["medical_title"] = page.locator("#dom-title").inner_text()

            page.locator('.nav-tabs [data-tab="studio"]').click()
            page.wait_for_timeout(120)
            report["interactive"]["studio_default_visible"] = page.locator('[data-cap-group]:visible').count()
            page.locator('[data-cap-pillar="create"]').click()
            page.wait_for_timeout(100)
            report["interactive"]["studio_create_visible"] = page.locator('[data-cap-group="create"]:visible').count()
            page.locator('[data-voice-state="deadmic"]').click()
            report["interactive"]["voice_deadmic"] = page.locator("#voice-state-val").inner_text()

            page.locator('.nav-tabs [data-tab="security"]').click()
            page.locator('[data-sec-view="ptq"]').click()
            page.wait_for_timeout(100)
            report["interactive"]["sec_ptq_src"] = page.locator("#sec-gem-chart-img").get_attribute("src")
            page.locator("#sec-gem-chart-img").click()
            page.wait_for_timeout(120)
            report["interactive"]["lightbox_open"] = page.locator("#gem-lightbox").is_visible()
            page.locator("#lightbox-close").click()

            page.locator('.nav-tabs [data-tab="research"]').click()
            page.locator('#model-registry details').first.locator("summary").click()
            page.wait_for_timeout(120)
            page.locator("#models-search").fill("prot_bert")
            page.wait_for_timeout(100)
            report["interactive"]["models_search_count"] = page.locator("#models-count").inner_text()

            page.locator("[data-open-credits]").first.click()
            page.wait_for_timeout(120)
            report["interactive"]["credits_open"] = page.locator("#credits-modal").is_visible()
            page.locator("#credits-close").click()
            ctx.close()

            # Mobile 390x844 pass
            mctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            mpage = mctx.new_page()
            mpage.on("console", lambda m: report["console_errors"].append("mobile:" + m.text) if m.type == "error" else None)
            mpage.on("pageerror", lambda e: report["page_errors"].append("mobile:" + str(e)))
            mpage.goto(f"{base}/", wait_until="networkidle")
            mpage.wait_for_timeout(200)
            for tab in ("home", "appliances", "studio", "security", "research"):
                mpage.locator(f'.mobile-nav-bar [data-tab="{tab}"]').click()
                mpage.wait_for_timeout(120)
                report["overflow_px"][f"mobile_tab:{tab}"] = mpage.evaluate(
                    "() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth)"
                )
            mctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    passed = (
        len(report["console_errors"]) == 0
        and len(report["page_errors"]) == 0
        and len(report["broken_images"]) == 0
        and all(v == 0 for v in report["overflow_px"].values())
        and all(r["active_panel"] == r["expected_tab"] and r["h1_count"] == 1 for r in report["routes"].values())
        and str(report["interactive"].get("facility_split_src", "")).endswith("gem-facility-ai-human-split.webp")
        and str(report["interactive"].get("hero_log_src", "")).endswith("gem-chart-core47-log.webp")
        and report["interactive"].get("studio_default_visible") == 24
        and report["interactive"].get("studio_create_visible") == 6
        and "DEAD-MIC" in str(report["interactive"].get("voice_deadmic", ""))
        and str(report["interactive"].get("sec_ptq_src", "")).endswith("gem-chart-ptq-cliffs.webp")
        and report["interactive"].get("lightbox_open") is True
        and report["interactive"].get("credits_open") is True
        and str(report["interactive"].get("models_search_count", "")).startswith("1 of 62")
    )
    report["passed"] = passed
    print(json.dumps(report, indent=2))
    return 0 if passed else 1


if __name__ == "__main__":
    raise SystemExit(main())
