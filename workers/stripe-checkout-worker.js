/* NuClide Research - Edge Checkout Worker (Cloudflare Worker ES Module) */
const CATALOG = Object.freeze(Object.assign(Object.create(null), {
  "MZ-ANATOMY-FULL-VAULT": { unit_amount_cents: 4800000, billing_mode: "payment", interval: null, name: "Maison Zoe Complete 9-Assembly Modular Human Anatomy & Couture Vault (DMLS + Master CAD)" },
  "MZ-HAND-DMANUS5-TI": { unit_amount_cents: 1850000, billing_mode: "payment", interval: null, name: "Maison Zoe Modular Forearm & 5-Fingered D'Manus-5 Titanium Hand (MZ-A4)" },
  "MZ-CORSET-SPINE-TI": { unit_amount_cents: 1450000, billing_mode: "payment", interval: null, name: "Maison Zoe Modular 12-Rib Ti-6Al-4V Vertebral Spine Corset (MZ-01 / MZ-A2)" },
  "MZ-CHASSIS-ZONE-TI": { unit_amount_cents: 1250000, billing_mode: "payment", interval: null, name: "Maison Zoe 1:1 Modular Anatomical Zone (MZ-A1 Cranium, MZ-A3 Pelvis, or MZ-A5 Limb)" },
  "MZ-COLLAR-CUFF-DUO": { unit_amount_cents: 480000, billing_mode: "payment", interval: null, name: "Maison Zoe 4D Auxetic Honeycomb Collar & Kinetic Titanium Wrist Cuff (MZ-02 & MZ-03)" },
  "MZ-RING-SPLIT-TI": { unit_amount_cents: 145000, billing_mode: "payment", interval: null, name: "Maison Zoe Architectural Titanium Split Ring (MZ-04 \u00b7 US 4-13 Parametric)" },
  "ZOE-MOBILE-STORE": { unit_amount_cents: 29500, billing_mode: "payment", interval: null, name: "Zoe Sovereign Mobile Suite (Android & Apple Signed Enterprise Edition)" },
  "CRYP-LAB-SOLO": { unit_amount_cents: 125000, billing_mode: "payment", interval: null, name: "Applied Cryptanalysis & CNSA 2.0 Lab Kit (Principal Researcher Seat)" },
  "CRYP-LAB-TEAM": { unit_amount_cents: 950000, billing_mode: "payment", interval: null, name: "Applied Cryptanalysis & CNSA 2.0 Lab Kit (Enterprise / University Cohort, 30 Seats)" },
  "ABLATION-PRO-ANNUAL": { unit_amount_cents: 240000, billing_mode: "subscription", interval: "year", name: "Ablation x Zoe Pro / Principal Reverse Engineer (Annual)" },
  "ABLATION-PRO-PERP": { unit_amount_cents: 490000, billing_mode: "payment", interval: null, name: "Ablation x Zoe Pro Perpetual Commercial Dual-License (+ 1 Yr Updates)" },
  "ABLATION-TEAM-SEAT": { unit_amount_cents: 1250000, billing_mode: "subscription", interval: "year", name: "Ablation x Zoe Air-Gapped Defense & Firmware Team Seat (Annual)" },
  "ABLATION-ENT-CEROTTO": { unit_amount_cents: 2800000, billing_mode: "subscription", interval: "year", name: "Ablation Enterprise + Cerotto v0.6.0 C11 Forensics Suite (Annual)" },
  "CRYPTOGATE-TEAM-MO": { unit_amount_cents: 150000, billing_mode: "subscription", interval: "month", name: "NuClide CryptoGate Commercial CI/CD License (Unlimited Internal Repos)" },
  "CRYPTOGATE-ENT-YR": { unit_amount_cents: 2400000, billing_mode: "subscription", interval: "year", name: "NuClide CryptoGate Sovereign Air-Gapped Enterprise License (Annual)" },
  "AUDIT-72H-STARTUP": { unit_amount_cents: 1500000, billing_mode: "payment", interval: null, name: "72-Hour Air-Gapped Crypto & CNSA 2.0 Readiness Audit (Single Codebase)" },
  "AUDIT-72H-ENTERPRISE": { unit_amount_cents: 4500000, billing_mode: "payment", interval: null, name: "72-Hour Air-Gapped Multi-Repo & Defense CBOM Cryptographic Audit" },
  "COLLECTOR-DIGITAL-PACK": { unit_amount_cents: 19500, billing_mode: "payment", interval: null, name: "9-Sisters Archival 300-DPI Vector Master & Studio Plate Portfolio" },
  "COLLECTOR-BUTTON-125": { unit_amount_cents: 8500, billing_mode: "payment", interval: null, name: "Numbered Zoe 1.25\" Ruby GEM Atelier Pin" },
  "COLLECTOR-STICKER-3IN": { unit_amount_cents: 9500, billing_mode: "payment", interval: null, name: "Zoe 3\" Ruby GEM Archival Matte Emblem" },
  "COLLECTOR-SHEET-4X6": { unit_amount_cents: 16500, billing_mode: "payment", interval: null, name: "9-Sisters 4\"x6\" Complete Signet Folio Sheet" },
  "COLLECTOR-STICKER-PACK": { unit_amount_cents: 29500, billing_mode: "payment", interval: null, name: "9-Sisters Signet & Pin Collector Set" },
  "PATCH-BAUHAUS-1984": { unit_amount_cents: 24000, billing_mode: "payment", interval: null, name: "1984 Bauhaus GEM 3.5\" Numbered Woven Atelier Crest" },
  "PATCH-SKYWARD-KITE": { unit_amount_cents: 24000, billing_mode: "payment", interval: null, name: "Skyward GEM Kite 3.5\" Numbered Woven Atelier Crest" },
  "PATCH-NEUROGARDEN-ROSE": { unit_amount_cents: 24000, billing_mode: "payment", interval: null, name: "Neurogarden Rose & GEM 3.5\" Numbered Woven Atelier Crest" },
  "COLLECTOR-FULL-BOX": { unit_amount_cents: 89000, billing_mode: "payment", interval: null, name: "The 9-Sisters Numbered Presentation Coffret (Complete Collector Box)" }
}));

