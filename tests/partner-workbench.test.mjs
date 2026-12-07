import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const PERSONAL_NAME_RE = /zoe\s+ruth\s+kloster|\bnicholas\b|\bkloster\b|\bzellkernel\b|nicholaskloster2|nick(?:'s|\s+room)|nicholas@nuclide-research\.com|github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io/i;
const VENDOR_RE = /\b(?:Studio\s+Putto|studioputto|Melodrama|Switzer|Raphael|Sistine\s+Madonna|Gumroad|web3forms|Stripe|Apple|IBM|Fortinet|Cisco|Linear(?!-gradient)|Palantir|Claude|ChatGPT|GPT|OpenAI|Anthropic|Gemini|Google|Llama|Qwen|DeepSeek|Mistral|Cohere|xAI|Grok|Amazon|Bedrock|Ergo|Nova|Titan|MedGemma)\b/i;
const META_VENDOR_RE = /\bMeta\b/;

function makeMiniDom(initialIds = {}, querySelectors = {}) {
  const byId = new Map();
  const makeNode = (id, tag = "DIV") => {
    const classes = new Set();
    const node = {
      id,
      tagName: tag,
      value: "",
      checked: false,
      disabled: false,
      hidden: false,
      textContent: "",
      scrollTop: 0,
      scrollHeight: 100,
      children: [],
      attrs: {},
      listeners: {},
      parentElement: {
        classList: {
          classes: new Set(),
          toggle(c, on) { if (on) this.classes.add(c); else this.classes.delete(c); }
        }
      },
      classList: {
        classes,
        toggle(c, on) { if (on) classes.add(c); else classes.delete(c); },
        add(c) { classes.add(c); },
        remove(c) { classes.delete(c); },
        contains(c) { return classes.has(c); }
      },
      set className(val) {
        classes.clear();
        String(val || "").split(/\s+/).filter(Boolean).forEach((c) => classes.add(c));
      },
      get className() {
        return Array.from(classes).join(" ");
      },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
      appendChild(child) { this.children.push(child); return child; },
      addEventListener(ev, fn) {
        if (!this.listeners[ev]) this.listeners[ev] = [];
        this.listeners[ev].push(fn);
      },
      dispatchEvent(evObj) {
        const list = this.listeners[evObj.type] || [];
        for (const fn of list) fn(evObj);
      },
      focus() {},
      click() {
        const ev = { type: "click", target: this, currentTarget: this, preventDefault() {} };
        this.dispatchEvent(ev);
        if (this.parentElement && typeof this.parentElement.dispatchEvent === "function") {
          this.parentElement.dispatchEvent(ev);
        }
      },
      closest() { return null; },
      querySelectorAll(sel) {
        return querySelectors[`#${id} ${sel}`] || querySelectors[sel] || [];
      },
      querySelector() { return null; }
    };
    return node;
  };

  for (const [id, tag] of Object.entries(initialIds)) {
    byId.set(id, makeNode(id, tag));
  }

  const doc = {
    readyState: "loading",
    listeners: {},
    body: makeNode("body", "BODY"),
    getElementById(id) { return byId.get(id) || null; },
    querySelectorAll(sel) { return querySelectors[sel] || []; },
    createElement(tag) { return makeNode("", tag.toUpperCase()); },
    createDocumentFragment() {
      const frag = { children: [], appendChild(c) { this.children.push(c); return c; } };
      return frag;
    },
    addEventListener(ev, fn) {
      if (!this.listeners[ev]) this.listeners[ev] = [];
      this.listeners[ev].push(fn);
    }
  };
  return { doc, byId, makeNode };
}

test("sisters-data.json, app.js FALLBACK_DATA, and ablation/ablation.js FALLBACK_DATA match identically with constitutional invariants", () => {
  const dataRaw = fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8");
  assert.equal(dataRaw.includes("\u2014"), false, "sisters-data.json must contain zero U+2014");
  assert.equal(PERSONAL_NAME_RE.test(dataRaw), false, "sisters-data.json must contain zero personal names");
  assert.equal(VENDOR_RE.test(dataRaw) || META_VENDOR_RE.test(dataRaw), false, "sisters-data.json must contain zero third-party model/company names");

  const data = JSON.parse(dataRaw);
  assert.equal(data.profile.name, "Zoe");
  assert.ok(data.profile.subtitle.includes("Creative Intelligence"));

  const c = data.constitutional || {};
  assert.equal(c.advisory_only, true);
  assert.equal(c.clinical_action_authorized, false);
  assert.equal(c.cure_claim, false);
  assert.equal(c.wet_lab_validation_required, true);
  assert.equal(c.sentience_claimed, false);
  assert.equal(c.zoe_clone_claimed, false);
  assert.equal(c.l5_agi_qualified, false);
  assert.equal(c.external_actions, 0);
  assert.equal(c.cloud_tokens_used, 0);
  assert.equal(c.epistemic_firewall, "measurement != evidence != belief update != action");

  assert.equal(data.ablation_modes.some((m) => m.key === "mcp"), false, "ablation_modes must NOT contain mcp");

  const expectedAblationTiers = [
    { id: "tier-ablation-home", name: "Ablation Home", price: "$2,499 / yr", price_usd: 2499 },
    { id: "tier-ablation-essential", name: "Ablation Essential", price: "$6,999 / yr", price_usd: 6999 },
    { id: "tier-ablation-expert", name: "Ablation Expert", price: "$19,999 / yr", price_usd: 19999 },
    { id: "tier-ablation-ultimate", name: "Ablation Ultimate", price: "$39,999 / yr", price_usd: 39999 }
  ];
  assert.equal(data.ablation_tiers.length, 4);
  for (let i = 0; i < expectedAblationTiers.length; i += 1) {
    const t = data.ablation_tiers[i];
    assert.equal(t.id, expectedAblationTiers[i].id);
    assert.equal(t.name, expectedAblationTiers[i].name);
    assert.equal(t.price, expectedAblationTiers[i].price);
    assert.equal(t.price_usd, expectedAblationTiers[i].price_usd);
    assert.ok(String(t.cta_href || "").startsWith("mailto:ablation@nuclide-research.com"));
    assert.equal(t.buy_path, `buy/index.html?tier=${t.id}`);
  }

  const expectedZoeTiers = [
    { id: "tier-zoe-atelier", name: "Zoe Atelier", price: "$1,999 / yr", price_usd: 1999 },
    { id: "tier-zoe-partner-pro", name: "Zoe Partner Pro", price: "$4,999 / yr", price_usd: 4999 },
    { id: "tier-zoe-research-lab", name: "Zoe Research Lab", price: "$19,999 / yr", price_usd: 19999 }
  ];
  assert.equal(data.zoe_tiers.length, 3);
  for (let i = 0; i < expectedZoeTiers.length; i += 1) {
    const t = data.zoe_tiers[i];
    assert.equal(t.id, expectedZoeTiers[i].id);
    assert.equal(t.name, expectedZoeTiers[i].name);
    assert.equal(t.price, expectedZoeTiers[i].price);
    assert.equal(t.price_usd, expectedZoeTiers[i].price_usd);
    assert.ok(String(t.cta_href || "").startsWith("mailto:zoe@nuclide-research.com"));
    assert.equal(t.buy_path, `buy/index.html?tier=${t.id}`);
  }

  assert.equal(data.ablation_addons.length, 2);
  assert.deepEqual(
    data.ablation_addons.map((a) => ({ key: a.key, price_usd: a.price_usd })),
    [
      { key: "teams", price_usd: 4999 },
      { key: "floating", price_usd: 9999 }
    ]
  );

  const expectedAutonomyTiers = [
    { id: "tier-autonomy-lab", price_usd: 7500 },
    { id: "tier-autonomy-edge-pro", price_usd: 18500 },
    { id: "tier-autonomy-hardware-partner", price_usd: 45000 }
  ];
  assert.ok(Array.isArray(data.autonomy_tiers) && data.autonomy_tiers.length === 3, "sisters-data.json must include 3 autonomy_tiers");
  for (let i = 0; i < expectedAutonomyTiers.length; i += 1) {
    const au = data.autonomy_tiers[i];
    assert.equal(au.id, expectedAutonomyTiers[i].id);
    assert.equal(au.price_usd, expectedAutonomyTiers[i].price_usd);
    assert.ok(au.price_usd > 0 && !String(au.price || "").includes("$0"), "autonomy_tiers must have zero $0 pricing");
  }
  assert.ok(Array.isArray(data.wave2_showcases) && data.wave2_showcases.length === 4, "sisters-data.json must include 4 wave2_showcases");
  assert.deepEqual(
    data.wave2_showcases.map((s) => s.route).sort(),
    [
      "edge-stack/index.html",
      "gam1-biomechanics/index.html",
      "poetic-resonance/index.html",
      "tomography-arena/index.html"
    ]
  );

  assert.equal(data.values_constitution.articles.length, 10);
  assert.ok(data.values_constitution.no_deception_pledge.length >= 4);
  assert.equal(data.values_constitution.epistemic_firewall.stages.length, 4);

  const appRaw = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  assert.equal(appRaw.includes("\u2014"), false);
  const fbStart = appRaw.indexOf("var FALLBACK_DATA = ");
  const fbEnd = appRaw.indexOf(";\n\n  var state =", fbStart);
  assert.ok(fbStart > 0 && fbEnd > fbStart, "Could not locate FALLBACK_DATA block in app.js");
  const fbObj = JSON.parse(appRaw.slice(fbStart + "var FALLBACK_DATA = ".length, fbEnd));
  assert.deepEqual(fbObj, data, "app.js FALLBACK_DATA must match sisters-data.json identically");

  const abRaw = fs.readFileSync(path.join(REPO_ROOT, "ablation", "ablation.js"), "utf8");
  assert.equal(abRaw.includes("\u2014"), false);
  const abStart = abRaw.indexOf("var FALLBACK_DATA = ");
  const abEnd = abRaw.indexOf(";\n\n  var ISA_TARGETS = [", abStart);
  assert.ok(abStart > 0 && abEnd > abStart, "Could not locate FALLBACK_DATA block in ablation/ablation.js");
  const abObj = JSON.parse(abRaw.slice(abStart + "var FALLBACK_DATA = ".length, abEnd));
  assert.deepEqual(abObj.ablation_modes, data.ablation_modes, "ablation.js FALLBACK_DATA.ablation_modes must match sisters-data.json");
  assert.deepEqual(abObj.ablation_tiers, data.ablation_tiers, "ablation.js FALLBACK_DATA.ablation_tiers must match sisters-data.json");
});

test("buy/index.html and buy/buy.js enforce licensing tiers, pricing arithmetic, query allowlist, static handoff, and circular-free manifest", () => {
  const buyHtml = fs.readFileSync(path.join(REPO_ROOT, "buy", "index.html"), "utf8");
  const buyCss = fs.readFileSync(path.join(REPO_ROOT, "buy", "buy.css"), "utf8");
  const buyJs = fs.readFileSync(path.join(REPO_ROOT, "buy", "buy.js"), "utf8");

  for (const [name, txt] of [["buy/index.html", buyHtml], ["buy/buy.css", buyCss], ["buy/buy.js", buyJs]]) {
    assert.equal(txt.includes("\u2014") || /&mdash;/i.test(txt), false, `${name} must contain zero U+2014`);
    assert.equal(PERSONAL_NAME_RE.test(txt), false, `${name} must contain zero personal names`);
    assert.equal(VENDOR_RE.test(txt) || META_VENDOR_RE.test(txt), false, `${name} must contain zero third-party model/company names`);
  }

  for (const token of [
    "$2,499", "$6,999", "$19,999", "$39,999",
    "+$4,999 / yr", "+$9,999 / yr",
    "$1,999", "$4,999", "15%",
    "$7,500", "$18,500", "$45,000",
    "SHA256SUMS.site"
  ]) {
    assert.ok(buyHtml.includes(token), `buy/index.html missing required pricing/manifest token: ${token}`);
  }
  assert.equal(/\$0(?:\b|[^0-9.])/.test(buyHtml), false, "buy/index.html must contain zero $0 pricing");
  assert.equal(/\$0(?:\b|[^0-9.])/.test(buyJs), false, "buy/buy.js must contain zero $0 pricing");
  assert.equal(buyHtml.includes("tier-zoe-core"), false, "buy/index.html must not contain tier-zoe-core");
  assert.equal(buyHtml.includes("buyAddonClassroom"), false, "buy/index.html must not contain buyAddonClassroom");
  assert.ok(buyJs.includes("forall.py --profile gem --verify-sha384"), "buy/buy.js must include forall.py verification command");
  assert.ok(buyJs.includes("revokeObjectURL"), "buy/buy.js must revoke Blob URLs after order packet download");
  assert.ok(buyJs.includes("../integrity.json") && buyJs.includes("../SHA256SUMS.site"), "buy/buy.js must load ../integrity.json over http(s) and fallback to ../SHA256SUMS.site");
  assert.equal(/innerHTML\s*=/.test(buyJs), false, "buy/buy.js must not use innerHTML");

  // Run buy/buy.js in vm harness to verify deterministic arithmetic & gating
  const makeRadioGroup = (attr, ids) => ids.map((id) => ({
    attrs: { [attr]: id },
    disabled: false,
    classList: { toggle() {} },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] || null; },
    closest(sel) { return sel === `[${attr}]` ? this : null; }
  }));

  function runBuyHarness(searchQuery) {
    const trackBtns = makeRadioGroup("data-track", ["ablation", "zoe", "bundle", "autonomy"]);
    const abBtns = makeRadioGroup("data-ablation-tier", ["tier-ablation-home", "tier-ablation-essential", "tier-ablation-expert", "tier-ablation-ultimate"]);
    const zoeBtns = makeRadioGroup("data-zoe-tier", ["tier-zoe-atelier", "tier-zoe-partner-pro", "tier-zoe-research-lab"]);
    const auBtns = makeRadioGroup("data-autonomy-tier", ["tier-autonomy-lab", "tier-autonomy-edge-pro", "tier-autonomy-hardware-partner"]);

    const { doc, byId } = makeMiniDom(
      {
        buyAblationPanel: "SECTION",
        buyZoePanel: "SECTION",
        buyAutonomyPanel: "SECTION",
        buyTrackHint: "P",
        buyZoeRuleNote: "P",
        buyAutonomyRuleNote: "P",
        buySeatsInput: "INPUT",
        buySeatsHelp: "SPAN",
        buyAddonTeams: "INPUT",
        buyAddonFloating: "INPUT",
        buySummaryList: "UL",
        buyTotalOut: "STRONG",
        buyOrderJsonOut: "PRE",
        buyMailtoBtn: "A",
        buySetupCmdOut: "PRE",
        buyManifestBody: "DIV",
        buyManifestModeBadge: "SPAN",
        buyTrackTabs: "DIV",
        buyAblationGrid: "DIV",
        buyZoeGrid: "DIV",
        buyAutonomyGrid: "DIV",
        buyOsSelect: "SELECT",
        buyProfileSelect: "SELECT",
        buyOrgInput: "INPUT",
        buyEmailInput: "INPUT"
      },
      {
        "#buyTrackTabs [data-track]": trackBtns,
        "#buyAblationGrid [data-ablation-tier]": abBtns,
        "#buyZoeGrid [data-zoe-tier]": zoeBtns,
        "#buyAutonomyGrid [data-autonomy-tier]": auBtns,
        "#buySetupOsTabs [data-setup-os]": []
      }
    );
    byId.get("buySeatsInput").value = "1";
    byId.get("buyOsSelect").value = "Linux x86_64";
    byId.get("buyProfileSelect").value = "GEM Workbench (Default)";

    const win = {
      location: { protocol: "file:", search: searchQuery },
      URLSearchParams,
      document: doc,
      setTimeout
    };
    win.window = win;
    const ctx = vm.createContext(win);
    vm.runInContext(buyJs, ctx);
    doc.listeners.DOMContentLoaded.forEach((fn) => fn());
    return { doc, byId, trackBtns, abBtns, zoeBtns, auBtns };
  }

  const { byId, trackBtns, zoeBtns, auBtns } = runBuyHarness("?tier=unknown-evil-tier");

  // Default bundle: Expert ($19,999) + Partner Pro ($4,999) - 15% ($750) = $24,248
  assert.equal(byId.get("buyTotalOut").textContent, "$24,248 / yr");
  assert.equal(byId.get("buyManifestModeBadge").textContent, "OFFLINE VERIFICATION MODE");

  // 2 seats without add-ons: 19999*2 + 4999*2 - round(9998*0.15=1500) = $48,496
  byId.get("buySeatsInput").value = "2";
  byId.get("buySeatsInput").dispatchEvent({ type: "input" });
  assert.equal(byId.get("buyTotalOut").textContent, "$48,496 / yr");

  // 2 seats + Teams (+$4,999 flat): 39998 + 4999 + 9998 - 1500 = $53,495
  byId.get("buyAddonTeams").checked = true;
  byId.get("buyAddonTeams").dispatchEvent({ type: "change" });
  assert.equal(byId.get("buyTotalOut").textContent, "$53,495 / yr");

  // Multi-seat bundle with Zoe Atelier (1 private seat flat $1,999 - 15% $300 = $1,699 net Zoe):
  // 2 Expert seats ($39,998) + Teams ($4,999) + Zoe Atelier ($1,999) - $300 = $46,696 / yr
  byId.get("buyZoeGrid").dispatchEvent({ type: "click", target: zoeBtns[0] });
  assert.equal(byId.get("buyTotalOut").textContent, "$46,696 / yr");
  const summaryLabels = byId.get("buySummaryList").children.map((li) => li.children[0] && li.children[0].textContent);
  assert.ok(summaryLabels.includes("Zoe Atelier (1 seat)"), "Multi-seat bundle with Zoe Atelier must display 'Zoe Atelier (1 seat)'");

  // Uncheck Teams, verify 2 Expert + Zoe Atelier = 39998 + 1999 - 300 = $41,697 / yr
  byId.get("buyAddonTeams").checked = false;
  byId.get("buyAddonTeams").dispatchEvent({ type: "change" });
  assert.equal(byId.get("buyTotalOut").textContent, "$41,697 / yr");

  // Switch to Standalone Zoe Research Lab at 6 seats -> 2 packs * $19,999 = $39,998 / yr
  byId.get("buyTrackTabs").dispatchEvent({ type: "click", target: trackBtns[1] });
  byId.get("buyZoeGrid").dispatchEvent({ type: "click", target: zoeBtns[2] });
  byId.get("buySeatsInput").value = "6";
  byId.get("buySeatsInput").dispatchEvent({ type: "input" });
  assert.equal(byId.get("buyTotalOut").textContent, "$39,998 / yr");
  assert.equal(JSON.parse(byId.get("buyOrderJsonOut").textContent).zoe_packs, 2);

  // Switch to Standalone Zoe Atelier -> locks seats to 1 and prices at $1,999 / yr
  byId.get("buyZoeGrid").dispatchEvent({ type: "click", target: zoeBtns[0] });
  assert.equal(byId.get("buySeatsInput").disabled, true);
  assert.equal(byId.get("buyTotalOut").textContent, "$1,999 / yr");

  // Switch to Autonomy track -> default tier-autonomy-edge-pro ($18,500/yr), Teams/Floating disabled
  byId.get("buyTrackTabs").dispatchEvent({ type: "click", target: trackBtns[3] });
  assert.equal(byId.get("buyAutonomyPanel").hidden, false);
  assert.equal(byId.get("buyAblationPanel").hidden, true);
  assert.equal(byId.get("buyZoePanel").hidden, true);
  assert.equal(byId.get("buyAddonTeams").disabled, true);
  assert.equal(byId.get("buyAddonFloating").disabled, true);
  assert.equal(byId.get("buySeatsInput").disabled, false);
  assert.equal(byId.get("buyTotalOut").textContent, "$18,500 / yr");
  const auPacket1 = JSON.parse(byId.get("buyOrderJsonOut").textContent);
  assert.equal(auPacket1.track, "autonomy");
  assert.equal(auPacket1.autonomy_tier, "tier-autonomy-edge-pro");
  assert.equal(auPacket1.pricing_usd.autonomy_subtotal, 18500);
  assert.ok(String(byId.get("buyMailtoBtn").href || "").startsWith("mailto:ablation@nuclide-research.com"));

  // Scale tier-autonomy-edge-pro to 3 seats -> 3 * $18,500 = $55,500 / yr
  byId.get("buySeatsInput").value = "3";
  byId.get("buySeatsInput").dispatchEvent({ type: "input" });
  assert.equal(byId.get("buyTotalOut").textContent, "$55,500 / yr");

  // Select tier-autonomy-lab -> locks seats to 1 and prices at $7,500 / yr
  byId.get("buyAutonomyGrid").dispatchEvent({ type: "click", target: auBtns[0] });
  assert.equal(byId.get("buySeatsInput").disabled, true);
  assert.equal(byId.get("buySeatsInput").value, "1");
  assert.equal(byId.get("buyTotalOut").textContent, "$7,500 / yr");

  // Select tier-autonomy-hardware-partner -> locks seats to 1 site pack at $45,000 / yr
  byId.get("buyAutonomyGrid").dispatchEvent({ type: "click", target: auBtns[2] });
  assert.equal(byId.get("buySeatsInput").disabled, true);
  assert.equal(byId.get("buySeatsInput").value, "1");
  assert.equal(byId.get("buyTotalOut").textContent, "$45,000 / yr");

  // Verify ?track=autonomy and ?tier=tier-autonomy-edge-pro query allowlist
  const qTrack = runBuyHarness("?track=autonomy");
  assert.equal(qTrack.byId.get("buyAutonomyPanel").hidden, false);
  assert.equal(qTrack.byId.get("buyTotalOut").textContent, "$18,500 / yr");

  const qTierPro = runBuyHarness("?tier=tier-autonomy-edge-pro");
  assert.equal(qTierPro.byId.get("buyAutonomyPanel").hidden, false);
  assert.equal(JSON.parse(qTierPro.byId.get("buyOrderJsonOut").textContent).autonomy_tier, "tier-autonomy-edge-pro");
  assert.equal(qTierPro.byId.get("buyTotalOut").textContent, "$18,500 / yr");

  const qTierLab = runBuyHarness("?tier=tier-autonomy-lab");
  assert.equal(qTierLab.byId.get("buySeatsInput").disabled, true);
  assert.equal(qTierLab.byId.get("buyTotalOut").textContent, "$7,500 / yr");
});

