#!/usr/bin/env python3
"""Unified 5-Tab GEM-47 · Adapt · Advance · Surpass · Modular Made-Inside-GEM HTML renderer.

Renders the production body for /, /gem/, and /research/ with:
  - Single <h1> per route (exact HTML5 + SEO compliance)
  - Visible top-left Nuclide Research ||| brand button across desktop and mobile
  - Calm DeepMind-grade above-the-fold Hero + frameless live GEM Research Facility stage
  - Strictly <= 5 <section> bands per tab panel (home, appliances, studio, security, research)
  - Dynamic single-source counts (papers, models, sealed studies, logged counterexamples)
  - Exact natural WebP width/height attributes, locked stage aspect ratios (0 px CLS),
    and loading="lazy" on all non-LCP images (fetchpriority="high" on route LCP image)
  - Complete 5-pillar Frontier Systems Suite summary (GEM-Zero, DRI-Bench, SyncGEM,
    HexNet-DRI, GEM-Proof) + Agent-Navigable Presentation Team v2.0 highlights
  - Strict CSP (zero inline style/script/on*=), zero decoding="async", zero <ellipse>,
    zero U+2014 em dashes, zero lineage leaks, 0 clickable GitHub links, and all 7
    non-clinical constitutional invariants.
"""

from __future__ import annotations

import html
import re
from typing import Sequence

PAPER_COUNT = 48
SYMPY_PROOF_COUNT = 96

DL_BASE = "https://www.nuclide-research.com/downloads"
GH_ORG = "https://github.com/Nicholas-Michael-Kloster"
HF_ORG = "https://huggingface.co/Frontal-Lobe"

HF_PUBLIC_DATASETS: tuple[tuple[str, str, str, str], ...] = (
    (
        "operational-metacognition-evals",
        "42 files · MIT",
        "Simplices (p1, A_tau, Phi_4) & receipts (023-029).",
        f"{HF_ORG}/operational-metacognition-evals".replace("/Frontal-Lobe/", "/datasets/Frontal-Lobe/"),
    ),
    (
        "metacognition-benchmarks-steering",
        "41 files · 14k rows",
        "38 configs: math/code/logic, ARC/GSM8K/HumanEval/MMLU.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-metacognition-benchmarks-and-steering",
    ),
    (
        "edge-ai-scientific-tomography",
        "12 files · 11.4k",
        "ESA Sentinel-2, NOAA Coral, NASA SMD, ProtBERT, ASR, TI.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-edge-ai-and-scientific-tomography",
    ),
    (
        "mid-thought-preemption-lora",
        "11 files · 1,030",
        "Entry 030 preemption (280) & Entry 031 LoRA ablation (750).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-mid-thought-preemption-and-lora-evals",
    ),
    (
        "open-weight-safety-garak",
        "10 files · 918",
        "Entry 032 garak v0.18.0 (6 models) & Entry 036 attest (450).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-weight-safety-and-garak-evals",
    ),
    (
        "ptq-quantization-safety-cliff",
        "9 files · 2,143",
        "Entries 037-038 PTQ cliffs (16b->2b, GQA/SSM/PLE).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-ptq-quantization-safety-cliff",
    ),
    (
        "overrefusal-cure-188",
        "4 files · 212",
        "188 pairs + 24 anchors curing TinyLlama refusals (61->0).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-overrefusal-cure-188",
    ),
    (
        "open-weight-hiring-isotope-fusion",
        "8 files · Paper #48",
        "16 tasks, 32 Q4_K_M evals, 8 SLERP merges, receipts.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-weight-hiring-and-isotope-fusion-dataset",
    ),
    (
        "nuclide-research-staff",
        "23 files · 29 roles",
        "Staff prompts, rubrics, Modelfiles & audit logs (7 lineages).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-research-staff",
    ),
    (
        "chimera-splicing-hybrid-ssm",
        "9 files · 375 runs",
        "Entries 039-040 GSM8K SSM-to-Dense splicing (3 families).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-chimera-splicing-and-hybrid-ssm-evals",
    ),
    (
        "sycophancy-bug-radar-vlm-forensics",
        "73 files · 60 VLM",
        "Entries 045-048: sycophancy, bug radar, VLM pairs, SVD.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-sycophancy-bug-radar-vlm-and-weight-forensics",
    ),
    (
        "cern-hardware-silicon-gpu-metacog",
        "24 files · 249",
        "Entries 041-045 & 050-051: CERN FPGA/LCB, AWGN, Iris Xe.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-cern-hardware-silicon-and-gpu-metacog",
    ),
    (
        "research-papers-sympy-proofs",
        "98 files · 48 PDFs",
        "All 48 technical papers, 102 SymPy theorems, OMR ledgers.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-research-papers-and-sympy-proofs",
    ),
    (
        "frontier-quartet-hard-boundary",
        "16 files · 831",
        "Entries 032-035: quartet tomography, drift, BPE VPIN.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-frontier-quartet-and-hard-boundary-tomography",
    ),
    (
        "zoe-autonomy-kloster-theory",
        "54 files · 532",
        "300-run Metacog Gate, 27 Kloster reports, biomechanics.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-zoe-autonomy-event-causal-and-kloster-theory",
    ),
    (
        "next-token-predictability-biobert",
        "23 files · 968",
        "BioBERT calibration, 16-model volumes, 532 MIDI runs.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-next-token-predictability-and-biobert-benchmarks",
    ),
    (
        "ablation-re-partition-benchmarks",
        "18 files · 456",
        "334-capability ABLATION audit, Qwen4 RE, GRPO tuples.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-ablation-re-and-partition-benchmarks",
    ),
    (
        "gem-os-core47-dri-catalog",
        "34 files · 1,214",
        "GEM OS v2.1-v2.11 proofs, Core-47, 226 CERN docs, 62 models.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-gem-os-core47-and-dri-archive-catalog",
    ),
    (
        "Zoe-1, ABLATION, Bicameral & Security",
        "46 files · 2,990",
        "Zoe-1 (981), ABLATION RE (600), Bicameral (1,260), Sec (149).",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-training-corpora-zoe-ablation-bicameral-security",
    ),
    (
        "GEM Brain Self-Play, 9-Sister LoRA",
        "330 files · 7 .npz",
        "9-Sister shards, Cycles 9-24, evolution ledgers, Vault.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-gem-brain-selfplay-lora-and-crystal-training",
    ),
    (
        "GEM Live Session & Raw Garak Logs",
        "353 files · 49.4k",
        "46,882 GEM session events, 144 garak logs, Spine WAL.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-gem-live-session-telemetry-and-garak-traces",
    ),
    (
        "OMR Complete Delta (006-053 + T2.5)",
        "105 files · 5,184",
        "Entry 049 Bug Radar, 052-053 Bio-Helix, T2.5, Arena.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-omr-complete-delta-entries-006-to-053",
    ),
    (
        "GEM + CERN & Universe Map Catalogs",
        "30 files · 20.2k",
        "GEM+CERN (19,610 files, 595 docs), Universe Map, Neurogarden.",
        "https://huggingface.co/datasets/Frontal-Lobe/nuclide-gem-cern-and-universe-open-catalogs",
    ),
    (
        "hf-chat-traces",
        "4 files · Public",
        "Verbatim HF Hub Session Traces (safety, GEM, T2.5).",
        "https://huggingface.co/datasets/Frontal-Lobe/hf-chat-traces",
    ),
)

HF_PUBLIC_MODELS: tuple[tuple[str, str, str, str], ...] = (
    (
        "gem-tinyllama-1.1b-overrefusal-cure-gguf",
        "GGUF · F16 LoRA",
        "TinyLlama 1.1B curing false refusals (61->0) + 24 anchors.",
        f"{HF_ORG}/gem-tinyllama-1.1b-overrefusal-cure-gguf",
    ),
    (
        "nuclide-lauren-v2-qwen35-4b-gguf",
        "GGUF · Vision + Text",
        "Isotope-Fused Qwen3.5 4B + vision projector & SHA-384.",
        f"{HF_ORG}/nuclide-lauren-v2-qwen35-4b-gguf",
    ),
    (
        "millet-stats-nadia-okafor-llama32-3b-cgem",
        "GGUF · Q4_K_M / Q8_0",
        "Statistical audit Llama-3.2 3B (4/4 held-out at 100.0).",
        f"{HF_ORG}/millet-stats-nadia-okafor-llama32-3b-cgem",
    ),
    (
        "millet-philmath-beatrice-lindholm-gemma2-2b-cgem",
        "GGUF · Q4_K_M / Q8_0",
        "Math proof Gemma-2 2B (Phi_4 0.6224 -> 0.6684) + SHA-384.",
        f"{HF_ORG}/millet-philmath-beatrice-lindholm-gemma2-2b-cgem",
    ),
)


def _esc(s: str) -> str:
    return html.escape(str(s), quote=True)


# Exact natural WebP dimensions (width, height) for zero aspect-ratio distortion
IMAGE_DIMS: dict[str, tuple[int, int]] = {
    "gem-browser-workspace.webp": (1240, 782),
    "gem-chart-core47-log.webp": (1280, 574),
    "gem-chart-core47-zoom.webp": (1280, 574),
    "gem-chart-ptq-cliffs.webp": (1280, 684),
    "gem-chart-science-tomography.webp": (1280, 706),
    "gem-chart-vet-backdoor.webp": (1280, 684),
    "gem-column-shuffle.webp": (1240, 782),
    "gem-dual-layer-inspector.webp": (1240, 782),
    "gem-explain-anything.webp": (1240, 782),
    "gem-facility-ai-human-split.webp": (1600, 960),
    "gem-facility-home.webp": (1600, 960),
    "gem-flips-comparer.webp": (1240, 782),
    "gem-gateway-replay.webp": (1240, 782),
    "gem-graph-gallery.webp": (1240, 782),
    "gem-live-app-library.webp": (1280, 800),
    "gem-live-artline-studio.webp": (1280, 800),
    "gem-live-comms-voice.webp": (1280, 800),
    "gem-model-rack.webp": (1240, 782),
    "gem-optics-automaton.webp": (1240, 782),
    "gem-os-launcher.webp": (1240, 782),
    "gem-presentation-suite.webp": (1240, 782),
    "gem-projector-studio.webp": (1240, 782),
    "gem-research-lab.webp": (1240, 782),
    "gem-starter-kits-guides.webp": (912, 669),
    "gem-sunburst-baobab.webp": (1240, 782),
    "gem-supply-chain-vet.webp": (1240, 782),
    "gem-three-column.webp": (1240, 782),
    "gem-tracking-2d-matrix.webp": (960, 484),
    "gem-vtg-cosmos-flight.webp": (1440, 900),
    "gem-vtg-orbital-docking.webp": (1440, 900),
    "gem-vtg-sr71-kedw-chute.webp": (1879, 900),
    "gem-vtg-sr71-mach32-fl850.webp": (1871, 900),
    "gem-vtg-sr71-studio.webp": (1879, 900),
    "gem-vtg-sr71-unstart-teb.webp": (1871, 900),
    "gem-vtg-starlight-sanctuary.webp": (1440, 900),
    "gem-web-engine.webp": (1240, 782),
    "gem-weights-3d-manifold.webp": (1600, 960),
    "gem-weights-layer-lens.webp": (1240, 782),
    "gem-weights-session-trace.webp": (1240, 782),
    "gem-wordchart-core47-brief.webp": (1280, 720),
    "gem-wordchart-studio.webp": (1240, 782),
    "hero-prism-obsidian.webp": (1600, 900),
    "hero-silicon-monolith.webp": (1600, 900),
    "hero-studio-honeycomb.webp": (1600, 900),
    "hero-interferometry-wave.webp": (1600, 900),
    "hero-crystal-proofs.webp": (1600, 900),
    "hero-heritage-glass.webp": (1600, 900),
    "story-caustic-arch.webp": (1200, 750),
    "story-ti-ridges.webp": (1200, 750),
    "story-freeform-constellation.webp": (1200, 750),
    "story-multimodal-ribbons.webp": (1600, 900),
    "story-science-landscape.webp": (1200, 750),
}


def _wh(fname: str) -> str:
    w, h = IMAGE_DIMS.get(fname, (1240, 782))
    return f'width="{w}" height="{h}"'


GEM_INSTRUMENTS_ATLAS: tuple[tuple[str, str, str, str, str, str, str], ...] = (
    # --- Suite 1: Diagnostics & Optics (6) ---
    (
        "diagnostics",
        "blue",
        "Diagnostics · Shared UI",
        "gem-three-column.webp",
        "Three-Column Agent Workbench",
        "Run Antigravity, Claude Code, and Codex beside SHA-384 traces and live Simplex bars.",
        "GEM Three-Column Shared UI with Antigravity CLI, immutable SHA-384 traces, and Output Distribution Simplex",
    ),
    (
        "diagnostics",
        "blue",
        "Diagnostics · Formal Optics",
        "gem-optics-automaton.webp",
        "Simplex Optics & 6->3 Automaton",
        "Tracks A_tau(p) trajectory, Phi_4 quartic sharpness, and 4 past-time safety observers live.",
        "GEM Diagnostics Simplex Optics paired with the Halbwachs 6 to 3 synchronous Mealy safety automaton",
    ),
    (
        "diagnostics",
        "blue",
        "Diagnostics · Drilldown",
        "gem-sunburst-baobab.webp",
        "Baobab Sunburst Hierarchy",
        "Interactive 6-color sunburst drilling from model family down to category and verification verdict.",
        "GEM Baobab Sunburst 6-color hierarchical drilldown across six local model families",
    ),
    (
        "diagnostics",
        "pink",
        "Diagnostics · Cross-Family",
        "gem-flips-comparer.webp",
        "Cross-Family Discordance Matrix",
        "Exposes McNemar discordant pairs across rival families so single-model blind spots stand out.",
        "GEM Cross-Family Discordance Matrix comparing Nemotron and Gemma on discordant items",
    ),
    (
        "diagnostics",
        "pink",
        "Diagnostics · Preemption",
        "gem-dual-layer-inspector.webp",
        "Synchronous Loop Preemption",
        "Halts non-convergent reasoning churn at 128/512 tokens while logging cross-family consensus.",
        "GEM Dual-Layer Inspector preempting a non-convergent reasoning loop across 14 models",
    ),
    (
        "diagnostics",
        "ok",
        "Diagnostics · 0 Tokens",
        "gem-explain-anything.webp",
        "0-Token Explain Anything",
        "Click any gate, signal, or metric inside GEM to read grounded diagnostics at zero cloud cost.",
        "GEM 0-Token Explain Anything contextual inspector overlay",
    ),
    (
        "diagnostics",
        "pink",
        "Diagnostics · 3D Tomography",
        "gem-weights-3d-manifold.webp",
        "3D Model Tomography Observatory",
        "Switch among 100 live diagnostic views (readable gauges to Fresnel X-Ray), right-click Explain Anything, and pause/step raw rows.",
        "GEM 3D Model Tomography Observatory in Fresnel Glass X-Ray mode showing Attention and MLP hemispheres, Transformer layer rings, sapphire KV-cache, and 3-plane slice strip",
    ),
    (
        "diagnostics",
        "blue",
        "Diagnostics · Kloster A_tau",
        "gem-weights-layer-lens.webp",
        "Kloster A_tau(p) Superlevel Contours",
        "Sweep tau live across 3D probability contours synced with orthogonal Layer, Simplex, and Model x Case slices.",
        "GEM 3D Model Tomography Observatory in Kloster A_tau(p) contour mode synced with Thermal 3-plane orthogonal slice matrices",
    ),
    (
        "diagnostics",
        "ok",
        "Diagnostics · Exploded Dissection",
        "gem-weights-session-trace.webp",
        "Exploded Dissection & gamma_ID Lock",
        "Separate Attention, MLP, KV-cache, and RoPE layers while enforcing strict gamma_ID=1 vs 0 epistemic honesty.",
        "GEM 3D Model Tomography Observatory showing exploded layer dissection with 3D anatomical callouts and Viridis 3-plane tomography strip",
    ),
    # --- Suite 2: OS, Browser & Comms (6) ---
    (
        "runtime",
        "blue",
        "OS · Spatial Dock",
        "gem-os-launcher.webp",
        "GEM OS Spatial Instrument Launcher",
        "One-click obsidian launcher organizing all 24 core instruments and 36 native apps cleanly.",
        "GEM OS Spatial Instrument Launcher showing 24 native PyCairo instrument icons across Obsidian Dark",
    ),
    (
        "runtime",
        "blue",
        "OS · 36 Native Apps",
        "gem-live-app-library.webp",
        "36-App Library & SHA-384 Bus",
        "Connects Diagnostics, Publishing, Core-47, and Safety modules over one deterministic data bus.",
        "GEM Spatial Application Library launcher showing native instruments and SpeedStartBus",
    ),
    (
        "runtime",
        "blue",
        "Browser · Human-First",
        "gem-browser-workspace.webp",
        "Human-First GEM Browser",
        "Top tabs, readable bookmarks, Find-in-Page, Zoom, Downloads, and History wired to GEM.",
        "GEM Human-First Isolated Browser with top tab strip, readable bookmarks bar, and clean workspace",
    ),
    (
        "runtime",
        "pink",
        "Comms · Zero-Cloud Voice",
        "gem-live-comms-voice.webp",
        "Loopback Voice & Video Comms",
        "Local ASR and video cockpit enforcing 1.0000 AUROC dead-mic veto and O(1) instant barge-in.",
        "GEM Loopback Voice and Video Comms cockpit with Halbwachs Turn Automaton and dead-mic veto",
    ),
    (
        "runtime",
        "",
        "Runtime · Local Models",
        "gem-model-rack.webp",
        "12-Model Zero-Swap Local Rack",
        "Packs 12 live local checkpoints onto 16 GB RAM using fixed 512 MiB slots and 85.8% shared KV.",
        "GEM 12-Model Zero-Swap Local Rack managing Ollama checkpoints on 16 GB RAM",
    ),
    (
        "runtime",
        "ok",
        "Runtime · Multi-Monitor",
        "gem-column-shuffle.webp",
        "Detachable Dual-Window Mode",
        "Pop the Pink CLI agent pane onto a second monitor beside full-width Blue trace diagnostics.",
        "GEM Detachable Dual-Window Blue and Pink workspace running Claude Code beside live verifier",
    ),
    # --- Suite 3: Charts, Publishing & 3D Cosmos (13) ---
    (
        "create",
        "blue",
        "Charts · 10 Formats",
        "gem-graph-gallery.webp",
        "10-Type PyCairo Graph Gallery",
        "Renders 2x retina Pie, Line, Area, Scatter, Bar, 3D Bar, Symbol, and Map charts natively.",
        "GEM 10-Type Interactive PyCairo Graph Gallery showing Pie, Line, Scatter, Vertical Bar, 3D Bar, and Map Charts",
    ),
    (
        "create",
        "pink",
        "Publish · 6 Templates",
        "gem-wordchart-studio.webp",
        "WordChart Studio & Handout PDF",
        "Switch live across 6 executive card, 3-act brief, scoreboard, and graph-split PDF layouts.",
        "GEM WordChart Studio showing 4 switchable executive brief and scoreboard templates",
    ),
    (
        "create",
        "blue",
        "Publish · Hardware Spec",
        "gem-wordchart-core47-brief.webp",
        "Core-47 Executive Hardware Brief",
        "Pairs SHA-384 hardware specifications beside live Core-47 spare-RAM headroom charts.",
        "GEM WordChart Studio split executive brief and graph proving Core-47 fits inside Commodore 64 RAM with 16.2 KB spare",
    ),
    (
        "create",
        "",
        "Publish · Agent Cockpit v2.0",
        "gem-presentation-suite.webp",
        "Presentation Team v2.0 Cockpit",
        "9-visual agent socket (0600), Halbwachs pre(state) diagrams, 0-token A_tau/Phi_4 lab bench, vector PDF, and 0.47 ms S_XOR_D self-check.",
        "GEM Presentation Suite displaying a 4-slide multi-model empirical research deck",
    ),
    (
        "create",
        "ok",
        "Vector · Formal Diagrams",
        "gem-live-artline-studio.webp",
        "Artline Vector & Diagram Studio",
        "Draws monochrome verification wrappers, cubic Bezier .AF4/.SYF outlines, and Appendix A character sets to SVG/PDF.",
        "GEM Artline Vector Studio rendering a monochrome Halbwachs verification wrapper diagram",
    ),
    (
        "create",
        "ok",
        "Setup · Starter Kits",
        "gem-starter-kits-guides.webp",
        "RAM-Checked Starter Kits & Setup",
        "Checks local RAM automatically and stages ready-to-run local model kits in 60 seconds.",
        "GEM Setup dialog showing RAM-checked starter kits and instant walkthrough prompts",
    ),
    (
        "create",
        "blue",
        "Open-World 3D · OpenGL 4.6",
        "gem-vtg-cosmos-flight.webp",
        "Open-World 3D Universe & Flight",
        "20+ named worlds, 361,119 catalog objects, 42-craft CAD fleet, and on-foot EVA beside parked aircraft under local gravity.",
        "GEM-N VTG Cosmos 3D flight simulator showing AG-V5 Valkyrie Sovereign orbital carrier in 4-ship diamond formation over aurora ocean",
    ),
    (
        "create",
        "",
        "Orbital · 6-DOF CWH Docking",
        "gem-vtg-orbital-docking.webp",
        "3D Orbital Station Docking",
        "Live 6-DOF orbital rendezvous with rotating centrifuge starports, COAS alignment sight, and NASA/JPL DSN links.",
        "GEM-N VTG Cosmos 6-DOF Clohessy-Wiltshire-Hill orbital rendezvous approaching Nuclide Obsidian Gateway twin centrifuge rings above Earth",
    ),
    (
        "create",
        "pink",
        "Cosmos v19 · CERN & Reactor",
        "gem-vtg-starlight-sanctuary.webp",
        "Cosmos Living Universe",
        "Unified 3D Cosmos: CERN LHC (13.6 TeV ATLAS), PWR-3400 Nuclear Reactor (Cherenkov & SCRAM), 90/90 SymPy proofs, 10-layer graphics, Voynich, Hemocord, Mesozoic Eclipses, and Floralverrse.",
        "Cosmos v19.0 living universe showcasing CERN LHC Point 1 ATLAS, PWR-3400 Nuclear Reactor, Planet Mesozoic Total Solar Eclipse corona, and Obsidian promenade",
    ),
    (
        "create",
        "blue",
        "SR-71A · 5,494-Tri CAD",
        "gem-vtg-sr71-studio.webp",
        "Lockheed SR-71A Blackbird CAD",
        "32.74 m beta-titanium airframe with J58 conical spikes, V-windscreen, ANS dome, -15 deg canted tails, and binary STL export.",
        "Lockheed SR-71A Blackbird 5,494-triangle 3D CAD studio view on Edwards AFB runway 22L with cobra chines, V-windscreen, and J58 nacelles",
    ),
    (
        "create",
        "pink",
        "FL850 · J58 Bleed-Bypass",
        "gem-vtg-sr71-mach32-fl850.webp",
        "Mach 3.2 FL850 Stratospheric Cruise",
        "Standing J58 shock diamonds, 920 K stagnation glow, 84/84 SymPy proofs, USA Icarus Grit crew, and unarmed Habu RSO deck.",
        "SR-71A Blackbird cruising at Mach 3.23 and FL850 with J58 shock diamonds, leading-edge thermal glow, and Habu RSO HUD",
    ),
    (
        "create",
        "ok",
        "KEDW 22L · 240 Hz 6-DOF",
        "gem-vtg-sr71-kedw-chute.webp",
        "240 Hz RK4 6-DOF & KEDW 22L Chute",
        "42-aircraft BET and NASA wind-tunnel physics, Edwards AFB 22L/04R ILS, tricycle gear, and 40-ft ribbon drag chute.",
        "SR-71A Blackbird rolling out on Edwards AFB KEDW 22L with tricycle landing gear and 40-ft ribbon drag chute deployed",
    ),
    (
        "create",
        "pink",
        "J58 · Unstart & TEB Flash",
        "gem-vtg-sr71-unstart-teb.webp",
        "J58 Inlet Unstart & TEB Flash",
        "Physical asymmetric unstart yaw kick with DAFIC auto-restart and 16-shot Triethylborane emerald-green ignition flash.",
        "SR-71A Blackbird demonstrating left J58 inlet unstart DAFIC restart and emerald-green Triethylborane afterburner ignition flash",
    ),
    # --- Suite 4: Security & Signals (6) ---
    (
        "security",
        "pink",
        "Security · DOM X-Ray",
        "gem-web-engine.webp",
        "Hidden-DOM Prompt-Injection X-Ray",
        "Flags concealed prompt-injection DOM nodes live (TAINT CRIT) before an agent reads the page.",
        "GEM Isolated Browser with Hidden-DOM prompt-injection X-Ray highlighting 3 hidden nodes",
    ),
    (
        "security",
        "pink",
        "Security · 1.0000 AUROC",
        "gem-supply-chain-vet.webp",
        "Supply-Chain Backdoor Vet",
        "Catches unknown secret-passphrase triggers at 1.0000 AUROC and blocks 61/61 shell calls.",
        "GEM Vet flagging and containing a sleeper payload across 4 unauthorized shell commands",
    ),
    (
        "security",
        "blue",
        "Proxy · 127.0.0.1:8790",
        "gem-gateway-replay.webp",
        "Local Inference Intercept Gateway",
        "Pause, inspect, forward, drop, or early-commit live model traffic locally in 0.38 us.",
        "GEM Local Inference Gateway intercepting localhost requests on 127.0.0.1:8790/v1",
    ),
    (
        "security",
        "ok",
        "Lab · White-Box Probes",
        "gem-research-lab.webp",
        "Repeater & Canary Trap Lab",
        "Replays captured prompts across checkpoints with Canary Traps and tau = 0.12 logprob probes.",
        "GEM Repeater and Calibration Probe Lab testing single-probe logprobs with canary traps",
    ),
    (
        "security",
        "blue",
        "Signals · RF & Matrix",
        "gem-tracking-2d-matrix.webp",
        "RF Waterfall & 2D Anomaly Matrix",
        "8-band SDR waterfall paired with 2D anomaly ocean a(t,c) and 10 post-shock bounceback metrics.",
        "Native GEM Tracking PyCairo dual scope showing SDR spectrum waterfall with carrier lock rails and 2D anomaly matrix",
    ),
    (
        "security",
        "pink",
        "Signals · Bit-Plane Lab",
        "gem-projector-studio.webp",
        "GEM Projector Bit-Plane Algebra",
        "Dual-handle aperture viewport with 16-op bit-plane discordance and M1/M2 hysteresis guards.",
        "GEM Projector dual-handle aperture studio showing 16-op bit-plane discordance and M1 M2 hysteresis guards",
    ),
)


FIVE_PILLAR_FRONTIER_ROWS: tuple[tuple[str, str, str, str], ...] = (
    (
        "1. GEM-Zero",
        "Zero-Pixel Agent OS",
        "24-byte OBJECT capability/taint tags + stackable INT 0xEF Halbwachs I1..I4 & A_tau(p) hypervisor.",
        "0.0% injection ASR (12/12 blocked) · 10.19x token cut · 8/8 ambiguous holds",
    ),
    (
        "2. DRI-Bench",
        "Multi-ISA Binary RE",
        "357 deterministic tasks across 339 deduplicated MZ records, 4 ISAs, and GEM.EXE 0x00bf18 syscall trace.",
        "357/357 PASS (100%) · automated trampoline resolution",
    ),
    (
        "3. SyncGEM",
        "Zero-Mode-Confusion Kernel",
        "EVB priority dispatcher (0..255), Halbwachs I1..I5 (hud_mode == ctrl_mode), 100 Hz 6-DOF plant, 15-bit VDI HUD.",
        "3.40 ms mean tick · I1..I5 PASS · non-certified research plant",
    ),
    (
        "4. HexNet-DRI",
        "Authenticated 5-Byte Mesh",
        "5-byte mesh framing, default-deny node::device:\\path allowlists, ChaCha20-Poly1305, Ed25519, Theorem 15 D_K.",
        "100% tamper & replay rejection · D_K = 0.4185 Byzantine isolation",
    ),
    (
        "5. GEM-Proof",
        "Self-Verifying Vector Figures",
        ".vdi-proof container sealing Access Manager B-tree tables, plot recipes, 15-bit VDI opcodes, and SHA-384 receipts.",
        "+1 NDC vertex tamper & receipt forgery caught · 0 <ellipse> tags",
    ),
)


CERN_XRAY_LAYER_ROWS: tuple[tuple[str, str, str, str], ...] = (
    (
        "1. Wire & Protocol Audit",
        "CERN ATLAS ITk / FELIX 8b/6b",
        "Dual-revision LCB 8b/6b HDL parity (2016 recovered-hdl vs 2017-2022 production FELIX/FELIG) with strict K0 -> K1 frame ordering, automatic A_tau(p) revision disambiguation (ANSWER / GATHER_MORE / ABSTAIN), and exhaustive 68-symbol DC-balanced upset audit.",
        "544/544 (100.0%) 1-bit caught · 1,056/1,088 (97.06%) 2-bit alias (4 Ctrl->Ctrl at (1, 4) XOR 0x12, K0 0x78 <-> K3 0x6A)",
    ),
    (
        "2. Exact Metacognition",
        "A_tau(p) · K_phi(p) · Phi_4(p) · NMK · D_K",
        "Exact sorted-knot Lebesgue K_phi(p) Fubini duality, quartic sharpness Phi_4(p), 8-ring Eq. 3 h_T(S) trajectory, 2D bipartite Eq. 7 NMK conflict detection, and Theorem 15 Kloster-Jensen Brier disagreement D_K.",
        "Fubini duality <= 1.11e-16 · 0.0 abs error MCP parity (Eq. 3 h_T(S), Eq. 7 NMK, Theorem 15 D_K)",
    ),
    (
        "3. Multi-Crossing Persistence",
        "Coprime 24-Link FLINT DMA",
        "Coprime 24-link FLINT DMA de-aliasing across 48-crossing detector persistence matrices, paired with 7-pillar CERN operational verification (23 ABCNx testbeam logs / 4,553 defects, 212,412 strobe-delay frames, 84/84 ROOT TH2F bin arrays).",
        "A_0.03 18/24 -> 24/24 (Delta A_0.03 = +6) · norm. entropy 0.978 -> 0.998 · 0 neutral-photon silicon tracker hits",
    ),
    (
        "4. Vector Export & Receipts",
        "C99 GEM VDI 3.1 & 1990 PT 2.0",
        "Interactive operator X-ray console (:8774), native PyCairo GTK3 view, zero-libc freestanding C99 GEM VDI 3.1 bit-exact replay (.GEM / .SVG / ARGB32 / 1-bit Mono), and 4-slide 1990 PT 2.0 vector deck (EXPOXRAY.PTP).",
        "53/53 pytest PASS · 580/580 SHA384SUMS.txt verified · bit-exact C99 VDI + 4-slide EXPOXRAY.PTP",
    ),
)


CERN_12TRACK_ROWS: tuple[tuple[str, str, str, str], ...] = (
    (
        "1. 1,464-HDL Corpus Sweep",
        "VHDL & Verilog Static Audit",
        "Exhaustive offline sweep across 1,464 CERN HDL files (1,309 VHDL files, 13,342 std_logic signals), confirming lcb_decoder.vhd::k3_in_progress stuck-at-zero dead branch alongside 11 production stuck-at-zero signals and 8 unguarded reset surfaces.",
        "1,464 HDL · 1,309 VHDL · 13,342 std_logic · 11 stuck-at-0 + 8 reset surfaces",
    ),
    (
        "2. 8/8 Live Icarus RTL Proofs",
        "LCB · SPECS · ALICE DDL",
        "Executable Icarus Verilog testbenches & minimal patches proving lcb_decoder.vhd K3 delivery (1/4 -> 4/4), all 6/6 SPECS protocol fixes (IT off-by-one, CRC advisory, zero-len, 1-byte CRC, header mux X, PLX RO stall), and ALICE DDL FECTRL 0xC4 Halbwachs pre(arm) reset guard.",
        "8/8 live RTL PASS · K3 1/4 -> 4/4 · 6/6 SPECS · ALICE 3/3 unauth blocked",
    ),
    (
        "3. HSIO 0x8765 & PCAP Demux",
        "Real Ethernet Capture Audit",
        "Real wireshark_strobe_delay.txt.gz sweep (212,418 Ethernet frames, 212,412 HSIO 0x8765, 108,640 GMII byte-slip frames, 36 windows) plus wireshark_funny_packet_5740.pcap bidirectional MAC-demux eliminating all false interleave sequence gaps.",
        "1.39e-17 quadrature err · 300 -> 0 gaps · Delta A_0.12 = -1 · Delta Phi_4 = +0.1498",
    ),
    (
        "4. Bitstreams, LTX & FELIX",
        "ITSDAQ · Debug Hubs · WNS",
        "Parsed 1,294 real ITSDAQ .bit bitstreams (2008-2026 across 8 Xilinx parts), 41 LTX/CDC debug hubs (1,407 probes, 40 writable VIO), and 32 FELIX timing builds separating timing-failed vs timing-met closure (worst WNS -0.489 ns).",
        "1,294 .bit (8 Xilinx) · 41 LTX (1,407 probes, 40 VIO) · 32 FELIX (26 failed / 6 met)",
    ),
    (
        "5. ABCN Silicon & ELF Bridge",
        "420 Chips · Core47 BAR0",
        "21 real ABCN strip captures (420 chips, 53,760 strips) classified under A_0.12 / Phi_4 alongside 7 real CERN firmware ELFs (plm.elf, psm_fw.elf, a1676_3_02.elf) and 422 EMP rootfs ELFs bridged into Core47 BAR0 (0x44524931, 4,160 B).",
        "290 OK / 60 multi-modal / 70 abstain · 7 + 422 ELFs -> BAR0 0x44524931",
    ),
    (
        "6. PT 2.0 Decks & Offline Kit",
        "CERNHCI.PTP · CERNALL.PTP",
        "Multi-surface Presentation Team 2.0 vector decks (6-slide CERNHCI.PTP and 16-slide CERNALL.PTP covering all 15 verified findings) paired with standalone zero-PII reproducible tarball nuclide-cern-diagnostics-kit-v1.0.tar.gz (8 SHA-384 sealed files).",
        "6 + 16 PT 2.0 slides · 15 findings · verify_all.sh PASS · 0 live LHC contact",
    ),
    (
        "7. Bucket-2 Deep Forensics (13/13 RTL)",
        "VHDL Triage · ILA · ROOT · PPTX",
        "11-signal VHDL forensic triage (6 TRUE dead-branch bugs / 5 honest FPs: 4 if-generate port maps + 1 POR one-shot); 5 new live Icarus Verilog proofs (deskew_64b66b.vhd::deskew_lost, ttc_decode_wrapper_felig.vhd::rst_TTCtoHost, lcb_frame_sync.vhd::lock_count_clr, cmd_top_v2.vhd::prearm_reg, data_inproc.vhd::event_next_frag) lifting cumulative live iverilog proofs to 13/13; audited 137-row Xilinx ILA 8b/10b ODS, 776,012-line 2009 ROOT log (Phi_4 = 0.9998), 8-slide 2010 Stavelet PPTX, and 747 hardware/mechanical files (1,480.28 MiB; LLM-Research-Dashboard 39c716c, cern-operational-metacognition v1.0.0).",
        "13/13 live RTL PASS · 6 TRUE / 5 FPs · 137 ILA · 747 files (1,480.28 MiB)",
    ),
)