function getAllowedOrigin(env) {
  return (env && env.ALLOWED_ORIGIN ? String(env.ALLOWED_ORIGIN) : "https://nuclide-research.com").replace(/\/+$/, "");
}

function jsonResp(body, status, allowedOrigin) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = allowedOrigin;
    headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Vary"] = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function isAllowedRedirectUrl(rawUrl, allowedOrigin) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return false;
  try { return new URL(rawUrl).origin === allowedOrigin; } catch (_err) { return false; }
}

function timingSafeHexEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifyStripeWebhookSig(rawBody, sigHeader, signingKey) {
  if (!sigHeader || typeof sigHeader !== "string") return { ok: false, error: "Missing Stripe-Signature header." };
  let timestamp = null;
  const v1Sigs = [];
  for (const part of sigHeader.split(",")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k === "t" && /^\d+$/.test(v)) timestamp = Number(v);
    else if (k === "v1" && /^[0-9a-f]{64}$/i.test(v)) v1Sigs.push(v.toLowerCase());
  }
  if (!timestamp || v1Sigs.length === 0) return { ok: false, error: "Malformed Stripe-Signature header." };
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return { ok: false, error: "Stale webhook timestamp (>300s)." };

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(signingKey), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const macBuf = await crypto.subtle.sign("HMAC", key, enc.encode(`${timestamp}.${rawBody}`));
  const expectedHex = Array.from(new Uint8Array(macBuf), (b) => b.toString(16).padStart(2, "0")).join("");
  const matched = v1Sigs.some((sig) => timingSafeHexEqual(sig, expectedHex));
  return matched ? { ok: true } : { ok: false, error: "Webhook HMAC-SHA-256 verification failed." };
}

