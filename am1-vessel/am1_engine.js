/* Zoe Swellmark AM-1 Autonomy Monitor - Deterministic Telemetry Replay & Binary Packet Decoder
 * Creative Intelligence | Non-clinical computational research instrumentation only.
 * advisory_only=True, clinical_action_authorized=False, cure_claim=False,
 * wet_lab_validation_required=True, sentience_claimed=False,
 * zoe_clone_claimed=False, l5_agi_qualified=False.
 */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AM1Engine = factory();
  }
}(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var CONSTITUTIONAL_INVARIANTS = Object.freeze({
    advisory_only: true,
    clinical_action_authorized: false,
    cure_claim: false,
    wet_lab_validation_required: true,
    sentience_claimed: false,
    zoe_clone_claimed: false,
    l5_agi_qualified: false,
    ok_without_it: true
  });

  function clamp01(x) {
    if (typeof x !== "number" || !Number.isFinite(x)) {
      return 0.0;
    }
    if (x < 0.0) {
      return 0.0;
    }
    if (x > 1.0) {
      return 1.0;
    }
    return x;
  }

  function classifyOutcomeTier(score) {
    var s = clamp01(score);
    if (s >= 0.85) {
      return "High Mastery";
    }
    if (s >= 0.70) {
      return "Good";
    }
    if (s >= 0.50) {
      return "Acceptable";
    }
    return "Assist Focus";
  }

  function computeTransferComparison(assistedVal, unassistedVal) {
    var assistedScore = clamp01(typeof assistedVal === "number" ? assistedVal : 0.0);
    var unassistedScore = clamp01(typeof unassistedVal === "number" ? unassistedVal : 0.0);
    var transferDelta = assistedScore - unassistedScore;
    var retentionRatio = assistedScore > 1e-9 ? clamp01(unassistedScore / assistedScore) : 0.0;
    return {
      assisted_score: assistedScore,
      unassisted_score: unassistedScore,
      transfer_delta: transferDelta,
      retention_ratio: retentionRatio
    };
  }

  function parseHexBytes(hexInput) {
    if (typeof hexInput !== "string") {
      return { ok: false, error: "Input must be a hex string" };
    }
    var cleaned = hexInput.replace(/0x/gi, " ").replace(/[^0-9a-fA-F]/g, "");
    if (cleaned.length === 0 || (cleaned.length % 2) !== 0) {
      return { ok: false, error: "Hex payload must have an even non-zero number of hex characters" };
    }
    var bytes = new Uint8Array(cleaned.length / 2);
    for (var i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(cleaned.substr(i * 2, 2), 16);
    }
    return { ok: true, bytes: bytes };
  }

  function decodeCanPayload(canId, dlc, dataBytes) {
    var dv = new DataView(dataBytes.buffer, dataBytes.byteOffset, dataBytes.byteLength);
    var fields = {};
    var summary = "";
    if (canId === 0x100) {
      if (dataBytes.length < 4) {
        return { ok: false, error: "0x100 requires at least 4 data bytes" };
      }
      var angleDeg = dv.getInt16(0, true) / 100.0;
      var velDps = dv.getInt16(2, true) / 100.0;
      fields = {
        frame_name: "KNEE_KINEMATICS",
        angle_deg: angleDeg,
        vel_dps: velDps
      };
      summary = "Knee angle " + angleDeg.toFixed(2) + " deg, angular velocity " + velDps.toFixed(2) + " deg/s";
    } else if (canId === 0x101) {
      if (dataBytes.length < 4) {
        return { ok: false, error: "0x101 requires at least 4 data bytes" };
      }
      var torqueNm = dv.getInt16(0, true) / 100.0;
      var currentMa = dv.getInt16(2, true);
      fields = {
        frame_name: "MOTOR_TORQUE_CURRENT",
        torque_nm: torqueNm,
        current_ma: currentMa
      };
      summary = "Assist torque " + torqueNm.toFixed(2) + " Nm, motor current " + currentMa + " mA";
    } else if (canId === 0x102) {
      if (dataBytes.length < 3) {
        return { ok: false, error: "0x102 requires at least 3 data bytes" };
      }
      var phase = dv.getUint16(0, true) / 10000.0;
      var footContact = dataBytes[2];
      fields = {
        frame_name: "GAIT_PHASE_CONTACT",
        gait_phase_0_1: phase,
        foot_contact: footContact
      };
      summary = "Gait phase " + phase.toFixed(4) + ", foot contact=" + footContact;
    } else if (canId === 0x103) {
      if (dataBytes.length < 3) {
        return { ok: false, error: "0x103 requires at least 3 data bytes" };
      }
      fields = {
        frame_name: "ASSIST_MODE_GAIN",
        assist_mode: dataBytes[0],
        pattern_id: dataBytes[1],
        gain_pct: dataBytes[2]
      };
      summary = "Assist mode=" + dataBytes[0] + ", pattern=" + dataBytes[1] + ", gain=" + dataBytes[2] + "%";
    } else if (canId === 0x10F) {
      if (dataBytes.length < 4) {
        return { ok: false, error: "0x10F requires at least 4 data bytes" };
      }
      var exoClockMs = dv.getUint32(0, true);
      fields = {
        frame_name: "EXO_CLOCK_SYNC",
        exo_clock_ms: exoClockMs
      };
      summary = "Exoskeleton clock " + exoClockMs + " ms";
    } else if (canId === 0x1FF) {
      if (dataBytes.length < 3) {
        return { ok: false, error: "0x1FF requires at least 3 data bytes" };
      }
      var statusFlags = dataBytes[0];
      var seq = dv.getUint16(1, true);
      var statusOk = (statusFlags & 0x01) !== 0 && (statusFlags & 0x02) === 0;
      fields = {
        frame_name: "STATUS_HEARTBEAT",
        status_flags: statusFlags,
        status_ok: statusOk,
        instability_fault: (statusFlags & 0x02) !== 0,
        seq: seq
      };
      summary = "Status=0x" + statusFlags.toString(16).padStart(2, "0") + " (" + (statusOk ? "OK" : "FAULT/INSTABILITY") + "), seq=" + seq;
    } else {
      return { ok: false, error: "Unsupported CAN ID 0x" + canId.toString(16).toUpperCase() + " (expected 0x100..0x1FF)" };
    }
    return {
      ok: true,
      can_id_hex: "0x" + canId.toString(16).toUpperCase().padStart(3, "0"),
      dlc: dlc,
      fields: fields,
      summary: summary
    };
  }

  function decodeCanPacket(rawText) {
    if (typeof rawText !== "string" || !rawText.trim()) {
      return { ok: false, error: "Enter a 16-byte Am1CanFrameRecord hex string or '<CAN_ID> <8B hex>'" };
    }
    var trimmed = rawText.trim();
    var idPrefixMatch = trimmed.match(/^(?:0x)?(1[0-9a-fA-F]{2})\s*[:,\s]\s*(.+)$/);
    if (idPrefixMatch) {
      var parsedId = parseInt(idPrefixMatch[1], 16);
      var parsedPayload = parseHexBytes(idPrefixMatch[2]);
      if (!parsedPayload.ok) {
        return parsedPayload;
      }
      var payloadBytes = new Uint8Array(8);
      var copyLen = Math.min(8, parsedPayload.bytes.length);
      payloadBytes.set(parsedPayload.bytes.subarray(0, copyLen));
      var decodedShort = decodeCanPayload(parsedId, copyLen, payloadBytes);
      if (!decodedShort.ok) {
        return decodedShort;
      }
      decodedShort.format = "CAN ID + Data Bytes";
      return decodedShort;
    }

    var parsedRecord = parseHexBytes(trimmed);
    if (!parsedRecord.ok) {
      return parsedRecord;
    }
    var bytes = parsedRecord.bytes;
    if (bytes.length === 16) {
      var dv = new DataView(bytes.buffer, bytes.byteOffset, 16);
      var timestampMs = dv.getUint32(0, true);
      var canId = dv.getUint16(4, true);
      var dlc = bytes[6];
      var flags = bytes[7];
      var dataSlice = bytes.subarray(8, 16);
      var decodedRec = decodeCanPayload(canId, dlc, dataSlice);
      if (!decodedRec.ok) {
        return decodedRec;
      }
      decodedRec.format = "16B Am1CanFrameRecord";
      decodedRec.timestamp_ms = timestampMs;
      decodedRec.flags = flags;
      decodedRec.fault_flag = (flags & 0x01) !== 0;
      return decodedRec;
    }
    return {
      ok: false,
      error: "Expected 16 bytes (32 hex chars) for Am1CanFrameRecord or '0x100 <hex bytes>', got " + bytes.length + " bytes"
    };
  }

  function decodeUdpPacket(rawText) {
    var parsed = parseHexBytes(rawText);
    if (!parsed.ok) {
      return parsed;
    }
    var bytes = parsed.bytes;
    if (bytes.length !== 48 && bytes.length !== 32) {
      return {
        ok: false,
        error: "Expected 48B RobotStreamPacket or 32B RobotEventPacket, got " + bytes.length + " bytes"
      };
    }
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    var version = bytes[0];
    var packetType = bytes[1];
    var seq = dv.getUint16(2, true);
    var timestampMs = dv.getUint32(4, true);

    if (bytes.length === 48 && packetType === 0) {
      var streamFields = {
        version: version,
        packet_type: packetType,
        seq: seq,
        timestamp_ms: timestampMs,
        ee_x_m: Number(dv.getFloat32(8, true).toFixed(4)),
        ee_y_m: Number(dv.getFloat32(12, true).toFixed(4)),
        ee_z_m: Number(dv.getFloat32(16, true).toFixed(4)),
        vx_mps: Number(dv.getFloat32(20, true).toFixed(4)),
        vy_mps: Number(dv.getFloat32(24, true).toFixed(4)),
        vz_mps: Number(dv.getFloat32(28, true).toFixed(4)),
        assist_fraction: Number(dv.getFloat32(32, true).toFixed(4)),
        force_n: Number(dv.getFloat32(36, true).toFixed(3)),
        target_dist_m: Number(dv.getFloat32(40, true).toFixed(4)),
        jerk_metric: Number(dv.getFloat32(44, true).toFixed(4))
      };
      return {
        ok: true,
        format: "48B RobotStreamPacket (type=0)",
        fields: streamFields,
        summary: "v" + version + " seq=" + seq + " t=" + timestampMs + "ms EE=(" +
          streamFields.ee_x_m.toFixed(3) + ", " + streamFields.ee_y_m.toFixed(3) + ", " + streamFields.ee_z_m.toFixed(3) + ")m assist=" +
          (streamFields.assist_fraction * 100).toFixed(1) + "%"
      };
    }

    if (bytes.length === 32 && packetType === 1) {
      var episodeId = dv.getUint32(8, true);
      var eventCode = bytes[12];
      var targetReached = bytes[13] !== 0;
      var flags = dv.getUint16(14, true);
      var durationS = Number(dv.getFloat32(16, true).toFixed(3));
      var pathLengthRatio = Number(dv.getFloat32(20, true).toFixed(3));
      var assistFrac = Number(dv.getFloat32(24, true).toFixed(3));
      var accuracyErrCm = Number(dv.getFloat32(28, true).toFixed(3));
      var outcomeTier = !targetReached
        ? "Needs Review"
        : (accuracyErrCm <= 2.5 && assistFrac <= 0.30 ? "High Mastery" : (accuracyErrCm <= 4.5 ? "Good" : "Acceptable"));
      return {
        ok: true,
        format: "32B RobotEventPacket (type=1)",
        fields: {
          version: version,
          packet_type: packetType,
          seq: seq,
          timestamp_ms: timestampMs,
          episode_id: episodeId,
          event_code: eventCode,
          target_reached: targetReached,
          flags: flags,
          duration_s: durationS,
          path_length_ratio: pathLengthRatio,
          assist_fraction: assistFrac,
          accuracy_err_cm: accuracyErrCm,
          outcome_tier: outcomeTier
        },
        summary: "Episode #" + episodeId + " reached=" + targetReached + " dur=" + durationS.toFixed(2) +
          "s err=" + accuracyErrCm.toFixed(2) + "cm -> Outcome Tier: " + outcomeTier
      };
    }

    return {
      ok: false,
      error: "Byte length (" + bytes.length + ") and packet_type (" + packetType + ") mismatch (48B requires type=0, 32B requires type=1)"
    };
  }

  return {
    CONSTITUTIONAL_INVARIANTS: CONSTITUTIONAL_INVARIANTS,
    clamp01: clamp01,
    classifyOutcomeTier: classifyOutcomeTier,
    computeTransferComparison: computeTransferComparison,
    decodeCanPacket: decodeCanPacket,
    decodeUdpPacket: decodeUdpPacket
  };
}));
