import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const GWS_PORTALS = "/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals";

const EXPECTED_HTML_PAGES = [
  "ablation/index.html",
  "gem-os/index.html",
  "index.html",
  "zoe/index.html"
];

const EXPECTED_NAV = ["Nuclide Research", "Zoe", "ABL\u2200TION", "GEM OS"];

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

test("Strict 4-page scope: ONLY Nuclide Research, Zoe, ABL∀TION, and GEM OS HTML pages exist", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false, "GitHub Pages CNAME must be removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false, "GitHub Pages .nojekyll must be removed");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "labs")), false, "labs/ (1,009 repos & Browser Tools) must be deleted");
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "gem1986")), false, "legacy gem1986/ must be deleted");
});

test("Global purge: zero 1,009 repos, Browser Tools, NuClide, GEMS OS, light mode, toggles, or em dashes", () => {
  const forbidden = [
    ["1,009 / 1009", /1,009|1009/],
    ["Browser Tools", /Browser Tools/i],
    ["NuClide misspelling", /NuClide/],
    ["GEMS OS misspelling", /GEMS OS/i],
    ["prefers-color-scheme", /prefers-color-scheme/i],
    ["theme toggle / dual theme", /themeToggle|data-theme-toggle|data-theme\b|vellum/i],
    ["localStorage", /\blocalStorage\b/],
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

test("All 4 pages satisfy 4-item nav, dark-only canvas #070709, word ceilings, and constitutional metadata", () => {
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
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} global nav must contain ONLY the 4 items`);

    const bodyMatch = htmlStr.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    assert.ok(bodyMatch, `${rel} missing <body>`);
    const bodyWords = countWords(stripTags(bodyMatch[1]));
    assert.ok(bodyWords <= 100, `${rel} body word count ${bodyWords} exceeds 100 max`);
    assert.ok(bodyWords <= 90, `${rel} body word count ${bodyWords} exceeds 90 target`);

    const h1Match = htmlStr.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    assert.ok(h1Match, `${rel} missing <h1>`);
    const h1Words = countWords(h1Match[1].replace(/<[^>]+>/g, ""));
    assert.ok(h1Words >= 3 && h1Words <= 7, `${rel} hero headline has ${h1Words} words (expected 3-7)`);

    const subMatch = htmlStr.match(/<p\s+class="hero-sub">([\s\S]*?)<\/p>/i);
    assert.ok(subMatch, `${rel} missing .hero-sub`);
    const subWords = countWords(subMatch[1].replace(/<[^>]+>/g, ""));
    assert.ok(subWords <= 18, `${rel} hero subheadline has ${subWords} words (max 18)`);

    const stages = [...htmlStr.matchAll(/<section\s+class="stage-section[^"]*"[\s\S]*?<\/section>/gi)];
    assert.ok(stages.length >= 1 && stages.length <= 3, `${rel} has ${stages.length} visual stages (max 3)`);

    for (const [idx, stageMatch] of stages.entries()) {
      const st = stageMatch[0];
      assert.ok(st.includes("<svg "), `${rel} stage ${idx + 1} missing centerpiece SVG`);
      const tMatch = st.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
      assert.ok(tMatch, `${rel} stage ${idx + 1} missing title`);
      const tWords = countWords(tMatch[1].replace(/<[^>]+>/g, ""));
      assert.ok(tWords >= 1 && tWords <= 4, `${rel} stage ${idx + 1} title has ${tWords} words (max 4)`);
      const cMatch = st.match(/<p\s+class="stage-caption">([\s\S]*?)<\/p>/i);
      assert.ok(cMatch, `${rel} stage ${idx + 1} missing caption`);
      const cWords = countWords(cMatch[1].replace(/<[^>]+>/g, ""));
      assert.ok(cWords <= 18, `${rel} stage ${idx + 1} caption has ${cWords} words (max 18)`);
    }
  }
});

test("Google Sites single-file embeds exist, have zero external dependencies, and match the 4 pages", () => {
  if (!fs.existsSync(GWS_PORTALS)) return;
  for (const slug of ["home", "zoe", "ablation", "gem-os"]) {
    const fp = path.join(GWS_PORTALS, "pages", `${slug}.html`);
    assert.ok(fs.existsSync(fp), `Missing Google Sites embed pages/${slug}.html`);
    const raw = fs.readFileSync(fp, "utf8");
    assert.ok(raw.includes("<style>"), `pages/${slug}.html must inline <style> for Google Sites`);
    assert.equal(/<(?:script|link)\b[^>]*(?:src|href)\s*=\s*["']https?:\/\//i.test(raw), false, `pages/${slug}.html has external link/script`);
    assert.ok(raw.includes("background: #070709;"), `pages/${slug}.html missing #070709 canvas`);
  }
});
