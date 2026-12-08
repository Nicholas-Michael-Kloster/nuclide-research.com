(function () {
  "use strict";

  const Engine = globalThis.GEMEngine;
  const Presets = globalThis.GEMPresets;
  const CARTRIDGE = Presets.CARTRIDGE;
  const SNAPSHOTS = Presets.TELEMETRY_SNAPSHOTS;

  const THEMES = ["gem-color", "sm124-mono", "dark-nocturnal"];
  const THEME_LABELS = {
    "gem-color": "THEME: GEM COLOR",
    "sm124-mono": "THEME: SM124 1-BIT MONO",
    "dark-nocturnal": "THEME: DARK NOCTURNAL"
  };

  let isSyncingSiteTheme = false;
  let lastObservedSiteTheme = null;

  const AppState = {
    theme: "dark-nocturnal",
    aesLayout: "single",
    activeWindow: "vdi",
    compactWin: false,
    showClipOverlay: false,
    sessionId: "week3_day2",
    domain: "knee_gait",
    lens: "early",
    docView: "summary",
    selectedPFile: "S07W3D2K.P",
    customSliceOverride: null,
    hoverBar: null,
    streamTimer: null,
    ringCapacity: 20,
    ringBuffer: [],
    draggedWindowId: null,
    lastFocusedEl: null,
    lastAlertIcon: 1,
    alertLog: [
      "[BOOT] Mounted Autonomy Cartridge v1 (subj07, 4 sessions, 14 *.P files).",
      "[CAL] Verified pre-computed cohort telemetry snapshots loaded.",
      "[PARITY] Quality tiers (Acceptable / Good / High Mastery) active."
    ]
  };

  function getCanvasPalette() {
    if (AppState.theme === "sm124-mono") {
      return {
        bg: "#ffffff",
        surface: "#ffffff",
        ink: "#000000",
        grid: "#000000",
        col50: "#000000",
        col70: "#000000",
        col85: "#000000",
        stop: "#000000",
        warn: "#000000",
        activeDot: "#000000",
        inactiveDot: "#ffffff"
      };
    }
    if (AppState.theme === "dark-nocturnal") {
      return {
        bg: "#121820",
        surface: "#18222d",
        ink: "#ECE8DC",
        grid: "#6F8094",
        col50: "#5EDBD0",
        col70: "#72C7E3",
        col85: "#34D399",
        stop: "#F0BC5E",
        warn: "#F0BC5E",
        activeDot: "#F0BC5E",
        inactiveDot: "#18222d"
      };
    }
    return {
      bg: "#FAF8F2",
      surface: "#F4F1E8",
      ink: "#10161A",
      grid: "#5A6B75",
      col50: "#135A5F",
      col70: "#095570",
      col85: "#165C31",
      stop: "#78350F",
      warn: "#78350F",
      activeDot: "#78350F",
      inactiveDot: "#FAF8F2"
    };
  }

  function setModalOpen(backdropId, isOpen) {
    const el = document.getElementById(backdropId);
    if (!el) return;
    if (isOpen) {
      el.hidden = false;
      el.classList.add("open");
    } else {
      el.classList.remove("open");
      el.hidden = true;
    }
  }

  function isWindowVisible(winName) {
    return AppState.aesLayout === "tiled" || AppState.activeWindow === winName;
  }

  function pFileKeyFor(sessionId, domain) {
    const scode = {
      week2_day1: "W2D1",
      week2_day3: "W2D3",
      week3_day2: "W3D2",
      week4_day1: "W4D1"
    }[sessionId] || "W3D2";
    const dcode = {
      knee_gait: "K",
      ankle_gait: "A",
      arm_reach: "R",
      task_walk_carry_place: "T"
    }[domain] || "K";
    const candidate = "S07" + scode + dcode + ".P";
    if (CARTRIDGE.p_files[candidate]) return candidate;
    return "S07" + scode + "K.P";
  }

  function getActivePData() {
    if (AppState.customSliceOverride) {
      return AppState.customSliceOverride;
    }
    const fname = pFileKeyFor(AppState.sessionId, AppState.domain);
    AppState.selectedPFile = fname;
    const raw = CARTRIDGE.p_files[fname] || "";
    const parsed = Engine.parsePFile(raw);
    return {
      filename: fname,
      rawText: raw,
      patient: parsed.meta.patient,
      session: parsed.meta.session,
      p_type: parsed.meta.p_type,
      phase: parsed.meta.phase,
      vals: parsed.vals
    };
  }

  function getTelemetryForData(data) {
    const snap = !AppState.customSliceOverride || data.filename === "VECTOR10.P"
      ? SNAPSHOTS[data.filename]
      : null;
    if (snap) {
      return snap;
    }
    const vals = data.vals || [];
    const idx = Engine.computePreviewIndices(vals);
    const curve41 = [];
    for (let k = 0; k <= 40; k++) {
      curve41.push(Engine.computeTierCoverage(vals, k / 40).fraction);
    }
    return {
      n: vals.length,
      acceptable: idx.acceptable,
      good: idx.good,
      mastery: idx.mastery,
      uniformIndex: idx.uniformIndex,
      earlyIndex: idx.earlyIndex,
      lateIndex: idx.lateIndex,
      stats: idx.stats,
      curve41: curve41
    };
  }

  function createVdiPattern(ctx, kind, inkColor, bgColor) {
    const pCan = document.createElement("canvas");
    pCan.width = 8;
    pCan.height = 8;
    const pCtx = pCan.getContext("2d");
    pCtx.fillStyle = bgColor;
    pCtx.fillRect(0, 0, 8, 8);
    pCtx.fillStyle = inkColor;

    if (kind === "dots") {
      for (let y = 0; y < 8; y += 2) {
        for (let x = y % 4 === 0 ? 0 : 2; x < 8; x += 4) {
          pCtx.fillRect(x, y, 1.5, 1.5);
        }
      }
    } else if (kind === "diag") {
      for (let i = -8; i < 16; i += 4) {
        pCtx.beginPath();
        pCtx.moveTo(i, 8);
        pCtx.lineTo(i + 8, 0);
        pCtx.lineWidth = 1.5;
        pCtx.strokeStyle = inkColor;
        pCtx.stroke();
      }
    } else if (kind === "cross") {
      pCtx.strokeStyle = inkColor;
      pCtx.lineWidth = 1.15;
      pCtx.beginPath();
      pCtx.moveTo(0, 0);
      pCtx.lineTo(8, 8);
      pCtx.moveTo(8, 0);
      pCtx.lineTo(0, 8);
      pCtx.stroke();
    } else if (kind === "contour") {
      pCtx.globalAlpha = AppState.theme === "sm124-mono" ? 1 : 0.16;
      for (let y = 1; y < 8; y += 4) {
        for (let x = 1; x < 8; x += 4) {
          pCtx.fillRect(x, y, 1, 1);
        }
      }
      pCtx.globalAlpha = 1;
    } else {
      pCtx.fillRect(0, 0, 8, 8);
    }
    return ctx.createPattern(pCan, "repeat");
  }

  function drawVdiPolymarker(ctx, shape, x, y, r, fillCol, strokeCol) {
    ctx.save();
    ctx.fillStyle = fillCol;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.6;
    if (shape === "diamond") {
      ctx.beginPath();
      ctx.moveTo(x, y - r - 1);
      ctx.lineTo(x + r + 1, y);
      ctx.lineTo(x, y + r + 1);
      ctx.lineTo(x - r - 1, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (shape === "square") {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderVdiMainCanvas(data) {
    const canvas = document.getElementById("vdiMainCanvas");
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(280, Math.round(rect.width));
    const H = Math.max(220, Math.round(rect.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pal = getCanvasPalette();
    const isMono = AppState.theme === "sm124-mono";
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const tel = getTelemetryForData(data);
    const a50 = tel.acceptable;
    const a70 = tel.good;
    const a85 = tel.mastery;

    canvas.setAttribute(
      "aria-label",
      "VDI Workstation plot for " +
        data.filename +
        ": Acceptable " +
        (a50.fraction * 100).toFixed(1) +
        "%, Good " +
        (a70.fraction * 100).toFixed(1) +
        "%, High Mastery " +
        (a85.fraction * 100).toFixed(1) +
        "%"
    );

    const isStacked = W < 480;
    const barLeftX = 12;
    const barTopY = 26;
    const barBaseY = isStacked ? Math.floor(H * 0.43) : H - 42;
    const barChartH = Math.max(68, barBaseY - barTopY);
    const availLeftW = isStacked ? W - 24 : Math.floor(W * 0.41) - 20;

    ctx.fillStyle = pal.ink;
    ctx.font = "bold 11px monospace";
    ctx.fillText(W < 580 && !isStacked ? "v_bar() TIERS" : "v_bar() TIER COVERAGE", barLeftX, 16);

    const barGap = Math.max(10, Math.floor(availLeftW * 0.08));
    const barW = Math.max(26, Math.floor((availLeftW - barGap * 2) / 3));
    const compactSub = barW < 52;

    const bars = [
      { label: "0.50", sub: compactSub ? "Accept" : "Acceptable", frac: a50.fraction, pat: "dots", color: pal.col50 },
      { label: "0.70", sub: "Good", frac: a70.fraction, pat: "diag", color: pal.col70 },
      { label: "0.85", sub: "Mastery", frac: a85.fraction, pat: "cross", color: pal.col85 }
    ];

    bars.forEach(function (b, idx) {
      const bx = barLeftX + idx * (barW + barGap);
      const bh = Math.round(b.frac * barChartH);
      const by = barBaseY - bh;

      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, barTopY, barW, barChartH);

      if (bh > 0) {
        ctx.fillStyle = createVdiPattern(ctx, b.pat, b.color, pal.bg);
        ctx.fillRect(bx, by, barW, bh);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, barW, bh);
      }

      const pctStr = Math.round(b.frac * 100) + "%";
      const pctY = Math.max(barTopY + 14, by - 5);
      ctx.font = "bold 11px monospace";
      const tw = ctx.measureText(pctStr).width + 6;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(bx + barW / 2 - tw / 2, pctY - 10, tw, 13);
      ctx.fillStyle = pal.ink;
      ctx.textAlign = "center";
      ctx.fillText(pctStr, bx + barW / 2, pctY);
      ctx.font = "11px monospace";
      ctx.fillText(b.label, bx + barW / 2, barBaseY + 14);
      ctx.font = "10px monospace";
      ctx.fillText(b.sub, bx + barW / 2, barBaseY + 27);
    });
    ctx.textAlign = "left";

    const px0 = isStacked ? 16 : barLeftX + availLeftW + 22;
    const pw = Math.max(120, W - px0 - 16);
    const pTopY = isStacked ? barBaseY + 56 : barTopY;
    const pBaseY = H - 40;
    const pChartH = Math.max(72, pBaseY - pTopY);

    ctx.fillStyle = pal.ink;
    ctx.font = "bold 11px monospace";
    ctx.fillText(W < 580 && !isStacked ? "v_pline() PROFILE" : "v_pline() QUALITY PROFILE", px0, pTopY - 10);

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px0, pTopY, pw, pChartH);

    ctx.save();
    ctx.setLineDash([2, 4]);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    [0.25, 0.50, 0.75].forEach(function (g) {
      const gy = pBaseY - g * pChartH;
      ctx.beginPath();
      ctx.moveTo(px0, gy);
      ctx.lineTo(px0 + pw, gy);
      ctx.stroke();
    });

    [0.50, 0.70, 0.85].forEach(function (t) {
      const tx = px0 + t * pw;
      ctx.beginPath();
      ctx.moveTo(tx, pTopY);
      ctx.lineTo(tx, pBaseY);
      ctx.stroke();
      ctx.fillStyle = pal.ink;
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(t.toFixed(2), tx, pBaseY + 14);
    });
    ctx.restore();
    ctx.textAlign = "left";

    const curve = tel.curve41;
    ctx.beginPath();
    ctx.moveTo(px0, pBaseY);
    for (let k = 0; k <= 40; k++) {
      const bar = k / 40;
      const frac = curve[k] !== undefined ? curve[k] : 0;
      ctx.lineTo(px0 + bar * pw, pBaseY - frac * pChartH);
    }
    ctx.lineTo(px0 + pw, pBaseY);
    ctx.closePath();
    ctx.fillStyle = createVdiPattern(ctx, "contour", AppState.lens === "late" ? pal.col85 : pal.col70, pal.bg);
    ctx.fill();

    ctx.beginPath();
    for (let k = 0; k <= 40; k++) {
      const bar = k / 40;
      const frac = curve[k] !== undefined ? curve[k] : 0;
      const cx = px0 + bar * pw;
      const cy = pBaseY - frac * pChartH;
      if (k === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = AppState.lens === "late" ? pal.col85 : pal.col70;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    [
      { bar: 0.50, frac: a50.fraction, shape: "circle", fill: isMono ? pal.bg : pal.col50 },
      { bar: 0.70, frac: a70.fraction, shape: "diamond", fill: isMono ? pal.ink : pal.col70 },
      { bar: 0.85, frac: a85.fraction, shape: "square", fill: isMono ? pal.bg : pal.col85 }
    ].forEach(function (mk) {
      drawVdiPolymarker(
        ctx,
        mk.shape,
        px0 + mk.bar * pw,
        pBaseY - mk.frac * pChartH,
        3.3,
        mk.fill,
        pal.ink
      );
    });

    if (AppState.hoverBar !== null) {
      const ht = Engine.clamp01(AppState.hoverBar);
      const kIdx = Math.min(40, Math.max(0, Math.round(ht * 40)));
      const hFrac = curve[kIdx] !== undefined ? curve[kIdx] : 0;
      const hx = px0 + ht * pw;
      const hy = pBaseY - hFrac * pChartH;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = pal.stop;
      ctx.beginPath();
      ctx.moveTo(hx, pTopY);
      ctx.lineTo(hx, pBaseY);
      ctx.moveTo(px0, hy);
      ctx.lineTo(px0 + pw, hy);
      ctx.stroke();
      ctx.restore();
      drawVdiPolymarker(ctx, "circle", hx, hy, 4.2, pal.stop, pal.ink);
    }

    ctx.fillStyle = pal.ink;
    ctx.font = "10px monospace";
    ctx.fillText("0.0", px0, pBaseY + 14);
    if (pw >= 210) {
      ctx.textAlign = "right";
      ctx.fillText("1.0", px0 + pw, pBaseY + 14);
    }
    ctx.textAlign = "center";
    ctx.fillText("Quality Bar ->", px0 + pw / 2, pBaseY + 28);
    ctx.textAlign = "left";

    if (AppState.showClipOverlay) {
      ctx.save();
      ctx.strokeStyle = pal.stop;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(6, 6, Math.floor(W * 0.64), H - 12);
      ctx.strokeRect(Math.floor(W * 0.64) + 4, 58, Math.floor(W * 0.34), H - 64);
      ctx.fillStyle = pal.bg;
      ctx.fillRect(Math.floor(W * 0.64) + 6, 8, Math.floor(W * 0.34) - 4, 46);
      ctx.strokeRect(Math.floor(W * 0.64) + 6, 8, Math.floor(W * 0.34) - 4, 46);
      ctx.fillStyle = pal.stop;
      ctx.font = "bold 10px monospace";
      ctx.fillText("ACC MASKED", Math.floor(W * 0.64) + 11, 24);
      ctx.fillText("WF_FIRST/NEXT", Math.floor(W * 0.64) + 11, 40);
      ctx.restore();
    }

    canvas._plotBounds = { px0: px0, pw: pw, topY: pTopY, baseY: pBaseY };
  }

  function renderTrendCanvas() {
    const canvas = document.getElementById("vdiTrendCanvas");
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return;

    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(260, Math.round(rect.width));
    const H = Math.max(220, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pal = getCanvasPalette();
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    const sessions = CARTRIDGE.profile.sessions;
    const dom = AppState.domain;
    document.getElementById("trendDomainTag").textContent = dom;

    const points = sessions.map(function (s, idx) {
      const grp = s.summary.per_event_group.find(function (g) {
        return g.p_type === dom;
      }) || s.summary.per_event_group[0];
      return {
        sid: s.session_id,
        short: s.session_id.replace("week", "W").replace("_day", "D"),
        goodRate: grp.tier_coverage.good,
        kEarly: grp.mastery_index.early,
        kLate: grp.mastery_index.late,
        active: !AppState.customSliceOverride && s.session_id === AppState.sessionId,
        idx: idx
      };
    });

    const padL = 38;
    const padR = 34;
    const topY = 28;
    const baseY = H - 40;
    const pw = Math.max(100, W - padL - padR);
    const ph = Math.max(80, baseY - topY);

    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padL, topY, pw, ph);

    [0.30, 0.60, 0.80].forEach(function (yVal) {
      const gy = baseY - yVal * ph;
      ctx.save();
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = pal.grid;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pal.ink;
      ctx.font = "10px monospace";
      ctx.fillText(Math.round(yVal * 100) + "%", 4, gy + 3);
    });

    function xAt(i) {
      return padL + (points.length === 1 ? pw / 2 : (i / (points.length - 1)) * pw);
    }

    ctx.beginPath();
    points.forEach(function (pt, i) {
      const cx = xAt(i);
      const cy = baseY - pt.goodRate * ph;
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.strokeStyle = pal.col70;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    points.forEach(function (pt, i) {
      const kv = AppState.lens === "late" ? pt.kLate : pt.kEarly;
      const cx = xAt(i);
      const cy = baseY - kv * ph;
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.strokeStyle = pal.col85;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    points.forEach(function (pt, i) {
      const cx = xAt(i);
      const cyA = baseY - pt.goodRate * ph;
      const kv = AppState.lens === "late" ? pt.kLate : pt.kEarly;
      const cyK = baseY - kv * ph;

      if (pt.active) {
        ctx.save();
        ctx.strokeStyle = pal.stop;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.arc(cx, cyA, 8.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = pt.active ? pal.activeDot : pal.inactiveDot;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cyA, pt.active ? 5.5 : 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawVdiPolymarker(
        ctx,
        "diamond",
        cx,
        cyK,
        3.2,
        AppState.theme === "sm124-mono" ? pal.bg : pal.col85,
        pal.ink
      );

      ctx.fillStyle = pal.ink;
      ctx.font = pt.active ? "bold 11px monospace" : "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText(pt.short, cx, baseY + 16);
      ctx.font = "9px monospace";
      ctx.fillText(
        (W < 380 ? "" : "Good:") + Math.round(pt.goodRate * 100) + "%",
        cx,
        baseY + 29
      );
    });
    ctx.textAlign = "left";

    canvas.setAttribute(
      "aria-label",
      "Longitudinal trajectory for " +
        dom +
        ": " +
        points
          .map(function (pt) {
            return pt.short + " Good " + Math.round(pt.goodRate * 100) + "%";
          })
          .join(", ")
    );

    ctx.font = "10px monospace";
    if (W < 430) {
      ctx.fillStyle = pal.col70;
      ctx.fillText("* Good (0.70)", padL, 17);
      ctx.fillStyle = pal.col85;
      ctx.textAlign = "right";
      ctx.fillText("# Mastery (" + AppState.lens + ")", W - 8, 17);
      ctx.textAlign = "left";
    } else {
      ctx.fillStyle = pal.col70;
      ctx.fillText("* Solid: Good Tier (0.70)", padL + 4, 17);
      ctx.fillStyle = pal.col85;
      ctx.textAlign = "right";
      ctx.fillText("# Dashed: Mastery (" + AppState.lens + ")", padL + pw, 17);
      ctx.textAlign = "left";
    }
  }

  function renderProtocolRules(data, tel) {
    const vals = data.vals;
    const a50 = tel.acceptable.fraction;
    const a70 = tel.good.fraction;
    const a85 = tel.mastery.fraction;
    const instabCount = vals.filter(function (v) {
      return v <= 0.0001;
    }).length;
    const isArm = data.p_type === "arm_reach";
    const isTask = data.p_type === "task_walk_carry_place";

    const rules = [
      {
        id: "S1",
        name: "Acute Safety Drop",
        sev: "stop",
        fired: instabCount >= 2 || a50 < 0.40,
        detail: "Instabilities=" + instabCount + ", Acceptable=" + (a50 * 100).toFixed(0) + "%. Pause simulation if Acceptable drops below 40% or instability."
      },
      {
        id: "S2",
        name: "Session Safety Floor",
        sev: "stop",
        fired: vals.length >= 15 && a50 < (isArm ? 0.50 : 0.60),
        detail: "Floor " + (isArm ? 50 : 60) + "% required; current " + (a50 * 100).toFixed(0) + "%. Regress difficulty if breached."
      },
      {
        id: "Q1",
        name: "Early Mid-Bar Coverage",
        sev: "wait",
        fired: AppState.lens === "early" && a70 < 0.30,
        detail: "Early lens Good=" + (a70 * 100).toFixed(0) + "% (<30% triggers +assist or slower target speed)."
      },
      {
        id: "Q2",
        name: "Late Mid-Quality Plateau",
        sev: "wait",
        fired: AppState.lens === "late" && a70 >= 0.50 && a70 <= 0.70 && a85 < 0.20,
        detail: "Checks Good in [50%,70%] with High Mastery < 20% (cue symmetry / refine assist timing)."
      },
      {
        id: "P1",
        name: "Difficulty Progression",
        sev: "note",
        fired: a70 > 0.70 && a85 > 0.30 && instabCount === 0,
        detail: "Good=" + (a70 * 100).toFixed(0) + "% (>70%) & High Mastery=" + (a85 * 100).toFixed(0) + "% (>30%). Ready for +speed / -assist."
      },
      {
        id: "P2/P3",
        name: isTask ? "ADL Task Progression (P3)" : "Phase Lens Shift (P2)",
        sev: "note",
        fired: isTask
          ? a70 > 0.60 && instabCount === 0
          : AppState.lens === "early" && a70 > 0.60 && instabCount === 0,
        detail: isTask
          ? "Walk-carry-place Good=" + (a70 * 100).toFixed(0) + "% (>60%): ready for dual-task or shelf height."
          : "Early lens Good=" + (a70 * 100).toFixed(0) + "% (>60% clean): eligible to shift to Late Mastery lens."
      }
    ];

    const container = document.getElementById("rulesMatrixContainer");
    const activeIds = [];
    const nodes = rules.map(function (r) {
      if (r.fired) activeIds.push(r.id);

      const card = document.createElement("div");
      card.className = "rule-card" + (r.fired ? " fired-" + r.sev : "");

      const head = document.createElement("div");
      head.className = "rule-head";

      const titleSpan = document.createElement("span");
      titleSpan.textContent = "[" + r.id + "] " + r.name;

      const badgeSpan = document.createElement("span");
      badgeSpan.className = "rule-badge" + (r.fired ? " active" : "");
      badgeSpan.textContent = r.fired ? "TRIGGERED" : "CLEAR";

      head.appendChild(titleSpan);
      head.appendChild(badgeSpan);

      const detailDiv = document.createElement("div");
      detailDiv.className = "rule-detail";
      detailDiv.textContent = r.detail;

      card.appendChild(head);
      card.appendChild(detailDiv);
      return card;
    });

    container.replaceChildren.apply(container, nodes);

    document.getElementById("activeRulesSummary").textContent =
      activeIds.length > 0
        ? "Advisory Protocol Flags: " + activeIds.join(", ")
        : "All Advisory Safety & Plateau Flags Clear";
  }

  function formatCpmReport(data, tel) {
    const vals = data.vals;
    const n = vals.length;
    const a50 = tel.acceptable;
    const a70 = tel.good;
    const a85 = tel.mastery;

    const bins = [0, 0, 0, 0, 0];
    const labels = ["0.00-0.40", "0.40-0.55", "0.55-0.70", "0.70-0.85", "0.85-1.00"];
    vals.forEach(function (v) {
      const b = v < 0.40 ? 0 : v < 0.55 ? 1 : v < 0.70 ? 2 : v < 0.85 ? 3 : 4;
      bins[b]++;
    });

    let out = "A>AUTONOMY " + data.filename + "\n";
    out += "============================================================\n";
    out += "AUTONOMY.COM CONSOLE  |  Subject: " + data.patient.padEnd(8) + "  Session: " + data.session + "\n";
    out += "Slice: " + data.p_type.padEnd(22) + "  Lens: " + AppState.lens.toUpperCase().padEnd(6) + "  Events: " + n + "\n";
    out += "Notice: Advisory only. Not a cleared medical device.\n";
    out += "------------------------------------------------------------\n";
    out += "  Acceptable (0.50) : " + String(a50.count).padStart(4) + " / " + String(n).padEnd(4) + "  (" + (a50.fraction * 100).toFixed(1) + "%)\n";
    out += "  Good       (0.70) : " + String(a70.count).padStart(4) + " / " + String(n).padEnd(4) + "  (" + (a70.fraction * 100).toFixed(1) + "%)\n";
    out += "  Mastery    (0.85) : " + String(a85.count).padStart(4) + " / " + String(n).padEnd(4) + "  (" + (a85.fraction * 100).toFixed(1) + "%)\n";
    out += "  Uniform=" + tel.uniformIndex.toFixed(4) + " | Early=" + tel.earlyIndex.toFixed(4) + " | Late=" + tel.lateIndex.toFixed(4) + "\n";
    out += "------------------------------------------------------------\n";
    out += "Episode Score Distribution Histogram:\n";
    for (let i = 0; i < 5; i++) {
      const stars = n > 0 ? Math.round((bins[i] * 28) / n) : 0;
      out += "  " + labels[i] + " [" + String(bins[i]).padStart(3) + "]: " + "*".repeat(stars) + "\n";
    }
    out += "============================================================\n";
    return out;
  }

  function drawGemAlertIcon(iconCode) {
    const can = document.getElementById("gemAlertIconCanvas");
    if (!can) return;
    const code = iconCode || 1;
    AppState.lastAlertIcon = code;
    const dpr = window.devicePixelRatio || 1;
    can.width = Math.round(40 * dpr);
    can.height = Math.round(40 * dpr);
    const ctx = can.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pal = getCanvasPalette();
    const isMono = AppState.theme === "sm124-mono";

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, 40, 40);

    ctx.fillStyle = pal.surface || pal.bg;
    ctx.fillRect(2, 2, 36, 36);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    ctx.strokeRect(1.5, 1.5, 37, 37);

    if (code === 3) {
      ctx.fillStyle = pal.stop;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(13, 4);
      ctx.lineTo(27, 4);
      ctx.lineTo(36, 13);
      ctx.lineTo(36, 27);
      ctx.lineTo(27, 36);
      ctx.lineTo(13, 36);
      ctx.lineTo(4, 27);
      ctx.lineTo(4, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = isMono ? pal.bg : pal.col70;
      ctx.lineWidth = 1;
      ctx.strokeRect(9.5, 14.5, 21, 11);

      ctx.fillStyle = pal.bg;
      ctx.font = "bold 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("STOP", 20, 23.5);
    } else if (code === 2) {
      ctx.fillStyle = pal.warn;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, 4);
      ctx.lineTo(36, 20);
      ctx.lineTo(20, 36);
      ctx.lineTo(4, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isMono ? pal.bg : pal.col70;
      ctx.fillRect(18, 6, 4, 2);
      ctx.fillRect(18, 32, 4, 2);

      ctx.fillStyle = pal.bg;
      ctx.font = "bold 19px monospace";
      ctx.textAlign = "center";
      ctx.fillText("?", 20, 26.5);
    } else {
      ctx.fillStyle = pal.col70;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 2;
      ctx.fillRect(5, 5, 30, 30);
      ctx.strokeRect(5, 5, 30, 30);

      ctx.strokeStyle = isMono ? pal.bg : pal.col50;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(8, 8, 24, 24);

      ctx.fillStyle = isMono ? pal.bg : pal.warn;
      ctx.fillRect(8, 8, 4, 4);
      ctx.fillRect(28, 8, 4, 4);

      ctx.fillStyle = pal.bg;
      ctx.font = "bold 21px monospace";
      ctx.textAlign = "center";
      ctx.fillText("!", 20, 27.5);
    }
    ctx.textAlign = "left";
  }

  function showGemFormAlert(gemString, onButtonSelect) {
    const m = gemString.match(/^\[(\d)\]\[([^\]]*)\]\[([^\]]*)\]$/);
    const icon = m ? parseInt(m[1], 10) : 1;
    const lines = m ? m[2].split("|") : [gemString];
    const buttons = m ? m[3].split("|") : [" OK "];

    drawGemAlertIcon(icon);
    const linesEl = document.getElementById("gemAlertLines");
    const lineNodes = lines.map(function (ln) {
      const div = document.createElement("div");
      div.textContent = ln;
      return div;
    });
    linesEl.replaceChildren.apply(linesEl, lineNodes);

    document.getElementById("gemRawStringPreview").textContent = "form_alert(1, ADDR(\"" + gemString + "\"));";

    const btnsEl = document.getElementById("gemAlertButtons");
    const btnNodes = buttons.map(function (bLabel, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gem-alert-btn" + (idx === 0 ? " default-btn" : "");
      btn.textContent = bLabel.trim();
      btn.addEventListener("click", function () {
        setModalOpen("gemAlertBackdrop", false);
        if (onButtonSelect) onButtonSelect(idx + 1, bLabel.trim());
      });
      return btn;
    });
    btnsEl.replaceChildren.apply(btnsEl, btnNodes);

    setModalOpen("gemAlertBackdrop", true);
  }

  function computeSliderEpisodeScore() {
    const v1 = parseFloat(document.getElementById("rngParam1").value);
    const mShare = parseFloat(document.getElementById("rngParam2").value);
    const asymComp = parseFloat(document.getElementById("rngParam3").value);
    const phaseErr = parseFloat(document.getElementById("rngParam4").value);
    const comfort = parseFloat(document.getElementById("rngParam5").value);
    const discomfort = Engine.clamp01(1.0 - comfort) * 0.45;
    const isEarly = AppState.lens === "early";

    const targetShare = AppState.domain === "arm_reach" ? (isEarly ? 0.50 : 0.70) : (isEarly ? 0.45 : 0.65);
    document.getElementById("valParam1").textContent =
      AppState.domain === "arm_reach" ? "Err " + (v1 * 3.0).toFixed(2) + " cm" : v1.toFixed(2) + " m/s";
    document.getElementById("valParam2").textContent = mShare.toFixed(2) + " (target=" + targetShare.toFixed(2) + ")";
    document.getElementById("valParam3").textContent = asymComp.toFixed(2);
    document.getElementById("valParam4").textContent = phaseErr.toFixed(2);
    document.getElementById("valParam5").textContent = "Comfort " + comfort.toFixed(2) + " / Discomfort " + discomfort.toFixed(2);

    /* Bounded UI scenario preview (proprietary C99 calibration kernel available under Open Edition) */
    const perfPreview = AppState.domain === "arm_reach"
      ? Engine.clamp01(1.0 - v1 * 0.55)
      : Engine.clamp01(1.0 - Math.abs(v1 - 0.60) * 1.45);
    const effortPreview = Engine.clamp01(1.0 - Math.abs(mShare - targetShare) * 1.35);
    const symPreview = Engine.clamp01(1.0 - asymComp * 1.25);
    const timingPreview = Engine.clamp01(1.0 - phaseErr * 2.10);
    const comfortPreview = Engine.clamp01(0.5 * comfort + 0.5 * (1.0 - discomfort));

    const previewScore = Engine.clamp01(
      (perfPreview + effortPreview + symPreview + timingPreview + comfortPreview) / 5.0
    );
    document.getElementById("livePreviewScore").textContent = "Preview Score = " + previewScore.toFixed(4);
    return previewScore;
  }

  function pushRingEpisode(pVal, instab, silentModal) {
    const cap = AppState.domain === "arm_reach" ? 10 : 20;
    AppState.ringCapacity = cap;
    AppState.ringBuffer.push({ p: instab ? 0.0 : Engine.clamp01(pVal), instab: !!instab });
    while (AppState.ringBuffer.length > cap) {
      AppState.ringBuffer.shift();
    }

    const n = AppState.ringBuffer.length;
    const pArr = AppState.ringBuffer.map(function (e) {
      return e.p;
    });
    const instabCnt = AppState.ringBuffer.filter(function (e) {
      return e.instab;
    }).length;
    const a50 = Engine.computeTierCoverage(pArr, 0.50).fraction;
    const a70 = Engine.computeTierCoverage(pArr, 0.70).fraction;
    const a85 = Engine.computeTierCoverage(pArr, 0.85).fraction;

    let gemAlert = null;
    if (instab || (n >= Math.min(5, cap) && a50 < 0.40) || instabCnt >= 2) {
      gemAlert = "[3][S1 ACUTE SAFETY DROP|Window Acceptable = " + Math.round(a50 * 100) + "% (Instab: " + instabCnt + ")|Pause simulation & check brace/comfort.][ PAUSE | +ASSIST ]";
    } else if (n >= cap && AppState.lens === "early" && a70 < 0.30) {
      gemAlert = "[2][Q1 QUALITY OPTIMIZATION|Window Good = " + Math.round(a70 * 100) + "% (<30%)|Increase assist or lower speed.][ +ASSIST | HOLD ]";
    } else if (n >= cap && AppState.lens === "late" && a70 > 0.80 && a85 > 0.50) {
      gemAlert = "[1][P1 MASTERY PROGRESSION|Good = " + Math.round(a70 * 100) + "%  Mastery = " + Math.round(a85 * 100) + "%|Ready to trial -assist or +speed.][ ADVANCE | KEEP ]";
    }

    if (gemAlert) {
      AppState.alertLog.unshift("[ALERT] " + gemAlert);
      if (!silentModal) {
        if (AppState.streamTimer) toggleAutoStream(false);
        showGemFormAlert(gemAlert, function (btnIdx, label) {
          AppState.alertLog.unshift("[ADVISORY] Selected [" + label + "] on modal response (#" + btnIdx + ").");
          if (label === "+ASSIST") {
            AppState.lens = "early";
            document.getElementById("rngParam3").value = "0.05";
          } else if (label === "ADVANCE") {
            AppState.lens = "late";
          }
          renderAll();
        });
      }
    }
    renderLiveRingUI();
  }

  function renderLiveSparkCanvas(pArr, cap) {
    if (!isWindowVisible("live")) return;
    const can = document.getElementById("liveSparkCanvas");
    if (!can || !can.parentElement) return;
    const r = can.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const W = r.width >= 20 ? Math.max(240, Math.round(r.width)) : 520;
    const H = r.height >= 20 ? Math.max(95, Math.round(r.height)) : 135;
    can.width = Math.round(W * dpr);
    can.height = Math.round(H * dpr);

    const ctx = can.getContext("2d");
    const pal = getCanvasPalette();
    const isMono = AppState.theme === "sm124-mono";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = pal.surface || pal.bg;
    ctx.fillRect(1, 1, W - 2, 20);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(1, 1, W - 2, H - 2);
    ctx.beginPath();
    ctx.moveTo(1, 21);
    ctx.lineTo(W - 1, 21);
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = "bold 10px monospace";
    ctx.fillText("v_pline() RING SPARKLINE (W=" + cap + ")", 8, 14);
    ctx.fillStyle = pal.col70;
    ctx.textAlign = "right";
    ctx.fillText("0.50 | 0.70 | 0.85", W - 8, 14);
    ctx.textAlign = "left";

    const padL = 34;
    const padR = 14;
    const topY = 28;
    const baseY = H - 14;
    const plotW = Math.max(120, W - padL - padR);
    const plotH = Math.max(48, baseY - topY);

    const tiers = [
      { val: 0.50, label: "0.50", col: pal.col50 },
      { val: 0.70, label: "0.70", col: pal.col70 },
      { val: 0.85, label: "0.85", col: pal.col85 }
    ];

    tiers.forEach(function (t) {
      const ty = baseY - t.val * plotH;
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = t.col;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, ty);
      ctx.lineTo(padL + plotW, ty);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = t.col;
      ctx.font = "9px monospace";
      ctx.fillText(t.label, 5, ty + 3);
    });

    const n = pArr.length;
    if (n > 0) {
      const coords = pArr.map(function (v, idx) {
        const cx = padL + (cap <= 1 ? 0 : (idx / (cap - 1)) * plotW);
        const cy = baseY - Engine.clamp01(v) * plotH;
        return { x: cx, y: cy, v: v, instab: !!(AppState.ringBuffer[idx] && AppState.ringBuffer[idx].instab) };
      });

      if (coords.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(coords[0].x, baseY);
        coords.forEach(function (pt) {
          ctx.lineTo(pt.x, pt.y);
        });
        ctx.lineTo(coords[coords.length - 1].x, baseY);
        ctx.closePath();
        ctx.fillStyle = createVdiPattern(ctx, "dots", pal.col50, pal.bg);
        ctx.fill();
      }

      ctx.beginPath();
      coords.forEach(function (pt, idx) {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = pal.col70;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      coords.forEach(function (pt) {
        if (pt.instab) {
          ctx.fillStyle = pal.stop;
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 1.2;
          ctx.fillRect(pt.x - 3.5, pt.y - 3.5, 7, 7);
          ctx.strokeRect(pt.x - 3.5, pt.y - 3.5, 7, 7);
          if (isMono) {
            ctx.strokeStyle = pal.bg;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pt.x - 2, pt.y - 2);
            ctx.lineTo(pt.x + 2, pt.y + 2);
            ctx.moveTo(pt.x + 2, pt.y - 2);
            ctx.lineTo(pt.x - 2, pt.y + 2);
            ctx.stroke();
          }
        } else if (isMono) {
          if (pt.v >= 0.85) {
            drawVdiPolymarker(ctx, "diamond", pt.x, pt.y, 3.2, pal.ink, pal.ink);
          } else {
            drawVdiPolymarker(ctx, "circle", pt.x, pt.y, 2.9, pt.v >= 0.70 ? pal.ink : pal.bg, pal.ink);
          }
        } else {
          ctx.fillStyle = pt.v >= 0.85 ? pal.col85 : pt.v >= 0.70 ? pal.col70 : pal.warn;
          ctx.strokeStyle = pal.ink;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.v >= 0.85 ? 3.4 : 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      });
    } else {
      ctx.fillStyle = pal.grid;
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("RING BUFFER EMPTY - PUSH EPISODE OR AUTO-STREAM", padL + plotW / 2, topY + plotH / 2 + 3);
      ctx.textAlign = "left";
    }
  }

  function renderLiveRingUI() {
    const cap = AppState.domain === "arm_reach" ? 10 : 20;
    document.getElementById("ringHeaderTitle").textContent =
      "SLIDING WINDOW MONITOR (W=" + cap + " " + (AppState.domain === "arm_reach" ? "REACHES" : "CYCLES") + ")";

    const n = AppState.ringBuffer.length;
    const pArr = AppState.ringBuffer.map(function (e) {
      return e.p;
    });
    const instabCnt = AppState.ringBuffer.filter(function (e) {
      return e.instab;
    }).length;
    document.getElementById("ringWindowStats").textContent = "Count: " + n + "/" + cap + " | Instab: " + instabCnt;
    document.getElementById("ringLensTag").textContent = AppState.lens.toUpperCase() + " LENS";

    document.getElementById("winA50").textContent = n ? (Engine.computeTierCoverage(pArr, 0.50).fraction * 100).toFixed(0) + "%" : "--";
    document.getElementById("winA70").textContent = n ? (Engine.computeTierCoverage(pArr, 0.70).fraction * 100).toFixed(0) + "%" : "--";
    document.getElementById("winA85").textContent = n ? (Engine.computeTierCoverage(pArr, 0.85).fraction * 100).toFixed(0) + "%" : "--";

    const grid = document.getElementById("ringCellsGrid");
    const cellNodes = [];
    for (let i = 0; i < cap; i++) {
      const cell = document.createElement("div");
      if (i < n) {
        const item = AppState.ringBuffer[i];
        cell.className = "ring-cell" + (item.instab ? " instab" : item.p >= 0.70 ? " high" : "");
        cell.textContent = item.instab ? "FAULT" : item.p.toFixed(2);
      } else {
        cell.className = "ring-cell ring-cell--empty";
        cell.textContent = "--";
      }
      cellNodes.push(cell);
    }
    grid.replaceChildren.apply(grid, cellNodes);

    renderLiveSparkCanvas(pArr, cap);

    const logEl = document.getElementById("liveAlertLog");
    const logNodes = AppState.alertLog.slice(0, 18).map(function (entry) {
      const d = document.createElement("div");
      d.className = "log-entry";
      d.textContent = entry;
      return d;
    });
    logEl.replaceChildren.apply(logEl, logNodes);
  }

  function toggleAutoStream(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !AppState.streamTimer;
    if (!next && AppState.streamTimer) {
      clearInterval(AppState.streamTimer);
      AppState.streamTimer = null;
    } else if (next && !AppState.streamTimer) {
      AppState.streamTimer = setInterval(function () {
        const base = computeSliderEpisodeScore();
        const jitter = (Math.random() - 0.5) * 0.06;
        pushRingEpisode(Engine.clamp01(base + jitter), false, false);
      }, 800);
    }
    const streamBtn = document.getElementById("btnToggleStream");
    streamBtn.textContent = "Auto-Stream: " + (AppState.streamTimer ? "ON" : "OFF");
    streamBtn.classList.toggle("selected", !!AppState.streamTimer);
    streamBtn.setAttribute("aria-pressed", AppState.streamTimer ? "true" : "false");
  }

  function getActiveJsonPayload() {
    const sessObj = CARTRIDGE.profile.sessions.find(function (s) {
      return s.session_id === AppState.sessionId;
    }) || CARTRIDGE.profile.sessions[2];

    if (AppState.docView === "summary") {
      return JSON.stringify(sessObj.summary, null, 2);
    }
    if (AppState.docView === "event") {
      const ev = CARTRIDGE.sample_events[AppState.domain] || CARTRIDGE.sample_events.knee_gait;
      return JSON.stringify(ev, null, 2);
    }
    if (AppState.docView === "profile") {
      return JSON.stringify(CARTRIDGE.profile, null, 2);
    }
    if (AppState.docView === "schema") {
      return JSON.stringify(Presets.AUTONOMY_SCHEMA_SUMMARY, null, 2);
    }
    if (AppState.docView === "vector10") {
      return JSON.stringify(Engine.evaluateVector10(), null, 2);
    }
    return Presets.VDI_AES_ARCH_NOTES;
  }

  function renderInspectorPanel() {
    const ev = Engine.evaluateVector10();

    const chipsEl = document.getElementById("vec10InputChips");
    const chipNodes = ev.vector.map(function (val, idx) {
      const span = document.createElement("span");
      span.className = "vector-chip";
      span.textContent = "s[" + idx + "]=" + val.toFixed(2) + " (.P8:" + ev.p8[idx] + ")";
      return span;
    });
    chipsEl.replaceChildren.apply(chipsEl, chipNodes);

    document.getElementById("vec10Mean").textContent = ev.meanP.toFixed(6);
    document.getElementById("vec10Count").textContent = "n = " + ev.n;
    document.getElementById("vec10ATau").textContent =
      ev.acceptableFraction.toFixed(1) + " / " + ev.goodFraction.toFixed(1) + " / " + ev.masteryFraction.toFixed(1);
    document.getElementById("vec10KUniform").textContent = ev.uniformIndex.toFixed(6);
    document.getElementById("vec10K21").textContent = ev.earlyIndex.toFixed(4) + " / " + ev.lateIndex.toFixed(4);
    document.getElementById("vec10P8Count").textContent = ev.p8.length + " bytes";
    document.getElementById("vec10P8Array").textContent = "[" + ev.p8.join(", ") + "]";

    const tbody = document.getElementById("vec10KernelTableBody");
    const colLabels = ["Step", "Bar", "Passing Count", "Coverage", "Tier Band"];
    const rows = ev.grid21.map(function (row) {
      const tr = document.createElement("tr");
      const cells = [
        String(row.k),
        row.threshold.toFixed(2),
        row.count + " / " + ev.n,
        row.fraction.toFixed(4),
        row.tierLabel
      ];
      cells.forEach(function (txt, cIdx) {
        const td = document.createElement("td");
        td.setAttribute("data-label", colLabels[cIdx]);
        td.textContent = txt;
        tr.appendChild(td);
      });
      return tr;
    });
    tbody.replaceChildren.apply(tbody, rows);

    const constEl = document.getElementById("constitutionGrid");
    const constNodes = Object.keys(Engine.CONSTITUTION).map(function (k) {
      const div = document.createElement("div");
      div.className = "const-flag";
      const kSpan = document.createElement("span");
      kSpan.textContent = k;
      const vSpan = document.createElement("strong");
      vSpan.textContent = String(Engine.CONSTITUTION[k]);
      div.appendChild(kSpan);
      div.appendChild(vSpan);
      return div;
    });
    constEl.replaceChildren.apply(constEl, constNodes);

    document.getElementById("sdkCodeViewer").textContent = getActiveJsonPayload();
  }

  function syncGlobalSiteTheme(targetSiteTheme) {
    if (targetSiteTheme !== "vellum" && targetSiteTheme !== "nocturnal") return;
    lastObservedSiteTheme = targetSiteTheme;
    const currentBodyTheme = document.body ? document.body.getAttribute("data-theme") : null;
    if (currentBodyTheme === targetSiteTheme) return;

    isSyncingSiteTheme = true;
    try {
      if (document.body) {
        document.body.setAttribute("data-theme", targetSiteTheme);
      }
      try {
        if (window.localStorage) {
          window.localStorage.setItem("zoe_folio_theme", targetSiteTheme);
        }
      } catch (_storageErr) {
        /* localStorage unavailable */
      }
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: targetSiteTheme } }));
      }
    } finally {
      isSyncingSiteTheme = false;
    }
  }

  function setGemTheme(themeName, fromSiteSync) {
    if (THEMES.indexOf(themeName) === -1) return;
    AppState.theme = themeName;
    document.body.dataset.gemTheme = themeName;
    if (!fromSiteSync) {
      if (themeName === "gem-color") {
        syncGlobalSiteTheme("vellum");
      } else if (themeName === "dark-nocturnal") {
        syncGlobalSiteTheme("nocturnal");
      }
    }
    renderAll();
  }

  function setAesLayout(layoutName) {
    AppState.aesLayout = layoutName === "tiled" ? "tiled" : "single";
    const desk = document.getElementById("gemDesktop");
    desk.dataset.aesLayout = AppState.aesLayout;
    renderAll();
  }

  function setActiveWindow(winName, scrollOnTiledMobile) {
    if (["vdi", "live", "cpm", "inspector"].indexOf(winName) === -1) return;
    AppState.activeWindow = winName;
    document.querySelectorAll(".gem-window[data-aes-window]").forEach(function (w) {
      const isAct = w.dataset.aesWindow === AppState.activeWindow;
      w.dataset.active = isAct ? "true" : "false";
      w.hidden = AppState.aesLayout === "single" && !isAct;
    });
    document.querySelectorAll(".gem-tab[role='tab']").forEach(function (t) {
      const isAct = t.dataset.tab === winName;
      t.dataset.active = isAct ? "true" : "false";
      t.classList.toggle("active", isAct);
      t.setAttribute("aria-selected", isAct ? "true" : "false");
      t.setAttribute("tabindex", isAct ? "0" : "-1");
    });
    renderAll();

    if (scrollOnTiledMobile && AppState.aesLayout === "tiled" && window.innerWidth <= 900) {
      const targetWin = document.querySelector(".gem-window[data-aes-window='" + winName + "']");
      if (targetWin && typeof targetWin.scrollIntoView === "function") {
        targetWin.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function loadVector10Preset() {
    const vp = Presets.CANONICAL_VECTOR_10_PRESET;
    AppState.customSliceOverride = {
      filename: vp.filename,
      rawText: vp.rawText,
      patient: vp.patient,
      session: vp.session,
      p_type: vp.p_type,
      phase: vp.phase,
      vals: vp.vals.slice()
    };
    AppState.lens = "early";
    setActiveWindow("vdi");
  }

  function renderAll() {
    document.body.dataset.gemTheme = AppState.theme;
    const desk = document.getElementById("gemDesktop");
    desk.dataset.aesLayout = AppState.aesLayout;

    const cycleBtn = document.getElementById("btnCycleTheme");
    cycleBtn.textContent = THEME_LABELS[AppState.theme] || "THEME: GEM COLOR";
    cycleBtn.classList.toggle("active", AppState.theme !== "gem-color");
    cycleBtn.setAttribute("aria-pressed", AppState.theme !== "gem-color" ? "true" : "false");

    const layoutToggleBtn = document.getElementById("btnLayoutToggle");
    layoutToggleBtn.textContent =
      AppState.aesLayout === "tiled" ? "LAYOUT: TILED 2x2" : "LAYOUT: SINGLE";
    layoutToggleBtn.classList.toggle("active", AppState.aesLayout === "tiled");
    layoutToggleBtn.setAttribute("aria-pressed", AppState.aesLayout === "tiled" ? "true" : "false");

    document.querySelectorAll("[data-layout-btn]").forEach(function (b) {
      const isSel = b.dataset.layoutBtn === AppState.aesLayout;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      const isSel = b.dataset.themeBtn === AppState.theme;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    document.querySelectorAll(".gem-window[data-aes-window]").forEach(function (w) {
      const isAct = w.dataset.aesWindow === AppState.activeWindow;
      w.dataset.active = isAct ? "true" : "false";
      w.hidden = AppState.aesLayout === "single" && !isAct;
      w.classList.toggle("is-compact", AppState.compactWin);
    });
    document.querySelectorAll(".gem-tab[role='tab']").forEach(function (t) {
      const isAct = t.dataset.tab === AppState.activeWindow;
      t.dataset.active = isAct ? "true" : "false";
      t.classList.toggle("active", isAct);
      t.setAttribute("aria-selected", isAct ? "true" : "false");
      t.setAttribute("tabindex", isAct ? "0" : "-1");
    });

    const data = getActivePData();
    const vals = data.vals;
    const tel = getTelemetryForData(data);
    const a50 = tel.acceptable;
    const a70 = tel.good;
    const a85 = tel.mastery;
    const ku = tel.uniformIndex;
    const ke = tel.earlyIndex;
    const kl = tel.lateIndex;
    const kActive = AppState.lens === "late" ? kl : ke;
    const st = tel.stats;

    document.getElementById("winTitleText").textContent =
      "AUTONOMY.APP | " + data.patient + " | " + data.session + " (" + data.p_type + ") [" + data.filename + "]";
    document.getElementById("winInfoLeft").textContent =
      "N=" + vals.length +
      " | Lens=" + AppState.lens.toUpperCase() +
      " | Acceptable=" + (a50.fraction * 100).toFixed(1) + "%" +
      " | Good=" + (a70.fraction * 100).toFixed(1) + "%" +
      " | Mastery=" + (a85.fraction * 100).toFixed(1) + "%" +
      " | Index=" + kActive.toFixed(4);

    const isVec10Active = !!(AppState.customSliceOverride && AppState.customSliceOverride.filename === "VECTOR10.P");
    const vec10PresetBtn = document.getElementById("btnLoadVector10Preset");
    if (vec10PresetBtn) {
      vec10PresetBtn.classList.toggle("selected", isVec10Active);
      vec10PresetBtn.setAttribute("aria-pressed", isVec10Active ? "true" : "false");
    }

    document.querySelectorAll("[data-session]").forEach(function (b) {
      const isSel = !AppState.customSliceOverride && b.dataset.session === AppState.sessionId;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    document.querySelectorAll("[data-domain]").forEach(function (b) {
      const isSel = b.dataset.domain === AppState.domain;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    document.querySelectorAll("[data-lens]").forEach(function (b) {
      const isSel = b.dataset.lens === AppState.lens;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });
    document.querySelectorAll("[data-docview]").forEach(function (b) {
      const isSel = b.dataset.docview === AppState.docView;
      b.classList.toggle("selected", isSel);
      b.setAttribute("aria-pressed", isSel ? "true" : "false");
    });

    document.getElementById("kpiA50").textContent = (a50.fraction * 100).toFixed(1) + "%";
    document.getElementById("kpiA50Sub").textContent = a50.count + " / " + vals.length + " acceptable (>= 0.50)";
    document.getElementById("kpiA70").textContent = (a70.fraction * 100).toFixed(1) + "%";
    document.getElementById("kpiA70Sub").textContent = a70.count + " / " + vals.length + " good (>= 0.70)";
    document.getElementById("kpiA85").textContent = (a85.fraction * 100).toFixed(1) + "%";
    document.getElementById("kpiA85Sub").textContent = a85.count + " / " + vals.length + " high mastery (>= 0.85)";
    document.getElementById("kpiKphi").textContent = kActive.toFixed(4);
    document.getElementById("kpiKphiSub").textContent =
      "Uniform:" + ku.toFixed(3) + " | Early:" + ke.toFixed(3) + " | Late:" + kl.toFixed(3);
    document.getElementById("kpiMedian").textContent = st.median.toFixed(3);
    document.getElementById("kpiIqrSub").textContent = "IQR [" + st.p25.toFixed(3) + ", " + st.p75.toFixed(3) + "]";

    if (isWindowVisible("vdi")) {
      renderVdiMainCanvas(data);
      renderTrendCanvas();
    }
    renderProtocolRules(data, tel);

    computeSliderEpisodeScore();
    renderLiveRingUI();
    drawGemAlertIcon(AppState.lastAlertIcon || 1);

    document.getElementById("cpmTtyOutput").textContent = formatCpmReport(data, tel);
    const ta = document.getElementById("rawPTextarea");
    if (document.activeElement !== ta) {
      ta.value = data.rawText;
    }

    renderInspectorPanel();
  }

  function openInspectModal(title, subtitle, bodyText) {
    const backdrop = document.getElementById("gemInspectBackdrop");
    if (!backdrop) return;
    AppState.lastFocusedEl = document.activeElement;
    document.getElementById("inspectModalTitle").textContent = title;
    document.getElementById("inspectModalSub").textContent = subtitle;
    document.getElementById("inspectModalPre").textContent = bodyText;
    setModalOpen("gemInspectBackdrop", true);
    const closeBtn = document.getElementById("btnCloseInspectModal");
    if (closeBtn) closeBtn.focus();
  }

  function closeInspectModal() {
    const backdrop = document.getElementById("gemInspectBackdrop");
    if (!backdrop) return;
    setModalOpen("gemInspectBackdrop", false);
    if (AppState.lastFocusedEl && typeof AppState.lastFocusedEl.focus === "function") {
      AppState.lastFocusedEl.focus();
      AppState.lastFocusedEl = null;
    }
  }

  function copyTextSafe(text, statusMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
    } catch (_e) {
      /* restricted context fallback */
    }
    document.getElementById("statusLeft").textContent = statusMsg || "Copied to clipboard.";
  }

  function openFselDialog() {
    const listEl = document.getElementById("fselFileList");
    const items = [];

    function appendFselOption(fname, rawText) {
      const parsed = Engine.parsePFile(rawText);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fsel-item" + (fname === AppState.selectedPFile ? " selected" : "");

      const leftSpan = document.createElement("span");
      leftSpan.textContent = fname;
      const rightSpan = document.createElement("span");
      rightSpan.textContent = parsed.meta.session + " | " + parsed.meta.p_type + " (N=" + parsed.vals.length + ")";

      btn.appendChild(leftSpan);
      btn.appendChild(rightSpan);
      btn.addEventListener("click", function () {
        document.getElementById("fselSelInput").value = fname;
        listEl.querySelectorAll(".fsel-item").forEach(function (el) {
          el.classList.remove("selected");
        });
        btn.classList.add("selected");
      });
      items.push(btn);
    }

    appendFselOption(Presets.CANONICAL_VECTOR_10_PRESET.filename, Presets.CANONICAL_VECTOR_10_PRESET.rawText);
    Object.keys(CARTRIDGE.p_files).forEach(function (fname) {
      appendFselOption(fname, CARTRIDGE.p_files[fname]);
    });

    listEl.replaceChildren.apply(listEl, items);
    document.getElementById("fselSelInput").value = AppState.selectedPFile;
    setModalOpen("gemFselBackdrop", true);
  }

  function wireDragAndSnap() {
    const windows = Array.from(document.querySelectorAll(".gem-window[data-aes-window]"));

    windows.forEach(function (win) {
      const titlebar = win.querySelector(".gem-titlebar[draggable='true']");
      if (titlebar) {
        titlebar.addEventListener("dragstart", function (e) {
          AppState.draggedWindowId = win.dataset.aesWindow;
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", AppState.draggedWindowId);
          }
        });

        titlebar.addEventListener("dragend", function () {
          AppState.draggedWindowId = null;
          windows.forEach(function (w) {
            w.classList.remove("drag-over");
          });
        });

        titlebar.addEventListener("dblclick", function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest(".gem-gadget")) return;
          setAesLayout(AppState.aesLayout === "single" ? "tiled" : "single");
        });
      }

      win.addEventListener("dragenter", function (e) {
        if (!AppState.draggedWindowId || AppState.draggedWindowId === win.dataset.aesWindow) return;
        e.preventDefault();
      });

      win.addEventListener("dragover", function (e) {
        if (!AppState.draggedWindowId || AppState.draggedWindowId === win.dataset.aesWindow) return;
        e.preventDefault();
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = "move";
        }
        win.classList.add("drag-over");
      });

      win.addEventListener("dragleave", function () {
        win.classList.remove("drag-over");
      });

      win.addEventListener("drop", function (e) {
        e.preventDefault();
        win.classList.remove("drag-over");
        const srcId = AppState.draggedWindowId || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : "");
        const dstId = win.dataset.aesWindow;
        if (!srcId || !dstId || srcId === dstId) return;

        const srcWin = document.querySelector(".gem-window[data-aes-window='" + srcId + "']");
        if (!srcWin) return;

        const tmpSlot = srcWin.dataset.aesSlot;
        srcWin.dataset.aesSlot = win.dataset.aesSlot;
        win.dataset.aesSlot = tmpSlot;
        AppState.draggedWindowId = null;

        document.getElementById("statusLeft").textContent =
          "AES Slot Snap: swapped [" + srcId + "] <-> [" + dstId + "]";
        setActiveWindow(srcId);
      });

      win.addEventListener("pointerdown", function () {
        if (AppState.activeWindow !== win.dataset.aesWindow) {
          setActiveWindow(win.dataset.aesWindow);
        }
      });
    });
  }

  function closeAllMenus() {
    document.querySelectorAll(".gem-menu-group").forEach(function (g) {
      g.classList.remove("open");
      const btn = g.querySelector(".gem-menu-title");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function syncThemeFromSite(siteTheme) {
    if (isSyncingSiteTheme) return;
    if (siteTheme !== "vellum" && siteTheme !== "nocturnal") return;
    lastObservedSiteTheme = siteTheme;
    const mapped = siteTheme === "vellum" ? "gem-color" : "dark-nocturnal";
    if (AppState.theme !== mapped) {
      setGemTheme(mapped, true);
    }
  }

  function initWorkstation() {
    const initialSiteTheme = document.body.getAttribute("data-theme") || "nocturnal";
    lastObservedSiteTheme = initialSiteTheme;
    AppState.theme = initialSiteTheme === "vellum" ? "gem-color" : "dark-nocturnal";
    document.body.dataset.gemTheme = AppState.theme;

    window.addEventListener("zoe-theme-change", function (ev) {
      if (isSyncingSiteTheme) return;
      const next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        syncThemeFromSite(next);
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      const themeObserver = new MutationObserver(function () {
        if (isSyncingSiteTheme) return;
        const bodyTheme = document.body.getAttribute("data-theme");
        if ((bodyTheme === "vellum" || bodyTheme === "nocturnal") && bodyTheme !== lastObservedSiteTheme) {
          syncThemeFromSite(bodyTheme);
        }
      });
      themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }

    document.querySelectorAll("a[href='#win-inspector']").forEach(function (link) {
      link.addEventListener("click", function () {
        setActiveWindow("inspector");
      });
    });

    const initSlice = getActivePData();
    initSlice.vals.slice(0, 14).forEach(function (v) {
      AppState.ringBuffer.push({ p: v, instab: v <= 0.0001 });
    });

    document.querySelectorAll(".gem-menu-group").forEach(function (grp) {
      const btn = grp.querySelector(".gem-menu-title");
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const wasOpen = grp.classList.contains("open");
        closeAllMenus();
        if (!wasOpen) {
          grp.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
    document.addEventListener("click", closeAllMenus);

    document.getElementById("menuAbout").addEventListener("click", function () {
      closeAllMenus();
      showGemFormAlert("[1][Zoe Swellmark AUTONOMY.APP|Creative Intelligence Biomechanics|Advisory only. Not a medical device.][ OK ]");
    });

    document.getElementById("menuOverlapDemo").addEventListener("click", function () {
      closeAllMenus();
      AppState.showClipOverlay = !AppState.showClipOverlay;
      document.getElementById("statusLeft").textContent = AppState.showClipOverlay
        ? "Showing WF_FIRSTXYWH / WF_NEXTXYWH dirty-rectangle clip split"
        : "VDI Handle #101 (RC=2) | Clip Rectangles: Clean";
      setActiveWindow("vdi");
    });

    document.getElementById("menuResetDefault").addEventListener("click", function () {
      closeAllMenus();
      AppState.customSliceOverride = null;
      AppState.sessionId = "week3_day2";
      AppState.domain = "knee_gait";
      AppState.lens = "early";
      AppState.showClipOverlay = false;
      renderAll();
    });

    document.getElementById("menuMountP").addEventListener("click", function () {
      closeAllMenus();
      openFselDialog();
    });
    document.getElementById("btnOpenFsel").addEventListener("click", openFselDialog);

    document.getElementById("menuLoadVector10").addEventListener("click", function () {
      closeAllMenus();
      loadVector10Preset();
    });
    document.getElementById("btnLoadVector10Preset").addEventListener("click", loadVector10Preset);
    document.getElementById("btnPlotVector10").addEventListener("click", loadVector10Preset);

    document.getElementById("menuInspectP").addEventListener("click", function () {
      closeAllMenus();
      const d = getActivePData();
      openInspectModal(
        "Read-Only .P Slice Inspection: " + d.filename,
        "Read-only browser preview of the cartridge buffer. Open editions and SHA-384 checksums appear on /buy/.",
        d.rawText
      );
    });
    document.getElementById("menuInspectJson").addEventListener("click", function () {
      closeAllMenus();
      const sessObj = CARTRIDGE.profile.sessions.find(function (s) {
        return s.session_id === AppState.sessionId;
      }) || CARTRIDGE.profile.sessions[2];
      openInspectModal(
        "Read-Only Session Summary JSON: subj07 / " + AppState.sessionId,
        "Read-only browser preview: read-only schema & verified telemetry snapshot.",
        JSON.stringify(sessObj.summary, null, 2)
      );
    });

    document.querySelectorAll("[data-set-domain]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeAllMenus();
        AppState.customSliceOverride = null;
        AppState.domain = el.dataset.setDomain;
        renderAll();
      });
    });

    document.querySelectorAll("[data-set-phase]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeAllMenus();
        AppState.lens = el.dataset.setPhase;
        renderAll();
      });
    });

    document.querySelectorAll("[data-set-session]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeAllMenus();
        AppState.customSliceOverride = null;
        AppState.sessionId = el.dataset.setSession;
        if (AppState.sessionId === "week4_day1") AppState.lens = "late";
        renderAll();
      });
    });

    document.querySelectorAll("[data-set-theme]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeAllMenus();
        setGemTheme(el.dataset.setTheme);
      });
    });

    document.querySelectorAll("[data-set-layout]").forEach(function (el) {
      el.addEventListener("click", function () {
        closeAllMenus();
        setAesLayout(el.dataset.setLayout);
      });
    });

    document.getElementById("btnCycleTheme").addEventListener("click", function () {
      const idx = THEMES.indexOf(AppState.theme);
      setGemTheme(THEMES[(idx + 1) % THEMES.length]);
    });

    document.getElementById("btnLayoutToggle").addEventListener("click", function () {
      setAesLayout(AppState.aesLayout === "single" ? "tiled" : "single");
    });

    document.querySelectorAll("[data-layout-btn]").forEach(function (b) {
      b.addEventListener("click", function () {
        setAesLayout(b.dataset.layoutBtn);
      });
    });

    document.querySelectorAll("[data-theme-btn]").forEach(function (b) {
      b.addEventListener("click", function () {
        setGemTheme(b.dataset.themeBtn);
      });
    });

    document.getElementById("menuFireS1").addEventListener("click", function () {
      closeAllMenus();
      showGemFormAlert("[3][S1 ACUTE SAFETY DROP|Window Acceptable = 35% (Instab: 2)|Pause simulation & inspect brace.][ PAUSE | +ASSIST ]");
    });
    document.getElementById("menuFireQ1").addEventListener("click", function () {
      closeAllMenus();
      showGemFormAlert("[2][Q1 EARLY LOW COVERAGE|Session Good = 22% (<30%)|Increase assist or lower speed.][ +ASSIST | HOLD ]");
    });
    document.getElementById("menuFireQ2").addEventListener("click", function () {
      closeAllMenus();
      showGemFormAlert("[2][Q2 LATE PHASE PLATEAU|Good=62% for 4 wks, Mastery=12%|Cue symmetry & tune timing.][ CUEING | OK ]");
    });
    document.getElementById("menuFireP1").addEventListener("click", function () {
      closeAllMenus();
      showGemFormAlert("[1][P1/P2 PROGRESSION READY|Good = 84%  Mastery = 52%|Advance speed +0.05 m/s or Late][ ADVANCE | KEEP ]");
    });

    document.getElementById("btnWinCloserVdi").addEventListener("click", function () {
      AppState.customSliceOverride = null;
      AppState.sessionId = "week3_day2";
      AppState.domain = "knee_gait";
      AppState.lens = "early";
      AppState.showClipOverlay = false;
      renderAll();
    });

    document.getElementById("btnWinCloserLive").addEventListener("click", function () {
      toggleAutoStream(false);
      AppState.ringBuffer = [];
      renderLiveRingUI();
    });

    document.getElementById("btnWinCloserCpm").addEventListener("click", function () {
      AppState.customSliceOverride = null;
      renderAll();
    });

    document.getElementById("btnWinCloserInspector").addEventListener("click", function () {
      AppState.docView = "summary";
      renderAll();
    });

    ["btnWinFullerVdi", "btnWinFullerLive", "btnWinFullerCpm", "btnWinFullerInspector"].forEach(function (id) {
      document.getElementById(id).addEventListener("click", function () {
        setAesLayout(AppState.aesLayout === "single" ? "tiled" : "single");
      });
    });

    const tabButtons = Array.from(document.querySelectorAll(".gem-tab[role='tab']"));
    tabButtons.forEach(function (t, idx) {
      t.addEventListener("click", function () {
        setActiveWindow(t.dataset.tab, true);
      });
      t.addEventListener("keydown", function (ev) {
        let nextIdx = -1;
        if (ev.key === "ArrowRight") nextIdx = (idx + 1) % tabButtons.length;
        else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
        else if (ev.key === "Home") nextIdx = 0;
        else if (ev.key === "End") nextIdx = tabButtons.length - 1;
        if (nextIdx !== -1) {
          ev.preventDefault();
          tabButtons[nextIdx].focus();
          setActiveWindow(tabButtons[nextIdx].dataset.tab, true);
        }
      });
    });

    document.querySelectorAll("[data-session]").forEach(function (b) {
      b.addEventListener("click", function () {
        AppState.customSliceOverride = null;
        AppState.sessionId = b.dataset.session;
        if (AppState.sessionId === "week4_day1") AppState.lens = "late";
        renderAll();
      });
    });

    document.querySelectorAll("[data-domain]").forEach(function (b) {
      b.addEventListener("click", function () {
        AppState.customSliceOverride = null;
        AppState.domain = b.dataset.domain;
        renderAll();
      });
    });

    document.querySelectorAll("[data-lens]").forEach(function (b) {
      b.addEventListener("click", function () {
        AppState.lens = b.dataset.lens;
        renderAll();
      });
    });

    const vdiCan = document.getElementById("vdiMainCanvas");
    vdiCan.addEventListener("mousemove", function (ev) {
      const b = vdiCan._plotBounds;
      if (!b) return;
      const r = vdiCan.getBoundingClientRect();
      const mx = ev.clientX - r.left;
      const my = ev.clientY - r.top;
      if (mx >= b.px0 && mx <= b.px0 + b.pw && my >= b.topY - 8 && my <= b.baseY + 8) {
        const bar = Engine.clamp01((mx - b.px0) / b.pw);
        AppState.hoverBar = bar;
        const d = getActivePData();
        const tel = getTelemetryForData(d);
        const kIdx = Math.min(40, Math.max(0, Math.round(bar * 40)));
        const frac = tel.curve41[kIdx] !== undefined ? tel.curve41[kIdx] : 0;
        document.getElementById("vdiHoverReadout").textContent =
          "bar=" + bar.toFixed(2) + " -> Coverage=" + (frac * 100).toFixed(1) + "%";
        renderVdiMainCanvas(d);
      } else if (AppState.hoverBar !== null) {
        AppState.hoverBar = null;
        document.getElementById("vdiHoverReadout").textContent = "Hover curve for tier coverage";
        renderVdiMainCanvas(getActivePData());
      }
    });
    vdiCan.addEventListener("mouseleave", function () {
      AppState.hoverBar = null;
      document.getElementById("vdiHoverReadout").textContent = "Hover curve for tier coverage";
      if (isWindowVisible("vdi")) renderVdiMainCanvas(getActivePData());
    });

    ["rngParam1", "rngParam2", "rngParam3", "rngParam4", "rngParam5"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", computeSliderEpisodeScore);
    });
    document.getElementById("btnPushOne").addEventListener("click", function () {
      pushRingEpisode(computeSliderEpisodeScore(), false, false);
    });
    document.getElementById("btnPushMastery").addEventListener("click", function () {
      AppState.lens = "late";
      for (let i = 0; i < 4; i++) pushRingEpisode(0.91, false, true);
      pushRingEpisode(0.93, false, false);
      renderAll();
    });
    document.getElementById("btnPushStruggle").addEventListener("click", function () {
      AppState.lens = "early";
      for (let i = 0; i < 4; i++) pushRingEpisode(0.54, false, true);
      pushRingEpisode(0.52, false, false);
      renderAll();
    });
    document.getElementById("btnPushInstab").addEventListener("click", function () {
      pushRingEpisode(0.0, true, false);
    });
    document.getElementById("btnToggleStream").addEventListener("click", function () {
      toggleAutoStream();
    });
    document.getElementById("btnResetWindow").addEventListener("click", function () {
      toggleAutoStream(false);
      AppState.ringBuffer = [];
      AppState.alertLog.unshift("[RESET] Cleared sliding window monitor.");
      renderLiveRingUI();
    });

    document.getElementById("btnCopyTty").addEventListener("click", function () {
      copyTextSafe(document.getElementById("cpmTtyOutput").textContent, "Copied CP/M ASCII report.");
    });
    document.getElementById("btnApplyCustomP").addEventListener("click", function () {
      const raw = document.getElementById("rawPTextarea").value;
      const parsed = Engine.parsePFile(raw);
      if (parsed.vals.length === 0) {
        showGemFormAlert("[3][PARSE ERROR:|No numeric score lines found|in *.P text buffer.][ OK ]");
        return;
      }
      AppState.customSliceOverride = {
        filename: "CUSTOM.P",
        rawText: raw,
        patient: parsed.meta.patient,
        session: parsed.meta.session,
        p_type: parsed.meta.p_type,
        phase: parsed.meta.phase,
        vals: parsed.vals
      };
      AppState.domain = parsed.meta.p_type;
      AppState.lens = parsed.meta.phase === "late" ? "late" : "early";
      setActiveWindow("vdi");
    });
    document.getElementById("btnInspectP").addEventListener("click", function () {
      const d = getActivePData();
      const buf = document.getElementById("rawPTextarea").value || d.rawText;
      openInspectModal(
        "Read-Only .P Buffer Inspection: " + d.filename,
        "Read-only browser preview: inspect flat cartridge scores without file downloads.",
        buf
      );
    });

    document.querySelectorAll("[data-docview]").forEach(function (b) {
      b.addEventListener("click", function () {
        AppState.docView = b.dataset.docview;
        renderAll();
      });
    });
    document.getElementById("btnCopyDoc").addEventListener("click", function () {
      copyTextSafe(document.getElementById("sdkCodeViewer").textContent, "Copied spec view to clipboard.");
    });
    document.getElementById("btnInspectJson").addEventListener("click", function () {
      openInspectModal(
        "Read-Only Artifact Inspection: " + AppState.docView,
        "Read-only browser preview: read-only JSON & VDI/AES architecture specification.",
        getActiveJsonPayload()
      );
    });

    const btnCloseInspect = document.getElementById("btnCloseInspectModal");
    if (btnCloseInspect) {
      btnCloseInspect.addEventListener("click", closeInspectModal);
    }
    const inspectBackdrop = document.getElementById("gemInspectBackdrop");
    if (inspectBackdrop) {
      inspectBackdrop.addEventListener("click", function (ev) {
        if (ev.target === inspectBackdrop) closeInspectModal();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeInspectModal();
        setModalOpen("gemAlertBackdrop", false);
        setModalOpen("gemFselBackdrop", false);
      }
    });

    document.getElementById("btnFselCancel").addEventListener("click", function () {
      setModalOpen("gemFselBackdrop", false);
    });
    document.getElementById("btnFselOk").addEventListener("click", function () {
      const fname = document.getElementById("fselSelInput").value;
      if (fname === Presets.CANONICAL_VECTOR_10_PRESET.filename) {
        setModalOpen("gemFselBackdrop", false);
        loadVector10Preset();
        return;
      }
      const raw = CARTRIDGE.p_files[fname];
      if (raw) {
        const parsed = Engine.parsePFile(raw);
        AppState.customSliceOverride = null;
        AppState.sessionId = parsed.meta.session;
        AppState.domain = parsed.meta.p_type;
        AppState.lens = parsed.meta.phase === "late" ? "late" : "early";
        AppState.selectedPFile = fname;
      }
      setModalOpen("gemFselBackdrop", false);
      renderAll();
    });

    document.getElementById("localFileUpload").addEventListener("change", function (ev) {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        const text = String(reader.result || "");
        if (f.name.toLowerCase().endsWith(".json")) {
          try {
            const obj = JSON.parse(text);
            if (obj.per_event_group && obj.per_event_group.length > 0) {
              showGemFormAlert("[1][JSON SUMMARY IMPORTED|Subject: " + (obj.patient_id || "subj") + "|Session: " + (obj.session_id || "imported") + "][ OK ]");
            }
          } catch (_err) {
            showGemFormAlert("[3][JSON PARSE ERROR|Uploaded file is not valid|Autonomy Cartridge JSON.][ OK ]");
          }
        } else {
          const parsed = Engine.parsePFile(text);
          if (parsed.vals.length > 0) {
            AppState.customSliceOverride = {
              filename: f.name.toUpperCase(),
              rawText: text,
              patient: parsed.meta.patient,
              session: parsed.meta.session,
              p_type: parsed.meta.p_type,
              phase: parsed.meta.phase,
              vals: parsed.vals
            };
            setModalOpen("gemFselBackdrop", false);
            renderAll();
          }
        }
      };
      reader.readAsText(f);
    });

    wireDragAndSnap();
    window.addEventListener("resize", renderAll);
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", initWorkstation);
})();
