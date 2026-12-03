/* ==========================================================================
   nuclide-research.com/shop/shop.js - Door 1 Storefront & On-Site Checkout UI
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_SHOP_CATALOG = [
  {
    "sku": "MZ-ANATOMY-FULL-VAULT",
    "name": "Maison Zoe Complete 11-Assembly Sculpted Anatomy & Interlocking Couture Vault (DMLS + Master CAD)",
    "category": "couture",
    "unit_price_cents": 4800000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "bespoke commission + commercial CAD license",
    "badge": "MAISON ZOE · FLAGSHIP VAULT",
    "summary": "Complete 11-assembly sculptor-grade printable organic human anatomy (MZ-A0..A5) and interlocking stabilizing/calibration haute-couture wearables (MZ-01..06, 184,854 total tris) with multi-object .3MF/.STL/.SCAD/.OBJ master files.",
    "thumb": "./assets/plates/zoe-anatomia-photoreal-portrait.jpg",
    "features": [
      "All 11 watertight 2-manifold assemblies (22/22 independent Body-Part & Wearable sub-manifolds)",
      "Slide-keyed phalanx/wrist/cervical calibration docks + Single-Tool Torx T5 / M3 fasteners",
      "SHA-384 sealed multi-object .3MF / .STL / .SCAD / .OBJ vault + numbered provenance certificate"
    ]
  },
  {
    "sku": "MZ-HAND-DMANUS5-TI",
    "name": "Maison Zoe Sculpted 5-Fingered Hand & Interlocking Stabilizer Ring Parure (MZ-A4)",
    "category": "couture",
    "unit_price_cents": 1850000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered titanium commission + licensed CAD",
    "badge": "MAISON ZOE · BIOMECHANICS",
    "summary": "1:1 DMLS Ti-6Al-4V sculpted forearm and 5-fingered hand (13,862 body tris w/ 0.42 mm phalanx grooves) paired with 4 Champagne-Gold phalanx stabilizer & Hall-flux calibration rings and 5-bearing wrist cuff (14,280 wearable tris).",
    "thumb": "./assets/plates/couture-look-02-dmanus-gauntlet.jpg",
    "features": [
      "Multi-object .3MF/.STL separates sculpted hand (Object 1) & 4 stabilizer rings + cuff (Object 2)",
      "Flush N52 Hall-flux fiducials accelerate ReSkin tactile & finger-flexion calibration",
      "Includes D'Manus-5 16-DoF ceramic-bearing cartridge specification & 37.5 mm bayonet plinth"
    ]
  },
  {
    "sku": "MZ-CORSET-SPINE-TI",
    "name": "Maison Zoe Sculpted Hourglass Core & Interlocking 12-Rib Spine Corset (MZ-01 / MZ-05)",
    "category": "couture",
    "unit_price_cents": 1450000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered haute-couture piece + licensed CAD",
    "badge": "MAISON ZOE · HAUTE COUTURE",
    "summary": "Hollow 2.2 mm comfort-beveled wearable hourglass torso shell (11,040 tris) interlocked with 12 conformal Ti-6Al-4V rib blades, sternal shield, and butterfly vertebral medallions (27,480 tris; includes MZ-05 dorsal harness CAD).",
    "thumb": "./assets/plates/couture-look-01-titanium-corset.jpg",
    "features": [
      "27,480-tri MZ-01 12-rib hourglass corset + 18,888-tri MZ-05 butterfly spinal recovery harness",
      "Single-Tool Torx T5 / M3 serviceable ribs, MR63ZZ ceramic hinges & breathable liner shell",
      "Includes raw unbleached Florentine linen/silk drapery guide & numbered atelier stamp"
    ]
  },
  {
    "sku": "MZ-CHASSIS-ZONE-TI",
    "name": "Maison Zoe 1:1 Sculpted Anatomical Zone & Interlocking Wearable (MZ-A1, MZ-A3, MZ-A5, MZ-06)",
    "category": "couture",
    "unit_price_cents": 1250000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "per 1:1 modular titanium zone + licensed CAD",
    "badge": "MAISON ZOE · MODULAR ANATOMY",
    "summary": "Individual 1:1 sculpted anatomical zone + paired interlocking calibration wearable (select MZ-A1 Portrait Bust + Collar, MZ-A3 Wearable Pelvic Shell, MZ-A5 Sculpted Limb + Ankle Cuff, or MZ-06 Clavicle Yoke).",
    "thumb": "./assets/plates/couture-look-04-tensegrity-cape.jpg",
    "features": [
      "Choice of MZ-A1 Bust+Collar, MZ-A3 Pelvic Girdle, MZ-A5 Limb+Foot, or MZ-06 Clavicle Yoke",
      "Surface-conformal wearable stabilizer bands, IMU fiducial seats & captive M3 Torx bayonets",
      "Sealed multi-object .3MF / .STL / .SCAD / .OBJ DMLS & SLS bureau fabrication package"
    ]
  },
  {
    "sku": "MZ-COLLAR-CUFF-DUO",
    "name": "Maison Zoe 2-Tier 4D Auxetic Collar & Sculpted Kinetic Calibration Cuff (MZ-02 & MZ-03)",
    "category": "couture",
    "unit_price_cents": 480000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "paired wearable edition + licensed CAD",
    "badge": "MAISON ZOE · WEARABLE HOROLOGY",
    "summary": "Paired wearable horology duo: 2-tier 40-cell saddle-contoured 4D re-entrant auxetic neck collar (-22 deg, N52 calibration clasps) and oval-saddle Ti-6Al-4V kinetic wrist cuff with detachable 5-bearing Champagne-Gold bridge.",
    "thumb": "./assets/plates/couture-look-05-kinetic-wrist.jpg",
    "features": [
      "MZ-02 2-tier 4D Auxetic Collar (16,384 tris) + MZ-03 Kinetic Wrist Cuff (13,608 tris)",
      "Detachable 5x MR52ZZ ceramic bearing dorsal bridge synchronizes forearm & finger rings",
      "Multi-object .3MF / .STL / .SCAD files for SLS TPU-90A and DMLS Ti-6Al-4V / Gold"
    ]
  },
  {
    "sku": "MZ-RING-SPLIT-TI",
    "name": "Maison Zoe Articulated Phalanx Stabilizer & Calibration Ring (MZ-04 · US 4-13 Parametric)",
    "category": "couture",
    "unit_price_cents": 145000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered titanium jewelry + licensed CAD",
    "badge": "MAISON ZOE · FINE OBJECT",
    "summary": "Twin comfort-beveled Ti-6Al-4V phalanx cradles united by an interlocking Champagne-Gold X-cross knuckle stabilizer bridge and dual dorsal N52 Hall-flux calibration bezels (5,776 tris; fits human & MZ-A4 printed hands).",
    "thumb": "./assets/plates/couture-look-03-artisanal-objects.jpg",
    "features": [
      "Fits both human fingers (US 4-13 parametric .SCAD) and MZ-A4 printed phalanx grooves",
      "Braces PIP joint play while passive N52 Hall-flux bezels speed up sensor adaptation",
      "Multi-object .3MF / .STL / .OBJ for DMLS Ti-6Al-4V + 18k Gold PVD or cast platinum"
    ]
  },
  {
    "sku": "ZOE-OPEN-CORE",
    "name": "Zoe In-Browser Salon Preview",
    "category": "open-core",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "complimentary interactive browser preview",
    "badge": "SALON PREVIEW",
    "summary": "Interactive browser preview of Gear-1 Zoe conversation, 9 Sisters Honeycomb routing, Zero-Knowledge SHA-384 Vault verifier, and live WebGL2 3D showrooms prior to commercial licensing.",
    "thumb": "./assets/zoe-official-portrait.jpg",
    "launch_url": "../index.html#talk-to-zoe",
    "features": [
      "Live in-browser Gear-1 Zoe conversation & 9 Sisters Atelier preview",
      "Interactive WebGL2 3D showrooms for Anatomia 4D & Maison Zoe Couture",
      "Client-side SHA-384 Vault & Merkle site-integrity verification"
    ]
  },
  {
    "sku": "ZOE-MOBILE-STORE",
    "name": "Zoe Sovereign Mobile Suite (Android & Apple Signed Enterprise Edition)",
    "category": "software",
    "unit_price_cents": 29500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "perpetual seat license · zero monthly fee",
    "badge": "SOVEREIGN MOBILE",
    "summary": "Signed Android & Apple Swift sovereign companion with 3-layer Guided Vision math engine, HybridVisionBrainRouter, MediaProjection Screenshare, and offline Qwen2.5 inference.",
    "thumb": "./assets/zoe-official-avatar-512.png",
    "features": [
      "Signed Android & Apple Swift Fine-Press Folio builds (193/193 JUnit verified)",
      "On-device HybridVisionBrainRouter + 3-layer Guided Vision + live voice",
      "Perpetual sovereign seat with zero cloud subscription or telemetry"
    ]
  },
  {
    "sku": "CRYP-LAB-SOLO",
    "name": "Applied Cryptanalysis & CNSA 2.0 Lab Kit (Principal Researcher Seat)",
    "category": "lab-kits",
    "unit_price_cents": 125000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "single principal seat · perpetual",
    "badge": "RESEARCHER LICENSE",
    "summary": "8-lab offline cryptanalysis & post-quantum workbook (ECB, CTR crib, LCG, RSA Fermat, CBC-MAC, CNSA 2.0, Round-Diffusion, Zero-Bluff CI), negative controls, and deterministic lab_grader.py.",
    "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png",
    "features": [
      "8 structured offline cryptanalysis labs with paired negative controls",
      "Deterministic pure-stdlib lab_grader.py (8/8 automated verification)",
      "SHA256SUMS.lab sealed reference solutions & CNSA 2.0 transition guide"
    ]
  },
  {
    "sku": "CRYP-LAB-TEAM",
    "name": "Applied Cryptanalysis & CNSA 2.0 Lab Kit (Enterprise / University Cohort, 30 Seats)",
    "category": "lab-kits",
    "unit_price_cents": 950000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "up to 30 seats · institutional license",
    "badge": "COHORT LICENSE · 30 SEATS",
    "summary": "Institutional, defense, and security engineering cohort license up to 30 seats with SHA256SUMS.lab sealed curriculum, instructor keys, and air-gapped grading harness.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "Licensed for up to 30 security engineers or graduate researchers",
      "SHA256SUMS.lab sealed exercises, instructor solutions & negative-control harness",
      "Covers FIPS 180-4 length extension, RSA/ECC pitfalls & CNSA 2.0 migration"
    ]
  },
  {
    "sku": "ABLATION-PRO-ANNUAL",
    "name": "Ablation x Zoe Pro / Principal Reverse Engineer (Annual)",
    "category": "software",
    "unit_price_cents": 240000,
    "billing_mode": "subscription",
    "interval": "year",
    "cadence": "per seat / year · commercial dual-license",
    "badge": "COMMERCIAL PRO · 37 ISAS",
    "summary": "Commercial annual seat for Ablation x Zoe v2.96.0 across 37 ISAs & runtimes, Kevlar MCP CDR firewall profiles, GEM Spatial IR workbench, and BYO-Agent routing.",
    "thumb": "./assets/ablation/ablation-gem-lab-gui.png",
    "features": [
      "Commercial dual-license on original built-from-scratch Ablation RE engine",
      "Full 37-ISA lifter pack (PA-RISC, SPARC, z/OS, Versal, TriCore, DEX/JNI)",
      "Kevlar MCP CDR firewall profiles + native GEM Lab desktop releases"
    ]
  },
  {
    "sku": "ABLATION-PRO-PERP",
    "name": "Ablation x Zoe Pro Perpetual Commercial Dual-License (+ 1 Yr Updates)",
    "category": "software",
    "unit_price_cents": 490000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "perpetual commercial seat · 1 yr updates",
    "badge": "PERPETUAL COMMERCIAL",
    "summary": "Perpetual commercial dual-license on original Ablation defensive reverse-engineering code with zero GPL disclosure obligation plus one full year of 37-ISA updates.",
    "thumb": "./assets/ablation/ablation-gem-spatial-ir.png",
    "features": [
      "Perpetual commercial dual-license (removes GPL disclosure obligation)",
      "Includes 12 months of desktop workbench & 37-ISA lifter releases",
      "Offline local engine + BYO Anthropic, OpenAI, Gemini, CLI & MCP routing"
    ]
  },
  {
    "sku": "ABLATION-TEAM-SEAT",
    "name": "Ablation x Zoe Air-Gapped Defense & Firmware Team Seat (Annual)",
    "category": "software",
    "unit_price_cents": 1250000,
    "billing_mode": "subscription",
    "interval": "year",
    "cadence": "per air-gapped team seat / year",
    "badge": "DEFENSE & FIRMWARE TEAM",
    "summary": "Air-gapped commercial deployment for DFIR, semiconductor, and defense firmware teams with NIST SP 800-218 SSDF SBOM attestation and ISO 26262 TCL3 qualification packs.",
    "thumb": "./assets/ablation/ablation-cli-triage.png",
    "features": [
      "Air-gapped offline distribution + SHA-256/SHA-384 provenance packs",
      "NIST SP 800-218 SSDF SBOM & ISO 26262 TCL3 labeled-taint deliverables",
      "Multi-seat deployment & Kevlar MCP perimeter hardening profiles"
    ]
  },
  {
    "sku": "ABLATION-ENT-CEROTTO",
    "name": "Ablation Enterprise + Cerotto v0.6.0 C11 Forensics Suite (Annual)",
    "category": "software",
    "unit_price_cents": 2800000,
    "billing_mode": "subscription",
    "interval": "year",
    "cadence": "enterprise license / year",
    "badge": "ENTERPRISE + CEROTTO C11",
    "summary": "Flagship air-gapped Ablation Enterprise deployment bundled with the proprietary Cerotto v0.6.0 C11 forensic engine correlating agent JSONL telemetry, Linux audit trees, and E01 images.",
    "thumb": "./assets/ablation/ablation-treemap-chart.png",
    "features": [
      "Full Ablation Air-Gapped Defense & Firmware Team capability suite",
      "Proprietary Cerotto v0.6.0 C11 E01 disk & agent incident forensics workbench",
      "Dedicated custom ISA lifter engineering & priority advisory SLA"
    ]
  },
  {
    "sku": "CRYPTOGATE-TEAM-MO",
    "name": "NuClide CryptoGate Commercial CI/CD License (Unlimited Internal Repos)",
    "category": "software",
    "unit_price_cents": 150000,
    "billing_mode": "subscription",
    "interval": "month",
    "cadence": "per organization / month",
    "badge": "COMMERCIAL CI/CD",
    "summary": "Proprietary non-GPL CI/CD commercial license for unlimited internal repositories with NCG-001..NCG-015 scanning, CycloneDX 1.5 CBOM, and SARIF 2.1.0 release gates.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "Removes GPL-3.0 disclosure obligation across proprietary CI/CD pipelines",
      "Unlimited internal repositories, SARIF 2.1.0 & CycloneDX 1.5 CBOM exports",
      "Active zero-bluff verifiers including verify sha512-lenext & RSA/CTR checks"
    ]
  },
  {
    "sku": "CRYPTOGATE-ENT-YR",
    "name": "NuClide CryptoGate Sovereign Air-Gapped Enterprise License (Annual)",
    "category": "software",
    "unit_price_cents": 2400000,
    "billing_mode": "subscription",
    "interval": "year",
    "cadence": "enterprise air-gapped / year",
    "badge": "AIR-GAPPED ENTERPRISE",
    "summary": "Sovereign air-gapped tarball distribution with reproducible cryptographic attestation, custom CNSA 2.0 transition policy thresholds, and executive engineering SLA.",
    "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png",
    "features": [
      "Signed air-gapped offline tarball + SHA-384 Merkle verification",
      "Custom CNSA 2.0 & post-quantum policy enforcement across enterprise orgs",
      "Dedicated cryptographic architecture support SLA"
    ]
  },
  {
    "sku": "AUDIT-72H-STARTUP",
    "name": "72-Hour Air-Gapped Crypto & CNSA 2.0 Readiness Audit (Single Codebase)",
    "category": "audits",
    "unit_price_cents": 1500000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "fixed 72-hour engagement",
    "badge": "72H EXECUTIVE AUDIT",
    "summary": "72-hour air-gapped cryptographic inventory, active zero-bluff proof-of-weakness verification, CycloneDX 1.5 CBOM, SARIF 2.1.0, and SHA-384 sealed executive scorecard.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "0-24h containment, 24-48h hardening, 48-72h CNSA 2.0 migration roadmap",
      "Active zero-bluff proof-of-weakness verification (0% speculative bluffing)",
      "Delivered with CycloneDX 1.5 CBOM, SARIF 2.1.0 & sealed board scorecard"
    ]
  },
  {
    "sku": "AUDIT-72H-ENTERPRISE",
    "name": "72-Hour Air-Gapped Multi-Repo & Defense CBOM Cryptographic Audit",
    "category": "audits",
    "unit_price_cents": 4500000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "multi-repo & defense CBOM scope",
    "badge": "SOVEREIGN DEFENSE AUDIT",
    "summary": "Comprehensive multi-repository, firmware, and defense CBOM air-gapped audit with active zero-bluff verification, executive board briefing, and CNSA 2.0 architecture review.",
    "thumb": "./assets/ablation/ablation-rings-chart.png",
    "features": [
      "Multi-repository source + stripped binary firmware cryptographic audit",
      "Active zero-bluff verification across symmetric, public-key & hash-MAC surfaces",
      "Executive remediation architecture briefing + SHA-384 provenance seal"
    ]
  },
  {
    "sku": "COLLECTOR-DIGITAL-PACK",
    "name": "9-Sisters Archival 300-DPI Vector Master & Studio Plate Portfolio",
    "category": "collector",
    "unit_price_cents": 19500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered archival digital portfolio",
    "badge": "ATELIER ARCHIVE",
    "summary": "Complete 300-DPI vector emblem masters across all 9 canonical sisters paired with full-resolution Maison Zoe studio plates.",
    "thumb": "./assets/nine_sisters_poster.svg",
    "features": [
      "All 9 canonical sister 300-DPI SVG vector masters",
      "High-resolution Maison Zoe & Anatomia 4D studio plates",
      "SHA-384 sealed offline archival edition"
    ]
  },
  {
    "sku": "COLLECTOR-BUTTON-125",
    "name": "Numbered Zoe 1.25\" Ruby GEM Atelier Pin",
    "category": "collector",
    "unit_price_cents": 8500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered edition · tracked dispatch",
    "badge": "ATELIER OBJECT",
    "summary": "1.25-inch heavy-gauge steel atelier pin finished in Deep Crimson Ruby archival matte laminate.",
    "thumb": "./support/assets/zoe_ruby_gem_button_1.25in.svg",
    "features": [
      "1.25-inch steel atelier pin with archival matte finish",
      "Full Deep Crimson Ruby wrap bleed around faceted GEM",
      "Individually numbered archival backing card"
    ]
  },
  {
    "sku": "COLLECTOR-STICKER-3IN",
    "name": "Zoe 3\" Ruby GEM Archival Matte Emblem",
    "category": "collector",
    "unit_price_cents": 9500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "archival edition · tracked dispatch",
    "badge": "ATELIER OBJECT",
    "summary": "Heavyweight 3-inch UV-sealed matte die-cut emblem in Deep Crimson Ruby, Champagne Gold, and Deep Ocean Teal.",
    "thumb": "./support/assets/zoe_ruby_gem_sticker_3in.svg",
    "features": [
      "3-inch heavyweight weatherproof archival matte vinyl",
      "Deep Crimson Ruby, Champagne Gold & Deep Ocean Teal palette",
      "Engineered for anodized aluminum workstations and field cases"
    ]
  },
  {
    "sku": "COLLECTOR-SHEET-4X6",
    "name": "9-Sisters 4\"x6\" Complete Signet Folio Sheet",
    "category": "collector",
    "unit_price_cents": 16500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered folio sheet · tracked dispatch",
    "badge": "ATELIER FOLIO",
    "summary": "All 9 bespoke sister signets and Independent OS badges presented on a numbered 4x6-inch Ruby-to-Teal archival folio sheet.",
    "thumb": "./support/assets/nine_sisters_sticker_sheet_4x6in.svg",
    "features": [
      "4x6-inch kiss-cut folio with all 9 Canonical Sister emblems",
      "Includes Independent OS signet badges (Zoe-OS through Lumen-OS)",
      "UV-resistant archival matte museum stock"
    ]
  },
  {
    "sku": "COLLECTOR-STICKER-PACK",
    "name": "9-Sisters Signet & Pin Collector Set",
    "category": "collector",
    "unit_price_cents": 29500,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "bundled collector set · saves $50",
    "badge": "COLLECTOR SET",
    "summary": "4\"x6\" 9-Sisters folio sheet ($165) + 3\" Ruby GEM emblem ($95) + 1.25\" atelier pin ($85) = $345 standalone value, presented as a $295 collector set.",
    "thumb": "./support/assets/nine_sisters_sticker_sheet_4x6in.svg",
    "features": [
      "Includes 9-Sisters 4\"x6\" Signet Folio Sheet ($165 value)",
      "Includes 3\" Ruby GEM Emblem ($95) + 1.25\" Atelier Pin ($85)",
      "Saves $50 versus standalone acquisition"
    ]
  },
  {
    "sku": "PATCH-BAUHAUS-1984",
    "name": "1984 Bauhaus GEM 3.5\" Numbered Woven Atelier Crest",
    "category": "collector",
    "unit_price_cents": 24000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered textile crest · + 3\" emblem",
    "badge": "WOVEN CREST",
    "summary": "High-density merrowed-edge 3.5-inch woven atelier crest celebrating ZOE STEM ENGINE WITH PLAY, accompanied by a 3-inch Ruby GEM emblem.",
    "thumb": "./support/assets/patch-bauhaus.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven textile crest",
      "Accompanied by 3-inch Zoe Ruby GEM archival emblem",
      "Numbered atelier presentation sleeve"
    ]
  },
  {
    "sku": "PATCH-SKYWARD-KITE",
    "name": "Skyward GEM Kite 3.5\" Numbered Woven Atelier Crest",
    "category": "collector",
    "unit_price_cents": 24000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered textile crest · + 3\" emblem",
    "badge": "WOVEN CREST",
    "summary": "High-density merrowed-edge 3.5-inch woven atelier crest featuring crescent starlight, kite flight, and faceted Ruby GEM (+ 3\" emblem).",
    "thumb": "./support/assets/patch-skyward.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven textile crest",
      "Accompanied by 3-inch Zoe Ruby GEM archival emblem",
      "Numbered atelier presentation sleeve"
    ]
  },
  {
    "sku": "PATCH-NEUROGARDEN-ROSE",
    "name": "Neurogarden Rose & GEM 3.5\" Numbered Woven Atelier Crest",
    "category": "collector",
    "unit_price_cents": 24000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "numbered textile crest · + 3\" emblem",
    "badge": "WOVEN CREST",
    "summary": "High-density merrowed-edge 3.5-inch woven atelier crest uniting botanical Neurogarden rose geometry with the Ruby GEM (+ 3\" emblem).",
    "thumb": "./support/assets/patch-neurogarden.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven textile crest",
      "Accompanied by 3-inch Zoe Ruby GEM archival emblem",
      "Numbered atelier presentation sleeve"
    ]
  },
  {
    "sku": "COLLECTOR-FULL-BOX",
    "name": "The 9-Sisters Numbered Presentation Coffret (Complete Collector Box)",
    "category": "collector",
    "unit_price_cents": 89000,
    "billing_mode": "payment",
    "interval": null,
    "cadence": "complete numbered coffret · saves $175",
    "badge": "PRESENTATION COFFRET",
    "summary": "All 3 woven atelier crests ($720) + 4\"x6\" signet folio ($165) + 3\" emblem ($95) + 1.25\" pin ($85) = $1,065 standalone sum, presented in a numbered $890 coffret.",
    "thumb": "./support/assets/patch-neurogarden.jpg",
    "features": [
      "All 3 numbered 3.5\" woven crests (Bauhaus, Skyward, Neurogarden)",
      "4\"x6\" 9-Sisters Signet Folio + 3\" Ruby GEM Emblem + 1.25\" Atelier Pin",
      "Insured tracked US dispatch; saves $175 vs. standalone pieces"
    ]
  }
];

  var state = {
    catalog: FALLBACK_SHOP_CATALOG.slice(),
    category: "all",
    query: "",
    adapterMode: "offline_receipt",
    receiptBlobUrl: null
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else if (k === "hidden") {
          if (attrs[k]) {
            node.setAttribute("hidden", "");
          }
        } else {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function formatUsd(cents) {
    var safe = Math.max(0, Math.round(Number(cents) || 0));
    return "$" + (safe / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function resolveShopThumb(thumbPath) {
    var clean = String(thumbPath || "./assets/zoe-official-avatar-512.png");
    if (clean.indexOf("../") === 0 || clean.indexOf("/") === 0) {
      return clean;
    }
    return "../" + clean.replace(/^\.\//, "");
  }

  function getCartQtyBySku() {
    var map = Object.create(null);
    if (!window.NuClideCart) {
      return map;
    }
    window.NuClideCart.getItems().forEach(function (it) {
      map[it.sku] = (map[it.sku] || 0) + it.qty;
    });
    return map;
  }

  function filterCatalog() {
    var q = state.query.trim().toLowerCase();
    return state.catalog.filter(function (item) {
      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }
      if (!q) {
        return true;
      }
      var haystack = [
        item.sku,
        item.name,
        item.category,
        item.badge,
        item.cadence,
        item.summary,
        (item.features || []).join(" ")
      ].join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function buildCatalogCard(item, cartQtyMap) {
    var qtyInCart = cartQtyMap[item.sku] || 0;
    var card = el("article", {
      className: "shop-card" + (qtyInCart > 0 ? " is-in-cart" : ""),
      "data-sku": item.sku
    });

    var thumbWrap = el("div", { className: "shop-thumb-wrap" });
    thumbWrap.appendChild(el("img", {
      className: "shop-thumb",
      src: resolveShopThumb(item.thumb),
      alt: item.name,
      loading: "lazy"
    }));
    thumbWrap.appendChild(el("span", { className: "shop-thumb-badge" }, item.badge || item.category));
    card.appendChild(thumbWrap);

    var body = el("div", { className: "shop-body" });
    var skuRow = el("div", { className: "shop-sku-row" });
    skuRow.appendChild(el("span", { className: "shop-sku" }, item.sku));
    if (qtyInCart > 0) {
      skuRow.appendChild(el("span", { className: "shop-in-cart-pill" }, qtyInCart + " in cart"));
    }
    body.appendChild(skuRow);

    body.appendChild(el("h3", null, item.name));

    var priceRow = el("div", { className: "shop-price-row" });
    priceRow.appendChild(el("strong", { className: "shop-price" }, item.unit_price_cents === 0 ? "Salon Preview" : formatUsd(item.unit_price_cents)));
    priceRow.appendChild(el("span", { className: "shop-cadence" }, item.cadence || ""));
    body.appendChild(priceRow);

    body.appendChild(el("p", { className: "shop-summary" }, item.summary));

    var featList = el("ul", { className: "shop-features" });
    (item.features || []).forEach(function (f) {
      featList.appendChild(el("li", null, f));
    });
    body.appendChild(featList);

    var actions = el("div", { className: "shop-card-actions" });
    if (item.billing_mode === "free" || item.unit_price_cents === 0) {
      actions.appendChild(el("a", {
        className: "btn btn-teal-folio btn-sm",
        href: item.launch_url || "../index.html#talk-to-zoe"
      }, (item.sku === "ZOE-OPEN-CORE" ? "Open Directly" : "Request Edition")));
    } else {
      var addBtn = el("button", {
        type: "button",
        className: "btn btn-ruby btn-sm",
        "data-add-sku": item.sku
      }, qtyInCart > 0 ? "Add Another (+1)" : "Add to Cart");
      addBtn.addEventListener("click", function () {
        if (window.NuClideCart) {
          window.NuClideCart.addItem(item, 1);
        }
      });
      actions.appendChild(addBtn);

      if (qtyInCart > 0) {
        var drawerBtn = el("button", {
          type: "button",
          className: "btn btn-folio btn-sm"
        }, "Open Cart Drawer");
        drawerBtn.addEventListener("click", function () {
          if (window.NuClideCart) {
            window.NuClideCart.openDrawer();
          }
        });
        actions.appendChild(drawerBtn);
      }
    }

    body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  function renderCatalog() {
    var grid = document.getElementById("shopCatalogGrid");
    var badge = document.getElementById("shopCountBadge");
    var emptyNotice = document.getElementById("shopEmptyNotice");
    if (!grid) {
      return;
    }

    var filtered = filterCatalog();
    var qtyMap = getCartQtyBySku();

    grid.textContent = "";
    var frag = document.createDocumentFragment();
    filtered.forEach(function (item) {
      frag.appendChild(buildCatalogCard(item, qtyMap));
    });
    grid.appendChild(frag);

    if (badge) {
      badge.textContent = filtered.length + " of " + state.catalog.length + " SKUs";
    }
    if (emptyNotice) {
      emptyNotice.hidden = filtered.length > 0;
    }
  }

  function renderCheckoutSummary() {
    var statusEl = document.getElementById("checkoutCartStatus");
    var listEl = document.getElementById("checkoutCartSummary");
    var subtotalEl = document.getElementById("checkoutSubtotalReadout");
    var submitBtn = document.getElementById("runCheckoutBtn");
    if (!statusEl || !listEl || !subtotalEl || !window.NuClideCheckout) {
      return;
    }

    var rawItems = window.NuClideCart ? window.NuClideCart.getItems() : [];
    var normalized = window.NuClideCheckout.normalizeCheckoutCart(rawItems, state.catalog);

    listEl.textContent = "";
    statusEl.className = "checkout-alert";

    if (!normalized.ok) {
      statusEl.classList.add(rawItems.length ? "is-warn" : "checkout-alert");
      statusEl.textContent = normalized.error;
      subtotalEl.textContent = "$0.00";
      if (submitBtn) {
        submitBtn.disabled = true;
      }
      if (rawItems.length) {
        rawItems.forEach(function (raw) {
          var row = el("div", { className: "checkout-line-row" });
          var info = el("div", { className: "checkout-line-info" });
          info.appendChild(el("strong", null, raw.name || raw.sku));
          info.appendChild(el("small", null, raw.sku + " · qty " + raw.qty + (raw.cadence ? " · " + raw.cadence : "")));
          row.appendChild(info);
          row.appendChild(el("span", { className: "checkout-line-total" }, formatUsd(raw.unit_price_cents * raw.qty)));
          listEl.appendChild(row);
        });
      }
      return;
    }

    statusEl.classList.add("is-ok");
    var modeDesc = normalized.billing_mode === "subscription"
      ? ("Uniform subscription cadence (" + normalized.interval + ") verified against canonical catalog.")
      : "Uniform one-time purchase cart verified against canonical catalog.";
    statusEl.textContent = modeDesc;
    subtotalEl.textContent = formatUsd(normalized.subtotal_cents);
    if (submitBtn) {
      submitBtn.disabled = false;
    }

    normalized.items.forEach(function (item) {
      var row = el("div", { className: "checkout-line-row" });
      var info = el("div", { className: "checkout-line-info" });
      info.appendChild(el("strong", null, item.name));
      info.appendChild(el("small", null, item.sku + " · qty " + item.qty + " x " + formatUsd(item.unit_price_cents) + (item.cadence ? " (" + item.cadence + ")" : "")));
      row.appendChild(info);
      row.appendChild(el("span", { className: "checkout-line-total" }, formatUsd(item.line_total_cents)));
      listEl.appendChild(row);
    });
  }

  function setAdapterMode(mode) {
    state.adapterMode = mode;
    document.querySelectorAll("[data-adapter-mode]").forEach(function (btn) {
      var active = btn.getAttribute("data-adapter-mode") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var pOffline = document.getElementById("panelOfflineReceipt");
    var pStripe = document.getElementById("panelStripeEmbedded");
    var pMor = document.getElementById("panelMorOverlay");
    if (pOffline) { pOffline.hidden = mode !== "offline_receipt"; }
    if (pStripe) { pStripe.hidden = mode !== "stripe_embedded"; }
    if (pMor) { pMor.hidden = mode !== "mor_overlay"; }

    var submitBtn = document.getElementById("runCheckoutBtn");
    if (submitBtn) {
      if (mode === "offline_receipt") {
        submitBtn.textContent = "Generate Verified SHA-384 Order Receipt";
      } else if (mode === "stripe_embedded") {
        submitBtn.textContent = "Create Stripe Edge Checkout Session";
      } else {
        submitBtn.textContent = "Build / Launch MoR Overlay Checkout";
      }
    }
  }

  function setStatusBox(msg, kind) {
    var box = document.getElementById("checkoutStatusBox");
    if (!box) {
      return;
    }
    box.className = "checkout-status-box";
    if (kind === "ok") {
      box.classList.add("is-ok");
    } else if (kind === "error") {
      box.classList.add("is-error");
    }
    box.textContent = msg;
  }

  function showReceiptOutput(jsonObj, pillText, noteText, filename) {
    var wrap = document.getElementById("checkoutReceiptOut");
    var pre = document.getElementById("receiptJsonPre");
    var pill = document.getElementById("receiptVerifyPill");
    var note = document.getElementById("receiptDigestNote");
    var dlBtn = document.getElementById("downloadReceiptBtn");
    if (!wrap || !pre) {
      return;
    }
    var pretty = JSON.stringify(jsonObj, null, 2);
    pre.textContent = pretty;
    if (pill) {
      pill.textContent = pillText;
    }
    if (note) {
      note.textContent = noteText;
    }
    if (dlBtn) {
      if (state.receiptBlobUrl) {
        URL.revokeObjectURL(state.receiptBlobUrl);
      }
      var blob = new Blob([pretty + "\n"], { type: "application/json" });
      state.receiptBlobUrl = URL.createObjectURL(blob);
      dlBtn.setAttribute("href", state.receiptBlobUrl);
      dlBtn.setAttribute("download", filename || "order.nuclide-order.json");
    }
    wrap.hidden = false;
  }

  async function handleRunCheckout() {
    if (!window.NuClideCheckout || !window.NuClideCart) {
      return;
    }
    var rawItems = window.NuClideCart.getItems();
    var buyerEmailEl = document.getElementById("buyerEmail");
    var notesEl = document.getElementById("deliveryNotes");
    var workerUrlEl = document.getElementById("stripeWorkerUrl");
    var stripeUiModeEl = document.getElementById("stripeUiMode");
    var morProviderEl = document.getElementById("morProvider");
    var morVendorIdEl = document.getElementById("morVendorId");
    var morUrlEl = document.getElementById("morCheckoutUrl");

    var adapterConfig = {
      mode: state.adapterMode,
      stripeWorkerUrl: workerUrlEl ? workerUrlEl.value : "",
      uiMode: stripeUiModeEl ? stripeUiModeEl.value : "embedded",
      morProvider: morProviderEl ? morProviderEl.value : "paddle",
      morVendorId: morVendorIdEl ? morVendorIdEl.value : "",
      morCheckoutUrl: morUrlEl ? morUrlEl.value : ""
    };
    var buyerMeta = {
      buyer_email: buyerEmailEl ? buyerEmailEl.value : "",
      delivery_notes: notesEl ? notesEl.value : ""
    };

    var receiptWrap = document.getElementById("checkoutReceiptOut");
    if (receiptWrap) {
      receiptWrap.hidden = true;
    }
    setStatusBox("Running " + state.adapterMode + " adapter...", "");

    try {
      var res = await window.NuClideCheckout.runCheckout(rawItems, adapterConfig, buyerMeta, state.catalog);
      if (!res || !res.ok) {
        setStatusBox((res && res.error) ? res.error : "Checkout could not proceed.", "error");
        return;
      }

      if (res.mode === "offline_receipt") {
        var ver = await window.NuClideCheckout.verifyOfflineReceipt(res.receipt);
        setStatusBox(
          "Generated nuclide-order/v1 receipt " + res.receipt.order_id + " (" + formatUsd(res.receipt.subtotal_cents) + "). Self-check: " + ver.reason,
          ver.ok ? "ok" : "error"
        );
        showReceiptOutput(
          res.receipt,
          ver.ok ? "SHA-384 DIGEST VERIFIED" : "VERIFICATION MISMATCH",
          "Tamper-evident canonical SHA-384 seal: " + res.receipt.sha384_hex,
          res.receipt.order_id.toLowerCase() + ".nuclide-order.json"
        );
        return;
      }

      if (res.mode === "stripe_embedded") {
        var mountEl = document.getElementById("checkoutMount");
        if (window.Stripe && res.session && res.session.publishable_key && res.session.client_secret && mountEl) {
          var stripe = window.Stripe(res.session.publishable_key);
          var embedded = await stripe.initEmbeddedCheckout({
            fetchClientSecret: function () {
              return Promise.resolve(res.session.client_secret);
            }
          });
          mountEl.textContent = "";
          embedded.mount("#checkoutMount");
          setStatusBox("Stripe Embedded Checkout mounted for session " + res.session.session_id + ".", "ok");
        } else if (res.ui_mode === "embedded" && res.session && res.session.publishable_key && res.session.client_secret && mountEl) {
          mountStripeWorkerEmbed(mountEl, res.worker_url, res.session);
          setStatusBox("Loading PCI-DSS Stripe Embedded Checkout right inside /shop/ (session " + res.session.session_id + ")...", "ok");
        } else if (res.session && res.session.checkout_url && mountEl) {
          mountEl.textContent = "";
          var linkBtn = el("a", {
            className: "btn btn-ruby btn-sm",
            href: res.session.checkout_url,
            rel: "noopener noreferrer"
          }, "Continue to Branded Stripe Checkout");
          mountEl.appendChild(linkBtn);
          setStatusBox("Stripe Hosted Checkout session created (" + res.session.session_id + "). Click Continue to complete payment.", "ok");
        } else {
          setStatusBox("Stripe Worker session created (" + (res.session && res.session.session_id ? res.session.session_id : "ok") + "). Configure STRIPE_PUBLISHABLE_KEY on the Worker to mount Embedded Checkout.", "ok");
        }
        showReceiptOutput(
          res.session,
          "EDGE WORKER SESSION",
          "Worker: " + res.worker_url + " | UI mode: " + res.ui_mode,
          "stripe-session.json"
        );
        return;
      }

      if (res.mode === "mor_overlay") {
        setStatusBox(
          res.sdk_present
            ? ("Invoked operator-injected " + res.provider + " overlay SDK.")
            : ("Prepared normalized " + res.provider + " MoR overlay payload (" + formatUsd(res.payload.subtotal_cents) + "). Zero external MoR script tags loaded in static build."),
          "ok"
        );
        showReceiptOutput(
          res.payload,
          "MOR PAYLOAD READY",
          "Provider: " + res.provider + " | Billing: " + res.payload.billing_mode,
          "mor-payload.json"
        );
      }
    } catch (err) {
      setStatusBox("Checkout error: " + (err && err.message ? err.message : String(err)), "error");
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-shop-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.category = btn.getAttribute("data-shop-cat") || "all";
        document.querySelectorAll("[data-shop-cat]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderCatalog();

  document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-quick-sku");
      var item = CATALOG_BY_SKU[sku];
      if (item && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
        window.NuClideCart.addItem(item, 1);
      }
      var co = document.getElementById("checkout");
      if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
    });
  });

      });
    });

    var searchInput = document.getElementById("shopSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value || "";
        renderCatalog();

  document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-quick-sku");
      var item = CATALOG_BY_SKU[sku];
      if (item && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
        window.NuClideCart.addItem(item, 1);
      }
      var co = document.getElementById("checkout");
      if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
    });
  });

      });
    }

    var openCartBtn = document.getElementById("shopOpenCartBtn");
    if (openCartBtn) {
      openCartBtn.addEventListener("click", function () {
        if (window.NuClideCart) {
          window.NuClideCart.openDrawer();
        }
      });
    }

    document.querySelectorAll("[data-adapter-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setAdapterMode(btn.getAttribute("data-adapter-mode") || "offline_receipt");
      });
    });

    var runBtn = document.getElementById("runCheckoutBtn");
    if (runBtn) {
      runBtn.addEventListener("click", handleRunCheckout);
    }

    window.addEventListener("nuclide:cart-change", function () {
      renderCatalog();

  document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-quick-sku");
      var item = CATALOG_BY_SKU[sku];
      if (item && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
        window.NuClideCart.addItem(item, 1);
      }
      var co = document.getElementById("checkout");
      if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
    });
  });

      renderCheckoutSummary();
    });
  }

  function syncRemoteCatalogIfOnline() {
    if (window.location.protocol === "file:" || typeof fetch !== "function") {
      return;
    }
    fetch("../sisters-data.json", { cache: "no-store" })
      .then(function (resp) {
        return resp.ok ? resp.json() : null;
      })
      .then(function (json) {
        if (!json || !Array.isArray(json.shop_catalog) || !json.shop_catalog.length) {
          return;
        }
        if (JSON.stringify(json.shop_catalog) === JSON.stringify(state.catalog)) {
          return;
        }
        state.catalog = json.shop_catalog;
        renderCatalog();

  document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-quick-sku");
      var item = CATALOG_BY_SKU[sku];
      if (item && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
        window.NuClideCart.addItem(item, 1);
      }
      var co = document.getElementById("checkout");
      if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
    });
  });

        renderCheckoutSummary();
      })
      .catch(function () {
        // Keep embedded fallback catalog cleanly
      });
  }

  var DEFAULT_STRIPE_WORKER_URL = "";
  var STRIPE_WORKER_STORAGE_KEY = "nuclide_stripe_worker_url_v1";
  var activeEmbedListener = null;

  function getSavedStripeWorkerUrl() {
    if (DEFAULT_STRIPE_WORKER_URL) {
      return DEFAULT_STRIPE_WORKER_URL;
    }
    try {
      return (window.localStorage && window.localStorage.getItem(STRIPE_WORKER_STORAGE_KEY)) || "";
    } catch (_err) {
      return "";
    }
  }

  function saveStripeWorkerUrl(urlVal) {
    try {
      if (window.localStorage) {
        if (urlVal) {
          window.localStorage.setItem(STRIPE_WORKER_STORAGE_KEY, urlVal);
        } else {
          window.localStorage.removeItem(STRIPE_WORKER_STORAGE_KEY);
        }
      }
    } catch (_err) {
      // Ignore storage failures in private/file contexts
    }
  }

  async function verifyAndShowStripeCompletion(workerUrl, sessionId) {
    if (!window.NuClideCheckout || typeof window.NuClideCheckout.fetchStripeSessionStatus !== "function") {
      return;
    }
    setStatusBox("Verifying completed Stripe session " + sessionId + " with Edge Worker...", "");
    var st = await window.NuClideCheckout.fetchStripeSessionStatus(workerUrl, sessionId);
    if (!st || !st.ok) {
      setStatusBox("Could not verify Stripe session status: " + (st && st.error ? st.error : "unknown error"), "error");
      return;
    }
    var paid = st.payment_status === "paid" || st.status === "complete";
    var amtLabel = Number.isInteger(st.amount_total) ? formatUsd(st.amount_total) : "";
    if (paid && window.NuClideCart && typeof window.NuClideCart.clear === "function") {
      window.NuClideCart.clear();
    }
    setStatusBox(
      paid
        ? ("Payment confirmed for session " + st.session_id + (amtLabel ? " (" + amtLabel + ")" : "") + ". Thank you for supporting NuClide Research.")
        : ("Stripe session " + st.session_id + " status: " + (st.status || "open") + " (payment: " + (st.payment_status || "unpaid") + ")."),
      paid ? "ok" : ""
    );
    showReceiptOutput(
      st,
      paid ? "STRIPE PAYMENT CONFIRMED" : "STRIPE SESSION STATUS",
      "Verified server-side via Edge Worker /api/checkout/status",
      "stripe-confirmation-" + st.session_id + ".json"
    );
  }

  function mountStripeWorkerEmbed(mountEl, workerUrl, session) {
    if (activeEmbedListener) {
      window.removeEventListener("message", activeEmbedListener);
      activeEmbedListener = null;
    }
    var workerOrigin = "";
    try {
      workerOrigin = new URL(workerUrl).origin;
    } catch (_err) {
      setStatusBox("Invalid Worker URL origin for embed.", "error");
      return;
    }

    mountEl.textContent = "";
    var iframe = el("iframe", {
      className: "stripe-embed-frame",
      src: workerUrl.replace(/\/+$/, "") + "/embed",
      title: "NuClide PCI-DSS Stripe Embedded Checkout",
      allow: "payment"
    });
    mountEl.appendChild(iframe);

    var sentMount = false;
    activeEmbedListener = function (ev) {
      if (ev.origin !== workerOrigin || !ev.data || typeof ev.data !== "object") {
        return;
      }
      if (ev.data.type === "nuclide:stripe-ready" && !sentMount && iframe.contentWindow) {
        sentMount = true;
        iframe.contentWindow.postMessage({
          type: "nuclide:stripe-mount",
          publishable_key: session.publishable_key,
          client_secret: session.client_secret,
          session_id: session.session_id
        }, workerOrigin);
      } else if (ev.data.type === "nuclide:stripe-mounted") {
        setStatusBox("Stripe Embedded Checkout is live inside /shop/ (session " + session.session_id + "). Card, Apple Pay, Google Pay, and Link stay right on nuclide-research.com.", "ok");
      } else if (ev.data.type === "nuclide:stripe-complete") {
        mountEl.textContent = "";
        mountEl.appendChild(el("div", { className: "checkout-confirm-banner" }, "Payment submitted. Confirming receipt with Edge Worker..."));
        verifyAndShowStripeCompletion(workerUrl, ev.data.session_id || session.session_id);
      } else if (ev.data.type === "nuclide:stripe-error") {
        setStatusBox("Stripe Embedded Checkout error: " + (ev.data.error || "unable to initialize"), "error");
      }
    };
    window.addEventListener("message", activeEmbedListener);
  }

  function init() {
    var workerUrlEl = document.getElementById("stripeWorkerUrl");
    var savedUrl = getSavedStripeWorkerUrl();
    if (workerUrlEl && savedUrl) {
      workerUrlEl.value = savedUrl;
    }
    if (workerUrlEl) {
      workerUrlEl.addEventListener("change", function () {
        saveStripeWorkerUrl((workerUrlEl.value || "").trim());
      });
    }

    setAdapterMode(DEFAULT_STRIPE_WORKER_URL ? "stripe_embedded" : "offline_receipt");
    bindEvents();
    renderCatalog();

  document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sku = btn.getAttribute("data-quick-sku");
      var item = CATALOG_BY_SKU[sku];
      if (item && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
        window.NuClideCart.addItem(item, 1);
      }
      var co = document.getElementById("checkout");
      if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
    });
  });

    renderCheckoutSummary();
    setStatusBox(
      DEFAULT_STRIPE_WORKER_URL
        ? "Ready. Select items and click Create Stripe Edge Checkout Session to pay right on nuclide-research.com."
        : "Ready. Select items and click Generate Verified SHA-384 Order Receipt for instant offline nuclide-order/v1 verification, or switch to Stripe Edge Worker.",
      ""
    );
    syncRemoteCatalogIfOnline();

    if (typeof window !== "undefined" && window.location && window.location.search) {
      var params = new URLSearchParams(window.location.search);
      var returnedSid = params.get("session_id");
      if (returnedSid && savedUrl) {
        setAdapterMode("stripe_embedded");
        verifyAndShowStripeCompletion(savedUrl, returnedSid);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
