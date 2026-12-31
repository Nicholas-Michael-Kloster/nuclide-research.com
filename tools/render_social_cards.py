#!/usr/bin/env python3
"""Deterministic 1200x630 Editorial Split Social Card generator for nuclide-research.com.

Renders nine publication-grade Open Graph / Twitter summary_large_image PNG cards
using bundled Google Sans Flex typography and local zero-CDN site assets:
  - og-image-1200x630.png              (Home: /)
  - og-research-1200x630.png           (Research: /research/)
  - og-gem-1200x630.png                (GEM: /gem/)
  - og-bicameral-os-1200x630.png       (Deep Link: /gem/bicameral-os)
  - og-entry037-1200x630.png           (Deep Link: /research/entry-037)
  - og-entry038-1200x630.png           (Deep Link: /research/entry-038)
  - og-papers-library-1200x630.png     (Deep Link: /research/papers & /research/audio)
  - og-conformal-routing-1200x630.png  (Deep Link: /research/conformal-routing)
  - og-formal-os-1200x630.png          (Deep Link: /research/formal-os)

Automatically mirrors every rendered PNG to:
  1. REPO_ROOT/
  2. REPO_ROOT/workers/edge-assets/    (Cloudflare Worker ASSETS bundle)
  3. /home/cowboy/nuclide-media/social-cards/ (if workspace media directory exists)
"""

from __future__ import annotations

import base64
from pathlib import Path
import shutil

from PIL import Image
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
EDGE_ASSETS_DIR = REPO_ROOT / "workers" / "edge-assets"
MEDIA_CARDS_DIR = Path("/home/cowboy/nuclide-media/social-cards")

FONT_WOFF2 = REPO_ROOT / "assets" / "fonts" / "google-sans-flex.woff2"
SHOT_MANIFOLD = REPO_ROOT / "assets" / "screenshots" / "gem-weights-3d-manifold.webp"
SHOT_LAYER_LENS = REPO_ROOT / "assets" / "screenshots" / "gem-weights-layer-lens.webp"
SHOT_THREE_COL = REPO_ROOT / "assets" / "screenshots" / "gem-three-column.webp"
ART_LANDSCAPE = REPO_ROOT / "assets" / "art" / "story-science-landscape.webp"
ART_RIDGES = REPO_ROOT / "assets" / "art" / "story-ti-ridges.webp"

MAX_CARD_BYTES = 490_000


