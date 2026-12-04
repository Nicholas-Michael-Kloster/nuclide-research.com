import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const CHROME_PATH = path.join(REPO_ROOT, "chrome.js");

function computeMerkleRootSha384(leaves) {
  if (leaves.length === 0) {
    return crypto.createHash("sha384").update(Buffer.from("nuclide-site-empty/v1", "utf8")).digest("hex");
  }
  let level = leaves.map((leaf) =>
    crypto.createHash("sha384").update(Buffer.from(`nuclide-site-leaf/v1\n${leaf.path}\n${leaf.sha384}`, "utf8")).digest()
  );
  const prefix = Buffer.from("nuclide-site-node/v1:", "utf8");
  while (level.length > 1) {
    if (level.length % 2 === 1) {
      level.push(level[level.length - 1]);
    }
    const next = [];
    for (let i = 0; i < level.length; i += 2) {
      next.push(crypto.createHash("sha384").update(Buffer.concat([prefix, level[i], level[i + 1]])).digest());
    }
    level = next;
  }
  return level[0].toString("hex");
}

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

test("legacy payment worker, shop, checkout adapter, and raw book/phone reference directories remain absent", () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "workers")), false, "workers/ directory must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "shop")), false, "shop/ directory must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "shop", "checkout-adapter.js")), false, "shop/checkout-adapter.js must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "phone_ideas")), false, "phone_ideas/ must never enter repository");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "phone_books")), false, "phone_books/ must never enter repository");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "phone_9sisters")), false, "phone_9sisters/ must never enter repository");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "page_breaks")), false, "page_breaks/ raw phone folder must never enter repository");
});

test("search-index.json and sitemap.xml are well-formed, include /portfolio/, exclude /shop/ and pricing", () => {
  const searchRaw = fs.readFileSync(path.join(REPO_ROOT, "search-index.json"), "utf8");
  assert.equal(searchRaw.includes("\u2014"), false, "search-index.json must contain zero U+2014");
  const searchJson = JSON.parse(searchRaw);
  assert.ok(Array.isArray(searchJson.entries) && searchJson.entries.length > 0, "search-index.json must contain non-empty entries array");
  assert.equal(searchJson.html_page_count, 22, "search-index.json html_page_count must be 22");
  assert.equal(/portfolio\/index\.html/i.test(searchRaw), true, "search-index.json must reference portfolio/index.html");
  assert.equal(/nick\/index\.html/i.test(searchRaw), true, "search-index.json must reference nick/index.html");
  assert.equal(/couture\/index\.html/i.test(searchRaw), true, "search-index.json must reference couture/index.html");
  assert.equal(/\bqemu\b/i.test(searchRaw), true, "search-index.json must contain 'qemu'");
  const expectedPages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "tests" && entry.name !== "node_modules") {
      const candidate = path.join(entry.name, "index.html");
      if (fs.existsSync(path.join(REPO_ROOT, candidate))) {
        expectedPages.push(candidate);
      }
    }
  }
  const indexedHrefs = new Set(searchJson.entries.map((e) => String(e.href || e.url || "").split("#")[0].replace(/^\.\//, "")));
  for (const p of expectedPages) {
    assert.ok(indexedHrefs.has(p), `search-index.json must index HTML page: ${p}`);
  }
  assert.equal(/\/shop\//i.test(searchRaw), false, "search-index.json must not reference /shop/");
  assert.equal(/#buy|Ablation Perpetual|\$500\s+one-time|orders@/i.test(searchRaw), false, "search-index.json must not contain legacy pricing, orders@, or #buy");
  for (const entry of searchJson.entries) {
    for (const field of ["title", "summary", "description", "subtitle"]) {
      if (typeof entry[field] === "string") {
        assert.equal(/\.\.\.\s*$/.test(entry[field].trim()), false, `search-index.json entry ${entry.url || entry.title} has truncated '...' in ${field}`);
      }
    }
  }

  const sitemapRaw = fs.readFileSync(path.join(REPO_ROOT, "sitemap.xml"), "utf8");
  assert.equal(sitemapRaw.includes("\u2014"), false, "sitemap.xml must contain zero U+2014");
  assert.equal(/\/portfolio\//i.test(sitemapRaw), true, "sitemap.xml must include /portfolio/");
  assert.equal(/\/shop\//i.test(sitemapRaw), false, "sitemap.xml must not contain /shop/");
});

test("integrity.json and SHA256SUMS.site match live site files and SHA-384 binary Merkle root with all 22 CSP pages", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "integrity.json"), "utf8"));
  assert.equal(manifest.contract, "nuclide-site-integrity/v1");
  assert.equal(manifest.hash_algorithm, "SHA-384");
  assert.equal(manifest.file_count, manifest.files.length);
  assert.equal(manifest.security_audit.passed, true);
  assert.equal(manifest.security_audit.csp_checked_pages.length, 22);
  assert.equal(manifest.security_audit.csp_missing_pages.length, 0);

  const sorted = [...manifest.files].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const computedRoot = computeMerkleRootSha384(sorted);
  assert.equal(computedRoot, manifest.merkle_root_sha384, "integrity.json merkle_root_sha384 mismatch");

  const sumsLines = fs
    .readFileSync(path.join(REPO_ROOT, "SHA256SUMS.site"), "utf8")
    .trim()
    .split(/\r?\n/)
    .filter(Boolean);
  assert.equal(sumsLines.length, manifest.files.length, "SHA256SUMS.site entry count must match integrity.json");

  const sumsMap = new Map();
  for (const line of sumsLines) {
    const m = /^([0-9a-f]{64})\s\s(.+)$/.exec(line);
    assert.ok(m, `Malformed SHA256SUMS.site line: ${line}`);
    sumsMap.set(m[2], m[1]);
  }

  for (const entry of manifest.files) {
    const full = path.join(REPO_ROOT, entry.path);
    assert.ok(fs.existsSync(full), `integrity.json references missing file: ${entry.path}`);
    const raw = fs.readFileSync(full);
    const sha256 = crypto.createHash("sha256").update(raw).digest("hex");
    const sha384 = crypto.createHash("sha384").update(raw).digest("hex");
    const sri = "sha384-" + crypto.createHash("sha384").update(raw).digest("base64");
    assert.equal(raw.length, entry.size_bytes, `Size mismatch for ${entry.path}`);
    assert.equal(sha256, entry.sha256, `SHA-256 mismatch for ${entry.path}`);
    assert.equal(sha384, entry.sha384, `SHA-384 mismatch for ${entry.path}`);
    assert.equal(sri, entry.sri, `SRI mismatch for ${entry.path}`);
    assert.equal(sumsMap.get(entry.path), sha256, `SHA256SUMS.site mismatch for ${entry.path}`);
  }
});