function maskEmail(email) {
  if (typeof email !== "string" || !email.includes("@")) return null;
  const parts = email.trim().split("@");
  const local = parts[0] || "";
  const domain = parts[1] || "";
  if (!local || !domain) return null;
  const vis = local.length <= 2 ? local.charAt(0) : local.slice(0, 2);
  return `${vis}***@${domain}`;
}

function makeNonceHex() {
  const buf = new Uint8Array(16);
  crypto.getRandomValues(buf);
  return Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("");
}

function buildEmbedHtml(allowedOrigin, nonce) {
  const safeOriginJson = JSON.stringify(allowedOrigin);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>NuClide Secure Checkout</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #1A1416; color: #F5EDE0; font-family: system-ui, -apple-system, sans-serif; min-height: 100%; }
    .embed-shell { padding: 14px; }
    .embed-status { font-size: 13px; color: #D8C7AE; text-align: center; padding: 24px 12px; }
    .embed-status.is-err { color: #FCA5A5; }
    #stripe-embedded-root { min-height: 520px; }
  </style>
  <script src="https://js.stripe.com/v3/" async></script>
</head>
<body>
  <div class="embed-shell">
    <div id="embedStatus" class="embed-status">Initializing PCI-DSS Stripe Embedded Checkout...</div>
    <div id="stripe-embedded-root"></div>
  </div>
  <script nonce="${nonce}">
    (function () {
      "use strict";
      var ALLOWED_ORIGIN = ${safeOriginJson};
      var PK_RE = /^pk_(test|live)_[A-Za-z0-9]+$/;
      var CS_RE = /^cs_(test|live)_[A-Za-z0-9_]+$/;
      var mountedCheckout = null;
      var statusEl = document.getElementById("embedStatus");

      function setStatus(text, isErr) {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = "embed-status" + (isErr ? " is-err" : "");
        statusEl.hidden = !text;
      }

      function waitForStripe(timeoutMs) {
        return new Promise(function (resolve, reject) {
          if (typeof window.Stripe === "function") { resolve(window.Stripe); return; }
          var start = Date.now();
          var timer = setInterval(function () {
            if (typeof window.Stripe === "function") {
              clearInterval(timer);
              resolve(window.Stripe);
            } else if (Date.now() - start > timeoutMs) {
              clearInterval(timer);
              reject(new Error("Stripe.js failed to load within timeout."));
            }
          }, 50);
        });
      }

      window.addEventListener("message", async function (ev) {
        if (ev.origin !== ALLOWED_ORIGIN) return;
        var msg = ev.data;
        if (!msg || typeof msg !== "object" || msg.type !== "nuclide:stripe-mount") return;
        var pk = typeof msg.publishable_key === "string" ? msg.publishable_key.trim() : "";
        var cs = typeof msg.client_secret === "string" ? msg.client_secret.trim() : "";
        var sid = typeof msg.session_id === "string" ? msg.session_id.trim() : "";
        if (!PK_RE.test(pk) || !CS_RE.test(cs)) {
          setStatus("Invalid checkout credentials.", true);
          return;
        }
        try {
          if (mountedCheckout && typeof mountedCheckout.destroy === "function") {
            mountedCheckout.destroy();
            mountedCheckout = null;
          }
          var StripeCtor = await waitForStripe(12000);
          var stripe = StripeCtor(pk);
          mountedCheckout = await stripe.initEmbeddedCheckout({
            fetchClientSecret: function () { return Promise.resolve(cs); },
            onComplete: function () {
              if (window.parent && window.parent !== window) {
                window.parent.postMessage({ type: "nuclide:stripe-complete", session_id: sid }, ALLOWED_ORIGIN);
              }
            }
          });
          setStatus("", false);
          mountedCheckout.mount("#stripe-embedded-root");
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: "nuclide:stripe-mounted", session_id: sid }, ALLOWED_ORIGIN);
          }
        } catch (err) {
          var emsg = err && err.message ? err.message : "Unable to mount Stripe Embedded Checkout.";
          setStatus(emsg, true);
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: "nuclide:stripe-error", error: emsg }, ALLOWED_ORIGIN);
          }
        }
      });

      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "nuclide:stripe-ready" }, ALLOWED_ORIGIN);
      }
    }());
  </script>
