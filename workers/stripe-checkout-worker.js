/* NuClide Research - Edge Checkout Worker (Cloudflare Worker ES Module) */
const CATALOG = Object.freeze(Object.assign(Object.create(null), {
  "ZOE-MOBILE-STORE": { unit_amount_cents: 499, billing_mode: "payment", interval: null, name: "Zoe Mobile App v1.0.0 (Store Edition)" },
  "CRYP-LAB-SOLO": { unit_amount_cents: 4900, billing_mode: "payment", interval: null, name: "Applied Cryptanalysis & PQC Lab Kit (Solo)" },
  "CRYP-LAB-TEAM": { unit_amount_cents: 49900, billing_mode: "payment", interval: null, name: "Applied Cryptanalysis & PQC Lab Kit (Team / University, 30 seats)" },
  "ABLATION-PRO-ANNUAL": { unit_amount_cents: 14900, billing_mode: "subscription", interval: "year", name: "Ablation x Zoe Pro / Researcher (Annual)" },
  "ABLATION-PRO-PERP": { unit_amount_cents: 19900, billing_mode: "payment", interval: null, name: "Ablation x Zoe Pro / Researcher (Perpetual + 1 Yr Updates)" },
  "ABLATION-TEAM-SEAT": { unit_amount_cents: 75000, billing_mode: "subscription", interval: "year", name: "Ablation x Zoe Team / Commercial (Air-Gapped Seat)" },
  "ABLATION-ENT-CEROTTO": { unit_amount_cents: 150000, billing_mode: "subscription", interval: "year", name: "Ablation Team + Cerotto v0.6.0 C11 Forensics Bundle" },
  "CRYPTOGATE-TEAM-MO": { unit_amount_cents: 9900, billing_mode: "subscription", interval: "month", name: "NuClide CryptoGate Commercial License (Team CI)" },
  "CRYPTOGATE-ENT-YR": { unit_amount_cents: 450000, billing_mode: "subscription", interval: "year", name: "NuClide CryptoGate Commercial License (Air-Gapped Enterprise)" },
  "AUDIT-72H-STARTUP": { unit_amount_cents: 250000, billing_mode: "payment", interval: null, name: "72-Hour Air-Gapped Crypto & CNSA 2.0 Audit (Startup)" },
  "AUDIT-72H-ENTERPRISE": { unit_amount_cents: 950000, billing_mode: "payment", interval: null, name: "72-Hour Air-Gapped Crypto & CNSA 2.0 Audit (Mid-Market & Defense CBOM)" },
  "COLLECTOR-DIGITAL-PACK": { unit_amount_cents: 1000, billing_mode: "payment", interval: null, name: "Digital 9-Sisters Wallpaper & Vector Emblem Pack" },
  "COLLECTOR-BUTTON-125": { unit_amount_cents: 800, billing_mode: "payment", interval: null, name: "Zoe 1.25\" Ruby GEM Pinback Button" },
  "COLLECTOR-STICKER-3IN": { unit_amount_cents: 900, billing_mode: "payment", interval: null, name: "Zoe 3\" Ruby GEM Die-Cut Vinyl Sticker" },
  "COLLECTOR-SHEET-4X6": { unit_amount_cents: 1500, billing_mode: "payment", interval: null, name: "9-Sisters 4\"x6\" Kiss-Cut Collector Sticker Sheet" },
  "COLLECTOR-STICKER-PACK": { unit_amount_cents: 2500, billing_mode: "payment", interval: null, name: "9-Sisters Sticker & Button Bundle" },
  "PATCH-BAUHAUS-1984": { unit_amount_cents: 4000, billing_mode: "payment", interval: null, name: "1984 Bauhaus GEM 3.5\" Woven Patch (+ 3\" Sticker)" },
  "PATCH-SKYWARD-KITE": { unit_amount_cents: 4000, billing_mode: "payment", interval: null, name: "Skyward GEM Kite 3.5\" Woven Patch (+ 3\" Sticker)" },
  "PATCH-NEUROGARDEN-ROSE": { unit_amount_cents: 4000, billing_mode: "payment", interval: null, name: "Neurogarden Rose & GEM 3.5\" Woven Patch (+ 3\" Sticker)" },
  "COLLECTOR-FULL-BOX": { unit_amount_cents: 9500, billing_mode: "payment", interval: null, name: "Full 9-Sisters Collector Box (Tracked US Mailer)" }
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
    if (request.method === "GET" && url.pathname === "/api/health") return jsonResp({ ok: true, service: "nuclide-checkout-worker/v1", skus: Object.keys(CATALOG).length }, 200, allowedOrigin);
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
