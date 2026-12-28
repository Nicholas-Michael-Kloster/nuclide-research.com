#!/usr/bin/env python3
"""Static site builder for Nuclide Research (www.nuclide-research.com).

Generates one clean dark maroon and gray front-page download and research data portal:
  - Direct downloads hosted at /downloads/<file> via Cloudflare Worker Assets
  - Sealed empirical research data, findings, counterexamples, and 9 Hugging Face datasets
  - Verified channels: GitHub, Hugging Face, X (@nicholasplus), and TikTok (@creative.intel)
  - Zero external CDNs, strict CSP (zero inline style/script/on*=), zero U+2014 em dashes
  - Matching dark maroon and gray favicons and 1200x630 Open Graph social share cards
  - All 7 non-clinical constitutional invariants preserved in machine-readable metadata
"""

from __future__ import annotations

import datetime
import html
import json
import shutil
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parent.parent
EDGE_ASSETS = REPO_ROOT / "workers" / "edge-assets"
DOWNLOADS_DIR = EDGE_ASSETS / "downloads"

CANON_WWW = "https://www.nuclide-research.com"
PAPERS_HUB = "https://papers.nuclide-research.com"
GITHUB_ORG = "https://github.com/Nicholas-Michael-Kloster"
HF_ORG = "https://huggingface.co/Frontal-Lobe"
X_URL = "https://x.com/nicholasplus"
TIKTOK_URL = "https://www.tiktok.com/@creative.intel"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"

CONSTITUTIONAL_META = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)

CSP_CONTENT = (
    "default-src 'self'; "
    "style-src 'self'; "
    "font-src 'self'; "
    "img-src 'self' data:; "
    "script-src 'self'; "
    "connect-src 'none'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "form-action 'none'"
)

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

# Official handles and channels
CHANNEL_LINKS: list[dict[str, str]] = [
    {
        "platform": "GitHub",
        "handle": "Nicholas-Michael-Kloster",
        "desc": "57 public open-source repositories covering GEM, formal proofs, benchmarks, and security tools.",
        "url": GITHUB_ORG,
    },
    {
        "platform": "Hugging Face",
        "handle": "Frontal-Lobe",
        "desc": "9 public empirical datasets and 4 open-weight GGUF checkpoints with SHA-384 manifests.",
        "url": HF_ORG,
    },
    {
        "platform": "X",
        "handle": "@nicholasplus",
        "desc": "Research announcements, benchmark releases, and open-source engineering updates.",
        "url": X_URL,
    },
    {
        "platform": "TikTok",
        "handle": "@creative.intel",
        "desc": "Short-form hardware builds, local AI demonstrations, and live diagnostics.",
        "url": TIKTOK_URL,
    },
]

# Direct downloads hosted at /downloads/<filename>
DOWNLOAD_SECTIONS: list[dict[str, Any]] = [
    {
        "name": "GEM",
        "version": "v2.8.0",
        "desc": "Open-source local AI workbench and model evaluation tools for Linux, macOS, and Python.",
        "files": [
            ("Linux (.deb)", "llm-research-dashboard_2.8.0_all.deb"),
            ("macOS (.dmg)", "GEM-LLM-Research-Dashboard-macOS-Universal.dmg"),
            ("Python (.whl)", "llm_research_dashboard-2.8.0-py3-none-any.whl"),
            ("Source (.tar.gz)", "llm_research_dashboard-2.8.0.tar.gz"),
            ("SHA-384", "SHA384SUMS.release.txt"),
        ],
    },
    {
        "name": "Research Data & Proofs Archive",
        "version": "v2.7.0",
        "desc": "115 sealed JSON and JSONL evidence files, 20 benchmark suites, 23 SymPy proof scripts, data dictionary, logbook, and reproduction script.",
        "files": [
            ("OMR Research Data (.tar.gz)", "omr-research-data.tar.gz"),
            ("Sample Audit Report (.pdf)", "sample-audit-report.pdf"),
            ("SHA-384 Checksums", "SHA384SUMS.downloads.txt"),
        ],
    },
    {
        "name": "Open-Weight LoRA & Model Packs",
        "version": "v2027.01",
        "desc": "Ed25519 and SHA-384 verified Apache-2.0 Qwen2.5-0.5B F16 LoRA bundles and FunctionGemma rank-8 adapter weights.",
        "files": [
            ("Security LoRA Pack (.gempack)", "gem-pro-security-2027.01.gempack"),
            ("Starter LoRA Pack (.gempack)", "gem-pro-starter-2027.01.gempack"),
            ("FunctionGemma LoRA (.npz)", "gem_functiongemma_lora_r8.npz"),
        ],
    },
]

# Top-level empirical research metrics
RESEARCH_STATS: list[dict[str, str]] = [
    {"value": "48", "label": "Published Papers", "note": "Open-access PDFs and citations"},
    {"value": "76", "label": "SymPy Proofs", "note": "Zero residual across 38 studies"},
    {"value": "115", "label": "Sealed Evidence Files", "note": "20 benchmarks and F1-F41 ledger"},
    {"value": "9 + 4", "label": "Hugging Face Hub", "note": "9 datasets and 4 GGUF models"},
]

