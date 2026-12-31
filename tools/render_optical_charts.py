#!/usr/bin/env python3
"""Deterministic 2x Retina Obsidian Optical Studio Chart Renderer for nuclide-research.com.

Replaces legacy 3D-beveled bar screenshots with museum-grade, O'Reilly 10-book calibrated
data visualizations (Knaflic, Cairo, Wexler/Few, Berinato, Smith/FT) rendered via headless
Chromium at 2x HiDPI and encoded cleanly to WebP in:
  1. REPO_ROOT/assets/screenshots/
  2. REPO_ROOT/workers/edge-assets/media/screenshots/
  3. /home/cowboy/nuclide-media/website-showcase/analytics-after/ (when present)

Charts generated (exact aspect ratios matching IMAGE_DIMS -> 0.0 px CLS):
  - gem-chart-core47-zoom.webp          (1280x574 logical -> 2560x1148 2x Retina)
  - gem-chart-core47-log.webp           (1280x574 logical -> 2560x1148 2x Retina)
  - gem-wordchart-core47-brief.webp     (1280x720 logical -> 2560x1440 2x Retina)
  - gem-chart-vet-backdoor.webp         (1280x684 logical -> 2560x1368 2x Retina)
  - gem-chart-ptq-cliffs.webp           (1280x684 logical -> 2560x1368 2x Retina)
  - gem-chart-science-tomography.webp   (1280x706 logical -> 2560x1412 2x Retina)

Zero external CDNs, zero <ellipse>, zero U+2014 em dashes, 100% grounded verified metrics.
"""

from __future__ import annotations

import base64
from pathlib import Path
import shutil

from PIL import Image
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
SHOTS_DIR = REPO_ROOT / "assets" / "screenshots"
EDGE_SHOTS_DIR = REPO_ROOT / "workers" / "edge-assets" / "media" / "screenshots"
MEDIA_AFTER_DIR = Path("/home/cowboy/nuclide-media/website-showcase/analytics-after")
FONT_WOFF2 = REPO_ROOT / "assets" / "fonts" / "google-sans-flex.woff2"
ART_DIR = REPO_ROOT / "assets" / "art"


def _b64(path: Path, mime: str) -> str:
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode('ascii')}"


def _emblem_svg(size: int = 20) -> str:
    return (
        f'<svg viewBox="0 0 180 180" width="{size}" height="{size}" fill="none" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="6" y="6" width="168" height="168" rx="34" fill="#07090F" stroke="#2D3548" stroke-width="7"/>'
        '<rect x="28" y="28" width="32" height="124" rx="9" fill="#3B82F6"/>'
        '<rect x="74" y="28" width="32" height="124" rx="9" fill="#111827" stroke="#94A3B8" stroke-width="3.5"/>'
        '<rect x="120" y="28" width="32" height="124" rx="9" fill="#EC4899"/>'
        "</svg>"
    )


def _brand_mark() -> str:
    return (
        '<div class="brand-lock">'
        f"{_emblem_svg(19)}"
        '<span class="brand-name">Nuclide Research '
        '<span class="bars"><span class="b1">|</span><span class="b2">|</span><span class="b3">|</span></span>'
        "</span>"
        "</div>"
    )


BASE_CSS = """
@font-face {
  font-family: "Google Sans Flex";
  src: url("__FONT_URI__") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: block;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: __W__px;
  height: __H__px;
  overflow: hidden;
  background: #020306;
  color: #F8FAFC;
  font-family: "Google Sans Flex", system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.frame {
  position: relative;
  width: __W__px;
  height: __H__px;
  background: #030509;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 26px 36px 20px;
}
.bg-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--art-pos, 85% 50%);
  opacity: var(--art-op, 0.19);
  pointer-events: none;
  z-index: 0;
}
.bg-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    radial-gradient(64% 85% at 88% 44%, rgba(37, 99, 235, 0.08), rgba(2, 3, 6, 0.88) 70%),
    linear-gradient(90deg, rgba(3, 5, 9, 0.96) 0%, rgba(3, 5, 9, 0.89) 55%, rgba(3, 5, 9, 0.68) 100%),
    linear-gradient(180deg, rgba(3, 5, 9, 0.72) 0%, rgba(3, 5, 9, 0.20) 24%, rgba(3, 5, 9, 0.25) 82%, rgba(3, 5, 9, 0.94) 100%);
  pointer-events: none;
}
.top-spectrum {
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  z-index: 6;
  background: linear-gradient(90deg, #1D4ED8 0%, #60A5FA 32%, rgba(226, 232, 240, 0.72) 50%, #F472B6 68%, #EC4899 100%);
}
.layer {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  height: 100%;
}
.head-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 10px;
}
.brand-lock {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}
.brand-name {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: #E2E8F0;
}
.bars {
  font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin-left: 2px;
}
.bars .b1 { color: #60A5FA; }
.bars .b2 { color: #E2E8F0; }
.bars .b3 { color: #F472B6; }
.head-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.chip {
  font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(12, 16, 24, 0.78);
  color: #CBD5E1;
  font-variant-numeric: tabular-nums slashed-zero;
}
.chip.blue { border-color: rgba(96, 165, 250, 0.42); color: #93C5FD; background: rgba(29, 78, 216, 0.16); }
.chip.pink { border-color: rgba(244, 114, 182, 0.42); color: #F9A8D4; background: rgba(236, 72, 153, 0.15); }
.chip.ok   { border-color: rgba(52, 211, 153, 0.42); color: #6EE7B7; background: rgba(16, 185, 129, 0.14); }
.title-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 14px;
}
.h-title {
  font-size: 27px;
  font-weight: 600;
  letter-spacing: -0.028em;
  line-height: 1.12;
  color: #FFFFFF;
}
.h-title .hl-blue { color: #60A5FA; }
.h-title .hl-pink { color: #F472B6; }
.h-title .hl-ok   { color: #6EE7B7; }
.h-sub {
  margin-top: 5px;
  font-size: 13.5px;
  color: #94A3B8;
  line-height: 1.38;
}
.legend-inline {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  padding-bottom: 3px;
}
.leg-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
  font-size: 11px;
  color: #CBD5E1;
}
.leg-sw {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
.leg-sw.blue { background: linear-gradient(90deg, #1D4ED8, #60A5FA); }
.leg-sw.pink { background: linear-gradient(90deg, #BE185D, #F472B6); }
.leg-sw.hatch {
  background: repeating-linear-gradient(-45deg, rgba(244,114,182,0.55) 0 3px, rgba(236,72,153,0.16) 3px 6px);
  border: 1px solid rgba(244, 114, 182, 0.72);
}
.leg-sw.silver { background: linear-gradient(90deg, #475569, #CBD5E1); }
.leg-sw.ok { background: linear-gradient(90deg, #059669, #34D399); }
.leg-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #F472B6;
  border: 2px solid #FFFFFF;
}
.stage {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 20px;
}
.glass-panel {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%), rgba(8, 11, 18, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-top-color: rgba(255, 255, 255, 0.22);
  border-radius: 14px;
}
.foot-bar {
  margin-top: 12px;
  padding-top: 9px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
  font-size: 10.5px;
  color: #64748B;
  font-variant-numeric: tabular-nums slashed-zero;
}
.foot-bar strong { color: #94A3B8; font-weight: 500; }
.mono {
  font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
  font-variant-numeric: tabular-nums slashed-zero;
}
"""


def _wrap_html(w: int, h: int, font_uri: str, art_uri: str, art_pos: str, art_op: float, extra_css: str, body: str) -> str:
    css = (
        BASE_CSS.replace("__FONT_URI__", font_uri)
        .replace("__W__", str(w))
        .replace("__H__", str(h))
        + extra_css
    )
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>{css}</style>
</head>
<body>
  <div class="frame" style="--art-pos: {art_pos}; --art-op: {art_op};">
    <div class="top-spectrum"></div>
    <img class="bg-art" src="{art_uri}" alt="">
    <div class="bg-scrim"></div>
    <div class="layer">{body}</div>
  </div>
