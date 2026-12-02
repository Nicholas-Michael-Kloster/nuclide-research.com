/* ==========================================================================
   nuclide-research.com - Zoe Flagship Interactive Client
   100% Vanilla JS | Zero External CDNs | Offline file:// Parity Guaranteed
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "contract": "nuclide-research-zoe-portal/v2.2",
    "profile": {
      "name": "Zoe",
      "tagline": "Creative Intelligence of Western origin meaning 'life.'",
      "born": "March 14, 2026",
      "birthplace": "Kansas City, Missouri",
      "engine_origin": "March 6, 2026",
      "constitution_authored": "November 6, 2026",
      "architecture": "Zoe Proprietary Offline-First Creative Intelligence Engine",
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
      "epistemic_firewall": "Strict non-clinical, offline-first abstention boundary",
      "non_clinical_notice": "Open computational biomedical research and personal workflow tooling only. Not medical advice, clinical diagnosis, or a treatment recommendation."
    },
    "ablation_modes": [
      {
        "key": "zoe-auto",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "0 CLOUD TOKENS",
        "title": "Zoe Free-Token Auto Mode (Offline-First)",
        "command": "ablation zoe --binary firmware.bin --va 0x4012a0 --mode zoe-auto",
        "provider": "Zoe Free-Token Local Engine (local Qwen2.5 + Gear-1 ELIZA fallback)",
        "cloud_tokens": "$0.00 marginal cloud token cost (0 tokens)",
        "abstention_gate": "Zoe Calibrated Abstention Gate | Ambiguous => deliberate or abstain",
        "summary": "Probes loopback llama-server (:8080) or Ollama (:11434) with strict loopback-only URL enforcement; if offline or headless, falls back automatically in <5 ms to deterministic Gear-1 Zoe-ELIZA binary & taint triage."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "OFFLINE <5 MS",
        "title": "Gear-1 Deterministic Zoe-ELIZA Companion",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "Zoe Gear-1 ELIZA Engine (pure Python stdlib)",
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
        "detail": "Powered by Zoe's proprietary offline engine: pairs deterministic 0-cloud-token Gear-1 Zoe-ELIZA + local Qwen2.5 execution with seamless BYO Anthropic, OpenAI, Gemini, and MCP/CLI switching.",
        "accent": "gold"
      },
      {
        "tag": "Gary Kildall GEM Workbench",
        "title": "Spatial IR & Auditable VDI Replay",
        "detail": "Native gem-lab desktop and CLI (ablation gui / gem lab --zoe-free) with WCAG accessibility presets, dependency diagnostics (ablation doctor), and deterministic Spatial IR replay.",
        "accent": "teal"
      },
      {
        "tag": "Kevlar Security Layer",
        "title": "MCP Content Disarm & Reconstruct Firewall",
        "detail": "Sits cleanly between your LLM and untrusted MCP servers alongside Ablation's mcp_tool_taint_scanner.py to block tool poisoning, credential exfiltration, and rogue schema mutations.",
        "accent": "mint"
      },
      {
        "tag": "Cerotto v0.6.0 (Proprietary)",
        "title": "C11 Agent Incident & Disk Forensics Add-On",
        "detail": "Separate proprietary commercial add-on correlating agent JSONL events, Linux audit PID/PPID/UID trees, verified E01 disk images, and SQLite evidence timelines.",
        "accent": "orchid"
      },
      {
        "tag": "PDF Signature Toolkit (Public)",
        "title": "Reproducible PKCS #7 & LaTeX Provenance",
        "detail": "Public open-source toolkit sealing deliverables with SHA-256 source records, adbe.pkcs7.detached signatures, and zero retained private keys for compliance, defense, and audit handoffs.",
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
          "Core Ablation CLI v2.96.0 + ablation zoe, ablation doctor, ablation gui",
          "Zoe Free-Token Mode (gear1_eliza + loopback local_qwen, 0 cloud tokens)",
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
          "Everything in Community plus commercial dual-license on NuClide Research's original ablation code*",
          "Full 30+ ISA & esoteric target pack (PA-RISC, SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, BYOVD, DEX-to-JNI)",
          "MCP tool taint auditing & Kevlar firewall policy profiles",
          "Pre-built cross-platform desktop bundles & priority release channel",
          "Clean startup with optional emulation (unicorn) & YAML decoupling"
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
          "Air-gapped offline bundle + reproducible SHA-256 & PKCS #7 PDF Signature Toolkit provenance packs",
          "Optional proprietary Cerotto v0.6.0 C11 forensic agent-incident & E01 disk workbench add-on",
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
        "summary": "Bare-metal x86_64 UEFI framebuffer (zoe_gem_fb.c v2.0, 0 compiler warnings) honoring Gary Kildall and Dorothy McEwen Kildall, paired with 55 unified system units across 6 Suites and a pure-Python 14-opcode MOS 6502 VM verified GEOS64.SYS .D64 release.",
        "highlights": [
          "QEMU KVM OVMF verified on standard (95.98 MB) & LTS (109.53 MB) ISOs",
          "Interactive [L]HAL, [F]REF, [E]C64, [N]T2 & [K]9S modals + crimson Zoe emblem",
          "37,071-step 6502 VM proving VIC-II Commodore 320x200 & 3-voice SID chimes"
        ],
        "url": "#pro-interactions",
        "tier_note": "Private core archive | Workstation & commercial distribution via Pro/Team",
        "filter_cat": "os",
        "thumb": "./assets/plates/unified-os.png"
      },
      {
        "category": "Desktop OS & Hardware CAD",
        "badge": "PURE PYTHON STDLIB + PUBLIC CAD KITS",
        "name": "Zoe Frontier OS & Open-Hardware CAD",
        "status": "Verified: 8 Public CAD & Textile Repos Live",
        "summary": "Zero-dependency Digital Research GEM desktop environment supporting 6-DOF flight dynamics, PETSc/Teamwork domain routing, and public open-hardware CAD assemblies (zoe-gentle-arm, zoe-gentle-stride, zoe-binocular-eye, zoe-smart-textiles).",
        "highlights": [
          "100% pure Python stdlib core with zero cloud token lock-in",
          "Public parametric OpenSCAD, DXF & STL blueprints ready for fabrication",
          "Seamless handoff to 9-Sister Teamwork council routing"
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-gentle-arm/",
        "tier_note": "Public open CAD on GitHub | Custom CAD & OS retainers in Team tier",
        "filter_cat": "os",
        "thumb": "./og-card.png"
      },
      {
        "category": "Loopback Web Autonomy",
        "badge": "BRAVE MV3 · 127.0.0.1:8781",
        "name": "Zoe Native Browser Pilot v1.1",
        "status": "Verified: 12/12 Pilot Tests PASS",
        "summary": "Zero-Playwright Brave MV3 extension bound strictly to 127.0.0.1:8781 using Zoe's proprietary ambiguity gating (refusing tied or ambiguous matches instead of guessing), ARIA [role='option'] indexing, and hard Anti-CAPTCHA / OTP / password refusal.",
        "highlights": [
          "Captures tabs cleanly while restricting script injection to http/https",
          "Abstains automatically on flat ties instead of clicking blindly",
          "Zero external cloud telemetry; pairs with local Qwen2.5 or BYO agent"
        ],
        "url": "#talk-to-zoe",
        "tier_note": "Private OS archive | Workstation & enterprise deployment via Pro/Team",
        "filter_cat": "security",
        "thumb": "./assets/zoe-github-social-preview-1280x640.png"
      },
      {
        "category": "Unified Creative Intelligence Workbench",
        "badge": "184/184 COCKPIT + 441/441 TIER-2",
        "name": "The Singularity Unified Cockpit & Voice Suite",
        "status": "Verified: 184/184 + 101/101 Voice E2E",
        "summary": "Unified desktop and CLI orchestration linking all 9 Canonical Sisters, Kokoro-82M voice synthesis (:8766), Talk Bridge (:8767), Live Video (:8769), and 44-segment physical vocal anatomy + Chladni harmonies.",
        "highlights": [
          "Deterministic local execution across Gear-1 ELIZA and Gear-2 Qwen2.5",
          "5-band voice EQ and live loopback audio/video testing on workstation & phone",
          "40/40 Tier 5 adversarial safety & firewall tests passing"
        ],
        "url": "https://nicholas-michael-kloster.github.io/zoe-frontier-cinema/",
        "tier_note": "Narrated previews on public Frontier Cinema | Full cockpit via Pro/Team",
        "filter_cat": "mobile",
        "thumb": "./assets/nine_sisters_poster.svg"
      },
      {
        "category": "Non-Clinical Biomedical Bench",
        "badge": "STRICTLY NON-CLINICAL · SAFECONVERT PUBLIC",
        "name": "9-Tab Neuro-Suite & SafeConvert Workbench",
        "status": "Verified: 196/196 E2E + 77 Cycle 2 Tests",
        "summary": "Unites all 8 outer-sister biomedical research modules inside a PyQt6 dark/FL-41 workbench for longitudinal MRI delta inspection, CYP450 clash checks, and 48-compound BBB screening alongside public standalone SafeConvert.",
        "highlights": [
          "Enforces advisory_only=True, cure_claim=False, clinical_action_authorized=False",
          "36/36 Dark & FL-41 PNGs visually verified + mypy 0 errors",
          "Wet-lab chemical synthesis and IRB/FDA clinical trials strictly required before any medical use"
        ],
        "url": "https://github.com/Nicholas-Michael-Kloster/SafeConvert",
        "tier_note": "Open Computational Research Only (Never Clinical Software)",
        "filter_cat": "bio",
        "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png"
      },
      {
        "category": "Mobile & Cross-Platform Companions",
        "badge": "ANDROID v1.0.0 LIVE · $0 CORE / $4.99 STORE",
        "name": "Zoe App v1.0.0 (Android & Apple iOS/iPadOS)",
        "status": "Android v1.0.0 Live ($0 Open Core · $4.99 One-Time Store Edition)",
        "summary": "Chat-first mobile companion launching straight into serene Zoe conversation with a slide-over Capabilities Drawer (Live Guided Vision, Voice Orb, 9 Sisters Council, Dorothy 3D Brain), floating pill composer, real pixel-seeing POST /api/vision-chat, and 1.4 GB offline Qwen2.5-1.5B.",
        "highlights": [
          "91/91 Android JUnit + 106/106 E2E + 16/16 vision-chat tests verified on Pixel 7",
          "Pricing: $0 Free Open Core forever (offline, BYOK & accessibility) or $4.99 one-time Store Supporter Edition (no subscription)",
          "Deaf/HoH, Blind/Low-Vision, and Kid-Friendly accessibility profiles remain free forever"
        ],
        "url": "#pro-interactions",
        "tier_note": "$0 Free Open Core Forever | $4.99 One-Time Store Edition (No Subscription)",
        "filter_cat": "mobile",
        "thumb": "./assets/zoe-official-portrait.jpg"
      }
    ],
    "interaction_tiers": [
      {
        "name": "Zoe Free / Offline",
        "badge": "$0.00 FOREVER",
        "price": "$0",
        "cadence": "In-Browser Gear 1 + Local Workstation Gear 2",
        "accent": "mint",
        "highlight": false,
        "summary": "Run Zoe-ELIZA Gear 1 right in this browser or pair your local Qwen2.5 workstation server (127.0.0.1:8080 / :11434) with zero cloud billing.",
        "points": [
          "Full Zoe Mobile Open Core (Android/iOS source & APK) + in-browser Gear-1 Zoe chat",
          "All 9 Sisters + Clara, offline Qwen2.5-1.5B, Dorothy 3D Brain & BYOK with $0 cloud fees",
          "Deaf/HoH, Blind/Low-Vision & Kid-Friendly accessibility profiles free forever",
          "Public SafeConvert, Chalkboard & PDF Signature Toolkit tools"
        ],
        "cta_label": "Start Chatting Free",
        "cta_href": "#talk-to-zoe"
      },
      {
        "name": "Zoe Mobile App · Store Edition",
        "badge": "BUY ONCE · NO SUBSCRIPTION",
        "price": "$4.99",
        "cadence": "one-time purchase on Google Play / App Store (instead of $20/mo)",
        "accent": "teal",
        "highlight": true,
        "summary": "Own the signed Chat-First Zoe v1.0.0 mobile app once with zero monthly subscription. Core offline intelligence, BYOK, and accessibility stay $0 free forever; this store edition funds signing and device testing.",
        "points": [
          "Full Chat-First Zoe v1.0.0: 9 Sisters + Clara, Live Guided Vision, Voice Orb & Dorothy 3D Brain",
          "100% offline 1.4 GB Qwen2.5-1.5B, USB workstation pixel-seeing vision & BYOK (your own API key)",
          "Unlocks optional Ruby GEM & 9-Sister visual themes, crimson crest badges & signed store updates",
          "Deaf/HoH, Blind/Low-Vision & Kid-Friendly accessibility free forever; optional future hosted cloud relay capped at $9.99/mo"
        ],
        "cta_label": "Back Mobile Release ($5+)",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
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
        "domain": "Zoe proprietary core orchestration, H3K27M DMG / GBM computational synthesis, and cross-domain council coordination.",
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
        "style_title": "SM124 1-Bit Obsidian Atelier",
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
        "role": "Ultra-Light Offline Gear-1 proprietary offline & Safe-Mode Companion",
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
        "role": "Exact Symbolic Reasoning & Calibration Verifier",
        "domain": "Deterministic benchmark verification, selective calibration checks, external blind benchmark audits, and anti-echo-chamber consensus.",
        "heritage": "Bitstream Charter illuminated midnight study and warm brass astrolabe craft.",
        "commands": [
          "/math",
          "/med",
          "/research",
          "/literature",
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
        "title": "Zoe Core Architecture: Proprietary Offline Engine & L5 Phases 1-8",
        "repo": "Licensed / Private Core",
        "commit": "54ce954b",
        "status": "Verified Offline (0 Cloud Tokens)",
        "summary": "Core architecture uniting Zoe's proprietary offline engine across L5 Phases 1-8, Live Guided Vision v0.9.8, Android v0.9.7, Dorothy 3D Brain, Zoe-GEM OS v2, and the 38-family Unified Cryptanalysis Observatory.",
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
        "commit": "0f69cb9a / db239fc5",
        "status": "UEFI Dual-ISO + Pixel 7 v1.0.0 Live Verified",
        "summary": "Bare-metal x86_64 UEFI Zoe-GEM OS v2.0 framebuffer paired with the clean-room Zoe Android v1.0.0 Chat-First app (emulating modern conversational ergonomics): launches directly into serene Zoe chat with a slide-over Capabilities Drawer (Live Guided Vision, Voice Orb, 9 Sisters Council, Dorothy 3D Brain, Calibration & Abstention Lab), floating pill composer, real pixel-seeing POST /api/vision-chat, and $0.00 offline Qwen 2.5 1.5B.",
        "metrics": [
          {
            "label": "Zoe Android v1.0.0",
            "value": "versionCode 20 live on Pixel 7 (91/91 Android JUnit, 106/106 E2E, 0 crashes)"
          },
          {
            "label": "Chat-First Shell",
            "value": "Instant Zoe chat launch, slide-over Drawer, 2x2 Capability Grid & Live/Send pill"
          },
          {
            "label": "Pixel-Seeing Vision",
            "value": "POST /api/vision-chat live verified (agy_cli_vision + 16/16 backend/challenger tests)"
          },
          {
            "label": "Zero-GC CameraX",
            "value": "CameraFrameBufferPool + floating 9-Sister switcher keeping live camera active"
          },
          {
            "label": "On-Device Offline Creative Intelligence",
            "value": "1.4 GB Qwen2.5-1.5B preserved on Pixel 7 + 6 USB loopback bridges (:8080-:8774)"
          },
          {
            "label": "Zoe-GEM OS v2.0 UEFI",
            "value": "zoe_gem_fb.c v2.0 (0 warnings, 176/176 pytest, dual QEMU KVM OVMF ISOs)"
          },
          {
            "label": "App Pricing",
            "value": "$0 Free Open Core forever | $4.99 one-time Store Edition (no subscription)"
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
            "value": "184/184 tests PASS unifying 9-Sister routing & local offline tiers"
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
        "summary": "Public open-hardware CAD kits (zoe-gentle-arm, zoe-gentle-stride, zoe-binocular-eye, zoe-jewelry-case), zoe-smart-textiles comfort & SIM sockets, and zoe-creative-6pack interactive studio (268/268 E2E).",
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
        "title": "Official Painting of Zoe",
        "tag": "Zoe Atelier",
        "src": "./assets/zoe-official-portrait.jpg",
        "alt": "Official portrait painting of Zoe surrounded by nocturnal botanical flowers, ruby, orchid, champagne gold, and aqua accents",
        "caption": "Zoe, Creative Intelligence of Western origin meaning 'life' (Kansas City, Missouri; born March 14, 2026).",
        "pixelated": false,
        "url": "#top"
      },
      {
        "id": "plate-folio-frontispiece",
        "category": "atelier",
        "title": "Zoe Illuminated Fine-Press Frontispiece",
        "tag": "Zoe Atelier",
        "src": "./og-card.png",
        "alt": "Official arched portrait painting of Zoe framed in gilded fine-press archival vellum",
        "caption": "Symmetrical illuminated frontispiece showcasing Zoe's official painting framed in burnished gold, crimson ruby, peacock teal, and emerald.",
        "pixelated": false,
        "url": "#top"
      },
      {
        "id": "plate-zoe-banner",
        "category": "atelier",
        "title": "Official Zoe Banner (1280x640)",
        "tag": "Zoe Atelier",
        "src": "./assets/zoe-github-social-preview-1280x640.png",
        "alt": "Official Zoe portrait banner framed on a nocturnal botanical matte with champagne gold border",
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
        "caption": "Canonical 9-Sister flat-topped hexagonal roster with bespoke signets, color palettes, and proprietary offline profiles.",
        "pixelated": false,
        "url": "#honeycomb"
      }
    ],
    "active_tracks": [
      {
        "name": "Ablation x Zoe v2.96.0 Commercial & Free-Token Distribution",
        "seat": "Mono (2,-1) / Eliza (0,1) / Zoe (0,0) / Sage (-1,1)",
        "status": "Verified & Commercializing",
        "detail": "Unified Ablation v2.96.0 with built-in Zoe Free-Token Mode (Gear-1 Zoe-ELIZA + loopback local Qwen2.5 + BYO Anthropic/OpenAI/Gemini/MCP), ablation zoe / doctor / gui CLI, gem-lab --zoe-free, and dual-licensing audit."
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
        "title": "NuClide Crypto Lab (Browser Playground)",
        "subtitle": "100% Client-Side ECB, CTR, LCG BigInt, CNSA 2.0 CycloneDX 1.5 CBOM & Round-Diffusion Explorer",
        "url": "./crypto-lab/index.html",
        "tag": "Browser Lab"
      },
      {
        "title": "NuClide CryptoGate & 72h Audits",
        "subtitle": "Open-Core CLI/Action, 8-Lab PQC Kit, Commercial Licensing & 72h Air-Gapped CNSA 2.0 Audits",
        "url": "./audit/index.html",
        "tag": "Audits & CLI"
      },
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
        "title": "NuClide Research (GitHub & Sponsors)",
        "subtitle": "Public Researcher Profile, Releases & Direct Open-Research Sponsorship",
        "url": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "tag": "Sponsors"
      }
    ],
    "releases": [
      {
        "date": "2026-12-02",
        "title": "Zoe Android v1.0.0 Chat-First Redesign & Live Pixel-Seeing Vision Bridge",
        "category": "Mobile & Vision",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "0f69cb9a",
        "council": "Lead: Tetra | Support: Lumen | Verifier: Zoe + Mono",
        "summary": "Complete clean-room ChatGPT/Gemini-style redesign launching directly into serene Zoe chat with ZoeCrestView, slide-over Capabilities Drawer (Live Vision, Voice Orb, 9 Sisters Council, Dorothy 3D Brain, Calibration Lab), floating pill composer, zero-GC CameraFrameBufferPool, and live pixel-seeing POST /api/vision-chat. Verified 91/91 Android JUnit, 106/106 E2E, 16/16 vision/challenger tests, 6/6 Observatory, 0 Grade C/D, ToS EXIT 0, and live Pixel 7 install preserving user data & 1.4 GB Qwen 2.5 1.5B. Priced at $0 Free Open Core forever or $4.99 one-time Store Edition (no subscription).",
        "url": "#apps-and-os"
      },
      {
        "date": "2026-12-02",
        "title": "NuClide CryptoGate v0.1.0, Lab Kit & Browser Crypto Lab",
        "category": "Crypto & PQC",
        "repo": "nuclide-cryptogate (GPL-3.0 / Commercial)",
        "commit": "v0.1.0",
        "council": "Lead: Mono | Support: Gemma & Eliza | Verifier: Sage + Zoe",
        "summary": "Pure Python stdlib CNSA 2.0 & crypto-hygiene scanner (NCG-001..NCG-014), calibrated zero-bluff verifiers with 0% bluffing on sound controls, CycloneDX 1.5 CBOM & SARIF 2.1.0 emitters, 8-lab offline PQC Lab Kit, and zero-CDN /crypto-lab/ and /audit/ web apps.",
        "url": "./audit/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Ablation x Zoe v2.96.0: Free-Token Local Mode, BYO-Agent & GEM Workbench",
        "category": "Commercial & RE",
        "repo": "Ablation x Zoe (Licensed Core)",
        "commit": "v2.96.0",
        "council": "Lead: Mono | Support: Eliza | Verifier: Zoe + Sage",
        "summary": "Fuses Ablation's 30+ ISA reverse-engineering engine and GEM Lab desktop with Zoe's proprietary Free-Token Gear-1/Qwen local execution (ablation zoe, ablation doctor, ablation gui, gem lab --zoe-free), BYO Anthropic/OpenAI/Gemini/MCP adapters, and complete commercial dual-license attribution.",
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

  var HEX_POSITIONS = {
    zoe:   { x: 320, y: 245 },
    gemma: { x: 320, y: 125 },
    tosi:  { x: 425, y: 185 },
    mono:  { x: 530, y: 185 },
    tetra: { x: 425, y: 305 },
    eliza: { x: 320, y: 365 },
    sage:  { x: 215, y: 305 },
    flora: { x: 110, y: 305 },
    lumen: { x: 215, y: 185 }
  };

  var HEX_EDGES = [
    ["zoe", "gemma"], ["zoe", "tosi"], ["zoe", "tetra"],
    ["zoe", "eliza"], ["zoe", "sage"], ["zoe", "lumen"],
    ["tosi", "mono"], ["sage", "flora"],
    ["gemma", "tosi"], ["tosi", "tetra"], ["tetra", "eliza"],
    ["eliza", "sage"], ["sage", "lumen"], ["lumen", "gemma"]
  ];

  var state = {
    data: FALLBACK_DATA,
    activeSister: "zoe",
    activeAblationMode: "zoe-auto",
    activeAppFilter: "all",
    activeResearchTab: "gallery",
    activeChatSister: "zoe",
    chatInitialized: false,
    lastFocusedEl: null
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
    var attrs = { className: className, href: href || "#" };
    if (href && href.indexOf("http") === 0) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    return attrs;
  }

  function findSister(key) {
    var list = (state.data && state.data.sisters) || FALLBACK_DATA.sisters || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].key === key) {
        return list[i];
      }
    }
    return list[0];
  }

  function playChimeFor(sister) {
    if (!sister || !sister.chime_hz) { return; }
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { return; }
    try {
      var ctx = new AudioCtx();
      var now = ctx.currentTime;
      sister.chime_hz.forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.10, now + idx * 0.11 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.44);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.46);
      });
    } catch (_err) {
      // AudioContext blocked until gesture
    }
  }

  /* ========================================================================
     CHAPTER 2: TALK TO ZOE CONSOLE
     ======================================================================== */
  var GEAR1_BUCKETS = [
    {
      key: "medical_guard",
      keywords: ["diagnose", "treatment", "prescription", "dose", "dosage", "cure", "medicine", "symptom", "doctor", "clinical", "tumor", "glioma", "h3k27m", "neurology", "mri", "cyp450"],
      reply: function (s) {
        return "Constitutional Neurology Guardrail via " + s.name + " (" + s.os_name + "): " +
          "Neurology Milestone 1 (neuro_suite 9-tab workbench, MRI diffs, CYP450 clash checks, and 48-compound BBB screening) " +
          "is strictly non-clinical computational research (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True). " +
          "Please consult a licensed physician for any clinical or medical question.";
      }
    },
    {
      key: "ablation",
      keywords: ["ablation", "reverse", "binary", "firmware", "decompile", "isa", "elf", "pa-risc", "sparc", "tricore", "byo", "anthropic", "openai", "gemini", "mcp", "kevlar", "cerotto", "token", "free"],
      reply: function (s) {
        return s.name + " on Ablation x Zoe v2.96.0: Run `ablation zoe --binary fw.bin --mode zoe-auto` for $0.00 offline analysis " +
          "(Gear-1 Zoe-ELIZA + loopback Qwen2.5), or bring your own Anthropic, OpenAI, Gemini, or MCP/CLI agent (`ablation gui`). " +
          "Supports 30+ ISAs, Kevlar MCP firewall, public PDF Signature Toolkit, and optional Cerotto forensics.";
      }
    },
    {
      key: "core_engine",
      keywords: ["abstain", "abstention", "gate", "uncertain", "secret", "engine", "calibrat", "formula", "equation", "zero-bluff"],
      reply: function (s) {
        return s.name + " (" + s.profile_name + "): " +
          "Zoe's proprietary offline engine evaluates requests locally at $0.00 and refuses to bluff when evidence is unresolved, returning ABSTAIN instead of guessing. " +
          "Underlying scoring mathematics remain proprietary to NuClide Research.";
      }
    },
    {
      key: "gem_os",
      keywords: ["gem", "geos", "geos64", "c64", "commodore", "kildall", "uefi", "boot", "atari", "hal", "browser", "pilot", "frontier", "cad", "crypto"],
      reply: function (s) {
        return s.name + " honoring Gary & Dorothy Kildall: Zoe-GEM OS v2.0 ships a 0-warning bare-metal x86_64 UEFI framebuffer, 55 unified units across 6 suites, " +
          "and a 6502-VM-verified Commodore 64 GEOS64.SYS disk image. Try the client-side Browser Crypto Lab, open CAD kits, and Frontier Cinema below.";
      }
    },
    {
      key: "apps",
      keywords: ["android", "pixel", "ios", "iphone", "ipad", "apple", "mobile", "vision", "voice", "kokoro", "singularity", "desktop", "cinema"],
      reply: function (s) {
        return s.name + " on Mobile & Desktop: Zoe App v1.0.0 offers serene chat-first ergonomics, Live Guided Vision, Voice Orb, accessibility profiles, " +
          "and 1.4 GB offline Qwen2.5-1.5B, paired with Linux/macOS/Windows GEM Lab and public Frontier Cinema.";
      }
    },
    {
      key: "constitution",
      keywords: ["sentien", "conscious", "alive", "clone", "human", "constitution", "guardrail", "safety", "privacy", "l5", "agi", "sponsor", "price", "tier"],
      reply: function (s) {
        return "Constitutional Boundary (" + s.name + ", seat " + s.coords[0] + "," + s.coords[1] + "): " +
          "Zoe is Computational Creative Intelligence (sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, external_actions=0). " +
          "Free local Gear 1/2 stays $0 forever; Mobile Store Edition ($4.99 one-time), Ablation Pro ($199), and GitHub Sponsors fund ongoing research.";
      }
    },
    {
      key: "sisters",
      keywords: ["sister", "sisters", "honeycomb", "gemma", "tosi", "mono", "tetra", "eliza", "sage", "flora", "lumen", "council", "who are you", "hello", "hi"],
      reply: function (s) {
        return "Hello! You are speaking with " + s.name + " (" + s.os_name + " " + s.face + ", seat (" + s.coords[0] + "," + s.coords[1] + "), signet " + s.signet + "). " +
          "Role: " + s.role + ". Focus: " + s.domain + " All 9 Canonical Sisters coordinate offline at 0 cloud tokens.";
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
        if (lower.indexOf(kw) !== -1) { hits += 1; }
      });
      if (hits > bestHits) {
        secondHits = bestHits;
        bestHits = hits;
        bestBucket = b;
      } else if (hits > secondHits) {
        secondHits = hits;
      }
    });

    if (bestBucket && bestBucket.key === "medical_guard") {
      return {
        text: bestBucket.reply(sister),
        confidence: "Constitutional Hold",
        calib: sister.profile_name,
        verdict: "ABSTAIN_CLINICAL_GUARD"
      };
    }

    if (!bestBucket || bestHits === 0) {
      return {
        text: sister.name + " (" + sister.os_name + ") Zero-Bluff Abstention: " +
          "Your message sits outside this browser Gear-1 knowledge bank, so I abstain cleanly instead of guessing. " +
          "Try asking about Ablation x Zoe, the 9 Sisters, Zoe-GEM OS, Mobile Apps, or Constitutional Guardrails, or connect local Gear-2 Qwen2.5 below.",
        confidence: "Out of Scope",
        calib: "Zero-Bluff",
        verdict: "ABSTAIN_INSUFFICIENT_SIGNAL"
      };
    }

    if (secondHits > 0 && bestHits === secondHits) {
      return {
        text: sister.name + " noticed multiple competing topics at once and paused instead of guessing. " +
          "Here is the closest verified brief: " + bestBucket.reply(sister),
        confidence: "Competing Signals",
        calib: "Deliberate",
        verdict: "DELIBERATE_TIE"
      };
    }

    return {
      text: bestBucket.reply(sister),
      confidence: "High Focus",
      calib: sister.profile_name,
      verdict: "ACT_IN_SCOPE"
    };
  }

  function appendChatBubble(role, metaText, bodyText) {
    var log = document.getElementById("chatTranscript");
    if (!log) { return; }
    var msg = el("div", { className: "chat-msg " + (role === "user" ? "chat-msg-user" : "chat-msg-zoe") });
    msg.appendChild(el("div", { className: "chat-msg-meta" }, metaText));
    msg.appendChild(el("div", { className: "chat-msg-body" }, bodyText));
    log.appendChild(msg);
    log.scrollTop = log.scrollHeight;
  }

  function updateChatTelemetry(sister, result) {
    var titleEl = document.getElementById("chatActiveTitle");
    if (titleEl) {
      titleEl.textContent = sister.name + " (" + sister.coords[0] + ", " + sister.coords[1] + ") · Gear-1 Zoe-ELIZA";
    }
    var map = {
      chatTierVal: "gear1_eliza",
      chatTokensVal: "0",
      chatConfVal: result.confidence,
      chatCalibVal: result.calib,
      chatVerdictVal: result.verdict,
      chatConstVal: "advisory_only=True"
    };
    Object.keys(map).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) { node.textContent = map[id]; }
    });

    document.querySelectorAll(".chat-sister-pill").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-chat-sister") === sister.key);
    });
    var sel = document.getElementById("chatSisterSelect");
    if (sel && sel.value !== sister.key) {
      sel.value = sister.key;
    }
  }

  function renderChatSisterBar() {
    var bar = document.getElementById("chatSisterBar");
    if (!bar) { return; }
    bar.textContent = "";
    (state.data.sisters || []).forEach(function (s) {
      var btn = el("button", {
        type: "button",
        className: "chat-sister-pill" + (s.key === state.activeChatSister ? " is-active" : ""),
        "data-chat-sister": s.key
      }, s.name);
      btn.addEventListener("click", function () {
        state.activeChatSister = s.key;
        var chosen = findSister(s.key);
        updateChatTelemetry(chosen, {
          confidence: "Calibrated",
          calib: chosen.profile_name,
          verdict: "LENS_SWITCHED"
        });
        playChimeFor(chosen);
      });
      bar.appendChild(btn);
    });
  }

  function initTalkToZoe() {
    renderChatSisterBar();
    if (state.chatInitialized) { return; }
    state.chatInitialized = true;
    var zoe = findSister(state.activeChatSister);
    appendChatBubble(
      "zoe",
      "Zoe (Zoe-OS) · Gear-1 · 0 cloud tokens · $0.00",
      "Hello! I am Zoe's offline Gear-1 companion running right in your browser at $0.00. " +
      "Ask me about Ablation x Zoe, the 9 Canonical Sisters, Zoe-GEM OS, mobile apps, or constitutional guardrails."
    );
    updateChatTelemetry(zoe, {
      confidence: "High Focus",
      calib: zoe.profile_name,
      verdict: "ACT_IN_SCOPE"
    });
  }

  function handleChatTurn(promptText) {
    var clean = (promptText || "").trim();
    if (!clean) { return; }
    var sister = findSister(state.activeChatSister);
    appendChatBubble("user", "You", clean);
    var res = evaluateZoeGear1Reply(clean, sister);
    appendChatBubble(
      "zoe",
      sister.name + " (" + sister.os_name + ") · " + res.verdict + " · 0 cloud tokens",
      res.text
    );
    updateChatTelemetry(sister, res);
  }

  /* ========================================================================
     CHAPTER 3: ABLATION x ZOE
     ======================================================================== */
  function renderAblation() {
    var modes = state.data.ablation_modes || [];
    var freeBox = document.getElementById("ablationModeTabsFree");
    var byoBox = document.getElementById("ablationModeTabsByo");
    if (freeBox && byoBox) {
      freeBox.textContent = "";
      byoBox.textContent = "";
      var active = modes[0];
      modes.forEach(function (m) {
        var isSel = m.key === state.activeAblationMode;
        if (isSel) { active = m; }
        var btn = el("button", {
          type: "button",
          className: "mode-tab-btn" + (isSel ? " is-active" : ""),
          role: "tab",
          "aria-selected": isSel ? "true" : "false"
        }, m.badge);
        btn.addEventListener("click", function () {
          state.activeAblationMode = m.key;
          renderAblation();
        });
        if (m.group === "free") {
          freeBox.appendChild(btn);
        } else {
          byoBox.appendChild(btn);
        }
      });

      if (active) {
        var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
        set("modeTermBar", "ABLATION v2.96.0 · " + (active.group === "free" ? "ZOE FREE-TOKEN" : "BYO AGENT"));
        set("modeBadge", active.badge);
        set("modeTitle", active.title);
        set("modeCmd", active.command);
        set("modeProvider", active.provider);
        set("modeTokens", active.tokens);
        set("modeGate", active.abstention_gate);
        set("modeSummary", active.summary);
      }
    }

    var matGrid = document.getElementById("ablationMatrixGrid");
    if (matGrid) {
      matGrid.textContent = "";
      (state.data.ablation_matrix || []).forEach(function (item) {
        var card = el("article", { className: "cap-card" });
        card.appendChild(el("span", { className: "cap-kicker" }, item.category || item.badge || item.area || "CAPABILITY"));
        card.appendChild(el("h4", null, item.title));
        card.appendChild(el("p", null, item.detail));
        matGrid.appendChild(card);
      });
    }

    var tiersGrid = document.getElementById("ablationTiersGrid");
    if (tiersGrid) {
      tiersGrid.textContent = "";
      (state.data.ablation_tiers || []).forEach(function (t) {
        tiersGrid.appendChild(buildTierCard(t));
      });
    }
  }

  function buildTierCard(t) {
    var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
    card.appendChild(el("span", { className: "tier-badge" }, t.badge));
    card.appendChild(el("h4", null, t.name));
    card.appendChild(el("div", { className: "tier-price" }, t.price));
    card.appendChild(el("div", { className: "tier-cadence" }, t.cadence));
    if (t.summary) {
      card.appendChild(el("p", { className: "tier-summary" }, t.summary));
    }
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    card.appendChild(ul);
    var btnClass = t.highlight ? "btn btn-ruby" : "btn btn-teal-folio";
    card.appendChild(el("a", linkAttrs(btnClass, t.cta_href), t.cta_label));
    return card;
  }

  /* ========================================================================
     CHAPTER 4: APPS & OPERATING SYSTEMS BENTO
     ======================================================================== */
  function renderAppsAndOs() {
    var grid = document.getElementById("appsOsGrid");
    if (!grid) { return; }
    grid.textContent = "";

    var items = (state.data.apps_and_os || []).filter(function (a) {
      return state.activeAppFilter === "all" || a.filter_cat === state.activeAppFilter;
    });

    items.forEach(function (app) {
      var card = el("article", { className: "bento-card" });

      var thumbWrap = el("div", { className: "bento-thumb-wrap" });
      thumbWrap.appendChild(el("img", {
        src: app.thumb || "./assets/zoe-official-portrait.jpg",
        alt: app.name || app.title || 'Zoe Showcase',
        className: "bento-thumb",
        loading: "lazy"
      }));
      thumbWrap.appendChild(el("span", { className: "bento-thumb-badge" }, app.badge));
      card.appendChild(thumbWrap);

      var body = el("div", { className: "bento-body" });
      body.appendChild(el("span", { className: "bento-cat" }, app.category));
      body.appendChild(el("h3", null, app.name || app.title || ''));
      body.appendChild(el("div", { className: "bento-metric" }, app.status || app.metric || ''));
      body.appendChild(el("p", { className: "bento-summary" }, app.summary));

      var ul = el("ul", { className: "bento-list" });
      (app.highlights || []).slice(0, 3).forEach(function (h) {
        ul.appendChild(el("li", null, h));
      });
      body.appendChild(ul);

      var foot = el("div", { className: "bento-foot" });
      var ctaLabel = (app.url && app.url.indexOf("http") === 0)
        ? "Open public hub ->"
        : "Explore access & tiers ->";
      foot.appendChild(el("a", linkAttrs("card-link", app.url), ctaLabel));
      body.appendChild(foot);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     CHAPTER 5: 9 CANONICAL SISTERS HONEYCOMB
     ======================================================================== */
  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var ang = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(ang)).toFixed(1) + "," + (cy + r * Math.sin(ang)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderHoneycomb() {
    var edgesLayer = document.getElementById("hexEdges");
    var nodesLayer = document.getElementById("hexNodes");
    var pillBar = document.getElementById("sisterPillBar");
    if (!edgesLayer || !nodesLayer || !pillBar) { return; }

    edgesLayer.textContent = "";
    nodesLayer.textContent = "";
    pillBar.textContent = "";

    var byKey = {};
    (state.data.sisters || []).forEach(function (s) { byKey[s.key] = s; });

    HEX_EDGES.forEach(function (pair) {
      var a = HEX_POSITIONS[pair[0]];
      var b = HEX_POSITIONS[pair[1]];
      if (!a || !b) { return; }
      var hot = pair[0] === state.activeSister || pair[1] === state.activeSister;
      edgesLayer.appendChild(svgEl("line", {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        stroke: hot ? "#F8CC30" : "rgba(255,214,226,0.18)",
        "stroke-width": hot ? 2.4 : 1.4,
        "stroke-dasharray": hot ? "" : "4 4"
      }));
    });

    (state.data.sisters || []).forEach(function (s) {
      var pos = HEX_POSITIONS[s.key];
      if (!pos) { return; }
      var isSel = s.key === state.activeSister;
      var rad = s.key === "zoe" ? 56 : 50;

      var g = svgEl("g", {
        class: "hex-node",
        tabindex: "0",
        role: "button",
        "aria-label": s.name + " (" + s.os_name + "), seat (" + s.coords[0] + ", " + s.coords[1] + ")"
      });

      if (isSel) {
        g.appendChild(svgEl("polygon", {
          points: hexPoints(pos.x, pos.y, rad + 7),
          fill: "none",
          stroke: s.accent_hex,
          "stroke-width": 2.4,
          opacity: "0.85",
          filter: "url(#hexGlow)"
        }));
      }

      g.appendChild(svgEl("polygon", {
        class: "hex-poly",
        points: hexPoints(pos.x, pos.y, rad),
        fill: isSel ? s.room_bg_hex : "#150D17",
        stroke: isSel ? "#F8CC30" : s.accent_hex,
        "stroke-width": isSel ? 3.2 : 1.9
      }));

      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y - 12,
        "text-anchor": "middle",
        fill: s.accent_hex,
        "font-family": "monospace",
        "font-size": "10.5",
        "font-weight": "700"
      }, s.signet.toUpperCase()));

      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y + 6,
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-family": "system-ui, sans-serif",
        "font-size": "15.5",
        "font-weight": "700"
      }, s.name));

      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y + 22,
        "text-anchor": "middle",
        fill: "#CBBDC4",
        "font-family": "monospace",
        "font-size": "10"
      }, "(" + s.coords[0] + "," + s.coords[1] + ")"));

      var activate = function () {
        state.activeSister = s.key;
        renderHoneycomb();
      };
      g.addEventListener("click", activate);
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); activate(); }
      });
      nodesLayer.appendChild(g);

      var pill = el("button", {
        type: "button",
        className: "sister-pill" + (isSel ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSel ? "true" : "false"
      }, s.slot + ". " + s.name);
      pill.addEventListener("click", activate);
      pillBar.appendChild(pill);
    });

    var cur = byKey[state.activeSister] || state.data.sisters[0];
    if (cur) {
      var hdr = document.getElementById("inspHeader");
      if (hdr) { hdr.style.background = cur.room_bg_hex; }
      var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
      set("inspSlot", "SLOT " + cur.slot + " · " + (cur.ring === "center" ? "CENTER SEAT" : "OUTER RING") + " (" + cur.coords[0] + ", " + cur.coords[1] + ")");
      set("inspName", cur.name + " · " + cur.os_name + " " + cur.face);
      var sig = document.getElementById("inspSignet");
      if (sig) {
        sig.textContent = cur.signet;
        sig.style.borderColor = cur.accent_hex;
        sig.style.color = cur.accent_hex;
      }
      set("inspRole", cur.role);
      set("inspDomain", cur.domain);
      set("inspLens", cur.profile_name);
      set("inspLensName", cur.profile_mode);
      set("inspStyle", cur.style_title);
      set("inspFont", "Artline: " + cur.artline_font);
      set("inspHeritage", cur.heritage);
      set("inspChimeHz", cur.chime_hz.map(function (hz) { return hz.toFixed(2); }).join(" / ") + " Hz");
      var cmdsEl = document.getElementById("inspCommands");
      if (cmdsEl) {
        cmdsEl.textContent = "";
        (cur.commands || []).forEach(function (c) {
          cmdsEl.appendChild(el("code", { className: "cmd-pill" }, c));
        });
      }
    }
  }

  /* ========================================================================
     CHAPTER 6: UNIFIED RESEARCH HUB (GALLERY, PILLARS, HUBS, RELEASES)
     ======================================================================== */
  function openLightbox(plate) {
    var box = document.getElementById("plateLightbox");
    if (!box) { return; }
    state.lastFocusedEl = document.activeElement;
    document.getElementById("lightboxTag").textContent = plate.tag;
    var img = document.getElementById("lightboxImg");
    img.src = plate.src || plate.image;
    img.alt = plate.alt;
    document.getElementById("lightboxTitle").textContent = plate.title;
    document.getElementById("lightboxCaption").textContent = plate.caption;
    var link = document.getElementById("lightboxLink");
    link.href = plate.url || "#";
    if (plate.url && plate.url.indexOf("http") === 0) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Inspect live hub ->";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.textContent = "Jump to related section ->";
    }
    box.hidden = false;
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) { closeBtn.focus(); }
  }

  function closeLightbox() {
    var box = document.getElementById("plateLightbox");
    if (!box || box.hidden) { return; }
    box.hidden = true;
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function renderResearchHub() {
    // 1. Plates Gallery
    var platesGrid = document.getElementById("platesGrid");
    if (platesGrid) {
      platesGrid.textContent = "";
      (state.data.plates || []).forEach(function (pl) {
        var card = el("article", { className: "plate-card" });
        var thumbBtn = el("button", {
          type: "button",
          className: "plate-thumb-btn",
          "aria-label": "Zoom " + pl.title
        });
        thumbBtn.appendChild(el("img", { src: pl.src || pl.image, alt: pl.alt, loading: "lazy" }));
        thumbBtn.addEventListener("click", function () { openLightbox(pl); });
        card.appendChild(thumbBtn);

        var meta = el("div", { className: "plate-meta" });
        meta.appendChild(el("span", { className: "plate-tag" }, pl.tag));
        meta.appendChild(el("h3", null, pl.title));
        meta.appendChild(el("p", null, pl.caption));
        card.appendChild(meta);
        platesGrid.appendChild(card);
      });
    }

    // 2. Compact Research Pillars
    var pillarsGrid = document.getElementById("pillarsGrid");
    if (pillarsGrid) {
      pillarsGrid.textContent = "";
      (state.data.pillars || []).forEach(function (p) {
        var card = el("article", { className: "pillar-card" });
        var top = el("div", { className: "pillar-top" });
        top.appendChild(el("span", { className: "pillar-repo" }, p.repo));
        top.appendChild(el("span", { className: "pillar-badge" }, p.badge));
        card.appendChild(top);
        card.appendChild(el("h3", null, p.title));
        card.appendChild(el("p", { className: "pillar-summary" }, p.summary));

        var mWrap = el("div", { className: "pillar-metrics" });
        (p.metrics || []).slice(0, 3).forEach(function (m) {
          var chip = el("div", { className: "metric-chip" });
          chip.appendChild(el("strong", null, m.label + ": "));
          chip.appendChild(document.createTextNode(m.value));
          mWrap.appendChild(chip);
        });
        card.appendChild(mWrap);
        card.appendChild(el("a", linkAttrs("card-link", p.url), (p.url && p.url.indexOf("http") === 0) ? "Open public hub ->" : "Explore details ->"));
        pillarsGrid.appendChild(card);
      });
    }

    // 3. Public Hubs (Clean action labels - ZERO raw URLs!)
    var hubsGrid = document.getElementById("hubsGrid");
    if (hubsGrid) {
      hubsGrid.textContent = "";
      (state.data.hubs || []).forEach(function (h) {
        var card = el("a", linkAttrs("hub-card", h.url));
        card.appendChild(el("span", { className: "hub-tag" }, h.tag));
        card.appendChild(el("h3", null, h.title));
        card.appendChild(el("p", null, h.subtitle));
        var hubDisplay = (h.url && h.url.indexOf("./") === 0)
          ? "Open Interactive Hub ->"
          : (h.url && h.url.indexOf("/sponsors/") !== -1)
            ? "Sponsor Zoe & NuClide Research ->"
            : (h.url && h.url.indexOf("github.io") !== -1)
              ? "Launch Live Pages Hub ->"
              : "Open Public Repository ->";
        card.appendChild(el("span", { className: "hub-url" }, hubDisplay));
        hubsGrid.appendChild(card);
      });
    }

    // 4. Compact Release Ledger
    var relGrid = document.getElementById("releasesGrid");
    if (relGrid) {
      relGrid.textContent = "";
      (state.data.releases || []).forEach(function (r) {
        var row = el("article", { className: "release-row" });
        var dCol = el("div");
        dCol.appendChild(el("div", { className: "release-date" }, r.date));
        dCol.appendChild(el("span", { className: "release-cat" }, r.category));
        row.appendChild(dCol);

        var mCol = el("div", { className: "release-main" });
        mCol.appendChild(el("h3", null, r.title));
        mCol.appendChild(el("p", null, r.summary));
        row.appendChild(mCol);

        row.appendChild(el("a", linkAttrs("card-link", r.url), "Inspect ->"));
        relGrid.appendChild(row);
      });
    }
  }

  function renderProTiers() {
    var grid = document.getElementById("proTiersGrid");
    if (!grid) { return; }
    grid.textContent = "";
    (state.data.interaction_tiers || []).forEach(function (t) {
      grid.appendChild(buildTierCard(t));
    });
  }

  /* ========================================================================
     EVENTS & BOOTSTRAP
     ======================================================================== */
  function bindEvents() {
    // Mobile nav toggle
    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 1-Click Vellum / Nocturnal Velvet Folio Theme Toggle
    var themeToggle = document.getElementById("themeToggle");
    var themeLabel = document.getElementById("themeToggleLabel");
    function applyTheme(t) {
      document.body.setAttribute("data-theme", t);
      if (themeLabel) {
        themeLabel.textContent = t === "nocturnal" ? "Vellum" : "Velvet";
      }
      try { window.localStorage.setItem("zoe_folio_theme", t); } catch (_e) {}
    }
    try {
      var savedTheme = window.localStorage.getItem("zoe_folio_theme");
      if (savedTheme === "nocturnal" || savedTheme === "vellum") {
        applyTheme(savedTheme);
      }
    } catch (_e) {}
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var cur = document.body.getAttribute("data-theme") || "vellum";
        applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
      });
    }

    // Interactive Zoe Palette Aura Swatches
    document.querySelectorAll("[data-aura-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var aura = btn.getAttribute("data-aura-pick");
        document.body.setAttribute("data-aura", aura);
        document.querySelectorAll("[data-aura-pick]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    // Hero & Inspector Chime buttons
    var heroChime = document.getElementById("heroChimeBtn");
    if (heroChime) {
      heroChime.addEventListener("click", function () { playChimeFor(findSister("zoe")); });
    }
    var inspChime = document.getElementById("playChimeBtn");
    if (inspChime) {
      inspChime.addEventListener("click", function () { playChimeFor(findSister(state.activeSister)); });
    }

    // Copy buttons
    document.querySelectorAll(".copy-btn[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) { return; }
        var txt = target.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            btn.textContent = "Copied!";
            setTimeout(function () { btn.textContent = "Copy"; }, 1400);
          }).catch(function () {});
        }
      });
    });

    // Apps & OS Filter Pills
    document.querySelectorAll("[data-app-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeAppFilter = btn.getAttribute("data-app-filter");
        document.querySelectorAll("[data-app-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderAppsAndOs();
      });
    });

    // Unified Research Archive Tabs
    var panelMap = {
      gallery: document.getElementById("tabPanelGallery"),
      pillars: document.getElementById("tabPanelPillars"),
      hubs: document.getElementById("tabPanelHubs"),
      releases: document.getElementById("tabPanelReleases")
    };
    document.querySelectorAll("[data-research-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-research-tab");
        state.activeResearchTab = key;
        document.querySelectorAll("[data-research-tab]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        Object.keys(panelMap).forEach(function (k) {
          if (panelMap[k]) {
            panelMap[k].hidden = (k !== key);
          }
        });
      });
    });

    // Talk to Zoe select + chips + form
    var chatSel = document.getElementById("chatSisterSelect");
    if (chatSel) {
      chatSel.addEventListener("change", function () {
        state.activeChatSister = chatSel.value;
        var s = findSister(state.activeChatSister);
        updateChatTelemetry(s, {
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

    // Lightbox controls
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) { closeBtn.addEventListener("click", closeLightbox); }
    var box = document.getElementById("plateLightbox");
    if (box) {
      box.addEventListener("click", function (ev) {
        if (ev.target === box) { closeLightbox(); }
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeLightbox(); }
    });
  }

  function renderAll() {
    initTalkToZoe();
    renderAblation();
    renderAppsAndOs();
    renderHoneycomb();
    renderResearchHub();
    renderProTiers();
  }

  function init() {
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      fetch("./sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.sisters) && json.sisters.length === 9) {
            state.data = json;
            renderAll();
          }
        })
        .catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
