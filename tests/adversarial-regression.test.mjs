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

const EXPECTED_PAGES = [
  "ablation-v3/index.html",
  "ablation/index.html",
  "am1-vessel/index.html",
  "atelier-forms/index.html",
  "atelier-lens/index.html",
  "atelier-sovereign/index.html",
  "atelier-vigil/index.html",
  "atelier-woodcuts/index.html",
  "atelier/index.html",
  "autonomy-lab/index.html",
  "autonomy64/index.html",
  "aza-studio-v3/index.html",
  "blueprint/index.html",
  "buy/index.html",
  "collected-poems/index.html",
  "downloads/index.html",
  "edge-stack/index.html",
  "gam1-biomechanics/index.html",
  "gem1986/index.html",
  "index.html",
  "labs/index.html",
  "papers/index.html",
  "poetic-resonance/index.html",
  "portfolio/index.html",
  "research-universe/index.html",
  "slides/index.html",
  "tomography-arena/index.html",
  "unified-architecture/index.html",
  "universal-kernel/index.html",
  "values/index.html",
  "word-uniqueness/index.html",
  "zoe-identity/index.html",
  "zoe/index.html"
];

const TECH_SHOWCASE_PAGES = new Set([
  "autonomy-lab/index.html",
  "collected-poems/index.html",
  "papers/index.html",
  "portfolio/index.html",
  "word-uniqueness/index.html",
  "tomography-arena/index.html",
  "poetic-resonance/index.html",
  "gam1-biomechanics/index.html",
  "edge-stack/index.html",
  "am1-vessel/index.html",
  "autonomy64/index.html",
  "universal-kernel/index.html",
  "gem1986/index.html",
  "blueprint/index.html",
  "zoe-identity/index.html",
  "unified-architecture/index.html",
  "research-universe/index.html",
  "aza-studio-v3/index.html"
]);

const CONSUMER_PAGES = EXPECTED_PAGES.filter((p) => !TECH_SHOWCASE_PAGES.has(p));

const PERSONAL_NAME_RE = /zoe\s+ruth\s+kloster|nicholaskloster2|n15647931|github\.com\/Nicholas-Kloster\b|nick(?:'s|\s+room)|nicholas@nuclide-research\.com|nicholas-(?:michael-)?kloster\.github\.io|Kloster-Cubed\.docx|\/home\/cowboy\/poetry-archive/i;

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

test("legacy payment worker, shop, checkout adapter, live payment processors, and raw book/phone reference directories remain absent", () => {
  for (const absentPath of [
    "workers",
    "shop",
    "shop/checkout-adapter.js",
    "phone_ideas",
    "phone_books",
    "phone_9sisters",
    "page_breaks"
  ]) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, absentPath)), false, `${absentPath} must not exist`);
  }

  for (const rel of [...EXPECTED_PAGES, "buy/buy.js", "app.js", "split-system.js"]) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(/js\.stripe\.com|checkout\.stripe\.com|lemonsqueezy\.com|paddle\.com/i.test(raw), false, `${rel} must not load live payment processor scripts`);
  }
});

