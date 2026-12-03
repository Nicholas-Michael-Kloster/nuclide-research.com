import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const CHROME_PATH = path.join(REPO_ROOT, "chrome.js");

test("chrome.js NuClideKit normalizeKitList does not pollute Object.prototype on __proto__/constructor/toString codes", () => {
  const chromeCode = fs.readFileSync(CHROME_PATH, "utf8");
  const store = {
    nuclide_research_kit_v5: JSON.stringify([
      { code: "__proto__", title: "Proto", qty: 1 },
      { code: "constructor", title: "Ctor", qty: 2 },
      { code: "toString", title: "ToStr", qty: 3 }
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
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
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

  const items = ctx.NuClideKit.getItems();
  ctx.NuClideKit.pinArtifact({ code: "hasOwnProperty", title: "HOP", qty: 1 });
  const afterItems = ctx.NuClideKit.getItems();

  const polluted = vm.runInContext("({}).qty !== undefined || ({}).title !== undefined", ctx);
  assert.equal(polluted, false, "Object.prototype must never be polluted by prototype-named artifact codes");
  assert.equal(items.length, 3, "Initial prototype-named codes should be stored safely in null-prototype map");
  assert.equal(afterItems.length, 4, "Pinned artifact should increment null-prototype map cleanly");
});

test("legacy payment worker and checkout adapter modules remain absent in pure open-research build", () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "workers")), false, "workers/ directory must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "shop", "checkout-adapter.js")), false, "shop/checkout-adapter.js must not exist");
});
