/* ==========================================================================
   nuclide-research.com/shop/shop.js
   Pure Non-Commercial Open Artifact & CAD Archive Controller
   Open research archive controller | Strict CSP 'self'.
   ========================================================================== */
(function () {
  "use strict";

  var ARCHIVE_ARTIFACTS = [
    {
      code: "NCL-EQ-NMK21",
      cat: "partner",
      badge: "THEOREM 21 · PDF + PYTHON",
      title: "The Nicholas Michael Kloster Equation (Pan-CNS Master Formulation)",
      desc: "Single-expression Duhamel-Ito + 3D Green's BBB PDE + Linear-Quadratic OER + MacKay probit + Fubini/Dirac duality treatise & SymPy proof.",
      href: "../partner/downloads/NICHOLAS_MICHAEL_KLOSTER_EQUATION.pdf",
      cta: "Download Treatise (.PDF)"
    },
    {
      code: "NCL-COMP-2026",
      cat: "partner",
      badge: "MASTER COMPENDIUM · 21 PAPERS",
      title: "Zoe Unified Research Compendium (Carbon v5.0 Edition)",
      desc: "Consolidates all historical Zoe papers (01-18), Theorems 1-21, 17 ALGORITHMS.md operations, CellGemma, MechGemma, and global AI acknowledgments.",
      href: "../partner/downloads/ZOE_UNIFIED_RESEARCH_COMPENDIUM.pdf",
      cta: "Download Compendium (.PDF)"
    },
    {
      code: "NCL-THM-1920",
      cat: "partner",
      badge: "THEOREMS 19 & 20 · LATEX/PDF",
      title: "Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics",
      desc: "Three-chapter treatise pairing TikTok/YouTube sequence dynamics, Hill-Langmuir BCE gradient conservation (68,874x), and decay lambda = exp(-dt/tau) with CellGemma.",
      href: "../partner/downloads/TEMPORAL_RECEPTOR_ENGAGEMENT_CELLGEMMA.pdf",
      cta: "Download Paper (.PDF)"
    },
    {
      code: "NCL-CELLGEMMA-CORE",
      cat: "partner",
      badge: "PYTHON ENGINE · 10/10 PYTEST",
      title: "Zoe Collaborative Partner & CellGemma/MechGemma Bridge",
      desc: "External Kloster Phi_4(p) filtration for google/cellgemma-e4b, Li & Dai biomechanics, SQLite behavioral vector index, and Coral/GBM SINDy ODEs.",
      href: "../partner/downloads/kloster_pan_cns_master_equation.py",
      cta: "Download Master Module (.PY)"
    },
    {
      code: "NCL-CARBON-DESKTOP",
      cat: "partner",
      badge: "DESKTOP + OS · 55 UNITS",
      title: "Talk to Zoe Carbon Desktop Studio & Zoe Carbon OS v5.0",
      desc: "Python desktop application and 55-unit OS controller with 9-Sister Honeycomb routing and chained FIPS 180-4 SHA-384 session receipts.",
      href: "../partner/downloads/zoe_carbon_partner_os.py",
      cta: "Download Desktop App (.PY)"
    },
    {
      code: "NCL-MAT-EDDBMS",
      cat: "partner",
      badge: "BENCH PROTOCOL · KES-F / TUPS",
      title: "Material Testing Baseline Template (KES-F, FAST, Cutometer, TUPS)",
      desc: "Blank falsification protocol and Ch. 15 EDDBMS 5-tuple record schema grounded in Li & Dai (2006) textile/skin biomechanics.",
      href: "../partner/downloads/MATERIAL_TESTING_BASELINE_TEMPLATE.md",
      cta: "Download Protocol (.MD)"
    },
    {
      code: "MZ-PRL01-ORIS",
      cat: "couture",
      badge: "ISO 10303-21 STEP · LINE 07",
      title: "PRL-01 Extra-Oral Lip Piercing & 4D Vermilion Cuff Suite",
      desc: "Zero intraoral hardware: Track A ASTM F136 Ti-6Al-4V curved barbells (0.41 g) & Track B 4D LCE cuffs (0.58 g) with ISO 128 shaded blueprint.",
      href: "../couture/downloads/maison_zoe_oris_lip_piercing_suite.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-UCC01-CORE",
      cat: "couture",
      badge: "DUAL-OBJECT 3MF · LINE 00",
      title: "UCC-01 Universal 3.20 mm Core Cartridge & Sizing Cuffs",
      desc: "Hermetic Grade 23 titanium capsule housing orthogonal N52 dipole + 0.35 mm 4D MAE tactile shear membrane.",
      href: "../couture/downloads/maison_zoe_ucc01_and_4d_cuffs.3mf",
      cta: "Download .3MF CAD"
    },
    {
      code: "MZ-GPOD01-KICAD",
      cat: "couture",
      badge: "KICAD 8.0 + C99 · LINE 06",
      title: "GLASS-POD-01 Smart-Glasses 400 Hz TMR Bridge & Schematic",
      desc: "Snap-on eyewear sensor pod (< 8 g, 59.66 dB SNR), IEEE Std 315 flex-PCB schematic, KiCad 8.0 source, and C99 Joseph-form Riccati EKF firmware.",
      href: "../couture/downloads/glass_pod_01.kicad_sch",
      cta: "Download KiCad Schematic"
    },
    {
      code: "MZ-09-OCULAR",
      cat: "couture",
      badge: "3.0T MRI SAFE · LINE 09",
      title: "MZ-09 Hollow Nitrogen-Vaulted Couture Ocular Prosthesis",
      desc: "1.841 g scleral shell matching natural globe SG 1.041 with 4D photo-responsive LCE pupil, PMPC brush, and 18.50 MHz pure gold LC spiral.",
      href: "../couture/downloads/maison_zoe_mz09_ocular_prosthesis.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-A4-DMANUS5",
      cat: "couture",
      badge: "28,142 TRIS · LINE 02",
      title: "MZ-A4 D'Manus-5 Sculpted Hand & Phalanx Stabilizer Rings",
      desc: "16-DoF tendon hand with 0.42 mm phalanx keyways, 5-frequency battery-free LC rings, and 6/6 zero-bruise delicate fruit metrology.",
      href: "../couture/downloads/maison_zoe_arm_dmanus5_module.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-DHM01-HUB",
      cat: "couture",
      badge: "HAATH PHOOL · LINE 04",
      title: "DHM-01 Dorsal Hand Medallion & 5-Finger LC Reader Hub",
      desc: "18.0 x 4.2 mm Grade 23 titanium dorsal hub with 6x TMR sensors and 4-quadrant N/S/E/W 4D MAE compass pad.",
      href: "../couture/downloads/maison_zoe_dhm01_haath_phool_hub.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-03B-BAZUBAND",
      cat: "couture",
      badge: "8-CH SEMG · LINE 03",
      title: "MZ-03B Coiled 4D Bazuband Dry sEMG & UWB Forearm Cuff",
      desc: "Self-conforming 4D SMP/LCE arm band (< 3.0 kPa) housing 24-bit ADS1298 8-ch sEMG, nRF54H20 BLE 5.4 ISO, and Qorvo UWB.",
      href: "../couture/downloads/maison_zoe_bazuband_semg_cuff.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-01-CORSET",
      cat: "couture",
      badge: "27,480 TRIS · LINE 01",
      title: "MZ-01 12-Rib Titanium Spine Corset & Dual-Zone PTFE Liner",
      desc: "Conformal thoracic-lumbar exoskeleton verified at 2,342 Pa (< 4,230 Pa Starling perfusion gate) with Torx T5 teardown < 8 min.",
      href: "../couture/downloads/maison_zoe_titanium_spine_corset.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-05-TENSEGRITY",
      cat: "couture",
      badge: "18,888 TRIS · LINE 05",
      title: "MZ-05 Dorsal Butterfly Spine & Tungsten Tensegrity Harness",
      desc: "11 articulated butterfly vertebrae with MR63ZZ ceramic bearings and 8 braided tungsten cables (Snelson residual 1.42e-12).",
      href: "../couture/downloads/maison_zoe_dorsal_spinal_harness.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "MZ-08-AURIS",
      cat: "couture",
      badge: "BLE 5.3 AURACAST · LINE 08",
      title: "MZ-08 Auris Zero-Tug Mastoid Hearing & Translation Ear Cuffs",
      desc: "4.6 g retro-auricular titanium saddle routing < 22 ms live translation whispers with zero earlobe pull.",
      href: "../couture/downloads/maison_zoe_auris_translation_earrings.step",
      cta: "Download .STEP CAD"
    },
    {
      code: "NCL-ABLATION-37",
      cat: "security",
      badge: "37 ISAS + THM 18",
      title: "Ablation x CellGemma Defensive Reverse-Engineering Workbench",
      desc: "From-scratch 37-ISA binary auditor paired with Theorem 18 CFG Dominator / Edmonds-Karp Min-Cut and runtime boilerplate subtraction.",
      href: "../ablation/index.html",
      cta: "Open Ablation Studio"
    },
    {
      code: "NCL-CRYPTOGATE",
      cat: "security",
      badge: "140/140 PYTEST · CNSA 2.0",
      title: "NuClide CryptoGate Pure-Stdlib CBOM & SARIF Verifier",
      desc: "Zero-dependency post-quantum readiness scanner emitting CycloneDX 1.5 CBOM and SARIF 2.1.0 with active zero-bluff negative controls.",
      href: "../audit/index.html",
      cta: "Open CryptoGate Lab"
    },
    {
      code: "NCL-VAULT-384",
      cat: "security",
      badge: "PBKDF2-SHA384 + AES-GCM",
      title: "Zero-Knowledge Browser Vault & Live Site Merkle Verifier",
      desc: "Client-side 600,000-iteration PBKDF2-HMAC-SHA-384 sealing and live SHA-384 Binary Merkle Root audit of every file on nuclide-research.com.",
      href: "../vault/index.html",
      cta: "Open SHA-384 Vault"
    },
    {
      code: "NCL-CRYPTOLAB-6",
      cat: "security",
      badge: "6 INTERACTIVE LABS",
      title: "Browser Cryptanalysis & ML-KEM Post-Quantum Sandbox",
      desc: "Interactive SHA-512 avalanche cliff, Friedman Index of Coincidence, Ring-LWE homomorphic pooling, and paired impossibility controls.",
      href: "../crypto-lab/index.html",
      cta: "Launch Crypto Lab"
    }
  ];

  var activeCat = "all";

  function renderGrid() {
    var grid = document.getElementById("archiveGrid");
    if (!grid) return;
    grid.textContent = "";
    var list = ARCHIVE_ARTIFACTS.filter(function (it) {
      return activeCat === "all" || it.cat === activeCat;
    });

    list.forEach(function (it) {
      var card = document.createElement("article");
      card.className = "shop-card";

      var top = document.createElement("div");
      top.className = "shop-card-body";

      var badge = document.createElement("div");
      badge.className = "eyebrow";
      badge.textContent = it.code + " · " + it.badge;

      var h3 = document.createElement("h3");
      h3.textContent = it.title;

      var p = document.createElement("p");
      p.textContent = it.desc;

      var link = document.createElement("a");
      link.className = "btn btn-teal-folio";
      link.href = it.href;
      if (/\.(pdf|step|3mf|py|md|kicad_sch)$/i.test(it.href)) {
        link.setAttribute("download", "");
      }
      link.textContent = it.cta + " \u2192";

      top.appendChild(badge);
      top.appendChild(h3);
      top.appendChild(p);
      top.appendChild(link);
      card.appendChild(top);
      grid.appendChild(card);
    });
  }

  function init() {
    var chips = document.querySelectorAll("[data-cat]");
    chips.forEach(function (btn) {
      btn.addEventListener("click", function () {
        chips.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        activeCat = btn.getAttribute("data-cat") || "all";
        renderGrid();
      });
    });
    renderGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
