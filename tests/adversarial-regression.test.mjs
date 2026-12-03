import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const WORKER_PATH = path.join(REPO_ROOT, "workers", "stripe-checkout-worker.js");
const CHROME_PATH = path.join(REPO_ROOT, "chrome.js");

test("Worker POST /api/checkout/session rejects Object.prototype key SKUs with HTTP 400 without calling Stripe", async () => {
  const mod = await import(pathToFileURL(WORKER_PATH).href);
  const worker = mod.default || mod;
  const origFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls += 1;
    return new Response(JSON.stringify({ id: "cs_unexpected" }), { status: 200 });
  };
  try {
    const env = {
      ALLOWED_ORIGIN: "https://nuclide-research.com",
      STRIPE_SECRET_KEY: ["mock", "gateway", "key", "reg", "01"].join("_"),
      STRIPE_PUBLISHABLE_KEY: ["pk", "test", "reg", "01"].join("_")
    };
    for (const weirdSku of ["__proto__", "constructor", "toString", "valueOf", "hasOwnProperty"]) {
      const res = await worker.fetch(
        new Request("https://worker.nuclide-research.com/api/checkout/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Origin: "https://nuclide-research.com"
          },
          body: JSON.stringify({
            items: [{ sku: weirdSku, qty: 1 }],
            return_url: "https://nuclide-research.com/shop/#checkout"
          })
        }),
        env
      );
      assert.equal(res.status, 400, `Prototype key SKU "${weirdSku}" must return HTTP 400, got ${res.status}`);
      const body = await res.json();
      assert.equal(body.ok, false);
    }
    assert.equal(upstreamCalls, 0, "Stripe upstream must never be called for prototype-key SKUs");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("chrome.js NuClideCart normalizeCartList does not pollute Object.prototype on __proto__/toString SKUs", () => {
  const chromeCode = fs.readFileSync(CHROME_PATH, "utf8");
  const store = {
    nuclide_shop_cart_v1: JSON.stringify([
      { sku: "__proto__", name: "Proto", unit_price_cents: 100, qty: 1 },
      { sku: "toString", name: "ToStr", unit_price_cents: 100, qty: 2 }
    ])
  };
  const fakeDoc = {
    readyState: "complete",
    currentScript: { getAttribute: (a) => (a === "src" ? "./chrome.js" : null) },
    documentElement: {
      attrs: {},
      getAttribute(k) { return this.attrs[k] || null; },
      setAttribute(k, v) { this.attrs[k] = String(v); }
    },
    body: {
      attrs: {},
      getAttribute(k) { return this.attrs[k] || null; },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      appendChild() {}
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {},
    createElement: (tag) => ({
      tagName: tag.toUpperCase(),
      attrs: {},
      classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] || null; },
      appendChild() {},
      addEventListener() {}
    })
  };
  const fakeWin = {
    location: { pathname: "/index.html", protocol: "file:" },
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    },
    dispatchEvent: () => {},
    addEventListener: () => {},
    requestAnimationFrame: (fn) => fn(),
    setTimeout
  };
  fakeWin.window = fakeWin;
  fakeWin.document = fakeDoc;
  fakeWin.CustomEvent = function () {};
  const ctx = vm.createContext(fakeWin);
  vm.runInContext(chromeCode, ctx);

  const items = ctx.NuClideCart.getItems();
  const polluted = vm.runInContext("({}).qty !== undefined", ctx);
  assert.equal(polluted, false, "Object.prototype.qty must never be polluted by __proto__ SKU in localStorage");
  assert.equal(items.length, 2, "Prototype-named SKUs should be stored safely in null-prototype map");
});
