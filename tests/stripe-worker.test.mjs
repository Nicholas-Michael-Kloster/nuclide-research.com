import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKER_PATH = path.resolve(__dirname, "..", "workers", "stripe-checkout-worker.js");

const ALLOWED_ORIGIN = "https://nuclide-research.com";
const MOCK_GATEWAY_KEY = ["mock", "gateway", "key", "node24", "unit"].join("_");
const MOCK_PUBLISHABLE_KEY = ["pk", "test", "nuclide", "mock", "001"].join("_");
const WEBHOOK_SIGNING_INPUT = ["wh", "unit", "signing", "material", "2026"].join("_");

let workerCache = null;
async function loadWorker() {
  if (!workerCache) {
    assert.ok(fs.existsSync(WORKER_PATH), `Expected worker file at ${WORKER_PATH}`);
    const mod = await import(pathToFileURL(WORKER_PATH).href);
    workerCache = mod.default || mod;
  }
  return workerCache;
}

function makeMockEnv(overrides = {}) {
  return {
    ALLOWED_ORIGIN,
    STRIPE_SECRET_KEY: MOCK_GATEWAY_KEY,
    STRIPE_PUBLISHABLE_KEY: MOCK_PUBLISHABLE_KEY,
    STRIPE_WEBHOOK_SECRET: WEBHOOK_SIGNING_INPUT,
    ...overrides
  };
}

async function computeHmacSha256Hex(keyMaterial, payloadText) {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(keyMaterial),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await globalThis.crypto.subtle.sign("HMAC", key, enc.encode(payloadText));
  return Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function withMockedFetch(handler, fn) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = handler;
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      globalThis.fetch = originalFetch;
    });
}

test("OPTIONS preflight returns CORS headers scoped to ALLOWED_ORIGIN", async () => {
  const worker = await loadWorker();
  const res = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/checkout/session", {
      method: "OPTIONS",
      headers: { Origin: ALLOWED_ORIGIN }
    }),
    makeMockEnv()
  );

  assert.ok(res.status === 200 || res.status === 204, `Unexpected OPTIONS status: ${res.status}`);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ALLOWED_ORIGIN);
  const allowMethods = res.headers.get("Access-Control-Allow-Methods") || "";
  assert.ok(allowMethods.includes("POST") && allowMethods.includes("OPTIONS"));

  const untrustedRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/checkout/session", {
      method: "OPTIONS",
      headers: { Origin: "https://evil.example.com" }
    }),
    makeMockEnv()
  );
  assert.notEqual(
    untrustedRes.headers.get("Access-Control-Allow-Origin"),
    "https://evil.example.com",
    "Must never reflect untrusted Origin"
  );
});

test("GET /api/health returns 200 with catalog SKU count", async () => {
  const worker = await loadWorker();
  const res = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/health", {
      method: "GET"
    }),
    makeMockEnv()
  );

  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.ok(Number.isInteger(body.skus) && body.skus >= 20, `Expected >=20 paid SKUs, got ${body.skus}`);
});

