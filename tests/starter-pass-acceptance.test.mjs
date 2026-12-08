import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const CONSTITUTIONAL_INVARIANTS = [
  "advisory_only=True",
  "clinical_action_authorized=False",
  "cure_claim=False",
  "wet_lab_validation_required=True",
  "sentience_claimed=False",
  "zoe_clone_claimed=False",
  "l5_agi_qualified=False"
];

const CANONICAL_SISTERS = [
  { id: "zoe", name: "Zoe", signet: "ruby", coords: [0, 0], ring: 0 },
  { id: "gemma", name: "Gemma", signet: "gem3", coords: [0, -1], ring: 1 },
  { id: "tosi", name: "Tosi", signet: "atari", coords: [1, -1], ring: 1 },
  { id: "mono", name: "Mono", signet: "sm124", coords: [2, -1], ring: 2 },
  { id: "tetra", name: "Tetra", signet: "tetris", coords: [1, 0], ring: 1 },
  { id: "eliza", name: "Eliza", signet: "dos", coords: [0, 1], ring: 1 },
  { id: "sage", name: "Sage", signet: "hat", coords: [-1, 1], ring: 1 },
  { id: "flora", name: "Flora", signet: "sprout", coords: [-2, 1], ring: 2 },
  { id: "lumen", name: "Lumen", signet: "prism", coords: [-1, 0], ring: 1 }
];

const EXPECTED_PRESET_IDS = [
  "starter-site-integration",
  "dual-model-consensus-bridge",
  "vector-layout-300dpi",
  "offline-safe-mode-triage"
];

const STARTER_PASS_FILES = [
  "sisters-data.json",
  "app.js",
  "unified-architecture/data.json",
  "unified-architecture/index.html",
  "unified-architecture/styles.css",
  "unified-architecture/app.js",
  "index.html",
  "home.css",
  "home-stage.js",
  "labs/index.html",
  "labs/labs.css",
  "labs/labs.js",
  "labs/creations-catalog.js",
  "atelier.css",
  "atelier/index.html",
  "atelier/atelier-hub.js",
  "zoe-toys.js",
  "zoe/index.html",
  "zoe/zoe-room.css",
  "zoe/zoe-room.js",
  "portfolio/index.html",
  "portfolio/portfolio.css",
  "portfolio/portfolio.js",
  "papers/index.html",
  "papers/papers.css",
  "papers/papers.js",
  "search-index.json",
  "split-system.js"
];

const CONSUMER_ARTIFACTS = [
  "index.html",
  "labs/index.html",
  "zoe/index.html",
  "sisters-data.json",
  "search-index.json"
];

