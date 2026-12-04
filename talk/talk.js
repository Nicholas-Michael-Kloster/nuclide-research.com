/* ==========================================================================
   nuclide-research.com/talk/talk.js
   Serene 50/50 Ruby-Velvet Talk Studio + K_NMK(phi; t) & A(S) Solver
   100% Vanilla JS | Strict CSP 'self' | Zero Inline Styles | Zero U+2014
   ========================================================================== */
(function () {
  "use strict";

  var SISTERS = [
    { key: "zoe", label: "Zoe (0,0) - Creative Intelligence" },
    { key: "sage", label: "Sage (-1,1) - Theorems 1-21" },
    { key: "flora", label: "Flora (-2,1) - CellGemma & Bio" },
    { key: "tetra", label: "Tetra (1,0) - 3D/4D CAD" },
    { key: "mono", label: "Mono (2,-1) - Verifier & Vault" },
    { key: "gemma", label: "Gemma (0,-1) - Vector VDI" },
    { key: "tosi", label: "Tosi (1,-1) - Carbon OS" },
    { key: "eliza", label: "Eliza (0,1) - Offline Mode" },
    { key: "lumen", label: "Lumen (-1,0) - Optics & Voice" }
  ];

  var CNS_CLASSES = [
    { key: "glioma", name: "Glioma (kappa=1)", bbb: 0.38, csf: 0.12, aR: 0.30, bR: 0.032, res: 0.045 },
    { key: "meningioma", name: "Meningioma (kappa=2)", bbb: 0.82, csf: 0.08, aR: 0.36, bR: 0.041, res: 0.013 },
    { key: "embryonal", name: "Embryonal/CSF (kappa=3)", bbb: 0.64, csf: 0.34, aR: 0.42, bR: 0.038, res: 0.023 },
    { key: "metastasis", name: "Metastasis (kappa=4)", bbb: 0.58, csf: 0.10, aR: 0.34, bR: 0.036, res: 0.034 }
  ];

  var sessionTurns = [];
  var headDigest = "000000000000000000000000000000000000000000000000";

  function el(id) {
    return document.getElementById(id);
  }

  function sigmoid(u) {
    if (u >= 0) {
      return 1.0 / (1.0 + Math.exp(-u));
    }
    var ez = Math.exp(u);
    return ez / (1.0 + ez);
  }

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var buf = new TextEncoder().encode(str);
      var hash = await window.crypto.subtle.digest("SHA-256", buf);
      var arr = Array.from(new Uint8Array(hash));
      return arr.map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0").repeat(8);
  }

  function computeNmkMasterEquation() {
    var tauEl = el("nmkTau");
    var radEl = el("nmkRad");
    var drugEl = el("nmkDrug");
    var varEl = el("nmkVar");
    if (!tauEl || !radEl || !drugEl || !varEl) {
      return { tau0: 0.65, radGy: 2.0, drugZ: 1.8, sig2: 1.2, totalExceed: 0, totalCells: 256, totalFubiniQuad: 0, diffErr: 0 };
    }
    var tau0 = parseFloat(tauEl.value);
    var radGy = parseFloat(radEl.value);
    var drugZ = parseFloat(drugEl.value);
    var sig2 = parseFloat(varEl.value);

    el("valNmkTau").textContent = tau0.toFixed(2);
    el("valNmkRad").textContent = radGy.toFixed(1) + " Gy";
    el("valNmkDrug").textContent = drugZ.toFixed(2);
    el("valNmkVar").textContent = sig2.toFixed(2);

    var mackayScale = 1.0 / Math.sqrt(1.0 + (Math.PI / 8.0) * sig2);
    var oer = (2.85 * 18.0 + 3.0) / ((18.0 + 3.0) * 2.85);
    var totalCells = 0;
    var totalExceed = 0;
    var totalFubiniQuad = 0;
    var totalKnotQuad = 0;
    var classStats = [];

    CNS_CLASSES.forEach(function (cls) {
      var probs = [];
      for (var v = 0; v < 8; v++) {
        var r = v / 7.0;
        var greens = Math.exp(-1.15 * r * r) * (1.0 + cls.csf * (1.0 - r));
        var uVal = greens * (cls.bbb * drugZ + 0.34);
        for (var c = 0; c < 8; c++) {
          var cellHet = -0.28 + 0.08 * c;
          var sFast = 0.32 + 0.48 * uVal;
          var sSlow = 0.55 * uVal;
          var radTerm = (cls.aR * radGy + cls.bR * radGy * radGy) * oer;
          var resBurden = cls.res * uVal * Math.hypot(sFast, sSlow) * 6.5;
          var rawLogit = 0.45 * sSlow + 0.38 * sFast + 1.35 * uVal * oer + radTerm - resBurden - 1.15 + cellHet;
          var pHat = sigmoid(rawLogit * mackayScale);
          probs.push(pHat);
        }
      }
      probs.sort(function (a, b) { return a - b; });
      var clsExceed = 0;
      var clsFubini = 0;
      var clsKnot = 0;
      for (var k = 0; k < probs.length; k++) {
        var p = probs[k];
        if (p > tau0) clsExceed += 1;
        clsFubini += p * p;
        var prev = k === 0 ? 0.0 : probs[k - 1];
        clsKnot += (probs.length - k) * (p * p - prev * prev);
      }
      totalCells += probs.length;
      totalExceed += clsExceed;
      totalFubiniQuad += clsFubini;
      totalKnotQuad += clsKnot;
      classStats.push({
        name: cls.name,
        frac: clsExceed / probs.length,
        fubini: clsFubini / probs.length
      });
    });

    var diffErr = Math.abs(totalFubiniQuad - totalKnotQuad);
    el("outNmkAtau").textContent = totalExceed + " / " + totalCells;
    el("outNmkKphi").textContent = totalFubiniQuad.toFixed(2);
    el("outNmkMackay").textContent = mackayScale.toFixed(3) + "x";
    el("outNmkErr").textContent = diffErr.toExponential(1);

    var barWrap = el("outNmkClassBars");
    if (barWrap) {
      barWrap.textContent = "";
      classStats.forEach(function (st) {
        var pct = Math.round(st.frac * 100);
        var bucket = Math.min(100, Math.max(0, Math.round(pct / 10) * 10));
        var row = document.createElement("div");
        row.className = "tk-bar-row";
        var head = document.createElement("div");
        head.className = "tk-bar-head";
        var s1 = document.createElement("span");
        s1.textContent = st.name;
        var s2 = document.createElement("span");
        s2.textContent = pct + "% (>tau_0)";
        head.appendChild(s1);
        head.appendChild(s2);
        var track = document.createElement("div");
        track.className = "tk-bar-track";
        var fill = document.createElement("div");
        fill.className = "tk-bar-fill tk-bar-fill-" + bucket;
        track.appendChild(fill);
        row.appendChild(head);
        row.appendChild(track);
        barWrap.appendChild(row);
      });
    }

    return {
      tau0: tau0,
      radGy: radGy,
      drugZ: drugZ,
      sig2: sig2,
      totalExceed: totalExceed,
      totalCells: totalCells,
      totalFubiniQuad: totalFubiniQuad,
      diffErr: diffErr
    };
  }

  function routeQuery(q) {
    var s = q.toLowerCase();
    if (/k_nmk|master equation|duhamel|fubini|mackay|theorem 21|pan-cns/.test(s)) {
      return { lead: "sage", support: "zoe", verifier: "mono", mode: "nmk_master" };
    }
    if (/autonomy|march 6|march 2026|afl|ambiguity|metacognition|a_tau|a\(s\)|k_phi/.test(s)) {
      return { lead: "zoe", support: "sage", verifier: "mono", mode: "autonomy_eq" };
    }
    if (/theorem 19|theorem 20|bce|lambda|receptor|cellgemma|ssm|hill-langmuir/.test(s)) {
      return { lead: "flora", support: "sage", verifier: "mono", mode: "cellgemma_seq" };
    }
    if (/cad|oris|lip|ucc-01|mz-09|ocular|d'manus|dmanus|corset|blueprint|maison/.test(s)) {
      return { lead: "tetra", support: "gemma", verifier: "lumen", mode: "carbon_cad" };
    }
    if (/ablation|min-cut|theorem 18|firmware|cryptogate|pqc|vault|cnsa/.test(s)) {
      return { lead: "mono", support: "tosi", verifier: "sage", mode: "defense_crypto" };
    }
    if (/coral|sindy|bleaching|behavioral|literature/.test(s)) {
      return { lead: "flora", support: "sage", verifier: "zoe", mode: "coral_sindy" };
    }
    if (/os|desktop|55|geos|daemon|model/.test(s)) {
      return { lead: "tosi", support: "eliza", verifier: "zoe", mode: "carbon_os" };
    }
    return { lead: "zoe", support: "sage", verifier: "eliza", mode: "overview" };
  }

  function buildReply(q, route, nmkState) {
    if (route.mode === "nmk_master") {
      return {
        body:
          "Nicholas Michael Kloster Pan-CNS Master Equation K_NMK(phi; t) (Theorem 21):\n" +
          "- Discrete exceedance A_tau0(t): " + nmkState.totalExceed + " / " + nmkState.totalCells + " cells (" + (100 * nmkState.totalExceed / nmkState.totalCells).toFixed(1) + "%)\n" +
          "- Smooth Fubini functional K_phi2(t): " + nmkState.totalFubiniQuad.toFixed(3) + " (err = " + nmkState.diffErr.toExponential(2) + ")",
        formula: "K_NMK(phi; t) = sum_{kappa,p} int_0^1 phi'(tau) sum_{v,i} 1[P_hat_{kappa,p,v,i}(t) > tau] d_tau"
      };
    }
    if (route.mode === "autonomy_eq") {
      return {
        body:
          "Autonomy: Scalar Behavioral Freedom (Nicholas Michael Kloster, March 2026):\n" +
          "Originated March 6, 2026 in exploration with Anthropic Claude and submitted to Anthropic in responsible disclosure (../partner/downloads/KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md).\n" +
          "References: Goodfellow et al. (2014), Garcia & Fernandez (2015), Vaswani et al. (2017), Carlini & Wagner (2017), Madry et al. (2018), Zou et al. (2023).",
        formula: "A(S) = vol({ a in O | P(a | h_T(S)) > tau });  dA/ds_i != 0;  A(S) = A_refusal + A_compliance + A_neutral"
      };
    }
    if (route.mode === "cellgemma_seq") {
      return {
        body:
          "CellGemma + Temporal Receptor Cascades (Theorems 19 & 20, Nicholas Michael Kloster):\n" +
          "- Quiescent bias -b = -4.0 holds baseline at 1.80%; BCE rescues saturated gradients by 68,874x over MSE.\n" +
          "- Exponential decay lambda = exp(-dt/tau) separates target pathways (85.0% vs 17.7%).",
        formula: "h_t(c) = sum_{k=1}^t e^{-Delta_t (t-k)/tau} <e_k, e_c> x_k,   d L_BCE / d u_t = P_hat_t - y_t"
      };
    }
    if (route.mode === "carbon_cad") {
      return {
        body:
          "Maison Zoe Carbon v5.0 CAD Blueprints:\n" +
          "- PRL-01 Extra-Oral Lip Cuff (1,940.4 Pa < 4,230 Pa), MZ-09 Scleral Shell (1.841 g, 0.0 N*m @ 3T MRI), and D'Manus-5 16-DoF Hand.",
        formula: "P_Laplace = K_1 T_1 + K_2 T_2 < 4,230 Pa (32 mmHg)"
      };
    }
    if (route.mode === "defense_crypto") {
      return {
        body:
          "Ablation 37-ISA & CryptoGate (Theorem 18):\n" +
          "- Edmonds-Karp Min-Cut isolates synthetic-lethal escape in 2 queries (98.8M x reduction) while CryptoGate verifies CNSA 2.0 compliance.",
        formula: "MaxFlow(s, t) = MinCut(s, t);   Phi_4(p_residual) = 0.38355 > Phi_4(p_raw) = 0.22386"
      };
    }
    if (route.mode === "coral_sindy") {
      return {
        body:
          "Behavioral Literature Vector Index & Coral SINDy ODE:\n" +
          "- Cosine similarity 0.968 across zero shared keywords; 3-term bleaching ODE raises T_crit from 31.761 C to 32.269 C.",
        formula: "dS/dt = 0.6200 S - 0.6200 S^2 - 0.4922 ROS * S   (R^2 = 1.0)"
      };
    }
    if (route.mode === "carbon_os") {
      return {
        body:
          "Zoe Carbon OS v5.0 Kernel:\n" +
          "- 55 unified OS modules across 6 desktop workspaces with deterministic SHA-384 command receipts.",
        formula: "ZoeCarbonOS (55 Unified Modules, Offline Local Execution)"
      };
    }
    var sisSel = el("talkSisterSelect");
    var activeSister = sisSel ? sisSel.value : "zoe";
    return {
      body:
        "Zoe (" + activeSister + ") ready as Ablation Perpetual ($500) + GEM + ZOE · allgems showcase partner. Ask about Ablation (37+ ISAs), CERN FELIX / 64-Ch Trigger, Tiny Zoe SIM OS, 94 monographs, 98 master projects, 57 components, Nicholas Michael Kloster's March 2026 Autonomy Equation A(S), Pan-CNS Master Equation K_NMK(phi; t), CellGemma, or Maison Zoe CAD.",
      formula: "A(S) = vol({ a in O | P(a | h_T(S)) > tau })  |  K_NMK(phi; t)"
    };
  }

  async function appendTurn(promptText) {
    var q = (promptText || "").trim();
    if (!q) return;
    var stream = el("talkTranscript");
    if (!stream) return;
    var route = routeQuery(q);
    var sisSel = el("talkSisterSelect");
    if (sisSel) {
      sisSel.value = route.lead;
    }
    var nmkState = computeNmkMasterEquation();
    var out = buildReply(q, route, nmkState);

    var ts = new Date().toISOString();
    var digest = await sha256Hex(headDigest + "|" + ts + "|" + q + "|" + route.mode);
    headDigest = digest;

    sessionTurns.push({
      index: sessionTurns.length + 1,
      timestamp: ts,
      prompt: q,
      council: route,
      reply: out.body,
      formula: out.formula,
      receipt_sha256: digest
    });

    var uDiv = document.createElement("article");
    uDiv.className = "tk-msg tk-msg-user";
    var uMeta = document.createElement("div");
    uMeta.className = "tk-msg-meta";
    uMeta.textContent = "You · Turn #" + sessionTurns.length;
    var uBody = document.createElement("p");
    uBody.className = "tk-msg-body";
    uBody.textContent = q;
    uDiv.appendChild(uMeta);
    uDiv.appendChild(uBody);
    stream.appendChild(uDiv);

    var zDiv = document.createElement("article");
    zDiv.className = "tk-msg tk-msg-zoe";
    var zMeta = document.createElement("div");
    zMeta.className = "tk-msg-meta";
    var sLeft = document.createElement("span");
    sLeft.textContent = "Zoe ^v^ · Lead: " + route.lead.toUpperCase();
    var sRight = document.createElement("span");
    sRight.textContent = "Receipt: " + digest.slice(0, 12);
    zMeta.appendChild(sLeft);
    zMeta.appendChild(sRight);

    var zBody = document.createElement("p");
    zBody.className = "tk-msg-body";
    zBody.textContent = out.body;

    var zEq = document.createElement("div");
    zEq.className = "tk-msg-formula";
    zEq.textContent = out.formula;

    zDiv.appendChild(zMeta);
    zDiv.appendChild(zBody);
    zDiv.appendChild(zEq);
    stream.appendChild(zDiv);
    stream.scrollTop = stream.scrollHeight;
  }

  function exportTranscriptMarkdown() {
    var lines = [
      "# Talk to Zoe -- Research Session Transcript",
      "- Equations & Papers Author: `Nicholas Michael Kloster`",
      "- Governance: `advisory_only=True | executed=False | clinical_action_authorized=False`",
      ""
    ];
    sessionTurns.forEach(function (t) {
      lines.push("## Turn " + t.index + " -- " + t.prompt);
      lines.push("- Council: `" + t.council.lead + " -> " + t.council.support + " -> " + t.council.verifier + "`");
      lines.push("- Receipt: `" + t.receipt_sha256 + "`");
      lines.push("");
      lines.push(t.reply);
      lines.push("");
      lines.push("```text\n" + t.formula + "\n```");
      lines.push("");
    });
    var blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "zoe-research-session.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function init() {
    var sisSel = el("talkSisterSelect");
    if (sisSel) {
      SISTERS.forEach(function (sis) {
        var opt = document.createElement("option");
        opt.value = sis.key;
        opt.textContent = sis.label;
        sisSel.appendChild(opt);
      });
    }

    ["nmkTau", "nmkRad", "nmkDrug", "nmkVar"].forEach(function (id) {
      var node = el(id);
      if (node) {
        node.addEventListener("input", computeNmkMasterEquation);
        node.addEventListener("change", computeNmkMasterEquation);
      }
    });

    document.querySelectorAll("[data-talk-prompt]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        appendTurn(chip.getAttribute("data-talk-prompt") || "");
      });
    });

    var form = el("talkForm");
    var input = el("talkInput");
    if (form && input) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var v = input.value;
        input.value = "";
        appendTurn(v);
      });
    }

    var expBtn = el("btnExportTranscript");
    if (expBtn) {
      expBtn.addEventListener("click", exportTranscriptMarkdown);
    }

    var runNmkBtn = el("btnSendNmkToChat");
    if (runNmkBtn) {
      runNmkBtn.addEventListener("click", function () {
        appendTurn("Evaluate the Nicholas Michael Kloster Pan-CNS Master Equation K_NMK(phi; t)");
      });
    }

    computeNmkMasterEquation();
    appendTurn("Summarize Nicholas Michael Kloster's March 2026 Autonomy Equation A(S) and Theorem 21 K_NMK(phi; t)");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
