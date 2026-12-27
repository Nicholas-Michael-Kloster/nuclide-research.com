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

export const INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d";
export const OMR_MIRROR_ORIGIN = "https://omr.nuclide-research.com";
export const WWW_ORIGIN = "https://www.nuclide-research.com";
export const SOCIAL_CARD_VERSION = "20261226c";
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
  "/og-gem-1200x630.png": "og-gem-1200x630.png"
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
    title: "GEM by Nuclide Research | Inspect, Operate, Secure",
    description:
      "Every chat box hides when AI is guessing. GEM unites live output optics, your coding agents, a :8790 prompt intercept proxy, 4-layer backdoor vetting, and a machine-native web engine.",
    url: `${WWW_ORIGIN}/`,
    image: `${WWW_ORIGIN}/og-image-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "GEM by Nuclide Research social card featuring Inspect, Operate, Secure and live glowing caustic output optics beside Claude Code"
  }),
  "/research": Object.freeze({
    title: "GEM Benchmarks & Proofs | Nuclide Research",
    description:
      "Verification benchmarks behind GEM: 64 SymPy proofs, 34 SHA-384 sealed entries (001-034), 37 counterexamples (F1-F37), and 60 tested checkpoints across text, code, speech, vision, garak, Gemini 4 Quartet, and edge ONNX.",
    url: `${WWW_ORIGIN}/research/`,
    image: `${WWW_ORIGIN}/og-research-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "GEM Benchmarks and Proofs social card highlighting 64 SymPy proofs, 60 tested models, and Entries 028 to 034 verification results"
  }),
  "/gem": Object.freeze({
    title: "GEM Features & Install | Nuclide Research",
    description:
      "Inspect, Operate, Secure. Native Linux, macOS, and Windows desktop workbench with live output optics, Tri-Plane Web Engine, :8790 intercept proxy, and 4-layer gem-dashboard vet security.",
    url: `${WWW_ORIGIN}/gem/`,
    image: `${WWW_ORIGIN}/og-gem-1200x630.png?v=${SOCIAL_CARD_VERSION}`,
    imageAlt:
      "GEM Features and Install social card showing Inspect, Operate, Secure, the Tri-Plane Web Engine, and 4-layer gem-dashboard vet supply-chain security"
  })
});

export const SOCIAL_ROUTE_ALIASES = Object.freeze({
  "/home": "/"
});