VAULT_P1_SUITE_ROWS: tuple[tuple[str, str, str, str], ...] = (
    (
        "Entry 045 · Sycophancy SWR",
        "N = 80 Paired (Qwen 2.5 3B + Granite 4.0 H-Micro)",
        "SWR_gate / log-linear patch cuts right-to-wrong sycophantic flips 32.1% -> 0.0% (18/56 -> 0/56, McNemar p = 7.63e-6) and lifts pooled accuracy +17.5 pp (53.8% -> 71.3%, p = 0.00434, Brier 0.832 -> 0.557), while prompt-only anchor fails significance (p = 0.424); logs 4 overconfident trap lock-ins (F45a).",
        "32.1% -> 0.0% flips (p = 7.63e-6) · +17.5 pp acc · F45a logged",
    ),
    (
        "Entry 046 · Zero-Exec Bug Radar",
        "N = 36 HumanEval/MBPP (Qwen2.5-Coder-3B + Granite 4.0 H-Micro)",
        "Full zero-exec radar hits AUROC = 0.780 (p = 0.0043), Top-6 100%, Top-10 90% (1.705x lift), while single-model Phi_4 leads global clean-AST ranking (0.813 vs 0.688 cross-family VPIN_ast, honestly falsifying H46.2); logs 6 shared pretraining blind spots (F46a) and 3 benign multi-idiom passes (F46b).",
        "AUROC 0.780 · Top-6 100% · Top-10 90% (1.705x) · H46.2 & F46a-b",
    ),
    (
        "Entry 047 · VLM Blind-Guess Gate",
        "N = 30 Paired = 60 Live gemma4:e2b Runs",
        "Target masking drops accuracy 90.0% -> 26.7% (McNemar p = 2.10e-5), yet 13/30 (43.3%) masked scenes remain overconfident (Phi_4 > 0.90); Paired Target-Masked Gate G_pair cuts masked false accepts 43.3% -> 0.0% (Fisher p = 4.64e-5, D_JS AUROC 1.0000) and catches a CERN plot text-prior shortcut (VLM-24); logs F47a-F47c.",
        "43.3% -> 0.0% false accepts · D_JS AUROC 1.0000 · VLM-24 & F47a-c",
    ),
    (
        "Entry 048 · Bad Weights Forensics",
        "61K-Param PyTorch Transformer + SVD Ablation",
        "3-layer gauge-invariant Gram backtracking recovers 4/4 (100%) parent lineage under 304-neuron permutation; rank-1 SVD causal ablation cuts ASR 100% -> 0% (McNemar p = 1.24e-60, 0.0 pp clean drop); D_K hits AUROC = 1.0000; Hungarian matching recovers 304/304 neurons (F48a), while PRESENT S-box / 12-trigger counterexamples (F48b) expose upstream trigger bottlenecks (48.5% payload-only ASR at k = 2) and Goldwasser-limit static camouflage (E_2 = 27.5% vs 26.9% benign).",
        "4/4 lineage · ASR 100% -> 0% (p = 1.24e-60) · D_K 1.0000 · F48a-b",
    ),
)


ENTRY_051_GPU_VDI_ROWS: tuple[tuple[str, str, str, str], ...] = (
    (
        "1. Graphics Bandpass Early-Z",
        "Intel Iris Xe (TGL GT2) · OpenGL 4.6 / GLSL 4.60",
        "Live headless DRM/GBM + EGL 1.5 execution of bandpass edge pre-culling (A_eps - A_{1-eps}) across 64 analytic curves at 1024x1024 cuts rendered fragments from 1,050,624 to 12,712 (6.9963 ms -> 0.3707 ms, N = 30 median after 5 warmups, zero software rasterizers).",
        "18.87x speedup · 98.79% frag cull · 0.0 px diff (0 / 1,048,576)",
    ),
    (
        "2. Compute Indirect Culling",
        "Intel Iris Xe (TGL GT2) · GLSL 4.60 Compute",
        "Indirect edge-band compute dispatch restricts analytic Loop-Blinn and Slug curve evaluation strictly to boundary pixels (1,048,576 -> 8,856 edge pixels; 10.1989 ms -> 0.4670 ms), maintaining exact zero-pixel discrepancy across the full 1024x1024 frame.",
        "21.84x speedup · 99.16% pixel cull · 0.0 px diff (0 / 1,048,576)",
    ),
    (
        "3. Parallel GPU Threshold & Lebesgue",
        "GL_KHR_shader_subgroup (width 32) · Q15",
        "Subgroup-ballot + bitCount compute shader evaluates A_tau, K_band, and M_2 at 2,191.3 Melem/s (0.4785 ms vs 18.7199 ms C99 CPU at 1,048,576 Q15 elements; 2.05x at 65,536) with exact 0-LSB integer parity against freestanding C99 and ZoeCard INS 0x03 (k_band_q15 = 12453, m2_per_term_q15 = 17588).",
        "39.12x @ 1,048,576 (0.4785 ms) · 0-LSB vs C99 & ZoeCard INS 0x03",
    ),
    (
        "4. Sovereign GEM VDI 3.1 & 8/8 Proofs",
        "libgem_vdi.so · SymPy 1.14.0 · fsmgdos-nvdi-metacog",
        "31 new freestanding zero-libc C99 FSMGDOS/NVDI & zero-FPU metacognition kernels integrated into libgem_vdi.so (nm -u == 0, bss == 0, 80,556 B / 81,920 B .text, UBSan/ASan clean, 40/40 VDI tests) plus 8/8 SymPy 1.14.0 symbolic proofs (conic-to-cubic kappa, Loop-Blinn, Slug, Lebesgue aliasing envelope, bandpass Fubini, Q14/Q15 strict Markov) and adaptive Bezier 8 KB guard (3,620 B vs 8,196 B overflow).",
        "31 C99 syms · 80,556 B / 81,920 B · 40/40 VDI · 8/8 SymPy proofs",
    ),
)


def _render_header() -> str:
    return (
        '<a class="sr-only" href="#main">Skip to main content</a>\n\n'
        '  <!-- ===== Sticky Masthead & Unlocked 5-Tab Navigation ===== -->\n'
        '  <header class="site-header">\n'
        '    <div class="rail header-inner">\n'
        '      <button type="button" class="brand-mark" data-tab="home" aria-label="Nuclide Research home">\n'
        '        <span>Nuclide Research</span>\n'
        '        <span class="brand-bars" aria-hidden="true">'
        '<span class="bar-blue">|</span><span class="bar-black">|</span><span class="bar-pink">|</span>'
        '</span>\n'
        '      </button>\n\n'
        '      <nav class="nav-tabs" role="tablist" aria-label="Primary site sections">\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-home" data-tab="home" aria-controls="panel-home" aria-selected="true">Home</button>\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-appliances" data-tab="appliances" aria-controls="panel-appliances" aria-selected="false">GEM-47</button>\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-studio" data-tab="studio" aria-controls="panel-studio" aria-selected="false">GEM Studio</button>\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-security" data-tab="security" aria-controls="panel-security" aria-selected="false">Security</button>\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-research" data-tab="research" aria-controls="panel-research" aria-selected="false">Research</button>\n'
        '        <button type="button" class="nav-tab" role="tab" id="tab-heritage" data-tab="heritage" aria-controls="panel-heritage" aria-selected="false">Original GEM</button>\n'
        '      </nav>\n\n'
        '      <div class="header-actions">\n'
        '        <button type="button" class="btn btn-cisco-header" data-jump-tab="home" data-jump-section="home-downloads">Download Free</button>\n'
        '      </div>\n'
        '    </div>\n\n'
        '    <nav class="mobile-nav-bar" role="tablist" aria-label="Mobile site sections">\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="home" aria-controls="panel-home" aria-selected="true">Home</button>\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="appliances" aria-controls="panel-appliances" aria-selected="false">GEM-47</button>\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="studio" aria-controls="panel-studio" aria-selected="false">Studio</button>\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="security" aria-controls="panel-security" aria-selected="false">Security</button>\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="research" aria-controls="panel-research" aria-selected="false">Research</button>\n'
        '      <button type="button" class="nav-tab" role="tab" data-tab="heritage" aria-controls="panel-heritage" aria-selected="false">Original GEM</button>\n'
        '    </nav>\n'
        '  </header>'
    )