</body>
</html>`;
}

async function handleCheckoutStatus(request, env, allowedOrigin) {
  const reqOrigin = request.headers.get("Origin");
  if (reqOrigin && reqOrigin !== allowedOrigin) return jsonResp({ ok: false, error: "Origin not permitted." }, 403, allowedOrigin);
  if (!env || !env.STRIPE_SECRET_KEY) return jsonResp({ ok: false, error: "STRIPE_SECRET_KEY is not configured on Worker." }, 503, allowedOrigin);
  const url = new URL(request.url);
  const sessionId = (url.searchParams.get("session_id") || "").trim();
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return jsonResp({ ok: false, error: "Invalid session_id format." }, 400, allowedOrigin);
  }
  const stripeRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` }
  });
  const data = await stripeRes.json();
  if (!stripeRes.ok) {
    return jsonResp({ ok: false, error: (data && data.error && data.error.message) || "Unable to fetch session status." }, 502, allowedOrigin);
  }
  return jsonResp({
    ok: true,
    session_id: data.id || sessionId,
    status: data.status || null,
    payment_status: data.payment_status || null,
    amount_total: Number.isInteger(data.amount_total) ? data.amount_total : null,
    currency: typeof data.currency === "string" ? data.currency.toLowerCase() : "usd",
    customer_email_masked: maskEmail(data.customer_details && data.customer_details.email ? data.customer_details.email : data.customer_email)
  }, 200, allowedOrigin);
}

async function handleCheckoutSession(request, env, allowedOrigin) {
  const reqOrigin = request.headers.get("Origin");
  if (reqOrigin && reqOrigin !== allowedOrigin) return jsonResp({ ok: false, error: "Origin not permitted." }, 403, allowedOrigin);
  let payload;
  try { payload = await request.json(); } catch (_err) { return jsonResp({ ok: false, error: "Invalid JSON body." }, 400, allowedOrigin); }
  if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
    return jsonResp({ ok: false, error: "Cart items array is required." }, 400, allowedOrigin);
  }

  let sessionMode = null;
  let sessionInterval = null;
  const lineItems = [];
  for (const entry of payload.items) {
    const sku = entry && typeof entry.sku === "string" ? entry.sku.trim() : "";
    const qty = entry ? Number(entry.qty) : NaN;
    if (!sku || !Number.isInteger(qty) || qty < 1 || qty > 99) return jsonResp({ ok: false, error: "Invalid SKU or quantity (1..99)." }, 400, allowedOrigin);
    const item = Object.prototype.hasOwnProperty.call(CATALOG, sku) ? CATALOG[sku] : null;
    if (!item || !Number.isInteger(item.unit_amount_cents) || item.unit_amount_cents <= 0) return jsonResp({ ok: false, error: `Unknown SKU: ${sku}` }, 400, allowedOrigin);
    if (sessionMode === null) { sessionMode = item.billing_mode; sessionInterval = item.interval; }
    else if (item.billing_mode !== sessionMode || item.interval !== sessionInterval) {
      return jsonResp({ ok: false, error: "Mixed one-time and subscription intervals must be checked out separately." }, 400, allowedOrigin);
    }
    lineItems.push({ ...item, sku, qty });
  }

  const uiMode = payload.ui_mode === "hosted" ? "hosted" : "embedded";
  const form = new URLSearchParams();
  form.set("mode", sessionMode);
  if (uiMode === "embedded") {
    if (!isAllowedRedirectUrl(payload.return_url, allowedOrigin)) return jsonResp({ ok: false, error: "Invalid return_url origin." }, 400, allowedOrigin);
    form.set("ui_mode", "embedded");
    form.set("return_url", payload.return_url);
    if (payload.redirect_on_completion === "if_required") {
      form.set("redirect_on_completion", "if_required");
    }
  } else {
    if (!isAllowedRedirectUrl(payload.success_url, allowedOrigin) || !isAllowedRedirectUrl(payload.cancel_url, allowedOrigin)) {
      return jsonResp({ ok: false, error: "Invalid success_url or cancel_url origin." }, 400, allowedOrigin);
    }
    form.set("success_url", payload.success_url);
    form.set("cancel_url", payload.cancel_url);
  }
  if (typeof payload.buyer_email === "string" && payload.buyer_email.includes("@")) form.set("customer_email", payload.buyer_email.trim().slice(0, 160));
  lineItems.forEach((li, idx) => {
    form.set(`line_items[${idx}][price_data][currency]`, "usd");
    form.set(`line_items[${idx}][price_data][unit_amount]`, String(li.unit_amount_cents));
    form.set(`line_items[${idx}][price_data][product_data][name]`, li.name);
    form.set(`line_items[${idx}][quantity]`, String(li.qty));
    if (li.billing_mode === "subscription" && li.interval) form.set(`line_items[${idx}][price_data][recurring][interval]`, li.interval);
  });

  if (!env || !env.STRIPE_SECRET_KEY) return jsonResp({ ok: false, error: "STRIPE_SECRET_KEY is not configured on Worker." }, 503, allowedOrigin);
  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString()
  });
  const data = await stripeRes.json();
  if (!stripeRes.ok) return jsonResp({ ok: false, error: (data && data.error && data.error.message) || "Stripe session error." }, 502, allowedOrigin);
  return jsonResp({ ok: true, session_id: data.id, client_secret: data.client_secret || null, checkout_url: data.url || null, publishable_key: (env && env.STRIPE_PUBLISHABLE_KEY) || "" }, 200, allowedOrigin);
}

