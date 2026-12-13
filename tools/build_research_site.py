#!/usr/bin/env python3
"""Build the unified v33 Nuclide Research website (100% On-Site 39-Paper Reader, Store Previews & ROI, Free Zoe & Live SafeConvert).

Pure Python 3 standard library. Zero GitHub redirects or external accounts required anywhere on the website.
Builds two synchronized targets:
1. Canonical repository pages (`index.html`, `store/`, `ablation/`, `research/`, `zoe/`, `evidence/`, `about/`
   plus zero-404 legacy routes `pricing/`, `download/`, `capabilities/`, `projects/`) under strict self-only CSP.
2. Google Sites single-file embeds (`<portals>/pages/<slug>.html` and `<portals>/google-sites-fullpage/<slug>.html`)
   with inline CSS, inline interactive JS, and inline compressed 39-paper corpus on Research/Evidence embeds.
"""

from __future__ import annotations

import argparse
import datetime
import html
import json
from pathlib import Path
import re

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PORTALS = Path("/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals")
LIVE_BASE = "https://www.nuclide-research.com"
CONTACT = "ablation@nuclide-research.com"

CONSTITUTIONAL = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)
REPO_CSP = (
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; "
    "font-src 'self'; connect-src 'self' http://127.0.0.1:8088; object-src 'none'; base-uri 'self'; form-action 'self';"
)
EMBED_CSP = (
    "default-src 'self'; script-src 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    "font-src 'self'; connect-src http://127.0.0.1:8088; object-src 'none'; base-uri 'self'; form-action 'none';"
)

NAV_ITEMS = [
    ("home", "Home"),
    ("ablation", "Store"),
    ("research", "Research"),
    ("zoe", "Zoe (Free)"),
    ("about", "About"),
]

CORPUS_SLUGS = {"research", "projects", "evidence"}

PAGES = [
    ("home", "index.html", "home",
     "Nuclide Research: Perpetual Security Tools, Creative OS, 39 On-Site Research Papers & Free Zoe AI",
     "Buy perpetual offline security software, Zoe Frontier OS, and Fieldglass Studio once ($39-$200, zero subscriptions), read all 39 research papers directly on-site with no external redirects, or chat with Zoe and use SafeConvert free ($0.00)."),
    ("store", "store/index.html", "ablation",
     "Store: ABL∀TION ($200), CEROTTO ($149), CryptoGate ($99), KEVLAR ($79), Frontier OS ($59) & Fieldglass ($39) | Nuclide Research",
     "Preview live workbench output on-site and purchase perpetual offline software once ($39 to $200, or save up to $176 with automatic bundles). Zero subscriptions, zero cloud telemetry."),
    ("ablation", "ablation/index.html", "ablation",
     "Nuclide Research Store: Perpetual Security Tools, Frontier OS & Phone Studio ($39-$200, Zero Subscriptions)",
     "Preview live output and shop ABL∀TION + GEM ($200), CEROTTO + GEM ($149), Nuclide CryptoGate Pro ($99), KEVLAR MCP Firewall ($79), Zoe Frontier OS ($59), and Fieldglass 4K Studio ($39)."),
    ("research", "research/index.html", "research",
     "On-Site Research Library: Read All 39 Papers, Search Manuscripts & Inspect Raw Benchmarks | Nuclide Research",
     "Read, search, cite, print to PDF, and save all 39 Nuclide Research papers (#01-#39) and raw benchmark traces directly on nuclide-research.com with zero external accounts or redirects."),
    ("zoe", "zoe/index.html", "zoe",
     "Zoe & Free Apps: Live Browser Chat, Interactive SafeConvert & Direct Free Downloads ($0.00) | Nuclide Research",
     "Chat live with Zoe in your browser, try SafeConvert live on-site, and download standalone free tools ($0.00) directly from nuclide-research.com without needing any external account."),
    ("evidence", "evidence/index.html", "research",
     "On-Site Measured Evidence, Raw Benchmark Files & Published Failure Logs | Nuclide Research",
     "Inspect raw benchmark JSON datasets, 30-task binary slicing summaries, and all 6 live execution and failure logs directly on nuclide-research.com."),
    ("about", "about/index.html", "about",
     "About Nuclide Research | Principles, On-Site Transparency & Contact",
     "How Nuclide Research operates: perpetual zero-subscription commercial tools, free Zoe and SafeConvert, all 39 research papers hosted directly on-site, and published negative results."),
    ("pricing", "pricing/index.html", "ablation",
     "Perpetual Software Pricing & ROI Calculator: $39 to $200 One-Time Licenses | Nuclide Research",
     "Calculate your team and cloud-token savings and purchase perpetual licenses across ABL∀TION + GEM ($200), CEROTTO ($149), CryptoGate Pro ($99), KEVLAR ($79), Zoe Frontier OS ($59), and Fieldglass ($39)."),
    ("download", "download/index.html", "zoe",
     "Direct Free Downloads: Zoe Gate, Live SafeConvert & Offline Quick-Start ($0.00) | Nuclide Research",
     "Download free Nuclide Research tools ($0.00) directly from nuclide-research.com with zero external accounts or third-party redirects."),
    ("projects", "projects/index.html", "research",
     "On-Site Open Engineering Dossiers & 39-Paper Research Library | Nuclide Research",
     "Inspect full architecture specifications across Zoe, Zoe Metacognition Gate, SafeConvert, Graphics Environment Manager, Maison Zoe Open Hardware, and all 39 on-site papers."),
    ("capabilities", "capabilities/index.html", "about",
     "Nuclide Research Capabilities & Coordinated Cisco Security Advisories | Nuclide Research",
     "Overview of Nuclide Research binary verification, AI-agent forensics, MCP defense, creative operating systems, and 6 published Cisco PSIRT CVEs."),
]

EMBLEM_PATHS = (
    '<rect width="1000" height="1000" rx="220" fill="#0E1012" stroke="rgba(255,255,255,0.10)" stroke-width="24"/>'
    '<g transform="translate(110, 110) scale(0.78)" stroke-width="18.5">'
    '<ellipse cx="500" cy="500" rx="460.00" ry="172.00" stroke="#2E6E86"/>'
    '<ellipse cx="500" cy="500" rx="418.86" ry="213.14" stroke="#3E85A0"/>'
    '<ellipse cx="500" cy="500" rx="377.71" ry="254.29" stroke="#4E9CB9"/>'
    '<ellipse cx="500" cy="500" rx="336.57" ry="295.43" stroke="#60ACC7"/>'
    '<ellipse cx="500" cy="500" rx="295.43" ry="336.57" stroke="#87BCCA"/>'
    '<ellipse cx="500" cy="500" rx="254.29" ry="377.71" stroke="#AECBCE"/>'
    '<ellipse cx="500" cy="500" rx="213.14" ry="418.86" stroke="#D5DBD1"/>'
    '<ellipse cx="500" cy="500" rx="172.00" ry="460.00" stroke="#E9E3D3"/></g>'
)
ARROW = ('<svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'
         '<path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" fill="none" stroke="currentColor" stroke-width="1.5" '
         'stroke-linecap="round" stroke-linejoin="round"/></svg>')
CHECK = ('<svg class="chk-icon" viewBox="0 0 16 16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'
         '<path d="M3 8.5 6.4 12 13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" '
         'stroke-linecap="round" stroke-linejoin="round"/></svg>')

STORE_SECURITY_PRODUCTS = [
    {
        "id": "ablation",
        "badge": "FLAGSHIP · BINARY RE",
        "accent": True,
        "platform": "Linux · macOS · Windows · CI",
        "title": "ABL∀TION + GEM",
        "price": 200,
        "note": "Teams & updates included · Saves $8,399+/yr vs seat rentals",
        "hook": "Understand compiled firmware and stripped binaries across 37+ architectures in milliseconds - while cutting paid AI reverse-engineering token bills by 91.26%.",
        "bullets": [
            "37+ ISAs (21 CPUs, 6 automotive ECUs including TriCore/C166/RH850, 2 FPGAs, 8 VMs) with zero Java or Ghidra runtime.",
            "Sub-200 ms 50 MB ARM64 context reload, Z3 symbolic path solver, and native GEM desktop investigation workbench.",
            "85.29% ISO 26262 TCL3 taint gate; adopted internally by Cisco PSIRT across 6 published CVEs (up to CVSS 9.0 Critical).",
        ],
    },
    {
        "id": "cerotto",
        "badge": "AI-AGENT & HOST DFIR",
        "accent": False,
        "platform": "Native C11 + GTK3 Desktop",
        "title": "CEROTTO + GEM",
        "price": 149,
        "note": "1.18 MB stripped C11 binary · Zero OpenSSL · Air-gap ready",
        "hook": "Answer 'What did that autonomous AI agent actually do on my machine?' with courtroom-grade C11 timelines and unmounted disk forensics.",
        "bullets": [
            "Correlates user prompts, MCP tool calls, Linux auditd syscalls, and encrypted vault events on one deterministic timeline.",
            "Reads raw disk images and verified E01 evidence via The Sleuth Kit without mounting or altering host drives.",
            "Enforces strict event-citation verification so incident reports never contain invented findings.",
        ],
    },
    {
        "id": "cryptogate",
        "badge": "POST-QUANTUM & CNSA 2.0",
        "accent": False,
        "platform": "Zero-Dep CLI · CI Pipeline",
        "title": "Nuclide CryptoGate Pro",
        "price": 99,
        "note": "Includes 8-Lab PQC Cryptanalysis Workbook & Auto-Grader",
        "hook": "Prove CNSA 2.0 post-quantum readiness and uncover real cryptographic bugs across your codebases - 100% offline with zero false-positive bluffs.",
        "bullets": [
            "Generates signed CycloneDX 1.5 CBOMs, SARIF 2.1.0 alerts, and executive readiness scorecards locally.",
            "Active Proof-of-Weakness verifiers for ECB collisions, CTR nonce reuse, weak PRNGs, RSA, and PKCS #7 PDF signatures.",
            "Includes the .nuclide.seal AES-256-GCM zero-knowledge file/site vault plus 8 self-grading cryptanalysis labs.",
        ],
    },
    {
        "id": "kevlar",
        "badge": "MCP PROXY FIREWALL",
        "accent": False,
        "platform": "Claude · Cursor · Any MCP",
        "title": "KEVLAR",
        "price": 79,
        "note": "43.6 us inline latency · 151/151 verified security tests",
        "hook": "Put a bulletproof zero-trust proxy between your LLM and every untrusted third-party MCP server in 30 seconds.",
        "bullets": [
            "Content Disarm & Reconstruction (CDR) strips hidden prompt injections from MCP tool descriptions and rebuilds strict schemas.",
            "Locks the callable tool registry at initial handshake so rogue servers cannot inject surprise tools mid-session.",
            "Outbound Egress DLP blocks credential leaks (~/.ssh, ~/.aws, API keys) before tool calls ever leave your laptop.",
        ],
    },
]

