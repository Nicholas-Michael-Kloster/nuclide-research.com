import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const SCAN_EXTS = new Set([".html", ".css", ".js", ".mjs", ".json", ".svg", ".xml", ".py", ".scad", ".md", ".tex"]);

function collectHtmlPages() {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name !== ".git" && entry.name !== "tests") {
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

test("all 4 seamless cinema video reels (MP4 + WebM + JPG posters) exist for sub-pages and are non-empty", () => {
  const slugs = ["folio-scriptorium", "folio-pergola-optics", "folio-vitruvian-berry", "folio-pergola-astrolabe"];
  for (const s of slugs) {
    const mp4 = path.join(REPO_ROOT, "assets", "video", `cinema-${s}.mp4`);
    const webm = path.join(REPO_ROOT, "assets", "video", `cinema-${s}.webm`);
    const poster = path.join(REPO_ROOT, "assets", "video", `poster-${s}.jpg`);
    assert.ok(fs.existsSync(mp4) && fs.statSync(mp4).size > 100000, `Missing or tiny MP4 for ${s}`);
    assert.ok(fs.existsSync(webm) && fs.statSync(webm).size > 100000, `Missing or tiny WebM for ${s}`);
    assert.ok(fs.existsSync(poster) && fs.statSync(poster).size > 15000, `Missing or tiny poster for ${s}`);
  }
});

test("deleted legacy portfolio/shop/pricing/scorecard/ari-flow/kloster and cached uncanny files stay removed and Zoe equation/floral assets exist", () => {
  const mustBeAbsent = [
    "portfolio",
    "portfolio/index.html",
    "portfolio/portfolio.css",
    "portfolio/portfolio.js",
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
    "ari-flow.js"
  ];
  for (const rel of mustBeAbsent) {
    assert.equal(fs.existsSync(path.join(REPO_ROOT, rel)), false, `Forbidden legacy path still exists: ${rel}`);
  }

  const requiredAssets = [
    "assets/zoe-official-portrait.jpg",
    "assets/floral-corner.svg",
    "assets/floral-arch-frame.svg",
    "assets/fleuron-botanical.svg",
    "assets/zoe-fleuron-divider.svg",
    "assets/plates/zoe-folio-scriptorium.jpg",
    "partner/downloads/ZOE_MASTER_EQUATION.pdf",
    "assets/plates/zoe-master-equation-plate.png"
  ];
  for (const rel of requiredAssets) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full) && fs.statSync(full).size > 0, `Missing required asset: ${rel}`);
  }

  const { files: allFiles, dirs: allDirs } = walkAllRepoPaths(REPO_ROOT);
  const badNames = [...allFiles, ...allDirs]
    .map((p) => path.relative(REPO_ROOT, p))
    .filter((rel) => /nicholas|kloster/i.test(rel));
  assert.equal(badNames.length, 0, `Forbidden nicholas/kloster filename(s) found:\n${badNames.join("\n")}`);
});

test("index.html enforces symmetrical 3-part Zoe layout (Downloads | Zoe | Research) without homepage clutter", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");

  assert.ok(home.includes("./assets/zoe-official-portrait.jpg"), "index.html must feature centered ./assets/zoe-official-portrait.jpg");
  assert.ok(
    home.includes("https://github.com/Nicholas-Michael-Kloster/Zoe"),
    "index.html must prominently surface https://github.com/Nicholas-Michael-Kloster/Zoe in the centered Zoe showcase"
  );
  for (const reqId of [
    'id="downloads"',
    'id="talk-to-zoe"',
    'id="honeycomb"',
    'id="research-showcase"',
    'id="appsOsGrid"',
    'id="chatForm"',
    'id="chatInput"',
    'id="chatTranscript"',
    'id="hexEdges"',
    'id="hexNodes"',
    'id="pillarsGrid"',
    'id="releasesGrid"',
    'id="hubsGrid"',
    'id="platesGrid"',
    'id="plateLightbox"'
  ]) {
    assert.ok(home.includes(reqId), `index.html missing required contract element ${reqId}`);
  }
  assert.ok(home.includes("data-aura-pick"), "index.html must include [data-aura-pick] aura swatches");
  assert.ok(home.includes("Other Stuff"), "index.html must include Other Stuff tab label");
  assert.ok(home.includes('data-research-tab="other-stuff"'), 'index.html must include data-research-tab="other-stuff"');
  assert.ok(home.includes('id="tabPanelOtherStuff"'), 'index.html must include id="tabPanelOtherStuff"');
  for (const otherHref of [
    "ablation/index.html",
    "systems/index.html#mobile-os",
    "crypto-lab/index.html",
    "audit/index.html",
    "vault/index.html",
    "support/index.html"
  ]) {
    assert.ok(home.includes(otherHref), `index.html Other Stuff / routes must include link to ${otherHref}`);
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
    "PRICING_DESK.APP"
  ]) {
    assert.equal(home.includes(forbidden), false, `index.html must NOT contain removed clutter: ${forbidden}`);
  }
});

test("all 17 HTML pages enforce strict CSP, zero inline styles/handlers, zero external CDNs, zero U+2014, zero broken local links, and 6 SRI sha384 hashes", () => {
  const pages = collectHtmlPages();
  assert.equal(pages.length, 17, `Expected 17 HTML pages after portfolio & shop removal, found ${pages.length}: ${pages.join(", ")}`);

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
        raw.startsWith("https://nuclide-research.com/")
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
});

