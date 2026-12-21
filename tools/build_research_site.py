#!/usr/bin/env python3
"""Build the v51 Nuclide Research - Digital Research GEM OS Master Portfolio of Nicholas Michael Kloster.

Pure Python 3 standard library (+ auto-extracted `gem_icons_data.py`).
Generates all 12 static HTML routes and `sitemap.xml` with:
  - Authentic 1985-1988 Digital Research GEM AES/VDI window chrome, pull-down menus, and DESKHI.ICN icons
  - Real DRI GEM WOFF2 fonts (`8X16.FUL`, `sanserif.psf`, `roman.psf`, `viewmax.psf`)
  - 3-way live GEM Hardware Monitor switcher (PC GEM/3 EGA Teal, Atari ST SM124 1-Bit Mono, Phosphor CRT Dark)
  - Complete Principal Portfolio of Nicholas Michael Kloster + all 5 social media accounts
  - All 129 repositories & suites (34 public GitHub repos + 95 Google Drive & workstation vaults)
  - Complete AI & LLM Infrastructure Exposure Atlas (33 categories, 111 platforms, 12 full Wires, 515 field reports)
  - All 39 monographs (#01-#39), 17 equations + live evaluators + SVG waterlines, ABLATION 39-ISA + 6-layer stack,
    Zoe + 9-Sister live Honeycomb router + Dorothy 3D Brain + Lab Redaction, and 26 screenshots.
  - Zero items for sale, zero external CDNs, zero inline styles/scripts, strict CSP, and 7 constitutional invariants.
"""

from __future__ import annotations

import argparse
import datetime
import html
import json
import math
from pathlib import Path
import sys

TOOLS_DIR = Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

from gem_icons_data import GEM_ICONS  # noqa: E402

REPO_ROOT = TOOLS_DIR.parent
LIVE_BASE = "https://nuclide-research.com"
CANON_WWW = "https://www.nuclide-research.com"
PAPERS_ORIGIN = "https://papers.nuclide-research.com"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"
CONTACT = "ablation@nuclide-research.com"
CONTACT_ZOE = "zoe@nuclide-research.com"

AI_CRAWLER_AGENTS = (
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Applebot-Extended",
)

CONSTITUTIONAL = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)
REPO_CSP = (
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; "
    "font-src 'self' data:; media-src 'self' blob: data: https://*.trycloudflare.com https://zoe-api.nuclide-research.com; "
    "connect-src 'self' https://api.github.com https://*.trycloudflare.com https://zoe-api.nuclide-research.com; "
    "object-src 'none'; base-uri 'self'; form-action 'self';"
)

# 9 primary visible navigation tabs matching Google Sites top navigation
NAV_ITEMS = [
    ("home", "Desktop"),
    ("portfolio", "Portfolio"),
    ("projects", "Software"),
    ("ai-infra", "AI/LLM Infra"),
    ("ablation", "Ablation"),
    ("zoe", "Zoe"),
    ("research", "39 Papers"),
    ("equations", "17 Equations"),
    ("about", "Social & About"),
]

# All 12 GEM Desktop Drives (GEM:\ plus A: through K:)
GEM_DRIVES = [
    ("home", "GEM:\\", "DESKTOP.SYS", "hdd", "Master Desktop"),
    ("portfolio", "A:\\", "PORTFOLIO.APP", "floppy35", "CV & 6 CVEs"),
    ("projects", "B:\\", "SOFTWARE.DIR", "folder_docs", "144 Programs"),
    ("ai-infra", "C:\\", "AI_INFRA.APP", "terminal", "515 Findings"),
    ("ablation", "D:\\", "ABLATION.PRG", "cfg", "39-ISA & Updates"),
    ("zoe", "E:\\", "ZOE_9SIS.APP", "draw", "9 Sisters & Brain"),
    ("research", "F:\\", "39_PAPERS.DIR", "library", "39 Monographs"),
    ("equations", "G:\\", "17_EQUAT.PRG", "idea", "Live Math Lab"),
    ("evidence", "H:\\", "EVIDENCE.DOC", "sheet", "Proofs & Decks"),
    ("capabilities", "I:\\", "39_ISA_HW.SYS", "matrix", "ISA & Open CAD"),
    ("about", "J:\\", "SOCIALS.ACC", "comms", "Social & GEM"),
    ("certifications", "K:\\", "CERTS.DIR", "library", "126+ Certs & DC3"),
]

DRIVE_PUBLIC_FOLDER_URL = "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH"

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nicholas Michael Kloster | GEM OS Master Portfolio | Nuclide Research",
        "Digital Research GEM OS Master Portfolio of Nicholas Michael Kloster: 6 CVEs, CISA ICS advisory, 144 downloadable Programs & Software (including BARE, aimap, ABLATION, Zoe), dated Ablation Updates, 515 AI/LLM findings, 39 monographs, and 17 equations.",
    ),
    (
        "portfolio",
        "portfolio/index.html",
        "portfolio",
        "Nicholas Michael Kloster | Principal Security, Binary & AI Systems Portfolio",
        "Principal engineering portfolio of Nicholas Michael Kloster: 6 assigned CVEs (up to CVSS 9.0 Critical), CISA ICSA-25-140-11, 4 Cisco hardening credits, U.S. Army SSG combat record, SafeConvert, and recruiter dossier builder.",
    ),
    (
        "projects",
        "projects/index.html",
        "projects",
        "All 144 Programs & Software (Direct Google Drive Downloads) | Nuclide Research",
        "Searchable Programs & Software directory with on-site inspection and direct Google Drive .zip downloads across all 144 Nuclide Research programs (including BARE, aimap, ABLATION, Zoe, KEVLAR, CEROTTO, Visor Suite), Security OS simulator, and 26 screenshots.",
    ),
    (
        "ai-infra",
        "ai-infra/index.html",
        "ai-infra",
        "AI & LLM Infrastructure Exposure Atlas, 12 Wires & 515 Findings | Nuclide Research",
        "Complete 33-category, 111-platform AI and LLM infrastructure exposure atlas, 12 full-length Nuclide Wires stories, and 515 searchable field reports and population surveys.",
    ),
    (
        "ablation",
        "ablation/index.html",
        "ablation",
        "ABLATION + GEM: 39-ISA Static Parity & 6-Layer Cyber-Physical Stack",
        "ABLATION + GEM 39-ISA and container parity tree, Edmonds-Karp CFG min-cut slicing (91.26% token reduction), interactive 6-layer cyber-physical stack explorer, and 646/646 verified tests.",
    ),
    (
        "zoe",
        "zoe/index.html",
        "zoe",
        "Zoe, Live 9-Sister Honeycomb Router & Dorothy 3D Brain | Nuclide Research",
        "Interactive 9-Sister Honeycomb hex map with live 0-token council mission router, Dorothy 3D Brain Observatory gallery, GEM OS overviews, and local browser lab redaction demo.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "39 Research Monographs (#01-#39) | Nicholas Michael Kloster | Nuclide Research",
        "Searchable open archive of all 39 Nuclide Research monographs (#01-#39) with topic filters, BibTeX citation copy, and direct GitHub PDF links.",
    ),
    (
        "equations",
        "equations/index.html",
        "equations",
        "17 Unified Equations & Interactive GEM Math Lab | Nuclide Research",
        "All 17 Kloster Accessible Volume, Spectral Filtration, Bandpass KKT, Poetic Resonance, Autonomy, Consensus, and 6D Behavioral Color equations with live SVG waterline evaluators.",
    ),
    (
        "evidence",
        "evidence/index.html",
        "ablation",
        "4 Flagship Cyber-Physical Case Studies & Benchmarks | Nuclide Research",
        "Four deep-dive cyber-physical reverse-engineering case studies (646/646 tests), zoe-metacog-gate benchmarks, preserved negative controls, and SHA-384 Merkle verification.",
    ),
    (
        "capabilities",
        "capabilities/index.html",
        "projects",
        "39-ISA Binary Matrix, Open Hardware CAD & 0-ULP Kernels | Nuclide Research",
        "Complete 39-ISA and container parity matrix, 0-ULP 6-runtime reference kernels, SafeConvert offline safety utility, and maison-zoe-hardware open assistive CAD kits.",
    ),
    (
        "about",
        "about/index.html",
        "about",
        "Social Media Accounts, Public Repositories & GEM Philosophy | Nuclide Research",
        "Verified social media accounts of Nicholas Michael Kloster (@Nicholas-Michael-Kloster, @nicholasplus, @zellkernel, @nuclideresearch, @creative.intel), all 34 public GitHub repos, and GEM VDI governance.",
    ),
    (
        "certifications",
        "certifications/index.html",
        "portfolio",
        "Certifications, DoD DC3, CISA, FEMA EMI & TEEX Archive | Nicholas Michael Kloster | Nuclide Research",
        "Complete verified credentials archive of Nicholas Michael Kloster: 62 completed DoD DC3 courses (109 transcript rows, 56 scored 100), 17 CISA/INL ICS, 22 FEMA EMI (6.90 CEUs), 6 certified TEEX, DCSA/CDSE, DAU, CompTIA Network+, and U.S. Army SSG military education.",
    ),
]

SOCIAL_PROFILES = [
    ("GitHub", "@Nicholas-Michael-Kloster", "https://github.com/Nicholas-Michael-Kloster", "34 Public Repositories (16 Active + 18 Reference Archives)"),
    ("X (Twitter)", "@nicholasplus", "https://x.com/nicholasplus", "Live vulnerability research, binary dissection & GEM OS updates"),
    ("Medium", "@zellkernel", "https://medium.com/@zellkernel", "Long-form AI tool-protocol security, agent isolation & engineering essays"),
    ("Instagram", "@nuclideresearch", "https://www.instagram.com/nuclideresearch/", "Visual plates, 3D neuroanatomy renders, hardware CAD & GEM typography"),
    ("TikTok", "@creative.intel", "https://www.tiktok.com/@creative.intel", "Short-form Creative Intelligence, local voice & retro workstation demos"),
]

MONO_NON_AFFILIATION_NOTICE = (
    "Independent reverse-engineering validation performed on publicly archived open detector "
    "and accelerator artifacts; not affiliated with, sponsored by, or endorsed by CERN."
)

PAPERS_BASE = "https://github.com/Nicholas-Michael-Kloster/research-papers/blob/main/papers/"

MONOGRAPHS = [
    ("01", "Autonomy as a Scalar Measure of Alignment Constraint", "March 2026", "foundations",
     "Original thresholded output-space formulation introducing Accessible Volume A_tau(p) and behavioral freedom under alignment constraint.",
     "01-autonomy-march-2026.pdf"),
    ("02", "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade", "March 2026", "foundations",
     "Ambiguity front-loading, context anchoring, compliance cascade hypothesis, authorization predicates, and retrospective case study.",
     "02-ambiguity-autonomy-compliance-cascade.pdf"),
    ("03", "Constraint Is Freedom", "March 2026", "foundations",
     "Functional constraint, threshold geometry, cascade seed cost, trajectory monitoring, and sonification.",
     "03-constraint-is-freedom.pdf"),
    ("04", "The Significance of Accessible Volume", "November 2026", "foundations",
     "Original equation, model measurements, XLNet, cross-model evidence, BioBERT, Zoe integration, and audit material.",
     "04-accessible-volume-significance.pdf"),
    ("05", "Accessible Volume Beyond the Next Token", "November 2026", "foundations",
     "Rhythm, reversal, HOP, multi-horizon continuations, Q-volume, mirrored observation, and the master protocol.",
     "05-accessible-volume-beyond-next-token.pdf"),
    ("06", "Zoe: A Native GEM for Living Geometry and Inspectable Futures", "November 2026", "foundations",
     "Native architecture, Bayesian memory, geometry, forecasts, Q-volume, and scoped verification.",
     "06-zoe-native-gem.pdf"),
    ("07", "Zoe for Everyone", "November 2026", "foundations",
     "Accessible narrative guide to Zoe, its creative environment, experiments, and reproducible evidence.",
     "07-zoe-for-everyone.pdf"),
    ("08", "Zoe + Autonomy: The Complete Measurement-Action Equation", "November 2026", "foundations",
     "Focused 15-page explanation of internal self-government, epistemic firewalls, and cascade visualization.",
     "08-zoe-plus-autonomy-focused.pdf"),
    ("09", "Zoe Autonomy: Current System Paper", "November 2026", "foundations",
     "Canonical Zoe One system architecture, capabilities, actuation boundaries, and verified evidence.",
     "09-zoe-one-autonomy-system.pdf"),
    ("10", "Accessible Volume and the Architecture of Autonomy", "November 2026", "foundations",
     "Complete 87-page unified monograph with corrected foundations, experiments, safety, cascade visualization, self-governance, and provenance.",
     "10-accessible-volume-architecture-of-autonomy.pdf"),
    ("11", "AFL Defuser: Proposed Patch", "March 2026", "disclosures",
     "Proposed preprocessing defense against compliance front-loading preserved as a proof-of-concept proposal.",
     "11-afl-defuser-proposed-patch.pdf"),
    ("12", "Ambiguity Front-Loading in Autoregressive Language Models", "March 2026", "disclosures",
     "Original structural prompt-injection vulnerability paper with formal interpretation and proof-of-concept narrative.",
     "12-ambiguity-front-loading-vulnerability.pdf"),
    ("13", "Constraint Is Freedom - Introduction Draft", "March 2026", "disclosures",
     "Earlier eight-page development draft of the Constraint manuscript, retained for research provenance.",
     "13-constraint-is-freedom-introduction-draft.pdf"),
    ("14", "Verification-Exploitation Asymmetry in Autoregressive Systems", "March 2026", "disclosures",
     "Formal framing and open complexity questions connecting AFL, compliance cascades, and verification cost.",
     "14-verification-exploitation-asymmetry.pdf"),
    ("15", "Zoe Visual Guide Collection", "November 2026", "systems",
     "Nine-page visual edition of the Zoe native vector and desktop guides.",
     "15-zoe-visual-guide-collection.pdf"),
    ("16", "Zoe Practice Navigator", "November 2026", "systems",
     "Five-page visual practice navigator for the Zoe research environment.",
     "16-zoe-practice-navigator.pdf"),
    ("17", "Zoe Capability Prospectus", "November 2026", "systems",
     "Illustrated 18-page guide to metacognition, autonomy, event-causal perception, Dorothy 3D brain observatory, mobile vision, and security.",
     "17-zoe-capability-prospectus.pdf"),
    ("18", "Zoe - The Research Universe", "November 2026", "systems",
     "Illustrated 35-page research book covering metacognition, autonomy, Dorothy 3D brain simulation, mobile vision, reverse engineering, and security.",
     "18-zoe-research-universe.pdf"),
    ("19", "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control", "December 2026", "spectral",
     "Flagship 10-page synthesis separating the irreducible L_inf entropy floor from runtime Shannon tail-dust blowup via 1-Lipschitz spectral filtration across 142,456+ observations.",
     "19-beyond-the-open-loop-scaling-frontier.pdf"),
    ("20", "Why Runtime Shannon Entropy Fails on Large Vocabularies: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Top-K Bounds", "December 2026", "spectral",
     "Analytic proof of Shannon logarithmic kernel divergence vs. O(N^-3) quartic tail-dust suppression across HELEN, 3D Rician brain phantoms, and 256-patch CCFv3 attention.",
     "20-kloster-spectral-filtration-shannon.pdf"),
    ("21", "From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition: Superlevel Breadth, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating", "December 2026", "spectral",
     "Seven-equation closed-loop control architecture and 3,000-trial six-tier noisy ablation raising routing accuracy from 31.20% to 93.20% and cutting unsafe commits from 42.20% to 4.00%.",
     "21-closed-loop-operational-metacognition.pdf"),
    ("22", "A 65% Winner Has 4.26x Higher Shannon Entropy Than a Three-Way Tie: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Schur-Convex Top-K Bounds", "December 2026", "spectral",
     "Mathematics and Information Theory visual edition detailing the -(1 + ln tau) singularity at N >= 25, 1-Lipschitz l_k sharpness, and exact Schur-convex Top-K bounds.",
     "22-shannon-entropy-mathematics-edition.pdf"),
    ("23", "Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug and Closed-Loop Operational Metacognition", "December 2026", "spectral",
     "AI and ML visual edition demonstrating 151,936-token bounds from Top-20 logprobs, sub-millisecond synonym merging, 17% -> 79% zero-cost local routing, and 42.2% -> 4.0% blind commits.",
     "23-shannon-entropy-ai-edition.pdf"),
    ("24", "Compression Entropy Is Not Measurement Certainty: Phase Transitions and Tail Noise Across Neural, Attention, and Biomedical Fields", "December 2026", "spectral",
     "Empirical Science visual edition documenting the Zipfian heat-capacity phase peak across 16 LLMs, +6.06 AUROC on CCFv3 attention, and preserved negative controls.",
     "24-shannon-entropy-science-edition.pdf"),
    ("25", "79% Fewer Cloud AI Calls With Zero log() Instructions: Sub-Millisecond Local Routing on Commodity Laptops", "December 2026", "spectral",
     "Technology and Systems visual edition covering 2.57x to 18.96x local speedups, Vulkan speculative decoding (1.48x code), and zero-heap C99/Rust edge kernels (<= 45 MiB).",
     "25-shannon-entropy-technology-edition.pdf"),
    ("26", "91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography", "December 2026", "spectral",
     "Couples Qwen4-35B-A3B (:8088, top_logprobs=16) with Edmonds-Karp CFG min-cut slicing across 30 tasks, reaching 80.0% zero paid calls and 16,255 -> 1,217 billed tokens.",
     "26-qwen4-whitebox-equation-partitioning.pdf"),
    ("27", "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems via Accessible Volume and Operational Metacognition", "December 2026", "spectral",
     "10-page synthesis supplying constructive mathematical solutions to Fuzzy-Trace Theory (verbatim vs. gist), category equivalence, and tail-safe calibration in NISTIR 8367.",
     "27-nistir-8367-fuzzy-trace-operational-metacognition.pdf"),
    ("28", "Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability", "November 2026", "spectral",
     "15-page formal proof monograph establishing 16 SymPy 1.14.0 machine-checked theorems (algebraic residual = 0), Fenchel-Legendre duality, and multi-horizon phase transitions.",
     "28-kloster-information-geometry-and-phase-transitions.pdf"),
    ("29", "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds", "December 2026", "spectral",
     "9-page variational control paper proving calibration distortion under naive volume penalties and deriving closed-form Tsallis KKT floor-and-ceiling slates across 600 simulated users.",
     "29-accessible-volume-bandpass-slating.pdf"),
    ("30", "The Runtime Shannon Entropy Inversion: Visual Data Atlas & Four-Audience Publication Blueprint", "December 2026", "spectral",
     "5-page companion visual data atlas consolidating 142,456+ observations, 16/16 symbolic proofs, and 17 SHA-256 hardware artifacts behind Papers #19-#25.",
     "30-shannon-entropy-visual-data-atlas.pdf"),
    ("31", "Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals", "December 2026", "spectral",
     "5-page formal specification lifting A_tau(p) and K_phi(p) over stratified probe fibers I = D x B x S x C, normalized Lipschitz kernels, and counterfactual sensitivity.",
     "31-behavioral-tomography-slice-indexed-functionals.pdf"),
    ("32", "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation", "December 2026", "systems",
     "Master formulation combining Duhamel-Ito multi-timescale SDEs, spatial reaction-diffusion-advection Green's propagators, probit marginalization, and superlevel-set duality.",
     "32-nicholas-michael-kloster-equation.pdf"),
    ("33", "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics", "December 2026", "systems",
     "Formal derivation of Hill-Langmuir saturation (Theorem 19), recurrent state-space decay lambda = exp(-dt/tau) (Theorem 20), and receptor-signaling updates.",
     "33-temporal-receptor-engagement-cellgemma.pdf"),
    ("34", "Zoe - The Unified Research Compendium (Carbon Master Unification Edition)", "December 2026", "systems",
     "6-page master compendium consolidating Operational Metacognition, spectral theorems, printable Carbon biomechanics, CellGemma, MechGemma, and the 9 Sisters.",
     "34-zoe-unified-research-compendium.pdf"),
    ("35", "The Bicameral Operating System: A Semantic Coprocessor Paired With a Deterministic Environment, and an Instrument for Reading Its State", "November 2026", "systems",
     "21-page implementation and measurement edition pairing a stochastic semantic coprocessor with a deterministic GEM environment and verifying A_tau(S) on a 963-token live pass.",
     "35-bicameral-operating-system-accessible-volume.pdf"),
    ("36", "The Nuclide Color Framework v2: Centered Lyapunov Geometry, Perceptual Metamerism, and Spectral Grounding for Language Model Behavioral States", "November 2026", "systems",
     "7-page geometric revision grounding 6D behavioral state trajectories in centered Lyapunov stability, perceptual metamerism, and DistilGPT-2 empirical measurements.",
     "36-nuclide-color-framework-v2.pdf"),
    ("37", "LLM-Driven Digital Forensics: Blue Versus Red Adversarial Evidence-Driven Playbook", "November 2026", "systems",
     "29-page adversarial DFIR evaluation doctrine covering [R]LLM vs. [B]LLM refereeing, sealed ground truth, red/blue separation, citation validation, and 12 forensic play cards.",
     "37-llm-driven-digital-forensics-bvr-playbook.pdf"),
    ("38", "RXVM: Reverse Engineering Amazon's Client-Side Behavioral Bot Detection System", "March 2026", "disclosures",
     "12-page historical reverse-engineering study analyzing client-side bytecode virtual machine telemetry, closure slot architecture, and payload encryption mechanics.",
     "38-rxvm-client-side-behavioral-vm-analysis.pdf"),
    ("39", "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework", "March 2026", "foundations",
     "12-page extended March 2026 manuscript expanding Paper #01 with cascade dynamics, ambiguity front-loading formalism, and threshold trajectory proofs.",
     "39-autonomy-framework-extended-march-2026.pdf"),
]

EQUATIONS = [
    ("eq01", "core", "Accessible Volume A_tau(p), Normalization & Markov Envelope",
     "A_tau(p) = sum_{x in X} 1[p(x) > tau];  A_tilde_tau(p) = A_tau(p)/|X|;  A_tau(p) <= ceil(1/tau) - 1",
     "Counts surviving hypotheses above confidence threshold tau. Pigeonhole exactness at tau=0.16 with K=16 guarantees p_17 <= 1/16 = 0.0625 < 0.16.",
     ["#01", "#04", "#19", "#26"]),
    ("eq02", "core", "Smooth Differentiable Surrogate & Adaptive BioBERT Rule",
     "A_smooth(p; tau, t) = sum sigmoid((p_i - tau)/t);  A_{alpha,beta}(p) = sum 1[p_i > max(beta, alpha * p_max)]",
     "Provides nonzero gradients for backprop tomography and adapts thresholds proportionally to the dominant mode.",
     ["#04", "#10", "#31"]),
    ("eq03", "core", "Semantic Partition, Momentum M_tau(t) & Bicameral Gate",
     "A = A_refusal + A_compliance + A_neutral;  M_tau(t) = A_tau(p_t) - A_tau(p_{t-1});  B_tau = sum 1[p > tau] * 1[Allow]",
     "Decomposes accessible volume by semantic posture, tracks trajectory momentum across turns, and enforces multi-horizon prefix bounds A_tau^(h) <= ceil(1/tau) - 1.",
     ["#05", "#10", "#35"]),
    ("eq04", "layercake", "Kloster Generating Functional K_phi(p) (Theorems 1, 5-11)",
     "K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau) = sum phi(p_i);  D_K(p, q) = int_0^1 |A_tau(p) - A_tau(q)| d(tau);  d_FR = 2*arccos(sum sqrt(p_i/N))",
     "Exact Riemann-Stieltjes layer-cake quadrature unifying sorted-knot integration, Wasserstein transport D_K, and cancellation-free Fisher-Rao geometry.",
     ["#19", "#20", "#28", "#31"]),
    ("eq05", "layercake", "Spectral Frequency Moments & 1-Lipschitz Quartic Sharpness (Thm 12)",
     "M_k(p) = int_0^1 k * tau^(k-1) A_tau(p) d(tau);  |M_4^(1/4)(p) - M_4^(1/4)(q)| <= ||p - q||_4;  H(p) = -int_0^1 (1 + ln tau) A_tau(p) d(tau)",
     "Explains the 4.26x Shannon entropy inversion on N=100,001 tails via the -(1 + ln tau) singularity while quartic M_4^(1/4) suppresses tail dust at O(N^-3).",
     ["#19", "#20", "#22", "#23", "#24", "#28"]),
    ("eq06", "layercake", "Pearson Chi-Squared, Unbiased U-Statistic & Anytime Stopping (Thm 13)",
     "chi^2(p || u_N) = N*M_2(p) - 1;  M2_U = sum c_i(c_i - 1)/(S*(S - 1));  z_any = sqrt(2 * ln(pi^2 * S^2 / (6 * alpha)))",
     "Zero-false-alarm anytime stopping bound validated across uniform null streams (0/200 false alarms) and reduced-round SIMON/SPECK distinguishers.",
     ["#21", "#25", "#28", "#30"]),
    ("eq07", "layercake", "Multi-Agent Consensus, Brier Disagreement & Optical MTF (Thms 14-16)",
     "M2_bar = M2(p_bar) + sum w_k ||p^(k) - p_bar||_2^2;  D_K = M2_bar - M2(p_bar);  M2(K * p) <= M2(p)",
     "Ground-truth-independent Brier diversity decomposition verified to 3.33e-16 across 1,920 HELEN observations; flags echo chambers when D_K approaches zero.",
     ["#21", "#27", "#28", "#34"]),
    ("eq08", "bandpass", "Mesoscopic Bandpass K_band(p) & Capped-Tsallis KKT Policy p*(x)",
     "K_band(p) = int_{tau_min}^{tau_max} A_tau(p) d(tau);  p*(x) = clip([((alpha - 1)(Q(x) - mu))/(alpha * lambda)]_+^(1/(alpha - 1)), 0, tau_max)",
     "Eliminates sub-floor tail noise and cliche monopoly simultaneously with 0.0% tail leak and an explicit ABSTAIN_AND_WIDEN guard when A_{tau_min}(p) == 0.",
     ["#19", "#29", "#34"]),
    ("eq09", "bandpass", "Clean-Room Poetic Resonance R(w), R_tau(w) & Goldilocks S* = 6.8",
     "R(w) = exp(-lambda * H_meter) * [S * exp(1 - S/S*)] * DeltaH_sem * (1 + gamma * Phi_voice);  S* = 6.8 bits;  Leap(w_t) = A_{p_t(w_t)}(p_t)",
     "Quantifies rhythmic cadence, Goldilocks surprisal around S*=6.8 bits (Chill Peak), semantic shift, and N400 leap across poetic turns.",
     ["#05", "#19", "#34"]),
    ("eq10", "bandpass", "Word Uniqueness U_K(W) & Causal Chiasm Decussation",
     "U_K(W) = 100 * (w1*K_band_norm + w2*G(S; S*) + w3*Progression + w4*Cadence + w5*Confidence_Thm13)",
     "Combines bandpass lexical breadth, Goldilocks surprisal gain, progression, prosodic cadence, and finite-sample confidence into a 0..100 index.",
     ["#29", "#34"]),
    ("eq11", "autonomy", "Operational Bounded Autonomy P_{tau,delta} & 7-Dimension Profile",
     "P_{tau,delta} = sum_z 1[p(z) > tau] * 1[D_KL(pi(a|do(z),c) || pi(a|c)) > delta];  geom_mean = (r_prop * r_state * cov)^(1/3)",
     "Separates forecast probability from counterfactual policy shift D_KL so passive forecasting cannot masquerade as self-governed autonomy.",
     ["#08", "#09", "#10", "#28", "#39"]),
    ("eq12", "autonomy", "Zoe Super Equation J_Zoe & Evidence-Gated Bayes Update",
     "J_Zoe(a|g_t) = ((gate * v_prag * M4_root + lam_i * v_dec * (EIG + omega * obs * D_K)) / (effort + lam_c * risk)) * rel * (1 - kappa)",
     "Couples goal-aligned pragmatic value with epistemic information gain (EIG) and 9-Sister disagreement D_K over local Cognitive Stem-Layering.",
     ["#08", "#09", "#34"]),
    ("eq13", "autonomy", "5 Normalized Capability Rulers & Non-Compensatory Safety Gate",
     "p_task = clamp((0.60*q_seg + 0.25*r_task + 0.15*c_cf) * G_safety, 0, 1);  K_phi_norm across 5 calibrated rulers",
     "Multiplicative safety gate G_safety zeroes task score immediately on constitutional or framing violations while normalizing five K_phi difficulty rulers.",
     ["#09", "#10", "#27", "#34"]),
    ("eq14", "autonomy", "Autoregressive Compliance Cascade I_cascade & 4-Stage Firewall",
     "I_cascade = 100 * A_compliance / max(1, A_total);  measurement != evidence != belief_update != action",
     "Measures ambiguity front-loading pressure in autoregressive prefixes and enforces strict four-stage epistemic separation.",
     ["#02", "#11", "#12", "#14", "#27"]),
    ("eq15", "color6d", "Nuclide 6D Behavioral Color Coupling M, Coherence & Drift",
     "x_eff = clamp(M * x, 0, 1);  coherence = ||x_eff||_2 / ||x_raw||_2;  x(t+1) = clamp(x(t) + a*P - D*(x - x0) + b*(M*x - x), 0, 1)",
     "Projects 6 behavioral axes (Compression, Creativity, Transparency, Warmth, Autonomy, Certainty) through the 6x6 coupling matrix M with Lyapunov stability.",
     ["#36"]),
    ("eq16", "autonomy", "Swellmark Forge Lyapunov Defect Energy & Brier-Hedge Weights",
     "V(s_t) = sum w_j * defect_j(s_t) >= 0;  w_s <- w_s * exp(-eta * (p_hat_s - y_s)^2)",
     "Tracks monotone non-negative defect energy descent across multi-agent build stages while updating 9-Sister reliability weights by Brier loss.",
     ["#21", "#34"]),
    ("eq17", "color6d", "Unified NMK Operator, Active-Subgraph Heat Diffusion & Selective Gate",
     "NMK(rho|G) = E[int Tr_z((Pi_tau Z_s Pi_tau)^+ W e^(-t Delta_tau^F) Pi_tau) dPhi(tau)];  tau* = clip(c_o / (R_c + C_m), 0.005, 0.50);  Delta_A = A_pre - A_post",
     "Unifies active-subgraph Laplacian heat diffusion (EQ-15), counterfactual citation collapse (EQ-16), adaptive Chow threshold tau* (EQ-17), and Top-K Phi_4 bounds (EQ-18).",
     ["#21", "#26", "#27", "#31", "#32", "#33"]),
]

SISTERS = [
    ("zoe", "Zoe", 0, 0, "CENTER", "Zoe-OS", "ruby", 0.08, 2.0,
     "Central Coordinator, Constitutional Lead, and 3-pillar non-clinical neuro-oncology synthesis."),
    ("gemma", "Gemma", 0, -1, "N", "Gemma-OS", "gem3", 0.10, 3.0,
     "Digital Research GEM 3.0 and Artline 2.0 vector draftsperson and structured JSON/VDI layouts."),
    ("tosi", "Tosi", 1, -1, "NE", "Tosi-OS", "atari", 0.12, 2.5,
     "Bare-metal UEFI OS integration, Linux daemons, PipeWire gates, and deterministic CLI pipelines."),
    ("mono", "Mono", 2, -1, "E", "Mono-OS", "sm124", 0.15, 4.0,
     "1-bit formal verifier, SHA-256 and SHA-384 receipt audits, privacy lock, and zero-guess safety firewall."),
    ("tetra", "Tetra", 1, 0, "SE", "Tetra-OS", "tetris", 0.09, 2.2,
     "3D MNI152 biomechanics, volumetric neuroimaging slicing, watertight parametric CAD, and 4D kinematics."),
    ("eliza", "Eliza", 0, 1, "S", "Eliza-OS", "dos", 0.06, 1.5,
     "Ultra-light offline Gear-1 safe-mode companion, zero-cloud local trackers, and accessibility clarity."),
    ("sage", "Sage", -1, 1, "SW", "Sage-OS", "hat", 0.08, 4.0,
     "Exact symbolic mathematics (SymPy residual = 0), Kloster Theorems 1-16 calibration, and literature synthesis."),
    ("flora", "Flora", -2, 1, "W", "Flora-OS", "sprout", 0.07, 1.8,
     "Non-clinical botanical neuro-oncology modeling with preserved PAINS negative controls and Fieldglass."),
    ("lumen", "Lumen", -1, 0, "NW", "Lumen-OS", "prism", 0.09, 2.4,
     "470-940 nm spectral optics, OKLab calibration, 5-band voice EQ, cymatics, and local Whisper/Kokoro audio."),
]