test("POST /api/checkout/session rejects invalid SKUs, quantities, $0 open core, mixed cadences, untrusted URLs, and missing key", async () => {
  const worker = await loadWorker();
  const baseHeaders = {
    "Content-Type": "application/json",
    Origin: ALLOWED_ORIGIN
  };
  const validReturn = `${ALLOWED_ORIGIN}/shop/#checkout-return`;

  const invalidCases = [
    {
      name: "empty cart",
      env: makeMockEnv(),
      payload: { items: [], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "unknown SKU",
      env: makeMockEnv(),
      payload: { items: [{ sku: "DOES-NOT-EXIST", qty: 1 }], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "zero quantity",
      env: makeMockEnv(),
      payload: { items: [{ sku: "ZOE-MOBILE-STORE", qty: 0 }], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "negative quantity",
      env: makeMockEnv(),
      payload: { items: [{ sku: "ZOE-MOBILE-STORE", qty: -1 }], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "excessive quantity (>99)",
      env: makeMockEnv(),
      payload: { items: [{ sku: "ZOE-MOBILE-STORE", qty: 100 }], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "$0 ZOE-OPEN-CORE SKU",
      env: makeMockEnv(),
      payload: { items: [{ sku: "ZOE-OPEN-CORE", qty: 1 }], return_url: validReturn },
      expectedStatus: 400
    },
    {
      name: "mixed payment and subscription",
      env: makeMockEnv(),
      payload: {
        items: [
          { sku: "ZOE-MOBILE-STORE", qty: 1 },
          { sku: "ABLATION-PRO-ANNUAL", qty: 1 }
        ],
        return_url: validReturn
      },
      expectedStatus: 400
    },
    {
      name: "mixed month and year subscription cadence",
      env: makeMockEnv(),
      payload: {
        items: [
          { sku: "CRYPTOGATE-TEAM-MO", qty: 1 },
          { sku: "ABLATION-PRO-ANNUAL", qty: 1 }
        ],
        return_url: validReturn
      },
      expectedStatus: 400
    },
    {
      name: "untrusted return_url origin",
      env: makeMockEnv(),
      payload: {
        items: [{ sku: "ZOE-MOBILE-STORE", qty: 1 }],
        return_url: "https://evil.example.com/phish"
      },
      expectedStatus: 400
    },
    {
      name: "missing STRIPE_SECRET_KEY",
      env: makeMockEnv({ STRIPE_SECRET_KEY: "" }),
      payload: {
        items: [{ sku: "ZOE-MOBILE-STORE", qty: 1 }],
        return_url: validReturn
      },
      expectedStatus: 503
    }
  ];

  await withMockedFetch(
    async () => {
      throw new Error("Stripe upstream should not be called on rejected requests");
    },
    async () => {
      for (const tc of invalidCases) {
        const res = await worker.fetch(
          new Request("https://worker.nuclide-research.com/api/checkout/session", {
            method: "POST",
            headers: baseHeaders,
            body: JSON.stringify(tc.payload)
          }),
          tc.env
        );
        assert.equal(res.status, tc.expectedStatus, `Case "${tc.name}" expected ${tc.expectedStatus}, got ${res.status}`);
        const data = await res.json();
        assert.equal(data.ok, false, `Case "${tc.name}" must set ok=false`);
      }
    }
  );
});

test("POST /api/checkout/session supports embedded mode, hosted mode, subscriptions, and ignores client price tampering", async () => {
  const worker = await loadWorker();

  // 1. Embedded mode + client price tampering check
  let capturedForm = null;
  let capturedAuth = null;
  await withMockedFetch(
    async (url, init) => {
      assert.equal(url, "https://api.stripe.com/v1/checkout/sessions");
      capturedAuth = init.headers.Authorization || init.headers.authorization;
      capturedForm = new URLSearchParams(init.body);
      return new Response(
        JSON.stringify({
          id: "cs_test_embedded_001",
          client_secret: "cs_test_embedded_client_val_001",
          url: null
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
    async () => {
      const res = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: ALLOWED_ORIGIN
          },
          body: JSON.stringify({
            ui_mode: "embedded",
            return_url: `${ALLOWED_ORIGIN}/shop/#checkout-return`,
            items: [
              {
                sku: "CRYP-LAB-SOLO",
                qty: 2,
                unit_price_cents: 1,
                unit_amount: 1,
                price: 0
              }
            ]
          })
        }),
        makeMockEnv()
      );
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.ok, true);
      assert.equal(data.session_id, "cs_test_embedded_001");
      assert.equal(data.client_secret, "cs_test_embedded_client_val_001");
      assert.equal(data.publishable_key, MOCK_PUBLISHABLE_KEY);
    }
  );

  assert.equal(capturedAuth, `Bearer ${MOCK_GATEWAY_KEY}`);
  assert.equal(capturedForm.get("mode"), "payment");
  assert.equal(capturedForm.get("ui_mode"), "embedded");
  assert.equal(capturedForm.get("return_url"), `${ALLOWED_ORIGIN}/shop/#checkout-return`);
  assert.equal(capturedForm.has("success_url"), false);
  assert.equal(capturedForm.has("cancel_url"), false);
  assert.equal(capturedForm.get("line_items[0][price_data][unit_amount]"), "125000");
  assert.equal(capturedForm.get("line_items[0][quantity]"), "2");

  // 2. Hosted mode
  capturedForm = null;
  await withMockedFetch(
    async (_url, init) => {
      capturedForm = new URLSearchParams(init.body);
      return new Response(
        JSON.stringify({
          id: "cs_test_hosted_002",
          url: "https://checkout.stripe.com/c/pay/cs_test_hosted_002"
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
    async () => {
      const res = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: ALLOWED_ORIGIN
          },
          body: JSON.stringify({
            ui_mode: "hosted",
            success_url: `${ALLOWED_ORIGIN}/shop/#success`,
            cancel_url: `${ALLOWED_ORIGIN}/shop/#cancel`,
            items: [{ sku: "ZOE-MOBILE-STORE", qty: 1 }]
          })
        }),
        makeMockEnv()
      );
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.ok, true);
      assert.equal(data.session_id, "cs_test_hosted_002");
      assert.equal(data.checkout_url, "https://checkout.stripe.com/c/pay/cs_test_hosted_002");
    }
  );

  assert.equal(capturedForm.get("mode"), "payment");
  assert.equal(capturedForm.get("success_url"), `${ALLOWED_ORIGIN}/shop/#success`);
  assert.equal(capturedForm.get("cancel_url"), `${ALLOWED_ORIGIN}/shop/#cancel`);
  assert.equal(capturedForm.has("return_url"), false);
  assert.equal(capturedForm.get("line_items[0][price_data][unit_amount]"), "29500");

  // 3. Subscription SKU
  capturedForm = null;
  await withMockedFetch(
    async (_url, init) => {
      capturedForm = new URLSearchParams(init.body);
      return new Response(
        JSON.stringify({
          id: "cs_test_sub_003",
          client_secret: "cs_test_sub_client_003"
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
    async () => {
      const res = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: ALLOWED_ORIGIN
          },
          body: JSON.stringify({
            ui_mode: "embedded",
            return_url: `${ALLOWED_ORIGIN}/shop/#checkout-return`,
            items: [{ sku: "CRYPTOGATE-TEAM-MO", qty: 1 }]
          })
        }),
        makeMockEnv()
      );
      assert.equal(res.status, 200);
    }
  );

  assert.equal(capturedForm.get("mode"), "subscription");
  assert.equal(capturedForm.get("line_items[0][price_data][unit_amount]"), "150000");
  assert.equal(capturedForm.get("line_items[0][price_data][recurring][interval]"), "month");
});

test("POST /api/webhooks/stripe validates HMAC-SHA-256 without Origin, handles multi-v1=, and rejects tampering/stale/missing sigs", async () => {
  const worker = await loadWorker();
  const payload = JSON.stringify({
    id: "evt_unit_test_001",
    type: "checkout.session.completed",
    data: { object: { id: "cs_test_001", payment_status: "paid" } }
  });
  const nowSec = Math.floor(Date.now() / 1000);
  const validSig = await computeHmacSha256Hex(WEBHOOK_SIGNING_INPUT, `${nowSec}.${payload}`);

  // Single v1= signature with NO Origin header (server-to-server)
  const validRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${nowSec},v1=${validSig}`
      },
      body: payload
    }),
    makeMockEnv()
  );
  assert.equal(validRes.status, 200);

  // Multi-v1= rotation header (first stale/other key sig, second current valid sig)
  const multiSigRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${nowSec},v1=${"0".repeat(64)},v1=${validSig}`
      },
      body: payload
    }),
    makeMockEnv()
  );
  assert.equal(multiSigRes.status, 200);

  // Tampered body
  const tamperedRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${nowSec},v1=${validSig}`
      },
      body: payload.replace("paid", "unpaid")
    }),
    makeMockEnv()
  );
  assert.equal(tamperedRes.status, 400);

  // Expired timestamp (>300s)
  const expiredSec = nowSec - 305;
  const expiredSig = await computeHmacSha256Hex(WEBHOOK_SIGNING_INPUT, `${expiredSec}.${payload}`);
  const expiredRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${expiredSec},v1=${expiredSig}`
      },
      body: payload
    }),
    makeMockEnv()
  );
  assert.equal(expiredRes.status, 400);

  // Missing signature header
  const missingSigRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: payload
    }),
    makeMockEnv()
  );
  assert.equal(missingSigRes.status, 400);

  // Invalid signature
  const invalidSigRes = await worker.fetch(
    new Request("https://worker.nuclide-research.com/api/webhooks/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Stripe-Signature": `t=${nowSec},v1=${"a".repeat(64)}`
      },
      body: payload
    }),
    makeMockEnv()
  );
  assert.equal(invalidSigRes.status, 400);
});

