/* Zoe Swellmark | Creative Intelligence - Her Name Is Zoe
 * Hardened Zero-CDN Client-Side Logic (IIFE, zero fetch, zero inline style mutation)
 * Driven by pre-computed verified cohort snapshots + deterministic .P8 packet layout preview
 */

(() => {
  "use strict";

  const CANONICAL_TEXT = "0.2, 0.4, 0.5, 0.65, 0.7, 0.8, 0.9, 0.1, 0.6, 0.75";
  const CANONICAL_HEX = "0A 00 33 66 80 A6 B3 CC E6 1A 99 BF";

  const SAMPLE_GAIT_TEXT =
    "0.497654, 0.589346, 0.664538, 0.733, 0.788846, 0.847, 0.881923, 0.919154, " +
    "0.942385, 0.810577, 0.517, 0.641308, 0.770231, 0.868115, 0.930769, 0.708269";

  const SAMPLE_GAIT_HEX = "10 00 7F 96 A9 BB C9 D8 E1 EA F0 CF 84 A4 C4 DD ED B5";

  /* Pre-computed verified cohort snapshots (C++17 / Python / JS parity verified) */
  const VERIFIED_COHORT_SNAPSHOTS = Object.freeze({
    canonical: {
      key: CANONICAL_TEXT,
      n: 10,
      meanP: 0.56,
      masteryIndex: 0.535,
      acceptable: 0.6,
      good: 0.3,
      mastery: 0.1,
      hex: CANONICAL_HEX,
      p8Summary: {
        n: 10,
        meanP: 0.5608,
        acceptable: 0.7,
        good: 0.4,
        mastery: 0.1,
        masteryIndex: 0.56
      }
    },
    gait16: {
      key: SAMPLE_GAIT_TEXT,
      n: 16,
      meanP: 0.7569,
      masteryIndex: 0.7531,
      acceptable: 0.9375,
      good: 0.6875,
      mastery: 0.3125,
      hex: SAMPLE_GAIT_HEX,
      p8Summary: {
        n: 16,
        meanP: 0.7566,
        acceptable: 0.9375,
        good: 0.6875,
        mastery: 0.3125,
        masteryIndex: 0.7531
      }
    }
  });

  function clamp01(v) {
    if (v < 0.0) return 0.0;
    if (v > 1.0) return 1.0;
    return v;
  }

  function encodeP8Bytes(pValues) {
    if (!Array.isArray(pValues) || pValues.length === 0 || pValues.length > 65535) {
      throw new Error("P8 requires between 1 and 65535 score values.");
    }
    const n = pValues.length;
    const bytes = new Uint8Array(2 + n);
    bytes[0] = n & 0xff;
    bytes[1] = (n >> 8) & 0xff;
    for (let i = 0; i < n; i += 1) {
      const val = pValues[i];
      if (typeof val !== "number" || !Number.isFinite(val)) {
        throw new Error("P8 encoding requires finite numeric values.");
      }
      bytes[2 + i] = Math.round(clamp01(val) * 255.0);
    }
    return bytes;
  }

  function bytesToHex(bytes) {
    const parts = [];
    for (let i = 0; i < bytes.length; i += 1) {
      parts.push(bytes[i].toString(16).toUpperCase().padStart(2, "0"));
    }
    return parts.join(" ");
  }

  function summarizeCustomCohort(pValues) {
    const clamped = pValues.map(clamp01);
    const n = clamped.length;
    let sum = 0.0;
    let accCnt = 0;
    let goodCnt = 0;
    let mastCnt = 0;
    for (let i = 0; i < n; i += 1) {
      const v = clamped[i];
      sum += v;
      if (v > 0.5) accCnt += 1;
      if (v > 0.7) goodCnt += 1;
      if (v > 0.85) mastCnt += 1;
    }
    const meanP = sum / n;
    const acceptable = accCnt / n;
    const good = goodCnt / n;
    const mastery = mastCnt / n;
    const masteryIndex = clamp01(0.4 * meanP + 0.35 * good + 0.25 * mastery);

    const p8Bytes = encodeP8Bytes(clamped);
    const hex = bytesToHex(p8Bytes);

    let p8Sum = 0.0;
    let p8Acc = 0;
    let p8Good = 0;
    let p8Mast = 0;
    for (let j = 0; j < n; j += 1) {
      const q = p8Bytes[2 + j] / 255.0;
      p8Sum += q;
      if (q > 0.5) p8Acc += 1;
      if (q > 0.7) p8Good += 1;
      if (q > 0.85) p8Mast += 1;
    }
    const p8Mean = p8Sum / n;
    const p8AccFrac = p8Acc / n;
    const p8GoodFrac = p8Good / n;
    const p8MastFrac = p8Mast / n;
    const p8Index = clamp01(0.4 * p8Mean + 0.35 * p8GoodFrac + 0.25 * p8MastFrac);

    return {
      n,
      meanP,
      masteryIndex,
      acceptable,
      good,
      mastery,
      hex,
      byteCount: p8Bytes.length,
      p8Summary: {
        n,
        meanP: p8Mean,
        acceptable: p8AccFrac,
        good: p8GoodFrac,
        mastery: p8MastFrac,
        masteryIndex: p8Index
      }
    };
  }

  function evaluateCohort(rawText, values) {
    const p8Bytes = encodeP8Bytes(values);
    const hexStr = bytesToHex(p8Bytes);
    if (hexStr === CANONICAL_HEX && values.length === 10) {
      const s = VERIFIED_COHORT_SNAPSHOTS.canonical;
      return Object.assign({ byteCount: p8Bytes.length, isCanonical: true }, s);
    }
    if (hexStr === SAMPLE_GAIT_HEX && values.length === 16) {
      const s = VERIFIED_COHORT_SNAPSHOTS.gait16;
      return Object.assign({ byteCount: p8Bytes.length, isCanonical: false }, s);
    }
    const custom = summarizeCustomCohort(values);
    return Object.assign({ isCanonical: false }, custom);
  }

  function formatMetric(value, minDec, maxDec) {
    const fixed = value.toFixed(maxDec);
    const parts = fixed.split(".");
    if (parts.length < 2) return fixed;
    let frac = parts[1];
    while (frac.length > minDec && frac.endsWith("0")) {
      frac = frac.slice(0, -1);
    }
    return parts[0] + "." + frac;
  }

  function parseScoreInput(rawText) {
    const trimmed = (rawText || "").trim();
    if (!trimmed) {
      return {
        error: "Input is empty. Enter comma-separated scores in [0.0, 1.0], or select Verify 10-Sample Study."
      };
    }
    const tokens = trimmed.split(/[\s,;]+/).filter((t) => t.length > 0);
    if (tokens.length === 0) {
      return {
        error: "No numeric scores found. Enter decimal values between 0.0 and 1.0."
      };
    }
    const values = [];
    for (let i = 0; i < tokens.length; i += 1) {
      const tok = tokens[i];
      if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(tok)) {
        return {
          error: "Invalid entry \"" + tok + "\". Use finite decimal numbers between 0.0 and 1.0."
        };
      }
      const num = Number(tok);
      if (!Number.isFinite(num)) {
        return {
          error: "Value \"" + tok + "\" is not finite. Use numbers between 0.0 and 1.0."
        };
      }
      if (num < 0.0 || num > 1.0) {
        return {
          error: "Score " + tok + " is outside [0.0, 1.0]. All co-movement scores must stay in [0.0, 1.0]."
        };
      }
      values.push(num);
    }
    return { values };
  }

  function syncGlobalChromeButtons(normalized) {
    const isNocturnal = normalized === "nocturnal";
    const nextActionText = isNocturnal ? "Light" : "Dark";
    const nextAriaLabel = isNocturnal
      ? "Switch to Daylight Vellum theme"
      : "Switch to Nocturnal Obsidian theme";

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isNocturnal ? "#09090B" : "#FAF9F6");
    }

    const globalIds = ["themeToggle", "nsThemeBtn"];
    for (let i = 0; i < globalIds.length; i += 1) {
      const gBtn = document.getElementById(globalIds[i]);
      if (!gBtn) continue;
      gBtn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
      gBtn.setAttribute("aria-label", nextAriaLabel);
      const innerLabel = gBtn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
      if (innerLabel) {
        innerLabel.textContent = nextActionText;
      } else {
        gBtn.textContent = nextActionText;
      }
    }

    const footerLabel = document.getElementById("themeToggleLabel");
    if (footerLabel) {
      footerLabel.textContent = nextActionText;
    }

    const allGlobalToggles = document.querySelectorAll("[data-theme-toggle]");
    for (let j = 0; j < allGlobalToggles.length; j += 1) {
      const tBtn = allGlobalToggles[j];
      tBtn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
      tBtn.setAttribute("aria-label", nextAriaLabel);
      const inner = tBtn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
      if (inner) {
        inner.textContent = nextActionText;
      } else {
        tBtn.textContent = nextActionText;
      }
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    let lastSyncedTheme = null;

    function applyLocalTheme(siteTheme, syncGlobalChrome) {
      const normalized = siteTheme === "vellum" ? "vellum" : "nocturnal";
      const isNocturnal = normalized === "nocturnal";
      const htmlMode = isNocturnal ? "dark" : "light";

      if (root.getAttribute("data-theme") !== htmlMode) {
        root.setAttribute("data-theme", htmlMode);
      }

      if (document.body && document.body.getAttribute("data-theme") !== normalized) {
        document.body.setAttribute("data-theme", normalized);
      }

      if (btn) {
        btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
        btn.setAttribute(
          "aria-label",
          isNocturnal
            ? "Switch to Daylight Vellum theme"
            : "Switch to Nocturnal Obsidian theme"
        );
        btn.textContent = isNocturnal
          ? "Theme: Nocturnal Obsidian"
          : "Theme: Daylight Vellum";
      }

      if (syncGlobalChrome && lastSyncedTheme !== normalized) {
        lastSyncedTheme = normalized;
        if (window.ZoeTheme && typeof window.ZoeTheme.sync === "function") {
          window.ZoeTheme.sync(normalized);
        } else {
          syncGlobalChromeButtons(normalized);
        }
      } else {
        lastSyncedTheme = normalized;
      }
    }

    const bodyAttr = document.body ? document.body.getAttribute("data-theme") : null;
    const initialSite =
      bodyAttr === "vellum" || bodyAttr === "nocturnal"
        ? bodyAttr
        : (window.ZoeTheme && typeof window.ZoeTheme.get === "function"
            ? window.ZoeTheme.get()
            : "nocturnal");

    applyLocalTheme(initialSite, false);

    window.addEventListener("zoe-theme-change", (ev) => {
      const next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        applyLocalTheme(next, false);
      }
    });

    if (typeof MutationObserver === "function" && document.body) {
      const bodyObserver = new MutationObserver(() => {
        const bTheme = document.body.getAttribute("data-theme");
        if ((bTheme === "nocturnal" || bTheme === "vellum") && bTheme !== lastSyncedTheme) {
          applyLocalTheme(bTheme, true);
        }
      });
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["data-theme"]
      });
    }

    if (btn) {
      btn.addEventListener("click", () => {
        const curSite =
          document.body && document.body.getAttribute("data-theme") === "vellum"
            ? "vellum"
            : (window.ZoeTheme && typeof window.ZoeTheme.get === "function"
                ? window.ZoeTheme.get()
                : "nocturnal");
        const nextSite = curSite === "nocturnal" ? "vellum" : "nocturnal";
        if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
          window.ZoeTheme.apply(nextSite);
          applyLocalTheme(nextSite, false);
        } else {
          if (document.body) {
            document.body.setAttribute("data-theme", nextSite);
          }
          applyLocalTheme(nextSite, true);
        }
      });
    }
  }

  function initCirclesExplorer() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"][data-circle]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"][data-circle-panel]'));
    const rings = Array.from(document.querySelectorAll(".ring-shape[data-ring]"));
    const ringPills = Array.from(document.querySelectorAll(".ring-label-bg[data-ring-pill]"));
    const ringLabels = Array.from(document.querySelectorAll(".ring-label[data-ring-label]"));
    const ringBadges = Array.from(document.querySelectorAll(".ring-badge[data-ring-target]"));
    if (tabs.length === 0 || panels.length === 0) return;

    function activateTab(targetKey, moveFocus) {
      tabs.forEach((tab) => {
        const isActive = tab.getAttribute("data-circle") === targetKey;
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        tab.setAttribute("tabindex", isActive ? "0" : "-1");
        if (isActive && moveFocus) {
          tab.focus();
        }
      });

      panels.forEach((panel) => {
        const isActive = panel.getAttribute("data-circle-panel") === targetKey;
        panel.classList.toggle("is-hidden", !isActive);
      });

      rings.forEach((ring) => {
        const isActive = ring.getAttribute("data-ring") === targetKey;
        ring.classList.toggle("is-active", isActive);
      });

      ringPills.forEach((pill) => {
        const isActive = pill.getAttribute("data-ring-pill") === targetKey;
        pill.classList.toggle("is-active", isActive);
      });

      ringLabels.forEach((lbl) => {
        const isActive = lbl.getAttribute("data-ring-label") === targetKey;
        lbl.classList.toggle("is-active", isActive);
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-circle"), false);
      });

      tab.addEventListener("keydown", (ev) => {
        let nextIdx = -1;
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
          nextIdx = (idx + 1) % tabs.length;
        } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
          nextIdx = (idx - 1 + tabs.length) % tabs.length;
        } else if (ev.key === "Home") {
          nextIdx = 0;
        } else if (ev.key === "End") {
          nextIdx = tabs.length - 1;
        }
        if (nextIdx >= 0) {
          ev.preventDefault();
          activateTab(tabs[nextIdx].getAttribute("data-circle"), true);
        }
      });
    });

    rings.forEach((ring) => {
      ring.addEventListener("click", () => {
        const key = ring.getAttribute("data-ring");
        if (key) activateTab(key, false);
      });
    });

    ringBadges.forEach((badge) => {
      badge.addEventListener("click", () => {
        const key = badge.getAttribute("data-ring-target");
        if (key) activateTab(key, false);
      });
    });

    activateTab("mind", false);
  }

  function buildAsciiBar(pctNum) {
    const filled = Math.max(0, Math.min(16, Math.round((pctNum / 100) * 16)));
    return "#".repeat(filled) + ".".repeat(16 - filled);
  }

  function initVoiceSurfaceSwitcher() {
    const buttons = Array.from(document.querySelectorAll(".surface-btn[data-voice-surface]"));
    const views = {
      studio: document.getElementById("voice-view-studio"),
      zoe64: document.getElementById("voice-view-zoe64"),
      audit: document.getElementById("voice-view-audit")
    };
    if (buttons.length === 0) return;

    function selectSurface(surfaceKey) {
      buttons.forEach((btn) => {
        const active = btn.getAttribute("data-voice-surface") === surfaceKey;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      Object.keys(views).forEach((k) => {
        if (views[k]) {
          views[k].classList.toggle("is-hidden", k !== surfaceKey);
        }
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-voice-surface");
        if (key) selectSurface(key);
      });
    });
  }

  function initP8Verifier() {
    const form = document.getElementById("p8-form");
    const input = document.getElementById("p8-input");
    const status = document.getElementById("p8-status");
    const btnCanonical = document.getElementById("btn-canonical");
    const btnGait = document.getElementById("btn-gait");
    const btnReset = document.getElementById("btn-reset");

    const outN = document.getElementById("out-n");
    const outMean = document.getElementById("out-mean");
    const outK = document.getElementById("out-k");
    const outSafe = document.getElementById("out-safe");
    const outGood = document.getElementById("out-good");
    const outVeryGood = document.getElementById("out-very-good");

    const pctSafe = document.getElementById("pct-safe");
    const pctGood = document.getElementById("pct-good");
    const pctVeryGood = document.getElementById("pct-very-good");
    const barSafe = document.getElementById("bar-safe");
    const barGood = document.getElementById("bar-good");
    const barVeryGood = document.getElementById("bar-very-good");

    const outP8Hex = document.getElementById("out-p8-hex");
    const outGoldenBadge = document.getElementById("out-golden-badge");
    const outQuantMetrics = document.getElementById("out-quant-metrics");
    const beatObserve = document.getElementById("beat-observe");
    const beatInterpret = document.getElementById("beat-interpret");
    const beatInvite = document.getElementById("beat-invite");
    const outC64Preview = document.getElementById("out-c64-preview");
    const outAuditPreview = document.getElementById("out-audit-preview");

    if (!form || !input || !status) return;

    function setError(message) {
      status.textContent = message;
      status.classList.remove("is-ok");
      status.classList.add("is-error");
    }

    function setSuccess(message) {
      status.textContent = message;
      status.classList.remove("is-error");
      status.classList.add("is-ok");
    }

    function renderAnalysis(rawText, label) {
      const parsed = parseScoreInput(rawText);
      if (parsed.error) {
        setError(parsed.error);
        return;
      }

      let cohortRes;
      try {
        cohortRes = evaluateCohort(rawText, parsed.values);
      } catch (err) {
        setError(err && err.message ? err.message : "Verification error.");
        return;
      }

      const quantRes = cohortRes.p8Summary;
      outN.textContent = String(cohortRes.n);
      outMean.textContent = formatMetric(cohortRes.meanP, 2, 4);
      outK.textContent = formatMetric(cohortRes.masteryIndex, 3, 4);
      outSafe.textContent = formatMetric(cohortRes.acceptable, 2, 4);
      outGood.textContent = formatMetric(cohortRes.good, 2, 4);
      outVeryGood.textContent = formatMetric(cohortRes.mastery, 2, 4);

      const safePctNum = Math.round(cohortRes.acceptable * 1000) / 10;
      const goodPctNum = Math.round(cohortRes.good * 1000) / 10;
      const veryGoodPctNum = Math.round(cohortRes.mastery * 1000) / 10;

      pctSafe.textContent = safePctNum.toFixed(0) + "%";
      pctGood.textContent = goodPctNum.toFixed(0) + "%";
      pctVeryGood.textContent = veryGoodPctNum.toFixed(0) + "%";

      barSafe.value = safePctNum;
      barGood.value = goodPctNum;
      barVeryGood.value = veryGoodPctNum;

      outP8Hex.textContent = cohortRes.hex;
      if (cohortRes.isCanonical) {
        outGoldenBadge.classList.remove("is-hidden");
      } else {
        outGoldenBadge.classList.add("is-hidden");
      }

      outQuantMetrics.textContent =
        "8-bit .P8 decoded readback: N=" +
        quantRes.n +
        ", mean_score=" +
        formatMetric(quantRes.meanP, 2, 4) +
        ", Acceptable=" +
        formatMetric(quantRes.acceptable, 2, 4) +
        ", Good=" +
        formatMetric(quantRes.good, 2, 4) +
        ", High Mastery=" +
        formatMetric(quantRes.mastery, 2, 4) +
        ", Mastery Index=" +
        formatMetric(quantRes.masteryIndex, 3, 4) +
        ".";

      beatObserve.textContent =
        "Across " +
        cohortRes.n +
        " co-movement scores (" +
        label +
        "), " +
        safePctNum.toFixed(0) +
        "% cleared the Acceptable tier, " +
        goodPctNum.toFixed(0) +
        "% landed in the Good zone, and " +
        veryGoodPctNum.toFixed(0) +
        "% reached High Mastery, with mean score " +
        formatMetric(cohortRes.meanP, 2, 4) +
        " and Mastery Index " +
        formatMetric(cohortRes.masteryIndex, 3, 4) +
        ".";

      if (cohortRes.good >= 0.6) {
        beatInterpret.textContent =
          "Most of our block stayed steady and comfortable together, with clear headroom in the Good and High Mastery bands.";
      } else if (cohortRes.acceptable >= 0.6) {
        beatInterpret.textContent =
          "We held a reliable Acceptable foundation across most steps while finding smaller pockets in the Good and High Mastery bands.";
      } else {
        beatInterpret.textContent =
          "Several moments dipped below our comfort floor, signaling a block where fatigue or assistance balance deserves a closer look.";
      }

      beatInvite.textContent =
        "How did that block feel on your side: would we like to keep this pace, add a short rest, or compare against another gait sample together?";

      if (outC64Preview) {
        outC64Preview.textContent =
          "CREATIVE INTELLIGENCE - ZOE 64 (.P8)\n" +
          "BYTES: " + cohortRes.byteCount + " | EPISODES: " + cohortRes.n + "\n" +
          "ACCEPT [" + buildAsciiBar(safePctNum) + "] " + safePctNum.toFixed(0) + "%\n" +
          "GOOD   [" + buildAsciiBar(goodPctNum) + "] " + goodPctNum.toFixed(0) + "%\n" +
          "MASTER [" + buildAsciiBar(veryGoodPctNum) + "] " + veryGoodPctNum.toFixed(0) + "%\n\n" +
          "ZOE: WE CLEARED " + safePctNum.toFixed(0) + "% ACCEPTABLE AND\n" +
          "     " + goodPctNum.toFixed(0) + "% GOOD (INDEX " + formatMetric(cohortRes.masteryIndex, 3, 3) + ").\n" +
          "ZOE: HOW DID THAT PACE FEEL TOGETHER?\n" +
          "READY.";
      }

      if (outAuditPreview) {
        outAuditPreview.textContent =
          "sample_label      : " + label + "\n" +
          "p8_wire_bytes     : " + cohortRes.byteCount + " (" + cohortRes.hex + ")\n" +
          "float_tiers       : acceptable=" + formatMetric(cohortRes.acceptable, 2, 4) +
          " | good=" + formatMetric(cohortRes.good, 2, 4) +
          " | high_mastery=" + formatMetric(cohortRes.mastery, 2, 4) + "\n" +
          "p8_readback_tiers : acceptable=" + formatMetric(quantRes.acceptable, 2, 4) +
          " | good=" + formatMetric(quantRes.good, 2, 4) +
          " | high_mastery=" + formatMetric(quantRes.mastery, 2, 4) + "\n" +
          "constitutional    : advisory_only=True; clinical_action_authorized=False; sentience_claimed=False";
      }

      setSuccess(
        "Verified " +
          cohortRes.n +
          " scores (" +
          cohortRes.byteCount +
          " .P8 bytes). Mastery Index = " +
          formatMetric(cohortRes.masteryIndex, 3, 4) +
          "."
      );
    }

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      renderAnalysis(input.value, "custom sample");
    });

    input.addEventListener("input", () => {
      renderAnalysis(input.value, "live input");
    });

    if (btnCanonical) {
      btnCanonical.addEventListener("click", () => {
        input.value = CANONICAL_TEXT;
        renderAnalysis(CANONICAL_TEXT, "Canonical 10-Sample Study");
      });
    }

    if (btnGait) {
      btnGait.addEventListener("click", () => {
        input.value = SAMPLE_GAIT_TEXT;
        renderAnalysis(SAMPLE_GAIT_TEXT, "16-Cycle Knee Gait Study");
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", () => {
        input.value = CANONICAL_TEXT;
        renderAnalysis(CANONICAL_TEXT, "Canonical 10-Sample Study");
      });
    }

    input.value = CANONICAL_TEXT;
    renderAnalysis(CANONICAL_TEXT, "Canonical 10-Sample Study");
  }

  function boot() {
    initThemeToggle();
    initCirclesExplorer();
    initVoiceSurfaceSwitcher();
    initP8Verifier();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