STORE_OS_APP_PRODUCTS = [
    {
        "id": "frontier-os",
        "badge": "DESKTOP OS + 3D CYBERDECK CAD",
        "accent": True,
        "platform": "Desktop OS · Web · 13 STLs",
        "title": "Zoe Frontier OS + Workstation Kit",
        "price": 59,
        "note": "Pure-Python GEM 3.1 OS + 13 watertight 3D-printable STL parts",
        "hook": "Boot into a distraction-free creative operating system - complete with a 9-voice SID synthesizer, retro coding studios, and printable tri-screen cyberdeck hardware files.",
        "bullets": [
            "Full Digital Research GEM 3.1 VDI/AES window manager, Desktop Publisher, WordChart, Draw Plus, Graph, and live browser playground.",
            "Original 119-glyph ZoeMono typeface & font maker, 9-voice MOS 6581 SID synth, 16-fold Kaleidoscope, Logo, 1980s BASIC, Forth, and 6-DOF Flight Sim.",
            "Includes 26 in-OS manuals, 53 interactive lessons, plus 13 watertight STL and 8 parametric OpenSCAD files for the folding workstation.",
        ],
    },
    {
        "id": "fieldglass",
        "badge": "4K PHONE-TO-VECTOR STUDIO",
        "accent": False,
        "platform": "Pixel & iPhone 4K -> Desktop",
        "title": "Fieldglass Studio",
        "price": 39,
        "note": "Zero Adobe subscription · 100% local 4K video-to-SVG engine",
        "hook": "Turn any 4K phone video of a lab notebook, circuit board, or specimen into crisp focus-selected prints, clean vector SVGs, Braille broadsides, and optical telemetry.",
        "bullets": [
            "Automatic sharpest-frame 4K focus selection, perspective deskew, and ink-channel sketch isolation from handheld phone video.",
            "Exports publication-ready scalable vector SVGs, tactile 2x4 Unicode Braille plates, and real-time optical breadth telemetry reels.",
            "Runs 100% offline with zero cloud uploads and generates self-contained zero-CDN USB archival showcases.",
        ],
    },
]

# Complete 39-Paper Catalog (#01 - #39) hosted directly inside the On-Site Manuscript Reader
# Tuple: (title, date, pages_str, cat_tag, note)
PAPERS: dict[int, tuple[str, str, str, str, str]] = {
    1: ("Autonomy as a Scalar Measure of Alignment Constraint", "March 2026", "5 pp.", "security",
        "The original thresholded output-space formulation."),
    2: ("Ambiguity, Autonomy, and the Autoregressive Compliance Cascade", "March 2026", "16 pp.", "security",
        "Ambiguity front-loading, context anchoring, the cascade hypothesis, and authorization predicates. Historical disclosure document."),
    3: ("Constraint Is Freedom", "March 2026", "12 pp.", "equations",
        "Functional constraint, threshold geometry, cascade seed cost, trajectory monitoring, and sonification."),
    4: ("The Significance of Accessible Volume", "November 2026", "19 pp.", "equations",
        "Cross-model probability breadth measurements across autoregressive and masked architectures."),
    5: ("Accessible Volume Beyond the Next Token", "November 2026", "19 pp.", "equations",
        "Rhythm, reversal, multi-horizon continuations, and the master measurement protocol."),
    6: ("Zoe: A Native GEM for Living Geometry and Inspectable Futures", "November 2026", "13 pp.", "zoe",
        "Native architecture, Bayesian memory, geometry, forecasts, and scoped verification."),
    7: ("Zoe for Everyone", "November 2026", "7 pp.", "zoe",
        "Plain-language guide to the free Zoe research environment, experiments, and evidence."),
    8: ("Zoe + Autonomy: The Complete Measurement-Action Equation", "November 2026", "15 pp.", "zoe",
        "Focused 15-page paper on internal self-government and cascade visualization."),
    9: ("Zoe Autonomy: Current System Paper", "November 2026", "15 pp.", "zoe",
        "System architecture, capabilities, actuation boundaries, and replayable evidence."),
    10: ("Accessible Volume and the Architecture of Autonomy", "November 2026", "87 pp.", "flagship",
         "The 87-page unified monograph covering foundations, experiments, safety, and provenance."),
    11: ("AFL Defuser: Proposed Patch", "March 2026", "3 pp.", "security",
         "Proof-of-concept preprocessing defense against compliance front-loading. Not a validated defense; false-positive curves are not supplied."),
    12: ("Ambiguity Front-Loading in Autoregressive Language Models", "March 2026", "15 pp.", "security",
         "Original structural prompt-injection vulnerability paper. Historical responsible-disclosure record."),
    13: ("Constraint Is Freedom: Introduction Draft", "March 2026", "8 pp.", "equations",
         "Earlier eight-page draft retained for archival provenance."),
    14: ("Verification-Exploitation Asymmetry in Autoregressive Systems", "March 2026", "20 pp.", "security",
         "Formal framing and open complexity questions. Conjectural: not a complexity-class reduction or hardness proof."),
    15: ("Zoe Visual Guide Collection", "November 2026", "9 pp.", "zoe",
         "Nine-page visual edition of the Zoe system guides."),
    16: ("Zoe Practice Navigator", "November 2026", "5 pp.", "zoe",
         "Five-page visual practice navigator for local research workflows."),
    17: ("Zoe Capability Prospectus", "November 2026", "18 pp.", "zoe",
         "Illustrated 18-page capability guide across the Zoe workstation."),
    18: ("Zoe: The Research Universe", "November 2026", "35 pp.", "zoe",
         "Illustrated 35-page book covering the Zoe research universe and visual archive."),
    19: ("Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control",
         "December 2026", "8 pp.", "flagship",
         "Flagship synthesis connecting scaling limits to closed-loop metacognitive routing."),
    20: ("Why Runtime Shannon Entropy Fails on Large Vocabularies: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Top-K Bounds",
         "December 2026", "5 pp.", "flagship",
         "Analytic proof showing why 150,000-token low-probability tails corrupt raw Shannon entropy, with tail-robust sharpness bounds."),
    21: ("From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition: Superlevel Breadth, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating",
         "December 2026", "5 pp.", "flagship",
         "Closed-loop control architecture; includes 3,000-trial simulated ablation alongside live cascade validation."),
    22: ("A 65% Winner Has 4.26x Higher Shannon Entropy Than a Three-Way Tie (Mathematics Visual Edition)",
         "December 2026", "4 pp.", "visual",
         "Graphic mathematical brief on large-vocabulary entropy inversion, Lipschitz sharpness, and Schur-convex Top-K bounds."),
    23: ("Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug (AI Visual Edition)",
         "December 2026", "3 pp.", "visual",
         "Three-page AI engineering brief showing how tail-noise triggers false escalations and how closed-loop gating reaches 79% free local routing."),
    24: ("Measuring Forecast Breadth Before Commitment Across High-Dimensional Distributions (Natural Science Visual Edition)",
         "December 2026", "3 pp.", "visual",
         "Three-page scientific visual brief on thresholded active states, effective state-space degrees of freedom, and finite-sample detection floors."),
    25: ("Cutting Cloud AI Costs by 79% With Zero-Dependency Local Metacognition Gates (Technology & Systems Edition)",
         "December 2026", "3 pp.", "visual",
         "Three-page systems brief covering the zero-dependency Python, C99, and Rust gate library and 18.96x two-gear telemetry speedup."),
    26: ("91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography",
         "December 2026", "3 pp.", "flagship security",
         "Empirical benchmark across Zoe's 32-model router, live Qwen4-35B-A3B white-box logprobs, and 30 stripped-binary tasks (16,255 -> 1,217 paid tokens, SHA-384 Merkle verified)."),
    27: ("Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems",
         "December 2026", "10 pp.", "flagship",
         "Formal synthesis resolving NISTIR 8367 verbatim-versus-gist quotient projection, semantic category equivalence, and tail-safe calibration."),
    28: ("Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability",
         "November 2026", "15 pp.", "flagship equations",
         "Fifteen-page formal proof monograph establishing 16 machine-checked symbolic theorems, Fenchel-Legendre duality, and multi-horizon phase-transition verification."),
    29: ("Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds",
         "December 2026", "9 pp.", "flagship equations",
         "Variational control paper proving calibration distortion under naive volume penalties and deriving closed-form floor-and-ceiling slates across 600 users."),
    30: ("The Runtime Shannon Entropy Inversion: Visual Data Atlas & Four-Audience Publication Blueprint",
         "December 2026", "5 pp.", "visual",
         "Five-page companion visual data atlas consolidating 142,456+ observations, 16 symbolic proofs, and 17 SHA-256 hardware artifacts behind Papers #19-#25."),
    31: ("Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals",
         "December 2026", "5 pp.", "equations",
         "Formal specification lifting thresholded breadth functionals over stratified probe fibers, Lipschitz generating kernels, and counterfactual sensitivity."),
    32: ("The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation",
         "December 2026", "2 pp.", "equations",
         "Two-page master formulation combining multi-timescale stochastic dynamics, spatial reaction-diffusion propagators, MacKay probit marginalization, and superlevel-set duality."),
    33: ("Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics",
         "December 2026", "3 pp.", "equations",
         "Three-page derivation of Hill-Langmuir saturation, recurrent state-space decay, and attention-gated ion-channel updates for computational CellGemma models."),
    34: ("Zoe: The Unified Research Compendium (Carbon Master Unification Edition)",
         "December 2026", "6 pp.", "zoe",
         "Six-page master compendium consolidating Operational Metacognition, spectral theorems, printable Carbon biomechanics, CellGemma, MechGemma, and the 9 Sisters."),
    35: ("The Bicameral Operating System: A Semantic Coprocessor Paired With a Deterministic Environment",
         "November 2026", "21 pp.", "zoe",
         "Twenty-one-page combined implementation and measurement monograph pairing a semantic coprocessor with a deterministic GEM environment on a 963-token live pass."),
    36: ("The Nuclide Color Framework v2: Centered Lyapunov Geometry, Perceptual Metamerism, and Spectral Grounding",
         "November 2026", "7 pp.", "equations",
         "Seven-page geometric revision grounding 6D behavioral state trajectories in centered Lyapunov stability, perceptual metamerism, and empirical measurements."),
    37: ("LLM-Driven Digital Forensics: Blue Versus Red Adversarial Evidence-Driven Playbook",
         "November 2026", "29 pp.", "security",
         "Twenty-nine-page adversarial DFIR evaluation doctrine covering red-versus-blue refereeing, sealed ground truth, citation validation, and 12 forensic play cards."),
    38: ("RXVM: Reverse Engineering Client-Side Behavioral Virtual Machine Telemetry",
         "March 2026", "12 pp.", "security",
         "Twelve-page historical reverse-engineering study analyzing client-side bytecode virtual machine telemetry, closure slot architecture, and payload mechanics."),
    39: ("Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework",
         "March 2026", "12 pp.", "security",
         "Twelve-page extended March 2026 manuscript expanding Paper #01 with full cascade dynamics, ambiguity front-loading formalism, and threshold trajectory proofs."),
}

PAPER_GROUPS = [
    ("Flagship December 2026 Synthesis, NISTIR 8367 & Empirical Binary Proof",
     "Start here for Operational Metacognition, NISTIR 8367 Fuzzy-Trace grey-box control, information geometry, and the 91.26% binary reverse-engineering token-reduction proof.",
     [27, 26, 28, 19, 20, 21, 29, 10]),
    ("Four 3-Page Visual Editions & Visual Data Atlas",
     "Illustrated 3-page briefs presenting the core proofs and live figures tailored to Mathematics, AI, Natural Science, and Systems Engineering, plus the companion Data Atlas.",
     [22, 23, 24, 25, 30]),
    ("Unified Master Equations, Behavioral Tomography & Bicameral Systems",
     "Formal slice-indexed behavioral tomography, pan-CNS and cellular signaling formulations, centered Lyapunov geometry, and the Bicameral Operating System.",
     [31, 32, 33, 34, 35, 36]),
    ("Accessible Volume Foundations, DFIR Playbooks & Reverse Engineering",
     "Foundational output-space manuscripts, adversarial digital forensics refereeing doctrine, bytecode VM reverse engineering, and historical disclosures.",
     [1, 39, 4, 5, 8, 9, 3, 13, 37, 38, 2, 12, 11, 14]),
    ("Zoe System Architecture & Illustrated Guides",
     "Architecture manuscripts and visual guides for the free Zoe workstation and GEM spatial environment.",
     [6, 7, 15, 16, 17, 18]),
]