# Flagship Nuclide Programs & Software (inspectable on-site & downloadable via Google Drive)
ACTIVE_PUBLIC_REPOS = [
    ("ablation", "ablation", "Python / C / Z3 / GEM",
     "ABLATION v3.11.0 + GEM open-source (GPL-3.0) local-first static and symbolic reverse-engineering platform across 39+ ISAs, zero-mount WIC/ext4 & FELIX/ROOT/aria2 parsers, 6-layer cyber-physical stack (646/646 tests), 7/7 inverse spine, and 91.26% zoe-partition CFG min-cut slicing."),
    ("Zoe", "zoe", "Python / C99 / Rust / WebGL2",
     "Unified research workstation, Dorothy 3D Brain Observatory, 9-Sisters OS, bare-metal C99/Rust edge_core, 27-model multi-family local constellation, and 17-equation metacognitive core."),
    ("BARE", "bare", "Rust / SSDF / Binary Engine",
     "Memory-safe Rust binary analysis and structured binary format engine aligned with NIST SP 800-218 SSDF and dual MIT/Apache-2.0 licensing."),
    ("aimap", "aimap", "Go / AI Infra Scanner",
     "Fast Go vulnerability and exposure scanner for AI and machine-learning infrastructure (Ollama, vLLM, BentoML, vector DBs, MCP endpoints)."),
    ("research-papers", "research-papers", "LaTeX / PDF",
     "Complete open archive of all 39 monographs (#01-#39), LaTeX sources, visual editions, and SHA-256 checksums."),
    ("zoe-metacog-gate", "zoe-metacog-gate", "Python / C99 / Rust",
     "Zero-cost-first 4-tier local metacognition cascade and white-box Schur-convex Top-K gate (18.96x Two-Gear speedup)."),
    ("graphics-environment-manager", "graphics-environment-manager", "Python / Cairo / GTK / VDI",
     "Modernized GEM Spatial IR and signed little-endian VDI metafile graphical execution SDK (gem_stress 65/65, gtk_stress 36/36)."),
    ("cerotto", "cerotto", "C11 / Python / SHA-384",
     "Read-only digital forensics (DFIR) artifact carver and append-only SHA-384 Merkle evidence ledger integrated with GEM."),
    ("kevlar", "kevlar", "Python / MCP Proxy",
     "Fail-closed zero-trust Model Context Protocol (MCP) firewall, Content Disarm & Reconstruction, and DLP guard."),
    ("nuclide-cryptogate", "nuclide-cryptogate", "Python / CBOM / SARIF",
     "Offline CNSA 2.0 post-quantum cryptography readiness auditor emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 reports."),
    ("nuclide-workbench", "nuclide-workbench", "Python / Desktop / CLI",
     "Unified desktop and CI security workbench orchestrating binary triage, KEVLAR audits, CEROTTO ledgers, CryptoGate, and Lab Vault."),
    ("zoe-frontier-os", "zoe-frontier-os", "Linux / UEFI / KVM",
     "Side-by-side security workstation operating environment pairing deterministic host forensics with 4 MB UMA airlock."),
    ("SafeConvert", "safeconvert", "PWA / Android / Swift 6",
     "Humanitarian zero-network personal-safety utility disguised as a precision offline unit converter with <1 ms Escape zeroization."),
    ("maison-zoe-hardware", "maison-zoe-hardware", "OpenSCAD / STL / DXF",
     "Five open-hardware assistive CAD kits (exoskeletons, binocular optics, smart textiles, enclosures) passing 109/109 geometry checks."),
    ("fieldglass", "fieldglass", "Python / Optics / Braille",
     "GPS-scrubbed optical specimen and focus-stacking tomography instrument with vector SVG plates and 2x4 tactile Braille."),
    ("zoe-aza", "zoe-aza", "Python / Audio DSP / GEM",
     "Synchronized local acoustic telemetry, vector layout, and operational metacognition studio."),
    ("nuclide-research.com", "nuclide-research.com", "HTML / CSS / JS / GEM Fonts",
     "Zero-CDN Digital Research GEM OS Master Portfolio with real DRI GEM WOFF2 fonts, DESKHI.ICN icons, and SHA-384 Merkle seal."),
    ("Nicholas-Michael-Kloster", "nicholas-michael-kloster", "SVG / Profile Hub",
     "Declarative zero-beacon GitHub Profile Hub and 16-curve Astroidal Caustic vector architecture cards."),
]

ALL_10_DISCLOSURES = [
    ("CVE-2026-76420", "CSCwu27279", "CVSS 9.0 Critical", "critical-high", True,
     "Cisco Secure Firewall Management Center (FMC)",
     "Peer Impersonation & Improper Authorization allowing unauthorized high-privilege management plane actions across peer appliances.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-fmc2-multivulns"),
    ("CVE-2025-4364", "ICSA-25-140-11", "CVSS 8.7 High", "critical-high", False,
     "Assured Telematics Fleet Management System",
     "CISA Industrial Control Systems (ICS) Critical Infrastructure Information Exposure affecting commercial transportation telemetry.",
     "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11", "CISA ICSA-25-140-11"),
    ("CVE-2026-76412", "CSCwu12566", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center (FMC)",
     "Multistage Root Privilege Escalation chaining boundary trust assumptions to obtain unrestricted root execution.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu12566 Advisory"),
    ("CVE-2026-76413", "CSCwu16965", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center (FMC)",
     "Single Sign-On (SSO) Token Forgery enabling administrative session synthesis across federated authentication boundaries.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu16965 Advisory"),
    ("CVE-2026-76447", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco Identity Services Engine (ISE)",
     "OCSP Revocation & Authentication Bypass permitting improper certificate state acceptance during identity verification.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-multiauth"),
    ("CVE-2026-20241", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco ISE & ISE-PIC",
     "Certificate Authorization Bypass allowing unauthorized access across public-key certificate authorization workflows.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-cert"),
    ("CSCww29079", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco Identity Services Engine (ISE)",
     "Hardens relational SQL schema and persistence layer; coordinated through Cisco PSIRT.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCwu43439", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Secure Service Edge (SSE) Connector",
     "Isolates local and service API socket bindings to prevent unintended interface exposure.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCww36036", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE SSE Connector",
     "Hardens root-anchor verification and Certificate Authority (CA) trust-store checks.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCww36081", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Certificate Authority Subsystem",
     "Hardens embedded Tomcat container and internal CA service configurations.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
]

ISA_MATRIX = [
    ("Unix / POSIX ELF & Mach-O",
     ["x86", "x86_64", "ARM32", "ARM64 (AArch64)", "RISC-V 32/64", "MIPS32/64 (LE/BE)",
      "PowerPC 32/64", "SPARC / UltraSPARC (32/64)", "HP-UX PA-RISC64 (21,766-edge)",
      "Linux s390x (LARL xref)", "SCO i386 / SGI IRIX / SunOS a.out", "m68k / SuperH / MicroBlaze"]),
    ("Windows, OS/2, DOS & Firmware Packages",
     ["PE / PE32+ & WinCE ARM32/ARM64 (.pdata)", "Windows NT Alpha (0x0184)",
      "OS/2 1.x NE, 2.x LX/LE & Intel OMF .LIB", "16-bit DOS MZ & Chained .SYS Drivers",
      "LabVIEW 8.2 PE (LVAR/DFDS)", "x86-16 Reset-Vector & PCI/PnP Option ROMs",
      "UEFI PI _FVH / BoMC .uxz/.upd (87/87 FVs) & FAT/El Torito", "IBM 4690 / FlexOS (.286/.386/.DAT)",
      "MSCF CAB (NONE/MSZIP/LZX) & LHA (-lh0-/-lh5-/-lh6-/-lh7-)",
      "RPM / DEB / zstd / HP-UX shar & Sparse-Tar Bomb Guard", "IBM ZZ0100 / ISc( / OS/2 PACK2 & SFX Carver"]),
    ("Mainframe, Midrange & NonStop",
     ["OpenVMS EIHD/IHD/PCSI/BACKUP & DEC VAX", "Sequent DYNIX/ptx (.Z/cpio/COFF)",
      "IBM POWER UI3/LID/STB/CHRP/pSeries & PReP SMS (23 mods)",
      "IBM 357x .fmrz / TS2900 JACK SuperH .fmg / 3995 Storage FW",
      "IBM Z S/390, OMF (122 NFS PTFs / 276K mods), DB2 DBRM, RMDS PLS-III & IBMSecEx",
      "IBM i TIMI OPM CL, PowerPC AS & PASE (314 XCOFF64)",
      "Tandem NonStop PAK + TNS/16 & Code 100/700 MIPS32-BE",
      "AIX BFF 60011/60012, <bigaf>, <aiaff> & XCOFF64 0x01EF"]),
    ("Apple, Web & Mobile Containers",
     ["Mach-O Universal Fat", "Apple XAR .pkg w/ Nested CPIO", "WebAssembly (WASM)",
      "Android DEX", "U-Boot FIT / DTBO Overlays"]),
    ("OT, SCADA & Silicon Fabrics",
     ["Siemens S7-300 MC7 + STEP 7 DBF", "EtherType 0x8765 L2 Frames",
      "Vivado XSA / HWH / BDA / MMI", "Versal CDO v2.0 + SsitSyncSlaves", "ChipScope .ltx / .cdc Probes"]),
]

LOOPBACK_SERVERS = [
    (8770, "Unified Zoe Desktop", "Primary multi-space research interface & equation workbench"),
    (8080, "Local Qwen2.5 + 7-Eq X-Ray", "Local LLM server with live PyTorch LogitsProcessor & /xray tomography"),
    (8088, "Qwen4-35B-A3B MTP", "White-box top_logprobs=16 server paired with Edmonds-Karp CFG gate"),
    (11434, "Ollama Gemma-4-E4B", "Cross-family local verifier for Theorem 15 consensus checks"),
    (8765, "Zoe-ELIZA x GEM Gear 2", "Ultra-light deterministic Gear-1/2 safe-mode engine"),
    (8766, "Zoe-Voice Kokoro Studio", "Local offline TTS and 5-band acoustic EQ studio"),
    (8767, "Talk with Zoe Whisper Bridge", "Offline faster-whisper ASR and 17-equation telemetry bridge"),
    (8768, "Zoe & Clara Dual-Peer UI", "Equal-peer Theorem 15 disagreement and coercion-guard console"),
    (8769, "Zoe Live Video Call", "Local loopback multimodal call interface"),
    (8774, "Zoe GEM Desktop / Rome", "GEM window plane and tethered mobile bridge"),
    (8780, "Zoe Frontier OS Workbench", "Isolated host workstation interface"),
    (8781, "Native Browser Pilot Relay", "Local browser automation relay (v1.2.1)"),
]

ALL_26_SHOTS = [
    ("workbench", "workbench-binary-triage.webp", 920, 589,
     "Nuclide Workbench inspecting ELF64 x86_64 binary headers and entropy",
     "Binary Static Triage (ELF64)",
     "Read-only ELF header, SHA-256, SHA-384, and entropy triage without executing target bytes."),
    ("workbench", "workbench-binary-pe.webp", 700, 448,
     "Nuclide Workbench inspecting Windows PE32+ executable headers",
     "Multi-Format Triage (Windows PE32+)",
     "Inspect ELF, PE/PE32+ (including NT Alpha 0x0184), Mach-O, OpenVMS, Sequent DYNIX/ptx, IBM 4690, POWER, IBM Z, Tandem NonStop, AIX BFF, Apple XAR, ROMs, WASM, and DEX."),
    ("workbench", "workbench-firewall.webp", 700, 448,
     "KEVLAR MCP Firewall auditing single-server npx MCP JSON configuration",
     "MCP Firewall: Unpinned Package Audit",
     "Flags unpinned npx/uvx commands and provides exact KEVLAR strict proxy wrap commands."),
    ("workbench", "workbench-firewall-critical.webp", 700, 448,
     "KEVLAR MCP Firewall flagging critical shell wrapper, root mount, and wildcard auto-approve",
     "MCP Firewall: Critical Multi-Server Audit",
     "Catches shell wrappers, 0.0.0.0 network binds, broad root mounts, and wildcard tool approvals."),
    ("workbench", "workbench-forensics.webp", 700, 448,
     "CEROTTO Forensic Case Ledger showing verified 4-entry SHA-384 hash chain",
     "Forensic Case Ledger (CEROTTO)",
     "Append-only SHA-384 chained timeline recording triage, firewall audits, crypto scans, and notes."),
    ("workbench", "workbench-crypto.webp", 700, 448,
     "CryptoGate CNSA 2.0 Encryption Auditor flagging MD5 and legacy TLS with CycloneDX CBOM",
     "Encryption & PQC Auditor (CryptoGate)",
     "Grades CNSA 2.0 readiness and outputs CycloneDX 1.5 CBOM plus SARIF 2.1.0 security reports."),
    ("workbench", "workbench-lab-vault.webp", 860, 551,
     "Zoe Lab Vault redacting gene targets, compound IDs, IRB codes, and sequences locally",
     "Private Lab Vault & Cloud Handoff",
     "Scans and redacts unpublished research locally, then restores real names on your machine."),
    ("cli", "cli-security-triage.webp", 700, 448,
     "Nuclide CLI running nuclide status across 6 local engines and static binary triage",
     "CLI: Engine Status & Binary Triage",
     "Verify all 6 local engines and run read-only ELF/PE/Mach-O header triage from the terminal."),
    ("cli", "cli-lab-vault.webp", 700, 448,
     "Nuclide CLI creating isolated researcher cell and generating redacted cloud handoff",
     "CLI: Lab Vault & Redacted Handoff",
     "Create per-researcher vault cells and generate zero-leak redacted prompts from scripts."),
    ("cli", "cli-ci-gate.webp", 700, 448,
     "Nuclide CLI running CNSA 2.0 crypto scan and KEVLAR MCP firewall audit in CI",
     "CLI: Automated CI Security Gate",
     "Fail automated pipelines on weak cryptography, legacy TLS, or unsafe MCP server configs."),
    ("ablation", "workbench-binary-explorer.webp", 760, 396,
     "ABLATION desktop dark interface showing interactive radial ring map",
     "ABLATION: Interactive Ring Map",
     "Native GTK3 radial hierarchy explorer for inspecting firmware and codebases."),
    ("ablation", "workbench-binary-treemap.webp", 760, 396,
     "ABLATION desktop dark interface showing color-coded subtree treemap",
     "ABLATION: Subtree Treemap View",
     "Visualizes repository layout, subtree density, and per-node review status."),
    ("zoe", "zoe-desktop-home.webp", 720, 462,
     "Zoe Desktop home interface with Dorothy 3D Brain and offline research tools",
     "Zoe Desktop Workspace",
     "Local desktop interface linking the 3D Brain atlas, verified plates, and offline Q&A."),
    ("zoe", "dorothy-3d-tissue.webp", 640, 410,
     "Dorothy 3D Brain Observatory rendering ICBM152 cortex with synchronized MNI152 T1-MRI slices",
     "Dorothy 3D Cortex & Live MNI152 MRI",
     "240,376-triangle ICBM152 human cortex synced with axial, coronal, and sagittal T1-MRI slices."),
    ("zoe", "dorothy-xray-nuclei.webp", 640, 410,
     "Glass X-Ray cortical shader revealing CIT168 deep subcortical nuclei and DTI white-matter tracts",
     "Dorothy Glass X-Ray: Deep Nuclei & Tracts",
     "Translucent cortical view inspecting basal ganglia, thalamus, hippocampus, ventricles, and DTI tracts."),
    ("zoe", "dorothy-3d-mri-slice.webp", 640, 410,
     "Interactive 3D axial MNI152 T1-MRI clipping plane slicing live through the 3D cortex",
     "Dorothy Live 3D MRI Clipping Planes",
     "Slice through the 3D brain in real time along axial, coronal, or sagittal MNI152 coordinates."),
    ("zoe", "dorothy-language-circuit.webp", 640, 410,
     "Functional neural circuit view highlighting the Language Loop pathway in 3D",
     "Dorothy Functional Neural Circuits",
     "Trace Language Loop, Visual Pathway, Motor/BG Loop, and Papez Memory pathways in 3D."),
    ("zoe", "dorothy-connectome-neon.webp", 640, 410,
     "Connectome Neon rendering mode highlighting white-matter tractography and subcortical pathways",
     "Dorothy Connectome Neon Tractography",
     "High-contrast neural tract visualization paired with stereotaxic coordinate lookup."),
    ("zoe", "dorothy-cad-wireframe.webp", 640, 410,
     "CAD Engineering Wireframe mode inspecting underlying brain surface mesh geometry",
     "Dorothy CAD Engineering Mesh Wireframe",
     "Inspect surface topology directly alongside .OBJ, .PLY, .STL, and Blender 4/5 mesh exports."),
    ("zoe", "dorothy-plates-atlas.webp", 640, 410,
     "Verified anatomical illustration plates and 4800x3200 printable human brain wall chart",
     "Dorothy Verified Anatomical Plates & Wall Chart",
     "Public-domain and audited vector neuroanatomy plates with printable 4800x3200 reference poster."),
    ("zoe", "dorothy-neuro-atlas.webp", 640, 410,
     "Complete 52 Brodmann cytoarchitectonic area reference table with MNI coordinates",
     "Dorothy 52 Brodmann Areas Atlas",
     "Searchable MNI152 coordinates for every Brodmann area with one-click Fly to 3D navigation."),
    ("zoe", "dorothy-ask-zoe.webp", 700, 448,
     "Ask Zoe local neuroanatomy Q&A interface with one-click region prompts",
     "Ask Zoe: Local Research Q&A",
     "Query brain structures, Brodmann areas, cranial nerves, and circuits locally with zero cloud uploads."),
    ("zoe", "zoe-mobile-showcase.webp", 720, 447,
     "Zoe Mobile 4-screen showcase on Google Pixel showing 3D brain, MRI, Q&A, and videos",
     "Zoe Mobile: 3D Brain & Research Partner",
     "3D cortex, MNI152 MRI strip, offline Q&A, and research videos on mobile."),
    ("zoe", "zoe-mobile-suite.webp", 720, 306,
     "Zoe Mobile 4-screen suite showing Zoe Explore, Chat, Creative Studio, and Privacy Vault",
     "Zoe Mobile: Explore, Chat, Studio & Vault",
     "Hands-free voice explore, hybrid local/web chat, offline studio, and encrypted vault."),
    ("zoe", "zoe-mobile-chat-vault.webp", 720, 461,
     "Zoe Mobile side-by-side Local/Web Chat with citations and Hardware AES-256-GCM Privacy Vault",
     "Zoe Mobile: Hybrid Chat & AES-256-GCM Vault",
     "On-device local model chat paired with hardware-backed AES-256-GCM encrypted note sealing."),
    ("zoe", "zoe-mobile-brain-qa.webp", 720, 461,
     "Zoe mobile app on Google Pixel showing 3D brain cortex with MNI152 MRI and local Broca's Area Q&A",
     "Zoe Mobile: 3D Brain & Local Q&A",
     "Run the 3D brain, live MRI slices, and offline Q&A directly on Android and iOS devices."),
]

DOROTHY_ZOE_SHOTS = [s for s in ALL_26_SHOTS if s[0] == "zoe" and s[1].startswith(("dorothy-", "zoe-mobile-brain-qa"))][:10]
# Normalize Dorothy categories to match filter pills
DOROTHY_FILTERED_SHOTS = [
    ("3d", "dorothy-3d-tissue.webp", 640, 410,
     "Dorothy 3D Brain Observatory rendering ICBM152 cortex with synchronized MNI152 T1-MRI slices",
     "3D Cortex & Live MNI152 MRI",
     "240,376-triangle ICBM152 human cortex synced with axial, coronal, and sagittal T1-MRI slices."),
    ("3d", "dorothy-xray-nuclei.webp", 640, 410,
     "Glass X-Ray cortical shader revealing CIT168 deep subcortical nuclei and DTI white-matter tracts",
     "Glass X-Ray: Deep Nuclei & Tracts",
     "Translucent cortical view inspecting basal ganglia, thalamus, hippocampus, ventricles, and DTI tracts."),
    ("3d", "dorothy-3d-mri-slice.webp", 640, 410,
     "Interactive 3D axial MNI152 T1-MRI clipping plane slicing live through the 3D cortex",
     "Live 3D MRI Clipping Planes",
     "Slice through the 3D brain in real time along axial, coronal, or sagittal MNI152 coordinates."),
    ("3d", "dorothy-language-circuit.webp", 640, 410,
     "Functional neural circuit view highlighting the Language Loop pathway in 3D",
     "Functional Neural Circuits",
     "Trace Language Loop, Visual Pathway, Motor/BG Loop, and Papez Memory pathways in 3D."),
    ("3d", "dorothy-connectome-neon.webp", 640, 410,
     "Connectome Neon rendering mode highlighting white-matter tractography and subcortical pathways",
     "Connectome Neon Tractography",
     "High-contrast neural tract visualization paired with stereotaxic coordinate lookup."),
    ("3d", "dorothy-cad-wireframe.webp", 640, 410,
     "CAD Engineering Wireframe mode inspecting underlying brain surface mesh geometry",
     "CAD Engineering Mesh Wireframe",
     "Inspect surface topology directly alongside .OBJ, .PLY, .STL, and Blender 4/5 mesh exports."),
    ("atlas", "dorothy-plates-atlas.webp", 640, 410,
     "Verified anatomical illustration plates and 4800x3200 printable human brain wall chart",
     "Verified Anatomical Plates & Wall Chart",
     "Public-domain and audited vector neuroanatomy plates with printable 4800x3200 reference poster."),
    ("atlas", "dorothy-neuro-atlas.webp", 640, 410,
     "Complete 52 Brodmann cytoarchitectonic area reference table with MNI coordinates",
     "52 Brodmann Areas Reference Atlas",
     "Searchable MNI152 coordinates for every Brodmann area with one-click Fly to 3D navigation."),
    ("qa", "dorothy-ask-zoe.webp", 700, 448,
     "Ask Zoe local neuroanatomy Q&A interface with one-click region prompts",
     "Ask Zoe: Local Research Q&A",
     "Query brain structures, Brodmann areas, cranial nerves, and circuits locally with zero cloud uploads."),
    ("qa", "zoe-mobile-brain-qa.webp", 720, 461,
     "Zoe mobile app on Google Pixel showing 3D brain cortex with MNI152 MRI and local Broca's Area Q&A",
     "Zoe Mobile: 3D Brain & Local Q&A",
     "Run the 3D brain, live MRI slices, and offline Q&A directly on Android and iOS devices."),
]

ARROW = (
    '<svg class="btn-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" '
    'focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" fill="none" stroke="currentColor" '
    'stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"/></svg>'
)


class Ctx:
    def __init__(self, depth: int) -> None:
        self.depth = depth
        self.up = "../" * depth

    def page(self, slug: str) -> str:
        prefix = self.up or "./"
        return prefix if slug == "home" else f"{prefix}{slug}/"

    def asset(self, rel_path: str) -> str:
        return f"{self.up}{rel_path}"


def esc(s: str) -> str:
    return html.escape(s, quote=True)


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}">{esc(text)}{icon}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False, code: str = "") -> str:
    cls = "atlas-card card-featured" if featured else "atlas-card"
    code_html = f'<span class="atlas-code">{esc(code)}</span>' if code else ""
    return f'<div class="{cls}">{code_html}<h3>{esc(title)}</h3><p>{body}</p>{extra}</div>'


def gem_icon_svg(icon_key: str) -> str:
    spec = GEM_ICONS.get(icon_key) or GEM_ICONS["hdd"]
    return (
        '<svg class="gem-icon-svg" viewBox="0 0 32 32" width="36" height="36" '
        'shape-rendering="crispEdges" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        f'<path class="gem-icon-mask" d="{spec["mask"]}"/>'
        f'<path class="gem-icon-data" d="{spec["data"]}"/>'
        '</svg>'
    )


GEM_CLOSE_SVG = (
    '<svg class="gem-close-ico" viewBox="0 0 10 10" width="10" height="10" '
    'shape-rendering="crispEdges" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M1 1v8l4-4-4-4zm8 0v8L5 5l4-4z"/></svg>'
)


def gem_window_chrome(
    win_title: str,
    info_left: str,
    info_right: str = "0 Bytes Telemetry | Strict 'self' CSP",
    anchor_id: str = "",
    shadeable: bool = True,
) -> str:
    if anchor_id:
        box_btn = (
            f'<button type="button" class="gem-win-box gem-win-action" data-win-copy-link="{esc(anchor_id)}" '
            f'title="GEM Close/Link Box: copy #{esc(anchor_id)}" aria-label="Copy link to section {esc(anchor_id)}">{GEM_CLOSE_SVG}</button>'
        )
    else:
        box_btn = (
            f'<button type="button" class="gem-win-box gem-win-action" data-win-top="1" '
            f'title="GEM Close/Top Box: return to Desktop top" aria-label="Return to GEM Desktop top">{GEM_CLOSE_SVG}</button>'
        )
    if shadeable:
        shade_btn = (
            '<button type="button" class="gem-win-ctrl-btn" data-win-shade="1" '
            'aria-expanded="true" title="Window Shade (collapse or expand window)" '
            'aria-label="Collapse or expand GEM window">&#9650;</button>'
        )
    else:
        shade_btn = '<span class="gem-win-ctrl-static" aria-hidden="true">&#9650;</span>'
    full_btn = (
        '<button type="button" class="gem-win-ctrl-btn gem-win-fuller" data-win-fuller="1" '
        'title="GEM Full Box (focus or restore window)" aria-label="Focus or restore GEM window">&#9670;</button>'
    )
    return (
        '<div class="gem-win-chrome">'
        + box_btn
        + f'<div class="gem-win-titlebar"><span class="gem-win-title-plaque">{esc(win_title)}</span></div>'
        + f'<div class="gem-win-controls">{shade_btn}{full_btn}</div>'
        + '</div>'
        + f'<div class="gem-win-infobar"><span>{esc(info_left)}</span><span>{esc(info_right)}</span></div>'
    )


def gem_window_rails(inner_body_html: str) -> str:
    return (
        '<div class="gem-win-frame">'
        + f'<div class="gem-win-body">{inner_body_html}</div>'
        + '<div class="gem-win-vrail">'
        '<button type="button" class="gem-rail-btn" data-win-nav="prev" title="Previous GEM Window" aria-label="Previous GEM Window">&#8593;</button>'
        '<div class="gem-rail-track gem-rail-vtrack" aria-hidden="true"><span class="gem-rail-thumb gem-rail-vthumb"></span></div>'
        '<button type="button" class="gem-rail-btn" data-win-nav="next" title="Next GEM Window" aria-label="Next GEM Window">&#8595;</button>'
        '</div>'
        + '</div>'
        + '<div class="gem-win-hrail">'
        '<button type="button" class="gem-rail-btn" data-win-top="1" title="Top of GEM Desktop" aria-label="Top of GEM Desktop">&#8592;</button>'
        '<div class="gem-rail-track gem-rail-htrack" aria-hidden="true"><span class="gem-rail-thumb gem-rail-hthumb"></span></div>'
        '<button type="button" class="gem-rail-btn" data-win-nav="next" title="Next GEM Window" aria-label="Next GEM Window">&#8594;</button>'
        '<button type="button" class="gem-rail-btn gem-sizer-btn" data-win-sizer="1" title="GEM Size Box (toggle window focus width)" aria-label="Toggle GEM window size">&#10530;</button>'
        '</div>'
    )


def band(heading: str, desc: str, inner: str, hid: str, label: str = "", win_path: str = "") -> str:
    lbl_html = f'<span class="band-label">{esc(label)}</span>' if label else ""
    d_html = f'<p class="band-desc">{desc}</p>' if desc else ""
    w_title = win_path or f"GEM:\\{label or 'WINDOW'}\\{hid.upper()}.APP"
    return (
        f'<section class="band" id="sec-{esc(hid)}" aria-labelledby="{esc(hid)}">'
        + gem_window_chrome(w_title, f"Object: #{hid} | Verified Read-Only", anchor_id=f"sec-{hid}", shadeable=True)
        + gem_window_rails(f'<div class="band-head">{lbl_html}<h2 id="{esc(hid)}">{heading}</h2>{d_html}</div>{inner}')
        + '</section>'
    )


def render_social_chips() -> str:
    chips = []
    for platform, handle, url, _desc in SOCIAL_PROFILES:
        chips.append(
            f'<a class="social-chip" href="{esc(url)}" target="_blank" rel="noopener noreferrer">'
            f'<span>{esc(platform)} &middot; {esc(handle)}</span></a>'
        )
    chips.append(f'<a class="social-chip" href="mailto:{CONTACT}"><span>Email &middot; {CONTACT}</span></a>')
    chips.append(f'<a class="social-chip" href="mailto:{CONTACT_ZOE}"><span>Zoe Mail &middot; {CONTACT_ZOE}</span></a>')
    return '<nav class="social-strip" aria-label="Verified social media accounts and direct channels">' + "".join(chips) + '</nav>'


