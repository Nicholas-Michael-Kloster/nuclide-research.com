import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const FORBIDDEN_RE = /(\$\s*\d|\bUSD\b|github\.com\/sponsors|SPONSORS_URL|\bsponsors?\b|\bstripe\b|\bcheckout\b|cartDrawer|NuClideCart|buy-dmanus5|\bpatronage\b|\bdonate\b|\bdonation\b|Woven Patch|\bpatches\b|\bsold\b|\bpaywalls?\b|No Price|\bmoney\b|\bmonetary\b|unit_price_cents|Pricing Tiers|Commercial licensing|COMMERCIAL DUAL-LICENSING)/i;

function collectSiteSourceFiles() {
  const files = [
    "index.html",
    "app.js",
    "chrome.js",
    "split-system.js",
    "sisters-data.json",
    "search-index.json",
    "sitemap.xml",
    "robots.txt",
    "styles.css"
  ];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith(".") || entry.name === "tests" || entry.name === "assets") {
      continue;
    }
    const subDir = path.join(REPO_ROOT, entry.name);
    for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
      if (sub.isFile() && /\.(html|js|css|json)$/i.test(sub.name)) {
        files.push(path.join(entry.name, sub.name));
      }
    }
  }
  return files;
}

test("entire 17-page website, data manifests, and UI controllers contain zero monetary, cart, sponsor, or price mentions", () => {
  const files = collectSiteSourceFiles();
  assert.ok(files.length >= 40, `Expected >= 40 core site source files, got ${files.length}`);
  for (const rel of files) {
    const txt = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    const m = txt.match(FORBIDDEN_RE);
    assert.equal(m, null, `Forbidden commercial/monetary token "${m ? m[0] : ""}" found in ${rel}`);
  }
});

test("all Subresource Integrity (SRI) sha384 attributes match local asset bytes exactly", () => {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && fs.existsSync(path.join(REPO_ROOT, entry.name, "index.html"))) {
      pages.push(path.join(entry.name, "index.html"));
    }
  }
  let verifiedSriCount = 0;
  const tagRe = /<(?:script|link)\b[^>]*\bintegrity="(sha384-[^"]+)"[^>]*>/gi;
  for (const rel of pages) {
    const htmlPath = path.join(REPO_ROOT, rel);
    const html = fs.readFileSync(htmlPath, "utf8");
    let m;
    while ((m = tagRe.exec(html)) !== null) {
      const fullTag = m[0];
      const expectedSri = m[1];
      const urlMatch = fullTag.match(/\b(?:src|href)="([^"]+)"/i);
      assert.ok(urlMatch, `Missing src/href on SRI tag in ${rel}: ${fullTag}`);
      const assetPath = path.resolve(path.dirname(htmlPath), urlMatch[1]);
      const raw = fs.readFileSync(assetPath);
      const actualSri = "sha384-" + crypto.createHash("sha384").update(raw).digest("base64");
      assert.equal(actualSri, expectedSri, `SRI mismatch in ${rel} for ${urlMatch[1]}`);
      verifiedSriCount += 1;
    }
  }
  assert.equal(verifiedSriCount, 6, `Expected 6 verified SRI tags across audit/crypto-lab/vault, got ${verifiedSriCount}`);
});

test("sitemap.xml, search-index.json, and all 5 ISO 128 / IEEE 315 CAD blueprint SVGs are well-formed and complete", () => {
  const sitemap = fs.readFileSync(path.join(REPO_ROOT, "sitemap.xml"), "utf8");
  assert.ok(sitemap.includes("https://nuclide-research.com/talk/"), "sitemap.xml must index /talk/");
  assert.ok(sitemap.includes("NICHOLAS_MICHAEL_KLOSTER_EQUATION.pdf"), "sitemap.xml must index Theorem 21 PDF");

  const idx = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "search-index.json"), "utf8"));
  assert.equal(idx.html_page_count, 17);
  assert.ok(idx.entries.length >= 90, `Expected >= 90 search entries, got ${idx.entries.length}`);

  const cadSvgs = [
    "couture/downloads/decortique_ucc01_perioral_xray.svg",
    "couture/downloads/electronics_flex_pcb_schematic.svg",
    "couture/downloads/decortique_mz09_ocular_xray.svg",
    "couture/downloads/decortique_dmanus5_haath_phool_xray.svg",
    "couture/downloads/decortique_mz01_mz05_spinal_xray.svg"
  ];
  for (const rel of cadSvgs) {
    const svg = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(svg.startsWith('<?xml version="1.0"') || svg.startsWith("<svg"), `Invalid SVG header in ${rel}`);
    assert.ok(svg.includes("ISO 128") || svg.includes("IEEE STD 315"), `Expected engineering standard title block in ${rel}`);
    assert.equal(svg.includes("$"), false, `Unexpected $ character in ${rel}`);
  }
});
