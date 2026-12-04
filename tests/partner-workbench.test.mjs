import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

test("partner and talk workbenches satisfy strict CSP, zero CDNs, zero inline handlers/styles, zero U+2014, zero acknowledgments, and all download links resolve", () => {
  const checkFiles = [
    path.join(REPO_ROOT, "partner", "index.html"),
    path.join(REPO_ROOT, "partner", "partner.css"),
    path.join(REPO_ROOT, "partner", "partner.js"),
    path.join(REPO_ROOT, "talk", "index.html"),
    path.join(REPO_ROOT, "talk", "talk.css"),
    path.join(REPO_ROOT, "talk", "talk.js")
  ];

  for (const p of checkFiles) {
    assert.ok(fs.existsSync(p), `Missing required workbench file: ${p}`);
    const content = fs.readFileSync(p, "utf8");
    assert.equal(content.includes("\u2014"), false, `Forbidden U+2014 em dash in ${p}`);
    assert.equal(/&mdash;/i.test(content), false, `Forbidden &mdash; entity in ${p}`);
  }

  const partnerHtml = fs.readFileSync(path.join(REPO_ROOT, "partner", "index.html"), "utf8");
  assert.equal(partnerHtml.includes("#acknowledgments"), false, "partner/index.html must NOT link to #acknowledgments");
  assert.equal(/\bid=["']acknowledgments["']/i.test(partnerHtml), false, "partner/index.html must NOT contain section#acknowledgments");

  for (const htmlRel of [["partner", "index.html"], ["talk", "index.html"]]) {
    const htmlPath = path.join(REPO_ROOT, ...htmlRel);
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.ok(html.includes("default-src 'self'"), `${htmlRel.join("/")} must enforce strict 'self' CSP`);
    assert.ok(html.includes("style-src 'self'"), `${htmlRel.join("/")} must enforce strict style-src 'self'`);
    assert.ok(html.includes("script-src 'self'"), `${htmlRel.join("/")} must enforce strict script-src 'self'`);
    assert.equal(/<style\b/i.test(html), false, `${htmlRel.join("/")} must contain zero inline <style> blocks`);
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, `${htmlRel.join("/")} must contain zero inline event handlers`);
    assert.equal(/\sstyle\s*=/i.test(html), false, `${htmlRel.join("/")} must contain zero inline style attributes`);

    const attrRe = /\b(?:href|src)="([^"]+)"/gi;
    let match;
    let checkedLocalLinks = 0;
    while ((match = attrRe.exec(html)) !== null) {
      const raw = match[1];
      if (
        raw.startsWith("#") ||
        raw.startsWith("mailto:") ||
        raw.startsWith("data:") ||
        raw.startsWith("https://github.com/") ||
        raw.startsWith("https://nuclide-research.com/") ||
        raw.startsWith("https://medium.com/") ||
        raw === "https://cash.app/$nicholaskloster2" ||
        raw.startsWith("https://nicholas-michael-kloster.github.io/")
      ) {
        continue;
      }
      assert.equal(/^https?:\/\//i.test(raw), false, `Unexpected external CDN or asset URL in ${htmlRel.join("/")}: ${raw}`);
      const cleanRel = raw.split("#")[0].split("?")[0];
      if (!cleanRel) continue;
      const resolved = path.resolve(path.dirname(htmlPath), cleanRel);
      assert.ok(fs.existsSync(resolved), `Broken relative asset/download link in ${htmlRel.join("/")}: ${raw} -> ${resolved}`);
      checkedLocalLinks += 1;
    }
    assert.ok(checkedLocalLinks >= 7, `Expected verified local links/downloads in ${htmlRel.join("/")}, got ${checkedLocalLinks}`);
  }
});

