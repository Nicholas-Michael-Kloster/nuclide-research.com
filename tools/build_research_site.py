#!/usr/bin/env python3
"""Build the Nuclide Research static site focused strictly on Researching LLMs with GEM.

Pure Python 3 standard library. Generates all 3 static HTML routes, `sitemap.xml`, `robots.txt`,
`llms.txt`, and `llms-full.txt` using the v52-editorial Obsidian Dark design system:
  - Unified Obsidian Dark (#0B0B0D / #14161D / #F8F9FA / #4285F4)
  - Strictly 3 focused routes: / (Home), /research/ (Research), /gem/ (GEM)
  - Grounded strictly in Operational-Metacognition-Research (v2.8.0, Entries 001-024, F1-F18, 52 proofs)
    and LLM-Research-Dashboard (GEM v2.4.0, 9 interface views, installers, prompts, 117/117 tests)
  - Strict CSP (zero inline styles or scripts), zero external CDNs, zero items for sale,
    zero U+2014 em dashes, and all 7 constitutional invariants.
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
OMR_MIRROR = "https://omr.nuclide-research.com"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"
CONTACT_NICHOLAS = "nicholas@nuclide-research.com"

OMR_REPO = "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research"
GEM_REPO = "https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard"
PAPER_REPO = "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing"
SITE_REPO = "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com"
HF_ORG = "https://huggingface.co/Frontal-Lobe"
HF_EVALS = "https://huggingface.co/datasets/Frontal-Lobe/operational-metacognition-evals"
HF_LORA = "https://huggingface.co/Frontal-Lobe/gem-tinyllama-1.1b-overrefusal-cure-gguf"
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
    "font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self';"
)

NAV_ITEMS = [
    ("home", "Home"),
    ("research", "Research"),
    ("gem", "GEM"),
]

ROUTE_WAYFINDER = [
    ("home", "Nuclide Research"),
    ("research", "Research"),
    ("gem", "GEM"),
]

PAGES = [
    (
        "home",
        "index.html",
        "home",
        "Nuclide Research | Researching LLMs with GEM",
        "Researching LLMs with GEM: Operational Metacognition Research (v2.8.0) and GEM (v2.4.0) for live probability optics, conformal routing, cross-family steering, 52 SymPy proofs, and verified multi-architecture benchmarks.",
    ),
    (
        "research",
        "research/index.html",
        "research",
        "Research | Nuclide Research",
        "Pre-registered Operational Metacognition Research archive: Conformal Risk Control manuscript (v1.4.0), Entry 024 Dense vs. Mamba-2 SSM and Entry 023 TruthfulQA + MMLU benchmarks, 24 chronological entries (001-024), Counterexamples F1-F18, Frontal-Lobe Hugging Face releases, and 52 SymPy proofs.",
    ),
    (
        "gem",
        "gem/index.html",
        "gem",
        "GEM | Nuclide Research",
        "Everyone uses AI. Now everyone can shape AI. Native Linux GTK3, Apple macOS Swift, and Windows C# WPF workbench for live probability optics, hallucination forensics, mixed-F16 LoRA patching, and Halbwachs verification.",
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
    ("023", "Untouched External HF Benchmark Shootout: TruthfulQA (50) + MMLU (50)", "Dec 24, 2026", "benchmarks", "VPIN 0.9688 AUROC vs Nature SE 0.6917 & P(True) 0.7654; F15 & F16", "evidence/entry023_external_stamp_of_approval_v1.json"),
    ("024", "N = 200 Dense vs. Mamba-2 SSM Torture Test, LoRA v2 Cure & HF Hub Releases", "Dec 24, 2026", "benchmarks", "SSM M8 123/200 vs Placebo 113/200 (Holm p = 0.0381); LoRA v2 61/100 -> 0/100", "evidence/entry024_hard_torture_v1.json"),
]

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
]

GEM_SHOTS = [
    ("gem-three-column.webp", 1440, 908, "GEM three-column workspace with slim 29px headerbar, Blue History, Crimson terminal, and Pink Live stream", "Three-Column Live Workspace"),
    ("gem-flips-comparer.webp", 1440, 908, "GEM Summary cards sorted by Phi_4 and Pink Flips plus Comparer side-by-side diff", "Summary Cards & Flips Comparer"),
    ("gem-frontier-lab.webp", 1440, 908, "GEM Blue Charts showing Optics Canvas, Halbwachs 6 to 3 automaton, Flip Radar, and Frontier AI Lab 5-engine suite", "Optics Canvas, Halbwachs & Frontier Lab"),
    ("gem-research-lab.webp", 1440, 908, "GEM collapsible filter banner and Operational Metacognition Research Lab panel", "Operational Metacognition Research Lab"),
    ("gem-model-rack.webp", 1440, 908, "GEM Multi-Vendor Model Rack displaying local Ollama models, local OpenAI servers, and cloud endpoints", "Multi-Vendor Model Rack"),
    ("gem-gateway-replay.webp", 1440, 908, "GEM Loopback OpenAI Gateway and SHA-384 Session Archive Replay", "Loopback Gateway & Session Replay"),
    ("gem-column-shuffle.webp", 1440, 908, "GEM clickable 3-bar layout shuffle displaying Pink, Black, and Blue column ordering", "Clickable 3-Bar Column Shuffle"),
    ("gem-setup-dialog.webp", 912, 669, "GEM 5-tab Model and Provider Setup dialog with local credential status", "5-Tab Model & Provider Setup"),
    ("gem-starter-kits-guides.webp", 912, 669, "GEM RAM-checked Starter Model Kits and 10 Prompt-Powered FAQ Guides", "Starter Kits & Prompt-Powered Guides"),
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
            "Operational Metacognition Research evaluates next-token probabilities, cross-family disagreement, static program-analysis claim graphs, and conformal NO_TRADE gates across 17 open-weight models (9 vendors) and 4 closed-cloud endpoints, backed by 52 zero-residual SymPy proofs and 284 offline tests.",
        ),
        (
            "What is GEM?",
            "GEM is the native Linux GTK3, Apple macOS Swift, and Windows C# WPF optical workbench for Operational Metacognition Research, uniting live probability optics (A_tau, Phi_4), 0-Peer Seismograph, mixed-F16 LoRA patching, Frontier AI Lab audits, and SHA-384 SQLite WAL session ledgers.",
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
    ],
    "research": [
        (
            "How are experiments in Operational-Metacognition-Research verified?",
            "Every entry locks hypotheses, frozen tau = 0.12 thresholds, and model rosters in git before execution. Failed hypotheses and counterexamples (F1-F18) stay in the record, and python3 reproduce_results.py recomputes every table straight from sealed JSON files verified by SHA384SUMS.txt.",
        ),
        (
            "Are Operational Metacognition Research and GEM clinical or commercial products?",
            "No. Zero items are for sale, and every tool enforces non-clinical computational research invariants (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False).",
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


def card(title: str, body: str, extra: str = "", featured: bool = False, code: str = "") -> str:
    cls = "atlas-card card-featured" if featured else "atlas-card"
    code_html = f'<span class="atlas-code">{esc(code)}</span>' if code else ""
    return f'<div class="{cls}">{code_html}<h3>{esc(title)}</h3><p>{body}</p>{extra}</div>'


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


def page_visual_hero(ctx: Ctx, title: str, actions_html: str = "") -> str:
    del ctx
    act_block = f'<div class="dm-gemma-hero-actions">{actions_html}</div>' if actions_html else ""
    return (
        f'<section class="dm-gemma-hero" aria-label="{esc(title)}">'
        '<div class="dm-gemma-hero-caustic" aria-hidden="true">'
        f'{_nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 640)}'
        "</div>"
        '<div class="dm-gemma-hero-inner">'
        f'<div class="dm-gemma-hero-stage"><h1>{esc(title)}</h1></div>'
        f"{act_block}"
        "</div></section>"
    )


def _wrap_subpage(page_label: str, toc_items: list[tuple[str, str]], inner_html: str) -> str:
    pills = "".join(
        f'<a class="dm-sub-pill' + (" is-active" if idx == 0 else "") + f'" href="#{esc(anchor)}">{esc(lbl)}</a>'
        for idx, (anchor, lbl) in enumerate(toc_items)
    )
    pill_bar = (
        '<div class="dm-sub-pills-wrap">'
        f'<nav class="dm-sub-pills" aria-label="{esc(page_label)} sections">{pills}</nav>'
        "</div>"
    ) if toc_items else ""
    pos = inner_html.find("</section>")
    if pos != -1 and pill_bar:
        cut = pos + len("</section>")
        assembled = inner_html[:cut] + "\n" + pill_bar + "\n" + inner_html[cut:]
    else:
        assembled = pill_bar + "\n" + inner_html
    return '<div class="dm-subpage-shell">\n' + assembled + "\n</div>"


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


def _ultra_media_img(ctx: Ctx, slot: str, alt: str, width: int, height: int, cls: str) -> str:
    src = ctx.asset(f"assets/ultra-media/{slot}.webp")
    return f'<img class="{esc(cls)}" src="{esc(src)}" width="{width}" height="{height}" decoding="async" alt="{esc(alt)}">'


def _cmd_bar(cmd_str: str) -> str:
    return (
        '<div class="cp-cmd-bar">'
        f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
        f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy</button>'
        "</div>"
    )


def _render_table(headers: list[str], rows: list[list[tuple[str, bool]]]) -> str:
    th_html = "".join(f'<th scope="col">{esc(h)}</th>' for h in headers)
    tr_list: list[str] = []
    for row in rows:
        tds = "".join(
            f'<td class="mono-cell">{esc(val)}</td>' if is_mono else f"<td>{esc(val)}</td>"
            for val, is_mono in row
        )
        tr_list.append(f"<tr>{tds}</tr>")
    return (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        f"<thead><tr>{th_html}</tr></thead>"
        f'<tbody>{"".join(tr_list)}</tbody>'
        "</table></div>"
    )


def body_home(ctx: Ctx) -> str:
    hero_caustic = _nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 860)
    card_caustic = _nuclide_caustic_svg("dm-poster-caustic-svg dm-caustic-luminous", 460)

    hero_stage = (
        '<section class="dm-hero-fullbleed" aria-label="Researching LLMs with GEM">'
        f'<div class="dm-hero-caustic-ring" aria-hidden="true">{hero_caustic}</div>'
        '<div class="dm-hero-inner">'
        '<h1 class="dm-hero-title">Researching LLMs with GEM</h1>'
        '<div class="dm-hero-actions">'
        f'<a class="dm-pill-white" href="{ctx.page("gem")}">Explore GEM</a>'
        f'<a class="dm-pill-glass" href="{ctx.page("research")}">Read research</a>'
        "</div>"
        "</div>"
        "</section>"
    )

    systems_specs = [
        (
            "sys-gem",
            "GEM",
            "Live probability optics and hallucination forensics",
            "Diffused luminous cobalt optical frame",
            ctx.page("gem"),
            "Learn more",
            GEM_REPO,
            "GitHub",
            True,
            False,
        ),
        (
            "sys-omr",
            "Zoe Mode",
            "Conformal routing engine and proxy",
            "Living 16-ellipse woven caustic emblem",
            ctx.page("research"),
            "Learn more",
            OMR_REPO,
            "GitHub",
            True,
            True,
        ),
        (
            "sys-paper",
            "Conformal Routing",
            "Paper, 52 proofs, and Halbwachs verifier",
            "Diffused luminous cyan verification shield",
            f'{ctx.page("research")}#sec-res-paper',
            "Read paper",
            PAPER_REPO,
            "GitHub",
            True,
            False,
        ),
        (
            "sys-hub",
            "Evals & LoRA",
            "Hugging Face benchmarks and F16 cure",
            "Diffused luminous emerald double-arc horizon",
            f'{ctx.page("research")}#sec-ev-entry024',
            "Benchmarks",
            HF_ORG,
            "Hugging Face",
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
            media_el = _ultra_media_img(ctx, slot, alt, 1200, 1500, "dm-sys-media")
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
        '<span class="dm-sec-sub">GEM desktop workbench and Operational Metacognition research</span></h2>'
        "</div>"
        f'<a class="dm-outline-pill" href="{ctx.page("gem")}">Open GEM</a>'
        "</div>"
        "</div>"
        '<div class="dm-systems-track" role="region" aria-label="Latest systems">'
        + "".join(sys_cards_html)
        + "</div>"
        "</section>"
    )

    research_specs = [
        (
            "res-entry024",
            "Dense vs. Mamba-2 SSM torture test",
            "December 2026",
            "Entry 024",
            f'{ctx.page("research")}#sec-ev-entry024',
            "Diffused luminous magenta twin halo silhouette",
        ),
        (
            "res-entry023",
            "Zero-logprob VPIN on TruthfulQA and MMLU",
            "December 2026",
            "Entry 023",
            f'{ctx.page("research")}#sec-ev-entry023',
            "Diffused rose-violet simplex triangle sliced by a luminous horizon",
        ),
        (
            "res-steering",
            "Steering closed clouds and five rival vendors",
            "December 2026",
            "Entries 014-017",
            f'{ctx.page("research")}#sec-ev-steering',
            "Diffused electric cobalt rounded frame containing four spectral bars",
        ),
    ]
    res_items_html: list[str] = []
    for slot, headline, date_str, cat_str, href, alt in research_specs:
        media_el = _ultra_media_img(ctx, slot, alt, 1200, 1200, "dm-res-img")
        res_items_html.append(
            f'<article class="dm-res-card" data-media-slot="{esc(slot)}">'
            f'<h3 class="dm-res-title"><a href="{esc(href)}">{esc(headline)}</a></h3>'
            '<div class="dm-res-meta">'
            f"<span>{esc(date_str)}</span>"
            f"<span>{esc(cat_str)}</span>"
            f'<a class="dm-res-more" href="{esc(href)}">Learn more <span aria-hidden="true">&rsaquo;</span></a>'
            "</div>"
            f'<a class="dm-res-media" href="{esc(href)}">{media_el}</a>'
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

    return "\n".join([hero_stage, systems_section, research_section])


def body_gem(ctx: Ctx) -> str:
    hero = page_visual_hero(
        ctx,
        "GEM",
        '<a class="dm-pill-white" href="#sec-gem-install">Install</a>'
        '<a class="dm-pill-ghost" href="#sec-gem-views">Interface views</a>'
        f'<a class="dm-pill-ghost" href="{esc(GEM_REPO)}" target="_blank" rel="noopener noreferrer">GitHub</a>',
    )

    intro_cards = '<div class="gem-tri-grid">' + "".join([
        '<article class="gem-col-card gem-col-blue">'
        '<span class="atlas-code">Blue column</span>'
        "<h3>Deterministic Ledger</h3>"
        "<p>SHA-384 hash-chained SQLite WAL log, CherryTree Tree/Flat view, Cairo Optics Canvas with OLS trendline, Halbwachs 6 -&gt; 3 automaton, Clickable Flip Radar, and quiet Details drawer.</p>"
        "</article>",
        '<article class="gem-col-card gem-col-black">'
        '<span class="atlas-code">Black column</span>'
        "<h3>Multi-Tab Native Terminal</h3>"
        "<p>Native VTE 2.91 on Linux, Darwin forkpty zsh on macOS, and Win32 ConPTY PowerShell on Windows sharing $GEM_SESSION across tabs plus single-instance CLI absorb IPC.</p>"
        "</article>",
        '<article class="gem-col-card gem-col-pink">'
        '<span class="atlas-code">Pink column</span>'
        "<h3>Stochastic Stream &amp; Lab</h3>"
        "<p>Live tokens and top-k logprobs, multi-vendor Model Rack, Research Lab (Zoe Mode, 6 suites, dominator taint proxy, stereo claims, 14 proofs, Frontier AI Lab), and Loopback Gateway.</p>"
        "</article>",
    ]) + "</div>"

    install_block = (
        '<div class="gem-os-tabs" role="tablist" aria-label="Operating system installers">'
        '<button type="button" class="filter-pill is-active" role="tab" aria-selected="true" data-gem-os="linux">Linux (GTK3)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="macos">macOS (Swift)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="windows">Windows (WPF)</button>'
        '<button type="button" class="filter-pill" role="tab" aria-selected="false" data-gem-os="python">Python CLI</button>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="linux">'
        "<p><strong>Ubuntu / Debian native GTK3 + VTE 2.91 + Cairo package</strong> (v2.4.0 source, v2.1.0 latest binary package). Follows system Light/Dark theme, accent color, and fonts live.</p>"
        + _cmd_bar("sudo apt install ./llm-research-dashboard_2.1.0_all.deb && gem-dashboard gui")
        + f'<p class="mt-10"><a class="editorial-link" href="{esc(GEM_DL)}/llm-research-dashboard_2.1.0_all.deb" target="_blank" rel="noopener noreferrer">Download Linux .deb {ARROW}</a> &middot; <a class="editorial-link" href="{esc(GEM_DL)}/SHA384SUMS.release.txt" target="_blank" rel="noopener noreferrer">SHA384SUMS {ARROW}</a></p>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="macos" hidden>'
        "<p><strong>Apple macOS Universal (arm64 + x86_64) native Swift + AppKit + Darwin forkpty</strong> (1.0 MB disk image, zero Electron).</p>"
        + _cmd_bar("curl -fsSL https://raw.githubusercontent.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard/main/scripts/install_macos.sh | bash")
        + f'<p class="mt-10"><a class="editorial-link" href="{esc(GEM_DL)}/GEM-LLM-Research-Dashboard-macOS-Universal.dmg" target="_blank" rel="noopener noreferrer">Download macOS .dmg {ARROW}</a> &middot; <a class="editorial-link" href="{esc(GEM_RELEASES)}" target="_blank" rel="noopener noreferrer">All releases {ARROW}</a></p>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="windows" hidden>'
        "<p><strong>Windows x64 native C# .NET 8 WPF + Win32 ConPTY</strong> installer and portable archive (zero Electron).</p>"
        + _cmd_bar("irm https://raw.githubusercontent.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard/main/scripts/install_windows.ps1 | iex")
        + f'<p class="mt-10"><a class="editorial-link" href="{esc(GEM_DL)}/GEM-Setup-Windows-x64.exe" target="_blank" rel="noopener noreferrer">Download Windows .exe {ARROW}</a> &middot; <a class="editorial-link" href="{esc(GEM_RELEASES)}" target="_blank" rel="noopener noreferrer">Portable archive &amp; checksums {ARROW}</a></p>'
        "</div>"
        '<div class="gem-panel" data-gem-os-panel="python" hidden>'
        "<p><strong>Three-line source install</strong> (Python 3.10+, zero mandatory dependencies, pure stdlib core + bundled 1.41 MB FunctionGemma LoRA).</p>"
        + _cmd_bar("git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git && cd LLM-Research-Dashboard && pip install -e . && gem-dashboard doctor && gem-dashboard demo")
        + f'<p class="mt-10"><a class="editorial-link" href="{esc(GEM_DL)}/llm_research_dashboard-2.1.0-py3-none-any.whl" target="_blank" rel="noopener noreferrer">Download Python wheel {ARROW}</a> &middot; <a class="editorial-link" href="{esc(GEM_REPO)}" target="_blank" rel="noopener noreferrer">Source repository {ARROW}</a></p>'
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
        '<pre class="gem-prompt-pre"><code>Install, verify, safety-test, and optimize GEM from https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard on this machine. Follow every step in order, do not skip failed checks, do not invent metrics, and never commit API keys or secrets into git.\n'
        "1. Preflight OS, Python &gt;= 3.10, RAM, disk, GPU/CPU, and Ollama.\n"
        "2. Clone repo, verify SHA384SUMS.txt before execution, and install.\n"
        "3. Match hardware to 0 GB, 6.5 GB, or 15 GB 3-family starter kit.\n"
        "4. Run doctor, unit tests, GUI self-test, 14 proofs, demo, taint proxy, Frontier Lab demo, stereo claims, AST sandbox check, and cold bundle audit.\n"
        "5. Run gem-dashboard optimize --apply-kit --record-session --json and grounded zoe-ask.\n"
        "6. Report ONLY exact measured outputs and launch command (gem-dashboard gui).</code></pre>"
        "</div>"
    )

    faq_drawers = "".join(
        dm_drawer(
            title,
            '<p>Paste this prompt into Claude, Gemini, Codex, Antigravity, Kimi, or Cursor:</p>'
            f'<div class="cta-row"><button type="button" class="btn-inline-sm" data-copy-prompt="{esc(fid)}">Copy FAQ prompt</button></div>',
            hid=fid,
        )
        for fid, title in GEM_FAQ_TITLES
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

    views_grid = '<div class="shot-grid">' + "".join(
        f'<article class="shot-card">'
        f'<div class="app-shot-frame"><img src="{esc(ctx.asset(f"assets/screenshots/{fn}"))}" width="{w}" height="{h}" decoding="async" alt="{esc(alt)}"></div>'
        f"<h3>{esc(title)}</h3>"
        "</article>"
        for fn, w, h, alt, title in GEM_SHOTS
    ) + "</div>"

    instruments_grid = '<div class="grid-3">' + "".join([
        card("270M FunctionGemma LoRA Coprocessor", "Bundled 1.41 MB pure-NumPy rank-8 adapter installs into Ollama in 0.74 s and hits 24/24 (100.0%) with 0/24 spillover on unseen GEM-8 prompts, backed by ALGOL-BNF/GBNF Zoe fallback.", code="Entry 020-021"),
        card("Frontier AI Lab 5-Engine Suite", "Checkpoint A/B regression diffing (McNemar, BCa CI, F9 dropout), red-team canaries, agentic MCP/shell tool-call dominator taint firewall, CoT faithfulness audit, and optional white-box layer ingest.", code="gem-dashboard frontier"),
        card("Clickable Flip Radar & 0-Token Autopsy", "Burp-style dense-data inspector, live per-arm HUD, side-by-side item diff, single-instance CLI absorb IPC, shared finding pins (gem-dashboard pin), and zero-code loopback gateway (:8790).", code="GEM v2.4.0"),
    ]) + "</div>"

    cli_table = _render_table(
        ["Command", "Function"],
        [
            [("gem-dashboard gui [--self-test]", True), ("Launch native desktop workbench (GTK3 on Linux; Swift on macOS; WPF on Windows)", False)],
            [("gem-dashboard demo", True), ("Run 5 verified offline Operational Metacognition replay demos + SHA-384 chain audit", False)],
            [("gem-dashboard shootout --dataset truthfulqa --n 20", True), ("Launch pre-registered external HF or JSONL Baseline vs. Placebo shootout live", False)],
            [("gem-dashboard hud --autopsy ITEM_ID", True), ("Print live per-arm scoreboard, side-by-side diff, or 0-token Flip Autopsy", False)],
            [("gem-dashboard seismograph --model M --prompt ...", True), ("Run 0-peer 4x T = 0.7 story-fracture detection with F13 novel-token Jaccard", False)],
            [("gem-dashboard coprocessor install | do | fix", True), ("Install 1.41 MB FunctionGemma LoRA, dispatch GEM commands, or live-patch misroutes", False)],
            [("gem-dashboard frontier diff | redteam | tool-taint | cot-audit", True), ("Run the 5-engine Frontier AI Lab audit suite (supports offline --demo fixtures)", False)],
            [("gem-dashboard absorb | pin | gateway | optimize", True), ("Absorb external CLI into center tab, pin shared findings, run :8790 proxy, or tune SQLite WAL", False)],
        ],
    )

    perf_table = _render_table(
        ["Verification Check", "Measured Result"],
        [
            [("Unit & integration test suite (v2.4.0)", False), ("117/117 PASS (0 skipped; GTK3, Qt6, Frontier Lab, coprocessor, F13/F14, HUD, Flip Radar)", True)],
            [("Stress Tier 1 (50,000 rows, 4 writers)", False), ("63,766.4 ev/s SQLite WAL throughput; 0.008 ms lookup p95; 0 sync errors", True)],
            [("Stress Tier 2 (mid-write crash fuzz)", False), ("recovered=True; rotating .bak preserved; SHA-384 hash chain intact", True)],
            [("Stress Tier 3 (20,000-row live GTK3 burst)", False), ("27.185 ms tick p95; 0.0 MB RSS delta under bounded 64 KB frame cap", True)],
            [("Bundled proofs & SHA-384 seal", False), ("14/14 zero-residual proofs PASS; sha384sum -c SHA384SUMS.txt 100% OK", True)],
        ],
    )

    inner_html = "\n".join([
        hero,
        band("Everyone uses AI. Now everyone can shape AI.", "GEM (Graphics Environment Manager) streams probability optics, hallucination forensics, mixed-F16 LoRA patching, and SHA-384 verification into one native three-column workbench shared between you and your AI agent.", intro_cards, "gem-overview"),
        band("Install & Starter Kits", "Native installers for Linux, macOS, and Windows plus hardware-matched 3-family Ollama starter kits and the 6-phase AI agent setup prompt.", install_block + '<h3 class="mt-24">Hardware-Matched Starter Kits</h3>' + kits_block + prompt_block, "gem-install"),
        band("Interface Views (v2.4.0)", "Click any view to expand in the full-resolution lightbox.", views_grid, "gem-views"),
        band("Six Live Layers & Blue Chart Guide", "Standard chat apps expose one layer and hide five. GEM fuses all six layers onto one SHA-384 timeline.", layers_table + '<h3 class="mt-24">Reading the Blue Optics Canvas &amp; Halbwachs Automaton</h3>' + optics_table, "gem-layers"),
        band("Built-In Instruments & CLI", "", instruments_grid + '<div class="mt-24">' + cli_table + "</div>", "gem-cli"),
        band("Verified Stress & Test Metrics", "", perf_table, "gem-perf"),
        band("Prompt-Powered FAQ (10 Guides)", "Copy any prompt into your AI agent for guided setup, starter model selection, or live session auditing.", faq_drawers, "gem-faq"),
        render_geo_faq_band("gem"),
    ])
    return _wrap_subpage(
        "GEM",
        [
            ("sec-gem-overview", "Workspace"),
            ("sec-gem-install", "Install"),
            ("sec-gem-views", "Interface views"),
            ("sec-gem-layers", "6 Layers"),
            ("sec-gem-cli", "CLI"),
            ("sec-gem-perf", "Metrics"),
            ("sec-gem-faq", "FAQ"),
        ],
        inner_html,
    )


def body_research(ctx: Ctx) -> str:
    hero_caustic = _nuclide_caustic_svg("dm-caustic-hero-svg dm-caustic-luminous", 640)
    hero = (
        '<section class="dm-ed-hero" aria-label="Operational Metacognition Research">'
        f'<div class="dm-ed-hero-caustic" aria-hidden="true">{hero_caustic}</div>'
        '<div class="dm-ed-hero-inner">'
        '<div class="dm-ed-hero-stage"><h1 class="dm-ed-title">Research</h1></div>'
        '<div class="dm-ed-jump-links">'
        f'<a class="dm-pill-white" href="{esc(PAPER_PDF_URL)}" target="_blank" rel="noopener noreferrer">Read paper</a>'
        '<a class="dm-pill-ghost" href="#sec-ev-entry024">Benchmarks</a>'
        '<a class="dm-pill-ghost" href="#sec-entries">24 Entries</a>'
        "</div>"
        "</div>"
        "</section>"
    )

    lead_media = _ultra_media_img(ctx, "res-entry024", "Conformal Risk Control for Black-Box LLM Routing", 1200, 1200, "dm-lead-img")
    lead_feature = (
        '<section class="dm-band dm-ed-band" id="sec-res-paper" aria-labelledby="dm-lead-h">'
        '<div class="dm-container">'
        '<article class="dm-lead-split">'
        f'<a class="dm-lead-media" href="{esc(PAPER_PDF_URL)}" target="_blank" rel="noopener noreferrer">{lead_media}</a>'
        '<div class="dm-lead-copy">'
        '<span class="dm-lead-tag">Featured manuscript (v1.4.0)</span>'
        f'<h2 id="dm-lead-h"><a href="{esc(PAPER_PDF_URL)}" target="_blank" rel="noopener noreferrer">Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs</a></h2>'
        '<p class="dm-lead-dek">Unites 0.13 ms dual-pass Capped-Tsallis bandpass routing, meta-labeled NO_TRADE gating, dominator-tree CLR taint firewalls, Edmonds-Karp claim min-cuts, Halbwachs 6 -&gt; 3 synchronous verification, and 52 zero-residual SymPy proofs across 17 local models and 4 closed-cloud endpoints.</p>'
        '<div class="dm-lead-foot">'
        "<span>December 2026</span>"
        f'<a class="dm-res-more" href="{esc(PAPER_PDF_URL)}" target="_blank" rel="noopener noreferrer">PDF <span aria-hidden="true">&rsaquo;</span></a>'
        f'<a class="dm-res-more" href="{esc(PAPER_REPO)}" target="_blank" rel="noopener noreferrer">Proof packet <span aria-hidden="true">&rsaquo;</span></a>'
        f'<a class="dm-res-more" href="{esc(OMR_MIRROR)}/" target="_blank" rel="noopener noreferrer">Mirror <span aria-hidden="true">&rsaquo;</span></a>'
        '<button type="button" class="dm-link-btn" data-copy-bib="paper">Cite</button>'
        "</div>"
        "</div>"
        "</article>"
        "</div>"
        "</section>"
    )

    feat_specs = [
        (
            "res-entry023",
            "Black-box readout & 0.9688 VPIN",
            "Small 1B-12B scouts predict hidden 26B errors at 0.9917 AUROC; zero-logprob VPIN hits 0.9688 on TruthfulQA + MMLU.",
            "Entries 013 & 023",
            "#sec-ev-entry023",
        ),
        (
            "res-steering",
            "Closed-cloud 32:2 & 5-vendor 81:0",
            "Zero-logprob gating lifts Gemini (+10 pp), DeepSeek Pro (+22.2 pp), and five rival local architectures without touching weights.",
            "Entries 014-017",
            "#sec-ev-steering",
        ),
        (
            "sys-hub",
            "Mamba-2 SSM & LoRA v2 cure",
            "Entry 024 beats Length-Matched Placebo on Mamba-2 SSM (Holm p = 0.0381) and cuts TinyLlama false abstentions 61/100 -&gt; 0/100.",
            "Entry 024",
            "#sec-ev-entry024",
        ),
    ]
    feat_cards = []
    for slot, title, dek, meta, href in feat_specs:
        media_el = _ultra_media_img(ctx, slot, title, 1200, 1200, "dm-feat-img")
        feat_cards.append(
            '<article class="dm-feat-card">'
            f'<a class="dm-feat-media" href="{esc(href)}">{media_el}</a>'
            f'<h3><a href="{esc(href)}">{esc(title)}</a></h3>'
            f"<p>{dek}</p>"
            '<div class="dm-feat-meta">'
            f"<span>{esc(meta)}</span>"
            f'<a class="dm-res-more" href="{esc(href)}">Inspect <span aria-hidden="true">&rsaquo;</span></a>'
            "</div>"
            "</article>"
        )

    featured_strip = (
        '<section class="dm-band dm-ed-band" aria-labelledby="dm-feat-h">'
        '<div class="dm-container">'
        '<div class="dm-sec-head">'
        '<h2 id="dm-feat-h" class="dm-sec-title">Key discoveries</h2>'
        '<div class="dm-sec-actions">'
        f'<a class="dm-outline-pill" href="{esc(OMR_REPO)}/blob/main/TIMELINE.md" target="_blank" rel="noopener noreferrer">Timeline</a>'
        f'<a class="dm-outline-pill" href="{esc(OMR_REPO)}/blob/main/STORYBOARD.md" target="_blank" rel="noopener noreferrer">Storyboard</a>'
        f'<a class="dm-outline-pill" href="{esc(OMR_REPO)}/blob/main/REPRODUCE.md" target="_blank" rel="noopener noreferrer">Reproduce</a>'
        "</div>"
        "</div>"
        '<div class="dm-feat-grid">'
        + "".join(feat_cards)
        + "</div>"
        "</div>"
        "</section>"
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

    rows = []
    for eid, title, date_str, grp, metric, rel_path in reversed(ENTRIES):
        gh_url = f"{OMR_REPO}/blob/main/{rel_path}"
        rows.append(
            f'<article class="dm-pub-row" data-entry-id="{esc(eid)}" data-entry-group="{esc(grp)}">'
            f'<h3><a href="{esc(gh_url)}" target="_blank" rel="noopener noreferrer">Entry {esc(eid)}: {esc(title)}</a></h3>'
            f'<p class="band-desc mb-0">{esc(metric)}</p>'
            '<div class="dm-pub-row-meta">'
            f"<span>{esc(date_str)}</span>"
            f'<a class="dm-res-more" href="{esc(gh_url)}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">&rsaquo;</span></a>'
            f'<button type="button" class="dm-link-btn" data-copy-bib="{esc(eid)}">Cite</button>'
            "</div>"
            "</article>"
        )

    entries_section = (
        '<section class="dm-band dm-ed-band dm-ed-band-rule" id="sec-entries" aria-labelledby="dm-entries-h">'
        '<div class="dm-container">'
        '<div id="entries-archive">'
        '<div class="dm-pub-head">'
        '<h2 id="dm-entries-h" class="dm-sec-title">Pre-Registered Logbook (Entries 001-024)</h2>'
        '<div class="dm-pub-search-row">'
        '<label class="sr-only" for="entries-search">Search 24 entries</label>'
        '<input id="entries-search" class="dm-clean-search" type="search" placeholder="Search entries...">'
        '<button type="button" id="entries-sort-btn" class="dm-outline-pill dm-sort-pill" data-sort-dir="desc">Newest first</button>'
        '<span id="entries-count" class="dm-quiet-count" aria-live="polite">24 of 24 entries</span>'
        "</div>"
        "</div>"
        '<div class="dm-pill-strip" role="group" aria-label="Filter entries by focus">'
        '<button type="button" class="filter-pill is-active" data-entry-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-entry-filter="foundations" aria-pressed="false">Foundations</button>'
        '<button type="button" class="filter-pill" data-entry-filter="steering" aria-pressed="false">Steering &amp; Cloud</button>'
        '<button type="button" class="filter-pill" data-entry-filter="graphs" aria-pressed="false">Program Graphs &amp; Proofs</button>'
        '<button type="button" class="filter-pill" data-entry-filter="benchmarks" aria-pressed="false">Edge &amp; HF Benchmarks</button>'
        "</div>"
        '<div id="entries-grid" class="dm-paper-list">'
        + "".join(rows)
        + "</div>"
        "</div>"
        "</div>"
        "</section>"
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
        '<div id="counterexamples-lab">'
        '<div class="filter-bar">'
        '<div class="filter-top">'
        '<label class="sr-only" for="ce-search">Search 18 counterexamples</label>'
        '<input id="ce-search" class="text-input" type="search" placeholder="Search F1 to F18...">'
        '<span id="ce-count" class="filter-count" aria-live="polite">18 of 18 counterexamples</span>'
        "</div>"
        '<div class="filter-pills" role="group" aria-label="Filter counterexamples by category">'
        '<button type="button" class="filter-pill is-active" data-ce-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-ce-filter="routing" aria-pressed="false">Routing &amp; Weighting</button>'
        '<button type="button" class="filter-pill" data-ce-filter="cloud" aria-pressed="false">Cloud Thinking</button>'
        '<button type="button" class="filter-pill" data-ce-filter="quantization" aria-pressed="false">Quantization &amp; Hallucination</button>'
        '<button type="button" class="filter-pill" data-ce-filter="benchmarks" aria-pressed="false">Benchmarks &amp; Placebo</button>'
        "</div>"
        "</div>"
        '<div class="ce-grid">' + "".join(ce_cards) + "</div>"
        "</div>"
    )

    hub_cards = '<div class="grid-2">' + "".join([
        card(
            "Frontal-Lobe/operational-metacognition-evals",
            "Frozen N = 300 zero-overlap external Hugging Face evaluation splits (TruthfulQA, MMLU, 10-choice MMLU-Pro, ARC-Challenge) and sealed receipts.",
            f'<a class="editorial-link" href="{esc(HF_EVALS)}" target="_blank" rel="noopener noreferrer">Hugging Face Dataset {ARROW}</a>',
            featured=True,
            code="HF Dataset",
        ),
        card(
            "Frontal-Lobe/gem-tinyllama-1.1b-overrefusal-cure-gguf",
            "Runnable mixed-precision Q4_0 + F16 GGUF LoRA v2 weights cutting unseen MCQ over-refusal from 61/100 to 0/100 (p < 1e-18) while preserving 15/16 trap abstentions.",
            f'<a class="editorial-link" href="{esc(HF_LORA)}" target="_blank" rel="noopener noreferrer">Hugging Face Weights {ARROW}</a>',
            featured=True,
            code="HF Model",
        ),
    ]) + "</div>"

    repro_block = (
        "<p>Every table, flip count, exact McNemar p-value, F9 Fisher p-value, synchronous-observer receipt, 52 SymPy proofs, and all 60/60 (598 assertions) Python synthesis checks recompute offline straight from sealed JSON files:</p>"
        + _cmd_bar("git clone https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research.git && cd Operational-Metacognition-Research && sha384sum -c SHA384SUMS.txt && python3 reproduce_results.py")
        + _cmd_bar('PYTHONPATH=src QT_QPA_PLATFORM=offscreen python3 -m unittest discover -s tests -p "test_*.py"')
    )

    governance_html = '<div class="grid-3 mt-24">' + "".join([
        card("Pre-Registered & SHA-384 Sealed", "Hypotheses, frozen thresholds (tau = 0.12), and model rosters commit to git before execution; failed arms and counterexamples F1-F18 remain public.", code="Reproducibility"),
        card("Exact Failure Boundaries", "Raw weights of closed APIs remain non-identifiable (Theorem 1, gamma_ID = 0). Gates measure and recommend without modifying target weights or taking autonomous actions.", code="measurement != action"),
        card("Research Scope & Contact", f'Zero items for sale, zero external CDNs, strict non-clinical computational research invariants. Direct research inquiries: <a class="editorial-link" href="mailto:{CONTACT_NICHOLAS}">{CONTACT_NICHOLAS}</a>.', code="Scope"),
    ]) + "</div>"

    inner_html = "\n".join([
        hero,
        lead_feature,
        featured_strip,
        band("Entry 024: Dense vs. Mamba-2 SSM Torture Test (N = 200)", "100 10-choice MMLU-Pro + 50 Fresh TruthfulQA + 50 ARC-Challenge with zero overlap against Entry 023.", entry024_table, "ev-entry024"),
        band("Entry 023: Untouched External HF Shootout (N = 100)", "Pre-registered in git (d479175) before execution on 50 TruthfulQA + 50 MMLU items (0 author-written questions).", entry023_table, "ev-entry023"),
        band("Core Steering, Readout & Graph Verification (Entries 001-022)", "17 open-weight models across 9 vendors plus 4 closed-cloud endpoints.", steering_table, "ev-steering"),
        entries_section,
        band("Counterexamples & Honest Failure Modes (F1-F18)", "Every falsified hypothesis and counterexample stays in the permanent record alongside its fix or hard boundary.", ce_block, "ev-counterexamples"),
        band("Hugging Face Hub, Reproduction & Scope", "", hub_cards + '<div class="mt-24">' + repro_block + "</div>" + governance_html + '<div class="mt-24">' + render_geo_faq_band("research") + "</div>", "res-repro"),
    ])
    return _wrap_subpage(
        "Research",
        [
            ("sec-res-paper", "Paper"),
            ("sec-ev-entry024", "Benchmarks"),
            ("sec-entries", "Logbook (001-024)"),
            ("sec-ev-counterexamples", "F1-F18"),
            ("sec-res-repro", "Reproduce"),
        ],
        inner_html,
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
        ("Nuclide Research", "Researching LLMs with GEM", ctx.page("home"), False),
        ("Research", "Paper, benchmarks, 24 entries & F1-F18", ctx.page("research"), False),
        ("GEM", "Native optical LLM research workbench", ctx.page("gem"), False),
        ("OMR GitHub", "Entries 001-024, 52 proofs & zoe-mode", OMR_REPO, True),
        ("GEM GitHub", "Linux, macOS & Windows releases", GEM_REPO, True),
        ("OMR Static Mirror", "omr.nuclide-research.com", f"{OMR_MIRROR}/", True),
    ]
    eco_html = "".join(
        f'<a class="eco-item" href="{esc(href)}"'
        + (' target="_blank" rel="noopener noreferrer"' if is_ext else "")
        + f"><strong>{esc(name)}</strong><span>{esc(desc)}</span></a>"
        for name, desc, href, is_ext in eco_items
    )

    drawer_groups = [
        (
            "research",
            "Research",
            [
                ("Paper & Key Discoveries", ctx.page("research"), False),
                ("Benchmarks (Entry 023 & 024)", f'{ctx.page("research")}#sec-ev-entry024', False),
                ("Pre-Registered Logbook (001-024)", f'{ctx.page("research")}#sec-entries', False),
                ("Counterexamples F1-F18", f'{ctx.page("research")}#sec-ev-counterexamples', False),
                ("OMR GitHub", OMR_REPO, True),
                ("Hugging Face Hub", HF_ORG, True),
            ],
        ),
        (
            "gem",
            "GEM",
            [
                ("GEM Workbench", ctx.page("gem"), False),
                ("Installers & Starter Kits", f'{ctx.page("gem")}#sec-gem-install', False),
                ("Interface Views", f'{ctx.page("gem")}#sec-gem-views', False),
                ("6 Live Layers & CLI", f'{ctx.page("gem")}#sec-gem-layers', False),
                ("GEM GitHub", GEM_REPO, True),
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
        f'      <a class="brand-mark" href="{ctx.page("home")}">Nuclide Research</a>\n'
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
        f'        <a class="nav-drawer-action" href="{esc(OMR_REPO)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span class="nav-drawer-badge" aria-hidden="true">{_dm_footer_icon("github")}</span></a>\n'
        "      </div>\n"
        "    </div>\n"
        "  </div>\n"
        "</header>"
    )


def footer(ctx: Ctx) -> str:
    gem_links = [
        ("grid", "GEM", ctx.page("gem"), False),
        ("spark", "Install & Starter Kits", f'{ctx.page("gem")}#sec-gem-install', False),
        ("ring", "6 Live Layers", f'{ctx.page("gem")}#sec-gem-layers', False),
        ("github", "LLM-Research-Dashboard", GEM_REPO, True),
    ]
    res_links = [
        ("doc", "Research & Paper", ctx.page("research"), False),
        ("bars", "Benchmarks (023 & 024)", f'{ctx.page("research")}#sec-ev-entry024', False),
        ("ring", "Logbook (001-024)", f'{ctx.page("research")}#sec-entries', False),
        ("alert", "Counterexamples F1-F18", f'{ctx.page("research")}#sec-ev-counterexamples', False),
    ]
    learn_links = [
        ("Operational-Metacognition-Research", OMR_REPO, True),
        ("Conformal Routing Paper", PAPER_REPO, True),
        ("Hugging Face (Frontal-Lobe)", HF_ORG, True),
        ("Static Mirror", f"{OMR_MIRROR}/", True),
        (CONTACT_NICHOLAS, f"mailto:{CONTACT_NICHOLAS}", False),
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
        f'        <a href="{esc(OMR_REPO)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">{_dm_footer_icon("github")}</a>\n'
        f'        <a href="https://x.com/nicholasplus" target="_blank" rel="noopener noreferrer" aria-label="X">{_dm_footer_icon("x")}</a>\n'
        f'        <a href="{esc(HF_ORG)}" target="_blank" rel="noopener noreferrer" aria-label="Hugging Face">{_dm_footer_icon("hub")}</a>\n'
        "      </div>\n"
        "    </div>\n"
        '    <p class="dm-foot-mission">Researching LLMs with GEM</p>\n'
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
        f'      <a class="dm-foot-brand" href="{ctx.page("home")}">Nuclide Research</a>\n'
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
            "name": "Nuclide Research",
            "url": f"{CANON_WWW}/",
            "sameAs": [OMR_REPO, GEM_REPO, PAPER_REPO, HF_ORG, f"{OMR_MIRROR}/"],
        },
        {
            "@type": "Person",
            "@id": f"{CANON_WWW}/#person",
            "name": "Nicholas Michael Kloster",
            "url": f"{CANON_WWW}/",
            "sameAs": ["https://github.com/Nicholas-Michael-Kloster", "https://x.com/nicholasplus", HF_ORG],
            "affiliation": {"@id": f"{CANON_WWW}/#organization"},
        },
        {
            "@type": "WebSite",
            "@id": f"{CANON_WWW}/#website",
            "name": "Nuclide Research",
            "url": f"{CANON_WWW}/",
            "publisher": {"@id": f"{CANON_WWW}/#organization"},
        },
    ]

    if slug == "gem":
        graph.append({
            "@type": "SoftwareApplication",
            "@id": f"{CANON_WWW}/#gem",
            "name": "GEM",
            "softwareVersion": "2.4.0",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Linux, macOS, Windows",
            "isAccessibleForFree": True,
            "dateModified": today,
            "url": page_url,
            "codeRepository": GEM_REPO,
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
            "url": PAPER_PDF_URL,
            "codeRepository": OMR_REPO,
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


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str, today: str) -> str:
    depth = path.count("/")
    ctx = Ctx(depth)
    up = ctx.up
    canon = f"{LIVE_BASE}/{'' if slug == 'home' else slug + '/'}"
    jsonld_str = safe_jsonld(build_route_jsonld(slug, title, desc, today))

    head = (
        f'<!DOCTYPE html>\n<html lang="en" data-theme="editorial" data-surface="gemma-dark" data-page="{esc(slug)}" data-caustic-mood="{esc(slug)}">\n<head>\n'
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
        '  <meta property="og:site_name" content="Nuclide Research">\n'
        '  <meta property="og:type" content="website">\n'
        f'  <meta property="og:title" content="{esc(title)}">\n'
        f'  <meta property="og:description" content="{esc(desc)}">\n'
        f'  <meta property="og:url" content="{canon}">\n'
        f'  <meta property="og:image" content="{LIVE_BASE}/og-image-1200x630.png">\n'
        f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n'
        f'  <link rel="icon" type="image/png" sizes="32x32" href="{up}favicon-32x32.png">\n'
        f'  <link rel="icon" type="image/png" sizes="16x16" href="{up}favicon-16x16.png">\n'
        f'  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
        f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n'
        f'  <link rel="manifest" href="{up}site.webmanifest">\n'
        f'  <link rel="stylesheet" href="{up}luxury.css">\n'
        f'  <script type="application/ld+json">\n{jsonld_str}\n  </script>\n'
        f'  <script src="{up}assets/nuclide-data.js" defer></script>\n'
        f'  <script src="{up}assets/nuclide-app.js" defer></script>\n'
        "</head>\n"
    )
    return (
        head
        + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n'
        + header(ctx, active_nav)
        + f'\n  <main id="main" class="page-shell page-{esc(slug)}" data-nuclide-build="v52-editorial" data-surface="gemma-dark">\n'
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
        f"- [Entry {eid}: {title}]({OMR_REPO}/blob/main/{rel_path}) ({date_str}; {metric})"
        for eid, title, date_str, _grp, metric, rel_path in ENTRIES
    ]
    lines = [
        "# Nuclide Research - Researching LLMs with GEM",
        "",
        "> Public research portal focused strictly on Researching LLMs with GEM: Operational Metacognition Research (v2.8.0) and GEM (v2.4.0) by Nicholas Michael Kloster. Zero items for sale; advisory computational research only.",
        "",
        f"- Last Updated: {today}",
        f"- Canonical Portal: {CANON_WWW}/",
        f"- Operational Metacognition Research: {OMR_REPO}",
        f"- GEM (LLM-Research-Dashboard): {GEM_REPO}",
        f"- Conformal LLM Routing Paper: {PAPER_REPO}",
        f"- Static OMR Mirror: {OMR_MIRROR}/",
        f"- Hugging Face Hub: {HF_ORG}",
        f"- Contact: {CONTACT_NICHOLAS}",
        f"- Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## Portal Routes (3 Routes)",
        f"- [Home]({CANON_WWW}/): Researching LLMs with GEM overview, GEM workbench, Zoe Mode, Conformal Routing paper, and Hugging Face releases.",
        f"- [Research]({CANON_WWW}/research): Merged paper (v1.4.0), Entry 024 Dense vs. Mamba-2 SSM and Entry 023 TruthfulQA + MMLU benchmarks, all 24 pre-registered entries (001-024), Counterexamples F1-F18, Frontal-Lobe Hugging Face Hub releases, and offline reproduction.",
        f"- [GEM]({CANON_WWW}/gem): Native Linux GTK3, macOS Universal Swift, and Windows C# WPF optical workbench (v2.4.0, 117/117 tests, 63,766 ev/s SQLite WAL, 6 live layers, 9 interface views, INSTALL_PROMPT.md, 10 FAQ guides).",
        "",
        "## Pre-Registered Entries (001-024)",
        *entry_lines,
        "",
    ]
    return "\n".join(lines)


def _build_llms_full_txt(today: str) -> str:
    ce_lines = [
        f"- **{cid} (Entry {eid}) {title}:** {failure} Resolution: {res}"
        for cid, eid, _cat, title, failure, res in COUNTEREXAMPLES
    ]
    lines = [
        "# Nuclide Research Knowledge Index (llms-full.txt)",
        f"Generated: {today}",
        f"Portal: {CANON_WWW}/",
        "Focus: Researching LLMs with GEM",
        "Principal Researcher: Nicholas Michael Kloster",
        f"Primary Repository: {OMR_REPO}",
        f"GEM Repository: {GEM_REPO}",
        f"Manuscript Repository: {PAPER_REPO}",
        f"Static Mirror: {OMR_MIRROR}/",
        f"Hugging Face Hub: {HF_ORG}",
        f"Contact: {CONTACT_NICHOLAS}",
        f"Constitutional Invariants: {CONSTITUTIONAL}",
        "",
        "## 1. Core Verified Empirical Discoveries (v2.8.0)",
        "- Black-Box Readout (gamma_ID = 0): Local 1B-12B scouts predict hidden gemma4:26b errors at 0.9917 AUROC, recover runner-up choices 96.5% within 1.15 options, and flag guardrail clamps at 0.9653 AUROC (0% FP) while Theorem 1 proves raw weights remain non-identifiable through an API.",
        "- Closed-Cloud Steering (32:2) & Counterexample F9 (23.0x odds): Zero-logprob steering lifts gemini-3.5-flash-lite 86.7% -> 96.7% (10:1, p = 0.0117, 50% silent) and deepseek-v4-pro 67.8% -> 90.0% (21:1, Holm p = 6.58e-5). Exposed silent thoughts = 0 dropouts on 18/90 hard Gemini items (95.8% -> 50.0%, p = 1.10e-5).",
        "- Cross-Family Transfer (58:7 on 26B; 81:0 Across Five Vendors): Hard N = 300 steering lifts gemma4:26b 53.7% -> 70.7% (58:7, p = 4.27e-11, Brier -36.8%) vs 9:10 same-family control. Unchanged gate hits 81:0 across Qwen3 30B MoE, Mistral 8B, NVIDIA Mamba-2 4B SSM, Phi-4 14B, and Granite 3B.",
        "- Static Program-Analysis Graphs, LoRA Repair & Formal Proofs: Cooper-Harvey-Kennedy dominator CLR taint cuts snowballs 83.3%-100%; 3-family stereo lifts fake-entity F1 0.602 -> 0.881; 52 SymPy proofs verify to zero residual; Halbwachs 6 -> 3 bisimulation verifies 0 violations; Mixed-F16 TinyLlama LoRA v2 cures over-refusal 61/100 -> 0/100 (p < 1e-18, HF Frontal-Lobe/gem-tinyllama-1.1b-overrefusal-cure-gguf).",
        "- External Hugging Face Benchmarks (Entry 023 + 024, N = 300 Zero-Overlap): Zero-logprob VPIN hits 0.9688 AUROC on Entry 023 (TruthfulQA + MMLU vs Nature SE 0.6917, P(True) 0.7654) and generalizes across Entry 024 (MMLU-Pro + Fresh TruthfulQA + ARC-Challenge) at 0.9119 Dense / 0.9359 Mamba-2 SSM (1.0000 ARC-C both). On Mamba-2 SSM, M8 (123/200) beats Length-Matched Placebo (113/200, 11:1, Holm p = 0.0381) and Base (109/200, 20:6, Holm p = 0.0468).",
        "",
        "## 2. GEM (v2.4.0)",
        "- Tagline: Everyone uses AI. Now everyone can shape AI.",
        "- Native three-OS desktop and CLI workbench: Linux GTK3 + VTE + Cairo (.deb), Apple macOS 1.0 MB Universal Swift + AppKit + forkpty (.dmg), Windows C# .NET 8 WPF + Win32 ConPTY (.exe), and Python wheel.",
        "- Verified metrics: 117/117 unit tests PASS, 63,766.4 ev/s SQLite WAL throughput across 50,000 rows, 0.008 ms lookup p95, 27.185 ms tick p95 on 20,000-row GUI bursts, 14/14 bundled proofs PASS, SHA384SUMS.txt verified.",
        "- Built-in tools: 6 live layers (Dominator CLR through F16 weight patch), Blue Optics Canvas + Halbwachs 6 -> 3 + Clickable Flip Radar + 0-token Flip Autopsy, 270M FunctionGemma LoRA coprocessor (24/24, 0/24 spillover), 0-Peer Seismograph, Frontier AI Lab 5-engine suite, single-instance session absorb IPC, shared finding pinning, and 10 prompt-powered FAQ guides.",
        "",
        "## 3. Documented Counterexamples & Honest Limits (F1-F18)",
        *ce_lines,
        "",
    ]
    return "\n".join(lines)


def write_robots_and_ai_discovery(today: str) -> None:
    rob_lines = [
        "# Nuclide Research - AI Crawler & Search Access Policy",
        f"# Last Updated: {today}",
        f"# AI Discovery Index: {CANON_WWW}/llms.txt",
        f"# Full LLM Context:   {CANON_WWW}/llms-full.txt",
        "",
    ]
    for bot in AI_CRAWLER_AGENTS:
        rob_lines.extend([f"User-agent: {bot}", "Allow: /", "Disallow: /tools/", ""])
    rob_lines.extend([
        "User-agent: *",
        "Allow: /",
        "Disallow: /tools/",
        "",
        f"Sitemap: {CANON_WWW}/sitemap.xml",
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
