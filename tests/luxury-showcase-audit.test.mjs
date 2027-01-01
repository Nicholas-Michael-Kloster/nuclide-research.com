import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const EXPECTED_HTML_PAGES = [
  "gem/index.html",
  "index.html",
  "research/index.html"
];

const DELETED_LEGACY_PATHS = [
  "about",
  "equations",
  "evidence",
  "ablation",
  "ai-infra",
  "capabilities",
  "certifications",
  "portfolio",
  "projects",
  "zoe",
  "pricing",
  "store",
  "download",
  "checkout-config.json",
  "tools/set_stripe_links.py",
  "tools/ablation_updates.json",
  "tools/build_certifications_data.py",
  "tools/build_repos_catalog.py",
  "tools/drive_software_manifest.json",
  "tools/log_ablation_update.py",
  "assets/nuclide-ablation-updates.js",
  "assets/nuclide-ai-infra.js",
  "assets/nuclide-certifications.js",
  "assets/nuclide-repos-catalog.js",
  "assets/nuclide-y2k-ads.js",
  "assets/docs",
  "CNAME",
  ".nojekyll"
];

const EXPECTED_TABS = [
  "Home",
  "GEM-47",
  "GEM Studio",
  "Security",
  "Research",
  "Original GEM"
];

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

const EXPECTED_GEM_SHOTS = [
  "gem-browser-workspace.webp",
  "gem-chart-core47-log.webp",
  "gem-chart-core47-zoom.webp",
  "gem-chart-ptq-cliffs.webp",
  "gem-chart-science-tomography.webp",
  "gem-chart-vet-backdoor.webp",
  "gem-column-shuffle.webp",
  "gem-dual-layer-inspector.webp",
  "gem-explain-anything.webp",
  "gem-facility-ai-human-split.webp",
  "gem-facility-home.webp",
  "gem-flips-comparer.webp",
  "gem-gateway-replay.webp",
  "gem-graph-gallery.webp",
  "gem-live-app-library.webp",
  "gem-live-artline-studio.webp",
  "gem-live-comms-voice.webp",
  "gem-model-rack.webp",
  "gem-optics-automaton.webp",
  "gem-os-launcher.webp",
  "gem-presentation-suite.webp",
  "gem-projector-studio.webp",
  "gem-research-lab.webp",
  "gem-starter-kits-guides.webp",
  "gem-sunburst-baobab.webp",
  "gem-supply-chain-vet.webp",
  "gem-three-column.webp",
  "gem-tracking-2d-matrix.webp",
  "gem-vtg-cosmos-flight.webp",
  "gem-vtg-orbital-docking.webp",
  "gem-vtg-sr71-kedw-chute.webp",
  "gem-vtg-sr71-mach32-fl850.webp",
  "gem-vtg-sr71-studio.webp",
  "gem-vtg-sr71-unstart-teb.webp",
  "gem-vtg-starlight-sanctuary.webp",
  "gem-web-engine.webp",
  "gem-weights-3d-manifold.webp",
  "gem-weights-layer-lens.webp",
  "gem-weights-session-trace.webp",
  "gem-wordchart-core47-brief.webp",
  "gem-wordchart-studio.webp"
];

const ALLOWED_PUBLIC_REPOS = [
  "Operational-Metacognition-Research",
  "LLM-Research-Dashboard",
  "nuclide-gem-core47-ai",
  "nuclide-workbench",
  "nuclide-gem-pro",
  "Zoe",
  "conformal-llm-routing",
  "bicameral-llm-os",
  "fsmgdos-nvdi-metacog",
  "lcb-superlevel-gating",
  "cern-operational-metacognition",
  "universe-map",
  "nuclide-open-training-and-telemetry",
  "nuclide-research.com"
];

const ALLOWED_GITHUB_URL_RE = new RegExp(
  `^(?:https://(?:github\\.com|raw\\.githubusercontent\\.com)/Nicholas-Michael-Kloster(?:/?$|/(?:${ALLOWED_PUBLIC_REPOS.map((r) =>
    r.replace(/\./g, "\\.")
  ).join("|")})(?:\\.git)?(?:/|[?#]|$)))`
);

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".agents", ".wrangler", "node_modules", "__pycache__", "raw", "edge-assets"].includes(entry.name)) continue;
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