test("sisters-data.json, app.js FALLBACK_DATA, and research/research.js FALLBACK_RESEARCH_INDEX match identically with constitutional invariants", () => {
  const dataRaw = fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8");
  const data = JSON.parse(dataRaw);
  assert.equal(data.research_index.length, 17, "Expected all 17 verified research_index contracts");

  assert.equal("acknowledgments" in data, false, "sisters-data.json must NOT contain obsolete acknowledgments array");
  assert.equal("founder_x" in (data.profile || {}), false, "sisters-data.json profile must NOT contain founder_x");

  const plateFiles = (data.plates || []).map((p) => String(p.file || p.src || ""));
  for (const plateFile of plateFiles) {
    assert.ok(
      plateFile.toLowerCase().endsWith(".svg") ||
        plateFile.endsWith("zoe-official-portrait.jpg") ||
        plateFile.endsWith("zoe-official-avatar-512.png"),
      `sisters-data.json plates must reference ONLY .svg, zoe-official-portrait.jpg, or zoe-official-avatar-512.png, got: ${plateFile}`
    );
  }
  for (const badPlate of ["nine-sisters-carbon-audit-scorecard.png", "portfolio-kc-research-bench.jpg"]) {
    assert.equal(
      plateFiles.some((f) => f.includes(badPlate)),
      false,
      `sisters-data.json plates must NOT reference ${badPlate}`
    );
  }
  for (const bucket of ["pillars", "apps_os", "releases", "hubs", "plates"]) {
    for (const item of (data[bucket] || [])) {
      for (const field of ["title", "summary", "desc", "description", "caption"]) {
        if (typeof item[field] === "string") {
          assert.equal(/\.\.\.\s*$/.test(item[field].trim()), false, `sisters-data.json ${bucket} item has truncated '...' in ${field}`);
        }
      }
    }
  }

  const c = data.constitutional || {};
  assert.equal(c.advisory_only, true, "constitutional.advisory_only must be true");
  assert.equal(c.clinical_action_authorized, false, "constitutional.clinical_action_authorized must be false");
  assert.equal(c.cure_claim, false, "constitutional.cure_claim must be false");
  assert.equal(c.wet_lab_validation_required, true, "constitutional.wet_lab_validation_required must be true");
  assert.equal(c.sentience_claimed, false, "constitutional.sentience_claimed must be false");
  assert.equal(c.zoe_clone_claimed, false, "constitutional.zoe_clone_claimed must be false");
  assert.equal(c.l5_agi_qualified, false, "constitutional.l5_agi_qualified must be false");

  const dataLower = dataRaw.toLowerCase();
  for (const [label, patterns] of [
    ["Zoe-GEM OS", ["zoe-gem os", "zoe gem os"]],
    ["Zoe Mobile OS", ["zoe mobile os"]],
    ["Zoe Voice", ["zoe voice"]],
    ["Zoe Frontier OS", ["zoe frontier os"]],
    ["Ablation", ["ablation"]],
    ["SafeConvert", ["safeconvert"]],
    ["CellGemma", ["cellgemma"]],
    ["Dorothy 3D Brain", ["dorothy 3d brain"]],
    ["Fieldglass", ["fieldglass"]],
    ["Maison Zoe CAD", ["maison zoe"]],
    ["9 Sisters", ["9 sisters"]],
    ["Zoe Safety Net", ["zoe safety net", "safety net"]]
  ]) {
    assert.ok(
      patterns.some((p) => dataLower.includes(p)),
      `sisters-data.json must showcase Zoe ecosystem pillar: ${label}`
    );
  }

  const appRaw = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  assert.equal(appRaw.includes("\u2014"), false, "app.js must contain zero U+2014 em dashes");
  const fbStart = appRaw.indexOf("var FALLBACK_DATA = ");
  const fbEnd = appRaw.indexOf(";\n\n  var HEX_EDGES = [", fbStart);
  assert.ok(fbStart > 0 && fbEnd > fbStart, "Could not locate FALLBACK_DATA block in app.js");
  const fbObj = JSON.parse(appRaw.slice(fbStart + "var FALLBACK_DATA = ".length, fbEnd));
  assert.deepEqual(fbObj, data, "app.js FALLBACK_DATA must match sisters-data.json identically");

  const resRaw = fs.readFileSync(path.join(REPO_ROOT, "research", "research.js"), "utf8");
  assert.equal(resRaw.includes("\u2014"), false, "research.js must contain zero U+2014 em dashes");
  const riStart = resRaw.indexOf("var FALLBACK_RESEARCH_INDEX = ");
  const riEnd = resRaw.indexOf(";\n\n  var state = {", riStart);
  assert.ok(riStart > 0 && riEnd > riStart, "Could not locate FALLBACK_RESEARCH_INDEX block in research.js");
  const riArr = JSON.parse(resRaw.slice(riStart + "var FALLBACK_RESEARCH_INDEX = ".length, riEnd));
  assert.deepEqual(riArr, data.research_index, "research.js FALLBACK_RESEARCH_INDEX must match sisters-data.json");

  const abRaw = fs.readFileSync(path.join(REPO_ROOT, "ablation", "ablation.js"), "utf8");
  assert.equal(abRaw.includes("\u2014"), false, "ablation.js must contain zero U+2014 em dashes");
  const abStart = abRaw.indexOf("var FALLBACK_DATA = ");
  const abEnd = abRaw.indexOf(";\n\n  var ISA_TARGETS = [", abStart);
  assert.ok(abStart > 0 && abEnd > abStart, "Could not locate FALLBACK_DATA block in ablation/ablation.js");
  const abObj = JSON.parse(abRaw.slice(abStart + "var FALLBACK_DATA = ".length, abEnd));
  assert.deepEqual(abObj.ablation_modes, data.ablation_modes, "ablation.js FALLBACK_DATA.ablation_modes must match sisters-data.json");
  assert.deepEqual(abObj.ablation_tiers, data.ablation_tiers, "ablation.js FALLBACK_DATA.ablation_tiers must match sisters-data.json");
  const expectedTiers = [
    { id: "tier-ablation-home", name: "Ablation Home", price: "$365 / yr" },
    { id: "tier-ablation-essential", name: "Ablation Essential", price: "$1,099 / yr" },
    { id: "tier-ablation-expert", name: "Ablation Expert", price: "$4,999 / yr" },
    { id: "tier-ablation-ultimate", name: "Ablation Ultimate", price: "$8,599 / yr" }
  ];
  assert.equal(data.ablation_tiers.length, 4, "Expected 4 Hex-Rays-aligned ablation_tiers entries");
  assert.equal(data.interaction_tiers.length, 4, "Expected 4 Hex-Rays-aligned interaction_tiers entries");
  for (let i = 0; i < expectedTiers.length; i += 1) {
    for (const tier of [data.ablation_tiers[i], data.interaction_tiers[i]]) {
      assert.equal(tier.id, expectedTiers[i].id);
      assert.equal(tier.name, expectedTiers[i].name);
      assert.equal(tier.price, expectedTiers[i].price);
      assert.ok(
        String(tier.cta_href || "").startsWith("mailto:ablation@nuclide-research.com"),
        "tier.cta_href must start with mailto:ablation@nuclide-research.com"
      );
      assert.notEqual(tier.cta_href, "#buy", `${tier.id} cta_href must NOT point to #buy`);
    }
  }
});

