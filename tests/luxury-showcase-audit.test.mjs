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

const EXPECTED_NAV = [
  "GEM",
  "Features",
  "Benchmarks"
];

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

const EXPECTED_GEM_SHOTS = [
  "gem-three-column.webp",
  "gem-flips-comparer.webp",
  "gem-frontier-lab.webp",
  "gem-research-lab.webp",
  "gem-model-rack.webp",
  "gem-gateway-replay.webp",
  "gem-column-shuffle.webp",
  "gem-setup-dialog.webp",
  "gem-starter-kits-guides.webp",
  "gem-dual-layer-inspector.webp",
  "gem-supply-chain-vet.webp",
  "gem-baobab-sunburst.webp",
  "gem-explain-anything.webp",
  "gem-gemz-rome-os.webp",
  "gem-web-engine.webp",
  "gem-guided-tour.webp",
  "gem-bicameral-systat.webp",
  "gem-draughts-bitboard.webp",
  "gem-graph-gallery.webp",
  "gem-wordchart-studio.webp",
  "gem-presentation-suite.webp"
];

const ALLOWED_PUBLIC_REPOS = [
  "Operational-Metacognition-Research",
  "LLM-Research-Dashboard",
  "conformal-llm-routing",
  "bicameral-llm-os",
  "nuclide-research.com"
];

const ALLOWED_GITHUB_URL_RE = new RegExp(
  `^(?:https://(?:github\\.com|raw\\.githubusercontent\\.com)/Nicholas-Michael-Kloster(?:/?$|/(?:${ALLOWED_PUBLIC_REPOS.map((r) =>
    r.replace(/\./g, "\\.")
  ).join("|")})(?:\\.git)?(?:/|[?#]|$)))`
);

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".agents", "node_modules", "__pycache__", "raw"].includes(entry.name)) continue;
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

test("Clean-slate 3-route OMR + GEM structure: exact HTML routes, all retired paths deleted, valid JS, and 9 authentic GEM views", () => {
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
  assert.deepEqual(actualShots, [...EXPECTED_GEM_SHOTS].sort(), "assets/screenshots must contain strictly the 16 GEM v2.6.4 WebP views");
  for (const shot of EXPECTED_GEM_SHOTS) {
    assert.ok(fs.statSync(path.join(shotsDir, shot)).size > 1000, `GEM view ${shot} is unexpectedly small`);
  }

  const deletedBrandPngs = [
    "gem-dipole.png",
    "gem-fresnel.png",
    "gem-hyper.png",
    "gem-phase.png",
    "gem-sphere.png",
    "gem-torus.png"
  ];
  for (const png of deletedBrandPngs) {
    assert.equal(
      fs.existsSync(path.join(REPO_ROOT, "assets", "brand", png)),
      false,
      `Deleted legacy pixel bitmap still present in assets/brand/: ${png}`
    );
  }

  const expectedArt = [
    "opt-blue-hypercube.webp",
    "opt-black-phase-field.webp",
    "opt-pink-spiral.webp"
  ];
  const artDir = path.join(REPO_ROOT, "assets", "art");
  assert.ok(fs.existsSync(artDir), "Missing assets/art/ directory");
  for (const artFile of expectedArt) {
    const artPath = path.join(artDir, artFile);
    assert.ok(fs.existsSync(artPath), `Missing Milestone 1 artwork: assets/art/${artFile}`);
    const sz = fs.statSync(artPath).size;
    assert.ok(sz > 0 && sz <= 30720, `assets/art/${artFile} size ${sz}B must be non-empty and <= 30,720 bytes`);
  }

  const storyArt = [
    "story-ti-ridges.webp",
    "story-freeform-constellation.webp",
    "story-science-landscape.webp",
    "story-multimodal-ribbons.webp"
  ];
  for (const artFile of storyArt) {
    const artPath = path.join(artDir, artFile);
    assert.ok(fs.existsSync(artPath), `Missing DeepMind story plate: assets/art/${artFile}`);
    const sz = fs.statSync(artPath).size;
    assert.ok(sz > 0 && sz <= 24576, `assets/art/${artFile} size ${sz}B must be > 0 and <= 24,576 bytes`);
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
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    assert.equal(width, 1200, `${cardFile} width must be 1200, got ${width}`);
    assert.equal(height, 630, `${cardFile} height must be 630, got ${height}`);
  }
});