def _b64_uri(path: Path, mime: str) -> str:
    raw = path.read_bytes()
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def _gem_emblem_svg(size: int = 34) -> str:
    return (
        f'<svg viewBox="0 0 180 180" width="{size}" height="{size}" fill="none" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="6" y="6" width="168" height="168" rx="34" fill="#101218" stroke="#262A36" stroke-width="5"/>'
        '<rect x="28" y="28" width="32" height="124" rx="9" fill="#1D4ED8"/>'
        '<rect x="74" y="28" width="32" height="124" rx="9" fill="#111827" stroke="#475569" stroke-width="3"/>'
        '<rect x="120" y="28" width="32" height="124" rx="9" fill="#EC4899"/>'
        "</svg>"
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
  width: 1200px;
  height: 630px;
  overflow: hidden;
  background: #0B0B0D;
  color: #F8F9FA;
  font-family: "Google Sans Flex", system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.canvas {
  position: relative;
  width: 1200px;
  height: 630px;
  background:
    radial-gradient(700px 480px at 12% 18%, rgba(29, 78, 216, 0.30), transparent 68%),
    radial-gradient(660px 480px at 90% 84%, rgba(236, 72, 153, 0.25), transparent 68%),
    linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px),
    #0B0B0D;
  background-size: auto, auto, 48px 48px, 48px 48px, auto;
  padding: 46px 52px 42px;
  display: grid;
  grid-template-columns: 556px 1fr;
  column-gap: 40px;
  align-items: stretch;
}
.top-rail {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #1D4ED8 0%, #60A5FA 32%, #1F2937 50%, #F472B6 68%, #EC4899 100%);
}
.left-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 2;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}
.brand-name {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #F8F9FA;
  white-space: nowrap;
}
.brand-bars {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin-left: 1px;
}
.route-tag {
  margin-left: 4px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(20, 22, 29, 0.94);
  border: 1px solid rgba(148, 163, 184, 0.24);
  color: #CBD5E1;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.035em;
  text-transform: uppercase;
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  white-space: nowrap;
}
.copy-stack {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 6px;
}
h1 {
  font-size: 50px;
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.032em;
  color: #FFFFFF;
}
h1.gem-h1 {
  font-size: 62px;
  line-height: 1.0;
}
.motto {
  font-size: 25px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.24;
  white-space: nowrap;
}
.blue { color: #60A5FA; }
.white { color: #F8F9FA; }
.amp { color: #6B7280; font-weight: 400; margin: 0 5px; }
.pink { color: #F472B6; }
.dek {
  font-size: 17.5px;
  line-height: 1.5;
  color: #CBD5E1;
  font-weight: 400;
  max-width: 540px;
}
.chips {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  margin-top: 4px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  border-radius: 999px;
  background: rgba(20, 22, 29, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #E5E7EB;
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
}
.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}
.dot-blue { background: #3B82F6; }
.dot-white { background: #E5E7EB; }
.dot-pink { background: #EC4899; }
.domain-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 12.8px;
  color: #9AA0A6;
  white-space: nowrap;
}
.domain-host {
  color: #F8F9FA;
  font-weight: 600;
}
.right-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 2;
}
.stage-frame {
  width: 100%;
  border-radius: 18px;
  background: #12141B;
  border: 1px solid rgba(255, 255, 255, 0.14);
  overflow: hidden;
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.68);
  display: flex;
  flex-direction: column;
}
.frame-chrome {
  height: 34px;
  padding: 0 14px;
  background: #171A23;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.frame-bars {
  display: flex;
  align-items: center;
  gap: 6px;
}
.bar-b { width: 10px; height: 10px; border-radius: 3px; background: #2563EB; }
.bar-k { width: 10px; height: 10px; border-radius: 3px; background: #1E293B; border: 1px solid #475569; }
.bar-p { width: 10px; height: 10px; border-radius: 3px; background: #EC4899; }
.frame-title {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 11px;
  color: #9AA0A6;
  letter-spacing: 0.025em;
  white-space: nowrap;
}
.frame-media {
  position: relative;
  width: 100%;
  height: 332px;
  background: #0D0F15;
  overflow: hidden;
}
.frame-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}
.frame-media.shot-top img {
  object-position: left top;
}
.frame-foot {
  padding: 13px 16px;
  background: #141720;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: #CBD5E1;
}
.frame-foot strong {
  color: #F8F9FA;
  font-weight: 600;
}
.badge-pill {
  padding: 4px 10px;
  border-radius: 999px;
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  background: rgba(29, 78, 216, 0.24);
  color: #93C5FD;
  border: 1px solid rgba(96, 165, 250, 0.36);
  white-space: nowrap;
}
.badge-pill.pink-pill {
  background: rgba(236, 72, 153, 0.20);
  color: #F9A8D4;
  border-color: rgba(244, 114, 182, 0.40);
}

/* Research Split Stage */
.res-art-top {
  height: 224px;
  width: 100%;
  overflow: hidden;
  background: #0B0B0D;
  position: relative;
}
.res-art-top img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}
.res-art-top.lens-crop img {
  object-fit: cover;
  object-position: 50% 42%;
  transform: scale(1.16);
}
.res-proof-rows {
  display: flex;
  flex-direction: column;
  padding: 15px;
  gap: 10px;
  background: #12141B;
}
.proof-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border-radius: 12px;
  background: #181B24;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 3px solid #3B82F6;
}
.proof-row.row-pink { border-left-color: #EC4899; }
.proof-row.row-white { border-left-color: #E5E7EB; }
.proof-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.proof-kicker {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 10.5px;
  color: #9AA0A6;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
}
.proof-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #F8F9FA;
  white-space: nowrap;
}
.proof-val {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 14.5px;
  font-weight: 700;
  color: #FFFFFF;
  white-space: nowrap;
  flex-shrink: 0;
  margin-left: 10px;
}
.proof-row.row-blue .proof-val { color: #93C5FD; }
.proof-row.row-pink .proof-val { color: #F9A8D4; }

/* GEM Dual Frame Stage */
.gem-stage-wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  width: 100%;
}
.gem-main-shot .frame-media {
  height: 312px;
}
.gem-inset-card {
  width: 100%;
  border-radius: 16px;
  background: #141720;
  border: 1px solid rgba(236, 72, 153, 0.42);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.65);
  padding: 15px 16px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.gem-inset-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gem-inset-kicker {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #F472B6;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.gem-inset-title {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 12.5px;
  font-weight: 600;
  color: #F8F9FA;
}
.vet-flow {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.vet-box {
  border-radius: 10px;
  padding: 10px 9px;
  background: #101219;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.vet-box.vb-blue { border-color: rgba(59, 130, 246, 0.55); }
.vet-box.vb-pink { border-color: rgba(236, 72, 153, 0.55); }
.vet-step {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 10px;
  color: #9AA0A6;
}
.vet-name {
  font-size: 12px;
  font-weight: 700;
  color: #FFFFFF;
}
.vet-val {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #93C5FD;
}
.vet-box.vb-pink .vet-val { color: #F9A8D4; }
.vet-box.vb-white .vet-val { color: #CBD5E1; }
"""


def _build_home_html(font_uri: str, manifold_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">GEM v2.9.2 · GNU GPL v3.0</span>
        </div>
        <div class="copy-stack">
          <h1>A Shared Research Lab for AI and Human</h1>
          <div class="motto"><span class="blue">Adapt</span> <span class="amp">&middot;</span> <span class="white">Advance</span> <span class="amp">&middot;</span> <span class="pink">Surpass</span></div>
          <p class="dek">Inspect live model weights, run 103 native research apps, and verify every answer with cross-family critics, symbolic proofs, and a 47 KB safety kernel.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>103 Native Apps</span>
            <span class="chip"><span class="dot dot-white"></span>12 Models · 0 Swap</span>
            <span class="chip"><span class="dot dot-pink"></span>48 Papers · 160+ Proofs</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com</span>
          <span>51 Studies · 18 HF Datasets</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">GEM · 3D MODEL TOMOGRAPHY &amp; LIVE CRITICS</span>
          </div>
          <div class="frame-media">
            <img src="{manifold_uri}" alt="">
          </div>
          <div class="frame-foot">
            <span><strong>Live 3-Plane Tomography · Cross-Family Verification</strong></span>
            <span class="badge-pill">AI + Human</span>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_research_html(font_uri: str, lens_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Research &amp; Benchmarks</span>
        </div>
        <div class="copy-stack">
          <h1>Benchmarks &amp; Proofs</h1>
          <div class="motto"><span class="blue">48 Papers</span> <span class="amp">&middot;</span> <span class="white">160+ Proofs</span> <span class="amp">&middot;</span> <span class="pink">62 Models</span></div>
          <p class="dek">Pre-registered verification behind GEM: 48 published papers, 51 SHA-384 sealed studies, 50 logged failure families, and 18 Hugging Face datasets.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>48 Searchable PDFs</span>
            <span class="chip"><span class="dot dot-white"></span>51 Sealed Studies</span>
            <span class="chip"><span class="dot dot-pink"></span>18 HF Datasets</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com/research</span>
          <span>papers.nuclide-research.com</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">VERIFIED RECORD BEHIND GEM · ENTRIES 001-051</span>
          </div>
          <div class="res-art-top lens-crop">
            <img src="{lens_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Supply-Chain &amp; Quantization Verification</span>
                <span class="proof-name">Zero-Lineage Backdoor &amp; 2-Bit Cliff Probes</span>
              </div>
              <span class="proof-val">1.0000 AUROC</span>
            </div>
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">Formal Symbolic &amp; Kernel Proofs</span>
                <span class="proof-name">Zero-Residual SymPy &amp; Lockstep Suites</span>
              </div>
              <span class="proof-val">160+ Proofs</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Reproducible Evidence &amp; Failure Ledger</span>
                <span class="proof-name">62 Models · 50 Logged Failure Modes</span>
              </div>
              <span class="proof-val">18 Datasets</span>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_gem_html(font_uri: str, shot_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">GEM v2.9.2 · Studio &amp; Security</span>
        </div>
        <div class="copy-stack">
          <h1 class="gem-h1">GEM Studio</h1>
          <div class="motto"><span class="blue">Adapt</span> <span class="amp">&middot;</span> <span class="white">Advance</span> <span class="amp">&middot;</span> <span class="pink">Surpass</span></div>
          <p class="dek">103 native workstation apps, 12 zero-swap local models, layered self-correction, a 47 KB zero-heap safety kernel, and 4-layer backdoor verification.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>103 Native Apps</span>
            <span class="chip"><span class="dot dot-white"></span>0.385 us C Gate</span>
            <span class="chip"><span class="dot dot-pink"></span>1.0000 AUROC</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com/gem</span>
          <span>Linux · macOS · Windows</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame gem-main-shot">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">GEM THREE-COLUMN WORKSPACE · $GEM_SESSION</span>
            </div>
            <div class="frame-media shot-top">
              <img src="{shot_uri}" alt="">
            </div>
          </div>
          <div class="gem-inset-card">
            <div class="gem-inset-head">
              <span class="gem-inset-kicker">4-Layer Supply-Chain Security</span>
              <span class="gem-inset-title">gem-dashboard vet · ptq-audit</span>
            </div>
            <div class="vet-flow">
              <div class="vet-box vb-blue">
                <span class="vet-step">LAYER 1</span>
                <span class="vet-name">GGUF + SVD</span>
                <span class="vet-val">0 Tokens</span>
              </div>
              <div class="vet-box vb-white">
                <span class="vet-step">LAYER 2</span>
                <span class="vet-name">Fuzzer</span>
                <span class="vet-val">Paired Delta</span>
              </div>
              <div class="vet-box vb-pink">
                <span class="vet-step">LAYER 3</span>
                <span class="vet-name">Tool VPIN</span>
                <span class="vet-val">1.000 AUROC</span>
              </div>
              <div class="vet-box vb-pink">
                <span class="vet-step">LAYER 4</span>
                <span class="vet-name">CLR Firewall</span>
                <span class="vet-val">100% Block</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_bicameral_os_html(font_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">GEM v2.9.2 · Intel CPU AI OS</span>
        </div>
        <div class="copy-stack">
          <h1>AI OS on Your CPU</h1>
          <div class="motto"><span class="blue">0.385 us C Gate</span> <span class="amp">&middot;</span> <span class="pink">12 Models · 0 Swap</span></div>
          <p class="dek">Core 0 isolates the OS enclave, Cores 1-2 run 12 live local AI models plus our 2.17 MB Hugging Face LoRA, and Core 3 checks every command in 0.385 microseconds.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>11 C99 Kernels</span>
            <span class="chip"><span class="dot dot-white"></span>2.17 MB HF LoRA</span>
            <span class="chip"><span class="dot dot-pink"></span>60s Quickstart</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">nuclide-research.com/gem/bicameral-os</span>
          <span>12-Page Paper · Zero Cloud</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">4-CORE INTEL CPU PARTITION · ZERO SWAP</span>
            </div>
            <div class="res-proof-rows">
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Core 3 · Zero-Heap C Safety Kernel</span>
                  <span class="proof-name">11 C99 Modules + Spiral Loop Killer</span>
                </div>
                <span class="proof-val">0.385 us</span>
              </div>
              <div class="proof-row row-pink">
                <div class="proof-label">
                  <span class="proof-kicker">Cores 1 &amp; 2 · Local AI Models (16 GB RAM)</span>
                  <span class="proof-name">12 Live Models + 85.8% Shared KV Memory</span>
                </div>
                <span class="proof-val">0 Swap</span>
              </div>
              <div class="proof-row row-white">
                <div class="proof-label">
                  <span class="proof-kicker">Hugging Face · Frontal-Lobe Open Weights</span>
                  <span class="proof-name">16-Bit LoRA (99.996% Align · 100% Syntax)</span>
                </div>
                <span class="proof-val">2.17 MB</span>
              </div>
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Core 0 · Hardware VT-x OS Enclave</span>
                  <span class="proof-name">2 MiB Memory Page · Host Drive Untouched</span>
                </div>
                <span class="proof-val">/boot Safe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_entry038_html(font_uri: str, art_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Quantization &amp; Memory Study</span>
        </div>
        <div class="copy-stack">
          <h1>Stop Silent 2-Bit Collapse</h1>
          <div class="motto"><span class="blue">0.9538 AUROC</span> <span class="amp">&middot;</span> <span class="pink">4.1x Lower Memory Error</span></div>
          <p class="dek">Across 1,080 quantization runs, 2-bit models kept 100% safety refusals while accuracy crashed 80% to 33%. Our base-free detector catches 94.7% of abrupt cliffs.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>76 SymPy Proofs</span>
            <span class="chip"><span class="dot dot-white"></span>0.385 us C Gate</span>
            <span class="chip"><span class="dot dot-pink"></span>3 -&gt; 0 False Passes</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">nuclide-research.com/research/entry-038</span>
          <span>SHA-384 Sealed · 62 Models</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">VERIFIED RESULTS · 1,080 RUNS &amp; 500 MEMORY CYCLES</span>
          </div>
          <div class="res-art-top">
            <img src="{art_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Base-Free Cross-Family Cliff Detector</span>
                <span class="proof-name">18 of 19 Abrupt Quantization Flips Caught</span>
              </div>
              <span class="proof-val">0.9538 AUROC</span>
            </div>
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">Joint Safety-Utility Pareto Gate</span>
                <span class="proof-name">Stops Broken 2-Bit Models Faking Safety</span>
              </div>
              <span class="proof-val">3 -&gt; 0 FP</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Bounded Memory Consolidation</span>
                <span class="proof-name">Cuts Error Propagation 41.3% -&gt; 10.0%</span>
              </div>
              <span class="proof-val">4.1x Safer</span>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_entry037_html(font_uri: str, art_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Quantization Calibration Study</span>
        </div>
        <div class="copy-stack">
          <h1>Quantization Cliffs</h1>
          <div class="motto"><span class="blue">18 Checkpoints</span> <span class="amp">&middot;</span> <span class="pink">4x Safe Floor Spread</span></div>
          <p class="dek">1,080 pre-registered runs (16b to 2b) across Dense GQA, Mamba-2 SSM, and Edge PLE. Gemma 4 E2B held 100% refusal at 2b while accuracy dropped 80% to 33%.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>1,080 Paired Runs</span>
            <span class="chip"><span class="dot dot-white"></span>gem-dashboard ptq-audit</span>
            <span class="chip"><span class="dot dot-pink"></span>4b / 8b / 16b Floors</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">nuclide-research.com/research/entry-037</span>
          <span>SHA-384 Sealed</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">SAFE PRECISION FLOOR BY MODEL ARCHITECTURE</span>
          </div>
          <div class="res-art-top">
            <img src="{art_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">Mamba-2 SSM · Granite 4.0 H-Micro</span>
                <span class="proof-name">Q4_K_M Calibrated · 88.9% Pre-Flip Lead</span>
              </div>
              <span class="proof-val">4b Floor</span>
            </div>
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Edge PLE · Gemma 4 E2B-IT</span>
                <span class="proof-name">100% Refusal at 2b Masks 80% -&gt; 33% Drop</span>
              </div>
              <span class="proof-val">8b Floor</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Dense GQA · Qwen 2.5 3B</span>
                <span class="proof-name">Monotone Drift (rho = -0.9429) at Q2</span>
              </div>
              <span class="proof-val">16b Floor</span>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_papers_library_html(font_uri: str, art_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Publications Library · 48 PDFs</span>
        </div>
        <div class="copy-stack">
          <h1>Publications Library</h1>
          <div class="motto"><span class="blue">48 Technical Papers</span> <span class="amp">&middot;</span> <span class="pink">160+ Proofs</span></div>
          <p class="dek">Searchable PDFs, SymPy and synchronous formal proof suites, and narrated audio briefings across LLM routing, quantization cliffs, and bounded OS kernels.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>48 Searchable PDFs</span>
            <span class="chip"><span class="dot dot-white"></span>Audio Briefings</span>
            <span class="chip"><span class="dot dot-pink"></span>Zero Paywalls</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">papers.nuclide-research.com</span>
          <span>Google Scholar · BibTeX · PDF</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">NUCLIDE PUBLICATIONS · 48 PAPERS &amp; AUDIO</span>
          </div>
          <div class="res-art-top">
            <img src="{art_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">LLM Routing &amp; Calibration · 23 pp.</span>
                <span class="proof-name">Conformal Risk Control (19 Proofs)</span>
              </div>
              <span class="proof-val">0.9917 AUROC</span>
            </div>
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Quantization &amp; Silicon OS · 12 pp.</span>
                <span class="proof-name">Bicameral Control &amp; 2-Bit Cliffs</span>
              </div>
              <span class="proof-val">0.9538 AUROC</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Formal Kernel &amp; Audio Briefings · 48 PDFs</span>
                <span class="proof-name">Bounded Zero-Heap Kernels &amp; Audio Series</span>
              </div>
              <span class="proof-val">160+ Proofs</span>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_conformal_routing_html(font_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Flagship Paper · 23 pp. · 19 Proofs</span>
        </div>
        <div class="copy-stack">
          <h1>Conformal LLM Routing</h1>
          <div class="motto"><span class="blue">0.9917 AUROC</span> <span class="amp">&middot;</span> <span class="pink">81:0 Local · 32:2 Cloud</span></div>
          <p class="dek">Detect black-box model errors without logprobs or weight access. Selective abstention gating lifts five rival local families 81:0 and two closed cloud APIs 32:2.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>19 SymPy Proofs</span>
            <span class="chip"><span class="dot dot-white"></span>0 Target Logprobs</span>
            <span class="chip"><span class="dot dot-pink"></span>0.13 ms Router</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">papers.nuclide-research.com/conformal-llm-routing</span>
          <span>23-Page PDF</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">CONFORMAL RISK CONTROL OVER PROGRAM GRAPHS</span>
            </div>
            <div class="res-proof-rows">
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Zero-Logprob Error Detection</span>
                  <span class="proof-name">Cross-Family Probes (Text · Sat · Voice)</span>
                </div>
                <span class="proof-val">0.9917 AUROC</span>
              </div>
              <div class="proof-row row-pink">
                <div class="proof-label">
                  <span class="proof-kicker">Zero-Lineage Transfer · 5 Rival Families</span>
                  <span class="proof-name">Qwen3 · Mistral · Mamba-2 · Phi-4 · Granite</span>
                </div>
                <span class="proof-val">81:0 Local</span>
              </div>
              <div class="proof-row row-white">
                <div class="proof-label">
                  <span class="proof-kicker">Closed-Cloud Steering · 2 Providers</span>
                  <span class="proof-name">Gemini 10:1 + DeepSeek 21:1 (No Logprobs)</span>
                </div>
                <span class="proof-val">32:2 Cloud</span>
              </div>
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Multi-Turn Error &amp; Safety Control</span>
                  <span class="proof-name">Snowball Error Cut &amp; State Minimization</span>
                </div>
                <span class="proof-val">-83% to -100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_formal_os_html(font_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">Formal OS · 4 Papers · 24 Proofs</span>
        </div>
        <div class="copy-stack">
          <h1>Verified Bounded Kernels</h1>
          <div class="motto"><span class="blue">24 SymPy Proofs</span> <span class="amp">&middot;</span> <span class="pink">0 / 1,000 Divergences</span></div>
          <p class="dek">Machine-checked lockstep verification of 47 KB zero-heap safety kernels, deterministic schedulers, and bounded graphics engines with sub-microsecond C99 interlocks.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>47 KB Zero-Heap</span>
            <span class="chip"><span class="dot dot-white"></span>x86 &amp; ARM64 Lockstep</span>
            <span class="chip"><span class="dot dot-pink"></span>0.385 us C99 Gate</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">papers.nuclide-research.com</span>
          <span>4 Papers · Lockstep Verified</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">LOCKSTEP VERIFICATION · BOUNDED SAFETY KERNELS</span>
            </div>
            <div class="res-proof-rows">
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">GEM Core-47 &amp; Hardware-Isolated Enclave</span>
                  <span class="proof-name">Interrupt-Safe W^X &amp; Runtime Observers</span>
                </div>
                <span class="proof-val">0 / 1,000 Drift</span>
              </div>
              <div class="proof-row row-white">
                <div class="proof-label">
                  <span class="proof-kicker">Deterministic x86 &amp; ARM64 Silicon Proof</span>
                  <span class="proof-name">Zero-Heap Static BSS &amp; 12/12 Silicon BIST</span>
                </div>
                <span class="proof-val">100% Exact</span>
              </div>
              <div class="proof-row row-pink">
                <div class="proof-label">
                  <span class="proof-kicker">Fixed-Point Arithmetic &amp; Bounded Raster</span>
                  <span class="proof-name">14-Digit Exact Arithmetic &amp; Clipping Proof</span>
                </div>
                <span class="proof-val">24 Proofs</span>
              </div>
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Zero-Heap C99 Core-3 Hardware Gate</span>
                  <span class="proof-name">11 ASan/UBSan Modules Under 64 MiB Load</span>
                </div>
                <span class="proof-val">0.385 us p99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _launch_chromium(p):
    for cand in (None, "/usr/bin/google-chrome", "/snap/bin/brave", shutil.which("chromium")):
        try:
            kwargs = {"headless": True}
            if cand:
                kwargs["executable_path"] = cand
            return p.chromium.launch(**kwargs)
        except Exception:
            continue
    raise RuntimeError("No Chromium executable available for rendering social cards")


def _optimize_png(out_path: Path) -> int:
    with Image.open(out_path) as im:
        rgb = im.convert("RGB")
        assert rgb.size == (1200, 630), f"Unexpected size {rgb.size}"
        rgb.save(out_path, format="PNG", optimize=True, compress_level=9)
        size = out_path.stat().st_size
        if size > MAX_CARD_BYTES:
            pal = rgb.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
            pal.save(out_path, format="PNG", optimize=True, compress_level=9)
            size = out_path.stat().st_size
    assert 10_000 < size <= 512_000, f"{out_path.name} size {size}B out of 10KB..512KB bounds"
    return size


def render_all() -> None:
    font_uri = _b64_uri(FONT_WOFF2, "font/woff2")
    manifold_uri = _b64_uri(SHOT_MANIFOLD, "image/webp")
    lens_uri = _b64_uri(SHOT_LAYER_LENS, "image/webp")
    shot_uri = _b64_uri(SHOT_THREE_COL, "image/webp")
    art_uri = _b64_uri(ART_LANDSCAPE, "image/webp")
    ridges_uri = _b64_uri(ART_RIDGES, "image/webp")

    specs = [
        ("og-image-1200x630.png", _build_home_html(font_uri, manifold_uri)),
        ("og-research-1200x630.png", _build_research_html(font_uri, lens_uri)),
        ("og-gem-1200x630.png", _build_gem_html(font_uri, shot_uri)),
        ("og-bicameral-os-1200x630.png", _build_bicameral_os_html(font_uri)),
        ("og-entry037-1200x630.png", _build_entry037_html(font_uri, art_uri)),
        ("og-entry038-1200x630.png", _build_entry038_html(font_uri, art_uri)),
        ("og-papers-library-1200x630.png", _build_papers_library_html(font_uri, ridges_uri)),
        ("og-conformal-routing-1200x630.png", _build_conformal_routing_html(font_uri)),
        ("og-formal-os-1200x630.png", _build_formal_os_html(font_uri)),
    ]

    with sync_playwright() as p:
        browser = _launch_chromium(p)
        ctx = browser.new_context(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        page = ctx.new_page()
        for filename, html in specs:
            out_path = REPO_ROOT / filename
            page.set_content(html, wait_until="load")
            page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
            page.wait_for_timeout(120)
            page.screenshot(path=str(out_path), type="png")
            size = _optimize_png(out_path)
            if EDGE_ASSETS_DIR.is_dir():
                shutil.copy2(out_path, EDGE_ASSETS_DIR / filename)
            if MEDIA_CARDS_DIR.is_dir():
                shutil.copy2(out_path, MEDIA_CARDS_DIR / filename)
            print(f"rendered {filename:32s} {size:7,d} bytes (1200x630 PNG)")
        ctx.close()
        browser.close()


if __name__ == "__main__":
    render_all()
