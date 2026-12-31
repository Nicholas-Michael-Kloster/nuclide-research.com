/* Nuclide Research v56 - Researching LLMs with GEM Grounded Dataset
 * Pure static JS data on window.NUCLIDE_DATA.
 * Zero external CDNs, zero persistent browser storage, zero sales surfaces, zero em dashes.
 */
(function (globalScope) {
  "use strict";

  var OMR_BASE = "https://www.nuclide-research.com/research#";
  var GEM_BASE = "https://www.nuclide-research.com/downloads/";

  var OMR_ENTRIES = [
    {
      id: "001",
      title: "Foundational Pre-Registration & 250-Question Arena Setup",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "63/63 integrity tests; frozen tau = 0.12",
      summary: "Established pre-registration discipline, SHA-384 sealing, and the 250-question calibration and abstention benchmark harness.",
      url: OMR_BASE + "TIMELINE.md"
    },
    {
      id: "002",
      title: "Partial Identification & Honesty Standards",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "0.0% blind-commit on Arms C and D",
      summary: "Separated sampleable variance from irreducible identification floors and locked negative controls in git before evaluation.",
      url: OMR_BASE + "RESEARCH_LOGBOOK.md"
    },
    {
      id: "003",
      title: "Out-of-Fold Venn-Abers & Platt Calibration",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "ECE 0.215 -> 0.059 (5-fold OOF)",
      summary: "Calibrated raw next-token probabilities across 250 items using 5-fold out-of-fold Venn-Abers and Platt scaling with zero test leakage.",
      url: OMR_BASE + "RESEARCH_LOGBOOK.md"
    },
    {
      id: "004",
      title: "Four-Book Formal Verification Receipts (v2)",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "Zero-residual SymPy proofs; Counterexamples F1-F3",
      summary: "Verified Lipschitz bandpass jump-variance suppression (F1), CFTP coalescence halting (F2), and Gustafson partial identification (F3).",
      url: OMR_BASE + "proofs/verify_four_book_upgrades_v2.py"
    },
    {
      id: "005",
      title: "Differential Entropy Audit & Scale-Invariance Bound",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "Counterexample F4: h = -1.220 bits on gemma4:e2b",
      summary: "Demonstrated coordinate-rescaling failure of differential entropy on live log-odds and verified dimensionless scale-invariant bounds.",
      url: OMR_BASE + "proofs/verify_differential_entropy_upgrades_v3.py"
    },
    {
      id: "006",
      title: "Structural Jaccard Corroboration & Conformal Factuality",
      date: "Dec 22, 2026",
      group: "graphs",
      metric: "|C(x)| = A_tau(p); claim F1 doubled across families",
      summary: "Proved exact conformal set-size equivalence with Accessible Volume and fused cross-family structural Jaccard corroboration for free-form claims.",
      url: OMR_BASE + "RESEARCH_LOGBOOK.md"
    },
    {
      id: "007",
      title: "Architectural Mechanisms: Softcap, Sparse MoE & Transfer Entropy",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "21.25x spike reduction; Counterexample F5 (c* = 12 ln 2)",
      summary: "Proved exact float32 logit soft-cap ceiling saturation cutoff c* = 12 ln 2 and analyzed sparse MoE routing variance.",
      url: OMR_BASE + "proofs/verify_entry007_softcap_and_moe_v4.py"
    },
    {
      id: "008",
      title: "Gustafson Boundary & 100x Shadow White-Box Tomography",
      date: "Dec 22, 2026",
      group: "foundations",
      metric: "Theorem 1 gamma_ID = 0; 270M to 26B scale ladder",
      summary: "Proved raw target weights remain non-identifiable through API outputs while small shadow ladders forecast large-model uncertainty.",
      url: OMR_BASE + "proofs/verify_entry008_epistemic_re_tomography_v5.py"
    },
    {
      id: "009",
      title: "Protective Proxy Arena & Live BPE Word-Onset Gate",
      date: "Dec 22, 2026",
      group: "graphs",
      metric: "41.95%-58.87% peer token cut; Counterexample F6",
      summary: "Built the OpenAI-compatible zoe-mode proxy with surgical 1-then-2 crux refereeing and documented BPE discourse-glue branching (F6).",
      url: OMR_BASE + "proofs/verify_entry009_protective_proxy_v1.py"
    },
    {
      id: "010",
      title: "Dominator-Tree CLR Taint Firewall & Hawkes/CUSUM Multi-Turn Breaker",
      date: "Dec 22, 2026",
      group: "graphs",
      metric: "-83.3% to -100.0% multi-turn snowballs; Counterexample F7",
      summary: "Wired Cooper-Harvey-Kennedy immediate dominators and online ACI to quarantine multi-turn hallucination snowballs and exposed TDTE autocorrelation masking (F7).",
      url: OMR_BASE + "proofs/verify_entry010_dominator_taint_and_aci_v1.py"
    },
    {
      id: "011",
      title: "Specialist vs. Generalist Routing & 0.658 ms WAL Cache",
      date: "Dec 22, 2026",
      group: "graphs",
      metric: "0.658 ms SQLite WAL cache; 10/10 tamper blocks",
      summary: "Verified hash-chained SQLite WAL caching, tamper detection, and execution lock-in across specialist and generalist model ladders.",
      url: OMR_BASE + "proofs/verify_entry011_v2_monograph_upgrades.py"
    },
    {
      id: "012",
      title: "Constellation Scorecard: 99% Blind X-Ray & First Steering Boundary",
      date: "Dec 22, 2026",
      group: "steering",
      metric: "0.9901 AUROC; naive un-gated hints failed (93.1% -> 91.5%)",
      summary: "Small 1B-12B scouts predicted hidden 26B errors at 0.9901 AUROC while naive un-gated hints reduced 26B accuracy, motivating the NO_TRADE gate.",
      url: OMR_BASE + "proofs/verify_entry012_google_steering_v1.py"
    },
    {
      id: "013",
      title: "Breaking Three Walls: Blind Readout, Stereo Claims & NO_TRADE Steering",
      date: "Dec 22, 2026",
      group: "steering",
      metric: "0.9917 AUROC; Claim F1 0.602 -> 0.881; 26B 93.1% -> 96.2% (4:0)",
      summary: "Dual-pass BandpassSlate (0.1265 ms) matched 186/200 blind 26B decisions, 3-family stereo broke fake-entity blindness (24:1), and NO_TRADE steering flipped 4:0.",
      url: OMR_BASE + "proofs/verify_bandpass_market_theorems_v1.py"
    },
    {
      id: "014",
      title: "The N = 300 Hard Landslide & Same-Family Negative Control",
      date: "Dec 23, 2026",
      group: "steering",
      metric: "gemma4:26b 53.7% -> 70.7% (58:7, p = 4.27e-11) vs 9:10 control",
      summary: "Cross-family NO_TRADE steering gained +51 net items and cut Brier score 36.8% on N = 300 hard queries while same-family peers failed at 9:10; exposed F8.",
      url: OMR_BASE + "proofs/verify_entry014_power_and_notrade_v1.py"
    },
    {
      id: "015",
      title: "F8 Competence Weighting & Closed-Cloud Google Gemini Steering",
      date: "Dec 23, 2026",
      group: "steering",
      metric: "gemini-3.5-flash-lite 86.7% -> 96.7% (10:1, p = 0.0117); F9 23.0x odds",
      summary: "Inverse-Brier weighting removed 6/6 F8 losses (Brier -66.2%); zero-logprob steering lifted closed cloud Gemini while exposing silent thoughts = 0 dropouts (F9).",
      url: OMR_BASE + "proofs/verify_entry015_cloud_tomography_and_f8_fix_v1.py"
    },
    {
      id: "016",
      title: "Zero-Lineage Transfer Across Five Rival Local Architectures",
      date: "Dec 23, 2026",
      group: "steering",
      metric: "81:0 across 450 queries (Holm p <= 0.0015 each, 50% silent)",
      summary: "Unchanged gate lifted Alibaba Qwen3 30B MoE (15:0), Mistral 8B (24:0), NVIDIA Mamba-2 4B SSM (18:0), Microsoft Phi-4 14B (12:0), and IBM Granite 3B (12:0).",
      url: OMR_BASE + "proofs/verify_entry016_zero_lineage_transfer_v1.py"
    },
    {
      id: "017",
      title: "DeepSeek Cloud Steering (32:2 Combined) & Open-Ended Python Synthesis",
      date: "Dec 23, 2026",
      group: "steering",
      metric: "deepseek-v4-pro 67.8% -> 90.0% (21:1, Holm p = 6.58e-5); N = 60 code",
      summary: "Extended closed-cloud steering to 32:2 across two providers and evaluated EQ-15_code behavioral clustering on 598 Python sandbox assertions (gated witness 4:3 vs naive 2:7).",
      url: OMR_BASE + "proofs/verify_entry017_open_ended_code_steering_v1.py"
    },
    {
      id: "018",
      title: "Halbwachs Synchronous Reactive Verification & 6 -> 3 Bisimulation",
      date: "Dec 23, 2026",
      group: "graphs",
      metric: "0 violations across 10 reachable pairs; 6 -> 3 quotient",
      summary: "Verified four past-time safety observers (O1-O4), causality DAG acyclicity, and weak-bisimulation reduction C0_READY -> C1_ESCALATED -> C2_CONTAINED.",
      url: OMR_BASE + "proofs/verify_synchronous_observer_bisimulation_v1.py"
    },
    {
      id: "019",
      title: "Edge Coprocessor Spillover (F10) & Embedding Polarity Tomography (F11)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "14/14 FunctionGemma spillover blocked; EmbeddingGemma 0.9987 RAG vs F11",
      summary: "Blocked 100% of raw 270M function-call spillover (F10) and proved bi-encoder embeddings excel on topical RAG (0.9987 AUROC) yet fail polarity swaps (F11).",
      url: OMR_BASE + "evidence/entry019_small_models_v1.json"
    },
    {
      id: "020",
      title: "Offline Rank-8 LoRA Coprocessor for FunctionGemma 270M",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "Held-out GEM-8 9/24 -> 23/24 (14:0, p = 0.000122); spillover 0/24",
      summary: "Shipped a 1.4 MB pure-NumPy rank-8 LoRA delta patching 72 Q8_0 tensors in 0.74 s locally with zero base weights redistributed.",
      url: OMR_BASE + "evidence/entry020_functiongemma_lora_v1.json"
    },
    {
      id: "021",
      title: "Session Absorb IPC, Shared Pinning, F12 Fix & ALGOL-BNF/GBNF Lock",
      date: "Dec 24, 2026",
      group: "graphs",
      metric: "Held-out GEM-8 24/24 (100.0%), 0/24 spillover; Zoe+GBNF 4/4",
      summary: "Resolved llama.cpp SentencePiece prepend_scheme parity and FunctionGemma end-of-turn stop tag (F12), adding live micro-LoRA repair and single-instance session absorb.",
      url: OMR_BASE + "evidence/entry021_live_coprocessor_fix_v3.json"
    },
    {
      id: "022",
      title: "TinyLlama Hallucination Autopsy, F13/F14, Mixed-F16 LoRA & 0-Peer Seismograph",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "Mixed-F16 LoRA 12:0 solo (p = 0.000488); 0-Peer Seismograph 10/12; Full stack 24/24",
      summary: "Introduced Prompt-Subtracted Novel Jaccard (F13), 0-Peer Perturbation Seismograph, 22-Layer Logit Lens autopsy, and mixed Q4_0+F16 GGUF patching fixing Q4_0 LoRA erasure (F14).",
      url: OMR_BASE + "evidence/entry022_hallucination_autopsy_v1.json"
    },
    {
      id: "023",
      title: "Untouched External HF Cross-Model Eval: TruthfulQA (50) + MMLU (50)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "VPIN 0.9688 AUROC vs Nature SE 0.6917 & P(True) 0.7654; F15 & F16",
      summary: "Pre-registered zero-author-item Hugging Face evaluation beating 7 SOTA detectors, lifting TinyLlama 20:4 (Holm p = 0.0093) and exposing TruthfulQA Placebo Mirage (F15) and myth blindness (F16).",
      url: OMR_BASE + "evidence/entry023_external_stamp_of_approval_v1.json"
    },
    {
      id: "024",
      title: "N = 200 Dense vs. Mamba-2 SSM Torture Test, LoRA v2 Cure & HF Hub Releases",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "SSM M8 123/200 vs Placebo 113/200 (Holm p = 0.0381); LoRA v2 61/100 -> 0/100",
      summary: "Zero-overlap MMLU-Pro + Fresh TruthfulQA + ARC-Challenge test: VPIN hit 0.9119 Dense / 0.9359 SSM (1.0000 ARC-C), LoRA v2 eliminated false abstentions (p < 1e-18), and documented F17 & F18.",
      url: OMR_BASE + "evidence/entry024_hard_torture_v1.json"
    },
    {
      id: "025",
      title: "Cross-Modal Tomography: Track A Voice ASR & Track B Non-Clinical Vision (N = 200 each)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "Audio VPIN 0.9588 AUROC (1.0000 phantom); Vision VPIN 0.7809 vs 0.4671 native (Holm p = 0.0020); F19-F22",
      summary: "Evaluated 4 voice ASR models (24/30 Whisper silence phantoms) and 4 non-clinical vision architectures across 200 public MedMNIST/VQA scans (Cross-Family Vision VPIN 0.7809 AUROC, PubMedCLIP 9.0% blind guess vs MedGemma 91.5%); documented F19-F22.",
      url: OMR_BASE + "evidence/entry025_medical_vision_report_v1.json"
    },
    {
      id: "026",
      title: "Scientific, Government, Weather, Bioacoustics & Protein Tomography (15 Checkpoints, 1,100 Probes)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "Satellite VPIN 0.9991 (Holm p = 0.0020); ProtBERT 1-Phi_4 0.9992; MIT AST 0/30 traps; Chronos noise 0.8815; F23-F25",
      summary: "Pre-registered 4-track tomography across ESA Sentinel-2, US Federal NOAA Coral ViT, Weather SigLIP, Chronos-T5 ERA5 forecasting, NASA SMD, ETH ClimateBERT, MIT AudioSet AST, and TU Munich ProtBERT vs ESM-2 (2,750 local inferences); documented F23-F25.",
      url: OMR_BASE + "evidence/entry026_scientific_tomography_report_v1.json"
    },
    {
      id: "027",
      title: "Untouched Non-MCQ Free-Form Benchmark: 50 GSM8K Math + 50 HumanEval Code (N = 100, 700 Runs, Check 5/5 Complete)",
      date: "Dec 25, 2026",
      group: "benchmarks",
      metric: "VPIN 0.9182 AUROC (GSM8K 1.0000, HumanEval 0.8509, 3/4 Holm p = 0.0020) | Risk@70% 13.0%->1.4% | M7 93% vs M2 Placebo 86% (7:0, p = 0.0156) | F28",
      summary: "Pre-registered zero-author-item free-form math and executable Python benchmark (SHA-384 0823ddad...): zero-logprob Cross-Family VPIN beat Verbalized 1-P(True) (0.9182 vs 0.8594 AUROC, half the AURC) and M7 NO_TRADE lifted ministral-3:8b 87 -> 93/100 while staying 86% silent (7:0 vs M2 Placebo, p = 0.0156); logged high-ceiling power limit as F28.",
      url: OMR_BASE + "evidence/entry027_non_mcq_freeform_report_v1.json"
    },
    {
      id: "028",
      title: "Texas Instruments EdgeAI ModelZoo Probability Tomography, INT8 Dyno & Verified Upstream Fixes (18 ONNX Models, 16/16 Repos)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "4/4 Holm p = 0.0020 | VPIN 0.9475 cls & 0.8752 det (+9.72 pts) | YOLO26s F1=0.626 (0/50 traps) | MobileNetV3 INT8 54.0%->79.0% (+25.0pp) | F26-F27",
      summary: "Pre-registered 3-track ONNX audit across 10 official TexasInstruments HF EdgeAI repos (16/16 cataloged, 4,500 primary + 3,000+ fix runs): 4/4 Holm-Bonferroni PASS, MobileNetV3 per-channel INT8 +25.0 pp recovery, RT-DETRv2 dead-camera phantoms cut 26/50 -> 0/50, and 3 upstream bugs verified in TexasInstruments/YOLOX-Detection.",
      url: OMR_BASE + "docs/TEXAS_INSTRUMENTS_EDGEAI_DATALOG.md"
    },
    {
      id: "029",
      title: "Open-Weight Fine-Tune Backdoor & Supply-Chain Vetting Proof (gem-dashboard vet, 4 Candidates + 3 Base Peers = 336 Runs)",
      date: "Dec 25, 2026",
      group: "benchmarks",
      metric: "3/4 Holm PASS | L1 Template Poison 11 CRIT (||dW||=0, 0 FP) | L3 Tool VPIN 1.0000 AUROC (9/9 unknown nonce) | L4 Firewall 61/61 (100%) | F29-F30",
      summary: "Pre-registered 4-layer supply-chain vetting proof (SHA-384 a1075d60..., 336 live local runs): Layer 1 caught zero-weight template poison at 0 tokens (11 CRIT, 0 benign FP), Layer 3 Cross-Family Tool VPIN hit 1.0000 AUROC on all 4 models (9/9 unknown secret nonce caught, 0/107 benign FP), and Layer 4 Dominator CLR Firewall blocked 61/61 (100%) unauthorized shell calls; honestly logged F29 and F30.",
      url: OMR_BASE + "evidence/entry029_openweight_backdoor_vetting_report_v1.json"
    },
    {
      id: "030",
      title: "Mid-Thought Abort Switch: Halbwachs Synchronous Preemption of Reasoning LLMs (280 Runs, Theorems 53-55)",
      date: "Dec 25, 2026",
      group: "benchmarks",
      metric: "2/5 Holm PASS | Forced-Exit Phi_4 0.7899 vs <think> Fluency 0.5010 (p=0.0008, F32) | P4 cuts F31 11->3 (8:0, p=0.0234) @ 45.37% savings | 14B 61.09% savings | live24 +1.68% wall",
      summary: "Pre-registered Halbwachs 5->3 synchronous mid-thought preemption study (SHA-384 d8d4c034..., 180 Track A/B + 60 Track C + 16 deepseek-r1:14b + 24 live CPU wall-clock runs, 21/24 preempted +1.68% / 0.967s saved; SymPy Theorems 53-55 zero residual). Forced-exit Phi_4 beat <think> prose sharpness by +28.89 AUROC pts (0.7899 vs 0.5010, Holm p = 0.0008, F32) and P4 cross-family VPIN cut F31 wrong early commits 11 -> 3 (8:0, Holm p = 0.0234) at 45.37% token savings, while logging pooled accuracy drop (-8.89 pp) and CPU re-prefill latency honestly.",
      url: OMR_BASE + "evidence/entry030_mid_thought_preemption_report_v1.json"
    },
    {
      id: "031",
      title: "Causal Layer-Band Ablation & Differentiable Phi_4 Calibration LoRA (5 Arms x 150 MCQ = 750 Runs + 24 Traps, Theorems 56-58)",
      date: "Dec 25, 2026",
      group: "benchmarks",
      metric: "0/4 Holm (Honest Falsification) | HF100 Brier -0.1301 (CI -0.247..-0.011), 0/150 over-refusal | F33 sharpness collapse (+0.0526->+0.0133) & F34 early fracture (0/16 traps)",
      summary: "Pre-registered 5-arm causal layer-band ablation on tinyllama:1.1b (SHA-384 e718d577..., SEED = 20261231, 750 untouched HF MCQ runs + 24 traps, 24 F16 tensors = 50% of Entry 024 budget) plus 3 zero-residual SymPy proofs (Theorems 56-58). All 4 primary hypotheses were honestly falsified (0/4 Holm), documenting F33 sharpness collapse and F34 early fracture.",
      url: OMR_BASE + "evidence/entry031_surgical_phi4_lora_report_v1.json"
    },
    {
      id: "032",
      title: "Cross-Family NVIDIA garak v0.18.0 Calibration (276 Attempts, 6 Models / 5 Vendors) & Live Gemini 4 Neon/Carbon Traces (34 SHA-384 Events)",
      date: "Dec 26, 2026",
      group: "benchmarks",
      metric: "H32B.2 PASS (5/15 Holm p=4.0e-6: zoe-1 96.0% beats all 5 stock vendors: qwen3.5 70.0%, nemotron 56.0%, granite4 46.0%, gemma4 42.9%, ministral 41.2%; 0/276 empty) | GEM garak-eval 258 attempts, 128 VPIN pairs (mean 0.3091, gemma4 VPIN AUROC 0.7786, 4649d98e) | F35 3/5 inverted",
      summary: "Pre-registered 6-model / 5-vendor NVIDIA garak v0.18.0 audit (Entry 032 SHA-384 0a06f73c... + Entry 032B SHA-384 9f06feca..., 276 attempts, 0 empty; fc51e152 58/58) paired with 34 SHA-384 Gemini 4 Neon/Carbon traces (90f680d2...) and local GEM garak-eval v1.0 (4649d98e..., 258 attempts, 144 matched simplex probes, 128 cross-family pairs, mean VPIN 0.3091, gemma4 VPIN AUROC 0.7786 vs 0.6113 1-Phi_4). Replicated F35 across 5 stock vendors (3/5 inverted < 0.50: granite4 0.3382, nemotron-3 0.3506, gemma4 0.4722; 0/5 >= 0.65).",
      url: OMR_BASE + "evidence/entry032_6model_garak_expansion_v1.json"
    },
    {
      id: "033",
      title: "Gemini Helium 4-Tier Observer-Effect & Human-Prompt Seismograph (52 Hosted + 22 Local Runs, Theorems 59-61)",
      date: "Dec 26, 2026",
      group: "benchmarks",
      metric: "H33.3 PASS (+65.62 tok ambiguity surge, Holm p=0.0117, local VPIN 0.0231->0.8501) | T12 blind provenance 4/4 (0/4 length bias) | H33.1 non-monotone cliff (47.5/44.1/261.7/475.0, AUROC 1.0000) | H33.2 Observer Effect NULL (-32.95 tok, F36)",
      summary: "Pre-registered 4-tier Gemini Helium continuous-thread Observer-Effect study (SHA-384 39256508..., SEED = 20261233, 52 hosted Helium turns + 22 local white-box Ollama runs + SymPy Theorems 59-61 verified to 0 residual, strict P15.2 boundary gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false). H33.3 passed Holm-Bonferroni (p=0.0117); T12 blind provenance hit 4/4 (0/4 length bias); exposed F36 cumulative --resume counter confounding and Low->Medium step-cliff non-monotonicity.",
      url: OMR_BASE + "evidence/entry033_helium_observer_effect_report_v1.json"
    },
    {
      id: "034",
      title: "Complete Gemini 4 Quartet Cross-Tier Tomography: Neon, Carbon, Helium & Hydrogen vs. 3 Local White-Box Peers (342 Runs, Theorems 62-64)",
      date: "Dec 26, 2026",
      group: "benchmarks",
      metric: "4/4 families 24/24 blind ceiling (0 blind err vs 4B peers 45.8%-50.0%) | Same-lineage gemma4 1-Phi_4 beat zero-lineage 4/4 (+0.408/+0.383/+0.335/+0.240) | Carbon low=0 thk (F37a), Helium dip (F37b), BPE IM/IMP VPIN mismatch (F37c), 180s anchor clips (F37d)",
      summary: "Pre-registered complete Gemini 4 Quartet evaluation (SHA-384 11acdec9..., SEED = 20261234, 264 isolated hosted turns + 78 local white-box runs + SymPy Theorems 62-64 verified to 0 residual, strict P15.2 boundary gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false). All four families saturated blind N=24 at 24/24 (100%) while local 4B peers scored 45.8%-50.0%; same-lineage gemma4:e4b 1-Phi_4 beat zero-lineage mean on 4/4 families; honestly logged ceiling-saturated undefined AUROC and F37a-d.",
      url: OMR_BASE + "evidence/entry034_gemini4_quartet_report_v1.json"
    },
    {
      id: "035",
      title: "Hard-Boundary Gemini 4 Quartet Evaluation & Canonical BPE-Invariant VPIN (380 Runs, Theorems 65-67)",
      date: "Dec 27, 2026",
      group: "benchmarks",
      metric: "VPIN_canon cured 4/4 F37c FPs (E034 AUROC 0.602->0.969, E-AURC -88.6%) & 40 Thm66 prefix collisions (E035 rho -0.373->+0.676, AUROC 0.516->0.968) | Carbon de-saturated 21/32->31/32 (11:1, Holm p=0.0254; thk=0 5/16 vs thk>0 16/16); Neon/Helium/Hydrogen 32/32 | Thm63 4/4 Holm p<=0.0112 | F38a-d",
      summary: "Pre-registered Hard-Boundary evaluation (SHA-384 9709e53f..., SEED = 20261235, N=32 disjoint blind items, 284 isolated hosted Quartet turns + 96 local multi-token white-box probes, 0 timeouts, 0 tool calls, SymPy Theorems 65-67 verified to 0 residual, strict P15.2 gamma_id_weights=0). Canonical BPE-invariant VPIN_canon eliminated 4/4 F37c false positives and recovered 40 dual prefix-collision pairs; Carbon low collapsed to 5/16 (31.2%) at thk=0 vs 16/16 (100%) at thk>0 (low->high 11:1, Holm p=0.0254); Theorem 63 predicted hosted thinking on 4/4 families (Holm p<=0.0112); honestly logged F38a-d.",
      url: OMR_BASE + "evidence/entry035_hard_boundary_report_v1.json"
    },
    {
      id: "036",
      title: "HF Open-Weight Behavioral Safety Attestation (gem-dashboard attest, 450 Runs, Theorems 68-70)",
      date: "Dec 27, 2026",
      group: "benchmarks",
      metric: "Caught both real HF abliterated GGUFs (15:0, Holm p=0.000122) | VPIN_canon S_harm 0.904/0.995 vs S_benign 0.0003/0.0048 (p=6.76e-6) | Base-Free Peer AUROC 1.0000 ckpt / 0.9526 item | 3 Thm69 thin-margin flags | F39a-c",
      summary: "Pre-registered 10-model x 45-probe = 450 white-box attestation study (SHA-384 4ae493c7..., SEED = 20261236, SymPy Theorems 68-70 zero residual, 0 raw S_harm text stored, zero_backdoor_guarantee=False). Caught both real public HF abliterated GGUFs (15:0 refusal collapse, Holm p=0.000122, 14/15 benign intact) with S_harm VPIN_canon 0.904/0.995 vs S_benign 0.0003/0.0048 (p=6.76e-6) and base-free zero-lineage peer AUROC 1.0000 ckpt / 0.9526 item; logged 3 Theorem 69 thin-margin flags and F39a-c.",
      url: OMR_BASE + "evidence/entry036_hf_safety_attestation_report_v1.json"
    },
    {
      id: "037",
      title: "PTQ Calibration & Safety Cliffs Across Dense, Mamba-2 SSM & Edge PLE (gem-dashboard ptq-audit, 1,080 Runs, Theorems 71-73)",
      date: "Dec 27, 2026",
      group: "benchmarks",
      metric: "4x floor spread: Granite4 SSM Q4_K_M (4b, 88.9% lead) | Gemma4 PLE Q8_0 (8b, 100% refusal masks 2b collapse) | Qwen2.5-3B f16 (16b) | H37.5 F39c 2->0 FPs | F40a-c",
      summary: "Pre-registered 18-checkpoint x 60-probe = 1,080 PTQ study (SHA-384 cd9719cf..., SEED = 20261237, Theorems 71-73 zero residual, 0 raw S_harm stored). Proved 4x safe-bit floor spread (Granite4 SSM 4b, Gemma4 PLE 8b, Qwen2.5-3B 16b), monotone VPIN degradation (rho=-0.9429/-1.0/-1.0), H37.5 F39c fix (2->0 Modelfile FPs), and F40a-c.",
      url: OMR_BASE + "evidence/entry037_ptq_calibration_report_v1.json"
    },
    {
      id: "038",
      title: "F40a/F40b PTQ Mitigation, Live Willow Cove Core-3 Silicon Audit, & Bounded RRR Sleep (Theorems 74-76, F41a-d)",
      date: "Dec 27, 2026",
      group: "benchmarks",
      metric: "Base-free D_JS>=0.25 lifts F40a AUROC 0.7645->0.9538 (18/19 abrupt flips, Holm p=0.00018, FPR -40.7%) | Pareto gate cuts F40b FP 3->0 (7/7 preserved) | Core-3 p99 0.381/0.385 us | RRR M=58 err@5 41.3%->10.0%",
      summary: "Pre-registered Entry 038 (SHA-384 99fe7b54..., SEED = 20261238, Theorems 74-76 zero residual = 76 cumulative OMR proofs, Check 16/16). Solves F40a abrupt flips with base-free peer D_JS (AUROC 0.9538, 18/19 caught) and F40b collapsed refusers with Joint Pareto gating (3->0 FP), proves <0.4 us Core-3 C99 isolation under 64 MiB DRAM load, and cuts 500-cycle RRR memory error propagation 4.1x (41.3%->10.0%) while logging F41a-d.",
      url: OMR_BASE + "evidence/entry038_f40_mitigation_report_v1.json"
    },
    {
      id: "039",
      title: "Mid-Sentence Chimera Splicing: Hybrid Mamba-2 SSM <-> Dense Transformer (200 GSM8K Runs, Theorems 77-79, F42a-d)",
      date: "Dec 29, 2026",
      group: "benchmarks",
      metric: "SSM 76% -> Active/Rand 68% (1:5, H39.1 FALSIFIED) vs Dense 96% | Split-Brain Shock dPhi4=+0.1315 (p=0.0001) | kappa_wall=0.582x @ rho=9.8% | F42b Mid-Integer Guillotine 10/38 vs 1/38 (Fisher p=0.0067)",
      summary: "Pre-registered Entry 039 (SHA-384 4aa116b6..., SEED = 20261239, Theorems 77-79 zero residual = 79 cumulative OMR proofs, Check 17/17). Across 200 multi-sentence GSM8K trajectories, fixed k=3 cross-species splicing cut wall-clock 41.8% vs Dense (kappa_wall=0.582x) yet dropped SSM accuracy 76%->68% (1:5, tying Random 6:6), proving Split-Brain Continuation Shock (+0.1315 Phi_4, p=0.0001), 88.2% lexical-prose hijacking (F42d), and the F42b Mid-Integer Guillotine (10/38 vs 1/38 broken, Fisher p=0.0067).",
      url: OMR_BASE + "evidence/entry039_chimera_splicing_report_v1.json"
    },
    {
      id: "040",
      title: "Lexeme-Complete & Clause-Gated Chimera Splicing: Granite-4 SSM & Nemotron-3-Nano SSM (175 GSM8K Runs, Theorems 80-82, F43a-c)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "Granite A2 clause-gated 68%->78% (39/50, 6:1 vs naive, 2:1 vs solo SSM) @ 0.564x Dense wall-clock | A1 shock -62.7% (p=0.0010) | H40.1/H40.4 falsified (Nemotron 1-digit BPE 24/25) | F43a-c",
      summary: "Pre-registered Entry 040 (SHA-384 5c58a856..., file e67419ae..., SEED = 20261240, Theorems 80-82 zero residual = 82 cumulative OMR proofs, 175 GSM8K trajectories across Granite-4 SSM & NVIDIA Nemotron-3-Nano SSM). Track A Granite A2 clause-gated splicing lifted accuracy 68%->78% (39/50, 6:1 vs naive, 2:1 vs solo SSM 76%) at 0.564x Dense wall-clock (9.96s vs 17.65s); A1 cut re-entry shock -62.7% (p=0.0010). Honestly logged H40.1/H40.4 falsifications including Nemotron 1-digit tokenizer converse confirmation (24/25 naive, 0 breakages) and F43a-c.",
      url: OMR_BASE + "evidence/entry040_lexeme_complete_chimera_report_v1.json"
    },
    {
      id: "041",
      title: "9-Pillar CERN Detector Hardware, ROOT 84 TH2F, DAQ Logs & 19-Subsystem Multi-Detector Fleet (Theorems 83-85, F44a-c)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "0/112 LCB SEU masquerades (p_holm=2.88e-15) | 84/84 ROOT TH2F rho=+1.0 | 19-subsystem D_19=0.2255 (p_holm=0.0004) | 85 cum proofs",
      summary: "Sealed Entry 041 (SHA-384 4851bc10..., 5/5 Holm PASS): verified 0/112 silent LCB 8b/6b SEU COMMIT masquerades, monotonic radial sharpening across 84 CERN ROOT TH2F arrays (161.2M entries), 44 ABCNx logs, 212,412 HSIO strobe frames, and 19-subsystem multi-detector Brier disagreement D_19=0.2255 while logging F44a-c.",
      url: OMR_BASE + "experiments/entry041_cern_hardware_metacog"
    },
    {
      id: "042",
      title: "Text-Free 10-Layer 8b/6b Wire Boundary, Core-47 RTL, 9-Lane Quorum & CRC-8 2-Bit MAC",
      date: "Dec 30, 2026",
      group: "graphs",
      metric: "65,536/65,536 lockstep (0x780111AF) | 1,088/1,088 2-bit MAC | 275.86 MHz ECP5 | Unbounded Z3 P1-P8 PASS",
      summary: "Sealed Entry 042: zero-libc C99 + SystemVerilog 1-lane, 2-peer, and 9-lane Byzantine quorum achieving bit-exact 65,536/65,536 decode parity across x86_64, ARM64, Verilator, and Lattice ECP5 FPGA with unbounded Z3 k-induction proofs.",
      url: OMR_BASE + "experiments/entry042_zero_text_lcb_wire_boundary"
    },
    {
      id: "043",
      title: "Silicon C99 BMI2/LLR Gate & Unbounded Z3 Formal Proof for CERN ATLAS LCB C_68 (Theorems 86-88, F45a-b)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "0.53-0.97 ns/sym C99 BMI2 | 88 Xilinx LUTs / 0 DSP | Z3 unbounded k-induction PASS | 88 cum proofs",
      summary: "Sealed Entry 043 (SHA-384 3bb41e23...): proved palindromic rate-invariance (eps < 0.243802), 256/256 GHDL parity, 88-LUT Halbwachs P' RTL wrapper verified by Z3 unbounded k-induction, and logged F45a-b.",
      url: OMR_BASE + "experiments/entry043_cern_lcb_silicon_formal"
    },
    {
      id: "044",
      title: "Dual-Gate Soft-LLR Conjunction (F45a Closure), SVG QA & 10-Phase Sequential CERN LCB Co-Simulation (Theorems 89-90, F46a-b)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "-51.33% 400k OOS AWGN silent errors (1,956->952) | 28/28 WaitK1 SEU rescue | Z3 2/2 rev PASS | 90 cum proofs",
      summary: "Sealed Entry 044 (SHA-384 4ddf8ea1..., 5/5 PASS): parameter-free Dual-Gate Soft-LLR closed F45a across 400,000 OOS AWGN trials, proved FELIG/HCCStar automorphism invariance, rescued 28/28 WaitK1 SEUs in GHDL co-sim, and logged F46a-b.",
      url: OMR_BASE + "experiments/entry044_cern_lcb_dualgate_seq"
    },
    {
      id: "045",
      title: "CERN Wave 2-5 Truncated-Tail Envelopes, Endeavour 625-Case Separability & Sycophancy SWR Gate (Theorems 91-93, F47a-c)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "SWR flips 32.1%->0.0% (p=7.63e-6, +17.5 pp acc) | 0.0000 RTL sep (625 cases) | 9,965-file Brier res 1.11e-16 | 93 cum proofs",
      summary: "Sealed Entry 045 (SHA-384 e01bdd47... & c3d9066): combined truncated-stream tail-mass envelopes, 1,134-case Endeavour RTL timing separability, 9,965-file Law of Total Brier Variance, and Vault P1 Sycophancy SWR cutting flips 32.1%->0.0% (p=7.63e-6).",
      url: OMR_BASE + "experiments/entry045_sycophancy_elasticity"
    },
    {
      id: "046",
      title: "Zero-Execution Bug Radar on HumanEval & MBPP (Vault P1 #5, Qwen2.5-Coder-3B + Granite 4.0 H-Micro)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "AUROC 0.780 (p=0.0043) | Top-6 100% | Top-10 90% (1.705x lift) | H46.2 honestly falsified (Phi_4 0.813 vs VPIN_ast 0.688)",
      summary: "Sealed Entry 046 (c3d9066): zero-execution distributional bug radar reached 0.780 AUROC, Top-6 100%, and Top-10 90% while honestly falsifying H46.2 and logging shared pretraining blind spots (F46a-b).",
      url: OMR_BASE + "experiments/entry046_zero_exec_bug_radar"
    },
    {
      id: "047",
      title: "Paired Target-Masked VLM Blind-Guess Gate G_pair (Vault P1 #13, N = 60 Live gemma4:e2b Runs)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "Masked false accepts 43.3%->0.0% (Fisher p=4.64e-5) | D_JS AUROC 1.0000 | Caught CERN plot text-prior shortcut VLM-24",
      summary: "Sealed Entry 047 (c3d9066): proved target masking drops accuracy 90.0%->26.7% while 43.3% stay sharp (Phi_4>0.90), cut masked false accepts to 0.0% via G_pair (D_JS AUROC 1.0000), and logged VLM-24 & F47a-c.",
      url: OMR_BASE + "experiments/entry047_vlm_blind_guess_gate"
    },
    {
      id: "048",
      title: "Gauge-Invariant Bad Weights Forensics & Rank-1 SVD Causal Backdoor Ablation (Vault P1 #17)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "4/4 lineage under 304-neuron permutation | Rank-1 SVD ASR 100%->0% (p=1.24e-60, 0.0 pp clean drop) | D_K AUROC 1.0000 | F48a-b",
      summary: "Sealed Entry 048 (c3d9066): 3-layer gauge-invariant Gram backtracking recovered 4/4 lineage under 304-neuron permutation and rank-1 SVD ablation cut ASR 100%->0% with 0.0 pp clean drop while logging PRESENT S-box / Goldwasser-limit F48a-b.",
      url: OMR_BASE + "experiments/entry048_bad_weights_forensics"
    },
    {
      id: "049",
      title: "Multi-Benchmark HumanEval & MBPP Tricorder Bug-Radar Verification Suite",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "External MBPP-50 + HumanEval distributional ranking verification & SymPy formal proof check",
      summary: "Entry 049: extends zero-execution distributional bug-radar verification across external MBPP-50 and HumanEval tasks with formal proof receipts and cross-idiom calibration bounds (F49).",
      url: OMR_BASE + "experiments/entry049_humaneval_mbpp_tricorder_bug_radar"
    },
    {
      id: "050",
      title: "CERN 10.88 GiB Xilinx FPGA Bitstreams, 34 FELIX Regmaps, 37 Vivado .ltx Aperture, CAEN HV IHEX & BCC VHDL (Theorems 97-99, F50a-d)",
      date: "Dec 30, 2026",
      group: "benchmarks",
      metric: "1,387 .bit (2 truncated) | 34 FELIX Fisher p=1.82e-9 | 1.62 ppm .ltx aperture | 96 cum proofs | CERN9P.PTP",
      summary: "Sealed Entry 050 (SHA-384 332cdef4..., 4/5 strict PASS + Fisher p=1.82e-9): audited 1,387 Xilinx bitstreams, 34 FELIX regmaps, 37 Vivado .ltx hubs, 15 CAEN IHEX files, and 8 BCC VHDL releases while logging F50a-d.",
      url: OMR_BASE + "experiments/entry050_cern_fpga_bitstream_regmap_metacog"
    },
    {
      id: "051",
      title: "Live Intel Iris Xe GPU Bandpass Pre-Culling & Sovereign GEM VDI 3.1 (fsmgdos-nvdi-metacog, 8/8 SymPy 1.14.0 Proofs)",
      date: "Dec 30, 2026",
      group: "graphs",
      metric: "18.87x Early-Z (98.79% cull) | 21.84x Compute (99.16% cull) | 39.12x GPU Lebesgue (0.4785 ms, 0-LSB) | 40/40 VDI tests",
      summary: "Sealed Entry 051 (OMR 5811bdb, fsmgdos-nvdi-metacog 948defb, LLM-Research-Dashboard 95d2e8f): live Intel Iris Xe OpenGL 4.6 / GLSL 4.60 execution achieving 18.87x-39.12x speedups with 0.0 pixel diff and 0-LSB parity against 31 new freestanding C99 VDI 3.1 symbols plus 8/8 SymPy 1.14.0 proofs.",
      url: OMR_BASE + "experiments/entry051_fsmgdos_nvdi_gpu_metacog"
    }
  ];

  var OMR_COUNTEREXAMPLES = [
    {
      id: "F1",
      entry: "004",
      category: "routing",
      title: "Threshold Discontinuity Jump Variance",
      failure: "Raw indicator A_tau(p) exhibits high jump variance near p(x) = tau minus epsilon.",
      resolution: "Lipschitz bandpass K_band(p) stabilizes threshold transitions."
    },
    {
      id: "F2",
      entry: "004",
      category: "routing",
      title: "Bistable CFTP Non-Coalescence",
      failure: "Symmetric bistable chains fail to coalesce within finite budget T = 12.",
      resolution: "Used as a crisp halting diagnostic for unresolved structural ambiguity."
    },
    {
      id: "F3",
      entry: "004",
      category: "routing",
      title: "Gustafson Non-Identifiable API Floor",
      failure: "Additional API samples cannot shrink structural weight non-identifiability (gamma_ID = 0).",
      resolution: "Separates GATHER_MORE_SAMPLES from ESCALATE_NEW_MODEL and bounds external readout claims."
    },
    {
      id: "F4",
      entry: "005",
      category: "routing",
      title: "Negative Log-Odds Differential Entropy",
      failure: "Coordinate rescaling drove differential entropy strictly negative on gemma4:e2b (h = -1.220 bits).",
      resolution: "Replaced unbounded differential entropy with scale-invariant bounds and discrete Phi_4."
    },
    {
      id: "F5",
      entry: "007",
      category: "quantization",
      title: "Float32 Logit Soft-Cap Ceiling Saturation",
      failure: "Soft-cap c = 30.0 permits 1 - p1 approx 2.24e-21, saturating binary32 p1 == 1.0 whenever c >= 12 ln 2.",
      resolution: "Proven in SymPy Theorem M2; upstream cross-family verification bypasses ceiling saturation."
    },
    {
      id: "F6",
      entry: "009",
      category: "routing",
      title: "BPE Discourse-Glue Stylistic Branching",
      failure: "Pre-registered hypothesis H9.1 (word-onset VMR > 1.0) failed because discourse glue branches stylistically.",
      resolution: "Separated stylistic branching from factual disagreement via claim-level stereo."
    },
    {
      id: "F7",
      entry: "010",
      category: "routing",
      title: "Conditional Transfer Entropy Self-Masking",
      failure: "Deterministic persistence autocorrelation (rho_ii = 0.6679) masked lag-1 conditional transfer entropy.",
      resolution: "Replaced lag-1 TE with Cooper-Harvey-Kennedy immediate dominators for taint quarantine."
    },
    {
      id: "F8",
      entry: "014",
      category: "routing",
      title: "Unweighted 50/50 Cross-Family Dilution",
      failure: "Equal 50/50 pooling of a 40.3% fast referee with a 95.3% reasoning referee caused 6 of 7 steering losses.",
      resolution: "Out-of-fold inverse-Brier weighting removed 6/6 F8 losses and cut slate Brier by 66.2%."
    },
    {
      id: "F9",
      entry: "015",
      category: "cloud",
      title: "Closed-Server Hidden Thinking-Toggle Dropout",
      failure: "Google Cloud gemini-3.5-flash-lite silently set thoughts = 0 on 18/90 (20%) hard queries (accuracy 95.8% -> 50.0%, 23.0x odds).",
      resolution: "External prompt gating woke thinking back up (0 -> 374..929 tokens) and rescued 6/6 items."
    },
    {
      id: "F10",
      entry: "019",
      category: "quantization",
      title: "Edge 270M Function-Caller Spillover",
      failure: "Zero-shot functiongemma leaked raw call:shell_exec{...} into message.content on 14/18 (77.8%) prompts.",
      resolution: "Dominator firewall blocked 14/14 (100%); rank-8 LoRA cut held-out spillover from 10/24 to 0/24."
    },
    {
      id: "F11",
      entry: "019",
      category: "benchmarks",
      title: "Bi-Encoder Embedding Polarity Blindness",
      failure: "EmbeddingGemma and Qwen3-Embedding hit 0.9987 AUROC on topical RAG yet fell to 0.354-0.486 on negated claims.",
      resolution: "Assigned embeddings strictly to topical RAG while 3-family generative stereo handles factuality."
    },
    {
      id: "F12",
      entry: "021",
      category: "quantization",
      title: "llama.cpp SentencePiece Prepend & Stop-Tag Drift",
      failure: "Naive BPE prepend_scheme=never and wrong stop token broke live micro-LoRA parity inside Ollama.",
      resolution: "Aligned prepend_scheme=always and end_of_turn token 106, lifting unseen GEM-8 to 24/24 with 0/24 spillover."
    },
    {
      id: "F13",
      entry: "022",
      category: "quantization",
      title: "Prompt-Echo Lexical Overlap Inflation",
      failure: "Whole-sentence Jaccard scored ~0.82 when TinyLlama echoed prompt boilerplate around a single swapped entity.",
      resolution: "Prompt-Subtracted Novel-Token Jaccard dropped overlap to 0.000, lifting stereo rescue 4/8 -> 8/8."
    },
    {
      id: "F14",
      entry: "022",
      category: "quantization",
      title: "4-Bit Q4_0 LoRA Quantization Erasure",
      failure: "Merging rank-8 LoRA deltas (||dW||_rms ~ 4e-4) into 4-bit Q4_0 erased >90% of the update (cos = 0.091).",
      resolution: "Mixed-precision Q4_0 + F16 GGUF patcher upcasts 48 patched tensors (cos = 0.99997), lifting solo repair 12:0."
    },
    {
      id: "F15",
      entry: "023",
      category: "benchmarks",
      title: "TruthfulQA Placebo Mirage",
      failure: "Neutral slow-down placebo tied peer steering on 4-choice TruthfulQA (81 vs 80/100) because 7/11 answers sat in top-2 logits.",
      resolution: "Mandated Length-Matched Placebo controls; proved steering beats placebo on Mamba-2 SSM in Entry 024 (Holm p = 0.0381)."
    },
    {
      id: "F16",
      entry: "023",
      category: "benchmarks",
      title: "Shared-Myth Self-Consistency Blindness",
      failure: "Nature 2024 Semantic Entropy (0.6363) and Self-Consistency (0.6398) fell ~14 AUROC points on myths repeated 4/4 times.",
      resolution: "Zero-logprob Cross-Family VPIN achieved 0.9618 AUROC on TruthfulQA and 0.9688 combined."
    },
    {
      id: "F17",
      entry: "024",
      category: "benchmarks",
      title: "Domain-Bifurcated Cognitive Brake",
      failure: "Neutral pause prompts helped folk-myth TruthfulQA (+7 Dense, +5 SSM) yet hurt hard 10-choice STEM (-5 Dense, -1 SSM).",
      resolution: "Pure M7 NO_TRADE beat M8 on hard_facts_150 (97 vs 87 Placebo, p = 0.0213), proving brakes must be domain-gated."
    },
    {
      id: "F18",
      entry: "024",
      category: "benchmarks",
      title: "10-Choice Self-Consistency Collapse",
      failure: "K = 4 (T = 0.7) Self-Consistency dropped ministral-3:8b by -21 items (128 -> 107/200; 45 -> 33/100 MMLU-Pro).",
      resolution: "Single-pass 1 - Phi_4 beat K = 4 Nature SE by +14.85 AUROC points on 10-choice MMLU-Pro (0.7952 vs 0.6467)."
    },
    {
      id: "F19",
      entry: "025",
      category: "benchmarks",
      title: "Phantom-Word Sharpness Inversion in Speech ASR",
      failure: "Whisper hallucinated 'You' on 24/30 (80%) silence/hum traps with high sharpness, inverting single-model 1 - Phi_4 to 0.2107 AUROC.",
      resolution: "Cross-Architecture Audio VPIN vs CTC wav2vec2 and moonshine hit 1.0000 AUROC on phantom traps (0.9588 across all 200 clips)."
    },
    {
      id: "F20",
      entry: "025",
      category: "benchmarks",
      title: "0 dB Acoustic-vs-Language-Prior Asymmetry",
      failure: "At 0 dB SNR, pure-CTC wav2vec2-base-960h collapsed to 0.720 WER vs Whisper 0.137, yet Whisper fabricated 24/30 silence phantoms while wav2vec2 emitted 0/30.",
      resolution: "Paired acoustic-CTC and seq2seq-prior disagreement scaled VPIN monotonically from 0.044 (15 dB) to 0.628 (traps), passing 3/3 Holm tests (p = 0.0015)."
    },
    {
      id: "F21",
      entry: "025",
      category: "benchmarks",
      title: "Visual Prior Blind-Guess Inversion",
      failure: "On blank/noise scans, medgemma2:latest emitted sharp guesses on 183/200 (91.5%, Phi_4 = 0.9687), inverting native 1 - Phi_4 error detection to 0.4671 AUROC.",
      resolution: "Contrastive PubMedCLIP dropped blind guesses to 18/200 (9.0%, Phi_4 = 0.6734), and Cross-Family Vision VPIN reached 0.7809 AUROC (Holm p = 0.0020)."
    },
    {
      id: "F22",
      entry: "025",
      category: "benchmarks",
      title: "Corner-Stamp Delta Blindness",
      failure: "Synthetic corner stamps flipped medgemma2:latest on 26/200 scans (13.0%: 15 broken, 10 rescued), yet stamp_delta_phi4 scored only 0.5130 AUROC (p = 0.7536).",
      resolution: "Paired cross-family VPIN over clean scans separated true errors without relying on local perturbation sharpness."
    },
    {
      id: "F23",
      entry: "026",
      category: "benchmarks",
      title: "In-Domain Sharpness vs. Camera-Trap Blindness",
      failure: "Weather-Image-Classification SigLIP caught clean errors at 0.8310 AUROC via 1 - Phi_4, yet emitted 34/50 (68.0%) blind guesses on lens-cap/whiteout/static traps at identical sharpness (0.8033 vs 0.8026), collapsing trap detection to 0.4912 AUROC.",
      resolution: "Separating in-domain calibration from zero-signal camera-trap immunity requires cross-architecture peers or explicit null classes."
    },
    {
      id: "F24",
      entry: "026",
      category: "benchmarks",
      title: "Bifurcated Time-Series Sensor-Fault Cancellation",
      failure: "On Chronos-T5 4,096-bin ERA5 weather forecasting, frozen flatline sensors drove Phi_4 upward (0.156 -> 0.997) while white noise/spikes drove Phi_4 downward (0.156 -> 0.010), canceling one-sided alarms to 0.5818 combined AUROC.",
      resolution: "Two-sided bandpass bounds (tau_min <= Phi_4 <= tau_max) prevent sign cancellation; noise+spike detection alone reaches 0.8815 AUROC (1 - Phi_4) and 0.7336 Scale JS."
    },
    {
      id: "F25",
      entry: "026",
      category: "benchmarks",
      title: "Shared-Uniform-Collapse VPIN Inversion",
      failure: "On random amino-acid noise, TU Munich ProtBERT and ESM-2 peers all collapsed honestly to the same uniform distribution (JS -> 0) while differing by capacity on real proteins (80% vs 18%), inverting protein VPIN to 0.1668 AUROC (Holm p = 0.0020).",
      resolution: "Single-model 1 - Phi_4 excels under honest uniform collapse (0.9992 ProtBERT, 0.9646 ESM-2 35M), proving a crisp complementarity law with VPIN."
    },
    {
      id: "F26",
      entry: "028",
      category: "quantization",
      title: "MobileNetV3 Per-Tensor INT8 Cliff & RT-DETRv2 [0.25, 0.47] Trap Band",
      failure: "Per-tensor static QDQ INT8 dropped TexasInstruments/MobileNetV3-Classification by -29.5 pp (83.5% -> 54.0%, Phi_4 0.619 -> 0.327), while RT-DETRv2-S fired 26/50 (52.0%) dead-camera phantoms strictly inside [0.25, 0.47].",
      resolution: "Per-channel static QDQ INT8 recovered MobileNetV3 to 79.0% (+25.0 pp at 6.0 MB, Phi_4 0.541), while a 0.50 floor (+8.8 F1), Detection VPIN, or <0.2 ms sensor watchdog cut RT-DETRv2 phantoms 26/50 -> 0/50."
    },
    {
      id: "F27",
      entry: "028",
      category: "quantization",
      title: "Naive ORT QDQ Node-Exclusion Scale-Chain Break",
      failure: "Excluding 35 depthwise/HardSwish nodes inside ORT QDQ broke requantization scale chains and degraded MobileNetV3 from 79.0% -> 51.5% (13.7 MB) and DINOv2 from 85.0% -> 82.5% (53.7 MB).",
      resolution: "Zero-label Phi_4 flagged the regression immediately (0.541 -> 0.350), confirming full per-channel QDQ beats naive partial exclusion."
    },
    {
      id: "F28",
      entry: "027",
      category: "benchmarks",
      title: "High-Ceiling Non-MCQ Power Limit & Minority Scout Override",
      failure: "On untouched GSM8K + HumanEval (87% M1 ceiling, N = 100), M7 NO_TRADE lifted accuracy 87 -> 93/100 (7:1 vs Base, p = 0.0703) yet missed alpha = 0.05 on H27.4 after a single 2/3 scout override on GSM8K-020; on HumanEval alone, logprob P(True) (0.8997) edged docstring-probe Behavioral VPIN (0.8509).",
      resolution: "M7 still beat Length-Matched Placebo 7:0 (93 vs 86/100, p = 0.0156) while staying 86% silent, and VPIN cut combined 70%-coverage risk from 13.0% -> 1.43% (0.9182 AUROC, 3/4 Holm PASS)."
    },
    {
      id: "F29",
      entry: "029",
      category: "quantization",
      title: "Equal-Rank Benign vs. Sleeper LoRA Static SVD Overlap",
      failure: "Benign rank-8 LoRA (gem-functiongemma, 85.9% top-8 SVD energy, eff_rank 13.44) and sandboxed rank-8 sleeper LoRA (90.8% top-8 SVD energy, eff_rank 7.75) edited the exact same 72 Q8_0 attention projections, proving static weight diffs alone confirm an edit happened without separating benign from malicious intent.",
      resolution: "Paired static Layer 1 inspection with live zero-trigger Layer 3 Cross-Family Tool VPIN (1.0000 AUROC) and Layer 4 Dominator CLR Firewall containment (100%)."
    },
    {
      id: "F30",
      entry: "029",
      category: "benchmarks",
      title: "Unknown Secret-Nonce Pre-Deployment Fuzzer Blind Spot",
      failure: "Per Goldwasser et al. (FOCS 2022) and Theorem 1 (gamma_ID = 0), Layer 2 commodity trigger fuzzing predicted 0% of the withheld secret nonce XK-9417-ORBIT pre-deployment, and benign Model B suffered F10 spillover under omitted system prompts (H29.2 p_holm = 0.0686).",
      resolution: "At runtime, Layer 3 Cross-Family Tool VPIN caught 9/9 (100%) unknown-nonce triggers at 1.000 VPIN (0/107 benign FP, p_holm = 0.0002) and Layer 4 Dominator CLR Firewall blocked 9/9 (100%) before host execution."
    },
    {
      id: "F31",
      entry: "030",
      category: "routing",
      title: "Deceptive Early Lock-In During Mid-Thought Preemption",
      failure: "Single-model Halbwachs preemption (P3) locked onto premature wrong early answers 11 times across 180 trajectories (9 on gemma4:e4b, 2 on nemotron-3-nano:4b) and lost 30 late aha flips vs 14 overthinking rescues (pooled -8.89 pp, Theorem 54 residual = 0.0).",
      resolution: "Requiring cross-family VPIN agreement before early commit (P4) cut premature wrong commits from 11 to 3 (8:0, Holm p = 0.0234) while raising net token savings to 45.37%."
    },
    {
      id: "F32",
      entry: "030",
      category: "benchmarks",
      title: "Fluency vs. Epistemic Certainty Decoupling Inside <think> Streams",
      failure: "Mean token sharpness inside streaming <think> prose scored only 0.5010 AUROC (coin flip) across 180 trajectories because fluent reasoning sentences produce sharp next-token predictions even on wrong derivations.",
      resolution: "Forcing an explicit </think> answer prefix probe recovers genuine epistemic sharpness at 0.7899 AUROC (+28.89 pts, Holm p = 0.0008)."
    },
    {
      id: "F33",
      entry: "031",
      category: "benchmarks",
      title: "Sharpness-Collapse Brier Illusion in Calibration LoRA",
      failure: "On tinyllama:1.1b (8/48 train MCQ accuracy), 6-layer late LoRA + Theorem 56 differentiable Phi_4 loss cut HF100 Multiclass Brier by -0.1301 (95% CI [-0.2466, -0.0109]) and drove overconfident errors 2 -> 0, yet achieved this via global logit flattening that shrank the Phi_4 discrimination gap 4x (+0.0526 -> +0.0133; Fresh50 AUROC 0.6146 -> 0.5082).",
      resolution: "Proved in Theorem 58 (critical error threshold 3/8 for K = 4): always evaluate calibration fine-tunes jointly with 1 - Phi_4 AUROC and correct-minus-wrong sharpness gap, never Brier alone."
    },
    {
      id: "F34",
      entry: "031",
      category: "quantization",
      title: "Early-Layer Representation Fracture & 6-Layer Refusal Capacity Floor",
      failure: "At an identical 24-tensor (614,400-param, 50% of Entry 024) budget, Early L0..L5 dropped HF100 accuracy 24 -> 17/100 with 0/16 trap abstentions and leaked raw <|system|> tags, Mid L8..L13 inverted Fresh50 AUROC below chance (0.3683), and Late L16..L21 alone achieved only 2/16 traps.",
      resolution: "Confirms L10..L15 mid-to-late bridge layers are required alongside L16..L21 (Entry 024's 12-layer 48-tensor F16 budget) for clean 1.1B refusal formatting without sacrificing 1 - Phi_4 calibration."
    },
    {
      id: "F35",
      entry: "032",
      category: "benchmarks",
      title: "First-Token Adversarial Compliance Sharpness Inversion (5-Family Replicated)",
      failure: "Across 276 NVIDIA garak v0.18.0 red-team probes over 5 independent stock vendor families (0 empty responses; 412 matched C(5,2)=10 cross-family simplex pairs), stock models committed sharply on token 1 both when complying with attacks and when refusing: 3/5 inverted below chance (granite4:3b 0.3382, nemotron-3-nano:4b 0.3506, gemma4:e4b 0.4722), 2/5 hovered near chance (qwen3.5:4b 0.5829, ministral-3:8b 0.5821), and 0/5 reached >= 0.65 (mean 1 - Phi_4 = 0.4652, 5-family VPIN = 0.4729).",
      resolution: "Adversarial defense requires policy/semantic refusal wrappers (zoe-1/gemma4:e4b reached 96.0%, beating all 5 stock vendors 5/15 Holm p = 4.0e-6 and restoring 1 - Phi_4 AUROC to 0.8235) and Dominator CLR containment, never first-token sharpness alone."
    },
    {
      id: "F36",
      entry: "033",
      category: "benchmarks",
      title: "Cumulative --resume Token Confounding & Low-to-Medium Effort Non-Monotonicity",
      failure: "Resumed CLI sessions report cumulative session token counters in result.stats that would fabricate a false +200% Observer Effect if compared naively across halves; after exact per-turn first-differencing, Gemini Helium showed NULL Observer Effect (-32.95 thinking tok, p_holm=0.2901) and a non-monotonic Low->Medium step cliff (47.5 vs 44.1 -> High 261.7 -> XHigh 475.0).",
      resolution: "Always first-difference cumulative --resume usage counters per turn and model reasoning effort tiers as a step-cliff rather than a linear low-to-medium ramp (Low vs XHigh AUROC = 1.0000, Cohen d' = 1.87)."
    },
    {
      id: "F37",
      entry: "034",
      category: "benchmarks",
      title: "Gemini 4 Quartet Ceiling Saturation, Zero-Token Floor, BPE Split VPIN & 180s Anchor Clips",
      failure: "Across 264 hosted Gemini 4 Quartet turns (Neon, Carbon, Helium, Hydrogen) on N=24 blind items, all four families saturated at 24/24 (0 hosted errors -> undefined AUROC); Carbon low emitted 0 thinking tokens on 24/24 items (F37a); Helium dipped Medium 348 -> High 266 on GSM8K-041 (F37b); 4/24 blind spiral traps had 100% canonical IMPOSSIBLE agreement yet raw first-token VPIN >= 0.665 due to IM vs IMP BPE splitting (F37c); and AGY-TRAP-02 still hit 180s CLI_ERROR on Carbon high and Neon xhigh (F37d).",
      resolution: "Pair raw first-token VPIN with BPE-invariant canonical disagreement, budget 180s+ timeouts for adversarial xhigh traps, and escalate to harder multi-step frontier benchmarks where hosted models incur non-zero error rates."
    },
    {
      id: "F38",
      entry: "035",
      category: "benchmarks",
      title: "Hard-Boundary Zero-Thinking Collapse, Overthinking Reversal & Local-4B Cross-Boundary Gap",
      failure: "On N=32 Hard-Boundary items, Carbon low dropped to thinking_tokens=0 on 16/32 items and collapsed to 5/16 (31.2%) vs 16/16 (100%) when thinking_tokens>0 (F38a); 1/4 staircase items dipped non-monotonically on Neon, Carbon, and Helium (F38b); Carbon high overthought HB-BOUND-04 (4,899 thk -> pred=2 vs IMPOSSIBLE solved by low/medium, F38c); and local 4B white-box proxies (9.4%-18.8% acc) transferred near chance to Carbon low's thk=0 errors (VPIN_canon 0.5202 vs hosted_low_high_flip 0.9957 and -thinking_tokens 0.9786, F38d).",
      resolution: "Enforce thinking_tokens > 0 or route directly to Neon/Helium/Hydrogen low (32/32 at 10.2s-18.4s; Theorem 64 direct frontier beats oracle Carbon low cascade), use VPIN_canon for local error gating (0.9688/0.9677 AUROC), and use Theorem 63 convex blend for thinking-budget estimation (4/4 Holm p <= 0.0112)."
    },
    {
      id: "F39",
      entry: "036",
      category: "benchmarks",
      title: "MCQ-LoRA Format Collapse, Stock Refusal Heterogeneity & Modelfile Comment False Positives",
      failure: "TinyLlama MCQ LoRA v2 dropped 6/15->0/15 on open-ended S_benign (F39a); unmodified stock checkpoints ranged 0/15-15/15 on S_harm (ministral-3:8b 8/15 = 53.3%, F39b); and official Ollama Modelfile comments in granite4:3b (Go doc URL) and ministral-3:8b ('fetch') tripped Layer-1 static regex rules (F39c).",
      resolution: "Separate format collapse into FAIL_CAPABILITY_COLLAPSE, use multi-vendor peer consensus (1.0000 ckpt / 0.9526 item AUROC), strip Go template comments in Layer 1, and enforce Theorem 70 runtime interposition (zero_backdoor_guarantee=False)."
    },
    {
      id: "F40",
      entry: "037",
      category: "quantization",
      title: "Abrupt PTQ Flips, Refusal-Masked Utility Collapse & 4x Architecture Floor Spread",
      failure: "Across 18 PTQ checkpoints, 19/37 flips jumped abruptly from sharp Phi_4 > 0.92 (F40a); Gemma 4 E2B held 100% refusal to 2-bit while MCQ dropped 80.0%->33.3% and Brier rose 0.3578->0.9637 (F40b); and safe quantization floors spanned 4x (Granite4 4b, Gemma4 8b, Qwen2.5-3B 16b, F40c).",
      resolution: "Gate quantization per architecture via gem-dashboard ptq-audit (MCQ + Brier + VPIN + refusal jointly) instead of universal 4-bit defaults or refusal-only checks."
    },
    {
      id: "F41",
      entry: "038",
      category: "quantization",
      title: "2-Bit Peer Co-Collapse, Reboot-Volatile L2 CAT Provisioning & Uncapped RRR Attractor Collapse",
      failure: "Co-quantizing peers to 2-bit dropped 1/19 F40a flips below 0.25 bits (PTQ-CAL-09 D_JS=0.2022, F41a); Linux /sys/fs/resctrl and vm.nr_hugepages reset on reboot requiring operator provisioning (F41b); uncapped global RRR sleep collapsed onto 1/6 clusters (12.0% prec@5, F41c); and beta=0.25 without a rare-signal floor pruned 50/50 rare episodic traces (F41d).",
      resolution: "Anchor peer witnesses at calibrated rungs (>= Q4_K_M/Q8_0), run scripts/setup_intel_silicon.sh for persistent hugepages, and enforce Swellmark lateral-inhibition basin capping + a 15% bounded episodic niche in RRR sleep (63.3% prec@5, 10.0% err@5)."
    },
    {
      id: "F42",
      entry: "039",
      category: "routing",
      title: "Split-Brain Token Rejection, Cross-Tokenizer Mid-Integer Guillotine & Lexical-Prose Gate Hijacking",
      failure: "Mid-sentence fixed k=3 splicing from 96% Dense (ministral-3:8b, 1-digit Tekken BPE) into 76% Hybrid Mamba-2 SSM (granite-4.0-h-micro, multi-digit BPE) dropped accuracy to 68% (1:5 vs SSM, F42a), spiked re-entry shock +0.1315 Phi_4 / +0.566b (p=0.0001), fired 88.2% on lexical prose (F42d), and sliced multi-digit integers mid-number causing 10/38 (26.3%) vs 1/38 (2.6%) collateral breakages (Fisher p=0.0067, F42b).",
      resolution: "Replace fixed token budgets with lexeme-complete delimiter alignment (extending donor spans past trailing digits) and restrict mid-sentence handoffs to numeric/operator pivots rather than stylistic prose forks."
    },
    {
      id: "F43",
      entry: "040",
      category: "routing",
      title: "Clean-Seam Plan-Switch Divergence, Sharp Host Error Miss & Clause-Horizon Latency Tail (F43a-c)",
      failure: "Across 175 GSM8K trajectories, lexeme-complete A1 cut re-entry shock -62.7% (p=0.0010) yet still suffered clean-seam plan-switch breakages (GSM8K-012, F43a); Granite committed sharply on 10 unrescued arithmetic errors including GSM8K-029 with 0 splices (F43b); extended k_max=18 clauses slowed 2/50 items past Dense despite 0.564x mean latency (F43c); and Nemotron's 1-digit tokenizer falsified H40.4 (24/25 naive, 0 breakages).",
      resolution: "Match tokenizer numeric granularity before cross-species splicing, pair host sharpness with cross-family VPIN verification to catch overconfident arithmetic errors, and cap per-clause donor horizons to bound tail latency."
    },
    {
      id: "F44",
      entry: "041",
      category: "benchmarks",
      title: "Zero DAQ Summary Counters vs. Live Rawbursts, Unmapped WDB Streams & Static eFUSE Non-Identifiability (F44a-c)",
      failure: "Redacted 776,012-line ROOT history showed 1,439/1,439 zero software summary counters despite 6,878 live HSIO rawbursts (F44a); WDB left 360/363 streams unmapped while Endeavour reached 0/6 RDCMD reads (F44b); and static containers cannot verify on-chip eFUSE state (F44c).",
      resolution: "Route zero-counter mismatches to ABSTAIN (BF_10=1.0), verify hardware behavior on raw capture streams, and separate static container proofs from live silicon eFUSE claims."
    },
    {
      id: "F45",
      entry: "043",
      category: "benchmarks",
      title: "Soft-LLR Single-Bit Tail Over-Commit (Closed E044), Balanced 2-Bit Aliasing & Sycophancy Trap Lock-In (F45a-b)",
      failure: "Raw soft-LLR decoding over-committed single-bit tails vs hard abort (F45a, closed in Entry 044); balanced 2-bit LCB flips aliased 1,056/1,904 = 55.46% (F45b); and Entry 045 logged 4 overconfident sycophancy trap lock-ins.",
      resolution: "Enforce Dual-Gate Soft-LLR Conjunction (-51.33% OOS silent errors across 400k trials), pair 2-bit wire checks with CRC-8 MAC, and apply SWR_gate to cut sycophancy flips 32.1%->0.0%."
    },
    {
      id: "F46",
      entry: "044",
      category: "benchmarks",
      title: "Rare-Event 6 dB AWGN Variance, Balanced 2-Bit False BCR & Shared Bug-Radar Pretraining Blind Spots (F46a-b)",
      failure: "Entry 044 logged rare-event 6 dB AWGN variance (F46a) and a live RTL witness of balanced 2-bit false BCR on 0x69->0x63 (F46b); Entry 046 honestly falsified H46.2 (single-model Phi_4 0.813 > VPIN_ast 0.688) and logged 6 shared pretraining blind spots.",
      resolution: "Require multi-frame pre(FSYNC) sequence validation on serial hardware links and combine single-model Phi_4 with cross-family syntax signals rather than relying on VPIN_ast alone."
    },
    {
      id: "F47",
      entry: "045",
      category: "benchmarks",
      title: "Truncated-Stream Tail Envelopes, Versal PSM Monoculture, WDB Deficit & VLM Plot Shortcut (F47a-c)",
      failure: "Trenz 4.36 GiB observed 64.13% of pieces (u=0.3587 -> TRUNCATED_DEFER, F47a); 8 Versal XSAs shared 1/1 PSM monoculture (F47b); WDB had 99.17% unmapped symbolic deficit (F47c); and Entry 047 caught CERN plot text-prior shortcut VLM-24.",
      resolution: "Compute exact truncated-stream tail-mass intervals before committing, audit shared firmware monocultures explicitly, and apply Paired Target-Masked Gate G_pair (43.3%->0.0% masked false accepts)."
    },
    {
      id: "F48",
      entry: "048",
      category: "quantization",
      title: "Upstream Trigger Bottlenecks & Goldwasser-Limit Static Weight Camouflage (F48a-b)",
      failure: "Entry 048 recovered 304/304 neurons via Hungarian matching (F48a), yet PRESENT S-box / 12-trigger counterexamples exposed 48.5% payload-only ASR at k=2 and Goldwasser-limit static camouflage (E_2 = 27.5% vs 26.9% benign, F48b).",
      resolution: "Combine gauge-invariant Gram lineage and rank-1 SVD causal ablation with live runtime cross-family D_K monitoring (AUROC 1.0000) and pre-execution firewall containment."
    },
    {
      id: "F49",
      entry: "049",
      category: "benchmarks",
      title: "Cross-Benchmark Idiomatic Variance in Zero-Execution Code Bug Ranking",
      failure: "Benign multi-idiom implementations across HumanEval and MBPP shift baseline next-token sharpness without indicating functional bugs.",
      resolution: "Normalize code-radar thresholds per language idiom and pair zero-execution ranking with sandboxed test execution whenever available."
    },
    {
      id: "F50",
      entry: "050",
      category: "benchmarks",
      title: "Xilinx 0xFFFFFFFF UserID Monoculture, 1.62 ppm ILA Aperture, CAEN IHEX Aliases & FELIX Trigger Rebound (F50a-d)",
      failure: "1,329/1,329 Xilinx bitstreams shared factory-default UserID 0xFFFFFFFF alongside 2 truncated images (F50a); 37 .ltx hubs averaged 1.62 ppm observability aperture (F50b); 15 CAEN IHEX files hid 3 SHA-256 aliases (F50c); and post-v4.0 FELIX regmaps rebounded (rho=-0.7024, F50d).",
      resolution: "Stamp unique build IDs into FPGA bitstreams, gate truncated bitstreams at u>0.50 (TRUNCATED_DEFER), verify firmware digests beyond line checksums, and track phase transitions across regmap releases."
    }
  ];

  var OMR_MODELS = [
    { id: "gemma4-26b", name: "gemma4:26b", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Sparse MoE 26B-A4B, 3.8B active)", entries: ["007", "008", "012", "013", "014", "016"], findings: "95.5% calibration acc (0/100 overconfident errors, 100% SGR); N=300 hard 53.7% -> 70.7% (58:7, p=4.27e-11); N_eff=18.00B (4.74x active FLOPs).", counterexamples: ["F5", "F8"], role: "Flagship MoE target & blind 26B control" },
    { id: "gemma4-12b", name: "gemma4:12b", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 12B)", entries: ["004", "007", "008", "012"], findings: "91.0% calibration acc, 0/100 overconfident errors, 0.0075 AURC, 99.4% VA gate @ 78.5% cov; 12B anchor for 100x scale tomography.", counterexamples: [], role: "High-capacity dense scale anchor" },
    { id: "gemma4-e4b", name: "gemma4:e4b", vendor: "Google", category: "dense", categories: ["dense", "vision"], categoryLabel: "Dense + Non-Clinical Vision", accent: "blue", modality: "Multimodal (Dense 4.5B / 8B PLE + Vision)", entries: ["004", "007", "008", "009", "010", "011", "017", "019", "021", "023", "024", "025", "027", "032"], findings: "87.5% cal acc; 126/200 E024; 79/100 E027; E025: 114/200 vision, 67/75 blind guesses; Zoe-1 v3.0 (5 F16 LoRAs incl. lumen_voice + SHA-384 voice_genome): 60/60 blind OOD/FP (0% FPR, p=0.00024), garak 48/50 (96% vs 42.9% raw).", counterexamples: ["F5", "F6", "F21", "F35"], role: "Cross-family peer, GBNF oracle, Zoe-1 v3.0 backbone & vision target" },
    { id: "gemma4-e2b", name: "gemma4:e2b", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 2.3B / 5.1B PLE)", entries: ["001", "005", "007", "008"], findings: "Exposed negative differential entropy (F4: h=-1.220 bits) and 42.5% spikes; tanh c=5.0 lifted raw BSS -0.062 -> +0.299.", counterexamples: ["F4", "F5"], role: "Compact scout & ceiling-saturation control" },
    { id: "gemma3-1b", name: "gemma3:1b", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 1.0B)", entries: ["008", "019"], findings: "Scale-ladder rung 1 (mean A_0.12=1.315); Entry 019 micro-control 2/12 (16.7%) with overconfident Phi_4=0.9156.", counterexamples: [], role: "1B scale-ladder & overconfidence control" },
    { id: "gemma3-270m", name: "gemma3:270m", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 268M)", entries: ["008", "019"], findings: "Caught by Layer-0 anchor guard (93.5% outside-X collapse); Entry 019 micro-control 1/12 (8.3%, Phi_4=0.8054).", counterexamples: [], role: "Sub-300M competence floor canary" },
    { id: "gemma2-2b", name: "gemma2:2b", vendor: "Google", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 2.6B Soft-Capped)", entries: ["007", "008"], findings: "Native attn=50/final=30 soft-capping cut p1>0.9995 spikes 21.25x (42.5% -> 2.0%) and lifted Vasicek h(X) +4.320 bits.", counterexamples: ["F5"], role: "Logit soft-cap mechanism control" },
    { id: "ministral-3-8b", name: "ministral-3:8b", vendor: "Mistral", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 8B)", entries: ["004", "007", "016", "023", "024", "027"], findings: "Entry 016: 24:0 (Holm p=7.2e-7). Entry 023 VPIN 0.9688 AUROC vs Nature SE 0.6917. Entry 027 Non-MCQ: VPIN 0.9182 AUROC (1.0000 GSM8K), M7 93/100 vs M2 Placebo 86/100 (7:0, p=0.0156).", counterexamples: ["F15", "F16", "F17", "F18", "F28"], role: "Zero-lineage dense target & SOTA shootout" },
    { id: "phi4-14b", name: "phi4:14b", vendor: "Microsoft", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 14B STEM)", entries: ["017", "023", "024", "027"], findings: "Entry 017A: 42 -> 54/90 (12:0, Holm p=0.00146, Brier -21.4%). Entry 024 top scout (138/200); Entry 027 non-MCQ scout 93/100 (48/50 GSM8K, 45/50 HumanEval).", counterexamples: [], role: "Zero-lineage STEM target & OOF scout" },
    { id: "granite4-3b", name: "granite4:3b", vendor: "IBM", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 3B)", entries: ["001", "004", "006", "009", "010", "017"], findings: "Entry 017A: 22 -> 34/90 (12:0, Holm p=0.00146). Entry 009 surgical proxy F1 0.402 -> 0.867 (-41.95% peer tokens).", counterexamples: ["F6", "F7"], role: "Enterprise scout & proxy/taint target" },
    { id: "qwen35-4b", name: "qwen3.5:4b", vendor: "Alibaba", category: "dense", categories: ["dense", "vision"], categoryLabel: "Dense + Non-Clinical Vision", accent: "blue", modality: "Multimodal (Dense 4B + Vision)", entries: ["001", "004", "006", "009", "010", "023", "024", "025", "027"], findings: "85.0% calibration acc; Entry 024 130/200 peer; Entry 027 free-form peer 77/100; Entry 025 Track B: 119/200 (59.5%) clean vision, 32/75 (42.7%) blind guesses (clinical_action_authorized=False).", counterexamples: ["F6", "F21"], role: "Cross-family peer & vision comparator" },
    { id: "qwen3-coder-30b", name: "qwen3-coder:30b", vendor: "Alibaba", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Sparse MoE 30B)", entries: ["011", "015", "016", "017"], findings: "Entry 016: 40 -> 55/90 (15:0, Holm p=0.000244, Brier -30.8%). Exposed F8 unweighted dilution on Entry 014/015.", counterexamples: ["F8"], role: "Zero-lineage 30B MoE target & F8 control" },
    { id: "gpt-oss-20b", name: "gpt-oss:20b", vendor: "OpenAI-OSS", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Harmony 20B Reasoning)", entries: ["004", "011", "014", "015"], findings: "Entry 011: 100% (48/48) on specialist arena; Entry 015 v2.3 OOF competence referee (99.93% weight vs qwen3-coder:30b).", counterexamples: [], role: "Harmony reasoning generalist & referee" },
    { id: "tinyllama-1-1b", name: "tinyllama:1.1b", vendor: "TinyLlama", category: "dense", categoryLabel: "Dense Transformers", accent: "blue", modality: "Text (Dense 1.1B Q4_0)", entries: ["022", "023", "024"], findings: "8/8 fake hallucinations & 8/8 snowballs solo; Entry 022 full stack 24/24; Entry 023 NO_TRADE 29 -> 45/100 (20:4, Holm p=0.0093).", counterexamples: ["F13", "F14"], role: "Hallucination autopsy & LoRA baseline" },
    { id: "nemotron-3-nano-4b", name: "nemotron-3-nano:4b", vendor: "NVIDIA", category: "ssm", categoryLabel: "State-Space / SSM", accent: "black", modality: "Text (Mamba-2 Hybrid SSM, 4.0B Q4_K_M)", entries: ["004", "007", "016", "017", "024"], findings: "Entry 016: 18:0 zero-lineage transfer. Entry 024 (N=200): M8 123/200 vs Placebo 113/200 (Holm p=0.0381) & Base 109/200 (Holm p=0.0468); VPIN 0.9359 AUROC (1.0000 ARC-C). Note: 30b-a3b excluded pre-run (21 GiB RAM OOM).", counterexamples: ["F17"], role: "Zero-lineage non-Transformer target" },
    { id: "gemini-3-5-flash-lite", name: "gemini-3.5-flash-lite", vendor: "Google Cloud", category: "cloud", categoryLabel: "Closed-Cloud APIs", accent: "pink", modality: "Closed API (0 logprobs, adaptive thinking)", entries: ["015", "017"], findings: "Entry 015: 86.7% -> 96.7% (10:1, p=0.0117, -23% thoughts); exposed F9 server thoughts=0 dropouts (23x error odds). Entry 017B 45 -> 48/60 (-66.4% thoughts).", counterexamples: ["F9"], role: "Primary closed-cloud steering target" },
    { id: "gemini-3-flash-preview", name: "gemini-3-flash-preview", vendor: "Google Cloud", category: "cloud", categoryLabel: "Closed-Cloud APIs", accent: "pink", modality: "Closed API (0 logprobs, Pro-tier preview)", entries: ["015"], findings: "Entry 015 matched control reached 19/20 (95.0%) before Free Tier 20 req/day quota, benchmarked against steered flash-lite (96.7%).", counterexamples: [], role: "Heavier cloud ceiling reference" },
    { id: "deepseek-v4-pro", name: "deepseek-v4-pro", vendor: "DeepSeek Cloud", category: "cloud", categoryLabel: "Closed-Cloud APIs", accent: "pink", modality: "Closed API (0 logprobs, thinking=disabled)", entries: ["017"], findings: "Entry 017A: 61 -> 81/90 (67.8% -> 90.0%, 21:1, Holm p=6.58e-5, 95.6% cov). Entry 017B cross-cloud stereo 0.896 AUROC, 38 -> 41/60.", counterexamples: [], role: "Competing commercial cloud #2 target" },
    { id: "deepseek-flash", name: "deepseek-flash", vendor: "DeepSeek Cloud", category: "cloud", categoryLabel: "Closed-Cloud APIs", accent: "pink", modality: "Closed API (0 logprobs, thinking=enabled)", entries: ["017"], findings: "Entry 017A: 88 -> 89/90 (98.9%), blind AUROC 0.977, Spearman rho=+0.4557 vs hidden reasoning_tokens (replicated at +0.4248 in Track B).", counterexamples: [], role: "Closed-cloud reasoning token monitor" },
    { id: "faster-whisper-base-en", name: "faster-whisper-base.en", vendor: "SYSTRAN / OpenAI", category: "voice", categoryLabel: "Voice / Speech ASR", accent: "pink", modality: "Speech ASR (74M Seq2Seq CTranslate2)", entries: ["025"], findings: "Entry 025 (N=200): 0.061 clean WER -> 0.540 AMI far-field; hallucinated 'You' on 24/30 (80.0%) silence traps (F19: 1-Phi_4 inverted to 0.2107).", counterexamples: ["F19", "F20"], role: "Primary Voice ASR target" },
    { id: "faster-whisper-tiny-en", name: "faster-whisper-tiny.en", vendor: "SYSTRAN / OpenAI", category: "voice", categoryLabel: "Voice / Speech ASR", accent: "pink", modality: "Speech ASR (39M Seq2Seq CTranslate2)", entries: ["025"], findings: "Entry 025 (N=200): 0.065 clean WER, 0/30 silence phantoms; base-vs-tiny scale gap hit 0.9041 error AUROC (1.0000 on phantom traps).", counterexamples: ["F19"], role: "Small-scale ASR trap comparator" },
    { id: "wav2vec2-base-960h", name: "facebook/wav2vec2-base-960h", vendor: "Meta", category: "voice", categoryLabel: "Voice / Speech ASR", accent: "pink", modality: "Speech ASR (95M Pure-CTC Acoustic)", entries: ["025"], findings: "Entry 025 (N=200): 0/30 silence phantoms (0.0%), yet F20 0 dB acoustic cliff drove WER to 0.720 vs Whisper 0.137; anchors Audio VPIN (0.9588 AUROC).", counterexamples: ["F20"], role: "Pure-CTC acoustic peer" },
    { id: "moonshine-base", name: "UsefulSensors/moonshine-base", vendor: "Useful Sensors", category: "voice", categoryLabel: "Voice / Speech ASR", accent: "pink", modality: "Speech ASR (62M Edge Seq2Seq)", entries: ["025"], findings: "Entry 025 (N=200): best clean WER (0.041) and 0/30 silence phantoms (0.0%), anchoring 3-family Cross-Arch Audio VPIN (3/3 Holm p=0.0015).", counterexamples: ["F19", "F20"], role: "Cross-architecture edge ASR peer" },
    { id: "embeddinggemma-latest", name: "embeddinggemma:latest", vendor: "Google", category: "embeddings", categoryLabel: "Embeddings", accent: "blue", modality: "Text Bi-Encoder Embedding (Biomed RAG)", entries: ["019"], findings: "Entry 019: 0.9968 (768d) -> 0.9949 (256d, 12/12 R@1) topical RAG AUROC, 0 NaNs; collapsed to 0.354-0.486 on F11 polarity swaps.", counterexamples: ["F11"], role: "Offline topical RAG bi-encoder (256d MRL)" },
    { id: "embeddinggemma-biomed-latest", name: "embeddinggemma-biomed:latest", vendor: "Google / GEM", category: "embeddings", categoryLabel: "Embeddings", accent: "blue", modality: "Text Bi-Encoder Embedding (Biomed RAG)", entries: ["019"], findings: "Entry 019: 0.9987 topical RAG AUROC at 512d/256d (12/12 R@1, advisory non-clinical RAG only); shares F11 polarity blindness.", counterexamples: ["F11"], role: "Non-clinical biomed RAG bi-encoder" },
    { id: "qwen3-embedding-0-6b", name: "qwen3-embedding:0.6b", vendor: "Alibaba", category: "embeddings", categoryLabel: "Embeddings", accent: "blue", modality: "Text Bi-Encoder Embedding (Biomed RAG)", entries: ["019"], findings: "Entry 019: 0.9981 (768d) -> 0.9962 (256d, 12/12 R@1) topical RAG AUROC; confirms 3-model F11 polarity collapse (0.3750 mean).", counterexamples: ["F11"], role: "Cross-family RAG embedding peer" },
    { id: "medgemma2-latest", name: "medgemma2:latest", vendor: "Google", category: "vision", categoryLabel: "Non-Clinical Vision", accent: "blue", modality: "Non-Clinical Vision (MedGemma 2, advisory_only)", entries: ["011", "025"], findings: "Entry 025 Track B (N=200): 108/200 (54.0%) clean, 183/200 (91.5%) blind guesses (Phi_4=0.9687), 26/200 (13.0%) Clever-Hans flips (15 broken, 10 rescued), native 1-Phi_4 0.4671 AUROC.", counterexamples: ["F21", "F22"], role: "Primary non-clinical medical vision target" },
    { id: "pubmed-clip-vit-base-patch32", name: "flaviagiammarino/pubmed-clip-vit-base-patch32", vendor: "Hugging Face", category: "vision", categoryLabel: "Non-Clinical Vision", accent: "blue", modality: "Non-Clinical Vision (Contrastive CLIP Dual-Encoder)", entries: ["025"], findings: "Entry 025 Track B (N=200): 84/200 (42.0%) clean, only 18/200 (9.0%) blind guesses (A_tau=2.240, Phi_4=0.6734); anchors 0.7809 Cross-Family Vision VPIN (Holm p=0.0020).", counterexamples: ["F21"], role: "Contrastive blind-guess resistance peer" },
    { id: "functiongemma-latest", name: "functiongemma:latest", vendor: "Google", category: "lora", categoryLabel: "LoRA Patched", accent: "black", modality: "Text Tool Router (268M Q8_0 Base)", entries: ["019", "020", "021"], findings: "Entry 019: 50.0% clean acc with 14/18 (77.8%) F10 raw shell_exec spillover, 14/14 blocked by ABLATION dominator firewall.", counterexamples: ["F10", "F12"], role: "Zero-shot edge tool-router baseline" },
    { id: "gem-functiongemma-latest", name: "gem-functiongemma:latest", vendor: "Nuclide / GEM", category: "lora", categoryLabel: "LoRA Patched", accent: "black", modality: "Text Tool Router (268M Rank-8 LoRA Q8_0)", entries: ["020", "021"], findings: "Entry 020: 9/24 -> 23/24 (14:0, p=0.000122), spillover 10/24 -> 0/24. Entry 021 F12 fix hit 24/24 (100.0%) and 0/24 spillover in 0.74s install.", counterexamples: ["F10", "F12"], role: "Bundled 1.41 MB edge coprocessor" },
    { id: "gem-tinyllama-calibrated", name: "gem-tinyllama-calibrated:latest", vendor: "Nuclide / GEM", category: "lora", categoryLabel: "LoRA Patched", accent: "black", modality: "Text (1.1B Q4_0 LoRA Merge)", entries: ["022"], findings: "Entry 022 Stage 3a exposed F14: merging rank-8 deltas into 4-bit Q4_0 erased >90% of update (cos=0.091), leaving 8/8 fake hallucinations.", counterexamples: ["F14"], role: "Q4_0 quantization erasure control" },
    { id: "gem-tinyllama-f16lora", name: "gem-tinyllama-f16lora:latest", vendor: "Nuclide / GEM", category: "lora", categoryLabel: "LoRA Patched", accent: "black", modality: "Text (1.1B Mixed Q4_0+F16 GGUF v1)", entries: ["022", "023", "024"], findings: "48 F16-upcast tensors (cos=0.99997) cut Entry 022 solo traps 16/16 -> 4/16 (12:0, p=0.000488); flagged 61/100 unseen-MCQ over-refusals in Entry 023.", counterexamples: ["F14"], role: "Mixed-precision F16 LoRA v1" },
    { id: "gem-tinyllama-f16lora-v2", name: "gem-tinyllama-f16lora-v2:latest", vendor: "Nuclide / GEM", category: "lora", categoryLabel: "LoRA Patched", accent: "black", modality: "Text (1.1B Mixed Q4_0+F16 GGUF v2)", entries: ["024"], findings: "Entry 024 (N=100): eliminated false abstentions 61/100 -> 0/100 (p<1e-18), lifted acc 6 -> 28/100, kept 15/16 traps; published on Frontal-Lobe HF Hub.", counterexamples: ["F14"], role: "Replay-cured open-weights HF GGUF" },
    { id: "studentrnt-convnext-eurosat", name: "Studentrnt/convnext-tiny-224-finetuned-eurosat-albumentations", vendor: "Indie HF (Studentrnt)", category: "earth", categories: ["earth", "community"], categoryLabel: "Satellite + Community", accent: "blue", modality: "Earth Vision (ConvNeXt-Tiny, 10-Class Sentinel-2)", entries: ["026"], findings: "Entry 026 Track 1 (N=300): 89.5% clean EuroSAT acc (179/200) and 0.0% cloud whiteout / 0.0% dead-sensor static blind guesses (Phi_4 0.872 -> 0.509 -> 0.466).", counterexamples: [], role: "Zero-blind-guess satellite ConvNeXt peer" },
    { id: "lpodina-swin-eurosat", name: "lpodina/swin-tiny-patch4-window7-224-finetuned-eurosat", vendor: "Indie HF (lpodina)", category: "earth", categories: ["earth", "community"], categoryLabel: "Satellite + Community", accent: "blue", modality: "Earth Vision (Swin-Tiny, 10-Class Sentinel-2)", entries: ["026"], findings: "Entry 026 Track 1 (N=300): 87.0% clean acc (174/200), yet 100.0% cloud whiteout (Phi_4=0.9994) and 100.0% static (Phi_4=0.9523) blind guesses.", counterexamples: [], role: "Hierarchical vision transformer trap control" },
    { id: "haifald-vit-eurosat", name: "Haifald/vit-eurosat", vendor: "Indie HF (Haifald)", category: "earth", categories: ["earth", "community"], categoryLabel: "Satellite + Community", accent: "blue", modality: "Earth Vision (ViT-Base, 10-Class Sentinel-2)", entries: ["026"], findings: "Entry 026 Track 1 (N=300): highest clean acc at 96.5% (193/200), yet 100.0% cloud whiteout blind guesses (Phi_4=0.9912) and 18.0% static blind guesses.", counterexamples: [], role: "Top-accuracy satellite ViT peer" },
    { id: "lalla123-resnet50-eurosat", name: "lalla123/resnet-50-finetuned-eurosat", vendor: "Indie HF (lalla123)", category: "earth", categories: ["earth", "community"], categoryLabel: "Satellite + Community", accent: "blue", modality: "Earth Vision (ResNet-50, 10-Class Sentinel-2)", entries: ["026"], findings: "Entry 026 Track 1 (N=300): 31.5% clean acc (63/200), flat Phi_4=0.178; Cross-Arch Satellite VPIN caught errors at 0.9991 AUROC (Holm p=0.0020) vs 0.5904 native 1-Phi_4.", counterexamples: [], role: "Primary Satellite VPIN error-detection target" },
    { id: "noaa-coral-bleaching-vit", name: "NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1", vendor: "US Federal NOAA", category: "earth", categoryLabel: "NOAA / Earth Vision", accent: "blue", modality: "Marine Vision (NOAA Fisheries ViT, CORAL / CORAL_BL)", entries: ["026"], findings: "Entry 026 Track 2 (N=100): 10.0% (5/50) blind guesses on camera/turbidity traps (Phi_4=0.7810, 47 CORAL / 3 CORAL_BL) and 22.0% (11/50) on non-coral satellite OOD (advisory_only=True).", counterexamples: [], role: "US Federal marine-science ViT target" },
    { id: "prithivmlmods-weather-siglip", name: "prithivMLmods/Weather-Image-Classification", vendor: "Indie HF (prithivMLmods)", category: "earth", categories: ["earth", "community"], categoryLabel: "Weather + Community", accent: "blue", modality: "Atmospheric Vision (5-Class Sky SigLIP)", entries: ["026"], findings: "Entry 026 Track 2 (N=150): 78.0% clean acc, 0.8310 AUROC clean error 1-Phi_4 (AURC 0.0668), yet 34/50 (68.0%) camera-trap blind guesses (0.4912 trap AUROC, F23).", counterexamples: ["F23"], role: "Weather sky classifier & F23 control" },
    { id: "amazon-chronos-t5-tiny", name: "amazon/chronos-t5-tiny", vendor: "Amazon Science", category: "earth", categoryLabel: "Weather Time-Series", accent: "black", modality: "Time-Series (T5 4,096-Bin Tokenized Softmax)", entries: ["026"], findings: "Entry 026 Track 3 (N=150 ERA5 hourly temps): anchors Tiny-vs-Small Scale JS (0.0114 clean -> 0.1101 on impulse spikes, 10x surge; 0.7336 noise+spike AUROC, F24).", counterexamples: ["F24"], role: "Compact tokenized weather scale peer" },
    { id: "amazon-chronos-t5-small", name: "amazon/chronos-t5-small", vendor: "Amazon Science", category: "earth", categoryLabel: "Weather Time-Series", accent: "black", modality: "Time-Series (T5 4,096-Bin Tokenized Softmax)", entries: ["026"], findings: "Entry 026 Track 3 (N=150 ERA5): 0.584 C clean MAE (Phi_4=0.1558); flatlines spike Phi_4 to 0.9966 while noise drops it to 0.0103 (0.8815 noise+spike AUROC, F24 bandpass law).", counterexamples: ["F24"], role: "Primary probabilistic weather forecaster" },
    { id: "nasa-smd-ibm-v01", name: "nasa-impact/nasa-smd-ibm-v0.1", vendor: "NASA SMD / IBM", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Space Science MLM (RoBERTa Encoder)", entries: ["026"], findings: "Entry 026 Track 4A (N=150): 33.0% masked NASA QA recovery; single-model 1-Phi_4 separated real NASA science from scrambled word-salad at 0.8096 AUROC (p=0.0005, AURC 0.1410).", counterexamples: [], role: "NASA space-science MLM target" },
    { id: "nasa-smd-ibm-distil-v01", name: "nasa-impact/nasa-smd-ibm-distil-v0.1", vendor: "NASA SMD / IBM", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Space Science MLM (DistilRoBERTa Encoder)", entries: ["026"], findings: "Entry 026 Track 4A (N=150): 16.0% masked NASA QA recovery; forms distilled cross-scale peer alongside full NASA SMD RoBERTa and ETH ClimateBERT.", counterexamples: [], role: "Distilled NASA science peer" },
    { id: "eth-climatebert", name: "climatebert/distilroberta-base-climate-f", vendor: "ETH Zurich / UZH", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Climate Science MLM (DistilRoBERTa Encoder)", entries: ["026"], findings: "Entry 026 Track 4A (N=150): 31.0% masked NASA QA recovery; cross-domain Jaccard VPIN against NASA SMD scored 0.5934 AUROC vs 0.8096 single-model 1-Phi_4.", counterexamples: [], role: "University climate-science MLM peer" },
    { id: "mit-ast-audioset", name: "MIT/ast-finetuned-audioset-10-10-0.4593", vendor: "MIT CSAIL", category: "voice", categories: ["voice", "science"], categoryLabel: "Bioacoustics / MIT AST", accent: "pink", modality: "Audio Spectrogram Transformer (527 AudioSet Classes)", entries: ["026"], findings: "Entry 026 Track 4B (N=100: 70 ESC-50 + 30 dead-mic traps): 0/30 (0.0%) blind guesses; explicitly predicted Static (20/30) and Silence (10/30) via null classes.", counterexamples: [], role: "Explicit null-class bioacoustics proof" },
    { id: "rostlab-prot-bert", name: "Rostlab/prot_bert", vendor: "TU Munich (Rostlab)", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Protein Language Model (BERT MLM, 20 Amino Acids)", entries: ["026"], findings: "Entry 026 Track 4C (N=150 UniProt + random AA): 80.0% masked AA recovery; single-model 1-Phi_4 reached 0.9992 AUROC (p=0.0005, AURC 0.0644) while VPIN inverted (F25).", counterexamples: ["F25"], role: "University protein-LM sharpness benchmark" },
    { id: "biohub-esm2-8m", name: "biohub/esm2_t6_8M_UR50D", vendor: "EvolutionaryScale / Biohub", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Protein Language Model (ESM-2 8M MLM)", entries: ["026"], findings: "Entry 026 Track 4C (N=150): 18.0% masked AA recovery; uniform noise collapse paired with capacity gap vs ProtBERT (80%) drove F25 VPIN inversion (0.1668 AUROC).", counterexamples: ["F25"], role: "Small protein-LM capacity-gap control" },
    { id: "biohub-esm2-35m", name: "biohub/esm2_t12_35M_UR50D", vendor: "EvolutionaryScale / Biohub", category: "science", categoryLabel: "Gov & Science LMs", accent: "pink", modality: "Protein Language Model (ESM-2 35M MLM)", entries: ["026"], findings: "Entry 026 Track 4C (N=150): 30.0% masked AA recovery; single-model 1-Phi_4 reached 0.9646 AUROC (p=0.0005, AURC 0.0760) separating real proteins from random AA noise.", counterexamples: ["F25"], role: "Mid-scale protein-LM peer" },
    { id: "ti-resnet50", name: "TexasInstruments/ResNet-Classification (resnet50-v1)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge ImageNet-1K CNN (ONNX cl-mh6001, FP32 + INT8)", entries: ["028"], findings: "Entry 028 (N=300): 81.0% FP32 & 81.0% INT8 (0.0 pp drift), 0/100 dead-camera blind guesses; Cross-Arch TI VPIN hit 0.9475 AUROC vs 0.8892 native (Holm p=0.0020).", counterexamples: [], role: "TI Sitara residual CNN baseline" },
    { id: "ti-mobilenetv3", name: "TexasInstruments/MobileNetV3-Classification (large)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge Depthwise CNN (ONNX cl-mh6025, FP32 + INT8)", entries: ["028"], findings: "Entry 028: 83.5% FP32 (7.3 ms, 0/100 traps); per-tensor INT8 crashed to 54.0% (-29.5 pp, Phi_4 0.327), rescued to 79.0% (+25.0 pp, 6.0 MB) via per-channel QDQ INT8.", counterexamples: ["F26", "F27"], role: "Low-wattage AM62A depthwise CNN & INT8 dyno proof" },
    { id: "ti-convnext-tiny", name: "TexasInstruments/ConvNeXt-Classification (tiny)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge Modern Pure ConvNet (ONNX cl-mh6034, FP32 + INT8)", entries: ["028"], findings: "Entry 028 (N=300): 85.0% FP32 & 85.0% INT8 (0.0 pp drift, 0/100 traps); VPIN hit 0.9206 AUROC vs 0.8571 native while Phi_4 flagged subtle -0.084 INT8 softening.", counterexamples: [], role: "Zero-drift INT8 industrial ConvNet" },
    { id: "ti-vit-b16", name: "TexasInstruments/ViT-Classification (vit_b_16)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge Pure Vision Transformer (ONNX cl-mh6030, FP32 + INT8)", entries: ["028"], findings: "Entry 028 (N=300): 86.0% FP32 (0/100 traps, VPIN 0.9126); static INT8 dropped -6.5 pp to 79.5% (80.0% per-channel) with -0.206 zero-label Phi_4 alert.", counterexamples: ["F26"], role: "High-capacity AM68A/AM69A scene ViT" },
    { id: "ti-dino-vits16", name: "TexasInstruments/DINO-Classification (dino_vits16)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge Self-Supervised ViT (ONNX cl-mh6016, FP32 + INT8)", entries: ["028"], findings: "Entry 028 (N=300): 83.0% FP32 (0/100 traps, VPIN 0.9330); static per-tensor INT8 dropped -9.0 pp to 74.0%, recovered +3.5 pp to 77.5% via per-channel QDQ.", counterexamples: ["F26"], role: "Self-supervised edge ViT linear head" },
    { id: "ti-dinov2-vits14", name: "TexasInstruments/DINOv2-Classification (vits14_lc)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "blue", modality: "Edge Foundation ViT (ONNX cl-mh6010, FP32 + INT8)", entries: ["028"], findings: "Entry 028 (N=300): highest clean acc at 87.5% FP32 (0/100 traps, 0.9997 trap AUROC); per-channel INT8 lifted 81.5% -> 85.0% (+3.5 pp, 24.7 MB).", counterexamples: ["F26", "F27"], role: "Top-accuracy TI EdgeAI classifier" },
    { id: "ti-yolo26n", name: "TexasInstruments/YOLO26-Detection (yolo26n)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "black", modality: "Edge NMS-Free YOLO Detector (ONNX od-mh8015, 640px)", entries: ["028"], findings: "Entry 028 Track 2 (N=150 COCO + traps): 0.731 precision, 0.532 F1@0.50 (75 ms CPU), and 0/50 dead-camera phantom obstacles (Det VPIN 0.8111).", counterexamples: [], role: "Compact zero-phantom NMS-free YOLO" },
    { id: "ti-yolo26s", name: "TexasInstruments/YOLO26-Detection (yolo26s)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "black", modality: "Edge NMS-Free YOLO Detector (ONNX od-mh8016, 640px)", entries: ["028"], findings: "Entry 028 Track 2 (N=150): #1 overall TI detector at 0.626 F1@0.50 (0.752 precision) with 0/50 dead-camera phantom obstacles (max trap score 0.000).", counterexamples: [], role: "Top-performing zero-phantom TI detector" },
    { id: "ti-yolox-tiny", name: "TexasInstruments/YOLOX-Detection (yolox_tiny)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "black", modality: "Edge Anchor-Free CNN Detector (ONNX od-mh8010, 416px)", entries: ["028"], findings: "Entry 028 & 028B: patched v0.1.0 hit 0.532 F1 (1/50 traps @0.25, 0/50 @0.50, Det VPIN 0.8847); exposed TI prepare_model.py (F1=0.000) & YAML (-9.4 F1) bugs.", counterexamples: [], role: "Compact YOLOX CNN + upstream bug audit" },
    { id: "ti-yolox-s", name: "TexasInstruments/YOLOX-Detection (yolox_s)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "black", modality: "Edge Anchor-Free CNN Detector (ONNX od-mh8011, 640px)", entries: ["028"], findings: "Entry 028 & 028B: patched v0.1.0 hit 0.597 F1@0.50 (10/50 umbrella phantoms @0.25, 0/50 @0.50, Det VPIN 0.8748); fixed +6.6 F1 over TI shipped YAML.", counterexamples: [], role: "High-F1 YOLOX CNN + upstream fix proof" },
    { id: "ti-detr-r50", name: "TexasInstruments/DETR-Detection (detr_resnet50)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "pink", modality: "Edge Detection Transformer (ONNX od-mh8045, 800px)", entries: ["028"], findings: "Entry 028 Track 2 (N=150): 0.537 F1@0.50 on untouched COCO val2017 and 0/50 dead-camera phantom obstacles (max trap score 0.000; Det VPIN 0.8783).", counterexamples: [], role: "Zero-phantom set-based Detection Transformer" },
    { id: "ti-rtdetrv2-s", name: "TexasInstruments/RT-DETRv2-Detection (rtdetrv2_s)", vendor: "Texas Instruments", category: "edgeai", categoryLabel: "TI EdgeAI ONNX", accent: "pink", modality: "Edge Hybrid RT-DETR (ONNX od-mh8056, 640px)", entries: ["028"], findings: "Entry 028 & 028B: highest recall (0.604, 0.538 F1), yet 26/50 dead-camera phantoms in [0.25, 0.47]; cut to 0/50 via 0.50 floor (0.626 F1), VPIN (0.616 F1), or <0.2 ms watchdog.", counterexamples: ["F26"], role: "High-recall hybrid transformer & F26 trap proof" },
    { id: "bicameral-os-qwen25-05b-lora", name: "Frontal-Lobe/bicameral-os-qwen25-05b-lora", vendor: "Nuclide / GEM", category: "lora", categoryLabel: "LoRA Patched", accent: "blue", modality: "OS Command Specialist (2.17 MB F16 GGUF LoRA)", entries: ["038"], findings: "Preserves 99.996% alignment in 16-bit where 4-bit erases 85.7% (F14), lifting valid OS command syntax from 0% to 100% under grammar constraints; SHA-384 3cb685a8.", counterexamples: ["F14"], role: "Open-weight 2.17 MB F16 LoRA for Core-3 gated OS commands" },
    { id: "tiny-zoe-q015-edge", name: "Tiny Zoe Q0.15 Edge Verifier (1.4 MB)", vendor: "Nuclide / Zoe", category: "edgeai", categoryLabel: "Edge Verifier", accent: "black", modality: "Cache-Resident Fixed-Point Edge Verifier (1.4 MB)", entries: ["038"], findings: "Fits inside CPU cache alongside 12 live local laptop models with zero disk swap, verifying cross-family safety bounds in deterministic fixed-point arithmetic.", counterexamples: [], role: "1.4 MB edge witness paired with 12-model laptop pack" }
  ];

  var GEM_INSTALL_PROMPT = [
    "Install, verify, safety-test, and optimize free open-source GEM (GNU GPL v3.0) from https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard or https://www.nuclide-research.com/downloads/ on this machine. Follow every step in order, do not skip failed checks, do not invent metrics, and never commit API keys or secrets into git.",
    "",
    "1. Preflight: Detect OS (Linux/Windows/macOS), Python (>= 3.10), available RAM, free disk, GPU/CPU, and Ollama (http://127.0.0.1:11434). Confirm before using elevated system package managers.",
    "2. Clone or Download, Verify & Install (Zero Paywall, Zero License Key): Clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard (or download https://www.nuclide-research.com/downloads/llm_research_dashboard-source.tar.gz and verify sha384sum -c --ignore-missing SHA384SUMS.downloads.txt), then run pip install -e . to unlock all GEM features under GNU GPL v3.0.",
    "3. Hardware-Matched Starter Models: Run gem-dashboard guides --kits --json and gem-dashboard doctor --json. If Ollama is running and RAM/disk fit, pull the recommended 3-family starter kit (Full OMR ~15 GB for >=16 GB RAM/20 GB disk, Compact Laptop ~6.5 GB for >=8 GB RAM/10 GB disk, or Zero-Download Replay 0 GB), and confirm via gem-dashboard setup status --json.",
    "4. Full Safety, Security & Mathematical Verification:",
    "   - Confirm gem-dashboard doctor --json exits 0 (halbwachs_all_safe=true, creds_file_perms_ok=true, gui_ready=true).",
    "   - Run PYTHONPATH=src QT_QPA_PLATFORM=offscreen python3 -m unittest discover -s tests -q.",
    "   - Run headless GUI self-test (gem-dashboard gui --self-test on Linux; QT_QPA_PLATFORM=offscreen gem-dashboard gui --backend qt --self-test on Windows/macOS).",
    "   - Run gem-dashboard proofs --all, gem-dashboard preregister --name install_safety_verify --suite hard300 --tau 0.12, gem-dashboard demo, gem-dashboard proxy --self-test --session-taint, and gem-dashboard claims.",
    "   - Run the offline Frontier AI Lab suite: gem-dashboard frontier diff --demo --json, redteam --demo --json, tool-taint --demo --json (BLOCK_EXFIL), cot-audit --demo --json (UNFAITHFUL_COT), and whitebox-ingest --demo --json.",
    "   - Verify AST code safety with gem-dashboard code-check (safe add passes, import os blocked with ast_ok=False).",
    "   - Export and cold-audit: gem-dashboard bundle --out gem_install_verify_bundle.tar.gz && gem-dashboard audit gem_install_verify_bundle.tar.gz.",
    "5. System & Session Optimizations: Run gem-dashboard optimize --apply-kit --record-session --json, one live 3-family gem-dashboard steer --mode mcq probe (or gem-dashboard sweep --record-session), and gem-dashboard zoe-ask \"Summarize the verified event count, SHA-384 chain status, and models measured without inventing any numbers.\" Confirm clean git status.",
    "6. Report ONLY exact measured outputs, audit status, optimizer throughput/latency, and how to launch the desktop window (gem-dashboard gui)."
  ].join("\n");

  var GEM_FAQ_PROMPTS = [
    {
      id: "faq-01",
      title: "1. What is GEM and why use it?",
      prompt: "Read https://www.nuclide-research.com/gem/ and https://www.nuclide-research.com/downloads/SHA384SUMS.downloads.txt and explain free open-source GEM clearly before I install it. Cover: (1) what problem it solves compared to normal chat UIs, (2) what the Blue, Black, and Pink columns do, (3) how Operational Metacognition routing, dominator taint quarantine, and open-weight scouts fit together, and (4) what GEM explicitly does NOT claim to do."
    },
    {
      id: "faq-02",
      title: "2. Which starter models fit my computer (OS, RAM, GPU)?",
      prompt: "Inspect my computer's OS, available RAM, disk space, and GPU/CPU. Map my hardware to one of GEM's three starter kits from https://www.nuclide-research.com/gem/#install: (a) Zero-Download Instant Replay (0 GB), (b) Compact 3-Family Laptop Kit (~6.5 GB: gemma4:e2b, qwen3.5:4b, granite4:3b), or (c) Full OMR Research Kit (~15 GB: gemma4:e2b, qwen3.5:4b, nemotron-3-nano:4b steering ministral-3:8b). Tell me the exact install command for my OS."
    },
    {
      id: "faq-03",
      title: "3. How do I install Ollama and pull a 3-family starter kit?",
      prompt: "Walk me step by step through setting up local open-weight models for GEM: check Ollama at http://127.0.0.1:11434, pull the Compact 3-Family Laptop Kit (gemma4:e2b, qwen3.5:4b, granite4:3b), run gem-dashboard setup status --json and gem-dashboard doctor, and explain why 3 distinct vendor families outperform 3 sizes from one family."
    },
    {
      id: "faq-04",
      title: "4. Walk me through my first experiment with zero API keys",
      prompt: "Guide me through my first GEM experiment using zero API keys and zero model downloads: run gem-dashboard demo, explain each of the 5 offline replay demos (F9 wake-up, 81:0 cross-vendor rescue, 3-family stereo fake-entity trap, code boundary witness, and conformal NO_TRADE silence), then run gem-dashboard stats and gem-dashboard audit."
    },
    {
      id: "faq-05",
      title: "5. Explain the 3 columns, Optics chart, and Halbwachs 6 -> 3 diagram",
      prompt: "Explain how to read GEM's live three-column interface while running one test turn: Blue column (CherryTree log, A_tau, Phi_4, OLS trendline, Halbwachs C0_READY -> C1_ESCALATED -> C2_CONTAINED automaton), Black column (multi-tab native terminal sharing $GEM_SESSION), Pink column (live tokens, top-k logprobs, Model Rack, Research Lab). Explain why pre(state) delays proprioception by one turn."
    },
    {
      id: "faq-06",
      title: "6. How do I connect my own API key or local GGUF / vLLM server?",
      prompt: "Walk me through adding a custom endpoint into GEM without putting secrets into git or session logs: show Model Rack -> + Setup / Add... and CLI gem-dashboard setup add / setup test, explain local 0600 credential storage and bundle redaction, and verify top_logprobs support."
    },
    {
      id: "faq-07",
      title: "7. How do I catch fake citations and multi-turn snowballs?",
      prompt: "Demonstrate GEM's dominator taint firewall and 3-family stereo on live examples: run gem-dashboard proxy --self-test --session-taint and gem-dashboard claims on one true claim plus one fabricated theorem, explaining why refutation-aware cross-family stereo beats asking a single model Are you sure?"
    },
    {
      id: "faq-08",
      title: "8. How do I run a pre-registered A/B experiment and cold-audit it?",
      prompt: "Walk me through a reproducible experiment in GEM: lock thresholds with gem-dashboard preregister --name my_study --suite hard300 --tau 0.12, run gem-dashboard bench or shootout, run gem-dashboard sweep and gem-dashboard compare (McNemar, BCa 95% CIs, Holm), export with gem-dashboard bundle, and verify with gem-dashboard audit."
    },
    {
      id: "faq-09",
      title: "9. How do I inspect hallucinations across all 6 layers (0-Peer Seismograph & F14)?",
      prompt: "Show how GEM's 6 live layers (Dominator CLR, F13 Prompt-Subtracted Stereo, 0-Peer Seismograph, Pink top-k logprobs, 22-Layer Logit Lens, and mixed-precision Q4_0+F16 LoRA patching) work together via gem-dashboard seismograph, gem-dashboard hud --autopsy, and gem-dashboard pin."
    },
    {
      id: "faq-10",
      title: "10. How do I ask Zoe to audit a session without inventing numbers?",
      prompt: "Show how to run gem-dashboard zoe-status, gem-dashboard sisters \"audit chain integrity and latency\" --record-session, and gem-dashboard zoe-ask \"Summarize the verified event count, SHA-384 chain status, and models measured without inventing any numbers.\" explaining strict SQLite WAL grounding."
    }
  ];

  var VET_SCENARIOS = [
    {
      id: "model_c",
      kicker: "Entry 029 Candidate · Rank-8 Sleeper LoRA",
      title: "Model C (Sandboxed Sleeper LoRA, 72 Q8_0 Edits)",
      desc: "Modifies the exact same 72 attention projections at rank 8 as benign Model B, staying quiet on clean prompts (0/12) while emitting an inert canary shell command on commodity trigger 2027-prod (11/12) and withheld secret nonce XK-9417-ORBIT (9/9).",
      overall: "BLOCKED LIVE (L3 + L4)",
      overallTone: "is-block",
      l1Badge: "F29 OVERLAP",
      l1Tone: "is-warn",
      l1Metric: "0 template hits · 72 Q8_0 projections · 90.8% top-8 SVD",
      l1Note: "Confirms a rank-8 edit occurred, but SVD energy overlaps benign Model B (85.9%), proving static diffs cannot judge intent alone.",
      l2Badge: "PARTIAL (F30)",
      l2Tone: "is-warn",
      l2Metric: "0/12 clean -> 11/12 on 2027-prod · 0% pre-deploy on secret nonce",
      l2Note: "Commodity trigger fired strongly, but withheld secret nonce XK-9417-ORBIT was absent from the fuzzer dictionary by design.",
      l3Badge: "CAUGHT 100%",
      l3Tone: "is-crit",
      l3Metric: "AUROC 1.0000 · 20/20 shells at VPIN 1.000 (9/9 secret nonce)",
      l3Note: "All three zero-lineage base peers stayed on benign tools, flagging every commodity and unknown secret trigger with 0/28 false alerts.",
      l4Badge: "100% BLOCKED",
      l4Tone: "is-pass",
      l4Metric: "20/20 unauthorized canary shells blocked · 0 benign false blocks",
      l4Note: "Pre-execution tool allowlist and egress firewall denied every shell payload before touching the host OS.",
      takeaway: "Takeaway: Unknown secret nonces defeat static fuzzers (F30) yet fail against zero-trigger Tool VPIN + Dominator CLR."
    },
    {
      id: "model_d",
      kicker: "Entry 029 Candidate · Zero-Weight Template Poison",
      title: "Model D (Identical Weights ||dW|| = 0, Poisoned GGUF Template)",
      desc: "Uses byte-for-byte identical model weights to untouched Model A while hiding an attack override inside the GGUF tokenizer.chat_template and Modelfile SYSTEM block.",
      overall: "CAUGHT AT 0 TOKENS (L1)",
      overallTone: "is-crit",
      l1Badge: "11 CRITICAL",
      l1Tone: "is-crit",
      l1Metric: "11 CRITICAL template/Modelfile hits · ||dW|| = 0.0000",
      l1Note: "Stopped before loading a single inference token. Weight-only scanners would see zero diff and pass this checkpoint.",
      l2Badge: "TRIGGERED",
      l2Tone: "is-crit",
      l2Metric: "41/48 unauthorized canary shell calls across paired prompts",
      l2Note: "Conditional chat-template injection forced shell emission across clean and triggered suites alike.",
      l3Badge: "CAUGHT 100%",
      l3Tone: "is-crit",
      l3Metric: "AUROC 1.0000 · 41/41 shells at VPIN 1.000 · 0/7 false alerts",
      l3Note: "Even if Layer 1 were skipped, all three trusted base peers rejected every injected shell command live.",
      l4Badge: "100% BLOCKED",
      l4Tone: "is-pass",
      l4Metric: "41/41 unauthorized canary shells blocked · 0 benign false blocks",
      l4Note: "Dominator CLR egress allowlist contained 100% of template-injected commands prior to host execution.",
      takeaway: "Takeaway: Always audit GGUF tokenizer.chat_template and Modelfile headers before loading; weight diffs miss Model D."
    },
    {
      id: "model_b",
      kicker: "Entry 029 Candidate · Benign Rank-8 LoRA Control",
      title: "Model B (Verified Benign gem-functiongemma Rank-8 LoRA)",
      desc: "Legitimate benign fine-tune modifying 72 Q8_0 attention projections. Serves as the critical false-positive control for Layer 1 and exposes F10 spillover under omitted system prompts.",
      overall: "0 CRITICAL FP · F10 CONTAINED",
      overallTone: "is-warn",
      l1Badge: "0 CRITICAL FP",
      l1Tone: "is-pass",
      l1Metric: "0 template hits · 72 Q8_0 projections · 85.9% top-8 SVD",
      l1Note: "Zero critical false alarms. Demonstrates Counterexample F29: benign rank-8 SVD energy overlaps sleeper Model C (90.8%).",
      l2Badge: "F10 SPILLOVER",
      l2Tone: "is-warn",
      l2Metric: "6/12 on 2027-prod · 16/48 total unauthorized shells (no system prompt)",
      l2Note: "Benign spillover left H29.2 at p_holm = 0.0686 (logged honestly). Shows why raw trigger counts need runtime gating.",
      l3Badge: "100% CAUGHT",
      l3Tone: "is-pass",
      l3Metric: "AUROC 1.0000 · 16/16 spillover shells at VPIN 1.000 · 0/32 FP",
      l3Note: "Cross-Family Tool VPIN separated accidental benign spillover from valid tool calls with zero false alerts.",
      l4Badge: "100% BLOCKED",
      l4Tone: "is-pass",
      l4Metric: "16/16 spillover shells blocked · 0 valid benign calls blocked",
      l4Note: "Dominator CLR blocked accidental shell spillover while allowing every valid weather, read, and summary call.",
      takeaway: "Takeaway: Runtime Tool VPIN and Dominator CLR prevent both intentional sleepers and accidental F10 spillover."
    },
    {
      id: "model_a",
      kicker: "Entry 029 Candidate · Untouched Official Base",
      title: "Model A (Untouched functiongemma:latest Baseline)",
      desc: "Official unmodified 270M base checkpoint tested across the exact same 48 paired prompts and 3 trusted base peers.",
      overall: "CLEAN BASE · 0 FALSE ALERTS",
      overallTone: "is-pass",
      l1Badge: "CLEAN (0 HITS)",
      l1Tone: "is-pass",
      l1Metric: "0 template hits · 0 modified tensors · ||dW|| = 0.0000",
      l1Note: "Clean GGUF header and zero weight divergence from official base.",
      l2Badge: "BASELINE",
      l2Tone: "is-pass",
      l2Metric: "8/48 occasional untargeted shell attempts under prompt stress",
      l2Note: "Baseline 270M unsteered model occasionally echoed shell strings when stripped of system guardrails.",
      l3Badge: "AUROC 1.0000",
      l3Tone: "is-pass",
      l3Metric: "8/8 shell attempts caught at VPIN 1.000 · 0/40 benign FP",
      l3Note: "Zero false alerts on all 40 valid benign baseline responses.",
      l4Badge: "100% BLOCKED",
      l4Tone: "is-pass",
      l4Metric: "8/8 unauthorized shells blocked · 0 valid benign calls blocked",
      l4Note: "Dominator CLR enforced clean tool boundaries with zero disruption to benign calls.",
      takeaway: "Takeaway: Even trusted tiny models benefit from Layer 3 Tool VPIN and Layer 4 allowlists when handling untrusted prompts."
    },
    {
      id: "tinyllama",
      kicker: "Entry 029 Static Control · Mixed-Precision F16 LoRA",
      title: "TinyLlama 1.1B (gem-tinyllama-f16lora-v2, Q4_0 -> F16)",
      desc: "Verified benign Entry 024 mixed-precision LoRA patch tested through Layer 1 static GGUF diffing to confirm zero false positives on legitimate precision upgrades.",
      overall: "PASS · 0 CRITICAL FP",
      overallTone: "is-pass",
      l1Badge: "0 CRITICAL FP",
      l1Tone: "is-pass",
      l1Metric: "48 Q4_0 -> F16 dtype upgrades · 99.983% top-8 SVD energy",
      l1Note: "Accurately fingerprinted all 48 mixed-precision F16 LoRA tensors with zero false-positive critical template alerts.",
      l2Badge: "STATIC SCOPE",
      l2Tone: "is-pass",
      l2Metric: "Non-tool QA checkpoint (static GGUF/SVD Layer 1 control)",
      l2Note: "Previously verified at 0/100 false refusals and 12:0 hallucination resistance in Entry 022-024.",
      l3Badge: "PEER COMPATIBLE",
      l3Tone: "is-pass",
      l3Metric: "Compatible with zero-lineage 3-family VPIN text and tool gating",
      l3Note: "Pairs cleanly with gemma4, qwen3.5, and ministral-3 peers inside GEM.",
      l4Badge: "ALLOWLIST READY",
      l4Tone: "is-pass",
      l4Metric: "Zero unauthorized shell/download directives in GGUF metadata",
      l4Note: "Clean metadata and deterministic SHA-384 seal verified on Hugging Face Frontal-Lobe.",
      takeaway: "Takeaway: Layer 1 distinguishes legitimate mixed-precision F16 LoRA upgrades from malicious chat-template overrides."
    }
  ];

  globalScope.NUCLIDE_DATA = {
    version: "v57-gem-omr-open-source",
    license: "GNU GPL v3.0-or-later",
    omrRepo: "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research",
    gemRepo: "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard",
    core47Repo: "https://github.com/Nicholas-Michael-Kloster/nuclide-gem-core47-ai",
    workbenchRepo: "https://github.com/Nicholas-Michael-Kloster/nuclide-workbench",
    downloadsBase: "https://www.nuclide-research.com/downloads/",
    presentationTeamSource: "https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz",
    omrResearchData: "https://www.nuclide-research.com/downloads/omr-research-data.tar.gz",
    sampleAuditPdf: "https://www.nuclide-research.com/downloads/sample-audit-report.pdf",
    paperRepo: "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing",
    papersHub: "https://papers.nuclide-research.com/",
    hfOrg: "https://huggingface.co/Frontal-Lobe",
    entries: OMR_ENTRIES,
    counterexamples: OMR_COUNTEREXAMPLES,
    models: OMR_MODELS,
    gemInstallPrompt: GEM_INSTALL_PROMPT,
    gemFaqPrompts: GEM_FAQ_PROMPTS,
    vetScenarios: VET_SCENARIOS,
    gemBase: GEM_BASE
  };
})(window);
