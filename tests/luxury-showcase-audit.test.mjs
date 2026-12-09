import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const GWS_PORTALS = "/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals";

const EXPECTED_HTML_PAGES = [
  "capabilities/index.html",
  "download/index.html",
  "index.html",
  "pricing/index.html"
];

const EXPECTED_NAV = ["Overview", "Capabilities", "Pricing", "Download"];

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

function stripTags(htmlStr) {
  return htmlStr
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<a[^>]*class="skip-link"[^>]*>[\s\S]*?<\/a>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&middot;/g, " ")
    .replace(/&#\d+;/g, " ");
}

function countWords(text) {
  const matches = text.match(/[A-Za-z0-9\u2200]+(?:[-'][A-Za-z0-9\u2200]+)*/g);
  return matches ? matches.length : 0;
}

test("Strict 4-page 100% ABL∀TION commercial scope: ONLY Overview, Capabilities, Pricing, and Download exist", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false, "GitHub Pages CNAME must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false, "GitHub Pages .nojekyll must not exist");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "zoe")), false, "legacy zoe/ page must be removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "gem-os")), false, "legacy gem-os/ page must be removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "ablation")), false, "legacy ablation/ duplicate page must be removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "labs")), false, "labs/ must be deleted");
});

test("Global hygiene: zero NuClide, GEMS OS, 1,009 repos, Browser Tools, light mode, toggles, target=_top, or em dashes", () => {
  const forbidden = [
    ["1,009 / 1009", /1,009|1009/],
    ["Browser Tools", /Browser Tools/i],
    ["NuClide misspelling", /NuClide/],
    ["GEMS OS misspelling", /GEMS OS/i],
    ["prefers-color-scheme", /prefers-color-scheme/i],
    ["theme toggle / dual theme", /themeToggle|data-theme-toggle|data-theme\b|vellum/i],
    ["localStorage", /\blocalStorage\b/],
    ["target=_top sandbox bug", /target=["']_top["']/i],
    ["em dash", /\u2014|&mdash;|&#8212;|&#x2014;/i]
  ];

  const textExts = new Set([".html", ".css", ".js", ".svg", ".xml", ".txt", ".md"]);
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

test("All 4 commercial pages satisfy dark canvas, 4-item nav, grounded facts, pricing/download anchors, and constitutional metadata", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(htmlStr.includes('name="color-scheme" content="dark"'), `${rel} missing dark-only color-scheme`);
    assert.ok(htmlStr.includes('name="theme-color" content="#070709"'), `${rel} missing #070709 theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing 7 constitutional invariants`);

    const navMatch = htmlStr.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} global nav must contain ONLY the 4 commercial items`);

    const bodyMatch = htmlStr.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    assert.ok(bodyMatch, `${rel} missing <body>`);
    const bodyWords = countWords(stripTags(bodyMatch[1]));
    assert.ok(bodyWords >= 120 && bodyWords <= 750, `${rel} body word count ${bodyWords} outside [120, 750]`);
    assert.ok(htmlStr.includes("<svg "), `${rel} missing bespoke inline SVG`);
  }

  // Verify grounded proof on Overview
  const overview = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  for (const cve of ["CVE-2026-76420", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447"]) {
    assert.ok(overview.includes(cve), `Overview missing verified Cisco advisory ${cve}`);
  }

  // Verify approved Precision Value Wedge prices & checkout builder on Pricing
  const pricing = fs.readFileSync(path.join(REPO_ROOT, "pricing/index.html"), "utf8");
  for (const token of ["$790", "$1,950", "$14.5k", "Perpetual Fallback", "ablation-checkout", "ablation@nuclide-research.com"]) {
    assert.ok(pricing.includes(token), `Pricing missing required commercial element: ${token}`);
  }

  // Verify live v2.95.0 release downloads on Download
  const download = fs.readFileSync(path.join(REPO_ROOT, "download/index.html"), "utf8");
  for (const asset of [
    "GEM-Linux.zip",
    "GEM-Windows-Native.zip",
    "GEM-macOS.zip",
    "forall.py",
    "ablation_tool-2.95.0-py3-none-any.whl",
    "ablation-2.95.0.tar.gz",
    "SHA256SUMS.txt"
  ]) {
    assert.ok(download.includes(asset), `Download page missing verified v2.95.0 asset: ${asset}`);
  }
});

test("Google Sites single-file embeds exist, have zero external dependencies, and use target=_blank safely", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["overview", "capabilities", "pricing", "download"]) {
    for (const subdir of ["pages", "google-sites-fullpage"]) {
      const fp = path.join(GWS_PORTALS, subdir, `${slug}.html`);
      assert.ok(fs.existsSync(fp), `Missing Google Sites embed ${subdir}/${slug}.html`);
      const raw = fs.readFileSync(fp, "utf8");
      assert.ok(raw.includes("<style>"), `${subdir}/${slug}.html must inline <style>`);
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
    "assets/brand/nuclide-icon-5curve-bone.svg",
    "assets/brand/nuclide-lockup-horizontal-dark.svg",
    "assets/brand/nuclide-lockup-horizontal-bone.svg",
    "assets/brand/ablation-mark-12strata-caustic.svg",
    "assets/brand/ablation-icon-6strata-caustic.svg",
    "assets/brand/ablation-tile-dark-caustic.svg",
    "assets/brand/ablation-lockup-horizontal-dark.svg"
  ];
  for (const rel of requiredRootBrandFiles) {
    assert.ok(fs.existsSync(path.join(REPO_ROOT, rel)), `Missing official Nuclide Research brand asset: ${rel}`);
  }

  const favSvg = fs.readFileSync(path.join(REPO_ROOT, "favicon.svg"), "utf8");
  assert.ok(favSvg.includes('viewBox="0 0 1000 1000"'), "favicon.svg must use parametric 1000x1000 astroidal caustic geometry");
  assert.ok(favSvg.includes("#0E1012") && favSvg.includes("#2E6E86") && favSvg.includes("#E9E3D3"), "favicon.svg must use Obsidian + Caustic palette");
  assert.equal((favSvg.match(/<ellipse\b/g) || []).length, 5, "favicon.svg must use the 5-curve optical favicon cut");

  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(htmlStr.includes('class="brand-emblem"'), `${rel} missing header Nuclide Research brand emblem`);
    assert.ok(htmlStr.includes('class="footer-emblem"'), `${rel} missing footer Nuclide Research brand emblem`);
    assert.ok(htmlStr.includes('rel="apple-touch-icon"'), `${rel} missing apple-touch-icon link`);
    assert.ok(htmlStr.includes('rel="manifest"'), `${rel} missing site.webmanifest link`);
    assert.ok(htmlStr.includes('property="og:image" content="https://nuclide-research.com/og-image-1200x630.png"'), `${rel} missing official OG image`);
  }
});