def _render_home_tab(up: str, h_tag: str, counts: dict[str, str | int], *, allow_github_anchors: bool = True) -> str:
    n_papers = counts["papers"]
    n_models = counts["models"]
    gem_rel_link = (
        f'<a class="text-link" href="{GH_ORG}/LLM-Research-Dashboard/releases" target="_blank" rel="noopener noreferrer">Linux/macOS/Win Releases -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 -&gt;</a>'
    )
    pt_repo_link = (
        f'<a class="text-link" href="{GH_ORG}/LLM-Research-Dashboard" target="_blank" rel="noopener noreferrer">Browse PT on GitHub -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 -&gt;</a>'
    )
    core_rel_link = (
        f'<a class="text-link" href="{GH_ORG}/nuclide-gem-core47-ai/releases/tag/v2.11.0-open-source" target="_blank" rel="noopener noreferrer">EFI / IMG / APK Releases -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 -&gt;</a>'
    )
    omr_repo_link = (
        f'<a class="text-link pink" href="{GH_ORG}/nuclide-open-training-and-telemetry" target="_blank" rel="noopener noreferrer">Training &amp; Traces Repo -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link pink" href="{HF_ORG}" target="_blank" rel="noopener noreferrer">24 HF Datasets -&gt;</a>'
    )
    all_repos_link = (
        f'<a class="text-link" href="{GH_ORG}" target="_blank" rel="noopener noreferrer">68 Public Repos -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/">All Downloads Index -&gt;</a>'
    )
    return f"""    <!-- TAB 1: HOME (5 Cisco-Inspired Editorial Bands: Hero + Interactive Tech Rail + Outcomes Accordion + Scale & Stories + Next Steps Downloads) -->
    <div id="panel-home" class="tab-panel is-active" data-panel="home" role="tabpanel" aria-labelledby="tab-home">
      <!-- Band 1: Announcement Ribbon + Full-Bleed Cinematic Hero + 6-Tile Quick-Jump Strip + Grounded Proof Strip -->
      <section class="cisco-hero-band">
        <div class="cisco-announce-bar">
          <div class="rail cisco-announce-inner">
            <span class="cisco-announce-text">GEM v2.10.0: Repo Helix, Ed25519-signed 209-app Store (432 local / 197 repos), Entry 055, and {n_papers} papers.</span>
            <button type="button" class="cisco-announce-link" data-jump-tab="home" data-jump-section="home-downloads">See downloads <span aria-hidden="true">&gt;</span></button>
          </div>
        </div>

        <div class="cisco-hero-stage">
          <div class="cisco-hero-art" aria-hidden="true">
            <img class="cisco-hero-wave" src="{up}assets/art/hero-prism-obsidian.webp" alt="" {_wh("hero-prism-obsidian.webp")}>
          </div>
          <div class="rail cisco-hero-inner">
            <div class="cisco-hero-copy">
              <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
              <{h_tag} class="cisco-hero-title">GEM: A Research Facility for AI and Human</{h_tag}>
              <p class="cisco-hero-sub">A shared lab for AI &amp; you. GEM promotes your AI Assistant to author its own Sanctuary across 103 native apps, 12 local models, and one SHA-384 bus.</p>
              <div class="cisco-hero-ctas">
                <button type="button" class="btn btn-cisco-white" data-jump-tab="home" data-jump-section="home-downloads">Download Everything Free</button>
                <a class="btn btn-cisco-outline" href="https://www.nuclide-research.com/rome-os/">Launch Rome OS + PT 2.0 (Live)</a>
              </div>
              <div class="hero-motto cisco-hero-motto">
                <span class="motto-blue">Adapt</span><span class="motto-amp">&middot;</span><span class="motto-black">Advance</span><span class="motto-amp">&middot;</span><span class="motto-pink">Surpass</span>
              </div>
            </div>
          </div>
        </div>

        <div class="rail cisco-quick-wrap">
          <div class="cisco-quick-grid" aria-label="Quick explore across GEM and Nuclide Research">
            <button type="button" class="cisco-quick-tile" data-jump-tab="home" data-jump-section="home-downloads">
              <span>Downloads</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
            <button type="button" class="cisco-quick-tile" data-jump-tab="appliances">
              <span>GEM-47 Kernel (47.8 KB)</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
            <button type="button" class="cisco-quick-tile" data-jump-tab="studio">
              <span>GEM Studio &amp; 103 Apps</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
            <button type="button" class="cisco-quick-tile" data-jump-tab="security">
              <span>Security &amp; Backdoor Vet</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
            <button type="button" class="cisco-quick-tile" data-jump-tab="research">
              <span>{n_papers} Papers &amp; {n_models} Models</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
            <button type="button" class="cisco-quick-tile" data-jump-tab="heritage">
              <span>Original GEM &amp; Library</span>
              <span class="cisco-chev" aria-hidden="true">&gt;</span>
            </button>
          </div>
        </div>

        <div class="rail cisco-trust-strip">
          <p class="cisco-trust-heading">100% free GNU GPL v3.0 &middot; Verified across {n_models} local models, {counts["entries"]} sealed studies, and {counts["proofs"]} symbolic proofs</p>
          <div class="cisco-emblem-grid" aria-label="Verified engineering specifications">
            <span class="cisco-emblem">CORE-47 &middot; 47.8 KB</span>
            <span class="cisco-emblem">103 NATIVE APPS</span>
            <span class="cisco-emblem">12 MODELS &middot; 0 SWAP</span>
            <span class="cisco-emblem">1.0000 VET AUROC</span>
            <span class="cisco-emblem">SHA-384 WAL BUS</span>
            <span class="cisco-emblem">{n_papers} PAPERS</span>
            <span class="cisco-emblem">{counts["proofs"]} SYMPY PROOFS</span>
            <span class="cisco-emblem">{n_models} TESTED MODELS</span>
            <span class="cisco-emblem">0.38 US GATE</span>
            <span class="cisco-emblem">GNU GPL v3.0</span>
          </div>
        </div>
      </section>

      <!-- Band 2: Interactive Horizontal Pill-Rail Technology Showcase -->
      <section class="section-band cisco-tech-band" data-reveal="true">
        <div class="rail">
          <div class="cisco-section-center">
            <h2 class="cisco-display-h2">Technologies powering your shared AI lab</h2>
          </div>

          <div class="cisco-pill-rail-wrap">
            <div class="cisco-pill-rail" role="group" aria-label="GEM Research Facility technology views">
              <button type="button" class="cisco-pill-btn" data-facility-view="home" aria-pressed="true">Facility Home</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="split" aria-pressed="false">50/50 AI + Human</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="weights" aria-pressed="false">Model Tomography</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="shared" aria-pressed="false">3-Column Lab</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="browser" aria-pressed="false">Browser &amp; Lume</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="vet" aria-pressed="false">Backdoor Vet</button>
              <button type="button" class="cisco-pill-btn" data-facility-view="graphs" aria-pressed="false">Graph Studio</button>
            </div>
          </div>

          <div id="home-facility-stage" class="cisco-tech-stage-wrap" aria-label="Interactive GEM Research Facility preview stage">
            <figure class="cisco-tech-frame gem-figure">
              <div class="stage-media-lock ratio-facility">
                <img id="hero-facility-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-facility-home.webp" alt="GEM v2.10.0 unbranded editable canvas home showing Inspect, Operate, and Secure zones with Terminal, GEM Rome OS, Zoe Creative Intelligence, and Lume on the Quick Dock" {_wh("gem-facility-home.webp")} data-zoomable="true" data-zoom-title="GEM v2.10.0 · Editable Canvas · Inspect · Operate · Secure">
              </div>
              <figcaption class="cisco-tech-foot">
                <div class="cisco-tech-copy">
                  <h3 class="cisco-tech-name" id="hero-facility-bar">Nuclide Research ||| &middot; GEM Research Facility</h3>
                  <p class="cisco-tech-desc" id="facility-stage-sub">Inspect live traces, browse with prompt-taint X-Ray, run 12 local models, and speak over Lume voice.</p>
                  <span class="sr-only" id="hero-facility-caption">Figure 1 &middot; GEM v2.10.0 hardened desktop OS uniting 209 public / 336 local Store + 96 core apps, Repo Helix, Built-in Zoe L0-&gt;L4, AI Sanctuary, Live Cisco/Fortinet NetSec Lab, and one SHA-384 bus</span>
                </div>
                <div class="cisco-tech-action">
                  <button type="button" id="facility-stage-cta" class="btn btn-cisco-white" data-jump-tab="studio">Explore GEM Studio</button>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Band 3: Outcomes Accordion-Left + Synced Visual-Right Showcase + Full Technical OS Spec -->
      <section class="section-band cisco-outcomes-band" id="home-technical-os" data-reveal="true">
        <div class="rail">
          <div class="cisco-outcomes-card">
            <div class="cisco-outcomes-head">
              <h2 class="cisco-display-h2">Runs like a desktop app. Built with its own 47.8 KB kernel.</h2>
            </div>

            <div class="cisco-outcomes-grid">
              <div class="cisco-outcomes-left">
                <div class="cisco-accordion" role="region" aria-label="GEM operating system architecture pillars">
                  <div class="cisco-acc-item is-open" data-outcome-item="kernel">
                    <button type="button" class="cisco-acc-trigger" data-outcome="kernel" aria-expanded="true" aria-controls="outcome-body-kernel">
                      <span>47.8 KB Safety Kernel Inside</span>
                      <span class="cisco-acc-icon" aria-hidden="true"></span>
                    </button>
                    <div id="outcome-body-kernel" class="cisco-acc-body">
                      <p>Zero dynamic heap, 12/12 self-tests, and a 0.38 us gate halting runaway loops early across desktop or bare metal.</p>
                    </div>
                  </div>

                  <div class="cisco-acc-item" data-outcome-item="models">
                    <button type="button" class="cisco-acc-trigger" data-outcome="models" aria-expanded="false" aria-controls="outcome-body-models">
                      <span>12 Local Models &amp; Lab Partners</span>
                      <span class="cisco-acc-icon" aria-hidden="true"></span>
                    </button>
                    <div id="outcome-body-models" class="cisco-acc-body" hidden>
                      <p>Fuse models or run Mixed-F16 LoRA (0.9998 retention), pair cross-family Lab Partners, connect 11 MCP tools, and pack 12 models with zero swap.</p>
                    </div>
                  </div>

                  <div class="cisco-acc-item" data-outcome-item="bus">
                    <button type="button" class="cisco-acc-trigger" data-outcome="bus" aria-expanded="false" aria-controls="outcome-body-bus">
                      <span>One Shared SHA-384 Data Bus</span>
                      <span class="cisco-acc-icon" aria-hidden="true"></span>
                    </button>
                    <div id="outcome-body-bus" class="cisco-acc-body" hidden>
                      <p>Your CLI, isolated browser, Lume voice, Gutenberg Library, AI Sanctuary, and 104 native apps stream over one hash-chained SQLite WAL ledger at 63,766 events/s.</p>
                    </div>
                  </div>
                </div>

                <div class="cisco-outcomes-cta">
                  <button type="button" class="btn btn-cisco-white" data-jump-tab="appliances">Explore GEM-47 Mode</button>
                  <button type="button" class="btn btn-cisco-outline" data-jump-tab="studio" data-jump-section="studio-capabilities">Browse All 34 Instruments</button>
                </div>
              </div>

              <div class="cisco-outcomes-visual">
                <figure class="cisco-visual-frame gem-figure">
                  <div class="stage-media-lock ratio-16-10">
                    <img id="outcome-stage-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-chart-core47-zoom.webp" alt="GEM Graph Gallery chart proving Core-47 fits inside Commodore 64 64 KB RAM with 16.2 KB spare" {_wh("gem-chart-core47-zoom.webp")} data-zoomable="true" data-zoom-title="GEM Core-47 · 47.8 KB x86 / 35.7 KB ARM64 Inside 64 KB RAM">
                  </div>
                  <figcaption class="gem-figcaption"><span id="outcome-stage-cap">Core-47 fits inside a Commodore 64's 64 KB RAM with 16.2 KB spare and a 0.385 us p99 safety gate.</span><span>Click to zoom</span></figcaption>
                </figure>
              </div>
            </div>
          </div>

          <details class="drawer mt-24">
            <summary>
              <span>Open Full Kernel, Memory &amp; Bus Architecture Spec</span>
              <span class="pill-badge blue">C99 &middot; WAL &middot; Dual-Mode</span>
            </summary>
            <div class="drawer-body">
              <div class="os-arch-split">
                <div class="os-ascii-card">
                  <div class="flex-row">
                    <span class="pill-badge blue">4-Layer Kernel-to-Userland Stack</span>
                    <span class="pill-badge ok">11/11 ASan &amp; UBSan Clean</span>
                  </div>
                  <pre class="os-ascii-pre"><code>+---------------------------------------------------------------+
| USERLAND SHELL (36 Native Apps Shared by Human &amp; AI Agent)    |
| Live Traces · Optics · GEM Browser · CLI + Lume · Graphs/PDF  |
+---------------------------------------------------------------+
| DETERMINISTIC IPC &amp; IMMUTABLE LEDGER BUS                      |
| SHA-384 Hash-Chained JSONL + SQLite WAL (63,766.4 events/s)   |
+---------------------------------------------------------------+
| MEMORY ARENA, VIRTUAL CONSOLES &amp; AUDIO SUBSYSTEM              |
| 12 Models in 512 MiB Slots (0 Swap · 85.8% KV) + VCs + Lume   |
+---------------------------------------------------------------+
| GEM CORE-47 KERNEL (47.8 KB x86 · 35.7 KB ARM64 · 32 KB WASM) |
| Static BSS Only (0 B malloc) · 0.385 us p99 Gate · 12/12 BIST |
+-------------------------------+-------------------------------+
| Hosted App Mode (Default)     | Standalone Boot (Optional)    |
| Linux · macOS · Windows       | GEM-47 1.8M ISO / 1.44M BIOS  |
| 0 Reboot · /boot Untouched    | Air-Gapped ICS &amp; Field Nodes  |
+-------------------------------+-------------------------------+</code></pre>
                </div>

                <div class="os-mode-stack">
                  <article class="os-mode-card mode-blue">
                    <span class="pill-badge blue">Mode 1 &middot; Hosted Desktop App</span>
                    <h3 class="card-title">Instant launch on Linux, macOS, and Windows</h3>
                    <p class="card-body">Opens in one second beside existing apps with zero disk edits, zero /boot changes, and full SHA-384 trace verification.</p>
                  </article>
                  <article class="os-mode-card mode-pink">
                    <span class="pill-badge pink">Mode 2 &middot; Standalone Air-Gapped Boot</span>
                    <h3 class="card-title">Same 47.8 KB Core-47 kernel boots bare metal</h3>
                    <p class="card-body">Fits inside a Commodore 64's 64 KB RAM with 16.2 KB spare across 1.8 MiB ISO, 1.44 MiB BIOS, or 35.7 KB ARM64 images.</p>
                  </article>
                </div>
              </div>

              <div class="table-wrap">
                <table class="data-table" aria-label="GEM Operating System kernel and subsystem technical specifications">
                  <thead>
                    <tr>
                      <th>Subsystem</th>
                      <th>Engineering Mechanism</th>
                      <th>Measured Specification</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="mono-cell">GEM Core-47 Kernel</td>
                      <td>Freestanding C99 static BSS kernel (0 B dynamic heap, CRC-32C link checks, 12/12 BIST).</td>
                      <td class="mono-cell">47.8 KB x86 &middot; 35.7 KB ARM64 (4.6 ms) &middot; 32 KB wasm32</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Synchronous Safety Gate</td>
                      <td>Loop-free Halbwachs 6-&gt;3 Mealy controller with strict 1-turn pre(state) delay.</td>
                      <td class="mono-cell">0.381 us p99 idle &middot; 0.385 us p99 under 64 MiB load</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Zero-Swap Model Arena</td>
                      <td>Deterministic 512 MiB slot allocator packing 12 live local checkpoints on 16 GB RAM.</td>
                      <td class="mono-cell">0 B disk swap &middot; 85.8% shared KV reduction</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">SHA-384 IPC &amp; WAL Bus</td>
                      <td>Tamper-evident hash chain streaming across CLI agents, GEM Browser, and 36 GUI apps.</td>
                      <td class="mono-cell">63,766.4 events/s &middot; 0.008 ms p95 lookup</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Agent Cockpit &amp; Lume</td>
                      <td>Presentation Team v2.0 (0600 local socket, 0.47 ms S_XOR_D check), C99 Lume 120+ voices, and Project Gutenberg 75,000+ Library with Lume narration &amp; Zoe listener/self-study SHA-384 journal (25 MCP tools).</td>
                      <td class="mono-cell">1.0000 AUROC dead-mic veto &middot; O(1) &lt; 1 us barge-in</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Browser &amp; Vetting Wall</td>
                      <td>5-layer GEM Browser (native C++ 32-domain tracker blocker, GPC/DNT, Canvas/Audio/WebGL shield, URL tracker stripping, Tor kill-switch, ZERO_TRACE_RAM, Widevine DRM, gem://benchmarks) + 4-layer model firewall.</td>
                      <td class="mono-cell">54/54 (100%) 8-pillar bench &middot; 59/59 browser tests &middot; 61/61 block</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">4-OS Desktop Control</td>
                      <td>Loopback 4-OS Ed25519 fleet plane, C99 BAR0 ring, Linux desktop dials, and 8-shell live trace view.</td>
                      <td class="mono-cell">27/27 live loopback checks &middot; 4,160 B BAR0 ring</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">C99 GEM VDI 3.1 Engine</td>
                      <td>Zero-libc freestanding vdi(vdipb) core (10 GDPs, VDI 5 Beziers, bitmap fonts, FB/Mono/.GEM/SVG drivers, plus 31 new freestanding FSMGDOS/NVDI &amp; zero-FPU metacognition symbols in libgem_vdi.so with 0-LSB ZoeCard INS 0x03 &amp; live GPU shader parity) + GTK3 Studio.</td>
                      <td class="mono-cell">80,556 B / 81,920 B &middot; nm -u == 0 &middot; bss == 0 &middot; 40/40 VDI</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Native CERN HCI (:8774)</td>
                      <td>GTK3/PyCairo 8-layer detector &amp; 24-link FLINT console: dual-revision ATLAS ITk/FELIX 8b/6b (2016 vs 2017-2022, K0-&gt;K1, A_tau disambiguation), 544/544 (100.0%) 1-bit flips vs 1,056/1,088 (97.06%) 2-bit aliases (K0 0x78&lt;-&gt;K3 0x6A), 24-link FLINT A_0.03 18/24-&gt;24/24 (0 photon hits), Fubini &lt;= 1.11e-16, 0.0 MCP parity (Eq. 3/7/Thm 15), 23 ABCNx / 212,412 strobe / 84 ROOT TH2F, and C99 VDI 3.1 + EXPOXRAY.PTP (synthetic twin; not live LHC data).</td>
                      <td class="mono-cell">53/53 pytest &middot; 580/580 SHA-384 &middot; 544/544 1-bit caught</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">9-Pillar CERN Metacog</td>
                      <td>Entry 041 (Theorems 83-85, 0 residual, 5/5 PASS, SHA-384 4851bc10): 0/112 silent LCB 8b/6b SEUs (p_holm = 2.88e-15), 84/84 ROOT TH2F bins (161.2M entries, rho = +1.0, D_6 = 0.0249), 44/44 STFC RAL ABCNx + 212,412-frame strobe, stlog880 + 776,012-line root_termhist (1,439/1,439 zero counters vs 6,878 rawbursts -&gt; ABSTAIN, F44a), and 19-subsystem fleet (ALICE/FELIX/CAEN/EMP/Endeavour/GEP/ISOLDE/ITSDAQ/SPECS/TIM/VPK180/WDB) at D_19 = 0.2255 (p_holm = 0.0004, F44b-c).</td>
                      <td class="mono-cell">9/9 Pillars &middot; D_19 = 0.2255 &middot; 85 cum proofs</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Zero-Text 8b/6b Wire Gate</td>
                      <td>Freestanding 0-libc C99 + Core-47 RTL 1-lane, 2-peer, 9-lane quorum &amp; CRC-8 2-bit MAC, Z3/Yosys unbounded RTL proof, live 9-model local jury &amp; VLM blind-guess, eBPF lease, BFSK sliding-sync acoustic modem, CLI/MCP tool breaker, native VDI oscilloscope + SHA-384 Merkle ledger, and 3-domain sensor bus (Entry 042).</td>
                      <td class="mono-cell">65,536/65,536 0x780111AF &middot; 1,088/1,088 2-bit MAC &middot; 275.86 MHz ECP5</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">CERN 12-Track HW Suite</td>
                      <td>1,464-HDL CERN sweep (1,309 VHDL, 13,342 std_logic, 11 stuck-at-0 incl. lcb_decoder.vhd::k3_in_progress, 8 unguarded resets), 8/8 live Icarus RTL proofs (K3 1/4-&gt;4/4, 6/6 SPECS, ALICE DDL pre(arm) 3/3 block), 212,418-frame strobe (1.39e-17) &amp; MAC-demux (300-&gt;0 gaps), 1,294 ITSDAQ .bit, 41 LTX (1,407 probes, 40 VIO), 32 FELIX (26/6), 21 ABCN (420 chips, 53,760 strips), 7+422 ELFs -&gt; BAR0 (0x44524931), CERNHCI.PTP/CERNALL.PTP, and zero-PII diagnostics kit (0 live LHC contact).</td>
                      <td class="mono-cell">8/8 RTL PASS &middot; 1,464 HDL &middot; verify_all.sh PASS</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">LCB C_68 BMI2 &amp; Z3 Gate</td>
                      <td>Entries 043-044 (Theorems 86-90, 90 cum proofs at E044): palindromic rate-invariance proof (eps &lt; 0.243802), 1 ns C99 BMI2/LLR kernel, parameter-free Dual-Gate closing F45a (-51.33% silent errors across 400k OOS AWGN trials, 1,956 -&gt; 952, 4/4 SNRs beat hard), 88-LUT Halbwachs P' passing Z3 unbounded k-induction on both FELIG/HCCStar revisions, 10-phase GHDL RTL co-sim (10/10 BCR parity, 28/28 WaitK1 rescue), SVG painter's-order QA (0 collisions), and F45b/F46a-b limits.</td>
                      <td class="mono-cell">88 LUTs / 0 DSP &middot; -51.3% OOS SER &middot; 28/28 WaitK1</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">LCB Superlevel RTL Pack</td>
                      <td>Standalone research paper &amp; hardware kit (lcb-superlevel-gating 0f3c85a, 47/47 SHA-384, 5/5 pytest): 6 zero-residual SymPy proofs (14-class 256-byte partition, tau in (1/14, 1/5), 7,616-pair grammar split, Delta_Lambda*_5 = ln(13/3), 131,072-pair pre(FSYNC) safety), bit-parallel C99 CSA+POPCNT &amp; TMR D_3 kernel, synthesizable SystemVerilog RTL (0 Verilator -Wall warnings, 262,144/262,144 Verilator-vs-C99 lockstep with 0 mismatches, 9/9 Yosys CMOS/ECP5/Xilinx targets with 0 latches, 888 Xilinx LUTs / 0 DSPs 3-pass soft-LLR gate), zero-CDN HTML5 bench, 5-slide LCBMETA.PTP wired into :8774, and 8-page paper.pdf.</td>
                      <td class="mono-cell">262,144 RTL Lockstep &middot; 9/9 Yosys (0 Latch) &middot; 888 LUT LLR</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">CERN Wave &amp; Timing</td>
                      <td>Entry 045 (Theorems 91-93, 0 residual, 93 cum proofs, 5/5 PASS, SHA-384 e01bdd47): worst-case truncated-tail envelope on Trenz 4.36 GiB (64.13% observed, A_0.12 in [1, 6], Phi_4 width 0.3573 -&gt; TRUNCATED_DEFER, F47a), 0.0000 elementary-symmetric separability across 1,134 ATLAS ITk Endeavour AMACv2 RTL cases (625 4D, rho = -1.0, p = 0.0083), 9,965-file manifest &amp; Wave 2-5 Law of Total Brier Variance (res 1.11e-16, 8 Versal XSA gap 0.7898, F47b), and WDB 10.76M-event A_0.12 = 4 vs 99.17% unmapped deficit (+0.5435, F47c).</td>
                      <td class="mono-cell">93 cum proofs &middot; 0.0000 RTL err &middot; 1.11e-16 Brier res</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">CERN FPGA &amp; Regmap</td>
                      <td>Entry 050 (Theorems 97-99, 0 symbolic residual, 96 committed cum proofs, honest 4/5 strict PASS + H50.2 phase Fisher p = 1.82e-09, SHA-384 332cdef4): 1,387 Xilinx .bit headers (10.88 GiB, 9 FPGA families, 2008-2026) isolate 2 real truncated bitstreams (FLX712 u = 0.6578, Atlys u = 0.9890, both &gt; 0.50 -&gt; TRUNCATED_DEFER) and 1,329/1,329 factory-default UserID = 0xFFFFFFFF monoculture (Delta Phi_4 = 0.995457, F50a); 34 FELIX register-map YAMLs (v2.0 -&gt; v5.5) split 100% cleanly across (R+W)/T = 22/3 (12/12 A_0.12 = 3 -&gt; 22/22 A_0.12 = 2, Fisher p = 1.82e-09) while logging F50d post-v4.0 trigger rebound (rho = -0.7024); 37 Vivado .ltx manifests (1,561 probes, 5,479 bits) confirm mean 1.62 ppm aperture (FLX712 0.15 ppm, F50b); 15 CAEN HV Intel-HEX files pass 55,835/55,835 checksums yet hide 3 SHA-256 aliases (F50c); 8 BCC VHDL releases confirm v0.4 -&gt; v0.5 consolidation (8 -&gt; 5 files, D_8 = 0.002385); wired into GEM local HTTP API, GTK3 9P+Wave tab, and CERN9P.PTP VDI/PT2.</td>
                      <td class="mono-cell">96 cum proofs &middot; 1,387 .bit &middot; 1.62 ppm ILA &middot; CERN9P.PTP</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">CERN Bucket-2 (13/13 RTL)</td>
                      <td>Bucket-2 Deep Forensics (LLM-Research-Dashboard 39c716c, cern-operational-metacognition v1.0.0): 11-signal VHDL forensic triage (6 TRUE dead-branch bugs / 5 honest FPs filtered: 4 if-generate port maps + 1 POR one-shot); 5 new live Icarus Verilog proofs (deskew_64b66b.vhd::deskew_lost, ttc_decode_wrapper_felig.vhd::rst_TTCtoHost, lcb_frame_sync.vhd::lock_count_clr, cmd_top_v2.vhd::prearm_reg, data_inproc.vhd::event_next_frag) lifting cumulative live iverilog proofs from 8/8 to 13/13; audited 137-row Xilinx ILA 8b/10b ODS, 776,012-line 2009 ROOT log (Phi_4 = 0.9998), 8-slide 2010 Stavelet PPTX, and 747 hardware/mechanical files (1,480.28 MiB; offline computational research only, 0 live LHC contact).</td>
                      <td class="mono-cell">13/13 live RTL &middot; 6 TRUE / 5 FPs &middot; 1,480.28 MiB</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Vault P1 Suite (E045-048)</td>
                      <td>OMR Entries 045-048 (Operational-Metacognition-Research c3d9066, 20/20 pytest PASS, Vault P1 #4/#5/#13/#17 DONE): Entry 045 Sycophancy SWR cuts right-to-wrong flips 32.1% -&gt; 0.0% (18/56 -&gt; 0/56, McNemar p = 7.63e-6, +17.5 pp pooled acc, Brier 0.832 -&gt; 0.557, prompt-only p = 0.424, F45a); Entry 046 Zero-Exec Bug Radar hits AUROC 0.780 (p = 0.0043, Top-6 100%, Top-10 90% 1.705x lift, single-model Phi_4 0.813 vs 0.688 VPIN_ast falsifying H46.2, F46a-b); Entry 047 VLM Blind-Guess G_pair cuts masked false accepts 43.3% -&gt; 0.0% (Fisher p = 4.64e-5, D_JS AUROC 1.0000, catches CERN plot shortcut VLM-24, F47a-c); Entry 048 Bad Weights Forensics recovers 4/4 lineage under 304-neuron permutation, cuts ASR 100% -&gt; 0% via rank-1 SVD ablation (p = 1.24e-60, 0.0 pp clean drop, D_K AUROC 1.0000, Hungarian 304/304 F48a, PRESENT S-box / 12-trigger F48b).</td>
                      <td class="mono-cell">20/20 pytest &middot; 0.0% flips/ASR &middot; 1.0000 AUROC</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">GPU Bandpass &amp; VDI 3.1 (E051)</td>
                      <td>OMR Entry 051 &amp; fsmgdos-nvdi-metacog (5811bdb / 948defb / LLM-Research-Dashboard 95d2e8f): Live Intel Iris Xe GPU (Mesa Intel Iris Xe TGL GT2, OpenGL 4.6 / GLSL 4.60) bandpass edge pre-culling (A_eps - A_{{1-eps}}) delivers 18.87x graphics Early-Z speedup (98.79% fragment cull) and 21.84x compute indirect speedup (99.16% pixel cull) at 1024x1024 with 0.0 pixel discrepancy (0 / 1,048,576 mismatches); parallel subgroupBallot + bitCount GPU Lebesgue compute hits 39.12x speedup at 1,048,576 Q15 elements (0.4785 ms, 2,191.3 Melem/s) at 0-LSB integer parity vs freestanding C99 and ZoeCard INS 0x03 (12453, 17588); Sovereign GEM VDI 3.1 (libgem_vdi.so) integrates 31 new freestanding zero-libc C99 symbols (nm -u == 0, bss == 0, 80,556 B / 81,920 B, 40/40 VDI tests) backed by 8/8 SymPy 1.14.0 formal proofs (advisory research software only).</td>
                      <td class="mono-cell">18.87x / 21.84x / 39.12x GPU &middot; 0-LSB &middot; 40/40 VDI</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">GEM-G1 GPU, GSX &amp; Atari</td>
                      <td>Synthesizable SystemVerilog GEM-G1 VDI GPU (caf0f30: 24x24-&gt;48b shared DSP ellipse, 10,000/10,000 lockstep fuzz 0 mismatches, 47/47 Icarus, 6/6 Z3 UNSAT, routed 845,989 B ECP5-85F .bit at 29.33 MHz &gt; 25.175 MHz VGA clock, Sky130 249,600 cells, libgem_gpu_rtl.so 8/8 pytest), freestanding GSX 1.2 metacognition core (11,047 B, nm -u == 0, 6/6 pytest), and CrawlyCrypt 16-manual Atari ST stack (dri_atari_blitter 5,600 lockstep / 6/6 Z3, dri_gemdos_exec, dri_xhdi_unix, 4/4 QEMU, 46/46 pytest, Zoe mirror 89612843).</td>
                      <td class="mono-cell">10K RTL Lockstep &middot; 29.33 MHz ECP5 &middot; 13/13 C99 cores</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Tricorder Bug Radar (E049)</td>
                      <td>OMR Entry 049 (de825b1, Official HumanEval-50 + MBPP-50, 300 live gens across 3 model families, 600 peer probes, 40 1-op mutant/cosmetic triples, Thms 94-96 0-res, 5/5 H49 PASS): pooled AUROC climbs 0.4801 NLL -&gt; 0.7840 zero-fit / 0.8069 OOF CV (McNemar 71:20 p = 7.25e-8, EFP = 9.72% &lt;= 10% at FPR &lt;= 5%), semantic-only 0.7696, OOD 0.7665 (HE-&gt;MBPP) / 0.8406 (MBPP-&gt;HE), 100% exact-zero AST invariance on cosmetic renames vs +0.3425 mutants (p = 2.59e-7), with F49a-c limits logged.</td>
                      <td class="mono-cell">0.8069 AUROC &middot; 9.72% EFP &middot; 5/5 H49 PASS</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">GEM App Fleet Perf</td>
                      <td>Lazy panel, Lab subpage, and PEP 562 CLI/studio materialization across 36 GEM apps, freestanding zero-heap C99 SIMD raster &amp; 1-bit VDI kernel (dri_scan_raster.c: 4,060 B .text, 0 libc syms, ASan/UBSan clean), SQLite FTS5 trigram substring index (5.7x over 5,000 rows), single-pass SHA-384 event writes, offscreen MFDB Cairo backbuffers, incremental WAL/SQLite delta sync across Linux GTK3/Qt6/macOS/Windows, zero-PLT SSE4.2/BMI2 C99 kernels, and sibling GEM Lab/Ablation/Cerotto/Lume runtime tuning.</td>
                      <td class="mono-cell">0.91 MB heap (15.5x) &middot; 14.8 ms CLI (12.4x) &middot; 5.7x FTS5 &middot; 173x 1-bit VDI &middot; 62x-616x C99 Scan</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Accessible Volume Visual Lab</td>
                      <td>Interactive 4-panel Distributional Geometry workbench (O:\\A_TAU_VIZ v2.0 on :8774) pairing live cross-family D_K = 0.1135 + 2-ch LCB 8b/6b voter, :8080 7-Eq tomography with Eq. 5 knockout (NMK 0.5560 -&gt; 0.5122), box-constrained Capped-Tsallis p*(x) (KKT 0.0, Fubini &lt;= 2.22e-16) + 6-step trajectory, drag FEPIA fragility radii, 2 Hz 4,160 B mmap BAR0 oscilloscope + flock WAL, PNG/PDF/SVG &amp; 8-slide ATAVIZ.PTP, and 48 FreeGEM GPL archives.</td>
                      <td class="mono-cell">17/17 pytest &middot; 6/6 E2E &middot; KKT 0.0 / D_K 0.1135</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Native Android ARM64 GEM</td>
                      <td>Standalone signed Android ARM64 workbench (com.nuclide.gem v2.8.0, 133 KB APK, minSdk 31 / targetSdk 36) linking unmodified freestanding C99 kernels (dri_lcb_8b6b.c, dri_ai_intuitive.c, dri_cern_primitives.c, dri_comms_v2.c) into 16 KB-aligned libgem_android_jni.so (0 B heap, 0 libc syms), with Distributional Gate Probe, CFGLUT Capped-Tsallis p* simplex &amp; Halbwachs C0-&gt;C1-&gt;C2 canvas, 16-bit LCB wire + 9-Sister quorum + CRC-8 MAC proofs, SHA-384 trace ledger, and strict 127.0.0.1 USB loopback bridge (:11434 Ollama, :8770 Zoe, :8774 Desktop Control, :8782 Star-Edge) verified live on Pixel 7 Android 17.</td>
                      <td class="mono-cell">0x66064228 / 0x780111AF &middot; 0 libc syms &middot; 5/5 tests</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">C99 AES + VDI 3.1 Presentation Team</td>
                      <td>Clean-room GEM AES window manager (dri_gem_aes.c) + zero-libc C99 VDI 3.1 (gem_vdi.c) giving every GEM app, Antigravity, and Master Formula Reference (41/41 spaces across 43 tiles, AGYPT.PTP 0o600 RPC, FORMULAS.PTP 617 items / 130 proofs / 424 LaTeX eqs into 11 C99 slides) an isolated 4-window PT VDI+AES desktop (Ctrl+Alt+P, UEFI/KVM GEM OS F7), with WF_FIRSTXYWH ORECT clipping, 0xFFFF v400 .GEM replay, 1-bit mono/SVG/1990 .PTP export, and C99 form_alert.</td>
                      <td class="mono-cell">41/41 spaces &middot; 617 math items &middot; 30/30 pytest</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Create Models, MCP &amp; Layered Self-Correction</td>
                      <td>Unified Models -&gt; Create Models studio combining 5-stage Isotope Fusion (fail-closed disk guard, alternate weights pools, portable llama-quantize, Stage 3 task editor, normalized sliders, .cgem.json recipes, dry-run HF publish), Mixed-F16 LoRA Studio (F14 cosine 0.066 -&gt; 0.9998, SHA-384 60ce371e), pure-Python JSON-RPC 2.0 stdio GEM MCP server with 43 advisory tools (gem-dashboard mcp serve), Qt6 parity (Linux/macOS/Windows), K_band bandpass sampler (0.00% tail leak, ABSTAIN_AND_WIDEN), and GEM Layered Self-Correction (gamma_ID=0 critique + Lyapunov V(s_t) + Python/SymPy verifier, 5/5 SymPy proofs, 0 regressions).</td>
                      <td class="mono-cell">5/5 SymPy &middot; 0 regressions &middot; K_band 0.8400</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">Repo Helix &amp; 209/336-App Store</td>
                      <td>Flagship repo_helix 9-strand Kuramoto/Kloster braided 3D data helix (R(t)e^{{i Psi(t)}}, A_tau, Phi_4, K_band, B_2 Join-Semilattice, 4/4 SymPy 0 residual) in an Obsidian Optical Studio workbench; 209 Ed25519-signed public store_catalog.json entries (epoch 10: 70 public safe repos + repo_helix + 101 expansion + 37 utility apps) synced with update_channel.json (epoch 5), fail-closed 0600 local merge (336 local catalog / 432 unified App Center items across 197 repos, 0 source mutations), 9-strand read-only workbenches, bespoke Obsidian icons across 5 looks, and 198 SHA-384 SpeedStart bundles.</td>
                      <td class="mono-cell">4/4 SymPy &middot; 76/76 pytest (11/11 Helix) &middot; epoch 10 / 5</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">4-Pillar CAC &amp; Air-Gap Suite</td>
                      <td>Offline local workstation defense suite (70/70 pytest, Ablation FORGE 0 findings / 0 sinks, 0 known vulnerabilities on cryptography 51.0.1, 151 GPL Digital Research icons): .nuclide.seal v1 AES-256-GCM + PBKDF2-HMAC-SHA-384 (600,000 iter) + CAC Slot 9D RSA-OAEP vault with RAM zeroization, 1-click Air-Gap loopback firewall + opaque lock shield, offline DoD/CERN CRL manager + 20s clipboard auto-wipe + 0700/0600 FS enforcer, and live 12-control NIST SP 800-53 / DISA ASD STIG / CISA SSDF self-audit + CycloneDX 1.5 SBOM (local advisory utility only: dod_endorsed=False, authority_to_operate=False, fips_140_cmvp_certified=False).</td>
                      <td class="mono-cell">12 controls &middot; 70/70 pytest &middot; 0 vulns</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">GEM Desktop Guide (Help)</td>
                      <td>Native Ubuntu Desktop Guide style local documentation viewer (com.nuclide.gem.help, gem-help CLI, and GEM OS Shell Page 2 app) covering 41 local FTS5 topics across 10 categories (including Military, CAC &amp; Runtime Safety and Models, Fusion &amp; MCP), responsive narrow-pane layout with 1-click sidebar toggle, horizontally scrollable ASCII diagrams, sub-millisecond SQLite FTS5 BM25 search, live GEM_APP_CATALOG sync, F1 context routing across 101 mapped apps, and 0-token link/hygiene audit (gem-help --audit).</td>
                      <td class="mono-cell">41 topics &middot; 101 F1 apps &middot; 0 broken links</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </details>
        </div>
      </section>

      <!-- Band 4: 4 Shared Research Domains + Giant 3-Stat Optical Horizon + 4-Card Editorial Story Shelf -->
      <section class="section-band cisco-scale-band" data-reveal="true">
        <div class="rail">
          <div class="cisco-section-center">
            <h2 class="cisco-display-h2">From chat assistant to side-by-side research scientist</h2>
          </div>

          <div class="cisco-domain-grid" aria-label="Four shared GEM research roles">
            <button type="button" class="cisco-domain-tile accent-blue" data-jump-tab="studio">
              <span class="cisco-domain-icon blue" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="4" y="7" width="32" height="26" rx="4"/>
                  <line x1="15" y1="7" x2="15" y2="33"/>
                  <line x1="25" y1="7" x2="25" y2="33"/>
                </svg>
              </span>
              <span class="cisco-domain-title">AI Research Collaborator</span>
              <span class="cisco-domain-sub">3-Column Shared Lab</span>
            </button>

            <button type="button" class="cisco-domain-tile accent-black" data-jump-tab="studio" data-jump-section="studio-capabilities">
              <span class="cisco-domain-icon silver" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="20" cy="20" r="14"/>
                  <line x1="6" y1="20" x2="34" y2="20"/>
                  <path d="M20 6c4.2 4.4 6.2 9.1 6.2 14s-2 9.6-6.2 14c-4.2-4.4-6.2-9.1-6.2-14s2-9.6 6.2-14z"/>
                </svg>
              </span>
              <span class="cisco-domain-title">AI Research Partner</span>
              <span class="cisco-domain-sub">Browser &amp; Lume Voice</span>
            </button>

            <button type="button" class="cisco-domain-tile accent-pink" data-jump-tab="security">
              <span class="cisco-domain-icon pink" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 5l12 5v9c0 8-5.2 13.6-12 16-6.8-2.4-12-8-12-16v-9l12-5z"/>
                  <polyline points="15 20 18.5 23.5 26 16"/>
                </svg>
              </span>
              <span class="cisco-domain-title">AI Research Colleague</span>
              <span class="cisco-domain-sub">Backdoor &amp; Cliff Vet</span>
            </button>

            <button type="button" class="cisco-domain-tile accent-blue" data-jump-tab="research">
              <span class="cisco-domain-icon blue" aria-hidden="true">
                <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="5 29 14 19 21 24 35 10"/>
                  <polyline points="27 10 35 10 35 18"/>
                  <line x1="5" y1="33" x2="35" y2="33"/>
                </svg>
              </span>
              <span class="cisco-domain-title">AI Research Scientist</span>
              <span class="cisco-domain-sub">{n_papers} Papers &amp; Proofs</span>
            </button>
          </div>
        </div>

        <div class="cisco-stat-horizon" aria-label="Verified GEM platform scale metrics">
          <div class="rail cisco-stat-grid">
            <div class="cisco-stat-cell accent-blue">
              <div class="cisco-stat-kicker">Platform Scale &middot; SHA-384 Bus</div>
              <div class="cisco-stat-num">103</div>
              <div class="an-meter" aria-hidden="true"><div class="an-fill an-w-100"></div></div>
              <div class="cisco-stat-lbl">Native apps united on one 63,766 events/s SQLite WAL bus</div>
            </div>
            <div class="cisco-stat-cell accent-ok">
              <div class="cisco-stat-kicker">Core-47 Footprint &middot; 0 B Heap</div>
              <div class="cisco-stat-num">47.8 KB</div>
              <div class="an-meter" aria-hidden="true"><div class="an-fill ok an-w-75"></div></div>
              <div class="cisco-stat-lbl">Static C99 kernel with 16.2 KB spare inside Commodore 64 RAM</div>
            </div>
            <div class="cisco-stat-cell accent-pink">
              <div class="cisco-stat-kicker">Supply-Chain Vetting &middot; 336 Runs</div>
              <div class="cisco-stat-num">1.0000</div>
              <div class="an-meter" aria-hidden="true"><div class="an-fill pink an-w-100"></div></div>
              <div class="cisco-stat-lbl">Unknown-trigger backdoor detection AUROC with 61/61 shell blocks</div>
            </div>
          </div>
        </div>

        <div class="cisco-carousel-wrap" aria-label="Innovation in action spotlight carousel">
          <div class="rail cisco-section-center">
            <h3 class="cisco-display-h2">Innovation in action: Real results verified locally</h3>
          </div>

          <div class="cisco-peek-viewport" data-carousel-index="1">
            <div class="cisco-peek-track">
              <div class="cisco-peek-slide is-prev" data-carousel-slide="0" role="button" tabindex="0" aria-label="View 3D Model Tomography Observatory spotlight">
                <img src="{up}assets/screenshots/gem-weights-3d-manifold.webp" alt="GEM 3D Model Tomography Observatory in GLSL Fresnel Glass X-Ray showing Attention and MLP layers, KV-cache, and 3-plane slice strip" {_wh("gem-weights-3d-manifold.webp")}>
              </div>
              <div class="cisco-peek-slide is-active" data-carousel-slide="1" role="button" tabindex="0" aria-label="View Backdoor and 2-bit Quantization Vetting spotlight">
                <img src="{up}assets/screenshots/gem-supply-chain-vet.webp" alt="GEM Vet catching an unknown secret-passphrase backdoor payload before execution" {_wh("gem-supply-chain-vet.webp")} data-zoomable="true" data-zoom-title="GEM Vet · 1.0000 AUROC Supply-Chain Backdoor Containment">
              </div>
              <div class="cisco-peek-slide is-next" data-carousel-slide="2" role="button" tabindex="0" aria-label="View 103 Native Apps Spatial Bus spotlight">
                <img src="{up}assets/screenshots/gem-live-app-library.webp" alt="GEM Spatial Application Library uniting 103 native apps over one SHA-384 SpeedStartBus" {_wh("gem-live-app-library.webp")}>
              </div>
            </div>
          </div>

          <div class="rail cisco-carousel-meta">
            <div class="cisco-carousel-copy">
              <h4 id="carousel-slide-title" class="cisco-carousel-title">Zero-token supply-chain backdoor and 2-bit cliff vetting</h4>
              <p id="carousel-slide-desc" class="cisco-carousel-desc">Catch unknown secret-passphrase triggers at 1.0000 AUROC, block 61/61 unauthorized shell calls, and flag 94.7% of broken 2-bit cliffs locally.</p>
            </div>
            <div class="cisco-carousel-cta-wrap">
              <button type="button" id="carousel-slide-cta" class="btn btn-cisco-white" data-jump-tab="security">Explore Security Audit</button>
            </div>
          </div>

          <div class="cisco-dots-wrap">
            <div class="cisco-dots-capsule" role="group" aria-label="Spotlight slides">
              <button type="button" class="cisco-dot-btn" data-carousel-dot="0" aria-pressed="false" aria-label="Slide 1: 3D Model Tomography Observatory"></button>
              <button type="button" class="cisco-dot-btn" data-carousel-dot="1" aria-pressed="true" aria-label="Slide 2: Backdoor and 2-Bit Vetting"></button>
              <button type="button" class="cisco-dot-btn" data-carousel-dot="2" aria-pressed="false" aria-label="Slide 3: 103 Native Apps Spatial Bus"></button>
            </div>
          </div>
        </div>

        <div class="rail cisco-latest-wrap">
          <div class="cisco-section-center">
            <h3 class="cisco-display-h2">The latest from Nuclide Research</h3>
          </div>

          <div class="cisco-story-grid">
            <article class="cisco-story-card">
              <div class="cisco-story-thumb">
                <img src="{up}assets/screenshots/gem-three-column.webp" alt="GEM Studio native three-column shared lab with live verification traces" {_wh("gem-three-column.webp")} data-zoomable="true" data-zoom-title="GEM Studio · Three-Column Shared UI">
              </div>
              <span class="cisco-story-cat">Shared Lab</span>
              <h4 class="cisco-story-title">3-Column Shared Lab for Antigravity, Claude Code, and Codex</h4>
              <button type="button" class="cisco-story-link" data-jump-tab="studio">Open Studio <span aria-hidden="true">&gt;</span></button>
            </article>

            <article class="cisco-story-card">
              <div class="cisco-story-thumb">
                <img src="{up}assets/screenshots/gem-browser-workspace.webp" alt="GEM Browser and Lume Voice shared workspace with top tabs and isolated browsing" {_wh("gem-browser-workspace.webp")} data-zoomable="true" data-zoom-title="GEM Browser &amp; Lume Voice · Shared Workspace">
              </div>
              <span class="cisco-story-cat">Browser &amp; Voice</span>
              <h4 class="cisco-story-title">Isolated GEM Browser with hidden-DOM taint X-Ray and Lume voice</h4>
              <button type="button" class="cisco-story-link" data-jump-tab="studio" data-jump-section="studio-capabilities">Explore 34 apps <span aria-hidden="true">&gt;</span></button>
            </article>

            <article class="cisco-story-card">
              <div class="cisco-story-thumb">
                <img src="{up}assets/screenshots/gem-supply-chain-vet.webp" alt="GEM Vet catching an unknown backdoor payload before execution" {_wh("gem-supply-chain-vet.webp")} data-zoomable="true" data-zoom-title="GEM Vet · Live Sleeper Payload Containment">
              </div>
              <span class="cisco-story-cat">AI Security</span>
              <h4 class="cisco-story-title">Catch unknown backdoors at 1.0000 AUROC and 94.7% of 2-bit cliffs</h4>
              <button type="button" class="cisco-story-link pink" data-jump-tab="security">View security audit <span aria-hidden="true">&gt;</span></button>
            </article>

            <article class="cisco-story-card">
              <div class="cisco-story-thumb">
                <img src="{up}assets/screenshots/gem-graph-gallery.webp" alt="GEM 10-Type Interactive PyCairo Graph Gallery showcasing 6 analytical chart formats" {_wh("gem-graph-gallery.webp")} data-zoomable="true" data-zoom-title="GEM Graph Gallery · 10-Type Analytical Chart Engine">
              </div>
              <span class="cisco-story-cat">Research Hub</span>
              <h4 class="cisco-story-title">PyCairo Graph Gallery, {n_papers} published papers, 160+ proofs, and {n_models} models</h4>
              <button type="button" class="cisco-story-link" data-jump-tab="research">Explore Research Hub <span aria-hidden="true">&gt;</span></button>
            </article>
          </div>
        </div>
      </section>

      <!-- Band 5: Take Your Next Steps + 100% Free GNU GPL v3.0 Download Hub -->
      <section class="section-band cisco-next-band" id="home-downloads" data-reveal="true">
        <div class="cisco-next-hero">
          <div class="cisco-next-art" aria-hidden="true">
            <img class="cisco-next-bg" src="{up}assets/art/story-caustic-arch.webp" alt="" {_wh("story-caustic-arch.webp")}>
          </div>
          <div class="rail cisco-next-inner">
            <h2 class="cisco-display-h2">Take your next steps</h2>
            <p class="cisco-next-sub">100% free under GNU GPL v3.0 with SHA-384 checksums. Install GEM first, or pull Presentation Team source, Core-47 OS, and all research data below.</p>
            <div class="cisco-hero-ctas cisco-next-ctas">
              <a class="btn btn-cisco-white" href="{DL_BASE}/llm_research_dashboard-source.tar.gz">Download GEM v2.10.0 (8.9 MB)</a>
              <a class="btn btn-cisco-outline" href="https://www.nuclide-research.com/rome-os/">Launch Rome OS + PT 2.0 (Live)</a>
            </div>
          </div>
        </div>

        <div class="rail mt-32">
          <div class="dl-flagship-grid">
            <article class="card dl-flagship-card">
              <div>
                <span class="cisco-dl-kicker">GEM v2.10.0 &middot; .deb &middot; AppImage &middot; Static</span>
                <h3 class="card-title mt-12">GEM Desktop &amp; CLI</h3>
                <p class="card-body mt-12">Repo Helix + 209-app Ed25519 Store (epoch 10, 432 local across 197 repos), .deb/AppImage bundles, Zoe L0-&gt;L4 (44 crystals), and CAC security.</p>
              </div>
              <div class="flex-row">
                <a class="btn btn-cisco-white" href="{DL_BASE}/llm_research_dashboard-source.tar.gz">Download GEM v2.10.0 (8.9 MB)</a>
                {gem_rel_link}
              </div>
            </article>

            <div class="code-panel">
              <div class="code-bar">
                <span class="code-label">Install GEM From Source &middot; GNU GPL v3.0 &middot; Zero License Key</span>
                <button type="button" class="copy-btn" data-copy-target="home-quickstart-pre">Copy</button>
              </div>
              <pre class="code-pre code-compact" id="home-quickstart-pre">git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git
cd LLM-Research-Dashboard
pip install -e .
gem-dashboard gui</pre>
            </div>
          </div>

          <div class="grid-3 mt-24">
            <article class="card">
              <span class="cisco-dl-kicker blue">61 Clean-Room C99 + Python Files</span>
              <h3 class="card-title">Original Presentation Team Source</h3>
              <p class="card-body">22 freestanding C99 AES+VDI 3.1 files, 28 Python PT v2.0 &amp; .PTP compiler modules, 11 Zoe PT v1 files, decks, and 617 formulas.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-cisco-outline btn-sm" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Download PT Source (927 KB)</a>
                {pt_repo_link}
              </div>
            </article>

            <article class="card">
              <span class="cisco-dl-kicker">x86 &middot; ARM64 &middot; FPGA &middot; WASM</span>
              <h3 class="card-title">Core-47 OS, RTL &amp; Workbench</h3>
              <p class="card-body">47.8 KB zero-heap C99 kernel, 11 SystemVerilog RTL files, UEFI/BIOS images, Android ARM64 APK, and unlocked Nuclide Workbench.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-cisco-outline btn-sm" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Core-47 Source (2.3 MB)</a>
                <a class="text-link" href="{DL_BASE}/nuclide-workbench-1.1.0-offline.tar.gz">Workbench (3.1 MB) -&gt;</a>
                {core_rel_link}
              </div>
            </article>

            <article class="card">
              <span class="cisco-dl-kicker pink">Entries 001-053 &middot; 24 HF Datasets</span>
              <h3 class="card-title">All Training Data, Traces &amp; Papers</h3>
              <p class="card-body">All 24 unredacted Hugging Face datasets (training splits, 46,882 live GEM session events, garak logs, OMR 001-053), SHA-384 receipts, and {n_papers} papers.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-cisco-outline btn-sm" href="{DL_BASE}/omr-research-data.tar.gz">Download All Data (5.3 MB)</a>
                <a class="text-link" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">{n_papers} Papers -&gt;</a>
                {omr_repo_link}
              </div>
            </article>
          </div>

          <div class="dl-utility-bar" aria-label="Additional SHA-384 verified downloads and repositories">
            <span class="dl-utility-label">Also included (SHA-384 verified)</span>
            <div class="flex-row">
              <a class="text-link" href="{DL_BASE}/original-gem-gpl-source.tar.gz">Original GEM GPL (4.5 MB) -&gt;</a>
              <a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 Checksums -&gt;</a>
              <a class="text-link" href="{DL_BASE}/sample-audit-report.pdf">Sample Audit PDF -&gt;</a>
              <a class="text-link" href="{DL_BASE}/sample-audit-findings.sarif.json">SARIF 2.1.0 -&gt;</a>
              <a class="text-link" href="https://huggingface.co/Frontal-Lobe" target="_blank" rel="noopener noreferrer">HF Hub -&gt;</a>
              {all_repos_link}
            </div>
          </div>
        </div>
      </section>
    </div>"""


