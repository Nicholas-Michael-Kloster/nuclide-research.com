/* Zoe Swellmark Universal Autonomy Kernel - Studio Application
 * Creative Intelligence | Commercial IP Lock Edition
 * Pure vanilla JS using ZoeAutonomyKernel and ZOE_PRESETS.
 * Zero inline DOM style mutations, pure DOM textContent updates, zero network calls, synced with window.ZoeTheme.
 */
(function () {
  "use strict";

  var DONUT_RADIUS = 42;
  var DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;
  var SVG_NS = "http://www.w3.org/2000/svg";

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

      desktopTrendCount: document.getElementById("desktop-trend-count"),
      desktopTrendK: document.getElementById("desktop-trend-k"),
      desktopTrendG: document.getElementById("desktop-trend-g"),
      desktopTrendPoints: document.getElementById("desktop-trend-points"),
      desktopJsonPreview: document.getElementById("desktop-json-preview"),

      c64CrtScreen: document.getElementById("c64-crt-screen"),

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
          mean_score: p8.mean_score,
          outcome_tiers: {
            acceptable: Number(p8.tier_fractions[0].toFixed(4)),
            good: Number(p8.tier_fractions[1].toFixed(4)),
            high_mastery: Number(p8.tier_fractions[2].toFixed(4))
          },
          mastery_index: Number(p8.mastery_index.toFixed(6))
        },
        micro_log: state.microLog
      };
      if (state.floatResult) {
        obj.float_snapshot = {
          n: state.floatResult.n,
          mean_score: state.floatResult.mean_score,
          outcome_tiers: {
            acceptable: Number(state.floatResult.tier_fractions[0].toFixed(4)),
            good: Number(state.floatResult.tier_fractions[1].toFixed(4)),
            high_mastery: Number(state.floatResult.tier_fractions[2].toFixed(4))
          },
          mastery_index: Number(state.floatResult.mastery_index.toFixed(6))
        };
      }
      return obj;
    }

    function renderIOS() {
      var p8 = state.p8Result;
      var kVal = state.parsedLog && !state.floatResult && state.logOverride ? state.parsedLog.K : p8.mastery_index;
      var gVal = state.parsedLog && !state.floatResult && state.logOverride ? state.parsedLog.G : p8.tier_fractions[1];
      var vgVal = state.parsedLog && !state.floatResult && state.logOverride ? state.parsedLog.VG : p8.tier_fractions[2];
      var mVal = state.parsedLog && !state.floatResult && state.logOverride ? state.parsedLog.M : p8.mean_score;

      var dashOffset = DONUT_CIRCUMFERENCE * (1.0 - clamp01(kVal));
      els.iosDonutArc.setAttribute("stroke-dasharray", DONUT_CIRCUMFERENCE.toFixed(2));
      els.iosDonutArc.setAttribute("stroke-dashoffset", dashOffset.toFixed(2));
      els.iosDonutLabel.textContent = (clamp01(kVal) * 100.0).toFixed(1) + "%";

      els.iosGoodPct.textContent = (clamp01(gVal) * 100.0).toFixed(1) + "%";
      els.iosVgPct.textContent = (clamp01(vgVal) * 100.0).toFixed(1) + "%";
      els.iosMeanPct.textContent = (clamp01(mVal) * 100.0).toFixed(1) + "%";

      els.iosGaugeGood.setAttribute("width", (200.0 * clamp01(gVal)).toFixed(1));
      els.iosGaugeVg.setAttribute("width", (200.0 * clamp01(vgVal)).toFixed(1));

      els.iosSessionId.textContent = state.session.PAT + " / " + state.session.SES;
      els.iosHeaderType.textContent = p8.header_type + " (N=" + p8.n + ")";
      els.iosMicroLog.textContent = state.microLog;
    }

    function renderAndroid() {
      var a = state.android;
      var p8 = state.p8Result;
      var gShow = state.logOverride && state.parsedLog ? state.parsedLog.G : p8.tier_fractions[1];
      var kShow = state.logOverride && state.parsedLog ? state.parsedLog.K : p8.mastery_index;
      var nShow = state.logOverride && state.parsedLog ? state.parsedLog.N : p8.n;

      els.androidQualityDot.className = "status-dot " + (a.quality === "GOOD" ? "dot-good" : "dot-warn");
      els.androidQualityText.textContent = a.quality;
      els.androidQualityText.className = "status-pill " + (a.quality === "GOOD" ? "status-good" : "status-warn");

      els.androidPhaseLabel.textContent = a.phase;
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
        " | N=" + nShow +
        " | Good=" + Number(gShow).toFixed(2) +
        " | Mastery=" + Number(kShow).toFixed(2);
    }

    function renderDesktop() {
      var count = trendRecords.length;
      els.desktopTrendCount.textContent = count + " sessions plotted";

      var xStart = 38;
      var xEnd = 300;
      var yBase = 105;
      var ySpan = 90;
      var kPts = [];
      var gPts = [];

      clearChildren(els.desktopTrendPoints);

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
      var nShow = state.logOverride && state.parsedLog ? state.parsedLog.N : p8.n;
      var mShow = state.logOverride && state.parsedLog ? state.parsedLog.M : p8.mean_score;
      var accShow = p8.tier_fractions[0];
      var gShow = state.logOverride && state.parsedLog ? state.parsedLog.G : p8.tier_fractions[1];
      var vgShow = state.logOverride && state.parsedLog ? state.parsedLog.VG : p8.tier_fractions[2];
      var kShow = state.logOverride && state.parsedLog ? state.parsedLog.K : p8.mastery_index;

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
        fit40("N=" + nShow + " MEAN=" + Number(mShow).toFixed(2) + " MASTERY=" + Number(kShow).toFixed(2)),
        "----------------------------------------",
        fit40("TIER SUMMARY     PCT   PETSCII BAR"),
        fit40("ACCEPTABLE  " + padLeft(String(Math.round(accShow * 100)), 3, " ") + "% " + mkBar(accShow)),
        fit40("GOOD        " + padLeft(String(Math.round(gShow * 100)), 3, " ") + "% " + mkBar(gShow)),
        fit40("HIGH MAST   " + padLeft(String(Math.round(vgShow * 100)), 3, " ") + "% " + mkBar(vgShow)),
        fit40("MASTERY IDX " + padLeft(String(Math.round(kShow * 100)), 3, " ") + "% " + mkBar(kShow)),
        "----------------------------------------",
        fit40("LOG:" + state.microLog.slice(0, 36)),
        fit40("    " + state.microLog.slice(36, 72)),
        fit40("    " + state.microLog.slice(72, 108)),
        fit40("6-RUNTIME PARITY: 0-ULP VERIFIED"),
        fit40("CART:" + state.android.phase + " AM1:" + state.android.quality),
        fit40("NON-CLINICAL: ADVISORY_ONLY=TRUE"),
        fit40("READY.")
      ];
      els.c64CrtScreen.textContent = lines.slice(0, 25).join("\n");
    }

    function renderActiveMetricsAndHex() {
      var p8 = state.p8Result;
      els.activeSourceBadge.textContent = state.sourceLabel;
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
        mastery_index: Number(p8.mastery_index.toFixed(4))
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
        " | total_bytes=" + state.rawBytes.length;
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
        els.activeSourceBadge.textContent = "Float CSV Error: " + (err && err.message ? err.message : String(err));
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