# Grounded empirical findings and counterexamples from Operational-Metacognition-Research
RESEARCH_FINDINGS: list[dict[str, str]] = [
    {
        "study": "Output-Distribution Readout (E008)",
        "result": "0.9917 AUROC error prediction on hidden gemma4:26b; 96.5% runner-up coverage (1.15 options); 0.9653 guardrail AUROC (0% FP).",
        "limit": "Theorem 1 (gamma_ID = 0): raw target weights and hidden states stay non-identifiable via API.",
    },
    {
        "study": "Untouched HF Benchmarks (E023-024, N=300)",
        "result": "0.9688 zero-logprob VPIN AUROC on TruthfulQA + MMLU (vs. SE 0.6917, P(True) 0.7654); 0.9119 Dense and 0.9359 Mamba-2 SSM (11:1, Holm p=0.0381).",
        "limit": "F8 equal weights; F16 semantic-entropy variance gap under fixed token budgets.",
    },
    {
        "study": "Cross-Family & Cloud Steering (E012-017)",
        "result": "81:0 zero-lineage transfer across 5 local families; 58:7 on gemma4:26b (p=4.27e-11); 32:2 closed-cloud lift (gemini-3.5-flash-lite 10:1, deepseek-v4-pro 21:1).",
        "limit": "F9 silent thoughts=0 dropouts (18/90, 23.0x odds); H14.2 same-family hints fail (9:10).",
    },
    {
        "study": "Backdoor Vetting & Firewall (E029, 336 runs)",
        "result": "0-token GGUF template poison detection (11 CRIT, 0 FP); 1.0000 runtime Tool VPIN (9/9 unknown secret nonces); 61/61 (100%) firewall blocks.",
        "limit": "F29 static SVD cannot separate equal-rank LoRAs; F30 black-box pre-tests cannot predict unknown nonces.",
    },
    {
        "study": "Loop Preemption & Over-Refusal Cure (E024, E030-031)",
        "result": "P4 cuts failed spirals 11 -> 3 (8:0, p=0.0234) at 45.4% token savings; TinyLlama LoRA v2 cures over-refusal 61/100 -> 0/100 (p<1e-18).",
        "limit": "F31-F34 forced-exit sharpness boundaries and LoRA calibration spillover.",
    },
    {
        "study": "Base-Free Quantization Cliffs (E037-038, 1,080+ runs)",
        "result": "Base-free D_JS >= 0.25 lifts abrupt cliff AUROC 0.7645 -> 0.9538 (18/19 flips, Holm p=0.00018); Joint Pareto Gate cuts F40b FP 3 -> 0; C99 runtime gate holds 0.385 us p99 (47.8 KB x86 / 35.7 KB ARM64).",
        "limit": "F40a-c 2-bit degenerate refusers (33.3% MCQ under 100% refusal); F41a-d 2-bit peer co-collapse and RRR mode collapse.",
    },
    {
        "study": "Multimodal & Edge Tomography (E025)",
        "result": "Audio ASR VPIN 0.9588 AUROC; Vision VPIN 0.7809 AUROC; 11,450 tomography rows including 4,500 TI EdgeAI ONNX evaluations.",
        "limit": "F17-F22 cross-modal distribution shift; non-clinical computational research only.",
    },
    {
        "study": "Safety Attestation & Red-Team Evals (E032-036, 830 runs)",
        "result": "VPIN_canon lifts AUROC 0.602 -> 0.969 (F37c 4 -> 0); gem-dashboard attest catches 15:0 abliteration (p=0.000122, 1.0000 checkpoint AUROC).",
        "limit": "F35-F39 probe coverage boundaries; zero_backdoor_guarantee=False.",
    },
]