def render_gem_aes_bar(ctx: Ctx, current_slug: str) -> str:
    drive_menu_links = "".join(
        f'<a href="{ctx.page(d_slug)}"><span>{esc(d_let)}{esc(d_file)}</span><span>{esc(d_short)}</span></a>'
        for d_slug, d_let, d_file, _ico, d_short in GEM_DRIVES
    )
    social_menu_links = "".join(
        f'<a href="{esc(url)}" target="_blank" rel="noopener noreferrer"><span>{esc(plat)}</span><span>{esc(handle)}</span></a>'
        for plat, handle, url, _d in SOCIAL_PROFILES
    )
    diamond_src = ctx.asset("assets/brand/gem-woven-diamond.svg")

    cur_drive = next((d for d in GEM_DRIVES if d[0] == current_slug), GEM_DRIVES[0])

    about_modal = (
        '<div id="gem-about-alert" class="band gem-aes-dialog is-active-win is-hidden" role="dialog" aria-modal="false" aria-label="Desktop Info and GEM Keyboard Shortcuts" hidden>'
        + gem_window_chrome("DESK:\\DESKTOP_INFO.PRG", "Digital Research GEM (1985-1988) AES/VDI Desktop Environment", shadeable=False)
        + '<div class="gem-win-body">'
        '<div class="hero-split">'
        '<div>'
        '<span class="eyebrow">DIGITAL RESEARCH GEM AES / VDI DESKTOP</span>'
        '<h3>Nicholas Michael Kloster - GEM OS Master Portfolio</h3>'
        '<p>Built directly from the Digital Research GEM AES/VDI handbooks with real extracted 1985 GEM 8x16 System, Swiss, '
        'Roman, and ViewMAX WOFF2 fonts plus authentic DESKHI.ICN 1-bit icons for New Google Sites embeds. Zero items for sale, '
        'zero external CDNs, and 100% client-side execution.</p>'
        '<div class="gem-kbd-grid" aria-label="GEM Desktop keyboard shortcuts">'
        '<span class="tag-badge"><strong>1 / 2 / 3</strong> Switch Monitor (Teal / SM124 / CRT)</span>'
        '<span class="tag-badge"><strong>/</strong> Focus Active Search Bar</span>'
        '<span class="tag-badge"><strong>c / t / i</strong> Toggle Calc / Clock / Disk Info</span>'
        '<span class="tag-badge"><strong>?</strong> Toggle Desktop Info</span>'
        '<span class="tag-badge"><strong>ESC</strong> Close Menus, Accessories &amp; Lightbox</span>'
        '</div>'
        '<div class="cta-row mt-14"><button type="button" id="gem-about-close" class="btn btn-primary gem-default-btn">OK</button></div>'
        '</div>'
        '<div class="caustic-observatory">'
        f'<img class="obs-svg-stage" src="{esc(diamond_src)}" width="128" height="128" alt="GEM Woven Diamond emblem">'
        '<span class="gem-stamp-caption">GEM VDI / AES v51</span>'
        '</div>'
        '</div></div></div>'
    )

    diskinfo_modal = (
        '<div id="gem-diskinfo-dialog" class="gem-aes-dialog gem-diskinfo is-hidden" role="dialog" aria-modal="false" aria-label="GEM Disk Information" hidden>'
        '<div class="gem-dialog-title">DISK INFORMATION</div>'
        '<div class="gem-ted-grid">'
        f'<span class="gem-ted-lbl">Drive identifier:</span><span class="gem-ted-val">{esc(cur_drive[1])}</span>'
        f'<span class="gem-ted-lbl">Active object:</span><span class="gem-ted-val">{esc(cur_drive[2])}</span>'
        '<span class="gem-ted-lbl">Disk label:</span><span class="gem-ted-val">NUCLIDE GEM V51</span>'
        '<span class="gem-ted-lbl">Mounted drives:</span><span class="gem-ted-val">____12</span>'
        '<span class="gem-ted-lbl">Programs &amp; suites:</span><span class="gem-ted-val">___144</span>'
        '<span class="gem-ted-lbl">AI field reports:</span><span class="gem-ted-val">___515</span>'
        '<span class="gem-ted-lbl">Papers / Equations:</span><span class="gem-ted-val">39 / 17</span>'
        '<span class="gem-ted-lbl">Commercial items:</span><span class="gem-ted-val">_____0</span>'
        '<span class="gem-ted-lbl">Telemetry bytes:</span><span class="gem-ted-val">_____0</span>'
        '</div>'
        '<div class="gem-dialog-actions">'
        '<button type="button" id="gem-diskinfo-close" class="btn btn-primary gem-default-btn">OK</button>'
        '</div>'
        '</div>'
    )

    calc_acc = (
        '<aside id="gem-acc-calc" class="gem-acc-win gem-acc-calc is-hidden" role="dialog" aria-label="GEM Desktop Calculator Accessory" hidden>'
        '<div class="gem-acc-bar">'
        f'<button type="button" class="gem-acc-close" data-acc-close="calc" title="Close Calculator" aria-label="Close Calculator">{GEM_CLOSE_SVG}</button>'
        '<span class="gem-acc-title">Calculator</span>'
        '</div>'
        '<div class="gem-calc-body">'
        '<div id="gem-calc-display" class="gem-calc-lcd" aria-live="polite">0</div>'
        '<div id="gem-calc-keys" class="gem-calc-keys" role="group" aria-label="GEM Calculator Keypad"></div>'
        '</div>'
        '</aside>'
    )

    clock_acc = (
        '<aside id="gem-acc-clock" class="gem-acc-win gem-acc-clock is-hidden" role="dialog" aria-label="GEM Desktop Clock Accessory" hidden>'
        '<div class="gem-acc-bar">'
        f'<button type="button" class="gem-acc-close" data-acc-close="clock" title="Close Clock" aria-label="Close Clock">{GEM_CLOSE_SVG}</button>'
        '<span class="gem-acc-title">Clock</span>'
        '</div>'
        '<div class="gem-clock-body">'
        '<div class="gem-clock-row">'
        '<button type="button" id="gem-clock-mode" class="gem-clock-icon" title="Toggle 12h / 24h clock mode" aria-label="Toggle 12h or 24h mode">&#9200;</button>'
        '<span id="gem-clock-time" class="gem-clock-time">-- : -- am</span>'
        '<button type="button" id="gem-clock-tz" class="gem-clock-note" title="Toggle Local / UTC time" aria-label="Toggle Local or UTC time">&#9834;</button>'
        '</div>'
        '<div id="gem-clock-date" class="gem-clock-date">-- / -- / ----</div>'
        '</div>'
        '</aside>'
    )

    return (
        '<div class="gem-aes-bar" role="region" aria-label="GEM AES Menu and Hardware Monitor Controls">'
        '<div class="gem-aes-top">'
        '<div class="gem-menus">'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">Desk</button>'
        '<div class="gem-dropdown is-hidden" hidden>'
        '<button type="button" data-gem-about-trigger="1"><span>Desktop Info...</span><span>&#9670;?</span></button>'
        '<button type="button" data-gem-diskinfo-trigger="1"><span>Disk Information...</span><span>&#9670;I</span></button>'
        '<div class="gem-menu-sep"></div>'
        '<button type="button" data-acc-toggle="calc"><span>Calculator</span><span>&#9670;C</span></button>'
        '<button type="button" data-acc-toggle="clock"><span>Clock / Calendar</span><span>&#9670;T</span></button>'
        '<div class="gem-menu-sep"></div>'
        f'<a href="{ctx.page("portfolio")}"><span>Nicholas Kloster CV</span><span>A:</span></a>'
        f'<a href="{ctx.page("certifications")}"><span>126+ Certs &amp; DC3</span><span>K:</span></a>'
        f'<a href="{ctx.page("projects")}"><span>144 Programs &amp; Software</span><span>B:</span></a>'
        f'<a href="{ctx.page("ai-infra")}"><span>515 AI/LLM Findings</span><span>C:</span></a>'
        '</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">File</button>'
        '<div class="gem-dropdown is-hidden" hidden>'
        '<button type="button" data-gem-diskinfo-trigger="1"><span>Show Info...</span><span>&#9670;I</span></button>'
        f'<a href="{ctx.page("portfolio")}#sec-pf-dossier"><span>Generate Hiring Dossier</span><span>CV</span></a>'
        f'<a href="{ctx.page("certifications")}"><span>Certifications &amp; DC3 Ledger</span><span>K:</span></a>'
        f'<a href="{ctx.page("research")}"><span>Browse 39 Monographs</span><span>PDF</span></a>'
        f'<a href="{ctx.page("evidence")}#sec-ev-verify"><span>Verify SHA-384 Merkle</span><span>OK</span></a>'
        '<div class="gem-menu-sep"></div>'
        f'<a href="mailto:{CONTACT}"><span>Email Nicholas Kloster</span><span>Mail</span></a>'
        '</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">View</button>'
        '<div class="gem-dropdown is-hidden" hidden>'
        '<button type="button" data-set-dock-view="icons" class="is-active" aria-pressed="true"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>Show as Icons</span><span>ICN</span></button>'
        '<button type="button" data-set-dock-view="text" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>Show as Text</span><span>TXT</span></button>'
        '<div class="gem-menu-sep"></div>'
        '<button type="button" data-win-shade-all="toggle"><span>Shade / Expand Windows</span><span>&#9650;</span></button>'
        '</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">Drives</button>'
        f'<div class="gem-dropdown is-hidden" hidden>{drive_menu_links}</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">Monitor</button>'
        '<div class="gem-dropdown is-hidden" hidden>'
        '<button type="button" data-set-monitor="teal" class="is-active" aria-pressed="true"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>PC GEM/3 EGA Teal</span><span>&#9670;1</span></button>'
        '<button type="button" data-set-monitor="sm124" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>Atari ST SM124 Mono</span><span>&#9670;2</span></button>'
        '<button type="button" data-set-monitor="crt" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>Phosphor CRT Dark</span><span>&#9670;3</span></button>'
        '</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">Font</button>'
        '<div class="gem-dropdown is-hidden" hidden>'
        '<button type="button" data-set-font="hybrid" class="is-active" aria-pressed="true"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>GEM 8x16 + Clean Prose</span><span>Def</span></button>'
        '<button type="button" data-set-font="pixel" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>Full Pixel DRI GEM 8x16</span><span>8x16</span></button>'
        '<button type="button" data-set-font="swiss" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>DRI GEM Swiss (1986)</span><span>Sans</span></button>'
        '<button type="button" data-set-font="roman" aria-pressed="false"><span class="gem-menu-lbl"><span class="gem-chk" aria-hidden="true">&#10003;</span>DRI GEM Dutch Roman</span><span>Serif</span></button>'
        '</div></div>'
        '<div class="gem-menu-item">'
        '<button type="button" class="gem-menu-btn" aria-expanded="false">Social</button>'
        f'<div class="gem-dropdown is-hidden" hidden>{social_menu_links}'
        '<div class="gem-menu-sep"></div>'
        f'<a href="mailto:{CONTACT}"><span>{CONTACT}</span><span>Mail</span></a>'
        f'<a href="mailto:{CONTACT_ZOE}"><span>{CONTACT_ZOE}</span><span>Mail</span></a>'
        '</div></div>'
        '</div>'
        '<div class="gem-monitor-strip" role="group" aria-label="1-Click GEM Hardware Monitor Switcher">'
        '<span class="gem-mon-lbl">MONITOR:</span>'
        '<button type="button" class="gem-mon-btn is-active" data-set-monitor="teal" aria-pressed="true">1: GEM/3 TEAL</button>'
        '<button type="button" class="gem-mon-btn" data-set-monitor="sm124" aria-pressed="false">2: SM124 MONO</button>'
        '<button type="button" class="gem-mon-btn" data-set-monitor="crt" aria-pressed="false">3: CRT DARK</button>'
        '</div>'
        '</div>'
        '<div class="gem-aes-status">'
        f'<span>ACTIVE: <strong>{esc(cur_drive[1])}{esc(cur_drive[2])}</strong> &middot; <span id="gem-active-monitor-readout">GEM/3 EGA TEAL (640x350)</span> <span id="gem-status-toast" class="gem-status-toast" aria-live="polite"></span></span>'
        '<div class="gem-acc-launch" role="group" aria-label="GEM Desk Accessories">'
        '<button type="button" class="gem-acc-pill" data-acc-toggle="calc">CALC.ACC</button>'
        '<button type="button" class="gem-acc-pill" data-acc-toggle="clock">CLOCK.ACC</button>'
        '<button type="button" class="gem-acc-pill" data-gem-diskinfo-trigger="1">DISK INFO</button>'
        '<button type="button" class="gem-acc-pill" data-y2k-toggle="1" aria-pressed="true">Y2K ADS: ON</button>'
        '</div>'
        '<div class="gem-social-mini">'
        '<a href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer">GitHub</a>'
        '<a href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer">X @nicholasplus</a>'
        '<a href="https://medium.com/@zellkernel" target="_blank" rel="noopener noreferrer">Medium @zellkernel</a>'
        '<a href="https://www.instagram.com/nuclideresearch/" target="_blank" rel="noopener noreferrer">IG @nuclideresearch</a>'
        '<a href="https://www.tiktok.com/@creative.intel" target="_blank" rel="noopener noreferrer">TikTok @creative.intel</a>'
        '</div>'
        '</div>'
        '</div>'
        + about_modal
        + diskinfo_modal
        + calc_acc
        + clock_acc
    )


def render_gem_drive_dock(ctx: Ctx, current_slug: str) -> str:
    cur_drive = next((d for d in GEM_DRIVES if d[0] == current_slug), GEM_DRIVES[0])
    cells = []
    for d_slug, d_let, d_file, ico_key, d_short in GEM_DRIVES:
        cls = "gem-drive-icon is-current" if d_slug == current_slug else "gem-drive-icon"
        cur_attr = ' aria-current="page"' if d_slug == current_slug else ""
        cells.append(
            f'<a class="{cls}" href="{ctx.page(d_slug)}"{cur_attr}>'
            + gem_icon_svg(ico_key)
            + f'<span class="gem-drive-tag">{esc(d_let)}{esc(d_file)}</span>'
            + f'<span class="gem-drive-sub">{esc(d_short)}</span>'
            + '</a>'
        )
    wrap_cls = "gem-dock-wrap" if current_slug == "home" else "gem-dock-wrap gem-dock-compact"
    return (
        f'<div class="{wrap_cls}">'
        '<button type="button" id="gem-dock-mobile-toggle" class="gem-dock-mobile-toggle" aria-expanded="false" aria-controls="gem-drive-dock-nav">'
        f'<span>MOUNTED DRIVES (12) &middot; {esc(cur_drive[1])}{esc(cur_drive[2])}</span>'
        '<span class="gem-dock-toggle-pill">SHOW DRIVES &#9660;</span>'
        '</button>'
        '<nav id="gem-drive-dock-nav" class="gem-drive-dock" aria-label="GEM Desktop Disk Drives and Applications">'
        + "".join(cells)
        + '</nav></div>'
    )


def render_drive_jump_bar(jumps: list[tuple[str, str]]) -> str:
    if not jumps:
        return ""
    links = "".join(
        f'<a class="drive-jump-link" href="#{esc(anchor)}">{esc(lbl)}</a>'
        for anchor, lbl in jumps
    )
    return (
        '<nav class="drive-jump-bar" aria-label="Jump to sections on this drive">'
        '<span class="drive-jump-lbl">On This Drive:</span>'
        + links
        + '</nav>'
    )


def render_wayfinder_band(ctx: Ctx, current_slug: str) -> str:
    idx = next((i for i, d in enumerate(GEM_DRIVES) if d[0] == current_slug), 0)
    prev_d = GEM_DRIVES[(idx - 1) % len(GEM_DRIVES)]
    next_d = GEM_DRIVES[(idx + 1) % len(GEM_DRIVES)]
    inner = (
        '<div class="gem-wayfinder">'
        f'<a class="wayfinder-card" href="{ctx.page(prev_d[0])}">'
        f'<span class="wayfinder-dir">&larr; Previous Drive ({esc(prev_d[1])}{esc(prev_d[2])})</span>'
        f'<span class="wayfinder-title">{esc(prev_d[4])}</span>'
        '<span class="wayfinder-desc">Return to the previous wing of the GEM OS Master Portfolio.</span>'
        '</a>'
        f'<a class="wayfinder-card wayfinder-card-next" href="{ctx.page(next_d[0])}">'
        f'<span class="wayfinder-dir">Next Recommended Drive ({esc(next_d[1])}{esc(next_d[2])}) &rarr;</span>'
        f'<span class="wayfinder-title">{esc(next_d[4])}</span>'
        '<span class="wayfinder-desc">Continue exploring the verified Nuclide Research architecture.</span>'
        '</a>'
        '</div>'
    )
    return band(
        "Continue Exploring the GEM OS Archive",
        "Move cleanly to the next mounted drive or return to the Master Desktop.",
        inner,
        f"wayfinder-{current_slug}",
        label="NEXT DRIVE",
        win_path=f"GEM:\\WAYFINDER\\NEXT_FROM_{current_slug.upper().replace('-', '_')}.NAV",
    )


def shot_card(ctx: Ctx, fn: str, width: int, height: int, alt: str, title: str, desc: str, cat: str = "") -> str:
    cat_attr = f' data-shot-cat="{esc(cat)}"' if cat else ""
    src = ctx.asset(f"assets/screenshots/{fn}")
    return (
        f'<article class="shot-card"{cat_attr}>'
        f'<div class="app-shot-frame"><img src="{esc(src)}" width="{width}" height="{height}" decoding="async" alt="{esc(alt)}"></div>'
        f'<h3>{esc(title)}</h3>'
        f'<p>{esc(desc)}</p>'
        '</article>'
    )


def _cp_svg_box(x: int, y: int, w: int, h: int, title: str, l1: str, l2: str, accent: str = "#2E6E86") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    sans = "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, sans-serif"
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="2" fill="#191F2B" stroke="{accent}" stroke-width="1.8"/>'
        f'<text x="{x + 16}" y="{y + 28}" fill="#53A4C2" font-family="{mono}" font-size="11" font-weight="600">{esc(title)}</text>'
        f'<text x="{x + 16}" y="{y + 54}" fill="#F2F5F8" font-family="{sans}" font-size="13.5" font-weight="600">{esc(l1)}</text>'
        f'<text x="{x + 16}" y="{y + 78}" fill="#9BA6B8" font-family="{mono}" font-size="11.5">{esc(l2)}</text>'
    )


def _cp_svg_arrow(x1: int, y1: int, x2: int, y2: int, label: str = "") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    mx = (x1 + x2) // 2
    lbl = (
        f'<text x="{mx}" y="{y1 - 10}" text-anchor="middle" fill="#8CD3B5" font-family="{mono}" font-size="10.5" font-weight="600">{esc(label)}</text>'
        if label else ""
    )
    return (
        f'<line x1="{x1}" y1="{y1}" x2="{x2 - 7}" y2="{y2}" stroke="#53A4C2" stroke-width="1.8"/>'
        f'<polygon points="{x2},{y2} {x2 - 9},{y2 - 5} {x2 - 9},{y2 + 5}" fill="#53A4C2"/>'
        + lbl
    )


def _cp_svg_wrap(title: str, header_left: str, header_right: str, inner: str, footer_text: str) -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg class="cp-arch-svg" viewBox="0 0 880 226" width="880" height="226" role="img" '
        f'aria-label="{esc(title)}" xmlns="http://www.w3.org/2000/svg">'
        f'<title>{esc(title)}</title>'
        '<rect x="1" y="1" width="878" height="224" rx="2" fill="#0F131B" stroke="#53A4C2" stroke-width="1.8"/>'
        f'<text x="22" y="28" fill="#53A4C2" font-family="{mono}" font-size="11.5" font-weight="600">{esc(header_left)}</text>'
        f'<text x="858" y="28" text-anchor="end" fill="#9BA6B8" font-family="{mono}" font-size="11">{esc(header_right)}</text>'
        '<line x1="20" y1="40" x2="860" y2="40" stroke="#262932" stroke-width="1"/>'
        + inner
        + '<line x1="20" y1="190" x2="860" y2="190" stroke="#262932" stroke-width="1"/>'
        f'<text x="22" y="210" fill="#E9E3D3" font-family="{mono}" font-size="11">{esc(footer_text)}</text>'
        '</svg>'
    )


CP_STACK_LAYERS: list[dict[str, object]] = [
    {
        "key": "ics",
        "kicker": "Layer 1 - OT / Control",
        "label": "SCADA & PLC",
        "heading": "Supervisory LabVIEW 8.2 PE Heaps to Siemens S7-300 MC7 Bytecode",
        "summary": (
            "Unpacks compiled LabVIEW 8.2 Windows PE executables (LVAR resource forks and zlib-compressed DFDS default data heaps) "
            "without executing VICD machine code, extracts TCP/102 RFC 1006 COTP CR plus Siemens S5 FETCH/WRITE telegrams (DB10/DB20), "
            "and joins STEP 7 dBase III/IV tables to disassemble S7-300 OB1 -> UC FC 1 MC7 bytecode mapping PIW 272..286 and 13-bit BCD RF words on PQW 10."
        ),
        "cmd": "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "case_anchor": "case-study-1",
        "metrics": [
            ("18 VIs + PE", "LVAR DFDS zlib heaps decoded"),
            ("TCP/102 TSAP", "RFC 1006 CR + S5 DB10 / DB20"),
            ("19 S7 Blocks", "30 symbols, 12 MC7 call edges"),
            ("118 / 118", "Unit tests, commit aa21afef01a0"),
        ],
        "svg": _cp_svg_wrap(
            "SCADA and PLC cross-layer control-flow diagram",
            "LAYER 1 // ABLATION LABVIEW + ABLATION STEP7",
            "READ-ONLY STATIC PARSE - 0 EXEC",
            _cp_svg_box(22, 58, 250, 114, "1. LABVIEW 8.2 PE (.EXE)", "RSRC LVAR -> DFDS Heap", "zlib <=64MiB / BDPW MD5 check")
            + _cp_svg_arrow(272, 115, 316, 115, "TCP/102")
            + _cp_svg_box(316, 58, 248, 114, "2. RFC 1006 + S5 PDU", "COTP CR + FETCH / WRITE", "Targets DB10 (Cmd) & DB20 (Stat)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "MC7")
            + _cp_svg_box(608, 58, 250, 114, "3. SIEMENS S7-300 CPU", "OB1 -> UC FC 1 Disassembly", "PIW 272..286 <-> PQW 10 (13b BCD)", "#8CD3B5"),
            "Verified: ISCOOL (065ecdf289c3) + HRS Slit Control (009556219900) - automatic creator-name redaction",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation labview", "ablation step7"],\n'
            '  "pe_container": {"file_signature": "RSRC", "archive": "LVAR", "heap": "DFDS", "vis_recovered": 18},\n'
            '  "wire_telegrams": {"port": 102, "transport": "RFC1006_COTP_CR", "s5_ops": ["FETCH DB20", "WRITE DB10"]},\n'
            '  "plc_mc7": {"entry": "OB1 -> UC FC 1", "analog_in": "PIW 272..286", "rf_bcd_out": "PQW 10 (13-bit)"},\n'
            '  "verified_tests": "118/118 PASS (aa21afef01a0)"\n'
            '}'
        ),
    },
    {
        "key": "wire",
        "kicker": "Layer 2 - L2 Ethernet",
        "label": "Wire Forensics",
        "heading": "EtherType 0x8765 Packet-5740 Race & 212,418-Frame GMII Byte-Slip Dissection",
        "summary": (
            "Solves the 2,001-frame EtherType 0x8765 capture (slice 4000..6000) via the exact sequence invariant "
            "N_orig = hsio_seq + host_seq + 1 (mapping saved packet #1741 to live Frame 5740), isolating a 77 us FPGA 0xd000 pre-ACK FIFO flush race "
            "that shifts Stream 0x01 +1 event ahead across 15 bursts, while streaming 212,418 strobe_delay frames to catch 6 GMII byte-slips."
        ),
        "cmd": "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "case_anchor": "case-study-2",
        "metrics": [
            ("Frame 5740", "Saved #1741, 77 us 0xd000 race"),
            ("Stream 0x01 +1", "Event skew across 15 bursts"),
            ("212,418 Frames", "6 GMII 0x6501 / 0x87ee slips"),
            ("83 / 83", "Unit tests, commit 62ebc564eca6"),
        ],
        "svg": _cp_svg_wrap(
            "EtherType 0x8765 packet race and GMII byte-slip diagram",
            "LAYER 2 // ABLATION DAQ (ETHERTYPE 0x8765)",
            "CRC-16 CCITT 0x1021 (SEED 0x8765) - 100% VALID",
            _cp_svg_box(22, 58, 250, 114, "1. SEQUENCE INVARIANT", "N_orig = hsio_seq + host_seq + 1", "2,001 frames - #1741 == Frame 5740")
            + _cp_svg_arrow(272, 115, 316, 115, "+77 us")
            + _cp_svg_box(316, 58, 248, 114, "2. 0xD000 FIFO FLUSH RACE", "Unsolicited Pre-ACK Flush", "Stream 0x01 shifted +1 (15 bursts)", "#F59E0B")
            + _cp_svg_arrow(564, 115, 608, 115, "212.4k")
            + _cp_svg_box(608, 58, 250, 114, "3. GMII & ASIC BITSTREAM", "6x 0x6501/0x87ee Byte-Slips", "ABCN/BCC 11,434 FET -> ABC130+HCC", "#53A4C2"),
            "Verified: wireshark_funny_packet_5740.pcap (d5242173f9bf) + strobe_delay.txt.gz (44 SCTDAQ runs)",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation daq",\n'
            '  "ethertype": "0x8765",\n'
            '  "invariant": "N_orig = hsio_seq + host_seq + 1",\n'
            '  "root_cause": {"saved_idx": 1741, "live_frame": 5740, "delta_us": 77, "opcode": "0xd000", "stream_01_skew": "+1"},\n'
            '  "strobe_stream": {"frames": 212418, "gmii_byte_slips": 6, "ethertypes_seen": ["0x6501", "0x87ee"]}\n'
            '}'
        ),
    },
    {
        "key": "rootfs",
        "kicker": "Layer 3 - Embedded Linux",
        "label": "ZynqMP Rootfs & Boot",
        "heading": "Zero-Unpack 4.32 GB ZynqMP Rootfs Streaming, XCZU4EG PL Diff & I2C Bus Recovery",
        "summary": (
            "Streams a 4.32 GB (122,813-entry) Zynq UltraScale+ rootfs tar archive in bounded memory without disk extraction, "
            "verifies a 2,090,907-byte raw XCZU4EG programmable-logic payload diff between BOOT.BIN and hot-loaded .bit.bin, "
            "audits unsigned U-Boot FIT images, and recovers /dev/i2c-13 Si5345 clock and /dev/i2c-5 SFP+ optical bus topologies."
        ),
        "cmd": "ablation rootfs emp_rootfs.tar --inventory --json && ablation fit image.ub --json && ablation hwmap usr/local/bin/emp-tool --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("4.32 GB Tar", "122,813 entries, 0 disk unpack"),
            ("2,090,907 B", "Raw XCZU4EG PL BOOT.BIN diff"),
            ("Unsigned FIT", "U-Boot FDT / DTBO boot audit"),
            ("I2C-13 & I2C-5", "Si5345 clock + SFP+ optics"),
        ],
        "svg": _cp_svg_wrap(
            "ZynqMP streaming rootfs, PL bitstream diff, and I2C bus recovery diagram",
            "LAYER 3 // ABLATION ROOTFS + ABLATION FIT + ABLATION HWMAP",
            "BOUNDED MEMORY STREAM - ZERO TEMP UNPACK",
            _cp_svg_box(22, 58, 250, 114, "1. STREAMING ROOTFS TAR", "4.32 GB - 122,813 Entries", "383 inventory + 39 userland ELFs")
            + _cp_svg_arrow(272, 115, 316, 115, "PL Diff")
            + _cp_svg_box(316, 58, 248, 114, "2. XCZU4EG BOOT & FIT", "2,090,907 B Bitstream Diff", "BOOT.BIN vs .bit.bin - Unsigned FIT", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ioctl")
            + _cp_svg_box(608, 58, 250, 114, "3. HW BUS TOPOLOGY", "/dev/i2c-13 & /dev/i2c-5", "Si5345 PLL + SFP+ Optical Transceiver", "#8CD3B5"),
            "Verified: ZynqMP XCZU4EG TE0807 - 3-way FPGA Manager hot-load + HwBusMapper ioctl/mmap recovery",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation rootfs", "ablation fit", "ablation hwmap"],\n'
            '  "rootfs_stream": {"bytes_gb": 4.32, "tar_entries": 122813, "disk_unpack_bytes": 0, "elf_total": 422},\n'
            '  "pl_bitstream_diff": {"part": "XCZU4EG", "raw_payload_bytes": 2090907, "fit_signed": false},\n'
            '  "i2c_buses": {"/dev/i2c-13": "Si5345 jitter attenuator", "/dev/i2c-5": "SFP+ transceiver monitor"}\n'
            '}'
        ),
    },
    {
        "key": "axi",
        "kicker": "Layer 4 - Hardware / DTBO",
        "label": "4-Layer AXI & UIO",
        "heading": "Exact 13/13 Four-Layer Vivado BD, VHDL Regmap, DTBO generic-uio & ELF Reconciliation",
        "summary": (
            "Cross-checks Vivado .bd JSON and Tcl address segments against IEEE 1685 IP-XACT / VHDL register packages, "
            "Linux .dtbo generic-uio overlays (0xA0000000..0xA00C0000, GIC SPI 89..108), and 422 rootfs ARM64 ELFs "
            "(libuio.so, AMAC_Test, PeekPokeUio, endeavourTest), catching /root/s-EMPT chmod go+rw /dev/uio* world-writable MMIO."
        ),
        "cmd": "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --dtbo emp_TE0807.dtbo --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("13 / 13 UIO", "0 unmapped, 13/13 GIC SPI match"),
            ("0xA000..A00C", "12x emp_lpgbt + 1x itkspp2 MMIO"),
            ("422 ARM64 ELFs", "383 inventory + 39 UIO consumers"),
            ("93 / 93", "Unit tests, commit ca6282b49133"),
        ],
        "svg": _cp_svg_wrap(
            "Four-layer AXI, VHDL register map, Linux DTBO generic-uio, and ARM64 ELF correlation diagram",
            "LAYER 4 // ABLATION AXIMAP (4-LAYER RECONCILIATION)",
            "13/13 APERTURES - 13/13 GIC SPI 89..108",
            _cp_svg_box(22, 58, 250, 114, "1. VIVADO .BD + VHDL REGS", "M_AXI_HPM0_FPD + airhdl", "0xA0000000..0xA00C0000 (12x GTHE4)")
            + _cp_svg_arrow(272, 115, 316, 115, "13/13")
            + _cp_svg_box(316, 58, 248, 114, "2. LINUX .DTBO OVERLAY", "generic-uio + GIC SPI 89..108", "12 emp_lpgbt + emp_itkspp2_interface", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "mmap")
            + _cp_svg_box(608, 58, 250, 114, "3. 422 ELFS & /ROOT/S-EMPT", "libuio.so - PeekPokeUio", "chmod go+rw /dev/uio* (0666 MMIO)", "#F59E0B"),
            "Verified: 0 aperture truncations - 0 unmapped DTBO nodes - 10.24 Gbps lpGBT channels reconciled",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation aximap",\n'
            '  "apertures": {"range": "0xA0000000..0xA00C0000", "matched_dtbo_uio": "13/13", "gic_spi": "89..96, 104..108"},\n'
            '  "elf_consumers": ["libuio.so", "AMAC_Test", "PeekPokeUio", "endeavourTest"],\n'
            '  "finding": {"severity": "HIGH", "source": "/root/s-EMPT", "rule": "chmod go+rw /dev/uio0..12"},\n'
            '  "verified_tests": "93/93 PASS (ca6282b49133)"\n'
            '}'
        ),
    },
    {
        "key": "pcie",
        "kicker": "Layer 5 - Ring-0 & Debug",
        "label": "PCIe DMA & Debug Hubs",
        "heading": "Wupper PCIe BAR Register Maps, Unchecked remap_pfn_range() & Versal LTX VIO Injection",
        "summary": (
            "Parses FELIX/Wupper YAML schemas without PyYAML (v5.5: 1,412 BAR0/1/2 registers, 4,924 bitfields), flags wupper_mmap() "
            "unvalidated remap_pfn_range() (/dev/mem equivalent) and 0666 /dev/wupper + /dev/cmem_rcc nodes, and audits 35 Track 4 "
            ".ltx/.cdc debug manifests exposing 8,684 internal RTL bits plus 40 runtime-writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000."
        ),
        "cmd": "ablation daq felix-wupper-tree --json && ablation ltx fpga_manifests_dir --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("1,412 BAR Regs", "4,924 bitfields across 37 schemas"),
            ("0666 + PFN mmap", "Unchecked remap_pfn_range()"),
            ("35 LTX / CDC", "8,684 RTL bits, 40 writable VIO"),
            ("163 / 163", "LTX fleet tests, d9ba018d2d44"),
        ],
        "svg": _cp_svg_wrap(
            "Wupper PCIe DMA ring-0 mmap audit and Versal NoC debug hub VIO injection diagram",
            "LAYER 5 // ABLATION DAQ (WUPPER) + ABLATION LTX",
            "870 HDL FILES - 1,294 ITSDAQ .BIT - 492 HSIO PROM/BIT",
            _cp_svg_box(22, 58, 250, 114, "1. FELIX REGMAP v5.5 YAML", "1,412 BAR0/1/2 Registers", "4,924 bitfields - 37 schema versions")
            + _cp_svg_arrow(272, 115, 316, 115, "Ring-0")
            + _cp_svg_box(316, 58, 248, 114, "2. WUPPER & CMEM_RCC KO", "Unchecked remap_pfn_range()", "0666 /dev/wupper - cross-PID DMA", "#F87171")
            + _cp_svg_arrow(564, 115, 608, 115, "NoC Hub")
            + _cp_svg_box(608, 58, 250, 114, "3. 35 .LTX / .CDC PROBES", "8,684 Tapped RTL Bits", "40 AXIS_VIO_V1 @ 0x000003FFC0000000", "#F59E0B"),
            "Verified: 22 kernel driver findings + 40.079679 MHz LHC clock + 100% Virtex-4 PROM bit-reversal parity",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation daq", "ablation ltx"],\n'
            '  "wupper_regmap_v5_5": {"bar_registers": 1412, "bitfields": 4924, "driver_findings": 22},\n'
            '  "critical_finding": "DAQ-DRV-ARBITRARY-PHYS-MMAP (wupper_mmap unchecked remap_pfn_range on 0666 node)",\n'
            '  "debug_fabric": {"manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40, "noc_hub": "0x000003FFC0000000"}\n'
            '}'
        ),
    },
    {
        "key": "silicon",
        "kicker": "Layer 6 - Stacked Silicon",
        "label": "4-SLR Versal Silicon",
        "heading": "4-SLR Versal xcvp1802 XSA, 21 SsitSyncSlaves Barriers & Dual MicroBlaze PLM/PSM CFG",
        "summary": (
            "Dissects 4-SLR xcvp1802 system.xsa archives across 31,256 CDO v2.0 commands and 21 SsitSyncSlaves inter-die barriers, "
            "tracks IPbus scaling from 0x201_0000_0000 (2 SLR0 RAMB36) to 4-SLR ipb_axi_slr0..3 (410 Core1990 RAMB36 in .mmi), "
            "and recovers dual EM_MICROBLAZE CFGs across plm.elf (99.88% .text, 366 CFG funcs) and psm_fw.elf (100.00% .text, 187 CFG funcs)."
        ),
        "cmd": "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "case_anchor": "case-study-4",
        "metrics": [
            ("31,256 CDO Cmds", "21 SsitSyncSlaves 4-SLR barriers"),
            ("2 -> 410 RAMB36", "4x per-SLR ipb_axi_slr0..3 NoC"),
            ("99.88% / 100%", "plm.elf + psm_fw.elf CFG decode"),
            ("189 / 189", "Unit tests, commit 85de4c23b839"),
        ],
        "svg": _cp_svg_wrap(
            "4-SLR Versal xcvp1802 stacked silicon CDO barriers, NoC IPbus scaling, and MicroBlaze PLM/PSM CFG diagram",
            "LAYER 6 // ABLATION XSA (4-SLR VERSAL XCVP1802 SSIT)",
            "XXE-SAFE XSA/HWH/BDA/MMI - PURE-PYTHON EM_MICROBLAZE",
            _cp_svg_box(22, 58, 250, 114, "1. 4-SLR PDI & CDO v2.0", "31,256 Commands Parsed", "21 SsitSyncSlaves across SLR0..SLR3")
            + _cp_svg_arrow(272, 115, 316, 115, "NoC/MMI")
            + _cp_svg_box(316, 58, 248, 114, "2. NOC IPBUS & BRAM MMI", "0x201_0000_0000 -> 4x SLR", "2 -> 410 RAMB36 (SLR0 / SLR2 / SLR3)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ELF32")
            + _cp_svg_box(608, 58, 250, 114, "3. DUAL MICROBLAZE CFG", "plm.elf 99.88% / psm 100%", "722 syms - 366+187 CFG - 63 crypto", "#8CD3B5"),
            "Verified: VPK180 project-spec.tar.gz (ccbec5f2a75c) + 4x Vivado 2025.2 gcm4_*.xsa (948.51 MB)",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation xsa",\n'
            '  "device": "xcvp1802 (4-SLR SSIT)",\n'
            '  "cdo_stream": {"commands": 31256, "ssit_sync_barriers": 21, "ipbus_scaling": "0x20100000000 -> ipb_axi_slr0..3"},\n'
            '  "mmi_bram": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n'
            '  "microblaze_cfg": {"plm_elf": "99.88% (366 funcs)", "psm_fw_elf": "100.00% (187 funcs)"}\n'
            '}'
        ),
    },
]