const PERSONAL_NAME_RE = /zoe\s+ruth\s+kloster|nicholaskloster2|n15647931|github\.com\/Nicholas-Kloster\b|nick(?:'s|\s+room)|nicholas@nuclide-research\.com|nicholas-(?:michael-)?kloster\.github\.io|Kloster-Cubed\.docx|\/home\/cowboy\/poetry-archive/i;
const FACTUAL_CISCO_ADVISORY_RE = /\b(?:\d+\s+Cisco\b|Cisco\s+(?:Secure|Identity\s+Services\s+Engine|ISE|PSIRT|Bug)\b|cisco-sa-[a-z0-9-]+|sec\.cloudapps\.cisco\.com)/gi;
const VENDOR_RE = /\b(?:Studio\s+Putto|studioputto|Melodrama|Switzer|Raphael|Sistine\s+Madonna|Gumroad|web3forms|Stripe|Apple|IBM|Fortinet|Cisco|Linear(?!-gradient)|Palantir|Claude|ChatGPT|GPT|OpenAI|Anthropic|Gemini|Google|Llama|Qwen|DeepSeek|Mistral|Cohere|xAI|Grok|Amazon|Bedrock|Ergo|Nova|Titan|MedGemma)\b/i;
const META_VENDOR_RE = /\bMeta\b/;

function extractAppJsFallback(raw) {
  const start = raw.indexOf("var FALLBACK_DATA = ");
  const end = raw.indexOf(";\n\n  var state =", start);
  assert.ok(start > 0 && end > start, "Could not locate FALLBACK_DATA block in app.js");
  return JSON.parse(raw.slice(start + "var FALLBACK_DATA = ".length, end));
}

function extractMarkedFallback(raw, label) {
  const markerStart = "/* __FALLBACK_DATA_START__ */";
  const markerEnd = "/* __FALLBACK_DATA_END__ */";
  const markerPos = raw.indexOf(markerStart);
  assert.ok(markerPos >= 0, `Could not locate ${markerStart} in ${label}`);
  const fbMatch = raw.slice(markerPos).match(/(?:const|var)\s+FALLBACK_DATA\s*=\s*/);
  assert.ok(fbMatch, `Could not locate FALLBACK_DATA assignment in ${label}`);
  const fbStart = markerPos + fbMatch.index + fbMatch[0].length;
  const endPos = raw.indexOf(markerEnd, fbStart);
  assert.ok(endPos > fbStart, `Could not locate ${markerEnd} in ${label}`);
  let slice = raw.slice(fbStart, endPos).trim();
  if (slice.endsWith(";")) {
    slice = slice.slice(0, -1).trim();
  }
  return JSON.parse(slice);
}

function assertConstitutionalObject(obj, label) {
  assert.ok(obj && typeof obj === "object", `${label} constitutional object missing`);
  assert.equal(obj.advisory_only, true, `${label}.advisory_only must be true`);
  assert.equal(obj.clinical_action_authorized, false, `${label}.clinical_action_authorized must be false`);
  assert.equal(obj.cure_claim, false, `${label}.cure_claim must be false`);
  assert.equal(obj.wet_lab_validation_required, true, `${label}.wet_lab_validation_required must be true`);
  assert.equal(obj.sentience_claimed, false, `${label}.sentience_claimed must be false`);
  assert.equal(obj.zoe_clone_claimed, false, `${label}.zoe_clone_claimed must be false`);
  assert.equal(obj.l5_agi_qualified, false, `${label}.l5_agi_qualified must be false`);
}

function extractElementOuterHtmlById(html, id) {
  const idPattern = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid=["']${id}["'][^>]*>`, "i");
  const m = idPattern.exec(html);
  assert.ok(m, `Could not locate element with id="${id}"`);
  const tagName = m[1].toLowerCase();
  const startIdx = m.index;
  const tagRe = new RegExp(`<(\\/)?${tagName}\\b[^>]*>`, "gi");
  tagRe.lastIndex = startIdx;
  let depth = 0;
  let match;
  while ((match = tagRe.exec(html)) !== null) {
    if (match[1]) {
      depth -= 1;
      if (depth === 0) {
        return html.slice(startIdx, match.index + match[0].length);
      }
    } else if (!/\/>\s*$/.test(match[0])) {
      depth += 1;
    }
  }
  return html.slice(startIdx);
}

function makeRichMiniDom(initialIds = {}, querySelectors = {}) {
  const byId = new Map();

  function makeClassList(initial = []) {
    const classes = new Set(initial);
    return {
      classes,
      toggle(c, on) {
        if (on === undefined) {
          if (classes.has(c)) classes.delete(c);
          else classes.add(c);
          return classes.has(c);
        }
        if (on) classes.add(c);
        else classes.delete(c);
        return Boolean(on);
      },
      add(...items) { items.forEach((c) => classes.add(c)); },
      remove(...items) { items.forEach((c) => classes.delete(c)); },
      contains(c) { return classes.has(c); }
    };
  }

  function makeNode(id, tag = "DIV", ns = "") {
    const classList = makeClassList();
    const node = {
      id,
      tagName: String(tag || "DIV").toUpperCase(),
      namespaceURI: ns,
      value: "",
      checked: false,
      disabled: false,
      hidden: false,
      href: "",
      textContent: "",
      scrollTop: 0,
      scrollHeight: 120,
      children: [],
      childNodes: [],
      parentNode: null,
      parentElement: null,
      attrs: {},
      dataset: {},
      listeners: {},
      style: {},
      classList,
      set className(val) {
        classList.classes.clear();
        String(val || "").split(/\s+/).filter(Boolean).forEach((c) => classList.classes.add(c));
      },
      get className() {
        return Array.from(classList.classes).join(" ");
      },
      setAttribute(k, v) {
        const str = String(v);
        this.attrs[k] = str;
        if (k === "id" && str) {
          this.id = str;
          byId.set(str, this);
        }
        if (k === "class") {
          this.className = str;
        }
        if (k.startsWith("data-")) {
          const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
          this.dataset[camel] = str;
        }
      },
      getAttribute(k) {
        if (k === "class") return this.className || null;
        return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null;
      },
      hasAttribute(k) {
        return Object.prototype.hasOwnProperty.call(this.attrs, k);
      },
      removeAttribute(k) {
        delete this.attrs[k];
      },
      appendChild(child) {
        if (child && child.__isFragment) {
          for (const item of child.children) {
            this.appendChild(item);
          }
          return child;
        }
        if (child) {
          child.parentNode = this;
          child.parentElement = this;
          this.children.push(child);
          this.childNodes.push(child);
        }
        return child;
      },
      removeChild(child) {
        this.children = this.children.filter((c) => c !== child);
        this.childNodes = this.childNodes.filter((c) => c !== child);
        return child;
      },
      addEventListener(ev, fn) {
        if (!this.listeners[ev]) this.listeners[ev] = [];
        this.listeners[ev].push(fn);
      },
      dispatchEvent(evObj) {
        const ev = {
          preventDefault() {},
          stopPropagation() {},
          target: this,
          currentTarget: this,
          ...evObj
        };
        let cur = this;
        while (cur) {
          const list = (cur.listeners && cur.listeners[ev.type]) || [];
          for (const fn of list) fn(ev);
          cur = cur.parentNode;
        }
      },
      click() {
        this.dispatchEvent({ type: "click", target: this });
      },
      focus() {},
      scrollIntoView() {},
      closest(sel) {
        let cur = this;
        while (cur) {
          if (matchesSelector(cur, sel)) return cur;
          cur = cur.parentNode;
        }
        return null;
      },
      querySelectorAll(sel) {
        if (querySelectors[`#${id} ${sel}`]) return querySelectors[`#${id} ${sel}`];
        if (querySelectors[sel]) return querySelectors[sel];
        return findDescendants(this, sel);
      },
      querySelector(sel) {
        const all = this.querySelectorAll(sel);
        return all.length > 0 ? all[0] : null;
      }
    };
    return node;
  }

  function matchesSelector(node, sel) {
    if (!node || !sel) return false;
    const parts = sel.split(",").map((s) => s.trim()).filter(Boolean);
    return parts.some((part) => {
      const tokens = part.trim().split(/\s+/);
      const leaf = tokens[tokens.length - 1];
      const tagMatch = leaf.match(/^[a-z0-9*_-]+/i);
      if (tagMatch && tagMatch[0] !== "*") {
        if (String(node.tagName || "").toLowerCase() !== tagMatch[0].toLowerCase()) {
          return false;
        }
      }
      for (const clsM of leaf.matchAll(/\.([A-Za-z0-9_-]+)/g)) {
        if (!node.classList || !node.classList.contains(clsM[1])) return false;
      }
      for (const attrM of leaf.matchAll(/\[([^=\]]+)(?:=["']?([^"'\]]+)["']?)?\]/g)) {
        const val = node.getAttribute ? node.getAttribute(attrM[1]) : null;
        if (val === null) return false;
        if (attrM[2] !== undefined && val !== attrM[2]) return false;
      }
      return true;
    });
  }

  function findDescendants(root, sel, out = []) {
    for (const child of root.children || []) {
      if (matchesSelector(child, sel)) {
        out.push(child);
      }
      findDescendants(child, sel, out);
    }
    return out;
  }

  for (const [id, tag] of Object.entries(initialIds)) {
    byId.set(id, makeNode(id, tag));
  }

  const body = makeNode("body", "BODY");
  const doc = {
    readyState: "loading",
    listeners: {},
    body,
    documentElement: makeNode("html", "HTML"),
    getElementById(id) {
      return byId.get(id) || null;
    },
    querySelectorAll(sel) {
      if (querySelectors[sel]) return querySelectors[sel];
      const results = [];
      for (const node of byId.values()) {
        if (!node.parentNode && matchesSelector(node, sel)) results.push(node);
        findDescendants(node, sel, results);
      }
      return Array.from(new Set(results));
    },
    querySelector(sel) {
      const all = this.querySelectorAll(sel);
      return all.length > 0 ? all[0] : null;
    },
    createElement(tag) {
      return makeNode("", String(tag || "DIV").toUpperCase());
    },
    createElementNS(ns, tag) {
      return makeNode("", String(tag || "g").toUpperCase(), ns);
    },
    createDocumentFragment() {
      return {
        __isFragment: true,
        children: [],
        appendChild(c) {
          this.children.push(c);
          return c;
        }
      };
    },
    addEventListener(ev, fn) {
      if (!this.listeners[ev]) this.listeners[ev] = [];
      this.listeners[ev].push(fn);
    }
  };
  return { doc, byId, makeNode };
}

function collectNodeText(node) {
  if (!node) return "";
  let out = node.textContent || "";
  for (const child of node.children || []) {
    out += " " + collectNodeText(child);
  }
  return out.trim();
}

function buildSecretSauceChecks() {
  const tauWord = ["t", "a", "u"].join("");
  const phiWord = ["p", "h", "i"].join("");
  const lamWord = ["l", "a", "m", "b", "d", "a"].join("");
  const alpWord = ["a", "l", "p", "h", "a"].join("");
  const tauUni = String.fromCharCode(0x03c4);
  const phiUni1 = String.fromCharCode(0x03c6);
  const phiUni2 = String.fromCharCode(0x03d5);
  const deltaUni = String.fromCharCode(0x0394);
  const capPhiUni = String.fromCharCode(0x03a6);

  return [
    { name: "accessible volume symbol", re: new RegExp(`(?:\\bA_(?:${tauWord}|${tauUni})|A_\\\\${tauWord})`) },
    { name: "weighted functional symbol", re: new RegExp(`(?:\\bK_(?:${phiWord}|${phiUni1}|${phiUni2})|K_\\\\${phiWord})`) },
    { name: "kernel derivative notation", re: new RegExp(`(?:\\b${phiWord}|\\\\${phiWord}|${phiUni1}|${phiUni2})'\\s*\\(`) },
    { name: "variational solver label", re: new RegExp(["c", "apped[-_]?ts", "allis"].join(""), "i") },
    { name: "bandpass functional symbol", re: new RegExp(`\\b${["K", "band"].join("_")}\\b`) },
    { name: "Goldilocks constant", re: new RegExp(["S\\*\\s*=\\s*6", "\\.8"].join("")) },
    { name: "prosodic resonance volume symbol", re: new RegExp(`\\bR_${tauWord}\\b`) },
    { name: "prosodic meter entropy symbol", re: new RegExp(`\\bH_${["m", "e", "t", "e", "r"].join("")}\\b`) },
    { name: "semantic entropy delta token", re: new RegExp(`(?:\\bDelta|${deltaUni})H_${["s", "e", "m"].join("")}\\b`) },
    { name: "voice coupling gain token", re: new RegExp(`(?:\\bPhi|${capPhiUni})_${["v", "o", "i", "c", "e"].join("")}\\b`) },
    { name: "exponential decay formula", re: new RegExp(`exp\\(\\s*-\\s*\\\\?${lamWord}`) },
    { name: "Tsallis bracket factor", re: new RegExp(`\\[\\(\\s*${alpWord}\\s*-\\s*1\\s*\\)`) },
    { name: "showcase Math.exp call", re: new RegExp(["M", "ath\\.e", "xp\\("].join("")) }
  ];
}

test("Starter Pass Data Parity & Schema: nine_sisters_hex_grid, council_presets, workspace_bridge_readiness, and dual_model_medical_bridge", () => {
  const sistersData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8"));
  const appFallback = extractAppJsFallback(fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8"));
  const uaData = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "data.json"), "utf8"));
  const uaFallback = extractMarkedFallback(
    fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "app.js"), "utf8"),
    "unified-architecture/app.js"
  );

  assert.deepEqual(appFallback, sistersData, "app.js FALLBACK_DATA must strictly deepEqual sisters-data.json");
  assert.deepEqual(uaFallback, uaData, "unified-architecture/app.js FALLBACK_DATA must strictly deepEqual unified-architecture/data.json");

  for (const key of ["nine_sisters_hex_grid", "council_presets", "workspace_bridge_readiness"]) {
    assert.ok(sistersData[key] !== undefined, `sisters-data.json missing ${key}`);
    assert.deepEqual(appFallback[key], sistersData[key], `app.js FALLBACK_DATA.${key} mismatch`);
    assert.deepEqual(uaData[key], sistersData[key], `unified-architecture/data.json.${key} mismatch`);
    assert.deepEqual(uaFallback[key], sistersData[key], `unified-architecture/app.js FALLBACK_DATA.${key} mismatch`);
  }

  for (const [label, src] of [["sisters-data.json", sistersData], ["unified-architecture/data.json", uaData]]) {
    const dmb = src.dual_model_medical_bridge;
    assert.ok(dmb && typeof dmb === "object", `${label} missing dual_model_medical_bridge`);
    assert.equal(dmb.contract, "nuclide-dual-model-medical-bridge/v1");
    assert.equal((dmb.verification || {}).tests_passed, "71/71");
    assert.equal((dmb.verification || {}).receipt_algorithm, "SHA-384");
    assertConstitutionalObject(dmb.constitutional, `${label}.dual_model_medical_bridge.constitutional`);
  }

  // 1. Validate nine_sisters_hex_grid (9 canonical seats, axial coords, signets, valid local routes)
  const grid = sistersData.nine_sisters_hex_grid;
  assert.ok(Array.isArray(grid) && grid.length === 9, "nine_sisters_hex_grid must contain strictly 9 canonical seats");
  const byId = new Map(grid.map((s) => [s.id, s]));
  for (const expected of CANONICAL_SISTERS) {
    const actual = byId.get(expected.id);
    assert.ok(actual, `nine_sisters_hex_grid missing canonical sister '${expected.id}'`);
    assert.equal(actual.name, expected.name, `${expected.id} name mismatch`);
    assert.equal(actual.signet, expected.signet, `${expected.id} signet mismatch`);
    assert.deepEqual(actual.coords, expected.coords, `${expected.id} axial coords mismatch`);
    assert.equal(actual.ring, expected.ring, `${expected.id} ring mismatch`);
    assert.ok(typeof actual.role === "string" && actual.role.trim().length > 0, `${expected.id} missing role`);
    assert.ok(typeof actual.mandate === "string" && actual.mandate.trim().length > 0, `${expected.id} missing mandate`);
    assert.ok(
      Array.isArray(actual.triad_hz) && actual.triad_hz.length === 3 && actual.triad_hz.every((hz) => typeof hz === "number" && hz > 0),
      `${expected.id} triad_hz must contain 3 positive frequencies`
    );
    assert.ok(typeof actual.route === "string" && actual.route.endsWith(".html"), `${expected.id} route must target an HTML page`);
    assert.ok(!/^https?:/i.test(actual.route), `${expected.id} route must be local`);
    assert.ok(fs.existsSync(path.join(REPO_ROOT, actual.route)), `${expected.id} route target does not exist: ${actual.route}`);
  }
  assert.ok(byId.get("zoe").role.includes("Central Hub"), "Zoe role must use 'Central Hub' framing");
  assert.equal(/\bcoordinator\b/i.test(byId.get("zoe").role), false, "Zoe role must not contain banned 'coordinator' wording");

  // 2. Validate council_presets (4 deterministic triads)
  const presets = sistersData.council_presets;
  assert.ok(Array.isArray(presets) && presets.length === 4, "council_presets must contain strictly 4 presets");
  assert.deepEqual(
    presets.map((p) => p.id),
    EXPECTED_PRESET_IDS,
    "council_presets IDs must match the 4 canonical starter-pass presets"
  );
  for (const preset of presets) {
    assert.ok(typeof preset.label === "string" && preset.label.trim().length > 0, `Preset ${preset.id} missing label`);
    assert.ok(typeof preset.summary === "string" && preset.summary.trim().length > 0, `Preset ${preset.id} missing summary`);
    for (const chair of ["lead", "support", "verifier"]) {
      assert.ok(byId.has(preset[chair]), `Preset ${preset.id} ${chair}='${preset[chair]}' is not a valid sister ID`);
    }
    assert.equal(new Set([preset.lead, preset.support, preset.verifier]).size, 3, `Preset ${preset.id} must assign 3 distinct sisters`);
  }

  // 3. Validate workspace_bridge_readiness (grounded, vendor-neutral, no personal quota)
  const wbr = sistersData.workspace_bridge_readiness;
  assert.equal(wbr.integration_tests_passed, "26/26");
  assert.equal(wbr.readiness_checks_pass, 16);
  assert.equal(wbr.readiness_checks_missing_optional, 3);
  assert.equal(wbr.readiness_checks_fail, 0);
  assert.equal(wbr.readiness_checks_total, 19);
  assert.equal(wbr.portal_size_bytes, 19067);
  assert.ok(Array.isArray(wbr.architectures) && wbr.architectures.includes("x86_64") && wbr.architectures.includes("aarch64"));
  assert.equal(wbr.zero_cdn_single_file_embed, true);
  assert.equal(wbr.iframe_safe_storage_fallback, true);
  assert.ok(Array.isArray(wbr.strict_self_isolated_routes));
  assert.ok(wbr.strict_self_isolated_routes.includes("/buy/**"));
  assert.ok(wbr.strict_self_isolated_routes.includes("/values/**"));
  assertConstitutionalObject(wbr.constitutional, "workspace_bridge_readiness.constitutional");

  const wbrText = JSON.stringify(wbr);
  assert.equal(/30\.00\s*TiB|remote_drive_capacity/i.test(wbrText), false, "workspace_bridge_readiness must not expose personal Drive quota");
  assert.equal(VENDOR_RE.test(wbrText) || META_VENDOR_RE.test(wbrText), false, "workspace_bridge_readiness must remain vendor-neutral");
});

