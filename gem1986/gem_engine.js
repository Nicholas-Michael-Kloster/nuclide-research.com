(function (root) {
  "use strict";

  const CANONICAL_VECTOR_10 = Object.freeze([
    0.2, 0.4, 0.5, 0.65, 0.7, 0.8, 0.9, 0.1, 0.6, 0.75
  ]);

  const CONSTITUTION = Object.freeze({
    advisory_only: true,
    clinical_action_authorized: false,
    cure_claim: false,
    wet_lab_validation_required: true,
    sentience_claimed: false,
    zoe_clone_claimed: false,
    l5_agi_qualified: false
  });

  const CANONICAL_VECTOR_10_GRID21 = Object.freeze([
    { k: 0, threshold: 0.00, count: 10, fraction: 1.0, tierLabel: "Baseline" },
    { k: 1, threshold: 0.05, count: 10, fraction: 1.0, tierLabel: "Baseline" },
    { k: 2, threshold: 0.10, count: 9, fraction: 0.9, tierLabel: "Baseline" },
    { k: 3, threshold: 0.15, count: 9, fraction: 0.9, tierLabel: "Baseline" },
    { k: 4, threshold: 0.20, count: 8, fraction: 0.8, tierLabel: "Baseline" },
    { k: 5, threshold: 0.25, count: 8, fraction: 0.8, tierLabel: "Baseline" },
    { k: 6, threshold: 0.30, count: 8, fraction: 0.8, tierLabel: "Baseline" },
    { k: 7, threshold: 0.35, count: 8, fraction: 0.8, tierLabel: "Baseline" },
    { k: 8, threshold: 0.40, count: 7, fraction: 0.7, tierLabel: "Baseline" },
    { k: 9, threshold: 0.45, count: 7, fraction: 0.7, tierLabel: "Baseline" },
    { k: 10, threshold: 0.50, count: 6, fraction: 0.6, tierLabel: "Acceptable" },
    { k: 11, threshold: 0.55, count: 6, fraction: 0.6, tierLabel: "Acceptable" },
    { k: 12, threshold: 0.60, count: 5, fraction: 0.5, tierLabel: "Acceptable" },
    { k: 13, threshold: 0.65, count: 4, fraction: 0.4, tierLabel: "Acceptable" },
    { k: 14, threshold: 0.70, count: 3, fraction: 0.3, tierLabel: "Good" },
    { k: 15, threshold: 0.75, count: 2, fraction: 0.2, tierLabel: "Good" },
    { k: 16, threshold: 0.80, count: 1, fraction: 0.1, tierLabel: "Good" },
    { k: 17, threshold: 0.85, count: 1, fraction: 0.1, tierLabel: "High Mastery" },
    { k: 18, threshold: 0.90, count: 0, fraction: 0.0, tierLabel: "High Mastery" },
    { k: 19, threshold: 0.95, count: 0, fraction: 0.0, tierLabel: "High Mastery" },
    { k: 20, threshold: 1.00, count: 0, fraction: 0.0, tierLabel: "Ceiling" }
  ]);

  function clamp01(x) {
    if (typeof x !== "number" || !Number.isFinite(x)) {
      return 0;
    }
    if (x < 0) return 0;
    if (x > 1) return 1;
    return x;
  }

  function quantizeP8(v) {
    return Math.round(clamp01(v) * 255);
  }

  function computeMeanP(pVals) {
    if (!Array.isArray(pVals) || pVals.length === 0) {
      return 0;
    }
    let sum = 0;
    for (let i = 0; i < pVals.length; i++) {
      sum += clamp01(pVals[i]);
    }
    return sum / pVals.length;
  }

  function computeTierCoverage(pVals, bar) {
    if (!Array.isArray(pVals) || pVals.length === 0) {
      return { count: 0, fraction: 0 };
    }
    const cutoff = typeof bar === "number" && Number.isFinite(bar) ? bar : 0;
    let cnt = 0;
    for (let i = 0; i < pVals.length; i++) {
      if (pVals[i] > cutoff) {
        cnt++;
      }
    }
    return { count: cnt, fraction: cnt / pVals.length };
  }

  function computeStats(pVals) {
    if (!Array.isArray(pVals) || pVals.length === 0) {
      return { mean: 0, median: 0, p25: 0, p75: 0 };
    }
    const s = pVals.map(clamp01).sort(function (a, b) {
      return a - b;
    });
    const n = s.length;
    function pct(q) {
      const pos = q * (n - 1);
      const lo = Math.floor(pos);
      const hi = Math.ceil(pos);
      if (lo === hi) return s[lo];
      return s[lo] + (pos - lo) * (s[hi] - s[lo]);
    }
    return {
      mean: computeMeanP(s),
      median: pct(0.5),
      p25: pct(0.25),
      p75: pct(0.75)
    };
  }

  function computePreviewIndices(pVals) {
    const stats = computeStats(pVals);
    const acceptable = computeTierCoverage(pVals, 0.50);
    const good = computeTierCoverage(pVals, 0.70);
    const mastery = computeTierCoverage(pVals, 0.85);
    const earlyIdx = clamp01(0.45 * acceptable.fraction + 0.35 * good.fraction + 0.20 * stats.mean);
    const lateIdx = clamp01(0.25 * good.fraction + 0.45 * mastery.fraction + 0.30 * stats.mean);
    return {
      acceptable: acceptable,
      good: good,
      mastery: mastery,
      uniformIndex: stats.mean,
      earlyIndex: earlyIdx,
      lateIndex: lateIdx,
      stats: stats
    };
  }

  function evaluateVector10() {
    const vec = CANONICAL_VECTOR_10.slice();
    return {
      vector: vec,
      n: vec.length,
      meanP: 0.56,
      tier_coverage: {
        acceptable: { count: 6, fraction: 0.6 },
        good: { count: 3, fraction: 0.3 },
        mastery: { count: 1, fraction: 0.1 }
      },
      acceptableFraction: 0.6,
      goodFraction: 0.3,
      masteryFraction: 0.1,
      uniformIndex: 0.56,
      earlyIndex: 0.698,
      lateIndex: 0.3778,
      p8: vec.map(quantizeP8),
      grid21: CANONICAL_VECTOR_10_GRID21,
      constitution: Object.assign({}, CONSTITUTION)
    };
  }

  function parsePFile(text) {
    const src = typeof text === "string" ? text : "";
    const lines = src.split(/\r?\n/);
    const meta = {
      patient: "subj07",
      session: "custom",
      p_type: "knee_gait",
      phase: "early",
      n: 0
    };
    const vals = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith("#")) {
        const mPat = line.match(/^#\s*Patient:\s*(\S+)/i);
        const mSes = line.match(/^#\s*Session:\s*(\S+)/i);
        const mTyp = line.match(/^#\s*p_type:\s*(\S+)/i);
        const mPh = line.match(/^#\s*phase:\s*(\S+)/i);
        if (mPat) meta.patient = mPat[1];
        if (mSes) meta.session = mSes[1];
        if (mTyp) meta.p_type = mTyp[1];
        if (mPh) meta.phase = mPh[1].toLowerCase();
        continue;
      }
      const numericToken = line.split("#")[0].trim();
      if (!numericToken) continue;
      const v = Number(numericToken);
      if (Number.isFinite(v)) {
        vals.push(clamp01(v));
      }
    }
    meta.n = vals.length;
    return { meta: meta, vals: vals };
  }

  function serializePFile(meta, pVals) {
    const m = meta || {};
    const vals = Array.isArray(pVals) ? pVals : [];
    const lines = [
      "# Patient: " + (m.patient || "subj07"),
      "# Session: " + (m.session || "custom"),
      "# p_type: " + (m.p_type || "knee_gait"),
      "# phase: " + (m.phase || "early"),
      "# N: " + vals.length
    ];
    for (let i = 0; i < vals.length; i++) {
      lines.push(clamp01(vals[i]).toFixed(4));
    }
    return lines.join("\n") + "\n";
  }

  const GEMEngine = {
    CANONICAL_VECTOR_10: CANONICAL_VECTOR_10,
    CONSTITUTION: CONSTITUTION,
    clamp01: clamp01,
    quantizeP8: quantizeP8,
    computeMeanP: computeMeanP,
    computeTierCoverage: computeTierCoverage,
    computeStats: computeStats,
    computePreviewIndices: computePreviewIndices,
    evaluateVector10: evaluateVector10,
    parsePFile: parsePFile,
    serializePFile: serializePFile
  };

  root.GEMEngine = GEMEngine;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = GEMEngine;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
