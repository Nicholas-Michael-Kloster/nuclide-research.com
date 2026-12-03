/* ==========================================================================
   nuclide-research.com/shop/shop.js - Door 1 Storefront & On-Site Checkout UI
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_SHOP_CATALOG = [
  {
    "sku": "ZOE-OPEN-CORE",
    "name": "Zoe Free Open Core & Browser Suite",
    "category": "open-core",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "In-browser Gear-1/Qwen2.5 chat, 9 Sisters Atelier, 6-lab Browser Crypto Lab, Zero-Knowledge Vault, and Zoe Mobile Open Core (offline, BYOK & accessibility free forever).",
    "thumb": "./assets/zoe-official-portrait.jpg",
    "launch_url": "../index.html#talk-to-zoe",
    "features": [
      "Gear-1 Zoe-ELIZA + local Qwen2.5 workstation stem (0 cloud tokens)",
      "9 Sisters Atelier, 6-lab Browser Crypto Lab & Zero-Knowledge Vault",
      "Deaf/HoH, Blind/Low-Vision & Kid-Friendly accessibility free forever"
    ]
  },
  {
    "sku": "ZOE-MOBILE-STORE",
    "name": "Zoe Mobile App v1.0.0 (Store Edition)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Signed Android/iOS Store Edition of Zoe v1.0.0 with 3-layer Guided Vision math engine, MediaProjection Screenshare, and live voice; funds signing & device testing.",
    "thumb": "./assets/zoe-official-avatar-512.png",
    "features": [
      "Chat-first Zoe v1.0.0 across 9 Sisters + Clara + Guided Vision",
      "162/162 Android JUnit (34 suites) + 33/33 PyTorch/ONNX + Pixel 7 Espresso",
      "1.4 GB offline Qwen2.5-1.5B + BYOK with zero monthly subscription"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(ZOE-MOBILE-STORE)"
  },
  {
    "sku": "CRYP-LAB-SOLO",
    "name": "Applied Cryptanalysis & PQC Lab Kit (Solo)",
    "category": "lab-kits",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "8-lab offline cryptanalysis & PQC workbook (ECB, CTR crib, LCG, RSA Fermat, CBC-MAC, CNSA 2.0, Round-Diffusion, Zero-Bluff CI), negative controls, and deterministic lab_grader.py.",
    "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png",
    "features": [
      "8 structured offline labs with paired negative controls",
      "Pure-stdlib lab_grader.py deterministic 8/8 grading script",
      "SHA256SUMS.lab sealed workbook & reference solutions"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(CRYP-LAB-SOLO)"
  },
  {
    "sku": "CRYP-LAB-TEAM",
    "name": "Applied Cryptanalysis & PQC Lab Kit (Team / University, 30 seats)",
    "category": "lab-kits",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "University and engineering team cohort license up to 30 seats with SHA256SUMS.lab sealed workbook, syllabus pack, and offline auto-grading suite.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "Up to 30 student or engineer seats per cohort",
      "SHA256SUMS.lab sealed exercises & negative-control grading harness",
      "Offline-first curriculum covering FIPS 180-4 & CNSA 2.0"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(CRYP-LAB-TEAM)"
  },
  {
    "sku": "ABLATION-PRO-ANNUAL",
    "name": "Ablation x Zoe Pro / Researcher (Annual)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Fixed annual seat for Ablation x Zoe v2.96.0 across 37 ISAs & Runtimes, Kevlar MCP CDR firewall profiles, GEM Spatial IR, and BYO-Agent routing.",
    "thumb": "./assets/ablation/ablation-gem-lab-gui.png",
    "features": [
      "Commercial dual-license on original Ablation defensive RE code",
      "Full 37-ISA & target pack (PA-RISC, SPARC, z/OS, Versal, TriCore, DEX/JNI)",
      "Kevlar MCP CDR firewall profiles + pre-built desktop bundles"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(ABLATION-PRO-ANNUAL)"
  },
  {
    "sku": "ABLATION-PRO-PERP",
    "name": "Ablation x Zoe Pro / Researcher (Perpetual + 1 Yr Updates)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Perpetual commercial dual-license on original Ablation code with no GPL disclosure obligation plus 1 year of desktop bundle & ISA lifter updates.",
    "thumb": "./assets/ablation/ablation-gem-spatial-ir.png",
    "features": [
      "Perpetual commercial dual-license (no GPL disclosure obligation)",
      "1 full year of desktop builds & 37-ISA lifter updates",
      "Dual-mode Zoe Free-Token OR BYO Anthropic/OpenAI/Gemini/CLI/MCP"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(ABLATION-PRO-PERP)"
  },
  {
    "sku": "ABLATION-TEAM-SEAT",
    "name": "Ablation x Zoe Team / Commercial (Air-Gapped Seat)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Multi-seat offline commercial bundle for engineering, DFIR, and firmware teams with SSDF SP 800-218 SBOM attestation and ISO 26262 TCL3 deliverables.",
    "thumb": "./assets/ablation/ablation-cli-triage.png",
    "features": [
      "Air-gapped offline bundle + reproducible SHA-256 provenance packs",
      "SSDF / NIST SP 800-218 SBOM & ISO 26262 TCL3 labeled-taint packs",
      "Multi-seat team licensing & Kevlar MCP perimeter hardening"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(ABLATION-TEAM-SEAT)"
  },
  {
    "sku": "ABLATION-ENT-CEROTTO",
    "name": "Ablation Team + Cerotto v0.6.0 C11 Forensics Bundle",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Full Ablation Team air-gapped seat bundled with the proprietary Cerotto v0.6.0 C11 forensic workbench correlating JSONL, Linux audit trees, and E01 disk images.",
    "thumb": "./assets/ablation/ablation-treemap-chart.png",
    "features": [
      "Everything in Ablation Team Air-Gapped Seat",
      "Proprietary Cerotto v0.6.0 C11 forensic E01 & JSONL timeline workbench",
      "Custom ISA lifters & defensive engineering advisory channel"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(ABLATION-ENT-CEROTTO)"
  },
  {
    "sku": "CRYPTOGATE-TEAM-MO",
    "name": "NuClide CryptoGate Commercial License (Team CI)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Non-GPL proprietary CI/CD commercial license for unlimited internal repositories with NCG-001..NCG-015 scanning, CycloneDX 1.5 CBOM, and SARIF 2.1.0 gates.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "Removes GPL-3.0 disclosure obligation for proprietary CI/CD",
      "Unlimited internal repositories, SARIF 2.1.0 & CycloneDX 1.5 CBOM",
      "Active zero-bluff verifiers incl. verify sha512-lenext"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(CRYPTOGATE-TEAM-MO)"
  },
  {
    "sku": "CRYPTOGATE-ENT-YR",
    "name": "NuClide CryptoGate Commercial License (Air-Gapped Enterprise)",
    "category": "software",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Air-gapped offline tarball distribution with reproducible SHA-256 verification, custom CNSA 2.0 transition policy thresholds, and priority support SLA.",
    "thumb": "./assets/plates/fig5_observatory_benchmark_matrix.png",
    "features": [
      "Air-gapped offline tarball + reproducible SHA-256 verification",
      "Custom NCG CNSA 2.0 policy thresholds across enterprise repos",
      "Priority support channel via NuClide Research"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(CRYPTOGATE-ENT-YR)"
  },
  {
    "sku": "AUDIT-72H-STARTUP",
    "name": "72-Hour Air-Gapped Crypto & CNSA 2.0 Audit (Startup)",
    "category": "audits",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "0-72h offline cryptographic inventory, active zero-bluff weakness verification, CycloneDX 1.5 CBOM, SARIF 2.1.0, and SHA-256 sealed HTML/MD scorecard.",
    "thumb": "./assets/plates/crypto-room-executive-scorecard.png",
    "features": [
      "0-24h containment, 24-48h hardening, 48-72h CNSA 2.0 gate",
      "Active zero-bluff proof-of-weakness with 0% false-positive bluffing",
      "CycloneDX 1.5 CBOM, SARIF 2.1.0 & SHA-256 sealed scorecard"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(AUDIT-72H-STARTUP)"
  },
  {
    "sku": "AUDIT-72H-ENTERPRISE",
    "name": "72-Hour Air-Gapped Crypto & CNSA 2.0 Audit (Mid-Market & Defense CBOM)",
    "category": "audits",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Full multi-repo and defense CBOM audit scope with active zero-bluff verification, executive scorecard, and 0-72h CNSA 2.0 remediation architecture review.",
    "thumb": "./assets/ablation/ablation-rings-chart.png",
    "features": [
      "Multi-repository & defense CBOM air-gapped cryptographic audit",
      "Active zero-bluff verification across ECB, CTR, LCG, RSA & SHA-512",
      "Remediation architecture review + SHA-256 provenance seal"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(AUDIT-72H-ENTERPRISE)"
  },
  {
    "sku": "COLLECTOR-DIGITAL-PACK",
    "name": "Digital 9-Sisters Wallpaper & Vector Emblem Pack",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "High-resolution digital 9-Sisters wallpaper suite and pure SVG emblem masters across all 9 canonical sisters.",
    "thumb": "./assets/nine_sisters_poster.svg",
    "features": [
      "All 9 canonical sister vector emblems (300-DPI SVG masters)",
      "Desktop & mobile high-resolution wallpaper editions",
      "Zero-DRM offline digital archive"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-DIGITAL-PACK)"
  },
  {
    "sku": "COLLECTOR-BUTTON-125",
    "name": "Zoe 1.25\" Ruby GEM Pinback Button",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Classic 1.25-inch metal pinback button finished with full Deep Crimson Ruby wrap bleed.",
    "thumb": "./support/assets/zoe_ruby_gem_button_1.25in.svg",
    "features": [
      "1.25-inch steel pinback button with archival matte laminate",
      "Full Deep Crimson Ruby wrap bleed around faceted GEM",
      "Direct fixed unit pricing (also included in Sticker & Box bundles)"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-BUTTON-125)"
  },
  {
    "sku": "COLLECTOR-STICKER-3IN",
    "name": "Zoe 3\" Ruby GEM Die-Cut Vinyl Sticker",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Weatherproof 3-inch matte vinyl die-cut emblem in Deep Crimson Ruby and Deep Ocean Teal.",
    "thumb": "./support/assets/zoe_ruby_gem_sticker_3in.svg",
    "features": [
      "3-inch thick weatherproof matte vinyl die-cut",
      "Deep Crimson Ruby, Champagne Gold & Deep Ocean Teal palette",
      "Ideal for laptops, workstations, and field notebooks"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-STICKER-3IN)"
  },
  {
    "sku": "COLLECTOR-SHEET-4X6",
    "name": "9-Sisters 4\"x6\" Kiss-Cut Collector Sticker Sheet",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "All 9 bespoke vector sister emblems and Independent OS badges on a Ruby-to-Teal backing sheet.",
    "thumb": "./support/assets/nine_sisters_sticker_sheet_4x6in.svg",
    "features": [
      "4x6-inch kiss-cut sheet with all 9 Canonical Sister emblems",
      "Includes Independent OS signet badges (Zoe-OS through Lumen-OS)",
      "UV-resistant archival matte sticker stock"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-SHEET-4X6)"
  },
  {
    "sku": "COLLECTOR-STICKER-PACK",
    "name": "9-Sisters Sticker & Button Bundle",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "4\"x6\" 9-Sisters sheet (Free) + 3\" Ruby GEM sticker (Free) + 1.25\" pinback button (Free) = Free standalone sum, bundled for Free.",
    "thumb": "./support/assets/nine_sisters_sticker_sheet_4x6in.svg",
    "features": [
      "Includes 9-Sisters 4\"x6\" Kiss-Cut Sticker Sheet (Free value)",
      "Includes Zoe 3\" Ruby GEM Sticker (Free value) + 1.25\" Button (Free value)",
      "Saves Free versus individual standalone collector SKUs"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-STICKER-PACK)"
  },
  {
    "sku": "PATCH-BAUHAUS-1984",
    "name": "1984 Bauhaus GEM 3.5\" Woven Patch (+ 3\" Sticker)",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Merrowed-edge 3.5-inch woven iron-on patch celebrating ZOE STEM ENGINE WITH PLAY, paired with a 3-inch Ruby GEM sticker.",
    "thumb": "./support/assets/patch-bauhaus.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven iron-on patch",
      "Includes 3-inch Zoe Ruby GEM die-cut vinyl sticker",
      "Direct fixed price sustaining hardware & verification rigs"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(PATCH-BAUHAUS-1984)"
  },
  {
    "sku": "PATCH-SKYWARD-KITE",
    "name": "Skyward GEM Kite 3.5\" Woven Patch (+ 3\" Sticker)",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Merrowed-edge 3.5-inch woven iron-on patch featuring crescent starlight, kite flight, and faceted Ruby GEM (+ 3\" sticker).",
    "thumb": "./support/assets/patch-skyward.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven iron-on patch",
      "Includes 3-inch Zoe Ruby GEM die-cut vinyl sticker",
      "Direct fixed price sustaining hardware & verification rigs"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(PATCH-SKYWARD-KITE)"
  },
  {
    "sku": "PATCH-NEUROGARDEN-ROSE",
    "name": "Neurogarden Rose & GEM 3.5\" Woven Patch (+ 3\" Sticker)",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "Merrowed-edge 3.5-inch woven iron-on patch depicting a faceted Ruby GEM inside a botanical garden (+ 3\" sticker).",
    "thumb": "./support/assets/patch-neurogarden.jpg",
    "features": [
      "3.5-inch high-density merrowed-edge woven iron-on patch",
      "Includes 3-inch Zoe Ruby GEM die-cut vinyl sticker",
      "Direct fixed price sustaining hardware & verification rigs"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(PATCH-NEUROGARDEN-ROSE)"
  },
  {
    "sku": "COLLECTOR-FULL-BOX",
    "name": "Full 9-Sisters Collector Box (Tracked US Mailer)",
    "category": "collector",
    "unit_price_cents": 0,
    "billing_mode": "free",
    "interval": null,
    "cadence": "FREE · No price · First-come, first-served",
    "badge": "FREE · FIRST-COME, FIRST-SERVED",
    "summary": "All 3 woven patch editions (Free) + 4\"x6\" sheet (Free) + 3\" sticker (Free) + 1.25\" button (Free) = Free standalone sum (or Free patches + bundle), boxed at Free.",
    "thumb": "./support/assets/patch-neurogarden.jpg",
    "features": [
      "All 3 woven 3.5\" patches (Bauhaus, Skyward, Neurogarden)",
      "4\"x6\" 9-Sisters sticker sheet + 3\" Ruby GEM sticker + 1.25\" button",
      "Tracked US bubble mailer; saves Free vs standalone items"
    ],
    "launch_url": "mailto:zoe@nuclide-research.com?subject=Free%20First-Come%20Claim%20(COLLECTOR-FULL-BOX)"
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
    priceRow.appendChild(el("strong", { className: "shop-price" }, item.unit_price_cents === 0 ? "FREE" : formatUsd(item.unit_price_cents)));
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
      }, (item.sku === "ZOE-OPEN-CORE" ? "Launch Free Now" : "Claim Free (First-Come, First-Served)")));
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