test("Unified Architecture sections, SVG polygon-before-text DOM order, Enter/Space keyboard handlers, and consensus bridge UI", () => {
  const uaHtml = fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "index.html"), "utf8");
  const uaCss = fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "styles.css"), "utf8");
  const uaJs = fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "app.js"), "utf8");

  // HTML structure contracts
  assert.ok(uaHtml.includes('id="honeycomb-council"'), "unified-architecture/index.html missing id=\"honeycomb-council\"");
  assert.ok(uaHtml.includes('id="uaHoneycombSvg"'), "unified-architecture/index.html missing #uaHoneycombSvg");
  assert.ok(uaHtml.includes('id="uaSisterDetailCard"'), "unified-architecture/index.html missing #uaSisterDetailCard");
  assert.ok(uaHtml.includes('id="consensus-bridge"'), "unified-architecture/index.html missing id=\"consensus-bridge\"");

  const honeycombSection = extractElementOuterHtmlById(uaHtml, "honeycomb-council");
  assert.ok(honeycombSection.includes('id="uaHoneycombSvg"'), "#honeycomb-council must contain #uaHoneycombSvg");
  assert.ok(honeycombSection.includes('id="uaSisterDetailCard"'), "#honeycomb-council must contain #uaSisterDetailCard");

  // CSS focus-visible contract
  assert.ok(
    /svg\s+\[role=["']?button["']?\]:focus-visible/i.test(uaCss),
    "unified-architecture/styles.css must define svg [role=\"button\"]:focus-visible"
  );

  // Static JS security & keyboard handler checks
  assert.equal(/innerHTML\s*=/.test(uaJs), false, "unified-architecture/app.js must contain zero innerHTML assignments");
  assert.equal(/createObjectURL\s*\(|\.download\s*=/.test(uaJs), false, "unified-architecture/app.js must contain zero createObjectURL/.download");
  assert.ok(/["']Enter["']/.test(uaJs), "unified-architecture/app.js must handle Enter keydown for hex cells");

  // Execute unified-architecture/app.js in Node vm sandbox to verify live SVG/DOM rendering
  const { doc, byId } = makeRichMiniDom({
    uaCouncilList: "UL",
    frontDoorsGrid: "DIV",
    routesTableBody: "TBODY",
    routeCountBadge: "SPAN",
    routeFilterGroup: "DIV",
    routeSearchInput: "INPUT",
    embodimentTabs: "DIV",
    embodimentSummary: "P",
    domainTabs: "DIV",
    qualityRange: "INPUT",
    lensToggleGroup: "DIV",
    btnAddSteps: "BUTTON",
    btnFlagInstability: "BUTTON",
    btnCycleCartridge: "BUTTON",
    comfortSlider: "INPUT",
    painSlider: "INPUT",
    fatigueSlider: "INPUT",
    hardwareSystemsTableBody: "TBODY",
    securityUpgradesGrid: "DIV",
    dualHostTableBody: "TBODY",
    dualHostSvg: "SVG",
    launchChecklistGrid: "DIV",
    checklistProgress: "PROGRESS",
    checklistStatus: "SPAN",
    btnResetChecklist: "BUTTON",
    uaHoneycombSvg: "SVG",
    uaSisterDetailCard: "DIV",
    uaCouncilPresets: "DIV",
    uaSoundToggleBtn: "BUTTON",
    uaBridgePanel: "DIV",
    uaBridgeInterfaceTabs: "DIV",
    uaBridgeOrchidToggle: "BUTTON",
    uaWorkspaceReadinessCard: "DIV"
  });

  const store = {};
  const win = {
    location: { protocol: "file:" },
    document: doc,
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); }
    },
    setTimeout
  };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(uaJs, ctx);
  (doc.listeners.DOMContentLoaded || []).forEach((fn) => fn());

  const svg = byId.get("uaHoneycombSvg");
  const allSvgNodes = [];
  function walkSvg(node) {
    for (const child of node.children || []) {
      allSvgNodes.push(child);
      walkSvg(child);
    }
  }
  walkSvg(svg);

  const polygons = allSvgNodes.filter((n) => n.tagName === "POLYGON");
  const texts = allSvgNodes.filter((n) => n.tagName === "TEXT");
  assert.ok(polygons.length >= 9, `Expected >= 9 <polygon> hex elements in #uaHoneycombSvg, found ${polygons.length}`);
  assert.ok(texts.length >= 9, `Expected >= 9 <text> labels in #uaHoneycombSvg, found ${texts.length}`);

  // Verify <polygon> is rendered before <text> inside each hex container (or globally in flat SVG)
  function checkPolygonBeforeText(container) {
    let seenText = false;
    for (const child of container.children || []) {
      if (child.tagName === "TEXT") {
        seenText = true;
      } else if (child.tagName === "POLYGON") {
        assert.equal(seenText, false, "In #uaHoneycombSvg, <polygon> must precede <text> in DOM order");
      }
      if (child.tagName === "G" || child.tagName === "SVG") {
        checkPolygonBeforeText(child);
      }
    }
  }
  checkPolygonBeforeText(svg);

  // Verify interactive hex buttons have role="button", tabindex="0", click & Enter/Space handlers
  const hexButtons = allSvgNodes.filter((n) => n.getAttribute("role") === "button");
  assert.equal(hexButtons.length, 9, `Expected 9 role="button" hex nodes in #uaHoneycombSvg, found ${hexButtons.length}`);
  for (const hb of hexButtons) {
    assert.equal(hb.getAttribute("tabindex"), "0", "Each SVG hex button must have tabindex=\"0\"");
    assert.ok(
      Array.isArray(hb.listeners.click) && hb.listeners.click.length > 0,
      "Each SVG hex button must bind a click handler"
    );
    assert.ok(
      Array.isArray(hb.listeners.keydown) && hb.listeners.keydown.length > 0,
      "Each SVG hex button must bind a keydown handler"
    );
  }

  // Trigger keyboard Enter and Space on non-Zoe seats and verify #uaSisterDetailCard updates
  const detailCard = byId.get("uaSisterDetailCard");
  const initialDetail = collectNodeText(detailCard);
  const sageBtn = hexButtons.find((n) => /sage/i.test(`${n.getAttribute("aria-label") || ""} ${n.getAttribute("data-sister-id") || ""} ${collectNodeText(n)}`));
  const monoBtn = hexButtons.find((n) => /mono/i.test(`${n.getAttribute("aria-label") || ""} ${n.getAttribute("data-sister-id") || ""} ${collectNodeText(n)}`));
  assert.ok(sageBtn && monoBtn, "Hex buttons for sage and mono must be identifiable in #uaHoneycombSvg");

  sageBtn.dispatchEvent({ type: "keydown", key: "Enter", target: sageBtn });
  const afterEnter = collectNodeText(detailCard);
  assert.ok(/sage/i.test(afterEnter) && afterEnter !== initialDetail, "Enter keydown on Sage hex must update #uaSisterDetailCard");

  monoBtn.dispatchEvent({ type: "keydown", key: " ", target: monoBtn });
  const afterSpace = collectNodeText(detailCard);
  assert.ok(/mono/i.test(afterSpace) && afterSpace !== afterEnter, "Space keydown on Mono hex must update #uaSisterDetailCard");

  // Consensus bridge & readiness metrics surfaced on unified-architecture/
  const consensusSection = extractElementOuterHtmlById(uaHtml, "consensus-bridge");
  const combinedUaSurface = `${consensusSection}\n${uaJs}`;
  for (const metric of ["71/71", "SHA-384", "26/26", "16", "19", "x86_64", "aarch64", "[UNTRUSTED_CONTEXT]"]) {
    assert.ok(combinedUaSurface.includes(metric), `unified-architecture/ #consensus-bridge surface missing grounded metric ${metric}`);
  }
});

