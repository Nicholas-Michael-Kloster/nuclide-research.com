import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const GWS_PORTALS = process.env.NUCLIDE_PORTALS_DIR || "/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals";

const EXPECTED_HTML_PAGES = [
  "ablation/index.html",
  "about/index.html",
  "capabilities/index.html",
  "download/index.html",
  "evidence/index.html",
  "index.html",
  "pricing/index.html",
  "projects/index.html",
  "research/index.html",
  "store/index.html",
  "zoe/index.html"
];

const EXPECTED_NAV = ["Home", "Features", "Pricing", "Zoe for Labs", "About"];

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".agents", "node_modules", "__pycache__"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

function assertBalancedHtmlScripts(htmlStr, label) {
  const openCount = (htmlStr.match(/<script\b[^>]*>/gi) || []).length;
  const closeCount = (htmlStr.match(/<\/script>/gi) || []).length;
  assert.equal(openCount, closeCount, `${label} has mismatched <script> (${openCount}) vs </script> (${closeCount}) tags`);
}

test("v47 sales site structure, 26 product screenshots, Stripe checkout config, and zero papers or SafeConvert", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/nuclide-app.js")), "Missing nuclide-app.js");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "assets/papers-corpus.js")), false, "papers-corpus.js must stay removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "assets/plates")), false, "SafeConvert plates must stay removed");
  const expectedShots = [
    "workbench-binary-triage.webp",
    "workbench-binary-pe.webp",
    "workbench-firewall.webp",
    "workbench-firewall-critical.webp",
    "workbench-forensics.webp",
    "workbench-crypto.webp",
    "workbench-lab-vault.webp",
    "cli-security-triage.webp",
    "cli-lab-vault.webp",
    "cli-ci-gate.webp",
    "workbench-binary-explorer.webp",
    "workbench-binary-treemap.webp",
    "zoe-desktop-home.webp",
    "dorothy-3d-tissue.webp",
    "dorothy-xray-nuclei.webp",
    "dorothy-3d-mri-slice.webp",
    "dorothy-language-circuit.webp",
    "dorothy-connectome-neon.webp",
    "dorothy-cad-wireframe.webp",
    "dorothy-plates-atlas.webp",
    "dorothy-neuro-atlas.webp",
    "dorothy-ask-zoe.webp",
    "zoe-mobile-showcase.webp",
    "zoe-mobile-suite.webp",
    "zoe-mobile-chat-vault.webp",
    "zoe-mobile-brain-qa.webp",
  ];
  for (const shot of expectedShots) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/screenshots", shot)), `Missing product screenshot ${shot}`);
  }
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "checkout-config.json")), "Missing checkout-config.json");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "tools/set_stripe_links.py")), "Missing tools/set_stripe_links.py");

  const cfg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "checkout-config.json"), "utf8"));
  assert.equal(cfg.contract, "nuclide-store-checkout/v3");
  assert.equal(cfg.stripe_account_id, "acct_1UiPEa2MZSYvNNCq");
  assert.equal(cfg.sales_email, "ablation@nuclide-research.com");
  for (const sku of ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"]) {
    assert.ok(Object.prototype.hasOwnProperty.call(cfg.stripe_links, sku), `Missing stripe_links.${sku}`);
  }
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false);
});

