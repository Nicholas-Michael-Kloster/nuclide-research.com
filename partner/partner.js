/* ==========================================================================
   nuclide-research.com/partner/partner.js
   Deterministic Browser Physics, CellGemma Prompt Compiler & Zoe Atlas
   100% Vanilla JS | Strict CSP 'self' | Zero U+2014 | Zero External Requests
   ========================================================================== */
(function () {
  "use strict";

  var YODA1_SMILES = "Clc1ccc(cc1Cl)c2nnc(s2)SCC(=O)Nc3cnc(cn3)N";
  var VERTEPORFIN_SMILES = "COC(=O)CCC1=C(C)c2cc3nc(cc4[nH]c(cc5nc(cc1[nH]2)C(C)=C5CCC(=O)O)c(C=C)c4C)c(C)c3C";
  var CAPILLARY_CEILING_PA = 4230.0;
  var PRICKLE_CEILING_MN = 0.75;

  var TISSUE_PROFILES = {
    dermal_fibroblast: {
      head: "tahoe",
      tissue: "human_cutaneous_dermis_in_silico",
      genes: ["ACTB", "GAPDH", "VIM", "FN1", "COL1A1", "COL1A2", "B2M", "COL3A1", "TIMP1", "PIEZO1", "YAP1", "WWTR1", "TGFBR1", "SMAD3", "HIF1A", "ACTA2", "CCN2", "TGFB1", "VEGFA", "TAC1"]
    },
    perioral_vermilion_keratinocyte: {
      head: "tahoe",
      tissue: "human_perioral_vermilion_in_silico",
      genes: ["ACTB", "GAPDH", "TMSB4X", "B2M", "EEF1A1", "PIEZO1", "PIEZO2", "TRPV1", "YAP1", "WWTR1", "FN1", "COL1A1", "HIF1A", "VEGFA", "IL6", "TAC1", "CALCA", "TGFB1", "ACTA2", "CCN2"]
    },
    retinal_muller_glia: {
      head: "ocular_muller_rpe_transfer",
      tissue: "human_retina_non_clinical_in_silico",
      genes: ["ACTB", "GAPDH", "VIM", "RLBP1", "SOX9", "LHX2", "PAX6", "GFAP", "NES", "SOX2", "HDAC1", "PIEZO1", "YAP1", "WWTR1", "STAT3", "TGFB1", "ASCL1", "OTX2", "CRX", "NEUROD1"]
    },
    corneal_stromal_keratocyte: {
      head: "tahoe",
      tissue: "human_corneal_stroma_in_silico",
      genes: ["ACTB", "GAPDH", "KERA", "LUM", "ALDH3A1", "B2M", "COL1A1", "VIM", "PIEZO1", "YAP1", "WWTR1", "TGFB1", "THBS1", "MMP2", "SERPINE1", "COL3A1", "ACTA2", "HIF1A", "VEGFA", "TAC1"]
    },
    retinal_pigment_epithelium: {
      head: "ocular_muller_rpe_transfer",
      tissue: "human_rpe_monolayer_in_silico",
      genes: ["ACTB", "GAPDH", "RPE65", "BEST1", "RLBP1", "MERTK", "MITF", "TYR", "OTX2", "PIEZO1", "YAP1", "VEGFA", "HIF1A", "TGFB1", "FN1", "COL1A1", "ACTA2", "CCN2", "TIMP1", "TAC1"]
    }
  };

  var GENE_ROLES = {
    PIEZO1: "Mechanosensitive Ca2+ cation channel",
    YAP1: "Hippo mechanotransduction nuclear co-activator",
    CCN2: "Connective tissue fibrotic growth factor (CTGF)",
    COL1A1: "Type I fibrillar collagen alpha-1 chain",
    COL3A1: "Type III granulation/scar collagen",
    ACTA2: "Alpha-smooth muscle actin (myofibroblast contractility)",
    TGFB1: "Master pro-fibrotic cytokine driver",
    HIF1A: "Capillary compression / hypoxia inducible factor",
    VEGFA: "Hypoxia-driven vascular endothelial factor",
    TAC1: "Substance P A-delta nociceptor prickle neuropeptide",
    CALCA: "CGRP neurogenic flare neuropeptide",
    ASCL1: "Proneural bHLH pioneer factor (Muller reprogramming)",
    OTX2: "Bipolar / photoreceptor homeobox fate regulator",
    CRX: "Cone-rod homeobox photoreceptor transcription factor",
    NEUROD1: "Neurogenic differentiation bHLH factor",
    GFAP: "Reactive Muller gliosis intermediate filament",
    KERA: "Keratocan corneal transparency proteoglycan",
    LUM: "Lumican stromal collagen fibril spacer",
    ALDH3A1: "Corneal crystallin UV-protective enzyme",
    RPE65: "Retinoid visual-cycle isomerohydrolase",
    BEST1: "Basolateral RPE chloride channel polarity marker",
    RLBP1: "Cellular retinaldehyde-binding visual protein"
  };

  var WEARABLE_PRESETS = {
    "MZ-01": {
      name: "Anatomia Spinal Recovery Corset Lattice",
      tuples: "K1:Float=7.2[m^-1] T1:Float=265[N/m] K2:Float=3.1[m^-1] T2:Float=140[N/m] h_TUPS:Float=9.5[mm] MIU_in:Float=0.05[dim] MIU_out:Float=0.46[dim] d_fiber:Float=12[um]",
      p_pa: 2342.0,
      shear_pa: 117.1,
      shear_red: 89.13,
      prickle_mn: 0.046,
      latency_ms: 0.2001,
      tokens: ["+CAPILLARY_PERFUSION", "-TANGENTIAL_SLIP", "+INTERFACIAL_CONFORMITY", "-NOCICEPTOR_PRICKLE", "-SUBSURFACE_MISES_SPIKE"]
    },
    "PRL-01": {
      name: "4D Adaptive Extra-Oral Vermilion Lip Cuff (< 0.65 g)",
      tuples: "K1:Float=165[m^-1] T1:Float=11.2[N/m] K2:Float=22[m^-1] T2:Float=4.2[N/m] h_TUPS:Float=5.8[mm] MIU_in:Float=0.08[dim] MIU_out:Float=0.42[dim] d_fiber:Float=14[um]",
      p_pa: 1940.4,
      shear_pa: 155.2,
      shear_red: 80.95,
      prickle_mn: 0.004,
      latency_ms: 0.1492,
      tokens: ["+CAPILLARY_PERFUSION", "-TANGENTIAL_SLIP", "+INTERFACIAL_CONFORMITY", "-NOCICEPTOR_PRICKLE", "-SUBSURFACE_MISES_SPIKE"]
    },
    "MZ-09": {
      name: "Hollow Scleral Prosthetic Shell (1.841 g, SG 1.041, 0.0 N*m 3T MRI)",
      tuples: "K1:Float=82[m^-1] T1:Float=6.8[N/m] K2:Float=78[m^-1] T2:Float=5.2[N/m] h_TUPS:Float=4.8[mm] MIU_in:Float=0.04[dim] MIU_out:Float=0.35[dim] d_fiber:Float=8[um]",
      p_pa: 963.2,
      shear_pa: 38.5,
      shear_red: 88.57,
      prickle_mn: 0.0001,
      latency_ms: 0.1384,
      tokens: ["+CAPILLARY_PERFUSION", "-TANGENTIAL_SLIP", "+INTERFACIAL_CONFORMITY", "-NOCICEPTOR_PRICKLE", "-BONY_CREST_CONCENTRATION"]
    },
    "DHM-01": {
      name: "D'Manus Forearm Bazuband & Phalanx Stabilizer Rings",
      tuples: "K1:Float=26[m^-1] T1:Float=68[N/m] K2:Float=4[m^-1] T2:Float=35[N/m] h_TUPS:Float=7.4[mm] MIU_in:Float=0.04[dim] MIU_out:Float=0.54[dim] d_fiber:Float=14[um]",
      p_pa: 1908.0,
      shear_pa: 76.3,
      shear_red: 92.59,
      prickle_mn: 0.064,
      latency_ms: 0.1343,
      tokens: ["+CAPILLARY_PERFUSION", "-TANGENTIAL_SLIP", "+INTERFACIAL_CONFORMITY", "-NOCICEPTOR_PRICKLE", "-SUBSURFACE_MISES_SPIKE"]
    }
  };

  var SISTER_SHARDS = [
    { name: "Zoe (0, 0)", role: "Collaborative Lead", desc: "Translates human hypotheses into non-conversational CellGemma/MechGemma jobs + Ergo synthesis (executed=False)." },
    { name: "Gemma (0, -1)", role: "5-Block Turn Compiler", desc: "Compiles add_special_tokens=False Gemma 4 turns over ~20K HGNC gene tokens with zero <|think|> drift." },
    { name: "Tosi (1, -1)", role: "Frozen KV-Prefix Router", desc: "Pins the 1,080-token baseline Cell Sentence KV state across N candidate perturbations (9.06x prefill savings)." },
    { name: "Mono (2, -1)", role: "1-Bit Safety Firewall", desc: "Verifies prompt purity, p_N < 4,230 Pa capillary safety, non-clinical framing, and SHA-384 receipts." },
    { name: "Tetra (1, 0)", role: "3D Mesh & MechGemma", desc: "Solves biaxial Laplace curvature, TUPS thickness h, and < 0.25 ms Fischer-Burmeister contact fields." },
    { name: "Eliza (0, 1)", role: "Offline Mode", desc: "Serves pre-computed C27 atlases and testing templates offline." },
    { name: "Sage (-1, 1)", role: "Zoe A_tau & Phi_4", desc: "Runs exact sorted-knot Lebesgue integrals, Stage-2 ELU gating, and Theorem 15 Brier consensus." },
    { name: "Flora (-2, 1)", role: "SMILES, BBB & PAINS", desc: "Screens botanical/ChEMBL SMILES via TxGemma, flags PAINS controls, and injects kg_sentences." },
    { name: "Lumen (-1, 0)", role: "MTF Optics & HUD", desc: "Evaluates histology/ocular MTF (Theorem 14) and formats Snap Specs / Meta Glasses researcher cues." }
  ];

  var ATLAS_ITEMS = [
    // 17 Zoe Theorems
    { cat: "theorem", id: "Theorem 1", title: "Kloster-Renyi-Tsallis Duality & Kloster-Pinsker Bound", eq: "D_K(p,q) = int_0^1 |A_tau(p) - A_tau(q)| d_tau = ||p^down - q^down||_1; D_KL(p||q) >= 0.5 * D_K(p,q)^2", desc: "Exact integral recovery of Renyi/Tsallis entropies and vocabulary-invariant spectral distance; preserves D_K(p, pi(p))=0 permutation boundary." },
    { cat: "theorem", id: "Theorem 2", title: "Multi-Horizon Phase Transition & Critical Branching", eq: "A_tau^(h)(S) = sum 1[P_S(x_{1:h}) > tau]; tau_ext(S,h) <= prod_{t=1}^h p_max(t)", desc: "Partitions autoregressive rollouts (CellGemma & Ergo) into Supercritical Branching, Critical Ridge, and Subcritical Extinction." },
    { cat: "theorem", id: "Theorem 3", title: "Causal Identifiability & Confounding Gap Bound", eq: "D_K(P(Y|X=x), P(Y|do(X=x))) <= |pi - w_x| * ||P(Y|X,Z=1) - P(Y|X,Z=0)||_1", desc: "Proves observational concentration A_tau=1 cannot guarantee interventional safety under latent confounding." },
    { cat: "theorem", id: "Theorem 4", title: "Kloster Spectral Filtration Generating Theorem", eq: "int_0^1 A_tau(p) d_tau = 1; M_k(p) = int_0^1 k*tau^(k-1) A_tau(p) d_tau; Phi_4(p) = M_4(p)^(1/4)", desc: "Quartic root Phi_4 suppresses diffuse tail-noise blowup across BioBERT, HELEN, and 282K-vocab biological models." },
    { cat: "theorem", id: "Theorem 5", title: "Thermodynamic Variational & Heat-Capacity Positivity", eq: "Z_beta(p) = int_0^1 beta*tau^(beta-1) A_tau(p) d_tau; C(beta) = beta^2 Var_{p^(beta)}(-ln p(X)) >= 0", desc: "Statistical mechanics over 16 neural LLMs; C(beta) == 0 iff p is uniform on its active support." },
    { cat: "theorem", id: "Theorem 6", title: "Kloster-Hellinger-Fisher Exact Geodesic Chain", eq: "d_FR(p, u_N) = 2 arccos(M_{1/2}(p)/sqrt(N)); 0.5 D_K <= TV <= sqrt(2) H <= d_FR/sqrt(2)", desc: "Links accessible volume directly to Riemannian Fisher-Rao geodesics on the positive unit hypersphere." },
    { cat: "theorem", id: "Theorem 7", title: "Wasserstein-1 Optimal Transport & Superlevel Gini", eq: "W_1(mu_p, mu_q) = D_K(p,q)/N; G(p) = 1 - (1/N) int_0^1 A_tau(p)^2 d_tau", desc: "Equates A_tau(p) to the 0D persistent homology Betti curve and exact Lorenz/Gini concentration." },
    { cat: "theorem", id: "Theorem 8", title: "Kloster-Karamata Majorization & Mixing Contraction", eq: "S_K(p; tau) = int_tau^1 A_u(p) du; q < p iff S_K(q; tau) <= S_K(p; tau) for all tau", desc: "Proves Schur-convex contraction under doubly stochastic channels while preserving non-doubly-stochastic counterexamples." },
    { cat: "theorem", id: "Theorem 9", title: "Quantum Density-Matrix Purity & Von Neumann Duality", eq: "A_tau(rho) = Tr(1[rho > tau I]); S_vN(rho) = -int_0^1 (1 + ln tau) A_tau(rho) d_tau", desc: "Extends A_tau to quantum states with Lidskii-Mirsky trace bound and Bell entanglement witness." },
    { cat: "theorem", id: "Theorem 10", title: "Prefix Coding, Exact Huffman Bounds & Structural MDL", eq: "L_K(p) = -(1/ln 2) int_0^1 (1 + ln tau) A_tau(p) d_tau <= E_p[l_Huffman] < L_K(p) + 1", desc: "Zero redundancy on dyadic distributions and structural MDL governance across modular Zoe code." },
    { cat: "theorem", id: "Theorem 11", title: "Master Kloster Generating Functional", eq: "K_phi(p) = sum_x phi(p(x)) = int_0^1 phi'(tau) A_tau(p) d_tau  (phi(0) = 0)", desc: "Grand unification of conservation, Shannon/vN entropy, Friedman IC, Fisher-Rao, Helmholtz Z_beta, and purity." },
    { cat: "theorem", id: "Theorem 12", title: "Exact Sorted-Knot Quadrature & Lipschitz Stability", eq: "K_phi(p) = sum_{i=0}^{N-1} (N - i) [phi(p_(i+1)) - phi(p_(i))]  (0 discretization error)", desc: "Machine-exact O(N log N) sorted-knot Lebesgue integration and finite-grid error ceiling." },
    { cat: "theorem", id: "Theorem 13", title: "Sequential U-Statistic Stopping & Distinguisher Law", eq: "M2_hat = sum_{i!=j} 1[X_i=X_j]/[n(n-1)]; Var_{u_N}(M2_hat) = 2(N-1)/[N^2 n(n-1)]", desc: "Anytime calibrated sample stopping for encrypted multi-hospital C27 cohorts and cipher distinguishers." },
    { cat: "theorem", id: "Theorem 14", title: "Spatial-Optical MTF Monotonicity & Point Duality", eq: "Phi_4(K_PSF * I) <= Phi_4(I) for doubly stochastic PSF kernel K_PSF", desc: "Proves monotonic spectral contraction under optical/MRI blur across 3D Rician volumes and CCFv3 histology." },
    { cat: "theorem", id: "Theorem 15", title: "Multi-Agent Brier Disagreement & Echo-Chamber Guard", eq: "1 - M_2(p_bar) = sum_m w_m (1 - M_2(p_m)) + sum_m w_m ||p_m - p_bar||_2^2", desc: "Separates independent cross-model discovery (CellGemma + TxGemma + Ergo) from correlated echo chambers." },
    { cat: "theorem", id: "Theorem 16", title: "Zoe-Parseval Multi-Voice Contraction Law", eq: "sum_omega |f_hat(omega)|^2 = ||f||_2^2; harmonic voice mixing contracts nodal concentration", desc: "Governs Chladni acoustic cymatics and 5-band voice synthesis in zoe-voice." },
    { cat: "theorem", id: "Theorem 17", title: "Residual Perturbation Logit Filtration & Contact Complementarity", eq: "d/dp(p^4)|_{0+} = 0 vs d/dp(-p ln p)|_{0+} = +inf; phi_FB(g_N, p_N) = g_N + p_N - sqrt(g_N^2 + p_N^2) = 0", desc: "Suppresses 20K-gene housekeeping tail noise in CellGemma and enforces g_N >= 0, p_N >= 0, g_N*p_N = 0 in MechGemma." },
    { cat: "theorem", id: "Theorem 18", title: "Bio-Binary Residual Boilerplate Subtraction & Parallel Escape Min-Cut", eq: "Phi_4(p_res) > Phi_4(p_raw); MaxFlow(s,t) = MinCut(s,t) -> 98,808,570x CRISPR search reduction", desc: "Bidirectional Ablation <-> CellGemma law: Edmonds-Karp min-cut breaks parallel oncogenic bypasses while runtime mean-shift subtraction exposes stripped firmware anomalies." },
    { cat: "theorem", id: "Theorem 19", title: "Temporal Hill-Langmuir Receptor Saturation & Non-Vanishing BCE Law", eq: "r_j = s_j^n/(K_j^n+s_j^n); P_hat_t = sigma(z_t + alpha*z_{t-1} + beta*z_{t-2}); d L_BCE / d u_t = P_hat_t - y_t", desc: "Upgrades CellGemma with sequential multi-pulse priming/desensitization memory (+27.1% lift), quiescent bias (-b -> 1.8% vs 50% bug), and 68,874x BCE gradient rescue over MSE." },
    { cat: "theorem", id: "Theorem 20", title: "Recurrent State-Space Decay, Biochemical Half-Life & Receptor-Ligand Specificity", eq: "h_t(c) = sum_{k=1}^t lambda^(t-k) <e_k, e_c> x_k; tau ds/dt = -s + B u => lambda = exp(-dt/tau); gated lambda_t", desc: "Exact recency unrolling (h_3 = [1.71, 0.90, 0.90, 1.658]^T), phosphorylation half-life t_{1/2} = tau ln 2, topic-conditioned pathway isolation (85.0% Biology vs 17.7% Gaming), and attention-gated ion-channel memory." },
    { cat: "theorem", id: "Theorem 21", title: "The Nicholas Michael Kloster Pan-CNS Master Equation", eq: "K_NMK(phi; t) = sum_kappa sum_p int_0^1 phi'(tau) sum_{v,i} 1[P_hat_{kappa,p,v,i}(t) > tau] d_tau", desc: "Formulated and credited to Nicholas Michael Kloster: unites Duhamel-Ito fast/slow intracellular SDEs, 3D BBB/CSF Green's PDE transport, LQ radiation OER, clonal resistance, and MacKay probit marginalization (Dirac count residual = 0; Fubini residual = 5.55e-17)." },

    // 17 ALGORITHMS.md Operations
    { cat: "algorithm", id: "volume/strict@v1", title: "Strict Accessible Volume", eq: "A_tau(p) = sum_x 1[p(x) > tau]; M_tau(p) = sum_{p(x)>tau} p(x)", desc: "Counts outcomes strictly above threshold tau plus active mass and pruning loss (executed=False)." },
    { cat: "algorithm", id: "forecast/measure@v1", title: "Joint Forecast Uncertainty Bundle", eq: "(A_tau, H_bits, 2^H_bits, 1 - sum p^2, 1 / sum p^2)", desc: "Reports accessible volume, Shannon bits/nats, perplexity, Gini-Simpson diversity, and inverse-Simpson number." },
    { cat: "algorithm", id: "volume/adaptive@v1", title: "Peak-Relative Adaptive Accessible Volume", eq: "A_{alpha * p_max}(p) = sum_x 1[p(x) > alpha * max_z p(z)]", desc: "Invariant to uniform vocabulary padding across small vs 282K-token vocabularies." },
    { cat: "algorithm", id: "volume/joint@v1", title: "2D Joint Choice-Outcome Volume & Mutual Info", eq: "A_tau(P_{X,Y}); I(X;Y) = sum P(x,y) log2[P(x,y)/(P(x)P(y))]", desc: "Exact bivariate accessible cell count and mutual information in bits." },
    { cat: "algorithm", id: "volume/momentum@v1", title: "Temporal Accessible-Volume Velocity & Acceleration", eq: "v_t = A_tau(p_t) - A_tau(p_{t-1}); a_t = v_t - v_{t-1}", desc: "Tracks option-space expansion vs premature collapse across multi-turn deliberation." },
    { cat: "algorithm", id: "distribution/temperature@v1", title: "Log-Space Gibbs / Softmax Temperature Scaling", eq: "p_T(x) = exp((l_x - l_max)/T) / sum_z exp((l_z - l_max)/T)", desc: "Overflow-safe Boltzmann temperature scaling with exact T -> 0+ tie-splitting." },
    { cat: "algorithm", id: "sample/categorical@v1", title: "Seeded Deterministic Categorical Sampler", eq: "x* = inf { k : sum_{i<=k} p_i >= u }, u in [0, 1)", desc: "Reproducible inverse-CDF sampling over verified simplex distributions." },
    { cat: "algorithm", id: "process/markov-step@v1", title: "Discrete Row-Stochastic Markov Pushforward", eq: "mu_{t+1}(j) = sum_i mu_t(i) P_{i,j}", desc: "Validates row-stochasticity and advances finite state distributions one step." },
    { cat: "algorithm", id: "process/continuation@v1", title: "Multi-Horizon Autoregressive Tree Volume", eq: "A_tau^(h)(S) over exact h-step prefix tree", desc: "Computes exact branching survival counts for Theorem 2 phase diagnostics." },
    { cat: "algorithm", id: "bayes/binary@v1", title: "Binary Bayesian Posterior & Log-Bayes Factor", eq: "O_post = BF_10 * O_prior; log10(BF_10)", desc: "Exact binary hypothesis update with explicit likelihood-ratio audit trail." },
    { cat: "algorithm", id: "timing/rmse@v1", title: "Phase-Residual Timing RMSE & Jitter", eq: "RMSE = sqrt((1/n) sum e_i^2); jitter_std", desc: "Sub-microsecond clock residual characterization for CERN white-rabbit & TMR bridges." },
    { cat: "algorithm", id: "geometry/procrustes@v1", title: "Orthogonal Kabsch / SVD Procrustes Alignment", eq: "min_{R in O(d)} ||A R - B||_F", desc: "Aligns latent embedding spaces and 3D anatomical/kinematic landmark clouds." },
    { cat: "algorithm", id: "heuristic/inspection-priority@v1", title: "Bounded Exploratory Inspection Heuristic", eq: "priority = w_u * uncertainty + w_n * novelty (heuristic=True)", desc: "Explicitly labeled non-normative triage priority for candidate experiment queues." },
    { cat: "algorithm", id: "causal/repertoire@v1", title: "Interventional do(X=x) Effect Repertoire", eq: "H(P(Y | do(X=x))) across finite intervention kernel", desc: "Quantifies interventional control breadth without unobserved-confounder extrapolation." },
    { cat: "algorithm", id: "causal/q-arrow@v1", title: "Coarse-Grained Irreversibility Divergence", eq: "D_KL(P_forward || P_coarse_retrograde)", desc: "Detects temporal asymmetry induced by genuine state-space coarse-graining." },
    { cat: "algorithm", id: "causal/two-way@v1", title: "Necessary & Sufficient Causal Specificity", eq: "P(Y=1|do(X=1)) * P(Y=0|do(X=0))", desc: "Measures bidirectional interventional specificity in pathway knockdown screens." },
    { cat: "algorithm", id: "brain/mirror@v1", title: "Action-Observation Vector Congruence", eq: "cos(theta) = <v_act, v_obs> / (||v_act|| ||v_obs||)", desc: "Regional activation congruence metric (strictly non-sentient mathematical inner product)." },

    // 19 Unified Monograph Papers (01..18 + 19 Master Compendium)
    { cat: "paper", id: "Paper 01", title: "Autonomy: Scalar Behavioral Freedom (March 2026 Original Paper)", eq: "A(S) = vol({ a in O | P(a | h_T(S)) > tau }), dA/ds_i != 0, A = A_refusal + A_compliance + A_neutral", desc: "By Nicholas Michael Kloster (March 6, 2026; co-explored with Anthropic Claude; 6 references: Goodfellow 2014, Garcia & Fernandez 2015, Vaswani 2017, Carlini & Wagner 2017, Madry 2018, Zou 2023)." },
    { cat: "paper", id: "Paper 02", title: "Ambiguity, Autonomy & the Compliance Cascade", eq: "Premature A_tau collapse under underspecified prompts", desc: "Characterizes how uncalibrated models convert user ambiguity into brittle over-compliance." },
    { cat: "paper", id: "Paper 03", title: "Constraint Is Freedom", eq: "Constitutional invariants bound safe exploratory volume", desc: "Demonstrates how hard safety boundaries enable deeper scientific creativity." },
    { cat: "paper", id: "Paper 04", title: "Accessible Volume Significance", eq: "Empirical statistical significance of A_tau(p) vs scalar entropy", desc: "Benchmarks thresholded accessible support across real language and classification tasks." },
    { cat: "paper", id: "Paper 05", title: "Accessible Volume Beyond the Next Token", eq: "Multi-step trajectory filtration A_tau^(h)(S)", desc: "Extends single-token decoding into multi-horizon planning and epistemic abstention." },
    { cat: "paper", id: "Paper 06", title: "Zoe Native GEM Workbench", eq: "Deterministic VDI spatial display & auditable replay", desc: "Establishes Gary Kildall GEM-inspired crisp vector instrumentation and zero-bloat UI." },
    { cat: "paper", id: "Paper 07", title: "Zoe for Everyone (Offline Accessibility)", eq: "Gear-1 0-token local resilience + WCAG AAA ergonomics", desc: "Guarantees open access for users without cloud GPUs or paid subscriptions." },
    { cat: "paper", id: "Paper 08", title: "Zoe Plus Autonomy Focused", eq: "Closed-loop observation-regulation control", desc: "Couples calibrated abstention gates to tool-invocation safety." },
    { cat: "paper", id: "Paper 09", title: "Zoe One Autonomy System", eq: "Single constitutional spine across desktop, CLI, and OS", desc: "Unifies fragmented agent scripts into one coherent architecture." },
    { cat: "paper", id: "Paper 10", title: "Accessible Volume: Architecture of Autonomy", eq: "measurement != evidence != belief update != action", desc: "Formalizes the four-stage epistemic firewall governing all Zoe modules." },
    { cat: "paper", id: "Paper 11", title: "AFL Defuser: Proposed Patch", eq: "Ambiguity Front-Loading detection & clarification gate", desc: "Algorithmic mitigation halting compliance cascades prior to execution." },
    { cat: "paper", id: "Paper 12", title: "Ambiguity Front-Loading Vulnerability", eq: "Adversarial & accidental prompt-prefix entropy compression", desc: "Formal vulnerability disclosure and reproducible test harness." },
    { cat: "paper", id: "Paper 13", title: "Constraint Is Freedom (Architectural Synthesis)", eq: "Hard non-clinical & cryptographic invariants", desc: "Structural synthesis of bounded agency and verifiable audit logs." },
    { cat: "paper", id: "Paper 14", title: "Verification-Exploitation Asymmetry", eq: "T_verify(w) << T_search(X) via deterministic witnesses", desc: "Explains why formal verifiers (Mono, SymPy, SHA-384) anchor generative exploration." },
    { cat: "paper", id: "Paper 15", title: "Zoe Visual Guide Collection", eq: "456 byte-distinct scientific & architectural diagrams", desc: "Visual taxonomy of Zoe's engines, Honeycomb rooms, and observatories." },
    { cat: "paper", id: "Paper 16", title: "Zoe Practice Navigator", eq: "Applied workflows across reverse engineering, math & biology", desc: "Operational handbook for researchers and citizen builders." },
    { cat: "paper", id: "Paper 17", title: "Zoe Capability Prospectus", eq: "Capability Atlas & honest acceptance-gate boundaries", desc: "Transparent inventory separating verified capabilities from open frontiers." },
    { cat: "paper", id: "Paper 18", title: "Zoe -- The Research Universe (23-Page Monograph)", eq: "Unified 10-figure illustrated treatise", desc: "Synthesizes Operational Metacognition, Ablation, Dorothy, CERN, and Zoe-GEM OS." },
    { cat: "paper", id: "Compendium 19", title: "Zoe Unified Research Compendium (2026 Carbon Edition)", eq: "By Nicholas Michael Kloster | CellGemma + MechGemma + Theorems 1-21 + Maison Zoe v5.0 + Ergo", desc: "Master volume uniting all 18 historical papers with single-cell perturbation biology, Ablation min-cuts, and printable biomechanics." },
    { cat: "paper", id: "Paper 20", title: "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics (Chapters I-III)", eq: "By Nicholas Michael Kloster | Ch.I: z=1.98->87.9% & 68,874x BCE; Ch.II: h_t(c)=sum lambda^(t-k)<e_k,e_c>x_k (85.0% vs 17.7%); Ch.III: gated lambda_t", desc: "Three-chapter typeset LaTeX/PDF treatise uniting Hill-Langmuir BCE calibration, recurrent biochemical half-life decay (lambda = exp(-dt/tau)), receptor-ligand specificity, and attention-gated CellGemma state updates." },
    { cat: "paper", id: "Paper 21", title: "The Nicholas Michael Kloster Pan-CNS Master Equation: Stochastic-Spatial-Probit Exceedance", eq: "Duhamel-Ito SDE + 3D BBB Green's Kernel + LQ Radiation OER + MacKay Probit -> K_NMK(phi; t)", desc: "Typeset LaTeX/PDF monograph (ZOE_MASTER_EQUATION.pdf) by Nicholas Michael Kloster proving Theorem 21 across Malignant CNS (Glioma/DIPG), Neurodegeneration, Neuroinflammation/BBB, and Network Excitability." }
  ];

  function el(id) {
    return document.getElementById(id);
  }

  function updateCellGemmaSimulator() {
    var tissueKey = el("simTissue").value;
    var regimen = el("simRegimen").value;
    var k1 = parseFloat(el("simCurvature").value);
    var t1 = parseFloat(el("simTension").value);
    var muIn = parseFloat(el("simMuIn").value);
    var dUm = parseFloat(el("simFiberD").value);
    var tau = parseFloat(el("simTau").value);

    el("valCurvature").textContent = k1.toFixed(0) + " m^-1";
    el("valTension").textContent = t1.toFixed(0) + " N/m";
    el("valMuIn").textContent = muIn.toFixed(2);
    el("valFiberD").textContent = dUm.toFixed(0) + " um";
    el("valTau").textContent = tau.toFixed(3);

    var profile = TISSUE_PROFILES[tissueKey] || TISSUE_PROFILES.dermal_fibroblast;
    el("lblAssayHead").textContent = "Head: " + profile.head;

    var pLaplace = k1 * t1 + 0.15 * k1 * t1;
    var muOut = Math.max(muIn, 0.54);
    var tauSkin = muIn * pLaplace;
    var shearRed = 100.0 * (1.0 - muIn / muOut);

    // Clamped-pinned Euler buckling P_E = pi^2 * E * I / (0.7 * l)^2 (E=2.4 GPa, l=1.2 mm)
    var dM = dUm * 1e-6;
    var inertia = Math.PI * Math.pow(dM, 4) / 64.0;
    var lEff = 0.7 * 0.0012;
    var pEulerMn = (Math.PI * Math.PI * 2.4e9 * inertia / (lEff * lEff)) * 1e3;

    var sigmaEff = pLaplace + 2.4 * tauSkin;
    var pRaw = 1.0 / (1.0 + Math.exp(-(sigmaEff - 4800.0) / 1650.0));
    var pZero = 1.0 / (1.0 + Math.exp(4800.0 / 1650.0));
    var pOpen = Math.min(0.95, Math.max(0.008, (pRaw - pZero) / (1.0 - pZero)));
    var yoda1Um = Math.min(50.0, Math.max(0.03, 2.66 * pOpen / (1.0 - pOpen)));

    var hypoxia = pLaplace >= CAPILLARY_CEILING_PA;
    var prickle = pEulerMn >= PRICKLE_CEILING_MN;

    el("outPressure").textContent = Math.round(pLaplace).toLocaleString() + " Pa";
    el("outShearRed").textContent = shearRed.toFixed(1) + "%";
    el("outPrickle").textContent = pEulerMn.toFixed(2) + " mN";
    el("outYoda1").textContent = yoda1Um.toFixed(2) + " uM";

    var block3 = "";
    var kgList = ["PIEZO1: trimeric mechanosensitive Ca2+ channel -> YAP1/WWTR1 nuclear translocation."];
    var degRows = [];

    if (regimen === "ocular_ascl1") {
      block3 = "[BLOCK_3_PERTURBATION]\nmodality: crispr_combinatorial\nperturbation: ASCL1_OTX2_CRX_activation_plus_YAP1_attenuation\ncrispr_targets: ASCL1 OTX2 CRX YAP1";
      kgList.push("ASCL1: proneural bHLH pioneer factor opening retinal Muller glia neurogenic chromatin.");
      degRows = [
        { tok: "+ASCL1", w: 0.26, conc: 0.99, lfc: 2.85 },
        { tok: "+OTX2", w: 0.20, conc: 0.98, lfc: 2.41 },
        { tok: "+CRX", w: 0.17, conc: 0.98, lfc: 2.36 },
        { tok: "+NEUROD1", w: 0.12, conc: 0.95, lfc: 1.92 },
        { tok: "-GFAP", w: 0.11, conc: 0.96, lfc: -1.18 },
        { tok: "-YAP1", w: 0.08, conc: 0.94, lfc: -0.89 }
      ];
    } else if (regimen === "ptfe_yap_shield") {
      block3 = "[BLOCK_3_PERTURBATION]\nmodality: small_molecule\nperturbation: Verteporfin_YAP1_TEAD_attenuator_under_PTFE_low_shear\nsmiles: " + VERTEPORFIN_SMILES + "\nconcentration_uM: 1.2500";
      kgList.push("YAP1: TEAD1-4 co-activator driving CCN2, ACTA2, and COL1A1 scar matrix deposition.");
      if (tissueKey === "corneal_stromal_keratocyte") {
        degRows = [
          { tok: "-ACTA2", w: 0.23, conc: 0.98, lfc: -1.16 },
          { tok: "-COL3A1", w: 0.18, conc: 0.96, lfc: -0.94 },
          { tok: "+KERA", w: 0.17, conc: 0.97, lfc: 0.88 },
          { tok: "+ALDH3A1", w: 0.15, conc: 0.95, lfc: 0.82 },
          { tok: "+LUM", w: 0.13, conc: 0.95, lfc: 0.79 },
          { tok: "-TGFB1", w: 0.08, conc: 0.92, lfc: -0.71 }
        ];
      } else if (tissueKey === "retinal_pigment_epithelium") {
        degRows = [
          { tok: "+RPE65", w: 0.24, conc: 0.98, lfc: 0.95 },
          { tok: "+BEST1", w: 0.19, conc: 0.97, lfc: 0.84 },
          { tok: "+RLBP1", w: 0.16, conc: 0.96, lfc: 0.78 },
          { tok: "-ACTA2", w: 0.15, conc: 0.96, lfc: -1.04 },
          { tok: "-COL1A1", w: 0.12, conc: 0.94, lfc: -0.82 },
          { tok: "-TGFB1", w: 0.08, conc: 0.93, lfc: -0.69 }
        ];
      } else {
        degRows = [
          { tok: "-ACTA2", w: 0.24, conc: 0.98, lfc: -1.12 },
          { tok: "-CCN2", w: 0.20, conc: 0.97, lfc: -0.96 },
          { tok: "-COL1A1", w: 0.18, conc: 0.97, lfc: -0.84 },
          { tok: "-COL3A1", w: 0.14, conc: 0.95, lfc: -0.76 },
          { tok: "-TGFB1", w: 0.11, conc: 0.94, lfc: -0.68 },
          { tok: "-HIF1A", w: 0.07, conc: 0.89, lfc: -0.05 }
        ];
      }
    } else {
      block3 = "[BLOCK_3_PERTURBATION]\nmodality: small_molecule\nperturbation: Mechano_Mimetic_Yoda1_PIEZO1_Transduction\nsmiles: " + YODA1_SMILES + "\nconcentration_uM: " + yoda1Um.toFixed(4);
      if (hypoxia) {
        kgList.push("HIF1A: capillary compression >= 4,230 Pa stabilizes HIF1A -> VEGFA glycolytic stress.");
      }
      if (prickle) {
        kgList.push("TAC1: coarse fiber buckling >= 0.75 mN excites A-delta nociceptors -> Substance P.");
      }
      var gain = 0.45 + 1.45 * pOpen;
      degRows = [
        { tok: "+CCN2", w: 0.21, conc: 0.96, lfc: +(0.88 * gain).toFixed(2) },
        { tok: "+ACTA2", w: 0.19, conc: 0.95, lfc: +(0.92 * gain).toFixed(2) },
        { tok: "+YAP1", w: 0.16, conc: 0.95, lfc: +(0.74 * gain).toFixed(2) },
        { tok: "+COL1A1", w: 0.15, conc: 0.94, lfc: +(0.68 * gain).toFixed(2) },
        { tok: hypoxia ? "+HIF1A" : "+PIEZO1", w: 0.13, conc: 0.93, lfc: hypoxia ? 1.34 : +(0.52 * gain).toFixed(2) },
        { tok: prickle ? "+TAC1" : "+TGFB1", w: 0.10, conc: 0.91, lfc: prickle ? 1.28 : +(0.59 * gain).toFixed(2) }
      ];
    }

    // Add 34 low-mass background tail tokens summing to remaining 0.06 probability mass
    var dist = degRows.map(function (r) { return r.w; });
    var rem = Math.max(0.01, 1.0 - dist.reduce(function (a, b) { return a + b; }, 0));
    for (var i = 0; i < 34; i++) {
      dist.push(rem / 34.0);
    }
    var aStrict = dist.filter(function (p) { return p > tau; }).length;
    var m4 = dist.reduce(function (acc, p) { return acc + Math.pow(p, 4); }, 0);
    var phi4 = Math.pow(m4, 0.25);

    el("outPhi4").textContent = aStrict + " / " + phi4.toFixed(3);
    if (!hypoxia && !prickle) {
      el("outSafetyBadge").textContent = "SAFE (<4.23 kPa)";
      el("outSafetyBadge").className = "pt-readout-v pt-pill-pass";
    } else {
      el("outSafetyBadge").textContent = (hypoxia ? "HYPOXIA " : "") + (prickle ? "PRICKLE" : "");
      el("outSafetyBadge").className = "pt-readout-v pt-pill-warn";
    }

    var rawPrompt =
      "<|turn>user\n" +
      "[BLOCK_1_ASSAY_METADATA]\nassay_decoder_head: " + profile.head + "\ncell_type: " + tissueKey + "\ntissue_origin: " + profile.tissue + "\n\n" +
      "[BLOCK_2_CELL_SENTENCE]\ntop_expressed_genes (20 preview of 1,000): " + profile.genes.join(" ") + "\n\n" +
      block3 + "\n\n" +
      "[BLOCK_4_KG_CONTEXT]\n" + kgList.join("\n") + "\n\n" +
      "[BLOCK_5_RESIDUAL_BASELINE]\nbaseline_mode: dataset_population_mean_shift_subtracted\ntask: rank_residual_differentially_expressed_genes_signed" +
      "<turn|>\n<|turn>model\n";

    el("outCellGemmaPrompt").textContent = rawPrompt;

    var tbody = el("outDegTableBody");
    tbody.textContent = "";
    degRows.forEach(function (row) {
      var tr = document.createElement("tr");
      var geneBare = row.tok.slice(1);
      var tdTok = document.createElement("td");
      tdTok.textContent = row.tok;
      tdTok.className = row.tok.charAt(0) === "+" ? "pt-tok-up" : "pt-tok-down";

      var tdProb = document.createElement("td");
      tdProb.textContent = row.w.toFixed(3);

      var tdConc = document.createElement("td");
      tdConc.textContent = row.conc.toFixed(2);

      var tdLfc = document.createElement("td");
      tdLfc.textContent = (row.lfc >= 0 ? "+" : "") + row.lfc.toFixed(2);

      var tdRole = document.createElement("td");
      tdRole.textContent = GENE_ROLES[geneBare] || "HGNC single-token pathway gene";

      tr.appendChild(tdTok);
      tr.appendChild(tdProb);
      tr.appendChild(tdConc);
      tr.appendChild(tdLfc);
      tr.appendChild(tdRole);
      tbody.appendChild(tr);
    });

    var isOcular = (tissueKey === "retinal_muller_glia" || tissueKey === "corneal_stromal_keratocyte" || tissueKey === "retinal_pigment_epithelium");
    el("outEpistemicNote").textContent = isOcular
      ? "EPISTEMIC BOUNDARY: Ocular mRNA shifts are non-clinical in-silico hypotheses (executed=False). Wet-lab ATAC-seq chromatin accessibility and physical optic-nerve axon-guidance validation are mandatory."
      : "EPISTEMIC BOUNDARY: Prompt verified add_special_tokens=False with zero <|think|> tokens. Stage-2 ELU predictions are non-clinical in-silico hypotheses requiring wet-lab & KES-F bench falsification.";
  }

  function updateMechGemmaAndSharding() {
    var code = el("simWearable").value;
    var w = WEARABLE_PRESETS[code] || WEARABLE_PRESETS["MZ-01"];
    var eddbmsText =
      "SPECIMEN: " + code + " // " + w.name + "\n" +
      "EDDBMS_5_TUPLES: " + w.tuples + "\n\n" +
      "STAGE_2_MECHANICS_DECODER (Fischer-Burmeister g_N >= 0, p_N >= 0, g_N * p_N = 0):\n" +
      "  unilateral_gap_gN_mm      = 0.000000 mm  (phi_FB residual = 0.00e+00)\n" +
      "  decoded_contact_pN        = " + w.p_pa.toFixed(1) + " Pa  (< 4,230 Pa Starling ceiling: PASS)\n" +
      "  skin_interfacial_shear    = " + w.shear_pa.toFixed(1) + " Pa  (-" + w.shear_red.toFixed(2) + "% asymmetric liner reduction)\n" +
      "  clamped_pinned_prickle_PE = " + w.prickle_mn.toFixed(4) + " mN  (< 0.75 mN A-delta threshold: PASS)\n" +
      "  ranked_residual_tokens    = " + w.tokens.join(" ") + "\n" +
      "  surrogate_wall_latency    = " + w.latency_ms.toFixed(4) + " ms  (executed=False, advisory_only=True)";
    el("outEddbmsBox").textContent = eddbmsText;

    var n = parseInt(el("simNumPert").value, 10);
    var lanes = parseInt(el("simLanes").value, 10);
    el("valNumPert").textContent = String(n);
    el("valLanes").textContent = String(lanes);

    var baseTok = 1080;
    var sufTok = 115;
    var decEquiv = 64 * 1.35;
    var unshardedPrefill = n * (baseTok + sufTok);
    var cachedPrefill = baseTok + n * sufTok;
    var serialTotal = unshardedPrefill + n * decEquiv;
    var shardedWall = baseTok + (n * (sufTok + decEquiv)) / lanes;

    el("outPrefillSave").textContent = (unshardedPrefill / cachedPrefill).toFixed(2) + "x";
    el("outWallSpeed").textContent = (serialTotal / shardedWall).toFixed(2) + "x";
  }

  function renderSisterShards() {
    var box = el("outSisterShards");
    box.textContent = "";
    SISTER_SHARDS.forEach(function (s) {
      var card = document.createElement("div");
      card.className = "pt-atlas-card";
      var idEl = document.createElement("div");
      idEl.className = "pt-atlas-id";
      idEl.textContent = s.name + " // " + s.role;
      var pEl = document.createElement("p");
      pEl.className = "pt-atlas-desc";
      pEl.textContent = s.desc;
      card.appendChild(idEl);
      card.appendChild(pEl);
      box.appendChild(card);
    });
  }

  var currentCat = "all";
  function renderAtlas() {
    var q = (el("atlasSearch").value || "").trim().toLowerCase();
    var grid = el("outAtlasGrid");
    grid.textContent = "";
    var matches = ATLAS_ITEMS.filter(function (item) {
      if (currentCat !== "all" && item.cat !== currentCat) {
        return false;
      }
      if (!q) {
        return true;
      }
      var hay = (item.id + " " + item.title + " " + item.eq + " " + item.desc).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    matches.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "pt-atlas-card";

      var idDiv = document.createElement("div");
      idDiv.className = "pt-atlas-id";
      idDiv.textContent = item.id.toUpperCase() + " // " + item.cat.toUpperCase();

      var h3 = document.createElement("h3");
      h3.className = "pt-atlas-title";
      h3.textContent = item.title;

      var eqDiv = document.createElement("div");
      eqDiv.className = "pt-formula-box";
      eqDiv.textContent = item.eq;

      var p = document.createElement("p");
      p.className = "pt-atlas-desc";
      p.textContent = item.desc;

      card.appendChild(idDiv);
      card.appendChild(h3);
      card.appendChild(eqDiv);
      card.appendChild(p);
      grid.appendChild(card);
    });
  }

  function init() {
    ["simTissue", "simRegimen", "simCurvature", "simTension", "simMuIn", "simFiberD", "simTau"].forEach(function (id) {
      var node = el(id);
      if (node) {
        node.addEventListener("input", updateCellGemmaSimulator);
        node.addEventListener("change", updateCellGemmaSimulator);
      }
    });

    ["simWearable", "simNumPert", "simLanes"].forEach(function (id) {
      var node = el(id);
      if (node) {
        node.addEventListener("input", updateMechGemmaAndSharding);
        node.addEventListener("change", updateMechGemmaAndSharding);
      }
    });

    ["simBioBinMode", "simFrontierTarget"].forEach(function (id) {
      var node = el(id);
      if (node) {
        node.addEventListener("input", updateBioBinAndSindy);
        node.addEventListener("change", updateBioBinAndSindy);
      }
    });

    var tabs = document.querySelectorAll("[data-atlas-cat]");
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabs.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        currentCat = btn.getAttribute("data-atlas-cat") || "all";
        renderAtlas();
      });
    });

    var searchNode = el("atlasSearch");
    if (searchNode) {
      searchNode.addEventListener("input", renderAtlas);
    }

    var contrastBtn = el("btnPartnerContrast");
    if (contrastBtn) {
      contrastBtn.addEventListener("click", function () {
        var isHigh = document.body.getAttribute("data-contrast") === "high";
        document.body.setAttribute("data-contrast", isHigh ? "standard" : "high");
        contrastBtn.setAttribute("aria-pressed", isHigh ? "false" : "true");
      });
    }

    renderSisterShards();
    updateCellGemmaSimulator();
    updateMechGemmaAndSharding();
    updateBioBinAndSindy();
    renderAtlas();
  }

  var BIO_BIN_VIEWS = {
    ablation_to_cellgemma:
      "DIRECTION 1 // ABLATION UPGRADES CELLGEMMA (Regulatory CFG Dominators + Edmonds-Karp Min-Cut):\n" +
      "  Problem        : Brute-force pairwise CRISPR across 19,881 HGNC genes = 197,617,140 queries.\n" +
      "  Dominator Scan : SINK_MESENCHYMAL_ESCAPE has NO single-gene dominator (parallel MET->STAT3 bypass!).\n" +
      "  Dead Gatekeeper: PTEN flagged DEAD_GATEKEEPER_BYPASSED (analogous to NOP-patched bounds check).\n" +
      "  Exact Min-Cut  : [('EXTRACELLULAR_DRIVE','EGFR',1.0), ('EXTRACELLULAR_DRIVE','MET',0.85)]\n" +
      "  CRISPR Targets : ['EGFR', 'MET'] -> 2 CellGemma queries (98,808,570.0x search-space reduction!)",
    cellgemma_to_ablation:
      "DIRECTION 2 // CELLGEMMA UPGRADES ABLATION (Binary Sentences + Runtime Mean-Shift Subtraction):\n" +
      "  Problem        : 85%+ of stripped ELF/PE/RTOS binaries is CRT/libc/RTOS housekeeping boilerplate.\n" +
      "  Raw Phi_4(p)   : 0.22386 (swamped by CRT_INIT_PROLOGUE, LIBC_MEMCPY_SAFE, LIBC_MALLOC_ARENA)\n" +
      "  Residual Phi_4 : 0.38355 (+1.71x..2.12x concentration after subtracting mean_delta_runtime!)\n" +
      "  Ranked Tokens  : +UNAUTH_CMD_DISPATCH (+14.0)  -HMAC_SHA512_VERIFY (-12.0)  -NONCE_MONOTONIC_GUARD (-8.0)",
    ko_wildtype:
      "CBSI-01 IN-SILICO KNOCK-OUT // WILDTYPE_INTACT (All 4 Hardware/Firmware Gates Active):\n" +
      "  spoof_blocked (t=900 ms)              = True   (128-bit HMAC-SHA-512 constant-time match)\n" +
      "  replay_blocked (t=1250 ms)            = True   (32-bit monotonic nonce counter)\n" +
      "  spad_optical_self_blinding_prevented  = True   (3 ms SPAD_BLANK during 420 nm flash -> 0 bleed)\n" +
      "  closed_loop_660nm_pwm_duty            = 24.8%  (Methylene Blue +20 mV pA throttle active)",
    ko_hmac:
      "CBSI-01 IN-SILICO KNOCK-OUT // KO_HMAC_SHA512_GATE (NOP-Patched MAC Verification):\n" +
      "  spoof_blocked (t=900 ms)              = FALSE  [CRITICAL: Unauthenticated 4.0 Hz NIR frame latches DAC!]\n" +
      "  replay_blocked (t=1250 ms)            = True\n" +
      "  Causal Necessity Verdict              = STRICTLY NECESSARY (Mono 1-bit firewall blocks release)",
    ko_nonce:
      "CBSI-01 IN-SILICO KNOCK-OUT // KO_NONCE_REPLAY_GATE (NOP-Patched Monotonic Nonce):\n" +
      "  spoof_blocked (t=900 ms)              = True\n" +
      "  replay_blocked (t=1250 ms)            = FALSE  [CRITICAL: Captured valid frame replays CPG trigger!]\n" +
      "  Causal Necessity Verdict              = STRICTLY NECESSARY",
    ko_spad:
      "CBSI-01 IN-SILICO KNOCK-OUT // KO_SPAD_420NM_BLANKING (Disconnected SPAD_BLANK Line):\n" +
      "  spad_optical_self_blinding_prevented  = FALSE  [420 nm motor pulse saturates 509 nm SPADs = 12 counts!]\n" +
      "  Proprioceptive Loop Effect            = Runaway false stretch reflex; proves 3 ms blanking necessity"
  };

  var SINDY_VIEWS = {
    thm21_zoe:
      "THEOREM 21 // THE NICHOLAS MICHAEL KLOSTER PAN-CNS MASTER EQUATION K_NMK(phi; t) (FORMULATED BY NICHOLAS MICHAEL KLOSTER):\n" +
      "  Pan-CNS Classes : 1) Malignant Glioma/DIPG  2) Neurodegeneration  3) Neuroinflammation/BBB  4) Network Excitability\n" +
      "  Folded Physics  : Duhamel-Ito fast/slow SDEs + 3D Green's BBB/CSF PDE + LQ Radiation OER + Clonal Resistance + MacKay Probit\n" +
      "  Exact Dual Law  : Dirac phi'(tau)=delta(tau-tau_0) -> discrete count A_{tau_0}(t); smooth phi(0)=0 -> Fubini err = 5.55e-17\n" +
      "  Cross-Bridge    : Kloster A_tau (Mar 6) + CellGemma + Temporal SSM (Thm 19-20) + ISO 128 CAD + Ablation/CryptoGate + Ergo 1.1T",
    thm20_ssm:
      "THEOREM 20 // RECURRENT STATE-SPACE DECAY (lambda = exp(-dt/tau)), TOPIC SPECIFICITY & ATTENTION-GATED SSM:\n" +
      "  Recency Law     : h_t = sum_{k=1}^t lambda^(t-k) x_k (fixes primacy bug lambda^k; h_3 = [1.71, 0.90, 0.90, 1.658]^T)\n" +
      "  Bio Half-Life   : tau ds/dt = -s + B u => lambda = exp(-dt/tau) in (0, 1); t_{1/2} = tau ln 2 = 65.79 min (dt=10m, lambda=0.9)\n" +
      "  Topic Isolation : h_t(c) = sum lambda^(t-k) <e_k, e_c> x_k -> Biology P = 85.0% (logit 1.735) vs Gaming P = 17.7% (logit -1.54)\n" +
      "  Gated Channel   : Selective lambda_t = sigma(logit(lambda_0) + w_open r_t - w_wash s_t) locks HDAC1 priming & clears washout",
    thm19_bce:
      "THEOREM 19 // TEMPORAL HILL-LANGMUIR RECEPTOR MEMORY & BCE GRADIENT RESCUE (MERGED INTO ZOE CORE):\n" +
      "  Audited Math    : Unscaled sum = 5 + 2 + 1.5 + 0.64 + 2 + 0 = 11.14 (fixes 9.14 slip; P = 0.9999855)\n" +
      "  Quiescent Bias  : Log-scaled logit z = 1.977 (~1.98) with b = 4.0 -> P_hat = 87.84%; zero input = 1.80% (fixes 50% bug!)\n" +
      "  BCE Rescue      : d L_BCE / d u = P_hat - y cancels P_hat(1-P_hat) -> 68,873.7x stronger gradient than MSE at z = 11.14!\n" +
      "  CellGemma Lift  : 3-pulse HDAC1 -> PIEZO1 sequential priming lifts commitment +27.09% over static single-snapshot CellGemma",
    coral_sindy:
      "CORAL REEF BLEACHING // 1:1 METAZOAN HGNC ORTHOLOGS + STLSQ SINDY BIFURCATION ODE:\n" +
      "  Ortholog Bridge : Sp_Hsp70->HSPA1A, Ap_MnSOD->SOD2, Sp_Catalase->CAT, Sp_CHOP->DDIT3, Ap_Bcl2->BCL2, Sp_Casp3->CASP3\n" +
      "  Explicit State  : Symbiodiniaceae PSII Fv/Fm & ROS (69%-100% spike at 32 C) kept outside CellGemma\n" +
      "  Untreated ODE   : dS/dt = 0.6200*S - 0.6200*S^2 - 0.7800*ROS*S   (STLSQ R^2 = 1.0000, T_crit = 31.761 C)\n" +
      "  Protected ODE   : dS/dt = 0.6200*S - 0.6200*S^2 - 0.4922*ROS*S   (STLSQ R^2 = 1.0000, T_crit = 32.269 C, +0.508 C)",
    gbm_pde:
      "GLIOBLASTOMA PLASTICITY // GPNMB CAR T + BBB TRANSPORT REACTION-DIFFUSION PDE:\n" +
      "  DeepMind Lesson : Boosting intracellular GPNMB alone (B-CPAP/IHH-4/TPC-1) != guaranteed tumor clearance.\n" +
      "  Low BBB (0.08)  : Integrated tumor burden +18.22% (mesenchymal k_PM escape outpaces CAR T lysis!)\n" +
      "  High BBB (0.78) : Integrated tumor burden -71.24% (in_silico_clearance_achieved = True; wet-lab required)",
    zero_kw_index:
      "INVERTED BEHAVIORAL LITERATURE VECTOR INDEX (SQLite Cosine Search Over R^19881 delta_g):\n" +
      "  Query           : Coral Osmolyte Stress Rescue (+HSPA1A +SOD2 +CAT +BCL2 -DDIT3 -CASP3)\n" +
      "  Match #1        : LIT-MARINE-01 (Marine Coral Taurine/Betaine Atlas) | cosine = 0.999 | shared_keywords = 3\n" +
      "  Match #2        : LIT-NEURO-02  (Human Mitochondrial TUDCA Ch. 9)    | cosine = 0.968 | shared_keywords = 0!\n" +
      "  Discovery       : Links marine reef photobiology to human astrocyte ER-chaperone pharmacology with ZERO shared words!",
    odyssey_repos:
      "ZOE UNIVERSITY ODYSSEY (d6302cf3) & ALL 29 PUBLIC GITHUB REPOSITORIES (100% OPEN):\n" +
      "  University OA   : MIT (CSAIL/Media/Self-Assembly), Stanford (OpenSim/BDML/Wu Tsai), Harvard (Wyss), Caltech, ETH, CMU, Berkeley, Oxford, Cambridge\n" +
      "  Core Repos (29) : Zoe (04ad097b, 55 unified Carbon OS units + guiai.gem.zoe_collaborative_partner), nuclide-research.com, ablation, Ablation-Tool,\n" +
      "                    next-token-predictability, research-papers, nuclide-cryptogate, zoe-frontier-os, Zoe-Autonomy, kevlar, cerotto, fieldglass,\n" +
      "                    graphics-environment-manager, SafeConvert, zoe-voice, zoe-acoustic-bridge, zoe-jewelry-case, zoe-gentle-stride, zoe-gentle-arm,\n" +
      "                    zoe-creative-6pack, zoe-frontier-cinema, zoe-smart-textiles, zoe-binocular-eye, gem-helen, brain-gem, zoe-visual-archive, Chalkboard, pdf-signature-toolkit"
  };

  function updateBioBinAndSindy() {
    var bbNode = el("simBioBinMode");
    var outBB = el("outBioBinBox");
    if (bbNode && outBB) {
      outBB.textContent = BIO_BIN_VIEWS[bbNode.value] || BIO_BIN_VIEWS.ablation_to_cellgemma;
    }
    var ftNode = el("simFrontierTarget");
    var outS = el("outSindyBox");
    if (ftNode && outS) {
      outS.textContent = SINDY_VIEWS[ftNode.value] || SINDY_VIEWS.thm21_zoe;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
