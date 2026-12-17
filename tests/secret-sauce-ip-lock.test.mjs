import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const SKIP_DIRS = new Set([".git", ".agents", "node_modules", "__pycache__"]);
const SKIP_TEXT_SCAN_REL = new Set([
  "integrity.json",
  "SHA256SUMS.site",
  "tests/secret-sauce-ip-lock.test.mjs",
  "tests/luxury-showcase-audit.test.mjs",
  "tests/playwright_audit.py",
  "GEMINI.md",
  "AGENTS.md"
]);

const BINARY_EXTS = new Set([
  ".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".avif", ".ico",
  ".woff", ".woff2", ".ttf", ".otf", ".eot",
  ".mp3", ".wav", ".ogg", ".mp4", ".webm", ".mov", ".m4v",
  ".pdf", ".zip", ".gz", ".tar", ".wasm", ".bin"
]);

const FORBIDDEN_FILE_EXTS = new Set([
  ".pptx", ".ppt", ".scad", ".stl", ".step", ".stp",
  ".d64", ".prg", ".p8", ".p", ".pbin",
  ".c", ".cpp", ".cc", ".cxx", ".rs", ".h", ".hpp",
  ".apk", ".iso", ".csv", ".keystore", ".jks"
]);

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

function walkAllFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkAllFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function isLikelyText(full, buf) {
  const ext = path.extname(full).toLowerCase();
  if (BINARY_EXTS.has(ext) || FORBIDDEN_FILE_EXTS.has(ext)) {
    return false;
  }
  const sampleLen = Math.min(buf.length, 4096);
  for (let i = 0; i < sampleLen; i += 1) {
    if (buf[i] === 0) return false;
  }
  return true;
}

function buildSecurityAndPrivacyChecks() {
  const privHeader = ["-----BEGIN ", "(?:[A-Z0-9 ]+ )?", "PRIVATE KEY-----"].join("");
  const privateRepos = [
    "ablation",
    "cerotto",
    "kevlar",
    "zoe-frontier-os",
    "graphics-environment-manager",
    "nuclide-workbench",
    "nuclide-cryptogate",
    "fieldglass",
    "zoe-aza"
  ].join("|");

  return [
    { label: "Google API key", re: /AIza[0-9A-Za-z_-]{35}/ },
    { label: "OpenAI / Anthropic API key", re: /sk-(?:proj-|ant-)?[A-Za-z0-9_-]{24,}/ },
    { label: "GitHub classic token", re: /gh[pousr]_[A-Za-z0-9]{30,}/ },
    { label: "GitHub fine-grained PAT", re: /github_pat_[A-Za-z0-9_]{40,}/ },
    { label: "Google OAuth client secret", re: /GOCSPX-[A-Za-z0-9_-]{20,}/ },
    { label: "Google OAuth access token", re: /ya29\.[A-Za-z0-9_.-]{24,}/ },
    { label: "AWS access key ID", re: /(?:AKIA|ASIA)[0-9A-Z]{16}/ },
    { label: "Slack token", re: /xox[baprs]-[0-9A-Za-z-]{20,}/ },
    { label: "Private key PEM block", re: new RegExp(privHeader) },
    { label: "Restricted poetry archive path", re: new RegExp(["/home/cowboy/", "poetry-archive"].join("")) },
    { label: "Confidential Kloster-Cubed document", re: new RegExp(["Kloster", "-Cubed\\.docx"].join("")) },
    { label: "Isolated zoe_docs scratch path", re: new RegExp(["\\bzoe", "_docs\\b"].join("")) },
    { label: "Restricted ablation/re path", re: new RegExp(["/home/cowboy/", "ablation/re/"].join("")) },
    { label: "Restricted ablation/README.md ref", re: new RegExp(["ablation/", "README\\.md"].join("")) },
    {
      label: "Private GitHub repository URL",
      re: new RegExp(`https?://github\\.com/Nicholas-Michael-Kloster/(?:${privateRepos})\\b`, "i")
    },
    { label: "Unnegated cure_claim=True", re: /\bcure_claim\s*=\s*True\b/i },
    { label: "Unnegated clinical_action_authorized=True", re: /\bclinical_action_authorized\s*=\s*True\b/i },
    { label: "Unnegated sentience_claimed=True", re: /\bsentience_claimed\s*=\s*True\b/i },
    { label: "Unnegated l5_agi_qualified=True", re: /\bl5_agi_qualified\s*=\s*True\b/i },
    { label: "Unnegated zoe_clone_claimed=True", re: /\bzoe_clone_claimed\s*=\s*True\b/i }
  ];
}

test("zero proprietary binary/source/CAD/deck/solver files remain in public repository", () => {
  const allFiles = walkAllFiles(REPO_ROOT);
  const violations = [];

  for (const full of allFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    const ext = path.extname(full).toLowerCase();
    if (FORBIDDEN_FILE_EXTS.has(ext)) {
      violations.push(`forbidden extension (${ext}): ${rel}`);
    }
  }

  assert.equal(violations.length, 0, `Proprietary files found in public repo:\n${violations.join("\n")}`);
});

test("open equations allowed; zero leaked secrets, restricted paths, PII, private GitHub URLs, or clinical claims", () => {
  const allFiles = walkAllFiles(REPO_ROOT);
  const checks = buildSecurityAndPrivacyChecks();
  const hits = [];

  for (const full of allFiles) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (SKIP_TEXT_SCAN_REL.has(rel)) continue;

    const buf = fs.readFileSync(full);
    if (!isLikelyText(full, buf)) continue;

    const text = buf.toString("utf8");
    for (const chk of checks) {
      const m = text.match(chk.re);
      if (m) {
        hits.push(`${rel}: matched [${chk.label}] -> ${JSON.stringify(m[0])}`);
      }
    }
  }

  assert.equal(hits.length, 0, `Secret, privacy, or safety violations detected:\n${hits.join("\n")}`);
});

test("every HTML page enforces REQUIRED_CONSTITUTIONAL non-clinical research invariants", () => {
  const htmlFiles = walkAllFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();

  assert.ok(htmlFiles.length > 0, "Expected HTML files in repository");

  const constitutionalRe = new RegExp(
    `<meta\\b[^>]*name=["']zoe-constitutional["'][^>]*content=["']${REQUIRED_CONSTITUTIONAL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`,
    "i"
  );

  for (const rel of htmlFiles) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.ok(
      constitutionalRe.test(htmlStr),
      `${rel} missing required zoe-constitutional meta tag (${REQUIRED_CONSTITUTIONAL})`
    );
  }
});
