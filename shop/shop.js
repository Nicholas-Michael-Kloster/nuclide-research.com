/* ==========================================================================
   nuclide-research.com/shop/shop.js - Door 1 Storefront & On-Site Checkout UI
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_SHOP_CATALOG = [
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
      "name": "Maison Zoe Oris-15 Smart-Glasses Lip Piercing & Speech-Motor Suite (MZ-07 Free CAD)",
      "category": "couture",
      "unit_price_cents": 0,
      "billing_mode": "free",
      "interval": null,
      "cadence": "free open CAD · .3MF / .STL / .SCAD / .OBJ / .GLB",
      "badge": "FREE · META / SPECS ORIS-15",
      "summary": "Battery-free 16G/14G ASTM F136 titanium flat-back comfort labrets, curved barbell, and non-pierced U-spring magnetic clips across all 15 lip placements (26,952 tris) for Meta Glasses & SPECS L2 language and speech-motor therapy.",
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
      "name": "Maison Zoe Complete 13-Assembly Sculpted Body Parts & Couture Vault (Free Master CAD)",
      "category": "couture",
      "unit_price_cents": 0,
      "billing_mode": "free",
      "interval": null,
      "cadence": "free open CAD · all 65 manufacturing files",
      "badge": "FREE · 13-ASSEMBLY VAULT",
      "summary": "Complete 13-assembly sculptor-grade printable human anatomy and interlocking smart wearables (221,342 watertight tris, 26/26 sub-manifolds, 0 open edges) free in .3MF, .STL, .SCAD, .OBJ, and .GLB.",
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
    priceRow.appendChild(el("strong", { className: "shop-price" }, item.unit_price_cents === 0 ? "Free" : formatUsd(item.unit_price_cents)));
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
      }, "Open / Download Free →"));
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
      });
    });

    var searchInput = document.getElementById("shopSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value || "";
        renderCatalog();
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

    document.querySelectorAll("[data-quick-sku]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sku = btn.getAttribute("data-quick-sku");
        var item = state.catalog.find(function (x) { return x.sku === sku; });
        if (item && item.unit_price_cents > 0 && window.NuClideCart && typeof window.NuClideCart.addItem === "function") {
          window.NuClideCart.addItem(item, 1);
        }
        var co = document.getElementById("checkout");
        if (co && co.scrollIntoView) { co.scrollIntoView({ behavior: "smooth" }); }
      });
    });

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