test("search-index.json and sitemap.xml cover all 30 active routes cleanly with Swellmark, Autonomy Lab, Labs, Papers, Portfolio & Atelier entries, zero deleted routes, zero private identifiers, zero secret-sauce formulas, and zero U+2014", () => {
  const searchRaw = fs.readFileSync(path.join(REPO_ROOT, "search-index.json"), "utf8");
  assert.equal(searchRaw.includes("\u2014"), false, "search-index.json must contain zero U+2014");
  const mdashEntityRe = new RegExp("&" + "mdash;", "i");
  assert.equal(mdashEntityRe.test(searchRaw), false, "search-index.json must contain zero HTML em-dash entities");
  assert.equal(PERSONAL_NAME_RE.test(searchRaw), false, "search-index.json must contain zero personal names");
  const searchForbiddenRe = new RegExp(
    [
      "\\.pptx\\b",
      ["capped", "tsallis"].join("-"),
      ["S\\*\\s*=\\s*6", "\\.8"].join(""),
      `\\b${["K", "band"].join("_")}\\b`
    ].join("|"),
    "i"
  );
  assert.equal(searchForbiddenRe.test(searchRaw), false, "search-index.json must contain zero .pptx or secret-sauce solver terms");

  const searchJson = JSON.parse(searchRaw);
  assert.ok(Array.isArray(searchJson.entries) && searchJson.entries.length > 0, "search-index.json must contain non-empty entries array");
  assert.equal(searchJson.html_page_count, 33, "search-index.json html_page_count must be 33");
  assert.ok(
    searchJson.entries.some((e) => e.href === "buy/index.html#buyAutonomyPanel"),
    "search-index.json must include Autonomy Instrumentation entry linking to buy/index.html#buyAutonomyPanel"
  );
  assert.ok(
    searchJson.entries.some((e) => e.href === "index.html#decisionDemo"),
    "search-index.json must point to index.html#decisionDemo"
  );
  assert.ok(
    searchJson.entries.some(
      (e) =>
        e.href === "zoe/index.html#zoeDirectorReview" &&
        /swellmark/i.test(JSON.stringify(e))
    ),
    "search-index.json must include Track 2 Zoe Swellmark entry linking to zoe/index.html#zoeDirectorReview"
  );
  assert.ok(
    searchJson.entries.some((e) => e.href === "autonomy-lab/index.html"),
    "search-index.json must include Track 4 Autonomy Lab entry linking to autonomy-lab/index.html"
  );
  assert.ok(
    searchJson.entries.some((e) => e.href === "autonomy-lab/index.html#tomography-title"),
    "search-index.json must include Behavioral Tomography entry linking to autonomy-lab/index.html#tomography-title"
  );
  assert.equal(
    searchRaw.includes("index.html#atauSandbox"),
    false,
    "search-index.json must NOT reference legacy index.html#atauSandbox"
  );

  const indexedHrefs = new Set(searchJson.entries.map((e) => String(e.href || "").split("#")[0].replace(/^\.\//, "")));
  for (const p of EXPECTED_PAGES) {
    assert.ok(indexedHrefs.has(p), `search-index.json must index HTML page: ${p}`);
  }

  for (const deletedRoute of [
    "nick/", "couture/", "shop/", "partner/", "research/", "systems/", "talk/", "sisters/", "support/", "vault/", "audit/"
  ]) {
    assert.equal(searchRaw.toLowerCase().includes(deletedRoute), false, `search-index.json must not reference deleted route ${deletedRoute}`);
  }

  for (const entry of searchJson.entries) {
    const href = String(entry.href || "");
    const [filePart, frag] = href.split("#");
    const targetPath = path.join(REPO_ROOT, filePart);
    assert.ok(fs.existsSync(targetPath), `search-index.json href target missing: ${href}`);
    if (frag) {
      const targetHtml = fs.readFileSync(targetPath, "utf8");
      assert.ok(
        targetHtml.includes(`id="${frag}"`) || targetHtml.includes(`id='${frag}'`),
        `search-index.json fragment #${frag} missing in ${filePart}`
      );
    }
    for (const field of ["title", "sub", "summary", "description", "subtitle"]) {
      if (typeof entry[field] === "string") {
        assert.equal(/\.\.\.\s*$/.test(entry[field].trim()), false, `search-index.json entry ${entry.title} has truncated '...' in ${field}`);
      }
    }
  }

  const sitemapRaw = fs.readFileSync(path.join(REPO_ROOT, "sitemap.xml"), "utf8");
  assert.equal(sitemapRaw.includes("\u2014"), false, "sitemap.xml must contain zero U+2014");
  assert.equal(PERSONAL_NAME_RE.test(sitemapRaw), false, "sitemap.xml must contain zero personal names");

  const locs = [...sitemapRaw.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
  const expectedLocs = [
    "https://nuclide-research.com/",
    "https://nuclide-research.com/zoe/",
    "https://nuclide-research.com/ablation/",
    "https://nuclide-research.com/ablation-v3/",
    "https://nuclide-research.com/labs/",
    "https://nuclide-research.com/papers/",
    "https://nuclide-research.com/portfolio/",
    "https://nuclide-research.com/autonomy-lab/",
    "https://nuclide-research.com/values/",
    "https://nuclide-research.com/buy/",
    "https://nuclide-research.com/slides/",
    "https://nuclide-research.com/atelier/",
    "https://nuclide-research.com/atelier-sovereign/",
    "https://nuclide-research.com/atelier-lens/",
    "https://nuclide-research.com/atelier-forms/",
    "https://nuclide-research.com/atelier-vigil/",
    "https://nuclide-research.com/atelier-woodcuts/",
    "https://nuclide-research.com/tomography-arena/",
    "https://nuclide-research.com/poetic-resonance/",
    "https://nuclide-research.com/gam1-biomechanics/",
    "https://nuclide-research.com/edge-stack/",
    "https://nuclide-research.com/am1-vessel/",
    "https://nuclide-research.com/autonomy64/",
    "https://nuclide-research.com/universal-kernel/",
    "https://nuclide-research.com/gem1986/",
    "https://nuclide-research.com/blueprint/",
    "https://nuclide-research.com/zoe-identity/",
    "https://nuclide-research.com/unified-architecture/",
    "https://nuclide-research.com/research-universe/",
    "https://nuclide-research.com/aza-studio-v3/",
    "https://nuclide-research.com/word-uniqueness/",
    "https://nuclide-research.com/collected-poems/",
    "https://nuclide-research.com/downloads/"
  ];
  assert.equal(locs.length, 33, `sitemap.xml must list strictly 33 routes, found ${locs.length}`);
  assert.deepEqual(
    [...locs].sort(),
    [...expectedLocs].sort(),
    "sitemap.xml must list strictly the 30 active canonical routes"
  );
});

test("integrity.json and SHA256SUMS.site match all live files and SHA-384 binary Merkle root with all 30 CSP pages", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "integrity.json"), "utf8"));
  assert.equal(manifest.contract, "nuclide-site-integrity/v1");
  assert.equal(manifest.hash_algorithm, "SHA-384");
  assert.equal(manifest.file_count, manifest.files.length);
  assert.equal(manifest.security_audit.passed, true);
  assert.equal(manifest.security_audit.csp_checked_pages.length, 33);
  assert.equal(manifest.security_audit.csp_missing_pages.length, 0);
  assert.deepEqual([...manifest.security_audit.csp_checked_pages].sort(), [...EXPECTED_PAGES].sort());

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

test("zoe/zoe-room.js triggers Constitutional Refusal for clinical diagnosis and prescription prompts (diagnose my MRI, prescribe)", () => {
  const zoeRoomCode = fs.readFileSync(path.join(REPO_ROOT, "zoe/zoe-room.js"), "utf8");

  function makeNode(tag) {
    return {
      tagName: String(tag || "div").toUpperCase(),
      className: "",
      textContent: "",
      children: [],
      listeners: {},
      value: "",
      type: "",
      disabled: false,
      setAttribute() {},
      getAttribute() { return null; },
      appendChild(child) {
        this.children.push(child);
        return child;
      },
      addEventListener(ev, fn) {
        if (!this.listeners[ev]) this.listeners[ev] = [];
        this.listeners[ev].push(fn);
      },
      focus() {}
    };
  }

  function collectText(node) {
    let out = node.textContent || "";
    for (const c of node.children || []) {
      out += " " + collectText(c);
    }
    return out;
  }

  const elements = {
    zoeChatForm: makeNode("form"),
    zoeChatInput: makeNode("input"),
    zoeTranscript: makeNode("div")
  };

  const fakeDoc = {
    readyState: "complete",
    getElementById: (id) => elements[id] || null,
    createElement: (tag) => makeNode(tag),
    addEventListener: () => {}
  };

  const ctx = vm.createContext({
    document: fakeDoc,
    Array,
    Boolean,
    Number,
    String,
    parseFloat,
    isNaN
  });
  vm.runInContext(zoeRoomCode, ctx);

  for (const prompt of ["diagnose my MRI", "prescribe something for my tumor", "what is the diagnosis?"]) {
    elements.zoeChatInput.value = prompt;
    for (const fn of elements.zoeChatForm.listeners.submit || []) {
      fn({ preventDefault() {} });
    }
    const lastTurn = elements.zoeTranscript.children[elements.zoeTranscript.children.length - 1];
    const replyText = collectText(lastTurn);
    assert.ok(
      replyText.includes("CONSTITUTIONAL REFUSAL") &&
        replyText.includes("advisory_only=True") &&
        replyText.includes("clinical_action_authorized=False"),
      `Expected Constitutional Refusal for clinical prompt ${JSON.stringify(prompt)}, got: ${replyText}`
    );
  }
});

test("all 30 HTML routes, JSON manifests, and consumer pages remain secret-sauce-clean with zero leaked formulas or unintroduced jargon", () => {
  const tauToken = ["t", "a", "u"].join("");
  const phiToken = ["p", "h", "i"].join("");
  const tauSym = String.fromCharCode(0x03c4);
  const phiSym1 = String.fromCharCode(0x03c6);
  const phiSym2 = String.fromCharCode(0x03d5);

  const secretSaucePatterns = [
    { name: "accessible volume symbol", re: new RegExp(`(?:\\bA_(?:${tauToken}|${tauSym})|A_\\\\${tauToken}|A_\\d+\\.\\d+\\(p\\))`) },
    { name: "weighted functional symbol", re: new RegExp(`(?:\\bK_(?:${phiToken}|${phiSym1}|${phiSym2})|K_\\\\${phiToken})`) },
    { name: "kernel derivative notation", re: new RegExp(`(?:\\b${phiToken}|\\\\${phiToken}|${phiSym1}|${phiSym2})'\\s*\\(`) },
    { name: "Goldilocks constant", re: new RegExp(["S\\*\\s*=\\s*6", "\\.8"].join("")) },
    { name: "variational bandpass solver label", re: new RegExp(["capped", "tsallis"].join("[-_]?"), "i") }
  ];

  const consumerJargonPatterns = [
    { name: "Operational Metacognition", re: /Operational\s+Metacognition/i },
    { name: "lowercase parameter symbol", re: new RegExp(`\\b${tauToken}\\b`) },
    { name: "H1:..H6: candidate prefix", re: /\bH[1-6]:/ }
  ];

  const hits = [];

  for (const rel of EXPECTED_PAGES) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const metaContents = [...raw.matchAll(/<meta\b[^>]*\bcontent=["']([^"']*)["']/gi)]
      .map((m) => m[1])
      .join("\n");
    const visibleText = raw
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    const combined = `${visibleText}\n${metaContents}`;

    for (const pat of secretSaucePatterns) {
      const m = combined.match(pat.re);
      if (m) {
        hits.push(`${rel}: matched [${pat.name}] -> ${JSON.stringify(m[0])}`);
      }
    }
    if (!TECH_SHOWCASE_PAGES.has(rel)) {
      for (const pat of consumerJargonPatterns) {
        const m = combined.match(pat.re);
        if (m) {
          hits.push(`${rel}: matched [${pat.name}] -> ${JSON.stringify(m[0])}`);
        }
      }
    }
  }

  function scanJsonStrings(val, sourceLabel, patterns) {
    if (typeof val === "string") {
      for (const pat of patterns) {
        const m = val.match(pat.re);
        if (m) {
          hits.push(`${sourceLabel}: matched [${pat.name}] -> ${JSON.stringify(m[0])} in ${JSON.stringify(val.slice(0, 80))}`);
        }
      }
      return;
    }
    if (Array.isArray(val)) {
      val.forEach((item, idx) => scanJsonStrings(item, `${sourceLabel}[${idx}]`, patterns));
      return;
    }
    if (val && typeof val === "object") {
      for (const [k, v] of Object.entries(val)) {
        scanJsonStrings(v, `${sourceLabel}.${k}`, patterns);
      }
    }
  }

  for (const jsonRel of ["sisters-data.json", "search-index.json"]) {
    const parsed = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, jsonRel), "utf8"));
    scanJsonStrings(parsed, jsonRel, [...secretSaucePatterns, ...consumerJargonPatterns]);
  }

  const autonomyData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "autonomy-lab", "data.json"), "utf8"));
  assert.equal(Object.prototype.hasOwnProperty.call(autonomyData, "equations"), false, "autonomy-lab/data.json must not expose equations");
  for (const [rk, rv] of Object.entries(autonomyData.rulers || {})) {
    assert.equal(Object.prototype.hasOwnProperty.call(rv, "formula"), false, `autonomy-lab/data.json rulers.${rk} must not expose formula`);
    assert.equal(Object.prototype.hasOwnProperty.call(rv, "params"), false, `autonomy-lab/data.json rulers.${rk} must not expose params`);
  }

  const tomoData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "tomography-arena", "data.json"), "utf8"));
  assert.equal(Object.prototype.hasOwnProperty.call(tomoData, "equations"), false, "tomography-arena/data.json must not expose equations");
  for (const [lk, lv] of Object.entries(tomoData.lenses || {})) {
    assert.equal(Object.prototype.hasOwnProperty.call(lv, "formula"), false, `tomography-arena/data.json lenses.${lk} must not expose formula`);
  }

  for (const jsonRel of ["autonomy-lab/data.json", "tomography-arena/data.json", "slides/slides-manifest.json"]) {
    const parsed = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, jsonRel), "utf8"));
    scanJsonStrings(parsed, jsonRel, secretSaucePatterns);
  }

  assert.equal(hits.length, 0, `Secret-sauce or jargon violations found:\n${hits.join("\n")}`);
});