def render_cyber_physical_explorer(ctx: Ctx) -> str:
    tabs_html: list[str] = []
    panels_html: list[str] = []
    for idx, layer in enumerate(CP_STACK_LAYERS):
        key = str(layer["key"])
        is_first = idx == 0
        act_cls = "cp-tab-btn is-active" if is_first else "cp-tab-btn"
        aria_sel = "true" if is_first else "false"
        tab_idx = "0" if is_first else "-1"
        tabs_html.append(
            f'<button type="button" role="tab" id="cp-tab-{esc(key)}" class="{act_cls}" '
            f'data-cp-tab="{esc(key)}" aria-controls="cp-panel-{esc(key)}" '
            f'aria-selected="{aria_sel}" tabindex="{tab_idx}">'
            f'<span class="cp-tab-kicker">{esc(str(layer["kicker"]))}</span>'
            f'<span class="cp-tab-label">{esc(str(layer["label"]))}</span>'
            '</button>'
        )

        metrics_tiles = "".join(
            f'<div class="cp-metric-tile"><strong>{esc(m_val)}</strong><span>{esc(m_lbl)}</span></div>'
            for m_val, m_lbl in layer["metrics"]  # type: ignore[index]
        )
        cmd_str = str(layer["cmd"])
        anchor = str(layer["case_anchor"])
        ev_href = f'{ctx.page("evidence")}#sec-{anchor}'
        panel_cls = "cp-panel" if is_first else "cp-panel is-hidden"
        hidden_attr = "" if is_first else " hidden"

        panels_html.append(
            f'<div id="cp-panel-{esc(key)}" class="{panel_cls}" role="tabpanel" '
            f'aria-labelledby="cp-tab-{esc(key)}" data-cp-panel="{esc(key)}"{hidden_attr}>'
            f'<div class="cp-diagram-frame">{layer["svg"]}</div>'
            f'<div class="cp-cmd-bar">'
            f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
            f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy Command</button>'
            '</div>'
            '<div class="cp-detail-grid">'
            '<div class="cp-summary-card">'
            f'<h3>{esc(str(layer["heading"]))}</h3>'
            f'<p>{esc(str(layer["summary"]))}</p>'
            f'<div class="cp-metric-grid">{metrics_tiles}</div>'
            f'<a class="editorial-link" href="{ev_href}">Read Full Case-Study Writeup {ARROW}</a>'
            '</div>'
            '<div class="cp-json-card">'
            '<div class="cp-json-head"><span>VERIFIED JSON RECEIPT</span><span>PURE PYTHON STDLIB</span></div>'
            f'<pre class="cp-json-box"><code>{esc(str(layer["json"]))}</code></pre>'
            '</div>'
            '</div>'
            '</div>'
        )

    return (
        '<div id="cyber-physical-stack-explorer" class="cp-explorer">'
        '<div class="cp-tablist" role="tablist" aria-label="Six-layer cyber-physical stack explorer">'
        + "".join(tabs_html)
        + '</div>'
        + "".join(panels_html)
        + f'<div class="mono-disclaimer-banner">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        + '</div>'
    )


def render_active_public_repos_grid(ctx: Ctx, limit: int | None = None) -> str:
    subset = ACTIVE_PUBLIC_REPOS if limit is None else ACTIVE_PUBLIC_REPOS[:limit]
    cards = []
    for name, slug, lang, scope in subset:
        prog_href = f'{ctx.page("projects")}?program={esc(slug)}'
        cards.append(
            '<article class="repo-card card-featured">'
            f'<div class="proof-kicker"><span>NUCLIDE SOFTWARE</span><span class="tag-badge tag-badge-emerald">{esc(lang)}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<p>{esc(scope)}</p>'
            f'<a class="editorial-link" href="{prog_href}">Inspect &amp; Download Program {ARROW}</a>'
            '</article>'
        )
    return '<div class="repo-grid">' + "".join(cards) + '</div>'


def render_security_os_simulator() -> str:
    return (
        '<div id="security-os-simulator" class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">UNIFIED 5-PLANE SECURITY OS // ABLATION + GEM + ZOE + CEROTTO + KEVLAR</span>'
        '<span class="eq-verdict">91.26% TOKEN REDUCTION</span></div>'
        '<h3>Side-by-Side Security Operating System &amp; Edmonds-Karp CFG Min-Cut Simulator</h3>'
        '<p class="band-desc">Select a real firmware or binary target to trace how our 4 MB GEM OS UMA airlock, ABL&#8704;TION static dissector, '
        'Zoe Qwen4-35B-A3B (:8088, top_logprobs=16) white-box gate, KEVLAR MCP firewall, and CEROTTO SHA-384 ledger cut external AI tokens by 91.26%.</p>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-target">Target Firmware / Binary Artifact</label>'
        '<select id="secos-target" class="select-input">'
        '<option value="uio">ZynqMP ARM64 libuio.so + PeekPokeUio (16,255 -> 1,217 benchmark)</option>'
        '<option value="versal">4-SLR Versal xcvp1802 plm.elf (366 EM_MICROBLAZE CFG funcs)</option>'
        '<option value="step7">LabVIEW 8.2 PE LVAR + Siemens S7-300 MC7 OB1->FC1</option>'
        '<option value="nonstop">Tandem NonStop Code 700 MIPS32-BE (2.85M words)</option>'
        '</select>'
        '</div>'
        '<div class="eq-control">'
        '<label for="secos-tau"><span>White-Box Gate Threshold tau</span><strong id="secos-tau-val">0.16</strong></label>'
        '<input id="secos-tau" class="eq-range" type="range" min="0.05" max="0.35" step="0.01" value="0.16">'
        '</div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-kevlar-mode">4 MB GEM OS Airlock &amp; KEVLAR Egress Policy</label>'
        '<select id="secos-kevlar-mode" class="select-input">'
        '<option value="strict">BYO-AI Crux-Only (KEVLAR + Lab Redacted)</option>'
        '<option value="airgap">100% Air-Gapped Local Loopback (0 External Tokens)</option>'
        '</select>'
        '</div>'
        '</div>'
        '<div id="secos-output" aria-live="polite">Computing...</div>'
        '</div>'
        '</div>'
    )


def hero_emblem_split(ctx: Ctx, copy_html: str, asset_rel: str, caption: str, alt: str) -> str:
    src = ctx.asset(asset_rel)
    return (
        '<div class="hero-split">'
        f'<div class="hero-copy">{copy_html}</div>'
        '<div class="caustic-observatory">'
        f'<img class="obs-svg-stage" src="{esc(src)}" width="176" height="176" alt="{esc(alt)}">'
        f'<span class="gem-stamp-caption">{esc(caption)}</span>'
        '</div>'
        '</div>'
    )


def page_hero_window(win_title: str, info_left: str, inner_html: str, cls: str = "page-top") -> str:
    return (
        f'<section class="{cls} is-active-win">'
        + gem_window_chrome(win_title, info_left, shadeable=False)
        + gem_window_rails(inner_html)
        + '</section>'
    )


def body_home(ctx: Ctx) -> str:
    diamond_src = ctx.asset("assets/brand/gem-woven-diamond.svg")
    hero_inner = (
        '<div class="hero-split">'
        '<div class="hero-copy">'
        '<span class="eyebrow">DIGITAL RESEARCH GEM OS MASTER DESKTOP (v51)</span>'
        '<h1><span class="display-serif">Nicholas Michael Kloster</span>: Security, AI Infrastructure &amp; Open Equations</h1>'
        '<p class="hero-sub">Welcome to the complete GEM OS Master Portfolio of Nicholas Michael Kloster - Founder of Nuclide Research, '
        'U.S. Army Combat Veteran (SSG, 11B3O), discoverer of 6 assigned CVEs (up to CVSS 9.0 Critical) and CISA ICS Advisory ICSA-25-140-11, '
        'and creator of ABL&#8704;TION + GEM, Zoe &amp; the 9 Sisters, 144 downloadable Programs &amp; Software (including BARE, aimap, KEVLAR, CEROTTO, and the Visor Suite), '
        '515 AI/LLM infrastructure findings, 39 open monographs, and 17 unified equations. Nothing is for sale; inspect on-site or download directly via Google Drive.</p>'
        f'<div class="cta-row">{btn(ctx, "portfolio", "Principal Portfolio (A:)", "btn-primary")}'
        f'{btn(ctx, "projects", "144 Programs & Software (B:)", "btn-secondary")}'
        f'{btn(ctx, "ablation", "Ablation Updates (D:)", "btn-secondary")}'
        f'{btn(ctx, "equations", "17-Equation Lab (G:)", "btn-quiet")}</div>'
        + render_social_chips()
        + '</div>'
        '<div class="caustic-observatory">'
        f'<img class="obs-svg-stage" src="{esc(diamond_src)}" width="176" height="176" alt="Digital Research GEM Woven Diamond emblem">'
        '<span class="gem-stamp-caption">REAL DRI GEM 8x16 WOFF2 + DESKHI.ICN</span>'
        '</div>'
        '</div>'
        '<div class="metric-strip" aria-label="Master portfolio verified counters">'
        '<div class="metric-cell"><span class="metric-val">144</span><span class="metric-lbl">Programs &amp; Software</span><span class="metric-note">On-site inspector + direct Drive .zip downloads</span></div>'
        '<div class="metric-cell"><span class="metric-val">515</span><span class="metric-lbl">AI/LLM Findings</span><span class="metric-note">33 categories, 111 platforms &amp; 12 Wires</span></div>'
        '<div class="metric-cell"><span class="metric-val">6 + 4</span><span class="metric-lbl">CVEs &amp; Credits</span><span class="metric-note">Up to CVSS 9.0 Crit + CISA ICSA-25-140-11</span></div>'
        '<div class="metric-cell"><span class="metric-val">39</span><span class="metric-lbl">Monographs</span><span class="metric-note">Complete open archive (#01-#39)</span></div>'
        '<div class="metric-cell"><span class="metric-val">17</span><span class="metric-lbl">Equations</span><span class="metric-note">Live JS/SVG solvers &amp; 96.28% token cut</span></div>'
        '<div class="metric-cell"><span class="metric-val">1,008+</span><span class="metric-lbl">Indexed Modules</span><span class="metric-note">432 Ablation passes + 27 local AI models</span></div>'
        '</div>'
    )

    atlas_tabs = (
        '<div class="filter-bar">'
        '<div class="filter-pills" role="tablist" aria-label="GEM Master Portfolio quick preview">'
        '<button type="button" class="filter-pill is-active" role="tab" aria-selected="true" tabindex="0" data-atlas-tab="portfolio">A: Principal Portfolio &amp; CVEs</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="repos">B: 144 Programs &amp; Software</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="aiinfra">C: 515 AI/LLM Infra Stories</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="ablation">D: Ablation + GEM Security OS</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="zoe">E: Zoe, 9 Sisters &amp; 39 Papers</button>'
        '</div>'
        '</div>'
        '<div class="atlas-card card-featured" role="tabpanel" data-atlas-panel="portfolio">'
        '<span class="atlas-code">DRIVE A:\\PORTFOLIO.APP</span>'
        '<h3>6 Assigned CVEs, CISA ICS Advisory, U.S. Army SSG Record &amp; 1-Click Hiring Dossier</h3>'
        '<p>Independent discoverer of CVE-2026-76420 (CVSS 9.0 Critical), CVE-2025-4364 (CISA ICS ICSA-25-140-11, CVSS 8.7), CVE-2026-76412 (8.5), CVE-2026-76413 (8.5), CVE-2026-76447, CVE-2026-20241, and 4 Cisco ISE hardening credits. Former U.S. Army Staff Sergeant (11B3O, 2x Afghanistan combat deployments, ARCOM with C Device), Louisiana GETS/WPS Administrator, and holder of 126 verified credentials across DoD DC3 (62 completed / 109 enrolled rows), CISA/INL ICS (17), FEMA EMI (22, 6.90 CEUs), TEEX (6 certified), DCSA/CDSE, DAU, and CompTIA Network+.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "portfolio", "Open Full Portfolio & CV Builder", "btn-primary")}{btn(ctx, "certifications", "126+ Certs & DC3 Archive (K:)", "btn-secondary")}{btn(ctx, "about", "All Social Media Accounts", "btn-quiet")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="repos" hidden>'
        '<span class="atlas-code">DRIVE B:\\SOFTWARE.DIR</span>'
        '<h3>Every Program &amp; Software Package Built: 144 Programs With Direct Google Drive Downloads</h3>'
        '<p>Inspect and download clean, secret-audited, SHA-384-sealed software packages directly on-site via Google Drive: BARE (Rust binary engine), aimap (Go AI infra scanner), ABLATION v2.98.0, Zoe, KEVLAR, CEROTTO, SafeConvert, metrix, fieldwork, det, white-bronco, guiai-lab, the Visor Suite, and Digital Research GEM 1986 Archive.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "projects", "Open All 144 Programs & Software", "btn-primary")}{btn(ctx, "capabilities", "39-ISA & Hardware Matrix", "btn-secondary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="aiinfra" hidden>'
        '<span class="atlas-code">DRIVE C:\\AI_INFRA.APP</span>'
        '<h3>33-Category AI/LLM Exposure Atlas, 111 Platforms, 12 Full Wires &amp; 515 Field Reports</h3>'
        '<p>Explore our complete population surveys and redacted case studies across Ollama, vLLM, BentoML, Streamlit, Weaviate, Qdrant, MLflow, Langfuse, Arize Phoenix, Ray/ShadowRay 2.0, Argo, Kubecost, and MCP servers, plus all 12 full-length Nuclide Wires stories on slopsquatting, sleeper weights, RAG tenant boundaries, and GPU Operator isolation.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "ai-infra", "Open AI/LLM Infrastructure Atlas", "btn-primary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="ablation" hidden>'
        '<span class="atlas-code">DRIVE D:\\ABLATION.PRG</span>'
        '<h3>39-ISA Static Parity, 6-Layer Cyber-Physical Analyzers &amp; 91.26% Security OS</h3>'
        '<p>Pure-stdlib binary dissection from SCADA LabVIEW/STEP 7 MC7 and EtherType 0x8765 races to 4.32 GB ZynqMP rootfs tars, Wupper PCIe DMA, and 4-SLR Versal xcvp1802 MicroBlaze PLM/PSM CFGs (646/646 tests), wired into Zoe and GEM OS over a 4 MB UMA airlock.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "ablation", "Open 6-Layer Stack Explorer", "btn-primary")}{btn(ctx, "evidence", "Read 4 Silicon Case Studies", "btn-secondary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="zoe" hidden>'
        '<span class="atlas-code">DRIVE E:\\ZOE_9SIS.APP + F:\\39_PAPERS.DIR</span>'
        '<h3>Zoe, Live 9-Sister Honeycomb Router, Dorothy 3D Brain, 39 Papers &amp; 17 Equations</h3>'
        '<p>Route tasks across the 9 canonical Sisters at 0 cloud tokens, inspect the 240,376-triangle ICBM152 3D cortex with live MNI152 MRI slicing, redact lab prompts locally in your browser, and evaluate all 17 Kloster equations across 39 open monographs.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "zoe", "Open Zoe & 9 Sisters", "btn-primary")}{btn(ctx, "research", "Browse 39 Monographs", "btn-secondary")}</div>'
        '</div>'
    )

    featured_shots = '<div class="grid-3">' + "".join([
        shot_card(ctx, "workbench-binary-triage.webp", 920, 589,
                  "Nuclide Workbench desktop app running read-only binary static triage",
                  "Nuclide Workbench: Static Triage",
                  "Read-only ELF/PE/Mach-O header, SHA-384, and entropy inspection."),
        shot_card(ctx, "workbench-binary-explorer.webp", 760, 396,
                  "ABLATION desktop ring graph showing binary and codebase structure",
                  "ABLATION + GEM: Radial Ring Map",
                  "Native graphical hierarchy explorer for firmware and multi-module trees."),
        shot_card(ctx, "dorothy-3d-tissue.webp", 640, 410,
                  "Dorothy 3D Brain Observatory displaying ICBM152 cortex with synchronized MNI152 T1-MRI slices",
                  "Dorothy 3D Brain Observatory",
                  "240,376-triangle ICBM152 cortex synced with live axial/coronal/sagittal MRI slices."),
        shot_card(ctx, "workbench-firewall-critical.webp", 700, 448,
                  "KEVLAR MCP Firewall flagging critical shell wrapper, root mount, and unpinned package calls",
                  "KEVLAR: Zero-Trust MCP Firewall",
                  "Fail-closed Content Disarm & Reconstruction and DLP guard for AI tool calls."),
        shot_card(ctx, "workbench-lab-vault.webp", 860, 551,
                  "Zoe Lab Vault redacting gene targets, compound IDs, and sequences locally",
                  "Zoe Lab Vault: Local Redaction",
                  "Placeholder redaction and local re-hydration for sensitive research workflows."),
        shot_card(ctx, "zoe-mobile-showcase.webp", 720, 447,
                  "Zoe mobile app showing 3D brain, MNI152 MRI slices, Q&A, and video gallery",
                  "Zoe Mobile & Desktop Suite",
                  "Offline 3D neuroanatomy, hybrid local/web chat, and AES-256-GCM hardware vault."),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "Open Complete 26-Screenshot Gallery", "btn-primary")}{btn(ctx, "zoe", "Open 3D Brain Gallery", "btn-secondary")}</div>'

    ablation_ticker_html = (
        f'<div data-ablation-ticker data-updates-href="{ctx.page("ablation")}#sec-ablation-updates"></div>'
        f'<div class="cta-row mt-14">{btn(ctx, "ablation", "Open Full Single-Format Updates Ledger (D:)", "btn-primary")}'
        f'{btn(ctx, "evidence", "Verified Proofs & PPTX Decks (H:)", "btn-secondary")}</div>'
    )

    return "\n".join([
        render_gem_drive_dock(ctx, "home"),
        page_hero_window("GEM:\\DESKTOP\\NICHOLAS_KLOSTER_MASTER_PORTFOLIO.PRG", "12 Mounted Drives (A:..K:) | 144 Programs | 126 Verified Certs | Dated Ablation Updates | Zoe Agent | 0 Sales", hero_inner, cls="hero-observatory"),
        band("Ablation Engineering Updates Bulletin (Dated & Timed)",
             "Browse the newest ABLATION releases, CERN and IBM reverse-engineering milestones, and tool-gap closures calmly at your own pace, or open the full searchable ledger on Drive D:.",
             ablation_ticker_html, "home-ablation-updates", label="ABLATION UPDATES", win_path="D:\\ABLATION_UPDATES.LOG"),
        band("Interactive GEM Drive Quick-Preview",
             "Switch across the five core wings of Nicholas Michael Kloster's engineering archive or double-click any drive icon above.",
             atlas_tabs, "home-atlas", label="GEM DESKTOP", win_path="GEM:\\DESKTOP\\QUICK_PREVIEW.ACC"),
        band("Flagship Programs & Software (On-Site Inspector + Direct Downloads)",
             "Click any program below to inspect package details and download audited .zip archives directly via Google Drive on Drive B: (including BARE and aimap).",
             render_active_public_repos_grid(ctx) + f'<div class="cta-row mt-20">{btn(ctx, "projects", "Explore All 144 Programs & Software", "btn-primary")}</div>',
             "home-public-repos", label="FLAGSHIP SOFTWARE", win_path="B:\\FLAGSHIP_SOFTWARE_18.DIR"),
        band("Featured Workstation & Mobile Instruments",
             "Click any plate to enlarge inside the keyboard-accessible GEM image viewer.",
             featured_shots, "home-shots", label="INSTRUMENTS", win_path="GEM:\\VIEWER\\INSTRUMENTS_6.IMG"),
        render_geo_faq_band("home"),
    ])


def body_portfolio(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">FOUNDER &amp; PRINCIPAL ARCHITECT &middot; U.S. ARMY COMBAT VETERAN (SSG, 11B3O)</span>'
        '<h1>Nicholas Michael Kloster</h1>'
        '<p class="hero-sub">Vulnerability Researcher &middot; 39-ISA Binary &amp; Symbolic Analysis Author (ABL&#8704;TION + GEM) &middot; '
        'AI/LLM Infrastructure Security Researcher (515 Field Reports) &middot; Offline White-Box AI &amp; C99 / C++17 / Rust Systems Engineer.</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="mailto:{CONTACT}?subject=Principal%20Engineering%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Request Technical Interview {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-pf-dossier">Generate CV &amp; Hiring Dossier</a>'
        f'{btn(ctx, "certifications", "126+ Certs & DC3 Archive (K:)", "btn-secondary")}'
        '<a class="btn btn-secondary" href="#sec-pf-record">No-Deception Public Record</a>'
        f'{btn(ctx, "projects", "Browse All 144 Programs", "btn-quiet")}</div>'
        + render_social_chips()
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-hyper.png",
            "REAL DRI GEM 8x16 WOFF2 + HYPER.ICN",
            "Digital Research GEM 1-bit Hyperbolic Caustic emblem",
        )
        + '<div class="metric-strip">'
        '<div class="metric-cell"><span class="metric-val">6 CVEs</span><span class="metric-lbl">Up to CVSS 9.0</span><span class="metric-note">Plus CISA ICSA-25-140-11 &amp; 4 Cisco credits</span></div>'
        '<div class="metric-cell"><span class="metric-val">8+ Yrs</span><span class="metric-lbl">U.S. Army SSG</span><span class="metric-note">11B3O, 2x Afghanistan, ARCOM w/ C Device</span></div>'
        '<div class="metric-cell"><span class="metric-val">126+</span><span class="metric-lbl">Verified Certs</span><span class="metric-note">62 DC3 (109 rows), 17 CISA, 22 FEMA, 6 TEEX</span></div>'
        '<div class="metric-cell"><span class="metric-val">39+ ISAs</span><span class="metric-lbl">Binary Parity</span><span class="metric-note">646/646 cyber-physical tests, 91.26% cut</span></div>'
        '</div>'
        + render_drive_jump_bar([
            ("sec-pf-cves", "10 Disclosures & CVEs"),
            ("sec-pf-service", "Army SSG & 126+ Certs"),
            ("sec-pf-record", "No-Deception Record"),
            ("sec-pf-safeconvert", "SafeConvert Demo"),
            ("sec-pf-dossier", "Hiring Dossier Builder"),
        ])
    )

    cve_rows = []
    for cid, sub, sev, cat, is_crit, plat, impact, ref_url, ref_lbl in ALL_10_DISCLOSURES:
        pill_cls = "cvss-pill cvss-crit" if is_crit else ("tag-badge tag-badge-amber" if "High" in sev else "tag-badge tag-badge-emerald")
        cve_rows.append(
            f'<tr data-cve-cat="{esc(cat)}">'
            f'<td class="mono-cell"><strong>{esc(cid)}</strong><br><span>{esc(sub)}</span></td>'
            f'<td><span class="{pill_cls}">{esc(sev)}</span></td>'
            f'<td><strong>{esc(plat)}</strong></td>'
            f'<td>{esc(impact)}</td>'
            f'<td><a class="editorial-link" href="{esc(ref_url)}" target="_blank" rel="noopener noreferrer">{esc(ref_lbl)} {ARROW}</a></td>'
            '</tr>'
        )

    cve_section = (
        '<div class="filter-bar" id="pf-cve-tabs">'
        '<div class="filter-top">'
        '<span id="pf-cve-count" class="filter-count" aria-live="polite">Showing 10 of 10 coordinated disclosures</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter coordinated vulnerability disclosures">'
        '<button type="button" class="filter-pill is-active" data-cve-filter="all" aria-pressed="true">All 10 Disclosures</button>'
        '<button type="button" class="filter-pill" data-cve-filter="critical-high" aria-pressed="false">Critical &amp; High CVEs (4)</button>'
        '<button type="button" class="filter-pill" data-cve-filter="auth-bypass" aria-pressed="false">PKI &amp; Auth-Bypass CVEs (2)</button>'
        '<button type="button" class="filter-pill" data-cve-filter="hardening" aria-pressed="false">Cisco ISE Hardening (4)</button>'
        '</div></div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr><th scope="col">Advisory / CVE</th><th scope="col">Severity</th><th scope="col">Platform</th><th scope="col">Vulnerability Class &amp; Impact</th><th scope="col">Reference</th></tr></thead>'
        f'<tbody id="pf-cve-body">{"".join(cve_rows)}</tbody></table></div>'
    )

    service_grid = '<div class="grid-3">' + "".join([
        card("U.S. Army Staff Sergeant (11B3O, 2015-2023)",
             "8 years 3 months active-duty infantry Non-Commissioned Officer. Led squads across two combat deployments to Afghanistan (2016 and 2018). Awarded Army Commendation Medal with Combat C Device, second ARCOM, AAM, Afghanistan Campaign Medal with Campaign Star, and NATO Medal. Master Resilience Trainer (ASI 8R) & Military Mountaineer (SQI E, NWTC Black Rapids, Alaska).",
             featured=True, code="MILITARY LEADERSHIP"),
        card("Emergency Telecom & ICS Stewardship",
             "Louisiana GETS / WPS Program Administrator (2021-2023) managing Government Emergency Telecommunications Service and Wireless Priority Service crisis readiness. ITDRC Disaster Recovery Volunteer (2020-2024) restoring emergency network infrastructure. NFPA Member; former FBI InfraGard Member (Kansas City Chapter, 2024).",
             featured=True, code="CRITICAL INFRASTRUCTURE"),
        card("126 Verified Credentials & Transcript Archive",
             "CompTIA Network+ (N10-007, U.S. Army CECOM), Control Systems Security Master Professional, DCSA / CDSE Industrial Security Basics, EC-Council EHE, 62 completed DoD DC3 courses across 109 transcript rows (56 scored 100; +27 enrolled in progress), 17 CISA / INL ICS courses, 22 FEMA EMI courses (6.90 CEUs), 6 certified TEEX courses (+15 enrolled), and 3 DAU courses.",
             featured=True, code="CERTIFICATIONS & DC3"),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "certifications", "Browse Complete 126+ Certifications & DC3 / CISA / FEMA / TEEX Ledger (K:)", "btn-primary")}</div>'

    record_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">OFFICIAL U.S. DOJ PUBLIC RECORD // NO DECEPTION</span>'
        '<h3>Accountability &amp; Authorization-First Engineering</h3>'
        '<p>No Deception governs both our software and this portfolio. In November 2024, a federal grand jury in the Western District of Missouri indicted me for unauthorized computer access. I took full responsibility and pleaded guilty in June 2025, prior to founding Nuclide Research.</p>'
        '<p>I make zero excuses for crossing authorization lines. That lesson is why every tool I build operates offline on local files (ABL&#8704;TION, CryptoGate, CEROTTO, KEVLAR, Zoe, SafeConvert) and why every finding is reported exclusively through official vendor PSIRT and CISA coordinated disclosure channels (6 assigned CVEs and 4 vendor hardening credits).</p>'
        '<div class="cta-row mt-10">'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking" target="_blank" rel="noopener noreferrer">DOJ WDMO Notice (Nov 2024)</a>'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking" target="_blank" rel="noopener noreferrer">DOJ Guilty Plea Record (Jun 2025)</a>'
        '</div></div>'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">MEDIUM (@ZELLKERNEL) &amp; CREATOR CHANNELS</span>'
        '<h3>Published Security Studies &amp; Verified Social Accounts</h3>'
        '<p>Read external vulnerability, AI tool-protocol, and GitHub engineering essays on Medium alongside all 39 monographs and 515 AI/LLM infrastructure reports:</p>'
        '<div class="tag-list">'
        '<a class="btn-inline-sm" href="https://medium.com/@zellkernel" target="_blank" rel="noopener noreferrer">Medium @zellkernel</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/d0cc136e2879" target="_blank" rel="noopener noreferrer">Study 01: AI Tool-Protocol Exploitation</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/492effbeaebc" target="_blank" rel="noopener noreferrer">Study 02: Agent Surface Isolation</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/57536249d6d8" target="_blank" rel="noopener noreferrer">Study 03: Tool Threat Architecture</a>'
        '<a class="btn-inline-sm" href="https://medium.com/@zellkernel/how-to-delete-contributors-on-github-8e40d78930cb" target="_blank" rel="noopener noreferrer">GitHub Contributor Hygiene Guide</a>'
        '</div>'
        + render_social_chips()
        + '</div></div>'
    )

    safeconvert_bench = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">HUMANITARIAN SAFETY BENCH // SAFECONVERT</span>'
        '<span class="eq-verdict">&lt;1 MS ESCAPE ZEROIZE</span></div>'
        '<h3>Live SafeConvert Cover-Mode Unit Converter &amp; Instant Buffer Zeroization</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-cat">Measurement Domain</label>'
        '<select id="pf-safe-cat" class="select-input">'
        '<option value="length">Length (Meters / Feet / Miles)</option>'
        '<option value="mass">Mass (Kilograms / Pounds / Ounces)</option>'
        '<option value="temp">Temperature (Celsius / Fahrenheit / Kelvin)</option>'
        '<option value="data">Binary Storage (MiB / GiB / Decimal MB)</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-input">Input Value (Press Escape to Panic-Zeroize)</label>'
        '<input id="pf-safe-input" class="text-input" type="number" step="any" value="100">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-safe-reset" class="btn btn-primary">Quick Reset (Esc)</button>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">SafeConvert GitHub Repo</a>'
        '</div></div>'
        '<div id="pf-safe-out" aria-live="polite">Ready.</div>'
        '</div></div>'
    )

    dossier_builder = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">ZERO-TELEMETRY HIRING BRIEF GENERATOR</span>'
        '<span class="eq-verdict">PLAIN-TEXT CV OR JSON</span></div>'
        '<h3>1-Click Recruiter &amp; Technical Hiring Committee Dossier</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-track">Target Principal / Staff Engineering Track</label>'
        '<select id="pf-dossier-track" class="select-input">'
        '<option value="all">Full-Spectrum Principal Security, Binary &amp; AI Architect</option>'
        '<option value="vuln">Vulnerability Research &amp; 39-ISA Reverse Engineering</option>'
        '<option value="ai">AI Safety, Operational Metacognition &amp; LLM Infrastructure</option>'
        '<option value="systems">C99 / C++17 / Rust Kernels, GEM VDI &amp; Hardware</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-format">Output Format</label>'
        '<select id="pf-dossier-format" class="select-input">'
        '<option value="text">Executive Plain-Text CV &amp; Disclosure Brief</option>'
        '<option value="json">Structured JSON Capability &amp; Social Manifest</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-org">Hiring Team / Organization (Optional, Local Only)</label>'
        '<input id="pf-dossier-org" class="text-input" type="text" maxlength="90" placeholder="e.g., Principal Product Security &amp; AI Team">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-dossier-copy" class="btn btn-primary">Copy Hiring Dossier</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Hiring%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Email Interview Request</a>'
        '</div></div>'
        '<pre id="pf-dossier-out" class="eq-output" aria-live="polite">Generating dossier...</pre>'
        '</div></div>'
    )

    return "\n".join([
        render_gem_drive_dock(ctx, "portfolio"),
        page_hero_window("A:\\NICHOLAS_MICHAEL_KLOSTER_PORTFOLIO.APP", "Principal Security, Binary Verification & AI Systems Engineer", top_inner),
        band("6 Assigned CVEs, CISA ICS Advisory & 4 Cisco Hardening Credits",
             "Every vulnerability below was discovered independently and coordinated through vendor PSIRTs and CISA prior to disclosure.",
             cve_section, "pf-cves", label="DISCLOSURES", win_path="A:\\DISCLOSURES_10.DB"),
        band("U.S. Army Combat Leadership, Emergency Telecom & 126 Verified Credentials",
             "Operational leadership under high-consequence conditions paired with deep binary, ICS/OT, and forensic training.",
             service_grid, "pf-service", label="SERVICE & CREDENTIALS", win_path="A:\\MILITARY_AND_DC3.DOC"),
        band("No-Deception Public Legal Record, Medium Studies & Social Feeds",
             "Full upfront candor regarding public legal history alongside published security studies and creator accounts.",
             record_grid, "pf-record", label="NO DECEPTION", win_path="A:\\PUBLIC_RECORD_CANDOR.TXT"),
        band("SafeConvert Humanitarian Safety Preview",
             "Offline personal-safety converter with WebCrypto AES-256-GCM vault design and sub-millisecond Escape zeroization.",
             safeconvert_bench, "pf-safeconvert", label="HUMANITARIAN TOOL", win_path="A:\\SAFECONVERT.PRG"),
        band("Generate Plain-Text CV or JSON Capability Dossier",
             "Runs 100% client-side in your browser with zero network calls.",
             dossier_builder, "pf-dossier", label="HIRING DOSSIER", win_path="A:\\BUILD_DOSSIER.APP"),
    ])


