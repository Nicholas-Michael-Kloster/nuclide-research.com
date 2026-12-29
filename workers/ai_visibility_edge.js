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
 *   3. Rewrites New Google Sites' bare outer <head> (og:title="Home", 512x512 favicon, missing twitter:card)
 *      via streaming HTMLRewriter so X, Discord, Slack, LinkedIn, Telegram, and iMessage display full
 *      1200x630 summary_large_image cards while humans receive the exact zero-white-bar Google Sites page.
 */

import {
  PAYWALL_FAVICON_SVG,
  PAYWALL_OG_PNG_B64,
  PAYWALL_OG_PNG_SHA384
} from "./paywall_assets.js";

export const INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d";
export const PAPERS_HUB_ORIGIN = "https://papers.nuclide-research.com";
export const WWW_ORIGIN = "https://www.nuclide-research.com";
export const BUY_ORIGIN = "https://buy.nuclide-research.com";
export const SOCIAL_CARD_VERSION = "20261229a";
export const PAYWALL_PASSTHROUGH_TO_BUY = Object.freeze([
  "/audit-sprint-offer.pdf",
  "/sample-audit-report.pdf",
  "/sample-audit-findings.sarif.json",
  "/SHA384SUMS.sample-audit.txt",
  "/api/checkout"
]);
export const FAVICON_ASSETS = Object.freeze({
  "/favicon.svg": { file: "favicon.svg", contentType: "image/svg+xml" },
  "/favicon.ico": { file: "favicon.ico", contentType: "image/x-icon" },
  "/favicon-32x32.png": { file: "favicon-32x32.png", contentType: "image/png" },
  "/favicon-16x16.png": { file: "favicon-16x16.png", contentType: "image/png" },
  "/apple-touch-icon.png": { file: "apple-touch-icon.png", contentType: "image/png" }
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
    title: "Nuclide Research ||| · GEM: A Research Facility for AI and Human",
    description:
      "Adapt, Advance, Surpass. GEM promotes your AI assistant to Collaborator, Partner, Colleague, and Scientist across 36 native instruments.",
    url: `${WWW_ORIGIN}/`,
    image: `${WWW_ORIGIN}/og-image-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM: A Research Facility for AI and Human social card showing Inspect, Operate, and Secure instruments"
  }),
  "/research": Object.freeze({
    title: "GEM-47 & GEM Benchmarks · Nuclide Research |||",
    description:
      "Adapt, Advance, Surpass. 47 papers, 160+ proofs, 38 sealed studies, and 62 tested models: 94.7% cliff recall and 1.0000 backdoor AUROC.",
    url: `${WWW_ORIGIN}/research/`,
    image: `${WWW_ORIGIN}/og-research-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM Benchmarks social card: 47 papers, 160+ proofs, 62 tested models, Entries 001 to 038"
  }),
  "/gem": Object.freeze({
    title: "GEM-47 & GEM Studio · Nuclide Research |||",
    description:
      "Adapt, Advance, Surpass. GEM-47 appliances powered by GEM Core-47 alongside 36 native GEM Studio apps and 4-layer backdoor verification.",
    url: `${WWW_ORIGIN}/gem/`,
    image: `${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| GEM-47 & GEM Studio social card: 47 KB safety kernel, 36 native apps, 4-layer backdoor vet"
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
    title: "Publications Library (47 Technical Papers) · Nuclide Research |||",
    description:
      "Browse all 47 published papers, 160+ machine-checked SymPy and Halbwachs proofs, and narrated audio overviews on papers.nuclide-research.com with zero paywalls.",
    url: `${WWW_ORIGIN}/research/papers`,
    image: `${WWW_ORIGIN}/og-papers-library-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Publications Library social card featuring 47 technical papers, 160+ machine-checked proofs, and audio overviews"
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
      "Listen to narrated briefings on Accessible Volume uncertainty optics, Capped-Tsallis bandpass ranking, and Halbwachs synchronous verification at papers.nuclide-research.com.",
    url: `${WWW_ORIGIN}/research/audio`,
    image: `${WWW_ORIGIN}/og-papers-library-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "Nuclide Research ||| Audio Overviews social card linking to narrated technical briefings and 47 searchable PDFs"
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
      softwareVersion: "2.7.0",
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

export function buildPaywallRobotsTxt() {
  return [
    "# Nuclide Research ||| (www.nuclide-research.com) - Commercial Licensing Gate",
    "User-agent: *",
    "Allow: /$",
    "Allow: /og-",
    "Disallow: /gem",
    "Disallow: /research",
    "Disallow: /media",
    "Disallow: /llms-full.txt",
    "",
    `Sitemap: ${WWW_ORIGIN}/sitemap.xml`,
    ""
  ].join("\n");
}

export function buildPaywallSitemapXml(lastmod = "2026-12-27") {
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `  <url><loc>${WWW_ORIGIN}/</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n` +
    `  <url><loc>${BUY_ORIGIN}/</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n` +
    "</urlset>\n"
  );
}

export function buildPaywallFrontDoorHtml(requestedPath = "/", env = {}) {
  const salesEmail = String((env && env.SALES_EMAIL) || "ablation@nuclide-research.com").trim();
  const buyOrigin = String((env && env.BUY_ORIGIN) || BUY_ORIGIN).replace(/\/+$/, "");
  const norm = normalizePathname(requestedPath || "/");
  const safePath = norm.replace(/[^a-zA-Z0-9/_.-]/g, "").slice(0, 96) || "/";
  const gatedNotice =
    safePath !== "/"
      ? `<div class="gate-alert" role="status"><strong>Commercial Access Restricted:</strong> Route <code>${safePath}</code> is locked inside the Nuclide Research private commercial vault. Purchase an offline Ed25519 <code>.lic</code> license below or inspect our unedited Sample Audit PDF with zero sign-up.</div>`
      : "";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GEM Pro Commercial Licensing &amp; Access Gate · Nuclide Research |||</title>
<meta name="description" content="Commercial offline Ed25519 licensing for GEM Pro, Founder-signed .gempack Special-Edition Security Models, and 48-Hour Open-Weight LLM Security Audit Sprints from Nuclide Research |||.">
<link rel="canonical" href="${WWW_ORIGIN}/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">
<meta property="og:site_name" content="Nuclide Research |||">
<meta property="og:type" content="website">
<meta property="og:url" content="${WWW_ORIGIN}/">
<meta property="og:title" content="GEM Pro Commercial Licensing &amp; Access Gate · Nuclide Research |||">
<meta property="og:description" content="Private commercial access for GEM Pro ($299/yr), Team ($1,995/yr), Enterprise Air-Gap ($6,000/yr), signed .gempack Security Models, and 48-Hour Audit Sprints ($5,000).">
<meta property="og:image" content="${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@nicholasplus">
<meta name="twitter:title" content="GEM Pro Commercial Licensing &amp; Access Gate · Nuclide Research |||">
<meta name="twitter:description" content="Offline Ed25519 .lic commercial software, base-free 0.9538 AUROC quantization cliff detection, Executive PDF + SARIF 2.1.0 CI gating, and signed .gempack Security Models.">
<meta name="twitter:image" content="${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}">
<style>
:root{--bg:#0b0b0d;--panel:#13151b;--panel2:#171a23;--border:#252a36;--ink:#f8f9fa;--muted:#9aa3b2;--blue:#2563eb;--blue-hi:#60a5fa;--pink:#ec4899;--pink-hi:#f472b6;--ok:#22c55e}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.62 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif;-webkit-font-smoothing:antialiased}
a{color:#93c5fd;text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:1128px;margin:0 auto;padding:24px 24px 56px}
.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;border-bottom:1px solid var(--border);padding-bottom:16px;margin-bottom:28px}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;letter-spacing:-.01em;color:var(--ink)}
.bars{display:inline-flex;gap:3px;align-items:center}.bars span{display:inline-block;width:4px;height:18px;border-radius:1px}
.b1{background:#1d4ed8}.b2{background:#d1d5db}.b3{background:#ec4899}
.nav{display:flex;gap:18px;font-size:13.5px;color:var(--muted);flex-wrap:wrap}
.nav a{color:#cbd5e1;font-weight:500}
.gate-alert{background:rgba(236,72,153,.11);border:1px solid rgba(236,72,153,.45);color:#fce7f3;padding:13px 16px;border-radius:8px;margin-bottom:22px;font-size:14px}
.hero{background:radial-gradient(110% 140% at 12% 0%,rgba(29,78,216,.22),transparent 52%),radial-gradient(90% 130% at 88% 0%,rgba(236,72,153,.18),transparent 50%),var(--panel);border:1px solid var(--border);border-radius:14px;padding:34px 30px;margin-bottom:24px}
.lock-pill{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;background:rgba(236,72,153,.12);border:1px solid rgba(236,72,153,.45);color:#f9a8d4}
.hero h1{font-size:38px;line-height:1.14;margin:16px 0 8px;letter-spacing:-.025em}
.motto{font-size:16px;font-weight:600;margin-bottom:14px}
.mb{color:var(--blue-hi)}.mk{color:#e5e7eb}.mp{color:var(--pink-hi)}.md{color:#64748b;margin:0 4px}
.hero p{color:#c4cad6;max-width:780px;font-size:15.5px;margin:0 0 22px}
.hero-ctas{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-block;text-align:center;padding:11px 18px;border-radius:8px;font-weight:600;font-size:14px;border:1px solid var(--border);background:#1b202c;color:#fff;cursor:pointer}
.btn.primary{background:var(--blue);border-color:var(--blue)}
.btn.pink{background:var(--pink);border-color:var(--pink)}
.btn:hover{text-decoration:none;filter:brightness(1.08)}
.proof{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:24px}
.stat{background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:18px 20px}
.stat .k{font-size:24px;font-weight:700;letter-spacing:-.02em;color:var(--ink)}
.stat .l{font-size:13.5px;color:var(--muted);margin-top:5px}
.sample{background:var(--panel2);border:1px solid var(--border);border-radius:12px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:26px}
.sample strong{display:block;font-size:15.5px;margin-bottom:3px}
.sample span{color:var(--muted);font-size:13.5px}
.sample-links{display:flex;gap:10px;flex-wrap:wrap}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:24px}
.card{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:24px;display:flex;flex-direction:column;justify-content:space-between}
.card.featured{border-color:var(--blue);box-shadow:0 0 0 1px rgba(37,99,235,.32)}
.card h2{font-size:19px;margin:0 0 6px}
.price{font-size:30px;font-weight:700;margin:8px 0 14px;letter-spacing:-.02em}.price span{font-size:13px;font-weight:400;color:var(--muted)}
.card ul{margin:0 0 20px;padding-left:18px;color:#d1d5db;font-size:14px}
.card li{margin-bottom:7px}
.sprint{background:linear-gradient(135deg,#151824 0%,#1f1324 100%);border:1px solid rgba(236,72,153,.55);border-radius:12px;padding:24px 26px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px;margin-bottom:24px}
.sprint h2{margin:0 0 8px;font-size:21px}
.sprint p{margin:0;color:#d1d5db;max-width:700px;font-size:14.5px}
.unlock{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:22px 24px;margin-bottom:28px}
.unlock h3{margin:0 0 8px;font-size:16px}
.unlock p{margin:0 0 12px;color:var(--muted);font-size:13.5px}
.cmds{display:grid;gap:8px}
.cmds code{display:block;padding:10px 12px;border-radius:7px;background:#0d0f14;border:1px solid #202532;color:#e5e7eb;font:12.5px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-x:auto}
code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;background:#1a1e28;padding:2px 5px;border-radius:4px;color:#e5e7eb}
.foot{border-top:1px solid var(--border);padding-top:18px;color:var(--muted);font-size:12.5px;line-height:1.65}
@media(max-width:860px){.grid,.proof{grid-template-columns:1fr}.hero h1{font-size:28px}.hero{padding:24px 20px}}
</style>
</head>
<body>
<div class="wrap">
  <header class="top">
    <div class="brand">
      <span class="bars" aria-hidden="true"><span class="b1"></span><span class="b2"></span><span class="b3"></span></span>
      <span>Nuclide Research |||</span>
    </div>
    <nav class="nav" aria-label="Commercial access links">
      <a href="#tiers">Licensing Tiers</a>
      <a href="${buyOrigin}/sample-audit-report.pdf" target="_blank" rel="noopener noreferrer">Sample Audit PDF</a>
      <a href="${buyOrigin}/sample-audit-findings.sarif.json" target="_blank" rel="noopener noreferrer">Sample SARIF</a>
      <a href="#activate">Offline Activation</a>
      <a href="mailto:${salesEmail}">Enterprise Sales</a>
    </nav>
  </header>

  ${gatedNotice}

  <section class="hero">
    <span class="lock-pill">Private Commercial Vault &middot; Offline Ed25519 .lic Access</span>
    <h1>GEM Pro: Commercial Licensing &amp; Access Gate</h1>
    <div class="motto"><span class="mb">Adapt</span><span class="md">&middot;</span><span class="mk">Advance</span><span class="md">&middot;</span><span class="mp">Surpass</span></div>
    <p>GEM compiled binaries, base-free quantization cliff engines, supply-chain auditing pipelines, and Founder-signed <code>.gempack</code> Special-Edition Security Models are gated exclusively for licensed subscribers. Zero source repositories and zero proprietary weights are hosted publicly.</p>
    <div class="hero-ctas">
      <a class="btn primary" href="${buyOrigin}/api/checkout?sku=gem-pro">Purchase GEM Pro ($299/yr)</a>
      <a class="btn pink" href="${buyOrigin}/api/checkout?sku=audit-sprint">Book 48-Hour Audit Sprint ($5,000)</a>
      <a class="btn" href="${buyOrigin}/sample-audit-report.pdf" target="_blank" rel="noopener noreferrer">Inspect Sample Audit PDF</a>
    </div>
  </section>

  <section class="proof" aria-label="Verified security benchmarks">
    <div class="stat"><div class="k">0.9538 AUROC</div><div class="l">Base-free quantization cliff detection across 900 trials without 16-bit reference weights (94.7% abrupt cliff recall).</div></div>
    <div class="stat"><div class="k">3 to 0 False Passes</div><div class="l">Joint Refusal-Utility Pareto Gate blocks 2-bit models whose refusal holds 100% while MCQ accuracy drops 80% to 33%.</div></div>
    <div class="stat"><div class="k">100% Offline Ed25519</div><div class="l">Zero cloud telemetry and zero phone-home. Air-gapped .lic + signed .gempack verification via pure Python RFC 8032.</div></div>
  </section>

  <section class="sample" aria-label="Public verification deliverable">
    <div>
      <strong>Verify Output Quality Before You Purchase (Zero Sign-Up)</strong>
      <span>Unedited <code>gem-dashboard audit-pack</code> output covering 18 quantized checkpoints and 3 local GGUF models with SHA-384 receipts.</span>
    </div>
    <div class="sample-links">
      <a class="btn" href="${buyOrigin}/sample-audit-report.pdf" target="_blank" rel="noopener noreferrer">2-Page Executive PDF</a>
      <a class="btn" href="${buyOrigin}/sample-audit-findings.sarif.json" target="_blank" rel="noopener noreferrer">SARIF 2.1.0 JSON</a>
      <a class="btn" href="${buyOrigin}/SHA384SUMS.sample-audit.txt" target="_blank" rel="noopener noreferrer">SHA-384 Receipts</a>
    </div>
  </section>

  <section class="grid" id="tiers" aria-label="Commercial licensing tiers">
    <article class="card featured">
      <div>
        <h2>GEM Pro</h2>
        <div class="price">$299 <span>/ year (launch)</span></div>
        <ul>
          <li>Compiled native x86_64 commercial build (1 seat)</li>
          <li>Base-free <code>ptq-audit --base-free</code> cliff detector</li>
          <li>Unified <code>audit-pack</code> Executive PDF + SARIF 2.1.0</li>
          <li>Signed <code>.gempack</code> Special-Edition Security Models</li>
          <li>Offline Ed25519 <code>.lic</code> key (zero phone-home)</li>
        </ul>
      </div>
      <a class="btn primary" href="${buyOrigin}/api/checkout?sku=gem-pro">Purchase GEM Pro</a>
    </article>

    <article class="card">
      <div>
        <h2>GEM Team</h2>
        <div class="price">$1,995 <span>/ year (5 seats)</span></div>
        <ul>
          <li>Everything in GEM Pro for 5 security engineers</li>
          <li>Automated GitHub Code Scanning SARIF CI gate</li>
          <li>Monthly signed Pro Threat &amp; Calibration Packs</li>
          <li>Organization threshold &amp; compliance policy packs</li>
          <li>Direct engineering onboarding &amp; PO invoice option</li>
        </ul>
      </div>
      <a class="btn" href="${buyOrigin}/api/checkout?sku=gem-team">Purchase GEM Team</a>
    </article>

    <article class="card">
      <div>
        <h2>GEM Enterprise Air-Gap</h2>
        <div class="price">$6,000 <span>/ year (25 seats)</span></div>
        <ul>
          <li>25-seat air-gapped site commercial license</li>
          <li>Custom Enterprise Ed25519 verification pubkey</li>
          <li>SHA-384 sealed USB / tarball appliance packager</li>
          <li>Priority SLA &amp; dedicated architecture review</li>
          <li>48-Hour Audit Sprint fee 100% creditable</li>
        </ul>
      </div>
      <a class="btn" href="${buyOrigin}/api/checkout?sku=gem-enterprise">Purchase Enterprise</a>
    </article>
  </section>

  <section class="sprint" aria-label="48-Hour Security Audit Sprint">
    <div>
      <h2>48-Hour Open-Weight Model &amp; Quantization Security Audit Sprint</h2>
      <p>Need CISO sign-off on 1-5 candidate models (GGUF, Ollama, or OpenAI-compatible)? Nuclide Research runs our 4-layer supply-chain + base-free quantization audit and delivers a boardroom Executive PDF, SARIF 2.1.0 report, SHA-384 evidence bundle, and 30-minute engineering readout in 48 hours. Fixed fee: <strong>$5,000</strong>.</p>
    </div>
    <a class="btn pink" href="${buyOrigin}/api/checkout?sku=audit-sprint">Book 48-Hour Audit Sprint</a>
  </section>

  <section class="unlock" id="activate" aria-label="Existing subscriber offline license activation">
    <h3>Already Licensed? Activate Offline in 3 Commands</h3>
    <p>Every purchase delivers a SHA-384 sealed native distribution tarball, your Founder-signed Ed25519 <code>.lic</code> file, and signed <code>.gempack</code> security models via direct customer fulfillment. Zero cloud login or license server required.</p>
    <div class="cmds">
      <code>$ sha384sum -c SHA384SUMS.bundle.txt</code>
      <code>$ gem-dashboard license install ./license/gem_pro.lic</code>
      <code>$ gem-dashboard pro-pack install ./pro_packs/gem-pro-security-2027.01.gempack</code>
    </div>
  </section>

  <footer class="foot">
    <p><strong>Honest Theoretical Scope (Goldwasser et al., FOCS 2022; gamma_ID = 0):</strong> No black-box pre-deployment prompt benchmark alone can prove an untrusted fine-tune contains zero hidden backdoors against an arbitrary unguessable secret trigger. GEM pairs static GGUF/template inspection with runtime cross-family divergence monitoring and pre-execution firewall containment.</p>
    <p>Constitutional Scope: Computational security verification &amp; research software only (<code>advisory_only=True</code>, <code>clinical_action_authorized=False</code>, <code>cure_claim=False</code>, <code>wet_lab_validation_required=True</code>, <code>sentience_claimed=False</code>, <code>zoe_clone_claimed=False</code>, <code>l5_agi_qualified=False</code>). Inquiries, custom procurement &amp; PO invoices: <a href="mailto:${salesEmail}">${salesEmail}</a></p>
  </footer>
</div>
</body>
</html>`;
}

export function resolveEdgeRoute(pathname, userAgent, env = {}) {
  const norm = normalizePathname(pathname);
  const mirrorBase = (env.STATIC_MIRROR_ORIGIN || DEFAULT_STATIC_MIRROR).replace(/\/+$/, "");
  const paywallFrontDoor = String(env.PAYWALL_FRONTDOOR_MODE || "false").toLowerCase() === "true";

  if (Object.prototype.hasOwnProperty.call(SOCIAL_CARD_ASSETS, norm)) {
    return {
      kind: "social-card",
      path: norm,
      upstream: `${mirrorBase}/${SOCIAL_CARD_ASSETS[norm]}`
    };
  }

  if (paywallFrontDoor) {
    if (Object.prototype.hasOwnProperty.call(FAVICON_ASSETS, norm)) {
      const fav = FAVICON_ASSETS[norm];
      return {
        kind: "favicon-asset",
        path: norm,
        contentType: fav.contentType,
        upstream: `${mirrorBase}/${fav.file}`
      };
    }
    if (PAYWALL_PASSTHROUGH_TO_BUY.includes(norm)) {
      return {
        kind: "buy-redirect",
        path: norm,
        targetOrigin: String(env.BUY_ORIGIN || BUY_ORIGIN).replace(/\/+$/, "")
      };
    }
    if (norm === "/robots.txt") {
      return {
        kind: "discovery",
        path: norm,
        spec: { synthetic: "paywall-robots", contentType: "text/plain; charset=utf-8", cacheSeconds: 300 }
      };
    }
    if (norm === "/sitemap.xml") {
      return {
        kind: "discovery",
        path: norm,
        spec: { synthetic: "paywall-sitemap", contentType: "application/xml; charset=utf-8", cacheSeconds: 300 }
      };
    }
    if (norm === `/${INDEXNOW_KEY}.txt`) {
      return {
        kind: "discovery",
        path: norm,
        spec: { synthetic: "indexnow", contentType: "text/plain; charset=utf-8", cacheSeconds: 86400 }
      };
    }
    return { kind: "paywall-frontdoor", path: norm };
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

function decodeBase64Bytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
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

    if (route.kind === "paywall-frontdoor") {
      const body = buildPaywallFrontDoorHtml(route.path, env);
      const respHeaders = new Headers({
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'self' https://buy.nuclide-research.com https://checkout.stripe.com https://buy.stripe.com; frame-ancestors 'none'; base-uri 'none'",
        "X-Nuclide-Edge": "paywall-frontdoor",
        "X-Nuclide-Access": "commercial-license-required",
        "X-Nuclide-Social-Card": "/",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Cache-Control": "no-store"
      });
      return new Response(request.method === "HEAD" ? null : body, {
        status: 200,
        headers: respHeaders
      });
    }

    if (route.kind === "buy-redirect") {
      return Response.redirect(`${route.targetOrigin}${route.path}${url.search || ""}`, 302);
    }

    if (route.kind === "favicon-asset") {
      if (route.path === "/favicon.svg") {
        return new Response(request.method === "HEAD" ? null : PAYWALL_FAVICON_SVG, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": "image/svg+xml; charset=utf-8" }, "favicon-asset-embedded", 86400)
        });
      }
      const favAssetResp = await fetchFromWorkerAssets(env, route.path);
      const favResp = favAssetResp || await fetch(route.upstream, { cf: { cacheTtl: 86400 } });
      if (favResp.ok) {
        return new Response(request.method === "HEAD" ? null : favResp.body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": route.contentType }, favAssetResp ? "favicon-asset-edge" : "favicon-asset", 86400)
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
      if (String(env.PAYWALL_FRONTDOOR_MODE || "false").toLowerCase() === "true") {
        const pngBytes = decodeBase64Bytes(PAYWALL_OG_PNG_B64);
        const cardHeaders = withSecurityHeaders(
          {
            "Content-Type": "image/png",
            "Content-Length": String(pngBytes.byteLength),
            "X-Content-SHA384": PAYWALL_OG_PNG_SHA384,
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin"
          },
          "social-card-embedded",
          86400
        );
        return new Response(request.method === "HEAD" ? null : pngBytes, {
          status: 200,
          headers: cardHeaders
        });
      }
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
      if (spec.synthetic === "paywall-robots") {
        const body = buildPaywallRobotsTxt();
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "paywall-robots", spec.cacheSeconds)
        });
      }
      if (spec.synthetic === "paywall-sitemap") {
        const body = buildPaywallSitemapXml(env.SITEMAP_LASTMOD || "2026-12-27");
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "paywall-sitemap", spec.cacheSeconds)
        });
      }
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
