/* Zoe Swellmark AM-1 Autonomy Monitor Studio - Main Interactive Application
 * Creative Intelligence | Zero-CDN, zero inline style/handler, offline file:// and http:// compatible.
 * Commercial IP Lock Edition: read-only CAD & BOM inspection modals + pre-computed verified telemetry snapshots.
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
    return {
      bg: cs.getPropertyValue("--bezel").trim() || "#06080B",
      surface: cs.getPropertyValue("--surface").trim() || "#12171E",
      border: cs.getPropertyValue("--border").trim() || "#2A3544",
      text: cs.getPropertyValue("--text").trim() || "#ECE8DC",
      muted: cs.getPropertyValue("--text-muted").trim() || "#C5C0B2",
      accent: cs.getPropertyValue("--accent").trim() || "#72C7E3",
      green: cs.getPropertyValue("--green").trim() || "#34D399",
      amber: cs.getPropertyValue("--amber").trim() || "#F0BC5E",
      red: cs.getPropertyValue("--red").trim() || "#F79468"
    };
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

  function drawFdrChart() {
    var canvas = $("fdr-canvas");
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext("2d");
    var c = getThemeColors();
    var w = canvas.width;
    var h = canvas.height;
    var padL = 48;
    var padR = 20;
    var padT = 22;
    var padB = 34;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = c.border;
    ctx.lineWidth = 1;
    ctx.font = "12px monospace";
    ctx.fillStyle = c.muted;
    var yTicks = [0.0, 0.25, 0.50, 0.70, 1.0];
    for (var y = 0; y < yTicks.length; y++) {
      var val = yTicks[y];
      var py = padT + (1.0 - val) * plotH;
      ctx.beginPath();
      ctx.moveTo(padL, py);
      ctx.lineTo(w - padR, py);
      if (val === 0.70) {
        ctx.strokeStyle = c.green;
      } else if (val === 0.50) {
        ctx.strokeStyle = c.amber;
      } else {
        ctx.strokeStyle = c.border;
      }
      ctx.stroke();
      ctx.fillText(val.toFixed(2), 6, py + 4);
    }

    var tl = state.activeDataset.timeline;
    var maxT = Math.max(1, state.activeDataset.duration_s);

    function xForT(t) {
      return padL + (t / maxT) * plotW;
    }
    function yForV(v) {
      return padT + (1.0 - Engine.clamp01(v)) * plotH;
    }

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
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (i = 0; i < tl.length; i++) {
      x = xForT(tl[i].t_s);
      yy = yForV(tl[i].score);
      if (i === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    var pins = state.activeDataset.pins;
    for (i = 0; i < pins.length; i++) {
      var px = xForT(pins[i].t_s);
      var ppy = yForV(pins[i].score);
      ctx.fillStyle = c.red;
      ctx.beginPath();
      ctx.arc(px, ppy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.text;
      ctx.fillText("!", px - 3, ppy - 10);
    }

    var curX = xForT(state.scrubSec);
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(curX, padT);
    ctx.lineTo(curX, h - padB);
    ctx.stroke();

    ctx.fillStyle = c.accent;
    ctx.fillText("Quality Score", padL + 8, 15);
    ctx.fillStyle = c.green;
    ctx.fillText("Rolling Good", padL + 115, 15);
    ctx.fillStyle = c.amber;
    ctx.fillText("Rolling Acceptable", padL + 215, 15);
    ctx.fillStyle = c.red;
    ctx.fillText("Instability Pin", padL + 355, 15);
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
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext("2d");
      var c = getThemeColors();
      var w = canvas.width;
      var h = canvas.height;
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      var barX = 24;
      var barY = 30;
      var barW = w - 48;
      var barH = 38;

      ctx.fillStyle = c.surface;
      ctx.fillRect(barX, barY, barW, barH);
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 2;
      ctx.strokeRect(barX, barY, barW, barH);

      var fillColor = goodPct >= 0.70 ? c.green : (goodPct >= 0.40 ? c.amber : c.red);
      ctx.fillStyle = fillColor;
      ctx.fillRect(barX + 2, barY + 2, Math.max(4, (barW - 4) * Engine.clamp01(goodPct)), barH - 4);

      var marks = [{ v: 0.40, label: "40%" }, { v: 0.70, label: "70%" }];
      ctx.font = "12px monospace";
      for (var m = 0; m < marks.length; m++) {
        var mx = barX + marks[m].v * barW;
        ctx.strokeStyle = c.text;
        ctx.beginPath();
        ctx.moveTo(mx, barY - 6);
        ctx.lineTo(mx, barY + barH + 6);
        ctx.stroke();
        ctx.fillStyle = c.text;
        ctx.fillText(marks[m].label, mx - 12, barY + barH + 22);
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
    if (canvas && canvas.getContext) {
      var ctx = canvas.getContext("2d");
      var c = getThemeColors();
      var w = canvas.width;
      var h = canvas.height;
      var padL = 52;
      var padR = 24;
      var padT = 26;
      var padB = 34;
      var plotW = w - padL - padR;
      var plotH = h - padT - padB;

      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);

      var sessions = Presets.UNIVERSAL_DOCK_PRESETS.trajectory_sessions.slice();
      sessions.push({
        session: "LIVE",
        assisted: transfer.assisted_score,
        unassisted: transfer.unassisted_score
      });

      ctx.font = "12px monospace";
      for (var y = 0; y <= 4; y++) {
        var val = y * 0.25;
        var py = padT + (1 - val) * plotH;
        ctx.strokeStyle = c.border;
        ctx.beginPath();
        ctx.moveTo(padL, py);
        ctx.lineTo(w - padR, py);
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.fillText(val.toFixed(2), 8, py + 4);
      }

      var stepX = plotW / Math.max(1, sessions.length - 1);
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (var i = 0; i < sessions.length; i++) {
        var sx = padL + i * stepX;
        var sy = padT + (1 - sessions[i].assisted) * plotH;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.strokeStyle = c.green;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (i = 0; i < sessions.length; i++) {
        sx = padL + i * stepX;
        sy = padT + (1 - sessions[i].unassisted) * plotH;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      for (i = 0; i < sessions.length; i++) {
        sx = padL + i * stepX;
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.arc(sx, padT + (1 - sessions[i].assisted) * plotH, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.green;
        ctx.beginPath();
        ctx.arc(sx, padT + (1 - sessions[i].unassisted) * plotH, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.text;
        ctx.fillText(sessions[i].session, sx - 14, h - 10);
      }

      ctx.fillStyle = c.accent;
      ctx.fillText("Assisted Score", padL + 8, 16);
      ctx.fillStyle = c.green;
      ctx.fillText("Unassisted Score", padL + 135, 16);
    }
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
      var pick = [item.item_id, item.subsystem, item.part_name, String(item.qty), "$" + item.ext_usd, item.interface_pinout];
      for (var c = 0; c < pick.length; c++) {
        var td = document.createElement("td");
        td.textContent = pick[c];
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    $("bom-total-badge").textContent = items.length + " Line Items";
  }

  function renderIpInspectModal() {
    var tabBtns = document.querySelectorAll("#ipInspectTabGroup button[data-inspect-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      var b = tabBtns[i];
      var active = b.getAttribute("data-inspect-tab") === state.inspectTab;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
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
      bomWrap.classList.add("is-hidden");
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
      bomWrap.classList.remove("is-hidden");
      var bomChips = [
        "Rev A BOM: " + Presets.BOM_ITEMS.length + " Line Items",
        "Read-Only Hardware Table",
        "Commercial Licensing Required for Full Pack"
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
        [item.item_id, item.subsystem, item.part_name, String(item.qty), "$" + item.ext_usd, item.notes].forEach(function (val) {
          var td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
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

  function switchTab(tabNum) {
    state.activeTab = tabNum;
    var btns = document.querySelectorAll(".tab-btn");
    var panels = document.querySelectorAll(".tab-panel");
    for (var i = 0; i < btns.length; i++) {
      var active = Number(btns[i].getAttribute("data-tab")) === tabNum;
      btns[i].classList.toggle("is-active", active);
      btns[i].setAttribute("aria-selected", active ? "true" : "false");
    }
    for (var p = 0; p < panels.length; p++) {
      var pActive = panels[p].id === "tab-panel-" + tabNum;
      panels[p].classList.toggle("is-active", pActive);
      panels[p].hidden = !pActive;
    }
    refreshAllMetricsAndViews();
  }

  function bindEvents() {
    var tabBtns = document.querySelectorAll(".tab-btn");
    for (var i = 0; i < tabBtns.length; i++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          switchTab(Number(btn.getAttribute("data-tab")));
        });
      })(tabBtns[i]);
    }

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

    // Read-Only CAD & BOM Inspection Modal (Commercial IP Lock)
    var modal = $("ipInspectModal");
    var btnInspectCad = $("btn-inspect-cad");
    var btnInspectBom = $("btn-inspect-bom");
    var btnCloseModal = $("btnCloseIpModal");
    var lastFocusedBeforeModal = null;

    function openIpModal(tabKey, triggerBtn) {
      lastFocusedBeforeModal = triggerBtn || document.activeElement;
      state.inspectTab = tabKey;
      renderIpInspectModal();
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
    document.querySelectorAll("#ipInspectTabGroup button[data-inspect-tab]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        state.inspectTab = tabBtn.getAttribute("data-inspect-tab") || "cad";
        renderIpInspectModal();
      });
    });

    var canSamples = document.querySelectorAll("[data-can-sample]");
    for (var cs = 0; cs < canSamples.length; cs++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-can-sample");
          $("can-hex-input").value = Presets.CAN_UDP_SAMPLES[key];
          var res = Engine.decodeCanPacket($("can-hex-input").value);
          $("can-decode-output").textContent = JSON.stringify(res, null, 2);
        });
      })(canSamples[cs]);
    }

    $("btn-decode-can").addEventListener("click", function () {
      var res = Engine.decodeCanPacket($("can-hex-input").value);
      $("can-decode-output").textContent = JSON.stringify(res, null, 2);
    });

    var udpSamples = document.querySelectorAll("[data-udp-sample]");
    for (var us = 0; us < udpSamples.length; us++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-udp-sample");
          $("udp-hex-input").value = Presets.CAN_UDP_SAMPLES[key];
          var res = Engine.decodeUdpPacket($("udp-hex-input").value);
          $("udp-decode-output").textContent = JSON.stringify(res, null, 2);
        });
      })(udpSamples[us]);
    }

    $("btn-decode-udp").addEventListener("click", function () {
      var res = Engine.decodeUdpPacket($("udp-hex-input").value);
      $("udp-decode-output").textContent = JSON.stringify(res, null, 2);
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
    $("can-decode-output").textContent = JSON.stringify(Engine.decodeCanPacket($("can-hex-input").value), null, 2);
    $("udp-hex-input").value = Presets.CAN_UDP_SAMPLES.udp_32b_event;
    $("udp-decode-output").textContent = JSON.stringify(Engine.decodeUdpPacket($("udp-hex-input").value), null, 2);
    addEventLog("BOOT_COMPLETE", state.activeDataset.summary.mean_score, state.activeDataset.summary.good_pct, "Offline zero-CDN studio initialized");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