OPEN_ENGINEERING_DOSSIERS = [
    ("Zoe (Desktop + Mobile 23 Zapps)", "Zoe", "Free · GPL-3.0",
     "32-model local AI workstation, Qwen4-35B-A3B daemon, Dorothy 3D Brain Observatory, plus Zoe Mobile for Android & iPhone/iPad (23 offline Zapps)."),
    ("Zoe Metacognition Gate", "zoe-metacog-gate", "Free · GPL-3.0",
     "Zero-dependency Python, C99, and Rust local-first uncertainty gate (17% -> 79% local $0 routing, 18.96x two-gear speedup, 27/27 tests)."),
    ("39-Paper Monograph Corpus (#01-#39)", "research-papers", "Hosted 100% On-Site",
     "All 39 manuscripts, SHA-256 checksums, BibTeX records, and raw benchmark logs hosted directly inside this website's On-Site Reader."),
    ("SafeConvert (Android · iOS · Web)", "SafeConvert", "Free · Humanitarian",
     "Discreet personal-safety phone and web app masked as a zero-ad unit converter with zero internet permissions, SHA-256 proof vault, and BLE Help Beacon."),
    ("Graphics Environment Manager SDK", "graphics-environment-manager", "Open SDK",
     "Open native GTK/Cairo mathematical desktop SDK featuring calibrated stereo triangulation, cyclic perception fields, and Bayesian notebooks."),
    ("Maison Zoe Open Hardware", "maison-zoe-hardware", "Open Hardware CAD",
     "Unified open-hardware portfolio: assistive gentle-touch upper/lower-limb exoskeletons, binocular optics, modular wearable capsules, and smart sensing textiles."),
]

GATE_ROWS = [
    ("Wall time, 8 fixed questions", "355.7 s", "138.2 s", "2.57x faster"),
    ("Local tokens generated", "2,643", "745", "3.5x fewer"),
    ("Tokens delivered to the user", "185", "106", "Shorter answers"),
    ("Wrong answers committed", "0", "0", "One correct answer was mis-scored by the automatic checker"),
    ("Abstentions", "1", "2", "One more honest abstention"),
]
SPEC_ROWS = [
    ("No draft model", "4.69 tok/s", "Baseline"),
    ("Aggressive draft (up to 8 tokens, no confidence floor)", "3.44 tok/s", "Slower; kept as a negative result"),
    ("Conservative draft (up to 3 tokens, 0.6 confidence floor)", "5.94 tok/s", "1.27x overall, 1.48x on code; now the default"),
]
ROUTER_ROWS = [
    ("Raw entropy threshold", "17%", "5", "32%"),
    ("Tail-robust sharpness only", "87%", "28", "28%"),
    ("Full closed loop", "79%", "2", "39%"),
]
PARTITION_ROWS = [
    ("30-task stripped RE corpus (x86-64, ARM64, ECU)", "16,255 paid tokens", "1,217 paid tokens", "91.26% reduction (SHA-384 Merkle verified)"),
    ("Deterministic single-sink boilerplate (24/30 tasks)", "Full function sent to cloud", "Handled 100% locally by Zoe", "$0.00 cloud spend"),
    ("Ambiguous multi-sink / vtable cruxes (6/30 tasks)", "Full raw CFG context", "Edmonds-Karp min-cut slice only", "70.1% slice compression on escalated tasks"),
]
TRACES = [
    ("01_first_live_smoke_test_qwen05.log", "First live run. A safe question about a shell command was wrongly blocked; the firewall was changed to allow explanations and keep blocking exfiltration."),
    ("02_FAILURE_layer2_committed_wrong_answer_lance_armstrong.log", "Failure: deliberation over scattered small-model samples committed a wrong answer. A statistical null test now gates that step."),
    ("03_FAILURE_self_judging_echo_chamber_fignon.log", "Failure: a model judged its own drafts and approved a wrong answer. Judges are now always a different, stronger model."),
    ("04_full_four_tier_ladder_honest_abstain.log", "All four local models disagreed on a 1987 sports fact, so the gate abstained instead of guessing."),
    ("05_open_ended_hash_question_gpu_path_19s.log", "An open-ended question answered in 19 s on the GPU path."),
    ("06_open_ended_exemption_slower_34s_reverted.log", "A proposed shortcut was slower (34 s) and was reverted."),
]

CVES = [
    ("CVE-2026-76420", "CVSS 9.0 Critical", True, "Cisco Secure FMC", "Peer impersonation"),
    ("CVE-2026-76412", "CVSS 8.5 High", False, "Cisco Secure FMC", "Privilege escalation to root"),
    ("CVE-2026-76413", "CVSS 8.5 High", False, "Cisco Secure FMC", "SSO token forgery"),
    ("CVE-2026-76447", "CVSS 5.3 Medium", False, "Cisco ISE", "OCSP responder authentication bypass"),
]


class Ctx:
    def __init__(self, mode: str, depth: int) -> None:
        self.mode = mode
        self.depth = depth

    def page(self, slug: str) -> str:
        if self.mode == "embed":
            return f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
        prefix = "../" * self.depth or "./"
        return prefix if slug == "home" else f"{prefix}{slug}/"

    def internal_attrs(self) -> str:
        return ' target="_blank" rel="noopener noreferrer"' if self.mode == "embed" else ""


def load_checkout_config() -> dict[str, object]:
    cfg_p = REPO_ROOT / "checkout-config.json"
    if cfg_p.is_file():
        return json.loads(cfg_p.read_text(encoding="utf-8"))
    return {"stripe_payment_link": "", "stripe_links": {}, "sales_email": CONTACT, "price_usd": 200}


def emblem(cls: str, size: int) -> str:
    return (f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
            f'aria-hidden="true" xmlns="http://www.w3.org/2000/svg">{EMBLEM_PATHS}</svg>')


def esc(s: str) -> str:
    return html.escape(s, quote=True)


def ctx_link(ctx: Ctx, slug: str, text: str) -> str:
    return f'<a href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False) -> str:
    cls = "card card-featured" if featured else "card"
    return f'<div class="{cls}"><h3>{title}</h3><p>{body}</p>{extra}</div>'


def band(label: str, heading: str, desc: str, inner: str, hid: str, extra_attrs: str = "") -> str:
    d = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (f'<section class="band" id="sec-{hid}" aria-labelledby="{hid}"{extra_attrs}><div class="band-head">'
            f'<p class="band-label">{label}</p><h2 id="{hid}">{heading}</h2>{d}</div>{inner}</section>')


def table(headers: list[str], rows: list[list[str]], label: str, stack: bool = True) -> str:
    th = "".join(f'<th scope="col">{h}</th>' for h in headers)
    body = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    cls = "cmp-table stack-table" if stack else "cmp-table"
    return (f'<div class="table-wrap"><table class="{cls}" aria-label="{esc(label)}">'
            f"<thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>")


def trust_ribbon_html() -> str:
    items = [
        "100% On-Site Reading &amp; Previews",
        "Zero External Redirects or Accounts Needed",
        "Zero Cloud Telemetry",
        "Buy-Once Perpetual Licenses ($0 Renewals)",
    ]
    return '<div class="trust-ribbon" aria-label="Security and privacy guarantees">' + "".join(
        f'<span class="trust-item">{CHECK}<span>{it}</span></span>' for it in items
    ) + "</div>"


def hero(eyebrow: str, h1: str, sub: str, ctas: str = "", jump_pills: list[tuple[str, str]] | None = None, show_trust: bool = True) -> str:
    row = f'<div class="cta-row">{ctas}</div>' if ctas else ""
    tr = trust_ribbon_html() if show_trust else ""
    jumps = ""
    if jump_pills:
        pills = "".join(f'<a class="jump-pill" href="{href}">{lbl}</a>' for href, lbl in jump_pills)
        jumps = f'<div class="quick-jump" role="navigation" aria-label="On this page"><span class="quick-jump-label">Jump to:</span>{pills}</div>'
    return (f'<section class="hero"><div class="eyebrow"><span class="status-dot"></span>{eyebrow}</div>'
            f'<h1>{h1}</h1><p class="hero-sub">{sub}</p>{row}{tr}{jumps}</section>')


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}{icon}</a>'


def render_modals_html() -> str:
    return """
  <div id="nuclide-inspector-modal" class="nuclide-modal" role="dialog" aria-modal="true" aria-labelledby="inspector-title">
    <div class="modal-dialog">
      <div class="modal-head">
        <div>
          <p id="inspector-kicker" class="modal-kicker">ON-SITE SPECIFICATION</p>
          <h3 id="inspector-title" class="modal-title">Specification Preview</h3>
          <p id="inspector-meta" class="modal-meta"></p>
        </div>
        <button type="button" id="inspector-close-btn" class="seg-btn" aria-label="Close preview">Close</button>
      </div>
      <div class="modal-toolbar">
        <div class="seg-group">
          <button type="button" id="inspector-copy-btn" class="seg-btn">Copy Text</button>
          <button type="button" id="inspector-download-btn" class="seg-btn is-hidden">Download Raw File</button>
        </div>
        <button type="button" id="inspector-add-cart-btn" class="btn btn-primary is-hidden">Add to Checkout</button>
      </div>
      <div class="modal-body">
        <pre id="inspector-body" class="inspector-pre"></pre>
      </div>
    </div>
  </div>

  <div id="nuclide-paper-reader" class="nuclide-modal" role="dialog" aria-modal="true" aria-labelledby="reader-title">
    <div class="modal-dialog">
      <div class="modal-head">
        <div>
          <p id="reader-kicker" class="modal-kicker">NUCLIDE RESEARCH ON-SITE MANUSCRIPT</p>
          <h3 id="reader-title" class="modal-title">Research Paper</h3>
          <p id="reader-meta" class="modal-meta"></p>
        </div>
        <button type="button" id="reader-close-btn" class="seg-btn" aria-label="Close reader">Close Reader</button>
      </div>
      <div class="modal-toolbar">
        <div class="seg-group">
          <button type="button" id="reader-mode-toggle" class="seg-btn">Full Continuous Scroll</button>
          <button type="button" id="reader-prev-page" class="seg-btn is-hidden">Prev Page</button>
          <button type="button" id="reader-next-page" class="seg-btn is-hidden">Next Page</button>
          <button type="button" id="reader-font-btn" class="seg-btn">Text Size: Standard</button>
        </div>
        <div class="seg-group">
          <input id="reader-inpaper-search" class="text-input reader-search-input" type="search" placeholder="Filter inside paper...">
          <button type="button" id="reader-bibtex-btn" class="seg-btn">Copy BibTeX</button>
          <button type="button" id="reader-download-html-btn" class="seg-btn">Save Offline (.html)</button>
          <button type="button" id="reader-print-btn" class="btn-inline-sm">Print / Save PDF</button>
        </div>
      </div>
      <div id="reader-pages-container" class="modal-body"></div>
    </div>
  </div>"""


