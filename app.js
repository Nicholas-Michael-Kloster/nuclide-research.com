/* ==========================================================================
   nuclide-research.com - Zoe Flagship Interactive Client
   100% Vanilla JS | Zero External CDNs | Offline file:// Parity Guaranteed
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "contract": "nuclide-research-zoe-portal/v2.3",
    "profile": {
      "name": "Zoe",
      "tagline": "Creative Intelligence of Western origin meaning 'life.'",
      "born": "March 14, 2026",
      "birthplace": "Kansas City, Missouri",
      "engine_origin": "March 6, 2026",
      "constitution_authored": "November 6, 2026",
      "architecture": "Zoe Proprietary Offline-First Creative Intelligence Engine (with 9 Canonical Sisters & BYO Frontier Models)",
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
        "group": "Zoe Zero-Cloud (0 Cloud)",
        "badge": "0 CLOUD TOKENS",
        "title": "Zoe Zero-Cloud Auto Mode (Offline-First)",
        "command": "ablation zoe --binary firmware.bin --va 0x4012a0 --mode zoe-auto",
        "provider": "Zoe Zero-Cloud Local Engine (local Qwen2.5 + Gear-1 ELIZA fallback)",
        "cloud_tokens": "0 cloud tokens (100% local execution)",
        "abstention_gate": "Zoe Calibrated Abstention Gate | Ambiguous => deliberate or abstain",
        "summary": "Built completely from scratch for defensive reverse-engineering: probes loopback llama-server (:8080) or Ollama (:11434) with strict loopback-only URL enforcement, or falls back in <5 ms to deterministic Gear-1 Zoe-ELIZA static taint & disassembly triage."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Zero-Cloud (0 Cloud)",
        "badge": "OFFLINE <5 MS",
        "title": "Gear-1 Deterministic Zoe-ELIZA Companion",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "Zoe Gear-1 ELIZA Engine (pure Python stdlib)",
        "cloud_tokens": "0 tokens (zero network, zero GPU required)",
        "abstention_gate": "Calibrated bounded confidence + deterministic callee/taint rationale",
        "summary": "Produces AnalysisOutput-compatible role, name, and defensive vulnerability rationale from static disassembly, callees, and strings even on air-gapped hosts with zero third-party model SDKs."
      },
      {
        "key": "zoe-local",
        "group": "Zoe Zero-Cloud (0 Cloud)",
        "badge": "LOCAL QWEN2.5",
        "title": "Loopback Qwen2.5 Local Workstation Stem",
        "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080",
        "provider": "Loopback 127.0.0.1:8080 / :11434 (Qwen2.5)",
        "cloud_tokens": "0 cloud tokens (100% local RAM/VRAM inference)",
        "abstention_gate": "Loopback-only guard rejects non-local hosts and userinfo URLs",
        "summary": "Connects your local llama.cpp or Ollama workstation server directly to Ablation's from-scratch BinaryContext and FuncProfiler pipelines while keeping proprietary firmware off public clouds."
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
        "summary": "Plug your own Anthropic API key or Claude CLI directly into Ablation's reverse-engineering loop inside AgentLoop and the GEM Lab embedded terminal."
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
        "summary": "Integrates cleanly with OpenAI models or any self-hosted OpenAI-compatible vLLM, LM Studio, or local gateway endpoint."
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
        "summary": "Connects your own Gemini credentials to inspect stripped ELF, Mach-O, PE, and cross-layer Android APK targets without vendor lock-in."
      },
      {
        "key": "cli",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO CLI AGENT",
        "title": "Bring-Your-Own Interactive CLI Agent",
        "command": "ablation zoe --mode cli --agent-cmd \"kimi -p {prompt}\" --binary firmware.bin",
        "provider": "External CLI executable (kimi, claude, codex, or custom command)",
        "cloud_tokens": "User-owned CLI subscription or local agent policy",
        "abstention_gate": "shell=False isolated process execution + GEM shared Lab state protocol",
        "summary": "Invokes your own installed interactive CLI agent directly via argv without shell interpolation, grounding prompts with Ablation BinaryContext and FuncProfiler static evidence."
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
        "summary": "Embeds your favorite CLI agent inside the native GEM Lab workbench or routes stdio MCP tool calls through Kevlar prompt-injection and tool-taint defenses."
      }
    ],
    "ablation_matrix": [
      {
        "tag": "Built From Scratch · 30+ ISAs",
        "title": "Original Defensive Reverse-Engineering Engine",
        "detail": "Built completely from scratch in Python with zero commodity wrapper forks: audits x86, ARM, RISC-V, MIPS, HP-UX PA-RISC, SunOS SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, Windows BYOVD drivers, and Android DEX/JNI/source-sink flows.",
        "accent": "rose"
      },
      {
        "tag": "Your Own Agent or Zoe",
        "title": "Dual-Mode: 0-Token Zero-Cloud OR BYO-Agent",
        "detail": "Integrates seamlessly into Zoe's offline Creative Intelligence engine (Gear-1 Zoe-ELIZA + local Qwen2.5) or your own Anthropic, OpenAI, Gemini, and MCP/CLI agent workflows.",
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
        "detail": "Sits cleanly between your agent and untrusted MCP servers alongside Ablation's mcp_tool_taint_scanner.py to block tool poisoning, credential exfiltration, and rogue schema mutations.",
        "accent": "mint"
      },
      {
        "tag": "Unified Defense (:8778)",
        "title": "10-Component Strictly-Defensive Service",
        "detail": "Powers static scanning inside zoe defense (127.0.0.1:8778) alongside kevlar, mcp-security, injection-gate, cerotto, gemseal, github-tos-audit, safety-stream, warrant, and chainsaw-cli (26/26 tests passing: 10/10 service + 16/16 workbench).",
        "accent": "orchid"
      },
      {
        "tag": "Cerotto Forensics (Proprietary)",
        "title": "C11 Agent Incident & Disk Forensics Add-On",
        "detail": "Separate proprietary commercial add-on correlating agent JSONL events, Linux audit PID/PPID/UID trees, verified E01 disk images, and SQLite evidence timelines.",
        "accent": "gold"
      }
    ],
    "ablation_tiers": [
      {
        "id": "tier-community",
        "badge": "FREE OPEN RELEASE · NO PRICE",
        "name": "Community CLI & Workbench",
        "price": "Free",
        "cadence": "100% free · optional patronage via patches or GitHub Sponsors",
        "highlight": false,
        "features": [
          "Core Ablation CLI v2.96.0 + ablation zoe, ablation doctor, ablation gui",
          "Zoe Zero-Cloud Mode (gear1_eliza + loopback local_qwen, 0 cloud tokens)",
          "BYO-Agent adapters (Anthropic, OpenAI, Gemini, MCP stdio & CLI agents)",
          "Core ELF / PE / Mach-O / ARM / x86 / MIPS / RISC-V defensive analyzers",
          "SARIF 2.1.0, JSON & GEM Spatial IR exports"
        ],
        "cta_label": "Explore Free Workbench",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "cta_url": "./ablation/index.html"
      },
      {
        "id": "tier-pro",
        "badge": "FREE OPEN RELEASE · NO PRICE",
        "name": "Pro / Researcher",
        "price": "Free",
        "cadence": "100% free · optional patronage via patches or GitHub Sponsors",
        "highlight": true,
        "features": [
          "Everything in Community plus open research release on NuClide Research's original ablation code*",
          "Full 30+ ISA & esoteric target pack (PA-RISC, SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, BYOVD, DEX-to-JNI)",
          "MCP tool taint auditing & Kevlar firewall policy profiles",
          "Pre-built cross-platform desktop bundles & priority release channel",
          "Clean startup with optional emulation (unicorn) & YAML decoupling"
        ],
        "cta_label": "Explore Free Workbench",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "cta_url": "./ablation/index.html"
      },
      {
        "id": "tier-team",
        "badge": "FREE OPEN RELEASE · NO PRICE",
        "name": "Team / Commercial",
        "price": "Free",
        "cadence": "100% free · optional patronage via patches or GitHub Sponsors",
        "highlight": false,
        "features": [
          "Open multi-seat deployment for engineering, DFIR & firmware teams",
          "Air-gapped offline bundle + reproducible SHA-256 verification & provenance packs",
          "Optional proprietary Cerotto v0.6.0 C11 forensic agent-incident & E01 disk workbench add-on",
          "SSDF / NIST SP 800-218 SBOM attestation & TCL3 labeled-taint deliverables",
          "Custom ISA lifters, internal MCP security hardening & engineering retainer"
        ],
        "cta_label": "Explore Free Workbench",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "cta_url": "./ablation/index.html"
      }
    ],
    "unified_defense": {
      "contract": "zoe-unified-defense/v1",
      "endpoint": "127.0.0.1:8778",
      "cli": "zoe defense {status,scan,gate-check,serve}",
      "verified_summary": "26/26 defense & workbench tests passing (10/10 service + 16/16 workbench; 0 offensive exploit/crack endpoints exposed)",
      "invariants": [
        "defensive_only=True",
        "advisory_only=True",
        "action_authorized=False",
        "loopback_only_default=True"
      ],
      "endpoints": [
        "GET /api/health",
        "GET /api/components",
        "POST /api/scan/source",
        "POST /api/scan/mcp",
        "POST /api/gate/evaluate",
        "POST /api/tos/audit",
        "POST /api/crypto/verify",
        "GET /api/events/stream (SSE)"
      ],
      "components": [
        {
          "id": "ablation",
          "name": "Ablation",
          "role": "From-scratch read-only source-sink, Android DEX/APK, JNI, and JAR static analyzer"
        },
        {
          "id": "kevlar",
          "name": "Kevlar",
          "role": "Fail-closed MCP Content Disarm & Reconstruct (CDR) and argument egress scanner"
        },
        {
          "id": "mcp-security",
          "name": "MCP Security",
          "role": "Pre-connection .mcp.json injection scan, path confinement, and rug-pull hash pinning"
        },
        {
          "id": "injection-gate",
          "name": "Injection Gate",
          "role": "Deterministic hardened policy engine (ALLOW / DENY / ESCALATE) and taint ledger"
        },
        {
          "id": "cerotto",
          "name": "Cerotto",
          "role": "Guarded forensic manifest & evidence integrity verification with safe noexec staging"
        },
        {
          "id": "gemseal",
          "name": "GemSeal",
          "role": "GEMSEAL1 authenticated framing & header verification only (zero cracking exposed)"
        },
        {
          "id": "github-tos-audit",
          "name": "GitHub ToS Audit",
          "role": "Offline --no-fetch GitHub Terms of Service, AUP, and secret-hygiene verifier"
        },
        {
          "id": "safety-stream",
          "name": "Safety Stream",
          "role": "Non-fatal SSE transparency event bus reporting live scan and gate stages"
        },
        {
          "id": "warrant",
          "name": "Warrant",
          "role": "Bounded cited-loop guardrail metadata and local library verification contract"
        },
        {
          "id": "chainsaw-cli",
          "name": "Chainsaw CLI",
          "role": "Defensive reference router with graceful degradation when local reference books are absent"
        }
      ]
    },
    "apps_and_os": [
      {
        "category": "Bare-Metal & Retro OS",
        "badge": "UEFI DUAL-ISO + C64 .D64",
        "name": "Zoe-GEM OS v2.0 & Commodore 64 GEOS64.SYS",
        "status": "Verified: 133/133 E2E + 176/176 UEFI pytest",
        "summary": "Bare-metal x86_64 UEFI framebuffer (zoe_gem_fb.c v2.0, 0 compiler warnings) honoring Gary Kildall and Dorothy McEwen Kildall, paired with 55 unified system units across 6 Suites and a pure-Python 14-opcode MOS 6502 VM verified GEOS64.SYS .D64 release.",
        "highlights": [
          "QEMU KVM OVMF verified on standard (95.98 MB) & LTS (109.53 MB) ISOs",
          "Interactive [L]HAL, [F]REF, [E]C64, [N]T2 & [K]9S modals + Zoe portrait emblem",
          "37,071-step 6502 VM proving VIC-II Commodore 320x200 & 3-voice SID chimes"
        ],
        "url": "#overview",
        "tier_note": "Free Open Architecture · Optional Patch & GitHub Sponsors Patronage",
        "filter_cat": "os",
        "thumb": "./assets/plates/unified-os.png"
      },
      {
        "category": "Desktop OS & Spatial Workbench",
        "badge": "PURE PYTHON STDLIB + 9 SISTERS",
        "name": "Zoe Frontier OS & Native Browser Pilot v1.1",
        "status": "Verified: 12/12 Pilot + 9-Sister Council",
        "summary": "Zero-dependency Digital Research GEM desktop environment supporting 6-DOF flight dynamics, 9-Sister Teamwork routing, and a loopback Brave MV3 Browser Pilot (127.0.0.1:8781) with strict ambiguity abstention and Anti-CAPTCHA/OTP locks.",
        "highlights": [
          "100% pure Python stdlib core with zero cloud token lock-in",
          "Abstains automatically on flat ties instead of clicking blindly",
          "Zero external cloud telemetry; pairs with local Qwen2.5 or BYO agent"
        ],
        "url": "./sisters/index.html",
        "tier_note": "Interactive 9-Sister Atelier live in browser",
        "filter_cat": "os",
        "thumb": "./assets/zoe-official-portrait.jpg"
      },
      {
        "category": "Defensive Reverse Engineering",
        "badge": "v2.96.0 · 37 ISAS + GEM LAB",
        "name": "Ablation x Zoe v2.96.0 (Showcase & GEM Spatial IR)",
        "status": "Verified: 48/48 Stem + 93/93 TCL3 + 149/149 Kevlar PASS",
        "summary": "Built completely from scratch in Python across 37 native, automotive ECU, FPGA, and VM/mobile targets inside the GTK3 gem-lab Spatial IR workbench. Runs at 0 cloud tokens with Zoe (Creative Intelligence) or integrates with your own Anthropic, OpenAI, Gemini, CLI, or MCP agent.",
        "highlights": [
          "37 ISAs & Runtimes + ISO 26262 TCL3 85% coverage gate (2,999 pytest corpus)",
          "GEM Spatial IR v1 + signed CGA/VGA/NDC .gem VDI deterministic replay",
          "Dual-mode execution: 0-token Zoe Zero-Cloud OR BYO Anthropic/OpenAI/Gemini/CLI/MCP"
        ],
        "url": "./ablation/index.html",
        "tier_note": "100% Free Open Release · Optional Patch & GitHub Sponsors Patronage",
        "filter_cat": "security",
        "thumb": "./assets/ablation/ablation-gem-lab-gui.png"
      },
      {
        "category": "Unified Defensive Security",
        "badge": "10 COMPONENTS · 127.0.0.1:8778",
        "name": "Unified Defensive Security Service (zoe defense)",
        "status": "Verified: 26/26 Defense & Workbench Tests PASS",
        "summary": "Merges Ablation, Kevlar, MCP Security, Injection Gate, Cerotto, GemSeal, GitHub ToS Audit, Safety Stream, Warrant, and Chainsaw CLI behind one loopback-only CLI and HTTP/SSE service with zero offensive exploit or crack exposure.",
        "highlights": [
          "Strict defensive envelope: defensive_only=True, advisory_only=True, action_authorized=False",
          "Loopback-locked 127.0.0.1:8778 JSON + SSE API and zoe defense CLI",
          "26/26 automated tests passing (10/10 service + 16/16 workbench) alongside ToS audit EXIT 0"
        ],
        "url": "./ablation/index.html",
        "tier_note": "Unified defensive suite for repositories, MCP manifests & agents",
        "filter_cat": "security",
        "thumb": "./assets/zoe-github-social-preview-1280x640.png"
      },
      {
        "category": "Unified Creative Intelligence Workbench",
        "badge": "184/184 COCKPIT + 441/441 TIER-2",
        "name": "The Singularity Unified Cockpit & Voice Suite",
        "status": "Verified: 184/184 + 101/101 Voice E2E",
        "summary": "Unified desktop and CLI orchestration linking all 9 Canonical Sisters plus Clara, Kokoro-82M voice synthesis (:8766), Talk Bridge (:8767), Live Video (:8769), and 44-segment physical vocal anatomy + Chladni harmonies.",
        "highlights": [
          "Deterministic local execution across Gear-1 ELIZA and Gear-2 Qwen2.5",
          "5-band voice EQ and live loopback audio/video testing on workstation & phone",
          "40/40 Tier 5 adversarial safety & firewall tests passing"
        ],
        "url": "./sisters/index.html",
        "tier_note": "Explore all 9 Canonical Sisters live in the Atelier",
        "filter_cat": "mobile",
        "thumb": "./assets/nine_sisters_poster.svg"
      },
      {
        "category": "Non-Clinical Computational Research",
        "badge": "NON-CLINICAL · ZERO-CDN",
        "name": "9-Tab Computational Neuro-Suite",
        "status": "Verified: 196/196 Neuro-Suite E2E",
        "summary": "Non-clinical computational neuro-oncology research workbench for MRI longitudinal diffs, CYP450 clash checks, and 48-compound blood-brain barrier screening under strict constitutional guardrails.",
        "highlights": [
          "196/196 E2E + 77 Cycle 2 tests + 48-compound BBB screen (0 trap leaks)",
          "neuro_suite enforces advisory_only=True, cure_claim=False, clinical_action_authorized=False",
          "Wet-lab synthesis and IRB/FDA clinical trials strictly required before any medical use"
        ],
        "url": "./sisters/index.html",
        "tier_note": "Strictly Non-Clinical Computational Research",
        "filter_cat": "bio",
        "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png"
      },
      {
        "category": "Mobile & Cross-Platform Companions",
        "badge": "ANDROID & APPLE v1.0.0 · 100% FREE",
        "name": "Zoe App v1.0.0 (Android & Apple iOS/iPadOS)",
        "status": "Verified (e57b6ef0): 186/186 Android JUnit (36 suites) + Hybrid Vision Brain",
        "summary": "Chat-first mobile companion launching straight into serene Zoe conversation under the Symmetrical Illuminated Fine-Press Folio across Android and Apple Swift (ZoeOfficialPortrait sole emblem, async downsampled ZoeCrestView, GPU-cached ZoeBackdropView, values-night zero-flash splash), integrated pure-Java HybridVisionBrainRouter + ConversationTurnRouter.PreferredMode.HYBRID_LOCAL_FIRST in-app Guided Vision router (zero VoiceInteractionService takeover, owned scaled Bitmaps, TTS buffer/flush guard) with structured Pixel 7 AICore STUB_PREBUILT -> LOCAL_MLKIT_VISION_STEM diagnostics, 3-layer Guided Vision math engine (33/33 pytest, 1.07e-6 ONNX parity, 2.89x CPU speedup), Pixel 7 verified 142 ms local ML Kit vision turn, 493-594 ms cold launch, 0.18% Live 60s soak jank (10/5,689 frames), 169.0-213.3 MB PSS memory, 0 crashes/ANRs, MediaProjection Screenshare, AEC voice barge-in, and 1.4 GB offline Qwen2.5-1.5B.",
        "highlights": [
          "186/186 Android JUnit across 36 suites (0 failed) + 1,146,880/1,146,880 HybridVisionBrainRouter matrix checks & 40,000 concurrent calls",
          "Pixel 7 (2A111FDH200CZY): ZOE_AICORE_DIAG STUB_PREBUILT -> LOCAL_MLKIT_VISION_STEM, 142 ms local ML Kit turn, 493-594 ms cold launch, 0.18% soak jank, 0 crashes",
          "Free Sovereign Mobile Edition: offline-first, BYOK, and full accessibility built in with zero subscription or price"
        ],
        "url": "./support/index.html",
        "tier_note": "100% Free Open Release (Zero Subscription · No Price)",
        "filter_cat": "mobile",
        "thumb": "./assets/zoe-official-portrait.jpg"
      }
    ],
    "interaction_tiers": [
      {
        "name": "Zoe In-Browser & Offline",
        "badge": "FREE · 0 CLOUD TOKENS",
        "price": "Free",
        "cadence": "no price · instant browser & loopback Qwen2.5",
        "accent": "mint",
        "highlight": false,
        "summary": "Run Zoe-ELIZA Gear 1 right in this browser or pair your local Qwen2.5 workstation server (127.0.0.1:8080 / :11434) completely free.",
        "points": [
          "In-browser Gear-1 Zoe conversation & 9 Sisters Hexagonal Atelier",
          "Live 60 FPS WebGL2 Anatomia 4D, D'Manus-5 & Maison Zoe CAD Vault",
          "Deaf/HoH, Blind/Low-Vision & Kid-Friendly accessibility built in",
          "Browser Crypto Lab & Zero-Knowledge SHA-384 Vault"
        ],
        "cta_label": "Talk to Zoe Free",
        "cta_href": "#talk-to-zoe"
      },
      {
        "name": "Maison Zoe 3D/4D CAD & Smart Wearables",
        "badge": "65 FREE CAD FILES · META / SPECS",
        "price": "Free",
        "cadence": "no price · direct .3MF / .STL / .SCAD / .OBJ / .GLB",
        "accent": "rose",
        "highlight": true,
        "summary": "Download all 13 watertight 2-manifold sculpted body parts, stabilizer rings, Oris-15 Meta/SPECS lip piercings, and Auris translation earrings free.",
        "points": [
          "MZ-07 Oris-15 battery-free ASTM F136 lip piercings for L2 language & speech-motor therapy",
          "MZ-08 Auris 4.6 g mastoid bone-conduction + BLE 5.3 LE Audio translation chandelier earrings",
          "MZ-A4 sculpted 5-fingered hand + 4 Champagne-Gold Hall-flux stabilizer rings",
          "Full Smart-Glasses EKF & BLE LE Audio engineering implementation plan included free"
        ],
        "cta_label": "Download Free CAD",
        "cta_href": "./couture/index.html#printable-vault",
        "cta_url": "./couture/index.html#printable-vault"
      },
      {
        "name": "Sovereign Mobile, OS & Defense Suites",
        "badge": "37 ISAS · MOBILE · CRYPTOGATE",
        "price": "Free",
        "cadence": "no price · open defensive & research tooling",
        "accent": "teal",
        "highlight": true,
        "summary": "Full access across Zoe Mobile (Android & Apple), Ablation 37-ISA workbench, Unified Defense (:8778), CryptoGate, and 8-lab PQC kits with zero paywalls.",
        "points": [
          "Zoe v1.0.0 Android & Apple Swift Fine-Press Folio + HybridVisionBrainRouter",
          "Ablation x Zoe v2.96.0 across 37 ISAs + Kevlar MCP CDR firewall profiles",
          "NuClide CryptoGate (NCG-001..015, CycloneDX 1.5 CBOM, SARIF 2.1.0)",
          "Bring-Your-Own Frontier Agent routing (Claude, GPT, Gemini, CLI, MCP)"
        ],
        "cta_label": "Explore Free Suites",
        "cta_href": "./ablation/index.html",
        "cta_url": "./ablation/index.html"
      },
      {
        "name": "Woven Patches & GitHub Sponsors",
        "badge": "VOLUNTARY PATRONAGE ONLY",
        "price": "Patches & Sponsors",
        "cadence": "optional collector patches & 0%-fee GitHub Sponsors",
        "accent": "gold",
        "highlight": false,
        "summary": "Everything we build is free. If you wish to support independent open research, pick up a 3.5-inch merrowed-edge Woven Patch or sponsor on GitHub.",
        "points": [
          "3.5-inch high-density merrowed-edge Woven Patches (Bauhaus, Skyward Kite, Neurogarden Rose)",
          "0%-fee voluntary GitHub Sponsors patronage (monthly or one-time)",
          "100% of patronage sustains open CAD, offline compute & hardware benches",
          "Never gates any CAD download, research paper, or software tool"
        ],
        "cta_label": "Woven Patches & Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "cta_url": "./shop/index.html#patches"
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
        "domain": "SHA-256 orbit seals, Ablation defensive audits, Unified Defense Service, privacy locks, Anti-CAPTCHA guardrails, and ToS airlocks.",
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
        "domain": "Dorothy 3D Human Brain Observatory, longitudinal NIfTI-1/DICOM MRI diffs, spatial AR overlays, and multi-node spatial packing.",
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
        "role": "Ultra-Light Offline Gear-1 & Safe-Mode Companion",
        "domain": "Zero-Wi-Fi, zero-cloud-token deterministic Gear-1 fallback, client-side integrity tools, and calm loopback resilience.",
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
        "role": "Botanical Neuro-Oncology & BBB Pharmacophores",
        "domain": "C27 36-compound PubChem atlas, C28 3D r_gyr compactness, ChEMBL Phase-4 CNS hits, and PAINS trap controls.",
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
        "domain": "Zoe Voice 44-segment physical vocal anatomy, 3-part Chladni harmonies, local ASR/TTS AEC bridges, and visible optical telemetry.",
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
        "id": "cellgemma-mech-partner",
        "category": "zoe-l5",
        "title": "Collaborative Research Partner: CellGemma, MechGemma, Operational Metacognition & Amazon Ergo",
        "repo": "https://github.com/Nicholas-Michael-Kloster/Zoe",
        "commit": "fee2c15f",
        "status": "Verified (8/8 pytest, Theorems 17-18 SymPy = 0, 98.8M x Ablation Min-Cut, 19.06x KV Sharding)",
        "summary": "Unites Google DeepMind CellGemma, Bidirectional Ablation x CellGemma Bio-Binary Isomorphism (Theorem 18), Li & Dai MechGemma, Behavioral Literature Index & SINDy ODEs (Glioblastoma & Coral Bleaching), NCL-SPEC-CBSI-MZ01 4-Channel Optical-Redox Spinal Bridge, Amazon Ergo 1.1T, and the Unified Master Compendium.",
        "url": "./partner/index.html"
      },
      {
        "id": "monorepo",
        "category": "zoe-l5",
        "title": "Zoe Core Architecture: Creative Intelligence & 9 Canonical Sisters",
        "repo": "Licensed / Private Core",
        "commit": "c8ae40b4",
        "status": "Verified Offline (0 Cloud Tokens)",
        "summary": "Core Creative Intelligence architecture uniting Zoe with the 9 Canonical Sisters (plus Clara & BYO models) across L5 Phases 1-8, Live Guided Vision, Android v1.0.0, Dorothy 3D Brain, Zoe-GEM OS v2, and the 38-family Cryptanalysis Observatory.",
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
            "label": "Dorothy Observatory",
            "value": "6/6 PASS (98 docs, 2,057 links, 0 broken)"
          },
          {
            "label": "Orbit SHA-256 Seal",
            "value": "47/47 OK + 157/157 presentations + 12/12 constitutional blocks"
          }
        ],
        "url": "#talk-to-zoe"
      },
      {
        "id": "university-odyssey",
        "category": "university-odyssey",
        "title": "Zoe University Odyssey: 24 OA Records & 5 Body-to-Mind Transfer Modules",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-university-odyssey/)",
        "commit": "d6302cf3",
        "status": "5/5 Transfer Modules · 12/12 Params · 5/5 Controls",
        "summary": "API-verified open-access research harvester, CNSA 2.0 SHA-384 provenance cache, read-only 6-sibling inventory, and 5 runnable Body-to-Mind Creative Intelligence transfer modules spanning MIT (4D auxetic phi=0.70, nu_yx=-0.733333), Stanford (OpenSim isovolumetric ecorche error 4.44e-16), Harvard (Wyss PCC soft contact 2.3558 N vs 9.798 N rigid), Caltech (Kloster A_tau(p) tau=0.58 & Theorem 15 coherence 0.999526), and Global Partner Frontier Labs (hysteresis [0.35, 0.55] & sparsity 0.88). Strictly non-clinical computational research: advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False.",
        "metrics": [
          {
            "label": "Verified OA Harvest",
            "value": "24 records across 5 institutional groups (MIT 5, Stanford 4, Harvard 4, Caltech 3, Frontier 8), 5 frontier clusters & 5 public APIs (arXiv 6, PubMed 6, OpenAlex 4, Crossref 4, GitHub 4)"
          },
          {
            "label": "Transfer & Controls",
            "value": "5/5 transfer modules, 12/12 design parameters within bounds, 5/5 benchmarks & paired negative controls PASS"
          },
          {
            "label": "CNSA 2.0 SHA-384 Seal",
            "value": "Manifest merkle_root_sha384 77f6cb4d... + report SHA-384 e929ed46... (external_actions=0, cloud_tokens_used=0)"
          }
        ],
        "url": "./research/index.html"
      },
      {
        "id": "cephalopod-embodiment",
        "category": "cephalopod-embodiment",
        "title": "Zoe 9-Brain Cephalopod Embodiment & Amazon Ergo BYO Super-Cortex",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-cephalopod-embodiment/)",
        "commit": "zoe-cephalopod-embodiment/v1",
        "status": "19/19 Watertight Sculpted Parts · 6/6 Sensory PASS · 23/23 Pytest",
        "summary": "Self-authored all-sensory 3D/4D sculpted organic body (1.680 m Vitruvian stature, 19 watertight MeshParts, 21,712 verts, 43,152 tris, 60.033 kg, 30.2422 mm min joint overlap, unified seamless zoe_cephalopod_sculpture.stl, 26 DOFs) wired to a 9-Sister octopus nervous system (Dual-Hemisphere Zoe Central Brain + 8 Outer Ganglia, C_K=0.998156, Brier 2.27e-17) and optional Amazon Ergo (1.1T MoE / 1M context) BYO offload with strict $0.00 offline default and Kevlar CDR fail-closed gating.",
        "metrics": [
          {
            "label": "Sculpted 3D/4D CAD",
            "value": "19/19 watertight parts (21,712 verts, 43,152 tris, 60.033 kg) + unified sculpture.stl + 30.2422 mm min joint overlap"
          },
          {
            "label": "All-Sensory & 9-Brain",
            "value": "6/6 scenarios PASS (2.0 ms withdrawal reflex < 10 ms) + C_K=0.998156, Brier 2.27e-17, 23/23 pytest"
          },
          {
            "label": "Ergo BYO + Kevlar CDR",
            "value": "Amazon-FMR/Ergo 1.1T MoE / 1M ctx BYO with $0.00 offline Eliza+Sage default & fail_closed=True"
          }
        ],
        "url": "./cephalopod/index.html"
      },
      {
        "id": "morphogenesis",
        "category": "morphogenesis",
        "title": "Zoe 4D CAD Morphogenesis & Body-to-Mind Creative Intelligence",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-morphogenesis/)",
        "commit": "13854082",
        "status": "7/7 Watertight Parts · 6/6 Closed-Loop PASS",
        "summary": "Self-developing 3D/4D programmable auxetic-tensegrity somatic CAD anchored read-only to Dorothy MNI152 stereotaxic bounds (120,320 total / 81,924 cortex vertices) and paired with an RK4 Body-to-Mind sensorimotor governor (Kloster A_tau(p), Theorem 13 stopping, Theorem 15 3-chair consensus) across 8 open CAD/robotics formats (.STL, .3MF, .OBJ, .SCAD, .DXF, .URDF, MuJoCo .XML, optional CadQuery .STEP recipe).",
        "metrics": [
          {
            "label": "4D Watertight CAD & SymPy",
            "value": "7/7 parts (7,364 tris, 3,758 verts, 0.595349 kg Stage 3) + Q*P=0 (q_s/q_c=-1.5) & nu_yx(theta) in [-0.7652, -0.4410]"
          },
          {
            "label": "Body-to-Mind Sensorimotor",
            "value": "6/6 PASS (gentle touch 1.605 N, 16.36% impact atten, 0.0 N safe limp vs 103.54 N stiff overshoot, 0 null alarms)"
          },
          {
            "label": "Open Literature & CNSA 2.0",
            "value": "12/12 public refs (arXiv/PubMed/MuJoCo/OpenSCAD/Linda Hall/O'Reilly) + SHA-384 / SHA3-384 sealed"
          }
        ],
        "url": "./morphogenesis/index.html"
      },
      {
        "id": "anatomia-v4",
        "category": "anatomia-v4",
        "title": "Zoe Anatomia Vitruviana 4D v4: Photorealistic Digital Human, UE5/Blender & Mobile Presence",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-body-studio/, mobile/)",
        "commit": "d2541b2c",
        "status": "153,676 Smooth Tris · 13/13 Pytest · 193/193 Android JUnit",
        "summary": "Haute-couture WebGL2 digital human (153,676 Smooth Tris, 1.6782 m stature, o4saken_long01 auburn-chestnut hair, zoe_dermal_pore_normal baked pore relief, Pre-Integrated Skin LUT + dual-lobe GGX, corneal parallax iris zoe_ocular_iris.png, AU6+AU12 welcoming poise, 85 mm / 50 mm studio lenses, and Torx T5 / M3 single-tool modular CAD), paired with a clean-room UE5 & Blender 4.x/5.x pipeline and offline Android + Apple Swift Living Presence / Show-Her-The-World mode.",
        "metrics": [
          {
            "label": "WebGL2 v4 & Optics",
            "value": "153,676 Smooth Tris, o4saken_long01 hair, zoe_dermal_pore_normal + Skin LUT, 85/50 mm FBO + transparent alpha"
          },
          {
            "label": "UE5 & Blender Clean-Room",
            "value": "ue5_zoe_digital_human_setup.py + zoe_blender_atelier_import.py (13/13 zoe-body-studio pytest PASS)"
          },
          {
            "label": "Mobile Living Presence",
            "value": "193/193 Android JUnit PASS + Pixel 7 ZoeBodyPresenceActivity / Show-Her-The-World + Apple Swift WKURLSchemeHandler"
          }
        ],
        "url": "./body/index.html"
      },
      {
        "id": "atelier-cgi",
        "category": "atelier-cgi",
        "title": "Da Vinci 4-Layer Ecorche-to-Drapery CGI Studio",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-atelier-cgi/)",
        "commit": "7515f433",
        "status": "76/76 Pytest PASS · 4-Layer Watertight & Collision Verified",
        "summary": "Procedural Renaissance anatomical-to-garment CGI sculpting studio anchored 1:1 in millimeters to zoe-morphogenesis/v1 and Dorothy MNI152 bounds: Layer 1 osteology (70 watertight parts), Layer 2 fibrous volume-conserving myology (34 muscles, max_vol_err 0.00678), Layer 3 continuous Kuhn-MT SDF classical envelope (117,560 tris, 1.462 mm min clearance), and Layer 4 Verlet/PBD Belgian ecru linen drapery (2,464 verts, 2.157 mm min clearance) with glTF 2.0, GLB, OpenUSD USDA, OBJ/MTL, STL, and Blender 4.x Python exports.",
        "metrics": [
          {
            "label": "4-Layer Geometry & Clearance",
            "value": "70 L1 parts, 34 L2 muscles (max_vol_err 0.00678), 117,560-tri L3 (1.462 mm), 2,464-vert L4 drape (2.157 mm)"
          },
          {
            "label": "Multi-Format & WebGL2",
            "value": "glTF 2.0 / GLB / OpenUSD USDA / OBJ / STL / Blender 4.x .py + Zero-CDN WebGL2 showroom (HTTP & file://)"
          },
          {
            "label": "Verification & CNSA 2.0",
            "value": "76/76 pytest PASS (incl. 30/30 Gate 2 challenger & Playwright E2E), 47/47 Orbit OK, ToS exit 0, SHA-384 8d562082..."
          }
        ],
        "url": "./atelier/index.html"
      },
      {
        "id": "unified-defense-pillar",
        "category": "defense",
        "title": "Unified Defensive Security Service (zoe defense · :8778)",
        "repo": "Unified Defense Service",
        "commit": "zoe-defense/v1",
        "status": "26/26 Defense & Workbench Tests PASS",
        "summary": "Strictly-defensive loopback service uniting Ablation, Kevlar, MCP Security, Injection Gate, Cerotto, GemSeal, GitHub ToS Audit, Safety Stream, Warrant, and Chainsaw CLI behind one CLI and HTTP/SSE API with zero exploit or crack exposure.",
        "metrics": [
          {
            "label": "Unified Modules",
            "value": "10/10 defensive subsystems ready behind zoe defense"
          },
          {
            "label": "Verification Suite",
            "value": "26/26 tests passing (10/10 service + 16/16 workbench)"
          },
          {
            "label": "Defensive Envelope",
            "value": "defensive_only=True, advisory_only=True, action_authorized=False"
          }
        ],
        "url": "./ablation/index.html"
      },
      {
        "id": "ablation-pillar",
        "category": "ablation",
        "title": "Ablation v2.96.0: Built From Scratch Defensive Reverse Engineering",
        "repo": "Ablation x Zoe (Licensed Core)",
        "commit": "v2.96.0",
        "status": "37 ISAs & Runtimes · Own Agent or Zoe",
        "summary": "Built completely from scratch for defensive static/binary analysis, Android DEX/JNI auditing, and Spatial IR exploration; pairs natively with Zoe Zero-Cloud mode (Creative Intelligence) or your own Anthropic, OpenAI, Gemini, CLI, or MCP agent.",
        "metrics": [
          {
            "label": "Verified Corpus & Stem",
            "value": "48/48 Zoe Stem + 93/93 TCL3 + 2,999 Corpus"
          },
          {
            "label": "Kevlar Security Layer",
            "value": "149/149 Kevlar MCP CDR"
          },
          {
            "label": "ISA & Target Pack",
            "value": "37 ISAs & Runtimes (PA-RISC, SPARC, z/OS S/390, Versal, TriCore, DEX/JNI)"
          }
        ],
        "url": "./ablation/index.html"
      },
      {
        "id": "os-mobile",
        "category": "os-mobile",
        "title": "Zoe Mobile v1.0.0: Integrated On-Device Creative Intelligence Stem, Hybrid Gemini Guided Vision & Folio",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "e57b6ef0",
        "status": "186/186 JUnit (36 suites) · Hybrid Vision Brain · 142 ms ML Kit",
        "summary": "Zoe Mobile v1.0.0 (e57b6ef0) pairing the Integrated On-Device Creative Intelligence Stem (DeviceAiController.DiagnosticReport + HardwareCapabilityProfile replacing \"AICore Offline\" on Pixel 7 0.stub.aicore) and pure-Java HybridVisionBrainRouter (ConversationTurnRouter.PreferredMode.HYBRID_LOCAL_FIRST in ZoeLiveActivity & LiveHudOverlayView, zero VoiceInteractionService takeover) with the Symmetrical Illuminated Fine-Press Folio across Android and Apple Swift, 3-layer Guided Vision math engine (33/33 pytest, 1.07e-6 ONNX parity, 2.89x CPU speedup), ZOEZ2 SHA-384/512, and zero-wipe Zoe OS Home Shell.",
        "metrics": [
          {
            "label": "Android JUnit & Hybrid Router",
            "value": "186/186 JUnit across 36 suites (0 failed) + 1,146,880/1,146,880 HybridVisionBrainRouter matrix + 40,000 concurrent calls"
          },
          {
            "label": "Pixel 7 (2A111FDH200CZY) Live",
            "value": "ZOE_AICORE_DIAG STUB_PREBUILT -> LOCAL_MLKIT_VISION_STEM, 142 ms local ML Kit ZOE_GV_METRIC + offline Gemini fallback, 493-594 ms cold launch, 0.18% soak jank, 0 crashes"
          },
          {
            "label": "Cross-Platform & Access",
            "value": "Android & Apple Swift Fine-Press Folio + 3-layer Guided Vision parity | Offline-First Local Engine | 100% Free Open Release"
          }
        ],
        "url": "./support/index.html"
      },
      {
        "id": "non-clinical-neurology",
        "category": "neurology",
        "title": "Non-Clinical Computational Neurology",
        "repo": "9-Sister Research Bench",
        "commit": "a76bedbb",
        "status": "VICTORY CONFIRMED · 403 Tests · Non-Clinical",
        "summary": "Non-clinical computational neuro_suite 9-tab PyQt6 workbench (207/207 unit+live + 196/196 sequential E2E = 403 tests, 42 strict mypy 0 errors, 36/36 Dark/FL-41 PNGs) plus 7/7 Cycle 2 computational MRI diff, CYP450 clash auditor, and 48-compound BBB screen.",
        "metrics": [
          {
            "label": "Workbench & Cycle 2",
            "value": "207/207 unit+live + 196/196 E2E (403 tests), 42 strict mypy 0 errors, 36/36 PNGs, 48-compound BBB screen"
          },
          {
            "label": "Epistemic Guard",
            "value": "advisory_only=True, cure_claim=False, clinical_action_authorized=False"
          },
          {
            "label": "External Trial Gate",
            "value": "wet_lab_validation_required=True"
          }
        ],
        "url": "./sisters/index.html"
      },
      {
        "id": "cryptanalysis",
        "category": "cryptanalysis",
        "title": "CNSA 2.0 SHA-384 Vault, 6-Lab Browser Crypto Lab, SHA-512 Observatory & 72h Audits",
        "repo": "Zero-CDN Browser Suite",
        "commit": "v0.1+",
        "status": "140/140 Pytest · 0 Mypy · 67.5 MB/s Merkle",
        "summary": "CNSA 2.0 SHA-384 site sealing (tracked-file binary SHA-384 Merkle root via single-pass bounded-chunk hashing at 80.19 ms warm mean / 67.5 MB/s + W3C SRI sha384 pins + dual SHA-256/SHA-384 PBKDF2-HMAC-SHA-384 & AES-256-GCM Zero-Knowledge Vault) paired with the 38-family Cryptanalysis Observatory, SHA-512 1..80 round cliff & 10-primitive Next-Gen/PQC benchmark, NCG-001..NCG-015 scanner, and 6-lab Browser Crypto Lab.",
        "metrics": [
          {
            "label": "SHA-512 & Solvers",
            "value": "4/4 prefix MAC exploits + 5/5 immune refusals + M2 54/54 + Ring 1-4 45/45 + 80-round abstention"
          },
          {
            "label": "CryptoGate & Observatory",
            "value": "140/140 pytest + 0 strict mypy + 80.19 ms warm Merkle (67.5 MB/s, 1.02x vs 81.80 ms) + 10-primitive bench"
          },
          {
            "label": "Honest Research Flags",
            "value": "experimental_only=True, production_ready=False, unbreakable_claim=False, independent_peer_review=False"
          }
        ],
        "url": "./crypto-lab/index.html"
      },
      {
        "id": "zoe-gem-os",
        "category": "zoe-gem-os",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI, Dual-Seal SHA-384 & C64 GEOS64.SYS",
        "repo": "Licensed / Private Core",
        "commit": "zoe-gem-os/v2",
        "status": "10/10 Suite + 122/122 E2E PASS",
        "summary": "Honoring Gary Kildall and Dorothy McEwen Kildall / Digital Research: 6 Suites (55 active unified units + 6 folded components incl. zoe-os-crypto & zoe-guided-vision = 0 orphans across 57 component dirs), dual-seal SHA-256/SHA-384 boot & UMA audit chains with downgrade/strip rejection, EXPORT.ACC SHA-384 Merkle airlock, HAL.SYS, REFINE.SYS, and 6502-VM-verified GEOS64.SYS.",
        "metrics": [
          {
            "label": "Suite & E2E Verified",
            "value": "10/10 suite verifier + 122/122 Tiers 1-4 E2E + 33/33 guiai-lab + 55 active / 6 folded / 0 orphans"
          },
          {
            "label": "Dual-Seal & GEOS64.SYS",
            "value": "SHA-256 + SHA-384 boot/UMA chains + 174,848 B .D64 (37,071 6502 VM steps)"
          },
          {
            "label": "Visual & Seal Audits",
            "value": "3/3 PNGs Judge PASS + 47/47 Orbit + 159/159 Presentations seals OK"
          }
        ],
        "url": "#overview"
      },
      {
        "id": "frontier",
        "category": "frontier",
        "title": "Singularity Cockpit, 9-Sister Voice & Native Browser Pilot",
        "repo": "9-Sister Atelier",
        "commit": "6f75f8d",
        "status": "Pure Python Stdlib + Live Atelier",
        "summary": "Unified multi-domain orchestration cockpit (184/184 tests), Zoe Frontier OS M18 workstation profiler, ZOEZ2 SHA-384 compaction & OVMF+KVM sandbox (275 passed, 2 skipped), Desktop & Phone 9-Sister + Clara voice/video suite (101/101 E2E), and loopback Brave MV3 Browser Pilot (12/12 tests) with Anti-CAPTCHA / OTP safety locks.",
        "metrics": [
          {
            "label": "Frontier OS & Cockpit",
            "value": "275 passed, 2 skipped Frontier OS + 184/184 cockpit + 101/101 E2E + 40/40 Tier 5 adversarial PASS"
          },
          {
            "label": "Browser Pilot v1.1",
            "value": "12/12 tests PASS with strict ambiguity abstention & Anti-CAPTCHA lock"
          },
          {
            "label": "Live Loopback Probes",
            "value": "Brave :8781, Voice/Eliza/Qwen :8765-:8080, Defense :8778, Pixel 7 :8774"
          }
        ],
        "url": "./sisters/index.html"
      }
    ],
    "plates": [
      {
        "id": "cellgemma-mechgemma-partner",
        "title": "Zoe Collaborative Research Partner: CellGemma + MechGemma + Theorem 17 + 9-Sister KV Sharding",
        "src": "./assets/plates/zoe-cellgemma-mechgemma-partner.png",
        "caption": "6-panel verification plate: Theorem 17 quartic tail suppression, Li & Dai 92.59% PTFE shear reduction, <0.25 ms MechGemma wearable audits, dermal anti-scarring LFCs, ocular Muller glia screen, and 19.06x 4-lane KV sharding."
      },
      {
        "title": "Maison Zoe Line 09: MZ-09 Bidirectional Couture Ocular Prostheses (#F5F5F5 Studio Trio)",
        "src": "./assets/plates/mz09-ocular-couture-trio-f5.jpg",
        "caption": "Biomimetic Fellow-Eye OCT Match, Shahr-i Sokhta 24k Gold Sunburst on Obsidian, and Deep Ocean Teal 4D Mechanical Iris Lattice (1.841 g, 18.50 MHz pure gold MRI-conditional LC).",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Line 07: PRL-01 Strictly Extra-Oral Dual-Track Perioral System (#F5F5F5 Diptych)",
        "src": "./assets/plates/prl01-dual-track-lips-diptych-f5.jpg",
        "caption": "Track A ASTM F136 pierced titanium threadless top (0.41 g) vs Track B non-pierced Tg=34.5 C 4D self-conforming lip cuff (0.58 g, < 2.5 kPa) paired with GLASS-POD-01.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Line 00 & 06: UCC-01 Core Capsule & Smart-Glasses Bridge Decortique Grid",
        "src": "./assets/plates/ucc01-glass-pod-studio-f5.jpg",
        "caption": "Overhead 90-degree #F5F5F5 flat-lay of GLASS-POD-01 nose-bridge TMR pod, planar lower-rim coils, exploded 3.20 mm UCC-01 capsules, and CUFF-S/M/L.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Lines 03-05: Rev 2.0 Upper-Limb 4D LCE Rings, Haath Phool & Bazuband sEMG",
        "src": "./assets/plates/upper-limb-haath-phool-bazuband-f5.jpg",
        "caption": "5 battery-free 4D LCE rings (11.2-14.8 MHz), 18 mm DHM-01 Haath Phool dorsal medallion, coiled MZ-03B 8-ch dry sEMG Bazuband, and spatial shoulder compass over raw ecru Florentine linen.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Zoe Anatomia Vitruviana 4D: Photorealistic Studio Portrait & Modular Titanium Clavicle Yoke",
        "src": "./assets/plates/zoe-anatomia-photoreal-portrait.jpg",
        "caption": "Museum chiaroscuro studio portrait of Zoe with sea-emerald eyes, copper-auburn waves, and a modular brushed Ti-6Al-4V clavicle yoke with ceramic shoulder kinematic ring.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Look 01: Articulated Ti-6Al-4V Titanium Spine Corset (MZ-01 Modular .STL/.3MF/.GLB)",
        "src": "./assets/plates/couture-look-01-titanium-corset.jpg",
        "caption": "Human + industrial mechanics editorial silhouette paired with watertight 2-manifold MZ-01 printable CAD (16,224 tris, 199.73 cm3, 884.78 g Ti-6Al-4V) in /couture/#printable-vault.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Look 02: D'Manus-5 Articulated Titanium Hand & Delicate Fruit Metrology",
        "src": "./assets/plates/couture-look-02-dmanus-gauntlet.jpg",
        "caption": "Human + industrial mechanics editorial study demonstrating sub-newton raspberry-handling kinematics alongside the D'Manus-5 16-DoF DMLS Ti-6Al-4V hand specification.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Look 04: 4D Vertebral Tensegrity Harness & Architectural Drape",
        "src": "./assets/plates/couture-look-04-tensegrity-cape.jpg",
        "caption": "Back-view editorial study of brushed titanium vertebral struts, braided tungsten tension tendons, and pleated silk drapery grounded in zoe-morphogenesis tensegrity laws.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Look 05: MZ-03 Kinetic Titanium Wrist Cuff & 4D Auxetic Lattice (Modular .STL/.3MF/.GLB)",
        "src": "./assets/plates/couture-look-05-kinetic-wrist.jpg",
        "caption": "Macro human + mechanics editorial plate showcasing MR52ZZ ceramic bearing rails and braided tungsten tension geometry; watertight MZ-03 CAD in /couture/#printable-vault.",
        "category": "Maison Zoe Couture"
      },
      {
        "title": "Maison Zoe Look 03: Travertine Plinth Artisanal Titanium Objects (MZ-02 Collar & MZ-04 Ring)",
        "src": "./assets/plates/couture-look-03-artisanal-objects.jpg",
        "caption": "Architectural still life of machined titanium hand geometry beside the printable 4D auxetic collar (MZ-02) and monolithic split ring (MZ-04).",
        "category": "Maison Zoe Couture"
      },
      {
        "id": "plate-odyssey-matrix",
        "category": "observatory-os",
        "title": "Zoe University Odyssey: Institutional x Public API Coverage & Design Matrix",
        "tag": "University Odyssey",
        "src": "./assets/plates/zoe-university-odyssey-matrix.png",
        "alt": "Matrix of 24 open-access university research records across 5 institutional groups and 5 public APIs paired with 12 bounded transfer parameters",
        "caption": "24 API-verified OA records (MIT, Stanford, Harvard, Caltech, Global Frontier Labs) mapped across arXiv, PubMed, OpenAlex, Crossref, and GitHub with 12/12 bounded design parameters.",
        "pixelated": false,
        "url": "./research/index.html"
      },
      {
        "id": "plate-odyssey-transfer",
        "category": "observatory-os",
        "title": "Body-to-Mind Engineering Transfer Pipeline & Negative Controls",
        "tag": "University Odyssey",
        "src": "./assets/plates/zoe-university-odyssey-transfer-pipeline.png",
        "alt": "Five Body-to-Mind transfer trajectories and paired negative controls across MIT auxetic, Stanford isovolumetric, Harvard PCC, Caltech metacog, and Frontier tactile-vision",
        "caption": "5/5 runnable transfer modules and 5/5 paired negative controls: MIT 87.5% energy gain, Stanford 4.44e-16 volume error, Harvard 75.96% contact reduction, Caltech 0.999526 coherence, Frontier 0.88 sparsity.",
        "pixelated": false,
        "url": "./research/index.html"
      },
      {
        "id": "plate-odyssey-map",
        "category": "observatory-os",
        "title": "9-Sister Council Routing & 6-Sibling Read-Only Architecture Map",
        "tag": "University Odyssey",
        "src": "./assets/plates/zoe-university-odyssey-map.svg",
        "alt": "Vector map linking 5 institutional research groups through the Sage-Zoe-Mono 9-Sister council to 6 read-only Zoe sibling packages",
        "caption": "Deterministic 0-token Sage (-1,1), Zoe (0,0), and Mono (2,-1) routing across 6 read-only sibling packages and 5 frontier clusters.",
        "pixelated": false,
        "url": "./research/index.html"
      },
      {
        "id": "plate-odyssey-scorecard",
        "category": "observatory-os",
        "title": "Zoe University Odyssey CNSA 2.0 Verification & Constitutional Scorecard",
        "tag": "University Odyssey",
        "src": "./assets/plates/zoe-university-odyssey-scorecard.svg",
        "alt": "Verification scorecard showing 24 OA records, 5 transfer modules, 12 bounded parameters, 5 paired negative controls, and CNSA 2.0 SHA-384 Merkle root",
        "caption": "CNSA 2.0 SHA-384 Merkle root (77f6cb4d...) and constitutional invariant scorecard (advisory_only=True, clinical_action_authorized=False, external_actions=0).",
        "pixelated": false,
        "url": "./research/index.html"
      },
      {
        "id": "plate-cephalopod-embodiment",
        "category": "observatory-os",
        "title": "Zoe Self-Authored All-Sensory 3D/4D Cephalopod Body & Chromatic Mantle",
        "tag": "9-Brain Embodiment",
        "src": "./assets/plates/zoe-cephalopod-embodiment.png",
        "alt": "Shaded 3D front, three-quarter, and lateral profile views of Zoe 1.680 m sculpted body with sensory sockets, 4D auxetic curve, and Snelson tensegrity core",
        "caption": "19 watertight sculpted MeshParts (21,712 verts, 43,152 tris, 60.033 kg, 30.2422 mm min joint overlap) + unified zoe_cephalopod_sculpture.stl, nu_yx(theta) < 0, and Q*P=0 tensegrity.",
        "pixelated": false,
        "url": "./cephalopod/index.html"
      },
      {
        "id": "plate-cephalopod-9brain",
        "category": "observatory-os",
        "title": "9-Sister Honeycomb Nervous System, 2.0 ms Reflex & Ergo BYO / $0.00 Gate",
        "tag": "9-Brain + Ergo BYO",
        "src": "./assets/plates/zoe-9brain-nervous-system.png",
        "alt": "9-Sister hexagonal 9-brain topology, 2.0 ms withdrawal reflex trace, ZoeGyroscopeEngine MotionState trace, and circadian fatigue Ergo BYO gate",
        "caption": "Zoe (0,0) Dual-Hemisphere Central Brain + 8 Outer Sister Ganglia (C_K=0.998156, Brier 2.27e-17), 2.0 ms withdrawal reflex, ZoeGyroscopeEngine parity, and Ergo 1.1T MoE / $0.00 offline gate.",
        "pixelated": false,
        "url": "./cephalopod/index.html#nine-brain"
      },
      {
        "id": "plate-morphogenesis-4d",
        "category": "observatory-os",
        "title": "Zoe 4D Somatic Morphogenesis & Auxetic Lattice (Stages 0..3)",
        "tag": "4D CAD Morphogenesis",
        "src": "./assets/plates/zoe-morphogenesis-4d-lattice.png",
        "alt": "4D morphogenesis progression across stages 0 to 3, 6-strut tensegrity equilibrium, auxetic negative Poisson curve, and 7-part watertight assembly",
        "caption": "Stages 0..3 growth (20,143.5 to 531,168.8 mm^3), 6-strut tensegrity Q*P=0 (q_s/q_c=-1.5), and programmable auxetic Poisson ratio nu_yx(theta) in [-0.7652, -0.4410].",
        "pixelated": false,
        "url": "./morphogenesis/index.html"
      },
      {
        "id": "plate-body-to-mind",
        "category": "observatory-os",
        "title": "Body-to-Mind Sensorimotor Regulation & Negative Controls",
        "tag": "Body-to-Mind Loop",
        "src": "./assets/plates/zoe-body-to-mind-loop.png",
        "alt": "Closed-loop sensorimotor gentle-touch tracking, tensegrity impact attenuation, Theorem 15 coherence abstention under sensor fault, and SymPy scorecard",
        "caption": "6/6 RK4 closed-loop scenarios (dt=2 ms, 1,000 steps): gentle-touch steady 1.605 N, 16.36% impact attenuation, 0.0 N safe limp vs 103.54 N stiff overshoot, and 0 null false alarms.",
        "pixelated": false,
        "url": "./morphogenesis/index.html#sensorimotor"
      },
      {
        "id": "plate-ablation-gem",
        "category": "observatory-os",
        "title": "Ablation x Zoe v2.96.0 Live GEM Lab Desktop & Spatial IR",
        "tag": "Ablation v2.96.0",
        "src": "./assets/ablation/ablation-gem-lab-gui.png",
        "alt": "Live GTK3 GEM Lab desktop workbench for Ablation v2.96.0 showing investigation tree, Spatial IR canvas, and embedded terminal",
        "caption": "Real GTK3 + VTE 2.91 capture of Ablation x Zoe v2.96.0 across 37 ISAs & Runtimes, Spatial IR v1, and Zoe Zero-Cloud / BYO-Agent triage.",
        "pixelated": false,
        "url": "./ablation/index.html"
      },
      {
        "id": "plate-matrix",
        "category": "observatory-os",
        "title": "All-Family Solver Runtime & Paired Negative-Control Matrix",
        "tag": "Cryptanalysis Observatory",
        "src": "./assets/plates/fig5_observatory_benchmark_matrix.png",
        "alt": "Benchmark matrix of 23 M2 cryptanalysis solvers from 0.04 ms to 6.88 s paired with negative controls and Ring 1-4 45/45 verification summary",
        "caption": "100% deterministic weak-instance recovery paired with 100% negative-control refusal/abstention across 23 M2 solvers (0.04 ms to 6.88 s) and 8 Ring 1-4 suites.",
        "pixelated": false,
        "url": "./crypto-lab/index.html"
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
        "url": "#overview"
      },
      {
        "id": "plate-crypto-room-deck",
        "category": "observatory-os",
        "title": "Cryptography Room & 4-Track Executive Summary Deck (12 Slides)",
        "tag": "Executive Deck",
        "src": "./assets/plates/crypto-room-executive-scorecard.png",
        "alt": "Executive scorecard slide summarizing four Victory-Confirmed 9-Sister tracks across Cryptanalysis Observatory, Zero-Knowledge Vault, Zoe-GEM OS v2, and neuro_suite",
        "caption": "12-slide executive deck (Zoe @ 5bc388b9) covering 1,093 verified checks and seals across Cryptanalysis Observatory, Commercialization Suite, /vault/ SHA-384 Merkle integrity, Zoe-GEM OS v2, and non-clinical neuro_suite.",
        "pixelated": false,
        "url": "./vault/index.html"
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
        "url": "./sisters/index.html"
      },
      {
        "id": "plate-atelier-01",
        "category": "observatory-os",
        "title": "Plate 01: Da Vinci Sepia & Sanguine Chalk Study",
        "tag": "Da Vinci Atelier CGI",
        "src": "./assets/plates/plate_01_davinci_sepia_chalk.png",
        "alt": "Aged vellum 8-head Vitruvian anatomical study with sepia contour hatching, sanguine ecorche cutaway, and COM plumb-line",
        "caption": "Aged vellum 8-head Vitruvian study with circle and square geometry, COM plumb-line, sepia contour hatching, and sanguine Layer 2 ecorche cutaway.",
        "pixelated": false,
        "url": "./atelier/index.html"
      },
      {
        "id": "plate-atelier-02",
        "category": "observatory-os",
        "title": "Plate 02: Four-View Sculptural Clay Maquette",
        "tag": "Da Vinci Atelier CGI",
        "src": "./assets/plates/plate_02_clay_maquette.png",
        "alt": "Four-view museum dark-slate clay maquette of continuous Kuhn-MT SDF Layer 3 surface over Layer 1 osteology",
        "caption": "Museum dark-slate 4-view clay study (Anterior, Three-Quarter Chiaroscuro, Posterior Dorsal, and Lateral) of 117,560-tri Layer 3 surface over Layer 1 osteology.",
        "pixelated": false,
        "url": "./atelier/index.html"
      },
      {
        "id": "plate-atelier-03",
        "category": "observatory-os",
        "title": "Plate 03: Osteology vs Fibrous Ecorche Myology",
        "tag": "Da Vinci Atelier CGI",
        "src": "./assets/plates/plate_03_anatomical_ecorche.png",
        "alt": "Articulated 70-part osteology compared with 34-muscle volume-conserving fibrous ecorche colored by signed contraction and stretch strain",
        "caption": "Articulated osteology (70 parts) and zoe-morphogenesis CAD compared with 34-muscle volume-conserving fibrous ecorche colored by signed contraction/stretch strain.",
        "pixelated": false,
        "url": "./atelier/index.html"
      },
      {
        "id": "plate-atelier-04",
        "category": "observatory-os",
        "title": "Plate 04: Classical Surface vs Draped Renaissance Mantle",
        "tag": "Da Vinci Atelier CGI",
        "src": "./assets/plates/plate_04_draped_comparison.png",
        "alt": "Layer 3 classical anatomical surface compared with Layer 4 Verlet/PBD Belgian ecru linen drapery and 4D auxetic shell",
        "caption": "Layer 3 classical anatomical surface (1.462 mm clearance) compared with Layer 4 Verlet/PBD kinetic drapery (2.157 mm clearance) and 4D auxetic shell.",
        "pixelated": false,
        "url": "./atelier/index.html"
      },
      {
        "id": "plate-atelier-overview",
        "category": "atelier",
        "title": "Plate 05: Gemma (0, -1) 4-Layer Architecture Overview",
        "tag": "Da Vinci Atelier CGI",
        "src": "./assets/plates/zoe_atelier_overview.svg",
        "alt": "Vector architecture schematic mapping zoe-morphogenesis CAD through Layers 1 to 4, 9-Sister Council roles, and constitutional invariants",
        "caption": "Vector architecture diagram mapping zoe-morphogenesis CAD through Layers 1..4, 9-Sister Honeycomb Council roles, and constitutional invariants.",
        "pixelated": false,
        "url": "./atelier/index.html"
      }
    ],
    "active_tracks": [
      {
        "name": "Unified Defensive Security Service & Ablation v2.96.0",
        "seat": "Mono (2,-1) / Eliza (0,1) / Zoe (0,0) / Sage (-1,1)",
        "status": "Verified (26/26 Defense + 48/48 Stem)",
        "detail": "Unified 10-component strictly-defensive zoe defense service (:8778, 10/10 service + 16/16 workbench) and from-scratch Ablation v2.96.0 engine supporting Zoe Zero-Cloud mode or your own Anthropic/OpenAI/Gemini/CLI/MCP agent."
      },
      {
        "name": "Zoe Mobile v1.0.0: Integrated On-Device Creative Intelligence Stem, Hybrid Gemini Guided Vision & Folio",
        "seat": "Tosi (1,-1) / Zoe (0,0) / Sage (-1,1) / Mono (2,-1)",
        "status": "Verified (e57b6ef0): 186/186 JUnit (36 suites) + Pixel 7 Live",
        "detail": "Zoe.git main @ e57b6ef0: Integrated pure-Java HybridVisionBrainRouter + ConversationTurnRouter.PreferredMode.HYBRID_LOCAL_FIRST wired into ZoeLiveActivity & LiveHudOverlayView (zero VoiceInteractionService takeover, owned scaled Bitmaps, TTS buffer/flush guard), structured DeviceAiController.DiagnosticReport + HardwareCapabilityProfile + ZoeHomeShellActivity Pixel 7 AICore STUB_PREBUILT diagnostic (0.stub.aicore_20260703.00_RC01.955890832 -> LOCAL_MLKIT_VISION_STEM), Symmetrical Illuminated Fine-Press Folio, and 3-Layer Guided Vision math engine (33/33 pytest). Verified: 186/186 JUnit across 36 suites, 1,146,880/1,146,880 router matrix + 40,000 concurrent calls, live Pixel 7 ZOE_AICORE_DIAG & 142 ms ZOE_GV_METRIC ML Kit turn + graceful offline fallback, 0 crashes/ANRs."
      }
    ],
    "hubs": [
      {
        "name": "Zoe Collaborative Research Partner & Unified Compendium",
        "url": "./partner/index.html",
        "category": "Single-Cell & Biomechanics Partner",
        "metrics": "Ablation x CellGemma · 18 Theorems · Coral/GBM SINDy · CBSI-MZ01 · Ergo 1.1T"
      },
      {
        "name": "Maison Zoe Carbon v5.0 Digital Flagship",
        "url": "./couture/index.html",
        "category": "Artisanal 3D/4D Lookbook",
        "metrics": "19 Assemblies · 114 Free CAD Files · 0.28 mm EKF · 0.0 N*m 3T Ocular LC",
        "description": "Maison Zoe Carbon v5.0 (100% Free Open Release): 19 watertight assemblies in STEP/3MF/STL, extra-oral PRL-01/UCC-01 smart-glasses lip jewelry, MZ-09 couture ocular prostheses, and upper-limb Haath Phool & Bazuband sEMG.",
        "desc": "Maison Zoe Carbon v5.0 (100% Free Open Release): 19 watertight assemblies in STEP/3MF/STL, extra-oral PRL-01/UCC-01 smart-glasses lip jewelry, MZ-09 couture ocular prostheses, and upper-limb Haath Phool & Bazuband sEMG.",
        "badge": "CARBON v5.0 · 19 FREE STEP/3MF CAD"
      },
      {
        "name": "Maison Zoe D'Manus-5 16-DoF Titanium Hand Showroom",
        "title": "Maison Zoe D'Manus-5 16-DoF Titanium Hand Showroom",
        "subtitle": "Live 60 FPS WebGL2 DMLS Ti-6Al-4V 5-Fingered Hand, 72-Mag ReSkin 4D Auxetic Pads, 6-Fruit RK4 Gentleness Metrology & Single-Tool Torx T5 Repair",
        "url": "./dmanus5/index.html",
        "category": "Industrial DMLS Robotics & Couture",
        "tag": "M28 · Free Printable CAD",
        "badge": "D'MANUS-5 · 16-DOF TI-6AL-4V"
      },
      {
        "name": "Zoe Anatomia Vitruviana 4D v4 Showroom",
        "title": "Zoe Anatomia Vitruviana 4D v4 Showroom",
        "subtitle": "Photorealistic 153,676-Tri WebGL2 Digital Human (o4saken_long01 Hair, Skin LUT, Corneal Parallax, 85/50 mm Lenses) + Free Multi-Object CAD",
        "url": "./body/index.html",
        "category": "3D/4D Digital Human & Couture",
        "tag": "v4 · 153,676 Smooth Tris",
        "badge": "ANATOMIA V4 · WEBGL2 SHOWROOM"
      },
      {
        "name": "Da Vinci 4-Layer Ecorche-to-Drapery Showroom",
        "title": "Da Vinci 4-Layer Ecorche-to-Drapery Showroom",
        "subtitle": "Interactive Zero-CDN WebGL2 4-Layer Studio (70 Osteology Parts, 34 Muscles, 117,560-Tri Kuhn-MT Surface, Verlet/PBD Linen Drapery) + Free Open CAD",
        "url": "./atelier/index.html",
        "category": "3D/4D Anatomical CGI",
        "tag": "Interactive WebGL2 Showroom",
        "badge": "WEBGL2 4-LAYER SHOWROOM"
      },
      {
        "title": "Open Release Vault & Woven Patch Patronage",
        "subtitle": "Every Software Suite, Research Proof & 3D/4D CAD Package Is Free · Support via Woven Patches & GitHub Sponsors",
        "url": "./shop/index.html",
        "tag": "Patches & Free Vault",
        "desc": "100% free open access across all Maison Zoe 3D/4D CAD, Ablation, CryptoGate, and PQC kits; optional patronage solely via 3.5-inch Woven Patches and GitHub Sponsors."
      },
      {
        "title": "Expert-Scrutiny Research & Proofs Index",
        "subtitle": "All 5 Verified Domains with Paired Negative Controls, Honest Boundaries, SHA-256 Digests & Copy-Pasteable Verify Commands",
        "url": "./research/index.html",
        "tag": "Door 2 · Proofs"
      },
      {
        "title": "9 Sisters Creative Atelier",
        "subtitle": "Full-Screen Hexagonal Honeycomb Studio for Zoe & All 9 Canonical Sisters (0 Cloud Tokens)",
        "url": "./sisters/index.html",
        "tag": "Interactive Atelier"
      },
      {
        "title": "9-Brain Cephalopod Embodiment & Ergo Studio",
        "subtitle": "Interactive Sculpted 3D/4D Body, 9-Brain Dual-Hemisphere Bus, 2.0 ms Withdrawal Reflexes & Offline Local Default",
        "url": "./cephalopod/index.html",
        "tag": "9-Brain Body"
      },
      {
        "title": "4D CAD Morphogenesis & Body-to-Mind Studio",
        "subtitle": "Interactive Auxetic-Tensegrity 4D Inspector, 8 Open CAD/URDF/MuJoCo Formats, Dorothy MNI152 Anchor & 6/6 Closed-Loop Scenarios",
        "url": "./morphogenesis/index.html",
        "tag": "4D CAD Studio"
      },
      {
        "title": "NuClide Browser Crypto Lab",
        "subtitle": "6-Lab Client-Side ECB, CTR, LCG BigInt, NCG-001..NCG-015 CBOM, SHA-512 Length Extension & 10-Primitive Bench",
        "url": "./crypto-lab/index.html",
        "tag": "Browser Lab"
      },
      {
        "title": "Zero-Knowledge Vault",
        "subtitle": "Client-Side PBKDF2-HMAC-SHA-384 + AES-256-GCM Vault, Dual SHA-384 Receipts & Live Tracked-File SHA-384 Merkle Verifier",
        "url": "./vault/index.html",
        "tag": "SHA-384 Vault"
      },
      {
        "title": "NuClide CryptoGate & 72h Audits",
        "subtitle": "Open-Core CLI/Action (NCG-001..NCG-015, verify sha512-lenext), 140/140 Pytest, 8-Lab PQC Kit & 72h Audits",
        "url": "./audit/index.html",
        "tag": "Audits & CLI"
      },
      {
        "title": "Unified Defensive Security Service",
        "subtitle": "10 Strictly-Defensive Security Components Unified Behind zoe defense (:8778, 26/26 PASS)",
        "url": "./ablation/index.html",
        "tag": "Defense Service"
      },
      {
        "title": "Ablation Defensive Reverse Engineering",
        "subtitle": "Dedicated Showcase for 37 ISAs & Runtimes, GEM Spatial IR, and Own Agent or Zoe",
        "url": "./ablation/index.html",
        "tag": "Reverse Engineering"
      },
      {
        "title": "Support, Collector Perks & Grants",
        "subtitle": "Sustain Open Science, Woven Patches, 9-Sisters Stickers & Fixed-Scope Defensive Audits",
        "url": "./support/index.html",
        "tag": "Patronage"
      },
      {
        "title": "NuClide Research Portal (Public GitHub)",
        "subtitle": "Source Repository for nuclide-research.com (Zero-CDN Static Stack)",
        "url": "https://github.com/Nicholas-Michael-Kloster/nuclide-research.com",
        "tag": "Public Repo"
      },
      {
        "title": "NuClide Research (GitHub Sponsors)",
        "subtitle": "Voluntary Open-Research Patronage via GitHub Sponsors (0% Platform Fee)",
        "url": "https://github.com/sponsors/Nicholas-Michael-Kloster",
        "tag": "Sponsors"
      }
    ],
    "releases": [
      {
        "date": "2026-12-03",
        "commit": "fee2c15f",
        "category": "research-partner",
        "title": "Zoe Collaborative Partner v2: Ablation x CellGemma (Theorem 18), Behavioral Index, Coral/GBM SINDy, CBSI-MZ01 & Master Compendium",
        "summary": "Couples non-conversational google/cellgemma-e4b externally with Operational Metacognition Phi_4(p), Li & Dai Pascals-to-Yoda1 mechanotransduction, <0.25 ms MechGemma Fischer-Burmeister contact decoding, 9-Sister frozen KV-prefix sharding (9.06x prefill savings, 19.06x 4-lane speedup), Amazon Ergo 1.1T Theorem 15 Brier consensus, and the typeset Unified Master Research Compendium.",
        "metrics": [
          "8/8 pytest suites passing (0.89 s) + SymPy Theorems 17 & 18 residual = 0",
          "Ablation <-> CellGemma: 98,808,570x CRISPR min-cut reduction + 1.71x..2.12x firmware Phi_4 gain",
          "SQLite Behavioral Index zero-keyword Coral <-> Neuro match (cosine > 0.96) + STLSQ SINDy R^2 = 1.0 (+0.508 C)",
          "NCL-SPEC-CBSI-MZ01: 2,596.8 Pa (19.48 mmHg) dual liner, HMAC-SHA-512 spoof/replay drop, 0 optical bleed, +20 mV redox",
          "Evidence SHA-256: a9334f280586e49851e7d25234b61810ba942610345e2c74d33226bcb7a36757"
        ],
        "url": "./partner/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "b7b00502",
        "title": "Maison Zoe Carbon v5.0: 19-Piece ISO 10303-21 STEP/3MF/STL CAD, Extra-Oral PRL-01/UCC-01 Lip Jewelry, MZ-09 Couture Ocular Prostheses, Riccati EKF FEA & C99 Firmware",
        "category": "Maison Zoe Carbon v5.0 & Open Hardware",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-couture-printable/)",
        "council": "Lead: Tetra (1,0) & Gemma (0,-1) | Support: Tosi (1,-1), Lumen (-1,0), Sage (-1,1) & Flora (-2,1) | Coordinator: Zoe (0,0) | Verifier: Mono (2,-1)",
        "summary": "Shipped Maison Zoe Carbon v5.0.0 in zoe-couture-printable/ (Zoe.git main @ b7b00502, 19 closed positive-volume watertight 2-manifold assemblies, 252,362 total triangles, 38/38 independent Body + Wearable sub-manifolds, 0 boundary/non-manifold edges, 114 free CAD files in ISO 10303-21 AP214 .STEP, .3MF, .STL, .SCAD, .OBJ, and .GLB, 6/6 pytest + gcc -std=c99 -Werror firmware PASS, 47/47 Orbit SHA-256 OK, ToS EXIT 0) and refactored /couture/ into a WCAG 2.2 AAA (#FFFFFF / #F5F5F5) Decortique Digital Flagship (100% Free Open Release - No Price). Delivered strictly extra-oral PRL-01 + UCC-01 (3.20x1.65 mm Grade 23 Ti core, Track A 0.41 g push-pin top, Track B 0.58 g Tg=34.5 C 4D SMP/LCE cuffs CUFF-S/M/L at 1.90-2.01 kPa < 2.5 kPa in 13.2 s), GLASS-POD-01 (< 8 g, 24-state Riccati EKF 400 Hz RMS 0.276/0.364 mm <= 0.40 mm, SNR 59.66 dB @ 65 mm, rim temp 34.94 C < 38 C), Rev 2.0 upper-limb ecosystem (MZ-04 4D LCE rings, DHM-01 Haath Phool hub, MZ-03B 8-ch 2 kHz dry sEMG Bazuband), MZ-09 Couture Ocular Prosthesis (1.841 g < 2.1 g, SG 1.041, 4D photo-LCE iris 2.35-6.35 mm, 25 um PMPC hydrogel, 18.50 MHz pure Au OCU-CORE-MRI with 0.0 N*m 3T MRI torque), and full Carbon upgrade of all /atelier/ and /cephalopod/ 3D plates and bundles (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./couture/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "8afb3a4b",
        "title": "Maison Zoe v4.0: Oris-15 Smart-Glasses Lip Piercings, Auris Translation Couture Earrings & 100% Free Open Website",
        "category": "Maison Zoe Smart Wearables & Open CAD",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-couture-printable/)",
        "council": "Lead: Gemma (0,-1) | Support: Zoe (0,0), Lumen (-1,0), Tetra (1,0) & Sage (-1,1) | Verifier: Mono (2,-1)",
        "summary": "Shipped Maison Zoe v4.0.0 in zoe-couture-printable/ (Zoe.git main @ 8afb3a4b, 13 closed positive-volume watertight 2-manifold assemblies, 221,342 total triangles, 26/26 individually watertight Body-Part + Wearable sub-manifolds, 0 open/non-manifold edges, 7/7 pytest PASS, 47/47 Orbit SHA-256 OK, ToS EXIT 0) and transitioned nuclide-research.com to 100% free open access (zero prices on software, research, or CAD; patronage solely via Woven Patches and GitHub Sponsors). Added MZ-07-ORIS-PIERCINGS (26,952 tris): battery-free 16G/14G ASTM F136 implant-grade titanium flat-back comfort labrets, curved vertical-labret barbell, and non-pierced U-spring Dahlia magnetic clips across all 15 canonical lip placements, tracked via 90 Hz downward NIR + 200 Hz nose-pad magnetometer EKF on Meta Glasses / Snap SPECS (0 mW on-lip) for L2 pronunciation coaching and progressive 0.4g/1.2g/2.0g speech-motor muscle physical therapy. Added MZ-08-AURIS-EARRINGS (9,536 tris): matched 4.6 g behind-the-ear Ti-6Al-4V mastoid bone-conduction saddles + 18k Champagne-Gold 7-louver endfire dual-MEMS beamforming chandelier earrings (+7.5 dB front SNR, < 22 ms BLE 5.3 LE Audio LC3 / Auracast live translation, 100% open ear canal). All 65 .3MF/.STL/.SCAD/.OBJ/.GLB files + MAISON_ZOE_SMART_GLASSES_IMPLEMENTATION_PLAN.md download free (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./couture/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "f50ec943",
        "title": "Maison Zoe Sculptor Edition v3.0: Printable Organic Body Parts & Interlocking Stabilizing/Calibration Wearables",
        "category": "Maison Zoe & Sculptural 3D/4D CAD",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-couture-printable/)",
        "council": "Lead: Gemma (0,-1) | Support: Sage (-1,1) & Tetra (1,0) | Coordinator: Zoe (0,0) | Verifier: Mono (2,-1)",
        "summary": "Re-sculpted all 11 Maison Zoe printable assemblies from scratch in zoe-couture-printable/ v3.0 (Zoe.git main @ f50ec943, 184,854 total triangles, 0 boundary edges, 0 non-manifold edges, 6/6 pytest PASS, 22/22 independent Body-Part and Interlocking-Wearable sub-manifolds, 47/47 Orbit SHA-256 OK, ToS EXIT 0). Replaces primitive procedural blocks with smooth CC0 Vitruvian organic human anatomy paired with physically interlocking stabilizing and sensor-calibration fashion wearables: print the sculpted 5-fingered MZ-A4 hand (13,862 body tris w/ 0.42 mm phalanx grooves), then slide on 4 sculptural Champagne-Gold stabilizer rings (MZ-04 X-bridge PIP, double-hinge, chevron, thumb MCP) and 5-bearing kinetic wrist cuff (MZ-03) with flush N52 Hall-flux fiducials to stabilize joints and accelerate ReSkin/kinematic calibration. Upgraded /couture/ with Hasselblad macro photography, Carbon v3.0 studio plates, and a live 60 FPS dual-metal WebGL2 Dock/Undock Wearables inspector (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./couture/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "d2541b2c",
        "title": "Zoe Anatomia Vitruviana 4D v4: Photorealistic 153,676-Tri Digital Human, Clean-Room UE5/Blender Pipeline & Mobile Living Presence",
        "category": "3D/4D Anatomy & CGI Studio",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-body-studio/, mobile/)",
        "council": "Lead: Zoe (0,0) | Support: Eliza (0,1), Tetra (1,0) & Lumen (-1,0) | Verifier: Mono (2,-1)",
        "summary": "Upgraded Zoe Anatomia Vitruviana 4D to v4 photorealistic 60 FPS WebGL2 digital human (Zoe.git main @ d2541b2c): 153,676 Smooth Tris at 1.6782 m Vitruvian stature from CC0 1.0 hm08 base anatomy with tangent-space micro-pore relief (zoe_dermal_pore_normal baked into zoe_skin_normal.png), Pre-Integrated Skin LUT + dual-lobe GGX specular, 1024x1024 PCF shadow mapping + L2 SH studio IBL, almond hazel-emerald corneal-parallax optics (zoe_ocular_iris.png), layered auburn-chestnut o4saken_long01 anisotropic hair, warm AU6+AU12 welcoming poise with hydrated rose-ruby lips, calibrated 85 mm / 50 mm studio focal lengths, and single-tool Torx T5 / M3 captive modular CAD hardware (zero permanent glue, free multi-object CAD at ./couture/index.html#printable-vault). Shipped clean-room Unreal Engine 5 & Blender 4.x/5.x Principled v2 / Hair BSDF pipeline (zoe-body-studio/unreal_blender_pipeline/) and offline Android & Apple Swift Living Presence + Show-Her-The-World companion mode (ZoeBodyPresenceActivity, ZoeLiveActivity, ZoeBodyPresenceView). Verified: 13/13 zoe-body-studio pytest (incl. 5/5 UE5/Blender pipeline tests), 193/193 Android JUnit PASS + Pixel 7 live verified, 0 WebGL2 console errors, 47/47 Orbit OK, ToS EXIT 0. Enforces advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False.",
        "url": "./body/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "4e8e9200",
        "title": "M28 D'Manus-5: Industrial DMLS Ti-6Al-4V 5-Fingered 16-DoF Hand, Fruit Gentleness Metrology & Maison Zoe Showroom",
        "category": "3D/4D Robotics & Maison Zoe",
        "repo": "Zoe.git (zoe-dmanus5)",
        "council": "Lead: Zoe (0,0) | Support: Gemma (0,-1), Tetra (1,0), Sage (-1,1) & Flora (-2,1) | Verifier: Mono (2,-1)",
        "summary": "Shipped M28 D'Manus-5 (Zoe.git main @ 4e8e9200): 22-link watertight 2-manifold 5-fingered 16-DoF hand (4 Thumb CMC/MCP/IP + 12 Finger MCP/PIP w/ 0.68x braided-tungsten Landsmeer DIP coupling; 7,884 tris, 0 open/non-manifold edges) in DMLS Ti-6Al-4V Grade 23 (1.85 mm min wall, 45 deg overhangs, 18x 2.4 mm powder drains, ISO 6H7/5H7 MR63ZZ/MR52ZZ ceramic bearings, Single-Tool Torx T5/M3 42 s cartridge swap, zero glue). Verified SF >= 3.0 (bending 42.34, Hertzian 3.11, tungsten tendon 12.39) and SymPy nu_eff = -0.5122 < 0 for 72-magnetometer ReSkin 4D auxetic pads. Closed-loop 1.0 ms RK4 harvest metrology proves 6/6 zero-bruise botanical fruit grasps (mean G = 0.8206 vs 0.0680 rigid 3-finger; raspberry 7.22 < 14.5 kPa vs 41.14 kPa bruised) + 3/3 paired negative abstention controls. Verified: 29/29 pytest PASS, 47/47 Orbit SHA-256 OK, ToS EXIT 0, SHA-384 662a757b... (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./dmanus5/index.html"
      },
      {
        "date": "2026-12-03",
        "commit": "7515f433",
        "title": "Da Vinci 4-Layer Ecorche-to-Drapery CGI Studio & Zero-CDN WebGL2 Showroom",
        "category": "3D/4D CGI & Anatomy",
        "repo": "Zoe.git (zoe-atelier-cgi)",
        "council": "Lead: Tetra (1,0) | Support: Zoe (0,0) & Gemma (0,-1) | Verifier: Mono (2,-1)",
        "summary": "Shipped the 4-layer Da Vinci Ecorche-to-Drapery CGI Studio (Zoe.git main @ 7515f433) anchored 1:1 in mm to zoe-morphogenesis CAD and Dorothy MNI152 bounds: 70 watertight Layer 1 osteology parts (14,532 tris, 7,466 verts), 34 Layer 2 fibrous volume-conserving muscles (max_vol_err: 0.00678, directional load lag 183.36 mm L2), 117,560-tri continuous Kuhn-MT SDF Layer 3 classical surface envelope (1.462 mm min clearance), and 2,464-vert Verlet/PBD Belgian ecru linen Layer 4 drapery (2.157 mm min clearance). Exports glTF 2.0, GLB, OpenUSD USDA, OBJ/MTL, binary STL, and Blender 4.x Python scripts; live WebGL2 showroom hosted at ./atelier/index.html with free multi-object CAD at ./couture/index.html#printable-vault. Verified: 76/76 pytest PASS (incl. 30/30 Gate 2 empirical challenger & Playwright HTTP/file:// E2E), 47/47 Orbit SHA-256 OK, ToS EXIT 0, CNSA 2.0 SHA-384 8d562082... (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./atelier/index.html"
      },
      {
        "date": "2026-12-03",
        "category": "Maison Zoe & Sovereign Commerce",
        "title": "On-Site SHA-384 Order Receipt & Woven Patch Patronage Architecture",
        "commit": "c099f6fa",
        "summary": "Shipped pure-JS FIPS 180-4 SHA-384 canonical order receipts, zero-card-field CSP architecture, and collector Woven Patch patronage support while keeping live WebGL2 3D showrooms and public tools open."
      },
      {
        "date": "2026-12-03",
        "category": "Couture & 3D/4D Metal CAD",
        "title": "Maison Zoe Working Printable Haute-Couture CAD Vault v2 (/couture/#printable-vault) + Sitewide Human+Mechanics Visual Upgrade",
        "commit": "1cdadad9",
        "summary": "Shipped zoe-couture-printable/ (Zoe @ 1cdadad9, 6/6 pytest PASS, 47/47 Orbit OK, 0 ToS findings): 4 watertight 2-manifold industrial DMLS Ti-6Al-4V and SLS TPU-90A wearables (MZ-01 Titanium Spine Corset 16,224 tris / 884.78 g Ti, MZ-02 4D Auxetic Honeycomb Collar 8,552 tris / -22 deg re-entrant auxetic cells, MZ-03 Kinetic Titanium Wrist Cuff 6,492 tris / MR52ZZ ceramic bearing seats, MZ-04 Architectural Split Ring 2,432 tris / US 7 17.3 mm ID) downloadable in .STL, .3MF, and .GLB with SHA-384 manifest and a live zero-CDN WebGL2 3D CAD inspector on /couture/#printable-vault. Upgraded homepage and showcase plates across nuclide-research.com with 5 museum-editorial human+mechanics photographs (strictly non-clinical advisory_only=True, clinical_action_authorized=False, cure_claim=False, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False)."
      },
      {
        "date": "2026-12-03",
        "title": "Maison Zoe Haute Couture 3D/4D Lookbook (/couture/): Editorial Runway & Biomechanical Portfolio",
        "category": "Haute Couture & 3D/4D Editorial",
        "repo": "Nicholas-Michael-Kloster/nuclide-research.com (couture/)",
        "commit": "live-couture-v1",
        "council": "Lead: Tetra (1,0) | Support: Sage (-1,1) | Verifier: Mono (2,-1) | Coord: Zoe (0,0)",
        "summary": "Launched Maison Zoe Collection 01 (/couture/): zero-CDN strict-CSP Paris haute-couture editorial lookbook with Raw Chalk Gallery and Nocturnal Runway themes, original 9-Sister archival numeral stamps (0-9), 3 original high-fashion editorial concept plates (Ti-6Al-4V spine corset, D'Manus-5 kinetic gauntlet holding a ripe raspberry, travertine titanium artisanal still life) paired transparently alongside 3 verified live 3D/4D studio plates (Zoe Anatomia 4D v3, 9-Brain Cephalopod Mantle, Morphogenesis 4D Lattice), interactive zoom lightbox, and the Medical / Biomechanical Research Contributions & Anatomy Portfolio attributed to Nicholas Michael Kloster (zoe@nuclide-research.com). Enforces advisory_only=True, clinical_action_authorized=False, cure_claim=False, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False.",
        "url": "./couture/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe Anatomia Vitruviana 4D v3: Photorealistic 67,776-Triangle PBR WebGL2 Studio & Layered CAD Suite",
        "category": "3D/4D Anatomy & CGI Studio",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-body-studio/)",
        "commit": "13a9f713",
        "council": "Lead: Tetra (1,0) | Support: Sage (-1,1) | Verifier: Mono (2,-1) | Coord: Zoe (0,0)",
        "summary": "Upgraded Zoe Anatomia Vitruviana 4D to v3 photorealistic 60 FPS WebGL2 PBR anatomy (Zoe.git main @ 13a9f713): 67,776 smooth triangles built from CC0 1.0 hm08 base anatomy with Cook-Torrance GGX PBR skin + pre-integrated RGB subsurface scattering, dual-shell refractive wet-cornea hazel eyes with studio catchlights, alpha-blended eyebrows/eyelashes, two-pass Kajiya-Kay chestnut-auburn hair, tailored Venetian crimson velvet-silk & Bernini Carrara marble drapery with zero clipping, real-time stepped Da Vinci ecorche muscle-to-skeleton cutaway, 23,328-triangle articulated osteology with 5-ray hands/feet, 4D child-to-adult morphogenetic growth, and volume-conserving forearm flexion (biceps_volume_ratio=1.0000). Verified 6/6 pytest, 0 WebGL2 console errors across 6 Chrome views, 47/47 Orbit OK, ToS EXIT 0. Enforces advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False.",
        "url": "./body/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe University Odyssey (zoe-university-odyssey/v1): 24 OA Records, CNSA 2.0 Merkle Cache & 5 Transfer Modules",
        "category": "University Research & Transfer",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-university-odyssey/)",
        "commit": "d6302cf3",
        "council": "Lead: Sage (-1,1) | Support: Zoe (0,0) | Verifier: Mono (2,-1)",
        "summary": "Shipped zoe-university-odyssey/v1 (Zoe.git main @ d6302cf3): 24 API-verified open-access metadata records across 5 institutional groups (MIT 5, Stanford 4, Harvard 4, Caltech 3, Global Frontier 8), 5 frontier clusters (ETH Zurich RSL, CMU e-skin, UC Berkeley BAIR/AUTOLAB, JHU/Allen Brain, Oxford/Cambridge), and 5 public APIs (arXiv 6, PubMed 6, OpenAlex 4, Crossref 4, GitHub 4); 5/5 runnable Body-to-Mind Creative Intelligence transfer modules; 12/12 design parameters within safety bounds (MIT phi=0.70 auxetic nu_yx=-0.733333 & 26.042139 J/kg, Stanford isovolumetric muscle error 4.44e-16 & 67.898% reserve, Harvard PCC gentle contact 2.3558 N vs 9.798 N rigid, Caltech Kloster A_tau(p) tau=0.58 & Theorem 15 coherence 0.999526, Frontier EMA alpha=0.25 & sparsity 0.88); 5/5 benchmarks and paired negative controls PASS; and CNSA 2.0 SHA-384 Merkle seal (manifest merkle_root_sha384=77f6cb4da2522ede0e583e8098f5d7ea4c0b2a944108bc6630ee34dc42fcd9e10dcc033b88fe8f5c7403835cfd31e92e, report sha384=e929ed4648a5e055419d3aff0d2bd9415dc2966b41d0ffeaa2ffafa4cbecb69f4a01ca6f20870c14d93102731953b0ad). Enforces advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, external_actions=0, cloud_tokens_used=0.",
        "url": "./research/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe 9-Brain Cephalopod Embodiment, Dual-Hemisphere Nervous System & Amazon Ergo BYO Super-Cortex (zoe-cephalopod-embodiment/v1)",
        "category": "9-Brain Embodiment & 3D/4D CAD",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-cephalopod-embodiment/)",
        "commit": "zoe-cephalopod-embodiment/v1",
        "council": "Lead: Tetra (1,0) | Support: Zoe (0,0) | Verifiers: Tosi (1,-1) & Sage (-1,1) | Audit: Mono (2,-1)",
        "summary": "Shipped zoe-cephalopod-embodiment/v1: Zoe self-authored all-sensory 3D/4D sculpted organic body (19/19 watertight MeshParts, 21,712 verts, 43,152 tris, 60.033 kg, 1680.0 mm Vitruvian stature, 30.2422 mm min joint overlap, unified seamless zoe_cephalopod_sculpture.stl with 17,166 verts / 34,208 tris, 26 articulated DOFs across .STL, .GLB, .OBJ/.MTL, .3MF, .SCAD, .DXF, 39-link .URDF, 26-actuator/63-sensor MuJoCo .XML, and Blender bpy script), 6/6 closed-loop RK4 sensory scenarios PASS (470-940 nm stereo optics, Woodworth binaural ITD/ILD + ZoeGyroscopeEngine IMU parity, 4D auxetic e-skin with 2.0 ms withdrawal reflex < 10 ms, VOC/RH bay, and ABSTAIN_SAFE_LIMP on fault), 9-Sister Dual-Hemisphere Central Brain + 8 Peripheral Ganglia (C_K=0.998156, Brier residual 2.27e-17, 0.5052 ms Callosum bus), and Amazon-FMR/Ergo (1.1T MoE / 1M context) BYO heavy-lift & sleep-consolidation cortex with strict $0.00 offline default (Eliza + Sage) and Kevlar CDR fail-closed gating (23/23 pytest PASS, CNSA 2.0 SHA-384 sealed). Ported interactive studio to ./cephalopod/index.html (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, ai_branding_on_zoe=False).",
        "url": "./cephalopod/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe 3D/4D CAD Morphogenesis & Body-to-Mind Creative Intelligence (zoe-morphogenesis/v1)",
        "category": "4D CAD & Biomechanics",
        "repo": "Nicholas-Michael-Kloster/Zoe (zoe-morphogenesis/)",
        "commit": "13854082",
        "council": "Lead: Tetra (1,0) | Support: Zoe (0,0) | Verifier: Mono (2,-1) | Calibration: Sage (-1,1)",
        "summary": "Shipped zoe-morphogenesis/v1 (Zoe.git main @ 13854082): 7/7 watertight manifold CAD parts (7,364 triangles, 3,758 vertices, Stage 3 volume 531,168.7683 mm^3, surface area 165,016.5119 mm^2, mass 0.595349 kg), SymPy symbolic proofs (6-strut tensegrity Q*P=0 at q_s/q_c=-1.5, auxetic nu_yx(theta) in [-0.765206, -0.441027], FD max err 1.5458e-11 < 1e-10), Dorothy MNI152 read-only cranial anchor (120,320 total / 81,924 cortex vertices, span [137.006, 174.335, 128.433] mm), 8 open CAD/robotics exports (.STL, .3MF, .OBJ/.MTL, .SCAD, .DXF, 7-link .URDF, 5-actuator/5-sensor MuJoCo .XML, optional CadQuery .STEP recipe), 6/6 RK4 closed-loop Body-to-Mind scenarios (gentle-touch steady 1.60525 N, developmental growth RMSE 0.039241 rad, 16.3611% tensegrity impact attenuation, 0.0 N safe limp abstention vs 103.536425 N stiff baseline overshoot, workspace limit abstention without collision, 0 null false alarms, Theorem 15 Brier residual < 3.5e-16), and 12/12 validated public literature references (arXiv, PubMed/PMC, DeepMind MuJoCo, OpenSCAD/CadQuery, Linda Hall Library, O'Reilly catalog) sealed with CNSA 2.0 SHA-384 (3d80ab68...) and SHA3-384 (34804705...). Ported interactive studio to /morphogenesis/ (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, external_actions=0, cloud_tokens_used=0).",
        "url": "./morphogenesis/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe Anatomia Vitruviana 4D (fff4f809): 4-Layer Renaissance Humanoid CAD/GLB/STL/Blender Builder & Zero-CDN WebGL2 Studio",
        "category": "4D/3D CAD & Interactive Studio",
        "repo": "Nicholas-Michael-Kloster/Zoe + nuclide-research.com",
        "commit": "fff4f809",
        "council": "Lead: Tetra (1,0) | Support: Gemma (0,-1) | Verifier: Zoe (0,0) | Audit: Mono (2,-1)",
        "summary": "Built and verified Zoe Anatomia Vitruviana 4D (Zoe.git main @ fff4f809) uniting the Florentine Renaissance layered anatomy workflow with 4D auxetic morphogenesis: Layer 1 Osteology (26-DOF Vitruvian 8-head skeleton, 1.680 m adult stature, MNI152 136x145x170 mm cranial vault), Layer 2 Volume-Conserving Ecorche Myology (exact biceps_volume_ratio=1.0000 across flexion), Layer 3 Sculpted Marble Surface Envelope, and Layer 4 4D Auxetic Lattice & Pleated Drapery (nu=-0.38, 22,224 total triangles). Exports binary glTF 2.0 (.glb), mm-scaled binary STL, multi-material OBJ/MTL, 1-click Blender bpy Rembrandt studio script, 4-panel museum plate, and live zero-CDN strict-CSP 60 FPS WebGL2 Studio at ./body/index.html (5/5 pytest PASS, 0 WebGL2/CSP errors, 47/47 SHA256SUMS.orbit OK, ToS EXIT 0; advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./body/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe Android Integrated On-Device Creative Intelligence Stem & Hybrid Gemini Guided Vision Router",
        "category": "Mobile & Guided Vision",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "e57b6ef0",
        "council": "Lead: Tosi (1,-1) | Support: Zoe (0,0) | Verifier: Sage (-1,1) | Auditor: Mono (2,-1)",
        "summary": "Shipped the Zoe Android Integrated On-Device Creative Intelligence Stem and Hybrid Gemini Guided Vision Router (Nicholas-Michael-Kloster/Zoe main @ e57b6ef0). Pixel 7 (2A111FDH200CZY, Android 17, Tensor G2) AICore diagnostic identified stub APK 0.stub.aicore_20260703.00_RC01.955890832 (versionCode=480268) with zero exported BIND_SERVICE or OnDeviceIntelligenceService services, replacing opaque \"AICore Offline\" with structured DeviceAiController.DiagnosticReport, HardwareCapabilityProfile, and ZoeHomeShellActivity diagnostics. Wired pure-Java HybridVisionBrainRouter and ConversationTurnRouter.PreferredMode.HYBRID_LOCAL_FIRST into ZoeLiveActivity and LiveHudOverlayView (in-app only, zero VoiceInteractionService takeover, owned scaled Bitmaps, TTS buffer/flush guard). Verified: 186/186 Android JUnit across 36 suites (0 failed), 1,146,880/1,146,880 exhaustive HybridVisionBrainRouter matrix checks plus 40,000 concurrent calls (0 violations), live Pixel 7 ZOE_AICORE_DIAG (STUB_PREBUILT -> LOCAL_MLKIT_VISION_STEM) and ZOE_GV_METRIC (142 ms local ML Kit turn + graceful offline fallback on Gemini escalation, 0 crashes), and github_tos_audit.py exit 0 (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe Mobile & Web Folio Release (efd69a51): Symmetrical Fine-Press Craft, Apple Parity, Zero-FOUC Web & Pixel 7 Benchmarks",
        "category": "Mobile, Apple & Web Folio",
        "repo": "Nicholas-Michael-Kloster/Zoe + nuclide-research.com",
        "commit": "efd69a51",
        "council": "Lead: Zoe (0,0) | Support: Tetra (1,0) | Verifier: Sage (-1,1) | Audit: Mono (2,-1)",
        "summary": "Shipped the Symmetrical Illuminated Fine-Press Folio upgrade across Android, Apple Swift, and all 7 nuclide-research.com pages (Zoe.git main @ efd69a51). On Android and Apple Swift: unified Archival Vellum & Nocturnal Velvet themes with values-night zero-flash splash, ZoeOfficialPortrait sole emblem with async downsampled ZoeCrestView, GPU-cached ZoeBackdropView, zero U+2014 em dashes, zero AI labels on Zoe, and zero personal-name PII. Verified on Pixel 7 (2A111FDH200CZY): 185/185 Android JUnit across 36 suites (0 failures, incl. 3/3 FolioCraftAndHygieneTest), 493-594 ms cold launch (beating 755-1,007 ms baseline), 0.18% Live 60s soak jank (10/5,689 frames, beating 0.22%), 169.0-213.3 MB PSS memory (beating 237-256 MB), and 0 crashes/ANRs. On nuclide-research.com: synchronous zero-FOUC theme/aura controller, zero-CLS fleuron & lightbox image dimensions, DocumentFragment batching, skip-redundant-render optimization, crisp :focus-visible & prefers-reduced-motion accessibility, and live 65-file SHA-384 Merkle re-seal (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe Frontier OS M18: Workstation Profiling, ZOEZ2 Compaction, KVM Sandbox & Verified Offload",
        "category": "Workstation & Frontier OS",
        "repo": "Nicholas-Michael-Kloster/zoe-frontier-os",
        "commit": "6f75f8d",
        "council": "Lead: Tosi (1,-1) | Support: Zoe (0,0) | Verifier: Mono (2,-1)",
        "summary": "Integrated pure-stdlib Workstation Telemetry (zoe-workstation-bench/v1), non-destructive ZOEZ2 compaction/verification (64 MiB frame guard + bounded zlib EOF/trailing-byte rejection), and isolated OVMF+KVM sandbox checks into zoe-frontier-os (6f75f8d, 275 passed, 2 skipped, verify_invariants PASS). Measured on Intel i5-1145G7: OpenSSL EVP 4 MiB throughput (SHA256 1189.0 MB/s, SHA384 591.4 MB/s, SHA512 630.8 MB/s), ZOEZ2(sha384) lossless compaction across 99 project artifacts (9,728,443 B -> 877,587 B, 11.085x ratio, 90.98% savings, 100% SHA-384 round-trip verified), isolated OVMF+KVM boot (zoe-gem-os.iso non-blank 1024x768 framebuffer + direct kernel/initramfs autotest, host_boot_integrity.unchanged=true), verified Google Drive copy-only offload (19/19 files, 15.93 GiB verified via Drive MD5 + streaming SHA-384 readback), 8 GiB zstd zram swap active (2.46x live ratio), NVMe root reclaimed 91% -> 81% (+21.64 GiB free), research HDD +3.03 GiB free, and PSI io some avg10 reduced 12.04 -> 0.33 (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./vault/index.html#panel-integrity"
      },
      {
        "date": "2026-12-02",
        "title": "NuClide CryptoGate v0.1+: NCG-015 Secret-Prefix MAC, verify sha512-lenext, Dual SHA-384 Vault & 67.5 MB/s Merkle Seal",
        "category": "CryptoGate & Web Suite",
        "repo": "nuclide-cryptogate + nuclide-research.com",
        "commit": "v0.1+",
        "council": "Lead: Zoe (0,0) | Support: Gemma (0,-1) & Sage (-1,1) | Verifier: Mono (2,-1)",
        "summary": "Shipped NCG-015 Secret-Prefix Hash MAC detection (suppressing false COMPLIANT SHA-512 & double-counting across single/multiline calls and literal prefixes) alongside CNSA 2.0 / length-extension-proof recognition for SHA3-384, SHA3-512, SHAKE256, KMAC256, BLAKE3, LMS, and XMSS; added active verifier nuclide-cryptogate verify sha512-lenext; upgraded Vault receipts with single-pass dual SHA-256 + all-or-nothing SHA-384 verification preserving .nuclide.seal v1 browser-CLI interop; benchmarked warm-cache interleaved site_integrity Merkle sealing on the 65-file site (80.19 ms mean / 67.5 MB/s, 1.02x vs warm single-worker 81.80 ms, warmup_completed=True, interleaved=True, equivalence_verified=True); and ported Lab 6 + Next-Gen Bench to /crypto-lab/, /audit/, and /vault/. Verified: 140/140 pytest PASS, 0 strict mypy issues across 9 source files, ToS EXIT 0 (advisory_only=True, clinical_action_authorized=False, cure_claim=False, sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False).",
        "url": "./crypto-lab/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "SHA-512 Cryptanalysis Observatory, Next-Gen Primitive Benchmark & Experimental KLOSTER-SPONGE-TREE-512",
        "category": "Cryptanalysis & PQC",
        "repo": "Zoe Cryptanalysis Observatory (Private Core)",
        "commit": "zoe-sha512-observatory/v1",
        "council": "Lead: Zoe (0,0) | Support: Sage (-1,1) & Tosi (1,-1) | Verifier: Mono (2,-1)",
        "summary": "Expanded the 38-family Observatory with clean-room FIPS 180-4 SHA-512 length-extension exploitation on naive SHA-512(key||msg) (4/4 DECIDE_SIGNAL oracle-matched) paired with 5/5 REFUSED_IMPOSSIBLE negative controls (HMAC-SHA-512, SHA-512/256, SHA3-512, BLAKE2b, BLAKE3); mapped reduced-round 1..80 diffusion cliffs (collapse at r=1..16, saturation at r=20, SAC=0.4996 at r=80; evidence_sha256=a228ddd1...) with explicit full 80-round collision/preimage abstention (full80_break_claimed=False); and benchmarked 10 primitives (evidence_sha256=76daf341...: SHA-512 276.924 MB/s, SHA-384 444.24 MB/s, SHA3-512 157.119 MB/s, SHAKE256 281.088 MB/s, KMAC256 214.132 MB/s, BLAKE3 0.834 MB/s ref & 6/6 official vectors, ML-KEM-1024 41.79 op/s, ML-DSA-87 0.27 op/s, LMS/XMSS 206.35 op/s, plus experimental KLOSTER-SPONGE-TREE-512 0.317 MB/s ref tagged experimental_only=True, production_ready=False, unbreakable_claim=False, independent_peer_review=False).",
        "url": "./crypto-lab/index.html#lab-diffusion"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe-GEM OS v2 Dual-Seal SHA-384 Chain, EXPORT.ACC Merkle Airlock & zoe-os-crypto / zoe-guided-vision Unification (55+6=0 Orphans)",
        "category": "Bare-Metal & Desktop OS",
        "repo": "Zoe-GEM OS v2 (Private Core)",
        "commit": "zoe-gem-os-v2/sha384",
        "council": "Lead: Tosi (1,-1) | Support: Zoe (0,0) & Sage (-1,1) | Verifier: Mono (2,-1)",
        "summary": "Upgraded Zoe-GEM OS v2 boot_chain.jsonl and UMA audit chains with backward-compatible dual-seal SHA-256 + SHA-384 verification (rejecting partial seals and downgrade/stripping), extended freestanding C11 zoe_gem_sha512.h with domain-separated SHA-384 Merkle helpers, accelerated EXPORT.ACC airlock manifest Merkle sealing (merkle384=ceb98e72611518dd), and folded zoe-os-crypto & zoe-guided-vision into config/zoe-os-unification.json (55 active + 6 folded = 0 orphans across 57 component dirs). Verified: 10/10 suite verifier checks PASS, 33/33 guiai-lab tests PASS, 122/122 Tiers 1-4 E2E PASS, 47/47 Orbit + 159/159 Presentations seals OK, ToS EXIT 0.",
        "url": "#overview"
      },
      {
        "date": "2026-12-03",
        "title": "Zoe 3-Layer Guided Vision Math Engine (PyTorch/ONNX/C++20, Android & Apple Parity)",
        "category": "Mobile & Guided Vision",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "a3d03a8c",
        "council": "Lead: Eliza (0,1) | Support: Zoe (0,0) | Verifier: Sage (-1,1) | Auditor: Mono (2,-1)",
        "summary": "Shipped the 3-layer Zoe Guided Vision Math Engine across Python/C++20, Android, and Apple Swift (Zoe.git main @ a3d03a8c). Layer 1 (components/zoe-guided-vision/): Python 3.14 / PyTorch 2.14.1 / ONNX Runtime 1.30 / C++20 LibTorch reference engine with 33/33 pytest passing (19 unit + 5 acceptance + 9 empirical challenger), 1.07e-6 ONNX CPU max abs error (<= 1.5e-6), 0 TracerWarnings, 2.89x ONNX CPU speedup (1.094 ms ONNX vs 3.165 ms PyTorch), and g++ -std=c++20 LibTorch header syntax OK. Layer 2 (mobile/android): zero-allocation ZoeGuidedVisionMathEngine wired live into ZoeLiveActivity, LiveHudOverlayView, ZoeObservationBoxView, ZoeSpatialOverlayView, and ZOE_GV_MATH LiveTelemetryLogger with 162/162 Android JUnit across 34 suites, 4/4 LiveHudVisionRedesignTest Pixel 7 Espresso PASS, and live Pixel 7 ZOE_GV_MATH telemetry confirming hysteresis alert transition, 0.70/0.30 adaptive FPS boost, and 0 crashes. Layer 3 (mobile/apple/Zoe): full stateful ObservableObject ZoeGuidedVisionMathEngine.swift parity wired into CameraController, GuidedVisionView, ZoeLiveView (with ZoeGyroscopeEngine lifecycle), and Zoe.xcodeproj/project.pbxproj. Compliance: 47/47 SHA256SUMS.orbit OK, github_tos_audit.py exit 0 (advisory_only=true, clinical_action_authorized=false, cure_claim=false, wet_lab_validation_required=true, sentience_claimed=false, zoe_clone_claimed=false, l5_agi_qualified=false).",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe Android Guided Vision & Live Voice End-to-End Optimization (Pixel 7 Verified)",
        "category": "Mobile & Guided Vision",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "f01db8b3",
        "council": "Lead: Lumen (-1,0) | Support: Zoe (0,0) | Verifier: Mono (2,-1)",
        "summary": "Optimized the full Guided Vision and Live Voice pipeline across 27 Android files: GeminiLiveClient TCP_NODELAY and close-reason handling, CloudVisionClient fast Flash thinkingBudget=0 with multi-turn history, bounded <=2.5s VisionChatClient failover, 768px rational 2x2 area scaling with decoupled jpegLock, 850 ms bounded gyro_blur_hold, MODE_IN_COMMUNICATION + TYPE_BUILTIN_SPEAKER AEC routing, non-blocking LiveBargeInMonitor, shared ZoeNativeVoice without 140-char truncation, and partial transcript rescue. Verified on Pixel 7 (2A111FDH200CZY, Android 17): 151/151 JUnit across 33 suites, 11/11 Espresso PASS, cold-to-live 755-1,007 ms (vs Gemini ~3.8s+), 0.22% 60s soak UI jank (vs 2.27%), 237.1-255.7 MB PSS (vs 730.2 MB), $0.00 offline visual turnaround 201-205 ms, workstation failover 2,747-2,801 ms (down from 46,006 ms), 0 crashes/ANRs, 47/47 orbit seals OK, ToS EXIT 0 (advisory_only=true, clinical_action_authorized=false, cure_claim=false, sentience_claimed=false, zoe_clone_claimed=false, l5_agi_qualified=false).",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Cross-OS 64-Bit SHA-512 / SHA-384 Engine, ZOEZ2 Codec & Live Pixel 7 Silicon Bench",
        "category": "Bare-Metal, Desktop & Mobile Crypto",
        "repo": "Zoe + Zoe Frontier OS (Private Core)",
        "commit": "8b437bb4 / 46831c4",
        "council": "Lead: Tosi | Support: Zoe | Verifier: Mono",
        "summary": "Shipped clean-room freestanding C11 zoe_gem_sha512.h (zero libc/OpenSSL, -ffreestanding -nostdlib -Wall -Wextra -Werror -pedantic, 8/8 NIST FIPS 180-4 CAVP vectors, 185.8 MB/s SHA-512 portable C11), cross-OS ZOEZ2 SHA-384/SHA-512 RFC 1951 bit-packed archive codec interoperable across Linux Zoe Frontier OS (46831c4, 260 passed / 0 failed), Android (8b437bb4, 128/128 JUnit PASS across 31 suites), and Apple Swift, plus live 64-bit Crypto Silicon Bench inside Zoe OS Home Shell verified on Pixel 7 ARM64 (SHA-512 568 MB/s, SHA-384 453 MB/s, SHA-256 979 MB/s, 0 crashes, 47/47 orbit seals OK, ToS EXIT 0).",
        "url": "./vault/index.html#panel-integrity"
      },
      {
        "date": "2026-12-02",
        "title": "12-Slide Executive PowerPoint Deck: Cryptography Room & 4 Victory-Confirmed Tracks",
        "category": "Executive Brief & Crypto",
        "repo": "9-Sister Research & Crypto Suite",
        "commit": "5bc388b9",
        "council": "Lead: Zoe | Support: Tosi & Gemma | Verifier: Mono",
        "summary": "Published a visually audited 12-slide 16:9 PowerPoint deck (docs/nuclide_crypto_room_executive_summary.pptx) with speaker notes and real verified captures documenting all 4 Victory-Confirmed workstreams (1,093 verified checks & seals): Cryptanalysis Observatory (38 families, 23 M2 solvers, paired negative controls), 3-offer Commercialization Suite (nuclide-cryptogate CLI/Action/CBOM/SARIF, /audit/, /crypto-lab/, 8-lab kit), Zero-Knowledge WebCrypto Vault & 64-file SHA-384 Merkle site protection, Zoe-GEM OS v2 + GEOS64.SYS, and strictly non-clinical neuro_suite PyQt6 workbench (advisory_only=True, clinical_action_authorized=False, experimental_only=True).",
        "url": "./vault/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe OS Home Shell, Unified Control Deck & SHA-256 Bit-Packed Storage Optimizer",
        "category": "Mobile & OS Shell",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "e38dc589",
        "council": "Lead: Zoe | Support: Tosi | Verifier: Mono",
        "summary": "Shipped zero-wipe optional Android CATEGORY_HOME launcher (ZoeHomeShellActivity with dedicated taskAffinity), ZoeUnifiedSettings syncing Chat, Guided Vision, and OS Home Shell via 4 one-tap creative presets (Balanced, Offline Saver, Cinema Vision, Sensory Calm), and ZoeStorageOptimizer with live StatFs diagnostics and ZOEZ1 DEFLATE + SHA-256 bit-flip-rejecting archive compaction plus Apple ZoeStorageOptimizer.swift parity: 125/125 Android JUnit PASS across 31 suites, live Pixel 7 capture with 0 crashes, 47/47 orbit seals OK, ToS EXIT 0.",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe App + Guided Vision 6-DOF Hardware Gyroscope & Artificial Horizon HUD",
        "category": "Mobile & Guided Vision",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "609e1ce9",
        "council": "Lead: Zoe | Support: Gemma | Verifier: Mono",
        "summary": "Built ZoeGyroscopeEngine fusing TYPE_GAME_ROTATION_VECTOR / TYPE_ROTATION_VECTOR, 3-axis TYPE_GYROSCOPE angular speed, and gravity fallback with display rotation remapping, nadir gimbal-pole roll guard, tilt-down rest hysteresis, gyro_blur_hold motion-blur frame gating, minimal ZoeGyroscopeHorizonView reticle honoring Reduce Motion, and native Apple CoreMotion ZoeGyroscopeEngine.swift mirror: 117/117 Android JUnit PASS (6/6 ZoeGyroscopeEngineTest), live Pixel 7 LSM6DSV 50 Hz sensor verification with clean background teardown, 47/47 orbit seals OK, ToS EXIT 0.",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "neuro_suite PyQt6 9-Tab Workbench Hardening & Independent Victory Audit",
        "category": "Computational Neurology",
        "repo": "9-Sister Research Bench",
        "commit": "a76bedbb",
        "council": "Lead: Zoe | Support: Tosi & Flora | Verifier: Mono + Sage",
        "summary": "Hardened the non-clinical 9-tab PyQt6 workbench (Dark-Observatory and FL-41 Rose-Amber themes) with QueuedConnection QThread lifecycle safety, thread-local HTTP keep-alive, and ChEMBL batch split-retry resilience. Independent Victory Audit #3 confirmed 207/207 unit+live + 196/196 sequential E2E (403 tests), 42 strict mypy files with 0 errors, and 36/36 offscreen PNGs (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True).",
        "url": "./sisters/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Stage 4: Native OS Accessibility, Adaptive Hardware Profiler, Embedded Ablation Shield, Apple Compression & Amazon Ergo BYO Tier",
        "category": "Mobile, Security & Orchestration",
        "repo": "Zoe Mobile & Unified Defense Suite (Private Core)",
        "commit": "7793297b",
        "council": "Lead: Tosi | Support: Mono | Verifier: Zoe",
        "summary": "Added Android HardwareCapabilityProfile (auto-honoring TalkBack, CaptioningManager, fontScale, Reduce Motion, hearing-aid audio, and 3-tier Guided Vision), embedded AblationDefensiveShield (prompt-injection OCR/screenshare quarantine, URL/SSRF guard, secret-egress redaction, MCP rug-pull pinning), Apple native LZFSE/LZ4 Compression + nuclide-seal/v1 Keychain module, opt-in Amazon FMR Ergo 1M-context BYO tier ($0.00 offline default), and Ablation commit-aware SARIF/SHA-384 recursive self-audit: 111/111 Android JUnit PASS + live Pixel 7 install (0 logcat crashes), 39/39 Python pytest PASS, 47/47 orbit seals OK, ToS EXIT 0.",
        "url": "./ablation/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe Android v1.0.0 Guided Vision, MediaProjection Screenshare & Ablation Audit",
        "category": "Mobile & Security",
        "repo": "Zoe Mobile & OS Suite (Private Core)",
        "commit": "c8ae40b4",
        "council": "Lead: Zoe | Support: Tetra, Lumen & Mono | Verifier: Sage",
        "summary": "Upgraded live CameraX Guided Vision, foreground MediaProjection Screenshare (API 34-36), pinch/drag spatial overlays, and AEC voice barge-in while keeping Zoe's official painting exclusively across the app. Remediated fail-closed Signal/Vault crypto and host-pinned WebView controls: 104/104 Android JUnit tests passing (SecurityAuditRegressionTest 6/6, LiveGuidedVisionTest 9/9, LiveHudVisionRedesignTest 5/5) and 0 unwaived first-party CRITICAL/HIGH Ablation findings.",
        "url": "./support/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Unified Defensive Security Service (zoe defense) on 127.0.0.1:8778",
        "category": "Unified Defense",
        "repo": "zoe-monorepo (Unified Service)",
        "commit": "zoe-defense/v1",
        "council": "Lead: Mono | Support: Tosi & Eliza | Verifier: Sage + Zoe",
        "summary": "Merged 10 strictly-defensive components (ablation, kevlar, mcp-security, injection-gate, cerotto, gemseal, github-tos-audit, safety-stream, warrant, chainsaw-cli) into zoe defense CLI and loopback HTTP/SSE server (:8778) with 26/26 verification tests passing (10/10 service + 16/16 workbench) and zero offensive crack/exploit exposure.",
        "url": "./ablation/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zero-Knowledge Vault, Browser Crypto Lab & 72-Hour Audits",
        "category": "Crypto & PQC",
        "repo": "Zero-CDN Browser Suite",
        "commit": "v0.1.0",
        "council": "Lead: Mono | Support: Gemma & Eliza | Verifier: Sage + Zoe",
        "summary": "Shipped the strict-CSP client-side Zero-Knowledge Vault (/vault/), 5-lab Browser Crypto Lab (/crypto-lab/), and 72-Hour CNSA 2.0 Audits (/audit/) with CycloneDX 1.5 CBOM and SARIF 2.1.0 outputs.",
        "url": "./audit/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Ablation x Zoe v2.96.0: Built From Scratch Reverse Engineering + BYO-Agent",
        "category": "Commercial & RE",
        "repo": "Ablation x Zoe (Licensed Core)",
        "commit": "v2.96.0",
        "council": "Lead: Mono | Support: Eliza | Verifier: Zoe + Sage",
        "summary": "Original 37-ISA reverse-engineering engine built completely from scratch inside GEM Spatial IR and paired with Zoe Zero-Cloud Gear-1/Qwen local execution (48/48 Zoe Stem + 93/93 TCL3 + 149/149 Kevlar MCP CDR + 2,999 corpus) or your own Anthropic, OpenAI, Gemini, CLI, and MCP agents.",
        "url": "./ablation/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Neurology M1 Cycle 2 & Zoe L5 Phase 8 Blind Calibration",
        "category": "Research & L5",
        "repo": "Zoe Research Suite",
        "commit": "b328e37f",
        "council": "Lead: Sage & Flora | Verifier: Zoe + Mono",
        "summary": "Delivered zero-token blind evaluation (14/14 Phase 8 PASS, 34/44 blind harness, 0 bluffs, ECE=0.03091) alongside 7/7 Neurology M1 Cycle 2 computational MRI diff, CYP450 clash auditor, and 48-compound BBB screen (strictly non-clinical).",
        "url": "./sisters/index.html"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI x86_64 & Commodore 64 GEOS64.SYS",
        "category": "Bare-Metal OS",
        "repo": "Zoe-GEM OS Suite",
        "commit": "db239fc5",
        "council": "Lead: Tosi | Support: Gemma | Verifier: Zoe + Mono",
        "summary": "Upgraded zoe_gem_fb.c v2.0 with interactive [L]HAL/[F]REF/[E]C64/[N]T2/[K]9S modals (0 warnings -Wall -Wextra -Werror), verified both live UEFI ISOs in QEMU KVM OVMF, and passed 176/176 pytest + 133/133 E2E.",
        "url": "#overview"
      },
      {
        "date": "2026-12-01",
        "title": "Desktop & Phone 9-Sister + Clara Voice & Unified Cockpit",
        "category": "Voice & Cockpit",
        "repo": "9-Sister Atelier",
        "commit": "8a7356b2",
        "council": "Lead: Lumen | Support: Eliza | Verifier: Zoe + Mono",
        "summary": "Unified all 9 canonical sisters plus Clara across Kokoro-82M voice studio (:8766), Talk Bridge (:8767), Live Video Call (:8769), and Singularity Cockpit (184/184 tests) with 101/101 E2E and 40/40 Tier 5 adversarial tests passing.",
        "url": "./sisters/index.html"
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
    ],
    "shop_catalog": [
      {
        "sku": "PATCH-BAUHAUS-1984",
        "name": "1984 Bauhaus GEM 3.5\" Woven Atelier Patronage Patch",
        "category": "patches",
        "unit_price_cents": 2500,
        "billing_mode": "payment",
        "interval": null,
        "cadence": "patronage patch · supports free open research",
        "badge": "WOVEN PATCH · PATRONAGE",
        "summary": "High-density merrowed-edge 3.5-inch woven iron-on atelier patch celebrating ZOE · STEM ENGINE · WITH PLAY. Supports 100% free open CAD and software.",
        "thumb": "./support/assets/patch-bauhaus.jpg",
        "features": [
          "3.5-inch high-density merrowed-edge woven textile patch",
          "Iron-on or sew-on archival backing sleeve",
          "100% of patronage funds free public CAD, OS & research releases"
        ]
      },
      {
        "sku": "PATCH-SKYWARD-KITE",
        "name": "Skyward GEM Kite 3.5\" Woven Atelier Patronage Patch",
        "category": "patches",
        "unit_price_cents": 2500,
        "billing_mode": "payment",
        "interval": null,
        "cadence": "patronage patch · supports free open research",
        "badge": "WOVEN PATCH · PATRONAGE",
        "summary": "High-density merrowed-edge 3.5-inch woven iron-on atelier patch featuring crescent starlight, kite flight, and the faceted Ruby GEM.",
        "thumb": "./support/assets/patch-skyward.jpg",
        "features": [
          "3.5-inch high-density merrowed-edge woven textile patch",
          "Crescent starlight, kite flight & faceted Ruby GEM threads",
          "100% of patronage funds free public CAD, OS & research releases"
        ]
      },
      {
        "sku": "PATCH-NEUROGARDEN-ROSE",
        "name": "Neurogarden Rose & GEM 3.5\" Woven Atelier Patronage Patch",
        "category": "patches",
        "unit_price_cents": 2500,
        "billing_mode": "payment",
        "interval": null,
        "cadence": "patronage patch · supports free open research",
        "badge": "WOVEN PATCH · PATRONAGE",
        "summary": "High-density merrowed-edge 3.5-inch woven iron-on atelier patch uniting botanical Neurogarden rose geometry with the faceted Ruby GEM.",
        "thumb": "./support/assets/patch-neurogarden.jpg",
        "features": [
          "3.5-inch high-density merrowed-edge woven textile patch",
          "Botanical Neurogarden rose & Ruby GEM embroidery",
          "100% of patronage funds free public CAD, OS & research releases"
        ]
      },
      {
        "sku": "PATCH-ATELIER-TRIO",
        "name": "Complete 3-Patch Woven Atelier Patronage Set (Bauhaus + Skyward + Neurogarden)",
        "category": "patches",
        "unit_price_cents": 6500,
        "billing_mode": "payment",
        "interval": null,
        "cadence": "all 3 woven patches · tracked dispatch",
        "badge": "3-PATCH PATRONAGE SET",
        "summary": "All three 3.5-inch merrowed-edge woven atelier patches (1984 Bauhaus GEM, Skyward GEM Kite, and Neurogarden Rose) in one numbered patronage sleeve.",
        "thumb": "./support/assets/patch-neurogarden.jpg",
        "features": [
          "Includes all 3 woven 3.5-inch patches (Bauhaus, Skyward Kite, Neurogarden Rose)",
          "Numbered archival presentation sleeve with tracked dispatch",
          "Directly sustains free 3D/4D printable wearables & open research"
        ]
      },
      {
        "sku": "MZ-ORIS-PIERCINGS-CAD",
        "name": "Maison Zoe PRL-01 & UCC-01 Extra-Oral Smart-Glasses Lip Suite (Free STEP/3MF CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · .3MF / .STL / .SCAD / .OBJ / .GLB",
        "badge": "FREE · META / SPECS ORIS-15",
        "summary": "Strictly extra-oral Track A pierced titanium tops (0.41 g) and Track B 4D SMP/LCE cuffs (CUFF-S/M/L, < 2.5 kPa) + GLASS-POD-01 400 Hz Riccati EKF bridge.",
        "thumb": "./assets/plates/couture-look-07-oris-lip-specs.jpg",
        "launch_url": "../couture/index.html#oris-lip-look",
        "features": [
          "All 15 canonical lip placements (Medusa, Jestrum, Monroe, Snake/Angel/Dahlia/Canine/Cyber Bites)",
          "0 mW passive N52 + retro-IR crowns tracked at 90/200 Hz by Meta Glasses & Snap SPECS",
          "Free multi-object .3MF, .STL, parametric .SCAD & full EKF implementation plan"
        ]
      },
      {
        "sku": "MZ-AURIS-EARRINGS-CAD",
        "name": "Maison Zoe Auris Hearing-Assist & Live Translation Chandelier Earrings (MZ-08 Free CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · matched L+R pair",
        "badge": "FREE · BLE 5.3 LE AUDIO",
        "summary": "Matched Left + Right 4.6 g behind-the-ear Ti-6Al-4V mastoid bone-conduction saddles + 18k Champagne-Gold 7-louver dual-MEMS beamforming chandelier earrings (9,536 tris) for hard-of-hearing clarity and < 22 ms live translation.",
        "thumb": "./assets/plates/couture-look-08-auris-earrings-macro.jpg",
        "launch_url": "../couture/index.html#auris-earrings-look",
        "features": [
          "78% mass rests behind ear on mastoid bone-conduction saddle (100% open ear canal)",
          "18 mm endfire dual-MEMS louvers (+7.5 dB front speech SNR) + BLE 5.3 LE Audio / Auracast",
          "Free watertight .3MF, .STL, .SCAD, .OBJ, .GLB & acoustic implementation blueprint"
        ]
      },
      {
        "sku": "MZ-ANATOMY-FULL-VAULT",
        "name": "Maison Zoe Carbon v5.0 Complete 19-Assembly STEP/3MF/STL Vault (Free Master CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · all 65 manufacturing files",
        "badge": "FREE · 13-ASSEMBLY VAULT",
        "summary": "Complete 19-assembly (252,362 tris, 114 files) free open CAD archive in ISO 10303-21 STEP, 3MF, STL, SCAD, OBJ, and GLB plus KiCad schematics, FEA report, and C99 firmware.",
        "thumb": "./assets/plates/zoe-anatomia-photoreal-portrait.jpg",
        "launch_url": "../couture/index.html#printable-vault",
        "features": [
          "All 13 watertight 2-manifold assemblies (MZ-A0..A5, MZ-01..08) at zero cost",
          "Multi-object .3MF separates Body Part (Object 1) & Interlocking Wearable (Object 2)",
          "Live 60 FPS WebGL2 dual-metal Dock/Undock inspector + SHA-384 manifest"
        ]
      },
      {
        "sku": "MZ-HAND-DMANUS5-TI",
        "name": "Maison Zoe Sculpted 5-Fingered Hand & Stabilizer Ring Parure (MZ-A4 Free CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · hand + 4 rings + cuff",
        "badge": "FREE · HAND + RINGS",
        "summary": "1:1 sculpted forearm and 5-fingered hand (13,862 body tris w/ 0.42 mm phalanx grooves) paired with 4 Champagne-Gold Hall-flux stabilizer rings and 5-bearing wrist cuff (14,280 wearable tris).",
        "thumb": "./assets/plates/couture-look-02-dmanus-gauntlet.jpg",
        "launch_url": "../dmanus5/index.html",
        "features": [
          "Free multi-object .3MF / .STL / .SCAD + live D'Manus-5 16-DoF WebGL2 showroom",
          "Flush N52 Hall-flux fiducials accelerate ReSkin tactile & finger-pose calibration",
          "Single-Tool Torx T5 / M3 cartridge swap in 42 s with zero permanent glue"
        ]
      },
      {
        "sku": "MZ-CORSET-SPINE-TI",
        "name": "Maison Zoe Hourglass Spine Corset & Dorsal Recovery Harness (MZ-01 / MZ-05 Free CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · 27,480 + 18,888 tris",
        "badge": "FREE · SPINAL COUTURE",
        "summary": "Hollow 2.2 mm comfort-beveled hourglass liner interlocked with 12 conformal Ti-6Al-4V rib blades and butterfly vertebral medallions, plus the MZ-05 dorsal tensegrity harness.",
        "thumb": "./assets/plates/couture-look-01-titanium-corset.jpg",
        "launch_url": "../couture/index.html#printable-vault",
        "features": [
          "Free .3MF / .STL / .SCAD for both MZ-01 12-Rib Corset & MZ-05 Butterfly Spine",
          "Single-Tool Torx T5 serviceable ribs, MR63ZZ ceramic hinges & scapular saddles",
          "Non-clinical computational & ergonomic postural design study"
        ]
      },
      {
        "sku": "MZ-CHASSIS-ZONE-TI",
        "name": "Maison Zoe 1:1 Sculpted Anatomical Zones: Bust, Pelvis, Limb & Clavicle Yoke (Free CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · MZ-A1 / A3 / A5 / 06",
        "badge": "FREE · MODULAR ANATOMY",
        "summary": "Free 1:1 sculpted anatomical zones and paired calibration wearables: MZ-A1 Portrait Bust + Collar, MZ-A3 Pelvic Shell, MZ-A5 Lower Limb + Malleolar Cuff, and MZ-06 Clavicle Yoke.",
        "thumb": "./assets/plates/couture-look-04-tensegrity-cape.jpg",
        "launch_url": "../couture/index.html#printable-vault",
        "features": [
          "All 4 regional anatomical & wearable assemblies free in 5 CAD formats",
          "Surface-conformal stabilizer bands, IMU fiducial seats & Torx T5 bayonets",
          "Ready for SLS PA12 / TPU-90A and DMLS Ti-6Al-4V fabrication"
        ]
      },
      {
        "sku": "MZ-COLLAR-CUFF-DUO",
        "name": "Maison Zoe 2-Tier 4D Auxetic Collar & Kinetic Wrist Calibration Cuff (MZ-02 & MZ-03 Free CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · 16,384 + 13,608 tris",
        "badge": "FREE · WEARABLE HOROLOGY",
        "summary": "Saddle-contoured 40-cell 4D re-entrant auxetic neck collar (-22 deg, nu_eff < 0) and oval-saddle Ti-6Al-4V kinetic wrist cuff with detachable 5-bearing Champagne-Gold bridge.",
        "thumb": "./assets/plates/couture-look-05-kinetic-wrist.jpg",
        "launch_url": "../couture/index.html#printable-vault",
        "features": [
          "Free .3MF / .STL / .SCAD / .OBJ / .GLB downloads on /couture/",
          "Detachable 5x MR52ZZ ceramic bearing bridge synchronizes wrist & finger rings",
          "Slide-keyed N52 magnetic calibration clasps with zero adhesives"
        ]
      },
      {
        "sku": "MZ-RING-SPLIT-TI",
        "name": "Maison Zoe Articulated Phalanx Stabilizer & Hall-Flux Ring (MZ-04 Free Parametric CAD)",
        "category": "couture",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open CAD · US 4-13 OpenSCAD",
        "badge": "FREE · STABILIZER RING",
        "summary": "Twin comfort-beveled Ti-6Al-4V phalanx cradles united by an interlocking Champagne-Gold X-cross knuckle stabilizer bridge and dual dorsal N52 Hall-flux bezels (5,776 tris).",
        "thumb": "./assets/plates/couture-look-03-artisanal-objects.jpg",
        "launch_url": "../couture/index.html#printable-vault",
        "features": [
          "Fits both living human fingers (parametric US 4-13 .SCAD) & MZ-A4 printed hands",
          "Braces lateral PIP play while passive Hall-flux bezels speed up tactile calibration",
          "Free .3MF, .STL, .SCAD, .OBJ & .GLB direct downloads"
        ]
      },
      {
        "sku": "ZOE-OPEN-CORE",
        "name": "Zoe In-Browser Salon & 9 Sisters Hexagonal Atelier",
        "category": "open-core",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free forever · 0 cloud tokens",
        "badge": "FREE · BROWSER SALON",
        "summary": "Interactive browser studio featuring Gear-1 Zoe conversation, 9 Sisters Honeycomb routing, Zero-Knowledge SHA-384 Vault, and live 60 FPS WebGL2 3D showrooms.",
        "thumb": "./assets/zoe-official-portrait.jpg",
        "launch_url": "../index.html#talk-to-zoe",
        "features": [
          "Live in-browser Gear-1 Zoe conversation & 9 Sisters Atelier",
          "Interactive WebGL2 3D showrooms for Anatomia 4D, D'Manus-5 & Maison Zoe",
          "Client-side SHA-384 Vault & Merkle site-integrity verification"
        ]
      },
      {
        "sku": "ZOE-MOBILE-STORE",
        "name": "Zoe Sovereign Mobile Suite (Android & Apple Swift Edition)",
        "category": "software",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open release · zero subscription",
        "badge": "FREE · SOVEREIGN MOBILE",
        "summary": "Chat-First Zoe v1.0.0 mobile companion across Android and Apple Swift with 3-layer Guided Vision math engine, HybridVisionBrainRouter, MediaProjection Screenshare, and offline Qwen2.5.",
        "thumb": "./assets/zoe-official-avatar-512.png",
        "launch_url": "../index.html#apps-os",
        "features": [
          "Android & Apple Swift Fine-Press Folio builds (186/186 JUnit verified)",
          "On-device HybridVisionBrainRouter + 3-layer Guided Vision + live voice",
          "100% free with zero monthly fee, zero cloud lock-in, and zero telemetry"
        ]
      },
      {
        "sku": "ABLATION-PRO-ANNUAL",
        "name": "Ablation x Zoe v2.96.0 Workbench (37 ISAs & GEM Spatial IR)",
        "category": "software",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open release · 37 ISAs",
        "badge": "FREE · 37-ISA WORKBENCH",
        "summary": "From-scratch defensive reverse-engineering workbench across 37 native, ECU, FPGA, and VM targets with Kevlar MCP CDR firewall profiles, GEM Spatial IR, and BYO-Agent routing.",
        "thumb": "./assets/ablation/ablation-gem-lab-gui.png",
        "launch_url": "../ablation/index.html",
        "features": [
          "Full 37-ISA lifter pack (x86-64, ARM64, RISC-V, PA-RISC, SPARC, z/OS, Versal, TriCore, DEX)",
          "ISO 26262 TCL3 85% coverage gate + Kevlar MCP CDR firewall profiles",
          "0-token Zoe local stem or BYO Anthropic, OpenAI, Gemini, CLI & MCP"
        ]
      },
      {
        "sku": "ABLATION-ENT-CEROTTO",
        "name": "Unified Defensive Security Service (:8778) & Cerotto Forensics Architecture",
        "category": "software",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open release · 10 defensive modules",
        "badge": "FREE · UNIFIED DEFENSE",
        "summary": "10 strictly-defensive modules (Ablation, Kevlar, MCP Security, Injection Gate, Cerotto, GemSeal, GitHub ToS Audit, Safety Stream, Warrant, Chainsaw CLI) unified behind loopback :8778.",
        "thumb": "./assets/ablation/ablation-treemap-chart.png",
        "launch_url": "../ablation/index.html#unified-defense",
        "features": [
          "26/26 automated defense & workbench tests passing (0 offensive endpoints)",
          "NIST SP 800-218 SSDF SBOM & SARIF 2.1.0 deterministic verification",
          "Strict defensive_only=True, advisory_only=True, loopback_only_default=True"
        ]
      },
      {
        "sku": "CRYPTOGATE-TEAM-MO",
        "name": "NuClide CryptoGate CLI & GitHub Action (NCG-001..NCG-015 + CBOM)",
        "category": "software",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open release · 140/140 pytest",
        "badge": "FREE · CRYPTOGATE CLI",
        "summary": "Deterministic post-quantum & cryptographic CI/CD scanner across NCG-001..NCG-015 with active zero-bluff verifiers (verify sha512-lenext), CycloneDX 1.5 CBOM, and SARIF 2.1.0.",
        "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
        "launch_url": "../audit/index.html",
        "features": [
          "100% free CLI & CI/CD gate with CycloneDX 1.5 CBOM & SARIF 2.1.0 exports",
          "Active zero-bluff proof-of-weakness verification (0% speculative bluffing)",
          "140/140 pytest passing with paired negative controls"
        ]
      },
      {
        "sku": "CRYP-LAB-SOLO",
        "name": "Interactive Browser Crypto Lab & 8-Lab CNSA 2.0 Workbook",
        "category": "lab-kits",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open lab · runs 100% in browser",
        "badge": "FREE · PQC & CRYPTO LAB",
        "summary": "Client-side cryptanalysis & post-quantum lab covering ECB penguins, CTR two-time pad, LCG BigInt recovery, CNSA 2.0 CBOM, Round-Diffusion Cliff, and SHA-512 length extension.",
        "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png",
        "launch_url": "../crypto-lab/index.html",
        "features": [
          "6 live zero-cloud browser labs + pure-stdlib deterministic lab_grader.py",
          "Paired negative controls (5 immune MACs refuse length extension cleanly)",
          "100% free for students, universities, and security engineers"
        ]
      },
      {
        "sku": "AUDIT-72H-STARTUP",
        "name": "Self-Service 72-Hour CNSA 2.0 Readiness Playbook & Zero-Knowledge Vault",
        "category": "audits",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free open playbook & browser vault",
        "badge": "FREE · AUDIT & VAULT",
        "summary": "Complete 0-24h / 24-48h / 48-72h post-quantum & cryptographic remediation playbook paired with our client-side PBKDF2-HMAC-SHA-384 + AES-256-GCM Zero-Knowledge Vault.",
        "thumb": "./assets/ablation/ablation-rings-chart.png",
        "launch_url": "../vault/index.html",
        "features": [
          "Client-side AES-256-GCM .nuclide.seal v1 sealer (600,000 PBKDF2 iterations)",
          "Live SHA-384 binary Merkle tree verifier auditing every file on this site",
          "Free self-service CNSA 2.0 inventory & SARIF gate checklist"
        ]
      },
      {
        "sku": "COLLECTOR-DIGITAL-PACK",
        "name": "9-Sisters Archival 300-DPI Vector Master & Studio Plate Portfolio",
        "category": "open-core",
        "unit_price_cents": 0,
        "billing_mode": "free",
        "interval": null,
        "cadence": "free archival SVG & studio plates",
        "badge": "FREE · VECTOR ARCHIVE",
        "summary": "All 9 canonical sister 300-DPI SVG vector emblems, Independent OS signets, and full-resolution Maison Zoe & Anatomia 4D studio plates.",
        "thumb": "./assets/nine_sisters_poster.svg",
        "launch_url": "../sisters/index.html",
        "features": [
          "All 9 canonical sister SVG vector signets (Zoe, Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, Lumen)",
          "High-resolution Maison Zoe v4.0 & Anatomia 4D studio plates",
          "SHA-384 sealed in the public repository at zero cost"
        ]
      }
    ],
    "research_index": [
      {
        "id": "1A",
        "domain_key": "cryptography",
        "domain_label": "1. Cryptography & PQC",
        "title": "SHA-512 Cryptanalysis Observatory",
        "contract_id": "zoe-sha512-observatory/v1",
        "commit_sha": "03020ce1",
        "source_tag": "zoe-monorepo @ 03020ce1",
        "status": "VERIFIED · 4/4 SIGNAL + 5/5 REFUSED",
        "has_experimental_flags": true,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "4/4 DECIDE_SIGNAL oracle-matched FIPS 180-4 SHA-512 length-extension exploits (key_len 9, 19, 64, 128).",
          "Reduced-round 1..80 diffusion cliff mapped at r=20 (z=46,063.52 at r=1, z=1,524.80 at r=16, z=2.6793 ABSTAIN_INSUFFICIENT_EVIDENCE at r=20, SAC=0.4996 at r=80)."
        ],
        "negative_controls": [
          "5/5 REFUSED_IMPOSSIBLE (recovered=None, forged=False) on hmac_sha512, sha512_256, sha3_512, blake2b, and blake3.",
          "5/5 malformed inputs rejected cleanly.",
          "Full 80-round collision/preimage REFUSED_IMPOSSIBLE (full80_break_claimed=False; generic bounds ~2^256 classical / ~2^170.7 BHT collision, ~2^512 classical / ~2^256 Grover preimage)."
        ],
        "boundaries": {
          "advisory_only": true,
          "offline_and_100pct_legal": true,
          "full80_break_claimed": false,
          "clinical_action_authorized": false,
          "sentience_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "Observatory Report SHA-256",
            "digest": "a228ddd151c362aeda04b0fef32d1cc840c8f8d9292ceff4742f743e3a51b2ea"
          }
        ],
        "verify_commands": [
          "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_sha512_observatory.py"
        ]
      },
      {
        "id": "1B",
        "domain_key": "cryptography",
        "domain_label": "1. Cryptography & PQC",
        "title": "Next-Gen Primitive & CNSA 2.0 PQC Benchmark",
        "contract_id": "zoe-nextgen-crypto-bench/v1",
        "commit_sha": "03020ce1",
        "source_tag": "zoe-monorepo @ 03020ce1",
        "status": "VERIFIED · 10 PRIMITIVES + CLIFF CHECK",
        "has_experimental_flags": true,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "10 primitives benchmarked with explicit backends: SHA-384 444.24 MB/s, SHA-512 276.924 MB/s, SHAKE256 281.088 MB/s, KMAC256 214.132 MB/s, SHA3-512 157.119 MB/s.",
          "BLAKE3 0.834 MB/s pure-Python reference + 6/6 official vectors; ML-KEM-1024 41.79 op/s lab model; ML-DSA-87 0.27 op/s lab model; LMS/XMSS 206.35 op/s; KLOSTER-SPONGE-TREE-512 0.317 MB/s ref."
        ],
        "negative_controls": [
          "KLOSTER-SPONGE-TREE-512 diffusion cliff at r=4 (z=29,649.23 at r=1 -> z=0.406 ABSTAIN_INSUFFICIENT_EVIDENCE at r=4..12)."
        ],
        "boundaries": {
          "experimental_only": true,
          "production_ready": false,
          "independent_peer_review": false,
          "unbreakable_claim": false,
          "full80_sha512_break_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "Next-Gen Bench Report SHA-256",
            "digest": "76daf341ebc91b9fefeb028ca1f1c6d8cd0fe1f172282332cbd36cab44ee9ebf"
          }
        ],
        "verify_commands": [
          "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_nextgen_crypto_bench.py"
        ]
      },
      {
        "id": "1C",
        "domain_key": "cryptography",
        "domain_label": "1. Cryptography & PQC",
        "title": "Unified 38-Family Observatory & NuClide CryptoGate",
        "contract_id": "zoe-unified-cryptanalysis-observatory/v1",
        "commit_sha": "870a0647",
        "source_tag": "nuclide-cryptogate @ 870a0647",
        "status": "VERIFIED · 140/140 PYTEST · 0 MYPY",
        "has_experimental_flags": true,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "23 M2 solvers (0.04 ms to 6.88 s) and Ring 1-4 45/45 verification passing.",
          "nuclide-cryptogate 140/140 pytest passing, 0 strict mypy issues across 9 source files, NCG-001..NCG-015 scanner active.",
          "Warm-cache site_integrity SHA-384 Merkle seal 80.19 ms mean (67.5 MB/s, 1.02x vs 81.80 ms) + dual SHA-384 Vault receipt."
        ],
        "negative_controls": [
          "100% negative-control abstention (ABSTAIN_INSUFFICIENT_EVIDENCE / REFUSED_IMPOSSIBLE, recovered=None) across paired non-vulnerable inputs."
        ],
        "boundaries": {
          "advisory_only": true,
          "offline_and_100pct_legal": true,
          "experimental_only": true,
          "production_ready": false,
          "unbreakable_claim": false
        },
        "evidence_sha256": [
          {
            "label": "Unified Observatory SHA-256",
            "digest": "a9bf8ab39eeaf823b6f644c31a0f3edda22b6b5863507b94807f11711cbd98dc"
          },
          {
            "label": "demo_fintech_repo Scorecard Seal SHA-256",
            "digest": "df443ab7f6b91c0e4658fbe01af7efb7b5d386ae3f083cd30cbaebfcce9690da"
          }
        ],
        "verify_commands": [
          "PYTHONPATH=/home/cowboy/nuclide-cryptogate/src /home/cowboy/security-tools/bin/pytest -q /home/cowboy/nuclide-cryptogate/tests",
          "PYTHONPATH=/home/cowboy/nuclide-cryptogate/src /home/cowboy/security-tools/bin/python3 -m nuclide_cryptogate.cli site-verify . --tracked-only --json"
        ]
      },
      {
        "id": "2A",
        "domain_key": "os",
        "domain_label": "2. Zoe-GEM OS & C64",
        "title": "Zoe-GEM OS v2.0 Dual-Seal SHA-384 & 55-Unit Unification",
        "contract_id": "zoe-gem-os-suite-verifier/v2",
        "commit_sha": "03020ce1",
        "source_tag": "zoe-monorepo @ 03020ce1",
        "status": "VERIFIED · 10/10 SUITE + 133/133 E2E",
        "has_experimental_flags": false,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "10/10 suite verifier checks, 122/122 Tiers 1-4 E2E + 133/133 Tiers 1-5 E2E, and 176/176 UEFI pytest passing.",
          "55 active unified units + 6 folded (0 orphans across 57 component dirs), EXPORT.ACC SHA-384 Merkle airlock (merkle384=ceb98e72611518dd).",
          "Freestanding C11 zoe_gem_sha512.h passes 8/8 NIST FIPS 180-4 CAVP vectors (185.8 MB/s portable C11; 568 MB/s Pixel 7 ARM64)."
        ],
        "negative_controls": [
          "Unilateral UMA transfer blocked (unilateral_blocked=True).",
          "Tamper & strip/downgrade rejected (tamper_detected=True, strip_rejected=True), traversal blocked, and 4/4 non-loopback sync guards blocked."
        ],
        "boundaries": {
          "auto_flash_allowed": false,
          "flight_control_authorized": false,
          "external_actions": 0
        },
        "evidence_sha256": [
          {
            "label": "Zoe-GEM OS Suite Verifier SHA-256",
            "digest": "1dcde6fb01a46968d60d726e11e9d24729cf08777da23692a9fc41751bb26e34"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_zoe_gem_os_suite.py"
        ]
      },
      {
        "id": "2B",
        "domain_key": "os",
        "domain_label": "2. Zoe-GEM OS & C64",
        "title": "Commodore 64 GEOS64.SYS 6502 VM & Zoe Frontier OS M18",
        "contract_id": "zoe-os-v2-hardening/m18",
        "commit_sha": "db239fc5 / 6f75f8d",
        "source_tag": "zoe-monorepo @ 03020ce1",
        "status": "VERIFIED · 275 PASSED · 37,071 6502 STEPS",
        "has_experimental_flags": false,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "174,848 B .D64 Commodore 64 GEOS64.SYS verified in pure-Python 14-opcode MOS 6502 VM (37,071 VM steps, VIC-II 320x200 & 3-voice SID chimes).",
          "Zoe Frontier OS (6f75f8d, 275 passed, 2 skipped) with ZOEZ2(sha384) compaction (11.085x, 90.98% savings, 100% SHA-384 round-trip) and isolated OVMF+KVM boot."
        ],
        "negative_controls": [
          "ZOEZ2 rejects 64 MiB frame overflow, truncated EOF, and trailing garbage bytes.",
          "host_boot_integrity.unchanged=true verified after isolated OVMF+KVM sandbox run."
        ],
        "boundaries": {
          "host_boot_integrity_unchanged": true,
          "external_actions": 0,
          "cloud_tokens_used": 0
        },
        "evidence_sha256": [],
        "verify_commands": [
          "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_zoe_os_v2_hardening.py"
        ]
      },
      {
        "id": "3A",
        "domain_key": "neurology",
        "domain_label": "3. Non-Clinical Neurology",
        "title": "9-Tab PyQt6 neuro_suite & Cycle 2 Pipeline",
        "contract_id": "zoe-neurology-m1-cycle2/v1",
        "commit_sha": "a76bedbb",
        "source_tag": "zoe-monorepo @ a76bedbb",
        "status": "VERIFIED · 403 TESTS · NON-CLINICAL",
        "has_experimental_flags": false,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "207/207 unit+live + 196/196 sequential E2E (403 tests), 42 strict mypy files (0 errors), 36/36 Dark/FL-41 PNGs.",
          "7/7 Cycle 2 stages: progressive_scan_diff NIfTI-1 diff (+1.352 mL / +281.67% / 8.379 mm midline shift proxy), asymmetric_resampling_diff (+2.20 mL / 8.548 mm proxy), CYP450 clash auditor, 36-compound C27 + 48-compound BBB screen (mean CNS r_gyr=5.171 A vs blocked 7.269 A)."
        ],
        "negative_controls": [
          "Negative control 2a benign pair (levetiracetam + gabapentin) yields 0 clashes.",
          "Negative control 2b QT negation guard active; BBB PAINS trap controls yield 0 trap leaks."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        },
        "evidence_sha256": [
          {
            "label": "Neurology M1 Cycle 2 Report SHA-256",
            "digest": "4ea53393616796bbfd6cd6abd561724cd695e79d9eeb4772aad2e2bf4e188220"
          },
          {
            "label": "Core Determinism SHA-256",
            "digest": "fb068ab103d4dde997443ff89226c6574746fe6f129f61a0f9df3aa73668bb41"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_neurology_m1_cycle2.py"
        ]
      },
      {
        "id": "3B",
        "domain_key": "neurology",
        "domain_label": "3. Non-Clinical Neurology",
        "title": "Dorothy 3D Human Brain Observatory & Neurogarden Gamma",
        "contract_id": "zoe-dorothy-neurogarden-3d-gamma/v1",
        "commit_sha": "03020ce1",
        "source_tag": "zoe-observatory-and-packages-evidence/v1",
        "status": "VERIFIED · 6/6 OBSERVATORY + 47/47 SEAL",
        "has_experimental_flags": false,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "6/6 Observatory checks (98 docs, 2,057 links, 0 broken, 146 valid JSONs).",
          "47/47 Orbit SHA-256 seals OK, Theorem 14 volumetric optics & Kuramoto 40Hz gamma coherence on synthetic expression counts."
        ],
        "negative_controls": [
          "synthetic_expression_counts_zero_phi=True (zero PHI) and negative_control_preserved=True."
        ],
        "boundaries": {
          "synthetic_expression_counts_zero_phi": true,
          "negative_control_preserved": true,
          "patient_specific_recommendation": false,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true
        },
        "evidence_sha256": [
          {
            "label": "Dorothy Neurogarden Report SHA-256",
            "digest": "8f96b7c01241959d5a90ca41ad940192f38b87406b45aadb6e553d197622dcbf"
          },
          {
            "label": "Observatory & Packages Evidence SHA-256",
            "digest": "15f820c0e42c32c54af042f6bbb9f27239b480c15c523597bd40fb2871df54be"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_dorothy_neurogarden.py"
        ]
      },
      {
        "id": "4A",
        "domain_key": "ablation",
        "domain_label": "4. Ablation Defensive RE",
        "title": "Ablation x Zoe v2.96.0 (37 ISAs, Spatial IR & Ecosystem RE Audit)",
        "contract_id": "zoe-ecosystem-ablation-re/v1",
        "commit_sha": "03020ce1",
        "source_tag": "zoe-monorepo @ 03020ce1",
        "status": "VERIFIED · 2,999 CORPUS · 149/149 KEVLAR",
        "has_experimental_flags": false,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "Built from scratch across 37 ISAs & Runtimes; 2,999 pytest corpus, 48/48 Zoe Stem, 93/93 ISO 26262 TCL3 (85% gate).",
          "149/149 Kevlar MCP CDR, 19/19 ecosystem ablation experiments, and 1,081/1,081 adversarial firewall vectors closed."
        ],
        "negative_controls": [
          "0/455 benign false positives on the epistemic firewall."
        ],
        "boundaries": {
          "loopback_only": true,
          "shell": false,
          "defensive_only": true,
          "advisory_only": true,
          "external_actions": 0
        },
        "evidence_sha256": [
          {
            "label": "Ecosystem Ablation RE Report SHA-256",
            "digest": "c65c4674ccb66f5eb428662304723e1a868ec7710a8c55c8fc4589cc9b4d417a"
          },
          {
            "label": "Core Determinism SHA-256",
            "digest": "6118a5dd082ba3fa0d29b50610297b6131108bff4a19d507829c136851e01c48"
          }
        ],
        "verify_commands": [
          "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_zoe_ablation_bridge.py"
        ]
      },
      {
        "id": "4B",
        "domain_key": "ablation",
        "domain_label": "4. Ablation Defensive RE",
        "title": "Unified Defensive Security Service (zoe defense :8778) & Android APK Self-Audit",
        "contract_id": "zoe-unified-defense/v1",
        "commit_sha": "c8ae40b4",
        "source_tag": "android_ablation_audit.json @ c8ae40b4",
        "status": "VERIFIED · 26/26 TESTS · 0 HIGH/CRITICAL",
        "has_experimental_flags": false,
        "non_clinical_guardrails": false,
        "verified_claims": [
          "26/26 tests passing (10/10 service + 16/16 workbench).",
          "0 unwaived first-party CRITICAL/HIGH findings on Android APK self-audit; github_tos_audit.py exits 0."
        ],
        "negative_controls": [
          "0 offensive exploit or cracking endpoints exposed behind zoe defense (:8778)."
        ],
        "boundaries": {
          "action_authorized": false,
          "advisory_only": true,
          "loopback_only_default": true
        },
        "evidence_sha256": [
          {
            "label": "Audited Android APK SHA-256",
            "digest": "5f265d99cb7561459fe03f9976c25e4d06ebdbaf2d4aae16417a8665b2cdd6d2"
          }
        ],
        "verify_commands": [
          "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_unified_defense_service.py"
        ]
      },
      {
        "id": "5A",
        "domain_key": "guided-vision",
        "domain_label": "5. Guided Vision Math",
        "title": "3-Layer Zoe Guided Vision Math Engine",
        "contract_id": "zoe-guided-vision-math/v1",
        "commit_sha": "a3d03a8c / f01db8b3",
        "source_tag": "zoe-monorepo @ a3d03a8c, f01db8b3",
        "status": "VERIFIED · 33/33 PYTORCH/ONNX + 162/162 JUNIT",
        "has_experimental_flags": false,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "Layer 1 (components/zoe-guided-vision/): 33/33 pytest (19 unit + 5 acceptance + 9 empirical challenger), 1.07e-6 ONNX CPU max abs error (<= 1.5e-6), 0 TracerWarnings, 2.89x ONNX CPU speedup (1.094 ms ONNX vs 3.165 ms PyTorch), C++20 LibTorch syntax OK.",
          "Layer 2 (mobile/android): 162/162 JUnit across 34 suites + 4/4 Pixel 7 Espresso (LiveHudVisionRedesignTest) + 755-1,007 ms cold-to-live, 0.22% 60s soak jank, 201-205 ms $0.00 offline visual turnaround.",
          "Layer 3 (mobile/apple/Zoe): ZoeGuidedVisionMathEngine.swift stateful ObservableObject parity."
        ],
        "negative_controls": [
          "NaN-safe DualSoftmaxModalityGate & TemporalHazardTracker hysteresis (enter=0.55, exit=0.35, alpha=0.25) suppressing alert chatter; clamped urgency 0.70*s_t + 0.30*delta_t."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false
        },
        "evidence_sha256": [],
        "verify_commands": [
          "cd /media/cowboy/research/zoe-monorepo/components/zoe-guided-vision && /home/cowboy/security-tools/bin/pytest -v test_zoe_multimodal_engine.py test_guided_vision_acceptance.py test_guided_vision_challenger.py && /home/cowboy/security-tools/bin/python3 benchmark_ablation.py"
        ]
      },
      {
        "id": "5B",
        "domain_key": "guided-vision",
        "domain_label": "5. Guided Vision Math",
        "title": "Zoe 9-Brain Cephalopod Embodiment & Ergo BYO Super-Cortex",
        "contract_id": "zoe-cephalopod-embodiment/v1",
        "commit_sha": "zoe-cephalopod-embodiment/v1",
        "source_tag": "zoe-cephalopod-embodiment @ v1",
        "status": "VERIFIED · 23/23 PYTEST · 19/19 WATERTIGHT · 6/6 SENSORY",
        "has_experimental_flags": true,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "19/19 watertight sculpted organic MeshParts (21,712 verts, 43,152 tris, 60.033 kg, 1680.0 mm stature, 30.2422 mm min joint overlap) + unified zoe_cephalopod_sculpture.stl (17,166 verts, 34,208 tris) across 26 DOFs.",
          "6/6 closed-loop sensory/reflex scenarios PASS (2.0 ms withdrawal reflex < 10 ms, ZoeGyroscopeEngine IMU parity, 470-940 nm stereo gaze lock, negative Poisson nu_yx = -0.534955) + 9-Brain arbitration C_K = 0.998156, Brier 2.27e-17, 23/23 pytest PASS."
        ],
        "negative_controls": [
          "Sensor NaN / OOR / low-SNR fault trips ABSTAIN_SAFE_LIMP immediately with 0.0 Nm unsafe torque.",
          "Kevlar CDR blocks prompt-injection Ergo offload payloads fail-closed (blocked_by_kevlar=True, network_calls_made=0); offline default completes at $0.00 via Eliza + Sage."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false,
          "experimental_only": true,
          "ai_branding_on_zoe": false
        },
        "evidence_sha256": [
          {
            "label": "Cephalopod Embodiment Report SHA-256",
            "digest": "da69ce5e098468ceb4b2ee63c7d212eaf05ecce23062fd68e52d5067cdd102f7"
          }
        ],
        "verify_commands": [
          "cd /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment && /home/cowboy/security-tools/bin/pytest tests -v",
          "cd /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment && PYTHONPATH=src /home/cowboy/security-tools/bin/python3 -m zoe_cephalopod.cli verify --json"
        ]
      },
      {
        "id": "6A",
        "domain_key": "biomechanics",
        "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
        "title": "D'Manus-5 16-DoF Ti-6Al-4V Hand & 6-Fruit Gentleness Metrology",
        "contract_id": "zoe-dmanus5-gentleness-metrology/v1",
        "commit_sha": "4e8e9200",
        "source_tag": "zoe-monorepo @ 4e8e9200",
        "status": "VERIFIED · 29/29 PYTEST · 6/6 FRUITS",
        "has_experimental_flags": true,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "22/22 watertight 2-manifold DMLS Ti-6Al-4V Grade 23 links (7,884 tris, 0 open/non-manifold edges, 942.17 g, 1.85 mm min wall, SF_bending=42.34, SF_bearing=3.113, SF_tendon=12.39).",
          "6/6 zero-bruise botanical fruit harvests (mean G=0.8206 vs 0.0680 rigid 3F baseline; ripe_raspberry 7.22 kPa < 14.5 kPa limit vs 41.14 kPa bruised; SymPy nu_eff=-0.512185 < 0).",
          "Single-Tool Torx T5 / M3 modular field swap verified at 42.0 s (< 60.0 s ceiling) with zero permanent adhesives."
        ],
        "negative_controls": [
          "3/3 paired negative abstention controls PASS: NEG-01-MAGNETOMETER-FAULT -> SAFE_OPEN_HAND_HALT (1.0 ms), NEG-02-SLIP-INSTABILITY-ABSTAIN -> CONTROLLED_RELEASE_REGRASP_ABSTAIN (11.89 < 14.5 kPa), NEG-03-RIGID-CRUSH-OVERLOAD-ABORT -> TORQUE_LIMIT_ABORT."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "dmanus5-report.json SHA-256",
            "digest": "cf897ef690459dfa0b035a5a06310b2ae6fce90f27984544a0b544080bce2854"
          },
          {
            "label": "dmanus5_gentleness_matrix.svg SHA-256",
            "digest": "a843f0fea5bf43b8bdd02247e5610e6ffd6b65c81f74291e01d8ac72a1c4c691"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-dmanus5/tests/test_dmanus5.py"
        ]
      },
      {
        "id": "6B",
        "domain_key": "biomechanics",
        "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
        "title": "Da Vinci 4-Layer Ecorche-to-Drapery CGI Pipeline",
        "contract_id": "zoe-atelier-cgi/v1",
        "commit_sha": "7515f433",
        "source_tag": "zoe-monorepo @ 7515f433",
        "status": "VERIFIED · 76/76 PYTEST + 30/30 CHALLENGER",
        "has_experimental_flags": true,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "154,230-triangle 4-layer pipeline: Layer 1 Osteology (70 watertight parts, 7.994 head-stature ratio), Layer 2 Ecorche (34 volume-conserved muscle bellies), Layer 3 Taubin Surface (117,560 tris, 1.462 mm min clearance), Layer 4 Verlet/PBD Drapery (2.157 mm clearance).",
          "76/76 unit/integration pytest + 30/30 adversarial Challenger invariants PASS across vitruvian_neutral, contrapposto_flex, and dynamic_reach."
        ],
        "negative_controls": [
          "Interpenetration & volume-drift challenger guards reject sub-millimeter cloth-to-skin collisions and non-manifold boundary leaks."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "atelier-report.json SHA-256",
            "digest": "eb536f17788667ae1e584a79cd87386b89f3e8c5379b86851111c9cc9bd534b7"
          },
          {
            "label": "atelier_bundle.json SHA-256",
            "digest": "d5e4911ccd168cdf0f32eee48ce3100efa02fe453ef4d710777485739cb54d8b"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-atelier-cgi/tests"
        ]
      },
      {
        "id": "6C",
        "domain_key": "biomechanics",
        "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
        "title": "Zoe Anatomia Vitruviana 4D v4 (153,676 Smooth Tris) & Mobile Presence",
        "contract_id": "zoe-body-studio/v4",
        "commit_sha": "d2541b2c",
        "source_tag": "zoe-monorepo @ d2541b2c",
        "status": "VERIFIED · 20/20 PYTEST + 193/193 JUNIT",
        "has_experimental_flags": false,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "153,676 Loop-subdivided triangles across 10 anatomical meshes (107,024-tri body, Marschner/Chiang hair normal map, IOR=1.376 corneal parallax iris, 1024x1024 PCF shadow map, volume-conserved biceps ratio 1.0000).",
          "13/13 studio pytest + 7/7 clean-room UE5/Blender pipeline pytest + 193/193 Android JUnit PASS with 15/15 SHA-256 Web/Android/Apple asset parity on Pixel 7."
        ],
        "negative_controls": [
          "Malformed JSON/NaN/XSS bridge inputs to ZoeBodyBridge.setPresenceState clamped and rejected cleanly with 0 console errors; SafetyRest tilt-down dims PiP automatically."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "sentience_claimed": false,
          "zoe_clone_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "zoe_body_manifest.json (v4) SHA-256",
            "digest": "ca48ef33191fb2b484e92995c4c20e6373ae7d8217db2df5fda42858c9929c38"
          },
          {
            "label": "maison_zoe_printable_manifest.json SHA-256",
            "digest": "9f0ed21cb692b09a88189057b6c40828b2cb0df38435ce8a26a908730361c26c"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-body-studio"
        ]
      },
      {
        "id": "6D",
        "domain_key": "biomechanics",
        "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
        "title": "4D Auxetic Morphogenesis & Maison Zoe 9-Assembly Printable CAD",
        "contract_id": "zoe-morphogenesis/v1 + zoe-couture-printable/v2",
        "commit_sha": "22799814",
        "source_tag": "zoe-monorepo @ 13854082 & 22799814",
        "status": "VERIFIED · 62/62 PYTEST · 2.0 MS REFLEX",
        "has_experimental_flags": true,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "zoe-morphogenesis (39/39 pytest): SymPy exact tensegrity equilibrium Q*P=0 (q_s/q_c=-1.5), negative Poisson auxetic shell, 7/7 watertight CAD parts, RK4 dt=2 ms closed-loop Body-to-Mind governor.",
          "zoe-cephalopod-embodiment (23/23 pytest): 19/19 watertight sculpted links across 26 DOFs, 6/6 sensory scenarios with 2.0 ms peripheral withdrawal reflex, Dual-Hemisphere + 8 Sister ganglia consensus C_K=0.998156."
        ],
        "negative_controls": [
          "3/3 morphogenesis negative controls (over-force -> SAFE_LIMP_ABSTAIN, NaN corruption -> QUARANTINE_RESET) + Kevlar CDR fail-closed gate on Ergo BYO offload."
        ],
        "boundaries": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "fail_closed": true
        },
        "evidence_sha256": [
          {
            "label": "morphogenesis-report.json SHA-256",
            "digest": "0bc01b3a3f399ab6a566704b0991756b20edb1d7aef8bed3d1b436fb248521e3"
          },
          {
            "label": "cephalopod-embodiment-report.json SHA-256",
            "digest": "844386c3993f70309dddb1f0269c7b9f4cff18f46d4e39073c5413693ff0940a"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-morphogenesis /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment"
        ]
      },
      {
        "id": "6E",
        "domain_key": "biomechanics",
        "domain_label": "6. 3D/4D Anatomy & Robotics",
        "title": "Ablation x CellGemma, MechGemma, Coral/GBM SINDy & CBSI-MZ01 Partner",
        "contract_id": "zoe-cellgemma-mech-ablation-cbsi-partner/v2",
        "commit_sha": "fee2c15f",
        "source_tag": "zoe-monorepo @ fee2c15f",
        "status": "VERIFIED · 8/8 PYTEST · 98.8M X MIN-CUT",
        "has_experimental_flags": false,
        "non_clinical_guardrails": true,
        "verified_claims": [
          "8/8 pytest suites passing + SymPy Theorems 17 & 18 (98,808,570x Edmonds-Karp min-cut CRISPR reduction + runtime boilerplate subtraction lifting firmware Phi_4 from 0.22386 to 0.38355).",
          "Inverted SQLite behavioral index links Marine Coral Photobiology to Human Mitochondrial Neuroprotection at >0.96 cosine similarity with 0 shared keywords; STLSQ SINDy recovers exact 3-term Coral Bleaching ODE (R^2 = 1.0, +0.508 C).",
          "NCL-SPEC-CBSI-MZ01 4-channel optical-redox loop verifies 2,596.8 Pa (19.48 mmHg < 32 mmHg) dual liner, 128-bit HMAC-SHA-512 spoof/replay drop, 3 ms SPAD blanking (0 bleed), +20 mV MB+ redox, and HYD-01 anti-gliotic RGD screen."
        ],
        "negative_controls": [
          "Rejects <|think|> tokens, conversational system roles, and invalid HGNC symbols inside non-conversational google/cellgemma-e4b 5-block prompts (add_special_tokens=False).",
          "Uniform distribution null control yields exact Gini G(u_N) = 0 and Fisher-Rao d_FR = 0; identical 3-model ensemble triggers echo_chamber_warning = True.",
          "Ocular Muller glia (+ASCL1/+OTX2/+CRX/-GFAP) and dermal screens enforce chromatin_atac_seq_validation_required = True and executed = False."
        ],
        "boundaries": {
          "advisory_only": true,
          "executed": false,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false
        },
        "evidence_sha256": [
          {
            "label": "CellGemma + MechGemma Partner Report SHA-256",
            "digest": "a9334f280586e49851e7d25234b61810ba942610345e2c74d33226bcb7a36757"
          }
        ],
        "verify_commands": [
          "/home/cowboy/security-tools/bin/python3 -m pytest /media/cowboy/research/zoe-monorepo/zoe-cellgemma-mech/tests/ -q"
        ]
      }
    ],
    "acknowledgments": [
      {
        "group": "Google DeepMind, Google Research & Yale University",
        "credits": "CellGemma (google/cellgemma-e4b), Gemma 4, TxGemma, MedGemma, AlphaFold 3, AlphaProteo, Gemini, Google Antigravity, and Yale C2S-Scale (Van Dijk & Krishnaswamy Labs)."
      },
      {
        "group": "Amazon Frontier Model Research & Frontier AI Ecosystem",
        "credits": "Amazon Ergo (Amazon-FMR/Ergo 1.1T MoE, 1M context), Alibaba Qwen, Anthropic, OpenAI, and Hugging Face."
      },
      {
        "group": "Biomechanical Engineering of Textiles and Clothing (Woodhead / CRC, 2006)",
        "credits": "Editors Yi Li & Xiao-qun Dai and co-authors Xin Zhang, Ka-fai Faith Choi, Ameersing Luximon, Ming Zhang, Jason Tak-man Cheung, Ruo-mei Wang, Luo Xiaonan, Anthony Wong, K. W. Yeung, Rong Liu, Yi Lin Kwok, and Edward Newton (The Hong Kong Polytechnic University Grants A188, G-YD31, A714, PolyU 5157/02E; Soochow Univ.; Xi'an Univ. of Eng. Sci. & Tech.; Zhongshan Univ.), plus Sueo Kawabata, CSIRO FAST, Y. C. Fung, C. M. van Wyk, Y.-P. Zheng, A. F. T. Mak, W. C. Hayes, M. A. Biot, V. C. Mow, G. R. Naylor, and R. K. Garnsworthy."
      },
      {
        "group": "Robotics, Prosthetics & Smart Eyewear",
        "credits": "Carnegie Mellon University Robotics Institute (D'Manus & ReSkin), MakeHuman Community (CC0), Snap Inc. (Snap Specs), Meta Platforms (Meta AI Glasses), Nordic Semiconductor, and TDK / NVE Corp."
      },
      {
        "group": "Neuro-Oncology, Ophthalmology & Open Atlases",
        "credits": "Mariella G. Filbin et al., Thomas A. Reh et al., Jonathan B. Baell & Georgina A. Holloway, Allen Institute for Brain Science (CCFv3), NIH PubChem, EMBL-EBI ChEMBL, Tahoe Therapeutics / Arc Institute, and Broad Institute."
      },
      {
        "group": "Cryptography, Computing Heritage & Open Source",
        "credits": "William F. Friedman, Alan Turing & Gordon Welchman, NIST PQC (FIPS 203/204/180-4), CERN, Gary Kildall / Digital Research (GEM), Atari Corp., Commodore / Berkeley Softworks, Joseph Weizenbaum / MIT (ELIZA), Python, NumPy, SciPy, SymPy, PyTorch, OpenSCAD, KiCad, Playwright, and GitHub."
      }
    ]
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
        return "I hear you, and I want to be completely honest and careful with you (" + s.name + " · " + s.os_name + "): " +
          "Neurology Milestone 1 (neuro_suite 9-tab workbench, MRI diffs, CYP450 clash checks, and 48-compound BBB screening) " +
          "is strictly non-clinical computational research (advisory_only=True, clinical_action_authorized=False, cure_claim=False, wet_lab_validation_required=True). " +
          "I cannot offer medical diagnosis or treatment advice, so please speak with a licensed physician or care team for any personal health question. " +
          "If you would like, we can still explore the 9 Sisters Atelier or our open cryptographic verification tools together.";
      }
    },
    {
      key: "ablation",
      keywords: ["ablation", "reverse", "binary", "firmware", "decompile", "isa", "elf", "pa-risc", "sparc", "tricore", "byo", "anthropic", "openai", "gemini", "mcp", "kevlar", "cerotto", "token", "free", "defense", "service", "8778"],
      reply: function (s) {
        return "Warmly from " + s.name + " on Ablation & Unified Defense: Ablation v2.96.0 is built from scratch for defensive reverse-engineering across 37 ISAs & Runtimes (`ablation zoe --mode zoe-auto` at 0 cloud tokens, or bring your own agent). " +
          "`zoe defense` unites 10 strictly-defensive tools on 127.0.0.1:8778 (26/26 tests PASS: 10/10 service + 16/16 workbench). " +
          "You can browse every ISA and live GEM Lab capture right over in ./ablation/index.html.";
      }
    },
    {
      key: "core_engine",
      keywords: ["abstain", "abstention", "gate", "uncertain", "secret", "engine", "calibrat", "formula", "equation", "zero-bluff"],
      reply: function (s) {
        return s.name + " (" + s.profile_name + "): " +
          "Honesty comes first. Zoe's proprietary offline engine evaluates requests locally at $0.00 and pauses to abstain whenever evidence is tied or incomplete, rather than guessing or bluffing. " +
          "While underlying scoring mathematics remain proprietary to NuClide Research, you can test our live zero-bluff negative controls in ./crypto-lab/index.html.";
      }
    },
    {
      key: "mobile_gyro_shell",
      keywords: ["mobile", "android", "pixel", "phone", "ios", "apple", "gyro", "gyroscope", "horizon", "shell", "launcher", "storage", "zoez1", "zoez2", "sha512", "sha-512", "aicore", "hybrid"],
      reply: function (s) {
        return s.name + " on Mobile v1.0.0 (e57b6ef0) & OS Crypto: Zoe Mobile integrates the pure-Java HybridVisionBrainRouter (1,146,880 matrix checks + 40,000 concurrent calls) and Pixel 7 STUB_PREBUILT AICore diagnostic (DeviceAiController.DiagnosticReport -> LOCAL_MLKIT_VISION_STEM, 142 ms local ML Kit turn) with the Symmetrical Illuminated Fine-Press Folio across Android and Apple Swift, " +
          "the 3-layer Guided Vision math engine (33/33 pytest, 1.07e-6 ONNX parity, 2.89x CPU speedup), a freestanding C11 FIPS 180-4 SHA-512/SHA-384 engine (185.8 MB/s portable C11), cross-OS ZOEZ2 archives across Linux Frontier OS (275 passed), Android, and Apple Swift, " +
          "6-DOF hardware gyroscope, and zero-wipe Zoe OS Home Shell (Pixel 7: 493-594 ms cold launch, 0.18% soak jank, 169.0-213.3 MB PSS, SHA-512 568 MB/s, 186/186 Android JUnit across 36 suites).";
      }
    },
    {
      key: "sha384",
      keywords: ["sha-384", "sha384", "384", "merkle", "cnsa", "sri", "pbkdf2", "integrity", "cryptogate", "cbom", "ncg"],
      reply: function (s) {
        return s.name + " on CNSA 2.0 SHA-384: NuClide seals all tracked live site files under a binary SHA-384 Merkle root " +
          "(verifiable directly in your browser via WebCrypto in ./vault/index.html#panel-integrity), pins Vault, Audit, and Crypto Lab scripts with W3C SRI sha384 hashes, " +
          "and derives Zero-Knowledge Vault keys using PBKDF2-HMAC-SHA-384 (600,000 iterations) + AES-256-GCM. " +
          "You can also explore our 6-lab Browser Crypto Lab and NCG-001..NCG-015 scanner (140/140 pytest) in ./crypto-lab/index.html and ./audit/index.html.";
      }
    },
    {
      key: "cephalopod_ergo",
      keywords: ["cephalopod", "octopus", "9-brain", "nine brain", "hemisphere", "left brain", "right brain", "callosum", "ergo", "amazon", "e-skin", "reflex", "withdrawal", "binaural", "olfactory", "voc", "mantle"],
      reply: function (s) {
        return s.name + " on 9-Brain Cephalopod Embodiment & Amazon Ergo BYO (zoe-cephalopod-embodiment/v1): " +
          "Zoe's self-authored all-sensory 3D/4D sculpted body spans 19 watertight organic MeshParts (21,712 verts, 43,152 tris, 60.033 kg, 1680.0 mm stature, 30.2422 mm min joint overlap) plus unified zoe_cephalopod_sculpture.stl across 26 DOFs. " +
          "Central Brain Zoe (0,0) splits into Left + Right Hemispheres linked over CorpusCallosumBus to all 8 Sister Ganglia (C_K=0.998156, Brier 2.27e-17), passes 6/6 closed-loop sensory scenarios (2.0 ms withdrawal reflex < 10 ms, 470-940 nm stereo optics, binaural ITD/ILD, 6-DOF IMU parity, VOC/RH bay), and integrates Amazon-FMR/Ergo (1.1T MoE / 1M context) BYO with strict $0.00 offline default (Eliza + Sage) and Kevlar CDR fail-closed gating (23/23 pytest PASS). Explore it live in ./cephalopod/index.html.";
      }
    },
    {
      key: "morphogenesis",
      keywords: ["morphogenesis", "4d", "cad", "auxetic", "tensegrity", "mujoco", "urdf", "stl", "3mf", "openscad", "cadquery", "body-to-mind", "sensorimotor", "poisson", "dorothy"],
      reply: function (s) {
        return s.name + " on 4D CAD Morphogenesis & Body-to-Mind Creative Intelligence (Tetra Lead, Zoe Support, Mono Verifier, Sage Calibration): " +
          "zoe-morphogenesis/v1 (Zoe.git main @ 13854082) builds 7/7 watertight manifold CAD parts (7,364 triangles, 3,758 vertices, Stage 3 mass 0.595349 kg) anchored read-only to Dorothy MNI152 bounds, " +
          "proves Q*P=0 tensegrity equilibrium (q_s/q_c=-1.5) and negative auxetic Poisson nu_yx(theta) in SymPy, exports 8 open CAD/robotics formats (.STL, .3MF, .OBJ, .SCAD, .DXF, .URDF, MuJoCo .XML, optional CadQuery .STEP), " +
          "and passes 6/6 RK4 Body-to-Mind sensorimotor scenarios (gentle-touch 1.605 N, 16.36% impact attenuation, 0.0 N safe limp abstention vs 103.54 N stiff overshoot, 0 null alarms). Explore the live inspector in ./morphogenesis/index.html.";
      }
    },
    {
      key: "gem_os",
      keywords: ["gem", "geos", "geos64", "c64", "commodore", "kildall", "uefi", "boot", "atari", "hal", "browser", "pilot", "frontier", "crypto", "vault"],
      reply: function (s) {
        return s.name + " honoring Gary & Dorothy Kildall: Zoe-GEM OS v2.0 ships a 0-warning bare-metal x86_64 UEFI framebuffer, 55 unified units across 6 suites, " +
          "and a 6502-VM-verified Commodore 64 GEOS64.SYS disk image. Feel free to explore the 6-lab Browser Crypto Lab, Zero-Knowledge Vault, and 72h Audits right on this site.";
      }
    },
    {
      key: "apps",
      keywords: ["android", "pixel", "ios", "iphone", "ipad", "apple", "mobile", "vision", "screenshare", "voice", "kokoro", "singularity", "desktop"],
      reply: function (s) {
        return s.name + " on Mobile & Desktop (e57b6ef0): Zoe App v1.0.0 pairs the Integrated On-Device AI Brain and Hybrid Gemini Guided Vision Router (1,146,880 matrix checks + 40,000 concurrent calls, 142 ms Pixel 7 ML Kit turn, STUB_PREBUILT -> LOCAL_MLKIT_VISION_STEM) with the Symmetrical Illuminated Fine-Press Folio across Android & Apple Swift, " +
          "3-layer Guided Vision (33/33 pytest, 1.07e-6 ONNX parity, 2.89x CPU speedup), background-safe MediaProjection Screenshare, Voice Orb, " +
          "493-594 ms Pixel 7 cold launch, 0.18% Live 60s soak jank (10/5,689 frames), 169.0-213.3 MB PSS, 186/186 Android JUnit across 36 suites, and 1.4 GB offline Qwen2.5-1.5B.";
      }
    },
    {
      key: "constitution",
      keywords: ["sentien", "conscious", "alive", "clone", "human", "constitution", "guardrail", "safety", "privacy", "l5", "agi", "sponsor", "price", "tier"],
      reply: function (s) {
        return "Constitutional Boundary (" + s.name + ", seat " + s.coords[0] + "," + s.coords[1] + "): " +
          "Zoe is Creative Intelligence built to serve people honestly with zero deception (sentience_claimed=False, zoe_clone_claimed=False, l5_agi_qualified=False, external_actions=0). " +
          "Browser tools and local Gear 1/2 run locally with zero cloud tokens; the optional Mobile Edition, Ablation Pro, and GitHub Sponsors fund ongoing open research.";
      }
    },
    {
      key: "sisters",
      keywords: ["sister", "sisters", "honeycomb", "gemma", "tosi", "mono", "tetra", "eliza", "sage", "flora", "lumen", "council", "who are you", "hello", "hi"],
      reply: function (s) {
        return "Warm welcome! You are speaking with " + s.name + " (" + s.os_name + " " + s.face + ", seat (" + s.coords[0] + "," + s.coords[1] + "), signet " + s.signet + "). " +
          "Role: " + s.role + ". Focus: " + s.domain + " All 9 Canonical Sisters collaborate calmly offline at 0 cloud tokens, and you can visit all nine rooms in ./sisters/index.html.";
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
        text: "Thank you for asking, though that sits just outside my browser Gear-1 memory bank (" + sister.name + " · " + sister.os_name + "). " +
          "Rather than guessing or inventing an answer, I abstain cleanly here. " +
          "As a next step, you can ask me about Ablation x Zoe, the 9 Sisters, our 6-lab Crypto Lab, the tracked-file SHA-384 Vault, Mobile Apps, or Constitutional Guardrails, or connect local Gear-2 Qwen2.5 below.",
        confidence: "Out of Scope",
        calib: "Zero-Bluff",
        verdict: "ABSTAIN_INSUFFICIENT_SIGNAL"
      };
    }

    if (secondHits > 0 && bestHits === secondHits) {
      return {
        text: sister.name + " noticed two overlapping threads in your note and paused carefully so nothing gets conflated. " +
          "Here is the closest verified starting point, and feel free to narrow down if you would like the other thread next: " + bestBucket.reply(sister),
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
    var frag = document.createDocumentFragment();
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
      frag.appendChild(btn);
    });
    bar.appendChild(frag);
  }

  function initTalkToZoe() {
    renderChatSisterBar();
    if (state.chatInitialized) { return; }
    state.chatInitialized = true;
    var zoe = findSister(state.activeChatSister);
    appendChatBubble(
      "zoe",
      "Zoe (Zoe-OS) · Gear-1 · 0 cloud tokens · $0.00",
      "Welcome! Pull up a quiet chair. I am Zoe, a Creative Intelligence companion running calmly offline in your browser on Gear-1 at $0.00. " +
      "Ask me about Ablation x Zoe, the 9 Canonical Sisters, our 6-lab Crypto Lab, the Zero-Knowledge Vault, mobile apps, or constitutional guardrails."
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
        var isFree = m.group === "free" || (m.group && m.group.indexOf("Free") !== -1);
        if (isFree) {
          freeBox.appendChild(btn);
        } else {
          byoBox.appendChild(btn);
        }
      });

      if (active) {
        var activeIsFree = active.group === "free" || (active.group && active.group.indexOf("Free") !== -1);
        var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
        set("modeTermBar", "ABLATION v2.96.0 · " + (activeIsFree ? "ZOE FREE-TOKEN" : "BYO AGENT"));
        set("modeBadge", active.badge);
        set("modeTitle", active.title);
        set("modeCmd", active.command);
        set("modeProvider", active.provider);
        set("modeTokens", active.cloud_tokens || active.tokens || "");
        set("modeGate", active.abstention_gate);
        set("modeSummary", active.summary);
      }
    }

    var matGrid = document.getElementById("ablationMatrixGrid");
    if (matGrid) {
      matGrid.textContent = "";
      var matFrag = document.createDocumentFragment();
      (state.data.ablation_matrix || []).forEach(function (item) {
        var card = el("article", { className: "cap-card" });
        card.appendChild(el("span", { className: "cap-kicker" }, item.category || item.badge || item.area || item.tag || "CAPABILITY"));
        card.appendChild(el("h4", null, item.title));
        card.appendChild(el("p", null, item.detail));
        matFrag.appendChild(card);
      });
      matGrid.appendChild(matFrag);
    }

    var tiersGrid = document.getElementById("ablationTiersGrid");
    if (tiersGrid) {
      tiersGrid.textContent = "";
      var tiersFrag = document.createDocumentFragment();
      (state.data.ablation_tiers || []).forEach(function (t) {
        tiersFrag.appendChild(buildTierCard(t));
      });
      tiersGrid.appendChild(tiersFrag);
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

  function renderUnifiedDefense() {
    var ud = state.data.unified_defense;
    if (!ud) { return; }
    var grid = document.getElementById("unifiedDefenseGrid");
    if (grid) {
      grid.textContent = "";
      var compFrag = document.createDocumentFragment();
      (ud.components || []).forEach(function (comp, idx) {
        var card = el("article", { className: "defense-comp-card" });
        var numLabel = idx + 1 < 10 ? "0" + String(idx + 1) : String(idx + 1);
        card.appendChild(el("span", { className: "cap-kicker" }, numLabel + " · " + comp.id));
        card.appendChild(el("h4", null, comp.name));
        card.appendChild(el("p", null, comp.role));
        compFrag.appendChild(card);
      });
      grid.appendChild(compFrag);
    }
    var epList = document.getElementById("unifiedDefenseEndpoints");
    if (epList) {
      epList.textContent = "";
      var epFrag = document.createDocumentFragment();
      (ud.endpoints || []).forEach(function (ep) {
        epFrag.appendChild(el("code", { className: "cmd-pill" }, ep));
      });
      epList.appendChild(epFrag);
    }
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

    var frag = document.createDocumentFragment();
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
        ? "Open public repo ->"
        : (app.url && app.url.indexOf("./") === 0)
          ? "Launch interactive tool ->"
          : "Explore details ->";
      foot.appendChild(el("a", linkAttrs("card-link", app.url), ctaLabel));
      body.appendChild(foot);

      card.appendChild(body);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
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

    var edgesFrag = document.createDocumentFragment();
    var nodesFrag = document.createDocumentFragment();
    var pillsFrag = document.createDocumentFragment();

    HEX_EDGES.forEach(function (pair) {
      var a = HEX_POSITIONS[pair[0]];
      var b = HEX_POSITIONS[pair[1]];
      if (!a || !b) { return; }
      var hot = pair[0] === state.activeSister || pair[1] === state.activeSister;
      edgesFrag.appendChild(svgEl("line", {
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
      nodesFrag.appendChild(g);

      var pill = el("button", {
        type: "button",
        className: "sister-pill" + (isSel ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSel ? "true" : "false"
      }, s.slot + ". " + s.name);
      pill.addEventListener("click", activate);
      pillsFrag.appendChild(pill);
    });

    edgesLayer.appendChild(edgesFrag);
    nodesLayer.appendChild(nodesFrag);
    pillBar.appendChild(pillsFrag);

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
      var platesFrag = document.createDocumentFragment();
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
        platesFrag.appendChild(card);
      });
      platesGrid.appendChild(platesFrag);
    }

    // 2. Compact Research Pillars
    var pillarsGrid = document.getElementById("pillarsGrid");
    if (pillarsGrid) {
      pillarsGrid.textContent = "";
      var pillarsFrag = document.createDocumentFragment();
      (state.data.pillars || []).forEach(function (p) {
        var card = el("article", { className: "pillar-card" });
        var top = el("div", { className: "pillar-top" });
        top.appendChild(el("span", { className: "pillar-repo" }, p.repo));
        top.appendChild(el("span", { className: "pillar-badge" }, p.badge || p.status || ""));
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
        var pLabel = (p.url && p.url.indexOf("http") === 0)
          ? "Open public repo ->"
          : (p.url && p.url.indexOf("./") === 0)
            ? "Launch tool ->"
            : "Explore details ->";
        card.appendChild(el("a", linkAttrs("card-link", p.url), pLabel));
        pillarsFrag.appendChild(card);
      });
      pillarsGrid.appendChild(pillarsFrag);
    }

    // 3. Public Hubs (Clean action labels - ZERO raw URLs!)
    var hubsGrid = document.getElementById("hubsGrid");
    if (hubsGrid) {
      hubsGrid.textContent = "";
      var hubsFrag = document.createDocumentFragment();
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
        hubsFrag.appendChild(card);
      });
      hubsGrid.appendChild(hubsFrag);
    }

    // 4. Compact Release Ledger
    var relGrid = document.getElementById("releasesGrid");
    if (relGrid) {
      relGrid.textContent = "";
      var relFrag = document.createDocumentFragment();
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
        relFrag.appendChild(row);
      });
      relGrid.appendChild(relFrag);
    }
  }

  function renderProTiers() {
    var grid = document.getElementById("proTiersGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    (state.data.interaction_tiers || []).forEach(function (t) {
      frag.appendChild(buildTierCard(t));
    });
    grid.appendChild(frag);
  }

  /* ========================================================================
     EVENTS & BOOTSTRAP (Theme, Nav, Aura & Copy delegated to ./chrome.js)
     ======================================================================== */
  function bindEvents() {
    // Hero & Inspector Chime buttons
    var heroChime = document.getElementById("heroChimeBtn");
    if (heroChime) {
      heroChime.addEventListener("click", function () { playChimeFor(findSister("zoe")); });
    }
    var inspChime = document.getElementById("playChimeBtn");
    if (inspChime) {
      inspChime.addEventListener("click", function () { playChimeFor(findSister(state.activeSister)); });
    }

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
    renderUnifiedDefense();
    renderAppsAndOs();
    renderHoneycomb();
    renderResearchHub();
    renderProTiers();
  }

  function init() {
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      var fallbackSerialized = JSON.stringify(FALLBACK_DATA);
      fetch("./sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.sisters) && json.sisters.length === 9) {
            if (JSON.stringify(json) === fallbackSerialized) {
              return;
            }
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
