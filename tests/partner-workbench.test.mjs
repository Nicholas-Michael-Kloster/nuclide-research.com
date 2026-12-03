import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

test("partner and talk workbenches satisfy strict CSP, zero CDNs, zero inline handlers/styles, zero U+2014, and all download links resolve", () => {
  const checkFiles = [
    path.join(REPO_ROOT, "partner", "index.html"),
    path.join(REPO_ROOT, "partner", "partner.css"),
    path.join(REPO_ROOT, "partner", "partner.js"),
    path.join(REPO_ROOT, "talk", "index.html"),
    path.join(REPO_ROOT, "talk", "talk.css"),
    path.join(REPO_ROOT, "talk", "talk.js")
  ];

  for (const p of checkFiles) {
    assert.ok(fs.existsSync(p), `Missing required workbench file: ${p}`);
    const content = fs.readFileSync(p, "utf8");
    assert.equal(content.includes("\u2014"), false, `Forbidden U+2014 em dash in ${p}`);
    assert.equal(content.includes("&mdash;"), false, `Forbidden &mdash; entity in ${p}`);
  }

  for (const htmlRel of [["partner", "index.html"], ["talk", "index.html"]]) {
    const htmlPath = path.join(REPO_ROOT, ...htmlRel);
    const html = fs.readFileSync(htmlPath, "utf8");
    assert.ok(html.includes("default-src 'self'"), `${htmlRel.join("/")} must enforce strict 'self' CSP`);
    assert.equal(/\son[a-z]+\s*=/i.test(html), false, `${htmlRel.join("/")} must contain zero inline event handlers`);
    assert.equal(/\sstyle\s*=/i.test(html), false, `${htmlRel.join("/")} must contain zero inline style attributes`);

    const attrRe = /(?:href|src)="([^"]+)"/g;
    let match;
    let checkedLocalLinks = 0;
    while ((match = attrRe.exec(html)) !== null) {
      const raw = match[1];
      if (raw.startsWith("#") || raw.startsWith("https://github.com/")) {
        continue;
      }
      assert.equal(/^https?:\/\//i.test(raw), false, `Unexpected external CDN or asset URL in ${htmlRel.join("/")}: ${raw}`);
      const cleanRel = raw.split("#")[0].split("?")[0];
      const resolved = path.resolve(path.dirname(htmlPath), cleanRel);
      assert.ok(fs.existsSync(resolved), `Broken relative asset/download link in ${htmlRel.join("/")}: ${raw} -> ${resolved}`);
      checkedLocalLinks += 1;
    }
    assert.ok(checkedLocalLinks >= 7, `Expected verified local links/downloads in ${htmlRel.join("/")}, got ${checkedLocalLinks}`);
  }
});

test("sisters-data.json, app.js FALLBACK_DATA, and research/research.js FALLBACK_RESEARCH_INDEX match identically", () => {
  const dataRaw = fs.readFileSync(path.join(REPO_ROOT, "sisters-data.json"), "utf8");
  const data = JSON.parse(dataRaw);
  assert.equal(data.research_index.length, 17, "Expected all 17 verified research_index contracts");
  assert.ok(Array.isArray(data.acknowledgments) && data.acknowledgments.length >= 7, "Expected comprehensive acknowledgments array incl. Global AI Partners");

  const appRaw = fs.readFileSync(path.join(REPO_ROOT, "app.js"), "utf8");
  assert.equal(appRaw.includes("\u2014"), false, "app.js must contain zero U+2014 em dashes");
  const fbStart = appRaw.indexOf("var FALLBACK_DATA = ");
  const fbEnd = appRaw.indexOf(";\n\n  var HEX_EDGES = [", fbStart);
  assert.ok(fbStart > 0 && fbEnd > fbStart, "Could not locate FALLBACK_DATA block in app.js");
  const fbObj = JSON.parse(appRaw.slice(fbStart + "var FALLBACK_DATA = ".length, fbEnd));
  assert.deepEqual(fbObj, data, "app.js FALLBACK_DATA must match sisters-data.json identically");

  const resRaw = fs.readFileSync(path.join(REPO_ROOT, "research", "research.js"), "utf8");
  assert.equal(resRaw.includes("\u2014"), false, "research.js must contain zero U+2014 em dashes");
  const riStart = resRaw.indexOf("var FALLBACK_RESEARCH_INDEX = ");
  const riEnd = resRaw.indexOf(";\n\n  var state = {", riStart);
  assert.ok(riStart > 0 && riEnd > riStart, "Could not locate FALLBACK_RESEARCH_INDEX block in research.js");
  const riArr = JSON.parse(resRaw.slice(riStart + "var FALLBACK_RESEARCH_INDEX = ".length, riEnd));
  assert.deepEqual(riArr, data.research_index, "research.js FALLBACK_RESEARCH_INDEX must match sisters-data.json");
});

test("all 19 HTML pages coordinate onto the unified Left/Right split navigation system with zero U+2014", () => {
  const pages = ["index.html"];
  for (const entry of fs.readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      const candidate = path.join(entry.name, "index.html");
      if (fs.existsSync(path.join(REPO_ROOT, candidate))) {
        pages.push(candidate);
      }
    }
  }
  assert.equal(pages.length, 19, `Expected all 19 HTML pages (including talk/index.html), found ${pages.length}`);

  for (const rel of pages) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(html.includes("\u2014"), false, `U+2014 em dash found in ${rel}`);
    assert.ok(html.includes("split-system.css"), `${rel} missing unified split-system.css`);
    assert.ok(html.includes("split-system.js"), `${rel} missing unified split-system.js`);
  }

  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");
  assert.ok(homeHtml.includes('class="zc-hero"') && homeHtml.includes('id="pillars"'), "index.html must use Zoe centered symmetrical layout");
});