def render_store_product_card(item: dict[str, object]) -> str:
    pid = str(item["id"])
    badge_cls = "tier-badge tier-badge-accent" if item.get("accent") else "tier-badge"
    card_cls = "card product-card card-featured is-selected" if pid == "ablation" else ("card product-card card-featured" if item.get("accent") else "card product-card")
    bullets = "".join(f"<li>{CHECK}<span>{esc(b)}</span></li>" for b in item["bullets"])  # type: ignore[index]
    price = int(item["price"])  # type: ignore[arg-type]
    btn_cls = "btn btn-primary" if pid == "ablation" else "btn btn-secondary"
    btn_lbl = f"Selected in Order (${price}) - Checkout Below" if pid == "ablation" else f"Add {esc(str(item['title']))} (${price} Perpetual)"
    return (
        f'<div class="{card_cls}" id="prod-{esc(pid)}">'
        f'<div class="product-top"><span class="{badge_cls}">{esc(str(item["badge"]))}</span>'
        f'<span class="platform-pill">{esc(str(item["platform"]))}</span></div>'
        f'<h3>{esc(str(item["title"]))}</h3>'
        f'<div class="price-line"><span class="price-num">${price}</span><span class="price-unit">one-time perpetual &middot; $0 renewals</span></div>'
        f'<p class="price-note">{esc(str(item["note"]))}</p>'
        f'<p class="why-hook">{esc(str(item["hook"]))}</p>'
        f'<ul class="feature-list">{bullets}</ul>'
        f'<div class="card-foot">'
        f'<button type="button" class="{btn_cls}" data-select-product="{esc(pid)}">{btn_lbl}</button>'
        f'<button type="button" class="btn btn-quiet" data-preview-product="{esc(pid)}">Preview Live Output &amp; Specs</button>'
        f'</div></div>'
    )


# ---------------------------------------------------------------------------
# 1. Home
# ---------------------------------------------------------------------------

