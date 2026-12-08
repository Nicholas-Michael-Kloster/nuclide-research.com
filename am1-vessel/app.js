/* Zoe Swellmark AM-1 Autonomy Monitor Studio - Main Interactive Application
 * Creative Intelligence | Zero-CDN, zero inline style/handler, offline file:// and http:// compatible.
 * Read-Only Browser Scope Edition: read-only CAD & BOM inspection modals + pre-computed verified telemetry snapshots.
 */
(function () {
  "use strict";

  var Engine = window.AM1Engine;
  var Presets = window.AM1Presets;

  var state = {
    theme: "dark",
    activeTab: 1,
    powerOn: true,
    sessionActive: false,
    blockActive: false,
    failureMode: "normal",
    comfort: 8,
    pain: 2,
    fatigue: 2,
    demoSeed: 107,
    datasetMode: "demo",
    activeDataset: null,
    scrubSec: 0,
    playingRewind: false,
    rewindTimer: null,
    selectedPinIndex: -1,
    dockScenario: "mid_steady",
    inspectTab: "cad",
    eventLog: []
  };

  function $(id) {
    return document.getElementById(id);
  }

  function formatNum(v, digits) {
    if (typeof v !== "number" || !Number.isFinite(v)) {
      return "--";
    }
    return v.toFixed(typeof digits === "number" ? digits : 3);
  }

  function getThemeColors() {
    var rootEl = document.body || document.documentElement;
    var cs = getComputedStyle(rootEl);
    var isVellum = state.theme === "light" || (document.body && document.body.getAttribute("data-theme") === "vellum");
    return {
      isVellum: isVellum,
      bg: cs.getPropertyValue("--canvas-bg").trim() || cs.getPropertyValue("--bezel").trim() || (isVellum ? "#F4F1E8" : "#080B10"),
      grid: cs.getPropertyValue("--canvas-grid").trim() || (isVellum ? "rgba(13, 16, 20, 0.15)" : "rgba(197, 192, 178, 0.16)"),
      surface: cs.getPropertyValue("--surface").trim() || "#12171E",
      surfaceAlt: cs.getPropertyValue("--surface-alt").trim() || "#181F28",
      border: cs.getPropertyValue("--border").trim() || "#2A3544",
      text: cs.getPropertyValue("--text").trim() || "#ECE8DC",
      muted: cs.getPropertyValue("--text-muted").trim() || "#C5C0B2",
      accent: cs.getPropertyValue("--accent").trim() || "#72C7E3",
      green: cs.getPropertyValue("--green").trim() || "#34D399",
      amber: cs.getPropertyValue("--amber").trim() || "#F0BC5E",
      red: cs.getPropertyValue("--red").trim() || "#F79468",
      goodBand: isVellum ? "rgba(6, 95, 70, 0.065)" : "rgba(52, 211, 153, 0.065)",
      deltaBand: isVellum ? "rgba(19, 70, 88, 0.10)" : "rgba(114, 199, 227, 0.12)"
    };
  }

  function setupCanvas(canvas, fallbackW, fallbackH) {
    if (!canvas || !canvas.getContext) {
      return null;
    }
    var rect = canvas.getBoundingClientRect();
    var isVisible = rect.width > 0 && rect.height > 0;
    var cssW = isVisible ? Math.max(200, Math.round(rect.width)) : fallbackW;
    var cssH = isVisible ? Math.max(96, Math.round(rect.height)) : fallbackH;
    var dpr = isVisible ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    var targetW = Math.round(cssW * dpr);
    var targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      return null;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: cssW, h: cssH };
  }

  function syncThemeVisuals(folioTheme) {
    var isVellum = folioTheme === "vellum";
    var normalized = isVellum ? "vellum" : "nocturnal";
    state.theme = isVellum ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    if (document.body && document.body.getAttribute("data-theme") !== normalized) {
      document.body.setAttribute("data-theme", normalized);
    }
    var toggleBtn = $("theme-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = isVellum ? "Dark Nocturnal" : "Light Daylight Vellum";
      toggleBtn.setAttribute("aria-pressed", isVellum ? "true" : "false");
    }
  }

  function addEventLog(eventLabel, scoreVal, goodVal, details) {
    var tLabel = state.datasetMode === "golden10"
      ? "C" + state.eventLog.length
      : "t=" + state.scrubSec + "s";
    state.eventLog.unshift({
      time: tLabel,
      event: eventLabel,
      score: scoreVal,
      good_pct: goodVal,
      details: details
    });
    if (state.eventLog.length > 24) {
      state.eventLog.length = 24;
    }
    renderEventLog();
  }

  var EVENT_LOG_HEADERS = ["Time / Cycle", "Event", "Quality", "Good Coverage", "Details"];
  var BOM_TABLE_HEADERS = ["ID", "Subsystem", "Part Name", "Qty", "Package", "Interface / Pinout"];
  var MODAL_BOM_HEADERS = ["ID", "Subsystem", "Part Name", "Qty", "Package", "Mechanical / Interface Notes"];

  function renderEventLog() {
    var tbody = $("event-log-body");
    while (tbody.firstChild) {
      tbody.removeChild(tbody.firstChild);
    }
    $("event-count-badge").textContent = state.eventLog.length + " events";
    for (var i = 0; i < state.eventLog.length; i++) {
      var item = state.eventLog[i];
      var tr = document.createElement("tr");
      var cells = [
        item.time,
        item.event,
        typeof item.score === "number" ? formatNum(item.score, 3) : "--",
        typeof item.good_pct === "number" ? (item.good_pct * 100).toFixed(1) + "%" : "--",
        item.details
      ];
      for (var c = 0; c < cells.length; c++) {
        var td = document.createElement("td");
        td.setAttribute("data-label", EVENT_LOG_HEADERS[c]);
        td.textContent = cells[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
  }

  function setLedState(ledId, textId, mode) {
    var el = $(ledId);
    var txt = $(textId);
    el.className = "led led--" + mode;
    txt.textContent = mode.toUpperCase();
  }

  function updateFrontPanelLeds() {
    var usbChip = $("conn-usb");
    var db9Chip = $("conn-db9");
    var failBox = $("failure-status-text");
    var badge = $("panel-state-badge");
    var pwrBtn = $("hw-power-btn");

    if (pwrBtn) {
      pwrBtn.classList.toggle("is-off", !state.powerOn);
      pwrBtn.setAttribute("aria-pressed", state.powerOn ? "true" : "false");
    }

    if (!state.powerOn) {
      setLedState("led-power", "led-power-text", "off");
      setLedState("led-log", "led-log-text", "off");
      setLedState("led-cart", "led-cart-text", "off");
      badge.textContent = "POWER OFF (OK WITHOUT IT)";
      badge.className = "badge";
      usbChip.textContent = "USB-A Cartridge: IDLE";
      usbChip.className = "conn-chip";
      db9Chip.textContent = "DB9 CAN 500kbps: PASSIVE";
      db9Chip.className = "conn-chip";
      failBox.textContent = "Power off. Standard therapy continues unobstructed (\"OK without it\").";
      return;
    }

    setLedState("led-power", "led-power-text", "green");

    if (state.failureMode === "mode_c") {
      setLedState("led-cart", "led-cart-text", "red");
      usbChip.textContent = "USB-A Cartridge: MISSING";
      usbChip.className = "conn-chip conn-chip--err";
    } else {
      setLedState("led-cart", "led-cart-text", state.sessionActive ? "blink-green" : "green");
      usbChip.textContent = "USB-A Cartridge: MOUNTED";
      usbChip.className = "conn-chip";
    }

    if (state.failureMode === "mode_a") {
      setLedState("led-log", "led-log-text", "amber");
      db9Chip.textContent = "DB9 CAN 500kbps: DROPOUT";
      db9Chip.className = "conn-chip conn-chip--err";
      badge.textContent = "DEGRADED (CAN DROPOUT)";
      badge.className = "badge badge--amber";
      failBox.textContent = "Mode A (Exo CAN Dropout): Fallback IMU/HR cadence logging active; zero bus faults; \"OK without it\" preserved.";
    } else if (state.failureMode === "mode_b") {
      setLedState("led-log", "led-log-text", "amber");
      db9Chip.textContent = "DB9 CAN 500kbps: LISTEN-ONLY";
      db9Chip.className = "conn-chip conn-chip--warn";
      badge.textContent = "DEGRADED (IMU/HR DROPOUT)";
      badge.className = "badge badge--amber";
      failBox.textContent = "Mode B (IMU/HR Dropout): CAN-only kinematic telemetry active with reduced effort completeness.";
    } else if (state.failureMode === "mode_c") {
      setLedState("led-log", "led-log-text", "amber");
      db9Chip.textContent = "DB9 CAN 500kbps: LISTEN-ONLY";
      db9Chip.className = "conn-chip";
      badge.textContent = "NO CARTRIDGE (RAM BUFFER)";
      badge.className = "badge badge--red";
      failBox.textContent = "Mode C (Missing Cartridge): 5-minute circular FDR RAM buffer active; insert USB-A cartridge to flush Phase 0 files.";
    } else {
      db9Chip.textContent = "DB9 CAN 500kbps: LISTEN-ONLY";
      db9Chip.className = "conn-chip";
      if (state.blockActive) {
        setLedState("led-log", "led-log-text", "blink-green");
        badge.textContent = "BLOCK RECORDING";
        badge.className = "badge badge--green";
      } else if (state.sessionActive) {
        setLedState("led-log", "led-log-text", "green");
        badge.textContent = "SESSION READY";
        badge.className = "badge badge--green";
      } else {
        setLedState("led-log", "led-log-text", "off");
        badge.textContent = "STANDBY";
        badge.className = "badge";
      }
      failBox.textContent = "Normal operation (100% stream completeness). Receive-only CAN + USB cartridge ready.";
    }
  }

  function buildTapScales() {
    var configs = [
      { id: "scale-comfort", key: "comfort", valId: "val-comfort" },
      { id: "scale-pain", key: "pain", valId: "val-pain" },
      { id: "scale-fatigue", key: "fatigue", valId: "val-fatigue" }
    ];
    configs.forEach(function (cfg) {
      var container = $(cfg.id);
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
      for (var n = 0; n <= 10; n++) {
        (function (score) {
          var btn = document.createElement("button");
          var isSelected = state[cfg.key] === score;
          btn.type = "button";
          btn.className = "tap-btn" + (isSelected ? " is-selected" : "");
          btn.textContent = String(score);
          btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
          btn.setAttribute("aria-label", cfg.key + " " + score + " out of 10");
          btn.addEventListener("click", function () {
            state[cfg.key] = score;
            $(cfg.valId).textContent = score + " / 10";
            var siblings = container.querySelectorAll(".tap-btn");
            for (var s = 0; s < siblings.length; s++) {
              var active = s === score;
              siblings[s].classList.toggle("is-selected", active);
              siblings[s].setAttribute("aria-pressed", active ? "true" : "false");
            }
            $("ratings-summary-badge").textContent =
              "Comfort " + state.comfort + " | Pain " + state.pain + " | Fatigue " + state.fatigue;
            if (state.datasetMode === "demo") {
              loadDemoDataset(false);
            }
            addEventLog("RATING_" + cfg.key.toUpperCase(), null, null, cfg.key + " set to " + score + "/10");
          });
          container.appendChild(btn);
        })(n);
      }
    });
  }

  function loadDemoDataset(resetScrub) {
    state.datasetMode = "demo";
    state.activeDataset = Presets.buildVerifiedDemoSnapshot({
      seed: state.demoSeed,
      subject: "SUBJ001",
      session: "S_DEMO_" + state.demoSeed,
      pain_0_10: state.pain,
      fatigue_0_10: state.fatigue,
      comfort_0_10: state.comfort,
      failure_mode: state.failureMode
    });
    $("subject-pill").textContent = state.activeDataset.subject + " / " + state.activeDataset.session;
    $("kpi-dataset-mode").textContent = "Demo 300s";
    var scrubber = $("fdr-scrubber");
    scrubber.min = "0";
    scrubber.max = "298";
    scrubber.step = "2";
    if (resetScrub) {
      state.scrubSec = 0;
      scrubber.value = "0";
    }
    refreshAllMetricsAndViews();
  }

  function loadGolden10Dataset() {
    state.datasetMode = "golden10";
    var g = Presets.GOLDEN_10_DATASET;
    state.activeDataset = {
      subject: g.subject,
      session: g.session,
      failure_mode: state.failureMode,
      duration_s: g.duration_s,
      timeline: g.cycles.map(function (c) { return Object.assign({}, c); }),
      pins: g.pins.map(function (p) { return Object.assign({}, p); }),
      summary: Object.assign({}, g.summary)
    };
    $("subject-pill").textContent = g.subject + " / " + g.session;
    $("kpi-dataset-mode").textContent = "Golden 10";
    var scrubber = $("fdr-scrubber");
    scrubber.min = "0";
    scrubber.max = "270";
    scrubber.step = "30";
    state.scrubSec = 0;
    scrubber.value = "0";
    refreshAllMetricsAndViews();
    addEventLog("LOAD_GOLDEN_10", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Verified Golden 10-Cycle benchmark snapshot loaded");
  }

  function getSampleAtTime(sec) {
    var tl = state.activeDataset.timeline;
    var bestIdx = 0;
    var bestDist = Infinity;
    for (var i = 0; i < tl.length; i++) {
      var d = Math.abs(tl[i].t_s - sec);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return { sample: tl[bestIdx], index: bestIdx };
  }

  function refreshTab1Kpis() {
    var sum = state.activeDataset.summary;
    $("kpi-mean-p").textContent = formatNum(sum.mean_score, 3);
    $("kpi-a05").textContent = (sum.acceptable_pct * 100).toFixed(1) + "%";
    $("kpi-a07").textContent = (sum.good_pct * 100).toFixed(1) + "%";
    $("kpi-a085").textContent = (sum.high_mastery_pct * 100).toFixed(1) + "%";
    $("kpi-k-uni").textContent = formatNum(sum.mastery_index, 3);
    $("kpi-k-early").textContent = formatNum(sum.early_index, 3);
    $("kpi-k-late").textContent = formatNum(sum.high_bar_index, 3);
  }

  var fdrPlotGeom = null;

  function drawFdrChart() {
    var canvas = $("fdr-canvas");
    var surface = setupCanvas(canvas, 960, 310);
    if (!surface || !state.activeDataset) {
      return;
    }
    var ctx = surface.ctx;
    var w = surface.w;
    var h = surface.h;
    var c = getThemeColors();
    var compact = w < 520;
    var padL = compact ? 38 : 48;
    var padR = compact ? 14 : 22;
    var padT = compact ? 42 : 28;
    var padB = 30;
    var plotW = Math.max(80, w - padL - padR);
    var plotH = Math.max(80, h - padT - padB);
    var maxT = Math.max(1, state.activeDataset.duration_s);

    fdrPlotGeom = { padL: padL, plotW: plotW, maxT: maxT };

    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    function xForT(t) {
      return padL + (t / maxT) * plotW;
    }
    function yForV(v) {
      return padT + (1.0 - Engine.clamp01(v)) * plotH;
    }

    // Subtle Good-tier target band (>= 0.70)
    var y70 = yForV(0.70);
    ctx.fillStyle = c.goodBand;
    ctx.fillRect(padL, padT, plotW, Math.max(0, y70 - padT));

    // X-axis time gridlines and labels
    var xSteps = compact ? 3 : 5;
    ctx.font = (compact ? "10.5px" : "11.5px") + " ui-monospace, monospace";
    for (var xt = 0; xt <= xSteps; xt++) {
      var tTick = Math.round((xt / xSteps) * maxT);
      var pxTick = xForT(tTick);
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(pxTick, padT);
      ctx.lineTo(pxTick, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = c.muted;
      ctx.textAlign = xt === 0 ? "left" : (xt === xSteps ? "right" : "center");
      ctx.textBaseline = "top";
      ctx.fillText(tTick + "s", pxTick, padT + plotH + 7);
    }

    // Y-axis ticks and threshold hairlines
    var yTicks = [0.0, 0.25, 0.50, 0.70, 1.0];
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (var y = 0; y < yTicks.length; y++) {
      var val = yTicks[y];
      var py = yForV(val);
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      if (val === 0.70) {
        ctx.strokeStyle = c.green;
        ctx.setLineDash([4, 3]);
      } else if (val === 0.50) {
        ctx.strokeStyle = c.amber;
        ctx.setLineDash([3, 3]);
      } else {
        ctx.strokeStyle = c.grid;
        ctx.setLineDash([]);
      }
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.muted;
      ctx.fillText(val.toFixed(2), padL - 6, py);
    }

    var tl = state.activeDataset.timeline;

    // Rolling Acceptable coverage (amber dashed)
    ctx.strokeStyle = c.amber;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (var i = 0; i < tl.length; i++) {
      var x = xForT(tl[i].t_s);
      var yy = yForV(tl[i].roll_acceptable);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    // Rolling Good coverage (green solid)
    ctx.strokeStyle = c.green;
    ctx.lineWidth = 2.0;
    ctx.setLineDash([]);
    ctx.beginPath();
    for (i = 0; i < tl.length; i++) {
      x = xForT(tl[i].t_s);
      yy = yForV(tl[i].roll_good);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    // Stride Autonomy Quality Score (accent bold)
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (i = 0; i < tl.length; i++) {
      x = xForT(tl[i].t_s);
      yy = yForV(tl[i].score);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    // Instability pins
    var pins = state.activeDataset.pins;
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    for (i = 0; i < pins.length; i++) {
      var px = xForT(pins[i].t_s);
      var ppy = yForV(pins[i].score);
      ctx.fillStyle = c.bg;
      ctx.beginPath();
      ctx.arc(px, ppy, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.red;
      ctx.beginPath();
      ctx.arc(px, ppy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.text;
      ctx.fillText("!", px, Math.max(padT + 12, ppy - 7));
    }

    // Current scrubber playhead
    var curX = xForT(state.scrubSec);
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(curX, padT);
    ctx.lineTo(curX, padT + plotH);
    ctx.stroke();

    // Responsive non-overlapping legend
    var legendItems = compact
      ? [
          { label: "Quality", col: c.accent },
          { label: "Good >=.70", col: c.green },
          { label: "OK >=.50", col: c.amber },
          { label: "Pin (!)", col: c.red }
        ]
      : [
          { label: "Quality Score", col: c.accent },
          { label: "Rolling Good", col: c.green },
          { label: "Rolling Acceptable", col: c.amber },
          { label: "Instability Pin", col: c.red }
        ];
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    if (compact) {
      var colW = Math.floor((w - padL - padR) / 2);
      for (var li = 0; li < legendItems.length; li++) {
        var lx = padL + (li % 2) * colW;
        var ly = 11 + Math.floor(li / 2) * 15;
        ctx.fillStyle = legendItems[li].col;
        ctx.fillRect(lx, ly - 4, 8, 8);
        ctx.fillStyle = c.text;
        ctx.fillText(legendItems[li].label, lx + 12, ly);
      }
    } else {
      var cursorX = padL;
      for (var lj = 0; lj < legendItems.length; lj++) {
        ctx.fillStyle = legendItems[lj].col;
        ctx.fillRect(cursorX, 10, 9, 9);
        ctx.fillStyle = c.text;
        ctx.fillText(legendItems[lj].label, cursorX + 13, 14.5);
        cursorX += ctx.measureText(legendItems[lj].label).width + 30;
      }
    }
  }

  function refreshTab2Fdr() {
    var found = getSampleAtTime(state.scrubSec);
    var s = found.sample;
    $("fdr-time-badge").textContent = "t = " + s.t_s + " s / " + state.activeDataset.duration_s + " s";
    $("fdr-p").textContent = formatNum(s.score, 3);
    $("fdr-a05").textContent = (s.roll_acceptable * 100).toFixed(1) + "%";
    $("fdr-a07").textContent = (s.roll_good * 100).toFixed(1) + "%";
    $("fdr-speed").textContent = s.speed_mps.toFixed(2) + " m/s";
    $("fdr-torque").textContent = s.torque_nm.toFixed(1) + " Nm";
    $("fdr-rom").textContent = s.rom_deg.toFixed(1) + " deg";
    $("fdr-phase").textContent = s.gait_phase.toFixed(2);
    $("fdr-hr").textContent = s.hr_bpm.toFixed(0) + " bpm";

    var pinsList = $("fdr-pins-list");
    while (pinsList.firstChild) {
      pinsList.removeChild(pinsList.firstChild);
    }
    var pins = state.activeDataset.pins;
    $("fdr-pins-count").textContent = pins.length + " pins";
    if (pins.length === 0) {
      var noneSpan = document.createElement("span");
      noneSpan.className = "helper-text";
      noneSpan.textContent = "No instability pins triggered in this dataset.";
      pinsList.appendChild(noneSpan);
    } else {
      for (var i = 0; i < pins.length; i++) {
        (function (pin, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pin-btn" + (state.selectedPinIndex === idx ? " is-active" : "");
          btn.textContent = "Pin @" + pin.t_s + "s (score=" + pin.score.toFixed(3) + ")";
          btn.addEventListener("click", function () {
            state.selectedPinIndex = idx;
            state.scrubSec = pin.t_s;
            $("fdr-scrubber").value = String(pin.t_s);
            $("fdr-root-cause-text").textContent = "@" + pin.t_s + "s: " + pin.reason;
            refreshTab2Fdr();
          });
          pinsList.appendChild(btn);
        })(pins[i], i);
      }
    }
    if (s.root_cause) {
      $("fdr-root-cause-text").textContent = "@" + s.t_s + "s: " + s.root_cause;
    }
    drawFdrChart();
  }

  function refreshTab3Arcade() {
    var sum = state.activeDataset.summary;
    var goodPct = sum.good_pct;
    var pct = (goodPct * 100).toFixed(1) + "%";
    $("arcade-a07-pct").textContent = pct;
    $("arcade-session-badge").textContent = state.activeDataset.session;

    var weatherEl = $("arcade-weather-icon");
    var zoneBadge = $("arcade-zone-badge");
    var zoneLabel = $("arcade-zone-label");

    if (goodPct >= 0.70) {
      weatherEl.textContent = "SUN";
      weatherEl.className = "weather-glyph weather-glyph--green";
      zoneBadge.textContent = "GREEN TIME (>= 70%)";
      zoneBadge.className = "badge badge--green";
      zoneLabel.textContent = "Strong Good-tier consistency across recorded strides.";
    } else if (goodPct >= 0.40) {
      weatherEl.textContent = "PARTLY";
      weatherEl.className = "weather-glyph weather-glyph--amber";
      zoneBadge.textContent = "TRANSITION (40-69%)";
      zoneBadge.className = "badge badge--amber";
      zoneLabel.textContent = "Moderate autonomy; building consistency toward 70% Green Time.";
    } else {
      weatherEl.textContent = "CLOUDY";
      weatherEl.className = "weather-glyph weather-glyph--red";
      zoneBadge.textContent = "ASSIST HEAVY (< 40%)";
      zoneBadge.className = "badge badge--red";
      zoneLabel.textContent = "High assistance or instability events detected (< 40%).";
    }

    var alertsCount = sum.alerts_count;
    $("arcade-k-uni").textContent = formatNum(sum.mastery_index, 3);
    $("arcade-k-early").textContent = formatNum(sum.early_index, 3);
    $("arcade-k-late").textContent = formatNum(sum.high_bar_index, 3);
    $("arcade-alerts").textContent = String(alertsCount);

    $("arcade-plain-summary").textContent =
      "Across " + sum.n_samples + " recorded samples in " + state.activeDataset.session +
      ", " + pct + " of strides reached the Good autonomy tier with mean quality score " +
      sum.mean_score.toFixed(3) + ". Mastery Index=" + sum.mastery_index.toFixed(3) +
      " and High-Bar Index=" + sum.high_bar_index.toFixed(3) +
      ". This summary is strictly advisory (non-clinical instrumentation).";

    var canvas = $("arcade-gauge-canvas");
    var gaugeSurface = setupCanvas(canvas, 640, 124);
    if (gaugeSurface) {
      var ctx = gaugeSurface.ctx;
      var c = getThemeColors();
      var w = gaugeSurface.w;
      var h = gaugeSurface.h;
      var compact = w < 380;
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      var barX = compact ? 16 : 24;
      var barY = 34;
      var barW = Math.max(120, w - barX * 2);
      var barH = 38;

      // Zone track + subtle threshold regions
      ctx.fillStyle = c.surface;
      ctx.fillRect(barX, barY, barW, barH);
      ctx.fillStyle = c.goodBand;
      ctx.fillRect(barX + 0.70 * barW, barY, 0.30 * barW, barH);

      var clampedPct = Engine.clamp01(goodPct);
      var fillColor = goodPct >= 0.70 ? c.green : (goodPct >= 0.40 ? c.amber : c.red);
      ctx.fillStyle = fillColor;
      ctx.fillRect(barX + 2, barY + 2, Math.max(4, (barW - 4) * clampedPct), barH - 4);

      ctx.strokeStyle = c.border;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(barX, barY, barW, barH);

      // Top current reading label
      ctx.font = (compact ? "10.5px" : "11.5px") + " ui-monospace, monospace";
      ctx.fillStyle = c.muted;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("0%", barX, 16);
      ctx.fillStyle = c.text;
      ctx.textAlign = "center";
      ctx.fillText("Recorded Good-Tier Coverage: " + pct, barX + barW * 0.5, 16);
      ctx.fillStyle = c.muted;
      ctx.textAlign = "right";
      ctx.fillText("100%", barX + barW, 16);

      // Threshold hairlines at 40% and 70%
      var marks = [
        { v: 0.40, label: compact ? "40%" : "40% Transition" },
        { v: 0.70, label: compact ? "70%" : "70% Green Time" }
      ];
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (var m = 0; m < marks.length; m++) {
        var mx = barX + marks[m].v * barW;
        ctx.strokeStyle = c.text;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(mx, barY - 5);
        ctx.lineTo(mx, barY + barH + 5);
        ctx.stroke();
        ctx.fillStyle = c.text;
        ctx.fillText(marks[m].label, mx, barY + barH + 9);
      }
    }

    var longestStreak = 0;
    var curStreak = 0;
    var tl = state.activeDataset.timeline;
    for (var i = 0; i < tl.length; i++) {
      if (tl[i].score >= 0.70) {
        curStreak += 1;
        if (curStreak > longestStreak) longestStreak = curStreak;
      } else {
        curStreak = 0;
      }
    }
    var badges = [
      { title: "Green-Time Crown", earned: goodPct >= 0.70, detail: "Good coverage = " + pct + " (target >= 70%)" },
      { title: "Smooth Stride Streak", earned: longestStreak >= 5, detail: "Longest Good streak: " + longestStreak + " samples" },
      { title: "High Mastery Finisher", earned: sum.high_mastery_pct >= 0.35, detail: "High Mastery = " + (sum.high_mastery_pct * 100).toFixed(1) + "%" },
      { title: "Clean Stability Block", earned: state.activeDataset.pins.length <= 2, detail: state.activeDataset.pins.length + " instability markers logged" }
    ];
    var grid = $("arcade-badges-grid");
    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }
    for (var b = 0; b < badges.length; b++) {
      var card = document.createElement("div");
      card.className = "arcade-badge-card" + (badges[b].earned ? " is-earned" : "");
      var title = document.createElement("strong");
      title.textContent = (badges[b].earned ? "[EARNED] " : "[IN PROGRESS] ") + badges[b].title;
      var desc = document.createElement("span");
      desc.className = "helper-text";
      desc.textContent = badges[b].detail;
      card.appendChild(title);
      card.appendChild(desc);
      grid.appendChild(card);
    }
  }

  function renderComponentProgress(containerId, items) {
    var box = $(containerId);
    while (box.firstChild) {
      box.removeChild(box.firstChild);
    }
    for (var i = 0; i < items.length; i++) {
      var row = document.createElement("div");
      row.className = "comp-row";
      var lbl = document.createElement("span");
      lbl.textContent = items[i].name;
      var prog = document.createElement("progress");
      prog.className = "comp-progress";
      prog.max = 100;
      prog.value = Math.round(items[i].val * 100);
      prog.setAttribute("aria-label", items[i].name + " component score");
      var num = document.createElement("strong");
      num.textContent = Math.round(items[i].val * 100) + "%";
      row.appendChild(lbl);
      row.appendChild(prog);
      row.appendChild(num);
      box.appendChild(row);
    }
  }

  function refreshTab4UniversalDock() {
    var sc = Presets.UNIVERSAL_DOCK_SCENARIOS[state.dockScenario] || Presets.UNIVERSAL_DOCK_SCENARIOS.mid_steady;
    $("sts-score-badge").textContent = sc.sts.score.toFixed(3) + " (" + Engine.classifyOutcomeTier(sc.sts.score) + ")";
    $("ug-score-badge").textContent = sc.ug.score.toFixed(3) + " (" + Engine.classifyOutcomeTier(sc.ug.score) + ")";

    renderComponentProgress("sts-components", sc.sts.components);
    renderComponentProgress("ug-components", sc.ug.components);

    var assistedMean = state.activeDataset ? state.activeDataset.summary.mean_score : 0.80;
    var transfer = Engine.computeTransferComparison(assistedMean, sc.ug.score);
    $("dock-assisted-score").textContent = transfer.assisted_score.toFixed(3);
    $("dock-unassisted-score").textContent = transfer.unassisted_score.toFixed(3);
    $("dock-transfer-delta").textContent = (transfer.transfer_delta >= 0 ? "+" : "") + transfer.transfer_delta.toFixed(3);
    $("dock-retention-ratio").textContent = (transfer.retention_ratio * 100).toFixed(1) + "%";
    $("transfer-retention-badge").textContent = "Retention " + (transfer.retention_ratio * 100).toFixed(1) + "%";

    var canvas = $("dock-trajectory-canvas");
    var dockSurface = setupCanvas(canvas, 960, 284);
    if (dockSurface) {
      var ctx = dockSurface.ctx;
      var c = getThemeColors();
      var w = dockSurface.w;
      var h = dockSurface.h;
      var compact = w < 460;
      var padL = compact ? 40 : 52;
      var padR = compact ? 20 : 28;
      var padT = compact ? 38 : 30;
      var padB = 32;
      var plotW = Math.max(80, w - padL - padR);
      var plotH = Math.max(80, h - padT - padB);

      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      var sessions = Presets.UNIVERSAL_DOCK_PRESETS.trajectory_sessions.slice();
      sessions.push({
        session: "LIVE",
        assisted: transfer.assisted_score,
        unassisted: transfer.unassisted_score
      });

      ctx.font = (compact ? "10.5px" : "11.5px") + " ui-monospace, monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (var y = 0; y <= 4; y++) {
        var val = y * 0.25;
        var py = padT + (1 - val) * plotH;
        ctx.strokeStyle = c.grid;
        ctx.lineWidth = 1;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(padL, py);
        ctx.lineTo(w - padR, py);
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.fillText(val.toFixed(2), padL - 6, py);
      }

      // 0.70 Good reference guide
      var py70 = padT + (1 - 0.70) * plotH;
      ctx.strokeStyle = c.amber;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(padL, py70);
      ctx.lineTo(w - padR, py70);
      ctx.stroke();
      ctx.setLineDash([]);

      var stepX = plotW / Math.max(1, sessions.length - 1);

      // Shaded transfer retention gap polygon between Assisted & Unassisted
      ctx.fillStyle = c.deltaBand;
      ctx.beginPath();
      for (var i = 0; i < sessions.length; i++) {
        var gx = padL + i * stepX;
        var gy = padT + (1 - sessions[i].assisted) * plotH;
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      for (var k = sessions.length - 1; k >= 0; k--) {
        ctx.lineTo(padL + k * stepX, padT + (1 - sessions[k].unassisted) * plotH);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (i = 0; i < sessions.length; i++) {
        var sx = padL + i * stepX;
        var sy = padT + (1 - sessions[i].assisted) * plotH;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.strokeStyle = c.green;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (i = 0; i < sessions.length; i++) {
        sx = padL + i * stepX;
        sy = padT + (1 - sessions[i].unassisted) * plotH;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.textBaseline = "top";
      for (i = 0; i < sessions.length; i++) {
        sx = padL + i * stepX;
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.arc(sx, padT + (1 - sessions[i].assisted) * plotH, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.green;
        ctx.beginPath();
        ctx.arc(sx, padT + (1 - sessions[i].unassisted) * plotH, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.text;
        ctx.textAlign = i === 0 ? "left" : (i === sessions.length - 1 ? "right" : "center");
        ctx.fillText(sessions[i].session, sx, padT + plotH + 8);
      }

      // Responsive legend
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      if (compact) {
        ctx.fillStyle = c.accent;
        ctx.fillRect(padL, 8, 8, 8);
        ctx.fillStyle = c.text;
        ctx.fillText("Assisted", padL + 12, 12);

        ctx.fillStyle = c.green;
        ctx.fillRect(padL + 92, 8, 8, 8);
        ctx.fillStyle = c.text;
        ctx.fillText("Unassisted", padL + 104, 12);

        ctx.fillStyle = c.amber;
        ctx.fillRect(padL, 23, 8, 8);
        ctx.fillStyle = c.muted;
        ctx.fillText("0.70 Good Bar", padL + 12, 27);
      } else {
        ctx.fillStyle = c.accent;
        ctx.fillRect(padL, 11, 9, 9);
        ctx.fillStyle = c.text;
        ctx.fillText("Assisted Score", padL + 13, 15.5);

        ctx.fillStyle = c.green;
        ctx.fillRect(padL + 136, 11, 9, 9);
        ctx.fillStyle = c.text;
        ctx.fillText("Unassisted Score", padL + 149, 15.5);

        ctx.fillStyle = c.amber;
        ctx.fillRect(padL + 292, 11, 9, 9);
        ctx.fillStyle = c.muted;
        ctx.fillText("0.70 Good Threshold", padL + 305, 15.5);
      }
    }
  }

  function extractHexBytePairs(rawText, stripCanPrefix) {
    if (typeof rawText !== "string") {
      return { prefixId: null, pairs: [] };
    }
    var trimmed = rawText.trim();
    var prefixId = null;
    if (stripCanPrefix) {
      var m = trimmed.match(/^(?:0x)?(1[0-9a-fA-F]{2})\s*[:,\s]\s*(.+)$/);
      if (m) {
        prefixId = "0x" + m[1].toUpperCase();
        trimmed = m[2];
      }
    }
    var cleaned = trimmed.replace(/0x/gi, " ").replace(/[^0-9a-fA-F]/g, "").toUpperCase();
    var pairs = [];
    for (var i = 0; i + 1 < cleaned.length; i += 2) {
      pairs.push(cleaned.substr(i, 2));
    }
    return { prefixId: prefixId, pairs: pairs };
  }

  function renderHexInspector(containerId, rawText, mode) {
    var box = $(containerId);
    if (!box) {
      return;
    }
    while (box.firstChild) {
      box.removeChild(box.firstChild);
    }
    var parsed = extractHexBytePairs(rawText, mode === "can");
    var pairs = parsed.pairs;
    if (pairs.length === 0) {
      var emptyPre = document.createElement("pre");
      emptyPre.className = "hex-dump-lines";
      emptyPre.textContent = "0000: (enter hex bytes above to inspect byte offsets)";
      box.appendChild(emptyPre);
      return;
    }

    var fieldsRow = document.createElement("div");
    fieldsRow.className = "hex-fields";
    var descriptors = [];
    if (mode === "can") {
      if (parsed.prefixId) {
        descriptors.push({ off: "ID", val: parsed.prefixId, lbl: "can_id" });
        descriptors.push({ off: "00.." + String(Math.max(0, pairs.length - 1)).padStart(2, "0"), val: pairs.slice(0, 8).join(" "), lbl: "data[" + Math.min(8, pairs.length) + "]" });
      } else if (pairs.length === 16) {
        descriptors.push({ off: "00..03", val: pairs.slice(0, 4).join(" "), lbl: "ts_ms (LE)" });
        descriptors.push({ off: "04..05", val: pairs.slice(4, 6).join(" "), lbl: "can_id" });
        descriptors.push({ off: "06", val: pairs[6], lbl: "dlc" });
        descriptors.push({ off: "07", val: pairs[7], lbl: "flags" });
        descriptors.push({ off: "08..0F", val: pairs.slice(8, 16).join(" "), lbl: "payload[8]" });
      } else {
        descriptors.push({ off: "00.." + (pairs.length - 1).toString(16).toUpperCase().padStart(2, "0"), val: pairs.length + "B", lbl: "raw frame" });
      }
    } else {
      if (pairs.length >= 8) {
        descriptors.push({ off: "00", val: pairs[0], lbl: "ver" });
        descriptors.push({ off: "01", val: pairs[1], lbl: "type" });
        descriptors.push({ off: "02..03", val: pairs.slice(2, 4).join(" "), lbl: "seq (LE)" });
        descriptors.push({ off: "04..07", val: pairs.slice(4, 8).join(" "), lbl: "ts_ms (LE)" });
        if (pairs.length === 48) {
          descriptors.push({ off: "08..2F", val: "10x f32", lbl: "stream kinematics" });
        } else if (pairs.length === 32) {
          descriptors.push({ off: "08..0F", val: pairs.slice(8, 16).join(" "), lbl: "episode + flags" });
          descriptors.push({ off: "10..1F", val: "4x f32", lbl: "event metrics" });
        }
      } else {
        descriptors.push({ off: "00.." + (pairs.length - 1).toString(16).toUpperCase().padStart(2, "0"), val: pairs.length + "B", lbl: "raw datagram" });
      }
    }

    for (var d = 0; d < descriptors.length; d++) {
      var chip = document.createElement("span");
      chip.className = "hex-chip";
      var offSpan = document.createElement("span");
      offSpan.className = "hex-chip-offset";
      offSpan.textContent = "[" + descriptors[d].off + "] " + descriptors[d].lbl + ":";
      var valSpan = document.createElement("span");
      valSpan.className = "hex-chip-val";
      valSpan.textContent = descriptors[d].val;
      chip.appendChild(offSpan);
      chip.appendChild(valSpan);
      fieldsRow.appendChild(chip);
    }
    box.appendChild(fieldsRow);

    var lines = [];
    for (var r = 0; r < pairs.length; r += 16) {
      var chunk = pairs.slice(r, r + 16);
      var left8 = chunk.slice(0, 8).join(" ");
      var right8 = chunk.slice(8, 16).join(" ");
      var rowHex = right8 ? (left8 + "  " + right8) : left8;
      lines.push(r.toString(16).toUpperCase().padStart(4, "0") + ": " + rowHex);
    }
    var dumpPre = document.createElement("pre");
    dumpPre.className = "hex-dump-lines";
    dumpPre.textContent = lines.join("\n");
    box.appendChild(dumpPre);
  }

  function populateBomTable() {
    var items = Presets.BOM_ITEMS;
    var tbody = $("bom-table-body");
    while (tbody.firstChild) {
      tbody.removeChild(tbody.firstChild);
    }
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var tr = document.createElement("tr");
      var pick = [item.item_id, item.subsystem, item.part_name, String(item.qty), item.pkg_spec, item.interface_pinout];
      for (var c = 0; c < pick.length; c++) {
        var td = document.createElement("td");
        td.setAttribute("data-label", BOM_TABLE_HEADERS[c]);
        td.textContent = pick[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    $("bom-total-badge").textContent = items.length + " Line Items";
  }

  function renderIpInspectModal(shouldFocusActiveTab) {
    var tabBtns = document.querySelectorAll("#ipInspectTabGroup button[data-inspect-tab]");
    var activeTabEl = null;
    for (var i = 0; i < tabBtns.length; i++) {
      var b = tabBtns[i];
      var active = b.getAttribute("data-inspect-tab") === state.inspectTab;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
      if (active) {
        activeTabEl = b;
      }
    }
    if (shouldFocusActiveTab && activeTabEl && typeof activeTabEl.focus === "function") {
      activeTabEl.focus();
    }

    var metaBar = $("ipInspectMetaBar");
    while (metaBar.firstChild) {
      metaBar.removeChild(metaBar.firstChild);
    }

    var pre = $("ipInspectPre");
    var cadPanel = $("ipInspectCadWrap");
    var bomWrap = $("ipInspectBomWrap");

    if (state.inspectTab === "cad") {
      cadPanel.classList.remove("is-hidden");
      cadPanel.hidden = false;
      bomWrap.classList.add("is-hidden");
      bomWrap.hidden = true;
      var chips = [
        "Envelope: 200 x 150 x 60 mm",
        "Wall: 3.0 mm",
        "Read-Only Keep-Out Spec",
        "Zero Manufacturing Downloads"
      ];
      chips.forEach(function (txt) {
        var span = document.createElement("span");
        span.className = "badge";
        span.textContent = txt;
        metaBar.appendChild(span);
      });
      pre.textContent = JSON.stringify(Presets.CAD_ENVELOPE_SUMMARY, null, 2);
    } else {
      cadPanel.classList.add("is-hidden");
      cadPanel.hidden = true;
      bomWrap.classList.remove("is-hidden");
      bomWrap.hidden = false;
      var bomChips = [
        "Rev A BOM: " + Presets.BOM_ITEMS.length + " Line Items",
        "Read-Only Hardware Table",
        "Read-Only Browser Preview"
      ];
      bomChips.forEach(function (txt) {
        var span = document.createElement("span");
        span.className = "badge";
        span.textContent = txt;
        metaBar.appendChild(span);
      });
      var modalBomBody = $("ipInspectBomBody");
      while (modalBomBody.firstChild) {
        modalBomBody.removeChild(modalBomBody.firstChild);
      }
      Presets.BOM_ITEMS.forEach(function (item) {
        var tr = document.createElement("tr");
        var vals = [item.item_id, item.subsystem, item.part_name, String(item.qty), item.pkg_spec, item.notes];
        for (var mc = 0; mc < vals.length; mc++) {
          var td = document.createElement("td");
          td.setAttribute("data-label", MODAL_BOM_HEADERS[mc]);
          td.textContent = vals[mc];
          tr.appendChild(td);
        }
        modalBomBody.appendChild(tr);
      });
    }
  }

  function refreshAllMetricsAndViews() {
    updateFrontPanelLeds();
    refreshTab1Kpis();
    refreshTab2Fdr();
    refreshTab3Arcade();
    refreshTab4UniversalDock();
  }

  function switchTab(tabNum, shouldFocus) {
    state.activeTab = tabNum;
    var btns = document.querySelectorAll(".tab-btn");
    var panels = document.querySelectorAll(".tab-panel");
    var activeBtn = null;
    for (var i = 0; i < btns.length; i++) {
      var active = Number(btns[i].getAttribute("data-tab")) === tabNum;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-selected", active ? "true" : "false");
      btns[i].setAttribute("tabindex", active ? "0" : "-1");
      if (active) {
        activeBtn = btns[i];
      }
    }
    for (var p = 0; p < panels.length; p++) {
      var pActive = panels[p].id === "tab-panel-" + tabNum;
      panels[p].classList.toggle("is-active", pActive);
      panels[p].hidden = !pActive;
    }
    if (shouldFocus && activeBtn && typeof activeBtn.focus === "function") {
      activeBtn.focus();
    }
    refreshAllMetricsAndViews();
  }

  function bindEvents() {
    var tabBtns = document.querySelectorAll(".tab-btn");
    var totalTabs = tabBtns.length;
    for (var i = 0; i < totalTabs; i++) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          switchTab(Number(btn.getAttribute("data-tab")), false);
        });
        btn.addEventListener("keydown", function (ev) {
          var targetIdx = -1;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
            targetIdx = (idx + 1) % totalTabs;
          } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
            targetIdx = (idx - 1 + totalTabs) % totalTabs;
          } else if (ev.key === "Home") {
            targetIdx = 0;
          } else if (ev.key === "End") {
            targetIdx = totalTabs - 1;
          }
          if (targetIdx >= 0) {
            ev.preventDefault();
            var nextNum = Number(tabBtns[targetIdx].getAttribute("data-tab"));
            switchTab(nextNum, true);
          }
        });
      })(tabBtns[i], i);
    }

    var resizeRaf = 0;
    window.addEventListener("resize", function () {
      if (resizeRaf) {
        return;
      }
      resizeRaf = window.requestAnimationFrame(function () {
        resizeRaf = 0;
        refreshAllMetricsAndViews();
      });
    });

    $("theme-toggle").addEventListener("click", function () {
      var nextFolio = state.theme === "dark" ? "vellum" : "nocturnal";
      if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
        window.ZoeTheme.apply(nextFolio);
      } else {
        syncThemeVisuals(nextFolio);
      }
      refreshAllMetricsAndViews();
    });

    window.addEventListener("zoe-theme-change", function (ev) {
      var nextTheme = ev && ev.detail && ev.detail.theme ? ev.detail.theme : "nocturnal";
      syncThemeVisuals(nextTheme);
      refreshAllMetricsAndViews();
    });

    if (typeof MutationObserver === "function" && document.body) {
      var bodyThemeObserver = new MutationObserver(function () {
        var bodyTheme = document.body.getAttribute("data-theme");
        if (bodyTheme === "vellum" && state.theme !== "light") {
          syncThemeVisuals("vellum");
          refreshAllMetricsAndViews();
        } else if (bodyTheme === "nocturnal" && state.theme !== "dark") {
          syncThemeVisuals("nocturnal");
          refreshAllMetricsAndViews();
        }
      });
      bodyThemeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }

    $("hw-power-btn").addEventListener("click", function () {
      state.powerOn = !state.powerOn;
      if (!state.powerOn) {
        state.sessionActive = false;
        state.blockActive = false;
      }
      updateFrontPanelLeds();
      addEventLog(state.powerOn ? "POWER_ON" : "POWER_OFF", null, null, "Hardware pushbutton toggled");
    });

    $("btn-start-session").addEventListener("click", function () {
      state.powerOn = true;
      state.sessionActive = true;
      state.blockActive = false;
      updateFrontPanelLeds();
      addEventLog("START_SESSION", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Session initialized (listen-only)");
    });

    $("btn-start-block").addEventListener("click", function () {
      state.powerOn = true;
      state.sessionActive = true;
      state.blockActive = true;
      updateFrontPanelLeds();
      addEventLog("START_BLOCK", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Block capture started (LOG blinking green)");
    });

    $("btn-end-block").addEventListener("click", function () {
      state.blockActive = false;
      updateFrontPanelLeds();
      addEventLog("END_BLOCK", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Block flushed to cartridge summary");
    });

    $("btn-instability").addEventListener("click", function () {
      var found = getSampleAtTime(state.scrubSec);
      found.sample.instability_flag = true;
      found.sample.root_cause = "Manual staff instability pin @" + found.sample.t_s + "s";
      state.activeDataset.pins.push({
        t_s: found.sample.t_s,
        index: found.index,
        score: found.sample.score,
        roll_good: found.sample.roll_good,
        reason: found.sample.root_cause
      });
      refreshAllMetricsAndViews();
      addEventLog("MANUAL_INSTABILITY", found.sample.score, found.sample.roll_good, found.sample.root_cause);
    });

    $("btn-demo-session").addEventListener("click", function () {
      state.demoSeed += 17;
      state.powerOn = true;
      state.sessionActive = true;
      loadDemoDataset(true);
      addEventLog("TRY_DEMO_SESSION", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Loaded verified 300s scenario seed=" + state.demoSeed);
    });

    $("btn-golden-10").addEventListener("click", function () {
      state.powerOn = true;
      state.sessionActive = true;
      loadGolden10Dataset();
    });

    $("failure-mode-select").addEventListener("change", function (ev) {
      state.failureMode = ev.target.value;
      if (state.datasetMode === "demo") {
        loadDemoDataset(false);
      } else {
        updateFrontPanelLeds();
      }
      addEventLog("FAILURE_SIM_" + state.failureMode.toUpperCase(), null, null, "Simulated mode: " + state.failureMode);
    });

    $("fdr-scrubber").addEventListener("input", function (ev) {
      state.scrubSec = Number(ev.target.value);
      refreshTab2Fdr();
    });

    var fdrCanvas = $("fdr-canvas");
    if (fdrCanvas) {
      var isScrubDragging = false;
      function scrubFromPointer(ev) {
        if (!fdrPlotGeom || !state.activeDataset) {
          return;
        }
        var rect = fdrCanvas.getBoundingClientRect();
        var relX = ev.clientX - rect.left;
        var frac = Engine.clamp01((relX - fdrPlotGeom.padL) / Math.max(1, fdrPlotGeom.plotW));
        var step = Number($("fdr-scrubber").step) || 2;
        var maxVal = Number($("fdr-scrubber").max) || fdrPlotGeom.maxT;
        var snapped = Math.min(maxVal, Math.max(0, Math.round((frac * maxVal) / step) * step));
        state.scrubSec = snapped;
        $("fdr-scrubber").value = String(snapped);
        refreshTab2Fdr();
      }
      fdrCanvas.addEventListener("click", function (ev) {
        scrubFromPointer(ev);
      });
      fdrCanvas.addEventListener("pointerdown", function (ev) {
        isScrubDragging = true;
        if (typeof fdrCanvas.setPointerCapture === "function" && typeof ev.pointerId === "number") {
          try {
            fdrCanvas.setPointerCapture(ev.pointerId);
          } catch (_e) {
            // Ignore synthetic events without active pointerId
          }
        }
        scrubFromPointer(ev);
      });
      fdrCanvas.addEventListener("pointermove", function (ev) {
        if (isScrubDragging) {
          scrubFromPointer(ev);
        }
      });
      fdrCanvas.addEventListener("pointerup", function () {
        isScrubDragging = false;
      });
      fdrCanvas.addEventListener("pointercancel", function () {
        isScrubDragging = false;
      });
    }

    $("fdr-reset-btn").addEventListener("click", function () {
      if (state.playingRewind) {
        clearInterval(state.rewindTimer);
        state.playingRewind = false;
        $("fdr-play-btn").textContent = "Play Rewind";
      }
      state.scrubSec = 0;
      $("fdr-scrubber").value = "0";
      refreshTab2Fdr();
    });

    $("fdr-play-btn").addEventListener("click", function () {
      if (state.playingRewind) {
        clearInterval(state.rewindTimer);
        state.playingRewind = false;
        $("fdr-play-btn").textContent = "Play Rewind";
      } else {
        state.playingRewind = true;
        $("fdr-play-btn").textContent = "Pause Rewind";
        state.rewindTimer = setInterval(function () {
          var step = Number($("fdr-scrubber").step) || 2;
          var maxVal = Number($("fdr-scrubber").max) || 298;
          state.scrubSec += step;
          if (state.scrubSec > maxVal) {
            state.scrubSec = 0;
          }
          $("fdr-scrubber").value = String(state.scrubSec);
          refreshTab2Fdr();
        }, 250);
      }
    });

    var dockScenarioSel = $("dock-scenario-select");
    if (dockScenarioSel) {
      dockScenarioSel.addEventListener("change", function (ev) {
        state.dockScenario = ev.target.value;
        refreshTab4UniversalDock();
      });
    }

    // Read-Only CAD & BOM Inspection Modal (Read-Only Browser Scope)
    var modal = $("ipInspectModal");
    var btnInspectCad = $("btn-inspect-cad");
    var btnInspectBom = $("btn-inspect-bom");
    var btnCloseModal = $("btnCloseIpModal");
    var lastFocusedBeforeModal = null;

    function openIpModal(tabKey, triggerBtn) {
      lastFocusedBeforeModal = triggerBtn || document.activeElement;
      state.inspectTab = tabKey;
      renderIpInspectModal(false);
      modal.hidden = false;
      modal.removeAttribute("hidden");
      modal.setAttribute("aria-hidden", "false");
      modal.classList.add("is-open");
      if (btnCloseModal && typeof btnCloseModal.focus === "function") {
        btnCloseModal.focus();
      }
    }

    function closeIpModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      modal.hidden = true;
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
      lastFocusedBeforeModal = null;
    }

    btnInspectCad.addEventListener("click", function () {
      openIpModal("cad", btnInspectCad);
    });
    btnInspectBom.addEventListener("click", function () {
      openIpModal("bom", btnInspectBom);
    });
    btnCloseModal.addEventListener("click", closeIpModal);
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) {
        closeIpModal();
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("is-open")) {
        ev.preventDefault();
        closeIpModal();
      }
    });
    var modalTabBtns = document.querySelectorAll("#ipInspectTabGroup button[data-inspect-tab]");
    modalTabBtns.forEach(function (tabBtn, mIdx) {
      tabBtn.addEventListener("click", function () {
        state.inspectTab = tabBtn.getAttribute("data-inspect-tab") || "cad";
        renderIpInspectModal(false);
      });
      tabBtn.addEventListener("keydown", function (ev) {
        var nextModalIdx = -1;
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
          nextModalIdx = (mIdx + 1) % modalTabBtns.length;
        } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
          nextModalIdx = (mIdx - 1 + modalTabBtns.length) % modalTabBtns.length;
        } else if (ev.key === "Home") {
          nextModalIdx = 0;
        } else if (ev.key === "End") {
          nextModalIdx = modalTabBtns.length - 1;
        }
        if (nextModalIdx >= 0) {
          ev.preventDefault();
          state.inspectTab = modalTabBtns[nextModalIdx].getAttribute("data-inspect-tab") || "cad";
          renderIpInspectModal(true);
        }
      });
    });

    function runCanDecode() {
      var rawVal = $("can-hex-input").value;
      renderHexInspector("can-byte-map", rawVal, "can");
      var res = Engine.decodeCanPacket(rawVal);
      $("can-decode-output").textContent = JSON.stringify(res, null, 2);
    }

    function runUdpDecode() {
      var rawVal = $("udp-hex-input").value;
      renderHexInspector("udp-byte-map", rawVal, "udp");
      var res = Engine.decodeUdpPacket(rawVal);
      $("udp-decode-output").textContent = JSON.stringify(res, null, 2);
    }

    var canSamples = document.querySelectorAll("[data-can-sample]");
    for (var cs = 0; cs < canSamples.length; cs++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-can-sample");
          $("can-hex-input").value = Presets.CAN_UDP_SAMPLES[key];
          runCanDecode();
        });
      })(canSamples[cs]);
    }

    $("btn-decode-can").addEventListener("click", runCanDecode);
    $("can-hex-input").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runCanDecode();
      }
    });

    var udpSamples = document.querySelectorAll("[data-udp-sample]");
    for (var us = 0; us < udpSamples.length; us++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-udp-sample");
          $("udp-hex-input").value = Presets.CAN_UDP_SAMPLES[key];
          runUdpDecode();
        });
      })(udpSamples[us]);
    }

    $("btn-decode-udp").addEventListener("click", runUdpDecode);
    $("udp-hex-input").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runUdpDecode();
      }
    });
  }

  function init() {
    var initialFolio = window.ZoeTheme && typeof window.ZoeTheme.get === "function"
      ? window.ZoeTheme.get()
      : (document.body && document.body.getAttribute("data-theme") === "vellum" ? "vellum" : "nocturnal");
    syncThemeVisuals(initialFolio);
    buildTapScales();
    populateBomTable();
    bindEvents();
    loadDemoDataset(true);
    $("can-hex-input").value = Presets.CAN_UDP_SAMPLES.can_16b_0x100;
    renderHexInspector("can-byte-map", $("can-hex-input").value, "can");
    $("can-decode-output").textContent = JSON.stringify(Engine.decodeCanPacket($("can-hex-input").value), null, 2);
    $("udp-hex-input").value = Presets.CAN_UDP_SAMPLES.udp_32b_event;
    renderHexInspector("udp-byte-map", $("udp-hex-input").value, "udp");
    $("udp-decode-output").textContent = JSON.stringify(Engine.decodeUdpPacket($("udp-hex-input").value), null, 2);
    addEventLog("BOOT_COMPLETE", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Offline zero-CDN studio initialized");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
