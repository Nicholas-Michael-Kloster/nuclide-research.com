/* Zoe Swellmark Universal Autonomy Kernel - Deterministic Replay, .P8 Header & .LOG Validator
 * Creative Intelligence | Read-Only Browser Scope Edition (zero proprietary kernel loops)
 *
 * Constitutional Guardrails:
 *   advisory_only = true
 *   clinical_action_authorized = false
 *   cure_claim = false
 *   wet_lab_validation_required = true
 *   sentience_claimed = false
 *   zoe_clone_claimed = false
 *   l5_agi_qualified = false
 */
(function (root, factory) {
  "use strict";
  var exported = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  }
  if (typeof globalThis !== "undefined") {
    globalThis.ZoeAutonomyKernel = exported;
  }
  if (root && typeof root === "object") {
    root.ZoeAutonomyKernel = exported;
  }
})(typeof window !== "undefined" ? window : this, function () {
  "use strict";

  var CONSTITUTIONAL_FLAGS = Object.freeze({
    advisory_only: true,
    clinical_action_authorized: false,
    cure_claim: false,
    wet_lab_validation_required: true,
    sentience_claimed: false,
    zoe_clone_claimed: false,
    l5_agi_qualified: false
  });

  var MAX_P8_N = 1048576;
  var MAX_COMPACT_N = 65535;
  var P8AF_COLLISION_N = 14416;

  var FORBIDDEN_PII_KEYS = new Set([
    "NAME",
    "FIRST_NAME",
    "LAST_NAME",
    "FULL_NAME",
    "MRN",
    "DOB",
    "SSN",
    "EMAIL",
    "PHONE",
    "ADDRESS",
    "PATIENT_NAME"
  ]);

  var LOG_KEYS = ["PAT", "SES", "TYPE", "N", "M", "G", "VG", "K"];
  var ID_RE = /^[A-Za-z0-9_.-]{1,64}$/;
  var SSN_LIKE_RE = /[0-9]{3}-[0-9]{2}-[0-9]{4}/;
  var MRN_PREFIX_RE = /^mrn/i;
  var UINT_RE = /^(0|[1-9][0-9]*)$/;
  var FRAC_RE = /^(0(\.[0-9]{1,6})?|1(\.0{1,6})?)$/;
  var FLOAT_TOKEN_RE = /^[+-]?([0-9]+(\.[0-9]+)?|\.[0-9]+)$/;

  function validateUnitFloat(val, label) {
    if (typeof val !== "number" || !Number.isFinite(val) || val < 0.0 || val > 1.0) {
      throw new Error(label + " must be a finite number within [0.0, 1.0]");
    }
    return val === 0 ? 0.0 : val;
  }

  function validateU8(val, label) {
    if (typeof val !== "number" || !Number.isInteger(val) || val < 0 || val > 255) {
      throw new Error(label + " must be an integer in [0, 255]");
    }
    return val;
  }

  function toUint8Array(buf, label) {
    if (buf instanceof Uint8Array) return buf;
    if (buf instanceof ArrayBuffer) return new Uint8Array(buf);
    if (Array.isArray(buf)) {
      var out = new Uint8Array(buf.length);
      for (var i = 0; i < buf.length; i += 1) {
        out[i] = validateU8(buf[i], label + "[" + i + "]");
      }
      return out;
    }
    throw new Error(label + " must be a Uint8Array, ArrayBuffer, or byte array");
  }

  function quantize_u8(p) {
    var fval = validateUnitFloat(p, "p");
    var q = Math.floor(fval * 255.0 + 0.5);
    return Math.max(0, Math.min(255, q));
  }

  function encode_p8_af(payload) {
    var raw = toUint8Array(payload, "payload");
    var n = raw.length;
    if (n > MAX_P8_N) {
      throw new Error("payload length " + n + " exceeds max " + MAX_P8_N);
    }
    var out = new Uint8Array(16 + n);
    out[0] = 0x50;
    out[1] = 0x38;
    out[2] = 0x41;
    out[3] = 0x46;
    out[4] = 1;
    out[5] = 0;
    out[6] = 0;
    out[7] = 0;
    out[8] = n & 0xff;
    out[9] = (n >>> 8) & 0xff;
    out[10] = (n >>> 16) & 0xff;
    out[11] = (n >>> 24) & 0xff;
    out[12] = 0;
    out[13] = 0;
    out[14] = 0;
    out[15] = 0;
    out.set(raw, 16);
    return out;
  }

  function encode_p8_compact(payload) {
    var raw = toUint8Array(payload, "payload");
    var n = raw.length;
    if (n > MAX_P8_N) {
      throw new Error("payload length " + n + " exceeds max " + MAX_P8_N);
    }
    if (n > MAX_COMPACT_N || (n === P8AF_COLLISION_N && n >= 2 && raw[0] === 65 && raw[1] === 70)) {
      return encode_p8_af(raw);
    }
    var out = new Uint8Array(2 + n);
    out[0] = n & 0xff;
    out[1] = (n >>> 8) & 0xff;
    out.set(raw, 2);
    return out;
  }

  function decode_p8(buf) {
    var bytes = toUint8Array(buf, "buf");
    var totalLen = bytes.length;
    if (
      totalLen >= 16 &&
      bytes[0] === 0x50 &&
      bytes[1] === 0x38 &&
      bytes[2] === 0x41 &&
      bytes[3] === 0x46
    ) {
      var version = bytes[4] | (bytes[5] << 8);
      var flags = bytes[6] | (bytes[7] << 8);
      var n = (bytes[8] | (bytes[9] << 8) | (bytes[10] << 16) | (bytes[11] << 24)) >>> 0;
      var reserved = (bytes[12] | (bytes[13] << 8) | (bytes[14] << 16) | (bytes[15] << 24)) >>> 0;
      if (version !== 1) throw new Error("Unsupported P8AF version: " + version);
      if (flags !== 0) throw new Error("Unsupported P8AF flags: " + flags);
      if (reserved !== 0) throw new Error("Non-zero P8AF reserved field: " + reserved);
      if (n > MAX_P8_N) throw new Error("P8AF payload length " + n + " exceeds max " + MAX_P8_N);
      if (totalLen !== 16 + n) throw new Error("P8AF length mismatch: expected " + (16 + n) + ", got " + totalLen);
      return {
        header_type: "P8AF",
        payload: bytes.subarray(16)
      };
    }

    if (totalLen < 2) throw new Error("Buffer too short for COMPACT2 header");
    var compactN = bytes[0] | (bytes[1] << 8);
    if (totalLen !== 2 + compactN) {
      throw new Error("COMPACT2 length mismatch: expected " + (2 + compactN) + ", got " + totalLen);
    }
    return {
      header_type: "COMPACT2",
      payload: bytes.subarray(2)
    };
  }

  function summarize_p8(buf) {
    var decoded = decode_p8(buf);
    var payload = decoded.payload;
    var n = payload.length;
    if (n === 0) {
      return {
        format: "P8",
        header_type: decoded.header_type,
        n: 0,
        sum_bytes: 0,
        mean_score: 0.0,
        tier_counts: [0, 0, 0],
        tier_fractions: [0.0, 0.0, 0.0],
        mastery_index: 0.0,
        tier_bars: [
          { label: "Acceptable", pct: 0 },
          { label: "Good", pct: 0 },
          { label: "High Mastery", pct: 0 }
        ]
      };
    }

    var sumBytes = 0;
    var cAcc = 0;
    var cGood = 0;
    var cHigh = 0;
    for (var i = 0; i < n; i += 1) {
      var b = payload[i];
      sumBytes += b;
      if (b > 128) cAcc += 1;
      if (b > 179) cGood += 1;
      if (b > 217) cHigh += 1;
    }
    var accF = cAcc / n;
    var goodF = cGood / n;
    var highF = cHigh / n;
    var meanScore = sumBytes / (255.0 * n);
    var masteryIdx = 0.45 * accF + 0.35 * goodF + 0.20 * highF;

    return {
      format: "P8",
      header_type: decoded.header_type,
      n: n,
      sum_bytes: sumBytes,
      mean_score: meanScore,
      tier_counts: [cAcc, cGood, cHigh],
      tier_fractions: [accF, goodF, highF],
      mastery_index: masteryIdx,
      tier_bars: [
        { label: "Acceptable", pct: Math.round(accF * 100) },
        { label: "Good", pct: Math.round(goodF * 100) },
        { label: "High Mastery", pct: Math.round(highF * 100) }
      ]
    };
  }

  function summarize_float_vector(pValues) {
    if (!Array.isArray(pValues)) {
      throw new Error("pValues must be an array of finite numbers in [0.0, 1.0]");
    }
    var n = pValues.length;
    if (n === 0) {
      return {
        format: "FLOAT",
        n: 0,
        mean_score: 0.0,
        tier_counts: [0, 0, 0],
        tier_fractions: [0.0, 0.0, 0.0],
        mastery_index: 0.0
      };
    }
    var sum = 0.0;
    var cAcc = 0;
    var cGood = 0;
    var cHigh = 0;
    for (var i = 0; i < n; i += 1) {
      var v = validateUnitFloat(pValues[i], "pValues[" + i + "]");
      sum += v;
      if (v > 0.50) cAcc += 1;
      if (v > 0.70) cGood += 1;
      if (v > 0.85) cHigh += 1;
    }
    var accF = cAcc / n;
    var goodF = cGood / n;
    var highF = cHigh / n;
    return {
      format: "FLOAT",
      n: n,
      mean_score: sum / n,
      tier_counts: [cAcc, cGood, cHigh],
      tier_fractions: [accF, goodF, highF],
      mastery_index: 0.45 * accF + 0.35 * goodF + 0.20 * highF
    };
  }

  function validate_log_id(value, label) {
    var name = label || "ID";
    if (typeof value !== "string") throw new Error(name + " must be a string");
    if (!ID_RE.test(value)) throw new Error("Invalid " + name + " format");
    if (value === "." || value === "..") throw new Error(name + " cannot be '.' or '..'");
    if (SSN_LIKE_RE.test(value)) throw new Error(name + " rejected by PII firewall (SSN-like pattern)");
    if (MRN_PREFIX_RE.test(value)) throw new Error(name + " rejected by PII firewall (MRN prefix)");
    return value;
  }

  function parse_log_line(line) {
    if (typeof line !== "string" || line.length === 0) {
      throw new Error("Empty or non-string .LOG line");
    }
    for (var i = 0; i < line.length; i += 1) {
      var code = line.charCodeAt(i);
      if (code < 32 || code > 126) throw new Error("Control or non-ASCII character in .LOG line");
    }
    if (line.trim() !== line) throw new Error("Leading or trailing whitespace in .LOG line");

    var parts = line.split(";");
    if (parts.length !== 8) throw new Error("Expected 8 fields, got " + parts.length);

    var parsed = {};
    for (var idx = 0; idx < 8; idx += 1) {
      var part = parts[idx];
      var eq = part.indexOf("=");
      if (eq === -1) throw new Error("Missing '=' in field: " + part);
      var key = part.slice(0, eq);
      var val = part.slice(eq + 1);
      if (FORBIDDEN_PII_KEYS.has(key.toUpperCase())) {
        throw new Error("Forbidden PII field key: " + key);
      }
      var expectedKey = LOG_KEYS[idx];
      if (key !== expectedKey) throw new Error("Expected key " + expectedKey + ", got " + key);
      if (key === "PAT" || key === "SES" || key === "TYPE") {
        parsed[key] = validate_log_id(val, key);
      } else if (key === "N") {
        if (!UINT_RE.test(val)) throw new Error("Invalid N integer: " + val);
        var nVal = Number(val);
        if (!Number.isSafeInteger(nVal) || nVal < 0 || nVal > MAX_P8_N) throw new Error("N out of range: " + val);
        parsed.N = nVal;
      } else {
        if (!FRAC_RE.test(val)) throw new Error("Invalid fraction for " + key + ": " + val);
        var fVal = Number(val);
        if (!Number.isFinite(fVal) || fVal < 0.0 || fVal > 1.0) throw new Error("Fraction out of range for " + key + ": " + val);
        parsed[key] = fVal === 0 ? 0.0 : fVal;
      }
    }

    if (parsed.N === 0) {
      if (parsed.M !== 0.0 || parsed.G !== 0.0 || parsed.VG !== 0.0 || parsed.K !== 0.0) {
        throw new Error("When N == 0, M, G, VG, and K must all equal 0.0");
      }
    }
    return parsed;
  }

  function format2dp(val, label) {
    var fval = validateUnitFloat(val, label);
    var pct = Math.floor(fval * 100.0 + 0.5);
    pct = Math.max(0, Math.min(100, pct));
    var whole = Math.floor(pct / 100);
    var rem = pct % 100;
    return whole + "." + (rem < 10 ? "0" + rem : String(rem));
  }

  function format_log_line(pat, ses, sessionType, summaryResult) {
    var vPat = validate_log_id(pat, "PAT");
    var vSes = validate_log_id(ses, "SES");
    var vType = validate_log_id(sessionType, "TYPE");
    if (!summaryResult || typeof summaryResult !== "object") {
      throw new Error("summaryResult must be an object");
    }
    var n = summaryResult.n;
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > MAX_P8_N) {
      throw new Error("Invalid n in summaryResult");
    }
    if (!Array.isArray(summaryResult.tier_fractions) || summaryResult.tier_fractions.length < 3) {
      throw new Error("summaryResult.tier_fractions must have at least 3 elements");
    }
    return (
      "PAT=" + vPat +
      ";SES=" + vSes +
      ";TYPE=" + vType +
      ";N=" + n +
      ";M=" + format2dp(summaryResult.mean_score, "mean_score") +
      ";G=" + format2dp(summaryResult.tier_fractions[1], "tier_fractions[1]") +
      ";VG=" + format2dp(summaryResult.tier_fractions[2], "tier_fractions[2]") +
      ";K=" + format2dp(summaryResult.mastery_index, "mastery_index")
    );
  }

  function parseFloatCsv(csvText, allowEmpty) {
    if (csvText === "") {
      if (allowEmpty) return [];
      throw new Error("Empty CSV is not allowed here");
    }
    var tokens = csvText.split(",");
    var out = new Array(tokens.length);
    for (var i = 0; i < tokens.length; i += 1) {
      var tok = tokens[i];
      if (!FLOAT_TOKEN_RE.test(tok)) throw new Error("Invalid ASCII decimal float token: " + tok);
      var val = Number(tok);
      if (!Number.isFinite(val) || val < 0.0 || val > 1.0) {
        throw new Error("Float token out of [0.0, 1.0]: " + tok);
      }
      out[i] = val === 0 ? 0.0 : val;
    }
    return out;
  }

  return {
    CONSTITUTIONAL_FLAGS: CONSTITUTIONAL_FLAGS,
    quantize_u8: quantize_u8,
    encode_p8_compact: encode_p8_compact,
    encode_p8_af: encode_p8_af,
    decode_p8: decode_p8,
    summarize_p8: summarize_p8,
    summarize_float_vector: summarize_float_vector,
    parse_log_line: parse_log_line,
    format_log_line: format_log_line,
    validate_log_id: validate_log_id,
    _parseFloatCsv: parseFloatCsv
  };
});