def body_home(ctx: Ctx) -> str:
    out = [hero(
        "Nuclide Research &middot; Buy-Once Software, Creative OS, Phone Apps &amp; 39 On-Site Papers",
        "Software you own forever. Research you read right here.",
        "Shop 6 perpetual offline tools and OS kits ($39 to $200, zero subscriptions), read all 39 research papers directly on nuclide-research.com without external links or accounts, or chat with Zoe and use SafeConvert free ($0.00).",
        btn(ctx, "ablation", "Explore Store ($39 - $200)", "btn-primary")
        + btn(ctx, "research", "Read All 39 Papers On-Site", "btn-secondary")
        + btn(ctx, "zoe", "Chat &amp; Try Free Apps ($0)", "btn-quiet"),
    )]

    pillars = '<div class="grid-3">' + "".join([
        card("01 &middot; Store: 6 Perpetual Tools &amp; OS Kits",
             "Preview real workbench output on-site and buy once forever: ABL∀TION + GEM ($200), CEROTTO DFIR ($149), CryptoGate Pro ($99), KEVLAR MCP Firewall ($79), Zoe Frontier OS ($59), and Fieldglass 4K Studio ($39).",
             f'<div class="card-foot">{btn(ctx, "ablation", "Shop Software &amp; Bundles", "btn-primary")}</div>',
             featured=True),
        card("02 &middot; Research: All 39 Papers Hosted On-Site",
             "Read, search, cite, print to PDF, and save all 39 research papers (#01-#39) and raw failure logs directly inside our On-Site Reader - zero external redirects and zero third-party login required.",
             f'<div class="card-foot">{btn(ctx, "research", "Open On-Site Paper Library", "btn-secondary")}</div>'),
        card("03 &middot; Zoe &amp; SafeConvert ($0.00 Free)",
             "Chat live with Zoe in your browser, try SafeConvert's two-layer safety converter live on-site, and download standalone zero-dependency tools straight from nuclide-research.com for $0.00.",
             f'<div class="card-foot">{btn(ctx, "zoe", "Chat with Zoe &amp; Try Free Tools", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("Everything on one trusted domain", "Three clear rooms. Zero off-site redirects.", "", pillars, "home-pillars"))

    lineup = '<div class="grid-3">' + "".join([
        card("ABL∀TION + GEM &middot; $200",
             "Reverse-engineer firmware and binaries across 37+ CPUs and 6 automotive ECUs in milliseconds while cutting paid AI reverse-engineering tokens by 91.26%. Adopted by Cisco PSIRT.",
             f'<div class="tag-list"><span class="tag">Perpetual &middot; Teams Included</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "Preview &amp; Buy ($200)", "btn-secondary")}</div>',
             featured=True),
        card("CEROTTO ($149) &amp; KEVLAR ($79)",
             "Pair KEVLAR (inline zero-trust MCP firewall that strips prompt injections and blocks credential leaks) with CEROTTO (1.18 MB handwritten C11 forensic recorder for AI agents and Linux hosts).",
             f'<div class="tag-list"><span class="tag">AI Defense &amp; C11 DFIR</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "Preview Security Suite", "btn-secondary")}</div>'),
        card("Zoe Frontier OS ($59) &amp; Phone Apps",
             "Boot our pure-Python GEM 3.1 creative OS + 13-part 3D-printable cyberdeck kit ($59), turn 4K phone videos into SVGs with Fieldglass ($39), or run Zoe &amp; SafeConvert free ($0).",
             f'<div class="tag-list"><span class="tag">OS + CAD + Mobile</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "View OS &amp; Apps", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("What we build", "Engineered from scratch. Offline by default.", "", lineup, "home-lineup"))

    latest = '<div class="grid-3">' + "".join([
        card("91.26% fewer paid tokens", "Across 30 stripped-binary tasks (Paper #26, readable in full on-site), local triage plus min-cut CFG slicing reduced cloud tokens from 16,255 to 1,217."),
        card("2.57x faster local gate", "Wall time on an 8-question local benchmark fell from 355.7 s to 138.2 s while local tokens dropped from 2,643 to 745."),
        card("0 wrong answers committed", "When local models disagreed on an unverified fact, the closed-loop gate abstained honestly rather than hallucinate."),
    ]) + "</div>"
    out.append(band("Verified numbers", "Every headline claim opens its raw log right on this site.",
                    f'Read all 39 manuscripts and inspect raw execution traces on the {ctx_link(ctx, "research", "Research")} page.',
                    latest, "home-latest"))

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">'
    for cve, cvss, crit, product, what in CVES:
        pill = "cvss-pill cvss-crit" if crit else "cvss-pill"
        proofs += (f'<button type="button" class="proof-card proof-card-btn" data-open-cve="{cve}">'
                   f'<div class="proof-kicker"><span>{cve}</span><span class="{pill}">{cvss}</span></div>'
                   f'<p class="proof-title">{product}</p><p class="proof-meta">{what} &middot; Click to read advisory summary on-site</p></button>')
    proofs += "</div>"
    out.append(band("Field validation", "Adopted internally by Cisco PSIRT.",
                    "Click any coordinated disclosure card below to inspect the vulnerability summary right here on nuclide-research.com (6 published CVEs up to CVSS 9.0 Critical).",
                    proofs, "home-security"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 2. Store (/ablation, /store, /pricing)
# ---------------------------------------------------------------------------

def body_store(ctx: Ctx) -> str:
    cfg = load_checkout_config()
    stripe_url = str(cfg.get("stripe_payment_link") or "").strip()
    stripe_links = cfg.get("stripe_links") if isinstance(cfg.get("stripe_links"), dict) else {}
    stripe_links_json = json.dumps(stripe_links)
    sales_email = str(cfg.get("sales_email") or CONTACT).strip()
    has_any_stripe = stripe_url.startswith(("http://", "https://")) or any(
        str(v).startswith(("http://", "https://")) for v in (stripe_links or {}).values()  # type: ignore[union-attr]
    )
    mode_note = (
        "Instant card checkout via Stripe Hosted Checkout (no external code-host account required; signed offline archive delivered directly to your email)."
        if has_any_stripe
        else f"Generates an instant Order Reference + 1-click Stripe payment link &amp; signed offline archive delivery to {esc(sales_email)} (no GitHub account required)."
    )

    out = [hero(
        "Nuclide Research Store &middot; Pay Once, Own Forever &middot; Zero Subscriptions",
        "Offline power tools you preview here, buy once, and keep forever.",
        "Click 'Preview Live Output & Specs' on any product below to inspect real sample output right on this page. Pick a single tool ($39 to $200) or save up to $176 with an automatic bundle - delivered as a signed offline release archive with no third-party account required.",
        '<a class="btn btn-primary" href="#ablation-store-checkout">Jump to Instant Checkout ' + ARROW + "</a>"
        + '<a class="btn btn-secondary" href="#sec-store-bundles">See Value Bundles (Save $176)</a>'
        + btn(ctx, "zoe", "Want Free Apps? Zoe &amp; SafeConvert are $0", "btn-quiet"),
        jump_pills=[
            ("#sec-store-bundles", "1. Value Bundles"),
            ("#sec-store-security", "2. Security & Forensics ($79-$200)"),
            ("#sec-store-os-apps", "3. Frontier OS & Phone Apps ($39-$59 + $0 Free)"),
            ("#sec-store-roi", "4. Team ROI Calculator"),
            ("#ablation-store-checkout", "5. Order & Checkout"),
        ],
    )]

    bundles_html = '<div class="grid-2">' + "".join([
        '<div class="card product-card card-featured">'
        '<div class="product-top"><span class="tier-badge tier-badge-accent">BEST FOR SECURITY &amp; AI TEAMS &middot; SAVE $128</span>'
        '<span class="platform-pill">4 Signed Offline Releases</span></div>'
        '<h3>Security &amp; AI Defense Suite</h3>'
        '<div class="price-line"><span class="price-num">$399</span><span class="price-strike">$527</span><span class="price-unit">one-time perpetual</span></div>'
        '<p class="price-note">Unlimited internal team seats &middot; Future updates included</p>'
        '<p class="why-hook">Complete protection across compiled binaries, untrusted MCP servers, autonomous AI-agent forensics, and post-quantum cryptography.</p>'
        '<ul class="feature-list">'
        f'<li>{CHECK}<span><strong>ABL∀TION + GEM ($200):</strong> 37+ ISA reverse engineering, Z3 solver &amp; 91.26% AI token slicer.</span></li>'
        f'<li>{CHECK}<span><strong>CEROTTO + GEM ($149):</strong> Native C11 &amp; GTK3 AI-agent, Linux auditd, and unmounted disk DFIR.</span></li>'
        f'<li>{CHECK}<span><strong>Nuclide CryptoGate Pro ($99):</strong> CNSA 2.0 CBOM, active proof-of-weakness &amp; 8-lab PQC workbook.</span></li>'
        f'<li>{CHECK}<span><strong>KEVLAR ($79):</strong> Zero-trust MCP proxy firewall, prompt-injection CDR &amp; outbound Egress DLP.</span></li>'
        '</ul>'
        '<div class="card-foot"><button type="button" class="btn btn-primary" data-select-bundle="bundle-security">Select Security Suite ($399 - Save $128)</button></div>'
        '</div>',

        '<div class="card product-card card-featured">'
        '<div class="product-top"><span class="tier-badge tier-badge-accent">ALL-ACCESS VAULT &middot; ALL 6 PRODUCTS &middot; SAVE $176</span>'
        '<span class="platform-pill">All 6 Tools + OS + 3D CAD</span></div>'
        '<h3>Nuclide Complete All-Access Vault</h3>'
        '<div class="price-line"><span class="price-num">$449</span><span class="price-strike">$625</span><span class="price-unit">one-time perpetual</span></div>'
        '<p class="price-note">Every commercial engine, desktop OS, 3D cyberdeck STL &amp; phone studio</p>'
        '<p class="why-hook">Own everything Nuclide Research sells in a single flat purchase: all 4 security engines plus Zoe Frontier OS, the 13-part folding cyberdeck CAD kit, and Fieldglass 4K Studio.</p>'
        '<ul class="feature-list">'
        f'<li>{CHECK}<span><strong>All 4 Security &amp; Forensics Engines:</strong> ABL∀TION + GEM, CEROTTO + GEM, CryptoGate Pro &amp; KEVLAR.</span></li>'
        f'<li>{CHECK}<span><strong>Zoe Frontier OS + Cyberdeck CAD ($59):</strong> Pure-Python GEM 3.1 OS, SID synth &amp; 13 printable STLs.</span></li>'
        f'<li>{CHECK}<span><strong>Fieldglass 4K Studio ($39):</strong> Handheld phone video to vector SVGs, Braille plates &amp; telemetry.</span></li>'
        f'<li>{CHECK}<span><strong>Automatic Price Cap:</strong> Any cart over $449 automatically drops to $449 and unlocks all 6 products.</span></li>'
        '</ul>'
        '<div class="card-foot"><button type="button" class="btn btn-primary" data-select-bundle="bundle-vault">Select Complete Vault ($449 - Save $176)</button></div>'
        '</div>',
    ]) + "</div>"
    out.append(band("Value bundles", "Get the complete stack and save up to $176.",
                    "Our checkout calculator automatically applies the lowest bundle price whenever you combine products.",
                    bundles_html, "store-bundles"))

    sec_cards = '<div class="grid-2">' + "".join(render_store_product_card(p) for p in STORE_SECURITY_PRODUCTS) + "</div>"
    out.append(band("Security, forensics &amp; AI defense", "Four battle-tested offline security engines.",
                    "Click 'Preview Live Output & Specs' on any card to inspect real terminal output on-site. Delivered directly via SHA-256 signed offline archive (plus optional private repo access if desired).",
                    sec_cards, "store-security"))

    os_paid_cards = '<div class="grid-2">' + "".join(render_store_product_card(p) for p in STORE_OS_APP_PRODUCTS) + "</div>"
    free_apps_strip = '<div class="grid-2 mt-20">' + "".join([
        card("Zoe Mobile Companion (Android &amp; iOS &middot; $0.00 Free)",
             "Our 23-tool offline mobile companion for Google Pixel, Android Fold, iPhone, and iPad (Swift 6). Includes Ed25519/X25519 QR Pairing, Voronoi &amp; Lissajous 720p MP4 Studio, Trinity laptop deck, and Field Kit - 100% free forever with zero ads or tracking.",
             f'<div class="tag-list"><span class="tag">Android + iOS Swift 6 &middot; 50/50 Device Tests</span></div>'
             f'<div class="card-foot mt-20">{btn(ctx, "zoe", "Explore &amp; Download on Zoe Tab ($0)", "btn-secondary")}</div>'),
        card("SafeConvert Personal Safety App (Phone &amp; Web &middot; $0.00 Free)",
             "An everyday zero-ad offline Unit Converter on the surface; a discreet trauma-informed safety companion, SHA-256 local proof vault, and Bluetooth LE Help Beacon underneath. Test it live and download the standalone offline app directly on our Zoe tab.",
             f'<div class="tag-list"><span class="tag">Zero Network Calls &middot; On-Site Download</span></div>'
             f'<div class="card-foot mt-20">{btn(ctx, "zoe", "Try SafeConvert Live On-Site ($0)", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("Operating system &amp; phone apps", "Our creative desktop OS, 4K phone studio, and free mobile companions.",
                    "Commercial creative tools ($39 and $59 perpetual) sit cleanly beside our free community and humanitarian phone apps ($0.00 forever, hosted right on this site).",
                    os_paid_cards + free_apps_strip, "store-os-apps"))

    roi_html = """<div id="nuclide-roi-calculator" class="roi-panel" aria-label="Team and token ROI calculator">
  <div>
    <span class="tier-badge">INTERACTIVE SAVINGS CALCULATOR</span>
    <h3>See How Fast One Flat Purchase Pays for Itself</h3>
    <div class="field-group mt-20">
      <span class="field-label">Engineering / Security Team Seats</span>
      <div class="seg-group" role="group" aria-label="Team seat count">
        <button type="button" class="seg-btn" data-roi-seats="1">1 Engineer</button>
        <button type="button" class="seg-btn is-active" data-roi-seats="3">3 Engineers</button>
        <button type="button" class="seg-btn" data-roi-seats="5">5 Engineers</button>
        <button type="button" class="seg-btn" data-roi-seats="10">10 Engineers</button>
        <button type="button" class="seg-btn" data-roi-seats="25">25 Engineers</button>
      </div>
    </div>
    <div class="field-group mb-0">
      <span class="field-label">Monthly Cloud AI Binary / Triage Token Spend</span>
      <div class="seg-group" role="group" aria-label="Monthly cloud token spend">
        <button type="button" class="seg-btn" data-roi-tokens="100">$100 / mo</button>
        <button type="button" class="seg-btn is-active" data-roi-tokens="500">$500 / mo</button>
        <button type="button" class="seg-btn" data-roi-tokens="1500">$1,500 / mo</button>
        <button type="button" class="seg-btn" data-roi-tokens="5000">$5,000 / mo</button>
      </div>
    </div>
  </div>
  <div class="quote-summary">
    <span class="modal-kicker">ESTIMATED YEAR-1 NET SAVINGS</span>
    <div id="roi-year1-savings" class="roi-figure">$30,874 saved in Year 1</div>
    <p id="roi-breakdown-text" class="proof-meta">Replaces $25,797/yr in per-seat rentals (3 seats) + saves ~$5,476/yr in cloud AI tokens (91.26% min-cut reduction) for one flat $399 team purchase.</p>
    <button type="button" id="roi-apply-suite" class="btn btn-primary">Load $399 Security Suite in Checkout</button>
  </div>
</div>"""
    out.append(band("Return on investment", "No per-seat multiplication. Ever.", "", roi_html, "store-roi"))

    chips_html = "".join(
        f'<button type="button" class="cart-chip{" is-active" if p["id"] == "ablation" else ""}" '
        f'data-cart-toggle="{esc(str(p["id"]))}" aria-pressed="{"true" if p["id"] == "ablation" else "false"}">'
        f'<span>{esc(str(p["title"]))}</span><span class="cart-chip-price">${int(p["price"])}</span></button>'  # type: ignore[arg-type]
        for p in (STORE_SECURITY_PRODUCTS + STORE_OS_APP_PRODUCTS)
    )

    checkout_html = f"""<div id="ablation-store-checkout" class="checkout-panel" data-stripe-url="{esc(stripe_url)}" data-stripe-links="{esc(stripe_links_json)}" data-sales-email="{esc(sales_email)}">
  <div>
    <span class="tier-badge tier-badge-accent">INSTANT ORDER BUILDER &middot; NO GITHUB ACCOUNT REQUIRED</span>
    <h3>Configure Your Perpetual Order</h3>
    <p class="band-desc mb-20">Click any combination of products below. Every purchase delivers a SHA-256 signed offline archive straight to your email (plus optional private repo access if you enter a developer handle).</p>

    <div class="field-group">
      <span class="field-label">1. Select Products (Click to Toggle &middot; Auto-Capped at $449 Vault)</span>
      <div class="cart-chip-grid" role="group" aria-label="Select commercial products">
        {chips_html}
      </div>
      <div class="seg-group mt-20" role="group" aria-label="Quick bundle presets">
        <button type="button" class="chip-btn" data-select-bundle="only-ablation">Only ABL∀TION ($200)</button>
        <button type="button" class="chip-btn" data-select-bundle="bundle-security">Security Suite (4 Tools &middot; $399)</button>
        <button type="button" class="chip-btn" data-select-bundle="bundle-vault">Complete Vault (All 6 &middot; $449)</button>
      </div>
    </div>

    <div class="field-group">
      <span class="field-label">2. License Scope (Same Flat Price - Zero Per-Seat Tax)</span>
      <div class="seg-group" role="group" aria-label="License scope">
        <button type="button" class="seg-btn is-active" data-license-scope="team" aria-pressed="true">Team &amp; Organization (Unlimited Internal Seats)</button>
        <button type="button" class="seg-btn" data-license-scope="individual" aria-pressed="false">Individual Engineer / Researcher</button>
      </div>
    </div>

    <div class="field-group">
      <label class="field-label" for="buyer-email">3. Delivery &amp; Receipt Email (Signed Offline Archive Sent Here)</label>
      <input id="buyer-email" class="text-input" type="email" placeholder="you@company.com" autocomplete="email">
    </div>

    <div class="field-group mb-0">
      <label class="field-label" for="buyer-github">4. Optional: Developer Handle (Leave Blank for Direct Download Only)</label>
      <input id="buyer-github" class="text-input" type="text" placeholder="Optional - no GitHub account required">
    </div>
  </div>

  <div class="quote-summary" aria-label="Order summary">
    <div class="summary-row"><span>Selected Package</span><strong id="summary-product">ABL∀TION + GEM</strong></div>
    <div class="summary-row"><span>License Type</span><strong id="summary-scope">Team Perpetual (Unlimited Internal Seats)</strong></div>
    <div class="summary-row"><span>Future Updates</span><strong>Included ($0 renewals)</strong></div>
    <div class="summary-row"><span>Delivery</span><strong>Direct Signed Archive (Zero Account Needed)</strong></div>
    <div class="summary-total"><span>Total One-Time Price</span><span id="summary-total-amount" class="total-amount">$200 USD</span></div>
    <div id="summary-savings-pill" class="savings-pill">Saves $8,399+ in Year 1 vs $8,599/yr per-seat disassembler subscriptions.</div>
    <button type="button" id="btn-buy-ablation" class="btn btn-primary">Purchase Now - $200 Perpetual {ARROW}</button>
    <button type="button" id="btn-copy-ablation-quote" class="btn btn-secondary">Copy Formal $200 Procurement Quote / PO</button>
    <p class="proof-meta">{mode_note}</p>
    <div id="store-checkout-status" class="copy-feedback" role="status" aria-live="polite"></div>
  </div>
</div>"""
    out.append(band("Instant purchase &amp; licensing", "Buy once. Keep forever.", "", checkout_html, "store-checkout"))

    cmp_rows = [
        ["ABL∀TION + GEM", "$200 one-time", "Individuals &amp; teams included", "37+ ISAs, 6 ECUs, Z3, GEM Lab, 91.26% AI token slice gate"],
        ["CEROTTO + GEM", "$149 one-time", "Individuals &amp; teams included", "Handwritten C11 + GTK3 AI-agent, Linux auditd &amp; raw disk/E01 DFIR"],
        ["Nuclide CryptoGate Pro", "$99 one-time", "Individuals &amp; teams included", "CNSA 2.0 CBOM/SARIF, active proof-of-weakness, PKCS #7 &amp; 8-lab kit"],
        ["KEVLAR MCP Firewall", "$79 one-time", "Individuals &amp; teams included", "Inline MCP prompt-injection CDR, tool-registry lock &amp; Egress DLP"],
        ["Zoe Frontier OS + CAD Kit", "$59 one-time", "Individuals &amp; classrooms", "Pure-Python GEM 3.1 OS, MOS 6581 SID synth, ZoeMono &amp; 13 cyberdeck STLs"],
        ["Fieldglass 4K Studio", "$39 one-time", "Individuals &amp; labs", "Offline 4K phone video to vector SVGs, Braille plates &amp; optical telemetry"],
        ["Complete All-Access Vault", "$449 one-time (Save $176)", "All internal seats included", "Unlocks all 6 commercial products above via direct signed release bundle"],
        ["Zoe, SafeConvert &amp; 39 Papers", "$0.00 free forever", "Hosted directly on-site", "32-model local AI, live SafeConvert, and all 39 papers right on this domain"],
    ]
    out.append(band("Transparent catalog", "Every product, price, and free boundary in one table.",
                    "No hidden tiers, no cloud seat telemetry, and no third-party account requirements.",
                    table(["Product", "One-Time Price", "Seat &amp; Delivery Policy", "What You Get"], cmp_rows, "Full Nuclide Research catalog"),
                    "store-catalog"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 3. Research (/research, /projects) - 100% On-Site 39-Paper Reader & Raw Logs!
# ---------------------------------------------------------------------------

def _paper_open_button(n: int, label_html: str, cls: str) -> str:
    title, date, _pp, _cat, note = PAPERS[n]
    return (
        f'<button type="button" class="{cls}" data-open-paper="{n}" '
        f'data-paper-title="{esc(title)}" data-paper-date="{esc(date)}" data-paper-note="{esc(note)}">'
        f'{label_html}</button>'
    )


def body_research(ctx: Ctx) -> str:
    out = [hero(
        "All 39 Papers Hosted On-Site &middot; Instant Browser Reader &middot; Zero External Redirects",
        "Read all 39 research papers right here on nuclide-research.com.",
        "No GitHub account required and zero external links that leave this website. Click any paper below to open its manuscript pages instantly on-site, search inside the text, copy BibTeX citations, save an offline HTML copy, or print a clean PDF straight from your browser.",
        _paper_open_button(27, f"Read Paper #27 (NISTIR 8367) On-Site {ARROW}", "btn btn-primary")
        + _paper_open_button(26, "Read Paper #26 (91.26% Token Cut)", "btn btn-secondary")
        + '<button type="button" class="btn btn-quiet" data-open-dataset="paper26_30task_partition_summary.json">Inspect SHA-384 Dataset On-Site</button>',
        jump_pills=[
            ("#sec-research-start", "Start Here (3 Fast Reads)"),
            ("#sec-research-filter", "Search All 39 Papers"),
            ("#sec-research-repos", "Architecture Dossiers"),
            ("#sec-research-evidence", "Raw Benchmarks & Failure Logs"),
        ],
    )]

    starters = '<div class="grid-3">' + "".join([
        card("1. Paper #26 &middot; 91.26% Binary Token Cut",
             "See how local triage plus Edmonds-Karp control-flow min-cut slicing trims paid cloud tokens from 16,255 down to 1,217 across 30 stripped-binary tasks.",
             f'<div class="card-foot">{_paper_open_button(26, "Read Paper #26 On-Site", "btn btn-primary")}</div>',
             featured=True),
        card("2. Paper #27 &middot; NISTIR 8367 Grey-Box Control",
             "Formal mathematical resolution of NISTIR 8367 verbatim-versus-gist Fuzzy-Trace interpretability, category quotient projection, and tail-safe calibration.",
             f'<div class="card-foot">{_paper_open_button(27, "Read Paper #27 On-Site", "btn btn-secondary")}</div>'),
        card("3. Paper #23 &middot; 3-Page AI Visual Brief",
             "Why 150,000-token vocabularies corrupt raw Shannon entropy with tail noise - and how closed-loop metacognition raises free local routing from 17% to 79%.",
             f'<div class="card-foot">{_paper_open_button(23, "Read 3-Page AI Brief On-Site", "btn btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("New here?", "Three fast on-site reads that explain the core math and systems.", "", starters, "research-start"))

    filter_html = """<div class="filter-bar" role="search" aria-label="Search and filter all 39 on-site papers">
  <div class="filter-top">
    <input id="paper-search-input" class="text-input" type="search" placeholder="Search all 39 papers by title, number (#27), topic (Shannon, NISTIR, forensics, binary, CellGemma)...">
    <span id="paper-filter-count" class="filter-count">Showing 39 of 39 papers on-site</span>
  </div>
  <div class="seg-group" role="group" aria-label="Filter papers by discipline">
    <button type="button" class="seg-btn is-active" data-paper-cat="all">All 39 Papers</button>
    <button type="button" class="seg-btn" data-paper-cat="flagship">Flagship Synthesis (8)</button>
    <button type="button" class="seg-btn" data-paper-cat="visual">3-Page Visual Briefs &amp; Atlas (5)</button>
    <button type="button" class="seg-btn" data-paper-cat="equations">Information Geometry &amp; Master Equations (12)</button>
    <button type="button" class="seg-btn" data-paper-cat="security">Security, DFIR &amp; Binary RE (8)</button>
    <button type="button" class="seg-btn" data-paper-cat="zoe">Zoe &amp; Bicameral Systems (8)</button>
  </div>
</div>"""
    out.append(band("On-site manuscript library", "Filter or open any of our 39 papers instantly.", "", filter_html, "research-filter"))

    for i, (name, desc, nums) in enumerate(PAPER_GROUPS):
        th = '<th scope="col">No.</th><th scope="col">Manuscript (Opens Instantly On-Site)</th><th scope="col">Date &amp; Length</th><th scope="col">Scope &amp; Verification Note</th>'
        tr_list = []
        for n in nums:
            title, date, pp_str, cat_tag, note = PAPERS[n]
            title_btn = _paper_open_button(n, esc(title), "paper-action-link")
            action_pill = _paper_open_button(n, "Read On-Site", "btn-inline-sm")
            extra_pill = ""
            if n == 26:
                extra_pill = ' <button type="button" class="btn-inline-sm" data-open-dataset="paper26_30task_partition_summary.json">30-Task Dataset</button>'
            tr_list.append(
                f'<tr id="paper-{n:02d}" data-paper-row="{n}" data-paper-group="{esc(cat_tag)}">'
                f'<td><strong>#{n:02d}</strong></td>'
                f'<td>{title_btn}<div class="paper-pill-row">{action_pill}{extra_pill}</div></td>'
                f'<td>{esc(date)}<br><span class="cmp-muted">{esc(pp_str)}</span></td>'
                f'<td>{esc(note)}</td></tr>'
            )
        tbl_html = (
            f'<div class="table-wrap"><table class="cmp-table stack-table" aria-label="{esc(name)}">'
            f'<thead><tr>{th}</tr></thead><tbody>{"".join(tr_list)}</tbody></table></div>'
        )
        out.append(band(f"Collection {i + 1}", name, desc, tbl_html, f"papers-group-{i + 1}", extra_attrs=' data-paper-band="1"'))

    dossier_cards = '<div class="grid-2">'
    for name, slug, badge_txt, desc in OPEN_ENGINEERING_DOSSIERS:
        tag = f'<div class="tag-list"><span class="tag">{esc(badge_txt)}</span></div>'
        foot = f'<div class="card-foot"><button type="button" class="btn btn-quiet" data-open-dossier="{esc(slug)}">Inspect Technical Architecture On-Site</button></div>'
        dossier_cards += card(esc(name), esc(desc), tag + foot, featured=(slug in {"Zoe", "zoe-metacog-gate"}))
    dossier_cards += "</div>"
    out.append(band("Open engineering &amp; hardware specifications", "Inspect architecture dossiers without leaving nuclide-research.com.",
                    f'Commercial tools are licensed via the {ctx_link(ctx, "ablation", "Store")}; click any open-research dossier below to inspect its module design, safety invariants, and verification metrics right on this page.',
                    dossier_cards, "research-repos"))

    part_tbl = table(["Benchmark Slice", "Unpartitioned Cloud Baseline", "Zoe + Min-Cut Partition", "Verified Outcome"],
                     [list(r) for r in PARTITION_ROWS], "Paper 26 binary reverse-engineering partition benchmark")
    gate_tbl = table(["Measure", "Before", "After", "Note"], [list(r) for r in GATE_ROWS], "Metacognition gate benchmark")
    router_tbl = table(["Routing policy", "Handled locally", "Unsafe wrong commits", "Exact route match"],
                       [list(r) for r in ROUTER_ROWS], "100-prompt routing benchmark")
    traces_tbl = table(
        ["Raw Execution / Failure Log (Click to Read On-Site)", "What Happened"],
        [[f'<button type="button" class="paper-action-link" data-open-trace="{esc(f)}">{esc(f)}</button>', esc(d)] for f, d in TRACES],
        "Live traces"
    )
    dataset_btns = (
        '<div class="cta-row mt-20">'
        '<button type="button" class="btn btn-secondary" data-open-dataset="paper26_30task_partition_summary.json">Inspect Paper #26 30-Task Dataset</button>'
        '<button type="button" class="btn btn-secondary" data-open-dataset="bench_baseline.json">Inspect bench_baseline.json</button>'
        '<button type="button" class="btn btn-secondary" data-open-dataset="bench_after.json">Inspect bench_after.json</button>'
        '</div>'
    )
    out.append(band("Measured benchmarks &amp; published failure logs", "Inspect every raw trace and JSON summary right on this page.",
                    "Click any log filename or dataset button below to view and download the raw evidence file directly from nuclide-research.com (negative results and reverted experiments included).",
                    part_tbl + '<div class="mt-20"></div>' + gate_tbl + '<div class="mt-20"></div>' + router_tbl + '<div class="mt-20"></div>' + traces_tbl + dataset_btns,
                    "research-evidence"))

    out.append(band("Scientific scope boundary", "Measurement is not proof of sentience or clinical efficacy.",
                    "Forecast-breadth metrics quantify token candidate dispersion; they do not establish machine consciousness, general intelligence, or clinical validity. Historical disclosures are preserved verbatim for provenance.",
                    "", "research-scope"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 4. Zoe & Free Apps (/zoe, /download) - Zero External Redirects!
# ---------------------------------------------------------------------------

def body_zoe(ctx: Ctx) -> str:
    out = [hero(
        "Zoe &amp; Community Safety Tools &middot; 100% Free Forever ($0.00 &middot; Zero Account Required)",
        "Chat with Zoe, test SafeConvert live, and download directly from this site.",
        "Everything below runs or downloads straight from nuclide-research.com with zero external redirects, zero logins, zero ads, and zero tracking.",
        '<a class="btn btn-primary" href="#zoe-chat-studio">Chat with Zoe Now ' + ARROW + "</a>"
        + '<a class="btn btn-secondary" href="#sec-zoe-safeconvert-live">Try SafeConvert Live</a>'
        + '<button type="button" class="btn btn-quiet" data-direct-download="metacog-py">Download Metacog Gate (.py)</button>',
    )]

    chat_html = """<div id="zoe-chat-studio" class="chat-studio" role="region" aria-label="Chat live with Zoe">
  <div class="chat-toolbar">
    <div>
      <strong>Zoe Live Research &amp; Product Co-Pilot</strong>
      <div id="zoe-mode-badge" class="chat-status">Mode: Instant In-Browser Zoe Co-Pilot ($0.00 &middot; Zero Install)</div>
    </div>
    <div class="seg-group">
      <button type="button" id="zoe-connect-local" class="seg-btn" aria-pressed="false">Connect Local Zoe (127.0.0.1:8088)</button>
      <button type="button" id="zoe-chat-clear" class="seg-btn">Clear Chat</button>
    </div>
  </div>

  <div class="chat-chips" aria-label="Suggested questions for Zoe">
    <button type="button" class="chip-btn" data-zoe-prompt="How can I read all 39 research papers without leaving this website?">Read all 39 papers on-site</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Tell me about SafeConvert, Zoe Mobile, and Zoe Frontier OS.">SafeConvert &amp; Frontier OS</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Compare ABLATION ($200), CEROTTO ($149), CryptoGate ($99), and KEVLAR ($79).">Compare Store Security Tools</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Why does Shannon entropy fail on 150,000-token vocabularies?">150k-token Shannon entropy bug</button>
    <button type="button" class="chip-btn" data-zoe-prompt="How does Zoe cut paid cloud tokens by 91.26% on binary reverse engineering?">91.26% token reduction</button>
  </div>

  <div id="zoe-chat-log" class="chat-log" aria-live="polite">
    <div class="chat-msg chat-msg-zoe">
      <div class="chat-msg-head">Zoe &middot; READY ($0.00 FREE &middot; advisory_only=True)</div>
      <p class="chat-msg-body">Hello! I am Zoe, Nuclide Research's free local-first partner. Everything on nuclide-research.com works directly on-site without sending you to external websites. Ask me about our 39 on-site papers, test SafeConvert live right below, or preview our 6 perpetual Store tools.</p>
    </div>
  </div>

  <div class="chat-compose">
    <label class="sr-offscreen" for="zoe-chat-input">Ask Zoe a question</label>
    <input id="zoe-chat-input" class="text-input" type="text" placeholder="Ask Zoe about our 39 on-site papers, free downloads, SafeConvert, Frontier OS, or Store tools...">
    <button type="button" id="zoe-chat-send" class="btn btn-primary">Send to Zoe</button>
  </div>
</div>"""
    out.append(band("Interactive browser co-pilot", "Talk with Zoe right here ($0.00).",
                    "Runs instantly in your browser with zero API keys. Running Zoe locally on port 8088? Click Connect Local Zoe to route messages straight to your local Qwen4-35B-A3B model.",
                    chat_html, "zoe-live-chat"))

    sc_demo_html = """<div class="sc-demo-box" aria-label="Interactive SafeConvert On-Site Demo">
  <div>
    <span class="tier-badge tier-badge-accent">LIVE ON-SITE INTERACTIVE APP &middot; $0.00 HUMANITARIAN RELEASE</span>
    <h3>Try SafeConvert Right Here (Zero Network Calls)</h3>
    <p class="band-desc mb-20">Layer 1 works as an everyday offline Unit Converter. Type <strong>911</strong> (or <strong>991</strong> / <strong>119</strong>) into the value box below to preview how Layer 2 discreetly reveals the offline Personal Safety Companion, then download the standalone single-file offline app directly from this page.</p>
    <div class="field-group">
      <label class="field-label" for="sc-demo-value">Measurement Value (Try 25, or type 911 to test Safety Layer)</label>
      <input id="sc-demo-value" class="text-input" type="text" value="25">
    </div>
    <div class="field-group">
      <label class="field-label" for="sc-demo-unit">Unit Pair</label>
      <select id="sc-demo-unit" class="text-input">
        <option value="km-mi">Kilometers (km) to Miles (mi)</option>
        <option value="kg-lb">Kilograms (kg) to Pounds (lbs)</option>
        <option value="c-f">Celsius (°C) to Fahrenheit (°F)</option>
        <option value="l-gal">Liters (L) to US Gallons (gal)</option>
      </select>
    </div>
    <p id="sc-demo-result" class="price-note sc-result-line">25 km = 15.5343 miles</p>
    <button type="button" class="btn btn-primary" data-direct-download="safeconvert-html">Download Standalone Offline SafeConvert (.html) - $0</button>
  </div>
  <div>
    <div id="sc-demo-safety-pane" class="sc-safety-layer is-hidden">
      <span class="modal-kicker">LAYER 2 UNLOCKED LOCALLY &middot; ZERO NETWORK ACTIVITY</span>
      <h3 class="sc-safety-title">Discreet Personal Safety Companion</h3>
      <p class="proof-meta sc-safety-copy">In the standalone offline Android, iOS, and HTML editions, this hidden layer runs with zero INTERNET permissions so nothing is ever transmitted over Wi-Fi or cellular data.</p>
      <ul class="feature-list">
        <li><span><strong>Trauma-Informed Safety Steps:</strong> Document dates/times locally, keep an emergency go-bag with a trusted contact, and use an unmonitored phone if calling emergency lines (911 / 999 / 112).</span></li>
        <li><span><strong>Instant Cover Restoration:</strong> One tap below immediately clears Layer 2 and restores an ordinary unit conversion on screen.</span></li>
      </ul>
      <button type="button" id="sc-demo-quick-exit" class="btn btn-secondary">Quick Cover Exit (Restore Unit Converter)</button>
    </div>
    <div class="card mt-14">
      <h3>Why SafeConvert Is $0.00 &amp; Hosted Directly Here</h3>
      <p>People experiencing domestic abuse cannot risk an app-store purchase receipt or unfamiliar external link history. Downloading <code>SafeConvert-Offline.html</code> directly from this page leaves zero payment trail and runs 100% offline on any phone or laptop.</p>
    </div>
  </div>
</div>"""
    out.append(band("Humanitarian personal safety", "Test and download SafeConvert without leaving this page.", "", sc_demo_html, "zoe-safeconvert-live"))

    dl_cards = '<div class="grid-2">' + "".join([
        card("Zoe Operational Metacognition Gate ($0.00 Direct Download)",
             "Download our standalone zero-dependency Python Operational Metacognition Gate (candidate breadth, fourth-power sharpness, and closed-loop routing verdicts) directly from nuclide-research.com - zero external website or login.",
             '<div class="card-foot">'
             '<button type="button" class="btn btn-primary" data-direct-download="metacog-py">Download zoe_metacog_gate.py ($0 Direct)</button>'
             '<button type="button" class="btn btn-quiet" data-open-dossier="zoe-metacog-gate">Inspect Gate Architecture On-Site</button></div>',
             featured=True),
        card("Zoe Workstation &amp; 23-Zapp Mobile Companion ($0.00 Free)",
             "Inspect the full 32-model local router &amp; 23-tool Android/iOS mobile architecture right on this page, or download the offline environment verifier and quick-start script directly from nuclide-research.com.",
             '<div class="card-foot">'
             '<button type="button" class="btn btn-secondary" data-direct-download="zoe-installer-sh">Download install-zoe-free.sh ($0 Direct)</button>'
             '<button type="button" class="btn btn-quiet" data-open-dossier="Zoe">Inspect Desktop &amp; 23-Zapp Mobile Spec</button></div>',
             featured=True),
        card("SafeConvert Standalone Offline App ($0.00 Direct Download)",
             "Single-file offline HTML application that works in Safari, Chrome, Firefox, or Edge on any phone, tablet, or computer with zero internet access required.",
             '<div class="card-foot">'
             '<button type="button" class="btn btn-secondary" data-direct-download="safeconvert-html">Download SafeConvert-Offline.html ($0)</button>'
             '<button type="button" class="btn btn-quiet" data-open-dossier="SafeConvert">Read Two-Layer Privacy Spec</button></div>'),
        card("Dorothy 3D Brain Observatory Specification ($0.00 On-Site)",
             "Inspect the 112,001-vertex MNI152 cortical surface, CIT168 deep subcortical nuclei, and 16-compartment intracranial biomechanics specification bundled in free Zoe.",
             '<div class="card-foot">'
             '<button type="button" class="btn btn-secondary" data-open-dossier="dorothy-brain">Explore 3D Brain Atlas Regions On-Site</button>'
             f'{btn(ctx, "research", "Read All 39 Research Papers On-Site", "btn-quiet")}</div>'),
    ]) + "</div>"
    out.append(band("Direct on-site downloads", "Download free ($0.00, zero external redirects, zero account).",
                    "Every download button above generates and saves the verified file directly from nuclide-research.com inside your browser.",
                    dl_cards, "zoe-free-download"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 5. Evidence (/evidence) & 6. About (/about, /capabilities)
# ---------------------------------------------------------------------------

def body_evidence(ctx: Ctx) -> str:
    out = [hero(
        "On-Site Raw Logs &middot; Failures Included &middot; SHA-256 &amp; SHA-384 Sealed",
        "Inspect raw benchmark files and failure traces right here.",
        "Every quantitative claim on nuclide-research.com is backed by raw logs and JSON datasets embedded directly on this page so you never have to visit an external website to audit our numbers.",
        '<button type="button" class="btn btn-primary" data-open-dataset="paper26_30task_partition_summary.json">Inspect Paper #26 Dataset On-Site</button>'
        + '<button type="button" class="btn btn-secondary" data-open-dataset="bench_after.json">Inspect Gate Benchmark JSON</button>'
        + btn(ctx, "research", "Open All 39 Papers On-Site", "btn-quiet"),
    )]

    part_tbl = table(["Benchmark Slice", "Unpartitioned Cloud Baseline", "Zoe + Min-Cut Partition", "Verified Outcome"],
                     [list(r) for r in PARTITION_ROWS], "Paper 26 binary reverse-engineering partition benchmark")
    out.append(band("Paper #26 &middot; 2026-12-13", "91.26% fewer paid tokens across 30 stripped-binary tasks.",
                    "Click 'Inspect Paper #26 Dataset On-Site' above or open Paper #26 in our On-Site Reader for the full SHA-384 Merkle-sealed breakdown.",
                    part_tbl, "ev-partition"))

    gate = table(["Measure", "Before", "After", "Note"], [list(r) for r in GATE_ROWS], "Metacognition gate benchmark")
    out.append(band("Metacognition gate &middot; 2026-12-11", "Same 8 questions, before and after the speed work.",
                    "Four local models on commodity laptop hardware, zero cloud calls. Click below to inspect raw bench_baseline.json and bench_after.json directly on-site.",
                    gate + '<div class="cta-row mt-20"><button type="button" class="btn btn-secondary" data-open-dataset="bench_baseline.json">View bench_baseline.json</button><button type="button" class="btn btn-secondary" data-open-dataset="bench_after.json">View bench_after.json</button></div>',
                    "ev-gate"))

    spec = table(["Setting", "Throughput", "Outcome"], [list(r) for r in SPEC_ROWS], "Speculative decoding")
    out.append(band("Speculative decoding", "A small draft model helps only when it is cautious.",
                    "A 0.5B model proposes tokens and a 3B model checks them on integrated graphics. All three runs are retained.",
                    spec, "ev-spec"))

    router = table(["Routing policy", "Handled locally", "Unsafe wrong commits", "Exact route match"],
                   [list(r) for r in ROUTER_ROWS], "100-prompt routing benchmark")
    out.append(band("Routing benchmark &middot; 100 prompts", "79% handled locally at $0 with fewer unsafe commits.",
                    "80 live queries on Qwen2.5-0.5B plus 20 boundary stress prompts.",
                    router, "ev-router"))

    traces = table(
        ["Trace Filename (Click to Read &amp; Download On-Site)", "What Happened"],
        [[f'<button type="button" class="paper-action-link" data-open-trace="{esc(f)}">{esc(f)}</button>', esc(d)] for f, d in TRACES],
        "Live traces"
    )
    out.append(band("Published traces &amp; failures", "Six live runs, including two failures that drove architecture fixes.",
                    "Click any trace filename to inspect and download the complete raw log directly from nuclide-research.com.", traces, "ev-traces"))

    verify_cmd = "sha256sum -c SHA256SUMS.site"
    verify = (f'<div class="cmd-card"><code class="cmd-code">{esc(verify_cmd)}</code>'
              f'<button type="button" class="btn btn-secondary" data-copy-target="{esc(verify_cmd)}">Copy Command</button></div>')
    out.append(band("Independent cryptographic verification", "Verify SHA-256 and SHA-384 digests locally.",
                    "Every manuscript and downloaded evidence file carries its cryptographic SHA-256 digest in the On-Site Reader header.", verify, "ev-verify"))
    return "\n".join(out)


def body_about(ctx: Ctx) -> str:
    out = [hero(
        "About Nuclide Research",
        "Perpetual software. On-site proofs. Zero external traps.",
        "Nuclide Research is an independent intelligence, AI metacognition, creative computing, and binary security lab founded by Nicholas Michael Kloster.",
        btn(ctx, "ablation", "Explore Store ($39 - $200)", "btn-primary")
        + btn(ctx, "research", "Read All 39 Papers On-Site", "btn-secondary")
        + btn(ctx, "zoe", "Try Free Zoe &amp; SafeConvert ($0)", "btn-quiet"),
    )]
    principles = '<div class="grid-2">' + "".join([
        card("Everything readable on one trusted domain", "All 39 research papers, raw benchmark logs, Cisco CVE summaries, product output previews, and free community downloads live directly on nuclide-research.com so visitors never need third-party accounts or off-site redirects."),
        card("Buy once, own forever", "Commercial tools (ABL∀TION + GEM, CEROTTO + GEM, CryptoGate Pro, KEVLAR, Zoe Frontier OS, and Fieldglass Studio) are sold as flat one-time perpetual licenses ($39 to $200, or $449 for all 6) delivered as signed offline archives."),
        card("Community &amp; safety tools stay $0.00", "Zoe, SafeConvert, and our standalone Operational Metacognition Gate remain permanently free with zero ads, zero analytics, and zero tracking."),
        card("Computational research boundary", "All AI outputs are advisory. Nothing on this site is medical, legal, or clinical guidance, and biological or biomechanical models require independent wet-lab validation."),
    ]) + "</div>"
    out.append(band("Operating principles", "How Nuclide Research works.", "", principles, "about-principles"))
    limits = '<div class="grid-2">' + "".join([
        card("What we never claim", "No claims of machine sentience, clinical cures, unbreakable experimental ciphers, or human-level general intelligence. Measuring forecast uncertainty is engineering, not consciousness."),
        card("Direct contact &amp; licensing support",
             f'Perpetual software orders, bundle quotes, team invoices, and research inquiries: <a href="mailto:{CONTACT}">{CONTACT}</a>.'),
    ]) + "</div>"
    out.append(band("Boundaries &amp; contact", "Direct communication.", "", limits, "about-limits"))
    return "\n".join(out)


BODIES = {
    "home": body_home,
    "store": body_store,
    "ablation": body_store,
    "pricing": body_store,
    "research": body_research,
    "projects": body_research,
    "zoe": body_zoe,
    "download": body_zoe,
    "evidence": body_evidence,
    "about": body_about,
    "capabilities": body_about,
}


def header(ctx: Ctx, active_nav: str) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'      <a href="{ctx.page(nav_slug)}"{cur}{ctx.internal_attrs()}>{label}</a>')
    return ('<header class="site-header">\n  <div class="header-inner">\n'
            f'    <a class="brand-mark" href="{ctx.page("home")}"{ctx.internal_attrs()}>{emblem("brand-emblem", 28)}'
            '<span>Nuclide Research</span></a>\n'
            '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + "\n    </nav>\n  </div>\n</header>")


def footer(ctx: Ctx) -> str:
    links = "".join(f'<a href="{ctx.page(s)}"{ctx.internal_attrs()}>{l}</a>' for s, l in NAV_ITEMS if s != "home")
    links += f'<a href="{ctx.page("evidence")}"{ctx.internal_attrs()}>Raw Evidence</a>'
    return ('<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
            f'      <div class="footer-brand">{emblem("footer-emblem", 24)}<span><strong>Nuclide Research</strong> &middot; '
            f'<a href="mailto:{CONTACT}">{CONTACT}</a></span></div>\n'
            f'      <div class="footer-links">{links}</div>\n    </div>\n'
            '    <p class="legal-note">Independent computational research, creative operating systems, and binary security software. All 39 papers and previews are hosted directly on nuclide-research.com. Advisory outputs only; not medical, legal, or clinical guidance.</p>\n  </div>\n</footer>')


def head_common(title: str, desc: str, csp: str) -> str:
    return ('  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '  <meta name="color-scheme" content="dark">\n  <meta name="theme-color" content="#070709">\n'
            f'  <meta http-equiv="Content-Security-Policy" content="{csp}">\n'
            f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
            f'  <meta name="description" content="{esc(desc)}">\n  <title>{esc(title)}</title>\n')


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str) -> str:
    depth = path.count("/")
    ctx = Ctx("repo", depth)
    up = "../" * depth
    canon = f"https://nuclide-research.com/{'' if slug == 'home' else slug + '/'}"
    corpus_tag = f'  <script src="{up}assets/papers-corpus.js" defer></script>\n' if slug in CORPUS_SLUGS else ""
    head = ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" + head_common(title, desc, REPO_CSP) +
            f'  <link rel="canonical" href="{canon}">\n'
            '  <meta property="og:site_name" content="Nuclide Research">\n  <meta property="og:type" content="website">\n'
            f'  <meta property="og:title" content="{esc(title)}">\n  <meta property="og:description" content="{esc(desc)}">\n'
            f'  <meta property="og:url" content="{canon}">\n'
            '  <meta property="og:image" content="https://nuclide-research.com/og-image-1200x630.png">\n'
            '  <meta name="twitter:card" content="summary_large_image">\n'
            '  <meta name="twitter:image" content="https://nuclide-research.com/og-image-1200x630.png">\n'
            f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
            f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n  <link rel="manifest" href="{up}site.webmanifest">\n'
            f'  <link rel="stylesheet" href="{up}luxury.css">\n'
            + corpus_tag +
            f'  <script src="{up}assets/nuclide-app.js" defer></script>\n</head>\n')
    return (head + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n' + header(ctx, active_nav) +
            '\n  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + "\n  </main>\n" + footer(ctx) + render_modals_html() + "\n</body>\n</html>\n")


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};:,>])\s*", r"\1", css)
    return css.replace("background:#070709;", "background: #070709;").strip()


def render_embed(slug: str, active_nav: str, title: str, desc: str, css: str, app_js: str, corpus_js: str, with_nav: bool) -> str:
    ctx = Ctx("embed", 0)
    nav = header(ctx, active_nav) + "\n" if with_nav else ""
    foot = footer(ctx) if with_nav else ""
    canon = f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
    inline_corpus = f"  <script>{corpus_js}</script>\n" if (slug in CORPUS_SLUGS and corpus_js) else ""
    return ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" + head_common(title, desc, EMBED_CSP) +
            f'  <link rel="canonical" href="{canon}">\n'
            f"  <style>{css}</style>\n</head>\n<body>\n{nav}"
            '  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + f"\n  </main>\n{foot}{render_modals_html()}\n"
            + inline_corpus + f"  <script>{app_js}</script>\n</body>\n</html>\n")


def write_sitemap(today: str) -> None:
    primary_slugs = ["home", "store", "ablation", "research", "zoe", "evidence", "about"]
    urls = []
    for slug in primary_slugs:
        loc = "https://nuclide-research.com/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug in {"home", "store", "ablation", "research", "zoe"} else "0.90"
        urls.append(f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
                    f"    <changefreq>weekly</changefreq>\n    <priority>{pri}</priority>\n  </url>")
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")


def compact_js_for_embed(js: str) -> str:
    out_lines = []
    for ln in js.splitlines():
        s = ln.strip()
        if not s or s.startswith("//"):
            continue
        out_lines.append(s)
    return "\n".join(out_lines)


def build_evidence_only_corpus_js(full_corpus_js: str) -> str:
    import base64 as _b64, gzip as _gz
    m = re.search(r'NUCLIDE_CORPUS_GZ_B64\s*=\s*"([^"]+)"', full_corpus_js)
    if not m:
        return full_corpus_js
    raw = json.loads(_gz.decompress(_b64.b64decode(m.group(1))).decode("utf-8"))
    slim = {
        "contract": raw.get("contract", "nuclide-onsite-research-corpus/v1"),
        "paper_count": raw.get("paper_count", 39),
        "papers": {},
        "traces": raw.get("traces", {}),
        "datasets": raw.get("datasets", {}),
    }
    gz = _gz.compress(json.dumps(slim, separators=(",", ":"), ensure_ascii=False).encode("utf-8"), compresslevel=9)
    return f'window.NUCLIDE_CORPUS_GZ_B64 = "{_b64.b64encode(gz).decode("ascii")}";'


def build_portals(portals: Path) -> list[Path]:
    css = minify_css((REPO_ROOT / "luxury.css").read_text(encoding="utf-8"))
    app_js = compact_js_for_embed((REPO_ROOT / "assets" / "nuclide-app.js").read_text(encoding="utf-8"))
    corpus_p = REPO_ROOT / "assets" / "papers-corpus.js"
    corpus_js = corpus_p.read_text(encoding="utf-8") if corpus_p.is_file() else ""
    evidence_corpus_js = build_evidence_only_corpus_js(corpus_js) if corpus_js else ""
    written: list[Path] = []
    for sub, nav in (("pages", True), ("google-sites-fullpage", False)):
        (portals / sub).mkdir(parents=True, exist_ok=True)
        for slug, _p, active_nav, title, desc in PAGES:
            fp = portals / sub / f"{slug}.html"
            c_js = evidence_corpus_js if slug == "evidence" else corpus_js
            fp.write_text(render_embed(slug, active_nav, title, desc, css, app_js, c_js, nav), encoding="utf-8")
            written.append(fp)
    return written


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--repo-only", action="store_true", help="only write repository pages")
    ap.add_argument("--portals", type=Path, default=DEFAULT_PORTALS, help="Google Sites embed output directory")
    args = ap.parse_args()
    today = datetime.date.today().isoformat()

    for slug, path, active_nav, title, desc in PAGES:
        out = REPO_ROOT / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_repo_page(slug, path, active_nav, title, desc), encoding="utf-8")
        print(f"repo  {path}")
    write_sitemap(today)
    print("repo  sitemap.xml")
    if not args.repo_only:
        for fp in build_portals(args.portals):
            print(f"embed {fp} ({fp.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
