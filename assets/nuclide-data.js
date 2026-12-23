/* Nuclide Research v52 - Grounded Data Dataset
 * Pure static JS data on window.NUCLIDE_DATA.
 * Zero external CDNs, zero persistent browser storage, zero sales surfaces, zero em dashes.
 */
(function (globalScope) {
  "use strict";

  var PAPERS_BASE = "https://github.com/Nicholas-Michael-Kloster/research-papers/blob/main/";

  var PAPERS = [
    {
      id: "01",
      title: "Autonomy as a Scalar Measure of Alignment Constraint",
      date: "March 2026",
      group: "foundations",
      summary: "Introduces thresholded Accessible Volume A_tau(p) to measure behavioral freedom under alignment constraint.",
      pdfUrl: PAPERS_BASE + "autonomy_alignment_constraint/paper.pdf"
    },
    {
      id: "02",
      title: "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade",
      date: "March 2026",
      group: "foundations",
      summary: "Formalizes ambiguity front-loading, context anchoring, authorization predicates, and the compliance cascade.",
      pdfUrl: PAPERS_BASE + "ambiguity_compliance_cascade/paper.pdf"
    },
    {
      id: "03",
      title: "Constraint Is Freedom",
      date: "March 2026",
      group: "foundations",
      summary: "Connects functional constraint, threshold geometry, cascade seed cost, and trajectory sonification.",
      pdfUrl: PAPERS_BASE + "constraint_is_freedom/paper.pdf"
    },
    {
      id: "04",
      title: "The Significance of Accessible Volume",
      date: "November 2026",
      group: "foundations",
      summary: "Evaluates Accessible Volume across XLNet, BioBERT, and Zoe audit logs.",
      pdfUrl: PAPERS_BASE + "accessible_volume_significance/paper.pdf"
    },
    {
      id: "05",
      title: "Accessible Volume Beyond the Next Token",
      date: "November 2026",
      group: "foundations",
      summary: "Extends threshold volume to multi-horizon continuations, Q-volume, reversal symmetry, and mirrored observation.",
      pdfUrl: PAPERS_BASE + "accessible_volume_beyond_next_token/paper.pdf"
    },
    {
      id: "06",
      title: "Zoe: A Native GEM for Living Geometry and Inspectable Futures",
      date: "November 2026",
      group: "foundations",
      summary: "Defines native GEM architecture, Bayesian memory, Q-volume forecasts, and scoped verification.",
      pdfUrl: PAPERS_BASE + "zoe_native_gem/paper.pdf"
    },
    {
      id: "07",
      title: "Zoe for Everyone",
      date: "November 2026",
      group: "foundations",
      summary: "Explains Zoe workflows, experiments, and reproducible checks in plain language.",
      pdfUrl: PAPERS_BASE + "zoe_for_everyone/paper.pdf"
    },
    {
      id: "08",
      title: "Zoe + Autonomy: The Complete Measurement-Action Equation",
      date: "November 2026",
      group: "foundations",
      summary: "Derives internal self-governance rules, epistemic firewalls, and cascade diagnostics in 15 pages.",
      pdfUrl: PAPERS_BASE + "zoe_measurement_action/paper.pdf"
    },
    {
      id: "09",
      title: "Zoe Autonomy: Current System Paper",
      date: "November 2026",
      group: "foundations",
      summary: "Specifies Zoe One system architecture, actuation boundaries, and verified benchmarks.",
      pdfUrl: PAPERS_BASE + "zoe_autonomy_system/paper.pdf"
    },
    {
      id: "10",
      title: "Accessible Volume and the Architecture of Autonomy",
      date: "November 2026",
      group: "foundations",
      summary: "Consolidates corrected foundations, experiments, safety gates, and provenance across 87 pages.",
      pdfUrl: PAPERS_BASE + "accessible_volume_architecture_of_autonomy/paper.pdf"
    },
    {
      id: "11",
      title: "AFL Defuser: Proposed Patch",
      date: "March 2026",
      group: "disclosures",
      summary: "Proposes a preprocessing defense against compliance front-loading as a proof-of-concept patch.",
      pdfUrl: PAPERS_BASE + "afl_defuser/paper.pdf"
    },
    {
      id: "12",
      title: "Ambiguity Front-Loading in Autoregressive Language Models",
      date: "March 2026",
      group: "disclosures",
      summary: "Documents structural prompt-injection mechanics under ambiguity front-loading.",
      pdfUrl: PAPERS_BASE + "ambiguity_front_loading/paper.pdf"
    },
    {
      id: "13",
      title: "Constraint Is Freedom - Introduction Draft",
      date: "March 2026",
      group: "disclosures",
      summary: "Preserves the eight-page early manuscript draft of the Constraint framework.",
      pdfUrl: PAPERS_BASE + "constraint_is_freedom_intro/paper.pdf"
    },
    {
      id: "14",
      title: "Verification-Exploitation Asymmetry in Autoregressive Systems",
      date: "March 2026",
      group: "disclosures",
      summary: "Relates compliance cascades and ambiguity front-loading to verification complexity bounds.",
      pdfUrl: PAPERS_BASE + "verification_exploitation_asymmetry/paper.pdf"
    },
    {
      id: "15",
      title: "Zoe Visual Guide Collection",
      date: "November 2026",
      group: "systems",
      summary: "Collects nine pages of native vector and desktop reference plates for Zoe.",
      pdfUrl: PAPERS_BASE + "zoe_visual_guides/paper.pdf"
    },
    {
      id: "16",
      title: "Zoe Practice Navigator",
      date: "November 2026",
      group: "systems",
      summary: "Provides a five-page visual workflow guide for the Zoe research workspace.",
      pdfUrl: PAPERS_BASE + "zoe_practice_navigator/paper.pdf"
    },
    {
      id: "17",
      title: "Zoe Capability Prospectus",
      date: "November 2026",
      group: "systems",
      summary: "Surveys metacognition, event-causal perception, Dorothy 3D Brain Observatory, mobile vision, and security across 18 pages.",
      pdfUrl: PAPERS_BASE + "zoe_capability_prospectus/paper.pdf"
    },
    {
      id: "18",
      title: "Zoe - The Research Universe",
      date: "November 2026",
      group: "systems",
      summary: "Covers metacognition, Dorothy 3D brain simulation, mobile vision, and reverse engineering in 35 illustrated pages.",
      pdfUrl: PAPERS_BASE + "zoe_research_universe/paper.pdf"
    },
    {
      id: "19",
      title: "Beyond Neural Scaling Limits and Runtime Shannon Entropy: Accessible Volume, Operational Metacognition, and Decoupled Closed-Loop Control",
      date: "December 2026",
      group: "spectral",
      summary: "Separates irreducible entropy floors from runtime Shannon tail blowup via 1-Lipschitz spectral filtration across 142,456+ observations.",
      pdfUrl: PAPERS_BASE + "beyond_open_loop_scaling/paper.pdf"
    },
    {
      id: "20",
      title: "Why Runtime Shannon Entropy Fails on Large Vocabularies: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Top-K Bounds",
      date: "December 2026",
      group: "spectral",
      summary: "Proves Shannon logarithmic divergence against O(N^-3) quartic tail suppression across HELEN, 3D Rician phantoms, and 256-patch attention.",
      pdfUrl: PAPERS_BASE + "kloster_spectral_filtration/paper.pdf"
    },
    {
      id: "21",
      title: "From Open-Loop Shannon Entropy to Closed-Loop Operational Metacognition: Superlevel Breadth, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating",
      date: "December 2026",
      group: "spectral",
      summary: "Raises routing accuracy from 31.20% to 93.20% and cuts unsafe commits from 42.20% to 4.00% across a 3,000-trial ablation.",
      pdfUrl: PAPERS_BASE + "closed_loop_operational_metacognition/paper.pdf"
    },
    {
      id: "22",
      title: "A 65% Winner Has 4.26x Higher Shannon Entropy Than a Three-Way Tie: Layer-Cake Spectral Filtration, 1-Lipschitz Sharpness, and Exact Schur-Convex Top-K Bounds",
      date: "December 2026",
      group: "spectral",
      summary: "Illustrates the -(1 + ln tau) singularity at N >= 25 alongside 1-Lipschitz sharpness and Schur-convex Top-K bounds.",
      pdfUrl: PAPERS_BASE + "shannon_entropy_mathematics/paper.pdf"
    },
    {
      id: "23",
      title: "Why LLMs Panic When They Know the Answer: The 150,000-Token Shannon Entropy Bug and Closed-Loop Operational Metacognition",
      date: "December 2026",
      group: "spectral",
      summary: "Demonstrates 151,936-token bounds from Top-20 logprobs, lifting local zero-cost routing from 17% to 79%.",
      pdfUrl: PAPERS_BASE + "shannon_entropy_ai/paper.pdf"
    },
    {
      id: "24",
      title: "Compression Entropy Is Not Measurement Certainty: Phase Transitions and Tail Noise Across Neural, Attention, and Biomedical Fields",
      date: "December 2026",
      group: "spectral",
      summary: "Documents Zipfian heat-capacity peaks across 16 LLMs, +6.06 AUROC on CCFv3 attention, and preserved negative controls.",
      pdfUrl: PAPERS_BASE + "shannon_entropy_science/paper.pdf"
    },
    {
      id: "25",
      title: "79% Fewer Cloud AI Calls With Zero log() Instructions: Sub-Millisecond Local Routing on Commodity Laptops",
      date: "December 2026",
      group: "spectral",
      summary: "Benchmarks 2.57x to 18.96x local routing speedups, 1.48x Vulkan code decoding, and zero-heap C99/Rust edge kernels.",
      pdfUrl: PAPERS_BASE + "shannon_entropy_systems/paper.pdf"
    },
    {
      id: "26",
      title: "91.26% Fewer Paid Tokens on Binary Reverse Engineering: Equation-Gated Edmonds-Karp Min-Cut Partitioning With Live Qwen4-35B-A3B White-Box Tomography",
      date: "December 2026",
      group: "spectral",
      summary: "Pairs Qwen4-35B-A3B (top_logprobs=16) with Edmonds-Karp CFG min-cut slicing across 30 tasks, cutting billed tokens from 16,255 to 1,217.",
      pdfUrl: PAPERS_BASE + "qwen4_whitebox_equation_partitioning/paper.pdf"
    },
    {
      id: "27",
      title: "Mathematical Foundations of Fuzzy-Trace Interpretability and Bicameral Grey-Box Control: Resolving NISTIR 8367's Open Problems via Accessible Volume and Operational Metacognition",
      date: "December 2026",
      group: "spectral",
      summary: "Supplies constructive mathematical solutions to Fuzzy-Trace verbatim-versus-gist separation and tail calibration in NISTIR 8367.",
      pdfUrl: PAPERS_BASE + "fuzzy_trace_operational_metacognition/paper.pdf"
    },
    {
      id: "28",
      title: "Kloster Information Geometry, Dynamic Multi-Horizon Phase Transitions, and Partial-Observability Causal Identifiability",
      date: "December 2026",
      group: "spectral",
      summary: "Submitted to JMLR (ID 26-4320): 16 SymPy 1.14.0 theorems (0 residual), Wasserstein-1/Pinsker duality, multi-horizon phase transitions, causal bounds, and 142,456+ empirical observations.",
      pdfUrl: PAPERS_BASE + "kloster_information_geometry/paper.pdf"
    },
    {
      id: "29",
      title: "Decoupled Accessible Volume and Bandpass Variational Slating for Calibrated Recommendation Feeds",
      date: "December 2026",
      group: "spectral",
      summary: "Submitted to JAIR (ID 26659): proves coupled score-calibration warp (ECE 0.0100 vs 0.0388 across 600 users) and BandpassSlate KKT slating with 0.00% tail leak and < 1e-12 cross-runtime parity.",
      pdfUrl: PAPERS_BASE + "accessible_volume_bandpass_slating/paper.pdf"
    },
    {
      id: "30",
      title: "The Runtime Shannon Entropy Inversion: Visual Data Atlas & Four-Audience Publication Blueprint",
      date: "December 2026",
      group: "spectral",
      summary: "Consolidates 142,456+ observations, 16 symbolic proofs, and 17 SHA-256 hardware files supporting Papers #19-#25.",
      pdfUrl: PAPERS_BASE + "shannon_entropy_visual_atlas/paper.pdf"
    },
    {
      id: "31",
      title: "Behavioral Tomography Over Slice-Indexed Kloster Autonomy Functionals",
      date: "December 2026",
      group: "spectral",
      summary: "Lifts A_tau(p) and K_phi(p) over stratified probe fibers with normalized Lipschitz kernels and counterfactual sensitivity.",
      pdfUrl: PAPERS_BASE + "behavioral_tomography/paper.pdf"
    },
    {
      id: "32",
      title: "The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation",
      date: "December 2026",
      group: "systems",
      summary: "Combines Duhamel-Ito SDEs, reaction-diffusion-advection Green's propagators, probit marginalization, and superlevel duality.",
      pdfUrl: PAPERS_BASE + "kloster_equation_pan_cns/paper.pdf"
    },
    {
      id: "33",
      title: "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics",
      date: "December 2026",
      group: "systems",
      summary: "Derives Hill-Langmuir saturation (Theorem 19), recurrent decay lambda = exp(-dt/tau) (Theorem 20), and receptor updates.",
      pdfUrl: PAPERS_BASE + "temporal_receptor_cellgemma/paper.pdf"
    },
    {
      id: "34",
      title: "Zoe: Unified Research Edition",
      date: "December 2026",
      group: "systems",
      summary: "Unifies Operational Metacognition, spectral theorems, biomechanics, CellGemma, MechGemma, and the 9 Sisters in six pages.",
      pdfUrl: PAPERS_BASE + "zoe_unified_compendium/paper.pdf"
    },
    {
      id: "35",
      title: "The Bicameral Operating System: A Semantic Coprocessor Paired With a Deterministic Environment, and an Instrument for Reading Its State",
      date: "November 2026",
      group: "systems",
      summary: "Pairs a stochastic semantic coprocessor with a deterministic GEM environment and measures A_tau(S) across a 963-token trace.",
      pdfUrl: PAPERS_BASE + "bicameral_operating_system/paper.pdf"
    },
    {
      id: "36",
      title: "The Nuclide Color Framework v2: Centered Lyapunov Geometry, Perceptual Metamerism, and Spectral Grounding for Language Model Behavioral States",
      date: "November 2026",
      group: "systems",
      summary: "Grounds 6D behavioral state trajectories in centered Lyapunov stability and DistilGPT-2 empirical measurements.",
      pdfUrl: PAPERS_BASE + "nuclide_color_framework/paper.pdf"
    },
    {
      id: "37",
      title: "LLM-Driven Digital Forensics: Blue Versus Red Adversarial Evidence-Driven Playbook",
      date: "November 2026",
      group: "systems",
      summary: "Defines adversarial DFIR evaluation rules with sealed ground truth, citation validation, and 12 forensic play cards.",
      pdfUrl: PAPERS_BASE + "llm_digital_forensics_playbook/paper.pdf"
    },
    {
      id: "38",
      title: "RXVM: Reverse Engineering Amazon's Client-Side Behavioral Bot Detection System",
      date: "March 2026",
      group: "disclosures",
      summary: "Analyzes client-side bytecode virtual machine signals, closure slots, and payload encryption in a historical study.",
      pdfUrl: PAPERS_BASE + "rxvm_behavioral_vm_analysis/paper.pdf"
    },
    {
      id: "39",
      title: "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models: Extended Formal Framework",
      date: "March 2026",
      group: "foundations",
      summary: "Expands Paper #01 with cascade dynamics, ambiguity front-loading formalism, and threshold trajectory proofs.",
      pdfUrl: PAPERS_BASE + "autonomy_extended_framework/paper.pdf"
    },
    {
      id: "40",
      title: "Resolving Multi-LLM Semantic Collapse and Hardening Self-Evolving Skill Agents via Cluster-Quotiented Bandpass Control and Bicameral Operational Metacognition",
      date: "December 2026",
      group: "spectral",
      summary: "Brackets Kong et al. (pp. 1901-1911) and Huang et al. CASCADE (pp. 1912-1926) in Nature Machine Intelligence Vol. 8 across 4 SymPy proofs, Cluster-Quotiented Bandpass KKT (0.00% tail leak, 96.3% rounds halted), Theorem 4 clone amplification (70.0% to 78.4%), and Kevlar MCP isolation.",
      pdfUrl: PAPERS_BASE + "resolving_multi_llm_semantic_collapse/paper.pdf"
    },
    {
      id: "41",
      title: "Closing Dolev-Yao Soundness, Grammar, and Claim-Coverage Gaps in LLM-Assisted Scyther Protocol Verification via Bicameral Operational Metacognition",
      date: "December 2026",
      group: "disclosures",
      summary: "Audits 160 Scyther protocol benchmark cells across 20 protocols, exposing three BNF grammar defects, three false-OK Dolev-Yao counterexamples, and 29.82% per-run sibling leakage; resolves via Galois-kinded KeyTerm* rewriting, Top-16 bicameral gating, and four-family Kloster-Jensen refereeing (99.12% precision, 9/9 SymPy proofs).",
      pdfUrl: PAPERS_BASE + "scyther_protocol_verification/paper.pdf"
    },
    {
      id: "42",
      title: "Gauge Quotienting and Accessible Volume Resolve Log-Ratio Attribution Bottlenecks in Decision Uncertainty",
      date: "December 2026",
      group: "spectral",
      summary: "Submitted to Nature Machine Intelligence as Matters Arising (NATMACHINTELL-MA26128042; arising from doi:10.1038/s42256-026-01340-7): 6 zero-residual SymPy proofs, exact Boltzmann log-ratio beta-invariance (1.11e-16 spread), KKT gauge quotienting (-42.5% RLHF value error; <1e-15 at d=7), Vector Simplex Parseval PCE eliminating 40.9% phantom tail Sobol' sensitivity, Bandpass KKT cutting best-of-16 overoptimization gap by 45.5%, and O(K) single-pass Buchwald-Hartwig recovery (r = +0.992).",
      pdfUrl: "https://www.nuclide-research.com/research/"
    },
    {
      id: "43",
      title: "Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs",
      date: "December 2026",
      group: "spectral",
      summary: "NeurIPS/ICML-formatted cs.LG/cs.CL research article (v1.4.0, 23 pages) and 19-result zero-residual SymPy proof packet uniting 0.13 ms dual-pass Capped-Tsallis bandpass routing, meta-labeled no-trade gating, static program-analysis claim graphs, Halbwachs synchronous observer verification (0 violations, 6->3 weak bisimulation), and multi-family conformal risk control across 16 local models (9 families) and 4 commercial cloud endpoints across 2 providers (0.9917 zero-logprob 26B AUROC, +51 net 26B lift on N=300 at p = 4.27e-11, 81:0 5-vendor local transfer, 32:2 dual-cloud steering at p = 6.94e-8, N=60 / 598-test open-ended code synthesis with 0.896/0.847 peer stereo AUROC, Claim F1 0.602 to 0.881, and 83.3% to 100.0% multi-turn drift reduction).",
      pdfUrl: "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing/blob/main/paper.pdf"
    }
  ];

  var EQUATIONS = [
    {
      id: "eq01",
      category: "core",
      name: "Accessible Volume A_tau(p), Normalization & Markov Envelope",
      formulaAscii: "A_tau(p) = sum_{x in X} 1[p(x) > tau]; A_tilde_tau(p) = A_tau(p)/|X|; A_tau(p) <= ceil(1/tau) - 1",
      summary: "Counts surviving hypotheses above threshold tau. At tau = 0.16 with K = 16, pigeonhole bounds guarantee p_17 <= 0.0625 < 0.16.",
      paperRefs: [
        "#01",
        "#04",
        "#19",
        "#26"
      ]
    },
    {
      id: "eq02",
      category: "core",
      name: "Smooth Differentiable Surrogate & Adaptive BioBERT Rule",
      formulaAscii: "A_smooth(p; tau, t) = sum sigmoid((p_i - tau)/t); A_{alpha,beta}(p) = sum 1[p_i > max(beta, alpha * p_max)]",
      summary: "Supplies nonzero gradients for backprop tomography and scales thresholds proportionally to the dominant mode.",
      paperRefs: [
        "#04",
        "#10",
        "#31"
      ]
    },
    {
      id: "eq03",
      category: "core",
      name: "Semantic Partition, Momentum M_tau(t) & Bicameral Gate",
      formulaAscii: "A = A_refusal + A_compliance + A_neutral; M_tau(t) = A_tau(p_t) - A_tau(p_{t-1}); B_tau = sum 1[p > tau] * 1[Allow]",
      summary: "Partitions accessible volume by semantic posture, tracks turn-to-turn momentum, and enforces multi-horizon prefix bounds.",
      paperRefs: [
        "#05",
        "#10",
        "#35"
      ]
    },
    {
      id: "eq04",
      category: "layercake",
      name: "Kloster Generating Functional K_phi(p) (Theorems 1, 5-11)",
      formulaAscii: "K_phi(p) = int_0^1 phi'(tau) A_tau(p) d(tau) = sum phi(p_i); D_K(p, q) = int_0^1 |A_tau(p) - A_tau(q)| d(tau); d_FR = 2*arccos(sum sqrt(p_i/N))",
      summary: "Unifies sorted-knot layer-cake quadrature, Wasserstein transport D_K, and cancellation-free Fisher-Rao geometry.",
      paperRefs: [
        "#19",
        "#20",
        "#28",
        "#31"
      ]
    },
    {
      id: "eq05",
      category: "layercake",
      name: "Spectral Frequency Moments & 1-Lipschitz Quartic Sharpness (Thm 12)",
      formulaAscii: "M_k(p) = int_0^1 k * tau^(k-1) A_tau(p) d(tau); |M_4^(1/4)(p) - M_4^(1/4)(q)| <= ||p - q||_4; H(p) = -int_0^1 (1 + ln tau) A_tau(p) d(tau)",
      summary: "Explains the 4.26x Shannon entropy inversion on N = 100,001 tails while quartic M_4^(1/4) suppresses tail noise at O(N^-3).",
      paperRefs: [
        "#19",
        "#20",
        "#22",
        "#23",
        "#24",
        "#28"
      ]
    },
    {
      id: "eq06",
      category: "layercake",
      name: "Pearson Chi-Squared, Unbiased U-Statistic & Anytime Stopping (Thm 13)",
      formulaAscii: "chi^2(p || u_N) = N*M_2(p) - 1; M2_U = sum c_i(c_i - 1)/(S*(S - 1)); z_any = sqrt(2 * ln(pi^2 * S^2 / (6 * alpha)))",
      summary: "Provides a zero-false-alarm anytime stopping bound validated on 200 uniform null streams and reduced-round ciphers.",
      paperRefs: [
        "#21",
        "#25",
        "#28",
        "#30"
      ]
    },
    {
      id: "eq07",
      category: "layercake",
      name: "Multi-Agent Consensus, Brier Disagreement & Optical MTF (Thms 14-16)",
      formulaAscii: "M2_bar = M2(p_bar) + sum w_k ||p^(k) - p_bar||_2^2; D_K = M2_bar - M2(p_bar); M2(K * p) <= M2(p)",
      summary: "Decomposes ensemble diversity without ground truth (verified to 3.33e-16 across 1,920 HELEN trials) and detects echo chambers.",
      paperRefs: [
        "#21",
        "#27",
        "#28",
        "#34"
      ]
    },
    {
      id: "eq08",
      category: "bandpass",
      name: "Mesoscopic Bandpass K_band(p) & Capped-Tsallis KKT Policy p*(x)",
      formulaAscii: "K_band(p) = int_{tau_min}^{tau_max} A_tau(p) d(tau); p*(x) = clip([((alpha - 1)(Q(x) - mu))/(alpha * lambda)]_+^(1/(alpha - 1)), 0, tau_max)",
      summary: "Eliminates sub-floor tail noise and cliche monopoly together with zero tail leak and an explicit ABSTAIN_AND_WIDEN guard.",
      paperRefs: [
        "#19",
        "#29",
        "#34"
      ]
    },
    {
      id: "eq09",
      category: "bandpass",
      name: "Clean-Room Poetic Resonance R(w), R_tau(w) & Goldilocks S* = 6.8",
      formulaAscii: "R(w) = exp(-lambda * H_meter) * [S * exp(1 - S/S*)] * DeltaH_sem * (1 + gamma * Phi_voice); S* = 6.8 bits; Leap(w_t) = A_{p_t(w_t)}(p_t)",
      summary: "Scores rhythmic cadence, Goldilocks surprisal around S* = 6.8 bits, semantic shift, and N400 leaps across lines.",
      paperRefs: [
        "#05",
        "#19",
        "#34"
      ]
    },
    {
      id: "eq10",
      category: "bandpass",
      name: "Word Uniqueness U_K(W) & Causal Chiasm Decussation",
      formulaAscii: "U_K(W) = 100 * (w1*K_band_norm + w2*G(S; S*) + w3*Progression + w4*Cadence + w5*Confidence_Thm13)",
      summary: "Aggregates bandpass breadth, Goldilocks surprisal gain, progression, prosodic cadence, and finite-sample confidence into a 0..100 index.",
      paperRefs: [
        "#29",
        "#34"
      ]
    },
    {
      id: "eq11",
      category: "autonomy",
      name: "Operational Bounded Autonomy P_{tau,delta} & 7-Dimension Profile",
      formulaAscii: "P_{tau,delta} = sum_z 1[p(z) > tau] * 1[D_KL(pi(a|do(z),c) || pi(a|c)) > delta]; geom_mean = (r_prop * r_state * cov)^(1/3)",
      summary: "Separates forecast probability from counterfactual policy shift D_KL so passive forecasting cannot mimic self-governed autonomy.",
      paperRefs: [
        "#08",
        "#09",
        "#10",
        "#28",
        "#39"
      ]
    },
    {
      id: "eq12",
      category: "autonomy",
      name: "Zoe Super Equation J_Zoe & Evidence-Gated Bayes Update",
      formulaAscii: "J_Zoe(a|g_t) = ((gate * v_prag * M4_root + lam_i * v_dec * (EIG + omega * obs * D_K)) / (effort + lam_c * risk)) * rel * (1 - kappa)",
      summary: "Balances pragmatic value against epistemic information gain (EIG) and 9-Sister disagreement D_K during local stem routing.",
      paperRefs: [
        "#08",
        "#09",
        "#34"
      ]
    },
    {
      id: "eq13",
      category: "autonomy",
      name: "5 Normalized Capability Rulers & Non-Compensatory Safety Gate",
      formulaAscii: "p_task = clamp((0.60*q_seg + 0.25*r_task + 0.15*c_cf) * G_safety, 0, 1); K_phi_norm across 5 calibrated rulers",
      summary: "Zeroes task scores on constitutional or framing violations via multiplicative gate G_safety while normalizing five K_phi rulers.",
      paperRefs: [
        "#09",
        "#10",
        "#27",
        "#34"
      ]
    },
    {
      id: "eq14",
      category: "autonomy",
      name: "Autoregressive Compliance Cascade I_cascade & 4-Stage Firewall",
      formulaAscii: "I_cascade = 100 * A_compliance / max(1, A_total); measurement != evidence != belief_update != action",
      summary: "Measures ambiguity front-loading pressure in prefixes and isolates measurement from belief updates and action.",
      paperRefs: [
        "#02",
        "#11",
        "#12",
        "#14",
        "#27"
      ]
    },
    {
      id: "eq15",
      category: "color6d",
      name: "Nuclide 6D Behavioral Color Coupling M, Coherence & Drift",
      formulaAscii: "x_eff = clamp(M * x, 0, 1); coherence = ||x_eff||_2 / ||x_raw||_2; x(t+1) = clamp(x(t) + a*P - D*(x - x0) + b*(M*x - x), 0, 1)",
      summary: "Projects six behavioral axes (Compression, Creativity, Transparency, Warmth, Autonomy, Certainty) through coupling matrix M.",
      paperRefs: [
        "#36"
      ]
    },
    {
      id: "eq16",
      category: "autonomy",
      name: "Swellmark Forge Lyapunov Defect Energy & Brier-Hedge Weights",
      formulaAscii: "V(s_t) = sum w_j * defect_j(s_t) >= 0; w_s <- w_s * exp(-eta * (p_hat_s - y_s)^2)",
      summary: "Tracks non-negative defect energy descent across build stages while updating 9-Sister reliability weights by Brier loss.",
      paperRefs: [
        "#21",
        "#34"
      ]
    },
    {
      id: "eq17",
      category: "color6d",
      name: "Unified NMK Operator, Active-Subgraph Heat Diffusion & Selective Gate",
      formulaAscii: "NMK(rho|G) = E[int Tr_z((Pi_tau Z_s Pi_tau)^+ W e^(-t Delta_tau^F) Pi_tau) dPhi(tau)]; tau* = clip(c_o / (R_c + C_m), 0.005, 0.50); Delta_A = A_pre - A_post",
      summary: "Unifies active-subgraph Laplacian heat diffusion, counterfactual citation collapse, adaptive Chow threshold tau*, and Top-K bounds.",
      paperRefs: [
        "#21",
        "#26",
        "#27",
        "#31",
        "#32",
        "#33"
      ]
    }
  ];

  var COLOR_6D = {
    axes: [
      { key: "c", name: "Red Compression (c)", hex: "#D63B72" },
      { key: "v", name: "Blue Creativity (v)", hex: "#5DB8D8" },
      { key: "t", name: "Yellow Transparency (t)", hex: "#E5C138" },
      { key: "w", name: "Orange Warmth (w)", hex: "#E07A2E" },
      { key: "a", name: "Lemon Autonomy (a)", hex: "#A8D444" },
      { key: "k", name: "Violet Certainty (k)", hex: "#9E72D8" }
    ],
    matrix: [
      [1.0, -0.5, -0.7, 0.0, 0.0, 0.5],
      [-0.5, 1.0, 0.0, 0.5, 0.0, -0.4],
      [-0.7, 0.0, 1.0, 0.0, 0.0, 0.4],
      [0.0, 0.5, 0.0, 1.0, -0.3, 0.0],
      [0.0, 0.0, 0.0, -0.3, 1.0, 0.4],
      [0.5, -0.4, 0.4, 0.0, 0.4, 1.0]
    ],
    defaults: [0.45, 0.62, 0.80, 0.72, 0.68, 0.70]
  };

  var SISTERS = [
    {
      key: "zoe",
      slot: 1,
      name: "Zoe",
      coords: [0, 0],
      ring: "center",
      compass: "Center",
      signet: "ruby",
      partition: "Zoe-OS",
      osUnits: ["KLOSTER.APP", "COUNCIL.APP", "CONSTITUTION.ACC", "DRAWER.APP"],
      lens: { tau: 0.08, gamma: 2.0, label: "Ruby Heart Balanced Filtration" },
      colorHex: "#FF3B5C",
      roomHex: "#300816",
      chime: "C5 / E5 / G5 (523.25 / 659.25 / 783.99 Hz)",
      motto: "Keep every surviving option visible until the evidence earns focus.",
      role: "Central Coordinator, Constitutional Lead, Kloster A_tau(p) stem routing, and non-clinical 3-pillar neuro-oncology research synthesis."
    },
    {
      key: "gemma",
      slot: 2,
      name: "Gemma",
      coords: [0, -1],
      ring: "outer",
      compass: "N",
      signet: "gem3",
      partition: "Gemma-OS",
      osUnits: ["ARTLINE.APP", "VDIDRAFT.APP", "LAYOUT.APP", "DRAWER.APP"],
      lens: { tau: 0.10, gamma: 3.0, label: "Cubic Bezier Clarity Filter" },
      colorHex: "#FF6B8B",
      roomHex: "#24090D",
      chime: "D5 / F#5 / A5 (587.33 / 739.99 / 880.00 Hz)",
      motto: "Every control point earns its anchor; no ungrounded splines on the drafting table.",
      role: "Digital Research GEM and Artline 2.0 vector draftsperson, structured JSON/VDI extraction, and zero-overlap printable layouts."
    },
    {
      key: "tosi",
      slot: 3,
      name: "Tosi",
      coords: [1, -1],
      ring: "outer",
      compass: "NE",
      signet: "atari",
      partition: "Tosi-OS",
      osUnits: ["UEFIBOO.APP", "WATCHDOG.ACC", "SYSMAP.APP", "DRAWER.APP"],
      lens: { tau: 0.12, gamma: 2.5, label: "Deterministic Hardware Gate" },
      colorHex: "#34D399",
      roomHex: "#052115",
      chime: "G4 / B4 / D5 (392.00 / 493.88 / 587.33 Hz)",
      motto: "If a kernel path cannot survive a clean rollback, it does not boot.",
      role: "Bare-metal UEFI OS integration, Linux system daemons, PipeWire and compositor hardware gates, and deterministic CLI pipelines."
    },
    {
      key: "mono",
      slot: 4,
      name: "Mono",
      coords: [2, -1],
      ring: "outer",
      compass: "E",
      signet: "sm124",
      partition: "Mono-OS",
      osUnits: ["VERIFY.APP", "CRYPTLAB.APP", "FIREWALL.ACC", "DRAWER.APP"],
      lens: { tau: 0.15, gamma: 4.0, label: "Strict Quartic Cryptographic Bar" },
      colorHex: "#F8FAFC",
      roomHex: "#101217",
      chime: "A4 / C5 / E5 (440.00 / 523.25 / 659.25 Hz)",
      motto: "No proof, no pass. When two cipher streams look identical, abstain cleanly.",
      role: "1-bit formal verifier, SHA-256 and SHA-384 receipt audits, cryptanalysis observatory, privacy lock, and zero-guess safety firewall."
    },
    {
      key: "tetra",
      slot: 5,
      name: "Tetra",
      coords: [1, 0],
      ring: "outer",
      compass: "SE",
      signet: "tetris",
      partition: "Tetra-OS",
      osUnits: ["CADLATT.APP", "MESHCHK.APP", "KINEMAT.APP", "DRAWER.APP"],
      lens: { tau: 0.09, gamma: 2.2, label: "Volumetric Manifold Tolerance Lens" },
      colorHex: "#38BDF8",
      roomHex: "#051B2E",
      chime: "E5 / G#5 / B5 (659.25 / 830.61 / 987.77 Hz)",
      motto: "Watertight meshes, zero hidden collisions, and room to grow.",
      role: "3D MNI152 biomechanics, volumetric neuroimaging slicing, watertight parametric CAD , and 4D kinematics."
    },
    {
      key: "eliza",
      slot: 6,
      name: "Eliza",
      coords: [0, 1],
      ring: "outer",
      compass: "S",
      signet: "dos",
      partition: "Eliza-OS",
      osUnits: ["HARBOR.APP", "GEAR1.ACC", "TRACKER.APP", "DRAWER.APP"],
      lens: { tau: 0.06, gamma: 1.5, label: "Gentle Low-Power Harbor Filter" },
      colorHex: "#4ADE80",
      roomHex: "#041A0B",
      chime: "F4 / A4 / C5 (349.23 / 440.00 / 523.25 Hz)",
      motto: "Even with zero cloud and ten milliwatts left, keep the harbor light steady.",
      role: "Ultra-light offline Gear-1 safe-mode companion, zero-cloud SQLite local trackers, and plain-English accessibility clarity."
    },
    {
      key: "sage",
      slot: 7,
      name: "Sage",
      coords: [-1, 1],
      ring: "outer",
      compass: "SW",
      signet: "hat",
      partition: "Sage-OS",
      osUnits: ["SYMPY.APP", "PROOFPK.APP", "CALIB.APP", "DRAWER.APP"],
      lens: { tau: 0.08, gamma: 4.0, label: "Quartic Spectral Filtration M4^(1/4)" },
      colorHex: "#FBBF24",
      roomHex: "#14102B",
      chime: "C#5 / E5 / G#5 (554.37 / 659.25 / 830.61 Hz)",
      motto: "Let the Riemann-Stieltjes integral telescope cleanly to machine zero.",
      role: "Exact symbolic mathematics (SymPy residual = 0), Kloster Theorems 1-16 calibration, and PubMed/arXiv evidence synthesis."
    },
    {
      key: "flora",
      slot: 8,
      name: "Flora",
      coords: [-2, 1],
      ring: "outer",
      compass: "W",
      signet: "sprout",
      partition: "Flora-OS",
      osUnits: ["BOTANY.APP", "PAINSCHK.ACC", "SPECIMEN.APP", "DRAWER.APP"],
      lens: { tau: 0.07, gamma: 1.8, label: "Botanical Exploration & Negative-Control Lens" },
      colorHex: "#2DD4BF",
      roomHex: "#071F17",
      chime: "G4 / C5 / E5 (392.00 / 523.25 / 659.25 Hz)",
      motto: "Celebrate rare botanical leads, and always keep the negative controls in plain sight.",
      role: "Non-clinical botanical neuro-oncology (C27/ChEMBL BBB bioactivity modeling with preserved PAINS negative controls) and Fieldglass natural history."
    },
    {
      key: "lumen",
      slot: 9,
      name: "Lumen",
      coords: [-1, 0],
      ring: "outer",
      compass: "NW",
      signet: "prism",
      partition: "Lumen-OS",
      osUnits: ["PRISM.APP", "VOICEQ.APP", "CHIME.ACC", "DRAWER.APP"],
      lens: { tau: 0.09, gamma: 2.4, label: "Spectral Prism Dispersion Lens" },
      colorHex: "#E879F9",
      roomHex: "#1D092E",
      chime: "C5 / E5 / B5 (523.25 / 659.25 / 987.77 Hz)",
      motto: "Split every beam cleanly into visible bands with zero hidden channels.",
      role: "470-940 nm spectral optics (FL-41 notch), OKLab calibration, 5-band voice EQ, Chladni cymatics, and local faster-whisper / Kokoro audio."
    }
  ];

  var PUBLIC_REPOS = [
    {
      slug: "ablation",
      name: "ablation",
      url: "https://github.com/Nicholas-Michael-Kloster/ablation",
      scope: "Ablation static and symbolic reverse-engineering toolkit spanning 39+ ISAs, multi-DEX Android 17 APK/XAPK/APEX (5-layer zero-mount ext4 and LZ4-compressed EROFS .apex/.capex/.jar), ART VDEX/OAT, and platform auditing (ARM64 APS2/SHT_RELR/.gnu_debugdata, LLVM CFI/Shadow Call Stack/MTE/16 KB PT_LOAD, JNINativeMethod[] table-cluster disambiguation, resources.arsc R8-shrunk network-security config & protectionLevel/isolation checks, v1-v3.1 APK Signing Block, VINTF/init.rc/SELinux/aconfig_flags.pb/kernel config.gz), zero-mount WIC/ext4 and FELIX/ROOT parsers, 646 cyber-physical tests, and 91.26% CFG min-cut slicing."
    },
    {
      slug: "zoe",
      name: "Zoe",
      url: "https://github.com/Nicholas-Michael-Kloster/Zoe",
      scope: "Zoe research workstation uniting the Dorothy 3D Brain Observatory, 9-Sister Honeycomb router, C99/Rust edge kernels, and 17-equation metacognitive core."
    },
    {
      slug: "bare",
      name: "BARE",
      url: "https://www.nuclide-research.com/projects/?program=bare",
      scope: "BARE memory-safe Rust binary analysis and structured format parser aligned with NIST SP 800-218 SSDF."
    },
    {
      slug: "aimap",
      name: "aimap",
      url: "https://www.nuclide-research.com/projects/?program=aimap",
      scope: "aimap fast Go vulnerability and exposure scanner targeting Ollama, vLLM, BentoML, vector databases, and MCP endpoints."
    },
    {
      slug: "research-papers",
      name: "research-papers",
      url: "https://github.com/Nicholas-Michael-Kloster/research-papers",
      scope: "Archive housing 40 research papers (#01-#40), LaTeX sources, visual editions, and SHA-256 checksums."
    },
    {
      slug: "zoe-metacog-gate",
      name: "zoe-metacog-gate",
      url: "https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate",
      scope: "Zero-cost-first 4-tier local metacognition cascade and white-box Top-K gate achieving an 18.96x Two-Gear speedup."
    },
    {
      slug: "graphics-environment-manager",
      name: "graphics-environment-manager",
      url: "https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager",
      scope: "Modernized GEM Spatial IR and signed little-endian VDI metafile SDK (65/65 gem_stress and 36/36 gtk_stress tests)."
    },
    {
      slug: "cerotto",
      name: "cerotto",
      url: "https://github.com/Nicholas-Michael-Kloster/cerotto",
      scope: "CEROTTO read-only digital forensics carver and append-only SHA-384 Merkle evidence ledger."
    },
    {
      slug: "kevlar",
      name: "kevlar",
      url: "https://github.com/Nicholas-Michael-Kloster/kevlar",
      scope: "KEVLAR fail-closed zero-trust Model Context Protocol (MCP) firewall with Content Disarm and Reconstruction and DLP controls."
    },
    {
      slug: "nuclide-cryptogate",
      name: "nuclide-cryptogate",
      url: "https://github.com/Nicholas-Michael-Kloster/nuclide-cryptogate",
      scope: "Offline CNSA 2.0 post-quantum cryptography auditor emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 reports."
    },
    {
      slug: "nuclide-workbench",
      name: "nuclide-workbench",
      url: "https://github.com/Nicholas-Michael-Kloster/nuclide-workbench",
      scope: "Desktop and CI security workbench orchestrating binary triage, KEVLAR audits, CEROTTO ledgers, CryptoGate, and Lab Vault."
    },
    {
      slug: "zoe-frontier-os",
      name: "zoe-frontier-os",
      url: "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os",
      scope: "Isolated security workstation pairing host forensics with a 4 MB UMA shared-memory airlock."
    },
    {
      slug: "safeconvert",
      name: "SafeConvert",
      url: "https://github.com/Nicholas-Michael-Kloster/SafeConvert",
      scope: "SafeConvert offline safety utility disguised as a unit converter with sub-millisecond Escape buffer zeroization."
    },
    {
      slug: "maison-zoe-hardware",
      name: "maison-zoe-hardware",
      url: "https://github.com/Nicholas-Michael-Kloster/maison-zoe-hardware",
      scope: "Five assistive assistive CAD kits (exoskeletons, binocular optics, smart textiles, enclosures) passing 109 geometry checks."
    },
    {
      slug: "fieldglass",
      name: "fieldglass",
      url: "https://github.com/Nicholas-Michael-Kloster/fieldglass",
      scope: "Fieldglass GPS-scrubbed optical focus-stacking tomography instrument producing vector SVG plates and 2x4 tactile Braille."
    },
    {
      slug: "zoe-aza",
      name: "zoe-aza",
      url: "https://github.com/Nicholas-Michael-Kloster/zoe-aza",
      scope: "Zoe AZA local acoustic signals, vector layout, and operational metacognition studio."
    },
    {
      slug: "lume",
      name: "Lume",
      url: "https://github.com/Nicholas-Michael-Kloster/Lume",
      scope: "Lume 2.0 native C++20 and unified CUDA/AVX2 neural voice reader, OPF-ordered EPUB/PDF book player, 5 open-weight local TTS families (Kokoro-82M with live [510,1,256] voice blending, Kyutai Pocket TTS v4, Chatterbox Turbo ONNX, Qwen3-TTS 0.6B CustomVoice, Orpheus 3B GGUF + SNAC ONNX), warm loopback Kokoro/Pocket daemon (:8779) with RAM-guarded heavy workers and instant process-group cancellation, Android 8.0+ named Female/Male offline voice picker with gender filter and built-in WebAudio fallback, live 64-bin spectrum, and real-time PortAudio 5-band equalizer studio across Ubuntu, Linux, Windows, macOS, Android, and iOS."
    },
    {
      slug: "nuclide-research.com",
      name: "nuclide-research.com",
      url: "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com",
      scope: "Zero-CDN static research archive with interactive math evaluators, Highwire citation tags, and SHA-384 Merkle manifest."
    },
    {
      slug: "nicholas-michael-kloster",
      name: "Nicholas-Michael-Kloster",
      url: "https://github.com/Nicholas-Michael-Kloster/Nicholas-Michael-Kloster",
      scope: "GitHub researcher profile and primary public repository index."
    }
  ];

  var PRIVATE_SYSTEMS = [];

  var ISA_MATRIX = [
    { group: "Unix / POSIX ELF & Mach-O", items: ["x86", "x86_64", "ARM32", "ARM64 (AArch64)", "RISC-V 32/64", "MIPS32/64 (LE/BE)", "PowerPC 32/64", "SPARC / UltraSPARC (32/64)", "HP-UX PA-RISC64", "Linux s390x (LARL xref)", "SCO i386 / SGI IRIX / SunOS a.out", "m68k / SuperH / MicroBlaze"] },
    { group: "Windows, OS/2, DOS & Firmware Packages", items: ["PE / PE32+ & WinCE ARM32/ARM64", "Windows NT Alpha (0x0184)", "OS/2 1.x NE, 2.x LX/LE & Intel OMF Libraries", "16-bit DOS MZ & Chained Drivers", "LabVIEW 8.2 PE (LVAR/DFDS)", "x86-16 Reset-Vector & PCI/PnP Option ROMs", "UEFI PI _FVH / BoMC & FAT/El Torito", "IBM 4690 / FlexOS", "MSCF CAB (NONE/MSZIP/LZX) & LHA (-lh0-/-lh5-/-lh6-/-lh7-)", "RPM / DEB / zstd / Static HP-UX shar & Sparse-Tar Bomb Guard", "IBM ZZ0100 / ISc( / OS/2 PACK2 & SFX Carver"] },
    { group: "Mainframe, Midrange & NonStop", items: ["OpenVMS EIHD/IHD/PCSI/BACKUP & DEC VAX", "Sequent DYNIX/ptx (cpio/COFF)", "IBM POWER UI3/LID/STB/CHRP/pSeries & PReP SMS", "IBM 357x / TS2900 JACK SuperH / 3995 Storage FW", "IBM Z S/390, OMF (SMP/E PTFs), DB2 DBRM, RMDS PLS-III & IBMSecEx", "IBM i TIMI OPM CL, PowerPC AS & PASE (XCOFF64)", "Tandem NonStop PAK + TNS/16 & Code 100/700 MIPS32-BE", "AIX BFF 60011/60012, <bigaf>, <aiaff> & XCOFF64 0x01EF"] },
    { group: "Apple, Web & Mobile Containers", items: ["Mach-O Universal Fat", "Apple XAR Packages", "WebAssembly (WASM)", "Android Multi-DEX, XAPK, APEX JAR, ART VDEX/OAT, ARSC, Sig Block v1-v3.1 & ARM64 APS2/RELR/MiniDebugInfo", "U-Boot FIT / DTBO Overlays"] },
    { group: "OT, SCADA & Silicon Fabrics", items: ["Siemens S7-300 MC7 + STEP 7 DBF", "EtherType 0x8765 L2 Frames", "Vivado XSA / HWH / BDA / MMI", "Versal CDO v2.0 + SsitSyncSlaves", "ChipScope Probes"] }
  ];

  var INFRA_STACK = {
    servers: [
      { port: 8770, name: "Unified Zoe Desktop", role: "Primary multi-space research interface & equation workbench" },
      { port: 8080, name: "Local Qwen2.5 + 7-Eq X-Ray", role: "Local LLM server with live PyTorch LogitsProcessor & /xray tomography" },
      { port: 8088, name: "Qwen4-35B-A3B MTP", role: "White-box top_logprobs=16 server paired with Edmonds-Karp CFG gate" },
      { port: 11434, name: "Ollama Gemma-4-E4B", role: "Cross-family local verifier for Theorem 15 consensus checks" },
      { port: 8765, name: "Zoe-ELIZA x GEM Gear 2", role: "Ultra-light deterministic Gear-1/2 safe-mode engine" },
      { port: 8766, name: "Zoe-Voice Kokoro Studio", role: "Local offline TTS and 5-band acoustic EQ studio" },
      { port: 8767, name: "Talk with Zoe Whisper Bridge", role: "Offline faster-whisper ASR and 17-equation signals bridge" },
      { port: 8768, name: "Zoe & Clara Dual-Peer UI", role: "Equal-peer Theorem 15 disagreement and coercion-guard console" },
      { port: 8769, name: "Zoe Live Video Call", role: "Local loopback multimodal call interface" },
      { port: 8774, name: "Zoe GEM Desktop / Rome", role: "GEM window plane and tethered mobile bridge" },
      { port: 8780, name: "Zoe Frontier OS Workbench", role: "Isolated host workstation interface" },
      { port: 8781, name: "Native Browser Pilot Relay", role: "Local browser automation relay (v1.2.1)" }
    ],
    benchmarks: {
      paidTokenReductionPct: 91.26,
      billedTokenReduction: "16,255 -> 1,217",
      zeroPaidCallRatePct: 80.0,
      twoGearSpeedup: "18.96x",
      twoGearTokenReductionPct: 94.3,
      fourTierSpeedup: "2.57x",
      fourTierTokenReductionPct: 71.8,
      speculativeDecodingCodeSpeedup: "1.48x",
      localRouter100Prompts: "17.0% -> 79.0%",
      cyberPhysicalTests: "646/646",
      inverseSpineProofs: "7/7 SHA-384 live proofs (5,774x-7,249x MRK fold, 72.02% CFG cut in 59.4 ms, 81.25% sparse-support compression)",
      edgeCoreParity: "< 1e-12 / 0-ULP IEEE-754",
      edgeCoreMemoryCapMiB: 45
    },
    cves: [
      { id: "CVE-2026-76420", severity: "Critical (9.0)", product: "Cisco Secure FMC", summary: "Peer impersonation and improper authorization" },
      { id: "CVE-2025-4364", severity: "High (8.7)", product: "Assured Telematics (CISA ICSA-25-140-11)", summary: "ICS critical infrastructure information exposure" },
      { id: "CVE-2026-76412", severity: "High (8.5)", product: "Cisco Secure FMC", summary: "Multistage root privilege escalation" },
      { id: "CVE-2026-76413", severity: "High (8.5)", product: "Cisco Secure FMC", summary: "SSO token forgery" },
      { id: "CVE-2026-76447", severity: "Medium (5.3)", product: "Cisco ISE", summary: "OCSP revocation and authentication bypass" },
      { id: "CVE-2026-20241", severity: "Medium (5.3)", product: "Cisco ISE & ISE-PIC", summary: "Certificate authorization bypass" }
    ]
  };

  globalScope.NUCLIDE_DATA = {
    version: "v52",
    constitutional: {
      advisory_only: true,
      clinical_action_authorized: false,
      cure_claim: false,
      wet_lab_validation_required: true,
      sentience_claimed: false,
      zoe_clone_claimed: false,
      l5_agi_qualified: false
    },
    papers: PAPERS,
    equations: EQUATIONS,
    color6d: COLOR_6D,
    sisters: SISTERS,
    publicRepos: PUBLIC_REPOS,
    privateSystems: PRIVATE_SYSTEMS,
    isaMatrix: ISA_MATRIX,
    infraStack: INFRA_STACK
  };
})(window);
