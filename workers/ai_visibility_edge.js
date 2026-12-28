/**
 * Nuclide Research - Edge Static Site & Direct Downloads Worker
 *
 * Serves https://www.nuclide-research.com/ directly from Cloudflare Worker Assets:
 *   - Single dark maroon and gray front-page download layout (/index.html + /luxury.css)
 *   - Direct release and source downloads under /downloads/<filename>
 *   - Favicons, 1200x630 Open Graph card, /robots.txt, /sitemap.xml, /llms.txt, /llms-full.txt
 *   - Strict CSP, zero external CDNs, zero paywalls
 */

export const INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d";
export const WWW_ORIGIN = "https://www.nuclide-research.com";
export const PAPERS_HUB_ORIGIN = "https://papers.nuclide-research.com";

export const SAFE_DOWNLOAD_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

export const STATIC_FILES = Object.freeze({
  "/luxury.css": { contentType: "text/css; charset=utf-8", cache: 3600 },
  "/site.webmanifest": { contentType: "application/manifest+json; charset=utf-8", cache: 3600 },
  "/assets/fonts/google-sans-flex.woff2": { contentType: "font/woff2", cache: 31536000 },
  "/favicon.svg": { contentType: "image/svg+xml; charset=utf-8", cache: 86400 },
  "/favicon.ico": { contentType: "image/x-icon", cache: 86400 },
  "/favicon-16x16.png": { contentType: "image/png", cache: 86400 },
  "/favicon-32x32.png": { contentType: "image/png", cache: 86400 },
  "/apple-touch-icon.png": { contentType: "image/png", cache: 86400 },
  "/android-chrome-192x192.png": { contentType: "image/png", cache: 86400 },
  "/android-chrome-512x512.png": { contentType: "image/png", cache: 86400 },
  "/maskable-icon-512x512.png": { contentType: "image/png", cache: 86400 },
  "/og-image-1200x630.png": { contentType: "image/png", cache: 86400 },
  "/og-gem-1200x630.png": { contentType: "image/png", cache: 86400 },
  "/og-research-1200x630.png": { contentType: "image/png", cache: 86400 },
  "/robots.txt": { contentType: "text/plain; charset=utf-8", cache: 3600 },
  "/sitemap.xml": { contentType: "application/xml; charset=utf-8", cache: 3600 },
  "/llms.txt": { contentType: "text/markdown; charset=utf-8", cache: 3600 },
  "/llms-full.txt": { contentType: "text/markdown; charset=utf-8", cache: 3600 },
  [`/${INDEXNOW_KEY}.txt`]: { contentType: "text/plain; charset=utf-8", cache: 86400 }
});

export const DOWNLOAD_CONTENT_TYPES = Object.freeze({
  ".deb": "application/vnd.debian.binary-package",
  ".dmg": "application/x-apple-diskimage",
  ".whl": "application/octet-stream",
  ".gz": "application/gzip",
  ".zip": "application/zip",
  ".gempack": "application/zip",
  ".npz": "application/octet-stream",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".sh": "text/x-shellscript; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".prg": "application/octet-stream",
  ".d64": "application/octet-stream"
});

export const PAGE_CSP =
  "default-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; " +
  "script-src 'none'; connect-src 'none'; object-src 'none'; base-uri 'self'; " +
  "form-action 'none'; frame-ancestors 'none'";

export function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function resolveDownloadContentType(filename) {
  const lower = filename.toLowerCase();
  for (const [ext, ct] of Object.entries(DOWNLOAD_CONTENT_TYPES)) {
    if (lower.endsWith(ext)) return ct;
  }
  return "application/octet-stream";
}

export function resolveEdgeRoute(pathname) {
  const norm = normalizePathname(pathname);

  if (Object.prototype.hasOwnProperty.call(STATIC_FILES, norm)) {
    return { kind: "static-asset", path: norm, spec: STATIC_FILES[norm] };
  }

  if (norm.startsWith("/downloads/")) {
    const filename = norm.slice("/downloads/".length);
    if (!filename.includes("/") && !filename.includes("..") && SAFE_DOWNLOAD_RE.test(filename)) {
      return {
        kind: "download",
        path: norm,
        filename,
        contentType: resolveDownloadContentType(filename)
      };
    }
    return { kind: "not-found", path: norm };
  }

  if (norm === "/" || norm === "/index.html") {
    return { kind: "home", path: "/index.html" };
  }

  // Collapse legacy subroutes (/gem, /research, /buy, /pricing, etc.) cleanly to front page
  if (norm === "/gem" || norm === "/research" || norm === "/buy" || norm === "/pricing") {
    return { kind: "redirect-home", path: norm };
  }

  return { kind: "home", path: "/index.html" };
}

async function fetchAsset(env, assetPath, request) {
  if (!env || !env.ASSETS || typeof env.ASSETS.fetch !== "function") {
    return null;
  }
  const reqHeaders = new Headers();
  const rangeHdr = request && request.headers ? request.headers.get("Range") : null;
  if (rangeHdr) reqHeaders.set("Range", rangeHdr);
  const resp = await env.ASSETS.fetch(
    new Request(`https://assets.local${assetPath}`, {
      method: "GET",
      headers: reqHeaders
    })
  );
  if (resp && (resp.ok || resp.status === 206)) {
    return resp;
  }
  return null;
}

export default {
  async fetch(request, env = {}) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const url = new URL(request.url);
    const route = resolveEdgeRoute(url.pathname);

    if (route.kind === "redirect-home") {
      return Response.redirect(`${WWW_ORIGIN}/`, 301);
    }

    if (route.kind === "not-found") {
      return new Response("Not Found", { status: 404 });
    }

    if (route.kind === "home") {
      const asset = await fetchAsset(env, "/index.html", request);
      if (!asset) {
        return new Response("Site asset unavailable", { status: 503 });
      }
      const headers = new Headers({
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": PAGE_CSP,
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "X-Nuclide-Edge": "direct-home"
      });
      return new Response(request.method === "HEAD" ? null : asset.body, {
        status: 200,
        headers
      });
    }

    if (route.kind === "static-asset") {
      const asset = await fetchAsset(env, route.path, request);
      if (!asset) {
        return new Response("Not Found", { status: 404 });
      }
      const headers = new Headers({
        "Content-Type": route.spec.contentType,
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Cache-Control":
          route.spec.cache >= 31536000
            ? "public, max-age=31536000, immutable"
            : `public, max-age=${route.spec.cache}`,
        "X-Nuclide-Edge": "static-asset"
      });
      const cl = asset.headers.get("Content-Length");
      if (cl) headers.set("Content-Length", cl);
      return new Response(request.method === "HEAD" ? null : asset.body, {
        status: 200,
        headers
      });
    }

    if (route.kind === "download") {
      const asset = await fetchAsset(env, route.path, request);
      if (!asset) {
        return new Response("Not Found", { status: 404 });
      }
      const lower = route.filename.toLowerCase();
      const inlineOk = lower.endsWith(".pdf") || lower.endsWith(".txt") || lower.endsWith(".html");
      const headers = new Headers({
        "Content-Type": route.contentType,
        "Content-Disposition": inlineOk
          ? `inline; filename="${route.filename}"`
          : `attachment; filename="${route.filename}"`,
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=86400",
        "X-Nuclide-Edge": "direct-download"
      });
      const cr = asset.headers.get("Content-Range");
      if (cr) headers.set("Content-Range", cr);
      const cl = asset.headers.get("Content-Length");
      if (cl) headers.set("Content-Length", cl);
      return new Response(request.method === "HEAD" ? null : asset.body, {
        status: asset.status,
        headers
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};
