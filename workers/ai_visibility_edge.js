/**
 * Nuclide Research - AI Visibility & Edge Discovery Cloudflare Worker
 *
 * Serves root AI & search discovery files directly on https://www.nuclide-research.com/
 * for the focused 3-route Researching LLMs with GEM portal:
 *   - /llms.txt
 *   - /llms-full.txt
 *   - /robots.txt
 *   - /sitemap.xml
 *   - /nuclide-indexnow-2026-4a9c7e1b8f0d.txt
 */

export const INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d";
export const OMR_MIRROR_ORIGIN = "https://omr.nuclide-research.com";
export const WWW_ORIGIN = "https://www.nuclide-research.com";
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

export const ALL_ROBOTS_BOTS = Object.freeze([
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Googlebot",
  "Applebot-Extended"
]);

export const CANONICAL_HTML_ROUTES = Object.freeze({
  "/": "index.html",
  "/research": "research/index.html",
  "/gem": "gem/index.html"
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

export function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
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

export function buildRootSitemapXml(lastmod = "2026-12-24") {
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
  if (Object.prototype.hasOwnProperty.call(ROOT_DISCOVERY_MAP, norm)) {
    return { kind: "discovery", path: norm, spec: ROOT_DISCOVERY_MAP[norm] };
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

export default {
  async fetch(request, env = {}, _ctx) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return fetch(request);
    }
    const url = new URL(request.url);
    const ua = request.headers.get("User-Agent") || "";
    const route = resolveEdgeRoute(url.pathname, ua, env);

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
        const body = buildRootSitemapXml(env.SITEMAP_LASTMOD || "2026-12-24");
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

    return fetch(request);
  }
};