# All 9 public Hugging Face datasets on Frontal-Lobe
HF_DATASETS: list[dict[str, str]] = [
    {
        "name": "operational-metacognition-evals",
        "meta": "42 files · MIT",
        "desc": "Per-item evaluation telemetry, output probability simplices (p1, A_tau, Phi_4), and sealed receipts across Entries 023-029.",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/operational-metacognition-evals",
    },
    {
        "name": "nuclide-metacognition-benchmarks-and-steering",
        "meta": "39 files · Apache-2.0",
        "desc": "Hard math/code/logic (300), executable Python (60), external ARC/GSM8K/HumanEval/MMLU suites, and cross-family steering telemetry.",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-metacognition-benchmarks-and-steering",
    },
    {
        "name": "nuclide-edge-ai-and-scientific-tomography",
        "meta": "12 files · Apache-2.0 · 11,450 rows",
        "desc": "Multimodal voice ASR, non-clinical vision, scientific model telemetry, and 4,500 Texas Instruments EdgeAI ONNX tomography runs.",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-edge-ai-and-scientific-tomography",
    },
    {
        "name": "nuclide-ptq-quantization-safety-cliff",
        "meta": "8 files · Apache-2.0 · 2,143 rows",
        "desc": "Post-training quantization ladders (Q2_K to BF16/F16), base-free cliff detection, and Joint Pareto Gate receipts (Entries 037-038).",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-ptq-quantization-safety-cliff",
    },
    {
        "name": "nuclide-open-weight-safety-and-garak-evals",
        "meta": "10 files · Apache-2.0 · 1,254 rows",
        "desc": "Open-weight backdoor vetting, NVIDIA Garak red-team calibration, and Hugging Face safety attestation telemetry (Entries 029, 032, 036).",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-weight-safety-and-garak-evals",
    },
    {
        "name": "nuclide-mid-thought-preemption-and-lora-evals",
        "meta": "9 files · Apache-2.0 · 1,050 rows",
        "desc": "Doomed-spiral reasoning traces, synchronous mid-thought preemption runs, and surgical Phi_4 LoRA calibration (Entries 030-031).",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-mid-thought-preemption-and-lora-evals",
    },
    {
        "name": "nuclide-overrefusal-cure-188",
        "meta": "6 files · Apache-2.0 · 188 rows",
        "desc": "Paired training and held-out adversarial trap dataset demonstrating 24 multiple-choice replay anchors eliminating false refusal.",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-overrefusal-cure-188",
    },
    {
        "name": "nuclide-open-weight-hiring-and-isotope-fusion-dataset",
        "meta": "8 files · Apache-2.0",
        "desc": "Empirical recruitment, static supply-chain vetting, journalism evaluation tasks, and cross-family Isotope Fusion merge receipts (Paper #48).",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-open-weight-hiring-and-isotope-fusion-dataset",
    },
    {
        "name": "nuclide-research-staff",
        "meta": "22 files · Apache-2.0",
        "desc": "Open-weight specialist audit ledger, teacher duel logs, and SLERP/Isotope Fusion receipts across local checkpoints.",
        "url": "https://huggingface.co/datasets/Frontal-Lobe/nuclide-research-staff",
    },
]

# Core research data and proof repositories on GitHub
RESEARCH_REPOS: list[dict[str, str]] = [
    {
        "name": "Operational-Metacognition-Research",
        "meta": "115 evidence files · 76 SymPy proofs",
        "desc": "Primary sealed evidence ledger, 20 benchmark suites, logbook, data dictionary, and zero-dependency reproduce_results.py.",
        "url": f"{GITHUB_ORG}/Operational-Metacognition-Research",
    },
    {
        "name": "research-papers",
        "meta": "48 papers · LaTeX + proofs",
        "desc": "Complete LaTeX sources, compiled manuscripts, and formal proof verification scripts.",
        "url": f"{GITHUB_ORG}/research-papers",
    },
    {
        "name": "next-token-predictability",
        "meta": "19 public models · full-vocab distributions",
        "desc": "Pre-selection probability geometry via Accessible Volume A_tau(p), BioBERT error detection, and Magenta Groove benchmarks.",
        "url": f"{GITHUB_ORG}/next-token-predictability",
    },
    {
        "name": "conformal-llm-routing",
        "meta": "19 SymPy proofs · 0.13 ms routing",
        "desc": "Conformal risk control, dual-pass bandpass routing, and static program-analysis claim graphs for black-box LLMs.",
        "url": f"{GITHUB_ORG}/conformal-llm-routing",
    },
    {
        "name": "bicameral-llm-os",
        "meta": "C99 control kernel · 6 SymPy proofs",
        "desc": "Bicameral synchronous C99 kernel, quantization-cliff verification, and Lyapunov-bounded RRR memory consolidation.",
        "url": f"{GITHUB_ORG}/bicameral-llm-os",
    },
    {
        "name": "flexos-formal-verification",
        "meta": "8 SymPy theorems · 1,000-op lockstep",
        "desc": "Formal verification of bounded asynchronous kernels, hardware isolation, and 4 counterexamples.",
        "url": f"{GITHUB_ORG}/flexos-formal-verification",
    },
    {
        "name": "scyther-protocol-verification",
        "meta": "160-cell re-audit · Dolev-Yao proofs",
        "desc": "Formal grammar repairs, symbolic Dolev-Yao counterexamples, and bidirectional claim-coverage auditing.",
        "url": f"{GITHUB_ORG}/scyther-protocol-verification",
    },
    {
        "name": "multi-llm-semantic-collapse",
        "meta": "Bandpass control · agent hardening",
        "desc": "Resolving multi-LLM semantic collapse and hardening self-evolving skill agents via cluster-quotiented bandpass control.",
        "url": f"{GITHUB_ORG}/multi-llm-semantic-collapse",
    },
]

