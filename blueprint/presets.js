(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.ZoeBlueprintPresets = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var SESSION_PRESETS = Object.freeze([
    {
      id: "preset-knee-184",
      label: "184-Step Knee Exo (64% / 21%)",
      note: "Verified early-phase post-stroke gait block with all sensors active.",
      summary: {
        domain: "knee_exo",
        phase: "early",
        n_events: 184,
        acceptable_share: 0.88,
        good_share: 0.64,
        mastery_share: 0.21,
        mastery_index: 0.68,
        prev_good_share: 0.50,
        missing_channels: []
      }
    },
    {
      id: "preset-early-missing-hr",
      label: "Early Recovery + Missing HR",
      note: "Lower baseline coverage with heart-rate telemetry unavailable.",
      summary: {
        domain: "gait",
        phase: "early",
        n_events: 96,
        acceptable_share: 0.56,
        good_share: 0.34,
        mastery_share: 0.11,
        mastery_index: 0.44,
        prev_good_share: 0.42,
        missing_channels: ["HR"]
      }
    },
    {
      id: "preset-late-mastery",
      label: "Late Mastery Push",
      note: "High-autonomy upper-limb block ready for therapist progression review.",
      summary: {
        domain: "arm_robot",
        phase: "late",
        n_events: 140,
        acceptable_share: 0.96,
        good_share: 0.84,
        mastery_share: 0.48,
        mastery_index: 0.83,
        prev_good_share: 0.78,
        missing_channels: []
      }
    },
    {
      id: "preset-zero-events",
      label: "Zero Events / Sensor Check",
      note: "Initial cart state before calibrated episodes are logged.",
      summary: {
        domain: "ankle_exo",
        phase: "early",
        n_events: 0,
        acceptable_share: 0.0,
        good_share: 0.0,
        mastery_share: 0.0,
        mastery_index: 0.0,
        prev_good_share: null,
        missing_channels: ["IMU", "CAN"]
      }
    }
  ]);

  var AUDIENCE_INTROS = Object.freeze({
    participant: {
      id: "participant",
      roleLabel: "Participant-Facing Introduction",
      headline: "Plain-language movement notes built around your comfort and agency",
      body:
        "Hi, I am Zoe, a software instrument that helps turn movement sensor readings into plain-language session notes for you and your therapist. I can report what the sensors observed during your steps or reaches, while only you know how the effort, comfort, and fatigue actually felt. Together, you and your clinician decide what felt right and what to try next.",
      boundary: "Zoe never guesses how your body feels and never changes your device settings automatically."
    },
    therapist: {
      id: "therapist",
      roleLabel: "Therapist-Facing Introduction",
      headline: "Advisory quality tier summaries with explicit sensor-dropout transparency",
      body:
        "Zoe is an advisory-only computational summary layer that maps episode telemetry onto calibrated quality tiers (Acceptable, Good, and High Mastery) and a longitudinal Mastery Index. When heart-rate, IMU, or CAN streams drop out, Zoe flags the gap explicitly instead of guessing so you can weigh clinical observation alongside the numbers. Every therapy progression, assist setting, and safety call remains strictly yours.",
      boundary: "Advisory clinical decision support only (clinical_action_authorized=false)."
    },
    engineer: {
      id: "engineer",
      roleLabel: "Engineer / Clinical-Tech Introduction",
      headline: "Deterministic 3-layer edge-to-retro pipeline with zero cloud dependencies",
      body:
        "Zoe implements a deterministic three-layer pipeline: Zoe Box segments CAN/serial/BLE streams into offline static cartridge schemas (.P, .PBIN, .LOG, SUMMARY.txt, .P8, and JSON); Zoe Kernel runs bit-exact scoring from iPhone to Commodore 64 (full calibration kernels available under Commercial License); and Zoe Studio / Zoe 64 renders linter-checked reflections. All telemetry channels fail safely with explicit partial-data notices and zero cloud dependencies.",
      boundary: "Strict CSP self-only execution, integer half-up parity, and offline cartridge persistence."
    }
  });

  var LINTER_SAMPLES = Object.freeze({
    clean:
      "I observed 184 calibrated steps today: 64% landed in the Good zone and 21% reached High Mastery. Advisory summary only; let's review together how the effort and comfort felt.",
    violation:
      "You must accept mandatory escalation because Zoe is sentient, FDA approved, and cures stroke " +
      String.fromCharCode(0x2014) +
      " guaranteed recovery."
  });

  return {
    SESSION_PRESETS: SESSION_PRESETS,
    AUDIENCE_INTROS: AUDIENCE_INTROS,
    LINTER_SAMPLES: LINTER_SAMPLES
  };
});