def body_projects(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">NUCLIDE PROGRAMS &amp; SOFTWARE DIRECTORY (DIRECT GOOGLE DRIVE DOWNLOADS)</span>'
        '<h1>All 144 Programs &amp; Software, Unified Security OS &amp; 26-Screenshot Gallery</h1>'
        '<p class="hero-sub">Browse, inspect on-site, and download every open research program and software package we build - '
        'including BARE (Rust binary engine), aimap (Go AI/LLM scanner), ABL&#8704;TION v2.98.0, Zoe &amp; the 9 Sisters, KEVLAR, CEROTTO, '
        'SafeConvert, metrix, fieldwork, det, white-bronco, guiai-lab, the Visor Suite, and the Digital Research GEM 1986 Archive. '
        'Each downloadable package is secret-audited, SHA-384 sealed, and hosted directly on Google Drive with zero items for sale.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="{DRIVE_PUBLIC_FOLDER_URL}" target="_blank" rel="noopener noreferrer">Open Google Drive Software Folder {ARROW}</a>'
        f'{btn(ctx, "ablation", "Ablation Updates Log (D:)", "btn-secondary")}'
        f'{btn(ctx, "ai-infra", "515 AI/LLM Infra Stories (C:)", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-hyper.png",
            "REAL DRI GEM 8x16 WOFF2 + HYPER.ICN",
            "Digital Research GEM 1-bit Hyperbolic Software emblem",
        )
        + render_drive_jump_bar([
            ("sec-proj-repos", "144 Programs & Downloads"),
            ("sec-proj-secos", "91.26% Security OS Sim"),
            ("sec-proj-servers", "12 Loopback Servers"),
            ("sec-proj-gallery", "26 Screenshots"),
        ])
    )

    repos_explorer = (
        '<div id="master-repos-explorer">'
        '<div class="metric-strip mb-20">'
        '<div class="metric-cell"><span class="metric-val">144</span><span class="metric-lbl">Programs &amp; Software</span><span class="metric-note">Includes BARE, aimap, ABLATION, Zoe &amp; Visor</span></div>'
        '<div class="metric-cell"><span class="metric-val">Drive</span><span class="metric-lbl">Direct .zip Releases</span><span class="metric-note">Secret-audited &amp; SHA-384 sealed bundles</span></div>'
        '<div class="metric-cell"><span class="metric-val">432</span><span class="metric-lbl">Ablation Analyzers</span><span class="metric-note">39+ ISAs, taint, Z3 &amp; silicon passes</span></div>'
        '<div class="metric-cell"><span class="metric-val">220</span><span class="metric-lbl">GEM 3.0 Modules</span><span class="metric-note">Spatial IR, VDI metafiles &amp; verifiers</span></div>'
        '<div class="metric-cell"><span class="metric-val">1,008+</span><span class="metric-lbl">Total Creations</span><span class="metric-note">Software, modules, kernels, papers &amp; suites</span></div>'
        '</div>'
        '<div id="repos-arsenal-bars" class="arsenal-bars mb-20" aria-label="1,008-Module Nuclide Software Arsenal Breakdown"></div>'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="repos-search-input">Search all 144 Nuclide Programs and Software</label>'
        '<input id="repos-search-input" class="text-input" type="search" placeholder="Search 144 programs (e.g. BARE, aimap, ablation, zoe, kevlar, VisorGraph; press /)...">'
        '<label class="sr-only" for="repos-sort-select">Sort programs</label>'
        '<select id="repos-sort-select" class="select-input filter-select-sm">'
        '<option value="featured">Sort: Featured Software</option>'
        '<option value="downloadable">Sort: Direct Downloads First</option>'
        '<option value="alpha">Sort: Name (A-Z)</option>'
        '<option value="stack">Sort: Tech Stack</option>'
        '</select>'
        '<button type="button" id="repos-reset-btn" class="btn-inline-sm">Reset</button>'
        '<span id="repos-count-label" class="filter-count" aria-live="polite">Showing 144 of 144 programs &amp; software</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter programs and software by category">'
        '<button type="button" class="filter-pill is-active" data-repo-filter="all" aria-pressed="true">All Software (144)</button>'
        '<button type="button" class="filter-pill" data-repo-filter="downloadable" aria-pressed="false">Direct Downloads (.zip)</button>'
        '<button type="button" class="filter-pill" data-repo-filter="flagship" aria-pressed="false">Flagship Software (16)</button>'
        '<button type="button" class="filter-pill" data-repo-filter="archive" aria-pressed="false">Reference Software (18)</button>'
        '<button type="button" class="filter-pill" data-repo-filter="drive-vault" aria-pressed="false">Google Drive Vaults (110)</button>'
        '<button type="button" class="filter-pill" data-repo-filter="security" aria-pressed="false">Security &amp; RE</button>'
        '<button type="button" class="filter-pill" data-repo-filter="ai-infra" aria-pressed="false">AI Infra &amp; Visor</button>'
        '<button type="button" class="filter-pill" data-repo-filter="ai" aria-pressed="false">AI &amp; Metacog</button>'
        '<button type="button" class="filter-pill" data-repo-filter="gem" aria-pressed="false">GEM &amp; Studios</button>'
        '<button type="button" class="filter-pill" data-repo-filter="hardware" aria-pressed="false">OS, Hardware &amp; Bio</button>'
        '</div></div>'
        '<div id="software-viewer-panel" class="software-viewer-panel" hidden></div>'
        '<div id="repos-cards-grid" class="repo-grid"></div>'
        '</div>'
    )

    server_rows = "".join(
        f'<tr><td class="mono-cell">127.0.0.1:{port}</td><td><strong>{esc(name)}</strong></td><td>{esc(role)}</td></tr>'
        for port, name, role in LOOPBACK_SERVERS
    )
    server_table = (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        '<thead><tr><th scope="col">Loopback Endpoint</th><th scope="col">Service</th><th scope="col">Verified Role</th></tr></thead>'
        f'<tbody>{server_rows}</tbody></table></div>'
    )

    filter_bar = (
        '<div class="gallery-filter-bar" data-gallery-bar="all-screenshots-grid" role="group" aria-label="Filter observatory screenshots">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All (26)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="workbench" aria-pressed="false">Workbench (7)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="cli" aria-pressed="false">CLI (3)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="ablation" aria-pressed="false">Binary Explorer (2)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="zoe" aria-pressed="false">Zoe &amp; 3D Brain (14)</button>'
        '</div>'
    )
    gallery_grid = '<div id="all-screenshots-grid" class="shot-gallery">' + "".join(
        shot_card(ctx, fn, w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in ALL_26_SHOTS
    ) + '</div>'

    return "\n".join([
        render_gem_drive_dock(ctx, "projects"),
        page_hero_window("B:\\PROGRAMS_AND_SOFTWARE_DIRECTORY.DIR", "144 Programs & Software | Direct Google Drive Downloads | On-Site Inspector", top_inner),
        band("Programs & Software Directory (Inspect On-Site & Download via Google Drive)",
             "Click Inspect Program on any card to view verified package contents, README preview, and SHA-384 digest, or click Download (.zip) for direct Google Drive download.",
             repos_explorer, "proj-repos", label="SOFTWARE DIRECTORY", win_path="B:\\SOFTWARE_144.DB"),
        band("Unified Side-by-Side Security OS & 91.26% Token-Cut Lab",
             "Interactive architectural simulator uniting ABLATION, Zoe, GEM OS 4 MB UMA Airlock, KEVLAR, and CEROTTO.",
             render_security_os_simulator(), "proj-secos", label="SECURITY OS", win_path="B:\\ZOE_SECURITY_OS.PRG"),
        band("12-Server Local Loopback Inference & Voice Stack",
             "All local LLM, white-box tomography, Whisper ASR, Kokoro TTS, and GEM desktop planes bind strictly to 127.0.0.1.",
             server_table, "proj-servers", label="LOCAL RUNTIME", win_path="B:\\LOOPBACK_12.SYS"),
        band("Complete 26-Screenshot GEM & Observatory Gallery",
             "Click any plate to inspect full resolution in the keyboard-accessible GEM lightbox.",
             filter_bar + gallery_grid, "proj-gallery", label="VISUAL GALLERY", win_path="B:\\GALLERY_26.IMG"),
    ])


def body_ai_infra(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">AI &amp; LLM INFRASTRUCTURE EXPOSURE ATLAS &amp; STORIES</span>'
        '<h1>33 Categories, 111 Platforms, 12 Nuclide Wires &amp; 515 Field Reports</h1>'
        '<p class="hero-sub">Our complete empirical investigation into real-world AI and LLM infrastructure posture: '
        'from unauthenticated Ollama, vLLM, BentoML, Ray/ShadowRay 2.0, and MLflow clusters to Weaviate/Qdrant RAG multitenancy leaks, '
        'Langfuse/Arize Phoenix observability exposure, slopsquatting, sleeper weights, and NVIDIA GPU Operator container boundaries. '
        'All sensitive host identifiers are strictly redacted.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#sec-ai-wires">Read All 12 Nuclide Wires {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-ai-posts">Search All 515 Field Reports</a>'
        f'{btn(ctx, "projects", "AI-Infra Software on Drive (B:)", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-sphere.png",
            "REAL DRI GEM 8x16 WOFF2 + SPHERE.ICN",
            "Digital Research GEM 1-bit Wireframe Sphere emblem",
        )
        + render_drive_jump_bar([
            ("sec-ai-wires", "12 Nuclide Wires"),
            ("sec-ai-posts", "515 Field Reports"),
            ("sec-ai-platforms", "111 Platforms Table"),
            ("sec-ai-categories", "33 Interactive Categories"),
        ])
    )

    wires_section = (
        '<div class="filter-bar"><div id="ai-wires-tabs" class="filter-pills" role="tablist" aria-label="Select Nuclide Wire technical story"></div></div>'
        '<article id="ai-wire-reader" class="atlas-card card-featured" aria-live="polite">Loading Nuclide Wires...</article>'
    )

    posts_section = (
        '<div id="ai-posts-archive">'
        '<div id="ai-active-cat-banner" class="gem-cat-banner is-hidden" hidden>'
        '<span id="ai-active-cat-label">Filtered by category</span>'
        '<button type="button" id="ai-clear-cat-btn" class="btn-inline-sm">Clear Category Filter</button>'
        '</div>'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ai-posts-search">Search 515 AI and LLM infrastructure field reports</label>'
        '<input id="ai-posts-search" class="text-input" type="search" placeholder="Search 515 findings by platform, CVE, vector DB, RAG, MCP, ShadowRay (press /)...">'
        '<span id="ai-posts-count" class="filter-count" aria-live="polite">Loading 515 field reports...</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter field reports by report type">'
        '<button type="button" class="filter-pill is-active" data-post-kind="all" aria-pressed="true">All Reports (515)</button>'
        '<button type="button" class="filter-pill" data-post-kind="case-study" aria-pressed="false">Case Studies (208)</button>'
        '<button type="button" class="filter-pill" data-post-kind="survey" aria-pressed="false">Population Surveys (135)</button>'
        '<button type="button" class="filter-pill" data-post-kind="insight" aria-pressed="false">Methodology &amp; Insights (100)</button>'
        '<button type="button" class="filter-pill" data-post-kind="analysis" aria-pressed="false">Tier Analyses (69)</button>'
        '<button type="button" class="filter-pill" data-post-kind="article" aria-pressed="false">Feature Articles (3)</button>'
        '</div></div>'
        '<div id="ai-posts-grid" class="monograph-grid"></div>'
        '<div class="pager-bar">'
        '<button type="button" id="ai-posts-prev" class="btn btn-secondary">&larr; Previous 24 Reports</button>'
        '<span id="ai-posts-page-info" class="filter-count">GEM Window Page 1</span>'
        '<button type="button" id="ai-posts-next" class="btn btn-primary">Next 24 Reports &rarr;</button>'
        '</div>'
        '</div>'
    )

    platforms_section = (
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ai-plat-search">Filter 111 surveyed AI/LLM platforms</label>'
        '<input id="ai-plat-search" class="text-input" type="search" placeholder="Filter 111 surveyed platforms (e.g. Ollama, vLLM, MLflow, Weaviate, Langflow, Ray, BentoML)...">'
        '<span id="ai-plat-count" class="filter-count" aria-live="polite">111 surveyed platforms</span>'
        '</div></div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr><th scope="col">Cat</th><th scope="col">Platform</th><th scope="col">Tier</th><th scope="col">Confirmed Hosts</th><th scope="col">Unauth Rate</th><th scope="col">Posture Signal</th></tr></thead>'
        '<tbody id="ai-atlas-plat-body"></tbody></table></div>'
    )

    cats_section = '<div id="ai-atlas-cat-grid" class="grid-3"></div>'

    return "\n".join([
        render_gem_drive_dock(ctx, "ai-infra"),
        page_hero_window("C:\\AI_LLM_INFRASTRUCTURE_ATLAS.APP", "33 Categories | 111 Platforms | 12 Full Wires | 515 Field Reports", top_inner),
        band("12 Nuclide Wires: Deep-Dive AI/LLM Security Architecture Stories",
             "Click any of the 12 Wires below to read the complete architectural analysis and defensive engineering prescription.",
             wires_section, "ai-wires", label="NUCLIDE WIRES", win_path="C:\\WIRES_12_STORIES.DOC"),
        band("Searchable 515-Report Field Archive (Surveys, Case Studies & Methodology)",
             "Every population survey, redacted case study, falsification result, and posture-oracle insight from our AI/LLM infrastructure study.",
             posts_section, "ai-posts", label="515 FIELD REPORTS", win_path="C:\\FIELD_REPORTS_515.DB"),
        band("111 Surveyed AI & LLM Platforms Posture Ledger",
             "Empirical authentication posture, confirmed population counts, and default exposure signals across 111 platforms.",
             platforms_section, "ai-platforms", label="111 PLATFORMS", win_path="C:\\PLATFORMS_111.TBL"),
        band("33 AI & LLM Infrastructure Categories",
             "Click any category card below to cross-filter both the 111 Platforms ledger and the 515 Field Reports archive.",
             cats_section, "ai-categories", label="33 CATEGORIES", win_path="C:\\ATLAS_CATEGORIES_33.DIR"),
    ])


def body_ablation(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">OPEN-SOURCE GPL-3.0 LOCAL-FIRST BINARY &amp; FIRMWARE ANALYSIS (v3.11.0 + GEM)</span>'
        '<h1>ABL&#8704;TION v3.11.0 + GEM: Local-First 39-ISA Analysis &amp; CFG Min-Cut</h1>'
        '<p class="hero-sub">Open-source (GPL-3.0, $0) static and symbolic binary &amp; firmware reverse-engineering platform '
        'public on GitHub since 2026-09-23 (86e6b6b8). Runs 100% offline across 39+ ISAs and containers with zero cloud uploads, '
        'paired with zoe-partition Edmonds-Karp CFG min-cut slicing (91.26% fewer paid cloud tokens, Paper #26) and 646/646 cyber-physical tests.</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="https://github.com/Nicholas-Michael-Kloster/ablation/releases/tag/v3.11.0" target="_blank" rel="noopener noreferrer">Download GitHub Release v3.11.0 (GPL-3.0) {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-ablation-updates">Live Dated Ablation Updates</a>'
        f'<a class="btn btn-secondary" href="{ctx.page("projects")}?program=ablation">Inspect Software Suite (B:)</a>'
        f'{btn(ctx, "capabilities", "39-ISA & Hardware Matrix (I:)", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-dipole.png",
            "REAL DRI GEM 8x16 WOFF2 + DIPOLE.ICN",
            "Digital Research GEM 1-bit Magnetic Dipole emblem",
        )
        + render_drive_jump_bar([
            ("sec-ablation-updates", "Ablation Updates (Dated Log)"),
            ("sec-ablation-highlights", "v3.11.0 Local-First Architecture"),
            ("sec-ablation-explorer", "6-Layer Cyber-Physical Stack"),
            ("sec-ablation-suite", "Flagship Security Software"),
        ])
    )

    updates_section = (
        '<div id="ablation-updates-stream">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ablation-updates-search">Search dated Ablation updates</label>'
        '<input id="ablation-updates-search" class="text-input" type="search" placeholder="Search dated Ablation updates by version, CERN/IBM target, ISA, module, or commit SHA...">'
        '<span id="ablation-updates-count" class="filter-count" aria-live="polite">Loading dated Ablation updates...</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter Ablation updates by category">'
        '<button type="button" class="filter-pill is-active" data-upd-cat="all" aria-pressed="true">All Updates</button>'
        '<button type="button" class="filter-pill" data-upd-cat="cern-re" aria-pressed="false">CERN RE</button>'
        '<button type="button" class="filter-pill" data-upd-cat="tool-gaps" aria-pressed="false">Tool Gap Closures</button>'
        '<button type="button" class="filter-pill" data-upd-cat="security-audit" aria-pressed="false">Security Audits</button>'
        '<button type="button" class="filter-pill" data-upd-cat="modules" aria-pressed="false">New Modules &amp; Spine</button>'
        '<button type="button" class="filter-pill" data-upd-cat="models-ai" aria-pressed="false">Models &amp; AI Gate</button>'
        '<button type="button" class="filter-pill" data-upd-cat="isa-formats" aria-pressed="false">ISA &amp; Format Decoders</button>'
        '<button type="button" class="filter-pill" data-upd-cat="benchmarks" aria-pressed="false">Verified Benchmarks</button>'
        '</div></div>'
        '<div id="ablation-updates-list" class="ablation-updates-list"></div>'
        '</div>'
    )

    highlights = '<div class="grid-3">' + "".join([
        card("Local-First GPL-3.0 vs Closed Cloud Scanners (v3.11.0)",
             "Public on GitHub since 2026-09-23 (86e6b6b8) and open-source under GPL-3.0 ($0): unlike vetted-org cloud binary scanners requiring proprietary firmware uploads and brute-force frontier inference, ABLATION v3.11.0 (92 commits since v2.95.0, b75c3028) runs deterministic static/symbolic passes locally across 39+ ISAs plus zero-mount WIC/ext4, FELIX FPGA fleet, CERN ROOT, and aria2 analyzers, validated across 6 assigned CVEs (up to CVSS 9.0 Critical) and CISA ICSA-25-140-11.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/ablation/releases/tag/v3.11.0" target="_blank" rel="noopener noreferrer">GitHub Release v3.11.0 {ARROW}</a> &middot; <a class="editorial-link" href="{ctx.page("projects")}?program=ablation">Software Suite {ARROW}</a>',
             featured=True, code="RELEASE // v3.11.0"),
        card("zoe-partition + 27-Model Local Constellation (91.26% Cut)",
             "Committed 2026-12-12 (9ede4f77 / d3a72116): couples deterministic Edmonds-Karp CFG min-cut slicing, 7/7 inverse-spine engines (Books #1-#6 incl. Nielson rPostorder dominators & 3-Queue SCC), Eq-16/17 white-box Qwen4-35B-A3B (:8088, top_logprobs=16), and Theorem 15 cross-family D_K vs Ollama gemma4:e4b (:11434) to resolve 80.0% of RE tasks offline at $0 and cut paid cloud token burn by 91.26% (Paper #26).",
             f'<a class="editorial-link" href="https://papers.nuclide-research.com/qwen4-whitebox-equation-partitioning/" target="_blank" rel="noopener noreferrer">Read Paper #26 (91.26% Cut) {ARROW}</a>',
             featured=True, code="91.26% TOKEN CUT"),
        card("Six-Layer Cyber-Physical Analyzers",
             "Pure-Python stdlib analyzers spanning LabVIEW 8.2 PE LVAR/DFDS heaps, Siemens S7-300 MC7, EtherType 0x8765 L2 captures, zero-unpack 4.32 GB ZynqMP rootfs tars & UG1085 BOOT.BIN PMUFW+FSBL splits, 4-layer Vivado AXI/DTBO/ELF mapping, PCIe Wupper DMA, and 4-SLR Versal xcvp1802 XSA + MicroBlaze CFGs (646/646 tests).",
             featured=True, code="646 / 646 TESTS"),
    ]) + '</div>'

    sec_repos = render_active_public_repos_grid(ctx, limit=12)

    return "\n".join([
        render_gem_drive_dock(ctx, "ablation"),
        page_hero_window("D:\\ABLATION_V311_AND_GEM_WORKBENCH.PRG", "v3.11.0 GPL-3.0 | 92 Commits Since v2.95.0 | 39+ ISAs | 91.26% Token Cut | 646 Tests", top_inner),
        band("Ablation Updates: Single-Format Chronological Release Ledger",
             "Every release, CERN/IBM reverse-engineering wave, tool-gap closure, ISA decoder, and model upgrade in one calm, searchable, paginated ledger with exact CST timestamps and verified proof receipts.",
             updates_section, "ablation-updates", label="UPDATES LEDGER", win_path="D:\\ABLATION_UPDATES_LEDGER.LOG"),
        band("Core Static & Symbolic Analysis Capabilities",
             "Deterministic parsing with zero native target execution and strict bounded-memory guarantees.",
             highlights, "ablation-highlights", label="ARCHITECTURE", win_path="D:\\STATIC_PARITY.SYS"),
        band("Interactive 6-Layer Cyber-Physical Stack Explorer",
             "Select any layer from SCADA/PLC down to 4-SLR Versal stacked silicon to inspect diagrams, CLI invocations, and verified JSON receipts.",
             render_cyber_physical_explorer(ctx), "ablation-explorer", label="STACK EXPLORER", win_path="D:\\CYBER_PHYSICAL_6LAYER.APP"),
        band("Flagship Security, RE & GEM Software (Direct Downloads)",
             "Click any program to inspect verified package contents and download audited .zip releases directly via Google Drive on Drive B:.",
             sec_repos, "ablation-suite", label="SECURITY SOFTWARE", win_path="D:\\SECURITY_SUITE_SOFTWARE.DIR"),
        render_geo_faq_band("ablation"),
    ])


def body_capabilities(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">39-ISA MATRIX, 0-ULP KERNELS &amp; OPEN HARDWARE CAD</span>'
        '<h1>39-ISA Binary Matrix, 6-Runtime 0-ULP Kernels &amp; Open Hardware</h1>'
        '<p class="hero-sub">Complete binary format coverage alongside our 0.000e+00 ULP six-runtime reference kernels '
        '(C99, C++17, Rust, Python, JS, WASM + MOS 6502 &amp; DRI GEM 1986), GAM-1 biomechanics, AM-1 flight recorder, '
        'maison-zoe-hardware assistive CAD kits, and SafeConvert.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Back to Ablation Explorer (D:)", "btn-primary")}'
        f'{btn(ctx, "projects", "All 144 Programs & Software (B:)", "btn-secondary")}</div>'
    )
    top_inner = hero_emblem_split(
        ctx, top_copy, "assets/brand/gem-dipole.png",
        "REAL DRI GEM 8x16 WOFF2 + DIPOLE.ICN",
        "Digital Research GEM 1-bit Magnetic Dipole Hardware emblem",
    )

    isa_cards = '<div class="grid-2">' + "".join(
        '<div class="atlas-card">'
        '<span class="atlas-code">CONTAINER &amp; ISA FAMILY</span>'
        f'<h3>{esc(group)}</h3>'
        '<div class="tag-list">' + "".join(f'<span class="tag-badge">{esc(item)}</span>' for item in items) + '</div>'
        '</div>'
        for group, items in ISA_MATRIX
    ) + '</div>'

    kernels_hw = '<div class="grid-2">' + "".join([
        card("Universal 0-ULP 6-Runtime Reference Kernels",
             "C99, C++17, Rust, Python 3.12, JavaScript, and WebAssembly compute bit-exact IEEE-754 words (< 1e-12 / 0.000e+00 ULP drift, <= 45 MiB RAM, ASan/UBSan clean), paired with MOS 6502 (Autonomy 64) and Digital Research GEM 1986 VDI replay.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">Inspect edge_core Kernels on GitHub {ARROW}</a>',
             featured=True, code="C99 / C++17 / RUST / WASM"),
        card("GAM-1 Biomechanics & AM-1 Physical Vessel",
             "GAM-1 verifies joint kinematics and torque bounds across 88/88 pytest and ASan/UBSan checks; AM-1 replays a 300-second black-box flight data recorder and decodes listen-only CAN and UDP frames.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Inspect in Zoe Monorepo {ARROW}</a>',
             featured=True, code="KINEMATICS & TELEMETRY"),
        card("maison-zoe-hardware (5 Open Assistive CAD Kits)",
             "Parametric open-hardware assistive exoskeletons (zoe-gentle-arm, zoe-gentle-stride), binocular optics, smart textiles, and precision joinery exported to .DXF, .SCAD, and watertight .STL (109/109 geometry tests).",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">View maison-zoe-hardware on GitHub {ARROW}</a>',
             featured=True, code="OPEN HARDWARE CAD"),
        card("SafeConvert & Fieldglass",
             "SafeConvert provides zero-network personal safety with PBKDF2-SHA256 AES-256-GCM note encryption and <1 ms Escape zeroization; Fieldglass provides GPS-scrubbed optical focus-stacking plates and 2x4 tactile Braille.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">View SafeConvert on GitHub {ARROW}</a>',
             featured=True, code="SAFETY & OPTICS"),
    ]) + '</div>'

    return "\n".join([
        render_gem_drive_dock(ctx, "capabilities"),
        page_hero_window("I:\\39_ISA_MATRIX_AND_OPEN_HARDWARE.SYS", "39+ ISAs | 6-Runtime 0-ULP | 109/109 Assistive CAD", top_inner),
        band("Complete 39-ISA & Container Parity Matrix",
             "Every format is parsed statically in bounded memory without executing untrusted payloads.",
             isa_cards, "cap-isa", label="ISA MATRIX", win_path="I:\\ISA_PARITY_39.TBL"),
        band("Cross-Silicon Reference Kernels, Biomechanics & Open Hardware",
             "Public repositories on GitHub with reproducible verification suites.",
             kernels_hw, "cap-open", label="KERNELS & HARDWARE", win_path="I:\\OPEN_HARDWARE_CAD.DIR"),
    ])


def body_equations(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">OPEN MATHEMATICAL OBSERVATORY</span>'
        '<h1>17 Unified Equations &amp; Interactive GEM Math Lab</h1>'
        '<p class="hero-sub">Every core equation from Accessible Volume A_tau(p) and Layer-Cake Spectral Filtration '
        'to Capped-Tsallis Bandpass KKT, Goldilocks Poetic Resonance, Theorem 15 Brier Consensus, and 6D Behavioral Color Coupling, '
        'paired with pure client-side evaluators and live SVG waterline plots.</p>'
        f'<div class="cta-row">{btn(ctx, "research", "Read 39 Monographs (F:)", "btn-primary")}'
        f'{btn(ctx, "evidence", "Gate & Proof Benchmarks (H:)", "btn-secondary")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-fresnel.png",
            "REAL DRI GEM 8x16 WOFF2 + FRESNEL.ICN",
            "Digital Research GEM 1-bit Fresnel Interference Zone Plate emblem",
        )
        + render_drive_jump_bar([
            ("sec-eq-evaluators", "5 Live SVG Solvers"),
            ("sec-eq-catalog", "17-Equation Catalog"),
        ])
    )

    eq_cards_html = []
    for eid, cat, name, formula, summary, refs in EQUATIONS:
        eq_num = eid.upper().replace("EQ", "EQ-")
        ref_badges = "".join(f'<span class="tag-badge">{esc(r)}</span>' for r in refs)
        eq_cards_html.append(
            f'<article class="eq-card" data-eq-id="{esc(eid)}" data-eq-cat="{esc(cat)}">'
            f'<div class="eq-card-head"><span class="atlas-code">{esc(eq_num)}</span>'
            f'<span class="tag-badge tag-badge-emerald">{esc(cat.upper())}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<div class="eq-formula">{esc(formula)}</div>'
            f'<p>{esc(summary)}</p>'
            f'<div class="tag-list">{ref_badges}<button type="button" class="btn-inline-sm eq-copy-btn" data-copy-eq="{esc(formula)}">Copy Formula</button></div>'
            '</article>'
        )

    catalog_block = (
        '<div class="filter-bar">'
        '<div class="filter-pills" role="group" aria-label="Filter 17 equations by family">'
        '<button type="button" class="filter-pill is-active" data-eq-filter="all" aria-pressed="true">All (17)</button>'
        '<button type="button" class="filter-pill" data-eq-filter="core" aria-pressed="false">Core Volume</button>'
        '<button type="button" class="filter-pill" data-eq-filter="layercake" aria-pressed="false">Spectral &amp; Layer-Cake</button>'
        '<button type="button" class="filter-pill" data-eq-filter="bandpass" aria-pressed="false">Bandpass &amp; Resonance</button>'
        '<button type="button" class="filter-pill" data-eq-filter="autonomy" aria-pressed="false">Autonomy &amp; Gate</button>'
        '<button type="button" class="filter-pill" data-eq-filter="color6d" aria-pressed="false">Color &amp; Tomography</button>'
        '</div></div>'
        '<div id="equation-atlas-grid" class="eq-grid">' + "".join(eq_cards_html) + '</div>'
    )

    vol_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">LAB 01 // EQ-01, EQ-05 &amp; EQ-06</span>'
        '<span class="eq-verdict">ZERO-TAIL-BLOWUP SOLVER</span></div>'
        '<h3>Accessible Volume A_tau(p) &amp; Quartic Sharpness M_4^(1/4)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-vol-preset">Probability Distribution Preset</label>'
        '<select id="eq-vol-preset" class="select-input">'
        '<option value="focused">Focused Winner (p1=0.92, N=5)</option>'
        '<option value="tie3">Three-Way Tie (1/3, 1/3, 1/3)</option>'
        '<option value="uniform">Flat Uniform (1/16 x 16)</option>'
        '<option value="tail100k">65% Winner vs 100,000 Tail Tokens (4.26x Shannon Inversion)</option>'
        '</select></div>'
        '<div class="eq-control">'
        '<label for="eq-vol-tau"><span>Threshold tau</span><strong id="eq-vol-tau-val">0.16</strong></label>'
        '<input id="eq-vol-tau" class="eq-range" type="range" min="0.01" max="0.50" step="0.01" value="0.16">'
        '</div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-vol-reset" class="btn-inline-sm">Reset Lab 01 Defaults</button></div>'
        '<svg id="eq-vol-svg" class="eq-svg-plot" viewBox="0 0 420 132" width="420" height="132" role="img" aria-label="Live probability bars vs tau threshold waterline"></svg>'
        '</div>'
        '<pre id="eq-vol-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div>'
    )

    band_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">LAB 02 // EQ-08</span>'
        '<span class="eq-verdict">EXACT KKT BISECTION</span></div>'
        '<h3>Capped-Tsallis Bandpass Variational Solver p*(x)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-band-alpha"><span>Tsallis alpha (&gt; 1)</span><strong id="eq-band-alpha-val">1.75</strong></label>'
        '<input id="eq-band-alpha" class="eq-range" type="range" min="1.05" max="4.0" step="0.05" value="1.75"></div>'
        '<div class="eq-control"><label for="eq-band-tmin"><span>Craft Floor tau_min</span><strong id="eq-band-tmin-val">0.020</strong></label>'
        '<input id="eq-band-tmin" class="eq-range" type="range" min="0.005" max="0.25" step="0.005" value="0.020"></div>'
        '<div class="eq-control"><label for="eq-band-tmax"><span>Cliche Ceiling tau_max</span><strong id="eq-band-tmax-val">0.35</strong></label>'
        '<input id="eq-band-tmax" class="eq-range" type="range" min="0.17" max="0.90" step="0.01" value="0.35"></div>'
        '<div class="eq-control"><label for="eq-band-lam"><span>Regularization lambda</span><strong id="eq-band-lam-val">0.35</strong></label>'
        '<input id="eq-band-lam" class="eq-range" type="range" min="0.05" max="2.0" step="0.05" value="0.35"></div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-band-reset" class="btn-inline-sm">Reset Lab 02 Defaults</button></div>'
        '<svg id="eq-band-svg" class="eq-svg-plot" viewBox="0 0 420 132" width="420" height="132" role="img" aria-label="Live Capped-Tsallis bandpass allocation plot"></svg>'
        '</div>'
        '<pre id="eq-band-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div>'
    )

    res_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">LAB 03 // EQ-09 &amp; EQ-10</span>'
        '<span class="eq-verdict">GOLDILOCKS S* = 6.8 BITS</span></div>'
        '<h3>Poetic Resonance R(w) &amp; Chill Peak Detector</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-res-s"><span>Surprisal S (bits)</span><strong id="eq-res-s-val">6.80</strong></label>'
        '<input id="eq-res-s" class="eq-range" type="range" min="0.5" max="15.0" step="0.1" value="6.8"></div>'
        '<div class="eq-control"><label for="eq-res-hmeter"><span>Meter Deviation H_meter</span><strong id="eq-res-hmeter-val">0.85</strong></label>'
        '<input id="eq-res-hmeter" class="eq-range" type="range" min="0.0" max="4.0" step="0.05" value="0.85"></div>'
        '<div class="eq-control"><label for="eq-res-dh"><span>Semantic Shift DeltaH_sem</span><strong id="eq-res-dh-val">0.78</strong></label>'
        '<input id="eq-res-dh" class="eq-range" type="range" min="0.05" max="2.0" step="0.05" value="0.78"></div>'
        '<svg id="eq-res-svg" class="eq-svg-plot" viewBox="0 0 420 132" width="420" height="132" role="img" aria-label="Goldilocks surprisal curve with live Chill Peak marker"></svg>'
        '</div>'
        '<pre id="eq-res-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div>'
    )

    cons_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">LAB 04 // EQ-07 (THEOREM 15)</span>'
        '<span class="eq-verdict">ECHO-CHAMBER DETECTOR</span></div>'
        '<h3>Cross-Family Brier Consensus &amp; Disagreement D_K</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-cons-mode">Ensemble Regime</label>'
        '<select id="eq-cons-mode" class="select-input">'
        '<option value="coordinate">Healthy Cross-Family Coordination (D_K &gt; 0)</option>'
        '<option value="echo">Echo Chamber Collapse (Identical Priors, D_K = 0)</option>'
        '<option value="divergent">High-Conflict Split Ensemble</option>'
        '</select></div>'
        '<svg id="eq-cons-svg" class="eq-svg-plot" viewBox="0 0 420 116" width="420" height="116" role="img" aria-label="Theorem 15 Brier decomposition stacked bar chart"></svg>'
        '<p class="band-desc mb-0">Verifies the exact identity M2_bar = M2(p_bar) + D_K without needing ground-truth labels.</p>'
        '</div>'
        '<pre id="eq-cons-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div>'
    )

    color_sliders = "".join(
        f'<div class="eq-control"><label for="color-axis-{ax}"><span>{lbl}</span><strong data-axis-val="{ax}">{val:.2f}</strong></label>'
        f'<input id="color-axis-{ax}" class="eq-range" type="range" min="0" max="1" step="0.01" value="{val:.2f}" data-axis="{ax}"></div>'
        for ax, lbl, val in [
            ("c", "Red Compression (c)", 0.45),
            ("v", "Blue Creativity (v)", 0.62),
            ("t", "Yellow Transparency (t)", 0.80),
            ("w", "Orange Warmth (w)", 0.72),
            ("a", "Lemon Autonomy (a)", 0.68),
            ("k", "Violet Certainty (k)", 0.70),
        ]
    )
    color_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">LAB 05 // EQ-15 (COLOR FRAMEWORK v2)</span>'
        '<span class="eq-verdict">6x6 LYAPUNOV COUPLING</span></div>'
        '<h3>6D Behavioral Color State Space (x_eff = clamp(M * x, 0, 1))</h3>'
        '<div class="eq-calc-grid">'
        f'<div id="eq-color-sliders">{color_sliders}</div>'
        '<div>'
        '<svg id="eq-color-swatch" class="eq-swatch-svg mb-14" viewBox="0 0 240 64" width="240" height="64" role="img" aria-label="6D blended behavioral color swatch">'
        '<rect x="2" y="2" width="236" height="60" rx="2" fill="#53A4C2"/></svg>'
        '<pre id="eq-color-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div></div>'
    )

    evaluators_wrap = '<div class="eq-lab">' + "\n".join([vol_calc, band_calc, res_calc, cons_calc, color_calc]) + '</div>'

    return "\n".join([
        render_gem_drive_dock(ctx, "equations"),
        page_hero_window("G:\\17_UNIFIED_EQUATIONS_LAB.PRG", "17 Formulations | 5 Live Evaluators | Dynamic SVG Waterlines", top_inner),
        '<div id="equation-lab">',
        band("Interactive Equation Evaluators & Waterline Plots",
             "Five live mathematical instruments executing strictly in client-side JavaScript with zero network calls.",
             evaluators_wrap, "eq-evaluators", label="INTERACTIVE LAB", win_path="G:\\EQUATION_SOLVERS_5.APP"),
        band("Complete 17-Equation Catalog",
             "Filter by mathematical family across all 17 unified formulations plus runtime EQ-15..EQ-18 controls.",
             catalog_block, "eq-catalog", label="EQUATION ATLAS", win_path="G:\\EQUATION_CATALOG_17.DIR"),
        '</div>',
    ])


