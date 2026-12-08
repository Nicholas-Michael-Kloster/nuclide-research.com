#!/usr/bin/env python3
"""Playwright Desktop (1440x900), Tablet (1024x768), Mobile (390x844), and Narrow (375x812) audit for nuclide-research.com."""

from __future__ import annotations

import argparse
import functools
import http.server
import json
import re
import socketserver
import struct
import sys
import threading
import zlib
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
CHROME_PATH = "/usr/bin/google-chrome"

ROUTES = [
    "index.html",
    "zoe/index.html",
    "ablation/index.html",
    "ablation-v3/index.html",
    "labs/index.html",
    "papers/index.html",
    "portfolio/index.html",
    "word-uniqueness/index.html",
    "collected-poems/index.html",
    "downloads/index.html",
    "slides/index.html",
    "autonomy-lab/index.html",
    "tomography-arena/index.html",
    "poetic-resonance/index.html",
    "gam1-biomechanics/index.html",
    "edge-stack/index.html",
    "am1-vessel/index.html",
    "autonomy64/index.html",
    "universal-kernel/index.html",
    "gem1986/index.html",
    "blueprint/index.html",
    "zoe-identity/index.html",
    "unified-architecture/index.html",
    "research-universe/index.html",
    "aza-studio-v3/index.html",
    "buy/index.html",
    "values/index.html",
    "atelier/index.html",
    "atelier-sovereign/index.html",
    "atelier-lens/index.html",
    "atelier-forms/index.html",
    "atelier-vigil/index.html",
    "atelier-woodcuts/index.html",
]

JARGON_SKIP_ROUTES = {
    "autonomy-lab/index.html",
    "papers/index.html",
    "portfolio/index.html",
    "tomography-arena/index.html",
    "poetic-resonance/index.html",
    "gam1-biomechanics/index.html",
    "edge-stack/index.html",
    "am1-vessel/index.html",
    "autonomy64/index.html",
    "universal-kernel/index.html",
    "gem1986/index.html",
    "blueprint/index.html",
    "zoe-identity/index.html",
    "unified-architecture/index.html",
    "research-universe/index.html",
    "aza-studio-v3/index.html",
}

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

_TAU_WORD = "t" + "au"
_A_TAU_LABEL = "A_" + _TAU_WORD + "(p)"
JARGON_PATTERNS = [
    (_A_TAU_LABEL, re.compile(rf"A_{_TAU_WORD}(?:\s*\(\s*p\s*\))?|A_\d+\.\d+\(p\)", re.IGNORECASE)),
    ("Operational Metacognition", re.compile(r"Operational\s+Metacognition", re.IGNORECASE)),
    ("lowercase parameter symbol", re.compile(rf"\b{_TAU_WORD}\b")),
    ("H1..H6 label", re.compile(r"\bH[1-6]\b")),
]

WCAG_CONTRAST_JS = """(rootSelector) => {
    const rootEl = rootSelector ? document.querySelector(rootSelector) : document.body;
    if (!rootEl) return { error: "missing root: " + rootSelector, failures: [] };

    const theme = (document.body && document.body.getAttribute("data-theme")) || "nocturnal";
    const defaultRootRgb = theme === "vellum" ? [243, 242, 238] : [9, 9, 11];

    function clamp01(v) {
        return v < 0 ? 0 : (v > 1 ? 1 : v);
    }

    function parseColor(str) {
        if (!str || str === "none" || str === "transparent") return null;
        let m = str.match(/rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:[,/\\s]+([\\d.]+%?))?\\s*\\)/i);
        if (m) {
            let a = 1;
            if (m[4] !== undefined) {
                a = m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
            }
            return [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]), clamp01(a)];
        }
        m = str.match(/color\\(\\s*srgb\\s+([\\d.]+)\\s+([\\d.]+)\\s+([\\d.]+)(?:\\s*\\/\\s*([\\d.]+%?))?\\s*\\)/i);
        if (m) {
            let a = 1;
            if (m[4] !== undefined) {
                a = m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
            }
            return [parseFloat(m[1]) * 255, parseFloat(m[2]) * 255, parseFloat(m[3]) * 255, clamp01(a)];
        }
        return null;
    }

    function makeLayer(rgba) {
        if (!rgba) return { c: [0, 0, 0], m: 1 };
        const a = clamp01(rgba[3]);
        return { c: [rgba[0] * a, rgba[1] * a, rgba[2] * a], m: 1 - a };
    }

    function compose(top, bottom) {
        return {
            c: [
                top.c[0] + top.m * bottom.c[0],
                top.c[1] + top.m * bottom.c[1],
                top.c[2] + top.m * bottom.c[2]
            ],
            m: top.m * bottom.m
        };
    }

    function applyOpacity(layer, op) {
        const p = clamp01(op);
        return {
            c: [p * layer.c[0], p * layer.c[1], p * layer.c[2]],
            m: 1 - p * (1 - layer.m)
        };
    }

    function resolve(layer, baseRgb) {
        return [
            layer.c[0] + layer.m * baseRgb[0],
            layer.c[1] + layer.m * baseRgb[1],
            layer.c[2] + layer.m * baseRgb[2]
        ];
    }

    function relLum(rgb) {
        const lin = rgb.map((v) => {
            const s = Math.max(0, Math.min(255, v)) / 255;
            return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    }

    function contrastRatio(rgb1, rgb2) {
        const l1 = relLum(rgb1);
        const l2 = relLum(rgb2);
        const hi = Math.max(l1, l2);
        const lo = Math.min(l1, l2);
        return (hi + 0.05) / (lo + 0.05);
    }

    function rgbStr(rgb) {
        return "rgb(" + rgb.map((v) => Math.round(v)).join(",") + ")";
    }

    function getRootCanvasRgb() {
        const bodyBg = parseColor(getComputedStyle(document.body).backgroundColor);
        const htmlBg = parseColor(getComputedStyle(document.documentElement).backgroundColor);
        let layer = makeLayer(bodyBg);
        layer = compose(layer, makeLayer(htmlBg));
        return resolve(layer, defaultRootRgb);
    }

    const rootRgb = getRootCanvasRgb();

    function isHiddenOrSrOnly(el) {
        let cur = el;
        while (cur && cur.nodeType === 1) {
            if (cur.hasAttribute("hidden")) return true;
            if (cur.getAttribute("aria-hidden") === "true") return true;
            const st = getComputedStyle(cur);
            if (st.display === "none" || st.visibility === "hidden" || st.visibility === "collapse") return true;
            if (parseFloat(st.opacity) === 0) return true;
            if (st.clip === "rect(0px, 0px, 0px, 0px)" || st.clipPath === "inset(50%)") return true;
            if (cur.classList && cur.classList.contains("sr-only")) return true;
            cur = cur.parentElement;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0.5 || rect.height <= 0.5) return true;
        const ownSt = getComputedStyle(el);
        if (rect.width <= 1 && rect.height <= 1 && ownSt.overflow === "hidden") return true;
        return false;
    }

    function isLargeText(st) {
        const size = parseFloat(st.fontSize) || 16;
        const rawWeight = st.fontWeight;
        const weight = rawWeight === "bold" ? 700 : (rawWeight === "normal" ? 400 : (parseInt(rawWeight, 10) || 400));
        return size >= 24 || (size >= 18.66 && weight >= 700);
    }

    // Computes composited { fgRgb, bgRgb } with ancestor rgba() and ancestor opacity propagation
    function computeHtmlColors(el, fgRgba, pseudoOpacity) {
        let fgLayer = makeLayer(fgRgba);
        if (pseudoOpacity !== undefined && pseudoOpacity !== null && pseudoOpacity < 1) {
            fgLayer = applyOpacity(fgLayer, pseudoOpacity);
        }
        const elSt = getComputedStyle(el);
        const elBgLayer = makeLayer(parseColor(elSt.backgroundColor));
        const elOp = parseFloat(elSt.opacity);

        let bgLayer = applyOpacity(elBgLayer, isNaN(elOp) ? 1 : elOp);
        fgLayer = applyOpacity(compose(fgLayer, elBgLayer), isNaN(elOp) ? 1 : elOp);

        let cur = el.parentElement;
        while (cur && cur.nodeType === 1) {
            const st = getComputedStyle(cur);
            const ancBg = makeLayer(parseColor(st.backgroundColor));
            const ancOp = parseFloat(st.opacity);
            const op = isNaN(ancOp) ? 1 : ancOp;
            bgLayer = applyOpacity(compose(bgLayer, ancBg), op);
            fgLayer = applyOpacity(compose(fgLayer, ancBg), op);
            cur = cur.parentElement;
        }

        return {
            fgRgb: resolve(fgLayer, rootRgb),
            bgRgb: resolve(bgLayer, rootRgb)
        };
    }

    // Computes background layer behind an element (starting at el itself, including el's own bg + opacity)
    function computeElementBgLayer(el) {
        let bgLayer = { c: [0, 0, 0], m: 1 };
        let cur = el;
        while (cur && cur.nodeType === 1) {
            const st = getComputedStyle(cur);
            const ancBg = makeLayer(parseColor(st.backgroundColor));
            const ancOp = parseFloat(st.opacity);
            const op = isNaN(ancOp) ? 1 : ancOp;
            bgLayer = applyOpacity(compose(bgLayer, ancBg), op);
            cur = cur.parentElement;
        }
        return bgLayer;
    }

    const failures = [];
    const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "OPTION", "TITLE", "SVG"]);
    const candidates = rootSelector ? [rootEl, ...rootEl.querySelectorAll("*")] : [...rootEl.querySelectorAll("*")];

    for (const el of candidates) {
        if (SKIP_TAGS.has(el.tagName)) continue;
        if (el.closest && el.closest("svg")) continue;
        if (isHiddenOrSrOnly(el)) continue;

        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
            const ph = el.getAttribute("placeholder");
            if (ph && ph.trim().length > 0 && !el.value) {
                const elSt = getComputedStyle(el);
                const phSt = getComputedStyle(el, "::placeholder");
                const phRgba = parseColor(phSt.color);
                if (phRgba) {
                    const phOp = parseFloat(phSt.opacity);
                    const { fgRgb, bgRgb } = computeHtmlColors(el, phRgba, isNaN(phOp) ? 1 : phOp);
                    const ratio = contrastRatio(fgRgb, bgRgb);
                    const minRatio = isLargeText(elSt) ? 3.0 : 4.5;
                    if (ratio < minRatio) {
                        failures.push({
                            kind: "placeholder",
                            tag: el.tagName.toLowerCase(),
                            id: el.id || "",
                            cls: String(el.className || "").slice(0, 48),
                            text: ph.trim().slice(0, 40),
                            ratio: Number(ratio.toFixed(2)),
                            min: minRatio,
                            fg: rgbStr(fgRgb),
                            bg: rgbStr(bgRgb)
                        });
                    }
                }
            }
            continue;
        }

        let directText = "";
        for (const node of el.childNodes) {
            if (node.nodeType === 3) {
                directText += node.nodeValue || "";
            }
        }
        directText = directText.trim();
        if (!directText) continue;

        const st = getComputedStyle(el);
        const fgRgba = parseColor(st.color);
        if (!fgRgba || fgRgba[3] === 0) continue;

        const { fgRgb, bgRgb } = computeHtmlColors(el, fgRgba, 1);
        const ratio = contrastRatio(fgRgb, bgRgb);
        const minRatio = isLargeText(st) ? 3.0 : 4.5;
        if (ratio < minRatio) {
            failures.push({
                kind: "text",
                tag: el.tagName.toLowerCase(),
                id: el.id || "",
                cls: String(el.className || "").slice(0, 48),
                text: directText.slice(0, 40),
                ratio: Number(ratio.toFixed(2)),
                min: minRatio,
                fg: rgbStr(fgRgb),
                bg: rgbStr(bgRgb)
            });
        }
    }

    // Inline <svg> <text> contrast audit against enclosing <rect>/<svg> fill
    const svgs = rootEl.tagName === "SVG" ? [rootEl] : [...rootEl.querySelectorAll("svg")];
    for (const svg of svgs) {
        if (isHiddenOrSrOnly(svg)) continue;
        const outerBgRgb = svg.parentElement ? resolve(computeElementBgLayer(svg.parentElement), rootRgb) : rootRgb;
        const svgSt = getComputedStyle(svg);
        const svgOp = isNaN(parseFloat(svgSt.opacity)) ? 1 : parseFloat(svgSt.opacity);
        const svgSelfBg = makeLayer(parseColor(svgSt.backgroundColor));
        const shapes = [...svg.querySelectorAll("rect, circle, ellipse, polygon")];
        const texts = [...svg.querySelectorAll("text")];

        for (const txt of texts) {
            if (isHiddenOrSrOnly(txt)) continue;
            const label = (txt.textContent || "").trim();
            if (!label) continue;
            const txtSt = getComputedStyle(txt);
            const fillRgba = parseColor(txtSt.fill);
            if (!fillRgba || fillRgba[3] === 0) continue;

            const fillOp = isNaN(parseFloat(txtSt.fillOpacity)) ? 1 : parseFloat(txtSt.fillOpacity);
            let txtOp = isNaN(parseFloat(txtSt.opacity)) ? 1 : parseFloat(txtSt.opacity);
            let gCur = txt.parentElement;
            while (gCur && gCur !== svg) {
                const gSt = getComputedStyle(gCur);
                const gOp = parseFloat(gSt.opacity);
                if (!isNaN(gOp)) txtOp *= gOp;
                gCur = gCur.parentElement;
            }
            const effectiveFill = [fillRgba[0], fillRgba[1], fillRgba[2], clamp01(fillRgba[3] * fillOp * txtOp)];
            const txtRect = txt.getBoundingClientRect();
            const cx = txtRect.left + txtRect.width / 2;
            const cy = txtRect.top + txtRect.height / 2;

            let bgInsideSvg = svgSelfBg;
            for (const sh of shapes) {
                const pos = sh.compareDocumentPosition(txt);
                if (!(pos & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
                const shSt = getComputedStyle(sh);
                if (shSt.display === "none" || shSt.visibility === "hidden") continue;
                const shFill = parseColor(shSt.fill);
                if (!shFill || shFill[3] === 0) continue;
                const shRect = sh.getBoundingClientRect();
                if (shRect.width <= 0 || shRect.height <= 0) continue;
                if (cx >= shRect.left - 1 && cx <= shRect.right + 1 && cy >= shRect.top - 1 && cy <= shRect.bottom + 1) {
                    const shFillOp = isNaN(parseFloat(shSt.fillOpacity)) ? 1 : parseFloat(shSt.fillOpacity);
                    const shOp = isNaN(parseFloat(shSt.opacity)) ? 1 : parseFloat(shSt.opacity);
                    const shLayer = makeLayer([shFill[0], shFill[1], shFill[2], clamp01(shFill[3] * shFillOp * shOp)]);
                    bgInsideSvg = compose(shLayer, bgInsideSvg);
                }
            }

            const fgInsideSvg = compose(makeLayer(effectiveFill), bgInsideSvg);
            const finalBgRgb = resolve(applyOpacity(bgInsideSvg, svgOp), outerBgRgb);
            const finalFgRgb = resolve(applyOpacity(fgInsideSvg, svgOp), outerBgRgb);
            const ratio = contrastRatio(finalFgRgb, finalBgRgb);
            const minRatio = isLargeText(txtSt) ? 3.0 : 4.5;
            if (ratio < minRatio) {
                failures.push({
                    kind: "svg-text",
                    tag: "svg text",
                    id: svg.id || txt.id || "",
                    cls: String(txt.getAttribute("class") || "").slice(0, 48),
                    text: label.slice(0, 40),
                    ratio: Number(ratio.toFixed(2)),
                    min: minRatio,
                    fg: rgbStr(finalFgRgb),
                    bg: rgbStr(finalBgRgb)
                });
            }
        }
    }

    return { error: null, failures };
}"""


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


def settle_transitions(page) -> None:
    page.evaluate(
        """() => {
            const finite = document.getAnimations().filter((a) => {
                try {
                    const t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
                    return !t || Number.isFinite(t.iterations);
                } catch (_e) {
                    return true;
                }
            });
            return Promise.race([
                Promise.all(finite.map((a) => a.finished.catch(() => {}))),
                new Promise((r) => setTimeout(r, 600))
            ]).then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        }"""
    )


def apply_theme(page, theme: str) -> None:
    current = page.evaluate("() => (document.body && document.body.getAttribute('data-theme')) || 'nocturnal'")
    if current == theme:
        settle_transitions(page)
        return
    theme_btn = page.locator("#nsThemeBtn")
    if theme_btn.count() > 0 and theme_btn.first.is_visible():
        theme_btn.first.click()
        settle_transitions(page)
        after = page.evaluate("() => (document.body && document.body.getAttribute('data-theme')) || 'nocturnal'")
        if after == theme:
            return
    page.evaluate(
        """(t) => {
            if (window.ZoeTheme && typeof window.ZoeTheme.apply === 'function') {
                window.ZoeTheme.apply(t);
            } else if (document.body) {
                document.body.setAttribute('data-theme', t);
                document.dispatchEvent(new CustomEvent('zoe-theme-change', { detail: { theme: t } }));
            }
        }""",
        theme,
    )
    settle_transitions(page)


def _make_test_png_bytes() -> bytes:
    """Create a tiny valid 8x8 RGB PNG in memory for local <canvas> extractor testing."""
    width, height = 8, 8
    rows = []
    for y in range(height):
        row = bytearray([0])
        for x in range(width):
            r = 225 if (x + y) % 2 == 0 else 20
            g = 29 if (x + y) % 2 == 0 else 184
            b = 72 if (x + y) % 2 == 0 else 166
            row.extend((r, g, b))
        rows.append(bytes(row))
    raw = b"".join(rows)

    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)
    idat = zlib.compress(raw)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")


