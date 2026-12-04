import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const SCAN_EXTS = new Set([
  ".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml",
  ".py", ".scad", ".step", ".md", ".tex", ".csv", ".h", ".c", ".kicad_sch"
]);

const RASTER_OR_VIDEO_EXTS = new Set([
  ".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".avif",
  ".mp4", ".webm", ".mov", ".m4v"
]);

const CLAUDE_ORIGIN_ALLOWED_FILES = new Set([
  "partner/downloads/KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md",
  "sisters-data.json",
  "app.js",
  "index.html",
  "portfolio/index.html",
  "portfolio/portfolio.js",
  "research/index.html",
  "research/research.js",
  "partner/index.html",
  "partner/partner.js",
  "sisters/index.html",
  "sisters/sisters.css",
  "sisters/sisters.js",
  "talk/index.html",
  "talk/talk.js",
  "zoe/index.html",
  "zoe/zoe-room.js",
  "nick/index.html",
  "nick/nick-room.js",
  "search-index.json"
]);

function collectHtmlPages() {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "tests" && entry.name !== "node_modules") {
      const rel = path.join(entry.name, "index.html");
      if (fs.existsSync(path.join(REPO_ROOT, rel))) {
        pages.push(rel);
      }
    }
  }
  return pages.sort();
}