test("Clean 3-route static structure with 34 Made-Inside-GEM WebP visuals, 9 1200x630 social cards, and valid JS", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);

  for (const deletedRel of DELETED_LEGACY_PATHS) {
    assert.equal(
      fs.existsSync(path.join(REPO_ROOT, deletedRel)),
      false,
      `Retired legacy, extraneous, or commercial path still present: ${deletedRel}`
    );
  }

  for (const jsRel of ["assets/nuclide-data.js", "assets/nuclide-app.js", "workers/ai_visibility_edge.js"]) {
    const jsPath = path.join(REPO_ROOT, jsRel);
    assert.ok(fs.existsSync(jsPath), `Missing ${jsRel}`);
    const jsRaw = fs.readFileSync(jsPath, "utf8");
    assert.equal(/<\/script/i.test(jsRaw), false, `${jsRel} must not contain literal </script`);
    assert.equal(/zoe-popup-fab|y2k-popup-modal/i.test(jsRaw), false, `${jsRel} must not contain popup hooks`);
    execFileSync(process.execPath, ["--check", jsPath], { stdio: "pipe" });
  }

  const shotsDir = path.join(REPO_ROOT, "assets", "screenshots");
  const actualShots = fs.readdirSync(shotsDir).sort();
  assert.deepEqual(actualShots, [...EXPECTED_GEM_SHOTS].sort(), "assets/screenshots must contain strictly the 41 pixel-audited Made-Inside-GEM WebP views");
  for (const shot of EXPECTED_GEM_SHOTS) {
    assert.ok(fs.statSync(path.join(shotsDir, shot)).size > 1000, `GEM view ${shot} is unexpectedly small`);
  }

  for (const cardFile of [
    "og-image-1200x630.png",
    "og-research-1200x630.png",
    "og-gem-1200x630.png",
    "og-bicameral-os-1200x630.png",
    "og-entry037-1200x630.png",
    "og-entry038-1200x630.png",
    "og-papers-library-1200x630.png",
    "og-conformal-routing-1200x630.png",
    "og-formal-os-1200x630.png"
  ]) {
    const cardPath = path.join(REPO_ROOT, cardFile);
    assert.ok(fs.existsSync(cardPath), `Missing 1200x630 social card: ${cardFile}`);
    const buf = fs.readFileSync(cardPath);
    assert.ok(buf.length > 10000 && buf.length <= 512000, `${cardFile} size ${buf.length}B out of expected range`);
    assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${cardFile} invalid PNG signature`);
    assert.equal(buf.readUInt32BE(16), 1200, `${cardFile} width must be 1200`);
    assert.equal(buf.readUInt32BE(20), 630, `${cardFile} height must be 630`);
  }
});

test("Zero legacy content bleed, zero lineage leaks in public HTML/JS/CSS, zero sales tags, zero em dashes, zero CDNs", () => {
  const salesForbidden = [
    ["buy.stripe.com", /buy\.stripe\.com/i],
    ["stripe", /\bstripe\b/i],
    ["checkout", /\bcheckout\b/i],
    ["shopping cart", /\bshopping\s*cart\b/i],
    ["pricing", /\bpricing\b/i],
    ["net-30", /\bnet-30\b/i],
    ["currency price tag", /\$[1-9][0-9,]*/]
  ];

  const legacyBleedForbidden = [
    ["GEM Dashboard misnaming", /\bGEM\s+Dashboard\b/i],
    ["CVE disclosure", /\bCVE-202[56]-/i],
    ["CISA advisory", /\bICSA-25-140-11\b/i],
    ["210 certifications", /\b210\s+(?:verified\s+|earned\s+)?certifications\b/i],
    ["537 AI security reports", /\b537\s+redacted\b/i],
    ["Dorothy 3D Brain", /\bDorothy\s+3D\b/i],
    ["SafeConvert", /\bSafeConvert\b/i],
    ["maison-zoe-hardware", /\bmaison-zoe-hardware\b/i],
    ["Kevlar & CEROTTO", /\bKevlar\s*&\s*CEROTTO\b/i],
    ["LabVIEW case study", /\bLabVIEW\s+8\.2\b/i],
    ["Versal xcvp1802", /\bVersal\s+xcvp1802\b/i],
    ["RXVM bot study", /\bRXVM\b/]
  ];

  const publicLineageForbidden = [
    ["FlexOS", /\bFlexOS\b/i],
    ["FlexNet", /\bFlexNet\b/i],
    ["XIOS", /\bXIOS\b/i],
    ["SYSTAT", /\bSYSTAT\b/],
    ["SYSDAT", /\bSYSDAT\b/],
    ["CB-80", /\bCB-?80\b/i],
    ["ccpm", /\bccpm\b/i],
    ["genccpm", /\bgenccpm\b/i],
    ["cdos", /\bcdos\b/i],
    ["drnet", /\bdrnet\b/i],
    ["Pillar 16", /\bPillar\s+16\b/i],
    ["Draughts", /\bDraughts\b/i]
  ];

  const hygieneForbidden = [
    ["NuClide misspelling", /NuClide/],
    ["localStorage", /\blocalStorage\b/],
    ["target=_top", /target=["']_top["']/i],
    ["em dash", /\u2014|&mdash;|&#8212;|&#x2014;/i],
    ["external CDN reference", /(?:fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|api\.monolisa\.dev)/i]
  ];

  const textExts = new Set([".html", ".js", ".mjs", ".css", ".json", ".xml", ".md", ".svg", ".txt"]);
  const githubCheckExts = new Set([".html", ".js", ".mjs", ".md"]);
  const skipRel = new Set(["integrity.json", "SHA256SUMS.site", "GEMINI.md", "AGENTS.md"]);

  for (const full of walkFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (rel.startsWith("tests/") || rel.startsWith("scripts/") || skipRel.has(rel)) continue;
    const ext = path.extname(full).toLowerCase();
    if (!textExts.has(ext)) continue;
    const raw = fs.readFileSync(full, "utf8");

    if (ext !== ".svg" && ext !== ".txt" && rel !== "workers/ai_visibility_edge.js") {
      for (const [label, re] of salesForbidden) {
        assert.equal(re.test(raw), false, `${rel} contains forbidden sales pattern [${label}]`);
      }
    }
    for (const [label, re] of legacyBleedForbidden) {
      assert.equal(re.test(raw), false, `${rel} contains retired legacy or forbidden pattern [${label}]`);
    }
    for (const [label, re] of hygieneForbidden) {
      assert.equal(re.test(raw), false, `${rel} contains forbidden hygiene pattern [${label}]`);
    }
    if (
      EXPECTED_HTML_PAGES.includes(rel) ||
      rel === "luxury.css" ||
      rel === "assets/nuclide-app.js" ||
      rel === "llms.txt" ||
      rel === "llms-full.txt" ||
      rel === "workers/ai_visibility_edge.js" ||
      rel === "tools/render_social_cards.py"
    ) {
      const visible = raw.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, " ");
      for (const [label, re] of publicLineageForbidden) {
        assert.equal(re.test(visible), false, `${rel} contains secret-lineage term [${label}]`);
      }
    }
    if (githubCheckExts.has(ext)) {
      const ghMatches = raw.match(/https?:\/\/[^\s"'<>`)\]}]*github(?:usercontent)?\.(?:com|io)[^\s"'<>`)\]}]*/gi) || [];
      for (const rawUrl of ghMatches) {
        const url = rawUrl.replace(/[:.,;]+$/, "");
        assert.ok(ALLOWED_GITHUB_URL_RE.test(url), `${rel} contains non-allowlisted GitHub URL: ${url}`);
      }
    }
  }
});

