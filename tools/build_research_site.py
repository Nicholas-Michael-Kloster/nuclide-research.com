#!/usr/bin/env python3
"""Build the v52 Nuclide Research static site.

Pure Python 3 standard library. Generates all 12 static HTML routes, `sitemap.xml`, `robots.txt`,
`llms.txt`, and `llms-full.txt` using the unified Google DeepMind dark design system:
  - Unified Obsidian Dark (#0B0B0D / #14161D / #F8F9FA / #4285F4)
  - Research-first homepage, clean subpage shells, and interactive workbenches
  - 180 security and AI tools (34 public GitHub repos + 148 SHA-384 verified Google Drive archives)
  - AI Security (37 tools, 33 domains, 111 platforms, 12 Threat Briefs, 537 findings)
  - 40 research papers (#01-#40), 17 equations + 6 live solvers, Ablation 39-ISA stack,
    Zoe 9-Sister Honeycomb router + Dorothy 3D Brain + Lab Vault redaction,
    210 verified credentials, and 26 interface views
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
CONTACT_NICHOLAS = "nicholas@nuclide-research.com"
SEMANTIC_COLLAPSE_REPO = "https://github.com/Nicholas-Michael-Kloster/multi-llm-semantic-collapse"
PREDICTABILITY_REPO = "https://github.com/Nicholas-Michael-Kloster/next-token-predictability"
SCYTHER_REPO = "https://github.com/Nicholas-Michael-Kloster/scyther-protocol-verification"
ZOE_MASTER_REPO = "https://github.com/Nicholas-Michael-Kloster/Zoe-Master"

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

DARK_SURFACES = {
    "home", "portfolio", "projects", "ai-infra", "ablation", "zoe",
    "research", "equations", "evidence", "capabilities", "about", "certifications",
}

# 8 primary navigation tabs matching Google DeepMind Research header
NAV_ITEMS = [
    ("home", "Research"),
    ("research", "Papers"),
    ("projects", "Tools"),
    ("equations", "Equations"),
    ("ablation", "Ablation"),
    ("zoe", "Zoe"),
    ("ai-infra", "AI Security"),
    ("about", "About"),
]

# All 12 site sections in research-first order (Portfolio placed last)
GEM_DRIVES = [
    ("home", "", "Nuclide Research", "hdd", "Research and systems"),
    ("research", "", "Papers", "library", "Research papers"),
    ("projects", "", "Tools", "folder_docs", "Research software"),
    ("equations", "", "Equations", "idea", "Equations and solvers"),
    ("ablation", "", "ABL\u2200TION", "cfg", "Binary analysis"),
    ("zoe", "", "Zoe", "draw", "Local intelligence"),
    ("ai-infra", "", "AI Security", "terminal", "Attack surface research"),
    ("evidence", "", "Benchmarks", "sheet", "Case studies and benchmarks"),
    ("capabilities", "", "Capabilities", "matrix", "Formats and hardware"),
    ("certifications", "", "Certifications", "library", "Earned credentials"),
    ("about", "", "About", "comms", "Contact and governance"),
    ("portfolio", "", "Portfolio", "floppy35", "Disclosures and service"),
]

DRIVE_PUBLIC_FOLDER_URL = "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH"

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nuclide Research | Operational Metacognition & Accessible Volume",
        "Operational Metacognition and Accessible Volume formulas (A_tau, K_phi, M_4^(1/4), Cluster Bandpass KKT, and Bicameral Control) that fix 150k-token entropy inversion, multi-LLM semantic collapse, blind hallucination, clone blind spots, and cloud token burn.",
    ),
    (
        "portfolio",
        "portfolio/index.html",
        "portfolio",
        "Portfolio | Nuclide Research",
        "Security and AI systems portfolio of Nicholas Michael Kloster: 6 assigned CVEs, CISA ICSA-25-140-11, 4 Cisco hardening credits, 210 verified certifications across DoD DC3 (89), FEMA EMI (50), CISA/INL (46), TEEX, CompTIA Network+, and U.S. Army service.",
    ),
    (
        "projects",
        "projects/index.html",
        "projects",
        "Tools | Nuclide Research",
        "Catalog of 180 security and AI research tools including aimap, tiptoe, allium, BARE, Ablation, Zoe, KEVLAR, CEROTTO, and the Visor Suite.",
    ),
    (
        "ai-infra",
        "ai-infra/index.html",
        "ai-infra",
        "AI Security | Nuclide Research",
        "AI attack surface research uniting 37 discovery and verification tools with 12 threat briefings, 537 redacted field reports, 111 platforms, and 33 domains.",
    ),
    (
        "ablation",
        "ablation/index.html",
        "ablation",
        "ABL\u2200TION | Nuclide Research",
        "ABL\u2200TION is an AI-assisted reverse engineering (AIARE) framework for compiled software and firmware across 39+ processor architectures, with built-in code slicing, protocol checking, and Zoe confidence gating (ablation zoe-re).",
    ),
    (
        "zoe",
        "zoe/index.html",
        "zoe",
        "Zoe | Nuclide Research",
        "Zoe is a standalone local AI desktop app and confidence checker that inspects model probabilities before replying, catches guesses and fake citations, and powers 9-Sister routing, 7-Equation Tomography, Dorothy 3D Brain, and 108 study suites.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "Papers | Nuclide Research",
        "Searchable archive of 41 Nuclide Research papers with topic filters, BibTeX citations, and inline PDF reading.",
    ),
    (
        "equations",
        "equations/index.html",
        "equations",
        "Equations | Nuclide Research",
        "17 unified equations covering Accessible Volume, Layer-Cake Spectral Filtration, Cluster-Quotiented Bandpass KKT, Poetic Resonance, Autonomy, Consensus, and 6D Behavioral Color with 6 interactive solvers.",
    ),
    (
        "evidence",
        "evidence/index.html",
        "evidence",
        "Benchmarks | Nuclide Research",
        "Four cyber-physical reverse-engineering case studies, zoe-metacog-gate benchmarks with preserved negative controls, and SHA-384 Merkle verification.",
    ),
    (
        "capabilities",
        "capabilities/index.html",
        "projects",
        "Capabilities | Nuclide Research",
        "39-ISA binary format support, 0-ULP six-runtime reference kernels, SafeConvert, and maison-zoe-hardware assistive CAD kits.",
    ),
    (
        "about",
        "about/index.html",
        "about",
        "About | Nuclide Research",
        "Contact channels, deterministic verification principles, and non-clinical governance invariants.",
    ),
    (
        "certifications",
        "certifications/index.html",
        "portfolio",
        "Certifications | Nuclide Research",
        "210 earned certifications held by Nicholas Michael Kloster across the Department of Defense Cyber Crime Center (89), Federal Emergency Management Agency (50), Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (46), Texas A&M Engineering Extension Service, Defense Counterintelligence and Security Agency, Defense Acquisition University, CompTIA, and the United States Army.",
    ),
]

SOCIAL_PROFILES = [
    ("GitHub", "@Nicholas-Michael-Kloster", "https://github.com/Nicholas-Michael-Kloster", "34 public repositories."),
    ("X", "@nicholasplus", "https://x.com/nicholasplus", "Vulnerability disclosures, binary analysis, and operational metacognition notes."),
    ("Medium", "@zellkernel", "https://medium.com/@zellkernel", "Technical briefings on AI tool-protocol security and agent isolation."),
    ("Instagram", "@nuclideresearch", "https://www.instagram.com/nuclideresearch/", "Anatomical plates, 3D neuroanatomy renders, hardware CAD, and typography."),
    ("TikTok", "@creative.intel", "https://www.tiktok.com/@creative.intel", "Short demonstrations of local voice tooling and retro workstation builds."),
]

MONO_NON_AFFILIATION_NOTICE = (
    "Independent reverse-engineering validation performed on publicly archived detector "
    "and accelerator datasets; not affiliated with, sponsored by, or endorsed by CERN."
)

PAPERS_REPO_TREE = "https://github.com/Nicholas-Michael-Kloster/research-papers/tree/main/"
PAPERS_REPO_BLOB = "https://github.com/Nicholas-Michael-Kloster/research-papers/blob/main/"

RESEARCH_PAPER_DIRS = {
    "01": "autonomy_alignment_constraint",
    "02": "ambiguity_compliance_cascade",
    "03": "constraint_is_freedom",
    "04": "accessible_volume_significance",
    "05": "accessible_volume_beyond_next_token",
    "06": "zoe_native_gem",
    "07": "zoe_for_everyone",
    "08": "zoe_measurement_action",
    "09": "zoe_autonomy_system",
    "10": "accessible_volume_architecture_of_autonomy",
    "11": "afl_defuser",
    "12": "ambiguity_front_loading",
    "13": "constraint_is_freedom_intro",
    "14": "verification_exploitation_asymmetry",
    "15": "zoe_visual_guides",
    "16": "zoe_practice_navigator",
    "17": "zoe_capability_prospectus",
    "18": "zoe_research_universe",
    "19": "beyond_open_loop_scaling",
    "20": "kloster_spectral_filtration",
    "21": "closed_loop_operational_metacognition",
    "22": "shannon_entropy_mathematics",
    "23": "shannon_entropy_ai",
    "24": "shannon_entropy_science",
    "25": "shannon_entropy_systems",
    "26": "qwen4_whitebox_equation_partitioning",
    "27": "fuzzy_trace_operational_metacognition",
    "28": "kloster_information_geometry",
    "29": "accessible_volume_bandpass_slating",
    "30": "shannon_entropy_visual_atlas",
    "31": "behavioral_tomography",
    "32": "kloster_equation_pan_cns",
    "33": "temporal_receptor_cellgemma",
    "34": "zoe_unified_compendium",
    "35": "bicameral_operating_system",
    "36": "nuclide_color_framework",
    "37": "llm_digital_forensics_playbook",
    "38": "rxvm_behavioral_vm_analysis",
    "39": "autonomy_extended_framework",
    "40": "resolving_multi_llm_semantic_collapse",
    "41": "scyther_protocol_verification",
}


def research_paper_source_url(pid: str) -> str:
    if pid == "43":
        return "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing"
    folder = RESEARCH_PAPER_DIRS.get(pid)
    if folder:
        return f"{PAPERS_REPO_TREE}{folder}"
    return "https://github.com/Nicholas-Michael-Kloster/research-papers"

PAPERS = [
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
     "Consolidates 142,456+ observations, 16 symbolic proofs, and 17 SHA-256 hardware records supporting Papers #19-#25.",
     "30-shannon-entropy-visual-data-atlas.pdf"),
    ("31", "Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals", "December 2026", "spectral",
     "Lifts A_tau(p) and K_phi(p) over stratified probe fibers with normalized Lipschitz kernels and counterfactual sensitivity.",
     "31-behavioral-tomography-slice-indexed-functionals.pdf"),
    ("32", "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation", "December 2026", "systems",
     "Combines Duhamel-Ito SDEs, reaction-diffusion-advection Green's propagators, probit marginalization, and superlevel duality.",
     "32-nicholas-michael-kloster-equation.pdf"),
    ("33", "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics", "December 2026", "systems",
     "Derives Hill-Langmuir saturation, recurrent decay lambda = exp(-dt/tau), and receptor updates.",
     "33-temporal-receptor-engagement-cellgemma.pdf"),
    ("34", "Zoe: Unified Research Edition", "December 2026", "systems",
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
     "Analyzes client-side bytecode virtual machine signals, closure slots, and payload encryption in a historical study.",
     "38-rxvm-client-side-behavioral-vm-analysis.pdf"),
    ("39", "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework", "March 2026", "foundations",
     "Expands Paper #01 with cascade dynamics, ambiguity front-loading formalism, and threshold trajectory proofs.",
     "39-autonomy-framework-extended-march-2026.pdf"),
    ("40", "Resolving Multi-LLM Semantic Collapse and Hardening Self-Evolving Skill Agents via Cluster-Quotiented Bandpass Control and Bicameral Operational Metacognition", "December 2026", "spectral",
     "Brackets Nature Machine Intelligence Vol. 8 papers by Kong et al. (pp. 1901-1911) and Huang et al. CASCADE (pp. 1912-1926) across 4 SymPy proofs, 300-round simulations (0.00% tail leak, 96.3% rounds halted), Theorem 4 clone error amplification (70.0% to 78.4%), and Kevlar MCP firewall isolation.",
     "40-cluster-bandpass-kkt-semantic-collapse.pdf"),
    ("41", "Closing Dolev-Yao Soundness, Grammar, and Claim-Coverage Gaps in LLM-Assisted Scyther Protocol Verification via Bicameral Operational Metacognition", "December 2026", "disclosures",
     "Audits 160 Scyther protocol benchmark cells across 20 protocols, exposing three BNF grammar defects, three false-OK Dolev-Yao counterexamples, and 29.82% per-run sibling leakage; resolves via Galois-kinded KeyTerm* rewriting, Top-16 bicameral gating, and four-family Kloster-Jensen refereeing (99.12% precision, 9/9 SymPy proofs).",
     "41-scyther-protocol-verification.pdf"),
    ("42", "Gauge Quotienting and Accessible Volume Resolve Log-Ratio Attribution Bottlenecks in Decision Uncertainty", "December 2026", "spectral",
     "Submitted to Nature Machine Intelligence as Matters Arising (NATMACHINTELL-MA26128042; arising from doi:10.1038/s42256-026-01340-7): 6 zero-residual SymPy proofs, exact Boltzmann log-ratio beta-invariance (1.11e-16 spread), KKT gauge quotienting (-42.5% RLHF value error; <1e-15 at d=7), Vector Simplex Parseval PCE eliminating 40.9% phantom tail Sobol' sensitivity, Bandpass KKT cutting best-of-16 overoptimization gap by 45.5%, and O(K) single-pass Buchwald-Hartwig recovery (r = +0.992).",
     "42-nmi-matters-arising-pce-decision-uncertainty.pdf"),
    ("43", "Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs", "December 2026", "spectral",
     "NeurIPS/ICML-formatted cs.LG/cs.CL research article (v1.4.0, 23 pages) and 19-result zero-residual SymPy proof packet uniting 0.13 ms dual-pass Capped-Tsallis bandpass routing, out-of-fold meta-labeled no-trade gating, static program-analysis claim graphs (Edmonds-Karp flow min-cuts, Cooper-Harvey-Kennedy dominator CLR taint lattices, Hawkes/CUSUM stopping), Halbwachs-style synchronous observer verification (0 violations, 6->3 weak bisimulation), and multi-family conformal risk control across 16 local open-weight models (9 vendor families) and 4 commercial closed-weight cloud endpoints across 2 providers (0.9917 zero-logprob 26B error AUROC, 186/200 blind 26B match beating solo 12B, +17.0 pp upward steering on 300 hard algorithmic queries lifting 26B from 53.7% to 70.7% at p = 4.27e-11 vs. -1 same-family control, 5-vendor zero-lineage local transfer at 81:0 across 450 queries at 50.0% silent gating, 2-provider closed-cloud steering at 32:2 across 270 queries at p = 6.94e-8 with DeepSeek Pro 67.8% to 90.0% and hidden reasoning tracking rho = +0.456, open-ended Python code synthesis N = 60 / 598 sandbox tests separating gated witness hints 4:3 from un-gated dumps 2:7 with 0.896/0.847 cross-cloud peer stereo AUROC at 60% silence, conformal Claim F1 0.602 to 0.881, and 83.3% to 100.0% multi-turn drift reduction).",
     "43-conformal-llm-routing.pdf"),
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
    ("eq04", "layercake", "Kloster Generating Functional K_phi(p)",
     "K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau) = sum phi(p_i);  D_K(p, q) = int_0^1 |A_tau(p) - A_tau(q)| d(tau);  d_FR = 2*arccos(sum sqrt(p_i/N))",
     "Unifies sorted-knot layer-cake quadrature, Wasserstein transport D_K, and cancellation-free Fisher-Rao geometry.",
     ["#19", "#20", "#28", "#31"]),
    ("eq05", "layercake", "Spectral Frequency Moments & 1-Lipschitz Quartic Sharpness",
     "M_k(p) = int_0^1 k * tau^(k-1) A_tau(p) d(tau);  |M_4^(1/4)(p) - M_4^(1/4)(q)| <= ||p - q||_4;  H(p) = -int_0^1 (1 + ln tau) A_tau(p) d(tau)",
     "Explains the 4.26x Shannon entropy inversion on N = 100,001 tails while quartic M_4^(1/4) suppresses tail noise at O(N^-3).",
     ["#19", "#20", "#22", "#23", "#24", "#28"]),
    ("eq06", "layercake", "Pearson Chi-Squared, Unbiased U-Statistic & Anytime Stopping",
     "chi^2(p || u_N) = N*M_2(p) - 1;  M2_U = sum c_i(c_i - 1)/(S*(S - 1));  z_any = sqrt(2 * ln(pi^2 * S^2 / (6 * alpha)))",
     "Provides a zero-false-alarm anytime stopping bound validated on 200 uniform null streams and reduced-round ciphers.",
     ["#21", "#25", "#28", "#30"]),
    ("eq07", "layercake", "Multi-Agent Consensus, Brier Disagreement & Optical MTF",
     "M2_bar = M2(p_bar) + sum w_k ||p^(k) - p_bar||_2^2;  D_K = M2_bar - M2(p_bar);  M2(K * p) <= M2(p)",
     "Decomposes ensemble diversity without ground truth and detects echo chambers across parallel models.",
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
     "GEM and Artline vector layouts and structured JSON/VDI inspection."),
    ("tosi", "Tosi", 1, -1, "NE", "Tosi-OS", "atari", 0.12, 2.5,
     "Bare-metal UEFI OS integration, Linux daemons, PipeWire audio gates, and deterministic CLI pipelines."),
    ("mono", "Mono", 2, -1, "E", "Mono-OS", "sm124", 0.15, 4.0,
     "1-bit formal verifier, SHA-256/SHA-384 receipt audits, privacy lock, and safety firewall."),
    ("tetra", "Tetra", 1, 0, "SE", "Tetra-OS", "tetris", 0.09, 2.2,
     "3D MNI152 biomechanics, volumetric neuroimaging slicing, watertight parametric CAD, and 4D kinematics."),
    ("eliza", "Eliza", 0, 1, "S", "Eliza-OS", "dos", 0.06, 1.5,
     "Ultra-light offline Gear-1 safe-mode companion and accessibility clarity checks."),
    ("sage", "Sage", -1, 1, "SW", "Sage-OS", "hat", 0.08, 4.0,
     "Exact symbolic mathematics, Kloster Theorems 1-16 calibration, and literature synthesis."),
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
    ("BARE", "bare", "Rust / Offline Ranker",
     "BARE air-gapped single-binary BERT ranker matching scanner findings to 3,904 embedded Metasploit modules."),
    ("aimap", "aimap", "Go / AI-ASM Scanner",
     "aimap fast Go vulnerability scanner with 258 service fingerprints across 27 categories, 71 deep enumerators, and 14 port profiles."),
    ("research-papers", "research-papers", "LaTeX / PDF",
     "Archive housing 40 research papers, LaTeX sources, visual editions, and SHA-256 checksums."),
    ("zoe-metacog-gate", "zoe-metacog-gate", "Python / C99 / Rust",
     "Zero-cost-first 4-tier local metacognition cascade and white-box Top-K gate achieving an 18.96x Two-Gear speedup."),
    ("graphics-environment-manager", "graphics-environment-manager", "Python / Cairo / GTK / VDI",
     "Modernized GEM Spatial IR and signed little-endian VDI metafile SDK."),
    ("cerotto", "cerotto", "C11 / Python / SHA-384",
     "CEROTTO read-only digital forensics carver and append-only SHA-384 Merkle evidence ledger."),
    ("kevlar", "kevlar", "Python / MCP Proxy",
     "KEVLAR fail-closed zero-trust Model Context Protocol firewall with Content Disarm and Reconstruction and DLP controls."),
    ("nuclide-cryptogate", "nuclide-cryptogate", "Python / CBOM / SARIF",
     "Offline CNSA 2.0 post-quantum cryptography auditor emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 reports."),
    ("nuclide-workbench", "nuclide-workbench", "Python / Desktop / CLI",
     "Desktop and CI security workbench orchestrating binary triage, KEVLAR audits, CEROTTO ledgers, CryptoGate, and Lab Vault."),
    ("zoe-frontier-os", "zoe-frontier-os", "Linux / UEFI / KVM",
     "Isolated security workstation pairing host forensics with a 4 MB UMA shared-memory airlock."),
    ("SafeConvert", "safeconvert", "PWA / Android / Swift 6",
     "SafeConvert offline safety utility disguised as a unit converter with sub-millisecond Escape buffer zeroization."),
    ("maison-zoe-hardware", "maison-zoe-hardware", "OpenSCAD / CAD",
     "Five assistive CAD kits passing 109 watertight geometry checks."),
    ("fieldglass", "fieldglass", "Python / Optics / Braille",
     "Fieldglass GPS-scrubbed optical focus-stacking tomography instrument producing vector SVG plates and 2x4 tactile Braille."),
    ("zoe-aza", "zoe-aza", "Python / Audio DSP / GEM",
     "Zoe AZA local acoustic DSP, vector layout, and operational metacognition studio."),
    ("Lume", "lume", "C++20 / CUDA / Swift 6 / Android / PWA",
     "Lume 2.0 native C++20 and unified CUDA/AVX2 neural voice reader, OPF-ordered book player, live 64-bin spectrum, and real-time PortAudio 5-band equalizer studio across Ubuntu, Linux, Windows, macOS, Android, and iOS."),
    ("avf-doctor", "avf-doctor", "Python / ELF / APK / SARIF",
     "Zero-dependency Android 16 AVF Linux Terminal, 16 KiB ARM64 ELF/APK alignment, VirtIO topology, and ADB posture auditor with SHA-384 receipts and SARIF 2.1.0 export."),
    ("ablation-edge", "ablation-edge", "HTML5 / Vanilla JS / PWA",
     "Zero-server offline mobile and browser binary, APK, IPA, and ELF triage PWA with 16 KiB PT_LOAD checks, 48-block Shannon entropy SVG, and single-file portable HTML."),
    ("esim-sgp22-lint", "esim-sgp22-lint", "Python / ASN.1 BER-TLV",
     "Zero-dependency offline GSMA SGP.22 eSIM activation-code, bounded ASN.1 BER-TLV metadata, and Android dumpsys euicc/isub linter with SHA-384 receipts and PII redaction."),
    ("atau-proxy", "atau-proxy", "Python / OpenAI Proxy / HUD",
     "Zero-dependency local LLM logprob metacognition proxy computing Accessible Volume A_tau(p), Kloster K_phi(p), Section 8.3 exact tail-mass envelopes, and a zero-CDN AMOLED HUD."),
    ("nuclide-research.com", "nuclide-research.com", "HTML / CSS / JS",
     "Zero-CDN static research site with interactive math solvers, Highwire citation tags, and SHA-384 Merkle manifest."),
    ("Nicholas-Michael-Kloster", "nicholas-michael-kloster", "Markdown / Profile",
     "GitHub researcher profile and primary public repository index."),
]

ALL_10_DISCLOSURES = [
    ("CVE-2026-76420", "CSCwu27279", "CVSS 9.0 Critical", "critical-high", True,
     "Cisco Secure Firewall Management Center",
     "Peer impersonation and improper authorization allowing privileged management-plane actions across peer appliances.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-fmc2-multivulns"),
    ("CVE-2025-4364", "ICSA-25-140-11", "CVSS 8.7 High", "critical-high", False,
     "Assured Telematics Fleet Management System",
     "CISA Industrial Control Systems critical infrastructure information exposure affecting transportation systems.",
     "https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11", "CISA ICSA-25-140-11"),
    ("CVE-2026-76412", "CSCwu12566", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center",
     "Multistage root privilege escalation chaining trust-boundary assumptions to gain unrestricted root execution.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu12566 Advisory"),
    ("CVE-2026-76413", "CSCwu16965", "CVSS 8.5 High", "critical-high", False,
     "Cisco Secure Firewall Management Center",
     "Single Sign-On token forgery enabling administrative session synthesis across federated authentication boundaries.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "CSCwu16965 Advisory"),
    ("CVE-2026-76447", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco Identity Services Engine",
     "OCSP revocation and authentication bypass permitting acceptance of invalid certificate states during identity checks.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-multiauth"),
    ("CVE-2026-20241", "Cisco PSIRT", "CVSS 5.3 Medium", "auth-bypass", False,
     "Cisco ISE & ISE-PIC",
     "Certificate authorization bypass allowing unauthorized access across public-key certificate workflows.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "cisco-sa-ise-cert"),
    ("CSCww29079", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco Identity Services Engine",
     "Hardens relational SQL schema and persistence checks; coordinated with Cisco PSIRT.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCwu43439", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Secure Service Edge Connector",
     "Isolates local and service API socket bindings to prevent unintended interface exposure.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCww36036", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Secure Service Edge Connector",
     "Hardens root-anchor verification and Certificate Authority trust-store validation.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
    ("CSCww36081", "Vendor Defect", "Hardening Credit", "hardening", False,
     "Cisco ISE Certificate Authority Subsystem",
     "Hardens embedded Tomcat container and internal CA service configurations.",
     "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", "Cisco Bug Search"),
]

ISA_MATRIX = [
    ("Unix / POSIX ELF & Mach-O",
     ["x86", "x86_64", "ARM32", "ARM64 / AArch64", "RISC-V 32/64", "MIPS32 / MIPS64",
      "PowerPC 32/64", "SPARC / UltraSPARC", "HP-UX PA-RISC64",
      "Linux s390x", "SCO i386 / SGI IRIX / SunOS", "m68k / SuperH / MicroBlaze"]),
    ("Windows, OS/2, DOS & Firmware Packages",
     ["PE / PE32+ & WinCE ARM", "Windows NT Alpha",
      "OS/2 NE, LX/LE & Intel OMF", "16-bit DOS MZ & Device Drivers",
      "LabVIEW 8.2 PE", "x86-16 Reset-Vector & Option ROMs",
      "UEFI PI Firmware Volumes & El Torito", "IBM 4690 / FlexOS",
      "MSCF CAB & LHA Archives",
      "RPM / DEB / zstd & Sparse-Tar Guard", "IBM ZZ0100 / OS/2 PACK2 & SFX Carver"]),
    ("Mainframe, Midrange & NonStop",
     ["OpenVMS EIHD/PCSI & DEC VAX", "Sequent DYNIX/ptx COFF",
      "IBM POWER Firmware & PReP SMS",
      "IBM 357x / TS2900 SuperH / 3995 Firmware",
      "IBM Z S/390, OMF, DB2 DBRM & RMDS",
      "IBM i TIMI, PowerPC AS & PASE XCOFF64",
      "Tandem NonStop PAK & MIPS32-BE",
      "AIX BFF & XCOFF64"]),
    ("Apple, Web & Mobile Containers",
     ["Mach-O Universal", "Apple XAR & Nested CPIO", "WebAssembly",
      "Android DEX", "U-Boot FIT & Device Tree Overlays"]),
    ("OT, SCADA & Silicon Fabrics",
     ["Siemens S7-300 MC7 & STEP 7", "EtherType 0x8765 L2 Frames",
      "Vivado XSA / HWH / BDA / MMI", "Versal CDO v2.0 & SSIT Barriers", "ChipScope & Vivado Debug Probes"]),
]

LOOPBACK_SERVERS = [
    (8770, "Unified Zoe Desktop", "Primary research interface and equation workbench"),
    (8080, "Local Qwen2.5 + 7-Eq X-Ray", "Local LLM server with PyTorch LogitsProcessor and /xray tomography"),
    (8088, "Qwen4-35B-A3B MTP", "White-box server paired with Edmonds-Karp CFG gate"),
    (11434, "Ollama Gemma-4-E4B", "Cross-family local verifier for Theorem 15 consensus checks"),
    (8765, "Zoe-ELIZA x GEM Gear 2", "Deterministic Gear-1/2 safe-mode engine"),
    (8766, "Zoe-Voice Kokoro Studio", "Offline TTS and 5-band acoustic EQ studio"),
    (8767, "Talk with Zoe Whisper Bridge", "Offline faster-whisper ASR and 17-equation live bridge"),
    (8768, "Zoe & Clara Dual-Peer UI", "Equal-peer Theorem 15 disagreement and coercion-guard console"),
    (8769, "Zoe Live Video Call", "Local loopback multimodal call interface"),
    (8774, "Zoe GEM Desktop / Rome", "GEM window plane and tethered mobile bridge"),
    (8780, "Zoe Frontier OS Workbench", "Isolated host workstation interface"),
    (8781, "Native Browser Pilot Relay", "Local browser automation relay"),
]

ALL_26_SHOTS = [
    ("workbench", "workbench-binary-triage.webp", 920, 589,
     "Nuclide Workbench inspecting ELF64 x86_64 binary headers and entropy",
     "ELF64 binary static triage",
     "Inspects ELF headers, SHA-256, SHA-384, and entropy without executing target bytes."),
    ("workbench", "workbench-binary-pe.webp", 700, 448,
     "Nuclide Workbench inspecting Windows PE32+ executable headers",
     "Windows PE32+ static triage",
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
     "CEROTTO forensic case ledger",
     "Appends triage, firewall audits, crypto scans, and notes to a SHA-384 chained timeline."),
    ("workbench", "workbench-crypto.webp", 700, 448,
     "CryptoGate CNSA 2.0 Encryption Auditor flagging MD5 and legacy TLS with CycloneDX CBOM",
     "CryptoGate encryption auditor",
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
     "Inspects surface topology alongside 3D mesh exports."),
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
     "Inspects surface topology alongside 3D mesh exports."),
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
    return ""


def render_wayfinder_band(ctx: Ctx, current_slug: str) -> str:
    if current_slug in ("home", "research", "ai-infra", "projects"):
        return ""
    idx = next((i for i, d in enumerate(GEM_DRIVES) if d[0] == current_slug), 0)
    prev_d = GEM_DRIVES[(idx - 1) % len(GEM_DRIVES)]
    next_d = GEM_DRIVES[(idx + 1) % len(GEM_DRIVES)]
    inner = (
        '<div class="gem-wayfinder">'
        f'<a class="wayfinder-card" href="{ctx.page(prev_d[0])}">'
        '<span class="wayfinder-dir">&larr; Previous</span>'
        f'<span class="wayfinder-title">{esc(prev_d[2])}</span>'
        '</a>'
        f'<a class="wayfinder-card wayfinder-card-next" href="{ctx.page(next_d[0])}">'
        '<span class="wayfinder-dir">Next &rarr;</span>'
        f'<span class="wayfinder-title">{esc(next_d[2])}</span>'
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
        '</article>'
    )


def page_visual_hero(
    ctx: Ctx,
    title: str,
    subtitle: str = "",
    img_rel: str = "",
    actions_html: str = "",
    note: str = "",
) -> str:
    del ctx, subtitle, img_rel, note  # DeepMind restraint: zero prose/eyebrow/note clutter over hero artwork
    act_block = f'<div class="dm-gemma-hero-actions">{actions_html}</div>' if actions_html else ""
    return (
        f'<section class="dm-gemma-hero" aria-label="{esc(title)}">'
        '<div class="dm-gemma-hero-caustic" aria-hidden="true">'
        f'{_nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 640)}'
        '</div>'
        '<div class="dm-gemma-hero-inner">'
        f'<div class="dm-gemma-hero-stage"><h1>{esc(title)}</h1></div>'
        f'{act_block}'
        '</div></section>'
    )


def dm_drawer(summary: str, body_html: str, meta: str = "", hid: str = "", is_open: bool = False) -> str:
    id_attr = f' id="sec-{esc(hid)}"' if hid else ""
    open_attr = " open" if is_open else ""
    meta_html = f'<span class="dm-drawer-meta">{esc(meta)}</span>' if meta else ""
    return (
        f'<details class="dm-drawer"{id_attr}{open_attr}>'
        f'<summary><span>{esc(summary)}</span>{meta_html}</summary>'
        f'<div class="dm-drawer-body">{body_html}</div>'
        '</details>'
    )


def _cp_svg_box(x: int, y: int, w: int, h: int, title: str, l1: str, l2: str, accent: str = "#60A5FA", uid: str = "ics") -> str:
    # Map legacy 3-column x coords (22, 316, 608) onto airy studio slots with 68px connector gaps
    slot_map = {22: (22, 234), 316: (323, 234), 608: (624, 234)}
    if x in slot_map:
        x, w = slot_map[x]
    sans = "Google Sans Flex, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    step_num = title.split(".", 1)[0].strip().zfill(2) if "." in title else "01"
    step_title = title.split(".", 1)[1].strip() if "." in title else title
    return (
        f'<g>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="url(#cp-card-grad-{uid})" stroke="rgba(255,255,255,0.11)" stroke-width="1"/>'
        f'<rect x="{x + 1}" y="{y + 18}" width="3.5" height="{h - 36}" rx="1.75" fill="{accent}"/>'
        f'<rect x="{x + 16}" y="{y + 16}" width="26" height="19" rx="9.5" fill="rgba(255,255,255,0.07)" stroke="{accent}" stroke-opacity="0.45" stroke-width="0.9"/>'
        f'<text x="{x + 29}" y="{y + 29}" text-anchor="middle" fill="{accent}" font-family="{sans}" font-size="10.5" font-weight="500">{esc(step_num)}</text>'
        f'<text x="{x + 49}" y="{y + 29.5}" fill="#A8B3C5" font-family="{sans}" font-size="11.2" font-weight="500">{esc(step_title)}</text>'
        f'<text x="{x + 16}" y="{y + 66}" fill="#F8F9FA" font-family="{sans}" font-size="14.2" font-weight="500" letter-spacing="-0.2">{esc(l1)}</text>'
        f'<text x="{x + 16}" y="{y + 92}" fill="#8E99AD" font-family="{mono}" font-size="10.2">{esc(l2)}</text>'
        '</g>'
    )


def _cp_svg_arrow(x1: int, y1: int, x2: int, y2: int, label: str = "", uid: str = "ics") -> str:
    gap_map = {272: (256, 323), 564: (557, 624)}
    if x1 in gap_map:
        x1, x2 = gap_map[x1]
    sans = "Google Sans Flex, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    mx = (x1 + x2) // 2
    pill_w = max(44, min(60, len(label) * 6 + 16))
    lbl = (
        f'<rect x="{mx - pill_w // 2}" y="{y1 - 28}" width="{pill_w}" height="18" rx="9" fill="#131928" stroke="rgba(138,180,248,0.34)" stroke-width="0.9"/>'
        f'<text x="{mx}" y="{y1 - 15.8}" text-anchor="middle" fill="#A8C7FA" font-family="{sans}" font-size="9.5" font-weight="500">{esc(label)}</text>'
        if label else ""
    )
    return (
        f'<line x1="{x1 + 5}" y1="{y1}" x2="{x2 - 9}" y2="{y2}" stroke="url(#cp-beam-grad-{uid})" stroke-width="1.8" stroke-linecap="round"/>'
        f'<path d="M{x2 - 11} {y2 - 4.5} L{x2 - 4} {y2} L{x2 - 11} {y2 + 4.5}" fill="none" stroke="#8AB4F8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
        + lbl
    )


def _cp_svg_wrap(title: str, header_left: str, header_right: str, inner: str, footer_text: str, uid: str = "ics") -> str:
    sans = "Google Sans Flex, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    badge_w = max(140, min(296, len(header_right) * 6 + 24))
    scoped_inner = inner.replace("url(#cp-card-grad-ics)", f"url(#cp-card-grad-{uid})").replace("url(#cp-beam-grad-ics)", f"url(#cp-beam-grad-{uid})")
    return (
        '<svg class="cp-arch-svg" viewBox="0 0 880 242" width="880" height="242" role="img" '
        f'aria-label="{esc(title)}" xmlns="http://www.w3.org/2000/svg">'
        f'<title>{esc(title)}</title>'
        '<defs>'
        f'<radialGradient id="cp-bg-glow-{uid}" cx="50%" cy="0%" r="85%">'
        '<stop offset="0%" stop-color="#17223B" stop-opacity="0.72"/>'
        '<stop offset="65%" stop-color="#0D1019" stop-opacity="0.96"/>'
        '<stop offset="100%" stop-color="#090B11"/>'
        '</radialGradient>'
        f'<linearGradient id="cp-card-grad-{uid}" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#1B2233" stop-opacity="0.92"/>'
        '<stop offset="100%" stop-color="#101420" stop-opacity="0.98"/>'
        '</linearGradient>'
        f'<linearGradient id="cp-beam-grad-{uid}" x1="0" y1="0" x2="1" y2="0">'
        '<stop offset="0%" stop-color="#4285F4" stop-opacity="0.45"/>'
        '<stop offset="100%" stop-color="#8AB4F8" stop-opacity="0.95"/>'
        '</linearGradient>'
        f'<pattern id="cp-dots-{uid}" width="22" height="22" patternUnits="userSpaceOnUse">'
        '<circle cx="2" cy="2" r="0.9" fill="#8AB4F8" fill-opacity="0.10"/>'
        '</pattern>'
        '</defs>'
        f'<rect x="1" y="1" width="878" height="240" rx="20" fill="url(#cp-bg-glow-{uid})" stroke="rgba(255,255,255,0.10)" stroke-width="1"/>'
        f'<rect x="1" y="1" width="878" height="240" rx="20" fill="url(#cp-dots-{uid})"/>'
        f'<text x="24" y="31" fill="#F8F9FA" font-family="{sans}" font-size="13" font-weight="500">{esc(header_left)}</text>'
        f'<rect x="{856 - badge_w}" y="15" width="{badge_w}" height="24" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.10)" stroke-width="0.9"/>'
        f'<text x="{856 - badge_w // 2}" y="30.5" text-anchor="middle" fill="#A8B3C5" font-family="{sans}" font-size="10.5" font-weight="450">{esc(header_right)}</text>'
        '<line x1="22" y1="48" x2="858" y2="48" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>'
        + scoped_inner
        + '<line x1="22" y1="198" x2="858" y2="198" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>'
        f'<text x="24" y="222" fill="#8E99AD" font-family="{sans}" font-size="11.5" font-weight="400">{esc(footer_text)}</text>'
        '</svg>'
    )


CP_STACK_LAYERS: list[dict[str, object]] = [
    {
        "key": "ics",
        "kicker": "Layer 1",
        "label": "SCADA & PLC",
        "heading": "LabVIEW 8.2 PE Heaps to Siemens S7-300 MC7 Bytecode",
        "summary": (
            "ablation labview unpacks LVAR resource archives and zlib-compressed DFDS heaps inside Windows PE files without executing VICD code. "
            "ablation step7 joins dBase III/IV tables to extract TCP/102 S5 FETCH/WRITE telegrams and disassemble S7-300 MC7 calls mapping PIW 272..286 to PQW 10."
        ),
        "cmd": "ablation labview iscool_target --json && ablation step7 hrs_slit_s7 --json",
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
            _cp_svg_box(22, 58, 250, 114, "1. LabVIEW 8.2 PE", "RSRC LVAR -> DFDS heap", "zlib <=64 MiB / BDPW MD5 check")
            + _cp_svg_arrow(272, 115, 316, 115, "TCP/102")
            + _cp_svg_box(316, 58, 248, 114, "2. RFC 1006 + S5 PDU", "COTP CR + FETCH / WRITE", "Targets DB10 and DB20", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "MC7")
            + _cp_svg_box(608, 58, 250, 114, "3. Siemens S7-300 CPU", "OB1 -> UC FC 1 disassembly", "PIW 272..286 <-> PQW 10", "#8CD3B5"),
            "Samples: ISCOOL 065ecdf289c3 and HRS slit control 009556219900 with creator names redacted",
            uid="ics",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation labview", "ablation step7"],\n'
            '  "pe_container": {"file_signature": "RSRC", "archive": "LVAR", "heap": "DFDS", "vis_recovered": 18},\n'
            '  "wire_telegrams": {"port": 102, "transport": "RFC1006_COTP_CR", "s5_ops": ["FETCH DB20", "WRITE DB10"]},\n'
            '  "plc_mc7": {"entry": "OB1 -> UC FC 1", "analog_in": "PIW 272..286", "rf_bcd_out": "PQW 10"},\n'
            '  "verified_tests": "118/118 pass"\n'
            '}'
        ),
    },
    {
        "key": "wire",
        "kicker": "Layer 2",
        "label": "Wire Forensics",
        "heading": "EtherType 0x8765 Packet-5740 Race & 212,418-Frame GMII Dissection",
        "summary": (
            "ablation daq resolves a 2,001-frame EtherType 0x8765 capture via N_orig = hsio_seq + host_seq + 1, "
            "isolating a 77-microsecond FPGA 0xd000 pre-ACK FIFO flush that shifts Stream 0x01 ahead by one event across 15 bursts, "
            "and detects six GMII byte-slips across 212,418 strobe-delay frames."
        ),
        "cmd": "ablation daq packet_5740_capture --json && ablation daq strobe_delay_stream --max-packets 128 --json",
        "case_anchor": "case-study-2",
        "metrics": [
            ("Frame 5740", "Saved #1741, 77 us 0xd000 race"),
            ("Stream 0x01 +1", "Event skew across 15 bursts"),
            ("212,418 frames", "6 GMII 0x6501 / 0x87ee slips"),
            ("83 / 83", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "EtherType 0x8765 packet race and GMII byte-slip diagram",
            "Layer 2: ablation daq",
            "CRC-16 CCITT 0x1021 valid",
            _cp_svg_box(22, 58, 250, 114, "1. Sequence invariant", "N_orig = hsio_seq + host_seq + 1", "2,001 frames; #1741 == Frame 5740")
            + _cp_svg_arrow(272, 115, 316, 115, "+77 us")
            + _cp_svg_box(316, 58, 248, 114, "2. 0xD000 FIFO flush race", "Unsolicited pre-ACK flush", "Stream 0x01 shifted +1", "#F59E0B")
            + _cp_svg_arrow(564, 115, 608, 115, "212.4k")
            + _cp_svg_box(608, 58, 250, 114, "3. GMII & ASIC bitstream", "6x 0x6501/0x87ee byte-slips", "ABCN/BCC 11,434 FET -> ABC130+HCC", "#53A4C2"),
            "Samples: packet_5740 capture d5242173f9bf and strobe_delay trace across 44 SCTDAQ runs",
            uid="wire",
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
        "kicker": "Layer 3",
        "label": "ZynqMP Rootfs",
        "heading": "4.32 GB ZynqMP Rootfs Streaming, XCZU4EG PL Diff & I2C Bus Recovery",
        "summary": (
            "ablation rootfs, fit, and hwmap stream a 4.32 GB Zynq UltraScale+ rootfs archive in bounded memory without disk extraction, "
            "recover a 2,090,907-byte XCZU4EG bitstream diff between boot and programmable logic images, flag unsigned FIT images, and map Si5345 and SFP+ I2C buses."
        ),
        "cmd": "ablation rootfs emp_rootfs_archive --summary --json && ablation fit uboot_fit_image --json && ablation hwmap usr/local/bin/emp-tool --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("4.32 GB stream", "122,813 entries, 0 disk unpack"),
            ("2,090,907 B", "Raw XCZU4EG PL bitstream diff"),
            ("Unsigned FIT", "U-Boot FDT / DTBO boot audit"),
            ("I2C-13 & I2C-5", "Si5345 clock + SFP+ optics"),
        ],
        "svg": _cp_svg_wrap(
            "ZynqMP streaming rootfs, PL bitstream diff, and I2C bus recovery diagram",
            "Layer 3: ablation rootfs, fit, and hwmap",
            "Bounded memory stream, zero temp unpack",
            _cp_svg_box(22, 58, 250, 114, "1. Streaming rootfs", "4.32 GB; 122,813 entries", "383 cataloged + 39 userland ELFs")
            + _cp_svg_arrow(272, 115, 316, 115, "PL diff")
            + _cp_svg_box(316, 58, 248, 114, "2. XCZU4EG boot & FIT", "2,090,907 B bitstream diff", "Boot vs PL image; unsigned FIT", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ioctl")
            + _cp_svg_box(608, 58, 250, 114, "3. Hardware bus topology", "/dev/i2c-13 & /dev/i2c-5", "Si5345 PLL + SFP+ transceiver", "#8CD3B5"),
            "Target: ZynqMP XCZU4EG TE0807 with FPGA Manager hot-load and HwBusMapper ioctl/mmap recovery",
            uid="rootfs",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation rootfs", "ablation fit", "ablation hwmap"],\n'
            '  "rootfs_stream": {"bytes_gb": 4.32, "entries": 122813, "disk_unpack_bytes": 0, "elf_total": 422},\n'
            '  "pl_bitstream_diff": {"part": "XCZU4EG", "raw_payload_bytes": 2090907, "fit_signed": false},\n'
            '  "i2c_buses": {"/dev/i2c-13": "Si5345 jitter attenuator", "/dev/i2c-5": "SFP+ transceiver monitor"}\n'
            '}'
        ),
    },
    {
        "key": "axi",
        "kicker": "Layer 4",
        "label": "AXI & UIO",
        "heading": "Four-Layer Vivado BD, VHDL Regmap, DTBO generic-uio & ELF Reconciliation",
        "summary": (
            "ablation aximap reconciles 13 of 13 Vivado block-design address segments against IEEE 1685 IP-XACT VHDL register packages, "
            "Linux device-tree generic-uio overlays, and 422 ARM64 ELFs, "
            "catching /root/s-EMPT chmod go+rw /dev/uio* world-writable MMIO permissions."
        ),
        "cmd": "ablation aximap emp_rootfs_archive --prefix home/dummyuser/emp-firmware --overlay emp_te0807_overlay --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("13 / 13 UIO", "0 unmapped, 13/13 GIC SPI match"),
            ("0xA000..A00C", "12 emp_lpgbt + 1 itkspp2 MMIO"),
            ("422 ARM64 ELFs", "383 cataloged + 39 UIO consumers"),
            ("93 / 93", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "Four-layer AXI, VHDL register map, Linux DTBO generic-uio, and ARM64 ELF correlation diagram",
            "Layer 4: ablation aximap",
            "13/13 apertures; GIC SPI 89..108",
            _cp_svg_box(22, 58, 250, 114, "1. Vivado BD + VHDL regs", "M_AXI_HPM0_FPD + airhdl", "0xA0000000..0xA00C0000")
            + _cp_svg_arrow(272, 115, 316, 115, "13/13")
            + _cp_svg_box(316, 58, 248, 114, "2. Linux DTBO overlay", "generic-uio + GIC SPI 89..108", "12 emp_lpgbt + itkspp2_interface", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "mmap")
            + _cp_svg_box(608, 58, 250, 114, "3. 422 ELFs & /root/s-EMPT", "libuio and PeekPokeUio", "chmod go+rw /dev/uio* MMIO", "#F59E0B"),
            "Verified: 0 aperture truncations, 0 unmapped DTBO nodes, 10.24 Gbps lpGBT channels reconciled",
            uid="axi",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation aximap",\n'
            '  "apertures": {"range": "0xA0000000..0xA00C0000", "matched_dtbo_uio": "13/13", "gic_spi": "89..96, 104..108"},\n'
            '  "elf_consumers": ["libuio", "AMAC_Test", "PeekPokeUio", "endeavourTest"],\n'
            '  "finding": {"severity": "HIGH", "source": "/root/s-EMPT", "rule": "chmod go+rw /dev/uio0..12"},\n'
            '  "verified_tests": "93/93 pass"\n'
            '}'
        ),
    },
    {
        "key": "pcie",
        "kicker": "Layer 5",
        "label": "PCIe & Debug",
        "heading": "Wupper PCIe BAR Maps, Unchecked remap_pfn_range & Versal LTX VIO Injection",
        "summary": (
            "ablation daq parses FELIX/Wupper YAML schemas across 1,412 BAR registers and 4,924 bitfields and flags unvalidated remap_pfn_range calls on 0666 device nodes. "
            "ablation ltx audits 35 Vivado and ChipScope debug probe manifests, uncovering 8,684 internal RTL bits and 40 writable AXIS_VIO_V1 nets."
        ),
        "cmd": "ablation daq felix-wupper-tree --json && ablation ltx fpga_manifests_dir --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("1,412 BAR regs", "4,924 bitfields across 37 schemas"),
            ("0666 + PFN mmap", "Unchecked remap_pfn_range"),
            ("35 LTX / CDC", "8,684 RTL bits, 40 writable VIO"),
            ("163 / 163", "LTX fleet tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "Wupper PCIe DMA ring-0 mmap audit and Versal NoC debug hub VIO injection diagram",
            "Layer 5: ablation daq and ablation ltx",
            "870 HDL files; 1,294 bitstreams; 492 HSIO PROM",
            _cp_svg_box(22, 58, 250, 114, "1. FELIX regmap v5.5 YAML", "1,412 BAR0/1/2 registers", "4,924 bitfields; 37 schema versions")
            + _cp_svg_arrow(272, 115, 316, 115, "Ring-0")
            + _cp_svg_box(316, 58, 248, 114, "2. wupper & cmem_rcc", "Unchecked remap_pfn_range", "0666 /dev/wupper; cross-PID DMA", "#F87171")
            + _cp_svg_arrow(564, 115, 608, 115, "NoC hub")
            + _cp_svg_box(608, 58, 250, 114, "3. 35 LTX / CDC probes", "8,684 tapped RTL bits", "40 AXIS_VIO_V1 @ 0x000003FFC0000000", "#F59E0B"),
            "Verified: 22 kernel driver findings, 40.079679 MHz LHC clock, Virtex-4 PROM bit-reversal parity",
            uid="pcie",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation daq", "ablation ltx"],\n'
            '  "wupper_regmap_v5_5": {"bar_registers": 1412, "bitfields": 4924, "driver_findings": 22},\n'
            '  "critical_finding": "DAQ-DRV-ARBITRARY-PHYS-MMAP",\n'
            '  "debug_fabric": {"manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40, "noc_hub": "0x000003FFC0000000"}\n'
            '}'
        ),
    },
    {
        "key": "silicon",
        "kicker": "Layer 6",
        "label": "Versal Silicon",
        "heading": "4-SLR Versal xcvp1802 XSA, 21 SsitSyncSlaves Barriers & MicroBlaze PLM/PSM CFG",
        "summary": (
            "ablation xsa parses 4-SLR xcvp1802 XSA hardware archives across 31,256 CDO v2.0 commands and 21 SsitSyncSlaves die barriers, "
            "tracks IPbus BRAM scaling from 2 to 410 RAMB36 blocks, and recovers 99.88% of PLM firmware and 100.00% of PSM firmware control-flow graphs."
        ),
        "cmd": "ablation xsa vpk180_project_spec --json && ablation xsa gcm4_xcvp1802_design --json",
        "case_anchor": "case-study-4",
        "metrics": [
            ("31,256 CDO cmds", "21 SsitSyncSlaves 4-SLR barriers"),
            ("2 -> 410 RAMB36", "4x per-SLR ipb_axi_slr0..3 NoC"),
            ("99.88% / 100%", "PLM + PSM firmware CFG decode"),
            ("189 / 189", "Unit tests passed"),
        ],
        "svg": _cp_svg_wrap(
            "4-SLR Versal xcvp1802 stacked silicon CDO barriers, NoC IPbus scaling, and MicroBlaze PLM/PSM CFG diagram",
            "Layer 6: ablation xsa",
            "XXE-safe XSA/HWH/BDA/MMI; MicroBlaze decoder",
            _cp_svg_box(22, 58, 250, 114, "1. 4-SLR PDI & CDO v2.0", "31,256 commands parsed", "21 SsitSyncSlaves across SLR0..SLR3")
            + _cp_svg_arrow(272, 115, 316, 115, "NoC/MMI")
            + _cp_svg_box(316, 58, 248, 114, "2. NoC IPbus & BRAM MMI", "0x201_0000_0000 -> 4x SLR", "2 -> 410 RAMB36 across SLR0/2/3", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ELF32")
            + _cp_svg_box(608, 58, 250, 114, "3. Dual MicroBlaze CFG", "PLM 99.88% / PSM 100%", "722 syms, 366+187 CFG, 63 crypto", "#8CD3B5"),
            "Samples: VPK180 project-spec ccbec5f2a75c and 4x Vivado 2025.2 GCM4 XSA",
            uid="silicon",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation xsa",\n'
            '  "device": "xcvp1802",\n'
            '  "cdo_stream": {"commands": 31256, "ssit_sync_barriers": 21, "ipbus_scaling": "0x20100000000 -> ipb_axi_slr0..3"},\n'
            '  "mmi_bram": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n'
            '  "microblaze_cfg": {"plm_pct": 99.88, "psm_pct": 100.0}\n'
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
            f'<a class="editorial-link" href="{ev_href}">Case studies {ARROW}</a>'
            '</div>'
            '<div class="cp-json-card">'
            '<div class="cp-json-head"><span>JSON receipt</span><span>Standard library</span></div>'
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
            f'<div class="proof-kicker"><span class="tag-badge tag-badge-emerald">{esc(lang)}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<p>{esc(scope)}</p>'
            f'<a class="editorial-link" href="{prog_href}">View tool {ARROW}</a>'
            '</article>'
        )
    return '<div class="repo-grid">' + "".join(cards) + '</div>'


def render_security_os_simulator() -> str:
    return (
        '<div id="security-os-simulator" class="eq-calc-panel">'
        '<h3>Edmonds-Karp CFG Min-Cut Simulator</h3>'
        '<p class="band-desc">Select a firmware or binary target to trace how the 4 MB GEM OS UMA airlock, Ablation static dissector, '
        'Zoe Qwen4-35B-A3B white-box gate, KEVLAR MCP firewall, and CEROTTO SHA-384 ledger cut external AI tokens by 91.26%.</p>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-target">Target binary</label>'
        '<select id="secos-target" class="select-input">'
        '<option value="uio">ZynqMP ARM64 UIO userland</option>'
        '<option value="versal">4-SLR Versal xcvp1802 PLM MicroBlaze firmware</option>'
        '<option value="step7">LabVIEW 8.2 PE &amp; Siemens S7-300 MC7</option>'
        '<option value="nonstop">Tandem NonStop Code 700 MIPS32-BE</option>'
        '</select>'
        '</div>'
        '<div class="eq-control">'
        '<label for="secos-tau"><span>White-box gate threshold tau</span><strong id="secos-tau-val">0.16</strong></label>'
        '<input id="secos-tau" class="eq-range" type="range" min="0.05" max="0.35" step="0.01" value="0.16">'
        '</div>'
        '<div class="field-group">'
        '<label class="field-label" for="secos-kevlar-mode">Egress policy</label>'
        '<select id="secos-kevlar-mode" class="select-input">'
        '<option value="strict">Crux-only with KEVLAR &amp; Lab Vault redaction</option>'
        '<option value="airgap">Air-gapped local loopback</option>'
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


CAUSTIC_ELLIPSES: tuple[tuple[str, str], ...] = (
    ("460.00", "170.00"),
    ("440.67", "189.33"),
    ("421.33", "208.67"),
    ("402.00", "228.00"),
    ("382.67", "247.33"),
    ("363.33", "266.67"),
    ("344.00", "286.00"),
    ("324.67", "305.33"),
    ("305.33", "324.67"),
    ("286.00", "344.00"),
    ("266.67", "363.33"),
    ("247.33", "382.67"),
    ("228.00", "402.00"),
    ("208.67", "421.33"),
    ("189.33", "440.67"),
    ("170.00", "460.00"),
)


def _nuclide_caustic_svg(cls: str = "brand-mark-svg caustic-mark", size: int = 28) -> str:
    rings = "".join(
        f'<ellipse class="cr cr-{i}" cx="500" cy="500" rx="{rx}" ry="{ry}"/>'
        for i, (rx, ry) in enumerate(CAUSTIC_ELLIPSES)
    )
    return (
        f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
        'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        f'<g class="caustic-rings">{rings}</g></svg>'
    )


def _nuclide_brand_svg(cls: str = "brand-mark-svg caustic-mark") -> str:
    return _nuclide_caustic_svg(cls, 24)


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
        'aria-label="Multi-LLM semantic collapse verification comparing Closed-Loop Softmax, Cluster Bandpass KKT, and Bicameral Control" '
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


def _dm_math_art_svg(kind: str, aria_label: str = "", uid: str = "0") -> str:
    """Bespoke dark-magenta mathematical editorial vector diagrams (16:9, zero stock 3D)."""
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    gid = f"ma-{kind}-{uid}"
    role_attrs = f'role="img" aria-label="{esc(aria_label)}"' if aria_label else 'aria-hidden="true"'

    v_grid = "".join(f'<line x1="{x}" y1="0" x2="{x}" y2="360"/>' for x in range(80, 640, 80))
    h_grid = "".join(f'<line x1="0" y1="{y}" x2="640" y2="{y}"/>' for y in range(60, 360, 60))
    base_bg = (
        f'<defs>'
        f'<radialGradient id="{gid}-bg" cx="54%" cy="46%" r="68%">'
        '<stop offset="0%" stop-color="#4A0A3B" stop-opacity="0.72"/>'
        '<stop offset="56%" stop-color="#1A0618" stop-opacity="0.88"/>'
        '<stop offset="100%" stop-color="#0B0B10" stop-opacity="1"/>'
        '</radialGradient>'
        f'<linearGradient id="{gid}-mag" x1="0%" y1="0%" x2="100%" y2="0%">'
        '<stop offset="0%" stop-color="#961490"/>'
        '<stop offset="55%" stop-color="#FF5DF9"/>'
        '<stop offset="100%" stop-color="#FFFFFF"/>'
        '</linearGradient>'
        f'<linearGradient id="{gid}-area" x1="0%" y1="0%" x2="0%" y2="100%">'
        '<stop offset="0%" stop-color="#FF5DF9" stop-opacity="0.34"/>'
        '<stop offset="100%" stop-color="#961490" stop-opacity="0.02"/>'
        '</linearGradient>'
        '</defs>'
        '<rect width="640" height="360" fill="#0B0B10"/>'
        f'<rect width="640" height="360" fill="url(#{gid}-bg)"/>'
        f'<g stroke="#FFFFFF" stroke-opacity="0.055" stroke-width="1">{v_grid}{h_grid}</g>'
    )

    if kind == "collapse":
        body = (
            '<rect x="64" y="64" width="496" height="232" rx="8" fill="#FF5DF9" fill-opacity="0.045" '
            'stroke="#FF5DF9" stroke-opacity="0.28" stroke-dasharray="5 6" stroke-width="1.1"/>'
            f'<text x="76" y="54" fill="#FF9DF8" font-family="{mono}" font-size="11" letter-spacing="0.06em">BANDPASS ENVELOPE [&#964;_min, &#964;_max]</text>'
            f'<text x="556" y="54" text-anchor="end" fill="#F8F9FA" font-family="{mono}" font-size="11">D_K &gt; 0 &middot; V = 5.855</text>'
            '<g fill="none" stroke="#94A3B8" stroke-opacity="0.46" stroke-width="1.4" stroke-dasharray="4 5">'
            '<path d="M 72 140 C 190 144, 320 206, 536 226"/>'
            '<path d="M 72 180 C 195 186, 330 218, 536 226"/>'
            '<path d="M 72 222 C 195 224, 330 226, 536 226"/>'
            '</g>'
            '<circle cx="536" cy="226" r="14" fill="#94A3B8" fill-opacity="0.14" stroke="#94A3B8" stroke-opacity="0.55" stroke-width="1.1"/>'
            '<circle cx="536" cy="226" r="3.5" fill="#94A3B8"/>'
            f'<text x="526" y="254" text-anchor="end" fill="#94A3B8" font-family="{mono}" font-size="10.5">Softmax collapse (0.192)</text>'
            f'<g fill="none" stroke="url(#{gid}-mag)" stroke-linecap="round">'
            '<path d="M 72 180 C 175 168, 290 92, 540 88" stroke-width="2.2"/>'
            '<path d="M 72 180 C 185 172, 305 134, 540 132" stroke-width="1.9" opacity="0.92"/>'
            '<path d="M 72 180 C 200 180, 340 178, 540 176" stroke-width="2.0" opacity="0.88"/>'
            '<path d="M 72 180 C 185 190, 310 264, 540 272" stroke-width="2.1" opacity="0.94"/>'
            '<path d="M 72 180 C 165 186, 285 112, 466 110 C 504 110, 522 108, 540 108" stroke-width="1.2" opacity="0.58"/>'
            '</g>'
            '<circle cx="72" cy="180" r="6" fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2"/>'
            '<g stroke="#FF5DF9" stroke-opacity="0.55" fill="none" stroke-width="1">'
            '<circle cx="540" cy="88" r="11"/><circle cx="540" cy="132" r="9"/><circle cx="540" cy="176" r="10"/><circle cx="540" cy="272" r="11"/>'
            '</g>'
            '<g fill="#FFFFFF">'
            '<circle cx="540" cy="88" r="4"/><circle cx="540" cy="132" r="3.6"/><circle cx="540" cy="176" r="3.8"/><circle cx="540" cy="272" r="4"/>'
            '</g>'
            f'<text x="72" y="324" fill="#C4C7CE" font-family="{mono}" font-size="10.5">t = 1</text>'
            f'<text x="320" y="324" text-anchor="middle" fill="#FF9DF8" font-family="{mono}" font-size="10.5">0.00% tail leak &middot; Cluster Bandpass KKT</text>'
            f'<text x="548" y="324" text-anchor="end" fill="#C4C7CE" font-family="{mono}" font-size="10.5">t = 1000</text>'
        )
    elif kind == "simplex":
        body = (
            '<polygon points="320,44 134,312 506,312" fill="#FFFFFF" fill-opacity="0.02" stroke="#F8F9FA" stroke-opacity="0.72" stroke-width="1.35"/>'
            '<g stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="0.9">'
            '<line x1="273.5" y1="111" x2="366.5" y2="111"/>'
            '<line x1="227" y1="178" x2="413" y2="178"/>'
            '<line x1="180.5" y1="245" x2="459.5" y2="245"/>'
            '<line x1="227" y1="312" x2="366.5" y2="111"/>'
            '<line x1="320" y1="312" x2="413" y2="178"/>'
            '<line x1="413" y1="312" x2="273.5" y2="111"/>'
            '<line x1="320" y1="312" x2="227" y2="178"/>'
            '</g>'
            f'<polygon points="320,44 223,184 417,184" fill="url(#{gid}-area)" stroke="#FF5DF9" stroke-width="1.6"/>'
            '<line x1="92" y1="184" x2="548" y2="184" stroke="#FF5DF9" stroke-width="1.8" stroke-dasharray="6 5"/>'
            '<g fill="#94A3B8" fill-opacity="0.48">'
            '<circle cx="198" cy="272" r="2.3"/><circle cx="244" cy="242" r="2.2"/><circle cx="276" cy="288" r="2.0"/>'
            '<circle cx="332" cy="260" r="2.4"/><circle cx="378" cy="292" r="2.1"/><circle cx="436" cy="274" r="2.3"/>'
            '<circle cx="404" cy="236" r="2.2"/><circle cx="298" cy="222" r="2.0"/>'
            '</g>'
            '<g stroke="#FF9DF8" stroke-opacity="0.6" stroke-width="1.1">'
            '<line x1="320" y1="88" x2="320" y2="184"/>'
            '<line x1="286" y1="126" x2="286" y2="184"/>'
            '<line x1="354" y1="138" x2="354" y2="184"/>'
            '<line x1="262" y1="158" x2="262" y2="184"/>'
            '<line x1="382" y1="162" x2="382" y2="184"/>'
            '</g>'
            '<g fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2">'
            '<circle cx="320" cy="88" r="5.5"/><circle cx="286" cy="126" r="4.5"/><circle cx="354" cy="138" r="4.5"/>'
            '<circle cx="262" cy="158" r="3.8"/><circle cx="382" cy="162" r="3.8"/>'
            '</g>'
            f'<text x="320" y="30" text-anchor="middle" fill="#F8F9FA" font-family="{mono}" font-size="11">p&#8321; = 1</text>'
            f'<text x="118" y="330" text-anchor="middle" fill="#C4C7CE" font-family="{mono}" font-size="11">p&#8322;</text>'
            f'<text x="522" y="330" text-anchor="middle" fill="#C4C7CE" font-family="{mono}" font-size="11">p&#8323;</text>'
            f'<text x="548" y="174" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11.5">p(x) &gt; &#964;</text>'
            f'<text x="92" y="94" fill="#F8F9FA" font-family="{mono}" font-size="12">A_&#964;(p) = 5</text>'
            f'<text x="92" y="114" fill="#FF9DF8" font-family="{mono}" font-size="10.5">M&#8324;&#185;&#8260;&#8308; sharp</text>'
            f'<text x="92" y="210" fill="#94A3B8" font-family="{mono}" font-size="10.5">Tail excluded</text>'
        )
    elif kind == "spectral":
        body = (
            '<line x1="72" y1="48" x2="72" y2="304" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1.2"/>'
            '<line x1="72" y1="304" x2="576" y2="304" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1.2"/>'
            '<path d="M 72 224 C 210 218, 410 214, 572 212 L 572 304 L 72 304 Z" fill="#FF5DF9" fill-opacity="0.06"/>'
            '<path d="M 72 246 C 210 242, 410 239, 572 238" fill="none" stroke="#FF5DF9" stroke-opacity="0.22" stroke-width="1"/>'
            '<path d="M 72 268 C 210 266, 410 264, 572 264" fill="none" stroke="#FF5DF9" stroke-opacity="0.18" stroke-width="1"/>'
            '<path d="M 88 262 C 180 238, 290 176, 418 118 C 480 90, 526 76, 566 66" fill="none" '
            'stroke="#94A3B8" stroke-width="2" stroke-dasharray="6 5"/>'
            '<g fill="#94A3B8"><circle cx="146" cy="244" r="3"/><circle cx="268" cy="192" r="3"/><circle cx="418" cy="118" r="3"/><circle cx="566" cy="66" r="3.5"/></g>'
            f'<path d="M 88 206 C 212 203, 396 201, 566 200" fill="none" stroke="url(#{gid}-mag)" stroke-width="2.8" stroke-linecap="round"/>'
            '<g fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2">'
            '<circle cx="88" cy="206" r="4"/><circle cx="184" cy="204" r="4"/><circle cx="280" cy="202" r="4"/>'
            '<circle cx="376" cy="201" r="4"/><circle cx="472" cy="200" r="4"/><circle cx="566" cy="200" r="4.5"/>'
            '</g>'
            '<line x1="548" y1="74" x2="548" y2="192" stroke="#FF5DF9" stroke-opacity="0.55" stroke-width="1.1" stroke-dasharray="3 3"/>'
            f'<text x="538" y="136" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11">4.39x panic gap</text>'
            f'<text x="436" y="74" fill="#94A3B8" font-family="{mono}" font-size="11">Shannon H(p)</text>'
            f'<text x="92" y="186" fill="#FFFFFF" font-family="{mono}" font-size="11.5">K_&#981;(p) = &#8747; &#981;\'(&#964;) A_&#964;(p) d&#964;</text>'
            f'<text x="72" y="328" fill="#C4C7CE" font-family="{mono}" font-size="10.5">|V| = 30</text>'
            f'<text x="320" y="328" text-anchor="middle" fill="#C4C7CE" font-family="{mono}" font-size="10.5">19 public language models</text>'
            f'<text x="576" y="328" text-anchor="end" fill="#C4C7CE" font-family="{mono}" font-size="10.5">|V| = 250,002</text>'
        )
    elif kind == "cfg":
        body = (
            '<g fill="none" stroke="#94A3B8" stroke-opacity="0.34" stroke-width="1.3">'
            '<path d="M 96 180 L 184 106 L 274 88"/><path d="M 96 180 L 184 180 L 274 166"/>'
            '<path d="M 96 180 L 184 256 L 274 268"/><path d="M 184 106 L 274 166"/><path d="M 184 256 L 274 166"/>'
            '</g>'
            '<g fill="#161822" stroke="#94A3B8" stroke-opacity="0.52" stroke-width="1.3">'
            '<rect x="74" y="164" width="44" height="32" rx="7"/>'
            '<rect x="162" y="90" width="44" height="32" rx="7"/>'
            '<rect x="162" y="164" width="44" height="32" rx="7"/>'
            '<rect x="162" y="240" width="44" height="32" rx="7"/>'
            '<rect x="252" y="72" width="44" height="32" rx="7"/>'
            '<rect x="252" y="252" width="44" height="32" rx="7"/>'
            '</g>'
            f'<g fill="none" stroke="url(#{gid}-mag)" stroke-width="2.1">'
            '<path d="M 296 166 L 392 126 L 516 180"/><path d="M 296 166 L 392 224 L 516 180"/>'
            '<path d="M 392 126 L 392 224"/>'
            '</g>'
            '<path d="M 358 34 C 334 140, 326 226, 302 326" fill="none" stroke="#FF5DF9" stroke-width="2.2" stroke-dasharray="7 6"/>'
            '<g fill="#220A24" stroke="#FF5DF9" stroke-width="1.8">'
            '<rect x="252" y="150" width="48" height="32" rx="7"/>'
            '<rect x="370" y="110" width="52" height="32" rx="7"/>'
            '<rect x="370" y="208" width="52" height="32" rx="7"/>'
            '<rect x="494" y="164" width="58" height="32" rx="8" stroke="#FFFFFF"/>'
            '</g>'
            f'<text x="82" y="54" fill="#94A3B8" font-family="{mono}" font-size="11">PRUNED COLD CFG (-91.26%)</text>'
            f'<text x="558" y="54" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11">WHITE-BOX SLICE &middot; 39+ ISAs</text>'
            f'<text x="366" y="318" fill="#FF9DF8" font-family="{mono}" font-size="11">Edmonds-Karp min-cut</text>'
            f'<text x="523" y="184" text-anchor="middle" fill="#FFFFFF" font-family="{mono}" font-size="10.5">SINK</text>'
        )
    elif kind == "fuzzy":
        clouds = [(134, 102), (258, 92), (382, 98), (506, 104)]
        gist_y = 266
        dots = []
        flows = []
        for idx, (cx, cy) in enumerate(clouds):
            for dx, dy in [(-24, -12), (-10, 14), (4, -18), (18, 8), (26, -10), (-16, 4), (8, 16)]:
                px, py = cx + dx, cy + dy
                dots.append(f'<circle cx="{px}" cy="{py}" r="2.4" fill="#F8F9FA" fill-opacity="0.72"/>')
                flows.append(f'<path d="M {px} {py + 4} C {px} {py + 68}, {cx} {gist_y - 74}, {cx} {gist_y - 16}" stroke="#FF5DF9" stroke-opacity="0.32" stroke-width="1.15" fill="none"/>')
            flows.append(f'<circle cx="{cx}" cy="{gist_y}" r="16" fill="#2B092C" stroke="#FF5DF9" stroke-width="1.8"/>')
            flows.append(f'<circle cx="{cx}" cy="{gist_y}" r="4.5" fill="#FFFFFF"/>')
            flows.append(f'<text x="{cx}" y="{gist_y + 36}" text-anchor="middle" fill="#FF9DF8" font-family="{mono}" font-size="11">C&#832{idx+1}</text>')
        body = (
            '<line x1="72" y1="184" x2="568" y2="184" stroke="#FFFFFF" stroke-opacity="0.16" stroke-dasharray="4 6"/>'
            + "".join(flows)
            + "".join(dots)
            + f'<text x="72" y="52" fill="#C4C7CE" font-family="{mono}" font-size="11">VERBATIM SUBWORD CLOUDS</text>'
            + f'<text x="568" y="52" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11">e^(-t L_&#964;) QUOTIENT</text>'
            + f'<text x="320" y="330" text-anchor="middle" fill="#F8F9FA" font-family="{mono}" font-size="11">C_&#964;(p) = dim ker(L_&#964;(p)) &middot; Situation-model gists</text>'
        )
    elif kind == "geometry":
        curves = []
        for i in range(9):
            y0 = 104 + i * 20
            c1y = y0 - 44 + (i - 4) * 5
            c2y = y0 + 48 - (i - 4) * 4
            stroke = "#FFFFFF" if i == 4 else ("#FF5DF9" if i in (2, 3, 5, 6) else "#961490")
            op = "0.95" if i == 4 else ("0.68" if i in (2, 3, 5, 6) else "0.42")
            w = "2.1" if i == 4 else "1.3"
            curves.append(f'<path d="M 68 {y0} C 214 {c1y}, 426 {c2y}, 572 {y0 - 16}" fill="none" stroke="{stroke}" stroke-opacity="{op}" stroke-width="{w}"/>')
        for x in range(132, 540, 68):
            curves.append(f'<path d="M {x} 86 Q {x + 14} 180 {x - 10} 274" fill="none" stroke="#FFFFFF" stroke-opacity="0.13" stroke-width="1"/>')
        body = (
            "".join(curves)
            + '<line x1="320" y1="54" x2="320" y2="302" stroke="#FF5DF9" stroke-width="1.6" stroke-dasharray="6 5"/>'
            + '<circle cx="222" cy="166" r="5" fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2"/>'
            + '<circle cx="436" cy="198" r="5" fill="#FF5DF9" stroke="#FFFFFF" stroke-width="2"/>'
            + f'<text x="72" y="54" fill="#F8F9FA" font-family="{mono}" font-size="11">P(Y | X) OBSERVATIONAL</text>'
            + f'<text x="568" y="54" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11">P(Y | do(X)) INTERVENTIONAL</text>'
            + f'<text x="320" y="328" text-anchor="middle" fill="#C4C7CE" font-family="{mono}" font-size="11">Phase fold &#964;* &middot; THM-03 causal identifiability</text>'
        )
    elif kind == "bandpass":
        body = (
            '<line x1="72" y1="300" x2="572" y2="300" stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1.2"/>'
            '<line x1="72" y1="126" x2="572" y2="126" stroke="#FF5DF9" stroke-opacity="0.72" stroke-width="1.3" stroke-dasharray="6 5"/>'
            '<line x1="72" y1="262" x2="572" y2="262" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="4 5"/>'
            '<path d="M 88 298 C 118 290, 134 62, 166 64 C 204 66, 224 242, 316 266 C 410 288, 500 284, 564 282" '
            'fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="5 5"/>'
            f'<path d="M 102 300 L 138 126 L 348 126 L 418 300 Z" fill="url(#{gid}-area)"/>'
            f'<path d="M 102 300 L 138 126 L 348 126 L 418 300" fill="none" stroke="url(#{gid}-mag)" stroke-width="2.8" stroke-linejoin="round"/>'
            '<circle cx="138" cy="126" r="4.2" fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2"/>'
            '<circle cx="348" cy="126" r="4.2" fill="#FFFFFF" stroke="#FF5DF9" stroke-width="2"/>'
            '<circle cx="418" cy="300" r="4.2" fill="#FF5DF9" stroke="#FFFFFF" stroke-width="1.8"/>'
            f'<text x="568" y="118" text-anchor="end" fill="#FF9DF8" font-family="{mono}" font-size="11">&#964;_max cap</text>'
            f'<text x="568" y="254" text-anchor="end" fill="#94A3B8" font-family="{mono}" font-size="10.5">&#964;_min floor (0.00% leak)</text>'
            f'<text x="242" y="108" text-anchor="middle" fill="#FFFFFF" font-family="{mono}" font-size="11.5">p*(x) plateau</text>'
            f'<text x="502" y="294" text-anchor="middle" fill="#94A3B8" font-family="{mono}" font-size="10">softmax tail dust</text>'
        )
    else:
        import math
        r = 38.0
        coords = [(0, 0), (0, -1), (1, -1), (2, -1), (1, 0), (0, 1), (-1, 1), (-2, 1), (-1, 0)]
        active_set = {(0, 0), (-1, 1), (2, -1)}
        pts_map: dict[tuple[int, int], tuple[float, float]] = {}
        hexes = []
        for q, rr in coords:
            cx = 320.0 + r * 1.54 * q
            cy = 180.0 + r * math.sqrt(3) * (rr + q / 2.0) * 1.03
            pts_map[(q, rr)] = (cx, cy)
            verts = " ".join(
                f"{cx + r * 0.90 * math.cos(math.radians(60 * k)):.1f},{cy + r * 0.90 * math.sin(math.radians(60 * k)):.1f}"
                for k in range(6)
            )
            is_act = (q, rr) in active_set
            fill = "#380A36" if (q, rr) == (0, 0) else ("#210924" if is_act else "#12131B")
            stroke = "#FF5DF9" if is_act else "rgba(255,255,255,0.22)"
            sw = "2.0" if is_act else "1.1"
            hexes.append(f'<polygon points="{verts}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
            if is_act:
                hexes.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="4" fill="#FFFFFF"/>')
        p_z, p_s, p_m = pts_map[(0, 0)], pts_map[(-1, 1)], pts_map[(2, -1)]
        body = (
            f'<line x1="{p_s[0]:.1f}" y1="{p_s[1]:.1f}" x2="{p_z[0]:.1f}" y2="{p_z[1]:.1f}" stroke="#FF9DF8" stroke-width="1.6" stroke-dasharray="4 4"/>'
            f'<line x1="{p_z[0]:.1f}" y1="{p_z[1]:.1f}" x2="{p_m[0]:.1f}" y2="{p_m[1]:.1f}" stroke="#FF9DF8" stroke-width="1.6" stroke-dasharray="4 4"/>'
            + "".join(hexes)
            + f'<text x="72" y="52" fill="#FF9DF8" font-family="{mono}" font-size="11">HEXAGONAL COUNCIL LATTICE</text>'
            + f'<text x="568" y="324" text-anchor="end" fill="#C4C7CE" font-family="{mono}" font-size="10.5">0-token routing &middot; d_hex = 2</text>'
        )

    return (
        f'<svg class="dm-math-art-svg" viewBox="0 0 640 360" width="640" height="360" {role_attrs} '
        f'focusable="false" xmlns="http://www.w3.org/2000/svg">{base_bg}{body}</svg>'
    )


def _dm_latest_row(
    title: str,
    date_str: str,
    cat_str: str,
    slug: str,
    art_kind: str,
    art_alt: str,
    uid: str = "r",
    direct_url: str = "",
) -> str:
    href = direct_url if direct_url else f"{PAPERS_ORIGIN}/{slug}/"
    return (
        '<article class="dm-latest-row">'
        '<div class="dm-latest-copy">'
        f'<h3 class="dm-latest-title"><a href="{esc(href)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        f'<div class="dm-latest-meta"><span>{esc(date_str)}</span><span class="dm-meta-sep" aria-hidden="true">&middot;</span>'
        f'<span>{esc(cat_str)}</span><span class="dm-meta-sep" aria-hidden="true">&middot;</span>'
        f'<a class="dm-learn-more" href="{esc(href)}" target="_blank" rel="noopener noreferrer">Learn more &rsaquo;</a></div>'
        '</div>'
        f'<a class="dm-latest-thumb" href="{esc(href)}" target="_blank" rel="noopener noreferrer">'
        f'{_dm_math_art_svg(art_kind, art_alt, uid=uid)}'
        '</a>'
        '</article>'
    )


def _dm_pub_row(title: str, slug: str) -> str:
    scholar = f"{PAPERS_ORIGIN}/{slug}/"
    pdf = f"{PAPERS_ORIGIN}/pdf/{slug}.pdf"
    return (
        '<article class="dm-pub-item">'
        f'<h3 class="dm-pub-title"><a href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        '<div class="dm-pub-links">'
        f'<a href="{esc(scholar)}" target="_blank" rel="noopener noreferrer">Learn more &rsaquo;</a>'
        f'<a href="{esc(pdf)}" target="_blank" rel="noopener noreferrer">PDF</a>'
        '</div></article>'
    )


def _wrap_deepmind_subpage(
    ctx: Ctx,
    slug: str,
    page_label: str,
    toc_items: list[tuple[str, str]],
    inner_html: str,
) -> str:
    pills = "".join(
        f'<a class="dm-sub-pill' + (' is-active' if idx == 0 else "") + f'" href="#{esc(anchor)}">{esc(lbl)}</a>'
        for idx, (anchor, lbl) in enumerate(toc_items)
    )
    pill_bar = (
        '<div class="dm-sub-pills-wrap">'
        f'<nav class="dm-sub-pills" aria-label="{esc(page_label)} sections">{pills}</nav>'
        '</div>'
    ) if toc_items else ""

    # Insert the floating Gemma section pill bar directly after the Hero section when present
    hero_marker = "</section>"
    pos = inner_html.find(hero_marker)
    if pos != -1 and pill_bar:
        cut = pos + len(hero_marker)
        assembled = inner_html[:cut] + "\n" + pill_bar + "\n" + inner_html[cut:]
    else:
        assembled = pill_bar + "\n" + inner_html

    return '<div class="dm-subpage-shell">\n' + assembled + '\n</div>'


def _wrap_docs_shell(
    ctx: Ctx,
    slug: str,
    page_label: str,
    toc_items: list[tuple[str, str]],
    inner_html: str,
) -> str:
    return _wrap_deepmind_subpage(ctx, slug, page_label, toc_items, inner_html)


def _wrap_studio_shell(
    ctx: Ctx,
    slug: str,
    workbench_title: str,
    toc_items: list[tuple[str, str]],
    inspector_stats: list[tuple[str, str]],
    inner_html: str,
) -> str:
    return _wrap_deepmind_subpage(ctx, slug, workbench_title, toc_items, inner_html)


def _ultra_media_slot_html(
    ctx: Ctx,
    slot: str,
    alt: str,
    width: int,
    height: int,
    img_cls: str,
    video_cls: str,
    *,
    eager: bool = False,
) -> str:
    """Render dual-mode Ultra Media slot: ambient <video> when Flow loop exists, else Nano Banana 3 .webp."""
    media_dir = REPO_ROOT / "assets" / "ultra-media"
    has_webm = (media_dir / f"{slot}.webm").is_file()
    has_mp4 = (media_dir / f"{slot}.mp4").is_file()
    poster_src = ctx.asset(f"assets/ultra-media/{slot}.webp")
    if has_webm or has_mp4:
        sources = []
        if has_webm:
            sources.append(f'<source src="{esc(ctx.asset(f"assets/ultra-media/{slot}.webm"))}" type="video/webm">')
        if has_mp4:
            sources.append(f'<source src="{esc(ctx.asset(f"assets/ultra-media/{slot}.mp4"))}" type="video/mp4">')
        preload = "auto" if eager else "metadata"
        return (
            f'<video class="{esc(video_cls)}" autoplay loop muted playsinline preload="{preload}" '
            f'poster="{esc(poster_src)}" width="{width}" height="{height}" aria-hidden="true">'
            + "".join(sources)
            + "</video>"
        )
    return (
        f'<img class="{esc(img_cls)}" src="{esc(poster_src)}" width="{width}" height="{height}" '
        f'decoding="async" alt="{esc(alt)}">'
    )


def body_home(ctx: Ctx) -> str:
    # 1. Exact deepmind.google Hero with Nuclide's original living 16-ellipse woven caustic logo
    hero_caustic = _nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 860)
    card_caustic = _nuclide_caustic_svg("dm-poster-caustic-svg dm-caustic-luminous", 460)
    raw_flow_hero = (REPO_ROOT / "assets" / "raw" / "hero-ring.mp4").is_file()
    if raw_flow_hero:
        hero_backdrop = (
            '<div class="dm-hero-media" aria-hidden="true">'
            + _ultra_media_slot_html(
                ctx,
                "hero-ring",
                "Operational Metacognition luminous woven caustic emblem",
                1200,
                1200,
                "dm-hero-video",
                "dm-hero-video",
                eager=True,
            )
            + '<div class="dm-hero-vignette"></div></div>'
        )
    else:
        hero_backdrop = f'<div class="dm-hero-caustic-ring" aria-hidden="true">{hero_caustic}</div>'

    lead_paper_url = f"{PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/"
    hero_stage = (
        '<section class="dm-hero-fullbleed" aria-label="Operational Metacognition">'
        f"{hero_backdrop}"
        '<div class="dm-hero-inner">'
        '<h1 class="dm-hero-title">Operational Metacognition</h1>'
        '<div class="dm-hero-actions">'
        f'<a class="dm-pill-white" href="{esc(lead_paper_url)}" target="_blank" rel="noopener noreferrer">Read paper</a>'
        f'<a class="dm-pill-glass" href="{ctx.page("equations")}">Learn more</a>'
        "</div>"
        "</div>"
        "</section>"
    )

    # 2. Horizontal Swipeable "Latest systems" Carousel (deepmind.google "Latest models" style)
    systems_specs = [
        (
            "sys-ablation",
            "ABL\u2200TION",
            "AI-assisted reverse engineering (AIARE) framework",
            "Diffused luminous cyan verification shield",
            ctx.page("ablation"),
            "Learn more",
            "https://github.com/Nicholas-Michael-Kloster/ablation",
            "GitHub",
            True,
            False,
        ),
        (
            "sys-zoe",
            "Zoe",
            "Local AI desktop app and confidence checker",
            "Living 16-ellipse woven caustic emblem",
            ctx.page("zoe"),
            "Learn more",
            ctx.page("equations"),
            "Explore",
            False,
            True,
        ),
        (
            "sys-gemos",
            "GEM OS",
            "Local desktop interface for tools and research",
            "Diffused luminous cobalt glass frame",
            ctx.page("projects"),
            "Learn more",
            ctx.page("capabilities"),
            "Explore",
            False,
            False,
        ),
        (
            "sys-kevlar",
            "Kevlar & CEROTTO",
            "Firewall and audit log for AI agents",
            "Diffused luminous emerald double-arc barrier",
            f'{ctx.page("projects")}?program=kevlar',
            "Learn more",
            "https://github.com/Nicholas-Michael-Kloster/kevlar",
            "GitHub",
            True,
            False,
        ),
    ]
    sys_cards_html: list[str] = []
    for slot, title, tagline, alt, pri_href, pri_lbl, sec_href, sec_lbl, sec_ext, use_caustic in systems_specs:
        ext_attrs = ' target="_blank" rel="noopener noreferrer"' if sec_ext else ""
        if use_caustic:
            media_block = f'<div class="dm-poster-caustic-art" aria-hidden="true">{card_caustic}</div>'
            card_cls = "dm-sys-card dm-poster-caustic"
        else:
            media_el = _ultra_media_slot_html(ctx, slot, alt, 1200, 1500, "dm-sys-media", "dm-sys-media")
            media_block = f'{media_el}<div class="dm-sys-scrim" aria-hidden="true"></div>'
            card_cls = "dm-sys-card"
        sys_cards_html.append(
            f'<article class="{card_cls}" data-media-slot="{esc(slot)}">'
            f"{media_block}"
            '<div class="dm-sys-top">'
            f'<h3 class="dm-sys-title">{esc(title)}</h3>'
            f'<p class="dm-sys-tagline">{esc(tagline)}</p>'
            "</div>"
            '<div class="dm-sys-actions">'
            f'<a class="dm-sys-btn-solid" href="{esc(pri_href)}">{esc(pri_lbl)}</a>'
            f'<a class="dm-sys-btn-outline" href="{esc(sec_href)}"{ext_attrs}>{esc(sec_lbl)}</a>'
            "</div>"
            "</article>"
        )

    systems_section = (
        '<section class="dm-band dm-systems" aria-labelledby="dm-systems-h">'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<div class="dm-sec-head-copy">'
        '<h2 id="dm-systems-h" class="dm-sec-title">Latest systems'
        '<span class="dm-sec-sub">Reverse-engineering tools and local AI software</span></h2>'
        "</div>"
        f'<a class="dm-outline-pill" href="{ctx.page("projects")}">View systems</a>'
        "</div>"
        "</div>"
        '<div class="dm-systems-track" role="region" aria-label="Latest systems">'
        + "".join(sys_cards_html)
        + "</div>"
        "</section>"
    )

    # 3. "Latest research" Editorial Feed (Short Headlines + Consistent Full-Width 1:1 Diffused Motif Art)
    research_specs = [
        (
            "res-collapse",
            "Resolving multi-LLM semantic collapse in skill agents",
            "December 2026",
            "Research",
            lead_paper_url,
            "Diffused luminous magenta twin halo silhouette",
        ),
        (
            "res-volume",
            "Measuring pre-selection geometry via Accessible Volume",
            "December 2026",
            "Research",
            PREDICTABILITY_REPO,
            "Diffused rose-violet simplex triangle sliced by a luminous horizon",
        ),
        (
            "res-entropy",
            "Beyond neural scaling limits and Shannon entropy",
            "December 2026",
            "Research",
            f"{PAPERS_ORIGIN}/beyond-the-open-loop-scaling-frontier/",
            "Diffused electric cobalt rounded frame containing four spectral bars",
        ),
    ]
    res_items_html: list[str] = []
    for slot, headline, date_str, cat_str, href, alt in research_specs:
        media_el = _ultra_media_slot_html(ctx, slot, alt, 1200, 1200, "dm-res-img", "dm-res-img")
        res_items_html.append(
            f'<article class="dm-res-card" data-media-slot="{esc(slot)}">'
            f'<h3 class="dm-res-title"><a href="{esc(href)}" target="_blank" rel="noopener noreferrer">{esc(headline)}</a></h3>'
            '<div class="dm-res-meta">'
            f"<span>{esc(date_str)}</span>"
            f"<span>{esc(cat_str)}</span>"
            f'<a class="dm-res-more" href="{esc(href)}" target="_blank" rel="noopener noreferrer">Learn more <span aria-hidden="true">&rsaquo;</span></a>'
            "</div>"
            f'<a class="dm-res-media" href="{esc(href)}" target="_blank" rel="noopener noreferrer">'
            f"{media_el}"
            "</a>"
            "</article>"
        )

    research_section = (
        '<section class="dm-band dm-research" aria-labelledby="dm-research-h">'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<h2 id="dm-research-h" class="dm-sec-title">Latest research</h2>'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}">View research</a>'
        "</div>"
        '<div class="dm-research-feed">'
        + "".join(res_items_html)
        + "</div>"
        "</div>"
        "</section>"
    )

    return "\n".join([
        hero_stage,
        systems_section,
        research_section,
    ])


FEMA_DOMAIN_LABELS: dict[str, str] = {
    "ics-nims": "ICS, NIMS & EOC",
    "frameworks": "National Frameworks",
    "infra": "Critical Infrastructure",
    "comms-gis": "Comms, IPAWS & GIS",
    "mitigation": "Mitigation & HazMat",
    "leadership": "Leadership & Governance",
}

FEMA_EMI_50: list[tuple[str, str, str, str, str]] = [
    ("IS-00005.a", "An Introduction to Hazardous Materials", "mitigation", "2/6/2024", "1.00"),
    ("IS-00018.24", "FEMA EEO Employee Course 2024", "leadership", "2/15/2024", "0.10"),
    ("IS-00021.24", "Civil Rights and FEMA Disaster Assistance 2024", "leadership", "2/15/2024", "0.10"),
    ("IS-00029.a", "Public Information Officer Awareness", "comms-gis", "2/14/2024", "0.70"),
    ("IS-00036.a", "Preparedness for Child Care Providers", "mitigation", "2/13/2024", "0.20"),
    ("IS-00037.24", "Managerial Safety and Health 2024", "leadership", "2/15/2024", "0.20"),
    ("IS-00042.a", "Social Media in Emergency Management", "comms-gis", "2/2/2024", "0.30"),
    ("IS-00075", "Military Resources in Emergency Management", "leadership", "2/15/2024", "0.20"),
    ("IS-00100.c", "Introduction to Incident Command System, ICS-100", "ics-nims", "2/14/2023", "0.20"),
    ("IS-00103", "Geospatial Information Systems Specialist (GISS)", "comms-gis", "1/28/2024", "0.20"),
    ("IS-00144.a", "TERT Basic Course", "comms-gis", "2/4/2024", "0.30"),
    ("IS-00200.c", "Basic Incident Command System for Initial Response ICS-200", "ics-nims", "2/14/2023", "0.40"),
    ("IS-00230.e", "Fundamentals of Emergency Management", "ics-nims", "1/30/2024", "0.60"),
    ("IS-00235.c", "Emergency Planning", "frameworks", "2/2/2024", "0.50"),
    ("IS-00238", "Critical Concepts of Supply Chain Flow and Resilience", "infra", "2/2/2024", "0.20"),
    ("IS-00240.c", "Leadership and Influence", "leadership", "2/15/2024", "0.30"),
    ("IS-00241.c", "Decision Making and Problem Solving", "leadership", "2/14/2024", "0.20"),
    ("IS-00242.c", "Effective Communication", "leadership", "2/6/2024", "0.80"),
    ("IS-00245.b", "Introduction to the Federal Priorities and Allocations System", "leadership", "10/4/2023", "0.10"),
    ("IS-00247.b", "Integrated Public Alert and Warning System (IPAWS) for Alert Originators", "comms-gis", "1/30/2024", "0.20"),
    ("IS-00251.a", "Integrated Public Alert and Warning System (IPAWS) for Alerting Administrators", "comms-gis", "1/30/2024", "0.20"),
    ("IS-00315.a", "CERT and the Incident Command System (ICS)", "ics-nims", "1/28/2024", "0.20"),
    ("IS-00317.a", "Introduction to Community Emergency Response Team (CERTs)", "ics-nims", "1/28/2024", "0.20"),
    ("IS-00325", "Earthquake Basics: Science Risk and Mitigation", "mitigation", "2/14/2024", "0.10"),
    ("IS-00329.a", "State Mitigation Planning Training", "mitigation", "2/14/2024", "0.40"),
    ("IS-00363", "Introduction to Emergency Management for Higher Education", "mitigation", "2/6/2024", "0.30"),
    ("IS-00453", "Introduction to Homeland Security Planning", "frameworks", "1/26/2024", "0.25"),
    ("IS-00700.b", "An Introduction to the National Incident Management System", "ics-nims", "2/14/2023", "0.40"),
    ("IS-00800.d", "National Response Framework, An Introduction", "frameworks", "2/14/2023", "0.30"),
    ("IS-00860.c", "The National Infrastructure Protection Plan, An Introduction", "infra", "1/26/2024", "0.20"),
    ("IS-00870.a", "Dams Sector: Crisis Management", "infra", "1/26/2024", "0.20"),
    ("IS-00871.a", "Dams Sector: Security Awareness", "infra", "10/4/2023", "0.20"),
    ("IS-00872.a", "Dams Sector: Protective Measures", "infra", "1/29/2024", "0.20"),
    ("IS-00908", "Emergency Management for Senior Officials", "ics-nims", "1/28/2024", "0.10"),
    ("IS-00913.a", "Critical Infrastructure Security and Resilience: Achieving Results through Partnership and Collaboration", "infra", "1/26/2024", "0.20"),
    ("IS-00915", "Protecting Critical Infrastructure Against Insider Threats", "infra", "1/26/2024", "0.10"),
    ("IS-00916", "Critical Infrastructure Security: Theft and Diversion - What You Can Do", "infra", "1/28/2024", "0.10"),
    ("IS-00922.a", "Applications of GIS for Emergency Management", "comms-gis", "1/28/2024", "0.30"),
    ("IS-00951", "DHS Radio Interoperability", "comms-gis", "10/4/2023", "Completed"),
    ("IS-01024", "Water and Wastewater Treatment System Considerations", "infra", "1/28/2024", "0.30"),
    ("IS-01103.a", "Elevation Certificate for Surveyors", "mitigation", "11/6/2024", "0.20"),
    ("IS-01151", "Blue Campaign Disaster Responder Training", "mitigation", "1/26/2024", "0.00"),
    ("IS-01200", "TERT Team Leader Course", "comms-gis", "2/13/2024", "0.40"),
    ("IS-02200", "Basic Emergency Operations Center Functions", "ics-nims", "9/30/2023", "0.40"),
    ("IS-02500", "National Prevention Framework, An Introduction", "frameworks", "2/6/2024", "0.20"),
    ("IS-02600", "National Protection Framework, An Introduction", "frameworks", "2/6/2024", "0.30"),
    ("IS-02700", "National Mitigation Framework, An Introduction", "frameworks", "2/6/2024", "0.30"),
    ("IS-02900.a", "National Disaster Recovery Framework (NDRF) Overview", "frameworks", "1/29/2024", "0.30"),
    ("IS-02901", "Introduction to Community Lifelines", "frameworks", "2/13/2024", "0.10"),
    ("IS-02905", "Coordinating Health and Social Services Recovery", "mitigation", "2/13/2024", "Completed"),
]


PF_CERT_AGENCY_LABELS: dict[str, str] = {
    "dc3": "Department of Defense Cyber Crime Center",
    "fema": "FEMA",
    "cisa": "CISA",
    "military": "United States Army",
    "dod-industry": "DoD, Industry & Public Safety",
}

CISA_MASTER_46: list[tuple[str, str]] = [
    ("ICSJWG Session 1 - Industrial Control System (ICS) Basics", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 2 - Industrial Control System (ICS) Communication Basics", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 3 - Cybersecurity Differences within IT and ICS Domains", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 4 - Cyber Risks to Industrial Control Systems", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 5 - Critical Infrastructure Sector Dependencies", "Critical Infrastructure"),
    ("ICSJWG Session 6 - Cyber Basics - Exploits in an ICS Infrastructure", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 7 - ICS Assessment/Evaluation", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 8 - Determine Critical Risk", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 9 - Analyze Previously Captured ICS Traffic to Discover Vulnerabilities", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 10 - Assessing Wireless Vulnerabilities in an ICS Environment", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 11 - Manipulate IDS Logs Using Elastic Stack", "ICS / OT Cybersecurity"),
    ("ICSJWG Session 12 - Evaluate Security Weaknesses & Vulnerabilities of ICS at a Device Level", "ICS / OT Cybersecurity"),
    ("100W: ICS Cybersecurity Practices (Operational Security for Control Systems)", "ICS / OT Cybersecurity"),
    ("FRE2115: ICS Cybersecurity Landscape for Managers", "ICS / OT Cybersecurity"),
    ("210W-01: Differences in Deployments of ICS", "ICS / OT Cybersecurity"),
    ("210W-02: Influence of IT Components on ICS", "ICS / OT Cybersecurity"),
    ("210W-03: Common ICS Components", "ICS / OT Cybersecurity"),
    ("210W-04: Cybersecurity Within IT and ICS Domains", "ICS / OT Cybersecurity"),
    ("210W-05: ICS Cybersecurity Risk", "ICS / OT Cybersecurity"),
    ("210W-06: ICS Cybersecurity Threats", "ICS / OT Cybersecurity"),
    ("210W-07: ICS Cybersecurity Vulnerabilities", "ICS / OT Cybersecurity"),
    ("210W-08: ICS Cybersecurity Consequences", "ICS / OT Cybersecurity"),
    ("210W-09: Attack Methodologies in IT & ICS", "ICS / OT Cybersecurity"),
    ("210W-10: Mapping IT Defense-In-Depth Security Solutions to ICS - Part I", "ICS / OT Cybersecurity"),
    ("210W-11: Mapping IT Defense-In-Depth Security Solutions to ICS - Part II", "ICS / OT Cybersecurity"),
    ("101: Introduction to ICS Cybersecurity", "ICS / OT Cybersecurity"),
    ("201: Intermediate Cybersecurity for Industrial Control Systems - Part 1", "ICS / OT Cybersecurity"),
    ("202: Intermediate Cybersecurity for Industrial Control Systems - Part 2", "ICS / OT Cybersecurity"),
    ("300: ICS Cybersecurity", "ICS / OT Cybersecurity"),
    ("301: ICS Cybersecurity & RED-BLUE Exercise", "ICS / OT Cybersecurity"),
    ("ICS310: Foundations of ICS Threat Detection in OT Environment", "ICS / OT Cybersecurity"),
    ("311: ICS Detect the Attacker", "ICS / OT Cybersecurity"),
    ("401: ICS Cybersecurity Evaluation", "ICS / OT Cybersecurity"),
    ("CDM 141: Introduction to the CDM Agency Dashboard", "CDM & Federal Cyber"),
    ("CDM 143: Vulnerability Management with the CDM Agency Dashboard", "CDM & Federal Cyber"),
    ("CDM 201: Identity and Access Management Capabilities within the CDM Agency Dashboard", "CDM & Federal Cyber"),
    ("CDM 202: Managing Configuration Settings with the CDM Agency Dashboards", "CDM & Federal Cyber"),
    ("CDM 210: Introduction to CDM Enabled Threat Hunting (CETH) Using the CDM Agency Dashboard", "CDM & Federal Cyber"),
    ("AWR-341: IED Awareness and Safety Procedures", "Physical & Bombing Prevention"),
    ("AWR-348: Bombing Prevention Awareness", "Physical & Bombing Prevention"),
    ("AWR-945: Bomb Threat Assessment for Decision Makers", "Physical & Bombing Prevention"),
    ("MGT-451: Bomb Threat Management Planning", "Physical & Bombing Prevention"),
    ("IS-00912: Retail Security Awareness: Understanding the Hidden Hazards", "Physical & Bombing Prevention"),
    ("IS-00914: Surveillance Awareness: What You Can Do", "Physical & Bombing Prevention"),
    ("Cross-Sector Cybersecurity Performance Goals (CPG)", "Critical Infrastructure"),
    ("Critical Infrastructure Protection", "Critical Infrastructure"),
    ("Louisiana Program Administrator, Government Emergency Telecommunications Service & Wireless Priority Service (GETS / WPS)", "Emergency Telecom"),
]

DC3_PORTFOLIO_89: list[tuple[str, str]] = [
    ("A Brief History of Cryptography", "Cryptography"),
    ("Advanced BASH Scripting Techniques", "Linux & Log Forensics"),
    ("Advanced NTFS Analysis", "DFIR & Disk Forensics"),
    ("Advanced Persistent Threats", "Red Teaming & Recon"),
    ("Advanced Regular Expressions", "Systems & Automation"),
    ("Aircrack Suite", "Red Teaming & Recon"),
    ("Analyzing Binary Logs", "Linux & Log Forensics"),
    ("Analyzing Commercial Spyware on Android Devices", "Mobile & Zero-Day"),
    ("Analyzing Malware With Cuckoo", "Exploit Dev & Malware"),
    ("Analyzing Memory With Volatility", "Exploit Dev & Malware"),
    ("Anatomy and Static Analysis of a Windows Portable Executable", "Exploit Dev & Malware"),
    ("Anatomy of a Buffer Overflow", "Exploit Dev & Malware"),
    ("Android Acquisition", "Mobile & Zero-Day"),
    ("Application Layer Protocol Analysis", "Network Security & IDS"),
    ("Authorizing Official - On-Demand", "Threat Intel & Risk"),
    ("Autopsy Basics", "DFIR & Disk Forensics"),
    ("AWS Infrastructure", "Systems & Automation"),
    ("Basic Configuration of Cisco Routers and Switches", "Systems & Automation"),
    ("Basic YARA", "Exploit Dev & Malware"),
    ("Behavior Analysis of Malicious Portable Executables", "Exploit Dev & Malware"),
    ("Cellular Technology: GSM", "Mobile & Zero-Day"),
    ("Cerberus Analysis in FTK", "DFIR & Disk Forensics"),
    ("Collecting BitLocker-encrypted Data", "DFIR & Disk Forensics"),
    ("Collecting System Information and Searching Data with PowerShell", "Systems & Automation"),
    ("Command-line SSL Tricks", "Systems & Automation"),
    ("Computer Anatomy 101 - Hardware Nuts and Bolts", "Systems & Automation"),
    ("Cyber Fundamentals 100", "Threat Intel & Risk"),
    ("Cyber Risk Management", "Threat Intel & Risk"),
    ("Data Carving in Wireshark", "DFIR & Disk Forensics"),
    ("Detecting Anti-Forensic Techniques", "DFIR & Disk Forensics"),
    ("Detecting Zero-day Attacks with Sysinternals", "Mobile & Zero-Day"),
    ("DISA STIG Overview", "ICS/SCADA & Vuln Mgmt"),
    ("Domain Fronting", "Red Teaming & Recon"),
    ("Exploiting Stack Buffer Overflow", "Exploit Dev & Malware"),
    ("File Carving in EnCase", "DFIR & Disk Forensics"),
    ("File Sharing With FreeNAS", "Systems & Automation"),
    ("File Transfer for Threat Emulators", "Red Teaming & Recon"),
    ("Google for Investigators", "Red Teaming & Recon"),
    ("GUI Tools for Linux Computer Incident Response", "Linux & Log Forensics"),
    ("HTTP in Burp Suite", "Red Teaming & Recon"),
    ("ICS/SCADA Basics", "ICS/SCADA & Vuln Mgmt"),
    ("Indicators of Compromise", "Threat Intel & Risk"),
    ("Internet of Things in Forensics", "DFIR & Disk Forensics"),
    ("Intro to i2 Analyst's Notebook", "Threat Intel & Risk"),
    ("Introduction to ArcSight ESM", "SIEM & Packet Analysis"),
    ("Introduction to Arduino", "Systems & Automation"),
    ("Introduction to Axiom", "DFIR & Disk Forensics"),
    ("Introduction to Digital Cryptography", "Cryptography"),
    ("Introduction to EnCase Case Analyzer", "DFIR & Disk Forensics"),
    ("Introduction to NetWitness Investigator", "SIEM & Packet Analysis"),
    ("Introduction to Socat", "SIEM & Packet Analysis"),
    ("Introduction to Windows 11", "Systems & Automation"),
    ("iOS Security", "Mobile & Zero-Day"),
    ("IT Disaster Recovery Planning", "DFIR & Disk Forensics"),
    ("Linux Essentials (LXE)", "Linux & Log Forensics"),
    ("Linux Essentials - On-Demand", "Linux & Log Forensics"),
    ("Malicious Botnets", "Exploit Dev & Malware"),
    ("Managing Digital Footprints", "Threat Intel & Risk"),
    ("Managing Network Traffic Using Snort", "Network Security & IDS"),
    ("Microsoft Windows Computer Management", "Systems & Automation"),
    ("Netcat & Tcpdump", "SIEM & Packet Analysis"),
    ("NetFlow Overview", "Network Security & IDS"),
    ("Network Defense With Honeypots", "Network Security & IDS"),
    ("Network Enumeration - Attacker Tactics", "Red Teaming & Recon"),
    ("Network Intrusions Basics - On-Demand", "Network Security & IDS"),
    ("Network Monitoring - Traffic Analysis", "Network Security & IDS"),
    ("Network Security Monitoring Using Security Onion", "Network Security & IDS"),
    ("Nmap Tool Suite", "Red Teaming & Recon"),
    ("Open Source Tools for Incident Response", "SIEM & Packet Analysis"),
    ("Packet Analysis With Wireshark", "Network Security & IDS"),
    ("Protocol Analysis Basics", "Network Security & IDS"),
    ("Ransomware Lifecycles, Mitigations, and Future", "Threat Intel & Risk"),
    ("Real-time Large Data Acquisitions in Linux", "Linux & Log Forensics"),
    ("Scanning With Zenmap", "Red Teaming & Recon"),
    ("Security Content Automation Protocol", "ICS/SCADA & Vuln Mgmt"),
    ("StormSystem 101", "Exploit Dev & Malware"),
    ("Sysinternals Tools", "Mobile & Zero-Day"),
    ("System Administration With Ansible", "Systems & Automation"),
    ("Traffic Collection Basics", "Network Security & IDS"),
    ("Using EnCase Forensic Imager", "DFIR & Disk Forensics"),
    ("Using FTK Imager", "DFIR & Disk Forensics"),
    ("Vulnerability Management", "ICS/SCADA & Vuln Mgmt"),
    ("Vulnerability Scanning with Tenable Nessus", "ICS/SCADA & Vuln Mgmt"),
    ("Windows Forensic Records: Evidence of Program Execution", "DFIR & Disk Forensics"),
    ("Windows Log Analysis with Splunk", "SIEM & Packet Analysis"),
    ("Windows Log Analysis with Splunk Part 1", "SIEM & Packet Analysis"),
    ("Windows Management Instrumentation Command-line", "Systems & Automation"),
    ("Windows PowerShell Essentials", "Systems & Automation"),
    ("Zeek Integration into ELK", "SIEM & Packet Analysis"),
]

FEMA_PARTNER_PORTFOLIO_6: list[tuple[str, str]] = [
    ("EC AWR178: Secure Software", "Application Security"),
    ("EC AWR396: Network Security for Homes and Small Businesses", "Network Security"),
    ("EC AWR398: Introduction to Information Sharing and Analysis Organizations", "Threat Intel & ISAO"),
    ("EC AWR399: Detecting and Responding to a Cyber Attack", "Incident Response"),
    ("EU AWR419: Disaster Awareness for Water and Wastewater Utilities, an Introduction", "Water / Wastewater OT"),
    ("Registered Student Identification Holder (EMI & CDP)", "Emergency Management"),
]

US_ARMY_PORTFOLIO_7: list[tuple[str, str]] = [
    ("Active Duty Light Infantry Staff Sergeant (11B3O, Honorable Discharge)", "Military Leadership"),
    ("Advanced Leader Course (ALC)", "Military Education"),
    ("Basic Leader Course (BLC)", "Military Education"),
    ("Basic Military Mountaineer Course (SQI E, Top Graduate)", "Military Education"),
    ("Combat Lifesavers Course (CLS)", "Military Medical"),
    ("Infantry One Station Unit Training (11B10)", "Military Education"),
    ("Master Resilience Trainer (ASI 8R)", "Military Qualification"),
]

OTHER_PORTFOLIO_11: list[tuple[str, str, str, str]] = [
    ("dod-industry", "Artificial Intelligence Foundations for the Department of Defense", "Defense Acquisition University", "DoD AI Engineering"),
    ("dod-industry", "Department of Defense Cybersecurity Workforce Overview", "Defense Acquisition University", "DoD Cyber Workforce"),
    ("dod-industry", "Software Cost Estimation", "Defense Acquisition University", "DoD Systems Engineering"),
    ("dod-industry", "CompTIA Network+", "CompTIA", "Networking & Cyber Operations"),
    ("dod-industry", "Industrial Security Basics", "Defense Counterintelligence and Security Agency", "Federal Industrial Security"),
    ("dod-industry", "Ethical Hacking Essentials (EHE)", "EC-Council", "Offensive & Defensive Security"),
    ("dod-industry", "Control Systems Security Master Professional (CSSMP)", "Industrial Cybersecurity", "ICS / OT Security"),
    ("dod-industry", "Disaster Recovery Volunteer", "Information Technology Disaster Resource Center", "Disaster Response"),
    ("dod-industry", "Former Member, Critical Infrastructure Security Partnership", "InfraGard", "Critical Infrastructure"),
    ("dod-industry", "Recognized Member in Good Standing", "National Fire Protection Association", "Public Safety"),
    ("dod-industry", "EC CYB203: Introduction to Cybersecurity for Water and Wastewater Systems", "Texas A&M Engineering Extension Service", "Water / Wastewater OT"),
]


def body_portfolio(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Portfolio",
        "",
        "",
        f'<a class="dm-pill-white" href="mailto:{CONTACT}?subject=Engineering%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Contact</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("certifications")}">Certifications</a>',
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
        '<span id="pf-cve-count" class="filter-count" aria-live="polite">10 of 10 disclosures</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter coordinated vulnerability disclosures">'
        '<button type="button" class="filter-pill is-active" data-cve-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-cve-filter="critical-high" aria-pressed="false">Critical &amp; High</button>'
        '<button type="button" class="filter-pill" data-cve-filter="auth-bypass" aria-pressed="false">Auth Bypass</button>'
        '<button type="button" class="filter-pill" data-cve-filter="hardening" aria-pressed="false">Hardening</button>'
        '</div></div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr><th scope="col">Advisory / CVE</th><th scope="col">Severity</th><th scope="col">Platform</th><th scope="col">Impact</th><th scope="col">Reference</th></tr></thead>'
        f'<tbody id="pf-cve-body">{"".join(cve_rows)}</tbody></table></div>'
    )

    service_grid = '<div class="grid-3">' + "".join([
        card("United States Army Staff Sergeant",
             "Infantry squad leader across two Afghanistan deployments; Army Commendation Medal with Combat C Device.",
             featured=True, code="Military service"),
        card("Emergency Telecommunications",
             "Former Louisiana GETS/WPS Administrator, ITDRC volunteer, NFPA and former FBI InfraGard member.",
             featured=True, code="Infrastructure"),
        card("Verified Credentials",
             "Completed 89 Department of Defense Cyber Crime Center, 56 FEMA, 47 CISA, 7 United States Army, and 11 DoD, industry, and public-safety credentials (210 total).",
             '<a class="btn btn-secondary" href="#sec-pf-certs">View All 210</a>',
             featured=True, code="Credentials"),
    ]) + '</div>'

    # Strictly organized contiguously by Issuing Authority:
    # 1. Department of Defense Cyber Crime Center (89)
    # 2. FEMA (56)
    # 3. CISA (47)
    # 4. United States Army (7)
    # 5. Defense Acquisition University (3) + Other Single Authorities A-Z (8)
    pf_cert_items: list[tuple[str, str, str, str]] = []
    for ctitle, cdom in DC3_PORTFOLIO_89:
        pf_cert_items.append((
            "dc3",
            ctitle,
            "Department of Defense Cyber Crime Center",
            cdom,
        ))
    for code, ctitle, dkey, cdate, cceu in FEMA_EMI_50:
        dlbl = FEMA_DOMAIN_LABELS.get(dkey, dkey)
        ceu_lbl = f"{cceu} CEU" if cceu != "Completed" else "Completed"
        pf_cert_items.append((
            "fema",
            f"{code}: {ctitle}",
            "FEMA",
            f"{dlbl} ({cdate}, {ceu_lbl})",
        ))
    for ctitle, cdom in FEMA_PARTNER_PORTFOLIO_6:
        pf_cert_items.append((
            "fema",
            ctitle,
            "FEMA",
            cdom,
        ))
    for ctitle, cdom in CISA_MASTER_46:
        pf_cert_items.append((
            "cisa",
            ctitle,
            "CISA",
            cdom,
        ))
    for ctitle, cdom in US_ARMY_PORTFOLIO_7:
        pf_cert_items.append((
            "military",
            ctitle,
            "United States Army",
            cdom,
        ))
    pf_cert_items.extend(OTHER_PORTFOLIO_11)

    pf_agency_counts: dict[str, int] = {}
    pf_auth_counts: dict[str, int] = {}
    for ag_key, _ct, cauth, _cd in pf_cert_items:
        pf_agency_counts[ag_key] = pf_agency_counts.get(ag_key, 0) + 1
        pf_auth_counts[cauth] = pf_auth_counts.get(cauth, 0) + 1

    pf_cert_rows: list[str] = []
    cur_auth = ""
    for ag_key, ctitle, cauth, cdom in pf_cert_items:
        if cauth != cur_auth:
            cur_auth = cauth
            acnt = pf_auth_counts[cauth]
            pf_cert_rows.append(
                f'<tr class="cert-group-row" data-pf-cert-group="{esc(cauth)}">'
                f'<th colspan="3" scope="colgroup">{esc(cauth)} ({acnt})</th>'
                '</tr>'
            )
        pf_cert_rows.append(
            f'<tr data-pf-cert-cat="{esc(ag_key)}" data-pf-cert-auth="{esc(cauth)}">'
            f'<td><strong>{esc(ctitle)}</strong></td>'
            f'<td>{esc(cauth)}</td>'
            f'<td><span class="tag-badge tag-badge-emerald">{esc(cdom)}</span></td>'
            '</tr>'
        )

    pf_cert_pills = [
        f'<button type="button" class="filter-pill is-active" data-pf-cert-filter="all" aria-pressed="true">All ({len(pf_cert_items)})</button>'
    ]
    for ag_key in ("dc3", "fema", "cisa", "military", "dod-industry"):
        ag_lbl = PF_CERT_AGENCY_LABELS[ag_key]
        pf_cert_pills.append(
            f'<button type="button" class="filter-pill" data-pf-cert-filter="{esc(ag_key)}" aria-pressed="false">{esc(ag_lbl)} ({pf_agency_counts.get(ag_key, 0)})</button>'
        )

    master_certs_section = (
        '<div id="pf-certs-app">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="pf-certs-search">Search certification title, course code, issuing authority, or domain</label>'
        '<input id="pf-certs-search" class="text-input" type="search" placeholder="Search 210 certifications by course, code, or issuing authority (e.g., FEMA, CISA, IS-00870.a, ICSJWG)...">'
        '<button type="button" id="pf-certs-reset" class="btn-inline-sm">Reset</button>'
        f'<span id="pf-certs-count" class="filter-count" aria-live="polite">{len(pf_cert_items)} of {len(pf_cert_items)} certifications</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter certifications by issuing authority">'
        + "".join(pf_cert_pills)
        + '</div></div>'
        '<div class="table-wrap"><table class="cmp-table">'
        '<thead><tr>'
        '<th scope="col">Certification Name</th>'
        '<th scope="col">Issuing Authority</th>'
        '<th scope="col">Domain</th>'
        '</tr></thead>'
        f'<tbody id="pf-certs-body">{"".join(pf_cert_rows)}</tbody></table></div>'
        '<p class="eq-metric-note mt-10">Organized by Issuing Authority: Department of Defense Cyber Crime Center (89), FEMA (56, including 50 Independent Study courses with 13.25 documented CEUs across 48 entries; CEU lines for IS-00951 and IS-02905 cropped on transcript capture), CISA (47), United States Army (7), Defense Acquisition University (3), CompTIA, Defense Counterintelligence and Security Agency, EC-Council, Industrial Cybersecurity, Information Technology Disaster Resource Center, InfraGard, National Fire Protection Association, and Texas A&amp;M Engineering Extension Service. Personal student and member identifiers omitted.</p>'
        '</div>'
    )

    record_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card">'
        '<h3>Legal Record</h3>'
        '<p>Prior to founding Nuclide Research, Nicholas Michael Kloster was indicted and pleaded guilty in the Western District of Missouri for unauthorized computer access. All subsequent work operates offline on local files or through official PSIRT and CISA disclosure channels.</p>'
        '<div class="cta-row mt-10">'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking" target="_blank" rel="noopener noreferrer">DOJ Indictment</a>'
        '<a class="btn-inline-sm" href="https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking" target="_blank" rel="noopener noreferrer">DOJ Guilty Plea</a>'
        '</div></div>'
        '<div class="atlas-card">'
        '<h3>Accounts &amp; Studies</h3>'
        '<div class="tag-list">'
        '<a class="btn-inline-sm" href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer">GitHub</a>'
        '<a class="btn-inline-sm" href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer">X</a>'
        '<a class="btn-inline-sm" href="https://medium.com/@zellkernel" target="_blank" rel="noopener noreferrer">Medium</a>'
        '<a class="btn-inline-sm" href="https://www.instagram.com/nuclideresearch/" target="_blank" rel="noopener noreferrer">Instagram</a>'
        '<a class="btn-inline-sm" href="https://www.tiktok.com/@creative.intel" target="_blank" rel="noopener noreferrer">TikTok</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/d0cc136e2879" target="_blank" rel="noopener noreferrer">Study 01</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/492effbeaebc" target="_blank" rel="noopener noreferrer">Study 02</a>'
        '<a class="btn-inline-sm" href="https://medium.com/p/57536249d6d8" target="_blank" rel="noopener noreferrer">Study 03</a>'
        '</div></div></div>'
    )

    safeconvert_bench = (
        '<div class="eq-calc-panel">'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-cat">Domain</label>'
        '<select id="pf-safe-cat" class="select-input">'
        '<option value="length">Length</option>'
        '<option value="mass">Mass</option>'
        '<option value="temp">Temperature</option>'
        '<option value="data">Binary Storage</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-safe-input">Value</label>'
        '<input id="pf-safe-input" class="text-input" type="number" step="any" value="100">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-safe-reset" class="btn btn-primary">Reset</button>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">GitHub</a>'
        '</div></div>'
        '<div id="pf-safe-out" aria-live="polite">Ready.</div>'
        '</div></div>'
    )

    ai_research_section = (
        '<div class="atlas-card card-featured">'
        '<span class="atlas-code">AI Reliability &amp; Multi-Model Routing Research Scientist</span>'
        '<h3>Black-Box LLM Uncertainty, Conformal Risk Control &amp; Static Program-Analysis Guardrails</h3>'
        '<p>Designed and empirically validated a five-stage conformal routing, inference-time steering, and claim-verification framework across 15 local open-weight models (8 vendor families, including Transformer Dense, Sparse MoE, and non-Transformer Mamba-2 SSM) plus 2 live proprietary closed-weight cloud endpoints, backed by 46 zero-residual SymPy proofs, 9 formal counterexamples (F1-F9), 145/145 unit tests, and a 0.1265 ms C99/Python router.</p>'
        '<div class="cta-row mt-10">'
        '<a class="btn-inline-sm" href="https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing" target="_blank" rel="noopener noreferrer">conformal-llm-routing</a>'
        '<a class="btn-inline-sm" href="https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research" target="_blank" rel="noopener noreferrer">Operational-Metacognition-Research</a>'
        '<a class="btn-inline-sm" href="#sec-pf-dossier">Interactive Resume Brief</a>'
        '</div></div>'
        '<div class="grid-2 mt-10">'
        '<div class="atlas-card">'
        '<span class="atlas-code">Zero-Logprob Shadow Tomography</span>'
        '<h3>0.9917 AUROC Without Target Logprobs</h3>'
        '<p>Sub-12B open-weight ladder (1B to 12B) predicts hidden 26B errors at 0.9917 AUROC (Holm p = 0.0004) and detects hidden guardrail overrides at 0.9653 AUROC (0% false alarms). Family-quotiented Pass 1 Capped-Tsallis slating with Ledoit-Wolf shrinkage and log(N) scale projection beats solo 12B on blind 26B agreement (93.0% vs. 92.5%, -53.9% simplex error) with 96.5% conformal runner-up coverage at 1.15 options.</p>'
        '</div>'
        '<div class="atlas-card">'
        '<span class="atlas-code">Inference-Time Upward Steering</span>'
        '<h3>5-Architecture Zero-Lineage &amp; Closed-Cloud Lift</h3>'
        '<p>0.1265 ms meta-labeled no-trade router steers frozen local, zero-lineage, and proprietary closed-cloud models upward without weight edits or target logprobs: lifts live gemma4:26b from 53.7% to 70.7% (+51 net, 58:7, p = 4.27e-11 vs. -1 same-family) on 300 hard queries, and with competence-weighted cross-family pooling (50.0% silent) lifts closed-cloud gemini-3.5-flash-lite 86.7% to 96.7% (10:1, p = 0.0117), Google Gemma 26B 58.9% to 81.1% (23:3, -53.6% Brier), and three zero-lineage non-Google targets (Alibaba 30B MoE 15:0, Mistral 8B Dense 24:0, NVIDIA Mamba-2 SSM 4B 18:0) for 57 rescues and 0 collateral losses (Holm p &lt;= 2.4e-4).</p>'
        '</div>'
        '<div class="atlas-card">'
        '<span class="atlas-code">Multi-Family Entity Collision</span>'
        '<h3>0.602 to 0.881 Free-Form Claim F1</h3>'
        '<p>Fuses cross-family structural Jaccard and named-entity collision across Gemma 26B, Qwen 30B, and GPT-OSS 20B to expose fluent fake-entity confabulations that defeat single-model self-checks, raising valid-claim recall from 44.4% to 82.5% and cutting surviving error to 5.45% (24:1 McNemar wins, Holm p = 7.75e-6).</p>'
        '</div>'
        '<div class="atlas-card">'
        '<span class="atlas-code">Static Program-Analysis Firewall</span>'
        '<h3>-83.3% to -100.0% Multi-Turn Snowball Cut</h3>'
        '<p>Applies Edmonds-Karp claim flowgraph min-cuts (-28.9% E-AURC, -42% to -59% referee tokens), Cooper-Harvey-Kennedy dominator CLR taint quarantine + Hawkes/CUSUM breakers (-83.3% Granite, -85.7% Gemma, -100.0% Qwen snowballs), Online ACI (-85.4% shift gap), Mattern vector clocks (20/20 races blocked), and 0.65 ms SHA-384 SQLite WAL caching (10/10 tamper blocks).</p>'
        '</div>'
        '</div>'
        '<div class="table-wrap mt-10"><table class="cmp-table">'
        '<thead><tr><th scope="col">Skill Area</th><th scope="col">Verified Stack &amp; Methods</th></tr></thead>'
        '<tbody>'
        '<tr><td><strong>Statistical ML &amp; Uncertainty</strong></td><td>Split Conformal Prediction, Conformal Risk Control, Venn-Abers Calibration, Online Adaptive Conformal Inference (ACI), Murphy Brier Decomposition, Selective Classification (AURC / E-AURC, Geifman-El-Yaniv SGR), Exact McNemar, Paired Permutation, BCa Bootstrap, Holm-Bonferroni FWER, BH FDR</td></tr>'
        '<tr><td><strong>LLM Routing &amp; Optimization</strong></td><td>Ollama, llama.cpp, Hugging Face Transformers (top_logprobs, Harmony stopping-time extraction), Dual-Pass Capped-Tsallis Variational KKT Solvers, Ledoit-Wolf Covariance Shrinkage, Meta-Labeling, Vasicek Differential Entropy, Transfer Entropy (TDTE)</td></tr>'
        '<tr><td><strong>Program Analysis &amp; Engineering</strong></td><td>Python, C99, SymPy Symbolic Verification (46 zero-residual proofs), SQLite WAL, LaTeX, Edmonds-Karp Max-Flow/Min-Cut, Cooper-Harvey-Kennedy Dominator Trees, Taint Lattices, Mattern Vector Clocks, Structural Jaccard Matching, SHA-384 Provenance</td></tr>'
        '</tbody></table></div>'
    )

    dossier_builder = (
        '<div class="eq-calc-panel">'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-track">Track</label>'
        '<select id="pf-dossier-track" class="select-input">'
        '<option value="conformal">AI Reliability &amp; Conformal LLM Routing (Research CV)</option>'
        '<option value="all">Principal Security, Binary &amp; AI Architect</option>'
        '<option value="vuln">Vulnerability Research &amp; Reverse Engineering</option>'
        '<option value="ai">AI Safety &amp; Operational Metacognition</option>'
        '<option value="systems">C99 / Rust Kernels &amp; Hardware</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-format">Format</label>'
        '<select id="pf-dossier-format" class="select-input">'
        '<option value="text">Plain-Text Brief</option>'
        '<option value="json">Structured JSON</option>'
        '</select></div>'
        '<div class="field-group">'
        '<label class="field-label" for="pf-dossier-org">Organization</label>'
        '<input id="pf-dossier-org" class="text-input" type="text" maxlength="90" placeholder="Team name">'
        '</div>'
        '<div class="cta-row">'
        '<button type="button" id="pf-dossier-copy" class="btn btn-primary">Copy Summary</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Hiring%20Inquiry%20-%20Nicholas%20Michael%20Kloster">Email</a>'
        '</div></div>'
        '<pre id="pf-dossier-out" class="eq-output" aria-live="polite">Generating summary...</pre>'
        '</div></div>'
    )

    inner_html = "\n".join([
        hero,
        band("AI Reliability & Conformal Routing", "", ai_research_section, "pf-ai-research"),
        band("Disclosures", "", cve_section, "pf-cves"),
        band("Service & Credentials", "", service_grid, "pf-service"),
        band("Certifications", "", master_certs_section, "pf-certs"),
        dm_drawer("Record & Accounts", record_grid, meta="", hid="pf-record"),
        band("SafeConvert", "", safeconvert_bench, "pf-safeconvert"),
        band("Summary", "", dossier_builder, "pf-dossier"),
    ])
    return _wrap_docs_shell(
        ctx,
        "portfolio",
        "Portfolio",
        [
            ("sec-pf-ai-research", "AI Research"),
            ("sec-pf-cves", "Disclosures"),
            ("sec-pf-service", "Service"),
            ("sec-pf-certs", "Certifications (210)"),
            ("sec-pf-record", "Record"),
            ("sec-pf-safeconvert", "SafeConvert"),
            ("sec-pf-dossier", "Summary"),
        ],
        inner_html,
    )


def body_projects(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Tools",
        "",
        "",
        '<a class="dm-pill-white" href="#sec-proj-repos">Explore</a>'
        f'<a class="dm-pill-ghost" href="{DRIVE_PUBLIC_FOLDER_URL}" target="_blank" rel="noopener noreferrer">Download</a>',
    )

    repos_explorer = (
        '<div id="master-repos-explorer">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="repos-search-input">Search tools</label>'
        '<input id="repos-search-input" class="text-input" type="search" placeholder="Search tools...">'
        '<label class="sr-only" for="repos-sort-select">Sort tools</label>'
        '<select id="repos-sort-select" class="select-input filter-select-sm">'
        '<option value="featured">Featured</option>'
        '<option value="downloadable">Downloads</option>'
        '<option value="alpha">Name</option>'
        '<option value="stack">Stack</option>'
        '</select>'
        '<button type="button" id="repos-reset-btn" class="btn-inline-sm">Reset</button>'
        '<span id="repos-count-label" class="filter-count" aria-live="polite">180 of 180 tools</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter tools by category">'
        '<button type="button" class="filter-pill is-active" data-repo-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-repo-filter="downloadable" aria-pressed="false">Downloads</button>'
        '<button type="button" class="filter-pill" data-repo-filter="ai-infra" aria-pressed="false">AI Security</button>'
        '<button type="button" class="filter-pill" data-repo-filter="visor" aria-pressed="false">Visor</button>'
        '<button type="button" class="filter-pill" data-repo-filter="security" aria-pressed="false">Security</button>'
        '<button type="button" class="filter-pill" data-repo-filter="ai" aria-pressed="false">Metacognition</button>'
        '<button type="button" class="filter-pill" data-repo-filter="gem" aria-pressed="false">Interface</button>'
        '<button type="button" class="filter-pill" data-repo-filter="hardware" aria-pressed="false">Hardware</button>'
        '<button type="button" class="filter-pill" data-repo-filter="flagship" aria-pressed="false">Flagship</button>'
        '<button type="button" class="filter-pill" data-repo-filter="drive-vault" aria-pressed="false">Archives</button>'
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
        '<thead><tr><th scope="col">Endpoint</th><th scope="col">Service</th><th scope="col">Role</th></tr></thead>'
        f'<tbody>{server_rows}</tbody></table></div>'
    )

    filter_bar = (
        '<div class="gallery-filter-bar" data-gallery-bar="interface-gallery-grid" role="group" aria-label="Filter interface views">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="workbench" aria-pressed="false">Workbench</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="cli" aria-pressed="false">CLI</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="ablation" aria-pressed="false">Ablation</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="zoe" aria-pressed="false">Zoe</button>'
        '</div>'
    )
    gallery_grid = '<div id="interface-gallery-grid" class="shot-gallery">' + "".join(
        shot_card(ctx, fn, w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in ALL_26_SHOTS
    ) + '</div>'

    inner_html = "\n".join([
        hero,
        band("Tools", "", repos_explorer, "proj-repos"),
        band("Security OS", "", render_security_os_simulator(), "proj-secos"),
        band("Interface", "", filter_bar + gallery_grid, "proj-gallery"),
        dm_drawer("Local Services", server_table, meta="", hid="proj-servers"),
    ])
    return _wrap_studio_shell(
        ctx,
        "projects",
        "Tools",
        [
            ("sec-proj-repos", "Tools"),
            ("sec-proj-secos", "Security OS"),
            ("sec-proj-gallery", "Interface"),
            ("sec-proj-servers", "Services"),
        ],
        [],
        inner_html,
    )


def body_ai_infra(ctx: Ctx) -> str:
    hero_caustic = _nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 640)
    hero = (
        '<section class="dm-ed-hero" aria-label="AI Security">'
        f'<div class="dm-ed-hero-caustic" aria-hidden="true">{hero_caustic}</div>'
        '<div class="dm-ed-hero-inner">'
        '<div class="dm-ed-hero-stage"><h1 class="dm-ed-title">AI Security</h1></div>'
        '<div class="dm-ed-jump-links">'
        '<a class="dm-pill-white" href="#sec-ai-tools">Tools</a>'
        '<a class="dm-pill-ghost" href="#sec-ai-wires">Briefings</a>'
        '</div>'
        '</div>'
        '</section>'
        '<div class="dm-sub-pills-wrap">'
        '<nav class="dm-sub-pills" aria-label="AI Security sections">'
        '<a class="dm-sub-pill is-active" href="#sec-ai-tools">Tools</a>'
        '<a class="dm-sub-pill" href="#sec-ai-wires">Briefings</a>'
        '<a class="dm-sub-pill" href="#sec-ai-posts">Reports</a>'
        '<a class="dm-sub-pill" href="#sec-ai-platforms">Platforms</a>'
        '<a class="dm-sub-pill" href="#sec-ai-categories">Domains</a>'
        '</nav>'
        '</div>'
    )

    tools_section = (
        '<section class="dm-band dm-ed-band dm-anchor-target" id="sec-ai-tools" aria-labelledby="ai-tools-h">'
        '<div class="dm-container">'
        '<div class="dm-pub-head">'
        '<h2 id="ai-tools-h" class="dm-sec-title">Tools</h2>'
        '<div class="dm-sec-actions">'
        f'<a class="dm-outline-pill" href="{ctx.page("projects")}">All tools &rsaquo;</a>'
        '</div>'
        '</div>'
        '<div class="dm-pill-strip" id="ai-tools-stages" role="group" aria-label="Filter AI security tools by stage">'
        '<button type="button" class="filter-pill is-active" data-tool-stage="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-tool-stage="discover" aria-pressed="false">Discover</button>'
        '<button type="button" class="filter-pill" data-tool-stage="fingerprint" aria-pressed="false">Fingerprint</button>'
        '<button type="button" class="filter-pill" data-tool-stage="enumerate" aria-pressed="false">Enumerate</button>'
        '<button type="button" class="filter-pill" data-tool-stage="attribute" aria-pressed="false">Attribute</button>'
        '<button type="button" class="filter-pill" data-tool-stage="defend" aria-pressed="false">Defend</button>'
        '<button type="button" class="filter-pill" data-tool-stage="score" aria-pressed="false">Monitor</button>'
        '</div>'
        '<div id="ai-tools-grid" class="ai-tools-grid"></div>'
        '</div>'
        '</section>'
    )

    wires_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule dm-anchor-target" id="sec-ai-wires" aria-labelledby="ai-wires-h">'
        '<div class="dm-container">'
        '<div class="dm-pub-head">'
        '<h2 id="ai-wires-h" class="dm-sec-title">Briefings</h2>'
        '</div>'
        '<div class="dm-inst-shell">'
        '<aside class="dm-inst-sidebar" aria-label="Briefings contents">'
        '<p class="dm-inst-toc-label">Briefings</p>'
        '<div id="ai-wires-tabs" class="dm-inst-toc-list" role="tablist" aria-label="Select briefing"></div>'
        '</aside>'
        '<div class="dm-inst-main">'
        '<div class="dm-mobile-toc-wrap">'
        '<button type="button" class="dm-mobile-toc-bar" id="ai-mobile-toc-trigger" aria-expanded="false" aria-controls="ai-mobile-toc-panel">'
        '<span class="dm-mobile-toc-kicker">Briefings</span>'
        '<span id="ai-mobile-toc-current" class="dm-mobile-toc-current">Briefings</span>'
        '<span class="dm-mobile-toc-chev" aria-hidden="true">&#8964;</span>'
        '</button>'
        '<div class="dm-mobile-toc-dropdown" id="ai-mobile-toc-panel" hidden>'
        '<div id="ai-mobile-toc-list" class="dm-mobile-toc-list"></div>'
        '</div>'
        '</div>'
        '<article id="ai-wire-reader" class="dm-essay-article" aria-live="polite">Loading briefings...</article>'
        '</div>'
        '</div>'
        '</div>'
        '</section>'
    )

    posts_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule dm-anchor-target" id="sec-ai-posts" aria-labelledby="ai-posts-h">'
        '<div class="dm-container">'
        '<div id="ai-posts-archive">'
        '<div class="dm-pub-head">'
        '<h2 id="ai-posts-h" class="dm-sec-title">Reports</h2>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="ai-posts-search">Search field reports</label>'
        '<input id="ai-posts-search" class="dm-clean-search" type="search" placeholder="Search reports...">'
        '<span id="ai-posts-count" class="dm-quiet-count" aria-live="polite">537 of 537 reports</span>'
        '</div>'
        '</div>'
        '<div id="ai-active-cat-banner" class="gem-cat-banner is-hidden" hidden>'
        '<span id="ai-active-cat-label">Filtered by domain</span>'
        '<button type="button" id="ai-clear-cat-btn" class="btn-inline-sm">Clear</button>'
        '</div>'
        '<div class="dm-pill-strip" role="group" aria-label="Filter reports by type">'
        '<button type="button" class="filter-pill is-active" data-post-kind="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-post-kind="case-study" aria-pressed="false">Case Studies</button>'
        '<button type="button" class="filter-pill" data-post-kind="survey" aria-pressed="false">Surveys</button>'
        '<button type="button" class="filter-pill" data-post-kind="insight" aria-pressed="false">Insights</button>'
        '<button type="button" class="filter-pill" data-post-kind="analysis" aria-pressed="false">Analyses</button>'
        '<button type="button" class="filter-pill" data-post-kind="article" aria-pressed="false">Articles</button>'
        '</div>'
        '<div id="ai-posts-grid" class="papers-grid"></div>'
        '<div class="pager-bar">'
        '<button type="button" id="ai-posts-prev" class="btn btn-secondary">&larr; Previous</button>'
        '<span id="ai-posts-page-info" class="filter-count">Page 1</span>'
        '<button type="button" id="ai-posts-next" class="btn btn-primary">Next &rarr;</button>'
        '</div>'
        '</div>'
        '</div>'
        '</section>'
    )

    platforms_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule dm-anchor-target" id="sec-ai-platforms" aria-labelledby="ai-plat-h">'
        '<div class="dm-container">'
        '<div class="dm-pub-head">'
        '<h2 id="ai-plat-h" class="dm-sec-title">Platforms</h2>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="ai-plat-search">Filter platforms</label>'
        '<input id="ai-plat-search" class="dm-clean-search" type="search" placeholder="Filter platforms...">'
        '<span id="ai-plat-count" class="dm-quiet-count" aria-live="polite">111 of 111 platforms</span>'
        '</div>'
        '</div>'
        '<div class="table-wrap dm-plat-table-wrap"><table class="cmp-table dm-plat-table">'
        '<thead><tr><th scope="col">Cat</th><th scope="col">Platform</th><th scope="col">Tier</th><th scope="col">Hosts</th><th scope="col">Unauth</th><th scope="col">Signal</th></tr></thead>'
        '<tbody id="ai-atlas-plat-body"></tbody></table></div>'
        '<div class="pager-bar dm-plat-pager">'
        '<button type="button" id="ai-plat-prev" class="btn btn-secondary">&larr; Previous</button>'
        '<span id="ai-plat-page-info" class="filter-count">Page 1</span>'
        '<button type="button" id="ai-plat-show-all" class="btn btn-quiet" aria-pressed="false">Show all</button>'
        '<button type="button" id="ai-plat-next" class="btn btn-primary">Next &rarr;</button>'
        '</div>'
        '</div>'
        '</section>'
    )

    cats_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule dm-anchor-target" id="sec-ai-categories" aria-labelledby="ai-cat-h">'
        '<div class="dm-container">'
        '<div class="dm-pub-head">'
        '<h2 id="ai-cat-h" class="dm-sec-title">Domains</h2>'
        '</div>'
        '<div id="ai-atlas-cat-grid" class="grid-3"></div>'
        '</div>'
        '</section>'
    )

    return "\n".join([
        hero,
        tools_section,
        wires_section,
        posts_section,
        platforms_section,
        cats_section,
    ])


def body_ablation(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "ABL\u2200TION",
        "",
        "",
        '<a class="dm-pill-white" href="https://github.com/Nicholas-Michael-Kloster/ablation/releases/tag/v3.12.0" target="_blank" rel="noopener noreferrer">Download v3.12.0</a>'
        '<a class="dm-pill-ghost" href="#sec-ablation-capabilities">Capabilities</a>'
        '<a class="dm-pill-ghost" href="#sec-ablation-compare">Compare</a>',
    )

    ab_repo = "https://github.com/Nicholas-Michael-Kloster/ablation/blob/main/"

    def _cap_row(title: str, doc_rel: str, desc: str) -> list[tuple[str, bool]]:
        return [(f'<a class="editorial-link" href="{ab_repo}{doc_rel}" target="_blank" rel="noopener noreferrer">{esc(title)}</a>', False), (esc(desc), False)]

    def _cap_table(headers: list[str], rows: list[list[tuple[str, bool]]]) -> str:
        th = "".join(f'<th scope="col">{esc(h)}</th>' for h in headers)
        tr_list: list[str] = []
        for row in rows:
            tds = "".join(
                f'<td class="mono-cell">{cell}</td>' if mono else f"<td>{cell}</td>"
                for cell, mono in row
            )
            tr_list.append(f"<tr>{tds}</tr>")
        return f'<div class="table-wrap"><table class="dm-bench-table"><thead><tr>{th}</tr></thead><tbody>{"".join(tr_list)}</tbody></table></div>'

    pillars = '<div class="grid-2">' + "".join([
        card(
            "Opens and disassembles almost any compiled target safely",
            "Unpacks executables, mobile apps, disk images, router, IoT, and automotive firmware, FPGA and industrial controller bundles, and legacy enterprise formats (x86, ARM, MIPS, PowerPC, RISC-V, AIX, z/OS, HP-UX, Alpha, VAX, OS/2, Android, Java, Go, Python, and 39+ architectures total) without mounting disk images or running untrusted code.",
            f'<a class="editorial-link" href="#sec-ablation-capabilities">All 39+ architectures {ARROW}</a>',
            featured=True,
            code="01 · Unpack & Disassemble",
        ),
        card(
            "Finds real vulnerabilities automatically",
            "Builds control-flow graphs and readable pseudocode, traces untrusted inputs toward dangerous calls (taint tracking), uses Z3 symbolic solving to test if a bug path is actually reachable, checks encryption and login protocols for flaws, and exports findings to JSON, YARA, or SARIF. Used on production firmware from Cisco, Fortinet, IBM, and Juniper, producing 6 disclosed CVEs and adoption by Cisco PSIRT for triage.",
            f'<a class="editorial-link" href="#sec-ablation-results">Real-world CVEs {ARROW}</a>',
            featured=True,
            code="02 · Vulnerability Discovery",
        ),
        card(
            "Runs your AI agent inside a native workbench (GEM)",
            "Ships with GEM, a cross-platform desktop app that gives you an interactive visual map of the binary next to an embedded terminal running your AI agent (Claude, Codex, Kimi, or local models) with shared session tracking and audit logs.",
            f'<a class="editorial-link" href="#sec-ablation-capabilities">GEM capabilities {ARROW}</a>',
            featured=True,
            code="03 · GEM Workbench",
        ),
        card(
            "Cuts AI cost and stops models from guessing",
            "Instead of pasting huge raw disassembly dumps into a cloud LLM, ablation zoe-re trims out boilerplate, slices each function down to the critical lines, and uses Zoe's built-in confidence check so a free local model handles routine functions and only genuinely ambiguous slices get sent to a bigger model, keeping private binaries on your machine.",
            f'<a class="editorial-link" href="#sec-ablation-bench">91.26% token benchmark {ARROW}</a>',
            featured=True,
            code="04 · Local AI Gating",
        ),
    ]) + "</div>"

    overview_card = (
        '<div class="dm-zoe-prose">'
        '<p><strong>ABL\u2200TION is an AI-assisted reverse engineering (AIARE) framework</strong> for taking apart compiled software, firmware, and legacy system packages without source code, finding security bugs, and working alongside an AI agent on your own computer.</p>'
        '<p><strong>Standalone or with Zoe:</strong> You do not need to install <a href="'
        + ctx.page("zoe")
        + '">Zoe</a> separately. ABL\u2200TION installs and runs standalone on Linux, macOS, and Windows with Zoe\'s confidence check already built into <code>ablation zoe-re</code>. If both are installed on the same machine, they connect automatically.</p>'
        "</div>"
        + pillars
        + '<div class="code-box mt-14"><pre><code>'
        "ablation zoe-re /path/to/program    # Disassemble, trim boilerplate, and explain functions locally\n"
        "ablation taint /path/to/program     # Trace untrusted input to find security bugs\n"
        "ablation verify-protocol --demo     # Check login and encryption handshakes for flaws\n"
        "ablation app                        # Launch the GEM native desktop workbench"
        "</code></pre></div>"
    )

    compare_table = _zoe_table(
        ["Capability", "ABL\u2200TION + GEM", "IDA Pro (Hex-Rays)", "Ghidra (NSA)", "Binary Ninja (Vector 35)", "Radare2 / Rizin"],
        [
            [
                ("License & Cost", True),
                ("Free, GPL-3.0-or-later ($0, zero per-architecture fees or add-on paywalls)", True),
                ("Paid annual commercial subscriptions; decompilers and add-ons sold by tier", False),
                ("Free, Apache 2.0", False),
                ("Paid commercial licenses (personal and enterprise tiers)", False),
                ("Free, LGPL", False),
            ],
            [
                ("Offline Local Operation", True),
                ("100% local on Linux, macOS, and Windows with zero cloud dependency", True),
                ("Entry commercial tier uses cloud decompilers; local decompilers require upper tiers", False),
                ("Local Java/Swing desktop", False),
                ("Local Qt desktop", False),
                ("Local CLI (optional Cutter GUI)", False),
            ],
            [
                ("Architectures, Firmware & Legacy Containers", True),
                ("39+ CPU, ECU, and VM architectures plus built-in zero-mount unpackers (WIC/ext4, AIX BFF/XCOFF, z/OS AMATERSE/SMP-E, HP-UX SOM, Alpha/VAX, OS/2 LX, Vivado XSA/LTX/PDI, LabVIEW, Siemens STEP 7, CERN ROOT/DAQ)", True),
                ("70+ disassembler families; local decompilers licensed per architecture family; vendor container unpacking requires external scripts", False),
                ("Broad SLEIGH processor library; firmware and legacy OS unpacking require external tools or scripts", False),
                ("Core architectures on MLIL/HLIL; legacy containers and niche targets require custom plugins", False),
                ("Broad ESIL coverage; complex vendor containers require external unpackers", False),
            ],
            [
                ("Native AI Agent Workbench & Confidence Gate", True),
                ("Built-in GEM workbench embedding Claude, Codex, Kimi, or local models + Zoe pre-reply probability gate, min-cut code slicing (91.26% to 96.28% fewer cloud tokens), and cross-family consensus", True),
                ("IDA MCP and Assist panel or third-party plugins; no built-in pre-reply probability gate or min-cut token compression", False),
                ("Community MCP and PyGhidra bridges; no native embedded AI terminal or probability gate", False),
                ("Commercial Sidekick AI add-on plus MCP plugins; no local pre-reply probability gate or min-cut slicing", False),
                ("External r2pipe scripts to LLM APIs; no native embedded agent workbench", False),
            ],
            [
                ("Built-In Taint, Z3 Solving & Protocol Auditing", True),
                ("Built-in per-ISA taint trackers (>= 85% coverage gate across 6 labeled engines), Z3 path reachability solver, cryptographic & SPDL protocol verification, sweeps, and YARA/SARIF/SBOM export", True),
                ("Requires third-party plugins or paid malware-analysis add-ons for automated taint, symbolic solving, and protocol checks", False),
                ("Requires custom P-Code scripts or third-party extensions", False),
                ("Clean MLIL/SSA API for writing custom taint scripts; protocol verification and sweeps require external tooling", False),
                ("ESIL scripting base; full taint, Z3, and SARIF pipelines require external tooling", False),
            ],
            [
                ("Security Standards & Verification", True),
                ("Mandatory 10-section pre-commit audit (FORGE), documented known-anomaly files per taint tracker, 3,532 collected tests, SHA-384 receipts, and 29/29 NIST SP 800-218, CISA Secure by Design, and MIL-HDBK-115C requirements met", True),
                ("Closed-source commercial binary", False),
                ("Open-source NSA and community maintenance", False),
                ("Closed-source core with open Python/C++/Rust APIs", False),
                ("Open-source community maintenance", False),
            ],
        ],
    )

    compare_block = (
        '<div class="dm-zoe-prose">'
        "<p>Traditional disassemblers focus on single-file interactive disassembly and expect analysts to pay per architecture, stitch together external unpackers, and paste raw functions into cloud AI chat windows. <strong>ABL\u2200TION + GEM</strong> combines multi-architecture disassembly, zero-mount container and firmware unpacking, automated taint and symbolic path verification, protocol auditing, and a confidence-gated native AI workbench in one GPL-3.0 package.</p>"
        "</div>"
        + compare_table
    )

    cap_gem = _cap_table(
        ["Capability", "What It Does"],
        [
            _cap_row("a11y Optimization", "gem-lab/README.md", "Auto-detects OS accessibility preferences and persists WCAG AA/AAA palettes, text scaling, line spacing, focus ring, and reduced motion."),
            _cap_row("Operational Metacognition", "docs/reference-modules/accessible-volume.md", "Measures and records next-token forecast breadth with a local model before committing answers."),
            _cap_row("Agent Bridge", "gem-lab/README.md", "Embeds your AI agent (Claude, Codex, Kimi, or local models) directly inside the GEM desktop terminal with shared session state."),
            _cap_row("Debug Diagnostics", "gem-lab/README.md", "Shows dependency and terminal diagnostics before requesting troubleshooting permission."),
            _cap_row("Evidence Integrity", "gem-lab/README.md", "Tracks reviews and validates evidence targets with append-only session logs."),
            _cap_row("GEM Verification", "gem-lab/GEM.md", "Verifies and replays spatial investigation diagrams, VDI metafiles, and SHA-256 run digests."),
            _cap_row("Lab Navigation", "gem-lab/README.md", "Searches and visualizes discoveries using interactive trees, treemaps, and radial charts while restoring sessions."),
            _cap_row("OS Optimization", "gem-lab/README.md", "Recognizes Linux, Windows, or macOS and adapts GEM natively to that desktop environment."),
            _cap_row("OS Support", "gem-lab/README.md", "Supports Linux, Windows, and macOS with adaptive layout and SHA-256 verified forall.py installation."),
        ],
    )

    cap_isas = (
        '<h3 class="dm-zoe-h3">Native CPUs (16 Families)</h3>'
        + _cap_table(
            ["Architecture", "Supported Variants & Formats"],
            [
                _cap_row("AMD AMDGPU (HSACO)", "docs/reference-modules/session123-tool-gap-closures.md", "EM_AMDGPU=224 ELF64 GPU code objects (gfx600 to gfx1201 incl. gfx90a), MessagePack metadata, kernel descriptors."),
                _cap_row("Alpha AXP", "docs/reference-modules/taint-tracker-alpha.md", "Alpha 21064/21164/21264, Tru64/OSF1 ECOFF (.got/.lita GP tables), Windows NT Alpha PE32, OpenVMS EIHD, ELF."),
                _cap_row("ARC", "docs/reference-modules/binary-lifter.md", "ARC EM and ARC HS decoding, lifting, and labeled taint tracking."),
                _cap_row("ARM", "docs/reference-modules/binary-lifter.md", "ARM-32 (OABI/EABI PLT stubs, Thumb-2, AAPCS profiling), ARM-64 (GOT/VLA/stack taint, raw boot blobs), Thumb."),
                _cap_row("DEC VAX", "docs/reference-modules/openvms.md", "VAX CISC, OpenVMS VAX IHD shareable images, VAX CFG mnemonics, VMS BACKUP, and PCSI packages."),
                _cap_row("Intel Itanium (IA-64)", "docs/reference-modules/session121-tool-gap-closures.md", "HP-UX 11i ELF32/64-BE and Linux ELF64, 128-bit bundle decoder, unwind tables, import veneers, br.call CFG."),
                _cap_row("Intel MCS", "docs/reference-modules/isa-8051.md", "8051 / MCS-51 and CC254x microcontroller analysis."),
                _cap_row("LoongArch", "docs/reference-modules/loongarch.md", "LoongArch64 decoding, KASAN/KCOV validation, heap and taint analysis."),
                _cap_row("MIPS", "docs/reference-modules/mips.md", "MIPS-32 (ELF, WinCE PE, Tandem NonStop Code 700 SRL), SGI IRIX MIPS-IV N32, nanoMIPS, MIPS-64."),
                _cap_row("PowerPC", "docs/reference-modules/ppc32-taint-tracker.md", "PPC-32 (Secure-PLT, BSS-PLT, VxWorks -mlongcall), PPC-64 (ELFv2 POWER10 -mpcrel, ELFv1 BE), VLE, PPC476 Book E, AIX XCOFF32/64."),
                _cap_row("PA-RISC", "docs/reference-modules/hpux-som.md", "PA-RISC 1.0/1.1/2.0, HP-UX SOM dynamic and static executables, STUB/MILLICODE PLTs, $DEBUG$ tables, CFG traversal."),
                _cap_row("RISC-V", "docs/reference-modules/risc-v.md", "RV32, RV64, and HiSilicon RV32 extensions with labeled taint tracking."),
                _cap_row("S/390 & IBM z", "docs/reference-modules/s390.md", "31-bit S/390 and 64-bit s390x, z/Arch subset, Compiled REXX 4.0, AMATERSE .TRS, SMP/E GIMDTS, Pseudo-C decompiler."),
                _cap_row("SPARC", "docs/reference-modules/session102-zoe-re-sunos4-wince-storage-prc-rexx.md", "SPARC v7/v8/v9 ELF (ET_REL and DT_TEXTREL call graphs) and SunOS 4 static/dynamic ZMAGIC a.out."),
                _cap_row("x86 (16 / 32 / 64-bit)", "docs/reference-modules/x86.md", "x86-16 (FlexOS .286, Win16/OS/2 NE, DOS MZ/.SYS), x86-32 (ELF, PE32 FPO/IAT, OS/2 LX EXEPACK2, QNX4, SVR3 COFF), x86-64."),
                _cap_row("Xilinx", "docs/reference-modules/session128-cern-wave1-upgrades.md", "MicroBlaze ELF and raw boot blobs, Versal PDI/CDO, ZynqMP BOOT.BIN (PMUFW + FSBL split), FPGA bitstreams, AXI/DTBO UIO."),
            ],
        )
        + '<h3 class="dm-zoe-h3">Automotive ECUs (6 Families)</h3>'
        + _cap_table(
            ["ECU Architecture", "Supported Variants"],
            [
                _cap_row("Infineon TriCore", "docs/reference-modules/tricore-taint-tracker.md", "TriCore TC1.6x disassembly, shared-epilogue detection, and diagnostic taint tracking."),
                _cap_row("Infineon C166", "docs/reference-modules/c166-c167-decoding.md", "C166 and C167 instruction decoding, CFG construction, and CAN update analysis."),
                _cap_row("Motorola 68k / 88k", "docs/reference-modules/ecu-m68k-decoder.md", "M68K / CPU32 ECUs, PalmOS .prc, VxWorks/BSD 68040 a.out, and Motorola MC88100 ELF/COFF."),
                _cap_row("Renesas SH", "docs/reference-modules/binary-lifter-sh2a.md", "SH-2A lifting, WinCE SH3/SH4 PE IAT aliasing, and COFF relocation call graphs."),
                _cap_row("TI DSP", "docs/reference-modules/ecu-c28x-decoder.md", "TMS320C28x decoder and Texas Instruments COFF2 firmware analysis."),
                _cap_row("Renesas V850 / RH850", "docs/reference-modules/v850-rh850.md", "V850-32 and RH850 decoders and taint trackers."),
            ],
        )
        + '<h3 class="dm-zoe-h3">VMs & Runtimes (6 Families)</h3>'
        + _cap_table(
            ["Runtime", "Supported Formats"],
            [
                _cap_row("ARK", "docs/reference-modules/harmonyos.md", "HarmonyOS ArkTS bytecode parsing, disassembly, and pseudocode reconstruction."),
                _cap_row("BEAM", "docs/reference-modules/beam.md", "Erlang BEAM bytecode lifting and dynamic operation scanning."),
                _cap_row("DEX (Android)", "docs/reference-modules/android-cross-layer.md", "Dalvik and ART bytecode decompilation, Java-like pseudocode, and cross-layer JNI taint."),
                _cap_row("Java", "docs/reference-modules/java-class-jar-parsing.md", ".class and JAR parsing, decompilation, and Spring deserialization gadget detection."),
                _cap_row("MicroPython", "docs/reference-modules/micropython.md", "MicroPython .mpy v6 bytecode lifting."),
                _cap_row("Python", "docs/reference-modules/python-pyc-scanning.md", "Python .pyc (3.8 to 3.12) bytecode security scanning."),
            ],
        )
    )

    cap_core = _cap_table(
        ["Core Engine Capability", "What It Does"],
        [
            _cap_row("ABI Models", "docs/reference-modules/isa-models.md", "Normalizes CPU instructions and models register aliases and calling conventions."),
            _cap_row("Analysis Caching", "docs/reference-modules/on-demand-analysis.md", "Reuses cached binary maps, cross-references, and session state across runs."),
            _cap_row("Architecture DSL", "docs/reference-modules/encoding-dag.md", "Describes instruction encodings and semantics as reusable DAG graphs."),
            _cap_row("Argument Tracking", "docs/reference-modules/call-argument-annotation.md", "Tracks registers and dangerous sink arguments across function calls."),
            _cap_row("Targeted Disassembly", "docs/reference-modules/streaming-and-windowed-disassembly.md", "Provides fast windowed disassembly and dataflow analysis around target addresses."),
            _cap_row("ARM64 Slicing", "docs/reference-modules/arm64-symbolic-slicing.md", "Traces ARM64 memory store addresses backward symbolically."),
            _cap_row("Binary Parsing", "docs/reference-modules/binary-format-and-platform-identification.md", "Parses ELF, PE, and Mach-O metadata and inspects hardening flags (NX, RELRO, canary, PIE)."),
            _cap_row("Cryptographic Analysis", "docs/reference-modules/cryptographic-analysis.md", "Detects cipher implementations, recovers XOR and affine keys, and audits protocols."),
            _cap_row("Data-Flow Analysis", "docs/reference-modules/control-flow-graph-construction.md", "Builds control-flow graphs, dominator trees, and propagates dataflow facts."),
            _cap_row("Entropy Mapping", "docs/reference-modules/entropy-mapper.md", "Locates compressed, packed, and encrypted regions using non-overlapping entropy scans."),
            _cap_row("Expression Analysis", "docs/reference-modules/expr-lifter.md", "Converts raw instructions into typed expressions and simplifies computations."),
            _cap_row("Function Discovery", "docs/reference-modules/stripped-function-discovery.md", "Recovers function entry points from stripped binaries and raw ROM images."),
            _cap_row("Function Emulation", "docs/reference-modules/dynamic-sandbox.md", "Safely emulates ARM64 and x86-64 leaf functions via Unicorn when enabled."),
            _cap_row("Function Prioritization", "docs/reference-modules/single-function-profiling.md", "Profiles call graphs and ranks high-value functions for analyst review."),
            _cap_row("Intermediate Representation", "docs/reference-modules/binary-lifting.md", "Lifts machine code across 18+ ISA variants into a shared intermediate representation."),
            _cap_row("Knowledge Graph", "docs/reference-modules/knowledge-graph.md", "Combines SQLite knowledge graphs with agent-driven retrieval."),
            _cap_row("SSA Modeling", "docs/reference-modules/ssa.md", "Models register definitions using Static Single Assignment (SSA) form."),
            _cap_row("Symbol Recovery", "docs/reference-modules/debug-metadata-recovery.md", "Recovers ELF function addresses and names from unwind metadata, PDB, and DWARF."),
        ],
    )

    cap_react = _cap_table(
        ["AI & ReAct Capability", "What It Does"],
        [
            _cap_row("AI-Guided Analysis", "docs/reference-modules/llm-analyst-loop.md", "Pre-fetches function context, cross-references, and strings for single-shot LLM analysis."),
            _cap_row("Approximate Matching", "docs/reference-modules/sax-approximate-indexing.md", "Indexes opcode sequences for fast fuzzy matching across binaries."),
            _cap_row("Cross-Target Learning", "docs/reference-modules/flywheel.md", "Reuses confirmed findings and vendor sink patterns across investigations."),
            _cap_row("Evidence Validation", "docs/reference-modules/evidence-scoring-and-probe-ranking.md", "Ranks verification probes by expected information gain and runs approved adapters."),
            _cap_row("Function Identification", "docs/reference-modules/function-identity-database.md", "Names known library functions and preserves analyst renames across versions."),
            _cap_row("Hypothesis Tracking", "docs/reference-modules/hypothesis-engine-2.md", "Tracks, scores, and updates vulnerability hypotheses as evidence arrives."),
            _cap_row("Pattern Mining", "docs/reference-modules/corpus-mining-cve-patterns.md", "Mines recurring CWE byte and structure patterns and scans new binaries."),
            _cap_row("Semantic Search", "docs/reference-modules/semantic-code-search.md", "Ranks functions by natural-language meaning using local embeddings (ablation sweep)."),
            _cap_row("Zoe + Ablation RE Pipeline", "docs/reference-modules/session125-tool-gap-closures.md", "Combines boilerplate stripping, static CFG slicing, Edmonds-Karp min-cut compression, local Qwen4/Gemma-4 confidence gating, and SHA-384 Merkle receipts (ablation zoe-re)."),
        ],
    )

    cap_security = _cap_table(
        ["Security Research Capability", "What It Does"],
        [
            _cap_row("Attack-Surface Detection", "docs/reference-modules/network-sink-finder.md", "Prioritizes network-reachable sinks that receive propagated external arguments."),
            _cap_row("Bounds Checking", "docs/reference-modules/length-underflow.md", "Detects integer length underflows and validates buffer chunk bounds."),
            _cap_row("Call Classification", "docs/reference-modules/sink-arg-classifier.md", "Classifies sink arguments across ISAs and filters safe constant-format calls."),
            _cap_row("Call Wrappers", "docs/reference-modules/transitive-sink-wrapper-discovery.md", "Discovers custom wrapper functions around dangerous APIs and maps sanitization coverage."),
            _cap_row("Compiler Hardening", "docs/reference-modules/compiler-defects.md", "Detects miscompilations and inconsistent binary security flags."),
            _cap_row("Driver Vulnerabilities", "docs/reference-modules/kernel-drivers.md", "Scores Windows BYOVD kernel driver primitives and flags unsafe IOCTL handlers."),
            _cap_row("Engine Analysis", "docs/reference-modules/engine-pattern-library.md", "Identifies embedded game engines and remote code execution surfaces."),
            _cap_row("Exploit Scoring", "docs/reference-modules/shellcode-templates.md", "Inspects ROP gadgets, cyclic offsets, stack canaries, and NX protections."),
            _cap_row("Extension Security", "docs/reference-modules/browser-extension-auditing.md", "Detects insecure externally connectable browser extensions."),
            _cap_row("Format-String Vulnerabilities", "docs/reference-modules/format-string-scanner.md", "Finds non-constant format-string arguments with provenance tracking."),
            _cap_row("Fortinet Surfaces", "docs/reference-modules/apache-module-analysis.md", "Reconstructs Apache handlers and Fortinet command execution sinks."),
            _cap_row("Function Checks", "docs/reference-modules/scanf-family-overflow-candidates.md", "Flags unsafe scanf-family overflows and deprecated C functions."),
            _cap_row("Heap Vulnerabilities", "docs/reference-modules/heap-vulnerability-scanner.md", "Detects heap allocation overflows, use-after-free, and double-free patterns."),
            _cap_row("Injection Analysis", "docs/reference-modules/sql-injection-scanner.md", "Classifies SQL and Lua injection provenance across compiled code."),
            _cap_row("KASAN Validation", "docs/workflows/kasan-oracle.md", "Verifies kernel address sanitizer candidates in stripped binaries."),
            _cap_row("Path Validation", "docs/reference-modules/finding-validation.md", "Uses Z3 symbolic path solving to verify reachability and store reviewed findings."),
            _cap_row("Source Analysis", "docs/reference-modules/source-code-auditing.md", "Profiles source code and traces untrusted data to dangerous sinks."),
            _cap_row("Taint Analysis", "docs/reference-modules/taint-analysis.md", "Traces attacker-controlled data across CPU architectures (6 labeled engines gated at >= 85% coverage)."),
            _cap_row("Unauthenticated Exposure", "docs/reference-modules/preauth-exposure.md", "Maps unauthenticated network routes and reachable execution sinks."),
            _cap_row("Vulnerability Sweeps", "docs/reference-modules/multi-phase-vulnerability-sweeps.md", "Runs resumable multi-phase pre-filtering, sink classification, and taint sweeps."),
        ],
    )

    cap_firmware = _cap_table(
        ["Firmware & Cyber-Physical Capability", "What It Does"],
        [
            _cap_row("Architecture Detection", "docs/reference-modules/ecu-architecture-detector.md", "Identifies raw ROM architectures and classifies code, table, and calibration regions."),
            _cap_row("bFLT Loader", "docs/reference-modules/bflt.md", "Loads uClinux bFLT binaries and resolves ARM32 relocations."),
            _cap_row("C166 Toolkit", "docs/reference-modules/c166-cfg.md", "Analyzes Infineon C166 control flow and automotive CAN firmware updates."),
            _cap_row("CAEN Containers", "docs/reference-modules/caen-ascii-hex.md", "Decodes CAEN instrumentation firmware and verifies additive checksums."),
            _cap_row("Cyber-Physical Mini-Lab", "examples/cyber-physical-mini-lab/README.md", "Generates clean-room PLC, LabVIEW, Vivado LTX, ZynqMP, HSIO PCAP, and Versal XSA targets and verifies all 6 layers in under one second."),
            _cap_row("ECU Calibration", "docs/reference-modules/calibration-parsers.md", "Parses automotive ECU XDF and A2L calibration and scaling metadata."),
            _cap_row("ECU Security", "docs/reference-modules/ecu-security-access-scanner.md", "Detects predictable diagnostic security-access seeds and traces memory writes."),
            _cap_row("Embedded Decoding", "docs/reference-modules/c166-c167-decoding.md", "Decodes Infineon C166/C167 and TI TMS320C28x embedded instructions."),
            _cap_row("Embedded Rootfs", "docs/reference-modules/embedded-rootfs-scanner.md", "Streams directory, WIC, tar, and CPIO rootfs images with security audits and ELF/FPGA listings (ablation rootfs)."),
            _cap_row("Firmware Steganography", "docs/reference-modules/proto-fsm.md", "Extracts hidden cryptographic material from firmware images."),
            _cap_row("Firmware Triage", "docs/reference-modules/firmware-signature-and-secret-triage.md", "Scans firmware headers, verifies JFFS2 layouts, and extracts vendor partitions."),
            _cap_row("Fortinet Firmware", "docs/reference-modules/firmware-extraction.md", "Recovers FortiOS keys and unpacks encrypted firmware containers."),
            _cap_row("Hardware Bus Mapper", "docs/reference-modules/hw-bus-mapper.md", "Recovers /dev/i2c, spidev, uio, /dev/mem, ioctl, and mmap hardware ranges (ablation hwmap)."),
            _cap_row("HSIO & Wupper DAQ", "docs/reference-modules/hsio-wupper-daq.md", "Dissects CERN HSIO 0x8765 Ethernet PCAP captures and audits FELIX/Wupper PCIe DMA drivers (ablation daq)."),
            _cap_row("HP-UX SOM", "docs/reference-modules/hpux-som.md", "Recovers SOM dynamic linkage, unwind ranges, and PA-RISC call graphs."),
            _cap_row("JFFS2 Recovery", "docs/reference-modules/jffs2.md", "Reconstructs little-endian JFFS2 flash filesystems with node-header and CRC validation."),
            _cap_row("Juniper Junos", "docs/reference-modules/junos.md", "Verifies Junos packages, diffs MIPS functions, and tracks IPC message provenance."),
            _cap_row("Legacy Formats", "docs/reference-modules/m88k-decoder.md", "Parses Motorola M88K COFF, DG/UX ELF, and Tandem Guardian PAK archives."),
            _cap_row("NI LabVIEW", "docs/reference-modules/labview-vi.md", "Parses LabVIEW RSRC .vi/.ctl/.llb heaps, PE LVAR executables, and RFC 1006 frames (ablation labview)."),
            _cap_row("Siemens STEP 7", "docs/reference-modules/siemens-step7.md", "Parses SIMATIC STEP 7 dBase projects, S7-300 MC7 bytecode call/IO graphs, and NetPro TSAPs (ablation step7)."),
            _cap_row("Texas Instruments", "docs/reference-modules/texas-instruments-firmware.md", "Parses TI COFF2 symbols and embedded neural network containers."),
            _cap_row("IBM i TIMI Saves", "docs/reference-modules/ibm-timi.md", "Verifies IBM i QSYS SAVF records, extracts objects, and decodes OPM/TIMI programs."),
            _cap_row("U-Boot FIT / DTBO", "docs/reference-modules/uboot-fit.md", "Verifies U-Boot uImage/boot.scr CRC32, FIT hashes/signatures, and DTBO overlays (ablation fit)."),
            _cap_row("Xilinx WDB Reader", "docs/reference-modules/xilinx-wdb.md", "Streams Vivado waveform database events with bounded memory."),
            _cap_row("Xilinx AXI / UIO", "docs/reference-modules/xilinx-axi-bd.md", "Correlates Vivado AXI maps, VHDL/Verilog register banks, DTBO UIO overlays, and ELF consumers (ablation aximap)."),
            _cap_row("Xilinx Bitfile", "docs/reference-modules/xilinx-bitfile.md", "Parses .bit and raw Bootgen bitstreams, ZynqMP IDCODEs, and payload diffs."),
            _cap_row("Xilinx LTX / CDC", "docs/reference-modules/xilinx-ltx.md", "Parses Vivado .ltx and ChipScope .cdc debug probes, NoC apertures, and VIO nets (ablation ltx)."),
            _cap_row("Xilinx XSA / PLM", "docs/reference-modules/xilinx-xsa.md", "Audits Xilinx .xsa handoffs, MicroBlaze PLM/PSM firmware CFGs, 4-SLR Versal PDIs, and PetaLinux configs (ablation xsa)."),
        ],
    )

    cap_platforms = _cap_table(
        ["Platform & Runtime Capability", "What It Does"],
        [
            _cap_row("Android Cross-Layer", "docs/reference-modules/android-cross-layer.md", "Analyzes Android APKs, DEX bytecode, JNI bindings, and native C/C++ sinks together."),
            _cap_row("C++ Virtual Calls", "docs/reference-modules/cpp-vtable-reconstructor.md", "Reconstructs C++ class hierarchies and resolves virtual table dispatch graphs."),
            _cap_row("Erlang & MicroPython", "docs/reference-modules/beam.md", "Lifts BEAM and MicroPython bytecode and flags dynamic execution sinks."),
            _cap_row("Go Binaries", "docs/workflows/go-binaries.md", "Recovers Go function names from pclntab, HTTP handlers, and garbled packages."),
            _cap_row("HarmonyOS Apps", "docs/reference-modules/harmonyos.md", "Reconstructs ArkTS pseudocode and embedded service endpoints."),
            _cap_row("IBM 4690 / FlexOS", "docs/reference-modules/ibm-4690-flexos.md", "Parses FlexOS .286/.SRL binaries, .DAT containers, PE32 modules, and non-mounting ISO listings (ablation flexos)."),
            _cap_row("IBM AIX", "docs/reference-modules/tandem-rom-aix-xar-linker.md", "Parses AIX BFF Huffman archives, bigaf/aiaff libraries, and XCOFF32/64 binaries (ablation aix)."),
            _cap_row("IBM POWER & Storage Firmware", "docs/reference-modules/power-firmware-secex.md", "Parses POWER UI3/LID/STB containers, RS/6000 microcode, IBM tape/storage firmware, and IBM Z IBMSecEx headers."),
            _cap_row("IBM z/OS & Linux on z", "docs/reference-modules/ibm-zos.md", "Decodes z/OS load modules, AMATERSE .TRS archives, SMP/E GIMDTS decks, DB2 DBRMs, Compiled REXX 4.0, and s390x ELF64."),
            _cap_row("ROMs, DOS .SYS, macOS XAR/Mach-O & MSI", "docs/reference-modules/session110-paloalto-macho-msi-arm32-xar-cpp.md", "Parses PCI/PnP Option ROMs, DOS MZ/.SYS drivers, macOS XAR/BOM/pbzx and Universal Mach-O, Windows MSI OLE2, and Tandem NonStop."),
            _cap_row("Packages, Legacy Archives & PalmOS", "docs/reference-modules/session123-tool-gap-closures.md", "Pure-stdlib RPM (streaming Zstd), ROCm KPAK, DEB, SVR4, PKZIP Shrink/Implode, CAB, LHA, OMF, PalmOS .prc, and zero-mount WIC/ext4."),
            _cap_row("Java & Spring", "docs/reference-modules/java-class-jar-parsing.md", "Parses Java class/JAR files, decompiles methods, and detects deserialization gadgets."),
            _cap_row("LoongArch & nanoMIPS", "docs/reference-modules/loongarch64-2.md", "Decodes LoongArch64 and nanoMIPS instructions and classifies dangerous call arguments."),
            _cap_row("PowerPC Indirect Calls", "docs/reference-modules/ppc32-got2-resolver.md", "Resolves PowerPC GOT2 indirect calls, PLT trampolines, and VMX code density."),
            _cap_row("Runtime Security", "docs/reference-modules/python-pyc-scanning.md", "Audits Python bytecode, Perl scripts, and Electron desktop apps."),
            _cap_row("Sequent DYNIX/ptx", "docs/reference-modules/dynix-ptx.md", "Decodes Unix .Z LZW streams, CPIO archives, and SVR3 i386 COFF binaries (ablation dynix)."),
            _cap_row("VPI Bridge", "docs/reference-modules/mixed-hdl-vpi-bridge.md", "Links VHDL and Verilog hardware simulation interfaces."),
            _cap_row("Windows Binaries", "docs/reference-modules/windows-pe.md", "Detects Control Flow Guard bypasses, SEH chains, COM hijacks, ETW providers, and RPC servers."),
        ],
    )

    cap_protocols = _cap_table(
        ["Protocol & Live Ecosystem Capability", "What It Does"],
        [
            _cap_row("Agent Security", "docs/reference-modules/inference-endpoint-enumeration.md", "Audits AI inference endpoints, MCP tool taint paths, and trust boundaries."),
            _cap_row("API Security", "docs/reference-modules/unknown-http-api-mapping.md", "Discovers undocumented HTTP APIs and tests transport weaknesses."),
            _cap_row("CAN Bus Decoding", "docs/reference-modules/calibration-parsers.md", "Maps automotive CAN frames using DBC metadata."),
            _cap_row("Nginx Security", "docs/reference-modules/nginx-fingerprinting-and-exposure.md", "Fingerprints Nginx deployments and audits exposed endpoints."),
            _cap_row("SPECS Verifier", "docs/reference-modules/specs-protocol.md", "Verifies all 256 SPECS hardware serial read counts."),
            _cap_row("Protocol State Machines", "docs/reference-modules/proto-fsm.md", "Reconstructs ARM64 binary protocol state machines and audits SPDL encryption handshakes (ablation verify-protocol)."),
            _cap_row("TLS Analysis", "docs/reference-modules/tls-certificate-and-protocol-probing.md", "Audits TLS certificates, cipher suites, and downgrade paths."),
            _cap_row("Cisco Assessment", "docs/reference-modules/ios-ios-xe-appliance-enumeration.md", "Audits Cisco IOS, IOS-XE, and NX-OS configurations and trust paths."),
            _cap_row("Industrial Protocols", "docs/reference-modules/local-network-inventory.md", "Inspects industrial network traffic, credentials, and lateral movement surfaces."),
            _cap_row("Kubernetes Security", "docs/reference-modules/docker-inventory-and-posture.md", "Assesses Docker and Kubernetes container privileges and RBAC posture."),
            _cap_row("Malware Forensics", "docs/reference-modules/windows-artifact-discovery.md", "Collects forensic evidence and recovers binaries from physical memory dumps."),
            _cap_row("Privilege Assessment", "docs/reference-modules/host-platform-inventory.md", "Maps host configurations and privilege-escalation misconfigurations."),
            _cap_row("VoIP Security", "docs/reference-modules/sip-service-and-extension-discovery.md", "Enumerates SIP VoIP services and configuration weaknesses."),
        ],
    )

    cap_docin = (
        _cap_table(
            ["DocIN & Governance Capability", "What It Does"],
            [
                _cap_row("Finding Export", "docs/reference-modules/yara-json-sarif-export.md", "Exports verified findings directly as YARA rules, JSON, and OASIS SARIF 2.1.0."),
                _cap_row("FORGE Gate", "docs/reference-modules/forge.md", "Enforces a mandatory 10-section security audit gate on every module before commit."),
                _cap_row("Patch Tracking", "docs/workflows/cross-version.md", "Matches functions across binary versions and highlights security patch deltas."),
                _cap_row("Sequence Matching", "docs/reference-modules/dtw-matrix-profile-similarity.md", "Uses Dynamic Time Warping and matrix profiles to localize patched instruction windows."),
                _cap_row("Structural Matching", "docs/reference-modules/structural.md", "Matches functions across architectures using control-flow graph topology."),
                _cap_row("Supply Chain SBOM", "docs/reference-modules/dependency-and-supply-chain-tooling.md", "Extracts embedded third-party library provenance into CycloneDX and SPDX records."),
                _cap_row("Threat Classification", "docs/reference-modules/attandck-labeling.md", "Labels findings with MITRE ATT&CK technique IDs."),
                _cap_row("Rubric Library", "docs/prompts/analysis-rubric.md", "Applies versioned, structured LLM behavior rubrics across 15 reverse-engineering tasks."),
            ],
        )
        + '<div class="dm-zoe-prose mt-14">'
        "<p><strong>Engineering Standards (29/29 Requirements Met):</strong> Built to <strong>NIST SP 800-218</strong> (mandatory 10-section security audit on every module, pinned hashed dependencies, >= 85% coverage gate across 6 labeled taint engines), <strong>CISA Secure by Design</strong> (false negatives in taint trackers classified as critical defects, with documented known-anomaly files per tracker), and <strong>MIL-HDBK-115C</strong> (four-phase structured reverse-engineering methodology).</p>"
        "</div>"
    )

    capabilities_block = (
        '<div class="dm-zoe-prose">'
        '<p>Every capability listed in the <a href="https://github.com/Nicholas-Michael-Kloster/ablation#capabilities" target="_blank" rel="noopener noreferrer">ABL\u2200TION repository README</a> is organized below across all 10 categories (85 CLI commands, 356 analyzer modules, 107 reusable modules, 15 ISA/OS platform subpackages, and 3,532 collected tests).</p>'
        "</div>"
        + dm_drawer("1. GEM Desktop Workbench", cap_gem, meta="9 capabilities", hid="ab-cap-gem")
        + dm_drawer("2. Decompilers, Disassemblers & Analyzers (39+ Architectures)", cap_isas, meta="16 CPUs · 6 ECUs · 6 VMs", hid="ab-cap-isas")
        + dm_drawer("3. Core Engine", cap_core, meta="18 capabilities", hid="ab-cap-core")
        + dm_drawer("4. ReAct (Reasoning + Acting) & AI-Guided Analysis", cap_react, meta="9 capabilities", hid="ab-cap-react")
        + dm_drawer("5. Security Research", cap_security, meta="20 capabilities", hid="ab-cap-sec")
        + dm_drawer("6. Firmware & Cyber-Physical Analysis", cap_firmware, meta="28 capabilities", hid="ab-cap-fw")
        + dm_drawer("7. Platform & Runtime Analysis", cap_platforms, meta="18 capabilities", hid="ab-cap-plat")
        + dm_drawer("8. Protocol Analysis & Live Ecosystems", cap_protocols, meta="13 capabilities", hid="ab-cap-proto")
        + dm_drawer("9. DocIN (Documentation + Integrity), Rubric Library & Code Standards", cap_docin, meta="8 capabilities · 29/29 standards", hid="ab-cap-docin")
    )

    results_table = _cap_table(
        ["CVE", "Product", "Vulnerability", "CVSS"],
        [
            [('<a class="editorial-link" href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG" target="_blank" rel="noopener noreferrer">CVE-2026-76420</a>', True), ("Cisco Secure Firewall Management Center (FMC)", False), ("Peer Impersonation", False), ("9.0 Critical", True)],
            [('<a class="editorial-link" href="https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11" target="_blank" rel="noopener noreferrer">CVE-2025-4364</a>', True), ("Industrial Control Systems (CISA ICSA-25-140-11)", False), ("CISA ICS Coordinated Disclosure", False), ("8.7 High", True)],
            [('<a class="editorial-link" href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG" target="_blank" rel="noopener noreferrer">CVE-2026-76412</a>', True), ("Cisco Secure Firewall Management Center (FMC)", False), ("Privilege Escalation to root", False), ("8.5 High", True)],
            [('<a class="editorial-link" href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG" target="_blank" rel="noopener noreferrer">CVE-2026-76413</a>', True), ("Cisco Secure Firewall Management Center (FMC)", False), ("Single Sign-On Token Forgery", False), ("8.5 High", True)],
            [('<a class="editorial-link" href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-multiauth-bypass-sgD2HbL4" target="_blank" rel="noopener noreferrer">CVE-2026-76447</a>', True), ("Cisco Identity Services Engine (ISE)", False), ("OCSP Responder Authentication Bypass", False), ("5.3 Medium", True)],
            [('<a class="editorial-link" href="https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-cert-mE9BD5GO" target="_blank" rel="noopener noreferrer">CVE-2026-20241</a>', True), ("Cisco ISE and ISE Passive Identity Connector (ISE-PIC)", False), ("Authorization Bypass", False), ("5.3 Medium", True)],
        ],
    )

    results_block = (
        '<div class="dm-zoe-prose">'
        "<p>Ablation has been used to analyze production firmware and kernel drivers from Cisco, Fortinet, IBM, Juniper, TencentOS, and Huawei. Following coordinated disclosure, the <strong>Cisco Product Security Incident Response Team (PSIRT)</strong> adopted Ablation for internal vulnerability triage and continues to evaluate ongoing disclosure reports with it (including Cisco ASA LINA, submitted through CERT/CC VINCE).</p>"
        "</div>"
        + results_table
    )

    bench_svg = (
        '<svg class="dm-bench-svg" viewBox="0 0 680 172" width="680" height="172" role="img" '
        'aria-label="Paid token reduction benchmark comparing standard cloud analysis against Ablation zoe-partition and static code slicing" '
        'xmlns="http://www.w3.org/2000/svg">'
        "<defs>"
        '<linearGradient id="ab-g-base" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#64748B"/></linearGradient>'
        '<linearGradient id="ab-g-blue" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#60A5FA"/></linearGradient>'
        '<linearGradient id="ab-g-em" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#34D399"/></linearGradient>'
        "</defs>"
        '<text x="0" y="20" fill="#A8B3C5" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="450">Standard Cloud LLM Baseline</text>'
        '<text x="680" y="20" text-anchor="end" fill="#A8B3C5" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">16,255 tokens</text>'
        '<rect x="0" y="30" width="680" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>'
        '<rect x="0" y="30" width="680" height="12" rx="6" fill="url(#ab-g-base)"/>'
        '<text x="0" y="76" fill="#F8F9FA" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">ABL&#8704;TION + Zoe Confidence Gate</text>'
        '<text x="680" y="76" text-anchor="end" fill="#93C5FD" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">1,217 tokens</text>'
        '<rect x="0" y="86" width="680" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>'
        '<rect x="0" y="86" width="58" height="12" rx="6" fill="url(#ab-g-blue)"/>'
        '<text x="0" y="132" fill="#FFFFFF" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">ABL&#8704;TION + Static Code Slicing</text>'
        '<text x="680" y="132" text-anchor="end" fill="#6EE7B7" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">604 tokens</text>'
        '<rect x="0" y="142" width="680" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>'
        '<rect x="0" y="142" width="28" height="12" rx="6" fill="url(#ab-g-em)"/>'
        "</svg>"
    )

    bench_card = (
        '<div class="dm-bench-card">'
        '<div class="table-wrap"><table class="dm-bench-table">'
        '<thead><tr><th scope="col">Test</th><th scope="col">Standard Cloud AI</th><th scope="col" class="dm-bench-lead">ABL\u2200TION</th></tr></thead>'
        "<tbody>"
        '<tr><td>Paid AI tokens across 30 reverse-engineering tasks</td><td>16,255 tokens</td><td class="dm-bench-lead">1,217 tokens (91.26% less)</td></tr>'
        '<tr><td>With built-in static code slicing enabled</td><td>16,255 tokens</td><td class="dm-bench-lead">604 tokens (96.28% less)</td></tr>'
        '<tr><td>Functions solved locally for free</td><td>0.0%</td><td class="dm-bench-lead">80.0% solved locally</td></tr>'
        '<tr><td>Automated test suite & cyber-physical verification</td><td>N/A</td><td class="dm-bench-lead">3,532 collected tests (646 cyber-physical passing)</td></tr>'
        "</tbody></table></div>"
        + bench_svg
        + "</div>"
    )

    updates_section = (
        '<div id="ablation-updates-stream">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ablation-updates-search">Search releases</label>'
        '<input id="ablation-updates-search" class="text-input" type="search" placeholder="Search releases...">'
        '<span id="ablation-updates-count" class="filter-count" aria-live="polite">Loading releases...</span>'
        "</div>"
        '<div class="filter-pills" role="group" aria-label="Filter releases by category">'
        '<button type="button" class="filter-pill is-active" data-upd-cat="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-upd-cat="cern-re" aria-pressed="false">CERN RE</button>'
        '<button type="button" class="filter-pill" data-upd-cat="tool-gaps" aria-pressed="false">Tool Gaps</button>'
        '<button type="button" class="filter-pill" data-upd-cat="security-audit" aria-pressed="false">Audits</button>'
        '<button type="button" class="filter-pill" data-upd-cat="modules" aria-pressed="false">Modules</button>'
        '<button type="button" class="filter-pill" data-upd-cat="models-ai" aria-pressed="false">AI Gate</button>'
        '<button type="button" class="filter-pill" data-upd-cat="isa-formats" aria-pressed="false">Decoders</button>'
        '<button type="button" class="filter-pill" data-upd-cat="benchmarks" aria-pressed="false">Benchmarks</button>'
        "</div></div>"
        '<div id="ablation-updates-list" class="ablation-updates-list"></div>'
        "</div>"
    )

    sec_repos = render_active_public_repos_grid(ctx, limit=12)

    inner_html = "\n".join([
        hero,
        band("What ABL\u2200TION Is", "", overview_card, "ablation-overview"),
        band("How ABL\u2200TION Compares", "", compare_block, "ablation-compare"),
        band("Capabilities", "", capabilities_block, "ablation-capabilities"),
        band("Real-World Results", "", results_block, "ablation-results"),
        band("Benchmarks", "", bench_card, "ablation-bench"),
        band("Hardware Case Studies", "", render_cyber_physical_explorer(ctx), "ablation-explorer"),
        band("Releases", "", updates_section, "ablation-updates"),
        dm_drawer("Related Software", sec_repos, meta="", hid="ablation-suite"),
        render_geo_faq_band("ablation"),
    ])
    return _wrap_studio_shell(
        ctx,
        "ablation",
        "Ablation",
        [
            ("sec-ablation-overview", "Overview"),
            ("sec-ablation-compare", "Compare"),
            ("sec-ablation-capabilities", "Capabilities"),
            ("sec-ablation-results", "Results"),
            ("sec-ablation-bench", "Benchmarks"),
            ("sec-ablation-explorer", "Case Studies"),
            ("sec-ablation-updates", "Releases"),
        ],
        [],
        inner_html,
    )


def body_capabilities(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Capabilities",
        "",
        "",
        f'<a class="dm-pill-white" href="{ctx.page("ablation")}">ABL\u2200TION</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("projects")}">Tools</a>',
    )

    isa_cards = '<div class="grid-2">' + "".join(
        '<div class="atlas-card">'
        f'<h3>{esc(group)}</h3>'
        '<div class="tag-list">' + "".join(f'<span class="tag-badge">{esc(item)}</span>' for item in items) + '</div>'
        '</div>'
        for group, items in ISA_MATRIX
    ) + '</div>'

    kernels_hw = '<div class="grid-2">' + "".join([
        card("0-ULP Reference Kernels",
             "Bit-exact C99, C++17, Rust, Python, JS, and WASM kernels under 45 MiB RAM.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">zoe-metacog-gate {ARROW}</a>',
             featured=True, code="Kernels"),
        card("GAM-1 & AM-1 Kinematics",
             "Joint kinematics across 88 ASan/UBSan checks and listen-only CAN/UDP replay.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe {ARROW}</a>',
             featured=True, code="Kinematics"),
        card("maison-zoe-hardware",
             "Five assistive CAD kits passing 109 watertight geometry tests.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
             featured=True, code="Hardware"),
        card("SafeConvert & Fieldglass",
             "Offline personal-safety converter with Escape zeroization and optical focus-stacking tomography.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">SafeConvert {ARROW}</a>',
             featured=True, code="Safety & Optics"),
    ]) + '</div>'

    inner_html = "\n".join([
        hero,
        band("Supported Formats", "", isa_cards, "cap-isa"),
        band("Hardware", "", kernels_hw, "cap-open"),
    ])
    return _wrap_docs_shell(
        ctx,
        "capabilities",
        "Capabilities",
        [
            ("sec-cap-isa", "Formats"),
            ("sec-cap-open", "Hardware"),
        ],
        inner_html,
    )


def body_equations(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Equations",
        "",
        "",
        '<a class="dm-pill-white" href="#sec-eq-evaluators">Solvers</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("research")}">Papers</a>',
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
            f'<div class="tag-list">{ref_badges}<button type="button" class="btn-inline-sm eq-copy-btn" data-copy-eq="{esc(formula)}">Copy</button></div>'
            '</article>'
        )

    catalog_block = (
        '<div class="filter-bar">'
        '<div class="filter-pills" role="group" aria-label="Filter equations by family">'
        '<button type="button" class="filter-pill is-active" data-eq-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-eq-filter="core" aria-pressed="false">Core</button>'
        '<button type="button" class="filter-pill" data-eq-filter="layercake" aria-pressed="false">Spectral</button>'
        '<button type="button" class="filter-pill" data-eq-filter="bandpass" aria-pressed="false">Bandpass</button>'
        '<button type="button" class="filter-pill" data-eq-filter="autonomy" aria-pressed="false">Autonomy</button>'
        '<button type="button" class="filter-pill" data-eq-filter="color6d" aria-pressed="false">Color</button>'
        '</div></div>'
        '<div id="equation-atlas-grid" class="eq-grid">' + "".join(eq_cards_html) + '</div>'
    )

    vol_calc = (
        '<div class="eq-calc-panel">'
        '<h3 class="dm-math">Accessible Volume A<sub>&tau;</sub>(p) &amp; Quartic Sharpness M<sub>4</sub><sup>1/4</sup></h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-vol-preset">Distribution preset</label>'
        '<select id="eq-vol-preset" class="select-input">'
        '<option value="focused">Focused Winner</option>'
        '<option value="tie3">Three-Way Tie</option>'
        '<option value="uniform">Flat Uniform</option>'
        '<option value="tail100k">65% Winner vs 100,000 Tail Tokens</option>'
        '<option value="qwen151k">Qwen2.5-Math 151,936-Token Vocabulary</option>'
        '<option value="cysec">CySecBERT Diffuse Field</option>'
        '</select></div>'
        '<div class="eq-control">'
        '<label for="eq-vol-tau"><span>Threshold &tau;</span><strong id="eq-vol-tau-val">0.16</strong></label>'
        '<input id="eq-vol-tau" class="eq-range" type="range" min="0.01" max="0.50" step="0.01" value="0.16">'
        '</div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-vol-reset" class="btn-inline-sm">Reset</button></div>'
        '<svg id="eq-vol-svg" class="eq-svg-plot" viewBox="0 0 460 176" width="460" height="176" role="img" aria-label="Live probability bars vs tau threshold waterline"></svg>'
        '</div>'
        '<div id="eq-vol-out" class="eq-output eq-output-tiles" aria-live="polite">Computing...</div>'
        '</div></div>'
    )

    band_calc = (
        '<div class="eq-calc-panel">'
        '<h3 class="dm-math">Capped-Tsallis Bandpass Variational Solver p*(x)</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-band-alpha"><span>Tsallis &alpha;</span><strong id="eq-band-alpha-val">1.75</strong></label>'
        '<input id="eq-band-alpha" class="eq-range" type="range" min="1.05" max="4.0" step="0.05" value="1.75"></div>'
        '<div class="eq-control"><label for="eq-band-tmin"><span>Craft floor &tau;<sub>min</sub></span><strong id="eq-band-tmin-val">0.020</strong></label>'
        '<input id="eq-band-tmin" class="eq-range" type="range" min="0.005" max="0.25" step="0.005" value="0.020"></div>'
        '<div class="eq-control"><label for="eq-band-tmax"><span>Cliche ceiling &tau;<sub>max</sub></span><strong id="eq-band-tmax-val">0.35</strong></label>'
        '<input id="eq-band-tmax" class="eq-range" type="range" min="0.17" max="0.90" step="0.01" value="0.35"></div>'
        '<div class="eq-control"><label for="eq-band-lam"><span>Regularization &lambda;</span><strong id="eq-band-lam-val">0.35</strong></label>'
        '<input id="eq-band-lam" class="eq-range" type="range" min="0.05" max="2.0" step="0.05" value="0.35"></div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-band-reset" class="btn-inline-sm">Reset</button></div>'
        '<svg id="eq-band-svg" class="eq-svg-plot" viewBox="0 0 460 176" width="460" height="176" role="img" aria-label="Live Capped-Tsallis bandpass allocation plot"></svg>'
        '</div>'
        '<div id="eq-band-out" class="eq-output eq-output-tiles" aria-live="polite">Computing...</div>'
        '</div></div>'
    )

    res_calc = (
        '<div class="eq-calc-panel">'
        '<h3 class="dm-math">Poetic Resonance R(w) &amp; Chill Peak Detector</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-res-s"><span>Surprisal S</span><strong id="eq-res-s-val">6.80</strong></label>'
        '<input id="eq-res-s" class="eq-range" type="range" min="0.5" max="15.0" step="0.1" value="6.8"></div>'
        '<div class="eq-control"><label for="eq-res-hmeter"><span>Meter deviation H<sub>meter</sub></span><strong id="eq-res-hmeter-val">0.85</strong></label>'
        '<input id="eq-res-hmeter" class="eq-range" type="range" min="0.0" max="4.0" step="0.05" value="0.85"></div>'
        '<div class="eq-control"><label for="eq-res-dh"><span>Semantic shift &Delta;H<sub>sem</sub></span><strong id="eq-res-dh-val">0.78</strong></label>'
        '<input id="eq-res-dh" class="eq-range" type="range" min="0.05" max="2.0" step="0.05" value="0.78"></div>'
        '<svg id="eq-res-svg" class="eq-svg-plot" viewBox="0 0 460 176" width="460" height="176" role="img" aria-label="Goldilocks surprisal curve with live Chill Peak marker"></svg>'
        '</div>'
        '<div id="eq-res-out" class="eq-output eq-output-tiles" aria-live="polite">Computing...</div>'
        '</div></div>'
    )

    cons_calc = (
        '<div class="eq-calc-panel">'
        '<h3 class="dm-math">Cross-Family Brier Consensus &amp; Disagreement D<sub>K</sub></h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="eq-cons-mode">Ensemble regime</label>'
        '<select id="eq-cons-mode" class="select-input">'
        '<option value="coordinate">Cross-Family Coordination</option>'
        '<option value="echo">Echo Chamber Collapse</option>'
        '<option value="divergent">High-Conflict Split Ensemble</option>'
        '</select></div>'
        '<svg id="eq-cons-svg" class="eq-svg-plot" viewBox="0 0 460 148" width="460" height="148" role="img" aria-label="Theorem 15 Brier decomposition stacked bar chart"></svg>'
        '<p class="band-desc mb-0 dm-math">Verifies M&#772;<sub>2</sub> = M<sub>2</sub>(p&#772;) + D<sub>K</sub> without ground-truth labels.</p>'
        '</div>'
        '<div id="eq-cons-out" class="eq-output eq-output-tiles" aria-live="polite">Computing...</div>'
        '</div></div>'
    )

    color_sliders = "".join(
        f'<div class="eq-control"><label for="color-axis-{ax}"><span>{lbl}</span><strong data-axis-val="{ax}">{val:.2f}</strong></label>'
        f'<input id="color-axis-{ax}" class="eq-range" type="range" min="0" max="1" step="0.01" value="{val:.2f}" data-axis="{ax}"></div>'
        for ax, lbl, val in [
            ("c", "Red Compression", 0.45),
            ("v", "Blue Creativity", 0.62),
            ("t", "Yellow Transparency", 0.80),
            ("w", "Orange Warmth", 0.72),
            ("a", "Lemon Autonomy", 0.68),
            ("k", "Violet Certainty", 0.70),
        ]
    )
    color_calc = (
        '<div class="eq-calc-panel">'
        '<h3 class="dm-math">6D Behavioral Color State Space</h3>'
        '<div class="eq-calc-grid">'
        f'<div id="eq-color-sliders">{color_sliders}</div>'
        '<div>'
        '<svg id="eq-color-swatch" class="eq-swatch-svg mb-14" viewBox="0 0 460 108" width="460" height="108" role="img" aria-label="6D blended behavioral color swatch">'
        '<rect x="0" y="0" width="460" height="108" rx="16" fill="#0B0E17"/></svg>'
        '<div id="eq-color-out" class="eq-output eq-output-tiles" aria-live="polite">Computing...</div>'
        '</div></div></div>'
    )

    kong_calc = (
        '<div id="lab-volume" class="eq-calc-panel">'
        '<h3>Cluster-Quotiented Bandpass KKT vs. Multi-LLM Semantic Collapse</h3>'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="eq-control"><label for="eq-kong-tmax"><span>Cluster ceiling &tau;<sub>max</sub></span><strong id="eq-kong-tmax-val">0.20</strong></label>'
        '<input id="eq-kong-tmax" class="eq-range" type="range" min="0.10" max="0.50" step="0.02" value="0.20"></div>'
        '<div class="eq-control"><label for="eq-kong-temp"><span>Baseline softmax temp T</span><strong id="eq-kong-temp-val">1.10</strong></label>'
        '<input id="eq-kong-temp" class="eq-range" type="range" min="0.60" max="2.00" step="0.05" value="1.10"></div>'
        '<div class="eq-control"><label for="eq-kong-syns"><span>Synonyms per cluster</span><strong id="eq-kong-syns-val">8</strong></label>'
        '<input id="eq-kong-syns" class="eq-range" type="range" min="2" max="12" step="1" value="8"></div>'
        '<div class="eq-control"><label for="eq-kong-floor"><span>Bicameral gate floor V<sub>floor</sub></span><strong id="eq-kong-floor-val">1.30</strong></label>'
        '<input id="eq-kong-floor" class="eq-range" type="range" min="1.05" max="2.50" step="0.05" value="1.30"></div>'
        '<div class="cta-row mb-14"><button type="button" id="eq-kong-reset" class="btn-inline-sm">Reset</button></div>'
        '<svg id="eq-kong-svg" class="eq-svg-plot" viewBox="0 0 460 184" width="460" height="184" role="img" aria-label="300-round semantic collapse trajectory comparing Softmax, Token KKT, and Cluster-Quotiented Bandpass KKT"></svg>'
        '</div>'
        '<div id="eq-kong-out" class="eq-output eq-output-tiles" aria-live="polite">Simulating...</div>'
        '</div></div>'
    )

    evaluators_wrap = '<div class="eq-lab">' + "\n".join([vol_calc, band_calc, res_calc, cons_calc, color_calc, kong_calc]) + '</div>'

    inner_html = "\n".join([
        hero,
        '<div id="equation-lab">',
        band("Solvers", "", evaluators_wrap, "eq-evaluators"),
        band("Catalog", "", catalog_block, "eq-catalog"),
        '</div>',
    ])
    return _wrap_studio_shell(
        ctx,
        "equations",
        "Equations",
        [
            ("sec-eq-evaluators", "Solvers"),
            ("lab-volume", "Simulation"),
            ("sec-eq-catalog", "Catalog"),
        ],
        [],
        inner_html,
    )


def body_research(ctx: Ctx) -> str:
    lead_url = f"{PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/"
    hero_caustic = _nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 640)
    hero = (
        '<section class="dm-ed-hero" aria-label="Research">'
        f'<div class="dm-ed-hero-caustic" aria-hidden="true">{hero_caustic}</div>'
        '<div class="dm-ed-hero-inner">'
        '<div class="dm-ed-hero-stage"><h1 class="dm-ed-title">Research</h1></div>'
        '<div class="dm-ed-jump-links">'
        f'<a class="dm-pill-white" href="{esc(lead_url)}" target="_blank" rel="noopener noreferrer">Read paper</a>'
        '<a class="dm-pill-ghost" href="#sec-research-archive">Papers</a>'
        '</div>'
        '</div>'
        '</section>'
    )

    lead_media = _ultra_media_slot_html(
        ctx,
        "res-collapse",
        "Resolving multi-LLM semantic collapse in skill agents",
        1200,
        1200,
        "dm-lead-img",
        "dm-lead-img",
        eager=True,
    )
    lead_feature = (
        '<section class="dm-band dm-ed-band" aria-labelledby="dm-lead-h">'
        '<div class="dm-container">'
        '<article class="dm-lead-split">'
        f'<a class="dm-lead-media" href="{esc(lead_url)}" target="_blank" rel="noopener noreferrer">{lead_media}</a>'
        '<div class="dm-lead-copy">'
        '<span class="dm-lead-tag">Featured paper</span>'
        f'<h2 id="dm-lead-h"><a href="{esc(lead_url)}" target="_blank" rel="noopener noreferrer">Resolving multi-LLM semantic collapse in skill agents</a></h2>'
        '<p class="dm-lead-dek">Cluster-quotiented bandpass control holds tail leak at 0.00%, halts saturated closed loops early, and eliminates homogeneous debugger blind spots.</p>'
        '<div class="dm-lead-foot">'
        '<span>December 2026</span>'
        f'<a class="dm-res-more" href="{esc(lead_url)}" target="_blank" rel="noopener noreferrer">Read paper <span aria-hidden="true">&rsaquo;</span></a>'
        '</div>'
        '</div>'
        '</article>'
        '</div>'
        '</section>'
    )

    feat_specs = [
        (
            "res-volume",
            "Kloster Information Geometry",
            "Sixteen verified theorems and multi-horizon phase transitions.",
            "November 2026",
            f"{PAPERS_ORIGIN}/kloster-information-geometry-and-phase-transitions/",
            "Kloster Information Geometry and Accessible Volume",
        ),
        (
            "res-entropy",
            "Beyond runtime Shannon entropy",
            "Quartic sharpness replacing unstable large-vocabulary tail entropy.",
            "December 2026",
            f"{PAPERS_ORIGIN}/beyond-the-open-loop-scaling-frontier/",
            "Beyond neural scaling limits and runtime Shannon entropy",
        ),
        (
            "sys-ablation",
            "Equation-gated binary partitioning",
            "Edmonds-Karp CFG slicing cutting billed cloud tokens by 91.26%.",
            "December 2026",
            f"{PAPERS_ORIGIN}/qwen4-whitebox-equation-partitioning/",
            "Equation-gated Edmonds-Karp CFG partitioning",
        ),
    ]
    feat_cards = []
    for slot, title, dek, date_str, href, alt in feat_specs:
        media_el = _ultra_media_slot_html(ctx, slot, alt, 1200, 1200, "dm-feat-img", "dm-feat-img")
        feat_cards.append(
            '<article class="dm-feat-card">'
            f'<a class="dm-feat-media" href="{esc(href)}" target="_blank" rel="noopener noreferrer">{media_el}</a>'
            f'<h3><a href="{esc(href)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
            f'<p>{esc(dek)}</p>'
            '<div class="dm-feat-meta">'
            f'<span>{esc(date_str)}</span>'
            f'<a class="dm-res-more" href="{esc(href)}" target="_blank" rel="noopener noreferrer">Read paper <span aria-hidden="true">&rsaquo;</span></a>'
            '</div>'
            '</article>'
        )

    featured_strip = (
        '<section class="dm-band dm-ed-band" aria-labelledby="dm-feat-h">'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<h2 id="dm-feat-h" class="dm-sec-title">Breakthroughs</h2>'
        '<div class="dm-sec-actions">'
        f'<a class="dm-outline-pill" href="{PAPERS_ORIGIN}/" target="_blank" rel="noopener noreferrer">Paper archive</a>'
        '</div>'
        '</div>'
        '<div class="dm-feat-grid">'
        + "".join(feat_cards)
        + '</div>'
        '</div>'
        '</section>'
    )

    cards = []
    for pid, title, date_str, group, _summary, pdf_slug in PAPERS:
        clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
        scholar_url = f"{PAPERS_ORIGIN}/{clean_slug}/"
        cards.append(
            f'<article class="dm-pub-row" data-paper-id="{esc(pid)}" data-paper-group="{esc(group)}">'
            f'<h3><a href="{esc(scholar_url)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
            '<div class="dm-pub-row-meta">'
            f'<span>{esc(date_str)}</span>'
            f'<a class="dm-res-more" href="{esc(scholar_url)}" target="_blank" rel="noopener noreferrer">Read paper <span aria-hidden="true">&rsaquo;</span></a>'
            f'<button type="button" class="dm-link-btn" data-copy-bib="{esc(pid)}">Cite</button>'
            '</div>'
            '</article>'
        )

    publications_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule" id="sec-research-archive" aria-labelledby="dm-pubs-h">'
        '<div class="dm-container">'
        '<div id="papers-archive">'
        '<div class="dm-pub-head">'
        '<h2 id="dm-pubs-h" class="dm-sec-title">Papers</h2>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="papers-search">Search papers</label>'
        '<input id="papers-search" class="dm-clean-search" type="search" placeholder="Search papers...">'
        '<button type="button" id="papers-sort-btn" class="dm-outline-pill dm-sort-pill" data-sort-dir="asc">Oldest first</button>'
        '<span id="papers-count" class="dm-quiet-count" aria-live="polite">41 of 41 papers</span>'
        '</div>'
        '</div>'
        '<div class="dm-pill-strip" role="group" aria-label="Filter papers by topic">'
        '<button type="button" class="filter-pill is-active" data-paper-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-paper-filter="spectral" aria-pressed="false">Operational Metacognition</button>'
        '<button type="button" class="filter-pill" data-paper-filter="foundations" aria-pressed="false">Foundations</button>'
        '<button type="button" class="filter-pill" data-paper-filter="systems" aria-pressed="false">Systems</button>'
        '<button type="button" class="filter-pill" data-paper-filter="disclosures" aria-pressed="false">Security</button>'
        '</div>'
        '<div id="papers-grid" class="dm-paper-list">'
        + "".join(cards)
        + '</div>'
        '</div>'
        '</div>'
        '</section>'
    )

    return "\n".join([
        hero,
        lead_feature,
        featured_strip,
        publications_section,
    ])


def _rounded_hex_path(cx: float, cy: float, radius: float, corner: float = 8.0) -> str:
    verts = [
        (cx + radius * math.cos(math.radians(60 * k)), cy + radius * math.sin(math.radians(60 * k)))
        for k in range(6)
    ]
    segs: list[str] = []
    for i in range(6):
        prev_x, prev_y = verts[(i - 1) % 6]
        vx, vy = verts[i]
        next_x, next_y = verts[(i + 1) % 6]
        dx1, dy1 = prev_x - vx, prev_y - vy
        dx2, dy2 = next_x - vx, next_y - vy
        len1 = math.hypot(dx1, dy1) or 1.0
        len2 = math.hypot(dx2, dy2) or 1.0
        p1x, p1y = vx + (dx1 / len1) * corner, vy + (dy1 / len1) * corner
        p2x, p2y = vx + (dx2 / len2) * corner, vy + (dy2 / len2) * corner
        segs.append(f"M {p1x:.1f} {p1y:.1f}" if i == 0 else f"L {p1x:.1f} {p1y:.1f}")
        segs.append(f"Q {vx:.1f} {vy:.1f} {p2x:.1f} {p2y:.1f}")
    segs.append("Z")
    return " ".join(segs)


def render_sisters_honeycomb_svg() -> str:
    cx, cy, size, hex_r = 300.0, 200.0, 58.0, 50.0
    accent_by_key = {
        "zoe": "#FF6EB8",
        "gemma": "#60A5FA",
        "tosi": "#FBBF24",
        "mono": "#E2E8F0",
        "tetra": "#22D3EE",
        "eliza": "#34D399",
        "sage": "#A78BFA",
        "flora": "#4ADE80",
        "lumen": "#F472B6",
    }
    coords_px: dict[str, tuple[float, float]] = {}
    for key, _name, q, r, *_rest in SISTERS:
        coords_px[key] = (cx + size * 1.5 * q, cy + size * math.sqrt(3.0) * (r + q / 2.0))

    # Subtle architectural lattice spokes radiating from center Zoe (0,0) and adjacent pairs
    spokes: list[str] = []
    zx, zy = coords_px["zoe"]
    for key, (nx, ny) in coords_px.items():
        if key != "zoe":
            spokes.append(
                f'<line x1="{zx:.1f}" y1="{zy:.1f}" x2="{nx:.1f}" y2="{ny:.1f}" '
                'stroke="rgba(138,180,248,0.11)" stroke-width="1" stroke-dasharray="2 5"/>'
            )

    nodes: list[str] = []
    for key, name, q, r, compass, _part, _sig, _tau, _gam, _role in SISTERS:
        x, y = coords_px[key]
        outer_d = _rounded_hex_path(x, y, hex_r, corner=9.0)
        inner_d = _rounded_hex_path(x, y, hex_r - 6.5, corner=6.5)
        dot_col = accent_by_key.get(key, "#8AB4F8")
        is_zoe = key == "zoe"
        cls = "hex-node is-active" if is_zoe else "hex-node"
        pressed = "true" if is_zoe else "false"
        nodes.append(
            f'<g class="{cls}" role="button" tabindex="0" data-sister-key="{esc(key)}" '
            f'data-cx="{x:.1f}" data-cy="{y:.1f}" '
            f'aria-pressed="{pressed}" aria-label="{esc(name)} ({q}, {r}) {esc(compass)}">'
            f'<path class="hex-shell" d="{outer_d}"/>'
            f'<path class="hex-bevel" d="{inner_d}"/>'
            f'<circle class="hex-dot" cx="{x:.1f}" cy="{y - 23:.1f}" r="3.2" fill="{dot_col}"/>'
            f'<text class="hex-name" x="{x:.1f}" y="{y + 2:.1f}" text-anchor="middle" font-size="14" font-weight="500">{esc(name)}</text>'
            f'<text class="hex-coord" x="{x:.1f}" y="{y + 19:.1f}" text-anchor="middle" font-size="10.5">({q}, {r})</text>'
            '</g>'
        )
    return (
        '<svg class="honeycomb-svg" viewBox="0 0 600 400" width="600" height="400" role="img" '
        'aria-label="Interactive 9-Sister flat-topped hexagonal Honeycomb map" xmlns="http://www.w3.org/2000/svg">'
        '<title>9-Sister Honeycomb Grid</title>'
        '<defs>'
        '<radialGradient id="hc-studio-bg" cx="50%" cy="50%" r="65%">'
        '<stop offset="0%" stop-color="#18233E" stop-opacity="0.88"/>'
        '<stop offset="55%" stop-color="#0D101B" stop-opacity="0.96"/>'
        '<stop offset="100%" stop-color="#080A10"/>'
        '</radialGradient>'
        '<linearGradient id="hc-glass-idle" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#1E2538" stop-opacity="0.94"/>'
        '<stop offset="100%" stop-color="#101420" stop-opacity="0.98"/>'
        '</linearGradient>'
        '<linearGradient id="hc-glass-active" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#255CC4" stop-opacity="0.96"/>'
        '<stop offset="100%" stop-color="#122B63" stop-opacity="0.98"/>'
        '</linearGradient>'
        '<linearGradient id="hc-glass-lead" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#0F6A56" stop-opacity="0.96"/>'
        '<stop offset="100%" stop-color="#073129" stop-opacity="0.98"/>'
        '</linearGradient>'
        '<linearGradient id="hc-glass-support" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#1D448A" stop-opacity="0.95"/>'
        '<stop offset="100%" stop-color="#0E2147" stop-opacity="0.98"/>'
        '</linearGradient>'
        '<linearGradient id="hc-glass-verifier" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0%" stop-color="#6B4A14" stop-opacity="0.95"/>'
        '<stop offset="100%" stop-color="#2A1D09" stop-opacity="0.98"/>'
        '</linearGradient>'
        '<pattern id="hc-grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">'
        '<circle cx="2" cy="2" r="0.9" fill="#8AB4F8" fill-opacity="0.11"/>'
        '</pattern>'
        '<filter id="hc-soft-glow" x="-30%" y="-30%" width="160%" height="160%">'
        '<feGaussianBlur stdDeviation="5" result="blur"/>'
        '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>'
        '</filter>'
        '</defs>'
        '<rect x="0" y="0" width="600" height="400" rx="22" fill="url(#hc-studio-bg)"/>'
        '<rect x="0" y="0" width="600" height="400" rx="22" fill="url(#hc-grid-dots)"/>'
        '<circle cx="300" cy="200" r="108" fill="none" stroke="rgba(138,180,248,0.11)" stroke-dasharray="2 6"/>'
        '<circle cx="300" cy="200" r="184" fill="none" stroke="rgba(138,180,248,0.08)" stroke-dasharray="2 8"/>'
        + "".join(spokes)
        + '<g id="hc-routing-links" aria-hidden="true"></g>'
        + "".join(nodes)
        + '</svg>'
    )


def _zoe_table(headers: list[str], rows: list[list[tuple[str, bool]]]) -> str:
    th_html = "".join(f'<th scope="col">{esc(h)}</th>' for h in headers)
    tr_html = []
    for row in rows:
        tds = "".join(
            f'<td class="mono-cell">{esc(val)}</td>' if is_mono else f'<td>{esc(val)}</td>'
            for val, is_mono in row
        )
        tr_html.append(f"<tr>{tds}</tr>")
    return (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        f"<thead><tr>{th_html}</tr></thead>"
        f'<tbody>{"".join(tr_html)}</tbody>'
        "</table></div>"
    )


def _zoe_math_box(title: str, eq_text: str, note_text: str) -> str:
    return (
        '<div class="dm-math-callout">'
        f"<h3>{esc(title)}</h3>"
        f'<code class="dm-math-eq">{esc(eq_text)}</code>'
        f"<p>{esc(note_text)}</p>"
        "</div>"
    )


def body_zoe(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Zoe",
        "",
        "",
        '<a class="dm-pill-white" href="https://github.com/Nicholas-Michael-Kloster/Zoe/releases/tag/v1.1.0" target="_blank" rel="noopener noreferrer">Download v1.1.0</a>'
        '<a class="dm-pill-ghost" href="#zoe-ch-1">Explore</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">GitHub</a>',
    )

    toc_entries = [
        ("zoe-ch-1", "1. What Zoe Is"),
        ("zoe-ch-2", "2. System Architecture"),
        ("zoe-ch-3", "3. 9 Sisters & Clara"),
        ("zoe-ch-4", "4. Mathematical Foundations"),
        ("zoe-ch-5", "5. Calibration & Runtime"),
        ("zoe-ch-6", "6. Studies & Evidence"),
        ("zoe-ch-7", "7. Brain, Vault & Hardware"),
        ("zoe-ch-8", "8. Papers & Releases"),
    ]
    toc_links = "".join(
        f'<a class="dm-zoe-toc-link' + (' is-active' if idx == 0 else "") + f'" data-zoe-toc-link href="#{cid}">{esc(lbl)}</a>'
        for idx, (cid, lbl) in enumerate(toc_entries)
    )
    rail_html = (
        '<aside class="dm-zoe-rail" aria-label="In this section">'
        '<p class="dm-zoe-rail-head">In this section</p>'
        f"{toc_links}"
        '<div class="dm-zoe-rail-links">'
        f'<a class="dm-zoe-rail-ext" href="{ZOE_MASTER_REPO}" target="_blank" rel="noopener noreferrer">Zoe-Master Reference &rsaquo;</a>'
        '<a class="dm-zoe-rail-ext" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Primary Repo &rsaquo;</a>'
        f'<a class="dm-zoe-rail-ext" href="{PAPERS_ORIGIN}/" target="_blank" rel="noopener noreferrer">Scholar Archive &rsaquo;</a>'
        "</div>"
        "</aside>"
    )

    # Chapter 1: Origin, Identity & Constitution
    workstream_cards = '<div class="grid-2 mt-14">' + "".join([
        card(
            "Workstream 1: Zoe, Voice & Operating Systems",
            "Zoe-GEM OS v2 (55 active units, 107 spatial layers), zero-heap C99/C++17/Rust edge kernels, 23 offline mobile Zapps, and 44-segment vocal tract synthesis.",
            '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe Monorepo &rsaquo;</a>',
            code="Systems",
        ),
        card(
            "Workstream 2: Cryptanalysis Observatory",
            "38 cipher families unified under Theorem 13 U-statistic stopping: 24/24 blind structural routing, 0/200 null false alarms, and 45/45 NSA Rings 1-4 checks.",
            f'<a class="editorial-link" href="{ZOE_MASTER_REPO}" target="_blank" rel="noopener noreferrer">Observatory Ledger &rsaquo;</a>',
            code="Cryptography",
        ),
        card(
            "Workstream 3: Non-Clinical Neuro-Research",
            "Dorothy 3D Human Brain Observatory (240,376-triangle ICBM152 cortex, 52 Brodmann areas), 386-test PyQt6 neuro-suite, and 48-compound BBB permeability screens.",
            '<a class="editorial-link" href="#zoe-ch-7">Brain Observatory &rsaquo;</a>',
            code="Neuroanatomy",
        ),
        card(
            "Workstream 4: Parametric Assistive Hardware",
            "Eight assistive hardware kits in DXF, OpenSCAD, and STL passing 109 watertight geometry checks, force-capped actuation, and Hospital Lifelines resilience.",
            '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">Maison Zoe CAD &rsaquo;</a>',
            code="Hardware",
        ),
    ]) + "</div>"

    why_diff_table = _zoe_table(
        ["Why This Is Different", "What It Does in Practice"],
        [
            [("1. Fixes broken AI confidence scores", True), ("Standard entropy checks break on 150,000+ word vocabularies, making confident answers look uncertain. Our confidence score fixes that bug, raising accurate routing from 31.20% to 93.20% and cutting bad guesses from 42.20% to 4.00% across 3,000 trials.", False)],
            [("2. Catches errors before replying", True), ("Voting across copies of the same AI makes shared blind spots worse (70.0% to 78.4% error). Zoe checks the model's top candidate probabilities before answering, spots fake citations, and cross-checks two different AI families (Qwen4 vs. Gemma-4).", False)],
            [("3. Cuts cloud AI bills sharply", True), ("Free local answers rise from 17.0% to 79.0% on everyday prompts (74.7% fewer cloud calls). Inside ABL\u2200TION reverse engineering, code slicing shrinks functions by 72.79%, solves 80.0% locally, and cuts paid cloud tokens by 91.26% (down to 604 tokens with static slicing).", False)],
            [("4. Private on normal hardware", True), ("Core math runs in under 45 MiB of RAM in C99/C++/Rust, pairs with laptop-size local models and Lab Vault text redaction, and keeps private files on your computer.", False)],
            [("5. Independently verifiable", True), ("Anyone can clone the repos and check 46 machine-checked math proofs, 1,141 Zoe tests, 3,374 Ablation tests, 108 evidence suites, and 41 papers offline.", False)],
        ],
    )

    ch1 = (
        '<section id="zoe-ch-1" class="dm-zoe-chapter" aria-labelledby="zoe-h-1">'
        '<span class="dm-zoe-eyebrow">Chapter 01</span>'
        '<h2 id="zoe-h-1" class="dm-zoe-h2">What Zoe Is (and How It Works with ABL\u2200TION)</h2>'
        '<div class="dm-zoe-prose">'
        '<p><strong>Zoe</strong> is a free local AI desktop app and confidence checker for Linux, macOS, and Windows. Zoe is not a new language model: it works alongside local models (Qwen, Gemma, Llama, SmolLM2) or opt-in cloud models and checks whether the AI actually knows the answer before it replies. When your local model is sure, Zoe answers right away for free; when the model is guessing or split between answers, Zoe checks a second model family or asks for more evidence instead of bluffing.</p>'
        '<p><strong>Standalone or with ABL\u2200TION:</strong> You do not have to install both. Install <strong>Zoe</strong> alone for local AI chat, voice, confidence checking (<code>zoe gate</code>), 9-Sister task routing, and research tools. Install <a href="'
        + ctx.page("ablation")
        + '"><strong>ABL\u2200TION</strong></a> alone as an AI-assisted reverse engineering (AIARE) framework for compiled software and firmware (Zoe\'s confidence checker is already built into <code>ablation zoe-re</code>). When both are installed on the same machine, they connect automatically. Every tool follows strict non-clinical research boundaries with zero medical clearance or sentience claims.</p>'
        "</div>"
        '<h3 class="dm-zoe-h3">Why This Is Different</h3>'
        f"{why_diff_table}"
        f"{workstream_cards}"
        "</section>"
    )

    # Chapter 2: Engineering History, Stack & 8-Book Inverse Spine
    eras_table = _zoe_table(
        ["Era / Milestone", "Timeline & Unification Scope", "Core Engineering Outcome"],
        [
            [("Era 1 (Stops 1-2)", True), ("Mar 2026", True), ("Accessible Volume A_tau(p), Compliance Cascade proofs, and initial Zoe core.", False)],
            [("Era 2 (Stops 3-4)", True), ("Apr - Jun 2026", True), ("edge_core C99, C++17, and Rust kernels (< 1e-12 IEEE-754 parity, <= 45 MiB RSS) and zoe-metacog-gate.", False)],
            [("Era 3 (Stops 5-6)", True), ("Jul - Sep 2026", True), ("Zoe-GEM OS v2 (55 OS units, 107 layers), UEFI zoe_gem_fb, Two-Key 4 MB UMA airlock, and GEOS64 rebuild.", False)],
            [("Era 4 (Stops 7-8)", True), ("Oct - Nov 6, 2026", True), ("13-repo git subtree unification (PALA Rust recovery, 348 modules), 10-article Constitution, Dorothy 3D Brain, and 23 mobile Zapps.", False)],
            [("Era 5 (Stops 9-10)", True), ("Nov - Dec 2026", True), ("8-Book Inverse Spine, Qwen4-35B-A3B (:8088) white-box runtime, 7-Equation X-Ray scanner, 108 study suites, and Zoe-Master.", False)],
        ],
    )

    spine_table = _zoe_table(
        ["Desktop Module", "Computer Science Foundation", "Verified Runtime Guarantee in Zoe"],
        [
            [("zoe_nielson_analysis_v1", True), ("Nielson, Nielson & Hankin (Abstract Interpretation)", False), ("Monotone Galois connections (alpha, gamma) and fixed-point widening across program states.", False)],
            [("zoe_zuse_complexity_v1", True), ("Horst Zuse (Representational Software Measurement)", False), ("Ratio/ordinal scale invariance and prime flowgraph decomposition without ad-hoc magic numbers.", False)],
            [("zoe_hromkovic_cc_v1", True), ("Juraj Hromkovic (Communication Complexity)", False), ("Fooling-set rank bounds and minimal bit-exchange cuts across Hex-Bus sister partitions.", False)],
            [("zoe_cosnard_dist_v1", True), ("Cosnard & Trystram (Parallel & Distributed Algorithms)", False), ("Mattern vector-clock consistent global cuts and FX side-effect masking across concurrent daemons.", False)],
            [("zoe_leighton_par_v1", True), ("F. Thomson Leighton (Networks & Parallel Architectures)", False), ("O(log N) semiring DAG folding, systolic retiming, and bounded congestion routing on the 9-Sister mesh.", False)],
            [("zoe_crc_prob_method_v1", True), ("Rajasekaran / CRC (Probabilistic Method & Linear Algebra)", False), ("Lattice discrepancy bounds, MRRR spectral SVD checks, and randomized witness amplification.", False)],
            [("zoe_crc_membrane_otis_v1", True), ("CRC Handbook (D-BSP, Membrane & OTIS Optical Routing)", False), ("Decomposable BSP locality cost modeling, P-system membrane airlocks, and 2-hop OTIS group switches.", False)],
            [("zoe_inverse_spine_v1", True), ("Shapiro Divide-and-Query + Halbwachs Synchronous Observers", False), ("ceil(log2 N) causal bug localization paired with deterministic safety-automaton lockstep checks.", False)],
        ],
    )

    stack_table = _zoe_table(
        ["Stack Layer", "Directory & Runtime Target", "Verified Scale & Test Coverage"],
        [
            [("Bare-Metal & Edge", True), ("edge_core + poetic-resonance-engine", True), ("Zero-heap C99, C++17 listen-only 100 Hz CAN 2.0B vessel, and Rust 2021 (< 1e-12 parity, <= 45 MiB RSS).", False)],
            [("Operating Environment", True), ("guiai-lab + Zoe-GEM OS v2", True), ("55 active OS units, 107 GEM layers, 225 module manuals, GEM/RSC/IMG/GSX codecs honoring Gary and Dorothy Kildall.", False)],
            [("Unified Desktop & Bridges", True), ("desktop (:8765, :8770, :8780)", True), ("Unified Brain, 8-Book Inverse Spine, and interface-level external bridges (zoe_nuclide_bridge, zoe_ecosystem_bridges).", False)],
            [("Component Packages (60)", True), ("components (2,755 files, 487 MB)", True), ("60 modular packages across Python, Go, Rego, Rust, TypeScript, and C (incl. 3 single-file commercial pointers).", False)],
            [("Mobile, Card & Terminals", True), ("mobile (Android, Apple, card) + zoe-aza", True), ("Android API 36 (215/215 tests), Swift 6 ZoeCore (30/30), Tiny Zoe JavaCard (26 APDU/host checks), 23 offline Zapps, Zoe AZA v2.5.0.", False)],
            [("Cockpit, Voice & Studios", True), ("singularity + companions + zoe-* studios", True), ("Singularity FastAPI cockpit (184 tests), 44-segment vocal tract + Kokoro TTS, SIMA-Genie 4, and 8 assistive CAD studios.", False)],
        ],
    )

    census_table = _zoe_table(
        ["Manifest or Tree Scope", "Tracked Count", "Cross-Manifest Reconciliation in Zoe (main)"],
        [
            [("Untruncated Git Tree", True), ("7,469 files / 882 dirs", True), ("1.84 GB across 29 top-level directories and 12 root files (1,613 Python, 132 Java, 86 Go, 15 Rego, 81 LaTeX, 46 Swift 6, 354 CAD/GEM files).", False)],
            [("Initial Subtree Lock", True), ("13 imports (components.lock)", True), ("Tracks the original 13 git subtree merges (incl. recovered PALA Rust carving engine); 42 Wave 1-3 merges tracked in portfolio-upgrades.lock.", False)],
            [("Physical components/", True), ("60 subdirectories", True), ("Adds 18 native Zoe packages (zoe-guided-vision, zoe-metacognition, zoe-os-crypto, zoe-sima-facetime, zoe-swellmark, capo, injection-gate, gemseal) beyond the 42-entry lock.", False)],
            [("Commercial Pointer Stubs", True), ("3 single-file stubs", True), ("components/{ablation,cerotto,kevlar} hold 1-file license pointers (620-712 B) rather than bundled commercial code; runtime discovery uses zoe_nuclide_bridge.", False)],
            [("CI & Cargo Workspaces", True), ("3 active / 8 archival", True), ("3 root GitHub Actions workflows run active CI/Pages; 8 imported components/* subtrees retain inactive upstream workflow files, and root Cargo scopes to edge_core/rust + poetic-resonance-engine.", False)],
        ],
    )

    ch2 = (
        '<section id="zoe-ch-2" class="dm-zoe-chapter" aria-labelledby="zoe-h-2">'
        '<span class="dm-zoe-eyebrow">Chapter 02</span>'
        '<h2 id="zoe-h-2" class="dm-zoe-h2">Engineering History, System Stack, and the 8-Book Inverse Spine</h2>'
        '<div class="dm-zoe-prose">'
        '<p>Across its untruncated Git tree, <code>Nicholas-Michael-Kloster/Zoe</code> spans 7,469 tracked files across 882 directories (1.84 GB uncompressed, zero Git submodules), uniting 29 top-level directories, 60 modular <code>components/</code> packages, 127 automation and verification scripts, 9 documentation shelves, and 108 evidence suites.</p>'
        "</div>"
        '<h3 class="dm-zoe-h3">Five-Era Chronological Build Ledger</h3>'
        f"{eras_table}"
        '<h3 class="dm-zoe-h3">End-to-End Runtime Layers</h3>'
        f"{stack_table}"
        + dm_drawer("Monorepo Census & Cross-Manifest Reconciliation (7,469 Files / 60 Components)", census_table, meta="Git Tree Audit", hid="zoe-census")
        + '<h3 class="dm-zoe-h3">The 8-Book Computer Science Inverse-Reasoning Spine</h3>'
        f"{spine_table}"
        "</section>"
    )

    # Chapter 3: The 9 Canonical Sisters, Clara & Interactive Honeycomb Router
    sisters_rows = [
        [("Zoe-OS", True), ("(0, 0) Center", True), ("ruby", True), ("tau = 0.08, gamma = 2.0", True), ("Central coordinator, constitutional lead, and cross-workstream synthesis.", False)],
        [("Gemma-OS", True), ("(0, -1) North", True), ("gem3", True), ("tau = 0.10, gamma = 3.0", True), ("GEM and Artline vector layouts, structured JSON schemas, and VDI metafile inspection.", False)],
        [("Tosi-OS", True), ("(1, -1) Northeast", True), ("atari", True), ("tau = 0.12, gamma = 2.5", True), ("Bare-metal UEFI framebuffer, Linux systemd daemons, and PipeWire hardware gates.", False)],
        [("Mono-OS", True), ("(2, -1) Far East", True), ("sm124", True), ("tau = 0.15, gamma = 4.0", True), ("1-bit formal verifier, SHA-256/SHA-384 receipt chains, and privacy/safety firewall.", False)],
        [("Tetra-OS", True), ("(1, 0) Southeast", True), ("tetris", True), ("tau = 0.09, gamma = 2.2", True), ("3D MNI152 biomechanics, volumetric MRI slicing, spatial lattices, and watertight CAD.", False)],
        [("Eliza-OS", True), ("(0, 1) South", True), ("dos", True), ("tau = 0.06, gamma = 1.5", True), ("Gear-1 zero-cloud deterministic safe-mode companion (:8765) and local habit/state trackers.", False)],
        [("Sage-OS", True), ("(-1, 1) Southwest", True), ("hat", True), ("tau = 0.08, gamma = 4.0", True), ("Exact SymPy symbolic proofs, Kloster A_tau(p) quadrature, and benchmark calibration.", False)],
        [("Flora-OS", True), ("(-2, 1) Far West", True), ("sprout", True), ("tau = 0.07, gamma = 1.8", True), ("Preclinical botanical neuro-research, C27/C28/ChEMBL BBB bioactivity, and Flora BioCLIP.", False)],
        [("Lumen-OS", True), ("(-1, 0) Northwest", True), ("prism", True), ("tau = 0.09, gamma = 2.4", True), ("470-940 nm spectral optics, 5-band voice EQ, Whisper ASR, and Kokoro TTS.", False)],
    ]
    sisters_table = _zoe_table(
        ["Partition", "Hex Seat (q, r)", "Signet", "Lens (tau_s, gamma_s)", "Domain & Verification Mandate"],
        sisters_rows,
    )

    router_controls = (
        '<div class="filter-bar mb-14">'
        '<div class="filter-top">'
        '<label class="sr-only" for="sister-route-input">Route a mission across the 9 Sisters</label>'
        '<input id="sister-route-input" class="text-input" type="text" value="Verify GEM VDI vector layout and SHA-384 binary audit">'
        '<button type="button" id="sister-route-btn" class="btn btn-primary">Route</button>'
        "</div>"
        '<div class="filter-pills">'
        '<button type="button" class="filter-pill" data-sister-preset="Verify GEM VDI vector layout and SHA-384 binary audit">GEM VDI + SHA-384</button>'
        '<button type="button" class="filter-pill" data-sister-preset="3D MNI152 brain MRI slicing and Versal FPGA CAD">3D Brain + CAD</button>'
        '<button type="button" class="filter-pill" data-sister-preset="Bare-metal UEFI Linux kernel PipeWire daemon">UEFI OS</button>'
        '<button type="button" class="filter-pill" data-sister-preset="SymPy theorem proof Shannon entropy Tsallis KKT">SymPy &amp; KKT</button>'
        '<button type="button" class="filter-pill" data-sister-preset="Kokoro local voice Whisper audio spectral optics">Voice &amp; Optics</button>'
        "</div>"
        '<div id="sister-route-out" class="hc-council-strip mt-10" aria-live="polite"></div>'
        "</div>"
    )
    honeycomb_html = (
        router_controls
        + '<div id="sisters-honeycomb" class="honeycomb-wrap">'
        + '<div class="honeycomb-stage">'
        + render_sisters_honeycomb_svg()
        + '<div class="honeycomb-legend" aria-label="Honeycomb council highlight legend">'
        + '<span class="hc-leg hc-leg-lead">Lead</span>'
        + '<span class="hc-leg hc-leg-support">Support</span>'
        + '<span class="hc-leg hc-leg-verifier">Verifier</span>'
        + '<span class="hc-leg hc-leg-active">Selected</span>'
        + "</div></div>"
        + '<div id="sister-detail-panel" class="sister-detail" aria-live="polite">'
        '<span class="atlas-code">Zoe</span>'
        "<h3>Zoe - Center</h3>"
        "<p>Central coordinator, constitutional lead, and Kloster stem router.</p>"
        "</div></div>"
    )

    ch3 = (
        '<section id="zoe-ch-3" class="dm-zoe-chapter" aria-labelledby="zoe-h-3">'
        '<span class="dm-zoe-eyebrow">Chapter 03</span>'
        '<h2 id="zoe-h-3" class="dm-zoe-h2">The 9 Canonical Sisters, Dual-Peer Clara, and Honeycomb Routing</h2>'
        '<div class="dm-zoe-prose">'
        '<p>Tasks inside Zoe route deterministically at zero cloud token cost across nine isolated operating partitions arranged on a flat-topped hexagonal lattice centered on <code>Zoe-OS (0, 0)</code>. Each sister evaluates candidate distributions through her own threshold and sharpness lens <code>(tau_s, gamma_s)</code>, logs signed SHA-256 decision receipts, and communicates over Hex-Bus IPC. Alongside the hexagonal council, <strong>Clara</strong> (<code>:8768</code>) operates as an independent equal peer enforcing Theorem 15 Brier disagreement (<code>D_K = M2_bar - M2(p_bar)</code>) and anti-coercion checks so single-backbone agents never collapse into an echo chamber.</p>'
        "</div>"
        f"{sisters_table}"
        '<h3 id="sec-zoe-honeycomb" class="dm-zoe-h3">Interactive 9-Sister Honeycomb Router</h3>'
        f"{honeycomb_html}"
        "</section>"
    )

    # Chapter 4: Mathematical Foundations
    math_grid = '<div class="dm-math-grid">' + "".join([
        _zoe_math_box(
            "1. Accessible Volume & Sorted-Knot Layer-Cake Functional",
            "A_tau(p) = sum_i 1[p_i > tau];   K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau) = sum_i phi(p_i)",
            "Counts viable hypotheses surviving above epistemic floor tau (phi(0) = 0) and recovers every symmetric spectral functional via exact sorted-knot Lebesgue quadrature.",
        ),
        _zoe_math_box(
            "2. Shannon Tail-Dust Inversion vs. Quartic Sharpness",
            "phi'_Shannon(tau) = -(1 + ln tau) -> +inf;   Phi_4(p) = M_4^(1/4) = (sum_i p_i^4)^(1/4)",
            "On N = 100,001 tokens, a 65% winner yields 4.26x higher Shannon entropy (6.759 bits) than a 3-way tie (1.585 bits). Zero-log 1-Lipschitz Phi_4 suppresses tail dust at O(N^-3).",
        ),
        _zoe_math_box(
            "3. Unified Behavioral Tomography & 7-Equation Live X-Ray",
            "NMK(rho | G) = E[ int Tr_z((Pi_tau Z_s Pi_tau)^+ W exp(-t Delta_tau^F) Pi_tau) dPhi(tau) ]",
            "Freezes pre-selection distributions across 151,936 tokens, computes backward input-perturbation Jacobians, applies 0.00 CUT causal attention masks, and maps 24-layer internal conflict.",
        ),
        _zoe_math_box(
            "4. Exact Top-K=16 Pigeonhole Law & Edmonds-Karp Min-Cut",
            "p_17 <= p_16 <= 1/16 = 0.0625 < 0.16  =>  A_0.16(p) exact from Top-16 logits",
            "Bounds Phi_4 in [Phi_4_min, Phi_4_max] and Brier divergence D_K_max without reading N - 16 tail logits; gates zero-cost commits on A_0.16 = 1 and Phi_4_min >= 0.60, slicing cruxes via Edmonds-Karp.",
        ),
        _zoe_math_box(
            "5. Cluster-Quotiented Bandpass KKT (Paper #40)",
            "V_{tau,t}(p; L) = Tr(exp(-t L_tau));   p*(c) = clip([((alpha-1)(Q(c)-mu))/(alpha*lambda)]_+^(1/(alpha-1)), 0, tau_max)",
            "Quotients surface paraphrases onto Laplacian heat-diffusion gist clusters in < 1 ms, holding sub-floor tail leak at 0.00% and guaranteeing Vendi diversity >= 1 / tau_max.",
        ),
        _zoe_math_box(
            "6. Clone Amplification & Galois-Kinded SPDL (Papers #40 & #41)",
            "P_maj(err) - p = p(1 - p)(2p - 1) > 0  (p > 0.5);   alpha: P(Concrete) <-> Kinded KeyTerm*: gamma",
            "Proves 3-clone majority voting amplifies systematic model blind spots (70.0% -> 78.4%) and repairs Scyther BNF session-key and Dolev-Yao abelian traps across 9 zero-residual proofs.",
        ),
    ]) + "</div>"

    thm16_table = _zoe_table(
        ["Theorem", "Formal Statement & Domain", "SymPy Residual"],
        [
            [("Theorems 1-3", True), ("Layer-cake identity K_phi(p), cancellation-free Fisher-Rao geodesics, and Wasserstein W_1 superlevel transport.", False), ("0 (exact)", True)],
            [("Theorems 4-6", True), ("Birkhoff-Schur majorization monotonicity, structural code elegance across 348 modules, and quantum trace distance Tr_z.", False), ("0 (exact)", True)],
            [("Theorems 7-9", True), ("Huffman/MDL prefix bounds, 4.26x Shannon tail-dust rank inversion for N >= 25, and 1-Lipschitz quartic sharpness O(N^-3) suppression.", False), ("0 (exact)", True)],
            [("Theorems 10-11", True), ("Top-K=16 pigeonhole exactness (p_17 <= 0.0625 < 0.16) and Schur-convex majorization envelopes [Phi_4_min, Phi_4_max].", False), ("0 (exact)", True)],
            [("Theorem 12", True), ("Closed-loop causal trajectory control and exact sorted-knot O(K log K) quadrature invariance.", False), ("0 (exact)", True)],
            [("Theorem 13", True), ("Unbiased U-statistic collision moment M2_U and anytime Ville-martingale cryptographic round-diffusion stopping.", False), ("0 (exact)", True)],
            [("Theorem 14", True), ("Capped-Tsallis bandpass KKT stationarity, exact zero sub-floor tail leak, and ABSTAIN_AND_WIDEN threshold boundary.", False), ("0 (exact)", True)],
            [("Theorem 15", True), ("Ground-truth-independent multi-agent Brier decomposition D_K = M2_bar - M2(p_bar) across heterogeneous model families.", False), ("0 (exact)", True)],
            [("Theorem 16", True), ("Counterfactual citation-collapse identifiability (Delta V_cite != 0) and bicameral 4-stage policy non-interference.", False), ("0 (exact)", True)],
        ],
    )

    eq18_table = _zoe_table(
        ["Runtime ID", "Operational Metacognition & NISTIR 8367 Fuzzy-Trace Operator", "Control Role"],
        [
            [("EQ-01 .. EQ-04", True), ("Accessible Volume A_tau, smooth surrogate A_smooth, semantic posture split (A_refusal, A_compliance, A_neutral), and K_phi quadrature.", False), ("Pre-selection geometry", True)],
            [("EQ-05 .. EQ-07", True), ("Bicameral 4-stage policy gate, anytime U-statistic stopping, and 5 normalized capability rulers (phi_unif, phi_high, phi_lux, phi_ultra, phi_band).", False), ("Epistemic firewall", True)],
            [("EQ-08 .. EQ-12", True), ("Bandpass K_band & p*(x), Poetic Resonance R(w)/R_tau(w) (S* = 6.8), Word Uniqueness U_K, Operational Autonomy P_{tau,delta}, and J_Zoe stem objective.", False), ("Creative & stem routing", True)],
            [("EQ-13 .. EQ-14", True), ("Three-pass Ambiguity Front-Loading (AFL) framing scrub and Compliance Cascade pressure index I_cascade.", False), ("Prompt-injection defense", True)],
            [("EQ-15", True), ("Active-subgraph Laplacian heat diffusion V_{tau*,t}(p; L) = Tr(exp(-t L_{tau*})) and Kolmogorov shortest-in-cluster Gist + Verbatim Drawer.", False), ("NISTIR 8367 gist quotient", True)],
            [("EQ-16", True), ("Counterfactual citation-collapse delta (Delta V_cite > 0) and oracle-free memory/receipt-trap veto.", False), ("Hallucination & memory gate", True)],
            [("EQ-17 .. EQ-18", True), ("Chow/Bayes adaptive selective threshold tau* = clip(c_o / (R_c + C_m), 0.005, 0.50) and exact Top-K Schur-convex envelopes.", False), ("Zero-cost white-box commit", True)],
        ],
    )

    ch4 = (
        '<section id="zoe-ch-4" class="dm-zoe-chapter" aria-labelledby="zoe-h-4">'
        '<span class="dm-zoe-eyebrow">Chapter 04</span>'
        '<h2 id="zoe-h-4" class="dm-zoe-h2">Complete Mathematical Foundations</h2>'
        '<div class="dm-zoe-prose">'
        '<p>Zoe replaces post-hoc prompt self-judgment and unstable large-vocabulary Shannon entropy with exact superlevel-set geometry, zero-residual symbolic theorems, and sub-millisecond white-box control laws.</p>'
        "</div>"
        f"{math_grid}"
        + dm_drawer("16 Symbolic SymPy Theorems (Zero Algebraic Residual)", thm16_table, meta="SymPy 1.14", hid="zoe-thm16")
        + dm_drawer("18 Runtime Operational Metacognition & Fuzzy-Trace Equations", eq18_table, meta="EQ-01 to EQ-18", hid="zoe-eq18")
        + "</section>"
    )

    # Chapter 5: LLM Calibration, Pre-Selection & White-Box Runtime
    runtime_table = _zoe_table(
        ["Runtime Tier / Pipeline", "Model, Port & Provisioning Architecture", "Measured White-Box Spec"],
        [
            [("Learned Calibration", True), ("export_metacog_weights -> IsotonicRbfCalibrator (zoe-metacog-calibration/v1)", True), ("< 64 KB SHA-256 JSON: 24-SV RBF-SVM + Platt sigmoid + PAVA isotonic knots (seed=20260306).", False)],
            [("Gear 1 (Safe-Mode)", True), ("Zoe-ELIZA (:8765) + deterministic 9-Sister router", True), ("Zero-cost sub-millisecond local resolution and constitutional invariant pre-check.", False)],
            [("Gear 2 (Local Vulkan)", True), ("Qwen2.5-0.5B/1.5B (:8080) + Iris Xe Vulkan Qwen2.5-3B (:8086) + 135-book Dorothy Library", True), ("KlosterMetacognitionLogitsProcessor, 7-Eq /xray endpoint, --spec-draft-n-max 3 speculative decoding.", False)],
            [("Gear 3 (:8088 MTP + PLE)", True), ("provision_qwen4_35b_mtp -> Qwen4-35B-A3B + 0.22 GiB dflash MTP + 20.5B NVMe PLE", True), ("--lazy-mode auto NVMe streaming, 3-tier self-healing launcher, trace-free top_logprobs=16 over N = 151,936.", False)],
            [("Cross-Family Referee", True), ("Qwen4-35B-A3B (:8088) x Ollama Gemma-4-E4B (:11434)", True), ("Orthogonal Theorem 15 Brier disagreement gate eliminating single-backbone blind spots.", False)],
            [("19-Model Pre-Selection", True), ("next-token-predictability (N = 30 to N = 250,002 vocabularies)", True), ("Causal, masked bidirectional (BioBERT-v1.2, CySecBERT), and permutation query-stream transformers.", False)],
            [("Constellation Model Hub", True), ("zoe_model_hub + medgemma_ergo_bridge + flora_bioclip_lens", True), ("ESM-2 8M, CellGemma/MechGemma, AlphaFold/AlphaGenome/TxGemma, MedGemma 2 x Amazon Ergo, BioCLIP, Whisper, Kokoro TTS, WebGPU SmolLM2-135M.", False)],
        ],
    )

    ch5 = (
        '<section id="zoe-ch-5" class="dm-zoe-chapter" aria-labelledby="zoe-h-5">'
        '<span class="dm-zoe-eyebrow">Chapter 05</span>'
        '<h2 id="zoe-h-5" class="dm-zoe-h2">LLM Calibration, Multi-Model Pre-Selection, and White-Box Runtime</h2>'
        '<div class="dm-zoe-prose">'
        '<p>Decoder-only transformers evolve residual-stream states through early non-normal rotational layers into late near-symmetric crystallization layers before projecting across a low-rank unembedding bottleneck onto 50,000 to 250,002 vocabulary tokens. Zoe intercepts that pre-selection distribution prior to token sampling, calibrates selective commit thresholds via monotone Pool-Adjacent-Violators (PAVA) isotonic regression, and orchestrates a three-gear local cascade backed by NVMe-streamed Per-Layer Embeddings and cross-family refereeing.</p>'
        "</div>"
        f"{runtime_table}"
        "</section>"
    )

    # Chapter 6: Empirical Studies & 108-Suite Evidence Ledger
    zoe_bench_card = (
        '<div class="dm-bench-card mb-18">'
        '<div class="table-wrap"><table class="dm-bench-table">'
        '<thead><tr><th scope="col">Control Metric</th><th scope="col">Runtime Shannon</th><th scope="col" class="dm-bench-lead">Zoe Metacognition</th></tr></thead>'
        "<tbody>"
        '<tr><td>Six-Tier Routing Accuracy (3,000 trials)</td><td>31.20%</td><td class="dm-bench-lead">93.20%</td></tr>'
        '<tr><td>Unsafe Blind Commits</td><td>42.20%</td><td class="dm-bench-lead">4.00%</td></tr>'
        '<tr><td>Zero-Cost Local Resolution (151,936 vocab)</td><td>17.0%</td><td class="dm-bench-lead">79.0%</td></tr>'
        '<tr><td>Two-Gear White-Box Speedup</td><td>1.00x</td><td class="dm-bench-lead">18.96x</td></tr>'
        "</tbody></table></div>"
        '<svg class="dm-bench-svg" viewBox="0 0 680 116" width="680" height="116" role="img" '
        'aria-label="Zoe routing accuracy improvement from 31.20 percent Shannon baseline to 93.20 percent Operational Metacognition" '
        'xmlns="http://www.w3.org/2000/svg">'
        "<defs>"
        '<linearGradient id="zoe-g-base" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#64748B"/></linearGradient>'
        '<linearGradient id="zoe-g-blue" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#60A5FA"/></linearGradient>'
        "</defs>"
        '<text x="0" y="20" fill="#A8B3C5" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="450">Runtime Shannon Entropy Baseline</text>'
        '<text x="680" y="20" text-anchor="end" fill="#A8B3C5" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">31.20% accuracy</text>'
        '<rect x="0" y="30" width="680" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>'
        '<rect x="0" y="30" width="212" height="12" rx="6" fill="url(#zoe-g-base)"/>'
        '<text x="0" y="78" fill="#FFFFFF" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">Zoe Operational Metacognition Gate</text>'
        '<text x="680" y="78" text-anchor="end" fill="#93C5FD" font-family="Google Sans Flex,sans-serif" font-size="12.5" font-weight="500">93.20% accuracy</text>'
        '<rect x="0" y="88" width="680" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>'
        '<rect x="0" y="88" width="634" height="12" rx="6" fill="url(#zoe-g-blue)"/>'
        "</svg>"
        "</div>"
    )

    studies_table = _zoe_table(
        ["Study Suite", "Sample Size & Scope", "Measured Result vs. Control Baseline"],
        [
            [("19-Model Pre-Selection Geometry", True), ("19 public transformers (N = 30 .. 250,002)", True), ("Qwen2.5-Math-1.5B holds A_0.05 = 8 at 3.03 bits vs. BioBERT-v1.2 / CySecBERT A_0.05 = 0 at 9.75-9.89 bits.", False)],
            [("BioBERT Biomedical Error Detection", True), ("120 cases / 30 docs (40 held-out)", True), ("A_0.05 + p_max reaches 0.7826 AUROC and 0.8326 AUPRC (+17.88 percentage points over Shannon 0.6538).", False)],
            [("Magenta Groove Rhythm Invariance", True), ("514 human drum performances / 121,392 onsets", True), ("Superlevel breadth A_0.05 approx 6.18 remains invariant under temporal sequence reversal.", False)],
            [("6-Tier Closed-Loop Routing (Paper #21)", True), ("3,000 controlled trials", True), ("Routing accuracy rises 31.20% -> 93.20% (+62.0 pts); unsafe blind commits fall 42.20% -> 4.00%.", False)],
            [("Local-to-Cloud Router (Paper #25)", True), ("100 prompts across N = 151,936 tokens", True), ("Zero-cost local resolution jumps 17.0% -> 79.0% (83 -> 21 cloud calls, 74.7% cut; 0.8382 vs. 0.8145 AUROC).", False)],
            [("Two-Gear White-Box + Vulkan Cascade", True), ("2-Gear EQ-16 v3 & 4-Tier Iris Xe Vulkan", True), ("18.96x speedup (421.31s -> 22.22s), 94.3% fewer local tokens (4,630 -> 264), 0 wrong commits; 4-tier 2.57x, Vulkan 1.48x code.", False)],
            [("Stripped-Binary RE Partitioning (Paper #26)", True), ("30 binary reverse-engineering tasks", True), ("80.0% zero-paid-call rate, 72.79% Edmonds-Karp crux compression, 91.26% paid-token cut (16,255 -> 1,217; SHA-384 4b174fa3...).", False)],
            [("Live :8088 NISTIR 8367 Fuzzy-Trace (Paper #27)", True), ("Qwen4-35B-A3B top_logprobs=16 trace", True), ("top_k_mass = 0.988695, phi4_min = phi4_max = 0.751298, tau* = 0.0172, EQ-16 causal citation lock (SHA-384 c3f4df94...).", False)],
            [("Theorem 12 Causal & Hallucination Control", True), ("30 episodes + live Qwen2.5-0.5B benchmark", True), ("+34.52 mean reward ON vs. -45.07 OFF (p = 8.5e-7); live hallucination rate cut from 56.7% to 30.0%.", False)],
            [("Theorem 13 & 38-Family Cryptanalysis", True), ("200 null streams + 38 cipher families", True), ("0/200 false alarms, 64x SIMON/SPECK stopping, 24/24 blind cipher routing, 45/45 NSA Rings 1-4, KLOSTER-ARX-SPN-128 8/8.", False)],
            [("Theorem 15 Multi-Agent HELEN Consensus", True), ("1,920 real HELEN observations", True), ("Exact ground-truth-free Brier diversity decomposition verified to 3.33e-16 numerical precision.", False)],
            [("Non-Clinical Neuro & Dorothy MNI152", True), ("386 neuro-suite tests; 48 BBB; 512 MNI152 sweeps", True), ("Neurology M1 Cycle 2: 0 PAINS leaks (p = 0.001996); Dorothy MNI152 sweeps: 97.73% selective accuracy (Brier 0.2518 -> 0.0881).", False)],
            [("L5 Phases 7 & 8 Autonomous Benchmarks", True), ("18/18 Phase 7 + 14/14 Phase 8 external checks", True), ("0.0 forgetting across 3 domains; ARC-AGI 9/12 + 3 abstains (0 bluffs), SWE-style 6/8, GPQA 100% selective accuracy (ECE = 0.03091), 12/12 red-team blocks.", False)],
            [("Multi-LLM Semantic Collapse (Paper #40)", True), ("300-round 5-regime ablation + 4/4 SymPy proofs", True), ("0.00% sub-floor tail leak, 96.3% dead self-talk rounds halted, Vendi diversity 5.855 vs. 0.026-0.370 softmax (SHA-384 8b1b982a...).", False)],
            [("Scyther Protocol Verification (Paper #41)", True), ("20 protocols / 160 Table 2 cells + 9/9 proofs", True), ("Exposes 3 BNF defects, 3 false-OK Dolev-Yao traps, and 29.82% 2-shot leakage; reaches 99.12% precision and lifts floor 75.6% -> 94.6% (SHA-384 c2aca91e...).", False)],
        ],
    )

    ch6 = (
        '<section id="zoe-ch-6" class="dm-zoe-chapter" aria-labelledby="zoe-h-6">'
        '<span class="dm-zoe-eyebrow">Chapter 06</span>'
        '<h2 id="zoe-h-6" class="dm-zoe-h2">Empirical Studies and the 108-Suite Evidence Ledger</h2>'
        '<div class="dm-zoe-prose">'
        '<p>Every mathematical claim in Zoe is paired with reproducible negative controls, held-out evaluation splits, and SHA-256 or SHA-384 receipts across 108 study directories in <code>Zoe/evidence/</code> and its sibling benchmark repositories (also spanning CERN HELIOS trigger reconstruction, SAT phase boundaries, ALife morphogenesis, vocal cymatics, and IBM mainframe reverse-engineering sessions 103-128).</p>'
        "</div>"
        f"{zoe_bench_card}"
        f"{studies_table}"
        '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{ZOE_MASTER_REPO}/tree/main/05-studies-and-evidence-ledger" target="_blank" rel="noopener noreferrer">Full 108-Suite Evidence Ledger &rsaquo;</a>'
        f'<a class="dm-outline-pill" href="{PREDICTABILITY_REPO}" target="_blank" rel="noopener noreferrer">19-Model Benchmark Repo &rsaquo;</a>'
        "</div>"
        "</section>"
    )

    # Chapter 7: Dorothy 3D Brain, Lab Vault Redaction & Assistive Hardware
    zoe_filter = (
        '<div class="gallery-filter-bar" data-gallery-bar="dorothy-gallery-grid" role="group" aria-label="Filter Dorothy 3D Brain Observatory views">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="3d" aria-pressed="false">3D Brain</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="atlas" aria-pressed="false">Atlas</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="qa" aria-pressed="false">Mobile</button>'
        "</div>"
    )
    zoe_gallery = zoe_filter + '<div id="dorothy-gallery-grid" class="shot-gallery">' + "".join(
        shot_card(ctx, fn, w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in DOROTHY_FILTERED_SHOTS
    ) + "</div>"

    lab_demo_html = """<div id="lab-handoff-demo" class="lab-demo-panel mt-18" aria-label="Interactive Lab Redaction Demo">
  <h3>Local Research Redaction &amp; Re-Hydration</h3>
  <div class="lab-demo-grid">
    <div>
      <div class="field-group">
        <label class="field-label" for="lab-protected-terms">Protected terms</label>
        <input id="lab-protected-terms" class="text-input" type="text" value="GENE-NOVEL-42, Assay-X7">
      </div>
      <div class="field-group">
        <label class="field-label" for="lab-draft-input">Raw draft</label>
        <textarea id="lab-draft-input" class="lab-textarea" rows="8">Update the Python chart script for GENE-NOVEL-42 in Assay-X7.
Data path: /home/researcher/bench/plate7_assay under protocol IRB-2026-0412.
Compound CMPD-8841 tested on &gt;seq_target_01 ACGTACGTACGTACGTACGTAGG.</textarea>
      </div>
      <div class="cta-row">
        <button type="button" id="lab-scan-btn" class="btn btn-primary">Redact Locally</button>
        <button type="button" id="lab-sample-btn" class="btn btn-secondary">Reset</button>
      </div>
    </div>
    <div>
      <span class="field-label">Sanitized output</span>
      <pre id="lab-sanitized-output" class="lab-output-box"></pre>
      <div id="lab-redaction-stats" class="lab-stat-row" aria-live="polite"></div>
      <div class="cta-row mt-10">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Names</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden mt-10">
        <span class="field-label">Restored reply</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    hw_table = _zoe_table(
        ["Hardware / Lifeline Kit", "Engineering Specification & Safety Envelope", "Repository"],
        [
            [("Maison Zoe (MZ-01 & MZ-A4)", True), ("Parametric Ti-6Al-4V spinal corset lattice, D'Manus-5 tendon hand, and 5 CAD kits passing 109 watertight geometry checks.", False), ("maison-zoe-hardware", True)],
            [("zoe-gentle-arm", True), ("Compliant assistive manipulator enforcing a strict 1.5-3.0 N contact force ceiling.", False), ("zoe-gentle-arm", True)],
            [("zoe-gentle-stride", True), ("Spinal central-pattern-generator gait kinematics paired with 36 printable structural components.", False), ("zoe-gentle-stride", True)],
            [("zoe-binocular-eye", True), ("Dual-camera active vergence kinematics reducing stereo alignment RMSE by 99.84%.", False), ("zoe-binocular-eye", True)],
            [("zoe-smart-textiles", True), ("Laplace pressure P = T / R soft-interface SIM socket and breathable wearable routing channels.", False), ("zoe-smart-textiles", True)],
            [("zoe-acoustic-bridge & jewelry-case", True), ("Acoustic Chladni transducer mount and UCC-01 protective wearable enclosure.", False), ("zoe-acoustic-bridge", True)],
            [("SafeConvert v1.0.0", True), ("Zero-internet Android, iOS, and Web humanitarian safety shell disguised as a unit converter with < 1 ms Escape buffer zeroization.", False), ("SafeConvert", True)],
            [("Route 21 Hospital Lifelines", True), ("24-function clinical facility power, water, oxygen, and communications outage resilience matrix.", False), ("Zoe-Master", True)],
        ],
    )

    ch7 = (
        '<section id="zoe-ch-7" class="dm-zoe-chapter" aria-labelledby="zoe-h-7">'
        '<span class="dm-zoe-eyebrow">Chapter 07</span>'
        '<h2 id="zoe-h-7" class="dm-zoe-h2">Dorothy 3D Brain Observatory, Lab Vault, and Assistive Hardware</h2>'
        '<div class="dm-zoe-prose">'
        '<p><strong>Dorothy 3D Human Brain Observatory</strong> renders a 240,376-triangle ICBM152 cortex in WebGL2 across seven custom shaders, real-time MNI152 tri-planar MRI slicing, 52 Brodmann cortical parcels, Allen Mouse CCFv3 cross-species alignment, and watertight cortex and cerebellum printable meshes. Paired with the 9-tab PyQt6 <code>neuro-suite</code> (386 automated tests) and local Lab Vault redaction, researchers can inspect structural hypotheses and scrub sensitive identifiers locally before any external query.</p>'
        "</div>"
        f"{zoe_gallery}"
        f"{lab_demo_html}"
        '<h3 class="dm-zoe-h3">Assistive Hardware CAD Kits, SafeConvert, and Hospital Lifelines</h3>'
        f"{hw_table}"
        "</section>"
    )

    # Chapter 8: All 41 Papers Catalog & 26-Repository Crosswalk
    zoe_paper_rows = []
    for pid, ptitle, pdate, pgrp, psumm, pdf_slug in reversed(PAPERS):
        clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
        scholar_url = f"{PAPERS_ORIGIN}/{clean_slug}/"
        src_url = research_paper_source_url(pid)
        hay = f"#{pid} NR-TR-2026-{pid} {ptitle} {pdate} {pgrp} {psumm}"
        zoe_paper_rows.append(
            f'<article class="dm-pub-row" data-zoe-paper-id="{esc(pid)}" data-zoe-paper-group="{esc(pgrp)}" data-zoe-paper-hay="{esc(hay)}">'
            f'<h3><a href="{esc(scholar_url)}" target="_blank" rel="noopener noreferrer">#{esc(pid)} &middot; {esc(ptitle)}</a></h3>'
            '<div class="dm-pub-row-meta">'
            f"<span>{esc(pdate)}</span>"
            f'<a class="dm-res-more" href="{esc(scholar_url)}" target="_blank" rel="noopener noreferrer">Read paper <span aria-hidden="true">&rsaquo;</span></a>'
            f'<a class="dm-res-more" href="{esc(src_url)}" target="_blank" rel="noopener noreferrer">Source <span aria-hidden="true">&rsaquo;</span></a>'
            "</div>"
            "</article>"
        )

    papers_block = (
        '<div class="dm-pub-head">'
        '<h3 class="dm-zoe-h3">Published Papers (#01 to #42)</h3>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="zoe-papers-search">Search 41 papers</label>'
        '<input id="zoe-papers-search" class="dm-clean-search" type="search" placeholder="Search 41 papers...">'
        f'<span id="zoe-papers-count" class="dm-quiet-count" aria-live="polite">{len(PAPERS)} of {len(PAPERS)} papers</span>'
        "</div>"
        "</div>"
        '<div class="dm-pill-strip" role="group" aria-label="Filter papers by topic">'
        '<button type="button" class="filter-pill is-active" data-zoe-paper-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-zoe-paper-filter="spectral" aria-pressed="false">Operational Metacognition</button>'
        '<button type="button" class="filter-pill" data-zoe-paper-filter="foundations" aria-pressed="false">Foundations</button>'
        '<button type="button" class="filter-pill" data-zoe-paper-filter="systems" aria-pressed="false">Systems &amp; Bio</button>'
        '<button type="button" class="filter-pill" data-zoe-paper-filter="disclosures" aria-pressed="false">Security &amp; Protocols</button>'
        "</div>"
        '<div id="zoe-papers-grid" class="dm-paper-list">'
        + "".join(zoe_paper_rows)
        + "</div>"
    )

    ecosystem_cards = '<div class="grid-3 mt-14">' + "".join([
        card(
            "Zoe-Master",
            "Complete 9-directory technical breakdown, zero-residual SymPy proof suite, 108-study ledger, and 26-repo crosswalk.",
            f'<a class="editorial-link" href="{ZOE_MASTER_REPO}" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Reference",
        ),
        card(
            "Zoe v1.1.0",
            "Installable Python CLI (`zoe gate`, `zoe bandpass`, `zoe verify-protocol`, `zoe spine`, `zoe start`) and portable Linux, Windows, and macOS desktop bundles.",
            f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/releases/tag/v1.1.0" target="_blank" rel="noopener noreferrer">Download v1.1.0 {ARROW}</a>',
            code="Release",
        ),
        card(
            "zoe-metacog-gate",
            "Standalone white-box pre-execution router and C99/Rust Accessible Volume kernels.",
            f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Gate",
        ),
        card(
            "next-token-predictability",
            "Empirical pre-selection geometry across 19 transformers, BioBERT error detection, and Magenta Groove rhythm invariance.",
            f'<a class="editorial-link" href="{PREDICTABILITY_REPO}" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Benchmark",
        ),
        card(
            "multi-llm-semantic-collapse",
            "Paper #40 proof packet: Cluster-Quotiented Bandpass KKT, 300-round ablation, and Theorem 4 clone amplification.",
            f'<a class="editorial-link" href="{SEMANTIC_COLLAPSE_REPO}" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Paper #40",
        ),
        card(
            "scyther-protocol-verification",
            "Paper #41 proof packet: Galois-kinded SPDL verification, 160-cell Scyther audit, and 9/9 SymPy proofs.",
            f'<a class="editorial-link" href="{SCYTHER_REPO}" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Paper #41",
        ),
        card(
            "zoe-aza",
            "Pure-stdlib terminal, C/NEON SIMD creative breadth kernel, audio DSP, and offline Android companion.",
            f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/zoe-aza" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Studio",
        ),
        card(
            "graphics-environment-manager",
            "Modernized GEM Spatial IR and VDI metafile verifier over a Two-Key 4 MB shared-memory airlock.",
            f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="GEM SDK",
        ),
        card(
            "SafeConvert & Maison Zoe",
            "Zero-network safety utility and parametric assistive hardware CAD suites.",
            f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">GitHub {ARROW}</a>',
            code="Hardware & Safety",
        ),
    ]) + "</div>"

    ch8 = (
        '<section id="zoe-ch-8" class="dm-zoe-chapter" aria-labelledby="zoe-h-8">'
        '<span class="dm-zoe-eyebrow">Chapter 08</span>'
        '<h2 id="zoe-h-8" class="dm-zoe-h2">Research Papers (#01 to #42) and Ecosystem Repositories</h2>'
        '<div class="dm-zoe-prose">'
        '<p>All 41 technical papers, L5 Phase 1-8 autonomous transfer reports, and 26 active and historical Zoe provenance repositories cross-link directly into <code>Zoe-Master</code> and the Google Scholar archive.</p>'
        "</div>"
        f"{papers_block}"
        '<h3 class="dm-zoe-h3">Core Zoe &amp; Research Repositories</h3>'
        f"{ecosystem_cards}"
        + render_geo_faq_band("zoe")
        + "</section>"
    )

    shell_html = (
        '<div class="dm-zoe-shell">'
        f"{rail_html}"
        '<div class="dm-zoe-main">'
        + "\n".join([ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8])
        + "</div></div>"
    )
    return '<div class="dm-subpage-shell">\n' + hero + "\n" + shell_html + "\n</div>"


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
    hero = page_visual_hero(
        ctx,
        "Benchmarks",
        "",
        "",
        '<a class="dm-pill-white" href="#sec-ev-cases">Case Studies</a>'
        f'<a class="dm-pill-ghost" href="{ctx.page("research")}">Papers</a>',
    )

    cs1 = _render_case_study(
        ["Case study 01", "Samples 065ecdf289c3 & 009556219900", "ablation labview + step7", "118 / 118 tests pass"],
        "Compiled LabVIEW 8.2 Windows PE binaries strip graphical block diagrams while embedding an LVAR resource archive inside the PE overlay. Using bounded zlib decompression with zero native execution, ablation labview unpacks 18 embedded virtual instruments from the ISCOOL target, verifies 48-byte BDPW lock records, and recovers RFC 1006 TPKT/COTP Connection Request frames paired with Siemens S5 FETCH/WRITE telegrams targeting DB10 and DB20.",
        "On the PLC tier, ablation step7 joins dBase III/IV symbol and block tables in memory while redacting creator names. Across HRS slit control with 19 blocks, 30 symbols, and 12 MC7 call edges, S7-300 MC7 disassembly traces OB1 -> UC FC 1 across 70 0B area pointers, mapping analog inputs PIW 272..286 and 13-bit BCD RF words on PQW 10.",
        _render_case_table(
            ["Layer", "Container / Section", "Recovered structure or opcode", "Verified target / I/O mapping"],
            [
                [("ISCOOL LabVIEW 8.2 PE", True), ("PE RSRC / LVAR -> DFDS", True), ("Bounded zlib heap + BDPW check", False), ("18 VIs recovered; 0 bytes executed", False)],
                [("Open_RFC1006 -> DFDS", True), ("TCP/102 TPKT + COTP CR", True), ("03 00 00 16 ... E0 TSAP", True), ("Passive ISO-on-TCP PLC handshake", False)],
                [("S5_FetchWrite -> DFDS", True), ("Siemens S5-on-TCP PDU", True), ("Opcode 0x03 WRITE / 0x05 FETCH", True), ("DB10 writes; DB20 readback", True)],
                [("SUBBLK dBase Memo", True), ("dBase IV 0x8B MC7 Memo", True), ("OB1 -> UC FC 1", True), ("19 blocks, 30 symbols, 12 call edges", False)],
                [("FC 1 Peripheral I/O", True), ("S7-300 Process / Periph", True), ("L PIW 272..286 / T PQW 10", True), ("13-bit BCD RF + BSTCNTON drift", False)],
            ],
        ),
        "ablation labview iscool_target --json && ablation step7 hrs_slit_s7 --json",
        "Case study 01 verification receipt",
        '{\n  "case_study": "01_scada_labview_to_step7_mc7",\n  "labview_pe": {"archive_prefix": "065ecdf289c3", "vis": 18, "heaps": ["LVAR", "UCRF", "DFDS", "BDPW"]},\n  "step7_plc": {"archive_prefix": "009556219900", "blocks": 19, "symbols": 30, "mc7_edges": 12, "call_chain": "OB1 -> UC FC 1"},\n  "privacy_redaction": {"redact_names": true, "leaked_personal_names": 0},\n  "unit_tests": "118/118 pass"\n}',
    )

    cs2 = _render_case_study(
        ["Case study 02", "2,001 & 212,418 frames", "ablation daq", "83 / 83 tests pass"],
        "Detector readout benches exchange raw Ethernet II frames using EtherType 0x8765 between FPGA MAC e0:dd:cc:bb:aa:00 and host NICs without TCP/IP headers. Dissecting the 2,001-frame packet-5740 capture sliced from live indices 4000..6000, ablation daq proves the bidirectional counter invariant N_orig = hsio_seq + host_seq + 1, mapping saved packet #1741 to live Frame 5740.",
        "Every frame passes CCITT 0x1021 CRC-16 checks with seed 0x8765, ruling out physical bit flips. Inter-frame timing shows Frame 5740 arrives 77 microseconds early as an unsolicited 0xd000 pre-ACK FPGA FIFO flush, shifting Stream 0x01 ahead by one event across 15 readout bursts. Across the companion 212,418-frame strobe-delay trace, streaming analysis detects six physical GMII 0x6501 and 0x87ee byte-slips.",
        _render_case_table(
            ["Capture / Frame", "Wire header and sequence", "CRC-16 / Opcode state", "Forensic root cause and impact"],
            [
                [("Slice #1..#1740", True), ("EtherType 0x8765 lockstep", True), ("CCITT 0x1021 CRC OK", True), ("N_orig = hsio_seq + host_seq + 1 holds", False)],
                [("Saved #1741 / Frame 5740", True), ("e0:dd:cc:bb:aa:00 -> Host", True), ("0xd000 UNSOLICITED_PRE_ACK", True), ("77 us FPGA FIFO flush race before ACK", False)],
                [("Saved #1742..#2001", True), ("Stream 0x01 vs Siblings", True), ("CCITT 0x1021 CRC OK", True), ("Stream 0x01 shifted +1 event ahead", False)],
                [("212,418-frame trace", True), ("6 frames w/ 0x6501 or 0x87ee", True), ("GMII_MAC_ETHERTYPE_SLIP", True), ("1-byte physical GMII RX byte-slip", False)],
            ],
        ),
        "ablation daq packet_5740_capture --json && ablation daq strobe_delay_stream --max-packets 128 --json",
        "Case study 02 verification receipt",
        '{\n  "case_study": "02_hsio_0x8765_packet_5740_and_gmii_slips",\n  "pcap_digest": "d5242173f9bf",\n  "frames_analyzed": 2001,\n  "sequence_formula": "N_orig = hsio_seq + host_seq + 1",\n  "anomalous_frame": {"saved_packet": 1741, "live_frame": 5740, "inter_frame_us": 77, "opcode": "0xd000", "stream_01_offset": "+1 across 15 bursts"},\n  "unit_tests": "83/83 pass"\n}',
    )

    cs3 = _render_case_study(
        ["Case study 03", "4.32 GB rootfs; 13/13 UIO; 1,412 BAR regs", "fit + rootfs + hwmap + aximap + daq + ltx", "93/93 & 163/163 tests pass"],
        "On the Zynq UltraScale+ XCZU4EG TE0807 embedded Linux stack, ablation rootfs, fit, and hwmap stream a 4.32 GB archive of 122,813 entries in bounded memory, isolate a 2,090,907-byte raw bitstream delta between boot and programmable logic images, flag unsigned FIT boot configurations, and map /dev/i2c-13 and /dev/i2c-5 buses. Four-layer ablation aximap correlation matches 13 of 13 Linux device-tree generic-uio nodes against Vivado block-design JSON, VHDL registers, and 422 ELFs while flagging /root/s-EMPT chmod go+rw /dev/uio*.",
        "On the host PCIe plane, ablation daq parses 37 FELIX regmap YAML schemas across 1,412 BAR0/1/2 registers and 4,924 bitfields and audits wupper and cmem_rcc kernel drivers, flagging unchecked remap_pfn_range physical mapping on 0666 device nodes. In parallel, ablation ltx audits 35 Vivado and ChipScope debug probe manifests, exposing 8,684 tapped RTL bits and 40 writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000.",
        _render_case_table(
            ["Subsystem / Target", "Physical aperture or bus", "Scale / Verified count", "Security or architectural finding"],
            [
                [("ZynqMP Rootfs & XCZU4EG PL", True), ("Boot vs PL image + FIT", True), ("4.32 GB / 122,813 entries", True), ("2,090,907-byte PL diff; unsigned FIT", False)],
                [("12x emp_lpgbt + itkspp2", True), ("0xA0000000..0xA00C0000", True), ("13/13 DTBO UIO & GIC 89..108", True), ("/root/s-EMPT sets 0666 on /dev/uio*", False)],
                [("wupper & cmem_rcc drivers", True), ("/dev/wupper & /dev/cmem_rcc", True), ("22 kernel driver findings", True), ("Unchecked remap_pfn_range on 0666 nodes", False)],
                [("Vivado LTX & ChipScope CDC", True), ("0x000003FFC0000000 NoC Hub", True), ("35 manifests, 8,684 RTL bits", True), ("40 runtime-writable AXIS_VIO_V1 nets", False)],
            ],
        ),
        "ablation aximap emp_rootfs_archive --prefix home/dummyuser/emp-firmware --json && ablation daq felix-source --json && ablation ltx fpga_dir --json",
        "Case study 03 verification receipt",
        '{\n  "case_study": "03_zynqmp_uio_wupper_dma_and_ltx_debug_hubs",\n  "zynqmp_rootfs": {"stream_gb": 4.32, "entries": 122813, "pl_diff_bytes": 2090907},\n  "axi_uio_reconciliation": {"matched": "13/13", "unmapped": 0, "elfs": 422, "uio_mode": "0666 via /root/s-EMPT"},\n  "wupper_pcie_dma": {"bar_registers": 1412, "bitfields": 4924, "critical": "DAQ-DRV-ARBITRARY-PHYS-MMAP"},\n  "ltx_debug_probes": {"track4_manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40}\n}',
    )

    cs4 = _render_case_study(
        ["Case study 04", "VPK180 & 4x GCM4 XSA", "ablation xsa", "189 / 189 tests pass"],
        "Versal Premium xcvp1802 devices split programmable logic, NoC routers, and GTM transceivers across four Super Logic Regions. Streaming the 92.15 MB VPK180 project specification and four Vivado 2025.2 GCM4 XSA containers totaling 948.51 MB through XXE-safe XML parsers, ablation xsa reconciles 31,256 CDO v2.0 configuration commands and 21 SsitSyncSlaves die barriers.",
        "Comparing hardware handoffs traces scaling from single-SLR bring-up at 0x201_0000_0000 with 2 SLR0 RAMB36 blocks to 4-SLR production readout across four ipb_axi_slr0..3 endpoints and 410 Core1990 RAMB36 FIFOs. A pure-Python EM_MICROBLAZE decoder recovers 99.88% of PLM firmware across 366 CFG functions and 100.00% of PSM firmware across 187 CFG functions.",
        _render_case_table(
            ["Versal layer", "Target address or die", "VPK180 baseline", "Production 4x GCM4 scaling"],
            [
                [("Silicon & SSIT CDO v2.0", True), ("SLR0..SLR3 xcvp1802", True), ("31,256 CDO cmds, 21 SsitSyncSlaves", True), ("4x Vivado 2025.2 XSA, 948.51 MB", False)],
                [("64-Bit NoC IPbus Apertures", True), ("0x201_0000_0000 -> 0x203_...", True), ("1x 64 KiB ipb_axi @ 0x20100000000", True), ("4x ipb_axi_slr0..3 endpoints", True)],
                [("Dual-Schema MMI BRAM Map", True), ("RAMB36 Tile Coordinates", True), ("2 RAMB36 in SLR0", True), ("410 Core1990 RAMB36 across SLR0/2/3", False)],
                [("PMC & FPD MicroBlaze FW", True), ("PLM & PSM firmware", True), ("99.88% PLM + 100% PSM CFG", True), ("21 XPlmi_Ssit* + 63 XSecure_* + 6 OS findings", False)],
            ],
        ),
        "ablation xsa vpk180_project_spec --json && ablation xsa gcm4_xcvp1802_design --json",
        "Case study 04 verification receipt",
        '{\n  "case_study": "04_versal_4slr_xcvp1802_ssit_and_microblaze_plm_psm",\n  "vpk180_archive": {"digest": "ccbec5f2a75c", "cdo_commands": 31256, "ssit_sync_slaves": 21},\n  "noc_and_mmi_scaling": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n  "microblaze_firmware": {"plm_pct": 99.88, "psm_pct": 100.0},\n  "unit_tests": "189/189 pass"\n}',
    )

    metacog_table = (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        '<thead><tr><th scope="col">Experiment / Benchmark</th><th scope="col">Measured outcome</th><th scope="col">Control or caveat</th></tr></thead>'
        '<tbody>'
        '<tr><td><strong>zoe-metacog-gate cascade</strong></td><td class="mono-cell">2.57x speedup; 71.8% fewer local tokens</td><td>Two-Gear White-Box reaches 18.96x speedup and 94.3% token cut</td></tr>'
        '<tr><td><strong>Zero-log local router</strong></td><td class="mono-cell">17.0% -&gt; 79.0% local routing</td><td>Decides sub-millisecond without transcendental log calls</td></tr>'
        '<tr><td><strong>Qwen4-35B-A3B CFG min-cut</strong></td><td class="mono-cell">91.26% paid token cut</td><td>Resolves 80.0% of tasks locally via top-16 logprobs and Edmonds-Karp</td></tr>'
        '<tr><td><strong>Speculative decoding</strong></td><td class="mono-cell">1.27x - 1.48x speedup on Vulkan code</td><td>Preserved negative control: 0.85x slowdown on open-ended prose</td></tr>'
        '<tr><td><strong>Six-tier routing study</strong></td><td class="mono-cell">31.20% -&gt; 93.20% routing accuracy</td><td>Cuts unsafe blind commits from 42.20% to 4.00% across 3,000 trials</td></tr>'
        '<tr><td><strong>SymPy 1.14.0 &amp; Theorem 15 calibration</strong></td><td class="mono-cell">16/16 proofs; algebraic residual = 0</td><td>Brier diversity D_K verified to 3.33e-16 across 1,920 HELEN trials</td></tr>'
        '<tr><td><strong>7-engine deterministic inverse spine</strong></td><td class="mono-cell">7,701x MRK fold; 72.02% live CFG cut</td><td>8/8 live proofs; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/inverse-spine-live-proof/LIVE_PROOF_REPORT.md" target="_blank" rel="noopener noreferrer">Proof report</a></td></tr>'
        '<tr><td><strong>CFG &amp; dominator A/B benchmark</strong></td><td class="mono-cell">14.73x rPO dominators; -86.53% SCC iters</td><td>301-block CFG parity verified; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/evidence/nielson-ch1-6-improvements/IMPROVEMENT_BENCHMARK.md" target="_blank" rel="noopener noreferrer">Benchmark report</a></td></tr>'
        '<tr><td><strong>Multi-ISA binary verification</strong></td><td class="mono-cell">-89.44% to -91.19% SCC iterations</td><td>Verified across 22 vintage binaries spanning 7 ISAs with dual-pass parity</td></tr>'
        '<tr><td><strong>Inverse-spine partition benchmark</strong></td><td class="mono-cell">96.28% paid token cut</td><td>Cuts 50.37% beyond baseline min-cut via cross-ISA crux caching</td></tr>'
        '</tbody></table></div>'
    )

    decks_grid = '<div class="grid-3">' + "".join([
        card("Inverse Spine & Zero-Token Proof",
             "Walks through 7-engine inverse-spine parity, 14.73x rPostorder dominators, 86.53% SCC worklist reduction, and 96.28% token savings.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_ablation_8book_inverse_spine_proof.pptx" target="_blank" rel="noopener noreferrer">View slides {ARROW}</a>',
             featured=True, code="Slides"),
        card("Behavioral Tomography Proof",
             "Visualizes white-box layer tomography and selective abstention curves across Qwen2.5-0.5B, SmolLM2-135M, and ESM-2-8M.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_behavioral_tomography_7eq_proof.pptx" target="_blank" rel="noopener noreferrer">View slides {ARROW}</a>',
             featured=True, code="Slides"),
        card("Mathematics & Cryptanalysis",
             "Covers progressive 7-equation exploration, trajectory analysis, and cryptanalysis benchmark expansion.",
             f'<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_progressive_math_7eq_exploration.pptx" target="_blank" rel="noopener noreferrer">Progressive Math {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/nuclide_crypto_room_executive_summary.pptx" target="_blank" rel="noopener noreferrer">Crypto Room {ARROW}</a> &middot; <a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_cryptanalysis_observatory_expansion.pptx" target="_blank" rel="noopener noreferrer">Observatory {ARROW}</a>',
             featured=True, code="Slides"),
    ]) + '</div>'

    verify_cmd = (
        '<div class="cp-cmd-bar">'
        '<code class="cp-cmd-code">$ sha256sum -c SHA256SUMS.site</code>'
        '<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="sha256sum -c SHA256SUMS.site">Copy Command</button>'
        '</div>'
    )

    inner_html = "\n".join([
        hero,
        band("Benchmarks", "", metacog_table, "ev-metacog"),
        band(
            "Case Studies",
            "",
            "\n".join([
                dm_drawer("Case 01: LabVIEW 8.2 PE to Siemens S7-300 MC7", cs1, meta="", hid="case-study-1"),
                dm_drawer("Case 02: EtherType 0x8765 Frame-5740 Race & GMII", cs2, meta="", hid="case-study-2"),
                dm_drawer("Case 03: ZynqMP Rootfs, AXI/UIO & PCIe DMA", cs3, meta="", hid="case-study-3"),
                dm_drawer("Case 04: 4-SLR Versal xcvp1802 & MicroBlaze", cs4, meta="", hid="case-study-4"),
                f'<div class="mono-disclaimer-banner">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>',
            ]),
            "ev-cases",
        ),
        dm_drawer("Slides", decks_grid, meta="", hid="ev-decks"),
        dm_drawer("Verification", verify_cmd, meta="", hid="ev-verify"),
    ])
    return _wrap_docs_shell(
        ctx,
        "evidence",
        "Benchmarks",
        [
            ("sec-ev-metacog", "Benchmarks"),
            ("sec-ev-cases", "Case Studies"),
            ("sec-ev-decks", "Slides"),
            ("sec-ev-verify", "Verification"),
        ],
        inner_html,
    )


def body_about(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "About",
        "",
        "",
        f'<a class="dm-pill-white" href="mailto:{CONTACT}">Contact</a>'
        '<a class="dm-pill-ghost" href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer">GitHub</a>',
    )

    channel_rows = "".join(
        '<div class="dm-channel-row">'
        f'<div><strong>{esc(plat)}</strong> <span>{esc(handle)}</span></div>'
        f'<a href="{esc(url)}" target="_blank" rel="noopener noreferrer">Visit &rsaquo;</a>'
        '</div>'
        for plat, handle, url, _desc in SOCIAL_PROFILES
    ) + (
        '<div class="dm-channel-row">'
        f'<div><strong>Researcher Email</strong> <span>{CONTACT_NICHOLAS}</span></div>'
        f'<a href="mailto:{CONTACT_NICHOLAS}">Email &rsaquo;</a>'
        '</div>'
        '<div class="dm-channel-row">'
        f'<div><strong>Security Email</strong> <span>{CONTACT}</span></div>'
        f'<a href="mailto:{CONTACT}">Email &rsaquo;</a>'
        '</div>'
        '<div class="dm-channel-row">'
        f'<div><strong>Zoe Email</strong> <span>{CONTACT_ZOE}</span></div>'
        f'<a href="mailto:{CONTACT_ZOE}">Email &rsaquo;</a>'
        '</div>'
    )
    channels_html = f'<div class="dm-channel-grid">{channel_rows}</div>'

    governance_html = '<div class="grid-3">' + "".join([
        card("Zero Tracking",
             "Static HTML, zero external CDNs, zero trackers, and SHA-384 Merkle manifests.",
             code="Static site"),
        card("Bicameral Verification",
             "Models propose candidates; deterministic engines verify invariants and emit receipts.",
             code="Control gate"),
        card("Non-Clinical Scope",
             "Computational research instruments only; zero clinical authorization and zero items for sale.",
             code="Seven invariants"),
    ]) + '</div>'

    inner_html = "\n".join([
        hero,
        band("Contact", "", channels_html, "about-socials"),
        band("Governance", "", governance_html, "about-scope"),
        render_geo_faq_band("about"),
    ])
    return _wrap_docs_shell(
        ctx,
        "about",
        "About",
        [
            ("sec-about-socials", "Contact"),
            ("sec-about-scope", "Governance"),
        ],
        inner_html,
    )


def body_certifications(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "Certifications",
        "",
        "",
        '<a class="dm-pill-white" href="#sec-certs-explorer">Explore</a>'
        '<a class="dm-pill-ghost" href="#sec-certs-export">Summary</a>',
    )

    explorer_html = (
        '<div id="certs-explorer-app">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="certs-search">Search certification title or issuing authority</label>'
        '<input id="certs-search" class="text-input" type="search" placeholder="Search certification title or issuing authority...">'
        '<button type="button" id="certs-reset" class="btn-inline-sm">Reset</button>'
        '<span id="certs-count" class="filter-count" aria-live="polite">210 of 210 credentials</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter credentials by issuing authority">'
        '<button type="button" class="filter-pill is-active" data-cert-agency="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dc3" aria-pressed="false">Department of Defense Cyber Crime Center</button>'
        '<button type="button" class="filter-pill" data-cert-agency="fema" aria-pressed="false">FEMA</button>'
        '<button type="button" class="filter-pill" data-cert-agency="cisa" aria-pressed="false">CISA</button>'
        '<button type="button" class="filter-pill" data-cert-agency="military" aria-pressed="false">United States Army</button>'
        '<button type="button" class="filter-pill" data-cert-agency="dod-industry" aria-pressed="false">DoD, Industry &amp; Public Safety</button>'
        '</div>'
        '<div id="certs-domain-banner" class="mt-10 is-hidden" hidden>'
        '<span id="certs-domain-label" class="tag-badge tag-badge-amber"></span> '
        '<button type="button" id="certs-clear-domain" class="btn-inline-sm">Clear</button>'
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

    dc3_tracks_html = '<div id="certs-dc3-domains" class="grid-3"></div>'

    army_grid = (
        '<div class="grid-2">'
        '<div class="atlas-card">'
        '<h3>United States Army Military Education &amp; Decorations</h3>'
        '<ul class="clean-list">'
        '<li>Advanced Leader Course, Basic Leader Course, Master Resilience Trainer, Infantry One Station Unit Training, Basic Military Mountaineer Course Top Graduate.</li>'
        '<li>Army Commendation Medal with Combat C Device, Second Army Commendation Medal, Army Achievement Medal, Afghanistan Campaign Medal with Campaign Star, North Atlantic Treaty Organization Medal.</li>'
        '</ul></div>'
        '<div class="atlas-card">'
        '<h3>Public-Safety Stewardship</h3>'
        '<ul class="clean-list">'
        '<li>Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Program Administrator.</li>'
        '<li>Information Technology Disaster Resource Center Volunteer, National Fire Protection Association Member, former Federal Bureau of Investigation InfraGard Member.</li>'
        '</ul></div></div>'
    )

    export_html = (
        '<div class="eq-calc-panel">'
        '<div class="eq-calc-grid">'
        '<div>'
        '<div class="field-group">'
        '<label class="field-label" for="certs-export-format">Format</label>'
        '<select id="certs-export-format" class="select-input">'
        '<option value="text">Plain-Text Summary</option>'
        '<option value="json">Structured JSON</option>'
        '</select></div>'
        '<div class="cta-row">'
        '<button type="button" id="certs-export-copy" class="btn btn-primary">Copy Summary</button>'
        f'<a class="btn btn-secondary" href="mailto:{CONTACT}?subject=Credentials%20Verification%20-%20Nicholas%20Michael%20Kloster">Request Verification</a>'
        '</div></div>'
        '<pre id="certs-export-out" class="eq-output" aria-live="polite">Generating summary...</pre>'
        '</div></div>'
    )

    inner_html = "\n".join([
        hero,
        band("Certifications", "", explorer_html, "certs-explorer"),
        dm_drawer("Department of Defense Cyber Crime Center Tracks", dc3_tracks_html, meta="", hid="certs-dc3"),
        dm_drawer("United States Army & Public Safety", army_grid, meta="", hid="certs-army"),
        dm_drawer("Summary", export_html, meta="", hid="certs-export"),
        render_geo_faq_band("certifications"),
    ])
    return _wrap_docs_shell(
        ctx,
        "certifications",
        "Certifications",
        [
            ("sec-certs-explorer", "Credentials"),
            ("sec-certs-dc3", "Tracks"),
            ("sec-certs-army", "Military"),
            ("sec-certs-export", "Summary"),
        ],
        inner_html,
    )


GEO_FAQS: dict[str, list[tuple[str, str]]] = {
    "home": [
        (
            "What is Nuclide Research?",
            "Nuclide Research is an independent computational research, reverse engineering, AI security, and operational metacognition organization published by Nicholas Michael Kloster. All 41 research papers, 17 equations, Ablation reverse-engineering tools, and Zoe local AI software carry zero sales surfaces.",
        ),
        (
            "Where can machines fetch structured Nuclide Research documentation?",
            "Discovery summaries live at https://papers.nuclide-research.com/llms.txt and https://papers.nuclide-research.com/llms-full.txt. All 40 research papers with Highwire citation tags and searchable PDFs under 5 MB live at https://papers.nuclide-research.com/ and https://www.nuclide-research.com/papers.",
        ),
    ],
    "ablation": [
        (
            "What is Ablation and what does it do?",
            "Ablation is an AI-assisted reverse engineering (AIARE) framework for Linux, macOS, and Windows. It opens compiled programs, mobile apps, and device firmware across 39+ processor architectures without source code, helps you trace security bugs and check encryption protocols, and runs completely on your own computer without uploading private files.",
        ),
        (
            "How does Ablation cut paid AI token costs by over 91%?",
            "Instead of sending huge disassembled functions to a paid cloud AI, Ablation trims out boilerplate code (shrinking functions by 72.79%), lets a free local model solve 80.0% of routine functions using Zoe's confidence checker, and only sends genuinely uncertain slices upstream, cutting paid tokens from 16,255 down to 1,217 (or 604 with static code slicing).",
        ),
    ],
    "research": [
        (
            "Why does runtime Shannon entropy fail on large-vocabulary LLMs?",
            "Shannon entropy diverges logarithmically via -(1 + ln tau) near tau = 0, allowing tail dust across 150,000+ tokens to make a 65% winner read 4.26x higher than a three-way tie. Accessible Volume A_tau(p) and quartic sharpness M_4^(1/4) suppress tail noise at O(N^-3) without log calls.",
        ),
        (
            "How are the 41 Nuclide Research papers verified and cited?",
            "All 41 research papers carry SHA-256 checksums, zero-residual SymPy 1.14.0 proofs, Highwire citation_* metadata, Schema.org ScholarlyArticle JSON-LD, BibTeX entries, and searchable PDFs at https://papers.nuclide-research.com/.",
        ),
    ],
    "zoe": [
        (
            "What is Zoe, and is it an LLM?",
            "Zoe is not a new LLM. It is a standalone local AI desktop app and confidence checker powered by Accessible Volume A_tau(p), 9-Sister routing, Clara (:8768) cross-family checks, Qwen4-35B-A3B confidence gating, 108 study suites, Dorothy 3D Brain Observatory, and Lab Vault redaction.",
        ),
        (
            "Do I have to install both Zoe and Ablation?",
            "No. Each installs and runs completely standalone. Install Zoe alone for local AI chat, voice, desktop workflows, and confidence checking (zoe gate). Install Ablation alone as an AI-assisted reverse engineering (AIARE) framework across 39+ processor architectures (Zoe's confidence checker is already built into ablation zoe-re). If both are installed on the same machine, they connect automatically.",
        ),
        (
            "Does Zoe claim sentience or provide clinical medical advice?",
            "No. Zoe software, 3D neuroanatomy models, and biological simulations are non-clinical computational research tools only; every biological prediction requires wet-lab validation.",
        ),
    ],
    "about": [
        (
            "What coordinated vulnerability disclosures has Nicholas Michael Kloster published?",
            "Nicholas Michael Kloster independently discovered and coordinated six assigned CVEs including CVE-2026-76420, CVE-2025-4364, CVE-2026-76412, CVE-2026-76413, CVE-2026-76447, and CVE-2026-20241 alongside four Cisco ISE hardening credits.",
        ),
    ],
    "certifications": [
        (
            "What credentials are listed in Certifications?",
            "The directory lists 210 earned certifications and training credentials held by Nicholas Michael Kloster across the Department of Defense Cyber Crime Center (89), Federal Emergency Management Agency (50), Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (46), Texas A&M Engineering Extension Service, Defense Counterintelligence and Security Agency, Defense Acquisition University, CompTIA, and the United States Army, with personal identifiers excluded.",
        ),
    ],
}


def render_geo_faq_band(slug: str) -> str:
    faqs = GEO_FAQS.get(slug)
    if not faqs:
        return ""
    items = "".join(
        f'<p><strong>{esc(q)}</strong><br>{esc(a)}</p>'
        for q, a in faqs
    )
    return dm_drawer("Questions", items, meta="", hid=f"faq-{slug}")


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
            f"{PAPERS_ORIGIN}/llms.txt",
            f"{PAPERS_ORIGIN}/llms-full.txt",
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
                SEMANTIC_COLLAPSE_REPO,
                [],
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
            "name": "Zoe",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Linux, Windows, macOS, Android, iOS, UEFI",
            "isAccessibleForFree": True,
            "dateModified": today,
            "url": page_url,
            "codeRepository": "https://github.com/Nicholas-Michael-Kloster/Zoe",
            "sameAs": [
                "https://github.com/Nicholas-Michael-Kloster/Zoe",
                ZOE_MASTER_REPO,
                "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate",
                PREDICTABILITY_REPO,
            ],
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "description": desc,
        })
        graph.append({
            "@type": "CreativeWork",
            "@id": f"{CANON_WWW}/#zoe-master",
            "name": "Zoe-Master Complete Technical Breakdown",
            "url": ZOE_MASTER_REPO,
            "dateModified": today,
            "isAccessibleForFree": True,
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "about": {"@id": f"{CANON_WWW}/#zoe"},
            "description": "Consolidated public technical breakdown of Zoe across 9 reference directories, 16 SymPy theorems, EQ-01..EQ-18 runtime equations, Qwen4 white-box calibration, 108 study suites, 41 papers, and 26 repositories.",
        })
    elif slug == "research":
        paper_items = []
        for idx, (pid, ptitle, pdate, _grp, psumm, pdf_slug) in enumerate(PAPERS, 1):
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
                    {"@type": "EducationalOccupationalCredential", "name": "Department of Defense Cyber Crime Center, Cyber Training Academy (89 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Department of Homeland Security, Cybersecurity and Infrastructure Security Agency, and Idaho National Laboratory Industrial Control Systems and Continuous Diagnostics Curriculum (46 Certifications)"},
                    {"@type": "EducationalOccupationalCredential", "name": "Federal Emergency Management Agency, Emergency Management Institute Independent Study (50 Certifications)"},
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


def _dm_chevron_svg(size: int = 12) -> str:
    return (
        f'<svg class="dm-chev-svg" viewBox="0 0 12 12" width="{size}" height="{size}" fill="none" '
        'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        '<path d="M2.5 4.25L6 7.75L9.5 4.25" stroke="currentColor" stroke-width="1.5" '
        'stroke-linecap="round" stroke-linejoin="round"/></svg>'
    )


def _dm_footer_icon(kind: str) -> str:
    paths = {
        "github": '<path d="M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.87-2.18-.87-.3-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58.99 1.52.7 1.89.54.06-.42.23-.7.41-.86-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.67-1.74-.07-.16-.29-.82.06-1.71 0 0 .55-.17 1.79.67a6.2 6.2 0 0 1 3.26 0c1.24-.84 1.79-.67 1.79-.67.35.89.13 1.55.06 1.71.42.45.67 1.03.67 1.74 0 2.49-1.51 3.04-2.96 3.2.23.2.44.6.44 1.21v1.79c0 .17.12.37.44.31A6.5 6.5 0 0 0 8 1.5Z" fill="currentColor"/>',
        "x": '<path d="M9.6 2h1.9L7.4 6.7 12.2 14H8.4L5.4 9.7 1.9 14H0l4.4-5.1L-.2 2h3.9l2.7 3.9L9.6 2Zm-.7 10.7h1.1L3.2 3.2H2l6.9 9.5Z" fill="currentColor" transform="translate(2 0) scale(0.92)"/>',
        "scholar": '<path d="M8 2.2 1.5 5.6 8 9l5.3-2.8V11h1.2V5.6L8 2.2Zm-3.8 6.4v2.6c0 1.2 1.7 2.2 3.8 2.2s3.8-1 3.8-2.2V8.6L8 10.6 4.2 8.6Z" fill="currentColor"/>',
        "shield": '<path d="M8 2.2 3 4.2v3.6c0 3 2.1 5.4 5 6.1 2.9-.7 5-3.1 5-6.1V4.2L8 2.2Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>',
        "spark": '<path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
        "grid": '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/>',
        "lock": '<rect x="3.2" y="7" width="9.6" height="6.8" rx="1.6" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" stroke-width="1.3"/>',
        "chain": '<circle cx="5.2" cy="8" r="2.6" stroke="currentColor" stroke-width="1.3"/><circle cx="10.8" cy="8" r="2.6" stroke="currentColor" stroke-width="1.3"/>',
        "radar": '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="8" r="2.2" stroke="currentColor" stroke-width="1.3"/><path d="M8 8l3.8-3.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
        "ring": '<circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.35"/>',
        "doc": '<path d="M4 2.5h5.2L12.5 5.8v7.7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.5 8.5h5M5.5 11h3.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
        "bars": '<path d="M3 12.5V8.5M6.3 12.5V5.5M9.7 12.5V7M13 12.5V3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
        "alert": '<path d="M8 2.5 13.8 13H2.2L8 2.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 6.5v3M8 11.2v.4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
    }
    inner = paths.get(kind, paths["ring"])
    return (
        '<svg class="dm-foot-ico" viewBox="0 0 16 16" width="16" height="16" fill="none" '
        f'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">{inner}</svg>'
    )


def header(ctx: Ctx, active_nav: str, is_dark: bool = True) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'        <a href="{ctx.page(nav_slug)}"{cur}>{esc(label)}</a>')

    toggle_svg = (
        '<svg class="nav-toggle-svg" viewBox="0 0 18 18" width="16" height="16" fill="none" '
        'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        '<line class="nav-line nav-line-top" x1="2.5" y1="5" x2="15.5" y2="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
        '<line class="nav-line nav-line-mid" x1="2.5" y1="9" x2="15.5" y2="9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
        '<line class="nav-line nav-line-bot" x1="2.5" y1="13" x2="15.5" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
        "</svg>"
    )

    eco_items = [
        ("Nuclide Research", "AI and security research", ctx.page("home"), False),
        ("Tools", "Research software and security tools", ctx.page("projects"), False),
        ("ABL\u2200TION", "AI-assisted reverse engineering (AIARE) framework", ctx.page("ablation"), False),
        ("Zoe", "Local AI desktop app and confidence checker", ctx.page("zoe"), False),
        ("AI Security", "Attack surface research", ctx.page("ai-infra"), False),
        ("Papers", "Published research papers", f"{PAPERS_ORIGIN}/", True),
    ]
    eco_html = "".join(
        f'<a class="eco-item" href="{esc(href)}"'
        + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
        + f'><strong>{esc(name)}</strong><span>{esc(desc)}</span></a>'
        for name, desc, href, is_ext in eco_items
    )

    drawer_groups = [
        (
            "systems",
            "Systems",
            [
                ("Tools", ctx.page("projects"), False),
                ("ABL\u2200TION", ctx.page("ablation"), False),
                ("Zoe", ctx.page("zoe"), False),
                ("Kevlar", f'{ctx.page("projects")}?program=kevlar', False),
            ],
        ),
        (
            "research",
            "Research",
            [
                ("Operational Metacognition", ctx.page("equations"), False),
                ("Papers", ctx.page("research"), False),
                ("Benchmarks", ctx.page("evidence"), False),
                ("Paper Archive", f"{PAPERS_ORIGIN}/", True),
            ],
        ),
        (
            "security",
            "Security",
            [
                ("AI Security", ctx.page("ai-infra"), False),
                ("Advisories", ctx.page("portfolio"), False),
                ("Capabilities", ctx.page("capabilities"), False),
            ],
        ),
        (
            "about",
            "About",
            [
                ("About", ctx.page("about"), False),
                ("Certifications", ctx.page("certifications"), False),
                ("Portfolio", ctx.page("portfolio"), False),
            ],
        ),
    ]
    drawer_rows_html = []
    for gkey, glabel, glinks in drawer_groups:
        sub_html = "".join(
            f'<a href="{esc(href)}"'
            + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
            + f">{esc(lbl)}</a>"
            for lbl, href, is_ext in glinks
        )
        drawer_rows_html.append(
            '<div class="nav-drawer-group">'
            f'<button type="button" class="nav-drawer-row" data-drawer-acc="{esc(gkey)}" aria-expanded="false" aria-controls="drawer-sub-{esc(gkey)}">'
            f'<span>{esc(glabel)}</span>'
            f'<span class="nav-drawer-chev" aria-hidden="true">{_dm_chevron_svg(12)}</span>'
            "</button>"
            f'<div class="nav-drawer-sub" id="drawer-sub-{esc(gkey)}" hidden>{sub_html}</div>'
            "</div>"
        )

    return (
        '<header class="site-header">\n'
        '  <div class="header-inner">\n'
        '    <div class="header-left">\n'
        f'      <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="site-nav-drawer" aria-label="Toggle navigation">{toggle_svg}</button>\n'
        f'      <a class="brand-mark" href="{ctx.page("home")}">Nuclide Research</a>\n'
        f'      <button type="button" class="eco-toggle" data-eco-toggle aria-expanded="false" aria-controls="eco-switcher-menu" aria-label="Switch Nuclide Research site">{_dm_chevron_svg(11)}</button>\n'
        "    </div>\n"
        '    <nav class="site-nav" aria-label="Primary">\n'
        + "\n".join(links)
        + "\n    </nav>\n"
        "  </div>\n"
        '  <div class="eco-popover" id="eco-switcher-menu" data-eco-menu role="menu" hidden>\n'
        f"    {eco_html}\n"
        "  </div>\n"
        '  <div class="nav-drawer" id="site-nav-drawer" data-nav-drawer hidden>\n'
        '    <div class="nav-drawer-inner">\n'
        f'      <div class="nav-drawer-groups">{"".join(drawer_rows_html)}</div>\n'
        '      <hr class="nav-drawer-rule">\n'
        '      <div class="nav-drawer-actions">\n'
        f'        <a class="nav-drawer-action" href="{ctx.page("research")}"><span>Papers</span></a>\n'
        f'        <a class="nav-drawer-action" href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span class="nav-drawer-badge" aria-hidden="true">{_dm_footer_icon("github")}</span></a>\n'
        "      </div>\n"
        "    </div>\n"
        "  </div>\n"
        "</header>"
    )


def footer(ctx: Ctx) -> str:
    sys_links = [
        ("shield", "ABL\u2200TION", ctx.page("ablation"), False),
        ("spark", "Zoe", ctx.page("zoe"), False),
        ("grid", "GEM OS", ctx.page("projects"), False),
        ("lock", "Kevlar", f'{ctx.page("projects")}?program=kevlar', False),
        ("chain", "CEROTTO", f'{ctx.page("projects")}?program=cerotto', False),
        ("radar", "aimap", f'{ctx.page("projects")}?program=aimap', False),
    ]
    res_links = [
        ("ring", "Operational Metacognition", ctx.page("equations"), False),
        ("doc", "Papers", ctx.page("research"), False),
        ("radar", "AI Security", ctx.page("ai-infra"), False),
        ("bars", "Benchmarks", ctx.page("evidence"), False),
        ("alert", "Advisories", ctx.page("portfolio"), False),
    ]
    learn_links = [
        ("About", ctx.page("about"), False),
        ("Paper Archive", f"{PAPERS_ORIGIN}/", True),
        ("GitHub", "https://github.com/Nicholas-Michael-Kloster", True),
    ]

    def _icon_list(items: list[tuple[str, str, str, bool]]) -> str:
        return "".join(
            f'<li><a class="dm-foot-link" href="{esc(href)}"'
            + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
            + f'><span class="dm-foot-badge" aria-hidden="true">{_dm_footer_icon(ico)}</span><span>{esc(lbl)}</span></a></li>'
            for ico, lbl, href, is_ext in items
        )

    learn_html = "".join(
        f'<li><a class="dm-foot-plain" href="{esc(href)}"'
        + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
        + f">{esc(lbl)}</a></li>"
        for lbl, href, is_ext in learn_links
    )

    return (
        '<footer class="dm-footer">\n'
        '  <div class="dm-container">\n'
        '    <div class="dm-foot-top">\n'
        '      <span class="dm-foot-follow">Follow us</span>\n'
        '      <div class="dm-foot-socials">\n'
        f'        <a href="https://github.com/Nicholas-Michael-Kloster" target="_blank" rel="noopener noreferrer" aria-label="GitHub">{_dm_footer_icon("github")}</a>\n'
        f'        <a href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer" aria-label="X">{_dm_footer_icon("x")}</a>\n'
        f'        <a href="{PAPERS_ORIGIN}/" target="_blank" rel="noopener noreferrer" aria-label="Google Scholar Archive">{_dm_footer_icon("scholar")}</a>\n'
        "      </div>\n"
        "    </div>\n"
        '    <p class="dm-foot-mission">Advancing white-box intelligence and binary security</p>\n'
        '    <div class="dm-foot-grid">\n'
        '      <div class="dm-foot-col">\n'
        '        <h2 class="dm-foot-col-title">Systems</h2>\n'
        f'        <ul class="dm-foot-list">{_icon_list(sys_links)}</ul>\n'
        "      </div>\n"
        '      <div class="dm-foot-col">\n'
        '        <h2 class="dm-foot-col-title">Research</h2>\n'
        f'        <ul class="dm-foot-list">{_icon_list(res_links)}</ul>\n'
        "      </div>\n"
        '      <div class="dm-foot-col dm-foot-col-learn">\n'
        '        <h2 class="dm-foot-col-title">Learn more</h2>\n'
        f'        <ul class="dm-foot-list">{learn_html}</ul>\n'
        "      </div>\n"
        "    </div>\n"
        '    <div class="dm-foot-bottom">\n'
        f'      <a class="dm-foot-brand" href="{ctx.page("home")}">Nuclide Research</a>\n'
        '      <div class="dm-foot-legal">\n'
        f'        <a href="{ctx.page("about")}#sec-about-scope">Privacy</a>\n'
        '        <span aria-hidden="true">&middot;</span>\n'
        f'        <a href="{ctx.page("about")}#sec-about-scope">Terms</a>\n'
        "      </div>\n"
        "    </div>\n"
        "  </div>\n"
        "</footer>"
    )


def head_common(title: str, desc: str, is_dark: bool = True) -> str:
    scheme = "dark"
    theme_hex = "#0B0B0D"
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
        f'<!DOCTYPE html>\n<html lang="en" data-theme="editorial" data-surface="{surface_attr}" data-page="{esc(slug)}" data-caustic-mood="{esc(slug)}">\n<head>\n'
        + head_common(title, desc, is_dark=is_dark)
        + f'  <link rel="canonical" href="{canon}">\n'
        + f'  <link rel="alternate" type="text/plain" title="LLMs.txt" href="{up}llms.txt">\n'
        + f'  <link rel="alternate" type="text/plain" title="LLMs-Full.txt" href="{up}llms-full.txt">\n'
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
        + f'\n  <main id="main" class="page-shell page-{esc(slug)}" data-nuclide-build="v52-editorial" data-surface="{surface_attr}">\n'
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


def _clean_paper_index_text(raw_text: str) -> str:
    """Normalize paper index text to v52 plain-English standards."""
    replacements = [
        ("NuClide", "Nuclide"),
        ("\u2014", " - "),
        (", commit 6b53b28", ""),
        ("We unify Zoe's", "This paper unifies Zoe's"),
        ("We extend Nicholas Michael Kloster's", "This paper extends Nicholas Michael Kloster's"),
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
        ("In this v2 monograph we recover", "This v2 paper recovers"),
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
        ("Open Monographs", "Papers"),
        ("open monographs", "research papers"),
        ("Monographs", "Papers"),
        ("monographs", "papers"),
        ("Monograph", "Paper"),
        ("monograph", "paper"),
        ("Zoe - The Unified Research Compendium (Carbon Master Unification Edition)", "Zoe: Unified Research Edition"),
        ("Unified Research Compendium", "Unified Research Edition"),
        ("GEM 3.0", "GEM"),
        ("Open Research", "Research"),
        ("open research", "research"),
        ("Open Tools", "Tools"),
        ("open tools", "tools"),
        ("Open Papers", "Papers"),
        ("open papers", "papers"),
        ("Open Software", "Software"),
        ("open software", "software"),
        ("Downloadable Tools", "Tools"),
        ("downloadable tools", "tools"),
        ("Direct Downloads", "Downloads"),
        ("direct downloads", "downloads"),
        ("module inventory", "module catalog"),
        ("screenshots", "interface views"),
    ]
    out = raw_text
    for old, new in replacements:
        out = out.replace(old, new)
    return out


def _build_llms_txt(today: str, papers_dist: Path) -> str:
    paper_lines: list[str] = []
    for pid, ptitle, pdate, _grp, _psumm, pdf_slug in PAPERS:
        if pid == "40":
            paper_lines.append(
                f"- [NR-TR-2026-40: {ptitle}]({PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/) "
                f"(2026-12-21, [Direct PDF]({PAPERS_ORIGIN}/pdf/cluster-bandpass-kkt-semantic-collapse.pdf), "
                f"[Native Site Page]({CANON_WWW}/papers/cluster-bandpass-kkt-semantic-collapse), "
                "DOI refs: 10.1038/s42256-026-01345-2 & 10.1038/s42256-026-01350-5, "
                f"GitHub: {SEMANTIC_COLLAPSE_REPO})"
            )
            continue
        if pid == "41":
            paper_lines.append(
                f"- [NR-TR-2026-41: {ptitle}]({PAPERS_ORIGIN}/scyther-protocol-verification/) "
                f"(2026-12-21, [Direct PDF]({PAPERS_ORIGIN}/pdf/scyther-protocol-verification.pdf), "
                f"[Native Site Page]({CANON_WWW}/papers/scyther-protocol-verification), "
                f"GitHub: {SCYTHER_REPO})"
            )
            continue
        if pid == "42":
            paper_lines.append(
                f"- [NR-TR-2026-42: {ptitle}]({CANON_WWW}/research) "
                "(2026-12-22, Submitted to Nature Machine Intelligence Matters Arising: NATMACHINTELL-MA26128042, "
                "arising from doi:10.1038/s42256-026-01340-7, Springer Nature Subscription route)"
            )
            continue
        clean_slug = "zoe-one-autonomy-system" if pid == "08" else pdf_slug.removesuffix(".pdf").split("-", 1)[1]
        paper_lines.append(
            f"- [NR-TR-2026-{pid}: {ptitle}]({PAPERS_ORIGIN}/{clean_slug}/) "
            f"({pdate}, [Direct PDF]({PAPERS_ORIGIN}/pdf/{clean_slug}.pdf), [Native Site Page]({CANON_WWW}/papers/{clean_slug}))"
        )

    lines = [
        "# Nuclide Research (Nicholas Michael Kloster)",
        "",
        "> Independent computational research, binary reverse engineering, AI infrastructure security, and operational metacognition organization founded by Nicholas Michael Kloster. Zero items for sale; Nicholas Michael Kloster publishes 42 research papers, 17 Kloster equations, Ablation analyzers, and Zoe local AI tools for offline inspection and verification.",
        "",
        f"- Last Updated: {today}",
        f"- Canonical Hub: {CANON_WWW}/",
        f"- Academic & Google Scholar Archive: {PAPERS_ORIGIN}/",
        f"- Full Plain-Text Knowledge Index: {PAPERS_ORIGIN}/llms-full.txt",
        f"- XML Sitemap: {PAPERS_ORIGIN}/sitemap.xml",
        f"- Zoe-Master Complete Technical Reference: {ZOE_MASTER_REPO}",
        f"- Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## Core Surfaces & Capabilities",
        f"- [Nuclide Research]({CANON_WWW}/): Operational Metacognition and Accessible Volume formulas (A_tau, K_phi, M_4^(1/4), Cluster Bandpass KKT, and Bicameral Control) alongside Resolving Multi-LLM Semantic Collapse, Scyther Protocol Verification, the 19-model next-token-predictability benchmark, Ablation, and Zoe.",
        f"- [Portfolio]({CANON_WWW}/portfolio): Six assigned CVEs (up to CVSS 9.0 Critical: CVE-2026-76420, CVE-2026-76412, CVE-2026-76413, CVE-2026-76447, CVE-2026-20241; CISA ICS ICSA-25-140-11 / CVE-2025-4364; CERT/CC VU#805088), four Cisco ISE hardening credits, and the searchable 210-certification Master Certifications directory (89 DoD DC3, 50 FEMA EMI, 46 CISA/INL, 6 TEEX, CompTIA Network+, DCSA, DAU, and U.S. Army).",
        f"- [Tools]({CANON_WWW}/projects): 180 security and AI research tools (public GitHub repositories and 148 SHA-384 verified archive releases), Security OS CFG min-cut simulator, 12 loopback servers, and 26 interface views.",
        f"- [AI Security]({CANON_WWW}/ai-infra): 37 integrated discovery and defense tools, 33 attack surface domains, 111 surveyed platforms, 12 Nuclide Wire threat briefings, and 537 redacted field reports.",
        f"- [ABL\u2200TION]({CANON_WWW}/ablation): AI-assisted reverse engineering (AIARE) framework for compiled software and firmware across 39+ processor architectures, 6-layer cyber-physical stack (646/646 verified tests), security protocol checker, and built-in Zoe confidence gating (`ablation zoe-re` / `zoe-partition`, 91.26% to 95.04% token reduction). No separate Zoe install required.",
        f"- [Zoe]({CANON_WWW}/zoe): Standalone local AI desktop app and confidence checker (`zoe-ai 1.1.0`, `zoe gate`, `zoe bandpass`, `zoe verify-protocol`, `zoe spine`, `zoe sisters`, `zoe start`), Zoe-GEM OS v2 (55 units, 107 layers), built-in static program-analysis algorithms, 9-Sister router + Clara (:8768), 7-Equation Tomography, Qwen4-35B-A3B (:8088) confidence runtime, 108 study suites, Dorothy 3D Brain Observatory, Lab Vault redaction, assistive hardware CAD kits, and [Zoe-Master]({ZOE_MASTER_REPO}). Installs standalone or connects automatically with ABL\u2200TION.",
        f"- [Papers]({CANON_WWW}/research): Searchable archive of 42 research papers (#01-#42 plus CTM) linking HTML paper pages, Scholar pages, and searchable PDFs under 5 MB.",
        f"- [Equations]({CANON_WWW}/equations): Accessible Volume A_tau(p), Layer-Cake Spectral Filtration K_phi(p), 1-Lipschitz quartic sharpness M_4^(1/4), Capped-Tsallis KKT bandpass p*(x), Poetic Resonance R(w)/R_tau(w), and Theorem 15 consensus.",
        f"- [Benchmarks]({CANON_WWW}/evidence): Four cyber-physical reverse-engineering case studies, AI gate benchmarks with preserved negative controls, and SHA-384 Merkle verification.",
        f"- [Capabilities]({CANON_WWW}/capabilities): 39-ISA container coverage, 0-ULP six-runtime reference kernels, SafeConvert, and maison-zoe-hardware CAD kits.",
        f"- [About]({CANON_WWW}/about): Public channels, direct email addresses, and non-clinical scope boundaries.",
        f"- [Certifications]({CANON_WWW}/certifications): 210 earned certifications across the Department of Defense Cyber Crime Center (89), Federal Emergency Management Agency (50), Cybersecurity and Infrastructure Security Agency and Idaho National Laboratory (46), Texas A&M Engineering Extension Service, Defense Counterintelligence and Security Agency, Defense Acquisition University, CompTIA, International Council of E-Commerce Consultants, and the United States Army, with personal identifiers excluded.",
        f"- [HTML Papers Index]({CANON_WWW}/papers): Plain-HTML index linking 42 crawlable paper pages.",
        "",
        "## All 42 Research Papers",
        *paper_lines,
        "",
        "## Public Profiles & Provenance",
        f"- GitHub: https://github.com/Nicholas-Michael-Kloster (including Zoe-Master, Zoe, ablation, research-papers, zoe-metacog-gate, multi-llm-semantic-collapse, scyther-protocol-verification, SafeConvert, nuclide-research.com)",
        "- Medium: https://medium.com/@zellkernel",
        "- X: https://x.com/nicholasplus",
        "- Instagram: https://www.instagram.com/nuclideresearch/",
        "- TikTok: https://www.tiktok.com/@creative.intel",
        "- CISA ICS Advisory ICSA-25-140-11: https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11",
        f"- Contact: {CONTACT_NICHOLAS} | {CONTACT} | {CONTACT_ZOE}",
        "",
    ]
    return "\n".join(lines)


def _build_llms_full_txt(today: str, papers_dist: Path) -> str:
    paper40_block = (
        f"### NR-TR-2026-40: {PAPERS[39][1]}\n"
        "- Author: Nicholas Michael Kloster (Nuclide Research)\n"
        "- Date: 2026-12-21 | Pages: 10 | PDF Size: 0.70 MB\n"
        f"- Scholar Page: {PAPERS_ORIGIN}/cluster-bandpass-kkt-semantic-collapse/\n"
        f"- Direct PDF: {PAPERS_ORIGIN}/pdf/cluster-bandpass-kkt-semantic-collapse.pdf\n"
        f"- Native Site Page: {CANON_WWW}/papers/cluster-bandpass-kkt-semantic-collapse\n"
        f"- Proof Repository: {SEMANTIC_COLLAPSE_REPO}\n"
        "- Bracketing Citations: Kong, Lai, Piao, and Evans (Nature Machine Intelligence, Vol. 8, Dec. 2026, pp. 1901-1911; DOI: 10.1038/s42256-026-01345-2; arXiv:2605.17193v3) and Huang, Chen, Fei, Li, Schwaller, and Ceder CASCADE (Nature Machine Intelligence, Vol. 8, Dec. 2026, pp. 1912-1926; DOI: 10.1038/s42256-026-01350-5).\n"
        "- Abstract: Consecutive December 2026 Nature Machine Intelligence studies bracket the boundary formalized by Accessible Volume A_tau(p) and Bicameral Operational Metacognition (measurement != evidence != belief update != action). Kong et al. demonstrate robust semantic collapse across 10 models and 200 to 1,000 closed-loop turns (d_cos = 0.192 +/- 0.056) despite 13 diversity interventions, while Huang et al. CASCADE breaks closed loops with 16 external tools (94.54% on SciSkillBench) yet relies on crash-driven escalation, 3-clone same-backbone majority voting, and unfirewalled web-scrape-to-shell execution. This study introduces Cluster-Quotiented Bandpass KKT (EQ-09 compose EQ-15) via sub-millisecond active-subgraph Laplacian heat-trace equivalence classes V_{tau,t}(p; L), verified across 4 zero-residual SymPy theorems and 300-round simulations (0.00% tail-noise leak, 96.3% dead rounds halted, V_t = 5.504 to 6.037, Coherent Vendi = 5.855 to 6.818). Theorem 4 proves 3-clone majority voting strictly amplifies shared-prior misconceptions (70.0% -> 78.4% at D_3 = 0), resolved by cross-family Theorem 15 consensus, oracle-free EQ-16 counterfactual memory auditing, and Kevlar Model Context Protocol runtime isolation."
    )
    paper_catalog = ""
    src_full = papers_dist / "llms-full.txt"
    if src_full.is_file():
        raw_full = src_full.read_text(encoding="utf-8")
        marker = "### NR-TR-2026-"
        idx = raw_full.find(marker)
        if idx != -1:
            cleaned = _clean_paper_index_text(raw_full[idx:].strip())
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
        for pid, ptitle, pdate, _grp, psumm, pdf_slug in PAPERS:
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
        "# Nuclide Research Knowledge Index (llms-full.txt)",
        f"Generated: {today}",
        f"Canonical Organization: Nuclide Research ({CANON_WWW}/)",
        "Founder & Principal Researcher: Nicholas Michael Kloster",
        f"Academic Archive: {PAPERS_ORIGIN}/",
        f"Constitutional Invariants: {CONSTITUTIONAL}",
        "Commercial Status: Zero items for sale; computational research and local software.",
        "",
        "## 1. Canonical Definitions & Verifiable Benchmarks",
        "### Ablation Binary and Firmware Analyzer",
        "- Definition: Ablation is a local static and symbolic binary analysis platform authored by Nicholas Michael Kloster covering 39+ instruction set architectures and container formats with zero cloud upload.",
        "- 6-Layer Cyber-Physical Firmware Stack (646/646 verified tests): Layer 1 LabVIEW 8.2 PE heaps & Siemens S7-300 MC7 bytecode (118/118 tests); Layer 2 EtherType 0x8765 packet-5740 race & 212,418-frame GMII byte-slip dissection (83/83 tests); Layer 3 zero-unpack 4.32 GB ZynqMP rootfs streaming & unsigned U-Boot FIT audit; Layer 4 13/13 four-layer Vivado BD / VHDL / Linux DTBO generic-uio / ARM64 ELF reconciliation (93/93 tests); Layer 5 Wupper PCIe BAR DMA driver audit & 35 Versal debug hub manifests (163/163 tests); Layer 6 4-SLR Versal xcvp1802 XSA / 31,256 CDO v2.0 commands & dual MicroBlaze PLM/PSM CFGs (189/189 tests).",
        "- Token Efficiency (`zoe-partition`, Paper #26): Couples Edmonds-Karp CFG min-cut slicing with a local Qwen4-35B-A3B (:8088, top_logprobs=16) white-box control gate to reduce paid cloud tokens by 91.26% (16,255 -> 1,217 billed tokens; 80.0% zero paid calls across 30 binary RE tasks).",
        "- Public Repository: https://github.com/Nicholas-Michael-Kloster/ablation",
        "",
        "### Operational Metacognition & Kloster Accessible Volume A_tau(p)",
        "- Core Equation: A_tau(p) = |{x in X : p(x) > tau}| = sum_{x in X} 1[p(x) > tau]; Layer-Cake Generating Functional K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau).",
        "- Why Runtime Shannon Entropy Fails on Large Vocabularies (Papers #19-#25): On vocabularies with N >= 25 (e.g., 151,936-token LLMs), Shannon entropy's -(1 + ln tau) kernel singularity causes tail dust to inflate entropy so a confident 65% winner exhibits 4.26x higher Shannon entropy than a three-way tie. Replacing runtime Shannon entropy with 1-Lipschitz quartic sharpness M_4^(1/4) and superlevel breadth A_tau(p) achieves O(N^-3) tail-dust suppression, raises six-tier routing accuracy from 31.20% to 93.20%, cuts unsafe commits from 42.20% to 4.00% across 3,000 trials, and delivers 17% -> 79% zero-cost local routing with 18.96x Two-Gear speedup (zero log() instructions, <= 45 MiB zero-heap C99/Rust edge kernels).",
        "- Machine-Checked Proofs: 16 SymPy 1.14.0 theorems with zero algebraic residual (Kloster Information Geometry) plus 4 Cluster-Quotiented Bandpass KKT theorems (Resolving Multi-LLM Semantic Collapse).\n"
        f"- Empirical Benchmark (19 Public Models): {PREDICTABILITY_REPO}\n"
        f"- Public Repositories: https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate | {SEMANTIC_COLLAPSE_REPO}",
        "",
        "### Zoe & Zoe-Master Complete Technical Reference",
        "- Product Scope & Standalone Packaging: Zoe is a standalone local AI assistant, unified desktop workbench, and Operational Metacognition control engine (not a new LLM) built on Accessible Volume A_tau(p) and governed by a 10-article Constitution (`measurement != evidence != belief update != action`; strict non-clinical advisory framing). Zoe and Ablation each install and run standalone (Ablation already embeds Zoe's white-box gate in `ablation zoe-re`) and connect automatically when installed together.",
        "- Architecture, 60-Component Census & 8-Book Inverse Spine: Untruncated `Zoe` Git tree spans 7,469 tracked files across 882 directories (1.84 GB, 29 top-level directories, 60 `components/` subdirectories reconciling 13 initial `components.lock.json` imports, 42 `portfolio-upgrades.lock.json` Wave 1-3 merges, 18 native Zoe packages, 3 single-file commercial pointers `ablation`/`cerotto`/`kevlar`, and 3 active root CI workflows vs 8 archival nested subtree workflow directories). Runtime layers span zero-heap C99/C++17 (100 Hz listen-only CAN 2.0B)/Rust `edge_core` (< 1e-12 IEEE-754 parity, <= 45 MiB RSS); `Zoe-GEM OS v2` (55 active OS units, 107 GEM spatial layers, UEFI `zoe_gem_fb`, Two-Key 4 MB UMA airlock, `GEOS64`); `desktop/` 8-Book Computer Science Inverse Spine (Nielson Galois abstract interpretation, Zuse representational measurement, Hromkovic communication cuts, Cosnard vector-clock cuts, Leighton O(log N) DAG folding, Rajasekaran/CRC discrepancy & MRRR SVD, CRC D-BSP/membrane/OTIS routing, Shapiro ceil(log2 N) Divide-and-Query + Halbwachs observers); `mobile/` (Android API 36 215/215 tests, Swift 6 ZoeCore 30/30 tests, Tiny Zoe JavaCard 26 APDU/host tests, 23 offline Zapps, `Zoe AZA v2.5.0`); `singularity/` (184 tests); and `zoe-voice` (44-segment vocal tract, Kokoro TTS, Chladni cymatics).",
        "- 9 Canonical Sisters & Clara: Flat-topped hexagonal OS council (`Zoe-OS` (0,0) tau=0.08,gamma=2.0; `Gemma-OS` (0,-1) 0.10,3.0; `Tosi-OS` (1,-1) 0.12,2.5; `Mono-OS` (2,-1) 0.15,4.0; `Tetra-OS` (1,0) 0.09,2.2; `Eliza-OS` (0,1) 0.06,1.5; `Sage-OS` (-1,1) 0.08,4.0; `Flora-OS` (-2,1) 0.07,1.8; `Lumen-OS` (-1,0) 0.09,2.4) paired with equal peer Clara (:8768, Theorem 15 Brier consensus).",
        "- Calibration, White-Box Runtime & 108 Study Suites: `IsotonicRbfCalibrator` (< 64 KB SHA-256 24-SV RBF-SVM + Platt + PAVA knots, seed=20260306); 3-Gear Stem-Layering (`Zoe-ELIZA` -> Iris Xe Vulkan `Qwen2.5-3B` speculative decoding + 135-book Dorothy Library -> `:8088` `Qwen4-35B-A3B` + `0.22 GiB` `dflash` MTP + `20.5B` NVMe PLE `--lazy-mode auto` `top_logprobs=16` x `Gemma-4-E4B` referee); 7-Equation Live X-Ray Tomography; 19-model `next-token-predictability` (BioBERT +17.88 AUPRC, Magenta Groove 514 drum performances / 121,392 onsets); 38-family Cryptanalysis Observatory (24/24 blind routing, 45/45 NSA Rings 1-4); Dorothy 3D Brain (240,376-triangle ICBM152 cortex, 386 neuro-suite tests, 512 MNI152 sweeps 97.73% selective accuracy); L5 Phases 7-8 (18/18 zero-forgetting, 14/14 ARC-AGI/SWE/GPQA 100% selective accuracy ECE=0.03091); Paper #40 Semantic Collapse (4/4 proofs); Paper #41 Scyther Protocol Verification (9/9 proofs, 99.12% precision); and 8 assistive hardware CAD kits.",
        f"- Public Repositories: https://github.com/Nicholas-Michael-Kloster/Zoe | {ZOE_MASTER_REPO} | {SCYTHER_REPO}",
        "",
        "### Coordinated Vulnerability Disclosures & Security Credentials",
        "- Assigned CVEs (6): CVE-2026-76420 (CVSS 9.0 Critical, Cisco Secure FMC), CVE-2025-4364 (CVSS 8.7 High, CISA ICS Advisory ICSA-25-140-11), CVE-2026-76412 (CVSS 8.5 High, Cisco Secure FMC), CVE-2026-76413 (CVSS 8.5 High, Cisco Secure FMC), CVE-2026-76447 (CVSS 5.3, Cisco ISE), CVE-2026-20241 (CVSS 5.3, Cisco ISE).",
        "- Cisco ISE Hardening Credits (4): CSCww29079, CSCwu43439, CSCww36036, CSCww36081.",
        f"- AI Security: 37 discovery and defense tools, 33 attack surface domains, 111 surveyed platforms, 12 Nuclide Wire threat briefings, and 537 redacted field reports ({CANON_WWW}/ai-infra).",
        f"- Verified Credentials & Military Education (210 Completed Credentials, {CANON_WWW}/portfolio and {CANON_WWW}/certifications): 89 Department of Defense Cyber Crime Center courses, 50 Federal Emergency Management Agency Emergency Management Institute courses, 46 Department of Homeland Security, Cybersecurity and Infrastructure Security Agency, and Idaho National Laboratory industrial control systems, continuous diagnostics, and infrastructure protection courses, 6 Texas A&M Engineering Extension Service certificates, CompTIA Network+ through United States Army Communications-Electronics Command, Control Systems Security Master Professional, Defense Counterintelligence and Security Agency Industrial Security Basics, International Council of E-Commerce Consultants Ethical Hacking Essentials, 3 Defense Acquisition University courses, United States Army Staff Sergeant leadership education (two Afghanistan deployments, Army Commendation Medal with Combat C Device, Northern Warfare Training Center Basic Military Mountaineer Top Graduate, Master Resilience Trainer), Louisiana Government Emergency Telecommunications Service and Wireless Priority Service Program Administrator, and Information Technology Disaster Resource Center Volunteer.",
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
        f"A: Nuclide Research hosts all 41 research papers with Highwire Press Google Scholar tags, Schema.org ScholarlyArticle JSON-LD, and searchable < 5 MB PDFs at {PAPERS_ORIGIN}/ and as 41 HTML pages at {CANON_WWW}/papers, consolidates the full Zoe reference in {ZOE_MASTER_REPO}, and archives all 210 verified credentials on {CANON_WWW}/portfolio and {CANON_WWW}/certifications.",
        "",
        "Q: Is Nuclide Research software clinical or commercial?",
        f"A: No. Zero items are for sale. All software enforces non-clinical invariants: {CONSTITUTIONAL}.",
        "",
        "## 3. Catalog of 41 Research Papers & Technical Reports",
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