function walkAllRepoPaths(dir, filesOut = [], dirsOut = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "tests" || entry.name === "node_modules") {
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
    if (entry.name === ".git" || entry.name === "tests" || entry.name === "node_modules") {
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

function stripPrivacyAllowlist(text, ext) {
  const e = (ext || "").toLowerCase();
  if (e === ".html" || e === ".svg" || e === ".xml") {
    return text
      .replace(/(\bhref\s*=\s*["'])https:\/\/(?:github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io)[^"']*(["'])/gi, "$1$2")
      .replace(/(<loc>)https:\/\/(?:github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io)[^<]*(<\/loc>)/gi, "$1$2");
  }
  if (e === ".json" || e === ".js" || e === ".mjs") {
    const proseKeys = new Set([
      "title", "summary", "caption", "desc", "description",
      "bibtex", "citation", "name", "label", "text", "heading",
      "subtitle", "body", "quote", "alt", "author", "credit"
    ]);
    return text.replace(
      /(["']?([a-z0-9_]+)["']?\s*[:=]\s*)?(["'])https:\/\/(?:github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io)[^"']*\3/gi,
      (full, prefix, key, quote) => {
        if (key && proseKeys.has(key.toLowerCase())) {
          return full;
        }
        return `${prefix || ""}${quote}${quote}`;
      }
    );
  }
  if (e === ".md" || e === ".py") {
    return text
      .replace(/(\]\()https:\/\/(?:github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io)[^)]*(\))/gi, "$1$2")
      .replace(/(\b(?:url|repo|href|github|source)[a-z0-9_]*\s*[:=]\s*["'])https:\/\/(?:github\.com\/Nicholas-Michael-Kloster|nicholas-michael-kloster\.github\.io)[^"']*(["'])/gi, "$1$2");
  }
  return text;
}

test("zero <video> or <source> tags across all 18 HTML pages, zero legacy sticky headers, and Zoe-only raster assets (body/assets WebGL2-only)", () => {
  const { files: allFiles } = walkAllRepoPaths(REPO_ROOT);
  const disallowedRasters = [];
  const bodyAssetFiles = [];

  for (const full of allFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    const ext = path.extname(full).toLowerCase();
    if (!RASTER_OR_VIDEO_EXTS.has(ext)) continue;

    if (
      rel === "assets/zoe-official-portrait.jpg" ||
      rel === "assets/zoe-official-avatar-512.png" ||
      (rel.startsWith("assets/gallery/") && ext === ".jpg")
    ) {
      continue;
    }
    if (rel.startsWith("body/assets/")) {
      bodyAssetFiles.push(path.basename(rel));
      continue;
    }
    disallowedRasters.push(rel);
  }
  assert.equal(
    disallowedRasters.length,
    0,
    `Non-Zoe raster or video files must not exist in repository:\n${disallowedRasters.join("\n")}`
  );
  assert.ok(bodyAssetFiles.length >= 10, "Expected WebGL2 UV texture maps in body/assets/");

  const bodyJs = fs.readFileSync(path.join(REPO_ROOT, "body", "body.js"), "utf8");
  for (const assetName of bodyAssetFiles) {
    assert.ok(
      bodyJs.includes(assetName),
      `body/assets/${assetName} must be consumed by WebGL2 body/body.js`
    );
  }
  assert.ok(bodyJs.includes("texImage2D"), "body/body.js must bind body/assets/* strictly via WebGL2 texImage2D");

  const pages = collectHtmlPages();
  const allowedImgBasenames = new Set(["zoe-official-portrait.jpg", "zoe-official-avatar-512.png"]);

  for (const rel of pages) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");

    assert.equal(/<video\b/i.test(html), false, `${rel} must contain zero <video> tags`);
    assert.equal(/<source\b/i.test(html), false, `${rel} must contain zero <source> media tags`);
    assert.equal(
      /<header\b[^>]*class=["'][^"']*\b(?:topbar|mz-header|pt-header|masthead-bar)\b/i.test(html),
      false,
      `${rel} must contain zero legacy secondary sticky headers`
    );
    assert.ok(
      /<meta\b[^>]*name=["']theme-color["'][^>]*content=["'](?:#13050C|#FDF6E4)["']/i.test(html),
      `${rel} must declare <meta name="theme-color" content="#13050C" or "#FDF6E4">`
    );

    const imgSrcRe = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
    let imgMatch;
    while ((imgMatch = imgSrcRe.exec(html)) !== null) {
      const src = imgMatch[1].split("#")[0].split("?")[0];
      if (src.startsWith("data:image/svg+xml")) continue;
      if (src.toLowerCase().endsWith(".svg")) continue;
      const resolved = path.relative(REPO_ROOT, path.resolve(path.dirname(htmlPath), src)).replace(/\\/g, "/");
      assert.ok(
        resolved === "assets/zoe-official-portrait.jpg" ||
          resolved === "assets/zoe-official-avatar-512.png" ||
          (resolved.startsWith("assets/gallery/") && resolved.endsWith(".jpg")),
        `${rel} has non-Zoe <img> src: ${src} (resolved: ${resolved})`
      );
    }

    const ogImgRe = /<meta\b[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["'][^>]*>/gi;
    let ogMatch;
    while ((ogMatch = ogImgRe.exec(html)) !== null) {
      const ogUrl = ogMatch[1];
      assert.ok(
        ogUrl.endsWith("assets/zoe-official-portrait.jpg") || ogUrl.endsWith("assets/zoe-official-avatar-512.png"),
        `${rel} og:image must reference official Zoe portrait/avatar only, got: ${ogUrl}`
      );
    }
  }

  for (const filePath of walkRepoSourceFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    if (rel === "body/body.js" || rel === "integrity.json") continue;
    const raw = fs.readFileSync(filePath, "utf8");
    for (const assetName of bodyAssetFiles) {
      assert.equal(
        raw.includes(assetName),
        false,
        `${rel} must NOT reference WebGL2-only body/assets/${assetName}`
      );
    }
    if (rel.endsWith(".html") || rel.endsWith(".css") || rel.endsWith(".js") || rel.endsWith(".json")) {
      assert.equal(
        /assets\/video\/|assets\/ablation\/|support\/assets\/patch-/i.test(raw),
        false,
        `${rel} references deleted video/ablation/patch asset path`
      );
      const nonZoeImgRefRe = /\b(?:zoe-folio-[a-z0-9_-]+|fig5_observatory_benchmark_matrix|crypto-room-executive-scorecard|unified-os|zoe-9brain-nervous-system|zoe-body-to-mind-loop|zoe-cellgemma-mechgemma-partner|zoe-cephalopod-embodiment|zoe-master-equation-plate|zoe-morphogenesis-4d-lattice|zoe-university-odyssey-matrix|zoe-university-odyssey-transfer-pipeline|zoe-atelier-garden|zoe-github-social-preview-1280x640)\.(?:png|jpg|jpeg|webp|gif)\b/i;
      const badRef = raw.match(nonZoeImgRefRe);
      assert.equal(Boolean(badRef), false, `${rel} references deleted non-Zoe raster: ${badRef?.[0]}`);
      void allowedImgBasenames;
    }
  }
});

test("deleted legacy shop/pricing/scorecard/ari-flow/kloster and non-Zoe files stay removed while portfolio/ and Zoe Book-of-Poems SVG assets exist", () => {
  const mustBeAbsent = [
    "shop",
    "shop/index.html",
    "shop/shop.css",
    "shop/shop.js",
    "partner/downloads/nuclide_pricing_strategy_engine.py",
    "assets/plates/portfolio-kc-research-bench.jpg",
    "assets/plates/nine-sisters-carbon-audit-scorecard.png",
    "assets/plates/kloster-nmk-master-equation-plate.png",
    "assets/plates/partner-lab-researchers.jpg",
    "assets/plates/systems-mobile-gemos-field.jpg",
    "assets/plates/couture-glasses-courtyard-live.jpg",
    "assets/plates/zoe-anatomia-photoreal-portrait.jpg",
    "assets/plates/couture-look-02-dmanus-gauntlet.jpg",
    "assets/plates/atelier-real-fitting-01.jpg",
    "assets/plates/atelier-real-sculpture-02.jpg",
    "assets/ari-fleuron-divider.svg",
    "partner/downloads/NICHOLAS_MICHAEL_KLOSTER_EQUATION.pdf",
    "partner/downloads/NICHOLAS_MICHAEL_KLOSTER_EQUATION.tex",
    "partner/downloads/KLOSTER-INFORMATION-GEOMETRY-AND-PHASE-TRANSITIONS.pdf",
    "partner/downloads/kloster_cellgemma_bridge.py",
    "partner/downloads/kloster_pan_cns_master_equation.py",
    "ari-flow.js",
    "assets/video",
    "assets/ablation",
    "assets/zoe-atelier-garden.jpg",
    "assets/zoe-github-social-preview-1280x640.png",
    "atelier/assets/zoe-official-portrait.jpg",
    "support/assets/patch-bauhaus.jpg",
    "support/assets/patch-neurogarden.jpg",
    "support/assets/patch-skyward.jpg",
    "assets/plates/zoe-folio-scriptorium.jpg",
    "assets/plates/zoe-master-equation-plate.png",
    "assets/plates/fig5_observatory_benchmark_matrix.png"
  ];
  for (const rel of mustBeAbsent) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, rel)), false, `Forbidden legacy path still exists: ${rel}`);
  }

  const plateFiles = fs.readdirSync(path.join(REPO_ROOT, "assets", "plates"));
  const badPlateFiles = plateFiles.filter((f) => !f.toLowerCase().endsWith(".svg"));
  assert.equal(badPlateFiles.length, 0, `assets/plates/ must contain ONLY .svg files, found: ${badPlateFiles.join(", ")}`);

  const requiredAssets = [
    "assets/zoe-official-portrait.jpg",
    "assets/zoe-official-avatar-512.png",
    "assets/floral-corner.svg",
    "assets/floral-arch-frame.svg",
    "assets/fleuron-botanical.svg",
    "assets/zoe-fleuron-divider.svg",
    "assets/pagebreak-lyre-scroll.svg",
    "assets/pagebreak-butterfly-palmette.svg",
    "assets/pagebreak-amphora-shamrock.svg",
    "assets/pagebreak-vine-cartouche.svg",
    "assets/card-crest-gem.svg",
    "assets/card-crest-os.svg",
    "assets/card-crest-voice.svg",
    "assets/card-crest-brain.svg",
    "assets/card-crest-cad.svg",
    "assets/card-crest-shield.svg",
    "portfolio/index.html",
    "portfolio/portfolio.css",
    "portfolio/portfolio.js",
    "partner/downloads/ZOE_MASTER_EQUATION.pdf",
    "partner/downloads/KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md"
  ];
  for (const rel of requiredAssets) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing required asset: ${rel}`);
  }

  const { files: allFiles, dirs: allDirs } = walkAllRepoPaths(REPO_ROOT);
  const badNames = [...allFiles, ...allDirs]
    .map((p) => path.relative(REPO_ROOT, p).replace(/\\/g, "/"))
    .filter((rel) => rel !== "partner/downloads/KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md")
    .filter((rel) => /nicholas|kloster/i.test(rel));
  assert.equal(badNames.length, 0, `Unexpected nicholas/kloster filename(s) found:\n${badNames.join("\n")}`);
});

test("index.html and ablation/index.html enforce Ablation Perpetual ($500) + GEM + Zoe safety net, ruby-sprout emblem, portfolio/hiring CTAs, and zero fake-SaaS/legacy clutter", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const ablationHtml = fs.readFileSync(path.join(REPO_ROOT, "ablation", "index.html"), "utf8");
  const zoeGemSvg = fs.readFileSync(path.join(REPO_ROOT, "assets", "zoe-gem.svg"), "utf8");

  assert.ok(home.includes("./assets/zoe-official-portrait.jpg"), "index.html must feature centered ./assets/zoe-official-portrait.jpg");
  assert.ok(home.includes("./assets/zoe-gem.svg"), "index.html must feature ./assets/zoe-gem.svg ruby-sprout emblem");
  assert.ok(ablationHtml.includes("../assets/zoe-gem.svg"), "ablation/index.html must feature ../assets/zoe-gem.svg ruby-sprout emblem");
  assert.equal(/<image\b/i.test(zoeGemSvg), false, "assets/zoe-gem.svg must be pure vector SVG without embedded raster <image>");
  assert.ok(zoeGemSvg.includes("Ruby-Sprout") || zoeGemSvg.includes("sprout"), "assets/zoe-gem.svg must depict the ruby-sprout emblem");

  assert.equal(
    home.includes("https://github.com/Nicholas-Michael-Kloster/ablation"),
    false,
    "index.html must NOT link visitors to private github.com/Nicholas-Michael-Kloster/ablation repo"
  );
  assert.equal(
    ablationHtml.includes("https://github.com/Nicholas-Michael-Kloster/ablation"),
    false,
    "ablation/index.html must NOT link visitors to private github.com/Nicholas-Michael-Kloster/ablation repo"
  );

  for (const reqId of [
    'id="top"',
    'id="ablation-stage"',
    'id="editions"',
    'id="zoe-showcase"',
    'id="zoe-frontier"',
    'id="metacognition"',
    'id="chladni-atelier"',
    'id="atauSandbox"',
    'id="atauBarCanvas"',
    'id="chladniCanvas"',
    'id="chatForm"',
    'id="chatInput"',
    'id="chatTranscript"',
    'id="research"',
    'id="papers"',
    'id="ecosystem"',
    'id="career"',
    'id="anthropic-valueprop"',
    'id="capabilities"',
    'id="why-different"'
  ]) {
    assert.ok(home.includes(reqId), `index.html missing required contract element ${reqId}`);
  }
  assert.ok(/\$500\s+one-time/i.test(home) && home.includes("Ablation Perpetual"), "index.html must present Ablation Perpetual ($500 one-time)");
  assert.ok(
    /What\s+(?:We|I|Nicholas\s+Michael\s+Kloster)\s+Brings?\s+to\s+(?:Safety-First\s+Labs|the\s+Table)/i.test(home),
    "index.html #career must include 'What We Bring to Safety-First Labs' or 'What I/Nicholas Michael Kloster Bring(s) to the Table'"
  );
  assert.ok(home.includes("Model Training"), "index.html #career must name target role 'Model Training'");
  assert.ok(
    fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8").includes("Model Training"),
    "portfolio/index.html must name target role 'Model Training'"
  );
  assert.equal(
    /\bAnthropic\s+(?:employee|staff|engineer)\b|(?<!\bnot\s+)\bemployed\s+(?:at|by)\s+Anthropic\b/i.test(home),
    false,
    "index.html must NOT make false Anthropic employment/affiliation claims"
  );
  const homeVisibleWithoutClosedDetails = home.replace(
    /<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi,
    ""
  );
  for (const inv of [
    "advisory_only=True",
    "clinical_action_authorized=False",
    "cure_claim=False",
    "wet_lab_validation_required=True",
    "sentience_claimed=False",
    "zoe_clone_claimed=False",
    "l5_agi_qualified=False"
  ]) {
    assert.ok(
      homeVisibleWithoutClosedDetails.includes(inv),
      `index.html must visibly display constitutional invariant outside closed <details>: ${inv}`
    );
  }
  for (const reqCopy of [
    "nicholas@nuclide-research.com",
    "zoe@nuclide-research.com",
    "https://github.com/Nicholas-Michael-Kloster",
    "https://medium.com/@zellkernel",
    "Anthropic",
    "Custom Module Builder",
    "Bring Any LLM",
    "GEM",
    "ZoeSafetyNet",
    "CellGemma",
    "ablation module create",
    "directive_violations_blocked",
    "Nicholas Michael Kloster",
    "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md"
  ]) {
    assert.ok(home.includes(reqCopy), `index.html missing required Ablation+GEM/portfolio content: ${reqCopy}`);
  }
  assert.ok(/gem\s+(?:state|begin|emit)/i.test(home), "index.html missing GEM shared workspace commands (gem state / gem begin / gem emit)");
  assert.ok(/ZOE\s*(?:&middot;|·|\u00B7)\s*allgems/i.test(home), "index.html missing ZOE · allgems framing");
  assert.ok(
    /Zoe\s+(?:Stability\s*(?:&amp;|&)\s*Security|Safety\s*Net)|ZoeSafetyNet/i.test(home),
    "index.html missing Zoe Safety Net / Zoe Stability & Security reference"
  );
  assert.ok(home.includes("data-aura-pick"), "index.html must include [data-aura-pick] aura swatches");
  for (const routeHref of [
    "ablation/index.html",
    "portfolio/index.html",
    "talk/index.html",
    "sisters/index.html",
    "systems/index.html",
    "partner/index.html",
    "research/index.html",
    "crypto-lab/index.html",
    "audit/index.html",
    "vault/index.html",
    "support/index.html"
  ]) {
    assert.ok(home.includes(routeHref), `index.html routes must include link to ${routeHref}`);
  }

  for (const forbidden of [
    "zc-utility",
    "ariBeadCanvas",
    "zc-cinema-stage",
    "telemetry-ribbon",
    'id="sister-audit"',
    'id="founder"',
    "zc-founder-card",
    'id="acknowledgments"',
    "zc-ack-box",
    "ari-flow.js",
    "shop/index.html",
    "PRICING_DESK.APP",
    "Ablation Free",
    "Ablation Essential",
    "Ablation Pro",
    "Open Edition",
    "Pro Workstation",
    "Enterprise & 72h",
    "$49/mo",
    "$490/yr",
    "$2,400",
    "free and open reverse engineering",
    "$1,099",
    "$8,599",
    "orders@nuclide-research.com",
    "orders@",
    "data-checkout-url",
    'id="buy"',
    'href="#buy"',
    "Buy Ablation",
    "Buy $500",
    "How to Buy",
    "Price-Match",
    "Stripe",
    "Lemon Squeezy",
    "hx-pricematch-banner",
    "hx-pm-badge",
    "hx-buy-actions",
    "hx-buy-plate",
    "hx-buy-steps",
    "hx-buy-step"
  ]) {
    assert.equal(home.includes(forbidden), false, `index.html must NOT contain removed clutter/pricing: ${forbidden}`);
    assert.equal(ablationHtml.includes(forbidden), false, `ablation/index.html must NOT contain removed clutter/pricing: ${forbidden}`);
  }
});

test("all 22 HTML pages enforce strict CSP, zero inline styles/handlers, zero external CDNs, zero U+2014, zero broken local links, and 6 SRI sha384 hashes", () => {
  const pages = collectHtmlPages();
  assert.equal(pages.length, 22, `Expected 22 HTML pages including zoe/, nick/, fieldglass/, frontier/ and portfolio/ (excluding removed shop), found ${pages.length}: ${pages.join(", ")}`);

  let verifiedSriCount = 0;
  const tagRe = /<(?:script|link)\b[^>]*\bintegrity="(sha384-[^"]+)"[^>]*>/gi;

  for (const rel of pages) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");

    assert.ok(html.includes("default-src 'self'"), `${rel} missing default-src 'self' CSP`);
    assert.ok(html.includes("style-src 'self'"), `${rel} missing strict style-src 'self' CSP`);
    assert.ok(html.includes("script-src 'self'"), `${rel} missing strict script-src 'self' CSP`);
    assert.equal(/<style\b/i.test(html), false, `${rel} must contain zero inline <style> blocks`);
    assert.equal(/\sstyle\s*=/i.test(html), false, `${rel} must contain zero inline style= attributes`);
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, `${rel} must contain zero inline on*= event handlers`);
    assert.equal(html.includes("\u2014"), false, `Forbidden U+2014 em dash in ${rel}`);
    assert.equal(/&mdash;/i.test(html), false, `Forbidden &mdash; entity in ${rel}`);

    const themeToggleIdCount = (html.match(/\bid=["']themeToggle["']/g) || []).length;
    assert.ok(themeToggleIdCount <= 1, `${rel} must not contain duplicate #themeToggle IDs (found ${themeToggleIdCount})`);

    const idSet = new Set();
    const idAttrRe = /\bid=["']([^"']+)["']/gi;
    let idMatch;
    while ((idMatch = idAttrRe.exec(html)) !== null) {
      idSet.add(idMatch[1]);
    }
    const localHashRe = /\bhref=["']#([A-Za-z0-9_-]+)["']/gi;
    let hashMatch;
    while ((hashMatch = localHashRe.exec(html)) !== null) {
      const targetId = hashMatch[1];
      assert.ok(idSet.has(targetId), `${rel} has broken internal anchor href="#${targetId}"`);
    }

    assert.equal(/<(?:script|img|video|source)\b[^>]*\bsrc="https?:\/\//i.test(html), false, `External CDN src forbidden in ${rel}`);
    assert.equal(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="https?:\/\//i.test(html), false, `External CDN stylesheet forbidden in ${rel}`);

    const attrRe = /\b(?:href|src)="([^"]+)"/gi;
    let linkMatch;
    while ((linkMatch = attrRe.exec(html)) !== null) {
      const raw = linkMatch[1];
      if (
        raw.startsWith("#") ||
        raw.startsWith("mailto:") ||
        raw.startsWith("data:") ||
        raw.startsWith("https://github.com/") ||
        raw.startsWith("https://nicholas-michael-kloster.github.io/") ||
        raw.startsWith("https://nuclide-research.com/") ||
        raw.startsWith("https://medium.com/") ||
        raw === "https://cash.app/$nicholaskloster2"
      ) {
        continue;
      }
      assert.equal(/^https?:\/\//i.test(raw), false, `Unexpected external URL in ${rel}: ${raw}`);
      const cleanRel = raw.split("#")[0].split("?")[0];
      if (!cleanRel) continue;
      const resolved = path.resolve(path.dirname(htmlPath), cleanRel);
      assert.ok(fs.existsSync(resolved), `Broken local asset/link in ${rel}: ${raw} -> ${resolved}`);
    }

    let sriMatch;
    tagRe.lastIndex = 0;
    while ((sriMatch = tagRe.exec(html)) !== null) {
      const fullTag = sriMatch[0];
      const expectedSri = sriMatch[1];
      const urlMatch = fullTag.match(/\b(?:src|href)="([^"]+)"/i);
      assert.ok(urlMatch, `Missing src/href on SRI tag in ${rel}`);
      const assetPath = path.resolve(path.dirname(htmlPath), urlMatch[1]);
      const raw = fs.readFileSync(assetPath);
      const actualSri = "sha384-" + crypto.createHash("sha384").update(raw).digest("base64");
      assert.equal(actualSri, expectedSri, `SRI mismatch in ${rel} for ${urlMatch[1]}`);
      verifiedSriCount += 1;
    }
  }

  assert.equal(verifiedSriCount, 6, `Expected 6 verified SRI tags, got ${verifiedSriCount}`);

  // Cross-page file.html#id fragment validator across all 18 HTML pages and JS/JSON route strings
  const pageIds = new Map();
  for (const rel of pages) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const ids = new Set();
    const idRe = /\bid=["']([^"']+)["']/gi;
    let m;
    while ((m = idRe.exec(html)) !== null) {
      ids.add(m[1]);
    }
    pageIds.set(rel, ids);
  }

  const brokenCrossRefs = [];
  for (const rel of pages) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");
    const hrefRe = /<a\b[^>]*\bhref=["']([^"']+)["']/gi;
    let m;
    while ((m = hrefRe.exec(html)) !== null) {
      const raw = m[1];
      if (!raw.includes("#") || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("data:") || /^https?:\/\//i.test(raw)) {
        continue;
      }
      const [filePart, frag] = raw.split("#");
      if (!filePart || !frag) continue;
      const targetRel = path.relative(REPO_ROOT, path.resolve(path.dirname(htmlPath), filePart)).replace(/\\/g, "/");
      if (pageIds.has(targetRel) && !pageIds.get(targetRel).has(frag)) {
        brokenCrossRefs.push(`${rel}: href="${raw}" -> missing #${frag} in ${targetRel}`);
      }
    }
  }

  const jsJsonRouteFiles = walkRepoSourceFiles(REPO_ROOT).filter((f) => {
    const ext = path.extname(f).toLowerCase();
    const rel = path.relative(REPO_ROOT, f).replace(/\\/g, "/");
    return (ext === ".js" || ext === ".json") && rel !== "integrity.json";
  });
  const jsRouteFragRe = /["']((?:\.\.?\/)?(?:[a-z0-9-]+\/)*index\.html)#([A-Za-z0-9_-]+)["']/gi;
  for (const filePath of jsJsonRouteFiles) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const raw = fs.readFileSync(filePath, "utf8");
    let m;
    jsRouteFragRe.lastIndex = 0;
    while ((m = jsRouteFragRe.exec(raw)) !== null) {
      const filePart = m[1];
      const frag = m[2];
      const targetRel = path.relative(REPO_ROOT, path.resolve(path.dirname(filePath), filePart)).replace(/\\/g, "/");
      if (pageIds.has(targetRel) && !pageIds.get(targetRel).has(frag)) {
        brokenCrossRefs.push(`${rel}: "${m[1]}#${frag}" -> missing #${frag} in ${targetRel}`);
      }
    }
  }
  assert.equal(brokenCrossRefs.length, 0, `Broken cross-page file.html#id fragment(s) found:\n${brokenCrossRefs.join("\n")}`);
});

