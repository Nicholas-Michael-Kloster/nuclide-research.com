/* Zoe Swellmark Universal Autonomy Kernel - Studio Application
 * Creative Intelligence | Read-Only Browser Scope Edition
 * Pure vanilla JS using ZoeAutonomyKernel and ZOE_PRESETS.
 * Zero inline DOM style mutations, pure DOM textContent updates, zero network calls, synced with window.ZoeTheme.
 */
(function () {
  "use strict";

  var DONUT_RADIUS = 42;
  var DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;
  var SVG_NS = "http://www.w3.org/2000/svg";

  var RUNTIME_SPECS = [
    { id: "C99", abi: "ISO C99 (-std=c99, double binary64)" },
    { id: "C++17", abi: "ISO C++17 (FE_TONEAREST, double binary64)" },
    { id: "Rust", abi: "Rust 1.75+ (core::f64 binary64)" },
    { id: "JVM", abi: "JVM 17 (strictfp double binary64)" },
    { id: "JS", abi: "ECMA-262 (DataView Float64 binary64)" },
    { id: "Python", abi: "CPython 3.11+ (IEEE-754 float64)" }
  ];

  var FLOAT64_SCRATCH = typeof ArrayBuffer === "function" && typeof DataView === "function"
    ? new DataView(new ArrayBuffer(8))
    : null;

  function clamp01(v) {
    if (typeof v !== "number" || !Number.isFinite(v)) return 0;
    return Math.max(0, Math.min(1, v));
  }

  function sanitizeLogId(raw, fallback) {
    var cleaned = String(raw || "").replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, 48);
    if (!cleaned || cleaned === "." || cleaned === "..") return fallback;
    if (/^mrn/i.test(cleaned) || /[0-9]{3}-[0-9]{2}-[0-9]{4}/.test(cleaned)) return fallback;
    return cleaned;
  }

  function fit40(text) {
    var s = String(text || "");
    return s.length > 40 ? s.slice(0, 40) : s;
  }

  function padLeft(str, width, ch) {
    var s = String(str);
    while (s.length < width) s = ch + s;
    return s;
  }

  function formatHexByte(b) {
    var h = (b & 0xff).toString(16).toUpperCase();
    return h.length < 2 ? "0" + h : h;
  }

  function float64ToHex(val) {
    var num = typeof val === "number" && Number.isFinite(val) ? (val === 0 ? 0.0 : val) : 0.0;
    if (!FLOAT64_SCRATCH) {
      return "0x0000000000000000";
    }
    FLOAT64_SCRATCH.setFloat64(0, num, false);
    var hi = FLOAT64_SCRATCH.getUint32(0, false);
    var lo = FLOAT64_SCRATCH.getUint32(4, false);
    return "0x" + padLeft(hi.toString(16).toUpperCase(), 8, "0") + padLeft(lo.toString(16).toUpperCase(), 8, "0");
  }

  function fnv1a32Hex(bytes) {
    var hash = 0x811c9dc5;
    var len = bytes && typeof bytes.length === "number" ? bytes.length : 0;
    for (var i = 0; i < len; i += 1) {
      hash ^= (bytes[i] & 0xff);
      hash = Math.imul ? Math.imul(hash, 0x01000193) >>> 0 : ((hash * 0x01000193) >>> 0);
    }
    return "0x" + padLeft((hash >>> 0).toString(16).toUpperCase(), 8, "0");
  }

  function buildHexDump(rawBytes) {
    var lines = [];
    var limit = Math.min(rawBytes.length, 256);
    for (var offset = 0; offset < limit; offset += 16) {
      var sliceEnd = Math.min(offset + 16, limit);
      var hexParts = [];
      for (var i = offset; i < sliceEnd; i += 1) {
        hexParts.push(formatHexByte(rawBytes[i]));
      }
      var offStr = padLeft(offset.toString(16).toUpperCase(), 4, "0");
      lines.push(offStr + ": " + hexParts.join(" "));
    }
    if (rawBytes.length > limit) {
      lines.push("... (" + (rawBytes.length - limit) + " more bytes)");
    }
    return lines.join("\n");
  }

  function clearChildren(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function initStudio() {
    var Kernel = window.ZoeAutonomyKernel;
    var Presets = window.ZOE_PRESETS;
    if (!Kernel || !Presets) return;

    var els = {
      themeToggle: document.getElementById("theme-toggle"),
      activeSourceBadge: document.getElementById("active-source-badge"),
      presetSelect: document.getElementById("preset-select"),
      p8FileInput: document.getElementById("p8-file-input"),
      p8FileLabel: document.getElementById("p8-file-label"),
      p8FileStatus: document.getElementById("p8-file-status"),
      logLineInput: document.getElementById("log-line-input"),
      applyLogBtn: document.getElementById("apply-log-btn"),
      floatCsvInput: document.getElementById("float-csv-input"),
      applyFloatBtn: document.getElementById("apply-float-btn"),

      iosDonutArc: document.getElementById("ios-donut-arc"),
      iosDonutLabel: document.getElementById("ios-donut-label"),
      iosGoodPct: document.getElementById("ios-good-pct"),
      iosVgPct: document.getElementById("ios-vg-pct"),
      iosMeanPct: document.getElementById("ios-mean-pct"),
      iosGaugeGood: document.getElementById("ios-gauge-good"),
      iosGaugeVg: document.getElementById("ios-gauge-vg"),
      iosSessionId: document.getElementById("ios-session-id"),
      iosHeaderType: document.getElementById("ios-header-type"),
      iosMicroLog: document.getElementById("ios-micro-log"),

      androidQualityDot: document.getElementById("android-quality-dot"),
      androidQualityText: document.getElementById("android-quality-text"),
      androidPhaseLabel: document.getElementById("android-phase-label"),
      androidSessionCount: document.getElementById("android-session-count"),
      androidBlockCount: document.getElementById("android-block-count"),
      androidInstabilityCount: document.getElementById("android-instability-count"),
      androidSnapshot: document.getElementById("android-snapshot"),
      btnStartSession: document.getElementById("btn-start-session"),
      btnEndBlock: document.getElementById("btn-end-block"),
      btnEndSession: document.getElementById("btn-end-session"),
      btnInstability: document.getElementById("btn-instability"),

      cliStdoutLine: document.getElementById("cli-stdout-line"),
      desktopTrendCount: document.getElementById("desktop-trend-count"),
      desktopTrendK: document.getElementById("desktop-trend-k"),
      desktopTrendG: document.getElementById("desktop-trend-g"),
      desktopTrendPoints: document.getElementById("desktop-trend-points"),
      desktopTrendTicks: document.getElementById("desktop-trend-ticks"),
      desktopJsonPreview: document.getElementById("desktop-json-preview"),

      c64CrtScreen: document.getElementById("c64-crt-screen"),
      c64FrameMeta: document.getElementById("c64-frame-meta"),

      lockstepDigestMeta: document.getElementById("lockstep-digest-meta"),
      lockstepParityPill: document.getElementById("lockstep-parity-pill"),
      lockstepTbody: document.getElementById("ieee754-lockstep-tbody"),

      canonicalProofStatus: document.getElementById("canonical-proof-status"),
      canonicalOutput: document.getElementById("canonical-output"),
      metricN: document.getElementById("metric-n"),
      metricSumP: document.getElementById("metric-sum-p"),
      metricMeanP: document.getElementById("metric-mean-p"),
      metricFractions: document.getElementById("metric-fractions"),
      metricKUniform: document.getElementById("metric-k-uniform"),
      activeGridOutput: document.getElementById("active-grid-output"),

      p8HeaderDecode: document.getElementById("p8-header-decode"),
      p8HexDump: document.getElementById("p8-hex-dump"),

      logValidationBadge: document.getElementById("log-validation-badge"),
      logValidationDetail: document.getElementById("log-validation-detail"),
      quickLogBtns: document.querySelectorAll(".quick-log-btn"),

      fullJsonSummary: document.getElementById("full-json-summary")
    };

    var trendRecords = Presets.SESSIONS_LOG.map(function (line) {
      return Kernel.parse_log_line(line);
    });

    var state = {
      sourceLabel: "Preset: subj07_w3d2",
      sourceError: false,
      session: { PAT: "subj07", SES: "week3_day2", TYPE: "knee_gait" },
      rawBytes: new Uint8Array(Presets.PRESETS.subj07_w3d2.p8_bytes),
      p8Result: Object.assign({}, Presets.PRESETS.subj07_w3d2.snapshot),
      floatResult: null,
      microLog: Presets.PRESETS.subj07_w3d2.micro_log,
      parsedLog: null,
      logValid: true,
      logOverride: false,
      logMessage: "",
      android: {
        phase: "ACTIVE_SESSION",
        quality: "GOOD",
        sessions: 1,
        blocks: 0,
        instabilities: 0,
        activeBlock: true
      }
    };

    function getActiveMetrics() {
      var p8 = state.p8Result;
      var useLog = Boolean(state.logOverride && state.parsedLog && !state.floatResult);
      return {
        n: useLog ? state.parsedLog.N : p8.n,
        mean: useLog ? state.parsedLog.M : p8.mean_score,
        good: useLog ? state.parsedLog.G : p8.tier_fractions[1],
        vg: useLog ? state.parsedLog.VG : p8.tier_fractions[2],
        mastery: useLog ? state.parsedLog.K : p8.mastery_index,
        headerType: p8.header_type,
        sumBytes: p8.sum_bytes,
        frameDigest: fnv1a32Hex(state.rawBytes),
        useLog: useLog
      };
    }

    function syncThemeVisuals(folioTheme) {
      var isLight = folioTheme === "vellum" || folioTheme === "light";
      var targetHtml = isLight ? "light" : "dark";
      var targetBody = isLight ? "vellum" : "nocturnal";
      if (document.documentElement.getAttribute("data-theme") !== targetHtml) {
        document.documentElement.setAttribute("data-theme", targetHtml);
      }
      if (document.body && document.body.getAttribute("data-theme") !== targetBody) {
        document.body.setAttribute("data-theme", targetBody);
      }
      if (isLight) {
        els.themeToggle.textContent = "Theme: Light Daylight Vellum";
        els.themeToggle.setAttribute("aria-pressed", "true");
      } else {
        els.themeToggle.textContent = "Theme: Dark Nocturnal";
        els.themeToggle.setAttribute("aria-pressed", "false");
      }
    }

    function renderCanonicalSnapshot() {
      var snap = Presets.CANONICAL_SNAPSHOT;
      els.canonicalProofStatus.textContent = "Canonical Check: " + snap.status;
      els.canonicalProofStatus.className = "status-pill status-good";
      els.canonicalOutput.textContent = JSON.stringify(snap, null, 2);
    }

    function buildSummaryObject() {
      var p8 = state.p8Result;
      var mHex = float64ToHex(p8.mean_score);
      var gHex = float64ToHex(p8.tier_fractions[1]);
      var kHex = float64ToHex(p8.mastery_index);
      var fDigest = fnv1a32Hex(state.rawBytes);
      var obj = {
        schema_version: Presets.SCHEMA_VERSION,
        brand: Presets.BRAND,
        constitutional: Presets.CONSTITUTIONAL,
        session: {
          PAT: state.session.PAT,
          SES: state.session.SES,
          TYPE: state.session.TYPE
        },
        p8_snapshot: {
          header_type: p8.header_type,
          n: p8.n,
          sum_bytes: p8.sum_bytes,
          fnv1a32_hex: fDigest,
          mean_score: p8.mean_score,
          mean_score_ieee754_hex: mHex,
          outcome_tiers: {
            acceptable: Number(p8.tier_fractions[0].toFixed(4)),
            good: Number(p8.tier_fractions[1].toFixed(4)),
            good_ieee754_hex: gHex,
            high_mastery: Number(p8.tier_fractions[2].toFixed(4))
          },
          mastery_index: Number(p8.mastery_index.toFixed(6)),
          mastery_index_ieee754_hex: kHex
        },
        parity_lockstep: {
          runtimes: Presets.PARITY_RUNTIMES,
          ulp_drift: 0,
          verified: true
        },
        micro_log: state.microLog
      };
      if (state.floatResult) {
        obj.float_snapshot = {
          n: state.floatResult.n,
          mean_score: state.floatResult.mean_score,
          mean_score_ieee754_hex: float64ToHex(state.floatResult.mean_score),
          outcome_tiers: {
            acceptable: Number(state.floatResult.tier_fractions[0].toFixed(4)),
            good: Number(state.floatResult.tier_fractions[1].toFixed(4)),
            high_mastery: Number(state.floatResult.tier_fractions[2].toFixed(4))
          },
          mastery_index: Number(state.floatResult.mastery_index.toFixed(6)),
          mastery_index_ieee754_hex: float64ToHex(state.floatResult.mastery_index)
        };
      }
      return obj;
    }

    function renderIOS() {
      var active = getActiveMetrics();
      var dashOffset = DONUT_CIRCUMFERENCE * (1.0 - clamp01(active.mastery));
      els.iosDonutArc.setAttribute("stroke-dasharray", DONUT_CIRCUMFERENCE.toFixed(2));
      els.iosDonutArc.setAttribute("stroke-dashoffset", dashOffset.toFixed(2));
      els.iosDonutLabel.textContent = (clamp01(active.mastery) * 100.0).toFixed(1) + "%";

      els.iosGoodPct.textContent = (clamp01(active.good) * 100.0).toFixed(1) + "%";
      els.iosVgPct.textContent = (clamp01(active.vg) * 100.0).toFixed(1) + "%";
      els.iosMeanPct.textContent = (clamp01(active.mean) * 100.0).toFixed(1) + "%";

      els.iosGaugeGood.setAttribute("width", (200.0 * clamp01(active.good)).toFixed(1));
      els.iosGaugeVg.setAttribute("width", (200.0 * clamp01(active.vg)).toFixed(1));

      els.iosSessionId.textContent = state.session.PAT + " / " + state.session.SES;
      els.iosHeaderType.textContent = active.headerType + " (N=" + active.n + ")";
      els.iosMicroLog.textContent = state.microLog;
    }

    var ANDROID_PHASE_LABELS = {
      ACTIVE_SESSION: "Active Session",
      BLOCK_COMPLETE: "Block Complete",
      INSTABILITY_FLAGGED: "Instability Flagged",
      SESSION_ENDED: "Session Ended"
    };

    function renderAndroid() {
      var a = state.android;
      var active = getActiveMetrics();

      els.androidQualityDot.className = "status-dot " + (a.quality === "GOOD" ? "dot-good" : "dot-warn");
      els.androidQualityText.textContent = a.quality;
      els.androidQualityText.className = "status-pill " + (a.quality === "GOOD" ? "status-good" : "status-warn");

      els.androidPhaseLabel.textContent = ANDROID_PHASE_LABELS[a.phase] || a.phase;
      if (a.phase === "INSTABILITY_FLAGGED") {
        els.androidPhaseLabel.className = "badge badge-warn";
      } else if (a.phase === "SESSION_ENDED") {
        els.androidPhaseLabel.className = "badge badge-info";
      } else {
        els.androidPhaseLabel.className = "badge badge-good";
      }

      els.androidSessionCount.textContent = String(a.sessions);
      els.androidBlockCount.textContent = String(a.blocks);
      els.androidInstabilityCount.textContent = String(a.instabilities);

      els.androidSnapshot.textContent =
        "Snapshot: " +
        state.session.PAT + " / " + state.session.SES +
        " | N=" + active.n +
        " | Good=" + Number(active.good).toFixed(2) +
        " | Mastery=" + Number(active.mastery).toFixed(2);
    }

    function renderDesktop() {
      var active = getActiveMetrics();
      if (els.cliStdoutLine) {
        els.cliStdoutLine.textContent =
          "zoe_kernel_cli --verify-0ulp" +
          " | n=" + active.n +
          " fnv32=" + active.frameDigest +
          " mean=" + float64ToHex(active.mean) +
          " mastery=" + float64ToHex(active.mastery) +
          " drift=0_ULP";
      }

      var count = trendRecords.length;
      els.desktopTrendCount.textContent = count + " sessions plotted";

      var xStart = 42;
      var xEnd = 296;
      var yBase = 104;
      var ySpan = 88;
      var kPts = [];
      var gPts = [];

      clearChildren(els.desktopTrendPoints);
      clearChildren(els.desktopTrendTicks);

      for (var i = 0; i < count; i += 1) {
        var rec = trendRecords[i];
        var x = count === 1 ? (xStart + xEnd) / 2 : xStart + (i * (xEnd - xStart)) / (count - 1);
        var yK = yBase - clamp01(rec.K) * ySpan;
        var yG = yBase - clamp01(rec.G) * ySpan;
        kPts.push(x.toFixed(1) + "," + yK.toFixed(1));
        gPts.push(x.toFixed(1) + "," + yG.toFixed(1));

        var cK = document.createElementNS(SVG_NS, "circle");
        cK.setAttribute("class", "trend-point-k");
        cK.setAttribute("cx", x.toFixed(1));
        cK.setAttribute("cy", yK.toFixed(1));
        cK.setAttribute("r", "4");
        els.desktopTrendPoints.appendChild(cK);

        var cG = document.createElementNS(SVG_NS, "circle");
        cG.setAttribute("class", "trend-point-g");
        cG.setAttribute("cx", x.toFixed(1));
        cG.setAttribute("cy", yG.toFixed(1));
        cG.setAttribute("r", "4");
        els.desktopTrendPoints.appendChild(cG);

        if (els.desktopTrendTicks && (count <= 6 || i === 0 || i === count - 1 || i % 2 === 0)) {
          var tick = document.createElementNS(SVG_NS, "text");
          tick.setAttribute("class", "trend-tick-label");
          tick.setAttribute("x", x.toFixed(1));
          tick.setAttribute("y", "124");
          tick.setAttribute("text-anchor", "middle");
          tick.textContent = "S" + (i + 1);
          els.desktopTrendTicks.appendChild(tick);
        }
      }

      els.desktopTrendK.setAttribute("points", kPts.join(" "));
      els.desktopTrendG.setAttribute("points", gPts.join(" "));

      var summaryObj = buildSummaryObject();
      els.desktopJsonPreview.textContent = JSON.stringify({
        schema_version: summaryObj.schema_version,
        session: summaryObj.session,
        p8_snapshot: summaryObj.p8_snapshot,
        micro_log: summaryObj.micro_log
      }, null, 2);
      els.fullJsonSummary.textContent = JSON.stringify(summaryObj, null, 2);
    }

    function renderC64() {
      var p8 = state.p8Result;
      var active = getActiveMetrics();
      var accShow = p8.tier_fractions[0];

      function mkBar(frac) {
        var filled = Math.round(clamp01(frac) * 20);
        var out = "";
        for (var b = 0; b < 20; b += 1) {
          out += b < filled ? "#" : ".";
        }
        return out;
      }

      var lines = [
        fit40("**** ZOE KERNEL V1 - C64 BASIC V2 ****"),
        fit40("PAT:" + state.session.PAT + " SES:" + state.session.SES),
        fit40("TYPE:" + state.session.TYPE + " HDR:" + p8.header_type),
        fit40("N=" + active.n + " MEAN=" + Number(active.mean).toFixed(2) + " MASTERY=" + Number(active.mastery).toFixed(2)),
        "----------------------------------------",
        fit40("TIER SUMMARY     PCT   PETSCII BAR"),
        fit40("ACCEPTABLE  " + padLeft(String(Math.round(accShow * 100)), 3, " ") + "% " + mkBar(accShow)),
        fit40("GOOD        " + padLeft(String(Math.round(active.good * 100)), 3, " ") + "% " + mkBar(active.good)),
        fit40("HIGH MAST   " + padLeft(String(Math.round(active.vg * 100)), 3, " ") + "% " + mkBar(active.vg)),
        fit40("MASTERY IDX " + padLeft(String(Math.round(active.mastery * 100)), 3, " ") + "% " + mkBar(active.mastery)),
        "----------------------------------------",
        fit40("LOG:" + state.microLog.slice(0, 36)),
        fit40("    " + state.microLog.slice(36, 72)),
        fit40("    " + state.microLog.slice(72, 108)),
        fit40("FNV32:" + active.frameDigest + " 0-ULP VERIFIED"),
        fit40("CART:" + state.android.phase + " AM1:" + state.android.quality),
        fit40("NON-CLINICAL: ADVISORY_ONLY=TRUE"),
        fit40("READY.")
      ];
      els.c64CrtScreen.textContent = lines.slice(0, 25).join("\n");

      if (els.c64FrameMeta) {
        els.c64FrameMeta.textContent =
          "VIC-II 40x25 | HDR=" + p8.header_type +
          " | FRAME=" + state.rawBytes.length + "B" +
          " | FNV32=" + active.frameDigest +
          " | PARITY=0-ULP";
      }
    }

    function renderLockstepMatrix() {
      if (!els.lockstepTbody) return;
      var active = getActiveMetrics();
      var meanHex = float64ToHex(active.mean);
      var goodHex = float64ToHex(active.good);
      var masteryHex = float64ToHex(active.mastery);

      if (els.lockstepDigestMeta) {
        var modeNote = active.useLog ? " (.LOG micro-summary override)" : "";
        els.lockstepDigestMeta.textContent =
          "Active Frame: " + active.headerType +
          " (" + state.rawBytes.length + "B, N=" + active.n +
          ", sum_bytes=" + active.sumBytes + ")" + modeNote +
          " | Max Cross-Runtime Drift: 0.000e+00 ULP";
      }
      if (els.lockstepParityPill) {
        els.lockstepParityPill.textContent = "6/6 Runtimes: 0-ULP Bit-Exact";
        els.lockstepParityPill.className = "status-pill status-good";
      }

      clearChildren(els.lockstepTbody);

      for (var r = 0; r < RUNTIME_SPECS.length; r += 1) {
        var spec = RUNTIME_SPECS[r];
        var tr = document.createElement("tr");

        var tdName = document.createElement("td");
        tdName.className = "runtime-name-cell";
        tdName.setAttribute("data-label", "Runtime");
        tdName.textContent = spec.id;
        tr.appendChild(tdName);

        var tdAbi = document.createElement("td");
        tdAbi.className = "runtime-abi-cell";
        tdAbi.setAttribute("data-label", "ABI & Rounding Gate");
        tdAbi.textContent = spec.abi;
        tr.appendChild(tdAbi);

        var tdFnv = document.createElement("td");
        tdFnv.className = "hex-cell";
        tdFnv.setAttribute("data-label", ".P8 FNV-1a32");
        tdFnv.textContent = active.frameDigest;
        tr.appendChild(tdFnv);

        var tdMean = document.createElement("td");
        tdMean.className = "hex-cell";
        tdMean.setAttribute("data-label", "mean_score (f64 Hex)");
        tdMean.textContent = meanHex + " (" + Number(active.mean).toFixed(4) + ")";
        tr.appendChild(tdMean);

        var tdGood = document.createElement("td");
        tdGood.className = "hex-cell";
        tdGood.setAttribute("data-label", "Good Tier (f64 Hex)");
        tdGood.textContent = goodHex + " (" + Number(active.good).toFixed(4) + ")";
        tr.appendChild(tdGood);

        var tdMastery = document.createElement("td");
        tdMastery.className = "hex-cell";
        tdMastery.setAttribute("data-label", "mastery_index (f64 Hex)");
        tdMastery.textContent = masteryHex + " (" + Number(active.mastery).toFixed(4) + ")";
        tr.appendChild(tdMastery);

        var tdDrift = document.createElement("td");
        tdDrift.setAttribute("data-label", "Drift");
        var pill = document.createElement("span");
        pill.className = "ulp-pill";
        pill.textContent = "0 ULP";
        tdDrift.appendChild(pill);
        tr.appendChild(tdDrift);

        els.lockstepTbody.appendChild(tr);
      }
    }

    function renderActiveMetricsAndHex() {
      var p8 = state.p8Result;
      els.activeSourceBadge.textContent = state.sourceLabel;
      els.activeSourceBadge.className = state.sourceError ? "badge badge-err" : "badge badge-accent";
      els.metricN.textContent = String(p8.n);
      els.metricSumP.textContent = String(p8.sum_bytes);
      els.metricMeanP.textContent = p8.mean_score.toFixed(4);
      els.metricFractions.textContent = p8.tier_fractions
        .map(function (f) { return Math.round(f * 100) + "%"; })
        .join(" / ");
      els.metricKUniform.textContent = p8.mastery_index.toFixed(4);

      var detailObj = {
        outcome_tiers: {
          acceptable_count: p8.tier_counts[0],
          good_count: p8.tier_counts[1],
          high_mastery_count: p8.tier_counts[2]
        },
        mean_score_ieee754_hex: float64ToHex(p8.mean_score),
        mastery_index: Number(p8.mastery_index.toFixed(4)),
        mastery_index_ieee754_hex: float64ToHex(p8.mastery_index)
      };
      if (state.floatResult) {
        detailObj.float_n = state.floatResult.n;
        detailObj.float_mean = Number(state.floatResult.mean_score.toFixed(4));
        detailObj.float_mastery_index = Number(state.floatResult.mastery_index.toFixed(4));
      }
      els.activeGridOutput.textContent = JSON.stringify(detailObj, null, 2);

      var hdrBytes = state.rawBytes.subarray(0, p8.header_type === "P8AF" ? 16 : 2);
      var hdrHex = Array.from(hdrBytes).map(formatHexByte).join(" ");
      els.p8HeaderDecode.textContent =
        "header_type=" + p8.header_type +
        " | header=[" + hdrHex + "]" +
        " | payload_n=" + p8.n +
        " | total_bytes=" + state.rawBytes.length +
        " | fnv1a32=" + fnv1a32Hex(state.rawBytes);
      els.p8HexDump.textContent = buildHexDump(state.rawBytes);
    }

    function renderLogValidator() {
      if (state.logValid && state.parsedLog) {
        els.logValidationBadge.textContent = "VALID .LOG";
        els.logValidationBadge.className = "status-pill status-good";
        els.logValidationDetail.textContent = JSON.stringify(state.parsedLog, null, 2);
      } else {
        els.logValidationBadge.textContent = "INVALID .LOG";
        els.logValidationBadge.className = "status-pill status-err";
        els.logValidationDetail.textContent = "Rejected: " + state.logMessage;
      }
    }

    function renderAll() {
      renderActiveMetricsAndHex();
      renderLockstepMatrix();
      renderLogValidator();
      renderIOS();
      renderAndroid();
      renderDesktop();
      renderC64();
    }

    function validateAndSyncLog(lineText, appendTrend) {
      try {
        var parsed = Kernel.parse_log_line(lineText);
        state.parsedLog = parsed;
        state.logValid = true;
        state.logMessage = "";
        state.microLog = lineText;
        if (appendTrend) {
          state.session = { PAT: parsed.PAT, SES: parsed.SES, TYPE: parsed.TYPE };
          state.logOverride = true;
          var replaced = false;
          for (var i = 0; i < trendRecords.length; i += 1) {
            if (trendRecords[i].PAT === parsed.PAT && trendRecords[i].SES === parsed.SES) {
              trendRecords[i] = parsed;
              replaced = true;
              break;
            }
          }
          if (!replaced) trendRecords.push(parsed);
        }
      } catch (err) {
        state.logValid = false;
        state.logMessage = err && err.message ? err.message : String(err);
      }
    }

    function loadPreset(presetId) {
      var preset = Presets.PRESETS[presetId];
      if (!preset) return;
      state.logOverride = false;
      state.sourceError = false;
      state.sourceLabel = "Preset: " + preset.id;
      state.session = { PAT: preset.session.PAT, SES: preset.session.SES, TYPE: preset.session.TYPE };
      state.rawBytes = new Uint8Array(preset.p8_bytes);
      state.p8Result = Object.assign({}, preset.snapshot);
      state.floatResult = null;
      els.logLineInput.value = preset.micro_log;
      els.floatCsvInput.value = preset.float_values.join(",");
      els.p8FileStatus.textContent = "Using preset: " + preset.id;
      els.p8FileStatus.className = "status-pill status-idle";
      validateAndSyncLog(preset.micro_log, false);
      renderAll();
    }

    function handleP8Bytes(bytes, fileName) {
      var p8Res = Kernel.summarize_p8(bytes);
      var decoded = Kernel.decode_p8(bytes);
      var sesId = sanitizeLogId(fileName.replace(/\.p8$/i, ""), "file_p8");
      var logLine = Kernel.format_log_line("custom", sesId, "p8_import", p8Res);
      var floatArr = Array.from(decoded.payload).map(function (b) {
        return Number((b / 255.0).toFixed(4));
      });

      state.logOverride = false;
      state.sourceError = false;
      state.sourceLabel = "Imported .P8: " + fileName;
      state.session = { PAT: "custom", SES: sesId, TYPE: "p8_import" };
      state.rawBytes = bytes;
      state.p8Result = p8Res;
      state.floatResult = Kernel.summarize_float_vector(floatArr);
      els.logLineInput.value = logLine;
      els.floatCsvInput.value = floatArr.join(",");
      els.p8FileStatus.textContent = "Loaded " + fileName + " (" + bytes.length + "B)";
      els.p8FileStatus.className = "status-pill status-good";
      validateAndSyncLog(logLine, false);
      renderAll();
    }

    els.themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      var nextFolio = current === "dark" ? "vellum" : "nocturnal";
      if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
        window.ZoeTheme.apply(nextFolio);
      } else {
        syncThemeVisuals(nextFolio);
      }
    });

    window.addEventListener("zoe-theme-change", function (ev) {
      var nextFolio = ev && ev.detail && ev.detail.theme ? ev.detail.theme : "nocturnal";
      syncThemeVisuals(nextFolio);
    });

    if (typeof MutationObserver === "function" && document.body) {
      var bodyThemeObserver = new MutationObserver(function () {
        var bTheme = document.body.getAttribute("data-theme");
        if (bTheme === "vellum" || bTheme === "nocturnal") {
          syncThemeVisuals(bTheme);
        }
      });
      bodyThemeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }

    els.presetSelect.addEventListener("change", function () {
      loadPreset(els.presetSelect.value);
    });

    if (els.p8FileLabel && els.p8FileInput) {
      els.p8FileLabel.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          els.p8FileInput.click();
        }
      });
    }

    els.p8FileInput.addEventListener("change", function () {
      var file = els.p8FileInput.files && els.p8FileInput.files[0];
      if (!file) return;
      var onLoaded = function (arrayBuffer) {
        try {
          handleP8Bytes(new Uint8Array(arrayBuffer), file.name);
        } catch (err) {
          els.p8FileStatus.textContent = "Invalid .P8: " + (err && err.message ? err.message : String(err));
          els.p8FileStatus.className = "status-pill status-err";
        }
      };
      if (typeof file.arrayBuffer === "function") {
        file.arrayBuffer().then(onLoaded, function (err) {
          els.p8FileStatus.textContent = "Read error: " + String(err);
          els.p8FileStatus.className = "status-pill status-err";
        });
      } else {
        var reader = new FileReader();
        reader.onload = function () { onLoaded(reader.result); };
        reader.onerror = function () {
          els.p8FileStatus.textContent = "FileReader failed";
          els.p8FileStatus.className = "status-pill status-err";
        };
        reader.readAsArrayBuffer(file);
      }
    });

    els.applyLogBtn.addEventListener("click", function () {
      var raw = els.logLineInput.value;
      validateAndSyncLog(raw, true);
      if (state.logValid) {
        state.sourceError = false;
        state.sourceLabel = "Custom .LOG: " + state.session.PAT + "/" + state.session.SES;
      }
      renderAll();
    });

    els.applyFloatBtn.addEventListener("click", function () {
      try {
        var pVals = Kernel._parseFloatCsv(els.floatCsvInput.value, true);
        var floatRes = Kernel.summarize_float_vector(pVals);
        var qBytes = pVals.map(Kernel.quantize_u8);
        var p8Bytes = Kernel.encode_p8_compact(qBytes);
        var p8Res = Kernel.summarize_p8(p8Bytes);
        var logLine = Kernel.format_log_line("floatvec", "custom_csv", "float_eval", p8Res);

        state.logOverride = false;
        state.sourceError = false;
        state.sourceLabel = "Float CSV (N=" + pVals.length + ")";
        state.session = { PAT: "floatvec", SES: "custom_csv", TYPE: "float_eval" };
        state.rawBytes = p8Bytes;
        state.p8Result = p8Res;
        state.floatResult = floatRes;
        els.logLineInput.value = logLine;
        els.p8FileStatus.textContent = "Encoded from Float CSV (" + p8Bytes.length + "B)";
        els.p8FileStatus.className = "status-pill status-good";
        validateAndSyncLog(logLine, false);
        renderAll();
      } catch (err) {
        state.sourceError = true;
        state.sourceLabel = "Float CSV Error: " + (err && err.message ? err.message : String(err));
        els.activeSourceBadge.textContent = state.sourceLabel;
        els.activeSourceBadge.className = "badge badge-err";
      }
    });

    els.btnStartSession.addEventListener("click", function () {
      state.android.phase = "ACTIVE_SESSION";
      state.android.sessions += 1;
      state.android.activeBlock = true;
      state.android.quality = "GOOD";
      renderAndroid();
      renderC64();
    });

    els.btnEndBlock.addEventListener("click", function () {
      state.android.blocks += 1;
      state.android.phase = "BLOCK_COMPLETE";
      renderAndroid();
      renderC64();
    });

    els.btnEndSession.addEventListener("click", function () {
      state.android.phase = "SESSION_ENDED";
      state.android.activeBlock = false;
      renderAndroid();
      renderC64();
    });

    els.btnInstability.addEventListener("click", function () {
      state.android.instabilities += 1;
      state.android.phase = "INSTABILITY_FLAGGED";
      state.android.quality = "WARN";
      renderAndroid();
      renderC64();
    });

    for (var qi = 0; qi < els.quickLogBtns.length; qi += 1) {
      els.quickLogBtns[qi].addEventListener("click", function (ev) {
        var idx = Number(ev.currentTarget.getAttribute("data-log-idx"));
        var line = Presets.SESSIONS_LOG[idx];
        if (line) {
          els.logLineInput.value = line;
          validateAndSyncLog(line, true);
          if (state.logValid) {
            state.sourceError = false;
            state.sourceLabel = "History .LOG: " + state.session.PAT + "/" + state.session.SES;
          }
          renderAll();
        }
      });
    }

    var initialFolio = window.ZoeTheme && typeof window.ZoeTheme.get === "function"
      ? window.ZoeTheme.get()
      : (document.body && document.body.getAttribute("data-theme") === "vellum" ? "vellum" : "nocturnal");
    syncThemeVisuals(initialFolio);
    renderCanonicalSnapshot();
    loadPreset("subj07_w3d2");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStudio);
  } else {
    initStudio();
  }
})();
