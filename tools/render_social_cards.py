#!/usr/bin/env python3
"""Deterministic 1200x630 Obsidian Optical Studio Social Card generator for nuclide-research.com.

Renders nine museum-grade Open Graph / Twitter summary_large_image PNG cards pairing
bespoke text-free dark optical studio macro photography (assets/art/*.webp) with
bundled Google Sans Flex Swiss/DeepMind vector typography and frosted obsidian metric docks:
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
  2. REPO_ROOT/workers/edge-assets/         (Cloudflare Worker ASSETS bundle)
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
ART_DIR = REPO_ROOT / "assets" / "art"

ART_PRISM = ART_DIR / "hero-prism-obsidian.webp"
ART_SILICON = ART_DIR / "hero-silicon-monolith.webp"
ART_HONEYCOMB = ART_DIR / "hero-studio-honeycomb.webp"
ART_WAVE = ART_DIR / "hero-interferometry-wave.webp"
ART_CRYSTAL = ART_DIR / "hero-crystal-proofs.webp"
ART_HERITAGE = ART_DIR / "hero-heritage-glass.webp"
ART_CAUSTIC = ART_DIR / "story-caustic-arch.webp"

MAX_CARD_BYTES = 490_000


def _b64_uri(path: Path, mime: str) -> str:
    raw = path.read_bytes()
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def _gem_emblem_svg(size: int = 30) -> str:
    return (
        f'<svg viewBox="0 0 180 180" width="{size}" height="{size}" fill="none" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="6" y="6" width="168" height="168" rx="34" fill="#0A0C12" stroke="#262B38" stroke-width="6"/>'
        '<rect x="28" y="28" width="32" height="124" rx="9" fill="#2563EB"/>'
        '<rect x="74" y="28" width="32" height="124" rx="9" fill="#111827" stroke="#64748B" stroke-width="3"/>'
        '<rect x="120" y="28" width="32" height="124" rx="9" fill="#EC4899"/>'
        "</svg>"
    )


STUDIO_CSS = """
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
  background: #020305;
  color: #F8F9FA;
  font-family: "Google Sans Flex", system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.canvas {
  position: relative;
  width: 1200px;
  height: 630px;
  background: #020305;
  overflow: hidden;
}
.bg-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--obj-pos, 72% 50%);
  transform: scale(var(--obj-scale, 1.0));
  z-index: 0;
}
.scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, #020305 0%, rgba(2, 3, 5, 0.96) 36%, rgba(2, 3, 5, 0.72) 54%, rgba(2, 3, 5, 0.16) 78%, rgba(2, 3, 5, 0.04) 100%),
    linear-gradient(180deg, rgba(2, 3, 5, 0.48) 0%, rgba(2, 3, 5, 0.02) 22%, rgba(2, 3, 5, 0.06) 76%, rgba(2, 3, 5, 0.88) 100%);
}
.top-rail {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  z-index: 5;
  background: linear-gradient(90deg, #1D4ED8 0%, #60A5FA 30%, rgba(229, 231, 235, 0.55) 50%, #F472B6 70%, #EC4899 100%);
}
.content {
  position: relative;
  z-index: 3;
  width: 100%;
  height: 100%;
  padding: 40px 52px 34px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 11px;
  white-space: nowrap;
}
.brand-name {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: #F8F9FA;
}
.brand-bars {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin-left: 2px;
}
.route-tag {
  margin-left: 4px;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(8, 10, 16, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #CBD5E1;
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.055em;
  text-transform: uppercase;
}
.hero-col {
  width: 650px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.triad-rule {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.triad-rule span {
  display: block;
  width: 24px;
  height: 2.5px;
  border-radius: 1px;
}
.triad-rule span:nth-child(1) { background: #3B82F6; }
.triad-rule span:nth-child(2) { background: #E5E7EB; }
.triad-rule span:nth-child(3) { background: #EC4899; }
h1 {
  font-size: 54px;
  line-height: 1.03;
  font-weight: 700;
  letter-spacing: -0.034em;
  color: #FFFFFF;
}
h1.compact-h1 {
  font-size: 48px;
}
.motto {
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.24;
  white-space: nowrap;
}
.blue { color: #60A5FA; }
.white { color: #F8F9FA; }
.amp { color: #64748B; font-weight: 400; margin: 0 5px; }
.pink { color: #F472B6; }
.dek {
  font-size: 16.5px;
  line-height: 1.5;
  color: #D1D5DB;
  max-width: 575px;
}
.kpi-dock {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
  max-width: 640px;
  margin-top: 6px;
}
.kpi-dock.cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  max-width: 680px;
}
.kpi-tile {
  padding: 13px 15px;
  border-radius: 12px;
  background: rgba(7, 9, 15, 0.80);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-top: 2px solid rgba(229, 231, 235, 0.45);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.kpi-tile.t-blue {
  border-color: rgba(96, 165, 250, 0.30);
  border-top-color: #3B82F6;
}
.kpi-tile.t-pink {
  border-color: rgba(244, 114, 182, 0.30);
  border-top-color: #EC4899;
}
.kpi-num {
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 20px;
  font-weight: 700;
  color: #FFFFFF;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.kpi-tile.t-blue .kpi-num { color: #93C5FD; }
.kpi-tile.t-pink .kpi-num { color: #F9A8D4; }
.kpi-lbl {
  font-size: 11.5px;
  font-weight: 500;
  color: #9CA3AF;
  line-height: 1.3;
  white-space: nowrap;
}
.footer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 13px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
  font-size: 12.5px;
  color: #9CA3AF;
  white-space: nowrap;
}
.footer-host {
  color: #F8F9FA;
  font-weight: 600;
}
.footer-meta {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}
"""


def _render_card_html(
    *,
    font_uri: str,
    bg_uri: str,
    route_tag: str,
    title_html: str,
    motto_html: str,
    dek: str,
    kpis: list[tuple[str, str, str]],
    host: str,
    footer_right: str,
    obj_pos: str = "72% 50%",
    obj_scale: str = "1.0",
    compact_h1: bool = False,
) -> str:
    css = STUDIO_CSS.replace("__FONT_URI__", font_uri)
    cols_cls = " cols-4" if len(kpis) == 4 else ""
    h1_cls = ' class="compact-h1"' if compact_h1 else ""
    tiles_html = "\n".join(
        f'<div class="kpi-tile {tone}"><div class="kpi-num">{num}</div><div class="kpi-lbl">{lbl}</div></div>'
        for tone, num, lbl in kpis
    )
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{css}</style></head><body>
    <div class="canvas">
      <div class="top-rail"></div>
      <img class="bg-photo" src="{bg_uri}" alt="" style="--obj-pos:{obj_pos};--obj-scale:{obj_scale};">
      <div class="scrim"></div>
      <div class="content">
        <div class="brand-row">
          {_gem_emblem_svg(30)}
          <span class="brand-name">Nuclide Research <span class="brand-bars"><span class="blue">|</span><span class="white">|</span><span class="pink">|</span></span></span>
          <span class="route-tag">{route_tag}</span>
        </div>
        <div class="hero-col">
          <div class="triad-rule"><span></span><span></span><span></span></div>
          <h1{h1_cls}>{title_html}</h1>
          <div class="motto">{motto_html}</div>
          <p class="dek">{dek}</p>
          <div class="kpi-dock{cols_cls}">
            {tiles_html}
          </div>
        </div>
        <div class="footer-bar">
          <span class="footer-host">{host}</span>
          <span class="footer-meta">{footer_right}</span>
        </div>
      </div>
    </div></body></html>"""


def _launch_chromium(p):
    for cand in ("/usr/bin/google-chrome", None, "/snap/bin/brave", shutil.which("chromium")):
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
            # Prefer perceptually clean 256-color quantization without noisy dark-shadow speckling
            try:
                pal = rgb.quantize(colors=256, method=Image.Quantize.LIBIMAGEQUANT)
            except Exception:
                pal = rgb.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
            pal.save(out_path, format="PNG", optimize=True, compress_level=9)
            size = out_path.stat().st_size
    assert 10_000 < size <= 512_000, f"{out_path.name} size {size}B out of 10KB..512KB bounds"
    return size


def render_all() -> None:
    font_uri = _b64_uri(FONT_WOFF2, "font/woff2")
    prism_uri = _b64_uri(ART_PRISM, "image/webp")
    silicon_uri = _b64_uri(ART_SILICON, "image/webp")
    honeycomb_uri = _b64_uri(ART_HONEYCOMB, "image/webp")
    wave_uri = _b64_uri(ART_WAVE, "image/webp")
    crystal_uri = _b64_uri(ART_CRYSTAL, "image/webp")
    heritage_uri = _b64_uri(ART_HERITAGE, "image/webp")
    caustic_uri = _b64_uri(ART_CAUSTIC, "image/webp")

    specs = [
        (
            "og-image-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=prism_uri,
                route_tag="GEM v2.9.3 · GNU GPL v3.0",
                title_html="A Shared Research Lab<br>for AI and Human.",
                motto_html='<span class="blue">Adapt</span><span class="amp">&middot;</span><span class="white">Advance</span><span class="amp">&middot;</span><span class="pink">Surpass</span>',
                dek="Inspect live model weights in 3D, run 103 native apps, and verify every answer with cross-family critics, symbolic proofs, and a 47 KB safety kernel.",
                kpis=[
                    ("t-blue", "103 Apps", "One SHA-384 Bus"),
                    ("", "12 Models", "0 Swap · 16 GB RAM"),
                    ("t-pink", "160+ Proofs", "48 Papers · 51 Studies"),
                ],
                host="www.nuclide-research.com",
                footer_right="100% Free &amp; Open Source · Zero Cloud Lock-In",
                obj_pos="74% 50%",
            ),
        ),
        (
            "og-research-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=crystal_uri,
                route_tag="Research &amp; Benchmarks",
                title_html="Benchmarks &amp; Proofs.",
                motto_html='<span class="blue">48 Papers</span><span class="amp">&middot;</span><span class="white">160+ Proofs</span><span class="amp">&middot;</span><span class="pink">62 Models</span>',
                dek="Pre-registered record behind GEM: 53 SHA-384 sealed studies, 50 failure families, zero-residual SymPy proofs, and 24 public Hugging Face datasets.",
                kpis=[
                    ("t-pink", "1.0000", "Backdoor Vet AUROC"),
                    ("t-blue", "160+ Proofs", "SymPy &amp; Lockstep"),
                    ("", "24 Datasets", "Training + Live Traces"),
                ],
                host="www.nuclide-research.com/research",
                footer_right="papers.nuclide-research.com · SHA-384 Sealed",
                obj_pos="76% 52%",
            ),
        ),
        (
            "og-gem-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=honeycomb_uri,
                route_tag="GEM v2.9.3 · Studio &amp; Security",
                title_html="GEM Studio.",
                motto_html='<span class="blue">Adapt</span><span class="amp">&middot;</span><span class="white">Advance</span><span class="amp">&middot;</span><span class="pink">Surpass</span>',
                dek="103 native workstation apps, 12 zero-swap local models, layered self-correction, a 47 KB zero-heap safety kernel, and 4-layer backdoor verification.",
                kpis=[
                    ("t-blue", "103 Apps", "Linux · macOS · Win"),
                    ("", "0.385 us", "C99 Safety Gate"),
                    ("t-pink", "1.0000", "Tool VPIN AUROC"),
                ],
                host="www.nuclide-research.com/gem",
                footer_right="GNU GPL v3.0 · 60-Second CPU Quickstart",
                obj_pos="76% 50%",
            ),
        ),
        (
            "og-bicameral-os-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=silicon_uri,
                route_tag="Local Silicon Architecture",
                title_html="One Laptop CPU.<br>Twelve Live Models.",
                motto_html='<span class="blue">0.385 us C Gate</span><span class="amp">&middot;</span><span class="pink">Zero Disk Swap</span>',
                dek="Core 0 isolates the OS enclave, Cores 1-2 pack 12 live local AI models plus our 2.17 MB HF LoRA, and Core 3 enforces a 0.385-microsecond C safety kernel.",
                kpis=[
                    ("t-blue", "Core 0", "Isolated OS Enclave"),
                    ("", "Cores 1-2", "12 Models · 0 Swap"),
                    ("t-pink", "Core 3", "0.385 us C99 Gate"),
                ],
                host="nuclide-research.com/gem/bicameral-os",
                footer_right="12-Page Paper · 2.17 MB HF LoRA · Zero Cloud",
                obj_pos="74% 52%",
                compact_h1=True,
            ),
        ),
        (
            "og-entry037-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=wave_uri,
                route_tag="Quantization Calibration Study",
                title_html="Quantization Cliffs.",
                motto_html='<span class="blue">18 Checkpoints</span><span class="amp">&middot;</span><span class="pink">4x Safe Floor Spread</span>',
                dek="1,080 pre-registered runs (16-bit to 2-bit) across Dense GQA, Mamba-2 SSM, and Edge PLE. Gemma 4 E2B held 100% refusal at 2-bit while accuracy dropped 80% to 33%.",
                kpis=[
                    ("t-blue", "4-Bit Floor", "Mamba-2 SSM Safe"),
                    ("t-pink", "8-Bit Floor", "Edge PLE Collapse"),
                    ("", "16-Bit Floor", "Dense GQA Baseline"),
                ],
                host="nuclide-research.com/research/entry-037",
                footer_right="1,080 Paired Runs · gem-dashboard ptq-audit",
                obj_pos="78% 50%",
            ),
        ),
        (
            "og-entry038-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=wave_uri,
                route_tag="4-Layer Supply-Chain Security",
                title_html="Stop Silent<br>2-Bit Collapse.",
                motto_html='<span class="blue">0.9538 AUROC</span><span class="amp">&middot;</span><span class="pink">4.1x Lower Memory Error</span>',
                dek="Catch 94.7% of abrupt quantization cliffs without 16-bit base weights, stop broken 2-bit models from faking safety passes, and cut memory drift 4.1x.",
                kpis=[
                    ("t-pink", "0.9538", "18/19 Flips Caught"),
                    ("t-blue", "3 -> 0 FP", "Joint Pareto Gate"),
                    ("", "4.1x Safer", "Bounded Memory"),
                ],
                host="nuclide-research.com/research/entry-038",
                footer_right="76 SymPy Proofs · 0.385 us C99 Gate · SHA-384",
                obj_pos="78% 50%",
                compact_h1=True,
            ),
        ),
        (
            "og-papers-library-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=crystal_uri,
                route_tag="Publications Library · 48 PDFs",
                title_html="Publications Library.",
                motto_html='<span class="blue">48 Technical Papers</span><span class="amp">&middot;</span><span class="pink">160+ Proofs</span>',
                dek="Searchable PDFs, zero-residual SymPy proofs, and narrated audio briefings across LLM routing, quantization cliffs, and bounded kernels.",
                kpis=[
                    ("t-blue", "48 PDFs", "Zero Paywalls"),
                    ("", "160+ Proofs", "Machine-Checked"),
                    ("t-pink", "0.9917", "Routing AUROC"),
                ],
                host="papers.nuclide-research.com",
                footer_right="Google Scholar · BibTeX · Audio Briefings",
                obj_pos="76% 52%",
            ),
        ),
        (
            "og-conformal-routing-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=caustic_uri,
                route_tag="Flagship Paper · 23 pp. · 19 Proofs",
                title_html="Conformal LLM Routing.",
                motto_html='<span class="blue">0.9917 AUROC</span><span class="amp">&middot;</span><span class="pink">81:0 Local · 32:2 Cloud</span>',
                dek="Detect black-box model errors without target logprobs. Selective abstention lifts five rival local families 81:0 and two cloud APIs 32:2.",
                kpis=[
                    ("t-blue", "0.9917", "Zero-Logprob AUROC"),
                    ("t-pink", "81:0 Local", "5 Rival Families"),
                    ("", "0.13 ms", "19 SymPy Proofs"),
                ],
                host="papers.nuclide-research.com/conformal-llm-routing",
                footer_right="23-Page Technical Paper · Conformal Risk Control",
                obj_pos="74% 52%",
                compact_h1=True,
            ),
        ),
        (
            "og-formal-os-1200x630.png",
            _render_card_html(
                font_uri=font_uri,
                bg_uri=heritage_uri,
                route_tag="Formal OS · 4 Papers · 24 Proofs",
                title_html="Verified Bounded<br>Safety Kernels.",
                motto_html='<span class="blue">24 SymPy Proofs</span><span class="amp">&middot;</span><span class="pink">0 / 1,000 Divergences</span>',
                dek="Machine-checked lockstep verification of 47 KB zero-heap safety kernels, deterministic schedulers, and bounded graphics engines with sub-microsecond C99 interlocks.",
                kpis=[
                    ("t-blue", "47.8 KB", "Zero-Heap C99 Core"),
                    ("", "0 Drift", "x86 &amp; ARM64 Lockstep"),
                    ("t-pink", "0.385 us", "p99 Under 64 MiB Load"),
                ],
                host="papers.nuclide-research.com",
                footer_right="4 Papers · 12/12 Silicon BIST · GNU GPL v3.0",
                obj_pos="74% 50%",
                compact_h1=True,
            ),
        ),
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
