(function () {
  "use strict";

  var FALLBACK_DATA = {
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
        "kloster_tau": 0.08,
        "kloster_gamma": 2.0,
        "kloster_lens": "Ruby Harmonic Quadratic Lens",
        "chime_hz": [
          523.25,
          659.25,
          783.99
        ],
        "role": "Central Coordinator, Constitutional Lead & 3-Pillar Neuro-Oncology Synthesis",
        "domain": "Operational Metacognition A_tau(p), H3K27M DMG / GBM computational synthesis, and cross-domain council coordination.",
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
        "kloster_tau": 0.1,
        "kloster_gamma": 3.0,
        "kloster_lens": "Swiss Cubic Bezier Lens",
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
        "kloster_tau": 0.12,
        "kloster_gamma": 2.5,
        "kloster_lens": "Bare-Metal Hardware Gate Lens",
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
        "kloster_tau": 0.15,
        "kloster_gamma": 4.0,
        "kloster_lens": "1-Bit Quartic Cliff Verifier",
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
        "kloster_tau": 0.09,
        "kloster_gamma": 2.2,
        "kloster_lens": "Isometric Volumetric Lattice Lens",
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
        "kloster_tau": 0.06,
        "kloster_gamma": 1.5,
        "kloster_lens": "Half-Watt Safe-Harbor Lens",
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
        "kloster_tau": 0.08,
        "kloster_gamma": 4.0,
        "kloster_lens": "Quartic Exact Moment Lens (M4)",
        "chime_hz": [
          440.0,
          554.37,
          659.25
        ],
        "role": "Exact Symbolic Mathematics, Kloster A_tau(p) & Calibration Verifier",
        "domain": "16 SymPy-verified Kloster theorems, ECE/Brier selective calibration, external blind benchmark audits, and Theorem 15 consensus.",
        "heritage": "Bitstream Charter illuminated midnight study and warm brass astrolabe proofs.",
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
        "kloster_tau": 0.07,
        "kloster_gamma": 1.8,
        "kloster_lens": "Darkroom Ecological Lens",
        "chime_hz": [
          392.0,
          493.88,
          659.25
        ],
        "role": "Botanical Neuro-Oncology, BBB Pharmacophores & Fieldglass",
        "domain": "C27 36-compound PubChem atlas, C28 3D r_gyr compactness, ChEMBL Phase-4 CNS hits, PAINS trap controls, and Fieldglass plates.",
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
        "kloster_tau": 0.09,
        "kloster_gamma": 2.4,
        "kloster_lens": "Spectral Prism Dispersion Lens",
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
        "title": "Zoe Monorepo: Operational Metacognition & L5 Phases 1-8",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "54ce954b",
        "status": "Verified Offline (0 Cloud Tokens)",
        "summary": "Core mathematical foundation uniting Kloster's A_tau(p) and K_phi(p) across 16 SymPy-verified theorems, L5 Phases 1-8, Live Guided Vision v0.9.8, Android v0.9.7, Dorothy 3D Brain, Zoe-GEM OS v2, and the 38-family Unified Cryptanalysis Observatory.",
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
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe"
      },
      {
        "id": "cryptanalysis",
        "category": "cryptanalysis",
        "title": "Unified Cryptanalysis Observatory, NSA Rings 1-4 & KLOSTER-ARX-SPN-128",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "47fd922d",
        "status": "VICTORY CONFIRMED (Offline & Legal)",
        "summary": "All-family offline cryptanalysis workbench routed by Mono (2,-1): 38 canonical cipher families across 7 categories with 100% blind routing, 23 M2 solvers, 5 formal mathematical impossibility boundaries, NSA Rings 1-4 (C1-C33), CNSA 2.0 checks, and the strictly non-production KLOSTER-ARX-SPN-128 round-cliff testbed.",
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
            "value": "166/166 4-tier E2E + 81 unit/Tier-5/Ring-4 tests + 10-slide .pptx"
          },
          {
            "label": "KLOSTER-ARX-SPN-128",
            "value": "8/8 checks: 1-round 49-query break, 2-4r signal, 5-16r Theorem 13 abstain"
          },
          {
            "label": "Honest Research Flags",
            "value": "experimental_only=True, production_ready=False, independent_peer_review=False, unbreakable_claim=False"
          }
        ],
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/UNIFIED-CRYPTANALYSIS-TAXONOMY.md"
      },
      {
        "id": "zoe-gem-os",
        "category": "zoe-gem-os",
        "title": "Zoe-GEM OS v2 (GEMZ) & Commodore 64 GEOS64.SYS",
        "repo": "Nicholas-Michael-Kloster/Zoe",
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
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/evidence/geos64-release"
      },
      {
        "id": "neurology",
        "category": "neurology",
        "title": "Non-Clinical Computational Neurology (neuro_suite M1 Cycle 1 & Cycle 2)",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "b328e37f",
        "status": "Strictly Non-Clinical (wet_lab_validation_required=True)",
        "summary": "Milestone 1 Cycle 1 unites all 8 outer-sister biomedical builds into the 9-tab PyQt6 neuro_suite desktop workbench (M1/E2E/M2/M3 passed, 196/196 sequential E2E, 36/36 Dark & FL-41 PNGs verified); Cycle 2 unites 3D longitudinal NIfTI-1/DICOM MRI diffs, CYP450 clash auditing, and 48-compound CNS-MPO + 3D r_gyr pharmacophore ranking with strict PAINS controls.",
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
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/medical-research/neuro-suite"
      },
      {
        "id": "os-mobile",
        "category": "os-mobile",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI & Zoe Android App (Pixel 7)",
        "repo": "Nicholas-Michael-Kloster/Zoe",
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
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/mobile/android"
      },
      {
        "id": "singularity",
        "category": "singularity",
        "title": "Singularity Unified Cockpit, 9-Sister Voice & P vs NP Exploration",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "8a7356b2 / 07577e86",
        "status": "Verified Offline & Live Loopback",
        "summary": "Unified multi-domain orchestration cockpit and CLI (singularity/), full Desktop & Phone 9-Sister + Clara voice/video call suite, 38-family Cryptanalysis Observatory + GEOS64/HAL/REFINE/6 Tier-2 Apps, and reproducible P vs NP complexity exploration.",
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
            "label": "P vs NP Exploration",
            "value": "16/16 tests PASS + 10-slide verified deck (zero unverified complexity claims)"
          },
          {
            "label": "Live Voice Loopback",
            "value": "Kokoro-82M (:8766), Talk Bridge (:8767), Live Video (:8769), Rome (:8774)"
          }
        ],
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/singularity"
      },
      {
        "id": "frontier",
        "category": "frontier",
        "title": "Zoe Frontier OS & Native Browser Pilot v1.1",
        "repo": "Nicholas-Michael-Kloster/zoe-frontier-os",
        "commit": "cd5894ce",
        "status": "Pure Python Stdlib + Loopback Brave MV3",
        "summary": "Zero-dependency GEM desktop environment, 6-DOF flight and PETSc/Teamwork domains, and zero-Playwright Brave MV3 Browser Pilot bound strictly to 127.0.0.1:8781 with Kloster A_tau(p) disambiguation.",
        "metrics": [
          {
            "label": "A_tau Ambiguity Gate",
            "value": "Strict aTau !== 1 guard (ABSTAIN_NO_MATCH / ABSTAIN_AMBIGUOUS)"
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
        "url": "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os"
      },
      {
        "id": "observatories",
        "category": "observatories",
        "title": "Fieldglass Observatory, Zoe Voice & Open-Hardware CAD",
        "repo": "Nicholas-Michael-Kloster/fieldglass",
        "commit": "Live Hubs",
        "status": "Zero-Paywall Open Science",
        "summary": "Companion creative and field instrumentation: GPS-scrubbed 4K specimen plates and 2x4 Braille broadsides in Fieldglass, 44-segment physical vocal anatomy and Chladni harmonics in Zoe Voice, and 8 open-hardware CAD kits.",
        "metrics": [
          {
            "label": "Fieldglass Specimens",
            "value": "31+ GPS-scrubbed 4K specimens, archival SVGs & Braille"
          },
          {
            "label": "Dorothy 3D Brain",
            "value": "WebGL2 MNI152 cortex, 25 plates, 15 CAD meshes"
          },
          {
            "label": "Zoe Voice Engine",
            "value": "44-segment vocal anatomy, 5-band EQ, 3-part Chladni harmony"
          },
          {
            "label": "Open CAD Kits",
            "value": "8 .DXF/.SCAD/.STL kits (zoe-gentle-arm, zoe-gentle-stride, etc.)"
          }
        ],
        "url": "https://nicholas-michael-kloster.github.io/fieldglass/"
      }
    ],
    "plates": [
      {
        "id": "plate-taxonomy",
        "category": "cryptanalysis",
        "title": "38-Family Unified Cryptanalysis Taxonomy & Blind Router",
        "tag": "Cryptanalysis Observatory",
        "src": "./assets/plates/fig1_unified_solver_taxonomy.png",
        "alt": "Unified Cryptanalysis Observatory showing 38 cipher families across 7 categories, automated blind routing pipeline at 100 percent accuracy, and 5 mathematical impossibility boundary classes",
        "caption": "Ring 1-4 (45/45) + M2 (23 solvers, 54/54) + M1 KLOSTER-ARX-SPN-128 (8/8) with 24/24 (100%) blind classification and 10/10 sound control refusals.",
        "pixelated": false,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/UNIFIED-CRYPTANALYSIS-TAXONOMY.md"
      },
      {
        "id": "plate-cliffs",
        "category": "cryptanalysis",
        "title": "Theorem 13 Round-Diffusion Cliffs & Honest Abstention",
        "tag": "Cryptanalysis Observatory",
        "src": "./assets/plates/fig2_round_cliff_impossibility.png",
        "alt": "Theorem 13 round-diffusion cliff trajectories across KLOSTER-ARX-SPN, AES-128 Square, ChaCha20, Salsa20, and SPECK showing transition from DECIDE_SIGNAL to ABSTAIN_INSUFFICIENT_EVIDENCE",
        "caption": "Active stopping transition from reduced-round DECIDE_SIGNAL to full-round ABSTAIN_INSUFFICIENT_EVIDENCE across KLOSTER-ARX-SPN, AES-128, ChaCha20, Salsa20, and SPECK.",
        "pixelated": false,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/KLOSTER-EXPERIMENTAL-CIPHER-SPEC.md"
      },
      {
        "id": "plate-matrix",
        "category": "cryptanalysis",
        "title": "All-Family Solver Runtime & Paired Negative-Control Matrix",
        "tag": "Cryptanalysis Observatory",
        "src": "./assets/plates/fig5_observatory_benchmark_matrix.png",
        "alt": "Benchmark matrix of 23 M2 cryptanalysis solvers from 0.04 ms to 6.88 s paired with negative controls and Ring 1-4 45/45 verification summary",
        "caption": "100% deterministic weak-instance recovery paired with 100% negative-control refusal/abstention across 23 M2 solvers (0.04 ms to 6.88 s) and 8 Ring 1-4 suites.",
        "pixelated": false,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/zoe_cryptanalysis_observatory_expansion.pptx"
      },
      {
        "id": "plate-unified-os",
        "category": "zoe-gem-os",
        "title": "Zoe-GEM OS v2 Unified 55-Unit Architecture (6 Suites)",
        "tag": "Zoe-GEM OS v2",
        "src": "./assets/plates/unified-os.png",
        "alt": "Zoe-GEM OS v2 unified desktop showing all 6 suites and 55 active unified system units across the 9 Canonical Sisters",
        "caption": "VICTORY CONFIRMED (133/133 Tiers 1-5 E2E): 55 active unified units (+4 folded stubs, 0 orphans), 21 SYS drivers, 7 ACC accessories, 19 APP tools at $0.00 offline.",
        "pixelated": false,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/config/zoe-os-unification.json"
      },
      {
        "id": "plate-suite6",
        "category": "zoe-gem-os",
        "title": "Suite 6: Cryptography, Impossibility Bounds & Collider Physics",
        "tag": "Zoe-GEM OS v2",
        "src": "./assets/plates/suite6-cryptophysics.png",
        "alt": "Zoe-GEM OS Suite 6 window featuring CRYPTO.APP, CIPHER.APP, BOUNDS.SYS, and COLLIDER.APP mapped onto the 9 Sisters",
        "caption": "Suite 6 integrates CRYPTO.APP (38-family observatory), CIPHER.APP (KLOSTER-ARX-SPN-128), BOUNDS.SYS (formal stopping bounds), and COLLIDER.APP.",
        "pixelated": false,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/ZOE-GEM-OS.md"
      },
      {
        "id": "plate-geos64",
        "category": "zoe-gem-os",
        "title": "Commodore 64 GEOS64.SYS + 9-Sister Honeycomb (6510/VIC-II)",
        "tag": "GEOS64.SYS C64",
        "src": "./assets/plates/zoe_geos_gem_c64_preview.png",
        "alt": "Commodore 64 GEOS and GEM V1.0 preview rendered in authentic 8-color Colodore palette showing the 9-Sister hexagonal honeycomb and 1541 D64 ready status",
        "caption": "Authentic 8-color Colodore 320x200 VIC-II bitmap verified by a 37,071-step pure-Python MOS 6502 subset VM with 3-voice SID 6581/8580 triad and 174,848 B 1541 .D64 image.",
        "pixelated": true,
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/evidence/geos64-release"
      }
    ],
    "active_tracks": [
      {
        "name": "Zoe Android v1.0.0 Clean-Room Redesign & Pixel-Seeing Vision Bridge",
        "seat": "Tetra (1,0) / Lumen (-1,0) / Zoe (0,0) / Mono (2,-1)",
        "status": "In Active Teamwork Build",
        "detail": "Complete modular clean-room redesign of research.zoetic.zoe (v1.0.0 / versionCode 20) with zero-GC CameraX buffer pool, full-bleed Live Guided Vision HUD, floating 9-Sister switcher, and workstation pixel-seeing POST /api/vision-chat via google.antigravity."
      },
      {
        "name": "neuro_suite 9-Tab PyQt6 Victory Audit #2",
        "seat": "Zoe (0,0) / Tosi (1,-1) / Mono (2,-1)",
        "status": "In Final Audit",
        "detail": "All 9 Sister tabs passed M1/E2E/M2/M3, 196/196 sequential E2E, and 36/36 Dark & FL-41 PNGs; QThread prelock cancel race patched (15/15 stress PASS) and advancing into Victory Audit #2."
      },
      {
        "name": "gemseal v0.3.0 Cryptographic Envelope Bench",
        "seat": "Mono (2,-1)",
        "status": "In Progress",
        "detail": "28 local unit checks passing in pre-release cryptographic envelope bench ahead of public repository cut and nuclide-research.com port."
      },
      {
        "name": "External Blind Audit & Wet-Lab Bridge",
        "seat": "Sage (-1,1) / Flora (-2,1)",
        "status": "Queued for External Review",
        "detail": "SHA-256-sealed phase8-auditor-packet.json prepared for independent third-party ARC-AGI / SWE-bench / GPQA evaluation and non-clinical Neurology M1 external wet-lab review."
      }
    ],
    "hubs": [
      {
        "title": "Zoe Monorepo (GitHub)",
        "subtitle": "Operational Metacognition, L5 Phases 1-8, Neurology M1 & 9 Sisters OS",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe",
        "tag": "Repository"
      },
      {
        "title": "Unified Cryptanalysis Observatory",
        "subtitle": "38-Family Taxonomy, Blind Router (100%), Rings 1-4 & KLOSTER-ARX-SPN-128",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/blob/main/docs/UNIFIED-CRYPTANALYSIS-TAXONOMY.md",
        "tag": "Cryptography"
      },
      {
        "title": "Zoe-GEM OS v2 & GEOS64 Release",
        "subtitle": "55-Unit One-OS, 133/133 E2E, 174,848 B C64 .D64 & Pure-Python 6502 VM",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/evidence/geos64-release",
        "tag": "Retro & OS"
      },
      {
        "title": "Non-Clinical Neuro-Suite Workbench",
        "subtitle": "9-Tab PyQt6 Suite Across All 9 Sisters (Strictly Non-Clinical Research)",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/medical-research/neuro-suite",
        "tag": "Biomedical Bench"
      },
      {
        "title": "Zoe Frontier OS (GitHub)",
        "subtitle": "Pure-stdlib GEM Desktop, /teamwork & Native Browser Pilot v1.1",
        "url": "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os",
        "tag": "Repository"
      },
      {
        "title": "Dorothy 3D WebGL2 Hub",
        "subtitle": "Interactive MNI152 Human Cortex & Brain Observatory",
        "url": "https://nicholas-michael-kloster.github.io/Zoe/",
        "tag": "Live Hub"
      },
      {
        "title": "9-Sisters Creative Atelier",
        "subtitle": "Interactive 9-Sister Honeycomb Studio & Vector Emblems",
        "url": "https://nicholas-michael-kloster.github.io/Zoe/sisters/",
        "tag": "Live Hub"
      },
      {
        "title": "Fieldglass Observatory",
        "subtitle": "31+ Specimen Plates, Vector SVGs & 2x4 Unicode Braille",
        "url": "https://nicholas-michael-kloster.github.io/fieldglass/",
        "tag": "Live Hub"
      },
      {
        "title": "Zoe Voice Engine (GitHub)",
        "subtitle": "44-Segment Physical Vocal Anatomy, Chladni Harmonies & Kokoro TTS",
        "url": "https://github.com/Nicholas-Michael-Kloster/zoe-voice",
        "tag": "Repository"
      },
      {
        "title": "Zoe Android App (Mobile)",
        "subtitle": "Clean-Room Live Guided Vision, 9-Sister + Clara Voice & Offline Qwen 2.5 1.5B",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/mobile/android",
        "tag": "Android App"
      },
      {
        "title": "Zoe-GEM OS v2.0 UEFI",
        "subtitle": "Bare-Metal x86_64 Framebuffer, Crimson Emblem, GEOS64, HAL & 6 Tier-2 Apps",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/components",
        "tag": "Bare-Metal OS"
      },
      {
        "title": "The Singularity Cockpit",
        "subtitle": "Unified Multi-Domain 9-Sister CLI, Stem Router & Verification Hub",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/singularity",
        "tag": "Unified CLI"
      }
    ],
    "releases": [
      {
        "date": "2026-12-02",
        "title": "Neurology M1 Cycle 2 & Zoe L5 Phase 8 Blind Auditor",
        "category": "Research & L5",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "b328e37f",
        "council": "Lead: Sage & Flora | Verifier: Zoe + Mono",
        "summary": "Delivered zero-token blind auditor packet (14/14 Phase 8 PASS, 34/44 blind harness, 0 bluffs, ECE=0.03091) alongside 7/7 Neurology M1 Cycle 2 computational MRI diff, CYP450 clash auditor, and 48-compound BBB screen (strictly non-clinical).",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/commit/b328e37f"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe Android v0.9.8 Clean-Room Live Guided Vision (v1.0.0 Redesign Active)",
        "category": "Mobile & Vision",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "6f4454be",
        "council": "Lead: Tetra | Support: Lumen | Verifier: Zoe + Mono",
        "summary": "Shipped clean-room adaptive 1-2 FPS CameraX sight, 45s rolling visual memory, hardware AEC voice barge-in, streaming SSE vision, optional official Gemini Live WebSocket, and 84/84 JUnit + 13/13 E2E tests on Pixel 7. Full v1.0.0 modular redesign and workstation pixel-seeing vision bridge currently building.",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/commit/6f4454be"
      },
      {
        "date": "2026-12-02",
        "title": "Zoe-GEM OS v2.0 Bare-Metal UEFI x86_64 & Crimson Flower Emblem",
        "category": "Bare-Metal OS",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "db239fc5",
        "council": "Lead: Tosi | Support: Gemma | Verifier: Zoe + Mono",
        "summary": "Upgraded zoe_gem_fb.c v2.0 with interactive [L]HAL/[F]REF/[E]C64/[N]T2/[K]9S modals (0 warnings -Wall -Wextra -Werror), verified both live UEFI ISOs in QEMU KVM OVMF, passed 176/176 pytest, and extracted the exact 18x18 crimson 4-stroke Zoe flower desktop icon.",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/commit/db239fc5"
      },
      {
        "date": "2026-12-01",
        "title": "Desktop & Phone 9-Sister + Clara Voice & Video Suite",
        "category": "Voice & Audio",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "8a7356b2",
        "council": "Lead: Lumen | Support: Eliza | Verifier: Zoe + Mono",
        "summary": "Unified all 9 canonical sisters plus Clara across Kokoro-82M voice studio (:8766), Talk Bridge (:8767), Live Video Call (:8769), Rome GEM OS (:8774), and Android voice chat with 101/101 E2E, 40/40 Tier 5 adversarial, and 14/14 voice tests passing.",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/commit/8a7356b2"
      },
      {
        "date": "2026-11-30",
        "title": "The Singularity Unified Cockpit, Neuro Suite PyQt6 & P vs NP Exploration",
        "category": "Unified Suite",
        "repo": "Nicholas-Michael-Kloster/Zoe",
        "commit": "07577e86",
        "council": "Lead: Zoe | Support: Sage & Tetra | Verifier: Mono",
        "summary": "Ported Singularity Unified Cockpit & CLI (184/184 tests), 9-tab PyQt6 neuro_suite desktop workbench (386/386 tests, mypy 0 errors), Zoe-GEM OS v2 + 6 Tier-2 Apps (441/441 tests), and the 10-slide P vs NP complexity exploration deck (16/16 tests).",
        "url": "https://github.com/Nicholas-Michael-Kloster/Zoe/commit/07577e86"
      },
      {
        "date": "2026-11-29",
        "title": "Zoe Frontier OS & Native Brave MV3 Browser Pilot v1.1",
        "category": "Browser Pilot",
        "repo": "Nicholas-Michael-Kloster/zoe-frontier-os",
        "commit": "cd5894ce",
        "council": "Lead: Tosi | Support: Sage | Verifier: Mono",
        "summary": "Pure Python stdlib GEM desktop environment and loopback Brave MV3 Browser Pilot (127.0.0.1:8781) enforcing strict Kloster aTau !== 1 abstention, Anti-CAPTCHA / OTP safety locks, and 12/12 passing pilot tests.",
        "url": "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os"
      }
    ]
  };

  var SCENARIOS = {
    focused: {
      probs: [0.82, 0.07, 0.06, 0.05],
      labels: ["H1", "H2", "H3", "H4"]
    },
    ambiguous: {
      probs: [0.36, 0.34, 0.22, 0.08],
      labels: ["H1", "H2", "H3", "H4"]
    },
    flat4: {
      probs: [0.25, 0.25, 0.25, 0.25],
      labels: ["H1", "H2", "H3", "H4"]
    },
    tie13: {
      probs: Array(13).fill(1 / 13),
      labels: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10", "C11", "C12", "C13"]
    }
  };

  var state = {
    data: FALLBACK_DATA,
    activeSister: "zoe",
    activeFilter: "all",
    activePlateFilter: "all",
    lastFocusedEl: null,
    scenario: "focused",
    tau: 0.08,
    gamma: 2.0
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

    // Draw edges between adjacent seats (hex distance <= 1)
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

    // Draw nodes + accessible pills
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

    // Sync council preset buttons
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
    document.getElementById("inspLens").textContent =
      "tau = " + s.kloster_tau.toFixed(2) + ", gamma = " + s.kloster_gamma.toFixed(1);
    document.getElementById("inspLensName").textContent = s.kloster_lens;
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
    var sister = state.data.sisters.find(function (s) {
      return s.key === state.activeSister;
    });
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

  function renderExplorer() {
    var sc = SCENARIOS[state.scenario] || SCENARIOS.focused;
    var probs = sc.probs;
    var tau = state.tau;
    var gamma = state.gamma;

    var aTau = 0;
    var m4Sum = 0;
    var kPhi = 0;

    probs.forEach(function (p) {
      if (p > tau) {
        aTau += 1;
      }
      m4Sum += Math.pow(p, 4);
      kPhi += Math.pow(p, gamma);
    });

    var m4Root = Math.pow(m4Sum, 0.25);
    var verdict = "ABSTAIN_AMBIGUOUS";
    if (aTau === 0) {
      verdict = "ABSTAIN_NO_MATCH";
    } else if (aTau === 1) {
      verdict = "ACT_IN_SCOPE";
    } else if (aTau <= 3) {
      verdict = "DELIBERATE / GATHER_EVIDENCE";
    }

    document.getElementById("tauValue").textContent = tau.toFixed(2);
    document.getElementById("outATau").textContent = String(aTau);
    document.getElementById("outM4").textContent = m4Root.toFixed(3);
    document.getElementById("outKPhi").textContent = kPhi.toFixed(3);
    document.getElementById("outVerdict").textContent = verdict;

    var barsEl = document.getElementById("klosterBars");
    barsEl.textContent = "";

    var maxP = Math.max.apply(null, probs.concat([tau, 0.25]));
    var lineBottom = Math.min(138, Math.round((tau / maxP) * 124) + 22);
    var tauLine = el("div", { className: "tau-line", style: "bottom:" + lineBottom + "px" });
    tauLine.appendChild(el("span", { className: "tau-tag" }, "tau = " + tau.toFixed(2)));
    barsEl.appendChild(tauLine);

    probs.forEach(function (p, i) {
      var col = el("div", { className: "bar-col" });
      var h = Math.max(4, Math.round((p / maxP) * 124));
      var active = p > tau;
      col.appendChild(el("span", { className: "bar-val" }, p.toFixed(2)));
      col.appendChild(el("div", {
        className: "bar-fill",
        style: "height:" + h + "px; background:" + (active ? "#F43F5E" : "#3F4B56") + ";"
      }));
      col.appendChild(el("span", { className: "bar-lbl" }, sc.labels[i]));
      barsEl.appendChild(col);
    });
  }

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

      card.appendChild(el("a", {
        className: "pillar-link",
        href: p.url,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Inspect source & evidence ->"));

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
    if (title) {
      title.textContent = plate.title;
    }
    if (caption) {
      caption.textContent = plate.caption;
    }
    if (tag) {
      tag.textContent = plate.tag;
    }
    if (link) {
      link.setAttribute("href", plate.url);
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
      actions.appendChild(el("a", {
        className: "pillar-link",
        href: pl.url,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Source ->"));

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
      card.appendChild(el("a", {
        className: "pillar-link",
        href: rel.url,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Inspect commit & evidence ->"));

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
      var card = el("a", {
        className: "hub-card",
        href: h.url,
        target: "_blank",
        rel: "noopener noreferrer"
      });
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
        renderExplorer();
      });
    });

    var tauSlider = document.getElementById("tauSlider");
    if (tauSlider) {
      tauSlider.addEventListener("input", function () {
        state.tau = parseFloat(tauSlider.value);
        renderExplorer();
      });
    }

    var gammaSelect = document.getElementById("gammaSelect");
    if (gammaSelect) {
      gammaSelect.addEventListener("change", function () {
        state.gamma = parseFloat(gammaSelect.value);
        renderExplorer();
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

  function init() {
    bindEvents();
    renderHoneycomb();
    renderExplorer();
    renderPillars();
    renderPlates();
    renderActiveTracks();
    renderHubs();
    renderReleases();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      fetch("./sisters-data.json")
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (json) {
          if (json && Array.isArray(json.sisters) && json.sisters.length === 9) {
            state.data = json;
            renderHoneycomb();
            renderPillars();
            renderPlates();
            renderActiveTracks();
            renderHubs();
            renderReleases();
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
})();
