import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const GWS_PORTALS = "/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals";

const EXPECTED_HTML_PAGES = [
  "about/index.html",
  "evidence/index.html",
  "index.html",
  "projects/index.html",
  "research/index.html"
];

const EXPECTED_NAV = ["Home", "Research", "Projects", "Evidence", "About"];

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

test("Strict 5-page research scope: ONLY Home, Research, Projects, Evidence, and About exist", () => {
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
  for (const retired of ["pricing", "download", "capabilities", "assets/checkout.js"]) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, retired)), false, `retired commercial path ${retired} must be removed`);
  }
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

test("All 5 research pages satisfy dark canvas, 5-item nav, grounded facts, and constitutional metadata", () => {
  const WORD_RANGE = { "research/index.html": [300, 1500], "evidence/index.html": [300, 1100] };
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
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} global nav must contain ONLY the 5 research items`);

    const bodyMatch = htmlStr.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    assert.ok(bodyMatch, `${rel} missing <body>`);
    const bodyWords = countWords(stripTags(bodyMatch[1]));
    const [lo, hi] = WORD_RANGE[rel] || [120, 750];
    assert.ok(bodyWords >= lo && bodyWords <= hi, `${rel} body word count ${bodyWords} outside [${lo}, ${hi}]`);
    assert.ok(htmlStr.includes("<svg "), `${rel} missing bespoke inline SVG`);
    assert.equal(/\$\d|Buy|checkout|Perpetual Fallback/i.test(stripTags(bodyMatch[1])), false, `${rel} still contains commercial pricing copy`);
  }

  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  for (const cve of ["CVE-2026-76420", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447"]) {
    assert.ok(home.includes(cve), `Home missing verified Cisco advisory ${cve}`);
  }
  for (const metric of ["355.7 s", "138.2 s", "2,643", "745"]) {
    assert.ok(home.includes(metric), `Home missing measured gate metric ${metric}`);
  }

  const research = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  const paperLinks = research.match(/research-papers\/blob\/main\/papers\/\d{2}-[a-z0-9-]+\.pdf/g) || [];
  assert.equal(new Set(paperLinks).size, 21, "Research page must link all 21 paper PDFs exactly once each");
  assert.ok(research.includes("Not a validated defense"), "AFL Defuser scope note missing");
  assert.ok(research.includes("not a complexity-class reduction"), "Asymmetry paper scope note missing");
  assert.ok(research.includes("simulated ablation"), "Paper 21 simulation scope note missing");

  const projects = fs.readFileSync(path.join(REPO_ROOT, "projects/index.html"), "utf8");
  for (const token of ["GPL-3.0-or-later", "Existing commercial license holders keep their original terms", "ablation/releases/tag/v2.95.0", "zoe-metacog-gate"]) {
    assert.ok(projects.includes(token), `Projects missing ${token}`);
  }

  const evidence = fs.readFileSync(path.join(REPO_ROOT, "evidence/index.html"), "utf8");
  for (const token of ["sha256sum -c SHA256SUMS", "bench_baseline.json", "bench_after.json", "FAILURE", "4.69 tok/s", "5.94 tok/s", "3.44 tok/s", "benchmark_100_prompts_summary.json"]) {
    assert.ok(evidence.includes(token), `Evidence missing ${token}`);
  }

  const about = fs.readFileSync(path.join(REPO_ROOT, "about/index.html"), "utf8");
  assert.ok(about.includes("ablation@nuclide-research.com"), "About missing contact");
});

test("Google Sites single-file embeds exist, have zero external dependencies, and use target=_blank safely", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "research", "projects", "evidence", "about"]) {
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
    "assets/brand/ablation-lockup-horizontal-dark.svg",
    "assets/brand/ablation-lockup-horizontal-bone.svg"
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