export const ROOT_DISCOVERY_MAP = Object.freeze({
  "/llms.txt": {
    upstream: `${DEFAULT_STATIC_MIRROR}/llms.txt`,
    fallback: `${OMR_MIRROR_ORIGIN}/llms.txt`,
    contentType: "text/plain; charset=utf-8",
    cacheSeconds: 3600
  },
  "/llms-full.txt": {
    upstream: `${DEFAULT_STATIC_MIRROR}/llms-full.txt`,
    fallback: `${OMR_MIRROR_ORIGIN}/llms-full.txt`,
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

export function buildRouteJsonLd(routePath) {
  const norm = normalizePathname(routePath);
  const meta = ROUTE_SOCIAL_META[norm] || ROUTE_SOCIAL_META["/"];
  const org = {
    "@type": "ResearchOrganization",
    name: "Nuclide Research",
    url: `${WWW_ORIGIN}/`,
    logo: `${WWW_ORIGIN}/og-image-1200x630.png`,
    sameAs: ["https://github.com/Nicholas-Michael-Kloster"]
  };
  let payload;
  if (norm === "/gem") {
    payload = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "GEM",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS, Windows",
      softwareVersion: "2.6.4",
      url: meta.url,
      image: meta.image,
      description: meta.description,
      publisher: org
    };
  } else if (norm === "/research") {
    payload = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "Operational Metacognition Research Benchmarks & Formal Proofs",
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
  const norm = resolveSocialRoutePath(routePath) || "/";
  const meta = ROUTE_SOCIAL_META[norm] || ROUTE_SOCIAL_META["/"];
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const u = escapeAttr(meta.url);
  const img = escapeAttr(meta.image);
  const alt = escapeAttr(meta.imageAlt);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${u}">`,
    `<meta property="og:site_name" content="Nuclide Research">`,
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

export function buildSocialHeadAppendBlock(routePath) {
  const norm = resolveSocialRoutePath(routePath) || "/";
  const jsonLd = buildRouteJsonLd(norm);
  return [
    FRAME0_DARK_SHELL_STYLE,
    `<script type="application/ld+json">${jsonLd}${SCRIPT_CLOSE_TAG}`
  ].join("\n");
}

export function buildSocialMetaBlock(routePath) {
  return `${buildSocialHeadPrependBlock(routePath)}\n${buildSocialHeadAppendBlock(routePath)}`;
}

export function buildSocialUnfurlHtml(routePath) {
  const norm = resolveSocialRoutePath(routePath) || "/";
  const meta = ROUTE_SOCIAL_META[norm] || ROUTE_SOCIAL_META["/"];
  const t = escapeAttr(meta.title);
  const d = escapeAttr(meta.description);
  const u = escapeAttr(meta.url);
  const prepend = buildSocialHeadPrependBlock(norm);
  const jsonLd = buildRouteJsonLd(norm);
  return (
    '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    `${prepend}\n` +
    `<script type="application/ld+json">${jsonLd}${SCRIPT_CLOSE_TAG}\n` +
    `</head>\n<body>\n<main><h1>${t}</h1><p>${d}</p><p><a href="${u}">${u}</a></p></main>\n</body>\n</html>\n`
  );
}

export function rewriteSocialHeadHtml(html, routePath) {
  const norm = resolveSocialRoutePath(routePath);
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
  const appendBlock = buildSocialHeadAppendBlock(norm);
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
    ""
  );
  return lines.join("\n");
}

export function buildRootSitemapXml(lastmod = "2026-12-25") {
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

export function resolveEdgeRoute(pathname, userAgent, env = {}) {
  const norm = normalizePathname(pathname);
  const mirrorBase = (env.STATIC_MIRROR_ORIGIN || DEFAULT_STATIC_MIRROR).replace(/\/+$/, "");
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
  const socialRoute = resolveSocialRoutePath(routePath) || "/";
  const headers = new Headers(response.headers);
  headers.set("X-Nuclide-Social-Card", socialRoute);
  const prependBlock = buildSocialHeadPrependBlock(socialRoute);
  const appendBlock = buildSocialHeadAppendBlock(socialRoute);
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
      new Response(rewriteSocialHeadHtml(html, socialRoute), {
        status: response.status,
        statusText: response.statusText,
        headers
      })
  );
}

export default {
  async fetch(request, env = {}, _ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return fetch(request);
    }
    const url = new URL(request.url);
    const ua = request.headers.get("User-Agent") || "";
    const route = resolveEdgeRoute(url.pathname, ua, env);

    if (route.kind === "first-party-media") {
      const reqHeaders = new Headers();
      const rangeHdr = request.headers.get("Range");
      if (rangeHdr) reqHeaders.set("Range", rangeHdr);
      const mediaUpstream = appendVersionQuery(route.upstream, url.searchParams.get("v"));
      const mediaResp = await fetch(mediaUpstream, {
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
          "first-party-media",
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
      const cardUpstream = appendVersionQuery(
        route.upstream,
        url.searchParams.get("v"),
        SOCIAL_CARD_VERSION
      );
      const cardResp = await fetch(cardUpstream, { cf: { cacheTtl: 86400 } });
      if (cardResp.ok) {
        const cardHeaders = withSecurityHeaders(
          {
            "Content-Type": "image/png",
            "Access-Control-Allow-Origin": "*",
            "Cross-Origin-Resource-Policy": "cross-origin"
          },
          "social-card-asset",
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
        const body = buildRootSitemapXml(env.SITEMAP_LASTMOD || "2026-12-25");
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
      let upstreamResp = await fetch(spec.upstream, { cf: { cacheTtl: spec.cacheSeconds } });
      if (!upstreamResp.ok && spec.fallback) {
        upstreamResp = await fetch(spec.fallback, { cf: { cacheTtl: spec.cacheSeconds } });
      }
      if (upstreamResp.ok) {
        return new Response(request.method === "HEAD" ? null : upstreamResp.body, {
          status: 200,
          headers: withSecurityHeaders({ "Content-Type": spec.contentType }, "ai-discovery-llms", spec.cacheSeconds)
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

    const originResp = await fetch(request);
    const contentType = originResp.headers.get("content-type") || "";
    const socialRoute = resolveSocialRoutePath(route.path);
    if (
      request.method === "GET" &&
      originResp.ok &&
      contentType.toLowerCase().includes("text/html") &&
      socialRoute
    ) {
      return applySocialCardRewriter(originResp, socialRoute);
    }
    return originResp;
  }
};
