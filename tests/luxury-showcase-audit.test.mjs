import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const EXPECTED_HTML_PAGES = [
  "index.html",
  "gem/index.html",
  "research/index.html"
];

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

test("all HTML pages exist, enforce strict CSP, zero em dashes, zero paywall or 'now free' copy, and constitutional invariants", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const html = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(!html.includes("\u2014"), `${rel} contains U+2014 em dash`);
    assert.ok(!/&mdash;/i.test(html), `${rel} contains &mdash;`);
    assert.ok(!/<style\b/i.test(html), `${rel} contains inline <style>`);
    assert.ok(!/\sstyle\s*=/i.test(html), `${rel} contains inline style=`);
    assert.ok(!/\son[a-z]+\s*=/i.test(html), `${rel} contains inline event handler`);
    assert.ok(html.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing constitutional meta`);
    assert.ok(html.includes("Nuclide Research"), `${rel} missing brand name`);
    assert.ok(!html.includes("|||"), `${rel} still contains |||`);
    assert.ok(html.includes("/downloads/"), `${rel} missing direct /downloads/ links`);

    // Zero paywall, checkout, or "now free" copy
    assert.ok(!/buy\.nuclide-research\.com/i.test(html), `${rel} still links buy.nuclide-research.com`);
    assert.ok(!/stripe\.com/i.test(html), `${rel} references Stripe`);
    assert.ok(!/now\s+free/i.test(html), `${rel} contains 'now free' copy`);
    assert.ok(!/formerly\s+paid|previously\s+paid|paywall/i.test(html), `${rel} contains paywall history wording`);
    assert.ok(!/\$\d/.test(html), `${rel} contains currency price`);
    assert.ok(!/gem_pro\.lic|GEM\s+Pro/i.test(html), `${rel} contains commercial tier copy`);

    // Research data + official handles present
    assert.ok(html.includes("/downloads/omr-research-data.tar.gz"), `${rel} missing OMR research data download`);
    assert.ok(html.includes("https://github.com/Nicholas-Michael-Kloster"), `${rel} missing GitHub link`);
    assert.ok(html.includes("https://huggingface.co/Frontal-Lobe"), `${rel} missing Hugging Face link`);
    assert.ok(html.includes("https://x.com/nicholasplus"), `${rel} missing X handle link`);
    assert.ok(html.includes("https://www.tiktok.com/@creative.intel"), `${rel} missing TikTok creative.intel link`);
    assert.ok(html.includes("@creative.intel"), `${rel} missing @creative.intel label`);
    assert.ok(html.includes("operational-metacognition-evals"), `${rel} missing HF dataset`);
    assert.ok(html.includes("nuclide-ptq-quantization-safety-cliff"), `${rel} missing PTQ HF dataset`);
    assert.ok(html.includes("Balma &amp; Fitler"), `${rel} missing Balma & Fitler GEM visual telemetry reference`);
    assert.ok(html.includes("evnt_multi()"), `${rel} missing evnt_multi() primitive`);
    assert.ok(html.includes("appl_trecord("), `${rel} missing appl_trecord() primitive`);
    assert.ok(html.includes("Internal AI (Local Hardware)"), `${rel} missing Internal AI consumer`);
    assert.ok(html.includes("External AI (Remote / Peer Models)"), `${rel} missing External AI consumer`);
    assert.ok(html.includes('for="tab-history-of-gem">History of GEM</label>'), `${rel} missing History of GEM tab`);
    assert.ok(html.includes('id="panel-history-of-gem"'), `${rel} missing History of GEM tabpanel`);
    assert.ok(!html.includes("footer-scope"), `${rel} should not render visible raw key=value footer scope`);
  }
});

test("luxury.css uses strictly dark maroon and gray palette with zero external URLs", () => {
  const css = fs.readFileSync(path.join(REPO_ROOT, "luxury.css"), "utf8");
  assert.ok(!/https?:\/\//i.test(css), "luxury.css must not load external CDNs");
  assert.ok(css.includes("--maroon:"), "luxury.css must define dark maroon token");
  assert.ok(css.includes("--bg: #111113;"), "luxury.css must define dark gray ground");
  assert.ok(!/#1D4ED8|#EC4899|#60A5FA|#F472B6/i.test(css), "luxury.css must not keep old blue/pink palette");
});

test("no CNAME, .nojekyll, or paywall_assets.js remain in repository", () => {
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "CNAME")), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, ".nojekyll")), false);
  assert.equal(fs.existsSync(path.join(REPO_ROOT, "workers/paywall_assets.js")), false);
});