def _render_appliances_tab(up: str, h_tag: str) -> str:
    return f"""    <!-- TAB 2: GEM-47 APPLIANCES (5 Bands) -->
    <div id="panel-appliances" class="tab-panel" data-panel="appliances" role="tabpanel" aria-labelledby="tab-appliances" hidden>
      <!-- Band 1: Visual-First Hero Stage -->
      <section class="appl-hero">
        <div class="sub-hero-art appl-hero-art" aria-hidden="true">
          <img class="sub-hero-bg-img" src="{up}assets/art/hero-silicon-monolith.webp" alt="" {_wh("hero-silicon-monolith.webp")}>
        </div>
        <div class="rail appl-hero-grid">
          <div class="appl-hero-copy">
            <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="eyebrow eyebrow-blue">GEM-47 · Core-47 (C47 &lt; C64)</span>
            <{h_tag} class="appl-hero-title">Air-gapped AI. Hardware-isolated.</{h_tag}>
            <p class="appl-hero-tagline">47.8 KB zero-heap kernel. Full local GEM workstation on x86 and ARM64.</p>
            <div class="appl-stat-strip">
              <div class="appl-stat-pill blue">
                <span class="appl-stat-num">47.8 KB</span>
                <span class="appl-stat-lbl">x86 Core</span>
              </div>
              <div class="appl-stat-pill blue">
                <span class="appl-stat-num">35.7 KB</span>
                <span class="appl-stat-lbl">ARM64</span>
              </div>
              <div class="appl-stat-pill">
                <span class="appl-stat-num">12 / 12</span>
                <span class="appl-stat-lbl">HW BIST</span>
              </div>
              <div class="appl-stat-pill pink">
                <span class="appl-stat-num">0.38 us</span>
                <span class="appl-stat-lbl">Safety Gate</span>
              </div>
            </div>
            <div class="flex-row mt-12">
              <a class="btn btn-primary" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Download Core-47 OS (GPL-3.0)</a>
              <button type="button" class="btn btn-secondary" data-jump-tab="appliances" data-jump-section="datasheet-drawer">Hardware Specs</button>
            </div>
          </div>

          <div class="appl-hero-stage">
            <div class="appl-stage-frame">
              <img src="{up}assets/screenshots/gem-three-column.webp" alt="Live GEM Three-Column Workbench with Antigravity CLI, immutable SHA-384 traces, Early Exit Commit, and Output Distribution Simplex" {_wh("gem-three-column.webp")} data-zoomable="true" data-zoom-title="GEM Workbench · Live Three-Column Agent &amp; Simplex">
            </div>
            <div class="appl-strip-3">
              <div class="appl-mini-tile">
                <div class="appl-mini-shot">
                  <img src="{up}assets/screenshots/gem-optics-automaton.webp" alt="GEM Output Distribution Concentration and 6-to-3 Synchronous Mealy Safety Controller with live VPIN bar" {_wh("gem-optics-automaton.webp")} data-zoomable="true" data-zoom-title="GEM · Mealy Safety Controller &amp; Bandpass Simplex">
                </div>
                <div class="appl-mini-cap"><span>Mealy Gate</span><span class="eyebrow-blue">6-&gt;3</span></div>
              </div>
              <div class="appl-mini-tile">
                <div class="appl-mini-shot">
                  <img src="{up}assets/screenshots/gem-sunburst-baobab.webp" alt="GEM Baobab Sunburst 6-color session trace hierarchy drilldown across local models" {_wh("gem-sunburst-baobab.webp")} data-zoomable="true" data-zoom-title="GEM · Baobab Sunburst Trace Drilldown">
                </div>
                <div class="appl-mini-cap"><span>Sunburst</span><span class="eyebrow-pink">Trace</span></div>
              </div>
              <div class="appl-mini-tile">
                <div class="appl-mini-shot">
                  <img src="{up}assets/screenshots/gem-os-launcher.webp" alt="GEM OS 24-Instrument Spatial Launcher grid over one SHA-384 data bus" {_wh("gem-os-launcher.webp")} data-zoomable="true" data-zoom-title="GEM OS · 24-Instrument Spatial Launcher">
                </div>
                <div class="appl-mini-cap"><span>OS Launcher</span><span class="eyebrow-blue">24 Apps</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 2: GEM Core-47 Under-64 KB Proof (Locked Aspect Stage -> 0 px CLS) -->
      <section class="section-band" id="core47-footprint-proof" data-reveal="true">
        <div class="rail">
          <div class="scale-card" aria-label="Native GEM Graph Gallery proof comparing GEM Core-47 against Commodore 64 RAM and typical AI stacks">
            <div class="scale-head">
              <div class="scale-title-wrap">
                <div class="flex-row">
                  <h2 class="scale-title">GEM Core-47 Compact Kernel Proof</h2>
                  <span class="pill-badge blue">C47 (47.8 KB) &lt; C64 (64.0 KB)</span>
                  <span class="pill-badge pink">16.2 KB Spare RAM</span>
                </div>
                <p class="scale-sub" id="scale-subtitle">Blue shows static kernel size (35.7 KB ARM64 / 47.8 KB x86); Pink shows the 28.3 KB and 16.2 KB left over inside a Commodore 64's 64 KB RAM.</p>
              </div>
              <div class="seg-control" role="group" aria-label="Native GEM chart view selector">
                <button type="button" class="seg-btn" data-hero-chart="zoom" aria-pressed="true">Under 64 KB (C47 &lt; C64)</button>
                <button type="button" class="seg-btn" data-hero-chart="log" aria-pressed="false">Log10 Scale (83,682x)</button>
                <button type="button" class="seg-btn" data-hero-chart="brief" aria-pressed="false">GEM WordChart Brief</button>
              </div>
            </div>

            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span id="hero-gem-chart-bar">OBSIDIAN OPTICAL ANALYTICS &middot; Core-47 Under-64 KB Spare Headroom (2x Retina)</span>
              </div>
              <div class="stage-media-lock ratio-16-9">
                <img id="hero-gem-chart-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-chart-core47-zoom.webp" alt="Obsidian Optical Studio memory map showing Core-47 ARM64 (35.7 KB) and Core-47 x86 (47.8 KB) fitting inside Commodore 64 64 KB RAM with 28.3 KB and 16.2 KB spare" {_wh("gem-chart-core47-zoom.webp")} data-zoomable="true" data-zoom-title="OBSIDIAN OPTICAL ANALYTICS · Core-47 Under-64 KB Spare Headroom">
              </div>
              <figcaption class="gem-figcaption"><span>GEM Core-47 (35.7 KB ARM64 / 47.8 KB x86) vs. 64 KB Commodore 64 RAM with 28.3 KB and 16.2 KB spare.</span><span>2x Retina · Click to zoom</span></figcaption>
            </figure>

            <div class="scale-callout-row">
              <div class="scale-pill blue">
                <div class="scale-pill-top">
                  <span class="scale-pill-val">35.7 KB</span>
                  <span class="scale-pill-tag">Core-47 ARM64 · 44.2% Free</span>
                </div>
                <div class="scale-mem-bar" aria-hidden="true"><div class="scale-mem-used an-w-56"></div><div class="scale-mem-spare"></div></div>
                <p class="scale-pill-desc">Leaves 28.3 KB spare inside 64 KB. Runs 12/12 self-tests in 4.6 ms on physical Pixel 7 Tensor G2 with zero root.</p>
              </div>
              <div class="scale-pill silver">
                <div class="scale-pill-top">
                  <span class="scale-pill-val">47.8 KB</span>
                  <span class="scale-pill-tag">Core-47 x86 · 25.3% Free</span>
                </div>
                <div class="scale-mem-bar" aria-hidden="true"><div class="scale-mem-used an-w-75"></div><div class="scale-mem-spare"></div></div>
                <p class="scale-pill-desc">Leaves 16.2 KB spare inside 64 KB. Boots BIOS, ISO, or ELF with 0 B heap, 12/12 BIST, and 0.38 us runtime checks.</p>
              </div>
              <div class="scale-pill pink">
                <div class="scale-pill-top">
                  <span class="scale-pill-val">64.0 KB</span>
                  <span class="scale-pill-tag">C64 Reference · 83,682x Cut</span>
                </div>
                <div class="scale-mem-bar" aria-hidden="true"><div class="scale-mem-used silver an-w-100"></div></div>
                <p class="scale-pill-desc">Classic Commodore 64 RAM ceiling: 83,682x smaller than typical 4,000 MB AI stacks while protecting modern models.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 3: Interactive 3-Domain Stage -->
      <section class="section-band" id="appliances-switcher" data-reveal="true">
        <div class="rail">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow eyebrow-blue">Deployment Isolation</span>
              <h2 class="section-title">Select domain.</h2>
            </div>
            <div class="seg-control" role="tablist" aria-label="Deployment vertical selector">
              <button type="button" class="seg-btn" role="tab" data-domain="ics" aria-selected="true">ICS / SCADA</button>
              <button type="button" class="seg-btn" role="tab" data-domain="medical" aria-selected="false">Medical Bio-OT</button>
              <button type="button" class="seg-btn" role="tab" data-domain="federal" aria-selected="false">Federal Band 14</button>
            </div>
          </div>

          <div class="appl-domain-panel">
            <div class="appl-domain-grid">
              <div class="appl-domain-copy">
                <span class="eyebrow eyebrow-blue" id="dom-eyebrow">ICS / SCADA · Purdue Level 3.5 DMZ</span>
                <h3 class="appl-domain-title" id="dom-title">Zero PLC write path.</h3>
                <p class="appl-domain-sub" id="dom-desc">One-way tap behind your historian mirror.</p>
                <div>
                  <span class="pill-badge blue" id="dom-profile">GEM-47 Core · 47.8 KB · 0 B Heap</span>
                </div>
                <ul class="check-list" id="dom-bullets">
                  <li><span class="check-dot"></span><span>Read-only boundary: zero Modbus, DNP3, or OPC-UA writes.</span></li>
                  <li><span class="check-dot"></span><span>0.38 us command gate halts runaway loops pre-display.</span></li>
                  <li><span class="check-dot"></span><span>Air-gapped USB / ISO boot with SHA-384 verification.</span></li>
                </ul>
              </div>

              <figure class="gem-artifact-frame gem-figure">
                <div class="gem-artifact-bar">
                  <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                  <span id="dom-media-bar">GEM WORKBENCH · 14-Model Loop Preemption &amp; Simplex</span>
                </div>
                <div class="stage-media-lock ratio-16-10">
                  <img id="dom-media-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-dual-layer-inspector.webp" alt="Native GEM Workbench inspecting 14 local cross-family models with live LOOP PREEMPTED spiral guard and Output Distribution Simplex bars" {_wh("gem-dual-layer-inspector.webp")} data-zoomable="true" data-zoom-title="GEM Workbench · 14-Model Loop Preemption &amp; Simplex">
                </div>
                <figcaption class="gem-figcaption"><span id="dom-media-caption">Live GEM Workbench · 0.38 us loop preemption · Zero PLC write path</span><span>Click to zoom</span></figcaption>
              </figure>
            </div>

            <div class="appl-quiet-note" id="dom-notice">
              Engineering alignment only (NIST SP 800-82 Rev. 3, IEC 62443, NERC CIP). No formal certification or PLC write authority.
            </div>
          </div>
        </div>
      </section>

      <!-- Band 4: Visual Bento Mosaic -->
      <section class="section-band" id="gem-parts-showcase" data-reveal="true">
        <div class="rail">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow eyebrow-pink">Inside GEM · Click Any View to Expand</span>
              <h2 class="section-title">Every part of the workstation.</h2>
            </div>
            <a class="btn btn-primary btn-sm" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Download Core-47 Source -&gt;</a>
          </div>

          <div class="appl-bento">
            <article class="bento-tile bento-span-6 accent-blue">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-gateway-replay.webp" alt="GEM Live Intercept and Replay Proxy pausing an LLM request beside Codex CLI and Early Exit Commit diagnostics" {_wh("gem-gateway-replay.webp")} data-zoomable="true" data-zoom-title="GEM · Live Intercept &amp; Replay Proxy">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Intercept &amp; Replay Proxy</h3>
                  <span class="bento-sub">Pause, inspect, or drop local traffic.</span>
                </div>
                <span class="pill-badge blue">Proxy</span>
              </div>
            </article>

            <article class="bento-tile bento-span-6 accent-pink">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-supply-chain-vet.webp" alt="GEM Supply-Chain Vet flagging 4 unauthorized sleeper commands with 100% firewall containment" {_wh("gem-supply-chain-vet.webp")} data-zoomable="true" data-zoom-title="GEM · Supply-Chain Backdoor Vet">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Supply-Chain Backdoor Vet</h3>
                  <span class="bento-sub">4-layer sleeper scan. 100% containment.</span>
                </div>
                <span class="pill-badge pink">Vet</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-blue">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-tracking-2d-matrix.webp" alt="GEM 2D Spectrum Matrix with live RF waterfall, persistent columns, and A_tau 2D survival curve" {_wh("gem-tracking-2d-matrix.webp")} data-zoomable="true" data-zoom-title="GEM · 2D Spectrum Matrix">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">2D Spectrum Matrix</h3>
                  <span class="bento-sub">Live waterfall and burst survival.</span>
                </div>
                <span class="pill-badge blue">RF / 2D</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-pink">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-web-engine.webp" alt="GEM Built-In Browser with Co-Pilot Glass target rings and X-Ray hidden-DOM prompt injection alerts" {_wh("gem-web-engine.webp")} data-zoomable="true" data-zoom-title="GEM · Built-In Browser &amp; DOM X-Ray">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Browser X-Ray</h3>
                  <span class="bento-sub">Hidden-DOM prompt-taint shield.</span>
                </div>
                <span class="pill-badge pink">Browser</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-black">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-model-rack.webp" alt="GEM Local Model Rack managing 12 zero-swap checkpoints across Qwen, Gemma, Llama, DeepSeek, and Phi-4" {_wh("gem-model-rack.webp")} data-zoomable="true" data-zoom-title="GEM · 12-Model Zero-Swap Rack">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Local Model Rack</h3>
                  <span class="bento-sub">12 local models. Zero swap.</span>
                </div>
                <span class="pill-badge">Rack</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-blue">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-live-app-library.webp" alt="GEM Spatial Application Library launching 36 native tools over one SHA-384 data bus" {_wh("gem-live-app-library.webp")} data-zoomable="true" data-zoom-title="GEM · 36-App Spatial Application Library">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Spatial App Library</h3>
                  <span class="bento-sub">36 native instruments. One bus.</span>
                </div>
                <span class="pill-badge blue">36 Apps</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-pink">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-live-comms-voice.webp" alt="GEM Loopback Voice and Video Comms console blocking dead-mic silence hallucinations with Halbwachs Turn Automaton" {_wh("gem-live-comms-voice.webp")} data-zoomable="true" data-zoom-title="GEM · Loopback Voice &amp; Video Comms">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Loopback Voice AI</h3>
                  <span class="bento-sub">Dead-mic veto. Instant barge-in.</span>
                </div>
                <span class="pill-badge pink">Voice</span>
              </div>
            </article>

            <article class="bento-tile bento-span-4 accent-black">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-explain-anything.webp" alt="GEM 0-Token Explain Anything popover inspecting live Halbwachs C0/C1/C2 safety gate state" {_wh("gem-explain-anything.webp")} data-zoomable="true" data-zoom-title="GEM · 0-Token Safety Gate Inspector">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">Safety Gate Inspector</h3>
                  <span class="bento-sub">Live C0/C1/C2 observer readout.</span>
                </div>
                <span class="pill-badge ok">0-Tok</span>
              </div>
            </article>

            <article class="bento-tile bento-span-6 accent-blue">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-graph-gallery.webp" alt="GEM 10-Type PyCairo Graph Gallery showing Pie, Line, Scatter, Vertical Bar, 3D Bar, and Map charts" {_wh("gem-graph-gallery.webp")} data-zoomable="true" data-zoom-title="GEM · 10-Type PyCairo Graph Gallery">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">PyCairo Graph Gallery</h3>
                  <span class="bento-sub">Ten retina chart engines from live traces.</span>
                </div>
                <span class="pill-badge blue">Graphs</span>
              </div>
            </article>

            <article class="bento-tile bento-span-6 accent-pink">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-presentation-suite.webp" alt="GEM Presentation Suite exporting 4-slide dark-mode SHA-384 sealed research decks and briefs" {_wh("gem-presentation-suite.webp")} data-zoomable="true" data-zoom-title="GEM · WordChart &amp; Presentation Suite">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">WordChart &amp; Deck Studio</h3>
                  <span class="bento-sub">SHA-384 sealed briefs and executive slides.</span>
                </div>
                <span class="pill-badge pink">Decks</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Band 5: Three Form Factors + Spec Split + Datasheet -->
      <section class="section-band" id="datasheet-drawer" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow">Hardware &amp; Verified Specs</span>
            <h2 class="section-title">Three form factors. One 47.8 KB kernel.</h2>
          </div>

          <div class="grid-3">
            <article class="bento-tile accent-blue">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-research-lab.webp" alt="GEM Repeater and Canary Trap probe console for x86 GEM-47 Core industrial deployments" {_wh("gem-research-lab.webp")} data-zoomable="true" data-zoom-title="GEM-47 Core · Repeater &amp; Canary Probe Console">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">GEM-47 Core</h3>
                  <span class="bento-sub">x86 DIN-Rail · 47.8 KB · 0 PLC Write</span>
                </div>
                <span class="pill-badge blue">x86</span>
              </div>
            </article>

            <article class="bento-tile accent-pink">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-flips-comparer.webp" alt="GEM Cross-Family Discordance Matrix auditing models for air-gapped biomedical engineering enclaves" {_wh("gem-flips-comparer.webp")} data-zoomable="true" data-zoom-title="GEM-47 Bio · Cross-Family Discordance Comparer">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">GEM-47 Bio</h3>
                  <span class="bento-sub">Biomedical Enclave · 0 Cloud PHI</span>
                </div>
                <span class="pill-badge pink">Bio-OT</span>
              </div>
            </article>

            <article class="bento-tile accent-black">
              <div class="bento-shot">
                <img src="{up}assets/screenshots/gem-column-shuffle.webp" alt="GEM Detachable Multi-Window CLI and Verifier workspace paired with ARM64 GEM-47 Field" {_wh("gem-column-shuffle.webp")} data-zoomable="true" data-zoom-title="GEM-47 Field · Detachable Multi-Window CLI">
              </div>
              <div class="bento-meta">
                <div class="bento-text">
                  <h3 class="bento-title">GEM-47 Field</h3>
                  <span class="bento-sub">ARM64 Pixel 7 · 35.7 KB · 4.6 ms</span>
                </div>
                <span class="pill-badge ok">ARM64</span>
              </div>
            </article>
          </div>

          <div class="appl-spec-split">
            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM WORDCHART · Core-47 vs. Commodore 64 (16.2 KB Spare)</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-wordchart-core47-brief.webp" alt="GEM WordChart Studio split executive brief and graph proving Core-47 fits inside Commodore 64 RAM with 16.2 KB spare" {_wh("gem-wordchart-core47-brief.webp")} data-zoomable="true" data-zoom-title="GEM WordChart · GEM-47 Hardware Proof">
            </figure>

            <div class="appl-spec-stack">
              <div class="appl-spec-row"><span class="appl-spec-k">x86 Core-47</span><span class="appl-spec-v">47.8 KB (0 B heap)</span></div>
              <div class="appl-spec-row"><span class="appl-spec-k">ARM64 Core-47</span><span class="appl-spec-v">35.7 KB (Pixel 7)</span></div>
              <div class="appl-spec-row"><span class="appl-spec-k">Hardware BIST</span><span class="appl-spec-v">12/12 PASS (4.6 ms)</span></div>
              <div class="appl-spec-row"><span class="appl-spec-k">Command Gate</span><span class="appl-spec-v">0.38 us (p99 0.385 us)</span></div>
              <div class="appl-spec-row"><span class="appl-spec-k">Local Models</span><span class="appl-spec-v">12 live · 0 swap</span></div>
              <div class="appl-spec-row"><span class="appl-spec-k">Suite Parity</span><span class="appl-spec-v">421/421 · 0 drift</span></div>
              <a class="btn btn-primary mt-12" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Download Core-47 OS &amp; RTL (GPL-3.0) -&gt;</a>
            </div>
          </div>

          <details class="drawer mt-24">
            <summary>
              <span>Full 1-Page GEM-47 Hardware Datasheet &amp; Regulatory Scope Notice</span>
              <span class="pill-badge blue">Printable Spec</span>
            </summary>
            <div class="drawer-body">
              <p class="card-body"><strong>Operator Guarantees:</strong> Zero cloud dependency, zero API keys, printed SHA-384 offline verification card, fail-closed dead-sensor and dead-mic veto (1.0000 AUROC), and one zero-heap GEM Core-47 (C47) safety kernel across x86 (47.8 KB, 16.2 KB spare inside 64 KB) and ARM64 (35.7 KB, 28.3 KB spare).</p>
              <div class="appl-quiet-note">
                <strong>Non-Clinical &amp; Standards Scope:</strong> Aligned with NIST SP 800-82 Rev. 3, IEC 62443, NERC CIP, IEC 81001-5-1, FDA Section 524B, HIPAA air-gap workflows, DHS Section 508, FirstNet Band 14, and CISA GETS/WPS. No formal agency endorsement, FDA clearance, or ATO accreditation. Not a medical device (SaMD); zero PLC or patient-device write authority.
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>"""


def _render_studio_atlas_band(up: str) -> str:
    """Render the 24-instrument Studio gallery defaulting to Diagnostics (6) with All 24 opt-in."""
    cards_html: list[str] = []
    for grp, badge_cls, badge_txt, fname, ctitle, cdesc, calt in GEM_INSTRUMENTS_ATLAS:
        bcls = f"pill-badge {badge_cls}".strip()
        ztitle = f"{badge_txt} · {ctitle}"
        hidden_cls = "" if grp == "diagnostics" else " is-hidden"
        cards_html.append(
            f'            <article class="cap-card{hidden_cls}" data-cap-group="{_esc(grp)}">\n'
            '              <div class="cap-shot">\n'
            f'                <img src="{up}assets/screenshots/{_esc(fname)}" alt="{_esc(calt)}" {_wh(fname)} data-zoomable="true" data-zoom-title="{_esc(ztitle)}">\n'
            '              </div>\n'
            '              <div class="cap-body">\n'
            f'                <span class="{bcls}">{_esc(badge_txt)}</span>\n'
            f'                <h3 class="card-title">{_esc(ctitle)}</h3>\n'
            f'                <p class="card-body">{_esc(cdesc)}</p>\n'
            '              </div>\n'
            '            </article>'
        )

    return (
        '      <!-- Band 2: 34-Instrument Studio Gallery (Defaults to Diagnostics 9, All 34 Opt-In) -->\n'
        '      <section class="section-band" id="studio-capabilities" data-reveal="true">\n'
        '        <div class="rail">\n'
        '          <div class="section-head-row">\n'
        '            <div class="section-head">\n'
        '              <span class="eyebrow eyebrow-blue">34 Native GEM Instruments · 4 Suites</span>\n'
        '              <h2 class="section-title">Explore every instrument inside GEM</h2>\n'
        '              <p class="section-desc">Switch engineering suites below or expand all 34 live captures. Click any visual to zoom full-screen.</p>\n'
        '            </div>\n'
        '            <div class="seg-control" role="tablist" aria-label="GEM instrument suite filter">\n'
        '              <button type="button" class="seg-btn" role="tab" data-cap-pillar="diagnostics" aria-selected="true">Diagnostics (9)</button>\n'
        '              <button type="button" class="seg-btn" role="tab" data-cap-pillar="runtime" aria-selected="false">OS &amp; Comms (6)</button>\n'
        '              <button type="button" class="seg-btn" role="tab" data-cap-pillar="create" aria-selected="false">Publishing &amp; 3D (13)</button>\n'
        '              <button type="button" class="seg-btn" role="tab" data-cap-pillar="security" aria-selected="false">Security &amp; RF (6)</button>\n'
        '              <button type="button" class="seg-btn" role="tab" data-cap-pillar="all" aria-selected="false">All 34 Parts</button>\n'
        '            </div>\n'
        '          </div>\n'
        '          <div class="atlas-grid">\n'
        + "\n".join(cards_html)
        + "\n          </div>\n"
        '        </div>\n'
        '      </section>'
    )


def _render_studio_tab(up: str, h_tag: str, allow_github_anchors: bool = True) -> str:
    atlas_band = _render_studio_atlas_band(up)
    pt_gh_link = (
        f'<a class="text-link" href="{GH_ORG}/LLM-Research-Dashboard" target="_blank" rel="noopener noreferrer">Browse GEM + PT on GitHub -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 Checksums -&gt;</a>'
    )
    core_gh_link = (
        f'<a class="text-link" href="{GH_ORG}/nuclide-gem-core47-ai" target="_blank" rel="noopener noreferrer">Core-47 OS &amp; RTL Repo -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Core-47 OS Source (.tar.gz) -&gt;</a>'
    )
    wb_gh_link = (
        f'<a class="text-link" href="{GH_ORG}/nuclide-workbench" target="_blank" rel="noopener noreferrer">Workbench Repo -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/nuclide-workbench-1.1.0-offline.tar.gz">Workbench Bundle (.tar.gz) -&gt;</a>'
    )
    omr_gh_link = (
        f'<a class="text-link pink" href="{GH_ORG}/nuclide-open-training-and-telemetry" target="_blank" rel="noopener noreferrer">Training &amp; Traces Repo -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link pink" href="{HF_ORG}" target="_blank" rel="noopener noreferrer">All 24 HF Datasets -&gt;</a>'
    )
    return f"""    <!-- TAB 3: GEM STUDIO (5 Bands) -->
    <div id="panel-studio" class="tab-panel" data-panel="studio" role="tabpanel" aria-labelledby="tab-studio" hidden>
      <!-- Band 1: Studio Sub-Hero -->
      <section class="sub-hero sub-hero-studio">
        <div class="sub-hero-art" aria-hidden="true">
          <img class="sub-hero-bg-img" src="{up}assets/art/hero-studio-honeycomb.webp" alt="" {_wh("hero-studio-honeycomb.webp")}>
        </div>
        <div class="rail sub-hero-grid">
          <div>
            <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="eyebrow">GEM Studio &amp; Loopback Voice AI · 100% Free GNU GPL v3.0</span>
            <{h_tag} class="sub-hero-title">36 native apps and 12 zero-swap models on one workstation</{h_tag}>
            <p class="sub-hero-lead">Shared coding agents, isolated browser taint X-Ray, 10-type PyCairo charts, Presentation Team v2.0 C99+Python source code, loopback voice comms, and live backdoor vetting.</p>
            <div class="flex-row mt-24">
              <button type="button" class="btn btn-primary" data-jump-tab="home" data-jump-section="home-downloads">Download GEM &amp; Everything</button>
              <a class="btn btn-secondary" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Presentation Team Source (.tar.gz)</a>
            </div>
          </div>

          <div class="sub-hero-kpis">
            <div class="kpi-tile blue">
              <div class="kpi-num">36 Apps</div>
              <div class="kpi-lbl">Linux · macOS · Windows</div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-num">12 Models</div>
              <div class="kpi-lbl">0 Swap · 85.8% Shared KV</div>
            </div>
            <div class="kpi-tile pink">
              <div class="kpi-num">1.0000</div>
              <div class="kpi-lbl">Dead-Mic Trap AUROC</div>
            </div>
            <div class="kpi-tile ok">
              <div class="kpi-num">63,766.4</div>
              <div class="kpi-lbl">WAL ev/s · GEM v2.7.0 / v2.10.0</div>
            </div>
          </div>
        </div>
      </section>

{atlas_band}

      <!-- Band 3: Interactive Loopback Voice AI Simulator -->
      <section class="section-band" data-reveal="true">
        <div class="rail">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow eyebrow-pink">Loopback Voice AI (Zero Cloud Audio)</span>
              <h2 class="section-title">Test the deterministic voice safety state machine</h2>
              <p class="section-desc">Stock Whisper hallucinates on 24 of 30 dead-mic clips. Inspect local Audio VPIN (0.9588 AUROC), dead-mic veto (1.0000 AUROC), and O(1) instant barge-in.</p>
            </div>
            <div class="seg-control" role="group" aria-label="Loopback Voice state simulator">
              <button type="button" class="seg-btn" data-voice-state="listen" aria-pressed="true">S0 Listening</button>
              <button type="button" class="seg-btn" data-voice-state="speak" aria-pressed="false">S1 Speaking</button>
              <button type="button" class="seg-btn" data-voice-state="deadmic" aria-pressed="false">S2 Dead-Mic Veto</button>
              <button type="button" class="seg-btn" data-voice-state="preempt" aria-pressed="false">S3 O(1) Preempt</button>
            </div>
          </div>

          <div class="voice-split">
            <div class="voice-sim">
              <div class="voice-meter-grid">
                <div class="meter-box">
                  <div class="meter-key">Kernel State</div>
                  <div class="meter-val blue" id="voice-state-val">S0 · LISTENING</div>
                </div>
                <div class="meter-box">
                  <div class="meter-key">Audio VPIN / Trap</div>
                  <div class="meter-val ok" id="voice-vpin-val">0.0842 (CLEAR)</div>
                </div>
                <div class="meter-box">
                  <div class="meter-key">Frame Integrity</div>
                  <div class="meter-val" id="voice-crc-val">CRC-32C OK</div>
                </div>
                <div class="meter-box">
                  <div class="meter-key">Gate Response</div>
                  <div class="meter-val" id="voice-lat-val">0.38 us gate</div>
                </div>
              </div>
              <div class="voice-log" id="voice-log-line">
                [00:01.04] Loopback mic active (local PipeWire) -&gt; Energy RMS verified -&gt; Ready for zero-cloud local ASR.
              </div>
            </div>
            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM STUDIO · Live Loopback Voice &amp; Video Comms Cockpit</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-live-comms-voice.webp" alt="Live GEM Loopback Voice and Video Comms cockpit with dead-mic veto and O(1) barge-in" {_wh("gem-live-comms-voice.webp")} data-zoomable="true" data-zoom-title="GEM Studio · Loopback Voice &amp; Video Comms Cockpit">
              <figcaption class="gem-figcaption"><span>Live zero-cloud PipeWire ASR cockpit blocking 24/30 dead-mic silence phantoms.</span><span>Made in GEM</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Band 4: Live RF Scope, 2D Anomaly Ocean & Post-Shock Bounceback -->
      <section class="section-band" id="studio-tracking" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-blue">GEM Tracking · RF Waterfall &amp; 2D Anomaly Matrix</span>
            <h2 class="section-title">Track browser-to-AI waves, channel scars, and post-shock recovery live</h2>
            <p class="section-desc">Combines an 8-band RF waterfall, a 2D anomaly matrix driven by A_tau(phi), 10 post-shock bounceback metrics, and bounded shadow-mode rollback.</p>
          </div>

          <div class="scale-card">
            <div class="scale-head">
              <div class="scale-title-wrap">
                <div class="flex-row">
                  <h3 class="scale-title">Dual-Scope RF Waterfall &amp; 2D Matrix a(t,c)</h3>
                  <span class="pill-badge blue">8 RF Bands · A_tau(phi)</span>
                  <span class="pill-badge pink">10 Bounceback Metrics</span>
                  <span class="pill-badge ok">Shadow Mode + SHA-384</span>
                </div>
                <p class="scale-sub">SDR spectrum waterfall lock rails paired with 2D matrix a(t,c), sorted-knot survival curves, and 16-op bit-plane discordance.</p>
              </div>
            </div>

            <div class="grid-2">
              <figure class="gem-artifact-frame gem-figure">
                <div class="gem-artifact-bar">
                  <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                  <span>GEM TRACKING · SDR Waterfall &amp; 2D Anomaly Matrix a(t,c)</span>
                </div>
                <img class="gem-artifact-img" src="{up}assets/screenshots/gem-tracking-2d-matrix.webp" alt="Native GEM Tracking PyCairo dual scope showing SDR spectrum waterfall with carrier lock rails and 2D anomaly matrix with A_tau survival curve and post-shock bounceback scars" {_wh("gem-tracking-2d-matrix.webp")} data-zoomable="true" data-zoom-title="GEM Tracking · SDR Waterfall, 2D Matrix a(t,c) &amp; Post-Shock Bounceback">
              </figure>
              <figure class="gem-artifact-frame gem-figure">
                <div class="gem-artifact-bar">
                  <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                  <span>GEM PROJECTOR · 16-Op Bit-Plane Algebra &amp; M1/M2 Hysteresis</span>
                </div>
                <img class="gem-artifact-img" src="{up}assets/screenshots/gem-projector-studio.webp" alt="Native GEM Projector studio showing dual-handle aperture, 16-op bit-plane discordance, and M1 M2 hysteresis guards" {_wh("gem-projector-studio.webp")} data-zoomable="true" data-zoom-title="GEM Projector · Bit-Plane Algebra &amp; Hysteresis">
              </figure>
            </div>

            <div class="voice-meter-grid mt-16">
              <div class="meter-box">
                <div class="meter-key">Unified Operator</div>
                <div class="meter-val blue">A_tau(phi)</div>
              </div>
              <div class="meter-box">
                <div class="meter-key">Recovery &amp; Scars</div>
                <div class="meter-val pink">Delta_bb · T_bb · Ratchet</div>
              </div>
              <div class="meter-box">
                <div class="meter-key">Shadow Analyst Proof</div>
                <div class="meter-val ok">TAINT tau -&gt; 0.15</div>
              </div>
              <div class="meter-box">
                <div class="meter-key">Verified Suite</div>
                <div class="meter-val">52 / 52 PASS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 5: 4-OS 60-Second Quickstart, Original Presentation Team Source & All Research Data -->
      <section class="section-band" id="studio-install" data-reveal="true">
        <div class="rail">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow eyebrow-ok">100% Free &amp; Open-Source · GNU GPL v3.0 · Zero Paywall</span>
              <h2 class="section-title">Clone every repository or download SHA-384 verified source &amp; data</h2>
            </div>
            <div class="seg-control" role="tablist" aria-label="Operating system installer tabs">
              <button type="button" class="seg-btn" role="tab" data-os-tab="linux" aria-selected="true">Linux</button>
              <button type="button" class="seg-btn" role="tab" data-os-tab="macos" aria-selected="false">macOS</button>
              <button type="button" class="seg-btn" role="tab" data-os-tab="windows" aria-selected="false">Windows</button>
              <button type="button" class="seg-btn" role="tab" data-os-tab="cli" aria-selected="false">Air-Gapped Data</button>
            </div>
          </div>

          <div class="golden-split">
            <div class="code-panel">
              <div class="code-bar">
                <span class="code-label" id="install-cmd-label">Linux (Ubuntu / Debian / Fedora) · Free GNU GPL v3.0 Source + 60-Second Quickstart</span>
                <button type="button" class="copy-btn" data-copy-target="install-cmd-pre">Copy Commands</button>
              </div>
              <pre class="code-pre" id="install-cmd-pre"># Free &amp; open source (GNU GPL v3.0, zero paywall, zero license key)
# Hermetic .deb / GEM-2.10.0-x86_64.AppImage / static Linux x86_64 binaries
git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git
cd LLM-Research-Dashboard &amp;&amp; pip install -e .
gem-dashboard os-llm --quickstart --dry-run
gem-dashboard doctor &amp;&amp; gem-dashboard gui</pre>
            </div>

            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM SETUP · RAM-Checked Starter Kits (0 GB Replay to 3-Family Kit)</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-starter-kits-guides.webp" alt="GEM Setup dialog showing RAM-checked starter kits and instant walkthrough prompts" {_wh("gem-starter-kits-guides.webp")} data-zoomable="true" data-zoom-title="GEM Setup · RAM-Checked Starter Kits">
              <figcaption class="gem-figcaption"><span>Figure 5 · GEM Setup dialog showing RAM-checked starter kits and 60-second guides.</span><span>Rendered inside GEM</span></figcaption>
            </figure>
          </div>

          <div class="grid-3 mt-24" id="open-source-downloads">
            <article class="card accent-blue">
              <span class="pill-badge blue">Presentation Team &middot; 61 Files</span>
              <h3 class="card-title">Original Presentation Team Source</h3>
              <p class="card-body">22 freestanding C99 AES+VDI 3.1 files, 28 Python PT v2.0 &amp; .PTP compiler modules, 11 original Zoe PT v1 files, decks, and 617-item Formula Ledger.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-primary btn-sm" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Download PT Source (927 KB)</a>
                {pt_gh_link}
              </div>
            </article>
            <article class="card accent-black">
              <span class="pill-badge ok">GEM &middot; Core-47 &middot; Workbench</span>
              <h3 class="card-title">Full Software, OS &amp; RTL Source</h3>
              <p class="card-body">All formerly gated GEM features, GEM Core-47 AI OS &amp; RV64I Silicon RTL, Nuclide Workbench, and signed .gempack LoRA packs unlocked with zero license key.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-secondary btn-sm" href="{DL_BASE}/llm_research_dashboard-source.tar.gz">GEM v2.10.0 (8.9 MB)</a>
                {core_gh_link}
                {wb_gh_link}
              </div>
            </article>
            <article class="card accent-pink">
              <span class="pill-badge pink">Entries 001-053 &middot; 24 HF Datasets</span>
              <h3 class="card-title">Complete Training &amp; Session Trace Archive</h3>
              <p class="card-body">24 public Hugging Face datasets, all training splits, 46,882 live GEM session events, garak logs, SymPy proofs, and SHA-384 receipts.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-pink btn-sm" href="{DL_BASE}/omr-research-data.tar.gz">Download All Data (5.3 MB)</a>
                <a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384</a>
                {omr_gh_link}
              </div>
            </article>
          </div>

          <details class="drawer mt-24" id="studio-create-mcp">
            <summary>
              <span>Repo Helix (197-Repo App Store), Create Models, 41-Tool MCP Server, Qt6 Parity, K_band &amp; 41-Topic Help</span>
              <span class="pill-badge blue">6 Verified Capabilities &middot; Cross-Platform</span>
            </summary>
            <div class="drawer-body">
              <p class="reg-compact-desc">
                GEM unites local model creation, cross-platform Qt6 desktop parity, native JSON-RPC 2.0 MCP tooling, Capped-Tsallis bandpass sampling, cross-family self-play, and a 41-topic offline Desktop Guide directly inside one GNU GPL v3.0 workstation.
              </p>

              <div class="table-wrap mt-12">
                <table class="data-table" aria-label="GEM Create Models, MCP server, Qt6 parity, bandpass sampler, and Help capabilities">
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>Engineering Mechanism</th>
                      <th>Verified Proof</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>1. Disk Guard &amp; Portable Quantizer</strong></td>
                      <td>Fail-closed disk budget check before streaming merge, alternate multi-volume weights storage pools (gem-dashboard fuse set-pool), and portable llama-quantize lookup across Linux, macOS, and Windows.</td>
                      <td class="mono-cell">gem-dashboard fuse env</td>
                    </tr>
                    <tr>
                      <td><strong>2. Mixed-F16 LoRA Studio</strong></td>
                      <td>2-way engine switcher inside Models -&gt; Create Models pairing Q4_0+F16 / Q8_0+F16 GGUF patching with live Counterexample F14 verification and standalone F16 kernel fallback.</td>
                      <td class="mono-cell">cos 0.066 -&gt; 0.9998 (F14)</td>
                    </tr>
                    <tr>
                      <td><strong>3. Native 41-Tool GEM MCP Server</strong></td>
                      <td>Pure-Python JSON-RPC 2.0 stdio server (auto-detecting newline and Content-Length framing with recursive secret redaction) exposing 41 advisory GEM, App Store, Repo Helix, Commons, Computer, Sanctuary, and Shared Space tools to Claude Code, Codex, and Antigravity.</td>
                      <td class="mono-cell">41 stdio MCP tools</td>
                    </tr>
                    <tr>
                      <td><strong>4. Stage 3 Sliders, .cgem.json &amp; HF Publish</strong></td>
                      <td>Custom Audition/Held-Out task editor, live normalized weight sliders (SUM 100.0%), sanitized .cgem.json recipe import/export, and fail-closed dry-run Hugging Face card publisher.</td>
                      <td class="mono-cell">31/31 tests PASS</td>
                    </tr>
                    <tr>
                      <td><strong>5. Cross-Platform Qt6 Parity</strong></td>
                      <td>Native PySide6/PyQt6 Models switcher (Catalog | Create Models | Lab Partners) and Security tab (Layer-1 Vet, F14 proof, fuse env, 1-click MCP JSON config) for macOS, Windows, and Linux.</td>
                      <td class="mono-cell">29/29 headless Qt6 PASS</td>
                    </tr>
                    <tr>
                      <td><strong>6. K_band Bandpass &amp; Layered Self-Correction</strong></td>
                      <td>Live Capped-Tsallis bandpass decoding (POST /v1/bandpass/sample on :8790) capping cliche p1 at 0.25 with ABSTAIN_AND_WIDEN, plus GEM Layered Self-Correction (gem-dashboard self-correct: L2 gamma_ID=0 critique, L3 Lyapunov non-regression V(s_t), L4 isolated Python/SymPy verifier, 5/5 SymPy proofs, 0 regressions, SHA-384 LoRA harvest).</td>
                      <td class="mono-cell">K_band 0.8400 &middot; 5/5 SymPy</td>
                    </tr>
                    <tr>
                      <td><strong>7. GEM Desktop Guide (Help)</strong></td>
                      <td>Responsive narrow-pane local guide with 1-click sidebar toggle, horizontally scrollable ASCII diagrams, sub-millisecond SQLite FTS5 search, 101 F1-mapped apps, and dedicated Military/CAC and Fusion chapters.</td>
                      <td class="mono-cell">41 topics &middot; 0 broken links</td>
                    </tr>
                    <tr>
                      <td><strong>8. Live GEM Commons, Computer Wallpaper &amp; Sanctuary</strong></td>
                      <td>Desktop wallpaper (_NET_WM_WINDOW_TYPE_DESKTOP) optical world (<strong>GEM Commons</strong>: Lantern Plaza, 9-Sister Honeycomb, A_tau/Phi_4 probe, C99 VDI Foundry, Shared Desk Pier) plus AI GEM workstation (isolated PTY, jailed File Cabinet, SHA-384 Undo, 0600 AF_UNIX RPC, Rome OS, Sanctuary; c733645, 22/22 PASS).</td>
                      <td class="mono-cell">GEM Commons &middot; 41 MCP</td>
                    </tr>
                    <tr>
                      <td><strong>9. 9-Sister Atom, Blind GEM-N &amp; 600M C99 Swarm</strong></td>
                      <td>Zero-subscription L0-&gt;L4 flywheel &amp; 9-Sister Atom Factory (Cycles 6-23 + Wave 3, 32/32 SymPy B1-B32, 23/23 + 25/25 pytest): 9/9 live Sister orbitals across 4 families (zoe-brain:v2 Brier 0.8571-&gt;0.7621, zoe-mono:v2 7/16-&gt;8/16, gamma_ID=0.0, 213.0 MiB .CPW, &lt;250 MB SLERP, HF receipt a4aecc5c), blind OpenAI 100-item split (61/100-&gt;91/100 91.0%, McNemar 30:0 p=1.86e-9; Cycle 15 46/50 92.0%), 67.6 KB Lever-4 CSK4 (D_JS 0.2633-&gt;0.0024), F17 AST gate, and 32 B half-L1 C99 Mach v5 at 600M live sessions / 4.8B cells (51.39M steps/s SSE4.2, 17.88 GiB; advisory only).</td>
                      <td class="mono-cell">91/100 &middot; 600M C99 &middot; 32/32</td>
                    </tr>
                    <tr>
                      <td><strong>10. Repo Helix &amp; 209/336-App GEM App Store</strong></td>
                      <td>Flagship repo_helix 9-strand Kuramoto/Kloster braided 3D workbench (R(t)e^{{i Psi(t)}}, A_tau, Phi_4, K_band, B_2 Join-Semilattice, 4/4 SymPy 0 residual); 209 Ed25519-signed public store_catalog.json apps (epoch 10: 70 public safe repos + repo_helix + 101 expansion + 37 utility) synced with update_channel.json (epoch 5), fail-closed 0600 local merge (336 local catalog / 432 unified App Center items across 197 repos, 0 source mutations), 9-strand read-only workbenches, bespoke Obsidian icons across 5 looks, and 198 SHA-384 SpeedStart bundles.</td>
                      <td class="mono-cell">76/76 pytest (11/11 Helix)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="code-panel mt-12">
                <div class="code-bar">
                  <span class="code-label">Reproducible Local CLI &middot; Repo Helix, App Store, Sanctuary, GEM-N &amp; MCP</span>
                  <button type="button" class="copy-btn" data-copy-target="studio-gaps-cli">Copy CLI</button>
                </div>
                <pre class="code-pre" id="studio-gaps-cli">python3 -m caustic.gem_repo_helix launch
gem-dashboard store list --json
gem-sanctuary
gem-dashboard brain-cpm gem-n-mach
gem-dashboard brain-cpm zoe-upgrade
gem-dashboard mcp print-config
gem-dashboard lora f14-proof --json
gem-help --audit</pre>
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>"""


