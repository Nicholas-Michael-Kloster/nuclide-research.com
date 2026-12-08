(function (global) {
  "use strict";

  const PType = Object.freeze({
    KNEE_GAIT: 0,
    ANKLE_GAIT: 1,
    ARM_REACH: 2,
    WC_DRIVE: 3,
    TASK_WALK_CARRY_PLACE: 4
  });

  const PTYPE_NAMES = Object.freeze([
    "knee_gait",
    "ankle_gait",
    "arm_reach",
    "wc_drive",
    "task_walk_carry_place"
  ]);

  const PTYPE_LABELS = Object.freeze([
    "KneeExo_V5",
    "AnkleExo_A1",
    "ArmRobot_R1",
    "Powered Wheelchair (wc_drive)",
    "Coupled Walk + Carry"
  ]);

  const RehabPhase = Object.freeze({
    UNKNOWN: 0,
    EARLY: 1,
    MIDDLE: 2,
    LATE: 3
  });

  const PHASE_NAMES = Object.freeze(["unknown", "early", "middle", "late"]);

  const AdvisoryLevel = Object.freeze({
    GREEN: 0,
    YELLOW: 1,
    RED: 2
  });

  const LEVEL_NAMES = Object.freeze(["GREEN", "YELLOW", "RED"]);

  const CONSTITUTIONAL_FLAGS = Object.freeze({
    advisory_only: true,
    clinical_action_authorized: false,
    cure_claim: false,
    wet_lab_validation_required: true,
    sentience_claimed: false,
    zoe_clone_claimed: false,
    l5_agi_qualified: false,
    actuator_command_issued: false
  });

  function clamp01(x) {
    if (x < 0.0) return 0.0;
    if (x > 1.0) return 1.0;
    return x;
  }

  function clampRange(x, lo, hi) {
    if (x < lo) return lo;
    if (x > hi) return hi;
    return x;
  }

  function isFiniteNumber(v) {
    return typeof v === "number" && Number.isFinite(v);
  }

  function normalizePhase(phase) {
    if (typeof phase === "string") {
      const idx = PHASE_NAMES.indexOf(phase.toLowerCase());
      return idx >= 0 ? idx : RehabPhase.EARLY;
    }
    if (typeof phase === "number" && Number.isInteger(phase) && phase >= 0 && phase <= 3) {
      return phase;
    }
    return RehabPhase.EARLY;
  }

  function normalizePType(pType) {
    if (typeof pType === "string") {
      const idx = PTYPE_NAMES.indexOf(pType);
      if (idx >= 0) return idx;
    }
    if (typeof pType === "number" && Number.isInteger(pType) && pType >= 0 && pType <= 4) {
      return pType;
    }
    return PType.ARM_REACH;
  }

  function getPhaseLensProfile(phase, presetsStore) {
    const normPhase = normalizePhase(phase);
    const phaseName = PHASE_NAMES[normPhase];
    const profiles = presetsStore && presetsStore.PHASE_LENS_PROFILES ? presetsStore.PHASE_LENS_PROFILES : null;
    if (profiles && profiles[phaseName]) {
      return profiles[phaseName];
    }
    return {
      label: phaseName.charAt(0).toUpperCase() + phaseName.slice(1) + " Lens",
      density: [0.25, 0.3, 0.4, 0.6, 0.85, 1.0, 0.85, 0.6, 0.4, 0.3]
    };
  }

  function buildScenarioSnapshot(state, presetsStore) {
    const scenarios = presetsStore && presetsStore.VERIFIED_SCENARIOS ? presetsStore.VERIFIED_SCENARIOS : {};
    const presets = presetsStore && presetsStore.PRESETS ? presetsStore.PRESETS : {};
    const presetKey = state && state.key && scenarios[state.key] ? state.key : "subj07";
    const normPhase = normalizePhase(state && state.phase);
    const phaseName = PHASE_NAMES[normPhase];
    const basePreset = presets[presetKey] || presets.subj07 || {};
    const byPhase = scenarios[presetKey] || {};
    const snap = byPhase[phaseName] || byPhase.early || null;

    if (!snap) {
      return { evals: {}, series: {}, mastery: {} };
    }

    const evals = {};
    const series = {};
    const mastery = {};
    const domains = PTYPE_NAMES;

    for (let i = 0; i < domains.length; i++) {
      const dk = domains[i];
      const baseEv = snap.evals[dk];
      const baseArr = (snap.series[dk] || []).slice();
      let gate = baseEv.gate;
      let inst = baseEv.instability_event;
      let pVal = baseEv.p;

      if (dk === "knee_gait" && state.kneeStumble) {
        gate = 0.0;
        inst = true;
        pVal = 0.0;
      } else if (dk === "ankle_gait" && state.ankleDropFoot) {
        gate = 0.0;
        inst = true;
        pVal = 0.0;
      } else if (dk === "arm_reach" && state.abortEvent) {
        gate = 0.0;
        inst = true;
        pVal = 0.0;
      } else if (dk === "wc_drive" && Math.round(state.wcCollisions || 0) > 0) {
        gate = 0.0;
        inst = true;
        pVal = 0.0;
      } else if (state.pain > 0.60 && (dk !== "arm_reach" || state.safetyGateEnabled !== false)) {
        const painScale = clamp01((1.0 - clamp01(state.pain)) / 0.40);
        gate = Math.min(gate, painScale);
        pVal = clamp01(baseEv.linear_p * gate);
      }

      if (dk === "arm_reach" && state.taskSuccess === false) {
        pVal = clamp01(pVal * 0.55);
      }
      if (dk === "wc_drive" && state.wcTaskSuccess === false) {
        pVal = clamp01(pVal * 0.55);
      }

      // Bounded exploratory shift from user slider controls (relative to base preset)
      let delta = 0.0;
      if (dk === "arm_reach" && typeof basePreset.errorCm === "number") {
        delta =
          (basePreset.errorCm - (state.errorCm || 0)) * 0.02 +
          ((state.smoothness || 0) - basePreset.smoothness) * 0.15 +
          (basePreset.compensation - (state.compensation || 0)) * 0.12 +
          ((state.comfort || 0) - basePreset.comfort) * 0.08;
      } else if (dk === "knee_gait" && typeof basePreset.kneeStance === "number") {
        delta =
          ((state.kneeStance || 0) - basePreset.kneeStance) * 0.20 +
          ((state.kneeFlexion || 0) - basePreset.kneeFlexion) * 0.15 +
          ((state.kneeSymmetry || 0) - basePreset.kneeSymmetry) * 0.15;
      } else if (dk === "ankle_gait" && typeof basePreset.ankleClearance === "number") {
        delta =
          ((state.ankleClearance || 0) - basePreset.ankleClearance) * 0.20 +
          ((state.anklePushoff || 0) - basePreset.anklePushoff) * 0.18;
      } else if (dk === "wc_drive" && typeof basePreset.wcPathDevM === "number") {
        delta =
          (basePreset.wcPathDevM - (state.wcPathDevM || 0)) * 0.25 +
          ((state.wcComfort || 0) - basePreset.wcComfort) * 0.12;
      }
      if (gate === 0.0) {
        pVal = 0.0;
      } else {
        pVal = clamp01(pVal + delta);
      }

      const scaledSeries = baseArr.map((v, idx) => {
        if (idx === 0) return pVal;
        if (gate === 0.0) return 0.0;
        const gRatio = baseEv.gate > 0 ? gate / baseEv.gate : 1.0;
        return clamp01(v * gRatio + delta);
      });

      const baseMastery = snap.mastery && typeof snap.mastery[dk] === "number" ? snap.mastery[dk] : pVal;
      const ratio = baseEv.p > 0 ? pVal / baseEv.p : 1.0;
      mastery[dk] = gate === 0.0 ? 0.0 : clamp01(baseMastery * (0.5 + 0.5 * Math.min(1.4, ratio)));

      evals[dk] = {
        valid: baseEv.valid,
        p: pVal,
        linear_p: clamp01(baseEv.linear_p + delta),
        gate,
        instability_event: inst,
        status: baseEv.status,
        components: (baseEv.components || []).map((c) => ({
          label: c.label,
          val: gate === 0.0 && c.label.indexOf("Safety") >= 0 ? 0.0 : clamp01(c.val + delta * 0.5)
        }))
      };
      series[dk] = scaledSeries.map((v) => ({ valid: true, p: v }));
    }

    if (state && state.couplingProfile === "strict") {
      evals.task_walk_carry_place.p = clamp01(evals.task_walk_carry_place.p * 0.94);
      mastery.task_walk_carry_place = clamp01(mastery.task_walk_carry_place * 0.94);
    }

    if (
      state &&
      state.importedSeries &&
      state.importedSeries.domainKey &&
      Array.isArray(state.importedSeries.values) &&
      series[state.importedSeries.domainKey]
    ) {
      series[state.importedSeries.domainKey] = state.importedSeries.values.map((v) => ({
        valid: typeof v === "number" && Number.isFinite(v) && v >= 0.0 && v <= 1.0,
        p: typeof v === "number" && Number.isFinite(v) ? clamp01(v) : 0.0
      }));
    }

    return { evals, series, mastery };
  }

  // Session slice summary from pre-computed verified snapshot metrics
  function summarizeSlice(items, phase, masteryOverride) {
    const normPhase = normalizePhase(phase);
    const n_total = Array.isArray(items) ? items.length : 0;
    const validValues = [];

    for (let i = 0; i < n_total; i++) {
      const item = items[i];
      if (typeof item === "number") {
        if (isFiniteNumber(item) && item >= 0.0 && item <= 1.0) {
          validValues.push(item);
        }
      } else if (item && item.valid === true && isFiniteNumber(item.p) && item.p >= 0.0 && item.p <= 1.0) {
        validValues.push(item.p);
      }
    }

    const n_valid = validValues.length;
    const incomplete_count = n_total - n_valid;
    const data_incomplete = incomplete_count > 0 || n_valid === 0;
    const valid_coverage = n_total > 0 ? n_valid / n_total : 0.0;
    const lensLabel = PHASE_NAMES[normPhase].charAt(0).toUpperCase() + PHASE_NAMES[normPhase].slice(1) + " Lens";

    if (n_valid === 0) {
      return {
        phase: PHASE_NAMES[normPhase],
        phaseCode: normPhase,
        lensLabel,
        ps: [],
        n_total,
        n_valid: 0,
        incomplete_count,
        valid_coverage: 0.0,
        mean_p: 0.0,
        mastery_index: 0.0,
        a50: 0.0,
        a70: 0.0,
        a85: 0.0,
        data_incomplete: true,
        status: "data incomplete",
        ...CONSTITUTIONAL_FLAGS
      };
    }

    let sumP = 0.0;
    let c50 = 0;
    let c70 = 0;
    let c85 = 0;
    for (let i = 0; i < n_valid; i++) {
      const v = validValues[i];
      sumP += v;
      if (v > 0.50) c50++;
      if (v > 0.70) c70++;
      if (v > 0.85) c85++;
    }

    const meanP = sumP / n_valid;
    const masteryIdx = typeof masteryOverride === "number" && Number.isFinite(masteryOverride)
      ? clamp01(masteryOverride)
      : meanP;

    return {
      phase: PHASE_NAMES[normPhase],
      phaseCode: normPhase,
      lensLabel,
      ps: validValues,
      n_total,
      n_valid,
      incomplete_count,
      valid_coverage,
      mean_p: meanP,
      mastery_index: masteryIdx,
      a50: c50 / n_valid,
      a70: c70 / n_valid,
      a85: c85 / n_valid,
      data_incomplete,
      status: data_incomplete ? "data incomplete" : "ok",
      ...CONSTITUTIONAL_FLAGS
    };
  }

  // Fixed-capacity sliding ring buffer matching SPEC.md
  class SlidingRingBuffer {
    constructor(modality) {
      this.reset(modality);
    }

    reset(modality) {
      this.modality = normalizePType(modality !== undefined ? modality : this.modality);
      this.W =
        this.modality === PType.ARM_REACH || this.modality === PType.WC_DRIVE ? 10 : 20;
      this.pSlots = new Float64Array(20);
      this.instSlots = new Uint8Array(20);
      this.head_idx = 0;
      this.count = 0;
      this.incomplete_count = 0;
      this.last_incomplete = false;
      this.latest_instability = false;
    }

    push(p, instabilityEvent, validSensors) {
      if (!validSensors || !isFiniteNumber(p) || p < 0.0 || p > 1.0) {
        this.incomplete_count += 1;
        this.last_incomplete = true;
        return this.state();
      }
      this.pSlots[this.head_idx] = p;
      this.instSlots[this.head_idx] = instabilityEvent ? 1 : 0;
      this.head_idx = (this.head_idx + 1) % this.W;
      if (this.count < this.W) {
        this.count += 1;
      }
      this.latest_instability = Boolean(instabilityEvent);
      this.last_incomplete = false;
      return this.state();
    }

    state() {
      const warmed_up = this.count >= Math.floor(this.W / 2);
      let a50_w = 0.0;
      let a70_w = 0.0;
      let a85_w = 0.0;
      let instability_last_10 = 0;

      if (this.count > 0) {
        let c50 = 0;
        let c70 = 0;
        let c85 = 0;
        for (let i = 0; i < this.count; i++) {
          const idx = (this.head_idx - 1 - i + this.W) % this.W;
          const v = this.pSlots[idx];
          if (v > 0.50) c50++;
          if (v > 0.70) c70++;
          if (v > 0.85) c85++;
          if (i < 10 && this.instSlots[idx] === 1) {
            instability_last_10++;
          }
        }
        a50_w = c50 / this.count;
        a70_w = c70 / this.count;
        a85_w = c85 / this.count;
      }

      let safety = AdvisoryLevel.GREEN;
      if (this.count > 0) {
        if (this.latest_instability || instability_last_10 >= 2 || a50_w < 0.40) {
          safety = AdvisoryLevel.RED;
        } else if (instability_last_10 === 1 || a50_w < 0.60) {
          safety = AdvisoryLevel.YELLOW;
        }
      }

      let quality = AdvisoryLevel.GREEN;
      if (warmed_up) {
        if (a70_w < 0.30) {
          quality = AdvisoryLevel.RED;
        } else if (a70_w < 0.65) {
          quality = AdvisoryLevel.YELLOW;
        }
      }

      let progression = AdvisoryLevel.GREEN;
      if (warmed_up) {
        if (safety === AdvisoryLevel.RED || a70_w < 0.30) {
          progression = AdvisoryLevel.RED;
        } else if (safety === AdvisoryLevel.GREEN && a70_w >= 0.65 && a85_w >= 0.25) {
          progression = AdvisoryLevel.GREEN;
        } else {
          progression = AdvisoryLevel.YELLOW;
        }
      }

      const history = [];
      for (let i = this.count - 1; i >= 0; i--) {
        const idx = (this.head_idx - 1 - i + this.W) % this.W;
        history.push({
          p: this.pSlots[idx],
          instability: this.instSlots[idx] === 1
        });
      }

      return {
        modality: this.modality,
        W: this.W,
        n_valid: this.count,
        incomplete_count: this.incomplete_count,
        last_incomplete: this.last_incomplete,
        warmed_up,
        a50_w,
        a70_w,
        a85_w,
        instability_last_10,
        safety,
        quality,
        progression,
        safety_label: LEVEL_NAMES[safety],
        quality_label: LEVEL_NAMES[quality],
        progression_label: LEVEL_NAMES[progression],
        history,
        ...CONSTITUTIONAL_FLAGS
      };
    }
  }

  // Longitudinal Session Rule Engine (S1-P3)
  function evaluateRules(modality, daysWithoutMajorInstability, sessions) {
    const mod = normalizePType(modality);
    const list = Array.isArray(sessions) ? sessions : [];
    const M = list.length;

    if (M === 0) {
      return {
        S1: false,
        S2: false,
        Q1: false,
        Q2: false,
        P1: false,
        P2: false,
        P3: false,
        conjunctive_gate_passed: false,
        ...CONSTITUTIONAL_FLAGS
      };
    }

    const latest = list[M - 1];
    const latestPhase = normalizePhase(latest.rehab_phase);

    const s1Drop = M >= 2 && list[M - 2].a50 - latest.a50 >= 0.25;
    const S1 =
      latest.instability_count >= 2 ||
      latest.aborts >= 1 ||
      latest.a50 < 0.40 ||
      latest.mean_pain > 0.60 ||
      s1Drop;

    let total_n_valid = 0;
    let weighted_a50 = 0.0;
    for (let i = 0; i < M; i++) {
      total_n_valid += list[i].n_valid;
      weighted_a50 += list[i].n_valid * list[i].a50;
    }
    const pooled_a50 = total_n_valid > 0 ? weighted_a50 / total_n_valid : 0.0;
    const s2Threshold =
      mod === PType.ARM_REACH || mod === PType.WC_DRIVE ? 0.50 : 0.60;
    const S2 = total_n_valid > 100 && pooled_a50 < s2Threshold;

    const Q1 =
      (latestPhase === RehabPhase.EARLY || latestPhase === RehabPhase.UNKNOWN) &&
      M >= 2 &&
      list[M - 1].a70 < 0.30 &&
      list[M - 2].a70 < 0.30 &&
      Math.abs(list[M - 1].a70 - list[M - 2].a70) < 0.05;

    let Q2 = false;
    if (latestPhase === RehabPhase.LATE && M >= 4) {
      Q2 = true;
      for (let i = M - 4; i < M; i++) {
        const s = list[i];
        if (!(s.a70 >= 0.50 && s.a70 <= 0.70 && s.a85 < 0.20)) {
          Q2 = false;
          break;
        }
      }
    }

    let P1 = false;
    if (!S1 && !S2 && M >= 3) {
      P1 = true;
      for (let i = M - 3; i < M; i++) {
        const s = list[i];
        if (!(s.a70 > 0.70 && s.a85 > 0.30)) {
          P1 = false;
          break;
        }
      }
    }

    const conjunctive_gate_passed =
      !S1 &&
      !S2 &&
      M >= 2 &&
      list[M - 1].a70 >= 0.65 &&
      list[M - 1].mean_pain <= 0.20 &&
      list[M - 1].aborts === 0 &&
      list[M - 2].a70 >= 0.65 &&
      list[M - 2].mean_pain <= 0.20 &&
      list[M - 2].aborts === 0;

    const P2 =
      conjunctive_gate_passed &&
      (latestPhase === RehabPhase.EARLY || latestPhase === RehabPhase.UNKNOWN);

    const P3 =
      mod === PType.TASK_WALK_CARRY_PLACE &&
      !S1 &&
      !S2 &&
      daysWithoutMajorInstability >= 14 &&
      latest.a70 > 0.60 &&
      latest.instability_count === 0 &&
      latest.aborts === 0;

    return {
      S1,
      S2,
      Q1,
      Q2,
      P1,
      P2,
      P3,
      conjunctive_gate_passed,
      ...CONSTITUTIONAL_FLAGS
    };
  }

  // ASCII validation for .PBIN patient_id / session_id (0x20..0x7E, max 32 bytes)
  function encodePrintableAscii(str, fieldName) {
    const s = String(str || "");
    if (s.length > 32) {
      throw new Error(fieldName + " length exceeds 32 bytes");
    }
    const bytes = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (code < 0x20 || code > 0x7e) {
        throw new Error(fieldName + " contains non-printable ASCII");
      }
      bytes[i] = code;
    }
    return bytes;
  }

  // .PBIN v1 (APBF) DataView Little-Endian Encoder
  function encodePbin(opts) {
    const pType = normalizePType(opts.p_type);
    const phase = normalizePhase(opts.rehab_phase);
    const values = Array.isArray(opts.p_values) ? opts.p_values : [];
    const pidBytes = encodePrintableAscii(opts.patient_id || "", "patient_id");
    const sidBytes = encodePrintableAscii(opts.session_id || "", "session_id");
    const n = values.length;

    const totalLen = 14 + pidBytes.length + sidBytes.length + 4 * n;
    const buffer = new ArrayBuffer(totalLen);
    const view = new DataView(buffer);
    const u8 = new Uint8Array(buffer);

    view.setUint8(0, 0x41);
    view.setUint8(1, 0x50);
    view.setUint8(2, 0x42);
    view.setUint8(3, 0x46);
    view.setUint8(4, 0x01);
    view.setUint8(5, pType);
    view.setUint8(6, phase);
    view.setUint8(7, 0x00);
    view.setUint32(8, n, true);
    view.setUint8(12, pidBytes.length);
    view.setUint8(13, sidBytes.length);

    let offset = 14;
    u8.set(pidBytes, offset);
    offset += pidBytes.length;
    u8.set(sidBytes, offset);
    offset += sidBytes.length;

    for (let i = 0; i < n; i++) {
      const v = values[i];
      if (!isFiniteNumber(v) || v < 0.0 || v > 1.0) {
        throw new Error("Invalid p_value at index " + i);
      }
      view.setFloat32(offset + i * 4, v, true);
    }

    return new Uint8Array(buffer);
  }

  // .PBIN v1 (APBF) Strict Decoder
  function decodePbin(bufferLike) {
    const u8 =
      bufferLike instanceof Uint8Array
        ? bufferLike
        : new Uint8Array(bufferLike);
    if (u8.byteLength < 14) {
      throw new Error("Truncated APBF header (< 14 bytes)");
    }
    const view = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    if (
      view.getUint8(0) !== 0x41 ||
      view.getUint8(1) !== 0x50 ||
      view.getUint8(2) !== 0x42 ||
      view.getUint8(3) !== 0x46
    ) {
      throw new Error("Invalid APBF header signature");
    }
    const version = view.getUint8(4);
    if (version !== 0x01) {
      throw new Error("Unsupported APBF version");
    }
    const p_type = view.getUint8(5);
    if (p_type > 4) {
      throw new Error("Invalid p_type in APBF");
    }
    const rehab_phase = view.getUint8(6);
    if (rehab_phase > 3) {
      throw new Error("Invalid rehab_phase in APBF");
    }
    const reserved = view.getUint8(7);
    if (reserved !== 0x00) {
      throw new Error("Non-zero reserved byte in APBF");
    }
    const n = view.getUint32(8, true);
    const pidLen = view.getUint8(12);
    const sidLen = view.getUint8(13);
    if (pidLen > 32 || sidLen > 32) {
      throw new Error("Identifier length exceeds 32 bytes");
    }
    const expectedSize = 14 + pidLen + sidLen + 4 * n;
    if (u8.byteLength !== expectedSize) {
      throw new Error("APBF size mismatch");
    }

    let offset = 14;
    let patient_id = "";
    for (let i = 0; i < pidLen; i++) {
      const b = u8[offset + i];
      if (b < 0x20 || b > 0x7e) {
        throw new Error("Invalid ASCII byte in patient_id");
      }
      patient_id += String.fromCharCode(b);
    }
    offset += pidLen;

    let session_id = "";
    for (let i = 0; i < sidLen; i++) {
      const b = u8[offset + i];
      if (b < 0x20 || b > 0x7e) {
        throw new Error("Invalid ASCII byte in session_id");
      }
      session_id += String.fromCharCode(b);
    }
    offset += sidLen;

    const p_values = [];
    for (let i = 0; i < n; i++) {
      const val = view.getFloat32(offset + i * 4, true);
      if (!Number.isFinite(val) || val < 0.0 || val > 1.0) {
        throw new Error("Out-of-range float32 value in APBF");
      }
      p_values.push(val);
    }

    return {
      version,
      p_type,
      rehab_phase,
      patient_id,
      session_id,
      p_values
    };
  }

  // .P Text Format (# AUTONOMY_P_LOG v1)
  function formatPText(opts) {
    const pType = normalizePType(opts.p_type);
    const phase = normalizePhase(opts.rehab_phase);
    const pid = String(opts.patient_id || "SUBJ_0007").slice(0, 32);
    const sid = String(opts.session_id || "S04").slice(0, 32);
    const values = Array.isArray(opts.p_values) ? opts.p_values : [];

    const lines = [
      "# AUTONOMY_P_LOG v1",
      "# p_type=" + PTYPE_NAMES[pType],
      "# rehab_phase=" + PHASE_NAMES[phase],
      "# patient_id=" + pid,
      "# session_id=" + sid,
      "# count=" + values.length,
      "# advisory_only=true",
      "# clinical_action_authorized=false"
    ];

    for (let i = 0; i < values.length; i++) {
      const v = clamp01(values[i]);
      lines.push(v.toFixed(8));
    }
    return lines.join("\n") + "\n";
  }

  global.ZoeEngine = Object.freeze({
    PType,
    PTYPE_NAMES,
    PTYPE_LABELS,
    RehabPhase,
    PHASE_NAMES,
    AdvisoryLevel,
    LEVEL_NAMES,
    CONSTITUTIONAL_FLAGS,
    clamp01,
    clampRange,
    normalizePhase,
    normalizePType,
    getPhaseLensProfile,
    buildScenarioSnapshot,
    summarizeSlice,
    SlidingRingBuffer,
    evaluateRules,
    encodePbin,
    decodePbin,
    formatPText
  });
})(typeof window !== "undefined" ? window : globalThis);