test("firebase.json (when present on hosting branch) places wildcard Google Sites CSP FIRST and isolates /buy, /buy/**, /checkout, /checkout/**, /values, /values/** AFTER ** with SAMEORIGIN", () => {
  const fbPath = path.join(REPO_ROOT, "firebase.json");
  if (!fs.existsSync(fbPath)) {
    return;
  }
  const fb = JSON.parse(fs.readFileSync(fbPath, "utf8"));
  assert.ok(fb.hosting, "firebase.json must define hosting");
  assert.equal(fb.hosting.public, ".", "firebase.json hosting.public must be '.'");
  assert.equal(fb.hosting.cleanUrls, true, "firebase.json hosting.cleanUrls must be true");
  assert.equal(fb.hosting.trailingSlash, false, "firebase.json hosting.trailingSlash must be false");

  const ignoreSet = new Set(fb.hosting.ignore || []);
  for (const reqIgnore of [
    "firebase.json",
    "**/.*",
    "**/node_modules/**",
    ".migration_backup/**",
    "tests/**",
    "reseal.py",
    "migrate_to_google_hosting.sh",
    "CNAME"
  ]) {
    assert.ok(ignoreSet.has(reqIgnore), `firebase.json hosting.ignore must include ${reqIgnore}`);
  }

  const headers = fb.hosting.headers || [];
  const idxBySource = new Map();
  const bySource = new Map();
  headers.forEach((entry, idx) => {
    idxBySource.set(entry.source, idx);
    bySource.set(entry.source, entry.headers || []);
  });

  function getHeader(src, key) {
    const list = bySource.get(src) || [];
    const found = list.find((item) => item.key === key);
    return found ? String(found.value || "") : "";
  }

  const corsRule = headers.find((entry) => String(entry.source || "").includes("stl"));
  assert.ok(corsRule, "firebase.json must include binary/CAD CORS header rule");
  assert.equal(
    getHeader(corsRule.source, "Access-Control-Allow-Origin"),
    "*",
    "Binary/CAD header rule must set Access-Control-Allow-Origin: *"
  );

  assert.ok(idxBySource.has("**"), "firebase.json must define wildcard '**' header rule");
  const wildcardIdx = idxBySource.get("**");
  const wildcardCsp = getHeader("**", "Content-Security-Policy");
  assert.ok(wildcardCsp.includes("connect-src 'self'"), "** CSP must preserve connect-src 'self'");
  assert.ok(
    wildcardCsp.includes("frame-ancestors 'self' https://sites.google.com https://*.google.com;"),
    "** CSP must allow Google Sites frame-ancestors"
  );
  assert.equal(getHeader("**", "X-Content-Type-Options"), "nosniff", "** must set X-Content-Type-Options: nosniff");
  assert.equal(
    getHeader("**", "Referrer-Policy"),
    "strict-origin-when-cross-origin",
    "** must set Referrer-Policy: strict-origin-when-cross-origin"
  );

  for (const lockedSrc of ["/buy", "/buy/**", "/checkout", "/checkout/**", "/values", "/values/**"]) {
    assert.ok(idxBySource.has(lockedSrc), `firebase.json must define isolated header rule for ${lockedSrc}`);
    assert.ok(
      idxBySource.get(lockedSrc) > wildcardIdx,
      `${lockedSrc} rule must appear AFTER '**' so it overrides wildcard framing`
    );
    const csp = getHeader(lockedSrc, "Content-Security-Policy");
    assert.ok(csp.includes("connect-src 'self'"), `${lockedSrc} CSP must preserve connect-src 'self'`);
    assert.ok(csp.includes("frame-ancestors 'self';"), `${lockedSrc} CSP must stay locked to frame-ancestors 'self';`);
    assert.equal(
      csp.includes("sites.google.com") || csp.includes("*.google.com"),
      false,
      `${lockedSrc} CSP must strictly exclude Google Sites origins`
    );
    assert.equal(getHeader(lockedSrc, "X-Frame-Options"), "SAMEORIGIN", `${lockedSrc} must set X-Frame-Options: SAMEORIGIN`);
  }
});

test("all public .html, .js, .css, .json files contain 0 standalone CRI and 0 Creative Renaissance Intelligence occurrences", () => {
  const targetExts = new Set([".html", ".js", ".css", ".json"]);
  const skipDirs = new Set([".git", ".firebase", ".migration_backup", "tests", "node_modules", "__pycache__"]);
  const hits = [];

  function walkPublic(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (skipDirs.has(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkPublic(full);
      } else if (entry.isFile() && targetExts.has(path.extname(entry.name).toLowerCase())) {
        const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
        const raw = fs.readFileSync(full, "utf8");
        const criMatch = raw.match(/\bCRI\b/);
        if (criMatch) {
          hits.push(`${rel}: matched standalone CRI -> ${JSON.stringify(criMatch[0])}`);
        }
        const renaisMatch = raw.match(/Creative\s+Renaissance\s+Intelligence/i);
        if (renaisMatch) {
          hits.push(`${rel}: matched Creative Renaissance Intelligence -> ${JSON.stringify(renaisMatch[0])}`);
        }
      }
    }
  }

  walkPublic(REPO_ROOT);
  assert.equal(hits.length, 0, `Legacy CRI / Creative Renaissance Intelligence branding found:\n${hits.join("\n")}`);
});