test("GEM-47 Adapt Advance Surpass architecture, 62 models, 40 entries, F1-F43c ledger, 0 GitHub links on Research, and MonoLisa/Rule-of-3 tokens", () => {
  const dataJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-data.js"), "utf8");
  const buildPy = fs.readFileSync(path.join(REPO_ROOT, "tools/build_research_site.py"), "utf8");
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const researchHtml = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  const gemHtml = fs.readFileSync(path.join(REPO_ROOT, "gem/index.html"), "utf8");
  const cssStr = fs.readFileSync(path.join(REPO_ROOT, "luxury.css"), "utf8");

  // Lockstep parity between nuclide-data.js and build_research_site.py
  const jsEntries = [...dataJs.matchAll(/^\s*id:\s*"(\d{3})"/gm)].map((m) => m[1]);
  const jsCes = [...dataJs.matchAll(/^\s*id:\s*"(F\d+)"/gm)].map((m) => m[1]);
  const jsModels = [...dataJs.matchAll(/\{\s*id:\s*"([^"]+)",\s*name:/g)].map((m) => m[1]);
  const pyEntries = [...buildPy.slice(buildPy.indexOf("ENTRIES = ["), buildPy.indexOf("COUNTEREXAMPLES = [")).matchAll(/^\s*\("(\d{3})",/gm)].map((m) => m[1]);
  const pyCes = [...buildPy.slice(buildPy.indexOf("COUNTEREXAMPLES = ["), buildPy.indexOf("MODELS = [")).matchAll(/^\s*\("(F\d+)",/gm)].map((m) => m[1]);
  const pyModels = [...buildPy.slice(buildPy.indexOf("MODELS = ["), buildPy.indexOf("FIELD_GUIDE_DOMAINS")).matchAll(/^\s*\("([^"]+)",\s*"/gm)].map((m) => m[1]);
  assert.equal(jsEntries.length, 51, "expected 51 entries");
  assert.equal(jsCes.length, 50, "expected 50 counterexamples");
  assert.equal(jsModels.length, 62, "expected 62 models");
  assert.deepEqual(jsEntries, pyEntries, "ENTRIES parity mismatch");
  assert.deepEqual(jsCes, pyCes, "COUNTEREXAMPLES parity mismatch");
  assert.deepEqual(jsModels, pyModels, "MODELS parity mismatch");

  // Complete static research archive present in HTML
  assert.equal((researchHtml.match(/data-model-id="/g) || []).length, 62, "research/index.html expected 62 model cards");
  assert.equal((researchHtml.match(/data-entry-id="/g) || []).length, 51, "research/index.html expected 51 entry rows");
  assert.equal((researchHtml.match(/data-ce-id="/g) || []).length, 50, "research/index.html expected 50 counterexample cards");
  assert.ok(researchHtml.includes("d8d4c034"), "research/index.html missing Entry 030 SHA-384 prefix d8d4c034");
  assert.ok(researchHtml.includes("4649d98e"), "research/index.html missing garak-eval SHA-384 prefix 4649d98e");

  // Open-source & zero-paywall enforcement: ZERO buy.nuclide-research.com references anywhere
  for (const [label, content] of [
    ["index.html", homeHtml],
    ["gem/index.html", gemHtml],
    ["research/index.html", researchHtml],
    ["assets/nuclide-data.js", dataJs],
    ["assets/nuclide-app.js", fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-app.js"), "utf8")]
  ]) {
    assert.equal(/buy\.nuclide-research\.com/i.test(content), false, `${label} must not contain retired buy.nuclide-research.com paywall URL`);
    assert.equal(/pip install --upgrade gem-dashboard|brew install --cask nuclide-research|winget install NuclideResearch/i.test(content), false, `${label} must not emit 404 public package-manager install commands`);
  }

  // Zero clickable GitHub links strictly on /research/ (retaining web_director_check invariant), while / and /gem/ expose public GitHub repos
  const researchGhAnchors = researchHtml.match(/<a\b[^>]*href=["'][^"']*github\.com[^"']*["'][^>]*>/gi) || [];
  assert.equal(researchGhAnchors.length, 0, "research/index.html must contain ZERO clickable GitHub links");
  assert.ok(homeHtml.includes("https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard"), "index.html missing public GEM GitHub link");
  assert.ok(homeHtml.includes("https://github.com/Nicholas-Michael-Kloster/nuclide-gem-core47-ai"), "index.html missing public Core-47 AI GitHub link");

  // MonoLisa CSS stack without bundled MonoLisa woff2 binaries + Rule-of-3 tokens
  assert.ok(/--font-mono:\s*"MonoLisa"/i.test(cssStr), "luxury.css --font-mono must prepend MonoLisa");
  assert.ok(/tabular-nums\s+slashed-zero/.test(cssStr), "luxury.css must declare tabular-nums slashed-zero");
  for (const tok of ["--r3-unit: 8px;", "--r3-triad: 24px;", "--r3-ratio: 1.259921;", "--r3-phi: 1.618;", "--rail-max: 1320px;", "--space-grid: var(--r3-triad);"]) {
    assert.ok(cssStr.includes(tok), `luxury.css missing Rule of 3 token: ${tok}`);
  }
  const fontFiles = fs.readdirSync(path.join(REPO_ROOT, "assets/fonts"));
  assert.equal(fontFiles.some((f) => /MonoLisa.*\.woff2/i.test(f)), false, "assets/fonts/ must not contain MonoLisa*.woff2");

  // Key GEM-47, GEM Core-47, Hero Pillars & Made-Inside-GEM content checks
  for (const tok of [
    "GEM-47",
    "GEM Core-47",
    "C47",
    "16.2 KB",
    "Commodore 64",
    "GEM: A Research Facility for AI and Human",
    "A shared lab for AI &amp; you",
    "GEM promotes your AI Assistant to",
    "AI Research Collaborator",
    "AI Research Partner",
    "AI Research Colleague",
    "AI Research Scientist",
    "Runs like a desktop app. Built with its own 47.8 KB kernel.",
    "brand-bars",
    "assets/screenshots/gem-facility-home.webp",
    "assets/screenshots/gem-chart-core47-zoom.webp",
    "assets/screenshots/gem-wordchart-core47-brief.webp",
    "assets/screenshots/gem-chart-vet-backdoor.webp",
    "assets/screenshots/gem-chart-science-tomography.webp",
    "assets/screenshots/gem-live-app-library.webp",
    "assets/screenshots/gem-live-comms-voice.webp",
    "assets/screenshots/gem-live-artline-studio.webp",
    "assets/screenshots/gem-three-column.webp",
    "assets/screenshots/gem-tracking-2d-matrix.webp",
    "https://papers.nuclide-research.com/",
    "https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz",
    "https://www.nuclide-research.com/downloads/original-gem-gpl-source.tar.gz",
    "https://www.nuclide-research.com/downloads/omr-research-data.tar.gz",
    "https://www.nuclide-research.com/downloads/nuclide-gem-core47-ai-source.tar.gz",
    "https://www.nuclide-research.com/downloads/SHA384SUMS.downloads.txt",
    "Gary Arlen Kildall",
    "Dorothy Gene McEwen Kildall",
    "Philip Balma",
    "William Fitler",
    "Programmer's Guide to GEM",
    "https://huggingface.co/datasets/Frontal-Lobe/operational-metacognition-evals",
    "https://huggingface.co/datasets/Frontal-Lobe/nuclide-research-staff"
  ]) {
    assert.ok(homeHtml.includes(tok), `index.html missing required open-source token: ${tok}`);
  }

  const llmsTxt = fs.readFileSync(path.join(REPO_ROOT, "llms.txt"), "utf8");
  const robotsTxt = fs.readFileSync(path.join(REPO_ROOT, "robots.txt"), "utf8");
  assert.ok(llmsTxt.includes("https://papers.nuclide-research.com/"), "llms.txt missing papers.nuclide-research.com");
  assert.ok(llmsTxt.includes("Adapt, Advance, Surpass"), "llms.txt missing Adapt, Advance, Surpass motto");
  assert.ok(robotsTxt.includes("Sitemap: https://papers.nuclide-research.com/sitemap.xml"), "robots.txt missing papers sitemap");
});

test("All 3 HTML pages enforce Obsidian Dark strict CSP, 5-tab navigation, social cards, and zero forbidden visible phrasing", () => {
  const forbiddenVisible = [
    ["monograph jargon", /\bmonographs?\b/i],
    ["zip label", /\.zip\b/i],
    ["free tag", /\(free\)/i],
    ["open prefix fluff", /\bopen\s+(?:tools|papers|research|software|downloads|hardware)\b/i],
    ["screenshots label", /\bscreenshots\b/i],
    ["pretentious jargon", /(?<!Atari\s)\bcompendium\b|\b(?:corpora?|treatise|inventory|telemetry|artifacts?)\b/i],
    ["retired motto", /\bOpen\s+Security\b/i],
    ["retired lockup", /Giving\s+You\s+Frontier\s+Insight/i],
    ["writes onto silicon scare phrasing", /writes\s+(?:AI\s+)?onto\s+your\s+silicon/i],
    ["informal slang", /\b(?:confident\s+bluffs?|plain-English|Live\s+Confidence\s+Meter)\b/i]
  ];

  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assertBalancedHtmlScripts(htmlStr, rel);

    assert.ok(/<html\b[^>]*data-theme=["']editorial["']/i.test(htmlStr), `${rel} missing data-theme="editorial"`);
    assert.ok(/<html\b[^>]*data-surface=["']gemma-dark["']/i.test(htmlStr), `${rel} missing data-surface="gemma-dark"`);
    assert.ok(/<main\b[^>]*data-surface=["']gemma-dark["']/i.test(htmlStr), `${rel} <main> missing gemma-dark`);
    assert.ok(/<meta\b[^>]*name=["']color-scheme["'][^>]*content=["']dark["']/i.test(htmlStr), `${rel} missing dark color-scheme`);
    assert.ok(/<meta\b[^>]*name=["']theme-color["'][^>]*content=["']#0B0B0D["']/i.test(htmlStr), `${rel} missing #0B0B0D theme-color`);
    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing constitutional invariants`);
    assert.ok(htmlStr.includes('data-nuclide-build="v52-editorial"'), `${rel} missing v52-editorial build stamp`);
    assert.equal(/<ellipse\b/i.test(htmlStr), false, `${rel} must contain ZERO <ellipse> tags`);
    assert.equal(/decoding=["']async["']/i.test(htmlStr), false, `${rel} must not contain decoding="async"`);

    const cspMatch = htmlStr.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content=(?:"([^"]+)"|'([^']+)')/i);
    assert.ok(cspMatch, `${rel} missing CSP meta`);
    const csp = cspMatch[1] ?? cspMatch[2] ?? "";
    assert.ok(csp.includes("default-src 'self'") && csp.includes("script-src 'self'") && csp.includes("style-src 'self'"), `${rel} incomplete strict CSP`);

    assert.equal(/<style\b/i.test(htmlStr), false, `${rel} must not contain inline <style>`);
    assert.equal(/<[^>]*\sstyle\s*=/i.test(htmlStr), false, `${rel} must not contain inline style=`);
    assert.equal(/<[^>]*\son[a-z]+\s*=/i.test(htmlStr), false, `${rel} must not contain inline on*= handlers`);

    assert.ok(htmlStr.includes('<meta name="twitter:card" content="summary_large_image">'), `${rel} missing twitter:card`);
    assert.ok(htmlStr.includes('<meta name="twitter:site" content="@nicholasplus">'), `${rel} missing twitter:site`);
    assert.ok(htmlStr.includes('<meta property="og:site_name" content="Nuclide Research |||">'), `${rel} missing og:site_name`);
    assert.ok(htmlStr.includes('<meta property="og:image:width" content="1200">'), `${rel} missing og:image:width`);
    assert.ok(htmlStr.includes('<meta property="og:image:height" content="630">'), `${rel} missing og:image:height`);
    assert.ok(/<link\b[^>]*rel=["']alternate["'][^>]*llms\.txt/i.test(htmlStr), `${rel} missing llms.txt alternate link`);

    const navMatch = htmlStr.match(/<nav\b[^>]*class=["'][^"']*\bnav-tabs\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing primary .nav-tabs`);
    const navLabels = [...navMatch[1].matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_TABS, `${rel} 5-tab nav mismatch`);

    const visibleOnly = htmlStr
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    for (const [label, re] of forbiddenVisible) {
      assert.equal(re.test(visibleOnly), false, `${rel} visible copy contains forbidden [${label}]: ${visibleOnly.match(re)?.[0]}`);
    }
  }
});
