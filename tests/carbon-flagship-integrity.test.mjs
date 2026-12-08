import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const EXPECTED_PAGES = [
  "ablation-v3/index.html",
  "ablation/index.html",
  "am1-vessel/index.html",
  "atelier-forms/index.html",
  "atelier-lens/index.html",
  "atelier-sovereign/index.html",
  "atelier-vigil/index.html",
  "atelier-woodcuts/index.html",
  "atelier/index.html",
  "autonomy-lab/index.html",
  "autonomy64/index.html",
  "aza-studio-v3/index.html",
  "blueprint/index.html",
  "buy/index.html",
  "collected-poems/index.html",
  "downloads/index.html",
  "edge-stack/index.html",
  "gam1-biomechanics/index.html",
  "gem1986/index.html",
  "index.html",
  "labs/index.html",
  "papers/index.html",
  "poetic-resonance/index.html",
  "portfolio/index.html",
  "research-universe/index.html",
  "slides/index.html",
  "tomography-arena/index.html",
  "unified-architecture/index.html",
  "universal-kernel/index.html",
  "values/index.html",
  "word-uniqueness/index.html",
  "zoe-identity/index.html",
  "zoe/index.html"
];

const WAVE2_SHOWCASE_PAGES = [
  "tomography-arena/index.html",
  "poetic-resonance/index.html",
  "gam1-biomechanics/index.html",
  "edge-stack/index.html"
];

const WAVE3_SHOWCASE_PAGES = [
  "am1-vessel/index.html",
  "autonomy64/index.html",
  "universal-kernel/index.html",
  "gem1986/index.html",
  "blueprint/index.html",
  "zoe-identity/index.html"
];

const ALL_SHOWCASE_PAGES = [
  ...WAVE2_SHOWCASE_PAGES,
  ...WAVE3_SHOWCASE_PAGES,
  "unified-architecture/index.html",
  "research-universe/index.html",
  "aza-studio-v3/index.html"
];

const TECH_SHOWCASE_PAGES = new Set([
  "autonomy-lab/index.html",
  "collected-poems/index.html",
  "papers/index.html",
  "portfolio/index.html",
  "word-uniqueness/index.html",
  ...ALL_SHOWCASE_PAGES
]);

const CONSUMER_PAGES = EXPECTED_PAGES.filter((p) => !TECH_SHOWCASE_PAGES.has(p));

const DELETED_DIRS = [
  "audit", "body", "cephalopod", "couture", "crypto-lab",
  "dmanus5", "fieldglass", "frontier", "morphogenesis", "nick", "partner",
  "research", "sisters", "support", "systems", "talk", "vault"
];

const SCAN_EXTS = new Set([
  ".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml", ".py", ".md", ".txt"
]);

const RASTER_OR_VIDEO_EXTS = new Set([
  ".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".avif",
  ".mp4", ".webm", ".mov", ".m4v"
]);

const CONSTITUTIONAL_INVARIANTS = [
  "advisory_only=True",
  "clinical_action_authorized=False",
  "cure_claim=False",
  "wet_lab_validation_required=True",
  "sentience_claimed=False",
  "zoe_clone_claimed=False",
  "l5_agi_qualified=False"
];

const PERSONAL_NAME_PATTERNS = [
  { name: "Zoe Ruth Kloster", re: /zoe\s+ruth\s+kloster/i },
  { name: "Nick's Room / Nick", re: /\bnick(?:'s|\s+room)\b/i },
  { name: "$nicholaskloster2", re: /nicholaskloster2/i },
  { name: "personal Gmail n15647931", re: /n15647931/i },
  { name: "legacy github.com/Nicholas-Kloster", re: /github\.com\/Nicholas-Kloster\b/i },
  { name: "nicholas@nuclide-research.com", re: /nicholas@nuclide-research\.com/i },
  { name: "nicholas-michael-kloster.github.io", re: /nicholas-(?:michael-)?kloster\.github\.io/i },
  { name: "Kloster-Cubed.docx", re: /Kloster-Cubed\.docx/i },
  { name: "poetry-archive path", re: /\/home\/cowboy\/poetry-archive/i }
];

const FACTUAL_CISCO_ADVISORY_RE = /\b(?:\d+\s+Cisco\b|Cisco\s+(?:Secure|Identity\s+Services\s+Engine|ISE|PSIRT|Bug)\b|cisco-sa-[a-z0-9-]+|sec\.cloudapps\.cisco\.com)/gi;
const VENDOR_RE = /\b(?:Studio\s+Putto|studioputto|Melodrama|Switzer|Raphael|Sistine\s+Madonna|Gumroad|web3forms|Stripe|Apple|IBM|Fortinet|Cisco|Linear(?!-gradient)|Palantir|Claude|ChatGPT|GPT|OpenAI|Anthropic|Gemini|Google|Llama|Qwen|DeepSeek|Mistral|Cohere|xAI|Grok|Amazon|Bedrock|Ergo|Nova|Titan|MedGemma)\b/i;
const META_VENDOR_RE = /\bMeta\b/;
const MDASH_ENTITY_RE = new RegExp("&" + "mdash;", "i");
const EM_DASH_ANY_RE = new RegExp("\\u2014|&" + "mdash;", "i");
const LEGACY_BRAND_CASED = "Nu" + "Clide";

const ALLOWED_EXTERNAL_HREF_PREFIXES = [
  "https://nuclide-research.com/",
  "https://github.com/Nicholas-Michael-Kloster",
  "https://x.com/nicholasplus",
  "https://www.instagram.com/nuclideresearch",
  "https://www.tiktok.com/@creative.intel",
  "https://medium.com/",
  "https://www.justice.gov/usao-wdmo/pr/",
  "https://www.cisa.gov/",
  "https://sec.cloudapps.cisco.com/"
];

function collectHtmlPages() {
  const pages = [];
  if (fs.existsSync(path.join(REPO_ROOT, "index.html"))) {
    pages.push("index.html");
  }
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && !entry.name.startsWith(".") && entry.name !== "tests" && entry.name !== "node_modules") {
      const rel = path.join(entry.name, "index.html").replace(/\\/g, "/");
      if (fs.existsSync(path.join(REPO_ROOT, rel))) {
        pages.push(rel);
      }
    }
  }
  return pages.sort();
}

function walkAllRepoPaths(dir, filesOut = [], dirsOut = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === ".firebase" || entry.name === ".migration_backup" || entry.name === "tests" || entry.name === "node_modules" || entry.name === "__pycache__") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      dirsOut.push(full);
      walkAllRepoPaths(full, filesOut, dirsOut);
    } else if (entry.isFile()) {
      filesOut.push(full);
    }
  }
  return { files: filesOut, dirs: dirsOut };
}

function walkRepoSourceFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === ".firebase" || entry.name === ".migration_backup" || entry.name === "tests" || entry.name === "node_modules" || entry.name === "__pycache__") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkRepoSourceFiles(full, out);
    } else if (entry.isFile() && SCAN_EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

test("repository contains strictly the 32 active HTML pages and all 17 off-scope directories and legacy/IP-locked files remain absent", () => {
  const pages = collectHtmlPages();
  assert.deepEqual(pages, EXPECTED_PAGES, `Expected strictly 32 active HTML pages, found: ${pages.join(", ")}`);

  for (const dir of DELETED_DIRS) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, dir)), false, `Deleted directory still exists: ${dir}/`);
  }

  for (const rel of [
    "home-split.css",
    "mineral-edition.css",
    "mineral-edition.js",
    "zoe-repo-catalog.js",
    "assets/plates",
    "assets/gallery",
    "assets/fleuron-botanical.svg",
    "assets/floral-arch-frame.svg",
    "assets/floral-corner.svg",
    "assets/nine_sisters_poster.svg",
    "assets/pagebreak-lyre-scroll.svg",
    "assets/pagebreak-butterfly-palmette.svg",
    "assets/pagebreak-amphora-shamrock.svg",
    "assets/pagebreak-vine-cartouche.svg",
    "assets/zoe-fleuron-divider.svg",
    "assets/card-crest-brain.svg",
    "assets/card-crest-cad.svg",
    "assets/card-crest-voice.svg",
    "tomography-arena/README.md",
    "gam1-biomechanics/forms",
    "gam1-biomechanics/report_sample.html",
    "gam1-biomechanics/report_sample.md",
    "gam1-biomechanics/README_PORTABLE.md",
    "poetic-resonance/bandpass_kkt.js",
    "poetic-resonance/yin_prosody.js"
  ]) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, rel)), false, `Pruned or IP-locked path still exists: ${rel}`);
  }

  const forbiddenSdkOrBinaryExts = new Set([
    ".c", ".cpp", ".cc", ".cxx", ".h", ".hpp", ".rs",
    ".scad", ".stl", ".d64", ".prg", ".p8", ".apk", ".iso", ".pbin", ".p",
    ".pptx", ".csv", ".keystore"
  ]);
  const { files: allRepoFiles } = walkAllRepoPaths(REPO_ROOT);
  const leakedFiles = [];
  for (const full of allRepoFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    const ext = path.extname(full).toLowerCase();
    if (forbiddenSdkOrBinaryExts.has(ext) || (ext === ".py" && rel !== "reseal.py")) {
      leakedFiles.push(rel);
    }
  }
  assert.equal(leakedFiles.length, 0, `Forbidden SDK/source/CAD/binary files found:\n${leakedFiles.join("\n")}`);
});