test("Global hygiene: zero SafeConvert, zero research papers, zero jargon bloat, zero em dashes", () => {
  const forbidden = [
    ["NuClide misspelling", /NuClide/],
    ["localStorage", /\blocalStorage\b/],
    ["target=_top", /target=["']_top["']/i],
    ["em dash", /\u2014|&mdash;|&#8212;|&#x2014;/i],
    ["off-site github URL", /https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i],
    ["SafeConvert reference", /SafeConvert/i],
    ["Simple offline pricing phrase", /Simple offline pricing/i],
    ["Zero Java jargon", /Zero Java/i],
    ["Air-gap ready jargon", /Air-gap ready/i],
    ["top_logprobs jargon", /top_logprobs/i],
    ["Edmonds-Karp jargon", /Edmonds-Karp/i],
    ["NISTIR 8367 academic ref", /NISTIR 8367/i],
    ["39 monographs / papers ref", /39\s+(?:monographs|papers|research papers)/i],
    ["papers-corpus reference", /papers-corpus\.js/i]
  ];

  const textExts = new Set([".html", ".css", ".js", ".svg", ".xml", ".txt", ".md", ".json"]);
  for (const full of walkFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (rel.startsWith("tests/") || rel === "integrity.json" || rel === "SHA256SUMS.site" || rel === "luxury.css" || rel === "GEMINI.md" || rel === "AGENTS.md") continue;
    if (!textExts.has(path.extname(full).toLowerCase())) continue;
    const raw = fs.readFileSync(full, "utf8");
    for (const [label, re] of forbidden) {
      assert.equal(re.test(raw), false, `${rel} contains forbidden pattern: ${label}`);
    }
  }

  const appJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-app.js"), "utf8");
  assert.equal(/<\/script/i.test(appJs), false, "nuclide-app.js must not contain literal </script>");
});

test("All 11 pages match v43 light canvas, 4-item commercial nav, pricing, and Zoe for Labs", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assertBalancedHtmlScripts(htmlStr, rel);
    assert.ok(htmlStr.includes('name="color-scheme" content="light"'), `${rel} missing light color-scheme`);
    assert.ok(htmlStr.includes('name="theme-color" content="#FFFFFF"'), `${rel} missing #FFFFFF theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing constitutional invariants`);
    assert.ok(htmlStr.includes("assets/nuclide-app.js"), `${rel} missing nuclide-app.js`);
    assert.ok(htmlStr.includes('data-nuclide-build="v48"'), `${rel} missing v48 build stamp`);
    assert.ok(htmlStr.includes('data-nuclide-brand="16curve-caustic"'), `${rel} missing Nuclide emblem`);

    const navMatch = htmlStr.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} nav mismatch`);
  }

  for (const storeRel of ["store/index.html", "ablation/index.html", "pricing/index.html"]) {
    const storeHtml = fs.readFileSync(path.join(REPO_ROOT, storeRel), "utf8");
    assert.ok(storeHtml.includes('id="ablation-store-checkout"'), `${storeRel} missing checkout panel`);
    for (const priceTag of ["$299", "$1,995", "$6,000", "$5,000"]) {
      assert.ok(storeHtml.includes(priceTag), `${storeRel} missing price ${priceTag}`);
    }
    for (const sku of ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"]) {
      assert.ok(storeHtml.includes(`data-checkout-sku="${sku}"`), `${storeRel} missing checkout button ${sku}`);
      assert.ok(storeHtml.includes(`data-tier-toggle="${sku}"`), `${storeRel} missing tier chip ${sku}`);
    }
  }

  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const homeImgs = [...homeHtml.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1]);
  assert.equal(homeImgs.length, 11, `Home page expected 11 product screenshots, got ${homeImgs.length}`);
  assert.equal(new Set(homeImgs).size, 11, "Home page must not duplicate screenshots");

  const galleryHtml = fs.readFileSync(path.join(REPO_ROOT, "projects/index.html"), "utf8");
  const galleryImgs = [...galleryHtml.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1]);
  assert.equal(galleryImgs.length, 16, `Screenshots page expected 16 product screenshots, got ${galleryImgs.length}`);
  assert.equal(new Set(galleryImgs).size, 16, "Screenshots page must not duplicate screenshots");

  const pricingHtml = fs.readFileSync(path.join(REPO_ROOT, "ablation/index.html"), "utf8");
  const pricingImgs = [...pricingHtml.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1]);
  assert.equal(pricingImgs.length, 6, `Pricing page expected 6 product screenshots, got ${pricingImgs.length}`);
  assert.equal(new Set(pricingImgs).size, 6, "Pricing page must not duplicate screenshots");

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe/index.html"), "utf8");
  assert.ok(zoeHtml.includes('id="lab-handoff-demo"'), "Zoe for Labs missing interactive redaction demo");
  const zoeImgs = [...zoeHtml.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1]);
  assert.equal(zoeImgs.length, 11, `Zoe for Labs expected 11 product screenshots, got ${zoeImgs.length}`);
  assert.equal(new Set(zoeImgs).size, 11, "Zoe for Labs must not duplicate screenshots");

  const totalUniqueSiteImgs = new Set([...homeImgs, ...galleryImgs, ...pricingImgs, ...zoeImgs]).size;
  assert.equal(totalUniqueSiteImgs, 26, `Expected 26 total unique screenshots live across site, got ${totalUniqueSiteImgs}`);
});

test("Google Sites single-file embeds are self-contained v43 builds with zero external links", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "store", "ablation", "research", "zoe", "evidence", "about", "pricing", "download", "capabilities", "projects"]) {
    for (const subdir of ["pages", "google-sites-fullpage"]) {
      const fp = path.join(GWS_PORTALS, subdir, `${slug}.html`);
      assert.ok(fs.existsSync(fp), `Missing embed ${subdir}/${slug}.html`);
      const raw = fs.readFileSync(fp, "utf8");
      assertBalancedHtmlScripts(raw, `${subdir}/${slug}.html`);
      assert.ok(raw.includes("<style>") && raw.includes("<script>"), `${subdir}/${slug}.html missing inline CSS/JS`);
      assert.ok(raw.includes('data-nuclide-build="v48"'), `${subdir}/${slug}.html missing v48 build stamp`);
      assert.ok(raw.includes('data-nuclide-brand="16curve-caustic"'), `${subdir}/${slug}.html missing Nuclide emblem`);
      assert.equal(/SafeConvert/i.test(raw), false, `${subdir}/${slug}.html must not contain SafeConvert`);
      assert.equal(/https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i.test(raw), false);
      assert.equal(/target=["']_top["']/i.test(raw), false);
      assert.ok(raw.includes("background: #FFFFFF;"), `${subdir}/${slug}.html missing light canvas`);
    }
  }
});
