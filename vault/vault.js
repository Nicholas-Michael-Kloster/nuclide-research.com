(function () {
  "use strict";

  var MAX_FILE_BYTES = 26214400; // 25 MiB safe browser memory cap
  var MIN_PASSPHRASE_CHARS = 12;
  var DEFAULT_ITERATIONS = 600000;
  var MAX_ITERATIONS = 10000000;
  var PREVIEW_TEXT_LIMIT = 65536;

  var SEAL_REQUIRED_KEYS = ["ciphertext_b64", "header"];
  var HEADER_REQUIRED_KEYS = [
    "cipher",
    "contract",
    "filename",
    "iterations",
    "kdf",
    "mime",
    "nonce_b64",
    "payload_bytes",
    "salt_b64",
    "sealed_at"
  ];

  var state = {
    sealMode: "note",
    sealFileBytes: null,
    sealFileName: "",
    sealFileMime: "application/octet-stream",
    sealEnvelopeUrl: null,
    sealReceiptUrl: null,
    unsealFileBytes: null,
    unsealFileName: "",
    unsealOutputUrl: null,
    verifySealRawBytes: null,
    verifySealFileName: "",
    verifyReceiptRawBytes: null,
    verifyReceiptFileName: ""
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function isPlainObject(val) {
    return val !== null && typeof val === "object" && !Array.isArray(val);
  }

  function asciiCompare(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }

  function canonicalJsonStringify(val) {
    if (val === null || typeof val !== "object") {
      return JSON.stringify(val);
    }
    if (Array.isArray(val)) {
      return "[" + val.map(canonicalJsonStringify).join(",") + "]";
    }
    var keys = Object.keys(val).sort(asciiCompare);
    var parts = [];
    for (var i = 0; i < keys.length; i += 1) {
      var k = keys[i];
      if (val[k] !== undefined) {
        parts.push(JSON.stringify(k) + ":" + canonicalJsonStringify(val[k]));
      }
    }
    return "{" + parts.join(",") + "}";
  }

  function utf8Encode(str) {
    return new TextEncoder().encode(str);
  }

  function bytesToHex(bytes) {
    var parts = new Array(bytes.length);
    for (var i = 0; i < bytes.length; i += 1) {
      var h = bytes[i].toString(16);
      parts[i] = h.length < 2 ? "0" + h : h;
    }
    return parts.join("");
  }

  function bytesToBase64(bytes) {
    var chunks = [];
    var chunkSize = 0x8000;
    for (var i = 0; i < bytes.length; i += chunkSize) {
      var sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
      chunks.push(String.fromCharCode.apply(null, sub));
    }
    return btoa(chunks.join(""));
  }

  function base64ToBytesStrict(s) {
    if (typeof s !== "string" || s.length === 0 || s.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(s)) {
      return null;
    }
    var bin;
    try {
      bin = atob(s);
    } catch (_err) {
      return null;
    }
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i);
    }
    if (bytesToBase64(out) !== s) {
      return null;
    }
    return out;
  }

  function validateSafeBasename(name) {
    if (typeof name !== "string" || name.length === 0 || name.length > 255) {
      return false;
    }
    if (name === "." || name === "..") {
      return false;
    }
    for (var i = 0; i < name.length; i += 1) {
      var code = name.charCodeAt(i);
      if (code < 32 || code === 127 || name[i] === "/" || name[i] === "\\") {
        return false;
      }
    }
    return true;
  }

  function deriveSafeBasename(rawName, fallbackName) {
    var base = String(rawName || "").split(/[/\\]/).pop() || "";
    var cleaned = "";
    for (var i = 0; i < base.length; i += 1) {
      var code = base.charCodeAt(i);
      if (code >= 32 && code !== 127) {
        cleaned += base[i];
      }
    }
    cleaned = cleaned.trim();
    if (!validateSafeBasename(cleaned)) {
      return fallbackName;
    }
    return cleaned;
  }

  function validateMime(mime) {
    if (typeof mime !== "string" || mime.length < 1 || mime.length > 255) {
      return false;
    }
    for (var i = 0; i < mime.length; i += 1) {
      var code = mime.charCodeAt(i);
      if (code < 32 || code === 127) {
        return false;
      }
    }
    return true;
  }

  function validateSealedAtUtc(s) {
    if (typeof s !== "string") {
      return false;
    }
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?Z$/.exec(s);
    if (!m) {
      return false;
    }
    var year = Number(m[1]);
    var month = Number(m[2]);
    var day = Number(m[3]);
    var hour = Number(m[4]);
    var minute = Number(m[5]);
    var second = Number(m[6]);
    if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
      return false;
    }
    var dt = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
    return (
      !Number.isNaN(dt.getTime()) &&
      dt.getUTCFullYear() === year &&
      dt.getUTCMonth() === month - 1 &&
      dt.getUTCDate() === day &&
      dt.getUTCHours() === hour &&
      dt.getUTCMinutes() === minute &&
      dt.getUTCSeconds() === second
    );
  }

  function exactKeysMatch(obj, expectedSortedKeys) {
    var keys = Object.keys(obj).sort(asciiCompare);
    if (keys.length !== expectedSortedKeys.length) {
      return false;
    }
    for (var i = 0; i < keys.length; i += 1) {
      if (keys[i] !== expectedSortedKeys[i]) {
        return false;
      }
    }
    return true;
  }

  function validateSealPolicy(envelope) {
    var errors = [];
    if (!isPlainObject(envelope)) {
      return { ok: false, errors: ["Top-level envelope must be a JSON object."] };
    }
    if (!exactKeysMatch(envelope, SEAL_REQUIRED_KEYS)) {
      errors.push("Top-level envelope must contain exact keys: header, ciphertext_b64.");
    }
    var h = envelope.header;
    if (!isPlainObject(h)) {
      errors.push("header must be a JSON object.");
      return { ok: false, errors: errors };
    }
    if (!exactKeysMatch(h, HEADER_REQUIRED_KEYS)) {
      errors.push("header must contain exact nuclide-seal/v1 fields.");
    }
    if (h.contract !== "nuclide-seal/v1") {
      errors.push("Policy downgrade rejected: contract must be nuclide-seal/v1.");
    }
    if (h.kdf !== "PBKDF2-HMAC-SHA-384") {
      errors.push("Policy downgrade rejected: kdf must be PBKDF2-HMAC-SHA-384.");
    }
    if (h.cipher !== "AES-256-GCM") {
      errors.push("Policy downgrade rejected: cipher must be AES-256-GCM.");
    }
    if (typeof h.iterations !== "number" || !Number.isInteger(h.iterations) || h.iterations < DEFAULT_ITERATIONS || h.iterations > MAX_ITERATIONS) {
      errors.push("Policy downgrade rejected: iterations must be an integer between 600000 and 10000000.");
    }
    if (typeof h.payload_bytes !== "number" || !Number.isInteger(h.payload_bytes) || h.payload_bytes < 0) {
      errors.push("Policy violation: payload_bytes must be a non-negative integer.");
    }
    if (!validateSafeBasename(h.filename)) {
      errors.push("Path traversal rejected: header.filename must be a safe basename without path separators or control chars.");
    }
    if (!validateMime(h.mime)) {
      errors.push("Policy violation: header.mime must be 1..255 chars without control characters.");
    }
    if (!validateSealedAtUtc(h.sealed_at)) {
      errors.push("Policy violation: header.sealed_at must be a valid ISO-8601 UTC timestamp ending in Z.");
    }

    var saltBytes = base64ToBytesStrict(h.salt_b64);
    if (!saltBytes || saltBytes.length !== 16) {
      errors.push("Policy violation: header.salt_b64 must be strict RFC 4648 base64 encoding 16 bytes.");
    }
    var nonceBytes = base64ToBytesStrict(h.nonce_b64);
    if (!nonceBytes || nonceBytes.length !== 12) {
      errors.push("Policy violation: header.nonce_b64 must be strict RFC 4648 base64 encoding 12 bytes.");
    }
    var ctBytes = base64ToBytesStrict(envelope.ciphertext_b64);
    if (!ctBytes) {
      errors.push("Policy violation: ciphertext_b64 must be strict RFC 4648 base64.");
    } else if (typeof h.payload_bytes === "number" && Number.isInteger(h.payload_bytes) && h.payload_bytes >= 0) {
      if (ctBytes.length !== h.payload_bytes + 16) {
        errors.push("Policy violation: decoded ciphertext length (" + ctBytes.length + ") != payload_bytes + 16 (" + (h.payload_bytes + 16) + ").");
      }
    }

    if (errors.length > 0) {
      return { ok: false, errors: errors };
    }

    var aadCanonicalStr = canonicalJsonStringify(h);
    var aadBytes = utf8Encode(aadCanonicalStr);
    return {
      ok: true,
      errors: [],
      header: h,
      saltBytes: saltBytes,
      nonceBytes: nonceBytes,
      ctBytes: ctBytes,
      aadCanonicalStr: aadCanonicalStr,
      aadBytes: aadBytes
    };
  }

  function ensureWebCrypto() {
    if (!window.crypto || !window.crypto.subtle || typeof window.crypto.getRandomValues !== "function") {
      throw new Error("WebCrypto SubtleCrypto is unavailable in this browser context. Open via https:// or http://127.0.0.1.");
    }
  }

  async function sha256Bytes(bytes) {
    ensureWebCrypto();
    var buf = await window.crypto.subtle.digest("SHA-256", bytes);
    return new Uint8Array(buf);
  }

  async function sha384Bytes(bytes) {
    ensureWebCrypto();
    var buf = await window.crypto.subtle.digest("SHA-384", bytes);
    return new Uint8Array(buf);
  }

  async function deriveAesGcmKey(passphrase, saltBytes, iterations, usages) {
    ensureWebCrypto();
    var baseKey = await window.crypto.subtle.importKey(
      "raw",
      utf8Encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: iterations,
        hash: "SHA-384"
      },
      baseKey,
      {
        name: "AES-GCM",
        length: 256
      },
      false,
      usages
    );
  }

  function generatePassphrase24() {
    ensureWebCrypto();
    var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*-_+=";
    var maxUnbiased = Math.floor(256 / alphabet.length) * alphabet.length;
    var chars = [];
    var buf = new Uint8Array(64);
    while (chars.length < 24) {
      window.crypto.getRandomValues(buf);
      for (var i = 0; i < buf.length && chars.length < 24; i += 1) {
        if (buf[i] < maxUnbiased) {
          chars.push(alphabet.charAt(buf[i] % alphabet.length));
        }
      }
    }
    return chars.join("");
  }

  function evaluatePassphrase(pass) {
    var len = pass.length;
    var classes = 0;
    if (/[a-z]/.test(pass)) { classes += 1; }
    if (/[A-Z]/.test(pass)) { classes += 1; }
    if (/[0-9]/.test(pass)) { classes += 1; }
    if (/[^A-Za-z0-9]/.test(pass)) { classes += 1; }

    var pool = 0;
    if (/[a-z]/.test(pass)) { pool += 26; }
    if (/[A-Z]/.test(pass)) { pool += 26; }
    if (/[0-9]/.test(pass)) { pool += 10; }
    if (/[^A-Za-z0-9]/.test(pass)) { pool += 28; }
    var entropyBits = len > 0 && pool > 0 ? Math.round(len * Math.log2(pool)) : 0;

    if (len === 0) {
      return { cls: "", valid: false, label: "Minimum 12 characters required (0/12 chars, 0 bits est.)." };
    }
    if (len < MIN_PASSPHRASE_CHARS) {
      return {
        cls: len < 8 ? "strength-weak" : "strength-short",
        valid: false,
        label: "Too short: " + len + "/12 chars minimum (" + entropyBits + " bits est.)."
      };
    }
    if (len >= 20 && classes >= 3) {
      return {
        cls: "strength-strong",
        valid: true,
        label: "Strong passphrase: " + len + " chars, " + classes + "/4 character classes (~" + entropyBits + " bits est.)."
      };
    }
    return {
      cls: "strength-good",
      valid: true,
      label: "Accepted (" + len + " >= 12 chars, " + classes + "/4 classes, ~" + entropyBits + " bits est.)."
    };
  }

  function setStatus(badgeEl, alertEl, badgeText, badgeKind, alertText, alertKind) {
    if (badgeEl) {
      badgeEl.textContent = badgeText;
      badgeEl.classList.remove("is-ok", "is-error", "is-working");
      if (badgeKind === "ok") { badgeEl.classList.add("is-ok"); }
      if (badgeKind === "error") { badgeEl.classList.add("is-error"); }
      if (badgeKind === "working") { badgeEl.classList.add("is-working"); }
    }
    if (alertEl) {
      alertEl.textContent = alertText;
      alertEl.classList.remove("is-ok", "is-error");
      if (alertKind === "ok") { alertEl.classList.add("is-ok"); }
      if (alertKind === "error") { alertEl.classList.add("is-error"); }
    }
  }

  function updateDownloadAnchor(anchorEl, urlKey, bytes, mime, filename) {
    if (state[urlKey]) {
      URL.revokeObjectURL(state[urlKey]);
      state[urlKey] = null;
    }
    if (!bytes) {
      anchorEl.setAttribute("hidden", "");
      anchorEl.removeAttribute("href");
      anchorEl.removeAttribute("download");
      return;
    }
    var blob = new Blob([bytes], { type: mime || "application/octet-stream" });
    var url = URL.createObjectURL(blob);
    state[urlKey] = url;
    anchorEl.href = url;
    anchorEl.download = filename;
    anchorEl.removeAttribute("hidden");
  }

  function activateTab(panelId) {
    var tabs = document.querySelectorAll(".vault-tab-btn");
    var panels = document.querySelectorAll(".vault-panel");
    tabs.forEach(function (tab) {
      var target = tab.getAttribute("data-panel");
      var active = target === panelId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach(function (panel) {
      if (panel.id === panelId) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });
  }

  /* ========================================================================
     PANEL 1: SEAL LOCALLY (ENCRYPT)
     ======================================================================== */
  function setSealMode(mode) {
    state.sealMode = mode;
    var noteBtn = document.getElementById("sealModeNoteBtn");
    var fileBtn = document.getElementById("sealModeFileBtn");
    var noteBox = document.getElementById("sealNoteBox");
    var fileBox = document.getElementById("sealFileBox");

    noteBtn.classList.toggle("is-active", mode === "note");
    fileBtn.classList.toggle("is-active", mode === "file");
    if (mode === "note") {
      noteBox.classList.remove("is-hidden");
      fileBox.classList.add("is-hidden");
    } else {
      noteBox.classList.add("is-hidden");
      fileBox.classList.remove("is-hidden");
    }
  }

  function updateSealStrengthUi() {
    var pass = document.getElementById("sealPassphraseInput").value;
    var info = evaluatePassphrase(pass);
    var fill = document.getElementById("sealMeterFill");
    var text = document.getElementById("sealMeterText");
    fill.className = "vault-meter-fill" + (info.cls ? " " + info.cls : "");
    text.textContent = info.label;
    text.classList.remove("is-valid", "is-invalid");
    if (pass.length > 0) {
      text.classList.add(info.valid ? "is-valid" : "is-invalid");
    }
  }

  function clearSealOutputs() {
    updateDownloadAnchor(document.getElementById("sealDownloadBtn"), "sealEnvelopeUrl", null);
    updateDownloadAnchor(document.getElementById("sealReceiptDownloadBtn"), "sealReceiptUrl", null);
    document.getElementById("sealSaltHex").textContent = "-";
    document.getElementById("sealNonceHex").textContent = "-";
    document.getElementById("sealAadBound").textContent = "-";
    document.getElementById("sealPayloadBytes").textContent = "-";
    document.getElementById("sealEnvelopeSha").textContent = "-";
    var sha384El = document.getElementById("sealEnvelopeSha384");
    if (sha384El) { sha384El.textContent = "-"; }
    document.getElementById("sealHeaderSha").textContent = "-";
    document.getElementById("sealCipherSha").textContent = "-";
    document.getElementById("sealEnvelopePreview").textContent = "Awaiting local sealing...";
  }

  async function loadSealFile(file) {
    var infoEl = document.getElementById("sealFileSelectedInfo");
    if (!file) {
      state.sealFileBytes = null;
      state.sealFileName = "";
      infoEl.textContent = "No file selected (25 MB browser memory limit).";
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      state.sealFileBytes = null;
      state.sealFileName = "";
      infoEl.textContent = "Rejected: file size (" + file.size + " bytes) exceeds 25 MB (26,214,400 bytes) browser limit.";
      setStatus(
        document.getElementById("sealStatusBadge"),
        document.getElementById("sealAlert"),
        "SIZE_LIMIT_EXCEEDED",
        "error",
        "Browser Vault memory limit is 25 MB (26,214,400 bytes). For larger files, use the offline Python CLI: nuclide-cryptogate seal.",
        "error"
      );
      return;
    }
    var buf = await file.arrayBuffer();
    state.sealFileBytes = new Uint8Array(buf);
    state.sealFileName = deriveSafeBasename(file.name, "sealed-file.bin");
    state.sealFileMime = validateMime(file.type) ? file.type : "application/octet-stream";
    infoEl.textContent = "Loaded locally: " + state.sealFileName + " (" + state.sealFileBytes.length + " bytes, " + state.sealFileMime + ")";
  }

  async function runSealLocally() {
    var badge = document.getElementById("sealStatusBadge");
    var alertBox = document.getElementById("sealAlert");
    clearSealOutputs();

    var passphrase = document.getElementById("sealPassphraseInput").value;
    if (passphrase.length < MIN_PASSPHRASE_CHARS) {
      setStatus(badge, alertBox, "PASSPHRASE_TOO_SHORT", "error", "Passphrase must be at least 12 characters. Use the CSPRNG generator or enter a longer passphrase.", "error");
      return;
    }

    var plainBytes;
    var filename;
    var mime;

    if (state.sealMode === "note") {
      var rawFilename = document.getElementById("sealNoteFilename").value.trim() || "secret-note.txt";
      if (!validateSafeBasename(rawFilename)) {
        setStatus(badge, alertBox, "UNSAFE_FILENAME", "error", "POLICY_VIOLATION: filename must be a safe basename without path separators (/ or \\) or control characters.", "error");
        return;
      }
      var rawMime = document.getElementById("sealNoteMime").value.trim() || "text/plain; charset=utf-8";
      if (!validateMime(rawMime)) {
        setStatus(badge, alertBox, "INVALID_MIME", "error", "POLICY_VIOLATION: MIME type must be 1..255 characters without control characters.", "error");
        return;
      }
      filename = rawFilename;
      mime = rawMime;
      plainBytes = utf8Encode(document.getElementById("sealNoteText").value);
    } else {
      if (!state.sealFileBytes) {
        setStatus(badge, alertBox, "NO_FILE_SELECTED", "error", "Select or drop a file (<= 25 MB) before sealing.", "error");
        return;
      }
      if (state.sealFileBytes.length > MAX_FILE_BYTES) {
        setStatus(badge, alertBox, "SIZE_LIMIT_EXCEEDED", "error", "File exceeds 25 MB browser memory limit.", "error");
        return;
      }
      filename = state.sealFileName;
      mime = state.sealFileMime;
      plainBytes = state.sealFileBytes;
    }

    var sealBtn = document.getElementById("sealRunBtn");
    sealBtn.disabled = true;
    setStatus(badge, alertBox, "DERIVING_KEY_600K", "working", "Deriving AES-256-GCM key locally via PBKDF2-HMAC-SHA-384 (600,000 iterations)...", "");

    try {
      ensureWebCrypto();
      var salt = new Uint8Array(16);
      var nonce = new Uint8Array(12);
      window.crypto.getRandomValues(salt);
      window.crypto.getRandomValues(nonce);

      var sealedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
      var header = {
        contract: "nuclide-seal/v1",
        kdf: "PBKDF2-HMAC-SHA-384",
        iterations: DEFAULT_ITERATIONS,
        cipher: "AES-256-GCM",
        filename: filename,
        mime: mime,
        payload_bytes: plainBytes.length,
        sealed_at: sealedAt,
        salt_b64: bytesToBase64(salt),
        nonce_b64: bytesToBase64(nonce)
      };

      var aadCanonicalStr = canonicalJsonStringify(header);
      var aadBytes = utf8Encode(aadCanonicalStr);
      var aesKey = await deriveAesGcmKey(passphrase, salt, DEFAULT_ITERATIONS, ["encrypt"]);
      var ctBuffer = await window.crypto.subtle.encrypt(
        {
          name: "AES-GCM",
          iv: nonce,
          additionalData: aadBytes,
          tagLength: 128
        },
        aesKey,
        plainBytes
      );
      var ctBytes = new Uint8Array(ctBuffer);

      var envelope = {
        header: header,
        ciphertext_b64: bytesToBase64(ctBytes)
      };
      var envelopeJsonText = JSON.stringify(envelope, null, 2) + "\n";
      var envelopeBytes = utf8Encode(envelopeJsonText);

      var envelopeShaHex = bytesToHex(await sha256Bytes(envelopeBytes));
      var headerShaHex = bytesToHex(await sha256Bytes(aadBytes));
      var cipherShaHex = bytesToHex(await sha256Bytes(ctBytes));
      var envelopeSha384Hex = bytesToHex(await sha384Bytes(envelopeBytes));
      var headerSha384Hex = bytesToHex(await sha384Bytes(aadBytes));
      var cipherSha384Hex = bytesToHex(await sha384Bytes(ctBytes));

      var receipt = {
        contract: "nuclide-seal-receipt/v1",
        envelope_sha256: envelopeShaHex,
        header_sha256: headerShaHex,
        ciphertext_sha256: cipherShaHex,
        envelope_sha384: envelopeSha384Hex,
        header_sha384: headerSha384Hex,
        ciphertext_sha384: cipherSha384Hex,
        filename: filename,
        payload_bytes: plainBytes.length,
        kdf: "PBKDF2-HMAC-SHA-384",
        iterations: DEFAULT_ITERATIONS,
        cipher: "AES-256-GCM",
        aad_bound: true,
        sealed_at: sealedAt
      };
      var receiptJsonText = JSON.stringify(receipt, null, 2) + "\n";
      var receiptBytes = utf8Encode(receiptJsonText);

      document.getElementById("sealSaltHex").textContent = bytesToHex(salt);
      document.getElementById("sealNonceHex").textContent = bytesToHex(nonce);
      document.getElementById("sealAadBound").textContent = "true (canonical header SHA-256 + SHA-384 bound)";
      document.getElementById("sealPayloadBytes").textContent = String(plainBytes.length) + " bytes";
      document.getElementById("sealEnvelopeSha").textContent = envelopeShaHex;
      var sha384OutEl = document.getElementById("sealEnvelopeSha384");
      if (sha384OutEl) { sha384OutEl.textContent = envelopeSha384Hex; }
      document.getElementById("sealHeaderSha").textContent = headerShaHex;
      document.getElementById("sealCipherSha").textContent = cipherShaHex;

      var previewStr = envelopeJsonText.length > 4000
        ? envelopeJsonText.slice(0, 4000) + "\n... [truncated preview; download .nuclide.seal for full payload]"
        : envelopeJsonText;
      document.getElementById("sealEnvelopePreview").textContent = previewStr;

      updateDownloadAnchor(
        document.getElementById("sealDownloadBtn"),
        "sealEnvelopeUrl",
        envelopeBytes,
        "application/json",
        filename + ".nuclide.seal"
      );
      updateDownloadAnchor(
        document.getElementById("sealReceiptDownloadBtn"),
        "sealReceiptUrl",
        receiptBytes,
        "application/json",
        filename + ".receipt.json"
      );

      setStatus(
        badge,
        alertBox,
        "SEALED_LOCALLY",
        "ok",
        "Sealed " + plainBytes.length + " plaintext bytes with AES-256-GCM + PBKDF2-HMAC-SHA-384 (600,000 iter) and canonical header AAD. 0 bytes uploaded.",
        "ok"
      );
    } catch (err) {
      setStatus(badge, alertBox, "SEAL_ERROR", "error", String(err && err.message ? err.message : err), "error");
    } finally {
      sealBtn.disabled = false;
    }
  }

  /* ========================================================================
     PANEL 2: UNSEAL LOCALLY (DECRYPT)
     ======================================================================== */
  function clearUnsealOutputs() {
    updateDownloadAnchor(document.getElementById("unsealDownloadBtn"), "unsealOutputUrl", null);
    document.getElementById("unsealFilenameOut").textContent = "-";
    document.getElementById("unsealMimeOut").textContent = "-";
    document.getElementById("unsealSizeOut").textContent = "-";
    document.getElementById("unsealSealedAtOut").textContent = "-";
    document.getElementById("unsealPlainPreview").textContent = "No decrypted output.";
  }

  async function loadUnsealFile(file) {
    var infoEl = document.getElementById("unsealFileSelectedInfo");
    if (!file) {
      state.unsealFileBytes = null;
      state.unsealFileName = "";
      infoEl.textContent = "No .nuclide.seal file selected.";
      return;
    }
    var buf = await file.arrayBuffer();
    state.unsealFileBytes = new Uint8Array(buf);
    state.unsealFileName = file.name;
    infoEl.textContent = "Loaded file: " + file.name + " (" + state.unsealFileBytes.length + " bytes).";
    try {
      var text = new TextDecoder("utf-8", { fatal: true }).decode(state.unsealFileBytes);
      if (text.length <= 200000) {
        document.getElementById("unsealJsonInput").value = text;
      } else {
        document.getElementById("unsealJsonInput").value = "";
      }
    } catch (_e) {
      document.getElementById("unsealJsonInput").value = "";
    }
  }

  function isTextPreviewableMime(mime) {
    var lower = String(mime || "").toLowerCase();
    return (
      lower.indexOf("text/") === 0 ||
      lower.indexOf("application/json") === 0 ||
      lower.indexOf("application/xml") === 0 ||
      lower.indexOf("image/svg+xml") === 0
    );
  }

  async function runUnsealLocally() {
    var badge = document.getElementById("unsealStatusBadge");
    var alertBox = document.getElementById("unsealAlert");
    clearUnsealOutputs();

    var passphrase = document.getElementById("unsealPassphraseInput").value;
    if (!passphrase) {
      setStatus(badge, alertBox, "MISSING_PASSPHRASE", "error", "Enter the passphrase used when sealing this envelope.", "error");
      return;
    }

    var rawText = document.getElementById("unsealJsonInput").value.trim();
    if (!rawText && state.unsealFileBytes) {
      try {
        rawText = new TextDecoder("utf-8", { fatal: true }).decode(state.unsealFileBytes);
      } catch (_decodeErr) {
        setStatus(badge, alertBox, "POLICY_VIOLATION", "error", "POLICY_VIOLATION: .nuclide.seal envelope is not valid UTF-8 JSON.", "error");
        return;
      }
    }
    if (!rawText) {
      setStatus(badge, alertBox, "NO_ENVELOPE", "error", "Drop/select a .nuclide.seal file or paste the envelope JSON first.", "error");
      return;
    }

    var envelope;
    try {
      envelope = JSON.parse(rawText);
    } catch (_parseErr) {
      setStatus(badge, alertBox, "POLICY_VIOLATION", "error", "POLICY_VIOLATION: Invalid JSON syntax in .nuclide.seal envelope.", "error");
      return;
    }

    var policy = validateSealPolicy(envelope);
    if (!policy.ok) {
      setStatus(badge, alertBox, "POLICY_VIOLATION", "error", "POLICY_VIOLATION: " + policy.errors.join(" "), "error");
      return;
    }

    var btn = document.getElementById("unsealRunBtn");
    btn.disabled = true;
    setStatus(badge, alertBox, "AUTHENTICATING", "working", "Deriving key and verifying AES-256-GCM tag + canonical header AAD...", "");

    try {
      var aesKey = await deriveAesGcmKey(passphrase, policy.saltBytes, policy.header.iterations, ["decrypt"]);
      var plainBuffer;
      try {
        plainBuffer = await window.crypto.subtle.decrypt(
          {
            name: "AES-GCM",
            iv: policy.nonceBytes,
            additionalData: policy.aadBytes,
            tagLength: 128
          },
          aesKey,
          policy.ctBytes
        );
      } catch (_authErr) {
        clearUnsealOutputs();
        setStatus(
          badge,
          alertBox,
          "TAMPER_OR_WRONG_PASSPHRASE",
          "error",
          "TAMPER_OR_WRONG_PASSPHRASE: AES-256-GCM authentication tag or canonical header AAD check failed. Zero partial plaintext revealed.",
          "error"
        );
        return;
      }

      var plainBytes = new Uint8Array(plainBuffer);
      if (plainBytes.length !== policy.header.payload_bytes) {
        clearUnsealOutputs();
        setStatus(
          badge,
          alertBox,
          "TAMPER_OR_WRONG_PASSPHRASE",
          "error",
          "TAMPER_OR_WRONG_PASSPHRASE: Decrypted byte length mismatch.",
          "error"
        );
        return;
      }

      document.getElementById("unsealFilenameOut").textContent = policy.header.filename;
      document.getElementById("unsealMimeOut").textContent = policy.header.mime;
      document.getElementById("unsealSizeOut").textContent = String(plainBytes.length) + " bytes";
      document.getElementById("unsealSealedAtOut").textContent = policy.header.sealed_at;

      if (isTextPreviewableMime(policy.header.mime)) {
        var decoded = new TextDecoder("utf-8", { fatal: false }).decode(plainBytes);
        if (decoded.length > PREVIEW_TEXT_LIMIT) {
          document.getElementById("unsealPlainPreview").textContent = decoded.slice(0, PREVIEW_TEXT_LIMIT) + "\n... [preview truncated; click Download Unsealed File for full bytes]";
        } else {
          document.getElementById("unsealPlainPreview").textContent = decoded;
        }
      } else {
        document.getElementById("unsealPlainPreview").textContent = "[Binary payload (" + policy.header.mime + ", " + plainBytes.length + " bytes) authenticated cleanly. Click Download Unsealed File.]";
      }

      updateDownloadAnchor(
        document.getElementById("unsealDownloadBtn"),
        "unsealOutputUrl",
        plainBytes,
        policy.header.mime,
        policy.header.filename
      );

      setStatus(
        badge,
        alertBox,
        "UNSEALED_AUTHENTICATED",
        "ok",
        "AES-256-GCM tag and canonical header AAD verified cleanly. Recovered " + plainBytes.length + " bytes for " + policy.header.filename + ".",
        "ok"
      );
    } catch (err) {
      clearUnsealOutputs();
      setStatus(badge, alertBox, "UNSEAL_ERROR", "error", String(err && err.message ? err.message : err), "error");
    } finally {
      btn.disabled = false;
    }
  }

  /* ========================================================================
     PANEL 3: VERIFY RECEIPT (ZERO-KNOWLEDGE, NO PASSPHRASE)
     ======================================================================== */
  async function loadVerifySealFile(file) {
    var infoEl = document.getElementById("verifySealFileInfo");
    if (!file) {
      state.verifySealRawBytes = null;
      state.verifySealFileName = "";
      infoEl.textContent = "No .nuclide.seal file selected.";
      return;
    }
    var buf = await file.arrayBuffer();
    state.verifySealRawBytes = new Uint8Array(buf);
    state.verifySealFileName = file.name;
    infoEl.textContent = "Raw file bytes loaded: " + file.name + " (" + state.verifySealRawBytes.length + " bytes, exact ArrayBuffer hashed).";
    document.getElementById("verifyByteSourceIndicator").textContent = "Byte source: Raw file ArrayBuffer (" + file.name + ")";
  }

  async function loadVerifyReceiptFile(file) {
    var infoEl = document.getElementById("verifyReceiptFileInfo");
    if (!file) {
      state.verifyReceiptRawBytes = null;
      state.verifyReceiptFileName = "";
      infoEl.textContent = "Optional: no receipt.json selected.";
      return;
    }
    var buf = await file.arrayBuffer();
    state.verifyReceiptRawBytes = new Uint8Array(buf);
    state.verifyReceiptFileName = file.name;
    infoEl.textContent = "Receipt file loaded: " + file.name + " (" + state.verifyReceiptRawBytes.length + " bytes).";
    try {
      var text = new TextDecoder("utf-8", { fatal: true }).decode(state.verifyReceiptRawBytes);
      if (text.length <= 200000) {
        document.getElementById("verifyReceiptJsonInput").value = text;
      }
    } catch (_e) {
      // keep raw bytes
    }
  }

  function renderVerifyTable(rows) {
    var tbody = document.getElementById("verifyTableBody");
    tbody.textContent = "";
    var frag = document.createDocumentFragment();
    rows.forEach(function (r) {
      var tr = el("tr");
      tr.appendChild(el("td", { "data-label": "Check" }, r.name));
      var tdRes = el("td", { "data-label": "Result" });
      tdRes.appendChild(el("span", { className: r.ok ? "cell-pass" : "cell-fail" }, r.ok ? "PASS" : "FAIL"));
      tr.appendChild(tdRes);
      var tdVal = el("td", { "data-label": "Observed / Detail" });
      tdVal.appendChild(el("code", null, r.detail));
      tr.appendChild(tdVal);
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
  }

  async function runVerifyReceipt() {
    var badge = document.getElementById("verifyStatusBadge");
    var alertBox = document.getElementById("verifyAlert");
    var tbody = document.getElementById("verifyTableBody");
    tbody.textContent = "";

    var pastedSeal = document.getElementById("verifySealJsonInput").value;
    var sealBytes = null;
    var sealText = "";
    var sourceLabel = "";

    if (pastedSeal.trim().length > 0 && !state.verifySealRawBytes) {
      sealBytes = utf8Encode(pastedSeal);
      sealText = pastedSeal;
      sourceLabel = "Pasted UTF-8 text (" + sealBytes.length + " bytes)";
    } else if (state.verifySealRawBytes && pastedSeal.trim().length === 0) {
      sealBytes = state.verifySealRawBytes;
      sourceLabel = "Raw file ArrayBuffer (" + state.verifySealFileName + ", " + sealBytes.length + " bytes)";
      try {
        sealText = new TextDecoder("utf-8", { fatal: true }).decode(sealBytes);
      } catch (_e) {
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: .nuclide.seal file is not valid UTF-8.", "error");
        renderVerifyTable([{ name: "UTF-8 Decode", ok: false, detail: "Invalid UTF-8 bytes" }]);
        return;
      }
    } else if (pastedSeal.trim().length > 0 && state.verifySealRawBytes) {
      sealBytes = utf8Encode(pastedSeal);
      sealText = pastedSeal;
      sourceLabel = "Pasted UTF-8 text override (" + sealBytes.length + " bytes)";
    } else {
      setStatus(badge, alertBox, "NO_INPUT", "error", "Drop/select a .nuclide.seal file or paste its JSON to verify without a passphrase.", "error");
      return;
    }

    document.getElementById("verifyByteSourceIndicator").textContent = "Byte source: " + sourceLabel;

    var rows = [];
    var envelope;
    try {
      envelope = JSON.parse(sealText);
    } catch (_err) {
      setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: Envelope is not valid JSON.", "error");
      renderVerifyTable([{ name: "Envelope JSON", ok: false, detail: "Malformed JSON" }]);
      return;
    }

    var policy = validateSealPolicy(envelope);
    if (!policy.ok) {
      rows.push({ name: "nuclide-seal/v1 Policy", ok: false, detail: policy.errors.join(" ") });
      setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: " + policy.errors.join(" "), "error");
      renderVerifyTable(rows);
      return;
    }

    rows.push({ name: "nuclide-seal/v1 Policy", ok: true, detail: "PBKDF2-HMAC-SHA-384 (" + policy.header.iterations + " iter) + AES-256-GCM" });
    rows.push({ name: "Safe Basename & Lengths", ok: true, detail: policy.header.filename + " (" + policy.header.payload_bytes + " bytes payload)" });

    var actualEnvelopeSha = bytesToHex(await sha256Bytes(sealBytes));
    var actualHeaderSha = bytesToHex(await sha256Bytes(policy.aadBytes));
    var actualCipherSha = bytesToHex(await sha256Bytes(policy.ctBytes));
    var actualEnvelopeSha384 = bytesToHex(await sha384Bytes(sealBytes));
    var actualHeaderSha384 = bytesToHex(await sha384Bytes(policy.aadBytes));
    var actualCipherSha384 = bytesToHex(await sha384Bytes(policy.ctBytes));

    rows.push({ name: "envelope_sha256", ok: true, detail: actualEnvelopeSha });
    rows.push({ name: "envelope_sha384", ok: true, detail: actualEnvelopeSha384 });
    rows.push({ name: "header_sha256 (aad_canonical)", ok: true, detail: actualHeaderSha });
    rows.push({ name: "ciphertext_sha256", ok: true, detail: actualCipherSha });

    var receiptText = document.getElementById("verifyReceiptJsonInput").value.trim();
    if (!receiptText && state.verifyReceiptRawBytes) {
      try {
        receiptText = new TextDecoder("utf-8", { fatal: true }).decode(state.verifyReceiptRawBytes);
      } catch (_e2) {
        rows.push({ name: "Receipt UTF-8", ok: false, detail: "Invalid UTF-8 in receipt.json" });
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: receipt.json is not valid UTF-8.", "error");
        renderVerifyTable(rows);
        return;
      }
    }

    var allOk = true;
    if (receiptText) {
      var receipt;
      try {
        receipt = JSON.parse(receiptText);
      } catch (_rErr) {
        rows.push({ name: "Receipt JSON", ok: false, detail: "Malformed JSON in receipt.json" });
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: receipt.json is not valid JSON.", "error");
        renderVerifyTable(rows);
        return;
      }
      if (!isPlainObject(receipt)) {
        rows.push({ name: "Receipt Object", ok: false, detail: "receipt.json must be a JSON object" });
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: receipt.json must be a JSON object.", "error");
        renderVerifyTable(rows);
        return;
      }

      var checks = [
        { name: "receipt.contract", ok: receipt.contract === "nuclide-seal-receipt/v1", detail: String(receipt.contract) },
        { name: "receipt.aad_bound", ok: receipt.aad_bound === true, detail: String(receipt.aad_bound) },
        { name: "receipt.envelope_sha256", ok: receipt.envelope_sha256 === actualEnvelopeSha, detail: String(receipt.envelope_sha256) },
        { name: "receipt.header_sha256", ok: receipt.header_sha256 === actualHeaderSha, detail: String(receipt.header_sha256) },
        { name: "receipt.ciphertext_sha256", ok: receipt.ciphertext_sha256 === actualCipherSha, detail: String(receipt.ciphertext_sha256) },
        { name: "receipt.filename", ok: receipt.filename === policy.header.filename, detail: String(receipt.filename) },
        { name: "receipt.payload_bytes", ok: typeof receipt.payload_bytes === "number" && Number.isInteger(receipt.payload_bytes) && receipt.payload_bytes === policy.header.payload_bytes, detail: String(receipt.payload_bytes) },
        { name: "receipt.kdf", ok: receipt.kdf === policy.header.kdf, detail: String(receipt.kdf) },
        { name: "receipt.iterations", ok: typeof receipt.iterations === "number" && Number.isInteger(receipt.iterations) && receipt.iterations === policy.header.iterations, detail: String(receipt.iterations) },
        { name: "receipt.cipher", ok: receipt.cipher === policy.header.cipher, detail: String(receipt.cipher) },
        { name: "receipt.sealed_at", ok: receipt.sealed_at === policy.header.sealed_at, detail: String(receipt.sealed_at) }
      ];

      var sha384Pairs = [
        { key: "envelope_sha384", actual: actualEnvelopeSha384 },
        { key: "header_sha384", actual: actualHeaderSha384 },
        { key: "ciphertext_sha384", actual: actualCipherSha384 }
      ];
      var presentSha384 = sha384Pairs.filter(function (p) {
        return Object.prototype.hasOwnProperty.call(receipt, p.key);
      });
      if (presentSha384.length > 0) {
        if (presentSha384.length !== sha384Pairs.length) {
          checks.push({
            name: "receipt.sha384_all_or_nothing",
            ok: false,
            detail: "Partial *_sha384 fields present (" + presentSha384.length + "/3); all three are required."
          });
        } else {
          sha384Pairs.forEach(function (p) {
            var val = receipt[p.key];
            var validHex = typeof val === "string" && /^[0-9a-f]{96}$/.test(val);
            checks.push({
              name: "receipt." + p.key,
              ok: validHex && val === p.actual,
              detail: String(val)
            });
          });
        }
      } else {
        checks.push({
          name: "receipt.sha384_mode",
          ok: true,
          detail: "Legacy SHA-256-only receipt verified cleanly (no *_sha384 keys present)."
        });
      }

      checks.forEach(function (c) {
        if (!c.ok) { allOk = false; }
        rows.push(c);
      });
    }

    renderVerifyTable(rows);
    if (allOk) {
      setStatus(
        badge,
        alertBox,
        "VERIFIED_INTACT",
        "ok",
        receiptText
          ? "VERIFIED_INTACT: Policy invariants and all receipt.json SHA-256 / SHA-384 digests match cleanly with zero passphrase exposure."
          : "VERIFIED_INTACT: Envelope satisfies all nuclide-seal/v1 policy invariants. Supply receipt.json to cross-check SHA-256 / SHA-384 digests.",
        "ok"
      );
    } else {
      setStatus(
        badge,
        alertBox,
        "TAMPER_DETECTED",
        "error",
        "TAMPER_DETECTED: One or more receipt fields or SHA-256 / SHA-384 digests do not match the .nuclide.seal envelope.",
        "error"
      );
    }
  }

  /* ========================================================================
     PANEL 4: VERIFY LIVE SITE INTEGRITY (SHA-384 BINARY MERKLE ROOT)
     ======================================================================== */
  function isSafeRelativeManifestPath(relpath) {
    if (typeof relpath !== "string" || relpath.length === 0 || relpath.charAt(0) === "/" || relpath.indexOf("\\") !== -1) {
      return false;
    }
    var segs = relpath.split("/");
    for (var i = 0; i < segs.length; i += 1) {
      if (segs[i] === "" || segs[i] === "." || segs[i] === "..") {
        return false;
      }
    }
    return true;
  }

  async function computeMerkleRootSha384(leaves) {
    if (leaves.length === 0) {
      return bytesToHex(await sha384Bytes(utf8Encode("nuclide-site-empty/v1")));
    }
    var level = [];
    for (var i = 0; i < leaves.length; i += 1) {
      var leafInput = utf8Encode("nuclide-site-leaf/v1\n" + leaves[i].path + "\n" + leaves[i].sha384);
      level.push(await sha384Bytes(leafInput));
    }
    var nodePrefix = utf8Encode("nuclide-site-node/v1:");
    while (level.length > 1) {
      if (level.length % 2 === 1) {
        level.push(level[level.length - 1]);
      }
      var nextLevel = [];
      for (var j = 0; j < level.length; j += 2) {
        var left = level[j];
        var right = level[j + 1];
        var combined = new Uint8Array(nodePrefix.length + left.length + right.length);
        combined.set(nodePrefix, 0);
        combined.set(left, nodePrefix.length);
        combined.set(right, nodePrefix.length + left.length);
        nextLevel.push(await sha384Bytes(combined));
      }
      level = nextLevel;
    }
    return bytesToHex(level[0]);
  }

  function renderIntegrityTable(items) {
    var tbody = document.getElementById("integrityTableBody");
    tbody.textContent = "";
    var frag = document.createDocumentFragment();
    items.forEach(function (item) {
      var tr = el("tr");
      var tdPath = el("td", { "data-label": "Asset Path" });
      tdPath.appendChild(el("code", null, item.path));
      tr.appendChild(tdPath);

      tr.appendChild(el("td", { "data-label": "Bytes" }, String(item.actualBytes)));

      var tdStatus = el("td", { "data-label": "Status" });
      tdStatus.appendChild(el("span", { className: item.ok ? "cell-pass" : "cell-fail" }, item.status));
      tr.appendChild(tdStatus);

      var tdHash = el("td", { "data-label": "Computed SHA-384 (prefix)" });
      tdHash.appendChild(el("code", null, item.actualSha384 ? item.actualSha384.slice(0, 32) + "..." : item.detail));
      tr.appendChild(tdHash);

      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
  }

  async function runSiteIntegrityVerification() {
    var btn = document.getElementById("integrityRunBtn");
    var badge = document.getElementById("integrityStatusBadge");
    var alertBox = document.getElementById("integrityAlert");
    var tbody = document.getElementById("integrityTableBody");

    btn.disabled = true;
    tbody.textContent = "";
    document.getElementById("integrityFileCount").textContent = "-";
    document.getElementById("integrityMatchedCount").textContent = "-";
    document.getElementById("integrityExpectedRoot").textContent = "-";
    document.getElementById("integrityComputedRoot").textContent = "-";

    setStatus(badge, alertBox, "FETCHING_MANIFEST", "working", "Fetching ../integrity.json and hashing live site assets with WebCrypto SHA-384...", "");

    try {
      ensureWebCrypto();
      var manifestResp = await fetch("../integrity.json", { cache: "no-store" });
      if (!manifestResp.ok) {
        setStatus(
          badge,
          alertBox,
          "TAMPER_DETECTED",
          "error",
          "TAMPER_DETECTED / MISSING: Failed to fetch ../integrity.json (HTTP " + manifestResp.status + "). Failing closed.",
          "error"
        );
        return;
      }

      var manifest;
      try {
        manifest = await manifestResp.json();
      } catch (_mErr) {
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: ../integrity.json is malformed JSON.", "error");
        return;
      }

      if (
        !isPlainObject(manifest) ||
        manifest.contract !== "nuclide-site-integrity/v1" ||
        !Array.isArray(manifest.files) ||
        manifest.file_count !== manifest.files.length ||
        typeof manifest.merkle_root_sha384 !== "string"
      ) {
        setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: Manifest failed nuclide-site-integrity/v1 schema checks.", "error");
        return;
      }

      document.getElementById("integrityFileCount").textContent = String(manifest.file_count);
      document.getElementById("integrityExpectedRoot").textContent = manifest.merkle_root_sha384;

      var sortedEntries = manifest.files.slice().sort(function (a, b) {
        return asciiCompare(String(a.path || ""), String(b.path || ""));
      });

      var results = new Array(sortedEntries.length);
      var leaves = [];
      var matchedCount = 0;
      var anyFailure = false;

      var idx = 0;
      var workerCount = Math.min(6, Math.max(1, sortedEntries.length));

      async function worker() {
        while (true) {
          var current = idx;
          idx += 1;
          if (current >= sortedEntries.length) {
            return;
          }
          var entry = sortedEntries[current];
          var relpath = String(entry.path || "");
          if (!isSafeRelativeManifestPath(relpath)) {
            anyFailure = true;
            results[current] = { path: relpath || "<invalid>", actualBytes: 0, ok: false, status: "TAMPER_DETECTED", actualSha384: "", detail: "Unsafe manifest path" };
            continue;
          }
          var resp;
          try {
            resp = await fetch("../" + relpath, { cache: "no-store" });
          } catch (_fetchErr) {
            anyFailure = true;
            results[current] = { path: relpath, actualBytes: 0, ok: false, status: "MISSING", actualSha384: "", detail: "Fetch error" };
            continue;
          }
          if (!resp.ok) {
            anyFailure = true;
            results[current] = { path: relpath, actualBytes: 0, ok: false, status: "MISSING (HTTP " + resp.status + ")", actualSha384: "", detail: "HTTP " + resp.status };
            continue;
          }
          var buf = await resp.arrayBuffer();
          var bytes = new Uint8Array(buf);
          var sha256Hex = bytesToHex(await sha256Bytes(bytes));
          var sha384Raw = await sha384Bytes(bytes);
          var sha384Hex = bytesToHex(sha384Raw);
          var sri = "sha384-" + bytesToBase64(sha384Raw);

          var entryOk = (
            bytes.length === entry.size_bytes &&
            sha256Hex === entry.sha256 &&
            sha384Hex === entry.sha384 &&
            sri === entry.sri
          );
          if (entryOk) {
            matchedCount += 1;
          } else {
            anyFailure = true;
          }
          results[current] = {
            path: relpath,
            actualBytes: bytes.length,
            ok: entryOk,
            status: entryOk ? "VERIFIED_MATCH" : "TAMPER_DETECTED",
            actualSha384: sha384Hex,
            detail: entryOk ? sri : "Digest or size mismatch"
          };
          leaves[current] = { path: relpath, sha384: sha384Hex };
        }
      }

      var workers = [];
      for (var w = 0; w < workerCount; w += 1) {
        workers.push(worker());
      }
      await Promise.all(workers);

      var computedMerkle = "";
      if (!anyFailure && leaves.length === sortedEntries.length) {
        computedMerkle = await computeMerkleRootSha384(leaves);
      } else {
        var validLeaves = leaves.filter(Boolean);
        computedMerkle = await computeMerkleRootSha384(validLeaves);
      }

      document.getElementById("integrityMatchedCount").textContent = String(matchedCount) + " / " + String(manifest.file_count);
      document.getElementById("integrityComputedRoot").textContent = computedMerkle;
      renderIntegrityTable(results);

      if (!anyFailure && computedMerkle === manifest.merkle_root_sha384) {
        setStatus(
          badge,
          alertBox,
          "VERIFIED_MATCH",
          "ok",
          "VERIFIED_MATCH: All " + manifest.file_count + " live site assets and the SHA-384 binary Merkle root match ../integrity.json byte-for-byte.",
          "ok"
        );
      } else {
        setStatus(
          badge,
          alertBox,
          "TAMPER_DETECTED",
          "error",
          "TAMPER_DETECTED: One or more live site files or the recomputed SHA-384 Merkle root did not match ../integrity.json.",
          "error"
        );
      }
    } catch (err) {
      setStatus(badge, alertBox, "TAMPER_DETECTED", "error", "TAMPER_DETECTED: " + String(err && err.message ? err.message : err), "error");
    } finally {
      btn.disabled = false;
    }
  }

  /* ========================================================================
     WIRE DROPZONES & EVENT LISTENERS (ZERO INLINE HANDLERS)
     ======================================================================== */
  function wireDropzone(zoneEl, inputEl, onFile) {
    zoneEl.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      zoneEl.classList.add("is-dragover");
    });
    zoneEl.addEventListener("dragleave", function () {
      zoneEl.classList.remove("is-dragover");
    });
    zoneEl.addEventListener("drop", function (ev) {
      ev.preventDefault();
      zoneEl.classList.remove("is-dragover");
      if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files.length > 0) {
        onFile(ev.dataTransfer.files[0]);
      }
    });
    inputEl.addEventListener("change", function () {
      if (inputEl.files && inputEl.files.length > 0) {
        onFile(inputEl.files[0]);
      }
    });
  }

  function wirePasswordToggle(btnId, inputId) {
    var btn = document.getElementById(btnId);
    var input = document.getElementById(inputId);
    btn.addEventListener("click", function () {
      var isHidden = input.getAttribute("type") === "password";
      input.setAttribute("type", isHidden ? "text" : "password");
      btn.textContent = isHidden ? "Hide" : "Show";
      btn.setAttribute("aria-pressed", isHidden ? "true" : "false");
    });
  }

  function bindEvents() {
    var tabBtns = document.querySelectorAll(".vault-tab-btn");
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-panel"));
      });
    });

    var navPanelLinks = document.querySelectorAll("[data-jump-panel]");
    navPanelLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var panelId = link.getAttribute("data-jump-panel");
        if (panelId) {
          activateTab(panelId);
        }
      });
    });

    document.getElementById("sealModeNoteBtn").addEventListener("click", function () { setSealMode("note"); });
    document.getElementById("sealModeFileBtn").addEventListener("click", function () { setSealMode("file"); });

    wirePasswordToggle("sealPassToggleBtn", "sealPassphraseInput");
    wirePasswordToggle("unsealPassToggleBtn", "unsealPassphraseInput");

    document.getElementById("sealPassphraseInput").addEventListener("input", updateSealStrengthUi);
    document.getElementById("sealGenPassBtn").addEventListener("click", function () {
      try {
        var generated = generatePassphrase24();
        var input = document.getElementById("sealPassphraseInput");
        input.value = generated;
        input.setAttribute("type", "text");
        var tBtn = document.getElementById("sealPassToggleBtn");
        tBtn.textContent = "Hide";
        tBtn.setAttribute("aria-pressed", "true");
        updateSealStrengthUi();
      } catch (err) {
        setStatus(
          document.getElementById("sealStatusBadge"),
          document.getElementById("sealAlert"),
          "CRYPTO_UNAVAILABLE",
          "error",
          String(err && err.message ? err.message : err),
          "error"
        );
      }
    });

    wireDropzone(
      document.getElementById("sealDropzone"),
      document.getElementById("sealFileInput"),
      loadSealFile
    );
    document.getElementById("sealRunBtn").addEventListener("click", runSealLocally);

    wireDropzone(
      document.getElementById("unsealDropzone"),
      document.getElementById("unsealFileInput"),
      loadUnsealFile
    );
    document.getElementById("unsealJsonInput").addEventListener("input", function () {
      state.unsealFileBytes = null;
      state.unsealFileName = "";
    });
    document.getElementById("unsealRunBtn").addEventListener("click", runUnsealLocally);

    wireDropzone(
      document.getElementById("verifySealDropzone"),
      document.getElementById("verifySealFileInput"),
      loadVerifySealFile
    );
    document.getElementById("verifySealJsonInput").addEventListener("input", function () {
      state.verifySealRawBytes = null;
      state.verifySealFileName = "";
      var len = utf8Encode(document.getElementById("verifySealJsonInput").value).length;
      document.getElementById("verifyByteSourceIndicator").textContent = "Byte source: Pasted UTF-8 text (" + len + " bytes)";
    });

    wireDropzone(
      document.getElementById("verifyReceiptDropzone"),
      document.getElementById("verifyReceiptFileInput"),
      loadVerifyReceiptFile
    );
    document.getElementById("verifyReceiptJsonInput").addEventListener("input", function () {
      state.verifyReceiptRawBytes = null;
      state.verifyReceiptFileName = "";
    });
    document.getElementById("verifyRunBtn").addEventListener("click", runVerifyReceipt);

    document.getElementById("integrityRunBtn").addEventListener("click", runSiteIntegrityVerification);
  }

  function init() {
    setSealMode("note");
    updateSealStrengthUi();
    bindEvents();

    if (window.location.hash === "#panel-unseal") { activateTab("panel-unseal"); }
    else if (window.location.hash === "#panel-verify") { activateTab("panel-verify"); }
    else if (window.location.hash === "#panel-integrity") { activateTab("panel-integrity"); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