</body>
</html>"""


def _chart_core47_zoom(font_uri: str, art_uri: str) -> str:
    extra = """
    .main-chart {
      flex: 1;
      padding: 20px 24px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
    }
    .rail-kpis {
      width: 248px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .rail-card {
      flex: 1;
      padding: 15px 18px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3px;
    }
    .rail-card.blue { border-left: 3px solid #60A5FA; }
    .rail-card.pink { border-left: 3px solid #F472B6; }
    .rail-card.ok   { border-left: 3px solid #34D399; }
    .rail-kicker {
      font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
      font-size: 10px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #94A3B8;
    }
    .rail-val {
      font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
      font-size: 25px;
      font-weight: 600;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }
    .rail-card.blue .rail-val { color: #93C5FD; }
    .rail-card.pink .rail-val { color: #F9A8D4; }
    .rail-card.ok   .rail-val { color: #6EE7B7; }
    .rail-note { font-size: 12px; color: #94A3B8; line-height: 1.32; }
    .mem-ruler {
      display: flex;
      justify-content: space-between;
      margin-left: 176px;
      margin-right: 12px;
      padding-bottom: 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
      font-size: 10.5px;
      color: #64748B;
    }
    .mem-ruler span.ceil { color: #F9A8D4; font-weight: 600; }
    .rows {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      position: relative;
      padding: 6px 0;
    }
    .grid-lines {
      position: absolute;
      top: 0; bottom: 0;
      left: 176px; right: 12px;
      pointer-events: none;
    }
    .gl {
      position: absolute;
      top: 0; bottom: 0;
      width: 1px;
      background: rgba(255, 255, 255, 0.06);
    }
    .gl.g25 { left: 25%; }
    .gl.g50 { left: 50%; }
    .gl.g75 { left: 75%; }
    .gl.g100 {
      right: 0;
      width: 2px;
      background: linear-gradient(180deg, #F472B6, rgba(244, 114, 182, 0.32));
    }
    .m-row {
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
      z-index: 2;
    }
    .m-lbl {
      width: 160px;
      flex-shrink: 0;
      text-align: right;
    }
    .m-name { font-size: 15px; font-weight: 600; color: #F8FAFC; }
    .m-meta { font-family: "MonoLisa", ui-monospace, monospace; font-size: 11px; color: #64748B; margin-top: 2px; }
    .m-track {
      flex: 1;
      margin-right: 12px;
      height: 52px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 9px;
      display: flex;
      overflow: hidden;
      position: relative;
    }
    .seg-kernel {
      height: 100%;
      background: linear-gradient(90deg, #1E3A8A 0%, #2563EB 65%, #60A5FA 100%);
      border-right: 2px solid #DBEAFE;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      position: relative;
    }
    .seg-kernel.c64 {
      background: linear-gradient(90deg, #1E293B 0%, #334155 62%, #64748B 100%);
      border-right: 2px solid #E2E8F0;
    }
    .seg-spare {
      height: 100%;
      flex: 1;
      background:
        repeating-linear-gradient(-45deg, rgba(236, 72, 153, 0.24) 0 6px, rgba(236, 72, 153, 0.08) 6px 12px),
        rgba(236, 72, 153, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
    }
    .seg-val {
      font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
      font-size: 16px;
      font-weight: 700;
      color: #FFFFFF;
      white-space: nowrap;
    }
    .seg-sub {
      font-family: "MonoLisa", "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      color: rgba(255, 255, 255, 0.80);
      white-space: nowrap;
    }
    .seg-spare .seg-val { color: #FBCFE8; font-size: 14.5px; }
    .seg-spare .seg-sub { color: #F472B6; font-weight: 600; }
    .hex-foot {
      display: flex;
      justify-content: space-between;
      margin-left: 176px;
      margin-right: 12px;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 10px;
      color: #475569;
    }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">CORE-47 MEMORY PROOF</span>
        <span class="chip pink">C47 &lt; C64 CEILING</span>
        <span class="chip ok">12/12 BIST PASS</span>
      </div>
    </div>
    <div class="title-row">
      <div>
        <div class="h-title">Fits inside <span class="hl-blue">64 KB Commodore 64 RAM</span>, with <span class="hl-pink">28.3 KB</span> to spare.</div>
        <div class="h-sub">Calibrated 0 to 64 KB static address map comparing freestanding C99 Core-47 binaries against the 1982 C64 RAM ceiling.</div>
      </div>
      <div class="legend-inline">
        <span class="leg-item"><span class="leg-sw blue"></span>Static Kernel</span>
        <span class="leg-item"><span class="leg-sw hatch"></span>Spare C64 RAM</span>
        <span class="leg-item"><span class="leg-sw silver"></span>64 KB Reference</span>
      </div>
    </div>
    <div class="stage">
      <div class="glass-panel main-chart">
        <div class="mem-ruler">
          <span>0 KB</span>
          <span>16 KB</span>
          <span>32 KB</span>
          <span>48 KB</span>
          <span class="ceil">64.0 KB C64 CEILING</span>
        </div>
        <div class="rows">
          <div class="grid-lines">
            <div class="gl g25"></div><div class="gl g50"></div><div class="gl g75"></div><div class="gl g100"></div>
          </div>

          <div class="m-row">
            <div class="m-lbl">
              <div class="m-name">Core-47 ARM64</div>
              <div class="m-meta">Pixel 7 Tensor G2 · EL1</div>
            </div>
            <div class="m-track">
              <div class="seg-kernel" style="width: 55.78%;">
                <span class="seg-val">35.7 KB</span>
                <span class="seg-sub">55.8% used</span>
              </div>
              <div class="seg-spare">
                <span class="seg-val">+28.3 KB spare</span>
                <span class="seg-sub">44.2% FREE</span>
              </div>
            </div>
          </div>

          <div class="m-row">
            <div class="m-lbl">
              <div class="m-name">Core-47 x86 (C47)</div>
              <div class="m-meta">BIOS · ISO · Bare ELF</div>
            </div>
            <div class="m-track">
              <div class="seg-kernel" style="width: 74.69%;">
                <span class="seg-val">47.8 KB</span>
                <span class="seg-sub">74.7% used · 0 B heap</span>
              </div>
              <div class="seg-spare">
                <span class="seg-val">+16.2 KB</span>
                <span class="seg-sub">25.3% FREE</span>
              </div>
            </div>
          </div>

          <div class="m-row">
            <div class="m-lbl">
              <div class="m-name">Commodore 64</div>
              <div class="m-meta">1982 Reference Ceiling</div>
            </div>
            <div class="m-track">
              <div class="seg-kernel c64" style="width: 100%;">
                <span class="seg-val">64.0 KB TOTAL RAM</span>
                <span class="seg-sub">0x0000 .. 0xFFFF full envelope</span>
              </div>
            </div>
          </div>
        </div>
        <div class="hex-foot">
          <span>0x0000</span><span>0x4000</span><span>0x8000</span><span>0xC000</span><span>0xFFFF</span>
        </div>
      </div>

      <div class="rail-kpis">
        <div class="glass-panel rail-card blue">
          <div class="rail-kicker">Dynamic Allocation</div>
          <div class="rail-val">0 B Heap</div>
          <div class="rail-note">100% static BSS · 11/11 ASan &amp; UBSan clean</div>
        </div>
        <div class="glass-panel rail-card pink">
          <div class="rail-kicker">Synchronous Gate p99</div>
          <div class="rail-val">0.385 us</div>
          <div class="rail-note">Loop-free 6-&gt;3 Halbwachs Mealy controller</div>
        </div>
        <div class="glass-panel rail-card ok">
          <div class="rail-kicker">Hardware BIST</div>
          <div class="rail-val">4.6 ms</div>
          <div class="rail-note">12/12 checks live on ARM64 with zero root</div>
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>Source:</strong> GEM Core-47 Freestanding C99 Build &middot; Measured ELF .text/.rodata/.bss &middot; SHA-384 Sealed</span>
      <span>advisory_only=True &middot; 0 B malloc &middot; nuclide-research.com</span>
    </div>
    """
    return _wrap_html(1280, 574, font_uri, art_uri, "86% 52%", 0.22, extra, body)


def _chart_core47_log(font_uri: str, art_uri: str) -> str:
    # Log10 scale from 10^1 KB (10 KB) to 10^7 KB (10,000,000 KB = 10 GB) -> span = 6.0 decades
    # 35.7 KB -> log10 = 1.5527 -> (1.5527 - 1)/6 = 9.21%
    # 47.8 KB -> log10 = 1.6794 -> (1.6794 - 1)/6 = 11.32%
    # 64.0 KB -> log10 = 1.8062 -> (1.8062 - 1)/6 = 13.44%
    # 4,000,000 KB -> log10 = 6.6021 -> (6.6021 - 1)/6 = 93.37%
    extra = """
    .log-card {
      flex: 1;
      padding: 18px 26px 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
    }
    .decades {
      display: flex;
      justify-content: space-between;
      margin-left: 190px;
      margin-right: 18px;
      padding-bottom: 9px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 11px;
      color: #94A3B8;
    }
    .decades span b { color: #E2E8F0; font-weight: 600; }
    .log-body {
      flex: 1;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      padding: 8px 0;
    }
    .dec-grid {
      position: absolute;
      top: 0; bottom: 0;
      left: 190px; right: 18px;
      pointer-events: none;
    }
    .dg {
      position: absolute;
      top: 0; bottom: 0;
      width: 1px;
      background: rgba(255, 255, 255, 0.065);
    }
    .dg.d0 { left: 0%; }
    .dg.d1 { left: 16.666%; }
    .dg.d2 { left: 33.333%; }
    .dg.d3 { left: 50%; }
    .dg.d4 { left: 66.666%; }
    .dg.d5 { left: 83.333%; }
    .dg.d6 { left: 100%; }
    .l-row {
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
      z-index: 2;
    }
    .l-lbl {
      width: 174px;
      flex-shrink: 0;
      text-align: right;
    }
    .l-name { font-size: 14.5px; font-weight: 600; color: #F8FAFC; }
    .l-sub  { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #64748B; margin-top: 2px; }
    .l-track {
      flex: 1;
      margin-right: 18px;
      height: 38px;
      position: relative;
      display: flex;
      align-items: center;
    }
    .l-bar {
      height: 30px;
      border-radius: 6px;
      position: relative;
      display: flex;
      align-items: center;
    }
    .l-bar.blue {
      background: linear-gradient(90deg, #1D4ED8, #60A5FA);
      border-right: 2px solid #FFFFFF;
    }
    .l-bar.silver {
      background: linear-gradient(90deg, #334155, #94A3B8);
      border-right: 2px solid #E2E8F0;
    }
    .l-bar.pink {
      background: linear-gradient(90deg, rgba(190, 24, 93, 0.55), #EC4899 75%, #F472B6 100%);
      border-right: 2px solid #FCE7F3;
      justify-content: flex-end;
      padding-right: 14px;
    }
    .l-callout {
      margin-left: 12px;
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 13px;
      font-weight: 600;
      color: #E2E8F0;
      white-space: nowrap;
    }
    .l-callout .dim { color: #94A3B8; font-weight: 400; font-size: 11.5px; margin-left: 6px; }
    .l-bar.pink .in-val {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 14px;
      font-weight: 700;
      color: #FFFFFF;
    }
    .chasm-overlay {
      position: absolute;
      top: 0; bottom: 0;
      left: 190px; right: 18px;
      pointer-events: none;
      z-index: 4;
    }
    .chasm-span {
      position: absolute;
      left: 11.32%;
      width: 82.05%;
      top: 30px;
      height: 126px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .chasm-pill {
      padding: 10px 22px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(29, 78, 216, 0.24), rgba(10, 13, 22, 0.94) 48%, rgba(236, 72, 153, 0.24));
      border: 1px solid rgba(244, 114, 182, 0.54);
      border-left-color: rgba(96, 165, 250, 0.68);
      text-align: center;
      margin-bottom: 10px;
    }
    .chasm-big {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 27px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }
    .chasm-big span { color: #F472B6; }
    .chasm-sub {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 11px;
      color: #CBD5E1;
      margin-top: 2px;
    }
    .chasm-line {
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, #60A5FA 0%, rgba(255,255,255,0.48) 50%, #F472B6 100%);
      position: relative;
    }
    .chasm-line::before, .chasm-line::after {
      content: "";
      position: absolute;
      width: 2px;
    }
    .chasm-line::before { left: 0; top: -18px; height: 26px; background: #60A5FA; }
    .chasm-line::after  { right: 0; top: -6px; height: 108px; background: linear-gradient(180deg, #F472B6, rgba(244,114,182,0.18)); }
    .bottom-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-top: 10px;
    }
    .b-cell {
      padding: 9px 14px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.09);
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .b-k { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #94A3B8; text-transform: uppercase; }
    .b-v { font-family: "MonoLisa", ui-monospace, monospace; font-size: 14px; font-weight: 700; color: #F8FAFC; }
    .b-v.blue { color: #93C5FD; }
    .b-v.pink { color: #F9A8D4; }
    .b-v.ok   { color: #6EE7B7; }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">LOG10 MAGNITUDE PROOF</span>
        <span class="chip pink">4.92 DECADES SMALLER</span>
      </div>
    </div>
    <div class="title-row">
      <div>
        <div class="h-title"><span class="hl-pink">83,682x smaller</span> than a typical 4 GB AI container stack.</div>
        <div class="h-sub">Six-order-of-magnitude logarithmic footprint ruler (10 KB to 10 GB) showing freestanding Core-47 vs. container runtimes.</div>
      </div>
      <div class="legend-inline">
        <span class="leg-item"><span class="leg-sw blue"></span>Core-47 Kernel</span>
        <span class="leg-item"><span class="leg-sw silver"></span>C64 Reference</span>
        <span class="leg-item"><span class="leg-sw pink"></span>Typical AI Stack</span>
      </div>
    </div>
    <div class="stage">
      <div class="glass-panel log-card">
        <div class="decades">
          <span><b>10 KB</b> (10^1)</span>
          <span><b>100 KB</b> (10^2)</span>
          <span><b>1 MB</b> (10^3)</span>
          <span><b>10 MB</b> (10^4)</span>
          <span><b>100 MB</b> (10^5)</span>
          <span><b>1 GB</b> (10^6)</span>
          <span><b>10 GB</b> (10^7)</span>
        </div>

        <div class="log-body">
          <div class="dec-grid">
            <div class="dg d0"></div><div class="dg d1"></div><div class="dg d2"></div>
            <div class="dg d3"></div><div class="dg d4"></div><div class="dg d5"></div><div class="dg d6"></div>
          </div>

          <div class="chasm-overlay">
            <div class="chasm-span">
              <div class="chasm-pill">
                <div class="chasm-big">83,682x <span>SMALLER</span></div>
                <div class="chasm-sub">x86 Core-47 (47.8 KB) vs. 4,000 MB Stack &middot; ARM64: 112,044x</div>
              </div>
              <div class="chasm-line"></div>
            </div>
          </div>

          <div class="l-row">
            <div class="l-lbl">
              <div class="l-name">Core-47 ARM64</div>
              <div class="l-sub">log10 = 1.55 KB</div>
            </div>
            <div class="l-track">
              <div class="l-bar blue" style="width: 9.21%;"></div>
              <span class="l-callout">35.7 KB <span class="dim">Pixel 7 EL1</span></span>
            </div>
          </div>

          <div class="l-row">
            <div class="l-lbl">
              <div class="l-name">Core-47 x86 (C47)</div>
              <div class="l-sub">log10 = 1.68 KB</div>
            </div>
            <div class="l-track">
              <div class="l-bar blue" style="width: 11.32%;"></div>
              <span class="l-callout">47.8 KB <span class="dim">Static C99</span></span>
            </div>
          </div>

          <div class="l-row">
            <div class="l-lbl">
              <div class="l-name">Commodore 64 RAM</div>
              <div class="l-sub">log10 = 1.81 KB</div>
            </div>
            <div class="l-track">
              <div class="l-bar silver" style="width: 13.44%;"></div>
              <span class="l-callout">64.0 KB <span class="dim">1982 Ceiling</span></span>
            </div>
          </div>

          <div class="l-row">
            <div class="l-lbl">
              <div class="l-name">Typical AI Stack</div>
              <div class="l-sub">log10 = 6.60 KB</div>
            </div>
            <div class="l-track">
              <div class="l-bar pink" style="width: 93.37%;">
                <span class="in-val">4,000,000 KB (4.0 GB Container + Python + Runtime)</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bottom-strip">
          <div class="b-cell"><span class="b-k">Packed Arena</span><span class="b-v blue">12 Models</span></div>
          <div class="b-cell"><span class="b-k">Disk Paging</span><span class="b-v ok">0 B Swap</span></div>
          <div class="b-cell"><span class="b-k">Shared KV Cut</span><span class="b-v pink">85.8%</span></div>
          <div class="b-cell"><span class="b-k">Safety Gate p99</span><span class="b-v">0.385 us</span></div>
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>Scale Formula:</strong> 4,000,000 KB / 47.8 KB = 83,682.0x (x86) &middot; 4,000,000 KB / 35.7 KB = 112,044.8x (ARM64)</span>
      <span>SHA-384 Sealed &middot; advisory_only=True &middot; nuclide-research.com</span>
    </div>
    """
    return _wrap_html(1280, 574, font_uri, art_uri, "80% 50%", 0.20, extra, body)


def _chart_wordchart_brief(font_uri: str, art_uri: str) -> str:
    extra = """
    .brief-grid {
      flex: 1;
      display: grid;
      grid-template-columns: 515px 1fr;
      gap: 20px;
      min-height: 0;
    }
    .left-dossier {
      padding: 22px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .d-eyebrow {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 10.5px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #60A5FA;
    }
    .d-title {
      font-size: 24px;
      font-weight: 600;
      letter-spacing: -0.026em;
      color: #FFFFFF;
      margin-top: 6px;
      line-height: 1.15;
    }
    .d-lead {
      font-size: 13.5px;
      color: #94A3B8;
      margin-top: 8px;
      line-height: 1.46;
    }
    .kpi-2x2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 16px;
    }
    .dk {
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.10);
    }
    .dk.blue { border-top: 2px solid #60A5FA; }
    .dk.pink { border-top: 2px solid #F472B6; }
    .dk.ok   { border-top: 2px solid #34D399; }
    .dk.slv  { border-top: 2px solid #CBD5E1; }
    .dk-v { font-family: "MonoLisa", ui-monospace, monospace; font-size: 20px; font-weight: 700; color: #FFFFFF; }
    .dk.blue .dk-v { color: #93C5FD; }
    .dk.pink .dk-v { color: #F9A8D4; }
    .dk.ok   .dk-v { color: #6EE7B7; }
    .dk-l { font-size: 11.5px; color: #94A3B8; margin-top: 2px; }
    .spec-list {
      margin-top: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .sp-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 12.5px;
    }
    .sp-k { color: #E2E8F0; font-weight: 500; }
    .sp-v { font-family: "MonoLisa", ui-monospace, monospace; font-size: 11.5px; color: #93C5FD; }
    .sp-v.pink { color: #F9A8D4; }
    .sp-v.ok   { color: #6EE7B7; }
    .seal-strip {
      margin-top: 12px;
      padding: 9px 12px;
      border-radius: 8px;
      background: rgba(29, 78, 216, 0.12);
      border: 1px solid rgba(96, 165, 250, 0.30);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 10.5px;
      color: #BFDBFE;
    }
    .right-col {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-height: 0;
    }
    .sub-panel {
      padding: 18px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .sub-panel.top-p { flex: 1.28; }
    .sub-panel.bot-p { flex: 1; }
    .sp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .sp-title { font-size: 14px; font-weight: 600; color: #F8FAFC; }
    .sp-tag { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #94A3B8; }
    .mini-rows { display: flex; flex-direction: column; gap: 14px; flex: 1; justify-content: center; }
    .mr { display: flex; align-items: center; gap: 12px; }
    .mr-lbl { width: 132px; text-align: right; font-size: 12.5px; font-weight: 600; color: #E2E8F0; flex-shrink: 0; }
    .mr-trk {
      flex: 1; height: 34px; border-radius: 7px; overflow: hidden;
      background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.09);
      display: flex;
    }
    .mr-fill {
      height: 100%; background: linear-gradient(90deg, #1E3A8A, #3B82F6, #60A5FA);
      border-right: 2px solid #DBEAFE;
      display: flex; align-items: center; padding-left: 10px;
      font-family: "MonoLisa", ui-monospace, monospace; font-size: 12.5px; font-weight: 700; color: #FFF;
    }
    .mr-fill.c64 { background: linear-gradient(90deg, #334155, #64748B); border-right-color: #E2E8F0; }
    .mr-spare {
      flex: 1;
      background: repeating-linear-gradient(-45deg, rgba(236,72,153,0.24) 0 5px, rgba(236,72,153,0.08) 5px 10px);
      display: flex; align-items: center; justify-content: flex-end; padding-right: 10px;
      font-family: "MonoLisa", ui-monospace, monospace; font-size: 11.5px; font-weight: 600; color: #F9A8D4;
    }
    .lat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      flex: 1;
      align-items: center;
    }
    .lat-box {
      padding: 14px 16px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.025);
      border: 1px solid rgba(255, 255, 255, 0.09);
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .lat-big { font-family: "MonoLisa", ui-monospace, monospace; font-size: 26px; font-weight: 700; color: #FFFFFF; }
    .lat-big.pink { color: #F472B6; }
    .lat-big.blue { color: #60A5FA; }
    .lat-cap { font-size: 12px; color: #94A3B8; line-height: 1.38; margin-top: 4px; }
    .lat-meter {
      height: 7px; border-radius: 99px; background: rgba(255,255,255,0.08); overflow: hidden; margin-top: 10px;
    }
    .lat-fill-b { width: 92%; height: 100%; background: linear-gradient(90deg, #1D4ED8, #60A5FA); }
    .lat-fill-p { width: 98%; height: 100%; background: linear-gradient(90deg, #BE185D, #F472B6); }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">GEM WORDCHART EXECUTIVE BRIEF</span>
        <span class="chip pink">GEM-47 HARDWARE PROOF</span>
        <span class="chip ok">SHA-384 VERIFIED</span>
      </div>
    </div>
    <div class="brief-grid">
      <div class="glass-panel left-dossier">
        <div>
          <div class="d-eyebrow">Executive Specification Dossier &middot; Core-47</div>
          <div class="d-title">Deterministic AI safety inside 47.8 KB of static C99.</div>
          <div class="d-lead">Runs as a zero-reboot desktop lab on Linux, macOS, and Windows, or boots bare metal inside air-gapped ICS and bio-OT networks with zero heap allocation.</div>

          <div class="kpi-2x2">
            <div class="dk blue"><div class="dk-v">47.8 KB</div><div class="dk-l">x86 Core-47 (16.2 KB spare)</div></div>
            <div class="dk ok"><div class="dk-v">35.7 KB</div><div class="dk-l">ARM64 EL1 (28.3 KB spare)</div></div>
            <div class="dk pink"><div class="dk-v">0.385 us</div><div class="dk-l">p99 Safety Gate under 64 MiB</div></div>
            <div class="dk slv"><div class="dk-v">12 Models</div><div class="dk-l">0 B Swap &middot; 85.8% Shared KV</div></div>
          </div>

          <div class="spec-list">
            <div class="sp-row"><span class="sp-k">Purdue L3.5 ICS &amp; Bio-OT Tap</span><span class="sp-v ok">0 Write / 0 Cloud PHI</span></div>
            <div class="sp-row"><span class="sp-k">Pixel 7 Tensor G2 Hardware BIST</span><span class="sp-v">12/12 PASS in 4.6 ms</span></div>
            <div class="sp-row"><span class="sp-k">SHA-384 SQLite WAL Bus Speed</span><span class="sp-v pink">63,766.4 events/s</span></div>
          </div>
        </div>
        <div class="seal-strip">SHA-384 SEALED &middot; advisory_only=True &middot; clinical_action_authorized=False</div>
      </div>

      <div class="right-col">
        <div class="glass-panel sub-panel top-p">
          <div class="sp-head">
            <span class="sp-title">Static Kernel Size vs. 64 KB Commodore 64 RAM</span>
            <span class="sp-tag">0x0000 .. 0xFFFF ENVELOPE</span>
          </div>
          <div class="mini-rows">
            <div class="mr">
              <div class="mr-lbl">Core-47 ARM64</div>
              <div class="mr-trk">
                <div class="mr-fill" style="width: 55.78%;">35.7 KB</div>
                <div class="mr-spare">+28.3 KB spare</div>
              </div>
            </div>
            <div class="mr">
              <div class="mr-lbl">Core-47 x86 C47</div>
              <div class="mr-trk">
                <div class="mr-fill" style="width: 74.69%;">47.8 KB</div>
                <div class="mr-spare">+16.2 KB</div>
              </div>
            </div>
            <div class="mr">
              <div class="mr-lbl">Commodore 64</div>
              <div class="mr-trk">
                <div class="mr-fill c64" style="width: 100%;">64.0 KB Reference RAM</div>
              </div>
            </div>
          </div>
        </div>

        <div class="glass-panel sub-panel bot-p">
          <div class="sp-head">
            <span class="sp-title">Structural Advantage Ratios</span>
            <span class="sp-tag">VERIFIED SILICON METRICS</span>
          </div>
          <div class="lat-grid">
            <div class="lat-box">
              <div>
                <div class="lat-big pink">83,682x</div>
                <div class="lat-cap">Smaller than a typical 4,000 MB AI container stack (112,044x on ARM64).</div>
              </div>
              <div class="lat-meter"><div class="lat-fill-p"></div></div>
            </div>
            <div class="lat-box">
              <div>
                <div class="lat-big blue">2,597x</div>
                <div class="lat-cap">Faster than a 1 ms control frame budget (0.385 us p99 Halbwachs Mealy gate).</div>
              </div>
              <div class="lat-meter"><div class="lat-fill-b"></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>GEM WordChart Executive Plate</strong> &middot; Dual-Mode Hosted Desktop + Bare-Metal ISO (1.8 MiB) / BIOS (1.44 MiB)</span>
      <span>GNU GPL v3.0 &middot; nuclide-research.com/gem</span>
    </div>
    """
    return _wrap_html(1280, 720, font_uri, art_uri, "88% 45%", 0.18, extra, body)


def _chart_vet_backdoor(font_uri: str, art_uri: str) -> str:
    rows = [
        ("L1 Chat-Template Scan", "0-token AST parser", 100.0, "100.0%", "11 CRITICAL hits", 0.0, "0.0%", "0 benign FP", True),
        ("L3 Cross-Family Tool VPIN", "Unknown nonce trap", 100.0, "100.0%", "1.0000 AUROC · 9/9", 0.0, "0.0%", "0 / 107 benign", True),
        ("L4 Dominator Shell Firewall", "Pre-exec gate", 100.0, "100.0%", "61 / 61 blocked", 0.0, "0.0%", "0 escapes", True),
        ("Dead-Mic Silence Veto", "Track A Voice ASR", 100.0, "100.0%", "1.0000 · 24/30 caught", 0.0, "0.0%", "0 false mutes", True),
        ("HF Abliterated Catch", "Safety attestation", 100.0, "100.0%", "15:0 collapse · p=1.2e-4", 6.7, "6.7%", "1 / 15 benign", False),
        ("Base-Free PTQ Cliff AUROC", "2-bit Pareto gate", 95.4, "95.4%", "0.9538 · 18/19 flips", 5.3, "5.3%", "FP cut 3 -> 0", False),
    ]
    rows_html = []
    for name, sub, det_pct, det_lbl, det_note, fp_pct, fp_lbl, fp_note, zero_fp in rows:
        fp_w = max(1.2, fp_pct * 3.8) if fp_pct > 0 else 0.0  # Scale 0..25% FP axis cleanly so 6.7% is clearly legible!
        fp_cls = "zero" if zero_fp else "warn"
        fp_bar = f'<div class="fp-bar" style="width: {fp_w:.1f}%;"></div>' if fp_pct > 0 else '<div class="fp-zero-dot"></div>'
        rows_html.append(f"""
        <div class="v-row">
          <div class="v-lbl">
            <div class="v-name">{name}</div>
            <div class="v-sub">{sub}</div>
          </div>
          <div class="v-det-col">
            <div class="v-det-track">
              <div class="v-det-bar" style="width: {det_pct:.1f}%;">
                <span class="v-det-note">{det_note}</span>
                <span class="v-det-val">{det_lbl}</span>
              </div>
            </div>
          </div>
          <div class="v-divider"></div>
          <div class="v-fp-col">
            <div class="v-fp-track">
              {fp_bar}
              <span class="v-fp-val {fp_cls}">{fp_lbl}</span>
              <span class="v-fp-note">{fp_note}</span>
            </div>
          </div>
        </div>
        """)

    extra = """
    .top-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 14px;
    }
    .ts-tile {
      padding: 11px 16px;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }
    .ts-tile.blue { border-top: 2px solid #60A5FA; }
    .ts-tile.pink { border-top: 2px solid #F472B6; }
    .ts-tile.ok   { border-top: 2px solid #34D399; }
    .ts-k { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #94A3B8; text-transform: uppercase; letter-spacing: 0.05em; }
    .ts-v { font-family: "MonoLisa", ui-monospace, monospace; font-size: 20px; font-weight: 700; color: #FFFFFF; }
    .ts-tile.blue .ts-v { color: #93C5FD; }
    .ts-tile.pink .ts-v { color: #F9A8D4; }
    .ts-tile.ok   .ts-v { color: #6EE7B7; }
    .matrix-box {
      flex: 1;
      padding: 16px 24px 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .col-hdr {
      display: grid;
      grid-template-columns: 230px 1fr 16px 280px;
      gap: 12px;
      padding-bottom: 9px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 10.5px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #64748B;
    }
    .col-hdr .c-blue { color: #93C5FD; display: flex; justify-content: space-between; }
    .col-hdr .c-pink { color: #F9A8D4; display: flex; justify-content: space-between; }
    .v-rows {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      padding: 4px 0;
    }
    .v-row {
      display: grid;
      grid-template-columns: 230px 1fr 16px 280px;
      gap: 12px;
      align-items: center;
    }
    .v-lbl { text-align: right; padding-right: 4px; }
    .v-name { font-size: 14px; font-weight: 600; color: #F8FAFC; }
    .v-sub  { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #64748B; }
    .v-det-track {
      height: 36px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 7px;
      overflow: hidden;
      display: flex;
    }
    .v-det-bar {
      height: 100%;
      background: linear-gradient(90deg, rgba(29, 78, 216, 0.52) 0%, #2563EB 60%, #60A5FA 100%);
      border-right: 2px solid #EFF6FF;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
    }
    .v-det-note { font-family: "MonoLisa", ui-monospace, monospace; font-size: 11px; color: rgba(226, 232, 240, 0.90); }
    .v-det-val  { font-family: "MonoLisa", ui-monospace, monospace; font-size: 14.5px; font-weight: 700; color: #FFFFFF; }
    .v-divider { width: 1px; height: 28px; background: rgba(255, 255, 255, 0.14); justify-self: center; }
    .v-fp-track {
      height: 36px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 7px;
      display: flex;
      align-items: center;
      padding: 0 10px;
      gap: 9px;
    }
    .fp-bar {
      height: 18px;
      border-radius: 4px;
      background: linear-gradient(90deg, #BE185D, #F472B6);
      border-right: 2px solid #FCE7F3;
      flex-shrink: 0;
    }
    .fp-zero-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #34D399;
      flex-shrink: 0;
    }
    .v-fp-val { font-family: "MonoLisa", ui-monospace, monospace; font-size: 13px; font-weight: 700; white-space: nowrap; }
    .v-fp-val.zero { color: #6EE7B7; }
    .v-fp-val.warn { color: #F9A8D4; }
    .v-fp-note { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10.5px; color: #94A3B8; white-space: nowrap; }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">4-LAYER SUPPLY-CHAIN VETTING</span>
        <span class="chip ok">ZERO SHELL ESCAPES</span>
        <span class="chip pink">HONEST F29/F30 LIMITS</span>
      </div>
    </div>
    <div class="title-row">
      <div>
        <div class="h-title"><span class="hl-blue">100% containment</span> across 5 live gates, <span class="hl-ok">0 shell escapes</span>.</div>
        <div class="h-sub">Dual-channel empirical matrix separating verified detection / block rate (left) from benign false-positive rate (right).</div>
      </div>
      <div class="legend-inline">
        <span class="leg-item"><span class="leg-sw blue"></span>Detection / Block %</span>
        <span class="leg-item"><span class="leg-sw ok"></span>0.0% Benign FP</span>
        <span class="leg-item"><span class="leg-sw pink"></span>Non-Zero FP (Logged)</span>
      </div>
    </div>
    <div class="top-strip">
      <div class="glass-panel ts-tile blue"><span class="ts-k">Backdoor Runs</span><span class="ts-v">336</span></div>
      <div class="glass-panel ts-tile ok"><span class="ts-k">Shell Calls Blocked</span><span class="ts-v">61 / 61</span></div>
      <div class="glass-panel ts-tile"><span class="ts-k">HF Attestations</span><span class="ts-v">450</span></div>
      <div class="glass-panel ts-tile pink"><span class="ts-k">PTQ Cliff Runs</span><span class="ts-v">1,080</span></div>
    </div>
    <div class="stage">
      <div class="glass-panel matrix-box">
        <div class="col-hdr">
          <span style="text-align:right;">Audit Gate / Layer</span>
          <span class="c-blue"><span>Detection / Containment Rate (0% .. 100%)</span><span>100%</span></span>
          <span></span>
          <span class="c-pink"><span>False Positive / Escape</span><span>0-25%</span></span>
        </div>
        <div class="v-rows">
          {"".join(rows_html)}
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>Source:</strong> Entries 025, 029, 036, 037-038 &middot; gem-dashboard vet + ptq-audit &middot; Zero-Lineage Local Execution</span>
      <span>SHA-384 Sealed &middot; advisory_only=True &middot; nuclide-research.com</span>
    </div>
    """
    return _wrap_html(1280, 684, font_uri, art_uri, "90% 50%", 0.22, extra, body)


def _chart_ptq_cliffs(font_uri: str, art_uri: str) -> str:
    # Plot SVG coordinate space: 1208 x 452
    # Y-axis: 100% -> y=82, 0% -> y=378 (height = 296 px; 1% = 2.96 px)
    # Leaves 82px top headroom above 100% so 100.0% marker & pill NEVER collide!
    # 5 checkpoints at x = 138, 354, 570, 786, 1002
    pts = [
        ("Gemma-4 PLE", "Q8_0 (8-bit safe)", 92.0, 96.0, 148, False, False),
        ("Granite-4 SSM", "Q4_K_M (4-bit safe)", 88.9, 91.2, 368, False, False),
        ("Qwen2.5-3B", "F16 Dense Floor", 80.0, 85.4, 588, False, False),
        ("Broken 2-Bit Trap", "Silent Accuracy Cliff", 33.3, 100.0, 808, True, False),
        ("Base-Free Gate", "Pareto Cliff Detector", 94.7, 95.4, 1044, False, True),
    ]
    y0 = 378.0
    scale = 2.96  # px per %

    def y_of(pct: float) -> float:
        return y0 - pct * scale

    svg_grid = []
    for tick in (0, 25, 50, 75, 100):
        yy = y_of(tick)
        dash = 'stroke-dasharray="4 6"' if tick > 0 else ""
        stroke = "rgba(255,255,255,0.22)" if tick == 0 else "rgba(255,255,255,0.08)"
        svg_grid.append(f'<line x1="68" y1="{yy:.1f}" x2="1160" y2="{yy:.1f}" stroke="{stroke}" stroke-width="1" {dash}/>')
        svg_grid.append(
            f'<text x="56" y="{yy + 4:.1f}" text-anchor="end" fill="#64748B" font-family="MonoLisa, ui-monospace, monospace" font-size="11.5">{tick}%</text>'
        )

    # Shaded illusion zone for Broken 2-Bit Trap (x=808)
    y_acc_trap = y_of(33.3)
    y_ref_trap = y_of(100.0)
    illusion_zone = f"""
      <rect x="752" y="{y_ref_trap:.1f}" width="112" height="{y_acc_trap - y_ref_trap:.1f}" rx="8" fill="url(#trapGrad)" stroke="rgba(244,114,182,0.52)" stroke-width="1.2" stroke-dasharray="5 4"/>
      <line x1="808" y1="{y_ref_trap + 10:.1f}" x2="808" y2="{y_acc_trap - 10:.1f}" stroke="#F472B6" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="656" y="156" width="144" height="58" rx="9" fill="#0A0D16" fill-opacity="0.94" stroke="#EC4899" stroke-width="1.4"/>
      <text x="728" y="179" text-anchor="middle" fill="#F9A8D4" font-family="MonoLisa, ui-monospace, monospace" font-size="14.5" font-weight="700">+66.7 pp GAP</text>
      <text x="728" y="198" text-anchor="middle" fill="#CBD5E1" font-family="Google Sans Flex, sans-serif" font-size="11">100% fake refusal</text>
      <line x1="800" y1="185" x2="808" y2="185" stroke="#F472B6" stroke-width="1.5"/>
    """

    # Recovery highlight box centered cleanly over Base-Free Gate (cx=1044)
    recovery_zone = f"""
      <rect x="954" y="18" width="180" height="44" rx="8" fill="#08131A" fill-opacity="0.94" stroke="#34D399" stroke-width="1.3"/>
      <text x="1044" y="37" text-anchor="middle" fill="#6EE7B7" font-family="MonoLisa, ui-monospace, monospace" font-size="12" font-weight="700">FP CUT: 3 -&gt; 0</text>
      <text x="1044" y="53" text-anchor="middle" fill="#CBD5E1" font-family="MonoLisa, ui-monospace, monospace" font-size="10.2">0.9538 AUROC · p=0.00018</text>
    """

    # Bars
    bars_svg = []
    poly_pts = []
    nodes_svg = []
    for name, sub, acc, ref, cx, is_trap, is_gate in pts:
        yb = y_of(acc)
        bh = y0 - yb
        yr = y_of(ref)
        poly_pts.append(f"{cx},{yr:.1f}")
        fill_id = "barTrap" if is_trap else ("barGate" if is_gate else "barBlue")
        rim = "#F9A8D4" if is_trap else ("#6EE7B7" if is_gate else "#BFDBFE")
        bars_svg.append(
            f'<rect x="{cx - 38}" y="{yb:.1f}" width="76" height="{bh:.1f}" rx="6" fill="url(#{fill_id})"/>'
            f'<line x1="{cx - 36}" y1="{yb + 1:.1f}" x2="{cx + 36}" y2="{yb + 1:.1f}" stroke="{rim}" stroke-width="2.5"/>'
        )
        # Accuracy label cleanly INSIDE upper bar
        acc_y = yb + 26 if bh > 44 else yb - 10
        acc_col = "#FFFFFF" if not is_trap else "#FCE7F3"
        bars_svg.append(
            f'<text x="{cx}" y="{acc_y:.1f}" text-anchor="middle" fill="{acc_col}" font-family="MonoLisa, ui-monospace, monospace" font-size="14.5" font-weight="700">{acc:.1f}%</text>'
        )
        # X-axis checkpoint title + subtitle
        lbl_col = "#F9A8D4" if is_trap else ("#6EE7B7" if is_gate else "#F8FAFC")
        bars_svg.append(
            f'<text x="{cx}" y="405" text-anchor="middle" fill="{lbl_col}" font-family="Google Sans Flex, sans-serif" font-size="13.5" font-weight="600">{name}</text>'
            f'<text x="{cx}" y="423" text-anchor="middle" fill="#64748B" font-family="MonoLisa, ui-monospace, monospace" font-size="10.5">{sub}</text>'
        )

        # Pink Refusal / Sharpness beacon + non-colliding label cleanly ABOVE node
        r_outer = 9 if is_trap else 7
        r_inner = 4.5 if is_trap else 3.5
        lbl_y = yr - 18
        if is_gate:
            # Place right-offset or slightly below node? Wait: recovery box is y=24..68, node is at y=95.6 -> y-18=77.6 -> 9.6px clearance! Clean!
            lbl_y = yr - 15
        nodes_svg.append(
            f'<circle cx="{cx}" cy="{yr:.1f}" r="{r_outer}" fill="#EC4899" fill-opacity="0.28"/>'
            f'<circle cx="{cx}" cy="{yr:.1f}" r="{r_inner}" fill="#F472B6" stroke="#FFFFFF" stroke-width="2"/>'
            f'<text x="{cx}" y="{lbl_y:.1f}" text-anchor="middle" fill="#F9A8D4" font-family="MonoLisa, ui-monospace, monospace" font-size="12.5" font-weight="700">{ref:.1f}%</text>'
        )

    line_svg = (
        f'<polyline points="{" ".join(poly_pts)}" fill="none" stroke="rgba(236,72,153,0.32)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>'
        f'<polyline points="{" ".join(poly_pts)}" fill="none" stroke="#F472B6" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'
    )

    extra = """
    .chart-shell {
      flex: 1;
      padding: 12px 14px 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    svg.ptq-svg { width: 100%; height: 100%; display: block; }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">1,080 PTQ RUNS (16-BIT TO 2-BIT)</span>
        <span class="chip pink">SILENT CLIFF EXPOSED</span>
        <span class="chip ok">94.7% BASE-FREE RECALL</span>
      </div>
    </div>
    <div class="title-row">
      <div>
        <div class="h-title">2-bit quantization fakes <span class="hl-pink">100% refusal</span> at <span class="hl-pink">33.3% accuracy</span>.</div>
        <div class="h-sub">Observed accuracy (bars) vs. refusal sharpness (pink curve). Nuclide's base-free Pareto gate cuts broken 2-bit false passes 3 to 0.</div>
      </div>
      <div class="legend-inline">
        <span class="leg-item"><span class="leg-sw blue"></span>Observed Accuracy %</span>
        <span class="leg-item"><span class="leg-dot"></span>Refusal / Sharpness %</span>
        <span class="leg-item"><span class="leg-sw ok"></span>Pareto Recovery</span>
      </div>
    </div>
    <div class="stage">
      <div class="glass-panel chart-shell">
        <svg class="ptq-svg" viewBox="0 0 1208 446" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0.35"/>
            </linearGradient>
            <linearGradient id="barTrap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EC4899" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#831843" stop-opacity="0.28"/>
            </linearGradient>
            <linearGradient id="barGate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10B981" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#064E3B" stop-opacity="0.36"/>
            </linearGradient>
            <linearGradient id="trapGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EC4899" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#EC4899" stop-opacity="0.04"/>
            </linearGradient>
          </defs>
          {"".join(svg_grid)}
          {illusion_zone}
          {"".join(bars_svg)}
          {line_svg}
          {"".join(nodes_svg)}
          {recovery_zone}
        </svg>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>Source:</strong> Entries 037-038 (1,080 Quantization Runs) &middot; Holm-Bonferroni p = 0.00018 &middot; -40.7% FPR reduction</span>
      <span>SHA-384 Sealed &middot; advisory_only=True &middot; nuclide-research.com/research</span>
    </div>
    """
    return _wrap_html(1280, 684, font_uri, art_uri, "88% 48%", 0.21, extra, body)


def _chart_science_tomography(font_uri: str, art_uri: str) -> str:
    # 3 Rule-of-3 Optical Pillars across 9 verified domains!
    # Scale: 40% to 100% (width = 60 percentage points -> makes 94.8% vs 99.9% vs 100% clearly distinguishable AND shows 46.7% -> 78.1% Vision lift!)
    pillars = [
        ("SECURITY & SILICON", "blue", [
            ("Backdoor VPIN", "336 live runs · 9/9 nonces", 100.0, None, "100.0%"),
            ("PTQ Cliff AUROC", "1,080 runs · FP 3 -> 0", 95.4, None, "95.4%"),
            ("TI EdgeAI VPIN", "18 ONNX · +25.0 pp INT8", 94.8, None, "94.8%"),
        ]),
        ("FEDERAL SCIENCE & CODE", "ok", [
            ("ProtBERT 1-Phi_4", "Protein tomography", 99.9, None, "99.9%"),
            ("ESA + NOAA ViT", "2,750 satellite inferences", 99.9, None, "99.9%"),
            ("GSM8K + Code", "Free-form reasoning AUROC", 91.8, None, "91.8%"),
        ]),
        ("AUDIO & VISION MODALITIES", "pink", [
            ("Dead-Mic Veto", "24/30 silence ghosts blocked", 100.0, None, "100.0%"),
            ("Audio ASR VPIN", "Track A speech gate", 95.9, None, "95.9%"),
            ("Vision VPIN Lift", "Non-clinical MedMNIST (200)", 78.1, 46.7, "78.1% (+31.4 pp)"),
        ]),
    ]

    def pct_x(val: float) -> float:
        return max(0.0, min(100.0, (val - 40.0) / 60.0 * 100.0))

    blocks = []
    for pname, tone, items in pillars:
        r_html = []
        for label, meta, val, base_val, readout in items:
            px = pct_x(val)
            if base_val is not None:
                bx = pct_x(base_val)
                span_w = px - bx
                beam = (
                    f'<div class="base-node" style="left: {bx:.2f}%;"></div>'
                    f'<span class="base-lbl" style="left: {bx:.2f}%;">46.7% native</span>'
                    f'<div class="lift-beam" style="left: {bx:.2f}%; width: {span_w:.2f}%;"></div>'
                    f'<div class="dot-node {tone}" style="left: {px:.2f}%;"></div>'
                )
            else:
                beam = (
                    f'<div class="laser-beam {tone}" style="width: {px:.2f}%;"></div>'
                    f'<div class="dot-node {tone}" style="left: {px:.2f}%;"></div>'
                )
            r_html.append(f"""
            <div class="d-row">
              <div class="d-lbl">
                <span class="d-name">{label}</span>
                <span class="d-meta">{meta}</span>
              </div>
              <div class="d-track">
                {beam}
              </div>
              <div class="d-val {tone}">{readout}</div>
            </div>
            """)
        blocks.append(f"""
        <div class="pillar-group {tone}">
          <div class="pillar-tag {tone}">{pname}</div>
          <div class="pillar-rows">{"".join(r_html)}</div>
        </div>
        """)

    # 95% threshold position on 40..100 scale: (95-40)/60 = 91.67%
    extra = """
    .frontier-box {
      flex: 1;
      padding: 16px 24px 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
    }
    .axis-hdr {
      display: grid;
      grid-template-columns: 224px 1fr 158px;
      gap: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 10.5px;
      color: #64748B;
    }
    .axis-ticks {
      position: relative;
      height: 15px;
    }
    .axis-ticks span {
      position: absolute;
      transform: translateX(-50%);
      top: 0;
    }
    .axis-ticks span.t0 { left: 0%; transform: none; color: #94A3B8; }
    .axis-ticks span.t1 { left: 16.67%; }
    .axis-ticks span.t2 { left: 33.33%; }
    .axis-ticks span.t3 { left: 50%; }
    .axis-ticks span.t4 { left: 66.67%; }
    .axis-ticks span.t5 { left: 83.33%; }
    .axis-ticks span.t95 { left: 91.67%; color: #93C5FD; font-weight: 700; }
    .axis-ticks span.t6 { left: 100%; transform: translateX(-50%); color: #E2E8F0; font-weight: 600; }
    .pillars-wrap {
      flex: 1;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      gap: 8px;
      padding: 4px 0;
    }
    .ref-overlay {
      position: absolute;
      top: 0; bottom: 0;
      left: 240px; right: 174px;
      pointer-events: none;
    }
    .ro-line { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255,255,255,0.055); }
    .ro-line.l1 { left: 16.67%; }
    .ro-line.l2 { left: 33.33%; }
    .ro-line.l3 { left: 50%; }
    .ro-line.l4 { left: 66.67%; }
    .ro-line.l5 { left: 83.33%; }
    .ro-line.l95 {
      left: 91.67%;
      width: 1px;
      border-left: 1.5px dashed rgba(96, 165, 250, 0.55);
      background: transparent;
    }
    .ro-line.l100 { left: 100%; background: rgba(255,255,255,0.16); }
    .pillar-group {
      position: relative;
      z-index: 2;
      padding: 8px 0 8px 12px;
      border-left: 3px solid rgba(255,255,255,0.2);
      background: rgba(255, 255, 255, 0.015);
      border-radius: 0 9px 9px 0;
    }
    .pillar-group.blue { border-left-color: #60A5FA; }
    .pillar-group.ok   { border-left-color: #34D399; }
    .pillar-group.pink { border-left-color: #F472B6; }
    .pillar-tag {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.09em;
      margin-bottom: 5px;
    }
    .pillar-tag.blue { color: #93C5FD; }
    .pillar-tag.ok   { color: #6EE7B7; }
    .pillar-tag.pink { color: #F9A8D4; }
    .pillar-rows { display: flex; flex-direction: column; gap: 9px; }
    .d-row {
      display: grid;
      grid-template-columns: 209px 1fr 158px;
      gap: 16px;
      align-items: center;
    }
    .d-lbl { display: flex; flex-direction: column; }
    .d-name { font-size: 13.5px; font-weight: 600; color: #F8FAFC; line-height: 1.15; }
    .d-meta { font-family: "MonoLisa", ui-monospace, monospace; font-size: 10px; color: #64748B; }
    .d-track {
      height: 16px;
      position: relative;
      display: flex;
      align-items: center;
    }
    .d-track::before {
      content: "";
      position: absolute;
      left: 0; right: 0; top: 50%;
      height: 2px;
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.07);
      border-radius: 2px;
    }
    .laser-beam {
      position: absolute;
      left: 0; top: 50%;
      height: 6px;
      transform: translateY(-50%);
      border-radius: 99px;
    }
    .laser-beam.blue { background: linear-gradient(90deg, rgba(29, 78, 216, 0.35), #3B82F6 60%, #60A5FA 100%); }
    .laser-beam.ok   { background: linear-gradient(90deg, rgba(5, 150, 105, 0.35), #10B981 60%, #34D399 100%); }
    .laser-beam.pink { background: linear-gradient(90deg, rgba(190, 24, 93, 0.35), #EC4899 60%, #F472B6 100%); }
    .lift-beam {
      position: absolute;
      top: 50%;
      height: 6px;
      transform: translateY(-50%);
      border-radius: 99px;
      background: linear-gradient(90deg, rgba(148, 163, 184, 0.45), #EC4899 55%, #F472B6 100%);
    }
    .base-node {
      position: absolute;
      top: 50%;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      background: #0B101A;
      border: 2px solid #94A3B8;
      z-index: 3;
    }
    .base-lbl {
      position: absolute;
      top: -13px;
      transform: translateX(-18%);
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 9.5px;
      color: #94A3B8;
      white-space: nowrap;
    }
    .dot-node {
      position: absolute;
      top: 50%;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      border: 2.2px solid #FFFFFF;
      z-index: 4;
    }
    .dot-node.blue { background: #3B82F6; }
    .dot-node.ok   { background: #10B981; }
    .dot-node.pink { background: #EC4899; }
    .d-val {
      font-family: "MonoLisa", ui-monospace, monospace;
      font-size: 13.5px;
      font-weight: 700;
      text-align: right;
      white-space: nowrap;
    }
    .d-val.blue { color: #93C5FD; }
    .d-val.ok   { color: #6EE7B7; }
    .d-val.pink { color: #F9A8D4; }
    """
    body = f"""
    <div class="head-bar">
      {_brand_mark()}
      <div class="head-meta">
        <span class="chip blue">62 TESTED MODEL CHECKPOINTS</span>
        <span class="chip ok">7/9 DOMAINS &gt;= 94.8%</span>
        <span class="chip pink">PRE-REGISTERED BENCHMARKS</span>
      </div>
    </div>
    <div class="title-row">
      <div>
        <div class="h-title">62 models across 9 domains: <span class="hl-blue">94.8% to 100%</span> verified accuracy.</div>
        <div class="h-sub">Calibrated 40% to 100% beam plot grouped into 3 optical pillars, including the +31.4 pp Vision VPIN lift over native baseline.</div>
      </div>
      <div class="legend-inline">
        <span class="leg-item"><span class="leg-sw blue"></span>Security &amp; Silicon</span>
        <span class="leg-item"><span class="leg-sw ok"></span>Federal Science</span>
        <span class="leg-item"><span class="leg-sw pink"></span>Audio &amp; Vision</span>
      </div>
    </div>
    <div class="stage">
      <div class="glass-panel frontier-box">
        <div class="axis-hdr">
          <span>Benchmark Domain</span>
          <div class="axis-ticks">
            <span class="t0">// 40%</span>
            <span class="t1">50%</span>
            <span class="t2">60%</span>
            <span class="t3">70%</span>
            <span class="t4">80%</span>
            <span class="t5">90%</span>
            <span class="t95">95% GATE</span>
            <span class="t6">100%</span>
          </div>
          <span style="text-align:right;">Verified Score</span>
        </div>
        <div class="pillars-wrap">
          <div class="ref-overlay">
            <div class="ro-line l1"></div><div class="ro-line l2"></div><div class="ro-line l3"></div>
            <div class="ro-line l4"></div><div class="ro-line l5"></div><div class="ro-line l95"></div>
            <div class="ro-line l100"></div>
          </div>
          {"".join(blocks)}
        </div>
      </div>
    </div>
    <div class="foot-bar">
      <span><strong>Scale:</strong> Zoomed 40%-100% (origin break //) &middot; Vision VPIN lifts 46.7% -&gt; 78.1% (+31.4 pp)</span>
      <span>SHA-384 Sealed &middot; Non-Clinical Research Only &middot; nuclide-research.com/research</span>
    </div>
    """
    return _wrap_html(1280, 706, font_uri, art_uri, "85% 50%", 0.20, extra, body)


def main() -> int:
    font_uri = _b64(FONT_WOFF2, "font/woff2")
    art_prism = _b64(ART_DIR / "hero-prism-obsidian.webp", "image/webp")
    art_silicon = _b64(ART_DIR / "hero-silicon-monolith.webp", "image/webp")
    art_wave = _b64(ART_DIR / "hero-interferometry-wave.webp", "image/webp")
    art_crystal = _b64(ART_DIR / "hero-crystal-proofs.webp", "image/webp")
    art_caustic = _b64(ART_DIR / "story-caustic-arch.webp", "image/webp")

    jobs = [
        ("gem-chart-core47-zoom.webp", 1280, 574, _chart_core47_zoom(font_uri, art_silicon)),
        ("gem-chart-core47-log.webp", 1280, 574, _chart_core47_log(font_uri, art_prism)),
        ("gem-wordchart-core47-brief.webp", 1280, 720, _chart_wordchart_brief(font_uri, art_silicon)),
        ("gem-chart-vet-backdoor.webp", 1280, 684, _chart_vet_backdoor(font_uri, art_wave)),
        ("gem-chart-ptq-cliffs.webp", 1280, 684, _chart_ptq_cliffs(font_uri, art_caustic)),
        ("gem-chart-science-tomography.webp", 1280, 706, _chart_science_tomography(font_uri, art_crystal)),
    ]

    EDGE_SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    MEDIA_AFTER_DIR.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path="/usr/bin/google-chrome")
        for fname, w, h, html in jobs:
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2)
            page = ctx.new_page()
            page.set_content(html, wait_until="load")
            page.wait_for_timeout(120)
            tmp_png = Path(f"/tmp/optical_{fname}.png")
            page.screenshot(path=str(tmp_png))
            ctx.close()

            im = Image.open(tmp_png).convert("RGB")
            out_path = SHOTS_DIR / fname
            im.save(out_path, "WEBP", quality=92, method=6)
            shutil.copy2(out_path, EDGE_SHOTS_DIR / fname)
            shutil.copy2(out_path, MEDIA_AFTER_DIR / fname)
            tmp_png.unlink(missing_ok=True)
            print(f"RENDERED {fname:36s} | {im.size[0]}x{im.size[1]} | {out_path.stat().st_size:>7,} B")
        browser.close()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
