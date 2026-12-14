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

const EXPECTED_NAV = ["Home", "Store", "Research", "Zoe", "About"];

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
  assert.equal(openCount, closeCount, `${label} has mismatched <script> (${openCount}) vs </script> (${closeCount}) tags!`);

  // Walk every inline <script>...</script> and confirm it ends cleanly without leaking trailing JS text into <body>
  const withoutScripts = htmlStr.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.equal(/function\s+initZoeChat|zoeOfflineReply|triggerBlobDownload/.test(withoutScripts), false,
    `${label} leaked raw JavaScript outside <script> tags!`);
}

test("Complete unified Nuclide Workbench Store + 39-paper Reader + Zoe & SafeConvert on Google Sites", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/nuclide-app.js")), "Missing interactive store & Zoe chat JS");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/papers-corpus.js")), "Missing 39-paper compressed corpus JS");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "checkout-config.json")), "Missing checkout-config.json");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "tools/set_stripe_links.py")), "Missing tools/set_stripe_links.py");
  const cfg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "checkout-config.json"), "utf8"));
  assert.equal(cfg.contract, "nuclide-store-checkout/v3", "checkout-config.json must use nuclide-store-checkout/v3");
  assert.equal(cfg.stripe_account_id, "acct_1UiPEa2MZSYvNNCq", "checkout-config.json must preserve stripe_account_id");
  assert.equal(cfg.sales_email, "ablation@nuclide-research.com", "checkout-config.json must preserve sales_email");
  for (const sku of ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"]) {
    assert.ok(Object.prototype.hasOwnProperty.call(cfg.stripe_links, sku), `Missing stripe_links.${sku}`);
  }
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false, "GitHub Pages CNAME must not exist (site is on Google Sites)");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false, "GitHub Pages .nojekyll must not exist (site is on Google Sites)");
});

test("Global hygiene, zero-GitHub-redirect, zero Zoe (Free), and zero self-referential redundant titles", () => {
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
    ["off-site github.com / github.io URL", /https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i],
    ["tacky Zoe (Free) label", /Zoe\s*\(Free\)/i],
    ["redundant 'here on nuclide' copy", /(?:right\s+here\s+on|here\s+on)\s+nuclide/i],
    ["redundant 'directly from this site' copy", /directly\s+from\s+this\s+site/i],
    ["redundant 'Nuclide Research Engineered' filler", /Nuclide\s+Research\s+Engineered/i],
    ["mixed bold-sans + italic-serif trope", /serif-em/i],
    ["fake terminal chrome", /terminal-chrome|terminal-specimen/i],
    ["fake catalog/figure/arch labels", /\b(?:CATALOG\s+0\d|FIG\.\s*0\d|ARCH\.\s*0\d)\b/],
    ["glowing status dot clutter", /glow-dot|pulse-dot/i]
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

  // Ensure nuclide-app.js contains zero literal </script substrings that break inline HTML embeds
  const appJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-app.js"), "utf8");
  assert.equal(/<\/script/i.test(appJs), false, "assets/nuclide-app.js must never contain literal </script>");
});

