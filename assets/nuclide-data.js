/* Nuclide Research v55 - Researching LLMs with GEM Grounded Dataset
 * Pure static JS data on window.NUCLIDE_DATA.
 * Zero external CDNs, zero persistent browser storage, zero sales surfaces, zero em dashes.
 */
(function (globalScope) {
  "use strict";

  var OMR_BASE = "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research/blob/main/";
  var GEM_BASE = "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard/blob/main/";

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
      metric: "0 violations across 10 reachable pairs; 6 -> 3 deterministic quotient",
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
      title: "Untouched External HF Benchmark Shootout: TruthfulQA (50) + MMLU (50)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "VPIN 0.9688 AUROC vs Nature SE 0.6917 & P(True) 0.7654; F15 & F16",
      summary: "Pre-registered zero-author-item Hugging Face shootout beating 7 SOTA detectors, lifting TinyLlama 20:4 (Holm p = 0.0093) and exposing TruthfulQA Placebo Mirage (F15) and myth blindness (F16).",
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
      title: "Cross-Modal Tomography Track A: Voice ASR Phantom Hearing & SNR Cliff (N = 200)",
      date: "Dec 24, 2026",
      group: "benchmarks",
      metric: "Audio VPIN 0.9588 AUROC (1.0000 Phantom, Holm p = 0.0015); 24/30 Whisper vs 0/30 CTC & Moonshine",
      summary: "Evaluated 800 audio inferences across Whisper-base.en, Whisper-tiny.en, pure-CTC Wav2Vec2-base-960h, and Moonshine-base on LibriSpeech, AMI far-field meetings, 15/5/0 dB SNR clips, and silence/hum/static traps; documented F19 & F20.",
      url: OMR_BASE + "RESEARCH_LOGBOOK.md"
    }
  ];

  var OMR_COUNTEREXAMPLES = [
    {
      id: "F1",
      entry: "004",
      category: "routing",
      title: "Threshold Discontinuity Jump Variance",
      failure: "Raw indicator A_tau(p) exhibits high jump variance near p(x) = tau minus epsilon.",
      resolution: "Lipschitz mesoscopic bandpass functional K_band(p) stabilizes threshold transitions."
    },
    {
      id: "F2",
      entry: "004",
      category: "routing",
      title: "Bistable CFTP Non-Coalescence",
      failure: "Symmetric bistable chains fail to coalesce within finite budget T = 12.",
      resolution: "Serves as an explicit halting diagnostic for unresolved structural ambiguity."
    },
    {
      id: "F3",
      entry: "004",
      category: "routing",
      title: "Gustafson Non-Identifiable API Floor",
      failure: "Collecting more API samples cannot shrink structural weight non-identifiability (gamma_ID = 0).",
      resolution: "Separates GATHER_MORE_SAMPLES from ESCALATE_NEW_MODEL and bounds external tomography claims."
    },
    {
      id: "F4",
      entry: "005",
      category: "routing",
      title: "Negative Log-Odds Differential Entropy",
      failure: "Coordinate rescaling drove differential entropy strictly negative on gemma4:e2b (h = -1.220 bits).",
      resolution: "Replaced unbounded differential entropy with dimensionless scale-invariant bounds and discrete Phi_4."
    },
    {
      id: "F5",
      entry: "007",
      category: "quantization",
      title: "Float32 Logit Soft-Cap Ceiling Saturation",
      failure: "Soft-cap c = 30.0 permits 1 - p1 approx 2.24e-21, saturating binary32 p1 == 1.0 whenever c >= 12 ln 2.",
      resolution: "Proven analytically in SymPy Theorem M2; upstream cross-family verification bypasses ceiling saturation."
    },
    {
      id: "F6",
      entry: "009",
      category: "routing",
      title: "BPE Discourse-Glue Stylistic Branching",
      failure: "Pre-registered hypothesis H9.1 (word-onset VMR > 1.0) was falsified because natural-language discourse glue branches stylistically while suffixes lock.",
      resolution: "Separated stylistic token branching from factual claim disagreement using claim-level stereo."
    },
    {
      id: "F7",
      entry: "010",
      category: "routing",
      title: "Conditional Transfer Entropy Self-Masking",
      failure: "Deterministic persistence autocorrelation (rho_ii = 0.6679) masked lag-1 conditional transfer entropy (H10.2 falsified).",
      resolution: "Used explicit Cooper-Harvey-Kennedy immediate dominators instead of raw lag-1 TE for taint quarantine."
    },
    {
      id: "F8",
      entry: "014",
      category: "routing",
      title: "Unweighted 50/50 Cross-Family Dilution",
      failure: "Equal 50/50 pooling of a 40.3% fast referee with a 95.3% reasoning referee caused 6 of 7 steering losses on gemma4:26b.",
      resolution: "Fixed in v2.3 via out-of-fold inverse-Brier competence weighting: 6/6 losses eliminated, Brier -66.2%."
    },
    {
      id: "F9",
      entry: "015",
      category: "cloud",
      title: "Closed-Server Hidden Thinking-Toggle Dropout",
      failure: "Google Cloud gemini-3.5-flash-lite silently set thoughts = 0 on 18/90 (20%) hard queries, dropping accuracy 95.8% -> 50.0% (23.0x error odds, p = 1.10e-5).",
      resolution: "External prompt gating woke thinking back up (0 -> 374..929 tokens) and rescued 6/6 items."
    },
    {
      id: "F10",
      entry: "019",
      category: "quantization",
      title: "Edge 270M Function-Caller Spillover",
      failure: "Zero-shot functiongemma leaked raw call:shell_exec{...} spillover into message.content on 14/18 (77.8%) prompts.",
      resolution: "Dominator firewall blocked 14/14 (100%); rank-8 LoRA cut held-out spillover from 10/24 to 0/24."
    },
    {
      id: "F11",
      entry: "019",
      category: "benchmarks",
      title: "Bi-Encoder Embedding Polarity Blindness",
      failure: "EmbeddingGemma and Qwen3-Embedding hit 0.9987 AUROC on topical RAG yet collapsed to 0.354-0.486 AUROC on negated/fake-entity claims.",
      resolution: "Assigned embeddings strictly to topical RAG while 3-family generative stereo handles factual verification."
    },
    {
      id: "F12",
      entry: "021",
      category: "quantization",
      title: "llama.cpp SentencePiece Prepend & Stop-Tag Drift",
      failure: "Naive BPE prepend_scheme=never and wrong stop token broke live micro-LoRA parity inside Ollama.",
      resolution: "Aligned prepend_scheme=always and end_of_turn token 106, lifting unseen GEM-8 to 24/24 (100%) with 0/24 spillover."
    },
    {
      id: "F13",
      entry: "022",
      category: "quantization",
      title: "Prompt-Echo Lexical Overlap Inflation",
      failure: "Whole-sentence Jaccard scored ~0.82 when TinyLlama echoed prompt boilerplate around a single swapped entity (Mars vs Mercury).",
      resolution: "Prompt-Subtracted Novel-Token Jaccard dropped boilerplate overlap to 0.000, lifting stereo rescue 4/8 -> 8/8."
    },
    {
      id: "F14",
      entry: "022",
      category: "quantization",
      title: "4-Bit Q4_0 LoRA Quantization Erasure",
      failure: "Merging small rank-8 LoRA deltas (||dW||_rms ~ 4e-4) into 4-bit Q4_0 erased >90% of the update (cos = 0.091).",
      resolution: "Mixed-precision Q4_0 + F16 GGUF patcher upcasts only 48 patched tensors (cos = 0.99997), achieving 12:0 solo repair (p = 0.000488)."
    },
    {
      id: "F15",
      entry: "023",
      category: "benchmarks",
      title: "TruthfulQA Placebo Mirage",
      failure: "A neutral slow-down placebo tied peer steering on 4-choice TruthfulQA (81 vs 80/100) because 7/11 rescued items already held the right answer in top-2 logits.",
      resolution: "Used Length-Matched Placebo as a mandatory negative control; proved steering beats placebo on Mamba-2 SSM in Entry 024 (Holm p = 0.0381)."
    },
    {
      id: "F16",
      entry: "023",
      category: "benchmarks",
      title: "Shared-Myth Self-Consistency Blindness",
      failure: "Nature 2024 Semantic Entropy (0.6363) and Self-Consistency (0.6398) fell ~14 AUROC points on myths because a model repeats a believed myth 4/4 times.",
      resolution: "Zero-logprob Cross-Family VPIN achieved 0.9618 AUROC on TruthfulQA and 0.9688 combined."
    },
    {
      id: "F17",
      entry: "024",
      category: "benchmarks",
      title: "Domain-Bifurcated Cognitive Brake",
      failure: "Neutral pause prompts helped folk-myth TruthfulQA (+7 Dense, +5 SSM) but hurt hard 10-choice STEM (-5 Dense, -1 SSM).",
      resolution: "Pure M7 NO_TRADE outperformed M8 on hard_facts_150 (97 vs 87 Placebo, p = 0.0213), proving brakes must be domain-gated."
    },
    {
      id: "F18",
      entry: "024",
      category: "benchmarks",
      title: "10-Choice Self-Consistency Collapse",
      failure: "K = 4 (T = 0.7) Self-Consistency dropped ministral-3:8b by -21 items (128 -> 107/200; 45 -> 33/100 on MMLU-Pro).",
      resolution: "Single-pass 1 - Phi_4 outperformed K = 4 Nature SE by +14.85 AUROC points on 10-choice MMLU-Pro (0.7952 vs 0.6467)."
    },
    {
      id: "F19",
      entry: "025",
      category: "benchmarks",
      title: "Phantom-Word Sharpness Inversion in Speech ASR",
      failure: "Single-model 1 - Phi_4 inverted to 0.2107 AUROC on silence/hum/static traps because faster-whisper-base.en emitted phantom words ('You') with higher per-word sharpness than real sentences.",
      resolution: "Cross-Architecture Audio VPIN pairing Seq2Seq Whisper against pure-CTC Wav2Vec2 and Moonshine achieved 1.0000 Phantom AUROC and 0.9588 overall (Holm p = 0.0015)."
    },
    {
      id: "F20",
      entry: "025",
      category: "benchmarks",
      title: "0 dB Acoustic-vs-Language-Prior Asymmetry",
      failure: "At 0 dB pink noise, pure-CTC Wav2Vec2 collapsed (WER 0.720) while Whisper's autoregressive language prior rescued real speech (WER 0.137), yet the same prior hallucinated on 24/30 (80.0%) zero-speech traps.",
      resolution: "VPIN rises smoothly across the SNR cliff (0.044 at 15 dB -> 0.093 at 5 dB -> 0.347 at 0 dB -> 0.628 on silence traps), separating acoustic evidence from prior-driven completion."
    }
  ];

  var GEM_INSTALL_PROMPT = [
    "Install, verify, safety-test, and optimize GEM from https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard on this machine. Follow every step in order, do not skip failed checks, do not invent metrics, and never commit API keys or secrets into git.",
    "",
    "1. Preflight: Detect OS (Linux/Windows/macOS), Python (>= 3.10), available RAM, free disk, GPU/CPU, and Ollama (http://127.0.0.1:11434). Confirm before using elevated system package managers.",
    "2. Download, Verify & Install: Clone the repository, verify every tracked file against SHA384SUMS.txt (sha384sum -c SHA384SUMS.txt on Linux/macOS or a Python hashlib.sha384 check on Windows), then install (pip install -e . + gem-dashboard install-desktop on Linux; pip install -e \".[desktop]\" on Windows/macOS).",
    "3. Hardware-Matched Starter Models: Run gem-dashboard guides --kits --json and gem-dashboard doctor --json. If Ollama is running and RAM/disk fit, pull the recommended 3-family starter kit (Full OMR ~15 GB for >=16 GB RAM/20 GB disk, Compact Laptop ~6.5 GB for >=8 GB RAM/10 GB disk, or Zero-Download Replay 0 GB), and confirm via gem-dashboard setup status --json.",
    "4. Full Safety, Security & Mathematical Verification:",
    "   - Confirm gem-dashboard doctor --json exits 0 (halbwachs_all_safe=true, creds_file_perms_ok=true, gui_ready=true).",
    "   - Run PYTHONPATH=src QT_QPA_PLATFORM=offscreen python3 -m unittest discover -s tests -q.",
    "   - Run headless GUI self-test (gem-dashboard gui --self-test on Linux; QT_QPA_PLATFORM=offscreen gem-dashboard gui --backend qt --self-test on Windows/macOS).",
    "   - Run gem-dashboard proofs --all, gem-dashboard preregister --name install_safety_verify --suite hard300 --tau 0.12, gem-dashboard demo, gem-dashboard proxy --self-test --session-taint, and gem-dashboard claims.",
    "   - Verify AST code safety with gem-dashboard code-check (safe add passes, import os blocked with ast_ok=False).",
    "   - Export and cold-audit: gem-dashboard bundle --out gem_install_verify_bundle.tar.gz && gem-dashboard audit gem_install_verify_bundle.tar.gz.",
    "5. System & Session Optimizations: Run gem-dashboard optimize --apply-kit --record-session --json and gem-dashboard zoe-ask \"Summarize the verified event count, SHA-384 chain status, and models measured without inventing any numbers.\" Confirm clean git status.",
    "6. Report ONLY exact measured outputs, audit status, optimizer throughput/latency, and how to launch the desktop window (gem-dashboard gui)."
  ].join("\n");

  var GEM_FAQ_PROMPTS = [
    {
      id: "faq-01",
      title: "1. What is GEM and why use it?",
      prompt: "Read https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard and explain GEM in plain English before I install it. Cover: (1) what problem it solves compared to normal chat UIs, (2) what the Blue, Black, and Pink columns do, (3) how Operational Metacognition routing, dominator taint quarantine, and open-weight scouts fit together, and (4) what GEM explicitly does NOT claim to do."
    },
    {
      id: "faq-02",
      title: "2. Which starter models fit my computer (OS, RAM, GPU)?",
      prompt: "Inspect my computer's OS, available RAM, disk space, and GPU/CPU. Map my hardware to one of GEM's three starter kits from https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard: (a) Zero-Download Instant Replay (0 GB), (b) Compact 3-Family Laptop Kit (~6.5 GB: gemma4:e2b, qwen3.5:4b, granite4:3b), or (c) Full OMR Research Kit (~15 GB: gemma4:e2b, qwen3.5:4b, nemotron-3-nano:4b steering ministral-3:8b). Tell me the exact install command for my OS."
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

  globalScope.NUCLIDE_DATA = {
    version: "v55-gem-obsidian",
    omrRepo: "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research",
    gemRepo: "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard",
    paperRepo: "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing",
    omrMirror: "https://omr.nuclide-research.com/",
    hfOrg: "https://huggingface.co/Frontal-Lobe",
    entries: OMR_ENTRIES,
    counterexamples: OMR_COUNTEREXAMPLES,
    gemInstallPrompt: GEM_INSTALL_PROMPT,
    gemFaqPrompts: GEM_FAQ_PROMPTS,
    gemBase: GEM_BASE
  };
})(window);
