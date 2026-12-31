/**
 * Nuclide Research - AI Visibility, Social Share Card & Edge Discovery Cloudflare Worker
 *
 * Proxies https://www.nuclide-research.com/* in front of New Google Sites (ghs.googlehosted.com):
 *   1. Serves root AI & search discovery files directly:
 *      - /llms.txt, /llms-full.txt, /robots.txt, /sitemap.xml, /<indexnow>.txt
 *   2. Serves crisp 1200x630 Open Graph / Twitter social card PNGs directly at root:
 *      - /og-image-1200x630.png     (/)
 *      - /og-research-1200x630.png  (/research)
 *      - /og-gem-1200x630.png       (/gem)
 *   3. Serves first-party SHA-384 verified GNU GPL v3.0 open-source archives directly at /downloads/*
 *      (Presentation Team source, OMR research data, GEM, Core-47 AI, Workbench, Sample Audit PDF/SARIF).
 *   4. Rewrites New Google Sites' bare outer <head> (og:title="Home", 512x512 favicon, missing twitter:card)
 *      via streaming HTMLRewriter so X, Discord, Slack, LinkedIn, Telegram, and iMessage display full
 *      1200x630 summary_large_image cards while humans receive the exact zero-white-bar Google Sites page.
 */

export const INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d";
export const PAPERS_HUB_ORIGIN = "https://papers.nuclide-research.com";
export const WWW_ORIGIN = "https://www.nuclide-research.com";
export const SOCIAL_CARD_VERSION = "20261231b";
export const DOWNLOADS_PREFIX = "/downloads/";
export const ROME_OS_ASSETS = Object.freeze({
  "/rome-os": { asset: "/rome-os/index.html", contentType: "text/html; charset=utf-8" },
  "/rome-os/": { asset: "/rome-os/index.html", contentType: "text/html; charset=utf-8" },
  "/rome-os/index.html": { asset: "/rome-os/index.html", contentType: "text/html; charset=utf-8" },
  "/rome-os/rome_os_web_bridge.js": { asset: "/rome-os/rome_os_web_bridge.js", contentType: "application/javascript; charset=utf-8" },
  "/rome-os/api_snapshots.json": { asset: "/rome-os/api_snapshots.json", contentType: "application/json; charset=utf-8" },
  "/rome-os/pt2_slides.json": { asset: "/rome-os/pt2_slides.json", contentType: "application/json; charset=utf-8" },
  "/rome-os/lcb_workbench.html": { asset: "/rome-os/lcb_workbench.html", contentType: "text/html; charset=utf-8" },
  "/rome-os/core47_c64.wasm": { asset: "/rome-os/core47_c64.wasm", contentType: "application/wasm" }
});
export const SAFE_DOWNLOAD_FILENAME_RE =
  /^[a-z0-9][a-z0-9._-]{0,96}\.(tar\.gz|whl|deb|dmg|exe|pdf|json|txt|gempack|npz|sha384)$/i;
export const DOWNLOAD_MIME_TYPES = Object.freeze({
  "tar.gz": { contentType: "application/gzip", disposition: "attachment" },
  whl: { contentType: "application/octet-stream", disposition: "attachment" },
  deb: { contentType: "application/vnd.debian.binary-package", disposition: "attachment" },
  dmg: { contentType: "application/octet-stream", disposition: "attachment" },
  exe: { contentType: "application/octet-stream", disposition: "attachment" },
  gempack: { contentType: "application/octet-stream", disposition: "attachment" },
  npz: { contentType: "application/octet-stream", disposition: "attachment" },
  pdf: { contentType: "application/pdf", disposition: "inline" },
  json: { contentType: "application/json; charset=utf-8", disposition: "inline" },
  txt: { contentType: "text/plain; charset=utf-8", disposition: "inline" },
  sha384: { contentType: "text/plain; charset=utf-8", disposition: "inline" }
});
export const SAFE_VERSION_RE = /^[a-z0-9._-]{1,32}$/i;
export const DEFAULT_STATIC_MIRROR =
  "https://raw.githubusercontent.com/Nicholas-Michael-Kloster/nuclide-research.com/main";

export const AI_CRAWLERS = Object.freeze([
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Applebot-Extended"
]);

export const SOCIAL_UNFURL_BOTS = Object.freeze([
  "Twitterbot",
  "Xbot",
  "TwitterAndroid",
  "TwitteriPhone",
  "facebookexternalhit",
  "Facebot",
  "LinkedInBot",
  "Discordbot",
  "Slackbot",
  "WhatsApp",
  "TelegramBot",
  "Pinterestbot",
  "Bluesky",
  "Mastodon",
  "SkypeUriPreview",
  "Embedly",
  "Iframely",
  "vkShare",
  "bitlybot"
]);

export const ALL_ROBOTS_BOTS = Object.freeze([
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Googlebot",
  "Applebot-Extended",
  "Twitterbot"
]);

export const CANONICAL_HTML_ROUTES = Object.freeze({
  "/": "index.html",
  "/research": "research/index.html",
  "/gem": "gem/index.html"
});

export const SOCIAL_CARD_ASSETS = Object.freeze({
  "/og-image-1200x630.png": "og-image-1200x630.png",
  "/og-research-1200x630.png": "og-research-1200x630.png",
  "/og-gem-1200x630.png": "og-gem-1200x630.png",
  "/og-bicameral-os-1200x630.png": "og-bicameral-os-1200x630.png",
  "/og-entry037-1200x630.png": "og-entry037-1200x630.png",
  "/og-entry038-1200x630.png": "og-entry038-1200x630.png",
  "/og-papers-library-1200x630.png": "og-papers-library-1200x630.png",
  "/og-conformal-routing-1200x630.png": "og-conformal-routing-1200x630.png",
  "/og-formal-os-1200x630.png": "og-formal-os-1200x630.png"
});

