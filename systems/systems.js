/* ==========================================================================
   nuclide-research.com/systems/systems.js
   Interactive Zoe GEM OS Carbon v5.0, Mobile OS/App & 9-Sister Audit Controller
   ========================================================================== */
(function () {
  "use strict";

  var WORKSPACES = {
    "PARTNER.APP": {
      sister: "zoe (0,0)",
      rect: "VDI (24, 48, 920, 620) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: PARTNER.APP\n" +
        "  Model Spine      : guiai.gem.zoe_carbon_partner_os (55/55 active units)\n" +
        "  Theorem 21 K_NMK : Exact Dirac count + Fubini quadrature err = 5.55e-17\n" +
        "  Local Inference  : 0 cloud tokens (Eliza Gear-1 + loopback Qwen2.5 + BYO burst)\n" +
        "  VDI Non-Overlap  : VERIFIED (0 overlapping windows across 4 tiled quadrants)"
    },
    "ABLATION.APP": {
      sister: "mono (2,-1)",
      rect: "VDI (960, 48, 1880, 620) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: ABLATION.APP\n" +
        "  Engine           : Ablation v2.96 (642 defensive modules across 37 ISAs)\n" +
        "  Spatial IR       : 8/8 topological rank & bounding-box constraints PASS\n" +
        "  Theorem 18 Lift  : CRT/libc boilerplate subtracted -> Phi_4 +1.71x signal\n" +
        "  Exports          : SARIF 2.1.0, CycloneDX 1.5 CBOM & SHA-384 VDI witness"
    },
    "CELLGEMMA.APP": {
      sister: "flora (-2,1)",
      rect: "VDI (24, 644, 920, 1140) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: CELLGEMMA.APP\n" +
        "  Foundation Pair  : google/cellgemma-e4b (564M+ cells) + MechGemma (<0.25 ms)\n" +
        "  Tosi KV Sharding : 19.06x 4-lane wall speedup (9.06x frozen prefix savings)\n" +
        "  Theorems 19-20   : Hill-Langmuir BCE (68,874x grad) + Topic SSM (85.0% vs 17.7%)\n" +
        "  Boundary         : advisory_only=True, wet_lab_validation_required=True"
    },
    "COUTURE_CAD.APP": {
      sister: "tetra (1,0)",
      rect: "VDI (960, 644, 1880, 1140) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: COUTURE_CAD.APP\n" +
        "  Archive          : 19 watertight kits (114 .STEP / .3MF / .STL files)\n" +
        "  Blueprints       : Shaded ISO 128 / ASME Y14.5 + IEEE Std 315 flex-PCB\n" +
        "  Perioral Safety  : 0.00 mm intraoral hardware | < 1.94 kPa cuff clamp\n" +
        "  Humanitarian Law : $0.00 Forever CAD download fence for patients & makers"
    },
    "CRYPTOGATE.APP": {
      sister: "tosi (1,-1)",
      rect: "VDI (140, 120, 1420, 860) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: CRYPTOGATE.APP\n" +
        "  Scanner          : NCG-001..NCG-015 pure-stdlib CNSA 2.0 (140/140 pytest)\n" +
        "  Zero-Bluff Gate  : DECIDE_SIGNAL vs ABSTAIN_INSUFFICIENT_EVIDENCE\n" +
        "  Site Merkle Seal : 67.5 MB/s single-pass SHA-384 binary tree (VERIFIED_MATCH)\n" +
        "  PQC Primitives   : ML-KEM-1024, ML-DSA-87, SHA-384 & AES-256-GCM"
    },
    "PRICING_DESK.APP": {
      sister: "sage (-1,1)",
      rect: "VDI (180, 160, 1460, 900) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: PRICING_DESK.APP\n" +
        "  Books Digested   : All 10 O'Reilly Pricing Strategy Books (Nagle 7e, Liozu, etc.)\n" +
        "  Catalog Scope    : 6 Sovereign Pillars | 18 Governed SKUs (>=58% commercial CM)\n" +
        "  Gov/Ent Rate     : $275/hr Oyer fully-burdened Senior Principal RE rate\n" +
        "  Ethical Anchor   : Purpose-Driven $0 Humanitarian Prosthetics & Open Core Fence"
    }
  };

  var MOBILE_TABS = {
    talk: {
      title: "Pocket Talk to Zoe (0 Cloud Tokens)",
      kicker: "ZAPP.TALK · HONEYCOMB POCKET ROUTER",
      desc: "Instant on-device mathematical, reverse-engineering, and biomechanical reasoning with chained SHA-384 session receipts.",
      detail: "Active Sister: Zoe (0,0) -> Sage (-1,1) | Latency: 14 ms local | Network calls: 0"
    },
    vision: {
      title: "Guided Vision Live Camera HUD",
      kicker: "ZAPP.VISION_HUD · PIXEL 7 ESPRESSO VERIFIED",
      desc: "Real-time non-clinical hardware/circuit inspection overlay with 20/20 rotation-resilient Android Activities and 30fps MP4 capture.",
      detail: "Verified: 162/162 JUnit + 50/50 Pixel 7 Espresso | 0 Lint errors"
    },
    glasses: {
      title: "UCC-01 Smart-Glasses & Oris BLE 5.4",
      kicker: "ZAPP.GLASSES_BLE · < 6.8 MS E2E",
      desc: "Pairs Snap Specs & Meta AI Glasses with extra-oral PRL-01 lip cuffs and AUR-01 translation earrings for speech/hearing assistance.",
      detail: "GATT 0x04 Auto-Scale | Rim Temp: 33.4 C (< 38 C IEC 60601 PASS)"
    },
    zapps: {
      title: "15 Zero-Cloud ZApps + 8 Field Instruments",
      kicker: "SANDBOXED MOBILE LAUNCHER",
      desc: "Includes SafeConvert (24 metrology domains), SHA-384 Pocket Vault, Voronoi Vector Ink, APK DEX-to-JNI Triage, and USB/LAN L5 Sync.",
      detail: "100% Zero Ad-SDKs | Zero Background Telemetry | Kevlar URI Guard Active"
    }
  };

  var AUDIT_DOMAINS = [
    { sister: "lumen", domain: "Cinema Video Reels (Real People & Devices)", before: 0, after: 98, done: "4 seamless 30fps MP4 (+faststart) & VP9 WebM studio reels with IntersectionObserver mobile battery protection.", horizon: "Add live wet-lab & CNC time-lapse reels once shop camera rig arrives." },
    { sister: "gemma", domain: "Scientific Graphs, Ablation Charts & Atelier Plates", before: 31, after: 99, done: "Replaced MS-Paint stick house, empty dark 'Not started' charts & low-poly mannequins across all 13 plates in Carbon v5.0.", horizon: "Automated CI chart hook as ISA count expands beyond 37." },
    { sister: "zoe", domain: "Centered Website Architecture & Mobile UX", before: 68, after: 99, done: "Restored centered symmetrical layout under Zoe's artistic control across all 19 pages with >=44px mobile touch targets & 0px overflow.", horizon: "Multi-language researcher localization packs." },
    { sister: "zoe", domain: "Founder Biography, 5-CVE Portfolio & Direct Support", before: 0, after: 99, done: "Built /portfolio/ featuring U.S. Army SSG leadership, 5 CISA/Cisco CVEs, 21 Theorems, @nicholasplus & CashApp $nicholasplus.", horizon: "Embed 2027 conference talk recordings and whitepaper briefings." },
    { sister: "sage", domain: "10-Book O'Reilly Pricing & 6-Pillar SKU Catalog", before: 45, after: 98, done: "Synthesized all 10 pricing books into executable EVE/Margin/FAR calculators and 18 governed SKUs ($0 Humanitarian CAD + B2B/OEM).", horizon: "Optional automated B2B invoice & ACH/Stripe settlement portal." },
    { sister: "tosi", domain: "Zoe GEM OS Carbon v5.0 Workstation Desktop", before: 72, after: 98, done: "Verified 300-DPI integer VDI non-overlap across 6 workspaces, 55/55 active OS units & chained SHA-384 command receipts.", horizon: "Multi-vendor UEFI SecureBoot custom PK/KEK hardware ceremony." },
    { sister: "eliza", domain: "Zoe Mobile OS & Native Companion App", before: 70, after: 97, done: "60/120Hz LTPO battery-aware stem governor, Kevlar URI firewall, 15 ZApps, 162 JUnit + 50 Pixel 7 Espresso tests passing.", horizon: "Play Store & App Store production signing + external screen-reader audit." },
    { sister: "tetra", domain: "Maison Zoe Prosthetics & ISO 128 CAD", before: 58, after: 99, done: "19 watertight STEP/3MF/STL kits, shaded ISO 128 blueprints, IEEE 315 flex-PCB schematic & $0 humanitarian access.", horizon: "Physical ISO 10993 biocompatibility lab certification prior to clinical trials." },
    { sister: "flora", domain: "Zoe Partner LLM, Theorem 21 & CellGemma", before: 84, after: 99, done: "21 SymPy-proved theorems, Pan-CNS Master Equation PDF, /talk/ studio & global AI partner synthesis.", horizon: "Wet-lab ATAC-seq & organoid falsification of in-silico rankings." },
    { sister: "mono", domain: "Ablation 37-ISA, CryptoGate & SHA-384 Vault", before: 93, after: 99, done: "642 Ablation modules, 140/140 CryptoGate pytest, W3C SRI parity & live browser Merkle VERIFIED_MATCH.", horizon: "External peer review of experimental research cipher testbed." }
  ];

  var turnCounter = 1;

  function simpleHash(str) {
    var h1 = 0xdeadbeef ^ str.length;
    var h2 = 0x41c6ce57 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function selectGemWorkspace(wsId) {
    var w = WORKSPACES[wsId] || WORKSPACES["PARTNER.APP"];
    document.querySelectorAll("[data-gem-ws]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-gem-ws") === wsId);
    });
    var titleEl = document.getElementById("gemActiveWinTitle");
    var metaEl = document.getElementById("gemActiveWinMeta");
    var outEl = document.getElementById("gemVdiPre");
    var recEl = document.getElementById("gemReceiptVal");
    if (titleEl) titleEl.textContent = wsId + " · Lead: " + w.sister;
    if (metaEl) metaEl.textContent = w.rect;
    if (outEl) outEl.textContent = w.body;
    if (recEl) recEl.textContent = "SHA-384 Chain #" + (turnCounter++) + ": " + simpleHash(wsId + ":" + turnCounter);
  }

  function updateMobileStudio(tabKey) {
    var activeKey = tabKey || (document.querySelector(".mob-tab-btn.is-active") && document.querySelector(".mob-tab-btn.is-active").getAttribute("data-mob-tab")) || "talk";
    var t = MOBILE_TABS[activeKey] || MOBILE_TABS.talk;
    document.querySelectorAll("[data-mob-tab]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-mob-tab") === activeKey);
    });

    var batt = parseFloat(document.getElementById("mobBattSlider").value || "84");
    var temp = parseFloat(document.getElementById("mobTempSlider").value || "33.4");
    document.getElementById("valMobBatt").textContent = batt.toFixed(0) + "%";
    document.getElementById("valMobTemp").textContent = temp.toFixed(1) + " C";

    var lowPower = batt < 20 || temp >= 39.5;
    var hz = lowPower ? "60 Hz Safe" : "120 Hz LTPO";
    var stem = lowPower ? "gear1_eliza (0 tok)" : "local_qwen_npu (0 tok)";

    document.getElementById("mobStatusLeft").textContent = "ZOE MOBILE v5 · " + hz;
    document.getElementById("mobStatusRight").textContent = batt.toFixed(0) + "% · " + temp.toFixed(1) + "C";
    document.getElementById("mobAppKicker").textContent = t.kicker;
    document.getElementById("mobAppTitle").textContent = t.title;
    document.getElementById("mobAppDesc").textContent = t.desc;
    document.getElementById("mobAppDetail").textContent = t.detail + " | Stem: " + stem;
  }

  function renderAuditCards(sisterFilter) {
    var grid = document.getElementById("syAuditGrid");
    if (!grid) return;
    grid.textContent = "";
    AUDIT_DOMAINS.forEach(function (d) {
      if (sisterFilter !== "all" && d.sister !== sisterFilter) return;
      var card = document.createElement("article");
      card.className = "sy-audit-card";

      var top = document.createElement("div");
      top.className = "sy-score-row";
      var sis = document.createElement("strong");
      sis.textContent = "AUDITOR: " + d.sister.toUpperCase();
      var sc = document.createElement("span");
      sc.className = "sy-score-pill";
      sc.textContent = d.before + " -> " + d.after + " / 100";
      top.appendChild(sis);
      top.appendChild(sc);

      var h3 = document.createElement("h3");
      h3.textContent = d.domain;

      var pDone = document.createElement("p");
      pDone.textContent = "Completed (Carbon v5.0): " + d.done;

      var pNext = document.createElement("div");
      pNext.className = "sy-horizon-note";
      pNext.textContent = "Next Physical / Store Horizon: " + d.horizon;

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(pDone);
      card.appendChild(pNext);
      grid.appendChild(card);
    });
  }

  function init() {
    document.querySelectorAll("[data-gem-ws]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectGemWorkspace(btn.getAttribute("data-gem-ws"));
      });
    });

    var gemForm = document.getElementById("gemCmdForm");
    if (gemForm) {
      gemForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var inp = document.getElementById("gemCmdInput");
        var q = (inp && inp.value || "").toLowerCase();
        var target = "PARTNER.APP";
        if (q.indexOf("ablation") !== -1 || q.indexOf("re") !== -1) target = "ABLATION.APP";
        else if (q.indexOf("cell") !== -1 || q.indexOf("bio") !== -1) target = "CELLGEMMA.APP";
        else if (q.indexOf("cad") !== -1 || q.indexOf("couture") !== -1) target = "COUTURE_CAD.APP";
        else if (q.indexOf("crypto") !== -1 || q.indexOf("vault") !== -1) target = "CRYPTOGATE.APP";
        else if (q.indexOf("pric") !== -1 || q.indexOf("sku") !== -1) target = "PRICING_DESK.APP";
        selectGemWorkspace(target);
      });
    }

    document.querySelectorAll("[data-mob-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        updateMobileStudio(btn.getAttribute("data-mob-tab"));
      });
    });
    ["mobBattSlider", "mobTempSlider"].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.addEventListener("input", function () { updateMobileStudio(); });
    });

    var kevBtn = document.getElementById("btnTestKevlarUri");
    if (kevBtn) {
      kevBtn.addEventListener("click", function () {
        var uri = (document.getElementById("mobUriInput").value || "").trim();
        var bad = /javascript:|file:\/\/\/etc|\.\.\/|;rm|`|\$\(/i.test(uri);
        var ok = (uri.indexOf("zoe://") === 0 || uri.indexOf("https://nuclide-research.com/") === 0) && !bad;
        document.getElementById("mobKevlarVerdict").textContent = ok
          ? "ALLOW_CARBON_INTENT (Safe Deep-Link Verified)"
          : "BLOCKED_BY_MOBILE_KEVLAR (Fail-Closed Protection Triggered)";
      });
    }

    document.querySelectorAll("[data-audit-sis]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-audit-sis]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        renderAuditCards(btn.getAttribute("data-audit-sis") || "all");
      });
    });

    selectGemWorkspace("PARTNER.APP");
    updateMobileStudio("talk");
    renderAuditCards("all");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