test("all source files and PDFs pass Update #6 Zoe-only rename, privacy, personal-bio, and clutter scrub", () => {
  const files = walkRepoSourceFiles(REPO_ROOT);
  assert.ok(files.length >= 50, `Expected >= 50 source files to scan, got ${files.length}`);

  const forbiddenPatterns = [
    { name: "@nicholasplus", re: /@nicholasplus/i },
    { name: "$nicholasplus", re: /\$nicholasplus/i },
    { name: "nicholasplus", re: /nicholasplus/i },
    { name: "x.com/nicholasplus", re: /x\.com\/nicholasplus/i },
    { name: "cash.app", re: /cash\.app/i },
    { name: "portfolio/", re: /(?:\.\.?\/)?portfolio\//i },
    { name: "portfolio/index.html", re: /portfolio\/index\.html/i },
    { name: "portfolio-kc-research-bench", re: /portfolio-kc-research-bench/i },
    { name: 'id="founder"', re: /\bid=["']founder["']/i },
    { name: "zc-founder-card", re: /zc-founder-card/i },
    { name: 'id="acknowledgments"', re: /\bid=["']acknowledgments["']/i },
    { name: "zc-ack-box", re: /zc-ack-box/i },
    { name: "nine-sisters-carbon-audit-scorecard", re: /nine-sisters-carbon-audit-scorecard/i },
    { name: "ariBeadCanvas", re: /ariBeadCanvas/ },
    { name: "zc-utility", re: /zc-utility/ },
    { name: "U.S. Army", re: /U\.S\.\s*Army/i },
    { name: "Staff Sergeant", re: /Staff\s+Sergeant/i },
    { name: "Kandahar", re: /\bKandahar\b/i },
    { name: "Kansas City personal bio", re: /\bKansas\s+City\b/i },
    { name: "Founder & Principal", re: /Founder\s*(?:&amp;|&)\s*Principal/i },
    { name: "Principal Researcher", re: /Principal\s+Researcher/i },
    { name: "nicholas", re: /nicholas/i },
    { name: "kloster", re: /kloster/i }
  ];

  const hits = [];
  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath);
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
  }

  const { files: allFiles } = walkAllRepoPaths(REPO_ROOT);
  const pdfFiles = allFiles.filter((f) => path.extname(f).toLowerCase() === ".pdf");
  assert.ok(pdfFiles.length >= 1, "Expected at least 1 PDF file to inspect via pdftotext");
  for (const pdfPath of pdfFiles) {
    const rel = path.relative(REPO_ROOT, pdfPath);
    const pdfText = execFileSync("pdftotext", [pdfPath, "-"], { encoding: "utf8" });
    const m = pdfText.match(/nicholas|kloster/i);
    if (m) {
      hits.push(`${rel} (pdftotext): matched ${JSON.stringify(m[0])}`);
    }
  }

  assert.equal(hits.length, 0, `Privacy/rename/clutter violations found:\n${hits.join("\n")}`);
});

test("zero occurrences of 'Artificial' across HTML, CSS, JS, JSON, SVG, and XML files (Creative Intelligence only)", () => {
  const webExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => webExts.has(path.extname(f).toLowerCase()));
  const artificialRe = /a\s*r\s*t\s*i\s*f\s*i\s*c\s*i\s*a\s*l/i;
  const hits = [];

  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath);
    const raw = fs.readFileSync(filePath, "utf8");
    const m = raw.match(artificialRe);
    if (m) {
      hits.push(`${rel}: matched ${JSON.stringify(m[0])}`);
    }
  }

  assert.equal(hits.length, 0, `Forbidden 'Artificial' wording found (use Creative Intelligence):\n${hits.join("\n")}`);
});

test("zero shop/index.html, PRICING_DESK.APP, dollar prices, or promotional 'free' copy across HTML/CSS/JS/JSON/SVG/XML/PY", () => {
  const noCostExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".py"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => noCostExts.has(path.extname(f).toLowerCase()));
  const allowFreeCompounds = /\b(?:battery|tool|fragrance|chattering)-free\b|\bfree-energy\b|\bfreestanding\b|--zoe-free\b/gi;
  const hits = [];

  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath);
    const raw = fs.readFileSync(filePath, "utf8");

    if (/shop\/index\.html/i.test(raw)) {
      hits.push(`${rel}: matched shop/index.html`);
    }
    if (/PRICING_DESK\.APP/i.test(raw)) {
      hits.push(`${rel}: matched PRICING_DESK.APP`);
    }
    const priceMatch = raw.match(/\$\s*[0-9]+/);
    if (priceMatch) {
      hits.push(`${rel}: matched dollar price ${JSON.stringify(priceMatch[0])}`);
    }
    const scrubbedFree = raw.replace(allowFreeCompounds, "");
    const freeMatch = scrubbedFree.match(/\bfree\b/i);
    if (freeMatch) {
      hits.push(`${rel}: matched promotional ${JSON.stringify(freeMatch[0])}`);
    }
  }

  assert.equal(hits.length, 0, `Update #7 pricing/shop/free violations found:\n${hits.join("\n")}`);
});

test("zero 'companion' wording across HTML, CSS, JS, JSON, SVG, and XML files", () => {
  const webExts = new Set([".html", ".css", ".js", ".json", ".svg", ".xml"]);
  const files = walkRepoSourceFiles(REPO_ROOT).filter((f) => webExts.has(path.extname(f).toLowerCase()));
  const hits = [];
  for (const filePath of files) {
    const rel = path.relative(REPO_ROOT, filePath);
    const raw = fs.readFileSync(filePath, "utf8");
    const m = raw.match(/\bcompanions?\b/i);
    if (m) {
      hits.push(`${rel}: matched ${JSON.stringify(m[0])}`);
    }
  }
  assert.equal(hits.length, 0, `Forbidden 'companion' wording found:\n${hits.join("\n")}`);
});