test("all 22 HTML pages coordinate onto the unified navigation system with zero U+2014", () => {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "tests" && entry.name !== "node_modules") {
      const candidate = path.join(entry.name, "index.html");
      if (fs.existsSync(path.join(REPO_ROOT, candidate))) {
        pages.push(candidate);
      }
    }
  }
  assert.equal(pages.length, 22, `Expected all 22 HTML pages (including zoe/, nick/, fieldglass/, frontier/, portfolio/, excluding removed shop), found ${pages.length}`);
  assert.equal(pages.includes(path.join("zoe", "index.html")), true, "zoe/index.html must exist");
  assert.equal(pages.includes(path.join("nick", "index.html")), true, "nick/index.html must exist");
  assert.equal(pages.includes(path.join("fieldglass", "index.html")), true, "fieldglass/index.html must exist");
  assert.equal(pages.includes(path.join("frontier", "index.html")), true, "frontier/index.html must exist");
  assert.equal(pages.includes(path.join("portfolio", "index.html")), true, "portfolio/index.html must exist");
  assert.equal(pages.includes(path.join("shop", "index.html")), false, "shop/index.html must not exist");

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(html.includes("\u2014"), false, `U+2014 em dash found in ${rel}`);
    assert.equal(/&mdash;/i.test(html), false, `&mdash; entity found in ${rel}`);
    assert.ok(html.includes("split-system.css"), `${rel} missing unified split-system.css`);
    assert.ok(html.includes("split-system.js"), `${rel} missing unified split-system.js`);
  }

  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  assert.ok(homeHtml.includes("./assets/zoe-official-portrait.jpg"), "index.html must display centered Zoe portrait");
  assert.ok(homeHtml.includes("./assets/zoe-gem.svg"), "index.html must display ruby-sprout emblem");
  assert.equal(homeHtml.includes("https://github.com/Nicholas-Michael-Kloster/ablation"), false, "index.html must NOT link to private ablation repo");
  assert.ok(homeHtml.includes('id="ablation-stage"'), "index.html must have #ablation-stage section");
  assert.ok(homeHtml.includes('id="editions"'), "index.html must have #editions section");
  assert.ok(homeHtml.includes('id="zoe-showcase"'), "index.html must have #zoe-showcase section");
  assert.ok(homeHtml.includes('id="research"'), "index.html must have consolidated #research gateway section");
  assert.ok(homeHtml.includes('id="capabilities"'), "index.html must have #capabilities section");
  assert.ok(homeHtml.includes('id="why-different"'), "index.html must have #why-different section");
  assert.ok(homeHtml.includes('id="zoe-frontier"'), "index.html must have #zoe-frontier section");
  assert.ok(homeHtml.includes('id="ecosystem"'), "index.html must have #ecosystem section");
  assert.ok(homeHtml.includes('id="career"'), "index.html must have #career section");
  assert.ok(homeHtml.includes('id="papers"'), "index.html must have #papers section");
  assert.equal(homeHtml.includes('id="plateLightbox"'), false, "decluttered index.html must NOT embed legacy #plateLightbox");
  assert.ok(homeHtml.includes("portfolio/index.html"), "index.html must link to portfolio/index.html");
  assert.ok(homeHtml.includes("$365") && homeHtml.includes("$1,099") && homeHtml.includes("$4,999") && homeHtml.includes("$8,599") && homeHtml.includes("GEM") && homeHtml.includes("Zoe"), "index.html must present Hex-Rays-aligned Ablation tiers, GEM, and Zoe");
  assert.ok(homeHtml.includes("nicholas@nuclide-research.com"), "index.html must display nicholas@nuclide-research.com");
  assert.ok(homeHtml.includes("https://github.com/Nicholas-Michael-Kloster"), "index.html must link to public GitHub profile");
  assert.ok(homeHtml.includes("https://medium.com/@zellkernel"), "index.html must link to Medium profile");
  assert.ok(homeHtml.includes("Anthropic"), "index.html #career must include Anthropic-ready VRP / A(S) attribution");
  assert.ok(homeHtml.includes("Model Training"), "index.html #career must name target role 'Model Training'");
  assert.ok(
    fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8").includes("Model Training"),
    "portfolio/index.html must name target role 'Model Training'"
  );
  assert.ok(
    /What\s+(?:We|I|Nicholas\s+Michael\s+Kloster)\s+Brings?\s+to\s+(?:Safety-First\s+Labs|the\s+Table)/i.test(homeHtml),
    "index.html #career must include 'What We Bring to Safety-First Labs' or 'What I/Nicholas Michael Kloster Bring(s) to the Table'"
  );
  assert.equal(
    /\bAnthropic\s+(?:employee|staff|engineer)\b|(?<!\bnot\s+)\bemployed\s+(?:at|by)\s+Anthropic\b/i.test(homeHtml),
    false,
    "index.html must NOT make false Anthropic employment claims"
  );
  const homeVisible = homeHtml.replace(/<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi, "");
  for (const inv of [
    "advisory_only=True",
    "clinical_action_authorized=False",
    "cure_claim=False",
    "wet_lab_validation_required=True",
    "sentience_claimed=False",
    "zoe_clone_claimed=False",
    "l5_agi_qualified=False"
  ]) {
    assert.ok(homeVisible.includes(inv), `index.html must visibly display constitutional invariant: ${inv}`);
  }
  for (const banned of ["Ablation Perpetual", "$500 one-time", "orders@", 'id="buy"', "Price-Match", "Stripe", "Lemon Squeezy", "$49/mo", "$2,400", "Pro Workstation", "Open Edition"]) {
    assert.equal(homeHtml.includes(banned), false, `index.html must NOT contain banned/fake-SaaS token: ${banned}`);
  }

  const abJs = fs.readFileSync(path.join(REPO_ROOT, "ablation", "ablation.js"), "utf8");
  const appJs = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  assert.ok(
    /activeIsZeroCloud[\s\S]{0,160}Zoe Offline/.test(abJs),
    "ablation/ablation.js activeIsZeroCloud must detect 'Zoe Offline' group for terminal bar header"
  );
  assert.ok(
    /activeIsZeroCloud[\s\S]{0,160}Zoe Offline/.test(appJs),
    "app.js activeIsZeroCloud must detect 'Zoe Offline' group for terminal bar header"
  );
});