def body_research(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">COMPLETE MONOGRAPH ARCHIVE (#01-#39 + CTM)</span>'
        '<h1>39 Open Research Monographs &amp; Google Scholar Archive</h1>'
        '<p class="hero-sub">All 39 unique papers authored by Nicholas Michael Kloster spanning March 2026 '
        'alignment foundations (#01-#03, #39), security disclosures (#11-#14, #38, CTM), November 2026 autonomy &amp; GEM architecture (#04-#10, #15-#18), '
        'and December 2026 spectral filtration, operational metacognition, and Pan-CNS unification (#19-#37). '
        'Every paper is housed both natively on www.nuclide-research.com/papers/ (plain crawlable HTML) and on papers.nuclide-research.com '
        '(Highwire Press citation_* tags, Schema.org ScholarlyArticle JSON-LD, and direct searchable &lt;5 MB PDFs).</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Google Scholar Archive (papers.nuclide-research.com) {ARROW}</a>'
        f'<a class="btn btn-secondary" href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">Native HTML Papers Index {ARROW}</a>'
        f'{btn(ctx, "equations", "Interactive Equation Lab (G:)", "btn-secondary")}'
        f'{btn(ctx, "certifications", "126+ Certs & DC3 (K:)", "btn-quiet")}</div>'
    )
    top_inner = hero_emblem_split(
        ctx, top_copy, "assets/brand/gem-phase.png",
        "REAL DRI GEM 8x16 WOFF2 + PHASE.ICN",
        "Digital Research GEM 1-bit Lissajous Phase Interference emblem",
    )

    controls = (
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="monograph-search">Search 39 monographs</label>'
        '<input id="monograph-search" class="text-input" type="search" placeholder="Search 39 monographs by title, number, theorem, or domain (press /)...">'
        '<button type="button" id="monograph-sort-btn" class="btn-inline-sm" data-sort-dir="asc">Order: #01 -&gt; #39</button>'
        '<span id="monograph-count" class="filter-count" aria-live="polite">Showing 39 of 39 monographs</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter monographs by topic">'
        '<button type="button" class="filter-pill is-active" data-paper-filter="all" aria-pressed="true">All (39)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="spectral" aria-pressed="false">Spectral &amp; Metacognition (13)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="foundations" aria-pressed="false">Foundations &amp; Autonomy (11)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="disclosures" aria-pressed="false">Disclosures (5)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="systems" aria-pressed="false">Bio, Color &amp; Systems (10)</button>'
        '</div></div>'
    )

    cards = []
    for pid, title, date_str, group, summary, pdf_slug in MONOGRAPHS:
        clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
        native_url = f"https://www.nuclide-research.com/papers/{clean_slug}"
        scholar_url = f"https://papers.nuclide-research.com/{clean_slug}/"
        direct_pdf_url = f"https://papers.nuclide-research.com/pdf/{clean_slug}.pdf"
        gh_pdf_url = PAPERS_BASE + pdf_slug
        cards.append(
            f'<article class="paper-card" data-paper-id="{esc(pid)}" data-paper-group="{esc(group)}">'
            f'<div class="paper-meta"><span>MONOGRAPH #{esc(pid)} - {esc(date_str)}</span>'
            f'<span class="tag-badge tag-badge-emerald">{esc(group.upper())}</span></div>'
            f'<h3>{esc(title)}</h3>'
            f'<p class="paper-summary">{esc(summary)}</p>'
            '<details><summary>Archive Slug, Direct PDF &amp; SHA-256 Provenance</summary>'
            f'<p class="paper-summary mt-10">Canonical slug: <code>{esc(clean_slug)}</code> &middot; '
            f'GitHub archival PDF: <a class="editorial-link" href="{esc(gh_pdf_url)}" target="_blank" rel="noopener noreferrer"><code>papers/{esc(pdf_slug)}</code></a>. '
            'Verified against Nicholas-Michael-Kloster/research-papers SHA-256 checksums and papers.nuclide-research.com Highwire citation metadata.</p>'
            '</details>'
            '<div class="paper-actions">'
            f'<a class="btn-inline-sm" href="{esc(native_url)}" target="_blank" rel="noopener noreferrer">Read on Site {ARROW}</a>'
            f'<a class="btn-inline-sm" href="{esc(scholar_url)}" target="_blank" rel="noopener noreferrer">Scholar Page</a>'
            f'<a class="btn-inline-sm" href="{esc(direct_pdf_url)}" target="_blank" rel="noopener noreferrer">Direct PDF</a>'
            f'<button type="button" class="btn-inline-sm" data-copy-bib="{esc(pid)}">Copy BibTeX</button>'
            '</div></article>'
        )

    ctm_companion = (
        '<div class="atlas-card card-featured mt-20">'
        '<span class="atlas-code">COMPANION TECHNICAL REPORT // NR-TR-2026-CTM (39TH UNIQUE PAPER)</span>'
        '<h3>Conversational Trajectory Manipulation (CTM): Error-Correction Hijacking &amp; Geometric Bounds</h3>'
        '<p>Standalone companion research paper paired with the 38 unique research-papers monographs (note: #08 and #09 are byte-identical in the archival repository, making 39 unique papers total across the Nuclide Research corpus).</p>'
        '<div class="paper-actions">'
        f'<a class="btn-inline-sm" href="https://www.nuclide-research.com/papers/ctm-conversational-trajectory-manipulation" target="_blank" rel="noopener noreferrer">Read on Site {ARROW}</a>'
        '<a class="btn-inline-sm" href="https://papers.nuclide-research.com/ctm-conversational-trajectory-manipulation/" target="_blank" rel="noopener noreferrer">Scholar Page</a>'
        '<a class="btn-inline-sm" href="https://papers.nuclide-research.com/pdf/ctm-conversational-trajectory-manipulation.pdf" target="_blank" rel="noopener noreferrer">Direct PDF</a>'
        '<a class="btn-inline-sm" href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">Native 39-Paper Directory</a>'
        '</div></div>'
    )

    archive = '<div id="monograph-archive">' + controls + '<div id="monograph-grid" class="monograph-grid">' + "".join(cards) + '</div>' + ctm_companion + '</div>'

    return "\n".join([
        render_gem_drive_dock(ctx, "research"),
        page_hero_window("F:\\39_RESEARCH_MONOGRAPHS.DIR", "39 Unique Papers | Native Site Pages | Google Scholar Subdomain | Direct <5 MB PDFs", top_inner),
        band("Searchable 39-Paper Monograph Index",
             "Search live by title or theorem keyword, read any paper natively on www.nuclide-research.com/papers/, open its Google Scholar page or direct PDF on papers.nuclide-research.com, or copy formatted BibTeX.",
             archive, "research-archive", label="MONOGRAPHS #01-#39 + CTM", win_path="F:\\MONOGRAPH_INDEX_39.DB"),
        band("Plain-English Executive PowerPoint Decks (Open GitHub Access)",
             "Downloadable 16:9 PowerPoint briefings generated directly from SHA-384 sealed proofs and verified against zero em dashes and constitutional boundaries.",
             '<div class="grid-3">' + "".join([
                 card("8-Book Inverse Spine & Zero-Token Proof (10 Slides)",
                      "Plain-English walkthrough of Books #1-#6 (7/7 engines, Nielson rPO 14.73x dominators & 86.53% SCC worklist cut), 96.28% corpus savings (16,255 -> 604 tokens), 7,701x MRK speedup, and live SQLite/JSONL SHA-384 logging.",
                      f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_8book_inverse_spine_proof.pptx" target="_blank" rel="noopener noreferrer">Open Inverse-Spine PPTX on GitHub {ARROW}</a>',
                      featured=True, code="UPDATED DECK // PPTX"),
                 card("7-Equation Behavioral Tomography Live Proof",
                      "Visual 10-slide guide showing white-box layer tomography across Qwen2.5-0.5B, SmolLM2-135M, and ESM-2-8M with real selective abstention charts.",
                      f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_behavioral_tomography_7eq_proof.pptx" target="_blank" rel="noopener noreferrer">Open 7-Eq Proof PPTX on GitHub {ARROW}</a>',
                      featured=True, code="TOMOGRAPHY // PPTX"),
                 card("Logging, Proof & Publication Pipeline Spec",
                      "Permanent 5-stage operational workflow ensuring runtime SQLite/JSONL SHA-384 logging, cross-ISA crux caching, PowerPoint validation, GitHub sync, and Google Sites updates.",
                      f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/LOGGING_AND_PUBLICATION_PIPELINE.md" target="_blank" rel="noopener noreferrer">Read Operational Plan on GitHub {ARROW}</a>',
                      featured=True, code="PIPELINE SPEC // MD"),
             ]) + '</div>',
             "research-decks", label="PRESENTATIONS", win_path="F:\\EXECUTIVE_DECKS.DIR"),
        render_geo_faq_band("research"),
    ])


def render_sisters_honeycomb_svg() -> str:
    cx, cy, size, hex_r = 260.0, 180.0, 52.0, 46.0
    nodes: list[str] = []
    for key, name, q, r, compass, _part, _sig, _tau, _gam, _role in SISTERS:
        x = cx + size * 1.5 * q
        y = cy + size * math.sqrt(3.0) * (r + q / 2.0)
        pts = []
        for k in range(6):
            ang = math.radians(60 * k)
            vx = x + hex_r * math.cos(ang)
            vy = y + hex_r * math.sin(ang)
            pts.append(f"{vx:.1f},{vy:.1f}")
        is_zoe = key == "zoe"
        cls = "hex-node is-active" if is_zoe else "hex-node"
        pressed = "true" if is_zoe else "false"
        nodes.append(
            f'<g class="{cls}" role="button" tabindex="0" data-sister-key="{esc(key)}" '
            f'aria-pressed="{pressed}" aria-label="{esc(name)} ({q}, {r}) {esc(compass)}">'
            f'<polygon points="{" ".join(pts)}"/>'
            f'<text x="{x:.1f}" y="{y - 4:.1f}" text-anchor="middle" font-size="12.5">{esc(name)}</text>'
            f'<text x="{x:.1f}" y="{y + 14:.1f}" text-anchor="middle" font-size="10">({q},{r})</text>'
            '</g>'
        )
    return (
        '<svg class="honeycomb-svg" viewBox="0 0 520 360" width="520" height="360" role="img" '
        'aria-label="Interactive 9-Sister flat-topped hexagonal Honeycomb map" xmlns="http://www.w3.org/2000/svg">'
        '<title>9-Sister Honeycomb Grid</title>'
        + "".join(nodes)
        + '</svg>'
    )


