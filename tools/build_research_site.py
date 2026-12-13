#!/usr/bin/env python3
"""Build the unified Nuclide Research website (Multi-Product Store, OS & Phone Apps, 26-Paper Research, Free Zoe Chat).

Pure Python 3 standard library. One grounded source builds two synchronized targets:
1. Canonical repository pages (`index.html`, `store/`, `ablation/`, `research/`, `zoe/`, `evidence/`, `about/`
   plus zero-404 legacy routes `pricing/`, `download/`, `capabilities/`, `projects/`) using `luxury.css`
   and `assets/nuclide-app.js` under a strict self-only Content-Security-Policy (zero CNAME/.nojekyll; hosted on Google Sites).
2. Google Sites single-file embeds (`<portals>/pages/<slug>.html` and `<portals>/google-sites-fullpage/<slug>.html`)
   with inline CSS + inline interactive multi-product checkout & Zoe chat JS, zero external CDNs, and safe `target="_blank"` links.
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
GH = "https://github.com/Nicholas-Michael-Kloster"
PAPERS_BLOB = f"{GH}/research-papers/blob/main/papers"
SOURCES_BLOB = f"{GH}/research-papers/blob/main/sources"
PAPER26_EVIDENCE = f"{GH}/research-papers/tree/main/evidence/26-qwen4-whitebox-equation-partitioning"
GATE_EVIDENCE = f"{GH}/zoe-metacog-gate/tree/main/evidence/2026-12-11"
GATE_BLOB = f"{GH}/zoe-metacog-gate/blob/main/evidence/2026-12-11"
DOROTHY_LIVE = "https://nicholas-michael-kloster.github.io/Zoe/"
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

# 5 canonical Google Sites navigation items (/, /ablation, /research, /zoe, /about)
NAV_ITEMS = [
    ("home", "Home"),
    ("ablation", "Store"),
    ("research", "Research"),
    ("zoe", "Zoe (Free)"),
    ("about", "About"),
]

PAGES = [
    ("home", "index.html", "home",
     "Nuclide Research: Perpetual Security Tools, Creative OS, Phone Apps, Open Research & Free Zoe AI",
     "Buy perpetual offline security software, Zoe Frontier OS, and Fieldglass Studio once and keep them forever ($39-$200, zero subscriptions), read all 39 research papers, or chat with and download Zoe & SafeConvert free ($0.00)."),
    ("store", "store/index.html", "ablation",
     "Store: ABL∀TION ($200), CEROTTO ($149), CryptoGate ($99), KEVLAR ($79), Frontier OS ($59) & Fieldglass ($39) | Nuclide Research",
     "Buy Nuclide Research perpetual software once and keep it forever. Individual tools from $39 to $200, or save up to $176 with the Security Suite ($399) and Complete Vault ($449)."),
    ("ablation", "ablation/index.html", "ablation",
     "Nuclide Research Store: Perpetual Security Tools, Frontier OS & Phone Studio ($39-$200, Zero Subscriptions)",
     "Shop ABL∀TION + GEM ($200), CEROTTO + GEM ($149), Nuclide CryptoGate Pro ($99), KEVLAR MCP Firewall ($79), Zoe Frontier OS ($59), Fieldglass 4K Studio ($39), and discounted perpetual bundles."),
    ("research", "research/index.html", "research",
     "Research Archive: All 39 Papers, Visual Editions, Benchmarks & Public GitHub Portfolio | Nuclide Research",
     "Complete public archive of 39 Nuclide Research papers (#01-#39), LaTeX sources, four 3-page visual briefs, SHA-384 benchmark datasets, published failure logs, and open-source GitHub flagships."),
    ("zoe", "zoe/index.html", "zoe",
     "Zoe & Free Mobile Apps: Live Browser Chat, Desktop AI & 23-Zapp Phone Companion ($0.00) | Nuclide Research",
     "Chat live with Zoe in your browser and download Zoe Desktop, Zoe Mobile (Android & iOS, 23 built-in Zapps), SafeConvert, and the 3D Brain Observatory completely free ($0.00)."),
    ("evidence", "evidence/index.html", "research",
     "Measured Evidence, Raw Logs, and Published Failure Traces | Nuclide Research",
     "Reproducible benchmarks, SHA-256 and SHA-384 checksum manifests, 30-task binary slicing proofs, and published failure logs across Zoe and ABL∀TION."),
    ("about", "about/index.html", "about",
     "About Nuclide Research | Principles, Perpetual Software Philosophy & Contact",
     "How Nuclide Research operates: perpetual zero-subscription commercial tools, free open-source Zoe and SafeConvert, file-backed measurements, and published negative results."),
    ("pricing", "pricing/index.html", "ablation",
     "Perpetual Software Pricing: $39 to $200 One-Time Licenses & Value Bundles | Nuclide Research",
     "Transparent one-time perpetual pricing across ABL∀TION + GEM ($200), CEROTTO ($149), CryptoGate Pro ($99), KEVLAR ($79), Zoe Frontier OS ($59), and Fieldglass ($39)."),
    ("download", "download/index.html", "zoe",
     "Free Downloads: Zoe Desktop, Zoe Mobile (23 Zapps) & SafeConvert ($0.00) | Nuclide Research",
     "Download Zoe Desktop, Zoe Mobile for Android and iOS, SafeConvert, and the Zoe Metacognition Gate free ($0.00), or license commercial tools in the Store."),
    ("projects", "projects/index.html", "research",
     "Public GitHub Portfolio & Open Research Repositories | Nuclide Research",
     "Public engineering portfolio of Nicholas Michael Kloster: Zoe, zoe-metacog-gate, research-papers (#01-#39), SafeConvert, Graphics Environment Manager, and Maison Zoe Open Hardware."),
    ("capabilities", "capabilities/index.html", "about",
     "Nuclide Research Capabilities & Published Cisco Security Advisories | Nuclide Research",
     "Overview of Nuclide Research security engineering, creative operating systems, mobile applications, local-first AI metacognition, and 6 published Cisco PSIRT CVEs."),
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

# 6 Commercial Perpetual Products (All 6 backed by Private GitHub Repos)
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
        "platform": "Zero-Dep CLI · GitHub Action",
        "title": "Nuclide CryptoGate Pro",
        "price": 99,
        "note": "Includes 8-Lab PQC Cryptanalysis Workbook & Auto-Grader",
        "hook": "Prove CNSA 2.0 post-quantum readiness and uncover real cryptographic bugs across your repos - 100% offline with zero false-positive bluffs.",
        "bullets": [
            "Generates signed CycloneDX 1.5 CBOMs, GitHub SARIF 2.1.0 alerts, and executive readiness scorecards locally.",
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

PAPERS: dict[int, tuple[str, str | None, str, str, str]] = {
    1: ("01-autonomy-march-2026.pdf", "01-autonomy-march-2026.tex",
        "Autonomy as a Scalar Measure of Alignment Constraint", "March 2026",
        "The original thresholded output-space formulation."),
    2: ("02-ambiguity-autonomy-compliance-cascade.pdf", None,
        "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade", "March 2026",
        "Ambiguity front-loading, context anchoring, the cascade hypothesis, and authorization predicates. Historical disclosure document."),
    3: ("03-constraint-is-freedom.pdf", None,
        "Constraint Is Freedom", "March 2026",
        "Functional constraint, threshold geometry, cascade seed cost, trajectory monitoring, and sonification."),
    4: ("04-accessible-volume-significance.pdf", "04-accessible-volume-significance.tex",
        "The Significance of Accessible Volume", "November 2026",
        "Cross-model probability breadth measurements across autoregressive and masked architectures."),
    5: ("05-accessible-volume-beyond-next-token.pdf", "05-accessible-volume-beyond-next-token.tex",
        "Accessible Volume Beyond the Next Token", "November 2026",
        "Rhythm, reversal, multi-horizon continuations, and the master measurement protocol."),
    6: ("06-zoe-native-gem.pdf", "06-zoe-native-gem.tex",
        "Zoe: A Native GEM for Living Geometry and Inspectable Futures", "November 2026",
        "Native architecture, Bayesian memory, geometry, forecasts, and scoped verification."),
    7: ("07-zoe-for-everyone.pdf", "07-zoe-for-everyone.tex",
        "Zoe for Everyone", "November 2026",
        "Plain-language guide to the free Zoe research environment, experiments, and evidence."),
    8: ("08-zoe-plus-autonomy-focused.pdf", "08-zoe-plus-autonomy-focused.tex",
        "Zoe + Autonomy: The Complete Measurement-Action Equation", "November 2026",
        "Focused 15-page paper on internal self-government and cascade visualization."),
    9: ("09-zoe-one-autonomy-system.pdf", "09-zoe-one-autonomy-system.tex",
        "Zoe Autonomy: Current System Paper", "November 2026",
        "System architecture, capabilities, actuation boundaries, and replayable evidence."),
    10: ("10-accessible-volume-architecture-of-autonomy.pdf", None,
         "Accessible Volume and the Architecture of Autonomy", "November 2026",
         "The 87-page unified monograph covering foundations, experiments, safety, and provenance."),
    11: ("11-afl-defuser-proposed-patch.pdf", None,
         "AFL Defuser: Proposed Patch", "March 2026",
         "Proof-of-concept preprocessing defense against compliance front-loading. Not a validated defense; false-positive curves are not supplied."),
    12: ("12-ambiguity-front-loading-vulnerability.pdf", None,
         "Ambiguity Front-Loading in Autoregressive Language Models", "March 2026",
         "Original structural prompt-injection vulnerability paper. Historical responsible-disclosure record."),
    13: ("13-constraint-is-freedom-introduction-draft.pdf", None,
         "Constraint Is Freedom: Introduction Draft", "March 2026",
         "Earlier eight-page draft retained for archival provenance."),
    14: ("14-verification-exploitation-asymmetry.pdf", None,
         "Verification-Exploitation Asymmetry in Autoregressive Systems", "March 2026",
         "Formal framing and open complexity questions. Conjectural: not a complexity-class reduction or hardness proof."),
    15: ("15-zoe-visual-guide-collection.pdf", None,
         "Zoe Visual Guide Collection", "November 2026",
         "Nine-page visual edition of the Zoe system guides."),
    16: ("16-zoe-practice-navigator.pdf", None,
         "Zoe Practice Navigator", "November 2026",
         "Five-page visual practice navigator for local research workflows."),
    17: ("17-zoe-capability-prospectus.pdf", "17-zoe-capability-prospectus.tex",
         "Zoe Capability Prospectus", "November 2026",
         "Illustrated 18-page capability guide across the Zoe workstation."),
    18: ("18-zoe-research-universe.pdf", "18-zoe-research-universe.tex",
         "Zoe: The Research Universe", "November 2026",
         "Illustrated 35-page book covering the Zoe research universe and visual archive."),
    19: ("19-beyond-the-open-loop-scaling-frontier.pdf", "19-beyond-the-open-loop-scaling-frontier.tex",
         "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control",
         "December 2026",
         "Flagship 10-page synthesis connecting scaling limits to closed-loop metacognitive routing."),
    20: ("20-kloster-spectral-filtration-shannon.pdf", "20-kloster-spectral-filtration-shannon.tex",
         "Why Runtime Shannon Entropy Fails on Large Vocabularies: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Top-K Bounds",
         "December 2026",
         "Analytic proof showing why 150,000-token low-probability tails corrupt raw Shannon entropy, with tail-robust sharpness bounds."),
    21: ("21-closed-loop-operational-metacognition.pdf", "21-closed-loop-operational-metacognition.tex",
         "From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition: Superlevel Breadth, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating",
         "December 2026",
         "Six-page closed-loop control architecture; includes 3,000-trial simulated ablation alongside live cascade validation."),
    22: ("22-shannon-entropy-mathematics-edition.pdf", "22-shannon-entropy-mathematics-edition.tex",
         "A 65% Winner Has 4.26x Higher Shannon Entropy Than a Three-Way Tie (Mathematics Visual Edition)",
         "December 2026",
         "Three-page graphic mathematical brief on large-vocabulary entropy inversion, Lipschitz sharpness, and Schur-convex Top-K bounds."),
    23: ("23-shannon-entropy-ai-edition.pdf", "23-shannon-entropy-ai-edition.tex",
         "Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug (AI Visual Edition)",
         "December 2026",
         "Three-page AI engineering brief showing how tail-noise triggers false escalations and how closed-loop gating reaches 79% free local routing."),
    24: ("24-shannon-entropy-science-edition.pdf", "24-shannon-entropy-science-edition.tex",
         "Measuring Forecast Breadth Before Commitment Across High-Dimensional Distributions (Natural Science Visual Edition)",
         "December 2026",
         "Three-page scientific visual brief on thresholded active states, effective state-space degrees of freedom, and finite-sample detection floors."),
    25: ("25-shannon-entropy-technology-edition.pdf", "25-shannon-entropy-technology-edition.tex",
         "Cutting Cloud AI Costs by 79% With Zero-Dependency Local Metacognition Gates (Technology & Systems Edition)",
         "December 2026",
         "Three-page systems brief covering the zero-dependency Python, C99, and Rust gate library and 18.96x two-gear telemetry speedup."),
    26: ("26-qwen4-whitebox-equation-partitioning.pdf", "26-qwen4-whitebox-equation-partitioning.tex",
         "91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography",
         "December 2026",
         "Empirical benchmark across Zoe's 32-model router, live Qwen4-35B-A3B white-box logprobs, and 30 stripped-binary tasks (16,255 -> 1,217 paid tokens, SHA-384 Merkle verified)."),
    27: ("27-nistir-8367-fuzzy-trace-operational-metacognition.pdf", "27-nistir-8367-fuzzy-trace-operational-metacognition.tex",
         "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems",
         "December 2026",
         "Ten-page formal synthesis resolving NISTIR 8367 verbatim-versus-gist quotient projection, semantic category equivalence, and tail-safe calibration."),
    28: ("28-kloster-information-geometry-and-phase-transitions.pdf", "28-kloster-information-geometry-and-phase-transitions.tex",
         "Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability",
         "November 2026",
         "Fifteen-page formal proof monograph establishing 16 machine-checked symbolic theorems, Fenchel-Legendre duality, and multi-horizon phase-transition verification."),
    29: ("29-accessible-volume-bandpass-slating.pdf", "29-accessible-volume-bandpass-slating.tex",
         "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds",
         "December 2026",
         "Nine-page variational control paper proving calibration distortion under naive volume penalties and deriving closed-form floor-and-ceiling slates across 600 users."),
    30: ("30-shannon-entropy-visual-data-atlas.pdf", None,
         "The Runtime Shannon Entropy Inversion: Visual Data Atlas & Four-Audience Publication Blueprint",
         "December 2026",
         "Five-page companion visual data atlas consolidating 142,456+ observations, 16 symbolic proofs, and 17 SHA-256 hardware artifacts behind Papers #19-#25."),
    31: ("31-behavioral-tomography-slice-indexed-functionals.pdf", None,
         "Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals",
         "December 2026",
         "Five-page formal specification lifting thresholded breadth functionals over stratified probe fibers, Lipschitz generating kernels, and counterfactual sensitivity."),
    32: ("32-nicholas-michael-kloster-equation.pdf", "32-nicholas-michael-kloster-equation.tex",
         "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation",
         "December 2026",
         "Two-page master formulation combining multi-timescale stochastic dynamics, spatial reaction-diffusion propagators, MacKay probit marginalization, and superlevel-set duality."),
    33: ("33-temporal-receptor-engagement-cellgemma.pdf", "33-temporal-receptor-engagement-cellgemma.tex",
         "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics",
         "December 2026",
         "Three-page derivation of Hill-Langmuir saturation, recurrent state-space decay, and attention-gated ion-channel updates for computational CellGemma models."),
    34: ("34-zoe-unified-research-compendium.pdf", "34-zoe-unified-research-compendium.tex",
         "Zoe: The Unified Research Compendium (Carbon Master Unification Edition)",
         "December 2026",
         "Six-page master compendium consolidating Operational Metacognition, spectral theorems, printable Carbon biomechanics, CellGemma, MechGemma, and the 9 Sisters."),
    35: ("35-bicameral-operating-system-accessible-volume.pdf", None,
         "The Bicameral Operating System: A Semantic Coprocessor Paired With a Deterministic Environment",
         "November 2026",
         "Twenty-one-page combined implementation and measurement monograph pairing a semantic coprocessor with a deterministic GEM environment on a 963-token live pass."),
    36: ("36-nuclide-color-framework-v2.pdf", "36-nuclide-color-framework-v2.tex",
         "The Nuclide Color Framework v2: Centered Lyapunov Geometry, Perceptual Metamerism, and Spectral Grounding",
         "November 2026",
         "Seven-page geometric revision grounding 6D behavioral state trajectories in centered Lyapunov stability, perceptual metamerism, and empirical measurements."),
    37: ("37-llm-driven-digital-forensics-bvr-playbook.pdf", None,
         "LLM-Driven Digital Forensics: Blue Versus Red Adversarial Evidence-Driven Playbook",
         "November 2026",
         "Twenty-nine-page adversarial DFIR evaluation doctrine covering red-versus-blue refereeing, sealed ground truth, citation validation, and 12 forensic play cards."),
    38: ("38-rxvm-client-side-behavioral-vm-analysis.pdf", None,
         "RXVM: Reverse Engineering Client-Side Behavioral Virtual Machine Telemetry",
         "March 2026",
         "Twelve-page historical reverse-engineering study analyzing client-side bytecode virtual machine telemetry, closure slot architecture, and payload mechanics."),
    39: ("39-autonomy-framework-extended-march-2026.pdf", None,
         "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework",
         "March 2026",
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

PUBLIC_PORTFOLIO_REPOS = [
    ("Zoe (Desktop + Mobile 23 Zapps)", "Zoe", "Free · GPL-3.0",
     "32-model local AI workstation, Qwen4-35B-A3B daemon, Dorothy 3D Brain Observatory, plus Zoe Mobile for Android & iPhone/iPad (23 offline Zapps)."),
    ("Zoe Metacognition Gate", "zoe-metacog-gate", "Free · GPL-3.0",
     "Zero-dependency Python, C99, and Rust local-first uncertainty gate (17% -> 79% local $0 routing, 18.96x two-gear speedup, 27/27 tests)."),
    ("Research Papers (#01-#39)", "research-papers", "Open Archive",
     "All 39 PDFs, LaTeX sources, SHA-256/SHA-384 checksum manifests, 32-model router audit tables, and 30-task binary min-cut datasets."),
    ("SafeConvert (Android · iOS · Web)", "SafeConvert", "Free · Humanitarian",
     "Discreet personal-safety phone and web app masked as a zero-ad unit converter with zero internet permissions, SHA-256 proof vault, and BLE Help Beacon."),
    ("Graphics Environment Manager SDK", "graphics-environment-manager", "Open SDK",
     "Open native GTK/Cairo mathematical desktop SDK featuring calibrated stereo triangulation, cyclic perception fields, and Bayesian notebooks."),
    ("Maison Zoe Open Hardware", "maison-zoe-hardware", "Open Hardware CAD",
     "Unified open-hardware monorepo: assistive gentle-touch upper/lower-limb exoskeletons, binocular optics, modular wearable capsules, and smart sensing textiles."),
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
    ("CVE-2026-76420", "CVSS 9.0 Critical", True, "Cisco Secure FMC", "Peer impersonation",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76412", "CVSS 8.5 High", False, "Cisco Secure FMC", "Privilege escalation to root",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76413", "CVSS 8.5 High", False, "Cisco Secure FMC", "SSO token forgery",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76447", "CVSS 5.3 Medium", False, "Cisco ISE", "OCSP responder authentication bypass",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-multiauth-bypass-sgD2HbL4"),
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


def ext(href: str, text: str, cls: str = "") -> str:
    c = f' class="{cls}"' if cls else ""
    return f'<a{c} href="{esc(href)}" target="_blank" rel="noopener noreferrer">{text}</a>'


def ctx_link(ctx: Ctx, slug: str, text: str) -> str:
    return f'<a href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False) -> str:
    cls = "card card-featured" if featured else "card"
    return f'<div class="{cls}"><h3>{title}</h3><p>{body}</p>{extra}</div>'


def band(label: str, heading: str, desc: str, inner: str, hid: str) -> str:
    d = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (f'<section class="band" id="sec-{hid}" aria-labelledby="{hid}"><div class="band-head">'
            f'<p class="band-label">{label}</p><h2 id="{hid}">{heading}</h2>{d}</div>{inner}</section>')


def table(headers: list[str], rows: list[list[str]], label: str, stack: bool = True) -> str:
    th = "".join(f'<th scope="col">{h}</th>' for h in headers)
    body = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    cls = "cmp-table stack-table" if stack else "cmp-table"
    return (f'<div class="table-wrap"><table class="{cls}" aria-label="{esc(label)}">'
            f"<thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>")


def hero(eyebrow: str, h1: str, sub: str, ctas: str = "", jump_pills: list[tuple[str, str]] | None = None) -> str:
    row = f'<div class="cta-row">{ctas}</div>' if ctas else ""
    jumps = ""
    if jump_pills:
        pills = "".join(f'<a class="jump-pill" href="{href}">{lbl}</a>' for href, lbl in jump_pills)
        jumps = f'<div class="quick-jump" role="navigation" aria-label="On this page"><span class="quick-jump-label">Jump to:</span>{pills}</div>'
    return (f'<section class="hero"><div class="eyebrow"><span class="status-dot"></span>{eyebrow}</div>'
            f'<h1>{h1}</h1><p class="hero-sub">{sub}</p>{row}{jumps}</section>')


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}{icon}</a>'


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
        f'<div class="card-foot"><button type="button" class="{btn_cls}" data-select-product="{esc(pid)}">{btn_lbl}</button></div>'
        f'</div>'
    )


# ---------------------------------------------------------------------------
# 1. Home
# ---------------------------------------------------------------------------

def body_home(ctx: Ctx) -> str:
    out = [hero(
        "Nuclide Research &middot; Buy-Once Software, Creative OS, Phone Apps &amp; Open Science",
        "Software you own forever. Local AI that knows when to pause.",
        "Shop 6 perpetual offline tools and OS kits ($39 to $200, zero subscriptions), chat live with Zoe and download our desktop and phone apps for $0.00, or inspect all 39 research papers and raw benchmark logs.",
        btn(ctx, "ablation", "Explore Store ($39 - $200)", "btn-primary")
        + btn(ctx, "zoe", "Chat &amp; Download Free Apps ($0)", "btn-secondary")
        + btn(ctx, "research", "Read All 39 Papers", "btn-quiet"),
    )]

    pillars = '<div class="grid-3">' + "".join([
        card("01 &middot; Store: 6 Perpetual Tools &amp; OS Kits",
             "Buy once, own forever, teams and updates included: ABL∀TION + GEM ($200), CEROTTO DFIR ($149), CryptoGate Pro ($99), KEVLAR MCP Firewall ($79), Zoe Frontier OS ($59), and Fieldglass 4K Studio ($39).",
             f'<div class="card-foot">{btn(ctx, "ablation", "Shop Software &amp; Bundles", "btn-primary")}</div>',
             featured=True),
        card("02 &middot; Zoe &amp; Phone Apps ($0.00 Free)",
             "Chat live with Zoe right in your browser, download the 32-model Zoe Desktop workstation, or install Zoe Mobile (23 offline Zapps on Android &amp; iOS) and SafeConvert completely free.",
             f'<div class="card-foot">{btn(ctx, "zoe", "Chat with Zoe &amp; Get Free Apps", "btn-secondary")}</div>'),
        card("03 &middot; Research: 39 Papers &amp; GitHub Resume",
             "Read all 39 papers (#01-#39) with LaTeX sources, four 3-page visual discipline briefs, raw SHA-384 benchmark files, published failure traces, and our public GitHub engineering portfolio.",
             f'<div class="card-foot">{btn(ctx, "research", "Browse Research &amp; Portfolio", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("Start anywhere in 1 click", "Three clear rooms. Zero subscription traps.", "", pillars, "home-pillars"))

    lineup = '<div class="grid-3">' + "".join([
        card("ABL∀TION + GEM &middot; $200",
             "Reverse-engineer firmware and binaries across 37+ CPUs and 6 automotive ECUs in milliseconds while cutting paid AI reverse-engineering tokens by 91.26%. Adopted by Cisco PSIRT.",
             f'<div class="tag-list"><span class="tag">Perpetual &middot; Teams Included</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "View in Store ($200)", "btn-secondary")}</div>',
             featured=True),
        card("CEROTTO ($149) &amp; KEVLAR ($79)",
             "Pair KEVLAR (inline zero-trust MCP firewall that strips prompt injections and blocks credential leaks) with CEROTTO (1.18 MB handwritten C11 forensic recorder for AI agents and Linux hosts).",
             f'<div class="tag-list"><span class="tag">AI Defense &amp; C11 DFIR</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "View Security Tools", "btn-secondary")}</div>'),
        card("Zoe Frontier OS ($59) &amp; Mobile Apps",
             "Boot our pure-Python GEM 3.1 creative OS + 13-part 3D-printable cyberdeck kit ($59), turn 4K phone videos into SVGs with Fieldglass ($39), or grab Zoe Mobile &amp; SafeConvert free ($0).",
             f'<div class="tag-list"><span class="tag">OS + CAD + Android &amp; iOS</span></div><div class="card-foot mt-20">{btn(ctx, "ablation", "View OS &amp; Phone Apps", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("What we build", "Engineered from scratch. Offline by default.", "", lineup, "home-lineup"))

    latest = '<div class="grid-3">' + "".join([
        card("91.26% fewer paid tokens", "Across 30 stripped-binary tasks (Paper #26), local triage plus min-cut CFG slicing reduced cloud tokens from 16,255 to 1,217."),
        card("2.57x faster local gate", "Wall time on an 8-question local benchmark fell from 355.7 s to 138.2 s while local tokens dropped from 2,643 to 745."),
        card("0 wrong answers committed", "When local models disagreed on an unverified fact, the closed-loop gate abstained honestly rather than hallucinate."),
    ]) + "</div>"
    out.append(band("Verified numbers", "Every headline claim links to raw files.",
                    f'Inspect raw logs, checksum manifests, and negative results on the {ctx_link(ctx, "research", "Research")} page.',
                    latest, "home-latest"))

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">'
    for cve, cvss, crit, product, what, url in CVES:
        pill = "cvss-pill cvss-crit" if crit else "cvss-pill"
        proofs += (f'<a class="proof-card" href="{url}" target="_blank" rel="noopener noreferrer">'
                   f'<div class="proof-kicker"><span>{cve}</span><span class="{pill}">{cvss}</span></div>'
                   f'<p class="proof-title">{product}</p><p class="proof-meta">{what} &middot; Published Cisco PSIRT advisory</p></a>')
    proofs += "</div>"
    out.append(band("Field validation", "Adopted internally by Cisco PSIRT.",
                    "Coordinated vulnerability disclosures uncovered with ABL∀TION across enterprise security appliances (6 published CVEs up to CVSS 9.0 Critical).",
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
        "Instant card checkout via Stripe Hosted Checkout."
        if has_any_stripe
        else f"Generates an instant Order Reference + 1-click Stripe payment link &amp; invoice dispatch to {esc(sales_email)}."
    )

    out = [hero(
        "Nuclide Research Store &middot; Pay Once, Own Forever &middot; Zero Subscriptions",
        "Offline power tools you buy once and keep forever.",
        "Every product below runs locally on your hardware with zero cloud lock-in, zero telemetry, and zero annual seat renewals. Pick a single tool ($39 to $200) or save up to $176 with an automatic bundle.",
        '<a class="btn btn-primary" href="#ablation-store-checkout">Jump to Instant Checkout ' + ARROW + "</a>"
        + '<a class="btn btn-secondary" href="#sec-store-bundles">See Value Bundles (Save $176)</a>'
        + btn(ctx, "zoe", "Want Free Apps? Zoe &amp; SafeConvert are $0", "btn-quiet"),
        jump_pills=[
            ("#sec-store-bundles", "1. Value Bundles"),
            ("#sec-store-security", "2. Security & Forensics ($79-$200)"),
            ("#sec-store-os-apps", "3. Frontier OS & Phone Apps ($39-$59 + $0 Free)"),
            ("#ablation-store-checkout", "4. Order & Checkout"),
        ],
    )]

    # Band 1: High-converting Value Bundles
    bundles_html = '<div class="grid-2">' + "".join([
        '<div class="card product-card card-featured">'
        '<div class="product-top"><span class="tier-badge tier-badge-accent">BEST FOR SECURITY &amp; AI TEAMS &middot; SAVE $128</span>'
        '<span class="platform-pill">4 Private Repos + Signed Bundles</span></div>'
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
        '<span class="platform-pill">All 6 Private Repos + CAD + Apps</span></div>'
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

    # Band 2: Security, DFIR, Post-Quantum & MCP Firewall (4 cards in 2x2 grid)
    sec_cards = '<div class="grid-2">' + "".join(render_store_product_card(p) for p in STORE_SECURITY_PRODUCTS) + "</div>"
    out.append(band("Security, forensics &amp; AI defense", "Four battle-tested offline security engines.",
                    "Each purchase grants immediate private GitHub repository access plus a SHA-256 signed offline release archive for individuals and internal teams.",
                    sec_cards, "store-security"))

    # Band 3: Operating System, Hardware CAD & Phone Apps (2 commercial + 2 free showcase!)
    os_paid_cards = '<div class="grid-2">' + "".join(render_store_product_card(p) for p in STORE_OS_APP_PRODUCTS) + "</div>"
    free_apps_strip = '<div class="grid-2 mt-20">' + "".join([
        card("Zoe Mobile Companion (Android &amp; iOS &middot; $0.00 Free)",
             "Our 23-tool offline mobile companion for Google Pixel, Android Fold, iPhone, and iPad (Swift 6). Includes Ed25519/X25519 QR Pairing, Voronoi &amp; Lissajous 720p MP4 Studio, Trinity laptop deck, and Field Kit - 100% free forever with zero ads or tracking.",
             f'<div class="tag-list"><span class="tag">Android APK + iOS Swift 6 &middot; 50/50 Device Tests</span></div>'
             f'<div class="card-foot mt-20">{btn(ctx, "zoe", "Chat &amp; Download Zoe Free ($0)", "btn-secondary")}</div>'),
        card("SafeConvert Personal Safety App (Phone &amp; Web &middot; $0.00 Free)",
             "An everyday zero-ad offline Unit Converter on the surface; a discreet trauma-informed safety companion, SHA-256 local proof vault, and Bluetooth LE Help Beacon underneath. Zero internet permissions and $0.00 forever so no bank charge ever puts a user at risk.",
             f'<div class="tag-list"><span class="tag">Android &middot; iPhone/iPad &middot; Instant Browser PWA</span></div>'
             f'<div class="card-foot mt-20">{ext(f"{GH}/SafeConvert", "Get SafeConvert Free on GitHub ($0)", "btn btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("Operating system &amp; phone apps", "Our creative desktop OS, 4K phone studio, and free mobile companions.",
                    "Commercial creative tools ($39 and $59 perpetual) sit cleanly beside our free community and humanitarian phone apps ($0.00 forever).",
                    os_paid_cards + free_apps_strip, "store-os-apps"))

    # Band 4: Interactive Multi-Product Cart & Smart Checkout
    chips_html = "".join(
        f'<button type="button" class="cart-chip{" is-active" if p["id"] == "ablation" else ""}" '
        f'data-cart-toggle="{esc(str(p["id"]))}" aria-pressed="{"true" if p["id"] == "ablation" else "false"}">'
        f'<span>{esc(str(p["title"]))}</span><span class="cart-chip-price">${int(p["price"])}</span></button>'  # type: ignore[arg-type]
        for p in (STORE_SECURITY_PRODUCTS + STORE_OS_APP_PRODUCTS)
    )

    checkout_html = f"""<div id="ablation-store-checkout" class="checkout-panel" data-stripe-url="{esc(stripe_url)}" data-stripe-links="{esc(stripe_links_json)}" data-sales-email="{esc(sales_email)}">
  <div>
    <span class="tier-badge tier-badge-accent">INSTANT ORDER BUILDER &middot; AUTO-BUNDLE DISCOUNTS</span>
    <h3>Configure Your Perpetual Order</h3>
    <p class="band-desc mb-20">Click any combination of products below (or pick a quick preset). If your items cross a bundle threshold, we automatically cap your price at the lower bundle rate.</p>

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
      <label class="field-label" for="buyer-email">3. Delivery &amp; Receipt Email</label>
      <input id="buyer-email" class="text-input" type="email" placeholder="you@company.com" autocomplete="email">
    </div>

    <div class="field-group mb-0">
      <label class="field-label" for="buyer-github">4. GitHub Username or Organization (For Private Repo Access)</label>
      <input id="buyer-github" class="text-input" type="text" placeholder="your-github-handle">
    </div>
  </div>

  <div class="quote-summary" aria-label="Order summary">
    <div class="summary-row"><span>Selected Package</span><strong id="summary-product">ABL∀TION + GEM</strong></div>
    <div class="summary-row"><span>License Type</span><strong id="summary-scope">Team Perpetual (Unlimited Internal Seats)</strong></div>
    <div class="summary-row"><span>Future Updates</span><strong>Included ($0 renewals)</strong></div>
    <div class="summary-row"><span>Fulfillment</span><strong>Private GitHub Repo(s) + Signed Bundle</strong></div>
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
        ["Complete All-Access Vault", "$449 one-time (Save $176)", "All internal seats included", "Unlocks all 6 commercial products and private repositories above"],
        ["Zoe (Desktop + Mobile) &amp; SafeConvert", "$0.00 free forever", "Open source (GPL-3.0 / Free)", "32-model local AI, 23 mobile Zapps, 3D Brain Observatory &amp; safety app"],
    ]
    out.append(band("Transparent catalog", "Every product, price, and free boundary in one table.",
                    "No hidden tiers, no cloud seat telemetry, and no surprise renewals.",
                    table(["Product", "One-Time Price", "Seat &amp; Renewal Policy", "What You Get"], cmp_rows, "Full Nuclide Research catalog"),
                    "store-catalog"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 3. Research (/research, /projects)
# ---------------------------------------------------------------------------

def body_research(ctx: Ctx) -> str:
    out = [hero(
        "39 Papers &middot; 4 Visual Briefs &middot; Public GitHub Portfolio &middot; SHA-384 Sealed",
        "Open research papers, raw benchmarks, and engineering portfolio.",
        "Every manuscript, LaTeX source, failure trace, and public codebase from our GitHub portfolio is organized below with plain-English notes explaining what each work proves and where its limits sit.",
        ext(f"{GH}/research-papers", f"Open research-papers on GitHub {ARROW}", "btn btn-primary")
        + ext(PAPER26_EVIDENCE, "Paper #26 SHA-384 Dataset", "btn btn-secondary")
        + btn(ctx, "ablation", "Visit Commercial Store", "btn-quiet"),
        jump_pills=[
            ("#sec-research-start", "Start Here (3 Visual Reads)"),
            ("#sec-papers-group-1", "All 39 Papers (#01-#39)"),
            ("#sec-research-repos", "Public GitHub Portfolio"),
            ("#sec-research-evidence", "Benchmarks & Failure Logs"),
        ],
    )]

    starters = '<div class="grid-3">' + "".join([
        card("1. Paper #26 &middot; 91.26% Binary Token Cut",
             "See how local triage plus Edmonds-Karp control-flow min-cut slicing trims paid cloud tokens from 16,255 down to 1,217 across 30 stripped-binary tasks.",
             f'<div class="card-foot">{ext(f"{PAPERS_BLOB}/26-qwen4-whitebox-equation-partitioning.pdf", "Read Paper #26 (PDF)", "btn btn-primary")}</div>',
             featured=True),
        card("2. Paper #23 &middot; 3-Page AI Visual Brief",
             "Why 150,000-token vocabularies corrupt raw Shannon entropy with tail noise - and how closed-loop metacognition raises free local routing from 17% to 79%.",
             f'<div class="card-foot">{ext(f"{PAPERS_BLOB}/23-shannon-entropy-ai-edition.pdf", "Read 3-Page AI Brief (PDF)", "btn btn-secondary")}</div>'),
        card("3. Paper #25 &middot; 3-Page Systems Brief",
             "Inside the zero-dependency Python, C99, and Rust local gate achieving 18.96x two-gear telemetry speedup on commodity 32 GiB laptops.",
             f'<div class="card-foot">{ext(f"{PAPERS_BLOB}/25-shannon-entropy-technology-edition.pdf", "Read 3-Page Systems Brief (PDF)", "btn btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("New here?", "Three fast reads that explain the core math and systems.", "", starters, "research-start"))

    for i, (name, desc, nums) in enumerate(PAPER_GROUPS):
        rows = []
        for n in nums:
            pdf_f, tex_f, title, date, note = PAPERS[n]
            links = ext(f"{PAPERS_BLOB}/{pdf_f}", esc(title)) + (f" &middot; {ext(f'{SOURCES_BLOB}/{tex_f}', 'LaTeX')}" if tex_f else "")
            if n == 26:
                links += " &middot; " + ext(PAPER26_EVIDENCE, "SHA-384 Dataset")
            rows.append([f"#{n:02d}", links, date, esc(note)])
        out.append(band(f"Collection {i + 1}", name, desc,
                        table(["No.", "Paper (PDF &amp; LaTeX)", "Date", "Scope &amp; Verification Note"], rows, name),
                        f"papers-group-{i + 1}"))

    repo_cards = '<div class="grid-2">'
    for name, slug, badge_txt, desc in PUBLIC_PORTFOLIO_REPOS:
        tag = f'<div class="tag-list"><span class="tag">{esc(badge_txt)}</span></div>'
        foot = f'<div class="card-foot">{ext(f"{GH}/{slug}", f"Open {slug} on GitHub", "btn btn-quiet")}</div>'
        repo_cards += card(esc(name), esc(desc), tag + foot, featured=(slug in {"Zoe", "zoe-metacog-gate"}))
    repo_cards += "</div>"
    out.append(band("Public GitHub portfolio &amp; open codebases", "Open-source AI, mobile safety, stereo geometry, and assistive hardware.",
                    f'Our commercial products (ABL∀TION, CEROTTO, CryptoGate Pro, KEVLAR, Zoe Frontier OS, and Fieldglass) are maintained in private repositories and licensed via the {ctx_link(ctx, "ablation", "Store")}; all public flagship repositories below are 100% open.',
                    repo_cards, "research-repos"))

    part_tbl = table(["Benchmark Slice", "Unpartitioned Cloud Baseline", "Zoe + Min-Cut Partition", "Verified Outcome"],
                     [list(r) for r in PARTITION_ROWS], "Paper 26 binary reverse-engineering partition benchmark")
    gate_tbl = table(["Measure", "Before", "After", "Note"], [list(r) for r in GATE_ROWS], "Metacognition gate benchmark")
    router_tbl = table(["Routing policy", "Handled locally", "Unsafe wrong commits", "Exact route match"],
                       [list(r) for r in ROUTER_ROWS], "100-prompt routing benchmark")
    traces_tbl = table(["Trace", "What happened"],
                       [[ext(f"{GATE_BLOB}/traces/{f}", esc(f)), esc(d)] for f, d in TRACES], "Live traces")
    verify_cmd = "git clone https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate && cd zoe-metacog-gate/evidence/2026-12-11 && sha256sum -c SHA256SUMS"
    verify_box = (f'<div class="cmd-card mt-20"><code class="cmd-code">{esc(verify_cmd)}</code>'
                  f'<button type="button" class="btn btn-secondary" data-copy-target="{esc(verify_cmd)}">Copy Command</button></div>')
    out.append(band("Measured benchmarks &amp; published failure logs", "Every figure backed by SHA-256 and SHA-384 files.",
                    f'Raw logs: {ext(PAPER26_EVIDENCE, "Paper #26 SHA-384 dataset")}, '
                    f'{ext(f"{GATE_BLOB}/benchmarks/bench_baseline.json", "bench_baseline.json")}, and '
                    f'{ext(f"{GATE_BLOB}/benchmarks/bench_after.json", "bench_after.json")}.',
                    part_tbl + '<div class="mt-20"></div>' + gate_tbl + '<div class="mt-20"></div>' + router_tbl + '<div class="mt-20"></div>' + traces_tbl + verify_box,
                    "research-evidence"))

    out.append(band("Scientific scope boundary", "Measurement is not proof of sentience or clinical efficacy.",
                    "Forecast-breadth metrics quantify token candidate dispersion; they do not establish machine consciousness, general intelligence, or clinical validity. Historical disclosures are preserved verbatim for provenance.",
                    "", "research-scope"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 4. Zoe & Free Mobile Apps (/zoe, /download)
# ---------------------------------------------------------------------------

def body_zoe(ctx: Ctx) -> str:
    out = [hero(
        "Zoe &amp; Community Mobile Apps &middot; 100% Free Forever ($0.00 &middot; GPL-3.0)",
        "Chat with Zoe live, or download Zoe for desktop and phone free.",
        "Zoe is Nuclide Research's collaborative local-first AI partner. Talk with Zoe right in your browser below, launch the interactive 3D Brain Observatory, or download Zoe Desktop, Zoe Mobile (23 built-in offline Zapps for Android &amp; iOS), and SafeConvert for $0.00.",
        '<a class="btn btn-primary" href="#zoe-chat-studio">Chat with Zoe Now ' + ARROW + "</a>"
        + ext(f"{GH}/Zoe/archive/refs/heads/main.zip", "Download Zoe Free (.zip)", "btn btn-secondary")
        + ext(DOROTHY_LIVE, "Open 3D Brain Observatory", "btn btn-quiet"),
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
    <button type="button" class="chip-btn" data-zoe-prompt="How do I download Zoe Desktop and Zoe Mobile (23 Zapps) for free?">Download Zoe Desktop &amp; Mobile ($0)</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Tell me about the phone apps and Zoe Frontier OS.">Frontier OS &amp; Phone Apps</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Compare ABLATION ($200), CEROTTO ($149), CryptoGate ($99), and KEVLAR ($79).">Compare Store Security Tools</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Why does Shannon entropy fail on 150,000-token vocabularies?">150k-token Shannon entropy bug</button>
    <button type="button" class="chip-btn" data-zoe-prompt="How does Zoe cut paid cloud tokens by 91.26% on binary reverse engineering?">91.26% token reduction</button>
    <button type="button" class="chip-btn" data-zoe-prompt="Tell me about the Dorothy 3D Brain Observatory.">Dorothy 3D Brain Observatory</button>
  </div>

  <div id="zoe-chat-log" class="chat-log" aria-live="polite">
    <div class="chat-msg chat-msg-zoe">
      <div class="chat-msg-head">Zoe &middot; READY ($0.00 FREE &middot; advisory_only=True)</div>
      <p class="chat-msg-body">Hello! I am Zoe, Nuclide Research's free open-source partner. Ask me about downloading Zoe Desktop or Zoe Mobile (23 offline Zapps on Android &amp; iOS), SafeConvert ($0), Papers #01-#39, the 3D Brain Observatory, or which perpetual tool in our Store fits your workflow.</p>
    </div>
  </div>

  <div class="chat-compose">
    <label class="sr-offscreen" for="zoe-chat-input">Ask Zoe a question</label>
    <input id="zoe-chat-input" class="text-input" type="text" placeholder="Ask Zoe about free downloads, phone apps, Papers #01-#39, Frontier OS, or Store tools...">
    <button type="button" id="zoe-chat-send" class="btn btn-primary">Send to Zoe</button>
  </div>
</div>"""
    out.append(band("Interactive browser co-pilot", "Talk with Zoe right here ($0.00).",
                    "Runs instantly in your browser with zero API keys. Running Zoe locally on port 8088? Click Connect Local Zoe to route messages straight to your local Qwen4-35B-A3B model.",
                    chat_html, "zoe-live-chat"))

    dl_cards = '<div class="grid-2">' + "".join([
        card("Zoe Desktop Workstation &amp; 32-Model Router ($0.00 Free)",
             "Full 32-model pure-stdlib router, Qwen4-35B-A3B systemd provisioner (tuned for 32 GiB RAM laptops), 130-entry 3D Brain Co-Pilot, and voice/cinema companions under GPL-3.0.",
             f'<div class="card-foot">{ext(f"{GH}/Zoe/archive/refs/heads/main.zip", "Download Zoe Desktop (.zip) - Free", "btn btn-primary")}'
             f'{ext(f"{GH}/Zoe/archive/refs/heads/main.tar.gz", "Download Zoe (.tar.gz)", "btn btn-secondary")}</div>',
             featured=True),
        card("Zoe Mobile Companion: 23 Built-In Zapps ($0.00 Free)",
             "Native Android (verified 50/50 instrumentation tests on Google Pixel 7) and Apple Swift 6 (iPhone, iPad, Fold) source &amp; builds inside mobile/: Ed25519 QR Pairing, Voronoi &amp; Lissajous 720p MP4 maker, Trinity bridge, and 8 Field Kit tools.",
             f'<div class="card-foot">{ext(f"{GH}/Zoe/tree/main/mobile", "Open Zoe Mobile (Android & iOS) on GitHub", "btn btn-secondary")}'
             f'{ext(f"{GH}/Zoe/blob/main/mobile/ZAPPS.md", "Read 23-Tool Zapps Guide", "btn btn-quiet")}</div>',
             featured=True),
        card("SafeConvert Personal Safety Phone &amp; Web App ($0.00 Free)",
             "Standalone Android package (2.6 MB, zero INTERNET permission), Apple Xcode project, and instant browser web app: clean unit converter cover with discreet trauma-informed guide, SHA-256 proof vault, and BLE Help Beacon.",
             f'<div class="card-foot">{ext(f"{GH}/SafeConvert", "Download SafeConvert Free on GitHub", "btn btn-secondary")}</div>'),
        card("Dorothy 3D Brain Observatory &amp; Metacognition Gate ($0.00 Free)",
             "Explore 112,001-vertex MNI152 cortical and CIT168 deep-nuclei 3D meshes live in WebGL, or embed our zero-dependency Python/C99/Rust uncertainty gate into your own local LLM pipeline.",
             f'<div class="card-foot">{ext(DOROTHY_LIVE, "Launch 3D Brain in Browser", "btn btn-secondary")}'
             f'{ext(f"{GH}/zoe-metacog-gate/archive/refs/heads/main.zip", "Download Metacog Gate (.zip)", "btn btn-quiet")}</div>'),
    ]) + "</div>"

    quick_cmd = "git clone https://github.com/Nicholas-Michael-Kloster/Zoe.git && cd Zoe && python3 desktop/zoe_desktop.py"
    cmd_box = (
        '<div class="cmd-card mt-20">'
        f'<code class="cmd-code">{esc(quick_cmd)}</code>'
        f'<button type="button" class="btn btn-secondary" data-copy-target="{esc(quick_cmd)}">Copy Command</button>'
        "</div>"
    )
    out.append(band("Free desktop &amp; mobile downloads", "Download free ($0.00, zero ads, zero tracking, zero account).",
                    "Clone via Git or grab a direct archive below.",
                    dl_cards + cmd_box, "zoe-free-download"))
    return "\n".join(out)


# ---------------------------------------------------------------------------
# 5. Evidence (/evidence) & 6. About (/about, /capabilities)
# ---------------------------------------------------------------------------

def body_evidence(ctx: Ctx) -> str:
    out = [hero(
        "Raw logs &middot; Failures included &middot; SHA-256 &amp; SHA-384 sealed",
        "Measured evidence and benchmarks.",
        "Every quantitative claim on nuclide-research.com comes from downloadable files in public GitHub repositories, including negative experiments that were reverted.",
        ext(PAPER26_EVIDENCE, f"Paper #26 SHA-384 Dataset {ARROW}", "btn btn-primary")
        + ext(GATE_EVIDENCE, "Metacognition Gate Logs", "btn btn-secondary"),
    )]

    part_tbl = table(["Benchmark Slice", "Unpartitioned Cloud Baseline", "Zoe + Min-Cut Partition", "Verified Outcome"],
                     [list(r) for r in PARTITION_ROWS], "Paper 26 binary reverse-engineering partition benchmark")
    out.append(band("Paper #26 &middot; 2026-12-13", "91.26% fewer paid tokens across 30 stripped-binary tasks.",
                    f'Public dataset: {ext(PAPER26_EVIDENCE, "research-papers/evidence/26-qwen4-whitebox-equation-partitioning")} '
                    f'and {ext(f"{PAPERS_BLOB}/26-qwen4-whitebox-equation-partitioning.pdf", "Paper #26 PDF")}.',
                    part_tbl, "ev-partition"))

    gate = table(["Measure", "Before", "After", "Note"], [list(r) for r in GATE_ROWS], "Metacognition gate benchmark")
    out.append(band("Metacognition gate &middot; 2026-12-11", "Same 8 questions, before and after the speed work.",
                    f'Source files: {ext(f"{GATE_BLOB}/benchmarks/bench_baseline.json", "bench_baseline.json")} and '
                    f'{ext(f"{GATE_BLOB}/benchmarks/bench_after.json", "bench_after.json")}. Four local models on laptop hardware, zero cloud calls.',
                    gate, "ev-gate"))

    spec = table(["Setting", "Throughput", "Outcome"], [list(r) for r in SPEC_ROWS], "Speculative decoding")
    out.append(band("Speculative decoding", "A small draft model helps only when it is cautious.",
                    "A 0.5B model proposes tokens and a 3B model checks them on integrated graphics. All three logs are retained.",
                    spec, "ev-spec"))

    router = table(["Routing policy", "Handled locally", "Unsafe wrong commits", "Exact route match"],
                   [list(r) for r in ROUTER_ROWS], "100-prompt routing benchmark")
    out.append(band("Routing benchmark &middot; 100 prompts", "79% handled locally at $0 with fewer unsafe commits.",
                    f'80 live queries on Qwen2.5-0.5B. Source: {ext(f"{GH}/Zoe/blob/main/scripts/metacog_gate/benchmark_100_prompts_summary.json", "benchmark_100_prompts_summary.json")}.',
                    router, "ev-router"))

    traces = table(["Trace", "What happened"],
                   [[ext(f"{GATE_BLOB}/traces/{f}", esc(f)), esc(d)] for f, d in TRACES],
                   "Live traces")
    out.append(band("Published traces &amp; failures", "Six live runs, including two failures that drove architecture fixes.",
                    "Failed runs remain in the public evidence directory permanently.", traces, "ev-traces"))

    verify_cmd = "git clone https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate && cd zoe-metacog-gate/evidence/2026-12-11 && sha256sum -c SHA256SUMS"
    verify = (f'<div class="cmd-card"><code class="cmd-code">{esc(verify_cmd)}</code>'
              f'<button type="button" class="btn btn-secondary" data-copy-target="{esc(verify_cmd)}">Copy Command</button></div>')
    out.append(band("Independent verification", "Verify the cryptographic checksums yourself.",
                    "Every evidence file is listed in SHA256SUMS or VERIFICATION_MANIFEST.json.", verify, "ev-verify"))
    return "\n".join(out)


def body_about(ctx: Ctx) -> str:
    out = [hero(
        "About Nuclide Research",
        "Perpetual software. Open proofs. Clear boundaries.",
        "Nuclide Research is an independent intelligence, AI metacognition, creative computing, and binary security lab founded by Nicholas Michael Kloster.",
        btn(ctx, "ablation", "Explore Store ($39 - $200)", "btn-primary")
        + btn(ctx, "zoe", "Get Free Zoe &amp; Mobile Apps ($0)", "btn-secondary")
        + ext(GH, "GitHub Engineering Portfolio", "btn btn-quiet"),
    )]
    principles = '<div class="grid-2">' + "".join([
        card("Buy once, own forever", "Commercial tools (ABL∀TION + GEM, CEROTTO + GEM, CryptoGate Pro, KEVLAR, Zoe Frontier OS, and Fieldglass Studio) are sold as flat one-time perpetual licenses ($39 to $200, or $449 for all 6) with zero subscriptions."),
        card("Community &amp; safety tools stay $0.00", "Zoe Desktop, Zoe Mobile (23 offline Zapps), SafeConvert, our 3D Brain Observatory, and all 39 research papers remain permanently free and open source."),
        card("Numbers come from files, failures included", "Every benchmark figure on this site links to raw logs and SHA-256/SHA-384 manifests in public GitHub repositories, alongside negative results that were reverted."),
        card("Computational research boundary", "All AI outputs are advisory. Nothing on this site is medical, legal, or clinical guidance, and biological or biomechanical models require independent wet-lab validation."),
    ]) + "</div>"
    out.append(band("Operating principles", "How Nuclide Research works.", "", principles, "about-principles"))
    limits = '<div class="grid-2">' + "".join([
        card("What we never claim", "No claims of machine sentience, clinical cures, unbreakable experimental ciphers, or human-level general intelligence. Measuring forecast uncertainty is engineering, not consciousness."),
        card("Direct contact &amp; licensing support",
             f'Perpetual software orders, bundle quotes, team invoices, and research inquiries: <a href="mailto:{CONTACT}" target="_blank" rel="noopener noreferrer">{CONTACT}</a>.'),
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
    links += ext(GH, "GitHub Portfolio")
    return ('<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
            f'      <div class="footer-brand">{emblem("footer-emblem", 24)}<span><strong>Nuclide Research</strong> &middot; '
            f'<a href="mailto:{CONTACT}" target="_blank" rel="noopener noreferrer">{CONTACT}</a></span></div>\n'
            f'      <div class="footer-links">{links}</div>\n    </div>\n'
            '    <p class="legal-note">Independent computational research, creative operating systems, and binary security software. Advisory outputs only; not medical, legal, or clinical guidance. '
            'Zoe and SafeConvert are free ($0.00); ABL∀TION, CEROTTO, CryptoGate Pro, KEVLAR, Zoe Frontier OS, and Fieldglass are one-time perpetual commercial licenses.</p>\n  </div>\n</footer>')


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
            f'  <script src="{up}assets/nuclide-app.js" defer></script>\n</head>\n')
    return (head + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n' + header(ctx, active_nav) +
            '\n  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + "\n  </main>\n" + footer(ctx) + "\n</body>\n</html>\n")


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};:,>])\s*", r"\1", css)
    return css.replace("background:#070709;", "background: #070709;").strip()


def render_embed(slug: str, active_nav: str, title: str, desc: str, css: str, js: str, with_nav: bool) -> str:
    ctx = Ctx("embed", 0)
    nav = header(ctx, active_nav) + "\n" if with_nav else ""
    foot = footer(ctx) if with_nav else ""
    canon = f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
    return ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" + head_common(title, desc, EMBED_CSP) +
            f'  <link rel="canonical" href="{canon}">\n'
            f"  <style>{css}</style>\n</head>\n<body>\n{nav}"
            '  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + f"\n  </main>\n{foot}\n  <script>{js}</script>\n</body>\n</html>\n")


def write_sitemap(today: str) -> None:
    primary_slugs = ["home", "store", "ablation", "research", "zoe", "evidence", "about"]
    urls = []
    for slug in primary_slugs:
        loc = "https://nuclide-research.com/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug in {"home", "store", "ablation", "zoe"} else "0.90"
        urls.append(f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
                    f"    <changefreq>weekly</changefreq>\n    <priority>{pri}</priority>\n  </url>")
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")


def build_portals(portals: Path) -> list[Path]:
    css = minify_css((REPO_ROOT / "luxury.css").read_text(encoding="utf-8"))
    js = (REPO_ROOT / "assets" / "nuclide-app.js").read_text(encoding="utf-8")
    written: list[Path] = []
    for sub, nav in (("pages", True), ("google-sites-fullpage", False)):
        (portals / sub).mkdir(parents=True, exist_ok=True)
        for slug, _p, active_nav, title, desc in PAGES:
            fp = portals / sub / f"{slug}.html"
            fp.write_text(render_embed(slug, active_nav, title, desc, css, js, nav), encoding="utf-8")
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
            print(f"embed {fp}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
