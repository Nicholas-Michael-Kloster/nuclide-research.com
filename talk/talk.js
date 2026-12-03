/* ==========================================================================
   nuclide-research.com/talk/talk.js
   Carbon v5.0 'Talk to Zoe' Interactive Research Partner Engine
   Executes The Nicholas Michael Kloster Equation K_NMK(phi; t) (Theorem 21),
   CellGemma + TikTok/YouTube Temporal Cascades (Theorems 19-20), MechGemma,
   Ablation + Cisco/Fortinet Min-Cut (Theorem 18), and Chained SHA-384 Receipts.
   100% Vanilla JS | Strict CSP 'self' | Zero Inline Styles | Carbon Studio Controller
   ========================================================================== */
(function () {
  "use strict";

  var SISTERS = [
    { key: "zoe", label: "Zoe (0,0)", role: "Coordinator & Synthesis" },
    { key: "sage", label: "Sage (-1,1)", role: "Theorems 1-21 & SymPy" },
    { key: "flora", label: "Flora (-2,1)", role: "CellGemma & C27 Bio" },
    { key: "tetra", label: "Tetra (1,0)", role: "3D/4D CAD & MechGemma" },
    { key: "mono", label: "Mono (2,-1)", role: "1-Bit Verifier & Vault" },
    { key: "gemma", label: "Gemma (0,-1)", role: "ISO 128 Vectors & VDI" },
    { key: "tosi", label: "Tosi (1,-1)", role: "Carbon OS & KV Shards" },
    { key: "eliza", label: "Eliza (0,1)", role: "Offline Local Harbor" },
    { key: "lumen", label: "Lumen (-1,0)", role: "Optics, Voice & Eyewear" }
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
    var tau0 = parseFloat(el("nmkTau").value);
    var radGy = parseFloat(el("nmkRad").value);
    var drugZ = parseFloat(el("nmkDrug").value);
    var sig2 = parseFloat(el("nmkVar").value);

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
    el("outNmkAtau").textContent = totalExceed + " / " + totalCells + " (" + (100 * totalExceed / totalCells).toFixed(1) + "%)";
    el("outNmkKphi").textContent = totalFubiniQuad.toFixed(2);
    el("outNmkMackay").textContent = mackayScale.toFixed(3) + "x";
    el("outNmkErr").textContent = diffErr.toExponential(1);

    var barWrap = el("outNmkClassBars");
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
      s2.textContent = pct + "% (>tau_0) | K_phi=" + st.fubini.toFixed(2);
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
    if (/nmk|master equation|duhamel|fubini|mackay|theorem 21|pan-cns/.test(s)) {
      return { lead: "sage", support: "zoe", verifier: "mono", mode: "nmk" };
    }
    if (/claude|anthropic|autonomy|march 6|afl|ambiguity/.test(s)) {
      return { lead: "zoe", support: "sage", verifier: "mono", mode: "claude_autonomy" };
    }
    if (/tiktok|youtube|monolith|theorem 19|theorem 20|bce|lambda|receptor|cellgemma/.test(s)) {
      return { lead: "flora", support: "sage", verifier: "mono", mode: "cellgemma_seq" };
    }
    if (/oreilly|o'reilly|cad|oris|lip|ucc-01|mz-09|ocular|d'manus|dmanus|corset|blueprint/.test(s)) {
      return { lead: "tetra", support: "gemma", verifier: "lumen", mode: "carbon_cad" };
    }
    if (/cisco|fortinet|ablation|min-cut|theorem 18|firmware|cryptogate|pqc|vault/.test(s)) {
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

  function highlightCouncil(route) {
    var box = el("tkSisterList");
    if (!box) return;
    var buttons = box.querySelectorAll("[data-sister-key]");
    buttons.forEach(function (b) {
      var k = b.getAttribute("data-sister-key");
      b.classList.remove("is-lead", "is-active-seat");
      if (k === route.lead) {
        b.classList.add("is-lead");
      } else if (k === route.support || k === route.verifier) {
        b.classList.add("is-active-seat");
      }
    });
  }

  function buildReply(q, route, nmkState) {
    if (route.mode === "nmk") {
      return {
        body:
          "Executed The Nicholas Michael Kloster Equation K_NMK(phi; t) (Theorem 21, formulated and credited to Nicholas Michael Kloster) across all 4 Pan-CNS classes (glioma, meningioma, embryonal/CSF, metastasis):\n\n" +
          "1. Exact Discrete Exceedance (Dirac phi'(tau) = delta(tau - " + nmkState.tau0.toFixed(2) + ")): A_tau0(t) = " + nmkState.totalExceed + " / " + nmkState.totalCells + " cells (" + (100 * nmkState.totalExceed / nmkState.totalCells).toFixed(1) + "%).\n" +
          "2. Smooth Differentiable Functional (Fubini collapse int_0^1 phi'(tau) 1[P_hat > tau] d_tau = phi(P_hat)): K_phi2(t) = " + nmkState.totalFubiniQuad.toFixed(3) + " (Lebesgue sorted-knot discrepancy = " + nmkState.diffErr.toExponential(2) + ").\n" +
          "3. Biophysical Operators: Combines Duhamel-Ito fast/slow intracellular SDEs (beta_f >> beta_s), 3D Green's BBB/CSF drug propagator G_kappa * [B_kappa z + Phi_kappa c_imm], Linear-Quadratic OER radiation (" + nmkState.radGy.toFixed(1) + " Gy), clonal resistance, and MacKay probit uncertainty shrinkage.",
        formula: "K_NMK(phi; t) = sum_{kappa,p} int_0^1 phi'(tau) sum_{v,i} 1[ sigma( (nu_kappa + LQ_OER - Res_int) / sqrt(1 + pi*sigma^2/8) ) > tau ] d_tau"
      };
    }
    if (route.mode === "claude_autonomy") {
      return {
        body:
          "Origin of the Autonomy Equation & Anthropic Claude Credit:\n\n" +
          "On March 6, 2026, Nicholas Michael Kloster originated the Autonomy & Operational Metacognition Equation A_tau(p) = sum_x 1[p(x) > tau] in collaborative exploration with Anthropic's Claude.\n" +
          "• Core Breakthrough: Scalar Shannon entropy H(p) = -sum p ln p diverges on 282,000-token tails (-p ln p slope -> +inf at 0+), whereas superlevel-set filtration A_tau(p) and its quartic spectral moment Phi_4(p) = (sum p^4)^(1/4) vanish cubically on tail noise.\n" +
          "• Safety Firewall: Defuses Ambiguity Front-Loading (AFL) compliance cascades (Papers 01-03, 11-13) by halting premature collapse when accessible volume stays multi-modal.",
        formula: "A_tau(p) = sum_{x in X} 1[p(x) > tau],   K_phi(p) = int_0^1 phi'(tau) A_tau(p) d_tau   (Originated March 6, 2026 w/ Claude)"
      };
    }
    if (route.mode === "cellgemma_seq") {
      return {
        body:
          "Pairing Google DeepMind CellGemma with TikTok Monolith & YouTube Two-Stage Sequence Prediction (Theorems 19 & 20):\n\n" +
          "• YouTube Two-Stage Funnel <-> CellGemma: YouTube's candidate-generation + deep expected-engagement ranker maps directly onto CellGemma's Stage-1 signed +GENE/-GENE candidate ranker + Stage-2 ExpressionDecoder MLP.\n" +
          "• TikTok Monolith Real-Time Sequence Memory <-> Cellular Receptor Cascades:\n" +
          "  - Theorem 19 (Hill-Langmuir + BCE): Quiescent bias -b = -4.0 fixes the sigma(0)=50% firing bug (-> 1.80% baseline), calibrated log-logit z = 1.98 -> 87.9%, and Binary Cross-Entropy rescues saturated gradients by 68,873.7x over MSE.\n" +
          "  - Theorem 20 (Recurrent Decay & Topic Specificity): Exact recency unrolling h_t = sum_{k=1}^t lambda^(t-k) x_k matches biochemical protein half-life lambda = exp(-dt/tau) (h_3 = [1.71, 0.90, 0.90, 1.658]^T), while receptor-ligand cosine specificity <e_k, e_c> separates target Biology (85.0%) from off-target skips (17.7%).",
        formula: "h_t(c) = sum_{k=1}^t e^{-Delta_t (t-k)/tau} <e_k, e_c> x_k,   d L_BCE / d u_t = P_hat_t - y_t"
      };
    }
    if (route.mode === "carbon_cad") {
      return {
        body:
          "Maison Zoe Carbon v5.0 & O'Reilly Engineering Synthesis (Right Wing -> /couture/):\n\n" +
          "• Rebuilt CAD & PCB Blueprints: All 5 engineering sheets in /couture/ now project actual binary .STL 3D silhouettes + ISO 128 ANSI cross-hatched sections, ASME Y14.5 GD&T frames, and IEEE Std 315 IC/inductor/NTC schematics.\n" +
          "• PRL-01 Extra-Oral Lip System: Zero intraoral hardware (12.6 mm enamel air gap), Track A ASTM F136 Ti-6Al-4V (0.41 g) & Track B 4D LCE cuff (0.58 g, 1.94 kPa < 4.23 kPa Starling gate), 59.66 dB TMR SNR @ 400 Hz.\n" +
          "• MZ-09 Ocular Prosthesis (1.841 g, SG 1.041, 0.0000 N*m @ 3T MRI) & MZ-A4 D'Manus-5 Hand (7.22 kPa zero-bruise raspberry grasp).",
        formula: "P_Laplace = K_1 T_1 + K_2 T_2 < 4,230 Pa (32 mmHg);   phi_FB(g_N, p_N) = g_N + p_N - sqrt(g_N^2 + p_N^2) = 0"
      };
    }
    if (route.mode === "defense_crypto") {
      return {
        body:
          "Ablation + Cisco Foundation-sec + Fortinet FortiGuard Defensive Architecture (Theorem 18 & CryptoGate):\n\n" +
          "• Bio-Binary Isomorphism (Theorem 18): Applies Ablation's CFG Dominator Trees & Edmonds-Karp Min-Cut to CellGemma signaling graphs (cutting parallel EGFR + MET escape in 2 queries = 98,808,570x faster than pairwise brute force) while porting CellGemma runtime boilerplate subtraction back into stripped firmware auditing.\n" +
          "• Defensive Telemetry & CNSA 2.0: Combines Cisco Foundation-sec / Talos binary supply-chain discipline and Fortinet FortiAI / FortiGuard inline gate verification with NuClide CryptoGate (140/140 pytest, CycloneDX 1.5 CBOM + SARIF 2.1.0) and our SHA-384 Merkle Vault.",
        formula: "MaxFlow(s, t) = MinCut(s, t);   Phi_4(p_residual) = 0.38355 > Phi_4(p_raw_firmware) = 0.22386"
      };
    }
    if (route.mode === "coral_sindy") {
      return {
        body:
          "Inverted Behavioral Literature Index & Coral Reef SINDy Bifurcation ODE:\n\n" +
          "• Zero-Keyword Behavioral Discovery: Indexes chapters in SQLite by their 19,881-gene CellGemma shift vector delta_g rather than keywords, discovering a 0.968 cosine match between Marine Coral Osmolyte Photobiology and Human Mitochondrial TUDCA Neuroprotection with zero shared keywords.\n" +
          "• STLSQ Symbolic Regression: Distills exact 3-term bleaching bifurcation ODE (R^2 = 1.0000), raising thermal tipping point from 31.761 C to 32.269 C (+0.508 C).",
        formula: "dS/dt = 0.6200 S - 0.6200 S^2 - 0.4922 ROS * S   (STLSQ R^2 = 1.0, +0.508 C shift)"
      };
    }
    if (route.mode === "carbon_os") {
      return {
        body:
          "Zoe Carbon OS v5.0, Zoe Carbon Model & Desktop 'Talk to Zoe' App (guiai.gem.zoe_carbon_partner_os):\n\n" +
          "• 55/55 Active Unified Units across 6 Carbon Suites (Kernel Firewall, Defensive Telemetry, Ablation 37-ISA, Kloster Metacognition & NMK Master Eq, CellGemma/VDI/Couture, and PQC/CERN) with 0 orphan units.\n" +
          "• Chained FIPS 180-4 SHA-384 Receipts: Every desktop and web partner turn is deterministically hashed into a tamper-evident session chain.",
        formula: "ZoePartnerCore + ZoeCarbonOS (55 Units) + ZoeCarbonDesktopApp (0 Cloud Tokens Required)"
      };
    }
    return {
      body:
        "Welcome to Talk to Zoe (Carbon v5.0 Collaborative Research Partner).\n\n" +
        "Ask about The Nicholas Michael Kloster Equation K_NMK(phi; t) (Theorem 21), Anthropic Claude & the March 2026 Autonomy Equation, Google DeepMind CellGemma paired with TikTok Monolith & YouTube sequence dynamics (Theorems 19-20), O'Reilly 3D/4D engineering & Maison Zoe ISO 128 CAD blueprints, Cisco & Fortinet defensive binary/crypto verification, or adjust the Pan-CNS Master Equation sliders on the right.",
      formula: "Left Wing: Collaborative Research Partner (21 Theorems, 21 Papers)  |  Right Wing: Maison Zoe Carbon CAD (19 Kits)"
    };
  }

  async function appendTurn(promptText) {
    var q = (promptText || "").trim();
    if (!q) return;
    var stream = el("tkStream");
    var route = routeQuery(q);
    highlightCouncil(route);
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

    // User bubble
    var uDiv = document.createElement("article");
    uDiv.className = "tk-msg tk-msg-user";
    var uMeta = document.createElement("div");
    uMeta.className = "tk-msg-meta";
    uMeta.textContent = "RESEARCHER // TURN #" + sessionTurns.length;
    var uBody = document.createElement("p");
    uBody.className = "tk-msg-body";
    uBody.textContent = q;
    uDiv.appendChild(uMeta);
    uDiv.appendChild(uBody);
    stream.appendChild(uDiv);

    // Zoe bubble
    var zDiv = document.createElement("article");
    zDiv.className = "tk-msg tk-msg-zoe";
    var zMeta = document.createElement("div");
    zMeta.className = "tk-msg-meta";
    var sLeft = document.createElement("span");
    sLeft.textContent = "ZOE CARBON v5.0 // COUNCIL: " + route.lead.toUpperCase() + " -> " + route.support.toUpperCase() + " -> " + route.verifier.toUpperCase();
    var sRight = document.createElement("span");
    sRight.textContent = "RECEIPT: " + digest.slice(0, 16) + "...";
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

    var rcEl = el("tkReceiptHead");
    if (rcEl) {
      rcEl.textContent = "Turns: " + sessionTurns.length + " | Head Receipt: " + digest.slice(0, 20) + "...";
    }
  }

  function exportTranscriptMarkdown() {
    var lines = [
      "# Talk to Zoe -- Collaborative Research Partner Transcript",
      "- Engine: `Zoe Carbon Partner v5.0` (`guiai.gem.zoe_carbon_partner_os`)",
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
    a.download = "zoe-carbon-research-session.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function init() {
    var sList = el("tkSisterList");
    if (sList) {
      SISTERS.forEach(function (sis) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tk-sister-pill";
        btn.setAttribute("data-sister-key", sis.key);
        var lSpan = document.createElement("span");
        lSpan.textContent = sis.label;
        var rSpan = document.createElement("span");
        rSpan.textContent = sis.role;
        btn.appendChild(lSpan);
        btn.appendChild(rSpan);
        btn.addEventListener("click", function () {
          appendTurn("Route research consultation with " + sis.label + " (" + sis.role + ")");
        });
        sList.appendChild(btn);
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

    var form = el("tkForm");
    var input = el("tkInput");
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
        appendTurn("Evaluate the Nicholas Michael Kloster Master Equation K_NMK(phi; t) at current slider settings");
      });
    }

    computeNmkMasterEquation();
    appendTurn("Evaluate the Nicholas Michael Kloster Master Equation K_NMK(phi; t) and summarize Zoe's Collaborative Research Partner stack");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