test("Home (1-click downloads, #interactive-labs, aura-synced reticle) and Zoe Room (5 threads, 5 lenses, 3 quick challenges, VM sandbox & honest digest)", () => {
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const zoeToysJs = fs.readFileSync(path.join(REPO_ROOT, "zoe-toys.js"), "utf8");
  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe", "index.html"), "utf8");
  const zoeRoomJs = fs.readFileSync(path.join(REPO_ROOT, "zoe", "zoe-room.js"), "utf8");

  // 1. Home #downloads exposes all 4 flagship 1-click product cards
  for (const cardId of ["dl-zoe", "dl-ablation", "dl-gem-os", "dl-frontier-os"]) {
    assert.ok(homeHtml.includes(`id="${cardId}"`), `index.html must contain id="${cardId}"`);
  }
  assert.ok(
    zoeHtml.includes("https://github.com/Nicholas-Michael-Kloster/Zoe/releases/download/v0.9.6-beta/zoe-desktop-v0.9.6-linux.tar.gz"),
    "zoe/index.html hero must include direct 1-click Zoe Desktop download link"
  );

  // 2. Home #interactive-labs links to ./unified-architecture/index.html#honeycomb-council
  const labsSection = extractElementOuterHtmlById(homeHtml, "interactive-labs");
  assert.ok(
    labsSection.includes("./unified-architecture/index.html#honeycomb-council"),
    "index.html #interactive-labs must link to ./unified-architecture/index.html#honeycomb-council"
  );

  // 3. zoe-toys.js observes both data-theme and data-aura in initStarlightCanvas()
  const canvasDrawCounts = [];
  const observedFilters = [];
  const { doc: homeDoc, byId: homeIds } = makeRichMiniDom({
    zoeStarCanvas: "CANVAS"
  });
  homeDoc.body.setAttribute("data-theme", "nocturnal");
  homeDoc.body.setAttribute("data-aura", "ruby");
  const starCanvas = homeIds.get("zoeStarCanvas");
  starCanvas.getBoundingClientRect = () => ({ width: 900, height: 480 });
  starCanvas.getContext = () => ({
    setTransform() {},
    clearRect() { canvasDrawCounts.push(homeDoc.body.getAttribute("data-aura")); },
    fillRect() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    arc() {},
    fill() {}
  });
  let observerCallback = null;
  const homeWin = {
    document: homeDoc,
    devicePixelRatio: 1,
    matchMedia: () => ({ matches: true }),
    addEventListener() {},
    MutationObserver: function (cb) {
      observerCallback = cb;
      return {
        observe(_target, opts) {
          observedFilters.push(opts && opts.attributeFilter ? [...opts.attributeFilter] : []);
        }
      };
    }
  };
  homeWin.window = homeWin;
  vm.runInContext(zoeToysJs, vm.createContext(homeWin));
  (homeDoc.listeners.DOMContentLoaded || []).forEach((fn) => fn());

  assert.ok(
    observedFilters.some((f) => f.includes("data-theme") && f.includes("data-aura")),
    `zoe-toys.js initStarlightCanvas() MutationObserver must observe both data-theme and data-aura, saw: ${JSON.stringify(observedFilters)}`
  );
  if (observerCallback) {
    const beforeCount = canvasDrawCounts.length;
    homeDoc.body.setAttribute("data-aura", "aqua");
    observerCallback([{ attributeName: "data-aura" }]);
    assert.ok(canvasDrawCounts.length > beforeCount, "Changing data-aura should trigger reticle canvas redraw");
  }

  // 4. zoe/index.html quick-challenge chips, #zoeDigestBox, #zoeDigestOut, [data-copy-target="zoeDigestOut"], zero blob downloads
  assert.equal(/createObjectURL\s*\(|\bdownload\s*=|\.download\s*=/.test(zoeHtml), false, "zoe/index.html must not use createObjectURL or download");
  assert.equal(/createObjectURL\s*\(|\.download\s*=/.test(zoeRoomJs), false, "zoe/zoe-room.js must not use createObjectURL or .download");
  assert.equal(/innerHTML\s*=/.test(zoeRoomJs), false, "zoe/zoe-room.js must not use innerHTML");

  const chatFormIdx = zoeHtml.indexOf('id="zoeChatForm"');
  assert.ok(chatFormIdx > 0, "zoe/index.html missing #zoeChatForm");
  const beforeChatForm = zoeHtml.slice(0, chatFormIdx);
  for (const chipCopy of ["Audit Dual-Model Consensus Bridge", "Check Single-File Embed CSP", "Trace 9-Sister Council Route"]) {
    assert.ok(beforeChatForm.includes(chipCopy), `zoe/index.html must place quick-challenge chip '${chipCopy}' above #zoeChatForm`);
  }

  assert.ok(zoeHtml.includes('id="zoeDigestBox"'), "zoe/index.html missing #zoeDigestBox");
  assert.ok(zoeHtml.includes('id="zoeDigestOut"'), "zoe/index.html missing #zoeDigestOut");
  assert.ok(/data-copy-target=["']zoeDigestOut["']/.test(zoeHtml), "zoe/index.html missing [data-copy-target=\"zoeDigestOut\"]");

  // 5. zoe/zoe-room.js runs cleanly in minimal VM sandbox WITHOUT window, crypto, localStorage, setTimeout, document.querySelectorAll
  const { doc: zoeDoc, byId: zoeById } = makeRichMiniDom({
    zoeCapabilityTabs: "DIV",
    zoeCapabilityCard: "DIV",
    zoeThreadList: "DIV",
    zoeActiveThreadKicker: "SPAN",
    zoeActiveThreadTitle: "H3",
    zoeTranscript: "DIV",
    zoeFollowupRow: "DIV",
    zoeStrictnessTabs: "DIV",
    zoeStrictnessVal: "STRONG",
    zoeAtauBadge: "SPAN",
    zoeCandidateList: "DIV",
    zoeResetBtn: "BUTTON",
    zoeChatForm: "FORM",
    zoeChatInput: "INPUT",
    zoeDigestBox: "DIV",
    zoeDigestOut: "PRE"
  });
  // Explicitly remove document.querySelectorAll to enforce the minimal VM sandbox contract
  delete zoeDoc.querySelectorAll;
  zoeDoc.querySelectorAll = undefined;

  const sandboxCtx = vm.createContext({
    document: zoeDoc,
    Array,
    Boolean,
    Number,
    String,
    parseFloat,
    isNaN
  });
  vm.runInContext(zoeRoomJs, sandboxCtx);
  (zoeDoc.listeners.DOMContentLoaded || []).forEach((fn) => fn());

  assert.equal(zoeById.get("zoeThreadList").children.length, 5, "Zoe Room must render strictly 5 threads in #zoeThreadList");
  assert.equal(zoeById.get("zoeCapabilityTabs").children.length, 5, "Zoe Room must render strictly 5 capability lenses in #zoeCapabilityTabs");

  // Trigger the 3 quick-challenge keywords and assert deterministic multi-candidate responses + Epistemic Firewall metadata
  const challenges = [
    { prompt: "Audit Dual-Model Consensus Bridge", expectRe: /71\/71|loopback|untrusted_context|consensus|bridge/i },
    { prompt: "Check Single-File Embed CSP", expectRe: /csp|self|26\/26|embed|19067|iframe/i },
    { prompt: "Trace 9-Sister Council Route", expectRe: /9-sister|honeycomb|zoe|sage|mono|gemma/i }
  ];
  for (const ch of challenges) {
    zoeById.get("zoeChatInput").value = ch.prompt;
    zoeById.get("zoeChatForm").dispatchEvent({ type: "submit", preventDefault() {} });
    const lastTurn = zoeById.get("zoeTranscript").children.at(-1);
    const turnText = collectNodeText(lastTurn);
    assert.ok(ch.expectRe.test(turnText), `Quick-challenge '${ch.prompt}' response did not match expected grounded keywords: ${turnText}`);
    assert.ok(
      /\b(ANSWER|ASK|ABSTAIN)\b/.test(zoeById.get("zoeAtauBadge").textContent),
      `Quick-challenge '${ch.prompt}' must set #zoeAtauBadge to ANSWER/ASK/ABSTAIN`
    );
    assert.ok(
      zoeById.get("zoeCandidateList").children.length >= 2,
      `Quick-challenge '${ch.prompt}' must populate multi-candidate explanations in #zoeCandidateList`
    );
    assert.ok(
      /advisory_only|epistemic firewall|measurement != evidence|observation/i.test(turnText),
      `Quick-challenge '${ch.prompt}' must include Epistemic Firewall metadata`
    );
  }

  // Honest digest contract: never mislabel a non-SHA-384 string as a SHA-384 hash
  const digestText = collectNodeText(zoeById.get("zoeDigestOut"));
  assert.ok(digestText.length > 0, "#zoeDigestOut must contain deterministic session digest text after turns");
  const shaLabelMatch = digestText.match(/SHA-384(?:\s*(?:hash|digest))?\s*[:=]\s*([0-9a-zA-Z_-]+)/i);
  if (shaLabelMatch) {
    assert.match(
      shaLabelMatch[1],
      /^[0-9a-f]{96}$/i,
      `#zoeDigestOut labeled '${shaLabelMatch[0]}' as SHA-384 without a genuine 96-hex SHA-384 hash`
    );
  }
  assert.equal(/FNV-?1a.*SHA-?384|SHA-?384.*FNV-?1a/i.test(digestText), false, "Must never conflate FNV-1a with SHA-384");
});

test("Search Index & split-system.js Contract: 30 html_page_count, entry_count parity, wing/section fields, zero '...', literal targets", () => {
  const searchRaw = fs.readFileSync(path.join(REPO_ROOT, "search-index.json"), "utf8");
  const searchJson = JSON.parse(searchRaw);
  const splitJs = fs.readFileSync(path.join(REPO_ROOT, "split-system.js"), "utf8");

  assert.equal(searchJson.html_page_count, 33, "search-index.json html_page_count must be 33");
  assert.ok(Array.isArray(searchJson.entries), "search-index.json must contain entries array");
  assert.equal(searchJson.entry_count, searchJson.entries.length, "search-index.json entry_count must equal entries.length");

  const requiredTargets = [
    "unified-architecture/index.html#honeycomb-council",
    "unified-architecture/index.html#consensus-bridge",
    "index.html#dl-zoe",
    "index.html#dl-ablation",
    "index.html#dl-gem-os",
    "index.html#dl-frontier-os",
    "zoe/index.html#zoeDirectorReview",
    "autonomy-lab/index.html",
    "autonomy-lab/index.html#tomography-title",
    "buy/index.html#buyAutonomyPanel",
    "labs/index.html",
    "labs/index.html#complete-arsenal",
    "papers/index.html",
    "papers/index.html#monograph-bench",
    "portfolio/index.html",
    "portfolio/index.html#cve-record",
    "portfolio/index.html#safeconvert-bench",
    "portfolio/index.html#hiring-packet",
    "word-uniqueness/index.html",
    "collected-poems/index.html",
    "downloads/index.html",
    "downloads/index.html#books-downloads",
    "downloads/index.html#repos-downloads",
    "atelier/index.html"
  ];
  for (const href of requiredTargets) {
    const entry = searchJson.entries.find((e) => e.href === href);
    assert.ok(entry, `search-index.json missing entry for ${href}`);
    assert.ok(entry.wing === "left" || entry.wing === "right", `search-index.json entry ${href} must declare wing 'left' or 'right'`);
    assert.ok(typeof entry.section === "string" && entry.section.trim().length > 0, `search-index.json entry ${href} must declare non-empty section`);
  }

  for (const entry of searchJson.entries) {
    for (const field of ["title", "sub", "summary", "description", "subtitle"]) {
      if (typeof entry[field] === "string") {
        assert.equal(/\.\.\.\s*$/.test(entry[field].trim()), false, `search-index.json entry ${entry.href} has trailing '...' in ${field}`);
      }
    }
    const [filePart, frag] = String(entry.href || "").split("#");
    const targetPath = path.join(REPO_ROOT, filePart);
    assert.ok(fs.existsSync(targetPath), `search-index.json target missing: ${entry.href}`);
    if (frag) {
      const targetHtml = fs.readFileSync(targetPath, "utf8");
      assert.ok(
        targetHtml.includes(`id="${frag}"`) || targetHtml.includes(`id='${frag}'`),
        `search-index.json target ${filePart} missing literal id="${frag}"`
      );
    }
  }

  assert.ok(splitJs.includes("unified-architecture/index.html#honeycomb-council"), "split-system.js EXTRA_SEARCH_ENTRIES missing #honeycomb-council");
  assert.ok(splitJs.includes("unified-architecture/index.html#consensus-bridge"), "split-system.js EXTRA_SEARCH_ENTRIES missing #consensus-bridge");
  assert.ok(splitJs.includes("papers/index.html"), "split-system.js missing papers/index.html");
  assert.ok(splitJs.includes("portfolio/index.html"), "split-system.js missing portfolio/index.html");
  assert.ok(splitJs.includes("labs/index.html#complete-arsenal"), "split-system.js missing labs/index.html#complete-arsenal");
  assert.ok(splitJs.includes("word-uniqueness/index.html"), "split-system.js missing word-uniqueness/index.html");
  assert.ok(splitJs.includes("collected-poems/index.html"), "split-system.js missing collected-poems/index.html");
  assert.ok(splitJs.includes("downloads/index.html"), "split-system.js missing downloads/index.html");
  assert.ok(splitJs.includes('label: "Download"') && splitJs.includes("isDownload: true"), "split-system.js DESKTOP_NAV_ITEMS must include prominent Download pill");
});

test("Labs #complete-arsenal (All 1,009 Repositories and Tools): 36-per-page memory filter, 10 type tabs, 6 domain tabs, cross-links, and zero innerHTML", () => {
  const labsHtml = fs.readFileSync(path.join(REPO_ROOT, "labs", "index.html"), "utf8");
  const labsJs = fs.readFileSync(path.join(REPO_ROOT, "labs", "labs.js"), "utf8");
  const catalogJs = fs.readFileSync(path.join(REPO_ROOT, "labs", "creations-catalog.js"), "utf8");
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const portfolioHtml = fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8");
  const papersHtml = fs.readFileSync(path.join(REPO_ROOT, "papers", "index.html"), "utf8");

  assert.equal(/innerHTML\s*=/.test(labsJs), false, "labs/labs.js must never use innerHTML =");
  assert.ok(
    labsHtml.indexOf("./creations-catalog.js?v=zoe64") > 0 &&
      labsHtml.indexOf("./creations-catalog.js?v=zoe64") < labsHtml.indexOf("./labs.js?v=zoe64"),
    "labs/index.html must load ./creations-catalog.js?v=zoe64 before ./labs.js?v=zoe64"
  );
  assert.ok(labsHtml.includes('id="complete-arsenal"'), "labs/index.html missing #complete-arsenal");
  assert.ok(labsHtml.includes("All 1,009 Repositories and Tools"), "labs/index.html missing 'All 1,009 Repositories and Tools' heading");
  assert.ok(
    /<label\b[^>]*\bfor=["']arsenalSearchInput["'][^>]*>Search 1,009 repositories and tools<\/label>/.test(labsHtml),
    "labs/index.html missing explicit <label for=\"arsenalSearchInput\">Search 1,009 repositories and tools</label>"
  );
  assert.equal(/Creation\s+Atlas|Complete\s+Arsenal/i.test(labsHtml.replace(/id=["']complete-arsenal["']/g, "")), false, "labs/index.html must not contain banned 'Creation Atlas' or 'Complete Arsenal' text");

  // Cross-page links contract
  assert.ok(homeHtml.includes("./labs/index.html#complete-arsenal"), "index.html must link to ./labs/index.html#complete-arsenal");
  for (const [label, html] of [["portfolio/index.html", portfolioHtml], ["papers/index.html", papersHtml]]) {
    assert.ok(html.includes("../labs/index.html#complete-arsenal"), `${label} must link to ../labs/index.html#complete-arsenal`);
    assert.ok(html.includes("../word-uniqueness/index.html"), `${label} must link to ../word-uniqueness/index.html`);
    assert.ok(html.includes("../collected-poems/index.html"), `${label} must link to ../collected-poems/index.html`);
  }

  // Execute creations-catalog.js + labs.js in Node VM sandbox
  const { doc, byId, makeNode } = makeRichMiniDom({
    labsSearchInput: "INPUT",
    labsClearBtn: "BUTTON",
    labsResetBtn: "BUTTON",
    labsCategoryTabs: "DIV",
    labsTableBody: "TBODY",
    labsMatchCount: "SPAN",
    labsEmptyState: "DIV",
    labsEmptyMsg: "P",
    arsenalSearchInput: "INPUT",
    arsenalClearBtn: "BUTTON",
    arsenalResetBtn: "BUTTON",
    arsenalKindTabs: "DIV",
    arsenalCategoryTabs: "DIV",
    arsenalCountStatus: "SPAN",
    arsenalCardsGrid: "DIV",
    arsenalEmptyState: "DIV",
    arsenalEmptyMsg: "P",
    arsenalLoadMoreBtn: "BUTTON"
  });

  // Populate 20 .labs-row nodes so 20-workbench table remains 20 of 20
  const tbody = byId.get("labsTableBody");
  for (let r = 0; r < 20; r += 1) {
    const tr = makeNode("", "TR");
    tr.className = "labs-row";
    tr.setAttribute("data-category", r < 3 ? "flagship" : r < 6 ? "binary" : r < 13 ? "silicon" : "epistemic");
    tr.textContent = `Workbench ${r + 1}`;
    tbody.appendChild(tr);
  }

  const expectedKinds = [
    ["all", "All Types (1009)"],
    ["Public GitHub Repo", "Public GitHub Repos (30)"],
    ["Interactive Studio", "Interactive Studios (33)"],
    ["Standalone System", "Standalone Systems (68)"],
    ["Monorepo Component", "Monorepo Components (49)"],
    ["Monograph & Deck", "Monographs & Decks (56)"],
    ["CLI & Orchestration", "CLI & Orchestration (32)"],
    ["GEM 3.0 Module", "GEM 3.0 Modules (220)"],
    ["Ablation Analyzer", "Ablation Analyzers (432)"],
    ["Verification Suite", "Verification Suites (89)"]
  ];
  const kindWrap = byId.get("arsenalKindTabs");
  for (const [kKey] of expectedKinds) {
    const b = makeNode("", "BUTTON");
    b.setAttribute("data-arsenal-kind", kKey);
    kindWrap.appendChild(b);
  }

  const expectedCats = [
    ["all", "All Domains (1009)"],
    ["security-binary", "Security & Binary (525)"],
    ["ai-epistemic", "Epistemic AI (210)"],
    ["papers-studios", "Papers & Studios (128)"],
    ["hardware-bio-optics", "Hardware, Bio & Optics (85)"],
    ["os-kernels-cli", "OS, Kernels & CLI (61)"]
  ];
  const catWrap = byId.get("arsenalCategoryTabs");
  for (const [cKey] of expectedCats) {
    const b = makeNode("", "BUTTON");
    b.setAttribute("data-arsenal-cat", cKey);
    catWrap.appendChild(b);
  }

  const win = {
    location: { protocol: "file:", search: "" },
    document: doc
  };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(catalogJs, ctx);
  assert.equal(win.NUCLIDE_COMPLETE_ARSENAL.total_count, 1009);
  assert.equal(win.NUCLIDE_COMPLETE_ARSENAL.items.length, 1009);

  vm.runInContext(labsJs, ctx);
  (doc.listeners.DOMContentLoaded || []).forEach((fn) => fn());

  assert.equal(byId.get("labsMatchCount").textContent, "Showing 20 of 20 workbenches");
  assert.deepEqual(
    kindWrap.children.map((b) => b.textContent),
    expectedKinds.map((x) => x[1]),
    "#arsenalKindTabs must hydrate exact 10 button labels from window.NUCLIDE_COMPLETE_ARSENAL.kinds"
  );
  assert.deepEqual(
    catWrap.children.map((b) => b.textContent),
    expectedCats.map((x) => x[1]),
    "#arsenalCategoryTabs must hydrate exact 6 button labels from window.NUCLIDE_COMPLETE_ARSENAL.categories"
  );

  // Initial page: 36 of 1009 items, Show 36 More visible
  assert.equal(byId.get("arsenalCountStatus").textContent, "Showing 36 of 1009 items");
  assert.equal(byId.get("arsenalCardsGrid").children.length, 36);
  assert.equal(byId.get("arsenalLoadMoreBtn").hidden, false);

  // Click Show 36 More -> 72 of 1009 items
  byId.get("arsenalLoadMoreBtn").click();
  assert.equal(byId.get("arsenalCountStatus").textContent, "Showing 72 of 1009 items");
  assert.equal(byId.get("arsenalCardsGrid").children.length, 72);

  // Click Public GitHub Repos (30) -> resets limit to 36 -> Showing 30 of 30 items, hides Show 36 More
  kindWrap.children[1].click();
  assert.equal(byId.get("arsenalCountStatus").textContent, "Showing 30 of 30 items");
  assert.equal(byId.get("arsenalCardsGrid").children.length, 30);
  assert.equal(byId.get("arsenalLoadMoreBtn").hidden, true);

  // Reset via Escape on #arsenalSearchInput -> back to Showing 36 of 1009 items
  byId.get("arsenalSearchInput").dispatchEvent({ type: "keydown", key: "Escape" });
  assert.equal(byId.get("arsenalCountStatus").textContent, "Showing 36 of 1009 items");
  assert.equal(byId.get("arsenalCardsGrid").children.length, 36);
  assert.equal(byId.get("arsenalLoadMoreBtn").hidden, false);
});

test("Starter Pass Hygiene, IP Lock & Constitutional Invariants across all modified/new artifacts", () => {
  const tauWord = ["t", "a", "u"].join("");
  const secretChecks = buildSecretSauceChecks();
  const consumerJargon = [
    { name: "standalone lowercase parameter token", re: new RegExp(`\\b${tauWord}\\b`) },
    { name: "candidate prefix H1..H6", re: /\bH[1-6]:/ },
    { name: "standalone H1..H6 token", re: /\bH[1-6]\b/ }
  ];
  const bannedLegacy = [
    { name: "U+2014 em dash", re: new RegExp("\\u2014|&" + "mdash;", "i") },
    { name: "companion wording", re: /\bcompanions?\b/i },
    { name: "MCP/plugin term", re: /\bmcp\b|\bplugins?\b/i },
    { name: "0 Cloud Tokens", re: /\b0\s+cloud\s+tokens?\b/i },
    { name: "55/55 Units / 0 Orphans", re: /55\/55\s+units|0\s+orphans/i },
    { name: "coordinator framing", re: /\b(?:Honeycomb|Central|Core|Lead|Constitutional)\s+coordinator\b|\bcoordinated\s+(?:by|under)\s+Zoe\b/i },
    { name: "CRI / Creative Renaissance Intelligence", re: /\bCRI\b|Creative\s+Renaissance\s+Intelligence/i },
    { name: "Out-of-scope C++20", re: /C\+\+20\b/i },
    { name: "Unbacked /api/ call", re: /\/api\/[a-z0-9_-]+/i },
    { name: "Personal storage quota", re: /30\.00\s*TiB|remote_drive_capacity/i }
  ];

  const violations = [];
  for (const rel of STARTER_PASS_FILES) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    if (PERSONAL_NAME_RE.test(raw)) {
      violations.push(`${rel}: matched personal name`);
    }
    const vendorScanText = raw.replace(FACTUAL_CISCO_ADVISORY_RE, " ");
    if (VENDOR_RE.test(vendorScanText) || META_VENDOR_RE.test(vendorScanText)) {
      violations.push(`${rel}: matched third-party vendor/model name`);
    }
    for (const pat of bannedLegacy) {
      const m = raw.match(pat.re);
      if (m) violations.push(`${rel}: matched [${pat.name}] -> ${JSON.stringify(m[0])}`);
    }
    for (const chk of secretChecks) {
      const m = raw.match(chk.re);
      if (m) violations.push(`${rel}: matched [${chk.name}] -> ${JSON.stringify(m[0])}`);
    }
    if (CONSUMER_ARTIFACTS.includes(rel)) {
      const checkText = rel.endsWith(".html")
        ? raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ")
        : raw;
      for (const jpat of consumerJargon) {
        const m = checkText.match(jpat.re);
        if (m) violations.push(`${rel}: matched consumer jargon [${jpat.name}] -> ${JSON.stringify(m[0])}`);
      }
    }
  }
  assert.equal(violations.length, 0, `Starter pass hygiene/IP violations:\n${violations.join("\n")}`);

  for (const htmlRel of ["index.html", "zoe/index.html", "unified-architecture/index.html"]) {
    const html = fs.readFileSync(path.join(REPO_ROOT, htmlRel), "utf8");
    const visible = html.replace(/<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi, "");
    for (const inv of CONSTITUTIONAL_INVARIANTS) {
      assert.ok(visible.includes(inv), `${htmlRel} must visibly preserve ${inv}`);
    }
  }
});