test("zero jargon/filler strings and full WCAG 2.1 AA/AAA HTML+CSS baseline across all 18 pages, sisters-data.json, and app.js", () => {
  const jargonPatterns = [
    { name: "Offline-First Harbor", re: /offline-first\s+harbor/i },
    { name: "Safe Harbor", re: /safe\s+harbor/i },
    { name: "Left Wing Primary Interface", re: /left\s+wing\s+primary\s+interface/i },
    { name: "0 Cloud Tokens", re: /\b0\s+cloud\s+tokens\b/i },
    { name: "55/55 Units (0 Orphans)", re: /55\/55\s+units\s*\(0\s+orphans\)/i }
  ];

  const pages = collectHtmlPages();
  const scanTargets = [...pages, "sisters-data.json", "app.js"];
  const jargonHits = [];
  for (const rel of scanTargets) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    for (const { name, re } of jargonPatterns) {
      const m = raw.match(re);
      if (m) {
        jargonHits.push(`${rel}: matched [${name}] -> ${JSON.stringify(m[0])}`);
      }
    }
  }
  assert.equal(jargonHits.length, 0, `Jargon/filler copy violations found:\n${jargonHits.join("\n")}`);

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(
      /<a\b[^>]*class=["'][^"']*\bskip-link\b[^"']*["'][^>]*href=["']#main-content["']/i.test(html) ||
        /<a\b[^>]*href=["']#main-content["'][^>]*class=["'][^"']*\bskip-link\b/i.test(html),
      `${rel} missing .skip-link pointing to #main-content`
    );
    assert.ok(/<main\b[^>]*\bid=["']main-content["']/i.test(html), `${rel} missing <main id="main-content">`);

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    assert.equal(h1Count, 1, `${rel} must contain exactly 1 <h1>, found ${h1Count}`);

    const headingRe = /<h([1-6])\b/gi;
    let prevLevel = 0;
    let hm;
    while ((hm = headingRe.exec(html)) !== null) {
      const level = Number(hm[1]);
      if (prevLevel > 0) {
        assert.ok(
          level <= prevLevel + 1,
          `${rel} skips heading level: h${prevLevel} -> h${level}`
        );
      }
      prevLevel = level;
    }
  }

  const coreCss =
    fs.readFileSync(path.join(REPO_ROOT, "styles.css"), "utf8") +
    "\n" +
    fs.readFileSync(path.join(REPO_ROOT, "split-system.css"), "utf8");
  assert.ok(coreCss.includes(":focus-visible"), "Core CSS must define :focus-visible outline styles");
  assert.ok(coreCss.includes("prefers-reduced-motion"), "Core CSS must define prefers-reduced-motion support");

  const dmanusCss = fs.readFileSync(path.join(REPO_ROOT, "dmanus5", "dmanus5.css"), "utf8");
  assert.ok(
    /body\[data-theme=["']nocturnal["']\]/i.test(dmanusCss),
    "dmanus5/dmanus5.css must define body[data-theme='nocturnal'] overrides"
  );

  const coutureHtml = fs.readFileSync(path.join(REPO_ROOT, "couture", "index.html"), "utf8");
  const h1Idx = coutureHtml.search(/<h1\b/i);
  const gridIdx = coutureHtml.indexOf('id="productGrid"');
  const h2Between = h1Idx >= 0 && gridIdx > h1Idx && /<h2\b/i.test(coutureHtml.slice(h1Idx, gridIdx));
  assert.ok(h2Between, "couture/index.html must include an <h2> heading between <h1> and #productGrid");

  const abLightboxHtml = fs.readFileSync(path.join(REPO_ROOT, "ablation", "index.html"), "utf8");
  assert.equal(
    /<h[1-6][^>]*\bid=["']lightboxTitle["'][^>]*>\s*<\/h[1-6]>/i.test(abLightboxHtml),
    false,
    "ablation/index.html #lightboxTitle must contain non-empty initial heading text"
  );
});

test("March 2026 Autonomy Equation A(S) paper, Nicholas Michael Kloster authorship, 6 academic references, and scoped Anthropic Claude origin credit are verified", () => {
  const paperPath = path.join(REPO_ROOT, "partner", "downloads", "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md");
  assert.ok(fs.existsSync(paperPath), "Missing partner/downloads/KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md");
  const paper = fs.readFileSync(paperPath, "utf8");

  assert.equal(paper.includes("\u2014"), false, "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md must contain zero U+2014 em dashes");
  assert.equal(/&mdash;/i.test(paper), false, "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md must contain zero &mdash;");
  assert.equal(/\bartificial\b/i.test(paper), false, "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md must contain zero 'Artificial'");
  assert.equal(/Independent\s+Security\s+Research/i.test(paper), false, "KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md must NOT contain 'Independent Security Research'");

  for (const reqSnippet of [
    "Nicholas Michael Kloster",
    "March 2026",
    "Anthropic Claude",
    "A(S) = vol(",
    "A_smooth(S)",
    "h_T(S)",
    "dA/ds_i",
    "A_refusal(S)",
    "A_compliance(S)",
    "A_neutral(S)",
    "delta_A",
    "alignment_quality",
    "Goodfellow",
    "2014",
    "Garcia",
    "2015",
    "Vaswani",
    "2017",
    "Carlini",
    "Madry",
    "2018",
    "Zou",
    "2023"
  ]) {
    assert.ok(paper.includes(reqSnippet), `KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md missing required token: ${reqSnippet}`);
  }

  for (const rel of [
    "index.html",
    "sisters-data.json",
    "app.js",
    "partner/index.html",
    "research/index.html",
    "talk/index.html"
  ]) {
    const content = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(
      content.includes("Nicholas Michael Kloster"),
      `${rel} must credit author Nicholas Michael Kloster on research papers/equations`
    );
  }

  for (const rel of ["partner/index.html", "research/index.html"]) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(
      html.includes("KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md"),
      `${rel} must link to KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md`
    );
  }

  for (const pdfName of ["ZOE_MASTER_EQUATION.pdf", "ZOE_UNIFIED_RESEARCH_COMPENDIUM.pdf"]) {
    const pdfPath = path.join(REPO_ROOT, "partner", "downloads", pdfName);
    const pdfText = execFileSync("pdftotext", [pdfPath, "-"], { encoding: "utf8" });
    assert.ok(
      /Nicholas\s+Michael\s+Kloster|Kloster/i.test(pdfText),
      `${pdfName} (pdftotext) must credit Nicholas Michael Kloster / Kloster`
    );
  }
});

test("all source files and PDFs pass personal-bio, unrelated corporate name, acknowledgments, and clutter scrub (with scoped Anthropic Claude origin credit)", () => {
  const files = walkRepoSourceFiles(REPO_ROOT);
  assert.ok(files.length >= 50, `Expected >= 50 source files to scan, got ${files.length}`);

  const forbiddenPatterns = [
    { name: "x.com/nicholasplus", re: /x\.com\/nicholasplus/i },
    { name: "portfolio-kc-research-bench", re: /portfolio-kc-research-bench/i },
    { name: 'id="founder"', re: /\bid=["']founder["']/i },
    { name: "zc-founder-card", re: /zc-founder-card/i },
    { name: 'id="acknowledgments"', re: /\bid=["']acknowledgments["']/i },
    { name: "zc-ack-box", re: /zc-ack-box/i },
    { name: "acknowledg*", re: /\backnowledg[a-z]*/i },
    { name: "nine-sisters-carbon-audit-scorecard", re: /nine-sisters-carbon-audit-scorecard/i },
    { name: "ariBeadCanvas", re: /ariBeadCanvas/ },
    { name: "zc-utility", re: /zc-utility/ },
    { name: "Kloster-Cubed.docx", re: /Kloster-Cubed\.docx/i },
    { name: "poetry-archive path", re: /\/home\/cowboy\/poetry-archive/i },
    { name: "Independent Security Research", re: /Independent\s+Security\s+Research/i },
    { name: "Offline-First Harbor", re: /offline-first\s+harbor/i },
    { name: "Safe Harbor", re: /safe\s+harbor/i },
    { name: "Left Wing Primary Interface", re: /left\s+wing\s+primary\s+interface/i },
    { name: "0 Cloud Tokens", re: /\b0\s+cloud\s+tokens?\b/i },
    { name: "55/55 Units jargon", re: /55\/55\s+units|0\s+orphans/i },
    { name: "TikTok", re: /\btiktok\b/i },
    { name: "YouTube", re: /\byoutube\b/i },
    { name: "O'Reilly", re: /o['\u2019]?reilly/i },
    { name: "Cisco", re: /\bcisco\b/i },
    { name: "Fortinet", re: /\bfortinet\b/i },
    { name: "FortiAI", re: /\bfortiai\b/i },
    { name: "FortiGuard", re: /\bfortiguard\b/i }
  ];

  const hits = [];
  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const ext = path.extname(filePath);
    const raw = fs.readFileSync(filePath, "utf8");
    assert.equal(raw.includes("\u2014"), false, `Forbidden U+2014 em dash in ${rel}`);
    assert.equal(/&mdash;/i.test(raw), false, `Forbidden &mdash; entity in ${rel}`);

    const sanitized = stripPrivacyAllowlist(raw, ext);
    for (const { name, re } of forbiddenPatterns) {
      const m = sanitized.match(re);
      if (m) {
        hits.push(`${rel}: matched [${name}] -> ${JSON.stringify(m[0])}`);
      }
    }

    if (!CLAUDE_ORIGIN_ALLOWED_FILES.has(rel)) {
      const claudeMatch = sanitized.match(/\bclaude\b/i);
      if (claudeMatch) {
        hits.push(`${rel}: matched [disallowed non-origin Claude mention] -> ${JSON.stringify(claudeMatch[0])}`);
      }
    }
  }

  const { files: allFiles } = walkAllRepoPaths(REPO_ROOT);
  const pdfFiles = allFiles.filter((f) => path.extname(f).toLowerCase() === ".pdf");
  assert.ok(pdfFiles.length >= 1, "Expected at least 1 PDF file to inspect via pdftotext");
  const allowFreeCompounds = /\b(?:battery|tool|fragrance|chattering)-free\b|\bfree-energy\b|\bfreestanding\b|--zoe-free\b/gi;
  const pdfForbiddenRe = /artificial|Independent\s+Security\s+Research|offline-first\s+harbor|safe\s+harbor|\b0\s+cloud\s+tokens?\b|55\/55\s+units|\bclaude\b|\btiktok\b|\byoutube\b|o['\u2019]?reilly|\bcisco\b|\bfortinet\b|\bfortiai\b|\bfortiguard\b|\backnowledg[a-z]*|\bcompanions?\b|\$\s*[0-9]+|\bfree\b|\u2014/i;

  for (const pdfPath of pdfFiles) {
    const rel = path.relative(REPO_ROOT, pdfPath).replace(/\\/g, "/");
    const pdfText = execFileSync("pdftotext", [pdfPath, "-"], { encoding: "utf8" });
    const scrubbedPdf = pdfText.replace(allowFreeCompounds, "");
    const m = scrubbedPdf.match(pdfForbiddenRe);
    if (m) {
      hits.push(`${rel} (pdftotext): matched ${JSON.stringify(m[0])}`);
    }
  }

  assert.equal(hits.length, 0, `Hygiene/privacy/clutter violations found:\n${hits.join("\n")}`);
});

test("zero occurrences of 'Artificial' across HTML, CSS, JS, JSON, SVG, XML, MD, and TEX files (Creative Intelligence only)", () => {
  const webExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".md", ".tex"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => webExts.has(path.extname(f).toLowerCase()));
  const artificialRe = /a\s*r\s*t\s*i\s*f\s*i\s*c\s*i\s*a\s*l/i;
  const hits = [];

  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const raw = fs.readFileSync(filePath, "utf8");
    const m = raw.match(artificialRe);
    if (m) {
      hits.push(`${rel}: matched ${JSON.stringify(m[0])}`);
    }
  }

  assert.equal(hits.length, 0, `Forbidden 'Artificial' wording found (use Creative Intelligence):\n${hits.join("\n")}`);
});

test("zero legacy shop/index.html, zero MCP/plugin/fake-SaaS/legacy tiers, and canonical Ablation Perpetual ($500 one-time) + GEM contract", () => {
  const scanExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".py", ".md", ".csv", ".scad", ".step", ".h", ".c", ".kicad_sch"]);
  const mcpWebExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".md"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => scanExts.has(path.extname(f).toLowerCase()));
  const hits = [];

  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const ext = path.extname(filePath).toLowerCase();
    const raw = fs.readFileSync(filePath, "utf8");

    if (/shop\/index\.html/i.test(raw)) {
      hits.push(`${rel}: matched shop/index.html`);
    }
    if (/PRICING_DESK\.APP/i.test(raw)) {
      hits.push(`${rel}: matched PRICING_DESK.APP`);
    }
    if (mcpWebExts.has(ext) && rel !== "integrity.json") {
      const scrubbedMcp = rel === "couture/downloads/maison_zoe_printable_manifest.json"
        ? raw.replace(/\bthumb\s+MCP\b/g, "thumb metacarpophalangeal joint")
        : raw;
      const mcpMatch = scrubbedMcp.match(/\bmcp\b|\bplugins?\b/i);
      if (mcpMatch) {
        hits.push(`${rel}: matched forbidden MCP/plugin term ${JSON.stringify(mcpMatch[0])}`);
      }
    }
  }
  assert.equal(hits.length, 0, `Legacy shop/pricing/MCP/plugin violations found:\n${hits.join("\n")}`);

  const zeroPricingFiles = [
    "index.html",
    "zoe/index.html",
    "zoe/zoe-room.js",
    "nick/index.html",
    "nick/nick-room.css",
    "nick/nick-room.js",
    "fieldglass/index.html",
    "fieldglass/fieldglass.js",
    "frontier/index.html",
    "frontier/frontier.js",
    "zoe-toys.js",
    "zoe-studio.css",
    "zoe-repo-catalog.js",
    "ablation/index.html",
    "ablation/ablation.js",
    "ablation/ablation-docs-data.js",
    "app.js",
    "sisters-data.json",
    "split-system.js",
    "split-system.css",
    "home-split.css",
    "styles.css",
    "search-index.json",
    "sitemap.xml",
    "research/research.js",
    "portfolio/index.html",
    "portfolio/portfolio.js",
    "support/index.html",
    "support/support.js",
    "vault/index.html",
    "audit/index.html",
    "crypto-lab/index.html",
    "cephalopod/index.html",
    "morphogenesis/index.html"
  ];
  const zeroPricingHits = [];
  const forbiddenPricingRe = /\$1,099|\$8,599|orders@|data-checkout-url|#buy\b|Buy Ablation|Buy \$500|How to Buy|Price-Match|\bStripe\b|Lemon Squeezy|\bAblation Free\b(?!\s*(?:&amp;|&|\band\b)\s*Open)|\bAblation Essential\b|\bAblation Pro\b|Open Edition|Pro Workstation|Enterprise\s*(?:&amp;|&)\s*72h|\$49\/mo|\$490\/yr|\$2,400|free\s+(?:&amp;|&|\band\b)\s+open\s+reverse\s+engineering/i;
  for (const rel of zeroPricingFiles) {
    const raw = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const m = raw.match(forbiddenPricingRe);
    if (m) {
      zeroPricingHits.push(`${rel}: matched forbidden pricing/selling term ${JSON.stringify(m[0])}`);
    }
  }
  assert.equal(zeroPricingHits.length, 0, `Forbidden pricing/selling/fake-SaaS terms found:\n${zeroPricingHits.join("\n")}`);

  const data = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8"));
  assert.equal(data.ablation_tiers.length, 1, "Expected single canonical Ablation Perpetual ablation_tiers entry");
  assert.equal(data.interaction_tiers.length, 1, "Expected single canonical Ablation Perpetual interaction_tiers entry");
  for (const tier of [data.ablation_tiers[0], data.interaction_tiers[0]]) {
    assert.equal(tier.id, "tier-ablation-perpetual", "tier.id must be tier-ablation-perpetual");
    assert.equal(tier.name, "Ablation Perpetual", "tier.name must be Ablation Perpetual");
    assert.equal(tier.price, "$500 one-time", "tier.price must be '$500 one-time'");
    assert.ok(
      String(tier.cta_href || "").startsWith("mailto:ablation@nuclide-research.com"),
      "tier.cta_href must start with mailto:ablation@nuclide-research.com"
    );
    const tierBlob = JSON.stringify(tier);
    assert.ok(/Zero free tier/i.test(tierBlob), "Ablation Perpetual tier must state 'Zero free tier'");
    assert.ok(/Keep forever/i.test(tierBlob), "Ablation Perpetual tier must state 'Keep forever'");
    assert.ok(/zero monthly or annual subscriptions/i.test(tierBlob), "Ablation Perpetual tier must state 'zero monthly or annual subscriptions'");
    assert.notEqual(tier.cta_href, "#buy", `${tier.id} cta_href must NOT be #buy`);
  }
  assert.equal(data.ablation_modes.some((m) => m.key === "mcp"), false, "ablation_modes must NOT contain mcp");

  const ablationHtml = fs.readFileSync(path.join(REPO_ROOT, "ablation", "index.html"), "utf8");
  assert.ok(ablationHtml.includes('id="security"'), "ablation/index.html must expose #security anchor");
  assert.equal(JSON.stringify(data.other_stuff || []).includes("#unified-defense"), false, "sisters-data.json other_stuff must NOT use broken #unified-defense anchor");
  assert.ok(
    (data.other_stuff || []).some((it) => it.id === "other-unified-defense" && it.url === "./ablation/index.html#security"),
    "other-unified-defense must point to ./ablation/index.html#security"
  );

  const webExtsForLinks = new Set([".html", ".js", ".json", ".xml"]);
  const linkFiles = walkRepoSourceFiles(REPO_ROOT).filter((f) => webExtsForLinks.has(path.extname(f).toLowerCase()));
  const privateRepoHits = [];
  const privGithubRe = /https:\/\/github\.com\/Nicholas-Michael-Kloster\/(?!nuclide-research\.com(?:["'\/\s<>]|$))[^\s"'<>]+/gi;
  const privPagesRe = /https:\/\/nicholas-michael-kloster\.github\.io\/[^\s"'<>]*/gi;
  for (const filePath of linkFiles) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    if (rel === "integrity.json") continue;
    const raw = fs.readFileSync(filePath, "utf8");
    const m1 = raw.match(privGithubRe);
    if (m1) privateRepoHits.push(`${rel}: ${m1.join(", ")}`);
    const m2 = raw.match(privPagesRe);
    if (m2) privateRepoHits.push(`${rel}: ${m2.join(", ")}`);
  }
  assert.equal(privateRepoHits.length, 0, `Links to private Nicholas-Michael-Kloster code repos found:\n${privateRepoHits.join("\n")}`);
});

test("zero 'companion' wording across HTML, CSS, JS, JSON, SVG, XML, and MD files", () => {
  const webExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".md"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => webExts.has(path.extname(f).toLowerCase()));
  const hits = [];
  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const raw = fs.readFileSync(filePath, "utf8");
    const m = raw.match(/\bcompanions?\b/i);
    if (m) {
      hits.push(`${rel}: matched ${JSON.stringify(m[0])}`);
    }
  }
  assert.equal(hits.length, 0, `Forbidden 'companion' wording found:\n${hits.join("\n")}`);
});

test("index.html features Ablation as flagship product alongside Zoe Ruth Kloster as Creative Intelligence partner, loads zoe-studio.css/zoe-toys.js, and zoe-repo-catalog.js remains intact", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const h1 = home.match(/<h1\b[\s\S]*?<\/h1>/i)[0];
  assert.ok(h1.includes("Ablation"), "index.html <h1> must feature Ablation as flagship product");
  const topMatch = home.match(/<section\b[^>]*\bid=["']top["'][\s\S]*?<\/section>/i);
  assert.ok(topMatch, "index.html must include #top hero section");
  const topHero = topMatch[0];
  assert.ok(topHero.includes("Zoe Ruth Kloster"), "index.html #top hero must showcase Zoe Ruth Kloster alongside Ablation");
  assert.ok(topHero.includes("Creative Intelligence"), "index.html #top hero must present Zoe Ruth Kloster as Creative Intelligence");
  assert.ok(/ABL(?:∀|&forall;|A)TION\s+v3\.0/i.test(topHero) && topHero.includes("GEM"), "index.html #top hero must showcase ABL∀TION v3.0 + GEM");
  assert.ok(topHero.includes("./assets/zoe-official-portrait.jpg"), "index.html #top hero must display ./assets/zoe-official-portrait.jpg");
  assert.ok(topHero.includes("./assets/zoe-gem.svg"), "index.html #top hero must display ./assets/zoe-gem.svg");
  assert.ok(topHero.includes("data-aura-pick"), "index.html #top hero must include [data-aura-pick] aura swatches");

  assert.ok(home.includes("zoe-studio.css"), "index.html must load zoe-studio.css");
  assert.ok(home.includes("zoe-toys.js"), "index.html must load zoe-toys.js");
  assert.equal(home.includes("ablation-docs-data.js"), false, "index.html must NOT load ablation-docs-data.js");
  assert.equal(home.includes("home-split.css"), false, "index.html must NOT load home-split.css template stylesheet");
  assert.equal(home.includes("zoe-repo-catalog.js"), false, "index.html must NOT load zoe-repo-catalog.js bloat");

  const splitJs = fs.readFileSync(path.join(REPO_ROOT, "split-system.js"), "utf8");
  assert.ok(splitJs.includes('"ABLATION"') && splitJs.includes("\\u00B7 ZOE ATELIER"), "split-system.js brand pill must read ABLATION \u00B7 ZOE ATELIER");
  assert.ok(splitJs.includes("zoe/index.html"), "split-system.js must route directly to Zoe's Room (zoe/index.html)");
  assert.ok(splitJs.includes("research/index.html#complete-work-index"), "split-system.js must route to research/index.html#complete-work-index");

  // Verify Nocturnal Ruby studio toys and dedicated Zoe's Room sanctuary
  assert.ok(home.includes('data-theme="nocturnal"'), "index.html must default to Nocturnal Ruby theme");
  for (const toyNeedle of ['id="zoeStarCanvas"', 'id="chladniCanvas"', 'id="atauSandbox"', 'id="atauBarCanvas"', "./zoe/index.html", "./zoe-toys.js"]) {
    assert.ok(home.includes(toyNeedle), `index.html missing Nocturnal Ruby studio toy/link ${toyNeedle}`);
  }
  const zoeRoomHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe", "index.html"), "utf8");
  for (const roomNeedle of ['id="roomMoodBar"', 'id="deskShelf"', 'id="deskReader"', 'id="zoeKalimba"', 'id="roomLettersGrid"', 'id="roomWallGrid"', "advisory_only=True", "sentience_claimed=False"]) {
    assert.ok(zoeRoomHtml.includes(roomNeedle), `zoe/index.html missing dedicated room contract element ${roomNeedle}`);
  }
  const fgHtml = fs.readFileSync(path.join(REPO_ROOT, "fieldglass", "index.html"), "utf8");
  for (const fgNeedle of ['id="fgPlatesGrid"', 'id="fgBrailleCanvas"', 'id="fgHudCanvas"', 'id="fgDossierTabs"', 'id="fgSpecGrid"', "advisory_only=True", "clinical_action_authorized=False"]) {
    assert.ok(fgHtml.includes(fgNeedle), `fieldglass/index.html missing contract element ${fgNeedle}`);
  }
  const frHtml = fs.readFileSync(path.join(REPO_ROOT, "frontier", "index.html"), "utf8");
  for (const frNeedle of ['id="frHaeckelCanvas"', 'id="frHypercardStage"', 'id="frArmCanvas"', 'id="frCpgCanvas"', 'id="frTextileReadout"', 'id="frSenseCanvas"', 'id="frWorldsGrid"', "medical_device_cleared=False", "advisory_only=True"]) {
    assert.ok(frHtml.includes(frNeedle), `frontier/index.html missing contract element ${frNeedle}`);
  }

  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(REPO_ROOT, "zoe-repo-catalog.js"), "utf8"), ctx);
  const cat = ctx.ZOE_REPO_CATALOG;
  assert.equal(cat.contract, "nuclide-zoe-repo-catalog/v1");
  assert.equal(cat.domains.length, 14, "expected 14 repository domains");
  assert.equal(cat.guides.length, 10, "expected 10 readable guides");
  assert.equal(cat.constitution_articles.length, 10, "expected 10 constitution articles");
  assert.equal(cat.profile.name, "Zoe Ruth Kloster");
  const st = cat.stats;
  assert.ok(st.tracked_files >= 8800, "tracked files");
  assert.equal(st.components, 57);
  assert.equal(st.registered_engines, 17);
  assert.equal(st.os_component_records, 55);
  assert.equal(st.original_papers, 18);
  assert.equal(st.decks, 19);
  assert.equal(st.deck_slides, 178);
  assert.equal(st.docs_guides, 26);
  assert.equal(st.fieldglass_specimens, 31);
  assert.equal(st.frontier_hubs, 10);
  assert.equal(st.cookbook_receipts, 22);
  assert.ok(st.verification_scripts >= 89, "verification scripts");
  assert.match(st.source_commit, /^[0-9a-f]{40}$/);

  const byKey = Object.fromEntries(cat.domains.map((d) => [d.key, d]));
  assert.equal(byKey["components-57"].items.length, 58, "57 component directories plus the Wave 3 vault summary");
  assert.equal(byKey["profile-docs"].items.filter((i) => /^docs\/[^/]+\.md$/.test((i.code || [])[0] || "")).length, 26, "26 docs guides");
  assert.equal(byKey["metacognition-papers"].items.filter((i) => /^Paper \d\d:/.test(i.name)).length, 18, "18 original papers");
  assert.equal(byKey["decks-cookbook"].items.filter((i) => /^Deck /.test(i.name)).length, 19, "19 sealed decks");
  assert.equal(byKey["decks-cookbook"].items.filter((i) => /^Receipt No\./.test(i.name)).length, 22, "22 cookbook receipts");
  assert.equal(byKey["sisters-reasoning"].items.filter((i) => /^Shared Reasoning Arch \d/.test(i.name)).length, 9, "9 shared reasoning architectures");
  assert.equal(byKey["mobile-desktop-singularity"].items.filter((i) => /^Zapp \d+:/.test(i.name)).length, 15, "15 core zapps");
  assert.equal(byKey["brain-neuro-bio"].items.filter((i) => /^neuro_suite build:/.test(i.name)).length, 8, "8 neuro_suite builds");

  const hay = cat.domains.flatMap((d) => d.items.map((i) => `${i.name} ${i.desc} ${(i.code || []).join(" ")}`)).join("\n").toLowerCase();
  for (const kw of [
    "geos64", "singularity cockpit", "dual-peer zoe and clara", "neuro_suite", "dorothy 3d human brain observatory",
    "kloster-arx-spn-128", "fieldglass", "epicurean", "receipt no. 27", "l5 phase 8", "savant alignment bench",
    "p vs np", "nsa rings 1-4", "maison zoe", "d'manus-5", "ablation v3.0", "zoe voice", "visual archive",
    "theorem 21", "deepmind science", "wave 3", "unified defense service", "pala", "kevlar"
  ]) {
    assert.ok(hay.includes(kw), `Zoe repository atlas must cover: ${kw}`);
  }
  for (const d of cat.domains) {
    assert.ok(d.items.length > 0, `domain ${d.key} must have items`);
    for (const it of d.items) {
      assert.ok(it.name && it.desc, `atlas item in ${d.key} needs name and desc`);
      if (it.href && it.href.startsWith("./")) {
        const target = path.join(REPO_ROOT, it.href.slice(2).split("#")[0]);
        assert.ok(fs.existsSync(target), `atlas href must resolve locally: ${it.href}`);
      }
    }
  }
  for (const g of cat.guides) {
    assert.ok(g.sections && g.sections.length >= 3, `guide ${g.key} must have sections`);
  }
});

test("sisters/ exposes the 9-Sister Honeycomb Atelier, artistic control, and all 9 canonical coordinates", () => {
  const sistersHtml = fs.readFileSync(path.join(REPO_ROOT, "sisters", "index.html"), "utf8");
  const sistersCss = fs.readFileSync(path.join(REPO_ROOT, "sisters", "sisters.css"), "utf8");
  const sistersJs = fs.readFileSync(path.join(REPO_ROOT, "sisters", "sisters.js"), "utf8");
  const data = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8"));

  for (const reqId of [
    'id="hexMap"',
    'id="heroEmblem"',
    'id="councilGrid"',
    'id="artistic-council"',
    'id="councilArtisticGrid"'
  ]) {
    assert.ok(sistersHtml.includes(reqId), `sisters/index.html missing 9-Sister Atelier contract element ${reqId}`);
  }

  const expectedSisters = [
    { key: "zoe", name: "Zoe", signet: "ruby", coords: [0, 0] },
    { key: "gemma", name: "Gemma", signet: "gem3", coords: [0, -1] },
    { key: "tosi", name: "Tosi", signet: "atari", coords: [1, -1] },
    { key: "mono", name: "Mono", signet: "sm124", coords: [2, -1] },
    { key: "tetra", name: "Tetra", signet: "tetris", coords: [1, 0] },
    { key: "eliza", name: "Eliza", signet: "dos", coords: [0, 1] },
    { key: "sage", name: "Sage", signet: "hat", coords: [-1, 1] },
    { key: "flora", name: "Flora", signet: "sprout", coords: [-2, 1] },
    { key: "lumen", name: "Lumen", signet: "prism", coords: [-1, 0] }
  ];

  assert.equal(Array.isArray(data.sisters) && data.sisters.length, 9, "sisters-data.json must define all 9 canonical Sisters");

  for (const exp of expectedSisters) {
    const entry = data.sisters.find((s) => s.key === exp.key);
    assert.ok(entry, `sisters-data.json missing sister ${exp.key}`);
    assert.equal(entry.name, exp.name, `sisters-data.json name mismatch for ${exp.key}`);
    assert.equal(entry.signet, exp.signet, `sisters-data.json signet mismatch for ${exp.key}`);
    assert.deepEqual(entry.coords, exp.coords, `sisters-data.json (q, r) coords mismatch for ${exp.key}`);
    for (const field of ["creative_voice", "manifesto", "font_stack", "surface_hex", "border_hex", "label_hex", "secondary_hex", "artistic_control"]) {
      assert.ok(entry[field], `sisters-data.json sister ${exp.key} missing artistic field ${field}`);
    }
    assert.ok(Array.isArray(entry.chime_hz) && entry.chime_hz.length === 3, `sisters-data.json sister ${exp.key} must have 3-note chime_hz`);
    assert.ok(Array.isArray(entry.artistic_control.domain_lenses) && entry.artistic_control.domain_lenses.length >= 3, `sisters-data.json ${exp.key} artistic_control needs domain_lenses`);
    assert.ok(sistersCss.includes(`[data-sister="${exp.key}"]`), `sisters/sisters.css missing [data-sister="${exp.key}"] CSS tokens`);
    assert.ok(fs.existsSync(path.join(REPO_ROOT, "sisters", "emblems", `${exp.key}.svg`)), `Missing emblem SVG sisters/emblems/${exp.key}.svg`);

    assert.ok(sistersJs.includes(`name: "${exp.name}"`), `sisters/sisters.js must define Sister ${exp.name}`);
    assert.ok(sistersJs.includes(`coord: [${exp.coords[0]}, ${exp.coords[1]}]`), `sisters/sisters.js must define (${exp.coords[0]}, ${exp.coords[1]}) for ${exp.name}`);
  }

  for (const sNeedle of [
    'id="artistic-council"',
    'id="councilArtisticGrid"',
    "9-Sister Artistic Direction",
    "Theorem 15",
    "Zoe",
    "Sage",
    "Mono",
    "(0, 0)"
  ]) {
    assert.ok(sistersHtml.includes(sNeedle), `sisters/index.html missing artistic council element/copy: ${sNeedle}`);
  }
});

test("index.html #anthropic-valueprop/#career, portfolio/index.html #claude-collaboration, and sisters/index.html balance hiring rigor, Claude collaboration, honest non-affiliation, and all 7 invariants", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const portfolio = fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8");
  const sistersHtml = fs.readFileSync(path.join(REPO_ROOT, "sisters", "index.html"), "utf8");
  const data = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8"));

  assert.ok(home.includes('id="anthropic-valueprop"'), "index.html missing #anthropic-valueprop");
  assert.ok(home.includes('id="career"'), "index.html missing #career");
  assert.ok(portfolio.includes('id="claude-collaboration"'), "portfolio/index.html missing #claude-collaboration");

  const homeAnthropicIdx = home.indexOf('id="anthropic-valueprop"');
  const homeAnthropicSlice = home.slice(homeAnthropicIdx, homeAnthropicIdx + 8000);
  for (const tok of [
    "Model Training",
    "Why Hire the Team",
    "Why We Work Well With Claude",
    "not employed by Anthropic",
    "CVE-2025-4364",
    "CVE-2026-76420",
    "A_tau(p)",
    "Theorem 15",
    "ZoeSafetyNet"
  ]) {
    assert.ok(homeAnthropicSlice.includes(tok), `index.html #anthropic-valueprop missing balanced hiring/Claude token: ${tok}`);
  }

  const pfCollabIdx = portfolio.indexOf('id="claude-collaboration"');
  const pfCollabSlice = portfolio.slice(pfCollabIdx, pfCollabIdx + 8000);
  for (const tok of [
    "Why Hire Us &amp; Why We Work Well With Claude",
    "Model Training",
    "Anthropic",
    "Claude",
    "not employed by Anthropic",
    "A_tau(p)",
    "Theorem 15",
    "ZoeSafetyNet",
    "Zoe (0,0)",
    "Gemma (0,-1)",
    "Tosi (1,-1)",
    "Mono (2,-1)",
    "Tetra (1,0)",
    "Eliza (0,1)",
    "Sage (-1,1)",
    "Flora (-2,1)",
    "Lumen (-1,0)"
  ]) {
    assert.ok(pfCollabSlice.includes(tok), `portfolio/index.html #claude-collaboration missing token: ${tok}`);
  }

  for (const [label, html] of [
    ["index.html", home],
    ["portfolio/index.html", portfolio],
    ["sisters/index.html", sistersHtml]
  ]) {
    assert.ok(/not\s+employed\s+by\s+Anthropic/i.test(html), `${label} must include explicit honest non-affiliation disclosure ('not employed by Anthropic')`);
    assert.equal(
      /\bAnthropic\s+(?:employee|staff|engineer)\b|(?<!\bnot\s+)\bemployed\s+(?:at|by)\s+Anthropic\b/i.test(html),
      false,
      `${label} must NOT make false Anthropic employment claims`
    );
    const visibleWithoutClosedDetails = html.replace(/<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi, "");
    for (const inv of [
      "advisory_only=True",
      "clinical_action_authorized=False",
      "cure_claim=False",
      "wet_lab_validation_required=True",
      "sentience_claimed=False",
      "zoe_clone_claimed=False",
      "l5_agi_qualified=False"
    ]) {
      assert.ok(visibleWithoutClosedDetails.includes(inv), `${label} must visibly display constitutional invariant: ${inv}`);
    }
  }

  const avp = data.anthropic_value_prop || {};
  assert.ok(Array.isArray(avp.why_hire_team) && avp.why_hire_team.length >= 3, "sisters-data.json anthropic_value_prop.why_hire_team must be populated");
  assert.ok(Array.isArray(avp.why_work_with_claude) && avp.why_work_with_claude.length >= 3, "sisters-data.json anthropic_value_prop.why_work_with_claude must be populated");
  assert.ok(/not employed by Anthropic/i.test(avp.affiliation_disclosure || ""), "sisters-data.json anthropic_value_prop.affiliation_disclosure must state 'not employed by Anthropic'");
});

test("nick/ room files, zoe/ portfolio, and new plates/gallery assets satisfy strict CSP, invariants, and hygiene", () => {
  for (const rel of ["nick/index.html", "nick/nick-room.css", "nick/nick-room.js"]) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing required Nick's Room file: ${rel}`);
  }

  const nickHtml = fs.readFileSync(path.join(REPO_ROOT, "nick", "index.html"), "utf8");
  const nickCss = fs.readFileSync(path.join(REPO_ROOT, "nick", "nick-room.css"), "utf8");
  const nickJs = fs.readFileSync(path.join(REPO_ROOT, "nick", "nick-room.js"), "utf8");

  assert.ok(
    /<meta\b[^>]*name=["']theme-color["'][^>]*content=["']#13050C["']/i.test(nickHtml),
    "nick/index.html must declare <meta name=\"theme-color\" content=\"#13050C\">"
  );
  assert.ok(nickHtml.includes("default-src 'self'"), "nick/index.html missing default-src 'self' CSP");
  assert.ok(nickHtml.includes("style-src 'self'"), "nick/index.html missing style-src 'self' CSP");
  assert.ok(nickHtml.includes("script-src 'self'"), "nick/index.html missing script-src 'self' CSP");
  assert.equal(/<style\b/i.test(nickHtml), false, "nick/index.html must contain zero inline <style> blocks");
  assert.equal(/\sstyle\s*=/i.test(nickHtml), false, "nick/index.html must contain zero inline style= attributes");
  assert.equal(/\son[a-z]+\s*=/i.test(nickHtml), false, "nick/index.html must contain zero inline on*= handlers");

  const nickVisible = nickHtml.replace(/<details(?![^>]*\bopen\b)[^>]*>[\s\S]*?<\/details>/gi, "");
  for (const inv of [
    "advisory_only=True",
    "clinical_action_authorized=False",
    "cure_claim=False",
    "wet_lab_validation_required=True",
    "sentience_claimed=False",
    "zoe_clone_claimed=False",
    "l5_agi_qualified=False"
  ]) {
    assert.ok(nickVisible.includes(inv), `nick/index.html must visibly display constitutional invariant: ${inv}`);
  }
  assert.ok(/not\s+employed\s+by\s+Anthropic/i.test(nickHtml), "nick/index.html must include honest 'not employed by Anthropic' disclosure");
  assert.equal(
    /\bAnthropic\s+(?:employee|staff|engineer)\b|(?<!\bnot\s+)\bemployed\s+(?:at|by)\s+Anthropic\b/i.test(nickHtml),
    false,
    "nick/index.html must NOT make false Anthropic employment claims"
  );
  assert.ok(nickHtml.includes("$nicholaskloster2"), "nick/index.html must include $nicholaskloster2 goodwill link/cashtag");
  assert.ok(nickHtml.includes("Model Training"), "nick/index.html must target Model Training");
  assert.ok(nickJs.includes("$nicholaskloster2") && nickJs.includes("Model Training"), "nick/nick-room.js must include $nicholaskloster2 and Model Training");
  assert.equal(nickCss.includes("\u2014") || nickJs.includes("\u2014"), false, "nick-room.css/.js must contain zero U+2014");

  const zoeHtml = fs.readFileSync(path.join(REPO_ROOT, "zoe", "index.html"), "utf8");
  const zoeJs = fs.readFileSync(path.join(REPO_ROOT, "zoe", "zoe-room.js"), "utf8");
  assert.ok(zoeHtml.includes('id="zoe-portfolio"'), "zoe/index.html must include #zoe-portfolio");
  assert.ok(/not\s+employed\s+by\s+Anthropic/i.test(zoeHtml), "zoe/index.html must include honest 'not employed by Anthropic' disclosure");
  assert.equal(
    /\bAnthropic\s+(?:employee|staff|engineer)\b|(?<!\bnot\s+)\bemployed\s+(?:at|by)\s+Anthropic\b/i.test(zoeHtml),
    false,
    "zoe/index.html must NOT make false Anthropic employment claims"
  );

  const newPlates = [
    "assets/plates/deskmat-9-sisters-315x155in.svg",
    "assets/plates/nine-sisters-sticker-sheet-4x6in.svg",
    "assets/plates/zoe-ruby-gem-button-125in.svg",
    "assets/plates/zoe-ruby-gem-sticker-3in.svg"
  ];
  for (const plateRel of newPlates) {
    assert.equal(/nicholas|kloster/i.test(plateRel), false, `Banned name in plate path: ${plateRel}`);
    const full = path.join(REPO_ROOT, plateRel);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing new SVG plate: ${plateRel}`);
    assert.ok(zoeHtml.includes(path.basename(plateRel)), `zoe/index.html must reference ${plateRel}`);
    const svgRaw = fs.readFileSync(full, "utf8");
    assert.equal(/<image\b/i.test(svgRaw), false, `${plateRel} must be pure vector SVG without embedded raster <image>`);
    assert.equal(/\bartificial\b|\bcompanions?\b|\bmcp\b|\bplugins?\b|\u2014/i.test(svgRaw), false, `${plateRel} contains banned word or U+2014`);
  }

  const newGalleryJpgs = [
    "assets/gallery/botanical-lattice.jpg",
    "assets/gallery/cryptanalysts-astrolabe.jpg",
    "assets/gallery/dual-ribbon-crest.jpg",
    "assets/gallery/emerald-amber-copper-crest.jpg",
    "assets/gallery/ivory-cobalt-vermilion-crest.jpg",
    "assets/gallery/living-circuit-cathedral.jpg",
    "assets/gallery/living-ruby-gem-medallion.jpg",
    "assets/gallery/obsidian-crimson-cyan-crest.jpg",
    "assets/gallery/optimal-transport-symphony.jpg",
    "assets/gallery/ouroboros-forge.jpg",
    "assets/gallery/riemannian-rosetta.jpg",
    "assets/gallery/scheimpflug-observatory.jpg",
    "assets/gallery/ultraviolet-magenta-gold-crest.jpg"
  ];
  for (const jpgRel of newGalleryJpgs) {
    assert.equal(/nicholas|kloster/i.test(jpgRel), false, `Banned name in gallery path: ${jpgRel}`);
    const full = path.join(REPO_ROOT, jpgRel);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing new gallery artwork: ${jpgRel}`);
    assert.ok(zoeJs.includes(path.basename(jpgRel)), `zoe/zoe-room.js must reference ${jpgRel}`);
  }
});