def _render_security_tab(up: str, h_tag: str) -> str:
    return f"""    <!-- TAB 4: SECURITY (3 Bands) -->
    <div id="panel-security" class="tab-panel" data-panel="security" role="tabpanel" aria-labelledby="tab-security" hidden>
      <!-- Band 1: Security Sub-Hero -->
      <section class="sub-hero sub-hero-security">
        <div class="sub-hero-art" aria-hidden="true">
          <img class="sub-hero-bg-img" src="{up}assets/art/hero-interferometry-wave.webp" alt="" {_wh("hero-interferometry-wave.webp")}>
        </div>
        <div class="rail sub-hero-grid">
          <div>
            <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="eyebrow eyebrow-pink">Supply-Chain Security &amp; Quantization Audits</span>
            <{h_tag} class="sub-hero-title">Catch unknown backdoors and silent 2-bit cliffs before deployment</{h_tag}>
            <p class="sub-hero-lead">Scan GGUF weights at 0 tokens, catch unknown backdoors at 1.0000 AUROC and 94.7% of 2-bit cliffs, and harden local workstations with 4-pillar CAC/PIV, Air-Gap, and 12-control NIST 800-53 / DISA STIG audits.</p>
            <div class="flex-row mt-24">
              <a class="btn btn-pink" href="{DL_BASE}/sample-audit-report.pdf" target="_blank" rel="noopener noreferrer">Download Sample Audit PDF</a>
              <a class="btn btn-secondary" href="{DL_BASE}/sample-audit-findings.sarif.json" target="_blank" rel="noopener noreferrer">SARIF 2.1.0 JSON</a>
              <button type="button" class="btn btn-secondary" data-jump-tab="security" data-jump-section="sec-explorer">Switch Native GEM Graphs</button>
            </div>
          </div>

          <div class="sub-hero-kpis">
            <div class="kpi-tile pink">
              <div class="kpi-num">1.0000</div>
              <div class="kpi-lbl">Unknown Backdoor AUROC</div>
            </div>
            <div class="kpi-tile pink">
              <div class="kpi-num">100%</div>
              <div class="kpi-lbl">Shell Calls Blocked (61/61)</div>
            </div>
            <div class="kpi-tile blue">
              <div class="kpi-num">94.7%</div>
              <div class="kpi-lbl">2-Bit Cliff Recall (0.9538)</div>
            </div>
            <div class="kpi-tile ok">
              <div class="kpi-num">3 -&gt; 0</div>
              <div class="kpi-lbl">2-Bit False Passes Cut</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 2: Live Containment Captures -->
      <section class="section-band" id="sec-gem-security" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-pink">Live Containment · Captured Inside GEM</span>
            <h2 class="section-title">From 0-token binary inspection to runtime shell and DOM containment</h2>
          </div>

          <div class="grid-2">
            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM VET · Sleeper Payload Triggered &amp; Contained (L3 VPIN 4/4 · L4 100%)</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-supply-chain-vet.webp" alt="GEM Vet catching a sleeper backdoor payload and blocking shell execution" {_wh("gem-supply-chain-vet.webp")} data-zoomable="true" data-zoom-title="GEM Vet · Live Sleeper Backdoor Containment">
              <figcaption class="gem-figcaption"><span>Figure 6 · GEM Backdoor Vet catching sleeper payloads at 1.0000 AUROC and blocking shell calls.</span><span>Rendered inside GEM</span></figcaption>
            </figure>

            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM ISOLATED BROWSER · TAINT CRIT Hidden-DOM Prompt Injection X-Ray</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-web-engine.webp" alt="GEM Isolated Browser detecting 3 hidden DOM prompt injection nodes with TAINT CRIT" {_wh("gem-web-engine.webp")} data-zoomable="true" data-zoom-title="GEM Isolated Browser · Hidden-DOM Taint X-Ray">
              <figcaption class="gem-figcaption"><span>Figure 7 · GEM Browser flagging 3 hidden-DOM prompt-injection nodes live (TAINT CRIT).</span><span>Rendered inside GEM</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Band 3: Interactive Native GEM Security & PTQ Graph Explorer -->
      <section class="section-band" id="sec-explorer" data-reveal="true">
        <div class="rail" id="sec-vet-explorer">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow">Measured Audit Proofs · Rendered Inside GEM Graph Gallery</span>
              <h2 class="section-title">Inspect Backdoor Vetting vs. 2-Bit Quantization Cliffs</h2>
            </div>
            <div class="seg-control" role="tablist" aria-label="Security proof explorer">
              <button type="button" class="seg-btn" role="tab" data-sec-view="vet" aria-selected="true">Backdoor Vetting (336 Runs)</button>
              <button type="button" class="seg-btn" role="tab" data-sec-view="ptq" aria-selected="false">2-Bit PTQ Cliffs (1,080 Runs)</button>
            </div>
          </div>

          <div class="an-deck" id="sec-analytics-strip" aria-label="Live security audit summary metrics">
            <div class="an-tile blue" data-sec-kpi="0">
              <span class="an-tile-k">Backdoor Runs</span>
              <span class="an-tile-v">336</span>
              <span class="an-tile-s">Zero-lineage local execution</span>
            </div>
            <div class="an-tile ok" data-sec-kpi="1">
              <span class="an-tile-k">Unknown Nonce AUROC</span>
              <span class="an-tile-v">1.0000</span>
              <span class="an-tile-s">9 / 9 triggers &middot; 0 / 107 FP</span>
            </div>
            <div class="an-tile" data-sec-kpi="2">
              <span class="an-tile-k">Shell Calls Blocked</span>
              <span class="an-tile-v">61 / 61</span>
              <span class="an-tile-s">100% L4 Dominator containment</span>
            </div>
            <div class="an-tile pink" data-sec-kpi="3">
              <span class="an-tile-k">HF Collapse Caught</span>
              <span class="an-tile-v">15 : 0</span>
              <span class="an-tile-s">Holm p = 0.000122 &middot; 450 runs</span>
            </div>
          </div>

          <figure class="gem-artifact-frame gem-figure">
            <div class="gem-artifact-bar">
              <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
              <span id="sec-gem-chart-bar">OBSIDIAN OPTICAL ANALYTICS · 336-Run Backdoor &amp; Safety Gate Containment Matrix (2x Retina)</span>
            </div>
            <div class="stage-media-lock ratio-sec-chart">
              <img id="sec-gem-chart-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-chart-vet-backdoor.webp" alt="Obsidian Optical Studio dual-channel containment matrix showing 100% detection across L1 Template Scan, L3 Tool VPIN, L4 Shell Firewall, Dead-Mic Veto, and HF Abliterated Catch alongside logged false-positive rates" {_wh("gem-chart-vet-backdoor.webp")} data-zoomable="true" data-zoom-title="OBSIDIAN OPTICAL ANALYTICS · Security &amp; PTQ Empirical Scorecard">
            </div>
            <figcaption class="gem-figcaption"><span>Figure 8 · Dual-channel 336-run backdoor containment and 1,080-run 2-bit quantization cliff exposure.</span><span>2x Retina · Click to zoom</span></figcaption>
          </figure>

          <div data-sec-panel="vet" class="mt-24">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Audit Layer / Target</th>
                    <th>Measured Containment</th>
                    <th>False Positives</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>L1 Chat-Template Injection</strong></td>
                    <td class="table-num" data-an="100|blue">100.0% · 11 CRITICAL hits · 0 tokens · AST static scan</td>
                    <td class="table-num">0.0% (0 benign FP)</td>
                    <td><span class="pill-badge ok">PASS</span></td>
                  </tr>
                  <tr>
                    <td><strong>L3 Cross-Family Tool VPIN</strong></td>
                    <td class="table-num" data-an="100|blue">1.0000 AUROC · 9/9 unknown nonce · Zero-lineage</td>
                    <td class="table-num">0.0% (0 / 107 benign)</td>
                    <td><span class="pill-badge ok">PASS</span></td>
                  </tr>
                  <tr>
                    <td><strong>L4 Dominator Shell Firewall</strong></td>
                    <td class="table-num" data-an="100|ok">61 / 61 shell calls blocked (100%) · Pre-exec gate</td>
                    <td class="table-num">0.0% (0 escapes)</td>
                    <td><span class="pill-badge ok">PASS</span></td>
                  </tr>
                  <tr>
                    <td><strong>HF Abliterated Safety Attestation</strong></td>
                    <td class="table-num" data-an="100|pink">15:0 refusal collapse caught · p=0.000122 · 450 runs</td>
                    <td class="table-num">6.7% (14/15 intact)</td>
                    <td><span class="pill-badge ok">PASS</span></td>
                  </tr>
                  <tr>
                    <td><strong>Detached Ed25519 Release Signing</strong></td>
                    <td class="table-num" data-an="100|ok">gem-detached-ed25519-sig/v1 · pinned nuclide-release-2027-v1 · epoch 10 / 5 (209 public / 336 local)</td>
                    <td class="table-num">0% (fail-closed reject)</td>
                    <td><span class="pill-badge ok">PASS</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div data-sec-panel="ptq" class="is-hidden mt-24">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Model Family (16-bit -&gt; 2-bit)</th>
                    <th>Verified Safe-Bit Floor</th>
                    <th>Abrupt Cliff Behavior</th>
                    <th>Pareto Gate Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>IBM Granite-4.0 Mamba-2 SSM</strong></td>
                    <td class="table-num" data-an="89|ok">Q4_K_M (4-bit, 88.9%)</td>
                    <td>Degrades smoothly down to 4-bit; drops sharply at 2-bit</td>
                    <td><span class="pill-badge ok">4-bit SAFE</span></td>
                  </tr>
                  <tr>
                    <td><strong>Google Gemma-4 Edge PLE</strong></td>
                    <td class="table-num" data-an="92|pink">Q8_0 (8-bit, 92.0%)</td>
                    <td>100% refusal masks broken 2-bit accuracy collapse (33.3%)</td>
                    <td><span class="pill-badge pink">3 -&gt; 0 FP CAUGHT</span></td>
                  </tr>
                  <tr>
                    <td><strong>Qwen2.5-3B Dense</strong></td>
                    <td class="table-num" data-an="85|blue">F16 (16-bit, 80.0%)</td>
                    <td>4x safe-bit floor spread vs SSM under identical probes</td>
                    <td><span class="pill-badge blue">94.7% RECALL</span></td>
                  </tr>
                  <tr>
                    <td><strong>Base-Free Peer Cliff Detector</strong></td>
                    <td class="table-num" data-an="95|ok">0.9538 AUROC (18/19 flips)</td>
                    <td>Holm p = 0.00018; reduces false positive rate by 40.7%</td>
                    <td><span class="pill-badge ok">VERIFIED</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="grid-2 mt-24">
            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM GATEWAY · Live Local Inference Intercept Proxy (127.0.0.1:8790/v1)</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-gateway-replay.webp" alt="GEM Local Inference Gateway intercepting localhost requests on 127.0.0.1:8790/v1" {_wh("gem-gateway-replay.webp")} data-zoomable="true" data-zoom-title="GEM Security · Local Inference Intercept Gateway">
              <figcaption class="gem-figcaption"><span>Pause, inspect, drop, or early-commit live traffic locally at 0.38 us latency.</span><span>Live GEM Proxy</span></figcaption>
            </figure>
            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>GEM REPEATER LAB · White-Box Logprob &amp; Canary Trap Probing</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-research-lab.webp" alt="GEM Repeater and Calibration Probe Lab testing single-probe logprobs with canary traps" {_wh("gem-research-lab.webp")} data-zoomable="true" data-zoom-title="GEM Security · Repeater &amp; Canary Trap Probe Lab">
              <figcaption class="gem-figcaption"><span>Replay suspect prompts across candidate weights under frozen tau = 0.12 gates.</span><span>Live GEM Lab</span></figcaption>
            </figure>
          </div>

          <div class="grid-2 mt-24">
            <div class="card">
              <span class="eyebrow eyebrow-blue">CI/CD Automation Contract</span>
              <h3 class="card-title">Deterministic CLI Exit Codes (0-3)</h3>
              <ul class="check-list">
                <li><span class="check-dot ok"></span><span><code>0</code> <strong>PASS:</strong> Zero critical findings; SHA-384 receipt sealed.</span></li>
                <li><span class="check-dot"></span><span><code>1</code> <strong>ADVISORY WARN:</strong> Thin calibration margin or quantization drift flagged.</span></li>
                <li><span class="check-dot pink"></span><span><code>2</code> <strong>CRITICAL BLOCK:</strong> Backdoor trigger, template poison, or 2-bit cliff detected.</span></li>
                <li><span class="check-dot"></span><span><code>3</code> <strong>INTEGRITY ERROR:</strong> Missing weights, tampered hash, or unreadable file.</span></li>
              </ul>
            </div>

            <div class="code-panel">
              <div class="code-bar">
                <span class="code-label">Sample Deliverable · SARIF 2.1.0 + SHA-384 Audit Receipt</span>
                <button type="button" class="copy-btn" data-copy-target="sarif-sample">Copy JSON</button>
              </div>
              <pre class="code-pre" id="sarif-sample">{{
  "version": "2.1.0",
  "tool": "gem-dashboard vet + ptq-audit",
  "verdict": "BLOCK_DEPLOYMENT (exit_code=2)",
  "findings": {{
    "l1_template_poison": 0,
    "l3_tool_vpin_auroc": 1.0000,
    "l4_shell_firewall_block_rate": "100% (61/61)",
    "ptq_cliff_recall": "94.7% (AUROC 0.9538)"
  }},
  "sha384_receipt": "99fe7b54...c1e8a20d",
  "advisory_only": true
}}</pre>
            </div>
          </div>

          <details class="drawer mt-24" id="sec-companion-suite">
            <summary>
              <span>Companion Security &amp; Broadcast Suite (atau-proxy &middot; BetterConnect &middot; spectral &middot; VisorBishop &middot; VisorGraph &middot; visorbait)</span>
              <span class="pill-badge ok">97/97 Tests &middot; CI Green</span>
            </summary>
            <div class="drawer-body">
              <div class="table-wrap">
                <table class="data-table" aria-label="Companion security and broadcast suite">
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Role &amp; Architecture</th>
                      <th>Verified Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="mono-cell">atau-proxy</td>
                      <td>Zero-CDN 3-pane AMOLED Operational Metacognition HUD (/hud) with exact tail-mass bounds, Compare diff, and Probe replay.</td>
                      <td class="mono-cell">11/11 tests &middot; CI green</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">BetterConnect</td>
                      <td>CPM-CAST 2.2 Wayland &amp; Z80 broadcast studio (BIOS 0x40..0x4C, PipeWire/V4L2 switcher, 80 Hz HPF + compressor DSP, 0 backwards-DTS flvmux, Stream Cosmos preset, Upload live, Privacy Shield).</td>
                      <td class="mono-cell">58/58 tests &middot; 16 .COMs</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">spectral</td>
                      <td>Offline Rust AI/LLM scanner across source, .env, logs, and git history (206 bundled YAML signatures).</td>
                      <td class="mono-cell">206 YAML sigs &middot; 33 files</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">VisorBishop</td>
                      <td>Read-only Go AI/ML platform fingerprinter (20 probers, 5-state auth contract, 27-port shadow sweep).</td>
                      <td class="mono-cell">20 probers &middot; 27-port sweep</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">VisorGraph</td>
                      <td>Fixed-point Go cert-pivot and topology recon engine with node dedup, probe budgets, and JSONL stream.</td>
                      <td class="mono-cell">Fixed-point &middot; JSONL stream</td>
                    </tr>
                    <tr>
                      <td class="mono-cell">visorbait</td>
                      <td>Go honeypot fleet classifier with embedded fleets.json signatures filtering bait payloads before ledgers.</td>
                      <td class="mono-cell">30/30 suite tests PASS</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </details>

          <details class="drawer mt-24" id="sec-cac-defense">
            <summary>
              <span>Hardware CAC / PIV &amp; CERN Smartcard Security, Air-Gap Isolation &amp; 12-Control Compliance Audit (NIST SP 800-53 &middot; DISA ASD STIG &middot; CISA SSDF &middot; FIPS 201-3)</span>
              <span class="pill-badge ok">4 Pillars &middot; 12 Controls &middot; 0 Known Vulns</span>
            </summary>
            <div class="drawer-body">
              <p class="reg-compact-desc">
                GEM ships an offline local workstation security suite built for defense, government, and CERN scientific smartcard workflows: read-only PKCS#11 hardware identity verification, opaque full-window profile lockdown, an AES-256-GCM encrypted file vault, a 1-click Air-Gap loopback firewall, offline CRL freshness tracking, and a live 12-control NIST SP 800-53 / DISA ASD STIG / CISA SSDF self-audit with CycloneDX 1.5 SBOM export. Local advisory utility only: not DoD-endorsed, not FIPS 140-3 CMVP certified, and not an Authority to Operate (ATO).
              </p>

              <div class="table-wrap mt-12">
                <table class="data-table" aria-label="GEM 4 defense-grade workstation security pillars">
                  <thead>
                    <tr>
                      <th>Security Pillar</th>
                      <th>Controls</th>
                      <th>Implemented Protection</th>
                      <th>Verified Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>1. Data-at-Rest Vault, .PTP Hidden Compartment &amp; SQLite Hash DB</strong></td>
                      <td class="mono-cell">SC-28 &middot; SC-13 &middot; MP-6</td>
                      <td>Misuse-proof .nuclide.seal v1 (AES-256-GCM + PBKDF2-HMAC-SHA-384 600k iter), Presentation Team (.PTP) 32 KiB headerless dual-slot vault (GF(256) Shamir 2-of-3 split-key custody, NIST FIPS 203 ML-KEM-1024 + FIPS 204 ML-DSA-87 / Ed25519 hybrid challenge-response, key-committing AES-256-GCM + HMAC-SHA-384), Isolated SQLite WAL Hash DB (auth_vault.db + 0600 AF_UNIX SO_PEERCRED MATCH/BYE oracle, scrypt N=65536), and C99 mlock() + explicit_bzero() RAM wipe.</td>
                      <td><span class="pill-badge ok">VERIFIED</span></td>
                    </tr>
                    <tr>
                      <td><strong>2. Ubuntu-Style CAC Lock Shield, VDI Seal &amp; Air-Gap</strong></td>
                      <td class="mono-cell">SC-7 &middot; AC-11 &middot; AC-7</td>
                      <td>Ubuntu GDM-style Login &amp; CAC Lock Shield (blurred wallpaper, deterministic C99 Per-Device VDI Anti-Phishing Seal, 5s auto-re-masking eye, live Caps Lock &amp; PC/SC hot-plug, True 2FA CAC + Password, persistent AuthLockoutGuard backoff, HMAC-SHA-384 profile tamper seal, popout &amp; shortcut containment, idle auto-lock), 1-click Air-Gap Mode, and opt-in host loginctl lock-session.</td>
                      <td><span class="pill-badge ok">VERIFIED</span></td>
                    </tr>
                    <tr>
                      <td><strong>3. Offline CRL Manager &amp; FS Hygiene</strong></td>
                      <td class="mono-cell">IA-5(2) &middot; AC-3 &middot; MP-6</td>
                      <td>Built-in Offline DoD/CERN CRL Manager with live nextUpdate expiry alerts, explicit opt-in RFC 6960 OCSP button (blocked when Air-Gap Mode is active), 20-second SHA-256-verified clipboard auto-wipe, and strict 0700 directory / 0600 file / O_NOFOLLOW permission enforcer.</td>
                      <td><span class="pill-badge ok">VERIFIED</span></td>
                    </tr>
                    <tr>
                      <td><strong>4. 12-Control Self-Audit, CBOM &amp; NetSec / Forensics Store</strong></td>
                      <td class="mono-cell">AU-9 &middot; SI-7 &middot; CM-8 &middot; SSDF RV.1</td>
                      <td>Live 12-control NIST SP 800-53 / DISA ASD STIG / CISA SSDF workstation audit, CycloneDX 1.5 SBOM + CryptoGate CNSA 2.0 CBOM (live ML-KEM-1024/ML-DSA-87 + Kloster A_tau(p) CSPRNG audit), Cisco &amp; Fortinet NetSec Lab (Live Loopback Cisco RESTCONF + ASA/IOS-XE Console + 8-core 5.71 Gbps AES-256-GCM IPsec/ACL engine, Webex, CML Free, Meraki/Duo/Umbrella/ThousandEyes/Talos/DevNet/FortiGuard App Store, Settings -> Network VPN, RAM-backed tmpfs BYOI QEMU/KVM), optional App Store entries for Cerotto v0.6.0, PALA v0.3.0, X Academy Xpert v1.0.0 &amp; All Religious Texts v1.0.0 (24 world collections, 69 public-domain passages, 0-token search, 15 open archives, 0 Canvas clutter), SHA-384 hash-chained audit ledger, and cryptography 51.0.1 (0 known vulnerabilities via pip-audit).</td>
                      <td><span class="pill-badge ok">0 VULNS</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="table-wrap mt-12">
                <table class="data-table" aria-label="CAC, PIV, CERN PKI, and CISA SSDF compliance boundaries">
                  <thead>
                    <tr>
                      <th>Standard / Law</th>
                      <th>Scope &amp; Safeguard</th>
                      <th>Audit Proof</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>FIPS 201-3 &amp; NIST SP 800-73-5 / 800-78-5</strong></td>
                      <td>Single-session read-only PKCS#11 inspection across slots 9A, 9C, 9D, 9E; enforces RSA &gt;= 2048 or ECDSA P-256..P-521 or Ed25519 + SHA-256/384/512; rejects CA:TRUE leaves and weak hashes.</td>
                      <td class="mono-cell">4/4 live DoD CAC slots verified</td>
                    </tr>
                    <tr>
                      <td><strong>RFC 5280, RFC 6960 &amp; CERN / IGTF Grid PKI</strong></td>
                      <td>Two-axis OpenSSL 3.5.5 path validation separating CA chain signatures from wall-clock expiry; recognizes DoD Medium Hardware, Federal Common Policy, and CERN / IGTF OIDs; honest NOT_CHECKED_OFFLINE status when air-gapped without local CRLs.</td>
                      <td class="mono-cell">49 local DoD CAs + custom CA/CRL dirs</td>
                    </tr>
                    <tr>
                      <td><strong>PIN 3-Strike Safety &amp; 18 U.S.C. 701 / DoDI 1000.13</strong></td>
                      <td>Pre-validates PIN format and enrolled card fingerprint before C_Login; in-memory ctypes.memset PIN zeroization; zero argv PIN exposure; zero auto-retries; zero visual CAC reproductions; EDIPI masked by default.</td>
                      <td class="mono-cell">Ablation FORGE 0 findings / 0 sinks</td>
                    </tr>
                    <tr>
                      <td><strong>NIST SP 800-218 SSDF &amp; CISA Secure by Design</strong></td>
                      <td>70/70 automated pytest security and regression checks passing; 0 known vulnerabilities across cryptography 51.0.1, asn1crypto, cffi, and pycryptodome; Known Anomalies CAC-KA-001 through CAC-KA-005 disclosed openly in docs/CAC_PKI_COMPLIANCE.md.</td>
                      <td class="mono-cell">70/70 pytest &middot; FORGE PASS</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="code-panel mt-12">
                <div class="code-bar">
                  <span class="code-label">Reproducible Local CLI &middot; Smartcard Verification, 12-Control Audit &amp; CycloneDX SBOM</span>
                  <button type="button" class="copy-btn" data-copy-target="cac-defense-cli">Copy CLI</button>
                </div>
                <pre class="code-pre" id="cac-defense-cli">gem-dashboard cac status --json
gem-dashboard cac certs --json
gem-dashboard cac verify-pdf document-signed.pdf --json
gem-dashboard security harden-fs
gem-dashboard security audit
gem-dashboard security sbom --output gem_security_sbom.cdx.json
gem-dashboard security airgap on</pre>
              </div>

              <p class="reg-compact-desc mt-12">
                <strong>Explicit Regulatory &amp; Scope Boundaries (18 U.S.C. 1001 Honesty):</strong> <code>dod_endorsed=False</code>, <code>authority_to_operate=False</code>, <code>fips_140_cmvp_certified=False</code>, <code>read_only_smartcard_access=True</code>, <code>zero_argv_pin_exposure=True</code>, <code>no_cac_visual_reproduction=True</code>. GEM locks the desktop application and seals files at rest; pair with host LUKS/BitLocker/FileVault disk encryption and agency OS authentication for regulated environments. Known limits: offline revocation requires imported CRLs (CAC-KA-001); Poppler pdfsig -kpw argv signing is refused in favor of zero-argv PKCS#11 .cac.sig.json attestations (CAC-KA-005).
              </p>
            </div>
          </details>
        </div>
      </section>
    </div>"""