test("GET /embed returns nonce-protected PCI-DSS Stripe embed host locked to ALLOWED_ORIGIN", async () => {
  const worker = await loadWorker();
  const res = await worker.fetch(
    new Request("https://worker.nuclide-research.com/embed", { method: "GET" }),
    makeMockEnv()
  );
  assert.equal(res.status, 200);
  assert.match(res.headers.get("Content-Type") || "", /^text\/html/i);
  assert.equal(res.headers.get("Cache-Control"), "no-store");
  assert.equal(res.headers.get("Referrer-Policy"), "no-referrer");
  const csp = res.headers.get("Content-Security-Policy") || "";
  assert.ok(csp.includes(`frame-ancestors ${ALLOWED_ORIGIN}`), `Expected frame-ancestors ${ALLOWED_ORIGIN}, got: ${csp}`);
  assert.ok(csp.includes("https://js.stripe.com"), "Expected Stripe.js allowlisted in /embed CSP");
  const nonceMatch = csp.match(/'nonce-([0-9a-f]{32})'/);
  assert.ok(nonceMatch, `Expected 32-hex CSP nonce, got: ${csp}`);
  const html = await res.text();
  assert.ok(html.includes(`nonce="${nonceMatch[1]}"`), "Inline script must carry matching CSP nonce");
  assert.ok(html.includes("nuclide:stripe-ready"), "Embed must signal readiness via postMessage");
  assert.ok(html.includes("nuclide:stripe-mount"), "Embed must accept credentials via origin-checked postMessage");
  assert.equal(html.includes(MOCK_GATEWAY_KEY), false, "Embed HTML must never leak STRIPE_SECRET_KEY");
});

