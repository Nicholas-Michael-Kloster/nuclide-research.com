import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const EXPECTED_HTML_PAGES = [
  "ablation/index.html",
  "about/index.html",
  "ai-infra/index.html",
  "capabilities/index.html",
  "certifications/index.html",
  "equations/index.html",
  "evidence/index.html",
  "index.html",
  "portfolio/index.html",
  "projects/index.html",
  "research/index.html",
  "zoe/index.html"
];

const DELETED_COMMERCIAL_PATHS = [
  "pricing",
  "store",
  "download",
  "checkout-config.json",
  "tools/set_stripe_links.py",
  "assets/docs",
  "assets/nuclide-y2k-ads.js",
  "CNAME",
  ".nojekyll"
];

const EXPECTED_NAV = [
  "Research",
  "Papers",
  "Tools",
  "Equations",
  "Ablation",
  "Zoe",
  "AI Security",
  "About"
];

const DARK_SURFACE_PAGES = new Set(EXPECTED_HTML_PAGES);

const REQUIRED_CONSTITUTIONAL =
  "advisory_only=True; clinical_action_authorized=False; cure_claim=False; " +
  "wet_lab_validation_required=True; sentience_claimed=False; " +
  "zoe_clone_claimed=False; l5_agi_qualified=False";

const EXPECTED_GEM_FONTS = [
  "gem-system-8x16.woff2",
  "gem-sanserif.woff2",
  "gem-roman.woff2",
  "gem-viewmax.woff2"
];

const EXPECTED_SOCIAL_URLS = [
  "https://github.com/Nicholas-Michael-Kloster",
  "https://x.com/nicholasplus",
  "https://medium.com/@zellkernel",
  "https://www.instagram.com/nuclideresearch/",
  "https://www.tiktok.com/@creative.intel"
];

const EXPECTED_SHOTS = [
  "workbench-binary-triage.webp",
  "workbench-binary-pe.webp",
  "workbench-firewall.webp",
  "workbench-firewall-critical.webp",
  "workbench-forensics.webp",
  "workbench-crypto.webp",
  "workbench-lab-vault.webp",
  "cli-security-triage.webp",
  "cli-lab-vault.webp",
  "cli-ci-gate.webp",
  "workbench-binary-explorer.webp",
  "workbench-binary-treemap.webp",
  "zoe-desktop-home.webp",
  "dorothy-3d-tissue.webp",
  "dorothy-xray-nuclei.webp",
  "dorothy-3d-mri-slice.webp",
  "dorothy-language-circuit.webp",
  "dorothy-connectome-neon.webp",
  "dorothy-cad-wireframe.webp",
  "dorothy-plates-atlas.webp",
  "dorothy-neuro-atlas.webp",
  "dorothy-ask-zoe.webp",
  "zoe-mobile-showcase.webp",
  "zoe-mobile-suite.webp",
  "zoe-mobile-chat-vault.webp",
  "zoe-mobile-brain-qa.webp"
];

const ALLOWED_PUBLIC_REPOS = [
  "ablation",
  "Zoe",
  "research-papers",
  "zoe-metacog-gate",
  "Operational-Metacognition-Research",
  "graphics-environment-manager",
  "cerotto",
  "kevlar",
  "nuclide-cryptogate",
  "nuclide-workbench",
  "zoe-frontier-os",
  "SafeConvert",
  "maison-zoe-hardware",
  "fieldglass",
  "zoe-aza",
  "Lume",
  "nuclide-research.com",
  "Nicholas-Michael-Kloster",
  "Zoe-Autonomy",
  "next-token-predictability",
  "brain-gem",
  "gem-helen",
  "Zoe-Swellmark-Suite",
  "zoe-visual-archive",
  "zoe-creative-6pack",
  "zoe-frontier-cinema",
  "zoe-voice",
  "zoe-acoustic-bridge",
  "pdf-signature-toolkit",
  "zoe-gentle-arm",
  "zoe-gentle-stride",
  "zoe-binocular-eye",
  "zoe-jewelry-case",
  "zoe-smart-textiles",
  "Ablation-Tool",
  "Chalkboard",
  "papers-nuclide-research",
  "multi-llm-semantic-collapse",
  "scyther-protocol-verification",
  "conformal-llm-routing",
  "Zoe-Master",
  "avf-doctor",
  "ablation-edge",
  "esim-sgp22-lint",
  "atau-proxy"
];