test("zero <video>/<source> tags, Zoe-only raster assets, and zero unreferenced assets under assets/", () => {
  const { files: allFiles } = walkAllRepoPaths(REPO_ROOT);
  const disallowedRasters = [];

  for (const full of allFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    const ext = path.extname(full).toLowerCase();
    if (!RASTER_OR_VIDEO_EXTS.has(ext)) continue;
    if (rel === "assets/zoe-official-portrait.jpg" || rel === "assets/zoe-official-avatar-512.png") {
      continue;
    }
    disallowedRasters.push(rel);
  }
  assert.equal(disallowedRasters.length, 0, `Unexpected raster/video files found:\n${disallowedRasters.join("\n")}`);

  const assetFiles = allFiles
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .filter((rel) => rel.startsWith("assets/"))
    .sort();

  assert.deepEqual(
    assetFiles,
    [
      "assets/card-crest-gem.svg",
      "assets/card-crest-os.svg",
      "assets/card-crest-shield.svg",
      "assets/zoe-gem.svg",
      "assets/zoe-official-avatar-512.png",
      "assets/zoe-official-portrait.jpg"
    ],
    "assets/ must contain strictly the 6 kept core assets"
  );

  const activeBundleText = walkRepoSourceFiles(REPO_ROOT)
    .filter((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/") !== "integrity.json")
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");

  for (const assetRel of assetFiles) {
    const base = path.basename(assetRel);
    assert.ok(activeBundleText.includes(base), `Unreferenced asset under assets/: ${assetRel}`);
  }

  for (const rel of EXPECTED_PAGES) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.equal(/<video\b/i.test(html), false, `${rel} must contain zero <video> tags`);
    assert.equal(/<source\b/i.test(html), false, `${rel} must contain zero <source> tags`);
    assert.equal(
      /<header\b[^>]*class=["'][^"']*\b(?:topbar|mz-header|pt-header|masthead-bar)\b/i.test(html),
      false,
      `${rel} must contain zero legacy secondary sticky headers`
    );
    assert.ok(
      /<meta\b[^>]*name=["']theme-color["'][^>]*content=["'](?:#09090B|#FAF9F6)["']/i.test(html),
      `${rel} must declare <meta name="theme-color" content="#09090B" or "#FAF9F6">`
    );
  }
});

test("all 32 HTML pages declare canonical URLs, complete OpenGraph & Twitter Card metadata, and semantic head completeness", () => {
  const extractAttr = (tag, attr) => {
    const m = tag.match(new RegExp(`\\b${attr}=(?:"([^"]*)"|'([^']*)')`, "i"));
    return m ? (m[1] !== undefined ? m[1] : m[2]) : null;
  };
  const rawAmpRe = /&(?!(?:amp|lt|gt|quot|apos|middot|times|#[0-9]+|#x[0-9a-fA-F]+);)/;

  for (const rel of EXPECTED_PAGES) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(/<html\b[^>]*\blang=["']en["']/i.test(html), `${rel} must declare <html lang="en">`);
    const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
    assert.ok(headMatch, `${rel} missing <head>...</head>`);
    const head = headMatch[1];

    assert.ok(/<meta\b[^>]*\bcharset=["']utf-8["']/i.test(head), `${rel} missing <meta charset="utf-8">`);
    assert.equal(rawAmpRe.test(head), false, `${rel} <head> contains unescaped '&' entity`);

    const isRoot = rel === "index.html";
    const expectedPrefix = isRoot ? "./" : "../";
    const expectedUrl = isRoot
      ? "https://nuclide-research.com/"
      : `https://nuclide-research.com/${rel.split("/")[0]}/`;

    const titleMatch = head.match(/<title>([\s\S]*?)<\/title>/i);
    assert.ok(titleMatch && titleMatch[1].trim().length > 10, `${rel} missing non-empty <title>`);
    assert.ok(titleMatch[1].includes("Nuclide Research"), `${rel} <title> must include 'Nuclide Research'`);
    assert.equal(titleMatch[1].includes(LEGACY_BRAND_CASED), false, `${rel} <title> must not use legacy brand casing`);

    const headLinks = [...head.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]);
    const canonicalLinks = headLinks.filter((t) => (extractAttr(t, "rel") || "").toLowerCase() === "canonical");
    assert.equal(canonicalLinks.length, 1, `${rel} must declare strictly 1 <link rel="canonical">`);
    assert.equal(
      extractAttr(canonicalLinks[0], "href"),
      expectedUrl,
      `${rel} canonical href must equal ${expectedUrl}`
    );

    const sitemapLinks = headLinks.filter((t) => (extractAttr(t, "rel") || "").toLowerCase() === "sitemap");
    assert.equal(sitemapLinks.length, 1, `${rel} must declare <link rel="sitemap">`);
    assert.equal(extractAttr(sitemapLinks[0], "href"), `${expectedPrefix}sitemap.xml`, `${rel} sitemap href mismatch`);

    const iconLinks = headLinks.filter((t) => (extractAttr(t, "rel") || "").toLowerCase() === "icon");
    assert.equal(iconLinks.length, 2, `${rel} must declare both SVG and 512x512 PNG <link rel="icon"> tags`);
    assert.ok(
      iconLinks.some((t) => extractAttr(t, "type") === "image/svg+xml" && extractAttr(t, "href") === `${expectedPrefix}favicon.svg`),
      `${rel} missing SVG favicon link`
    );
    assert.ok(
      iconLinks.some(
        (t) =>
          extractAttr(t, "type") === "image/png" &&
          extractAttr(t, "sizes") === "512x512" &&
          extractAttr(t, "href") === `${expectedPrefix}assets/zoe-official-avatar-512.png`
      ),
      `${rel} missing 512x512 PNG icon link`
    );

    const metaByName = new Map();
    const metaByProp = new Map();
    for (const mm of head.matchAll(/<meta\b[^>]*>/gi)) {
      const tag = mm[0];
      const nameVal = extractAttr(tag, "name");
      const propVal = extractAttr(tag, "property");
      const contentVal = extractAttr(tag, "content");
      if (nameVal && contentVal !== null) {
        metaByName.set(nameVal.toLowerCase(), contentVal);
      }
      if (propVal && contentVal !== null) {
        metaByProp.set(propVal.toLowerCase(), contentVal);
      }
    }

    assert.ok((metaByName.get("viewport") || "").includes("width=device-width"), `${rel} missing responsive viewport meta`);
    assert.ok((metaByName.get("description") || "").trim().length >= 60, `${rel} missing descriptive <meta name="description">`);
    assert.equal(metaByName.get("referrer"), "strict-origin-when-cross-origin", `${rel} must declare referrer policy in <head>`);
    assert.equal(metaByName.get("robots"), "index, follow", `${rel} must declare robots='index, follow' in <head>`);
    assert.equal(metaByName.get("application-name"), "Nuclide Research", `${rel} must declare application-name='Nuclide Research'`);
    assert.equal(metaByName.get("color-scheme"), "dark light", `${rel} must declare color-scheme='dark light' in <head>`);
    assert.equal(metaByName.get("author"), "Nicholas Michael Kloster", `${rel} must declare author metadata in <head>`);

    const constMeta = metaByName.get("zoe-constitutional") || "";
    for (const inv of CONSTITUTIONAL_INVARIANTS) {
      assert.ok(constMeta.includes(inv), `${rel} <meta name="zoe-constitutional"> missing ${inv}`);
    }

    assert.equal(metaByProp.get("og:type"), "website", `${rel} must declare og:type="website"`);
    assert.equal(metaByProp.get("og:site_name"), "Nuclide Research", `${rel} must declare og:site_name="Nuclide Research"`);
    assert.equal(metaByProp.get("og:locale"), "en_US", `${rel} must declare og:locale="en_US"`);
    assert.ok((metaByProp.get("og:title") || "").includes("Nuclide Research"), `${rel} og:title must include 'Nuclide Research'`);
    assert.equal((metaByProp.get("og:title") || "").includes(LEGACY_BRAND_CASED), false, `${rel} og:title must not use legacy brand casing`);
    assert.ok((metaByProp.get("og:description") || "").trim().length >= 60, `${rel} missing descriptive og:description`);
    assert.equal(metaByProp.get("og:url"), expectedUrl, `${rel} og:url must equal ${expectedUrl}`);

    const ogImg = metaByProp.get("og:image");
    const isPortrait = ogImg === "https://nuclide-research.com/assets/zoe-official-portrait.jpg";
    const isAvatar512 = ogImg === "https://nuclide-research.com/assets/zoe-official-avatar-512.png";
    assert.ok(isPortrait || isAvatar512, `${rel} og:image must reference canonical Zoe portrait or 512px avatar`);
    if (isPortrait) {
      assert.equal(metaByProp.get("og:image:type"), "image/jpeg", `${rel} og:image:type must be image/jpeg`);
      assert.equal(metaByProp.get("og:image:width"), "1116", `${rel} og:image:width must be 1116`);
      assert.equal(metaByProp.get("og:image:height"), "2000", `${rel} og:image:height must be 2000`);
    } else {
      assert.equal(metaByProp.get("og:image:type"), "image/png", `${rel} og:image:type must be image/png`);
      assert.equal(metaByProp.get("og:image:width"), "512", `${rel} og:image:width must be 512`);
      assert.equal(metaByProp.get("og:image:height"), "512", `${rel} og:image:height must be 512`);
      assert.equal(metaByName.get("twitter:card"), "summary", `${rel} 512x512 square avatar must use 1:1 summary twitter:card`);
    }
    assert.ok((metaByProp.get("og:image:alt") || "").trim().length >= 15, `${rel} missing og:image:alt`);

    assert.ok(
      metaByName.get("twitter:card") === "summary" || metaByName.get("twitter:card") === "summary_large_image",
      `${rel} must declare twitter:card`
    );
    assert.equal(metaByName.get("twitter:site"), "@nuclideresearch", `${rel} must declare twitter:site='@nuclideresearch'`);
    assert.equal(metaByName.get("twitter:url"), expectedUrl, `${rel} twitter:url must equal ${expectedUrl}`);
    assert.ok((metaByName.get("twitter:title") || "").includes("Nuclide Research"), `${rel} twitter:title must include 'Nuclide Research'`);
    assert.ok((metaByName.get("twitter:description") || "").trim().length >= 60, `${rel} missing descriptive twitter:description`);
    assert.equal(metaByName.get("twitter:image"), ogImg, `${rel} twitter:image must match og:image`);
    assert.equal(metaByName.get("twitter:image:alt"), metaByProp.get("og:image:alt"), `${rel} twitter:image:alt must match og:image:alt`);
  }
});

test("all 32 HTML pages enforce strict CSP, zero inline styles/handlers, zero external CDNs, zero U+2014, zero broken links/fragments, and ?v=zoe64", () => {
  const pageIds = new Map();
  for (const rel of EXPECTED_PAGES) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const ids = new Set();
    for (const m of html.matchAll(/\bid=["']([^"']+)["']/gi)) {
      ids.add(m[1]);
    }
    pageIds.set(rel, ids);
  }

  for (const rel of EXPECTED_PAGES) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");

    assert.ok(html.includes("default-src 'self'"), `${rel} missing default-src 'self' CSP`);
    assert.ok(html.includes("script-src 'self'"), `${rel} missing script-src 'self' CSP`);
    assert.ok(html.includes("style-src 'self'"), `${rel} missing style-src 'self' CSP`);
    assert.equal(/<style\b/i.test(html), false, `${rel} must contain zero <style> blocks`);
    assert.equal(/\sstyle\s*=/i.test(html), false, `${rel} must contain zero inline style= attributes`);
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, `${rel} must contain zero inline on*= event handlers`);
    assert.equal(html.includes("\u2014") || MDASH_ENTITY_RE.test(html), false, `${rel} must contain zero U+2014 or HTML em-dash entity`);
    assert.ok(html.includes("split-system.css?v=zoe64"), `${rel} must load split-system.css?v=zoe64`);
    assert.ok(html.includes("split-system.js?v=zoe64"), `${rel} must load split-system.js?v=zoe64`);
    assert.ok(html.includes("chrome.js?v=zoe64"), `${rel} must load chrome.js?v=zoe64`);

    const assetTags = html.match(/<(?:link\b[^>]*rel=["']stylesheet["']|script\b[^>]*\bsrc=)[^>]*>/gi) || [];
    assert.ok(assetTags.length >= 4, `${rel} must reference stylesheet/script assets`);
    for (const tag of assetTags) {
      const urlMatch = tag.match(/\b(?:href|src)=["']([^"']+)["']/i);
      assert.ok(urlMatch, `${rel} asset tag missing href/src: ${tag}`);
      assert.ok(urlMatch[1].includes("?v=zoe64"), `${rel} asset tag must use ?v=zoe64: ${urlMatch[1]}`);
    }

    assert.equal(/<(?:script|img|video|source)\b[^>]*\bsrc="https?:\/\//i.test(html), false, `External CDN src forbidden in ${rel}`);
    assert.equal(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="https?:\/\//i.test(html), false, `External CDN stylesheet forbidden in ${rel}`);
    if (ALL_SHOWCASE_PAGES.includes(rel)) {
      assert.ok(html.includes('class="zs-licensing-band"'), `${rel} must include licensing notice .zs-licensing-band banner`);
      assert.ok(html.includes("../buy/index.html?track=autonomy"), `${rel} must link to ../buy/index.html?track=autonomy`);
      const footerMatches = html.match(/<footer\b/gi) || [];
      assert.equal(footerMatches.length, 1, `${rel} must contain strictly 1 <footer> landmark, found ${footerMatches.length}`);
      assert.equal(/\bdownload\s*=/i.test(html), false, `${rel} must contain zero download= attributes`);
      assert.equal(/data:application\/octet-stream/i.test(html), false, `${rel} must contain zero data:application/octet-stream URIs`);
    }

    const ids = pageIds.get(rel);
    for (const hm of html.matchAll(/\bhref=["']#([A-Za-z0-9_-]+)["']/gi)) {
      assert.ok(ids.has(hm[1]), `${rel} has broken internal anchor href="#${hm[1]}"`);
    }

    for (const lm of html.matchAll(/\b(href|src)=["']([^"']+)["']/gi)) {
      const attrName = lm[1].toLowerCase();
      const raw = lm[2];
      if (
        raw.startsWith("#") ||
        raw.startsWith("mailto:") ||
        raw.startsWith("data:") ||
        raw.startsWith("https://nuclide-research.com/") ||
        (attrName === "href" &&
          ALLOWED_EXTERNAL_HREF_PREFIXES.some((prefix) =>
            prefix === "https://github.com/Nicholas-Michael-Kloster"
              ? (raw === prefix || raw.startsWith(prefix + "/"))
              : raw.startsWith(prefix)
          ))
      ) {
        continue;
      }
      assert.equal(/^https?:\/\//i.test(raw), false, `Unexpected external URL in ${rel}: ${raw}`);
      const [fileWithQuery, frag] = raw.split("#");
      const cleanRel = fileWithQuery.split("?")[0];
      if (!cleanRel) continue;
      const resolved = path.resolve(path.dirname(htmlPath), cleanRel);
      assert.ok(fs.existsSync(resolved), `Broken local asset/link in ${rel}: ${raw} -> ${resolved}`);
      if (frag) {
        const targetRel = path.relative(REPO_ROOT, resolved).replace(/\\/g, "/");
        if (pageIds.has(targetRel)) {
          assert.ok(pageIds.get(targetRel).has(frag), `${rel}: broken cross-page fragment ${raw} -> missing #${frag} in ${targetRel}`);
        }
      }
    }
  }
});

test("all 32 pages pass WCAG 2.1 landmarks, heading hierarchy, CSS accessibility rules, and visible constitutional invariants", () => {
  for (const rel of EXPECTED_PAGES) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const skipMatches = html.match(/<a\b[^>]*class=["'][^"']*\bskip-link\b[^"']*["'][^>]*>/gi) || [];
    assert.equal(skipMatches.length, 1, `${rel} must contain strictly 1 a.skip-link, found ${skipMatches.length}`);
    assert.ok(
      /<a\b[^>]*class=["'][^"']*\bskip-link\b[^"']*["'][^>]*href=["']#main-content["']/i.test(html) ||
        /<a\b[^>]*href=["']#main-content["'][^>]*class=["'][^"']*\bskip-link\b/i.test(html),
      `${rel} missing .skip-link[href="#main-content"]`
    );

    const mainMatches = html.match(/<main\b[^>]*>/gi) || [];
    assert.equal(mainMatches.length, 1, `${rel} must contain strictly 1 <main>, found ${mainMatches.length}`);
    assert.ok(/\bid=["']main-content["']/i.test(mainMatches[0]), `${rel} <main> must carry id="main-content"`);
    assert.ok(/\btabindex=["']-1["']/i.test(mainMatches[0]), `${rel} <main id="main-content"> must carry tabindex="-1" for skip-link focus`);

    const footerMatches = html.match(/<footer\b[^>]*>/gi) || [];
    assert.equal(footerMatches.length, 1, `${rel} must contain strictly 1 <footer>, found ${footerMatches.length}`);
    const mainInnerMatch = html.match(/<main\b[\s\S]*?<\/main>/i);
    assert.ok(mainInnerMatch && !/<footer\b/i.test(mainInnerMatch[0]), `${rel} <footer> must sit outside <main> to expose top-level contentinfo landmark`);

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    assert.equal(h1Count, 1, `${rel} must contain exactly 1 <h1>, found ${h1Count}`);

    for (const lm of html.matchAll(/<(nav|aside)\b([^>]*)>/gi)) {
      const lmTag = lm[1].toLowerCase();
      const lmAttrs = lm[2];
      assert.ok(
        /\baria-(?:label|labelledby)=["'][^"']+["']/i.test(lmAttrs),
        `${rel} <${lmTag}> landmark missing aria-label or aria-labelledby: ${lm[0]}`
      );
    }

    for (const gm of html.matchAll(/<(div|span)\b([^>]*)>/gi)) {
      const gAttrs = gm[2];
      if (/\baria-(?:label|labelledby)=["'][^"']+["']/i.test(gAttrs)) {
        assert.ok(/\brole=["'][^"']+["']/i.test(gAttrs), `${rel} generic <${gm[1]}> with aria-label/labelledby must declare explicit role: ${gm[0]}`);
      }
    }

    const labelForIds = new Set([...html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)].map((m) => m[1]));
    for (const cm of html.matchAll(/<(input|select|textarea|progress|meter)\b([^>]*)>/gi)) {
      const cTag = cm[1].toLowerCase();
      const cAttrs = cm[2];
      if (cTag === "input" && /\btype=["']hidden["']/i.test(cAttrs)) continue;
      const hasAria = /\baria-(?:label|labelledby)=["'][^"']+["']/i.test(cAttrs);
      const idMatch = cAttrs.match(/\bid=["']([^"']+)["']/i);
      const hasExplicitLabel = Boolean(idMatch && labelForIds.has(idMatch[1]));
      assert.ok(hasAria || hasExplicitLabel, `${rel} unlabeled <${cTag}> control missing aria-label/aria-labelledby or <label for=...>: ${cm[0]}`);
    }

    let prevLevel = 0;
    for (const hm of html.matchAll(/<h([1-6])\b/gi)) {
      const level = Number(hm[1]);
      if (prevLevel > 0) {
        assert.ok(level <= prevLevel + 1, `${rel} skips heading level: h${prevLevel} -> h${level}`);
      }
      prevLevel = level;
    }

    const visibleOutsideClosedDetails = html.replace(/<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi, "");
    for (const inv of CONSTITUTIONAL_INVARIANTS) {
      assert.ok(visibleOutsideClosedDetails.includes(inv), `${rel} must visibly render ${inv} outside closed <details>`);
    }
  }

  const splitJs = fs.readFileSync(path.join(REPO_ROOT, "split-system.js"), "utf8");
  assert.ok(splitJs.includes("skipAnchor.nextSibling"), "split-system.js must insert #nuclideSplitBar after a.skip-link so skip-link stays first Tab stop");

  const coreCss =
    fs.readFileSync(path.join(REPO_ROOT, "styles.css"), "utf8") +
    "\n" +
    fs.readFileSync(path.join(REPO_ROOT, "split-system.css"), "utf8");
  assert.ok(coreCss.includes(":focus-visible"), "Core CSS must define :focus-visible outline styles");
  assert.ok(coreCss.includes("prefers-reduced-motion"), "Core CSS must define prefers-reduced-motion support");
});

test("zero personal names, zero third-party model/company names in Zoe & product files, zero U+2014, and zero legacy clutter across source files", () => {
  const sourceFiles = walkRepoSourceFiles(REPO_ROOT);
  assert.ok(sourceFiles.length >= 25, `Expected >= 25 active source files, found ${sourceFiles.length}`);

  const personalHits = [];
  const vendorHits = [];
  const legacyHits = [];

  const legacyPatterns = [
    { name: "U+2014 em dash", re: EM_DASH_ANY_RE },
    { name: "companion wording", re: /\bcompanions?\b/i },
    { name: "MCP/plugin term", re: /\bmcp\b|\bplugins?\b/i },
    { name: "Ablation Perpetual / $500", re: /Ablation Perpetual|\$500\s+one-time/i },
    { name: "orders@", re: /orders@/i },
    { name: "Stripe / Lemon Squeezy", re: /\bStripe\b|Lemon Squeezy/i },
    { name: "Offline-First Harbor / Safe Harbor", re: /offline-first\s+harbor|safe\s+harbor/i },
    { name: "Left Wing Primary Interface", re: /left\s+wing\s+primary\s+interface/i },
    { name: "0 Cloud Tokens", re: /\b0\s+cloud\s+tokens?\b/i },
    { name: "55/55 Units / 0 Orphans", re: /55\/55\s+units|0\s+orphans/i },
    { name: "Zoe coordinator framing", re: /\b(?:Honeycomb|Central|Core|Lead|Constitutional)\s+coordinator\b|\bcoordinated\s+(?:by|under)\s+Zoe\b/i },
    { name: "Legacy $0 / Classroom / Zoe Core tier", re: /\$0(?:\b|[^0-9.])|\btier-zoe-core\b|\bZoe Core\b|\bClassroom Academic\b|\bbuyAddonClassroom\b/i },
    { name: "IP-locked file download", re: /\.download\s*=\s*["'][^"']*\.(?:pbin|p|p8|d64|prg|scad|stl|csv|pptx|c|cpp|h|rs|apk|iso)["']|\bExport\s+\.P(?:BIN)?\b|\bDownload\s+(?:\.P\b|am1_enclosure\.scad|REV_A_BOM\.csv)|slides\/decks\/[^"'\s]+\.pptx\b|data:application\/octet-stream/i },
    { name: "Forbidden unbacked /api/ call", re: /\/api\/[a-z0-9_-]+/i },
    { name: "Internal SDK/form/report leak", re: /edge_core\/c\/autocon\.c|gem_autonomy\.c|am1_enclosure\.scad|REV_A_BOM\.csv|forms\/form_ul0[12]|README_PORTABLE|report_sample\.(?:html|md)/i },
    { name: "Out-of-scope C++20 reference", re: /C\+\+20\b/i },
    { name: "Inaccurate tomography-arena framing", re: /\bjudge-versus-referee\b|\bbehavioral\s+heatmaps\b/i }
  ];

  const vendorProtectedPrefixes = [
    "zoe/", "slides/", "autonomy-lab/", "labs/", "papers/", "portfolio/", "word-uniqueness/",
    "atelier/", "atelier-sovereign/", "atelier-lens/", "atelier-forms/", "atelier-vigil/", "atelier-woodcuts/",
    "tomography-arena/", "poetic-resonance/", "gam1-biomechanics/", "edge-stack/",
    "am1-vessel/", "autonomy64/", "universal-kernel/", "gem1986/", "blueprint/", "zoe-identity/",
    "unified-architecture/", "research-universe/", "aza-studio-v3/",
    "ablation/", "ablation-v3/", "buy/", "downloads/", "values/"
  ];
  const vendorProtectedFiles = new Set([
    "index.html", "home.css", "home-stage.js", "atelier.css", "atelier-plates.js",
    "zoe-toys.js", "app.js", "split-system.js", "sisters-data.json", "search-index.json",
    "collected-poems/index.html", "collected-poems/poems.css", "collected-poems/poems.js"
  ]);
  const wave2Prefixes = [
    "labs/", "papers/", "portfolio/", "word-uniqueness/", "atelier/", "atelier-sovereign/", "atelier-lens/", "atelier-forms/", "atelier-vigil/", "atelier-woodcuts/",
    "tomography-arena/", "poetic-resonance/", "gam1-biomechanics/", "edge-stack/",
    "am1-vessel/", "autonomy64/", "universal-kernel/", "gem1986/", "blueprint/", "zoe-identity/",
    "unified-architecture/", "research-universe/", "aza-studio-v3/"
  ];

  for (const full of sourceFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (rel === "integrity.json") continue;
    const raw = fs.readFileSync(full, "utf8");

    for (const pat of PERSONAL_NAME_PATTERNS) {
      const m = raw.match(pat.re);
      if (m) {
        personalHits.push(`${rel}: matched [${pat.name}] -> ${JSON.stringify(m[0])}`);
      }
    }

    if (vendorProtectedFiles.has(rel) || vendorProtectedPrefixes.some((p) => rel.startsWith(p))) {
      const sanitizedForVendorScan = raw.replace(FACTUAL_CISCO_ADVISORY_RE, " ");
      const vm1 = sanitizedForVendorScan.match(VENDOR_RE);
      if (vm1) {
        vendorHits.push(`${rel}: matched third-party model/company ${JSON.stringify(vm1[0])}`);
      }
      const vm2 = sanitizedForVendorScan.match(META_VENDOR_RE);
      if (vm2) {
        vendorHits.push(`${rel}: matched third-party company 'Meta'`);
      }
    }

    for (const pat of legacyPatterns) {
      if (rel === "collected-poems/poems-data.js" && pat.name === "companion wording") continue;
      const m = raw.match(pat.re);
      if (m) {
        legacyHits.push(`${rel}: matched [${pat.name}] -> ${JSON.stringify(m[0])}`);
      }
    }

    if (wave2Prefixes.some((p) => rel.startsWith(p)) && rel.endsWith(".js")) {
      if (/innerHTML\s*=/.test(raw)) {
        legacyHits.push(`${rel}: forbidden innerHTML assignment in showcase/atelier/labs JS`);
      }
      if (!rel.startsWith("atelier-woodcuts/") && /createObjectURL\s*\(|\.download\s*=/.test(raw)) {
        legacyHits.push(`${rel}: forbidden createObjectURL or .download assignment in Wave 2/3 showcase JS`);
      }
    }
    if (rel === "home-stage.js" && /innerHTML\s*=/.test(raw)) {
      legacyHits.push("home-stage.js: forbidden innerHTML assignment");
    }

    if ((rel.startsWith("slides/") || rel.startsWith("autonomy-lab/")) && rel.endsWith(".js")) {
      if (/createObjectURL\s*\(|\.download\s*=/.test(raw)) {
        legacyHits.push(`${rel}: forbidden createObjectURL or .download assignment in ${rel}`);
      }
    }

    if (rel.startsWith("edge-stack/") && /Weekly\s+Vital\s+Sign/i.test(raw)) {
      legacyHits.push(`${rel}: forbidden clinical phrasing 'Weekly Vital Sign' in edge-stack/`);
    }
  }

  assert.equal(personalHits.length, 0, `Personal names/URLs found:\n${personalHits.join("\n")}`);
  assert.equal(vendorHits.length, 0, `Third-party model/company names found:\n${vendorHits.join("\n")}`);
  assert.equal(legacyHits.length, 0, `Legacy clutter/U+2014/banned terms found:\n${legacyHits.join("\n")}`);
});

test("index.html enforces clean product & 1-click download homepage + separated /labs/ directory (20 workbenches) and /atelier/ wing (zero woodcut clutter on /)", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const labsHtml = fs.readFileSync(path.join(REPO_ROOT, "labs", "index.html"), "utf8");
  const atelierHtml = fs.readFileSync(path.join(REPO_ROOT, "atelier", "index.html"), "utf8");
  const ablationHtml = fs.readFileSync(path.join(REPO_ROOT, "ablation", "index.html"), "utf8");
  const zoeGemSvg = fs.readFileSync(path.join(REPO_ROOT, "assets", "zoe-gem.svg"), "utf8");

  assert.equal(/<image\b/i.test(zoeGemSvg), false, "assets/zoe-gem.svg must be pure vector SVG");
  assert.ok(home.includes("./assets/zoe-official-portrait.jpg"), "index.html must include ./assets/zoe-official-portrait.jpg");
  assert.ok(home.includes("./assets/zoe-gem.svg"), "index.html must include ./assets/zoe-gem.svg");
  assert.ok(home.includes('data-theme="nocturnal"'), "index.html must default to Nocturnal theme");
  assert.equal(home.includes("atelier-plates.js"), false, "index.html must NOT load atelier-plates.js (zero woodcut base64 clutter on /)");
  assert.equal(home.includes("atelier.css"), false, "index.html must NOT load atelier.css");
  assert.ok(atelierHtml.includes("../atelier-plates.js?v=zoe64"), "atelier/index.html must load ../atelier-plates.js?v=zoe64");
  assert.ok(ablationHtml.includes("spread-gutter"), "ablation/index.html must include .spread-gutter spine inside .book-spread");
  assert.ok(ablationHtml.includes("../ablation-v3/index.html"), "ablation/index.html must link to ../ablation-v3/index.html");

  for (const idAttr of [
    'id="top"',
    'id="heroHeading"',
    'id="products"',
    'id="downloads"',
    'id="dl-zoe"',
    'id="dl-ablation"',
    'id="dl-gem-os"',
    'id="dl-frontier-os"',
    'id="interactive-labs"',
    'id="founderSpotlight"'
  ]) {
    assert.ok(home.includes(idAttr), `index.html missing contract element ${idAttr}`);
  }

  for (const removedId of ['id="atauSandbox"', 'id="atauBarCanvas"', 'id="atauTau"', 'id="mineral-edition"', 'id="productStage"', 'id="firewallStepper"', 'id="homeBriefForm"']) {
    assert.equal(home.includes(removedId), false, `index.html must NOT contain textbook/legacy widget ${removedId}`);
  }

  for (const directDownloadHref of [
    "https://github.com/Nicholas-Michael-Kloster/Zoe/releases/download/v0.9.6-beta/zoe-desktop-v0.9.6-linux.tar.gz",
    "https://github.com/Nicholas-Michael-Kloster/Zoe/releases/download/v0.9.6-beta/zoe-desktop-v0.9.6-windows-x64.zip",
    "https://github.com/Nicholas-Michael-Kloster/Zoe/releases/download/v0.9.6-beta/zoe-desktop-v0.9.6-macos.zip",
    "https://github.com/Nicholas-Michael-Kloster/Zoe/releases/download/v0.9.6-beta/zoe-beta-v0.9.6-android.apk",
    "https://github.com/Nicholas-Michael-Kloster/ablation/releases/download/v2.95.0/GEM-Linux.zip",
    "https://github.com/Nicholas-Michael-Kloster/ablation/releases/download/v2.95.0/GEM-Windows-Native.zip",
    "https://github.com/Nicholas-Michael-Kloster/ablation/releases/download/v2.95.0/GEM-macOS.zip",
    "https://github.com/Nicholas-Michael-Kloster/ablation/releases/download/v2.95.0/forall.py",
    "https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager/releases/download/v1.0.0/zoe-gem-os.iso",
    "https://github.com/Nicholas-Michael-Kloster/graphics-environment-manager/releases/download/v1.0.0/zoe-gem-os-lts.iso",
    "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os/releases/download/v1.0.0/zoe-frontier-os-v1.0.0.tar.gz"
  ]) {
    assert.ok(home.includes(directDownloadHref), `index.html missing 1-click download link: ${directDownloadHref}`);
  }

  const priceTagRe = /\$[0-9][0-9,]*(?:\s*\/\s*yr)?/;
  const bannedPitchRe = /\b(?:free\s+(?:tier|forever|download|community)|for\s+free|zero\s+paywall|bundle\s+credit|most\s+popular|billing\s+notice|annual\s+license|per\s+seat)\b/i;
  for (const openRel of [
    "index.html",
    "buy/index.html",
    "buy/buy.js",
    "downloads/index.html",
    "downloads/downloads.js",
    "ablation/index.html",
    "ablation/ablation.js",
    "zoe/index.html",
    "sisters-data.json",
    "app.js",
    "split-system.js",
    "search-index.json"
  ]) {
    const rawOpen = fs.readFileSync(path.join(REPO_ROOT, openRel), "utf8");
    const priceMatch = rawOpen.match(priceTagRe);
    assert.equal(priceMatch, null, `${openRel} must contain zero '$' price tags, found: ${priceMatch ? priceMatch[0] : ""}`);
    const pitchMatch = rawOpen.match(bannedPitchRe);
    assert.equal(pitchMatch, null, `${openRel} must contain zero 'free' pitch or commercial billing terms, found: ${pitchMatch ? pitchMatch[0] : ""}`);
  }

  const appJs = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  assert.ok(appJs.includes('"price": "Open Edition"'), "app.js must include Open Edition availability");
  assert.ok(appJs.includes('"access": "Available Online & on GitHub"'), "app.js must include Available Online & on GitHub");

  for (const routeHref of [
    "./zoe/index.html",
    "./ablation/index.html",
    "./ablation-v3/index.html",
    "./autonomy-lab/index.html",
    "./labs/index.html",
    "./papers/index.html",
    "./portfolio/index.html",
    "./downloads/index.html",
    "https://github.com/Nicholas-Michael-Kloster",
    "./unified-architecture/index.html#honeycomb-council",
    "./slides/index.html",
    "./buy/index.html",
    "./values/index.html",
    "./atelier/index.html"
  ]) {
    assert.ok(home.includes(routeHref), `index.html must link to ${routeHref}`);
  }

  for (const labHref of [
    "../zoe/index.html",
    "../ablation/index.html",
    "../autonomy-lab/index.html",
    "../ablation-v3/index.html",
    "../gem1986/index.html",
    "../buy/index.html",
    "../gam1-biomechanics/index.html",
    "../edge-stack/index.html",
    "../am1-vessel/index.html",
    "../autonomy64/index.html",
    "../universal-kernel/index.html",
    "../tomography-arena/index.html",
    "../aza-studio-v3/index.html",
    "../poetic-resonance/index.html",
    "../blueprint/index.html",
    "../zoe-identity/index.html",
    "../unified-architecture/index.html",
    "../research-universe/index.html",
    "../slides/index.html",
    "../values/index.html"
  ]) {
    assert.ok(labsHtml.includes(labHref), `labs/index.html must link to ${labHref}`);
  }

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe", "index.html"), "utf8");
  assert.ok(zoeHtml.includes('id="zoeInteractiveLabs"'), "zoe/index.html must include #zoeInteractiveLabs featured showcase grid");
  for (const relHref of [
    "../tomography-arena/index.html",
    "../poetic-resonance/index.html",
    "../gam1-biomechanics/index.html",
    "../edge-stack/index.html",
    "../am1-vessel/index.html",
    "../autonomy64/index.html",
    "../universal-kernel/index.html",
    "../gem1986/index.html",
    "../blueprint/index.html",
    "../zoe-identity/index.html",
    "../unified-architecture/index.html",
    "../research-universe/index.html",
    "../aza-studio-v3/index.html"
  ]) {
    assert.ok(zoeHtml.includes(relHref), `zoe/index.html must link to ${relHref}`);
  }

  const autonomyHtml = fs.readFileSync(path.join(REPO_ROOT, "autonomy-lab", "index.html"), "utf8");
  assert.ok(autonomyHtml.includes('id="wave2-showcase-hub"'), "autonomy-lab/index.html must include #wave2-showcase-hub");
  for (const relHref of [
    "../tomography-arena/index.html",
    "../poetic-resonance/index.html",
    "../gam1-biomechanics/index.html",
    "../edge-stack/index.html",
    "../am1-vessel/index.html",
    "../autonomy64/index.html",
    "../universal-kernel/index.html",
    "../gem1986/index.html",
    "../blueprint/index.html",
    "../zoe-identity/index.html",
    "../unified-architecture/index.html",
    "../research-universe/index.html",
    "../aza-studio-v3/index.html"
  ]) {
    assert.ok(autonomyHtml.includes(relHref), `autonomy-lab/index.html must link to ${relHref}`);
  }

  for (const removedId of ['id="career"', 'id="anthropic-valueprop"', 'id="zoe-frontier"', 'id="research"', 'id="papers"']) {
    assert.equal(home.includes(removedId), false, `index.html must NOT contain removed section ${removedId}`);
  }
});

test("autonomy-lab/data.json == autonomy-lab/app.js FALLBACK_DATA parity and sisters-data.json == app.js FALLBACK_DATA Track 2 Swellmark & Track 4 Autonomy Lab metadata", () => {
  const autonomyDataRaw = fs.readFileSync(path.join(REPO_ROOT, "autonomy-lab", "data.json"), "utf8");
  const autonomyAppRaw = fs.readFileSync(path.join(REPO_ROOT, "autonomy-lab", "app.js"), "utf8");
  const autonomyData = JSON.parse(autonomyDataRaw);

  const markerStart = "/* __FALLBACK_DATA_START__ */";
  const markerEnd = "/* __FALLBACK_DATA_END__ */";
  const markerPos = autonomyAppRaw.indexOf(markerStart);
  assert.ok(markerPos >= 0, "Could not locate /* __FALLBACK_DATA_START__ */ in autonomy-lab/app.js");
  const constPrefix = "const FALLBACK_DATA = ";
  const fbAssignPos = autonomyAppRaw.indexOf(constPrefix, markerPos);
  const endMarkerPos = autonomyAppRaw.indexOf(markerEnd, fbAssignPos);
  assert.ok(
    fbAssignPos > markerPos && endMarkerPos > fbAssignPos,
    "Could not locate const FALLBACK_DATA = ... before /* __FALLBACK_DATA_END__ */ in autonomy-lab/app.js"
  );
  let autonomyFbSlice = autonomyAppRaw.slice(fbAssignPos + constPrefix.length, endMarkerPos).trim();
  if (autonomyFbSlice.endsWith(";")) {
    autonomyFbSlice = autonomyFbSlice.slice(0, -1).trim();
  }
  const autonomyFbObj = JSON.parse(autonomyFbSlice);
  assert.deepEqual(autonomyFbObj, autonomyData, "autonomy-lab/app.js FALLBACK_DATA must match autonomy-lab/data.json identically");

  const ac = autonomyData.constitutional || {};
  assert.equal(ac.advisory_only, true);
  assert.equal(ac.clinical_action_authorized, false);
  assert.equal(ac.cure_claim, false);
  assert.equal(ac.wet_lab_validation_required, true);
  assert.equal(ac.sentience_claimed, false);
  assert.equal(ac.zoe_clone_claimed, false);
  assert.equal(ac.l5_agi_qualified, false);

  const sistersRaw = fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8");
  const sistersData = JSON.parse(sistersRaw);
  const appRaw = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  const appStart = appRaw.indexOf("var FALLBACK_DATA = ");
  const appEnd = appRaw.indexOf(";\n\n  var state =", appStart);
  assert.ok(appStart > 0 && appEnd > appStart, "Could not locate FALLBACK_DATA block in app.js");
  const appFbObj = JSON.parse(appRaw.slice(appStart + "var FALLBACK_DATA = ".length, appEnd));
  assert.deepEqual(appFbObj, sistersData, "app.js FALLBACK_DATA must match sisters-data.json identically");

  const sw = sistersData.zoe_swellmark || {};
  assert.equal(sw.contract, "nuclide-zoe-swellmark-summary/v1");
  assert.equal(sw.source_commit, "7b7ba8711946af2c642e451a04ed5ede285d6b15");
  assert.equal((sw.verification || {}).tests_passed, "99/99");
  assert.equal((sw.verification || {}).max_quadrature_error, "1.510e-14");

  const al = sistersData.autonomy_lab || {};
  assert.equal(al.contract, "nuclide-zoe-autonomy-lab/v1");
  assert.equal(al.route, "autonomy-lab/index.html");
  assert.equal(al.tests_passed, "113/113");
  assert.equal(al.max_quadrature_error_vs_decimal50, "3.331e-16");

  assert.ok(Array.isArray(sistersData.wave3_showcases) && sistersData.wave3_showcases.length === 6, "sisters-data.json must include 6 wave3_showcases");
  assert.deepEqual(
    sistersData.wave3_showcases.map((s) => s.route).sort(),
    [
      "am1-vessel/index.html",
      "autonomy64/index.html",
      "blueprint/index.html",
      "gem1986/index.html",
      "universal-kernel/index.html",
      "zoe-identity/index.html"
    ]
  );
  for (const item of sistersData.wave3_showcases) {
    assert.equal(item.buy_path, "buy/index.html?track=autonomy", `wave3_showcases ${item.route} must route buy_path to buy/index.html?track=autonomy`);
  }

  const ua = sistersData.unified_architecture || {};
  assert.equal(ua.contract, "nuclide-unified-architecture/v1");
  assert.equal(ua.route, "unified-architecture/index.html");
  assert.equal(ua.buy_path, "buy/index.html?track=autonomy");

  const ru = sistersData.research_universe || {};
  assert.equal(ru.contract, "nuclide-research-universe/v1");
  assert.equal(ru.route, "research-universe/index.html");
  assert.equal(ru.paper_count, 24);
  assert.equal(ru.domains_count, 8);
  assert.equal(ru.sisters_count, 9);
  assert.equal(ru.buy_path, "buy/index.html?track=autonomy");

  const aza = sistersData.aza_studio_v3 || {};
  assert.equal(aza.contract, "nuclide-aza-studio/v3");
  assert.equal(aza.route, "aza-studio-v3/index.html");
  assert.equal(aza.cockpit_tabs, 7);
  assert.equal(aza.constitutional_checks, 8);
  assert.equal(aza.buy_path, "buy/index.html?track=autonomy");

  const uaDataRaw = fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "data.json"), "utf8");
  const uaAppRaw = fs.readFileSync(path.join(REPO_ROOT, "unified-architecture", "app.js"), "utf8");
  const uaData = JSON.parse(uaDataRaw);
  const uaStart = uaAppRaw.indexOf("/* __FALLBACK_DATA_START__ */");
  const uaEnd = uaAppRaw.indexOf("/* __FALLBACK_DATA_END__ */", uaStart);
  assert.ok(uaStart >= 0 && uaEnd > uaStart, "Could not locate FALLBACK_DATA markers in unified-architecture/app.js");
  const uaAssign = uaAppRaw.indexOf("var FALLBACK_DATA = ", uaStart);
  let uaSlice = uaAppRaw.slice(uaAssign + "var FALLBACK_DATA = ".length, uaEnd).trim();
  if (uaSlice.endsWith(";")) uaSlice = uaSlice.slice(0, -1).trim();
  assert.deepEqual(JSON.parse(uaSlice), uaData, "unified-architecture/app.js FALLBACK_DATA must match unified-architecture/data.json identically");

  const atEx = sistersData.atelier_exhibitions || {};
  assert.equal(atEx.contract, "nuclide-atelier-wing/v1");
  assert.equal(atEx.hub_route, "atelier/index.html");
  assert.equal(atEx.exhibition_count, 5);
  assert.equal(atEx.woodcut_count, 15);
  assert.equal((atEx.exhibitions || []).length, 5);

  const labsDir = sistersData.labs_directory || {};
  assert.equal(labsDir.contract, "nuclide-labs-directory/v1");
  assert.equal(labsDir.route, "labs/index.html");
  assert.equal(labsDir.workbench_count, 20);
  assert.equal((labsDir.workbenches || []).length, 20);

  const integrityManifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "integrity.json"), "utf8"));
  assert.equal(integrityManifest.security_audit.passed, true, "integrity.json security_audit.passed must be true");
  assert.equal(integrityManifest.security_audit.csp_checked_pages.length, 33, "integrity.json must report 33 CSP-checked pages");

  const portfolioHtml = fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8");
  for (const cveId of ["CVE-2026-76420", "CVE-2025-4364", "CVE-2026-76412", "CVE-2026-76413", "CVE-2026-76447", "CVE-2026-20241"]) {
    assert.ok(portfolioHtml.includes(cveId), `portfolio/index.html must include ${cveId}`);
  }
  assert.ok(portfolioHtml.includes('id="safeconvert-bench"'), "portfolio/index.html must include #safeconvert-bench");
  assert.ok(portfolioHtml.includes('id="hiring-packet"'), "portfolio/index.html must include #hiring-packet");

  const papersHtml = fs.readFileSync(path.join(REPO_ROOT, "papers", "index.html"), "utf8");
  for (let n = 1; n <= 12; n += 1) {
    const code = `NR-2026-${String(n).padStart(2, "0")}`;
    assert.ok(papersHtml.includes(code), `papers/index.html must include monograph ${code}`);
  }
  assert.ok(papersHtml.includes('id="paperReaderPanel"'), "papers/index.html must include #paperReaderPanel");
});