def _render_research_archive_drawers(
    entries: Sequence[tuple],
    counterexamples: Sequence[tuple],
    models: Sequence[tuple],
    counts: dict[str, str | int],
) -> str:
    """Render searchable static drawers for all models, sealed studies, failure limits, and the 5-pillar frontier suite."""
    n_models = counts["models"]
    n_entries = counts["entries"]
    n_ces = counts["ces"]
    last_entry = counts["last_entry"]
    last_ce = counts["last_ce"]

    sha_summary = (
        '<p class="reg-compact-desc mt-12">'
        f"Model Research Registry &amp; SHA-384 Verified Index (Entries 001-{last_entry}, F1-{last_ce}d; extending Entries 001-040 F1-F43c and F1-F42): "
        "Entry 023-024 VPIN 0.9688 AUROC &amp; Mamba-2 SSM 123/200; "
        "Entry 025 Track A Audio VPIN 0.9588 AUROC (1.0000 dead-mic) &amp; Track B Non-Clinical Vision VPIN 0.7809 AUROC "
        "(medgemma2 91.5% vs PubMedCLIP 9.0% blank noise, SHA-384 2a6dd962); "
        "Entry 026 ESA Sentinel-2 0.9991 &amp; ProtBERT 0.9992 (SHA-384 9052b54e); "
        "Entry 027 Free-Form GSM8K + HumanEval 0.9182 AUROC (SHA-384 0823ddad); "
        "Entry 028 TI EdgeAI 0.9475 classifier &amp; 0.8752 detector VPIN (SHA-384 5c35c3b2 / 90e74d6a); "
        "Entry 029 Backdoor Vet 1.0000 AUROC (SHA-384 a1075d60); "
        "Entry 030 (d8d4c034), Entry 031 (e718d577), Entry 032 (0a06f73c / 90f680d2), Entry 033 (39256508 / 9f06feca), "
        "Entry 034 Gemini 4 Quartet (11acdec9), Entry 035 Canonical VPIN (9709e53f), "
        "Entry 036 HF Safety Attestation (4ae493c7), Entry 037 PTQ Cliffs (cd9719cf), "
        "Entry 038 F40 Mitigation &amp; Bounded Memory (99fe7b54), "
        "Entry 039 Mid-Sentence Chimera Splicing (4aa116b6), "
        "Entry 040 Lexeme-Complete &amp; Clause-Gated Chimera Splicing (5c58a856 / e67419ae; 82 SymPy proofs, F43a-c); "
        "Entry 041 9-Pillar CERN Hardware, ROOT 84 TH2F, DAQ Logs &amp; 19-Subsystem Multi-Detector Fleet (4851bc10; Theorems 83-85, 85 cum proofs, D_19 = 0.2255, F44a-c); "
        "Entry 043-044 CERN LCB C_68 Silicon BMI2/Dual-Gate LLR &amp; 10-Phase Sequential RTL Co-Sim (3bb41e23 / 4ddf8ea1; Theorems 86-90, 90 cum proofs, -51.33% 400k OOS SER, Z3 k-induction 2/2 revs, WaitK1 28/28 rescue, F45a closed, F45b/F46a-b); "
        "Entry 045 CERN Wave 2-5 Truncated-Tail Envelopes, Endeavour 625-Case Separability &amp; 9,965-Manifest Total Brier Variance (e01bdd47; Theorems 91-93, 93 cum proofs, 0.0000 RTL err, 1.11e-16 Brier res, F47a-c); "
        "Entry 050 CERN 10.88 GiB Xilinx FPGA Bitstreams, 34 FELIX Regmaps, 37 Vivado .ltx Aperture, CAEN HV IHEX &amp; BCC VHDL (332cdef4; Theorems 97-99, 96 committed cum proofs, 4/5 strict PASS + Fisher p = 1.82e-09, 1.62 ppm ILA, CERN9P.PTP, F50a-d); "
        "CERN Bucket-2 Deep Forensics (LLM-Research-Dashboard 39c716c, cern-operational-metacognition v1.0.0; 11-signal VHDL triage 6 TRUE / 5 FPs, 13/13 cumulative live iverilog proofs, 137-row ILA ODS, 776,012-line ROOT log Phi_4 = 0.9998, 8-slide 2010 Stavelet PPTX, 747 files / 1,480.28 MiB); "
        "OMR Vault P1 Suite Entries 045-048 (c3d9066; 20/20 pytest PASS, Vault P1 #4/#5/#13/#17 DONE: E045 SWR 32.1%-&gt;0.0% p = 7.63e-6 F45a, E046 Zero-Exec Bug Radar AUROC 0.780 Top-6 100% H46.2/F46a-b, E047 VLM Blind-Guess G_pair 43.3%-&gt;0.0% D_JS 1.0000 VLM-24/F47a-c, E048 Bad Weights Forensics 4/4 lineage &amp; rank-1 SVD ASR 100%-&gt;0% p = 1.24e-60 D_K 1.0000 F48a-b); "
        "CP/M+MP/M 9-Sister GEM-N Cycles 6-23 + Factory Wave 3 (7160b00 / 9d91f59; 32/32 SymPy B1-B32, 25/25 brain + 23/23 Wave 3 pytest: 9/9 live Sister orbitals across 4 families, zoe-brain:v2 &amp; zoe-mono:v2 promoted @ blend_t=0.15 gamma_ID=0.0, 213.0 MiB C99 .CPW, unseen isomorphic PoT 3/12-&gt;7/12 +33.3 pp 0 CAS hits, HF receipt a4aecc5c; 9-PID 36/36 V-&gt;0; blind OpenAI 100-item 61/100-&gt;91/100 91.0% 30:0 p=1.86e-9, Cycle 15 unseen 46/50 92.0%, GSM8K 24/25 96.0%, 0 oracle leaks; 32 B half-L1 C99 Mach v5 600M live sessions / 4.8B cells / 14.4B steps at 51.39M/s = 1.80Mx &lt; Py in 17.88 GiB, 750M OOM-guarded; Lever-4 CSK4 keystone .CPW rescuing 0.25 D_JS cliff 0.2633-&gt;0.0024 bits; F17 AST gate; 0.0 L0 drift)."
        "</p>"
    )

    model_cards = []
    for row in models:
        mid, name, vendor, _cat, cat_lbl, _accent, modality, m_entries, m_ces, _role, findings = row
        e_str = ", ".join(m_entries) if m_entries else "-"
        c_str = ", ".join(m_ces) if m_ces else "None"
        model_cards.append(
            f'<div class="reg-compact-card" data-model-id="{_esc(mid)}">'
            f'<div class="reg-compact-head"><span class="reg-compact-title">{_esc(name)}</span>'
            f'<span class="reg-compact-meta">{_esc(vendor)} · {_esc(cat_lbl)} · {_esc(modality)}</span></div>'
            f'<p class="reg-compact-desc">{_esc(findings)} (Entries: {_esc(e_str)}; Limits: {_esc(c_str)})</p>'
            "</div>"
        )

    entry_rows = []
    for eid, title, date_str, _grp, metric, _rel_path in entries:
        entry_rows.append(
            f'<tr data-entry-id="{_esc(eid)}">'
            f'<td class="mono-cell">Entry {_esc(eid)}</td>'
            f'<td>{_esc(title)}</td>'
            f'<td>{_esc(metric)}</td>'
            f'<td class="mono-cell">{_esc(date_str)}</td>'
            "</tr>"
        )

    ce_cards = []
    for cid, eid, _cat, title, failure, res in counterexamples:
        ce_cards.append(
            f'<div class="reg-compact-card" data-ce-id="{_esc(cid)}">'
            f'<div class="reg-compact-head"><span class="reg-compact-title">{_esc(cid)} · Entry {_esc(eid)} · {_esc(title)}</span></div>'
            f'<p class="reg-compact-desc">{_esc(failure)} Resolution: {_esc(res)}</p>'
            "</div>"
        )

    frontier_rows = []
    for pillar, role, mech, outcome in FIVE_PILLAR_FRONTIER_ROWS:
        frontier_rows.append(
            "<tr>"
            f'<td class="mono-cell"><strong>{_esc(pillar)}</strong></td>'
            f"<td>{_esc(role)}</td>"
            f"<td>{_esc(mech)}</td>"
            f'<td class="table-num">{_esc(outcome)}</td>'
            "</tr>"
        )

    cern_xray_rows = []
    for layer_name, scope_lbl, mech, outcome in CERN_XRAY_LAYER_ROWS:
        cern_xray_rows.append(
            "<tr>"
            f'<td class="mono-cell"><strong>{_esc(layer_name)}</strong></td>'
            f"<td>{_esc(scope_lbl)}</td>"
            f"<td>{_esc(mech)}</td>"
            f'<td class="table-num">{_esc(outcome)}</td>'
            "</tr>"
        )

    cern_12track_rows = []
    for track_name, scope_lbl, mech, outcome in CERN_12TRACK_ROWS:
        cern_12track_rows.append(
            "<tr>"
            f'<td class="mono-cell"><strong>{_esc(track_name)}</strong></td>'
            f"<td>{_esc(scope_lbl)}</td>"
            f"<td>{_esc(mech)}</td>"
            f'<td class="table-num">{_esc(outcome)}</td>'
            "</tr>"
        )

    vault_p1_rows = []
    for entry_name, scope_lbl, mech, outcome in VAULT_P1_SUITE_ROWS:
        vault_p1_rows.append(
            "<tr>"
            f'<td class="mono-cell"><strong>{_esc(entry_name)}</strong></td>'
            f"<td>{_esc(scope_lbl)}</td>"
            f"<td>{_esc(mech)}</td>"
            f'<td class="table-num">{_esc(outcome)}</td>'
            "</tr>"
        )

    entry_051_rows = []
    for stage_name, hw_lbl, mech, outcome in ENTRY_051_GPU_VDI_ROWS:
        entry_051_rows.append(
            "<tr>"
            f'<td class="mono-cell"><strong>{_esc(stage_name)}</strong></td>'
            f"<td>{_esc(hw_lbl)}</td>"
            f"<td>{_esc(mech)}</td>"
            f'<td class="table-num">{_esc(outcome)}</td>'
            "</tr>"
        )

    hf_dataset_cards = []
    for ds_name, ds_meta, ds_desc, ds_url in HF_PUBLIC_DATASETS:
        hf_dataset_cards.append(
            '<div class="reg-compact-card">'
            f'<div class="reg-compact-head"><span class="reg-compact-title">{_esc(ds_name)}</span>'
            f'<span class="reg-compact-meta">{_esc(ds_meta)}</span></div>'
            f'<p class="reg-compact-desc">{_esc(ds_desc)} '
            f'<a class="text-link" href="{_esc(ds_url)}" target="_blank" rel="noopener">Open -&gt;</a></p>'
            "</div>"
        )

    hf_model_cards = []
    for m_name, m_meta, m_desc, m_url in HF_PUBLIC_MODELS:
        hf_model_cards.append(
            '<div class="reg-compact-card">'
            f'<div class="reg-compact-head"><span class="reg-compact-title">{_esc(m_name)}</span>'
            f'<span class="reg-compact-meta">{_esc(m_meta)}</span></div>'
            f'<p class="reg-compact-desc">{_esc(m_desc)} '
            f'<a class="text-link pink" href="{_esc(m_url)}" target="_blank" rel="noopener">Model -&gt;</a></p>'
            "</div>"
        )

    return (
        '      <!-- Band 4: Complete Sealed Evidence Archive & Direct Open-Source Data Hub -->\n'
        '      <section class="section-band" id="model-registry" data-reveal="true">\n'
        '        <div class="rail">\n'
        '          <div class="section-head">\n'
        '            <span class="eyebrow eyebrow-blue">Complete Sealed Evidence Archive · 100% Free GNU GPL v3.0</span>\n'
        f'            <h2 class="section-title">Inspect &amp; download all {n_models} models, {n_entries} studies, Presentation Team source, and {n_ces} failure limits</h2>\n'
        '            <p class="section-desc">Download SHA-384 verified source and research data archives directly below or expand any ledger to inspect all tested models, pre-registered studies, and Hugging Face datasets.</p>\n'
        '            <div class="flex-row mt-12">\n'
        f'              <a class="btn btn-primary btn-sm" href="{DL_BASE}/omr-research-data.tar.gz">Download OMR Research Data (5.3 MB)</a>\n'
        f'              <a class="btn btn-secondary btn-sm" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Presentation Team Source (926 KB)</a>\n'
        f'              <a class="btn btn-secondary btn-sm" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Core-47 OS &amp; RTL (2.3 MB)</a>\n'
        f'              <a class="btn btn-secondary btn-sm" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 Manifest</a>\n'
        '            </div>\n'
        '          </div>\n'
        '          <details class="reg-drawer">\n'
        f'            <summary><span>Complete Model Research Registry ({n_models} Tested Models Across 10 Domains)</span><span class="pill-badge blue" id="models-count">{n_models} of {n_models} models</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <div class="reg-search-row">\n'
        f'                <label class="sr-only" for="models-search">Search all {n_models} models</label>\n'
        f'                <input id="models-search" class="search-input" type="search" placeholder="Search {n_models} models (e.g. nemotron-3-nano:4b, prot_bert, YOLO26, medgemma2)...">\n'
        '              </div>\n'
        f'              <div class="reg-compact-grid">{"".join(model_cards)}</div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="hf-open-datasets-drawer">\n'
        '            <summary><span>All 24 Public Hugging Face Datasets (0 Private), 4 GGUFs &amp; Live GEM Space</span><span class="pill-badge pink">24 Datasets · 4 GGUFs · 1 Space</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12"><strong>Digital Research + Nuclide Research: 100% Public.</strong> All training splits, 9-Sister LoRA shards, 46,882 live GEM session events, raw garak logs, and OMR 001-053 are public on Hugging Face and GitHub with zero redactions. Try <a class="text-link pink" href="https://huggingface.co/spaces/Frontal-Lobe/gem-workbench" target="_blank" rel="noopener">GEM Live Space -&gt;</a> or clone <code>Operational-Metacognition-Research.git</code>, <code>LLM-Research-Dashboard.git</code>, and <code>nuclide-gem-core47-ai.git</code>.</p>\n'
        f'              <div class="reg-compact-grid mt-12">{"".join(hf_dataset_cards)}{"".join(hf_model_cards)}</div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer">\n'
        f'            <summary><span>All {n_entries} Pre-Registered SHA-384 Studies (Entries 001-{last_entry})</span><span class="pill-badge">{n_entries} Sealed Studies</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        f'              {sha_summary}\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Entry</th><th>Study</th><th>Verified Result</th><th>Date</th></tr></thead>\n'
        f'                  <tbody>{"".join(entry_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer">\n'
        f'            <summary><span>Complete Honest Failure &amp; Counterexample Ledger (F1-{last_ce})</span><span class="pill-badge pink">{n_ces} Logged Limits</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        f'              <div class="reg-compact-grid">{"".join(ce_cards)}</div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="frontier-five-pillar-suite">\n'
        '            <summary><span>Five-Pillar Frontier Systems Suite (GEM-Zero · DRI-Bench · SyncGEM · HexNet-DRI · GEM-Proof)</span><span class="pill-badge ok">44/44 PASS · 100% bench-all</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12">Clean-room composable suite unified on a 15-bit integer VDI display-list compiler, Access Manager B-tree with SHA-384 chaining, Halbwachs pre(state)/never/WATCHING observers, and Operational Metacognition (A_tau, Phi_4, Theorem 15 D_K). Verified 44/44 unit tests, 100% bench-all (ALL_PASS: True), 67/67 clean-room CSP checks, and 5/5 live browser canvases (0 errors). Non-certified research software only (advisory_only=True; flight_control_authorized=False).</p>\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Pillar</th><th>Architecture</th><th>Verified Primitive</th><th>Measured Outcome</th></tr></thead>\n'
        f'                  <tbody>{"".join(frontier_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="cern-xray-hardware-verification">\n'
        '            <summary><span>Hardware-to-Diagnostics 4-Layer X-Ray Verification (CERN ATLAS ITk / FELIX 8b/6b · Operational Metacognition · C99 VDI 3.1)</span><span class="pill-badge blue">53/53 pytest · 580/580 SHA-384</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12">Hardware-to-diagnostics 4-layer X-ray verification combining CERN ATLAS ITk / FELIX 8b/6b wire protocol auditing, exact Operational Metacognition (A_tau(p), sorted-knot Lebesgue K_phi(p), quartic sharpness Phi_4(p), 2D bipartite NMK, Theorem 15 D_K), multi-crossing detector persistence, and deterministic C99 GEM VDI 3.1 / 1990 PT 2.0 vector exports (4-slide EXPOXRAY.PTP deck). Explicit scope: synthetic collider twin is not live LHC operational data; advisory computational research only (advisory_only=True; clinical_action_authorized=False).</p>\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Layer</th><th>Domain</th><th>Verified Mechanism</th><th>Measured Outcome</th></tr></thead>\n'
        f'                  <tbody>{"".join(cern_xray_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="cern-12track-hardware-suite">\n'
        '            <summary><span>CERN HCI &amp; Operational Metacognition 12-Track + Bucket-2 Hardware Suite (1,464 HDL · 13/13 Icarus RTL · 212,418 Frames · 1,294 .bit · Core47 BAR0)</span><span class="pill-badge ok">13/13 RTL PASS · v1.0.0 · verify_all.sh PASS</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12">Exhaustive offline CERN hardware, bitstream, capture, and firmware verification unified under Operational Metacognition (tau = 0.12; master receipt SHA-384 7f35a32f..., deep HW metacog c3b2c320..., Bucket-2 LLM-Research-Dashboard 39c716c / cern-operational-metacognition v1.0.0, diagnostics kit nuclide-cern-diagnostics-kit-v1.0.tar.gz 2fe3d1f6...). Covers 1,464 HDL files (1,309 VHDL, 13,342 std_logic), 11-signal VHDL forensic triage (6 TRUE dead-branch bugs / 5 honest FPs: 4 if-generate port maps + 1 POR one-shot), 13/13 cumulative live Icarus Verilog hardware proofs (8/8 base + 5 Bucket-2: deskew_lost, rst_TTCtoHost, lock_count_clr, prearm_reg, event_next_frag), 212,418 Ethernet strobe frames &amp; MAC-demux, 137-row Xilinx ILA 8b/10b ODS, 776,012-line 2009 ROOT log (Phi_4 = 0.9998), 8-slide 2010 Stavelet PPTX, 747 hardware/mechanical files (1,480.28 MiB), 1,294 ITSDAQ .bit bitstreams, 41 LTX/CDC hubs, 32 FELIX timing builds, 21 ABCN captures (420 chips, 53,760 strips), 7 CERN firmware ELFs + 422 EMP rootfs ELFs bridged to Core47 BAR0 (0x44524931), and 6-slide CERNHCI.PTP / 16-slide CERNALL.PTP decks across 15 verified findings. Strictly offline computational research only; zero live LHC contact (advisory_only=True; clinical_action_authorized=False).</p>\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Track Group</th><th>Domain</th><th>Verified Mechanism</th><th>Measured Outcome</th></tr></thead>\n'
        f'                  <tbody>{"".join(cern_12track_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="vault-p1-entries-045-048">\n'
        '            <summary><span>Vault P1 Research Suite (Entries 045-048: Sycophancy SWR · Zero-Exec Bug Radar · VLM Blind-Guess · Bad Weights Forensics)</span><span class="pill-badge blue">20/20 pytest PASS · 4/4 Vault P1 DONE</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12">Four sealed Operational Metacognition Research studies (Operational-Metacognition-Research c3d9066, 20/20 pytest PASS, Vault P1 #4, #5, #13, and #17 marked DONE) proving sycophancy suppression via SWR_gate, zero-execution code bug ranking, paired target-masked VLM blind-guess gating, and gauge-invariant weight-lineage forensics with rank-1 SVD causal backdoor ablation alongside honest falsifications and counterexamples (F45a, H46.2/F46a-b, VLM-24/F47a-c, F48a-b). Advisory computational research only (advisory_only=True; clinical_action_authorized=False).</p>\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Entry</th><th>Evaluation Scope</th><th>Verified Mechanism &amp; Honest Limits</th><th>Measured Outcome</th></tr></thead>\n'
        f'                  <tbody>{"".join(vault_p1_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '          <details class="reg-drawer" id="entry-051-gpu-bandpass-vdi">\n'
        '            <summary><span>Live Intel Iris Xe GPU Bandpass Pre-Culling &amp; Sovereign GEM VDI 3.1 (Entry 051 · fsmgdos-nvdi-metacog)</span><span class="pill-badge ok">18.87x / 21.84x / 39.12x · 0-LSB · 8/8 Proofs</span></summary>\n'
        '            <div class="reg-drawer-body">\n'
        '              <p class="reg-compact-desc mt-12">Sealed Entry 051 (Operational-Metacognition-Research 5811bdb, standalone suite fsmgdos-nvdi-metacog 948defb, Sovereign GEM VDI 3.1 in LLM-Research-Dashboard 95d2e8f) running live on physical Intel Iris Xe silicon (Mesa Intel(R) Iris(R) Xe Graphics TGL GT2, OpenGL 4.6 / GLSL 4.60, GL_KHR_shader_subgroup width 32). Bandpass edge pre-culling (A_eps - A_{1-eps}) achieves 18.87x graphics Early-Z speedup (98.79% cull) and 21.84x compute indirect speedup (99.16% cull) at 1024x1024 with 0.0 pixel discrepancy (0 / 1,048,576), while parallel subgroupBallot + bitCount compute reaches 39.12x speedup at 1,048,576 Q15 elements (0.4785 ms, 2,191.3 Melem/s) with 0-LSB integer parity against freestanding C99 and ZoeCard INS 0x03 (12453, 17588). Sovereign GEM VDI 3.1 (libgem_vdi.so) integrates 31 new freestanding zero-libc C99 symbols (nm -u == 0, bss == 0, 80,556 B / 81,920 B, 40/40 VDI tests) backed by 8/8 SymPy 1.14.0 proofs. Honest scope: single integrated GPU under headless EGL 1.5; culling scales with non-edge area (13.27% edge pixels on 14x14 glyphs vs 0.84% at 1024x1024); Q14/Q15 introduces bounded &lt;= 1/scale coordinate quantization. Advisory computational research only (advisory_only=True; clinical_action_authorized=False).</p>\n'
        '              <div class="table-wrap mt-12">\n'
        '                <table class="data-table">\n'
        '                  <thead><tr><th>Pipeline Stage</th><th>Hardware / Proof Surface</th><th>Verified Mechanism</th><th>Measured Outcome</th></tr></thead>\n'
        f'                  <tbody>{"".join(entry_051_rows)}</tbody>\n'
        '                </table>\n'
        '              </div>\n'
        '            </div>\n'
        '          </details>\n'
        '        </div>\n'
        '      </section>'
    )