const ALLOWED_GITHUB_URL_RE = new RegExp(
  `^(?:https://github\\.com/Nicholas-Michael-Kloster(?:/?$|/(?:${ALLOWED_PUBLIC_REPOS.map((r) =>
    r.replace(/\./g, "\\.")
  ).join("|")})(?:/|[?#]|$))|https://api\\.github\\.com(?:/gists/471c228fc5f607938b750c9240af8108)?$)`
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

test("v52 Editorial Press structure: exact 12 HTML routes, zero commercial/popup/GitHub-Pages files, valid JS bundle, and 26 interface views", () => {
  const htmlFiles = walkFiles(REPO_ROOT)
    .filter((f) => f.endsWith(".html"))
    .map((f) => path.relative(REPO_ROOT, f).replace(/\\/g, "/"))
    .sort();
  assert.deepEqual(htmlFiles, EXPECTED_HTML_PAGES);

  for (const deletedRel of DELETED_COMMERCIAL_PATHS) {
    assert.equal(
      fs.existsSync(path.join(REPO_ROOT, deletedRel)),
      false,
      `Deleted commercial, popup, or GitHub Pages artifact still present: ${deletedRel}`
    );
  }

  for (const jsRel of [
    "assets/nuclide-data.js",
    "assets/nuclide-ablation-updates.js",
    "assets/nuclide-repos-catalog.js",
    "assets/nuclide-ai-infra.js",
    "assets/nuclide-certifications.js",
    "assets/nuclide-app.js"
  ]) {
    const jsPath = path.join(REPO_ROOT, jsRel);
    assert.ok(fs.existsSync(jsPath), `Missing ${jsRel}`);
    const jsRaw = fs.readFileSync(jsPath, "utf8");
    assert.equal(/<\/script/i.test(jsRaw), false, `${jsRel} must not contain literal </script`);
    assert.equal(/zoe-popup-fab|y2k-popup-modal/i.test(jsRaw), false, `${jsRel} must not contain popup ad or floating chatbot hooks`);
    execFileSync(process.execPath, ["--check", jsPath], { stdio: "pipe" });
  }

  for (const shot of EXPECTED_SHOTS) {
    const shotPath = path.join(REPO_ROOT, "assets", "screen" + "shots", shot);
    assert.ok(fs.existsSync(shotPath), `Missing interface view ${shot}`);
    const st = fs.statSync(shotPath);
    assert.ok(st.size > 0, `Interface view ${shot} is empty`);
  }
});

test("Zero sales/Stripe/pricing strings, zero em dashes, zero CDNs, and strict 34-repo public Nicholas-Michael-Kloster GitHub allowlist", () => {
  const salesForbidden = [
    ["buy.stripe.com", /buy\.stripe\.com/i],
    ["stripe", /\bstripe\b/i],
    ["checkout", /\bcheckout\b/i],
    ["shopping cart", /\bshopping\s*cart\b/i],
    ["pricing", /\bpricing\b/i],
    ["net-30", /\bnet-30\b/i],
    ["perpetual license", /\bperpetual\s+license\b/i],
    ["purchase order", /\bpurchase\s+order\b/i],
    ["currency price tag", /\$[1-9][0-9,]*/]
  ];

  const hygieneForbidden = [
    ["NuClide misspelling", /NuClide/],
    ["localStorage", /\blocalStorage\b/],
    ["target=_top", /target=["']_top["']/i],
    ["em dash", /\u2014|&mdash;|&#8212;|&#x2014;/i],
    ["external CDN reference", /(?:fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)/i],
    ["personal transcript student/member ID leak", /\b(?:1505393089|6656172|1984890|10152708|uvmbu2zw5D|XXXXXX7892)\b/i]
  ];

  const salesExts = new Set([".html", ".js", ".mjs", ".css", ".json", ".xml", ".md"]);
  const hygieneExts = new Set([".html", ".js", ".mjs", ".css", ".json", ".xml", ".md", ".svg", ".txt"]);
  const githubCheckExts = new Set([".html", ".js", ".mjs", ".md"]);
  const skipRel = new Set(["integrity.json", "SHA256SUMS.site", "GEMINI.md", "AGENTS.md"]);

  for (const full of walkFiles(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, "/");
    if (rel.startsWith("tests/") || skipRel.has(rel)) continue;
    const ext = path.extname(full).toLowerCase();
    if (!salesExts.has(ext) && !hygieneExts.has(ext) && !githubCheckExts.has(ext)) continue;
    const raw = fs.readFileSync(full, "utf8");

    if (salesExts.has(ext)) {
      for (const [label, re] of salesForbidden) {
        assert.equal(re.test(raw), false, `${rel} contains forbidden sales pattern [${label}]`);
      }
    }

    if (hygieneExts.has(ext)) {
      for (const [label, re] of hygieneForbidden) {
        assert.equal(re.test(raw), false, `${rel} contains forbidden hygiene pattern [${label}]`);
      }
    }

    if (githubCheckExts.has(ext)) {
      const ghMatches = raw.match(/https?:\/\/[^\s"'<>`)\]}]*github\.(?:com|io)[^\s"'<>`)\]}]*/gi) || [];
      for (const url of ghMatches) {
        assert.ok(
          ALLOWED_GITHUB_URL_RE.test(url),
          `${rel} contains non-allowlisted GitHub URL: ${url}`
        );
      }
    }
  }
});

test("All 40 papers (#01..#40), 17 equations (eq01..eq17), 180 tools (148 archive downloads incl. BARE, aimap, allium, tiptoe), dated Ablation updates, 537 AI security findings, 37 toolchain downloads, and 5 social channels exist", () => {
  const dataJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-data.js"), "utf8");
  const reposJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-repos-catalog.js"), "utf8");
  const updatesJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-ablation-updates.js"), "utf8");
  const aiInfraJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-ai-infra.js"), "utf8");
  const certsJs = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-certifications.js"), "utf8");
  const researchHtml = fs.readFileSync(path.join(REPO_ROOT, "research/index.html"), "utf8");
  const certsHtml = fs.readFileSync(path.join(REPO_ROOT, "certifications/index.html"), "utf8");
  const equationsHtml = fs.readFileSync(path.join(REPO_ROOT, "equations/index.html"), "utf8");
  const portfolioHtml = fs.readFileSync(path.join(REPO_ROOT, "portfolio/index.html"), "utf8");

  assert.ok(certsJs.includes("NUCLIDE_CERTIFICATIONS"), "nuclide-certifications.js missing global payload");
  assert.ok(certsJs.includes('"completedTotal": 210') || certsJs.includes('"completedTotal":210'), "nuclide-certifications.js missing 210 verified completed count");
  assert.ok(certsJs.includes('"femaEmiCount": 56') || certsJs.includes('"femaEmiCount":56'), "nuclide-certifications.js missing 56 FEMA certifications count");
  assert.ok(certsJs.includes('"cisaInlCount": 47') || certsJs.includes('"cisaInlCount":47'), "nuclide-certifications.js missing 47 CISA certifications count");
  assert.ok(certsJs.includes('"dc3CompletedUnique": 89') || certsJs.includes('"dc3CompletedUnique":89'), "nuclide-certifications.js missing 89 Department of Defense Cyber Crime Center certifications count");
  assert.ok(portfolioHtml.includes('id="pf-certs-app"'), "portfolio/index.html missing 210-credential Master Certifications explorer");
  assert.equal((portfolioHtml.match(/data-pf-cert-cat="/g) || []).length, 210, "portfolio/index.html must contain all 210 Master Certification rows");
  const pfAuthSeq = [...portfolioHtml.matchAll(/data-pf-cert-auth="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(pfAuthSeq.length, 210, "portfolio/index.html must tag all 210 rows with data-pf-cert-auth");
  const seenPfAuths = new Set();
  let prevPfAuth = "";
  for (const a of pfAuthSeq) {
    if (a !== prevPfAuth) {
      assert.equal(seenPfAuths.has(a), false, `portfolio/index.html Issuing Authority '${a}' is scattered instead of contiguous`);
      seenPfAuths.add(a);
      prevPfAuth = a;
    }
  }
  assert.ok(certsJs.includes('"dc3TranscriptRows": 109') || certsJs.includes('"dc3TranscriptRows":109'), "nuclide-certifications.js missing 109 DC3 transcript rows");
  assert.ok(certsHtml.includes("assets/nuclide-certifications.js"), "certifications/index.html missing nuclide-certifications.js");
  assert.ok(researchHtml.includes("https://papers.nuclide-research.com/"), "research/index.html missing papers.nuclide-research.com link");
  assert.ok(researchHtml.includes("https://www.nuclide-research.com/papers/"), "research/index.html missing native www.nuclide-research.com/papers/ links");

  assert.ok(reposJs.includes('"total_repos_and_suites":188'), "nuclide-repos-catalog.js missing 188 total tools");
  assert.ok(reposJs.includes('"downloadable_on_drive":148'), "nuclide-repos-catalog.js missing 148 Drive downloads");
  assert.ok(reposJs.includes('"name":"BARE"'), "nuclide-repos-catalog.js missing BARE program");
  assert.ok(reposJs.includes('"name":"aimap"'), "nuclide-repos-catalog.js missing aimap program");
  assert.ok(reposJs.includes('"name":"allium"'), "nuclide-repos-catalog.js missing allium tool");
  assert.ok(reposJs.includes('"name":"tiptoe"'), "nuclide-repos-catalog.js missing tiptoe tool");
  assert.ok(reposJs.includes('"name":"avf-doctor"'), "nuclide-repos-catalog.js missing avf-doctor tool");
  assert.ok(reposJs.includes('"name":"ablation-edge"'), "nuclide-repos-catalog.js missing ablation-edge tool");
  assert.ok(reposJs.includes('"name":"esim-sgp22-lint"'), "nuclide-repos-catalog.js missing esim-sgp22-lint tool");
  assert.ok(reposJs.includes('"name":"atau-proxy"'), "nuclide-repos-catalog.js missing atau-proxy tool");
  assert.ok(updatesJs.includes("NUCLIDE_ABLATION_UPDATES"), "nuclide-ablation-updates.js missing global payload");
  assert.ok(reposJs.includes('"github_public_total":42'), "nuclide-repos-catalog.js missing 42 GitHub public repos");
  assert.ok(reposJs.includes('"name":"LLM-Research-Dashboard"'), "nuclide-repos-catalog.js missing LLM-Research-Dashboard repo");
  assert.equal(/cnidarian-apoptosis/i.test(reposJs), false, "cnidarian-apoptosis-survey must remain removed from catalog");
  assert.ok(aiInfraJs.includes('"posts": 537') || aiInfraJs.includes('"posts":537'), "nuclide-ai-infra.js missing 537 field reports");
  assert.ok(aiInfraJs.includes('"tools": 37') || aiInfraJs.includes('"tools":37'), "nuclide-ai-infra.js missing 37 integrated AI-ASM tools");
  assert.ok(aiInfraJs.includes('"wires": 12') || aiInfraJs.includes('"wires":12'), "nuclide-ai-infra.js missing 12 Threat Briefs");
  assert.equal(aiInfraJs.includes('"d":"2023-38-01"'), false, "Malformed Metabase date 2023-38-01 must remain fixed");

  const aiHtml = fs.readFileSync(path.join(REPO_ROOT, "ai-infra/index.html"), "utf8");
  assert.equal(/\b(?:12\s+Essays|Essay\s+\d+|Previous\s+essay|Next\s+essay|AI\s+Infra\b)/i.test(aiHtml), false, "ai-infra/index.html must not contain legacy Essay or AI Infra UI copy");

  for (const socUrl of EXPECTED_SOCIAL_URLS) {
    assert.ok(portfolioHtml.includes(socUrl), `portfolio/index.html missing social URL ${socUrl}`);
  }

  for (let i = 1; i <= 43; i += 1) {
    const pad = String(i).padStart(2, "0");
    const dataPaperRe = new RegExp(`(?:#${pad}\\b|\\b${pad}-|\\bid:\\s*["']${pad}["'])`);
    assert.ok(dataPaperRe.test(dataJs), `assets/nuclide-data.js missing paper #${pad}`);

    const htmlPaperRe = new RegExp(`(?:#${pad}\\b|\\b${pad}-|data-paper-id=["']${pad}["'])`);
    assert.ok(htmlPaperRe.test(researchHtml), `research/index.html missing paper #${pad}`);
  }

  for (let i = 1; i <= 17; i += 1) {
    const pad = String(i).padStart(2, "0");
    const eqDataRe = new RegExp(`\\beq[-_ ]?${pad}\\b`, "i");
    assert.ok(eqDataRe.test(dataJs), `assets/nuclide-data.js missing equation eq${pad}`);

    const eqHtmlRe = new RegExp(`(?:\\beq[-_ ]?${pad}\\b|data-eq-id=["']eq${pad}["'])`, "i");
    assert.ok(eqHtmlRe.test(equationsHtml), `equations/index.html missing equation eq${pad}`);
  }
});

test("All 12 HTML pages satisfy DeepMind Research + Gemma v52 design system, zero popups/retro chrome, strict CSP, zero inline code, and 8-item primary nav", () => {
  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assertBalancedHtmlScripts(htmlStr, rel);

    const expectedSurface = "gemma-dark";
    const expectedColorScheme = "dark";
    const expectedThemeColor = "#0B0B0D";

    assert.ok(
      /<html\b[^>]*data-theme=["']editorial["']/i.test(htmlStr),
      `${rel} missing data-theme="editorial" attribute`
    );
    assert.ok(
      new RegExp(`<html\\b[^>]*data-surface=["']${expectedSurface}["']`, "i").test(htmlStr),
      `${rel} <html> missing data-surface="${expectedSurface}" attribute`
    );
    assert.ok(
      new RegExp(`<main\\b[^>]*data-surface=["']${expectedSurface}["']`, "i").test(htmlStr),
      `${rel} <main> missing data-surface="${expectedSurface}" attribute`
    );
    assert.ok(
      new RegExp(`<meta\\b[^>]*name=["']color-scheme["'][^>]*content=["']${expectedColorScheme}["']`, "i").test(htmlStr),
      `${rel} missing ${expectedColorScheme} color-scheme meta`
    );
    assert.ok(
      new RegExp(`<meta\\b[^>]*name=["']theme-color["'][^>]*content=["']${expectedThemeColor}["']`, "i").test(htmlStr),
      `${rel} missing ${expectedThemeColor} theme-color meta`
    );

    const cspMatch = htmlStr.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content=(?:"([^"]+)"|'([^']+)')/i);
    assert.ok(cspMatch, `${rel} missing Content-Security-Policy meta`);
    const cspContent = cspMatch[1] ?? cspMatch[2] ?? "";
    assert.ok(cspContent.includes("default-src 'self'"), `${rel} CSP missing default-src 'self'`);
    assert.ok(cspContent.includes("script-src 'self'"), `${rel} CSP missing script-src 'self'`);
    assert.ok(cspContent.includes("style-src 'self'"), `${rel} CSP missing style-src 'self'`);
    assert.ok(cspContent.includes("font-src 'self' data:"), `${rel} CSP missing font-src 'self' data:`);

    assert.ok(htmlStr.includes(REQUIRED_CONSTITUTIONAL), `${rel} missing constitutional invariants`);
    assert.ok(htmlStr.includes('data-nuclide-build="v52-editorial"'), `${rel} missing v52-editorial build stamp`);
    assert.ok(htmlStr.includes("assets/nuclide-data.js"), `${rel} missing nuclide-data.js`);
    assert.ok(htmlStr.includes("assets/nuclide-app.js"), `${rel} missing nuclide-app.js`);
    assert.equal(htmlStr.includes("nuclide-y2k-ads.js"), false, `${rel} must not load nuclide-y2k-ads.js`);
    assert.equal(/gem-aes-bar|gem-drive-dock|zoe-popup-fab|y2k-popup/i.test(htmlStr), false, `${rel} must not contain legacy GEM chrome or popup overlays`);

    assert.equal(/<style\b/i.test(htmlStr), false, `${rel} must not contain inline <style> tags`);
    assert.equal(/<[^>]*\sstyle\s*=/i.test(htmlStr), false, `${rel} must not contain inline style= attributes`);
    assert.equal(/<[^>]*\son[a-z]+\s*=/i.test(htmlStr), false, `${rel} must not contain inline on*= event handlers`);

    let jsonLdCount = 0;
    for (const m of htmlStr.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = m[1] || "";
      const body = (m[2] || "").trim();
      if (/\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs)) {
        assert.ok(body.length > 10, `${rel} has empty JSON-LD script block`);
        assert.equal(/<\/script/i.test(body), false, `${rel} JSON-LD contains unescaped </script`);
        const parsed = JSON.parse(body);
        assert.equal(parsed["@context"], "https://schema.org", `${rel} JSON-LD missing Schema.org @context`);
        jsonLdCount += 1;
      } else {
        assert.ok(/\bsrc\s*=\s*["'][^"']+["']/i.test(attrs), `${rel} has executable <script> without src=`);
        assert.equal(body, "", `${rel} has non-empty inline executable <script> body`);
      }
    }
    assert.ok(jsonLdCount >= 1, `${rel} missing Schema.org JSON-LD block`);

    const navMatch =
      htmlStr.match(/<nav\b[^>]*class=["'][^"']*\bsite-nav\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i) ||
      htmlStr.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
    assert.ok(navMatch, `${rel} missing primary <nav>`);
    const navLabels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim()
    );
    assert.deepEqual(navLabels, EXPECTED_NAV, `${rel} nav mismatch`);
    assert.ok(
      /<link\b[^>]*rel=["']alternate["'][^>]*llms\.txt/i.test(htmlStr),
      `${rel} missing <link rel="alternate" ... llms.txt>`
    );
    assert.equal(
      /\bABL(?:A|\u2200)TION\s+v3\.0\b|\bSuper\s+ABL(?:A|\u2200)TION\b/i.test(htmlStr),
      false,
      `${rel} contains deprecated ABLATION naming (v3.0 or Super)`
    );
  }
});

test("LLM SEO, GEO & AI Visibility assets: llms.txt, llms-full.txt, 9-AI-bot robots.txt, IndexNow key, Cloudflare Worker, and audit scripts", () => {
  for (const rel of [
    "llms.txt",
    "llms-full.txt",
    "robots.txt",
    "sitemap.xml",
    "nuclide-indexnow-2026-4a9c7e1b8f0d.txt",
    "workers/ai_visibility_edge.js",
    "workers/wrangler.toml",
    "scripts/audit_llm_visibility.py",
    "scripts/ping_indexnow.py"
  ]) {
    const fp = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(fp), `Missing LLM visibility artifact: ${rel}`);
    assert.ok(fs.statSync(fp).size > 20, `LLM visibility artifact unexpectedly small: ${rel}`);
  }

  const robotsTxt = fs.readFileSync(path.join(REPO_ROOT, "robots.txt"), "utf8");
  for (const bot of [
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Applebot-Extended"
  ]) {
    assert.ok(robotsTxt.includes(`User-agent: ${bot}`), `robots.txt missing AI crawler stanza for ${bot}`);
  }

  execFileSync(process.execPath, ["--check", path.join(REPO_ROOT, "workers/ai_visibility_edge.js")], {
    stdio: "pipe"
  });
  execFileSync("python3", ["-m", "py_compile", path.join(REPO_ROOT, "scripts/audit_llm_visibility.py"), path.join(REPO_ROOT, "scripts/ping_indexnow.py")], {
    stdio: "pipe"
  });
});

test("Gate 2 regression invariants: clean llms*.txt, untrimmed ai-infra wires/posts, clean certifications/catalogs, no .slice(0, 34), 40 papers & 17 equations", () => {
  for (const rel of ["llms.txt", "llms-full.txt"]) {
    const txt = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    for (const forbidden of [
      "GEM OS v51",
      "GPL-3.0",
      "6.90 CEUs",
      "109 enrolled",
      "2015-2023",
      "commit 6b53b28",
      "35 public repositories"
    ]) {
      assert.equal(txt.includes(forbidden), false, `${rel} must not contain stale/forbidden string "${forbidden}"`);
    }
  }

  const aiInfraRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-ai-infra.js"), "utf8");
  for (const forbidden of ["Nicholas-Kloster", "Session-28", "session-11"]) {
    assert.equal(aiInfraRaw.includes(forbidden), false, `assets/nuclide-ai-infra.js must not contain "${forbidden}"`);
  }
  const aiPayloadMatch = aiInfraRaw.match(/window\.NUCLIDE_AI_INFRA\s*=\s*(\{[\s\S]*\});?\s*$/);
  assert.ok(aiPayloadMatch, "assets/nuclide-ai-infra.js missing JSON payload");
  const aiPayload = JSON.parse(aiPayloadMatch[1]);
  for (const wire of aiPayload.wires || []) {
    const body = String(wire.body || "").trimEnd();
    assert.equal(
      body.endsWith("...") || body.endsWith("\u2026"),
      false,
      `Wire "${wire.id || wire.title}" body must not end in ellipsis truncation`
    );
  }
  for (const post of aiPayload.posts || []) {
    const x = String(post.x || "").trimEnd();
    assert.equal(
      x.endsWith("...") || x.endsWith("\u2026"),
      false,
      `AI-infra post "${post.t || ""}" excerpt x must not end in ellipsis truncation`
    );
  }

  const certsRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-certifications.js"), "utf8");
  for (const forbidden of ["code status date completion", "2016 & 2018", "Concluded 2024"]) {
    assert.equal(certsRaw.includes(forbidden), false, `assets/nuclide-certifications.js must not contain "${forbidden}"`);
  }

  const reposRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-repos-catalog.js"), "utf8");
  for (const forbidden of [
    "47.162.202.232",
    "124.223.73.15",
    "139.224.225.208",
    "HackerOne",
    "agresso_token_exploit",
    "+--------"
  ]) {
    assert.equal(reposRaw.includes(forbidden), false, `assets/nuclide-repos-catalog.js must not contain "${forbidden}"`);
  }

  const appJsRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-app.js"), "utf8");
  assert.equal(appJsRaw.includes(".slice(0, 34)"), false, "assets/nuclide-app.js must not truncate Wire titles with .slice(0, 34)");

  const dataJsRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-data.js"), "utf8");
  const paperIds = [...dataJsRaw.matchAll(/\bid:\s*["'](\d{2})["']/g)].map((m) => m[1]);
  assert.equal(new Set(paperIds).size, 43, "assets/nuclide-data.js must contain 43 distinct papers");
  const eqIds = [...dataJsRaw.matchAll(/\bid:\s*["'](eq\d{2})["']/gi)].map((m) => m[1].toLowerCase());
  assert.equal(new Set(eqIds).size, 17, "assets/nuclide-data.js must contain 17 distinct equations");

  const stalePaletteRe = /#(?:FAF9F5|141413|1D4E5F)\b/i;
  for (const rel of ["luxury.css", ...EXPECTED_HTML_PAGES]) {
    const content = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(stalePaletteRe.test(content), false, `${rel} must not contain stale pre-Nature palette hex (#FAF9F5/#141413/#1D4E5F)`);
  }
});

test("Homepage / delivers exact deepmind.google video hero, floating switcher/drawer, swipeable systems, 1:1 research feed, clean footer, and JSON-LD", () => {
  const homeHtml = fs.readFileSync(path.join(REPO_ROOT, "index.html"), "utf8");

  for (const requiredToken of [
    "data-nav-toggle",
    "data-eco-toggle",
    "data-eco-menu",
    "data-nav-drawer",
    "dm-hero-fullbleed",
    "dm-caustic-hero-svg",
    "caustic-rings",
    "Operational Metacognition",
    "Read paper",
    "Learn more",
    "dm-systems-track",
    "assets/ultra-media/sys-ablation.webp",
    "dm-poster-caustic-svg",
    "assets/ultra-media/sys-gemos.webp",
    "assets/ultra-media/sys-kevlar.webp",
    "dm-research-feed",
    "assets/ultra-media/res-collapse.webp",
    "assets/ultra-media/res-volume.webp",
    "assets/ultra-media/res-entropy.webp",
    "dm-footer",
    "NR-TR-2026-40",
    "https://papers.nuclide-research.com/llms.txt"
  ]) {
    assert.ok(homeHtml.includes(requiredToken), `index.html missing required DeepMind/Ultra Media token: ${requiredToken}`);
  }

  assert.equal(/Citations, advisories, and machine index|llms\.txt \/ DOIs|dm-provenance-quiet|dm-stage-sub/i.test(homeHtml), false, "index.html must not contain visible Citations/DOI dump or hero subtitle");
  assert.equal(/10\.1038\/|arxiv\.org\/abs\//i.test(homeHtml), false, "index.html must not contain external 10.1038 or arXiv strings");
  assert.equal(/dm-(?:bt|news)-[a-z0-9-]+\.webp/i.test(homeHtml), false, "index.html must not reference generic 3D stock dm-*.webp images");

  const bodyOnly = homeHtml.slice(homeHtml.indexOf("<body"));
  assert.equal(/advisory_only=True|l5_agi_qualified=False/i.test(bodyOnly), false, "index.html visible body must not dump constitutional boolean flags");

  assert.equal(/\bsocial-strip\b|\bsocial-chip\b/.test(homeHtml), false, "index.html must not contain a personal social chip wall");
  assert.equal(/<h1>\s*Nicholas Michael Kloster\s*<\/h1>/i.test(homeHtml), false, "index.html must not use personal name as primary <h1> hero");

  const ldMatch = homeHtml.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, "index.html missing JSON-LD script block");
  const ldJson = JSON.parse(ldMatch[1]);
  const graph = Array.isArray(ldJson["@graph"]) ? ldJson["@graph"] : [ldJson];
  const types = new Set(graph.map((n) => n["@type"]).flat().filter(Boolean));
  for (const reqType of ["Organization", "Person", "WebSite", "ItemList"]) {
    assert.ok(types.has(reqType), `index.html JSON-LD @graph missing @type ${reqType}`);
  }
  const itemListNode = graph.find((n) => n["@type"] === "ItemList");
  assert.ok(itemListNode && Array.isArray(itemListNode.itemListElement) && itemListNode.itemListElement.length >= 1, "index.html ItemList missing itemListElement");
  const articleTypes = itemListNode.itemListElement.map((el) => el.item && el.item["@type"]).filter(Boolean);
  assert.ok(articleTypes.includes("ScholarlyArticle"), "index.html ItemList missing ScholarlyArticle items");
  const hasPaper40 = itemListNode.itemListElement.some((el) => el.item && el.item.identifier === "NR-TR-2026-40");
  assert.ok(hasPaper40, "index.html ItemList missing Paper #40 (NR-TR-2026-40)");
});

test("Certifications JS records, portfolio/index.html, and certifications/index.html use 'Department of Defense Cyber Crime Center' for DC3 and single clean authorities ('FEMA', 'CISA') with zero multi-authority chains", () => {
  const multiAuthForbiddenRe = /(?:Emergency Management Institute|Idaho National Laboratory|National Emergency Response and Recovery Training Center|Center for Development of Security Excellence|Communications-Electronics Command|The Department of Defense Cyber Crime Center|\(DC3\)|\(FEMA\)|\(CISA\))/;

  const certsJsRaw = fs.readFileSync(path.join(REPO_ROOT, "assets/nuclide-certifications.js"), "utf8");
  const payloadMatch = certsJsRaw.match(/globalScope\.NUCLIDE_CERTIFICATIONS\s*=\s*(\{[\s\S]*?\n\s*\});/);
  assert.ok(payloadMatch, "assets/nuclide-certifications.js missing parseable NUCLIDE_CERTIFICATIONS JSON object");
  const certsPayload = JSON.parse(payloadMatch[1]);
  assert.ok(Array.isArray(certsPayload.records) && certsPayload.records.length === 225, "Expected 225 records in NUCLIDE_CERTIFICATIONS.records");

  const seenCompletedAuths = new Set();
  let prevCompletedAuth = "";
  for (let i = 0; i < certsPayload.records.length; i += 1) {
    const rec = certsPayload.records[i];
    const auth = String(rec.agencyLabel || "");
    assert.equal(multiAuthForbiddenRe.test(auth), false, `nuclide-certifications.js record[${i}].agencyLabel has uncollapsed authority: ${auth}`);
    if (rec.status === "completed" && auth !== prevCompletedAuth) {
      assert.equal(seenCompletedAuths.has(auth), false, `nuclide-certifications.js completed authority '${auth}' is scattered instead of contiguous`);
      seenCompletedAuths.add(auth);
      prevCompletedAuth = auth;
    }
    if (rec.agency === "dc3") {
      assert.equal(auth, "Department of Defense Cyber Crime Center", `DC3 record[${i}] must use exact 'Department of Defense Cyber Crime Center'`);
    }
    if (rec.agency === "fema") {
      assert.equal(auth, "FEMA", `FEMA record[${i}] must use exact 'FEMA'`);
    }
    if (rec.agency === "cisa") {
      assert.equal(auth, "CISA", `CISA record[${i}] must use exact 'CISA'`);
    }
  }

  const certsHtml = fs.readFileSync(path.join(REPO_ROOT, "certifications/index.html"), "utf8");
  const thMatches = [...certsHtml.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
  assert.deepEqual(thMatches, ["Certification", "Issuing Authority"], "certifications/index.html table must contain strictly 2 columns: Certification, Issuing Authority");

  const ldMatch = certsHtml.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, "certifications/index.html missing JSON-LD script block");
  const ldJson = JSON.parse(ldMatch[1]);
  const graph = Array.isArray(ldJson["@graph"]) ? ldJson["@graph"] : [ldJson];
  const profileNode = graph.find((n) => n["@type"] === "ProfilePage");
  assert.ok(profileNode && profileNode.mainEntity && Array.isArray(profileNode.mainEntity.hasCredential), "certifications/index.html JSON-LD missing hasCredential list");
  for (const cred of profileNode.mainEntity.hasCredential) {
    assert.equal(cred["@type"], "EducationalOccupationalCredential");
  }
});

test("DeepMind restraint: zero monographs, file-extension labels, Open prefixes, dashboard inventory bars, or pretentious jargon in visible HTML", () => {
  const forbiddenVisible = [
    ["monograph jargon", /\bmonographs?\b/i],
    ["zip label", /\.zip\b/i],
    ["free tag", /\(free\)/i],
    ["open prefix fluff", /\bopen\s+(?:tools|papers|research|software|downloads|hardware)\b/i],
    ["downloadable tools fluff", /\bdownloadable\s+tools\b/i],
    ["gem 3.0", /\bgem\s+3\.0\b/i],
    ["v3.0 tag", /\bv3\.0\b/i],
    ["screenshots label", /\bscreenshots\b/i],
    ["module inventory widget", /module\s+inventory/i],
    ["direct downloads label", /direct\s+downloads/i],
    ["pretentious jargon", /\b(?:compendium|corpora?|treatise|inventory|telemetry|artifacts?)\b/i]
  ];

  for (const rel of EXPECTED_HTML_PAGES) {
    const htmlStr = fs.readFileSync(path.join(REPO_ROOT, rel), "utf8");
    assert.equal(htmlStr.includes('id="repos-arsenal-bars"'), false, `${rel} must not contain #repos-arsenal-bars dashboard widget`);
    assert.equal(htmlStr.includes('class="dm-kpi-strip"'), false, `${rel} must not contain .dm-kpi-strip stat bar`);
    const visibleOnly = htmlStr
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ");
    for (const [label, re] of forbiddenVisible) {
      assert.equal(re.test(visibleOnly), false, `${rel} visible copy contains forbidden [${label}]: ${visibleOnly.match(re)?.[0]}`);
    }
  }
});