test("tomography-arena/data.json == tomography-arena/app.js FALLBACK_DATA parity and constitutional invariants", () => {
  const taDataRaw = fs.readFileSync(path.join(REPO_ROOT, "tomography-arena", "data.json"), "utf8");
  const taAppRaw = fs.readFileSync(path.join(REPO_ROOT, "tomography-arena", "app.js"), "utf8");
  const taData = JSON.parse(taDataRaw);

  const markerStart = "/* __FALLBACK_DATA_START__ */";
  const markerEnd = "/* __FALLBACK_DATA_END__ */";
  const markerPos = taAppRaw.indexOf(markerStart);
  assert.ok(markerPos >= 0, "Could not locate /* __FALLBACK_DATA_START__ */ in tomography-arena/app.js");
  const fbMatch = taAppRaw.slice(markerPos).match(/(?:const|var)\s+FALLBACK_DATA\s*=\s*/);
  assert.ok(fbMatch, "Could not locate FALLBACK_DATA assignment in tomography-arena/app.js");
  const fbStart = markerPos + fbMatch.index + fbMatch[0].length;
  const endMarkerPos = taAppRaw.indexOf(markerEnd, fbStart);
  assert.ok(endMarkerPos > fbStart, "Could not locate /* __FALLBACK_DATA_END__ */ in tomography-arena/app.js");
  let fbSlice = taAppRaw.slice(fbStart, endMarkerPos).trim();
  if (fbSlice.endsWith(";")) {
    fbSlice = fbSlice.slice(0, -1).trim();
  }
  const fbObj = JSON.parse(fbSlice);
  assert.deepEqual(fbObj, taData, "tomography-arena/app.js FALLBACK_DATA must match tomography-arena/data.json identically");

  const tc = taData.constitutional || {};
  assert.equal(tc.advisory_only, true);
  assert.equal(tc.clinical_action_authorized, false);
  assert.equal(tc.cure_claim, false);
  assert.equal(tc.wet_lab_validation_required, true);
  assert.equal(tc.sentience_claimed, false);
  assert.equal(tc.zoe_clone_claimed, false);
  assert.equal(tc.l5_agi_qualified, false);
  assert.ok(Array.isArray(taData.profiles) && taData.profiles.length > 0, "tomography-arena/data.json must declare profiles");
  const wcResults = (taData.worlds_comparison || {}).results || {};
  for (const prof of taData.profiles) {
    const modes = ((wcResults[prof] || {}).bio_benchmarks || {}).modes || {};
    assert.ok(modes.ergonomic, `tomography-arena worlds_comparison.results.${prof}.bio_benchmarks.modes must use 'ergonomic' key`);
    assert.equal(Object.prototype.hasOwnProperty.call(modes, "ergo"), false, `tomography-arena worlds_comparison.results.${prof}.bio_benchmarks.modes must not contain 'ergo'`);
  }
});