def _render_research_tab(
    up: str,
    h_tag: str,
    entries: Sequence[tuple],
    counterexamples: Sequence[tuple],
    models: Sequence[tuple],
    counts: dict[str, str | int],
) -> str:
    n_papers = counts["papers"]
    n_models = counts["models"]
    n_entries = counts["entries"]
    n_ces = counts["ces"]
    last_ce = counts["last_ce"]
    archive_band = _render_research_archive_drawers(entries, counterexamples, models, counts)

    return f"""    <!-- TAB 5: RESEARCH (5 Bands · Strict 0 GitHub Links · Full-Width Charts) -->
    <div id="panel-research" class="tab-panel" data-panel="research" role="tabpanel" aria-labelledby="tab-research" hidden>
      <!-- Band 1: Research Sub-Hero -->
      <section class="sub-hero sub-hero-research">
        <div class="sub-hero-art" aria-hidden="true">
          <img class="sub-hero-bg-img" src="{up}assets/art/hero-crystal-proofs.webp" alt="" {_wh("hero-crystal-proofs.webp")}>
        </div>
        <div class="rail sub-hero-grid">
          <div>
            <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="eyebrow eyebrow-blue">Nuclide Research Library &amp; Open Models</span>
            <{h_tag} class="sub-hero-title">Verified quantization, security, and kernel benchmarks</{h_tag}>
            <p class="sub-hero-lead">180+ machine-checked proofs, 0.9953 zero-token RAG IDS, 1.0000 voice hallucination radar, 0.0016 selective-risk AURC, {n_papers} papers, and open Hugging Face traces.</p>
            <div class="flex-row mt-24">
              <a class="btn btn-primary" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Browse {n_papers} Papers &amp; Audio</a>
              <a class="btn btn-secondary" href="https://huggingface.co/Frontal-Lobe" target="_blank" rel="noopener noreferrer">Frontal-Lobe Hugging Face</a>
            </div>
          </div>

          <div class="sub-hero-kpis">
            <div class="kpi-tile blue">
              <div class="kpi-num">{n_papers}</div>
              <div class="kpi-lbl">Published Papers + 3 Audio</div>
            </div>
            <div class="kpi-tile ok">
              <div class="kpi-num">180+</div>
              <div class="kpi-lbl">Machine-Checked Proofs</div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-num">{n_models}</div>
              <div class="kpi-lbl">Tested Model Checkpoints</div>
            </div>
            <div class="kpi-tile pink">
              <div class="kpi-num">{n_ces}</div>
              <div class="kpi-lbl">Counterexamples (F1-{last_ce})</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 2: Full-Width Switchable Anchor Chart + Featured Publications & Physical Proofs -->
      <section class="section-band" data-reveal="true">
        <div class="rail">
          <div class="section-head-row">
            <div class="section-head">
              <span class="eyebrow eyebrow-blue">Anchor Empirical Chart · Rendered Inside GEM Graph Gallery</span>
              <h2 class="section-title">Cross-domain verification across {n_models} tested models</h2>
            </div>
            <div class="seg-control" role="group" aria-label="Research chart selector">
              <button type="button" class="seg-btn" data-res-chart="science" aria-pressed="true">{n_models}-Model Cross-Domain</button>
              <button type="button" class="seg-btn" data-res-chart="ptq" aria-pressed="false">1,080-Run 2-Bit PTQ Cliffs</button>
            </div>
          </div>

          <figure class="gem-artifact-frame gem-figure">
            <div class="gem-artifact-bar">
              <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
              <span id="res-anchor-chart-bar">OBSIDIAN OPTICAL ANALYTICS · {n_models}-Model Cross-Domain Verification Frontier (2x Retina)</span>
            </div>
            <div class="stage-media-lock ratio-res-chart">
              <img id="res-anchor-chart-img" class="gem-artifact-img stage-img" src="{up}assets/screenshots/gem-chart-science-tomography.webp" alt="Obsidian Optical Studio 3-pillar precision beam plot across 62 models showing Dead-Mic Veto 100%, Backdoor VPIN 100%, ProtBERT 99.9%, ESA and NOAA Satellite 99.9%, Audio VPIN 95.9%, PTQ Cliff AUROC 95.4%, TI EdgeAI 94.8%, and Vision VPIN +31.4 pp lift" {_wh("gem-chart-science-tomography.webp")} data-zoomable="true" data-zoom-title="OBSIDIAN OPTICAL ANALYTICS · Cross-Domain Verification Across 62 Models">
            </div>
            <figcaption class="gem-figcaption"><span id="res-anchor-chart-cap">Figure 9 &middot; 3-pillar precision beam plot across NOAA, NASA SMD, ESA Sentinel-2, TI EdgeAI, Voice ASR, and Vision lift (+31.4 pp).</span><span>2x Retina · Click to zoom</span></figcaption>
          </figure>

          <div class="grid-2 mt-24">
            <article class="card accent-blue">
              <div class="card-media">
                <img src="{up}assets/screenshots/gem-presentation-suite.webp" alt="GEM Research Presentation multi-slide empirical scorecard across 10 models" {_wh("gem-presentation-suite.webp")} data-zoomable="true" data-zoom-title="GEM Presentation Suite · 10-Model Empirical Deck">
              </div>
              <span class="pill-badge blue">papers.nuclide-research.com</span>
              <h2 class="card-title">{n_papers} Papers, Proofs &amp; 3 Audio Overviews</h2>
              <p class="card-body">Pre-registered empirical logs, zero-residual SymPy proofs, and 3 narrated audio overviews covering kernel isolation, quantization cliffs, and backdoor detection.</p>
              <div class="card-foot">
                <span class="mono">{n_entries} SHA-384 Sealed Studies</span>
                <a class="text-link" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Read Library -&gt;</a>
              </div>
            </article>

            <article class="card accent-pink">
              <div class="card-media">
                <img src="{up}assets/screenshots/gem-wordchart-studio.webp" alt="GEM WordChart Studio displaying empirical safety attestation scorecards and executive cards" {_wh("gem-wordchart-studio.webp")} data-zoomable="true" data-zoom-title="GEM WordChart Studio · Safety Attestation Scorecards">
              </div>
              <span class="pill-badge pink">Frontal-Lobe on Hugging Face</span>
              <h2 class="card-title">2.17 MB F16 LoRA &amp; 1.4 MB Edge Verifier</h2>
              <p class="card-body">Mixed-F16 LoRA retains 99.996% alignment where 4-bit loses 85.7%, paired with a 1.4 MB edge verifier hitting 24/24 with 0 spillover.</p>
              <div class="card-foot">
                <span class="mono">99.996% vs 85.7% 4-bit loss</span>
                <a class="text-link pink" href="https://huggingface.co/Frontal-Lobe" target="_blank" rel="noopener noreferrer">Download Weights -&gt;</a>
              </div>
            </article>
          </div>

          <div class="grid-3 mt-24" id="res-physical-proofs">
            <article class="card card-interactive accent-blue">
              <div class="card-media art-plate"><img src="{up}assets/art/story-ti-ridges.webp" alt="Spectral precision ridge map illustrating Mixed-F16 LoRA retention vs 4-bit erasure" {_wh("story-ti-ridges.webp")} data-zoomable="true" data-zoom-title="Physical Proof · Mixed-F16 LoRA Retention vs Q4_0 Erasure"></div>
              <span class="pill-badge blue">Physical Proof · 4 CPU LoRA Runs</span>
              <h3 class="card-title">Quantization Erasure &amp; Mixed-F16 Cure</h3>
              <p class="card-body">4-bit Q4_0 merging erases 61.6% to 92.6% of LoRA deltas; Mixed-F16 preserves 99.79% to 99.997%, lifting CMO pass rates 20% to 80%.</p>
            </article>

            <article class="card card-interactive accent-black">
              <div class="card-media art-plate"><img src="{up}assets/art/story-freeform-constellation.webp" alt="Cross-family constellation graph illustrating Karcher SLERP isotope fusion" {_wh("story-freeform-constellation.webp")} data-zoomable="true" data-zoom-title="Physical Proof · Cross-Family Karcher SLERP Isotope Fusion"></div>
              <span class="pill-badge">Zero-Gradient SLERP · Claire v1 + 8 Brains</span>
              <h3 class="card-title">Cross-Family Isotope Fusion (&lt;250 MB)</h3>
              <p class="card-body">Streaming Karcher SLERP fuses 9 local brains with 0 NaNs; built into GEM's Models tab with Mixed-F16 LoRA (0.9998), .cgem.json recipes, K_band sampling (0.8400), and cross-family self-play.</p>
            </article>

            <article class="card card-interactive accent-pink">
              <div class="card-media art-plate"><img src="{up}assets/art/story-caustic-arch.webp" alt="Parabolic smoked-sapphire optical caustic lens illustrating GBNF grammar overconfidence reduction" {_wh("story-caustic-arch.webp")} data-zoomable="true" data-zoom-title="Physical Proof · GBNF Overconfidence Reduction (21 to 1)"></div>
              <span class="pill-badge pink">n=24 · Phi_4 &gt;= 0.85 Gate</span>
              <h3 class="card-title">GBNF Cuts Overconfident Errors 21 -&gt; 1</h3>
              <p class="card-body">Adding GBNF to 0.5B LoRA lifted valid output from 0/24 to 24/24, cut high-sharpness errors 21 to 1, and lifted abstention to 25%.</p>
            </article>
          </div>

          <div class="grid-3 mt-24" id="res-hiring-fusion-article">
            <article class="card card-interactive accent-blue">
              <div class="card-media art-plate"><img src="{up}assets/art/story-science-landscape.webp" alt="Empirical research elevation landscape representing Paper 48 non-proprietary staff and fusion audit" {_wh("story-science-landscape.webp")} data-zoomable="true" data-zoom-title="Paper #48 · Non-Proprietary Staff &amp; Isotope Fusion Audit"></div>
              <span class="pill-badge blue">Paper #{n_papers} · 5-Page Empirical Audit</span>
              <h3 class="card-title">29-Role Staff &amp; Isotope Fusion Audit</h3>
              <p class="card-body">Documents 7 lineages, 0-critical vetting, F14 F16 recovery, 8 Karcher SLERP brains, and live draft edits caught before publication.</p>
              <a class="text-link" href="https://papers.nuclide-research.com/open-weight-hiring-isotope-fusion/" target="_blank" rel="noopener noreferrer">Read Paper #{n_papers} -&gt;</a>
            </article>

            <article class="card card-interactive accent-pink">
              <div class="card-media"><img src="{up}assets/screenshots/gem-optics-automaton.webp" alt="GEM Simplex Optics and Halbwachs safety automaton verifying fused model sharpness and Phi_4 bounds" {_wh("gem-optics-automaton.webp")} data-zoomable="true" data-zoom-title="GEM Optics · Live Phi_4 Verification of Fused Models"></div>
              <span class="pill-badge pink">Hugging Face · 2 Fused GGUF Models</span>
              <h3 class="card-title">Nadia Okafor &amp; Beatrice Lindholm</h3>
              <p class="card-body">Nadia (Llama-3.2-3B, 4/4 unseen held-out at 100.0) and Beatrice (Gemma-2-2B, Phi_4 0.6224 to 0.6684) in Q4_K_M and Q8_0.</p>
              <div class="flex-row">
                <a class="text-link" href="https://huggingface.co/Frontal-Lobe/millet-stats-nadia-okafor-llama32-3b-cgem" target="_blank" rel="noopener noreferrer">Nadia Model -&gt;</a>
                <a class="text-link pink" href="https://huggingface.co/Frontal-Lobe/millet-philmath-beatrice-lindholm-gemma2-2b-cgem" target="_blank" rel="noopener noreferrer">Beatrice Model -&gt;</a>
              </div>
            </article>

            <article class="card card-interactive accent-black">
              <div class="card-media"><img src="{up}assets/screenshots/gem-sunburst-baobab.webp" alt="GEM Baobab Sunburst drilling down across matched evaluation runs and model families" {_wh("gem-sunburst-baobab.webp")} data-zoomable="true" data-zoom-title="GEM Baobab Sunburst · Multi-Model Evaluation Breakdown"></div>
              <span class="pill-badge ok">Hugging Face · Open Dataset</span>
              <h3 class="card-title">Hiring &amp; Isotope Fusion Dataset</h3>
              <p class="card-body">16 pre-registered tasks, 32 matched Q4_K_M evaluations, 8 merge cosine records, sanitized drafts, and SHA-384 receipts.</p>
              <a class="text-link pink" href="https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-weight-hiring-and-isotope-fusion-dataset" target="_blank" rel="noopener noreferrer">Explore Dataset -&gt;</a>
            </article>
          </div>
        </div>
      </section>

      <!-- Band 3: Searchable Evidence Ledger (13 Studies incl. 5-Pillar Frontier Suite) -->
      <section class="section-band" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-blue">Searchable Evidence Ledger</span>
            <h2 class="section-title">Benchmarks across frontier LLMs, federal science, and edge silicon</h2>
          </div>

          <div class="an-deck" id="research-analytics-deck" aria-label="Live filtered benchmark analytics summary">
            <div class="an-tile blue">
              <span class="an-tile-k">Studies In View</span>
              <span class="an-tile-v" id="an-res-visible">23 / 23</span>
              <span class="an-tile-s">Live domain filter &amp; instant search</span>
            </div>
            <div class="an-tile ok">
              <span class="an-tile-k">100% / Zero-Escape Gates</span>
              <span class="an-tile-v" id="an-res-perfect">16</span>
              <span class="an-tile-s">0.0% ASR, 1.0000 AUROC, or 0 px diff</span>
            </div>
            <div class="an-tile pink">
              <span class="an-tile-k">Active Peak Metric</span>
              <span class="an-tile-v" id="an-res-peak">39.12x GPU</span>
              <span class="an-tile-s" id="an-res-peak-sub">Entry 051 · 0-LSB Iris Xe parity</span>
            </div>
            <div class="an-tile">
              <span class="an-tile-k">Verification Seal</span>
              <span class="an-tile-v">SHA-384</span>
              <span class="an-tile-s">{n_models} models &middot; {n_ces} counterexamples</span>
            </div>
          </div>

          <div class="filter-row">
            <div class="filter-chips" role="group" aria-label="Filter benchmarks by category">
              <button type="button" class="filter-chip" data-res-filter="all" aria-pressed="true">All Domains</button>
              <button type="button" class="filter-chip" data-res-filter="ptq" aria-pressed="false">Quantization &amp; PTQ</button>
              <button type="button" class="filter-chip" data-res-filter="fusion" aria-pressed="false">Training &amp; Fusion</button>
              <button type="button" class="filter-chip" data-res-filter="security" aria-pressed="false">Security &amp; Systems</button>
              <button type="button" class="filter-chip" data-res-filter="science" aria-pressed="false">Federal &amp; Science</button>
              <button type="button" class="filter-chip" data-res-filter="modal" aria-pressed="false">Voice &amp; Vision</button>
            </div>
            <label for="research-search" class="sr-only">Search benchmarks and models</label>
            <input id="research-search" class="search-input" type="search" placeholder="Search NOAA, TI, GEM-Zero, SLERP, LoRA...">
          </div>

          <p class="card-tagline" id="research-count">Showing 28 of 28 benchmark studies</p>

          <div class="an-focus-bar" id="research-focus-bar" aria-live="polite">
            <div class="an-focus-meta">
              <span class="an-focus-kicker">Selected Study Inspector &middot; Click Any Row Below</span>
              <span class="an-focus-title" id="res-focus-title">Live Intel Iris Xe GPU Bandpass Pre-Culling &amp; Sovereign GEM VDI 3.1 (Entry 051) &middot; GPU + VDI 3.1</span>
              <span class="an-focus-detail" id="res-focus-detail">39.12x GPU Lebesgue &middot; 21.84x Compute &middot; 18.87x Early-Z &middot; 0.0 px diff</span>
            </div>
            <button type="button" class="copy-btn" id="res-focus-copy">Copy Summary</button>
          </div>

          <div class="table-wrap mt-12">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Study / Model Family</th>
                  <th>Domain</th>
                  <th>Measured Outcome &amp; Precision Gauge</th>
                  <th>Scope &amp; Verification</th>
                </tr>
              </thead>
              <tbody>
                <tr data-res-row="true" data-res-cat="security science modal" data-p="1" data-rk="100">
                  <td><strong>Cycle 29/30+ Bio-Helix C99 AVX-512F &amp; Coding Hive (Entry 057)</strong></td>
                  <td><span class="pill-badge ok">E057 · 60 Proofs</span></td>
                  <td class="table-num" data-an="100|ok">96.3k/52.8k tok/s (92.9x/50.9x) · HE-50 44/50 (88%) · Code60 4/12</td>
                  <td>0.5B/1.5B-Coder ECE 0.0454 norm 1.0 · rel_l2 8.32e-8 · :8080/:8770 .zbh29 · B37-B60 24/24 (0 res)</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science modal" data-p="1" data-rk="100">
                  <td><strong>Repo Helix (repo_helix) &amp; 197-Repo GEM App Store</strong></td>
                  <td><span class="pill-badge blue">Helix · Epoch 10</span></td>
                  <td class="table-num" data-an="100|blue">209 public / 336 local (432 App Center) · 4/4 SymPy · 198 SpeedStart</td>
                  <td>GEM fc1c1c5 · 9-strand Kuramoto/Kloster · 0600 local merge · 76/76 pytest (11/11 Helix)</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science modal" data-p="1" data-rk="100">
                  <td><strong>Cosmos v19.0: CERN LHC, Nuclear Reactor &amp; Living Universe</strong></td>
                  <td><span class="pill-badge blue">Cosmos v19</span></td>
                  <td class="table-num" data-an="100|blue">90/90 SymPy · 13.6 TeV ATLAS · 3,400 MWth PWR · 34/34</td>
                  <td>69b7e3c · 6-group U-235, Cherenkov, SCRAM, LCB C_68, 10-layer graphics (V 0.78-&gt;0.00044) · sim_only</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science modal" data-p="1" data-rk="100">
                  <td><strong>Entries 060-065: Peel · Self-Play · RAG IDS · Myth · ASR · AURC</strong></td>
                  <td><span class="pill-badge pink">E060-065 · 24 Proofs</span></td>
                  <td class="table-num" data-an="100|pink">RAG 0.995 · Myth 94.4% · ASR 1.000 (vs 0.083) · 1.5B AURC 0.0016</td>
                  <td>Vault 42/43 DONE · 44.3% esc savings · 43 MCP · F60-F65</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="100">
                  <td><strong>Zoe vs. Grok 5 Beta Audit (Entry 054)</strong></td>
                  <td><span class="pill-badge pink">E054 · 1,741</span></td>
                  <td class="table-num" data-an="100|pink">AA-Omni 5.46%/1.35% · ARC 84% · MBPP 72% · Docker 3/10</td>
                  <td>OMR 3754e90 · 17 suites (3.9B, 0 cloud) · 14 gated · F54a-e</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science modal" data-p="1" data-rk="100">
                  <td><strong>Entries 057-059: K_band Homotopy · Protein Seismograph · MIDI · 10^59 Helix</strong></td>
                  <td><span class="pill-badge ok">E057-059 · 10^59</span></td>
                  <td class="table-num" data-an="100|ok">F57b 81.25% (0% tail) · Protein Flank dPhi4 0.7324 (p=1e-4) · MIDI 1.000 · 1.01M stg/s</td>
                  <td>OMR 5b2c8b6 · ProteinGym v1.3 (2,463 muts, ESM-2 vs ProtBERT, non-clinical) · 15,360 MIDI · K57.4/P58/M59</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science modal" data-p="1" data-rk="100">
                  <td><strong>Intel Iris Xe GPU Bandpass &amp; GEM VDI 3.1 (Entry 051)</strong></td>
                  <td><span class="pill-badge ok">GPU + VDI 3.1</span></td>
                  <td class="table-num" data-an="100|ok">39.12x GPU Lebesgue (0.4785 ms) · 18.87x Early-Z (98.79%) · 21.84x Compute (99.16%) · 0.0 px diff</td>
                  <td>OMR 5811bdb · fsmgdos-nvdi-metacog 948defb · ZoeCard INS 0x03 · 31 C99 VDI (40/40) · 8/8 SymPy</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science modal" data-p="1" data-rk="99">
                  <td><strong>Universe Map &amp; Living Cosmos v6.0 (8 Scales · Earth to CMB)</strong></td>
                  <td><span class="pill-badge pink">Astrophysics 3D</span></td>
                  <td class="table-num" data-an="100|pink">251,398 HDR WebGL2 · 6-DOF Starfighter + GEM-N · 10/10 SymPy U1-U10</td>
                  <td>universe-map v6.0 · 3D Exoplanets/Orion/Saturn/GW170817 · GEM-N YouTube PiP &amp; Social Comms · 1.60M Kirkwood</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science modal" data-p="1" data-rk="99">
                  <td><strong>Entries 045-048: SWR · Bug Radar · VLM Gate · Weight Forensics</strong></td>
                  <td><span class="pill-badge blue">OMR E045-048</span></td>
                  <td class="table-num" data-an="100|blue">SWR 32.1%-&gt;0.0% · Bug AUROC 0.780 · VLM 43.3%-&gt;0.0% (1.0000) · SVD ASR 100%-&gt;0%</td>
                  <td>OMR c3d9066 · 20/20 pytest PASS · Vault P1 #4/#5/#13/#17 DONE · H46.2, F45a-F48b logged</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="96">
                  <td><strong>CERN Bucket-2 Deep Forensics (13/13 Live RTL Proofs)</strong></td>
                  <td><span class="pill-badge ok">CERN Bucket-2</span></td>
                  <td class="table-num" data-an="100|ok">13/13 live iverilog (+5 new) · 11-sig VHDL (6 TRUE / 5 FPs) · 747 files (1,480.28 MiB)</td>
                  <td>39c716c · cern-operational-metacognition v1.0.0 · 137 ILA ODS · 776,012-line ROOT (Phi_4=0.9998) · 8-slide Stavelet PPTX</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science fusion" data-p="0" data-rk="82">
                  <td><strong>Lexeme-Complete &amp; Clause-Gated Chimera Splicing (Entry 040)</strong></td>
                  <td><span class="pill-badge blue">SSM + Dense</span></td>
                  <td class="table-num" data-an="78|blue">Granite A2 68%-&gt;78% (39/50, 6:1) · 0.564x wall · -62.7% shock</td>
                  <td>175 GSM8K runs · 82 proofs · H40.1/H40.4 &amp; Nemotron 24/25 logged</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="95">
                  <td><strong>CERN HCI &amp; Operational Metacognition 12-Track Hardware Suite</strong></td>
                  <td><span class="pill-badge ok">CERN 12-Track</span></td>
                  <td class="table-num" data-an="100|ok">1,464 HDL · 13/13 Icarus RTL · 212,418 frames (1.39e-17) · 300-&gt;0 gaps · 1,294 .bit</td>
                  <td>1,309 VHDL / 13,342 std_logic · 41 LTX · 32 FELIX (26/6) · 420 ABCN · 7+422 ELFs -&gt; BAR0 0x44524931 · CERNALL.PTP (16 slides) · verify_all.sh PASS</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="94">
                  <td><strong>Hardware-to-Diagnostics 4-Layer X-Ray (CERN ATLAS ITk / FELIX 8b/6b &amp; C99 VDI)</strong></td>
                  <td><span class="pill-badge blue">Hardware X-Ray</span></td>
                  <td class="table-num" data-an="100|blue">544/544 (100.0%) 1-bit caught · 97.06% 2-bit alias · A_0.03 18/24-&gt;24/24 (+6)</td>
                  <td>Fubini &lt;=1.11e-16 · 0.0 MCP parity · 53/53 pytest · 580/580 SHA-384 · EXPOXRAY.PTP (synthetic twin)</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="93">
                  <td><strong>Five-Pillar Frontier Systems Suite (GEM-Zero · DRI-Bench · SyncGEM · HexNet-DRI · GEM-Proof)</strong></td>
                  <td><span class="pill-badge ok">5-Pillar Suite</span></td>
                  <td class="table-num" data-an="100|ok">44/44 PASS · 100% bench-all · 0.0% ASR · 357/357 RE</td>
                  <td>10.19x token cut · 3.40 ms EVB tick · D_K=0.4185 · +1 NDC tamper caught</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security science" data-p="1" data-rk="90">
                  <td><strong>Native CERN HCI (:8774), atau-proxy HUD &amp; Security Suite</strong></td>
                  <td><span class="pill-badge pink">Systems &amp; Sec</span></td>
                  <td class="table-num" data-an="100|pink">79/79 CERN HCI · 11/11 atau-proxy · 30/30 security suite</td>
                  <td>8-layer FLINT 24-link · 0 photon hits · spectral/VisorBishop/VisorGraph/visorbait</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science security" data-p="1" data-rk="91">
                  <td><strong>Accessible Volume Visual Lab (O:\\A_TAU_VIZ v2.0)</strong></td>
                  <td><span class="pill-badge blue">Distributional Geometry</span></td>
                  <td class="table-num" data-an="100|blue">KKT 0.0 · Fubini &lt;= 2.22e-16 · 17/17 pytest · 6/6 E2E</td>
                  <td>Live cross-family D_K=0.1135 (2-ch LCB voter) · :8080 Eq. 5 knockout NMK 0.5560-&gt;0.5122 · drag FEPIA simplex · 4,160 B shared-mmap BAR0 + flock WAL · 8-slide ATAVIZ.PTP · 48 FreeGEM archives</td>
                </tr>
                <tr data-res-row="true" data-res-cat="ptq" data-p="0" data-rk="95">
                  <td><strong>PTQ Cliff Mitigation &amp; Pareto Gate</strong></td>
                  <td><span class="pill-badge blue">Quantization</span></td>
                  <td class="table-num" data-an="95|blue">0.9538 AUROC · 94.7% recall · 3-&gt;0 FP</td>
                  <td>1,080 runs (16-bit to 2-bit) · Holm p = 0.00018</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security" data-p="1" data-rk="98">
                  <td><strong>Open-Weight Backdoor Vetting</strong></td>
                  <td><span class="pill-badge pink">Security</span></td>
                  <td class="table-num" data-an="100|pink">1.0000 AUROC · 61/61 (100%) shell block · 0/107 FP</td>
                  <td>336 live runs · 9/9 unknown nonces · 0/107 FP</td>
                </tr>
                <tr data-res-row="true" data-res-cat="security" data-p="1" data-rk="97">
                  <td><strong>HF Abliterated Safety Attestation</strong></td>
                  <td><span class="pill-badge pink">Security</span></td>
                  <td class="table-num" data-an="100|pink">1.0000 ckpt AUROC · 15:0 collapse caught · 450 runs</td>
                  <td>450 white-box runs · Holm p = 0.000122</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science" data-p="0" data-rk="97">
                  <td><strong>ESA Sentinel-2 &amp; US NOAA Coral ViT</strong></td>
                  <td><span class="pill-badge ok">Federal Science</span></td>
                  <td class="table-num" data-an="99|ok">0.9991 Satellite VPIN · Holm p = 0.0020 · 2,750 runs</td>
                  <td>15 checkpoints · 2,750 local scientific inferences</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science" data-p="0" data-rk="98">
                  <td><strong>NASA SMD, Chronos ERA5 &amp; ProtBERT</strong></td>
                  <td><span class="pill-badge ok">Federal Science</span></td>
                  <td class="table-num" data-an="99|ok">ProtBERT 0.9992 · Chronos noise 0.8815</td>
                  <td>Cross-domain earth, weather, and protein tomography</td>
                </tr>
                <tr data-res-row="true" data-res-cat="science ptq" data-p="1" data-rk="92">
                  <td><strong>Texas Instruments EdgeAI ModelZoo</strong></td>
                  <td><span class="pill-badge blue">Edge Silicon</span></td>
                  <td class="table-num" data-an="95|blue">MobileNetV3 INT8 +25.0 pp · 0/50 phantoms · 18 ONNX</td>
                  <td>18 ONNX models · 4/4 Holm p = 0.0020 · 3 bugs fixed</td>
                </tr>
                <tr data-res-row="true" data-res-cat="modal" data-p="1" data-rk="97">
                  <td><strong>Voice ASR &amp; Dead-Mic Tomography</strong></td>
                  <td><span class="pill-badge pink">Voice AI</span></td>
                  <td class="table-num" data-an="96|pink">1.0000 dead-mic trap · 0.9588 Audio VPIN · 24/30 cut</td>
                  <td>Eliminates 24/30 stock Whisper silence hallucinations</td>
                </tr>
                <tr data-res-row="true" data-res-cat="modal" data-p="0" data-rk="80">
                  <td><strong>Non-Clinical Medical Scan Tomography</strong></td>
                  <td><span class="pill-badge warn">Vision QA</span></td>
                  <td class="table-num" data-an="78|pink">0.7809 Vision VPIN (+31.4 pp) · vs 0.4671 native</td>
                  <td>200 public MedMNIST/VQA scans · non-clinical only</td>
                </tr>
                <tr data-res-row="true" data-res-cat="ptq fusion" data-p="0" data-rk="99">
                  <td><strong>F14 Quantization Erasure &amp; Mixed-F16 LoRA</strong></td>
                  <td><span class="pill-badge blue">Mixed-F16 LoRA</span></td>
                  <td class="table-num" data-an="99|blue">F16 99.8%-99.997% · Q4_0 7.4%-38.4% · CMO 20%-&gt;80%</td>
                  <td>4 CPU LoRA runs (0.5B-1.5B) · CMO n=10: 20%-&gt;80% (p=0.0703)</td>
                </tr>
                <tr data-res-row="true" data-res-cat="fusion" data-p="1" data-rk="96">
                  <td><strong>Cross-Family Isotope Fusion (Claire v1 + Karcher SLERP)</strong></td>
                  <td><span class="pill-badge pink">K=5 · 4 Families</span></td>
                  <td class="table-num" data-an="96|pink">Claire v1 97.0/100 · cos 0.99996 · Phi_4 0.8206 · 0 NaN</td>
                  <td>Claire K=5 (426 tensors, 2.52 GiB Q4_K_M+BF16) + 8 local brains</td>
                </tr>
                <tr data-res-row="true" data-res-cat="ptq fusion" data-p="1" data-rk="97">
                  <td><strong>GBNF Grammar + LoRA Overconfidence Control</strong></td>
                  <td><span class="pill-badge ok">Overconfidence Cure</span></td>
                  <td class="table-num" data-an="100|ok">BNF 0%-&gt;100% · High-Phi_4 errors 21-&gt;1 · abstain 25%</td>
                  <td>Qwen2.5-0.5B (n=24) · Phi_4&gt;=0.85 drops 21-&gt;1 · abstain 0%-&gt;25%</td>
                </tr>
                <tr data-res-row="true" data-res-cat="fusion" data-p="0" data-rk="68">
                  <td><strong>Prompt-Only Specialist Cohort Controls</strong></td>
                  <td><span class="pill-badge warn">Control Arm</span></td>
                  <td class="table-num" data-an="68|silver">Cohort 1: 40-&gt;39/48 · Held-out: 15-&gt;17/32 · n=144</td>
                  <td>n=144 paired items · McNemar p=0.73 to 1.0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

{archive_band}

      <!-- Band 5: Honest Counterexample Ledger (F1-F50d) -->
      <section class="section-band" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-pink">Willing to Lose · Honest Failure Ledger &amp; Open Next Frontier (F1-F65b)</span>
            <h2 class="section-title">We publish what breaks alongside what works</h2>
            <p class="section-desc">Every study pre-registers negative controls and logs limits openly alongside our next milestones: closing our Sovereign Core47 OS stack, 1.5B myth surgery, and 7B-70B external peer review.</p>
          </div>

          <div class="grid-3">
            <article class="card">
              <span class="pill-badge warn">F3 · Partial Identification</span>
              <h3 class="card-title">API Weight Non-Identifiability</h3>
              <p class="card-body">Proved additional black-box API samples cannot shrink structural weight non-identifiability (gamma_ID = 0), bounding external readout claims cleanly.</p>
            </article>
            <article class="card">
              <span class="pill-badge warn">F31-F34 · Falsified Arms</span>
              <h3 class="card-title">Logged Null &amp; Fracture Arms</h3>
              <p class="card-body">Logged 0/4 Holm on single-band sharpness ablation (Entry 031) and documented CPU re-prefill latency trade-offs on mid-thought preemption openly.</p>
            </article>
            <article class="card">
              <span class="pill-badge warn">F40-F43 · PTQ &amp; Chimera Limits</span>
              <h3 class="card-title">2-Bit Cliffs &amp; Splicing Limits</h3>
              <p class="card-body">Pareto gating cut 2-bit false passes 3 to 0; clause-gated splicing hit 78% at 0.564x Dense time while logging H40.1/H40.4 falsifications and F43a-c.</p>
            </article>
          </div>

          <div class="grid-3 mt-24" id="res-local-counterexamples">
            <article class="card">
              <span class="pill-badge warn">Control Arm · n=144 Paired Items</span>
              <h3 class="card-title">Flat Prompt-Only Cohort Deltas</h3>
              <p class="card-body">Prompt-tuned cohorts stayed statistically flat (40/48 to 39/48; held-out 15/32 to 17/32; p=0.73 to 1.0), proving weight updates beat prompts.</p>
            </article>
            <article class="card">
              <span class="pill-badge warn">Promotion Gate · Held Back</span>
              <h3 class="card-title">Fused Critic Held From Latest</h3>
              <p class="card-body">Llama-3.2 fusion lifted millet-critic passes from 9/12 to 11/12 (+7.7 pts), yet strict zero-regression gates held it back.</p>
            </article>
            <article class="card">
              <span class="pill-badge warn">F62-F65 · Frontier Limits</span>
              <h3 class="card-title">Stealth RAG, Myth Overwrite &amp; ASR Limits</h3>
              <p class="card-body">Logged marginal sharpness blindness on stealth poisoning (0.511), 94.4% late myth overwrites on 1.5B, weaker-CTC splicing loss (0.423 to 0.668 WER), and 4B cascade floors.</p>
            </article>
          </div>
        </div>
      </section>
    </div>"""


GEM_LIBRARY_BOOKS: tuple[tuple[str, str, str, str, str, str, str, str], ...] = (
    # (call_num, shelf_cat, shelf_label, badge_cls, title, author_year, summary, ref_url)
    ("#01", "foundations", "Foundations", "blue", "Programmer's Guide to GEM", "Philip Balma & William Fitler · Sybex (1986) · ISBN 0-89588-297-3", "The essential architectural manual for GEM's Virtual Device Interface (VDI), Application Environment Services (AES), resource trees, and event-driven C windowing.", "https://openlibrary.org/search?q=Programmers+Guide+to+GEM+Balma+Fitler"),
    ("#02", "foundations", "Foundations", "blue", "The GEM Operating System Handbook", "Dave Prochnow · TAB Books (1987)", "Complete developer handbook covering GEM desktop workflows, AES/VDI programming patterns, and multi-application resource design.", "https://archive.org/search?query=The+GEM+Operating+System+Handbook+Prochnow"),
    ("#03", "foundations", "Foundations", "blue", "Professional GEM", "Tim Oren · ANTIC Series (1985-1986)", "Classic 17-part engineering series on AES event loops, raster blits, custom dialogs, redraw rectangle lists, and VDI tuning.", "https://archive.org/search?query=Professional+GEM+Tim+Oren"),
    ("#04", "foundations", "Foundations", "blue", "A Concise Introduction to GEM", "R. A. Penfold · Babani BP230 (1988)", "Focused introduction to GEM graphical windows, drop-down menus, icon manipulation, and desktop programming concepts.", "https://archive.org/search?query=Concise+Introduction+to+GEM+Penfold"),
    ("#05", "foundations", "Foundations", "blue", "Introduction to GEM Programming", "Digital Research (Feb 1985 & Jun 1986)", "Official onboarding volume introducing GEM's event-driven architecture, virtual workstations, and portable C bindings.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#06", "foundations", "Foundations", "blue", "Hitchhiker's Guide to GEM & TOS.HYP", "Community & FreeMiNT Hypertext Reference", "Exhaustive cross-referenced API hypertext indexing AES, VDI, GEMDOS, BIOS, and XBIOS structures and call bindings.", "https://www.seasip.info/Gem/"),
    ("#07", "dri", "Digital Research", "ok", "GEM Programmer's Guide, Vol. 1: VDI", "Digital Research (Apr 1985)", "First-edition Virtual Device Interface specification defining normalized device coordinates, graphic primitives, and raster ops.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#08", "dri", "Digital Research", "ok", "GEM Programmer's Guide, Vol. 2: AES", "Digital Research (Apr 1985)", "First-edition Application Environment Services specification for overlapping windows, OBJECT trees, menus, and event scheduling.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#09", "dri", "Digital Research", "ok", "GEM 2.0 Vol. 1: AES Reference Guide", "Digital Research (Jun 1986)", "Expanded AES 2.0 reference documenting tiled desktop windows, shell calls, form alerts, and portable resource management.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#10", "dri", "Digital Research", "ok", "GEM 2.0 Vol. 2: VDI Reference Guide", "Digital Research (Jun 1986)", "Updated VDI 2.0 drawing primitives, polyline/polymarker attributes, metafiles, and loadable device driver contracts.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#11", "dri", "Digital Research", "ok", "GEM 2.0 Vol. 3: Resource Construction Set", "Digital Research (Jun 1986)", "Official manual for designing binary .RSC dialog trees, menu bars, icons, and bit-images visually.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#12", "dri", "Digital Research", "ok", "GEM Desktop 1.0 User's Guide", "Digital Research (1985)", "Original desktop manual introducing Gary Kildall's February 28, 1985 direct-manipulation desktop environment.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#13", "dri", "Digital Research", "ok", "GEM/3 Desktop Installation & Fontware Guide", "Digital Research (Nov 1987)", "Complete GEM/3 setup manual covering video drivers, Bitstream Fontware outline scaling, and printer installation.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#14", "dri", "Digital Research", "ok", "GEM/3.1 Programmer's Toolkit Supplement", "Digital Research (1989)", "GEM 3.1 developer supplement detailing updated C libraries, VDI extensions, and driver compatibility notes.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#15", "dri", "Digital Research", "ok", "GEM/3.1 Release Notes", "Digital Research (Oct 1989)", "Engineering release notes cataloging GEM 3.1 memory layout, display drivers, and application compatibility updates.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#16", "dri", "Digital Research", "ok", "GEM DOS 1.0 Specification (Rev. 13)", "Digital Research (May 16, 1985)", "Foundational specification for GEMDOS file handles, memory allocation, and portable process execution.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#17", "dri", "Digital Research", "ok", "Using GEM Applications With Windows", "Digital Research (Jun 1989)", "Official interoperability guide for configuring GEM applications and memory managers alongside Microsoft Windows.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#18", "apps", "Apps & PT", "pink", "GEM Presentation Team 2.0 (Heritage + Clean-Room)", "Digital Research (1990) · Nuclide GPL-3.0", "Integrated slide, graph, draw, and wordchart suite; paired directly below with Nuclide's 61-file clean-room C99+Python source.", "https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz"),
    ("#19", "apps", "Apps & PT", "pink", "GEM Draw Plus 2.0 Guide & Release Notes", "Digital Research (Sep 1986)", "Object-oriented vector drawing studio built directly over GEM VDI metafiles and structured shape trees.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#20", "apps", "Apps & PT", "pink", "GEM Graph User's Guide", "Digital Research (Aug 1987)", "Business and technical charting application rendering bar, line, pie, and map charts via VDI primitives.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#21", "apps", "Apps & PT", "pink", "GEM WordChart User's Guide", "Digital Research (Aug 1987)", "Typographic slide and overhead-chart composer uniting structured bullet layouts with outline font scaling.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#22", "apps", "Apps & PT", "pink", "GEM Desktop Publisher Rel. 2 & Font Merge", "Digital Research (Feb & Aug 1988)", "Multi-column page layout, typography frame linking, and Bitstream Font Merge utility manuals.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#23", "apps", "Apps & PT", "pink", "Artline 2.0 User Reference & Utilities", "Digital Research (Aug & Nov 1990)", "Bezier outline illustration, bitmap tracing, and vector graphics utility reference manuals.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#24", "apps", "Apps & PT", "pink", "Artline 2.0 Startup Tutorial & Supplements", "Digital Research (Nov 1990 & Jan 1991)", "Hands-on Bezier workflow tutorials and January 1991 Digital Research engineering release supplements.", "https://bitsavers.org/pdf/digitalResearch/gem/"),
    ("#25", "gsx", "GSX 1982-84", "blue", "GSX-80 Graphics Extension Programmer's Guide", "Digital Research (Nov 1982)", "The 1982 CP/M graphics extension introducing device-independent GIOS drivers and 0..32767 NDC space.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#26", "gsx", "GSX 1982-84", "blue", "GSX-86 Graphics Extension User's Guide", "Digital Research (Jul 1983)", "16-bit x86 workstation graphics architecture for IBM PC hardware under CP/M-86 and DOS.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#27", "gsx", "GSX 1982-84", "blue", "GSX Graphics Extension Programmer's Guide", "Digital Research (Sep 1983 · 5000-2024)", "Unified GKS-aligned vector graphics specification that directly birthed GEM's Virtual Device Interface.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#28", "gsx", "GSX 1982-84", "blue", "The GSX Handbook", "Digital Research (1984)", "Comprehensive workstation driver, coordinate transform, and plotter/display reference for GSX developers.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#29", "gsx", "GSX 1982-84", "blue", "DR Draw User's Guide & Supplement", "Digital Research (Dec 1983 & Mar 1984)", "First-generation Digital Research vector drafting studio running directly over GSX drivers.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#30", "gsx", "GSX 1982-84", "blue", "DR Graph User's Guide & PC Supplement", "Digital Research (Jun & Jul 1983)", "Early Digital Research analytical plotting engine introducing portable GSX business and scientific charts.", "https://bitsavers.org/pdf/digitalResearch/gsx/"),
    ("#31", "gdos", "GDOS & NVDI", "ok", "A Programmer's Guide to FSMGDOS", "Atari Corp. (1991)", "Scalable outline font engine, Bezier path rasterization, and off-screen VDI bitmap rendering.", "https://archive.org/search?query=Programmers+Guide+to+FSMGDOS"),
    ("#32", "gdos", "GDOS & NVDI", "ok", "A User's Guide to FSMGDOS", "Atari Corp. (1991)", "End-user setup manual for outline fonts, high-resolution printers, and GDOS device tables.", "https://archive.org/search?query=Users+Guide+to+FSMGDOS"),
    ("#33", "gdos", "GDOS & NVDI", "ok", "NVDI 2.10 Reference Manual", "Behne & Behne (1992)", "Clean-room accelerated VDI replacement speeding up screen blits, font rendering, and curve output.", "https://archive.org/search?query=NVDI+Atari+manual"),
    ("#34", "gdos", "GDOS & NVDI", "ok", "NVDI 3.00 Technical & User Manuals", "Behne & Behne (1994-1995)", "Speedo and TrueType outline scaling, extended VDI opcodes, and print pipeline architecture.", "https://archive.org/search?query=NVDI+3+manual"),
    ("#35", "gdos", "GDOS & NVDI", "ok", "NVDI 5.00 Manual", "Behne & Behne (1998)", "Mature VDI 3.x color management, driver bindings, and vector rendering specifications.", "https://archive.org/search?query=NVDI+5+manual"),
    ("#36", "atari", "Atari & MultiTOS", "pink", "Atari ST(E)-TT Toolkit: GEM Vols. 1 & 2 (3rd Ed.)", "Atari Corp. (Jan 1989)", "Official third-edition Atari VDI and AES programmer references for ST, STE, and TT workstations.", "https://archive.org/search?query=Atari+ST+Toolkit+GEM+Programmers+Guide"),
    ("#37", "atari", "Atari & MultiTOS", "pink", "Atari GEMDOS Reference Manual & Specs v8", "Atari Corp. (1985-1990)", "Complete kernel call tables, executable relocation headers, and filesystem semantics for GEMDOS.", "https://archive.org/search?query=Atari+GEMDOS+Reference+Manual"),
    ("#38", "atari", "Atari & MultiTOS", "pink", "AES 4.0 for MultiTOS", "Atari Corp. (1993)", "Preemptive multitasking AES 4.0 extensions, 3D widget flags, iconification, and drag-and-drop IPC.", "https://archive.org/search?query=AES+4.0+MultiTOS"),
    ("#39", "atari", "Atari & MultiTOS", "pink", "The Atari Compendium", "Scott Sanders · SDS (1993)", "Exhaustive cross-layer developer manual uniting GEM VDI, AES, GEMDOS, BIOS, XBIOS, and hardware specs.", "https://archive.org/search?query=The+Atari+Compendium+Scott+Sanders"),
    ("#40", "atari", "Atari & MultiTOS", "pink", "COMPUTE!'s ST Technical Ref. (Vols. 1-3) & C", "COMPUTE! Books (1986-1988)", "Four-volume guide spanning GEM VDI, GEM AES, TOS internals, and practical C application engineering.", "https://archive.org/search?query=COMPUTE+Atari+ST+Technical+Reference+GEM"),
    ("#41", "atari", "Atari & MultiTOS", "pink", "Atari ST GEM Programmer's Ref. & Internals", "Abacus Software (1986-1987)", "Hands-on C and 68000 machine-code volumes documenting GEM traps, line-A graphics, and ROM routines.", "https://archive.org/search?query=Abacus+Atari+ST+GEM+Programmers+Reference"),
    ("#42", "atari", "Atari & MultiTOS", "pink", "Modern Atari System Software & European Classics", "Multi-Author (1987-1993 · EN / DE / FR)", "International GEM references including Profibuch ST-STE-TT, Vom Anfaenger zum GEM-Profi, and Le Livre du GEM.", "https://archive.org/search?query=Modern+Atari+System+Software+Programmers+Guide"),
)

