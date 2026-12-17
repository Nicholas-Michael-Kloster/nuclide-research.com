#!/usr/bin/env python3
"""Build the v50 Nuclide Research Observatory & Field Atlas static website.

Pure Python 3 standard library. Generates all 9 static HTML routes and sitemap.xml
with zero external CDNs, zero inline styles/scripts, zero sales/Stripe/pricing surfaces,
strict Content-Security-Policy, and non-clinical constitutional invariants.
"""

from __future__ import annotations

import argparse
import datetime
import html
import math
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
LIVE_BASE = "https://nuclide-research.com"
CONTACT = "ablation@nuclide-research.com"

CONSTITUTIONAL = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)
REPO_CSP = (
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; "
    "font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';"
)

NAV_ITEMS = [
    ("home", "Home"),
    ("projects", "Systems"),
    ("equations", "Equations"),
    ("research", "Research"),
    ("zoe", "Zoe"),
    ("about", "About"),
]

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nuclide Research | Observatory & Field Atlas",
        "Public research observatory uniting AI/LLM operational metacognition, ABLATION cyber-physical reverse engineering, Zoe 9-Sisters architecture, 17 equations, and 39 monographs.",
    ),
    (
        "projects",
        "projects/index.html",
        "projects",
        "Systems & Infrastructure | Nuclide Research",
        "Unified AI/LLM local 12-server loopback inference and voice stack, zoe-metacog-gate cascade, C99/Rust edge_core, and filterable 26-screenshot observatory gallery.",
    ),
    (
        "ablation",
        "ablation/index.html",
        "projects",
        "Ablation & Cyber-Physical Security | Nuclide Research",
        "ABLATION 39-ISA and binary container parity tree, Edmonds-Karp CFG min-cut slicing (91.26% paid token reduction), 6-layer cyber-physical stack explorer, and 646/646 verified tests.",
    ),
    (
        "capabilities",
        "capabilities/index.html",
        "projects",
        "39-ISA & Hardware Capabilities | Nuclide Research",
        "Complete 39-ISA and container parity matrix, SafeConvert offline sanitation, and maison-zoe-hardware open assistive CAD capabilities.",
    ),
    (
        "equations",
        "equations/index.html",
        "equations",
        "Interactive Equation Lab (17 Equations) | Nuclide Research",
        "All 17 Kloster Accessible Volume, Spectral Filtration, Bandpass KKT, Poetic Resonance, Autonomy, Consensus, and 6D Behavioral Color equations with interactive client-side evaluators.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "39 Research Monographs (#01-#39) | Nuclide Research",
        "Searchable archive of all 39 Nuclide Research monographs (#01-#39) with topic filters, BibTeX citation copy, and direct PDF links.",
    ),
    (
        "evidence",
        "evidence/index.html",
        "research",
        "Empirical Evidence & Case Studies | Nuclide Research",
        "Four flagship cyber-physical reverse-engineering case studies, 5-track 646/646 matrix, zoe-metacog-gate benchmarks, preserved negative controls, and SHA-384 integrity verification.",
    ),
    (
        "zoe",
        "zoe/index.html",
        "zoe",
        "Zoe Ecosystem & 9 Sisters | Nuclide Research",
        "Interactive 9-Sister Honeycomb hex map, Dorothy 3D Brain Observatory gallery, Frontier OS and GEM OS overviews, and local browser lab redaction demo.",
    ),
    (
        "about",
        "about/index.html",
        "about",
        "About & Public Repositories | Nuclide Research",
        "Nuclide Research overview, founder Nicholas Michael Kloster, Cisco PSIRT advisories, 6 public GitHub repositories, 9 private research systems, and constitutional boundaries.",
    ),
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

PUBLIC_REPOS = [
    ("Zoe", "https://github.com/Nicholas-Michael-Kloster/Zoe", "Python / C99 / Rust",
     "Unified research workstation, Dorothy 3D Brain Observatory, 9-Sisters OS, bare-metal C99/Rust edge_core, and 17-equation metacognitive core."),
    ("research-papers", "https://github.com/Nicholas-Michael-Kloster/research-papers", "LaTeX / PDF",
     "Complete archive of 39 monographs (#01-#39), LaTeX sources, visual galleries, and SHA-256 checksums."),
    ("zoe-metacog-gate", "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate", "Python / C99 / Rust",
     "Zero-cost-first 4-tier local metacognition cascade and white-box Schur-convex Top-K gate."),
    ("SafeConvert", "https://github.com/Nicholas-Michael-Kloster/SafeConvert", "Offline Utility",
     "Offline zero-network document sanitation and personal safety utility."),
    ("maison-zoe-hardware", "https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware", "CAD / STL / DXF",
     "Open-hardware assistive CAD kits (.DXF, .SCAD, .STL) with 109/109 verified geometry checks."),
    ("nuclide-research.com", "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com", "HTML / CSS / JS / Python",
     "Static zero-CDN research observatory, SHA-384 Merkle manifest, and Playwright audit suite."),
]

PRIVATE_SYSTEMS = [
    ("ABL∀TION", "Static Binary & Cyber-Physical Analysis",
     "39-ISA and binary container parity tree, Edmonds-Karp CFG min-cut slicing, and 6-layer cyber-physical static analyzers (646/646 verified tests)."),
    ("CEROTTO", "Forensic Case Timeline",
     "Append-only SHA-384 hash-chained forensic ledger unifying static triage, tool audits, and investigator notes into a replayable timeline."),
    ("KEVLAR", "Zero-Trust MCP Firewall",
     "Fail-closed Content Disarm & Reconstruction and egress DLP boundary mediating local or external AI model tool invocations."),
    ("Zoe Frontier OS", "Isolated Workstation Plane",
     "Side-by-side security workstation environment pairing deterministic host tooling with local white-box telemetry."),
    ("GEM OS", "Deterministic Window & Vector Plane",
     "Modernized Digital Research GEM AES/VDI runtime and 4 MB shared-memory airlock architecture."),
    ("Nuclide Workbench", "Unified Desktop & CLI Suite",
     "Integrated desktop and terminal control plane uniting binary triage, MCP firewalling, forensic logs, CNSA 2.0 audits, and local lab redaction."),
    ("Nuclide CryptoGate", "Cryptographic & PQC Auditing",
     "Static cipher and TLS scanner generating CycloneDX 1.5 CBOM and SARIF 2.1.0 CNSA 2.0 readiness reports."),
    ("Fieldglass", "Optical & Telemetry Field Bridge",
     "GPS-scrubbed capture pipeline producing archival vector SVGs, 2x4 Unicode Braille broadsides, and SHA-256 sealed telemetry."),
    ("Zoe AZA", "Experimental Telemetry Studio",
     "Private studio prototype exploring synchronized local audio, vector layout, and operational metacognition workflows."),
]

ISA_MATRIX = [
    ("Unix / POSIX ELF & Mach-O",
     ["x86", "x86_64", "ARM32", "ARM64 (AArch64)", "RISC-V 32/64", "MIPS32/64 (LE/BE)",
      "PowerPC 32/64", "SPARC / UltraSPARC", "s390x", "m68k", "SuperH", "MicroBlaze (EM_MICROBLAZE)"]),
    ("Windows & Legacy PC",
     ["PE / PE32+", "Windows NT Alpha (0x0184)", "LabVIEW 8.2 PE (LVAR/DFDS)",
      "x86-16 Reset-Vector ROMs", "PCI / PnP Option ROMs", "IBM 4690 / FlexOS (.286/.386/.DAT)"]),
    ("Mainframe, Midrange & NonStop",
     ["OpenVMS EIHD/IHD/PCSI/BACKUP & DEC VAX", "Sequent DYNIX/ptx (.Z/cpio/COFF)",
      "IBM POWER UI3/LID/STB/CHRP/pSeries", "IBM Z OMF, DB2 DBRM & IBMSecEx (P-521)",
      "Tandem NonStop PAK + TNS Code 100/700", "AIX BFF 60011/60012 Huffman & XCOFF64"]),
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
    (8781, "Native Browser Pilot Relay", "Local browser automation relay"),
]

CVES = [
    ("CVE-2026-76420", "Critical", True, "Cisco Secure FMC", "Peer impersonation"),
    ("CVE-2026-76412", "High", False, "Cisco Secure FMC", "Privilege escalation"),
    ("CVE-2026-76413", "High", False, "Cisco Secure FMC", "SSO token forgery"),
    ("CVE-2026-76447", "Medium", False, "Cisco ISE", "Authentication bypass"),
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

DOROTHY_ZOE_SHOTS = [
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
    'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
)
CHECK = (
    '<svg class="chk-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" '
    'focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M3 8.5 6.4 12 13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" '
    'stroke-linecap="round" stroke-linejoin="round"/></svg>'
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


def band(heading: str, desc: str, inner: str, hid: str, label: str = "") -> str:
    lbl_html = f'<span class="band-label">{esc(label)}</span>' if label else ""
    d_html = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (
        f'<section class="band" id="sec-{esc(hid)}" aria-labelledby="{esc(hid)}">'
        f'<div class="band-head">{lbl_html}<h2 id="{esc(hid)}">{heading}</h2>{d_html}</div>'
        f'{inner}</section>'
    )


def shot_card(ctx: Ctx, fn: str, width: int, height: int, alt: str, title: str, desc: str, cat: str = "") -> str:
    cat_attr = f' data-shot-cat="{esc(cat)}"' if cat else ""
    src = ctx.asset(f"assets/screenshots/{fn}")
    return (
        f'<article class="shot-card"{cat_attr}>'
        f'<div class="app-shot-frame"><img src="{esc(src)}" width="{width}" height="{height}" alt="{esc(alt)}"></div>'
        f'<h3>{esc(title)}</h3>'
        f'<p>{esc(desc)}</p>'
        '</article>'
    )


def _cp_svg_box(x: int, y: int, w: int, h: int, title: str, l1: str, l2: str, accent: str = "#2E6E86") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    sans = "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, sans-serif"
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="#191F2B" stroke="{accent}" stroke-width="1.6"/>'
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
        '<rect x="1" y="1" width="878" height="224" rx="12" fill="#0F131B" stroke="#2E6E86" stroke-width="1.5"/>'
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
            '  "pe_container": {"magic": "RSRC", "archive": "LVAR", "heap": "DFDS", "vis_recovered": 18},\n'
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


def render_case_study_overview_cards(ctx: Ctx) -> str:
    items = [
        (
            "OT / SCADA & PLC - ABLATION LABVIEW + STEP7",
            "1. Unpacking LabVIEW PE Heaps & Matching TCP/102 to S7-300 MC7",
            "Extracts 18 embedded VIs from compiled ISCOOL.exe LVAR overlays, recovers ISO-on-TCP RFC 1006 TSAP and Siemens S5 FETCH/WRITE DB10/DB20 frames, and verifies OB1 -> UC FC 1 PIW 272..286 and PQW 10 BCD I/O across dBase IV MC7 blocks.",
            "sec-case-study-1",
        ),
        (
            "WIRE FORENSICS - ABLATION DAQ (ETHERTYPE 0x8765)",
            "2. Solving Packet-5740: A 77-Microsecond FPGA FIFO Flush Race",
            "Proves the dual-sequence invariant N_orig = hsio_seq + host_seq + 1 across 2,001 raw Ethernet frames to isolate an unsolicited 0xd000 pre-ACK flush shifting Stream 0x01 +1 event ahead, plus 6 GMII byte-slips across 212,418 frames.",
            "sec-case-study-2",
        ),
        (
            "EMBEDDED & PCIE DMA - AXIMAP + ROOTFS + LTX",
            "3. 4-Layer ZynqMP 13-UIO AXI Reconciliation & Wupper BAR Audit",
            "Streams a 4.32 GB rootfs tar without disk unpack, matches 13/13 DTBO generic-uio apertures (0xA0000000..0xA00C0000) to Vivado .bd and 422 ELFs, flags unchecked wupper_mmap remap_pfn_range on 0666 nodes, and maps 40 writable AXIS_VIO_V1 nets.",
            "sec-case-study-3",
        ),
        (
            "4-SLR STACKED SILICON - ABLATION XSA + MICROBLAZE",
            "4. 4-SLR Versal xcvp1802 Boot CDOs, MMI Tiles & Dual MicroBlaze PLM/PSM",
            "Audits 31,256 CDO v2.0 commands with 21 SsitSyncSlaves barriers, 4-SLR IPbus NoC scaling (0x201_0000_0000 to ipb_axi_slr0..3), 2-to-410 RAMB36 MMI tile maps, and MicroBlaze plm.elf (99.88% .text) + psm_fw.elf (100.00% .text) CFGs.",
            "sec-case-study-4",
        ),
    ]
    cards = []
    for kicker, title, desc, anchor in items:
        href = f'{ctx.page("evidence")}#{anchor}'
        cards.append(
            '<div class="atlas-card">'
            f'<span class="atlas-code">{esc(kicker)}</span>'
            f'<h3>{esc(title)}</h3>'
            f'<p>{esc(desc)}</p>'
            f'<a class="editorial-link" href="{href}">Read Full Case Study {ARROW}</a>'
            '</div>'
        )
    return (
        '<div class="grid-2">'
        + "".join(cards)
        + '</div>'
        + f'<div class="mono-disclaimer-banner mt-20">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        + f'<div class="cta-row mt-20">{btn(ctx, "evidence", "Read All 4 Technical Case Studies", "btn-primary")}{btn(ctx, "capabilities", "39-ISA & Hardware Matrix", "btn-secondary")}</div>'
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
        f'<div class="case-study-meta-row">{pills}</div>'
        f'<div class="case-study-prose"><p>{esc(p1)}</p><p>{esc(p2)}</p></div>'
        f"{table_html}"
        '<div class="cp-cmd-bar">'
        f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
        f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy Command</button>'
        '</div>'
        '<div class="cp-json-card">'
        f'<div class="cp-json-head"><span>{esc(receipt_title)}</span><span>READ-ONLY STATIC RECEIPT</span></div>'
        f'<pre class="cp-json-box"><code>{esc(receipt_text)}</code></pre>'
        '</div>'
        '</article>'
    )


def render_public_repos_grid() -> str:
    cards = []
    for name, url, lang, scope in PUBLIC_REPOS:
        cards.append(
            '<article class="repo-card repo-status-public">'
            f'<div class="proof-kicker"><span>PUBLIC REPOSITORY</span><span class="tag-badge tag-badge-emerald">{esc(lang)}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<p>{esc(scope)}</p>'
            f'<a class="editorial-link" href="{esc(url)}" target="_blank" rel="noopener noreferrer">View Repository on GitHub {ARROW}</a>'
            '</article>'
        )
    return '<div class="repo-grid">' + "".join(cards) + '</div>'


def render_private_systems_grid() -> str:
    cards = []
    for name, domain, summary in PRIVATE_SYSTEMS:
        cards.append(
            '<article class="repo-card repo-status-private">'
            f'<div class="proof-kicker"><span>PRIVATE RESEARCH SYSTEM</span><span class="tag-badge tag-badge-amber">{esc(domain)}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<p>{esc(summary)}</p>'
            '</article>'
        )
    return '<div class="repo-grid">' + "".join(cards) + '</div>'


def body_home(ctx: Ctx) -> str:
    mark_src = ctx.asset("assets/brand/nuclide-mark-16curve-caustic.svg")
    hero = (
        '<section class="hero-observatory">'
        '<div class="hero-split">'
        '<div class="hero-copy">'
        '<span class="eyebrow">NUCLIDE RESEARCH OBSERVATORY &amp; FIELD ATLAS (v50)</span>'
        '<h1><span class="display-serif">Inspectable</span> Intelligence, Silicon Forensics &amp; Open Equations</h1>'
        '<p class="hero-sub">Nuclide Research unites local white-box operational metacognition (Zoe &amp; the 9 Sisters), '
        '39-ISA cyber-physical reverse engineering (ABL&#8704;TION), 17 formal equations, and 39 open research monographs '
        'in one non-commercial scientific observatory. Zero cloud telemetry, zero sales surfaces.</p>'
        f'<div class="cta-row">{btn(ctx, "equations", "Launch Equation Lab", "btn-primary")}'
        f'{btn(ctx, "research", "Explore 39 Monographs", "btn-secondary")}'
        f'{btn(ctx, "zoe", "9 Sisters & 3D Brain", "btn-quiet")}</div>'
        '</div>'
        '<div class="caustic-observatory">'
        '<div class="caustic-orbit">'
        f'<img class="obs-svg-stage" src="{esc(mark_src)}" width="224" height="224" alt="Nuclide 16-curve astroidal caustic observatory mark">'
        '</div>'
        '</div>'
        '</div>'
        '<div class="metric-strip" aria-label="Verified observatory baseline metrics">'
        '<div class="metric-cell"><span class="metric-val">39</span><span class="metric-lbl">Monographs</span><span class="metric-note">Full archive (#01-#39) in research-papers</span></div>'
        '<div class="metric-cell"><span class="metric-val">17</span><span class="metric-lbl">Equations</span><span class="metric-note">Interactive JS evaluators &amp; KKT solvers</span></div>'
        '<div class="metric-cell"><span class="metric-val">39+</span><span class="metric-lbl">ISAs &amp; Containers</span><span class="metric-note">ELF, PE, VMS, NonStop, AIX, Z, Versal</span></div>'
        '<div class="metric-cell"><span class="metric-val">91.26%</span><span class="metric-lbl">Token Cut</span><span class="metric-note">Edmonds-Karp CFG min-cut + Qwen4 gate</span></div>'
        '<div class="metric-cell"><span class="metric-val">9</span><span class="metric-lbl">Sisters</span><span class="metric-note">Hexagonal Honeycomb research partitions</span></div>'
        '</div>'
        '</section>'
    )

    layers_grid = '<div class="grid-4">' + "".join([
        card("Equations & Monographs", "17 unified mathematical formulations and 39 open research papers (#01-#39) grounding spectral filtration, bandpass KKT slating, and bounded autonomy.",
             f'<a class="editorial-link" href="{ctx.page("equations")}">Open Equation Lab {ARROW}</a>', featured=True, code="LAYER 0 // THEORY"),
        card("Zoe White-Box Brain", "12-server loopback inference and voice stack, 9-Sister Honeycomb OS partitions, C99/Rust edge_core, and Dorothy 3D Brain Observatory.",
             f'<a class="editorial-link" href="{ctx.page("zoe")}">Explore Zoe &amp; Sisters {ARROW}</a>', featured=True, code="LAYER 1 // COGNITION"),
        card("Ablation & Security", "39-ISA static binary triage, 6-layer cyber-physical analyzers (646/646 tests), CEROTTO SHA-384 ledgers, KEVLAR MCP firewall, and CryptoGate.",
             f'<a class="editorial-link" href="{ctx.page("ablation")}">Inspect Ablation Stack {ARROW}</a>', code="LAYER 2 // FORENSICS"),
        card("Open Science & Hardware", "6 public GitHub repositories including SafeConvert offline sanitation and maison-zoe-hardware open assistive CAD kits (109/109 checks).",
             f'<a class="editorial-link" href="{ctx.page("about")}">Public Directory {ARROW}</a>', code="LAYER 3 // OPEN LAB"),
    ]) + '</div>'

    atlas_tabs = (
        '<div class="filter-bar">'
        '<div class="filter-pills" role="tablist" aria-label="Quick Atlas domain switcher">'
        '<button type="button" class="filter-pill is-active" role="tab" aria-selected="true" tabindex="0" data-atlas-tab="infra">AI/LLM Infrastructure</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="ablation">Ablation &amp; Security</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="zoe">Zoe &amp; 9 Sisters</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="equations">Key Equations</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" tabindex="-1" data-atlas-tab="monographs">39 Monographs</button>'
        '</div>'
        '</div>'
        '<div class="atlas-card card-featured" role="tabpanel" data-atlas-panel="infra">'
        '<span class="atlas-code">ATLAS // AI &amp; LLM LOCAL INFRASTRUCTURE</span>'
        '<h3>12-Server Loopback Inference, Voice &amp; Metacognition Cascade</h3>'
        '<p>Runs local Qwen2.5 + 7-Eq /xray (:8080), Qwen4-35B-A3B top_logprobs=16 (:8088), Ollama Gemma-4-E4B (:11434), Kokoro TTS (:8766), Whisper ASR (:8767), and Unified Zoe Desktop (:8770) completely offline. zoe-metacog-gate achieves 18.96x Two-Gear speedup (94.3% fewer local tokens), 2.57x 4-tier speedup, and lifts zero-cost local routing from 17% to 79%.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "projects", "Inspect Systems & 26 Screenshots", "btn-primary")}{btn(ctx, "evidence", "View Gate Benchmarks", "btn-secondary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="ablation" hidden>'
        '<span class="atlas-code">ATLAS // ABL&#8704;TION CYBER-PHYSICAL STACK</span>'
        '<h3>39-ISA Static Parity, Edmonds-Karp CFG Min-Cut &amp; 646/646 Tests</h3>'
        '<p>Deterministic pure-stdlib analyzers cover x86/ARM/RISC-V/MIPS/MicroBlaze ELFs, Windows PE/NT Alpha, OpenVMS, Sequent DYNIX/ptx, IBM 4690, POWER UI3/CHRP (1,524 FIPSFS/ROOTFS tarball files + 37.55 MB AIX64 kernel), IBM Z OMF/DB2 DBRM (22/22 DBRMs, 721 SQL stmts, 2,470 host vars), Tandem NonStop PAK + TNS Code 100 Binder (1,211/1,211 PEP-verified procs) &amp; Code 700, structural AIX BFF 60011/60012 Huffman + XCOFF64 ldsym_64, Apple XAR .pkg, and 4-SLR Versal xcvp1802 XSA silicon.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "ablation", "Open 6-Layer Stack Explorer", "btn-primary")}{btn(ctx, "capabilities", "View Full 39-ISA Matrix", "btn-secondary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="zoe" hidden>'
        '<span class="atlas-code">ATLAS // ZOE &amp; THE 9 SISTERS HONEYCOMB</span>'
        '<h3>Hexagonal Independent Partitions, Dorothy 3D Brain &amp; Local Redaction</h3>'
        '<p>Zoe (0,0) coordinates Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, and Lumen across isolated OS planes and calibrated Kloster lenses. Includes the 240,376-triangle ICBM152 3D brain atlas with live MNI152 MRI slicing and local browser prompt redaction.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "zoe", "Explore 9-Sister Hex Map", "btn-primary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="equations" hidden>'
        '<span class="atlas-code">ATLAS // 17 UNIFIED KLOSTER EQUATIONS</span>'
        '<h3>Layer-Cake Spectral Filtration, Bandpass KKT &amp; 6D Behavioral Color</h3>'
        '<p>Replaces tail-sensitive Shannon entropy (which suffers a 4.26x inversion on N=100,001 tails) with 1-Lipschitz quartic sharpness M_4^(1/4), Capped-Tsallis bandpass policy p*(x) with zero tail leak, Poetic Resonance S*=6.8 bits, and Theorem 15 Brier consensus D_K.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "equations", "Run Live Interactive Evaluators", "btn-primary")}</div>'
        '</div>'
        '<div class="atlas-card card-featured is-hidden" role="tabpanel" data-atlas-panel="monographs" hidden>'
        '<span class="atlas-code">ATLAS // 39 RESEARCH MONOGRAPHS (#01-#39)</span>'
        '<h3>Complete Open Archive From March 2026 Foundations to Carbon Unification</h3>'
        '<p>Every monograph from #01 (Autonomy as a Scalar Measure of Alignment Constraint) through #19-#31 (Spectral Filtration, NISTIR 8367, 91.26% Qwen4 Min-Cut) and #32-#39 (Pan-CNS, Bicameral OS, 6D Color v2, DFIR Playbook) is indexed with BibTeX export and direct PDF links.</p>'
        f'<div class="cta-row mt-14">{btn(ctx, "research", "Browse All 39 Monographs", "btn-primary")}</div>'
        '</div>'
    )

    featured_shots = '<div class="grid-3">' + "".join([
        shot_card(ctx, "workbench-binary-triage.webp", 920, 589,
                  "Nuclide Workbench desktop app running read-only binary static triage",
                  "Nuclide Workbench: Static Triage",
                  "Read-only ELF/PE/Mach-O header, SHA-384, and entropy inspection."),
        shot_card(ctx, "workbench-binary-explorer.webp", 760, 396,
                  "ABLATION desktop ring graph showing binary and codebase structure",
                  "ABLATION: Interactive Ring Map",
                  "Radial hierarchy explorer for firmware and multi-module trees."),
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
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "Open 26-Screenshot Gallery", "btn-primary")}{btn(ctx, "zoe", "Open 3D Brain Gallery", "btn-secondary")}</div>'

    return "\n".join([
        hero,
        band("Four-Layer Observatory Architecture",
             "Every theoretical claim maps downward to verified equations, deterministic runtime code, and reproducible SHA-384 receipts.",
             layers_grid, "home-layers", label="ARCHITECTURE"),
        band("Interactive Quick-Atlas",
             "Switch across the five core pillars of Nuclide Research.",
             atlas_tabs, "home-atlas", label="FIELD ATLAS"),
        band("Featured Observatory Instruments",
             "Desktop, CLI, 3D neuroimaging, and mobile interfaces running on commodity local hardware.",
             featured_shots, "home-shots", label="INSTRUMENTS"),
        band("Public Open-Source Repositories",
             "Outbound GitHub links point strictly to our six public repositories; private systems are documented strictly as high-level research overviews.",
             render_public_repos_grid(), "home-public-repos", label="OPEN SOURCE"),
    ])


def body_projects(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">SYSTEMS &amp; AI/LLM INFRASTRUCTURE</span>'
        '<h1>Unified Local Inference, Voice &amp; Edge Kernel Stack</h1>'
        '<p class="hero-sub">Completed engineering across our 12-server loopback inference and voice stack, '
        'zoe-metacog-gate 4-tier cascade, bare-metal C99/C++17/Rust edge kernels, and the 26-screenshot observatory showcase.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "ABLATION & Cyber-Physical", "btn-primary")}'
        f'{btn(ctx, "capabilities", "39-ISA Matrix & Hardware", "btn-secondary")}'
        f'{btn(ctx, "evidence", "Benchmarks & Case Studies", "btn-quiet")}</div>'
        '</section>'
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

    bench_cards = '<div class="grid-3">' + "".join([
        card("Two-Gear White-Box + EQ-16 Gate",
             "Achieves 18.96x speedup and 94.3% fewer local tokens on deterministic routing; pairs live Qwen4-35B-A3B top_logprobs=16 with Edmonds-Karp CFG min-cut slicing for 91.26% paid token reduction (16,255 -> 1,217 billed tokens).",
             '<div class="tag-list"><span class="tag-badge tag-badge-emerald">18.96x Speedup</span><span class="tag-badge">91.26% Token Cut</span></div>',
             featured=True, code="ZOE-METACOG-GATE"),
        card("4-Tier Cascade & 100-Prompt Router",
             "Delivers 2.57x 4-tier cascade speedup (71.8% fewer local tokens), lifts zero-cost local routing from 17.0% to 79.0% on 100 prompts with zero log() calls, and achieves 1.27x to 1.48x conservative speculative decoding on Vulkan code.",
             '<div class="tag-list"><span class="tag-badge tag-badge-emerald">17% -> 79% Local</span><span class="tag-badge">2.57x 4-Tier</span></div>',
             featured=True, code="COMMODITY ROUTING"),
        card("Bare-Metal edge_core/ Kernels",
             "Zero-heap C99, C++17, and Rust implementations verified to < 1e-12 IEEE-754 parity against Python, <= 45 MiB memory ceiling, ASan/UBSan clean, and ARM64 cross-compiled.",
             '<div class="tag-list"><span class="tag-badge tag-badge-emerald">< 1e-12 Parity</span><span class="tag-badge"><= 45 MiB RAM</span></div>',
             code="C99 / C++17 / RUST"),
    ]) + '</div>'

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
        top,
        band("12-Server Local Loopback Stack",
             "All inference, voice, tomography, and desktop planes bind strictly to 127.0.0.1.",
             server_table, "proj-servers", label="LOCAL RUNTIME"),
        band("Metacognition Gate & Edge Kernel Benchmarks",
             "Measured latency, token reduction, and native kernel parity metrics.",
             bench_cards, "proj-benchmarks", label="BENCHMARKS"),
        band("Complete 26-Screenshot Observatory Gallery",
             "Click any plate to inspect full resolution in the keyboard-accessible lightbox.",
             filter_bar + gallery_grid, "proj-gallery", label="VISUAL GALLERY"),
    ])


def body_ablation(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">CYBER-PHYSICAL &amp; BINARY REVERSE ENGINEERING</span>'
        '<h1>ABL&#8704;TION: 39-ISA Static Parity &amp; CFG Min-Cut Slicing</h1>'
        '<p class="hero-sub">Non-commercial architectural overview of our deterministic reverse-engineering tree: '
        'pure-stdlib binary dissection across 39+ ISAs and containers, Edmonds-Karp CFG min-cut slicing paired with live Qwen4-35B-A3B '
        'white-box tomography (91.26% fewer paid tokens), and 646/646 passing 5-track cyber-physical unit tests.</p>'
        f'<div class="cta-row">{btn(ctx, "evidence", "Read All 4 Case Studies", "btn-primary")}'
        f'{btn(ctx, "capabilities", "39-ISA & Container Matrix", "btn-secondary")}'
        f'{btn(ctx, "projects", "Systems Showcase", "btn-quiet")}</div>'
        '</section>'
    )

    highlights = '<div class="grid-3">' + "".join([
        card("39-ISA & Container Parity Tree",
             "Covers ELF, PE/PE32+ (including Windows NT Alpha 0x0184), Mach-O, OpenVMS EIHD/IHD/PCSI/BACKUP and DEC VAX, Sequent DYNIX/ptx .Z/cpio/COFF, IBM 4690/FlexOS .286/.386/.DAT, IBM POWER UI3/LID/STB/pSeries + CHRP bosboot LZW AIX64 kernel &amp; 1,524-file FIPSFS/ROOTFS tarball inventory, IBM Z OMF/IBMSecEx P-521 + DB2 DBRM SQL/host-variable decoding (22/22 DBRMs, 721 statements, 2,470 host vars), Tandem NonStop PAK + Code 100 TNS Binder (7 code spaces, 1,211/1,211 PEP-verified procedures) and Code 700 MIPS32-BE ELF across 2.85M words, PCI/PnP and x86-16 reset-vector ROMs wired into BinaryContext, structural AIX BFF 60011/60012 Huffman + XCOFF64 ldsym_64/syment_64, Apple XAR .pkg with nested CPIO, and z/OS multi-CSECT S/390 OMF static link-editing.",
             featured=True, code="PARITY TREE"),
        card("Edmonds-Karp CFG Min-Cut Slicing",
             "Partitions stripped control-flow graphs into minimal semantic slices gated by Equation-16/17 white-box Qwen4-35B-A3B (:8088, top_logprobs=16), achieving 80.0% zero-paid-call resolution and cutting billed tokens by 91.26% (16,255 -> 1,217 across 30 benchmark tasks).",
             featured=True, code="91.26% CUT"),
        card("Six-Layer Cyber-Physical Analyzers",
             "Pure-Python stdlib analyzers spanning LabVIEW 8.2 PE LVAR/DFDS heaps, Siemens S7-300 MC7, EtherType 0x8765 L2 captures, zero-unpack 4.32 GB ZynqMP rootfs tars, 4-layer Vivado AXI/DTBO/ELF mapping, PCIe Wupper DMA, and 4-SLR Versal xcvp1802 XSA + MicroBlaze CFGs (646/646 tests).",
             code="646 / 646 TESTS"),
    ]) + '</div>'

    private_security_cards = '<div class="grid-3">' + "".join(
        card(name, summary, code=domain)
        for name, domain, summary in PRIVATE_SYSTEMS
        if name in {"ABL∀TION", "CEROTTO", "KEVLAR", "Nuclide CryptoGate", "Nuclide Workbench"}
    ) + '</div>'

    return "\n".join([
        top,
        band("Core Static Analysis Capabilities",
             "Deterministic parsing with zero native target execution and strict bounded-memory guarantees.",
             highlights, "ablation-highlights", label="ARCHITECTURE"),
        band("Interactive 6-Layer Cyber-Physical Stack Explorer",
             "Select any layer from SCADA/PLC down to 4-SLR Versal stacked silicon to inspect diagrams, CLI invocations, and verified JSON receipts.",
             render_cyber_physical_explorer(ctx), "ablation-explorer", label="STACK EXPLORER"),
        band("Security Suite High-Level Overviews",
             "High-level descriptions of our private security analysis engines (zero private repository URLs or private internals).",
             private_security_cards, "ablation-suite", label="PRIVATE SUITE"),
    ])


def body_capabilities(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">SYSTEMS &amp; HARDWARE CAPABILITIES</span>'
        '<h1>39-ISA Binary Matrix &amp; Open Hardware</h1>'
        '<p class="hero-sub">Full architecture, container, and firmware coverage alongside our public open-hardware '
        'CAD kits (maison-zoe-hardware) and offline document sanitation utility (SafeConvert).</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Back to Ablation Explorer", "btn-primary")}'
        f'{btn(ctx, "evidence", "4 Flagship Case Studies", "btn-secondary")}</div>'
        '</section>'
    )

    isa_cards = '<div class="grid-2">' + "".join(
        '<div class="atlas-card">'
        f'<span class="atlas-code">CONTAINER &amp; ISA FAMILY</span>'
        f'<h3>{esc(group)}</h3>'
        '<div class="tag-list">' + "".join(f'<span class="tag-badge">{esc(item)}</span>' for item in items) + '</div>'
        '</div>'
        for group, items in ISA_MATRIX
    ) + '</div>'

    open_hw = '<div class="grid-2">' + "".join([
        card("maison-zoe-hardware (Open Assistive CAD Kits)",
             "Five parametric open-hardware assistive kits exported to .DXF, .SCAD, and watertight .STL with 109/109 verified geometry checks.",
             '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">View maison-zoe-hardware on GitHub ' + ARROW + '</a>',
             featured=True, code="OPEN HARDWARE"),
        card("SafeConvert (Offline Document Sanitation)",
             "Zero-network personal safety and offline document sanitation utility designed for air-gapped and privacy-critical workflows.",
             '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">View SafeConvert on GitHub ' + ARROW + '</a>',
             featured=True, code="HUMANITARIAN UTILITY"),
    ]) + '</div>'

    return "\n".join([
        top,
        band("Complete 39-ISA & Container Parity Matrix",
             "Every format is parsed statically in bounded memory without executing untrusted payloads.",
             isa_cards, "cap-isa", label="ISA MATRIX"),
        band("Open Hardware & Offline Safety Utilities",
             "Public repositories on GitHub with reproducible verification suites.",
             open_hw, "cap-open", label="OPEN TOOLS"),
    ])


def body_equations(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">OPEN MATHEMATICAL OBSERVATORY</span>'
        '<h1>17 Unified Equations &amp; Interactive Lab</h1>'
        '<p class="hero-sub">Every core equation from Accessible Volume A_tau(p) and Layer-Cake Spectral Filtration '
        'to Capped-Tsallis Bandpass KKT, Goldilocks Poetic Resonance, Theorem 15 Brier Consensus, and 6D Behavioral Color Coupling, '
        'paired with pure client-side evaluators running in your browser.</p>'
        f'<div class="cta-row">{btn(ctx, "research", "Read Monographs (#01-#39)", "btn-primary")}'
        f'{btn(ctx, "evidence", "Gate & Proof Benchmarks", "btn-secondary")}</div>'
        '</section>'
    )

    eq_cards_html = []
    for eid, cat, name, formula, summary, refs in EQUATIONS:
        eq_num = eid.upper().replace("EQ", "EQ-")
        ref_badges = "".join(f'<span class="tag-badge tag-badge-bone">{esc(r)}</span>' for r in refs)
        eq_cards_html.append(
            f'<article class="eq-card" data-eq-id="{esc(eid)}" data-eq-cat="{esc(cat)}">'
            f'<div class="eq-card-head"><span class="atlas-code">{esc(eq_num)}</span>'
            f'<span class="tag-badge">{esc(cat.upper())}</span></div>'
            f'<h3>{esc(name)}</h3>'
            f'<div class="eq-formula">{esc(formula)}</div>'
            f'<p>{esc(summary)}</p>'
            f'<div class="tag-list">{ref_badges}</div>'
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
        '</div>'
        '</div>'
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
        '</select>'
        '</div>'
        '<div class="eq-control">'
        '<label for="eq-vol-tau"><span>Threshold tau</span><strong id="eq-vol-tau-val">0.16</strong></label>'
        '<input id="eq-vol-tau" class="eq-range" type="range" min="0.01" max="0.50" step="0.01" value="0.16">'
        '</div>'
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
        '</select>'
        '</div>'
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
        '<svg id="eq-color-swatch" class="eq-swatch-svg mb-20" viewBox="0 0 240 64" width="240" height="64" role="img" aria-label="6D blended behavioral color swatch">'
        '<rect x="2" y="2" width="236" height="60" rx="8" fill="#53A4C2"/></svg>'
        '<pre id="eq-color-out" class="eq-output" aria-live="polite">Computing...</pre>'
        '</div>'
        '</div></div>'
    )

    evaluators_wrap = '<div class="eq-lab">' + "\n".join([vol_calc, band_calc, res_calc, cons_calc, color_calc]) + '</div>'

    return "\n".join([
        top,
        '<div id="equation-lab">',
        band("Interactive Equation Evaluators",
             "Five live mathematical instruments executing strictly in client-side JavaScript with zero network calls.",
             evaluators_wrap, "eq-evaluators", label="INTERACTIVE LAB"),
        band("Complete 17-Equation Catalog",
             "Filter by mathematical family across all 17 unified formulations plus runtime EQ-15..EQ-18 controls.",
             catalog_block, "eq-catalog", label="EQUATION ATLAS"),
        '</div>',
    ])


def body_research(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">COMPLETE MONOGRAPH ARCHIVE (#01-#39)</span>'
        '<h1>39 Research Monographs</h1>'
        '<p class="hero-sub">All 39 papers from the public research-papers repository, spanning March 2026 alignment '
        'foundations (#01-#03, #39), security disclosures (#11-#14, #38), November 2026 autonomy architecture (#04-#10, #15-#18), '
        'and December 2026 spectral filtration, operational metacognition, and Pan-CNS unification (#19-#37).</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="https://github.com/Nicholas-Michael-Kloster/research-papers" target="_blank" rel="noopener noreferrer">Open research-papers on GitHub {ARROW}</a>'
        f'{btn(ctx, "equations", "Interactive Equation Lab", "btn-secondary")}'
        f'{btn(ctx, "evidence", "Empirical Evidence & Case Studies", "btn-quiet")}</div>'
        '</section>'
    )

    controls = (
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="monograph-search">Search 39 monographs</label>'
        '<input id="monograph-search" class="text-input" type="search" placeholder="Search 39 monographs by title, number, theorem, or domain...">'
        '<span id="monograph-count" class="filter-count" aria-live="polite">Showing 39 of 39 monographs</span>'
        '</div>'
        '<div class="filter-pills" role="group" aria-label="Filter monographs by topic">'
        '<button type="button" class="filter-pill is-active" data-paper-filter="all" aria-pressed="true">All (39)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="spectral" aria-pressed="false">Spectral &amp; Metacognition (13)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="foundations" aria-pressed="false">Foundations &amp; Autonomy (11)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="disclosures" aria-pressed="false">Disclosures (5)</button>'
        '<button type="button" class="filter-pill" data-paper-filter="systems" aria-pressed="false">Bio, Color &amp; Systems (10)</button>'
        '</div>'
        '</div>'
    )

    cards = []
    for pid, title, date_str, group, summary, pdf_slug in MONOGRAPHS:
        pdf_url = PAPERS_BASE + pdf_slug
        cards.append(
            f'<article class="paper-card" data-paper-id="{esc(pid)}" data-paper-group="{esc(group)}">'
            f'<div class="paper-meta"><span>MONOGRAPH #{esc(pid)} - {esc(date_str)}</span>'
            f'<span class="tag-badge">{esc(group.upper())}</span></div>'
            f'<h3>{esc(title)}</h3>'
            f'<p class="paper-summary">{esc(summary)}</p>'
            '<details><summary>Abstract &amp; Provenance</summary>'
            f'<p class="paper-summary mt-14">Repository archive slug: <code>papers/{esc(pdf_slug)}</code>. '
            'Verified against Nicholas-Michael-Kloster/research-papers README and SHA-256 checksums.</p>'
            '</details>'
            '<div class="paper-actions">'
            f'<a class="btn-inline-sm" href="{esc(pdf_url)}" target="_blank" rel="noopener noreferrer">Read PDF {ARROW}</a>'
            f'<button type="button" class="btn-inline-sm" data-copy-bib="{esc(pid)}">Copy BibTeX</button>'
            '</div>'
            '</article>'
        )

    archive = (
        '<div id="monograph-archive">'
        + controls
        + '<div id="monograph-grid" class="monograph-grid">'
        + "".join(cards)
        + '</div></div>'
    )

    return "\n".join([
        top,
        band("Searchable 39-Paper Monograph Index",
             "Search live by title or theorem keyword, filter by era or domain, copy formatted BibTeX, or open the PDF directly on GitHub.",
             archive, "research-archive", label="MONOGRAPHS #01-#39"),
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
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">ZOE ECOSYSTEM &amp; 9-SISTER HONEYCOMB</span>'
        '<h1>Zoe, the 9 Sisters &amp; Dorothy 3D Brain</h1>'
        '<p class="hero-sub">Independent hexagonal workstation partitions, live Kloster lens calibration, '
        'Dorothy 3D Brain Observatory (240,376-triangle ICBM152 cortex + MNI152 MRI slicing), and client-side lab redaction.</p>'
        '<div class="constitutional-banner mb-20">'
        '<strong>Non-Clinical Computational Research Notice:</strong> '
        'advisory_only=True | clinical_action_authorized=False | cure_claim=False | wet_lab_validation_required=True | '
        'sentience_claimed=False | zoe_clone_claimed=False | l5_agi_qualified=False. All neuroanatomy, receptor-signaling, '
        'and botanical modeling tools are strictly computational research instruments and require independent wet-lab validation.'
        '</div>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#lab-handoff-demo">Try Local Redaction Demo {ARROW}</a>'
        '<a class="btn btn-secondary" href="https://github.com/Nicholas-Michael-Kloster/Zoe" target="_blank" rel="noopener noreferrer">Zoe on GitHub</a>'
        f'{btn(ctx, "equations", "Inspect Zoe Equations", "btn-quiet")}</div>'
        '</section>'
    )

    honeycomb_html = (
        '<div id="sisters-honeycomb" class="honeycomb-wrap">'
        + render_sisters_honeycomb_svg()
        + '<div id="sister-detail-panel" class="sister-detail" aria-live="polite">'
        '<span class="atlas-code">ZOE-OS // SLOT 1 (0, 0)</span>'
        '<h3>Zoe - CENTER</h3>'
        '<p>Central Coordinator, Constitutional Lead, Kloster A_tau(p) stem routing, and non-clinical 3-pillar neuro-oncology research synthesis.</p>'
        '</div>'
        '</div>'
    )

    ecosystem_cards = '<div class="grid-3">' + "".join([
        card("Zoe Frontier OS", "Side-by-side security workstation environment pairing deterministic host tooling with local white-box telemetry.", code="PRIVATE OVERVIEW"),
        card("GEM OS", "Modernized Digital Research GEM AES/VDI window and vector plane operating over an audited 4 MB shared-memory airlock.", code="PRIVATE OVERVIEW"),
        card("Fieldglass", "GPS-scrubbed optical and telemetry capture pipeline producing archival vector SVGs and 2x4 Unicode Braille broadsides.", code="PRIVATE OVERVIEW"),
        card("Zoe AZA", "Experimental telemetry studio prototype exploring synchronized local audio, vector layout, and metacognition workflows.", code="PRIVATE OVERVIEW"),
        card("maison-zoe-hardware", "Five open-hardware assistive CAD kits (.DXF/.SCAD/.STL) verified across 109/109 geometry tests.",
             '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware" target="_blank" rel="noopener noreferrer">View Hardware Repo ' + ARROW + '</a>',
             featured=True, code="PUBLIC REPO"),
        card("SafeConvert", "Offline zero-network document sanitation and personal safety utility.",
             '<a class="editorial-link" href="https://github.com/Nicholas-Michael-Kloster/SafeConvert" target="_blank" rel="noopener noreferrer">View SafeConvert Repo ' + ARROW + '</a>',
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
        for cat, fn, w, h, alt, title, desc in DOROTHY_ZOE_SHOTS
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
      <div class="cta-row">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted Prompt</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Real Names Locally</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden">
        <span class="field-label">Restored Reply</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    return "\n".join([
        top,
        band("Interactive 9-Sister Honeycomb Hex Map",
             "Click or activate any sister hexagon to inspect her axial coordinates, OS partition, Kloster lens (tau, gamma), and domain modules.",
             honeycomb_html, "zoe-honeycomb", label="HONEYCOMB COUNCIL"),
        band("Ecosystem Planes & Open Hardware",
             "Side-by-side OS environments alongside public assistive hardware and offline sanitation tools.",
             ecosystem_cards, "zoe-ecosystem", label="ECOSYSTEM"),
        band("Dorothy 3D Brain Observatory & Local Q&A",
             "Filter across 3D tissue shaders, MNI152 slices, Brodmann atlases, and mobile neuroimaging views.",
             zoe_gallery, "zoe-dorothy", label="3D OBSERVATORY"),
        band("Zero-Network Lab Vault Redaction",
             "Demonstrates client-side token substitution and local re-hydration with zero outbound requests.",
             lab_demo_html, "zoe-lab-demo", label="PRIVACY BOUNDARY"),
    ])


def body_evidence(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">VERIFIED EMPIRICAL EVIDENCE &amp; NEGATIVE CONTROLS</span>'
        '<h1>Case Studies, Benchmarks &amp; Cryptographic Receipts</h1>'
        '<p class="hero-sub">Four deep-dive cyber-physical reverse-engineering case studies (646/646 cumulative tests), '
        'zoe-metacog-gate empirical speedups and preserved negative controls, and local SHA-384 Merkle integrity verification.</p>'
        f'<div class="mono-disclaimer-banner mb-20">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Interactive 6-Layer Stack", "btn-primary")}'
        f'{btn(ctx, "research", "Browse 39 Monographs", "btn-secondary")}'
        f'{btn(ctx, "projects", "Infrastructure & Benchmarks", "btn-quiet")}</div>'
        '</section>'
    )

    cs1 = _render_case_study(
        ["CASE STUDY 01 - OT / SCADA & PLC", "ARCHIVES 065ecdf289c3 & 009556219900", "ABLATION LABVIEW + STEP7", "118 / 118 TESTS PASS - aa21afef01a0"],
        "Compiled National Instruments LabVIEW 8.2 Windows PE executables formed by Application Builder strip graphical BDHb block-diagram heaps while embedding an LVAR resource archive inside the PE overlay. Using bounded zlib stream decompression (64 MiB ceiling, zero VICD native execution), ablation labview unpacks 18 embedded VIs from ISCOOL.exe (065ecdf289c3), verifies 48-byte BDPW lock records against MD5(''), and recovers constant ISO-on-TCP RFC 1006 TPKT/COTP Connection Request TSAP frames paired with Siemens S5 FETCH and WRITE telegrams targeting DB10 and DB20 directly from DFDS heaps.",
        "On the PLC side, ablation step7 joins dBase III/IV relational tables (SYMLIST.DBF, SUBBLK.DBF/.DBT 0x8B memo streams, and BSTCNTOF.DBF vs BSTCNTON.DBF online/offline block containers) in memory without disk extraction while redacting engineer creator names automatically. Across HRS slit control (009556219900, 19 blocks, 30 symbols, 12 MC7 call edges), bounded S7-300 MC7 disassembly traces OB1 -> UC FC 1 across 70 0B area-pointer descriptors, reconciling analog position channels PIW 272..286 and 13-bit BCD RF frequency words written to PQW 10 alongside passive TCP/102 TSAP listeners and minimal OB86/OB122 fault handlers.",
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
        "Every frame in the capture passes CCITT 0x1021 CRC-16 verification (seeded with 0x8765), eliminating physical bit errors. Sub-record timing isolation proves that Frame 5740 arrives 77 us early as the sole unsolicited 0xd000 pre-ACK FPGA FIFO flush, shifting Stream 0x01 +1 event ahead of sibling streams across all 15 subsequent readout bursts. Across the companion 212,418-frame strobe_delay.txt.gz capture (44 SCTDAQ runs), streaming dissection decodes 16-bit ABCN/BCC command bitstreams and isolates 6 physical GMII 0x6501 / 0x87ee byte-slips.",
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
        "Extending into host PCIe readout and silicon debug fabrics, ablation daq parses 37 FELIX regmap YAML schemas without PyYAML (v5.5: 1,412 BAR0/1/2 registers, 4,924 bitfields across 870 HDL files) and audits wupper / cmem_rcc Linux kernel drivers, uncovering unvalidated remap_pfn_range() physical PFN mapping in wupper_mmap() on world-writable 0666 device nodes plus cross-PID DMA pool access. In parallel, ablation ltx audits 35 Track 4 Vivado/ChipScope .ltx/.cdc manifests, recovering 8,684 internal RTL bits and 40 runtime-writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000.",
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
        "Comparing hardware handoffs reveals exact architectural scaling from single-SLR bring-up (64 KiB ipb_axi at 0x201_0000_0000 and 2 SLR0 RAMB36 blocks) to full 4-SLR production readout (4x per-SLR ipb_axi_slr0..3 endpoints and 410 Core1990 240-link RAMB36 FIFOs across SLR0, SLR2, and SLR3 in dual-schema .mmi maps). A pure-stdlib EM_MICROBLAZE decoder and recursive-descent CFG builder recovers 99.88% of plm.elf .text (722 symbols, 366 CFG functions) and 100.00% of psm_fw.elf .text (187 CFG functions), alongside 6 PetaLinux boot findings.",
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
        '</tbody></table></div>'
    )

    trace_cards = '<div class="grid-3">' + "".join([
        card("Trace 01: Local Commit (tau=0.16)", "Single mode p1=0.92 clears tau=0.16 and Phi_4=0.920 >= 0.60; resolved locally at zero cloud token cost.", code="PASS - LOCAL"),
        card("Trace 02: Synonym Graph Merge", "Diffuses mass across surface variants via active-subgraph heat kernel so paraphrased synonyms do not trigger false uncertainty.", code="PASS - MERGED"),
        card("Trace 03: Edmonds-Karp Crux Cut", "Splits multi-block stripped CFG at minimal cut edge; forwards compact slice to Qwen4 white-box gate.", code="PASS - 91.26% CUT"),
        card("Trace 04: Theorem 15 Consensus", "Cross-family check between Qwen4-35B-A3B and Gemma-4-E4B confirms D_K > 0 without echo-chamber collapse.", code="PASS - CONSENSUS"),
        card("Trace 05: Negative Control (Prose SpecDec)", "Draft speculative decoding on open prose produced 0.85x throughput vs baseline; gated off for non-code workloads.", code="NEGATIVE CONTROL"),
        card("Trace 06: Failure Trace (Tie Abstain)", "Three-way tie (1/3, 1/3, 1/3) produces Phi_4 = 0.4387 < 0.60; gate refuses unsafe commit and escalates cleanly.", code="SAFE ABSTAIN"),
    ]) + '</div>'

    verify_cmd = (
        '<div class="cp-cmd-bar">'
        '<code class="cp-cmd-code">$ sha256sum -c SHA256SUMS.site &amp;&amp; python3 reseal.py</code>'
        '<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="sha256sum -c SHA256SUMS.site && python3 reseal.py">Copy Command</button>'
        '</div>'
    )

    return "\n".join([
        top,
        band("AI/LLM Metacognition Benchmarks & Live Traces",
             "Measured speedups, token reductions, and explicitly preserved negative controls and failure traces.",
             metacog_table + '<div class="mt-20">' + trace_cards + '</div>', "ev-metacog", label="METACOGNITION"),
        band("Case Study 1: SCADA LabVIEW 8.2 PE to Siemens S7-300 MC7",
             "End-to-end control-plane reconstruction from stripped Windows PE runtime heaps to PLC peripheral I/O.",
             cs1, "case-study-1", label="CASE STUDY 01"),
        band("Case Study 2: EtherType 0x8765 Frame-5740 Race & GMII Forensics",
             "Sequence invariant derivation and 77-microsecond FPGA FIFO flush isolation.",
             cs2, "case-study-2", label="CASE STUDY 02"),
        band("Case Study 3: ZynqMP 4.32 GB Rootfs, 13/13 UIO & Wupper/LTX Audit",
             "Zero-unpack embedded Linux streaming, 4-layer FPGA-to-ELF MMIO correlation, PCIe BAR/mmap auditing, and silicon VIO injection.",
             cs3, "case-study-3", label="CASE STUDY 03"),
        band("Case Study 4: 4-SLR Versal xcvp1802 SSIT & MicroBlaze PLM/PSM",
             "Multi-die CDO barrier synchronization, 64-bit NoC IPbus & BRAM scaling, and pure-Python MicroBlaze CFG recovery.",
             cs4, "case-study-4", label="CASE STUDY 04"),
        band("Local Integrity & Checksum Verification",
             "Every static file on nuclide-research.com is sealed into SHA256SUMS.site and an integrity.json SHA-384 Merkle root.",
             verify_cmd, "ev-verify", label="CRYPTOGRAPHIC SEAL"),
    ])


def body_about(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        '<span class="eyebrow">ABOUT NUCLIDE RESEARCH</span>'
        '<h1>Independent Research Observatory</h1>'
        '<p class="hero-sub">Founded by Nicholas Michael Kloster. Combining formal mathematical tomography, '
        'local-first operational metacognition, and deterministic cyber-physical binary analysis with zero commercial storefront.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="mailto:{CONTACT}">Contact {CONTACT} {ARROW}</a>'
        f'{btn(ctx, "research", "39 Monographs", "btn-secondary")}'
        f'{btn(ctx, "equations", "17 Equations", "btn-quiet")}</div>'
        '</section>'
    )

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">' + "".join(
        f'<div class="proof-card {"proof-card-crit" if crit else "proof-card-high"}">'
        f'<div class="proof-kicker"><span>{cve}</span><span class="{"cvss-pill cvss-crit" if crit else "cvss-pill"}">{sev}</span></div>'
        f'<p class="proof-title">{esc(product)}</p><p class="proof-meta">{esc(what)}</p></div>'
        for cve, sev, crit, product, what in CVES
    ) + "</div>"

    specimen = (
        '<div class="identity-specimen-plate">'
        '<div class="identity-spectrum-bar" aria-hidden="true">'
        '<span class="spec-seg-1"></span><span class="spec-seg-2"></span><span class="spec-seg-3"></span>'
        '<span class="spec-seg-4"></span><span class="spec-seg-5"></span>'
        '</div>'
        '<div class="identity-annotations">'
        '<div class="identity-note-cell"><strong>Obsidian #0B0D11 &amp; Slate #131720</strong><span>Observatory ground and elevated mineral card surfaces</span></div>'
        '<div class="identity-note-cell"><strong>Caustic Teal #2E6E86 &amp; #53A4C2</strong><span>16-curve astroidal caustic resonance and focus tokens</span></div>'
        '<div class="identity-note-cell"><strong>Emerald #8CD3B5 &amp; Bone #E9E3D3</strong><span>Verified proof readouts and archival monograph typography</span></div>'
        '<div class="identity-note-cell"><strong>Strict CSP &amp; Zero CDNs</strong><span>default-src \'self\', zero inline code, SHA-384 Merkle manifest</span></div>'
        '</div>'
        '</div>'
    )

    boundaries = '<div class="grid-3">' + "".join([
        card("Founder & Research Direction",
             "Independent computational research led by Nicholas Michael Kloster across information geometry, white-box metacognition, and cyber-physical reverse engineering.",
             code="LEADERSHIP"),
        card("Constitutional & Clinical Boundaries",
             "All software, equations, 3D neuroanatomy models, and biological simulations are strictly advisory computational research tools (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
             code="CONSTITUTION"),
        card("Research Contact",
             f'Security advisories, monograph errata, and technical research inquiries: <a href="mailto:{CONTACT}">{CONTACT}</a>.',
             code="CONTACT"),
    ]) + '</div>'

    return "\n".join([
        top,
        band("Cisco PSIRT Coordinated Disclosures",
             "Six vulnerabilities reported and coordinated; four published CVEs and internal adoption by Cisco PSIRT.",
             proofs, "about-psirt", label="TRACK RECORD"),
        band("Public GitHub Repositories (6 Allowlisted)",
             "All outbound GitHub links across this observatory point strictly to these six public repositories.",
             render_public_repos_grid(), "about-public-repos", label="PUBLIC CODE"),
        band("Private Research Systems (Overview Only)",
             "High-level architectural summaries of internal systems; private repositories and private internals are intentionally omitted.",
             render_private_systems_grid(), "about-private-systems", label="PRIVATE SYSTEMS"),
        band("Observatory Identity & Constitutional Scope",
             "Palette geometry, strict Content Security Policy, and non-clinical research invariants.",
             specimen + '<div class="mt-20">' + boundaries + '</div>', "about-scope", label="GOVERNANCE"),
    ])


BODIES = {
    "home": body_home,
    "projects": body_projects,
    "ablation": body_ablation,
    "capabilities": body_capabilities,
    "equations": body_equations,
    "research": body_research,
    "evidence": body_evidence,
    "zoe": body_zoe,
    "about": body_about,
}


def header(ctx: Ctx, active_nav: str) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'      <a href="{ctx.page(nav_slug)}"{cur}>{esc(label)}</a>')
    mark_src = ctx.asset("assets/brand/nuclide-mark-16curve-caustic.svg")
    return (
        '<header class="site-header">\n  <div class="header-inner">\n'
        f'    <a class="brand-mark" href="{ctx.page("home")}">'
        f'<img class="brand-emblem" src="{esc(mark_src)}" width="30" height="30" alt="" aria-hidden="true">'
        '<span>Nuclide Research</span></a>\n'
        '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + '\n    </nav>\n  </div>\n'
        '</header>'
    )


def footer(ctx: Ctx) -> str:
    links = "".join(f'<a href="{ctx.page(s)}">{esc(l)}</a>' for s, l in NAV_ITEMS)
    extra_links = (
        f'<a href="{ctx.page("ablation")}">Ablation</a>'
        f'<a href="{ctx.page("capabilities")}">Capabilities</a>'
        f'<a href="{ctx.page("evidence")}">Evidence</a>'
    )
    mark_src = ctx.asset("assets/brand/nuclide-mark-16curve-caustic.svg")
    return (
        '<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
        f'      <div class="footer-brand"><img class="footer-emblem" src="{esc(mark_src)}" width="24" height="24" alt="" aria-hidden="true">'
        f'<a class="footer-mail" href="mailto:{CONTACT}">{CONTACT}</a></div>\n'
        f'      <div class="footer-links">{links}{extra_links}</div>\n    </div>\n'
        '    <p class="legal-note">&copy; 2026 Nuclide Research. Public research observatory only; nothing is for sale. '
        'Advisory computational research tools only; not medical, clinical, or legal advice.</p>\n  </div>\n</footer>'
    )


def head_common(title: str, desc: str) -> str:
    return (
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '  <meta name="color-scheme" content="dark">\n'
        '  <meta name="theme-color" content="#0B0D11">\n'
        f'  <meta http-equiv="Content-Security-Policy" content="{REPO_CSP}">\n'
        f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
        f'  <meta name="description" content="{esc(desc)}">\n'
        f'  <title>{esc(title)}</title>\n'
    )


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str) -> str:
    depth = path.count("/")
    ctx = Ctx(depth)
    up = ctx.up
    canon = f"{LIVE_BASE}/{'' if slug == 'home' else slug + '/'}"
    head = (
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n'
        + head_common(title, desc)
        + f'  <link rel="canonical" href="{canon}">\n'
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
        + f'  <script src="{up}assets/nuclide-data.js" defer></script>\n'
        + f'  <script src="{up}assets/nuclide-app.js" defer></script>\n'
        + '</head>\n'
    )
    return (
        head
        + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n'
        + header(ctx, active_nav)
        + '\n  <main id="main" class="page-shell" data-nuclide-build="v50">\n'
        + BODIES[slug](ctx)
        + "\n  </main>\n"
        + footer(ctx)
        + "\n</body>\n</html>\n"
    )


def write_sitemap(today: str) -> None:
    urls = []
    for slug, _path, _nav, _title, _desc in PAGES:
        loc = f"{LIVE_BASE}/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug in {"home", "equations", "research", "ablation", "zoe"} else "0.85"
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


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.parse_args()
    today = datetime.date.today().isoformat()

    for slug, path, active_nav, title, desc in PAGES:
        out = REPO_ROOT / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_repo_page(slug, path, active_nav, title, desc), encoding="utf-8")
        print(f"repo  {path}")
    write_sitemap(today)
    print("repo  sitemap.xml")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
