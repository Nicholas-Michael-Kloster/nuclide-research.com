/* ==========================================================================
   nuclide-research.com/unified-architecture/app.js
   Unified Architecture Hub Controller
   Zero External CDNs | Zero innerHTML | Zero Math.exp | Zero Inline Styles
   Offline file:// & Sandboxed Embed Parity via FALLBACK_DATA
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var CHECKLIST_KEY = "nuclide_unified_arch_checklist_v1";

  /* __FALLBACK_DATA_START__ */
  var FALLBACK_DATA = {
    "contract": "nuclide-unified-architecture/v1",
    "title": "Nuclide Research & Zoe Unified Architecture Hub",
    "subtitle": "Three Public Front Doors, 33-Page Route Inventory, Five-Embodiment Simulator, Hardware Specification Index, 9-Sister Honeycomb Router, and Static Delivery Map",
    "updated_at": "2026-12-07T19:20:00Z",
    "constitutional": {
      "advisory_only": true,
      "clinical_action_authorized": false,
      "cure_claim": false,
      "wet_lab_validation_required": true,
      "sentience_claimed": false,
      "zoe_clone_claimed": false,
      "l5_agi_qualified": false,
      "epistemic_firewall": "measurement != evidence != belief update != action"
    },
    "council": [
      {
        "role": "Central Hub",
        "sister": "Zoe",
        "coords": "(0, 0)",
        "mandate": "Non-clinical constitutional governance & unified 3-door ecosystem synthesis"
      },
      {
        "role": "Lead",
        "sister": "Mono",
        "coords": "(2, -1)",
        "mandate": "IP lock, strict 'self' CSP firewall, SHA-384 Merkle manifest & ToS gate"
      },
      {
        "role": "Support",
        "sister": "Gemma",
        "coords": "(0, -1)",
        "mandate": "Nocturnal Obsidian & Daylight Vellum design tokens, WCAG AA/AAA & vector plates"
      },
      {
        "role": "Verifier",
        "sister": "Sage",
        "coords": "(-1, 1)",
        "mandate": "33-route inventory reconciliation, offline file:// parity & multi-viewport audit gates"
      }
    ],
    "front_doors": [
      {
        "id": "door-security-lab",
        "kicker": "Front Door 01 \u00b7 Security & Verification",
        "title": "AI Infrastructure Security Lab",
        "brand": "Nuclide Research \u00b7 nuclide-research.com",
        "summary": "Five top-level security pillars (Findings, Research, Disclosures, Tools, Map & Lab) unifying the DEADBUG tool-bus boundary protocol, Kevlar defense hardening, ABLATION 37+ ISA verification, CEROTTO, SafeConvert, Fieldglass Observatory, Nuclide Atlas, and the 6D Behavioral Color Framework.",
        "highlights": [
          "Five canonical navigation pillars with zero orphaned routes",
          "DEADBUG agent tool-bus security & Kevlar fail-closed proxy",
          "ABLATION, CEROTTO, SafeConvert & Fieldglass Observatory"
        ],
        "cta_label": "Explore Ablation + GEM Workbench",
        "cta_href": "../ablation/index.html"
      },
      {
        "id": "door-zoe-suite",
        "kicker": "Front Door 02 \u00b7 Creative Intelligence",
        "title": "Creative Intelligence / Zoe Research Suite",
        "brand": "Zoe Swellmark \u00b7 Five Unified Embodiments",
        "summary": "One deterministic research partner across five hardware and software scales: Zoe Box (AM-1 / GAM-1), Zoe Studio, Zoe Kernel, Zoe 64, and Zoe AZA. Combines Allan Variance IMU sensor-drift honesty with qualitative early-safety and late-mastery recovery lenses.",
        "highlights": [
          "Five embodiments sharing one advisory partner voice",
          "Allan Variance IMU drift uncertainty surfaced openly",
          "Qualitative early-safety vs. late-mastery lens tuning"
        ],
        "cta_label": "Open Zoe Conversation Room",
        "cta_href": "../zoe/index.html"
      },
      {
        "id": "door-assistive-hardware",
        "kicker": "Front Door 03 \u00b7 Anatomical Index 00-09",
        "title": "Assistive & Open-Hardware Systems",
        "brand": "Read-Only Browser Hardware Index",
        "summary": "Assistive hardware and ergonomic specifications spanning MZ-01 through MZ-09 and UCC-01. Each entry runs as a Read-Only Browser Preview showing dimensions, safety bounds, and open workbench profiles without raw CAD, binary, or formula files.",
        "highlights": [
          "Anatomical Index MZ-01, MZ-03, MZ-04, MZ-A4, UCC-01, MZ-09",
          "Read-Only Browser Preview: zero raw CAD, mesh, or APK downloads",
          "Open editions & partner integration manifests via /buy/"
        ],
        "cta_label": "Open Editions & Checksums",
        "cta_href": "../buy/index.html?track=autonomy"
      }
    ],
    "routes_inventory": [
      {
        "id": "R01",
        "legacy_route": "/",
        "title": "Findings & Executive Hub",
        "group": "Main nav",
        "consolidated_target": "index.html",
        "public_route": "index.html",
        "status": "Active Pillar",
        "notes": "Two-way Zoe | Ablation gateway and primary lab findings."
      },
      {
        "id": "R02",
        "legacy_route": "/library/",
        "title": "Research & Evidence Library",
        "group": "Main nav",
        "consolidated_target": "slides/index.html",
        "public_route": "slides/index.html",
        "status": "Active Pillar",
        "notes": "Nine verified research decks across eight scientific domains."
      },
      {
        "id": "R03",
        "legacy_route": "/disclosures/outcomes/",
        "title": "Disclosures & Advisory Outcomes",
        "group": "Main nav",
        "consolidated_target": "values/index.html",
        "public_route": "values/index.html",
        "status": "Active Pillar",
        "notes": "No-Deception pledge, Epistemic Firewall, and 10 Constitutional Articles."
      },
      {
        "id": "R04",
        "legacy_route": "/tools/",
        "title": "Security & Analysis Tools",
        "group": "Main nav",
        "consolidated_target": "ablation/index.html",
        "public_route": "ablation/index.html",
        "status": "Active Pillar",
        "notes": "Ablation v3.0 + GEM 37+ ISA workbench and 620 module docs."
      },
      {
        "id": "R05",
        "legacy_route": "/map/",
        "title": "Map & Interactive Autonomy Lab",
        "group": "Main nav",
        "consolidated_target": "autonomy-lab/index.html",
        "public_route": "autonomy-lab/index.html",
        "status": "Active Pillar",
        "notes": "Normalized evaluation rulers, tomography scanner, and showcase hub."
      },
      {
        "id": "R06",
        "legacy_route": "/about/",
        "title": "Lab Charter & Constitutional Scope",
        "group": "Footer",
        "consolidated_target": "values/index.html#constitutionArticles",
        "public_route": "values/index.html",
        "status": "Footer Consolidated",
        "notes": "Organizational charter and non-clinical research boundaries."
      },
      {
        "id": "R07",
        "legacy_route": "/governance/",
        "title": "Constitutional Governance & Invariants",
        "group": "Footer",
        "consolidated_target": "values/index.html#invariantsGrid",
        "public_route": "values/index.html",
        "status": "Footer Consolidated",
        "notes": "Seven non-negotiable invariants enforced across all routes."
      },
      {
        "id": "R08",
        "legacy_route": "/licensing/",
        "title": "Direct Research & Engineering Contact",
        "group": "Footer",
        "consolidated_target": "buy/index.html?track=autonomy",
        "public_route": "buy/index.html",
        "status": "Footer Consolidated",
        "notes": "Open editions, environment manifests, and hardware specs."
      },
      {
        "id": "R09",
        "legacy_route": "/checksums/",
        "title": "SHA-384 Merkle & Integrity Manifest",
        "group": "Footer",
        "consolidated_target": "buy/index.html#downloads",
        "public_route": "buy/index.html",
        "status": "Footer Consolidated",
        "notes": "Live verification manifest and SHA256SUMS.site checks."
      },
      {
        "id": "R10",
        "legacy_route": "/contact/",
        "title": "Direct Research & Licensing Contact",
        "group": "Footer",
        "consolidated_target": "buy/index.html",
        "public_route": "buy/index.html",
        "status": "Footer Consolidated",
        "notes": "Direct email channels (zoe@ and ablation@nuclide-research.com)."
      },
      {
        "id": "R11",
        "legacy_route": "/privacy/",
        "title": "Zero-Telemetry Privacy Posture",
        "group": "Footer",
        "consolidated_target": "values/index.html",
        "public_route": "values/index.html",
        "status": "Footer Consolidated",
        "notes": "Static zero-CDN architecture with strict connect-src 'self'."
      },
      {
        "id": "R12",
        "legacy_route": "/accessibility/",
        "title": "WCAG AA/AAA Dual-Theme Ergonomics",
        "group": "Footer",
        "consolidated_target": "unified-architecture/index.html",
        "public_route": "unified-architecture/index.html",
        "status": "Footer Consolidated",
        "notes": "Nocturnal Obsidian & Daylight Vellum >=44px hit-target standard."
      },
      {
        "id": "R13",
        "legacy_route": "/corpus/",
        "title": "Legacy Corpus Archive",
        "group": "Orphaned",
        "consolidated_target": "slides/index.html",
        "public_route": "slides/index.html",
        "status": "Merged to Research",
        "notes": "Reconciled into 9 Slide Decks Across 8 Research Areas."
      },
      {
        "id": "R14",
        "legacy_route": "/discoveries/",
        "title": "Legacy Discoveries Feed",
        "group": "Orphaned",
        "consolidated_target": "zoe/index.html",
        "public_route": "zoe/index.html",
        "status": "Merged to Zoe Room",
        "notes": "Consolidated into multi-turn Zoe conversation threads."
      },
      {
        "id": "R15",
        "legacy_route": "/track/",
        "title": "Legacy Telemetry Tracker",
        "group": "Orphaned",
        "consolidated_target": "gam1-biomechanics/index.html",
        "public_route": "gam1-biomechanics/index.html",
        "status": "Merged to GAM-1",
        "notes": "Reconciled into the GAM-1 Biomechanics & Spatial Bench."
      },
      {
        "id": "R16",
        "legacy_route": "/visorbishop/",
        "title": "Visor & Ambient Vision Prototype",
        "group": "Orphaned",
        "consolidated_target": "unified-architecture/index.html#embodiment-studio",
        "public_route": "unified-architecture/index.html",
        "status": "Merged to Zoe AZA",
        "notes": "Unified under the Smart Eyewear / Ambient Vision Bridge."
      },
      {
        "id": "R17",
        "legacy_route": "/engage/",
        "title": "Legacy Collaboration Portal",
        "group": "Orphaned",
        "consolidated_target": "blueprint/index.html",
        "public_route": "blueprint/index.html",
        "status": "Merged to Blueprint",
        "notes": "Reconciled into the 4-Form Collaborative Blueprint & Voice Lab."
      },
      {
        "id": "R18",
        "legacy_route": "/services/",
        "title": "Legacy Services & Integration Brief",
        "group": "Orphaned",
        "consolidated_target": "buy/index.html?track=autonomy",
        "public_route": "buy/index.html",
        "status": "Merged to Buy",
        "notes": "Consolidated into Hardware Partner & Site Integration Kits."
      },
      {
        "id": "R19",
        "legacy_route": "/editorial-folio/",
        "title": "Legacy Editorial Folio Showcase",
        "group": "Orphaned",
        "consolidated_target": "poetic-resonance/index.html",
        "public_route": "poetic-resonance/index.html",
        "status": "Merged to Resonance",
        "notes": "Reconciled into the Line Cadence & Meter & Creative Director studio."
      },
      {
        "id": "R20",
        "legacy_route": "/console-legacy/",
        "title": "Legacy 8-Bit Console Stub",
        "group": "Orphaned",
        "consolidated_target": "autonomy64/index.html",
        "public_route": "autonomy64/index.html",
        "status": "Merged to Zoe 64",
        "notes": "Upgraded into Autonomy Console 64 & Universal Kernel lockstep."
      },
      {
        "id": "R21",
        "legacy_route": "/search-index.json",
        "title": "Deterministic Site Search & Integrity",
        "group": "System",
        "consolidated_target": "search-index.json",
        "public_route": "search-index.json",
        "status": "System Manifest",
        "notes": "33-route offline directory, 33-route sitemap.xml, and SHA-384 Merkle tree."
      }
    ],
    "embodiments": [
      {
        "id": "zoe-box",
        "name": "Zoe Box",
        "form": "Edge SoM (GAM-1 / AM-1)",
        "channel": "Wired CAN, IMU & Heart-Rate Sync",
        "summary": "Fanless bedside edge unit synchronizing multimodal sensors locally and gating unstable episodes without network dependencies.",
        "c64_tag": "ZOE BOX GAM-1 EDGE"
      },
      {
        "id": "zoe-studio",
        "name": "Zoe Studio",
        "form": "Tablet & Offline Web Workbench",
        "channel": "Static Local Cartridge Viewer",
        "summary": "Calm, legible visual studio translating qualitative movement coverage and drift intervals into shared session choices.",
        "c64_tag": "ZOE STUDIO OFFLINE"
      },
      {
        "id": "zoe-kernel",
        "name": "Zoe Kernel",
        "form": "6-Runtime Deterministic Engine",
        "channel": "Bit-Exact Cross-Platform Core",
        "summary": "Zero-heap deterministic runtime ensuring identical qualitative zone classification across mobile, desktop, and 8-bit targets.",
        "c64_tag": "ZOE KERNEL LOCKSTEP"
      },
      {
        "id": "zoe-64",
        "name": "Zoe 64",
        "form": "40-Column PETSCII CRT Console",
        "channel": "Compact 8-Bit Cartridge Readout",
        "summary": "Minimalist 40-column display proving that clear, respectful research collaboration requires only kilobytes of memory.",
        "c64_tag": "ZOE 64 PETSCII CRT"
      },
      {
        "id": "zoe-aza",
        "name": "Zoe AZA",
        "form": "Mobile & Ambient Eyewear Bridge",
        "channel": "Smart Eyewear / Ambient Vision Bridge",
        "summary": "Lightweight portable terminal and ambient eyewear bridge surfacing quiet, non-coercive cues on the move.",
        "c64_tag": "ZOE AZA AMBIENT"
      }
    ],
    "domains": [
      {
        "id": "knee-exo",
        "label": "Knee Exoskeleton Gait",
        "count_label": "184 steps",
        "unit": "steps",
        "base_count": 184,
        "sensor_note": "Bilateral knee encoders, foot IMUs, and Allan Variance IMU drift guard active."
      },
      {
        "id": "ankle-exo",
        "label": "Ankle Exoskeleton Gait",
        "count_label": "162 strides",
        "unit": "strides",
        "base_count": 162,
        "sensor_note": "Swing toe clearance, push-off symmetry, and ankle load telemetry active."
      },
      {
        "id": "arm-robot",
        "label": "Upper-Limb Rehab Robot",
        "count_label": "96 reaches",
        "unit": "reaches",
        "base_count": 96,
        "sensor_note": "Endpoint smoothness, trunk compensation check, and assist share active."
      },
      {
        "id": "wheelchair",
        "label": "Powered Wheelchair Driving",
        "count_label": "48 segments",
        "unit": "segments",
        "base_count": 48,
        "sensor_note": "Corridor smoothness, shared obstacle safeguard, and turn pacing active."
      },
      {
        "id": "sit-to-stand",
        "label": "Non-Exo Sit-to-Stand",
        "count_label": "60 reps",
        "unit": "reps",
        "base_count": 60,
        "sensor_note": "Pelvic IMU rise symmetry, transfer stability, and cadence consistency active."
      }
    ],
    "quality_levels": [
      {
        "id": "low",
        "label": "Low",
        "acceptable_pct": 44,
        "good_pct": 22,
        "mastery_pct": 6,
        "zone_label": "FOUNDATION FOCUS",
        "avar_note": "Allan Variance IMU drift window: +/- 1.8 deg over 10 min block; prioritize stability checks before pacing."
      },
      {
        "id": "developing",
        "label": "Developing",
        "acceptable_pct": 74,
        "good_pct": 48,
        "mastery_pct": 14,
        "zone_label": "DEVELOPING ZONE",
        "avar_note": "Allan Variance IMU drift window: +/- 1.2 deg; steady baseline forming across mid-block turns."
      },
      {
        "id": "good",
        "label": "Good",
        "acceptable_pct": 88,
        "good_pct": 68,
        "mastery_pct": 24,
        "zone_label": "GOOD ZONE",
        "avar_note": "Allan Variance IMU drift window: +/- 0.8 deg; strong repeatable rhythm with low compensatory strain."
      },
      {
        "id": "high-mastery",
        "label": "High Mastery",
        "acceptable_pct": 96,
        "good_pct": 84,
        "mastery_pct": 46,
        "zone_label": "HIGH MASTERY",
        "avar_note": "Allan Variance IMU drift window: +/- 0.5 deg; high-consistency independent execution ready for light dual-task trials."
      }
    ],
    "hardware_systems": [
      {
        "code": "MZ-01",
        "name": "Spinal Titanium Corset",
        "domain": "Anatomical Index 01 \u00b7 Thoracic & Lumbar Support",
        "spec_summary": "Read-Only Browser Preview of structural lattice dimensions, load-distribution bounds, and clinical fit checkpoints.",
        "license_tier": "6-RUNTIME 0-ULP SDK \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "code": "MZ-03",
        "name": "Kinetic Calibration Cuff",
        "domain": "Anatomical Index 03 \u00b7 Forearm & Wrist Telemetry",
        "spec_summary": "Dual-IMU strap geometry with Allan Variance bias floor calibration and quick-release ergonomic latch.",
        "license_tier": "6-RUNTIME 0-ULP SDK \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "code": "MZ-04",
        "name": "Phalanx Stabilizer Rings",
        "domain": "Anatomical Index 04 \u00b7 Fine Grip & Finger Alignment",
        "spec_summary": "Low-profile articulated ring kinematics engineered for tremor damping and neutral joint tracking.",
        "license_tier": "TOMOGRAPHY BENCH \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "code": "MZ-A4",
        "name": "D'Manus-5 Hand",
        "domain": "Anatomical Index A4 \u00b7 Five-Digit Tendon Assembly",
        "spec_summary": "Compliant five-finger assistive actuator reference spec with non-backdrivable safety stops and force telemetry.",
        "license_tier": "VESSEL & HARDWARE KIT \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "code": "UCC-01",
        "name": "Universal Core Capsule & Assistive Jewelry",
        "domain": "Anatomical Index 00 \u00b7 Wearable Sensor Enclosure",
        "spec_summary": "Sub-18g sealed IMU/BLE capsule housed inside discreet everyday wearable forms for longitudinal observation.",
        "license_tier": "6-RUNTIME 0-ULP SDK \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "code": "MZ-09",
        "name": "Prosthetic Eye Collection",
        "domain": "Anatomical Index 09 \u00b7 Orbital & Gaze Aesthetics",
        "spec_summary": "Biocompatible scleral form specifications and ambient gaze-alignment calibration protocol.",
        "license_tier": "VESSEL & HARDWARE KIT \u00b7 Open Edition",
        "buy_href": "../buy/index.html?track=autonomy"
      }
    ],
    "security_upgrades": [
      {
        "id": "SEC-01",
        "system": "DEADBUG + Kevlar Defense",
        "scope": "Agent Tool-Bus Security & Proxy",
        "detail": "Fail-closed boundary proxy inspecting tool-bus payloads, enforcing outbound DLP, and blocking unverified side effects.",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "id": "SEC-02",
        "system": "+6 Toolchain Additions",
        "scope": "Static & Symbolic Binary Verification",
        "detail": "Extended ABLATION 37+ ISA lifting, CEROTTO validation, SafeConvert sanitizers, and Fieldglass Observatory telemetry.",
        "buy_href": "../buy/index.html?track=ablation"
      },
      {
        "id": "SEC-03",
        "system": "Behavioral Tomography & 6D Color Framework",
        "scope": "Non-Invasive Black-Box Evaluation",
        "detail": "Multi-world behavioral slicing paired with the 6D Behavioral Color Framework and Nuclide Atlas signature profiles.",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "id": "SEC-04",
        "system": "Build Pipeline Hygiene",
        "scope": "Zero-CDN CSP & SHA-384 Merkle Sealing",
        "detail": "Deterministic offline verification, zero inline style/script policies, and automated ToS/secret-hygiene gates.",
        "buy_href": "../buy/index.html?track=autonomy"
      },
      {
        "id": "SEC-05",
        "system": "Generative Instruments",
        "scope": "Zoe Swellmark Creative Studio",
        "detail": "Clean-room prosodic resonance scoring, 10-law Creative Director audit, and measured-confidence copy linting.",
        "buy_href": "../buy/index.html?track=zoe"
      }
    ],
    "dual_host_layers": [
      {
        "layer": "Layer 1 \u00b7 Static Edge Hosting",
        "role": "Primary Public Canonical Origin (nuclide-research.com)",
        "controls": "Strict CSP 'self', HSTS preload, X-Content-Type-Options nosniff, SHA-384 Merkle manifest, zero external CDNs.",
        "routes": "All 33 HTML routes & JSON manifests"
      },
      {
        "layer": "Layer 2 \u00b7 Collaborative Workspace Full-Page Embeds",
        "role": "Sandboxed Single-File Interactive Portals",
        "controls": "33 deterministic static HTML routes and self-contained workspace embeds with inline fallback parity, cross-window top-navigation links, and zero remote fetches.",
        "routes": "33 HTML routes (overview, labs, papers, portfolio, word uniqueness, poems & showcases)"
      },
      {
        "layer": "Layer 3 \u00b7 Open Editions & Checksums",
        "role": "Open Editions, Setup Commands & SHA-384 Checksums",
        "controls": "Client-side environment manifests, SHA-384 Merkle checksums, and read-only browser previews with zero raw CAD, STL, APK, or formula files.",
        "routes": "buy/index.html?track=autonomy"
      },
      {
        "layer": "Layer 4 \u00b7 DNS, Verification & Constitutional Guardrails",
        "role": "Domain Provenance & Epistemic Firewall",
        "controls": "Canonical DNS records, robots.txt, 33-route sitemap.xml, and 7 visible constitutional invariants on every page.",
        "routes": "sitemap.xml + integrity.json + SHA256SUMS.site"
      }
    ],
    "checklist_items": [
      {
        "id": "chk-csp",
        "title": "Strict 'self' Content Security Policy Verified",
        "detail": "Confirm zero external CDNs, zero inline <style> blocks, zero style= attributes, and zero on*= handlers across all 33 HTML routes."
      },
      {
        "id": "chk-ip-lock",
        "title": "Read-Only Browser Preview & Open Editions Manifest Confirmed",
        "detail": "Verify zero raw CAD/STL/APK/formula exports and confirm all edition and partner links route cleanly to /buy/."
      },
      {
        "id": "chk-routes",
        "title": "33-Route Inventory Reconciled Across 33 HTML Routes",
        "detail": "Confirm zero orphaned legacy paths, synchronized search-index.json (33 HTML routes), and complete 33-route sitemap.xml coverage."
      },
      {
        "id": "chk-offline",
        "title": "Offline file:// & Sandboxed Embed Parity Verified",
        "detail": "Confirm deterministic FALLBACK_DATA hydration in app.js with zero reliance on network fetches during sandboxed execution."
      },
      {
        "id": "chk-wcag",
        "title": "Nocturnal & Daylight Vellum WCAG AA/AAA Contrast",
        "detail": "Verify >=4.5:1 body contrast, >=44px primary buttons, 1.5-1.7 line-height, <=75ch measure, and zero horizontal overflow at 375px."
      },
      {
        "id": "chk-merkle",
        "title": "SHA-384 Merkle Root & ToS Hygiene Sealed",
        "detail": "Run reseal.py, full Node & Playwright suites, and read-only ToS audit before committing and pushing."
      }
    ],
    "dual_model_medical_bridge": {
      "contract": "nuclide-dual-model-medical-bridge/v1",
      "title": "Dual-Model Medical Vision-Language & 1M-Context Consensus Bridge",
      "source_commit": "3c98b98748fab83b69af66157b8883cdc77b4655",
      "updated_at": "2026-12-05T01:15:00Z",
      "verification": {
        "tests_passed": "71/71",
        "new_bridge_and_regression_tests": 13,
        "integrated_suite_tests": 58,
        "cli_and_desktop_smoke": "pass",
        "receipt_algorithm": "SHA-384"
      },
      "security_and_safety": {
        "default_execution_mode": "offline_deterministic_zero_cloud_calls",
        "loopback_only_server_guard": true,
        "fail_closed_cdr_and_dlp": true,
        "redirect_and_response_cap_bytes": 2097152,
        "request_cap_bytes": 4194304,
        "untrusted_context_isolation": true,
        "optional_botanical_orchid_lens": true
      },
      "interfaces": [
        "Zoe Web Atelier multimodal bridge view",
        "Zoe Unified CLI status, run, and loopback serve subcommands",
        "Zoe Desktop local workbench panel"
      ],
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false
      }
    },
    "nine_sisters_hex_grid": [
      {
        "id": "zoe",
        "name": "Zoe",
        "signet": "ruby",
        "coords": [
          0,
          0
        ],
        "ring": 0,
        "role": "Central Hub - Creative Intelligence & Constitutional Synthesis",
        "mandate": "Synthesizes non-clinical constitutional invariants, Answer/Ask/Abstain epistemic gates, and cross-domain research threads.",
        "triad_hz": [
          523.25,
          659.25,
          783.99
        ],
        "route": "zoe/index.html",
        "route_label": "Open Zoe Conversation Room"
      },
      {
        "id": "gemma",
        "name": "Gemma",
        "signet": "gem3",
        "coords": [
          0,
          -1
        ],
        "ring": 1,
        "role": "GEM 3.0 Vector Geometry & Dual-Theme Layout",
        "mandate": "Drafts 300-DPI GEM 3.0 / Artline vector plates, Swiss typographic grids, and Nocturnal / Daylight Vellum WCAG AA/AAA tokens.",
        "triad_hz": [
          587.33,
          739.99,
          880.0
        ],
        "route": "gem1986/index.html",
        "route_label": "Open DRI GEM (1986) Workstation"
      },
      {
        "id": "tosi",
        "name": "Tosi",
        "signet": "atari",
        "coords": [
          1,
          -1
        ],
        "ring": 1,
        "role": "Bare-Metal UEFI OS, Hardware Watchdogs & Edge Stack",
        "mandate": "Verifies bare-metal UEFI boot paths, Linux runtime isolation, hardware watchdogs, and multi-language C++/C99/Rust edge parity.",
        "triad_hz": [
          392.0,
          493.88,
          587.33
        ],
        "route": "edge-stack/index.html",
        "route_label": "Open Multi-Language Edge Stack"
      },
      {
        "id": "mono",
        "name": "Mono",
        "signet": "sm124",
        "coords": [
          2,
          -1
        ],
        "ring": 2,
        "role": "SM124 1-Bit Formal Verifier, SHA-384 Receipts & Firewall",
        "mandate": "Enforces strict 'self' CSP boundaries, Read-Only Browser Previews, solver output boundaries, SHA-384 Merkle receipts, and fail-closed safety gates across every release.",
        "triad_hz": [
          440.0,
          523.25,
          659.25
        ],
        "route": "ablation/index.html",
        "route_label": "Open Ablation + GEM Workbench"
      },
      {
        "id": "tetra",
        "name": "Tetra",
        "signet": "tetris",
        "coords": [
          1,
          0
        ],
        "ring": 1,
        "role": "3D MNI152 Biomechanics, Lattice Kinematics & GAM-1",
        "mandate": "Models volumetric MNI152/CCFv3 meshes, watertight parametric CAD bounds, and GAM-1 multi-limb biomechanics kinematics.",
        "triad_hz": [
          659.25,
          830.61,
          987.77
        ],
        "route": "gam1-biomechanics/index.html",
        "route_label": "Open GAM-1 Biomechanics Bench"
      },
      {
        "id": "eliza",
        "name": "Eliza",
        "signet": "dos",
        "coords": [
          0,
          1
        ],
        "ring": 1,
        "role": "Ultra-Light <5 ms Offline Gear-1 Safe-Mode Engine",
        "mandate": "Provides deterministic sub-5 ms Gear-1 offline triage, compact 8-bit cartridge telemetry, and zero-network safe-mode continuity.",
        "triad_hz": [
          349.23,
          440.0,
          523.25
        ],
        "route": "autonomy64/index.html",
        "route_label": "Open Autonomy Console 64"
      },
      {
        "id": "sage",
        "name": "Sage",
        "signet": "hat",
        "coords": [
          -1,
          1
        ],
        "ring": 1,
        "role": "Symbolic Math Verification, Calibration & Proof Synthesis",
        "mandate": "Validates exact symbolic quadrature, < 1e-12 cross-language numerical parity, and multi-world behavioral tomography calibration.",
        "triad_hz": [
          554.37,
          659.25,
          830.61
        ],
        "route": "autonomy-lab/index.html",
        "route_label": "Open Autonomy Lab"
      },
      {
        "id": "flora",
        "name": "Flora",
        "signet": "sprout",
        "coords": [
          -2,
          1
        ],
        "ring": 2,
        "role": "Botanical Neuro-Oncology Screens & Negative Controls",
        "mandate": "Tracks computational botanical screens, PAINS negative-control ledgers, bio-bert sequence homologs, and CellGemma / Fieldglass non-clinical workflows.",
        "triad_hz": [
          392.0,
          523.25,
          659.25
        ],
        "route": "research-universe/index.html",
        "route_label": "Open Research Universe"
      },
      {
        "id": "lumen",
        "name": "Lumen",
        "signet": "prism",
        "coords": [
          -1,
          0
        ],
        "ring": 1,
        "role": "470-940 nm Spectral Optics, Voice EQ & Prosodic Resonance",
        "mandate": "Bridges 470-940 nm spectral optics, 5-band voice equalization, cymatics, and clean-room prosodic resonance evaluation.",
        "triad_hz": [
          523.25,
          659.25,
          987.77
        ],
        "route": "poetic-resonance/index.html",
        "route_label": "Open Line Cadence & Meter Analyzer"
      }
    ],
    "council_presets": [
      {
        "id": "starter-site-integration",
        "label": "Starter Site Integration",
        "lead": "sage",
        "support": "gemma",
        "verifier": "mono",
        "summary": "Coordinates offline JSON/JS fallback parity, dual-theme WCAG AA/AAA layout tokens, strict 'self' CSP compliance, and SHA-384 Merkle manifest resealing across all 33 static routes."
      },
      {
        "id": "dual-model-consensus-bridge",
        "label": "Dual-Model Consensus Bridge",
        "lead": "zoe",
        "support": "flora",
        "verifier": "mono",
        "summary": "Routes multimodal vision-language and 1M-context consensus synthesis behind loopback-only SSRF guards, fail-closed CDR/DLP, [UNTRUSTED_CONTEXT] isolation, and SHA-384 receipts (71/71 tests passing)."
      },
      {
        "id": "vector-layout-300dpi",
        "label": "300-DPI Vector & Layout",
        "lead": "gemma",
        "support": "tetra",
        "verifier": "sage",
        "summary": "Aligns GEM 3.0 / Artline vector geometry, MNI152 and GAM-1 spatial lattice slicing, Nocturnal and Daylight Vellum token parity, and zero-residual algebraic verification."
      },
      {
        "id": "offline-safe-mode-triage",
        "label": "Offline Safe-Mode Triage",
        "lead": "eliza",
        "support": "tosi",
        "verifier": "mono",
        "summary": "Guarantees deterministic sub-5 ms Gear-1 fallback execution, bare-metal watchdog recovery, and fail-closed epistemic abstention with zero remote network calls."
      }
    ],
    "workspace_bridge_readiness": {
      "contract": "nuclide-workspace-bridge-readiness/v1",
      "title": "Single-File Embed & Cross-Architecture Readiness Bridge",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "updated_at": "2026-12-06T22:15:00Z",
      "integration_tests_passed": "26/26",
      "readiness_checks_pass": 16,
      "readiness_checks_missing_optional": 3,
      "readiness_checks_fail": 0,
      "readiness_checks_total": 19,
      "portal_size_bytes": 19067,
      "architectures": [
        "x86_64",
        "aarch64"
      ],
      "zero_cdn_single_file_embed": true,
      "iframe_safe_storage_fallback": true,
      "strict_self_isolated_routes": [
        "/buy/**",
        "/values/**"
      ],
      "embed_csp_policy": "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';",
      "unified_surfaces": [
        "Zoe Web Atelier single-file portal and CSP validator",
        "Zoe Unified CLI readiness and portal validation subcommands",
        "Zoe Desktop local readiness and validation panel",
        "Local stdio JSON-RPC workspace bridge server"
      ],
      "hygiene_and_safety": {
        "zero_external_cdns": true,
        "zero_em_dashes": true,
        "secrets_leaked": 0,
        "offline_fallback_parity": true
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    },
    "unified_constellation": {
      "contract": "nuclide-unified-constellation/v1",
      "title": "Unified Multimodal, Bio-Sequence & Botanical Constellation Hub",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "constellation_baseline_commit": "2574df77ab36916a778541d23ceb4e77bc350b5d",
      "updated_at": "2026-12-06T22:15:00Z",
      "verification": {
        "tests_passed": "89/89",
        "mindful_facetime_tests_passed": "47/47",
        "workspace_bridge_tests_passed": "26/26",
        "sealed_orbit_manifest_verified": "47/47",
        "tos_secret_audit_findings": 0,
        "cached_local_models_count": 4,
        "botanical_orchid_atlas_entries": 10,
        "receipt_algorithm": "SHA-384"
      }
    },
    "mindful_facetime_studio": {
      "contract": "nuclide-mindful-facetime-studio/v1",
      "title": "Mindful FaceTime & Guided Vision Studio",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "updated_at": "2026-12-06T22:15:00Z",
      "verification": {
        "tests_passed": "47/47",
        "test_breakdown": "35 unit + 3 Playwright E2E + 9 challenger",
        "offline_simulation_mode": true,
        "cloud_cost_usd": 0.0,
        "console_404_errors": 0,
        "receipt_algorithm": "SHA-384"
      },
      "three_gear_architecture": {
        "gear_1_rest": "Cached ambient resting loop at 0.5 fps low-resolution framing (64 tokens/frame, 32 tok/sec)",
        "gear_2_guided_vision": "Mindfulness Gate framing lock escalating from 64-token LOW cueing (ASK) to 256-token HIGH 2x2 zoomed inspection (ANSWER)",
        "gear_3_spatial_burst": "Bounded 48 KB JPEG seed compression ladder, 720p spatial frames with 48 kHz stereo Foley ducking (-11 dB over 24 kHz mono voice), and 75s coherence handoff / 15s idle auto-teardown"
      },
      "security_and_safety": {
        "default_execution_mode": "offline_zero_cost_simulation",
        "loopback_only_server_guard": true,
        "zero_external_cdns": true,
        "zero_browser_api_keys": true,
        "max_seed_image_bytes": 49152,
        "coherence_handoff_seconds": 75,
        "idle_auto_sleep_seconds": 15,
        "mindfulness_gate_states": [
          "ANSWER",
          "ASK",
          "ABSTAIN"
        ]
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false,
        "external_actions": 0
      }
    },
    "documentation_encyclopedia": {
      "contract": "nuclide-documentation-encyclopedia/v1",
      "title": "Unified Documentation Hub & Zoe Desktop Encyclopedia",
      "source_commit": "d660cafbd302f79869ac6a1a6bb4828bbd4e8443",
      "updated_at": "2026-12-06T23:38:00Z",
      "verification": {
        "volumes_count": 7,
        "chapters_count": 95,
        "commands_indexed": 951,
        "doc_audit_coverage_pct": 100.0,
        "doc_audit_items": "297/297",
        "verified_paths": "198/198",
        "markdown_book_bytes": 1778475,
        "interactive_html_bytes": 5801830,
        "monorepo_tests_passed": "30/30 pytest + 47/47 sealed orbit",
        "design_laws_passed": "10/10",
        "zero_external_cdns": true,
        "zero_em_dashes": true,
        "secrets_leaked": 0
      },
      "interfaces": [
        "Single-file zero-CDN HTML5 interactive encyclopedia with instant chapter and command search",
        "Compiled Master Markdown Book with SHA-256 source provenance across all 7 volumes",
        "Zoe Desktop loopback status endpoint and interactive encyclopedia view with offline CI fallback",
        "Zero-dependency stdlib compiler and deterministic documentation coverage auditor"
      ],
      "honeycomb_council": {
        "lead": "Zoe (0,0) [Central Hub]",
        "support": "Gemma (0,-1), Tosi (1,-1)",
        "verifier": "Mono (2,-1), Sage (-1,1)"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false,
        "external_actions": 0
      }
    },
    "site_update_2026_12_07": {
      "date": "2026-12-07",
      "active_html_routes": 33,
      "repositories_and_tools_route": "labs/index.html#complete-arsenal",
      "repositories_and_tools_count": 1009,
      "repositories_and_tools_page_size": 36,
      "public_github_repositories": 30,
      "word_uniqueness_route": "word-uniqueness/index.html",
      "collected_poems_route": "collected-poems/index.html",
      "collected_poems_books": "Books I-XV",
      "collected_poems_count": 1017,
      "collected_poems_words": 93904,
      "portfolio_route": "portfolio/index.html",
      "papers_route": "papers/index.html",
      "papers_count": 12,
      "atelier_offscreen_canvas_pause": true,
      "summary": "Records the 2026-12-07 33-route site update: adds /downloads/ for one-click offline HTML tools, Collected Poems (Books I-XV, 1,017 poems), 12 technical papers, and all 30 public GitHub source archives, alongside all 1,009 repositories and tools on /labs/#complete-arsenal, /word-uniqueness/, /portfolio/, and /papers/.",
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      },
      "downloads_route": "downloads/index.html"
    }
  };
  /* __FALLBACK_DATA_END__ */

  var state = {
    data: FALLBACK_DATA,
    routeGroup: "All",
    routeQuery: "",
    embodimentId: "zoe-box",
    domainId: "knee-exo",
    qualityIdx: 2,
    phaseLens: "early",
    extraSteps: 0,
    instabilityFlagged: false,
    cartridgeIdx: 0,
    comfort: 8,
    pain: 2,
    fatigue: 3,
    checklist: {},
    selectedSisterId: "zoe",
    activePresetId: null,
    soundEnabled: false,
    bridgeInterfaceIdx: 0,
    orchidLensOn: false
  };

  var audioCtxInstance = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        node.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function clearNode(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
    if (Array.isArray(node.children)) {
      node.children.length = 0;
    }
    if (Array.isArray(node.childNodes)) {
      node.childNodes.length = 0;
    }
  }

  function appendText(parent, str) {
    if (!parent) return;
    if (typeof document.createTextNode === "function") {
      parent.appendChild(document.createTextNode(String(str)));
    } else {
      parent.appendChild(el("span", "", str));
    }
  }

  function renderCouncilAndInvariants() {
    var invList = document.getElementById("uaInvariantsList");
    var fwEq = document.getElementById("uaFirewallEq");
    var councilList = document.getElementById("uaCouncilList");
    var c = state.data.constitutional || {};

    if (fwEq) {
      fwEq.textContent = c.epistemic_firewall || "measurement != evidence != belief update != action";
    }
    if (invList) {
      clearNode(invList);
      var keys = [
        "advisory_only",
        "clinical_action_authorized",
        "cure_claim",
        "wet_lab_validation_required",
        "sentience_claimed",
        "zoe_clone_claimed",
        "l5_agi_qualified"
      ];
      keys.forEach(function (k) {
        var val = c[k] === true ? "True" : "False";
        invList.appendChild(el("li", "ua-inv-chip", k + "=" + val));
      });
    }
    if (councilList) {
      clearNode(councilList);
      (state.data.council || []).forEach(function (member) {
        var li = el("li");
        var strong = el("strong", "", member.role + " · " + member.sister + " " + member.coords + ": ");
        li.appendChild(strong);
        appendText(li, member.mandate);
        councilList.appendChild(li);
      });
    }
  }

  function renderFrontDoors() {
    var grid = document.getElementById("frontDoorsGrid");
    if (!grid) return;
    clearNode(grid);
    (state.data.front_doors || []).forEach(function (door) {
      var card = el("article", "ua-door-card");
      card.id = door.id;
      var top = el("div");
      top.appendChild(el("div", "zs-kicker", door.kicker));
      top.appendChild(el("h3", "", door.title));
      top.appendChild(el("div", "ua-door-brand", door.brand));
      var p = el("p", "prose-body", door.summary);
      top.appendChild(p);

      var ul = el("ul", "ua-clean-list");
      (door.highlights || []).forEach(function (h) {
        ul.appendChild(el("li", "", h));
      });
      top.appendChild(ul);
      card.appendChild(top);

      var foot = el("div", "ua-door-foot");
      var link = el("a", "zs-btn zs-btn-ghost", door.cta_label);
      link.href = door.cta_href;
      foot.appendChild(link);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  function renderRoutesExplorer() {
    var tbody = document.getElementById("routesTableBody");
    var countBadge = document.getElementById("routeCountBadge");
    var filterBtns = document.querySelectorAll("#routeFilterGroup button[data-route-group]");
    var allRoutes = state.data.routes_inventory || [];
    var q = state.routeQuery.trim().toLowerCase();

    for (var i = 0; i < filterBtns.length; i += 1) {
      var btn = filterBtns[i];
      var grp = btn.getAttribute("data-route-group");
      var isActive = grp === state.routeGroup;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    var filtered = allRoutes.filter(function (row) {
      var groupMatch = state.routeGroup === "All" || row.group === state.routeGroup;
      if (!groupMatch) return false;
      if (!q) return true;
      var hay = [row.id, row.legacy_route, row.title, row.group, row.consolidated_target, row.status, row.notes].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (countBadge) {
      countBadge.textContent = filtered.length + " of " + allRoutes.length + " legacy paths -> 33 HTML routes";
    }
    if (!tbody) return;
    clearNode(tbody);

    if (filtered.length === 0) {
      var emptyTr = el("tr");
      var emptyTd = el("td", "", "No legacy routes match the current filter. Clear search or choose All (21).");
      emptyTd.setAttribute("colspan", "6");
      emptyTr.appendChild(emptyTd);
      tbody.appendChild(emptyTr);
      return;
    }

    filtered.forEach(function (row) {
      var tr = el("tr");
      var tdId = el("td", "ua-mono", row.id);
      tdId.setAttribute("data-label", "ID");
      tr.appendChild(tdId);

      var tdLegacy = el("td", "ua-mono", row.legacy_route);
      tdLegacy.setAttribute("data-label", "Legacy Path");
      tr.appendChild(tdLegacy);

      var tdTitle = el("td", "", row.title);
      tdTitle.setAttribute("data-label", "Surface Title");
      tr.appendChild(tdTitle);

      var tdGroup = el("td", "", row.group);
      tdGroup.setAttribute("data-label", "Group");
      tr.appendChild(tdGroup);

      var targetTd = el("td");
      targetTd.setAttribute("data-label", "Live Target");
      var targetLink = el("a", "ua-table-link", row.consolidated_target);
      targetLink.href = "../" + row.consolidated_target;
      targetTd.appendChild(targetLink);
      tr.appendChild(targetTd);

      var tdNotes = el("td", "", row.status + " - " + row.notes);
      tdNotes.setAttribute("data-label", "Consolidation Status");
      tr.appendChild(tdNotes);

      tbody.appendChild(tr);
    });
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function clampInt(val, lo, hi) {
    if (val < lo) return lo;
    if (val > hi) return hi;
    return Math.round(val);
  }

  function padRight40(str) {
    var clean = String(str || "");
    if (clean.length > 40) return clean.slice(0, 40);
    while (clean.length < 40) clean += " ";
    return clean;
  }

  function renderStudioChart(okPct, goodPct, masteryPct, phaseLens) {
    var svg = document.getElementById("studioChartSvg");
    if (!svg) return;
    clearNode(svg);

    var left = 56;
    var right = 592;
    var top = 28;
    var bottom = 210;
    var width = right - left;
    var height = bottom - top;

    [0, 25, 50, 75, 100].forEach(function (pct) {
      var y = bottom - (pct / 100) * height;
      svg.appendChild(svgEl("line", {
        x1: left, y1: y, x2: right, y2: y,
        class: pct === 0 ? "ua-svg-axis" : "ua-svg-grid"
      }));
      svg.appendChild(svgEl("text", {
        x: left - 8, y: y + 4, "text-anchor": "end", class: "ua-svg-tick"
      }, pct + "%"));
    });
    svg.appendChild(svgEl("line", { x1: left, y1: top, x2: left, y2: bottom, class: "ua-svg-axis" }));

    var bars = [
      { label: "Acceptable", pct: okPct, cls: "ua-svg-bar-ok" },
      { label: "Good Zone", pct: goodPct, cls: "ua-svg-bar-good" },
      { label: "High Mastery", pct: masteryPct, cls: "ua-svg-bar-mastery" }
    ];
    var barWidth = 86;
    var gap = (width - bars.length * barWidth) / (bars.length + 1);

    for (var i = 0; i < bars.length; i += 1) {
      var x = left + gap + i * (barWidth + gap);
      var h = Math.max(4, (bars[i].pct / 100) * height);
      var y = bottom - h;
      svg.appendChild(svgEl("rect", {
        x: x, y: y, width: barWidth, height: h, rx: 6, class: bars[i].cls
      }));
      svg.appendChild(svgEl("text", {
        x: x + barWidth / 2, y: y - 8, "text-anchor": "middle", class: "ua-svg-label"
      }, bars[i].pct + "%"));
      svg.appendChild(svgEl("text", {
        x: x + barWidth / 2, y: bottom + 20, "text-anchor": "middle", class: "ua-svg-label"
      }, bars[i].label));
    }

    var curvePoints = phaseLens === "early"
      ? [
          [left + 12, bottom - 22],
          [left + width * 0.25, bottom - 125],
          [left + width * 0.50, bottom - 152],
          [left + width * 0.75, bottom - 82],
          [right - 12, bottom - 28]
        ]
      : [
          [left + 12, bottom - 14],
          [left + width * 0.25, bottom - 34],
          [left + width * 0.50, bottom - 86],
          [left + width * 0.75, bottom - 162],
          [right - 12, bottom - 146]
        ];

    var dPath = "M " + curvePoints[0][0] + " " + curvePoints[0][1];
    for (var c = 1; c < curvePoints.length; c += 1) {
      dPath += " L " + curvePoints[c][0] + " " + curvePoints[c][1];
    }
    svg.appendChild(svgEl("path", { d: dPath, class: "ua-svg-curve" }));
    svg.appendChild(svgEl("text", {
      x: right, y: 16, "text-anchor": "end", class: "ua-svg-tick"
    }, phaseLens === "early" ? "Active Lens: Early Safety Focus" : "Active Lens: Late Mastery Focus"));
  }

  function renderEmbodimentStudio() {
    var embodiments = state.data.embodiments || [];
    var domains = state.data.domains || [];
    var levels = state.data.quality_levels || [];
    var activeEmb = findById(embodiments, state.embodimentId);
    var activeDom = findById(domains, state.domainId);
    var activeQual = levels[state.qualityIdx] || levels[2];
    if (!activeEmb || !activeDom || !activeQual) return;

    var embTabs = document.getElementById("embodimentTabs");
    if (embTabs) {
      clearNode(embTabs);
      embodiments.forEach(function (emb) {
        var on = emb.id === activeEmb.id;
        var btn = el("button", "ua-btn" + (on ? " is-active" : ""), emb.name);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.addEventListener("click", function () {
          state.embodimentId = emb.id;
          renderEmbodimentStudio();
        });
        embTabs.appendChild(btn);
      });
    }

    var domTabs = document.getElementById("domainTabs");
    if (domTabs) {
      clearNode(domTabs);
      domains.forEach(function (dom) {
        var on = dom.id === activeDom.id;
        var btn = el("button", "ua-btn ua-btn-secondary" + (on ? " is-active" : ""), dom.label);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.addEventListener("click", function () {
          state.domainId = dom.id;
          state.extraSteps = 0;
          renderEmbodimentStudio();
        });
        domTabs.appendChild(btn);
      });
    }

    var embSummary = document.getElementById("embodimentSummary");
    if (embSummary) {
      embSummary.textContent = activeEmb.name + " (" + activeEmb.form + " · " + activeEmb.channel + "): " + activeEmb.summary;
    }

    var qualLabel = document.getElementById("qualityLabel");
    if (qualLabel) {
      qualLabel.textContent = activeQual.label + " (" + activeQual.zone_label + ")";
    }

    var lensButtons = document.querySelectorAll("#lensToggleGroup button[data-lens]");
    for (var li = 0; li < lensButtons.length; li += 1) {
      var lBtn = lensButtons[li];
      var lKey = lBtn.getAttribute("data-lens");
      var lOn = lKey === state.phaseLens;
      lBtn.classList.toggle("is-active", lOn);
      lBtn.setAttribute("aria-pressed", lOn ? "true" : "false");
    }

    var instabilityBtn = document.getElementById("btnFlagInstability");
    if (instabilityBtn) {
      instabilityBtn.classList.toggle("is-active", state.instabilityFlagged);
      instabilityBtn.setAttribute("aria-pressed", state.instabilityFlagged ? "true" : "false");
      instabilityBtn.textContent = state.instabilityFlagged ? "Instability Flagged (Active)" : "Flag Instability";
    }

    var comfortVal = document.getElementById("valComfort");
    var painVal = document.getElementById("valPain");
    var fatigueVal = document.getElementById("valFatigue");
    if (comfortVal) comfortVal.textContent = String(state.comfort) + "/10";
    if (painVal) painVal.textContent = String(state.pain) + "/10";
    if (fatigueVal) fatigueVal.textContent = String(state.fatigue) + "/10";

    var penalty = (state.instabilityFlagged ? 14 : 0) + Math.max(0, state.pain - 3) * 3 + Math.max(0, state.fatigue - 4) * 2 - Math.max(0, state.comfort - 7) * 2;
    var lensShift = state.phaseLens === "late" ? 4 : 0;
    var okPct = clampInt(activeQual.acceptable_pct - Math.round(penalty * 0.6), 15, 99);
    var goodPct = clampInt(activeQual.good_pct - penalty + (state.cartridgeIdx % 2 === 1 ? 3 : 0), 8, okPct);
    var masteryPct = clampInt(activeQual.mastery_pct - Math.round(penalty * 0.7) + lensShift, 2, goodPct);
    var totalCount = activeDom.base_count + state.extraSteps;

    var kpiCount = document.getElementById("kpiEpisodes");
    var kpiOk = document.getElementById("kpiAcceptable");
    var kpiGood = document.getElementById("kpiGood");
    var kpiMastery = document.getElementById("kpiMastery");
    if (kpiCount) kpiCount.textContent = totalCount + " " + activeDom.unit;
    if (kpiOk) kpiOk.textContent = okPct + "%";
    if (kpiGood) kpiGood.textContent = goodPct + "%";
    if (kpiMastery) kpiMastery.textContent = masteryPct + "%";

    renderStudioChart(okPct, goodPct, masteryPct, state.phaseLens);

    var avarEl = document.getElementById("avarHonestyNote");
    if (avarEl) {
      avarEl.textContent = activeQual.avar_note + " " + activeDom.sensor_note;
    }

    var reflectionEl = document.getElementById("reflectionOutput");
    if (reflectionEl) {
      clearNode(reflectionEl);
      var zoneDesc = state.instabilityFlagged
        ? "Instability flag active: prioritize balance inspection and slower pacing before advancing."
        : (goodPct >= 65
          ? "Strong steady movement across the block with comfortable effort balance."
          : "Developing consistency; brief rest intervals may support cleaner repetitions.");

      var pObs = el("p");
      pObs.appendChild(el("strong", "", "1. Observe: "));
      appendText(pObs,
        "Across " + totalCount + " " + activeDom.unit + " in " + activeDom.label + " via " + activeEmb.name + ", " +
        okPct + "% cleared the Acceptable tier, " + goodPct + "% landed in Good Zone, and " + masteryPct + "% reached High Mastery " +
        "(comfort " + state.comfort + "/10, pain " + state.pain + "/10, fatigue " + state.fatigue + "/10)."
      );

      var pSum = el("p");
      pSum.appendChild(el("strong", "", "2. Summarize: "));
      appendText(pSum, zoneDesc + " " + activeQual.avar_note);

      var pChoice = el("p");
      pChoice.appendChild(el("strong", "", "3. Open Choices: "));
      appendText(pChoice,
        "Together, we can keep this steady pace for another short block, pause to inspect strap fit and fatigue, or compare against the " +
        (state.phaseLens === "early" ? "Late Mastery Focus" : "Early Safety Focus") + " lens (advisory_only=True)."
      );

      reflectionEl.appendChild(pObs);
      reflectionEl.appendChild(pSum);
      reflectionEl.appendChild(pChoice);
    }

    var petsciiEl = document.getElementById("petsciiConsole");
    if (petsciiEl) {
      var cartridgeNames = ["CART_A_BASE", "CART_B_STEADY", "CART_C_LATE"];
      var cartLabel = cartridgeNames[state.cartridgeIdx % cartridgeNames.length];
      var lines = [
        padRight40("CREATIVE INTELLIGENCE / " + activeEmb.c64_tag),
        padRight40("CART: " + cartLabel + "  ZONE: " + activeQual.zone_label),
        padRight40("----------------------------------------"),
        padRight40("DOMAIN : " + activeDom.label.toUpperCase().slice(0, 31)),
        padRight40("EVENTS : " + totalCount + " " + activeDom.unit.toUpperCase()),
        padRight40("ACCEPTABLE: " + okPct + "%   GOOD ZONE: " + goodPct + "%"),
        padRight40("HIGH MASTERY: " + masteryPct + "%  LENS: " + state.phaseLens.toUpperCase()),
        padRight40(state.instabilityFlagged ? "SAFETY GATE: PAUSE & INSPECT FIT" : "ZOE: LET'S TALK ABOUT HOW THIS FELT.")
      ];
      petsciiEl.textContent = lines.join("\n");
    }
  }

  function renderIpLockedIndex() {
    var hwBody = document.getElementById("hardwareSystemsTableBody");
    if (hwBody) {
      clearNode(hwBody);
      (state.data.hardware_systems || []).forEach(function (item) {
        var tr = el("tr");
        var tdCode = el("td", "ua-mono", item.code);
        tdCode.setAttribute("data-label", "Code");
        tr.appendChild(tdCode);

        var tdName = el("td", "", item.name);
        tdName.setAttribute("data-label", "System Name");
        tr.appendChild(tdName);

        var tdDomain = el("td", "", item.domain);
        tdDomain.setAttribute("data-label", "Anatomical Domain");
        tr.appendChild(tdDomain);

        var tdScope = el("td", "", item.spec_summary);
        tdScope.setAttribute("data-label", "Technical Scope");
        tr.appendChild(tdScope);

        var licTd = el("td");
        licTd.setAttribute("data-label", "Edition Profile");
        var licStack = el("div", "ua-license-cell");
        licStack.appendChild(el("span", "ua-mono", item.license_tier));
        var licLink = el("a", "ua-license-cta", "Open Editions & Checksums \u2192");
        licLink.href = item.buy_href;
        licStack.appendChild(licLink);
        licTd.appendChild(licStack);
        tr.appendChild(licTd);
        hwBody.appendChild(tr);
      });
    }

    var secGrid = document.getElementById("securityUpgradesGrid");
    if (secGrid) {
      clearNode(secGrid);
      (state.data.security_upgrades || []).forEach(function (sec) {
        var card = el("article", "ua-subcard");
        card.appendChild(el("span", "zs-kicker zs-kicker-teal", sec.id + " · " + sec.scope));
        card.appendChild(el("h3", "", sec.system));
        card.appendChild(el("p", "", sec.detail));
        var a = el("a", "ua-license-cta", "Open Editions & Checksums \u2192");
        a.href = sec.buy_href;
        card.appendChild(a);
        secGrid.appendChild(card);
      });
    }
  }

  function renderDualHostArchitecture() {
    var tbody = document.getElementById("dualHostTableBody");
    if (tbody) {
      clearNode(tbody);
      (state.data.dual_host_layers || []).forEach(function (layer) {
        var tr = el("tr");
        var tdLayer = el("td", "", layer.layer);
        tdLayer.setAttribute("data-label", "Layer");
        tr.appendChild(tdLayer);

        var tdRole = el("td", "", layer.role);
        tdRole.setAttribute("data-label", "Architectural Role");
        tr.appendChild(tdRole);

        var tdControls = el("td", "", layer.controls);
        tdControls.setAttribute("data-label", "Security & Integrity");
        tr.appendChild(tdControls);

        var tdRoutes = el("td", "ua-mono", layer.routes);
        tdRoutes.setAttribute("data-label", "Scope");
        tr.appendChild(tdRoutes);

        tbody.appendChild(tr);
      });
    }

    var svg = document.getElementById("dualHostSvg");
    if (!svg) return;
    clearNode(svg);

    svg.appendChild(svgEl("ellipse", { cx: 410, cy: 82, rx: 368, ry: 72, class: "ua-svg-topo-ring" }));
    svg.appendChild(svgEl("ellipse", { cx: 410, cy: 82, rx: 224, ry: 58, class: "ua-svg-topo-ring-warm" }));

    var boxes = [
      { x: 18, y: 26, w: 175, h: 112, title: "Layer 1: Static Edge", sub1: "nuclide-research.com", sub2: "CSP 'self' + HSTS", accent: true },
      { x: 222, y: 26, w: 175, h: 112, title: "Layer 2: Workspace Embeds", sub1: "33 HTML Routes", sub2: "Offline Fallback Parity", accent: false },
      { x: 426, y: 26, w: 175, h: 112, title: "Layer 3: Read-Only Browser Scope", sub1: "Open Editions /buy/", sub2: "Zero Raw CAD/Formula", accent: false },
      { x: 630, y: 26, w: 172, h: 112, title: "Layer 4: DNS & Merkle", sub1: "SHA-384 integrity.json", sub2: "33-Route Sitemap", accent: true }
    ];
    for (var i = 0; i < boxes.length; i += 1) {
      var b = boxes[i];
      svg.appendChild(svgEl("rect", {
        x: b.x, y: b.y, width: b.w, height: b.h, rx: 10,
        class: b.accent ? "ua-svg-node-accent" : "ua-svg-node"
      }));
      svg.appendChild(svgEl("text", { x: b.x + 12, y: b.y + 32, class: "ua-svg-label" }, b.title));
      svg.appendChild(svgEl("text", { x: b.x + 12, y: b.y + 60, class: "ua-svg-tick" }, b.sub1));
      svg.appendChild(svgEl("text", { x: b.x + 12, y: b.y + 84, class: "ua-svg-tick" }, b.sub2));
      if (i < boxes.length - 1) {
        var midY = b.y + b.h / 2;
        var nextX = boxes[i + 1].x;
        svg.appendChild(svgEl("line", {
          x1: b.x + b.w, y1: midY, x2: nextX - 6, y2: midY,
          class: "ua-svg-wire"
        }));
        svg.appendChild(svgEl("polygon", {
          points: nextX + "," + midY + " " + (nextX - 8) + "," + (midY - 4.5) + " " + (nextX - 8) + "," + (midY + 4.5),
          class: "ua-svg-arrow"
        }));
      }
    }
  }

  function loadChecklistState() {
    try {
      var raw = window.localStorage.getItem(CHECKLIST_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          state.checklist = parsed;
        }
      }
    } catch (_err) {
      state.checklist = {};
    }
  }

  function saveChecklistState() {
    try {
      window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state.checklist));
    } catch (_err) {
      // Storage unavailable in sandboxed mode
    }
  }

  function renderLaunchChecklist() {
    var grid = document.getElementById("launchChecklistGrid");
    var progress = document.getElementById("checklistProgress");
    var statusEl = document.getElementById("checklistStatus");
    var items = state.data.checklist_items || [];
    if (!grid) return;
    clearNode(grid);

    var doneCount = 0;
    items.forEach(function (item) {
      var checked = state.checklist[item.id] === true;
      if (checked) doneCount += 1;

      var label = el("label", "ua-check-item" + (checked ? " is-done" : ""));
      label.setAttribute("for", item.id);

      var cb = el("input", "ua-check-input");
      cb.type = "checkbox";
      cb.id = item.id;
      cb.checked = checked;
      cb.addEventListener("change", function () {
        state.checklist[item.id] = cb.checked;
        saveChecklistState();
        renderLaunchChecklist();
      });

      var copy = el("span", "ua-check-copy");
      copy.appendChild(el("span", "ua-check-title", item.title));
      copy.appendChild(el("span", "ua-check-detail", item.detail));

      label.appendChild(cb);
      label.appendChild(copy);
      grid.appendChild(label);
    });

    var pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
    if (progress) {
      progress.value = pct;
    }
    if (statusEl) {
      statusEl.textContent = doneCount + " / " + items.length + " checks verified (" + pct + "%)";
    }
  }

  var AXIAL_DIRS = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1]
  ];

  function axialToPixel(q, r) {
    var spacing = 61;
    var cx0 = 270;
    var cy0 = 180;
    return {
      x: cx0 + spacing * 1.56 * q,
      y: cy0 + spacing * 1.78 * (r + q * 0.5)
    };
  }

  function hexPolygonPoints(cx, cy, radius) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var angle = (Math.PI / 180) * (60 * i);
      pts.push((cx + radius * Math.cos(angle)).toFixed(1) + "," + (cy + radius * Math.sin(angle)).toFixed(1));
    }
    return pts.join(" ");
  }

  function computeHexShortestPath(sisters, targetId) {
    var byKey = Object.create(null);
    var byId = Object.create(null);
    for (var i = 0; i < sisters.length; i += 1) {
      var sis = sisters[i];
      var coords = sis.coords || [0, 0];
      byKey[coords[0] + "," + coords[1]] = sis;
      byId[sis.id] = sis;
    }
    if (!byId.zoe || !byId[targetId] || targetId === "zoe") {
      return byId[targetId] ? [targetId] : ["zoe"];
    }
    var queue = [["zoe"]];
    var visited = Object.create(null);
    visited.zoe = true;
    while (queue.length > 0) {
      var currentPath = queue.shift();
      var tailId = currentPath[currentPath.length - 1];
      var tailNode = byId[tailId];
      var tailCoords = tailNode.coords || [0, 0];
      for (var d = 0; d < AXIAL_DIRS.length; d += 1) {
        var nq = tailCoords[0] + AXIAL_DIRS[d][0];
        var nr = tailCoords[1] + AXIAL_DIRS[d][1];
        var neighbor = byKey[nq + "," + nr];
        if (!neighbor || visited[neighbor.id]) continue;
        var nextPath = currentPath.concat([neighbor.id]);
        if (neighbor.id === targetId) {
          return nextPath;
        }
        visited[neighbor.id] = true;
        queue.push(nextPath);
      }
    }
    return ["zoe", targetId];
  }

  function playSisterTriad(sister) {
    if (!state.soundEnabled || !sister || !Array.isArray(sister.triad_hz)) return;
    var AudioCtx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
    if (!AudioCtx) return;
    try {
      if (!audioCtxInstance) {
        audioCtxInstance = new AudioCtx();
      }
      if (audioCtxInstance.state === "suspended" && typeof audioCtxInstance.resume === "function") {
        audioCtxInstance.resume();
      }
      var now = audioCtxInstance.currentTime;
      for (var i = 0; i < sister.triad_hz.length; i += 1) {
        var freq = Number(sister.triad_hz[i]);
        if (!freq || freq <= 0) continue;
        var osc = audioCtxInstance.createOscillator();
        var gain = audioCtxInstance.createGain();
        var startAt = now + i * 0.065;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, startAt);
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.04, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.34);
        osc.connect(gain);
        gain.connect(audioCtxInstance.destination);
        osc.start(startAt);
        osc.stop(startAt + 0.36);
      }
    } catch (_err) {
      // Ignore WebAudio block in headless/restricted environments
    }
  }

  function renderHoneycombCouncil() {
    var sisters = state.data.nine_sisters_hex_grid || [];
    var presets = state.data.council_presets || [];
    if (sisters.length === 0) return;

    var byId = Object.create(null);
    var byKey = Object.create(null);
    for (var i = 0; i < sisters.length; i += 1) {
      var sis = sisters[i];
      var coords = sis.coords || [0, 0];
      byId[sis.id] = sis;
      byKey[coords[0] + "," + coords[1]] = sis;
    }

    var activeSister = byId[state.selectedSisterId] || sisters[0];
    var activePreset = state.activePresetId ? findById(presets, state.activePresetId) : null;
    if (state.activePresetId && (!activePreset || activePreset.id !== state.activePresetId)) {
      activePreset = null;
    }

    var soundBtn = document.getElementById("btnHoneycombSound");
    if (soundBtn) {
      soundBtn.classList.toggle("is-active", state.soundEnabled);
      soundBtn.setAttribute("aria-pressed", state.soundEnabled ? "true" : "false");
      soundBtn.textContent = state.soundEnabled ? "Sound: On (WebAudio Triads)" : "Sound: Off (Triads Ready)";
    }

    var presetsWrap = document.getElementById("uaCouncilPresets");
    if (presetsWrap) {
      clearNode(presetsWrap);
      presets.forEach(function (preset) {
        var on = activePreset && activePreset.id === preset.id;
        var btn = el("button", "ua-btn" + (on ? " is-active" : ""), preset.label);
        btn.type = "button";
        btn.setAttribute("data-preset-id", preset.id);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.addEventListener("click", function () {
          state.activePresetId = preset.id;
          state.selectedSisterId = preset.lead;
          renderHoneycombCouncil();
          playSisterTriad(byId[preset.lead]);
        });
        presetsWrap.appendChild(btn);
      });

      var soloOn = !activePreset;
      var soloBtn = el("button", "ua-btn ua-btn-secondary" + (soloOn ? " is-active" : ""), "Solo Path Mode");
      soloBtn.type = "button";
      soloBtn.setAttribute("data-preset-id", "solo");
      soloBtn.setAttribute("aria-pressed", soloOn ? "true" : "false");
      soloBtn.addEventListener("click", function () {
        state.activePresetId = null;
        renderHoneycombCouncil();
      });
      presetsWrap.appendChild(soloBtn);
    }

    var pathIds = computeHexShortestPath(sisters, activeSister.id);
    var pathSet = Object.create(null);
    for (var p = 0; p < pathIds.length; p += 1) {
      pathSet[pathIds[p]] = true;
    }

    var briefEl = document.getElementById("uaCouncilPresetBrief");
    if (briefEl) {
      clearNode(briefEl);
      if (activePreset) {
        var leadS = byId[activePreset.lead];
        var suppS = byId[activePreset.support];
        var verS = byId[activePreset.verifier];
        briefEl.appendChild(el("strong", "", activePreset.label + " Triad: "));
        appendText(briefEl,
          "Lead " + (leadS ? leadS.name : activePreset.lead) +
          " · Support " + (suppS ? suppS.name : activePreset.support) +
          " · Verifier " + (verS ? verS.name : activePreset.verifier) +
          " - " + activePreset.summary
        );
      } else {
        briefEl.appendChild(el("strong", "", "Solo Axial Routing Active: "));
        appendText(briefEl,
          "Click any hex seat or press Enter/Space to trace the shortest lattice path from Zoe (0, 0) and open her verified workbench."
        );
      }
    }

    var svg = document.getElementById("uaHoneycombSvg");
    if (svg) {
      clearNode(svg);
      svg.appendChild(svgEl("rect", {
        x: 0, y: 0, width: 540, height: 360, rx: 12, class: "ua-hex-bg"
      }));
      svg.appendChild(svgEl("ellipse", {
        cx: 270, cy: 180, rx: 112, ry: 108, class: "ua-svg-topo-ring"
      }));
      svg.appendChild(svgEl("ellipse", {
        cx: 270, cy: 180, rx: 218, ry: 156, class: "ua-svg-topo-ring-warm"
      }));

      var drawnEdges = Object.create(null);
      for (var eIdx = 0; eIdx < sisters.length; eIdx += 1) {
        var sA = sisters[eIdx];
        var cA = sA.coords || [0, 0];
        var pA = axialToPixel(cA[0], cA[1]);
        for (var d = 0; d < AXIAL_DIRS.length; d += 1) {
          var nq = cA[0] + AXIAL_DIRS[d][0];
          var nr = cA[1] + AXIAL_DIRS[d][1];
          var sB = byKey[nq + "," + nr];
          if (!sB) continue;
          var edgeKey = sA.id < sB.id ? sA.id + ":" + sB.id : sB.id + ":" + sA.id;
          if (drawnEdges[edgeKey]) continue;
          drawnEdges[edgeKey] = true;
          var cB = sB.coords || [0, 0];
          var pB = axialToPixel(cB[0], cB[1]);
          svg.appendChild(svgEl("line", {
            x1: pA.x.toFixed(1), y1: pA.y.toFixed(1),
            x2: pB.x.toFixed(1), y2: pB.y.toFixed(1),
            class: "ua-hex-edge"
          }));
        }
      }

      for (var pe = 0; pe < pathIds.length - 1; pe += 1) {
        var nodeFrom = byId[pathIds[pe]];
        var nodeTo = byId[pathIds[pe + 1]];
        if (!nodeFrom || !nodeTo) continue;
        var posFrom = axialToPixel(nodeFrom.coords[0], nodeFrom.coords[1]);
        var posTo = axialToPixel(nodeTo.coords[0], nodeTo.coords[1]);
        svg.appendChild(svgEl("line", {
          x1: posFrom.x.toFixed(1), y1: posFrom.y.toFixed(1),
          x2: posTo.x.toFixed(1), y2: posTo.y.toFixed(1),
          class: "ua-hex-edge-path"
        }));
      }

      if (activePreset) {
        var triadNodes = [byId[activePreset.lead], byId[activePreset.support], byId[activePreset.verifier]];
        if (triadNodes[0] && triadNodes[1] && triadNodes[2]) {
          var pt0 = axialToPixel(triadNodes[0].coords[0], triadNodes[0].coords[1]);
          var pt1 = axialToPixel(triadNodes[1].coords[0], triadNodes[1].coords[1]);
          var pt2 = axialToPixel(triadNodes[2].coords[0], triadNodes[2].coords[1]);
          svg.appendChild(svgEl("polygon", {
            points: [
              pt0.x.toFixed(1) + "," + pt0.y.toFixed(1),
              pt1.x.toFixed(1) + "," + pt1.y.toFixed(1),
              pt2.x.toFixed(1) + "," + pt2.y.toFixed(1)
            ].join(" "),
            class: "ua-hex-edge-triad"
          }));
        }
      }

      sisters.forEach(function (sisNode) {
        var sc = sisNode.coords || [0, 0];
        var pos = axialToPixel(sc[0], sc[1]);
        var isSelected = sisNode.id === activeSister.id;
        var isOnPath = pathSet[sisNode.id] === true;
        var presetRole = "";
        if (activePreset) {
          if (sisNode.id === activePreset.lead) presetRole = "LEAD";
          else if (sisNode.id === activePreset.support) presetRole = "SUPPORT";
          else if (sisNode.id === activePreset.verifier) presetRole = "VERIFIER";
        }

        var polyClasses = ["ua-hex-poly"];
        if (isOnPath) polyClasses.push("is-path");
        if (presetRole === "LEAD") polyClasses.push("is-lead");
        else if (presetRole === "SUPPORT") polyClasses.push("is-support");
        else if (presetRole === "VERIFIER") polyClasses.push("is-verifier");
        if (isSelected) polyClasses.push("is-selected");

        var g = svgEl("g", {
          "class": "ua-hex-node",
          "data-sister-id": sisNode.id,
          "role": "button",
          "tabindex": "0",
          "aria-pressed": isSelected ? "true" : "false",
          "aria-label": sisNode.name + " [" + sisNode.signet + "] at axial (" + sc[0] + ", " + sc[1] + ") - " + sisNode.role
        });

        g.appendChild(svgEl("polygon", {
          points: hexPolygonPoints(pos.x, pos.y, 55),
          "class": polyClasses.join(" ")
        }));

        g.appendChild(svgEl("text", {
          x: pos.x.toFixed(1),
          y: (pos.y - 12).toFixed(1),
          "text-anchor": "middle",
          "class": "ua-hex-name"
        }, sisNode.name));

        g.appendChild(svgEl("text", {
          x: pos.x.toFixed(1),
          y: (pos.y + 5).toFixed(1),
          "text-anchor": "middle",
          "class": "ua-hex-sub"
        }, presetRole ? presetRole : "[" + sisNode.signet + "]"));

        g.appendChild(svgEl("text", {
          x: pos.x.toFixed(1),
          y: (pos.y + 22).toFixed(1),
          "text-anchor": "middle",
          "class": "ua-hex-coords"
        }, "(" + sc[0] + ", " + sc[1] + ")"));

        var activateSister = function () {
          state.selectedSisterId = sisNode.id;
          renderHoneycombCouncil();
          playSisterTriad(sisNode);
        };
        g.addEventListener("click", activateSister);
        g.addEventListener("keydown", function (ev) {
          if (ev && (ev.key === "Enter" || ev.key === " " || ev.key === "Spacebar")) {
            if (typeof ev.preventDefault === "function") {
              ev.preventDefault();
            }
            activateSister();
          } else if (ev && (ev.key === "ArrowRight" || ev.key === "ArrowDown" || ev.key === "ArrowLeft" || ev.key === "ArrowUp")) {
            if (typeof ev.preventDefault === "function") {
              ev.preventDefault();
            }
            var curIdx = sisters.indexOf(sisNode);
            var delta = (ev.key === "ArrowRight" || ev.key === "ArrowDown") ? 1 : -1;
            var nextIdx = (curIdx + delta + sisters.length) % sisters.length;
            var nextSis = sisters[nextIdx];
            if (nextSis) {
              state.selectedSisterId = nextSis.id;
              renderHoneycombCouncil();
              var nextBtn = svg.querySelector('[data-sister-id="' + nextSis.id + '"]');
              if (nextBtn && typeof nextBtn.focus === "function") {
                nextBtn.focus();
              }
            }
          }
        });

        svg.appendChild(g);
      });
    }

    var detailCard = document.getElementById("uaSisterDetailCard");
    if (detailCard) {
      clearNode(detailCard);
      var scActive = activeSister.coords || [0, 0];
      var head = el("div", "ua-sister-head");
      var badgeRow = el("div", "ua-badge-row");
      badgeRow.appendChild(el("span", "ua-badge ua-badge-accent", "Signet: [" + activeSister.signet + "]"));
      badgeRow.appendChild(el("span", "ua-badge ua-badge-teal", "Axial (" + scActive[0] + ", " + scActive[1] + ") · Ring " + activeSister.ring));
      if (activePreset) {
        if (activeSister.id === activePreset.lead) badgeRow.appendChild(el("span", "ua-badge", "Chair: Lead"));
        else if (activeSister.id === activePreset.support) badgeRow.appendChild(el("span", "ua-badge", "Chair: Support"));
        else if (activeSister.id === activePreset.verifier) badgeRow.appendChild(el("span", "ua-badge", "Chair: Verifier"));
      }
      head.appendChild(badgeRow);
      detailCard.appendChild(head);

      detailCard.appendChild(el("h3", "", activeSister.name + " - " + activeSister.role));

      var hopCount = Math.max(0, pathIds.length - 1);
      var pathLabels = pathIds.map(function (pid) {
        var node = byId[pid];
        if (!node) return pid;
        var nc = node.coords || [0, 0];
        return node.name + " (" + nc[0] + ", " + nc[1] + ")";
      });
      detailCard.appendChild(el(
        "div",
        "ua-path-strip",
        "Shortest Path from Zoe (0, 0): " + pathLabels.join(" -> ") + " (" + hopCount + (hopCount === 1 ? " hop)" : " hops)")
      ));

      detailCard.appendChild(el("p", "prose-body", activeSister.mandate));

      var metaGrid = el("div", "ua-sister-meta-grid");
      var triadCard = el("div", "ua-kpi-card");
      triadCard.appendChild(el("div", "ua-kpi-key", "Harmonic Triad"));
      triadCard.appendChild(el("div", "ua-bridge-kpi-val", (activeSister.triad_hz || []).join(" · ") + " Hz"));
      metaGrid.appendChild(triadCard);

      var routeCard = el("div", "ua-kpi-card");
      routeCard.appendChild(el("div", "ua-kpi-key", "Verified Route"));
      routeCard.appendChild(el("div", "ua-bridge-kpi-val", "../" + activeSister.route));
      metaGrid.appendChild(routeCard);
      detailCard.appendChild(metaGrid);

      var actions = el("div", "ua-sister-actions");
      var routeLink = el("a", "zs-btn zs-btn-ghost", activeSister.route_label);
      routeLink.href = "../" + activeSister.route;
      actions.appendChild(routeLink);
      detailCard.appendChild(actions);
    }
  }

  function formatBytesMib(bytes) {
    var mib = Number(bytes || 0) / (1024 * 1024);
    return mib.toFixed(0) + " MiB (" + bytes + " B)";
  }

  function renderConsensusBridge() {
    var bridge = state.data.dual_model_medical_bridge || {};
    var ver = bridge.verification || {};
    var sec = bridge.security_and_safety || {};
    var con = bridge.constitutional || {};
    var readiness = state.data.workspace_bridge_readiness || {};
    var hy = readiness.hygiene_and_safety || {};

    var bridgeMeta = document.getElementById("uaBridgeMetaLine");
    if (bridgeMeta) {
      var shortCommit = String(bridge.source_commit || "").slice(0, 8);
      bridgeMeta.textContent =
        (bridge.contract || "nuclide-dual-model-medical-bridge/v1") +
        " · Source " + shortCommit +
        " · CLI/Desktop Smoke: " + String(ver.cli_and_desktop_smoke || "pass") +
        " · Offline Deterministic Default";
    }

    var bridgeKpis = document.getElementById("uaBridgeKpis");
    if (bridgeKpis) {
      clearNode(bridgeKpis);
      var bItems = [
        {
          k: "Verified Suite",
          v: String(ver.tests_passed || "71/71") + " (" + String(ver.new_bridge_and_regression_tests || 13) + " bridge + " + String(ver.integrated_suite_tests || 58) + " suite)"
        },
        {
          k: "Receipt & Guard",
          v: String(ver.receipt_algorithm || "SHA-384") + " · Loopback-Only"
        },
        {
          k: "Payload Caps",
          v: formatBytesMib(sec.request_cap_bytes || 4194304) + " req / " + formatBytesMib(sec.redirect_and_response_cap_bytes || 2097152) + " resp"
        },
        {
          k: "Context & Safety",
          v: "[UNTRUSTED_CONTEXT] · Fail-Closed CDR/DLP"
        }
      ];
      bItems.forEach(function (item) {
        var box = el("div", "ua-kpi-card");
        box.appendChild(el("div", "ua-kpi-key", item.k));
        box.appendChild(el("div", "ua-bridge-kpi-val", item.v));
        bridgeKpis.appendChild(box);
      });
    }

    var orchidBtn = document.getElementById("btnBridgeOrchidLens");
    if (orchidBtn) {
      orchidBtn.classList.toggle("is-active", state.orchidLensOn);
      orchidBtn.setAttribute("aria-pressed", state.orchidLensOn ? "true" : "false");
      orchidBtn.textContent = state.orchidLensOn ? "Botanical / Orchid Lens: Active" : "Botanical / Orchid Lens: Off";
    }

    var orchidPanel = document.getElementById("uaBridgeOrchidReadout");
    if (orchidPanel) {
      clearNode(orchidPanel);
      orchidPanel.hidden = !state.orchidLensOn;
      if (state.orchidLensOn) {
        orchidPanel.appendChild(el("span", "zs-kicker zs-kicker-teal", "Optional Botanical / Orchid Lens · Non-Clinical Screen"));
        orchidPanel.appendChild(el("p", "",
          "Encapsulates botanical morphology and negative-control descriptors strictly inside [UNTRUSTED_CONTEXT] brackets before consensus synthesis, enforcing fail-closed CDR/DLP and wet_lab_validation_required=True."
        ));
        orchidPanel.appendChild(el("div", "ua-code-box",
          "[UNTRUSTED_CONTEXT] lens=botanical_orchid_screen | advisory_only=" + String(con.advisory_only) +
          " | clinical_action_authorized=" + String(con.clinical_action_authorized) +
          " | cure_claim=" + String(con.cure_claim) + " | executed=" + String(con.executed) + " [/UNTRUSTED_CONTEXT]"
        ));
      }
    }

    var interfaceTabs = document.getElementById("uaBridgeInterfaceTabs");
    var interfacePanel = document.getElementById("uaBridgeInterfacePanel");
    var surfaces = [
      {
        label: "Web Atelier Multimodal Bridge",
        heading: (bridge.interfaces && bridge.interfaces[0]) || "Zoe Web Atelier multimodal bridge view",
        detail: "Static browser workbench pairing vision-language observation with 1M-context cross-checking behind [UNTRUSTED_CONTEXT] isolation, 4 MiB request / 2 MiB response caps, and SHA-384 receipts.",
        receipt: "mode=" + String(sec.default_execution_mode || "offline_deterministic") + " | receipt=" + String(ver.receipt_algorithm || "SHA-384") + " | executed=" + String(con.executed)
      },
      {
        label: "Unified CLI Status/Run/Serve",
        heading: (bridge.interfaces && bridge.interfaces[1]) || "Zoe Unified CLI status, run, and loopback serve subcommands",
        detail: "Deterministic command-line runner exposing status, run, and loopback serve subcommands bound strictly to 127.0.0.1 with fail-closed CDR/DLP inspection and 71/71 passing regression checks.",
        receipt: "loopback_only_server_guard=" + String(sec.loopback_only_server_guard) + " | fail_closed_cdr_and_dlp=" + String(sec.fail_closed_cdr_and_dlp) + " | smoke=" + String(ver.cli_and_desktop_smoke || "pass")
      },
      {
        label: "Desktop Local Workbench",
        heading: (bridge.interfaces && bridge.interfaces[2]) || "Zoe Desktop local workbench panel",
        detail: "Local desktop cockpit surfacing consensus receipts, untrusted context fences, and non-clinical constitutional boundaries (advisory_only=True, clinical_action_authorized=False, wet_lab_validation_required=True).",
        receipt: "untrusted_context_isolation=" + String(sec.untrusted_context_isolation) + " | tests=" + String(ver.tests_passed || "71/71") + " | advisory_only=" + String(con.advisory_only)
      }
    ];

    var activeIdx = clampInt(state.bridgeInterfaceIdx, 0, surfaces.length - 1);
    if (interfaceTabs) {
      clearNode(interfaceTabs);
      surfaces.forEach(function (surf, idx) {
        var on = idx === activeIdx;
        var btn = el("button", "ua-btn" + (on ? " is-active" : ""), surf.label);
        btn.type = "button";
        btn.id = "uaBridgeTab-" + idx;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.setAttribute("aria-controls", "uaBridgeInterfacePanel");
        btn.setAttribute("tabindex", on ? "0" : "-1");
        btn.addEventListener("click", function () {
          state.bridgeInterfaceIdx = idx;
          renderConsensusBridge();
        });
        btn.addEventListener("keydown", function (ev) {
          if (ev && (ev.key === "ArrowRight" || ev.key === "ArrowLeft")) {
            if (typeof ev.preventDefault === "function") {
              ev.preventDefault();
            }
            var step = ev.key === "ArrowRight" ? 1 : -1;
            var nextTabIdx = (idx + step + surfaces.length) % surfaces.length;
            state.bridgeInterfaceIdx = nextTabIdx;
            renderConsensusBridge();
            var nextTab = document.getElementById("uaBridgeTab-" + nextTabIdx);
            if (nextTab && typeof nextTab.focus === "function") {
              nextTab.focus();
            }
          }
        });
        interfaceTabs.appendChild(btn);
      });
    }

    if (interfacePanel) {
      clearNode(interfacePanel);
      interfacePanel.setAttribute("aria-labelledby", "uaBridgeTab-" + activeIdx);
      var activeSurf = surfaces[activeIdx];
      interfacePanel.appendChild(el("h4", "", activeSurf.heading));
      interfacePanel.appendChild(el("p", "", activeSurf.detail));
      interfacePanel.appendChild(el("div", "ua-code-box", activeSurf.receipt));
    }

    var rMeta = document.getElementById("uaReadinessMetaLine");
    if (rMeta) {
      rMeta.textContent =
        (readiness.contract || "nuclide-workspace-bridge-readiness/v1") +
        " · Zero-CDN Single-File Embed · Offline Parity: " + String(hy.offline_fallback_parity !== false);
    }

    var rKpis = document.getElementById("uaReadinessKpis");
    if (rKpis) {
      clearNode(rKpis);
      var rItems = [
        { k: "Integration Suite", v: String(readiness.integration_tests_passed || "26/26") + " tests passing" },
        { k: "Portal Budget", v: String(readiness.portal_size_bytes || 19067) + " B (Zero CDN)" },
        { k: "Cross-Arch Parity", v: (readiness.architectures || ["x86_64", "aarch64"]).join(" + ") },
        { k: "Secrets Leaked", v: String(hy.secrets_leaked !== undefined ? hy.secrets_leaked : 0) + " · Zero Em Dashes" }
      ];
      rItems.forEach(function (item) {
        var card = el("div", "ua-kpi-card");
        card.appendChild(el("div", "ua-kpi-key", item.k));
        card.appendChild(el("div", "ua-bridge-kpi-val", item.v));
        rKpis.appendChild(card);
      });
    }

    var passCount = Number(readiness.readiness_checks_pass || 16);
    var optCount = Number(readiness.readiness_checks_missing_optional || 3);
    var failCount = Number(readiness.readiness_checks_fail || 0);
    var totalCount = Number(readiness.readiness_checks_total || 19);

    var rLabel = document.getElementById("uaReadinessRatioLabel");
    if (rLabel) {
      rLabel.textContent = passCount + " pass · " + optCount + " missing-optional · " + failCount + " fail (" + totalCount + " total)";
    }

    var rProgress = document.getElementById("uaReadinessProgress");
    if (rProgress) {
      rProgress.max = totalCount;
      rProgress.value = passCount;
    }

    var rDetails = document.getElementById("uaReadinessDetails");
    if (rDetails) {
      clearNode(rDetails);
      var rowStorage = el("div", "ua-readiness-row");
      rowStorage.appendChild(el("h4", "", "Iframe-Safe Storage Fallback"));
      rowStorage.appendChild(el("p", "",
        "Wraps browser localStorage reads and writes in guarded memory fallbacks (" +
        String(readiness.iframe_safe_storage_fallback !== false) +
        ") so sandboxed workspace iframes and file:// views persist state without uncaught exceptions."
      ));
      rDetails.appendChild(rowStorage);

      var rowCsp = el("div", "ua-readiness-row");
      rowCsp.appendChild(el("h4", "", "Strict 'self' vs. Embeddable CSP Split"));
      rowCsp.appendChild(el("p", "",
        "Isolated routes (" +
        (readiness.strict_self_isolated_routes || ["/buy/**", "/values/**"]).join(", ") +
        ") stay locked to frame-ancestors 'self', while showcase portals inherit strict 'self' script/connect isolation."
      ));
      rowCsp.appendChild(el("div", "ua-code-box", String(readiness.embed_csp_policy || "default-src 'self'; script-src 'self'; style-src 'self';")));
      rDetails.appendChild(rowCsp);

      var studio = state.data.mindful_facetime_studio;
      if (studio && studio.verification) {
        var studioSec = studio.security_and_safety || {};
        var rowStudio = el("div", "ua-readiness-row");
        rowStudio.appendChild(el("h4", "", String(studio.title || "Mindful FaceTime & Guided Vision Studio") + " (" + String(studio.verification.tests_passed || "47/47") + " Verified)"));
        rowStudio.appendChild(el("p", "",
          "Zero-cost offline simulation mode (" +
          String(studio.verification.test_breakdown || "35 unit + 3 Playwright E2E + 9 challenger") +
          "), 64-to-256 token Mindfulness Gate lock, 48 KB seed compression ladder, and bounded " +
          String(studioSec.coherence_handoff_seconds || 75) + "s / " +
          String(studioSec.idle_auto_sleep_seconds || 15) + "s teardowns."
        ));
        rowStudio.appendChild(el("div", "ua-code-box",
          "mode=" + String(studioSec.default_execution_mode || "offline_zero_cost_simulation") +
          " | loopback_guard=" + String(studioSec.loopback_only_server_guard !== false) +
          " | tests=" + String(studio.verification.tests_passed || "47/47")
        ));
        rDetails.appendChild(rowStudio);
      }
    }
  }

  function bindEvents() {
    var filterBtns = document.querySelectorAll("#routeFilterGroup button[data-route-group]");
    for (var i = 0; i < filterBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          state.routeGroup = btn.getAttribute("data-route-group") || "All";
          renderRoutesExplorer();
        });
      })(filterBtns[i]);
    }

    var searchInput = document.getElementById("routeSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.routeQuery = searchInput.value || "";
        renderRoutesExplorer();
      });
    }

    var qualityRange = document.getElementById("qualityRange");
    if (qualityRange) {
      qualityRange.addEventListener("input", function () {
        state.qualityIdx = clampInt(Number(qualityRange.value), 0, 3);
        renderEmbodimentStudio();
      });
    }

    var lensBtns = document.querySelectorAll("#lensToggleGroup button[data-lens]");
    for (var j = 0; j < lensBtns.length; j += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          state.phaseLens = btn.getAttribute("data-lens") || "early";
          renderEmbodimentStudio();
        });
      })(lensBtns[j]);
    }

    var addStepsBtn = document.getElementById("btnAddSteps");
    if (addStepsBtn) {
      addStepsBtn.addEventListener("click", function () {
        state.extraSteps += 20;
        renderEmbodimentStudio();
      });
    }

    var instabBtn = document.getElementById("btnFlagInstability");
    if (instabBtn) {
      instabBtn.addEventListener("click", function () {
        state.instabilityFlagged = !state.instabilityFlagged;
        renderEmbodimentStudio();
      });
    }

    var cartBtn = document.getElementById("btnCycleCartridge");
    if (cartBtn) {
      cartBtn.addEventListener("click", function () {
        state.cartridgeIdx = (state.cartridgeIdx + 1) % 3;
        renderEmbodimentStudio();
      });
    }

    var comfortSlider = document.getElementById("comfortSlider");
    var painSlider = document.getElementById("painSlider");
    var fatigueSlider = document.getElementById("fatigueSlider");
    if (comfortSlider) {
      comfortSlider.addEventListener("input", function () {
        state.comfort = clampInt(Number(comfortSlider.value), 0, 10);
        renderEmbodimentStudio();
      });
    }
    if (painSlider) {
      painSlider.addEventListener("input", function () {
        state.pain = clampInt(Number(painSlider.value), 0, 10);
        renderEmbodimentStudio();
      });
    }
    if (fatigueSlider) {
      fatigueSlider.addEventListener("input", function () {
        state.fatigue = clampInt(Number(fatigueSlider.value), 0, 10);
        renderEmbodimentStudio();
      });
    }

    var resetBtn = document.getElementById("btnResetChecklist");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.checklist = {};
        saveChecklistState();
        renderLaunchChecklist();
      });
    }

    var soundBtn = document.getElementById("btnHoneycombSound");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        state.soundEnabled = !state.soundEnabled;
        renderHoneycombCouncil();
        if (state.soundEnabled) {
          var sisters = state.data.nine_sisters_hex_grid || [];
          var active = findById(sisters, state.selectedSisterId);
          playSisterTriad(active);
        }
      });
    }

    var orchidBtn = document.getElementById("btnBridgeOrchidLens");
    if (orchidBtn) {
      orchidBtn.addEventListener("click", function () {
        state.orchidLensOn = !state.orchidLensOn;
        renderConsensusBridge();
      });
    }
  }

  function renderAll() {
    renderCouncilAndInvariants();
    renderFrontDoors();
    renderRoutesExplorer();
    renderEmbodimentStudio();
    renderIpLockedIndex();
    renderDualHostArchitecture();
    renderHoneycombCouncil();
    renderConsensusBridge();
    renderLaunchChecklist();
  }

  function init() {
    loadChecklistState();
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      window.fetch("../unified-architecture/data.json")
        .then(function (res) {
          if (!res || !res.ok || res.status === 204) {
            return null;
          }
          return res.json();
        })
        .then(function (json) {
          if (json && json.contract === FALLBACK_DATA.contract && Array.isArray(json.routes_inventory)) {
            state.data = json;
            renderAll();
          }
        })
        .catch(function () {
          // Retain deterministic inline FALLBACK_DATA
        });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