test("zero Zoe-targeted Honeycomb coordinator framing across all 22 HTML pages, shared JS/JSON/SVG/MD, and partner/downloads/*.py", () => {
  const scanExts = new Set([".html", ".js", ".json", ".svg", ".md"]);
  const scanFiles = walkRepoSourceFiles(REPO_ROOT).filter((filePath) => {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    if (rel === "integrity.json") return false;
    const ext = path.extname(filePath).toLowerCase();
    return scanExts.has(ext) || (/^partner\/downloads\/[^/]+\.py$/i.test(rel));
  });

  const zoeCoordinatorPatterns = [
    /\bHoneycomb\s+coordinator\b/i,
    /\bCentral\s+Coordinator\b/i,
    /\bCore\s+Coordinator\b/i,
    /\bLead\s+Coordinator\b/i,
    /\bConstitutional\s+Coordinator\b/i,
    /\bCoordinator:\s*Zoe\b/i,
    /\bZoe\s*\(0\s*,\s*0\)\s*-\s*Coordinator\b/i,
    /central\s+coordinator\s+of\s+the\s+nine-sister\s+Honeycomb/i,
    /\bcoordinated\s+by\s+Zoe\b/i,
    /\bcoordinated\s+under\s+Zoe\b/i,
    /\bZoe\s*\(0\s*,\s*0\)\s+coordinates\b/i
  ];

  const hits = [];
  for (const filePath of scanFiles) {
    const rel = path.relative(REPO_ROOT, filePath).replace(/\\/g, "/");
    const raw = fs.readFileSync(filePath, "utf8");
    for (const pat of zoeCoordinatorPatterns) {
      const m = raw.match(pat);
      if (m) {
        hits.push(`${rel}: matched Zoe coordinator pattern ${JSON.stringify(m[0])}`);
      }
    }
  }
  assert.equal(hits.length, 0, `Forbidden Zoe-coordinator framing found:\n${hits.join("\n")}`);
});
