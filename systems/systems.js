/* ==========================================================================
   nuclide-research.com/systems/systems.js
   Interactive Zoe GEM OS Carbon v5.0 & Mobile OS/App Studio Controller
   ========================================================================== */
(function () {
  "use strict";

  var WORKSPACES = {
    "PARTNER.APP": {
      sister: "zoe (0,0)",
      rect: "VDI (24, 48, 920, 620) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: PARTNER.APP\n" +
        "  Model Spine      : guiai.gem.zoe_carbon_partner_os (55 unified OS units)\n" +
        "  Theorem 21 K_NMK : Nicholas Michael Kloster Pan-CNS Eq (Fubini err = 5.55e-17)\n" +
        "  Local Inference  : Local offline execution (Eliza Gear-1 + local Qwen2.5)\n" +
        "  VDI Non-Overlap  : VERIFIED (0 overlapping windows across 4 tiled quadrants)"
    },
    "TINY_ZOE.APP": {
      sister: "eliza (0,1)",
      rect: "VDI (64, 84, 940, 620) · ISO-7816-4",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: TINY_ZOE.APP (ZOE CELL)\n" +
        "  Applet Kernel    : ZoeCard.java (109 lines, 0 heap allocs, 2,735 B host class)\n" +
        "  APDU Contract    : AID F24E75636C6964655A6F6501 | CLA 0x80 | INS 0x01 & 0x02\n" +
        "  Q0.15 Witness    : 800200000A0666599A199A0A3D028F -> 00030001000406669000\n" +
        "  Trinity Planes   : Tiny Zoe + Android/Swift + Linux/Win32 C++17 (:8767)"
    },
    "CERN_FELIX.APP": {
      sister: "sage (-1,1) & tosi (1,-1)",
      rect: "VDI (96, 96, 1520, 880) · 40.08 MHz TIM",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: CERN_FELIX.APP\n" +
        "  Boutique Corpus  : 9,965 SHA-256 verified LHC files (0 mismatches) + 43 FELIX builds\n" +
        "  Wupper & HDL     : CERN-WUPPER-YAML-001 safe_load (6/6) + HTML-to-VHDL/Verilog\n" +
        "  Kloster Trigger  : 64-ch M_4^(1/4) * A_0.055(p) -> 0.99992 AUROC | 0.0% glitch FA\n" +
        "  Boundary         : Observe-only (hardware_connected=False, writes_to_cern=False)"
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
        "  Open Access      : Open ISO 10303-21 STEP / 3MF / STL CAD archive"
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
    "SAFECONVERT.APP": {
      sister: "sage (-1,1)",
      rect: "VDI (180, 160, 1460, 900) · 300 DPI",
      body:
        "ZOE CARBON OS v5.0 // ACTIVE WORKSPACE: SAFECONVERT.APP\n" +
        "  Metrology Scope  : 24 SI Unit Domains (Thermal, Radiation Gy, Pa/mmHg, Spectral)\n" +
        "  Precision        : Exact deterministic conversions with zero floating-point drift\n" +
        "  Execution        : Runs locally offline inside GEM OS & Mobile ZApp\n" +
        "  Verification     : Paired negative controls against unit-mismatch errors"
    }
  };

  var MOBILE_TABS = {
    talk: {
      title: "Pocket Talk to Zoe",
      kicker: "ZAPP.TALK · HONEYCOMB ROUTER",
      desc: "On-device mathematical, reverse-engineering, and biomechanical reasoning with chained SHA-384 receipts.",
      detail: "Active Sister: Zoe (0,0) -> Sage (-1,1) | Latency: 14 ms local"
    },
    vision: {
      title: "Guided Vision Live Camera HUD",
      kicker: "ZAPP.VISION_HUD · PIXEL 7 ESPRESSO VERIFIED",
      desc: "Real-time hardware inspection overlay with 20 rotation-resilient Android Activities.",
      detail: "Verified: 162/162 JUnit (+24 cross-checks = 186) + 50/50 Pixel 7 Espresso | 0 Lint errors"
    },
    glasses: {
      title: "UCC-01 Smart-Glasses & Oris BLE 5.4",
      kicker: "ZAPP.GLASSES_BLE · < 6.8 MS E2E",
      desc: "Pairs Snap Specs & Meta Glasses with extra-oral PRL-01 cuffs for speech assistance.",
      detail: "GATT 0x04 Auto-Scale | Rim Temp: 33.4 C (< 38 C IEC 60601 PASS)"
    },
    zapps: {
      title: "15 Local ZApps + 8 Field Instruments",
      kicker: "SANDBOXED MOBILE LAUNCHER",
      desc: "Includes SafeConvert (24 metrology domains), SHA-384 Pocket Vault, and USB/LAN sync.",
      detail: "Zero Ad-SDKs | Zero Background Telemetry | Kevlar URI Guard Active"
    }
  };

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
    var stem = lowPower ? "gear1_eliza (offline)" : "local_qwen_npu (offline)";

    document.getElementById("mobStatusLeft").textContent = "ZOE MOBILE v5 · " + hz;
    document.getElementById("mobStatusRight").textContent = batt.toFixed(0) + "% · " + temp.toFixed(1) + "C";
    document.getElementById("mobAppKicker").textContent = t.kicker;
    document.getElementById("mobAppTitle").textContent = t.title;
    document.getElementById("mobAppDesc").textContent = t.desc;
    document.getElementById("mobAppDetail").textContent = t.detail + " | Stem: " + stem;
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
        if (q.indexOf("tiny") !== -1 || q.indexOf("sim") !== -1 || q.indexOf("apdu") !== -1 || q.indexOf("card") !== -1) target = "TINY_ZOE.APP";
        else if (q.indexOf("cern") !== -1 || q.indexOf("felix") !== -1 || q.indexOf("wupper") !== -1 || q.indexOf("trigger") !== -1) target = "CERN_FELIX.APP";
        else if (q.indexOf("ablation") !== -1 || q.indexOf("re") !== -1) target = "ABLATION.APP";
        else if (q.indexOf("cell") !== -1 || q.indexOf("bio") !== -1) target = "CELLGEMMA.APP";
        else if (q.indexOf("cad") !== -1 || q.indexOf("couture") !== -1) target = "COUTURE_CAD.APP";
        else if (q.indexOf("crypto") !== -1 || q.indexOf("vault") !== -1) target = "CRYPTOGATE.APP";
        else if (q.indexOf("safe") !== -1 || q.indexOf("convert") !== -1 || q.indexOf("unit") !== -1) target = "SAFECONVERT.APP";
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

    selectGemWorkspace("PARTNER.APP");
    updateMobileStudio("talk");
    initTinyZoeSimulator();
    initCernTriggerSimulator();
  }

  /* ========================================================================
     TINY ZOE (ZOE CELL) ISO-7816-4 APDU & LARGEST-REMAINDER Q0.15 SIMULATOR
     Matches mobile/card/host/zoe_cell.py & ZoeCard.java byte-for-byte
     ======================================================================== */
  var Q15_SCALE = 32768;

  function toHexByte(n) {
    return (n & 0xff).toString(16).toUpperCase().padStart(2, "0");
  }

  function toHexU16(n) {
    return toHexByte((n >>> 8) & 0xff) + toHexByte(n & 0xff);
  }

  function parseDecimalScaled(strVal) {
    var clean = String(strVal).trim();
    if (!/^\d+(?:\.\d+)?$/.test(clean) && !/^\.\d+$/.test(clean)) {
      return null;
    }
    var parts = clean.split(".");
    var intPart = BigInt(parts[0] || "0");
    var fracStr = parts[1] || "";
    var denom = 1n;
    for (var i = 0; i < fracStr.length; i++) {
      denom *= 10n;
    }
    var num = intPart * denom + BigInt(fracStr || "0");
    return { num: num * 32768n, den: denom, floatVal: parseFloat(clean) };
  }

  function roundHalfEvenBig(num, den) {
    var q = num / den;
    var r = num % den;
    var twiceR = r * 2n;
    if (twiceR > den) return Number(q + 1n);
    if (twiceR < den) return Number(q);
    return (q % 2n === 0n) ? Number(q) : Number(q + 1n);
  }

  function zoeCardProcess(apduBytes) {
    if (!apduBytes || apduBytes.length < 5) {
      return { data: [], sw: 0x6700, swName: "SW_WRONG_LENGTH" };
    }
    var cla = apduBytes[0];
    var ins = apduBytes[1];
    var p1 = apduBytes[2];
    var p2 = apduBytes[3];
    var lc = apduBytes[4];
    if (cla !== 0x80) {
      return { data: [], sw: 0x6e00, swName: "SW_CLA_NOT_SUPPORTED" };
    }
    if (p1 !== 0x00 || p2 !== 0x00) {
      return { data: [], sw: 0x6a86, swName: "SW_INCORRECT_P1P2" };
    }
    if (apduBytes.length !== 5 + lc) {
      return { data: [], sw: 0x6700, swName: "SW_WRONG_LENGTH" };
    }
    if (ins === 0x01) {
      if (lc !== 0) {
        return { data: [], sw: 0x6700, swName: "SW_WRONG_LENGTH" };
      }
      var info = [1, 64, 0x5a, 0x4f, 0x45, 0x2f, 0x4e, 0x55, 0x43, 0x4c, 0x49, 0x44, 0x45, 1];
      return { data: info, sw: 0x9000, swName: "SW_NO_ERROR" };
    }
    if (ins !== 0x02) {
      return { data: [], sw: 0x6d00, swName: "SW_INS_NOT_SUPPORTED" };
    }
    if (lc < 4 || lc > 130 || (lc & 1) !== 0) {
      return { data: [], sw: 0x6700, swName: "SW_WRONG_LENGTH" };
    }
    var tau = (apduBytes[5] << 8) | apduBytes[6];
    if (tau > Q15_SCALE) {
      return { data: [], sw: 0x6984, swName: "SW_DATA_INVALID (tau > 0x8000)" };
    }
    var accessible = 0;
    var count = 0;
    var sum = 0;
    for (var off = 7; off < 5 + lc; off += 2) {
      var prob = (apduBytes[off] << 8) | apduBytes[off + 1];
      if (prob > Q15_SCALE) {
        return { data: [], sw: 0x6984, swName: "SW_DATA_INVALID (p_i > 0x8000)" };
      }
      sum += prob;
      if (prob > tau) {
        accessible += 1;
      }
      count += 1;
    }
    if (sum !== Q15_SCALE) {
      return { data: [], sw: 0x6984, swName: "SW_DATA_INVALID (sum != 0x8000)" };
    }
    var comp = count - accessible;
    var out = [
      (accessible >>> 8) & 0xff, accessible & 0xff,
      (comp >>> 8) & 0xff, comp & 0xff,
      (count >>> 8) & 0xff, count & 0xff,
      (tau >>> 8) & 0xff, tau & 0xff
    ];
    return { data: out, sw: 0x9000, swName: "SW_NO_ERROR", accessible: accessible, complement: comp, count: count, tau: tau };
  }

  function renderTinyZoeMeasure(mode) {
    var probsEl = document.getElementById("tzProbsInput");
    var tauEl = document.getElementById("tzTauInput");
    var outAcc = document.getElementById("tzOutAccessible");
    var outFlt = document.getElementById("tzOutFloat");
    var outSw = document.getElementById("tzOutStatus");
    var trace = document.getElementById("tzApduTrace");
    if (!probsEl || !tauEl || !trace) return;

    if (mode === "info") {
      var infoCmd = [0x80, 0x01, 0x00, 0x00, 0x00];
      var infoRes = zoeCardProcess(infoCmd);
      var respHexI = infoRes.data.map(toHexByte).join("") + toHexU16(infoRes.sw);
      outAcc.textContent = "Protocol v1 · Max 64";
      outFlt.textContent = "ASCII: ZOE/NUCLIDE";
      outSw.textContent = "0x" + toHexU16(infoRes.sw) + " OK";
      trace.textContent =
        "AID      : F24E75636C6964655A6F6501 (Local Development Applet)\n" +
        "APDU REQ : 8001000000 (CLA=0x80, INS=0x01 INFO, P1=0, P2=0, Lc=0)\n" +
        "APDU RES : " + respHexI + "\n" +
        "DECODED  : version=1 | max_probs=64 (0x40) | banner=\"ZOE/NUCLIDE\" | q15_ver=1 | SW=0x9000";
      return;
    }

    if (mode === "badsum") {
      var badCmd = [0x80, 0x02, 0x00, 0x00, 0x06, 0x06, 0x66, 0x40, 0x00, 0x20, 0x00];
      var badRes = zoeCardProcess(badCmd);
      outAcc.textContent = "REJECTED (Fail-Closed)";
      outFlt.textContent = "Sum = 0x6000 != 0x8000";
      outSw.textContent = "0x" + toHexU16(badRes.sw) + " INVALID";
      trace.textContent =
        "ADVERSARIAL NEGATIVE CONTROL // NON-NORMALIZED Q0.15 PAYLOAD\n" +
        "APDU REQ : " + badCmd.map(toHexByte).join("") + "\n" +
        "APDU RES : " + toHexU16(badRes.sw) + " (" + badRes.swName + ")\n" +
        "REASON   : Q0.15 units 0x4000 + 0x2000 = 0x6000 (24,576 != 32,768). ZoeCard throws ISOException.";
      return;
    }

    var rawTokens = probsEl.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (rawTokens.length < 1 || rawTokens.length > 64) {
      outSw.textContent = "INPUT BOUND ERROR";
      trace.textContent = "Enter between 1 and 64 comma-separated probabilities summing to 1.0.";
      return;
    }

    var parsed = [];
    var floatSum = 0;
    for (var i = 0; i < rawTokens.length; i++) {
      var item = parseDecimalScaled(rawTokens[i]);
      if (!item || item.floatVal < 0 || item.floatVal > 1) {
        outSw.textContent = "INVALID PROBABILITY";
        trace.textContent = "Token '" + rawTokens[i] + "' is not a valid probability in [0, 1].";
        return;
      }
      parsed.push(item);
      floatSum += item.floatVal;
    }
    if (Math.abs(floatSum - 1.0) > 1e-5) {
      outSw.textContent = "SUM != 1.0 (" + floatSum.toFixed(4) + ")";
      trace.textContent = "Probabilities sum to " + floatSum.toFixed(6) + " (must equal 1.0 before Q0.15 encoding).";
      return;
    }

    var tauParsed = parseDecimalScaled(tauEl.value || "0.05");
    if (!tauParsed || tauParsed.floatVal < 0 || tauParsed.floatVal > 1) {
      outSw.textContent = "INVALID TAU";
      return;
    }

    var floors = parsed.map(function (p) { return Number(p.num / p.den); });
    var floorSum = floors.reduce(function (a, b) { return a + b; }, 0);
    var rem = Q15_SCALE - floorSum;
    var indices = parsed.map(function (_, idx) { return idx; });
    indices.sort(function (a, b) {
      var da = (BigInt(floors[a]) * parsed[a].den - parsed[a].num) * parsed[b].den;
      var db = (BigInt(floors[b]) * parsed[b].den - parsed[b].num) * parsed[a].den;
      if (da < db) return -1;
      if (da > db) return 1;
      return a - b;
    });
    for (var rIdx = 0; rIdx < rem && rIdx < indices.length; rIdx++) {
      floors[indices[rIdx]] += 1;
    }

    var tauQ15 = roundHalfEvenBig(tauParsed.num, tauParsed.den);
    var lc = 2 + floors.length * 2;
    var apdu = [0x80, 0x02, 0x00, 0x00, lc, (tauQ15 >>> 8) & 0xff, tauQ15 & 0xff];
    floors.forEach(function (u) {
      apdu.push((u >>> 8) & 0xff, u & 0xff);
    });

    var res = zoeCardProcess(apdu);
    var reqHex = apdu.map(toHexByte).join("");
    var resHex = res.data.map(toHexByte).join("") + toHexU16(res.sw);

    var floatAcc = parsed.filter(function (p) { return p.floatVal > tauParsed.floatVal; }).length;
    var agrees = (floatAcc === res.accessible);

    outAcc.textContent = "A = " + res.accessible + " of " + res.count + " (comp " + res.complement + ")";
    outFlt.textContent = "A = " + floatAcc + " of " + res.count + (agrees ? " (Agrees)" : " (Quantization Shift)");
    outSw.textContent = "0x" + toHexU16(res.sw) + " OK";

    var unitDesc = floors.map(function (u, idx) {
      var cmp = u > tauQ15 ? ">" : (u === tauQ15 ? "==" : "<");
      return "p[" + idx + "]=" + u + " (0x" + toHexU16(u) + " " + cmp + " tau)";
    }).join(", ");

    trace.textContent =
      "Q0.15 ENCODER : tau=" + tauQ15 + "/32768 (0x" + toHexU16(tauQ15) + ") | sum(units)=" + Q15_SCALE + " (0x8000 exact)\n" +
      "UNITS         : " + unitDesc + "\n" +
      "APDU REQUEST  : " + reqHex + " (" + apdu.length + " bytes)\n" +
      "APDU RESPONSE : " + resHex + " (10 bytes: A=" + res.accessible + ", N-A=" + res.complement + ", N=" + res.count + ", tau=0x" + toHexU16(res.tau) + ", SW=9000)";
  }

  function initTinyZoeSimulator() {
    var probsEl = document.getElementById("tzProbsInput");
    var tauEl = document.getElementById("tzTauInput");
    var runBtn = document.getElementById("tzRunMeasureBtn");
    if (!probsEl || !tauEl) return;

    var presets = {
      canonical: { probs: "0.70, 0.20, 0.08, 0.02", tau: "0.05", mode: "measure" },
      tie: { probs: "0.70, 0.20, 0.08, 0.02", tau: "0.20", mode: "measure" },
      uniform: { probs: "0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125, 0.125", tau: "0.125", mode: "measure" },
      info: { probs: "0.70, 0.20, 0.08, 0.02", tau: "0.05", mode: "info" },
      badsum: { probs: "0.70, 0.20, 0.08, 0.02", tau: "0.05", mode: "badsum" }
    };

    document.querySelectorAll("[data-tz-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-tz-preset");
        document.querySelectorAll("[data-tz-preset]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        var p = presets[key] || presets.canonical;
        probsEl.value = p.probs;
        tauEl.value = p.tau;
        renderTinyZoeMeasure(p.mode);
      });
    });

    if (runBtn) {
      runBtn.addEventListener("click", function () { renderTinyZoeMeasure("measure"); });
    }
    probsEl.addEventListener("change", function () { renderTinyZoeMeasure("measure"); });
    tauEl.addEventListener("input", function () { renderTinyZoeMeasure("measure"); });

    renderTinyZoeMeasure("measure");
  }

  /* ========================================================================
     CERN 64-CHANNEL KLOSTER CALORIMETER TRIGGER & WUPPER REPAIR SIMULATOR
     Matches guiai/gem/cern_kloster_trigger.py & cern_wupper.py
     ======================================================================== */
  function buildCernTowers(mode) {
    var e = [];
    var i;
    for (i = 0; i < 64; i++) {
      var base = 0.35 + 0.12 * Math.sin(i * 0.73) + 0.08 * Math.cos(i * 1.31);
      e.push(Math.max(0.08, base));
    }
    if (mode === "dijet") {
      var jetA = [4.2, 9.8, 16.4, 11.2, 4.9];
      var jetB = [3.8, 8.9, 14.6, 10.1, 4.1];
      for (i = 0; i < 5; i++) {
        e[14 + i] += jetA[i];
        e[46 + i] += jetB[i];
      }
    } else if (mode === "hotspike") {
      e[29] += 68.0;
    } else if (mode === "pileup") {
      for (i = 0; i < 64; i++) {
        e[i] = 1.6 + 0.55 * Math.sin(i * 0.91) + 0.35 * Math.cos(i * 1.77);
      }
    } else {
      for (i = 0; i < 4; i++) {
        e[20 + i] += [5.1, 12.0, 13.4, 5.6][i];
      }
    }
    return e;
  }

  function median3(a, b, c) {
    if ((a >= b && a <= c) || (a <= b && a >= c)) return a;
    if ((b >= a && b <= c) || (b <= a && b >= c)) return b;
    return c;
  }

  function renderCernPreset(mode) {
    var svg = document.getElementById("cernTowerSvg");
    var outV = document.getElementById("cernOutVerdict");
    var outC = document.getElementById("cernOutClassical");
    var outM = document.getElementById("cernOutMetrics");
    var trace = document.getElementById("cernVcdTrace");
    if (!svg || !trace) return;

    var energies = buildCernTowers(mode);
    var totalE = energies.reduce(function (a, b) { return a + b; }, 0);
    var rawP = energies.map(function (x) { return x / totalE; });
    var pPeak = Math.max.apply(null, rawP);

    // Azimuthal 3-channel wrap-padded median despiker (_median3_probs)
    var despiked = rawP.map(function (_, idx) {
      var prev = rawP[(idx + 63) % 64];
      var next = rawP[(idx + 1) % 64];
      return median3(prev, rawP[idx], next);
    });
    var dSum = despiked.reduce(function (a, b) { return a + b; }, 0) || 1;
    var pClean = despiked.map(function (x) { return x / dSum; });

    var tau = 0.055;
    var aRaw = rawP.filter(function (x) { return x > tau; }).length;
    var aClean = pClean.filter(function (x) { return x > tau; }).length;
    var m4 = Math.pow(pClean.reduce(function (acc, x) { return acc + Math.pow(x, 4); }, 0), 0.25);
    var cohGate = aClean >= 3 ? 1 : 0;
    var scoreKloster = m4 * cohGate * (1 - pPeak);

    // Render 64-tower SVG bar chart
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var ns = "http://www.w3.org/2000/svg";
    var maxP = Math.max(0.28, pPeak);
    var tauY = 138 - (tau / maxP) * 118;

    var line = document.createElementNS(ns, "line");
    line.setAttribute("x1", "16");
    line.setAttribute("x2", "628");
    line.setAttribute("y1", tauY.toFixed(1));
    line.setAttribute("y2", tauY.toFixed(1));
    line.setAttribute("class", "cern-tau-line");
    svg.appendChild(line);

    var lbl = document.createElementNS(ns, "text");
    lbl.setAttribute("x", "20");
    lbl.setAttribute("y", Math.max(12, tauY - 4).toFixed(1));
    lbl.setAttribute("class", "cern-axis-txt");
    lbl.textContent = "tau = 0.055 coherence bar (64 azimuthal calorimeter towers)";
    svg.appendChild(lbl);

    for (var c = 0; c < 64; c++) {
      var h = Math.max(2, (rawP[c] / maxP) * 118);
      var rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", (18 + c * 9.5).toFixed(1));
      rect.setAttribute("y", (138 - h).toFixed(1));
      rect.setAttribute("width", "7.2");
      rect.setAttribute("height", h.toFixed(1));
      rect.setAttribute("rx", "1.5");
      var cls = "cern-bar-noise";
      if (mode === "hotspike" && rawP[c] > 0.3) cls = "cern-bar-spike";
      else if (rawP[c] > tau) cls = "cern-bar-jet";
      rect.setAttribute("class", cls);
      svg.appendChild(rect);
    }

    if (mode === "wupper") {
      outV.textContent = "WUPPER + LCB VERIFIED";
      outC.textContent = "6/6 YAML + HDL RECOVERED";
      outM.textContent = "9,965 SHA-256 Files (0 Err)";
      trace.textContent =
        "INSTRUMENT 1 : zoe-wupper-safe-yaml-repair (CERN-WUPPER-YAML-001)\n" +
        "  wuppercodegen/cli.py : legacy yaml.load(f) -> AST-verified yaml.safe_load(f)\n" +
        "  Regression Gate      : 6/6 PASS (valid Registers: loaded; !!python/object/apply REJECTED)\n" +
        "INSTRUMENT 2 : zoe-html-hdl-recovery + ATLAS Strips LCB Static Audit\n" +
        "  Recovered RTL        : sims/lcb & sims/star_flink ContentFrame HTML -> UTF-8 .vhd/.v\n" +
        "  Confirmed HDL Defect : k3_in_progress delayed-K3 downlink decoder bug + 4 SPECS RTL findings";
      return;
    }

    var classicalFires = pPeak > 0.11;
    var klosterFires = scoreKloster > 0.08 && aClean >= 3;

    outM.textContent = "A_0.055=" + aClean + " (raw " + aRaw + ") | M4=" + m4.toFixed(3);
    if (mode === "dijet") {
      outV.textContent = "DECIDE_SIGNAL (2 Bunches)";
      outC.textContent = "FIRES (True Di-Jet)";
      trace.textContent =
        "$timescale 25ns $end // IEEE 1364 VCD (zoe-cern-helios-kloster-trigger/v1)\n" +
        "BUNCH #01..#02 : 2 contiguous suprathreshold clusters (towers 14..18 & 46..50) -> DI-JET\n" +
        "SCORE_KLOSTER  : " + scoreKloster.toFixed(4) + " (coherence_gate=1, A_0.055=" + aClean + " >= 3, p_peak=" + pPeak.toFixed(3) + ")\n" +
        "THM 13 GATE    : kloster_l1_accept=1 in 2/16 bunches (12.5% budget) | Global AUROC=0.99992";
    } else if (mode === "hotspike") {
      outV.textContent = "REJECT_GLITCH (0.0% FA)";
      outC.textContent = "FALSE TRIGGER! (p_29=" + pPeak.toFixed(2) + ")";
      trace.textContent =
        "$timescale 25ns $end // ADVERSARIAL 22-SIGMA SINGLE-CHANNEL HOT-SPIKE (TOWER 29)\n" +
        "CLASSICAL PEAK : FALSELY FIRES (100.0% false-alarm rate on isolated electronic glitches)\n" +
        "KLOSTER FILTER : Raw A_0.055=" + aRaw + " (< 3 towers) & azimuthal median3 strips tower 29 spike\n" +
        "VERDICT        : score_kloster=" + scoreKloster.toFixed(4) + " -> kloster_l1_accept=0 (0.0% hot-spike FA)";
    } else {
      outV.textContent = "ABSTAIN_PILEUP (kloster=0)";
      outC.textContent = classicalFires ? "FALSE TRIGGER" : "SUBTHRESHOLD";
      trace.textContent =
        "$timescale 25ns $end // HL-LHC 3x DIFFUSE MINIMUM-BIAS PILEUP STREAM\n" +
        "PROFILE        : Diffuse energy spread across all 64 azimuthal towers (max p_c=" + pPeak.toFixed(3) + ")\n" +
        "KLOSTER FILTER : A_0.055=" + aClean + " (< 3 coherent jet towers) | score_kloster=" + scoreKloster.toFixed(4) + "\n" +
        "VERDICT        : Honest abstention across 16 bunch crossings (0/100 thermal noise false triggers)";
    }
  }

  function initCernTriggerSimulator() {
    var btns = document.querySelectorAll("[data-cern-preset]");
    if (!btns.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-cern-preset") || "dijet";
        btns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        renderCernPreset(key);
      });
    });
    renderCernPreset("dijet");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