test("GET /api/checkout/status validates session_id, checks origin, and returns masked confirmation fields", async () => {
  const worker = await loadWorker();

  // Bad session_id rejected without calling Stripe
  await withMockedFetch(
    async () => {
      throw new Error("Stripe upstream must not be called on invalid session_id");
    },
    async () => {
      const badRes = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/status?session_id=../../evil", {
          method: "GET",
          headers: { Origin: ALLOWED_ORIGIN }
        }),
        makeMockEnv()
      );
      assert.equal(badRes.status, 400);
      const badOrigin = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/status?session_id=cs_test_abc123", {
          method: "GET",
          headers: { Origin: "https://evil.example.com" }
        }),
        makeMockEnv()
      );
      assert.equal(badOrigin.status, 403);
    }
  );

  // Valid paid session returns safe masked payload (no client_secret or raw email)
  await withMockedFetch(
    async (url, init) => {
      assert.equal(url, "https://api.stripe.com/v1/checkout/sessions/cs_test_abc123");
      assert.equal(init.method, "GET");
      assert.equal(init.headers.Authorization, `Bearer ${MOCK_GATEWAY_KEY}`);
      return new Response(
        JSON.stringify({
          id: "cs_test_abc123",
          status: "complete",
          payment_status: "paid",
          amount_total: 4900,
          currency: "usd",
          client_secret: "cs_test_secret_must_not_leak",
          customer_details: { email: "buyer@example.com" }
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
    async () => {
      const okRes = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/status?session_id=cs_test_abc123", {
          method: "GET",
          headers: { Origin: ALLOWED_ORIGIN }
        }),
        makeMockEnv()
      );
      assert.equal(okRes.status, 200);
      const data = await okRes.json();
      assert.equal(data.ok, true);
      assert.equal(data.status, "complete");
      assert.equal(data.payment_status, "paid");
      assert.equal(data.amount_total, 4900);
      assert.equal(data.customer_email_masked, "bu***@example.com");
      assert.equal("client_secret" in data, false, "Status endpoint must never return client_secret");
    }
  );
});
