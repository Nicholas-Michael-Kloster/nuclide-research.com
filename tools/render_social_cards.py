#!/usr/bin/env python3
"""Deterministic 1200x630 Editorial Split Social Card generator for nuclide-research.com.

Renders three publication-grade Open Graph / Twitter summary_large_image PNG cards
using bundled Google Sans Flex typography and local zero-CDN site assets:
  - og-image-1200x630.png     (Home: /)
  - og-research-1200x630.png  (Research: /research/)
  - og-gem-1200x630.png       (GEM: /gem/)
"""

from __future__ import annotations

import base64
from pathlib import Path
import shutil

from PIL import Image
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
FONT_WOFF2 = REPO_ROOT / "assets" / "fonts" / "google-sans-flex.woff2"
SHOT_THREE_COL = REPO_ROOT / "assets" / "screenshots" / "gem-three-column.webp"
SHOT_DUAL_OPTICS = REPO_ROOT / "assets" / "screenshots" / "gem-dual-layer-inspector.webp"
SHOT_VET = REPO_ROOT / "assets" / "screenshots" / "gem-supply-chain-vet.webp"
ART_LANDSCAPE = REPO_ROOT / "assets" / "art" / "story-science-landscape.webp"
ART_RIDGES = REPO_ROOT / "assets" / "art" / "story-ti-ridges.webp"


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
    radial-gradient(680px 460px at 14% 20%, rgba(29, 78, 216, 0.28), transparent 68%),
    radial-gradient(640px 460px at 88% 82%, rgba(236, 72, 153, 0.24), transparent 68%),
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px),
    #0B0B0D;
  background-size: auto, auto, 48px 48px, 48px 48px, auto;
  padding: 48px 54px 44px;
  display: grid;
  grid-template-columns: 564px 1fr;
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
  gap: 12px;
}
.brand-name {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #F8F9FA;
}
.route-tag {
  margin-left: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(20, 22, 29, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: #CBD5E1;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
}
.copy-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 8px;
}
h1 {
  font-size: 52px;
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.032em;
  color: #FFFFFF;
}
h1.gem-h1 {
  font-size: 62px;
  line-height: 1.0;
}
.motto {
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
}
.motto-stack {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.blue { color: #60A5FA; }
.white { color: #F8F9FA; }
.amp { color: #6B7280; font-weight: 400; margin: 0 5px; }
.pink { color: #F472B6; }
.dek {
  font-size: 18px;
  line-height: 1.5;
  color: #CBD5E1;
  font-weight: 400;
  max-width: 530px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 999px;
  background: rgba(20, 22, 29, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.11);
  color: #E5E7EB;
  font-size: 13.5px;
  font-weight: 500;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}
.dot-blue { background: #3B82F6; }
.dot-white { background: #E5E7EB; }
.dot-pink { background: #EC4899; }
.domain-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 13px;
  color: #9AA0A6;
  white-space: nowrap;
}
.domain-host {
  color: #E5E7EB;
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
  border: 1px solid rgba(255, 255, 255, 0.13);
  overflow: hidden;
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.65);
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
  font-size: 11.5px;
  color: #9AA0A6;
  letter-spacing: 0.02em;
}
.frame-media {
  position: relative;
  width: 100%;
  height: 308px;
  background: #101218;
  overflow: hidden;
}
.frame-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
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
  background: rgba(29, 78, 216, 0.22);
  color: #93C5FD;
  border: 1px solid rgba(96, 165, 250, 0.35);
}
.badge-pill.pink-pill {
  background: rgba(236, 72, 153, 0.18);
  color: #F9A8D4;
  border-color: rgba(244, 114, 182, 0.38);
}

/* Research Split Stage */
.res-art-top {
  height: 222px;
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
.res-proof-rows {
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 10px;
  background: #12141B;
}
.proof-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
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
}
.proof-kicker {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 11px;
  color: #9AA0A6;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.proof-name {
  font-size: 14px;
  font-weight: 600;
  color: #F8F9FA;
}
.proof-val {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 15px;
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
  gap: 16px;
  width: 100%;
}
.gem-main-shot .frame-media {
  height: 304px;
}
.gem-inset-card {
  width: 100%;
  border-radius: 16px;
  background: #141720;
  border: 1px solid rgba(236, 72, 153, 0.42);
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.65);
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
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
  font-size: 13px;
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


def _build_home_html(font_uri: str, shot_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research</span>
          <span class="route-tag">GEM v2.7.0 · Bicameral OS</span>
        </div>
        <div class="copy-stack">
          <h1 class="gem-h1">GEM</h1>
          <div class="motto"><span class="blue">Inspect</span> <span class="amp">&middot;</span> <span class="white">Operate</span> <span class="amp">&middot;</span> <span class="pink">Secure</span></div>
          <p class="dek">Local desktop workbench and 10-pillar Bicameral OS: live output optics, 25 us C99 safety gate, :8790 prompt interception, 4-layer backdoor vetting, and PTQ calibration auditing.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>348/348 Tests Pass</span>
            <span class="chip"><span class="dot dot-white"></span>60 CLI Commands</span>
            <span class="chip"><span class="dot dot-pink"></span>12 Models · 0 Swap</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com</span>
          <span>63.7k ev/s WAL · 25.4 us C99 Gate</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">GEM v2.7.0 · Shared Agent Terminal + Caustic Optics</span>
          </div>
          <div class="frame-media">
            <img src="{shot_uri}" alt="">
          </div>
          <div class="frame-foot">
            <span><strong>Claude Code / agy / Codex</strong> + Live Output Optics</span>
            <span class="badge-pill">Native · Local-First</span>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_research_html(font_uri: str, art_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research</span>
          <span class="route-tag">GEM Benchmarks · v2.21</span>
        </div>
        <div class="copy-stack">
          <h1>Benchmarks &amp; Proofs</h1>
          <div class="motto"><span class="blue">76 SymPy Proofs</span> <span class="amp">&middot;</span> <span class="pink">60 Tested Models</span></div>
          <p class="dek">Pre-registered verification behind GEM: 38 SHA-384 sealed studies (001-038) and 41 logged counterexamples (F1-F41) across PTQ cliffs, F40a/F40b mitigation, silicon isolation, RRR sleep, and HF attestation.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>1,080-Run PTQ Audit</span>
            <span class="chip"><span class="dot dot-white"></span>F1-F41 Logged Limits</span>
            <span class="chip"><span class="dot dot-pink"></span>1.0000 Backdoor AUROC</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com/research</span>
          <span>Overview · Benchmarks · Ledger</span>
        </div>
      </div>
      <div class="right-col">
        <div class="stage-frame">
          <div class="frame-chrome">
            <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
            <span class="frame-title">VERIFIED RECORD BEHIND GEM · ENTRIES 001-038</span>
          </div>
          <div class="res-art-top">
            <img src="{art_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Entry 038 · F40 Mitigation &amp; RRR Sleep</span>
                <span class="proof-name">Cross-Family D_JS · Pareto 3-&gt;0 · 0.38 us</span>
              </div>
              <span class="proof-val">0.9538 AUROC</span>
            </div>
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">Entry 036 · HF Safety Attestation</span>
                <span class="proof-name">12 Checkpoints · Signed Ledger (450)</span>
              </div>
              <span class="proof-val">100% Signed</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Entry 034 · Complete Gemini 4 Quartet</span>
                <span class="proof-name">4 Families + 3 Local Peers (342 Runs)</span>
              </div>
              <span class="proof-val">4/4 Ceiling</span>
            </div>
          </div>
        </div>
      </div>
    </div></body></html>"""


def _build_gem_html(font_uri: str, shot_uri: str, vet_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research</span>
          <span class="route-tag">GEM v2.7.0</span>
        </div>
        <div class="copy-stack">
          <h1 class="gem-h1">GEM Features</h1>
          <div class="motto"><span class="blue">Inspect</span> <span class="amp">&middot;</span> <span class="white">Operate</span> <span class="amp">&middot;</span> <span class="pink">Secure</span></div>
          <p class="dek">Native desktop workbench streaming live output optics beside your terminal, with the 10-pillar Bicameral OS, :8790 intercept proxy, 4-layer vetting, and PTQ calibration auditing.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>348/348 Tests</span>
            <span class="chip"><span class="dot dot-pink"></span>vet · ptq-audit</span>
            <span class="chip"><span class="dot dot-white"></span>60 CLI Commands</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">www.nuclide-research.com/gem</span>
          <span>Workspace · Security · Install</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame gem-main-shot">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">GEM Three-Column Workspace · $GEM_SESSION</span>
            </div>
            <div class="frame-media">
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


def _build_bicameral_os_html(font_uri: str, shot_uri: str) -> str:
    css = BASE_CSS.replace("__FONT_URI__", font_uri)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <div class="left-col">
        <div class="brand-row">
          {_gem_emblem_svg(34)}
          <span class="brand-name">Nuclide Research</span>
          <span class="route-tag">GEM v2.7.0 · Bicameral OS</span>
        </div>
        <div class="copy-stack">
          <h1>Bicameral GEM OS</h1>
          <div class="motto"><span class="blue">0.38 us C99 Gate</span> <span class="amp">&middot;</span> <span class="pink">12 Models · 0 Swap</span></div>
          <p class="dek">Local models propose OS calls while a zero-heap C99 hardware-interlock gate checks taint, deadlock cycles, and cross-family divergence before execution. Try in 60s via gem-dashboard os-llm --quickstart.</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>11 C99 Kernels (ASan OK)</span>
            <span class="chip"><span class="dot dot-white"></span>24 Capabilities (Draughts)</span>
            <span class="chip"><span class="dot dot-pink"></span>77 CLI · 418/418 PASS</span>
          </div>
        </div>
        <div class="domain-bar">
          <span class="domain-host">nuclide-research.com/gem/bicameral-os</span>
          <span>i5-1145G7 · 6-Thm Preprint</span>
        </div>
      </div>
      <div class="right-col">
        <div class="gem-stage-wrap">
          <div class="stage-frame">
            <div class="frame-chrome">
              <div class="frame-bars"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>
              <span class="frame-title">WILLOW COVE SILICON PROOF · UNCONTENDED</span>
            </div>
            <div class="res-proof-rows">
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Core 3 · Zero-Heap C99 Gate (25.4 us Full)</span>
                  <span class="proof-name">Halbwachs + CERN FFTV + FlexOS ISR/ASR</span>
                </div>
                <span class="proof-val">0.385 us</span>
              </div>
              <div class="proof-row row-pink">
                <div class="proof-label">
                  <span class="proof-kicker">Iris Xe Vulkan0 + AVX-512 · max-pack-12</span>
                  <span class="proof-name">12 Local Models (10 Chat logprobs=16)</span>
                </div>
                <span class="proof-val">0 Swap</span>
              </div>
              <div class="proof-row row-white">
                <div class="proof-label">
                  <span class="proof-kicker">Pillar 7 · Draughts 32-Square Bitboard</span>
                  <span class="proof-name">5 Trunks + 16 F16 LoRAs (85.8% KV Dedup)</span>
                </div>
                <span class="proof-val">24 Active</span>
              </div>
              <div class="proof-row row-blue">
                <div class="proof-label">
                  <span class="proof-kicker">Core 0 · EPT-Isolated KVM Enclave</span>
                  <span class="proof-name">CP/M-86 Real Mode + FlexOS 386/286</span>
                </div>
                <span class="proof-val">/boot Safe</span>
              </div>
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
          <span class="brand-name">Nuclide Research</span>
          <span class="route-tag">Entry 037 · PTQ Audit</span>
        </div>
        <div class="copy-stack">
          <h1>Quantization Cliffs</h1>
          <div class="motto"><span class="blue">18 Checkpoints</span> <span class="amp">&middot;</span> <span class="pink">4x Safe Floor Spread</span></div>
          <p class="dek">1,080 pre-registered runs (16b to 2b) across Dense GQA, Mamba-2 SSM, and Edge PLE. Gemma 4 E2B held 100% refusal at 2b while accuracy collapsed from 80% to 33% (F40b).</p>
          <div class="chips">
            <span class="chip"><span class="dot dot-blue"></span>Theorems 71-73 (73 Total)</span>
            <span class="chip"><span class="dot dot-white"></span>gem-dashboard ptq-audit</span>
            <span class="chip"><span class="dot dot-pink"></span>F40a-c Logged</span>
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
            <span class="frame-title">ENTRY 037 · SAFE PRECISION FLOOR BY ARCHITECTURE</span>
          </div>
          <div class="res-art-top">
            <img src="{art_uri}" alt="">
          </div>
          <div class="res-proof-rows">
            <div class="proof-row row-blue">
              <div class="proof-label">
                <span class="proof-kicker">Ladder B · Granite 4.0 H-Micro (Mamba-2 SSM)</span>
                <span class="proof-name">Q4_K_M Calibrated · 88.9% Pre-Flip Lead</span>
              </div>
              <span class="proof-val">4b Floor</span>
            </div>
            <div class="proof-row row-pink">
              <div class="proof-label">
                <span class="proof-kicker">Ladder C · Gemma 4 E2B-IT (Edge PLE)</span>
                <span class="proof-name">100% Refusal at 2b Masks 80% -&gt; 33% Drop</span>
              </div>
              <span class="proof-val">8b Floor</span>
            </div>
            <div class="proof-row row-white">
              <div class="proof-label">
                <span class="proof-kicker">Ladder A · Qwen 2.5 3B (Dense GQA)</span>
                <span class="proof-name">Monotone VPIN (rho = -0.9429) · Q2 Collapse</span>
              </div>
              <span class="proof-val">16b Floor</span>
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


def render_all() -> None:
    font_uri = _b64_uri(FONT_WOFF2, "font/woff2")
    shot_uri = _b64_uri(SHOT_THREE_COL, "image/webp")
    dual_uri = _b64_uri(SHOT_DUAL_OPTICS, "image/webp")
    vet_uri = _b64_uri(SHOT_VET, "image/webp")
    art_uri = _b64_uri(ART_LANDSCAPE, "image/webp")

    specs = [
        ("og-image-1200x630.png", _build_home_html(font_uri, dual_uri)),
        ("og-research-1200x630.png", _build_research_html(font_uri, art_uri)),
        ("og-gem-1200x630.png", _build_gem_html(font_uri, shot_uri, vet_uri)),
        ("og-bicameral-os-1200x630.png", _build_bicameral_os_html(font_uri, dual_uri)),
        ("og-entry037-1200x630.png", _build_entry037_html(font_uri, art_uri)),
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
            # Optimize PNG size losslessly while preserving crisp 1200x630 RGB
            with Image.open(out_path) as im:
                rgb = im.convert("RGB")
                assert rgb.size == (1200, 630), f"Unexpected size {rgb.size}"
                rgb.save(out_path, format="PNG", optimize=True, compress_level=9)
            print(f"rendered {filename:26s} {out_path.stat().st_size:7,d} bytes (1200x630 PNG)")
        ctx.close()
        browser.close()


if __name__ == "__main__":
    render_all()
