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

test("Complete 6-product Store + 39-paper Research + Free Zoe & Mobile Apps architecture on Google Sites", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "assets/nuclide-app.js")), "Missing interactive store & Zoe chat JS");
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "checkout-config.json")), "Missing checkout-config.json");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false, "GitHub Pages CNAME must not exist (site is on Google Sites)");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false, "GitHub Pages .nojekyll must not exist (site is on Google Sites)");
});

test("Global hygiene: zero NuClide, GEMS OS, 1,009 repos, Browser Tools, light mode, localStorage, target=_top, em dashes, or private-repo 404 URLs", () => {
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
    ["private commercial GitHub 404 link", /github\.com\/(?:Nicholas-Michael-Kloster|Ablation-Tool)\/(?:ablation|cerotto|kevlar|nuclide-cryptogate|zoe-frontier-os|fieldglass)\b/i]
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

test("All pages satisfy dark canvas, 5-item nav, 6-product + 2-bundle Storefront, 39 Research papers, and Free Zoe & Mobile downloads", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(htmlStr.includes('name="color-scheme" content="dark"'), `${rel} missing dark-only color-scheme`);
    assert.ok(htmlStr.includes('name="theme-color" content="#070709"'), `${rel} missing #070709 theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing 7 constitutional invariants`);
    assert.ok(htmlStr.includes("assets/nuclide-app.js"), `${rel} missing nuclide-app.js script`);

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
    for (const priceTag of ["$200", "$149", "$99", "$79", "$59", "$39", "$399", "$449"]) {
      assert.ok(storeHtml.includes(priceTag), `${storeRel} missing commercial price ${priceTag}`);
    }
    for (const pid of ["ablation", "cerotto", "cryptogate", "kevlar", "frontier-os", "fieldglass"]) {
      assert.ok(storeHtml.includes(`data-select-product="${pid}"`), `${storeRel} missing product selector ${pid}`);
      assert.ok(storeHtml.includes(`data-cart-toggle="${pid}"`), `${storeRel} missing cart chip ${pid}`);
    }
    assert.ok(storeHtml.includes('id="btn-buy-ablation"'), `${storeRel} missing purchase CTA button`);
    assert.ok(storeHtml.includes('id="buyer-email"'), `${storeRel} missing buyer email input`);
    assert.ok(storeHtml.includes('id="buyer-github"'), `${storeRel} missing buyer GitHub handle input`);
  }

  const research = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  const paperLinks = research.match(/research-papers\/blob\/main\/papers\/\d{2}-[a-z0-9-]+\.pdf/g) || [];
  assert.equal(new Set(paperLinks).size, 39, `Research page must link all 39 paper PDFs (found ${new Set(paperLinks).size})`);
  assert.ok(research.includes("26-qwen4-whitebox-equation-partitioning.pdf"), "Research missing Paper #26");
  assert.ok(research.includes("Not a validated defense"), "AFL Defuser scope note missing");
  assert.ok(research.includes("maison-zoe-hardware"), "Consolidated Maison Zoe Hardware repo missing");

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe/index.html"), "utf8");
  assert.ok(zoeHtml.includes('id="zoe-chat-studio"'), "Zoe page missing interactive chat studio");
  assert.ok(zoeHtml.includes('id="zoe-chat-input"'), "Zoe page missing chat input");
  assert.ok(zoeHtml.includes('id="zoe-chat-send"'), "Zoe page missing chat send button");
  assert.ok(zoeHtml.includes("Zoe/archive/refs/heads/main.zip"), "Zoe page missing direct free .zip download");
  assert.ok(zoeHtml.includes("Zoe Mobile Companion"), "Zoe page missing Zoe Mobile 23-Zapp showcase");
  assert.ok(zoeHtml.includes("$0.00"), "Zoe page must explicitly state $0.00 free");

  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  for (const cve of ["CVE-2026-76420", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447"]) {
    assert.ok(home.includes(cve), `Home missing Cisco advisory ${cve}`);
  }
});

test("Google Sites single-file embeds exist, inline CSS and interactive JS, and use target=_blank safely", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "store", "ablation", "research", "zoe", "evidence", "about"]) {
    for (const subdir of ["pages", "google-sites-fullpage"]) {
      const fp = path.join(GWS_PORTALS, subdir, `${slug}.html`);
      assert.ok(fs.existsSync(fp), `Missing Google Sites embed ${subdir}/${slug}.html`);
      const raw = fs.readFileSync(fp, "utf8");
      assert.ok(raw.includes("<style>") && raw.includes("<script>"), `${subdir}/${slug}.html must inline <style> and <script>`);
      assert.equal(/<(?:script|link)\b(?![^>]*rel=["']canonical["'])[^>]*(?:src|href)\s*=\s*["']https?:\/\//i.test(raw), false, `${subdir}/${slug}.html has external link/script`);
      assert.equal(/target=["']_top["']/i.test(raw), false, `${subdir}/${slug}.html must never use target=_top`);
      assert.ok(raw.includes("background: #070709;"), `${subdir}/${slug}.html missing #070709 canvas`);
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