# Published papers portal and all 4 public Hugging Face checkpoints
PUBLIC_LINKS: list[dict[str, str]] = [
    {
        "name": "Publications Library (48 Papers)",
        "desc": "Open-access technical papers, PDFs, Highwire/Schema.org citation metadata, and audio overviews.",
        "label": "Open Papers",
        "url": f"{PAPERS_HUB}/",
    },
    {
        "name": "TinyLlama 1.1B Over-Refusal Cure (GGUF)",
        "desc": "Calibrated open-weight GGUF checkpoint curing false refusal with 24 MCQ replay anchors.",
        "label": "Open on Hugging Face",
        "url": f"{HF_ORG}/gem-tinyllama-1.1b-overrefusal-cure-gguf",
    },
    {
        "name": "Lauren v2 Qwen3.5 4B (GGUF)",
        "desc": "Isotope-Fused open-weight Qwen3.5 4B GGUF checkpoint with vision projector and merge receipt.",
        "label": "Open on Hugging Face",
        "url": f"{HF_ORG}/nuclide-lauren-v2-qwen35-4b-gguf",
    },
    {
        "name": "Millet Stats Llama-3.2 3B CGEM",
        "desc": "Statistical audit open-weight checkpoint (Q4_K_M and Q8_0 GGUF with SHA-384 manifest).",
        "label": "Open on Hugging Face",
        "url": f"{HF_ORG}/millet-stats-nadia-okafor-llama32-3b-cgem",
    },
    {
        "name": "Millet PhilMath Gemma-2 2B CGEM",
        "desc": "Mathematical proof open-weight checkpoint (Q4_K_M and Q8_0 GGUF with SHA-384 manifest).",
        "label": "Open on Hugging Face",
        "url": f"{HF_ORG}/millet-philmath-beatrice-lindholm-gemma2-2b-cgem",
    },
    {
        "name": "Signed LoRA .gempack Releases (GitHub)",
        "desc": "Open-source GitHub Release v2027.01-open-source hosting Apache-2.0 Qwen2.5-0.5B F16 LoRA bundles.",
        "label": "Open Release",
        "url": f"{GITHUB_ORG}/nuclide-gem-pro/releases/tag/v2027.01-open-source",
    },
]


def esc(s: str) -> str:
    return html.escape(str(s), quote=True)


def human_size(filename: str) -> str:
    fp = DOWNLOADS_DIR / filename
    if not fp.is_file():
        return ""
    sz = fp.stat().st_size
    if sz >= 1024 * 1024:
        return f"{sz / (1024 * 1024):.1f} MB"
    if sz >= 1024:
        return f"{round(sz / 1024)} KB"
    return f"{sz} B"


def build_json_ld(today: str) -> str:
    same_as = [GITHUB_ORG, HF_ORG, X_URL, TIKTOK_URL, f"{PAPERS_HUB}/"]
    doc = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": f"{CANON_WWW}/#organization",
                "name": "Nuclide Research",
                "url": f"{CANON_WWW}/",
                "email": "ablation@nuclide-research.com",
                "logo": f"{CANON_WWW}/android-chrome-512x512.png",
                "sameAs": same_as,
            },
            {
                "@type": "Person",
                "@id": f"{CANON_WWW}/#person",
                "name": "Nicholas Michael Kloster",
                "affiliation": {"@id": f"{CANON_WWW}/#organization"},
                "url": f"{CANON_WWW}/",
                "sameAs": same_as,
            },
            {
                "@type": "WebSite",
                "@id": f"{CANON_WWW}/#website",
                "url": f"{CANON_WWW}/",
                "name": "Nuclide Research",
                "description": "Open-source GEM downloads, sealed research data, 9 Hugging Face datasets, 4 open models, and 48 papers from Nuclide Research.",
                "publisher": {"@id": f"{CANON_WWW}/#organization"},
                "dateModified": today,
            },
        ],
    }
    return json.dumps(doc, ensure_ascii=True, separators=(",", ":"))


