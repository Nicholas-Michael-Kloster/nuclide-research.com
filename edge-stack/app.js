(function () {
  "use strict";

  const E = window.ZoeEngine;
  const P = window.ZoePresets;

  const state = Object.assign({}, P.PRESETS.subj07, {
    safetyGateEnabled: true,
    probeTau: 0.70,
    viewMode: "workbench",
    theme: "dark",
    apbfTab: "p",
    importedSeries: null
  });

  const ringBuffer = new E.SlidingRingBuffer(E.normalizePType(state.activeDomain));

  function getPalette() {
    const cs = getComputedStyle(document.body || document.documentElement);
    const val = (name, fallback) => {
      const v = cs.getPropertyValue(name);
      return v ? v.trim() : fallback;
    };
    return {
      bg: val("--canvas-bg", "#050709"),
      grid: val("--canvas-grid", "#1B232E"),
      axisText: val("--canvas-axis-text", "#C5C0B2"),
      barLine: val("--canvas-bar-line", "#687382"),
      barText: val("--canvas-bar-text", "#C5C0B2"),
      probe: val("--canvas-probe", "#ECE8DC"),
      probeStroke: val("--canvas-probe-stroke", "#090B0E"),
      kernelFill: val("--canvas-kernel-fill", "rgba(114, 199, 227, 0.16)"),
      trackBg: val("--canvas-track-bg", "#181F28"),
      valueText: val("--canvas-value-text", "#ECE8DC"),
      knee: val("--color-knee", "#72C7E3"),
      ankle: val("--color-ankle", "#E89958"),
      arm: val("--color-arm", "#34D399"),
      wc: val("--color-wc", "#F0BC5E"),
      coupled: val("--color-coupled", "#A78BFA"),
      green: val("--status-green-text", "#6EE7B7"),
      yellow: val("--status-yellow-text", "#FDE047"),
      red: val("--status-red-text", "#FCA586")
    };
  }

  function setupCanvas(canvas) {
    if (!canvas || !canvas.parentElement) {
      return { ctx: null, w: 0, h: 0, hidden: true };
    }
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    const cssW = parent.clientWidth || Math.floor(rect.width) || 0;
    const cssH = parent.clientHeight || Math.floor(rect.height) || 0;
    if (cssW <= 0 || cssH <= 0) {
      return { ctx: null, w: 0, h: 0, hidden: true };
    }
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(200, cssW);
    const h = Math.max(160, cssH);
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return { ctx: null, w: 0, h: 0, hidden: true };
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, hidden: false };
  }

  function drawBodyCurves(seriesList, activeKernel, pal) {
    const canvas = document.getElementById("canvasBodyCurves");
    const { ctx, w, h, hidden } = setupCanvas(canvas);
    if (!ctx || hidden) return;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { left: 44, right: 16, top: 28, bottom: 34 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;
    const xOf = (t) => pad.left + t * pw;
    const yOf = (v) => pad.top + (1.0 - v) * ph;

    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillStyle = pal.axisText;
    for (let g = 0; g <= 5; g++) {
      const v = g / 5;
      ctx.beginPath();
      ctx.moveTo(pad.left, yOf(v));
      ctx.lineTo(pad.left + pw, yOf(v));
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(v.toFixed(1), pad.left - 6, yOf(v));

      ctx.beginPath();
      ctx.moveTo(xOf(v), pad.top);
      ctx.lineTo(xOf(v), pad.top + ph);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(v.toFixed(1), xOf(v), pad.top + ph + 7);
    }

    // Lens density profile from pre-computed lookup
    const densityArr = (activeKernel && activeKernel.density) ? activeKernel.density : [0.25, 0.5, 0.9, 1.0];
    let maxP = 0.001;
    for (let i = 0; i < densityArr.length; i++) {
      if (densityArr[i] > maxP) maxP = densityArr[i];
    }
    const pts = [];
    for (let i = 0; i < densityArr.length; i++) {
      const t = densityArr.length > 1 ? i / (densityArr.length - 1) : 0;
      pts.push({ t, d: densityArr[i] });
    }
    ctx.beginPath();
    ctx.moveTo(xOf(0), yOf(0));
    for (let i = 0; i < pts.length; i++) {
      ctx.lineTo(xOf(pts[i].t), yOf((pts[i].d / maxP) * 0.88));
    }
    ctx.lineTo(xOf(1), yOf(0));
    ctx.closePath();
    ctx.fillStyle = pal.kernelFill;
    ctx.fill();

    // Threshold markers 0.50, 0.70, 0.85 placed cleanly in top margin band above plot
    const veryCompact = pw < 330;
    const midCompact = pw < 440;
    const bars = [
      { t: 0.50, lbl: veryCompact ? ".50" : midCompact ? ".50 OK" : "0.50 OK", align: "center" },
      { t: 0.70, lbl: veryCompact ? ".70" : midCompact ? ".70 Good" : "0.70 Good", align: "center" },
      { t: 0.85, lbl: veryCompact ? ".85" : midCompact ? ".85 High" : "0.85 High", align: veryCompact ? "left" : "center" }
    ];
    ctx.font = (veryCompact ? "10px" : "10.5px") + " ui-monospace, monospace";
    for (let i = 0; i < bars.length; i++) {
      const bar = bars[i];
      const bx = xOf(bar.t);
      ctx.strokeStyle = pal.barLine;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(bx, pad.top);
      ctx.lineTo(bx, pad.top + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = pal.barText;
      ctx.textAlign = bar.align;
      ctx.textBaseline = "bottom";
      const labelX = bar.align === "left" ? bx + 2 : bx;
      ctx.fillText(bar.lbl, labelX, pad.top - 6);
    }

    // Step curves across quality bars (draw inactive modalities first, active modality on top)
    const orderedSeries = seriesList
      .slice()
      .sort((a, b) => (a.isActive === b.isActive ? 0 : a.isActive ? 1 : -1));

    for (let sIdx = 0; sIdx < orderedSeries.length; sIdx++) {
      const s = orderedSeries[sIdx];
      const sorted = s.ps.slice().sort((a, b) => a - b);
      const n = sorted.length;
      if (n === 0) continue;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width || 2.2;
      ctx.beginPath();
      let idx = 0;
      while (idx < n && sorted[idx] <= 0) idx++;
      let frac = (n - idx) / n;
      ctx.moveTo(xOf(0), yOf(frac));
      let prev = 0;
      while (idx < n) {
        const nxt = sorted[idx];
        ctx.lineTo(xOf(nxt), yOf(frac));
        while (idx < n && sorted[idx] <= nxt) idx++;
        frac = (n - idx) / n;
        ctx.lineTo(xOf(nxt), yOf(frac));
        prev = nxt;
      }
      if (prev < 1) ctx.lineTo(xOf(1), yOf(0));
      ctx.stroke();
    }

    // Probe line bar
    const px = xOf(state.probeTau);
    ctx.strokeStyle = pal.probe;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(px, pad.top);
    ctx.lineTo(px, pad.top + ph);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let sIdx = 0; sIdx < orderedSeries.length; sIdx++) {
      const s = orderedSeries[sIdx];
      if (s.ps.length === 0) continue;
      const f = s.ps.filter((v) => v > state.probeTau).length / s.ps.length;
      ctx.beginPath();
      ctx.arc(px, yOf(f), s.isActive ? 5.2 : 4.2, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
      ctx.strokeStyle = pal.probeStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function drawDomainComponents(components, pal) {
    const canvas = document.getElementById("canvasDomainComponents");
    const { ctx, w, h, hidden } = setupCanvas(canvas);
    if (!ctx || hidden) return;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    if (!components || components.length === 0) return;

    const compact = w < 315;
    const pad = { left: compact ? 116 : 132, right: 40, top: 18, bottom: 12 };
    const pw = Math.max(40, w - pad.left - pad.right);
    const rowH = (h - pad.top - pad.bottom) / components.length;

    // 0.70 Good reference guide across horizontal component tracks
    const x70 = pad.left + 0.70 * pw;
    ctx.strokeStyle = pal.barLine;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(x70, pad.top - 2);
    ctx.lineTo(x70, h - pad.bottom + 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = "9.5px ui-monospace, monospace";
    ctx.fillStyle = pal.barText;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("0.70", x70, pad.top - 4);

    ctx.font = (compact ? "10px" : "11px") + " ui-monospace, monospace";
    for (let idx = 0; idx < components.length; idx++) {
      const c = components[idx];
      const cy = pad.top + (idx + 0.5) * rowH;
      const barW = Math.max(2, E.clamp01(c.val) * pw);

      ctx.fillStyle = pal.trackBg;
      ctx.fillRect(pad.left, cy - 8, pw, 16);

      ctx.fillStyle = c.val >= 0.70 ? pal.green : c.val >= 0.45 ? pal.yellow : pal.red;
      ctx.fillRect(pad.left, cy - 8, barW, 16);

      ctx.fillStyle = pal.axisText;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(c.label, pad.left - 7, cy);

      ctx.fillStyle = pal.valueText;
      ctx.textAlign = "left";
      ctx.fillText(c.val.toFixed(2), pad.left + pw + 6, cy);
    }
  }

  function drawDeviceSpectrum(cards, activeDomainKey, pal) {
    const canvas = document.getElementById("canvasDeviceBars");
    const { ctx, w, h, hidden } = setupCanvas(canvas);
    if (!ctx || hidden) return;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { left: 36, right: 12, top: 26, bottom: 32 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;
    const yOf = (v) => pad.top + (1.0 - v) * ph;

    // Inline mini-legend for 3 grouped bars
    const legendItems = [
      { lbl: "Good", col: pal.knee },
      { lbl: "High", col: pal.coupled },
      { lbl: "Mastery", col: pal.arm }
    ];
    ctx.font = "10px ui-monospace, monospace";
    let lx = pad.left + pw;
    for (let li = legendItems.length - 1; li >= 0; li--) {
      const item = legendItems[li];
      ctx.fillStyle = pal.axisText;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(item.lbl, lx, 11);
      const tw = ctx.measureText(item.lbl).width;
      ctx.fillStyle = item.col;
      ctx.fillRect(lx - tw - 11, 7, 8, 8);
      lx -= tw + 18;
    }

    ctx.strokeStyle = pal.grid;
    const shortLabels = {
      knee_gait: "Knee",
      ankle_gait: "Ankle",
      arm_reach: "Arm",
      wc_drive: "WChair",
      task_walk_carry_place: "ADL"
    };
    const gw = pw / cards.length;
    const bw = Math.max(5, Math.min(14, gw * 0.22));
    ctx.font = (gw < 62 ? "9.5px" : "10.5px") + " ui-monospace, monospace";
    ctx.fillStyle = pal.axisText;
    for (let g = 0; g <= 4; g++) {
      const v = g / 4;
      ctx.beginPath();
      ctx.moveTo(pad.left, yOf(v));
      ctx.lineTo(pad.left + pw, yOf(v));
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(v.toFixed(2), pad.left - 5, yOf(v));
    }

    // 0.65 Conjunctive Gate Coverage Line
    ctx.strokeStyle = pal.barLine;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pad.left, yOf(0.65));
    ctx.lineTo(pad.left + pw, yOf(0.65));
    ctx.stroke();
    ctx.setLineDash([]);

    for (let idx = 0; idx < cards.length; idx++) {
      const c = cards[idx];
      const cx = pad.left + (idx + 0.5) * gw;
      if (c.key === activeDomainKey) {
        ctx.fillStyle = pal.kernelFill;
        ctx.fillRect(pad.left + idx * gw + 2, pad.top, gw - 4, ph);
      }
      const series = [
        { val: c.a70, col: pal.knee },
        { val: c.a85, col: pal.coupled },
        { val: c.mastery_index, col: pal.arm }
      ];
      const groupW = 3 * bw + 4;
      for (let j = 0; j < series.length; j++) {
        const s = series[j];
        const bh = Math.max(1, s.val * ph);
        const x = cx - groupW / 2 + j * (bw + 2);
        ctx.fillStyle = s.col;
        ctx.fillRect(x, pad.top + ph - bh, bw, bh);
      }

      ctx.fillStyle = c.key === activeDomainKey ? pal.valueText : pal.axisText;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(shortLabels[c.key] || c.shortName, cx, pad.top + ph + 8);
    }
  }

  function drawGreenDial(greenPct, activeStat, domainMeta, pal) {
    const canvas = document.getElementById("canvasGreenDial");
    const { ctx, w, h, hidden } = setupCanvas(canvas);
    if (!ctx || hidden) return;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = Math.round(h * 0.49);
    const radius = Math.max(54, Math.min(78, Math.min(w * 0.28, h * 0.31)));
    const startAngle = Math.PI * 0.80;
    const totalSweep = Math.PI * 1.40;
    const endAngle = startAngle + totalSweep;

    ctx.lineCap = "round";
    ctx.lineWidth = 15;
    ctx.strokeStyle = pal.trackBg;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.stroke();

    const frac = E.clamp01(greenPct / 100.0);
    const activeColor = greenPct >= 65 ? pal.green : greenPct >= 40 ? pal.yellow : pal.red;
    if (frac > 0.005) {
      ctx.strokeStyle = activeColor;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, startAngle, startAngle + totalSweep * frac);
      ctx.stroke();
    }

    // Outer threshold ticks at 40% (review) and 65% (advancement target)
    const thresholds = [
      { f: 0.40, lbl: "40%" },
      { f: 0.65, lbl: "65% Goal" }
    ];
    ctx.lineCap = "butt";
    ctx.lineWidth = 2;
    ctx.font = "9.5px ui-monospace, monospace";
    for (let i = 0; i < thresholds.length; i++) {
      const th = thresholds[i];
      const ang = startAngle + totalSweep * th.f;
      const rIn = radius + 9;
      const rOut = radius + 15;
      ctx.strokeStyle = pal.barLine;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx.stroke();

      const rLbl = radius + 24;
      const lx = cx + Math.cos(ang) * rLbl;
      const ly = cy + Math.sin(ang) * rLbl;
      ctx.fillStyle = pal.barText;
      ctx.textAlign = Math.cos(ang) > 0.15 ? "left" : Math.cos(ang) < -0.15 ? "right" : "center";
      ctx.textBaseline = "middle";
      if (w >= 290 || th.f === 0.65) {
        ctx.fillText(w < 320 && th.f === 0.65 ? "65%" : th.lbl, lx, ly);
      }
    }

    // Centered percentage & compact status tag strictly inside the open inner chord
    ctx.fillStyle = pal.valueText;
    ctx.font = "bold 28px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(Math.round(greenPct) + "%", cx, cy - 6);

    const statusTag =
      greenPct >= 65 ? "TARGET >= 65% MET" : greenPct >= 40 ? "CONSOLIDATING" : "PAUSE & REVIEW";
    ctx.fillStyle = activeColor;
    ctx.font = "bold 10px ui-monospace, monospace";
    ctx.fillText(statusTag, cx, cy + 17);

    // Captions placed cleanly below the lower arc endpoints (zero stroke overlap)
    const modTitle = (domainMeta ? domainMeta.shortLabel : "Active") + " Good Cycles (> 0.70)";
    ctx.fillStyle = pal.valueText;
    ctx.font = "600 11.5px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(modTitle, cx, h - 27);

    if (activeStat) {
      const subLine =
        "High (> 0.85): " +
        Math.round(activeStat.a85 * 100) +
        "%  |  Mastery: " +
        activeStat.mastery_index.toFixed(3);
      ctx.fillStyle = pal.axisText;
      ctx.font = "10.5px ui-monospace, monospace";
      ctx.fillText(subLine, cx, h - 11);
    }
  }

  function setLevelClass(el, level) {
    el.classList.remove("level-green", "level-yellow", "level-red");
    if (level === E.AdvisoryLevel.RED) {
      el.classList.add("level-red");
    } else if (level === E.AdvisoryLevel.YELLOW) {
      el.classList.add("level-yellow");
    } else {
      el.classList.add("level-green");
    }
  }

  function setRuleBadge(elId, label, active, styleClass, activeText) {
    const el = document.getElementById(elId);
    el.classList.remove("rule-alert", "rule-warn", "rule-pass");
    const stateText = active ? activeText : "OFF";
    if (active && styleClass) {
      el.classList.add(styleClass);
    }
    const labelSpan = document.createElement("span");
    labelSpan.textContent = String(label);
    const stateSpan = document.createElement("span");
    stateSpan.textContent = String(stateText);
    el.replaceChildren(labelSpan, stateSpan);
  }

  function computeFullModel() {
    const phaseCode = E.normalizePhase(state.phase);
    const snap = E.buildScenarioSnapshot(state, P);
    const series = snap.series;
    const masteryMap = snap.mastery || {};

    const stats = {
      knee_gait: E.summarizeSlice(series.knee_gait, phaseCode, masteryMap.knee_gait),
      ankle_gait: E.summarizeSlice(series.ankle_gait, phaseCode, masteryMap.ankle_gait),
      arm_reach: E.summarizeSlice(series.arm_reach, phaseCode, masteryMap.arm_reach),
      wc_drive: E.summarizeSlice(series.wc_drive, phaseCode, masteryMap.wc_drive),
      task_walk_carry_place: E.summarizeSlice(series.task_walk_carry_place, phaseCode, masteryMap.task_walk_carry_place)
    };

    const epBundle = {
      phaseCode,
      evals: snap.evals
    };

    const activeStat = stats[state.activeDomain] || stats.arm_reach;
    const activeEval = epBundle.evals[state.activeDomain] || epBundle.evals.arm_reach;

    const currentInstabilityCount =
      state.activeDomain === "knee_gait" && state.kneeStumble
        ? 2
        : state.activeDomain === "ankle_gait" && state.ankleDropFoot
        ? 2
        : state.activeDomain === "wc_drive" && state.wcCollisions > 0
        ? 2
        : state.activeDomain === "arm_reach" && state.abortEvent
        ? 1
        : 0;

    const currentAborts =
      (state.activeDomain === "arm_reach" && state.abortEvent) ||
      (state.activeDomain === "wc_drive" && state.wcCollisions > 0)
        ? 1
        : 0;

    const currentSessionSummary = {
      rehab_phase: phaseCode,
      n_valid: activeStat.n_valid,
      a50: activeStat.a50,
      a70: activeStat.a70,
      a85: activeStat.a85,
      mean_pain: state.pain,
      aborts: currentAborts,
      instability_count: currentInstabilityCount
    };

    const sessions = (state.priorSessions || []).concat([currentSessionSummary]);
    const activePType = E.normalizePType(state.activeDomain);
    const rules = E.evaluateRules(activePType, state.daysWithoutInstability, sessions);

    return {
      epBundle,
      series,
      stats,
      activeStat,
      activeEval,
      activePType,
      phaseCode,
      sessions,
      rules
    };
  }

  function renderAll() {
    const pal = getPalette();
    const model = computeFullModel();
    const activeKernel = E.getPhaseLensProfile(model.phaseCode, P);

    // Top KPIs
    const domainMeta = P.DOMAIN_TABS.find((d) => d.key === state.activeDomain) || P.DOMAIN_TABS[2];
    document.getElementById("kpiEpisodeDomain").textContent = "Active Episode " + domainMeta.badge + "(x)";
    document.getElementById("kpiEpisodeP").textContent = model.activeEval.p.toFixed(3);
    const linearVal =
      typeof model.activeEval.linear_p === "number"
        ? model.activeEval.linear_p
        : model.activeEval.p;
    document.getElementById("kpiLinearHint").textContent = "pre-gate: " + linearVal.toFixed(3);

    const gateVal = typeof model.activeEval.gate === "number" ? model.activeEval.gate : 1.0;
    const gatePill = document.getElementById("gateStatusPill");
    gatePill.textContent = "GATE " + gateVal.toFixed(2);
    setLevelClass(
      gatePill,
      gateVal >= 0.95 ? E.AdvisoryLevel.GREEN : gateVal > 0.0 ? E.AdvisoryLevel.YELLOW : E.AdvisoryLevel.RED
    );

    document.getElementById("kpiMStar").textContent = state.mStar.toFixed(2);
    const effortIdx = model.activeEval.components.findIndex((c) => c.label.indexOf("Effort") >= 0);
    const matchVal =
      effortIdx >= 0
        ? model.activeEval.components[effortIdx].val
        : model.activeEval.components.length > 0
        ? model.activeEval.components[0].val
        : 1.0;
    document.getElementById("kpiEffortMatch").textContent = Math.round(matchVal * 100) + "%";

    document.getElementById("kpiActiveSessionTitle").textContent = domainMeta.shortLabel + " Session";
    document.getElementById("armKernelBadge").textContent = activeKernel.label;
    document.getElementById("kpiActiveKphi").textContent = model.activeStat.mastery_index.toFixed(3);
    const a50HintEl = document.getElementById("kpiActiveA50Hint");
    if (a50HintEl) a50HintEl.textContent = Math.round(model.activeStat.a50 * 100) + "%";
    document.getElementById("kpiActiveA70").textContent = Math.round(model.activeStat.a70 * 100) + "%";
    document.getElementById("kpiActiveA85").textContent = Math.round(model.activeStat.a85 * 100) + "%";

    const coupledStat = model.stats.task_walk_carry_place;
    const coupledModeLabel = state.couplingProfile === "strict" ? "Strict Link" : "Weakest-Link";
    document.getElementById("coupledLambdaBadge").textContent = coupledModeLabel;
    const panelCoupledPill = document.getElementById("panelCoupledModePill");
    if (panelCoupledPill) panelCoupledPill.textContent = coupledModeLabel;
    document.getElementById("kpiCoupledKphi").textContent = coupledStat.mastery_index.toFixed(3);
    document.getElementById("kpiCoupledA70").textContent = Math.round(coupledStat.a70 * 100) + "%";

    const limbMeans = [
      { key: "knee_gait", name: "Knee", full: "KneeExo_V5", cls: "domain-text-knee", stat: model.stats.knee_gait, v: model.stats.knee_gait.mean_p },
      { key: "ankle_gait", name: "Ankle", full: "AnkleExo_A1", cls: "domain-text-ankle", stat: model.stats.ankle_gait, v: model.stats.ankle_gait.mean_p },
      { key: "arm_reach", name: "Arm", full: "ArmRobot_R1", cls: "domain-text-arm", stat: model.stats.arm_reach, v: model.stats.arm_reach.mean_p }
    ].sort((a, b) => a.v - b.v);
    const weakestLimbKey = limbMeans[0].key;
    document.getElementById("kpiWeakestLimb").textContent = limbMeans[0].name;

    // Coupled Walk + Carry Weakest-Link Limb Cards (Domain 4 Panel)
    const coupledLimbGrid = document.getElementById("coupledLimbGrid");
    if (coupledLimbGrid) {
      const limbOrder = ["knee_gait", "ankle_gait", "arm_reach"];
      const limbCards = limbOrder.map((lk) => {
        const info = limbMeans.find((x) => x.key === lk);
        const isWeakest = lk === weakestLimbKey;
        const cardEl = document.createElement("div");
        cardEl.className = "coupled-limb-card" + (isWeakest ? " is-weakest" : "");

        const topRow = document.createElement("div");
        topRow.className = "coupled-limb-top";
        const nameSpan = document.createElement("span");
        nameSpan.className = info.cls;
        nameSpan.textContent = info.full;
        const statusPill = document.createElement("span");
        statusPill.className = "pill mono " + (isWeakest ? "level-yellow" : info.stat.a70 >= 0.65 ? "level-green" : "");
        statusPill.textContent = isWeakest ? "WEAKEST" : info.stat.a70 >= 0.65 ? "READY" : "HOLD";
        topRow.appendChild(nameSpan);
        topRow.appendChild(statusPill);

        const metricRow = document.createElement("div");
        metricRow.className = "coupled-limb-metrics mono";
        const meanSpan = document.createElement("span");
        meanSpan.textContent = "Mean p ";
        const meanStrong = document.createElement("strong");
        meanStrong.textContent = info.stat.mean_p.toFixed(3);
        meanSpan.appendChild(meanStrong);
        const goodSpan = document.createElement("span");
        goodSpan.textContent = "Good " + Math.round(info.stat.a70 * 100) + "%";
        metricRow.appendChild(meanSpan);
        metricRow.appendChild(goodSpan);

        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "btn coupled-jump-btn";
        jumpBtn.textContent = "Tune " + info.name + " Parameters";
        jumpBtn.addEventListener("click", () => {
          state.activeDomain = lk;
          ringBuffer.reset(E.normalizePType(lk));
          syncUiControlsFromState();
          renderAll();
        });

        cardEl.appendChild(topRow);
        cardEl.appendChild(metricRow);
        cardEl.appendChild(jumpBtn);
        return cardEl;
      });
      coupledLimbGrid.replaceChildren(...limbCards);
    }

    const coupledReadinessEl = document.getElementById("coupledReadinessSummary");
    if (coupledReadinessEl) {
      const p3Ready = Boolean(model.rules.P3);
      const leftSpan = document.createElement("span");
      leftSpan.textContent =
        "Coupled p=" +
        model.epBundle.evals.task_walk_carry_place.p.toFixed(3) +
        " | Good(0.70)=" +
        Math.round(coupledStat.a70 * 100) +
        "% | Weakest=" +
        limbMeans[0].full;
      const rightPill = document.createElement("span");
      rightPill.className = "pill mono " + (p3Ready ? "level-green" : "level-yellow");
      rightPill.textContent = p3Ready
        ? "P3 WALK+CARRY READY"
        : state.daysWithoutInstability < 14
        ? "P3 HOLD (" + Math.round(state.daysWithoutInstability) + "/14 stable days)"
        : "P3 HOLD (req Good > 60% & 0 instab)";
      coupledReadinessEl.replaceChildren(leftSpan, rightPill);
    }

    // Conjunctive Gate KPI + Panel
    const latestTwo = model.sessions.slice(-2);
    const twoA70Met = latestTwo.length >= 2 && latestTwo.every((s) => s.a70 >= 0.65);
    const twoPainMet = latestTwo.length >= 2 && latestTwo.every((s) => s.mean_pain <= 0.20);
    const twoAbortsMet =
      !model.rules.S1 &&
      !model.rules.S2 &&
      latestTwo.length >= 2 &&
      latestTwo.every((s) => s.aborts === 0);

    const decBadge = document.getElementById("clinicalDecisionBadge");
    const decShort = document.getElementById("clinicalGateShort");
    const gateVerdict = document.getElementById("conjunctiveGateVerdict");

    if (model.rules.S1 || model.rules.S2) {
      decBadge.textContent = "SAFETY HOLD";
      gateVerdict.textContent = "SAFETY HOLD";
      setLevelClass(decBadge, E.AdvisoryLevel.RED);
      setLevelClass(gateVerdict, E.AdvisoryLevel.RED);
      decShort.textContent =
        "Safety advisory triggered (S1/S2); suspend phase advancement and review comfort/instability.";
    } else if (model.rules.conjunctive_gate_passed) {
      decBadge.textContent = "GATE PASSED";
      gateVerdict.textContent = "ADVANCE ADVISORY";
      setLevelClass(decBadge, E.AdvisoryLevel.GREEN);
      setLevelClass(gateVerdict, E.AdvisoryLevel.GREEN);
      decShort.textContent =
        "Conjunctive Gate met: Good (0.70) >= 65% (2+ sessions), mean_pain <= 0.20, 0 aborts (advisory only).";
    } else {
      decBadge.textContent = "HOLD PHASE";
      gateVerdict.textContent = "HOLD PHASE";
      setLevelClass(decBadge, E.AdvisoryLevel.YELLOW);
      setLevelClass(gateVerdict, E.AdvisoryLevel.YELLOW);
      decShort.textContent =
        "Consolidate current phase until Good (0.70) >= 65% across 2 sessions with pain <= 0.20 and 0 aborts.";
    }

    const chkA70 = document.getElementById("gateCheckA70");
    chkA70.classList.toggle("is-met", twoA70Met);
    chkA70.classList.toggle("is-unmet", !twoA70Met);
    document.getElementById("gateValA70").textContent =
      "Latest Good (0.70)=" + Math.round(model.activeStat.a70 * 100) + "% (req >= 65% x2)";

    const chkPain = document.getElementById("gateCheckPain");
    chkPain.classList.toggle("is-met", twoPainMet);
    chkPain.classList.toggle("is-unmet", !twoPainMet);
    document.getElementById("gateValPain").textContent =
      "mean_pain=" + state.pain.toFixed(2) + " (req <= 0.20)";

    const chkAborts = document.getElementById("gateCheckAborts");
    chkAborts.classList.toggle("is-met", twoAbortsMet);
    chkAborts.classList.toggle("is-unmet", !twoAbortsMet);
    document.getElementById("gateValAborts").textContent =
      twoAbortsMet ? "0 aborts & !S1/!S2" : "Abort or S1/S2 active";

    // Sync slider labels
    document.getElementById("activePresetLabel").textContent = state.label;
    document.getElementById("valErrorCm").textContent = state.errorCm.toFixed(1) + " cm";
    document.getElementById("valSmooth").textContent = state.smoothness.toFixed(2);
    document.getElementById("valUserShare").textContent = state.userShare.toFixed(2);
    document.getElementById("valMStar").textContent = state.mStar.toFixed(2);
    document.getElementById("valComp").textContent = state.compensation.toFixed(2);
    document.getElementById("valTorque").textContent = state.torque.toFixed(2);
    document.getElementById("valComfort").textContent = state.comfort.toFixed(2);
    document.getElementById("valPain").textContent = state.pain.toFixed(2);

    document.getElementById("valKneeStance").textContent = state.kneeStance.toFixed(2);
    document.getElementById("valKneeFlexion").textContent = state.kneeFlexion.toFixed(2);
    document.getElementById("valKneeShare").textContent = state.kneeShare.toFixed(2);
    document.getElementById("valKneeSymmetry").textContent = state.kneeSymmetry.toFixed(2);
    document.getElementById("valKneeTorque").textContent = state.kneeTorque.toFixed(2);

    document.getElementById("valAnkleClearance").textContent = state.ankleClearance.toFixed(2);
    document.getElementById("valAnklePushoff").textContent = state.anklePushoff.toFixed(2);
    document.getElementById("valAnkleShare").textContent = state.ankleShare.toFixed(2);
    document.getElementById("valAnkleLoad").textContent = state.ankleLoad.toFixed(2);

    document.getElementById("valWcDistance").textContent = state.wcDistanceM.toFixed(1) + " m";
    document.getElementById("valWcDuration").textContent = Math.round(state.wcDurationS) + " s";
    document.getElementById("valWcPathDev").textContent = state.wcPathDevM.toFixed(2) + " m";
    document.getElementById("valWcCollisions").textContent = String(Math.round(state.wcCollisions));
    document.getElementById("valWcStops").textContent = String(Math.round(state.wcStops));
    document.getElementById("valWcJerks").textContent = String(Math.round(state.wcJerks));
    document.getElementById("valWcNear").textContent = String(Math.round(state.wcNearCollisions));
    document.getElementById("valWcInterventions").textContent = String(Math.round(state.wcInterventions));
    document.getElementById("valWcAvoidance").textContent = String(Math.round(state.wcAvoidance));
    document.getElementById("valWcComfort").textContent = state.wcComfort.toFixed(2);
    document.getElementById("valWcAnxiety").textContent = state.wcAnxiety.toFixed(2);
    document.getElementById("valWcFatigue").textContent = state.wcFatigue.toFixed(2);

    document.getElementById("valDaysNoInstab").textContent = Math.round(state.daysWithoutInstability) + " days";
    const cpLabelEl = document.getElementById("valCouplingProfile");
    if (cpLabelEl) cpLabelEl.textContent = state.couplingProfile === "strict" ? "Strict" : "Standard";
    document.getElementById("valProbeTau").textContent = state.probeTau.toFixed(2);
    document.getElementById("slProbeTau").value = String(state.probeTau);

    // Cards for 5 domains
    const cards = [
      {
        key: "knee_gait",
        shortName: "Knee",
        fullName: "KneeExo_V5 (p_knee)",
        textClass: "domain-text-knee",
        color: pal.knee,
        ...model.stats.knee_gait
      },
      {
        key: "ankle_gait",
        shortName: "Ankle",
        fullName: "AnkleExo_A1 (p_ankle)",
        textClass: "domain-text-ankle",
        color: pal.ankle,
        ...model.stats.ankle_gait
      },
      {
        key: "arm_reach",
        shortName: "Arm",
        fullName: "ArmRobot_R1 (p_arm)",
        textClass: "domain-text-arm",
        color: pal.arm,
        ...model.stats.arm_reach
      },
      {
        key: "wc_drive",
        shortName: "Wheelchair",
        fullName: "Powered Wheelchair (wc_drive)",
        textClass: "domain-text-wc",
        color: pal.wc,
        ...model.stats.wc_drive
      },
      {
        key: "task_walk_carry_place",
        shortName: "Walk+Carry",
        fullName: "Coupled Walk+Carry (ADL)",
        textClass: "domain-text-coupled",
        color: pal.coupled,
        ...model.stats.task_walk_carry_place
      }
    ];

    // Probe Bar (stacked 2-line telemetry tiles, zero internal clipping across 1440/1024/768/375)
    const probeBar = document.getElementById("probeReadoutBar");
    const probeNodes = cards.map((c) => {
      const pct = c.ps.length
        ? Math.round((c.ps.filter((v) => v > state.probeTau).length / c.ps.length) * 100)
        : 0;
      const cell = document.createElement("div");
      cell.className = "probe-cell" + (c.key === state.activeDomain ? " is-active" : "");

      const domSpan = document.createElement("span");
      domSpan.className = "probe-cell-domain " + c.textClass;
      domSpan.textContent = c.shortName;

      const metricRow = document.createElement("div");
      metricRow.className = "probe-cell-metric";
      const barSpan = document.createElement("span");
      barSpan.textContent = "> " + state.probeTau.toFixed(2);
      const val = document.createElement("strong");
      val.textContent = pct + "%";
      metricRow.appendChild(barSpan);
      metricRow.appendChild(val);

      cell.appendChild(domSpan);
      cell.appendChild(metricRow);
      return cell;
    });
    probeBar.replaceChildren(...probeNodes);

    // Summary Table (pure DOM, zero inline styles)
    const bodyMeanK = cards.reduce((s, c) => s + c.mastery_index, 0) / cards.length;
    document.getElementById("wholeBodyBarycenterReadout").textContent =
      "Body Mean Mastery: " + bodyMeanK.toFixed(3);
    const summaryTbody = document.getElementById("summaryCardTableBody");
    const summaryRows = cards.map((c) => {
      const tr = document.createElement("tr");
      if (c.key === state.activeDomain) {
        tr.className = "is-active-row";
      }

      const tdName = document.createElement("td");
      tdName.className = c.textClass;
      tdName.setAttribute("data-label", "Domain / Device");
      const strongName = document.createElement("strong");
      strongName.textContent = c.fullName;
      tdName.appendChild(strongName);
      tr.appendChild(tdName);

      const tdPhase = document.createElement("td");
      tdPhase.setAttribute("data-label", "Phase");
      tdPhase.textContent = String(c.phase);
      tr.appendChild(tdPhase);

      const tdMean = document.createElement("td");
      tdMean.className = "num";
      tdMean.setAttribute("data-label", "Mean p");
      tdMean.textContent = c.mean_p.toFixed(3);
      tr.appendChild(tdMean);

      const td50 = document.createElement("td");
      td50.className = "num";
      td50.setAttribute("data-label", "OK (0.50)");
      td50.textContent = Math.round(c.a50 * 100) + "%";
      tr.appendChild(td50);

      const td70 = document.createElement("td");
      td70.className = "num";
      td70.setAttribute("data-label", "Good (0.70)");
      const strong70 = document.createElement("strong");
      strong70.textContent = Math.round(c.a70 * 100) + "%";
      td70.appendChild(strong70);
      tr.appendChild(td70);

      const td85 = document.createElement("td");
      td85.className = "num";
      td85.setAttribute("data-label", "High (0.85)");
      td85.textContent = Math.round(c.a85 * 100) + "%";
      tr.appendChild(td85);

      const tdK = document.createElement("td");
      tdK.className = "num";
      tdK.setAttribute("data-label", "Mastery");
      const strongK = document.createElement("strong");
      strongK.textContent = c.mastery_index.toFixed(3);
      tdK.appendChild(strongK);
      tr.appendChild(tdK);

      return tr;
    });
    summaryTbody.replaceChildren(...summaryRows);

    // Advisory notes (pure DOM)
    const notes = [];
    if (state.wcCollisions > 0) {
      notes.push(
        "Wheelchair collision gate triggered (collisions=" +
          Math.round(state.wcCollisions) +
          "): safety_score=0.00 and wc_drive p=0.00 (non-compensatory)."
      );
    }
    const lagging = cards.slice(0, 4).filter((c) => c.a70 < 0.65);
    if (lagging.length > 0) {
      notes.push(
        lagging.map((l) => l.shortName).join(", ") +
          " below 65% Good (0.70) bar (" +
          lagging.map((l) => Math.round(l.a70 * 100) + "%").join(", ") +
          ") - prioritize weakest-link quality before advancing coupled ADL."
      );
    } else {
      notes.push(
        "All single-modality domains exceed 65% Good (0.70) coverage (advisory only)."
      );
    }
    if (Math.abs(state.userShare - state.mStar) > 0.22) {
      notes.push(
        state.userShare < state.mStar
          ? "Arm user force share (" +
              state.userShare.toFixed(2) +
              ") is below target m* (" +
              state.mStar.toFixed(2) +
              "); consider lowering passive assist."
          : "Arm user force share (" +
              state.userShare.toFixed(2) +
              ") exceeds target m* (" +
              state.mStar.toFixed(2) +
              "); monitor for fatigue or compensation."
      );
    }
    const notesBox = document.getElementById("clinicalNotesBox");
    const noteNodes = notes.map((n) => {
      const div = document.createElement("div");
      div.textContent = "\u2022 " + n;
      return div;
    });
    notesBox.replaceChildren(...noteNodes);

    // Sliding-Window Ring Buffer UI
    const ring = ringBuffer.state();
    document.getElementById("ringWarmupPill").textContent =
      ring.n_valid + " / " + ring.W + (ring.warmed_up ? " (Warmed)" : " (Warm-up)");

    const bSafety = document.getElementById("bannerSafety");
    setLevelClass(bSafety, ring.safety);
    document.getElementById("stateSafety").textContent = ring.safety_label;
    document.getElementById("detailSafety").textContent =
      ring.n_valid === 0
        ? "Awaiting valid cycle"
        : "Instab(10)=" + ring.instability_last_10 + ", OK(0.5)=" + Math.round(ring.a50_w * 100) + "%";

    const bQuality = document.getElementById("bannerQuality");
    setLevelClass(bQuality, ring.quality);
    document.getElementById("stateQuality").textContent = ring.quality_label;
    document.getElementById("detailQuality").textContent = ring.warmed_up
      ? "Good(0.7)=" + Math.round(ring.a70_w * 100) + "%"
      : "Suppressed until n >= " + Math.floor(ring.W / 2);

    const bProg = document.getElementById("bannerProgression");
    setLevelClass(bProg, ring.progression);
    document.getElementById("stateProgression").textContent = ring.progression_label;
    document.getElementById("detailProgression").textContent = ring.warmed_up
      ? "High(0.85)=" + Math.round(ring.a85_w * 100) + "%"
      : "Suppressed until n >= " + Math.floor(ring.W / 2);

    document.getElementById("ringA50").textContent = Math.round(ring.a50_w * 100) + "%";
    document.getElementById("ringA70").textContent = Math.round(ring.a70_w * 100) + "%";
    document.getElementById("ringA85").textContent = Math.round(ring.a85_w * 100) + "%";
    document.getElementById("ringInst10").textContent = String(ring.instability_last_10);
    document.getElementById("ringIncomplete").textContent = String(ring.incomplete_count);

    // S1-P3 Badges
    setRuleBadge("badgeS1", "S1 Acute Drop", model.rules.S1, "rule-alert", "ACTIVE");
    setRuleBadge("badgeS2", "S2 Low Safety", model.rules.S2, "rule-alert", "ACTIVE");
    setRuleBadge("badgeQ1", "Q1 Early Low", model.rules.Q1, "rule-warn", "ACTIVE");
    setRuleBadge("badgeQ2", "Q2 Late Plateau", model.rules.Q2, "rule-warn", "ACTIVE");
    setRuleBadge("badgeP1", "P1 Device Prog", model.rules.P1, "rule-pass", "READY");
    setRuleBadge("badgeP2", "P2 Phase Shift", model.rules.P2, "rule-pass", "READY");
    setRuleBadge("badgeP3", "P3 Walk+Carry", model.rules.P3, "rule-pass", "READY");
    setRuleBadge(
      "badgeGate",
      "Conj Gate",
      model.rules.conjunctive_gate_passed,
      "rule-pass",
      "PASS"
    );

    // Subchart title & canvases
    document.getElementById("subchartDomainTitle").textContent =
      domainMeta.shortLabel + " Component Breakdown";

    drawBodyCurves(
      cards.map((c) => ({
        ps: c.ps,
        color: c.color,
        isActive: c.key === state.activeDomain,
        width: c.key === state.activeDomain ? 3.1 : 1.9
      })),
      activeKernel,
      pal
    );
    drawDomainComponents(model.activeEval.components, pal);
    drawDeviceSpectrum(cards, state.activeDomain, pal);

    // Green-Time Trajectory Mode (pure DOM)
    const greenPct = Math.round(model.activeStat.a70 * 100);
    const gtBadge = document.getElementById("greenTimeBadge");
    gtBadge.textContent = "GREEN TIME " + greenPct + "%";
    setLevelClass(
      gtBadge,
      greenPct >= 65
        ? E.AdvisoryLevel.GREEN
        : greenPct >= 40
        ? E.AdvisoryLevel.YELLOW
        : E.AdvisoryLevel.RED
    );
    document.getElementById("greenDialDomainLabel").textContent = domainMeta.shortLabel;

    const vitalSummary = document.getElementById("rehabVitalSignSummary");
    const vHead = document.createElement("div");
    const vStrong = document.createElement("strong");
    vStrong.textContent =
      "Weekly Research Trajectory Signal (" + state.patientId + " / " + state.sessionId + "):";
    vHead.appendChild(vStrong);

    const vRow1 = document.createElement("div");
    vRow1.appendChild(document.createTextNode("\u2022 Good cycles (> 0.70): "));
    const vRow1Strong = document.createElement("strong");
    vRow1Strong.textContent = greenPct + "%";
    vRow1.appendChild(vRow1Strong);
    vRow1.appendChild(document.createTextNode(" (Goal: 65%+ for two sessions)"));

    const vRow2 = document.createElement("div");
    vRow2.appendChild(document.createTextNode("\u2022 High-mastery cycles (> 0.85): "));
    const vRow2StrongA = document.createElement("strong");
    vRow2StrongA.textContent = Math.round(model.activeStat.a85 * 100) + "%";
    vRow2.appendChild(vRow2StrongA);
    vRow2.appendChild(document.createTextNode(" | Mastery = "));
    const vRow2StrongK = document.createElement("strong");
    vRow2StrongK.textContent = model.activeStat.mastery_index.toFixed(3);
    vRow2.appendChild(vRow2StrongK);
    vRow2.appendChild(document.createTextNode(" | Weakest limb: " + limbMeans[0].name));

    const vRow3 = document.createElement("div");
    vRow3.textContent =
      "\u2022 Advisory framing: non-clinical computational research only (advisory_only=True, clinical_action_authorized=False).";

    vitalSummary.replaceChildren(vHead, vRow1, vRow2, vRow3);

    // 5-Modality Green-Time Readiness Selector inside Green-Time View
    const gtGrid = document.getElementById("greenTimeDomainGrid");
    if (gtGrid) {
      const gtButtons = cards.map((c) => {
        const pct = Math.round(c.a70 * 100);
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = c.key === state.activeDomain;
        btn.className = "gt-domain-btn" + (isActive ? " is-active" : "");
        btn.setAttribute("aria-pressed", String(isActive));

        const nameWrap = document.createElement("span");
        nameWrap.className = c.textClass;
        nameWrap.textContent =
          c.shortName + (c.key === weakestLimbKey ? " (Weakest)" : "");

        const pill = document.createElement("span");
        pill.className =
          "pill mono " +
          (pct >= 65 ? "level-green" : pct >= 40 ? "level-yellow" : "level-red");
        pill.textContent = pct + "% Green";

        btn.appendChild(nameWrap);
        btn.appendChild(pill);
        btn.addEventListener("click", () => {
          state.activeDomain = c.key;
          ringBuffer.reset(E.normalizePType(c.key));
          syncUiControlsFromState();
          renderAll();
        });
        return btn;
      });
      gtGrid.replaceChildren(...gtButtons);
    }

    // 3-Check Plain-Language Gate Strip inside Green-Time View
    const gtGateStrip = document.getElementById("greenTimeGateStrip");
    if (gtGateStrip) {
      const checks = [
        {
          title: "1. Good >= 65% (x2)",
          detail: "Current: " + greenPct + "%",
          met: twoA70Met
        },
        {
          title: "2. Pain <= 0.20",
          detail: "mean_pain: " + state.pain.toFixed(2),
          met: twoPainMet
        },
        {
          title: "3. Zero Safety Aborts",
          detail: twoAbortsMet ? "0 aborts & !S1/!S2" : "Hold active",
          met: twoAbortsMet
        }
      ].map((chk) => {
        const box = document.createElement("div");
        box.className = "gate-item " + (chk.met ? "is-met" : "is-unmet");
        const st = document.createElement("strong");
        st.textContent = chk.title;
        const dt = document.createElement("div");
        dt.className = "mono";
        dt.textContent = chk.detail;
        box.appendChild(st);
        box.appendChild(dt);
        return box;
      });
      gtGateStrip.replaceChildren(...checks);
    }

    drawGreenDial(greenPct, model.activeStat, domainMeta, pal);
  }

  function renderMicroScripts() {
    const container = document.getElementById("microScriptsContainer");
    const scriptNodes = P.MICRO_SCRIPTS.map((s) => {
      const card = document.createElement("div");
      card.className = "script-card";

      const hdr = document.createElement("div");
      hdr.className = "script-header";
      const h4 = document.createElement("h4");
      h4.className = "script-title";
      h4.textContent = s.title;
      const badge = document.createElement("span");
      badge.className = "pill level-green";
      badge.textContent = s.badge;
      hdr.appendChild(h4);
      hdr.appendChild(badge);

      const p = document.createElement("p");
      p.className = "script-body";
      p.textContent = s.text;

      card.appendChild(hdr);
      card.appendChild(p);
      return card;
    });
    container.replaceChildren(...scriptNodes);
  }

  function syncUiControlsFromState() {
    document.getElementById("slErrorCm").value = String(state.errorCm);
    document.getElementById("slSmooth").value = String(state.smoothness);
    document.getElementById("slUserShare").value = String(state.userShare);
    document.getElementById("slMStar").value = String(state.mStar);
    document.getElementById("slComp").value = String(state.compensation);
    document.getElementById("slTorque").value = String(state.torque);
    document.getElementById("slComfort").value = String(state.comfort);
    document.getElementById("slPain").value = String(state.pain);

    document.getElementById("slKneeStance").value = String(state.kneeStance);
    document.getElementById("slKneeFlexion").value = String(state.kneeFlexion);
    document.getElementById("slKneeShare").value = String(state.kneeShare);
    document.getElementById("slKneeSymmetry").value = String(state.kneeSymmetry);
    document.getElementById("slKneeTorque").value = String(state.kneeTorque);

    document.getElementById("slAnkleClearance").value = String(state.ankleClearance);
    document.getElementById("slAnklePushoff").value = String(state.anklePushoff);
    document.getElementById("slAnkleShare").value = String(state.ankleShare);
    document.getElementById("slAnkleLoad").value = String(state.ankleLoad);

    document.getElementById("slWcDistance").value = String(state.wcDistanceM);
    document.getElementById("slWcDuration").value = String(state.wcDurationS);
    document.getElementById("slWcPathDev").value = String(state.wcPathDevM);
    document.getElementById("slWcCollisions").value = String(state.wcCollisions);
    document.getElementById("slWcStops").value = String(state.wcStops);
    document.getElementById("slWcJerks").value = String(state.wcJerks);
    document.getElementById("slWcNear").value = String(state.wcNearCollisions);
    document.getElementById("slWcInterventions").value = String(state.wcInterventions);
    document.getElementById("slWcAvoidance").value = String(state.wcAvoidance);
    document.getElementById("slWcComfort").value = String(state.wcComfort);
    document.getElementById("slWcAnxiety").value = String(state.wcAnxiety);
    document.getElementById("slWcFatigue").value = String(state.wcFatigue);

    document.getElementById("slDaysNoInstab").value = String(state.daysWithoutInstability);
    const cpSel = document.getElementById("couplingProfileSelect");
    if (cpSel) cpSel.value = state.couplingProfile || "standard";
    document.getElementById("slProbeTau").value = String(state.probeTau);

    // Phase buttons
    document.querySelectorAll(".phase-btn").forEach((b) => {
      const active = b.getAttribute("data-phase") === state.phase;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    // Domain tabs & panels
    document.querySelectorAll(".domain-tab").forEach((tab) => {
      const dom = tab.getAttribute("data-domain");
      const active = dom === state.activeDomain;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    P.DOMAIN_TABS.forEach((d) => {
      const panel = document.getElementById("panel_" + d.key);
      if (panel) {
        panel.classList.toggle("is-hidden", d.key !== state.activeDomain);
      }
    });

    // Preset buttons
    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-preset") === state.key);
    });

    // Toggle buttons
    const tBtn = document.getElementById("btnTaskSuccess");
    tBtn.textContent = state.taskSuccess ? "Target Hit" : "Target Missed";
    tBtn.classList.toggle("btn-good", Boolean(state.taskSuccess));
    tBtn.classList.toggle("btn-danger", !state.taskSuccess);

    const aBtn = document.getElementById("btnArmAbort");
    aBtn.textContent = state.abortEvent ? "Abort: ON" : "Abort: Off";
    aBtn.classList.toggle("btn-danger", Boolean(state.abortEvent));

    const gateBtn = document.getElementById("btnSafetyGate");
    gateBtn.setAttribute("aria-checked", String(state.safetyGateEnabled));
    gateBtn.textContent = state.safetyGateEnabled ? "Gate ON" : "Gate OFF";
    gateBtn.classList.toggle("is-on", Boolean(state.safetyGateEnabled));
    gateBtn.classList.toggle("is-alert", !state.safetyGateEnabled);

    const kStumbleBtn = document.getElementById("btnKneeStumble");
    kStumbleBtn.textContent = state.kneeStumble ? "Stumble: ON" : "Stumble: Off";
    kStumbleBtn.classList.toggle("btn-danger", Boolean(state.kneeStumble));

    const aDropBtn = document.getElementById("btnAnkleDropFoot");
    aDropBtn.textContent = state.ankleDropFoot ? "Drop-Foot: ON" : "Drop-Foot: Off";
    aDropBtn.classList.toggle("btn-danger", Boolean(state.ankleDropFoot));

    const wcBtn = document.getElementById("btnWcSuccess");
    wcBtn.textContent = state.wcTaskSuccess ? "Route Done" : "Route Incomplete";
    wcBtn.classList.toggle("btn-good", Boolean(state.wcTaskSuccess));
    wcBtn.classList.toggle("btn-danger", !state.wcTaskSuccess);
  }

  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function formatApbfHexDump(bytes, decoded) {
    const hexByte = (b) => b.toString(16).toUpperCase().padStart(2, "0");
    const lines = [
      "=== APBF v1 BINARY HEADER (14 BYTES + ASCII IDS + IEEE-754 FLOAT32 LE) ===",
      "sig[0..3]      : " + Array.from(bytes.slice(0, 4), hexByte).join(" ") + "  (\"APBF\")",
      "version[4]     : 0x" + hexByte(bytes[4]),
      "p_type[5]      : 0x" + hexByte(bytes[5]) + " (" + E.PTYPE_NAMES[decoded.p_type] + ")",
      "phase[6]       : 0x" + hexByte(bytes[6]) + " (" + E.PHASE_NAMES[decoded.rehab_phase] + ")",
      "reserved[7]    : 0x" + hexByte(bytes[7]),
      "count_n[8..11] : " + decoded.p_values.length + " (uint32 little-endian)",
      "pid_len[12]    : " + decoded.patient_id.length + " (\"" + decoded.patient_id + "\")",
      "sid_len[13]    : " + decoded.session_id.length + " (\"" + decoded.session_id + "\")",
      "round_trip_ok  : true (total " + bytes.byteLength + " bytes)",
      "",
      "OFFSET    00 01 02 03 04 05 06 07  08 09 0A 0B 0C 0D 0E 0F  | ASCII"
    ];
    for (let off = 0; off < bytes.length; off += 16) {
      const slice = bytes.slice(off, Math.min(bytes.length, off + 16));
      let left = "";
      let right = "";
      let ascii = "";
      for (let i = 0; i < 16; i++) {
        if (i < slice.length) {
          const b = slice[i];
          const hx = hexByte(b) + " ";
          if (i < 8) left += hx;
          else right += hx;
          ascii += b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : ".";
        } else {
          if (i < 8) left += "   ";
          else right += "   ";
          ascii += " ";
        }
      }
      lines.push(
        "0x" + off.toString(16).toUpperCase().padStart(4, "0") + "    " + left + " " + right + " |" + ascii + "|"
      );
    }
    return lines.join("\n");
  }

  function renderApbfPreviewModal() {
    const m = computeFullModel();
    const pText = E.formatPText({
      p_type: m.activePType,
      rehab_phase: m.phaseCode,
      patient_id: state.patientId,
      session_id: state.sessionId,
      p_values: m.activeStat.ps
    });
    const bytes = E.encodePbin({
      p_type: m.activePType,
      rehab_phase: m.phaseCode,
      patient_id: state.patientId,
      session_id: state.sessionId,
      p_values: m.activeStat.ps
    });
    const decoded = E.decodePbin(bytes);
    const cardPayload = {
      schema: "zoe_swellmark_autonomy_card_v1",
      label: state.label,
      patient_id: state.patientId,
      session_id: state.sessionId,
      active_domain: state.activeDomain,
      p_type: m.activePType,
      phase: state.phase,
      rehab_phase: m.phaseCode,
      ...E.CONSTITUTIONAL_FLAGS,
      active_episode: m.activeEval,
      domains: m.stats,
      rules: m.rules,
      ring_buffer: ringBuffer.state()
    };

    const metaBar = document.getElementById("apbfMetaBar");
    const chips = [
      "Mode: Read-Only Sandbox Inspection",
      "Domain: " + state.activeDomain + " (p_type=" + m.activePType + ")",
      "APBF v1 Size: " + bytes.byteLength + " B",
      "Samples: " + decoded.p_values.length
    ].map((txt) => {
      const span = document.createElement("span");
      span.className = "ring-metric-chip";
      span.textContent = txt;
      return span;
    });
    metaBar.replaceChildren(...chips);

    // 14-byte APBF v1 Header Breakdown + Live IEEE-754 Float32 Quantization Audit
    const headerGrid = document.getElementById("apbfHeaderBreakdown");
    if (headerGrid) {
      let maxQuantDelta = 0.0;
      for (let i = 0; i < m.activeStat.ps.length && i < decoded.p_values.length; i++) {
        const d = Math.abs(m.activeStat.ps[i] - decoded.p_values[i]);
        if (d > maxQuantDelta) maxQuantDelta = d;
      }
      const fields = [
        { off: "0x00..0x03", val: "Header \"APBF\" (41 50 42 46)" },
        { off: "0x04", val: "Version 0x01 (v1)" },
        { off: "0x05", val: "p_type=" + decoded.p_type + " (" + E.PTYPE_NAMES[decoded.p_type] + ")" },
        { off: "0x06", val: "phase=" + decoded.rehab_phase + " (" + E.PHASE_NAMES[decoded.rehab_phase] + ")" },
        { off: "0x07", val: "reserved=0x00 (strict)" },
        { off: "0x08..0x0B", val: "count_n=" + decoded.p_values.length + " (uint32 LE)" },
        { off: "0x0C..0x0D", val: "pid=" + decoded.patient_id.length + " B, sid=" + decoded.session_id.length + " B" },
        { off: "Float32 LE", val: "max |dp|=" + maxQuantDelta.toExponential(2) }
      ];
      const fieldNodes = fields.map((f) => {
        const cell = document.createElement("div");
        cell.className = "apbf-field-cell";
        const offSpan = document.createElement("span");
        offSpan.className = "apbf-field-offset";
        offSpan.textContent = f.off;
        const valSpan = document.createElement("span");
        valSpan.className = "apbf-field-val";
        valSpan.textContent = f.val;
        cell.appendChild(offSpan);
        cell.appendChild(valSpan);
        return cell;
      });
      headerGrid.replaceChildren(...fieldNodes);
    }

    document.querySelectorAll("#apbfTabGroup button[data-apbf-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-apbf-tab") === state.apbfTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const pre = document.getElementById("apbfPreviewPre");
    if (state.apbfTab === "pbin") {
      pre.textContent = formatApbfHexDump(bytes, decoded);
    } else if (state.apbfTab === "json") {
      pre.textContent = JSON.stringify(cardPayload, null, 2);
    } else {
      pre.textContent = pText;
    }

    window.ZoeStudioLastInspection = {
      tab: state.apbfTab,
      p_type: m.activePType,
      rehab_phase: m.phaseCode,
      byteLength: bytes.byteLength,
      decoded
    };
  }

  function syncThemeVisuals(folioTheme) {
    const normalized = folioTheme === "vellum" ? "vellum" : "nocturnal";
    const isLight = normalized === "vellum";
    state.theme = isLight ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    if (document.body && document.body.getAttribute("data-theme") !== normalized) {
      document.body.setAttribute("data-theme", normalized);
    }
    const btn = document.getElementById("btnThemeToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(!isLight));
      btn.textContent = isLight ? "Dark Nocturnal" : "Light Daylight Vellum";
    }
  }

  function copySafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.className = "sr-copy-buffer";
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_err) {
      // Clipboard blocked in restricted context
    }
    document.body.removeChild(ta);
  }

  function bindEvents() {
    // Theme toggle synchronized with window.ZoeTheme
    document.getElementById("btnThemeToggle").addEventListener("click", () => {
      const curFolio =
        window.ZoeTheme && typeof window.ZoeTheme.get === "function"
          ? window.ZoeTheme.get()
          : state.theme === "light"
          ? "vellum"
          : "nocturnal";
      const nextFolio = curFolio === "nocturnal" ? "vellum" : "nocturnal";
      if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
        window.ZoeTheme.apply(nextFolio);
      } else {
        syncThemeVisuals(nextFolio);
        renderAll();
      }
    });

    window.addEventListener("zoe-theme-change", (ev) => {
      const next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        syncThemeVisuals(next);
        renderAll();
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      const obs = new MutationObserver(() => {
        const bTheme = document.body.getAttribute("data-theme");
        const wantLight = bTheme === "vellum";
        const curLight = state.theme === "light";
        if ((bTheme === "vellum" || bTheme === "nocturnal") && wantLight !== curLight) {
          syncThemeVisuals(bTheme);
          renderAll();
        }
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }

    // View mode toggle
    const setViewMode = (mode) => {
      state.viewMode = mode;
      const isGreen = mode === "greentime";
      document.getElementById("workbenchView").classList.toggle("is-hidden", isGreen);
      document.getElementById("greenTimeView").classList.toggle("is-hidden", !isGreen);
      const wbBtn = document.getElementById("btnModeWorkbench");
      const gtBtn = document.getElementById("btnModeGreenTime");
      wbBtn.classList.toggle("is-active", !isGreen);
      wbBtn.setAttribute("aria-pressed", String(!isGreen));
      gtBtn.classList.toggle("is-active", isGreen);
      gtBtn.setAttribute("aria-pressed", String(isGreen));
      renderAll();
      if (typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(() => renderAll());
      }
    };
    document.getElementById("btnModeWorkbench").addEventListener("click", () => setViewMode("workbench"));
    document.getElementById("btnModeGreenTime").addEventListener("click", () => setViewMode("greentime"));

    // Phase selector (0..3)
    document.querySelectorAll(".phase-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ph = btn.getAttribute("data-phase");
        state.phase = ph;
        state.mStar = P.PHASE_DEFAULT_MSTAR[ph] || 0.50;
        syncUiControlsFromState();
        renderAll();
      });
    });

    // Domain tabs (0..4) + keyboard arrow navigation
    const domainTabs = Array.from(document.querySelectorAll(".domain-tab"));
    domainTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        const dom = tab.getAttribute("data-domain");
        state.activeDomain = dom;
        ringBuffer.reset(E.normalizePType(dom));
        syncUiControlsFromState();
        renderAll();
      });
      tab.addEventListener("keydown", (ev) => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft" && ev.key !== "Home" && ev.key !== "End") {
          return;
        }
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % domainTabs.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + domainTabs.length) % domainTabs.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = domainTabs.length - 1;
        const nextTab = domainTabs[nextIdx];
        if (nextTab) {
          nextTab.focus();
          nextTab.click();
        }
      });
    });

    // Presets
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pKey = btn.getAttribute("data-preset");
        const preset = P.PRESETS[pKey];
        if (!preset) return;
        Object.assign(state, preset);
        state.importedSeries = null;
        ringBuffer.reset(E.normalizePType(state.activeDomain));
        syncUiControlsFromState();
        renderAll();
        showToast("Loaded preset: " + preset.label);
      });
    });

    // Sliders
    [
      ["slErrorCm", "errorCm"],
      ["slSmooth", "smoothness"],
      ["slUserShare", "userShare"],
      ["slMStar", "mStar"],
      ["slComp", "compensation"],
      ["slTorque", "torque"],
      ["slComfort", "comfort"],
      ["slPain", "pain"],
      ["slKneeStance", "kneeStance"],
      ["slKneeFlexion", "kneeFlexion"],
      ["slKneeShare", "kneeShare"],
      ["slKneeSymmetry", "kneeSymmetry"],
      ["slKneeTorque", "kneeTorque"],
      ["slAnkleClearance", "ankleClearance"],
      ["slAnklePushoff", "anklePushoff"],
      ["slAnkleShare", "ankleShare"],
      ["slAnkleLoad", "ankleLoad"],
      ["slWcDistance", "wcDistanceM"],
      ["slWcDuration", "wcDurationS"],
      ["slWcPathDev", "wcPathDevM"],
      ["slWcCollisions", "wcCollisions"],
      ["slWcStops", "wcStops"],
      ["slWcJerks", "wcJerks"],
      ["slWcNear", "wcNearCollisions"],
      ["slWcInterventions", "wcInterventions"],
      ["slWcAvoidance", "wcAvoidance"],
      ["slWcComfort", "wcComfort"],
      ["slWcAnxiety", "wcAnxiety"],
      ["slWcFatigue", "wcFatigue"],
      ["slDaysNoInstab", "daysWithoutInstability"],
      ["slProbeTau", "probeTau"]
    ].forEach(([id, prop]) => {
      document.getElementById(id).addEventListener("input", (e) => {
        state[prop] = parseFloat(e.target.value);
        if (prop !== "probeTau") {
          state.importedSeries = null;
        }
        renderAll();
      });
    });

    const cpSelect = document.getElementById("couplingProfileSelect");
    if (cpSelect) {
      cpSelect.addEventListener("change", (e) => {
        state.couplingProfile = e.target.value === "strict" ? "strict" : "standard";
        state.importedSeries = null;
        renderAll();
      });
    }

    // Boolean toggle buttons
    document.getElementById("btnTaskSuccess").addEventListener("click", () => {
      state.taskSuccess = !state.taskSuccess;
      syncUiControlsFromState();
      renderAll();
    });
    document.getElementById("btnArmAbort").addEventListener("click", () => {
      state.abortEvent = !state.abortEvent;
      syncUiControlsFromState();
      renderAll();
    });
    document.getElementById("btnSafetyGate").addEventListener("click", () => {
      state.safetyGateEnabled = !state.safetyGateEnabled;
      syncUiControlsFromState();
      renderAll();
    });
    document.getElementById("btnKneeStumble").addEventListener("click", () => {
      state.kneeStumble = !state.kneeStumble;
      syncUiControlsFromState();
      renderAll();
    });
    document.getElementById("btnAnkleDropFoot").addEventListener("click", () => {
      state.ankleDropFoot = !state.ankleDropFoot;
      syncUiControlsFromState();
      renderAll();
    });
    document.getElementById("btnWcSuccess").addEventListener("click", () => {
      state.wcTaskSuccess = !state.wcTaskSuccess;
      syncUiControlsFromState();
      renderAll();
    });

    // Sliding-Window Simulator buttons
    document.getElementById("btnPushGood").addEventListener("click", () => {
      ringBuffer.push(0.86, false, true);
      renderAll();
    });
    document.getElementById("btnPushComp").addEventListener("click", () => {
      ringBuffer.push(0.56, false, true);
      renderAll();
    });
    document.getElementById("btnPushInstab").addEventListener("click", () => {
      ringBuffer.push(0.0, true, true);
      renderAll();
    });
    document.getElementById("btnPushIncomplete").addEventListener("click", () => {
      ringBuffer.push(NaN, false, false);
      renderAll();
    });
    document.getElementById("btnResetRing").addEventListener("click", () => {
      ringBuffer.reset(E.normalizePType(state.activeDomain));
      renderAll();
    });

    // Canvas drag probe
    const mainC = document.getElementById("canvasBodyCurves");
    let dragging = false;
    function setProbeFromX(clientX) {
      const rect = mainC.getBoundingClientRect();
      const t = (clientX - rect.left - 44) / Math.max(1, rect.width - 60);
      state.probeTau = E.clampRange(Math.round(t * 100) / 100, 0.10, 0.98);
      renderAll();
    }
    mainC.addEventListener("pointerdown", (e) => {
      dragging = true;
      setProbeFromX(e.clientX);
    });
    window.addEventListener("pointermove", (e) => {
      if (dragging) setProbeFromX(e.clientX);
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    // Modal Import JSON + Sample Schema Switcher
    const modal = document.getElementById("importModal");
    const btnOpenModal = document.getElementById("btnOpenModal");
    const btnCloseModal = document.getElementById("btnCloseModal");
    let lastFocusedBeforeImport = null;

    function buildImportSamplePayload(kind) {
      const m = computeFullModel();
      if (kind === "wc") {
        return {
          episode_id: state.patientId + "_wc_route_01",
          distance_m: state.wcDistanceM,
          duration_s: state.wcDurationS,
          path_deviation_m: state.wcPathDevM,
          collisions: state.wcCollisions,
          stops: state.wcStops,
          jerks: state.wcJerks,
          near_collisions: state.wcNearCollisions,
          interventions: state.wcInterventions,
          avoidance: state.wcAvoidance,
          task_success: state.wcTaskSuccess,
          comfort: state.wcComfort,
          anxiety: state.wcAnxiety,
          fatigue: state.wcFatigue
        };
      }
      if (kind === "session") {
        return {
          schema: "zoe_swellmark_gam1_session_v1",
          patient_id: state.patientId,
          session_id: state.sessionId,
          p_type: m.activePType,
          rehab_phase: m.phaseCode,
          p_values: m.activeStat.ps.map((v) => Number(v.toFixed(4)))
        };
      }
      if (kind === "card") {
        return {
          schema: "zoe_swellmark_autonomy_card_v1",
          label: state.label,
          patient_id: state.patientId,
          session_id: state.sessionId,
          active_domain: state.activeDomain,
          p_type: m.activePType,
          phase: state.phase,
          rehab_phase: m.phaseCode,
          domains: {
            [state.activeDomain]: {
              ps: m.activeStat.ps.map((v) => Number(v.toFixed(4)))
            }
          }
        };
      }
      return {
        episode_id: state.patientId + "_reach_012",
        signals: {
          movement_smoothness: state.smoothness,
          max_assist_torque: state.torque,
          user_force_share: state.userShare
        },
        outcome: {
          task_success: state.taskSuccess,
          endpoint_error_cm: state.errorCm,
          compensation_score: state.compensation,
          pain_rating: state.pain,
          comfort_rating: state.comfort
        },
        meta: { phase: state.phase }
      };
    }

    document.querySelectorAll("[data-import-sample]").forEach((sBtn) => {
      sBtn.addEventListener("click", () => {
        const kind = sBtn.getAttribute("data-import-sample") || "arm";
        document.getElementById("textareaImportJson").value = JSON.stringify(
          buildImportSamplePayload(kind),
          null,
          2
        );
        document.getElementById("modalError").classList.add("is-hidden");
      });
    });

    function openImportModal() {
      lastFocusedBeforeImport = document.activeElement || btnOpenModal;
      const defaultKind =
        state.activeDomain === "wc_drive"
          ? "wc"
          : state.activeDomain === "arm_reach"
          ? "arm"
          : "session";
      document.getElementById("textareaImportJson").value = JSON.stringify(
        buildImportSamplePayload(defaultKind),
        null,
        2
      );
      document.getElementById("modalError").classList.add("is-hidden");
      modal.removeAttribute("hidden");
      modal.setAttribute("aria-hidden", "false");
      modal.classList.add("is-open");
      if (btnCloseModal && typeof btnCloseModal.focus === "function") {
        btnCloseModal.focus();
      }
    }

    function closeImportModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      const restoreTarget =
        lastFocusedBeforeImport && typeof lastFocusedBeforeImport.focus === "function"
          ? lastFocusedBeforeImport
          : btnOpenModal;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
      lastFocusedBeforeImport = null;
    }

    btnOpenModal.addEventListener("click", openImportModal);
    btnCloseModal.addEventListener("click", closeImportModal);
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) {
        closeImportModal();
      }
    });

    document.getElementById("btnApplyJson").addEventListener("click", () => {
      try {
        const obj = JSON.parse(document.getElementById("textareaImportJson").value);
        if (obj && (obj.schema === "zoe_swellmark_gam1_session_v1" || Array.isArray(obj.p_values))) {
          if (!Array.isArray(obj.p_values) || obj.p_values.length === 0) {
            throw new Error("Session JSON must include a non-empty p_values array.");
          }
          const pTypeCode = obj.p_type !== undefined ? E.normalizePType(obj.p_type) : E.normalizePType(state.activeDomain);
          const domainKey = E.PTYPE_NAMES[pTypeCode];
          const phaseCode = obj.rehab_phase !== undefined ? E.normalizePhase(obj.rehab_phase) : E.normalizePhase(state.phase);
          const phaseName = E.PHASE_NAMES[phaseCode];

          state.activeDomain = domainKey;
          state.phase = phaseName;
          state.mStar = P.PHASE_DEFAULT_MSTAR[phaseName] !== undefined ? P.PHASE_DEFAULT_MSTAR[phaseName] : 0.50;
          if (typeof obj.patient_id === "string" && obj.patient_id.trim()) {
            state.patientId = obj.patient_id.trim().slice(0, 32);
          }
          if (typeof obj.session_id === "string" && obj.session_id.trim()) {
            state.sessionId = obj.session_id.trim().slice(0, 32);
          }
          const pidEl = document.getElementById("patientIdInput");
          if (pidEl) pidEl.value = state.patientId;
          const sidEl = document.getElementById("sessionIdInput");
          if (sidEl) sidEl.value = state.sessionId;

          const cleanedValues = [];
          ringBuffer.reset(pTypeCode);
          for (let i = 0; i < obj.p_values.length; i++) {
            const v = obj.p_values[i];
            if (typeof v === "number" && Number.isFinite(v) && v >= 0.0 && v <= 1.0) {
              cleanedValues.push(v);
              ringBuffer.push(v, false, true);
            } else {
              ringBuffer.push(NaN, false, false);
            }
          }
          if (cleanedValues.length === 0) {
            throw new Error("Session JSON contains no valid finite p_values in [0, 1].");
          }
          state.importedSeries = { domainKey, values: cleanedValues };
          state.label = state.patientId + " - " + state.sessionId + " (Imported)";
        } else if (obj && obj.schema === "zoe_swellmark_autonomy_card_v1") {
          const pTypeCode =
            obj.p_type !== undefined
              ? E.normalizePType(obj.p_type)
              : obj.active_domain !== undefined
              ? E.normalizePType(obj.active_domain)
              : E.normalizePType(state.activeDomain);
          const domainKey = E.PTYPE_NAMES[pTypeCode];
          const phaseCode =
            obj.rehab_phase !== undefined
              ? E.normalizePhase(obj.rehab_phase)
              : obj.phase !== undefined
              ? E.normalizePhase(obj.phase)
              : E.normalizePhase(state.phase);
          const phaseName = E.PHASE_NAMES[phaseCode];

          state.activeDomain = domainKey;
          state.phase = phaseName;
          state.mStar = P.PHASE_DEFAULT_MSTAR[phaseName] !== undefined ? P.PHASE_DEFAULT_MSTAR[phaseName] : 0.50;
          if (typeof obj.patient_id === "string" && obj.patient_id.trim()) {
            state.patientId = obj.patient_id.trim().slice(0, 32);
          }
          if (typeof obj.session_id === "string" && obj.session_id.trim()) {
            state.sessionId = obj.session_id.trim().slice(0, 32);
          }
          const pidEl = document.getElementById("patientIdInput");
          if (pidEl) pidEl.value = state.patientId;
          const sidEl = document.getElementById("sessionIdInput");
          if (sidEl) sidEl.value = state.sessionId;

          const domObj = obj.domains && obj.domains[domainKey];
          if (domObj && Array.isArray(domObj.ps) && domObj.ps.length > 0) {
            ringBuffer.reset(pTypeCode);
            const cleaned = [];
            for (let i = 0; i < domObj.ps.length; i++) {
              const v = domObj.ps[i];
              if (typeof v === "number" && Number.isFinite(v) && v >= 0.0 && v <= 1.0) {
                cleaned.push(v);
                ringBuffer.push(v, false, true);
              }
            }
            state.importedSeries = cleaned.length > 0 ? { domainKey, values: cleaned } : null;
          } else {
            state.importedSeries = null;
          }
          state.label = obj.label || state.patientId + " - " + state.sessionId + " (Card)";
        } else if (obj && (obj.signals || obj.outcome)) {
          const sig = obj.signals || {};
          const out = obj.outcome || {};
          const meta = obj.meta || {};
          state.activeDomain = "arm_reach";
          ringBuffer.reset(E.normalizePType("arm_reach"));
          if (typeof sig.movement_smoothness === "number") state.smoothness = sig.movement_smoothness;
          if (typeof sig.max_assist_torque === "number") state.torque = sig.max_assist_torque;
          if (typeof sig.user_force_share === "number") state.userShare = sig.user_force_share;
          if (typeof out.task_success === "boolean") state.taskSuccess = out.task_success;
          if (typeof out.endpoint_error_cm === "number") state.errorCm = out.endpoint_error_cm;
          if (typeof out.compensation_score === "number") state.compensation = out.compensation_score;
          if (typeof out.pain_rating === "number") state.pain = out.pain_rating;
          if (typeof out.comfort_rating === "number") state.comfort = out.comfort_rating;
          if (meta.phase && P.PHASE_DEFAULT_MSTAR[meta.phase] !== undefined) {
            state.phase = meta.phase;
            state.mStar = P.PHASE_DEFAULT_MSTAR[meta.phase];
          }
          state.importedSeries = null;
          state.label = obj.episode_id || "Imported Episode";
        } else if (obj && typeof obj.distance_m === "number" && typeof obj.duration_s === "number") {
          state.activeDomain = "wc_drive";
          ringBuffer.reset(E.normalizePType("wc_drive"));
          state.wcDistanceM = obj.distance_m;
          state.wcDurationS = obj.duration_s;
          if (typeof obj.path_deviation_m === "number") state.wcPathDevM = obj.path_deviation_m;
          if (typeof obj.collisions === "number") state.wcCollisions = obj.collisions;
          if (typeof obj.stops === "number") state.wcStops = obj.stops;
          if (typeof obj.jerks === "number") state.wcJerks = obj.jerks;
          if (typeof obj.near_collisions === "number") state.wcNearCollisions = obj.near_collisions;
          if (typeof obj.interventions === "number") state.wcInterventions = obj.interventions;
          if (typeof obj.avoidance === "number") state.wcAvoidance = obj.avoidance;
          if (typeof obj.task_success === "boolean") state.wcTaskSuccess = obj.task_success;
          if (typeof obj.comfort === "number") state.wcComfort = obj.comfort;
          if (typeof obj.anxiety === "number") state.wcAnxiety = obj.anxiety;
          if (typeof obj.fatigue === "number") state.wcFatigue = obj.fatigue;
          state.importedSeries = null;
          state.label = obj.episode_id || "Imported Wheelchair";
        } else if (obj && obj.autonomy_card && Array.isArray(obj.autonomy_card.devices)) {
          const devs = obj.autonomy_card.devices;
          const kDev = devs.find((d) => String(d.device_id).indexOf("Knee") >= 0);
          const aDev = devs.find((d) => String(d.device_id).indexOf("Ankle") >= 0);
          if (kDev && typeof kDev.mean_p === "number") state.kneeStance = kDev.mean_p;
          if (aDev && typeof aDev.mean_p === "number") state.ankleClearance = aDev.mean_p;
          state.importedSeries = null;
          state.label =
            (obj.autonomy_card.patient_id || "SUBJ_0000") +
            " - " +
            (obj.autonomy_card.timepoint || "Imported");
        } else {
          throw new Error("Expected zoe_swellmark_gam1_session_v1, Autonomy Card, ArmEpisode, or WheelchairEpisode JSON.");
        }
        syncUiControlsFromState();
        renderAll();
        closeImportModal();
        showToast("Loaded JSON telemetry into studio");
      } catch (err) {
        const errEl = document.getElementById("modalError");
        errEl.textContent = err.message || "Invalid JSON.";
        errEl.classList.remove("is-hidden");
      }
    });

    // Copy Research Note
    document.getElementById("btnCopyNote").addEventListener("click", () => {
      const m = computeFullModel();
      const note = [
        "Zoe Swellmark Autonomy Research Note - " + state.label + " [Phase: " + state.phase.toUpperCase() + "]",
        "Flags: advisory_only=True, clinical_action_authorized=False, cure_claim=False",
        "- KneeExo_V5:  mean=" + m.stats.knee_gait.mean_p.toFixed(2) + ", Good=" + Math.round(m.stats.knee_gait.a70 * 100) + "%, Mastery=" + m.stats.knee_gait.mastery_index.toFixed(2),
        "- AnkleExo_A1: mean=" + m.stats.ankle_gait.mean_p.toFixed(2) + ", Good=" + Math.round(m.stats.ankle_gait.a70 * 100) + "%, Mastery=" + m.stats.ankle_gait.mastery_index.toFixed(2),
        "- ArmRobot_R1: mean=" + m.stats.arm_reach.mean_p.toFixed(2) + ", Good=" + Math.round(m.stats.arm_reach.a70 * 100) + "%, Mastery=" + m.stats.arm_reach.mastery_index.toFixed(2),
        "- wc_drive:    mean=" + m.stats.wc_drive.mean_p.toFixed(2) + ", Good=" + Math.round(m.stats.wc_drive.a70 * 100) + "%, Mastery=" + m.stats.wc_drive.mastery_index.toFixed(2),
        "- Coupled_ADL: mean=" + m.stats.task_walk_carry_place.mean_p.toFixed(2) + ", Good=" + Math.round(m.stats.task_walk_carry_place.a70 * 100) + "%, Mastery=" + m.stats.task_walk_carry_place.mastery_index.toFixed(2)
      ].join("\n");
      copySafe(note);
      showToast("Copied advisory research note");
    });

    // Read-Only In-Page Inspection Modal (.P / APBF v1 .PBIN Hex / JSON)
    const apbfModal = document.getElementById("apbfPreviewModal");
    const btnPreviewApbf = document.getElementById("btnPreviewApbf");
    const btnCloseApbfModal = document.getElementById("btnCloseApbfModal");
    let lastFocusedBeforeApbf = null;

    function openApbfModal() {
      lastFocusedBeforeApbf = document.activeElement || btnPreviewApbf;
      renderApbfPreviewModal();
      apbfModal.removeAttribute("hidden");
      apbfModal.setAttribute("aria-hidden", "false");
      apbfModal.classList.add("is-open");
      if (btnCloseApbfModal && typeof btnCloseApbfModal.focus === "function") {
        btnCloseApbfModal.focus();
      }
    }

    function closeApbfModal() {
      apbfModal.classList.remove("is-open");
      apbfModal.setAttribute("aria-hidden", "true");
      const restoreTarget =
        lastFocusedBeforeApbf && typeof lastFocusedBeforeApbf.focus === "function"
          ? lastFocusedBeforeApbf
          : btnPreviewApbf;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
      lastFocusedBeforeApbf = null;
    }

    btnPreviewApbf.addEventListener("click", openApbfModal);
    btnCloseApbfModal.addEventListener("click", closeApbfModal);
    apbfModal.addEventListener("click", (ev) => {
      if (ev.target === apbfModal) {
        closeApbfModal();
      }
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape") return;
      if (apbfModal.classList.contains("is-open")) {
        ev.preventDefault();
        closeApbfModal();
      } else if (modal.classList.contains("is-open")) {
        ev.preventDefault();
        closeImportModal();
      }
    });

    const apbfTabs = Array.from(document.querySelectorAll("#apbfTabGroup button[data-apbf-tab]"));
    apbfTabs.forEach((tabBtn, idx) => {
      tabBtn.addEventListener("click", () => {
        state.apbfTab = tabBtn.getAttribute("data-apbf-tab") || "p";
        renderApbfPreviewModal();
      });
      tabBtn.addEventListener("keydown", (ev) => {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft" && ev.key !== "Home" && ev.key !== "End") {
          return;
        }
        ev.preventDefault();
        let nextIdx = idx;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % apbfTabs.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + apbfTabs.length) % apbfTabs.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = apbfTabs.length - 1;
        const nextTab = apbfTabs[nextIdx];
        if (nextTab) {
          nextTab.focus();
          nextTab.click();
        }
      });
    });

    let resizeRaf = 0;
    const scheduleResizeRedraw = () => {
      if (typeof window.requestAnimationFrame === "function") {
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        resizeRaf = window.requestAnimationFrame(() => {
          resizeRaf = 0;
          renderAll();
        });
      } else {
        renderAll();
      }
    };

    window.addEventListener("resize", scheduleResizeRedraw);
    window.addEventListener("load", renderAll);

    if (typeof window.ResizeObserver === "function") {
      const ro = new window.ResizeObserver(() => scheduleResizeRedraw());
      ["canvasBodyCurves", "canvasDomainComponents", "canvasDeviceBars", "canvasGreenDial"].forEach((cid) => {
        const el = document.getElementById(cid);
        if (el && el.parentElement) {
          ro.observe(el.parentElement);
        }
      });
    }
  }

  window.ZoeStudioApi = {
    getState: () => Object.assign({}, state),
    getRingState: () => ringBuffer.state(),
    computeFullModel
  };

  function init() {
    const initialFolio =
      window.ZoeTheme && typeof window.ZoeTheme.get === "function"
        ? window.ZoeTheme.get()
        : document.body && document.body.getAttribute("data-theme") === "vellum"
        ? "vellum"
        : "nocturnal";
    syncThemeVisuals(initialFolio);
    renderMicroScripts();
    bindEvents();
    syncUiControlsFromState();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