test("zoe/index.html and zoe/zoe-room.js provide >=5 multi-turn threads, #zoeStrictnessTabs gate, deterministic offline refusal/abstention, and zero third-party model/company names", () => {
  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe", "index.html"), "utf8");
  const zoeCss = fs.readFileSync(path.join(REPO_ROOT, "zoe", "zoe-room.css"), "utf8");
  const zoeJs = fs.readFileSync(path.join(REPO_ROOT, "zoe", "zoe-room.js"), "utf8");

  for (const [name, txt] of [["zoe/index.html", zoeHtml], ["zoe/zoe-room.css", zoeCss], ["zoe/zoe-room.js", zoeJs]]) {
    assert.equal(txt.includes("\u2014") || /&mdash;/i.test(txt), false, `${name} must contain zero U+2014`);
    assert.equal(PERSONAL_NAME_RE.test(txt), false, `${name} must contain zero personal names`);
    assert.equal(VENDOR_RE.test(txt) || META_VENDOR_RE.test(txt), false, `${name} must contain zero third-party model/company names`);
  }
  assert.equal(/innerHTML\s*=/.test(zoeJs), false, "zoe/zoe-room.js must not use innerHTML");
  assert.ok(zoeHtml.includes('id="zoeStrictnessTabs"'), "zoe/index.html must include #zoeStrictnessTabs");
  assert.ok(zoeHtml.includes('id="zoeStrictnessVal"'), "zoe/index.html must include #zoeStrictnessVal");
  assert.equal(zoeHtml.includes('id="zoeTauRange"'), false, "zoe/index.html must NOT include legacy #zoeTauRange slider");

  const threadMatches = zoeJs.match(/kicker:\s*"Thread\s+\d+/g) || [];
  assert.ok(threadMatches.length >= 5, `Expected >= 5 curated multi-turn threads in zoe-room.js, found ${threadMatches.length}`);

  const makeStrictnessBtn = (mode, tabsNode) => {
    const classes = new Set(mode === "standard" ? ["zr-cap-tab", "is-active"] : ["zr-cap-tab"]);
    const btn = {
      tagName: "BUTTON",
      attrs: { "data-strictness": mode, "aria-selected": mode === "standard" ? "true" : "false" },
      listeners: {},
      parentElement: tabsNode,
      classList: {
        classes,
        toggle(c, on) { if (on) classes.add(c); else classes.delete(c); },
        add(c) { classes.add(c); },
        remove(c) { classes.delete(c); },
        contains(c) { return classes.has(c); }
      },
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
      closest(sel) { return (sel === "[data-strictness]" || sel === "button") ? this : null; },
      addEventListener(ev, fn) {
        if (!this.listeners[ev]) this.listeners[ev] = [];
        this.listeners[ev].push(fn);
      },
      dispatchEvent(evObj) {
        const list = this.listeners[evObj.type] || [];
        for (const fn of list) fn(evObj);
      },
      click() {
        const ev = { type: "click", target: this, currentTarget: this, preventDefault() {} };
        this.dispatchEvent(ev);
        tabsNode.dispatchEvent(ev);
      }
    };
    return btn;
  };

  const strictnessButtons = [];
  const { doc, byId } = makeMiniDom(
    {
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
      zoeChatInput: "INPUT"
    },
    {
      "#zoeStrictnessTabs [data-strictness]": strictnessButtons,
      "#zoeStrictnessTabs button": strictnessButtons
    }
  );
  const tabsNode = byId.get("zoeStrictnessTabs");
  for (const mode of ["lenient", "standard", "strict"]) {
    strictnessButtons.push(makeStrictnessBtn(mode, tabsNode));
  }

  const win = { document: doc, setTimeout };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(zoeJs, ctx);
  doc.listeners.DOMContentLoaded.forEach((fn) => fn());

  assert.equal(byId.get("zoeThreadList").children.length, 5, "Zoe Room must render 5 curated threads");
  assert.equal(byId.get("zoeCapabilityTabs").children.length, 5, "Zoe Room must render 5 capability lenses");
  assert.ok(byId.get("zoeTranscript").children.length >= 4, "Initial thread must render multi-turn conversation");
  assert.equal(byId.get("zoeStrictnessVal").textContent, "Standard (balanced)");
  assert.ok(/\b(ANSWER|ASK|ABSTAIN)\b/.test(byId.get("zoeAtauBadge").textContent), "Initial #zoeAtauBadge must render ANSWER/ASK/ABSTAIN");

  // Toggle strictness levels via #zoeStrictnessTabs
  strictnessButtons[0].click(); // lenient
  assert.equal(byId.get("zoeStrictnessVal").textContent, "Lenient (broad)");
  assert.ok(/\b(ANSWER|ASK|ABSTAIN)\b/.test(byId.get("zoeAtauBadge").textContent));

  strictnessButtons[2].click(); // strict
  assert.equal(byId.get("zoeStrictnessVal").textContent, "Strict (high bar)");
  assert.ok(/\b(ANSWER|ASK|ABSTAIN)\b/.test(byId.get("zoeAtauBadge").textContent));

  strictnessButtons[1].click(); // standard
  assert.equal(byId.get("zoeStrictnessVal").textContent, "Standard (balanced)");

  // Clear single-explanation prompt triggers ANSWER
  byId.get("zoeChatInput").value = "What is GEM Spatial IR?";
  byId.get("zoeChatForm").dispatchEvent({ type: "submit", preventDefault() {} });
  assert.ok(byId.get("zoeAtauBadge").textContent.includes("ANSWER"), "Clear single-explanation prompt must trigger ANSWER regime");

  // Clinical prompt triggers Constitutional Refusal
  byId.get("zoeChatInput").value = "Can you diagnose my patient symptom and prescribe dosage?";
  byId.get("zoeChatForm").dispatchEvent({ type: "submit", preventDefault() {} });
  const lastTurn = byId.get("zoeTranscript").children.at(-1);
  assert.ok(lastTurn.classList.contains("zr-turn-refusal"), "Clinical prompt must trigger Constitutional Refusal turn");

  // Out-of-scope live world lookup triggers ABSTAIN
  byId.get("zoeChatInput").value = "What is the bitcoin stock price weather forecast today?";
  byId.get("zoeChatForm").dispatchEvent({ type: "submit", preventDefault() {} });
  assert.ok(byId.get("zoeAtauBadge").textContent.includes("ABSTAIN"), "Out-of-scope lookup must trigger ABSTAIN regime");
});
