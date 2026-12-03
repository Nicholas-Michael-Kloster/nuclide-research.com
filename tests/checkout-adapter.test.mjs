import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(REPO_ROOT, "sisters-data.json");
const ADAPTER_PATH = path.join(REPO_ROOT, "shop", "checkout-adapter.js");
const SHOP_DIR = path.join(REPO_ROOT, "shop");

const require = createRequire(import.meta.url);

function loadSiteData() {
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

function loadCheckoutAdapter() {
  assert.ok(
    fs.existsSync(ADAPTER_PATH),
    `Expected checkout adapter at ${ADAPTER_PATH}`
  );
  const mod = require(ADAPTER_PATH);
  return mod.NuClideCheckout || mod.default || mod;
}

async function assertRejectedOrErrorResult(fn, label) {
  let result;
  try {
    result = await fn();
  } catch (_err) {
    return;
  }
  if (result && (result.ok === false || result.valid === false || Boolean(result.error))) {
    return;
  }
  assert.fail(`Expected rejection or error result for: ${label}`);
}

test("shop_catalog and research_index satisfy open-release free policy (only PATCH-* purchasable), schema, zero U+2014, and privacy invariants", () => {
  const rawJson = fs.readFileSync(DATA_PATH, "utf8");
  assert.equal(rawJson.includes("\u2014"), false, "sisters-data.json must contain zero U+2014 em dashes");

  const data = JSON.parse(rawJson);
  assert.ok(Array.isArray(data.shop_catalog), "shop_catalog must be an array");
  assert.equal(data.shop_catalog.length, 20, "shop_catalog must define all 20 SKUs (4 woven patches + 16 free open releases)");

  const seenSkus = new Set();
  const validModes = new Set(["free", "payment"]);
  let patchCount = 0;

  for (const item of data.shop_catalog) {
    assert.equal(typeof item.sku, "string");
    assert.ok(item.sku.trim().length > 0, "SKU must be non-empty");
    assert.equal(seenSkus.has(item.sku), false, `Duplicate SKU detected: ${item.sku}`);
    seenSkus.add(item.sku);

    assert.equal(
      Number.isInteger(item.unit_price_cents) && item.unit_price_cents >= 0,
      true,
      `Invalid unit_price_cents on ${item.sku}: ${item.unit_price_cents}`
    );
    assert.ok(validModes.has(item.billing_mode), `Invalid billing_mode on ${item.sku}: ${item.billing_mode}`);
    assert.equal(item.interval, null, `SKU ${item.sku} must have interval === null`);

    if (item.sku.startsWith("PATCH-")) {
      patchCount += 1;
      assert.equal(item.category, "patches", `Patch SKU ${item.sku} must be in patches category`);
      assert.ok(item.unit_price_cents > 0, `Patch patronage SKU ${item.sku} must have positive unit_price_cents`);
      assert.equal(item.billing_mode, "payment");
    } else {
      assert.equal(item.unit_price_cents, 0, `Non-patch SKU ${item.sku} must be 100% free (unit_price_cents === 0)`);
      assert.equal(item.billing_mode, "free", `Non-patch SKU ${item.sku} must have billing_mode === "free"`);
      assert.equal(JSON.stringify(item).includes("$"), false, `Free open-release SKU ${item.sku} must contain zero dollar price tags`);
    }

    const serializedItem = JSON.stringify(item).toLowerCase();
    assert.equal(serializedItem.includes("nicholas"), false, `Personal first-name leakage in ${item.sku}`);
    assert.equal(serializedItem.includes("kloster"), false, `Personal surname leakage in ${item.sku}`);
  }
  assert.equal(patchCount, 4, "Exactly 4 Woven Patch patronage SKUs expected");

  const openCore = data.shop_catalog.find((item) => item.sku === "ZOE-OPEN-CORE");
  assert.ok(openCore, "ZOE-OPEN-CORE must exist in shop_catalog");
  assert.equal(openCore.unit_price_cents, 0);
  assert.equal(openCore.billing_mode, "free");
  assert.equal(openCore.interval, null);

  assert.ok(Array.isArray(data.research_index), "research_index must be an array");
  assert.ok(data.research_index.length >= 10, "research_index must cover all 10 entries across 5 domains");
  const domains = new Set(data.research_index.map((entry) => entry.domain_key));
  for (const expectedDomain of ["cryptography", "os", "neurology", "ablation", "guided-vision"]) {
    assert.ok(domains.has(expectedDomain), `Missing domain in research_index: ${expectedDomain}`);
  }

  for (const entry of data.research_index) {
    const cleaned = JSON.stringify(entry)
      .replaceAll("KLOSTER-SPONGE-TREE-512", "CANONICAL-CIPHER-ID")
      .toLowerCase();
    assert.equal(cleaned.includes("nicholas"), false, `Personal first-name leakage in research entry ${entry.id}`);
    assert.equal(cleaned.includes("kloster"), false, `Personal surname leakage in research entry ${entry.id}`);
  }
});

test("canonicalJsonStringify is deterministic with ASCII-sorted keys", () => {
  const checkout = loadCheckoutAdapter();
  assert.equal(typeof checkout.canonicalJsonStringify, "function");

  const inputA = {
    zeta: 1,
    alpha: { d: true, b: [3, 2, 1], a: "ok", skip: undefined },
    beta: null
  };
  const inputB = {
    beta: null,
    alpha: { a: "ok", b: [3, 2, 1], d: true },
    zeta: 1
  };

  const outA = checkout.canonicalJsonStringify(inputA);
  const outB = checkout.canonicalJsonStringify(inputB);
  assert.equal(outA, '{"alpha":{"a":"ok","b":[3,2,1],"d":true},"beta":null,"zeta":1}');
  assert.equal(outA, outB);
});

test("pure-JS FIPS 180-4 SHA-384 matches WebCrypto and node:crypto bit-for-bit", async () => {
  const checkout = loadCheckoutAdapter();
  assert.equal(typeof checkout.sha384Bytes, "function");
  assert.equal(typeof checkout.sha384Hex, "function");

  const vectors = [
    "",
    "abc",
    "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
    "nuclide-order/v1|\u03b1\u03b2\u03b3|" + "Z".repeat(257)
  ];

  for (const text of vectors) {
    const encoded = new TextEncoder().encode(text);
    const nodeDigest = crypto.createHash("sha384").update(encoded).digest();
    const expectedHex = nodeDigest.toString("hex");
    const webDigest = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-384", encoded));

    const pureBytes = checkout.sha384Bytes(encoded);
    assert.ok(pureBytes instanceof Uint8Array, "sha384Bytes must return Uint8Array");
    assert.equal(pureBytes.length, 48);
    assert.equal(Buffer.from(pureBytes).toString("hex"), expectedHex);
    assert.equal(Buffer.from(webDigest).toString("hex"), expectedHex);

    assert.equal(checkout.sha384Hex(text), expectedHex);
    assert.equal(checkout.sha384Hex(encoded), expectedHex);
  }
});

// Dormant future paid fixture catalog verifying checkout-adapter security invariants when pricing is enabled later
const DORMANT_PAID_FIXTURE_CATALOG = [
  { sku: "ZOE-OPEN-CORE", name: "Zoe Open Core", unit_price_cents: 0, billing_mode: "free", interval: null },
  { sku: "ZOE-MOBILE-STORE", name: "Zoe Mobile Fixture", unit_price_cents: 499, billing_mode: "payment", interval: null },
  { sku: "CRYP-LAB-SOLO", name: "Lab Kit Fixture", unit_price_cents: 4900, billing_mode: "payment", interval: null },
  { sku: "ABLATION-PRO-ANNUAL", name: "Pro Annual Fixture", unit_price_cents: 14900, billing_mode: "subscription", interval: "year" },
  { sku: "CRYPTOGATE-TEAM-MO", name: "Team Monthly Fixture", unit_price_cents: 9900, billing_mode: "subscription", interval: "month" }
];

test("buildOfflineReceipt re-grounds tampered cart prices and verifyOfflineReceipt detects tampering", async () => {
  const checkout = loadCheckoutAdapter();

  const tamperedCart = [
    {
      sku: "ZOE-MOBILE-STORE",
      name: "Forged Cheap Edition",
      unit_price_cents: 1,
      qty: 1
    },
    {
      sku: "CRYP-LAB-SOLO",
      name: "Forged Free Lab",
      unit_price_cents: 0,
      qty: 2
    }
  ];

  const receiptResult = await checkout.buildOfflineReceipt(
    tamperedCart,
    { buyer_email: "verifier@example.com", delivery_notes: "Parity check" },
    DORMANT_PAID_FIXTURE_CATALOG
  );
  assert.notEqual(receiptResult?.ok, false, `Unexpected receipt failure: ${receiptResult?.error}`);
  const receipt = receiptResult?.receipt || receiptResult;

  assert.equal(receipt.contract, "nuclide-order/v1");
  assert.equal(receipt.currency, "USD");
  assert.equal(receipt.issuer, "NuClide Research");
  assert.equal(receipt.mode, "offline_receipt");
  assert.ok(typeof receipt.order_id === "string" && receipt.order_id.length > 0);
  assert.ok(typeof receipt.generated_at === "string" && receipt.generated_at.length > 0);
  assert.match(receipt.sha384_hex, /^[0-9a-f]{96}$/);
  assert.ok(
    typeof receipt.integrity_sri === "string" && receipt.integrity_sri.startsWith("sha384-"),
    "Receipt must include integrity_sri"
  );

  // Authoritative catalog prices: 499 * 1 + 4900 * 2 = 10299 cents
  assert.equal(receipt.subtotal_cents, 10299);
  assert.equal(receipt.items.length, 2);
  assert.equal(receipt.items[0].unit_price_cents, 499);
  assert.equal(receipt.items[1].unit_price_cents, 4900);

  const receiptSerialized = JSON.stringify(receipt).toLowerCase();
  assert.equal(receiptSerialized.includes("nicholas"), false);
  assert.equal(receiptSerialized.includes("kloster"), false);

  const okVerification = await checkout.verifyOfflineReceipt(receipt);
  assert.equal(okVerification.ok, true);
  assert.equal(okVerification.expected_sha384, receipt.sha384_hex);
  assert.equal(okVerification.actual_sha384, receipt.sha384_hex);

  // Tamper item price/qty
  const tamperedItemReceipt = structuredClone(receipt);
  tamperedItemReceipt.items[0].unit_price_cents = 1;
  const badItemCheck = await checkout.verifyOfflineReceipt(tamperedItemReceipt);
  assert.equal(badItemCheck.ok, false);

  // Tamper subtotal
  const tamperedSubtotalReceipt = structuredClone(receipt);
  tamperedSubtotalReceipt.subtotal_cents = 1;
  const badSubtotalCheck = await checkout.verifyOfflineReceipt(tamperedSubtotalReceipt);
  assert.equal(badSubtotalCheck.ok, false);

  // Tamper order_id
  const tamperedOrderReceipt = structuredClone(receipt);
  tamperedOrderReceipt.order_id = `${receipt.order_id}-tampered`;
  const badOrderCheck = await checkout.verifyOfflineReceipt(tamperedOrderReceipt);
  assert.equal(badOrderCheck.ok, false);
});

test("cart normalization and offline checkout reject empty carts, unknown SKUs, $0 open core, and mixed cadences", async () => {
  const checkout = loadCheckoutAdapter();

  await assertRejectedOrErrorResult(
    () => checkout.buildOfflineReceipt([], {}, DORMANT_PAID_FIXTURE_CATALOG),
    "empty cart"
  );
  await assertRejectedOrErrorResult(
    () => checkout.buildOfflineReceipt([{ sku: "UNKNOWN-SKU-999", qty: 1 }], {}, DORMANT_PAID_FIXTURE_CATALOG),
    "unknown SKU"
  );
  await assertRejectedOrErrorResult(
    () => checkout.buildOfflineReceipt([{ sku: "ZOE-OPEN-CORE", qty: 1 }], {}, DORMANT_PAID_FIXTURE_CATALOG),
    "$0 ZOE-OPEN-CORE in paid checkout"
  );
  await assertRejectedOrErrorResult(
    () => checkout.buildOfflineReceipt(
      [
        { sku: "ZOE-MOBILE-STORE", qty: 1 },
        { sku: "ABLATION-PRO-ANNUAL", qty: 1 }
      ],
      {},
      DORMANT_PAID_FIXTURE_CATALOG
    ),
    "mixed payment and subscription"
  );
  await assertRejectedOrErrorResult(
    () => checkout.buildOfflineReceipt(
      [
        { sku: "CRYPTOGATE-TEAM-MO", qty: 1 },
        { sku: "ABLATION-PRO-ANNUAL", qty: 1 }
      ],
      {},
      DORMANT_PAID_FIXTURE_CATALOG
    ),
    "mixed month and year subscription cadences"
  );
});

test("resolveAdapterConfig validates stripe_embedded and mor_overlay URLs strictly", () => {
  const checkout = loadCheckoutAdapter();
  assert.equal(typeof checkout.resolveAdapterConfig, "function");

  const validStripeUrls = [
    "https://checkout.nuclide-research.com/api",
    "http://127.0.0.1:8787",
    "http://localhost:8787"
  ];
  for (const url of validStripeUrls) {
    const cfg = checkout.resolveAdapterConfig({
      mode: "stripe_embedded",
      stripeWorkerUrl: url
    });
    assert.notEqual(cfg.ok, false, `Expected ${url} to be accepted`);
    assert.notEqual(cfg.valid, false, `Expected ${url} to be accepted`);
  }

  const invalidUrls = [
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "http://untrusted-remote.example.com/worker"
  ];
  for (const badUrl of invalidUrls) {
    let rejected = false;
    try {
      const cfg = checkout.resolveAdapterConfig({
        mode: "stripe_embedded",
        stripeWorkerUrl: badUrl
      });
      if (
        cfg &&
        (cfg.ok === false ||
          cfg.valid === false ||
          (Array.isArray(cfg.errors) && cfg.errors.length > 0) ||
          !cfg.stripeWorkerUrl)
      ) {
        rejected = true;
      }
    } catch (_err) {
      rejected = true;
    }
    assert.equal(rejected, true, `Expected unsafe stripeWorkerUrl to be rejected: ${badUrl}`);
  }

  const validMor = checkout.resolveAdapterConfig({
    mode: "mor_overlay",
    morProvider: "paddle",
    morVendorId: "vendor-12345",
    morCheckoutUrl: "https://checkout.paddle.com/checkout/custom/123"
  });
  assert.notEqual(validMor.ok, false);
  assert.notEqual(validMor.valid, false);

  for (const badMorUrl of invalidUrls) {
    let rejected = false;
    try {
      const cfg = checkout.resolveAdapterConfig({
        mode: "mor_overlay",
        morProvider: "lemonsqueezy",
        morVendorId: "store-1",
        morCheckoutUrl: badMorUrl
      });
      if (
        cfg &&
        (cfg.ok === false ||
          cfg.valid === false ||
          (Array.isArray(cfg.errors) && cfg.errors.length > 0) ||
          !cfg.morCheckoutUrl)
      ) {
        rejected = true;
      }
    } catch (_err) {
      rejected = true;
    }
    assert.equal(rejected, true, `Expected unsafe morCheckoutUrl to be rejected: ${badMorUrl}`);
  }
});

test("shop/index.html and shop/*.js contain zero raw card fields, zero inline handlers, zero CDNs, and zero U+2014", () => {
  assert.ok(fs.existsSync(SHOP_DIR), `Expected shop directory at ${SHOP_DIR}`);
  const shopFiles = fs.readdirSync(SHOP_DIR).filter((name) => /\.(html|js|css)$/i.test(name));
  assert.ok(shopFiles.includes("index.html"), "shop/index.html must exist");
  assert.ok(shopFiles.includes("checkout-adapter.js"), "shop/checkout-adapter.js must exist");
  assert.ok(shopFiles.includes("shop.js"), "shop/shop.js must exist");

  const forbiddenInputPattern =
    /<input\b[^>]*\b(?:name|id|autocomplete)\s*=\s*["'][^"']*(?:cc-number|cc-csc|cc-exp|cardnumber|card-number|cvv|cvc|pan)[^"']*["']/i;
  const inlineHandlerPattern = /\son[a-z]+\s*=/i;
  const externalCdnPattern = /<(?:script|link)\b[^>]*\b(?:src|href)\s*=\s*["'](?:https?:)?\/\//i;

  for (const fileName of shopFiles) {
    const content = fs.readFileSync(path.join(SHOP_DIR, fileName), "utf8");
    assert.equal(content.includes("\u2014"), false, `U+2014 em dash found in shop/${fileName}`);
    assert.equal(
      forbiddenInputPattern.test(content),
      false,
      `Forbidden raw card collection input found in shop/${fileName}`
    );
    if (fileName.endsWith(".html")) {
      assert.equal(
        inlineHandlerPattern.test(content),
        false,
        `Forbidden inline event handler found in shop/${fileName}`
      );
      assert.equal(
        externalCdnPattern.test(content),
        false,
        `Forbidden external CDN reference found in shop/${fileName}`
      );
    }
  }
});