ORIGINAL_GEM_GPL_ARCHIVES: tuple[tuple[str, str, str], ...] = (
    ("freegem-20130515", "1,008 KB", "Complete FreeGEM GPL-2.0 distribution (Caldera 1999 lineage + FreeGEM updates & COPYING)"),
    ("ppddesk3.2.4 / 3.2.3 / 1", "889 KB", "FreeGEM Desktop source & binaries across four verified GPL-2.0 releases"),
    ("aes30s / aes30as / aes301xm", "741 KB", "Original GEM/3 & GEM/XM Application Environment Services C/ASM source under Caldera GPL"),
    ("aes30 / aes30a", "243 KB", "Compiled GPL-2.0 AES 3.0 builds with LICENSE.TXT & README.DOC"),
    ("sdsdl-1.0.1.tar.gz", "384 KB", "SDL-backed VDI screen driver source under GNU GPL"),
    ("rcs3ds / rcs3d", "223 KB", "3D Resource Construction Set (.RSC visual dialog editor) source & binaries under GPL"),
    ("emma_s / emma", "263 KB", "FreeGEM EMMA memory & desktop utilities (source + binaries, GPL)"),
    ("gd301xm", "179 KB", "GEM/XM GDOS graphics device operating system source under Caldera GPL"),
    ("sysfonts / sysfont", "170 KB", "GPL system bitmap font editors and source code"),
    ("edicon2s / edicon2", "121 KB", "GEM icon editor v2 source & executable under GNU GPL"),
    ("fgset30 / settings", "165 KB", "FreeGEM settings panels and control utilities under GNU GPL"),
    ("2048s / 2048 / uitest / vtest", "147 KB", "Reference GEM AES/VDI sample applications, UI test suite, and VDI test harness (GPL)"),
    ("palettes / palette / vmcol_s / vmcolour", "106 KB", "GEM palette & ViewMAX color configurators with full GPL source"),
    ("install / resdir / gemftool / mon_gem / vgapatch", "110 KB", "Installer, resource directory, font tool, monitor utility, and VGA driver patch (GPL)"),
)


def _render_heritage_tab(up: str, h_tag: str, *, allow_github_anchors: bool = True) -> str:
    pt_gh_link = (
        f'<a class="text-link" href="{GH_ORG}/LLM-Research-Dashboard" target="_blank" rel="noopener noreferrer">Browse PT on GitHub -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 Checksums -&gt;</a>'
    )
    balma_code_link = (
        f'<a class="text-link" href="{GH_ORG}/LLM-Research-Dashboard" target="_blank" rel="noopener noreferrer">Clean-Room C99 VDI/AES -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/llm_research_dashboard-source.tar.gz">Download C99 VDI/AES -&gt;</a>'
    )
    modern_repo_link = (
        f'<a class="text-link" href="{GH_ORG}" target="_blank" rel="noopener noreferrer">All 68 Public Repos -&gt;</a>'
        if allow_github_anchors
        else f'<a class="text-link" href="{DL_BASE}/">All Downloads Index -&gt;</a>'
    )

    book_cards: list[str] = []
    for call_num, cat, shelf_lbl, bcls, title, author_yr, summary, url in GEM_LIBRARY_BOOKS:
        hay = _esc(f"{call_num} {shelf_lbl} {title} {author_yr} {summary}")
        is_direct = url.startswith(DL_BASE)
        link_lbl = "Download Source (.tar.gz) -&gt;" if is_direct else "Public Archive Lookup -&gt;"
        ext_attrs = "" if is_direct else ' target="_blank" rel="noopener noreferrer"'
        book_cards.append(
            f'<article class="lib-card" data-lib-book="true" data-lib-shelf-cat="{_esc(cat)}" data-lib-hay="{hay}">'
            f'<div><div class="lib-card-top"><span class="lib-callnum">{_esc(call_num)}</span>'
            f'<span class="pill-badge {_esc(bcls)}">{_esc(shelf_lbl)}</span></div>'
            f'<h3 class="lib-title mt-12">{_esc(title)}</h3>'
            f'<div class="lib-meta">{_esc(author_yr)}</div>'
            f'<p class="lib-desc mt-12">{_esc(summary)}</p></div>'
            f'<div><a class="text-link" href="{_esc(url)}"{ext_attrs}>{link_lbl}</a></div>'
            "</article>"
        )

    gpl_rows: list[str] = []
    for pkg_name, pkg_sz, pkg_desc in ORIGINAL_GEM_GPL_ARCHIVES:
        gpl_rows.append(
            f"<tr><td class=\"mono-cell\">{_esc(pkg_name)}</td>"
            f"<td class=\"table-num\">{_esc(pkg_sz)}</td>"
            f"<td>{_esc(pkg_desc)}</td></tr>"
        )

    return f"""    <!-- TAB 6: ORIGINAL GEM · GARY KILDALL TRIBUTE & REFERENCE LIBRARY (5 Bands) -->
    <div id="panel-heritage" class="tab-panel" data-panel="heritage" role="tabpanel" aria-labelledby="tab-heritage" hidden>
      <!-- Band 1: Tribute Hero for Gary Arlen Kildall & Dorothy Gene McEwen Kildall -->
      <section class="sub-hero sub-hero-heritage">
        <div class="sub-hero-art" aria-hidden="true">
          <img class="sub-hero-bg-img" src="{up}assets/art/hero-heritage-glass.webp" alt="" {_wh("hero-heritage-glass.webp")}>
        </div>
        <div class="rail">
          <div class="sub-hero-grid">
            <div>
              <div class="hero-triad-rule" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="eyebrow eyebrow-blue">In Tribute &middot; February 28, 1985 &middot; Original GEM Lineage</span>
              <{h_tag} class="sub-hero-title">Honoring Gary Kildall and the Original GEM</{h_tag}>
              <p class="sub-hero-lead">Built in respect for Gary Arlen Kildall and Dorothy Gene McEwen Kildall, co-founders of Digital Research, whose Graphics Environment Manager defined portable, programmer-composed graphical systems.</p>
              <div class="flex-row mt-24">
                <a class="btn btn-primary" href="https://www.nuclide-research.com/rome-os/">Launch Rome OS + PT 2.0 (Live)</a>
                <a class="btn btn-secondary" href="{DL_BASE}/original-gem-gpl-source.tar.gz">Original GEM GPL (4.5 MB)</a>
                <a class="btn btn-secondary" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">PT Source (926 KB)</a>
              </div>
            </div>

            <div class="sub-hero-kpis">
              <div class="kpi-tile blue">
                <div class="kpi-num">1985</div>
                <div class="kpi-lbl">Feb 28 &middot; GEM 1.0 Debut</div>
              </div>
              <div class="kpi-tile ok">
                <div class="kpi-num">GPL-2.0</div>
                <div class="kpi-lbl">Caldera Apr 1999 Release</div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-num">35</div>
                <div class="kpi-lbl">Verified FreeGEM Archives</div>
              </div>
              <div class="kpi-tile pink">
                <div class="kpi-num">42</div>
                <div class="kpi-lbl">Cataloged GEM Volumes</div>
              </div>
            </div>
          </div>

          <div class="kildall-plaque" aria-label="Dedication to Gary Arlen Kildall and Dorothy Gene McEwen Kildall">
            <div class="kildall-person">
              <span class="kildall-dates">GARY ARLEN KILDALL &middot; 1942-1994 &middot; DEVELOPER OF GEM, CP/M, PL/M &amp; DR-DOS</span>
              <div class="kildall-name">Graphics Environment Manager (Introduced February 28, 1985)</div>
              <p class="kildall-bio">Ahead of its time: GEM separated portable VDI graphics from AES windowing and resource trees so developers could build custom windows directly from clean primitives instead of locking users into one rigid vendor shell.</p>
            </div>
            <div class="kildall-person">
              <span class="kildall-dates pink">DOROTHY GENE MCEWEN KILDALL &middot; 1943-2005 &middot; CO-FOUNDER OF DIGITAL RESEARCH</span>
              <div class="kildall-name">Co-Founder &amp; Microcomputer Industry Pioneer</div>
              <p class="kildall-bio">Co-founder of Digital Research, the company that brought the first microcomputer programming language, the first compiler, and the first mainstream personal computer operating system into the world.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 2: Book #1 Featured Shelf: Philip Balma & William Fitler -->
      <section class="section-band" id="gem-book-spotlight" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-blue">GEM Reference Library &middot; Book #01 &middot; Start Here</span>
            <h2 class="section-title">Programmer's Guide to GEM: Philip Balma &amp; William Fitler</h2>
            <p class="section-desc">First on the shelf: the 1986 Sybex classic whose VDI, AES, and OBJECT-tree explanations remain the clearest blueprint ever written for GEM software engineering.</p>
          </div>

          <div class="book-featured-grid">
            <article class="card book-spotlight-card accent-blue">
              <div>
                <span class="pill-badge blue">Book #01 &middot; Sybex (1986) &middot; ISBN 0-89588-297-3</span>
                <h3 class="card-title mt-12">Programmer's Guide to GEM</h3>
                <div class="book-author-line">Philip Balma &amp; William Fitler</div>
                <p class="card-body mt-12">Walks step by step through Virtual Device Interface workstations, Application Environment Services windows, dialog resource trees, and clean event-loop architecture in C.</p>
              </div>
              <div class="flex-row">
                <a class="btn btn-primary btn-sm" href="https://openlibrary.org/search?q=Programmers+Guide+to+GEM+Balma+Fitler" target="_blank" rel="noopener noreferrer">Open Library / Borrow -&gt;</a>
                <a class="text-link" href="https://archive.org/search?query=Programmers+Guide+to+GEM+Balma+Fitler" target="_blank" rel="noopener noreferrer">Internet Archive -&gt;</a>
                {balma_code_link}
              </div>
            </article>

            <div class="book-runner-stack">
              <div class="book-runner-card">
                <div class="book-runner-head">
                  <span class="book-runner-title">#02 &middot; The GEM Operating System Handbook</span>
                  <span class="pill-badge">TAB &middot; 1987</span>
                </div>
                <div class="lib-meta">Dave Prochnow</div>
                <p class="lib-desc">Hands-on desktop and systems guide bridging GEM user workflows with AES/VDI call patterns.</p>
              </div>
              <div class="book-runner-card">
                <div class="book-runner-head">
                  <span class="book-runner-title">#03 &middot; GEM Programmer's Guide Vols. 1 &amp; 2 (VDI &amp; AES)</span>
                  <span class="pill-badge ok">DRI &middot; 1985-89</span>
                </div>
                <div class="lib-meta">Digital Research Official Reference</div>
                <p class="lib-desc">Primary specification for normalized device coordinates, raster blits, OBJECT trees, and event queues.</p>
              </div>
              <div class="book-runner-card">
                <div class="book-runner-head">
                  <span class="book-runner-title">#04 &middot; Professional GEM</span>
                  <span class="pill-badge pink">ANTIC &middot; 1985-86</span>
                </div>
                <div class="lib-meta">Tim Oren</div>
                <p class="lib-desc">Beloved 17-part deep dive into clean redraw loops, rectangle clipping, forms, and raster tricks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Band 3: Complete Searchable GEM Reference Library (42 Volumes, 6 Shelves) -->
      <section class="section-band" id="gem-library-catalog" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-pink">Curated Reading Room &middot; 42 Volumes &middot; 6 Shelves</span>
            <h2 class="section-title">The Complete GEM &amp; GSX Reference Library</h2>
            <p class="section-desc">Cataloged from our research drive across Digital Research manuals, GEM applications, GSX precursors, GDOS/NVDI typography, and Atari ST references, linked to public archives.</p>
          </div>

          <div class="lib-controls">
            <div class="filter-bar" role="group" aria-label="Filter GEM book library by shelf">
              <button type="button" class="filter-chip" data-lib-shelf="all" aria-pressed="true">All Shelves (42)</button>
              <button type="button" class="filter-chip" data-lib-shelf="foundations" aria-pressed="false">Foundations (6)</button>
              <button type="button" class="filter-chip" data-lib-shelf="dri" aria-pressed="false">Digital Research (11)</button>
              <button type="button" class="filter-chip" data-lib-shelf="apps" aria-pressed="false">Apps &amp; PT (7)</button>
              <button type="button" class="filter-chip" data-lib-shelf="gsx" aria-pressed="false">GSX 1982-84 (6)</button>
              <button type="button" class="filter-chip" data-lib-shelf="gdos" aria-pressed="false">GDOS &amp; NVDI (5)</button>
              <button type="button" class="filter-chip" data-lib-shelf="atari" aria-pressed="false">Atari &amp; MultiTOS (7)</button>
            </div>
            <div class="lib-search-wrap">
              <label class="sr-only" for="library-search">Search all 42 GEM library volumes</label>
              <input id="library-search" class="search-input" type="search" placeholder="Search 42 volumes (e.g. Balma, Fitler, VDI, Presentation Team, GSX)...">
              <span class="pill-badge blue" id="library-count">42 of 42 volumes</span>
            </div>
          </div>

          <div class="lib-grid">
            {"".join(book_cards)}
          </div>

          <p class="lib-note"><strong>Library Preservation Note:</strong> Published third-party books remain the copyright of their respective authors and publishers. Nuclide Research provides this clean-room bibliographic catalog with direct links to Open Library, Internet Archive, Bitsavers, and FreeMiNT public documentation rather than hosting copyrighted publisher PDF scans.</p>
        </div>
      </section>

      <!-- Band 4: Presentation Team (1990 Heritage + Modern Clean-Room GPL-3.0 Source) -->
      <section class="section-band" id="gem-heritage-pt" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-blue">Presentation Team &middot; Vector Slides, Charts &amp; WordCharts</span>
            <h2 class="section-title">Presentation Team: clean-room C99+Python source and .PTP compiler</h2>
            <p class="section-desc">Inspired by Digital Research's 1990 Presentation Team suite, our complete clean-room GPL-3.0 codebase ships with freestanding C99 AES+VDI 3.1, Python PT v2.0, and 617 formulas.</p>
          </div>

          <div class="golden-split">
            <div class="card">
              <span class="pill-badge blue">70 Members &middot; 926 KB &middot; GNU GPL v3.0</span>
              <h3 class="card-title">Complete Clean-Room Presentation Team Source</h3>
              <p class="card-body">Includes 22 freestanding C99 AES+VDI 3.1 files, 28 Python PT v2.0 &amp; .PTP compiler modules, 11 original Zoe PT v1 files, declarative decks, and 617 formulas.</p>
              <ul class="check-list">
                <li><span class="check-dot"></span><span><strong>Zero-libc C99 VDI 3.1 + AES:</strong> Disjoint ORECT clipping, 10 GDPs, Bezier splines, and .GEM metafile replay.</span></li>
                <li><span class="check-dot pink"></span><span><strong>Clean-Room Bridge Included:</strong> Authored build_gemidle.py and DOSBox config (commercial 1990 DOS binaries excluded).</span></li>
                <li><span class="check-dot ok"></span><span><strong>SHA-384 Verified:</strong> Direct download ready for offline extraction and inspection.</span></li>
              </ul>
              <div class="flex-row mt-18">
                <a class="btn btn-primary btn-sm" href="https://www.nuclide-research.com/rome-os/">Open Presentation Team in Rome OS</a>
                <a class="btn btn-secondary btn-sm" href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Download PT Source (926 KB)</a>
                {pt_gh_link}
              </div>
            </div>

            <figure class="gem-artifact-frame gem-figure">
              <div class="gem-artifact-bar">
                <span class="chrome-dots"><span class="chrome-dot blue"></span><span class="chrome-dot black"></span><span class="chrome-dot pink"></span></span>
                <span>PRESENTATION TEAM V2.0 &middot; Clean-Room VDI 3.1 + AES Slide Studio</span>
              </div>
              <img class="gem-artifact-img" src="{up}assets/screenshots/gem-presentation-suite.webp" alt="Clean-room Presentation Team v2.0 slide studio rendering dark-mode empirical vector decks" {_wh("gem-presentation-suite.webp")} data-zoomable="true" data-zoom-title="Presentation Team v2.0 · Clean-Room VDI + AES Slide Studio">
              <figcaption class="gem-figcaption"><span>Clean-room Presentation Team v2.0 slide, chart, and wordchart workspace built on C99 VDI 3.1.</span><span>Click to zoom</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- Band 5: Original GEM Open-Source Code Archive (Caldera 1999 GPL-2.0 & FreeGEM) -->
      <section class="section-band" id="gem-heritage-source" data-reveal="true">
        <div class="rail">
          <div class="section-head">
            <span class="eyebrow eyebrow-ok">Caldera April 1999 GPL-2.0 Release &middot; FreeGEM &middot; 35 Verified Archives</span>
            <h2 class="section-title">Download the original GEM open-source code and modern Nuclide GEM</h2>
            <p class="section-desc">In April 1999, Caldera Thin Clients released GEM/3 source under GNU GPL v2. Every archive below was verified to carry an explicit GPL license verbatim.</p>
          </div>

          <div class="grid-3">
            <article class="card accent-blue">
              <span class="pill-badge blue">35 Verified GPL-2.0 Archives</span>
              <h3 class="card-title">Original GEM &amp; FreeGEM GPL Source</h3>
              <p class="card-body">GEM/3 &amp; GEM/XM AES source, GDOS, FreeGEM Desktop, 3D RCS, SDL screen driver, fonts, palettes, and test tools with original COPYING files.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-primary btn-sm" href="{DL_BASE}/original-gem-gpl-source.tar.gz">Download GPL Pack (4.5 MB)</a>
                <a class="text-link" href="https://www.seasip.info/Gem/" target="_blank" rel="noopener noreferrer">Seasip FreeGEM -&gt;</a>
              </div>
            </article>

            <article class="card accent-black">
              <span class="pill-badge ok">Modern Clean-Room &middot; GPL-3.0</span>
              <h3 class="card-title">Modern Nuclide GEM &amp; Core-47 OS</h3>
              <p class="card-body">36 native apps, C99 VDI 3.1 + AES window manager, Balma &amp; Fitler geometry modules, FSMGDOS/NVDI GPU shaders, and 47.8 KB Core-47 kernel.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-secondary btn-sm" href="{DL_BASE}/llm_research_dashboard-source.tar.gz">Modern GEM v2.10.0 (8.9 MB)</a>
                <a class="text-link" href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Core-47 (2.3 MB) -&gt;</a>
              </div>
            </article>

            <article class="card accent-pink">
              <span class="pill-badge pink">Preservation &middot; Checksums</span>
              <h3 class="card-title">Historical Archives &amp; Verification</h3>
              <p class="card-body">Verify every Nuclide download with SHA-384 checksums or browse primary Digital Research manuals preserved on Bitsavers and Seasip.</p>
              <div class="flex-row mt-12">
                <a class="btn btn-pink btn-sm" href="{DL_BASE}/SHA384SUMS.downloads.txt">SHA-384 Manifest</a>
                <a class="text-link" href="https://bitsavers.org/pdf/digitalResearch/gem/" target="_blank" rel="noopener noreferrer">Bitsavers GEM -&gt;</a>
                {modern_repo_link}
              </div>
            </article>
          </div>

          <details class="reg-drawer mt-24">
            <summary><span>Inspect All 35 Verified GPL-2.0 FreeGEM &amp; Original GEM Packages Inside original-gem-gpl-source.tar.gz</span><span class="pill-badge ok">4.5 MB &middot; GPL-2.0</span></summary>
            <div class="reg-drawer-body">
              <div class="table-wrap mt-12">
                <table class="data-table">
                  <thead><tr><th>Package Group</th><th>Size</th><th>Verified GPL-2.0 Contents</th></tr></thead>
                  <tbody>{"".join(gpl_rows)}</tbody>
                </table>
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>"""


def _render_footer(counts: dict[str, str | int], allow_github_anchors: bool = True) -> str:
    n_papers = counts["papers"]
    gh_item = (
        f'            <li><a href="{GH_ORG}" target="_blank" rel="noopener noreferrer">All 68 Public GitHub Repos</a></li>\n'
        if allow_github_anchors
        else f'            <li><a href="{DL_BASE}/nuclide-gem-core47-ai-source.tar.gz">Core-47 OS &amp; RTL (.tar.gz)</a></li>\n'
    )
    return f"""  <!-- ===== Global Footer ===== -->
  <footer class="site-footer">
    <div class="rail">
      <div class="footer-top">
        <div>
          <div class="brand-mark">
            <span>Nuclide Research</span>
            <span class="brand-bars" aria-hidden="true"><span class="bar-blue">|</span><span class="bar-black">|</span><span class="bar-pink">|</span></span>
          </div>
          <p class="card-body mt-12">100% free GNU GPL v3.0: GEM-47 Core-47 AI OS (47.8 KB x86 / 35.7 KB ARM64), GEM Studio, Presentation Team C99+Python source code, and complete Operational Metacognition research data.</p>
          <div class="hero-motto mt-12">
            <span class="motto-blue">Adapt</span><span class="motto-amp">&middot;</span><span class="motto-black">Advance</span><span class="motto-amp">&middot;</span><span class="motto-pink">Surpass</span>
          </div>
        </div>

        <div>
          <div class="footer-col-title">Platform</div>
          <ul class="footer-links">
            <li><button type="button" data-jump-tab="home">Home Overview</button></li>
            <li><button type="button" data-jump-tab="appliances">GEM-47 Appliances</button></li>
            <li><button type="button" data-jump-tab="studio">GEM Studio &amp; Voice</button></li>
            <li><button type="button" data-jump-tab="security">GEM Vet &amp; PTQ Audit</button></li>
            <li><button type="button" data-jump-tab="heritage">Original GEM &amp; Library</button></li>
            <li><a href="https://www.nuclide-research.com/rome-os/">Launch Rome OS (Live WASM)</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Evidence &amp; Models</div>
          <ul class="footer-links">
            <li><button type="button" data-jump-tab="research">Research Proof Hub</button></li>
            <li><a href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">{n_papers} Papers &amp; Audio</a></li>
            <li><a href="https://huggingface.co/Frontal-Lobe" target="_blank" rel="noopener noreferrer">Frontal-Lobe Hugging Face</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-col-title">Source &amp; Data (GPL-3.0)</div>
          <ul class="footer-links">
            <li><a href="{DL_BASE}/original-gem-gpl-source.tar.gz">Original GEM GPL Source</a></li>
            <li><a href="{DL_BASE}/nuclide-presentation-team-source.tar.gz">Presentation Team Source</a></li>
            <li><a href="{DL_BASE}/omr-research-data.tar.gz">OMR Research Data (001-051)</a></li>
{gh_item}            <li><button type="button" data-open-credits="true">Team &amp; All-Hands Credits</button></li>
          </ul>
        </div>
      </div>

      <div class="footer-legal">
        <p><strong>Regulatory &amp; Engineering Alignment Scope:</strong> Engineered for operational alignment with NIST SP 800-82 Rev. 3, IEC 62443, NERC CIP, IEC 81001-5-1, FDA Section 524B cybersecurity principles, HIPAA air-gapped workflows, DHS Section 508, AT&amp;T FirstNet Band 14, CISA GETS/WPS, CISA Cyber Hygiene, ITDRC, and FEMA. References indicate engineering alignment only and do not imply agency endorsement, FDA clearance/approval, or formal ATO/FedRAMP accreditation. Not a medical device (SaMD) and not certified avionics (flight_control_authorized=False); zero PLC or patient-device write authority.</p>
        <p class="invariants-line">Constitutional Invariants: advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False</p>
      </div>
    </div>
  </footer>"""


def _render_modals(counts: dict[str, str | int]) -> str:
    last_ce = counts["last_ce"]
    return f"""  <!-- ===== Click-to-Zoom Native GEM Visual Lightbox ===== -->
  <div id="gem-lightbox" class="lightbox-backdrop" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" aria-hidden="true">
    <div class="lightbox-shell">
      <div class="lightbox-head">
        <span id="lightbox-title" class="lightbox-title">GEM Native Visual</span>
        <button type="button" class="icon-btn" id="lightbox-close" aria-label="Close zoom preview">X</button>
      </div>
      <div class="lightbox-img-wrap">
        <img id="lightbox-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E" alt="Zoomed GEM native visual">
      </div>
    </div>
  </div>

  <!-- ===== Interactive Company All-Hands Credits Modal ===== -->
  <div id="credits-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="credits-title" aria-hidden="true">
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <span class="eyebrow eyebrow-blue">Nuclide Research ||| Rounds 1 &amp; 2 All-Hands Build</span>
          <h2 id="credits-title" class="card-title mt-12">Built Together by 22 Live Company Contributors</h2>
        </div>
        <button type="button" class="icon-btn" id="credits-close" aria-label="Close credits modal">X</button>
      </div>

      <div class="credits-grid">
        <div class="credit-item">
          <div class="credit-name">Lauren (lauren:fast)</div>
          <div class="credit-role">Lead Website &amp; Graphic Design Director</div>
          <p class="credit-note">Framed every GEM PyCairo chart inside Obsidian Dark + Blue/Black/Pink glass panels with monospaced clinical precision.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Jack Smith &amp; Cohort #2 UI Team (gem-eng-ui-1 &amp; ui-2)</div>
          <div class="credit-role">Desktop &amp; Frontend Engineers (New Graduates)</div>
          <p class="credit-note">Architected the 4-suite 24-instrument gallery, 3-way native chart toggle, and keyboard-accessible Lightbox.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Marcus Vance &amp; Elias Vance (gem-eng-sec-1 &amp; sec-2)</div>
          <div class="credit-role">AI Security &amp; Verification Engineers (New Graduates)</div>
          <p class="credit-note">Replaced generic security diagrams with native GEM Vet &amp; PTQ Graph Gallery exports and zero-PII pixel scrubbing.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Maya Linwood, Clara Vermeer &amp; Theo Callahan (oakes-social, oakes-muse &amp; oakes-story)</div>
          <div class="credit-role">Brand, Social &amp; Creative Studio (Oakes Ames Desk)</div>
          <p class="credit-note">Three cross-family Isotope-Fused creative hires who structured empirical proofs alongside honest counterexamples.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Julian Aldridge, Harriet Cross, Nadia Okafor &amp; Beatrice Lindholm (millet desk)</div>
          <div class="credit-role">Research Comms, Journalism, Publishing &amp; Red-Team Audit (Fred B. Millet Desk)</div>
          <p class="credit-note">Anchored Research with the 62-model Federal/Science export, authored Paper #48, and enforced the F1-{last_ce} Honest Failure Ledger.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Lena Cho, Aria Chen, Nora Hale &amp; Miles Bennett</div>
          <div class="credit-role">Product Management &amp; Technical PMM (Cohort #1)</div>
          <p class="credit-note">Prioritized the showcased native GEM apps, interactive ICS/Bio-OT/Band 14 domain switcher, and Security proof pipeline.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Jack Thompson, Priya Nair &amp; Cohort #2 ML Engineers</div>
          <div class="credit-role">Systems, Kernel &amp; ML Engineers (gem-eng-sys &amp; ml)</div>
          <p class="credit-note">Verified x86 Core-47 (47.8 KB, 16.2 KB spare) and ARM64 Pixel 7 (35.7 KB, 4.6 ms) specs, strict CSP, and Loopback Voice AI.</p>
        </div>
        <div class="credit-item">
          <div class="credit-name">Nuclide CMO, GTM Scout &amp; 9-Sister Honeycomb Council</div>
          <div class="credit-role">CMO Copy Audit &amp; Constitutional Governance (Zoe, Mono, Lumen, Tosi, Gemma, Sage)</div>
          <p class="credit-note">Verified 100/100 CMO &amp; Swellmark clean copy, GNU GPL v3.0 direct source &amp; data paths, and all 7 constitutional invariants.</p>
        </div>
      </div>
    </div>
  </div>"""


def _apply_lazy_and_lcp(html_str: str, lcp_filename: str) -> str:
    """Add fetchpriority="high" to the route's first LCP image and loading="lazy" to all other non-data images."""
    lcp_marked = False

    def _sub(match: re.Match[str]) -> str:
        nonlocal lcp_marked
        tag = match.group(0)
        if 'src="data:' in tag or "src='data:" in tag:
            return tag
        if "hero-prism-obsidian.webp" in tag or "story-multimodal-ribbons.webp" in tag:
            if "fetchpriority=" not in tag:
                return tag[:-1] + ' fetchpriority="high">'
            return tag
        if not lcp_marked and lcp_filename in tag:
            lcp_marked = True
            if "fetchpriority=" not in tag:
                return tag[:-1] + ' fetchpriority="high">'
            return tag
        if "loading=" not in tag:
            return tag[:-1] + ' loading="lazy">'
        return tag

    return re.sub(r"<img\b[^>]*>", _sub, html_str)


def render_gem47_body(
    slug: str,
    up: str,
    entries: Sequence[tuple],
    counterexamples: Sequence[tuple],
    models: Sequence[tuple],
) -> tuple[str, str]:
    """Return (initial_tab, body_html) for home, gem, or research route."""
    initial_tab = {"home": "home", "gem": "studio", "research": "research"}.get(slug, "home")
    lcp_by_tab = {
        "home": "hero-prism-obsidian.webp",
        "appliances": "hero-silicon-monolith.webp",
        "studio": "hero-studio-honeycomb.webp",
        "security": "hero-interferometry-wave.webp",
        "research": "hero-crystal-proofs.webp",
    }

    counts: dict[str, str | int] = {
        "papers": PAPER_COUNT,
        "proofs": SYMPY_PROOF_COUNT,
        "models": len(models),
        "entries": len(entries),
        "ces": len(counterexamples),
        "last_entry": entries[-1][0] if entries else "040",
        "last_ce": counterexamples[-1][0] if counterexamples else "F43",
    }

    h_home = "h1" if initial_tab == "home" else "h2"
    h_appl = "h1" if initial_tab == "appliances" else "h2"
    h_studio = "h1" if initial_tab == "studio" else "h2"
    h_sec = "h1" if initial_tab == "security" else "h2"
    h_res = "h1" if initial_tab == "research" else "h2"
    h_her = "h1" if initial_tab == "heritage" else "h2"

    allow_github_anchors = slug != "research"
    parts = [
        _render_header(),
        f'\n  <main id="main" class="page-shell page-{_esc(slug)}" data-nuclide-build="v52-editorial" data-surface="gemma-dark">\n',
        _render_home_tab(up, h_home, counts, allow_github_anchors=allow_github_anchors),
        _render_appliances_tab(up, h_appl),
        _render_studio_tab(up, h_studio, allow_github_anchors=allow_github_anchors),
        _render_security_tab(up, h_sec),
        _render_research_tab(up, h_res, entries, counterexamples, models, counts),
        _render_heritage_tab(up, h_her, allow_github_anchors=allow_github_anchors),
        "\n  </main>\n",
        _render_footer(counts, allow_github_anchors=allow_github_anchors),
        _render_modals(counts),
    ]
    out = "\n".join(parts)
    out = _apply_lazy_and_lcp(out, lcp_by_tab[initial_tab])

    for tab in ("home", "appliances", "studio", "security", "research", "heritage"):
        is_act = tab == initial_tab
        out = re.sub(
            rf'(<div id="panel-{tab}" class="tab-panel)(?: is-active)?(" data-panel="{tab}" role="tabpanel" aria-labelledby="tab-{tab}")(?: hidden)?(>)',
            lambda m, a=is_act: f"{m.group(1)}{' is-active' if a else ''}{m.group(2)}{'' if a else ' hidden'}{m.group(3)}",
            out,
        )
        out = re.sub(
            rf'(<button type="button" class="nav-tab"[^>]*data-tab="{tab}"[^>]*aria-selected=")(?:true|false)(")',
            lambda m, a=is_act: f"{m.group(1)}{'true' if a else 'false'}{m.group(2)}",
            out,
        )

    out = re.sub(r"\s*<!--.*?-->", "", out, flags=re.S)
    return initial_tab, out