test("All pages satisfy Hex-Rays light canvas, clean 5-item nav (Zoe without Free), non-redundant titles, Store previews, 39 papers, and SafeConvert", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assertBalancedHtmlScripts(htmlStr, rel);
    assert.ok(htmlStr.includes('name="color-scheme" content="light"'), `${rel} missing light color-scheme`);
    assert.ok(htmlStr.includes('name="theme-color" content="#FFFFFF"'), `${rel} missing #FFFFFF theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing 7 constitutional invariants`);
    assert.ok(htmlStr.includes("assets/nuclide-app.js"), `${rel} missing nuclide-app.js script`);
    assert.ok(htmlStr.includes('id="nuclide-paper-reader"'), `${rel} missing Manuscript Reader modal`);
    assert.ok(htmlStr.includes('id="nuclide-inspector-modal"'), `${rel} missing Inspector modal`);
    assert.ok(htmlStr.includes('data-nuclide-release="v35"'), `${rel} missing v35 release stamp`);
    assert.ok(htmlStr.includes('data-nuclide-build="v41"'), `${rel} missing v41 build stamp`);

    // Subpage <title> tags and all <h1>/<h2> headings must never redundantly repeat the website name or domain
    const titleMatch = htmlStr.match(/<title>([\s\S]*?)<\/title>/i);
    assert.ok(titleMatch, `${rel} missing <title>`);
    if (rel !== "index.html") {
      assert.equal(/nuclide/i.test(titleMatch[1]), false, `${rel} subpage <title> redundantly includes site name: ${titleMatch[1]}`);
    }
    for (const hm of htmlStr.matchAll(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi)) {
      const hText = hm[1].replace(/<[^>]+>/g, "").trim();
      assert.equal(/nuclide-research\.com|nuclide\s+research/i.test(hText), false,
        `${rel} heading redundantly includes website name: "${hText}"`);
    }

    const navMatch = htmlStr.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} global nav mismatch`);
  }

  for (const storeRel of ["store/index.html", "ablation/index.html", "pricing/index.html"]) {
    const storeHtml = fs.readFileSync(path.join(REPO_ROOT, storeRel), "utf8");
    assert.ok(storeHtml.includes("Nuclide Workbench v1.1.0"), `${storeRel} missing Nuclide Workbench v1.1.0`);
    assert.ok(storeHtml.includes('id="ablation-store-checkout"'), `${storeRel} missing checkout builder`);
    assert.ok(storeHtml.includes('id="nuclide-roi-calculator"'), `${storeRel} missing ROI savings calculator`);
    for (const priceTag of ["$299", "$1,995", "$6,000", "$5,000", "$0"]) {
      assert.ok(storeHtml.includes(priceTag), `${storeRel} missing commercial price ${priceTag}`);
    }
    for (const sku of ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"]) {
      assert.ok(storeHtml.includes(`data-checkout-sku="${sku}"`), `${storeRel} missing checkout button ${sku}`);
      assert.ok(storeHtml.includes(`data-select-tier="${sku}"`), `${storeRel} missing tier selector ${sku}`);
      assert.ok(storeHtml.includes(`data-tier-toggle="${sku}"`), `${storeRel} missing order builder chip ${sku}`);
    }
    for (const mid of ["ablation", "kevlar", "cerotto", "cryptogate", "lab-vault", "frontier-os", "fieldglass"]) {
      assert.ok(storeHtml.includes(`data-preview-product="${mid}"`), `${storeRel} missing module preview trigger ${mid}`);
    }
  }

  const evidenceHtml = fs.readFileSync(path.join(REPO_ROOT, "evidence/index.html"), "utf8");
  assert.ok(evidenceHtml.includes('id="sec-ev-timi"'), "Evidence page must preserve AS/400 OPM TIMI section (e542bf7)");
  assert.ok(evidenceHtml.includes("02-QZRDPDSPCL") && evidenceHtml.includes("04-QZRDPEXTCL"), "Evidence page missing AS/400 TIMI program rows");

  const research = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  assert.ok(research.includes("assets/papers-corpus.js"), "Research page must load 39-paper corpus");
  assert.ok(research.includes('id="paper-search-input"'), "Research page missing live search filter");
  const paperTriggers = research.match(/data-open-paper="(\d+)"/g) || [];
  const distinctPapers = new Set(paperTriggers.map((s) => s.match(/\d+/)[0]));
  assert.equal(distinctPapers.size, 39, `Research page must expose all 39 papers (found ${distinctPapers.size})`);
  assert.ok(research.includes("Not a validated defense"), "AFL Defuser scope note missing");

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe/index.html"), "utf8");
  assert.ok(zoeHtml.includes('id="zoe-chat-studio"'), "Zoe page missing interactive chat studio");
  assert.ok(zoeHtml.includes('id="lab-handoff-demo"'), "Zoe page missing Lab Vault redaction demo");
  assert.ok(zoeHtml.includes('id="sc-demo-value"'), "Zoe page missing live SafeConvert widget");
  assert.ok(zoeHtml.includes('data:image/webp;base64,'), "Zoe page missing inline SafeConvert visual plates");
  assert.ok(zoeHtml.includes('safeconvert_excluded=true'), "Zoe page missing Zoe SafeConvert firewall spec");
  assert.ok(zoeHtml.includes('data-direct-download="metacog-py"'), "Zoe page missing Gate .py download");
  assert.ok(zoeHtml.includes('data-direct-download="safeconvert-html"'), "Zoe page missing SafeConvert .html download");

  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  assert.ok(home.includes("Nuclide Workbench v1.1.0"), "Home missing Nuclide Workbench v1.1.0 flagship banner");
  for (const cve of ["CVE-2026-76420", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447"]) {
    assert.ok(home.includes(`data-open-cve="${cve}"`), `Home missing Cisco advisory trigger ${cve}`);
  }
});

test("Google Sites single-file embeds have balanced <script> tags, zero JS leaks, inline CSS/JS/39-paper corpus, and zero github.com URLs", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "store", "ablation", "research", "zoe", "evidence", "about", "pricing", "download", "capabilities", "projects"]) {
    for (const subdir of ["pages", "google-sites-fullpage"]) {
      const fp = path.join(GWS_PORTALS, subdir, `${slug}.html`);
      assert.ok(fs.existsSync(fp), `Missing Google Sites embed ${subdir}/${slug}.html`);
      const raw = fs.readFileSync(fp, "utf8");
      assertBalancedHtmlScripts(raw, `${subdir}/${slug}.html`);
      assert.ok(raw.includes("<style>") && raw.includes("<script>"), `${subdir}/${slug}.html must inline <style> and <script>`);
      assert.equal(/https?:\/\/(?:[a-z0-9-]+\.)?(?:github\.com|github\.io)\b/i.test(raw), false, `${subdir}/${slug}.html must contain zero github.com/github.io links`);
      assert.equal(/https?:\/\/(?:www\.)?nuclide-research\.com\/assets\//i.test(raw), false, `${subdir}/${slug}.html must contain zero 404-prone nuclide-research.com/assets/ URLs`);
      assert.equal(/(?:href|src)=["'](?:\.\.\/)?assets\/(?:docs|brand)\//i.test(raw), false, `${subdir}/${slug}.html must contain zero relative assets/docs or assets/brand links`);
      assert.equal(/<(?:script|link)\b(?![^>]*rel=["']canonical["'])[^>]*(?:src|href)\s*=\s*["']https?:\/\//i.test(raw), false, `${subdir}/${slug}.html has external link/script`);
      assert.equal(/target=["']_top["']/i.test(raw), false, `${subdir}/${slug}.html must never use target=_top`);
      assert.equal(/Zoe\s*\(Free\)/i.test(raw), false, `${subdir}/${slug}.html must never contain Zoe (Free)`);
      assert.ok(raw.includes("background: #FFFFFF;"), `${subdir}/${slug}.html missing #FFFFFF light canvas`);
      assert.ok(raw.includes('data-nuclide-build="v41"'), `${subdir}/${slug}.html missing v41 build stamp`);
      assert.ok(raw.includes('data-nuclide-brand="16curve-caustic"'), `${subdir}/${slug}.html must render 16-curve caustic emblem`);
      assert.ok(raw.includes('rx="440.67" ry="189.33" stroke="#33768F"'), `${subdir}/${slug}.html must inline 16-curve Astroidal Caustic geometry`);
      assert.equal(raw.includes('Bone"><g'), false, `${subdir}/${slug}.html must not contain stray Bone"> SVG text artifact`);
      if (slug === "ablation" || slug === "store") {
        assert.ok(raw.includes('data-nuclide-brand="ablation-lockup-16curve"'), `${subdir}/${slug}.html must render ABLATION 16-curve vector lockup`);
      }
      if (slug === "about") {
        assert.ok(raw.includes('id="sec-about-branding"'), `${subdir}/about.html must include Visual Identity section`);
      }
      if (slug === "research") {
        assert.ok(raw.includes("NUCLIDE_CORPUS_GZ_B64"), `${subdir}/research.html must inline 39-paper gzip corpus`);
      }
    }
  }
});

test("Parametric astroidal caustic logo, favicons, OG image, and vector brand kit are present", () => {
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
