#!/usr/bin/env python3
"""Generate `assets/nuclide-repos-catalog.js` uniting all Nuclide Research software
(active software, reference archives, workstation utilities including BARE and aimap, and
audited Google Drive downloadable releases) for the Software Directory.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
DRIVE_MANIFEST_PATH = REPO_ROOT / "tools" / "drive_software_manifest.json"
DEFAULT_DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH"


def _prog_slug(name: str) -> str:
    return re.sub(r"[^a-zA-Z0-9._-]+", "-", name).strip("-").lower()

# 1. All 23 Active Public GitHub Repositories (verified HTTP 200 & visibility=public)
GITHUB_ACTIVE: list[tuple[str, str, str, str]] = [
    ("ablation", "security", "Python / C / Z3 / GEM", "AI-assisted reverse engineering (AIARE) platform across 39+ ISAs, 343+ passes, 6-layer cyber-physical analyzers, Split Conformal BERT+Jaccard vulnerability & homolog matcher (3,379/3,379 tests), and 91.26% Edmonds-Karp CFG min-cut slicing."),
    ("avf-doctor", "security", "Python / ELF / APK / SARIF", "Zero-dependency Android 16 AVF Linux Terminal, 16 KiB ARM64 ELF/APK alignment, VirtIO topology, and ADB posture auditor with SHA-384 Merkle receipts and SARIF 2.1.0 export (17/17 tests)."),
    ("ablation-edge", "security", "HTML5 / Vanilla JS / PWA", "Zero-server offline mobile and browser binary, APK, IPA, and ELF triage PWA with in-browser 16 KiB PT_LOAD checks, 48-block Shannon entropy SVG, and single-file dist/ablation-edge.html (7/7 tests)."),
    ("esim-sgp22-lint", "security", "Python / ASN.1 BER-TLV", "Zero-dependency offline GSMA SGP.22 eSIM LPA activation-code, bounded ASN.1 BER-TLV profile metadata, and Android dumpsys euicc/isub linter with SHA-384 receipts and PII redaction (17/17 tests)."),
    ("atau-proxy", "ai", "Python / OpenAI Proxy / HUD", "Zero-dependency local LLM logprob metacognition proxy computing Accessible Volume A_tau(p), Kloster K_phi(p), Section 8.3 top-K tail-mass envelopes, Theorem 13 collision fallback, and a zero-CDN AMOLED HUD (10/10 tests)."),
    ("Zoe", "ai", "Python / C99 / Rust / WebGL2", "Unified local-first white-box cognitive workstation, 9-Sister Honeycomb OS partitions, 17 Kloster equations, 8-book inverse spine, Protective Proxy v2.1 bridge (:8770, Paper #29 Dual-Pass BandpassSlate 0.095 ms router, Lopez de Prado No-Trade Gate, Dominator CLR + Hawkes/CUSUM taint breaker, online ACI, & 3-family stereo entity collision), Dorothy 3D Brain Observatory, and bare-metal edge_core."),
    ("research-papers", "papers", "LaTeX / PDF / SHA-256", "Archive of all 40 Nuclide Research publications organized in per-project folders with LaTeX sources, SymPy proofs, and cryptographic checksums."),
    ("conformal-llm-routing", "papers", "LaTeX / SymPy / TikZ / SHA-384", "NeurIPS/ICML-style cs.LG/cs.CL research paper v1.4.0 (Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs, 23 pages) and 19-result zero-residual SymPy proof packet uniting 0.13 ms dual-pass Capped-Tsallis bandpass routing, meta-labeled no-trade gating (186/200 blind 26B match, 0.9917 zero-logprob error AUROC, +51 net upward 26B lift from 53.7% to 70.7% on N=300 hard algorithmic queries at p=4.27e-11 vs. -1 same-family control, 5-vendor zero-lineage local transfer across Alibaba 30B MoE, Mistral 8B Dense, NVIDIA Mamba-2 4B SSM, Microsoft Phi-4 14B, and IBM Granite 3B at 81 rescues and 0 losses across 450 queries, and 2-provider closed-cloud steering across Google Cloud and DeepSeek Cloud at 32:2 across 270 queries, p=6.94e-8, tracking hidden reasoning tokens at rho=+0.456), open-ended executable Python synthesis (N=60, 598 sandbox tests; naive dump 2:7 vs. gated witness 4:3; cross-cloud peer stereo 0.896/0.847 error AUROC at 60% silence), Halbwachs synchronous observer verification (0 violations, 6->3 weak bisimulation), static program-analysis claim graphs, and 3-family collision conformal claim filtering (Claim F1 0.602 -> 0.881, Holm p=7.75e-6)."),
    ("zoe-metacog-gate", "ai", "Python / C99 / Rust", "Zero-cost-first 4-tier operational metacognition cascade and Schur-convex white-box Top-K gate (18.96x Two-Gear speedup, 17% -> 79% zero-log() local routing)."),
    ("LLM-Research-Dashboard", "ai", "Python / GTK3 / Swift / C# WPF / SQLite WAL / SHA-384", "GEM (LLM Research Dashboard v2.1.0): native Linux (GTK3 + VTE + Cairo .deb), Apple macOS (1.0 MB Universal Swift + SwiftUI + AppKit + Darwin forkpty .dmg, arm64 + x86_64), and Windows (C# .NET 8 WPF + Win32 ConPTY installer and portable bundle) workbench for black-box interpretability, behavioral tomography, conformal steering, AI auditing, red-teaming, agentic tool-taint, CoT faithfulness, and formal runtime verification. Includes the bundled 1.41 MB pure-NumPy 270M FunctionGemma LoRA coprocessor (24/24 held-out GEM-8 accuracy, 0/24 spillover, 0.85s install), live incremental micro-LoRA repair inside GEM, ALGOL-60 BNF/GBNF grammar verifier locking Zoe escalation at 4/4, 0-peer perturbation seismograph (gem-dashboard seismograph, 10/12 hallucination detection solo), F13 prompt-subtracted novel-token Jaccard, F14 pure-NumPy mixed-precision Q4_0 + F16 GGUF LoRA patcher (mean cos=0.99997, 12:0 solo rescue), single-instance CLI session absorb IPC + shared collaborator pinning, the 5-engine Frontier AI Lab suite (Checkpoint A/B regression diffing, 4-category Red-Teaming, ABLATION Cooper-Harvey-Kennedy dominator-tree Agentic Tool-Call Taint firewall, CoT Faithfulness auditing, and optional White-Box logit-lens + SAE feature streaming), SHA-384 verified one-line macOS curl and Windows PowerShell installers, Homebrew Cask, Scoop, and Winget v1.6 manifests, a 6-phase AI agent Installation/Safety/Optimization Prompt (INSTALL_PROMPT.md), 3 RAM-checked Starter Model Kits, 10 copy-paste Prompt-Powered FAQ guides, Burp-style 5-tab Model & Provider Setup Dialog, CherryTree SQLite WAL storage (63,766 ev/s across 50,000 rows, 27.2 ms p95 on 20,000-row GUI bursts), 6 bundled OMR suites, 14 zero-residual proofs, 30/30 GTK3 checks, 9/9 live native Swift macOS + 9/9 live native C# Windows CI self-tests, and 103/103 verified standalone tests."),
    ("Operational-Metacognition-Research", "ai", "Python / C99 / SymPy / LaTeX / SHA-384", "Black-box steering of closed-source Google Cloud and DeepSeek Cloud endpoints using ABLATION reverse-engineering graph passes, fixing 81 mistakes across five rival local architectures, with the full raw session record (50 session images, 10 screencasts in media/captures), chronological TIMELINE.md of 23 milestones linking every proof and dataset, full GEM v2.1.0 Frontier AI Lab & Edge Coprocessor parity (bundled 1.41 MB FunctionGemma LoRA 24/24 + 0/24 spillover, live micro-LoRA repair, ALGOL-60 BNF/GBNF lock 4/4, 0-peer perturbation seismograph, F13 novel-token Jaccard, F14 mixed-precision F16 GGUF patcher, single-instance CLI absorb IPC, 5-engine Frontier Lab suite, Burp-style Setup, SQLite WAL + CherryTree, Starter Kits, INSTALL_PROMPT.md, and native Linux/macOS Swift/Windows C# WPF releases), and 5-surface Gemini accessibility. Zero-cloud-token Operational Metacognition & Epistemic Reverse Engineering suite v2.7.0 (zoe-mode, gem-omr, gem-dashboard, zoe-mode proxy --session-taint) uniting 22 entries in RESEARCH_LOGBOOK.md, 10-stop STORYBOARD.md, merged paper.pdf, zero-dependency reproduce_results.py, 52 zero-residual SymPy theorems across 14 proof suites, 14 formal Counterexamples (F1-F14), 17 local open-weight models (9 vendor families), and 4 commercial closed-cloud endpoints (Google Cloud + DeepSeek Cloud): Entry 013 Dual-Pass BandpassSlate (0.1265 ms, 186/200 blind 26B match, 0.9917 error AUROC), Entry 014 N=300 hard upward steering lifting live 26B 53.7% to 70.7% (+51 net, p=4.27e-11 vs. -1 same-family), Entry 015 v2.3 F8 fix lifting closed-cloud gemini-3.5-flash-lite 86.7% to 96.7% (10:1, p=0.0117, Counterexample F9 23x odds), Entries 016 & 017A 5-vendor local zero-lineage transfer (81:0 across 450 queries, Holm p<=0.0015) plus 2-provider closed-cloud steering (32:2 across 270 queries, p=6.94e-8; deepseek-v4-pro 67.8%->90.0%; deepseek-flash hidden reasoning rho=+0.456), Entry 017B open-ended Python synthesis (N=60, 598 sandbox tests; Cross-Cloud Peer Stereo 0.896/0.847 AUROC at 60% silence), Entry 018 Halbwachs synchronous observer verification (0 violations, 6->3 weak bisimulation), Entries 019-022 edge coprocessor tomography, live micro-LoRA & TinyLlama hallucination autopsy (F10 FunctionGemma 14/14 BLOCK_EXFIL; F11 EmbeddingGemma 0.9987 RAG vs. 0.354-0.486 polarity blindness; F12 llama.cpp SPM vs. BPE tokenizer shift; held-out GEM-8 9/24->23/24->24/24 = 100.0%, 0/24 spillover; F13 prompt-echo overlap inflation fixed to 8/8 true rescue & 0/8 false abstains; F14 Q4_0 LoRA erasure cos=0.091 fixed via mixed Q4_0+F16 GGUF cos=0.99997 cutting unseen adversarial failures 16/16->4/16 = 12:0 solo, p=0.000488; 0-peer seismograph 10/12; 22-layer logit lens 2.2x Phi_4 separation; full GEM stack 24/24), 3-family stereo collision (Claim F1 0.602->0.881), Dominator CLR + Hawkes/CUSUM (-83.3% to -100.0% snowballs), and 251+ verified tests across 39 suites."),
    ("graphics-environment-manager", "gem", "Python / Cairo / GTK / VDI", "Modernized GEM Spatial IR and signed little-endian VDI metafile graphical execution SDK with deterministic geometric verification (gem_stress 65/65, gtk_stress 36/36)."),
    ("cerotto", "security", "C11 / Python / SHA-384", "Read-only digital forensics (DFIR) record carver, auditd monitor, and append-only SHA-384 Merkle evidence ledger integrated with GEM."),
    ("kevlar", "security", "Python / MCP Proxy", "Fail-closed zero-trust Model Context Protocol (MCP) firewall, Content Disarm & Reconstruction (CDR), and DLP tool-bus proxy."),
    ("nuclide-cryptogate", "security", "Python / CycloneDX / SARIF", "Offline CNSA 2.0 post-quantum cryptography readiness auditor emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 security reports (includes pdf-signature-toolkit)."),
    ("nuclide-workbench", "gem", "Python / Desktop / CLI", "Unified side-by-side desktop and CI security workbench orchestrating binary static triage, KEVLAR MCP audits, CEROTTO ledgers, CryptoGate scans, and Zoe Lab Vault redaction."),
    ("zoe-frontier-os", "os", "Linux / UEFI / KVM / Python", "Side-by-side security workstation operating environment pairing isolated host forensics with 4 MB UMA shared-memory airlock and white-box signals."),
    ("SafeConvert", "safety", "PWA / Android / Swift 6 / WebCrypto", "Humanitarian zero-network personal-safety utility disguised as a precision offline unit converter with PBKDF2-SHA256 AES-256-GCM vault and <1 ms Escape zeroization."),
    ("maison-zoe-hardware", "hardware", "OpenSCAD / STL / DXF", "Consolidated assistive assistive CAD monorepo uniting 5 upper/lower-limb exoskeleton, binocular optics, smart-textile, and precision enclosure kits (109/109 geometry tests)."),
    ("fieldglass", "hardware", "Python / Optics / SVG / Braille", "GPS-scrubbed optical specimen and focus-stacking tomography instrument driven by Kloster A_tau(p) focus curves, 4K vector plates, and 2x4 tactile Unicode Braille."),
    ("zoe-aza", "gem", "Python / Audio DSP / Vector UI", "Synchronized local acoustic signals, vector layout, and operational metacognition studio."),
    ("Lume", "gem", "C++20 / CUDA / Swift 6 / Android / PWA", "Lume 2.0 native C++20 and unified CUDA/AVX2 neural voice reader, OPF-ordered EPUB/PDF book player, 24+ calibrated voice profiles, live 64-bin spectrum, and real-time PortAudio 5-band parametric equalizer studio across Ubuntu, Linux, Windows, macOS, Android, and iOS."),
    ("nuclide-research.com", "gem", "HTML5 / CSS3 / Vanilla JS / Python", "Zero-CDN Digital Research GEM OS Master Portfolio & Research Observatory with real DRI GEM WOFF2 fonts, DESKHI.ICN icons, and SHA-384 Merkle sealing."),
    ("Nicholas-Michael-Kloster", "gem", "SVG / Markdown", "Declarative zero-beacon GitHub Profile Hub and 16-curve Astroidal Caustic vector architecture cards."),
]

# 2. All 18 Public Reference Archive GitHub Repositories (verified HTTP 200 & visibility=public)
GITHUB_ARCHIVES: list[tuple[str, str, str, str]] = [
    ("Zoe-Autonomy", "ai", "Python / LaTeX", "Foundational Accessible Volume A_tau(p) and bounded operational autonomy reference implementation and proofs."),
    ("next-token-predictability", "ai", "Python / PyTorch", "Measuring the Pre-Selection Geometry of Language Model Decisions via Accessible Volume across 19 saved public models spanning 5 orders of vocabulary scale (30 to 250,002 tokens)."),
    ("brain-gem", "gem", "Python / GEM VDI", "Standalone Bayesian field notebook with deterministic and stochastic chambers and hash-chained memory."),
    ("gem-helen", "gem", "Python / HELEN Calibration", "1,920-observation HELEN calibration and Theorem 15 cross-family Brier diversity workbench inside GEM."),
    ("Zoe-Swellmark-Suite", "gem", "Python / Bandpass KKT", "Deterministic 0-token Mesoscopic Bandpass Creativity Optimization, Capped-Tsallis p*(x) solver, Poetic Resonance R(w), and 10-Law Creative Director linter."),
    ("zoe-visual-archive", "gem", "SVG / Vector Plates", "Archival vector illustrations, illuminated fine-press broadsides, and geometric diagrams."),
    ("zoe-creative-6pack", "gem", "HTML5 / Canvas / SVG", "Six zero-CDN interactive creative exhibitions (Sovereign, Lens, Forms, Vigil, Woodcuts, Atelier Hub)."),
    ("zoe-frontier-cinema", "gem", "WebM / SVG / Audio", "Procedural vector cinema and sonification studies driven by live Kloster Accessible Volume trajectories."),
    ("zoe-voice", "ai", "Python / Kokoro / Whisper", "Offline local Kokoro TTS studio, 5-band spectral equalizer, faster-whisper ASR bridge, and Atari cymatics converter."),
    ("zoe-acoustic-bridge", "hardware", "Python / PipeWire / DSP", "Local zero-cloud acoustic, speech, and sign-language accessibility bridge."),
    ("pdf-signature-toolkit", "security", "Python / PKCS#7 / X.509", "Offline detached PKCS#7 and cryptographic SHA-384 document sealing utility for papers and advisories."),
    ("zoe-gentle-arm", "hardware", "OpenSCAD / STL / DXF", "assistive assistive upper-limb passive support exoskeleton CAD package (consolidated into maison-zoe-hardware)."),
    ("zoe-gentle-stride", "hardware", "OpenSCAD / STL / DXF", "assistive assistive lower-limb gait support CAD package (consolidated into maison-zoe-hardware)."),
    ("zoe-binocular-eye", "hardware", "OpenSCAD / Optics", "Stereo binocular optical mount and triangulation fixture CAD package (consolidated into maison-zoe-hardware)."),
    ("zoe-jewelry-case", "hardware", "OpenSCAD / Precision Joinery", "Parametric micro-instrument and wearable sensor enclosure CAD kit (consolidated into maison-zoe-hardware)."),
    ("zoe-smart-textiles", "hardware", "CAD / Conductive Routing", "assistive wearable sensing textile trace templates and strain-relief fixtures (consolidated into maison-zoe-hardware)."),
    ("Ablation-Tool", "security", "Portfolio Archive", "Historical security research portfolio and early Ablation release snapshot."),
    ("Chalkboard", "papers", "Markdown / Templates", "Engineering specifications, research prompts, and architectural templates."),
]

# 3. Google Drive & Research Drive Vault Repositories & Local Workstation Suites (146 repositories/suites)
DRIVE_AND_LOCAL_REPOS: list[tuple[str, str, str, str, str]] = [
    # (name, category, source_vault, stack, summary)
    ("AI-LLM-Infrastructure-OSINT", "ai-infra", "Google Drive archive", "Python / Population Atlas", "Population-scale exposed AI infrastructure survey spanning 33 attack surface domains, 111 platforms, 12 Threat Briefings, and 537 redacted field reports."),
    ("ai_llm_redteam_operator", "ai-infra", "Google Drive archive", "Python / Red Team Agent", "Operator-grade AI and LLM infrastructure assessment loop verifying asymmetric auth gating, RAG tenant isolation, and gateway header stripping."),
    ("ai-asm", "ai-infra", "Google Drive archive", "Markdown / AI-ASM", "Nuclide AI Attack Surface Management program index mapping 11 discovery, fingerprinting, scoring, and validation pillars to shipped tools."),
    ("ai-recon", "ai-infra", "Google Drive archive", "Python / Fingerprinting", "Zero-exploitation passive protocol fingerprinter distinguishing platform identity banners from verified unauthenticated exposure."),
    ("aimap", "ai-infra", "Google Drive software release", "Go / AI-ASM Scanner", "Fast vulnerability scanner for AI and ML infrastructure with 258 service fingerprints across 27 categories, 71 deep enumerators, and 14 port profiles."),
    ("aimap-fast", "ai-infra", "Google Drive software release", "Go / Lock-Free Scanner", "High-throughput Go active scanner using lock-free CAS and Bloom deduplication for rapid pre-enumeration triage."),
    ("tiptoe", "ai-infra", "Google Drive software release", "Go / Quiet Scanner", "Congestion-controlled AI infrastructure prober with passive-first recon, TCP-style exponential backoff, and phi-accrual block detection."),
    ("VisorSD", "visor", "Google Drive software release", "Go / Shodan AI-ASM", "22-query Shodan exposure scanner across 6 named AI stacks with org, ASN, and CIDR scoping and structured JSON/CSV output."),
    ("JAXEN", "ai-infra", "Google Drive software release", "Go / SQLite Harvest", "Stateful Shodan harvest platform with SQLite asset database, AI/ML dork workflows, TLS cert forensics, and CIDR diffing."),
    ("herald", "ai-infra", "Google Drive software release", "Go / Auth Prober", "Declarative YAML HTTP auth-probe runner verifying exposure posture across 11 AI platforms with NDJSON output."),
    ("scanner", "ai-infra", "Google Drive software release", "Go / Banner Scanner", "Active TCP and TLS banner scanner with lock-free CAS and Bloom deduplication (~176 full-handshake probes/sec)."),
    ("menlohunt", "ai-infra", "Google Drive software release", "Go / GCP AI-ASM", "Zero-knowledge five-phase GCP perimeter scanner featuring automated subset-sum attack-chain detection (~15s per host)."),
    ("recongraph", "ai-infra", "Google Drive software release", "Python / Provenance Graph", "Seed-polymorphic reconnaissance engine accepting 6 seed types (IP, CIDR, domain, ASN, cert FP, banner) with typed provenance and drift detection."),
    ("nu-recon", "ai-infra", "Google Drive software release", "Python / Host Recon", "Single-host passive reconnaissance CLI combining reverse DNS, Shodan, TLS certs, crt.sh, and threat graph summary into one JSON report."),
    ("tome", "ai-infra", "Google Drive software release", "Go / OSINT Engine", "Technical OSINT Mining Engine packing canonical AI/ML platform dorks, aimap probe profiles, and confidence-scored passive fingerprints."),
    ("nuclide-atlas", "ai-infra", "Google Drive software release", "Python / Stack Graph", "Maps local, Docker, or Kubernetes LLM stacks as a live dependency graph covering models, RAG stores, tools, agents, and blast radius."),
    ("pharos", "ai-infra", "Google Drive software release", "Python / Two-Layer Agent", "Autonomous seven-phase offensive research orchestrator driving aimap, BARE, VisorScuba, VisorRAG, VisorCorpus, VisorAgent, VisorLog, and Cortex."),
    ("injection-gate", "ai-infra", "Google Drive software release", "Python / Stdlib Gate", "Deterministic proposal-gate-execute enforcement layer bounding prompt-injection blast radius in tool-using LLM agents without calling a model."),
    ("capo", "ai-infra", "Google Drive software release", "Python / Policy Linter", "Config-time zero-touch CApability POlicy linter failing CI builds when an untrusted agent surface can reach restricted tools."),
    ("sentinel", "ai-infra", "Google Drive software release", "Python / KEV Pipeline", "CVE-reactive exposure pipeline polling CISA KEV and NVD, cross-referencing surveyed AI/ML hosts, scoring P1-P4, and routing to VisorLog."),
    ("winnow", "ai-infra", "Google Drive software release", "Python / FP Screen", "Codified false-positive filter tagging aimap and menlohunt candidates PASS, REFUTED, or DOWNGRADE against Nuclide methodology rules."),
    ("nash-recon", "ai-infra", "Google Drive software release", "Python / Game Theory", "Prioritizes AI-infrastructure hosts by deviation from empirical population auth-posture equilibrium (Nash 1950 mass-action scoring)."),
    ("throttlecheck", "security", "Google Drive software release", "Go / Rate-Limit Audit", "Verifies login endpoints enforce rate-limit and lockout controls by sending a single fixed bogus credential without password guessing."),
    ("safety-stream", "ai", "Google Drive software release", "Go / SSE Monitor", "Live Server-Sent Events dashboard streaming a model's layered safety reasoning turn by turn with Shell, Python, Go, and Node emitters."),
    ("js-extractor", "ai-infra", "Google Drive software release", "Python / SPA Harvester", "Population-scale SPA bundle harvester with SHA-256 deduplication and 26-rule secret detection emitting NDJSON for VisorLog."),
    ("osint-platoon", "ai-infra", "Google Drive software release", "Python / Multi-Squad", "Multi-agent OSINT orchestration framework modeled on ATP 3-21.8 doctrine with 4 async squads, SPOT/SALUTE reports, and pivot replanning."),
    ("nuclide-method", "ai-infra", "Google Drive software release", "Shell / Methodology", "Published 6-phase Nuclide AI-infrastructure verification methodology and 22-category scoring rubric separating candidates from verified findings."),
    ("nuclide-asset-schema", "visor", "Google Drive software release", "JSON Schema 2020-12", "Canonical interoperable asset-record schema uniting identity, services, attribution, classification, findings, and lifecycle across all Visor tools."),
    ("mcp-supply-chain-research", "ai-infra", "Google Drive security archive", "Python / MCP / AST", "Empirical study of Model Context Protocol unpinned npx/uvx supply-chain risks, slopsquatting, and indirect prompt injection."),
    ("milvscan", "ai-infra", "Google Drive security archive", "Go / Vector DB Audit", "Unauthenticated Milvus vector database enumeration scanner covering fingerprinting, collection listing, and PII exposure checks."),
    ("chromascan", "ai-infra", "Google Drive archive", "Go / Vector DB Audit", "Unauthenticated ChromaDB enumeration scanner performing fingerprinting, collection discovery, PII checks, and write-canary verification."),
    ("qdrantscan", "ai-infra", "Google Drive software release", "Go / Vector DB Audit", "Unauthenticated Qdrant enumeration scanner detecting exposed snapshots, exfiltration primitives, and payload PII."),
    ("weavscan", "ai-infra", "Google Drive security archive", "Go / Vector DB Audit", "Unauthenticated Weaviate enumeration scanner verifying GraphQL and REST schema and collection data exposure."),
    ("vscan", "ai-infra", "Google Drive security archive", "Go / Vector & RAG", "Unified vector-store and RAG retrieval-boundary fingerprinting and posture verification CLI."),
    ("surreal-sentinel", "ai-infra", "Google Drive software release", "Python / SurrealDB", "Fingerprint-only hardening auditor for SurrealDB deployments producing graded remediation checklists without reading stored records."),
    ("surrealdb-research", "ai-infra", "Google Drive security archive", "Rust / Python", "Schema permission and record-level auth boundary test harness for multi-tenant SurrealDB AI backends."),
    ("QuestDB-Information-VDT", "ai-infra", "Google Drive archive", "SQL / Time-Series", "High-throughput signals ingestion and vulnerability disclosure tracking schema bench."),
    ("gatecheck", "security", "Google Drive archive", "Go / Gateway Audit", "Auth-bypass auditor for AI inference gateways testing forged proxy headers, unsigned tokens, and path normalization."),
    ("api-encryption-detector", "security", "Google Drive archive", "Python / TLS & Crypto", "Static and passive transport analyzer detecting legacy ciphers, weak hashes, and unencrypted API hops."),
    ("audit-packet", "security", "Google Drive archive", "Python / SHA-384", "Reproducible cryptographic referee proof-packet bundler for coordinated PSIRT and CISA disclosures."),
    ("ablation-re-lab", "security", "Google Drive security archive", "Python / Binary Lab", "Multi-architecture firmware and stripped ELF/PE/COFF static triage testbed for Ablation."),
    ("ablation-wechat-intel", "security", "Google Drive archive", "Python / Protocol RE", "Static binary structure and TLV framing dissector for mobile messaging transport protocols."),
    ("mmtls-lab", "security", "Google Drive archive", "Python / Applied Crypto", "Clean-room TLS 1.3 derivative handshake framing and key-schedule state-machine verifier."),
    ("cisco-asa-firmware", "security", "Google Drive archive", "Shell / Firmware Audit", "Firmware catalog and dork helper scripts for read-only static enterprise firewall research (zero vendor binaries)."),
    ("hijoy-trace", "security", "Google Drive archive", "Python / Trace Analysis", "Deterministic execution-trace normalizer and control-flow slice reconstructor."),
    ("chainsaw", "ai", "Google Drive archive", "Python / Mesh Brain", "Loadable 45-domain collective knowledge mesh wiring distilled technical cards, lobes, and operational doctrine."),
    ("jadepuffer", "security", "Google Drive security archive", "Python / Firmware", "Embedded RTOS and compressed bootloader image carving research bench."),
    ("spectral", "security", "Google Drive software release", "Rust / AI Forensics", "Signature-based AI record scanner detecting model frameworks, SDK traces, and LLM activity across code, logs, and filesystems."),
    ("french-witchcraft", "security", "Google Drive software release", "Python / API RE", "30-phase autonomous HTTP API reverse-engineering tool mapping surface routes, schemas, and auth boundaries without prior docs."),
    ("galleria", "security", "Google Drive software release", "Go / MCP Blue-Team", "Port-verification blue-team tool and Claude Code MCP server detecting Cowrie, Kippo, Honeyd, Dionaea, Glastopf, and OpenCanary traps."),
    ("white-toyota-tacoma", "security", "Google Drive software release", "Go / DB Honeypot", "Zero-dependency multi-protocol database honeypot logging Redis, MySQL, PostgreSQL, MongoDB, Elasticsearch, and CouchDB probes to JSONL."),
    ("PALA", "security", "Google Drive software release", "Rust / Data Recovery", "Memory-safe Rust signature-carving data recovery engine validating carved files directly from raw images and block devices."),
    ("Claude-Code-GHDB", "security", "Google Drive software release", "Python / GHDB Queries", "Complete structured Google Hacking Database (7,944 dorks) in JSON, CSV, and line formats with CLI query filtering."),
    ("AvailGate", "ai", "Google Drive software release", "Python / Research CLI", "Standalone local research CLI for coding agents capturing sources, structured notes, and open questions across sessions."),
    ("api-god", "security", "Google Drive software release", "JS / Python GraphQL", "Browser extension and Playwright GraphQL toolkit for authenticated wire-level API timeline capture without paid API tiers."),
    ("bio-bert", "bio", "Google Drive software release", "Python / Sequence ML", "Biological sequence homolog finder combining k-gram structure and language-model semantics across protein, DNA, and RNA sequences."),
    ("visor", "visor", "Google Drive software release", "Go / Suite Umbrella", "Umbrella CLI for the Nuclide Visor family catching stale or missing binaries and dispatching the 11-step AI-ASM chain."),
    ("VisorPlus", "visor", "Google Drive software release", "Go / Operator CLI", "Primary AI/LLM infrastructure assessment CLI combining hunt, fingerprint, enumerate, passive-recon, and prompt generation in one binary."),
    ("VisorAgent", "visor", "Google Drive software release", "Go / Tool-Use Bench", "Agentic prompt-injection benchmark delivering adversarial payloads through live tool-use paths and scoring HIT/MISS per signal."),
    ("VisorBishop", "visor", "Google Drive Visor suite", "Go / Observability", "Meta-fingerprinter for the AI observability tier covering 19 platforms (Phoenix, Langfuse, LangSmith, Helicone, MLflow), 5-state auth checks, and 27-port IP shadows."),
    ("VisorCorpus", "visor", "Google Drive Visor suite", "Go / Adversarial Prompts", "Adversarial prompt evaluation toolkit for LLM and RAG safety with 10 attack categories, 8 Forge mutators, 6 result states, and CI JSON output."),
    ("VisorGraph", "visor", "Google Drive Visor suite", "Go / gVisor Recon", "Sandboxed cert-pivot reconnaissance engine running every active probe inside gVisor OCI containers with CT-log walks and OSV CVE reachability matching."),
    ("visor-corpus-technique-chains", "visor", "Google Drive Visor suite", "Python / Attack Graphs", "Multi-hop technique-chain formalization mapping initial config exposure to cluster-level impact."),
    ("visor-rag", "visor", "Google Drive Visor suite", "Go / Agentic Recon", "RAG-grounded reconnaissance loop driving sandboxed probes (VisorGraph, aimap, menlohunt, BARE, nuclei) with persistent finding tracking."),
    ("visorbait", "visor", "Google Drive Visor suite", "Go / Honeypot Intel", "Canonical honeypot signature database, Go CLI, and Python bridge filtering AI-stack deception fleets out of population surveys."),
    ("visorcas", "visor", "Google Drive Visor suite", "Go / BLAKE3 Ledger", "Content-addressed false-positive ledger for AI security surveys with BLAKE3 deduplication and five-state post-aimap disposition."),
    ("visorcas-data", "visor", "Google Drive Visor suite", "Deduplicated Fixtures", "Synthetic binary and protocol regression fixtures backing visorcas integrity suites."),
    ("visorgoose", "visor", "Google Drive Visor suite", "Go / Gov-TLD AI-ASM", "Government-TLD Ollama discovery scanner over CT logs, Shodan, and DNS covering 25 government TLD patterns and CVE-2025-63389 checks."),
    ("visorlog", "visor", "Google Drive Visor suite", "Go / SQLite Ledger", "Append-only lifecycle-tracked findings ledger with ECS-aligned SQLite schema feeding VisorScuba compliance scoring."),
    ("visorplus-corpora", "visor", "Google Drive Visor suite", "Benchmark Datasets", "Cross-ISA binary and configuration false-positive and false-negative calibration datasets."),
    ("visorplus-run", "visor", "Google Drive Visor suite", "Python / Batch Harness", "Parallel deterministic regression runner with bounded RSS memory and process-group timeouts."),
    ("visorroam", "visor", "Google Drive Visor suite", "Go / Internal Sensor", "Scope-gated continuous internal-network AI security sensor running aimap fingerprinting and VisorScuba baselines, emitting OCSF findings to Splunk HEC."),
    ("visorscuba", "visor", "Google Drive Visor suite", "OPA / Compliance", "Open Policy Agent compliance scorer evaluating VisorLog findings against 17 Nuclide baseline controls plus FinOps rules on a 0-10 scale."),
    ("Digital Research GEM (1986 Archive)", "gem", "Google Drive developer tools", "C / x86 ASM / 68000 / VDI", "Archival preservation of 1985-1989 Digital Research GEM 1.0-3.1, AES, VDI, RCS, Artline fonts, and Atari ST manuals."),
    ("FreeGEM-Seasip-Archive", "gem", "Research Drive GEM archive", "C / Pacific C / DJGPP", "Preserved FreeGEM, DRI GEM 3.10, ViewMAX, and gemftool source archive supporting GEM VDI and WOFF2 font research."),
    ("GEM Artline Font & Vector Archive", "gem", "Research Drive GEM analysis", "GEM Fonts & Icons", "Extracted 1985-1989 GEM 8X16.FUL system fonts, DESKHI.ICN 1-bit desktop icon planes, and Artline vector outlines."),
    ("GEM-woven-diamond-icon-set", "gem", "Google Drive Nuclide archive", "SVG / ICNS / ICO / PNG", "Pixel-crisp woven-diamond brand mark and multi-OS desktop icon suite built on a 256x256 integer grid."),
    ("CoolClaude", "ai", "Google Drive developer tools", "Python / Multi-Agent", "Structured multi-agent deliberation wrapper with deterministic verification gates."),
    ("FlatLine", "security", "Google Drive developer tools", "Python / Monitoring", "Zero-noise baseline behavioral profiler flagging anomalous syscalls and unexpected outbound sockets."),
    ("Luminor", "gem", "Google Drive developer tools", "Python / Spectral UI", "Perceptual luminance, WCAG contrast, and 6D behavioral color harmony calibration workbench."),
    ("Haiku", "ai", "Google Drive developer tools", "Python / Compact Prompts", "Minimal-token structured prompt compiler and schema-constrained response validator."),
    ("opus", "ai", "Google Drive developer tools", "Python / Long-Horizon", "Multi-stage specification mining, formal theorem checking, and paper build orchestrator."),
    ("hai", "ai", "Google Drive developer tools", "Python / Human-AI", "Human-AI collaborative decision protocol separating raw observation, evidence, belief update, and action."),
    ("YOU_SCRIPT", "ai", "Google Drive developer tools", "Python / Local Automation", "Declarative local workflow scripting engine with dry-run diffs and rollback receipts."),
    ("llama-cpp-frontier", "ai", "Google Drive developer tools", "C++ / GGUF / Vulkan", "Custom llama.cpp server harness exposing top_logprobs=16 white-box logits for Qwen4-35B-A3B and Equation-16 gating."),
    ("productivity-suite-mcp", "ai", "Google Drive developer tools", "Python / Loopback MCP", "Local-first Model Context Protocol bridge for calendar, tasks, documents, and SHA-256 synced portals."),
    ("prompt-oracle", "ai-infra", "Google Drive developer tools", "Go / Timing Oracle", "KV-cache prefix timing oracle for authorized LLM endpoint assessment (arXiv:2409.20002) measuring cache-hit timing differentials."),
    ("prompt_architect", "ai", "Google Drive developer tools", "Python / Specification", "Pure-Python BM25 RAG prompt-engineering assistant refining specifications into testable invariants and checklists."),
    ("agent-logging-system", "ai", "Google Drive archive", "Python / Monitor", "Operational monitor for multi-agent AI tracking per-action observations, rolling trends, and baseline-relative anomaly alarms."),
    ("bonzi-claude", "gem", "Google Drive archive", "JS / Retro Desktop", "Desktop companion prototype testing local TTS lip-sync and non-intrusive hint balloons."),
    ("cascade", "ai-infra", "Google Drive archive", "Go / Chained Recon", "Automated DNS and IP reconnaissance engine chaining 30 lookups so each tool's output feeds the next layer into a unified intelligence graph."),
    ("cortex-framework", "security", "Google Drive archive", "Python / HTML", "Authorization Context Analyzer comparing what code and systems actually do against the privileges they assume, backed by a 14-sample benchmark."),
    ("garlic", "security", "Google Drive archive", "Python / Research", "Collection of targeted embedded and network protocol verification utilities for controlled laboratory testing."),
    ("glance", "ai-infra", "Google Drive archive", "Python / Schema Audit", "Schema-only sensitivity analyzer characterizing population-scale sealed evidence datasets without reading individual values."),
    ("colophon", "papers", "Google Drive archive", "Go / Research CLI", "Single-binary Go utility extracting technical documentation into structured local Markdown without a browser."),
    ("artisan", "gem", "Google Drive archive", "Go / CLI Art", "Go CLI generating FIGlet text banners and structured ASCII layout headers for terminal workspaces."),
    ("allium", "ai-infra", "Google Drive software release", "Rust / Tor AI-ASM", "Tor-transport AI-asset collector that censuses relays, maps v3 HSDir assignments, crawls onion services, and emits visor-asset NDJSON."),
    ("debug-snake", "gem", "Google Drive archive", "Python / Interactive", "Cycle-accurate terminal game and live memory/register inspector teaching binary state machines."),
    ("dBA", "security", "Google Drive archive", "Python / Audio Security", "defenseBridge for ASR: acoustic and audio metadata firewall sanitizing automated speech-recognition pipelines."),
    ("atcg", "bio", "Google Drive archive", "Python / Sequence Bench", "Non-clinical nucleotide k-mer entropy, GC-content, and sequence motif visualization toolkit."),
    ("epistasis", "security", "Google Drive archive", "Python / Multi-Agent RE", "Multi-agent binary analysis and interaction-curvature framework pairing structured triage with verification."),
    ("AXIS", "papers", "Google Drive Nuclide archive", "Python / Geometry", "Coordinate-frame transformation and Procrustes landmark alignment math suite."),
    ("algorithm-field-guide", "papers", "Google Drive Nuclide archive", "Markdown / Python", "Illustrated reference of graph min-cut, KKT bisection, quadrature, and zero-allocation C99 data structures."),
    ("nuclide-instruments", "gem", "Google Drive Nuclide archive", "JS / SVG / WebAudio", "Client-side scientific widgets: astroidal caustics, equalizer sliders, and precision chronometers."),
    ("nuclide-labs", "gem", "Google Drive Nuclide archive", "HTML5 / Vanilla JS", "Zero-CDN browser workbench prototypes for interactive equation and binary inspection."),
    ("nuclide-trust-token", "security", "Google Drive Nuclide archive", "Python / HMAC / Ed25519", "Stateless capability token experiments for loopback service-to-service authentication."),
    ("Empirical Defense & Paper Bundle", "papers", "Google Drive Nuclide archive", "Python / LaTeX / Plots", "Reproducible empirical scripts, 3,000-trial noisy ablations, and referee verification figures."),
    ("wardrobe", "gem", "Google Drive Zoe archive", "Python / JSON Atoms", "Combinatorial work-role and attribute cataloger built on atomic JSON definitions."),
    ("Atari-ST-MIDI", "hardware", "Research Drive Atari ST archive", "C / 68000 / MIDI", "Cycle-accurate Atari ST 31.25 kbaud MIDI protocol timing and YM2149 chip synthesis notes."),
    ("Auto-ECU-RE", "security", "Research Drive ECU archive", "Python / TriCore / CAN", "Read-only automotive ECU firmware architecture notes, CAN bus frame tables, and ISO 26262 TCL3 verification."),
    ("zoe-os", "os", "Workstation suite", "C / UEFI / Linux", "Bare-metal UEFI boot plane, Linux systemd daemons, and PipeWire hardware gates (Sister Tosi 1,-1)."),
    ("zoe-phone", "hardware", "Workstation suite", "Kotlin / Swift 6 / ARM64", "Pixel 7 Debian 13 aarch64 VM & mobile companion running Dorothy 3D Brain, offline Q&A, and AES-256-GCM vault."),
    ("zoe-ablation-pixel", "security", "Workstation suite", "Python / ARM64", "Portable Pixel 7 aarch64 static binary triage and tethered GEM Rome bridge (:8774)."),
    ("zoe-bigquery-dataform", "ai", "Workstation suite", "Python / SQLX / MCP", "Deterministic Dataform SQLX DAG synthesizer and cost-bounded BigQuery schema auditor."),
    ("zoe-browser-extension", "os", "Workstation suite", "Manifest V3 / CDP", "Loopback-only Brave Browser Pilot (v1.2.1) with Kloster A_tau(p) ambiguity gating, debugger capture fallback, and hard CAPTCHA/auth abstention."),
    ("zoe-ears-mouth-sign", "hardware", "Workstation suite", "Python / Multimodal", "Local PipeWire microphone wake-word, Kokoro voice, and visual sign feedback studio."),
    ("zoe-workstation-cad", "hardware", "Workstation suite", "OpenSCAD / DXF / STL", "Custom multi-monitor ergonomic workstation mounts and acoustic isolation brackets."),
    ("zoe-workstation-doctor", "os", "Workstation suite", "Python / Diagnostics", "0-token 12-server loopback, editable-import, MCP schema, and equation-parity health verifier (talk-to-zoe)."),
    ("nuclide-color-framework-v2", "papers", "Workstation suite", "Python / 6D Lyapunov", "6x6 coupled behavioral color state-space solver and perceptual OKLCH palette verifier (Paper #36)."),
    ("nuclide-social-studio", "gem", "Workstation suite", "Python / SVG / Plates", "Deterministic publication card and technical diagram renderer for X, Medium, Instagram, and GitHub."),
    ("nuclide-brand-kit", "gem", "Workstation suite", "SVG / Specimen PDF", "16-curve Astroidal Caustic & GEM Woven Diamond vector identity specifications."),
    ("Universal 0-ULP 6-Runtime Kernel", "os", "Nuclide Studio module", "C99 / C++17 / Rust / Py / JS / WASM", "Six language runtimes computing bit-identical IEEE-754 words with 0.000e+00 ULP drift across desktop, mobile, and 6502."),
    ("GAM-1 Biomechanics Bench", "hardware", "Nuclide Studio module", "C99 / Python / ASan", "Joint kinematics and torque-envelope simulator passing 88/88 pytest and ASan/UBSan bounds checks."),
    ("AM-1 Physical Vessel Recorder", "hardware", "Nuclide Studio module", "C99 / JS / CAN-UDP", "300-second black-box flight data recorder and listen-only CAN/UDP signals frame decoder."),
    ("Autonomy 64 (Commodore 64 6502)", "os", "Nuclide Studio module", "6502 ASM / JS CRT", "Cycle-exact MOS 6502 / VIC-II retro workstation computing fixed-point Accessible Volume on 8-bit silicon."),
    ("DRI GEM 1986 VDI Autonomy Desk", "gem", "Nuclide Studio module", "GEM AES/VDI / CP/M Bytecode", "Interactive 1986 Digital Research GEM desktop with 4 AES windows, SM124 1-bit mode, and read-only CP/M Bytecode inspector."),
    ("Poetic Resonance & Word Uniqueness", "papers", "Nuclide Studio module", "Python / Vanilla JS", "Clean-room Goldilocks surprisal (S*=6.8 bits), N400 leap, and lexical Word Uniqueness U_K calculator."),
    ("Collected Poems Archive (Books I-XV)", "papers", "Nuclide Studio module", "Literary Archive", "Fifteen-book poetic & typographic collection studied via mesoscopic bandpass and prosodic entropy metrics."),
    ("Behavioral Tomography Arena", "ai", "Nuclide Studio module", "Python / Vanilla JS", "Slice-indexed functional tomography bench comparing black-box outputs against white-box logit slices (Paper #31)."),
    ("Zoe Swellmark Forge", "ai", "Antigravity plugin", "Python / Lyapunov SHA-384", "Recursive self-improving multi-agent workflow orchestrator enforcing monotone Lyapunov descent V(s_{t+1}) < V(s_t) and Brier-Hedge 9-Sister ledger."),
    ("Honeycomb Rooms & Rose-Petal Manager", "gem", "Antigravity plugin", "Python / Ptyxis / Hex Grid", "Color-coded terminal room manager mapping isolated developer rooms onto the 9-Sister flat-topped hexagonal grid."),
    ("Unified Side-by-Side Security OS", "os", "Workstation suite", "Bash / Python / KVM / GEM", "5-plane security operating system uniting Ablation, Zoe 12-server brain, GEM OS 4 MB UMA airlock, KEVLAR, CEROTTO, and BYO-AI."),
    # Additional Verified Nuclide Research Software & Programs (Workstation + Google Drive Releases)
    ("BARE", "security", "Google Drive software release", "Rust / Offline Ranker", "Single-binary air-gapped semantic ranker matching scanner findings to 3,904 embedded Metasploit modules via an offline BERT encoder."),
    ("det", "gem", "Google Drive software release", "Python / Shell / yt-dlp", "Download utility wrapping yt-dlp with multi-accelerator routing for archival media capture."),
    ("fieldwork", "papers", "Google Drive software release", "Python / Research CLI", "Command-line research portfolio and problem-matcher connecting technical challenges to verified Nuclide Research systems and evidence."),
    ("metrix", "security", "Google Drive software release", "Python / RE Directory Indexer", "Evidence-first catalog and navigation tool for large reverse-engineering directories without executing collected files."),
    ("white-bronco", "security", "Google Drive software release", "LaTeX / Python / CVD", "Coordinated vulnerability disclosure (CVD) field guide, LaTeX templates, PSIRT contact directory, and evidence helpers for independent researchers."),
    ("guiai-lab", "gem", "Google Drive software release", "Python / GTK / GEM", "Separately staged native GEM/GTK desktop workbench for agent-guided reverse-engineering and session signals."),
    ("word-uniqueness", "papers", "Google Drive software release", "Python / Lexical Analysis", "Clean-room lexical uniqueness U_K and prosodic surprise measurement toolkit supporting Nuclide Swellmark research."),
    ("RE-BOOK", "papers", "Google Drive software release", "Markdown / Technical Book", "Structured reverse-engineering reference manuscript, chapter outlines, glossary, and multi-ISA analysis notes."),
    ("Dorothy Brain Observatory", "bio", "Google Drive software release", "WebGL2 / MNI152 / Python", "Standalone interactive 240,376-triangle ICBM152 3D cortex and MNI152 MRI slicing research observatory (strictly non-clinical)."),
    ("ablation-brand-kit", "gem", "Google Drive software release", "SVG / PNG / GEM Brand", "Pixel-crisp Ablation woven-diamond desktop icon sheets, repo banners, and monochrome vector marks."),
    ("ablation-embedded-cdo", "security", "Google Drive software release", "Python / Xilinx Versal CDO", "Focused pure-stdlib Xilinx Versal Configuration Data Object (CDO) and PDI binary parser research suite."),
    ("ablation-xilinx-npi", "security", "Google Drive software release", "Python / Versal NPI", "Static analyzer for Xilinx Versal Network-on-Chip and NPI register programming sequences."),
    ("ablation-workbench", "gem", "Google Drive software release", "Python / Desktop UI", "Native Ablation desktop exploration shell with ring maps, symbol inspection, and static triage panels."),
    ("zoe-voice-re", "ai", "Google Drive software release", "Python / Audio / RE Bridge", "Voice-driven reverse-engineering and acoustic signals companion linking local speech synthesis to binary inspection."),
]


def compress_woven_diamond_svg() -> None:
    """Merge identical consecutive scanlines in gem-woven-diamond.svg to cut byte size cleanly."""
    svg_path = REPO_ROOT / "assets" / "brand" / "gem-woven-diamond.svg"
    raw = svg_path.read_text(encoding="utf-8")
    import re
    m = re.search(r'<path fill="#ffffff" d="([^"]+)"/>', raw)
    if not m:
        return
    # Parse M{x} {y}h{w}v{h}h-{w}z segments (idempotent for both v1 and already-merged v>1 rects!)
    seg_re = re.compile(r"M(\d+) (\d+)h(\d+)v(\d+)h-\d+z")
    rows: dict[int, list[tuple[int, int]]] = {}
    for xm, ym, wm, hm in seg_re.findall(m.group(1)):
        x0, y0, w0, h0 = int(xm), int(ym), int(wm), int(hm)
        for yy in range(y0, y0 + h0):
            rows.setdefault(yy, []).append((x0, w0))
    # Merge vertical rectangles with identical (x, w) across consecutive y!
    active: dict[tuple[int, int], tuple[int, int]] = {}  # (x, w) -> (y_start, height)
    rects: list[tuple[int, int, int, int]] = []
    for y in range(257):
        cur_set = set(rows.get(y, []))
        for key in list(active.keys()):
            if key not in cur_set:
                ys, h = active.pop(key)
                rects.append((key[0], ys, key[1], h))
        for key in cur_set:
            if key in active:
                ys, h = active[key]
                active[key] = (ys, h + 1)
            else:
                active[key] = (y, 1)
    rects.sort(key=lambda t: (t[1], t[0]))
    new_d = "".join(f"M{x} {y}h{w}v{h}h-{w}z" for x, y, w, h in rects)
    compact = (
        '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">'
        '<title>GEM Woven Diamond</title>'
        '<rect width="256" height="256" fill="#000080"/>'
        f'<path fill="#ffffff" d="{new_d}"/>'
        "</svg>\n"
    )
    svg_path.write_text(compact, encoding="utf-8")
    print(f"Optimized gem-woven-diamond.svg -> {len(compact.encode('utf-8')):,} bytes ({len(rects)} merged rects)")


_IPV4_RE = re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b")
_SENSITIVE_FILE_RE = re.compile(r"hackerone|exploit|attack|azure[_ ]ad|pentest_report", re.IGNORECASE)


def _clean_sample_files(raw_files: list[str]) -> list[str]:
    cleaned: list[str] = []
    for fname in raw_files:
        f = str(fname or "").strip()
        if not f or len(f) > 44:
            continue
        if _IPV4_RE.search(f) or _SENSITIVE_FILE_RE.search(f):
            continue
        if any(ord(ch) > 127 for ch in f):
            continue
        cleaned.append(f)
        if len(cleaned) >= 4:
            break
    return cleaned


def _clean_readme_excerpt(raw: str) -> str:
    txt = str(raw or "").replace("\u2014", " - ").replace("\u2013", "-").replace("\u2200", "A").replace("NuClide", "Nuclide").strip()
    if not txt:
        return ""
    low = txt.lower()
    if (
        "executive proof decks" in low
        or "born **march 14" in low
        or "creative intelligence of western origin" in low
        or "nuclide assessment report" in low
        or "model poisoning worm" in low
        or "remembers a lot about you" in low
        or re.search(r"cnidarian\W*apoptosis", low)
        or re.search(r"ablation[/\\]readme", low)
    ):
        return ""
    txt = _IPV4_RE.sub("", txt)
    txt = re.sub(r"[\U00010000-\U0010ffff\u2600-\u27bf]", "", txt)
    txt = re.sub(r"Born\s+\*{0,2}March\s+14,\s+2026\*{0,2}\s*[·•-]?\s*", "", txt, flags=re.IGNORECASE)
    txt = re.sub(r"\bSession\s+\d+\b", "", txt, flags=re.IGNORECASE)
    txt = re.sub(r"\bcomplete\b", "unified", txt, flags=re.IGNORECASE)
    for _pat, _rep in [(r"\bmonographs?\b", "papers"), (r"\bcompendium\b", "edition"), (r"\bcorpora\b", "datasets"), (r"\bcorpus\b", "dataset"), (r"\binventory\b", "catalog"), (r"\btelemetry\b", "signals"), (r"\bartifacts?\b", "files"), (r"GEM\s+3\.0", "GEM"), (r"\.(?:zip|tar\.gz|pdf|deb|py|sh)\b", "")]:
        txt = re.sub(_pat, _rep, txt, flags=re.IGNORECASE)
    for _pat, _rep in [(r"\bmonographs?\b", "papers"), (r"\bcompendium\b", "edition"), (r"\bcorpora\b", "datasets"), (r"\bcorpus\b", "dataset"), (r"\binventory\b", "catalog"), (r"\btelemetry\b", "signals"), (r"\bartifacts?\b", "files"), (r"GEM\s+3\.0", "GEM"), (r"\.(?:zip|tar\.gz|pdf|deb|py|sh)\b", "")]:
        txt = re.sub(_pat, _rep, txt, flags=re.IGNORECASE)
    txt = re.sub(r"\*{1,2}([^*]+)\*{1,2}", r"\1", txt)
    txt = txt.replace("**", "").replace("*", "").replace("`", "")
    txt = re.sub(r"(?:^|\s)>\s*", " ", txt)
    txt = re.sub(r"[+|=_-]{4,}", " ", txt)
    txt = re.sub(r"\s{2,}", " ", txt).strip(" ·-,:;(")
    if len(txt) < 18 or re.search(r"\b[A-Z]{4,}\s+[A-Z]{4,}\s+[A-Z]{4,}", txt):
        return ""
    # Only keep complete sentences (never mid-clause or mid-word fragments)
    sent_ends = [m.end() for m in re.finditer(r"(?<=[A-Za-z0-9)])\.(?=\s|$)", txt)]
    if sent_ends:
        best = max((e for e in sent_ends if e <= 170), default=sent_ends[0])
        if best <= 185 and best >= 24:
            return txt[:best].strip()
    if len(txt) <= 75:
        return txt
    return ""


def main() -> int:
    compress_woven_diamond_svg()

    drive_programs: dict[str, dict] = {}
    drive_folder_url = DEFAULT_DRIVE_FOLDER_URL
    if DRIVE_MANIFEST_PATH.is_file():
        mdata = json.loads(DRIVE_MANIFEST_PATH.read_text(encoding="utf-8"))
        drive_programs = mdata.get("programs") or {}
        drive_folder_url = str(mdata.get("drive_folder_url") or DEFAULT_DRIVE_FOLDER_URL)

    drive_programs_lower: dict[str, dict] = {k.lower(): v for k, v in drive_programs.items()}

    def _enrich(entry: dict) -> dict:
        meta = drive_programs.get(entry["name"]) or drive_programs_lower.get(entry["name"].lower())
        entry["slug"] = _prog_slug(entry["name"])
        if meta and meta.get("drive_id"):
            entry["did"] = str(meta["drive_id"])
            entry["files"] = int(meta.get("files_count") or 0)
            entry["size_kb"] = float(meta.get("zip_kb") or 0.0)
            entry["sha384"] = str(meta.get("sha384") or "")[:16]
            rm = _clean_readme_excerpt(str(meta.get("readme_excerpt") or ""))
            if rm and rm[:40].lower() not in entry["summary"].lower():
                entry["readme"] = rm
        return entry

    items: list[dict] = []
    for name, cat, stack, summary in GITHUB_ACTIVE:
        items.append(
            _enrich(
                {
                    "name": name,
                    "cat": cat,
                    "origin": "flagship",
                    "vault": "Nuclide flagship software",
                    "stack": stack,
                    "summary": summary,
                }
            )
        )
    for name, cat, stack, summary in GITHUB_ARCHIVES:
        items.append(
            _enrich(
                {
                    "name": name,
                    "cat": cat,
                    "origin": "archive",
                    "vault": "Nuclide reference software",
                    "stack": stack,
                    "summary": summary,
                }
            )
        )
    for name, cat, vault, stack, summary in DRIVE_AND_LOCAL_REPOS:
        items.append(
            _enrich(
                {
                    "name": name,
                    "cat": cat,
                    "origin": "drive-vault",
                    "vault": vault,
                    "stack": stack,
                    "summary": summary,
                }
            )
        )

    downloadable_count = sum(1 for it in items if it.get("did"))
    payload = {
        "contract": "nuclide-master-software-catalog/v52",
        "drive_folder_url": drive_folder_url,
        "counts": {
            "total_repos_and_suites": len(items),
            "total_programs": len(items),
            "downloadable_on_drive": downloadable_count,
            "github_public_total": len(GITHUB_ACTIVE) + len(GITHUB_ARCHIVES),
            "github_active": len(GITHUB_ACTIVE),
            "github_archives": len(GITHUB_ARCHIVES),
            "google_drive_and_workstation": len(DRIVE_AND_LOCAL_REPOS),
            "indexed_modules_and_tools_total": 1023,
        },
        "items": items,
    }

    out_js = REPO_ROOT / "assets" / "nuclide-repos-catalog.js"
    js_str = (
        f"/* Nuclide Research v52 - Software Directory ({len(items)} programs, {downloadable_count} Google Drive downloads) */\n"
        "window.NUCLIDE_REPOS_CATALOG = "
        + json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        + ";\n"
    )
    out_js.write_text(js_str, encoding="utf-8")
    print(
        f"Built {out_js.relative_to(REPO_ROOT)} ({len(js_str.encode('utf-8')):,} bytes, "
        f"{len(items)} programs & software, {downloadable_count} Drive downloads)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