export default {
  async fetch(request, env) {
    const allowedOrigin = getAllowedOrigin(env);
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "Access-Control-Allow-Origin": allowedOrigin, "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" } });
    if (request.method === "GET" && url.pathname === "/api/health") {
      return jsonResp({
        ok: true,
        service: "nuclide-checkout-worker/v1",
        skus: Object.keys(CATALOG).length,
        embed_enabled: true,
        stripe_configured: Boolean(env && env.STRIPE_SECRET_KEY && env.STRIPE_PUBLISHABLE_KEY)
      }, 200, allowedOrigin);
    }
    if (request.method === "GET" && url.pathname === "/embed") {
      const nonce = makeNonceHex();
      const html = buildEmbedHtml(allowedOrigin, nonce);
      return new Response(html, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "Referrer-Policy": "no-referrer",
          "X-Content-Type-Options": "nosniff",
          "Content-Security-Policy": `default-src 'none'; script-src https://js.stripe.com 'nonce-${nonce}'; style-src 'unsafe-inline'; frame-src https://js.stripe.com https://checkout.stripe.com; connect-src https://api.stripe.com https://checkout.stripe.com; img-src https://*.stripe.com data:; frame-ancestors ${allowedOrigin};`
        }
      });
    }
    if (request.method === "GET" && url.pathname === "/api/checkout/status") return handleCheckoutStatus(request, env, allowedOrigin);
    if (request.method === "POST" && url.pathname === "/api/checkout/session") return handleCheckoutSession(request, env, allowedOrigin);
    if (request.method === "POST" && url.pathname === "/api/webhooks/stripe") {
      if (!env || !env.STRIPE_WEBHOOK_SECRET) return jsonResp({ ok: false, error: "STRIPE_WEBHOOK_SECRET not configured." }, 503, null);
      const rawBody = await request.text();
      const verified = await verifyStripeWebhookSig(rawBody, request.headers.get("Stripe-Signature"), env.STRIPE_WEBHOOK_SECRET);
      if (!verified.ok) return jsonResp({ ok: false, error: verified.error }, 400, null);
      let event = null;
      try { event = JSON.parse(rawBody); } catch (_err) { return jsonResp({ ok: false, error: "Invalid JSON webhook payload." }, 400, null); }
      return jsonResp({ ok: true, received: true, event_type: event && event.type ? event.type : null }, 200, null);
    }
    return jsonResp({ ok: false, error: "Not found." }, 404, allowedOrigin);
  }
};