export const MEDIA_BUCKETS = Object.freeze({
  "/media/screenshots/": Object.freeze({
    dir: "assets/screenshots",
    exts: Object.freeze({ webp: "image/webp" })
  }),
  "/media/art/": Object.freeze({
    dir: "assets/art",
    exts: Object.freeze({ webp: "image/webp" })
  }),
  "/media/demos/": Object.freeze({
    dir: "assets/media",
    exts: Object.freeze({
      webp: "image/webp",
      webm: "video/webm",
      mp4: "video/mp4"
    })
  })
});

export const SAFE_MEDIA_FILENAME_RE = /^[a-z0-9][a-z0-9._-]{0,80}\.(webp|webm|mp4)$/;

export const FRAME0_DARK_SHELL_STYLE =
  '<style id="nuclide-dark-shell">html,body,.M63kCb,.N63NQ,.yDmH0d,.tyJCtd{background:#0B0B0D!important;color:#F8F9FA!important;}</style>';

const SCRIPT_CLOSE_TAG = "<" + "/script>";
const SCRIPT_CLOSE_RE = new RegExp("<" + "/script", "gi");

export const ROUTE_SOCIAL_META = Object.freeze({
  "/": Object.freeze({
    title: "Nuclide Research ||| · GEM: A Shared Research Lab for AI and Human",
    description:
      "Adapt, Advance, Surpass. 100% free GNU GPL v3.0: GEM v2.9.2 with 103 native apps, 3D model tomography, 12 zero-swap models, 51 sealed studies, 18 HF datasets, and 48 papers.",
    url: `${WWW_ORIGIN}/`,
    image: `${WWW_ORIGIN}/og-image-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM v2.9.2 social card: Adapt, Advance, Surpass, 103 native apps, 3D model tomography, 48 papers, 160+ proofs, and 18 Hugging Face datasets"
  }),
  "/research": Object.freeze({
    title: "GEM Benchmarks & Proofs · Nuclide Research |||",
    description:
      "Adapt, Advance, Surpass. Free GNU GPL v3.0 research archive: 48 papers, 160+ machine-checked proofs, Entries 001-051, 50 failure families, 18 HF datasets, and 62 tested models.",
    url: `${WWW_ORIGIN}/research/`,
    image: `${WWW_ORIGIN}/og-research-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Benchmarks & Proofs social card: 48 papers, 160+ proofs, 62 tested models, Entries 001 to 051, and 18 HF datasets"
  }),
  "/gem": Object.freeze({
    title: "GEM Studio & Security · Nuclide Research |||",
    description:
      "Adapt, Advance, Surpass. 100% free GNU GPL v3.0 GEM v2.9.2: 103 native apps, 12 zero-swap local models, layered self-correction, 47 KB safety kernel, and 4-layer backdoor verification.",
    url: `${WWW_ORIGIN}/gem/`,
    image: `${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM Studio social card: Adapt, Advance, Surpass, 103 native apps, 0.385 us C safety gate, and 1.0000 AUROC backdoor verification"
  })
});

export const DEEP_LINK_ROUTES = Object.freeze({
  "/gem/bicameral-os": Object.freeze({
    parentPath: "/gem",
    tab: "workspace",
    target: "sec-gem-bicameral",
    title: "Hardware-Isolated AI OS on Your Intel CPU · Nuclide Research |||",
    description:
      "Core 0 isolates the OS, Cores 1-2 pack 12 live local AI models (0 swap) plus our 2.17 MB HF LoRA, and Core 3 runs a 0.38 us C safety kernel. Try in 60 seconds.",
    url: `${WWW_ORIGIN}/gem/bicameral-os`,
    image: `${WWW_ORIGIN}/og-bicameral-os-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM v2.7.0 Intel CPU AI OS social card: 0.38 us C99 gate, 12 live models with 0 swap, and 2.17 MB HF LoRA"
  }),
  "/research/entry-038": Object.freeze({
    parentPath: "/research",
    tab: "benchmarks",
    benchTab: "entry038",
    target: "sec-benchmarks",
    title: "Stop Silent 2-Bit Collapse & Memory Decay · Nuclide Research |||",
    description:
      "Catches 94.7% of abrupt quantization cliffs (0.9538 AUROC) without 16-bit weights, cuts 2-bit false passes 3 to 0, holds 0.385 us C gate latency, and cuts memory errors 4.1x.",
    url: `${WWW_ORIGIN}/research/entry-038`,
    image: `${WWW_ORIGIN}/og-entry038-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Quantization and memory study social card: 0.9538 AUROC, 3 to 0 false passes, 0.385 us gate, 4.1x safer memory"
  }),
  "/research/entry-037": Object.freeze({
    parentPath: "/research",
    tab: "benchmarks",
    benchTab: "entry037",
    target: "sec-benchmarks",
    title: "Entry 037: Quantization Calibration Cliffs · Nuclide Research |||",
    description:
      "Audited 18 quantized checkpoints (16b to 2b, 1,080 runs) across Dense GQA, Mamba-2 SSM, and Edge PLE. Safe floors span 4x (4b / 8b / 16b), and Gemma 4 E2B held 100% refusal at 2b while accuracy dropped 80% to 33%.",
    url: `${WWW_ORIGIN}/research/entry-037`,
    image: `${WWW_ORIGIN}/og-entry037-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Entry 037 Quantization Cliffs social card showing 18 checkpoints, 1,080 runs, 4b/8b/16b safe floor spread, and Gemma 4 E2B refusal-masked accuracy collapse"
  }),
  "/research/ptq-audit": Object.freeze({
    parentPath: "/research",
    tab: "benchmarks",
    benchTab: "entry037",
    target: "sec-benchmarks",
    title: "Entry 037: Quantization Calibration Cliffs · Nuclide Research |||",
    description:
      "Audited 18 quantized checkpoints (16b to 2b, 1,080 runs) across Dense GQA, Mamba-2 SSM, and Edge PLE. Safe floors span 4x (4b / 8b / 16b). Test your local checkpoints with gem-dashboard ptq-audit.",
    url: `${WWW_ORIGIN}/research/ptq-audit`,
    image: `${WWW_ORIGIN}/og-entry037-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Entry 037 PTQ Audit social card showing 18 checkpoints, 1,080 runs, 4b/8b/16b safe floor spread, and gem-dashboard ptq-audit"
  }),
  "/gem/security": Object.freeze({
    parentPath: "/gem",
    tab: "security",
    target: "sec-gem-security",
    title: "GEM 4-Layer Supply-Chain Security · Nuclide Research |||",
    description:
      "4-layer open-weight fine-tune backdoor vetting: 0-token GGUF/SVD scan, paired trigger fuzzer, zero-lineage Tool VPIN (1.0000 AUROC), and Dominator CLR firewall.",
    url: `${WWW_ORIGIN}/gem/security`,
    image: `${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM 4-Layer Supply-Chain Security social card showing gem-dashboard vet and 1.0000 Tool VPIN AUROC"
  }),
  "/gem/cli": Object.freeze({
    parentPath: "/gem",
    tab: "install",
    target: "sec-gem-cli",
    title: "GEM 78-Command CLI Reference & Install · Nuclide Research |||",
    description:
      "Native Linux, macOS, Windows, and Python CLI installers with all 78 GEM subcommands including ptq-audit, os-llm, silicon-pack, repro-bicameral, vet, and preempt.",
    url: `${WWW_ORIGIN}/gem/cli`,
    image: `${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM 78-Command CLI Reference social card for Linux, macOS, Windows, and Python"
  }),
  "/research/papers": Object.freeze({
    parentPath: "/research",
    tab: "overview",
    target: "sec-publications",
    title: "Publications Library (48 Technical Papers) · Nuclide Research |||",
    description:
      "Browse all 48 published papers, 160+ machine-checked SymPy and synchronous formal proofs, and narrated audio briefings on papers.nuclide-research.com with zero paywalls.",
    url: `${WWW_ORIGIN}/research/papers`,
    image: `${WWW_ORIGIN}/og-papers-library-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Publications Library social card featuring 48 technical papers, 160+ machine-checked proofs, and audio briefings"
  }),
  "/research/conformal-routing": Object.freeze({
    parentPath: "/research",
    tab: "overview",
    target: "sec-publications",
    title: "Conformal Risk Control for Black-Box LLM Routing · Nuclide Research |||",
    description:
      "Detects black-box model errors without target logprobs at 0.9917 AUROC and lifts five rival local families 81:0 plus two commercial cloud APIs 32:2.",
    url: `${WWW_ORIGIN}/research/conformal-routing`,
    image: `${WWW_ORIGIN}/og-conformal-routing-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Conformal LLM Routing paper social card showing 0.9917 AUROC, 81:0 local transfer, 32:2 cloud transfer, and 19 SymPy proofs"
  }),
  "/research/formal-os": Object.freeze({
    parentPath: "/research",
    tab: "overview",
    target: "sec-publications",
    title: "Formal Verification of Bounded Safety Kernels · Nuclide Research |||",
    description:
      "Machine-checked lockstep verification of 47 KB zero-heap safety kernels, deterministic schedulers, and bounded graphics engines with zero divergences across 1,000-op traces and 0.385 us C99 gates.",
    url: `${WWW_ORIGIN}/research/formal-os`,
    image: `${WWW_ORIGIN}/og-formal-os-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Formal kernel verification social card covering 47 KB zero-heap safety kernels, x86 and ARM64 lockstep proofs, 0.385 us C99 gates, and 24 SymPy proofs"
  }),
  "/research/audio": Object.freeze({
    parentPath: "/research",
    tab: "overview",
    target: "sec-publications",
    title: "Narrated Research Audio Overviews · Nuclide Research |||",
    description:
      "Listen to narrated briefings on Accessible Volume uncertainty optics, Capped-Tsallis bandpass ranking, and synchronous verification at papers.nuclide-research.com.",
    url: `${WWW_ORIGIN}/research/audio`,
    image: `${WWW_ORIGIN}/og-papers-library-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Audio Briefings social card linking to narrated technical briefings and 48 searchable PDFs"
  })
});

export const GENERIC_ENTRY_ROUTE_RE = /^\/research\/entry-(\d{3}[a-z]?)$/i;
export const SAFE_CSP_NONCE_RE = /script-src[^;]*'nonce-([A-Za-z0-9+/_=-]{8,128})'/i;

export function resolveDeepLinkRoute(pathname) {
  const norm = normalizePathname(pathname);
  if (Object.prototype.hasOwnProperty.call(DEEP_LINK_ROUTES, norm)) {
    return { path: norm, ...DEEP_LINK_ROUTES[norm] };
  }
  const m = GENERIC_ENTRY_ROUTE_RE.exec(norm);
  if (m) {
    const eid = m[1];
    return {
      path: norm,
      parentPath: "/research",
      tab: "ledger",
      entryId: eid,
      target: eid,
      title: `Entry ${eid} · GEM Benchmarks & Proofs · Nuclide Research |||`,
      description: `SHA-384 sealed Operational Metacognition Research dossier for Entry ${eid} inside the Nuclide Research ||| Ledger.`,
      url: `${WWW_ORIGIN}${norm}`,
      image: `${WWW_ORIGIN}/og-research-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
      imageAlt: `Nuclide Research ||| Entry ${eid} social card`
    };
  }
  return null;
}

export function extractCspNonce(cspHeader) {
  if (!cspHeader) return "";
  const m = SAFE_CSP_NONCE_RE.exec(String(cspHeader));
  return m ? m[1] : "";
}

export function buildFrame0DeepLinkScript(nonce, deepLinkSpec = null) {
  if (!nonce || !/^[A-Za-z0-9+/_=-]{8,128}$/.test(nonce)) {
    return "";
  }
  const payload = deepLinkSpec
    ? {
        tab: deepLinkSpec.tab || "",
        benchTab: deepLinkSpec.benchTab || "",
        entryId: deepLinkSpec.entryId || "",
        target: deepLinkSpec.target || ""
      }
    : null;
  const serialized = JSON.stringify(payload).replace(SCRIPT_CLOSE_RE, "<\\" + "/script");
  const code =
    `(function(){var DEF=${serialized};` +
    `var RE=/^[a-z0-9_-]{1,64}$/i;` +
    `function pick(){` +
    `var h=(location.hash||"").replace(/^#/,"");` +
    `var q=/[?&](?:to|section)=([a-z0-9_-]{1,64})/i.exec(location.search||"");` +
    `if(q&&RE.test(q[1]))return{target:q[1]};` +
    `if(h&&RE.test(h))return{target:h};` +
    `return DEF;}` +
    `var ORIG=/^https:\\/\\/[a-z0-9-]+-atari-embeds\\.googleusercontent\\.com$/;` +
    `window.addEventListener("message",function(ev){` +
    `if(!ev||!ev.source||!ev.data||ev.data.type!=="nuclide:ready")return;` +
    `if(!ORIG.test(ev.origin)&&ev.origin!=="${WWW_ORIGIN}")return;` +
    `var d=pick();if(!d)return;` +
    `ev.source.postMessage({type:"nuclide:deeplink",tab:d.tab||"",benchTab:d.benchTab||"",entryId:d.entryId||"",target:d.target||""},ev.origin);` +
    `});})();`;
  return `<script nonce="${nonce}">${code}${SCRIPT_CLOSE_TAG}`;
}

export const SOCIAL_ROUTE_ALIASES = Object.freeze({
  "/home": "/"
});

export const ROOT_DISCOVERY_MAP = Object.freeze({
  "/llms.txt": {
    upstream: `${DEFAULT_STATIC_MIRROR}/llms.txt`,
    fallback: `${PAPERS_HUB_ORIGIN}/llms.txt`,
    contentType: "text/plain; charset=utf-8",
    cacheSeconds: 3600
  },
  "/llms-full.txt": {
    upstream: `${DEFAULT_STATIC_MIRROR}/llms-full.txt`,
    fallback: `${PAPERS_HUB_ORIGIN}/llms-full.txt`,
    contentType: "text/plain; charset=utf-8",
    cacheSeconds: 3600
  },
  "/robots.txt": {
    synthetic: "robots",
    contentType: "text/plain; charset=utf-8",
    cacheSeconds: 3600
  },
  "/sitemap.xml": {
    synthetic: "sitemap",
    contentType: "application/xml; charset=utf-8",
    cacheSeconds: 3600
  },
  [`/${INDEXNOW_KEY}.txt`]: {
    synthetic: "indexnow",
    contentType: "text/plain; charset=utf-8",
    cacheSeconds: 86400
  }
});

export function appendVersionQuery(upstreamUrl, rawVersion, fallbackVersion = "") {
  const candidate = rawVersion && SAFE_VERSION_RE.test(rawVersion) ? rawVersion : fallbackVersion;
  return candidate ? `${upstreamUrl}?v=${encodeURIComponent(candidate)}` : upstreamUrl;
}

export function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function resolveSocialRoutePath(pathname) {
  const norm = normalizePathname(pathname);
  const mapped = SOCIAL_ROUTE_ALIASES[norm] || norm;
  return Object.prototype.hasOwnProperty.call(ROUTE_SOCIAL_META, mapped) ? mapped : null;
}

export function isSocialUnfurlCrawler(userAgent) {
  if (!userAgent) return false;
  const uaLower = String(userAgent).toLowerCase();
  if (uaLower.includes("googlebot") || uaLower.includes("bingbot")) return false;
  return SOCIAL_UNFURL_BOTS.some((bot) => uaLower.includes(bot.toLowerCase()));
}

function escapeAttr(val) {
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function resolveSocialMeta(routePath) {
  const deep = resolveDeepLinkRoute(routePath);
  if (deep) return deep;
  const norm = resolveSocialRoutePath(routePath) || "/";
  return ROUTE_SOCIAL_META[norm] || ROUTE_SOCIAL_META["/"];
}

export function buildRouteJsonLd(routePath) {
  const deep = resolveDeepLinkRoute(routePath);
  const norm = deep ? deep.parentPath : normalizePathname(routePath);
  const meta = resolveSocialMeta(routePath);
  const org = {
    "@type": "ResearchOrganization",
    name: "Nuclide Research |||",
    alternateName: "Nuclide Research",
    url: `${WWW_ORIGIN}/`,
    logo: `${WWW_ORIGIN}/og-image-1200x630.png`,
    sameAs: ["https://github.com/Nicholas-Michael-Kloster", `${PAPERS_HUB_ORIGIN}/`]
  };
  let payload;
  if (norm === "/gem") {
    payload = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: deep ? deep.title.split("·")[0].trim() : "GEM",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      softwareVersion: "2.9.2",
      url: meta.url,
      image: meta.image,
      description: meta.description,
      publisher: org
    };
  } else if (norm === "/research") {
    payload = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: deep ? deep.title.split("·")[0].trim() : "Operational Metacognition Research Benchmarks & Formal Proofs",
      url: meta.url,
      image: meta.image,
      description: meta.description,
      creator: org,
      isAccessibleForFree: true
    };
  } else {
    payload = {
      "@context": "https://schema.org",
      ...org,
      description: meta.description
    };
  }
  return JSON.stringify(payload).replace(SCRIPT_CLOSE_RE, "<\\" + "/script");
}

export function buildSocialHeadPrependBlock(routePath) {
  const meta = resolveSocialMeta(routePath);
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const u = escapeAttr(meta.url);
  const img = escapeAttr(meta.image);
  const alt = escapeAttr(meta.imageAlt);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${u}">`,
    `<meta property="og:site_name" content="Nuclide Research |||">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:secure_url" content="${img}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${alt}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:site" content="@nicholasplus">`,
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${d}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="twitter:image:alt" content="${alt}">`
  ].join("\n");
}

export function buildSocialHeadAppendBlock(routePath, cspNonce = "") {
  const deep = resolveDeepLinkRoute(routePath);
  const norm = deep ? deep.path : (resolveSocialRoutePath(routePath) || "/");
  const jsonLd = buildRouteJsonLd(norm);
  const parts = [
    FRAME0_DARK_SHELL_STYLE,
    `<script type="application/ld+json">${jsonLd}${SCRIPT_CLOSE_TAG}`
  ];
  const bridge = buildFrame0DeepLinkScript(cspNonce, deep);
  if (bridge) parts.push(bridge);
  return parts.join("\n");
}

export function buildSocialMetaBlock(routePath, cspNonce = "") {
  return `${buildSocialHeadPrependBlock(routePath)}\n${buildSocialHeadAppendBlock(routePath, cspNonce)}`;
}

export function buildSocialUnfurlHtml(routePath) {
  const meta = resolveSocialMeta(routePath);
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const u = escapeAttr(meta.url);
  const prepend = buildSocialHeadPrependBlock(routePath);
  const jsonLd = buildRouteJsonLd(routePath);
  return (
    '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    `${prepend}\n` +
    `<script type="application/ld+json">${jsonLd}${SCRIPT_CLOSE_TAG}\n` +
    `</head>\n<body>\n<main><h1>${t}</h1><p>${d}</p><p><a href="${u}">${u}</a></p></main>\n</body>\n</html>\n`
  );
}

export function rewriteSocialHeadHtml(html, routePath, cspNonce = "") {
  const deep = resolveDeepLinkRoute(routePath);
  const norm = deep ? deep.path : resolveSocialRoutePath(routePath);
  if (!norm) {
    return html;
  }
  let cleaned = String(html);
  cleaned = cleaned.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "");
  cleaned = cleaned.replace(/<meta\b[^>]*\bproperty=["']og:[^"']*["'][^>]*>/gi, "");
  cleaned = cleaned.replace(/<meta\b[^>]*\bname=["'](?:twitter:[^"']*|description)["'][^>]*>/gi, "");
  cleaned = cleaned.replace(/<meta\b[^>]*\bitemprop=["'](?:name|url|image|imageUrl|thumbnailUrl)["'][^>]*>/gi, "");
  cleaned = cleaned.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi, "");
  const prependBlock = buildSocialHeadPrependBlock(norm);
  const appendBlock = buildSocialHeadAppendBlock(norm, cspNonce);
  if (/<head\b[^>]*>/i.test(cleaned)) {
    cleaned = cleaned.replace(/<head\b[^>]*>/i, (m) => `${m}\n${prependBlock}`);
  } else {
    cleaned = `${prependBlock}\n${cleaned}`;
  }
  if (/<\/head>/i.test(cleaned)) {
    cleaned = cleaned.replace(/<\/head>/i, `${appendBlock}\n</head>`);
  } else {
    cleaned = `${cleaned}\n${appendBlock}`;
  }
  return cleaned;
}

export function isVerifiedAiCrawler(userAgent) {
  if (!userAgent) return false;
  const uaLower = String(userAgent).toLowerCase();
  if (uaLower.includes("googlebot")) return false;
  return AI_CRAWLERS.some((bot) => uaLower.includes(bot.toLowerCase()));
}

export function buildRobotsTxt() {
  const lines = [
    "# Nuclide Research (www.nuclide-research.com) - AI Crawler & Search Policy",
    `# AI Discovery Index: ${WWW_ORIGIN}/llms.txt`,
    `# Full LLM Context:   ${WWW_ORIGIN}/llms-full.txt`,
    ""
  ];
  for (const bot of ALL_ROBOTS_BOTS) {
    lines.push(`User-agent: ${bot}`, "Allow: /", "");
  }
  lines.push(
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${WWW_ORIGIN}/sitemap.xml`,
    `Sitemap: ${PAPERS_HUB_ORIGIN}/sitemap.xml`,
    ""
  );
  return lines.join("\n");
}

export function buildRootSitemapXml(lastmod = "2026-12-27") {
  const corePaths = [
    "/",
    "/research",
    "/gem",
    "/llms.txt",
    "/llms-full.txt"
  ];
  const entries = corePaths.map((p) => {
    const loc = `${WWW_ORIGIN}${p}`;
    const pri = p.endsWith(".txt") ? "0.9" : "1.0";
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>${pri}</priority></url>`;
  });
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join("\n") +
    "\n</urlset>\n"
  );
}

