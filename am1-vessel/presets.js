/* Zoe Swellmark AM-1 Autonomy Monitor - Verified Telemetry Snapshots, CAD Envelope & BOM Manifest
 * Creative Intelligence | Read-Only Browser Preview (zero raw CAD source or proprietary formulas)
 * Non-clinical computational research instrumentation only.
 */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AM1Presets = factory();
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var GOLDEN_10_DATASET = {
    subject: "GOLDEN10",
    session: "TARGET_V1",
    duration_s: 270,
    cycles: [
      { index: 0, t_s: 0, label: "Near-ideal stride", speed_mps: 0.90, torque_nm: 2.0, rom_deg: 59.0, gait_phase: 0.60, hr_bpm: 82, score: 0.931, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 1, t_s: 30, label: "Mild ROM deviation", speed_mps: 0.89, torque_nm: 6.0, rom_deg: 54.0, gait_phase: 0.62, hr_bpm: 88, score: 0.873, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 2, t_s: 60, label: "Stance asymmetry", speed_mps: 0.88, torque_nm: 6.0, rom_deg: 56.0, gait_phase: 0.74, hr_bpm: 90, score: 0.822, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 3, t_s: 90, label: "Elevated knee moment", speed_mps: 0.87, torque_nm: 24.0, rom_deg: 52.0, gait_phase: 0.61, hr_bpm: 94, score: 0.742, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 4, t_s: 120, label: "Assist timing phase error", speed_mps: 0.87, torque_nm: 8.0, rom_deg: 53.0, gait_phase: 0.46, hr_bpm: 92, score: 0.766, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 5, t_s: 150, label: "Low passive effort", speed_mps: 0.90, torque_nm: 2.5, rom_deg: 58.0, gait_phase: 0.60, hr_bpm: 76, score: 0.927, roll_acceptable: 1.00, roll_good: 1.00, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 6, t_s: 180, label: "High strain effort", speed_mps: 0.86, torque_nm: 16.0, rom_deg: 46.0, gait_phase: 0.65, hr_bpm: 146, score: 0.674, roll_acceptable: 1.00, roll_good: 0.86, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 7, t_s: 210, label: "Elevated discomfort/pain", speed_mps: 0.86, torque_nm: 14.0, rom_deg: 48.0, gait_phase: 0.63, hr_bpm: 118, score: 0.708, roll_acceptable: 1.00, roll_good: 0.88, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" },
      { index: 8, t_s: 240, label: "Stability flag trip", speed_mps: 0.81, torque_nm: 22.0, rom_deg: 32.0, gait_phase: 0.72, hr_bpm: 110, score: 0.453, roll_acceptable: 0.89, roll_good: 0.78, instability_flag: true, instability_alert: true, alert_reason: "kinematic_instability_flag", root_cause: "Golden Cycle 8: stability_flag=1, ROM=32 deg, jerk spike" },
      { index: 9, t_s: 270, label: "Late-phase high-bar stride", speed_mps: 0.91, torque_nm: 1.0, rom_deg: 60.0, gait_phase: 0.60, hr_bpm: 82, score: 0.946, roll_acceptable: 0.90, roll_good: 0.80, instability_flag: false, instability_alert: false, alert_reason: "", root_cause: "" }
    ],
    pins: [
      { t_s: 240, index: 8, score: 0.453, roll_good: 0.78, reason: "Golden Cycle 8: stability_flag=1, ROM=32 deg, jerk spike" }
    ],
    summary: {
      n_samples: 10,
      mean_score: 0.797,
      acceptable_pct: 0.90,
      good_pct: 0.80,
      high_mastery_pct: 0.40,
      mastery_index: 0.797,
      early_index: 0.711,
      high_bar_index: 0.466,
      alerts_count: 1
    }
  };

  function makeReplayPrng(seed) {
    var s = (seed >>> 0) || 107;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296.0;
    };
  }

  function buildVerifiedDemoSnapshot(opts) {
    var options = opts || {};
    var seed = typeof options.seed === "number" ? options.seed : 107;
    var subject = options.subject || "SUBJ001";
    var session = options.session || "S_DEMO";
    var failureMode = options.failure_mode || "normal";
    var comfort = typeof options.comfort_0_10 === "number" ? options.comfort_0_10 : 8;
    var pain = typeof options.pain_0_10 === "number" ? options.pain_0_10 : 2;
    var fatigue = typeof options.fatigue_0_10 === "number" ? options.fatigue_0_10 : 2;

    // Pre-computed verified baseline curves modulated strictly by bounded replay offsets (zero proprietary equations)
    var ratingOffset = ((comfort - 8) * 0.008) - ((pain - 2) * 0.014) - ((fatigue - 2) * 0.009);
    var modeProfile = {
      normal: { base: 0.785, drift: 0.095, alerts: 2 },
      mode_a: { base: 0.710, drift: 0.065, alerts: 2 },
      mode_b: { base: 0.742, drift: 0.075, alerts: 2 },
      mode_c: { base: 0.780, drift: 0.088, alerts: 2 }
    }[failureMode] || { base: 0.785, drift: 0.095, alerts: 2 };

    var rng = makeReplayPrng(seed);
    var totalSeconds = 300;
    var stepSec = 2;
    var nSamples = 150;
    var timeline = [];
    var pins = [];
    var accCount = 0;
    var goodCount = 0;
    var highCount = 0;
    var scoreSum = 0;
    var alertCount = 0;

    for (var i = 0; i < nSamples; i++) {
      var t = i * stepSec;
      var progress = t / totalSeconds;
      var wave = (rng() - 0.5) * 0.045;
      var score = Math.max(0.18, Math.min(0.97, modeProfile.base + modeProfile.drift * progress + ratingOffset + wave));
      var romDeg = 54.0 + 4.5 * progress + wave * 42.0;
      var torqueNm = failureMode === "mode_a" ? 0.0 : Math.max(1.2, 8.2 - 3.4 * progress + Math.abs(wave) * 35.0);
      var speedMps = 0.78 + 0.17 * progress + wave * 0.6;
      var gaitPhase = (t % 4 === 0) ? 0.58 : 0.62;
      var hrBpm = failureMode === "mode_b" ? 70 : Math.round(86 + 10 * progress + wave * 40);
      var instab = false;
      var rootCause = "";

      if (t >= 94 && t <= 98) {
        score = 0.44 + (t === 96 ? -0.05 : 0.04);
        torqueNm = failureMode === "mode_a" ? 0.0 : 26.4;
        romDeg = 36.0;
        speedMps = 0.42;
        instab = t === 96;
        rootCause = failureMode === "mode_a"
          ? "Mode A active: Exo CAN dropout (IMU/HR fallback active, non-blocking)"
          : "Swing-phase assist torque spike + phase lag (torque=26.4 Nm, stance=0.74)";
      } else if (t >= 212 && t <= 216) {
        score = 0.41 + (t === 214 ? -0.04 : 0.05);
        torqueNm = failureMode === "mode_a" ? 0.0 : 23.0;
        romDeg = 31.0;
        speedMps = 0.39;
        instab = t === 214;
        rootCause = "Heel-strike IMU shock + ROM dip (accel=3.1g, ROM=31.0 deg, CAN status=FAULT)";
      }

      if (score >= 0.50) accCount += 1;
      if (score >= 0.70) goodCount += 1;
      if (score >= 0.85) highCount += 1;
      scoreSum += score;

      var winStart = Math.max(0, i - 9);
      var winLen = i - winStart + 1;
      var winAcc = 0;
      var winGood = 0;
      for (var w = winStart; w < i; w++) {
        if (timeline[w].score >= 0.50) winAcc += 1;
        if (timeline[w].score >= 0.70) winGood += 1;
      }
      if (score >= 0.50) winAcc += 1;
      if (score >= 0.70) winGood += 1;
      var rollAcc = winAcc / winLen;
      var rollGood = winGood / winLen;
      var alert = instab || (winLen >= 4 && rollAcc < 0.40);
      if (alert) alertCount += 1;

      var entry = {
        index: i,
        t_s: t,
        speed_mps: Number(speedMps.toFixed(2)),
        torque_nm: Number(torqueNm.toFixed(1)),
        rom_deg: Number(romDeg.toFixed(1)),
        gait_phase: Number(gaitPhase.toFixed(2)),
        hr_bpm: hrBpm,
        score: Number(score.toFixed(3)),
        roll_acceptable: Number(rollAcc.toFixed(3)),
        roll_good: Number(rollGood.toFixed(3)),
        instability_flag: instab,
        instability_alert: alert,
        alert_reason: instab ? "kinematic_instability_flag" : "",
        root_cause: rootCause
      };
      timeline.push(entry);

      if (instab) {
        pins.push({
          t_s: t,
          index: i,
          score: entry.score,
          roll_good: entry.roll_good,
          reason: rootCause
        });
      }
    }

    var meanScore = scoreSum / nSamples;
    var accFrac = accCount / nSamples;
    var goodFrac = goodCount / nSamples;
    var highFrac = highCount / nSamples;

    return {
      subject: subject,
      session: session,
      failure_mode: failureMode,
      duration_s: 298,
      timeline: timeline,
      pins: pins,
      summary: {
        n_samples: nSamples,
        mean_score: Number(meanScore.toFixed(4)),
        acceptable_pct: Number(accFrac.toFixed(4)),
        good_pct: Number(goodFrac.toFixed(4)),
        high_mastery_pct: Number(highFrac.toFixed(4)),
        mastery_index: Number((0.45 * accFrac + 0.35 * goodFrac + 0.20 * highFrac).toFixed(4)),
        early_index: Number((0.35 * accFrac + 0.65 * goodFrac).toFixed(4)),
        high_bar_index: Number((0.30 * goodFrac + 0.70 * highFrac).toFixed(4)),
        alerts_count: alertCount
      }
    };
  }

  var UNIVERSAL_DOCK_SCENARIOS = {
    early_recovery: {
      id: "early_recovery",
      label: "Early Recovery Baseline",
      sts: {
        score: 0.712,
        components: [
          { name: "Symmetry", val: 0.74 },
          { name: "Smoothness", val: 0.68 },
          { name: "ROM Target", val: 0.72 },
          { name: "Stability", val: 0.70 },
          { name: "Comfort", val: 0.74 }
        ]
      },
      ug: {
        score: 0.684,
        components: [
          { name: "Symmetry", val: 0.71 },
          { name: "Smoothness", val: 0.66 },
          { name: "ROM Target", val: 0.69 },
          { name: "Effort Stability", val: 0.67 },
          { name: "Comfort", val: 0.72 }
        ]
      }
    },
    mid_steady: {
      id: "mid_steady",
      label: "Mid-Phase Steady Progression",
      sts: {
        score: 0.834,
        components: [
          { name: "Symmetry", val: 0.84 },
          { name: "Smoothness", val: 0.80 },
          { name: "ROM Target", val: 0.87 },
          { name: "Stability", val: 0.86 },
          { name: "Comfort", val: 0.82 }
        ]
      },
      ug: {
        score: 0.818,
        components: [
          { name: "Symmetry", val: 0.82 },
          { name: "Smoothness", val: 0.79 },
          { name: "ROM Target", val: 0.85 },
          { name: "Effort Stability", val: 0.84 },
          { name: "Comfort", val: 0.80 }
        ]
      }
    },
    late_mastery: {
      id: "late_mastery",
      label: "Late-Phase High Mastery",
      sts: {
        score: 0.916,
        components: [
          { name: "Symmetry", val: 0.93 },
          { name: "Smoothness", val: 0.90 },
          { name: "ROM Target", val: 0.94 },
          { name: "Stability", val: 0.92 },
          { name: "Comfort", val: 0.89 }
        ]
      },
      ug: {
        score: 0.904,
        components: [
          { name: "Symmetry", val: 0.91 },
          { name: "Smoothness", val: 0.89 },
          { name: "ROM Target", val: 0.92 },
          { name: "Effort Stability", val: 0.91 },
          { name: "Comfort", val: 0.89 }
        ]
      }
    },
    compensated_guard: {
      id: "compensated_guard",
      label: "Compensated / Guarded Pattern",
      sts: {
        score: 0.548,
        components: [
          { name: "Symmetry", val: 0.52 },
          { name: "Smoothness", val: 0.49 },
          { name: "ROM Target", val: 0.61 },
          { name: "Stability", val: 0.56 },
          { name: "Comfort", val: 0.58 }
        ]
      },
      ug: {
        score: 0.521,
        components: [
          { name: "Symmetry", val: 0.50 },
          { name: "Smoothness", val: 0.48 },
          { name: "ROM Target", val: 0.58 },
          { name: "Effort Stability", val: 0.51 },
          { name: "Comfort", val: 0.56 }
        ]
      }
    }
  };

  var UNIVERSAL_DOCK_PRESETS = {
    trajectory_sessions: [
      { session: "S01", assisted: 0.62, unassisted: 0.44 },
      { session: "S02", assisted: 0.69, unassisted: 0.51 },
      { session: "S03", assisted: 0.75, unassisted: 0.59 },
      { session: "S04", assisted: 0.80, unassisted: 0.66 },
      { session: "S05", assisted: 0.84, unassisted: 0.73 },
      { session: "S06", assisted: 0.88, unassisted: 0.79 }
    ]
  };

  function encodeFloat32LeHex(val) {
    var buf = new ArrayBuffer(4);
    new DataView(buf).setFloat32(0, val, true);
    var u8 = new Uint8Array(buf);
    var s = "";
    for (var i = 0; i < 4; i++) {
      s += u8[i].toString(16).padStart(2, "0").toUpperCase();
    }
    return s;
  }

  function encodeUint32LeHex(val) {
    var buf = new ArrayBuffer(4);
    new DataView(buf).setUint32(0, val >>> 0, true);
    var u8 = new Uint8Array(buf);
    var s = "";
    for (var i = 0; i < 4; i++) {
      s += u8[i].toString(16).padStart(2, "0").toUpperCase();
    }
    return s;
  }

  function encodeUint16LeHex(val) {
    var buf = new ArrayBuffer(2);
    new DataView(buf).setUint16(0, val & 0xFFFF, true);
    var u8 = new Uint8Array(buf);
    return u8[0].toString(16).padStart(2, "0").toUpperCase() + u8[1].toString(16).padStart(2, "0").toUpperCase();
  }

  function encodeInt16LeHex(val) {
    var buf = new ArrayBuffer(2);
    new DataView(buf).setInt16(0, val, true);
    var u8 = new Uint8Array(buf);
    return u8[0].toString(16).padStart(2, "0").toUpperCase() + u8[1].toString(16).padStart(2, "0").toUpperCase();
  }

  var CAN_UDP_SAMPLES = {
    can_16b_0x100: encodeUint32LeHex(1250) + encodeUint16LeHex(0x100) + "04" + "00" +
      encodeInt16LeHex(4825) + encodeInt16LeHex(11250) + "00000000",
    can_16b_0x101: encodeUint32LeHex(1255) + encodeUint16LeHex(0x101) + "04" + "00" +
      encodeInt16LeHex(1240) + encodeInt16LeHex(2150) + "00000000",
    can_id_0x102: "0x102 " + encodeUint16LeHex(6250) + "010000000000",
    can_id_0x1ff_fault: "0x1FF 02" + encodeUint16LeHex(88) + "0000000000",
    udp_48b_stream: "0100" + encodeUint16LeHex(19) + encodeUint32LeHex(12500) +
      encodeFloat32LeHex(0.32) + encodeFloat32LeHex(-0.14) + encodeFloat32LeHex(0.45) +
      encodeFloat32LeHex(0.12) + encodeFloat32LeHex(0.04) + encodeFloat32LeHex(0.01) +
      encodeFloat32LeHex(0.28) + encodeFloat32LeHex(6.4) + encodeFloat32LeHex(0.08) + encodeFloat32LeHex(0.07),
    udp_32b_event: "0101" + encodeUint16LeHex(20) + encodeUint32LeHex(14900) + encodeUint32LeHex(7) +
      "0201" + encodeUint16LeHex(6) +
      encodeFloat32LeHex(2.40) + encodeFloat32LeHex(1.08) + encodeFloat32LeHex(0.22) + encodeFloat32LeHex(1.80)
  };

  var CAD_ENVELOPE_SUMMARY = {
    revision: "AM-1 Rev A (Read-Only Dimensional & Keep-Out Manifest)",
    outer_envelope_mm: { x: 200.0, y: 150.0, z: 60.0, wall_mm: 3.0 },
    vertical_split_mm: { body_z: [0.0, 57.0], lid_plate_z: [57.0, 60.0], inward_lip_z: [54.0, 57.0], lip_clearance_mm: 0.4 },
    corner_bosses_m3: { offset_mm: 9.0, outer_radius_mm: 4.5, bore_radius_mm: 1.6, lip_notch_clear_r_mm: 5.5 },
    internal_keepouts_mm: [
      { subsystem: "Compute Carrier (Rotated 90 deg)", x_range: [43.0, 99.0], y_range: [59.0, 144.0], z_range: [9.0, 11.0], standoffs: "4x M2.5 (6.0 mm)" },
      { subsystem: "Listen-Only CAN HAT", x_range: [43.0, 99.0], y_range: [59.0, 124.0], z_range: [21.0, 39.0], headroom_to_lid_mm: 15.0 },
      { subsystem: "5V/3A DC/DC Buck Module", x_range: [125.0, 160.0], y_range: [85.0, 107.0], z_range: [3.0, 24.0], rpi_clearance_mm: 26.0 }
    ],
    cutouts_mm: {
      front_panel_z: 28.0,
      power_button_x_dia: [28.0, 16.2],
      status_leds_x_dia: [[52.0, 64.0, 76.0], 5.2],
      usb_a_cartridge: { x: 104.0, w: 15.5, h: 8.0 },
      db9_can_female: { x: 140.0, w: 31.0, h: 12.5 },
      dc_barrel_jack: { x: 174.0, dia: 12.2 },
      rear_rj45: { x: 88.5, z: 19.0, w: 17.0, h: 14.5 },
      floor_cart_slots: { centers: [[45.0, 45.0], [155.0, 45.0]], size: [20.0, 6.0] }
    },
    preview_note: "Read-only browser preview of mechanical envelope dimensions. Open editions and SHA-384 checksums appear on /buy/?track=autonomy."
  };

  var BOM_ITEMS = [
    { item_id: "AM1-01", subsystem: "Compute", part_name: "Raspberry Pi 4 Model B 4GB", qty: 1, pkg_spec: "SBC 85x56 mm", interface_pinout: "40-pin GPIO + GbE RJ45 + USB 3.0", notes: "Rotated 90 deg on 6 mm M2.5 standoffs; short edge at rear RJ45 cutout" },
    { item_id: "AM1-02", subsystem: "Compute", part_name: "Industrial microSD Card 32GB (OS/Root)", qty: 1, pkg_spec: "microSDHC", interface_pinout: "microSD Slot", notes: "Read-mostly rootfs with local telemetry spool" },
    { item_id: "AM1-03", subsystem: "CAN Interface", part_name: "RS485 CAN HAT (MCP2515)", qty: 1, pkg_spec: "HAT 65x30 mm", interface_pinout: "SPI0 (CE0/GPIO8, INT GPIO25); 120 Ohm jumper", notes: "Configured strictly listen-only at 500 kbps CAN 2.0A" },
    { item_id: "AM1-04", subsystem: "Power", part_name: "DC/DC Buck Converter 5V 3A", qty: 1, pkg_spec: "Buck Module", interface_pinout: "Vin 12-24V DC -> +5V/GND", notes: "Mounted X in [125,160], Y in [85,107], Z in [3,24]" },
    { item_id: "AM1-05", subsystem: "Power", part_name: "Medical-Grade AC/DC PSU 19V 60W (Option)", qty: 1, pkg_spec: "IEC 60601-1", interface_pinout: "5.5 x 2.1 mm DC Barrel Plug", notes: "IEC 60601-1 2xMOPP isolation for cart evaluation" },
    { item_id: "AM1-06", subsystem: "Power", part_name: "Panel-Mount DC Barrel Jack Receptacle", qty: 1, pkg_spec: "Panel 12.2 mm", interface_pinout: "Center +V (12-24V DC), Sleeve GND", notes: "Fits 12.2 mm front cutout at X=174.0, Z=28.0" },
    { item_id: "AM1-07", subsystem: "Storage", part_name: "Panel-Mount USB-A Pigtail Cable (0.3 m)", qty: 1, pkg_spec: "USB-A 0.3 m", interface_pinout: "USB 3.0 Blue Port -> Front Panel", notes: "Fits 15.5 x 8.0 mm front cutout at X=104.0, Z=28.0" },
    { item_id: "AM1-08", subsystem: "Storage", part_name: "Autonomy Cartridge USB 3.0 Drive 32GB", qty: 2, pkg_spec: "USB 3.0 Key", interface_pinout: "USB-A Front Receptacle (AM1_CART)", notes: "One active cartridge + one spare swap unit" },
    { item_id: "AM1-09", subsystem: "CAN Interface", part_name: "Panel-Mount DB9 Female CAN Receptacle", qty: 1, pkg_spec: "DB9 Female", interface_pinout: "CiA 303-1: Pin 2 CAN_L, Pin 3 GND, Pin 7 CAN_H", notes: "Fits 31.0 x 12.5 mm front cutout at X=140.0, Z=28.0" },
    { item_id: "AM1-10", subsystem: "CAN Interface", part_name: "120 Ohm CAN Termination Resistor Pack", qty: 2, pkg_spec: "Axial 120 Ohm", interface_pinout: "CAN_H <-> CAN_L bus end", notes: "Enable only when AM-1 sits at physical bus end" },
    { item_id: "AM1-11", subsystem: "Front Panel UI", part_name: "16 mm IP67 Momentary Pushbutton", qty: 1, pkg_spec: "IP67 16 mm", interface_pinout: "GPIO5 (active-low to GND)", notes: "Fits 16.2 mm front cutout at X=28.0, Z=28.0" },
    { item_id: "AM1-12", subsystem: "Front Panel UI", part_name: "5 mm Diffused Status LEDs + Bezels", qty: 3, pkg_spec: "T-1 3/4 5 mm", interface_pinout: "GPIO17 POWER, GPIO27 LOG, GPIO22 CART", notes: "Fits 3x 5.2 mm cutouts at X=52, 64, 76, Z=28.0" },
    { item_id: "AM1-13", subsystem: "Front Panel UI", part_name: "Current-Limiting Resistors (470 Ohm)", qty: 5, pkg_spec: "1/4W 470 Ohm", interface_pinout: "Series on GPIO17/27/22 LED anodes", notes: "Limits GPIO current to ~3-5 mA at 3.3V" },
    { item_id: "AM1-14", subsystem: "Front Panel UI", part_name: "GPIO 6-Conductor Ribbon Harness", qty: 1, pkg_spec: "2.54 mm 6-Pin", interface_pinout: "Pin11/13/15/29 + GND", notes: "Keyed harness from compute header to front panel" },
    { item_id: "AM1-15", subsystem: "Network", part_name: "Rear Panel RJ45 Cat6 Coupler", qty: 1, pkg_spec: "Keystone RJ45", interface_pinout: "GbE RJ45 -> Rear Cutout (X=88.5, Z=19.0)", notes: "Local VLAN arm-robot UDP port 45000" },
    { item_id: "AM1-16", subsystem: "Aux Sensors", part_name: "Bilateral Foot IMU Pods (Pair)", qty: 1, pkg_spec: "IMU Pod Pair", interface_pinout: "BLE 5.0 GATT (100 Hz stream)", notes: "Optional gait phase / impact redundancy" },
    { item_id: "AM1-17", subsystem: "Aux Sensors", part_name: "Optical/Chest Heart-Rate Strap", qty: 1, pkg_spec: "BLE/ANT+ Strap", interface_pinout: "BLE HR Profile 0x180D", notes: "Optional effort telemetry; fallback HR=70 bpm" },
    { item_id: "AM1-18", subsystem: "Enclosure", part_name: "AM-1 Rev A Enclosure (Body + Lid)", qty: 1, pkg_spec: "200x150x60 mm", interface_pinout: "Body Z=[0,57], Lid Z=[57,60], Lip Z=[54,57]", notes: "PETG-CF or ABS (200 x 150 x 60 mm, 3 mm wall)" },
    { item_id: "AM1-19", subsystem: "Mechanical", part_name: "Fastener & Cart-Mount Hardware Kit", qty: 1, pkg_spec: "M2.5 / M3 / M5", interface_pinout: "4x M3 + 4x M2.5 + 2x M5 Cart Bolts", notes: "Floor slots at (45,45) & (155,45) clear compute by 11 mm" }
  ];

  return {
    GOLDEN_10_DATASET: GOLDEN_10_DATASET,
    UNIVERSAL_DOCK_SCENARIOS: UNIVERSAL_DOCK_SCENARIOS,
    UNIVERSAL_DOCK_PRESETS: UNIVERSAL_DOCK_PRESETS,
    CAN_UDP_SAMPLES: CAN_UDP_SAMPLES,
    CAD_ENVELOPE_SUMMARY: CAD_ENVELOPE_SUMMARY,
    BOM_ITEMS: BOM_ITEMS,
    buildVerifiedDemoSnapshot: buildVerifiedDemoSnapshot
  };
}));
