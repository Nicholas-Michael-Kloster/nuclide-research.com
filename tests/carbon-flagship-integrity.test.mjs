import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

test("all 4 seamless cinema video reels (MP4 + WebM + JPG posters) exist and are non-empty", () => {
  const slugs = ["partner-lab", "oris-glasses", "dmanus-couture", "mobile-gemos"];
  for (const s of slugs) {
    const mp4 = path.join(REPO_ROOT, "assets", "video", `cinema-${s}.mp4`);
    const webm = path.join(REPO_ROOT, "assets", "video", `cinema-${s}.webm`);
    const poster = path.join(REPO_ROOT, "assets", "video", `poster-${s}.jpg`);
    assert.ok(fs.existsSync(mp4) && fs.statSync(mp4).size > 100000, `Missing or tiny MP4 for ${s}`);
    assert.ok(fs.existsSync(webm) && fs.statSync(webm).size > 100000, `Missing or tiny WebM for ${s}`);
    assert.ok(fs.existsSync(poster) && fs.statSync(poster).size > 15000, `Missing or tiny poster for ${s}`);
  }
});

test("Portfolio (@nicholasplus / $nicholasplus), Systems Studio, and 10-Book 6-Pillar Pricing are wired cleanly", () => {
  const home = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  const portfolio = fs.readFileSync(path.join(REPO_ROOT, "portfolio", "index.html"), "utf8");
  const shop = fs.readFileSync(path.join(REPO_ROOT, "shop", "index.html"), "utf8");
  const shopJs = fs.readFileSync(path.join(REPO_ROOT, "shop", "shop.js"), "utf8");
  const systems = fs.readFileSync(path.join(REPO_ROOT, "systems", "index.html"), "utf8");

  for (const [label, doc] of [["index.html", home], ["portfolio/index.html", portfolio], ["shop/index.html", shop], ["systems/index.html", systems]]) {
    assert.ok(doc.includes("https://x.com/nicholasplus"), `${label} missing @nicholasplus X link`);
    assert.ok(doc.includes("https://cash.app/$nicholasplus"), `${label} missing $nicholasplus Cash App link`);
    assert.ok(doc.includes("media-src 'self'"), `${label} missing media-src 'self' CSP directive`);
    assert.equal(doc.includes("\u2014"), false, `Forbidden U+2014 in ${label}`);
  }

  assert.ok(shopJs.includes("CAD-HUMANITARIAN") && shopJs.includes("$0 Forever"), "shop.js must preserve $0 Forever Humanitarian CAD Fence");
  assert.ok(shopJs.includes("9781000915969") && shopJs.includes("9781394396900"), "shop.js must digest all 10 O'Reilly pricing books");
});

test("all Subresource Integrity (SRI) sha384 attributes match local asset bytes exactly", () => {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory() && fs.existsSync(path.join(REPO_ROOT, entry.name, "index.html"))) {
      pages.push(path.join(entry.name, "index.html"));
    }
  }
  assert.equal(pages.length, 19, `Expected 19 HTML pages, found ${pages.length}`);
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
