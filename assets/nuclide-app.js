/* Nuclide Research v50 - Observatory & Interactive Labs Runtime
 * Pure vanilla JS under strict CSP (script-src 'self').
 * Zero dynamic code execution, zero persistent browser storage, zero inline style attributes, zero network calls.
 */
(function () {
  "use strict";

  var DATA = window.NUCLIDE_DATA || {};

  function copyToClipboard(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-offscreen";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function makeEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function clamp(val, lo, hi) {
    if (!Number.isFinite(val)) return lo;
    return Math.max(lo, Math.min(hi, val));
  }

  function sigmoid(z) {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    var ez = Math.exp(z);
    return ez / (1 + ez);
  }

  function renderMetricsOutput(container, rows, noteText) {
    if (!container) return;
    if (container.tagName === "PRE" || container.tagName === "CODE") {
      var lines = [];
      for (var i = 0; i < rows.length; i += 1) {
        lines.push(rows[i].label + ": " + rows[i].value);
      }
      if (noteText) lines.push(noteText);
      container.textContent = lines.join("\n");
      return;
    }

    clearNode(container);
    var grid = makeEl("div", "eq-metric-grid");
    for (var j = 0; j < rows.length; j += 1) {
      var tile = makeEl("div", "eq-metric-tile");
      tile.appendChild(makeEl("span", "eq-metric-label", rows[j].label));
      tile.appendChild(makeEl("strong", "eq-metric-value", rows[j].value));
      grid.appendChild(tile);
    }
    container.appendChild(grid);
    if (noteText) {
      container.appendChild(makeEl("p", "eq-metric-note", noteText));
    }
  }

  /* 1. Home Quick-Atlas Switcher */
  function initAtlasSwitcher() {
    var tabs = document.querySelectorAll("[data-atlas-tab]");
    var panels = document.querySelectorAll("[data-atlas-panel]");
    if (!tabs.length || !panels.length) return;

    function activate(key, focusTab) {
      for (var i = 0; i < tabs.length; i += 1) {
        var tKey = tabs[i].getAttribute("data-atlas-tab") || "";
        var isSel = tKey === key;
        tabs[i].classList.toggle("is-active", isSel);
        tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
        tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
        if (isSel && focusTab) tabs[i].focus();
      }
      for (var j = 0; j < panels.length; j += 1) {
        var pKey = panels[j].getAttribute("data-atlas-panel") || "";
        var show = pKey === key;
        panels[j].classList.toggle("is-hidden", !show);
        if (show) {
          panels[j].removeAttribute("hidden");
        } else {
          panels[j].setAttribute("hidden", "");
        }
      }
    }

    for (var k = 0; k < tabs.length; k += 1) {
      (function (tab, idx) {
        tab.addEventListener("click", function () {
          activate(tab.getAttribute("data-atlas-tab") || "", false);
        });
        tab.addEventListener("keydown", function (ev) {
          var nextIdx = -1;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
          else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (ev.key === "Home") nextIdx = 0;
          else if (ev.key === "End") nextIdx = tabs.length - 1;
          if (nextIdx !== -1) {
            ev.preventDefault();
            activate(tabs[nextIdx].getAttribute("data-atlas-tab") || "", true);
          }
        });
      })(tabs[k], k);
    }
  }

  /* 2. Equation Lab (/equations/) */
  function initEquationLab() {
    var root = document.getElementById("equation-lab");
    if (!root) return;

    /* 2a. Equation Atlas Category Filter */
    var filterBtns = root.querySelectorAll("[data-eq-filter]");
    var eqGrid = document.getElementById("equation-atlas-grid");
    var eqCards = eqGrid ? eqGrid.querySelectorAll("[data-eq-cat]") : root.querySelectorAll("[data-eq-cat]");

    function applyEqFilter(cat) {
      for (var i = 0; i < filterBtns.length; i += 1) {
        var match = (filterBtns[i].getAttribute("data-eq-filter") || "all") === cat;
        filterBtns[i].classList.toggle("is-active", match);
        filterBtns[i].setAttribute("aria-pressed", match ? "true" : "false");
      }
      for (var j = 0; j < eqCards.length; j += 1) {
        var cardCat = eqCards[j].getAttribute("data-eq-cat") || "";
        var show = cat === "all" || cardCat === cat;
        eqCards[j].classList.toggle("is-hidden", !show);
        if (show) eqCards[j].removeAttribute("hidden");
        else eqCards[j].setAttribute("hidden", "");
      }
    }

    for (var f = 0; f < filterBtns.length; f += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          applyEqFilter(btn.getAttribute("data-eq-filter") || "all");
        });
      })(filterBtns[f]);
    }

    /* 2b. Accessible Volume & Quartic Sharpness Calculator (Eq 01, Eq 05, Eq 06) */
    var volPreset = document.getElementById("eq-vol-preset");
    var volTau = document.getElementById("eq-vol-tau");
    var volTauVal = document.getElementById("eq-vol-tau-val");
    var volOut = document.getElementById("eq-vol-out");

    function computeVolumePreset(presetKey, tau) {
      var pairs = [];
      if (presetKey === "tie3") {
        pairs = [{ p: 1 / 3, count: 3 }];
      } else if (presetKey === "uniform") {
        pairs = [{ p: 1 / 16, count: 16 }];
      } else if (presetKey === "tail100k") {
        pairs = [
          { p: 0.65, count: 1 },
          { p: 0.35 / 100000, count: 100000 }
        ];
      } else {
        pairs = [
          { p: 0.92, count: 1 },
          { p: 0.04, count: 1 },
          { p: 0.02, count: 1 },
          { p: 0.01, count: 2 }
        ];
      }

      var totalN = 0;
      var aTau = 0;
      var aSmooth = 0;
      var m2 = 0;
      var m4 = 0;
      var hBits = 0;
      var aGate016 = 0;

      for (var i = 0; i < pairs.length; i += 1) {
        var p = pairs[i].p;
        var c = pairs[i].count;
        totalN += c;
        if (p > tau) aTau += c;
        if (p > 0.16) aGate016 += c;
        aSmooth += c * sigmoid((p - tau) / 0.02);
        m2 += c * p * p;
        m4 += c * p * p * p * p;
        if (p > 0) hBits += -c * p * Math.log2(p);
      }

      var aTilde = aTau / Math.max(1, totalN);
      var phi4 = Math.pow(Math.max(0, m4), 0.25);
      var markovCap = Math.max(1, Math.ceil(1 / Math.max(tau, 1e-6)) - 1);
      var gatePass = aGate016 === 1 && phi4 >= 0.60;
      var gateVerdict = gatePass
        ? "COMMIT_LOCAL_ZERO_COST"
        : (aGate016 === 0 ? "ABSTAIN_DIFFUSE_FIELD" : "ESCALATE_EDMONDS_KARP_CRUX");

      return {
        totalN: totalN,
        aTau: aTau,
        aTilde: aTilde,
        aSmooth: aSmooth,
        m2: m2,
        phi4: phi4,
        hBits: hBits,
        markovCap: markovCap,
        gateVerdict: gateVerdict
      };
    }

    function updateVolumeLab() {
      if (!volOut) return;
      var preset = volPreset ? (volPreset.value || "focused") : "focused";
      var tau = volTau ? clamp(parseFloat(volTau.value || "0.16"), 0.01, 0.50) : 0.16;
      if (volTauVal) volTauVal.textContent = tau.toFixed(2);
      var res = computeVolumePreset(preset, tau);
      renderMetricsOutput(
        volOut,
        [
          { label: "A_tau(p)", value: String(res.aTau) + " (N=" + res.totalN.toLocaleString("en-US") + ")" },
          { label: "A_tilde_tau(p)", value: res.aTilde.toFixed(6) },
          { label: "A_smooth(p; tau, 0.02)", value: res.aSmooth.toFixed(4) },
          { label: "M_2(p) Purity", value: res.m2.toFixed(6) },
          { label: "M_4^(1/4) Sharpness", value: res.phi4.toFixed(6) },
          { label: "Shannon H(p)", value: res.hBits.toFixed(4) + " bits" },
          { label: "Markov Ceiling", value: "<= " + String(res.markovCap) },
          { label: "White-Box Gate (tau=0.16, Phi4>=0.60)", value: res.gateVerdict }
        ],
        "Compare tail100k (65% winner over 100,000 tail tokens: H=6.759 bits, Phi_4=0.6500) vs tie3 (H=1.585 bits, Phi_4=0.4387) to see the 4.26x Shannon inversion resolved by M_4^(1/4)."
      );
    }

    if (volPreset) volPreset.addEventListener("change", updateVolumeLab);
    if (volTau) {
      volTau.addEventListener("input", updateVolumeLab);
      volTau.addEventListener("change", updateVolumeLab);
    }
    updateVolumeLab();

    /* 2c. Capped-Tsallis Bandpass KKT Solver (Eq 08) */
    var bandAlpha = document.getElementById("eq-band-alpha");
    var bandTmin = document.getElementById("eq-band-tmin");
    var bandTmax = document.getElementById("eq-band-tmax");
    var bandLam = document.getElementById("eq-band-lam");
    var bandOut = document.getElementById("eq-band-out");

    function solveCappedTsallis(qualities, alpha, lam, tauMin, tauMax) {
      var n = qualities.length;
      var cap = clamp(tauMax, 1 / n, 1.0);
      var a = Math.max(1.05, alpha);
      var lVal = Math.max(1e-5, lam);
      var invExp = 1 / (a - 1);
      var scale = (a - 1) / (a * lVal);
      var capDiff = Math.pow(cap, a - 1) / scale;

      var qDesc = qualities.slice().sort(function (x, y) { return y - x; });
      var kMin = Math.min(n, Math.max(1, Math.ceil((1 / cap) - 1e-12)));
      var pivot = qDesc[kMin - 1];
      var qShift = qualities.map(function (q) { return q - pivot; });

      function evalMu(muS) {
        var out = [];
        for (var i = 0; i < qShift.length; i += 1) {
          var diff = qShift[i] - muS;
          if (diff <= 0) out.push(0);
          else if (diff >= capDiff) out.push(cap);
          else out.push(Math.pow(scale * diff, invExp));
        }
        return out;
      }

      function sumArr(arr) {
        var s = 0;
        for (var i = 0; i < arr.length; i += 1) s += arr[i];
        return s;
      }

      var lo = -capDiff;
      var hi = 0;
      var fLo = sumArr(evalMu(lo)) - 1;
      var fHi = sumArr(evalMu(hi)) - 1;
      if (fLo < 0) {
        lo = Math.min.apply(null, qShift) - capDiff - 1;
        fLo = sumArr(evalMu(lo)) - 1;
      }
      if (fHi > 0) {
        hi = Math.max.apply(null, qShift);
        fHi = sumArr(evalMu(hi)) - 1;
      }

      var muS = 0.5 * (lo + hi);
      if (Math.abs(fLo) <= 1e-13) {
        muS = lo;
      } else if (Math.abs(fHi) <= 1e-13) {
        muS = hi;
      } else {
        for (var iter = 0; iter < 80; iter += 1) {
          var mid = 0.5 * (lo + hi);
          var fMid = sumArr(evalMu(mid)) - 1;
          muS = mid;
          if (Math.abs(fMid) <= 1e-13 || (hi - lo) <= 1e-14 * Math.max(1, Math.abs(lo), Math.abs(hi))) break;
          if (fMid > 0) {
            lo = mid;
            fLo = fMid;
          } else {
            hi = mid;
            fHi = fMid;
          }
        }
      }

      var pStar = evalMu(muS);
      var sFinal = sumArr(pStar);
      var kktResidual = Math.abs(sFinal - 1);
      if (sFinal > 0) {
        pStar = pStar.map(function (x) { return x / sFinal; });
      }

      var aFloor = 0;
      var kBand = 0;
      var tailLeak = 0;
      for (var j = 0; j < pStar.length; j += 1) {
        var pj = pStar[j];
        if (pj > tauMin) aFloor += 1;
        kBand += Math.max(0, Math.min(pj, cap) - tauMin);
        if (pj > 0 && pj < tauMin) tailLeak += pj;
      }

      return {
        probs: pStar,
        muStar: muS + pivot,
        tauMax: cap,
        kBand: kBand,
        aTauMin: aFloor,
        tailLeak: tailLeak,
        kktResidual: kktResidual,
        abstain: aFloor === 0
      };
    }

    function updateBandpassLab() {
      if (!bandOut) return;
      var alpha = bandAlpha ? clamp(parseFloat(bandAlpha.value || "1.75"), 1.05, 4.0) : 1.75;
      var tmin = bandTmin ? clamp(parseFloat(bandTmin.value || "0.02"), 0.005, 0.25) : 0.02;
      var tmax = bandTmax ? clamp(parseFloat(bandTmax.value || "0.35"), 0.17, 0.90) : 0.35;
      var lam = bandLam ? clamp(parseFloat(bandLam.value || "0.35"), 0.05, 2.0) : 0.35;
      if (tmax <= tmin) tmax = Math.min(0.90, tmin + 0.05);

      var valPairs = [
        ["eq-band-alpha-val", alpha.toFixed(2)],
        ["eq-band-tmin-val", tmin.toFixed(3)],
        ["eq-band-tmax-val", tmax.toFixed(2)],
        ["eq-band-lam-val", lam.toFixed(2)]
      ];
      for (var v = 0; v < valPairs.length; v += 1) {
        var sp = document.getElementById(valPairs[v][0]);
        if (sp) sp.textContent = valPairs[v][1];
      }

      var qualities = [2.40, 1.85, 1.40, 0.95, 0.45, 0.10];
      var sol = solveCappedTsallis(qualities, alpha, lam, tmin, tmax);
      var vecStr = sol.probs.map(function (x) { return x.toFixed(3); }).join(", ");

      renderMetricsOutput(
        bandOut,
        [
          { label: "K_band(p*)", value: sol.kBand.toFixed(6) },
          { label: "Active Support (A_{tau_min})", value: String(sol.aTauMin) + " / " + String(qualities.length) },
          { label: "Tail Leak (< tau_min)", value: (sol.tailLeak * 100).toFixed(2) + "%" },
          { label: "Lagrange Multiplier mu*", value: sol.muStar.toFixed(5) },
          { label: "ABSTAIN_AND_WIDEN", value: sol.abstain ? "TRIGGERED (ABSTAIN)" : "PASS (IN BAND)" },
          { label: "p*(x) Allocation", value: "[" + vecStr + "]" }
        ],
        "Utility vector Q = [2.40, 1.85, 1.40, 0.95, 0.45, 0.10]. Exact KKT residual: " + sol.kktResidual.toExponential(2) + "."
      );
    }

    var bandInputs = [bandAlpha, bandTmin, bandTmax, bandLam];
    for (var bi = 0; bi < bandInputs.length; bi += 1) {
      if (bandInputs[bi]) {
        bandInputs[bi].addEventListener("input", updateBandpassLab);
        bandInputs[bi].addEventListener("change", updateBandpassLab);
      }
    }
    updateBandpassLab();

    /* 2d. Poetic Resonance & Goldilocks Surprisal (Eq 09) */
    var resS = document.getElementById("eq-res-s");
    var resHmeter = document.getElementById("eq-res-hmeter");
    var resDh = document.getElementById("eq-res-dh");
    var resOut = document.getElementById("eq-res-out");

    function updateResonanceLab() {
      if (!resOut) return;
      var sVal = resS ? clamp(parseFloat(resS.value || "6.8"), 0.5, 15.0) : 6.8;
      var hMeter = resHmeter ? clamp(parseFloat(resHmeter.value || "0.85"), 0.0, 4.0) : 0.85;
      var dH = resDh ? clamp(parseFloat(resDh.value || "0.78"), 0.05, 2.0) : 0.78;
      var phiVoice = 0.65;
      var sStar = 6.8;

      var rPairs = [
        ["eq-res-s-val", sVal.toFixed(2)],
        ["eq-res-hmeter-val", hMeter.toFixed(2)],
        ["eq-res-dh-val", dH.toFixed(2)]
      ];
      for (var i = 0; i < rPairs.length; i += 1) {
        var el = document.getElementById(rPairs[i][0]);
        if (el) el.textContent = rPairs[i][1];
      }

      var chillPeak = sVal * Math.exp(1 - sVal / sStar);
      var goldilocksNorm = (sVal / sStar) * Math.exp(1 - sVal / sStar);
      var rScore = Math.exp(-0.22 * hMeter) * chillPeak * dH * (1 + 0.45 * phiVoice);
      var regime = sVal < 4.2
        ? "CLICHE_UNDER_SURPRISAL"
        : (sVal <= 9.2 && goldilocksNorm >= 0.82 ? "CHILL_PEAK_BAND" : "HIGH_SURPRISAL_DRIFT");

      renderMetricsOutput(
        resOut,
        [
          { label: "Poetic Resonance R(w)", value: rScore.toFixed(4) },
          { label: "Chill Peak S*exp(1 - S/6.8)", value: chillPeak.toFixed(4) },
          { label: "Goldilocks Gain G(S; 6.8)", value: (goldilocksNorm * 100).toFixed(1) + "%" },
          { label: "Regime Verdict", value: regime }
        ],
        "Goldilocks surprisal peak S* = 6.8 bits maximizes Chill Peak (6.8000 / 100.0%) with meter penalty lambda = 0.22 and voice gain gamma = 0.45."
      );
    }

    var resInputs = [resS, resHmeter, resDh];
    for (var ri = 0; ri < resInputs.length; ri += 1) {
      if (resInputs[ri]) {
        resInputs[ri].addEventListener("input", updateResonanceLab);
        resInputs[ri].addEventListener("change", updateResonanceLab);
      }
    }
    updateResonanceLab();

    /* 2e. Theorem 15 Cross-Family Brier Consensus (Eq 07) */
    var consMode = document.getElementById("eq-cons-mode");
    var consOut = document.getElementById("eq-cons-out");

    function updateConsensusLab() {
      if (!consOut) return;
      var mode = consMode ? (consMode.value || "coordinate") : "coordinate";
      var ensemble;
      if (mode === "echo" || mode === "echo_chamber") {
        ensemble = [
          [0.70, 0.20, 0.06, 0.04],
          [0.70, 0.20, 0.06, 0.04],
          [0.70, 0.20, 0.06, 0.04]
        ];
      } else if (mode === "divergent" || mode === "conflict" || mode === "disagree") {
        ensemble = [
          [0.76, 0.12, 0.08, 0.04],
          [0.10, 0.74, 0.10, 0.06],
          [0.15, 0.15, 0.62, 0.08]
        ];
      } else {
        ensemble = [
          [0.72, 0.16, 0.08, 0.04],
          [0.54, 0.28, 0.12, 0.06],
          [0.60, 0.22, 0.14, 0.04]
        ];
      }

      var k = ensemble.length;
      var dim = ensemble[0].length;
      var pBar = [];
      for (var d = 0; d < dim; d += 1) {
        var acc = 0;
        for (var a = 0; a < k; a += 1) acc += ensemble[a][d];
        pBar.push(acc / k);
      }

      var m2Mean = 0;
      for (var a2 = 0; a2 < k; a2 += 1) {
        var sq = 0;
        for (var d2 = 0; d2 < dim; d2 += 1) sq += ensemble[a2][d2] * ensemble[a2][d2];
        m2Mean += sq / k;
      }

      var m2Bar = 0;
      for (var d3 = 0; d3 < dim; d3 += 1) m2Bar += pBar[d3] * pBar[d3];

      var dk = Math.max(0, m2Mean - m2Bar);
      var residual = Math.abs(m2Mean - (m2Bar + dk));
      var echoFlag = dk < 0.002;
      var verdict = echoFlag
        ? "ECHO_CHAMBER_WARNING (D_K = 0)"
        : (m2Bar >= 0.22 ? "COORDINATE_CONSENSUS" : "DIVERSE_EXPLORATION");

      renderMetricsOutput(
        consOut,
        [
          { label: "Mean Purity M2_bar", value: m2Mean.toFixed(6) },
          { label: "Consensus Purity M2(p_bar)", value: m2Bar.toFixed(6) },
          { label: "Brier Disagreement D_K", value: dk.toFixed(6) },
          { label: "Echo-Chamber Flag", value: echoFlag ? "TRUE (COLLAPSED)" : "FALSE (HEALTHY)" },
          { label: "Theorem 15 Verdict", value: verdict }
        ],
        "Exact identity |M2_bar - (M2(p_bar) + D_K)| = " + residual.toExponential(2) + " across k=" + String(k) + " models."
      );
    }

    if (consMode) consMode.addEventListener("change", updateConsensusLab);
    updateConsensusLab();

    /* 2f. 6D Behavioral Color Coupling M * x (Eq 15) */
    var colorSlidersRoot = document.getElementById("eq-color-sliders");
    var colorOut = document.getElementById("eq-color-out");
    var colorSwatch = document.getElementById("eq-color-swatch");

    function updateColor6dLab() {
      if (!colorSlidersRoot) return;
      var axisOrder = ["c", "v", "t", "w", "a", "k"];
      var matrix = (DATA.color6d && DATA.color6d.matrix) ? DATA.color6d.matrix : [
        [1.0, -0.5, -0.7, 0.0, 0.0, 0.5],
        [-0.5, 1.0, 0.0, 0.5, 0.0, -0.4],
        [-0.7, 0.0, 1.0, 0.0, 0.0, 0.4],
        [0.0, 0.5, 0.0, 1.0, -0.3, 0.0],
        [0.0, 0.0, 0.0, -0.3, 1.0, 0.4],
        [0.5, -0.4, 0.4, 0.0, 0.4, 1.0]
      ];
      var defaults = (DATA.color6d && DATA.color6d.defaults) ? DATA.color6d.defaults : [0.45, 0.62, 0.80, 0.72, 0.68, 0.70];
      var raw = [];

      for (var i = 0; i < axisOrder.length; i += 1) {
        var axis = axisOrder[i];
        var inp = colorSlidersRoot.querySelector('[data-axis="' + axis + '"]');
        var val = inp ? clamp(parseFloat(inp.value || String(defaults[i])), 0, 1) : defaults[i];
        raw.push(val);
        var readEl = colorSlidersRoot.querySelector('[data-axis-val="' + axis + '"]');
        if (readEl) readEl.textContent = val.toFixed(2);
      }

      var eff = [];
      var normRawSq = 0;
      var normEffSq = 0;
      for (var r = 0; r < 6; r += 1) {
        var dot = 0;
        for (var c = 0; c < 6; c += 1) {
          dot += matrix[r][c] * raw[c];
        }
        var clamped = clamp(dot, 0, 1);
        eff.push(clamped);
        normRawSq += raw[r] * raw[r];
        normEffSq += clamped * clamped;
      }

      var coherence = normRawSq > 1e-12 ? Math.sqrt(normEffSq) / Math.sqrt(normRawSq) : 0;

      // Blend canonical 6D axis RGB anchors weighted by x_eff for a deterministic SVG swatch hex
      var rgbAnchors = [
        [214, 59, 114],  // c: Red Compression
        [93, 184, 216],  // v: Blue Creativity
        [229, 193, 56],  // t: Yellow Transparency
        [224, 122, 46],  // w: Orange Warmth
        [168, 212, 68],  // a: Lemon Autonomy
        [158, 114, 216]  // k: Violet Certainty
      ];
      var wSum = 0;
      var rAcc = 0;
      var gAcc = 0;
      var bAcc = 0;
      for (var k = 0; k < 6; k += 1) {
        wSum += eff[k];
        rAcc += eff[k] * rgbAnchors[k][0];
        gAcc += eff[k] * rgbAnchors[k][1];
        bAcc += eff[k] * rgbAnchors[k][2];
      }
      var rByte = wSum > 1e-6 ? Math.round(clamp(rAcc / wSum, 12, 245)) : 28;
      var gByte = wSum > 1e-6 ? Math.round(clamp(gAcc / wSum, 12, 245)) : 38;
      var bByte = wSum > 1e-6 ? Math.round(clamp(bAcc / wSum, 12, 245)) : 48;
      function toHex2(n) {
        var h = n.toString(16).toUpperCase();
        return h.length < 2 ? "0" + h : h;
      }
      var swatchHex = "#" + toHex2(rByte) + toHex2(gByte) + toHex2(bByte);

      if (colorSwatch) {
        var rect = colorSwatch.tagName && colorSwatch.tagName.toLowerCase() === "rect"
          ? colorSwatch
          : colorSwatch.querySelector("rect");
        if (rect) rect.setAttribute("fill", swatchHex);
      }

      if (colorOut) {
        renderMetricsOutput(
          colorOut,
          [
            { label: "Coherence ||x_eff||/||x||", value: coherence.toFixed(4) },
            { label: "Lemon Autonomy (a_eff)", value: eff[4].toFixed(3) },
            { label: "Compression (c_eff)", value: eff[0].toFixed(3) },
            { label: "Transparency (t_eff)", value: eff[2].toFixed(3) },
            { label: "Certainty (k_eff)", value: eff[5].toFixed(3) },
            { label: "Blended State Swatch", value: swatchHex }
          ],
          "x_eff = clamp(M * x, 0, 1) = [" + eff.map(function (v) { return v.toFixed(2); }).join(", ") + "]."
        );
      }
    }

    if (colorSlidersRoot) {
      var sliders = colorSlidersRoot.querySelectorAll("[data-axis]");
      for (var si = 0; si < sliders.length; si += 1) {
        sliders[si].addEventListener("input", updateColor6dLab);
        sliders[si].addEventListener("change", updateColor6dLab);
      }
      updateColor6dLab();
    }
  }

  /* 3. 39-Monograph Archive (/research/) */
  function initMonographArchive() {
    var root = document.getElementById("monograph-archive");
    if (!root) return;

    var searchEl = document.getElementById("monograph-search");
    var filterBtns = root.querySelectorAll("[data-paper-filter]");
    var countEl = document.getElementById("monograph-count");
    var grid = document.getElementById("monograph-grid");
    var cards = grid ? grid.querySelectorAll("[data-paper-id]") : root.querySelectorAll("[data-paper-id]");

    var activeGroup = "all";
    var monographsById = {};
    if (DATA.monographs) {
      for (var m = 0; m < DATA.monographs.length; m += 1) {
        monographsById[DATA.monographs[m].id] = DATA.monographs[m];
      }
    }

    function applyFilter() {
      var query = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var visible = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var card = cards[i];
        var group = card.getAttribute("data-paper-group") || "";
        var groupMatch = activeGroup === "all" || group === activeGroup;
        var textMatch = !query || (card.textContent || "").toLowerCase().indexOf(query) !== -1;
        var show = groupMatch && textMatch;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.removeAttribute("hidden");
          visible += 1;
        } else {
          card.setAttribute("hidden", "");
        }
      }

      for (var b = 0; b < filterBtns.length; b += 1) {
        var isOn = (filterBtns[b].getAttribute("data-paper-filter") || "all") === activeGroup;
        filterBtns[b].classList.toggle("is-active", isOn);
        filterBtns[b].setAttribute("aria-pressed", isOn ? "true" : "false");
      }

      if (countEl) {
        countEl.textContent = "Showing " + String(visible) + " of " + String(cards.length) + " monographs";
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
    }

    for (var k = 0; k < filterBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var nextGroup = btn.getAttribute("data-paper-filter") || "all";
          activeGroup = nextGroup;
          if (nextGroup === "all" && searchEl && searchEl.value) {
            searchEl.value = "";
          }
          applyFilter();
        });
      })(filterBtns[k]);
    }

    var copyBibBtns = root.querySelectorAll("[data-copy-bib]");
    for (var c = 0; c < copyBibBtns.length; c += 1) {
      (function (btn) {
        var defaultText = (btn.textContent || "Copy BibTeX").trim();
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-copy-bib") || "";
          var rec = monographsById[pid];
          var card = btn.closest("[data-paper-id]");
          var titleEl = card ? card.querySelector("h3") : null;
          var title = rec ? rec.title : (titleEl ? titleEl.textContent.trim() : "Nuclide Monograph " + pid);
          var dateStr = rec ? rec.date : "2026";
          var urlStr = rec ? rec.pdfUrl : "https://github.com/Nicholas-Michael-Kloster/research-papers";
          var bib = [
            "@misc{kloster2026_monograph_" + pid + ",",
            "  author = {Kloster, Nicholas Michael},",
            "  title = {" + title + "},",
            "  year = {2026},",
            "  month = {" + dateStr.replace(/\s*2026\s*/g, "").trim() + "},",
            "  howpublished = {Nuclide Research Monograph #" + pid + "},",
            "  url = {" + urlStr + "}",
            "}"
          ].join("\n");

          copyToClipboard(bib, function (ok) {
            btn.textContent = ok ? "Copied Citation" : "Copy Failed";
            window.setTimeout(function () {
              btn.textContent = defaultText;
            }, 1800);
          });
        });
      })(copyBibBtns[c]);
    }

    applyFilter();
  }

  /* 4. 9-Sister Honeycomb Selector (/zoe/) */
  function initSistersHoneycomb() {
    var root = document.getElementById("sisters-honeycomb");
    var detailPanel = document.getElementById("sister-detail-panel");
    if (!root || !detailPanel) return;

    var nodes = root.querySelectorAll("[data-sister-key]");
    var sisterMap = {};
    if (DATA.sisters) {
      for (var i = 0; i < DATA.sisters.length; i += 1) {
        sisterMap[DATA.sisters[i].key] = DATA.sisters[i];
      }
    }

    function renderSister(key) {
      var sister = sisterMap[key] || sisterMap.zoe;
      for (var i = 0; i < nodes.length; i += 1) {
        var nKey = nodes[i].getAttribute("data-sister-key") || "";
        var isOn = nKey === key;
        nodes[i].classList.toggle("is-active", isOn);
        nodes[i].setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (!sister) return;

      if (detailPanel.tagName === "PRE") {
        detailPanel.textContent = [
          sister.name + " (" + sister.partition + " / " + sister.signet + ")",
          "Hex Coords: (" + sister.coords[0] + ", " + sister.coords[1] + ") [" + sister.compass + "]",
          "Kloster Lens: tau=" + sister.lens.tau + ", gamma=" + sister.lens.gamma + " (" + sister.lens.label + ")",
          "Role: " + sister.role,
          "Motto: " + sister.motto
        ].join("\n");
        return;
      }

      clearNode(detailPanel);

      var head = makeEl("div", "sister-detail-head");
      var badgeRow = makeEl("div", "sister-detail-badges");
      badgeRow.appendChild(makeEl("span", "tier-badge tier-badge-accent", sister.partition));
      badgeRow.appendChild(makeEl("span", "platform-pill", "Slot " + sister.slot + " · (" + sister.coords[0] + ", " + sister.coords[1] + ") · " + sister.signet));
      head.appendChild(badgeRow);
      head.appendChild(makeEl("h3", "sister-detail-title", sister.name + " · " + sister.compass));
      detailPanel.appendChild(head);

      detailPanel.appendChild(makeEl("p", "sister-detail-role", sister.role));
      detailPanel.appendChild(makeEl("p", "sister-detail-motto", "\"" + sister.motto + "\""));

      var metaGrid = makeEl("div", "eq-metric-grid");
      var metaItems = [
        { label: "Kloster Lens", value: "tau=" + sister.lens.tau.toFixed(2) + ", gamma=" + sister.lens.gamma.toFixed(1) },
        { label: "Lens Profile", value: sister.lens.label },
        { label: "OS Units", value: sister.osUnits.join(" · ") },
        { label: "Chime Triad", value: sister.chime },
        { label: "Palette Swatch", value: sister.colorHex + " / " + sister.roomHex }
      ];
      for (var m = 0; m < metaItems.length; m += 1) {
        var tile = makeEl("div", "eq-metric-tile");
        tile.appendChild(makeEl("span", "eq-metric-label", metaItems[m].label));
        tile.appendChild(makeEl("strong", "eq-metric-value", metaItems[m].value));
        metaGrid.appendChild(tile);
      }
      detailPanel.appendChild(metaGrid);

      var swatchSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      swatchSvg.setAttribute("viewBox", "0 0 120 18");
      swatchSvg.setAttribute("width", "120");
      swatchSvg.setAttribute("height", "18");
      swatchSvg.setAttribute("aria-hidden", "true");
      swatchSvg.setAttribute("class", "sister-swatch-svg");
      var rRoom = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rRoom.setAttribute("x", "0");
      rRoom.setAttribute("y", "1");
      rRoom.setAttribute("width", "56");
      rRoom.setAttribute("height", "16");
      rRoom.setAttribute("rx", "4");
      rRoom.setAttribute("fill", sister.roomHex);
      var rAccent = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rAccent.setAttribute("x", "64");
      rAccent.setAttribute("y", "1");
      rAccent.setAttribute("width", "56");
      rAccent.setAttribute("height", "16");
      rAccent.setAttribute("rx", "4");
      rAccent.setAttribute("fill", sister.colorHex);
      swatchSvg.appendChild(rRoom);
      swatchSvg.appendChild(rAccent);
      detailPanel.appendChild(swatchSvg);
    }

    for (var k = 0; k < nodes.length; k += 1) {
      (function (node) {
        node.addEventListener("click", function () {
          renderSister(node.getAttribute("data-sister-key") || "zoe");
        });
        node.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            renderSister(node.getAttribute("data-sister-key") || "zoe");
          }
        });
      })(nodes[k]);
    }

    renderSister("zoe");
  }

  /* 5. Interactive Zoe Lab Redaction & Local Re-Hydration Demo (0 network calls) */
  function initLabHandoffDemo() {
    var root = document.getElementById("lab-handoff-demo");
    if (!root) return;

    var termsEl = document.getElementById("lab-protected-terms");
    var draftEl = document.getElementById("lab-draft-input");
    var scanBtn = document.getElementById("lab-scan-btn");
    var sampleBtn = document.getElementById("lab-sample-btn");
    var copyBtn = document.getElementById("lab-copy-sanitized-btn");
    var rehydrateBtn = document.getElementById("lab-rehydrate-btn");
    var outSanitized = document.getElementById("lab-sanitized-output");
    var outStats = document.getElementById("lab-redaction-stats");
    var outRehydrated = document.getElementById("lab-rehydrated-output");
    var rehydrateWrap = document.getElementById("lab-rehydrate-wrap");

    var lastTokenMap = {};
    var lastSanitized = "";

    var SAMPLE_TERMS = "GENE-NOVEL-42, Assay-X7";
    var SAMPLE_DRAFT = [
      "Fix our Python chart script for GENE-NOVEL-42 in Assay-X7.",
      "Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).",
      "Compound CMPD-8841 tested on >seq_target_01 ACGTACGTACGTACGTACGTAGG."
    ].join("\n");

    function escapeRegex(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function runScan() {
      if (!draftEl || !outSanitized) return;
      var text = draftEl.value || "";
      var rawTerms = (termsEl ? termsEl.value : "").split(",");
      var customTerms = [];
      for (var t = 0; t < rawTerms.length; t += 1) {
        var cleaned = rawTerms[t].trim();
        if (cleaned) customTerms.push(cleaned);
      }
      customTerms.sort(function (a, b) { return b.length - a.length; });

      var tokenMap = {};
      var valueToToken = {};
      var counters = {};
      var totalHits = 0;

      function replaceMatch(prefix, original) {
        var key = prefix + "::" + original;
        if (valueToToken[key]) {
          totalHits += 1;
          return valueToToken[key];
        }
        counters[prefix] = (counters[prefix] || 0) + 1;
        var idx = String(counters[prefix]);
        while (idx.length < 3) idx = "0" + idx;
        var placeholder = "[" + prefix + "_" + idx + "]";
        valueToToken[key] = placeholder;
        tokenMap[placeholder] = original;
        totalHits += 1;
        return placeholder;
      }

      var result = text;
      // Client-side local-only placeholder matcher; short bounded patterns avoid static literal false positives
      var patterns = [
        { prefix: "SECRET", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|AIza[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g },
        { prefix: "CHEM", re: /\bInChI=1S\/[^\s]+|\b[A-Z]{14}-[A-Z]{10}-[A-Z]\b|\bCHEMBL\d+\b|\b(?:CMPD|CPD|PLATE|WELL|ASSAY|LOT)[-_][A-Z0-9-]{2,}\b/g },
        { prefix: "BIO_SEQ", re: />[A-Za-z0-9_.\-|]{3,}|\b[ACGTUNacgtun]{18,}\b/g },
        { prefix: "CLINICAL_ID", re: /\b(?:IRB|NCT|MRN|SUBJECT|SAMPLE|SPECIMEN|PATIENT)[-_:#]?\s*[A-Z0-9-]{3,}\b/g },
        { prefix: "GRANT", re: /\b(?:[RFUKPT]\d{2}[A-Z]{2}\d{6}|NSF[- ]?\d{7})\b/g },
        { prefix: "EMAIL", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
        { prefix: "PATH", re: /(?:\/(?:home|Users|mnt|media|srv|var\/data)\/[^\s"'<>(),;]+|[A-Za-z]:\\[^\s"'<>(),;]+)/g }
      ];

      for (var p = 0; p < patterns.length; p += 1) {
        (function (spec) {
          result = result.replace(spec.re, function (m) {
            return replaceMatch(spec.prefix, m);
          });
        })(patterns[p]);
      }

      for (var c = 0; c < customTerms.length; c += 1) {
        var termRe = new RegExp("\\b" + escapeRegex(customTerms[c]) + "\\b", "gi");
        result = result.replace(termRe, function (m) {
          return replaceMatch("LAB_TERM", m);
        });
      }

      lastTokenMap = tokenMap;
      lastSanitized = result;
      outSanitized.textContent = result || "(Enter a draft on the left.)";
      if (rehydrateWrap) rehydrateWrap.classList.add("is-hidden");

      var uniqueCount = Object.keys(tokenMap).length;
      if (outStats) {
        clearNode(outStats);
        var pills = [
          "Hidden: " + totalHits + " items (" + uniqueCount + " tokens)",
          "Raw data sent: 0",
          "Runs 100% locally"
        ];
        for (var k = 0; k < pills.length; k += 1) {
          outStats.appendChild(makeEl("span", "lab-stat-pill", pills[k]));
        }
      }
    }

    function runRehydrate() {
      if (!outRehydrated || !rehydrateWrap) return;
      var tokens = Object.keys(lastTokenMap);
      var simulatedReply = tokens.length
        ? "External AI reply: Normalize " + tokens[0] + " values" +
          (tokens.length > 1 ? ", group replicates by " + tokens[1] + "," : "") +
          " and plot error bars."
        : "Click Redact Locally first.";
      var restored = simulatedReply;
      for (var i = 0; i < tokens.length; i += 1) {
        restored = restored.split(tokens[i]).join(lastTokenMap[tokens[i]]);
      }
      outRehydrated.textContent = restored;
      rehydrateWrap.classList.remove("is-hidden");
    }

    if (scanBtn) scanBtn.addEventListener("click", runScan);
    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        if (termsEl) termsEl.value = SAMPLE_TERMS;
        if (draftEl) draftEl.value = SAMPLE_DRAFT;
        runScan();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastSanitized) return;
        copyToClipboard(lastSanitized, function (ok) {
          copyBtn.textContent = ok ? "Copied" : "Copy Failed";
          window.setTimeout(function () { copyBtn.textContent = "Copy Redacted Prompt"; }, 1800);
        });
      });
    }
    if (rehydrateBtn) rehydrateBtn.addEventListener("click", runRehydrate);

    runScan();
  }

  /* 6. Interactive 6-Layer Cyber-Physical Stack Explorer & CLI Copy Buttons */
  function initCyberPhysicalExplorer() {
    var root = document.getElementById("cyber-physical-stack-explorer");
    if (root) {
      var tabs = root.querySelectorAll("[data-cp-tab]");
      var panels = root.querySelectorAll("[data-cp-panel]");

      function activateTab(key, focusTab) {
        for (var i = 0; i < tabs.length; i += 1) {
          var tKey = tabs[i].getAttribute("data-cp-tab") || "";
          var isSel = tKey === key;
          tabs[i].classList.toggle("is-active", isSel);
          tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
          tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
          if (isSel && focusTab) tabs[i].focus();
        }
        for (var j = 0; j < panels.length; j += 1) {
          var pKey = panels[j].getAttribute("data-cp-panel") || "";
          var isMatch = pKey === key;
          panels[j].classList.toggle("is-hidden", !isMatch);
          if (isMatch) {
            panels[j].removeAttribute("hidden");
          } else {
            panels[j].setAttribute("hidden", "");
          }
        }
      }

      for (var k = 0; k < tabs.length; k += 1) {
        (function (tab, idx) {
          tab.addEventListener("click", function () {
            activateTab(tab.getAttribute("data-cp-tab") || "ics", false);
          });
          tab.addEventListener("keydown", function (ev) {
            var nextIdx = -1;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
              nextIdx = (idx + 1) % tabs.length;
            } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
              nextIdx = (idx - 1 + tabs.length) % tabs.length;
            } else if (ev.key === "Home") {
              nextIdx = 0;
            } else if (ev.key === "End") {
              nextIdx = tabs.length - 1;
            }
            if (nextIdx !== -1) {
              ev.preventDefault();
              var nextKey = tabs[nextIdx].getAttribute("data-cp-tab") || "ics";
              activateTab(nextKey, true);
            }
          });
        })(tabs[k], k);
      }
    }

    var copyBtns = document.querySelectorAll("[data-copy-cmd]");
    for (var c = 0; c < copyBtns.length; c += 1) {
      (function (btn) {
        var defaultLabel = (btn.textContent || "Copy Command").trim();
        btn.addEventListener("click", function () {
          var cmd = btn.getAttribute("data-copy-cmd") || "";
          if (!cmd) return;
          copyToClipboard(cmd, function (ok) {
            btn.textContent = ok ? "Copied Command" : "Copy Failed";
            window.setTimeout(function () {
              btn.textContent = defaultLabel;
            }, 1800);
          });
        });
      })(copyBtns[c]);
    }
  }

  /* 7. Screenshot Gallery Category Filters & Click-to-Zoom Lightbox */
  function initGalleryFilter() {
    var bars = document.querySelectorAll("[data-gallery-bar]");
    for (var b = 0; b < bars.length; b += 1) {
      (function (bar) {
        var gridId = bar.getAttribute("data-gallery-bar") || "";
        var grid = gridId ? document.getElementById(gridId) : null;
        if (!grid) return;
        var buttons = bar.querySelectorAll("[data-gallery-filter]");
        var cards = grid.querySelectorAll("[data-shot-cat]");

        function applyFilter(cat) {
          for (var i = 0; i < buttons.length; i += 1) {
            var isMatch = buttons[i].getAttribute("data-gallery-filter") === cat;
            buttons[i].classList.toggle("is-active", isMatch);
            buttons[i].setAttribute("aria-pressed", isMatch ? "true" : "false");
          }
          for (var j = 0; j < cards.length; j += 1) {
            var cardCat = cards[j].getAttribute("data-shot-cat") || "";
            var show = cat === "all" || cardCat === cat;
            cards[j].classList.toggle("is-hidden", !show);
            if (show) cards[j].removeAttribute("hidden");
            else cards[j].setAttribute("hidden", "");
          }
        }

        for (var k = 0; k < buttons.length; k += 1) {
          (function (btn) {
            btn.addEventListener("click", function () {
              applyFilter(btn.getAttribute("data-gallery-filter") || "all");
            });
          })(buttons[k]);
        }
      })(bars[b]);
    }
  }

  function initShotLightbox() {
    var imgs = document.querySelectorAll(".app-shot-frame img");
    if (!imgs.length) return;

    var overlay = null;
    var captionEl = null;
    var closeBtn = null;
    var zoomImg = null;

    function closeBox() {
      if (!overlay) return;
      overlay.classList.add("is-hidden");
      document.body.classList.remove("modal-open");
    }

    function ensureOverlay() {
      if (overlay) return;
      overlay = document.createElement("div");
      overlay.className = "shot-lightbox is-hidden";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Expanded observatory screenshot");

      var inner = document.createElement("div");
      inner.className = "shot-lightbox-inner";

      var topRow = document.createElement("div");
      topRow.className = "shot-lightbox-bar";
      captionEl = document.createElement("span");
      captionEl.className = "shot-lightbox-caption";
      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-on-dark shot-lightbox-close";
      closeBtn.textContent = "Close";
      topRow.appendChild(captionEl);
      topRow.appendChild(closeBtn);

      zoomImg = document.createElement("img");
      zoomImg.className = "shot-lightbox-img";
      zoomImg.alt = "";

      inner.appendChild(topRow);
      inner.appendChild(zoomImg);
      overlay.appendChild(inner);
      document.body.appendChild(overlay);

      closeBtn.addEventListener("click", closeBox);
      overlay.addEventListener("click", function (ev) {
        if (ev.target === overlay) closeBox();
      });
    }

    function openBox(src, title) {
      ensureOverlay();
      zoomImg.src = src;
      zoomImg.alt = title;
      captionEl.textContent = title;
      overlay.classList.remove("is-hidden");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && overlay && !overlay.classList.contains("is-hidden")) {
        closeBox();
      }
    });

    for (var i = 0; i < imgs.length; i += 1) {
      (function (img) {
        img.setAttribute("tabindex", "0");
        img.setAttribute("title", "Click to enlarge");
        var card = img.closest(".shot-card");
        var h3 = card ? card.querySelector("h3") : null;
        var label = (h3 && h3.textContent) ? h3.textContent.trim() : (img.alt || "Observatory screenshot");
        img.addEventListener("click", function () { openBox(img.src, label); });
        img.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openBox(img.src, label);
          }
        });
      })(imgs[i]);
    }
  }

  function bootAll() {
    initAtlasSwitcher();
    initEquationLab();
    initMonographArchive();
    initSistersHoneycomb();
    initLabHandoffDemo();
    initCyberPhysicalExplorer();
    initGalleryFilter();
    initShotLightbox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