test("Zero legacy content bleed, zero GEM Dashboard misnaming, zero sales strings, zero em dashes, zero CDNs, and strict OMR + GEM GitHub allowlist", () => {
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
    ["180 tools catalog", /\b180\s+(?:security\s+and\s+AI\s+)?tools\b/i],
    ["LabVIEW case study", /\bLabVIEW\s+8\.2\b/i],
    ["Versal xcvp1802", /\bVersal\s+xcvp1802\b/i],
    ["RXVM bot study", /\bRXVM\b/]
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
    if (githubCheckExts.has(ext)) {
      const ghMatches = raw.match(/https?:\/\/[^\s"'<>`)\]}]*github(?:usercontent)?\.(?:com|io)[^\s"'<>`)\]}]*/gi) || [];
      for (const rawUrl of ghMatches) {
        const url = rawUrl.replace(/[:.,;]+$/, "");
        assert.ok(ALLOWED_GITHUB_URL_RE.test(url), `${rel} contains non-allowlisted GitHub URL: ${url}`);
      }
    }
  }
});

test("All 29 OMR entries (001-029), 30 Counterexamples (F1-F30), Entry 023/024/025/026/027/028/029 benchmarks, HF Model Registry (60 checkpoints), Blue/Black/Pink GEM emblem, and GEM v2.4.0 portal content exist", () => {
  const dataJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-data.js"), "utf8");
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const researchHtml = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  const gemHtml = fs.readFileSync(path.join(REPO_ROOT, "gem/index.html"), "utf8");

  for (const pad of Array.from({ length: 37 }, (_, idx) => String(idx + 1).padStart(3, "0"))) {
    assert.ok(dataJs.includes(`id: "${pad}"`), `nuclide-data.js missing Entry ${pad}`);
    assert.ok(researchHtml.includes(`data-entry-id="${pad}"`), `research/index.html missing Entry ${pad}`);
  }
  for (const fid of Array.from({ length: 40 }, (_, idx) => `F${idx + 1}`)) {
    assert.ok(dataJs.includes(`id: "${fid}"`), `nuclide-data.js missing Counterexample ${fid}`);
    assert.ok(researchHtml.includes(`data-ce-id="${fid}"`), `research/index.html missing Counterexample ${fid}`);
  }

  assert.ok(dataJs.includes("OMR_MODELS"), "nuclide-data.js missing OMR_MODELS");
  assert.equal((researchHtml.match(/data-model-id="/g) || []).length, 62, "research/index.html expected 62 tested model cards");
  for (const tok of [
    'id="model-registry"',
    'id="models-search"',
    'id="models-count"',
    "62 of 62 models",
    "Frontal-Lobe/bicameral-os-qwen25-05b-lora",
    'id="sec-community"',
    "Open Model Tomography / Community Registry",
    "Entry 025 Track A",
    "0.9588",
    "faster-whisper-base.en",
    "facebook/wav2vec2-base-960h",
    "UsefulSensors/moonshine-base",
    "0.7809",
    "91.5%",
    "9.0%",
    "2a6dd962",
    "0.9991",
    "0.9992",
    "9052b54e",
    "5c35c3b2",
    "0823ddad",
    "0.9182",
    "0.9475",
    "0.8752",
    "TexasInstruments/YOLO26-Detection",
    "TexasInstruments/MobileNetV3-Classification",
    "F1-F41",
    "99fe7b54",
    "cd9719cf",
    "a1075d60",
    "d8d4c034",
    "e718d577",
    "0a06f73c",
    "90f680d2",
    "39256508",
    "11acdec9",
    "9709e53f",
    'data-bench-tab="entry029"',
    'data-bench-tab="entry030"',
    'data-bench-tab="entry031"',
    'data-bench-tab="entry032"',
    'data-bench-tab="entry033"',
    'data-bench-tab="entry034"',
    'data-bench-tab="entry038"',
    'data-bench-tab="entry037"',
    'data-bench-tab="entry036"',
    'data-bench-tab="entry035"',
    "medgemma2:latest",
    "flaviagiammarino/pubmed-clip-vit-base-patch32",
    "Studentrnt/convnext-tiny-224-finetuned-eurosat-albumentations",
    "NMFS-OSI/noaa-esd-coral-bleaching-vit-classifier-v1",
    "amazon/chronos-t5-small",
    "MIT/ast-finetuned-audioset-10-10-0.4593",
    "Rostlab/prot_bert",
    'data-bench-tab="entry028"',
    'data-bench-tab="entry027"',
    'data-bench-tab="entry026"',
    'data-bench-tab="entry025b"',
    "bench-chart-svg",
    "data-chart-metric",
    "data-bench-tab",
    'id="sec-how-it-works"',
    "bench-reading-key",
    'id="sec-field-guide"',
    'data-fg-filter="texas-instruments"',
    'data-fg-filter="government"',
    'data-fg-filter="university"',
    'data-fg-filter="satellite"',
    'data-fg-filter="weather"',
    'data-fg-filter="audio"',
    'data-fg-filter="protein"',
    "25 of 25 models",
    'id="sec-paper-reader"',
    'id="sec-publications"',
    "https://papers.nuclide-research.com/",
    "https://papers.nuclide-research.com/conformal-llm-routing/",
    "https://papers.nuclide-research.com/bicameral-llm-os/",
    "https://papers.nuclide-research.com/flexos-formal-verification/",
    "https://papers.nuclide-research.com/cluster-bandpass-kkt-semantic-collapse/",
    "https://papers.nuclide-research.com/#audio-overviews",
    "dm-entry-dossier",
    "story-science-landscape.webp",
    'data-jump-bench="entry028"'
  ]) {
    assert.ok(researchHtml.includes(tok), `research/index.html missing required token: ${tok}`);
  }
  const researchGithubAnchors = researchHtml.match(/<a\b[^>]*href=["'][^"']*github\.com[^"']*["'][^>]*>/gi) || [];
  assert.equal(
    researchGithubAnchors.length,
    0,
    `research/index.html must contain ZERO clickable GitHub links, found ${researchGithubAnchors.length}: ${researchGithubAnchors[0] || ""}`
  );
  assert.equal(
    fs.existsSync(path.join(REPO_ROOT, "assets/studio")),
    false,
    "Chart-wall placeholder directory assets/studio/ must not exist"
  );
  for (const [label, htmlStr] of [["index.html", homeHtml], ["research/index.html", researchHtml]]) {
    for (const badCls of ["dm-hero-specimen-svg", "dm-sys-svg", "dm-res-svg", "sec-visual-atlas"]) {
      assert.equal(
        htmlStr.includes(badCls),
        false,
        `${label} must not contain context-free chart placeholder class or section: ${badCls}`
      );
    }
  }
  assert.equal((researchHtml.match(/data-fg-id="/g) || []).length, 25, "research/index.html expected 25 Field Guide cards");

  for (const [label, htmlStr] of [
    ["index.html", homeHtml],
    ["research/index.html", researchHtml],
    ["gem/index.html", gemHtml]
  ]) {
    for (const hex of ["#1D4ED8", "#111827", "#EC4899", "gem-tri-emblem"]) {
      assert.ok(htmlStr.includes(hex), `${label} missing authentic 3-bar GEM emblem token: ${hex}`);
    }
    const imgSrcs = [...htmlStr.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/gi)].map((m) => m[1]);
    assert.equal(imgSrcs.length, new Set(imgSrcs).size, `${label} contains duplicate <img src> values`);
    assert.equal(/decoding=["']async["']/i.test(htmlStr), false, `${label} must not contain decoding="async" on <img>`);
  }
  const appJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-app.js"), "utf8");
  for (const [label, txt] of [
    ["assets/nuclide-app.js", appJs],
    ["research/index.html", researchHtml]
  ]) {
    assert.equal(txt.includes("Pending N=200 Seal"), false, `${label} must not contain stale 'Pending N=200 Seal'`);
    assert.equal(txt.includes("Awaiting SHA-384 Seal"), false, `${label} must not contain stale 'Awaiting SHA-384 Seal'`);
  }

  // Milestone 2 + Rule of 3 checks: MonoLisa CSS stack without bundled MonoLisa fonts, Rule of 3 harmonic tokens, 16/16 TI EdgeAI catalog, OMR archive, and lockstep parity
  const cssStr = fs.readFileSync(path.join(REPO_ROOT, "luxury.css"), "utf8");
  assert.ok(/--font-mono:\s*"MonoLisa"/i.test(cssStr), "luxury.css --font-mono must prepend \"MonoLisa\"");
  assert.ok(/tabular-nums\s+slashed-zero/.test(cssStr), "luxury.css must declare tabular-nums slashed-zero");
  for (const r3Tok of [
    "--r3-unit: 8px;",
    "--r3-triad: 24px;",
    "--r3-ratio: 1.259921;",
    "--r3-phi: 1.618;",
    "--rail-max: 1320px;",
    "--space-grid: var(--r3-triad);",
    "minmax(0, 31fr) minmax(0, 19fr)"
  ]) {
    assert.ok(cssStr.includes(r3Tok), `luxury.css missing Rule of 3 geometric token: ${r3Tok}`);
  }
  const fontFiles = fs.readdirSync(path.join(REPO_ROOT, "assets/fonts"));
  assert.equal(fontFiles.some((f) => /MonoLisa.*\.woff2/i.test(f)), false, "assets/fonts/ must not contain MonoLisa*.woff2");

  // Exact Rule of 3 subpage category tabs on /research/ and /gem/
  const resTabLabels = [...researchHtml.matchAll(/<button\b[^>]*data-page-cat="[^"]+"[^>]*>([\s\S]*?)<\/button>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").trim()
  );
  assert.deepEqual(resTabLabels, ["Overview", "Benchmarks", "Ledger"], "research/index.html must expose exact 3 category tabs");
  const gemTabLabels = [...gemHtml.matchAll(/<button\b[^>]*data-page-cat="[^"]+"[^>]*>([\s\S]*?)<\/button>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").trim()
  );
  assert.deepEqual(gemTabLabels, ["Workspace", "Security", "Install"], "gem/index.html must expose exact 3 category tabs");

  for (const tok of [
    'class="omr-filtration-svg"',
    'id="sec-ti-catalog"',
    'id="sec-omr-archive"',
    "16/16",
    "RTMDet",
    "YOLOv8",
    "YOLO11",
    "DEIMv2",
    "RF-DETR",
    "Deformable-DETR",
    "90e74d6a",
    "TexasInstruments/YOLOX-Detection/discussions/1",
    "TexasInstruments/RT-DETRv2-Detection/discussions/1",
    "TexasInstruments/MobileNetV3-Classification/discussions/1",
    "verify_proof_packet.py",
    "DATA_DICTIONARY.md",
    "TIMELINE.md",
    "STORYBOARD.md",
    "CITATION.cff",
    "media/captures/README.md",
    "zoe-mode v2.7.0",
    "Entries 023-038",
    "Verified Complete · Entry 027",
    "Verified Complete · Entry 029"
  ]) {
    assert.ok(researchHtml.includes(tok), `research/index.html missing Milestone 2 token: ${tok}`);
  }
  assert.equal(researchHtml.includes("Entry 023-026"), false, "research/index.html must not contain stale 'Entry 023-026'");
  assert.equal(researchHtml.includes("Next Frontier · 02"), false, "research/index.html must not list completed Entry 027 as 'Next Frontier · 02'");

  const buildPy = fs.readFileSync(path.join(REPO_ROOT, "tools/build_research_site.py"), "utf8");
  const jsEntries = [...dataJs.matchAll(/^\s*id:\s*"(\d{3})"/gm)].map((m) => m[1]);
  const jsCes = [...dataJs.matchAll(/^\s*id:\s*"(F\d+)"/gm)].map((m) => m[1]);
  const jsModels = [...dataJs.matchAll(/\{\s*id:\s*"([^"]+)",\s*name:/g)].map((m) => m[1]);
  const pyEntries = [...buildPy.slice(buildPy.indexOf("ENTRIES = ["), buildPy.indexOf("COUNTEREXAMPLES = [")).matchAll(/^\s*\("(\d{3})",/gm)].map((m) => m[1]);
  const pyCes = [...buildPy.slice(buildPy.indexOf("COUNTEREXAMPLES = ["), buildPy.indexOf("MODELS = [")).matchAll(/^\s*\("(F\d+)",/gm)].map((m) => m[1]);
  const pyModels = [...buildPy.slice(buildPy.indexOf("MODELS = ["), buildPy.indexOf("FIELD_GUIDE_DOMAINS")).matchAll(/^\s*\("([^"]+)",\s*"/gm)].map((m) => m[1]);
  assert.equal(jsEntries.length, 38, "nuclide-data.js expected 38 entries");
  assert.equal(jsCes.length, 41, "nuclide-data.js expected 41 counterexamples");
  assert.equal(jsModels.length, 62, "nuclide-data.js expected 62 models");
  assert.deepEqual(jsEntries, pyEntries, "OMR_ENTRIES / ENTRIES lockstep parity mismatch");
  assert.deepEqual(jsCes, pyCes, "OMR_COUNTEREXAMPLES / COUNTEREXAMPLES lockstep parity mismatch");
  assert.deepEqual(jsModels, pyModels, "OMR_MODELS / MODELS lockstep parity mismatch");

  const featuredCeMatch = appJs.match(/var FEATURED_CE\s*=\s*\{([\s\S]*?)\};/);
  assert.ok(featuredCeMatch && /\bF29\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF30\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF31\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF32\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF33\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF34\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF35\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF36\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF37\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF38\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF39\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF40\s*:\s*true\b/.test(featuredCeMatch[1]) && /\bF41\s*:\s*true\b/.test(featuredCeMatch[1]), "assets/nuclide-app.js FEATURED_CE must include F29-F41");

  assert.ok(homeHtml.includes("assets/screenshots/gem-bicameral-systat.webp"), "index.html missing Hero Stage Intel CPU SYSTAT view");
  assert.ok(homeHtml.includes("assets/screenshots/gem-dual-layer-inspector.webp"), "index.html missing Dual-Layer Optics view");
  assert.ok(homeHtml.includes("Frontal-Lobe/bicameral-os-qwen25-05b-lora"), "index.html missing 2.17 MB Hugging Face LoRA link");
  assert.ok(homeHtml.includes("https://papers.nuclide-research.com/"), "index.html missing first-party papers.nuclide-research.com library link");
  assert.ok(homeHtml.includes("View Benchmarks &amp; Proofs"), "index.html missing Benchmarks & Proofs verification link");

  const llmsTxt = fs.readFileSync(path.join(REPO_ROOT, "llms.txt"), "utf8");
  const robotsTxt = fs.readFileSync(path.join(REPO_ROOT, "robots.txt"), "utf8");
  assert.ok(llmsTxt.includes("https://papers.nuclide-research.com/"), "llms.txt missing papers.nuclide-research.com library link");
  assert.ok(robotsTxt.includes("Sitemap: https://papers.nuclide-research.com/sitemap.xml"), "robots.txt missing papers.nuclide-research.com sitemap directive");

  for (const tok of [
    "Everyone uses AI. Now everyone can shape AI.",
    "Inspect",
    "Operate",
    "Secure",
    "data-gem-os=\"linux\"",
    "data-gem-os=\"macos\"",
    "data-gem-os=\"windows\"",
    "data-copy-prompt=\"install\"",
    "421/421 PASS",
    "gem-dashboard evaluate",
    "gem-dashboard vet",
    "gem-dashboard preempt",
    "gem-dashboard tour",
    "Dual-Layer Diagnostic Inspector",
    "Baobab Sunburst",
    "Highlight-to-Ask",
    "GUARD.ACC",
    "63,766.4 ev/s",
    "assets/screenshots/gem-three-column.webp",
    "assets/screenshots/gem-web-engine.webp",
    "assets/screenshots/gem-guided-tour.webp",
    "v2.7.0",
    "Latest Release &amp; Bug Fixes (v2.7.0)",
    'id="sec-gem-walkthrough"',
    "os-download-grid",
    "os-svg-linux",
    "os-svg-macos",
    "os-svg-windows",
    "os-svg-python",
    "SHARED $GEM_SESSION BUS",
    'id="sec-gem-how-it-works"',
    'id="sec-gem-analytics-6"',
    "native/macos/",
    "native/windows/",
    "packaging/gem_windows.iss",
    "gem-dashboard.rb",
    "gem-dashboard.json",
    "packaging/winget/manifests",
    "caustic install-desktop",
    "gem_functiongemma_lora_r8.npz",
    "synchronous_observer_bisimulation_v1.json",
    "AGENT_QUICKSTART.md",
    "RELEASE_NOTES.md",
    "gem_entry019_small_models_live.mp4",
    "gem_entry020_functiongemma_lora_live.mp4",
    "gem_entry021_absorb_and_live_fix.mp4",
    'id="sec-gem-cli-all"',
    'id="sec-gem-why"',
    'id="sec-gem-workflows"',
    'id="sec-gem-security"',
    'id="sec-vet-explorer"',
    'data-vet-model="model_c"',
    'data-vet-model="model_d"',
    "a1075d60",
    "1.0000 AUROC",
    "F29",
    "F30",
    "XK-9417-ORBIT",
    "Goldwasser",
    'data-gem-col="blue"',
    'data-gem-col="black"',
    'data-gem-col="pink"'
  ]) {
    assert.ok(gemHtml.includes(tok), `gem/index.html missing required GEM token: ${tok}`);
  }
  assert.equal(gemHtml.includes("Full-Res GitHub"), false, "gem/index.html view cards must not contain Full-Res GitHub clutter links");

  for (const shot of EXPECTED_GEM_SHOTS) {
    assert.ok(gemHtml.includes(`assets/screenshots/${shot}`), `gem/index.html missing static screenshot view: ${shot}`);
  }
  assert.ok(
    /<img\b[^>]*src=["']\.\.\/assets\/screenshots\/gem-setup-dialog\.webp["'][^>]*data-embed-defer=["']github["']/.test(gemHtml),
    "gem/index.html gem-setup-dialog.webp must carry data-embed-defer=\"github\""
  );

  const cliAllMatch = gemHtml.match(/<details\b[^>]*id=["']sec-gem-cli-all["'][^>]*>([\s\S]*?)<\/details>/);
  assert.ok(cliAllMatch, "gem/index.html missing #sec-gem-cli-all drawer");
  const cliBodyMatch = cliAllMatch[1].match(/<tbody>([\s\S]*?)<\/tbody>/);
  assert.ok(cliBodyMatch, "#sec-gem-cli-all missing <tbody>");
  const cliCmds = [...cliBodyMatch[1].matchAll(/<tr><td class="mono-cell">([^<]+)<\/td>/g)].map((m) => m[1]);
  const expectedCliCmds = [
    "gui", "steer", "demo", "state", "emit", "probe", "models", "install-desktop",
    "gateway", "hud", "shootout", "observe", "bench", "proxy", "claims", "taint",
    "entropy", "code-check", "proofs", "stress", "export-csv", "compare", "preregister",
    "sweep", "stats", "bundle", "audit", "eval", "zoe-status", "zoe-ask",
    "sisters", "setup", "guides", "optimize", "frontier", "coprocessor", "absorb",
    "pin", "seismograph", "vet", "preempt", "browser", "browser-window", "web", "agy", "attach", "tour", "evaluate", "attest", "doctor",
    "systat", "vcmode", "submit", "genccpm", "os-llm", "silicon-pack", "kvm-cpm", "repro-bicameral", "usb-stage", "ptq-audit", "access-manager",
    "cb80-audit", "access-db", "display-form", "sid-debug", "cdos", "drnet", "xios", "speedstart", "publish", "artline", "draw", "scan", "first-word", "cmo"
  ];
  assert.deepEqual(cliCmds, expectedCliCmds, "#sec-gem-cli-all must contain all 75 grounded CLI subcommands");
});

test("All 3 HTML pages preserve v52-editorial Obsidian Dark design system, strict CSP, zero inline code, and exact 3-item primary nav", () => {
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

    const cspMatch = htmlStr.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content=(?:"([^"]+)"|'([^']+)')/i);
    assert.ok(cspMatch, `${rel} missing CSP meta`);
    const csp = cspMatch[1] ?? cspMatch[2] ?? "";
    assert.ok(csp.includes("default-src 'self'") && csp.includes("script-src 'self'") && csp.includes("style-src 'self'"), `${rel} incomplete strict CSP`);

    assert.equal(/<style\b/i.test(htmlStr), false, `${rel} must not contain inline <style>`);
    assert.equal(/<[^>]*\sstyle\s*=/i.test(htmlStr), false, `${rel} must not contain inline style=`);
    assert.equal(/<[^>]*\son[a-z]+\s*=/i.test(htmlStr), false, `${rel} must not contain inline on*= handlers`);

    // Complete 1200x630 Open Graph + Twitter/X summary_large_image social card metadata
    assert.ok(htmlStr.includes('<meta name="twitter:card" content="summary_large_image">'), `${rel} missing twitter:card summary_large_image`);
    assert.ok(htmlStr.includes('<meta name="twitter:site" content="@nicholasplus">'), `${rel} missing twitter:site @nicholasplus`);
    assert.ok(htmlStr.includes('<meta property="og:image:width" content="1200">'), `${rel} missing og:image:width 1200`);
    assert.ok(htmlStr.includes('<meta property="og:image:height" content="630">'), `${rel} missing og:image:height 630`);
    const expectedOg =
      rel === "research/index.html"
        ? "https://www.nuclide-research.com/og-research-1200x630.png"
        : rel === "gem/index.html"
          ? "https://www.nuclide-research.com/og-gem-1200x630.png"
          : "https://www.nuclide-research.com/og-image-1200x630.png";
    const ogEsc = expectedOg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.ok(new RegExp(`<meta property="og:image" content="${ogEsc}(?:\\?v=[0-9a-zA-Z_-]+)?">`).test(htmlStr), `${rel} missing canonical og:image ${expectedOg}`);
    assert.ok(new RegExp(`<meta name="twitter:image" content="${ogEsc}(?:\\?v=[0-9a-zA-Z_-]+)?">`).test(htmlStr), `${rel} missing canonical twitter:image ${expectedOg}`);

    const navMatch = htmlStr.match(/<nav\b[^>]*class=["'][^"']*\bsite-nav\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing primary <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} nav mismatch`);
    assert.ok(/<link\b[^>]*rel=["']alternate["'][^>]*llms\.txt/i.test(htmlStr), `${rel} missing llms.txt alternate link`);
  }
});

test("Homepage / preserves Obsidian Dark GEM product launch layout, interactive Blue/Black/Pink stage, 7 live GEM views, 2x2 feature bento, 4-OS download band, and zero forbidden phrasing", () => {
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const cssStr = fs.readFileSync(path.join(REPO_ROOT, "luxury.css"), "utf8");
  for (const tok of [
    "data-nav-toggle",
    "data-eco-toggle",
    "data-eco-menu",
    "data-nav-drawer",
    "dm-hero-fullbleed",
    "data-gem-hero-stage",
    'data-hero-view="inspect"',
    'data-hero-view="operate"',
    'data-hero-view="secure"',
    "Run It on Your CPU (60s)",
    "Explore All 21 Views",
    "dm-option-cards",
    "opt-blue",
    "opt-black",
    "opt-pink",
    "assets/screenshots/gem-bicameral-systat.webp",
    "assets/screenshots/gem-draughts-bitboard.webp",
    "assets/screenshots/gem-presentation-suite.webp",
    "assets/screenshots/gem-dual-layer-inspector.webp",
    "assets/screenshots/gem-model-rack.webp",
    "assets/screenshots/gem-supply-chain-vet.webp",
    "Frontal-Lobe/bicameral-os-qwen25-05b-lora",
    "bicameral-llm-os",
    "setup_intel_silicon.sh",
    "motto-blue",
    "motto-black",
    "motto-pink",
    "Inspect",
    "Operate",
    "Secure",
    "dm-systems-track",
    "sec-home-download",
    "os-download-grid",
    "gem-proof-bar",
    "dm-footer"
  ]) {
    assert.ok(homeHtml.includes(tok), `index.html missing required token: ${tok}`);
  }

  for (const [label, txt] of [["luxury.css", cssStr]]) {
    assert.equal(/hero-ring|ultra-media|caustic-rings/i.test(txt), false, `${label} contains forbidden elliptical/ultra-media reference`);
  }

  const forbiddenVisible = [
    ["monograph jargon", /\bmonographs?\b/i],
    ["zip label", /\.zip\b/i],
    ["free tag", /\(free\)/i],
    ["open prefix fluff", /\bopen\s+(?:tools|papers|research|software|downloads|hardware)\b/i],
    ["screenshots label", /\bscreenshots\b/i],
    ["pretentious jargon", /\b(?:compendium|corpora?|treatise|inventory|telemetry|artifacts?)\b/i],
    ["retired motto", /\bOpen\s+Security\b/i],
    ["retired lockup", /Giving\s+You\s+Frontier\s+Insight/i],
    ["informal slang", /\b(?:confident\s+bluffs?|plain-English|Live\s+Confidence\s+Meter)\b/i]
  ];
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(htmlStr.includes('class="dm-kpi-strip"'), false, `${rel} must not contain .dm-kpi-strip`);
    assert.equal(/<ellipse\b/i.test(htmlStr), false, `${rel} must contain ZERO <ellipse> tags`);
    assert.equal(/hero-ring|ultra-media|caustic-rings/i.test(htmlStr), false, `${rel} must contain ZERO hero-ring/ultra-media/caustic-rings references`);
    assert.ok((htmlStr.match(/<svg\b/gi) || []).length >= 1, `${rel} must include inline <svg> visual/chart`);
    const visibleOnly = htmlStr
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    for (const [label, re] of forbiddenVisible) {
      assert.equal(re.test(visibleOnly), false, `${rel} visible copy contains forbidden [${label}]: ${visibleOnly.match(re)?.[0]}`);
    }
  }
});