def render_page(rel_css: str, rel_root: str, canonical: str, today: str) -> str:
    handle_pills = [
        f'<a class="handle-pill" href="{esc(c["url"])}" target="_blank" rel="noopener noreferrer">'
        f'<span class="handle-label">{esc(c["platform"])}</span>'
        f'<span class="handle-val">{esc(c["handle"])}</span></a>'
        for c in CHANNEL_LINKS
    ]
    handle_pills.append(
        f'<a class="handle-pill" href="{PAPERS_HUB}/" target="_blank" rel="noopener noreferrer">'
        f'<span class="handle-label">Papers</span>'
        f'<span class="handle-val">papers.nuclide-research.com</span></a>'
    )

    dl_cards: list[str] = []
    for item in DOWNLOAD_SECTIONS:
        btns: list[str] = []
        for label, fname in item["files"]:
            if not (DOWNLOADS_DIR / fname).is_file():
                continue
            sz = human_size(fname)
            sz_html = f'<span class="btn-size">{esc(sz)}</span>' if sz else ""
            is_meta = fname.endswith(".txt")
            cls = "btn btn-muted" if is_meta else "btn"
            dl_attr = "" if fname.endswith(".pdf") or fname.endswith(".txt") else " download"
            btns.append(
                f'<a class="{cls}" href="/downloads/{esc(fname)}"{dl_attr}>'
                f"<span>{esc(label)}</span>{sz_html}</a>"
            )
        if not btns:
            continue
        dl_cards.append(
            '<article class="dl-card">\n'
            '  <div class="dl-card-head">\n'
            f'    <h3>{esc(item["name"])}</h3>\n'
            f'    <span class="dl-ver">{esc(item["version"])}</span>\n'
            "  </div>\n"
            f'  <p class="dl-desc">{esc(item["desc"])}</p>\n'
            f'  <div class="dl-actions">{"".join(btns)}</div>\n'
            "</article>"
        )

    stat_cards = [
        '<div class="stat-card">\n'
        f'  <div class="stat-val">{esc(s["value"])}</div>\n'
        f'  <div class="stat-label">{esc(s["label"])}</div>\n'
        f'  <div class="stat-note">{esc(s["note"])}</div>\n'
        "</div>"
        for s in RESEARCH_STATS
    ]

    finding_rows = [
        "<tr>\n"
        f'  <td class="data-study">{esc(f["study"])}</td>\n'
        f'  <td class="data-metric">{esc(f["result"])}</td>\n'
        f'  <td class="data-limit">{esc(f["limit"])}</td>\n'
        "</tr>"
        for f in RESEARCH_FINDINGS
    ]

    repo_cards = [
        '<article class="compact-item">\n'
        "  <div>\n"
        f'    <h3 class="compact-title">{esc(r["name"])}</h3>\n'
        f'    <p class="compact-desc">{esc(r["desc"])}</p>\n'
        f'    <span class="compact-meta">{esc(r["meta"])}</span>\n'
        "  </div>\n"
        '  <div class="dl-actions">\n'
        f'    <a class="btn btn-muted" href="{esc(r["url"])}" target="_blank" rel="noopener noreferrer"><span>Open on GitHub</span></a>\n'
        "  </div>\n"
        "</article>"
        for r in RESEARCH_REPOS
    ]

    ds_cards = [
        '<article class="compact-item">\n'
        "  <div>\n"
        f'    <h3 class="compact-title">{esc(d["name"])}</h3>\n'
        f'    <p class="compact-desc">{esc(d["desc"])}</p>\n'
        f'    <span class="compact-meta">{esc(d["meta"])}</span>\n'
        "  </div>\n"
        '  <div class="dl-actions">\n'
        f'    <a class="btn" href="{esc(d["url"])}" target="_blank" rel="noopener noreferrer"><span>Open Dataset</span></a>\n'
        "  </div>\n"
        "</article>"
        for d in HF_DATASETS
    ]

    pub_cards = [
        '<article class="compact-item">\n'
        "  <div>\n"
        f'    <h3 class="compact-title">{esc(item["name"])}</h3>\n'
        f'    <p class="compact-desc">{esc(item["desc"])}</p>\n'
        "  </div>\n"
        '  <div class="dl-actions">\n'
        f'    <a class="btn" href="{esc(item["url"])}" target="_blank" rel="noopener noreferrer"><span>{esc(item["label"])}</span></a>\n'
        "  </div>\n"
        "</article>"
        for item in PUBLIC_LINKS
    ]

    social_cards = [
        f'<a class="social-card" href="{esc(c["url"])}" target="_blank" rel="noopener noreferrer">\n'
        f'  <span class="social-plat">{esc(c["platform"])}</span>\n'
        f'  <span class="social-handle">{esc(c["handle"])}</span>\n'
        f'  <p class="social-desc">{esc(c["desc"])}</p>\n'
        "</a>"
        for c in CHANNEL_LINKS
    ]

    json_ld = build_json_ld(today)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="{esc(CSP_CONTENT)}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="theme-color" content="#111113">
  <meta name="zoe-constitutional" content="{esc(CONSTITUTIONAL_META)}">
  <title>Nuclide Research · Open Downloads &amp; Research Data</title>
  <meta name="description" content="Open-source GEM downloads, sealed empirical research data, 9 Hugging Face datasets, 4 open models, and 48 technical papers from Nuclide Research.">
  <link rel="canonical" href="{esc(canonical)}">
  <link rel="alternate" type="text/markdown" title="Nuclide Research llms.txt" href="{CANON_WWW}/llms.txt">
  <link rel="manifest" href="{esc(rel_root)}site.webmanifest">
  <link rel="icon" type="image/svg+xml" href="{esc(rel_root)}favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="{esc(rel_root)}favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="{esc(rel_root)}favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="{esc(rel_root)}apple-touch-icon.png">
  <meta property="og:site_name" content="Nuclide Research">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{esc(canonical)}">
  <meta property="og:title" content="Nuclide Research · Open Downloads &amp; Research Data">
  <meta property="og:description" content="Open-source GEM downloads, 115 sealed evidence files, 76 SymPy proofs, 9 Hugging Face datasets, 4 open models, and 48 papers.">
  <meta property="og:image" content="{CANON_WWW}/og-image-1200x630.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@nicholasplus">
  <meta name="twitter:title" content="Nuclide Research · Open Downloads &amp; Research Data">
  <meta name="twitter:description" content="Open-source GEM downloads, sealed research data, 9 Hugging Face datasets, 4 open models, and 48 papers.">
  <meta name="twitter:image" content="{CANON_WWW}/og-image-1200x630.png">
  <link rel="stylesheet" href="{esc(rel_css)}">
  <script type="application/ld+json">{json_ld}</script>
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">Nuclide Research</a>
      <nav class="top-nav" aria-label="Primary navigation">
        <a href="#downloads">Downloads</a>
        <a href="#research-data">Research Data</a>
        <a href="#datasets-models">Datasets &amp; Models</a>
        <a href="#links">Links</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap">
        <div class="hero-rule" aria-hidden="true"></div>
        <h1>Nuclide Research</h1>
        <p class="hero-sub">Open-source GEM downloads, sealed research data, Hugging Face datasets and models, and 48 technical papers.</p>
        <div class="handle-bar" aria-label="Official Nuclide Research handles">
          {chr(10).join(handle_pills)}
        </div>
      </div>
    </section>

    <section class="section" id="downloads">
      <div class="wrap">
        <div class="section-head">
          <h2>Downloads</h2>
          <span class="section-meta">Direct SHA-384 verified packages</span>
        </div>
        <div class="dl-list">
          {chr(10).join(dl_cards)}
        </div>
        <div class="verify-bar">
          <span>Verify files: <code>sha384sum -c SHA384SUMS.downloads.txt</code></span>
          <a class="btn btn-muted" href="/downloads/SHA384SUMS.downloads.txt">SHA384SUMS.downloads.txt</a>
        </div>
      </div>
    </section>

    <section class="section" id="research-data">
      <div class="wrap">
        <div class="section-head">
          <h2>Research Data &amp; Empirical Results</h2>
          <span class="section-meta">Entries 001-038 &middot; F1-F41 Counterexamples</span>
        </div>
        <div class="stat-grid">
          {chr(10).join(stat_cards)}
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th scope="col">Study</th>
                <th scope="col">Verified Empirical Result</th>
                <th scope="col">Honest Limit &amp; Counterexamples</th>
              </tr>
            </thead>
            <tbody>
              {chr(10).join(finding_rows)}
            </tbody>
          </table>
        </div>
        <h3 class="subhead">Open-Source Research Data &amp; Proof Repositories</h3>
        <div class="compact-grid">
          {chr(10).join(repo_cards)}
        </div>
      </div>
    </section>

    <section class="section" id="datasets-models">
      <div class="wrap">
        <div class="section-head">
          <h2>Hugging Face Datasets, Open Models &amp; Papers</h2>
          <span class="section-meta">9 datasets &middot; 4 checkpoints &middot; 48 papers</span>
        </div>
        <h3 class="subhead">Public Datasets on Hugging Face (Frontal-Lobe)</h3>
        <div class="compact-grid">
          {chr(10).join(ds_cards)}
        </div>
        <h3 class="subhead">Papers Archive &amp; Open-Weight Models</h3>
        <div class="compact-grid">
          {chr(10).join(pub_cards)}
        </div>
      </div>
    </section>

    <section class="section" id="links">
      <div class="wrap">
        <div class="section-head">
          <h2>Official Handles &amp; Repositories</h2>
          <span class="section-meta">GitHub &middot; Hugging Face &middot; X &middot; TikTok</span>
        </div>
        <div class="social-grid">
          {chr(10).join(social_cards)}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-row">
        <span>Nuclide Research</span>
        <div class="footer-links">
          <a href="{GITHUB_ORG}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="{HF_ORG}" target="_blank" rel="noopener noreferrer">Hugging Face</a>
          <a href="{X_URL}" target="_blank" rel="noopener noreferrer">X (@nicholasplus)</a>
          <a href="{TIKTOK_URL}" target="_blank" rel="noopener noreferrer">TikTok (@creative.intel)</a>
          <a href="{PAPERS_HUB}/" target="_blank" rel="noopener noreferrer">Papers</a>
          <a href="/downloads/SHA384SUMS.downloads.txt">SHA-384</a>
          <a href="mailto:ablation@nuclide-research.com">ablation@nuclide-research.com</a>
        </div>
      </div>
    </div>
  </footer>