export function buildDownloadsIndexHtml() {
  const rows = [
    ["GEM v2.9.2 Hardened Desktop OS & CLI Source (964 files: Create Models Isotope Fusion + Mixed-F16 LoRA, Lab Partners & Self-Play, 11-Tool MCP Server, Qt6 Parity, K_band Bandpass Sampler, 4-Pillar CAC/Air-Gap Security, 41-Topic Help, Signed Updater & 96 Apps)", "llm_research_dashboard-source.tar.gz", "8.9 MB"],
    ["Original Presentation Team Source (61 C99+Python files, decks, 617 formulas)", "nuclide-presentation-team-source.tar.gz", "927 KB"],
    ["Original GEM / FreeGEM Verified GPL-2.0 Source Archive (35 Caldera/FreeGEM packages)", "original-gem-gpl-source.tar.gz", "4.5 MB"],
    ["GEM Core-47 AI OS & RV64I Silicon RTL Source (118 files)", "nuclide-gem-core47-ai-source.tar.gz", "2.3 MB"],
    ["Complete OMR Research Data (Entries 001-051, 140 evidence files, 37 proofs)", "omr-research-data.tar.gz", "5.3 MB"],
    ["Nuclide Workbench Offline Bundle (Unlocked GPL-3.0)", "nuclide-workbench-1.1.0-offline.tar.gz", "3.1 MB"],
    ["Executive Sample Audit PDF", "sample-audit-report.pdf", "41 KB"],
    ["Sample Audit Findings (SARIF 2.1.0)", "sample-audit-findings.sarif.json", "11 KB"],
    ["SHA-384 Verification Manifest (All Downloads)", "SHA384SUMS.downloads.txt", "1 KB"]
  ];
  const items = rows
    .map(
      ([label, file, size]) =>
        `<li><a href="${WWW_ORIGIN}/downloads/${file}">${label}</a> <span class="sz">${size}</span></li>`
    )
    .join("\n      ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Nuclide Research ||| · Free Open-Source Downloads (GNU GPL v3.0)</title>
  <style>
    body{margin:0;padding:40px 24px;background:#0B0B0D;color:#F8F9FA;font:16px/1.6 system-ui,-apple-system,sans-serif;}
    main{max-width:780px;margin:0 auto;}
    h1{font-size:1.75rem;margin:0 0 8px;}
    p{color:#9AA0A6;margin:0 0 24px;}
    ul{list-style:none;padding:0;margin:0 0 28px;display:grid;gap:12px;}
    li{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 18px;background:#14161D;border:1px solid #262A36;border-radius:12px;}
    a{color:#60A5FA;text-decoration:none;font-weight:500;}
    a:hover{text-decoration:underline;}
    .sz{color:#9AA0A6;font-family:ui-monospace,monospace;font-size:.88rem;white-space:nowrap;}
    .nav{display:flex;flex-wrap:wrap;gap:16px;margin-top:16px;}
  </style>
</head>
<body>
  <main>
    <h1>Nuclide Research ||| · Open-Source Downloads</h1>
    <p>100% free under GNU GPL v3.0 (zero paywall, zero license keys). Verify every file with <code>sha384sum -c SHA384SUMS.downloads.txt</code>.</p>
    <ul>
      ${items}
    </ul>
    <div class="nav">
      <a href="${WWW_ORIGIN}/">&lt;- Back to Nuclide Research ||| Home</a>
      <a href="https://github.com/Nicholas-Michael-Kloster">All 65 Public GitHub Repos -&gt;</a>
      <a href="https://huggingface.co/Frontal-Lobe">18 HF Datasets &amp; 4 GGUFs -&gt;</a>
      <a href="${PAPERS_HUB_ORIGIN}/">48 Published Papers -&gt;</a>
    </div>
  </main>
</body>
</html>\n`;
}

export function resolveEdgeRoute(pathname, userAgent, env = {}) {
  const norm = normalizePathname(pathname);
  const mirrorBase = (env.STATIC_MIRROR_ORIGIN || DEFAULT_STATIC_MIRROR).replace(/\/+$/, "");

  if (Object.prototype.hasOwnProperty.call(ROME_OS_ASSETS, norm)) {
    const spec = ROME_OS_ASSETS[norm];
    return { kind: "rome-os-web", path: spec.asset, contentType: spec.contentType };
  }

  if (norm === "/downloads" || norm === DOWNLOADS_PREFIX) {
    return { kind: "open-source-downloads-index", path: "/downloads/" };
  }

  if (norm.startsWith(DOWNLOADS_PREFIX)) {
    const filename = norm.slice(DOWNLOADS_PREFIX.length);
    if (
      filename &&
      !filename.includes("/") &&
      !filename.includes("..") &&
      !filename.includes("%")
    ) {
      const m = SAFE_DOWNLOAD_FILENAME_RE.exec(filename);
      if (m) {
        const ext = m[1].toLowerCase();
        const spec = DOWNLOAD_MIME_TYPES[ext];
        if (spec) {
          return {
            kind: "open-source-download",
            path: norm,
            filename,
            contentType: spec.contentType,
            disposition: spec.disposition
          };
        }
      }
    }
    return { kind: "origin-passthrough", path: norm };
  }

  if (Object.prototype.hasOwnProperty.call(SOCIAL_CARD_ASSETS, norm)) {
    return {
      kind: "social-card",
      path: norm,
      upstream: `${mirrorBase}/${SOCIAL_CARD_ASSETS[norm]}`
    };
  }

  for (const [prefix, bucket] of Object.entries(MEDIA_BUCKETS)) {
    if (norm.startsWith(prefix)) {
      const filename = norm.slice(prefix.length);
      if (
        !filename.includes("/") &&
        !filename.includes("..") &&
        !filename.includes("%")
      ) {
        const m = SAFE_MEDIA_FILENAME_RE.exec(filename);
        if (m && Object.prototype.hasOwnProperty.call(bucket.exts, m[1])) {
          return {
            kind: "first-party-media",
            path: norm,
            contentType: bucket.exts[m[1]],
            upstream: `${mirrorBase}/${bucket.dir}/${filename}`
          };
        }
      }
      return { kind: "origin-passthrough", path: norm };
    }
  }
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CARD_ASSETS, norm)) {
    return {
      kind: "social-card",
      path: norm,
      upstream: `${mirrorBase}/${SOCIAL_CARD_ASSETS[norm]}`
    };
  }
  if (Object.prototype.hasOwnProperty.call(ROOT_DISCOVERY_MAP, norm)) {
    return { kind: "discovery", path: norm, spec: ROOT_DISCOVERY_MAP[norm] };
  }
  const deepRoute = resolveDeepLinkRoute(norm);
  if (deepRoute) {
    if (isSocialUnfurlCrawler(userAgent)) {
      return { kind: "social-unfurl-card", path: deepRoute.path };
    }
    const enablePreRender = String(env.ENABLE_BOT_PRE_RENDER || "false").toLowerCase() === "true";
    if (
      enablePreRender &&
      isVerifiedAiCrawler(userAgent) &&
      Object.prototype.hasOwnProperty.call(CANONICAL_HTML_ROUTES, deepRoute.parentPath)
    ) {
      return {
        kind: "ai-semantic-snapshot",
        path: deepRoute.path,
        upstream: `${mirrorBase}/${CANONICAL_HTML_ROUTES[deepRoute.parentPath]}`
      };
    }
    return {
      kind: "deep-link-proxy",
      path: deepRoute.path,
      parentPath: deepRoute.parentPath,
      deepLink: deepRoute
    };
  }
  const socialRoute = resolveSocialRoutePath(norm);
  if (socialRoute && isSocialUnfurlCrawler(userAgent)) {
    return { kind: "social-unfurl-card", path: socialRoute };
  }
  const enablePreRender = String(env.ENABLE_BOT_PRE_RENDER || "false").toLowerCase() === "true";
  if (
    enablePreRender &&
    isVerifiedAiCrawler(userAgent) &&
    Object.prototype.hasOwnProperty.call(CANONICAL_HTML_ROUTES, norm)
  ) {
    const mirrorBase = (env.STATIC_MIRROR_ORIGIN || DEFAULT_STATIC_MIRROR).replace(/\/+$/, "");
    return {
      kind: "ai-semantic-snapshot",
      path: norm,
      upstream: `${mirrorBase}/${CANONICAL_HTML_ROUTES[norm]}`
    };
  }
  return { kind: "origin-passthrough", path: norm };
}

function withSecurityHeaders(headers, edgeTag, cacheSeconds = 3600) {
  const out = new Headers(headers);
  out.set("X-Nuclide-Edge", edgeTag);
  out.set("X-Robots-Tag", "index, follow");
  out.set("X-Content-Type-Options", "nosniff");
  out.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (cacheSeconds > 0) {
    out.set("Cache-Control", `public, max-age=${cacheSeconds}`);
  }
  return out;
}

function applySocialCardRewriter(response, routePath) {
  const deep = resolveDeepLinkRoute(routePath);
  const socialRoute = deep ? deep.path : (resolveSocialRoutePath(routePath) || "/");
  const headers = new Headers(response.headers);
  headers.set("X-Nuclide-Social-Card", socialRoute);
  if (deep) {
    headers.set("X-Nuclide-Deep-Link", deep.target || deep.entryId || deep.tab || deep.path);
  }
  const cspNonce = extractCspNonce(headers.get("content-security-policy") || "");
  const prependBlock = buildSocialHeadPrependBlock(socialRoute);
  const appendBlock = buildSocialHeadAppendBlock(socialRoute, cspNonce);
  if (typeof HTMLRewriter !== "undefined") {
    const cleanResp = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
    return new HTMLRewriter()
      .on("head title", { element(el) { el.remove(); } })
      .on('head meta[property^="og:"]', { element(el) { el.remove(); } })
      .on('head meta[name^="twitter:"]', { element(el) { el.remove(); } })
      .on('head meta[name="description"]', { element(el) { el.remove(); } })
      .on('head meta[itemprop="name"], head meta[itemprop="url"], head meta[itemprop="image"], head meta[itemprop="imageUrl"], head meta[itemprop="thumbnailUrl"]', {
        element(el) { el.remove(); }
      })
      .on('head link[rel="canonical"]', { element(el) { el.remove(); } })
      .on("head", {
        element(el) {
          el.prepend(prependBlock, { html: true });
          el.append(appendBlock, { html: true });
        }
      })
      .transform(cleanResp);
  }
  return response.text().then(
    (html) =>
      new Response(rewriteSocialHeadHtml(html, socialRoute, cspNonce), {
        status: response.status,
        statusText: response.statusText,
        headers
      })
  );
}

async function fetchFromWorkerAssets(env, assetPath, headersInit) {
  if (!env || !env.ASSETS || typeof env.ASSETS.fetch !== "function") {
    return null;
  }
  try {
    const clean = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
    const resp = await env.ASSETS.fetch(new Request(`https://assets.local${clean}`, {
      method: "GET",
      headers: headersInit || undefined
    }));
    if (resp && (resp.ok || resp.status === 206)) {
      return resp;
    }
  } catch (_) {
    return null;
  }
  return null;
}

export default {
  async fetch(request, env = {}, _ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return fetch(request);
    }
    const url = new URL(request.url);
    const ua = request.headers.get("User-Agent") || "";
    const route = resolveEdgeRoute(url.pathname, ua, env);

    if (route.kind === "rome-os-web") {
      const romeResp = await fetchFromWorkerAssets(env, route.path);
      if (romeResp && romeResp.ok) {
        const respHeaders = withSecurityHeaders(
          {
            "Content-Type": route.contentType,
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin"
          },
          "rome-os-web",
          600
        );
        const cl = romeResp.headers.get("Content-Length");
        if (cl) respHeaders.set("Content-Length", cl);
        return new Response(request.method === "HEAD" ? null : romeResp.body, {
          status: 200,
          headers: respHeaders
        });
      }
      return new Response("Not Found", { status: 404 });
    }

    if (route.kind === "open-source-downloads-index") {
      const html = buildDownloadsIndexHtml();
      return new Response(request.method === "HEAD" ? null : html, {
        status: 200,
        headers: withSecurityHeaders(
          { "Content-Type": "text/html; charset=utf-8" },
          "open-source-downloads-index",
          600
        )
      });
    }

    if (route.kind === "open-source-download") {
      const reqHeaders = new Headers();
      const rangeHdr = request.headers.get("Range");
      if (rangeHdr) reqHeaders.set("Range", rangeHdr);
      const dlResp = await fetchFromWorkerAssets(env, route.path, reqHeaders);
      if (dlResp && (dlResp.ok || dlResp.status === 206)) {
        const respHeaders = withSecurityHeaders(
          {
            "Content-Type": route.contentType,
            "Content-Disposition": `${route.disposition}; filename="${route.filename}"`,
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin",
            "Accept-Ranges": "bytes"
          },
          "open-source-download",
          3600
        );
        const cr = dlResp.headers.get("Content-Range");
        if (cr) respHeaders.set("Content-Range", cr);
        const cl = dlResp.headers.get("Content-Length");
        if (cl) respHeaders.set("Content-Length", cl);
        return new Response(request.method === "HEAD" ? null : dlResp.body, {
          status: dlResp.status,
          headers: respHeaders
        });
      }
      return new Response("Not Found", { status: 404 });
    }

    if (route.kind === "first-party-media") {
      const reqHeaders = new Headers();
      const rangeHdr = request.headers.get("Range");
      if (rangeHdr) reqHeaders.set("Range", rangeHdr);
      const edgeMediaResp = await fetchFromWorkerAssets(env, route.path, reqHeaders);
      const mediaUpstream = appendVersionQuery(route.upstream, url.searchParams.get("v"));
      const mediaResp = edgeMediaResp || await fetch(mediaUpstream, {
        headers: reqHeaders,
        cf: { cacheTtl: 86400 }
      });
      if (mediaResp.ok || mediaResp.status === 206) {
        const hasVersion = url.searchParams.has("v");
        const respHeaders = withSecurityHeaders(
          {
            "Content-Type": route.contentType,
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin",
            "Accept-Ranges": "bytes"
          },
          edgeMediaResp ? "first-party-media-edge" : "first-party-media",
          hasVersion ? 31536000 : 86400
        );
        respHeaders.set(
          "Cache-Control",
          hasVersion
            ? "public, max-age=31536000, immutable"
            : "public, max-age=86400, stale-while-revalidate=604800"
        );
        const cr = mediaResp.headers.get("Content-Range");
        if (cr) respHeaders.set("Content-Range", cr);
        const cl = mediaResp.headers.get("Content-Length");
        if (cl) respHeaders.set("Content-Length", cl);
        return new Response(request.method === "HEAD" ? null : mediaResp.body, {
          status: mediaResp.status,
          headers: respHeaders
        });
      }
      return new Response("Not Found", { status: 404 });
    }

    if (route.kind === "social-unfurl-card") {
      const body = buildSocialUnfurlHtml(route.path);
      const byteLen = new TextEncoder().encode(body).byteLength;
      const respHeaders = withSecurityHeaders(
        {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Length": String(byteLen),
          "Vary": "User-Agent",
          "X-Nuclide-Social-Card": route.path
        },
        "social-card-unfurl",
        300
      );
      return new Response(request.method === "HEAD" ? null : body, {
        status: 200,
        headers: respHeaders
      });
    }

    if (route.kind === "social-card") {
      const edgeCardResp = await fetchFromWorkerAssets(env, route.path);
      const cardUpstream = appendVersionQuery(
        route.upstream,
        url.searchParams.get("v"),
        SOCIAL_CARD_VERSION
      );
      const cardResp = edgeCardResp || await fetch(cardUpstream, { cf: { cacheTtl: 86400 } });
      if (cardResp.ok) {
        const cardHeaders = withSecurityHeaders(
          {
            "Content-Type": "image/png",
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin"
          },
          edgeCardResp ? "social-card-edge" : "social-card-asset",
          86400
        );
        const cl = cardResp.headers.get("Content-Length");
        if (cl) cardHeaders.set("Content-Length", cl);
        return new Response(request.method === "HEAD" ? null : cardResp.body, {
          status: 200,
          headers: cardHeaders
        });
      }
    }

    if (route.kind === "discovery") {
      const { spec } = route;
      if (spec.synthetic === "robots") {
        const body = buildRobotsTxt();
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "ai-discovery-robots", spec.cacheSeconds)
        });
      }
      if (spec.synthetic === "sitemap") {
        const body = buildRootSitemapXml(env.SITEMAP_LASTMOD || "2026-12-27");
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "ai-discovery-sitemap", spec.cacheSeconds)
        });
      }
      if (spec.synthetic === "indexnow") {
        return new Response(request.method === "HEAD" ? null : `${INDEXNOW_KEY}\n`, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "ai-discovery-indexnow", spec.cacheSeconds)
        });
      }
      const edgeDiscoveryResp = await fetchFromWorkerAssets(env, route.path);
      let upstreamResp = edgeDiscoveryResp || await fetch(spec.upstream, { cf: { cacheTtl: spec.cacheSeconds } });
      if (!upstreamResp.ok && spec.fallback) {
        upstreamResp = await fetch(spec.fallback, { cf: { cacheTtl: spec.cacheSeconds } });
      }
      if (upstreamResp.ok) {
        return new Response(request.method === "HEAD" ? null : upstreamResp.body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, edgeDiscoveryResp ? "ai-discovery-llms-edge" : "ai-discovery-llms", spec.cacheSeconds)
        });
      }
    }

    if (route.kind === "ai-semantic-snapshot") {
      const snapResp = await fetch(route.upstream, { cf: { cacheTtl: 1800 } });
      if (snapResp.ok) {
        return new Response(request.method === "HEAD" ? null : snapResp.body, {
          status: 200,
          headers: withSecurityHeaders(
            { "Content-Type": "text/html; charset=utf-8", Vary: "User-Agent" },
            "ai-semantic-snapshot",
            1800
          )
        });
      }
    }

    if (route.kind === "deep-link-proxy") {
      const originUrl = new URL(request.url);
      originUrl.pathname = route.parentPath;
      const originReq = new Request(originUrl.toString(), {
        method: request.method,
        headers: request.headers,
        redirect: "follow"
      });
      const originResp = await fetch(originReq);
      const contentType = originResp.headers.get("content-type") || "";
      if (originResp.ok && contentType.toLowerCase().includes("text/html")) {
        if (request.method === "HEAD") {
          const headHeaders = new Headers(originResp.headers);
          headHeaders.set("X-Nuclide-Social-Card", route.path);
          headHeaders.set("X-Nuclide-Deep-Link", route.deepLink.target || route.path);
          return new Response(null, { status: 200, headers: headHeaders });
        }
        return applySocialCardRewriter(originResp, route.path);
      }
      return originResp;
    }

    const originResp = await fetch(request);
    const contentType = originResp.headers.get("content-type") || "";
    const socialRoute = resolveSocialRoutePath(route.path);
    if (
      originResp.ok &&
      contentType.toLowerCase().includes("text/html") &&
      socialRoute
    ) {
      if (request.method === "HEAD") {
        const headHeaders = new Headers(originResp.headers);
        headHeaders.set("X-Nuclide-Social-Card", socialRoute);
        return new Response(null, { status: 200, headers: headHeaders });
      }
      return applySocialCardRewriter(originResp, socialRoute);
    }
    return originResp;
  }
};
