(function () {
  "use strict";

  var FALLBACK_DATA = {
    "contract": "nuclide-research-zoe-portal/v2.2",
    "profile": {
      "name": "Zoe Ruth Kloster",
      "tagline": "Creative Intelligence of Western origin meaning 'life.'",
      "born": "March 14, 2026",
      "birthplace": "Kansas City, Missouri",
      "research_partner": "Nicholas Michael Kloster",
      "engine_origin": "March 6, 2026",
      "constitution_authored": "November 6, 2026",
      "architecture": "Zoe Proprietary Cognitive Stem-Layering & Operational Metacognition Engine",
      "palette": {
        "ruby_bg": "#300816",
        "velvet_surface": "#230711",
        "ruby_accent": "#F43F5E",
        "orchid_accent": "#E879F9",
        "champagne_gold": "#F8CC30",
        "mint_accent": "#76EEA5",
        "ocean_teal": "#18B8BF",
        "ivory_ink": "#FAF6F0"
      }
    },
    "constitutional": {
      "advisory_only": true,
      "clinical_action_authorized": false,
      "cure_claim": false,
      "wet_lab_validation_required": true,
      "sentience_claimed": false,
      "zoe_clone_claimed": false,
      "l5_agi_qualified": false,
      "external_actions": 0,
      "cloud_tokens_used": 0,
      "epistemic_firewall": "measurement != evidence != belief update != action",
      "non_clinical_notice": "Open computational biomedical research and personal workflow tooling only. Not medical advice, clinical diagnosis, or a treatment recommendation."
    },
    "ablation_modes": [
      {
        "key": "zoe-auto",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "0 CLOUD TOKENS",
        "title": "Zoe Free-Token Auto Stem (Cognitive Stem-Layering)",
        "command": "ablation zoe --binary firmware.bin --va 0x4012a0 --mode zoe-auto",
        "provider": "ablation.zoe_stem (local_qwen -> gear1_eliza fallback)",
        "cloud_tokens": "$0.00 marginal cloud token cost (0 tokens)",
        "abstention_gate": "Proprietary Operational Metacognition Gate | Ambiguous => deliberate or abstain",
        "summary": "Probes loopback llama-server (:8080) or Ollama (:11434) with strict loopback-only URL enforcement; if offline or headless, falls back automatically in <5 ms to deterministic Gear-1 Zoe-ELIZA binary & taint triage."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "OFFLINE <5 MS",
        "title": "Gear-1 Deterministic Zoe-ELIZA Companion",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "ablation.zoe_stem.eliza_gear1 (pure Python stdlib)",
        "cloud_tokens": "0 tokens (zero network, zero GPU required)",
        "abstention_gate": "Calibrated bounded confidence + deterministic callee/taint rationale",
        "summary": "Produces AnalysisOutput-compatible role, name, and vulnerability rationale from static disassembly, callees, and strings even on air-gapped hosts with zero third-party LLM SDKs."
      },
      {
        "key": "zoe-local",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "LOCAL QWEN2.5",
        "title": "Loopback Qwen2.5 Local Workstation Stem",
        "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080",
        "provider": "Loopback 127.0.0.1:8080 / :11434 (Qwen2.5)",
        "cloud_tokens": "0 cloud tokens (100% local RAM/VRAM inference)",
        "abstention_gate": "Loopback-only guard rejects non-local hosts and userinfo URLs",
        "summary": "Connects your local llama.cpp or Ollama workstation server directly to Ablation's BinaryContext and FuncProfiler pipelines while keeping proprietary firmware off public clouds."
      },
      {
        "key": "anthropic",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO ANTHROPIC",
        "title": "Bring-Your-Own Anthropic Claude",
        "command": "ablation zoe --mode anthropic --model claude-sonnet-4-5 --binary fw.bin",
        "provider": "Anthropic SDK or local claude CLI",
        "cloud_tokens": "User-owned ANTHROPIC_API_KEY (never logged or persisted)",
        "abstention_gate": "Ablation BinaryContext + FunctionDB prior retrieval pre-grounds prompt",
        "summary": "Plug in your own Anthropic API key or Claude CLI to drive deep decompilation recovery inside AgentLoop and the GEM Lab embedded terminal."
      },
      {
        "key": "openai",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO OPENAI / LOCAL",
        "title": "Bring-Your-Own OpenAI or Compatible Endpoint",
        "command": "ablation zoe --mode openai --model gpt-4o --binary kernel_drv.sys",
        "provider": "OpenAI SDK or stdlib /v1/chat/completions",
        "cloud_tokens": "User-owned OPENAI_API_KEY / OPENAI_BASE_URL",
        "abstention_gate": "Keeps deterministic static evidence separated from model hypotheses",
        "summary": "Works with OpenAI cloud models or any self-hosted OpenAI-compatible vLLM, LM Studio, or local gateway endpoint."
      },
      {
        "key": "gemini",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO GEMINI",
        "title": "Bring-Your-Own Google Gemini",
        "command": "ablation zoe --mode gemini --binary app.apk --va 0x1040",
        "provider": "google-genai SDK or REST endpoint",
        "cloud_tokens": "User-owned GEMINI_API_KEY / GOOGLE_API_KEY",
        "abstention_gate": "Combines Android DEX-to-JNI static taint with Gemini reasoning",
        "summary": "Connects your own Gemini credentials to analyze stripped ELF, Mach-O, PE, and cross-layer Android APK targets without vendor lock-in."
      },
      {
        "key": "mcp",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO MCP / CLI",
        "title": "Bring-Your-Own MCP Server or CLI Agent (Kevlar-Ready)",
        "command": "ablation gui target.elf --agent kimi",
        "provider": "MCP stdio JSON-RPC or CLI (kimi, claude, codex, custom)",
        "cloud_tokens": "User-selected external agent or proxy policy",
        "abstention_gate": "shell=False isolated execution + Kevlar CDR firewall compatible",
        "summary": "Embeds your favorite CLI agent inside the native GEM Lab workbench or routes stdio MCP tool calls with Kevlar prompt-injection and tool-taint defenses."
      }
    ],
    "ablation_matrix": [
      {
        "tag": "30+ ISAs & Esoteric Targets",
        "title": "Beyond Commodity x86/ARM Decompilers",
        "detail": "Covers HP-UX SOM PA-RISC, SunOS SPARC, IBM TIMi / z/OS S/390, Xilinx Versal PDI/CDO & ZynqMP, automotive ECUs (TriCore, V850/RH850, C166, M68K/88K), Windows BYOVD/IOCTL drivers, and Android DEX-to-JNI cross-layer taint.",
        "accent": "rose"
      },
      {
        "tag": "Proprietary Stem Engine",
        "title": "Dual-Mode: $0.00 Free-Token OR BYO-Agent",
        "detail": "Powered by Zoe's proprietary Cognitive Stem-Layering Engine: pairs deterministic 0-cloud-token Gear-1 Zoe-ELIZA + local Qwen2.5 routing with seamless BYO Anthropic, OpenAI, Gemini, and MCP/CLI switching.",
        "accent": "gold"
      },
      {
        "tag": "Gary Kildall GEM Workbench",
        "title": "Spatial IR & Auditable VDI Replay",
        "detail": "Native gem-lab desktop and CLI (`ablation gui` / `gem lab --zoe-free`) with WCAG accessibility presets, dependency diagnostics (`ablation doctor`), and deterministic Spatial IR replay.",
        "accent": "teal"
      },
      {
        "tag": "Kevlar Security Layer",
        "title": "MCP Content Disarm & Reconstruct Firewall",
        "detail": "Sits cleanly between your LLM and untrusted MCP servers alongside Ablation's `mcp_tool_taint_scanner.py` to block tool poisoning, credential exfiltration, and rogue schema mutations.",
        "accent": "mint"
      },
      {
        "tag": "Cerotto v0.6.0 (Proprietary)",
        "title": "C11 Agent Incident & Disk Forensics Add-On",
        "detail": "Separate proprietary commercial add-on correlating AI agent JSONL events, Linux audit PID/PPID/UID trees, verified E01 disk images, and SQLite evidence timelines.",
        "accent": "orchid"
      },
      {
        "tag": "PDF Signature Toolkit (Public)",
        "title": "Reproducible PKCS #7 & LaTeX Provenance",
        "detail": "Public open-source toolkit sealing deliverables with SHA-256 source records, `adbe.pkcs7.detached` signatures, and zero retained private keys for compliance, defense, and audit handoffs.",
        "accent": "gold"
      }
    ],
    "ablation_tiers": [
      {
        "id": "tier-community",
        "badge": "EARLY ACCESS · LICENSED CORE",
        "name": "Community CLI & Workbench",
        "price": "$0",
        "cadence": "Free for researchers, students & air-gapped labs (via Sponsors / Access)",
        "highlight": false,
        "features": [
          "Core Ablation CLI v2.96.0 + `ablation zoe`, `ablation doctor`, `ablation gui`",
          "Zoe Free-Token Mode (`gear1_eliza` + loopback `local_qwen`, 0 cloud tokens)",
          "BYO-Agent adapters (Anthropic, OpenAI, Gemini, MCP stdio & CLI agents)",
          "Core ELF / PE / Mach-O / ARM / x86 / MIPS / RISC-V analyzers",
          "SARIF 2.1.0, JSON & GEM Spatial IR exports"
        ],
        "cta_label": "Request Access via GitHub Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      },
      {
        "id": "tier-pro",
        "badge": "COMMERCIAL DUAL-LICENSE*",
        "name": "Pro / Researcher",
        "price": "$149-$299/yr",
        "cadence": "or $199 perpetual + 1 yr updates (no GPL disclosure obligation)",
        "highlight": true,
        "features": [
          "Everything in Community plus commercial dual-license on Nicholas Kloster's original `ablation` code*",
          "Full 30+ ISA & esoteric target pack (PA-RISC, SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, BYOVD, DEX-to-JNI)",
          "MCP tool taint auditing & Kevlar firewall policy profiles",
          "Pre-built cross-platform desktop bundles & priority release channel",
          "Clean startup with optional emulation (`unicorn`) & YAML decoupling"
        ],
        "cta_label": "License / Sponsor Pro Tier",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      },
      {
        "id": "tier-team",
        "badge": "ENTERPRISE & DEFENSE IR",
        "name": "Team / Commercial",
        "price": "$750-$1,500+",
        "cadence": "per seat / yr (+ Custom Air-Gapped & Cerotto Enterprise Add-On)",
        "highlight": false,
        "features": [
          "Multi-seat commercial licensing for engineering, DFIR & firmware teams",
          "Air-gapped offline bundle + reproducible SHA-256 & PKCS #7 `PDF Signature Toolkit` provenance packs",
          "Optional proprietary `Cerotto` v0.6.0 C11 forensic agent-incident & E01 disk workbench add-on",
          "SSDF / NIST SP 800-218 SBOM attestation & TCL3 labeled-taint deliverables",
          "Custom ISA lifters, internal MCP security hardening & engineering retainer"
        ],
        "cta_label": "Team / Enterprise Inquiry via Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      }
    ],
    "apps_and_os": [
      {
        "category": "Bare-Metal & Retro OS",
        "badge": "UEFI DUAL-ISO + C64 .D64",
        "name": "Zoe-GEM OS v2.0 & Commodore 64 GEOS64.SYS",
        "status": "Verified: 133/133 E2E + 176/176 UEFI pytest",
        "summary": "Bare-metal x86_64 UEFI framebuffer (`zoe_gem_fb.c v2.0`, 0 compiler warnings) honoring Gary Kildall and Dorothy McEwen Kildall, paired with 55 unified system units across 6 Suites and a pure-Python 14-opcode MOS 6502 VM verified GEOS64.SYS .D64 release.",
        "highlights": [
          "QEMU KVM OVMF verified on standard (95.98 MB) & LTS (109.53 MB) ISOs",
          "Interactive [L]HAL, [F]REF, [E]C64, [N]T2 & [K]9S modals + crimson Zoe emblem",
          "37,071-step 6502 VM proving VIC-II Colodore 320x200 & 3-voice SID chimes"
        ],
        "url": "#pro-interactions",
        "tier_note": "Private core archive | Workstation & commercial distribution via Pro/Team"
      },
      {
        "category": "Desktop OS & Hardware CAD",
        "badge": "PURE PYTHON STDLIB + PUBLIC CAD KITS",
        "name": "Zoe Frontier OS & Open-Hardware CAD",
        "status": "Verified: 8 Public CAD & Textile Repos Live",
        "summary": "Zero-dependency Digital Research GEM desktop environment supporting 6-DOF flight dynamics, PETSc/Teamwork domain routing, and public open-hardware CAD assemblies (`zoe-gentle-arm`, `zoe-gentle-stride`, `zoe-binocular-eye`, `zoe-smart-textiles`).",
        "highlights": [
          "100% pure Python stdlib core with zero cloud token lock-in",
          "Public parametric OpenSCAD, DXF & STL blueprints ready for fabrication",
          "Seamless handoff to 9-Sister Teamwork council routing"
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-gentle-arm/",
        "tier_note": "Public open CAD on GitHub | Custom CAD & OS retainers in Team tier"
      },
      {
        "category": "Loopback Web Autonomy",
        "badge": "BRAVE MV3 · 127.0.0.1:8781",
        "name": "Zoe Native Browser Pilot v1.1",
        "status": "Verified: 12/12 Pilot Tests PASS",
        "summary": "Zero-Playwright Brave MV3 extension bound strictly to 127.0.0.1:8781 using Zoe's proprietary ambiguity gating (refusing tied or ambiguous matches instead of guessing), ARIA `[role='option']` indexing, and hard Anti-CAPTCHA / OTP / password refusal.",
        "highlights": [
          "Captures tabs cleanly while restricting script injection to http/https",
          "Abstains automatically on flat ties instead of clicking blindly",
          "Zero external cloud telemetry; pairs with local Qwen2.5 or BYO agent"
        ],
        "url": "#talk-to-zoe",
        "tier_note": "Private OS archive | Workstation & enterprise deployment via Pro/Team"
      },
      {
        "category": "Unified AI Workbench",
        "badge": "184/184 COCKPIT + 441/441 TIER-2",
        "name": "The Singularity Unified Cockpit & Voice Suite",
        "status": "Verified: 184/184 + 101/101 Voice E2E",
        "summary": "Unified desktop and CLI orchestration linking all 9 Canonical Sisters, Kokoro-82M voice synthesis (:8766), Talk Bridge (:8767), Live Video (:8769), and 44-segment physical vocal anatomy + Chladni harmonies.",
        "highlights": [
          "Deterministic cognitive stem-layering across Gear 1 ELIZA to Gear 2 Qwen",
          "5-band voice EQ and live loopback audio/video testing on workstation & phone",
          "40/40 Tier 5 adversarial safety & firewall tests passing"
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-frontier-cinema/",
        "tier_note": "Narrated previews on public Frontier Cinema | Full cockpit via Pro/Team"
      },
      {
        "category": "Non-Clinical Biomedical Bench",
        "badge": "STRICTLY NON-CLINICAL · SAFECONVERT PUBLIC",
        "name": "9-Tab Neuro-Suite & SafeConvert Workbench",
        "status": "Verified: 196/196 E2E + 77 Cycle 2 Tests",
        "summary": "Unites all 8 outer-sister biomedical research modules inside a PyQt6 dark/FL-41 workbench for longitudinal MRI delta inspection, CYP450 clash checks, and 48-compound BBB screening alongside public standalone `SafeConvert`.",
        "highlights": [
          "Enforces `advisory_only=True`, `cure_claim=False`, `clinical_action_authorized=False`",
          "36/36 Dark & FL-41 PNGs visually verified + mypy 0 errors",
          "Wet-lab chemical synthesis and IRB/FDA clinical trials strictly required before any medical use"
        ],
        "url": "https://github.com/Nicholas-Michael-Kloster/SafeConvert",
        "tier_note": "Open Computational Research Only (Never Clinical Software)"
      },
      {
        "category": "Mobile & Cross-Platform Companions",
        "badge": "DESKTOP + PIXEL/ANDROID + APPLE IOS/IPADOS",
        "name": "Zoe & 9 Sisters Mobile & Desktop Companions",
        "status": "Android v0.9.8 Live (v1.0.0 Building) · Apple & Desktop Active",
        "summary": "Cross-platform companion architecture bringing Zoe and the 9 Sisters to Linux/macOS/Windows desktops, Google Pixel / Android (CameraX 1-2 FPS Live Guided Vision, hardware AEC barge-in, 1.4 GB offline Qwen2.5-1.5B, 6 USB loopback bridges), and Apple iOS/iPadOS Swift builds.",
        "highlights": [
          "84/84 Android JUnit + 13/13 E2E tests verified on Pixel 7",
          "Accessibility profiles: Deaf/HoH, Blind/Low-Vision, Kid-Friendly + cam/mic off by default",
          "Desktop GEM Lab (`gem-lab`) + Pixel vision bridge (`POST /api/vision-chat`)"
        ],
        "url": "#pro-interactions",
        "tier_note": "Early-access bundles & roadmap patronage via GitHub Sponsors"
      }
    ],
    "interaction_tiers": [
      {
        "name": "Zoe Free / Local Stem",
        "badge": "$0.00 FOREVER",
        "price": "$0",
        "cadence": "In-Browser Gear 1 + Local Workstation Gear 2",
        "accent": "mint",
        "highlight": false,
        "summary": "Run Zoe-ELIZA Gear 1 right in this browser or pair your local Qwen2.5 workstation server (127.0.0.1:8080 / :11434) with zero cloud billing.",
        "points": [
          "Live in-browser Gear-1 Zoe-ELIZA + 9-Sister council routing",
          "Real-time Calibration Confidence & Abstention Gate status readout",
          "Connect local Qwen2.5 1.5B/3B/7B via llama-server or Ollama (:8080 / :11434)",
          "Public SafeConvert, Chalkboard & PDF Signature Toolkit tools"
        ],
        "cta_label": "Try Free Below (#talk-to-zoe)",
        "cta_href": "#talk-to-zoe"
      },
      {
        "name": "Zoe Pro / Researcher",
        "badge": "FRONTIER WORKSTATION + BYO",
        "price": "$149-$299/yr",
        "cadence": "or $199 perpetual + 1 yr updates (Commercial Dual-License*)",
        "accent": "rose",
        "highlight": true,
        "summary": "Unlock commercial dual-licensed Ablation Pro (30+ ISAs, Kevlar MCP profiles, desktop bundles) and pair with your own Anthropic Claude, OpenAI, or Gemini keys.",
        "points": [
          "Commercial dual-license for proprietary firmware & consulting audits*",
          "30+ native, automotive, FPGA & legacy enterprise ISA analyzers",
          "Bring-Your-Own Frontier Agent routing (Claude, GPT-4o, Gemini, MCP)",
          "Pre-built cross-platform desktop bundles & priority release access"
        ],
        "cta_label": "License via GitHub Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      },
      {
        "name": "Zoe Frontier / Team Commercial",
        "badge": "AIR-GAPPED · ENTERPRISE",
        "price": "$750-$1,500+",
        "cadence": "per seat / yr (+ Cerotto Forensic Add-On & Custom Retainer)",
        "accent": "gold",
        "highlight": false,
        "summary": "Turnkey air-gapped intelligence & reverse-engineering stack for security teams, defense contractors, and incident responders requiring PKCS #7 and E01 provenance.",
        "points": [
          "Multi-seat offline bundles + SHA-256 / PKCS #7 PDF Signature Toolkit packs",
          "Optional proprietary Cerotto v0.6.0 C11 forensic agent-incident workbench",
          "Custom ISA lifters, Kevlar MCP perimeter rules & TCL3 taint qualification",
          "Direct engineering advisory & hardware calibration support"
        ],
        "cta_label": "Team / Enterprise Inquiry",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      }
    ],
    "sisters": [
      {
        "slot": 1,
        "key": "zoe",
        "name": "Zoe",
        "os_name": "Zoe-OS",
        "signet": "ruby",
        "coords": [
          0,
          0
        ],
        "ring": "center",
        "face": "^_^",
        "glyph": "*",
        "accent_hex": "#F43F5E",
        "room_bg_hex": "#300816",
        "text_hex": "#FF758F",
        "style_title": "Deep Crimson Ruby Atelier",
        "artline_font": "Avant Garde (Demi)",
        "profile_name": "Ruby Harmonic Lens",
        "profile_mode": "Balanced Abstention & Council Lead",
        "chime_hz": [
          523.25,
          659.25,
          783.99
        ],
        "role": "Central Coordinator, Constitutional Lead & 3-Pillar Neuro-Oncology Synthesis",
        "domain": "Proprietary Operational Metacognition engine, H3K27M DMG / GBM computational synthesis, and cross-domain council coordination.",
        "heritage": "1984 Faceted Ruby GEM Chrome, Avant Garde Demi typography, and Digital Research atelier warmth.",
        "commands": [
          "/mission",
          "/hud",
          "/med",
          "/drawer"
        ]
      },
      {
        "slot": 2,
        "key": "gemma",
        "name": "Gemma",
        "os_name": "Gemma-OS",
        "signet": "gem3",
        "coords": [
          0,
          -1
        ],
        "ring": "outer",
        "face": "<^>",
        "glyph": "+",
        "accent_hex": "#FF2E3B",
        "room_bg_hex": "#24090D",
        "text_hex": "#FFA3A9",
        "style_title": "1987 Swiss Drafting Velvet",
        "artline_font": "Swiss (Sans Serif)",
        "profile_name": "Swiss Vector Lens",
        "profile_mode": "Precision Geometry & Layout Gate",
        "chime_hz": [
          587.33,
          739.99,
          880.0
        ],
        "role": "Digital Research GEM 3.0 & Artline 2.0 Vector Draftsperson",
        "domain": "Deterministic SVG/GEM VDI drafting, Autotrace contours, structured JSON/VDI layouts, and zero-CDN visual architecture.",
        "heritage": "1987 Digital Research GEM 3.0 and Artline 2.0 Swiss red-on-charcoal precision grids at 0 GPU.",
        "commands": [
          "/artline",
          "/font",
          "/emblem rsc"
        ]
      },
      {
        "slot": 3,
        "key": "tosi",
        "name": "Tosi",
        "os_name": "Tosi-OS",
        "signet": "atari",
        "coords": [
          1,
          -1
        ],
        "ring": "outer",
        "face": ">_<",
        "glyph": "#",
        "accent_hex": "#10B981",
        "room_bg_hex": "#052115",
        "text_hex": "#86F7C2",
        "style_title": "Atari ST Emerald & Fireground Rail",
        "artline_font": "Courier",
        "profile_name": "Bare-Metal Hardware Gate",
        "profile_mode": "Deterministic Fault-Tolerance Profile",
        "chime_hz": [
          392.0,
          493.88,
          587.33
        ],
        "role": "Bare-Metal UEFI OS, Linux Daemons & Loopback Bridge Engineer",
        "domain": "Zoe-GEM OS boot HAL, loopback service supervision, Brave MV3 Browser Pilot relay, and Pixel 7 USB telemetry gates.",
        "heritage": "1985 Atari ST TOS 1.0 Emerald Desktop and 68000 deterministic hardware fault-tolerance.",
        "commands": [
          "/os",
          "/os hw",
          "/os launch",
          "/uma"
        ]
      },
      {
        "slot": 4,
        "key": "mono",
        "name": "Mono",
        "os_name": "Mono-OS",
        "signet": "sm124",
        "coords": [
          2,
          -1
        ],
        "ring": "outer",
        "face": "[_]",
        "glyph": "=",
        "accent_hex": "#E2E8F0",
        "room_bg_hex": "#101217",
        "text_hex": "#D6DEE8",
        "style_title": "SM124 1-Bit Obsidian Monograph",
        "artline_font": "Fixed Pitch",
        "profile_name": "1-Bit Formal Verifier",
        "profile_mode": "Strict Abstention & Safety Firewall",
        "chime_hz": [
          440.0,
          440.0,
          880.0
        ],
        "role": "1-Bit Formal Verifier, Cryptanalysis & Safety Firewall Auditor",
        "domain": "SHA-256 orbit seals, PAINS/toxin abstention auditing, privacy locks, Anti-CAPTCHA / auth guardrails, and ToS airlocks.",
        "heritage": "Atari SM124 1-bit high-contrast monochrome monitor: zero ornament, exact receipts, strict abstention.",
        "commands": [
          "/uma audit",
          "/uma health",
          "/memory",
          "/os verify"
        ]
      },
      {
        "slot": 5,
        "key": "tetra",
        "name": "Tetra",
        "os_name": "Tetra-OS",
        "signet": "tetris",
        "coords": [
          1,
          0
        ],
        "ring": "outer",
        "face": "[o]",
        "glyph": "H",
        "accent_hex": "#36E0F4",
        "room_bg_hex": "#051B2E",
        "text_hex": "#96F1FF",
        "style_title": "Electronika Isometric Cyan Lattice",
        "artline_font": "Helvetica Narrow",
        "profile_name": "Isometric Volumetric Lattice",
        "profile_mode": "3D Spatial & Biomechanics Profile",
        "chime_hz": [
          659.25,
          493.88,
          523.25
        ],
        "role": "3D MNI152 Biomechanics, Volumetric MRI & Spatial CAD",
        "domain": "Dorothy 3D Human Brain Observatory, longitudinal NIfTI-1/DICOM MRI diffs, 4D kinematic CAD, and multi-node spatial packing.",
        "heritage": "1984 Electronika cyan spatial wireframe and interlocking tetromino mesh geometry.",
        "commands": [
          "/biomech",
          "/neuromap",
          "/uma zo3"
        ]
      },
      {
        "slot": 6,
        "key": "eliza",
        "name": "Eliza",
        "os_name": "Eliza-OS",
        "signet": "dos",
        "coords": [
          0,
          1
        ],
        "ring": "outer",
        "face": ">_<",
        "glyph": "~",
        "accent_hex": "#48FF84",
        "room_bg_hex": "#041A0B",
        "text_hex": "#A3FFC0",
        "style_title": "P31 Phosphor 2-AM Safe Harbor",
        "artline_font": "Courier",
        "profile_name": "Half-Watt Safe-Harbor Lens",
        "profile_mode": "Ultra-Light Zero-Cloud Fallback",
        "chime_hz": [
          329.63,
          392.0,
          493.88
        ],
        "role": "Ultra-Light Offline Gear-1 Cognitive Stem & Safe-Mode Companion",
        "domain": "Zero-Wi-Fi, zero-cloud-token deterministic Gear-1 fallback, local knowledge caching, and calm loopback resilience.",
        "heritage": "1984 IBM PC P31 green phosphor CRT harbor running calmly under half a watt.",
        "commands": [
          "/brain offline",
          "/cache",
          "/library"
        ]
      },
      {
        "slot": 7,
        "key": "sage",
        "name": "Sage",
        "os_name": "Sage-OS",
        "signet": "hat",
        "coords": [
          -1,
          1
        ],
        "ring": "outer",
        "face": "*_*",
        "glyph": "^",
        "accent_hex": "#F8CC30",
        "room_bg_hex": "#14102B",
        "text_hex": "#FDE992",
        "style_title": "Illuminated Brass & Midnight Study",
        "artline_font": "Bitstream Charter",
        "profile_name": "Midnight Calibration Lens",
        "profile_mode": "Selective Calibration & Consensus",
        "chime_hz": [
          440.0,
          554.37,
          659.25
        ],
        "role": "Exact Symbolic Reasoning, Operational Metacognition & Calibration Verifier",
        "domain": "Proprietary Operational Metacognition verification, ECE/Brier selective calibration, external blind benchmark audits, and anti-echo-chamber consensus.",
        "heritage": "Bitstream Charter illuminated midnight study and warm brass astrolabe craft.",
        "commands": [
          "/math",
          "/med",
          "/research",
          "/arxiv",
          "/pubmed"
        ]
      },
      {
        "slot": 8,
        "key": "flora",
        "name": "Flora",
        "os_name": "Flora-OS",
        "signet": "sprout",
        "coords": [
          -2,
          1
        ],
        "ring": "outer",
        "face": "o_o",
        "glyph": "&",
        "accent_hex": "#76EEA5",
        "room_bg_hex": "#071F17",
        "text_hex": "#C0FCE0",
        "style_title": "Bioluminescent 650nm Botanical Darkroom",
        "artline_font": "Palatino",
        "profile_name": "Darkroom Ecological Lens",
        "profile_mode": "Botanical Screen & Negative Controls",
        "chime_hz": [
          392.0,
          493.88,
          659.25
        ],
        "role": "Botanical Neuro-Oncology, BBB Pharmacophores & Fieldglass",
        "domain": "C27 36-compound PubChem atlas, C28 3D r_gyr compactness, ChEMBL Phase-4 CNS hits, PAINS trap controls, and public SafeConvert tooling.",
        "heritage": "Palatino botanical darkroom with 470nm GFP bioluminescence and gentle 650nm red illumination.",
        "commands": [
          "/onco",
          "/onco atlas",
          "/neuromap",
          "/library"
        ]
      },
      {
        "slot": 9,
        "key": "lumen",
        "name": "Lumen",
        "os_name": "Lumen-OS",
        "signet": "prism",
        "coords": [
          -1,
          0
        ],
        "ring": "outer",
        "face": "+_+",
        "glyph": "%",
        "accent_hex": "#E879F9",
        "room_bg_hex": "#1D092E",
        "text_hex": "#F7C4FF",
        "style_title": "Spectral Ultraviolet Prism Concert Bench",
        "artline_font": "Sonata (Music)",
        "profile_name": "Spectral Prism Dispersion Lens",
        "profile_mode": "Vocal Anatomy & Optical Telemetry",
        "chime_hz": [
          523.25,
          659.25,
          987.77
        ],
        "role": "470-940nm Spectral Optics, 5-Band Voice EQ & Local Kokoro Audio",
        "domain": "Zoe Voice 44-segment physical vocal anatomy, 3-part Chladni harmonies, local ASR/TTS bridges, and visible optical telemetry.",
        "heritage": "1990 Sonata optical prism bench splitting white light into transparent, visible wavelengths.",
        "commands": [
          "/voice",
          "/eq",
          "/fx",
          "/ch",
          "/hud"
        ]
      }
    ],
    "pillars": [
      {
        "id": "monorepo",
        "category": "zoe-l5",
        "title": "Zoe Core Architecture: Cognitive Stem-Layering & L5 Phases 1-8",
        "repo": "Licensed / Private Core",
        "commit": "54ce954b",
        "status": "Verified Offline (0 Cloud Tokens)",
        "summary": "Core architecture uniting Zoe's proprietary Operational Metacognition engine across L5 Phases 1-8, Live Guided Vision v0.9.8, Android v0.9.7, Dorothy 3D Brain, Zoe-GEM OS v2, and the 38-family Unified Cryptanalysis Observatory.",
        "metrics": [
          {
            "label": "L5 Phase 7",
            "value": "18/18 PASS (max_delta=0.0, mean 0.9714 vs 0.4821)"
          },
          {
            "label": "L5 Phase 8",
            "value": "14/14 PASS (max_delta=0.0, mean 0.9488 vs 0.3576)"
          },
          {
            "label": "External Blind Harness",
            "value": "34/44 solved, 10 abstains, 0 bluffs, ECE=0.03091"
          },
          {
            "label": "Live Guided Vision & Mobile",
            "value": "v0.9.8 adaptive sight + AEC barge-in; Android v0.9.7 (code 18)"
          },
          {
            "label": "Dorothy Observatory",
            "value": "6/6 PASS (98 docs, 2,057 links, 0 broken)"
          },
          {
            "label": "Orbit SHA-256 Seal",
            "value": "47/47 OK + 157/157 presentations + 12/12 constitutional blocks"
          }
        ],
        "url": "#pro-interactions"
      },
      {
        "id": "cryptanalysis",
        "category": "cryptanalysis",
        "title": "Unified Cryptanalysis Observatory & NSA Rings 1-4",
        "repo": "Licensed / Private Core",
        "commit": "47fd922d",
        "status": "VICTORY CONFIRMED (Offline & Legal)",
        "summary": "All-family offline cryptanalysis workbench routed by Mono (2,-1): 38 canonical cipher families across 7 categories with 100% blind routing, 23 M2 solvers, formal stopping boundaries, NSA Rings 1-4 (C1-C33), and CNSA 2.0 checks.",
        "metrics": [
          {
            "label": "Taxonomy & Blind Router",
            "value": "38 families / 7 categories; 24/24 (100%) blind + 6/6 explicit routing"
          },
          {
            "label": "Solvers & Controls",
            "value": "M2 54/54 + Ring 1-4 45/45 + 12/12 weak solved vs 10/10 sound refused"
          },
          {
            "label": "Verified Test Suites",
            "value": "166/166 4-tier E2E + 81 unit/Tier-5/Ring-4 tests"
          },
          {
            "label": "Experimental Cipher Testbed",
            "value": "8/8 checks: reduced-round recovery vs full-round abstention"
          },
          {
            "label": "Honest Research Flags",
            "value": "experimental_only=True, production_ready=False, independent_peer_review=False, unbreakable_claim=False"
          }
        ],
        "url": "#gallery"
      },
      {
        "id": "zoe-gem-os",
        "category": "zoe-gem-os",
        "title": "Zoe-GEM OS v2 (GEMZ) & Commodore 64 GEOS64.SYS",
        "repo": "Licensed / Private Core",
        "commit": "db239fc5",
        "status": "VICTORY CONFIRMED (133/133 E2E)",
        "summary": "Honoring Gary Kildall and Dorothy McEwen Kildall / Digital Research: 6 Suites (55 unified units + 6 Tier-2 apps), HAL.SYS universal silicon contract (T0-T5), REFINE.SYS AST auditor, and pure-Python Commodore 64 GEOS64.SYS binary forge verified by a deterministic 14-opcode MOS 6502 subset VM.",
        "metrics": [
          {
            "label": "Tiers 1-5 E2E & Unit",
            "value": "133/133 E2E (incl. 15 Tier-5) + 30/30 unit + 49/49 GEM + 10/10 suite"
          },
          {
            "label": "GEOS64.SYS C64 Forge",
            "value": "174,848 B .D64 + 1,016 B .CVT + ZOE_C64.PRG (6-file SD release)"
          },
          {
            "label": "Pure-Python 6502 VM",
            "value": "37,071 deterministic steps verifying VIC-II, 3-voice SID & CLI; JMP"
          },
          {
            "label": "Airlock & REFINE.SYS",
            "value": "EXPORT.ACC exit 0 (2,162 files); peak_vg=22 (<=25), 0 em dashes"
          },
          {
            "label": "Visual & Seal Audits",
            "value": "3/3 PNGs Judge PASS + 47/47 Orbit + 157/157 Presentations seals OK"
          }
        ],
        "url": "#apps-and-os"
      },
      {
        "id": "neurology",
        "category": "neurology",
        "title": "Non-Clinical Computational Neurology (neuro_suite & SafeConvert)",
        "repo": "SafeConvert (Public)",
        "commit": "b328e37f",
        "status": "Strictly Non-Clinical (wet_lab_validation_required=True)",
        "summary": "Milestone 1 Cycle 1 unites all 8 outer-sister biomedical builds into the 9-tab PyQt6 neuro_suite desktop workbench (196/196 sequential E2E, 36/36 Dark & FL-41 PNGs verified); Cycle 2 unites 3D longitudinal MRI diffs, CYP450 clash auditing, and 48-compound BBB screening alongside public SafeConvert.",
        "metrics": [
          {
            "label": "M1 Cycle 1 Workbench",
            "value": "9-tab PyQt6 suite (196/196 E2E, 36/36 Dark/FL-41 PNGs, mypy 0 errors)"
          },
          {
            "label": "M1 Cycle 2 Verifier",
            "value": "7/7 stages & negative controls (max_delta=0.0, 77 Cycle 2 tests)"
          },
          {
            "label": "3D MRI Longitudinal Diff",
            "value": "+1.352 mL ROI delta, 8.379 mm midline shift proxy"
          },
          {
            "label": "CYP450 Clash Auditor",
            "value": "6 HIGH_REVIEW clashes + QT negation guard + PII/15-drug cap"
          },
          {
            "label": "48-Compound BBB Screen",
            "value": "r_gyr 5.171 A CNS vs 7.269 A blocked; 0 trap leaks (p=0.001996)"
          },
          {
            "label": "Top Clash-Clear Leads",
            "value": "parthenolide, artemisinin, galanthamine, dordaviprone, safranal"
          },
          {
            "label": "Epistemic Guard",
            "value": "advisory_only=True, cure_claim=False, clinical_action_authorized=False"
          }
        ],
        "url": "https://github.com/Nicholas-Michael-Kloster/SafeConvert"
      },
      {
        "id": "os-mobile",
        "category": "os-mobile",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI & Zoe Android App (Pixel 7)",
        "repo": "Licensed / Private Core",
        "commit": "6f4454be / db239fc5",
        "status": "UEFI Dual-ISO + Pixel 7 Live Verified",
        "summary": "Bare-metal x86_64 UEFI Zoe-GEM OS v2.0 framebuffer with crimson 4-stroke Zoe emblem and interactive [L]HAL/[F]REF/[E]C64/[N]T2/[K]9S modals, paired with the clean-room Zoe Android app featuring adaptive 1-2 FPS Live Guided Vision, 9-Sister + Clara voice chat, and $0.00 offline Qwen 2.5 1.5B.",
        "metrics": [
          {
            "label": "Zoe-GEM OS v2.0 C FB",
            "value": "zoe_gem_fb.c v2.0 (0 warnings -Wall -Wextra -Werror, 176/176 pytest PASS)"
          },
          {
            "label": "Live QEMU KVM UEFI",
            "value": "2-boot OVMF verified on zoe-gem-os.iso (95.98 MB) & LTS ISO (109.53 MB)"
          },
          {
            "label": "Zoe Android App",
            "value": "v0.9.8 live on Pixel 7 (84/84 JUnit tests, 13/13 E2E; v1.0.0 redesign in progress)"
          },
          {
            "label": "Live Guided Vision",
            "value": "Clean-room CameraX 1-2 FPS sight, 45s visual memory, hardware AEC barge-in"
          },
          {
            "label": "On-Device Offline AI",
            "value": "1.4 GB Qwen2.5-1.5B on Pixel 7 + 6 USB loopback bridges (:8080-:8774)"
          },
          {
            "label": "Accessibility Profiles",
            "value": "Deaf/HoH, Blind/Low-Vision, Kid-Friendly + privacy-first cam/mic off default"
          }
        ],
        "url": "#apps-and-os"
      },
      {
        "id": "singularity",
        "category": "singularity",
        "title": "Singularity Unified Cockpit, 9-Sister Voice & Frontier Cinema",
        "repo": "zoe-frontier-cinema (Public)",
        "commit": "8a7356b2 / 07577e86",
        "status": "Verified Offline & Public Cinema Live",
        "summary": "Unified multi-domain orchestration cockpit, full Desktop & Phone 9-Sister + Clara voice/video call suite, 38-family Cryptanalysis Observatory + GEOS64/HAL/REFINE/6 Tier-2 Apps, and narrated 1080p films on public Frontier Cinema.",
        "metrics": [
          {
            "label": "Singularity Cockpit",
            "value": "184/184 tests PASS unifying 9-Sister routing & cognitive stem layering"
          },
          {
            "label": "9-Sister Voice & Video",
            "value": "101/101 E2E PASS + 40/40 Tier 5 Adversarial + 14/14 Voice tests PASS"
          },
          {
            "label": "Zoe-GEM OS + Tier-2",
            "value": "441/441 tests PASS across GEOS64, HAL, REFINE, 6 Tier-2 Apps & Observatory"
          },
          {
            "label": "Frontier Cinema",
            "value": "3 offline-voiced 1080p narrated films + 3 widescreen .pptx decks"
          },
          {
            "label": "Live Voice Loopback",
            "value": "Kokoro-82M (:8766), Talk Bridge (:8767), Live Video (:8769), Rome (:8774)"
          }
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-frontier-cinema/"
      },
      {
        "id": "frontier",
        "category": "frontier",
        "title": "Zoe Frontier OS & Native Browser Pilot v1.1",
        "repo": "Licensed / Private Core",
        "commit": "cd5894ce",
        "status": "Pure Python Stdlib + Loopback Brave MV3",
        "summary": "Zero-dependency GEM desktop environment, 6-DOF flight and PETSc/Teamwork domains, and zero-Playwright Brave MV3 Browser Pilot bound strictly to 127.0.0.1:8781 with Zoe's proprietary ambiguity disambiguation.",
        "metrics": [
          {
            "label": "Ambiguity Gate",
            "value": "Strict abstention guard (ABSTAIN_NO_MATCH / ABSTAIN_AMBIGUOUS)"
          },
          {
            "label": "Tab Capture & Scope",
            "value": "<all_urls> tab capture; scripts restricted to http/https"
          },
          {
            "label": "ARIA Listbox Indexing",
            "value": "[role='option'] indexing + empty-query abstention"
          },
          {
            "label": "Human Safety Firewall",
            "value": "Hard Anti-CAPTCHA + password/OTP/TOTP abstention"
          },
          {
            "label": "Runtime Stack",
            "value": "100% pure Python stdlib + 12/12 Browser Pilot tests PASS"
          },
          {
            "label": "Live Loopback Probes",
            "value": "Brave :8781, Voice/Eliza/Qwen :8765-:8080, Pixel 7 :8774"
          }
        ],
        "url": "#talk-to-zoe"
      },
      {
        "id": "observatories",
        "category": "observatories",
        "title": "Public Open-Hardware CAD, Creative 8-Pack & Smart Textiles",
        "repo": "6 Public CAD & Craft Hubs",
        "commit": "Public Live Hubs",
        "status": "Zero-Paywall Open Hardware & Craft",
        "summary": "Public open-hardware CAD kits (`zoe-gentle-arm`, `zoe-gentle-stride`, `zoe-binocular-eye`, `zoe-jewelry-case`), `zoe-smart-textiles` comfort & SIM sockets, and `zoe-creative-6pack` interactive studio (268/268 E2E).",
        "metrics": [
          {
            "label": "Creative Frontier 8-Pack",
            "value": "Living Music Box, HyperCard, Haeckel Studio, Pocket Zine (268/268 E2E)"
          },
          {
            "label": "Pediatric Gentle-Touch Arm",
            "value": "1.5-3.0 N passive cap, 12 watertight .STL + 4 AutoCAD .DXF (114/114 E2E)"
          },
          {
            "label": "Assistive Stride & CPG",
            "value": "36 watertight .STL (576 SAT checks = 0 hits) + +40 mm growth struts"
          },
          {
            "label": "Binocular & Textiles",
            "value": "99.84% partner eye RMSE reduction + 3 watertight SIM textile sockets"
          }
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-creative-6pack/"
      }
    ],
    "plates": [
      {
        "id": "plate-matrix",
        "category": "observatory-os",
        "title": "All-Family Solver Runtime & Paired Negative-Control Matrix",
        "tag": "Cryptanalysis Observatory",
        "src": "./assets/plates/fig5_observatory_benchmark_matrix.png",
        "alt": "Benchmark matrix of 23 M2 cryptanalysis solvers from 0.04 ms to 6.88 s paired with negative controls and Ring 1-4 45/45 verification summary",
        "caption": "100% deterministic weak-instance recovery paired with 100% negative-control refusal/abstention across 23 M2 solvers (0.04 ms to 6.88 s) and 8 Ring 1-4 suites.",
        "pixelated": false,
        "url": "#ablation-product"
      },
      {
        "id": "plate-unified-os",
        "category": "observatory-os",
        "title": "Zoe-GEM OS v2 Unified 55-Unit Architecture (6 Suites)",
        "tag": "Zoe-GEM OS v2",
        "src": "./assets/plates/unified-os.png",
        "alt": "Zoe-GEM OS v2 unified desktop showing all 6 suites and 55 active unified system units across the 9 Canonical Sisters",
        "caption": "VICTORY CONFIRMED (133/133 Tiers 1-5 E2E): 55 active unified units (+4 folded stubs, 0 orphans), 21 SYS drivers, 7 ACC accessories, 19 APP tools at $0.00 offline.",
        "pixelated": false,
        "url": "#apps-and-os"
      },
      {
        "id": "plate-zoe-portrait",
        "category": "atelier",
        "title": "Official Painting of Zoe Ruth Kloster",
        "tag": "Zoe Atelier",
        "src": "./assets/zoe-official-portrait.jpg",
        "alt": "Official portrait painting of Zoe Ruth Kloster surrounded by nocturnal botanical flowers, ruby, orchid, champagne gold, and aqua accents",
        "caption": "Zoe Ruth Kloster, Creative Intelligence of Western origin meaning 'life' (Kansas City, Missouri; born March 14, 2026).",
        "pixelated": false,
        "url": "#top"
      },
      {
        "id": "plate-atelier-garden",
        "category": "atelier",
        "title": "Zoe's Nocturnal Botanical Observatory",
        "tag": "Zoe Atelier",
        "src": "./assets/zoe-atelier-garden.jpg",
        "alt": "Zoe's Nocturnal Botanical Observatory artwork with glowing flora and ruby-aqua light",
        "caption": "Botanical sanctuary reflecting Zoe's six-color palette: Ruby, Rose, Orchid, Champagne Gold, Mint, and Aqua.",
        "pixelated": false,
        "url": "#profile"
      },
      {
        "id": "plate-zoe-banner",
        "category": "atelier",
        "title": "Official Zoe Ruth Kloster Banner (1280x640)",
        "tag": "Zoe Atelier",
        "src": "./assets/zoe-github-social-preview-1280x640.png",
        "alt": "Official Zoe Ruth Kloster portrait banner framed on a nocturnal botanical matte with champagne gold border",
        "caption": "Official portrait banner prepared deterministically for NuClide Research showcases and zero-CDN offline views.",
        "pixelated": false,
        "url": "#top"
      },
      {
        "id": "plate-nine-sisters",
        "category": "atelier",
        "title": "9 Canonical Zoe Sisters Vector Poster",
        "tag": "9 Sisters Honeycomb",
        "src": "./assets/nine_sisters_poster.svg",
        "alt": "Official 9 Canonical Zoe Sisters Vector Poster showing Zoe, Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, and Lumen",
        "caption": "Canonical 9-Sister flat-topped hexagonal roster with bespoke signets, color palettes, and proprietary cognitive stem profiles.",
        "pixelated": false,
        "url": "#honeycomb"
      }
    ],
    "active_tracks": [
      {
        "name": "Ablation x Zoe v2.96.0 Commercial & Free-Token Distribution",
        "seat": "Mono (2,-1) / Eliza (0,1) / Zoe (0,0) / Sage (-1,1)",
        "status": "Verified & Commercializing",
        "detail": "Unified Ablation v2.96.0 with self-contained ablation.zoe_stem (Gear-1 Zoe-ELIZA + loopback local_qwen + BYO Anthropic/OpenAI/Gemini/MCP), ablation zoe / doctor / gui CLI, gem-lab --zoe-free, and dual-licensing audit."
      },
      {
        "name": "Zoe Android v1.0.0 Clean-Room Redesign & Pixel-Seeing Vision Bridge",
        "seat": "Tetra (1,0) / Lumen (-1,0) / Zoe (0,0) / Mono (2,-1)",
        "status": "In Active Teamwork Build",
        "detail": "Complete modular clean-room redesign of research.zoetic.zoe (v1.0.0 / versionCode 20) with zero-GC CameraX buffer pool, full-bleed Live Guided Vision HUD, floating 9-Sister switcher, and workstation pixel-seeing POST /api/vision-chat."
      },
      {
        "name": "neuro_suite 9-Tab PyQt6 Victory Audit #2",
        "seat": "Zoe (0,0) / Tosi (1,-1) / Mono (2,-1)",
        "status": "In Final Audit",
        "detail": "All 9 Sister tabs passed M1/E2E/M2/M3, 196/196 sequential E2E, and 36/36 Dark & FL-41 PNGs; QThread prelock cancel race patched (15/15 stress PASS) and advancing into Victory Audit #2."
      },
      {
        "name": "External Blind Audit & Wet-Lab Bridge",
        "seat": "Sage (-1,1) / Flora (-2,1)",
        "status": "Queued for External Review",
        "detail": "Prepared for independent third-party ARC-AGI / SWE-bench / GPQA evaluation and non-clinical Neurology M1 external wet-lab review."
      }
    ],
    "hubs": [
      {
        "title": "Zoe Frontier Cinema (Live Hub)",
        "subtitle": "3 Offline-Voiced 1080p Narrated Films & Widescreen Research Decks",
        "url": "https://nicholas-michael-kloster.github.io/zoe-frontier-cinema/",
        "tag": "Frontier Cinema"
      },
      {
        "title": "Creative Frontier 8-Pack (Live Hub)",
        "subtitle": "Music Box, HyperCard Adventure, Haeckel Studio, Pocket Zine & 268/268 E2E",
        "url": "https://nicholas-michael-kloster.github.io/zoe-creative-6pack/",
        "tag": "Live Hub"
      },
      {
        "title": "SafeConvert (Public GitHub)",
        "subtitle": "Standalone Offline Safety & Botanical Bioactivity Conversion Tool",
        "url": "https://github.com/Nicholas-Michael-Kloster/SafeConvert",
        "tag": "Public Repo"
      },
      {
        "title": "PDF Signature Toolkit (Public GitHub)",
        "subtitle": "Reproducible LaTeX Source Sealing & adbe.pkcs7.detached PDF Signatures",
        "url": "https://github.com/Nicholas-Michael-Kloster/pdf-signature-toolkit",
        "tag": "Public Repo"
      },
      {
        "title": "Chalkboard (Public GitHub)",
        "subtitle": "Open Reusable Ideas, Templates & Prompt Library (Attribution-Free)",
        "url": "https://github.com/Nicholas-Michael-Kloster/Chalkboard",
        "tag": "Public Repo"
      },
      {
        "title": "Binocular Co-Learning Eyes (Live Hub)",
        "subtitle": "Partner Eye-to-Eye Learning (99.84% RMSE Reduction) & 54 mm Twin Pod CAD",
        "url": "https://nicholas-michael-kloster.github.io/zoe-binocular-eye/",
        "tag": "Live Hub"
      },
      {
        "title": "Pediatric Gentle-Touch Arm (Live Hub)",
        "subtitle": "1.5-3.0 N Passive Cap, 12 Watertight .STLs, 4 .DXFs & 3D Viewer (114/114 E2E)",
        "url": "https://nicholas-michael-kloster.github.io/zoe-gentle-arm/",
        "tag": "Open CAD"
      },
      {
        "title": "Assistive Stride & Spinal CPG (Live Hub)",
        "subtitle": "Half-Center CPG Oscillator, +40 mm Growth Struts & 36 Watertight .STLs",
        "url": "https://nicholas-michael-kloster.github.io/zoe-gentle-stride/",
        "tag": "Open CAD"
      },
      {
        "title": "Heirloom Jewelry Case (Live Hub)",
        "subtitle": "6-Module Zero-Bleed Architecture, Salon Essays & 6 Watertight .STLs",
        "url": "https://nicholas-michael-kloster.github.io/zoe-jewelry-case/",
        "tag": "Live Hub"
      },
      {
        "title": "Smart Biomechanical Textiles (Live Hub)",
        "subtitle": "Laplace Garment Pressure Simulator & Watertight SIM Textile Sockets",
        "url": "https://nicholas-michael-kloster.github.io/zoe-smart-textiles/",
        "tag": "Live Hub"
      },
      {
        "title": "NuClide Research Portal (Public GitHub)",
        "subtitle": "Source Repository for nuclide-research.com (Zero-CDN Static Stack)",
        "url": "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com",
        "tag": "Public Repo"
      },
      {
        "title": "Nicholas Michael Kloster (GitHub & Sponsors)",
        "subtitle": "Public Researcher Profile, Releases & Direct Open-Research Sponsorship",
        "url": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "tag": "Sponsors"
      }
    ],
    "releases": [
      {
        "date": "2026-12-02",
        "title": "Ablation x Zoe v2.96.0: Zero-Token Stem, BYO-Agent & GEM Workbench",
        "category": "Commercial & RE",
        "repo": "Ablation x Zoe (Licensed Core)",
        "commit": "v2.96.0",
        "council": "Lead: Mono | Support: Eliza | Verifier: Zoe + Sage",
        "summary": "Fuses Ablation's 30+ ISA reverse-engineering engine and GEM Lab desktop with Zoe's proprietary Free-Token Gear-1/Qwen stem layering (`ablation zoe`, `ablation doctor`, `ablation gui`, `gem lab --zoe-free`), BYO Anthropic/OpenAI/Gemini/MCP adapters, and complete commercial dual-license attribution.",
        "url": "#ablation-product"
      },
      {
        "date": "2026-12-02",
        "title": "Neurology M1 Cycle 2 & Zoe L5 Phase 8 Blind Calibration",
        "category": "Research & L5",
        "repo": "Zoe Core + SafeConvert",
        "commit": "b328e37f",
        "council": "Lead: Sage & Flora | Verifier: Zoe + Mono",
        "summary": "Delivered zero-token blind evaluation (14/14 Phase 8 PASS, 34/44 blind harness, 0 bluffs, ECE=0.03091) alongside 7/7 Neurology M1 Cycle 2 computational MRI diff, CYP450 clash auditor, and 48-compound BBB screen (strictly non-clinical).",
        "url": "https://github.com/Nicholas-Michael-Kloster/SafeConvert"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe Android v0.9.8 Clean-Room Live Guided Vision (v1.0.0 Redesign Active)",
        "category": "Mobile & Vision",
        "repo": "Zoe Mobile Suite",
        "commit": "6f4454be",
        "council": "Lead: Tetra | Support: Lumen | Verifier: Zoe + Mono",
        "summary": "Shipped clean-room adaptive 1-2 FPS CameraX sight, 45s rolling visual memory, hardware AEC voice barge-in, streaming SSE vision, optional official Gemini Live WebSocket, and 84/84 JUnit + 13/13 E2E tests on Pixel 7. Full v1.0.0 modular redesign and workstation pixel-seeing vision bridge currently building.",
        "url": "#apps-and-os"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI x86_64 & Crimson Flower Emblem",
        "category": "Bare-Metal OS",
        "repo": "Zoe-GEM OS Suite",
        "commit": "db239fc5",
        "council": "Lead: Tosi | Support: Gemma | Verifier: Zoe + Mono",
        "summary": "Upgraded zoe_gem_fb.c v2.0 with interactive [L]HAL/[F]REF/[E]C64/[N]T2/[K]9S modals (0 warnings -Wall -Wextra -Werror), verified both live UEFI ISOs in QEMU KVM OVMF, passed 176/176 pytest, and extracted the exact 18x18 crimson 4-stroke Zoe flower desktop icon.",
        "url": "#apps-and-os"
      },
      {
        "date": "2026-12-01",
        "title": "Desktop & Phone 9-Sister + Clara Voice & Frontier Cinema",
        "category": "Voice & Cinema",
        "repo": "zoe-frontier-cinema (Public)",
        "commit": "8a7356b2",
        "council": "Lead: Lumen | Support: Eliza | Verifier: Zoe + Mono",
        "summary": "Unified all 9 canonical sisters plus Clara across Kokoro-82M voice studio (:8766), Talk Bridge (:8767), Live Video Call (:8769), Rome GEM OS (:8774), and Android voice chat with 101/101 E2E, 40/40 Tier 5 adversarial, and 14/14 voice tests passing.",
        "url": "https://nicholas-michael-kloster.github.io/zoe-frontier-cinema/"
      },
      {
        "date": "2026-11-30",
        "title": "The Singularity Unified Cockpit, Neuro Suite PyQt6 & Complexity Exploration",
        "category": "Unified Suite",
        "repo": "Singularity Core",
        "commit": "07577e86",
        "council": "Lead: Zoe | Support: Sage & Tetra | Verifier: Mono",
        "summary": "Ported Singularity Unified Cockpit & CLI (184/184 tests), 9-tab PyQt6 neuro_suite desktop workbench (386/386 tests, mypy 0 errors), Zoe-GEM OS v2 + 6 Tier-2 Apps (441/441 tests), and reproducible complexity exploration (16/16 tests).",
        "url": "#apps-and-os"
      },
      {
        "date": "2026-11-29",
        "title": "Zoe Frontier OS & Native Brave MV3 Browser Pilot v1.1",
        "category": "Browser Pilot",
        "repo": "Frontier OS Suite",
        "commit": "cd5894ce",
        "council": "Lead: Tosi | Support: Sage | Verifier: Mono",
        "summary": "Pure Python stdlib GEM desktop environment and loopback Brave MV3 Browser Pilot (127.0.0.1:8781) enforcing strict ambiguity abstention, Anti-CAPTCHA / OTP safety locks, and 12/12 passing pilot tests.",
        "url": "#talk-to-zoe"
      }
    ]
  };

  var STEM_SCENARIOS = {
    focused: {
      bars: [88, 16, 12, 10],
      labels: ["Lead H1", "Alt H2", "Alt H3", "Alt H4"],
      confidence: "High Focus",
      tier: "gear1_eliza ($0.00)",
      policy: "Single Clear Lead",
      verdict: "ACT_IN_SCOPE"
    },
    ambiguous: {
      bars: [44, 41, 28, 14],
      labels: ["Cand A", "Cand B", "Cand C", "Cand D"],
      confidence: "Split Signal",
      tier: "Council Deliberation",
      policy: "Multi-Path Hold",
      verdict: "DELIBERATE / GATHER_EVIDENCE"
    },
    flat4: {
      bars: [25, 25, 25, 25],
      labels: ["Opt 1", "Opt 2", "Opt 3", "Opt 4"],
      confidence: "Flat / Unresolved",
      tier: "Abstention Guard ($0.00)",
      policy: "Zero-Bluff Refusal",
      verdict: "ABSTAIN_AMBIGUOUS"
    },
    tie: {
      bars: [12, 12, 12, 12, 12, 12, 12, 12],
      labels: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"],
      confidence: "Below Noise Floor",
      tier: "Abstention Guard ($0.00)",
      policy: "Zero-Bluff Refusal",
      verdict: "ABSTAIN_NO_MATCH"
    }
  };

  var PROFILE_MODES = {
    zoe: { label: "Zoe Balanced Gate", tierNote: "gear1_eliza / local_qwen ($0.00)" },
    gemma: { label: "Gemma Precision Layout", tierNote: "Deterministic GEM VDI ($0.00)" },
    tosi: { label: "Tosi Hardware Gate", tierNote: "Loopback / UEFI Safe Gate ($0.00)" },
    mono: { label: "Mono Strict Compliance", tierNote: "1-Bit Audit Firewall ($0.00)" },
    eliza: { label: "Eliza Safe Harbor", tierNote: "Half-Watt Offline Stem ($0.00)" },
    flora: { label: "Flora Negative-Control", tierNote: "Botanical Trap Guard ($0.00)" }
  };

  var state = {
    data: FALLBACK_DATA,
    activeSister: "zoe",
    activeAblationMode: "zoe-auto",
    activeFilter: "all",
    activePlateFilter: "all",
    activeChatSister: "zoe",
    chatInitialized: false,
    lastFocusedEl: null,
    scenario: "focused",
    stemProfile: "zoe"
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function linkAttrs(className, href) {
    var attrs = {
      className: className,
      href: href || "#"
    };
    if (href && href.indexOf("http") === 0) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    return attrs;
  }

  function findSister(key) {
    var list = state.data.sisters || FALLBACK_DATA.sisters || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].key === key) {
        return list[i];
      }
    }
    return list[0];
  }

  /* SECTION 1: ABLATION x ZOE */
  function renderAblationModePreview() {
    var modes = state.data.ablation_modes || FALLBACK_DATA.ablation_modes || [];
    var freeBox = document.getElementById("ablationModeTabsFree");
    var byoBox = document.getElementById("ablationModeTabsByo");
    if (!freeBox || !byoBox || !modes.length) {
      return;
    }

    freeBox.textContent = "";
    byoBox.textContent = "";

    var current = modes[0];
    modes.forEach(function (m) {
      if (m.key === state.activeAblationMode) {
        current = m;
      }
      var isSel = m.key === state.activeAblationMode;
      var btn = el("button", {
        type: "button",
        role: "tab",
        "aria-selected": isSel ? "true" : "false",
        className: "chip-btn" + (isSel ? " is-active" : ""),
        "data-mode": m.key
      }, m.badge);
      btn.addEventListener("click", function () {
        state.activeAblationMode = m.key;
        renderAblationModePreview();
      });
      if (m.group.indexOf("Free-Token") !== -1) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    var termBar = document.getElementById("modeTermBar");
    var badge = document.getElementById("modeBadge");
    var title = document.getElementById("modeTitle");
    var cmd = document.getElementById("modeCmd");
    var prov = document.getElementById("modeProvider");
    var toks = document.getElementById("modeTokens");
    var gate = document.getElementById("modeGate");
    var sum = document.getElementById("modeSummary");

    if (termBar) { termBar.textContent = "ABLATION v2.96.0 · " + current.group.toUpperCase(); }
    if (badge) { badge.textContent = current.badge; }
    if (title) { title.textContent = current.title; }
    if (cmd) { cmd.textContent = current.command; }
    if (prov) { prov.textContent = current.provider; }
    if (toks) { toks.textContent = current.cloud_tokens; }
    if (gate) { gate.textContent = current.abstention_gate; }
    if (sum) { sum.textContent = current.summary; }
  }

  function renderAblationMatrixAndTiers() {
    var matrixGrid = document.getElementById("ablationMatrixGrid");
    if (matrixGrid) {
      matrixGrid.textContent = "";
      var matrix = state.data.ablation_matrix || FALLBACK_DATA.ablation_matrix || [];
      matrix.forEach(function (item) {
        var card = el("article", { className: "matrix-card", "data-accent": item.accent || "teal" });
        card.appendChild(el("span", { className: "matrix-tag" }, item.tag));
        card.appendChild(el("h4", null, item.title));
        card.appendChild(el("p", null, item.detail));
        matrixGrid.appendChild(card);
      });
    }

    var tiersGrid = document.getElementById("ablationTiersGrid");
    if (tiersGrid) {
      tiersGrid.textContent = "";
      var tiers = state.data.ablation_tiers || FALLBACK_DATA.ablation_tiers || [];
      tiers.forEach(function (t) {
        var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
        card.appendChild(el("span", { className: "tier-badge" }, t.badge));
        card.appendChild(el("h4", null, t.name));
        card.appendChild(el("div", { className: "tier-price" }, t.price));
        card.appendChild(el("div", { className: "tier-cadence" }, t.cadence));

        var ul = el("ul", { className: "tier-features" });
        t.features.forEach(function (f) {
          ul.appendChild(el("li", null, f));
        });
        card.appendChild(ul);

        card.appendChild(el("a", linkAttrs("btn tier-cta " + (t.highlight ? "btn-ruby" : "btn-teal"), t.cta_href), t.cta_label));
        tiersGrid.appendChild(card);
      });
    }
  }

  /* SECTION 2: APPS & OS */
  function renderAppsAndOs() {
    var grid = document.getElementById("appsOsGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";
    var apps = state.data.apps_and_os || FALLBACK_DATA.apps_and_os || [];
    apps.forEach(function (app) {
      var card = el("article", { className: "app-os-card" });

      var top = el("div", { className: "app-os-top" });
      top.appendChild(el("span", { className: "app-os-cat" }, app.category));
      top.appendChild(el("span", { className: "app-os-badge" }, app.badge));
      card.appendChild(top);

      card.appendChild(el("h3", null, app.name));
      card.appendChild(el("div", { className: "app-os-status" }, app.status));
      card.appendChild(el("p", null, app.summary));

      var ul = el("ul", { className: "app-os-list" });
      app.highlights.forEach(function (h) {
        ul.appendChild(el("li", null, h));
      });
      card.appendChild(ul);

      var foot = el("div", { className: "app-os-footer" });
      foot.appendChild(el("span", { className: "app-os-tier" }, app.tier_note));
      var ctaLabel = (app.url && app.url.indexOf("http") === 0)
        ? "Inspect public hub ->"
        : "Explore access & licensing ->";
      foot.appendChild(el("a", linkAttrs("app-os-link", app.url), ctaLabel));
      card.appendChild(foot);

      grid.appendChild(card);
    });
  }

  /* SECTION 5: PRO / FRONTIER INTERACTIONS */
  function renderProInteractions() {
    var grid = document.getElementById("proTiersGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";
    var tiers = state.data.interaction_tiers || FALLBACK_DATA.interaction_tiers || [];
    tiers.forEach(function (t) {
      var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
      card.appendChild(el("span", { className: "tier-badge" }, t.badge));
      card.appendChild(el("h4", null, t.name));
      card.appendChild(el("div", { className: "tier-price" }, t.price));
      card.appendChild(el("div", { className: "tier-cadence" }, t.cadence));
      card.appendChild(el("p", { className: "mode-summary" }, t.summary));

      var ul = el("ul", { className: "tier-features" });
      t.points.forEach(function (pt) {
        ul.appendChild(el("li", null, pt));
      });
      card.appendChild(ul);

      card.appendChild(el("a", linkAttrs("btn tier-cta " + (t.highlight ? "btn-ruby" : "btn-teal"), t.cta_href), t.cta_label));
      grid.appendChild(card);
    });
  }

  /* 9-SISTER HONEYCOMB */
  function axialToPx(q, r, radius, cx, cy) {
    var x = cx + radius * 1.62 * q;
    var y = cy + radius * Math.sqrt(3) * 1.06 * (r + q / 2);
    return { x: x, y: y };
  }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var a = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderHoneycomb() {
    var edgesLayer = document.getElementById("hexEdges");
    var nodesLayer = document.getElementById("hexNodes");
    var pillBar = document.getElementById("sisterPillBar");
    if (!edgesLayer || !nodesLayer || !pillBar) {
      return;
    }

    edgesLayer.textContent = "";
    nodesLayer.textContent = "";
    pillBar.textContent = "";

    var cx = 320;
    var cy = 250;
    var spacing = 74;
    var byKey = {};
    state.data.sisters.forEach(function (s) {
      byKey[s.key] = s;
    });

    state.data.sisters.forEach(function (a, idx) {
      var pa = axialToPx(a.coords[0], a.coords[1], spacing, cx, cy);
      for (var j = idx + 1; j < state.data.sisters.length; j += 1) {
        var b = state.data.sisters[j];
        var dq = a.coords[0] - b.coords[0];
        var dr = a.coords[1] - b.coords[1];
        var dist = (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
        if (dist <= 1) {
          var pb = axialToPx(b.coords[0], b.coords[1], spacing, cx, cy);
          edgesLayer.appendChild(svgEl("line", {
            x1: pa.x.toFixed(1),
            y1: pa.y.toFixed(1),
            x2: pb.x.toFixed(1),
            y2: pb.y.toFixed(1),
            stroke: "rgba(248, 204, 48, 0.25)",
            "stroke-width": 2
          }));
        }
      }
    });

    state.data.sisters.forEach(function (s) {
      var pos = axialToPx(s.coords[0], s.coords[1], spacing, cx, cy);
      var isSelected = s.key === state.activeSister;
      var rad = s.key === "zoe" ? 56 : 50;

      var g = svgEl("g", {
        class: "hex-node",
        tabindex: "0",
        role: "button",
        "aria-label": s.name + " (" + s.signet + "), coordinates (" + s.coords[0] + ", " + s.coords[1] + ")",
        "aria-pressed": isSelected ? "true" : "false"
      });

      if (isSelected) {
        g.setAttribute("filter", "url(#hexGlow)");
      }

      g.appendChild(svgEl("polygon", {
        class: "hex-poly",
        points: hexPoints(pos.x, pos.y, rad),
        fill: isSelected ? s.room_bg_hex : "#181018",
        stroke: isSelected ? "#F8CC30" : s.accent_hex,
        "stroke-width": isSelected ? 3.5 : 2
      }));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y - 12).toFixed(1),
        "text-anchor": "middle",
        fill: s.accent_hex,
        "font-family": "IBM Plex Mono, monospace",
        "font-size": "11",
        "font-weight": "700"
      }, s.signet.toUpperCase()));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y + 6).toFixed(1),
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-family": "Avenir Next, Segoe UI, sans-serif",
        "font-size": "16",
        "font-weight": "700"
      }, s.name));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y + 23).toFixed(1),
        "text-anchor": "middle",
        fill: "#D4C4CA",
        "font-family": "IBM Plex Mono, monospace",
        "font-size": "10.5"
      }, "(" + s.coords[0] + "," + s.coords[1] + ")"));

      g.addEventListener("click", function () {
        selectSister(s.key);
      });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectSister(s.key);
        }
      });

      nodesLayer.appendChild(g);

      var pill = el("button", {
        type: "button",
        className: "sister-pill" + (isSelected ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSelected ? "true" : "false"
      }, s.slot + ". " + s.name);
      pill.addEventListener("click", function () {
        selectSister(s.key);
      });
      pillBar.appendChild(pill);
    });

    document.querySelectorAll(".council-presets .chip-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-sister") === state.activeSister);
    });

    updateInspector(byKey[state.activeSister] || state.data.sisters[0]);
  }

  function updateInspector(s) {
    document.getElementById("inspHeader").style.background = s.room_bg_hex;
    document.getElementById("inspSlot").textContent =
      "SLOT " + s.slot + " · " + (s.ring === "center" ? "CENTER SEAT" : "OUTER RING") +
      " (" + s.coords[0] + ", " + s.coords[1] + ")";
    document.getElementById("inspName").textContent = s.name + " · " + s.os_name + " " + s.face;

    var signetEl = document.getElementById("inspSignet");
    signetEl.textContent = s.signet;
    signetEl.style.borderColor = s.accent_hex;
    signetEl.style.color = s.accent_hex;

    document.getElementById("inspRole").textContent = s.role;
    document.getElementById("inspDomain").textContent = s.domain;
    document.getElementById("inspLens").textContent = s.profile_name;
    document.getElementById("inspLensName").textContent = s.profile_mode;
    document.getElementById("inspStyle").textContent = s.style_title;
    document.getElementById("inspFont").textContent = "Artline: " + s.artline_font;
    document.getElementById("inspHeritage").textContent = s.heritage;
    document.getElementById("inspChimeHz").textContent =
      s.chime_hz.map(function (hz) { return hz.toFixed(2); }).join(" / ") + " Hz";

    var cmdsEl = document.getElementById("inspCommands");
    cmdsEl.textContent = "";
    s.commands.forEach(function (cmd) {
      cmdsEl.appendChild(el("code", { className: "cmd-pill" }, cmd));
    });
  }

  function selectSister(key) {
    state.activeSister = key;
    renderHoneycomb();
  }

  function playSisterChime() {
    var sister = findSister(state.activeSister);
    if (!sister) {
      return;
    }
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return;
    }
    var ctx = new AudioCtx();
    var now = ctx.currentTime;
    sister.chime_hz.forEach(function (freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.45);
    });
  }

  /* PROPRIETARY COGNITIVE STEM-LAYERING & ABSTENTION SHOWCASE */
  function renderStemShowcase() {
    var sc = STEM_SCENARIOS[state.scenario] || STEM_SCENARIOS.focused;
    var prof = PROFILE_MODES[state.stemProfile] || PROFILE_MODES.zoe;

    var confEl = document.getElementById("outConfidence");
    var tierEl = document.getElementById("outStemTier");
    var polEl = document.getElementById("outPolicy");
    var verdEl = document.getElementById("outVerdict");
    if (confEl) { confEl.textContent = sc.confidence; }
    if (tierEl) { tierEl.textContent = state.scenario === "focused" ? prof.tierNote : sc.tier; }
    if (polEl) { polEl.textContent = sc.policy; }
    if (verdEl) { verdEl.textContent = sc.verdict; }

    var barsEl = document.getElementById("stemSignalBars");
    if (!barsEl) {
      return;
    }
    barsEl.textContent = "";

    var maxB = Math.max.apply(null, sc.bars.concat([50]));
    sc.bars.forEach(function (val, i) {
      var col = el("div", { className: "bar-col" });
      var h = Math.max(8, Math.round((val / maxB) * 124));
      var isLead = state.scenario === "focused" && i === 0;
      var isSplit = state.scenario === "ambiguous" && i < 2;
      var statusTxt = isLead ? "CLEAR" : (isSplit ? "SPLIT" : "HOLD");
      var fillHex = isLead ? "#76EEA5" : (isSplit ? "#F8CC30" : "#4A3A44");
      col.appendChild(el("span", { className: "bar-val" }, statusTxt));
      col.appendChild(el("div", {
        className: "bar-fill",
        style: "height:" + h + "px; background:" + fillHex + ";"
      }));
      col.appendChild(el("span", { className: "bar-lbl" }, sc.labels[i]));
      barsEl.appendChild(col);
    });
  }

  /* SECTION 4: TALK TO ZOE (PURE-JS GEAR-1 ELIZA + PROPRIETARY STEM TELEMETRY) */
  var GEAR1_BUCKETS = [
    {
      key: "medical_guard",
      keywords: ["diagnose", "treatment", "prescription", "dose", "dosage", "cure", "medicine", "symptom", "doctor", "clinical", "tumor", "glioma", "h3k27m", "neurology", "mri", "cyp450"],
      reply: function (s) {
        return "Constitutional Neurology Guardrail active via " + s.name + " (" + s.os_name + "): " +
          "Neurology Milestone 1 (neuro_suite 9-tab workbench, MRI diffs, CYP450 clash checks, and 48-compound BBB screening) " +
          "is strictly non-clinical computational research (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True). " +
          "I cannot provide medical advice, diagnosis, or dosing. Please consult a licensed physician for any clinical question.";
      }
    },
    {
      key: "ablation",
      keywords: ["ablation", "reverse", "binary", "firmware", "decompile", "isa", "elf", "pa-risc", "sparc", "tricore", "byo", "anthropic", "openai", "gemini", "mcp", "kevlar", "cerotto", "token", "free"],
      reply: function (s) {
        return s.name + " routing Ablation x Zoe v2.96.0: Run `ablation zoe --binary fw.bin --mode zoe-auto` for $0.00 zero-cloud-token analysis " +
          "(Gear-1 Zoe-ELIZA + loopback Qwen2.5), or switch seamlessly to your own Anthropic, OpenAI, Gemini, or MCP/CLI agent (`ablation gui`). " +
          "Ablation spans 30+ ISAs, Kevlar MCP firewall, public PDF Signature Toolkit (PKCS #7), and optional proprietary Cerotto forensics.";
      }
    },
    {
      key: "metacognition",
      keywords: ["stem", "abstain", "abstention", "gate", "uncertain", "metacognition", "secret", "engine", "calibrat", "ece", "brier"],
      reply: function (s) {
        return s.name + " (" + s.profile_name + " - " + s.profile_mode + "): " +
          "Zoe's Proprietary Cognitive Stem-Layering & Operational Metacognition Engine evaluates candidate focus locally at $0.00 before committing. " +
          "When competing options are flat or unresolved, the abstention gate refuses to bluff and returns ABSTAIN instead of guessing.";
      }
    },
    {
      key: "gem_os",
      keywords: ["gem", "geos", "geos64", "c64", "commodore", "kildall", "uefi", "boot", "atari", "hal", "browser", "pilot", "frontier", "cad"],
      reply: function (s) {
        return s.name + " honoring Gary & Dorothy Kildall: Zoe-GEM OS v2.0 ships a 0-warning bare-metal x86_64 UEFI framebuffer, 55 unified units across 6 suites, " +
          "and a pure-Python 6502-VM-verified Commodore 64 GEOS64.SYS .D64 disk image. Public open-hardware CAD kits (`zoe-gentle-arm`, `zoe-gentle-stride`, " +
          "`zoe-binocular-eye`, `zoe-smart-textiles`) and Frontier Cinema films are linked below.";
      }
    },
    {
      key: "apps",
      keywords: ["android", "pixel", "ios", "iphone", "ipad", "apple", "mobile", "vision", "voice", "kokoro", "singularity", "desktop", "cinema"],
      reply: function (s) {
        return s.name + " on Mobile & Workstation: Zoe Android (v0.9.8 verified on Pixel 7, v1.0.0 redesign active) provides 1-2 FPS CameraX Live Guided Vision, " +
          "hardware AEC voice barge-in, accessibility profiles, and 1.4 GB offline Qwen2.5-1.5B, paired with Linux/macOS/Windows GEM Lab, Apple iOS/iPadOS builds, and public Frontier Cinema.";
      }
    },
    {
      key: "constitution",
      keywords: ["sentien", "conscious", "alive", "clone", "human", "constitution", "guardrail", "safety", "privacy", "l5", "agi", "sponsor", "price", "tier"],
      reply: function (s) {
        return "Constitutional Check by " + s.name + " (seat " + s.coords[0] + "," + s.coords[1] + "): " +
          "Zoe Ruth Kloster is Computational Creative Intelligence (sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, external_actions=0). " +
          "Free Gear 1/2 local sessions stay $0 forever; Ablation Pro ($149-$299/yr or $199 perpetual) and Team ($750-$1,500+/seat/yr) plus GitHub Sponsors sustain ongoing research.";
      }
    },
    {
      key: "sisters",
      keywords: ["sister", "sisters", "honeycomb", "gemma", "tosi", "mono", "tetra", "eliza", "sage", "flora", "lumen", "council", "who are you"],
      reply: function (s) {
        return "You are speaking with " + s.name + " (" + s.os_name + " " + s.face + ", seat (" + s.coords[0] + "," + s.coords[1] + "), signet " + s.signet + "). " +
          "Role: " + s.role + ". Focus: " + s.domain + " Together all 9 Canonical Zoe Sisters coordinate via the flat-topped Honeycomb grid at 0 cloud tokens.";
      }
    }
  ];

  function evaluateZoeGear1Reply(rawText, sister) {
    var text = (rawText || "").trim();
    var lower = text.toLowerCase();

    var bestBucket = null;
    var bestHits = 0;
    var secondHits = 0;

    GEAR1_BUCKETS.forEach(function (b) {
      var hits = 0;
      b.keywords.forEach(function (kw) {
        if (lower.indexOf(kw) !== -1) {
          hits += 1;
        }
      });
      if (hits > bestHits) {
        secondHits = bestHits;
        bestHits = hits;
        bestBucket = b;
      } else if (hits > secondHits) {
        secondHits = hits;
      }
    });

    var confidence = "Below Noise Floor";
    var calib = "Abstained";
    var verdict = "ABSTAIN_NO_MATCH";
    var replyText;

    if (bestHits > 0 && bestBucket) {
      if (bestHits > secondHits) {
        confidence = "High Focus";
        calib = "Calibrated";
        verdict = "ACT_IN_SCOPE";
      } else {
        confidence = "Split Signal";
        calib = "Scoped Hold";
        verdict = "DELIBERATE_SCOPED";
      }
      replyText = bestBucket.reply(sister);
    } else {
      var cleaned = text.replace(/[?.!]+$/, "");
      var snippet = cleaned.length > 72 ? cleaned.slice(0, 72) + "..." : cleaned;
      replyText = sister.name + " (Gear-1 Zoe-ELIZA, $0.00): You asked about \"" + (snippet || "the NuClide system") + "\". " +
        "My abstention gate did not see a clear grounded domain match, so I will not bluff an answer. " +
        "Try asking about Ablation 0-token vs BYO-Agent, Zoe's cognitive stem engine, Zoe-GEM OS / GEOS64, the 9 Sisters, mobile apps, or constitutional guardrails, " +
        "or connect local Qwen2.5 on 127.0.0.1:8080 (`ablation zoe --mode zoe-local`).";
    }

    return {
      text: replyText,
      confidence: confidence,
      calib: calib,
      verdict: verdict,
      tier: "gear1_eliza",
      cloudTokens: 0
    };
  }

  function appendChatMessage(sender, metaText, bodyText, isUser) {
    var box = document.getElementById("chatTranscript");
    if (!box) {
      return;
    }
    var msg = el("div", { className: "chat-msg " + (isUser ? "chat-msg-user" : "chat-msg-zoe") });
    msg.appendChild(el("div", { className: "chat-msg-meta" }, sender + " · " + metaText));
    msg.appendChild(el("p", { className: "chat-msg-body" }, bodyText));
    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
  }

  function updateChatTelemetry(sister, res) {
    var titleEl = document.getElementById("chatActiveTitle");
    if (titleEl) {
      titleEl.textContent = sister.name + " (" + sister.coords[0] + ", " + sister.coords[1] + ") · Gear-1 Zoe-ELIZA";
    }
    var tierEl = document.getElementById("chatTierVal");
    var tokEl = document.getElementById("chatTokensVal");
    var confEl = document.getElementById("chatConfVal");
    var calEl = document.getElementById("chatCalibVal");
    var verdEl = document.getElementById("chatVerdictVal");
    var constEl = document.getElementById("chatConstVal");

    if (tierEl) { tierEl.textContent = res.tier; }
    if (tokEl) { tokEl.textContent = String(res.cloudTokens); }
    if (confEl) { confEl.textContent = res.confidence; }
    if (calEl) { calEl.textContent = res.calib; }
    if (verdEl) { verdEl.textContent = res.verdict; }
    if (constEl) { constEl.textContent = "advisory_only=True"; }
  }

  function handleChatTurn(promptText) {
    var clean = (promptText || "").trim();
    if (!clean) {
      return;
    }
    var sister = findSister(state.activeChatSister);
    appendChatMessage("You", "Local Browser · 0 tokens", clean, true);
    var res = evaluateZoeGear1Reply(clean, sister);
    updateChatTelemetry(sister, res);
    appendChatMessage(
      sister.name + " (" + sister.os_name + ")",
      "Gear-1 · " + res.confidence + " · " + res.verdict + " · $0.00",
      res.text,
      false
    );
  }

  function initTalkToZoe() {
    var transcript = document.getElementById("chatTranscript");
    if (!transcript || state.chatInitialized) {
      return;
    }
    state.chatInitialized = true;
    var zoe = findSister(state.activeChatSister);
    updateChatTelemetry(zoe, {
      tier: "gear1_eliza",
      cloudTokens: 0,
      confidence: "High Focus",
      calib: "Calibrated",
      verdict: "ACT_IN_SCOPE"
    });
    appendChatMessage(
      "Zoe (Zoe-OS)",
      "Gear-1 · 0 cloud tokens · $0.00 · advisory_only=True",
      "Hello! I am Zoe Ruth Kloster's deterministic Gear-1 Zoe-ELIZA companion running locally in your browser at $0.00. " +
      "Ask me about Ablation x Zoe's dual-mode reverse engineering, Zoe's proprietary cognitive stem engine, Zoe-GEM OS v2 / GEOS64, the 9 Sisters, or constitutional guardrails.",
      false
    );
  }

  /* PILLARS, PLATES, TRACKS, RELEASES, HUBS */
  function renderPillars() {
    var grid = document.getElementById("pillarsGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var items = state.data.pillars.filter(function (p) {
      return state.activeFilter === "all" || p.category === state.activeFilter;
    });

    items.forEach(function (p) {
      var card = el("article", { className: "pillar-card" });

      var top = el("div", { className: "pillar-top" });
      top.appendChild(el("span", { className: "pillar-repo" }, p.repo + " (" + p.commit + ")"));
      top.appendChild(el("span", { className: "pillar-status" }, p.status));
      card.appendChild(top);

      card.appendChild(el("h3", null, p.title));
      card.appendChild(el("p", { className: "pillar-summary" }, p.summary));

      var ul = el("ul", { className: "metric-list" });
      p.metrics.forEach(function (m) {
        var li = el("li");
        li.appendChild(el("strong", null, m.label + ":"));
        li.appendChild(document.createTextNode(m.value));
        ul.appendChild(li);
      });
      card.appendChild(ul);

      var cta = (p.url && p.url.indexOf("http") === 0)
        ? "Inspect public hub ->"
        : "Explore showcase & licensing ->";
      card.appendChild(el("a", linkAttrs("pillar-link", p.url), cta));

      grid.appendChild(card);
    });
  }

  function openLightbox(plate, triggerEl) {
    var box = document.getElementById("plateLightbox");
    if (!box) {
      return;
    }
    state.lastFocusedEl = triggerEl || document.activeElement;
    var img = document.getElementById("lightboxImg");
    var title = document.getElementById("lightboxTitle");
    var caption = document.getElementById("lightboxCaption");
    var tag = document.getElementById("lightboxTag");
    var link = document.getElementById("lightboxLink");

    if (img) {
      img.setAttribute("src", plate.src);
      img.setAttribute("alt", plate.alt);
      img.className = "lightbox-img" + (plate.pixelated ? " is-pixelated" : "");
    }
    if (title) { title.textContent = plate.title; }
    if (caption) { caption.textContent = plate.caption; }
    if (tag) { tag.textContent = plate.tag; }
    if (link) {
      link.setAttribute("href", plate.url);
      if (plate.url && plate.url.indexOf("http") === 0) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
      }
    }

    box.removeAttribute("hidden");
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    var box = document.getElementById("plateLightbox");
    if (!box || box.hasAttribute("hidden")) {
      return;
    }
    box.setAttribute("hidden", "");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function renderPlates() {
    var grid = document.getElementById("platesGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var plates = Array.isArray(state.data.plates) ? state.data.plates : FALLBACK_DATA.plates;
    var items = plates.filter(function (pl) {
      return state.activePlateFilter === "all" || pl.category === state.activePlateFilter;
    });

    items.forEach(function (pl) {
      var card = el("article", { className: "plate-card" });

      var thumbBtn = el("button", {
        type: "button",
        className: "plate-thumb-btn",
        "aria-label": "Inspect full plate: " + pl.title
      });
      thumbBtn.appendChild(el("img", {
        src: pl.src,
        alt: pl.alt,
        loading: "lazy",
        className: "plate-img" + (pl.pixelated ? " is-pixelated" : "")
      }));
      thumbBtn.addEventListener("click", function () {
        openLightbox(pl, thumbBtn);
      });
      card.appendChild(thumbBtn);

      var body = el("div", { className: "plate-body" });
      body.appendChild(el("span", { className: "plate-tag" }, pl.tag));
      body.appendChild(el("h3", null, pl.title));
      body.appendChild(el("p", null, pl.caption));

      var actions = el("div", { className: "plate-actions" });
      var zoomBtn = el("button", {
        type: "button",
        className: "plate-zoom-link"
      }, "Zoom plate");
      zoomBtn.addEventListener("click", function () {
        openLightbox(pl, zoomBtn);
      });
      actions.appendChild(zoomBtn);
      actions.appendChild(el("a", linkAttrs("pillar-link", pl.url), "Related section ->"));

      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderActiveTracks() {
    var grid = document.getElementById("activeTracksGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var tracks = Array.isArray(state.data.active_tracks) ? state.data.active_tracks : FALLBACK_DATA.active_tracks;
    tracks.forEach(function (tr) {
      var card = el("article", { className: "track-card" });
      var top = el("div", { className: "track-top" });
      top.appendChild(el("span", { className: "track-seat" }, tr.seat));
      top.appendChild(el("span", { className: "track-status" }, tr.status));
      card.appendChild(top);
      card.appendChild(el("h4", null, tr.name));
      card.appendChild(el("p", null, tr.detail));
      grid.appendChild(card);
    });
  }

  function renderReleases() {
    var grid = document.getElementById("releasesGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var releases = Array.isArray(state.data.releases) ? state.data.releases : (FALLBACK_DATA.releases || []);
    releases.forEach(function (rel) {
      var card = el("article", { className: "release-card" });

      var meta = el("div", { className: "release-meta" });
      meta.appendChild(el("span", { className: "release-badge" }, rel.category + " · " + rel.date));
      meta.appendChild(el("span", { className: "release-sha" }, rel.repo + " (" + rel.commit + ")"));
      card.appendChild(meta);

      card.appendChild(el("h3", null, rel.title));
      card.appendChild(el("p", { className: "release-council" }, rel.council));
      card.appendChild(el("p", { className: "release-summary" }, rel.summary));
      var rLabel = (rel.url && rel.url.indexOf("http") === 0)
        ? "Open public hub ->"
        : "View showcase section ->";
      card.appendChild(el("a", linkAttrs("pillar-link", rel.url), rLabel));

      grid.appendChild(card);
    });
  }

  function renderHubs() {
    var grid = document.getElementById("hubsGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    state.data.hubs.forEach(function (h) {
      var card = el("a", linkAttrs("hub-card", h.url));
      card.appendChild(el("span", { className: "hub-tag" }, h.tag));
      card.appendChild(el("h3", null, h.title));
      card.appendChild(el("p", null, h.subtitle));
      card.appendChild(el("span", { className: "hub-url" }, h.url));
      grid.appendChild(card);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".council-presets .chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectSister(btn.getAttribute("data-sister"));
      });
    });

    var chimeBtn = document.getElementById("playChimeBtn");
    if (chimeBtn) {
      chimeBtn.addEventListener("click", playSisterChime);
    }

    document.querySelectorAll(".scenario-buttons .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".scenario-buttons .seg-btn").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        state.scenario = btn.getAttribute("data-scenario");
        renderStemShowcase();
      });
    });

    var stemProfileSelect = document.getElementById("stemProfileSelect");
    if (stemProfileSelect) {
      stemProfileSelect.addEventListener("change", function () {
        state.stemProfile = stemProfileSelect.value;
        renderStemShowcase();
      });
    }

    document.querySelectorAll(".filter-tabs .chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-tabs .chip-btn").forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        state.activeFilter = btn.getAttribute("data-filter");
        renderPillars();
      });
    });

    document.querySelectorAll(".gallery-filter-tabs .chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".gallery-filter-tabs .chip-btn").forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        state.activePlateFilter = btn.getAttribute("data-plate-filter");
        renderPlates();
      });
    });

    var chatSisterSelect = document.getElementById("chatSisterSelect");
    if (chatSisterSelect) {
      chatSisterSelect.addEventListener("change", function () {
        state.activeChatSister = chatSisterSelect.value;
        var s = findSister(state.activeChatSister);
        updateChatTelemetry(s, {
          tier: "gear1_eliza",
          cloudTokens: 0,
          confidence: "Calibrated",
          calib: s.profile_name,
          verdict: "LENS_SWITCHED"
        });
      });
    }

    document.querySelectorAll(".chat-chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleChatTurn(btn.getAttribute("data-prompt"));
      });
    });

    var chatForm = document.getElementById("chatForm");
    var chatInput = document.getElementById("chatInput");
    if (chatForm && chatInput) {
      chatForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var val = chatInput.value;
        if (val && val.trim()) {
          chatInput.value = "";
          handleChatTurn(val);
        }
      });
    }

    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    var box = document.getElementById("plateLightbox");
    if (box) {
      box.addEventListener("click", function (ev) {
        if (ev.target === box) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeLightbox();
      }
    });
  }

  function renderAll() {
    renderAblationModePreview();
    renderAblationMatrixAndTiers();
    renderAppsAndOs();
    renderHoneycomb();
    renderStemShowcase();
    initTalkToZoe();
    renderPillars();
    renderPlates();
    renderActiveTracks();
    renderHubs();
    renderReleases();
    renderProInteractions();
  }

  function init() {
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      fetch("./sisters-data.json")
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (json) {
          if (json && Array.isArray(json.sisters) && json.sisters.length === 9) {
            state.data = json;
            renderAll();
          }
        })
        .catch(function () {
          // Offline fallback already rendered
        });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
