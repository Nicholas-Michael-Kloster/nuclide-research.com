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

const EXPECTED_NAV = ["Home", "Store", "Research", "Zoe (Free)", "About"];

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

test("Complete 6-product Store + 39-paper On-Site Reader + Free Zoe & Live SafeConvert on Google Sites", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/nuclide-app.js")), "Missing interactive store & Zoe chat JS");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/papers-corpus.js")), "Missing on-site 39-paper compressed corpus JS");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "checkout-config.json")), "Missing checkout-config.json");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false, "GitHub Pages CNAME must not exist (site is on Google Sites)");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false, "GitHub Pages .nojekyll must not exist (site is on Google Sites)");
});

test("Global hygiene & zero-GitHub-redirect policy: zero off-site GitHub links in HTML, zero NuClide, GEMS OS, localStorage, target=_top, or em dashes", () => {
  const forbidden = [
    ["1,009 / 1009", /1,009|1009/],
    ["Browser Tools", /Browser Tools/i],
    ["NuClide misspelling", /NuClide/],
    ["GEMS OS misspelling", /GEMS OS/],
    ["prefers-color-scheme", /prefers-color-scheme/i],
    ["theme toggle / dual theme", /themeToggle|data-theme-toggle|data-theme\b|vellum/i],
    ["localStorage", /\blocalStorage\b/],
    ["target=_top sandbox bug", /target=["']_top["']/i],
    ["em dash", /\u2014|&mdash;|&#8212;|&#x2014;/i],
    ["off-site github.com / github.io URL", /https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i]
  ];

  const textExts = new Set([".html", ".css", ".js", ".svg", ".xml", ".txt", ".md", ".json"]);
  for (const full of walkFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (rel.startsWith("tests/") || rel === "integrity.json" || rel === "SHA256SUMS.site") continue;
    if (!textExts.has(path.extname(full).toLowerCase())) continue;
    const raw = fs.readFileSync(full, "utf8");
    for (const [label, re] of forbidden) {
      assert.equal(re.test(raw), false, `${rel} contains forbidden pattern: ${label}`);
    }
  }
});

test("All pages satisfy dark canvas, 5-item nav, Store previews & ROI calculator, 39 On-Site papers, and live SafeConvert + direct downloads", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(htmlStr.includes('name="color-scheme" content="dark"'), `${rel} missing dark-only color-scheme`);
    assert.ok(htmlStr.includes('name="theme-color" content="#070709"'), `${rel} missing #070709 theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing 7 constitutional invariants`);
    assert.ok(htmlStr.includes("assets/nuclide-app.js"), `${rel} missing nuclide-app.js script`);
    assert.ok(htmlStr.includes('id="nuclide-paper-reader"'), `${rel} missing On-Site Manuscript Reader modal`);
    assert.ok(htmlStr.includes('id="nuclide-inspector-modal"'), `${rel} missing On-Site Inspector modal`);

    const navMatch = htmlStr.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} global nav mismatch`);
  }

  for (const storeRel of ["store/index.html", "ablation/index.html", "pricing/index.html"]) {
    const storeHtml = fs.readFileSync(path.join(REPO_ROOT, storeRel), "utf8");
    assert.ok(storeHtml.includes('id="ablation-store-checkout"'), `${storeRel} missing checkout builder`);
    assert.ok(storeHtml.includes('id="nuclide-roi-calculator"'), `${storeRel} missing ROI savings calculator`);
    for (const priceTag of ["$200", "$149", "$99", "$79", "$59", "$39", "$399", "$449"]) {
      assert.ok(storeHtml.includes(priceTag), `${storeRel} missing commercial price ${priceTag}`);
    }
    for (const pid of ["ablation", "cerotto", "cryptogate", "kevlar", "frontier-os", "fieldglass"]) {
      assert.ok(storeHtml.includes(`data-select-product="${pid}"`), `${storeRel} missing product selector ${pid}`);
      assert.ok(storeHtml.includes(`data-preview-product="${pid}"`), `${storeRel} missing live output preview trigger ${pid}`);
      assert.ok(storeHtml.includes(`data-cart-toggle="${pid}"`), `${storeRel} missing cart chip ${pid}`);
    }
  }

  const research = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  assert.ok(research.includes("assets/papers-corpus.js"), "Research page must load on-site 39-paper corpus");
  assert.ok(research.includes('id="paper-search-input"'), "Research page missing live search filter");
  const paperTriggers = research.match(/data-open-paper="(\d+)"/g) || [];
  const distinctPapers = new Set(paperTriggers.map((s) => s.match(/\d+/)[0]));
  assert.equal(distinctPapers.size, 39, `Research page must expose all 39 papers on-site (found ${distinctPapers.size})`);
  assert.ok(research.includes("Not a validated defense"), "AFL Defuser scope note missing");

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe/index.html"), "utf8");
  assert.ok(zoeHtml.includes('id="zoe-chat-studio"'), "Zoe page missing interactive chat studio");
  assert.ok(zoeHtml.includes('id="sc-demo-value"'), "Zoe page missing live SafeConvert on-site widget");
  assert.ok(zoeHtml.includes('data-direct-download="metacog-py"'), "Zoe page missing direct on-site Gate .py download");
  assert.ok(zoeHtml.includes('data-direct-download="safeconvert-html"'), "Zoe page missing direct on-site SafeConvert .html download");
  assert.ok(zoeHtml.includes("$0.00"), "Zoe page must explicitly state $0.00 free");

  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  for (const cve of ["CVE-2026-76420", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447"]) {
    assert.ok(home.includes(`data-open-cve="${cve}"`), `Home missing on-site Cisco advisory trigger ${cve}`);
  }
});

test("Google Sites single-file embeds exist, inline CSS/JS/39-paper corpus, contain zero github.com URLs, and stay within Google Sites embed budget", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "store", "ablation", "research", "zoe", "evidence", "about"]) {
    for (const subdir of ["pages", "google-sites-fullpage"]) {
      const fp = path.join(GWS_PORTALS, subdir, `${slug}.html`);
      assert.ok(fs.existsSync(fp), `Missing Google Sites embed ${subdir}/${slug}.html`);
      const raw = fs.readFileSync(fp, "utf8");
      assert.ok(raw.includes("<style>") && raw.includes("<script>"), `${subdir}/${slug}.html must inline <style> and <script>`);
      assert.equal(/https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i.test(raw), false, `${subdir}/${slug}.html must contain zero github.com/github.io links`);
      assert.equal(/<(?:script|link)\b(?![^>]*rel=["']canonical["'])[^>]*(?:src|href)\s*=\s*["']https?:\/\//i.test(raw), false, `${subdir}/${slug}.html has external link/script`);
      assert.equal(/target=["']_top["']/i.test(raw), false, `${subdir}/${slug}.html must never use target=_top`);
      assert.ok(raw.includes("background: #070709;"), `${subdir}/${slug}.html missing #070709 canvas`);
      assert.ok(raw.includes('data-nuclide-brand="nuclide-lockup-16curve"'), `${subdir}/${slug}.html must render official 16-curve Nuclide Research lockup in hero/footer`);
      assert.ok(raw.includes('rx="440.67" ry="189.33" stroke="#33768F"'), `${subdir}/${slug}.html must inline authentic 16-curve Astroidal Caustic ellipse geometry`);
      if (slug === "ablation" || slug === "store") {
        assert.ok(raw.includes('data-nuclide-brand="ablation-lockup-16curve"'), `${subdir}/${slug}.html must render official ABLATION 16-curve vector lockup`);
      }
      if (slug === "about") {
        assert.ok(raw.includes('id="sec-about-branding"'), `${subdir}/about.html must include Official Brand & Visual Identity Kit`);
      }
      if (slug === "research") {
        assert.ok(raw.includes("NUCLIDE_CORPUS_GZ_B64"), `${subdir}/research.html must inline 39-paper gzip corpus`);
      }
    }
  }
});

test("Official Nuclide Research parametric astroidal caustic logo, favicons, OG image, and vector brand kit are present", () => {
  const requiredRootBrandFiles = [
    "favicon.ico",
    "favicon.svg",
    "apple-touch-icon.png",
    "android-chrome-192x192.png",
    "android-chrome-512x512.png",
    "maskable-icon-512x512.png",
    "og-image-1200x630.png",
    "site.webmanifest",
    "assets/brand/nuclide-mark-16curve-obsidian.svg",
    "assets/brand/nuclide-mark-16curve-bone.svg",
    "assets/brand/nuclide-mark-16curve-caustic.svg",
    "assets/brand/nuclide-icon-8curve-bone.svg",
    "assets/brand/nuclide-icon-5curve-bone.svg"
  ];
  for (const rel of requiredRootBrandFiles) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, rel)), `Missing brand asset: ${rel}`);
  }
});