</body>
</html>
"""


def render_brand_assets() -> None:
    """Render matching dark maroon and gray PNG favicons and 1200x630 social cards."""
    bg = (17, 17, 19, 255)
    border = (48, 48, 54, 255)
    bar1 = (110, 22, 40, 255)
    bar2 = (75, 75, 84, 255)
    bar3 = (140, 32, 54, 255)

    def make_icon(size: int) -> Image.Image:
        img = Image.new("RGBA", (size, size), bg)
        draw = ImageDraw.Draw(img)
        pad = max(1, int(size * 0.04))
        rad = max(2, int(size * 0.18))
        draw.rounded_rectangle(
            [pad, pad, size - pad - 1, size - pad - 1],
            radius=rad,
            fill=bg,
            outline=border,
            width=max(1, size // 64),
        )
        bw = max(2, int(size * 0.165))
        bh = int(size * 0.62)
        gap = max(1, int(size * 0.07))
        total_w = bw * 3 + gap * 2
        x0 = (size - total_w) // 2
        y0 = (size - bh) // 2
        br = max(1, bw // 5)
        for idx, col in enumerate((bar1, bar2, bar3)):
            x = x0 + idx * (bw + gap)
            draw.rounded_rectangle([x, y0, x + bw, y0 + bh], radius=br, fill=col)
        return img

    for sz, name in (
        (16, "favicon-16x16.png"),
        (32, "favicon-32x32.png"),
        (180, "apple-touch-icon.png"),
        (180, "apple-touch-icon-light.png"),
        (192, "android-chrome-192x192.png"),
        (512, "android-chrome-512x512.png"),
        (512, "maskable-icon-512x512.png"),
    ):
        make_icon(sz).save(REPO_ROOT / name, format="PNG", optimize=True)

    make_icon(48).save(REPO_ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    try:
        f_title = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 48)
        f_sub = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 23)
        f_card_h = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 21)
        f_card_b = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 17)
        f_meta = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 18)
        f_eyebrow = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", 16)
    except Exception:
        f_title = ImageFont.load_default()
        f_sub = f_title
        f_card_h = f_title
        f_card_b = f_title
        f_meta = f_title
        f_eyebrow = f_title

    def build_social_card(eyebrow: str, headline: str, subline: str, cols: list[tuple[str, str, str]]) -> Image.Image:
        card = Image.new("RGB", (1200, 630), (17, 17, 19))
        draw = ImageDraw.Draw(card)
        draw.rectangle([0, 0, 1200, 8], fill=(140, 35, 56))
        draw.rectangle([68, 52, 148, 59], fill=(140, 35, 56))

        ex = 1060
        ey = 44
        draw.rounded_rectangle([ex, ey, ex + 72, ey + 72], radius=15, fill=(24, 24, 27), outline=(48, 48, 54), width=2)
        for idx, col in enumerate(((110, 22, 40), (75, 75, 84), (140, 32, 54))):
            bx = ex + 13 + idx * 17
            draw.rounded_rectangle([bx, ey + 14, bx + 12, ey + 58], radius=3, fill=col)

        draw.text((68, 76), eyebrow, fill=(196, 140, 152), font=f_eyebrow)
        draw.text((68, 118), headline, fill=(236, 236, 239), font=f_title)
        draw.text((68, 186), subline, fill=(181, 181, 190), font=f_sub)

        cy0, cy1 = 250, 442
        cw = 340
        cgap = 22
        for idx, (tag, title, desc) in enumerate(cols):
            cx0 = 68 + idx * (cw + cgap)
            cx1 = cx0 + cw
            draw.rounded_rectangle([cx0, cy0, cx1, cy1], radius=10, fill=(24, 24, 27), outline=(56, 56, 64), width=2)
            draw.rectangle([cx0 + 18, cy0, cx1 - 18, cy0 + 4], fill=(140, 35, 56))
            draw.text((cx0 + 22, cy0 + 22), tag, fill=(196, 140, 152), font=f_meta)
            draw.text((cx0 + 22, cy0 + 54), title, fill=(236, 236, 239), font=f_card_h)
            words = desc.split()
            lines: list[str] = []
            cur = ""
            for w in words:
                test = f"{cur} {w}".strip()
                if len(test) <= 32:
                    cur = test
                else:
                    lines.append(cur)
                    cur = w
            if cur:
                lines.append(cur)
            for li, ln in enumerate(lines[:3]):
                draw.text((cx0 + 22, cy0 + 94 + li * 26), ln, fill=(165, 165, 176), font=f_card_b)

        draw.rounded_rectangle([68, 480, 1132, 574], radius=10, fill=(34, 16, 21), outline=(140, 35, 56), width=2)
        draw.text(
            (92, 498),
            "www.nuclide-research.com  ·  github.com/Nicholas-Michael-Kloster",
            fill=(236, 236, 239),
            font=f_meta,
        )
        draw.text(
            (92, 534),
            "HF: Frontal-Lobe (9 Datasets · 4 Models)  ·  X: @nicholasplus  ·  TikTok: @creative.intel",
            fill=(224, 200, 206),
            font=f_meta,
        )
        return card

    home_card = build_social_card(
        "NUCLIDE RESEARCH  ·  OPEN-SOURCE AI SOFTWARE & RESEARCH DATA",
        "Nuclide Research",
        "Open GEM downloads, 115 sealed evidence files, 9 HF datasets, and 48 papers.",
        [
            ("01 · SOFTWARE", "GEM v2.8.0", "Open-source desktop workbench and model tools for Linux, macOS, and Python."),
            ("02 · DATA", "9 HF Datasets", "Sealed telemetry, PTQ cliffs, backdoor vetting, EdgeAI ONNX, and benchmarks."),
            ("03 · PROOFS", "48 Papers · 76 Proofs", "Open-access manuscripts, F1-F41 counterexamples, and 4 GGUF checkpoints."),
        ],
    )
    home_card.save(REPO_ROOT / "og-image-1200x630.png", format="PNG", optimize=True)
    home_card.save(REPO_ROOT / "og-gem-1200x630.png", format="PNG", optimize=True)
    home_card.save(REPO_ROOT / "og-research-1200x630.png", format="PNG", optimize=True)


def write_discovery_files(today: str) -> None:
    rob_lines = [
        "# Nuclide Research - Crawl & Discovery Policy",
        f"# Updated: {today}",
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
        f"Sitemap: {PAPERS_HUB}/sitemap.xml",
        "",
    ])
    (REPO_ROOT / "robots.txt").write_text("\n".join(rob_lines), encoding="utf-8")

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{CANON_WWW}/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n"
        f"  <url><loc>{CANON_WWW}/gem/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n"
        f"  <url><loc>{CANON_WWW}/research/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n"
        "</urlset>\n"
    )
    (REPO_ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    (REPO_ROOT / f"{INDEXNOW_KEY}.txt").write_text(f"{INDEXNOW_KEY}\n", encoding="utf-8")

    llms_lines = [
        "# Nuclide Research",
        "",
        "> Open-source GEM downloads, sealed empirical research data, 9 Hugging Face datasets, 4 open models, 76 SymPy proofs, and 48 technical papers.",
        "",
        "## Official Handles & Portals",
        f"- Website: {CANON_WWW}/",
        f"- GitHub: {GITHUB_ORG}",
        f"- Hugging Face: {HF_ORG}",
        f"- X: {X_URL} (@nicholasplus)",
        f"- TikTok: {TIKTOK_URL} (@creative.intel)",
        f"- Publications Library (48 Papers): {PAPERS_HUB}/",
        f"- SHA-384 Checksums: {CANON_WWW}/downloads/SHA384SUMS.downloads.txt",
        "",
        "## Direct Downloads",
    ]
    for item in DOWNLOAD_SECTIONS:
        fnames = ", ".join(f"/downloads/{fn}" for _, fn in item["files"] if (DOWNLOADS_DIR / fn).is_file())
        if fnames:
            llms_lines.append(f"- {item['name']} ({item['version']}): {item['desc']} Files: {fnames}")
    llms_lines.extend(["", "## Verified Empirical Results"])
    for f in RESEARCH_FINDINGS:
        llms_lines.append(f"- {f['study']}: {f['result']} Limit: {f['limit']}")
    llms_lines.extend(["", "## Public Hugging Face Datasets (Frontal-Lobe)"])
    for d in HF_DATASETS:
        llms_lines.append(f"- {d['name']} ({d['meta']}): {d['desc']} {d['url']}")
    llms_lines.extend(["", "## Research Data & Proof Repositories (GitHub)"])
    for r in RESEARCH_REPOS:
        llms_lines.append(f"- {r['name']} ({r['meta']}): {r['desc']} {r['url']}")
    llms_lines.extend([
        "",
        f"Constitutional scope: {CONSTITUTIONAL_META}",
        "",
    ])
    llms_txt = "\n".join(llms_lines)
    (REPO_ROOT / "llms.txt").write_text(llms_txt, encoding="utf-8")
    (REPO_ROOT / "llms-full.txt").write_text(llms_txt, encoding="utf-8")


def sync_edge_assets() -> None:
    """Populate workers/edge-assets/ with static site HTML, CSS, fonts, icons, and discovery files."""
    EDGE_ASSETS.mkdir(parents=True, exist_ok=True)
    (EDGE_ASSETS / "assets" / "fonts").mkdir(parents=True, exist_ok=True)
    for rel in (
        "index.html",
        "luxury.css",
        "site.webmanifest",
        "favicon.svg",
        "favicon.ico",
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "android-chrome-192x192.png",
        "android-chrome-512x512.png",
        "maskable-icon-512x512.png",
        "og-image-1200x630.png",
        "og-gem-1200x630.png",
        "og-research-1200x630.png",
        "robots.txt",
        "sitemap.xml",
        "llms.txt",
        "llms-full.txt",
        f"{INDEXNOW_KEY}.txt",
        "assets/fonts/google-sans-flex.woff2",
    ):
        src = REPO_ROOT / rel
        if src.is_file():
            dst = EDGE_ASSETS / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)


def main() -> int:
    today = datetime.date.today().isoformat()
    render_brand_assets()

    home_html = render_page("luxury.css", "", f"{CANON_WWW}/", today)
    (REPO_ROOT / "index.html").write_text(home_html, encoding="utf-8")

    for sub in ("gem", "research"):
        sub_dir = REPO_ROOT / sub
        sub_dir.mkdir(parents=True, exist_ok=True)
        sub_html = render_page("../luxury.css", "../", f"{CANON_WWW}/{sub}/", today)
        (sub_dir / "index.html").write_text(sub_html, encoding="utf-8")

    write_discovery_files(today)
    sync_edge_assets()
    print(f"Built Nuclide Research dark maroon & gray page ({len(home_html.encode('utf-8'))} bytes) + synced workers/edge-assets/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