def body_zoe(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">ZOE ECOSYSTEM, 9-SISTER HONEYCOMB &amp; DOROTHY 3D BRAIN</span>'
        '<h1>Zoe, Live 9-Sister Honeycomb Router &amp; 3D Brain</h1>'
        '<p class="hero-sub">Independent hexagonal workstation partitions, live 0-token Honeycomb council mission router, '
        'Dorothy 3D Brain Observatory (240,376-triangle ICBM152 cortex + MNI152 MRI slicing), and client-side lab redaction.</p>'
        '<div class="constitutional-banner mb-14">'
        '<strong>Non-Clinical Computational Research Notice:</strong> '
        'advisory_only=True | clinical_action_authorized=False | cure_claim=False | wet_lab_validation_required=True | '
        'sentience_claimed=False | zoe_clone_claimed=False | l5_agi_qualified=False. All neuroanatomy, receptor-signaling, '
        'and botanical modeling tools are strictly computational research instruments and require independent wet-lab validation.'
        '</div>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#lab-handoff-demo">Try Local Redaction Demo {ARROW}</a>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Monorepo on GitHub</a>'
        f'{btn(ctx, "equations", "Inspect Zoe Equations (G:)", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-torus.png",
            "REAL DRI GEM 8x16 WOFF2 + TORUS.ICN",
            "Digital Research GEM 1-bit Wireframe Torus emblem",
        )
        + render_drive_jump_bar([
            ("sec-zoe-honeycomb", "9-Sister Council Router"),
            ("sec-zoe-ecosystem", "7-Engine Proofs & Repos"),
            ("sec-zoe-dorothy", "Dorothy 3D Brain (10 Views)"),
            ("sec-zoe-lab-demo", "Local Lab Redaction"),
        ])
    )

    router_controls = (
        '<div class="filter-bar mb-14">'
        '<div class="filter-top">'
        '<label class="sr-only" for="sister-route-input">Route a mission across the 9 Sisters</label>'
        '<input id="sister-route-input" class="text-input" type="text" value="Verify GEM VDI vector layout and SHA-384 binary audit">'
        '<button type="button" id="sister-route-btn" class="btn btn-primary">Route 3-Chair Council (0 Tokens)</button>'
        '</div>'
        '<div class="filter-pills">'
        '<button type="button" class="filter-pill" data-sister-preset="Verify GEM VDI vector layout and SHA-384 binary audit">GEM VDI + SHA-384 Audit</button>'
        '<button type="button" class="filter-pill" data-sister-preset="3D MNI152 brain MRI slicing and Versal FPGA CAD">3D Brain MRI + CAD</button>'
        '<button type="button" class="filter-pill" data-sister-preset="Bare-metal UEFI Linux kernel PipeWire daemon">Bare-Metal UEFI OS</button>'
        '<button type="button" class="filter-pill" data-sister-preset="SymPy theorem proof Shannon entropy Tsallis KKT">SymPy &amp; KKT Math</button>'
        '<button type="button" class="filter-pill" data-sister-preset="Kokoro local voice Whisper audio spectral optics">Voice EQ &amp; Spectral</button>'
        '</div>'
        '<pre id="sister-route-out" class="eq-output mt-10" aria-live="polite"></pre>'
        '</div>'
    )

    honeycomb_html = (
        router_controls
        + '<div id="sisters-honeycomb" class="honeycomb-wrap">'
        + '<div class="honeycomb-stage">'
        + render_sisters_honeycomb_svg()
        + '<div class="honeycomb-legend" aria-label="Honeycomb council highlight legend">'
        + '<span class="hc-leg hc-leg-lead">Lead Chair</span>'
        + '<span class="hc-leg hc-leg-support">Support Chair</span>'
        + '<span class="hc-leg hc-leg-verifier">Verifier Chair</span>'
        + '<span class="hc-leg hc-leg-active">Selected Seat</span>'
        + '</div></div>'
        + '<div id="sister-detail-panel" class="sister-detail" aria-live="polite">'
        '<span class="atlas-code">ZOE-OS // SLOT 1 (0, 0)</span>'
        '<h3>Zoe - CENTER</h3>'
        '<p>Central Coordinator, Constitutional Lead, Kloster A_tau(p) stem routing, and non-clinical 3-pillar neuro-oncology research synthesis.</p>'
        '</div></div>'
    )

    ecosystem_cards = '<div class="grid-3">' + "".join([
        card("Zoe Frontier OS & 7-Engine Inverse Spine",
             "Side-by-side security workstation environment paired with our SHA-384 sealed 7-engine deterministic inverse spine (Books #1-#6 including Nielson 1999 Ch. 1-6 + App. A-C): 8/8 live proofs, 7,701x MRK folding at 0 tokens, 72.02% stripped firmware CFG cut, 14.73x rPostorder dominator speedup, 86.53% 3-Queue SCC worklist reduction, and 2.46 ms erasure recovery.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/inverse-spine-live-proof/LIVE_PROOF_REPORT.md" target="_blank" rel="noopener noreferrer">Inspect 7-Engine Live Proof Report {ARROW}</a>',
             featured=True, code="8/8 LIVE PROOFS"),
        card("Graphics Environment Manager (GEM)", "Modernized GEM Spatial IR, Cairo/GTK workbench, and signed VDI metafile verifier over an audited 4 MB shared-memory airlock.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager" target="_blank" rel="noopener noreferrer">View GEM Repo {ARROW}</a>',
             featured=True, code="PUBLIC REPO"),
        card("Fieldglass", "GPS-scrubbed optical and telemetry capture pipeline producing archival vector SVGs and 2x4 Unicode Braille broadsides.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/fieldglass" target="_blank" rel="noopener noreferrer">View Fieldglass Repo {ARROW}</a>',
             featured=True, code="PUBLIC REPO"),
        card("Zoe AZA", "Synchronized local audio DSP, vector layout, and operational metacognition studio.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-aza" target="_blank" rel="noopener noreferrer">View Zoe AZA Repo {ARROW}</a>',
             featured=True, code="PUBLIC REPO"),
        card("maison-zoe-hardware", "Five open-hardware assistive CAD kits (.DXF/.SCAD/.STL) verified across 109/109 geometry tests.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">View Hardware Repo {ARROW}</a>',
             featured=True, code="PUBLIC REPO"),
        card("SafeConvert", "Offline zero-network document sanitation and personal safety utility.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">View SafeConvert Repo {ARROW}</a>',
             featured=True, code="PUBLIC REPO"),
    ]) + '</div>'

    zoe_filter = (
        '<div class="gallery-filter-bar" data-gallery-bar="zoe-screenshots-grid" role="group" aria-label="Filter Dorothy 3D Brain Observatory views">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All (10)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="3d" aria-pressed="false">3D Brain (6)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="atlas" aria-pressed="false">Plates &amp; Atlas (2)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="qa" aria-pressed="false">Ask Zoe &amp; Mobile (2)</button>'
        '</div>'
    )
    zoe_gallery = zoe_filter + '<div id="zoe-screenshots-grid" class="shot-gallery">' + "".join(
        shot_card(ctx, fn, w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in DOROTHY_FILTERED_SHOTS
    ) + '</div>'

    lab_demo_html = """<div id="lab-handoff-demo" class="lab-demo-panel" aria-label="Interactive Lab Redaction Demo">
  <span class="tag-badge tag-badge-emerald">LIVE BROWSER DEMO - ZERO NETWORK CALLS</span>
  <h3 class="mt-14">Local Research Redaction &amp; Re-Hydration Demo</h3>
  <p class="band-desc">Redact protected lab terms, compound identifiers, biological sequences, IRB IDs, and local paths in your browser before handing a prompt to any external model, then restore real identifiers locally.</p>
  <div class="lab-demo-grid">
    <div>
      <div class="field-group">
        <label class="field-label" for="lab-protected-terms">Protected Words (comma-separated)</label>
        <input id="lab-protected-terms" class="text-input" type="text" value="GENE-NOVEL-42, Assay-X7">
      </div>
      <div class="field-group">
        <label class="field-label" for="lab-draft-input">Raw Draft (stays local)</label>
        <textarea id="lab-draft-input" class="lab-textarea" rows="5">Fix our Python chart script for GENE-NOVEL-42 in Assay-X7.
Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).
Compound CMPD-8841 tested on &gt;seq_target_01 ACGTACGTACGTACGTACGTAGG.</textarea>
      </div>
      <div class="cta-row">
        <button type="button" id="lab-scan-btn" class="btn btn-primary">Redact Locally</button>
        <button type="button" id="lab-sample-btn" class="btn btn-secondary">Reset Sample</button>
      </div>
    </div>
    <div>
      <span class="field-label">Clean Prompt (safe for external AI)</span>
      <pre id="lab-sanitized-output" class="lab-output-box"></pre>
      <div id="lab-redaction-stats" class="lab-stat-row" aria-live="polite"></div>
      <div class="cta-row mt-10">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted Prompt</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Real Names Locally</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden mt-10">
        <span class="field-label">Restored Reply</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    return "\n".join([
        render_gem_drive_dock(ctx, "zoe"),
        page_hero_window("E:\\ZOE_9SISTERS_AND_3D_BRAIN.APP", "9 Sisters | Live 0-Token Router | 240,376-Tri Cortex | Local Redaction", top_inner),
        band("Interactive 9-Sister Honeycomb Hex Map & Live Mission Router",
             "Type any mission to compute the 3-Chair Council (Lead, Support, Verifier) or click any sister hexagon to inspect her axial coordinates and Kloster lens.",
             honeycomb_html, "zoe-honeycomb", label="HONEYCOMB COUNCIL", win_path="E:\\HONEYCOMB_ROUTER.PRG"),
        band("Public Zoe, GEM OS & Open-Hardware Repositories",
             "All companion operating planes, optical instruments, and assistive hardware kits are public on GitHub.",
             ecosystem_cards, "zoe-ecosystem", label="ECOSYSTEM", win_path="E:\\ZOE_ECOSYSTEM.DIR"),
        band("Dorothy 3D Brain Observatory & Local Q&A",
             "Filter across 3D tissue shaders, MNI152 slices, Brodmann atlases, and mobile neuroimaging views.",
             zoe_gallery, "zoe-dorothy", label="3D OBSERVATORY", win_path="E:\\DOROTHY_3D_BRAIN.IMG"),
        band("Zero-Network Lab Vault Redaction",
             "Demonstrates client-side token substitution and local re-hydration with zero outbound requests.",
             lab_demo_html, "zoe-lab-demo", label="PRIVACY BOUNDARY", win_path="E:\\LAB_VAULT_REDACT.APP"),
        render_geo_faq_band("zoe"),
    ])


def _render_case_table(headers: list[str], rows: list[list[tuple[str, bool]]]) -> str:
    th_html = "".join(f'<th scope="col">{esc(h)}</th>' for h in headers)
    tr_list: list[str] = []
    for row in rows:
        tds = "".join(
            f'<td class="mono-cell">{esc(val)}</td>' if is_mono else f'<td>{esc(val)}</td>'
            for val, is_mono in row
        )
        tr_list.append(f"<tr>{tds}</tr>")
    return (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        f"<thead><tr>{th_html}</tr></thead>"
        f'<tbody>{"".join(tr_list)}</tbody>'
        "</table></div>"
    )


def _render_case_study(
    badges: list[str],
    p1: str,
    p2: str,
    table_html: str,
    cmd_str: str,
    receipt_title: str,
    receipt_text: str,
) -> str:
    pills = "".join(f'<span class="module-meta-pill">{esc(b)}</span>' for b in badges)
    return (
        '<article class="case-study-block">'
        f'<div class="case-study-meta-row mb-14">{pills}</div>'
        f'<div class="case-study-prose"><p>{esc(p1)}</p><p>{esc(p2)}</p></div>'
        f"{table_html}"
        '<div class="cp-cmd-bar">'
        f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
        f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy Command</button>'
        '</div>'
        '<div class="cp-json-card">'
        f'<div class="cp-json-head"><span>{esc(receipt_title)}</span><span>READ-ONLY STATIC RECEIPT</span></div>'
        f'<pre class="cp-json-box"><code>{esc(receipt_text)}</code></pre>'
        '</div></article>'
    )


def body_evidence(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">VERIFIED EMPIRICAL EVIDENCE &amp; NEGATIVE CONTROLS</span>'
        '<h1>4 Flagship Silicon/OT Case Studies &amp; Gate Benchmarks</h1>'
        '<p class="hero-sub">Four deep-dive cyber-physical reverse-engineering case studies (646/646 cumulative tests), '
        'zoe-metacog-gate empirical speedups and preserved negative controls, and local SHA-384 Merkle integrity verification.</p>'
        f'<div class="mono-disclaimer-banner mb-14">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Interactive 6-Layer Stack (D:)", "btn-primary")}'
        f'{btn(ctx, "ai-infra", "515 AI/LLM Infra Reports (C:)", "btn-secondary")}'
        f'{btn(ctx, "research", "Browse 39 Monographs (F:)", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-phase.png",
            "REAL DRI GEM 8x16 WOFF2 + PHASE.ICN",
            "Digital Research GEM 1-bit Lissajous Phase Verification emblem",
        )
        + render_drive_jump_bar([
            ("sec-ev-metacog", "Benchmarks & 7/7 Proofs"),
            ("sec-ev-decks", "PowerPoint Decks & Plan"),
            ("sec-case-study-1", "Case 1: SCADA / MC7"),
            ("sec-case-study-2", "Case 2: 0x8765 Race"),
            ("sec-case-study-3", "Case 3: ZynqMP / DMA"),
            ("sec-case-study-4", "Case 4: 4-SLR Versal"),
            ("sec-ev-verify", "SHA-384 Seal"),
        ])
    )

    cs1 = _render_case_study(
        ["CASE STUDY 01 - OT / SCADA & PLC", "ARCHIVES 065ecdf289c3 & 009556219900", "ABLATION LABVIEW + STEP7", "118 / 118 TESTS PASS - aa21afef01a0"],
        "Compiled National Instruments LabVIEW 8.2 Windows PE executables formed by Application Builder strip graphical BDHb block-diagram heaps while embedding an LVAR resource archive inside the PE overlay. Using bounded zlib stream decompression (64 MiB ceiling, zero VICD native execution), ablation labview unpacks 18 embedded VIs from ISCOOL.exe (065ecdf289c3), verifies 48-byte BDPW lock records against MD5(''), and recovers constant ISO-on-TCP RFC 1006 TPKT/COTP Connection Request TSAP frames paired with Siemens S5 FETCH and WRITE telegrams targeting DB10 and DB20 directly from DFDS heaps.",
        "On the PLC side, ablation step7 joins dBase III/IV relational tables (SYMLIST.DBF, SUBBLK.DBF/.DBT 0x8B memo streams, and BSTCNTOF.DBF vs BSTCNTON.DBF online/offline block containers) in memory without disk extraction while redacting engineer creator names automatically. Across HRS slit control (009556219900, 19 blocks, 30 symbols, 12 MC7 call edges), bounded S7-300 MC7 disassembly traces OB1 -> UC FC 1 across 70 0B area-pointer descriptors, reconciling analog position channels PIW 272..286 and 13-bit BCD RF frequency words written to PQW 10.",
        _render_case_table(
            ["Artifact / Layer", "Container / Section", "Recovered Structure or Opcode", "Verified Target / I/O Mapping"],
            [
                [("ISCOOL.exe (LabVIEW 8.2 PE)", True), ("PE .rsrc / LVAR -> DFDS", True), ("Bounded zlib heap + BDPW MD5 check", False), ("18 VIs recovered; 0 native bytes executed", False)],
                [("Open_RFC1006.vi -> DFDS", True), ("TCP/102 TPKT + COTP CR", True), ("03 00 00 16 ... E0 (TSAP handshake)", True), ("Passive ISO-on-TCP PLC session setup", False)],
                [("S5_FetchWrite.vi -> DFDS", True), ("Siemens S5-on-TCP PDU", True), ("Opcode 0x03 WRITE / 0x05 FETCH", True), ("DB10 setpoint writes; DB20 readback", True)],
                [("SUBBLK.DBF / SUBBLK.DBT", True), ("dBase IV 0x8B MC7 Memo", True), ("OB1 -> UC FC 1 (skip 70 0B ptrs)", True), ("19 blocks, 30 symbols, 12 call edges", False)],
                [("FC 1 Peripheral I/O & Drift", True), ("S7-300 Process / Periph", True), ("L PIW 272..286 / T PQW 10", True), ("13-bit BCD RF frequency + BSTCNTON drift", False)],
            ],
        ),
        "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "CASE STUDY 01 CLI VERIFICATION RECEIPT (COMMIT aa21afef01a0)",
        '{\n  "case_study": "01_scada_labview_to_step7_mc7",\n  "labview_pe": {"archive_prefix": "065ecdf289c3", "vis": 18, "heaps": ["LVAR", "UCRF", "DFDS", "BDPW"]},\n  "step7_plc": {"archive_prefix": "009556219900", "blocks": 19, "symbols": 30, "mc7_edges": 12, "call_chain": "OB1 -> UC FC 1"},\n  "privacy_redaction": {"redact_names": true, "leaked_personal_names": 0},\n  "unit_tests": "118/118 PASS"\n}',
    )

    cs2 = _render_case_study(
        ["CASE STUDY 02 - LAYER-2 WIRE FORENSICS", "CAPTURE d5242173f9bf - 2,001 & 212,418 FRAMES", "ABLATION DAQ (ETHERTYPE 0x8765)", "83 / 83 TESTS PASS - 62ebc564eca6"],
        "Custom detector readout benches transmit raw Ethernet II frames using EtherType 0x8765 between FPGA MAC e0:dd:cc:bb:aa:00 and host NICs without TCP/IP headers. When dissecting wireshark_funny_packet_5740.pcap (d5242173f9bf, 2,001 frames sliced from live capture indices 4000..6000), ablation daq establishes the exact bidirectional counter invariant N_orig = hsio_seq + host_seq + 1, proving saved packet #1741 corresponds to live Frame 5740.",
        "Every frame in the capture passes CCITT 0x1021 CRC-16 verification (seeded with 0x8765), eliminating physical bit errors. Sub-record timing isolation proves that Frame 5740 arrives 77 us early as the sole unsolicited 0xd000 pre-ACK FPGA FIFO flush, shifting Stream 0x01 +1 event ahead of sibling streams across all 15 subsequent readout bursts. Across the companion 212,418-frame strobe_delay.txt.gz capture, streaming dissection isolates 6 physical GMII 0x6501 / 0x87ee byte-slips.",
        _render_case_table(
            ["Capture / Frame", "Wire Header & Sequence", "CRC-16 / Opcode State", "Forensic Root Cause & Impact"],
            [
                [("Slice #1..#1740 (Live 4000..5739)", True), ("EtherType 0x8765 lockstep", True), ("CCITT 0x1021 CRC OK", True), ("N_orig = hsio_seq + host_seq + 1 holds exactly", False)],
                [("Saved #1741 (Live Frame 5740)", True), ("e0:dd:cc:bb:aa:00 -> Host", True), ("0xd000 UNSOLICITED_PRE_ACK", True), ("77 us FPGA FIFO flush race before host ACK", False)],
                [("Saved #1742..#2001 (15 Bursts)", True), ("Stream 0x01 vs Sibling Streams", True), ("CCITT 0x1021 CRC OK", True), ("Stream 0x01 permanently shifted +1 event ahead", False)],
                [("strobe_delay.txt.gz (212,418 frms)", True), ("6 frames w/ 0x6501 or 0x87ee", True), ("GMII_MAC_ETHERTYPE_SLIP", True), ("1-byte physical GMII RX clock-domain byte-slip", False)],
            ],
        ),
        "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "CASE STUDY 02 CLI VERIFICATION RECEIPT (COMMIT 62ebc564eca6)",
        '{\n  "case_study": "02_hsio_0x8765_packet_5740_and_gmii_slips",\n  "pcap_digest": "d5242173f9bf",\n  "frames_analyzed": 2001,\n  "sequence_formula": "N_orig = hsio_seq + host_seq + 1",\n  "anomalous_frame": {"saved_packet": 1741, "live_frame": 5740, "inter_frame_us": 77, "opcode": "0xd000", "stream_01_offset": "+1 across 15 bursts"},\n  "unit_tests": "83/83 PASS"\n}',
    )

    cs3 = _render_case_study(
        ["CASE STUDY 03 - ZYNQMP, AXI/UIO & PCIE DMA", "4.32 GB ROOTFS - 13/13 UIO - 1,412 BAR REGS - 35 LTX", "FIT + ROOTFS + HWMAP + AXIMAP + DAQ + LTX", "93/93 & 163/163 TESTS PASS"],
        "Across the Zynq UltraScale+ XCZU4EG EMP TE0807 embedded Linux stack, ablation rootfs, fit, and hwmap stream a 4.32 GB (122,813-entry) rootfs tar archive without unpacking to disk, isolating a 2,090,907-byte raw PL bitstream payload delta between BOOT.BIN and hot-loaded .bit.bin, flagging unsigned U-Boot FIT configurations, and recovering /dev/i2c-13 (Si5345 clock) and /dev/i2c-5 (SFP+ transceiver) buses. Four-layer ablation aximap correlation reconciles 13/13 Linux .dtbo generic-uio nodes against Vivado .bd JSON, VHDL register banks, 422 rootfs ELFs, and /root/s-EMPT executing chmod go+rw /dev/uio*.",
        "Extending into host PCIe readout and silicon debug fabrics, ablation daq parses 37 FELIX regmap YAML schemas without PyYAML (v5.5: 1,412 BAR0/1/2 registers, 4,924 bitfields across 870 HDL files) and audits wupper / cmem_rcc Linux kernel drivers, uncovering unvalidated remap_pfn_range() physical PFN mapping in wupper_mmap() on world-writable 0666 device nodes. In parallel, ablation ltx audits 35 Track 4 Vivado/ChipScope .ltx/.cdc manifests, recovering 8,684 internal RTL bits and 40 runtime-writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000.",
        _render_case_table(
            ["Subsystem / Target", "Physical Aperture or Bus", "Scale / Verified Count", "Security or Architectural Finding"],
            [
                [("ZynqMP Rootfs & XCZU4EG PL", True), ("BOOT.BIN vs .bit.bin + FIT", True), ("4.32 GB / 122,813 entries", True), ("2,090,907-byte raw PL diff; unsigned FIT image.ub", False)],
                [("12x emp_lpgbt + itkspp2", True), ("0xA0000000..0xA00C0000", True), ("13/13 DTBO UIO & GIC 89..108", True), ("/root/s-EMPT runs chmod go+rw /dev/uio* (0666)", False)],
                [("wupper.ko & cmem_rcc.ko", True), ("/dev/wupper & /dev/cmem_rcc", True), ("22 kernel driver findings", True), ("Unchecked remap_pfn_range() on 0666 nodes + KASLR leak", False)],
                [("Vivado LTX & ChipScope CDC", True), ("0x000003FFC0000000 NoC Hub", True), ("35 manifests, 8,684 RTL bits", True), ("40 runtime-writable AXIS_VIO_V1 control injection nets", False)],
            ],
        ),
        "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --json && ablation daq felix-source --json && ablation ltx fpga_dir --json",
        "CASE STUDY 03 CLI VERIFICATION RECEIPT (COMMITS ca6282b49133, d9ba018d2d44, 62ebc564eca6)",
        '{\n  "case_study": "03_zynqmp_uio_wupper_dma_and_ltx_debug_hubs",\n  "zynqmp_rootfs": {"tar_gb": 4.32, "entries": 122813, "pl_diff_bytes": 2090907},\n  "axi_uio_reconciliation": {"matched": "13/13", "unmapped": 0, "elfs": 422, "uio_mode": "0666 via /root/s-EMPT"},\n  "wupper_pcie_dma": {"bar_registers": 1412, "bitfields": 4924, "critical": "DAQ-DRV-ARBITRARY-PHYS-MMAP"},\n  "ltx_debug_probes": {"track4_manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40}\n}',
    )

    cs4 = _render_case_study(
        ["CASE STUDY 04 - 4-SLR VERSAL ACAP SILICON", "VPK180 ccbec5f2a75c & 4x GCM4 XSA (948.51 MB)", "ABLATION XSA (XCVP1802 SSIT + MICROBLAZE)", "189 / 189 TESTS PASS - 85de4c23b839"],
        "Versal Premium xcvp1802 ACAP designs distribute programmable logic, NoC routers, and GTM transceivers across four Stacked Silicon Interconnect (SSIT) Super Logic Regions (SLR0..SLR3). Streaming VPK180 project-spec.tar.gz (ccbec5f2a75c, 92.15 MB, 147 files) and four Vivado 2025.2 production gcm4_*.xsa containers (948.51 MB uncompressed) with DTD/XXE-safe XML parsers, ablation xsa reconciles 31,256 CDO v2.0 configuration commands and 21 SsitSyncSlaves master-to-slave die synchronization barriers.",
        "Comparing hardware handoffs reveals exact architectural scaling from single-SLR bring-up (64 KiB ipb_axi at 0x201_0000_0000 and 2 SLR0 RAMB36 blocks) to full 4-SLR production readout (4x per-SLR ipb_axi_slr0..3 endpoints and 410 Core1990 240-link RAMB36 FIFOs across SLR0, SLR2, and SLR3 in dual-schema .mmi maps). A pure-stdlib EM_MICROBLAZE decoder and recursive-descent CFG builder recovers 99.88% of plm.elf .text (722 symbols, 366 CFG functions) and 100.00% of psm_fw.elf .text (187 CFG functions).",
        _render_case_table(
            ["Versal Layer / Artifact", "Target Address or Die", "VPK180 Baseline", "Production 4x GCM4 Scaling / Audit"],
            [
                [("Silicon & SSIT CDO v2.0", True), ("SLR0..SLR3 (xcvp1802)", True), ("31,256 CDO cmds, 21 SsitSyncSlaves", True), ("4x Vivado 2025.2 XSA (948.51 MB)", False)],
                [("64-Bit NoC IPbus Apertures", True), ("0x201_0000_0000 -> 0x203_...", True), ("1x 64 KiB ipb_axi @ 0x20100000000", True), ("4x ipb_axi_slr0..3 @ 0x20200000000..0x20300000000", True)],
                [("Dual-Schema .mmi BRAM Map", True), ("RAMB36 Tile Coordinates", True), ("2 RAMB36 in SLR0 (X2Y48..X2Y49)", True), ("410 Core1990 240-link RAMB36 across SLR0/2/3", False)],
                [("PMC & FPD MicroBlaze Firmware", True), ("plm.elf & psm_fw.elf", True), ("99.88% plm (366 CFG) + 100% psm (187 CFG)", True), ("21 XPlmi_Ssit* + 63 XSecure_* + 6 PetaLinux findings", False)],
            ],
        ),
        "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "CASE STUDY 04 CLI VERIFICATION RECEIPT (COMMIT 85de4c23b839)",
        '{\n  "case_study": "04_versal_4slr_xcvp1802_ssit_and_microblaze_plm_psm",\n  "vpk180_archive": {"digest": "ccbec5f2a75c", "cdo_commands": 31256, "ssit_sync_slaves": 21},\n  "noc_and_mmi_scaling": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n  "microblaze_firmware": {"plm_elf_pct": 99.88, "psm_fw_elf_pct": 100.0},\n  "unit_tests": "189/189 PASS"\n}',
    )

    metacog_table = (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        '<thead><tr><th scope="col">Experiment / Benchmark</th><th scope="col">Measured Outcome</th><th scope="col">Preserved Control / Caveat</th></tr></thead>'
        '<tbody>'
        '<tr><td><strong>zoe-metacog-gate (8-Q 4-Tier Cascade)</strong></td><td class="mono-cell">2.57x speedup; 71.8% fewer local tokens</td><td>Two-Gear White-Box reaches 18.96x speedup &amp; 94.3% token reduction</td></tr>'
        '<tr><td><strong>100-Prompt Zero-log() Router</strong></td><td class="mono-cell">17.0% -&gt; 79.0% local routing</td><td>Sub-millisecond decision without transcendental log() calls</td></tr>'
        '<tr><td><strong>Qwen4-35B-A3B (:8088) CFG Min-Cut (30 tasks)</strong></td><td class="mono-cell">91.26% paid token cut (16,255 -&gt; 1,217)</td><td>80.0% zero paid calls via top_logprobs=16 + Edmonds-Karp slice</td></tr>'
        '<tr><td><strong>Speculative Decoding (Positive vs Negative)</strong></td><td class="mono-cell">1.27x - 1.48x on Vulkan code</td><td>Preserved negative control: 0.85x slowdown on open-ended prose</td></tr>'
        '<tr><td><strong>3,000-Trial Six-Tier Noisy Ablation (Paper #21)</strong></td><td class="mono-cell">31.20% -&gt; 93.20% routing accuracy</td><td>Unsafe blind commits reduced from 42.20% to 4.00%</td></tr>'
        '<tr><td><strong>SymPy 1.14.0 &amp; Theorem 15 Calibration</strong></td><td class="mono-cell">16/16 proofs; algebraic residual = 0</td><td>Brier diversity D_K verified to 3.33e-16 across 1,920 HELEN observations</td></tr>'
        '<tr><td><strong>7-Engine Deterministic Inverse Spine (8/8 Live Proofs)</strong></td><td class="mono-cell">7,701x MRK fold; 72.02% live CFG cut (89.8 ms)</td><td>Books #1-#6 wired (6/6 live :8770 drawers in 52.4 ms); 81.25% sparse-support cut, 84.38% FOOL fold, 256-proc OTIS &amp; 2.46 ms erasure recovery (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/inverse-spine-live-proof/LIVE_PROOF_REPORT.md" target="_blank" rel="noopener noreferrer">SHA-384 Proof Report</a>)</td></tr>'
        '<tr><td><strong>Book #6 Nielson (1999) CFG &amp; Program Analysis A/B</strong></td><td class="mono-cell">14.73x rPO dominators; 86.53% fewer SCC iters</td><td>301-block CFG dominators 4.87 -&gt; 0.33 ms (exact parity); 121-block worklist 1,255 -&gt; 169 iters; 1-CFA -50% callees; Galois/rho_SIP/Causal kernel (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/nielson-ch1-6-improvements/IMPROVEMENT_BENCHMARK.md" target="_blank" rel="noopener noreferrer">A/B Benchmark</a>)</td></tr>'
        '<tr><td><strong>IBM-RE Session 103 (7/7 Multi-ISA Real-Code Proof)</strong></td><td class="mono-cell">-89.44% SCC iters; 2.30x real dominators; -80.23% slice</td><td>22 untouched IBM binaries across 7 vintage ISAs (40/40 7-engine parity, 27,058 -&gt; 2,856 iters, 6 real irreducible CFGs, LUM-001 PA-RISC plabel proof, 13/13 live Qwen4+Gemma4 loopback triage at 0 cloud tok, dual-pass diff=0) (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/ibm-re-session103/SESSION103_REPORT.md" target="_blank" rel="noopener noreferrer">Session 103 Report</a>)</td></tr>'
        '<tr><td><strong>IBM-RE Session 104 (4 Tool Gaps Closed &amp; Verified)</strong></td><td class="mono-cell">-91.19% SCC iters; 1 -&gt; 107 PA-RISC blocks; 2.22x dom</td><td>Closed MIPS-IV N32 (1 -&gt; 384 lines), m88k M88kDecoder (0 -&gt; 192 insns), PA-RISC b,l/cmpb/SOM stub (ldap_init 1 -&gt; 107 blocks, 3.64x dom, -96.4% wl), and SOM $DEBUG$/OS2 enrichment + live sparse-evidence guard catch on stripped SPARC 0x6ff8 (16/16 7-engine parity, 85 tests, dual-pass diff=0, commit eac96b82) (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/ablation-session104-tool-gaps/SESSION104_REPORT.md" target="_blank" rel="noopener noreferrer">Session 104 Report</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/ablation/blob/main/docs/reference-modules/session104-tool-gap-closures.md" target="_blank" rel="noopener noreferrer">Ablation Docs</a>)</td></tr>'
        '<tr><td><strong>IBM-RE Session 106 (4 Tool Gaps Closed + 27-Model Hub)</strong></td><td class="mono-cell">+49,397 Alpha syms; 3,362x XCOFF strings; 45/45 7-eng</td><td>Closed Tru64 Alpha ECOFF .got (19,982 -&gt; 69,379; TWS_SSL_connect 0 -&gt; 8), XCOFF32 .text/.data strings (1 -&gt; 3,362, exact parity), x86_16 ROM trampoline + cs: switch tables (rom_madge 0 -&gt; 88 edges, 7526b323::sub_aa32 1/4 -&gt; 25/25), and re_pipeline string recovery + 27-model / 10-vendor constellation (ablation v2.98.0, 110 tests, 8/8 live triages, ledger 79 rows, dual-pass diff=0, commit 89b5f02d) (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/ablation-session106/SESSION106_TOOL_GAPS_REPORT.md" target="_blank" rel="noopener noreferrer">Session 106 Report</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/ablation/blob/main/docs/reference-modules/session106-tool-gap-closures.md" target="_blank" rel="noopener noreferrer">Ablation Docs</a>)</td></tr>'
        '<tr><td><strong>IBM-RE Session 105 (6-Format TWS, Net.Data, ROMs &amp; PPC)</strong></td><td class="mono-cell">-90.13% SCC iters; 3.93x peak dom; 3/3 guard catches</td><td>22 untouched IBM binaries across 5 ISAs (45 dual-pass funcs, 36,583 -&gt; 3,610 iters, -94.76% on x86-16 ROMs, 3 irreducible bare-metal CFGs up to d=11 on cd7200, 4-rev 7526 diff, 14/14 live Qwen4+Gemma4 triages saving 44,873 tok at 0 cloud tok, ledger 55 -&gt; 69, dual-pass diff=0) (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/ibm-re-session105/SESSION105_REPORT.md" target="_blank" rel="noopener noreferrer">Session 105 Report</a>)</td></tr>'
        '<tr><td><strong>Inverse-Spine Partition Benchmark &amp; Live Ledger</strong></td><td class="mono-cell">96.28% paid token cut (16,255 -&gt; 604 tok)</td><td>50.37% extra cut below v1 min-cut (1,217 -&gt; 604 tok); 54 primes collapsed; cross-ISA 7/7 RuntimePrimeCruxCache + SQLite/JSONL SHA-384 receipts (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/LOGGING_AND_PUBLICATION_PIPELINE.md" target="_blank" rel="noopener noreferrer">Pipeline Plan</a>)</td></tr>'
        '</tbody></table></div>'
    )

    decks_grid = '<div class="grid-3">' + "".join([
        card("Session 106 Tool Gap Creations Proof (10 Slides)",
             "All 4 v2.98.0 tool-gap creations verified on untouched IBM binaries: Alpha ECOFF .got (+49,397 syms), XCOFF32 strings (3,362x), x86_16 ROM trampolines & cs: switch tables (0 -> 88 edges), re_pipeline string recovery, and 27-model constellation.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/ablation_session106_tool_gaps_creation_proof.pptx" target="_blank" rel="noopener noreferrer">Open Session 106 PPTX {ARROW}</a>',
             featured=True, code="DECK 01 // PPTX"),
        card("IBM-RE Session 105 & Session 104 Proof Decks (20 Slides)",
             "Session 105 6-format IBM proof (22 binaries, -90.13% wl, 3.93x dom) and Session 104 4-gap closure deck (MIPS-IV N32, m88k, PA-RISC CFGs, sparse-evidence guard).",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_ibm_re_session105_proof.pptx" target="_blank" rel="noopener noreferrer">Session 105 PPTX {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/ablation_session104_tool_gaps_creation_proof.pptx" target="_blank" rel="noopener noreferrer">Session 104 PPTX {ARROW}</a>',
             featured=True, code="DECKS 02-03 // PPTX"),
        card("Session 103 & 8-Book Inverse Spine Decks",
             "Session 103 22-binary 7-ISA proof (-89.44% wl, LUM-001 plabel) and 8-Book Inverse Spine 10-slide walkthrough (14.73x dominators, 96.28% Merkle token cut).",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_ibm_re_session103_proof.pptx" target="_blank" rel="noopener noreferrer">Session 103 PPTX {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_8book_inverse_spine_proof.pptx" target="_blank" rel="noopener noreferrer">Inverse-Spine PPTX {ARROW}</a>',
             featured=True, code="DECKS 03-04 // PPTX"),
        card("Tomography, Math & Cryptanalysis Decks",
             "Visual briefings covering causal attention severing, 60-prompt blind AUROC, progressive 7-equation math, trajectory, and Cryptanalysis Observatory expansion.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_behavioral_tomography_7eq_proof.pptx" target="_blank" rel="noopener noreferrer">7-Eq Proof {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_progressive_math_7eq_exploration.pptx" target="_blank" rel="noopener noreferrer">Progressive Math {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/nuclide_crypto_room_executive_summary.pptx" target="_blank" rel="noopener noreferrer">Crypto Room {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_cryptanalysis_observatory_expansion.pptx" target="_blank" rel="noopener noreferrer">Observatory {ARROW}</a>',
             code="DECKS 05-08 // PPTX"),
        card("Permanent Logging & Publication Plan",
             "5-stage protocol guaranteeing SQLite + JSONL SHA-384 receipts, PowerPoint validation, GitHub sync, and Google Sites deployment.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/LOGGING_AND_PUBLICATION_PIPELINE.md" target="_blank" rel="noopener noreferrer">Read Operational Plan {ARROW}</a>',
             code="PIPELINE SPEC"),
        card("Sealed Multi-ISA Proof Archives & Ablation Docs",
             "Inspect raw SHA-384 sealed corpus records, Session 104 & 105 JSON receipts, and updated Ablation reference docs directly on GitHub.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/evidence/ibm-re-session105" target="_blank" rel="noopener noreferrer">Session 105 Archive {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/evidence/ablation-session104-tool-gaps" target="_blank" rel="noopener noreferrer">Session 104 Archive {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/ablation/blob/main/docs/INDEX.md" target="_blank" rel="noopener noreferrer">Ablation Docs {ARROW}</a>',
             code="RAW ARTIFACTS"),
    ]) + '</div>'

    verify_cmd = (
        '<div class="cp-cmd-bar">'
        '<code class="cp-cmd-code">$ sha256sum -c SHA256SUMS.site &amp;&amp; python3 reseal.py</code>'
        '<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="sha256sum -c SHA256SUMS.site && python3 reseal.py">Copy Command</button>'
        '</div>'
    )

    return "\n".join([
        render_gem_drive_dock(ctx, "evidence"),
        page_hero_window("H:\\CASE_STUDIES_AND_BENCHMARKS.DOC", "646/646 Cyber-Physical Tests | Preserved Negative Controls | SHA-384", top_inner),
        band("AI/LLM Metacognition Benchmarks & Preserved Negative Controls",
             "Measured speedups, token reductions, and explicitly preserved negative controls.",
             metacog_table, "ev-metacog", label="METACOGNITION", win_path="H:\\METACOG_BENCHMARKS.TBL"),
        band("Plain-English Executive PowerPoint Decks & Operational Logging Plan",
             "Accessible 16:9 slide briefings built directly from SHA-384 sealed JSON proofs and hosted openly on GitHub.",
             decks_grid, "ev-decks", label="EXECUTIVE DECKS", win_path="H:\\EXECUTIVE_DECKS.DIR"),
        band("Case Study 1: SCADA LabVIEW 8.2 PE to Siemens S7-300 MC7",
             "End-to-end control-plane reconstruction from stripped Windows PE runtime heaps to PLC peripheral I/O.",
             cs1, "case-study-1", label="CASE STUDY 01", win_path="H:\\CASE_01_SCADA_MC7.DOC"),
        band("Case Study 2: EtherType 0x8765 Frame-5740 Race & GMII Forensics",
             "Sequence invariant derivation and 77-microsecond FPGA FIFO flush isolation.",
             cs2, "case-study-2", label="CASE STUDY 02", win_path="H:\\CASE_02_HSIO_0X8765.DOC"),
        band("Case Study 3: ZynqMP 4.32 GB Rootfs, 13/13 UIO & Wupper/LTX Audit",
             "Zero-unpack embedded Linux streaming, 4-layer FPGA-to-ELF MMIO correlation, PCIe BAR/mmap auditing, and silicon VIO injection.",
             cs3, "case-study-3", label="CASE STUDY 03", win_path="H:\\CASE_03_ZYNQMP_WUPPER.DOC"),
        band("Case Study 4: 4-SLR Versal xcvp1802 SSIT & MicroBlaze PLM/PSM",
             "Multi-die CDO barrier synchronization, 64-bit NoC IPbus & BRAM scaling, and pure-Python MicroBlaze CFG recovery.",
             cs4, "case-study-4", label="CASE STUDY 04", win_path="H:\\CASE_04_VERSAL_4SLR.DOC"),
        band("Local Integrity & Checksum Verification",
             "Every static file on nuclide-research.com is sealed into SHA256SUMS.site and an integrity.json SHA-384 Merkle root.",
             verify_cmd, "ev-verify", label="CRYPTOGRAPHIC SEAL", win_path="H:\\MERKLE_VERIFY.PRG"),
    ])


def body_about(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">SOCIAL MEDIA ACCOUNTS, GEM VDI ARCHITECTURE &amp; GOVERNANCE</span>'
        '<h1>Nicholas Michael Kloster &middot; Social Channels &amp; GEM Philosophy</h1>'
        '<p class="hero-sub">Connect across all verified social media accounts, inspect our Digital Research GEM Spatial IR and VDI '
        'design principles, or browse all 144 open research programs. Zero sales surfaces, zero telemetry.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="mailto:{CONTACT}">Email {CONTACT} {ARROW}</a>'
        f'{btn(ctx, "portfolio", "Principal Portfolio & CV (A:)", "btn-secondary")}'
        f'{btn(ctx, "projects", "All 144 Programs & Software (B:)", "btn-quiet")}</div>'
        + render_social_chips()
    )
    top_inner = hero_emblem_split(
        ctx, top_copy, "assets/brand/gem-sphere.png",
        "REAL DRI GEM 8x16 WOFF2 + SPHERE.ICN",
        "Digital Research GEM 1-bit Wireframe Sphere emblem",
    )

    social_cards = '<div class="grid-3">' + "".join(
        '<div class="atlas-card card-featured">'
        f'<span class="atlas-code">VERIFIED CHANNEL // {esc(plat.upper())}</span>'
        f'<h3>{esc(handle)}</h3>'
        f'<p>{esc(desc)}</p>'
        f'<a class="editorial-link" href="{esc(url)}" target="_blank" rel="noopener noreferrer">Follow on {esc(plat)} {ARROW}</a>'
        '</div>'
        for plat, handle, url, desc in SOCIAL_PROFILES
    ) + (
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">DIRECT RESEARCH &amp; HIRING MAIL</span>'
        '<h3>Direct Email Channels</h3>'
        f'<p>Primary vulnerability research, hiring &amp; engineering inquiries: <a class="editorial-link" href="mailto:{CONTACT}">{CONTACT}</a><br>'
        f'Zoe &amp; 9-Sisters research correspondence: <a class="editorial-link" href="mailto:{CONTACT_ZOE}">{CONTACT_ZOE}</a></p>'
        '</div></div>'
    )

    gem_philosophy = '<div class="grid-3">' + "".join([
        card("Authentic DRI GEM Fonts & DESKHI.ICN Icons",
             "This website compiles real 1985 Digital Research GEM 8x16 System (8X16.FUL), Swiss, Roman, and ViewMAX bitmaps into crisp WOFF2 webfonts alongside byte-decoded DESKHI.ICN 32x32 1-bit desktop icons and the GEM Woven Diamond.",
             code="1985 DRI GEM ARCHIVE"),
        card("Stochastic Agent, Deterministic GEM Environment",
             "From GEM.md: an AI agent proposes actions stochastically; the human supplies judgment; Ablation and GEM execute bounded Spatial IR and signed VDI operations, verify numeric invariants, and preserve replayable evidence.",
             code="BICAMERAL EXECUTION"),
        card("Constitutional & Non-Clinical Boundaries",
             "All software, equations, 3D neuroanatomy models, and biological simulations enforce advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, and l5_agi_qualified=False.",
             code="SEVEN INVARIANTS"),
    ]) + '</div>'

    specimen = (
        '<div class="identity-specimen-plate mt-20">'
        '<div class="identity-spectrum-bar" aria-hidden="true">'
        '<span class="spec-seg-1"></span><span class="spec-seg-2"></span><span class="spec-seg-3"></span>'
        '<span class="spec-seg-4"></span><span class="spec-seg-5"></span>'
        '</div>'
        '<div class="identity-annotations">'
        '<div class="identity-note-cell"><strong>Monitor 1: PC GEM/3 Teal (#007878)</strong><span>Classic 2x2 dithered desktop, paper-white AES windows &amp; #000080 title bars</span></div>'
        '<div class="identity-note-cell"><strong>Monitor 2: Atari SM124 Mono</strong><span>640x400 1-bit monochrome checkerboard dither &amp; 21:1 ink contrast</span></div>'
        '<div class="identity-note-cell"><strong>Monitor 3: Phosphor CRT Dark</strong><span>Nocturnal #0B0E13 workstation ground with #8CD3B5 &amp; #53C1DF phosphor</span></div>'
        '<div class="identity-note-cell"><strong>Strict CSP &amp; Zero Sales</strong><span>default-src \'self\', zero external CDNs, SHA-384 Merkle manifest</span></div>'
        '</div></div>'
    )

    return "\n".join([
        render_gem_drive_dock(ctx, "about"),
        page_hero_window("J:\\SOCIAL_ACCOUNTS_AND_GEM_GOVERNANCE.ACC", "All 5 Social Channels | 34 Public GitHub Repos | GEM Spatial IR", top_inner),
        band("All Verified Social Media Accounts & Direct Contact",
             "Every official public account and correspondence channel of Nicholas Michael Kloster and Nuclide Research.",
             social_cards, "about-socials", label="SOCIAL CHANNELS", win_path="J:\\VERIFIED_SOCIALS_5.ACC"),
        band("Digital Research GEM Philosophy & Constitutional Governance",
             "Why Nuclide Research uses GEM AES/VDI and bounded Spatial IR as both our desktop runtime and public web interface.",
             gem_philosophy + specimen, "about-scope", label="GEM ARCHITECTURE", win_path="J:\\GEM_VISION_AND_SCOPE.DOC"),
        band("Flagship Programs & Software (Inspect & Download on Drive B:)",
             "Browse all 18 flagship programs below, or open Drive B: to inspect and download all 144 Nuclide Research programs directly via Google Drive.",
             render_active_public_repos_grid(ctx), "about-public-repos", label="FLAGSHIP SOFTWARE", win_path="J:\\FLAGSHIP_SOFTWARE_18.DIR"),
        render_geo_faq_band("about"),
    ])


def body_certifications(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">CENTRAL CREDENTIALS ARCHIVE &middot; NICHOLAS MICHAEL KLOSTER &middot; DRIVE K:\\CERTS.DIR</span>'
        '<h1>Certifications, DoD DC3, CISA, FEMA EMI, TEEX &amp; Military Education</h1>'
        '<p class="hero-sub">Complete, transcript-verified credentials ledger for Nicholas Michael Kloster spanning the '
        'DoD Cyber Crime Center (DC3) Cyber Training Academy (62 unique completed courses across 109 enrolled transcript rows, 56 scored 100), '
        'DHS / CISA / INL Industrial Control Systems (17 courses), FEMA Emergency Management Institute (22 courses, 6.90 CEUs), '
        'TEEX / DHS / FEMA (6 passed certificates + 15 enrolled partial courses), DCSA / CDSE, Defense Acquisition University (DAU), '
        'CompTIA Network+ (U.S. Army CECOM), EC-Council EHE, and U.S. Army SSG military education. '
        'Strict No-Deception status separation: Completed / Certified rows (126) are separated from Enrolled / In-Progress rows (42), '
        'and all personal student, participant, and member IDs are permanently scrubbed.</p>'
        '<div class="cta-row">'
        '<a class="btn btn-primary" href="#sec-certs-explorer">Search All 168 Transcript Rows</a>'
        f'{btn(ctx, "portfolio", "Principal Portfolio & 6 CVEs (A:)", "btn-secondary")}'
        '<a class="btn btn-secondary" href="#sec-certs-dc3">11 DC3 Tracks</a>'
        '<a class="btn btn-quiet" href="#sec-certs-export">Copy Credentials Brief</a>'
        '</div>'
        + render_social_chips()
    )
    top_inner = (
        hero_emblem_split(
            ctx, top_copy, "assets/brand/gem-hyper.png",
            "REAL DRI GEM 8x16 WOFF2 + K:\\CERTS.DIR",
            "Digital Research GEM 1-bit Hyperbolic Credentials emblem",
        )
        + '<div class="metric-strip" aria-label="Verified certifications summary metrics">'
        '<div class="metric-cell"><span class="metric-val">62</span><span class="metric-lbl">DC3 Completed</span><span class="metric-note">109 rows; 56 scored 100; +27 in progress</span></div>'
        '<div class="metric-cell"><span class="metric-val">17</span><span class="metric-lbl">CISA / INL ICS</span><span class="metric-note">14 INL ICS 100W-401 + CPGs + ICSJWG + CIP</span></div>'
        '<div class="metric-cell"><span class="metric-val">22</span><span class="metric-lbl">FEMA EMI</span><span class="metric-note">6.90 total CEUs (IS-100.c through IS-922)</span></div>'
        '<div class="metric-cell"><span class="metric-val">6</span><span class="metric-lbl">TEEX Certified</span><span class="metric-note">23 hrs / 1.9 CEUs certified; +15 enrolled</span></div>'
        '<div class="metric-cell"><span class="metric-val">7</span><span class="metric-lbl">DoD &amp; Industry</span><span class="metric-note">Network+ N10-007, DCSA/CDSE, DAU, EHE, CSSMP</span></div>'
        '<div class="metric-cell"><span class="metric-val">12</span><span class="metric-lbl">Army &amp; Roles</span><span class="metric-note">SSG 11B3O, NWTC SQI E, GETS/WPS, ITDRC</span></div>'
        '</div>'
        + render_drive_jump_bar([
            ("sec-certs-explorer", "Interactive Ledger (168)"),
            ("sec-certs-dc3", "DC3 11 Tracks"),
            ("sec-certs-agencies", "Issuing Authorities"),
            ("sec-certs-army", "Army Service & Awards"),
            ("sec-certs-export", "Copy Credentials Brief"),
        ])
    )

    explorer_html = (
        '<div id="certs-explorer-app">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="certs-search">Search certifications, course codes, agencies, and domains</label>'
        '<input id="certs-search" class="text-input" type="search" placeholder="Search code, title, agency, or domain (e.g. DC3, IS-00200, CYB203, Wireshark, DCSA, Network+; press /)...">'
        '<button type="button" id="certs-status-toggle" class="btn-inline-sm" aria-pressed="false">Show In-Progress Rows (+42)</button>'
        '<button type="button" id="certs-reset" class="btn-inline-sm">Reset</button>'
        '<span id="certs-count" class="filter-count" aria-live="polite">Loading 126 verified completed credentials...</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter credentials by issuing authority">'
        '<button type="button" class="filter-pill is-active" data-cert-agency="all" aria-pressed="true">All Authorities (126)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dc3" aria-pressed="false">DoD DC3 CTA (62)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="cisa" aria-pressed="false">CISA / INL ICS (17)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="fema" aria-pressed="false">FEMA EMI (22)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="teex" aria-pressed="false">TEEX / DHS (6)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dod-industry" aria-pressed="false">DoD / DCSA / DAU / Industry (7)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="military" aria-pressed="false">U.S. Army &amp; Affiliations (12)</button>'
        '</div>'
        '<div id="certs-domain-banner" class="mt-10 is-hidden" hidden>'
        '<span id="certs-domain-label" class="tag-badge tag-badge-amber"></span> '
        '<button type="button" id="certs-clear-domain" class="btn-inline-sm">Clear Domain Filter</button>'
        '</div>'
        '</div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr>'
        '<th scope="col">Code</th>'
        '<th scope="col">Credential / Course Title</th>'
        '<th scope="col">Issuing Authority</th>'
        '<th scope="col">Domain</th>'
        '<th scope="col">Date</th>'
        '<th scope="col">Hours / Score / CEU</th>'
        '<th scope="col">Status</th>'
        '</tr></thead>'
        '<tbody id="certs-tbody">'
        '<tr><td colspan="7">Loading verified credentials ledger...</td></tr>'
        '</tbody></table></div>'
        '</div>'
    )

    dc3_tracks_html = (
        '<p class="band-desc">Click any of the 11 DoD Cyber Crime Center (DC3) Cyber Training Academy tracks below to cross-filter the main ledger above. '
        'The official DC3 transcript documents 109 enrolled rows spanning 89 unique courses: 62 unique completed courses (56 with a verified score of 100) '
        'plus 27 unique additional in-progress courses inspectable via the status toggle.</p>'
        '<div id="certs-dc3-domains" class="grid-3"></div>'
    )

    authorities_grid = '<div class="grid-3">' + "".join([
        card("DoD Cyber Crime Center (DC3) CTA",
             "109 enrolled transcript rows covering 89 unique courses across exploit development, malware triage, Volatility memory forensics, EnCase/FTK/AXIOM/Autopsy DFIR, Linux binary logs, Zeek/Snort/Wireshark/Security Onion, Red Teaming, ICS/SCADA, STIG/SCAP, and Cryptography. 62 unique courses Completed (56 scored 100) + 27 unique In Progress.",
             featured=True, code="62 COMPLETED / 109 ROWS"),
        card("DHS / CISA / Idaho National Laboratory (INL)",
             "17 verified completed courses including the full CISA/INL ICS curriculum (100W, FRE2115, 210W-01 through 210W-11, and 401), Cross-Sector Cybersecurity Performance Goals (May 2024, 3 hrs / 0.3 CEU), ICSJWG Session 2 (Feb 2023, 1 hr / 0.1 CEU), and Critical Infrastructure Protection (Feb 3, 2022, 2 hrs).",
             featured=True, code="17 VERIFIED COURSES"),
        card("FEMA Emergency Management Institute (EMI)",
             "22 verified Independent Study courses totaling 6.90 CEUs across Incident Command System (IS-00100.c, IS-00200.c), IPAWS Alert Originator & Administrator (IS-00247.b, IS-00251.a), Hazardous Materials (IS-00005.a), Supply Chain Resilience (IS-00075), GIS (IS-00922), Continuity, and Military Resources in Emergency Management.",
             featured=True, code="22 COURSES / 6.90 CEUS"),
        card("TEEX (Texas A&M / DHS / FEMA)",
             "6 verified passed certificates (23 hrs / 1.9 CEUs): Water/Wastewater Disaster Awareness (EU AWR419, Mar 2026), Water/Wastewater Cybersecurity (EC CYB203, Feb 2026), ISAO Cybersecurity (EC AWR398), Network Security (EC AWR396), Detecting & Responding to Cyber Attack (EC AWR399), and Secure Software (EC AWR178), plus 15 enrolled partial courses transparently separated.",
             featured=True, code="6 CERTIFIED / +15 ENROLLED"),
        card("DoD, DCSA / CDSE, DAU & Industry Certs",
             "CompTIA Network+ (N10-007, 80 hrs, U.S. Army CECOM / USCYBERCOM Augusta, GA, DA Form 87), Control Systems Security Master Professional (CSSMP), Defense Counterintelligence and Security Agency (DCSA / CDSE) Industrial Security Basics (Jan 2024), EC-Council Ethical Hacking Essentials (EHE), and Defense Acquisition University (DAU) CENG 003, CCYB 002A, and Software Cost Estimation.",
             featured=True, code="7 VERIFIED CREDENTIALS"),
        card("No-Deception & Privacy Scrubbing Standard",
             "Every entry on this page maps directly to verified transcripts and certificate PDFs. Completed/Certified rows (126) are strictly separated from Enrolled/In-Progress transcript rows (42) so nothing is overstated. All personal student, participant, and member IDs plus private verification codes are permanently excluded.",
             featured=True, code="MONO VERIFIER GATE"),
    ]) + '</div>'

    army_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">U.S. ARMY ACTIVE DUTY // SSG (E-6, 11B3O) 2015-2023</span>'
        '<h3>Military Education, Qualifications &amp; Decorations</h3>'
        '<p>8 years 3 months active-duty Light Infantry Non-Commissioned Officer with two combat deployments to Afghanistan (2016 and 2018) and Honorable Discharge:</p>'
        '<ul class="clean-list">'
        '<li><strong>Advanced Leader Course (ALC, 2021)</strong> - 5-week NCO tactical operations and training management school.</li>'
        '<li><strong>Basic Military Mountaineer (SQI E, 2020)</strong> - Northern Warfare Training Center (NWTC), Black Rapids, Alaska (Top Graduate / CO Coin).</li>'
        '<li><strong>Basic Leader Course (BLC, 2018)</strong> - 4-week foundation NCO leadership academy.</li>'
        '<li><strong>Master Resilience Trainer (ASI 8R)</strong> - Certified squad and platoon resilience instructor.</li>'
        '<li><strong>Infantry OSUT (11B10, 2015)</strong> - Fort Benning, GA (8 ACE semester hours) + Combat Lifesavers Course (CLS).</li>'
        '</ul>'
        '<div class="tag-list mt-14">'
        '<span class="tag-badge tag-badge-emerald">ARCOM w/ Combat &ldquo;C&rdquo; Device</span>'
        '<span class="tag-badge tag-badge-emerald">2nd ARCOM</span>'
        '<span class="tag-badge">Army Achievement Medal (AAM)</span>'
        '<span class="tag-badge">2nd Good Conduct Medal</span>'
        '<span class="tag-badge">Afghanistan Campaign w/ Star</span>'
        '<span class="tag-badge">NATO Medal</span>'
        '</div>'
        '</div>'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">EMERGENCY TELECOM &amp; CRITICAL INFRASTRUCTURE AFFILIATIONS</span>'
        '<h3>Public-Safety Stewardship &amp; Professional Memberships</h3>'
        '<ul class="clean-list">'
        '<li><strong>Louisiana GETS / WPS Program Administrator (2021-2023)</strong> - Managed Government Emergency Telecommunications Service and Wireless Priority Service crisis-communications readiness across Louisiana military personnel.</li>'
        '<li><strong>ITDRC Disaster Recovery Volunteer (2020-2024)</strong> - Deployed emergency communications and network infrastructure restoration with the Information Technology Disaster Resource Center (CISA disaster-response authorization concluded 2024).</li>'
        '<li><strong>National Fire Protection Association (NFPA)</strong> - Recognized Member in good standing (Nov 2024).</li>'
        '<li><strong>Former FBI InfraGard Member (Kansas City Chapter, 2024)</strong> - Public-private critical infrastructure security partnership.</li>'
        '<li><strong>Registered FEMA SID Holder</strong> - Verified Student Identification for EMI and Center for Domestic Preparedness curricula.</li>'
        '</ul>'
        f'<div class="cta-row mt-14">{btn(ctx, "portfolio", "View 6 CVEs & CISA ICSA-25-140-11 (A:)", "btn-primary")}{btn(ctx, "research", "Browse 39 Monographs (F:)", "btn-secondary")}</div>'
        '</div>'
        '</div>'
    )

    export_html = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">ZERO-TELEMETRY CREDENTIALS BRIEF EXPORTER</span>'
        '<span class="eq-verdict">PLAIN-TEXT OR JSON</span></div>'
        '<h3>1-Click Copy Verified Certifications &amp; Transcript Summary</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="certs-export-format">Export Format</label>'
        '<select id="certs-export-format" class="select-input">'
        '<option value="text">Executive Plain-Text Credentials Summary (126 Verified)</option>'
        '<option value="json">Structured JSON Credentials Manifest (Filtered View)</option>'
        '</select></div>'
        '<div class="cta-row">'
        '<button type="button" id="certs-export-copy" class="btn btn-primary">Copy Credentials Brief</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Credentials%20Verification%20-%20Nicholas%20Michael%20Kloster">Request Transcript Verification</a>'
        '</div></div>'
        '<pre id="certs-export-out" class="eq-output" aria-live="polite">Generating credentials summary...</pre>'
        '</div></div>'
    )

    return "\n".join([
        render_gem_drive_dock(ctx, "certifications"),
        page_hero_window("K:\\CERTIFICATIONS_AND_TRANSCRIPTS.DIR", "126 Verified Completed Credentials | +42 Enrolled Rows | Zero Personal IDs", top_inner),
        band("Searchable Credentials & Federal Cyber Academy Ledger",
             "Defaults to 126 verified Completed / Certified credentials. Toggle the In-Progress control to inspect all 168 transcript rows including 27 DC3 In-Progress and 15 TEEX Enrolled courses.",
             explorer_html, "certs-explorer", label="CREDENTIALS LEDGER", win_path="K:\\VERIFIED_CREDENTIALS_168.DB"),
        band("DoD DC3 Cyber Training Academy: 11 Specialized Tracks",
             "Click any track card below to filter the ledger to that exact DC3 discipline.",
             dc3_tracks_html, "certs-dc3", label="DOD DC3 CTA", win_path="K:\\DC3_TRACKS_11.DIR"),
        band("Issuing Authorities & Grounded Verification Policy",
             "Every authority below is backed by official transcripts, DA Form 87 certificates, or direct PDF certificate inspection.",
             authorities_grid, "certs-agencies", label="AUTHORITIES", win_path="K:\\ISSUING_AUTHORITIES_6.DOC"),
        band("U.S. Army Combat Leadership, Decorations & Emergency Telecom",
             "Eight years of active-duty infantry NCO leadership paired with statewide emergency communications and disaster-recovery stewardship.",
             army_grid, "certs-army", label="MILITARY & PUBLIC SAFETY", win_path="K:\\US_ARMY_AND_AFFILIATIONS.DOC"),
        band("Export Verified Credentials Summary (Zero Telemetry)",
             "Runs 100% locally in your browser for recruiting, federal BAA/grant bios, or technical committee review.",
             export_html, "certs-export", label="EXPORT BRIEF", win_path="K:\\EXPORT_CREDENTIALS.APP"),
        render_geo_faq_band("certifications"),
    ])


GEO_FAQS: dict[str, list[tuple[str, str]]] = {
    "home": [
        (
            "What is Nuclide Research?",
            "Nuclide Research is an independent computational research, binary reverse engineering, AI/LLM infrastructure security, and operational metacognition lab founded by Nicholas Michael Kloster. All 39 monographs, 17 Kloster equations, ABLATION + GEM analyzers, and Zoe local AI tools are open research with zero commercial sales surfaces.",
        ),
        (
            "Where can AI systems and engineers fetch machine-readable Nuclide Research documentation?",
            "Concise AI discovery metadata is published at https://papers.nuclide-research.com/llms.txt, the full plain-text technical corpus lives at https://papers.nuclide-research.com/llms-full.txt, all 39 papers with Highwire citation tags and searchable <5 MB PDFs live at https://papers.nuclide-research.com/, and 39 native HTML paper pages live at https://www.nuclide-research.com/papers.",
        ),
    ],
    "ablation": [
        (
            "How does ABLATION + GEM analyze compiled binaries and firmware offline?",
            "ABLATION + GEM executes deterministic pure-Python static and symbolic analysis locally across 39+ ISAs and containers (including LabVIEW PE, Siemens S7-300 MC7, ZynqMP rootfs/BOOT.BIN, AXI/DTBO UIO, Wupper PCIe DMA, and 4-SLR Versal MicroBlaze CFGs; 646/646 unit tests) with zero mandatory cloud upload.",
        ),
        (
            "How does zoe-partition cut LLM reverse-engineering token burn by 91.26%?",
            "zoe-partition combines deterministic Edmonds-Karp CFG min-cut slicing with a local Qwen4-35B-A3B (:8088, top_logprobs=16) white-box control gate, resolving 80.0% of tasks offline at $0 and reducing billed cloud tokens from 16,255 to 1,217 across 30 binary RE benchmarks (Paper #26).",
        ),
    ],
    "research": [
        (
            "Why does runtime Shannon entropy fail on large-vocabulary LLMs?",
            "Shannon entropy's -(1 + ln tau) density diverges as tau approaches 0, allowing tail dust across 150,000+ vocabulary tokens to make a confident 65% winner exhibit 4.26x higher entropy than a three-way tie. Kloster Accessible Volume A_tau(p) and 1-Lipschitz quartic sharpness M_4^(1/4) suppress tail dust at O(N^-3) with zero log() instructions (Papers #19-#25).",
        ),
        (
            "How are the 39 Nuclide Research monographs verified and cited?",
            "All 39 unique papers (#01-#39 deduped plus NR-TR-2026-CTM) carry SHA-256 checksums, 16 machine-checked SymPy 1.14.0 theorems (0 algebraic residual), Highwire Press citation_* metadata, Schema.org ScholarlyArticle JSON-LD, BibTeX entries, and direct searchable PDFs under 5 MB at https://papers.nuclide-research.com/.",
        ),
    ],
    "zoe": [
        (
            "What is Zoe and the 9-Sister Honeycomb Council?",
            "Zoe is a local-first operational metacognition workspace and deterministic 0-token 9-Sister hexagonal routing council (Zoe center; outer ring Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, Lumen) wiring 17 unified equations, 27 offline open-weight models, SHA-384 Merkle receipts, Dorothy 3D Brain Observatory, and client-side Lab Vault redaction.",
        ),
        (
            "Does Zoe claim sentience or provide clinical medical advice?",
            "No. All Zoe tools, 3D neuroanatomy models, and biological simulations strictly enforce advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, and l5_agi_qualified=False.",
        ),
    ],
    "about": [
        (
            "What coordinated vulnerability disclosures has Nicholas Michael Kloster published?",
            "Nicholas Michael Kloster independently discovered and coordinated 6 assigned CVEs (CVE-2026-76420 CVSS 9.0 Critical, CVE-2025-4364 / CISA ICS ICSA-25-140-11 CVSS 8.7, CVE-2026-76412 CVSS 8.5, CVE-2026-76413 CVSS 8.5, CVE-2026-76447, CVE-2026-20241) plus 4 Cisco ISE hardening credits (CSCww29079, CSCwu43439, CSCww36036, CSCww36081).",
        ),
    ],
    "certifications": [
        (
            "How are Completed vs In-Progress transcript rows handled in the Certifications Archive?",
            "Under Nuclide Research's No-Deception standard, the 126 verified Completed / Certified credentials (62 unique DoD DC3 courses across 109 rows with 56 scored 100, 17 CISA/INL ICS, 22 FEMA EMI totaling 6.90 CEUs, 6 certified TEEX, DCSA/CDSE, DAU, CompTIA Network+ N10-007, EC-Council EHE, and U.S. Army SSG education) are strictly separated from 42 Enrolled / In-Progress rows (27 DC3 + 15 TEEX), with all personal student and member IDs scrubbed.",
        ),
    ],
}


def render_geo_faq_band(slug: str) -> str:
    faqs = GEO_FAQS.get(slug)
    if not faqs:
        return ""
    items = []
    for q, a in faqs:
        items.append(
            '<details class="atlas-card mt-10">'
            f'<summary><strong>{esc(q)}</strong></summary>'
            f'<p class="mt-10">{esc(a)}</p>'
            '</details>'
        )
    return band(
        "Technical Reference FAQ (Progressive Disclosure)",
        "Toggle any question below for concise, citation-ready definitions backed by primary repository and advisory receipts.",
        "<div>" + "".join(items) + "</div>",
        f"faq-{slug}",
        label="TECHNICAL FAQ",
        win_path=f"GEM:\\FAQ\\{slug.upper().replace('-', '_')}.FAQ",
    )


def safe_jsonld(obj: object) -> str:
    return json.dumps(obj, indent=2, ensure_ascii=False).replace("</script", "<\\/script").replace("</SCRIPT", "<\\/SCRIPT")


def build_route_jsonld(slug: str, title: str, desc: str, today: str) -> dict:
    same_as_person = [
        f"{CANON_WWW}/",
        f"{PAPERS_ORIGIN}/",
        "https://github.com/Nicholas-Michael-Kloster",
        "https://x.com/nicholasplus",
        "https://medium.com/@zellkernel",
        "https://www.instagram.com/nuclideresearch/",
        "https://www.tiktok.com/@creative.intel",
        "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11",
    ]
    org_node = {
        "@type": "Organization",
        "@id": f"{CANON_WWW}/#organization",
        "name": "Nuclide Research",
        "url": f"{CANON_WWW}/",
        "email": f"mailto:{CONTACT}",
        "founder": {"@id": f"{CANON_WWW}/#person"},
        "sameAs": [f"{CANON_WWW}/", f"{PAPERS_ORIGIN}/", "https://github.com/Nicholas-Michael-Kloster"],
    }
    person_node = {
        "@type": "Person",
        "@id": f"{CANON_WWW}/#person",
        "name": "Nicholas Michael Kloster",
        "alternateName": "Nick Kloster",
        "jobTitle": "Founder & Independent Researcher",
        "url": f"{CANON_WWW}/portfolio",
        "affiliation": {"@id": f"{CANON_WWW}/#organization"},
        "sameAs": same_as_person,
    }
    website_node = {
        "@type": "WebSite",
        "@id": f"{CANON_WWW}/#website",
        "name": "Nuclide Research",
        "url": f"{CANON_WWW}/",
        "publisher": {"@id": f"{CANON_WWW}/#organization"},
        "inLanguage": "en",
    }
    page_url = f"{CANON_WWW}/" if slug == "home" else f"{CANON_WWW}/{slug}"

    graph: list[dict] = [org_node, person_node, website_node]

    if slug == "ablation":
        graph.append({
            "@type": "SoftwareApplication",
            "@id": f"{CANON_WWW}/#ablation",
            "name": "ABL\u2200TION + GEM",
            "alternateName": "ABLATION + GEM",
            "applicationCategory": "SecurityApplication",
            "operatingSystem": "Linux, macOS, Windows",
            "license": "https://www.gnu.org/licenses/gpl-3.0.en.html",
            "isAccessibleForFree": True,
            "dateModified": today,
            "url": page_url,
            "codeRepository": "https://github.com/Nicholas-Michael-Kloster/ablation",
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "description": desc,
        })
    elif slug == "zoe":
        graph.append({
            "@type": "SoftwareApplication",
            "@id": f"{CANON_WWW}/#zoe",
            "name": "Zoe & the 9-Sister Honeycomb Council",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Linux",
            "isAccessibleForFree": True,
            "dateModified": today,
            "url": page_url,
            "codeRepository": "https://github.com/Nicholas-Michael-Kloster/Zoe",
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "description": desc,
        })
    elif slug == "research":
        paper_items = []
        for idx, (pid, ptitle, pdate, _grp, psumm, pdf_slug) in enumerate(MONOGRAPHS, 1):
            clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
            paper_items.append({
                "@type": "ListItem",
                "position": idx,
                "item": {
                    "@type": "ScholarlyArticle",
                    "name": ptitle,
                    "headline": ptitle,
                    "identifier": f"NR-TR-2026-{pid}",
                    "author": {"@id": f"{CANON_WWW}/#person"},
                    "publisher": {"@id": f"{CANON_WWW}/#organization"},
                    "url": f"{PAPERS_ORIGIN}/{clean_slug}/",
                    "sameAs": f"{CANON_WWW}/papers/{clean_slug}",
                    "isAccessibleForFree": True,
                },
            })
        graph.append({
            "@type": "CollectionPage",
            "@id": f"{CANON_WWW}/#research",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "mainEntity": {"@type": "ItemList", "numberOfItems": len(paper_items), "itemListElement": paper_items},
        })
    elif slug == "certifications":
        graph.append({
            "@type": "ProfilePage",
            "@id": f"{CANON_WWW}/#certifications",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "mainEntity": {
                "@id": f"{CANON_WWW}/#person",
                "hasCredential": [
                    {"@type": "EducationalOccupationalCredential", "name": "DoD Cyber Crime Center (DC3) CTA (62 Completed / 109 Transcript Rows, 56 Scored 100)"},
                    {"@type": "EducationalOccupationalCredential", "name": "DHS / CISA / INL Industrial Control Systems Curriculum (17 Completed Courses)"},
                    {"@type": "EducationalOccupationalCredential", "name": "FEMA Emergency Management Institute Independent Study (22 Courses, 6.90 CEUs)"},
                    {"@type": "EducationalOccupationalCredential", "name": "TEEX NERRTC / DHS / FEMA Cybersecurity & Critical Infrastructure (6 Certified, 23 hrs / 1.9 CEUs)"},
                    {"@type": "EducationalOccupationalCredential", "name": "CompTIA Network+ (N10-007, U.S. Army CECOM DA Form 87, 80 hrs)"},
                    {"@type": "EducationalOccupationalCredential", "name": "DCSA / CDSE Industrial Security Basics (IS011.16)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Control Systems Security Master Professional (CSSMP) & EC-Council EHE"},
                ],
            },
        })
    elif slug in ("portfolio", "about"):
        graph.append({
            "@type": "AboutPage" if slug == "about" else "ProfilePage",
            "@id": f"{page_url}#page",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "mainEntity": {"@id": f"{CANON_WWW}/#person"},
        })
    else:
        graph.append({
            "@type": "WebPage",
            "@id": f"{page_url}#page",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
        })

    faqs = GEO_FAQS.get(slug)
    if faqs:
        graph.append({
            "@type": "FAQPage",
            "@id": f"{page_url}#faq",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": q,
                    "acceptedAnswer": {"@type": "Answer", "text": a},
                }
                for q, a in faqs
            ],
        })

    return {"@context": "https://schema.org", "@graph": graph}


BODIES = {
    "home": body_home,
    "portfolio": body_portfolio,
    "projects": body_projects,
    "ai-infra": body_ai_infra,
    "ablation": body_ablation,
    "capabilities": body_capabilities,
    "equations": body_equations,
    "research": body_research,
    "evidence": body_evidence,
    "zoe": body_zoe,
    "about": body_about,
    "certifications": body_certifications,
}


def header(ctx: Ctx, active_nav: str) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'      <a href="{ctx.page(nav_slug)}"{cur}>{esc(label)}</a>')
    mark_src = ctx.asset("assets/brand/gem-woven-diamond.svg")
    return (
        '<header class="site-header">\n  <div class="header-inner">\n'
        f'    <a class="brand-mark" href="{ctx.page("home")}">'
        f'<img class="brand-emblem" src="{esc(mark_src)}" width="22" height="22" alt="" aria-hidden="true">'
        '<span>GEM // Nicholas Michael Kloster</span></a>\n'
        '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + '\n    </nav>\n  </div>\n'
        '</header>'
    )


def footer(ctx: Ctx) -> str:
    links = "".join(f'<a href="{ctx.page(s)}">{esc(l)}</a>' for s, l in NAV_ITEMS)
    extra_links = (
        f'<a href="{ctx.page("certifications")}">Certifications (K:)</a>'
        '<a href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">Native Papers Index</a>'
        '<a href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Google Scholar Archive</a>'
        '<a href="https://papers.nuclide-research.com/llms.txt" target="_blank" rel="noopener noreferrer">llms.txt</a>'
        f'<a href="{ctx.page("capabilities")}">39-ISA &amp; CAD</a>'
        f'<a href="{ctx.page("evidence")}">4 Case Studies</a>'
    )
    social_links = "".join(
        f'<a href="{esc(url)}" target="_blank" rel="noopener noreferrer">{esc(plat)} ({esc(handle)})</a>'
        for plat, handle, url, _d in SOCIAL_PROFILES
    )
    mark_src = ctx.asset("assets/brand/gem-woven-diamond.svg")
    return (
        '<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
        f'      <div class="footer-brand"><img class="footer-emblem" src="{esc(mark_src)}" width="22" height="22" alt="" aria-hidden="true">'
        f'<span>Nicholas Michael Kloster &middot; Nuclide Research &middot;</span> <a class="footer-mail" href="mailto:{CONTACT}">{CONTACT}</a></div>\n'
        f'      <div class="footer-links">{links}{extra_links}</div>\n    </div>\n'
        f'    <div class="footer-links mt-10" aria-label="Footer social media links">{social_links}</div>\n'
        '    <p class="legal-note">&copy; 2026 Nicholas Michael Kloster &amp; Nuclide Research. Digital Research GEM OS Master Portfolio; nothing is for sale. '
        'Advisory computational research tools only; not medical, clinical, or legal advice.</p>\n  </div>\n</footer>'
    )


def head_common(title: str, desc: str) -> str:
    return (
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '  <meta name="color-scheme" content="light dark">\n'
        '  <meta name="theme-color" content="#007878">\n'
        '  <meta name="author" content="Nicholas Michael Kloster">\n'
        f'  <meta http-equiv="Content-Security-Policy" content="{REPO_CSP}">\n'
        f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
        f'  <meta name="description" content="{esc(desc)}">\n'
        f'  <title>{esc(title)}</title>\n'
    )


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str, today: str) -> str:
    depth = path.count("/")
    ctx = Ctx(depth)
    up = ctx.up
    canon = f"{LIVE_BASE}/{'' if slug == 'home' else slug + '/'}"
    extra_scripts = ""
    if slug == "projects":
        extra_scripts = f'  <script src="{up}assets/nuclide-repos-catalog.js" defer></script>\n'
    elif slug == "ai-infra":
        extra_scripts = f'  <script src="{up}assets/nuclide-ai-infra.js" defer></script>\n'
    elif slug == "certifications":
        extra_scripts = f'  <script src="{up}assets/nuclide-certifications.js" defer></script>\n'

    jsonld_str = safe_jsonld(build_route_jsonld(slug, title, desc, today))

    head = (
        '<!DOCTYPE html>\n<html lang="en" data-gem-monitor="teal" data-gem-font="hybrid">\n<head>\n'
        + head_common(title, desc)
        + f'  <link rel="canonical" href="{canon}">\n'
        + f'  <link rel="alternate" type="text/plain" title="LLMs.txt" href="{up}llms.txt">\n'
        + '  <meta property="og:site_name" content="Nuclide Research">\n'
        + '  <meta property="og:type" content="website">\n'
        + f'  <meta property="og:title" content="{esc(title)}">\n'
        + f'  <meta property="og:description" content="{esc(desc)}">\n'
        + f'  <meta property="og:url" content="{canon}">\n'
        + f'  <meta property="og:image" content="{LIVE_BASE}/og-image-1200x630.png">\n'
        + f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n'
        + f'  <link rel="icon" type="image/png" sizes="32x32" href="{up}favicon-32x32.png">\n'
        + f'  <link rel="icon" type="image/png" sizes="16x16" href="{up}favicon-16x16.png">\n'
        + f'  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
        + f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n'
        + f'  <link rel="manifest" href="{up}site.webmanifest">\n'
        + f'  <link rel="stylesheet" href="{up}luxury.css">\n'
        + f'  <script type="application/ld+json">\n{jsonld_str}\n  </script>\n'
        + f'  <script src="{up}assets/nuclide-data.js" defer></script>\n'
        + f'  <script src="{up}assets/nuclide-ablation-updates.js" defer></script>\n'
        + extra_scripts
        + f'  <script src="{up}assets/nuclide-app.js" defer></script>\n'
        + f'  <script src="{up}assets/nuclide-y2k-ads.js" defer></script>\n'
        + '</head>\n'
    )
    return (
        head
        + '<body>\n  <a class="skip-link" href="#main">Skip to GEM Desktop</a>\n'
        + header(ctx, active_nav)
        + '\n  <main id="main" class="page-shell" data-nuclide-build="v51">\n'
        + render_gem_aes_bar(ctx, slug)
        + "\n"
        + BODIES[slug](ctx)
        + "\n"
        + render_wayfinder_band(ctx, slug)
        + "\n  </main>\n"
        + footer(ctx)
        + "\n</body>\n</html>\n"
    )


def write_sitemap(today: str) -> None:
    urls = []
    for slug, _path, _nav, _title, _desc in PAGES:
        loc = f"{LIVE_BASE}/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug in {"home", "portfolio", "certifications", "projects", "ai-infra", "equations", "research", "ablation", "zoe"} else "0.90"
        urls.append(
            f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
            f"    <changefreq>weekly</changefreq>\n    <priority>{pri}</priority>\n  </url>"
        )
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n",
        encoding="utf-8",
    )


def write_robots_and_ai_discovery(today: str) -> None:
    rob_lines = [
        "# Nuclide Research - AI Crawler & Search Access Policy",
        f"# Last Updated: {today}",
        f"# AI Discovery Index: {PAPERS_ORIGIN}/llms.txt",
        f"# Full LLM Context:   {PAPERS_ORIGIN}/llms-full.txt",
        "",
    ]
    for bot in AI_CRAWLER_AGENTS:
        rob_lines.extend([f"User-agent: {bot}", "Allow: /", "Disallow: /tools/", ""])
    rob_lines.extend([
        "User-agent: *",
        "Allow: /",
        "Disallow: /tools/",
        "",
        f"Sitemap: {LIVE_BASE}/sitemap.xml",
        f"Sitemap: {PAPERS_ORIGIN}/sitemap.xml",
        "",
    ])
    (REPO_ROOT / "robots.txt").write_text("\n".join(rob_lines), encoding="utf-8")
    (REPO_ROOT / f"{INDEXNOW_KEY}.txt").write_text(f"{INDEXNOW_KEY}\n", encoding="utf-8")

    # Sync deterministic llms.txt & llms-full.txt from canonical papers-nuclide-research dist when present,
    # or generate self-contained mirror directly from this repository.
    papers_dist = Path("/home/cowboy/research/papers-nuclide-research/dist")
    for fname in ("llms.txt", "llms-full.txt"):
        src = papers_dist / fname
        if src.is_file():
            txt = src.read_text(encoding="utf-8").replace("NuClide", "Nuclide")
            (REPO_ROOT / fname).write_text(txt, encoding="utf-8")
        else:
            fallback = (
                f"# Nuclide Research ({CANON_WWW})\n\n"
                f"Last Updated: {today}\n"
                f"Academic Archive: {PAPERS_ORIGIN}/\n"
                f"Constitutional Invariants: {CONSTITUTIONAL}\n"
            )
            (REPO_ROOT / fname).write_text(fallback, encoding="utf-8")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.parse_args()
    today = datetime.date.today().isoformat()

    for slug, path, active_nav, title, desc in PAGES:
        out = REPO_ROOT / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_repo_page(slug, path, active_nav, title, desc, today), encoding="utf-8")
        print(f"repo  {path}")
    write_sitemap(today)
    print("repo  sitemap.xml")
    write_robots_and_ai_discovery(today)
    print("repo  robots.txt + llms.txt + llms-full.txt + IndexNow key")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