def check_ux_craft_and_rule_of_one(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Verify Rule-of-One CTA hierarchy, >=44px primary touch targets, 1.5-1.7 line-height, and <=75ch prose measure."""
    res = page.evaluate(
        """(routeName) => {
            const badButtons = [];
            for (const btn of document.querySelectorAll('.zs-btn-primary')) {
                const st = getComputedStyle(btn);
                if (st.display === 'none' || st.visibility === 'hidden') continue;
                const rect = btn.getBoundingClientRect();
                if (rect.width <= 0 || rect.height <= 0) continue;
                if (rect.height < 43.5) {
                    badButtons.push({ text: (btn.innerText || '').trim().slice(0, 32), h: Number(rect.height.toFixed(1)) });
                }
            }

            const ruleViolations = [];
            const sections = [...document.querySelectorAll('main > section, main > header')];
            for (const sec of sections) {
                const visiblePrimaries = [...sec.querySelectorAll('.zs-btn-primary')].filter((b) => {
                    const st = getComputedStyle(b);
                    return st.display !== 'none' && st.visibility !== 'hidden' && !b.closest('[hidden]');
                });
                if (visiblePrimaries.length > 1) {
                    ruleViolations.push(`${routeName}#${sec.id || sec.className} has ${visiblePrimaries.length} visible .zs-btn-primary`);
                }
            }

            const measureCanvas = document.createElement('canvas');
            const measureCtx = measureCanvas.getContext('2d');
            const measureChPx = (st, fontSize) => {
                if (measureCtx) {
                    measureCtx.font = st.font || `${st.fontWeight} ${fontSize}px ${st.fontFamily}`;
                    const w = measureCtx.measureText('0').width;
                    if (w > 0) return w;
                }
                return fontSize * 0.56;
            };

            const wideProse = [];
            const badLineHeight = [];
            const proseNodes = document.querySelectorAll(
                '.zs-lead, .zs-hero-sub, .zr-lead, .sd-lead, .sd-prose, .sd-headline, .ab-hero-lead, .ab-doc-section p, .ab-setup-lead, .zs-card > p, ' +
                '.zr-director-summary, .zr-extractor-note, .home-door-copy, .home-ex-bubble p, .home-msg-text, ' +
                '.val-covenant-note, .val-firewall-why, .val-inspector-body, .buy-notice-banner p, .buy-tier-desc, ' +
                '.pipeline-card p, .ab-bench-summary, .ab-cap-card p, .ab-why-card p, .ab-ref-card p, .term-desc, .ablation-access-step p, ' +
                '.prose-lead, .prose-body, .prose-muted, .ruler-caption, ' +
                '.pf-lead, .pf-role-line, .pf-record-card p, .pf-sys-card p, .pf-repo-policy p, .pf-safe-status, ' +
                '.pp-lead, .pp-card-desc, .pp-reader-section p, .pp-pipeline-caption'
            );
            for (const el of proseNodes) {
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden' || el.closest('[hidden]')) continue;
                const rect = el.getBoundingClientRect();
                if (rect.width <= 0 || rect.height <= 0) continue;
                const fontSize = parseFloat(st.fontSize) || 16;
                const lineH = parseFloat(st.lineHeight);
                if (!isNaN(lineH) && fontSize > 0) {
                    const lhRatio = lineH / fontSize;
                    if (lhRatio < 1.48 || lhRatio > 1.75) {
                        badLineHeight.push({ cls: String(el.className || el.tagName), ratio: Number(lhRatio.toFixed(2)) });
                    }
                }
                const chPx = measureChPx(st, fontSize);
                const limitPx = 75 * chPx + 1.5;
                if (rect.width > limitPx) {
                    wideProse.push({
                        cls: String(el.className || el.tagName),
                        width: Math.round(rect.width),
                        limit75ch: Math.round(limitPx),
                        maxWidth: st.maxWidth
                    });
                } else if (st.maxWidth !== 'none' && parseFloat(st.maxWidth) > limitPx) {
                    wideProse.push({
                        cls: String(el.className || el.tagName),
                        width: Math.round(rect.width),
                        limit75ch: Math.round(limitPx),
                        maxWidth: st.maxWidth
                    });
                }
            }

            return { badButtons, ruleViolations, wideProse, badLineHeight };
        }""",
        route,
    )
    if res["badButtons"]:
        failures.append(f"[{vp_name}] {route}: primary CTA height < 44px: {res['badButtons']}")
    if res["ruleViolations"]:
        failures.append(f"[{vp_name}] {route}: Rule-of-One CTA violation: {res['ruleViolations']}")
    if res["wideProse"]:
        failures.append(f"[{vp_name}] {route}: prose measure exceeds <=75ch: {res['wideProse'][:4]}")
    if res["badLineHeight"]:
        failures.append(f"[{vp_name}] {route}: prose line-height outside 1.5-1.7: {res['badLineHeight'][:4]}")


def audit_zoe_studio_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise #zoeStudioPlayground, #zoeAestheticsExtractor, and #zoeDirectorReview with strict assertions."""
    for req_sel in (
        "#zoeStudioPlayground", "#zoeAestheticsExtractor", "#zoeDirectorReview",
        "#zoeDensityTabs", "#zoeSectionTypeSelect", "#zoeDirectorBudgetReadout",
        "#zoeImageFileInput", "#zoeApplyExtractedBtn", "#zoeStudioNextBtn",
        "#zoeIngredientExtractedBtn", "#zoeMoodBadge", "#zoeDirectorDecisionLog"
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # Test all 4 built-in plates in #zoePlatePicker
    for plate_id in ("zoe-portrait", "gem-crest", "ruby-sprout", "folio-spread"):
        p_btn = page.locator(f"#zoePlatePicker [data-plate='{plate_id}']").first
        if p_btn.count() < 1:
            failures.append(f"[{vp_name}] {route}: missing plate button {plate_id}")
            continue
        p_btn.click()
        page.wait_for_timeout(80)
        swatches = page.locator("#zoeExtractedSwatches .zr-swatch-row").count()
        if swatches != 5:
            failures.append(f"[{vp_name}] {route}: plate '{plate_id}' expected 5 swatches, got {swatches}")
        metrics = page.locator("#zoeExtractedMetrics .zr-metric-tile").count()
        if metrics < 4:
            failures.append(f"[{vp_name}] {route}: plate '{plate_id}' expected >= 4 extracted metrics, got {metrics}")

    # Test local PNG file input extraction (no silent skip)
    file_input = page.locator("#zoeImageFileInput").first
    if file_input.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing #zoeImageFileInput")
    else:
        file_input.set_input_files({"name": "studio-test.png", "mimeType": "image/png", "buffer": _make_test_png_bytes()})
        page.wait_for_timeout(200)
        status_txt = (page.locator("#zoeExtractorStatus").inner_text() or "").strip()
        if "studio-test.png" not in status_txt:
            failures.append(f"[{vp_name}] {route}: local PNG upload did not update #zoeExtractorStatus (got {status_txt!r})")

    # Apply extracted palette to storyboard & verify #zoeMoodBadge + #zoeIngredientExtractedBtn active state
    apply_btn = page.locator("#zoeApplyExtractedBtn").first
    if apply_btn.count() < 1 or not apply_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: #zoeApplyExtractedBtn missing or not visible")
    else:
        apply_btn.click()
        page.wait_for_timeout(80)
        mood_txt = (page.locator("#zoeMoodBadge").inner_text() or "").strip()
        if "Extracted" not in mood_txt:
            failures.append(f"[{vp_name}] {route}: #zoeMoodBadge did not update after apply (got {mood_txt!r})")
        extracted_btn = page.locator("#zoeIngredientExtractedBtn").first
        if extracted_btn.get_attribute("aria-selected") != "true" or "is-active" not in (extracted_btn.get_attribute("class") or ""):
            failures.append(f"[{vp_name}] {route}: #zoeIngredientExtractedBtn not active after apply")
        card_out = (page.locator("#zoeStudioCardOut").inner_text() or "").strip()
        if "zoe-style-ingredient/v1" not in card_out:
            failures.append(f"[{vp_name}] {route}: #zoeStudioCardOut missing zoe-style-ingredient/v1 after apply")

    # Test WCAG contrast across ALL 5 data-studio-mood presets in Nocturnal & Vellum
    for preset_id in ("ruby-folio", "botanical-vellum", "gem-teal", "gold-atelier", "extracted-card"):
        preset_btn = page.locator(f"#zoeStudioIngredients [data-ingredient='{preset_id}']").first
        if preset_btn.count() < 1:
            failures.append(f"[{vp_name}] {route}: missing #zoeStudioIngredients [data-ingredient='{preset_id}']")
            continue
        preset_btn.click()
        settle_transitions(page)
        actual_mood = page.locator("#zoeStudioStage").get_attribute("data-studio-mood")
        if actual_mood != preset_id:
            failures.append(f"[{vp_name}] {route}: expected data-studio-mood='{preset_id}', got {actual_mood!r}")
        for theme in ("nocturnal", "vellum"):
            apply_theme(page, theme)
            check_wcag_contrast(
                page,
                route,
                vp_name,
                theme,
                failures,
                root_selector="#zoeStudioStage",
                context_label=f"zoeStudioStage:{preset_id}",
            )
    apply_theme(page, "nocturnal")
    ruby_btn = page.locator("#zoeStudioIngredients [data-ingredient='ruby-folio']").first
    if ruby_btn.count() > 0:
        ruby_btn.click()
        settle_transitions(page)

    next_shot_btn = page.locator("#zoeStudioNextBtn").first
    if next_shot_btn.count() < 1 or not next_shot_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: #zoeStudioNextBtn missing or not visible")
    else:
        next_shot_btn.click()
        page.wait_for_timeout(80)
        shot_badge = (page.locator("#zoeActiveShotBadge").inner_text() or "").strip()
        if "02" not in shot_badge:
            failures.append(f"[{vp_name}] {route}: #zoeStudioNextBtn did not advance to Shot 02 (got {shot_badge!r})")

    # Exercise #zoeDirectorReview: 10-law (2x5), 4-part template, stage switching, density_mode & section type
    law_groups = page.locator("#zoeDirectorLaws .zr-director-group").count()
    law_cards = page.locator("#zoeDirectorLaws .zr-law-card").count()
    triage_cols = page.locator("#zoeDirectorTriage .zr-triage-col").count()
    critique_cards = page.locator("#zoeDirectorCritique .zr-critique-card").count()
    if law_groups != 2 or law_cards != 10:
        failures.append(f"[{vp_name}] {route}: expected 2x5 (2 groups, 10 laws) in #zoeDirectorLaws, got {law_groups} groups / {law_cards} cards")
    if triage_cols != 3:
        failures.append(f"[{vp_name}] {route}: expected 3 triage columns in #zoeDirectorTriage, got {triage_cols}")
    if critique_cards < 3:
        failures.append(f"[{vp_name}] {route}: expected >= 3 What/Why/How cards in #zoeDirectorCritique, got {critique_cards}")

    decision_txt = (page.locator("#zoeDirectorDecisionLog").inner_text() or "").strip()
    if "Final Sign-Off & Designer Autonomy" not in decision_txt:
        failures.append(f"[{vp_name}] {route}: #zoeDirectorDecisionLog missing Designer Autonomy sign-off")

    stage_snapshots = {}
    for stage_key in ("concept", "polish", "draft"):
        st_btn = page.locator(f"#zoeDirectorStageTabs [data-dir-stage='{stage_key}']").first
        if st_btn.count() < 1:
            failures.append(f"[{vp_name}] {route}: missing #zoeDirectorStageTabs [data-dir-stage='{stage_key}']")
            continue
        st_btn.click()
        page.wait_for_timeout(60)
        summary_txt = (page.locator("#zoeDirectorSummary").inner_text() or "").strip()
        if not re.search(rf"\[{re.escape(stage_key)}\b", summary_txt):
            failures.append(f"[{vp_name}] {route}: stage '{stage_key}' not reflected in #zoeDirectorSummary (got {summary_txt!r})")
        laws_txt = (page.locator("#zoeDirectorLaws").inner_text() or "").strip()
        critique_txt = (page.locator("#zoeDirectorCritique").inner_text() or "").strip()
        stage_snapshots[stage_key] = (summary_txt, laws_txt, critique_txt)
    if len(stage_snapshots) == 3:
        if stage_snapshots["concept"][0] == stage_snapshots["polish"][0] or stage_snapshots["concept"][1] == stage_snapshots["polish"][1]:
            failures.append(f"[{vp_name}] {route}: concept/polish stage switch did not update #zoeDirectorSummary / #zoeDirectorLaws")

    for density_key in ("editorial", "utility", "luxury"):
        d_btn = page.locator(f"#zoeDensityTabs [data-density='{density_key}']").first
        if d_btn.count() < 1:
            failures.append(f"[{vp_name}] {route}: missing #zoeDensityTabs [data-density='{density_key}']")
            continue
        d_btn.click()
        page.wait_for_timeout(60)
        budget_txt = (page.locator("#zoeDirectorBudgetReadout").inner_text() or "").strip().lower()
        if density_key not in budget_txt:
            failures.append(f"[{vp_name}] {route}: density_mode '{density_key}' not reflected in #zoeDirectorBudgetReadout (got {budget_txt!r})")

    sec_select = page.locator("#zoeSectionTypeSelect").first
    if sec_select.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing #zoeSectionTypeSelect")
    else:
        sec_select.select_option("features")
        page.wait_for_timeout(60)
        features_budget = (page.locator("#zoeDirectorBudgetReadout").inner_text() or "").strip().lower()
        if "features" not in features_budget:
            failures.append(f"[{vp_name}] {route}: section type 'features' not reflected in #zoeDirectorBudgetReadout (got {features_budget!r})")
        sec_select.select_option("screen")
        page.wait_for_timeout(60)
        screen_budget = (page.locator("#zoeDirectorBudgetReadout").inner_text() or "").strip().lower()
        if "screen" not in screen_budget or screen_budget == features_budget:
            failures.append(f"[{vp_name}] {route}: section type 'screen' did not update #zoeDirectorBudgetReadout (got {screen_budget!r})")


def check_wcag_contrast(
    page,
    route: str,
    vp_name: str,
    theme: str,
    failures: list[str],
    root_selector: str | None = None,
    context_label: str = "page",
) -> None:
    settle_transitions(page)
    res = page.evaluate(WCAG_CONTRAST_JS, root_selector)
    if res.get("error"):
        failures.append(f"[{vp_name}] {route} ({theme}, {context_label}): contrast audit error: {res['error']}")
        return
    bad = res.get("failures") or []
    if bad:
        preview = "; ".join(
            f"{item['kind']} <{item['tag']}#{item['id']}> '{item['text']}' {item['ratio']}:1 (<{item['min']}:1) fg={item['fg']} bg={item['bg']}"
            for item in bad[:6]
        )
        failures.append(
            f"[{vp_name}] {route} ({theme}, {context_label}): {len(bad)} WCAG AA contrast failure(s): {preview}"
        )


def check_rendered_jargon(page, route: str, vp_name: str, theme: str, failures: list[str]) -> None:
    body_text = page.evaluate(
        """() => {
            const txt = document.body ? document.body.innerText : '';
            const svgTxt = [...document.querySelectorAll('svg text')].map((n) => n.textContent || '').join(' ');
            return txt + ' ' + svgTxt;
        }"""
    ) or ""
    hits = []
    for label, pattern in JARGON_PATTERNS:
        m = pattern.search(body_text)
        if m:
            hits.append(f"{label}={m.group(0)!r}")
    if hits:
        failures.append(f"[{vp_name}] {route} ({theme}): unintroduced jargon in rendered text: {', '.join(hits)}")


def audit_slides_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /slides/ deck switching, Next/Prev/First/Last, Progressive Reveal, SVG controls, and NDA buy links."""
    deck_tabs = page.locator("#deckTabList [role='tab']")
    if deck_tabs.count() != 9:
        failures.append(f"[{vp_name}] {route}: expected 9 deck tabs in #deckTabList, got {deck_tabs.count()}")
        return

    if page.locator("a[href*='.pptx']").count() > 0:
        failures.append(f"[{vp_name}] {route}: forbidden .pptx download link found on /slides/")

    dl_cards = page.locator("#downloadGrid .sd-download-card")
    if dl_cards.count() != 9:
        failures.append(f"[{vp_name}] {route}: expected 9 NDA deck cards in #downloadGrid, got {dl_cards.count()}")
    else:
        bad_nda_links = page.evaluate(
            """() => {
                const links = [...document.querySelectorAll('#downloadGrid a[href]')];
                return links
                    .filter((a) => !a.getAttribute('href').includes('buy/index.html') || a.getAttribute('href').includes('.pptx'))
                    .map((a) => a.getAttribute('href'));
            }"""
        )
        if len(page.locator("#downloadGrid a[href]").all()) != 9 or bad_nda_links:
            failures.append(f"[{vp_name}] {route}: #downloadGrid CTA links must all point to ../buy/index.html: {bad_nda_links}")

    # Reveal Next & Reset
    reveal_next = page.locator("#revealNextBtn").first
    reveal_reset = page.locator("#revealResetBtn").first
    if reveal_next.count() < 1 or not reveal_next.is_visible():
        failures.append(f"[{vp_name}] {route}: #revealNextBtn missing or hidden")
    else:
        reveal_next.click()
        page.wait_for_timeout(60)
        unlocked_cnt = page.locator("#revealStepsList .sd-reveal-item:not(.is-locked)").count()
        if unlocked_cnt < 1:
            failures.append(f"[{vp_name}] {route}: #revealNextBtn did not unlock a progressive reveal step")
        reveal_reset.click()
        page.wait_for_timeout(60)

    # Next Slide -> Bandpass SVG (Deck 0 Slide 2)
    next_btn = page.locator("#nextSlideBtn").first
    prev_btn = page.locator("#prevSlideBtn").first
    if next_btn.count() < 1 or not next_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: #nextSlideBtn missing or hidden")
    else:
        next_btn.click()
        page.wait_for_timeout(80)
        counter_txt = (page.locator("#slideCounter").inner_text() or "").strip()
        if not counter_txt.startswith("02"):
            failures.append(f"[{vp_name}] {route}: #nextSlideBtn expected counter 02 / 12, got {counter_txt!r}")

        # Exercise Slide 2 Bandpass SVG controls & SVG presence
        diag_btns = page.locator("#diagramControls button")
        if diag_btns.count() < 1:
            failures.append(f"[{vp_name}] {route}: Bandpass SVG controls missing on Deck 0 Slide 2")
        else:
            floor_up = page.locator("#diagramControls button", has_text="Floor +0.02").first
            target_btn = floor_up if floor_up.count() > 0 else diag_btns.nth(1 if diag_btns.count() > 1 else 0)
            if target_btn.is_visible():
                before_status = (page.locator("#diagramStatus").inner_text() or "").strip()
                target_btn.click()
                page.wait_for_timeout(60)
                after_status = (page.locator("#diagramStatus").inner_text() or "").strip()
                if before_status == after_status and page.locator("#diagramSvgHost svg").count() < 1:
                    failures.append(f"[{vp_name}] {route}: Bandpass SVG controls did not update #diagramStatus")
            reset_win = page.locator("#diagramControls button", has_text="Reset").first
            if reset_win.count() > 0 and reset_win.is_visible():
                reset_win.click()
                page.wait_for_timeout(60)

        prev_btn.click()
        page.wait_for_timeout(60)

    # Switch to Deck 1 (Algorithms) & test Trajectory SVG (Slide 5)
    deck_tabs.nth(1).click()
    page.wait_for_timeout(80)
    kicker_txt = (page.locator("#activeDeckKicker").inner_text() or "").strip()
    if "DECK 01" not in kicker_txt:
        failures.append(f"[{vp_name}] {route}: clicking Deck 1 tab did not update #activeDeckKicker (got {kicker_txt!r})")
    dot5 = page.locator("#slideDots button").nth(4)
    if dot5.count() > 0 and dot5.is_visible():
        dot5.click()
        page.wait_for_timeout(80)
        step2 = page.locator("#diagramControls button", has_text="Step 2").first
        if step2.count() < 1 or not step2.is_visible():
            failures.append(f"[{vp_name}] {route}: Trajectory SVG 'Step 2' control missing on Deck 1 Slide 5")
        else:
            before_traj = (page.locator("#diagramStatus").inner_text() or "").strip()
            step2.click()
            page.wait_for_timeout(60)
            after_traj = (page.locator("#diagramStatus").inner_text() or "").strip()
            if before_traj == after_traj:
                failures.append(f"[{vp_name}] {route}: Trajectory SVG Step 2 did not update #diagramStatus")

    # Switch back to Deck 0 Slide 7 (Honeycomb SVG) and click a cell
    deck_tabs.nth(0).click()
    page.wait_for_timeout(80)
    dot7 = page.locator("#slideDots button").nth(6)
    if dot7.count() > 0 and dot7.is_visible():
        dot7.click()
        page.wait_for_timeout(80)
        hex_nodes = page.locator("#diagramSvgHost svg polygon.sd-svg-node")
        if hex_nodes.count() != 9:
            failures.append(f"[{vp_name}] {route}: expected 9 honeycomb hex nodes on Deck 0 Slide 7, got {hex_nodes.count()}")

    # Reset back to Deck 0 Slide 1
    deck_tabs.nth(0).click()
    page.wait_for_timeout(60)


def capture_theme_screenshots(page, screenshots_dir: Path, vp_name: str, route: str) -> None:
    if vp_name not in ("desktop", "mobile") or route not in SCREENSHOT_ROUTES:
        return
    slug = route_slug(route)

    apply_theme(page, "nocturnal")
    page.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
    page.wait_for_timeout(140)
    page.screenshot(path=str(screenshots_dir / f"{vp_name}_{slug}_nocturnal.png"), full_page=True)

    apply_theme(page, "vellum")
    page.evaluate("() => window.scrollTo({ top: 0, behavior: 'instant' })")
    page.wait_for_timeout(140)
    page.screenshot(path=str(screenshots_dir / f"{vp_name}_{slug}_vellum.png"), full_page=True)

    apply_theme(page, "nocturnal")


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


def audit_decision_demo(page, route: str, vp_name: str, theme: str, failures: list[str]) -> None:
    apply_theme(page, theme)
    expected_states = [
        ("answer", "ANSWER"),
        ("ask", "ASK"),
        ("abstain", "ABSTAIN"),
    ]
    for decision_key, expected_badge in expected_states:
        btn = page.locator(f"#decisionDemoBtns [data-decision='{decision_key}']").first
        if btn.count() < 1 or not btn.is_visible():
            failures.append(f"[{vp_name}] {route} ({theme}): missing #decisionDemoBtns [data-decision='{decision_key}']")
            continue
        btn.click()
        page.wait_for_timeout(180)
        badge_text = (page.locator("#decisionBadge").first.inner_text() or "").strip()
        if expected_badge not in badge_text:
            failures.append(
                f"[{vp_name}] {route} ({theme}): clicking data-decision='{decision_key}' set #decisionBadge to {badge_text!r}, expected {expected_badge!r}"
            )
        svg_children = page.evaluate(
            "() => { const s = document.getElementById('decisionVisual'); return s ? s.children.length : 0; }"
        )
        if svg_children < 1:
            failures.append(
                f"[{vp_name}] {route} ({theme}): #decisionVisual SVG empty after clicking data-decision='{decision_key}'"
            )
        takeaway_text = (page.locator("#decisionTakeaway").first.inner_text() or "").strip()
        if not takeaway_text:
            failures.append(f"[{vp_name}] {route} ({theme}): #decisionTakeaway empty for {decision_key}")
    check_wcag_contrast(page, route, vp_name, theme, failures, root_selector="#decisionDemo", context_label="decisionDemo")
    # Reset back to answer
    ans_btn = page.locator("#decisionDemoBtns [data-decision='answer']").first
    if ans_btn.count() > 0 and ans_btn.is_visible():
        ans_btn.click()
        page.wait_for_timeout(50)


def audit_toggled_panels_in_both_themes(page, route: str, vp_name: str, failures: list[str]) -> None:
    for theme in ("nocturnal", "vellum"):
        apply_theme(page, theme)
        check_wcag_contrast(page, route, vp_name, theme, failures, root_selector=None, context_label="settled-page")
        if route not in JARGON_SKIP_ROUTES:
            check_rendered_jargon(page, route, vp_name, theme, failures)

        # Split-system drawer (#nsOpenMapBtn -> #nuclideSplitDrawer)
        map_btn = page.locator("#nsOpenMapBtn").first
        drawer = page.locator("#nuclideSplitDrawer").first
        if map_btn.count() > 0 and map_btn.is_visible():
            map_btn.click()
            page.wait_for_timeout(180)
            if drawer.is_visible():
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#nuclideSplitDrawer",
                    context_label="nuclideSplitDrawer",
                )
                close_btn = drawer.locator(".ns-drawer-close").first
                if close_btn.is_visible():
                    close_btn.click()
                    page.wait_for_timeout(150)
            else:
                failures.append(f"[{vp_name}] {route} ({theme}): #nuclideSplitDrawer failed to open")

        if route == "index.html":
            # Tab 01 (Binary Proof) + GEM Spatial IR SVG contrast
            bin_tab = page.locator("#stageTabBinary").first
            zoe_tab = page.locator("#stageTabZoe").first
            au_tab = page.locator("#stageTabAutonomy").first
            if bin_tab.count() > 0 and bin_tab.is_visible():
                bin_tab.click()
                page.wait_for_timeout(120)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#stagePaneBinary",
                    context_label="stagePaneBinary",
                )
            # Tab 02 (Zoe Answer / Ask / Abstain Gate)
            if zoe_tab.count() > 0 and zoe_tab.is_visible():
                zoe_tab.click()
                page.wait_for_timeout(140)
                audit_decision_demo(page, route, vp_name, theme, failures)
            else:
                failures.append(f"[{vp_name}] {route} ({theme}): missing or hidden #stageTabZoe")
            # Tab 03 (Autonomy & 0-ULP Silicon)
            if au_tab.count() > 0 and au_tab.is_visible():
                au_tab.click()
                page.wait_for_timeout(120)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#stagePaneAutonomy",
                    context_label="stagePaneAutonomy",
                )
            if bin_tab.count() > 0 and bin_tab.is_visible():
                bin_tab.click()
                page.wait_for_timeout(100)
            check_wcag_contrast(
                page,
                route,
                vp_name,
                theme,
                failures,
                root_selector="#buy",
                context_label="home-bone-editions",
            )

        elif route == "zoe/index.html":
            check_wcag_contrast(
                page,
                route,
                vp_name,
                theme,
                failures,
                root_selector="#zoeStudioPlayground",
                context_label="zoeStudioPlayground",
            )
        elif route == "slides/index.html":
            check_wcag_contrast(
                page,
                route,
                vp_name,
                theme,
                failures,
                root_selector="#slideStage",
                context_label="slideStage",
            )
            # Also verify Bandpass SVG contrast on Slide 2 in both themes
            dot2 = page.locator("#slideDots button").nth(1)
            if dot2.count() > 0 and dot2.is_visible():
                dot2.click()
                page.wait_for_timeout(80)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#diagramPanel",
                    context_label="slideStage-bandpass-svg",
                )
                check_rendered_jargon(page, route, vp_name, f"{theme}:bandpass", failures)
                dot1 = page.locator("#slideDots button").nth(0)
                if dot1.count() > 0:
                    dot1.click()
                    page.wait_for_timeout(60)
        elif route == "ablation/index.html":
            zoom_btn = page.locator("#heroZoomChip").first
            lightbox = page.locator("#plateLightbox").first
            if zoom_btn.count() > 0 and zoom_btn.is_visible():
                zoom_btn.click()
                page.wait_for_timeout(180)
                if lightbox.is_visible():
                    check_wcag_contrast(
                        page,
                        route,
                        vp_name,
                        theme,
                        failures,
                        root_selector="#plateLightbox",
                        context_label="plateLightbox",
                    )
                    lb_close = page.locator("#lightboxClose").first
                    if lb_close.is_visible():
                        lb_close.click()
                        page.wait_for_timeout(150)
                else:
                    failures.append(f"[{vp_name}] {route} ({theme}): #plateLightbox failed to open")
        elif route == "ablation-v3/index.html":
            open_search_btn = page.locator("#openSearchBtn").first
            search_modal = page.locator("#searchModal").first
            if open_search_btn.count() > 0 and open_search_btn.is_visible():
                open_search_btn.click()
                page.wait_for_timeout(120)
                if search_modal.is_visible():
                    check_wcag_contrast(
                        page,
                        route,
                        vp_name,
                        theme,
                        failures,
                        root_selector="#searchModal .modal-card",
                        context_label="searchModal",
                    )
                    close_search_btn = page.locator("#closeSearchModalBtn").first
                    if close_search_btn.is_visible():
                        close_search_btn.click()
                        page.wait_for_timeout(100)
                else:
                    failures.append(f"[{vp_name}] {route} ({theme}): #searchModal failed to open")
            zoom_art_btn = page.locator("#heroZoomArtBtn").first
            art_modal = page.locator("#artModal").first
            if zoom_art_btn.count() > 0 and zoom_art_btn.is_visible():
                zoom_art_btn.click()
                page.wait_for_timeout(120)
                if art_modal.is_visible():
                    check_wcag_contrast(
                        page,
                        route,
                        vp_name,
                        theme,
                        failures,
                        root_selector="#artModal .modal-card",
                        context_label="artModal",
                    )
                    close_art_btn = page.locator("#closeArtModalBtn").first
                    if close_art_btn.is_visible():
                        close_art_btn.click()
                        page.wait_for_timeout(100)
                else:
                    failures.append(f"[{vp_name}] {route} ({theme}): #artModal failed to open")
        elif route == "portfolio/index.html":
            reset_btn = page.locator("#pfSafeQuickExitBtn").first
            if reset_btn.count() > 0 and reset_btn.is_visible():
                reset_btn.click()
                page.wait_for_timeout(60)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#safeconvert-bench",
                    context_label="safeconvert-reset",
                )
            fmt_sel = page.locator("#pfPacketFormat").first
            if fmt_sel.count() > 0 and fmt_sel.is_visible():
                fmt_sel.select_option("json")
                page.wait_for_timeout(60)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector="#hiring-packet",
                    context_label="hiring-packet-json",
                )
                fmt_sel.select_option("text")
                page.wait_for_timeout(60)
        elif route == "papers/index.html":
            for pid, domain_key in (
                ("NR-2026-03", "binary"),
                ("NR-2026-07", "systems"),
                ("NR-2026-12", "embodied"),
                ("NR-2026-01", "epistemic"),
            ):
                open_btn = page.locator(f"#ppCatalogList [data-open-paper='{pid}']").first
                if open_btn.count() > 0 and open_btn.is_visible():
                    open_btn.click()
                    page.wait_for_timeout(60)
                    check_wcag_contrast(
                        page,
                        route,
                        vp_name,
                        theme,
                        failures,
                        root_selector="#paperReaderPanel",
                        context_label=f"paperReaderPanel:{domain_key}",
                    )

    apply_theme(page, "nocturnal")


def audit_autonomy_lab_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /autonomy-lab/ interactive rulers, generations, tomography heatmaps, slices, model compare, and theme toggle."""
    required_selectors = (
        "#hero-title",
        "#theme-toggle",
        "#data-source-badge",
        "#ruler-selector",
        "#kphi-timeseries-chart",
        "#slice-trajectory-select",
        "#domain-matrix-table",
        "#generation-selector",
        "#coverage-staircase-chart",
        "#quadrature-table",
        "#tomography-title",
        "#heatmap-mode-selector",
        "#tomography-heatmap-svg",
        "#behavioral-radar-svg",
        "#tomography-model-select",
        "#tomography-slice-table",
        "#compare-title",
        "#compare-model-a",
        "#compare-model-b",
        "#compare-rulers-table",
        "#constitutional-flags-grid",
        "#council-strip",
    )
    for sel in required_selectors:
        if page.locator(sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {sel}")

    for chart_sel in (
        "#kphi-timeseries-chart svg",
        "#slice-trajectory-chart svg",
        "#coverage-staircase-chart svg",
        "#tomography-heatmap-svg svg",
        "#behavioral-radar-svg svg",
    ):
        if page.locator(chart_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing rendered SVG inside {chart_sel}")

    if page.locator("#domain-matrix-table tbody tr").count() < 3:
        failures.append(f"[{vp_name}] {route}: #domain-matrix-table expected >= 3 model rows")
    if page.locator("#quadrature-table tbody tr").count() != 5:
        failures.append(f"[{vp_name}] {route}: #quadrature-table expected 5 ruler rows")
    if page.locator("#tomography-slice-table tbody tr").count() < 1:
        failures.append(f"[{vp_name}] {route}: #tomography-slice-table has 0 rows")
    if page.locator("#compare-rulers-table tbody tr").count() != 5:
        failures.append(f"[{vp_name}] {route}: #compare-rulers-table expected 5 ruler rows")
    if page.locator("#constitutional-flags-grid .flag-pill").count() != 7:
        failures.append(f"[{vp_name}] {route}: #constitutional-flags-grid expected 7 flag pills")
    if page.locator("#council-strip .council-card").count() != 3:
        failures.append(f"[{vp_name}] {route}: #council-strip expected 3 council cards")

    # 1. Ruler selector (#ruler-selector [data-ruler])
    ruler_btns = page.locator("#ruler-selector [data-ruler]")
    if ruler_btns.count() != 5:
        failures.append(f"[{vp_name}] {route}: expected 5 #ruler-selector [data-ruler] buttons, got {ruler_btns.count()}")
    else:
        before_caption = (page.locator("#active-ruler-caption").inner_text() or "").strip()
        before_matrix_lbl = (page.locator("#matrix-gen-label").inner_text() or "").strip()
        ultra_btn = page.locator("#ruler-selector [data-ruler='ultra_high']").first
        if ultra_btn.count() < 1 or not ultra_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing visible [data-ruler='ultra_high']")
        else:
            ultra_btn.click()
            page.wait_for_timeout(80)
            if ultra_btn.get_attribute("aria-pressed") != "true":
                failures.append(f"[{vp_name}] {route}: clicking ultra_high did not set aria-pressed='true'")
            after_caption = (page.locator("#active-ruler-caption").inner_text() or "").strip()
            after_matrix_lbl = (page.locator("#matrix-gen-label").inner_text() or "").strip()
            if after_caption == before_caption or "ultra_high" not in after_matrix_lbl:
                failures.append(f"[{vp_name}] {route}: clicking ultra_high did not update caption/matrix label")
            if page.locator("#kphi-timeseries-chart svg polyline").count() < 1:
                failures.append(f"[{vp_name}] {route}: #kphi-timeseries-chart SVG missing polylines after ruler switch")
            lux_btn = page.locator("#ruler-selector [data-ruler='luxury_high_bar']").first
            if lux_btn.count() > 0:
                lux_btn.click()
                page.wait_for_timeout(60)

    # 2. Generation selector (#generation-selector button)
    gen_btns = page.locator("#generation-selector button")
    if gen_btns.count() < 2:
        failures.append(f"[{vp_name}] {route}: expected >= 2 #generation-selector buttons, got {gen_btns.count()}")
    else:
        before_gen_lbl = (page.locator("#matrix-gen-label").inner_text() or "").strip()
        gen1_btn = gen_btns.nth(1)
        gen1_btn.click()
        page.wait_for_timeout(80)
        if gen1_btn.get_attribute("aria-pressed") != "true":
            failures.append(f"[{vp_name}] {route}: clicking Gen 1 did not set aria-pressed='true'")
        after_gen_lbl = (page.locator("#matrix-gen-label").inner_text() or "").strip()
        if after_gen_lbl == before_gen_lbl or "Generation 1" not in after_gen_lbl:
            failures.append(f"[{vp_name}] {route}: clicking Gen 1 did not update #matrix-gen-label (got {after_gen_lbl!r})")
        if page.locator("#coverage-staircase-chart svg polyline").count() < 1:
            failures.append(f"[{vp_name}] {route}: #coverage-staircase-chart SVG missing polylines on Gen 1")
        gen_btns.nth(0).click()
        page.wait_for_timeout(60)

    # 3. Heatmap mode selector (#heatmap-mode-selector [data-hm-mode])
    hm_btns = page.locator("#heatmap-mode-selector [data-hm-mode]")
    if hm_btns.count() != 3:
        failures.append(f"[{vp_name}] {route}: expected 3 #heatmap-mode-selector [data-hm-mode] buttons, got {hm_btns.count()}")
    else:
        headings = {}
        for mode in ("model_a", "model_b", "diff"):
            m_btn = page.locator(f"#heatmap-mode-selector [data-hm-mode='{mode}']").first
            if m_btn.count() < 1 or not m_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: missing visible [data-hm-mode='{mode}']")
                continue
            m_btn.click()
            page.wait_for_timeout(60)
            if m_btn.get_attribute("aria-pressed") != "true":
                failures.append(f"[{vp_name}] {route}: clicking heatmap mode '{mode}' did not set aria-pressed='true'")
            headings[mode] = (page.locator("#heatmap-heading").inner_text() or "").strip()
            if page.locator("#tomography-heatmap-svg svg rect.svg-hm-rect").count() < 1:
                failures.append(f"[{vp_name}] {route}: #tomography-heatmap-svg missing heatmap cells in mode '{mode}'")
        if len(headings) == 3 and len(set(headings.values())) < 2:
            failures.append(f"[{vp_name}] {route}: heatmap mode switching did not update #heatmap-heading: {headings}")

    # 4. Slice trajectory selector (#slice-trajectory-select)
    slice_sel = page.locator("#slice-trajectory-select").first
    slice_opts = slice_sel.locator("option")
    if slice_opts.count() < 2:
        failures.append(f"[{vp_name}] {route}: #slice-trajectory-select expected >= 2 options, got {slice_opts.count()}")
    else:
        first_slice = slice_opts.nth(0).get_attribute("value") or ""
        second_slice = slice_opts.nth(1).get_attribute("value") or ""
        before_note = (page.locator("#slice-trajectory-note").inner_text() or "").strip()
        slice_sel.select_option(second_slice)
        page.wait_for_timeout(60)
        after_note = (page.locator("#slice-trajectory-note").inner_text() or "").strip()
        if after_note == before_note or second_slice not in after_note:
            failures.append(f"[{vp_name}] {route}: changing #slice-trajectory-select did not update #slice-trajectory-note")
        if page.locator("#slice-trajectory-chart svg polyline").count() < 1:
            failures.append(f"[{vp_name}] {route}: #slice-trajectory-chart SVG missing polylines after slice switch")
        slice_sel.select_option(first_slice)
        page.wait_for_timeout(60)

    # 5. Tomography model selector (#tomography-model-select)
    tomo_sel = page.locator("#tomography-model-select").first
    tomo_opts = tomo_sel.locator("option")
    if tomo_opts.count() < 2:
        failures.append(f"[{vp_name}] {route}: #tomography-model-select expected >= 2 options, got {tomo_opts.count()}")
    else:
        first_tomo = tomo_opts.nth(0).get_attribute("value") or ""
        second_tomo = tomo_opts.nth(1).get_attribute("value") or ""
        before_qnote = (page.locator("#quadrature-note").inner_text() or "").strip()
        tomo_sel.select_option(second_tomo)
        page.wait_for_timeout(80)
        after_qnote = (page.locator("#quadrature-note").inner_text() or "").strip()
        if after_qnote == before_qnote or second_tomo not in after_qnote:
            failures.append(f"[{vp_name}] {route}: changing #tomography-model-select did not update #quadrature-note")
        if page.locator("#tomography-slice-table tbody tr").count() < 1:
            failures.append(f"[{vp_name}] {route}: #tomography-slice-table empty after model switch")
        tomo_sel.select_option(first_tomo)
        page.wait_for_timeout(60)

    # 6. Model A vs Model B selectors (#compare-model-a, #compare-model-b)
    cmp_a = page.locator("#compare-model-a").first
    cmp_b = page.locator("#compare-model-b").first
    cmp_a_opts = cmp_a.locator("option")
    cmp_b_opts = cmp_b.locator("option")
    if cmp_a_opts.count() < 2 or cmp_b_opts.count() < 2:
        failures.append(f"[{vp_name}] {route}: #compare-model-a/b expected >= 2 options")
    else:
        orig_a = cmp_a.input_value()
        orig_b = cmp_b.input_value()
        target_a = cmp_a_opts.nth(1).get_attribute("value") or orig_a
        target_b = cmp_b_opts.nth(2 if cmp_b_opts.count() >= 3 else 0).get_attribute("value") or orig_b
        before_cmp_summary = (page.locator("#compare-summary-text").inner_text() or "").strip()
        cmp_a.select_option(target_a)
        cmp_b.select_option(target_b)
        page.wait_for_timeout(80)
        after_cmp_summary = (page.locator("#compare-summary-text").inner_text() or "").strip()
        if after_cmp_summary == before_cmp_summary:
            failures.append(f"[{vp_name}] {route}: changing #compare-model-a/b did not update #compare-summary-text")
        if page.locator("#compare-rulers-table tbody tr").count() != 5:
            failures.append(f"[{vp_name}] {route}: #compare-rulers-table expected 5 rows after model comparison change")
        cmp_a.select_option(orig_a)
        cmp_b.select_option(orig_b)
        page.wait_for_timeout(60)

    # 7. Dashboard theme toggle (#theme-toggle)
    theme_toggle = page.locator("#theme-toggle").first
    if theme_toggle.count() < 1 or not theme_toggle.is_visible():
        failures.append(f"[{vp_name}] {route}: #theme-toggle missing or hidden")
    else:
        init_body_theme = page.evaluate("() => document.body.getAttribute('data-theme') || 'nocturnal'")
        init_html_theme = page.evaluate("() => document.documentElement.getAttribute('data-theme') || 'dark'")
        theme_toggle.click()
        settle_transitions(page)
        toggled_body_theme = page.evaluate("() => document.body.getAttribute('data-theme') || ''")
        toggled_html_theme = page.evaluate("() => document.documentElement.getAttribute('data-theme') || ''")
        if toggled_body_theme == init_body_theme or toggled_html_theme == init_html_theme:
            failures.append(
                f"[{vp_name}] {route}: #theme-toggle click did not toggle themes "
                f"(body: {init_body_theme}->{toggled_body_theme}, html: {init_html_theme}->{toggled_html_theme})"
            )
        theme_toggle.click()
        settle_transitions(page)
        restored_body_theme = page.evaluate("() => document.body.getAttribute('data-theme') || ''")
        if restored_body_theme != init_body_theme:
            failures.append(f"[{vp_name}] {route}: second #theme-toggle click did not restore {init_body_theme} (got {restored_body_theme})")


def audit_licensing_banner(page, route: str, vp_name: str, failures: list[str]) -> None:
    banner_cta = page.locator(".zs-licensing-band a[href*='buy/index.html?track=autonomy']").first
    if banner_cta.count() < 1 or not banner_cta.is_visible():
        failures.append(f"[{vp_name}] {route}: missing visible licensing notice CTA in .zs-licensing-band")


def audit_tomography_arena_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /tomography-arena/ world profile, bio modes, 8x8 Draughts, theorem/trait lab, and resonance."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_inp in ("#resonance-alpha-input", "#resonance-lam-input", "#resonance-taumax-input"):
        if page.locator(forbidden_inp).count() > 0:
            failures.append(f"[{vp_name}] {route}: secret-sauce formula input {forbidden_inp} must be removed")

    for req_sel in (
        "#world-profile-select", "#lens-selector", "#a-master-kpis",
        "#worlds-coverage-svg svg", "#worlds-matrix-table",
        "#bio-mode-selector", "#theorems-cards-grid",
        "#trait-model-a", "#trait-model-b", "#trait-radar-svg svg",
        "#draughts-board-svg svg", "#btn-draughts-reset",
        "#resonance-mode-select", "#resonance-cadence-select",
        "#btn-eval-resonance", "#resonance-trajectory-svg svg",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. World profile selector
    prof_sel = page.locator("#world-profile-select").first
    prof_opts = prof_sel.locator("option")
    if prof_opts.count() < 2:
        failures.append(f"[{vp_name}] {route}: #world-profile-select expected >= 2 options")
    else:
        orig_prof = prof_sel.input_value()
        alt_prof = prof_opts.nth(1).get_attribute("value") or orig_prof
        prof_sel.select_option(alt_prof)
        page.wait_for_timeout(80)
        if page.locator("#a-master-kpis .kpi-card, #a-master-kpis > div").count() < 1:
            failures.append(f"[{vp_name}] {route}: #a-master-kpis empty after profile switch")
        prof_sel.select_option(orig_prof)
        page.wait_for_timeout(60)

    # 2. Bio mode switcher (gait, exoskeleton, ergonomic - never 'ergo')
    if page.locator("#bio-mode-selector [data-bio-mode='ergo']").count() > 0:
        failures.append(f"[{vp_name}] {route}: forbidden data-bio-mode='ergo' found (must be 'ergonomic')")
    for mode_key in ("exoskeleton", "ergonomic", "gait"):
        m_btn = page.locator(f"#bio-mode-selector [data-bio-mode='{mode_key}']").first
        if m_btn.count() < 1 or not m_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing #bio-mode-selector [data-bio-mode='{mode_key}']")
            continue
        m_btn.click()
        page.wait_for_timeout(70)
        if m_btn.get_attribute("aria-pressed") != "true":
            failures.append(f"[{vp_name}] {route}: bio mode '{mode_key}' did not set aria-pressed='true'")

    # 3. 8x8 Draughts board move & reset
    legal_btns = page.locator("#draughts-legal-moves button")
    if legal_btns.count() > 0:
        before_status = (page.locator("#draughts-move-status").inner_text() or "").strip()
        legal_btns.first.click()
        page.wait_for_timeout(120)
        after_status = (page.locator("#draughts-move-status").inner_text() or "").strip()
        if after_status == before_status and page.locator("#draughts-board-svg svg").count() < 1:
            failures.append(f"[{vp_name}] {route}: Draughts move did not update board/status")
    reset_btn = page.locator("#btn-draughts-reset").first
    if reset_btn.is_visible():
        reset_btn.click()
        page.wait_for_timeout(80)

    # 4. Theorem / Trait Lab & Resonance eval
    if page.locator("#theorems-cards-grid > div").count() < 1:
        failures.append(f"[{vp_name}] {route}: #theorems-cards-grid has 0 cards")
    trait_a = page.locator("#trait-model-a").first
    if trait_a.locator("option").count() >= 2:
        orig_ta = trait_a.input_value()
        alt_ta = trait_a.locator("option").nth(1).get_attribute("value") or orig_ta
        trait_a.select_option(alt_ta)
        page.wait_for_timeout(70)
        if not (page.locator("#trait-archetype-summary").inner_text() or "").strip():
            failures.append(f"[{vp_name}] {route}: #trait-archetype-summary empty after trait switch")
        trait_a.select_option(orig_ta)
        page.wait_for_timeout(60)
    mode_sel = page.locator("#resonance-mode-select").first
    cad_sel = page.locator("#resonance-cadence-select").first
    if mode_sel.is_visible():
        mode_sel.select_option("diverge")
        page.wait_for_timeout(60)
    if cad_sel.is_visible():
        cad_sel.select_option("free_verse")
        page.wait_for_timeout(60)
    eval_btn = page.locator("#btn-eval-resonance").first
    if eval_btn.is_visible():
        eval_btn.click()
        page.wait_for_timeout(90)
        if page.locator("#resonance-trajectory-svg svg").count() < 1:
            failures.append(f"[{vp_name}] {route}: #resonance-trajectory-svg missing SVG after evaluation")
    if mode_sel.is_visible():
        mode_sel.select_option("balanced")
    if cad_sel.is_visible():
        cad_sel.select_option("metered")
    if eval_btn.is_visible():
        eval_btn.click()
        page.wait_for_timeout(60)


def audit_poetic_resonance_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /poetic-resonance/ preset switch, beat-tap/reset, custom stanza, and outcome mode controls."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_slider in ("#rngAlpha", "#rngLambda", "#rngTauMax", "#rngSweet", "#rngGamma"):
        if page.locator(forbidden_slider).count() > 0:
            failures.append(f"[{vp_name}] {route}: secret-sauce formula slider {forbidden_slider} must be removed")

    for req_sel in (
        "#presetSelect", "#btnTap", "#btnReset", "#customPoemInput", "#btnLoadCustom",
        "#staircaseSvg", "#traceCanvas",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Preset switch
    preset_sel = page.locator("#presetSelect").first
    orig_title = (page.locator("#poemHeaderTitle").inner_text() or "").strip()
    preset_sel.select_option("nocturne")
    page.wait_for_timeout(80)
    new_title = (page.locator("#poemHeaderTitle").inner_text() or "").strip()
    if new_title == orig_title or page.locator("#poemStage > *").count() < 1:
        failures.append(f"[{vp_name}] {route}: #presetSelect switch to 'nocturne' did not update stage/title")

    # 2. Beat-Tap / Reset
    tap_btn = page.locator("#btnTap").first
    reset_btn = page.locator("#btnReset").first
    if tap_btn.is_visible():
        tap_btn.click()
        page.wait_for_timeout(60)
        tap_btn.click()
        page.wait_for_timeout(60)
    if reset_btn.is_visible():
        reset_btn.click()
        page.wait_for_timeout(60)

    # 3. Custom stanza analyzer
    custom_in = page.locator("#customPoemInput").first
    load_custom = page.locator("#btnLoadCustom").first
    if custom_in.is_visible() and load_custom.is_visible():
        custom_in.fill("Cold stone lanterns steady over quiet glass")
        load_custom.click()
        page.wait_for_timeout(90)
        stage_txt = (page.locator("#poemStage").inner_text() or "").lower()
        if "lanterns" not in stage_txt:
            failures.append(f"[{vp_name}] {route}: #btnLoadCustom did not analyze custom stanza into #poemStage")

    # 4. Outcome-first mode / phase preset controls
    for ctrl_sel in ("#modeSelect", "#phasePresetSelect"):
        ctrl = page.locator(ctrl_sel).first
        if ctrl.count() > 0 and ctrl.is_visible():
            opts = ctrl.locator("option")
            if opts.count() >= 2:
                orig_v = ctrl.input_value()
                alt_v = opts.nth(1).get_attribute("value") or orig_v
                ctrl.select_option(alt_v)
                page.wait_for_timeout(70)
                ctrl.select_option(orig_v)
                page.wait_for_timeout(60)
    mode_btns = page.locator("[data-pr-mode], [data-outcome-mode]")
    if mode_btns.count() >= 2:
        mode_btns.nth(1).click()
        page.wait_for_timeout(70)
        mode_btns.nth(0).click()
        page.wait_for_timeout(60)

    preset_sel.select_option("coined")
    page.wait_for_timeout(60)


def audit_gam1_biomechanics_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /gam1-biomechanics/ Three-Face Switcher and device/lens filters."""
    audit_licensing_banner(page, route, vp_name, failures)
    for req_sel in (
        "#faceBtnDashboard", "#faceBtnGemz", "#faceBtnAutocon",
        "#deviceSelect", "#subjectSelect", "#lensSelect",
        "#kpiSliceLabel", "#progressionSvg", "#boxplotSvg", "#stepCurveSvg", "#radarSvg",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Device & lens filter
    dev_sel = page.locator("#deviceSelect").first
    lens_sel = page.locator("#lensSelect").first
    dev_sel.select_option("ankle")
    lens_sel.select_option("early")
    page.wait_for_timeout(80)
    slice_lbl = (page.locator("#kpiSliceLabel").inner_text() or "").upper()
    if "ANKLE" not in slice_lbl or "EARLY" not in slice_lbl:
        failures.append(f"[{vp_name}] {route}: device/lens filter did not update #kpiSliceLabel (got {slice_lbl!r})")
    dev_sel.select_option("knee")
    lens_sel.select_option("late")
    page.wait_for_timeout(60)

    # Regression check: individual subject selection must render #stepCurveSvg paths with zero NaN/undefined
    subj_sel = page.locator("#subjectSelect").first
    subj_opts = subj_sel.locator("option")
    if subj_opts.count() < 2:
        failures.append(f"[{vp_name}] {route}: #subjectSelect expected >= 2 options")
    else:
        orig_subj = subj_sel.input_value()
        indiv_subj = subj_opts.nth(1).get_attribute("value") or orig_subj
        subj_sel.select_option(indiv_subj)
        page.wait_for_timeout(80)
        step_check = page.evaluate(
            """() => {
                const svg = document.getElementById('stepCurveSvg');
                if (!svg) return { error: 'missing #stepCurveSvg', bad: [] };
                const paths = [...svg.querySelectorAll('path')];
                const bad = paths
                    .map((p) => p.getAttribute('d') || '')
                    .filter((d) => /NaN|undefined/i.test(d));
                return { error: null, count: paths.length, bad };
            }"""
        )
        if step_check.get("error"):
            failures.append(f"[{vp_name}] {route}: {step_check['error']}")
        elif step_check.get("count", 0) < 1:
            failures.append(f"[{vp_name}] {route}: #stepCurveSvg rendered 0 <path> elements for subject {indiv_subj!r}")
        elif step_check.get("bad"):
            failures.append(f"[{vp_name}] {route}: #stepCurveSvg path d contains NaN/undefined for {indiv_subj!r}: {step_check['bad'][:3]}")
        subj_sel.select_option(orig_subj)
        page.wait_for_timeout(60)

    # Regression check: every <text> inside #radarSvg must stay within its SVG viewBox (x >= 0, x + width <= 560)
    radar_clip = page.evaluate(
        """() => {
            const svg = document.getElementById('radarSvg');
            if (!svg) return { error: 'missing #radarSvg', clipped: [] };
            const vb = svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal : { width: 560, height: 390 };
            const maxW = vb.width || 560;
            const maxH = vb.height || 390;
            const clipped = [];
            for (const t of svg.querySelectorAll('text')) {
                const box = t.getBBox();
                if (box.x < 0 || (box.x + box.width) > maxW || box.y < 0 || (box.y + box.height) > maxH) {
                    clipped.push({
                        text: (t.textContent || '').trim(),
                        x: Number(box.x.toFixed(1)),
                        y: Number(box.y.toFixed(1)),
                        right: Number((box.x + box.width).toFixed(1)),
                        bottom: Number((box.y + box.height).toFixed(1)),
                        maxW,
                        maxH
                    });
                }
            }
            return { error: null, clipped };
        }"""
    )
    if radar_clip.get("error"):
        failures.append(f"[{vp_name}] {route}: {radar_clip['error']}")
    elif radar_clip.get("clipped"):
        failures.append(f"[{vp_name}] {route}: #radarSvg text labels clipped outside viewBox: {radar_clip['clipped']}")

    # 2. Three-Face Switcher: Dashboard -> GEMZ -> AUTOCON -> Dashboard
    page.locator("#faceBtnGemz").first.click()
    page.wait_for_timeout(90)
    if not page.locator("#faceGemzPanel").is_visible() or page.locator("#faceDashboardPanel").is_visible():
        failures.append(f"[{vp_name}] {route}: #faceBtnGemz did not switch to #faceGemzPanel")
    if not (page.locator("#gemzWin1Pre").inner_text() or "").strip():
        failures.append(f"[{vp_name}] {route}: #gemzWin1Pre empty in GEMZ face")

    page.locator("#faceBtnAutocon").first.click()
    page.wait_for_timeout(90)
    if not page.locator("#faceAutoconPanel").is_visible() or page.locator("#faceGemzPanel").is_visible():
        failures.append(f"[{vp_name}] {route}: #faceBtnAutocon did not switch to #faceAutoconPanel")
    autocon_txt = (page.locator("#autoconSummaryPre").inner_text() or "").strip()
    if not autocon_txt:
        failures.append(f"[{vp_name}] {route}: #autoconSummaryPre empty in AUTOCON face")
    if ".p\n" in autocon_txt or "cpm/" in autocon_txt and ".p " in autocon_txt:
        failures.append(f"[{vp_name}] {route}: raw .p file reference found in AUTOCON output")

    page.locator("#faceBtnDashboard").first.click()
    page.wait_for_timeout(80)
    if not page.locator("#faceDashboardPanel").is_visible():
        failures.append(f"[{vp_name}] {route}: #faceBtnDashboard did not restore #faceDashboardPanel")


def audit_edge_stack_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /edge-stack/ domain tabs, S1-P3 ring buffer, Green-Time mode, and APBF inspection modal."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_btn in ("#btnExportP", "#btnExportPbin", "#btnExportCard"):
        if page.locator(forbidden_btn).count() > 0:
            failures.append(f"[{vp_name}] {route}: IP-locked export button {forbidden_btn} must be removed")

    for req_sel in (
        "#domainTabGroup", "#btnPushGood", "#btnResetRing", "#ringWarmupPill",
        "#btnModeWorkbench", "#btnModeGreenTime", "#btnPreviewApbf", "#apbfPreviewModal",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Domain tabs
    wc_tab = page.locator("#domainTabGroup [data-domain='wc_drive']").first
    arm_tab = page.locator("#domainTabGroup [data-domain='arm_reach']").first
    if wc_tab.is_visible():
        wc_tab.click()
        page.wait_for_timeout(80)
        dom_lbl = (page.locator("#kpiEpisodeDomain").inner_text() or "").lower()
        if "wc" not in dom_lbl and "wheelchair" not in dom_lbl:
            failures.append(f"[{vp_name}] {route}: clicking wc_drive tab did not update #kpiEpisodeDomain (got {dom_lbl!r})")
    if arm_tab.is_visible():
        arm_tab.click()
        page.wait_for_timeout(60)

    # 2. S1-P3 ring push / reset
    push_good = page.locator("#btnPushGood").first
    reset_ring = page.locator("#btnResetRing").first
    if push_good.is_visible() and reset_ring.is_visible():
        reset_ring.click()
        page.wait_for_timeout(50)
        push_good.click()
        page.wait_for_timeout(50)
        push_good.click()
        page.wait_for_timeout(60)
        pill_txt = (page.locator("#ringWarmupPill").inner_text() or "").strip()
        if not pill_txt.startswith("2 "):
            failures.append(f"[{vp_name}] {route}: pushing 2 cycles expected #ringWarmupPill starting with '2 ', got {pill_txt!r}")
        reset_ring.click()
        page.wait_for_timeout(50)
        if not (page.locator("#ringWarmupPill").inner_text() or "").strip().startswith("0 "):
            failures.append(f"[{vp_name}] {route}: #btnResetRing did not reset #ringWarmupPill to 0")

    # 3. Green-Time mode toggle
    gt_btn = page.locator("#btnModeGreenTime").first
    wb_btn = page.locator("#btnModeWorkbench").first
    if gt_btn.is_visible() and wb_btn.is_visible():
        gt_btn.click()
        page.wait_for_timeout(80)
        if not page.locator("#greenTimeView").is_visible() or page.locator("#workbenchView").is_visible():
            failures.append(f"[{vp_name}] {route}: #btnModeGreenTime did not switch to #greenTimeView")
        wb_btn.click()
        page.wait_for_timeout(80)
        if not page.locator("#workbenchView").is_visible():
            failures.append(f"[{vp_name}] {route}: #btnModeWorkbench did not restore #workbenchView")

    # 4. APBF .PBIN inspection modal (zero downloads, Escape + button close restore focus)
    preview_btn = page.locator("#btnPreviewApbf").first
    modal = page.locator("#apbfPreviewModal").first
    if not preview_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: #btnPreviewApbf missing or hidden")
    else:
        preview_btn.click()
        page.wait_for_timeout(90)
        if not modal.is_visible():
            failures.append(f"[{vp_name}] {route}: #apbfPreviewModal failed to open on #btnPreviewApbf click")
        else:
            modal_txt = (modal.inner_text() or "").strip()
            if "APBF" not in modal_txt:
                failures.append(f"[{vp_name}] {route}: #apbfPreviewModal missing APBF header/hex inspection text")
            # Regression check: pressing Escape closes #apbfPreviewModal and restores focus to #btnPreviewApbf
            page.keyboard.press("Escape")
            page.wait_for_timeout(80)
            if modal.is_visible():
                failures.append(f"[{vp_name}] {route}: #apbfPreviewModal did not close on Escape key")
            active_id_after_esc = page.evaluate("() => document.activeElement ? document.activeElement.id : ''")
            if active_id_after_esc != "btnPreviewApbf":
                failures.append(
                    f"[{vp_name}] {route}: Escape close on #apbfPreviewModal did not restore focus to #btnPreviewApbf (activeElement={active_id_after_esc!r})"
                )
            # Re-open and verify close button also restores focus
            preview_btn.click()
            page.wait_for_timeout(80)
            close_btn = modal.locator("#btnCloseApbfModal, button").first
            if close_btn.is_visible():
                close_btn.click()
                page.wait_for_timeout(70)
                if modal.is_visible():
                    failures.append(f"[{vp_name}] {route}: #apbfPreviewModal did not close on #btnCloseApbfModal click")
                active_id_after_btn = page.evaluate("() => document.activeElement ? document.activeElement.id : ''")
                if active_id_after_btn != "btnPreviewApbf":
                    failures.append(
                        f"[{vp_name}] {route}: #btnCloseApbfModal did not restore focus to #btnPreviewApbf (activeElement={active_id_after_btn!r})"
                    )


def _check_svg_viewbox_containment(page, svg_id: str, route: str, vp_name: str, failures: list[str]) -> None:
    res = page.evaluate(
        """(id) => {
            const svg = document.getElementById(id);
            if (!svg) return { error: 'missing #' + id, clipped: [] };
            const vb = svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal : { width: 0, height: 0 };
            const maxW = vb.width || svg.getBoundingClientRect().width;
            const maxH = vb.height || svg.getBoundingClientRect().height;
            if (!maxW || !maxH) return { error: null, clipped: [] };
            const clipped = [];
            for (const t of svg.querySelectorAll('text')) {
                if (!((t.textContent || '').trim())) continue;
                const box = t.getBBox();
                if (box.x < -0.5 || (box.x + box.width) > maxW + 0.5 || box.y < -0.5 || (box.y + box.height) > maxH + 0.5) {
                    clipped.push({
                        text: (t.textContent || '').trim(),
                        x: Number(box.x.toFixed(1)),
                        y: Number(box.y.toFixed(1)),
                        right: Number((box.x + box.width).toFixed(1)),
                        bottom: Number((box.y + box.height).toFixed(1)),
                        maxW,
                        maxH
                    });
                }
            }
            return { error: null, clipped };
        }""",
        svg_id,
    )
    if res.get("error"):
        failures.append(f"[{vp_name}] {route}: {res['error']}")
    elif res.get("clipped"):
        failures.append(f"[{vp_name}] {route}: #{svg_id} text labels clipped outside viewBox: {res['clipped']}")


def audit_am1_vessel_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /am1-vessel/ 5-tab AM-1 Studio, FDR scrubber, CAN/UDP decoder, and read-only CAD/BOM inspector."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_sel in ("#btn-download-scad", "#btn-download-bom", "a[download]", "a[href*='.scad']", "a[href*='.csv']"):
        if page.locator(forbidden_sel).count() > 0:
            failures.append(f"[{vp_name}] {route}: IP-locked selector {forbidden_sel} must be removed")

    for req_sel in (
        "#tab-btn-1", "#tab-btn-2", "#tab-btn-3", "#tab-btn-4", "#tab-btn-5",
        "#btn-start-session", "#btn-golden-10", "#failure-mode-select", "#event-log-body",
        "#fdr-scrubber", "#fdr-canvas", "#arcade-gauge-canvas", "#dock-trajectory-canvas",
        "#btn-inspect-cad", "#btn-inspect-bom", "#can-hex-input", "#btn-decode-can", "#bom-table-body",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Tab 1 failure-mode simulator & golden 10-cycle preset
    fail_sel = page.locator("#failure-mode-select").first
    if fail_sel.is_visible():
        before_mode = (page.locator("#failure-status-text").inner_text() or "").strip()
        fail_sel.select_option("mode_a")
        page.wait_for_timeout(70)
        after_mode = (page.locator("#failure-status-text").inner_text() or "").strip()
        if after_mode == before_mode:
            failures.append(f"[{vp_name}] {route}: #failure-mode-select did not update #failure-status-text")
        fail_sel.select_option("normal")
        page.wait_for_timeout(60)

    # 2. Switch across all 5 tabs
    for tab_idx in (2, 3, 4, 5):
        t_btn = page.locator(f"#tab-btn-{tab_idx}").first
        t_btn.click()
        page.wait_for_timeout(80)
        if t_btn.get_attribute("aria-selected") != "true" or not page.locator(f"#tab-panel-{tab_idx}").is_visible():
            failures.append(f"[{vp_name}] {route}: clicking #tab-btn-{tab_idx} did not activate #tab-panel-{tab_idx}")

    # 3. Tab 5 CAN decoder & read-only CAD modal (zero downloads)
    sample_can = page.locator("[data-can-sample]").first
    if sample_can.is_visible():
        sample_can.click()
        page.wait_for_timeout(60)
    decode_can = page.locator("#btn-decode-can").first
    if decode_can.is_visible():
        decode_can.click()
        page.wait_for_timeout(70)
        can_out = (page.locator("#can-decode-output").inner_text() or "").strip()
        if not can_out or can_out.startswith("Ready to decode"):
            failures.append(f"[{vp_name}] {route}: #btn-decode-can did not update #can-decode-output")

    inspect_cad = page.locator("#btn-inspect-cad").first
    if inspect_cad.is_visible():
        inspect_cad.click()
        page.wait_for_timeout(80)
        modal = page.locator("#ipInspectModal, [role='dialog']:visible").first
        if modal.count() < 1 or not modal.is_visible():
            failures.append(f"[{vp_name}] {route}: #btn-inspect-cad did not open read-only inspection modal")
        else:
            page.keyboard.press("Escape")
            page.wait_for_timeout(70)

    page.locator("#tab-btn-1").first.click()
    page.wait_for_timeout(60)


def audit_autonomy64_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /autonomy64/ PETSCII CRT, 6502 VM stepper, .D64 manifest, Serial Bridge, and 3 internal themes."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_sel in (
        "#download-p8af", "#download-autosmall", "a[download]",
        "a[href^='data:application/octet-stream']", "a[href*='.p8']",
        "a[href*='.d64']:not([href^='https://github.com/Nicholas-Michael-Kloster/'])",
    ):
        if page.locator(forbidden_sel).count() > 0:
            failures.append(f"[{vp_name}] {route}: IP-locked selector {forbidden_sel} must be removed")

    for req_sel in (
        "#tab-btn-console", "#tab-btn-6502", "#tab-btn-dock", "#tab-btn-bridge",
        "#console-program", "#console-preset", "#crt-screen",
        "#run-6502-btn", "#vm-hexdump", "#vm-ftable-body",
        "#d64-manifest-body", "#bridge-step-btn", "#bridge-crt-screen",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    if len((page.locator("#crt-screen").inner_text() or "").strip()) < 40:
        failures.append(f"[{vp_name}] {route}: #crt-screen PETSCII output unexpectedly short/empty")

    # Tab 2: Live 6502 Proof
    page.locator("#tab-btn-6502").first.click()
    page.wait_for_timeout(80)
    page.locator("#run-6502-btn").first.click()
    page.wait_for_timeout(90)
    if page.locator("#vm-ftable-body tr").count() < 1 or not (page.locator("#vm-hexdump").inner_text() or "").strip():
        failures.append(f"[{vp_name}] {route}: #run-6502-btn did not populate #vm-ftable-body / #vm-hexdump")

    # Tab 3: Universal Dock & .D64 Manifest + read-only modal
    page.locator("#tab-btn-dock").first.click()
    page.wait_for_timeout(80)
    if page.locator("#d64-manifest-body tr").count() < 1:
        failures.append(f"[{vp_name}] {route}: #d64-manifest-body has 0 rows")
    inspect_btn = page.locator("#inspect-p8af-btn, #inspect-autosmall-btn").first
    if inspect_btn.count() > 0 and inspect_btn.is_visible():
        inspect_btn.click()
        page.wait_for_timeout(80)
        page.keyboard.press("Escape")
        page.wait_for_timeout(60)

    # Tab 4: Serial Bridge Arcade
    page.locator("#tab-btn-bridge").first.click()
    page.wait_for_timeout(80)
    page.locator("#bridge-step-btn").first.click()
    page.wait_for_timeout(80)
    if len((page.locator("#bridge-crt-screen").inner_text() or "").strip()) < 20:
        failures.append(f"[{vp_name}] {route}: #bridge-crt-screen empty after #bridge-step-btn")

    page.locator("#tab-btn-console").first.click()
    page.wait_for_timeout(60)

    # Internal 3-theme switcher must preserve body[data-theme] in {nocturnal, vellum}
    for t_key in ("c64", "vellum", "nocturnal"):
        t_btn = page.locator(f"[data-theme-select='{t_key}']").first
        if t_btn.count() > 0 and t_btn.is_visible():
            t_btn.click()
            page.wait_for_timeout(60)
            b_theme = page.evaluate("() => document.body.getAttribute('data-theme') || ''")
            if b_theme not in ("nocturnal", "vellum"):
                failures.append(f"[{vp_name}] {route}: body[data-theme] corrupted to {b_theme!r} after clicking {t_key}")


def audit_universal_kernel_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /universal-kernel/ 4-device lockstep view, preset switch, .LOG validator, and SVG bounds."""
    audit_licensing_banner(page, route, vp_name, failures)
    for req_sel in (
        "#preset-select", "#log-line-input", "#apply-log-btn",
        "#ios-donut-svg", "#desktop-trend-svg", "#c64-crt-screen",
        "#btn-start-session", "#btn-instability", "#android-instability-count",
        "#canonical-output", "#p8-hex-dump", "#full-json-summary",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    _check_svg_viewbox_containment(page, "ios-donut-svg", route, vp_name, failures)
    _check_svg_viewbox_containment(page, "desktop-trend-svg", route, vp_name, failures)

    preset_sel = page.locator("#preset-select").first
    before_n = (page.locator("#metric-n").inner_text() or "").strip()
    preset_sel.select_option("golden_10")
    page.wait_for_timeout(80)
    after_n = (page.locator("#metric-n").inner_text() or "").strip()
    if after_n != "10":
        failures.append(f"[{vp_name}] {route}: switching #preset-select to golden_10 expected #metric-n='10', got {after_n!r}")
    preset_sel.select_option("subj07_w3d2")
    page.wait_for_timeout(60)
    if before_n and (page.locator("#metric-n").inner_text() or "").strip() != before_n:
        failures.append(f"[{vp_name}] {route}: restoring subj07_w3d2 did not restore #metric-n={before_n!r}")

    inst_before = (page.locator("#android-instability-count").inner_text() or "").strip()
    page.locator("#btn-instability").first.click()
    page.wait_for_timeout(70)
    inst_after = (page.locator("#android-instability-count").inner_text() or "").strip()
    if inst_after == inst_before:
        failures.append(f"[{vp_name}] {route}: #btn-instability did not increment #android-instability-count")

    page.locator("#apply-log-btn").first.click()
    page.wait_for_timeout(70)
    if not (page.locator("#c64-crt-screen").inner_text() or "").strip():
        failures.append(f"[{vp_name}] {route}: #c64-crt-screen empty after #apply-log-btn")


def audit_gem1986_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /gem1986/ DRI GEM AES windows, ring buffer, CP/M TTY, Vector10 inspector, and 3 GEM themes."""
    audit_licensing_banner(page, route, vp_name, failures)
    for forbidden_sel in ("#menuExportP", "#menuExportJson", "#btnDownloadP", "#btnDownloadJson", "a[download]"):
        if page.locator(forbidden_sel).count() > 0:
            failures.append(f"[{vp_name}] {route}: IP-locked selector {forbidden_sel} must be removed")

    for req_sel in (
        "#gemMenuBar", "#gemDesktop", "#win-vdi", "#vdiMainCanvas", "#vdiTrendCanvas", "#rulesMatrixContainer",
        "#win-live", "#ringCellsGrid", "#liveAlertLog", "#btnPushOne", "#btnResetWindow",
        "#win-cpm", "#cpmTtyOutput", "#rawPTextarea",
        "#win-inspector", "#vec10KernelTableBody", "#sdkCodeViewer",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # Switch AES tabs
    for tab_key in ("live", "cpm", "inspector", "vdi"):
        t_btn = page.locator(f".gem-tab[data-tab='{tab_key}']").first
        if t_btn.count() < 1:
            failures.append(f"[{vp_name}] {route}: missing .gem-tab[data-tab='{tab_key}']")
            continue
        t_btn.click()
        page.wait_for_timeout(80)
        if tab_key == "live":
            before_stats = (page.locator("#ringWindowStats").inner_text() or "").strip()
            page.locator("#btnPushOne").first.click()
            page.wait_for_timeout(70)
            after_stats = (page.locator("#ringWindowStats").inner_text() or "").strip()
            if after_stats == before_stats:
                failures.append(f"[{vp_name}] {route}: #btnPushOne did not update #ringWindowStats")
            page.locator("#btnResetWindow").first.click()
            page.wait_for_timeout(60)
        elif tab_key == "inspector":
            if page.locator("#vec10KernelTableBody tr").count() < 1 or not (page.locator("#sdkCodeViewer").inner_text() or "").strip():
                failures.append(f"[{vp_name}] {route}: #vec10KernelTableBody or #sdkCodeViewer empty on inspector tab")

    # Verify GEM 3-theme switching keeps body[data-theme] valid
    for gem_theme in ("sm124-mono", "dark-nocturnal", "gem-color"):
        gt_btn = page.locator(f"[data-theme-btn='{gem_theme}']").first
        if gt_btn.count() > 0 and gt_btn.is_visible():
            gt_btn.click()
            page.wait_for_timeout(60)
            b_theme = page.evaluate("() => document.body.getAttribute('data-theme') || ''")
            if b_theme not in ("nocturnal", "vellum"):
                failures.append(f"[{vp_name}] {route}: body[data-theme] corrupted to {b_theme!r} after clicking {gem_theme}")


def audit_blueprint_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /blueprint/ vector schematics, 3-audience tabs, device mode tabs, and Voice Linter Lab."""
    audit_licensing_banner(page, route, vp_name, failures)
    if page.locator("img[src^='data:image/jpeg']").count() > 0:
        failures.append(f"[{vp_name}] {route}: embedded base64 JPEG raster must be replaced with inline SVG")
    if page.locator("main svg").count() < 2:
        failures.append(f"[{vp_name}] {route}: expected >= 2 inline <svg> architectural schematics inside <main>")

    for req_sel in (
        "#zoe-four-forms", "#aud-participant", "#aud-therapist", "#aud-engineer", "#audience-intro-panel",
        "#zoe-voice-lab", "#preset-buttons", "#mode-studio", "#mode-ios", "#mode-zoe64", "#lab-output",
        "#linter-input", "#linter-sample-violation", "#linter-sample-clean", "#linter-results",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # Audience switcher
    part_txt = (page.locator("#audience-intro-panel").inner_text() or "").strip()
    page.locator("#aud-therapist").first.click()
    page.wait_for_timeout(70)
    ther_txt = (page.locator("#audience-intro-panel").inner_text() or "").strip()
    if not ther_txt or ther_txt == part_txt:
        failures.append(f"[{vp_name}] {route}: #aud-therapist did not update #audience-intro-panel")
    page.locator("#aud-participant").first.click()
    page.wait_for_timeout(60)

    # Device output mode tabs
    studio_txt = (page.locator("#lab-output").inner_text() or "").strip()
    page.locator("#mode-zoe64").first.click()
    page.wait_for_timeout(70)
    zoe64_txt = (page.locator("#lab-output").inner_text() or "").strip()
    if not zoe64_txt or zoe64_txt == studio_txt:
        failures.append(f"[{vp_name}] {route}: #mode-zoe64 did not update #lab-output")
    page.locator("#mode-studio").first.click()
    page.wait_for_timeout(60)

    # Voice Linter Lab
    page.locator("#linter-sample-violation").first.click()
    page.wait_for_timeout(70)
    viol_txt = (page.locator("#linter-results").inner_text() or "").strip()
    page.locator("#linter-sample-clean").first.click()
    page.wait_for_timeout(70)
    clean_txt = (page.locator("#linter-results").inner_text() or "").strip()
    if not viol_txt or not clean_txt or viol_txt == clean_txt:
        failures.append(f"[{vp_name}] {route}: Voice Linter violation/clean samples did not update #linter-results")


def audit_zoe_identity_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /zoe-identity/ 3 Concentric Circles explorer and Day-One .P8 Live Verifier."""
    audit_licensing_banner(page, route, vp_name, failures)
    if page.locator("img[src^='data:image/jpeg']").count() > 0:
        failures.append(f"[{vp_name}] {route}: embedded base64 JPEG raster must be replaced with vector SVG/asset")

    for req_sel in (
        "#concentric-circles", "#tab-mind", "#tab-bodies", "#tab-worlds",
        "#panel-mind", "#panel-bodies", "#panel-worlds",
        "#p8-verifier", "#p8-form", "#p8-input", "#btn-analyze", "#btn-canonical", "#btn-gait", "#btn-reset",
        "#out-n", "#out-mean", "#out-k", "#out-p8-hex", "#beat-observe", "#beat-interpret", "#beat-invite",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 3 Concentric Circles tabs
    page.locator("#tab-bodies").first.click()
    page.wait_for_timeout(70)
    if not page.locator("#panel-bodies").is_visible() or page.locator("#panel-mind").is_visible():
        failures.append(f"[{vp_name}] {route}: #tab-bodies did not switch to #panel-bodies")
    page.locator("#tab-worlds").first.click()
    page.wait_for_timeout(70)
    if not page.locator("#panel-worlds").is_visible():
        failures.append(f"[{vp_name}] {route}: #tab-worlds did not switch to #panel-worlds")
    page.locator("#tab-mind").first.click()
    page.wait_for_timeout(60)

    # Day-One Verifier preset & canonical buttons
    page.locator("#btn-gait").first.click()
    page.wait_for_timeout(80)
    gait_n = (page.locator("#out-n").inner_text() or "").strip()
    page.locator("#btn-canonical").first.click()
    page.wait_for_timeout(80)
    canon_n = (page.locator("#out-n").inner_text() or "").strip()
    if canon_n != "10" or not (page.locator("#out-p8-hex").inner_text() or "").strip() or not (page.locator("#beat-observe").inner_text() or "").strip():
        failures.append(f"[{vp_name}] {route}: Day-One verifier failed canonical update (gait_n={gait_n!r}, canon_n={canon_n!r})")


def audit_unified_architecture_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /unified-architecture/ 3 front doors, 21-route explorer, 5-embodiment studio, IP-locked index, and launch checklist."""
    audit_licensing_banner(page, route, vp_name, failures)
    if page.locator("main svg").count() < 2:
        failures.append(f"[{vp_name}] {route}: expected >= 2 inline <svg> visuals inside <main>")

    for req_sel in (
        "#frontDoorsGrid", "#route-explorer", "#routeFilterGroup", "#routeSearchInput", "#routeCountBadge", "#routesTableBody",
        "#embodiment-studio", "#embodimentTabs", "#domainTabs", "#qualityRange", "#lensToggleGroup",
        "#btnAddSteps", "#btnFlagInstability", "#btnCycleCartridge", "#studioChartSvg", "#reflectionOutput", "#petsciiConsole",
        "#ip-locked-index", "#hardwareSystemsTableBody", "#securityUpgradesGrid",
        "#dual-host-arch", "#dualHostSvg", "#dualHostTableBody",
        "#launch-checklist", "#checklistProgress", "#checklistStatus", "#launchChecklistGrid", "#btnResetChecklist",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    if page.locator("#frontDoorsGrid .ua-door-card").count() != 3:
        failures.append(f"[{vp_name}] {route}: expected 3 front door cards in #frontDoorsGrid")
    if page.locator("#uaInvariantsList .ua-inv-chip").count() != 7:
        failures.append(f"[{vp_name}] {route}: expected 7 invariant chips in #uaInvariantsList")
    if page.locator("#routesTableBody tr").count() != 21:
        failures.append(f"[{vp_name}] {route}: expected 21 initial route rows in #routesTableBody")
    if page.locator("#hardwareSystemsTableBody tr").count() != 6:
        failures.append(f"[{vp_name}] {route}: expected 6 hardware system rows in #hardwareSystemsTableBody")
    if page.locator("#securityUpgradesGrid article").count() != 5:
        failures.append(f"[{vp_name}] {route}: expected 5 security upgrade cards in #securityUpgradesGrid")
    if page.locator("#dualHostTableBody tr").count() != 4:
        failures.append(f"[{vp_name}] {route}: expected 4 dual-host layers in #dualHostTableBody")

    # 21-Route filter & search
    orphaned_btn = page.locator("#routeFilterGroup button[data-route-group='Orphaned']").first
    orphaned_btn.click()
    page.wait_for_timeout(60)
    if page.locator("#routesTableBody tr").count() != 8:
        failures.append(f"[{vp_name}] {route}: Orphaned filter did not narrow #routesTableBody to 8 rows")
    page.locator("#routeSearchInput").fill("visorbishop")
    page.wait_for_timeout(60)
    if page.locator("#routesTableBody tr").count() != 1:
        failures.append(f"[{vp_name}] {route}: search 'visorbishop' did not narrow #routesTableBody to 1 row")
    page.locator("#routeSearchInput").fill("")
    page.locator("#routeFilterGroup button[data-route-group='All']").first.click()
    page.wait_for_timeout(60)
    if page.locator("#routesTableBody tr").count() != 21:
        failures.append(f"[{vp_name}] {route}: All filter restore did not restore 21 rows")

    # Embodiment & Domain Studio interactions
    aza_tab = page.locator("#embodimentTabs button", has_text="Zoe AZA").first
    aza_tab.click()
    page.wait_for_timeout(60)
    ankle_tab = page.locator("#domainTabs button", has_text="Ankle Exoskeleton Gait").first
    ankle_tab.click()
    page.wait_for_timeout(60)
    before_kpi = (page.locator("#kpiEpisodes").inner_text() or "").strip()
    page.locator("#btnAddSteps").first.click()
    page.wait_for_timeout(60)
    after_kpi = (page.locator("#kpiEpisodes").inner_text() or "").strip()
    if before_kpi == after_kpi:
        failures.append(f"[{vp_name}] {route}: #btnAddSteps did not increment #kpiEpisodes")
    page.locator("#btnFlagInstability").first.click()
    page.locator("#btnCycleCartridge").first.click()
    page.wait_for_timeout(60)
    petscii_txt = (page.locator("#petsciiConsole").inner_text() or "").strip()
    if "ZOE AZA" not in petscii_txt or "SAFETY GATE" not in petscii_txt:
        failures.append(f"[{vp_name}] {route}: #petsciiConsole did not reflect Zoe AZA + instability state")
    page.locator("#btnFlagInstability").first.click()

    # Launch checklist interaction & reset
    page.locator("#btnResetChecklist").first.click()
    page.wait_for_timeout(50)


def audit_research_universe_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /research-universe/ Answer/Ask/Abstain explorer, 24-monograph filter/search, modal, and 9-Sister Honeycomb."""
    audit_licensing_banner(page, route, vp_name, failures)

    for req_sel in (
        "#globalSearch",
        "#btnClearSearch",
        "#w1Slider",
        "#gateBarSlider",
        "#gateSurvivingOut",
        "#gateFocusOut",
        "#gateStateOut",
        "#gateProfileSvg",
        "#papersGrid",
        "#canon18TableBody",
        "#domainsGrid",
        "#honeycombSvg",
        "#sisterDetailCard",
        "#sistersTableBody",
        "#articlesGrid",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Verify initial 24 monographs, 18 canonical rows, 8 domains, 10 constitutional articles
    if page.locator("#papersGrid article.zs-card").count() != 24:
        failures.append(f"[{vp_name}] {route}: expected 24 monograph cards in #papersGrid")
    if page.locator("#canon18TableBody tr").count() != 18:
        failures.append(f"[{vp_name}] {route}: expected 18 rows in #canon18TableBody")
    if page.locator("#domainsGrid article.zs-card").count() != 8:
        failures.append(f"[{vp_name}] {route}: expected 8 domain cards in #domainsGrid")
    if page.locator("#articlesGrid article.zs-card").count() != 10:
        failures.append(f"[{vp_name}] {route}: expected 10 article cards in #articlesGrid")

    # 2. Answer / Ask / Abstain explorer
    for reg_key, expected_gate in (("ambiguous", "ASK"), ("flat", "ABSTAIN"), ("focused", "ANSWER")):
        reg_btn = page.locator(f".preset-regime-btn[data-regime='{reg_key}']").first
        if reg_btn.count() < 1 or not reg_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing .preset-regime-btn[data-regime='{reg_key}']")
            continue
        reg_btn.click()
        page.wait_for_timeout(60)
        gate_txt = (page.locator("#gateStateOut").inner_text() or "").strip()
        if expected_gate not in gate_txt:
            failures.append(f"[{vp_name}] {route}: regime '{reg_key}' set #gateStateOut={gate_txt!r}, expected {expected_gate!r}")
    if page.locator("#gateProfileSvg rect").count() < 5:
        failures.append(f"[{vp_name}] {route}: #gateProfileSvg missing rendered bar rectangles")

    # 3. Paper domain/category filter & global search filter + paper detail modal
    sec_btn = page.locator(".paper-filter-btn[data-cat='security']").first
    all_btn = page.locator(".paper-filter-btn[data-cat='all']").first
    if sec_btn.count() < 1 or all_btn.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing .paper-filter-btn category filters")
    else:
        sec_btn.click()
        page.wait_for_timeout(60)
        sec_count = page.locator("#papersGrid article.zs-card").count()
        if sec_btn.get_attribute("aria-selected") != "true" or sec_count < 1 or sec_count >= 24:
            failures.append(f"[{vp_name}] {route}: security paper filter expected 1..23 cards, got {sec_count}")
        all_btn.click()
        page.wait_for_timeout(60)
        if page.locator("#papersGrid article.zs-card").count() != 24:
            failures.append(f"[{vp_name}] {route}: All paper filter did not restore 24 cards")

    search_inp = page.locator("#globalSearch").first
    clear_btn = page.locator("#btnClearSearch").first
    search_box = page.locator("#searchResultsBox").first
    search_inp.fill("Fieldglass")
    page.wait_for_timeout(80)
    if not search_box.is_visible() or page.locator("#searchResultsList .jump-search-btn").count() < 1:
        failures.append(f"[{vp_name}] {route}: #globalSearch 'Fieldglass' did not display matching results")
    clear_btn.click()
    page.wait_for_timeout(60)
    if search_box.is_visible():
        failures.append(f"[{vp_name}] {route}: #btnClearSearch did not hide #searchResultsBox")

    paper_btn = page.locator("#papersGrid .open-paper-btn").first
    paper_modal = page.locator("#paperModal").first
    if paper_btn.count() > 0 and paper_btn.is_visible():
        paper_btn.click()
        page.wait_for_timeout(80)
        if not paper_modal.is_visible():
            failures.append(f"[{vp_name}] {route}: clicking .open-paper-btn did not open #paperModal")
        else:
            page.locator("#btnClosePaperModal").first.click()
            page.wait_for_timeout(60)
            if paper_modal.is_visible():
                failures.append(f"[{vp_name}] {route}: #btnClosePaperModal did not close #paperModal")

    # 4. 9-Sister Honeycomb SVG interactions
    sister_nodes = page.locator("#honeycombSvg .hex-node[data-sister-id]")
    if sister_nodes.count() < 9:
        failures.append(f"[{vp_name}] {route}: expected >= 9 .hex-node elements in #honeycombSvg, got {sister_nodes.count()}")
    else:
        mono_node = page.locator("#honeycombSvg .hex-node[data-sister-id='mono']").first
        if mono_node.count() > 0 and mono_node.is_visible():
            mono_node.click()
            page.wait_for_timeout(70)
            detail_txt = (page.locator("#sisterDetailCard").inner_text() or "").strip()
            if "Mono" not in detail_txt or "(2, -1)" not in detail_txt:
                failures.append(f"[{vp_name}] {route}: clicking Mono hex node did not update #sisterDetailCard (got {detail_txt!r})")
        zoe_node = page.locator("#honeycombSvg .hex-node[data-sister-id='zoe']").first
        if zoe_node.count() > 0 and zoe_node.is_visible():
            zoe_node.click()
            page.wait_for_timeout(60)


def audit_aza_studio_v3_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /aza-studio-v3/ 7 cockpit tabs, Aura/Density selectors, Draughts move/reset, and 8-check selftest gauntlet."""
    audit_licensing_banner(page, route, vp_name, failures)

    for req_sel in (
        "#themeToggle",
        "#selAura",
        "#selDensity",
        "#btnAudioMute",
        "#btnStateVault",
        "#zoeChatLog",
        "#zoePromptInput",
        "#btnSendZoe",
        "#appHoneycombSvg",
        "#appSisterCard",
        "#linterInput",
        "#btnRunLinter",
        "#linterOutput",
        "#draughtsCanvas",
        "#btnDraughtsReset",
        "#judgeRefereeLog",
        "#btnRunSelftest",
        "#selftestTableBody",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Aura & Density selectors
    aura_sel = page.locator("#selAura").first
    density_sel = page.locator("#selDensity").first
    if aura_sel.is_visible():
        aura_sel.select_option("aqua")
        page.wait_for_timeout(60)
        if page.evaluate("() => document.body.getAttribute('data-aura')") != "aqua":
            failures.append(f"[{vp_name}] {route}: #selAura did not set body[data-aura='aqua']")
        aura_sel.select_option("ruby")
        page.wait_for_timeout(60)
    if density_sel.is_visible():
        density_sel.select_option("luxury")
        page.wait_for_timeout(60)
        if page.evaluate("() => document.body.getAttribute('data-density')") != "luxury":
            failures.append(f"[{vp_name}] {route}: #selDensity did not set body[data-density='luxury']")
        density_sel.select_option("editorial")
        page.wait_for_timeout(60)

    # 2. Switch across all 7 cockpit tabs + exercise Tab 1, Tab 3 (Draughts), Tab 5, Tab 6, Tab 7 (Selftest)
    tabs = page.locator(".tab-strip .cockpit-tab[role='tab']")
    if tabs.count() != 7:
        failures.append(f"[{vp_name}] {route}: expected 7 cockpit tabs in .tab-strip, got {tabs.count()}")
        return

    for idx in range(7):
        tab = tabs.nth(idx)
        tab.click()
        page.wait_for_timeout(80)
        if tab.get_attribute("aria-selected") != "true":
            failures.append(f"[{vp_name}] {route}: cockpit tab[{idx}] did not set aria-selected='true'")
        panel_id = tab.get_attribute("aria-controls") or ""
        if not panel_id or not page.locator(f"#{panel_id}").is_visible():
            failures.append(f"[{vp_name}] {route}: cockpit panel #{panel_id} not visible after clicking tab[{idx}]")
        if page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1"):
            failures.append(f"[{vp_name}] {route}: horizontal overflow on cockpit tab[{idx}]")

        if idx == 0:
            before_chat = page.locator("#zoeChatLog").inner_text() or ""
            preset_btn = page.locator(".zoe-preset-btn").nth(2)
            if preset_btn.count() > 0 and preset_btn.is_visible():
                preset_btn.click()
                page.wait_for_timeout(70)
            page.locator("#zoePromptInput").fill("Summarize local offline cadence checks.")
            page.locator("#btnSendZoe").click()
            page.wait_for_timeout(80)
            after_chat = page.locator("#zoeChatLog").inner_text() or ""
            if after_chat == before_chat:
                failures.append(f"[{vp_name}] {route}: Tab 1 deliberation did not update #zoeChatLog")

            page.locator("#btnRunLinter").click()
            page.wait_for_timeout(70)
            if not (page.locator("#linterOutput").inner_text() or "").strip():
                failures.append(f"[{vp_name}] {route}: #btnRunLinter did not populate #linterOutput")

            if page.locator("#appHoneycombSvg .hex-seat[data-sis]").count() < 9:
                failures.append(f"[{vp_name}] {route}: #appHoneycombSvg expected >= 9 .hex-seat nodes")
            else:
                mono_seat = page.locator("#appHoneycombSvg .hex-seat[data-sis='mono']").first
                if mono_seat.is_visible():
                    mono_seat.click()
                    page.wait_for_timeout(60)
                    if "Mono" not in (page.locator("#appSisterCard").inner_text() or ""):
                        failures.append(f"[{vp_name}] {route}: clicking Mono seat did not update #appSisterCard")
                zoe_seat = page.locator("#appHoneycombSvg .hex-seat[data-sis='zoe']").first
                if zoe_seat.is_visible():
                    zoe_seat.click()
                    page.wait_for_timeout(50)

        elif idx == 2:
            reset_btn = page.locator("#btnDraughtsReset").first
            reset_btn.click()
            page.wait_for_timeout(60)
            canvas = page.locator("#view-autonomy #draughtsCanvas").first
            box = canvas.bounding_box()
            if not box or box["width"] <= 0 or box["height"] <= 0:
                failures.append(f"[{vp_name}] {route}: #view-autonomy #draughtsCanvas invalid bounding box")
            else:
                sq_w = box["width"] / 8.0
                sq_h = box["height"] / 8.0
                canvas.click(position={"x": 2.5 * sq_w, "y": 5.5 * sq_h})
                page.wait_for_timeout(60)
                canvas.click(position={"x": 3.5 * sq_w, "y": 4.5 * sq_h})
                page.wait_for_timeout(360)
                judge_txt = (page.locator("#judgeRefereeLog").inner_text() or "").strip()
                if "(5,2) -> (4,3)" not in judge_txt:
                    failures.append(f"[{vp_name}] {route}: Draughts move (5,2)->(4,3) missing in #judgeRefereeLog (got {judge_txt!r})")
                reset_btn.click()
                page.wait_for_timeout(60)
                if "Your Turn" not in (page.locator("#draughtsStatusBadge").inner_text() or ""):
                    failures.append(f"[{vp_name}] {route}: #btnDraughtsReset did not reset #draughtsStatusBadge")

        elif idx == 4:
            page.locator("#btnCompileGemIr").click()
            page.wait_for_timeout(70)
            if page.evaluate("() => { const s = document.getElementById('gemIrSvg'); return s ? s.children.length : 0; }") < 1:
                failures.append(f"[{vp_name}] {route}: #btnCompileGemIr produced empty #gemIrSvg")

        elif idx == 5:
            pty_inp = page.locator("#ptyCmdInput").first
            pty_inp.fill("proof-packet")
            pty_inp.press("Enter")
            page.wait_for_timeout(90)
            if "[PROOF PACKET]" not in (page.locator("#ptyOutput").inner_text() or ""):
                failures.append(f"[{vp_name}] {route}: PTY proof-packet command missing [PROOF PACKET] in #ptyOutput")

        elif idx == 6:
            page.locator("#btnRunSelftest").click()
            page.wait_for_timeout(100)
            rows = page.locator("#selftestTableBody tr")
            if rows.count() != 8:
                failures.append(f"[{vp_name}] {route}: #btnRunSelftest expected 8 rows in #selftestTableBody, got {rows.count()}")
            else:
                pass_count = page.locator("#selftestTableBody tr", has_text="PASS").count()
                if pass_count != 8:
                    failures.append(f"[{vp_name}] {route}: #btnRunSelftest expected 8 PASS checks, got {pass_count}")

    tabs.nth(0).click()
    page.wait_for_timeout(60)
    chk = page.locator("#chk-csp").first
    chk.check()
    page.wait_for_timeout(60)
    chk_status = (page.locator("#checklistStatus").inner_text() or "").strip()
    if "1 / 6" not in chk_status:
        failures.append(f"[{vp_name}] {route}: checking #chk-csp did not update #checklistStatus to 1 / 6 (got {chk_status!r})")
    page.locator("#btnResetChecklist").first.click()
    page.wait_for_timeout(50)


def audit_research_universe_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /research-universe/ Answer/Ask/Abstain explorer, 24-monograph filter/search, modal, and 9-Sister Honeycomb."""
    audit_licensing_banner(page, route, vp_name, failures)

    for req_sel in (
        "#globalSearch",
        "#btnClearSearch",
        "#w1Slider",
        "#gateBarSlider",
        "#gateSurvivingOut",
        "#gateFocusOut",
        "#gateStateOut",
        "#gateProfileSvg",
        "#papersGrid",
        "#canon18TableBody",
        "#domainsGrid",
        "#honeycombSvg",
        "#sisterDetailCard",
        "#sistersTableBody",
        "#articlesGrid",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Verify initial 24 monographs, 18 canonical rows, 8 domains, 10 constitutional articles
    if page.locator("#papersGrid article.zs-card").count() != 24:
        failures.append(f"[{vp_name}] {route}: expected 24 monograph cards in #papersGrid")
    if page.locator("#canon18TableBody tr").count() != 18:
        failures.append(f"[{vp_name}] {route}: expected 18 rows in #canon18TableBody")
    if page.locator("#domainsGrid article.zs-card").count() != 8:
        failures.append(f"[{vp_name}] {route}: expected 8 domain cards in #domainsGrid")
    if page.locator("#articlesGrid article.zs-card").count() != 10:
        failures.append(f"[{vp_name}] {route}: expected 10 article cards in #articlesGrid")

    # 2. Answer / Ask / Abstain explorer
    for reg_key, expected_gate in (("ambiguous", "ASK"), ("flat", "ABSTAIN"), ("focused", "ANSWER")):
        reg_btn = page.locator(f".preset-regime-btn[data-regime='{reg_key}']").first
        if reg_btn.count() < 1 or not reg_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing .preset-regime-btn[data-regime='{reg_key}']")
            continue
        reg_btn.click()
        page.wait_for_timeout(60)
        gate_txt = (page.locator("#gateStateOut").inner_text() or "").strip()
        if expected_gate not in gate_txt:
            failures.append(f"[{vp_name}] {route}: regime '{reg_key}' set #gateStateOut={gate_txt!r}, expected {expected_gate!r}")
    if page.locator("#gateProfileSvg rect").count() < 5:
        failures.append(f"[{vp_name}] {route}: #gateProfileSvg missing rendered bar rectangles")

    # 3. Paper domain/category filter & global search filter + paper detail modal
    sec_btn = page.locator(".paper-filter-btn[data-cat='security']").first
    all_btn = page.locator(".paper-filter-btn[data-cat='all']").first
    if sec_btn.count() < 1 or all_btn.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing .paper-filter-btn category filters")
    else:
        sec_btn.click()
        page.wait_for_timeout(60)
        sec_count = page.locator("#papersGrid article.zs-card").count()
        if sec_btn.get_attribute("aria-selected") != "true" or sec_count < 1 or sec_count >= 24:
            failures.append(f"[{vp_name}] {route}: security paper filter expected 1..23 cards, got {sec_count}")
        all_btn.click()
        page.wait_for_timeout(60)
        if page.locator("#papersGrid article.zs-card").count() != 24:
            failures.append(f"[{vp_name}] {route}: All paper filter did not restore 24 cards")

    search_inp = page.locator("#globalSearch").first
    clear_btn = page.locator("#btnClearSearch").first
    search_box = page.locator("#searchResultsBox").first
    search_inp.fill("Fieldglass")
    page.wait_for_timeout(80)
    if not search_box.is_visible() or page.locator("#searchResultsList .jump-search-btn").count() < 1:
        failures.append(f"[{vp_name}] {route}: #globalSearch 'Fieldglass' did not display matching results")
    clear_btn.click()
    page.wait_for_timeout(60)
    if search_box.is_visible():
        failures.append(f"[{vp_name}] {route}: #btnClearSearch did not hide #searchResultsBox")

    paper_btn = page.locator("#papersGrid .open-paper-btn").first
    paper_modal = page.locator("#paperModal").first
    if paper_btn.count() > 0 and paper_btn.is_visible():
        paper_btn.click()
        page.wait_for_timeout(80)
        if not paper_modal.is_visible():
            failures.append(f"[{vp_name}] {route}: clicking .open-paper-btn did not open #paperModal")
        else:
            page.locator("#btnClosePaperModal").first.click()
            page.wait_for_timeout(60)
            if paper_modal.is_visible():
                failures.append(f"[{vp_name}] {route}: #btnClosePaperModal did not close #paperModal")

    # 4. 9-Sister Honeycomb SVG interactions
    sister_nodes = page.locator("#honeycombSvg .hex-node[data-sister-id]")
    if sister_nodes.count() < 9:
        failures.append(f"[{vp_name}] {route}: expected >= 9 .hex-node elements in #honeycombSvg, got {sister_nodes.count()}")
    else:
        mono_node = page.locator("#honeycombSvg .hex-node[data-sister-id='mono']").first
        if mono_node.count() > 0 and mono_node.is_visible():
            mono_node.click()
            page.wait_for_timeout(70)
            detail_txt = (page.locator("#sisterDetailCard").inner_text() or "").strip()
            if "Mono" not in detail_txt or "(2, -1)" not in detail_txt:
                failures.append(f"[{vp_name}] {route}: clicking Mono hex node did not update #sisterDetailCard (got {detail_txt!r})")
        zoe_node = page.locator("#honeycombSvg .hex-node[data-sister-id='zoe']").first
        if zoe_node.count() > 0 and zoe_node.is_visible():
            zoe_node.click()
            page.wait_for_timeout(60)


def audit_aza_studio_v3_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /aza-studio-v3/ 7 cockpit tabs, Aura/Density selectors, Draughts move/reset, and 8-check selftest gauntlet."""
    audit_licensing_banner(page, route, vp_name, failures)

    for req_sel in (
        "#themeToggle",
        "#selAura",
        "#selDensity",
        "#btnAudioMute",
        "#btnStateVault",
        "#zoeChatLog",
        "#zoePromptInput",
        "#btnSendZoe",
        "#appHoneycombSvg",
        "#appSisterCard",
        "#linterInput",
        "#btnRunLinter",
        "#linterOutput",
        "#draughtsCanvas",
        "#btnDraughtsReset",
        "#judgeRefereeLog",
        "#btnRunSelftest",
        "#selftestTableBody",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")

    # 1. Aura & Density selectors
    aura_sel = page.locator("#selAura").first
    density_sel = page.locator("#selDensity").first
    if aura_sel.is_visible():
        aura_sel.select_option("aqua")
        page.wait_for_timeout(60)
        if page.evaluate("() => document.body.getAttribute('data-aura')") != "aqua":
            failures.append(f"[{vp_name}] {route}: #selAura did not set body[data-aura='aqua']")
        aura_sel.select_option("ruby")
        page.wait_for_timeout(60)
    if density_sel.is_visible():
        density_sel.select_option("luxury")
        page.wait_for_timeout(60)
        if page.evaluate("() => document.body.getAttribute('data-density')") != "luxury":
            failures.append(f"[{vp_name}] {route}: #selDensity did not set body[data-density='luxury']")
        density_sel.select_option("editorial")
        page.wait_for_timeout(60)

    # 2. Switch across all 7 cockpit tabs + exercise Tab 1, Tab 3 (Draughts), Tab 5, Tab 6, Tab 7 (Selftest)
    tabs = page.locator(".tab-strip .cockpit-tab[role='tab']")
    if tabs.count() != 7:
        failures.append(f"[{vp_name}] {route}: expected 7 cockpit tabs in .tab-strip, got {tabs.count()}")
        return

    for idx in range(7):
        tab = tabs.nth(idx)
        tab.click()
        page.wait_for_timeout(80)
        if tab.get_attribute("aria-selected") != "true":
            failures.append(f"[{vp_name}] {route}: cockpit tab[{idx}] did not set aria-selected='true'")
        panel_id = tab.get_attribute("aria-controls") or ""
        if not panel_id or not page.locator(f"#{panel_id}").is_visible():
            failures.append(f"[{vp_name}] {route}: cockpit panel #{panel_id} not visible after clicking tab[{idx}]")
        if page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1"):
            failures.append(f"[{vp_name}] {route}: horizontal overflow on cockpit tab[{idx}]")

        if idx == 0:
            before_chat = page.locator("#zoeChatLog").inner_text() or ""
            preset_btn = page.locator(".zoe-preset-btn").nth(2)
            if preset_btn.count() > 0 and preset_btn.is_visible():
                preset_btn.click()
                page.wait_for_timeout(70)
            page.locator("#zoePromptInput").fill("Summarize local offline cadence checks.")
            page.locator("#btnSendZoe").click()
            page.wait_for_timeout(80)
            after_chat = page.locator("#zoeChatLog").inner_text() or ""
            if after_chat == before_chat:
                failures.append(f"[{vp_name}] {route}: Tab 1 deliberation did not update #zoeChatLog")

            page.locator("#btnRunLinter").click()
            page.wait_for_timeout(70)
            if not (page.locator("#linterOutput").inner_text() or "").strip():
                failures.append(f"[{vp_name}] {route}: #btnRunLinter did not populate #linterOutput")

            if page.locator("#appHoneycombSvg .hex-seat[data-sis]").count() < 9:
                failures.append(f"[{vp_name}] {route}: #appHoneycombSvg expected >= 9 .hex-seat nodes")
            else:
                mono_seat = page.locator("#appHoneycombSvg .hex-seat[data-sis='mono']").first
                if mono_seat.is_visible():
                    mono_seat.click()
                    page.wait_for_timeout(60)
                    if "Mono" not in (page.locator("#appSisterCard").inner_text() or ""):
                        failures.append(f"[{vp_name}] {route}: clicking Mono seat did not update #appSisterCard")
                zoe_seat = page.locator("#appHoneycombSvg .hex-seat[data-sis='zoe']").first
                if zoe_seat.is_visible():
                    zoe_seat.click()
                    page.wait_for_timeout(50)

        elif idx == 2:
            reset_btn = page.locator("#btnDraughtsReset").first
            reset_btn.click()
            page.wait_for_timeout(60)
            canvas = page.locator("#view-autonomy #draughtsCanvas").first
            box = canvas.bounding_box()
            if not box or box["width"] <= 0 or box["height"] <= 0:
                failures.append(f"[{vp_name}] {route}: #view-autonomy #draughtsCanvas invalid bounding box")
            else:
                sq_w = box["width"] / 8.0
                sq_h = box["height"] / 8.0
                canvas.click(position={"x": 2.5 * sq_w, "y": 5.5 * sq_h})
                page.wait_for_timeout(60)
                canvas.click(position={"x": 3.5 * sq_w, "y": 4.5 * sq_h})
                page.wait_for_timeout(360)
                judge_txt = (page.locator("#judgeRefereeLog").inner_text() or "").strip()
                if "(5,2) -> (4,3)" not in judge_txt:
                    failures.append(f"[{vp_name}] {route}: Draughts move (5,2)->(4,3) missing in #judgeRefereeLog (got {judge_txt!r})")
                reset_btn.click()
                page.wait_for_timeout(60)
                if "Your Turn" not in (page.locator("#draughtsStatusBadge").inner_text() or ""):
                    failures.append(f"[{vp_name}] {route}: #btnDraughtsReset did not reset #draughtsStatusBadge")

        elif idx == 4:
            page.locator("#btnCompileGemIr").click()
            page.wait_for_timeout(70)
            if page.evaluate("() => { const s = document.getElementById('gemIrSvg'); return s ? s.children.length : 0; }") < 1:
                failures.append(f"[{vp_name}] {route}: #btnCompileGemIr produced empty #gemIrSvg")

        elif idx == 5:
            pty_inp = page.locator("#ptyCmdInput").first
            pty_inp.fill("proof-packet")
            pty_inp.press("Enter")
            page.wait_for_timeout(90)
            if "[PROOF PACKET]" not in (page.locator("#ptyOutput").inner_text() or ""):
                failures.append(f"[{vp_name}] {route}: PTY proof-packet command missing [PROOF PACKET] in #ptyOutput")

        elif idx == 6:
            page.locator("#btnRunSelftest").click()
            page.wait_for_timeout(100)
            rows = page.locator("#selftestTableBody tr")
            if rows.count() != 8:
                failures.append(f"[{vp_name}] {route}: #btnRunSelftest expected 8 rows in #selftestTableBody, got {rows.count()}")
            else:
                pass_count = page.locator("#selftestTableBody tr", has_text="PASS").count()
                if pass_count != 8:
                    failures.append(f"[{vp_name}] {route}: #btnRunSelftest expected 8 PASS checks, got {pass_count}")

    tabs.nth(0).click()
    page.wait_for_timeout(60)


def audit_ablation_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    if page.locator(".book-spread .spread-gutter").count() < 1:
        failures.append(f"[{vp_name}] {route}: missing .spread-gutter spine inside .book-spread")
    check_tab_group(page, "#abCapTabs button[role='tab']", route, vp_name, "abCapTabs", failures)
    check_tab_group(page, "#abDocTabs button[role='tab']", route, vp_name, "abDocTabs", failures)
    check_tab_group(page, "#abSetupOsTabs button[role='tab']", route, vp_name, "abSetupOsTabs", failures)
    check_tab_group(page, "#abSetupModeTabs button[role='tab']", route, vp_name, "abSetupModeTabs", failures)


def audit_ablation_v3_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /ablation-v3/ lenses, funnel, 3-pane RE bench, FORGE AST, DLP, pipeline graph, 37 ISAs, 620 docs, quote, modals, and theme sync."""
    # 1. Single-click theme toggle synchronization on #themeToggle
    theme_btn = page.locator("#themeToggle").first
    theme_lbl = page.locator("#themeToggleLabel").first
    if theme_btn.count() < 1 or not theme_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: missing visible #themeToggle")
    else:
        before_theme = page.evaluate("() => document.body.getAttribute('data-theme') || 'nocturnal'")
        theme_btn.click()
        settle_transitions(page)
        mid_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
        if mid_theme == before_theme:
            failures.append(f"[{vp_name}] {route}: #themeToggle single click did not toggle theme (stayed {before_theme})")
        expected_pressed = "true" if mid_theme == "nocturnal" else "false"
        expected_lbl = "Light" if mid_theme == "nocturnal" else "Dark"
        if theme_btn.get_attribute("aria-pressed") != expected_pressed:
            failures.append(f"[{vp_name}] {route}: #themeToggle aria-pressed={theme_btn.get_attribute('aria-pressed')!r}, expected {expected_pressed!r}")
        if (theme_lbl.inner_text() or "").strip() != expected_lbl:
            failures.append(f"[{vp_name}] {route}: #themeToggleLabel={(theme_lbl.inner_text() or '').strip()!r}, expected {expected_lbl!r}")
        theme_btn.click()
        settle_transitions(page)
        restored_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
        if restored_theme != before_theme:
            failures.append(f"[{vp_name}] {route}: #themeToggle second click did not restore {before_theme} (got {restored_theme})")

    # 2. 4 Explanation Lenses
    lens_tabs = page.locator("#explainLensTabs [role='tab']")
    if lens_tabs.count() != 4:
        failures.append(f"[{vp_name}] {route}: expected 4 #explainLensTabs tabs, got {lens_tabs.count()}")
    else:
        lens_outputs = set()
        for idx in range(4):
            lens_tabs.nth(idx).click()
            page.wait_for_timeout(40)
            if lens_tabs.nth(idx).get_attribute("aria-selected") != "true":
                failures.append(f"[{vp_name}] {route}: lens tab {idx} not aria-selected='true'")
            lens_outputs.add((page.locator("#explainLensPanel").inner_text() or "").strip())
        if len(lens_outputs) != 4:
            failures.append(f"[{vp_name}] {route}: all 4 explanation lenses must render distinct content")
        lens_tabs.nth(0).click()

    # 3. 4-Layer Noise-Ablation Funnel + inline SVG
    funnel_btns = page.locator("#ablationFunnelBtns button")
    if funnel_btns.count() != 4:
        failures.append(f"[{vp_name}] {route}: expected 4 #ablationFunnelBtns buttons, got {funnel_btns.count()}")
    else:
        funnel_outputs = set()
        for idx in range(4):
            funnel_btns.nth(idx).click()
            page.wait_for_timeout(40)
            funnel_outputs.add((page.locator("#ablationFunnelOut").inner_text() or "").strip())
        if len(funnel_outputs) != 4:
            failures.append(f"[{vp_name}] {route}: all 4 funnel buttons must update #ablationFunnelOut distinctly")
        funnel_btns.nth(0).click()
    if page.locator("#what-is-ablation svg").count() < 1:
        failures.append(f"[{vp_name}] {route}: missing inline <svg> in #what-is-ablation")

    # 4. 3-Pane RE Bench + FORGE AST Audit
    sample_btns = page.locator("#benchSampleList button")
    if sample_btns.count() < 4:
        failures.append(f"[{vp_name}] {route}: expected >=4 #benchSampleList buttons, got {sample_btns.count()}")
    else:
        traces = set()
        for idx in range(min(4, sample_btns.count())):
            sample_btns.nth(idx).click()
            page.wait_for_timeout(40)
            traces.add((page.locator("#benchTraceOut").inner_text() or "").strip())
        if len(traces) < 3:
            failures.append(f"[{vp_name}] {route}: #benchSampleList did not update #benchTraceOut")
        sample_btns.nth(0).click()

    stage_tabs = page.locator("#benchStageTabs [role='tab']")
    if stage_tabs.count() >= 2:
        stage_tabs.nth(1).click()
        page.wait_for_timeout(40)
        stage_tabs.nth(0).click()

    forge_presets = page.locator("#forgePresetBtns button")
    forge_btn = page.locator("#runForgeAuditBtn").first
    if forge_presets.count() < 2 or forge_btn.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing FORGE AST controls")
    else:
        forge_presets.nth(1).click()
        forge_btn.click()
        page.wait_for_timeout(40)
        bad_audit = (page.locator("#forgeAuditOut").inner_text() or "").strip()
        if "BLOCK" not in bad_audit.upper() and "FAIL" not in bad_audit.upper() and "DENY" not in bad_audit.upper():
            failures.append(f"[{vp_name}] {route}: FORGE unsafe preset did not flag block/deny: {bad_audit[:80]!r}")
        forge_presets.nth(0).click()
        forge_btn.click()
        page.wait_for_timeout(40)

    # 5. ZoeSafetyNet DLP fence
    dlp_in = page.locator("#dlpTestInput").first
    dlp_btn = page.locator("#runDlpCheckBtn").first
    if dlp_in.count() < 1 or dlp_btn.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing ZoeSafetyNet DLP tester controls")
    else:
        sample_tok = "ghp_" + "Abcd1234Efgh5678Ijkl9012Mnop3456Qrst"
        dlp_in.fill(f"Authorization: Bearer {sample_tok}")
        dlp_btn.click()
        page.wait_for_timeout(40)
        dlp_out = (page.locator("#dlpCheckOut").inner_text() or "").strip()
        if sample_tok in dlp_out or ("REDACT" not in dlp_out.upper() and "FENC" not in dlp_out.upper()):
            failures.append(f"[{vp_name}] {route}: ZoeSafetyNet DLP failed to redact test token")

    # 6. 69-module Pipeline cards + SVG graph
    graph_btn = page.locator("#pipeViewGraphBtn").first
    cards_btn = page.locator("#pipeViewCardsBtn").first
    if graph_btn.count() < 1 or cards_btn.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing pipeline view toggle buttons")
    else:
        graph_btn.click()
        page.wait_for_timeout(60)
        svg_nodes = page.locator("#pipeGraphSvg g[data-mod], #pipeGraphSvg [data-node], #pipeGraphSvg .pipe-node")
        if svg_nodes.count() < 1:
            failures.append(f"[{vp_name}] {route}: #pipeGraphSvg missing interactive module nodes")
        else:
            svg_nodes.first.click()
            page.wait_for_timeout(40)
            if len((page.locator("#pipeInspector").inner_text() or "").strip()) < 10:
                failures.append(f"[{vp_name}] {route}: #pipeInspector empty after clicking SVG node")
        cards_btn.click()
        page.wait_for_timeout(40)

    # 7. 37-ISA filter
    isa_btns = page.locator("#isaCatBtns button")
    if isa_btns.count() < 4:
        failures.append(f"[{vp_name}] {route}: expected >=4 #isaCatBtns filter buttons")
    else:
        isa_btns.first.click()
        page.wait_for_timeout(40)
        if page.locator("#isaGrid > *").count() != 37:
            failures.append(f"[{vp_name}] {route}: expected 37 ISAs in #isaGrid, got {page.locator('#isaGrid > *').count()}")
        isa_btns.nth(1).click()
        page.wait_for_timeout(40)
        narrowed = page.locator("#isaGrid > *").count()
        if not (0 < narrowed < 37):
            failures.append(f"[{vp_name}] {route}: ISA filter did not narrow 37 ISAs (got {narrowed})")
        isa_btns.first.click()
        page.wait_for_timeout(40)

    # 8. 620 docs search
    ref_in = page.locator("#refSearchInput").first
    if ref_in.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing #refSearchInput")
    else:
        ref_in.fill("sarif")
        ref_in.dispatch_event("input")
        page.wait_for_timeout(50)
        if len((page.locator("#refStatusText").inner_text() or "").strip()) < 5:
            failures.append(f"[{vp_name}] {route}: #refStatusText empty after 'sarif' search")
        ref_in.fill("")
        ref_in.dispatch_event("input")

    # 9. Quote Configurator
    quote_sel = page.locator("#quoteTierSelect").first
    quote_seats = page.locator("#quoteSeatsInput").first
    if quote_sel.count() < 1 or quote_seats.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing quote configurator controls")
    else:
        before_q = (page.locator("#quoteSummaryOut").inner_text() or "").strip()
        quote_seats.fill("3")
        quote_seats.dispatch_event("input")
        page.wait_for_timeout(40)
        after_q = (page.locator("#quoteSummaryOut").inner_text() or "").strip()
        if before_q == after_q or "$0" in after_q:
            failures.append(f"[{vp_name}] {route}: quote configurator failed to update cleanly: {after_q!r}")
        quote_seats.fill("1")
        quote_seats.dispatch_event("input")

    # 10. #searchModal and #artModal open/close & z-index layering above #nuclideSplitBar
    open_search = page.locator("#openSearchBtn").first
    search_modal = page.locator("#searchModal").first
    close_search = page.locator("#closeSearchModalBtn").first
    if open_search.count() < 1 or search_modal.count() < 1 or close_search.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing #searchModal controls")
    else:
        open_search.click()
        page.wait_for_timeout(60)
        if not search_modal.is_visible():
            failures.append(f"[{vp_name}] {route}: #searchModal did not open")
        else:
            page.locator("#globalSearchInput").fill("tricore")
            page.locator("#globalSearchInput").dispatch_event("input")
            page.wait_for_timeout(40)
            if page.locator("#globalSearchResults .search-hit").count() < 1:
                failures.append(f"[{vp_name}] {route}: #globalSearchResults returned 0 hits for 'tricore'")
            close_search.click()
            page.wait_for_timeout(50)
            if search_modal.is_visible():
                failures.append(f"[{vp_name}] {route}: #searchModal did not close")

    zoom_art = page.locator("#heroZoomArtBtn").first
    art_modal = page.locator("#artModal").first
    close_art = page.locator("#closeArtModalBtn").first
    if zoom_art.count() < 1 or art_modal.count() < 1 or close_art.count() < 1:
        failures.append(f"[{vp_name}] {route}: missing #artModal controls")
    else:
        zoom_art.click()
        page.wait_for_timeout(60)
        if not art_modal.is_visible():
            failures.append(f"[{vp_name}] {route}: #artModal did not open")
        else:
            if page.locator("#artModalStage svg").count() < 1:
                failures.append(f"[{vp_name}] {route}: #artModalStage missing SVG")
            close_art.click()
            page.wait_for_timeout(50)
            if art_modal.is_visible():
                failures.append(f"[{vp_name}] {route}: #artModal did not close")


def _check_non_blank_canvases(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Assert every visible <canvas> on the page has rendered non-blank pixels."""
    blank_canvases = page.evaluate(
        """() => {
            const bad = [];
            for (const c of document.querySelectorAll('canvas')) {
                const st = getComputedStyle(c);
                if (st.display === 'none' || st.visibility === 'hidden' || c.closest('[hidden]')) continue;
                const rect = c.getBoundingClientRect();
                if (rect.width <= 0 || rect.height <= 0 || c.width <= 0 || c.height <= 0) {
                    bad.push((c.id || '(anon)') + ':zero-dims');
                    continue;
                }
                const ctx = c.getContext('2d');
                if (!ctx) continue;
                const sw = Math.min(c.width, 160);
                const sh = Math.min(c.height, 120);
                const ox = Math.max(0, Math.floor((c.width - sw) / 2));
                const oy = Math.max(0, Math.floor((c.height - sh) / 2));
                const data = ctx.getImageData(ox, oy, sw, sh).data;
                let nonZeroAlpha = 0;
                const distinct = new Set();
                for (let i = 0; i < data.length; i += 16) {
                    const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
                    if (a > 0) {
                        nonZeroAlpha += 1;
                        distinct.add((r >> 3) + ':' + (g >> 3) + ':' + (b >> 3));
                    }
                }
                if (nonZeroAlpha === 0 || distinct.size < 2) {
                    bad.push((c.id || '(anon)') + ':blank(colors=' + distinct.size + ')');
                }
            }
            return bad;
        }"""
    )
    if blank_canvases:
        failures.append(f"[{vp_name}] {route}: blank or zero-dimension <canvas> elements: {blank_canvases}")


def audit_labs_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /labs/ category filtering (3 + 3 + 7 + 7 = 20) and instant search."""
    total_rows = page.locator("#labsTableBody tr.labs-row").count()
    if total_rows != 20:
        failures.append(f"[{vp_name}] {route}: expected 20 .labs-row entries, got {total_rows}")
        return

    expected_cats = [
        ("flagship", 3),
        ("binary", 3),
        ("silicon", 7),
        ("epistemic", 7),
        ("all", 20),
    ]
    for cat_key, expected_cnt in expected_cats:
        btn = page.locator(f"#labsCategoryTabs [data-lab-cat='{cat_key}']").first
        if btn.count() < 1 or not btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing #labsCategoryTabs [data-lab-cat='{cat_key}']")
            continue
        btn.click()
        page.wait_for_timeout(40)
        vis_cnt = page.evaluate(
            "() => [...document.querySelectorAll('#labsTableBody tr.labs-row')].filter((r) => !r.hidden).length"
        )
        if vis_cnt != expected_cnt:
            failures.append(f"[{vp_name}] {route}: category '{cat_key}' expected {expected_cnt} visible rows, got {vis_cnt}")

    search_in = page.locator("#labsSearchInput").first
    clear_btn = page.locator("#labsClearBtn").first
    if search_in.count() < 1 or not search_in.is_visible():
        failures.append(f"[{vp_name}] {route}: missing #labsSearchInput")
    else:
        search_in.fill("tricore")
        search_in.dispatch_event("input")
        page.wait_for_timeout(50)
        narrowed = page.evaluate(
            "() => [...document.querySelectorAll('#labsTableBody tr.labs-row')].filter((r) => !r.hidden).length"
        )
        if not (1 <= narrowed < 20):
            failures.append(f"[{vp_name}] {route}: search 'tricore' expected 1..19 visible rows, got {narrowed}")
        if clear_btn.count() > 0 and clear_btn.is_visible():
            clear_btn.click()
            page.wait_for_timeout(40)
        else:
            search_in.fill("")
            search_in.dispatch_event("input")
            page.wait_for_timeout(40)
        restored = page.evaluate(
            "() => [...document.querySelectorAll('#labsTableBody tr.labs-row')].filter((r) => !r.hidden).length"
        )
        if restored != 20:
            failures.append(f"[{vp_name}] {route}: clearing search expected 20 rows, got {restored}")

    # Exercise #complete-arsenal (All 1,008 Repositories and Tools, 36-per-page memory filter)
    arsenal_sec = page.locator("#complete-arsenal").first
    if arsenal_sec.count() != 1:
        failures.append(f"[{vp_name}] {route}: missing #complete-arsenal section")
        return
    kind_cnt = page.locator("#arsenalKindTabs [data-arsenal-kind]").count()
    cat_cnt = page.locator("#arsenalCategoryTabs [data-arsenal-cat]").count()
    if kind_cnt != 10:
        failures.append(f"[{vp_name}] {route}: expected 10 #arsenalKindTabs buttons, got {kind_cnt}")
    if cat_cnt != 6:
        failures.append(f"[{vp_name}] {route}: expected 6 #arsenalCategoryTabs buttons, got {cat_cnt}")

    bad_arsenal_heights = page.evaluate(
        """() => {
            const bad = [];
            for (const el of document.querySelectorAll('#arsenalKindTabs button, #arsenalCategoryTabs button, #arsenalLoadMoreBtn')) {
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden' || el.hidden) continue;
                const h = el.getBoundingClientRect().height;
                if (h < 43.5) bad.push({ text: (el.innerText || '').trim().slice(0, 28), h: Number(h.toFixed(1)) });
            }
            return bad;
        }"""
    )
    if bad_arsenal_heights:
        failures.append(f"[{vp_name}] {route}: #complete-arsenal controls < 44px height: {bad_arsenal_heights[:4]}")

    status_txt = (page.locator("#arsenalCountStatus").inner_text() or "").strip()
    cards_cnt = page.locator("#arsenalCardsGrid .arsenal-card").count()
    if status_txt != "Showing 36 of 1009 items" or cards_cnt != 36:
        failures.append(f"[{vp_name}] {route}: expected 'Showing 36 of 1009 items' and 36 cards, got '{status_txt}' ({cards_cnt} cards)")

    more_btn = page.locator("#arsenalLoadMoreBtn").first
    if more_btn.count() == 1 and more_btn.is_visible():
        more_btn.click()
        page.wait_for_timeout(40)
        after_more = page.locator("#arsenalCardsGrid .arsenal-card").count()
        if after_more != 72:
            failures.append(f"[{vp_name}] {route}: clicking #arsenalLoadMoreBtn expected 72 cards, got {after_more}")

    gh_btn = page.locator("#arsenalKindTabs [data-arsenal-kind='Public GitHub Repo']").first
    if gh_btn.count() == 1:
        gh_btn.click()
        page.wait_for_timeout(40)
        gh_cards = page.locator("#arsenalCardsGrid .arsenal-card").count()
        if gh_cards != 30 or more_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: Public GitHub Repo filter expected 30 cards and hidden load-more, got {gh_cards}")

    all_kind_btn = page.locator("#arsenalKindTabs [data-arsenal-kind='all']").first
    if all_kind_btn.count() == 1:
        all_kind_btn.click()
        page.wait_for_timeout(40)


def audit_atelier_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise all 6 /atelier* exhibitions and verify non-blank <canvas> rendering."""
    page.wait_for_timeout(160)
    _check_non_blank_canvases(page, route, vp_name, failures)

    if route == "atelier/index.html":
        for cid in ("#atelierHeroCanvas", "#portalCanvas01", "#portalCanvas02", "#portalCanvas03", "#portalCanvas04", "#portalCanvas05"):
            if page.locator(cid).count() != 1:
                failures.append(f"[{vp_name}] {route}: missing {cid}")
        subj_btn = page.locator("[data-hero-subject='portrait']").first
        if subj_btn.count() > 0 and subj_btn.is_visible():
            before_tel = (page.locator("#atelierTelemetry").inner_text() or "").strip()
            subj_btn.click()
            page.wait_for_timeout(80)
            after_tel = (page.locator("#atelierTelemetry").inner_text() or "").strip()
            if before_tel == after_tel:
                failures.append(f"[{vp_name}] {route}: clicking portrait subject did not update #atelierTelemetry")
            roses_btn = page.locator("[data-hero-subject='roses']").first
            if roses_btn.count() > 0 and roses_btn.is_visible():
                roses_btn.click()
                page.wait_for_timeout(60)
        p_toggle = page.locator("[data-portal-toggle='0']").first
        if p_toggle.count() > 0 and p_toggle.is_visible():
            p_toggle.click()
            page.wait_for_timeout(50)
            p_toggle.click()
            page.wait_for_timeout(50)

    elif route == "atelier-sovereign/index.html":
        sweep_btn = page.locator("#sovereignSweepBtn").first
        reset_btn = page.locator("#sovereignResetBtn").first
        reign2 = page.locator("[data-reign='1']").first
        if sweep_btn.count() > 0 and sweep_btn.is_visible():
            sweep_btn.click()
            page.wait_for_timeout(100)
            pct_txt = (page.locator("#sovereignTearPct").inner_text() or "").strip()
            if pct_txt == "0%":
                failures.append(f"[{vp_name}] {route}: #sovereignSweepBtn did not advance #sovereignTearPct")
        if reign2.count() > 0 and reign2.is_visible():
            reign2.click()
            page.wait_for_timeout(80)
            kicker = (page.locator("#sovereignKicker").inner_text() or "").strip()
            if "II" not in kicker and "2" not in kicker:
                failures.append(f"[{vp_name}] {route}: [data-reign='1'] did not update #sovereignKicker ({kicker!r})")
            reign1 = page.locator("[data-reign='0']").first
            if reign1.count() > 0 and reign1.is_visible():
                reign1.click()
                page.wait_for_timeout(60)
        if reset_btn.count() > 0 and reset_btn.is_visible():
            reset_btn.click()
            page.wait_for_timeout(60)

    elif route == "atelier-lens/index.html":
        ch3 = page.locator("[data-lens-chapter='2']").first
        zoom_btn = page.locator("#lensZoomBtn").first
        if ch3.count() > 0 and ch3.is_visible():
            ch3.click()
            page.wait_for_timeout(80)
            kicker = (page.locator("#lensChapterKicker").inner_text() or "").strip()
            if "03" not in kicker:
                failures.append(f"[{vp_name}] {route}: [data-lens-chapter='2'] did not switch to Chapter 03 ({kicker!r})")
            ch1 = page.locator("[data-lens-chapter='0']").first
            if ch1.count() > 0 and ch1.is_visible():
                ch1.click()
                page.wait_for_timeout(60)
        if zoom_btn.count() > 0 and zoom_btn.is_visible():
            before_zoom = (zoom_btn.inner_text() or "").strip()
            zoom_btn.click()
            page.wait_for_timeout(60)
            after_zoom = (zoom_btn.inner_text() or "").strip()
            if before_zoom == after_zoom:
                failures.append(f"[{vp_name}] {route}: #lensZoomBtn did not toggle magnification")
            zoom_btn.click()
            page.wait_for_timeout(60)

    elif route == "atelier-forms/index.html":
        st3 = page.locator("[data-form-state='2']").first
        subj_roses = page.locator("[data-form-subject='roses']").first
        if st3.count() > 0 and st3.is_visible():
            st3.click()
            page.wait_for_timeout(80)
            kicker = (page.locator("#formsStateKicker").inner_text() or "").strip()
            if "03" not in kicker:
                failures.append(f"[{vp_name}] {route}: [data-form-state='2'] did not switch to Form 03 ({kicker!r})")
        if subj_roses.count() > 0 and subj_roses.is_visible():
            subj_roses.click()
            page.wait_for_timeout(80)
            tel = (page.locator("#formsTelemetry").inner_text() or "").strip().upper()
            if "ROSES" not in tel:
                failures.append(f"[{vp_name}] {route}: [data-form-subject='roses'] did not update #formsTelemetry ({tel!r})")
        st1 = page.locator("[data-form-state='0']").first
        subj_prisms = page.locator("[data-form-subject='prisms']").first
        if st1.count() > 0 and st1.is_visible():
            st1.click()
        if subj_prisms.count() > 0 and subj_prisms.is_visible():
            subj_prisms.click()
        page.wait_for_timeout(60)

    elif route == "atelier-vigil/index.html":
        sky_stars = page.locator("#vigilSkyNodes > *").count()
        if sky_stars != 9:
            failures.append(f"[{vp_name}] {route}: expected 9 Sister star nodes in #vigilSkyNodes, got {sky_stars}")
        lantern_btn = page.locator("#vigilLanternBtn").first
        if lantern_btn.count() > 0 and lantern_btn.is_visible():
            lantern_btn.click()
            page.wait_for_timeout(60)
            if lantern_btn.get_attribute("aria-pressed") != "true":
                failures.append(f"[{vp_name}] {route}: #vigilLanternBtn did not toggle aria-pressed='true'")
            lantern_btn.click()
            page.wait_for_timeout(60)
        quick_btns = page.locator("#vigilSisterQuickBar button")
        if quick_btns.count() == 9:
            quick_btns.nth(2).click()
            page.wait_for_timeout(60)
            quick_btns.nth(0).click()
            page.wait_for_timeout(50)
        else:
            failures.append(f"[{vp_name}] {route}: expected 9 buttons in #vigilSisterQuickBar, got {quick_btns.count()}")

    elif route == "atelier-woodcuts/index.html":
        wc_cards = page.locator("#wcGalleryGrid > *").count()
        if wc_cards != 15:
            failures.append(f"[{vp_name}] {route}: expected 15 woodcut cards in #wcGalleryGrid, got {wc_cards}")
        flora_btn = page.locator("[data-wc-filter='flora']").first
        all_btn = page.locator("[data-wc-filter='all']").first
        if flora_btn.count() > 0 and flora_btn.is_visible():
            flora_btn.click()
            page.wait_for_timeout(60)
            vis_cards = page.evaluate(
                "() => [...document.querySelectorAll('#wcGalleryGrid > *')].filter((el) => !el.hidden && getComputedStyle(el).display !== 'none').length"
            )
            if not (1 <= vis_cards < 15):
                failures.append(f"[{vp_name}] {route}: [data-wc-filter='flora'] expected 1..14 visible cards, got {vis_cards}")
            if all_btn.count() > 0 and all_btn.is_visible():
                all_btn.click()
                page.wait_for_timeout(60)
        folder2 = page.locator("[data-folder-idx='1']").first
        folder1 = page.locator("[data-folder-idx='0']").first
        if folder2.count() > 0 and folder2.is_visible():
            before_title = (page.locator("#wcFolderTitle").inner_text() or "").strip()
            folder2.click()
            page.wait_for_timeout(60)
            after_title = (page.locator("#wcFolderTitle").inner_text() or "").strip()
            if before_title == after_title:
                failures.append(f"[{vp_name}] {route}: [data-folder-idx='1'] did not update #wcFolderTitle")
            if folder1.count() > 0 and folder1.is_visible():
                folder1.click()
                page.wait_for_timeout(50)


def audit_portfolio_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /portfolio/ CVE filter tabs, SafeConvert bench + Quick Reset/Escape zeroization, and Hiring Dossier builder."""
    for req_sel in (
        "#pfCveTabs",
        "#pfCveCount",
        "#pfCveBody",
        "#pfSafeCategory",
        "#pfSafeInput",
        "#pfSafeQuickExitBtn",
        "#pfSafeResults",
        "#pfSafeStatus",
        "#pfRoleTrack",
        "#pfPacketFormat",
        "#pfHiringOrg",
        "#pfPreviewBadge",
        "#pfPacketOut",
        "#pfMailtoBtn",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")
            return

    expected_cve_filters = (
        ("critical-high", 4),
        ("auth-bypass", 2),
        ("hardening", 4),
        ("all", 10),
    )
    for cat_key, expected_rows in expected_cve_filters:
        tab_btn = page.locator(f"#pfCveTabs [data-cve-filter='{cat_key}']").first
        if tab_btn.count() < 1 or not tab_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing or hidden #pfCveTabs [data-cve-filter='{cat_key}']")
            continue
        tab_btn.click()
        page.wait_for_timeout(50)
        if tab_btn.get_attribute("aria-selected") != "true" or "is-active" not in (tab_btn.get_attribute("class") or ""):
            failures.append(f"[{vp_name}] {route}: CVE filter tab '{cat_key}' did not set aria-selected='true' / .is-active")
        vis_rows = page.locator("#pfCveBody .pf-cve-row:not([hidden])").count()
        if vis_rows != expected_rows:
            failures.append(f"[{vp_name}] {route}: CVE filter '{cat_key}' expected {expected_rows} visible rows, got {vis_rows}")
        count_txt = (page.locator("#pfCveCount").inner_text() or "").strip()
        if f"Showing {expected_rows} of 10" not in count_txt:
            failures.append(f"[{vp_name}] {route}: #pfCveCount mismatch for '{cat_key}': {count_txt!r}")

    safe_cat = page.locator("#pfSafeCategory").first
    safe_in = page.locator("#pfSafeInput").first
    reset_btn = page.locator("#pfSafeQuickExitBtn").first
    if safe_cat.is_visible() and safe_in.is_visible() and reset_btn.is_visible():
        safe_cat.select_option("temp")
        safe_in.fill("0")
        safe_in.dispatch_event("input")
        page.wait_for_timeout(50)
        conv_txt = (page.locator("#pfSafeResults").inner_text() or "").strip()
        if "32 deg F" not in conv_txt or "273.15 K" not in conv_txt:
            failures.append(f"[{vp_name}] {route}: SafeConvert 0 deg C conversion mismatch ({conv_txt!r})")
        reset_btn.click()
        page.wait_for_timeout(50)
        if safe_in.input_value() != "100" or safe_cat.input_value() != "length":
            failures.append(
                f"[{vp_name}] {route}: SafeConvert Quick Reset did not restore length/100 "
                f"(cat={safe_cat.input_value()!r}, val={safe_in.input_value()!r})"
            )
        status_txt = (page.locator("#pfSafeStatus").inner_text() or "").strip()
        if "Quick Reset complete" not in status_txt:
            failures.append(f"[{vp_name}] {route}: #pfSafeStatus did not confirm Quick Reset ({status_txt!r})")

        # Verify Escape key single-keystroke zeroization
        safe_cat.select_option("data")
        safe_in.fill("2048")
        safe_in.dispatch_event("input")
        page.wait_for_timeout(40)
        safe_in.press("Escape")
        page.wait_for_timeout(50)
        if safe_in.input_value() != "100" or safe_cat.input_value() != "length":
            failures.append(f"[{vp_name}] {route}: SafeConvert Escape key did not zeroize back to length/100")

    track_sel = page.locator("#pfRoleTrack").first
    fmt_sel = page.locator("#pfPacketFormat").first
    org_in = page.locator("#pfHiringOrg").first
    if track_sel.is_visible() and fmt_sel.is_visible() and org_in.is_visible():
        track_sel.select_option("vuln")
        org_in.fill("Security Architecture Committee")
        org_in.dispatch_event("input")
        fmt_sel.select_option("json")
        page.wait_for_timeout(60)
        raw_json = (page.locator("#pfPacketOut").inner_text() or "").strip()
        try:
            parsed = json.loads(raw_json)
            if (
                parsed.get("candidate") != "Nicholas Michael Kloster"
                or parsed.get("prepared_for") != "Security Architecture Committee"
                or "Vulnerability Researcher" not in (parsed.get("target_track") or "")
                or len(parsed.get("assigned_cves", [])) != 6
                or len(parsed.get("vendor_hardening_credits", [])) != 4
            ):
                failures.append(f"[{vp_name}] {route}: Hiring Dossier JSON manifest schema mismatch")
        except json.JSONDecodeError as exc:
            failures.append(f"[{vp_name}] {route}: Hiring Dossier invalid JSON: {exc}")

        mailto_href = page.locator("#pfMailtoBtn").first.get_attribute("href") or ""
        if "Security%20Architecture%20Committee" not in mailto_href:
            failures.append(f"[{vp_name}] {route}: #pfMailtoBtn href did not encode #pfHiringOrg ({mailto_href!r})")

        track_sel.select_option("ai")
        org_in.fill("")
        org_in.dispatch_event("input")
        fmt_sel.select_option("text")
        page.wait_for_timeout(60)
        raw_txt = (page.locator("#pfPacketOut").inner_text() or "").strip()
        for expected_token in (
            "CANDIDATE BRIEF: NICHOLAS MICHAEL KLOSTER",
            "AI Safety",
            "EXECUTIVE SUMMARY",
            "NO-DECEPTION PUBLIC RECORD DISCLOSURE",
        ):
            if expected_token not in raw_txt:
                failures.append(f"[{vp_name}] {route}: Hiring Dossier text output missing {expected_token!r}")

        track_sel.select_option("all")
        page.wait_for_timeout(40)


def audit_papers_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    """Exercise /papers/ 12-monograph domain tabs, search filter, reader selection, domain SVG pipeline, and BibTeX generation."""
    for req_sel in (
        "#ppDomainTabs",
        "#ppMatchCount",
        "#ppSearchInput",
        "#ppCatalogList",
        "#paperReaderPanel",
        "#ppReaderCode",
        "#ppReaderTitle",
        "#ppPipelineSvg",
        "#ppPipelineDomainBadge",
        "#ppBibtexOut",
        "#ppReaderBenchLink",
    ):
        if page.locator(req_sel).count() < 1:
            failures.append(f"[{vp_name}] {route}: missing {req_sel}")
            return

    if page.locator("#ppCatalogList .pp-paper-card").count() != 12:
        failures.append(f"[{vp_name}] {route}: expected 12 monograph cards in #ppCatalogList")

    expected_domains = (
        ("binary", 5, "BINARY & SYMBOLIC"),
        ("epistemic", 4, "EPISTEMIC & AI SAFETY"),
        ("systems", 2, "CONCURRENCY & CRYPTO"),
        ("embodied", 1, "HARDWARE & OPTICS"),
        ("all", 12, None),
    )
    for cat_key, expected_cnt, expected_badge in expected_domains:
        tab_btn = page.locator(f"#ppDomainTabs [data-paper-cat='{cat_key}']").first
        if tab_btn.count() < 1 or not tab_btn.is_visible():
            failures.append(f"[{vp_name}] {route}: missing or hidden #ppDomainTabs [data-paper-cat='{cat_key}']")
            continue
        tab_btn.click()
        page.wait_for_timeout(50)
        if tab_btn.get_attribute("aria-selected") != "true" or "is-active" not in (tab_btn.get_attribute("class") or ""):
            failures.append(f"[{vp_name}] {route}: domain tab '{cat_key}' did not activate")
        vis_cnt = page.locator("#ppCatalogList .pp-paper-card:not([hidden])").count()
        if vis_cnt != expected_cnt:
            failures.append(f"[{vp_name}] {route}: domain '{cat_key}' expected {expected_cnt} visible monographs, got {vis_cnt}")
        match_txt = (page.locator("#ppMatchCount").inner_text() or "").strip()
        if f"Showing {expected_cnt} of 12" not in match_txt:
            failures.append(f"[{vp_name}] {route}: #ppMatchCount mismatch for '{cat_key}': {match_txt!r}")
        if expected_badge is not None:
            pipe_dom = page.locator("#ppPipelineSvg").first.get_attribute("data-pipe-domain")
            badge_txt = (page.locator("#ppPipelineDomainBadge").inner_text() or "").strip()
            if pipe_dom != cat_key or expected_badge not in badge_txt:
                failures.append(
                    f"[{vp_name}] {route}: domain '{cat_key}' did not update #ppPipelineSvg "
                    f"(data-pipe-domain={pipe_dom!r}, badge={badge_txt!r})"
                )

    # Search filter + clear button
    search_in = page.locator("#ppSearchInput").first
    clear_btn = page.locator("#ppClearBtn").first
    if search_in.is_visible():
        search_in.fill("BEAM IFF")
        search_in.dispatch_event("input")
        page.wait_for_timeout(50)
        vis_search = page.locator("#ppCatalogList .pp-paper-card:not([hidden])").count()
        if vis_search != 1:
            failures.append(f"[{vp_name}] {route}: search 'BEAM IFF' expected 1 visible monograph, got {vis_search}")
        if clear_btn.count() > 0 and clear_btn.is_visible():
            clear_btn.click()
        else:
            search_in.fill("")
            search_in.dispatch_event("input")
        page.wait_for_timeout(50)
        if page.locator("#ppCatalogList .pp-paper-card:not([hidden])").count() != 12:
            failures.append(f"[{vp_name}] {route}: clearing search did not restore 12 monographs")

    # Select NR-2026-07 (Lock-Free CAS) and verify Reader Title, BibTeX, Paired Workbench & Pipeline SVG
    cas_btn = page.locator("#ppCatalogList [data-open-paper='NR-2026-07']").first
    if cas_btn.count() < 1 or not cas_btn.is_visible():
        failures.append(f"[{vp_name}] {route}: missing or hidden [data-open-paper='NR-2026-07']")
    else:
        cas_btn.click()
        page.wait_for_timeout(60)
        reader_code = (page.locator("#ppReaderCode").inner_text() or "").strip()
        reader_title = (page.locator("#ppReaderTitle").inner_text() or "").strip()
        bib_txt = (page.locator("#ppBibtexOut").inner_text() or "").strip()
        bench_href = page.locator("#ppReaderBenchLink").first.get_attribute("href") or ""
        pipe_dom = page.locator("#ppPipelineSvg").first.get_attribute("data-pipe-domain")
        if (
            "NR-2026-07" not in reader_code
            or "Two-Layer Lock-Free Probabilistic + Atomic CAS Deduplication at Scale" not in reader_title
            or "kloster2026lockfree" not in bib_txt
            or "NR-2026-07" not in bib_txt
            or "edge-stack/index.html" not in bench_href
            or pipe_dom != "systems"
        ):
            failures.append(
                f"[{vp_name}] {route}: selecting NR-2026-07 did not update reader/BibTeX/pipeline "
                f"(title={reader_title!r}, pipe={pipe_dom!r})"
            )

    # Restore default NR-2026-01 selection
    first_btn = page.locator("#ppCatalogList [data-open-paper='NR-2026-01']").first
    if first_btn.count() > 0 and first_btn.is_visible():
        first_btn.click()
        page.wait_for_timeout(50)


def audit_desktop_interactions(page, route: str, vp_name: str, failures: list[str]) -> None:
    if route == "index.html":
        for req_id in (
            "#top", "#heroHeading", "#productStage", "#stageProductTabs",
            "#stagePaneBinary", "#decisionDemo", "#decisionDemoBtns",
            "#decisionVisual", "#decisionBadge", "#decisionTakeaway",
            "#stagePaneAutonomy", "#products", "#interactive-labs",
            "#values", "#firewallStepper", "#invariantsGrid", "#buy", "#homeBriefForm",
        ):
            if page.locator(req_id).count() < 1:
                failures.append(f"[{vp_name}] {route}: missing {req_id}")
        for legacy_id in ("#atauSandbox", "#atauBarCanvas", "#atauTau", "#mineral-edition"):
            if page.locator(legacy_id).count() > 0:
                failures.append(f"[{vp_name}] {route}: legacy element {legacy_id} must be removed")

        # Exercise 3-tab Verification Stage (#stageProductTabs)
        bin_tab = page.locator("#stageTabBinary").first
        zoe_tab = page.locator("#stageTabZoe").first
        au_tab = page.locator("#stageTabAutonomy").first
        check_tab_group(page, "#stageBinaryTargets button[role='tab']", route, vp_name, "stageBinaryTargets", failures)
        check_tab_group(page, "#stageGemSteps button[role='tab']", route, vp_name, "stageGemSteps", failures)

        if zoe_tab.is_visible() and au_tab.is_visible() and bin_tab.is_visible():
            zoe_tab.click()
            page.wait_for_timeout(80)
            if not page.locator("#decisionDemo").is_visible() or page.locator("#stagePaneBinary").is_visible():
                failures.append(f"[{vp_name}] {route}: #stageTabZoe did not activate #decisionDemo")
            au_tab.click()
            page.wait_for_timeout(80)
            if not page.locator("#stagePaneAutonomy").is_visible() or page.locator("#decisionDemo").is_visible():
                failures.append(f"[{vp_name}] {route}: #stageTabAutonomy did not activate #stagePaneAutonomy")
            check_tab_group(page, "#stageKernelVectors button[role='tab']", route, vp_name, "stageKernelVectors", failures)
            bin_tab.click()
            page.wait_for_timeout(80)
            if not page.locator("#stagePaneBinary").is_visible():
                failures.append(f"[{vp_name}] {route}: #stageTabBinary did not restore #stagePaneBinary")

        # Exercise 4-Gate Epistemic Firewall stepper (#firewallStepperTabs)
        check_tab_group(page, "#firewallStepperTabs button[role='tab']", route, vp_name, "firewallStepperTabs", failures)
        m_gate = page.locator("#firewallStepperTabs [data-firewall-gate='measure']").first
        if m_gate.count() > 0 and m_gate.is_visible():
            m_gate.click()
            page.wait_for_timeout(50)

        # Exercise 30-second offline Executive Brief builder (#homeBriefForm)
        brief_submit = page.locator("#homeBriefForm button[type='submit']").first
        if brief_submit.count() > 0 and brief_submit.is_visible():
            brief_submit.click()
            page.wait_for_timeout(80)
            if not page.locator("#homeBriefOutputWrap").is_visible():
                failures.append(f"[{vp_name}] {route}: submitting #homeBriefForm did not reveal #homeBriefOutputWrap")
            elif len((page.locator("#homeBriefOut").inner_text() or "").strip()) < 40:
                failures.append(f"[{vp_name}] {route}: #homeBriefOut empty after submitting #homeBriefForm")

    elif route == "zoe/index.html":
        if page.locator("#zoeTauRange").count() > 0:
            failures.append(f"[{vp_name}] {route}: legacy #zoeTauRange slider must be removed")
        check_tab_group(page, "#zoeThreadList button[role='tab']", route, vp_name, "zoeThreadList", failures)
        check_tab_group(page, "#zoeCapabilityTabs button[role='tab']", route, vp_name, "zoeCapabilityTabs", failures)

        strictness_cases = [
            ("lenient", "Lenient (broad)"),
            ("strict", "Strict (high bar)"),
            ("standard", "Standard (balanced)"),
        ]
        for s_key, expected_val in strictness_cases:
            s_btn = page.locator(f"#zoeStrictnessTabs [data-strictness='{s_key}']").first
            if s_btn.count() < 1 or not s_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: missing #zoeStrictnessTabs [data-strictness='{s_key}']")
                continue
            s_btn.click()
            page.wait_for_timeout(60)
            actual_val = (page.locator("#zoeStrictnessVal").first.inner_text() or "").strip()
            if actual_val != expected_val:
                failures.append(
                    f"[{vp_name}] {route}: clicking data-strictness='{s_key}' set #zoeStrictnessVal to {actual_val!r}, expected {expected_val!r}"
                )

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

        audit_zoe_studio_widgets(page, route, vp_name, failures)

    elif route == "slides/index.html":
        audit_slides_widgets(page, route, vp_name, failures)

    elif route == "autonomy-lab/index.html":
        audit_autonomy_lab_widgets(page, route, vp_name, failures)

    elif route == "tomography-arena/index.html":
        audit_tomography_arena_widgets(page, route, vp_name, failures)

    elif route == "poetic-resonance/index.html":
        audit_poetic_resonance_widgets(page, route, vp_name, failures)

    elif route == "gam1-biomechanics/index.html":
        audit_gam1_biomechanics_widgets(page, route, vp_name, failures)

    elif route == "edge-stack/index.html":
        audit_edge_stack_widgets(page, route, vp_name, failures)

    elif route == "am1-vessel/index.html":
        audit_am1_vessel_widgets(page, route, vp_name, failures)

    elif route == "autonomy64/index.html":
        audit_autonomy64_widgets(page, route, vp_name, failures)

    elif route == "universal-kernel/index.html":
        audit_universal_kernel_widgets(page, route, vp_name, failures)

    elif route == "gem1986/index.html":
        audit_gem1986_widgets(page, route, vp_name, failures)

    elif route == "blueprint/index.html":
        audit_blueprint_widgets(page, route, vp_name, failures)

    elif route == "zoe-identity/index.html":
        audit_zoe_identity_widgets(page, route, vp_name, failures)

    elif route == "unified-architecture/index.html":
        audit_unified_architecture_widgets(page, route, vp_name, failures)

    elif route == "research-universe/index.html":
        audit_research_universe_widgets(page, route, vp_name, failures)

    elif route == "aza-studio-v3/index.html":
        audit_aza_studio_v3_widgets(page, route, vp_name, failures)

    elif route == "ablation/index.html":
        audit_ablation_widgets(page, route, vp_name, failures)

    elif route == "ablation-v3/index.html":
        audit_ablation_v3_widgets(page, route, vp_name, failures)

    elif route == "buy/index.html":
        expected_status = "OPEN ACCESS \u00b7 SHA-384 VERIFIED"
        initial_total = (page.locator("#buyTotalOut").inner_text() or "").strip()
        if initial_total != expected_status:
            failures.append(f"[{vp_name}] {route}: expected default #buyTotalOut {expected_status!r}, got {initial_total!r}")
        seats_input = page.locator("#buySeatsInput").first
        if seats_input.count() < 1 or not seats_input.is_visible():
            failures.append(f"[{vp_name}] {route}: missing or hidden #buySeatsInput")
        else:
            seats_input.fill("2")
            seats_input.dispatch_event("input")
            page.wait_for_timeout(80)
            updated_total = (page.locator("#buyTotalOut").inner_text() or "").strip()
            if updated_total != expected_status:
                failures.append(f"[{vp_name}] {route}: expected #buyTotalOut {expected_status!r}, got {updated_total!r}")
            order_text = page.locator("#buyOrderJsonOut").inner_text()
            if "$" in order_text:
                failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut must contain zero '$' price strings")
            try:
                parsed = json.loads(order_text)
                if parsed.get("contract") != "nuclide-open-environment-manifest/v1":
                    failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut contract mismatch: {parsed.get('contract')!r}")
                if parsed.get("nodes") != 2 or "pricing_usd" in parsed:
                    failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut expected nodes=2 and zero pricing_usd")
            except json.JSONDecodeError as exc:
                failures.append(f"[{vp_name}] {route}: #buyOrderJsonOut invalid JSON: {exc}")

            # Verify Zoe Atelier 1-node dedicated topology inside 2-node unified setup
            atelier_btn = page.locator("#buyZoeGrid [data-zoe-tier='tier-zoe-atelier']").first
            if atelier_btn.count() < 1 or not atelier_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: missing or hidden [data-zoe-tier='tier-zoe-atelier']")
            else:
                atelier_btn.click()
                page.wait_for_timeout(60)
                summary_text = (page.locator("#buySummaryList").inner_text() or "").strip()
                if "Zoe Atelier (1 node)" not in summary_text:
                    failures.append(f"[{vp_name}] {route}: #buySummaryList missing 'Zoe Atelier (1 node)'")
                pro_btn = page.locator("#buyZoeGrid [data-zoe-tier='tier-zoe-partner-pro']").first
                if pro_btn.count() < 1:
                    failures.append(f"[{vp_name}] {route}: missing [data-zoe-tier='tier-zoe-partner-pro']")
                else:
                    pro_btn.click()
                    page.wait_for_timeout(60)

            seats_input.fill("1")
            seats_input.dispatch_event("input")
            page.wait_for_timeout(60)

        check_tab_group(page, "#buyTrackTabs button[role='tab']", route, vp_name, "buyTrackTabs", failures)

        # Exercise 4th Autonomy Instrumentation & Kits track
        au_tab = page.locator("#buyTrackTabs button[data-track='autonomy']").first
        if au_tab.count() < 1 or not au_tab.is_visible():
            failures.append(f"[{vp_name}] {route}: missing or hidden #buyTrackTabs [data-track='autonomy']")
        else:
            au_tab.click()
            page.wait_for_timeout(70)
            if not page.locator("#buyAutonomyPanel").is_visible():
                failures.append(f"[{vp_name}] {route}: #buyAutonomyPanel failed to display on autonomy track")
            au_total = (page.locator("#buyTotalOut").inner_text() or "").strip()
            if au_total != expected_status:
                failures.append(f"[{vp_name}] {route}: expected autonomy #buyTotalOut {expected_status!r}, got {au_total!r}")
            lab_btn = page.locator("#buyAutonomyGrid [data-autonomy-tier='tier-autonomy-lab']").first
            if lab_btn.count() < 1 or not lab_btn.is_visible():
                failures.append(f"[{vp_name}] {route}: missing [data-autonomy-tier='tier-autonomy-lab']")
            else:
                lab_btn.click()
                page.wait_for_timeout(60)
                if not page.locator("#buySeatsInput").first.is_disabled():
                    failures.append(f"[{vp_name}] {route}: tier-autonomy-lab must lock #buySeatsInput")
            edge_btn = page.locator("#buyAutonomyGrid [data-autonomy-tier='tier-autonomy-edge-pro']").first
            if edge_btn.count() > 0:
                edge_btn.click()
                page.wait_for_timeout(60)

        bundle_tab = page.locator("#buyTrackTabs button[data-track='bundle']").first
        if bundle_tab.count() < 1 or not bundle_tab.is_visible():
            failures.append(f"[{vp_name}] {route}: missing or hidden #buyTrackTabs [data-track='bundle']")
        else:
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

    elif route == "labs/index.html":
        audit_labs_widgets(page, route, vp_name, failures)

    elif route == "portfolio/index.html":
        audit_portfolio_widgets(page, route, vp_name, failures)

    elif route == "papers/index.html":
        audit_papers_widgets(page, route, vp_name, failures)

    elif route == "word-uniqueness/index.html":
        audit_word_uniqueness_widgets(page, route, vp_name, failures)

    elif route == "collected-poems/index.html":
        audit_collected_poems_widgets(page, route, vp_name, failures)

    elif route == "downloads/index.html":
        audit_downloads_widgets(page, route, vp_name, failures)

    elif route.startswith("atelier"):
        audit_atelier_widgets(page, route, vp_name, failures)


def audit_word_uniqueness_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    score_txt = (page.locator("#wuScoreOut").inner_text() or "").strip()
    if not score_txt.isdigit() or int(score_txt) <= 0:
        failures.append(f"[{vp_name}] {route}: expected positive #wuScoreOut on boot, got {score_txt!r}")
    metrics_btn = page.locator("#wuModeMetrics")
    if metrics_btn.count() > 0:
        metrics_btn.click()
        page.wait_for_timeout(50)
        if page.locator("#wuMetricsTbody tr").count() < 8:
            failures.append(f"[{vp_name}] {route}: expected >= 8 rows in #wuMetricsTbody")
    cmp_btn = page.locator("#wuCompareBtn")
    if cmp_btn.count() > 0:
        cmp_btn.click()
        page.wait_for_timeout(50)
        cmp_out = (page.locator("#wuCompareSummary").inner_text() or "").strip()
        if "Draft A:" not in cmp_out or "Draft B:" not in cmp_out:
            failures.append(f"[{vp_name}] {route}: #wuCompareSummary did not render A/B delta: {cmp_out!r}")


def audit_collected_poems_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    book_rows = page.locator("#cpBooksTbody tr").count()
    if book_rows != 15:
        failures.append(f"[{vp_name}] {route}: expected 15 rows in #cpBooksTbody, got {book_rows}")
    poem_body = (page.locator("#cpActivePoemBody").inner_text() or "").strip()
    if len(poem_body) < 20:
        failures.append(f"[{vp_name}] {route}: #cpActivePoemBody failed to render poem text")
    next_btn = page.locator("#cpNextPoemBtn")
    if next_btn.count() > 0:
        t1 = (page.locator("#cpActiveTitle").inner_text() or "").strip()
        next_btn.click()
        page.wait_for_timeout(50)
        t2 = (page.locator("#cpActiveTitle").inner_text() or "").strip()
        if not t2 or t2 == t1:
            failures.append(f"[{vp_name}] {route}: #cpNextPoemBtn did not advance active poem ({t1!r} -> {t2!r})")


def audit_downloads_widgets(page, route: str, vp_name: str, failures: list[str]) -> None:
    for card_sel, asset_sub in (
        ("#dl-ablation-gem", "releases/download/v2.95.0/forall.py"),
        ("#dl-zoe-gem-os", "releases/download/v1.0.0/zoe-gem-os.iso"),
        ("#dl-frontier-os", "releases/download/v1.0.0/zoe-frontier-os-v1.0.0.tar.gz"),
        ("#dl-zoe-desktop", "releases/download/v0.9.6-beta/zoe-desktop-v0.9.6-linux.tar.gz"),
    ):
        if page.locator(card_sel).count() != 1:
            failures.append(f"[{vp_name}] {route}: missing flagship installer card {card_sel}")
        if page.locator(f"{card_sel} a[href*='{asset_sub}']").count() < 1:
            failures.append(f"[{vp_name}] {route}: {card_sel} missing release link containing {asset_sub}")

    book_opts = page.locator("#dlBookSelect option").count()
    if book_opts != 15:
        failures.append(f"[{vp_name}] {route}: expected 15 book options in #dlBookSelect, got {book_opts}")
    paper_cards = page.locator("#dlPapersGrid .dl-paper-card").count()
    if paper_cards != 12:
        failures.append(f"[{vp_name}] {route}: expected 12 paper cards in #dlPapersGrid, got {paper_cards}")
    repo_cards = page.locator("#dlReposGrid .dl-repo-card").count()
    if repo_cards != 30:
        failures.append(f"[{vp_name}] {route}: expected 30 repo cards in #dlReposGrid, got {repo_cards}")

    check_tab_group(page, "#dlRepoTabs button[role='tab']", route, vp_name, "dlRepoTabs", failures)
    all_tab = page.locator("#dlRepoTabs button[data-repo-cat='all']").first
    if all_tab.count() > 0:
        all_tab.click()
        page.wait_for_timeout(40)

    search_in = page.locator("#dlRepoSearch").first
    if search_in.count() > 0:
        search_in.fill("nuclide-cryptogate")
        page.wait_for_timeout(50)
        count_txt = (page.locator("#dlRepoCount").inner_text() or "").strip()
        if count_txt != "Showing 1 of 30 repositories":
            failures.append(f"[{vp_name}] {route}: expected 'Showing 1 of 30 repositories', got {count_txt!r}")
        search_in.press("Escape")
        page.wait_for_timeout(50)
        reset_txt = (page.locator("#dlRepoCount").inner_text() or "").strip()
        if reset_txt != "Showing 30 of 30 repositories":
            failures.append(f"[{vp_name}] {route}: Escape did not reset #dlRepoCount, got {reset_txt!r}")

    dl_btn = page.locator("[data-dl-action='word-uniqueness-html']").first
    if dl_btn.count() > 0:
        dl_btn.click()
        page.wait_for_timeout(60)
        banner_txt = (page.locator("#dlStatusBanner").inner_text() or "").strip()
        if "word-uniqueness-offline.html" not in banner_txt:
            failures.append(f"[{vp_name}] {route}: #dlStatusBanner did not confirm word-uniqueness-offline.html download: {banner_txt!r}")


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
                    const h1El = document.getElementById("heroHeading") || document.querySelector("h1");
                    const h1Text = h1El ? h1El.innerText.trim() : "";
                    const bodyText = document.body ? document.body.innerText : "";
                    const portraitImg = document.querySelector('img[src*="zoe-official-portrait.jpg"]');
                    const hasAtelierPlates = document.querySelectorAll('script[src*="atelier-plates"]').length > 0;
                    const hasLabsLink = document.querySelectorAll('a[href*="./labs/index.html"]').length > 0;
                    const hasAtelierLink = document.querySelectorAll('a[href*="./atelier/index.html"]').length > 0;
                    return {
                        hasCalmH1: h1Text.length >= 20,
                        hasCoreCopy: bodyText.includes("Creative Intelligence") && bodyText.includes("Creative Director") && bodyText.includes("37+ ISA") && bodyText.includes("No Deception") && bodyText.includes("Nicholas Michael Kloster"),
                        hasPriceTag: /\\$[0-9]/.test(bodyText),
                        hasPersonalName: /zoe\\s+ruth\\s+kloster|nicholaskloster2|n15647931|github\\.com\\/Nicholas-Kloster\\b|Kloster-Cubed\\.docx|\\/home\\/cowboy\\/poetry-archive/i.test(bodyText),
                        hasAtelierPlates,
                        hasLabsLink,
                        hasAtelierLink,
                        portraitFound: Boolean(portraitImg),
                        portraitLoaded: Boolean(portraitImg && portraitImg.complete && portraitImg.naturalWidth > 0)
                    };
                }"""
            )
            if not home_check["hasCalmH1"]:
                failures.append(f"[{vp_name}] {route}: <h1>#heroHeading missing or empty")
            if not home_check["hasCoreCopy"]:
                failures.append(f"[{vp_name}] {route}: missing Creative Intelligence / Creative Director / 37+ ISA / No Deception / Founder copy")
            if home_check["hasPriceTag"]:
                failures.append(f"[{vp_name}] {route}: '$' price tag detected in visible homepage text")
            if home_check["hasPersonalName"]:
                failures.append(f"[{vp_name}] {route}: personal name detected in visible text")
            if home_check["hasAtelierPlates"]:
                failures.append(f"[{vp_name}] {route}: index.html must NOT load atelier-plates.js")
            if not home_check["hasLabsLink"] or not home_check["hasAtelierLink"]:
                failures.append(f"[{vp_name}] {route}: index.html must link to ./labs/index.html and ./atelier/index.html")
            if not home_check["portraitFound"] or not home_check["portraitLoaded"]:
                failures.append(
                    f"[{vp_name}] {route}: ./assets/zoe-official-portrait.jpg failed to load "
                    f"(found={home_check['portraitFound']}, loaded={home_check['portraitLoaded']})"
                )
        elif route.startswith("atelier"):
            _check_non_blank_canvases(page, route, vp_name, failures)

        if vp_w >= 1024:
            desktop_nav = page.locator(".ns-desktop-nav").first
            mobile_btn = page.locator("#nsMobileMenuBtn").first
            if not desktop_nav.is_visible():
                failures.append(f"[{vp_name}] {route}: .ns-desktop-nav must be visible at {vp_w}px")
            else:
                nav_wrap_check = page.evaluate(
                    """() => {
                        const links = [...document.querySelectorAll('#nuclideSplitBar .ns-desktop-nav .ns-link')];
                        const bar = document.getElementById('nuclideSplitBar');
                        const tops = new Set(links.map((a) => Math.round(a.getBoundingClientRect().top)));
                        const badHeights = links.filter((a) => a.getBoundingClientRect().height < 43.5).map((a) => a.textContent);
                        return {
                            count: links.length,
                            topsCount: tops.size,
                            badHeights,
                            overflow: bar ? bar.scrollWidth > window.innerWidth : false
                        };
                    }"""
                )
                if nav_wrap_check["topsCount"] > 1:
                    failures.append(f"[{vp_name}] {route}: desktop nav wrapped onto {nav_wrap_check['topsCount']} rows")
                if nav_wrap_check["badHeights"]:
                    failures.append(f"[{vp_name}] {route}: desktop nav links < 44px height: {nav_wrap_check['badHeights']}")
                if nav_wrap_check["overflow"]:
                    failures.append(f"[{vp_name}] {route}: desktop nav bar overflows viewport width {vp_w}px")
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
                    settle_transitions(page)
                    toggled_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
                    if toggled_theme == initial_theme:
                        failures.append(f"[{vp_name}] {route}: theme toggle did not change data-theme from {initial_theme}")
                    btn.click()
                    settle_transitions(page)
                    restored_theme = page.evaluate("() => document.body.getAttribute('data-theme')")
                    if restored_theme != initial_theme:
                        failures.append(f"[{vp_name}] {route}: theme toggle did not restore {initial_theme} (got {restored_theme})")

            check_ux_craft_and_rule_of_one(page, route, vp_name, failures)
            if vp_name == "desktop":
                audit_desktop_interactions(page, route, vp_name, failures)
                audit_toggled_panels_in_both_themes(page, route, vp_name, failures)
            else:
                for theme in ("nocturnal", "vellum"):
                    apply_theme(page, theme)
                    check_wcag_contrast(page, route, vp_name, theme, failures, root_selector=None, context_label=f"{vp_name}-page")
                    if route not in JARGON_SKIP_ROUTES:
                        check_rendered_jargon(page, route, vp_name, theme, failures)
                apply_theme(page, "nocturnal")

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

            check_ux_craft_and_rule_of_one(page, route, vp_name, failures)
            for theme in ("nocturnal", "vellum"):
                apply_theme(page, theme)
                check_wcag_contrast(page, route, vp_name, theme, failures, root_selector=None, context_label=f"{vp_name}-page")
                if route not in JARGON_SKIP_ROUTES:
                    check_rendered_jargon(page, route, vp_name, theme, failures)
            apply_theme(page, "nocturnal")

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


def audit_zoe_file_protocol(browser) -> list[str]:
    """Verify file:///.../zoe/index.html runs Storyboard + Extractor + Director across desktop & narrow in both themes."""
    failures: list[str] = []
    file_url = (REPO_ROOT / "zoe" / "index.html").resolve().as_uri()

    for vp_name, vp_w, vp_h in (("file://-desktop", 1440, 900), ("file://-narrow", 375, 812)):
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
        console_errors: list[str] = []
        page_errors: list[str] = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        try:
            page.goto(file_url, wait_until="load", timeout=20000)
            page.wait_for_timeout(200)
            check_ux_craft_and_rule_of_one(page, "zoe/index.html", vp_name, failures)
            for theme in ("nocturnal", "vellum"):
                apply_theme(page, theme)
                check_wcag_contrast(page, "zoe/index.html", vp_name, theme, failures, root_selector=None, context_label="file-page")
            apply_theme(page, "nocturnal")
            if vp_name == "file://-desktop":
                audit_zoe_studio_widgets(page, "zoe/index.html", vp_name, failures)
            csp_violations = page.evaluate("() => window.__cspViolations || []")
            if csp_violations:
                failures.append(f"[{vp_name}] zoe/index.html: CSP violations: {csp_violations}")
            if console_errors:
                failures.append(f"[{vp_name}] zoe/index.html: console errors: {console_errors}")
            if page_errors:
                failures.append(f"[{vp_name}] zoe/index.html: page errors: {page_errors}")
        finally:
            context.close()
    return failures


def audit_slides_file_protocol(browser) -> list[str]:
    """Verify file:///.../slides/index.html works offline across desktop (1440x900) & narrow (375x812) in both themes."""
    failures: list[str] = []
    file_url = (REPO_ROOT / "slides" / "index.html").resolve().as_uri()

    for vp_name, vp_w, vp_h in (("file://-desktop", 1440, 900), ("file://-narrow", 375, 812)):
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
        console_errors: list[str] = []
        page_errors: list[str] = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        try:
            page.goto(file_url, wait_until="load", timeout=20000)
            page.wait_for_timeout(200)
            overflow = page.evaluate(
                "() => document.documentElement.scrollWidth > window.innerWidth || (document.body && document.body.scrollWidth > window.innerWidth)"
            )
            if overflow:
                failures.append(f"[{vp_name}] slides/index.html: horizontal overflow")
            check_ux_craft_and_rule_of_one(page, "slides/index.html", vp_name, failures)
            if vp_name == "file://-desktop":
                audit_slides_widgets(page, "slides/index.html", vp_name, failures)
            for theme in ("nocturnal", "vellum"):
                apply_theme(page, theme)
                check_wcag_contrast(page, "slides/index.html", vp_name, theme, failures, root_selector=None, context_label="file-page")
                check_rendered_jargon(page, "slides/index.html", vp_name, theme, failures)
            apply_theme(page, "nocturnal")
            csp_violations = page.evaluate("() => window.__cspViolations || []")
            if csp_violations:
                failures.append(f"[{vp_name}] slides/index.html: CSP violations: {csp_violations}")
            if console_errors:
                failures.append(f"[{vp_name}] slides/index.html: console errors: {console_errors}")
            if page_errors:
                failures.append(f"[{vp_name}] slides/index.html: page errors: {page_errors}")
        finally:
            context.close()
    return failures


def audit_autonomy_lab_file_protocol(browser) -> list[str]:
    """Verify file:///.../autonomy-lab/index.html works offline across desktop (1440x900) & narrow (375x812) in both themes."""
    failures: list[str] = []
    file_url = (REPO_ROOT / "autonomy-lab" / "index.html").resolve().as_uri()

    for vp_name, vp_w, vp_h in (("file://-desktop", 1440, 900), ("file://-narrow", 375, 812)):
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
        console_errors: list[str] = []
        page_errors: list[str] = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        try:
            page.goto(file_url, wait_until="load", timeout=20000)
            page.wait_for_timeout(200)
            badge_txt = (page.locator("#data-source-badge").inner_text() or "").strip()
            if "Offline file:// Parity" not in badge_txt:
                failures.append(
                    f"[{vp_name}] autonomy-lab/index.html: expected #data-source-badge 'Offline file:// Parity', got {badge_txt!r}"
                )
            overflow = page.evaluate(
                "() => document.documentElement.scrollWidth > window.innerWidth || (document.body && document.body.scrollWidth > window.innerWidth)"
            )
            if overflow:
                failures.append(f"[{vp_name}] autonomy-lab/index.html: horizontal overflow")
            check_ux_craft_and_rule_of_one(page, "autonomy-lab/index.html", vp_name, failures)
            if vp_name == "file://-desktop":
                audit_autonomy_lab_widgets(page, "autonomy-lab/index.html", vp_name, failures)
            for theme in ("nocturnal", "vellum"):
                apply_theme(page, theme)
                check_wcag_contrast(
                    page,
                    "autonomy-lab/index.html",
                    vp_name,
                    theme,
                    failures,
                    root_selector=None,
                    context_label="file-page",
                )
            apply_theme(page, "nocturnal")
            csp_violations = page.evaluate("() => window.__cspViolations || []")
            if csp_violations:
                failures.append(f"[{vp_name}] autonomy-lab/index.html: CSP violations: {csp_violations}")
            if console_errors:
                failures.append(f"[{vp_name}] autonomy-lab/index.html: console errors: {console_errors}")
            if page_errors:
                failures.append(f"[{vp_name}] autonomy-lab/index.html: page errors: {page_errors}")
        finally:
            context.close()
    return failures


def audit_wave2_file_protocol(browser, route: str, widget_auditor) -> list[str]:
    """Verify file:///.../<route> works offline across desktop (1440x900) & narrow (375x812) in both themes."""
    failures: list[str] = []
    file_url = (REPO_ROOT / route).resolve().as_uri()

    for vp_name, vp_w, vp_h in (("file://-desktop", 1440, 900), ("file://-narrow", 375, 812)):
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
        console_errors: list[str] = []
        page_errors: list[str] = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        try:
            page.goto(file_url, wait_until="load", timeout=20000)
            page.wait_for_timeout(200)
            if route == "tomography-arena/index.html":
                badge_txt = (page.locator("#data-source-badge").inner_text() or "").strip()
                if "Offline file:// Parity" not in badge_txt:
                    failures.append(
                        f"[{vp_name}] {route}: expected #data-source-badge 'Offline file:// Parity', got {badge_txt!r}"
                    )
            overflow = page.evaluate(
                "() => document.documentElement.scrollWidth > window.innerWidth || (document.body && document.body.scrollWidth > window.innerWidth)"
            )
            if overflow:
                failures.append(f"[{vp_name}] {route}: horizontal overflow")
            check_ux_craft_and_rule_of_one(page, route, vp_name, failures)
            if vp_name == "file://-desktop":
                widget_auditor(page, route, vp_name, failures)
            for theme in ("nocturnal", "vellum"):
                apply_theme(page, theme)
                check_wcag_contrast(
                    page,
                    route,
                    vp_name,
                    theme,
                    failures,
                    root_selector=None,
                    context_label="file-page",
                )
            apply_theme(page, "nocturnal")
            csp_violations = page.evaluate("() => window.__cspViolations || []")
            if csp_violations:
                failures.append(f"[{vp_name}] {route}: CSP violations: {csp_violations}")
            if console_errors:
                failures.append(f"[{vp_name}] {route}: console errors: {console_errors}")
            if page_errors:
                failures.append(f"[{vp_name}] {route}: page errors: {page_errors}")
        finally:
            context.close()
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

                file_failures = audit_zoe_file_protocol(browser)
                total_checks += 1
                print(f"[{'FAIL' if file_failures else 'PASS'}] file:// (1440x900) /zoe/index.html")
                all_failures.extend(file_failures)

                slides_file_failures = audit_slides_file_protocol(browser)
                total_checks += 1
                print(f"[{'FAIL' if slides_file_failures else 'PASS'}] file:// (1440x900 & 375x812) /slides/index.html")
                all_failures.extend(slides_file_failures)

                autonomy_file_failures = audit_autonomy_lab_file_protocol(browser)
                total_checks += 1
                print(f"[{'FAIL' if autonomy_file_failures else 'PASS'}] file:// (1440x900 & 375x812) /autonomy-lab/index.html")
                all_failures.extend(autonomy_file_failures)

                for w2_route, w2_auditor in (
                    ("tomography-arena/index.html", audit_tomography_arena_widgets),
                    ("poetic-resonance/index.html", audit_poetic_resonance_widgets),
                    ("gam1-biomechanics/index.html", audit_gam1_biomechanics_widgets),
                    ("edge-stack/index.html", audit_edge_stack_widgets),
                    ("am1-vessel/index.html", audit_am1_vessel_widgets),
                    ("autonomy64/index.html", audit_autonomy64_widgets),
                    ("universal-kernel/index.html", audit_universal_kernel_widgets),
                    ("gem1986/index.html", audit_gem1986_widgets),
                    ("blueprint/index.html", audit_blueprint_widgets),
                    ("zoe-identity/index.html", audit_zoe_identity_widgets),
                    ("unified-architecture/index.html", audit_unified_architecture_widgets),
                    ("research-universe/index.html", audit_research_universe_widgets),
                    ("aza-studio-v3/index.html", audit_aza_studio_v3_widgets),
                    ("ablation/index.html", audit_ablation_widgets),
                    ("ablation-v3/index.html", audit_ablation_v3_widgets),
                    ("labs/index.html", audit_labs_widgets),
                    ("papers/index.html", audit_papers_widgets),
                    ("portfolio/index.html", audit_portfolio_widgets),
                    ("word-uniqueness/index.html", audit_word_uniqueness_widgets),
                    ("collected-poems/index.html", audit_collected_poems_widgets),
                    ("downloads/index.html", audit_downloads_widgets),
                    ("atelier/index.html", audit_atelier_widgets),
                    ("atelier-sovereign/index.html", audit_atelier_widgets),
                    ("atelier-lens/index.html", audit_atelier_widgets),
                    ("atelier-forms/index.html", audit_atelier_widgets),
                    ("atelier-vigil/index.html", audit_atelier_widgets),
                    ("atelier-woodcuts/index.html", audit_atelier_widgets),
                ):
                    w2_failures = audit_wave2_file_protocol(browser, w2_route, w2_auditor)
                    total_checks += 1
                    print(f"[{'FAIL' if w2_failures else 'PASS'}] file:// (1440x900 & 375x812) /{w2_route}")
                    all_failures.extend(w2_failures)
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