test("index.html hero centers Ablation alongside Zoe Ruth Kloster and all 22 HTML pages enforce ?v=zoe58 (keeping 6 SRI tags bare)", () => {
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const h1Match = homeHtml.match(/<h1\b[\s\S]*?<\/h1>/i);
  assert.ok(h1Match, "index.html must contain an <h1>");
  assert.ok(h1Match[0].includes("Ablation"), "index.html <h1> must feature Ablation as flagship product");

  const topMatch = homeHtml.match(/<section\b[^>]*\bid=["']top["'][\s\S]*?<\/section>/i);
  assert.ok(topMatch, "index.html must contain #top hero section");
  const topHero = topMatch[0];
  assert.ok(topHero.includes("Zoe Ruth Kloster"), "index.html #top hero must showcase Zoe Ruth Kloster alongside Ablation");
  assert.ok(topHero.includes("Creative Intelligence"), "index.html #top hero must present Zoe Ruth Kloster as Creative Intelligence");
  assert.ok(topHero.includes("GEM") && topHero.includes("Zoe"), "index.html #top hero must showcase GEM and Zoe alongside Ablation");
  assert.ok(topHero.includes("./assets/zoe-official-portrait.jpg"), "index.html #top hero must include Zoe portrait");

  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "tests" && entry.name !== "node_modules") {
      const candidate = path.join(entry.name, "index.html");
      if (fs.existsSync(path.join(REPO_ROOT, candidate))) {
        pages.push(candidate);
      }
    }
  }
  assert.equal(pages.length, 22, `Expected 22 HTML pages, got ${pages.length}`);

  let sriAssetTagCount = 0;
  for (const rel of pages) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(/\?v=zoe56\b/i.test(html), false, `${rel} still contains stale ?v=zoe56 asset query string`);

    const assetTags = html.match(/<(?:link\b[^>]*rel=["']stylesheet["']|script\b[^>]*\bsrc=)[^>]*>/gi) || [];
    assert.ok(assetTags.length > 0, `${rel} must reference stylesheet/script assets`);
    for (const tag of assetTags) {
      const urlMatch = tag.match(/\b(?:href|src)=["']([^"']+)["']/i);
      assert.ok(urlMatch, `${rel} asset tag missing href/src: ${tag}`);
      const url = urlMatch[1];
      if (/\bintegrity=["']sha384-/i.test(tag)) {
        assert.equal(url.includes("?v="), false, `SRI-pinned tag in ${rel} must remain bare without ?v=: ${url}`);
        sriAssetTagCount += 1;
      } else {
        assert.ok(url.includes("?v=zoe58"), `${rel} non-SRI asset tag must use ?v=zoe58: ${url}`);
      }
    }
  }
  assert.equal(sriAssetTagCount, 6, `Expected exactly 6 bare SRI-pinned asset tags across audit/, crypto-lab/, vault/, got ${sriAssetTagCount}`);
});

test("zero Zoe-coordinator framing, zero stale paper/work counts, and full visibility of CERN, Tiny Zoe SIM OS, 94 monographs, 98 projects, and 57 components", () => {
  const walkExts = new Set([".html", ".js", ".json", ".svg", ".md"]);
  const allFiles = [];
  (function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "tests" || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
        if (rel === "integrity.json") continue;
        if (walkExts.has(path.extname(entry.name).toLowerCase()) || /^partner\/downloads\/[^/]+\.py$/i.test(rel)) {
          allFiles.push({ rel, full });
        }
      }
    }
  })(REPO_ROOT);

  const zoeCoordinatorPatterns = [
    /\bHoneycomb\s+coordinator\b/i,
    /\bCentral\s+Coordinator\b/i,
    /\bCore\s+Coordinator\b/i,
    /\bLead\s+Coordinator\b/i,
    /\bConstitutional\s+Coordinator\b/i,
    /\bCoordinator:\s*Zoe\b/i,
    /\bZoe\s*\(0\s*,\s*0\)\s*-\s*Coordinator\b/i,
    /central\s+coordinator\s+of\s+the\s+nine-sister\s+Honeycomb/i,
    /\bcoordinated\s+by\s+Zoe\b/i,
    /\bcoordinated\s+under\s+Zoe\b/i,
    /\bZoe\s*\(0\s*,\s*0\)\s+coordinates\b/i
  ];
  for (const { rel, full } of allFiles) {
    const raw = fs.readFileSync(full, "utf8");
    for (const pat of zoeCoordinatorPatterns) {
      const m = raw.match(pat);
      assert.equal(m, null, `Zoe coordinator framing found in ${rel}: ${m && m[0]}`);
    }
  }

  for (const rel of ["index.html", "partner/index.html", "research/index.html", "split-system.js", "sisters-data.json", "app.js", "search-index.json"]) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    for (const stale of ["Read All 66 Papers", "18 Papers & 17 Proofs", "18 Papers &amp; 17 Proofs", "(56 WORKS)"]) {
      assert.equal(raw.includes(stale), false, `${rel} contains stale count string: ${stale}`);
    }
  }

  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const resGatewayMatch = homeHtml.match(/<section\b[^>]*\bid=["']research["'][\s\S]*?<\/section>/i);
  assert.ok(resGatewayMatch, "index.html must include consolidated #research gateway section");
  assert.ok(resGatewayMatch[0].includes("research/index.html"), "index.html #research gateway must link to research/index.html");
  assert.ok(resGatewayMatch[0].includes("systems/index.html"), "index.html #research gateway must link to systems/index.html");

  const pageChecks = [
    {
      rel: "index.html",
      needles: ["ablation/index.html", "systems/index.html", "research/index.html", "94", "98", "57", "CERN", "Tiny Zoe"]
    },
    {
      rel: "ablation/index.html",
      needles: ["Zoe Ruth Kloster", "systems/index.html", "research/index.html", "94", "98", "57", "CERN", "Tiny Zoe"]
    },
    {
      rel: "systems/index.html",
      needles: ['id="cern-felix-lab"', 'id="tiny-zoe-sim"', "tz-howto-grid", "ZoeCard.java", "Q0.15", "ISO-7816-4", "FELIX", "Wupper", "0.99992", "57", "ablation/index.html"]
    },
    {
      rel: "research/index.html",
      needles: ["94", "98", "57", "CERN", "Tiny Zoe", "ablation/index.html"]
    },
    {
      rel: "portfolio/index.html",
      needles: ["CERN", "Tiny Zoe", "94", "98", "57", "ablation/index.html"]
    },
    {
      rel: "zoe/index.html",
      needles: ["ablation/index.html", "Ablation"]
    },
    {
      rel: "partner/index.html",
      needles: ["ablation/index.html", "94", "98", "57", "CERN", "Tiny Zoe"]
    },
    {
      rel: "nick/index.html",
      needles: ["ablation/index.html", "CERN", "Tiny Zoe", "94", "98", "57"]
    }
  ];

  for (const { rel, needles } of pageChecks) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    for (const needle of needles) {
      assert.ok(html.includes(needle), `${rel} missing required work-visibility token/link: ${needle}`);
    }
  }
});
