/* ==========================================================================
   nuclide-research.com/shop/checkout-adapter.js
   On-Site PCI-Compliant Checkout Adapter Architecture (All 3 Modes):
     1. offline_receipt (nuclide-order/v1 canonical SHA-384 integrity seal)
     2. stripe_embedded (Edge Worker session creator + operator Stripe mount)
     3. mor_overlay (Paddle / Lemon Squeezy overlay config + payload builder)
   100% Vanilla JS | Zero raw card fields | UMD: window.NuClideCheckout + CJS
   ========================================================================== */
(function (root, factory) {
  "use strict";
  var exported = factory();
  if (typeof module === "object" && module && module.exports) {
    module.exports = exported;
  }
  if (root) {
    root.NuClideCheckout = exported;
  }
}(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this), function () {
  "use strict";

  var MASK64 = 0xffffffffffffffffn;

  var SHA384_H0 = [
    0xcbbb9d5dc1059ed8n,
    0x629a292a367cd507n,
    0x9159015a3070dd17n,
    0x152fecd8f70e5939n,
    0x67332667ffc00b31n,
    0x8eb44a8768581511n,
    0xdb0c2e0d64f98fa7n,
    0x47b5481dbefa4fa4n
  ];

  var SHA512_K = [
    0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
    0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
    0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
    0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
    0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
    0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
    0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
    0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
    0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
    0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n
  ];

  function rotr64(x, n) {
    var bn = BigInt(n);
    return ((x >> bn) | (x << (64n - bn))) & MASK64;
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

  function encodeUtf8Bytes(input) {
    if (input instanceof Uint8Array) {
      return input;
    }
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    var str = String(input === undefined || input === null ? "" : input);
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    var utf8 = unescape(encodeURIComponent(str));
    var out = new Uint8Array(utf8.length);
    for (var i = 0; i < utf8.length; i += 1) {
      out[i] = utf8.charCodeAt(i);
    }
    return out;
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
    if (typeof Buffer !== "undefined" && typeof Buffer.from === "function") {
      return Buffer.from(bytes).toString("base64");
    }
    var chunks = [];
    var chunkSize = 0x8000;
    for (var i = 0; i < bytes.length; i += chunkSize) {
      var sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
      chunks.push(String.fromCharCode.apply(null, sub));
    }
    return btoa(chunks.join(""));
  }

  /* Pure-JS FIPS 180-4 64-bit BigInt SHA-384 (sync fallback & exact parity) */
  function sha384Bytes(input) {
    var msg = encodeUtf8Bytes(input);
    var msgLen = msg.length;
    var bitLen = BigInt(msgLen) * 8n;

    var rem = (msgLen + 1 + 16) % 128;
    var padZeros = rem === 0 ? 0 : 128 - rem;
    var paddedLen = msgLen + 1 + padZeros + 16;
    var padded = new Uint8Array(paddedLen);
    padded.set(msg, 0);
    padded[msgLen] = 0x80;

    var lenOffset = paddedLen - 8;
    for (var b = 0; b < 8; b += 1) {
      padded[lenOffset + 7 - b] = Number((bitLen >> BigInt(b * 8)) & 0xffn);
    }

    var H = SHA384_H0.slice();
    var W = new Array(80);

    for (var offset = 0; offset < paddedLen; offset += 128) {
      for (var t = 0; t < 16; t += 1) {
        var idx = offset + t * 8;
        W[t] = (
          (BigInt(padded[idx]) << 56n) |
          (BigInt(padded[idx + 1]) << 48n) |
          (BigInt(padded[idx + 2]) << 40n) |
          (BigInt(padded[idx + 3]) << 32n) |
          (BigInt(padded[idx + 4]) << 24n) |
          (BigInt(padded[idx + 5]) << 16n) |
          (BigInt(padded[idx + 6]) << 8n) |
          BigInt(padded[idx + 7])
        );
      }

      for (var t2 = 16; t2 < 80; t2 += 1) {
        var x15 = W[t2 - 15];
        var x2 = W[t2 - 2];
        var s0 = rotr64(x15, 1) ^ rotr64(x15, 8) ^ (x15 >> 7n);
        var s1 = rotr64(x2, 19) ^ rotr64(x2, 61) ^ (x2 >> 6n);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) & MASK64;
      }

      var a = H[0];
      var b0 = H[1];
      var c = H[2];
      var d = H[3];
      var e = H[4];
      var f = H[5];
      var g = H[6];
      var h = H[7];

      for (var r = 0; r < 80; r += 1) {
        var S1 = rotr64(e, 14) ^ rotr64(e, 18) ^ rotr64(e, 41);
        var ch = (e & f) ^ ((~e & MASK64) & g);
        var temp1 = (h + S1 + ch + SHA512_K[r] + W[r]) & MASK64;
        var S0 = rotr64(a, 28) ^ rotr64(a, 34) ^ rotr64(a, 39);
        var maj = (a & b0) ^ (a & c) ^ (b0 & c);
        var temp2 = (S0 + maj) & MASK64;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) & MASK64;
        d = c;
        c = b0;
        b0 = a;
        a = (temp1 + temp2) & MASK64;
      }

      H[0] = (H[0] + a) & MASK64;
      H[1] = (H[1] + b0) & MASK64;
      H[2] = (H[2] + c) & MASK64;
      H[3] = (H[3] + d) & MASK64;
      H[4] = (H[4] + e) & MASK64;
      H[5] = (H[5] + f) & MASK64;
      H[6] = (H[6] + g) & MASK64;
      H[7] = (H[7] + h) & MASK64;
    }

    var digest = new Uint8Array(48);
    for (var w = 0; w < 6; w += 1) {
      var word = H[w];
      for (var k = 0; k < 8; k += 1) {
        digest[w * 8 + (7 - k)] = Number((word >> BigInt(k * 8)) & 0xffn);
      }
    }
    return digest;
  }

  function sha384Hex(input) {
    return bytesToHex(sha384Bytes(input));
  }

  async function digestSha384(input) {
    var bytes = encodeUtf8Bytes(input);
    var cryptoObj = typeof globalThis !== "undefined" ? globalThis.crypto : null;
    if (cryptoObj && cryptoObj.subtle && typeof cryptoObj.subtle.digest === "function") {
      try {
        var buf = await cryptoObj.subtle.digest("SHA-384", bytes);
        var outBytes = new Uint8Array(buf);
        return {
          bytes: outBytes,
          hex: bytesToHex(outBytes),
          sri: "sha384-" + bytesToBase64(outBytes),
          engine: "webcrypto-sha384"
        };
      } catch (_err) {
        // Fall through to pure-JS FIPS 180-4 SHA-384
      }
    }
    var fallbackBytes = sha384Bytes(bytes);
    return {
      bytes: fallbackBytes,
      hex: bytesToHex(fallbackBytes),
      sri: "sha384-" + bytesToBase64(fallbackBytes),
      engine: "pure-js-fips180-4-sha384"
    };
  }

  function validateHttpOrLocalhostUrl(rawUrl, allowLocalHttp) {
    var trimmed = typeof rawUrl === "string" ? rawUrl.trim() : "";
    if (!trimmed) {
      return { ok: true, url: "" };
    }
    var parsed;
    try {
      parsed = new URL(trimmed);
    } catch (_err) {
      return { ok: false, error: "Invalid URL format." };
    }
    if (parsed.username || parsed.password) {
      return { ok: false, error: "URL credentials are not permitted." };
    }
    if (parsed.protocol === "https:") {
      return { ok: true, url: parsed.toString().replace(/\/+$/, "") };
    }
    if (allowLocalHttp && parsed.protocol === "http:") {
      var host = (parsed.hostname || "").toLowerCase();
      if (host === "127.0.0.1" || host === "localhost" || host === "[::1]") {
        return { ok: true, url: parsed.toString().replace(/\/+$/, "") };
      }
    }
    return {
      ok: false,
      error: allowLocalHttp
        ? "URL must use https:// (or http://127.0.0.1 / http://localhost for local dev)."
        : "URL must use https://."
    };
  }

  function resolveAdapterConfig(rawConfig) {
    var cfg = rawConfig && typeof rawConfig === "object" ? rawConfig : {};
    var mode = typeof cfg.mode === "string" ? cfg.mode.trim() : "offline_receipt";
    if (mode !== "offline_receipt" && mode !== "stripe_embedded" && mode !== "mor_overlay") {
      return { ok: false, error: "Unsupported checkout mode: " + mode };
    }

    var uiMode = typeof cfg.uiMode === "string" ? cfg.uiMode.trim() : "embedded";
    if (uiMode !== "embedded" && uiMode !== "hosted") {
      uiMode = "embedded";
    }

    var workerCheck = validateHttpOrLocalhostUrl(cfg.stripeWorkerUrl || "", true);
    if (!workerCheck.ok) {
      return { ok: false, error: "Invalid stripeWorkerUrl: " + workerCheck.error };
    }

    var morProvider = typeof cfg.morProvider === "string" ? cfg.morProvider.trim().toLowerCase() : "paddle";
    if (morProvider !== "paddle" && morProvider !== "lemonsqueezy") {
      return { ok: false, error: "Unsupported morProvider: " + morProvider };
    }

    var morUrlCheck = validateHttpOrLocalhostUrl(cfg.morCheckoutUrl || "", false);
    if (!morUrlCheck.ok) {
      return { ok: false, error: "Invalid morCheckoutUrl: " + morUrlCheck.error };
    }

    var morVendorId = typeof cfg.morVendorId === "string" ? cfg.morVendorId.trim().slice(0, 128) : "";

    return {
      ok: true,
      mode: mode,
      uiMode: uiMode,
      stripeWorkerUrl: workerCheck.url,
      morProvider: morProvider,
      morVendorId: morVendorId,
      morCheckoutUrl: morUrlCheck.url
    };
  }

  function buildCatalogIndex(catalog) {
    var map = Object.create(null);
    if (!Array.isArray(catalog)) {
      return map;
    }
    catalog.forEach(function (entry) {
      if (entry && typeof entry.sku === "string" && entry.sku.trim()) {
        map[entry.sku.trim()] = entry;
      }
    });
    return map;
  }

  function normalizeCheckoutCart(cartItems, catalog) {
    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return {
        ok: false,
        code: "EMPTY_CART",
        error: "Your cart is empty. Add at least one fixed-price edition before checking out."
      };
    }

    var catalogBySku = buildCatalogIndex(catalog);
    var merged = Object.create(null);
    var orderedSkus = [];

    for (var i = 0; i < cartItems.length; i += 1) {
      var raw = cartItems[i];
      if (!raw || typeof raw !== "object") {
        return { ok: false, code: "INVALID_ITEM", error: "Cart contains an invalid entry." };
      }
      var sku = typeof raw.sku === "string" ? raw.sku.trim() : "";
      if (!sku) {
        return { ok: false, code: "INVALID_SKU", error: "Cart item is missing a SKU." };
      }
      var qtyNum = Number(raw.qty === undefined ? raw.quantity : raw.qty);
      if (!Number.isInteger(qtyNum) || qtyNum < 1 || qtyNum > 99) {
        return {
          ok: false,
          code: "INVALID_QTY",
          error: "Quantity for " + sku + " must be an integer between 1 and 99."
        };
      }
      var catEntry = catalogBySku[sku];
      if (!catEntry) {
        return {
          ok: false,
          code: "UNKNOWN_SKU",
          error: "Unknown SKU in cart: " + sku
        };
      }
      if (catEntry.billing_mode === "free" || Number(catEntry.unit_price_cents) <= 0) {
        return {
          ok: false,
          code: "FREE_SKU_IN_CHECKOUT",
          error: sku + " is $0.00 Open Core and launches directly without paid checkout."
        };
      }
      if (!merged[sku]) {
        merged[sku] = {
          sku: sku,
          name: String(catEntry.name || sku),
          category: String(catEntry.category || ""),
          unit_price_cents: Math.round(Number(catEntry.unit_price_cents)),
          billing_mode: String(catEntry.billing_mode || "payment"),
          interval: catEntry.interval || null,
          cadence: String(catEntry.cadence || ""),
          qty: qtyNum
        };
        orderedSkus.push(sku);
      } else {
        var nextQty = merged[sku].qty + qtyNum;
        if (nextQty > 99) {
          return {
            ok: false,
            code: "INVALID_QTY",
            error: "Combined quantity for " + sku + " exceeds 99."
          };
        }
        merged[sku].qty = nextQty;
      }
    }

    var items = [];
    var subtotalCents = 0;
    var firstBillingMode = null;
    var firstInterval = null;

    for (var j = 0; j < orderedSkus.length; j += 1) {
      var item = merged[orderedSkus[j]];
      if (firstBillingMode === null) {
        firstBillingMode = item.billing_mode;
        firstInterval = item.interval;
      } else if (item.billing_mode !== firstBillingMode || item.interval !== firstInterval) {
        return {
          ok: false,
          code: "MIXED_CADENCE",
          error: "Mixed one-time and subscription intervals must be checked out separately."
        };
      }
      var lineTotal = item.unit_price_cents * item.qty;
      items.push({
        billing_mode: item.billing_mode,
        cadence: item.cadence,
        interval: item.interval,
        line_total_cents: lineTotal,
        name: item.name,
        qty: item.qty,
        sku: item.sku,
        unit_price_cents: item.unit_price_cents
      });
      subtotalCents += lineTotal;
    }

    return {
      ok: true,
      billing_mode: firstBillingMode,
      interval: firstInterval,
      items: items,
      subtotal_cents: subtotalCents
    };
  }

  function randomOrderId() {
    var hex = "";
    var cryptoObj = typeof globalThis !== "undefined" ? globalThis.crypto : null;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      var arr = new Uint8Array(6);
      cryptoObj.getRandomValues(arr);
      hex = bytesToHex(arr).toUpperCase();
    } else {
      hex = Math.floor(Math.random() * 0xffffffffffff).toString(16).padStart(12, "0").toUpperCase();
    }
    return "NCR-" + hex;
  }

  function sanitizeBuyerMeta(buyerMeta) {
    var meta = buyerMeta && typeof buyerMeta === "object" ? buyerMeta : {};
    var email = typeof meta.buyer_email === "string" ? meta.buyer_email.trim().slice(0, 160) : "";
    var notes = typeof meta.delivery_notes === "string" ? meta.delivery_notes.trim().slice(0, 400) : "";
    var out = {};
    if (email) {
      out.buyer_email = email;
    }
    if (notes) {
      out.delivery_notes = notes;
    }
    return out;
  }

  function stripReceiptDigestFields(receiptObj) {
    var clean = {};
    var keys = Object.keys(receiptObj || {});
    for (var i = 0; i < keys.length; i += 1) {
      var k = keys[i];
      if (k !== "sha384_hex" && k !== "integrity_sri" && k !== "digest_kind" && k !== "digest_engine") {
        clean[k] = receiptObj[k];
      }
    }
    return clean;
  }

  async function buildOfflineReceipt(cartItems, buyerMeta, catalog) {
    var normalized = normalizeCheckoutCart(cartItems, catalog);
    if (!normalized.ok) {
      return normalized;
    }
    var meta = sanitizeBuyerMeta(buyerMeta);
    var envelope = {
      billing_mode: normalized.billing_mode,
      contract: "nuclide-order/v1",
      currency: "USD",
      generated_at: new Date().toISOString(),
      interval: normalized.interval,
      issuer: "NuClide Research",
      items: normalized.items,
      mode: "offline_receipt",
      order_id: randomOrderId(),
      subtotal_cents: normalized.subtotal_cents
    };
    if (meta.buyer_email) {
      envelope.buyer_email = meta.buyer_email;
    }
    if (meta.delivery_notes) {
      envelope.delivery_notes = meta.delivery_notes;
    }

    var canonical = canonicalJsonStringify(envelope);
    var digest = await digestSha384(canonical);

    var receipt = Object.assign({}, envelope, {
      digest_engine: digest.engine,
      digest_kind: "tamper-evident-canonical-sha384-seal",
      integrity_sri: digest.sri,
      sha384_hex: digest.hex
    });

    return {
      ok: true,
      mode: "offline_receipt",
      canonical_json: canonical,
      receipt: receipt
    };
  }

  async function verifyOfflineReceipt(receiptObj) {
    if (!receiptObj || typeof receiptObj !== "object" || Array.isArray(receiptObj)) {
      return {
        ok: false,
        expected_sha384: "",
        actual_sha384: "",
        reason: "Receipt must be a JSON object."
      };
    }
    if (receiptObj.contract !== "nuclide-order/v1") {
      return {
        ok: false,
        expected_sha384: String(receiptObj.sha384_hex || ""),
        actual_sha384: "",
        reason: "Unsupported contract; expected nuclide-order/v1."
      };
    }
    if (typeof receiptObj.sha384_hex !== "string" || !/^[0-9a-f]{96}$/i.test(receiptObj.sha384_hex)) {
      return {
        ok: false,
        expected_sha384: String(receiptObj.sha384_hex || ""),
        actual_sha384: "",
        reason: "Missing or malformed 96-hex SHA-384 digest."
      };
    }
    if (!Array.isArray(receiptObj.items) || receiptObj.items.length === 0) {
      return {
        ok: false,
        expected_sha384: receiptObj.sha384_hex.toLowerCase(),
        actual_sha384: "",
        reason: "Receipt must contain at least one line item."
      };
    }
    var recomputedSubtotal = 0;
    for (var i = 0; i < receiptObj.items.length; i += 1) {
      var line = receiptObj.items[i];
      if (!line || !Number.isInteger(line.unit_price_cents) || line.unit_price_cents < 0 || !Number.isInteger(line.qty) || line.qty < 1) {
        return {
          ok: false,
          expected_sha384: receiptObj.sha384_hex.toLowerCase(),
          actual_sha384: "",
          reason: "Receipt line item contains invalid unit_price_cents or qty."
        };
      }
      var expectedLineTotal = line.unit_price_cents * line.qty;
      if (line.line_total_cents !== expectedLineTotal) {
        return {
          ok: false,
          expected_sha384: receiptObj.sha384_hex.toLowerCase(),
          actual_sha384: "",
          reason: "Line total mismatch detected for SKU " + String(line.sku || "unknown") + "."
        };
      }
      recomputedSubtotal += expectedLineTotal;
    }
    if (receiptObj.subtotal_cents !== recomputedSubtotal) {
      return {
        ok: false,
        expected_sha384: receiptObj.sha384_hex.toLowerCase(),
        actual_sha384: "",
        reason: "Receipt subtotal_cents does not equal sum of line totals."
      };
    }

    var core = stripReceiptDigestFields(receiptObj);
    var canonical = canonicalJsonStringify(core);
    var digest = await digestSha384(canonical);
    var expected = receiptObj.sha384_hex.toLowerCase();
    var actual = digest.hex.toLowerCase();

    if (expected !== actual) {
      return {
        ok: false,
        expected_sha384: expected,
        actual_sha384: actual,
        reason: "Canonical SHA-384 digest mismatch (receipt contents were altered)."
      };
    }
    if (receiptObj.integrity_sri && receiptObj.integrity_sri !== digest.sri) {
      return {
        ok: false,
        expected_sha384: expected,
        actual_sha384: actual,
        reason: "integrity_sri mismatch against canonical SHA-384 digest."
      };
    }

    return {
      ok: true,
      expected_sha384: expected,
      actual_sha384: actual,
      reason: "Canonical nuclide-order/v1 SHA-384 digest verified."
    };
  }

  function buildMorPayload(normalized, config, buyerMeta) {
    var meta = sanitizeBuyerMeta(buyerMeta);
    return {
      contract: "nuclide-mor-checkout/v1",
      provider: config.morProvider,
      vendor_id: config.morVendorId || null,
      checkout_url: config.morCheckoutUrl || null,
      billing_mode: normalized.billing_mode,
      interval: normalized.interval,
      currency: "USD",
      subtotal_cents: normalized.subtotal_cents,
      buyer_email: meta.buyer_email || null,
      items: normalized.items.map(function (it) {
        return {
          sku: it.sku,
          name: it.name,
          quantity: it.qty,
          unit_price_cents: it.unit_price_cents,
          priceId: it.sku,
          variantId: it.sku,
          customData: {
            source: "nuclide-research.com",
            sku: it.sku
          }
        };
      })
    };
  }

  async function runCheckout(cartItems, adapterConfig, buyerMeta, catalog) {
    var config = resolveAdapterConfig(adapterConfig);
    if (!config.ok) {
      return config;
    }

    var normalized = normalizeCheckoutCart(cartItems, catalog);
    if (!normalized.ok) {
      return normalized;
    }

    if (config.mode === "offline_receipt") {
      return buildOfflineReceipt(cartItems, buyerMeta, catalog);
    }

    var meta = sanitizeBuyerMeta(buyerMeta);

    if (config.mode === "stripe_embedded") {
      if (!config.stripeWorkerUrl) {
        return {
          ok: false,
          code: "WORKER_URL_REQUIRED",
          error: "Configure a valid https:// (or localhost) Edge Worker URL to create a Stripe Checkout Session, or use Offline SHA-384 Receipt mode."
        };
      }
      var currentOrigin = (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null")
        ? window.location.origin
        : "https://nuclide-research.com";
      var shopBase = currentOrigin + "/shop/index.html";
      var bodyPayload = {
        items: normalized.items.map(function (it) {
          return { sku: it.sku, qty: it.qty };
        }),
        ui_mode: config.uiMode
      };
      if (meta.buyer_email) {
        bodyPayload.buyer_email = meta.buyer_email;
      }
      if (config.uiMode === "embedded") {
        bodyPayload.return_url = shopBase + "?session_id={CHECKOUT_SESSION_ID}#checkout";
        bodyPayload.redirect_on_completion = "if_required";
      } else {
        bodyPayload.success_url = shopBase + "?status=success&session_id={CHECKOUT_SESSION_ID}#checkout";
        bodyPayload.cancel_url = shopBase + "?status=cancelled#checkout";
      }

      if (typeof fetch !== "function") {
        return { ok: false, code: "FETCH_UNAVAILABLE", error: "Fetch API unavailable in this environment." };
      }

      var resp = await fetch(config.stripeWorkerUrl + "/api/checkout/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload)
      });
      var sessionData = null;
      try {
        sessionData = await resp.json();
      } catch (_err) {
        sessionData = null;
      }
      if (!resp.ok || !sessionData || !sessionData.ok) {
        return {
          ok: false,
          code: "WORKER_ERROR",
          status: resp.status,
          error: (sessionData && sessionData.error) ? sessionData.error : ("Worker responded with HTTP " + resp.status)
        };
      }
      return {
        ok: true,
        mode: "stripe_embedded",
        ui_mode: config.uiMode,
        worker_url: config.stripeWorkerUrl,
        session: sessionData,
        stripe_sdk_present: Boolean(typeof window !== "undefined" && window.Stripe)
      };
    }

    var morPayload = buildMorPayload(normalized, config, meta);
    var invokedSdk = false;
    if (typeof window !== "undefined") {
      if (config.morProvider === "paddle" && window.Paddle && window.Paddle.Checkout && typeof window.Paddle.Checkout.open === "function") {
        window.Paddle.Checkout.open({
          items: morPayload.items.map(function (it) {
            return { priceId: it.priceId, quantity: it.quantity };
          }),
          customData: { source: "nuclide-research.com" }
        });
        invokedSdk = true;
      } else if (config.morProvider === "lemonsqueezy" && window.LemonSqueezy && window.LemonSqueezy.Url && typeof window.LemonSqueezy.Url.Open === "function" && morPayload.checkout_url) {
        window.LemonSqueezy.Url.Open(morPayload.checkout_url);
        invokedSdk = true;
      }
    }

    return {
      ok: true,
      mode: "mor_overlay",
      provider: config.morProvider,
      sdk_present: invokedSdk,
      payload: morPayload
    };
  }

  async function fetchStripeSessionStatus(workerUrl, sessionId) {
    var cfg = resolveAdapterConfig({ mode: "stripe_embedded", stripeWorkerUrl: workerUrl });
    if (!cfg.ok || !cfg.stripeWorkerUrl) {
      return { ok: false, error: "Valid https:// (or localhost) Edge Worker URL is required." };
    }
    var sid = typeof sessionId === "string" ? sessionId.trim() : "";
    if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) {
      return { ok: false, error: "Invalid Stripe session_id format." };
    }
    if (typeof fetch !== "function") {
      return { ok: false, error: "Fetch API unavailable in this environment." };
    }
    var resp = await fetch(
      cfg.stripeWorkerUrl + "/api/checkout/status?session_id=" + encodeURIComponent(sid),
      { method: "GET", cache: "no-store" }
    );
    var data = null;
    try {
      data = await resp.json();
    } catch (_err) {
      data = null;
    }
    if (!resp.ok || !data || !data.ok) {
      return {
        ok: false,
        status: resp.status,
        error: (data && data.error) ? data.error : ("Worker responded with HTTP " + resp.status)
      };
    }
    return data;
  }

  return {
    canonicalJsonStringify: canonicalJsonStringify,
    sha384Bytes: sha384Bytes,
    sha384Hex: sha384Hex,
    resolveAdapterConfig: resolveAdapterConfig,
    normalizeCheckoutCart: normalizeCheckoutCart,
    buildOfflineReceipt: buildOfflineReceipt,
    verifyOfflineReceipt: verifyOfflineReceipt,
    fetchStripeSessionStatus: fetchStripeSessionStatus,
    runCheckout: runCheckout
  };
}));
