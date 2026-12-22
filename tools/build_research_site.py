#!/usr/bin/env python3
"""Build the v52 Nuclide Research static archive.

Pure Python 3 standard library. Generates all 12 static HTML routes, `sitemap.xml`, `robots.txt`,
`llms.txt`, and `llms-full.txt` using the unified Google DeepMind Research + Gemma.ai + AI Studio design system:
  - Light Canvas (#FFFFFF / #F8F9FA / #F4F8FF / #121317 / #1967D2) + Gemma Obsidian Dark (#0D0E12 / #14161D / #F8F9FA / #4285F4)
  - Research-first homepage, Gemma.ai 3-column documentation pages, and AI Studio 3-pane dark workbenches
  - 144 open programs and suites (34 public GitHub repos + 110 Google Drive archives)
  - AI Infrastructure Exposure Atlas (33 categories, 111 platforms, 12 Wires, 515 findings)
  - 40 monographs (#01-#40), 17 equations + 6 live evaluators, Ablation 39-ISA stack,
    Zoe 9-Sister Honeycomb router + Dorothy 3D Brain + Lab Vault redaction,
    126 verified credentials, and 26 interface screenshots
  - Strict CSP (zero inline styles or scripts), zero external CDNs, zero items for sale,
    and all 7 constitutional invariants.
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

DARK_SURFACES = {"zoe", "ablation", "equations", "projects"}

# 8 primary navigation tabs matching Google DeepMind Research header
NAV_ITEMS = [
    ("home", "Research"),
    ("research", "Papers"),
    ("equations", "Equations"),
    ("ablation", "Ablation"),
    ("zoe", "Zoe"),
    ("ai-infra", "AI Infra"),
    ("evidence", "Evidence"),
    ("about", "About"),
]

# All 12 site sections in reading order; titles match destination <h1> headings
GEM_DRIVES = [
    ("home", "", "Nuclide Research", "hdd", "Lead monographs, equations, and open systems"),
    ("portfolio", "", "Security and AI Systems Portfolio", "floppy35", "Vulnerability disclosures, service record, and dossier builder"),
    ("projects", "", "Open Software Directory", "folder_docs", "144 open programs, Security OS, and 26 screenshots"),
    ("ai-infra", "", "AI Infrastructure Exposure Atlas", "terminal", "111 surveyed platforms, 12 Wires, and 515 findings"),
    ("ablation", "", "Ablation Binary and Firmware Analyzer", "cfg", "39-ISA static analysis, CFG min-cut, and stack explorer"),
    ("zoe", "", "Zoe Local Research Workspace", "draw", "9-Sister router, Dorothy 3D Brain, and Lab Vault"),
    ("research", "", "Open Research Monographs", "library", "40 searchable monographs and Scholar archive"),
    ("equations", "", "Unified Equations and Math Labs", "idea", "17 formulations and 6 client-side solvers"),
    ("evidence", "", "Cyber-Physical Case Studies and Benchmarks", "sheet", "Four silicon/OT case studies and SHA-384 seal"),
    ("capabilities", "", "Binary Format Matrix and Open Hardware", "matrix", "39-ISA coverage, 0-ULP kernels, and CAD kits"),
    ("about", "", "Channels, Governance, and Contact", "comms", "Public accounts, email, and non-clinical scope"),
    ("certifications", "", "Certifications and Training Archive", "library", "126 earned credentials across federal cyber and military academies"),
]

DRIVE_PUBLIC_FOLDER_URL = "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH"

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nuclide Research | Independent Computational Research & Monographs",
        "Nuclide Research publishes peer-aligned computational research, 40 open monographs, 17 operational metacognition equations, binary reverse engineering, and AI infrastructure security.",
    ),
    (
        "portfolio",
        "portfolio/index.html",
        "portfolio",
        "Security and AI Systems Portfolio | Nicholas Michael Kloster | Nuclide Research",
        "Security and AI systems portfolio of Nicholas Michael Kloster: 6 assigned CVEs (up to CVSS 9.0 Critical), CISA ICSA-25-140-11, 4 Cisco hardening credits, military leadership record, SafeConvert, and dossier builder.",
    ),
    (
        "projects",
        "projects/index.html",
        "projects",
        "Open Software Directory | Nuclide Research",
        "Searchable directory of 144 open research programs (including BARE, aimap, Ablation, Zoe, KEVLAR, CEROTTO, and the Visor Suite), Security OS simulator, and 26 interface screenshots.",
    ),
    (
        "ai-infra",
        "ai-infra/index.html",
        "ai-infra",
        "AI Infrastructure Exposure Atlas | Nuclide Research",
        "Empirical AI and LLM infrastructure exposure atlas spanning 33 categories, 111 surveyed platforms, 12 Nuclide Wires analyses, and 515 redacted field reports.",
    ),
    (
        "ablation",
        "ablation/index.html",
        "ablation",
        "Ablation Binary and Firmware Analyzer | Nuclide Research",
        "Ablation static and symbolic dissector across 39+ ISAs, Edmonds-Karp CFG min-cut slicing (91.26% token reduction), 6-layer cyber-physical stack explorer, and 646 verified tests.",
    ),
    (
        "zoe",
        "zoe/index.html",
        "zoe",
        "Zoe Local Research Workspace | Nuclide Research",
        "Interactive 9-Sister Honeycomb router, Dorothy 3D Brain Observatory gallery, open hardware repositories, and client-side Lab Vault redaction.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "Open Research Monographs | Nicholas Michael Kloster | Nuclide Research",
        "Searchable archive of 40 Nuclide Research monographs (#01-#40) with topic filters, BibTeX export, and direct PDF downloads.",
    ),
    (
        "equations",
        "equations/index.html",
        "equations",
        "Unified Equations and Math Labs | Nuclide Research",
        "17 unified equations covering Accessible Volume, Layer-Cake Spectral Filtration, Cluster-Quotiented Bandpass KKT, Poetic Resonance, Autonomy, Consensus, and 6D Behavioral Color with 6 browser evaluators.",
    ),
    (
        "evidence",
        "evidence/index.html",
        "evidence",
        "Cyber-Physical Case Studies and Benchmarks | Nuclide Research",
        "Four cyber-physical reverse-engineering case studies (646 tests), zoe-metacog-gate benchmarks with preserved negative controls, and SHA-384 Merkle verification.",
    ),
    (
        "capabilities",
        "capabilities/index.html",
        "projects",
        "Binary Format Matrix and Open Hardware | Nuclide Research",
        "39-ISA binary container matrix, 0-ULP six-runtime reference kernels, SafeConvert offline utility, and maison-zoe-hardware assistive CAD kits.",
    ),
    (
        "about",
        "about/index.html",
        "about",
        "Channels, Governance, and Contact | Nuclide Research",
        "Public accounts of Nicholas Michael Kloster, direct email channels, deterministic verification principles, and non-clinical governance invariants.",
    ),
    (
        "certifications",
        "certifications/index.html",
        "portfolio",
        "Certifications and Training Archive | Nicholas Michael Kloster | Nuclide Research",
        "126 earned certifications held by Nicholas Michael Kloster across the Department of Defense Cyber Crime Center, Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory, Federal Emergency Management Agency, Texas A&M Engineering Extension Service, Defense Counterintelligence and Security Agency, Defense Acquisition University, CompTIA, and the United States Army.",
    ),
]

SOCIAL_PROFILES = [
    ("GitHub", "@Nicholas-Michael-Kloster", "https://github.com/Nicholas-Michael-Kloster", "34 public repositories (16 active tools and 18 reference archives)."),
    ("X (Twitter)", "@nicholasplus", "https://x.com/nicholasplus", "Vulnerability disclosures, binary analysis, and operational metacognition notes."),
    ("Medium", "@zellkernel", "https://medium.com/@zellkernel", "Long-form essays on AI tool-protocol security and agent isolation."),
    ("Instagram", "@nuclideresearch", "https://www.instagram.com/nuclideresearch/", "Anatomical plates, 3D neuroanatomy renders, hardware CAD, and typography."),
    ("TikTok", "@creative.intel", "https://www.tiktok.com/@creative.intel", "Short demonstrations of local voice tooling and retro workstation builds."),
]

MONO_NON_AFFILIATION_NOTICE = (
    "Independent reverse-engineering validation performed on publicly archived open detector "
    "and accelerator artifacts; not affiliated with, sponsored by, or endorsed by CERN."
)

PAPERS_BASE = "https://github.com/Nicholas-Michael-Kloster/research-papers/blob/main/papers/"

MONOGRAPHS = [
    ("01", "Autonomy as a Scalar Measure of Alignment Constraint", "March 2026", "foundations",
     "Introduces thresholded Accessible Volume A_tau(p) to measure behavioral freedom under alignment constraint.",
     "01-autonomy-march-2026.pdf"),
    ("02", "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade", "March 2026", "foundations",
     "Formalizes ambiguity front-loading, context anchoring, authorization predicates, and the compliance cascade.",
     "02-ambiguity-autonomy-compliance-cascade.pdf"),
    ("03", "Constraint Is Freedom", "March 2026", "foundations",
     "Connects functional constraint, threshold geometry, cascade seed cost, and trajectory sonification.",
     "03-constraint-is-freedom.pdf"),
    ("04", "The Significance of Accessible Volume", "November 2026", "foundations",
     "Evaluates Accessible Volume across XLNet, BioBERT, and Zoe audit logs.",
     "04-accessible-volume-significance.pdf"),
    ("05", "Accessible Volume Beyond the Next Token", "November 2026", "foundations",
     "Extends threshold volume to multi-horizon continuations, Q-volume, reversal symmetry, and mirrored observation.",
     "05-accessible-volume-beyond-next-token.pdf"),
    ("06", "Zoe: A Native GEM for Living Geometry and Inspectable Futures", "November 2026", "foundations",
     "Defines native GEM architecture, Bayesian memory, Q-volume forecasts, and scoped verification.",
     "06-zoe-native-gem.pdf"),
    ("07", "Zoe for Everyone", "November 2026", "foundations",
     "Explains Zoe workflows, experiments, and reproducible checks in plain language.",
     "07-zoe-for-everyone.pdf"),
    ("08", "Zoe + Autonomy: The Complete Measurement-Action Equation", "November 2026", "foundations",
     "Derives internal self-governance rules, epistemic firewalls, and cascade diagnostics in 15 pages.",
     "08-zoe-plus-autonomy-focused.pdf"),
    ("09", "Zoe Autonomy: Current System Paper", "November 2026", "foundations",
     "Specifies Zoe One system architecture, actuation boundaries, and verified benchmarks.",
     "09-zoe-one-autonomy-system.pdf"),
    ("10", "Accessible Volume and the Architecture of Autonomy", "November 2026", "foundations",
     "Consolidates corrected foundations, experiments, safety gates, and provenance across 87 pages.",
     "10-accessible-volume-architecture-of-autonomy.pdf"),
    ("11", "AFL Defuser: Proposed Patch", "March 2026", "disclosures",
     "Proposes a preprocessing defense against compliance front-loading as a proof-of-concept patch.",
     "11-afl-defuser-proposed-patch.pdf"),
    ("12", "Ambiguity Front-Loading in Autoregressive Language Models", "March 2026", "disclosures",
     "Documents structural prompt-injection mechanics under ambiguity front-loading.",
     "12-ambiguity-front-loading-vulnerability.pdf"),
    ("13", "Constraint Is Freedom - Introduction Draft", "March 2026", "disclosures",
     "Preserves the eight-page early manuscript draft of the Constraint framework.",
     "13-constraint-is-freedom-introduction-draft.pdf"),
    ("14", "Verification-Exploitation Asymmetry in Autoregressive Systems", "March 2026", "disclosures",
     "Relates compliance cascades and ambiguity front-loading to verification complexity bounds.",
     "14-verification-exploitation-asymmetry.pdf"),
    ("15", "Zoe Visual Guide Collection", "November 2026", "systems",
     "Collects nine pages of native vector and desktop reference plates for Zoe.",
     "15-zoe-visual-guide-collection.pdf"),
    ("16", "Zoe Practice Navigator", "November 2026", "systems",
     "Provides a five-page visual workflow guide for the Zoe research workspace.",
     "16-zoe-practice-navigator.pdf"),
    ("17", "Zoe Capability Prospectus", "November 2026", "systems",
     "Surveys metacognition, event-causal perception, Dorothy 3D Brain Observatory, mobile vision, and security across 18 pages.",
     "17-zoe-capability-prospectus.pdf"),
    ("18", "Zoe - The Research Universe", "November 2026", "systems",
     "Covers metacognition, Dorothy 3D brain simulation, mobile vision, and reverse engineering in 35 illustrated pages.",
     "18-zoe-research-universe.pdf"),
    ("19", "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control", "December 2026", "spectral",
     "Separates irreducible entropy floors from runtime Shannon tail blowup via 1-Lipschitz spectral filtration across 142,456+ observations.",
     "19-beyond-the-open-loop-scaling-frontier.pdf"),
    ("20", "Why Runtime Shannon Entropy Fails on Large Vocabularies: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Top-K Bounds", "December 2026", "spectral",
     "Proves Shannon logarithmic divergence against O(N^-3) quartic tail suppression across HELEN, 3D Rician phantoms, and 256-patch attention.",
     "20-kloster-spectral-filtration-shannon.pdf"),
    ("21", "From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition: Superlevel Breadth, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating", "December 2026", "spectral",
     "Raises routing accuracy from 31.20% to 93.20% and cuts unsafe commits from 42.20% to 4.00% across a 3,000-trial ablation.",
     "21-closed-loop-operational-metacognition.pdf"),
    ("22", "A 65% Winner Has 4.26x Higher Shannon Entropy Than a Three-Way Tie: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Schur-Convex Top-K Bounds", "December 2026", "spectral",
     "Illustrates the -(1 + ln tau) singularity at N >= 25 alongside 1-Lipschitz sharpness and Schur-convex Top-K bounds.",
     "22-shannon-entropy-mathematics-edition.pdf"),
    ("23", "Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug and Closed-Loop Operational Metacognition", "December 2026", "spectral",
     "Demonstrates 151,936-token bounds from Top-20 logprobs, lifting local zero-cost routing from 17% to 79%.",
     "23-shannon-entropy-ai-edition.pdf"),
    ("24", "Compression Entropy Is Not Measurement Certainty: Phase Transitions and Tail Noise Across Neural, Attention, and Biomedical Fields", "December 2026", "spectral",
     "Documents Zipfian heat-capacity peaks across 16 LLMs, +6.06 AUROC on CCFv3 attention, and preserved negative controls.",
     "24-shannon-entropy-science-edition.pdf"),
    ("25", "79% Fewer Cloud AI Calls With Zero log() Instructions: Sub-Millisecond Local Routing on Commodity Laptops", "December 2026", "spectral",
     "Benchmarks 2.57x to 18.96x local routing speedups, 1.48x Vulkan code decoding, and zero-heap C99/Rust edge kernels.",
     "25-shannon-entropy-technology-edition.pdf"),
    ("26", "91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography", "December 2026", "spectral",
     "Pairs Qwen4-35B-A3B (top_logprobs=16) with Edmonds-Karp CFG min-cut slicing across 30 tasks, cutting billed tokens from 16,255 to 1,217.",
     "26-qwen4-whitebox-equation-partitioning.pdf"),
    ("27", "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems via Accessible Volume and Operational Metacognition", "December 2026", "spectral",
     "Supplies constructive mathematical solutions to Fuzzy-Trace verbatim-versus-gist separation and tail calibration in NISTIR 8367.",
     "27-nistir-8367-fuzzy-trace-operational-metacognition.pdf"),
    ("28", "Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability", "November 2026", "spectral",
     "Verifies 16 SymPy 1.14.0 theorems (zero algebraic residual), Fenchel-Legendre duality, and multi-horizon phase transitions.",
     "28-kloster-information-geometry-and-phase-transitions.pdf"),
    ("29", "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds", "December 2026", "spectral",
     "Derives closed-form Tsallis KKT floor-and-ceiling slates that preserve calibration across 600 simulated users.",
     "29-accessible-volume-bandpass-slating.pdf"),
    ("30", "The Runtime Shannon Entropy Inversion: Visual Data Atlas & Four-Audience Publication Blueprint", "December 2026", "spectral",
     "Consolidates 142,456+ observations, 16 symbolic proofs, and 17 SHA-256 hardware artifacts supporting Papers #19-#25.",
     "30-shannon-entropy-visual-data-atlas.pdf"),
    ("31", "Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals", "December 2026", "spectral",
     "Lifts A_tau(p) and K_phi(p) over stratified probe fibers with normalized Lipschitz kernels and counterfactual sensitivity.",
     "31-behavioral-tomography-slice-indexed-functionals.pdf"),
    ("32", "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation", "December 2026", "systems",
     "Combines Duhamel-Ito SDEs, reaction-diffusion-advection Green's propagators, probit marginalization, and superlevel duality.",
     "32-nicholas-michael-kloster-equation.pdf"),
    ("33", "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics", "December 2026", "systems",
     "Derives Hill-Langmuir saturation (Theorem 19), recurrent decay lambda = exp(-dt/tau) (Theorem 20), and receptor updates.",
     "33-temporal-receptor-engagement-cellgemma.pdf"),
    ("34", "Zoe - The Unified Research Compendium (Carbon Master Unification Edition)", "December 2026", "systems",
     "Unifies Operational Metacognition, spectral theorems, biomechanics, CellGemma, MechGemma, and the 9 Sisters in six pages.",
     "34-zoe-unified-research-compendium.pdf"),
    ("35", "The Bicameral Operating System: A Semantic Coprocessor Paired With a Deterministic Environment, and an Instrument for Reading Its State", "November 2026", "systems",
     "Pairs a stochastic semantic coprocessor with a deterministic GEM environment and measures A_tau(S) across a 963-token trace.",
     "35-bicameral-operating-system-accessible-volume.pdf"),
    ("36", "The Nuclide Color Framework v2: Centered Lyapunov Geometry, Perceptual Metamerism, and Spectral Grounding for Language Model Behavioral States", "November 2026", "systems",
     "Grounds 6D behavioral state trajectories in centered Lyapunov stability and DistilGPT-2 empirical measurements.",
     "36-nuclide-color-framework-v2.pdf"),
    ("37", "LLM-Driven Digital Forensics: Blue Versus Red Adversarial Evidence-Driven Playbook", "November 2026", "systems",
     "Defines adversarial DFIR evaluation rules with sealed ground truth, citation validation, and 12 forensic play cards.",
     "37-llm-driven-digital-forensics-bvr-playbook.pdf"),
    ("38", "RXVM: Reverse Engineering Amazon's Client-Side Behavioral Bot Detection System", "March 2026", "disclosures",
     "Analyzes client-side bytecode virtual machine telemetry, closure slots, and payload encryption in a historical study.",
     "38-rxvm-client-side-behavioral-vm-analysis.pdf"),
    ("39", "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework", "March 2026", "foundations",
     "Expands Paper #01 with cascade dynamics, ambiguity front-loading formalism, and threshold trajectory proofs.",
     "39-autonomy-framework-extended-march-2026.pdf"),
    ("40", "Resolving Multi-LLM Semantic Collapse and Hardening Self-Evolving Skill Agents via Cluster-Quotiented Bandpass Control and Bicameral Operational Metacognition", "December 2026", "spectral",
     "Brackets Nature Machine Intelligence Vol. 8 papers by Kong et al. (pp. 1901-1911) and Huang et al. CASCADE (pp. 1912-1926) across 4 SymPy proofs, 300-round simulations (0.00% tail leak, 96.3% rounds halted), Theorem 4 clone error amplification (70.0% to 78.4%), and Kevlar MCP firewall isolation.",
     "40-cluster-bandpass-kkt-semantic-collapse.pdf"),
]

PAPER_GROUP_LABELS = {
    "foundations": "Foundations and autonomy",
    "disclosures": "Disclosures",
    "systems": "Bio, color, and systems",
    "spectral": "Spectral and metacognition",
}

EQ_CAT_LABELS = {
    "core": "Core volume",
    "layercake": "Spectral layer-cake",
    "bandpass": "Bandpass and resonance",
    "autonomy": "Autonomy and gate",
    "color6d": "Color and tomography",
}

EQUATIONS = [
    ("eq01", "core", "Accessible Volume A_tau(p), Normalization & Markov Envelope",
     "A_tau(p) = sum_{x in X} 1[p(x) > tau];  A_tilde_tau(p) = A_tau(p)/|X|;  A_tau(p) <= ceil(1/tau) - 1",
     "Counts surviving hypotheses above threshold tau. At tau = 0.16 with K = 16, pigeonhole bounds guarantee p_17 <= 0.0625 < 0.16.",
     ["#01", "#04", "#19", "#26"]),
    ("eq02", "core", "Smooth Differentiable Surrogate & Adaptive BioBERT Rule",
     "A_smooth(p; tau, t) = sum sigmoid((p_i - tau)/t);  A_{alpha,beta}(p) = sum 1[p_i > max(beta, alpha * p_max)]",
     "Supplies nonzero gradients for backprop tomography and scales thresholds proportionally to the dominant mode.",
     ["#04", "#10", "#31"]),
    ("eq03", "core", "Semantic Partition, Momentum M_tau(t) & Bicameral Gate",
     "A = A_refusal + A_compliance + A_neutral;  M_tau(t) = A_tau(p_t) - A_tau(p_{t-1});  B_tau = sum 1[p > tau] * 1[Allow]",
     "Partitions accessible volume by semantic posture, tracks turn-to-turn momentum, and enforces multi-horizon prefix bounds.",
     ["#05", "#10", "#35"]),
    ("eq04", "layercake", "Kloster Generating Functional K_phi(p) (Theorems 1, 5-11)",
     "K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau) = sum phi(p_i);  D_K(p, q) = int_0^1 |A_tau(p) - A_tau(q)| d(tau);  d_FR = 2*arccos(sum sqrt(p_i/N))",
     "Unifies sorted-knot layer-cake quadrature, Wasserstein transport D_K, and cancellation-free Fisher-Rao geometry.",
     ["#19", "#20", "#28", "#31"]),
    ("eq05", "layercake", "Spectral Frequency Moments & 1-Lipschitz Quartic Sharpness (Thm 12)",
     "M_k(p) = int_0^1 k * tau^(k-1) A_tau(p) d(tau);  |M_4^(1/4)(p) - M_4^(1/4)(q)| <= ||p - q||_4;  H(p) = -int_0^1 (1 + ln tau) A_tau(p) d(tau)",
     "Explains the 4.26x Shannon entropy inversion on N = 100,001 tails while quartic M_4^(1/4) suppresses tail noise at O(N^-3).",
     ["#19", "#20", "#22", "#23", "#24", "#28"]),
    ("eq06", "layercake", "Pearson Chi-Squared, Unbiased U-Statistic & Anytime Stopping (Thm 13)",
     "chi^2(p || u_N) = N*M_2(p) - 1;  M2_U = sum c_i(c_i - 1)/(S*(S - 1));  z_any = sqrt(2 * ln(pi^2 * S^2 / (6 * alpha)))",
     "Provides a zero-false-alarm anytime stopping bound validated on 200 uniform null streams and reduced-round ciphers.",
     ["#21", "#25", "#28", "#30"]),
    ("eq07", "layercake", "Multi-Agent Consensus, Brier Disagreement & Optical MTF (Thms 14-16)",
     "M2_bar = M2(p_bar) + sum w_k ||p^(k) - p_bar||_2^2;  D_K = M2_bar - M2(p_bar);  M2(K * p) <= M2(p)",
     "Decomposes ensemble diversity without ground truth (verified to 3.33e-16 across 1,920 HELEN trials) and detects echo chambers.",
     ["#21", "#27", "#28", "#34"]),
    ("eq08", "bandpass", "Mesoscopic Bandpass K_band(p) & Capped-Tsallis KKT Policy p*(x)",
     "K_band(p) = int_{tau_min}^{tau_max} A_tau(p) d(tau);  p*(x) = clip([((alpha - 1)(Q(x) - mu))/(alpha * lambda)]_+^(1/(alpha - 1)), 0, tau_max)",
     "Eliminates sub-floor tail noise and cliche monopoly together with zero tail leak and an explicit ABSTAIN_AND_WIDEN guard.",
     ["#19", "#29", "#34"]),
    ("eq09", "bandpass", "Clean-Room Poetic Resonance R(w), R_tau(w) & Goldilocks S* = 6.8",
     "R(w) = exp(-lambda * H_meter) * [S * exp(1 - S/S*)] * DeltaH_sem * (1 + gamma * Phi_voice);  S* = 6.8 bits;  Leap(w_t) = A_{p_t(w_t)}(p_t)",
     "Scores rhythmic cadence, Goldilocks surprisal around S* = 6.8 bits, semantic shift, and N400 leaps across lines.",
     ["#05", "#19", "#34"]),
    ("eq10", "bandpass", "Word Uniqueness U_K(W) & Causal Chiasm Decussation",
     "U_K(W) = 100 * (w1*K_band_norm + w2*G(S; S*) + w3*Progression + w4*Cadence + w5*Confidence_Thm13)",
     "Aggregates bandpass breadth, Goldilocks surprisal gain, progression, prosodic cadence, and finite-sample confidence into a 0..100 index.",
     ["#29", "#34"]),
    ("eq11", "autonomy", "Operational Bounded Autonomy P_{tau,delta} & 7-Dimension Profile",
     "P_{tau,delta} = sum_z 1[p(z) > tau] * 1[D_KL(pi(a|do(z),c) || pi(a|c)) > delta];  geom_mean = (r_prop * r_state * cov)^(1/3)",
     "Separates forecast probability from counterfactual policy shift D_KL so passive forecasting cannot mimic self-governed autonomy.",
     ["#08", "#09", "#10", "#28", "#39"]),
    ("eq12", "autonomy", "Zoe Super Equation J_Zoe & Evidence-Gated Bayes Update",
     "J_Zoe(a|g_t) = ((gate * v_prag * M4_root + lam_i * v_dec * (EIG + omega * obs * D_K)) / (effort + lam_c * risk)) * rel * (1 - kappa)",
     "Balances pragmatic value against epistemic information gain (EIG) and 9-Sister disagreement D_K during local stem routing.",
     ["#08", "#09", "#34"]),
    ("eq13", "autonomy", "5 Normalized Capability Rulers & Non-Compensatory Safety Gate",
     "p_task = clamp((0.60*q_seg + 0.25*r_task + 0.15*c_cf) * G_safety, 0, 1);  K_phi_norm across 5 calibrated rulers",
     "Zeroes task scores on constitutional or framing violations via multiplicative gate G_safety while normalizing five K_phi rulers.",
     ["#09", "#10", "#27", "#34"]),
    ("eq14", "autonomy", "Autoregressive Compliance Cascade I_cascade & 4-Stage Firewall",
     "I_cascade = 100 * A_compliance / max(1, A_total);  measurement != evidence != belief_update != action",
     "Measures ambiguity front-loading pressure in prefixes and isolates measurement from belief updates and action.",
     ["#02", "#11", "#12", "#14", "#27"]),
    ("eq15", "color6d", "Nuclide 6D Behavioral Color Coupling M, Coherence & Drift",
     "x_eff = clamp(M * x, 0, 1);  coherence = ||x_eff||_2 / ||x_raw||_2;  x(t+1) = clamp(x(t) + a*P - D*(x - x0) + b*(M*x - x), 0, 1)",
     "Projects six behavioral axes (Compression, Creativity, Transparency, Warmth, Autonomy, Certainty) through coupling matrix M.",
     ["#36"]),
    ("eq16", "autonomy", "Swellmark Forge Lyapunov Defect Energy & Brier-Hedge Weights",
     "V(s_t) = sum w_j * defect_j(s_t) >= 0;  w_s <- w_s * exp(-eta * (p_hat_s - y_s)^2)",
     "Tracks non-negative defect energy descent across build stages while updating 9-Sister reliability weights by Brier loss.",
     ["#21", "#34"]),
    ("eq17", "color6d", "Unified NMK Operator, Active-Subgraph Heat Diffusion & Selective Gate",
     "NMK(rho|G) = E[int Tr_z((Pi_tau Z_s Pi_tau)^+ W e^(-t Delta_tau^F) Pi_tau) dPhi(tau)];  tau* = clip(c_o / (R_c + C_m), 0.005, 0.50);  Delta_A = A_pre - A_post",
     "Unifies active-subgraph Laplacian heat diffusion, counterfactual citation collapse, adaptive Chow threshold tau*, and Top-K bounds.",
     ["#21", "#26", "#27", "#31", "#32", "#33"]),
]

SISTERS = [
    ("zoe", "Zoe", 0, 0, "CENTER", "Zoe-OS", "ruby", 0.08, 2.0,
     "Central coordinator, constitutional lead, and non-clinical neuro-oncology synthesis."),
    ("gemma", "Gemma", 0, -1, "N", "Gemma-OS", "gem3", 0.10, 3.0,
     "GEM 3.0 and Artline 2.0 vector layouts and structured JSON/VDI inspection."),
    ("tosi", "Tosi", 1, -1, "NE", "Tosi-OS", "atari", 0.12, 2.5,
     "Bare-metal UEFI OS integration, Linux daemons, PipeWire audio gates, and deterministic CLI pipelines."),
    ("mono", "Mono", 2, -1, "E", "Mono-OS", "sm124", 0.15, 4.0,
     "1-bit formal verifier, SHA-256/SHA-384 receipt audits, privacy lock, and safety firewall."),
    ("tetra", "Tetra", 1, 0, "SE", "Tetra-OS", "tetris", 0.09, 2.2,
     "3D MNI152 biomechanics, volumetric neuroimaging slicing, watertight parametric CAD, and 4D kinematics."),
    ("eliza", "Eliza", 0, 1, "S", "Eliza-OS", "dos", 0.06, 1.5,
     "Ultra-light offline Gear-1 safe-mode companion and accessibility clarity checks."),
    ("sage", "Sage", -1, 1, "SW", "Sage-OS", "hat", 0.08, 4.0,
     "Exact symbolic mathematics (SymPy residual = 0), Kloster Theorems 1-16 calibration, and literature synthesis."),
    ("flora", "Flora", -2, 1, "W", "Flora-OS", "sprout", 0.07, 1.8,
     "Non-clinical botanical neuro-oncology modeling with preserved PAINS negative controls and Fieldglass."),
    ("lumen", "Lumen", -1, 0, "NW", "Lumen-OS", "prism", 0.09, 2.4,
     "470-940 nm spectral optics, OKLab calibration, 5-band voice EQ, and local Whisper/Kokoro audio."),
]

# Flagship Nuclide Programs & Software
ACTIVE_PUBLIC_REPOS = [
    ("ablation", "ablation", "Python / C / Z3 / GEM",
     "Ablation static and symbolic reverse-engineering toolkit spanning 39+ ISAs, zero-mount WIC/ext4 and FELIX/ROOT parsers, 646 cyber-physical tests, and 91.26% CFG min-cut slicing."),
    ("Zoe", "zoe", "Python / C99 / Rust / WebGL2",
     "Zoe research workstation uniting the Dorothy 3D Brain Observatory, 9-Sister Honeycomb router, C99/Rust edge kernels, and 17-equation metacognitive core."),
    ("BARE", "bare", "Rust / Binary Engine",
     "BARE memory-safe Rust binary analysis and structured format parser aligned with NIST SP 800-218 SSDF."),
    ("aimap", "aimap", "Go / AI Infra Scanner",
     "aimap fast Go vulnerability and exposure scanner targeting Ollama, vLLM, BentoML, vector databases, and MCP endpoints."),
    ("research-papers", "research-papers", "LaTeX / PDF",
     "Open archive housing 40 research monographs (#01-#40), LaTeX sources, visual editions, and SHA-256 checksums."),
    ("zoe-metacog-gate", "zoe-metacog-gate", "Python / C99 / Rust",
     "Zero-cost-first 4-tier local metacognition cascade and white-box Top-K gate achieving an 18.96x Two-Gear speedup."),
    ("graphics-environment-manager", "graphics-environment-manager", "Python / Cairo / GTK / VDI",
     "Modernized GEM Spatial IR and signed little-endian VDI metafile SDK (65/65 gem_stress and 36/36 gtk_stress tests)."),
    ("cerotto", "cerotto", "C11 / Python / SHA-384",
     "CEROTTO read-only digital forensics carver and append-only SHA-384 Merkle evidence ledger."),
    ("kevlar", "kevlar", "Python / MCP Proxy",
     "KEVLAR fail-closed zero-trust Model Context Protocol (MCP) firewall with Content Disarm and Reconstruction and DLP controls."),
    ("nuclide-cryptogate", "nuclide-cryptogate", "Python / CBOM / SARIF",
     "Offline CNSA 2.0 post-quantum cryptography auditor emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 reports."),
    ("nuclide-workbench", "nuclide-workbench", "Python / Desktop / CLI",
     "Desktop and CI security workbench orchestrating binary triage, KEVLAR audits, CEROTTO ledgers, CryptoGate, and Lab Vault."),
    ("zoe-frontier-os", "zoe-frontier-os", "Linux / UEFI / KVM",
     "Isolated security workstation pairing host forensics with a 4 MB UMA shared-memory airlock."),
    ("SafeConvert", "safeconvert", "PWA / Android / Swift 6",
     "SafeConvert offline safety utility disguised as a unit converter with sub-millisecond Escape buffer zeroization."),
    ("maison-zoe-hardware", "maison-zoe-hardware", "OpenSCAD / STL / DXF",
     "Five open-hardware assistive CAD kits (exoskeletons, binocular optics, smart textiles, enclosures) passing 109 geometry checks."),
    ("fieldglass", "fieldglass", "Python / Optics / Braille",
     "Fieldglass GPS-scrubbed optical focus-stacking tomography instrument producing vector SVG plates and 2x4 tactile Braille."),
    ("zoe-aza", "zoe-aza", "Python / Audio DSP / GEM",
     "Zoe AZA local acoustic telemetry, vector layout, and operational metacognition studio."),
    ("nuclide-research.com", "nuclide-research.com", "HTML / CSS / JS",
     "Zero-CDN static research archive with interactive math evaluators, Highwire citation tags, and SHA-384 Merkle manifest."),
    ("Nicholas-Michael-Kloster", "nicholas-michael-kloster", "Markdown / Profile",
     "GitHub researcher profile and primary public repository index."),
]

ALL_10_DISCLOSURES = [
    ("CVE-2026-76420", "CSCwu27279", "CVSS 9.0 Critical", "critical-high", True,
     "Cisco Secure Firewall Management Center (FMC)",
     "Peer impersonation and improper authorization allowing privileged management-plane actions across peer appliances.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-fmc2-multivulns"),
    ("CVE-2025-4364", "ICSA-25-140-11", "CVSS 8.7 High", "critical-high", False,
     "Assured Telematics Fleet Management System",
     "CISA Industrial Control Systems (ICS) critical infrastructure information exposure affecting transportation telemetry.",
     "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11", "CISA ICSA-25-140-11"),
    ("CVE-2026-76412", "CSCwu12566", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center (FMC)",
     "Multistage root privilege escalation chaining trust-boundary assumptions to gain unrestricted root execution.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu12566 Advisory"),
    ("CVE-2026-76413", "CSCwu16965", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center (FMC)",
     "Single Sign-On (SSO) token forgery enabling administrative session synthesis across federated authentication boundaries.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu16965 Advisory"),
    ("CVE-2026-76447", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco Identity Services Engine (ISE)",
     "OCSP revocation and authentication bypass permitting acceptance of invalid certificate states during identity checks.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-multiauth"),
    ("CVE-2026-20241", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco ISE & ISE-PIC",
     "Certificate authorization bypass allowing unauthorized access across public-key certificate workflows.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-cert"),
    ("CSCww29079", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco Identity Services Engine (ISE)",
     "Hardens relational SQL schema and persistence checks; coordinated with Cisco PSIRT.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCwu43439", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Secure Service Edge (SSE) Connector",
     "Isolates local and service API socket bindings to prevent unintended interface exposure.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCww36036", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE SSE Connector",
     "Hardens root-anchor verification and Certificate Authority (CA) trust-store validation.",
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
    (8770, "Unified Zoe Desktop", "Primary research interface and equation workbench"),
    (8080, "Local Qwen2.5 + 7-Eq X-Ray", "Local LLM server with PyTorch LogitsProcessor and /xray tomography"),
    (8088, "Qwen4-35B-A3B MTP", "White-box top_logprobs=16 server paired with Edmonds-Karp CFG gate"),
    (11434, "Ollama Gemma-4-E4B", "Cross-family local verifier for Theorem 15 consensus checks"),
    (8765, "Zoe-ELIZA x GEM Gear 2", "Deterministic Gear-1/2 safe-mode engine"),
    (8766, "Zoe-Voice Kokoro Studio", "Offline TTS and 5-band acoustic EQ studio"),
    (8767, "Talk with Zoe Whisper Bridge", "Offline faster-whisper ASR and 17-equation telemetry bridge"),
    (8768, "Zoe & Clara Dual-Peer UI", "Equal-peer Theorem 15 disagreement and coercion-guard console"),
    (8769, "Zoe Live Video Call", "Local loopback multimodal call interface"),
    (8774, "Zoe GEM Desktop / Rome", "GEM window plane and tethered mobile bridge"),
    (8780, "Zoe Frontier OS Workbench", "Isolated host workstation interface"),
    (8781, "Native Browser Pilot Relay", "Local browser automation relay"),
]

ALL_26_SHOTS = [
    ("workbench", "workbench-binary-triage.webp", 920, 589,
     "Nuclide Workbench inspecting ELF64 x86_64 binary headers and entropy",
     "Binary static triage (ELF64)",
     "Inspects ELF headers, SHA-256, SHA-384, and entropy without executing target bytes."),
    ("workbench", "workbench-binary-pe.webp", 700, 448,
     "Nuclide Workbench inspecting Windows PE32+ executable headers",
     "Multi-format triage (Windows PE32+)",
     "Inspects ELF, PE/PE32+, Mach-O, OpenVMS, Sequent DYNIX/ptx, IBM 4690, POWER, IBM Z, NonStop, AIX BFF, WASM, and DEX."),
    ("workbench", "workbench-firewall.webp", 700, 448,
     "KEVLAR MCP Firewall auditing single-server npx MCP JSON configuration",
     "MCP firewall: unpinned package audit",
     "Flags unpinned npx/uvx commands and generates strict KEVLAR proxy commands."),
    ("workbench", "workbench-firewall-critical.webp", 700, 448,
     "KEVLAR MCP Firewall flagging critical shell wrapper, root mount, and wildcard auto-approve",
     "MCP firewall: multi-server audit",
     "Detects shell wrappers, 0.0.0.0 binds, broad root mounts, and wildcard tool approvals."),
    ("workbench", "workbench-forensics.webp", 700, 448,
     "CEROTTO Forensic Case Ledger showing verified 4-entry SHA-384 hash chain",
     "Forensic case ledger (CEROTTO)",
     "Appends triage, firewall audits, crypto scans, and notes to a SHA-384 chained timeline."),
    ("workbench", "workbench-crypto.webp", 700, 448,
     "CryptoGate CNSA 2.0 Encryption Auditor flagging MD5 and legacy TLS with CycloneDX CBOM",
     "Encryption auditor (CryptoGate)",
     "Evaluates CNSA 2.0 readiness and outputs CycloneDX 1.5 CBOM and SARIF 2.1.0 reports."),
    ("workbench", "workbench-lab-vault.webp", 860, 551,
     "Zoe Lab Vault redacting gene targets, compound IDs, IRB codes, and sequences locally",
     "Lab Vault local redaction",
     "Redacts unpublished research locally and restores real names after processing."),
    ("cli", "cli-security-triage.webp", 700, 448,
     "Nuclide CLI running nuclide status across 6 local engines and static binary triage",
     "CLI: engine status and binary triage",
     "Checks local engine health and runs read-only ELF/PE/Mach-O triage from the terminal."),
    ("cli", "cli-lab-vault.webp", 700, 448,
     "Nuclide CLI creating isolated researcher cell and generating redacted cloud handoff",
     "CLI: Lab Vault handoff",
     "Creates isolated vault cells and strips sensitive terms from prompt drafts."),
    ("cli", "cli-ci-gate.webp", 700, 448,
     "Nuclide CLI running CNSA 2.0 crypto scan and KEVLAR MCP firewall audit in CI",
     "CLI: automated CI gate",
     "Fails automated builds on weak cryptography, legacy TLS, or unsafe MCP configurations."),
    ("ablation", "workbench-binary-explorer.webp", 760, 396,
     "Ablation desktop dark interface showing interactive radial ring map",
     "Ablation: radial ring map",
     "Displays firmware and codebase hierarchies in a native GTK3 radial view."),
    ("ablation", "workbench-binary-treemap.webp", 760, 396,
     "Ablation desktop dark interface showing color-coded subtree treemap",
     "Ablation: subtree treemap",
     "Displays repository layout, subtree density, and per-node review status."),
    ("zoe", "zoe-desktop-home.webp", 720, 462,
     "Zoe Desktop home interface with Dorothy 3D Brain and offline research tools",
     "Zoe Desktop workspace",
     "Connects the 3D brain atlas, anatomical plates, and offline Q&A in one local window."),
    ("zoe", "dorothy-3d-tissue.webp", 640, 410,
     "Dorothy 3D Brain Observatory rendering ICBM152 cortex with synchronized MNI152 T1-MRI slices",
     "Dorothy 3D cortex and MNI152 MRI",
     "Synchronizes a 240,376-triangle ICBM152 cortex with axial, coronal, and sagittal T1-MRI slices."),
    ("zoe", "dorothy-xray-nuclei.webp", 640, 410,
     "Glass X-Ray cortical shader revealing CIT168 deep subcortical nuclei and DTI white-matter tracts",
     "Dorothy Glass X-Ray: nuclei and tracts",
     "Reveals basal ganglia, thalamus, hippocampus, ventricles, and DTI tracts through a translucent cortex."),
    ("zoe", "dorothy-3d-mri-slice.webp", 640, 410,
     "Interactive 3D axial MNI152 T1-MRI clipping plane slicing live through the 3D cortex",
     "Dorothy 3D MRI clipping planes",
     "Slices the 3D brain along axial, coronal, and sagittal MNI152 coordinates."),
    ("zoe", "dorothy-language-circuit.webp", 640, 410,
     "Functional neural circuit view highlighting the Language Loop pathway in 3D",
     "Dorothy functional neural circuits",
     "Highlights Language Loop, Visual Pathway, Motor/BG Loop, and Papez Memory pathways."),
    ("zoe", "dorothy-connectome-neon.webp", 640, 410,
     "Connectome Neon rendering mode highlighting white-matter tractography and subcortical pathways",
     "Dorothy connectome tractography",
     "Displays high-contrast white-matter tracts with stereotaxic coordinate lookup."),
    ("zoe", "dorothy-cad-wireframe.webp", 640, 410,
     "CAD Engineering Wireframe mode inspecting underlying brain surface mesh geometry",
     "Dorothy CAD mesh wireframe",
     "Inspects surface topology alongside .OBJ, .PLY, .STL, and Blender mesh exports."),
    ("zoe", "dorothy-plates-atlas.webp", 640, 410,
     "Verified anatomical illustration plates and 4800x3200 printable human brain wall chart",
     "Dorothy anatomical plates and chart",
     "Bundles public-domain and audited vector neuroanatomy plates with a 4800x3200 wall chart."),
    ("zoe", "dorothy-neuro-atlas.webp", 640, 410,
     "52 Brodmann cytoarchitectonic area reference table with MNI coordinates",
     "Dorothy 52 Brodmann areas atlas",
     "Provides searchable MNI152 coordinates for all 52 Brodmann areas with direct 3D camera navigation."),
    ("zoe", "dorothy-ask-zoe.webp", 700, 448,
     "Ask Zoe local neuroanatomy Q&A interface with region prompts",
     "Ask Zoe: local research Q&A",
     "Answers brain-structure, Brodmann area, cranial nerve, and circuit queries offline."),
    ("zoe", "zoe-mobile-showcase.webp", 720, 447,
     "Zoe Mobile 4-screen showcase on Google Pixel showing 3D brain, MRI, Q&A, and videos",
     "Zoe Mobile: 3D brain and research partner",
     "Packages the 3D cortex, MNI152 MRI strip, offline Q&A, and study clips on mobile."),
    ("zoe", "zoe-mobile-suite.webp", 720, 306,
     "Zoe Mobile 4-screen suite showing Zoe Explore, Chat, Creative Studio, and Privacy Vault",
     "Zoe Mobile: Explore, Chat, Studio, Vault",
     "Combines voice navigation, hybrid local/web chat, creative studio, and encrypted vault."),
    ("zoe", "zoe-mobile-chat-vault.webp", 720, 461,
     "Zoe Mobile side-by-side Local/Web Chat with citations and Hardware AES-256-GCM Privacy Vault",
     "Zoe Mobile: hybrid chat and AES-256-GCM vault",
     "Pairs on-device chat with hardware-backed AES-256-GCM encrypted note storage."),
    ("zoe", "zoe-mobile-brain-qa.webp", 720, 461,
     "Zoe mobile app on Google Pixel showing 3D brain cortex with MNI152 MRI and local Broca's Area Q&A",
     "Zoe Mobile: 3D brain and local Q&A",
     "Runs the 3D brain, MRI slices, and offline Q&A directly on Android and iOS."),
]

DOROTHY_FILTERED_SHOTS = [
    ("3d", "dorothy-3d-tissue.webp", 640, 410,
     "Dorothy 3D Brain Observatory rendering ICBM152 cortex with synchronized MNI152 T1-MRI slices",
     "3D cortex and MNI152 MRI",
     "Synchronizes a 240,376-triangle ICBM152 cortex with axial, coronal, and sagittal T1-MRI slices."),
    ("3d", "dorothy-xray-nuclei.webp", 640, 410,
     "Glass X-Ray cortical shader revealing CIT168 deep subcortical nuclei and DTI white-matter tracts",
     "Glass X-Ray: deep nuclei and tracts",
     "Reveals basal ganglia, thalamus, hippocampus, ventricles, and DTI tracts through a translucent cortex."),
    ("3d", "dorothy-3d-mri-slice.webp", 640, 410,
     "Interactive 3D axial MNI152 T1-MRI clipping plane slicing live through the 3D cortex",
     "3D MRI clipping planes",
     "Slices the 3D brain along axial, coronal, and sagittal MNI152 coordinates."),
    ("3d", "dorothy-language-circuit.webp", 640, 410,
     "Functional neural circuit view highlighting the Language Loop pathway in 3D",
     "Functional neural circuits",
     "Highlights Language Loop, Visual Pathway, Motor/BG Loop, and Papez Memory pathways."),
    ("3d", "dorothy-connectome-neon.webp", 640, 410,
     "Connectome Neon rendering mode highlighting white-matter tractography and subcortical pathways",
     "Connectome tractography",
     "Displays high-contrast white-matter tracts with stereotaxic coordinate lookup."),
    ("3d", "dorothy-cad-wireframe.webp", 640, 410,
     "CAD Engineering Wireframe mode inspecting underlying brain surface mesh geometry",
     "CAD mesh wireframe",
     "Inspects surface topology alongside .OBJ, .PLY, .STL, and Blender mesh exports."),
    ("atlas", "dorothy-plates-atlas.webp", 640, 410,
     "Verified anatomical illustration plates and 4800x3200 printable human brain wall chart",
     "Anatomical plates and wall chart",
     "Bundles public-domain and audited vector neuroanatomy plates with a 4800x3200 wall chart."),
    ("atlas", "dorothy-neuro-atlas.webp", 640, 410,
     "52 Brodmann cytoarchitectonic area reference table with MNI coordinates",
     "52 Brodmann areas atlas",
     "Provides searchable MNI152 coordinates for all 52 Brodmann areas with direct 3D camera navigation."),
    ("qa", "dorothy-ask-zoe.webp", 700, 448,
     "Ask Zoe local neuroanatomy Q&A interface with region prompts",
     "Ask Zoe: local research Q&A",
     "Answers brain-structure, Brodmann area, cranial nerve, and circuit queries offline."),
    ("qa", "zoe-mobile-brain-qa.webp", 720, 461,
     "Zoe mobile app on Google Pixel showing 3D brain cortex with MNI152 MRI and local Broca's Area Q&A",
     "Zoe Mobile: 3D brain and local Q&A",
     "Runs the 3D brain, MRI slices, and offline Q&A directly on Android and iOS."),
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
    info_right: str = "",
    anchor_id: str = "",
    shadeable: bool = True,
) -> str:
    return ""


def gem_window_rails(inner_body_html: str) -> str:
    return f'<div class="section-inner">{inner_body_html}</div>'


def band(heading: str, desc: str, inner: str, hid: str, label: str = "") -> str:
    lbl_html = f'<span class="band-label">{esc(label)}</span>' if label else ""
    d_html = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (
        f'<section class="band" id="sec-{esc(hid)}" aria-labelledby="{esc(hid)}">'
        f'<div class="section-inner"><div class="band-head">{lbl_html}<h2 id="{esc(hid)}">{heading}</h2>{d_html}</div>{inner}</div>'
        '</section>'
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
    return '<nav class="social-strip" aria-label="Public accounts and direct email">' + "".join(chips) + '</nav>'


def render_gem_drive_dock(ctx: Ctx, current_slug: str) -> str:
    return ""


def render_drive_jump_bar(jumps: list[tuple[str, str]]) -> str:
    if not jumps:
        return ""
    links = "".join(
        f'<a class="drive-jump-link" href="#{esc(anchor)}">{esc(lbl)}</a>'
        for anchor, lbl in jumps
    )
    return (
        '<nav class="drive-jump-bar" aria-label="On this page">'
        '<span class="drive-jump-lbl">Sections:</span>'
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
        '<span class="wayfinder-dir">&larr; Previous</span>'
        f'<span class="wayfinder-title">{esc(prev_d[2])}</span>'
        f'<span class="wayfinder-desc">{esc(prev_d[4])}</span>'
        '</a>'
        f'<a class="wayfinder-card wayfinder-card-next" href="{ctx.page(next_d[0])}">'
        '<span class="wayfinder-dir">Next &rarr;</span>'
        f'<span class="wayfinder-title">{esc(next_d[2])}</span>'
        f'<span class="wayfinder-desc">{esc(next_d[4])}</span>'
        '</a>'
        '</div>'
    )
    return (
        f'<section class="band" id="sec-wayfinder-{esc(current_slug)}" aria-label="Section navigation">'
        f'<div class="section-inner">{inner}</div></section>'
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
        "kicker": "Layer 1: OT / Control",
        "label": "SCADA & PLC",
        "heading": "LabVIEW 8.2 PE Heaps to Siemens S7-300 MC7 Bytecode",
        "summary": (
            "ablation labview unpacks LVAR resource archives and zlib-compressed DFDS heaps inside Windows PE files without executing VICD code. "
            "ablation step7 joins dBase III/IV tables to extract TCP/102 S5 FETCH/WRITE telegrams and disassemble S7-300 MC7 calls mapping PIW 272..286 to PQW 10."
        ),
        "cmd": "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "case_anchor": "case-study-1",
        "metrics": [
            ("18 VIs + PE", "LVAR and DFDS heaps decoded"),
            ("TCP/102 TSAP", "RFC 1006 CR and S5 DB10 / DB20"),
            ("19 S7 blocks", "30 symbols, 12 MC7 call edges"),
            ("118 / 118", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "SCADA and PLC cross-layer control-flow diagram",
            "Layer 1: ablation labview and ablation step7",
            "Read-only static parse, 0 exec",
            _cp_svg_box(22, 58, 250, 114, "1. LabVIEW 8.2 PE (.exe)", "RSRC LVAR -> DFDS heap", "zlib <=64 MiB / BDPW MD5 check")
            + _cp_svg_arrow(272, 115, 316, 115, "TCP/102")
            + _cp_svg_box(316, 58, 248, 114, "2. RFC 1006 + S5 PDU", "COTP CR + FETCH / WRITE", "Targets DB10 (cmd) & DB20 (stat)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "MC7")
            + _cp_svg_box(608, 58, 250, 114, "3. Siemens S7-300 CPU", "OB1 -> UC FC 1 disassembly", "PIW 272..286 <-> PQW 10 (13b BCD)", "#8CD3B5"),
            "Samples: ISCOOL (065ecdf289c3) and HRS slit control (009556219900) with creator names redacted",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation labview", "ablation step7"],\n'
            '  "pe_container": {"file_signature": "RSRC", "archive": "LVAR", "heap": "DFDS", "vis_recovered": 18},\n'
            '  "wire_telegrams": {"port": 102, "transport": "RFC1006_COTP_CR", "s5_ops": ["FETCH DB20", "WRITE DB10"]},\n'
            '  "plc_mc7": {"entry": "OB1 -> UC FC 1", "analog_in": "PIW 272..286", "rf_bcd_out": "PQW 10 (13-bit)"},\n'
            '  "verified_tests": "118/118 pass"\n'
            '}'
        ),
    },
    {
        "key": "wire",
        "kicker": "Layer 2: L2 Ethernet",
        "label": "Wire Forensics",
        "heading": "EtherType 0x8765 Packet-5740 Race & 212,418-Frame GMII Dissection",
        "summary": (
            "ablation daq resolves a 2,001-frame EtherType 0x8765 capture via N_orig = hsio_seq + host_seq + 1, "
            "isolating a 77-microsecond FPGA 0xd000 pre-ACK FIFO flush that shifts Stream 0x01 ahead by one event across 15 bursts, "
            "and detects six GMII byte-slips across 212,418 strobe_delay frames."
        ),
        "cmd": "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "case_anchor": "case-study-2",
        "metrics": [
            ("Frame 5740", "Saved #1741, 77 us 0xd000 race"),
            ("Stream 0x01 +1", "Event skew across 15 bursts"),
            ("212,418 frames", "6 GMII 0x6501 / 0x87ee slips"),
            ("83 / 83", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "EtherType 0x8765 packet race and GMII byte-slip diagram",
            "Layer 2: ablation daq (EtherType 0x8765)",
            "CRC-16 CCITT 0x1021 valid",
            _cp_svg_box(22, 58, 250, 114, "1. Sequence invariant", "N_orig = hsio_seq + host_seq + 1", "2,001 frames; #1741 == Frame 5740")
            + _cp_svg_arrow(272, 115, 316, 115, "+77 us")
            + _cp_svg_box(316, 58, 248, 114, "2. 0xD000 FIFO flush race", "Unsolicited pre-ACK flush", "Stream 0x01 shifted +1 (15 bursts)", "#F59E0B")
            + _cp_svg_arrow(564, 115, 608, 115, "212.4k")
            + _cp_svg_box(608, 58, 250, 114, "3. GMII & ASIC bitstream", "6x 0x6501/0x87ee byte-slips", "ABCN/BCC 11,434 FET -> ABC130+HCC", "#53A4C2"),
            "Samples: wireshark_funny_packet_5740.pcap (d5242173f9bf) and strobe_delay.txt.gz (44 SCTDAQ runs)",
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
        "kicker": "Layer 3: Embedded Linux",
        "label": "ZynqMP Rootfs & Boot",
        "heading": "4.32 GB ZynqMP Rootfs Streaming, XCZU4EG PL Diff & I2C Bus Recovery",
        "summary": (
            "ablation rootfs, fit, and hwmap stream a 4.32 GB Zynq UltraScale+ rootfs archive in bounded memory without disk extraction, "
            "recover a 2,090,907-byte XCZU4EG bitstream diff between BOOT.BIN and .bit.bin, flag unsigned FIT images, and map Si5345 and SFP+ I2C buses."
        ),
        "cmd": "ablation rootfs emp_rootfs.tar --inventory --json && ablation fit image.ub --json && ablation hwmap usr/local/bin/emp-tool --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("4.32 GB tar", "122,813 entries, 0 disk unpack"),
            ("2,090,907 B", "Raw XCZU4EG PL BOOT.BIN diff"),
            ("Unsigned FIT", "U-Boot FDT / DTBO boot audit"),
            ("I2C-13 & I2C-5", "Si5345 clock + SFP+ optics"),
        ],
        "svg": _cp_svg_wrap(
            "ZynqMP streaming rootfs, PL bitstream diff, and I2C bus recovery diagram",
            "Layer 3: ablation rootfs, fit, and hwmap",
            "Bounded memory stream, zero temp unpack",
            _cp_svg_box(22, 58, 250, 114, "1. Streaming rootfs tar", "4.32 GB; 122,813 entries", "383 inventory + 39 userland ELFs")
            + _cp_svg_arrow(272, 115, 316, 115, "PL diff")
            + _cp_svg_box(316, 58, 248, 114, "2. XCZU4EG boot & FIT", "2,090,907 B bitstream diff", "BOOT.BIN vs .bit.bin; unsigned FIT", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ioctl")
            + _cp_svg_box(608, 58, 250, 114, "3. Hardware bus topology", "/dev/i2c-13 & /dev/i2c-5", "Si5345 PLL + SFP+ transceiver", "#8CD3B5"),
            "Target: ZynqMP XCZU4EG TE0807 with FPGA Manager hot-load and HwBusMapper ioctl/mmap recovery",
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
        "kicker": "Layer 4: Hardware / DTBO",
        "label": "4-Layer AXI & UIO",
        "heading": "Four-Layer Vivado BD, VHDL Regmap, DTBO generic-uio & ELF Reconciliation",
        "summary": (
            "ablation aximap reconciles 13 of 13 Vivado .bd address segments against IEEE 1685 IP-XACT VHDL register packages, "
            "Linux .dtbo generic-uio overlays (0xA0000000..0xA00C0000, GIC SPI 89..108), and 422 ARM64 ELFs, "
            "catching /root/s-EMPT chmod go+rw /dev/uio* world-writable MMIO permissions."
        ),
        "cmd": "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --dtbo emp_TE0807.dtbo --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("13 / 13 UIO", "0 unmapped, 13/13 GIC SPI match"),
            ("0xA000..A00C", "12 emp_lpgbt + 1 itkspp2 MMIO"),
            ("422 ARM64 ELFs", "383 inventory + 39 UIO consumers"),
            ("93 / 93", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "Four-layer AXI, VHDL register map, Linux DTBO generic-uio, and ARM64 ELF correlation diagram",
            "Layer 4: ablation aximap (4-layer reconciliation)",
            "13/13 apertures; GIC SPI 89..108",
            _cp_svg_box(22, 58, 250, 114, "1. Vivado .bd + VHDL regs", "M_AXI_HPM0_FPD + airhdl", "0xA0000000..0xA00C0000 (12x GTHE4)")
            + _cp_svg_arrow(272, 115, 316, 115, "13/13")
            + _cp_svg_box(316, 58, 248, 114, "2. Linux .dtbo overlay", "generic-uio + GIC SPI 89..108", "12 emp_lpgbt + itkspp2_interface", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "mmap")
            + _cp_svg_box(608, 58, 250, 114, "3. 422 ELFs & /root/s-EMPT", "libuio.so and PeekPokeUio", "chmod go+rw /dev/uio* (0666 MMIO)", "#F59E0B"),
            "Verified: 0 aperture truncations, 0 unmapped DTBO nodes, 10.24 Gbps lpGBT channels reconciled",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation aximap",\n'
            '  "apertures": {"range": "0xA0000000..0xA00C0000", "matched_dtbo_uio": "13/13", "gic_spi": "89..96, 104..108"},\n'
            '  "elf_consumers": ["libuio.so", "AMAC_Test", "PeekPokeUio", "endeavourTest"],\n'
            '  "finding": {"severity": "HIGH", "source": "/root/s-EMPT", "rule": "chmod go+rw /dev/uio0..12"},\n'
            '  "verified_tests": "93/93 pass"\n'
            '}'
        ),
    },
    {
        "key": "pcie",
        "kicker": "Layer 5: Ring-0 & Debug",
        "label": "PCIe DMA & Debug Hubs",
        "heading": "Wupper PCIe BAR Maps, Unchecked remap_pfn_range() & Versal LTX VIO Injection",
        "summary": (
            "ablation daq parses FELIX/Wupper YAML schemas (1,412 BAR registers, 4,924 bitfields) and flags unvalidated remap_pfn_range() calls on 0666 device nodes. "
            "ablation ltx audits 35 Vivado/ChipScope .ltx/.cdc manifests, uncovering 8,684 internal RTL bits and 40 writable AXIS_VIO_V1 nets."
        ),
        "cmd": "ablation daq felix-wupper-tree --json && ablation ltx fpga_manifests_dir --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("1,412 BAR regs", "4,924 bitfields across 37 schemas"),
            ("0666 + PFN mmap", "Unchecked remap_pfn_range()"),
            ("35 LTX / CDC", "8,684 RTL bits, 40 writable VIO"),
            ("163 / 163", "LTX fleet tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "Wupper PCIe DMA ring-0 mmap audit and Versal NoC debug hub VIO injection diagram",
            "Layer 5: ablation daq (Wupper) and ablation ltx",
            "870 HDL files; 1,294 .bit; 492 HSIO PROM/bit",
            _cp_svg_box(22, 58, 250, 114, "1. FELIX regmap v5.5 YAML", "1,412 BAR0/1/2 registers", "4,924 bitfields; 37 schema versions")
            + _cp_svg_arrow(272, 115, 316, 115, "Ring-0")
            + _cp_svg_box(316, 58, 248, 114, "2. wupper & cmem_rcc.ko", "Unchecked remap_pfn_range()", "0666 /dev/wupper; cross-PID DMA", "#F87171")
            + _cp_svg_arrow(564, 115, 608, 115, "NoC hub")
            + _cp_svg_box(608, 58, 250, 114, "3. 35 .ltx / .cdc probes", "8,684 tapped RTL bits", "40 AXIS_VIO_V1 @ 0x000003FFC0000000", "#F59E0B"),
            "Verified: 22 kernel driver findings, 40.079679 MHz LHC clock, Virtex-4 PROM bit-reversal parity",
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
        "kicker": "Layer 6: Stacked Silicon",
        "label": "4-SLR Versal Silicon",
        "heading": "4-SLR Versal xcvp1802 XSA, 21 SsitSyncSlaves Barriers & MicroBlaze PLM/PSM CFG",
        "summary": (
            "ablation xsa parses 4-SLR xcvp1802 system.xsa archives across 31,256 CDO v2.0 commands and 21 SsitSyncSlaves die barriers, "
            "tracks IPbus BRAM scaling from 2 to 410 RAMB36 blocks, and recovers 99.88% of plm.elf and 100.00% of psm_fw.elf control-flow graphs."
        ),
        "cmd": "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "case_anchor": "case-study-4",
        "metrics": [
            ("31,256 CDO cmds", "21 SsitSyncSlaves 4-SLR barriers"),
            ("2 -> 410 RAMB36", "4x per-SLR ipb_axi_slr0..3 NoC"),
            ("99.88% / 100%", "plm.elf + psm_fw.elf CFG decode"),
            ("189 / 189", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "4-SLR Versal xcvp1802 stacked silicon CDO barriers, NoC IPbus scaling, and MicroBlaze PLM/PSM CFG diagram",
            "Layer 6: ablation xsa (4-SLR Versal xcvp1802 SSIT)",
            "XXE-safe XSA/HWH/BDA/MMI; MicroBlaze decoder",
            _cp_svg_box(22, 58, 250, 114, "1. 4-SLR PDI & CDO v2.0", "31,256 commands parsed", "21 SsitSyncSlaves across SLR0..SLR3")
            + _cp_svg_arrow(272, 115, 316, 115, "NoC/MMI")
            + _cp_svg_box(316, 58, 248, 114, "2. NoC IPbus & BRAM MMI", "0x201_0000_0000 -> 4x SLR", "2 -> 410 RAMB36 (SLR0 / SLR2 / SLR3)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ELF32")
            + _cp_svg_box(608, 58, 250, 114, "3. Dual MicroBlaze CFG", "plm.elf 99.88% / psm 100%", "722 syms, 366+187 CFG, 63 crypto", "#8CD3B5"),
            "Samples: VPK180 project-spec.tar.gz (ccbec5f2a75c) and 4x Vivado 2025.2 gcm4_*.xsa (948.51 MB)",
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
            f'<a class="editorial-link" href="{ev_href}">Cyber-Physical Case Studies and Benchmarks {ARROW}</a>'
            '</div>'
            '<div class="cp-json-card">'
            '<div class="cp-json-head"><span>Verified JSON receipt</span><span>Python standard library</span></div>'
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
            f'<div class="proof-kicker"><span>Open research software</span><span class="tag-badge tag-badge-emerald">{esc(lang)}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<p>{esc(scope)}</p>'
            f'<a class="editorial-link" href="{prog_href}">Inspect {esc(name)} in Open Software Directory {ARROW}</a>'
            '</article>'
        )
    return '<div class="repo-grid">' + "".join(cards) + '</div>'


def render_security_os_simulator() -> str:
    return (
        '<div id="security-os-simulator" class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">Five-plane security operating system</span>'
        '<span class="eq-verdict">91.26% token reduction</span></div>'
        '<h3>Side-by-Side Security OS &amp; Edmonds-Karp CFG Min-Cut Simulator</h3>'
        '<p class="band-desc">Select a firmware or binary target to trace how the 4 MB GEM OS UMA airlock, Ablation static dissector, '
        'Zoe Qwen4-35B-A3B (top_logprobs=16) white-box gate, KEVLAR MCP firewall, and CEROTTO SHA-384 ledger cut external AI tokens by 91.26%.</p>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-target">Target firmware or binary artifact</label>'
        '<select id="secos-target" class="select-input">'
        '<option value="uio">ZynqMP ARM64 libuio.so + PeekPokeUio (16,255 -> 1,217 benchmark)</option>'
        '<option value="versal">4-SLR Versal xcvp1802 plm.elf (366 EM_MICROBLAZE CFG funcs)</option>'
        '<option value="step7">LabVIEW 8.2 PE LVAR + Siemens S7-300 MC7 OB1->FC1</option>'
        '<option value="nonstop">Tandem NonStop Code 700 MIPS32-BE (2.85M words)</option>'
        '</select>'
        '</div>'
        '<div class="eq-control">'
        '<label for="secos-tau"><span>White-box gate threshold tau</span><strong id="secos-tau-val">0.16</strong></label>'
        '<input id="secos-tau" class="eq-range" type="range" min="0.05" max="0.35" step="0.01" value="0.16">'
        '</div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-kevlar-mode">4 MB airlock and KEVLAR egress policy</label>'
        '<select id="secos-kevlar-mode" class="select-input">'
        '<option value="strict">BYO-AI crux-only (KEVLAR + Lab redacted)</option>'
        '<option value="airgap">Air-gapped local loopback (0 external tokens)</option>'
        '</select>'
        '</div>'
        '</div>'
        '<div id="secos-output" aria-live="polite">Computing...</div>'
        '</div>'
        '</div>'
    )


def hero_emblem_split(ctx: Ctx, copy_html: str, asset_rel: str, caption: str, alt: str) -> str:
    return f'<div class="hero-copy">{copy_html}</div>'


def page_hero_window(win_title: str, info_left: str, inner_html: str, cls: str = "page-top") -> str:
    return f'<section class="{cls}"><div class="section-inner">{inner_html}</div></section>'


def _nuclide_brand_svg(cls: str = "brand-mark-svg") -> str:
    return (
        f'<svg class="{cls}" viewBox="0 0 64 64" width="24" height="24" fill="none" aria-hidden="true" focusable="false" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="3" y="3" width="58" height="58" rx="14" fill="#111318" stroke="#4285F4" stroke-width="3"/>'
        '<ellipse cx="32" cy="32" rx="22" ry="8.5" stroke="#669DF6" stroke-width="3.2"/>'
        '<ellipse cx="32" cy="32" rx="15" ry="15" stroke="#4285F4" stroke-width="3"/>'
        '<ellipse cx="32" cy="32" rx="8.5" ry="22" stroke="#F8F9FA" stroke-width="3"/>'
        '</svg>'
    )


def _dm_orbital_backdrop_svg() -> str:
    return (
        '<svg class="dm-carousel-backdrop" viewBox="0 0 1200 520" width="1200" height="520" fill="none" '
        'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        '<g stroke="currentColor">'
        '<circle cx="600" cy="260" r="190" stroke-width="1.4" stroke-dasharray="2 10"/>'
        '<circle cx="600" cy="260" r="295" stroke-width="1.2" stroke-dasharray="2 12"/>'
        '<ellipse cx="600" cy="260" rx="430" ry="150" stroke-width="1.3" stroke-dasharray="2 10"/>'
        '<ellipse cx="600" cy="260" rx="150" ry="370" stroke-width="1.2" stroke-dasharray="2 10"/>'
        '<line x1="60" y1="260" x2="1140" y2="260" stroke-width="1" stroke-dasharray="2 14"/>'
        '<line x1="600" y1="16" x2="600" y2="504" stroke-width="1" stroke-dasharray="2 14"/>'
        '<circle cx="150" cy="260" r="165" stroke-width="1.1" stroke-dasharray="2 12"/>'
        '<circle cx="1050" cy="260" r="165" stroke-width="1.1" stroke-dasharray="2 12"/>'
        '</g>'
        '<g fill="currentColor" opacity="0.55">'
        '<circle cx="600" cy="70" r="3"/><circle cx="600" cy="450" r="3"/>'
        '<circle cx="410" cy="260" r="3"/><circle cx="790" cy="260" r="3"/>'
        '<circle cx="305" cy="260" r="2.5"/><circle cx="895" cy="260" r="2.5"/>'
        '</g></svg>'
    )


def _dm_slide_svg_paper40() -> str:
    sans = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg viewBox="0 0 480 280" width="480" height="280" role="img" '
        'aria-label="Paper 40 verification comparing Closed-Loop Softmax, Cluster Bandpass KKT, and Bicameral Control" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="478" height="278" rx="12" fill="#0D0E12" stroke="#262934"/>'
        f'<text x="20" y="30" fill="#8AB4F8" font-family="{mono}" font-size="11">NR-TR-2026-40 // 300-ROUND VERIFICATION</text>'
        '<rect x="20" y="48" width="136" height="196" rx="10" fill="#181B24" stroke="#423035"/>'
        f'<text x="32" y="72" fill="#F28B82" font-family="{sans}" font-size="11.5" font-weight="600">Softmax Loop</text>'
        f'<text x="32" y="102" fill="#E8EAED" font-family="{mono}" font-size="11">Leak: 45.85%</text>'
        f'<text x="32" y="124" fill="#9AA0A6" font-family="{mono}" font-size="11">Top:  0.5415</text>'
        f'<text x="32" y="146" fill="#9AA0A6" font-family="{mono}" font-size="11">V_t:  0.959</text>'
        f'<text x="32" y="168" fill="#9AA0A6" font-family="{mono}" font-size="11">Vendi: 0.370</text>'
        '<rect x="172" y="48" width="136" height="196" rx="10" fill="#142038" stroke="#4285F4" stroke-width="1.5"/>'
        f'<text x="184" y="72" fill="#8AB4F8" font-family="{sans}" font-size="11.5" font-weight="600">Cluster KKT</text>'
        f'<text x="184" y="102" fill="#FFFFFF" font-family="{mono}" font-size="11">Leak: 0.00%</text>'
        f'<text x="184" y="124" fill="#C4C7CE" font-family="{mono}" font-size="11">Top:  0.2000</text>'
        f'<text x="184" y="146" fill="#C4C7CE" font-family="{mono}" font-size="11">V_t:  5.504</text>'
        f'<text x="184" y="168" fill="#C4C7CE" font-family="{mono}" font-size="11">Vendi: 5.855</text>'
        '<rect x="324" y="48" width="136" height="196" rx="10" fill="#13251D" stroke="#34A853" stroke-width="1.5"/>'
        f'<text x="336" y="72" fill="#81C995" font-family="{sans}" font-size="11.5" font-weight="600">Bicameral Gate</text>'
        f'<text x="336" y="102" fill="#FFFFFF" font-family="{mono}" font-size="11">Clone: 78.4%</text>'
        f'<text x="336" y="124" fill="#C4C7CE" font-family="{mono}" font-size="11">Halt: 96.3%</text>'
        f'<text x="336" y="146" fill="#C4C7CE" font-family="{mono}" font-size="11">V_t:  6.037</text>'
        f'<text x="336" y="168" fill="#C4C7CE" font-family="{mono}" font-size="11">Vendi: 6.818</text>'
        f'<text x="20" y="264" fill="#9AA0A6" font-family="{mono}" font-size="10.5">4/4 SymPy proofs (residual = 0) | Kevlar MCP firewall</text>'
        '</svg>'
    )


def _dm_slide_svg_equations() -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg viewBox="0 0 480 280" width="480" height="280" role="img" '
        'aria-label="Accessible Volume and quartic sharpness spectral filtration plot" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="478" height="278" rx="12" fill="#0D0E12" stroke="#262934"/>'
        f'<text x="20" y="30" fill="#8AB4F8" font-family="{mono}" font-size="11">A_tau(p) &amp; M_4^(1/4) // ZERO-LOG KERNEL</text>'
        '<line x1="36" y1="214" x2="444" y2="214" stroke="#2E3444"/>'
        '<line x1="36" y1="138" x2="444" y2="138" stroke="#669DF6" stroke-dasharray="5 5" stroke-width="1.5"/>'
        f'<text x="352" y="130" fill="#8AB4F8" font-family="{mono}" font-size="10.5">tau = 0.16</text>'
        '<rect x="56" y="70" width="48" height="144" rx="6" fill="#4285F4"/>'
        '<rect x="120" y="114" width="48" height="100" rx="6" fill="#669DF6"/>'
        '<rect x="184" y="156" width="48" height="58" rx="6" fill="#2A3448"/>'
        '<rect x="248" y="178" width="48" height="36" rx="6" fill="#22293A"/>'
        '<rect x="312" y="196" width="48" height="18" rx="6" fill="#1B202E"/>'
        '<rect x="376" y="202" width="48" height="12" rx="6" fill="#181B24"/>'
        f'<text x="20" y="254" fill="#9AA0A6" font-family="{mono}" font-size="10.5">16/16 SymPy theorems | O(N^-3) tail suppression | 0.00% leak</text>'
        '</svg>'
    )


def _dm_slide_svg_ablation() -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg viewBox="0 0 480 280" width="480" height="280" role="img" '
        'aria-label="Ablation 6-layer cyber-physical binary and CFG min-cut stack" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="478" height="278" rx="12" fill="#0D0E12" stroke="#262934"/>'
        f'<text x="20" y="30" fill="#8AB4F8" font-family="{mono}" font-size="11">ABLATION // 39+ ISAS // 646 VERIFIED TESTS</text>'
        '<rect x="24" y="54" width="432" height="28" rx="6" fill="#181B24" stroke="#2E3648"/>'
        f'<text x="36" y="72" fill="#E8EAED" font-family="{mono}" font-size="11">L1-L2: LabVIEW PE + Siemens S7-300 MC7 + 0x8765 DAQ</text>'
        '<rect x="24" y="92" width="432" height="28" rx="6" fill="#181B24" stroke="#4285F4"/>'
        f'<text x="36" y="110" fill="#E8EAED" font-family="{mono}" font-size="11">L3-L4: ZynqMP 4.32 GB Rootfs + 13/13 Vivado AXI/UIO</text>'
        '<rect x="24" y="130" width="432" height="28" rx="6" fill="#181B24" stroke="#2E3648"/>'
        f'<text x="36" y="148" fill="#E8EAED" font-family="{mono}" font-size="11">L5-L6: Wupper PCIe DMA + 4-SLR Versal xcvp1802 XSA</text>'
        '<rect x="24" y="176" width="432" height="54" rx="10" fill="#13251D" stroke="#34A853"/>'
        f'<text x="36" y="200" fill="#81C995" font-family="{mono}" font-size="11.5">zoe-partition Edmonds-Karp CFG Min-Cut</text>'
        f'<text x="36" y="218" fill="#E8EAED" font-family="{mono}" font-size="11">16,255 -&gt; 1,217 billed tokens (91.26% cut)</text>'
        f'<text x="20" y="258" fill="#9AA0A6" font-family="{mono}" font-size="10.5">Read-only static dissection | 0 target bytes executed</text>'
        '</svg>'
    )


def _dm_slide_svg_zoe() -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg viewBox="0 0 480 280" width="480" height="280" role="img" '
        'aria-label="Zoe 9-Sister flat-topped hexagonal honeycomb geometry" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="478" height="278" rx="12" fill="#0D0E12" stroke="#262934"/>'
        f'<text x="20" y="30" fill="#8AB4F8" font-family="{mono}" font-size="11">ZOE // 9-SISTER HONEYCOMB COUNCIL (0 TOKENS)</text>'
        '<g stroke="#4285F4" stroke-width="1.5" fill="#182230">'
        '<polygon points="266,140 253,162 227,162 214,140 227,118 253,118" fill="#1967D2" stroke="#8AB4F8"/>'
        '<polygon points="266,90 253,112 227,112 214,90 227,68 253,68"/>'
        '<polygon points="310,115 297,137 271,137 258,115 271,93 297,93"/>'
        '<polygon points="354,140 341,162 315,162 302,140 315,118 341,118"/>'
        '<polygon points="310,165 297,187 271,187 258,165 271,143 297,143"/>'
        '<polygon points="266,190 253,212 227,212 214,190 227,168 253,168"/>'
        '<polygon points="222,165 209,187 183,187 170,165 183,143 209,143"/>'
        '<polygon points="178,140 165,162 139,162 126,140 139,118 165,118"/>'
        '<polygon points="222,115 209,137 183,137 170,115 183,93 209,93"/>'
        '</g>'
        f'<text x="240" y="144" text-anchor="middle" fill="#FFFFFF" font-family="{mono}" font-size="11">Zoe</text>'
        f'<text x="20" y="256" fill="#9AA0A6" font-family="{mono}" font-size="10.5">Theorem 15 consensus + Dorothy 3D Brain + Lab Vault</text>'
        '</svg>'
    )


def _dm_gemma_art_svg(kind: str) -> str:
    dots = 'stroke="#4285F4" stroke-width="1.5" stroke-dasharray="2 6" fill="none"'
    if kind == "papers":
        inner = f'<rect x="34" y="26" width="110" height="84" rx="10" {dots}/><rect x="176" y="26" width="110" height="84" rx="10" {dots}/><line x1="144" y1="68" x2="176" y2="68" stroke="#8AB4F8" stroke-width="1.8"/>'
    elif kind == "eq":
        inner = f'<circle cx="96" cy="68" r="42" {dots}/><circle cx="224" cy="68" r="42" {dots}/><ellipse cx="160" cy="68" rx="112" ry="30" {dots}/>'
    elif kind == "ablation":
        inner = f'<rect x="28" y="24" width="264" height="22" rx="6" {dots}/><rect x="28" y="56" width="264" height="22" rx="6" {dots}/><rect x="28" y="88" width="264" height="22" rx="6" {dots}/>'
    else:
        inner = f'<polygon points="160,22 204,46 204,90 160,114 116,90 116,46" {dots}/><circle cx="160" cy="68" r="18" stroke="#8AB4F8" stroke-width="1.6" fill="none"/>'
    return (
        '<svg viewBox="0 0 320 136" width="320" height="136" aria-hidden="true" focusable="false" '
        'xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'
    )


def _dm_breakthrough_svg(tag: str, metric: str, sub: str, accent: str = "#4285F4") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    sans = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    return (
        '<svg viewBox="0 0 380 210" width="380" height="210" aria-hidden="true" focusable="false" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect width="380" height="210" fill="#111318"/>'
        f'<circle cx="290" cy="105" r="76" stroke="{accent}" stroke-width="1.4" stroke-dasharray="2 8" fill="none" opacity="0.55"/>'
        f'<ellipse cx="290" cy="105" rx="96" ry="38" stroke="#8AB4F8" stroke-width="1.2" stroke-dasharray="2 8" fill="none" opacity="0.4"/>'
        f'<text x="24" y="42" fill="#8AB4F8" font-family="{mono}" font-size="11.5">{esc(tag)}</text>'
        f'<text x="24" y="114" fill="#FFFFFF" font-family="{sans}" font-size="34" font-weight="500">{esc(metric)}</text>'
        f'<text x="24" y="150" fill="#9AA0A6" font-family="{mono}" font-size="12">{esc(sub)}</text>'
        '</svg>'
    )


def _dm_latest_thumb_svg(code: str, metric: str, tone: str = "#4285F4") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    sans = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    return (
        '<svg viewBox="0 0 180 132" width="180" height="132" aria-hidden="true" focusable="false" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect width="180" height="132" fill="#111318"/>'
        f'<circle cx="136" cy="94" r="54" stroke="{tone}" stroke-width="1.4" stroke-dasharray="2 7" fill="none" opacity="0.6"/>'
        f'<text x="16" y="30" fill="#8AB4F8" font-family="{mono}" font-size="11">{esc(code)}</text>'
        f'<text x="16" y="84" fill="#FFFFFF" font-family="{sans}" font-size="22" font-weight="500">{esc(metric)}</text>'
        '</svg>'
    )


def _dm_latest_row(
    title: str,
    date_str: str,
    cat_str: str,
    slug: str,
    deck: str,
    thumb_code: str,
    thumb_metric: str,
    extra_links: list[tuple[str, str]] | None = None,
) -> str:
    scholar = f"{PAPERS_ORIGIN}/{slug}/"
    native = f"{CANON_WWW}/papers/{slug}"
    pdf = f"{PAPERS_ORIGIN}/pdf/{slug}.pdf"
    extras = "".join(
        f'<a href="{esc(u)}" target="_blank" rel="noopener noreferrer">{esc(lbl)}</a>'
        for lbl, u in (extra_links or [])
    )
    return (
        '<article class="dm-latest-row">'
        '<div>'
        f'<h3 class="dm-latest-title"><a href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        f'<div class="dm-latest-meta"><span>{esc(date_str)}</span><span>{esc(cat_str)}</span>'
        f'<a class="dm-learn-more" href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">Learn more &gt;</a></div>'
        f'<p class="dm-latest-desc">{esc(deck)}</p>'
        '<div class="dm-latest-links">'
        f'<a href="{esc(pdf)}" target="_blank" rel="noopener noreferrer">PDF</a>'
        f'<a href="{esc(native)}" target="_blank" rel="noopener noreferrer">HTML Paper</a>'
        + extras
        + '</div></div>'
        f'<div class="dm-latest-thumb">{_dm_latest_thumb_svg(thumb_code, thumb_metric)}</div>'
        '</article>'
    )


def _dm_pub_row(title: str, meta: str, slug: str, extra_links: list[tuple[str, str]] | None = None) -> str:
    scholar = f"{PAPERS_ORIGIN}/{slug}/"
    pdf = f"{PAPERS_ORIGIN}/pdf/{slug}.pdf"
    native = f"{CANON_WWW}/papers/{slug}"
    extras = "".join(
        f'<a href="{esc(u)}" target="_blank" rel="noopener noreferrer">{esc(lbl)}</a>'
        for lbl, u in (extra_links or [])
    )
    return (
        '<article class="dm-pub-item">'
        '<div>'
        f'<h3 class="dm-pub-title"><a href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        f'<p class="dm-pub-meta">{esc(meta)}</p>'
        '</div>'
        '<div class="dm-pub-links">'
        f'<a href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">Learn more &gt;</a>'
        f'<a href="{esc(pdf)}" target="_blank" rel="noopener noreferrer">PDF</a>'
        f'<a href="{esc(native)}" target="_blank" rel="noopener noreferrer">Read on Site</a>'
        + extras
        + '</div></article>'
    )


def _wrap_docs_shell(
    ctx: Ctx,
    slug: str,
    page_label: str,
    toc_items: list[tuple[str, str]],
    inner_html: str,
) -> str:
    docs_routes = [
        ("research", "Open Research Monographs"),
        ("ai-infra", "AI Infrastructure Atlas"),
        ("evidence", "Cyber-Physical Case Studies"),
        ("capabilities", "Binary Format & CAD"),
        ("certifications", "Certifications Archive"),
        ("portfolio", "Security Systems Portfolio"),
        ("about", "Channels & Governance"),
    ]
    nav_links = "".join(
        f'<a href="{ctx.page(r_slug)}"' + (' class="is-current"' if r_slug == slug else "") + f'>{esc(r_lbl)}</a>'
        for r_slug, r_lbl in docs_routes
    )
    toc_links = "".join(f'<a href="#{esc(anchor)}">{esc(lbl)}</a>' for anchor, lbl in toc_items)
    md_href = f"{ctx.up}llms-full.txt"
    return (
        '<div class="dm-docs-shell">'
        '<aside class="dm-docs-nav" aria-label="Archive navigation">'
        '<p class="dm-rail-heading">Documentation</p>'
        f'<nav class="dm-docs-nav-list">{nav_links}</nav>'
        '</aside>'
        '<div class="dm-docs-main">'
        '<div class="dm-breadcrumb-row">'
        f'<nav class="dm-breadcrumb" aria-label="Breadcrumb"><a href="{ctx.page("home")}">Research</a><span>&gt;</span><span>{esc(page_label)}</span></nav>'
        f'<a class="dm-markdown-pill" href="{esc(md_href)}" target="_blank" rel="noopener noreferrer">View as markdown</a>'
        '</div>'
        + inner_html
        + '</div>'
        '<aside class="dm-docs-toc" aria-label="On this page">'
        '<p class="dm-rail-heading">On this page</p>'
        f'<nav class="dm-docs-toc-list">{toc_links}</nav>'
        '</aside>'
        '</div>'
    )


def _wrap_studio_shell(
    ctx: Ctx,
    slug: str,
    workbench_title: str,
    toc_items: list[tuple[str, str]],
    inspector_stats: list[tuple[str, str]],
    inner_html: str,
) -> str:
    studio_routes = [
        ("equations", "Equations & Labs"),
        ("zoe", "Zoe & Honeycomb"),
        ("ablation", "Ablation Analyzer"),
        ("projects", "Open Software (144)"),
    ]
    nav_links = "".join(
        f'<a href="{ctx.page(r_slug)}"' + (' class="is-current"' if r_slug == slug else "") + f'>{esc(r_lbl)}</a>'
        for r_slug, r_lbl in studio_routes
    )
    toc_links = "".join(f'<a href="#{esc(anchor)}">{esc(lbl)}</a>' for anchor, lbl in toc_items)
    stats_html = "".join(
        f'<div class="dm-studio-stat"><span class="dm-studio-stat-lbl">{esc(k)}</span>'
        f'<span class="dm-studio-stat-val">{esc(v)}</span></div>'
        for k, v in inspector_stats
    )
    md_href = f"{ctx.up}llms-full.txt"
    return (
        '<div class="dm-studio-shell">'
        '<aside class="dm-studio-nav" aria-label="Workbench navigation">'
        '<p class="dm-rail-heading">Workbench</p>'
        f'<nav class="dm-docs-nav-list mb-14">{nav_links}</nav>'
        '<p class="dm-rail-heading">Sections</p>'
        f'<nav class="dm-docs-toc-list">{toc_links}</nav>'
        '</aside>'
        f'<div class="dm-studio-main">{inner_html}</div>'
        '<aside class="dm-studio-inspector" aria-label="Runtime inspector">'
        f'<p class="dm-rail-heading">{esc(workbench_title)}</p>'
        + stats_html
        + '<div class="cta-row mt-14">'
        f'<a class="dm-markdown-pill" href="{esc(md_href)}" target="_blank" rel="noopener noreferrer">View as markdown</a>'
        '<button type="button" class="dm-markdown-pill" data-dm-theme-toggle aria-pressed="true">Switch surface</button>'
        '</div>'
        '</aside>'
        '</div>'
    )


def body_home(ctx: Ctx) -> str:
    hero_stage = (
        '<section class="dm-carousel-wrap" aria-label="Featured research showcase">'
        '<div class="dm-carousel" data-dm-carousel>'
        + _dm_orbital_backdrop_svg()
        + '<div class="dm-hero-top">'
        '<span class="dm-eyebrow">Research</span>'
        '<h1>Resolving multi-agent collapse, binary verification, and operational metacognition</h1>'
        '<p class="dm-hero-sub">Independent computational research publishing 40 open monographs, 17 unified equations, and 39-ISA binary verification tools.</p>'
        f'<form class="dm-hero-search" data-dm-hero-search data-target="{ctx.page("research")}" action="{ctx.page("research")}">'
        '<svg class="dm-search-ico" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
        '<input type="search" name="q" placeholder="Search 40 monographs, equations, or analyzers..." aria-label="Search monographs and research">'
        '<span class="dm-kbd-badge">Ctrl+K</span>'
        '<button type="submit" class="dm-search-submit">Explore</button>'
        '</form>'
        '</div>'
        # Slide 0: Paper #40
        '<article class="dm-slide is-active" data-dm-slide="0" aria-hidden="false">'
        '<div>'
        '<span class="dm-slide-eyebrow">Featured Report // NR-TR-2026-40 // December 2026</span>'
        '<h2 class="dm-slide-title">Resolving Multi-LLM Semantic Collapse &amp; Hardening Skill Agents</h2>'
        '<p class="dm-slide-desc">Bracketing Nature Machine Intelligence Vol. 8 studies by Kong et al. (pp. 1901-1911, DOI 10.1038/s42256-026-01345-2, arXiv:2605.17193) and Huang et al. CASCADE (pp. 1912-1926, DOI 10.1038/s42256-026-01350-5) across 4 SymPy zero-residual proofs and Kevlar MCP firewall isolation.</p>'
        '<div class="dm-slide-metrics">'
        '<span class="dm-slide-pill-stat">4/4 SymPy proofs</span>'
        '<span class="dm-slide-pill-stat">0.00% tail leak</span>'
        '<span class="dm-slide-pill-stat">96.3% rounds halted</span>'
        '<span class="dm-slide-pill-stat">Thm 4: 70.0% -&gt; 78.4%</span>'
        '</div>'
        '<div class="dm-slide-actions">'
        '<a class="dm-pill-white" href="https://papers.nuclide-research.com/pdf/cluster-bandpass-kkt-semantic-collapse.pdf" target="_blank" rel="noopener noreferrer">Read Paper #40</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse" target="_blank" rel="noopener noreferrer">Proof Repo</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("equations")}#lab-volume">Interactive Lab</a>'
        '<a class="dm-pill-ghost" href="https://papers.nuclide-research.com/cluster-bandpass-kkt-semantic-collapse/" target="_blank" rel="noopener noreferrer">Scholar Article</a>'
        '</div></div>'
        f'<div class="dm-slide-visual">{_dm_slide_svg_paper40()}</div>'
        '</article>'
        # Slide 1: Operational Metacognition & 17 Unified Equations
        '<article class="dm-slide" data-dm-slide="1" aria-hidden="true">'
        '<div>'
        '<span class="dm-slide-eyebrow">Mathematical Foundations // 17 Unified Equations</span>'
        '<h2 class="dm-slide-title">Operational Metacognition &amp; Layer-Cake Spectral Filtration</h2>'
        '<p class="dm-slide-desc">Accessible Volume A_tau(p), 1-Lipschitz quartic sharpness M_4^(1/4), and Cluster Bandpass KKT eliminate Shannon tail blowup across 151,936-token vocabularies, raising routing accuracy from 31.20% to 93.20%.</p>'
        '<div class="dm-slide-metrics">'
        '<span class="dm-slide-pill-stat">A_tau(p) + M_4^(1/4)</span>'
        '<span class="dm-slide-pill-stat">0.00% tail leak</span>'
        '<span class="dm-slide-pill-stat">96.3% rounds halted</span>'
        '<span class="dm-slide-pill-stat">16 SymPy proofs</span>'
        '</div>'
        '<div class="dm-slide-actions">'
        f'<a class="dm-pill-white" href="{ctx.page("equations")}">Open Math Labs</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">Math Repo</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("evidence")}">Evidence</a>'
        '</div></div>'
        f'<div class="dm-slide-visual">{_dm_slide_svg_equations()}</div>'
        '</article>'
        # Slide 2: Ablation
        '<article class="dm-slide" data-dm-slide="2" aria-hidden="true">'
        '<div>'
        '<span class="dm-slide-eyebrow">Static &amp; Symbolic Analysis // v3.11.0</span>'
        '<h2 class="dm-slide-title">Ablation 39+ ISA Binary &amp; Cyber-Physical Firmware Dissector</h2>'
        '<p class="dm-slide-desc">Six-layer deterministic static analysis spanning LabVIEW PE, Siemens S7-300 MC7, ZynqMP rootfs streaming, Wupper PCIe DMA, and 4-SLR Versal ACAP silicon, cutting cloud tokens by 91.26% via zoe-partition.</p>'
        '<div class="dm-slide-metrics">'
        '<span class="dm-slide-pill-stat">39+ ISAs</span>'
        '<span class="dm-slide-pill-stat">6-layer stack</span>'
        '<span class="dm-slide-pill-stat">646/646 tests</span>'
        '<span class="dm-slide-pill-stat">91.26% token cut</span>'
        '</div>'
        '<div class="dm-slide-actions">'
        f'<a class="dm-pill-white" href="{ctx.page("ablation")}">Explore Ablation</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster/ablation" target="_blank" rel="noopener noreferrer">GitHub</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("evidence")}">Case Studies</a>'
        '</div></div>'
        f'<div class="dm-slide-visual">{_dm_slide_svg_ablation()}</div>'
        '</article>'
        # Slide 3: Zoe & 9-Sister Honeycomb
        '<article class="dm-slide" data-dm-slide="3" aria-hidden="true">'
        '<div>'
        '<span class="dm-slide-eyebrow">Local Workstation // 9-Sister Honeycomb Council</span>'
        '<h2 class="dm-slide-title">Zoe Operational Metacognition &amp; White-Box Control Gates</h2>'
        '<p class="dm-slide-desc">Coordinates a nine-role hexagonal council, Theorem 15 cross-family disagreement checks, the 240,376-triangle Dorothy 3D Brain Observatory, and zero-network Lab Vault redaction under non-clinical boundaries.</p>'
        '<div class="dm-slide-metrics">'
        '<span class="dm-slide-pill-stat">0-token router</span>'
        '<span class="dm-slide-pill-stat">Theorem 15 D_K</span>'
        '<span class="dm-slide-pill-stat">12 loopback nodes</span>'
        '<span class="dm-slide-pill-stat">Non-clinical scope</span>'
        '</div>'
        '<div class="dm-slide-actions">'
        f'<a class="dm-pill-white" href="{ctx.page("zoe")}">Explore Zoe</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">GitHub</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("research")}">Papers</a>'
        '</div></div>'
        f'<div class="dm-slide-visual">{_dm_slide_svg_zoe()}</div>'
        '</article>'
        '<div class="dm-carousel-controls">'
        '<span class="dm-counter" data-dm-counter>1 / 4</span>'
        '<div class="dm-dots" role="tablist" aria-label="Featured research slides">'
        '<button type="button" class="dm-dot is-active" data-dm-dot="0" aria-label="Slide 1: Paper 40" aria-selected="true"></button>'
        '<button type="button" class="dm-dot" data-dm-dot="1" aria-label="Slide 2: Equations" aria-selected="false"></button>'
        '<button type="button" class="dm-dot" data-dm-dot="2" aria-label="Slide 3: Ablation" aria-selected="false"></button>'
        '<button type="button" class="dm-dot" data-dm-dot="3" aria-label="Slide 4: Zoe" aria-selected="false"></button>'
        '</div>'
        '<div class="dm-arrows">'
        '<button type="button" class="dm-arrow-btn" data-dm-prev aria-label="Previous slide">&lt;</button>'
        '<button type="button" class="dm-arrow-btn" data-dm-next aria-label="Next slide">&gt;</button>'
        '</div></div></div></section>'
    )

    lab_tabs = (
        '<section class="dm-section dm-lab-tabs-wrap" aria-label="Research domains switcher">'
        '<div class="dm-lab-tabbar-shell" data-dm-lab-tabs>'
        '<div class="dm-lab-tablist" role="tablist" aria-label="Core research pillars">'
        '<button type="button" class="dm-lab-tab is-active" role="tab" id="dm-tab-papers" data-dm-lab-tab="papers" aria-controls="dm-lab-panel-papers" aria-selected="true" tabindex="0">Papers</button>'
        '<button type="button" class="dm-lab-tab" role="tab" id="dm-tab-equations" data-dm-lab-tab="equations" aria-controls="dm-lab-panel-equations" aria-selected="false" tabindex="-1">Equations</button>'
        '<button type="button" class="dm-lab-tab" role="tab" id="dm-tab-ablation" data-dm-lab-tab="ablation" aria-controls="dm-lab-panel-ablation" aria-selected="false" tabindex="-1">Ablation</button>'
        '<button type="button" class="dm-lab-tab" role="tab" id="dm-tab-zoe" data-dm-lab-tab="zoe" aria-controls="dm-lab-panel-zoe" aria-selected="false" tabindex="-1">Zoe</button>'
        '</div></div>'
        '<div id="dm-lab-panel-papers" class="dm-lab-panel is-active" role="tabpanel" data-dm-lab-panel="papers" aria-labelledby="dm-tab-papers" aria-hidden="false">'
        '<div class="dm-gemma-card"><div><h3>40 Open Research Monographs</h3>'
        '<p>Search technical reports (#01-#40 plus NR-TR-2026-CTM) with Highwire metadata, BibTeX export, and PDFs under 5 MB.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("papers")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("research")}">Open Monographs Index &gt;</a><a href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Scholar Archive</a></div></div>'
        '<div class="dm-gemma-card"><div><h3>Paper #40: Multi-LLM Collapse</h3>'
        '<p>Cluster-Quotiented Bandpass KKT and cross-family verification resolve closed-loop collapse and 3-clone error amplification.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("eq")}</div>'
        '<div class="dm-latest-links"><a href="https://papers.nuclide-research.com/pdf/cluster-bandpass-kkt-semantic-collapse.pdf" target="_blank" rel="noopener noreferrer">Direct PDF &gt;</a><a href="https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse" target="_blank" rel="noopener noreferrer">Proof Repo</a></div></div>'
        '</div>'
        '<div id="dm-lab-panel-equations" class="dm-lab-panel" role="tabpanel" data-dm-lab-panel="equations" aria-labelledby="dm-tab-equations" aria-hidden="true">'
        '<div class="dm-gemma-card"><div><h3>Six Client-Side Math Labs</h3>'
        '<p>Evaluate Accessible Volume A_tau(p), Capped-Tsallis KKT p*(x), Poetic Resonance R(w), Theorem 15 consensus, and 300-round collapse trajectories.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("eq")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("equations")}">Launch Math Labs &gt;</a><a href="{ctx.page("equations")}#lab-volume">Lab 06 Simulator</a></div></div>'
        '<div class="dm-gemma-card"><div><h3>0-ULP Six-Runtime Kernels</h3>'
        '<p>Reference implementations across C99, C++17, Rust, Python, JavaScript, and WebAssembly maintain zero-heap bounds under 45 MiB RAM.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("papers")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("capabilities")}">Binary &amp; Kernel Matrix &gt;</a><a href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">zoe-metacog-gate</a></div></div>'
        '</div>'
        '<div id="dm-lab-panel-ablation" class="dm-lab-panel" role="tabpanel" data-dm-lab-panel="ablation" aria-labelledby="dm-tab-ablation" aria-hidden="true">'
        '<div class="dm-gemma-card"><div><h3>6-Layer Cyber-Physical Stack</h3>'
        '<p>Standard-library parsers dissect LabVIEW PE, Siemens S7-300 MC7, 0x8765 captures, ZynqMP rootfs, Wupper PCIe DMA, and 4-SLR Versal XSA.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("ablation")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("ablation")}">Open Ablation Workbench &gt;</a><a href="{ctx.page("evidence")}">Case Studies</a></div></div>'
        '<div class="dm-gemma-card"><div><h3>AI Infrastructure Exposure Atlas</h3>'
        '<p>Empirical posture measurements across 33 categories, 111 surveyed AI/LLM platforms, 12 Nuclide Wires analyses, and 515 field reports.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("papers")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("ai-infra")}">Open Exposure Atlas &gt;</a><a href="{ctx.page("projects")}">144 Software Tools</a></div></div>'
        '</div>'
        '<div id="dm-lab-panel-zoe" class="dm-lab-panel" role="tabpanel" data-dm-lab-panel="zoe" aria-labelledby="dm-tab-zoe" aria-hidden="true">'
        '<div class="dm-gemma-card"><div><h3>9-Sister Honeycomb Router</h3>'
        '<p>Deterministic 0-token council routing maps tasks onto Lead, Support, and Verifier seats with SHA-384 Merkle receipts.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("zoe")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("zoe")}">Open Zoe Workspace &gt;</a><a href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Monorepo</a></div></div>'
        '<div class="dm-gemma-card"><div><h3>Dorothy 3D Brain &amp; Lab Vault</h3>'
        '<p>Pairs a 240,376-triangle ICBM152 cortex with local browser-side identifier redaction under strict non-clinical boundaries.</p></div>'
        f'<div class="dm-gemma-card-art">{_dm_gemma_art_svg("ablation")}</div>'
        f'<div class="dm-latest-links"><a href="{ctx.page("zoe")}#lab-handoff-demo">Try Local Redaction &gt;</a><a href="{ctx.page("about")}">Governance Scope</a></div></div>'
        '</div>'
        '</section>'
    )

    breakthroughs = (
        '<section class="dm-section dm-breakthroughs" aria-labelledby="dm-breakthroughs-h">'
        '<div class="dm-section-head">'
        '<div class="dm-section-head-copy">'
        '<h2 id="dm-breakthroughs-h">Breakthroughs</h2>'
        '<p class="dm-section-deck">Explore verified proofs and empirical benchmarks spanning multi-agent stability, spectral filtering, and binary slicing.</p>'
        '</div>'
        f'<a class="dm-outline-pill" href="{ctx.page("evidence")}">View breakthroughs</a>'
        '</div>'
        '<div class="dm-cards-3">'
        '<article class="dm-card">'
        f'<div class="dm-card-media">{_dm_breakthrough_svg("PAPER #40 // KKT CONTROL", "0.00%", "Tail leak; 96.3% rounds halted", "#4285F4")}</div>'
        '<div><h3 class="dm-card-title">Cluster-Quotiented Bandpass KKT</h3>'
        '<p class="dm-card-desc">Resolves closed-loop multi-LLM semantic collapse and cuts 3-clone shared misconceptions across 300-round simulations.</p></div>'
        f'<a class="dm-learn-more" href="{ctx.page("equations")}#lab-volume">Learn more &gt;</a>'
        '</article>'
        '<article class="dm-card">'
        f'<div class="dm-card-media">{_dm_breakthrough_svg("PAPERS #19-#25 // SPECTRAL", "93.20%", "Routing accuracy; O(N^-3) noise", "#669DF6")}</div>'
        '<div><h3 class="dm-card-title">Quartic Spectral Filtration</h3>'
        '<p class="dm-card-desc">Replaces singular runtime Shannon entropy with 1-Lipschitz quartic sharpness and zero-log() local gating.</p></div>'
        f'<a class="dm-learn-more" href="{ctx.page("equations")}">Learn more &gt;</a>'
        '</article>'
        '<article class="dm-card">'
        f'<div class="dm-card-media">{_dm_breakthrough_svg("PAPER #26 // ZOE-PARTITION", "91.26%", "Token reduction (16,255 -> 1,217)", "#34A853")}</div>'
        '<div><h3 class="dm-card-title">Equation-Gated CFG Min-Cut</h3>'
        '<p class="dm-card-desc">Pairs Edmonds-Karp CFG slicing with local Qwen4 white-box logprobs to solve 80.0% of binary RE tasks offline.</p></div>'
        f'<a class="dm-learn-more" href="{ctx.page("ablation")}">Learn more &gt;</a>'
        '</article>'
        '</div></section>'
    )

    latest_rows = "".join([
        _dm_latest_row(
            "Resolving Multi-LLM Semantic Collapse and Hardening Self-Evolving Skill Agents",
            "December 2026",
            "Paper #40 · Research",
            "cluster-bandpass-kkt-semantic-collapse",
            "Bracketing Nature Machine Intelligence Vol. 8 studies by Kong et al. (pp. 1901-1911) and Huang et al. CASCADE (pp. 1912-1926), four SymPy theorems deliver 0.00% tail leak, 96.3% stale halting, and Kevlar MCP isolation.",
            "NR-TR-2026-40",
            "4/4 Proofs",
            [
                ("DOI 10.1038/s42256-026-01345-2", "https://doi.org/10.1038/s42256-026-01345-2"),
                ("arXiv:2605.17193", "https://arxiv.org/abs/2605.17193"),
                ("DOI 10.1038/s42256-026-01350-5", "https://doi.org/10.1038/s42256-026-01350-5"),
                ("GitHub Repo", "https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse"),
            ],
        ),
        _dm_latest_row(
            "Kloster Information Geometry and Partial-Observability Causal Identifiability",
            "November 2026",
            "Paper #28 · Research",
            "kloster-information-geometry-and-phase-transitions",
            "Machine-checked SymPy 1.14.0 verification across 16 theorems establishes zero algebraic residual for Fenchel-Legendre layer-cake duality, Wasserstein transport metrics, and multi-horizon phase transitions under partial observability.",
            "NR-TR-2026-28",
            "16/16 Proofs",
            [("Monographs Repo", "https://github.com/Nicholas-Michael-Kloster/research-papers")],
        ),
        _dm_latest_row(
            "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control",
            "December 2026",
            "Paper #27 · Research",
            "nistir-8367-fuzzy-trace-operational-metacognition",
            "Constructive superlevel proofs resolve open mathematical gaps in NISTIR 8367 Fuzzy-Trace Theory, separating verbatim token statistics from semantic gist classes and calibrating tail uncertainty under deterministic safety bounds.",
            "NR-TR-2026-27",
            "NISTIR 8367",
            [("Gate Repo", "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate")],
        ),
        _dm_latest_row(
            "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Feeds",
            "December 2026",
            "Paper #29 · Research",
            "accessible-volume-bandpass-slating",
            "Closed-form Capped-Tsallis KKT optimization eliminates sub-floor tail noise and dominant-item monopolies simultaneously, preserving probability calibration across 600 simulated user trajectories while decoupling exploration breadth.",
            "NR-TR-2026-29",
            "KKT Slate",
            [],
        ),
        _dm_latest_row(
            "91.26% Fewer Paid Tokens on Binary Reverse Engineering via CFG Partitioning",
            "December 2026",
            "Paper #26 · Research",
            "qwen4-whitebox-equation-partitioning",
            "Pairing a local Qwen4-35B-A3B white-box gate (top_logprobs=16) with Edmonds-Karp control-flow min-cut slicing resolves 80.0% of binary reverse-engineering tasks offline across 30 benchmarks, cutting billed tokens from 16,255 to 1,217.",
            "NR-TR-2026-26",
            "-91.26%",
            [
                ("Ablation Repo", "https://github.com/Nicholas-Michael-Kloster/ablation"),
                ("CISA ICSA-25-140-11", "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11"),
            ],
        ),
        _dm_latest_row(
            "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Closed-Loop Control",
            "December 2026",
            "Paper #19 · Research",
            "beyond-the-open-loop-scaling-frontier",
            "Across more than 142,456 observations spanning language models, attention maps, and biomedical phantoms, 1-Lipschitz quartic spectral filtration separates irreducible entropy floors from runtime Shannon tail blowup at O(N^-3) suppression.",
            "NR-TR-2026-19",
            "142,456+ Obs",
            [
                ("Gate Repo", "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate"),
                ("CERT/CC VU#805088", "https://www.kb.cert.org/vuls/id/805088"),
            ],
        ),
    ])

    latest_section = (
        '<section class="dm-section dm-latest" aria-labelledby="dm-latest-h">'
        '<div class="dm-section-head">'
        '<div class="dm-section-head-copy">'
        '<h2 id="dm-latest-h">Latest research</h2>'
        '<p class="dm-section-deck">Selected monographs with machine-checked proofs, negative controls, and verifiable provenance.</p>'
        '</div>'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}">View research</a>'
        '</div>'
        f'<div class="dm-latest-grid">{latest_rows}</div>'
        '</section>'
    )

    pub_rows = "".join([
        _dm_pub_row(
            "From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition",
            "Paper #21 · 31.20% -> 93.20% routing accuracy; unsafe commits cut 42.20% -> 4.00% across 3,000 trials",
            "closed-loop-operational-metacognition",
        ),
        _dm_pub_row(
            "Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug",
            "Paper #23 · 151,936-token vocabularies; 4.26x Shannon inversion; 17% -> 79% local zero-cost routing",
            "shannon-entropy-ai-edition",
        ),
        _dm_pub_row(
            "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation",
            "Paper #32 · Duhamel-Ito SDEs, Green propagators, and superlevel duality (non-clinical scope)",
            "nicholas-michael-kloster-equation",
        ),
        _dm_pub_row(
            "The Bicameral Operating System: Semantic Coprocessor and Deterministic Environment",
            "Paper #35 · Tracks turn-by-turn Accessible Volume A_tau(S) across a 963-token execution trace",
            "bicameral-operating-system-accessible-volume",
        ),
        _dm_pub_row(
            "Why Runtime Shannon Entropy Fails on Large Vocabularies: 1-Lipschitz Sharpness",
            "Paper #20 · Proves logarithmic divergence against O(N^-3) quartic suppression on 256-patch attention",
            "kloster-spectral-filtration-shannon",
        ),
        _dm_pub_row(
            "79% Fewer Cloud AI Calls With Zero log() Instructions on Commodity Laptops",
            "Paper #25 · 2.57x to 18.96x Two-Gear speedups and zero-heap C99/Rust edge kernels",
            "shannon-entropy-technology-edition",
            [
                ("CISA ICSA-25-140-11", "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11"),
                ("CERT/CC VU#805088", "https://www.kb.cert.org/vuls/id/805088"),
            ],
        ),
    ])

    publications_section = (
        '<section class="dm-section dm-publications" aria-labelledby="dm-pubs-h">'
        '<div class="dm-section-head">'
        '<div class="dm-section-head-copy">'
        '<h2 id="dm-pubs-h">Publications</h2>'
        '<p class="dm-section-deck">All 40 monographs publish as crawlable HTML, Highwire-tagged Scholar articles, and PDFs under 5 MB.</p>'
        '</div>'
        '<div class="dm-section-actions">'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}">View all publications</a>'
        '<a class="dm-outline-pill" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Scholar Archive</a>'
        '</div></div>'
        f'<div class="dm-pub-grid">{pub_rows}</div>'
        '</section>'
    )

    return "\n".join([
        hero_stage,
        lab_tabs,
        breakthroughs,
        latest_section,
        publications_section,
        render_geo_faq_band("home"),
    ])


def body_portfolio(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">Nicholas Michael Kloster</span>'
        '<h1>Security and AI Systems Portfolio</h1>'
        '<p class="hero-sub">Nicholas Michael Kloster discovers enterprise authentication and privilege-escalation flaws, '
        'builds 39-ISA static binary dissectors, and audits AI infrastructure across six assigned CVEs and 126 credentials.</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="mailto:{CONTACT}?subject=Engineering%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Request Technical Interview {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-pf-dossier">Generate Hiring Dossier</a>'
        f'{btn(ctx, "certifications", "Certifications and Training Archive", "btn-secondary")}'
        '<a class="btn btn-secondary" href="#sec-pf-record">Public Legal Record</a>'
        f'{btn(ctx, "projects", "Open Software Directory", "btn-quiet")}</div>'
        + render_social_chips()
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-hyper.png", "Portfolio", "Portfolio")
        + '<div class="metric-strip">'
        '<div class="metric-cell"><span class="metric-val">6 CVEs</span><span class="metric-lbl">Up to CVSS 9.0</span><span class="metric-note">Includes CISA ICSA-25-140-11</span></div>'
        '<div class="metric-cell"><span class="metric-val">Staff Sgt.</span><span class="metric-lbl">U.S. Army veteran</span><span class="metric-note">Two Afghanistan deployments</span></div>'
        '<div class="metric-cell"><span class="metric-val">126</span><span class="metric-lbl">Certifications</span><span class="metric-note">Federal cyber and military academies</span></div>'
        '<div class="metric-cell"><span class="metric-val">39+ ISAs</span><span class="metric-lbl">Binary analysis</span><span class="metric-note">646 verified cyber-physical tests</span></div>'
        '</div>'
        + render_drive_jump_bar([
            ("sec-pf-cves", "Disclosures and CVEs"),
            ("sec-pf-service", "Service and Credentials"),
            ("sec-pf-record", "Public Legal Record"),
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
        '<thead><tr><th scope="col">Advisory / CVE</th><th scope="col">Severity</th><th scope="col">Platform</th><th scope="col">Vulnerability class and impact</th><th scope="col">Reference</th></tr></thead>'
        f'<tbody id="pf-cve-body">{"".join(cve_rows)}</tbody></table></div>'
    )

    service_grid = '<div class="grid-3">' + "".join([
        card("United States Army Staff Sergeant",
             "Led infantry squads across two combat deployments to Afghanistan. Awarded the Army Commendation Medal with Combat C Device, a second Army Commendation Medal, the Army Achievement Medal, the Afghanistan Campaign Medal with Campaign Star, and the North Atlantic Treaty Organization Medal.",
             featured=True, code="Military leadership"),
        card("Emergency Telecom & Infrastructure Stewardship",
             "Served as Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Program Administrator managing crisis-communications readiness for military personnel, volunteered with Information Technology Disaster Resource Center, and held memberships in National Fire Protection Association and Federal Bureau of Investigation InfraGard.",
             featured=True, code="Critical infrastructure"),
        card("126 Credentials & Cyber Training",
             "Completed CompTIA Network+, Control Systems Security Master Professional, Defense Counterintelligence and Security Agency Industrial Security Basics, Ethical Hacking Essentials, 62 Department of Defense Cyber Crime Center courses, 17 Cybersecurity and Infrastructure Security Agency courses, 22 Federal Emergency Management Agency courses, 6 Texas A&M Engineering Extension Service certificates, and 3 Defense Acquisition University courses.",
             featured=True, code="Credentials and academies"),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "certifications", "Certifications and Training Archive", "btn-primary")}</div>'

    record_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">U.S. DOJ public record</span>'
        '<h3>Accountability &amp; Authorization-First Engineering</h3>'
        '<p>A federal grand jury in the Western District of Missouri indicted Nicholas Michael Kloster for unauthorized computer access, and he pleaded guilty prior to founding Nuclide Research. '
        'He accepts full responsibility without excuse for crossing authorization boundaries.</p>'
        '<p>Every tool in this archive operates offline on local files (Ablation, CryptoGate, CEROTTO, KEVLAR, Zoe, SafeConvert), and every vulnerability finding goes exclusively through official vendor PSIRT and CISA coordinated disclosure channels.</p>'
        '<div class="cta-row mt-10">'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking" target="_blank" rel="noopener noreferrer">U.S. DOJ Indictment Notice</a>'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking" target="_blank" rel="noopener noreferrer">U.S. DOJ Guilty Plea Notice</a>'
        '</div></div>'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">Medium and public accounts</span>'
        '<h3>Published Security Studies &amp; Social Accounts</h3>'
        '<p>External security essays on AI tool protocols, agent isolation, and GitHub engineering appear on Medium alongside the 40 monographs and 515 AI infrastructure field reports.</p>'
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
        '<div class="eq-card-head"><span class="atlas-code">Humanitarian safety bench: SafeConvert</span>'
        '<span class="eq-verdict">&lt;1 ms Escape zeroization</span></div>'
        '<h3>SafeConvert Cover-Mode Unit Converter &amp; Buffer Zeroization</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-cat">Measurement domain</label>'
        '<select id="pf-safe-cat" class="select-input">'
        '<option value="length">Length (Meters / Feet / Miles)</option>'
        '<option value="mass">Mass (Kilograms / Pounds / Ounces)</option>'
        '<option value="temp">Temperature (Celsius / Fahrenheit / Kelvin)</option>'
        '<option value="data">Binary Storage (MiB / GiB / Decimal MB)</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-input">Input value (press Escape to zeroize)</label>'
        '<input id="pf-safe-input" class="text-input" type="number" step="any" value="100">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-safe-reset" class="btn btn-primary">Quick Reset (Esc)</button>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">SafeConvert on GitHub</a>'
        '</div></div>'
        '<div id="pf-safe-out" aria-live="polite">Ready.</div>'
        '</div></div>'
    )

    dossier_builder = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">Zero-telemetry hiring dossier</span>'
        '<span class="eq-verdict">Plain-text CV or JSON</span></div>'
        '<h3>Generate Recruiter &amp; Hiring Committee Dossier</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-track">Target engineering track</label>'
        '<select id="pf-dossier-track" class="select-input">'
        '<option value="all">Full-Spectrum Principal Security, Binary &amp; AI Architect</option>'
        '<option value="vuln">Vulnerability Research &amp; 39-ISA Reverse Engineering</option>'
        '<option value="ai">AI Safety, Operational Metacognition &amp; LLM Infrastructure</option>'
        '<option value="systems">C99 / C++17 / Rust Kernels, GEM VDI &amp; Hardware</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-format">Output format</label>'
        '<select id="pf-dossier-format" class="select-input">'
        '<option value="text">Executive Plain-Text CV &amp; Disclosure Brief</option>'
        '<option value="json">Structured JSON Capability &amp; Social Manifest</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-org">Hiring team or organization (optional, local only)</label>'
        '<input id="pf-dossier-org" class="text-input" type="text" maxlength="90" placeholder="e.g., Product Security Team">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-dossier-copy" class="btn btn-primary">Copy Hiring Dossier</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Hiring%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Email Interview Request</a>'
        '</div></div>'
        '<pre id="pf-dossier-out" class="eq-output" aria-live="polite">Generating dossier...</pre>'
        '</div></div>'
    )

    inner_html = "\n".join([
        page_hero_window("Portfolio", "", top_inner),
        band("6 Assigned CVEs, CISA ICS Advisory & 4 Cisco Hardening Credits",
             "Nicholas Michael Kloster discovered every vulnerability below independently and coordinated each fix through vendor PSIRTs and CISA prior to disclosure.",
             cve_section, "pf-cves", label="Disclosures"),
        band("United States Army Leadership, Emergency Telecom & 126 Credentials",
             "Infantry leadership experience paired with binary analysis, industrial control systems, and digital forensics training.",
             service_grid, "pf-service", label="Service and credentials"),
        band("Public Legal Record, Medium Studies & Social Feeds",
             "Upfront public legal history published alongside external security studies and verified social accounts.",
             record_grid, "pf-record", label="Public record"),
        band("SafeConvert Humanitarian Safety Preview",
             "Offline personal-safety converter with WebCrypto AES-256-GCM vault design and sub-millisecond Escape zeroization.",
             safeconvert_bench, "pf-safeconvert", label="Humanitarian tool"),
        band("Hiring Dossier Builder",
             "Generates a plain-text CV or JSON capability manifest locally in the browser.",
             dossier_builder, "pf-dossier", label="Hiring dossier"),
    ])
    return _wrap_docs_shell(
        ctx,
        "portfolio",
        "Security & AI Systems Portfolio",
        [
            ("sec-pf-cves", "Disclosures & CVEs"),
            ("sec-pf-service", "Service & Credentials"),
            ("sec-pf-record", "Public Legal Record"),
            ("sec-pf-safeconvert", "SafeConvert"),
            ("sec-pf-dossier", "Hiring Dossier"),
        ],
        inner_html,
    )


def body_projects(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">144 open research programs and tools</span>'
        '<h1>Open Software Directory</h1>'
        '<p class="hero-sub">Inspect package contents on-site or download SHA-384-sealed archives across 144 open programs, '
        'spanning binary analysis, AI infrastructure scanning, MCP firewalling, and offline safety tools.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="{DRIVE_PUBLIC_FOLDER_URL}" target="_blank" rel="noopener noreferrer">Open Google Drive Software Folder {ARROW}</a>'
        f'{btn(ctx, "ablation", "Ablation Binary and Firmware Analyzer", "btn-secondary")}'
        f'{btn(ctx, "ai-infra", "AI Infrastructure Exposure Atlas", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-hyper.png", "Software", "Software")
        + render_drive_jump_bar([
            ("sec-proj-repos", "144 Programs"),
            ("sec-proj-secos", "Security OS Simulator"),
            ("sec-proj-servers", "12 Loopback Servers"),
            ("sec-proj-gallery", "26 Screenshots"),
        ])
    )

    repos_explorer = (
        '<div id="master-repos-explorer">'
        '<div class="metric-strip mb-20">'
        '<div class="metric-cell"><span class="metric-val">144</span><span class="metric-lbl">Open programs</span><span class="metric-note">Includes BARE, aimap, Ablation, Zoe</span></div>'
        '<div class="metric-cell"><span class="metric-val">Drive</span><span class="metric-lbl">Archive downloads</span><span class="metric-note">Secret-audited and SHA-384 sealed</span></div>'
        '<div class="metric-cell"><span class="metric-val">432</span><span class="metric-lbl">Ablation analyzers</span><span class="metric-note">39+ ISAs, taint, Z3, silicon passes</span></div>'
        '<div class="metric-cell"><span class="metric-val">220</span><span class="metric-lbl">GEM 3.0 modules</span><span class="metric-note">Spatial IR, VDI metafiles, verifiers</span></div>'
        '<div class="metric-cell"><span class="metric-val">1,008+</span><span class="metric-lbl">Indexed modules</span><span class="metric-note">Software, kernels, papers, suites</span></div>'
        '</div>'
        '<div id="repos-arsenal-bars" class="arsenal-bars mb-20" aria-label="1,008-Module Nuclide Software Arsenal Breakdown"></div>'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="repos-search-input">Search 144 open programs</label>'
        '<input id="repos-search-input" class="text-input" type="search" placeholder="Search 144 programs (e.g., BARE, aimap, ablation, zoe, kevlar, VisorGraph; press /)...">'
        '<label class="sr-only" for="repos-sort-select">Sort programs</label>'
        '<select id="repos-sort-select" class="select-input filter-select-sm">'
        '<option value="featured">Sort: Featured software</option>'
        '<option value="downloadable">Sort: Direct downloads first</option>'
        '<option value="alpha">Sort: Name (A-Z)</option>'
        '<option value="stack">Sort: Tech stack</option>'
        '</select>'
        '<button type="button" id="repos-reset-btn" class="btn-inline-sm">Reset</button>'
        '<span id="repos-count-label" class="filter-count" aria-live="polite">Showing 144 of 144 programs &amp; software</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter programs by category">'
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
        '<thead><tr><th scope="col">Loopback endpoint</th><th scope="col">Service</th><th scope="col">Role</th></tr></thead>'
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

    inner_html = "\n".join([
        page_hero_window("Open Software Directory", "", top_inner),
        band("Programs & Software Directory",
             "Select Inspect Program on any card to view package contents, README preview, and SHA-384 digest, or select Download (.zip) for Google Drive access.",
             repos_explorer, "proj-repos", label="Software directory"),
        band("Unified Security OS & CFG Min-Cut Simulator",
             "Traces how Ablation, Zoe, GEM OS 4 MB UMA Airlock, KEVLAR, and CEROTTO reduce external AI token volume by 91.26%.",
             render_security_os_simulator(), "proj-secos", label="Security OS"),
        band("12-Server Local Loopback Stack",
             "Local LLM, white-box tomography, Whisper ASR, Kokoro TTS, and GEM desktop services bind strictly to 127.0.0.1.",
             server_table, "proj-servers", label="Local runtime"),
        band("26-Screenshot Interface Gallery",
             "Select any screenshot to open the full-resolution keyboard-accessible viewer.",
             filter_bar + gallery_grid, "proj-gallery", label="Interface gallery"),
    ])
    return _wrap_studio_shell(
        ctx,
        "projects",
        "Software Inspector",
        [
            ("sec-proj-repos", "144 Programs"),
            ("sec-proj-secos", "Security OS"),
            ("sec-proj-servers", "Loopback Stack"),
            ("sec-proj-gallery", "26 Screenshots"),
        ],
        [
            ("Catalog", "144 tools (34 GitHub)"),
            ("Ablation passes", "432 analyzers"),
            ("GEM 3.0", "220 modules"),
            ("Loopback nodes", "12 local services"),
            ("CFG min-cut", "91.26% token cut"),
        ],
        inner_html,
    )


def body_ai_infra(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">33 categories, 111 platforms, 515 findings</span>'
        '<h1>AI Infrastructure Exposure Atlas</h1>'
        '<p class="hero-sub">Empirical posture measurements span 33 AI infrastructure categories, 111 surveyed platforms, 12 Nuclide Wires analyses, '
        'and 515 field reports with sensitive host identifiers redacted.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#sec-ai-wires">Read 12 Nuclide Wires {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-ai-posts">Search 515 Field Reports</a>'
        f'{btn(ctx, "projects", "Open Software Directory", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-sphere.png", "AI Infra", "AI Infrastructure")
        + render_drive_jump_bar([
            ("sec-ai-wires", "12 Nuclide Wires"),
            ("sec-ai-posts", "515 Field Reports"),
            ("sec-ai-platforms", "111 Platforms Table"),
            ("sec-ai-categories", "33 Categories"),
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
        '<label class="sr-only" for="ai-posts-search">Search 515 AI infrastructure field reports</label>'
        '<input id="ai-posts-search" class="text-input" type="search" placeholder="Search 515 findings by platform, CVE, vector DB, RAG, MCP, or ShadowRay (press /)...">'
        '<span id="ai-posts-count" class="filter-count" aria-live="polite">Loading 515 field reports...</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter field reports by type">'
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
        '<span id="ai-posts-page-info" class="filter-count">Page 1</span>'
        '<button type="button" id="ai-posts-next" class="btn btn-primary">Next 24 Reports &rarr;</button>'
        '</div>'
        '</div>'
    )

    platforms_section = (
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ai-plat-search">Filter 111 surveyed AI/LLM platforms</label>'
        '<input id="ai-plat-search" class="text-input" type="search" placeholder="Filter 111 platforms (e.g., Ollama, vLLM, MLflow, Weaviate, Langflow, Ray, BentoML)...">'
        '<span id="ai-plat-count" class="filter-count" aria-live="polite">111 surveyed platforms</span>'
        '</div></div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr><th scope="col">Cat</th><th scope="col">Platform</th><th scope="col">Tier</th><th scope="col">Confirmed hosts</th><th scope="col">Unauth rate</th><th scope="col">Posture signal</th></tr></thead>'
        '<tbody id="ai-atlas-plat-body"></tbody></table></div>'
    )

    cats_section = '<div id="ai-atlas-cat-grid" class="grid-3"></div>'

    inner_html = "\n".join([
        page_hero_window("AI Infrastructure Exposure Atlas", "", top_inner),
        band("12 Nuclide Wires: Architectural Security Analyses",
             "Select any Wire below to read the architectural findings and defensive mitigations.",
             wires_section, "ai-wires", label="Nuclide Wires"),
        band("515-Report Field Archive",
             "Search population surveys, redacted case studies, falsification results, and posture analyses.",
             posts_section, "ai-posts", label="515 field reports"),
        band("111 Surveyed AI & LLM Platforms",
             "Empirical authentication posture, confirmed host counts, and default exposure signals across 111 platforms.",
             platforms_section, "ai-platforms", label="111 platforms"),
        band("33 AI & LLM Infrastructure Categories",
             "Select any category card below to filter both the 111 Platforms ledger and the 515 Field Reports archive.",
             cats_section, "ai-categories", label="33 categories"),
    ])
    return _wrap_docs_shell(
        ctx,
        "ai-infra",
        "AI Infrastructure Atlas",
        [
            ("sec-ai-wires", "12 Nuclide Wires"),
            ("sec-ai-posts", "515 Field Reports"),
            ("sec-ai-platforms", "111 Platforms"),
            ("sec-ai-categories", "33 Categories"),
        ],
        inner_html,
    )


def body_ablation(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">Static and symbolic binary analysis (v3.11.0)</span>'
        '<h1>Ablation Binary and Firmware Analyzer</h1>'
        '<p class="hero-sub">Ablation analyzes compiled binaries and embedded firmware locally across 39+ architectures, '
        'cutting external AI tokens by 91.26% across 646 verified cyber-physical tests with zero cloud uploads.</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="https://github.com/Nicholas-Michael-Kloster/ablation/releases/tag/v3.11.0" target="_blank" rel="noopener noreferrer">Download Ablation v3.11.0 on GitHub {ARROW}</a>'
        '<a class="btn btn-secondary" href="#sec-ablation-updates">Release Log</a>'
        f'<a class="btn btn-secondary" href="{ctx.page("projects")}?program=ablation">Inspect Ablation in Open Software Directory</a>'
        f'{btn(ctx, "capabilities", "Binary Format Matrix and Open Hardware", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-dipole.png", "Ablation", "Ablation diagram")
        + render_drive_jump_bar([
            ("sec-ablation-updates", "Release Log"),
            ("sec-ablation-highlights", "Architecture"),
            ("sec-ablation-explorer", "6-Layer Stack Explorer"),
            ("sec-ablation-suite", "Security Software"),
        ])
    )

    updates_section = (
        '<div id="ablation-updates-stream">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ablation-updates-search">Search Ablation releases</label>'
        '<input id="ablation-updates-search" class="text-input" type="search" placeholder="Search Ablation releases by version, target, ISA, or module...">'
        '<span id="ablation-updates-count" class="filter-count" aria-live="polite">Loading Ablation releases...</span>'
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
        card("Direct Binary & Firmware Analysis (v3.11.0)",
             "Ablation dissects compiled binaries, container images, and embedded firmware locally across 39+ ISAs, including zero-mount WIC/ext4, FELIX FPGA, ROOT, and aria2 modules. Validated across six assigned CVEs and CISA ICSA-25-140-11.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/ablation/releases/tag/v3.11.0" target="_blank" rel="noopener noreferrer">Ablation v3.11.0 on GitHub {ARROW}</a> &middot; <a class="editorial-link" href="{ctx.page("projects")}?program=ablation">Open Software Directory {ARROW}</a>',
             featured=True, code="Release v3.11.0"),
        card("zoe-partition & Local Constellation (91.26% Cut)",
             "Couples Edmonds-Karp CFG min-cut slicing, seven inverse-spine engines, Qwen4-35B-A3B white-box gating, and Theorem 15 cross-family checks against Ollama gemma4:e4b to resolve 80.0% of tasks locally and cut billed tokens by 91.26% (Paper #26).",
             f'<a class="editorial-link" href="https://papers.nuclide-research.com/qwen4-whitebox-equation-partitioning/" target="_blank" rel="noopener noreferrer">Paper #26 on Scholar Archive {ARROW}</a>',
             featured=True, code="91.26% token reduction"),
        card("Six-Layer Cyber-Physical Analyzers",
             "Standard-library analyzers parse LabVIEW 8.2 PE LVAR/DFDS heaps, Siemens S7-300 MC7, EtherType 0x8765 captures, 4.32 GB ZynqMP rootfs tars, 4-layer Vivado AXI/DTBO/ELF maps, Wupper PCIe DMA, and 4-SLR Versal xcvp1802 XSA files (646/646 tests).",
             featured=True, code="646 / 646 tests"),
    ]) + '</div>'

    sec_repos = render_active_public_repos_grid(ctx, limit=12)

    inner_html = "\n".join([
        page_hero_window("Ablation v3.11.0", "", top_inner),
        band("Ablation Release Log",
             "Engineering releases, reverse-engineering waves, ISA decoders, and verification benchmarks.",
             updates_section, "ablation-updates", label="Release log"),
        band("Static & Symbolic Analysis Capabilities",
             "Deterministic parsing with zero native target execution and bounded memory.",
             highlights, "ablation-highlights", label="Architecture"),
        band("6-Layer Cyber-Physical Stack Explorer",
             "Select any layer from SCADA/PLC down to 4-SLR Versal silicon to inspect diagrams, CLI invocations, and JSON receipts.",
             render_cyber_physical_explorer(ctx), "ablation-explorer", label="Stack explorer"),
        band("Flagship Security & Reverse-Engineering Software",
             "Inspect package contents and download audited .zip archives from the Open Software Directory.",
             sec_repos, "ablation-suite", label="Security software"),
        render_geo_faq_band("ablation"),
    ])
    return _wrap_studio_shell(
        ctx,
        "ablation",
        "Ablation Inspector",
        [
            ("sec-ablation-updates", "Release Log"),
            ("sec-ablation-highlights", "Architecture"),
            ("sec-ablation-explorer", "6-Layer Stack"),
            ("sec-ablation-suite", "Security Suite"),
            ("sec-faq-ablation", "Technical FAQ"),
        ],
        [
            ("Release", "v3.11.0"),
            ("ISA parity", "39+ architectures"),
            ("Cyber-physical", "646 / 646 tests"),
            ("zoe-partition", "91.26% token cut"),
            ("Execution", "0 target bytes run"),
        ],
        inner_html,
    )


def body_capabilities(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">39-ISA coverage, 0-ULP kernels, and assistive CAD</span>'
        '<h1>Binary Format Matrix and Open Hardware</h1>'
        '<p class="hero-sub">Nuclide Research pairs 39-ISA static binary coverage with 0-ULP six-runtime reference kernels, '
        'biomechanics telemetry, five assistive CAD kits, and offline safety tools.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Ablation Binary and Firmware Analyzer", "btn-primary")}'
        f'{btn(ctx, "projects", "Open Software Directory", "btn-secondary")}</div>'
    )
    top_inner = hero_emblem_split(ctx, top_copy, "assets/brand/gem-dipole.png", "Capabilities", "Capabilities")

    isa_cards = '<div class="grid-2">' + "".join(
        '<div class="atlas-card">'
        '<span class="atlas-code">Container and ISA family</span>'
        f'<h3>{esc(group)}</h3>'
        '<div class="tag-list">' + "".join(f'<span class="tag-badge">{esc(item)}</span>' for item in items) + '</div>'
        '</div>'
        for group, items in ISA_MATRIX
    ) + '</div>'

    kernels_hw = '<div class="grid-2">' + "".join([
        card("0-ULP 6-Runtime Reference Kernels",
             "C99, C++17, Rust, Python 3.12, JavaScript, and WebAssembly kernels compute bit-exact IEEE-754 words (0.000e+00 ULP drift, <= 45 MiB RAM, ASan/UBSan clean), paired with MOS 6502 and GEM 1986 VDI replay.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">zoe-metacog-gate on GitHub {ARROW}</a>',
             featured=True, code="C99 / C++17 / Rust / WASM"),
        card("GAM-1 Biomechanics & AM-1 Telemetry",
             "GAM-1 verifies joint kinematics and torque bounds across 88 pytest and ASan/UBSan checks; AM-1 replays a 300-second flight data recorder and decodes listen-only CAN and UDP frames.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Monorepo on GitHub {ARROW}</a>',
             featured=True, code="Kinematics and telemetry"),
        card("maison-zoe-hardware (5 Open Assistive CAD Kits)",
             "Parametric open-hardware assistive exoskeletons (zoe-gentle-arm, zoe-gentle-stride), binocular optics, smart textiles, and enclosures export to .DXF, .SCAD, and watertight .STL (109 geometry tests).",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">maison-zoe-hardware on GitHub {ARROW}</a>',
             featured=True, code="Open hardware CAD"),
        card("SafeConvert & Fieldglass",
             "SafeConvert provides offline personal safety with PBKDF2-SHA256 AES-256-GCM note encryption and sub-millisecond Escape zeroization; Fieldglass produces GPS-scrubbed optical focus-stacking plates and 2x4 Braille.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">SafeConvert on GitHub {ARROW}</a>',
             featured=True, code="Safety and optics"),
    ]) + '</div>'

    inner_html = "\n".join([
        page_hero_window("Capabilities", "", top_inner),
        band("39-ISA & Container Parity Matrix",
             "Ablation parses each binary format statically in bounded memory without executing untrusted payloads.",
             isa_cards, "cap-isa", label="ISA matrix"),
        band("Reference Kernels, Biomechanics & Open Hardware",
             "Public GitHub repositories with reproducible verification suites.",
             kernels_hw, "cap-open", label="Kernels and hardware"),
    ])
    return _wrap_docs_shell(
        ctx,
        "capabilities",
        "Binary Format & CAD",
        [
            ("sec-cap-isa", "39-ISA Parity Matrix"),
            ("sec-cap-open", "Kernels & Hardware"),
        ],
        inner_html,
    )


def body_equations(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">17 formulations and 6 client-side solvers</span>'
        '<h1>Unified Equations and Math Labs</h1>'
        '<p class="hero-sub">Six client-side JavaScript solvers evaluate all 17 unified equations, spanning Accessible Volume, '
        'Bandpass KKT, Poetic Resonance, Theorem 15 Consensus, and 6D Behavioral Color, with zero network calls.</p>'
        f'<div class="cta-row">{btn(ctx, "research", "Open Research Monographs", "btn-primary")}'
        f'{btn(ctx, "evidence", "Cyber-Physical Case Studies and Benchmarks", "btn-secondary")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-fresnel.png", "Equations", "Equations")
        + render_drive_jump_bar([
            ("sec-eq-evaluators", "6 Live SVG Solvers"),
            ("sec-eq-catalog", "17-Equation Catalog"),
        ])
    )

    eq_cards_html = []
    for eid, cat, name, formula, summary, refs in EQUATIONS:
        eq_num = eid.upper().replace("EQ", "EQ-")
        cat_lbl = EQ_CAT_LABELS.get(cat, cat)
        ref_badges = "".join(f'<span class="tag-badge">{esc(r)}</span>' for r in refs)
        eq_cards_html.append(
            f'<article class="eq-card" data-eq-id="{esc(eid)}" data-eq-cat="{esc(cat)}">'
            f'<div class="eq-card-head"><span class="atlas-code">{esc(eq_num)}</span>'
            f'<span class="tag-badge tag-badge-emerald">{esc(cat_lbl)}</span></div>'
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
        '<div class="eq-card-head"><span class="atlas-code">Lab 01: EQ-01, EQ-05, EQ-06</span>'
        '<span class="eq-verdict">Zero-tail-blowup solver</span></div>'
        '<h3>Accessible Volume A_tau(p) &amp; Quartic Sharpness M_4^(1/4)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-vol-preset">Probability distribution preset</label>'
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
        '<div class="eq-card-head"><span class="atlas-code">Lab 02: EQ-08</span>'
        '<span class="eq-verdict">Exact KKT bisection</span></div>'
        '<h3>Capped-Tsallis Bandpass Variational Solver p*(x)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-band-alpha"><span>Tsallis alpha (&gt; 1)</span><strong id="eq-band-alpha-val">1.75</strong></label>'
        '<input id="eq-band-alpha" class="eq-range" type="range" min="1.05" max="4.0" step="0.05" value="1.75"></div>'
        '<div class="eq-control"><label for="eq-band-tmin"><span>Craft floor tau_min</span><strong id="eq-band-tmin-val">0.020</strong></label>'
        '<input id="eq-band-tmin" class="eq-range" type="range" min="0.005" max="0.25" step="0.005" value="0.020"></div>'
        '<div class="eq-control"><label for="eq-band-tmax"><span>Cliche ceiling tau_max</span><strong id="eq-band-tmax-val">0.35</strong></label>'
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
        '<div class="eq-card-head"><span class="atlas-code">Lab 03: EQ-09 &amp; EQ-10</span>'
        '<span class="eq-verdict">Goldilocks S* = 6.8 bits</span></div>'
        '<h3>Poetic Resonance R(w) &amp; Chill Peak Detector</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-res-s"><span>Surprisal S (bits)</span><strong id="eq-res-s-val">6.80</strong></label>'
        '<input id="eq-res-s" class="eq-range" type="range" min="0.5" max="15.0" step="0.1" value="6.8"></div>'
        '<div class="eq-control"><label for="eq-res-hmeter"><span>Meter deviation H_meter</span><strong id="eq-res-hmeter-val">0.85</strong></label>'
        '<input id="eq-res-hmeter" class="eq-range" type="range" min="0.0" max="4.0" step="0.05" value="0.85"></div>'
        '<div class="eq-control"><label for="eq-res-dh"><span>Semantic shift DeltaH_sem</span><strong id="eq-res-dh-val">0.78</strong></label>'
        '<input id="eq-res-dh" class="eq-range" type="range" min="0.05" max="2.0" step="0.05" value="0.78"></div>'
        '<svg id="eq-res-svg" class="eq-svg-plot" viewBox="0 0 420 132" width="420" height="132" role="img" aria-label="Goldilocks surprisal curve with live Chill Peak marker"></svg>'
        '</div>'
        '<pre id="eq-res-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div>'
    )

    cons_calc = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">Lab 04: EQ-07 (Theorem 15)</span>'
        '<span class="eq-verdict">Echo-chamber detector</span></div>'
        '<h3>Cross-Family Brier Consensus &amp; Disagreement D_K</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-cons-mode">Ensemble regime</label>'
        '<select id="eq-cons-mode" class="select-input">'
        '<option value="coordinate">Healthy Cross-Family Coordination (D_K &gt; 0)</option>'
        '<option value="echo">Echo Chamber Collapse (Identical Priors, D_K = 0)</option>'
        '<option value="divergent">High-Conflict Split Ensemble</option>'
        '</select></div>'
        '<svg id="eq-cons-svg" class="eq-svg-plot" viewBox="0 0 420 116" width="420" height="116" role="img" aria-label="Theorem 15 Brier decomposition stacked bar chart"></svg>'
        '<p class="band-desc mb-0">Verifies M2_bar = M2(p_bar) + D_K without ground-truth labels.</p>'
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
        '<div class="eq-card-head"><span class="atlas-code">Lab 05: EQ-15 (Color Framework v2)</span>'
        '<span class="eq-verdict">6x6 Lyapunov coupling</span></div>'
        '<h3>6D Behavioral Color State Space (x_eff = clamp(M * x, 0, 1))</h3>'
        '<div class="eq-calc-grid">'
        f'<div id="eq-color-sliders">{color_sliders}</div>'
        '<div>'
        '<svg id="eq-color-swatch" class="eq-swatch-svg mb-14" viewBox="0 0 240 64" width="240" height="64" role="img" aria-label="6D blended behavioral color swatch">'
        '<rect x="2" y="2" width="236" height="60" rx="2" fill="#53A4C2"/></svg>'
        '<pre id="eq-color-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div></div></div>'
    )

    kong_calc = (
        '<div id="lab-volume" class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">Lab 06: Paper #40 Collapse Simulator</span>'
        '<span class="eq-verdict">Multi-agent collapse solver</span></div>'
        '<h3>Cluster-Quotiented Bandpass KKT vs. Multi-LLM Semantic Collapse (300 Rounds)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-kong-tmax"><span>Cluster monopoly ceiling tau_max</span><strong id="eq-kong-tmax-val">0.20</strong></label>'
        '<input id="eq-kong-tmax" class="eq-range" type="range" min="0.10" max="0.50" step="0.02" value="0.20"></div>'
        '<div class="eq-control"><label for="eq-kong-temp"><span>Baseline softmax temp T</span><strong id="eq-kong-temp-val">1.10</strong></label>'
        '<input id="eq-kong-temp" class="eq-range" type="range" min="0.60" max="2.00" step="0.05" value="1.10"></div>'
        '<div class="eq-control"><label for="eq-kong-syns"><span>Synonyms per cluster (24 clusters)</span><strong id="eq-kong-syns-val">8</strong></label>'
        '<input id="eq-kong-syns" class="eq-range" type="range" min="2" max="12" step="1" value="8"></div>'
        '<div class="eq-control"><label for="eq-kong-floor"><span>Bicameral gate floor V_floor</span><strong id="eq-kong-floor-val">1.30</strong></label>'
        '<input id="eq-kong-floor" class="eq-range" type="range" min="1.05" max="2.50" step="0.05" value="1.30"></div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-kong-reset" class="btn-inline-sm">Reset Lab 06 Defaults</button></div>'
        '<svg id="eq-kong-svg" class="eq-svg-plot" viewBox="0 0 420 146" width="420" height="146" role="img" aria-label="300-round semantic collapse trajectory comparing Softmax, Token KKT, and Cluster-Quotiented Bandpass KKT"></svg>'
        '</div>'
        '<pre id="eq-kong-out" class="eq-output" aria-live="polite">Simulating 300 rounds...</pre>'
        '</div></div>'
    )

    evaluators_wrap = '<div class="eq-lab">' + "\n".join([vol_calc, band_calc, res_calc, cons_calc, color_calc, kong_calc]) + '</div>'

    inner_html = "\n".join([
        page_hero_window("Unified Equations and Math Labs", "", top_inner),
        '<div id="equation-lab">',
        band("Interactive Equation Evaluators & Waterline Plots",
             "Six mathematical instruments running strictly in client-side JavaScript with zero network calls.",
             evaluators_wrap, "eq-evaluators", label="Interactive lab"),
        band("17-Equation Catalog",
             "Filter by mathematical family across all 17 formulations and runtime controls.",
             catalog_block, "eq-catalog", label="Equation atlas"),
        '</div>',
    ])
    return _wrap_studio_shell(
        ctx,
        "equations",
        "Solver Parameters",
        [
            ("sec-eq-evaluators", "6 Live SVG Solvers"),
            ("lab-volume", "Lab 06: Paper #40"),
            ("sec-eq-catalog", "17 Equations"),
        ],
        [
            ("Formulations", "EQ-01 .. EQ-17"),
            ("SymPy proofs", "20 (residual = 0)"),
            ("Goldilocks S*", "6.8 bits"),
            ("Tail suppression", "O(N^-3) quartic"),
            ("Runtime", "Client JS (0 net)"),
        ],
        inner_html,
    )


def body_research(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">40 technical reports and Scholar archive</span>'
        '<h1>Open Research Monographs</h1>'
        '<p class="hero-sub">Nicholas Michael Kloster publishes 40 technical reports (#01-#40 plus NR-TR-2026-CTM) across crawlable HTML, '
        'Highwire-tagged Google Scholar pages, and searchable PDFs under 5 MB.</p>'
        '<div class="cta-row">'
        f'<a class="btn btn-primary" href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Google Scholar Archive {ARROW}</a>'
        f'<a class="btn btn-secondary" href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">HTML Papers Index {ARROW}</a>'
        f'{btn(ctx, "equations", "Unified Equations and Math Labs", "btn-secondary")}'
        f'{btn(ctx, "certifications", "Certifications and Training Archive", "btn-quiet")}</div>'
    )
    top_inner = hero_emblem_split(ctx, top_copy, "assets/brand/gem-phase.png", "Research", "Research")

    controls = (
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="monograph-search">Search 40 monographs</label>'
        '<input id="monograph-search" class="text-input" type="search" placeholder="Search 40 monographs by title, number, theorem, or domain (press /)...">'
        '<button type="button" id="monograph-sort-btn" class="btn-inline-sm" data-sort-dir="asc">Order: #01 -&gt; #40</button>'
        '<span id="monograph-count" class="filter-count" aria-live="polite">Showing 40 of 40 monographs</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter monographs by topic">'
        '<button type="button" class="filter-pill is-active" data-paper-filter="all" aria-pressed="true">All (40)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="spectral" aria-pressed="false">Spectral &amp; Metacognition (14)</button>'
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
        grp_lbl = PAPER_GROUP_LABELS.get(group, group)
        cards.append(
            f'<article class="paper-card" data-paper-id="{esc(pid)}" data-paper-group="{esc(group)}">'
            f'<div class="paper-meta"><span>Monograph #{esc(pid)} &middot; {esc(date_str)}</span>'
            f'<span class="tag-badge tag-badge-emerald">{esc(grp_lbl)}</span></div>'
            f'<h3>{esc(title)}</h3>'
            f'<p class="paper-summary">{esc(summary)}</p>'
            '<details><summary>Archive slug, PDF link, and checksum provenance</summary>'
            f'<p class="paper-summary mt-10">Canonical slug: <code>{esc(clean_slug)}</code> &middot; '
            f'GitHub archival PDF: <a class="editorial-link" href="{esc(gh_pdf_url)}" target="_blank" rel="noopener noreferrer"><code>papers/{esc(pdf_slug)}</code></a>. '
            'Verified against Nicholas-Michael-Kloster/research-papers SHA-256 checksums and Highwire citation metadata.</p>'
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
        '<span class="atlas-code">Companion technical report: NR-TR-2026-CTM</span>'
        '<h3>Conversational Trajectory Manipulation (CTM): Error-Correction Hijacking &amp; Geometric Bounds</h3>'
        '<p>Standalone companion report accompanying the 40 monographs (#01-#40) on error-correction hijacking and geometric trajectory bounds.</p>'
        '<div class="paper-actions">'
        f'<a class="btn-inline-sm" href="https://www.nuclide-research.com/papers/ctm-conversational-trajectory-manipulation" target="_blank" rel="noopener noreferrer">Read on Site {ARROW}</a>'
        '<a class="btn-inline-sm" href="https://papers.nuclide-research.com/ctm-conversational-trajectory-manipulation/" target="_blank" rel="noopener noreferrer">Scholar Page</a>'
        '<a class="btn-inline-sm" href="https://papers.nuclide-research.com/pdf/ctm-conversational-trajectory-manipulation.pdf" target="_blank" rel="noopener noreferrer">Direct PDF</a>'
        '<a class="btn-inline-sm" href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">40-Paper Directory</a>'
        '</div></div>'
    )

    archive = '<div id="monograph-archive">' + controls + '<div id="monograph-grid" class="monograph-grid">' + "".join(cards) + '</div>' + ctm_companion + '</div>'

    inner_html = "\n".join([
        page_hero_window("Research Monographs", "", top_inner),
        band("40-Paper Monograph Index",
             "Search by title or theorem keyword, read any monograph online, download its PDF, or copy BibTeX.",
             archive, "research-archive", label="Monographs #01-#40"),
        band("Technical Briefing Decks",
             "Downloadable 16:9 slide decks summarizing inverse-spine binary analysis and behavioral tomography proofs.",
             '<div class="grid-2">' + "".join([
                 card("8-Book Inverse Spine & Zero-Token Proof (10 Slides)",
                      "Summarizes the seven inverse-spine engines (14.73x dominator speedup, 86.53% SCC worklist reduction) and 96.28% corpus token reduction.",
                      f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_8book_inverse_spine_proof.pptx" target="_blank" rel="noopener noreferrer">Open Inverse-Spine PPTX on GitHub {ARROW}</a>',
                      featured=True, code="Technical deck"),
                 card("7-Equation Behavioral Tomography Live Proof",
                      "Visualizes white-box layer tomography across Qwen2.5-0.5B, SmolLM2-135M, and ESM-2-8M with selective abstention charts.",
                      f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_behavioral_tomography_7eq_proof.pptx" target="_blank" rel="noopener noreferrer">Open 7-Eq Proof PPTX on GitHub {ARROW}</a>',
                      featured=True, code="Technical deck"),
             ]) + '</div>',
             "research-decks", label="Presentations"),
        render_geo_faq_band("research"),
    ])
    return _wrap_docs_shell(
        ctx,
        "research",
        "Open Research Monographs",
        [
            ("sec-research-archive", "40 Monographs"),
            ("sec-research-decks", "Briefing Decks"),
            ("sec-faq-research", "Technical FAQ"),
        ],
        inner_html,
    )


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
        '<span class="eyebrow">9-Sister council and 3D neuroanatomy</span>'
        '<h1>Zoe Local Research Workspace</h1>'
        '<p class="hero-sub">Zoe routes missions across nine specialized roles, renders the 240,376-triangle Dorothy 3D Brain Observatory, '
        'and redacts sensitive lab identifiers locally in the browser.</p>'
        '<div class="constitutional-banner mb-14">'
        '<strong>Non-clinical computational research notice:</strong> '
        'advisory_only=True | clinical_action_authorized=False | cure_claim=False | wet_lab_validation_required=True | '
        'sentience_claimed=False | zoe_clone_claimed=False | l5_agi_qualified=False. All neuroanatomy, receptor-signaling, '
        'and botanical modeling tools are computational research instruments requiring independent wet-lab validation.'
        '</div>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#lab-handoff-demo">Try Local Redaction Demo {ARROW}</a>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Monorepo on GitHub</a>'
        f'{btn(ctx, "equations", "Unified Equations and Math Labs", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-torus.png", "Zoe", "Zoe")
        + render_drive_jump_bar([
            ("sec-zoe-honeycomb", "9-Sister Council Router"),
            ("sec-zoe-ecosystem", "Companion Repositories"),
            ("sec-zoe-dorothy", "Dorothy 3D Brain"),
            ("sec-zoe-lab-demo", "Lab Vault Redaction"),
        ])
    )

    router_controls = (
        '<div class="filter-bar mb-14">'
        '<div class="filter-top">'
        '<label class="sr-only" for="sister-route-input">Route a mission across the 9 Sisters</label>'
        '<input id="sister-route-input" class="text-input" type="text" value="Verify GEM VDI vector layout and SHA-384 binary audit">'
        '<button type="button" id="sister-route-btn" class="btn btn-primary">Assign 3-Chair Council (0 Tokens)</button>'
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
        '<span class="atlas-code">Zoe-OS, slot 1 (0, 0)</span>'
        '<h3>Zoe - Center</h3>'
        '<p>Central coordinator, constitutional lead, Kloster A_tau(p) stem routing, and non-clinical neuro-oncology synthesis.</p>'
        '</div></div>'
    )

    ecosystem_cards = '<div class="grid-3">' + "".join([
        card("Zoe Frontier OS & 7-Engine Inverse Spine",
             "Pairs an isolated workstation plane with seven deterministic inverse-spine engines achieving 7,701x MRK folding at zero tokens, 72.02% stripped firmware CFG reduction, and 2.46 ms erasure recovery.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/inverse-spine-live-proof/LIVE_PROOF_REPORT.md" target="_blank" rel="noopener noreferrer">Inverse-Spine Proof Report on GitHub {ARROW}</a>',
             featured=True, code="Verified live proofs"),
        card("Graphics Environment Manager (GEM)",
             "Provides modernized GEM Spatial IR, a Cairo/GTK workbench, and a signed VDI metafile verifier over a 4 MB shared-memory airlock.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager" target="_blank" rel="noopener noreferrer">GEM SDK on GitHub {ARROW}</a>',
             featured=True, code="Public repository"),
        card("Fieldglass",
             "Runs GPS-scrubbed optical focus-stacking tomography and exports vector SVG plates alongside 2x4 Unicode Braille broadsides.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/fieldglass" target="_blank" rel="noopener noreferrer">Fieldglass on GitHub {ARROW}</a>',
             featured=True, code="Public repository"),
        card("Zoe AZA",
             "Provides synchronized local audio DSP, vector layout, and operational metacognition tools.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-aza" target="_blank" rel="noopener noreferrer">Zoe AZA on GitHub {ARROW}</a>',
             featured=True, code="Public repository"),
        card("maison-zoe-hardware",
             "Publishes five open-hardware assistive CAD kits (.DXF, .SCAD, .STL) verified across 109 geometry tests.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">maison-zoe-hardware on GitHub {ARROW}</a>',
             featured=True, code="Public repository"),
        card("SafeConvert",
             "Provides zero-network document sanitation and personal safety tools inside a unit-converter shell.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">SafeConvert on GitHub {ARROW}</a>',
             featured=True, code="Public repository"),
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
  <span class="tag-badge tag-badge-emerald">Local browser demo, zero network calls</span>
  <h3 class="mt-14">Local Research Redaction &amp; Re-Hydration Demo</h3>
  <p class="band-desc">Redact protected lab terms, compound identifiers, biological sequences, IRB IDs, and local paths in the browser before passing a prompt to an external model, then restore real identifiers locally.</p>
  <div class="lab-demo-grid">
    <div>
      <div class="field-group">
        <label class="field-label" for="lab-protected-terms">Protected words (comma-separated)</label>
        <input id="lab-protected-terms" class="text-input" type="text" value="GENE-NOVEL-42, Assay-X7">
      </div>
      <div class="field-group">
        <label class="field-label" for="lab-draft-input">Raw draft (stays local)</label>
        <textarea id="lab-draft-input" class="lab-textarea" rows="5">Update the Python chart script for GENE-NOVEL-42 in Assay-X7.
Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).
Compound CMPD-8841 tested on &gt;seq_target_01 ACGTACGTACGTACGTACGTAGG.</textarea>
      </div>
      <div class="cta-row">
        <button type="button" id="lab-scan-btn" class="btn btn-primary">Redact Locally</button>
        <button type="button" id="lab-sample-btn" class="btn btn-secondary">Reset Sample</button>
      </div>
    </div>
    <div>
      <span class="field-label">Clean prompt (safe for external AI)</span>
      <pre id="lab-sanitized-output" class="lab-output-box"></pre>
      <div id="lab-redaction-stats" class="lab-stat-row" aria-live="polite"></div>
      <div class="cta-row mt-10">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted Prompt</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Real Names Locally</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden mt-10">
        <span class="field-label">Restored reply</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    inner_html = "\n".join([
        page_hero_window("Zoe Local Research Workspace", "", top_inner),
        band("9-Sister Honeycomb Hex Map & Mission Router",
             "Enter any task to compute the 3-Chair Council (Lead, Support, Verifier) or select a hexagon to inspect its coordinates and Kloster lens.",
             honeycomb_html, "zoe-honeycomb", label="Honeycomb council"),
        band("Public Zoe, GEM & Open-Hardware Repositories",
             "Companion operating planes, optical instruments, and assistive hardware kits hosted on GitHub.",
             ecosystem_cards, "zoe-ecosystem", label="Ecosystem"),
        band("Dorothy 3D Brain Observatory & Local Q&A",
             "Filter across 3D tissue shaders, MNI152 slices, Brodmann atlases, and mobile neuroimaging views.",
             zoe_gallery, "zoe-dorothy", label="3D observatory"),
        band("Zero-Network Lab Vault Redaction",
             "Demonstrates client-side token substitution and local re-hydration with zero outbound requests.",
             lab_demo_html, "zoe-lab-demo", label="Privacy boundary"),
        render_geo_faq_band("zoe"),
    ])
    return _wrap_studio_shell(
        ctx,
        "zoe",
        "Zoe Runtime Inspector",
        [
            ("sec-zoe-honeycomb", "9-Sister Router"),
            ("sec-zoe-ecosystem", "Repositories"),
            ("sec-zoe-dorothy", "Dorothy 3D Brain"),
            ("sec-zoe-lab-demo", "Lab Vault"),
            ("sec-faq-zoe", "Technical FAQ"),
        ],
        [
            ("Council grid", "9 Sisters (0 tokens)"),
            ("Cortex mesh", "240,376 triangles"),
            ("Brodmann areas", "52 MNI152 coords"),
            ("Clinical auth", "False (advisory only)"),
            ("Redaction", "Local browser only"),
        ],
        inner_html,
    )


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
        f'<div class="cp-json-head"><span>{esc(receipt_title)}</span><span>Read-only static receipt</span></div>'
        f'<pre class="cp-json-box"><code>{esc(receipt_text)}</code></pre>'
        '</div></article>'
    )


def body_evidence(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">Empirical validation and negative controls</span>'
        '<h1>Cyber-Physical Case Studies and Benchmarks</h1>'
        '<p class="hero-sub">Four reverse-engineering case studies verify 646 tests across SCADA, Ethernet wire captures, ZynqMP PCIe DMA, '
        'and 4-SLR Versal silicon alongside preserved negative controls and SHA-384 checksums.</p>'
        f'<div class="mono-disclaimer-banner mb-14">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Ablation Binary and Firmware Analyzer", "btn-primary")}'
        f'{btn(ctx, "ai-infra", "AI Infrastructure Exposure Atlas", "btn-secondary")}'
        f'{btn(ctx, "research", "Open Research Monographs", "btn-quiet")}</div>'
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-phase.png", "Evidence", "Evidence")
        + render_drive_jump_bar([
            ("sec-ev-metacog", "Benchmarks and Proofs"),
            ("sec-ev-decks", "Technical Decks"),
            ("sec-case-study-1", "Case 1: SCADA / MC7"),
            ("sec-case-study-2", "Case 2: 0x8765 Race"),
            ("sec-case-study-3", "Case 3: ZynqMP / DMA"),
            ("sec-case-study-4", "Case 4: 4-SLR Versal"),
            ("sec-ev-verify", "SHA-384 Seal"),
        ])
    )

    cs1 = _render_case_study(
        ["Case study 01: OT / SCADA & PLC", "Samples 065ecdf289c3 & 009556219900", "ablation labview + step7", "118 / 118 tests pass"],
        "Compiled LabVIEW 8.2 Windows PE executables strip graphical block diagrams while embedding an LVAR resource archive inside the PE overlay. Using bounded zlib decompression (64 MiB ceiling, zero native execution), ablation labview unpacks 18 embedded VIs from ISCOOL.exe, verifies 48-byte BDPW lock records against MD5(''), and recovers RFC 1006 TPKT/COTP Connection Request frames paired with Siemens S5 FETCH/WRITE telegrams targeting DB10 and DB20.",
        "On the PLC tier, ablation step7 joins dBase III/IV tables (SYMLIST.DBF, SUBBLK.DBF/.DBT 0x8B memo streams, and BSTCNTOF.DBF vs. BSTCNTON.DBF) in memory while redacting creator names. Across HRS slit control (19 blocks, 30 symbols, 12 MC7 call edges), S7-300 MC7 disassembly traces OB1 -> UC FC 1 across 70 0B area pointers, mapping analog inputs PIW 272..286 and 13-bit BCD RF words on PQW 10.",
        _render_case_table(
            ["Artifact / Layer", "Container / Section", "Recovered structure or opcode", "Verified target / I/O mapping"],
            [
                [("ISCOOL.exe (LabVIEW 8.2 PE)", True), ("PE .rsrc / LVAR -> DFDS", True), ("Bounded zlib heap + BDPW check", False), ("18 VIs recovered; 0 bytes executed", False)],
                [("Open_RFC1006.vi -> DFDS", True), ("TCP/102 TPKT + COTP CR", True), ("03 00 00 16 ... E0 (TSAP)", True), ("Passive ISO-on-TCP PLC handshake", False)],
                [("S5_FetchWrite.vi -> DFDS", True), ("Siemens S5-on-TCP PDU", True), ("Opcode 0x03 WRITE / 0x05 FETCH", True), ("DB10 writes; DB20 readback", True)],
                [("SUBBLK.DBF / SUBBLK.DBT", True), ("dBase IV 0x8B MC7 Memo", True), ("OB1 -> UC FC 1 (skip 70 0B ptrs)", True), ("19 blocks, 30 symbols, 12 call edges", False)],
                [("FC 1 Peripheral I/O & Drift", True), ("S7-300 Process / Periph", True), ("L PIW 272..286 / T PQW 10", True), ("13-bit BCD RF + BSTCNTON drift", False)],
            ],
        ),
        "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "Case study 01 CLI verification receipt",
        '{\n  "case_study": "01_scada_labview_to_step7_mc7",\n  "labview_pe": {"archive_prefix": "065ecdf289c3", "vis": 18, "heaps": ["LVAR", "UCRF", "DFDS", "BDPW"]},\n  "step7_plc": {"archive_prefix": "009556219900", "blocks": 19, "symbols": 30, "mc7_edges": 12, "call_chain": "OB1 -> UC FC 1"},\n  "privacy_redaction": {"redact_names": true, "leaked_personal_names": 0},\n  "unit_tests": "118/118 pass"\n}',
    )

    cs2 = _render_case_study(
        ["Case study 02: L2 wire forensics", "2,001 & 212,418 frames", "ablation daq (EtherType 0x8765)", "83 / 83 tests pass"],
        "Detector readout benches exchange raw Ethernet II frames using EtherType 0x8765 between FPGA MAC e0:dd:cc:bb:aa:00 and host NICs without TCP/IP headers. Dissecting wireshark_funny_packet_5740.pcap (2,001 frames sliced from live indices 4000..6000), ablation daq proves the bidirectional counter invariant N_orig = hsio_seq + host_seq + 1, mapping saved packet #1741 to live Frame 5740.",
        "Every frame passes CCITT 0x1021 CRC-16 checks (seed 0x8765), ruling out physical bit flips. Inter-frame timing shows Frame 5740 arrives 77 microseconds early as an unsolicited 0xd000 pre-ACK FPGA FIFO flush, shifting Stream 0x01 ahead by one event across 15 readout bursts. Across the companion 212,418-frame strobe_delay.txt.gz trace, streaming analysis detects six physical GMII 0x6501 and 0x87ee byte-slips.",
        _render_case_table(
            ["Capture / Frame", "Wire header and sequence", "CRC-16 / Opcode state", "Forensic root cause and impact"],
            [
                [("Slice #1..#1740 (Live 4000..5739)", True), ("EtherType 0x8765 lockstep", True), ("CCITT 0x1021 CRC OK", True), ("N_orig = hsio_seq + host_seq + 1 holds", False)],
                [("Saved #1741 (Live Frame 5740)", True), ("e0:dd:cc:bb:aa:00 -> Host", True), ("0xd000 UNSOLICITED_PRE_ACK", True), ("77 us FPGA FIFO flush race before ACK", False)],
                [("Saved #1742..#2001 (15 Bursts)", True), ("Stream 0x01 vs Siblings", True), ("CCITT 0x1021 CRC OK", True), ("Stream 0x01 shifted +1 event ahead", False)],
                [("strobe_delay.txt.gz (212,418 frms)", True), ("6 frames w/ 0x6501 or 0x87ee", True), ("GMII_MAC_ETHERTYPE_SLIP", True), ("1-byte physical GMII RX byte-slip", False)],
            ],
        ),
        "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "Case study 02 CLI verification receipt",
        '{\n  "case_study": "02_hsio_0x8765_packet_5740_and_gmii_slips",\n  "pcap_digest": "d5242173f9bf",\n  "frames_analyzed": 2001,\n  "sequence_formula": "N_orig = hsio_seq + host_seq + 1",\n  "anomalous_frame": {"saved_packet": 1741, "live_frame": 5740, "inter_frame_us": 77, "opcode": "0xd000", "stream_01_offset": "+1 across 15 bursts"},\n  "unit_tests": "83/83 pass"\n}',
    )

    cs3 = _render_case_study(
        ["Case study 03: ZynqMP, AXI/UIO & PCIe DMA", "4.32 GB rootfs; 13/13 UIO; 1,412 BAR regs", "fit + rootfs + hwmap + aximap + daq + ltx", "93/93 & 163/163 tests pass"],
        "On the Zynq UltraScale+ XCZU4EG TE0807 embedded Linux stack, ablation rootfs, fit, and hwmap stream a 4.32 GB (122,813-entry) tar archive in bounded memory, isolate a 2,090,907-byte raw bitstream delta between BOOT.BIN and .bit.bin, flag unsigned FIT boot configurations, and map /dev/i2c-13 and /dev/i2c-5 buses. Four-layer ablation aximap correlation matches 13 of 13 Linux .dtbo generic-uio nodes against Vivado .bd JSON, VHDL registers, and 422 ELFs while flagging /root/s-EMPT chmod go+rw /dev/uio*.",
        "On the host PCIe plane, ablation daq parses 37 FELIX regmap YAML schemas (1,412 BAR0/1/2 registers, 4,924 bitfields) and audits wupper and cmem_rcc kernel drivers, flagging unchecked remap_pfn_range() physical mapping on 0666 device nodes. In parallel, ablation ltx audits 35 Vivado/ChipScope .ltx/.cdc manifests, exposing 8,684 tapped RTL bits and 40 writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000.",
        _render_case_table(
            ["Subsystem / Target", "Physical aperture or bus", "Scale / Verified count", "Security or architectural finding"],
            [
                [("ZynqMP Rootfs & XCZU4EG PL", True), ("BOOT.BIN vs .bit.bin + FIT", True), ("4.32 GB / 122,813 entries", True), ("2,090,907-byte PL diff; unsigned FIT", False)],
                [("12x emp_lpgbt + itkspp2", True), ("0xA0000000..0xA00C0000", True), ("13/13 DTBO UIO & GIC 89..108", True), ("/root/s-EMPT sets 0666 on /dev/uio*", False)],
                [("wupper.ko & cmem_rcc.ko", True), ("/dev/wupper & /dev/cmem_rcc", True), ("22 kernel driver findings", True), ("Unchecked remap_pfn_range() on 0666 nodes", False)],
                [("Vivado LTX & ChipScope CDC", True), ("0x000003FFC0000000 NoC Hub", True), ("35 manifests, 8,684 RTL bits", True), ("40 runtime-writable AXIS_VIO_V1 nets", False)],
            ],
        ),
        "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --json && ablation daq felix-source --json && ablation ltx fpga_dir --json",
        "Case study 03 CLI verification receipt",
        '{\n  "case_study": "03_zynqmp_uio_wupper_dma_and_ltx_debug_hubs",\n  "zynqmp_rootfs": {"tar_gb": 4.32, "entries": 122813, "pl_diff_bytes": 2090907},\n  "axi_uio_reconciliation": {"matched": "13/13", "unmapped": 0, "elfs": 422, "uio_mode": "0666 via /root/s-EMPT"},\n  "wupper_pcie_dma": {"bar_registers": 1412, "bitfields": 4924, "critical": "DAQ-DRV-ARBITRARY-PHYS-MMAP"},\n  "ltx_debug_probes": {"track4_manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40}\n}',
    )

    cs4 = _render_case_study(
        ["Case study 04: 4-SLR Versal ACAP silicon", "VPK180 & 4x GCM4 XSA (948.51 MB)", "ablation xsa (xcvp1802 SSIT + MicroBlaze)", "189 / 189 tests pass"],
        "Versal Premium xcvp1802 devices split programmable logic, NoC routers, and GTM transceivers across four Super Logic Regions (SLR0..SLR3). Streaming VPK180 project-spec.tar.gz (92.15 MB, 147 files) and four Vivado 2025.2 gcm4_*.xsa containers (948.51 MB) through XXE-safe XML parsers, ablation xsa reconciles 31,256 CDO v2.0 configuration commands and 21 SsitSyncSlaves die barriers.",
        "Comparing hardware handoffs traces scaling from single-SLR bring-up (one 64 KiB ipb_axi endpoint at 0x201_0000_0000 and 2 SLR0 RAMB36 blocks) to 4-SLR production readout (four ipb_axi_slr0..3 endpoints and 410 Core1990 RAMB36 FIFOs across SLR0, SLR2, and SLR3). A pure-Python EM_MICROBLAZE decoder recovers 99.88% of plm.elf .text (366 CFG functions) and 100.00% of psm_fw.elf .text (187 CFG functions).",
        _render_case_table(
            ["Versal layer / Artifact", "Target address or die", "VPK180 baseline", "Production 4x GCM4 scaling / audit"],
            [
                [("Silicon & SSIT CDO v2.0", True), ("SLR0..SLR3 (xcvp1802)", True), ("31,256 CDO cmds, 21 SsitSyncSlaves", True), ("4x Vivado 2025.2 XSA (948.51 MB)", False)],
                [("64-Bit NoC IPbus Apertures", True), ("0x201_0000_0000 -> 0x203_...", True), ("1x 64 KiB ipb_axi @ 0x20100000000", True), ("4x ipb_axi_slr0..3 endpoints", True)],
                [("Dual-Schema .mmi BRAM Map", True), ("RAMB36 Tile Coordinates", True), ("2 RAMB36 in SLR0 (X2Y48..X2Y49)", True), ("410 Core1990 RAMB36 across SLR0/2/3", False)],
                [("PMC & FPD MicroBlaze FW", True), ("plm.elf & psm_fw.elf", True), ("99.88% plm (366 CFG) + 100% psm (187 CFG)", True), ("21 XPlmi_Ssit* + 63 XSecure_* + 6 OS findings", False)],
            ],
        ),
        "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "Case study 04 CLI verification receipt",
        '{\n  "case_study": "04_versal_4slr_xcvp1802_ssit_and_microblaze_plm_psm",\n  "vpk180_archive": {"digest": "ccbec5f2a75c", "cdo_commands": 31256, "ssit_sync_slaves": 21},\n  "noc_and_mmi_scaling": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n  "microblaze_firmware": {"plm_elf_pct": 99.88, "psm_fw_elf_pct": 100.0},\n  "unit_tests": "189/189 pass"\n}',
    )

    metacog_table = (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        '<thead><tr><th scope="col">Experiment / Benchmark</th><th scope="col">Measured outcome</th><th scope="col">Control or caveat</th></tr></thead>'
        '<tbody>'
        '<tr><td><strong>zoe-metacog-gate (4-tier cascade)</strong></td><td class="mono-cell">2.57x speedup; 71.8% fewer local tokens</td><td>Two-Gear White-Box reaches 18.96x speedup and 94.3% token cut</td></tr>'
        '<tr><td><strong>100-prompt zero-log() router</strong></td><td class="mono-cell">17.0% -&gt; 79.0% local routing</td><td>Decides sub-millisecond without transcendental log() calls</td></tr>'
        '<tr><td><strong>Qwen4-35B-A3B CFG min-cut (30 tasks)</strong></td><td class="mono-cell">91.26% paid token cut (16,255 -&gt; 1,217)</td><td>Resolves 80.0% of tasks locally via top_logprobs=16 + Edmonds-Karp</td></tr>'
        '<tr><td><strong>Speculative decoding (Vulkan vs. prose)</strong></td><td class="mono-cell">1.27x - 1.48x speedup on Vulkan code</td><td>Preserved negative control: 0.85x slowdown on open-ended prose</td></tr>'
        '<tr><td><strong>3,000-trial six-tier ablation (Paper #21)</strong></td><td class="mono-cell">31.20% -&gt; 93.20% routing accuracy</td><td>Cuts unsafe blind commits from 42.20% to 4.00%</td></tr>'
        '<tr><td><strong>SymPy 1.14.0 &amp; Theorem 15 calibration</strong></td><td class="mono-cell">16/16 proofs; algebraic residual = 0</td><td>Brier diversity D_K verified to 3.33e-16 across 1,920 HELEN trials</td></tr>'
        '<tr><td><strong>7-engine deterministic inverse spine</strong></td><td class="mono-cell">7,701x MRK fold; 72.02% live CFG cut</td><td>8/8 live proofs (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/inverse-spine-live-proof/LIVE_PROOF_REPORT.md" target="_blank" rel="noopener noreferrer">Proof report</a>)</td></tr>'
        '<tr><td><strong>Nielson (1999) CFG &amp; dominator A/B</strong></td><td class="mono-cell">14.73x rPO dominators; -86.53% SCC iters</td><td>301-block CFG parity verified (<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/nielson-ch1-6-improvements/IMPROVEMENT_BENCHMARK.md" target="_blank" rel="noopener noreferrer">A/B benchmark</a>)</td></tr>'
        '<tr><td><strong>Multi-ISA binary verification corpus</strong></td><td class="mono-cell">-89.44% to -91.19% SCC iterations</td><td>Verified across 22 vintage binaries spanning 7 ISAs with dual-pass parity</td></tr>'
        '<tr><td><strong>Inverse-spine partition benchmark</strong></td><td class="mono-cell">96.28% paid token cut (16,255 -&gt; 604)</td><td>Cuts 50.37% beyond baseline min-cut via cross-ISA crux caching</td></tr>'
        '</tbody></table></div>'
    )

    decks_grid = '<div class="grid-3">' + "".join([
        card("8-Book Inverse Spine & Zero-Token Proof (10 Slides)",
             "Walks through 7-engine inverse-spine parity, 14.73x rPostorder dominators, 86.53% SCC worklist reduction, and 96.28% token savings.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_8book_inverse_spine_proof.pptx" target="_blank" rel="noopener noreferrer">Inverse-Spine PPTX on GitHub {ARROW}</a>',
             featured=True, code="Presentation deck"),
        card("7-Equation Behavioral Tomography Proof (10 Slides)",
             "Visualizes white-box layer tomography and selective abstention curves across Qwen2.5-0.5B, SmolLM2-135M, and ESM-2-8M.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_behavioral_tomography_7eq_proof.pptx" target="_blank" rel="noopener noreferrer">7-Eq Tomography PPTX on GitHub {ARROW}</a>',
             featured=True, code="Presentation deck"),
        card("Math & Cryptanalysis Observatory Decks",
             "Covers progressive 7-equation exploration, trajectory analysis, and cryptanalysis benchmark expansion.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_progressive_math_7eq_exploration.pptx" target="_blank" rel="noopener noreferrer">Progressive Math PPTX {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/nuclide_crypto_room_executive_summary.pptx" target="_blank" rel="noopener noreferrer">Crypto Room PPTX {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_cryptanalysis_observatory_expansion.pptx" target="_blank" rel="noopener noreferrer">Observatory PPTX {ARROW}</a>',
             featured=True, code="Presentation decks"),
    ]) + '</div>'

    verify_cmd = (
        '<div class="cp-cmd-bar">'
        '<code class="cp-cmd-code">$ sha256sum -c SHA256SUMS.site &amp;&amp; python3 reseal.py</code>'
        '<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="sha256sum -c SHA256SUMS.site && python3 reseal.py">Copy Command</button>'
        '</div>'
    )

    inner_html = "\n".join([
        page_hero_window("Evidence", "", top_inner),
        band("AI/LLM Metacognition Benchmarks & Negative Controls",
             "Measured speedups, token reductions, and preserved negative controls.",
             metacog_table, "ev-metacog", label="Metacognition"),
        band("Executive Technical Slide Decks",
             "Downloadable 16:9 slide briefings built from SHA-384 sealed proofs on GitHub.",
             decks_grid, "ev-decks", label="Presentations"),
        band("Case Study 1: SCADA LabVIEW 8.2 PE to Siemens S7-300 MC7",
             "Control-plane reconstruction from stripped Windows PE heaps to PLC peripheral I/O.",
             cs1, "case-study-1", label="Case study 01"),
        band("Case Study 2: EtherType 0x8765 Frame-5740 Race & GMII Forensics",
             "Sequence invariant derivation and 77-microsecond FPGA FIFO flush isolation.",
             cs2, "case-study-2", label="Case study 02"),
        band("Case Study 3: ZynqMP 4.32 GB Rootfs, 13/13 UIO & Wupper/LTX Audit",
             "Embedded Linux tar streaming, 4-layer FPGA-to-ELF MMIO correlation, PCIe BAR/mmap auditing, and VIO injection analysis.",
             cs3, "case-study-3", label="Case study 03"),
        band("Case Study 4: 4-SLR Versal xcvp1802 SSIT & MicroBlaze PLM/PSM",
             "Multi-die CDO barrier synchronization, 64-bit NoC IPbus scaling, and MicroBlaze CFG recovery.",
             cs4, "case-study-4", label="Case study 04"),
        band("Local Integrity & Checksum Verification",
             "The reseal script seals every static file on nuclide-research.com into SHA256SUMS.site and an integrity.json SHA-384 Merkle root.",
             verify_cmd, "ev-verify", label="Cryptographic seal"),
    ])
    return _wrap_docs_shell(
        ctx,
        "evidence",
        "Case Studies & Benchmarks",
        [
            ("sec-ev-metacog", "Metacog Benchmarks"),
            ("sec-ev-decks", "Technical Decks"),
            ("sec-case-study-1", "Case 1: SCADA / MC7"),
            ("sec-case-study-2", "Case 2: 0x8765 Race"),
            ("sec-case-study-3", "Case 3: ZynqMP / DMA"),
            ("sec-case-study-4", "Case 4: 4-SLR Versal"),
            ("sec-ev-verify", "SHA-384 Seal"),
        ],
        inner_html,
    )


def body_about(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">Nuclide Research</span>'
        '<h1>Channels, Governance, and Contact</h1>'
        '<p class="hero-sub">Nuclide Research publishes verified public accounts, direct email channels, deterministic verification standards, '
        'and non-clinical boundaries with zero third-party telemetry and zero items for sale.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="mailto:{CONTACT}">Email {CONTACT} {ARROW}</a>'
        f'{btn(ctx, "portfolio", "Security and AI Systems Portfolio", "btn-secondary")}'
        f'{btn(ctx, "projects", "Open Software Directory", "btn-quiet")}</div>'
        + render_social_chips()
    )
    top_inner = hero_emblem_split(ctx, top_copy, "assets/brand/gem-sphere.png", "About", "About")

    social_cards = '<div class="grid-3">' + "".join(
        '<div class="atlas-card card-featured">'
        f'<span class="atlas-code">Public channel: {esc(plat)}</span>'
        f'<h3>{esc(handle)}</h3>'
        f'<p>{esc(desc)}</p>'
        f'<a class="editorial-link" href="{esc(url)}" target="_blank" rel="noopener noreferrer">Open {esc(plat)} {ARROW}</a>'
        '</div>'
        for plat, handle, url, desc in SOCIAL_PROFILES
    ) + (
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">Direct correspondence</span>'
        '<h3>Direct Email Channels</h3>'
        f'<p>Vulnerability research and engineering inquiries: <a class="editorial-link" href="mailto:{CONTACT}">{CONTACT}</a><br>'
        f'Zoe and 9-Sisters research correspondence: <a class="editorial-link" href="mailto:{CONTACT_ZOE}">{CONTACT_ZOE}</a></p>'
        '</div></div>'
    )

    gem_philosophy = '<div class="grid-3">' + "".join([
        card("Editorial Static Archive & Zero Telemetry",
             "Every route ships as static HTML, CSS, and client-side JavaScript with zero external CDNs, zero third-party analytics, zero popups, and SHA-384 Merkle manifest verification.",
             code="Static archive"),
        card("Stochastic Proposal, Deterministic Verification",
             "Language models propose candidates; human reviewers supply judgment; deterministic engines (Ablation, GEM Spatial IR, SymPy, and edge kernels) execute bounded checks and record evidence.",
             code="Bicameral execution"),
        card("Constitutional & Non-Clinical Boundaries",
             "All software, equations, 3D neuroanatomy models, and biological simulations enforce advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, and l5_agi_qualified=False.",
             code="Seven invariants"),
    ]) + '</div>'

    specimen = (
        '<div class="identity-specimen-plate mt-20">'
        '<div class="identity-annotations">'
        '<div class="identity-note-cell"><strong>Typography</strong><span>Geometric system sans-serif across display and prose; monospace strictly for code and equations</span></div>'
        '<div class="identity-note-cell"><strong>Surface system</strong><span>DeepMind Light Canvas (#FFFFFF / #F4F8FF / #1967D2) paired with Gemma Obsidian Dark (#0D0E12 / #14161D / #4285F4)</span></div>'
        '<div class="identity-note-cell"><strong>Verification</strong><span>SHA-384 binary Merkle tree, SHA-256 monograph checksums, and SymPy 1.14.0 proofs</span></div>'
        '<div class="identity-note-cell"><strong>Security policy</strong><span>Strict default-src \'self\' CSP, zero external CDNs, zero commercial sales surfaces</span></div>'
        '</div></div>'
    )

    inner_html = "\n".join([
        page_hero_window("About", "", top_inner),
        band("Public Accounts & Direct Contact",
             "Official public profiles and correspondence addresses for Nicholas Michael Kloster and Nuclide Research.",
             social_cards, "about-socials", label="Channels"),
        band("Architecture & Constitutional Governance",
             "Open publication standards, deterministic verification, and non-clinical scope boundaries.",
             gem_philosophy + specimen, "about-scope", label="Governance"),
        band("Flagship Programs & Software",
             "Browse the 18 flagship repositories below, or open the Open Software Directory to inspect all 144 programs.",
             render_active_public_repos_grid(ctx), "about-public-repos", label="Flagship software"),
        render_geo_faq_band("about"),
    ])
    return _wrap_docs_shell(
        ctx,
        "about",
        "Channels & Governance",
        [
            ("sec-about-socials", "Public Channels"),
            ("sec-about-scope", "Governance"),
            ("sec-about-public-repos", "Flagship Software"),
            ("sec-faq-about", "Technical FAQ"),
        ],
        inner_html,
    )


def body_certifications(ctx: Ctx) -> str:
    top_copy = (
        '<span class="eyebrow">Nicholas Michael Kloster</span>'
        '<h1>Certifications and Training Archive</h1>'
        '<p class="hero-sub">Nicholas Michael Kloster holds 126 earned certifications across '
        'federal cyber academies, emergency management institutes, and the United States Army, with personal identifiers excluded.</p>'
        '<div class="cta-row">'
        '<a class="btn btn-primary" href="#sec-certs-explorer">Search All 126 Credentials</a>'
        f'{btn(ctx, "portfolio", "Security and AI Systems Portfolio", "btn-secondary")}'
        '<a class="btn btn-secondary" href="#sec-certs-dc3">11 Cyber Training Academy Tracks</a>'
        '<a class="btn btn-quiet" href="#sec-certs-export">Copy Credentials Brief</a>'
        '</div>'
        + render_social_chips()
    )
    top_inner = (
        hero_emblem_split(ctx, top_copy, "assets/brand/gem-hyper.png", "Certifications", "Certifications")
        + '<div class="metric-strip" aria-label="Certifications summary">'
        '<div class="metric-cell"><span class="metric-val">62</span><span class="metric-lbl">Department of Defense Cyber Crime Center</span><span class="metric-note">Exploit development, malware, digital forensics, defense</span></div>'
        '<div class="metric-cell"><span class="metric-val">17</span><span class="metric-lbl">Cybersecurity and Infrastructure Security Agency</span><span class="metric-note">Industrial control systems and critical infrastructure</span></div>'
        '<div class="metric-cell"><span class="metric-val">22</span><span class="metric-lbl">Federal Emergency Management Agency</span><span class="metric-note">Incident command, public alerting, hazmat, continuity</span></div>'
        '<div class="metric-cell"><span class="metric-val">6</span><span class="metric-lbl">Texas A&amp;M Engineering Extension Service</span><span class="metric-note">Water systems, network security, incident response, software</span></div>'
        '<div class="metric-cell"><span class="metric-val">7</span><span class="metric-lbl">Department of Defense and Industry</span><span class="metric-note">Networking, control systems, industrial security, acquisition</span></div>'
        '<div class="metric-cell"><span class="metric-val">12</span><span class="metric-lbl">United States Army and Public Safety</span><span class="metric-note">Non-Commissioned Officer education and emergency telecom</span></div>'
        '</div>'
        + render_drive_jump_bar([
            ("sec-certs-explorer", "Credentials (126)"),
            ("sec-certs-dc3", "Cyber Training Academy Tracks"),
            ("sec-certs-agencies", "Issuing Authorities"),
            ("sec-certs-army", "United States Army Education and Service"),
            ("sec-certs-export", "Copy Brief"),
        ])
    )

    explorer_html = (
        '<div id="certs-explorer-app">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="certs-search">Search certification title or issuing authority</label>'
        '<input id="certs-search" class="text-input" type="search" placeholder="Search certification title or issuing authority (press /)...">'
        '<button type="button" id="certs-reset" class="btn-inline-sm">Reset</button>'
        '<span id="certs-count" class="filter-count" aria-live="polite">Loading 126 credentials...</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter credentials by issuing authority">'
        '<button type="button" class="filter-pill is-active" data-cert-agency="all" aria-pressed="true">All Issuing Authorities (126)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dc3" aria-pressed="false">Department of Defense Cyber Crime Center (62)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="cisa" aria-pressed="false">Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (17)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="fema" aria-pressed="false">Federal Emergency Management Agency (22)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="teex" aria-pressed="false">Texas A&amp;M Engineering Extension Service (6)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dod-industry" aria-pressed="false">Department of Defense and Industry (7)</button>'
        '<button type="button" class="filter-pill" data-cert-agency="military" aria-pressed="false">United States Army and Public Safety (12)</button>'
        '</div>'
        '<div id="certs-domain-banner" class="mt-10 is-hidden" hidden>'
        '<span id="certs-domain-label" class="tag-badge tag-badge-amber"></span> '
        '<button type="button" id="certs-clear-domain" class="btn-inline-sm">Clear Track Filter</button>'
        '</div>'
        '</div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr>'
        '<th scope="col">Certification</th>'
        '<th scope="col">Issuing Authority</th>'
        '</tr></thead>'
        '<tbody id="certs-tbody">'
        '<tr><td colspan="2">Loading credentials...</td></tr>'
        '</tbody></table></div>'
        '</div>'
    )

    dc3_tracks_html = (
        '<p class="band-desc">Select any of the 11 Department of Defense Cyber Crime Center Cyber Training Academy tracks below to filter the table above.</p>'
        '<div id="certs-dc3-domains" class="grid-3"></div>'
    )

    authorities_grid = '<div class="grid-3">' + "".join([
        card("Department of Defense Cyber Crime Center, Cyber Training Academy",
             "62 certifications spanning exploit development, malware triage, Volatility memory forensics, disk forensics, Linux binary logs, network intrusion monitoring, red teaming, industrial control systems, and cryptography.",
             featured=True, code="62 certifications"),
        card("Department of Homeland Security, Cybersecurity and Infrastructure Security Agency, and Idaho National Laboratory",
             "17 certifications covering industrial control systems cybersecurity practices, risk, threats, defense-in-depth architecture, cross-sector cybersecurity performance goals, and critical infrastructure protection.",
             featured=True, code="17 certifications"),
        card("Federal Emergency Management Agency, Emergency Management Institute",
             "22 certifications across Incident Command System, Integrated Public Alert and Warning System originators and administrators, hazardous materials, supply chain resilience, geospatial information systems, and emergency planning.",
             featured=True, code="22 certifications"),
        card("Texas A&M Engineering Extension Service",
             "6 certifications covering water and wastewater disaster awareness and cybersecurity, Information Sharing and Analysis Organizations, network security, cyber attack detection and response, and secure software.",
             featured=True, code="6 certifications"),
        card("Department of Defense, Defense Counterintelligence and Security Agency, Defense Acquisition University, and Industry",
             "CompTIA Network+ through United States Army Communications-Electronics Command and United States Cyber Command, Control Systems Security Master Professional, Industrial Security Basics, Ethical Hacking Essentials, and Defense Acquisition University coursework.",
             featured=True, code="7 credentials"),
        card("United States Army and Public-Safety Organizations",
             "United States Army Non-Commissioned Officer military education, Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Administrator, Information Technology Disaster Resource Center Volunteer, National Fire Protection Association Member, and former Federal Bureau of Investigation InfraGard Member.",
             featured=True, code="12 credentials"),
    ]) + '</div>'

    army_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">United States Army active duty: Staff Sergeant</span>'
        '<h3>Military Education, Qualifications &amp; Decorations</h3>'
        '<p>Active-duty Light Infantry Non-Commissioned Officer with two combat deployments to Afghanistan and Honorable Discharge:</p>'
        '<ul class="clean-list">'
        '<li><strong>Advanced Leader Course</strong> - Non-Commissioned Officer tactical operations and training management school.</li>'
        '<li><strong>Basic Military Mountaineer Course</strong> - United States Army Northern Warfare Training Center, Black Rapids, Alaska (Top Graduate).</li>'
        '<li><strong>Basic Leader Course</strong> - Foundation Non-Commissioned Officer leadership academy.</li>'
        '<li><strong>Master Resilience Trainer</strong> - Squad and platoon resilience instructor qualification.</li>'
        '<li><strong>Infantry One Station Unit Training</strong> - Fort Benning, Georgia, and Combat Lifesavers Course.</li>'
        '</ul>'
        '<div class="tag-list mt-14">'
        '<span class="tag-badge tag-badge-emerald">Army Commendation Medal with Combat C Device</span>'
        '<span class="tag-badge tag-badge-emerald">Second Army Commendation Medal</span>'
        '<span class="tag-badge">Army Achievement Medal</span>'
        '<span class="tag-badge">Second Army Good Conduct Medal</span>'
        '<span class="tag-badge">Afghanistan Campaign Medal with Campaign Star</span>'
        '<span class="tag-badge">North Atlantic Treaty Organization Medal</span>'
        '</div>'
        '</div>'
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">Emergency telecommunications and critical infrastructure</span>'
        '<h3>Public-Safety Stewardship &amp; Memberships</h3>'
        '<ul class="clean-list">'
        '<li><strong>Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Program Administrator</strong> - Managed crisis communications readiness across Louisiana military personnel.</li>'
        '<li><strong>Information Technology Disaster Resource Center Volunteer</strong> - Deployed emergency communications and network restoration during disaster response operations.</li>'
        '<li><strong>National Fire Protection Association</strong> - Member.</li>'
        '<li><strong>Former Federal Bureau of Investigation InfraGard Member</strong> - Kansas City Chapter critical infrastructure security partnership.</li>'
        '<li><strong>Federal Emergency Management Agency Student Identification Holder</strong> - Credentialed participant for Emergency Management Institute and Center for Domestic Preparedness curricula.</li>'
        '</ul>'
        f'<div class="cta-row mt-14">{btn(ctx, "portfolio", "Security and AI Systems Portfolio", "btn-primary")}{btn(ctx, "research", "Open Research Monographs", "btn-secondary")}</div>'
        '</div>'
        '</div>'
    )

    export_html = (
        '<div class="eq-calc-panel">'
        '<div class="eq-card-head"><span class="atlas-code">Credentials brief exporter</span>'
        '<span class="eq-verdict">Plain-text or JSON</span></div>'
        '<h3>Copy Credentials Summary</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="certs-export-format">Export format</label>'
        '<select id="certs-export-format" class="select-input">'
        '<option value="text">Plain-Text Credentials Summary (126)</option>'
        '<option value="json">Structured JSON Manifest (Filtered View)</option>'
        '</select></div>'
        '<div class="cta-row">'
        '<button type="button" id="certs-export-copy" class="btn btn-primary">Copy Credentials Brief</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Credentials%20Verification%20-%20Nicholas%20Michael%20Kloster">Request Verification</a>'
        '</div></div>'
        '<pre id="certs-export-out" class="eq-output" aria-live="polite">Generating credentials summary...</pre>'
        '</div></div>'
    )

    inner_html = "\n".join([
        page_hero_window("Certifications", "", top_inner),
        band("Searchable Credentials Directory",
             "Filter all 126 earned certifications by issuing authority or keyword.",
             explorer_html, "certs-explorer", label="Credentials"),
        band("Department of Defense Cyber Crime Center: 11 Specialized Tracks",
             "Select any track below to filter the directory to that Cyber Training Academy discipline.",
             dc3_tracks_html, "certs-dc3", label="Cyber Training Academy"),
        band("Issuing Authorities",
             "Credentials derive from official transcripts, Department of the Army Form 87 certificates, or issued certificates with personal identifiers excluded.",
             authorities_grid, "certs-agencies", label="Authorities"),
        band("United States Army Service, Decorations & Emergency Telecom",
             "Infantry Non-Commissioned Officer leadership paired with emergency communications and disaster-recovery stewardship.",
             army_grid, "certs-army", label="Military and public safety"),
        band("Export Credentials Summary",
             "Generates a plain-text or JSON credentials brief locally in the browser.",
             export_html, "certs-export", label="Export brief"),
        render_geo_faq_band("certifications"),
    ])
    return _wrap_docs_shell(
        ctx,
        "certifications",
        "Certifications Archive",
        [
            ("sec-certs-explorer", "Credentials (126)"),
            ("sec-certs-dc3", "11 Academy Tracks"),
            ("sec-certs-agencies", "Issuing Authorities"),
            ("sec-certs-army", "United States Army"),
            ("sec-certs-export", "Export Brief"),
        ],
        inner_html,
    )


GEO_FAQS: dict[str, list[tuple[str, str]]] = {
    "home": [
        (
            "What is Nuclide Research?",
            "Nuclide Research is an independent computational research, binary reverse engineering, AI infrastructure security, and operational metacognition archive published by Nicholas Michael Kloster. All 40 monographs, 17 equations, Ablation analyzers, and Zoe local tools carry zero sales surfaces.",
        ),
        (
            "Where can machines fetch structured Nuclide Research documentation?",
            "Discovery summaries live at https://papers.nuclide-research.com/llms.txt and https://papers.nuclide-research.com/llms-full.txt. All 40 papers with Highwire citation tags and searchable PDFs under 5 MB live at https://papers.nuclide-research.com/ and https://www.nuclide-research.com/papers.",
        ),
    ],
    "ablation": [
        (
            "How does Ablation analyze compiled binaries and firmware offline?",
            "Ablation runs pure-Python static and symbolic analyzers locally across 39+ ISAs and containers (including LabVIEW PE, Siemens S7-300 MC7, ZynqMP rootfs, AXI/DTBO UIO, Wupper PCIe DMA, and 4-SLR Versal MicroBlaze CFGs; 646 tests) without uploading target artifacts.",
        ),
        (
            "How does zoe-partition cut reverse-engineering token burn by 91.26%?",
            "zoe-partition pairs Edmonds-Karp CFG min-cut slicing with a local Qwen4-35B-A3B (top_logprobs=16) white-box control gate, resolving 80.0% of tasks locally and cutting billed cloud tokens from 16,255 to 1,217 across 30 benchmarks (Paper #26).",
        ),
    ],
    "research": [
        (
            "Why does runtime Shannon entropy fail on large-vocabulary LLMs?",
            "Shannon entropy diverges logarithmically via -(1 + ln tau) near tau = 0, allowing tail dust across 150,000+ tokens to make a 65% winner read 4.26x higher than a three-way tie. Accessible Volume A_tau(p) and quartic sharpness M_4^(1/4) suppress tail noise at O(N^-3) without log() calls (Papers #19-#25).",
        ),
        (
            "How are the 40 Nuclide Research monographs verified and cited?",
            "All 40 monographs (#01-#40 plus NR-TR-2026-CTM) carry SHA-256 checksums, 20 SymPy 1.14.0 proofs (zero algebraic residual), Highwire citation_* metadata, Schema.org ScholarlyArticle JSON-LD, BibTeX entries, and searchable PDFs at https://papers.nuclide-research.com/.",
        ),
    ],
    "zoe": [
        (
            "What is Zoe and the 9-Sister Honeycomb Council?",
            "Zoe is a local operational metacognition workspace and deterministic 0-token 9-Sister hexagonal router (Zoe center; outer ring Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, Lumen) wiring 17 unified equations, SHA-384 receipts, Dorothy 3D Brain Observatory, and client-side Lab Vault redaction.",
        ),
        (
            "Does Zoe claim sentience or provide clinical medical advice?",
            "No. Zoe software, 3D neuroanatomy models, and biological simulations enforce advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, and l5_agi_qualified=False.",
        ),
    ],
    "about": [
        (
            "What coordinated vulnerability disclosures has Nicholas Michael Kloster published?",
            "Nicholas Michael Kloster independently discovered and coordinated six assigned CVEs (CVE-2026-76420 CVSS 9.0 Critical, CVE-2025-4364 / CISA ICSA-25-140-11 CVSS 8.7, CVE-2026-76412, CVE-2026-76413, CVE-2026-76447, CVE-2026-20241) and four Cisco ISE hardening credits (CSCww29079, CSCwu43439, CSCww36036, CSCww36081).",
        ),
    ],
    "certifications": [
        (
            "What credentials are listed in the Certifications and Training Archive?",
            "The directory lists 126 earned certifications and training credentials held by Nicholas Michael Kloster across the Department of Defense Cyber Crime Center (62), Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (17), Federal Emergency Management Agency (22), Texas A&M Engineering Extension Service (6), Department of Defense, Defense Counterintelligence and Security Agency, Defense Acquisition University, and industry programs (7), and United States Army and public-safety organizations (12), with personal identifiers excluded.",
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
        "Technical Reference FAQ",
        "Select a question below for definitions backed by repository and advisory records.",
        "<div>" + "".join(items) + "</div>",
        f"faq-{slug}",
        label="Technical FAQ",
    )


def safe_jsonld(obj: object) -> str:
    return json.dumps(obj, indent=2, ensure_ascii=False).replace("</script", "<\\/script").replace("</SCRIPT", "<\\/SCRIPT")


def build_route_jsonld(slug: str, title: str, desc: str, today: str) -> dict:
    same_as_person = [
        f"{CANON_WWW}/",
        f"{PAPERS_ORIGIN}/",
        "https://github.com/Nicholas-Michael-Kloster",
        "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11",
        "https://www.kb.cert.org/vuls/id/805088",
        "https://sec.cloudapps.cisco.com/security/center/publicationListing.x",
        "https://medium.com/@zellkernel",
        "https://x.com/nicholasplus",
        "https://www.instagram.com/nuclideresearch/",
        "https://www.tiktok.com/@creative.intel",
    ]
    org_node = {
        "@type": "Organization",
        "@id": f"{CANON_WWW}/#organization",
        "name": "Nuclide Research",
        "url": f"{CANON_WWW}/",
        "email": f"mailto:{CONTACT}",
        "founder": {"@id": f"{CANON_WWW}/#person"},
        "sameAs": [
            f"{CANON_WWW}/",
            f"{PAPERS_ORIGIN}/",
            "https://github.com/Nicholas-Michael-Kloster",
            "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11",
            "https://www.kb.cert.org/vuls/id/805088",
            "https://sec.cloudapps.cisco.com/security/center/publicationListing.x",
        ],
    }
    person_node = {
        "@type": "Person",
        "@id": f"{CANON_WWW}/#person",
        "name": "Nicholas Michael Kloster",
        "alternateName": "Nick Kloster",
        "jobTitle": "Founder and Independent Researcher",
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

    if slug == "home":
        home_papers = [
            (
                "NR-TR-2026-40",
                "Resolving Multi-LLM Semantic Collapse and Hardening Self-Evolving Skill Agents via Cluster-Quotiented Bandpass Control and Bicameral Operational Metacognition",
                "cluster-bandpass-kkt-semantic-collapse",
                "2026-12-21",
                "https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse",
                [
                    "https://doi.org/10.1038/s42256-026-01345-2",
                    "https://doi.org/10.1038/s42256-026-01350-5",
                    "https://arxiv.org/abs/2605.17193",
                ],
            ),
            (
                "NR-TR-2026-28",
                "Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability",
                "kloster-information-geometry-and-phase-transitions",
                "2026-11-15",
                "https://github.com/Nicholas-Michael-Kloster/research-papers",
                [],
            ),
            (
                "NR-TR-2026-27",
                "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems via Accessible Volume and Operational Metacognition",
                "nistir-8367-fuzzy-trace-operational-metacognition",
                "2026-12-01",
                "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate",
                [],
            ),
            (
                "NR-TR-2026-29",
                "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds",
                "accessible-volume-bandpass-slating",
                "2026-12-01",
                "",
                [],
            ),
            (
                "NR-TR-2026-26",
                "91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography",
                "qwen4-whitebox-equation-partitioning",
                "2026-12-01",
                "https://github.com/Nicholas-Michael-Kloster/ablation",
                [],
            ),
            (
                "NR-TR-2026-19",
                "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control",
                "beyond-the-open-loop-scaling-frontier",
                "2026-12-01",
                "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate",
                [],
            ),
        ]
        featured_items = []
        for idx, (pid, ptitle, pslug, pdate, repo_url, citations) in enumerate(home_papers, 1):
            article_obj: dict[str, object] = {
                "@type": "ScholarlyArticle",
                "identifier": pid,
                "name": ptitle,
                "headline": ptitle,
                "datePublished": pdate,
                "author": {"@id": f"{CANON_WWW}/#person"},
                "publisher": {"@id": f"{CANON_WWW}/#organization"},
                "url": f"{PAPERS_ORIGIN}/{pslug}/",
                "sameAs": f"{CANON_WWW}/papers/{pslug}",
                "isAccessibleForFree": True,
                "encoding": {
                    "@type": "MediaObject",
                    "encodingFormat": "application/pdf",
                    "contentUrl": f"{PAPERS_ORIGIN}/pdf/{pslug}.pdf",
                },
            }
            if repo_url:
                article_obj["codeRepository"] = repo_url
            if citations:
                article_obj["citation"] = citations
                article_obj["isBasedOn"] = citations[:2]
            featured_items.append({"@type": "ListItem", "position": idx, "item": article_obj})
        graph.append({
            "@type": "ItemList",
            "@id": f"{CANON_WWW}/#featured-research",
            "name": "Featured Nuclide Research Technical Reports",
            "numberOfItems": len(featured_items),
            "itemListElement": featured_items,
        })
        graph.append({
            "@type": "WebPage",
            "@id": f"{CANON_WWW}/#page",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "about": {"@id": f"{CANON_WWW}/#organization"},
            "mainEntity": {"@id": f"{CANON_WWW}/#featured-research"},
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
        })
    elif slug == "ablation":
        graph.append({
            "@type": "SoftwareApplication",
            "@id": f"{CANON_WWW}/#ablation",
            "name": "Ablation",
            "alternateName": "Ablation Binary and Firmware Analyzer",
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
                    {"@type": "EducationalOccupationalCredential", "name": "Department of Defense Cyber Crime Center, Cyber Training Academy (62 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Department of Homeland Security, Cybersecurity and Infrastructure Security Agency, and Idaho National Laboratory Industrial Control Systems Curriculum (17 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Federal Emergency Management Agency, Emergency Management Institute Independent Study (22 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Texas A&M Engineering Extension Service Cybersecurity and Critical Infrastructure (6 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "CompTIA Network+ through United States Army Communications-Electronics Command"},
                    {"@type": "EducationalOccupationalCredential", "name": "Defense Counterintelligence and Security Agency Industrial Security Basics"},
                    {"@type": "EducationalOccupationalCredential", "name": "Control Systems Security Master Professional and International Council of E-Commerce Consultants Ethical Hacking Essentials"},
                    {"@type": "EducationalOccupationalCredential", "name": "Defense Acquisition University Acquisition and Logistics Curriculum"},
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


def header(ctx: Ctx, active_nav: str, is_dark: bool = False) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'      <a href="{ctx.page(nav_slug)}"{cur}>{esc(label)}</a>')
    pressed = "true" if is_dark else "false"
    theme_btn = (
        f'<button type="button" class="dm-theme-toggle" data-dm-theme-toggle aria-label="Toggle light or dark theme" aria-pressed="{pressed}">'
        '<svg class="dm-icon-moon" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">'
        '<path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
        '<svg class="dm-icon-sun" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">'
        '<circle cx="10" cy="10" r="3.5" stroke="currentColor" stroke-width="1.6"/>'
        '<path d="M10 2.2v1.8M10 16v1.8M2.2 10H4M16 10h1.8M4.5 4.5l1.3 1.3M14.2 14.2l1.3 1.3M15.5 4.5l-1.3 1.3M5.8 14.2l-1.3 1.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
        '</button>'
    )
    return (
        '<header class="site-header">\n  <div class="header-inner">\n'
        f'    <a class="brand-mark" href="{ctx.page("home")}">{_nuclide_brand_svg()}<span>Nuclide Research</span></a>\n'
        '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + '\n    </nav>\n'
        '    <div class="header-ctas">\n'
        f'      {theme_btn}\n'
        f'      <a class="pill-btn" href="{ctx.page("research")}">Explore Papers</a>\n'
        '      <a class="pill-btn" href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer">GitHub</a>\n'
        '    </div>\n  </div>\n'
        '</header>'
    )


def footer(ctx: Ctx) -> str:
    col1 = (
        f'<a href="{ctx.page("home")}">Research</a>'
        f'<a href="{ctx.page("research")}">Papers (#01-#40)</a>'
        f'<a href="{ctx.page("equations")}">Unified Equations</a>'
        '<a href="https://www.nuclide-research.com/papers" target="_blank" rel="noopener noreferrer">HTML Papers Directory</a>'
        '<a href="https://papers.nuclide-research.com/" target="_blank" rel="noopener noreferrer">Scholar Archive</a>'
    )
    col2 = (
        f'<a href="{ctx.page("ablation")}">Ablation</a>'
        f'<a href="{ctx.page("zoe")}">Zoe &amp; 9 Sisters</a>'
        f'<a href="{ctx.page("ai-infra")}">AI Infrastructure Atlas</a>'
        f'<a href="{ctx.page("projects")}">Open Software (144)</a>'
        f'<a href="{ctx.page("capabilities")}">Capabilities &amp; CAD</a>'
    )
    col3 = (
        f'<a href="{ctx.page("evidence")}">Evidence &amp; Case Studies</a>'
        f'<a href="{ctx.page("portfolio")}">Portfolio &amp; CVEs</a>'
        f'<a href="{ctx.page("certifications")}">Certifications (126)</a>'
        f'<a href="{ctx.page("about")}">About &amp; Governance</a>'
        '<a href="https://www.nuclide-research.com/llms.txt" target="_blank" rel="noopener noreferrer">Root llms.txt</a>'
        '<a href="https://papers.nuclide-research.com/llms.txt" target="_blank" rel="noopener noreferrer">Papers llms.txt</a>'
    )
    return (
        '<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-grid">\n'
        '      <div>\n'
        f'        <div class="footer-mission-head">{_nuclide_brand_svg("brand-mark-svg")}<span class="footer-brand-name">Nuclide Research</span></div>\n'
        '        <p class="footer-mission">Build verifiable computational research in the open</p>\n'
        f'        <a class="footer-mail" href="mailto:{CONTACT}">{CONTACT}</a>\n'
        '      </div>\n'
        f'      <div><p class="footer-col-title">Research</p><nav class="footer-col-links" aria-label="Footer research">{col1}</nav></div>\n'
        f'      <div><p class="footer-col-title">Systems</p><nav class="footer-col-links" aria-label="Footer systems">{col2}</nav></div>\n'
        f'      <div><p class="footer-col-title">Archive</p><nav class="footer-col-links" aria-label="Footer archive">{col3}</nav></div>\n'
        '    </div>\n'
        '    <p class="legal-note">&copy; 2026 Nuclide Research &amp; Nicholas Michael Kloster. Open computational research archive; zero items for sale. '
        f'Advisory research instruments only; not medical, clinical, or legal advice ({CONSTITUTIONAL}).</p>\n  </div>\n</footer>'
    )


def head_common(title: str, desc: str, is_dark: bool = False) -> str:
    scheme = "dark light" if is_dark else "light"
    theme_hex = "#0D0E12" if is_dark else "#FFFFFF"
    return (
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f'  <meta name="color-scheme" content="{scheme}">\n'
        f'  <meta name="theme-color" content="{theme_hex}">\n'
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
    is_dark = slug in DARK_SURFACES
    surface_attr = "gemma-dark" if is_dark else "light"
    extra_scripts = ""
    if slug == "projects":
        extra_scripts = f'  <script src="{up}assets/nuclide-repos-catalog.js" defer></script>\n'
    elif slug == "ai-infra":
        extra_scripts = f'  <script src="{up}assets/nuclide-ai-infra.js" defer></script>\n'
    elif slug == "certifications":
        extra_scripts = f'  <script src="{up}assets/nuclide-certifications.js" defer></script>\n'

    jsonld_str = safe_jsonld(build_route_jsonld(slug, title, desc, today))

    head = (
        f'<!DOCTYPE html>\n<html lang="en" data-theme="editorial" data-surface="{surface_attr}">\n<head>\n'
        + head_common(title, desc, is_dark=is_dark)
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
        + '</head>\n'
    )
    return (
        head
        + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n'
        + header(ctx, active_nav, is_dark=is_dark)
        + f'\n  <main id="main" class="page-shell" data-nuclide-build="v52-editorial" data-surface="{surface_attr}">\n'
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


def _clean_paper_corpus_text(raw_text: str) -> str:
    """Normalize third-party/paper corpus text to v52 editorial hygiene standards."""
    replacements = [
        ("NuClide", "Nuclide"),
        ("\u2014", " - "),
        (", commit 6b53b28", ""),
        ("We unify Zoe's", "This paper unifies Zoe's"),
        ("We extend Nicholas Michael Kloster's", "This monograph extends Nicholas Michael Kloster's"),
        ("complete information-geometric", "unified information-geometric"),
        ("First, we establish", "First, the analysis establishes"),
        ("Second, we characterize", "Second, the analysis characterizes"),
        ("Third, we derive", "Third, the derivation establishes"),
        ("We prove that coupling", "Analysis proves that coupling"),
        ("we instead use Accessible Volume", "the design instead uses Accessible Volume"),
        ("We prove an elementary feasibility lower bound", "Theorem 2 proves an elementary feasibility lower bound"),
        ("We then define multi-horizon", "The paper then defines multi-horizon"),
        ("over complete continuations", "over full continuations"),
        ("We present Zoe Autonomy", "This paper presents Zoe Autonomy"),
        ("the complete master equation", "the master equation"),
        ("We preserve the original formulation", "The text preserves the original formulation"),
        ("A complete accessible set", "A full accessible set"),
        ("to a complete continuation", "to a full continuation"),
        ("The complete source paper spans 35 pages (5,283 words). This Medium post presents the structured long-form edition and complete section directory;", "The source paper spans 35 pages (5,283 words);"),
        ("The complete source paper spans 29 pages (5,210 words). This Medium post presents the structured long-form edition and complete section directory;", "The source paper spans 29 pages (5,210 words);"),
        ("We pair a compact deterministic graphical environment", "This paper pairs a compact deterministic graphical environment"),
        ("We implement the metric", "The implementation verifies the metric"),
        ("The complete harness", "The harness"),
        ("In this v2 monograph we recover", "This v2 monograph recovers"),
        ("We introduce a centered coupling law", "It introduces a centered coupling law"),
        ("We present a comprehensive reverse engineering of RXVM", "This study presents a reverse engineering of RXVM"),
        ("We fully disassemble all 15 payloads, extract the complete architecture", "Analysis disassembles all 15 payloads, extracts the architecture"),
        ("We further identify a payload", "Inspection identifies a payload"),
        ("Our analysis reveals", "The analysis reveals"),
        ("We release a complete disassembler", "The study documents a disassembler"),
        ("We document a class of adversarial interaction", "This report documents a class of adversarial interaction"),
        ("We term this class", "This report names the class"),
        ("We present empirical evidence", "The report presents empirical evidence"),
        ("We analyze the mechanism", "The report analyzes the mechanism"),
        ("We introduce Cluster-Quotiented Bandpass KKT", "This response introduces Cluster-Quotiented Bandpass KKT"),
        ("previously submitted to Anthropic via HackerOne", "previously submitted as an external security disclosure"),
    ]
    out = raw_text
    for old, new in replacements:
        out = out.replace(old, new)
    return out


def _build_llms_txt(today: str, papers_dist: Path) -> str:
    paper_lines: list[str] = []
    src_llms = papers_dist / "llms.txt"
    if src_llms.is_file():
        raw_lines = src_llms.read_text(encoding="utf-8").splitlines()
        in_papers = False
        for ln in raw_lines:
            if ln.startswith("## All 40 Open Research Papers"):
                in_papers = True
                continue
            if in_papers and ln.startswith("## "):
                break
            if in_papers and ln.strip():
                if ln.startswith("- [NR-TR-2026-40:"):
                    continue
                paper_lines.append(_clean_paper_corpus_text(ln))
    if not paper_lines:
        for pid, ptitle, pdate, _grp, _psumm, pdf_slug in MONOGRAPHS:
            if pid == "40":
                continue
            clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
            paper_lines.append(
                f"- [NR-TR-2026-{pid}: {ptitle}]({PAPERS_ORIGIN}/{clean_slug}/) "
                f"({pdate}, [Direct PDF]({PAPERS_ORIGIN}/pdf/{clean_slug}.pdf), [Native Site Page]({CANON_WWW}/papers/{clean_slug}))"
            )
    paper40_title = MONOGRAPHS[39][1]
    paper_lines.append(
        f"- [NR-TR-2026-40: {paper40_title}]({PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/) "
        f"(2026-12-21, [Direct PDF]({PAPERS_ORIGIN}/pdf/cluster-bandpass-kkt-semantic-collapse.pdf), "
        f"[Native Site Page]({CANON_WWW}/papers/cluster-bandpass-kkt-semantic-collapse), "
        "DOI refs: 10.1038/s42256-026-01345-2 & 10.1038/s42256-026-01350-5, "
        "GitHub: https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse)"
    )

    lines = [
        "# Nuclide Research (Nicholas Michael Kloster)",
        "",
        "> Independent computational research, binary reverse engineering, AI infrastructure security, and operational metacognition organization founded by Nicholas Michael Kloster. Zero items for sale; Nicholas Michael Kloster publishes 40 monographs, 17 Kloster equations, Ablation analyzers, and Zoe local AI tools for offline inspection and verification.",
        "",
        f"- Last Updated: {today}",
        f"- Canonical Hub: {CANON_WWW}/",
        f"- Academic & Google Scholar Archive: {PAPERS_ORIGIN}/",
        f"- Full Plain-Text Knowledge Corpus: {PAPERS_ORIGIN}/llms-full.txt",
        f"- XML Sitemap: {PAPERS_ORIGIN}/sitemap.xml",
        f"- Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## Core Surfaces & Capabilities",
        f"- [Nuclide Research Homepage]({CANON_WWW}/): Research-first editorial publication hub featuring Paper #40 (Cluster-Quotiented Bandpass KKT and Bicameral Operational Metacognition), Papers #28, #27, #29, #26, and #19, 17 unified equations, Ablation, and Zoe with zero sales surfaces.",
        f"- [Security and AI Systems Portfolio]({CANON_WWW}/portfolio): Six assigned CVEs (up to CVSS 9.0 Critical: CVE-2026-76420, CVE-2026-76412, CVE-2026-76413, CVE-2026-76447, CVE-2026-20241; CISA ICS ICSA-25-140-11 / CVE-2025-4364; CERT/CC VU#805088) and four Cisco ISE hardening credits.",
        f"- [Open Software Directory]({CANON_WWW}/projects): 144 open programs (34 public GitHub repositories and 110 Google Drive archives), Security OS CFG min-cut simulator, 12 loopback servers, and 26 interface screenshots.",
        f"- [AI Infrastructure Exposure Atlas]({CANON_WWW}/ai-infra): 33 categories, 111 surveyed platforms, 12 Nuclide Wires analyses, and 515 redacted field reports.",
        f"- [Ablation Binary and Firmware Analyzer]({CANON_WWW}/ablation): Local static and symbolic binary dissector spanning 39+ ISAs, a 6-layer cyber-physical stack (646/646 verified tests), and Edmonds-Karp CFG min-cut slicing (`zoe-partition`, 91.26% token reduction).",
        f"- [Zoe Local Research Workspace]({CANON_WWW}/zoe): 9-Sister Honeycomb router, 17 unified equations, Dorothy 3D Brain Observatory (240,376-triangle ICBM152 cortex), and client-side Lab Vault redaction.",
        f"- [Open Research Monographs]({CANON_WWW}/research): Searchable archive of 40 monographs (#01-#40 plus CTM) linking HTML paper pages, Scholar pages, and direct PDFs under 5 MB.",
        f"- [Unified Equations and Math Labs]({CANON_WWW}/equations): Accessible Volume A_tau(p), Layer-Cake Spectral Filtration K_phi(p), 1-Lipschitz quartic sharpness M_4^(1/4), Capped-Tsallis KKT bandpass p*(x), Poetic Resonance R(w)/R_tau(w), and Theorem 15 consensus.",
        f"- [Cyber-Physical Case Studies and Benchmarks]({CANON_WWW}/evidence): Four cyber-physical reverse-engineering case studies, AI gate benchmarks with preserved negative controls, and SHA-384 Merkle verification.",
        f"- [Binary Format Matrix and Open Hardware]({CANON_WWW}/capabilities): 39-ISA container coverage, 0-ULP six-runtime reference kernels, SafeConvert, and maison-zoe-hardware CAD kits.",
        f"- [Channels, Governance, and Contact]({CANON_WWW}/about): Five public channels, direct email addresses, editorial architecture notes, and non-clinical scope boundaries.",
        f"- [Certifications and Training Archive]({CANON_WWW}/certifications): 126 earned certifications across the Department of Defense Cyber Crime Center (62), Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (17), Federal Emergency Management Agency (22), Texas A&M Engineering Extension Service (6), Defense Counterintelligence and Security Agency, Defense Acquisition University, CompTIA, International Council of E-Commerce Consultants, and the United States Army, with personal identifiers excluded.",
        f"- [HTML Papers Directory]({CANON_WWW}/papers): Plain-HTML directory linking 40 crawlable paper pages.",
        "",
        "## All 40 Open Research Papers (Direct Scholar Pages & Searchable <5 MB PDFs)",
        *paper_lines,
        "",
        "## Public Profiles & Provenance",
        "- GitHub: https://github.com/Nicholas-Michael-Kloster (34 public repositories, including ablation, Zoe, research-papers, zoe-metacog-gate, SafeConvert, nuclide-research.com)",
        "- Medium: https://medium.com/@zellkernel",
        "- X: https://x.com/nicholasplus",
        "- Instagram: https://www.instagram.com/nuclideresearch/",
        "- TikTok: https://www.tiktok.com/@creative.intel",
        "- CISA ICS Advisory ICSA-25-140-11: https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11",
        f"- Contact: {CONTACT} | {CONTACT_ZOE}",
        "",
    ]
    return "\n".join(lines)


def _build_llms_full_txt(today: str, papers_dist: Path) -> str:
    paper40_block = (
        f"### NR-TR-2026-40: {MONOGRAPHS[39][1]}\n"
        "- Author: Nicholas Michael Kloster (Nuclide Research)\n"
        "- Date: 2026-12-21 | Pages: 10 | PDF Size: 0.70 MB\n"
        f"- Scholar Page: {PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/\n"
        f"- Direct PDF: {PAPERS_ORIGIN}/pdf/cluster-bandpass-kkt-semantic-collapse.pdf\n"
        f"- Native Site Page: {CANON_WWW}/papers/cluster-bandpass-kkt-semantic-collapse\n"
        "- Proof Repository: https://github.com/Nicholas-Michael-Kloster/paper-40-semantic-collapse\n"
        "- Bracketing Citations: Kong, Lai, Piao, and Evans (Nature Machine Intelligence, Vol. 8, Dec. 2026, pp. 1901-1911; DOI: 10.1038/s42256-026-01345-2; arXiv:2605.17193v3) and Huang, Chen, Fei, Li, Schwaller, and Ceder CASCADE (Nature Machine Intelligence, Vol. 8, Dec. 2026, pp. 1912-1926; DOI: 10.1038/s42256-026-01350-5).\n"
        "- Abstract: Consecutive December 2026 Nature Machine Intelligence studies bracket the boundary formalized by Accessible Volume A_tau(p) and Bicameral Operational Metacognition (measurement != evidence != belief update != action). Kong et al. demonstrate robust semantic collapse across 10 models and 200 to 1,000 closed-loop turns (d_cos = 0.192 +/- 0.056) despite 13 diversity interventions, while Huang et al. CASCADE breaks closed loops with 16 external tools (94.54% on SciSkillBench) yet relies on crash-driven escalation, 3-clone same-backbone majority voting, and unfirewalled web-scrape-to-shell execution. Paper #40 introduces Cluster-Quotiented Bandpass KKT (EQ-09 compose EQ-15) via sub-millisecond active-subgraph Laplacian heat-trace equivalence classes V_{tau,t}(p; L), verified across 4 zero-residual SymPy theorems and 300-round simulations (0.00% tail-noise leak, 96.3% dead rounds halted, V_t = 5.504 to 6.037, Coherent Vendi = 5.855 to 6.818). Theorem 4 proves 3-clone majority voting strictly amplifies shared-prior misconceptions (70.0% -> 78.4% at D_3 = 0), resolved by cross-family Theorem 15 consensus, oracle-free EQ-16 counterfactual memory auditing, and Kevlar Model Context Protocol runtime isolation."
    )
    paper_catalog = ""
    src_full = papers_dist / "llms-full.txt"
    if src_full.is_file():
        raw_full = src_full.read_text(encoding="utf-8")
        marker = "### NR-TR-2026-"
        idx = raw_full.find(marker)
        if idx != -1:
            cleaned = _clean_paper_corpus_text(raw_full[idx:].strip())
            p40_idx = cleaned.find("### NR-TR-2026-40:")
            if p40_idx != -1:
                next_idx = cleaned.find("\n### ", p40_idx + 10)
                if next_idx != -1:
                    cleaned = cleaned[:p40_idx] + paper40_block + cleaned[next_idx:]
                else:
                    cleaned = cleaned[:p40_idx] + paper40_block
            else:
                cleaned = cleaned + "\n\n" + paper40_block
            paper_catalog = cleaned

    if not paper_catalog:
        fallback_entries = []
        for pid, ptitle, pdate, _grp, psumm, pdf_slug in MONOGRAPHS:
            if pid == "40":
                fallback_entries.append(paper40_block)
                continue
            clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
            fallback_entries.append(
                f"### NR-TR-2026-{pid}: {ptitle}\n"
                f"- Author: Nicholas Michael Kloster (Nuclide Research)\n"
                f"- Date: {pdate}\n"
                f"- Scholar Page: {PAPERS_ORIGIN}/{clean_slug}/\n"
                f"- Direct PDF: {PAPERS_ORIGIN}/pdf/{clean_slug}.pdf\n"
                f"- Native Site Page: {CANON_WWW}/papers/{clean_slug}\n"
                f"- Abstract: {psumm}\n"
            )
        paper_catalog = "\n".join(fallback_entries).strip()

    header_and_sections = [
        "# Nuclide Research Knowledge Corpus (llms-full.txt)",
        f"Generated: {today}",
        f"Canonical Organization: Nuclide Research ({CANON_WWW}/)",
        "Founder & Principal Researcher: Nicholas Michael Kloster",
        f"Academic Archive: {PAPERS_ORIGIN}/",
        f"Constitutional Invariants: {CONSTITUTIONAL}",
        "Commercial Status: Zero items for sale; open computational research and local software.",
        "",
        "## 1. Canonical Definitions & Verifiable Benchmarks",
        "### Ablation Binary and Firmware Analyzer",
        "- Definition: Ablation is an open-source local static and symbolic binary analysis platform authored by Nicholas Michael Kloster covering 39+ instruction set architectures (ISAs) and container formats with zero cloud upload.",
        "- 6-Layer Cyber-Physical Firmware Stack (646/646 verified tests): Layer 1 LabVIEW 8.2 PE heaps & Siemens S7-300 MC7 bytecode (118/118 tests); Layer 2 EtherType 0x8765 packet-5740 race & 212,418-frame GMII byte-slip dissection (83/83 tests); Layer 3 zero-unpack 4.32 GB ZynqMP rootfs tar streaming & unsigned U-Boot FIT audit; Layer 4 13/13 four-layer Vivado BD / VHDL / Linux DTBO generic-uio / ARM64 ELF reconciliation (93/93 tests); Layer 5 Wupper PCIe BAR DMA driver audit & 35 Versal .ltx/.cdc debug hub manifests (163/163 tests); Layer 6 4-SLR Versal xcvp1802 XSA / 31,256 CDO v2.0 commands & dual MicroBlaze PLM/PSM CFGs (189/189 tests).",
        "- Token Efficiency (`zoe-partition`, Paper #26): Couples Edmonds-Karp CFG min-cut slicing with a local Qwen4-35B-A3B (:8088, top_logprobs=16) white-box control gate to reduce paid cloud tokens by 91.26% (16,255 -> 1,217 billed tokens; 80.0% zero paid calls across 30 binary RE tasks).",
        "- Public Repository: https://github.com/Nicholas-Michael-Kloster/ablation",
        "",
        "### Operational Metacognition & Kloster Accessible Volume A_tau(p)",
        "- Core Equation: A_tau(p) = |{x in X : p(x) > tau}| = sum_{x in X} 1[p(x) > tau]; Layer-Cake Generating Functional K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau).",
        "- Why Runtime Shannon Entropy Fails on Large Vocabularies (Papers #19-#25): On vocabularies with N >= 25 (e.g., 151,936-token LLMs), Shannon entropy's -(1 + ln tau) kernel singularity causes tail dust to inflate entropy so a confident 65% winner exhibits 4.26x higher Shannon entropy than a three-way tie. Replacing runtime Shannon entropy with 1-Lipschitz quartic sharpness M_4^(1/4) and superlevel breadth A_tau(p) achieves O(N^-3) tail-dust suppression, raises six-tier routing accuracy from 31.20% to 93.20%, cuts unsafe commits from 42.20% to 4.00% across 3,000 trials, and delivers 17% -> 79% zero-cost local routing with 18.96x Two-Gear speedup (zero log() instructions, <= 45 MiB zero-heap C99/Rust edge kernels).",
        "- Machine-Checked Proofs: 16 SymPy 1.14.0 theorems with zero algebraic residual (Paper #28) plus 4 Cluster-Quotiented Bandpass KKT theorems (Paper #40).",
        "- Public Repository: https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate",
        "",
        "### Zoe Local Research Workspace",
        "- Definition: Zoe is a local multi-agent workstation and 9-Sister flat-topped hexagonal routing council (Zoe center (0,0); outer ring Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, Lumen) wiring an offline model constellation, 17 unified equations, SHA-384 Merkle receipts, Dorothy 3D Brain Observatory (240,376-triangle ICBM152 cortex), and client-side Lab Vault redaction under strict non-clinical invariants.",
        "- Public Repository: https://github.com/Nicholas-Michael-Kloster/Zoe",
        "",
        "### Coordinated Vulnerability Disclosures & Security Credentials",
        "- Assigned CVEs (6): CVE-2026-76420 (CVSS 9.0 Critical, Cisco Secure FMC), CVE-2025-4364 (CVSS 8.7 High, CISA ICS Advisory ICSA-25-140-11), CVE-2026-76412 (CVSS 8.5 High, Cisco Secure FMC), CVE-2026-76413 (CVSS 8.5 High, Cisco Secure FMC), CVE-2026-76447 (CVSS 5.3, Cisco ISE), CVE-2026-20241 (CVSS 5.3, Cisco ISE).",
        "- Cisco ISE Hardening Credits (4): CSCww29079, CSCwu43439, CSCww36036, CSCww36081.",
        f"- AI Infrastructure Exposure Atlas: 33 categories, 111 surveyed platforms, 12 Nuclide Wires stories, and 515 redacted field reports ({CANON_WWW}/ai-infra).",
        f"- Verified Credentials & Military Education (126 Completed Credentials, {CANON_WWW}/certifications): 62 Department of Defense Cyber Crime Center courses, 17 Department of Homeland Security, Cybersecurity and Infrastructure Security Agency, and Idaho National Laboratory industrial control systems courses, 22 Federal Emergency Management Agency Emergency Management Institute courses, 6 Texas A&M Engineering Extension Service certificates, CompTIA Network+ through United States Army Communications-Electronics Command, Control Systems Security Master Professional, Defense Counterintelligence and Security Agency Industrial Security Basics, International Council of E-Commerce Consultants Ethical Hacking Essentials, 3 Defense Acquisition University courses, United States Army Staff Sergeant leadership education (two Afghanistan deployments, Army Commendation Medal with Combat C Device, Northern Warfare Training Center Basic Military Mountaineer Top Graduate, Master Resilience Trainer), Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Program Administrator, and Information Technology Disaster Resource Center Volunteer.",
        "- SafeConvert (Humanitarian Safety Utility): Zero-network offline unit converter with WebCrypto AES-256-GCM vault design and < 1 ms Escape zeroization (https://github.com/Nicholas-Michael-Kloster/SafeConvert).",
        "",
        "## 2. Frequently Asked Questions",
        "Q: How does Ablation reduce LLM token costs during binary reverse engineering?",
        "A: Ablation runs deterministic static and symbolic analysis across 39+ ISAs locally first, then uses zoe-partition (Edmonds-Karp CFG min-cut slicing paired with a local Qwen4-35B-A3B top_logprobs=16 white-box control gate) to resolve 80.0% of tasks offline and cut paid cloud token burn by 91.26% (Paper #26).",
        "",
        "Q: Why does runtime Shannon entropy fail for LLM uncertainty gating on large vocabularies?",
        "A: Shannon's -(1 + ln tau) density diverges as tau approaches 0, so residual probability mass across 150,000+ tail tokens inflates entropy and causes a confident 65% winner to score 4.26x higher entropy than a three-way tie. Accessible Volume A_tau(p) and 1-Lipschitz quartic sharpness M_4^(1/4) suppress tail noise at O(N^-3) with zero log() calls (Papers #19-#25).",
        "",
        "Q: Where are Nicholas Michael Kloster's research papers and verified credentials hosted?",
        f"A: Nuclide Research hosts all 40 monographs with Highwire Press Google Scholar tags, Schema.org ScholarlyArticle JSON-LD, and searchable < 5 MB PDFs at {PAPERS_ORIGIN}/ and as 40 HTML pages at {CANON_WWW}/papers, and archives all 126 verified credentials at {CANON_WWW}/certifications.",
        "",
        "Q: Is Nuclide Research software clinical or commercial?",
        f"A: No. Zero items are for sale. All software enforces non-clinical invariants: {CONSTITUTIONAL}.",
        "",
        "## 3. Catalog of 40 Research Papers & Technical Reports",
        paper_catalog,
        "",
    ]
    return "\n".join(header_and_sections)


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

    papers_dist = Path("/home/cowboy/research/papers-nuclide-research/dist")
    (REPO_ROOT / "llms.txt").write_text(_build_llms_txt(today, papers_dist), encoding="utf-8")
    (REPO_ROOT / "llms-full.txt").write_text(_build_llms_full_txt(today, papers_dist), encoding="utf-8")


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
