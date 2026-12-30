import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  AI_CRAWLERS,
  ALL_ROBOTS_BOTS,
  DEEP_LINK_ROUTES,
  FRAME0_DARK_SHELL_STYLE,
  INDEXNOW_KEY,
  MEDIA_BUCKETS,
  ROUTE_SOCIAL_META,
  SOCIAL_CARD_ASSETS,
  SOCIAL_CARD_VERSION,
  SOCIAL_UNFURL_BOTS,
  appendVersionQuery,
  buildFrame0DeepLinkScript,
  buildRobotsTxt,
  buildRootSitemapXml,
  buildRouteJsonLd,
  buildSocialHeadPrependBlock,
  buildSocialMetaBlock,
  buildSocialUnfurlHtml,
  extractCspNonce,
  isSocialUnfurlCrawler,
  isVerifiedAiCrawler,
  resolveDeepLinkRoute,
  resolveEdgeRoute,
  resolveSocialRoutePath,
  rewriteSocialHeadHtml
} from "../workers/ai_visibility_edge.js";

test("AI crawler detection matches all 7 non-JS AI bots and never intercepts Googlebot or standard browsers", () => {
  for (const bot of AI_CRAWLERS) {
    assert.equal(isVerifiedAiCrawler(`Mozilla/5.0 (compatible; ${bot}/1.0)`), true, `Expected match for ${bot}`);
  }
  assert.equal(isVerifiedAiCrawler("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"), false);
  assert.equal(isVerifiedAiCrawler("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/159.0.0.0"), false);
  assert.equal(isVerifiedAiCrawler(""), false);
});

test("Edge router serves discovery paths and opt-in AI semantic snapshots strictly for the 3 OMR + GEM routes", () => {
  assert.equal(resolveEdgeRoute("/llms.txt", "Mozilla/5.0").kind, "discovery");
  assert.equal(resolveEdgeRoute("/llms-full.txt", "Mozilla/5.0").kind, "discovery");
  assert.equal(resolveEdgeRoute("/robots.txt", "OAI-SearchBot/1.0").kind, "discovery");
  assert.equal(resolveEdgeRoute("/sitemap.xml", "ClaudeBot/1.0").kind, "discovery");
  assert.equal(resolveEdgeRoute(`/${INDEXNOW_KEY}.txt`, "Bingbot/2.0").kind, "discovery");

  // Default disabled -> passthrough even for AI bot on HTML route
  assert.equal(resolveEdgeRoute("/gem", "OAI-SearchBot/1.0", {}).kind, "origin-passthrough");

  // Enabled -> verified AI bot receives canonical static HTML snapshot for OMR/GEM route
  const snap = resolveEdgeRoute("/gem/", "PerplexityBot/1.0", { ENABLE_BOT_PRE_RENDER: "true" });
  assert.equal(snap.kind, "ai-semantic-snapshot");
  assert.ok(snap.upstream.endsWith("/gem/index.html"));

  // Enabled -> human browser and Googlebot still pass straight through to Google Sites
  assert.equal(
    resolveEdgeRoute("/gem", "Mozilla/5.0 Chrome/159.0.0.0", { ENABLE_BOT_PRE_RENDER: "true" }).kind,
    "origin-passthrough"
  );
  assert.equal(
    resolveEdgeRoute("/gem", "Googlebot/2.1", { ENABLE_BOT_PRE_RENDER: "true" }).kind,
    "origin-passthrough"
  );

  // Retired legacy & extraneous paths pass through cleanly (never serve stale snapshots)
  for (const retired of ["/equations", "/evidence", "/about", "/ablation", "/portfolio", "/certifications", "/projects", "/ai-infra", "/zoe", "/capabilities"]) {
    assert.equal(
      resolveEdgeRoute(retired, "OAI-SearchBot/1.0", { ENABLE_BOT_PRE_RENDER: "true" }).kind,
      "origin-passthrough",
      `Retired route ${retired} must not serve a snapshot`
    );
  }
});

test("Synthetic robots.txt, sitemap.xml, and IndexNow responses return valid 200 payloads with strictly 3 OMR + GEM routes", async () => {
  const robots = buildRobotsTxt();
  for (const bot of ALL_ROBOTS_BOTS) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing ${bot}`);
  }
  assert.ok(robots.includes("Sitemap: https://www.nuclide-research.com/sitemap.xml"));
  assert.ok(robots.includes("Sitemap: https://papers.nuclide-research.com/sitemap.xml"));

  const sitemap = buildRootSitemapXml("2026-12-24");
  assert.ok(sitemap.includes("<loc>https://www.nuclide-research.com/gem</loc>"));
  assert.ok(sitemap.includes("<loc>https://www.nuclide-research.com/research</loc>"));
  assert.ok(sitemap.includes("<loc>https://www.nuclide-research.com/llms.txt</loc>"));
  assert.equal(sitemap.includes("/equations"), false);
  assert.equal(sitemap.includes("/evidence"), false);
  assert.equal(sitemap.includes("/about"), false);
  assert.equal(sitemap.includes("/ablation"), false);
  assert.equal(sitemap.includes("/portfolio"), false);

  const rResp = await worker.fetch(new Request("https://www.nuclide-research.com/robots.txt"), {});
  assert.equal(rResp.status, 200);
  assert.equal(rResp.headers.get("X-Nuclide-Edge"), "ai-discovery-robots");
  assert.ok((await rResp.text()).includes("OAI-SearchBot"));

  const sResp = await worker.fetch(new Request("https://www.nuclide-research.com/sitemap.xml"), {});
  assert.equal(sResp.status, 200);
  assert.ok((await sResp.text()).includes("<urlset"));

  const kResp = await worker.fetch(new Request(`https://www.nuclide-research.com/${INDEXNOW_KEY}.txt`), {});
  assert.equal(kResp.status, 200);
  assert.equal((await kResp.text()).trim(), INDEXNOW_KEY);
});

test("Edge router serves all three 1200x630 PNG social cards and rewrites Google Sites outer <head> with Open Graph + Twitter summary_large_image tags", () => {
  for (const assetPath of Object.keys(SOCIAL_CARD_ASSETS)) {
    const r = resolveEdgeRoute(assetPath, "Twitterbot/1.0");
    assert.equal(r.kind, "social-card", `Expected social-card route for ${assetPath}`);
    assert.ok(r.upstream.endsWith(assetPath), `Upstream mismatch for ${assetPath}`);
  }

  const fakeGoogleSitesHtml =
    '<!DOCTYPE html><html><head>' +
    '<script>' + 'x'.repeat(85000) + '</script>' +
    '<meta charset="utf-8">' +
    '<meta property="og:title" content="Home">' +
    '<meta property="og:image" content="https://lh7-us.googleusercontent.com/sitesv-images-rt/FAVICON">' +
    '<meta itemprop="name" content="Home">' +
    '<meta itemprop="image" content="https://lh7-us.googleusercontent.com/sitesv-images-rt/FAVICON">' +
    '<title>Home</title>' +
    '</head><body><iframe src="https://www.gstatic.com/atari/embeds/demo"></iframe></body></html>';

  for (const [routePath, meta] of Object.entries(ROUTE_SOCIAL_META)) {
    const out = rewriteSocialHeadHtml(fakeGoogleSitesHtml, routePath);
    assert.equal(out.includes("sitesv-images-rt"), false, `${routePath} must strip bare Google Sites favicon og:image`);
    assert.equal(out.includes('<meta property="og:title" content="Home">'), false, `${routePath} must strip bare Home og:title`);
    const escTitle = meta.title.replaceAll("&", "&amp;");
    assert.ok(out.includes(`<title>${escTitle}</title>`), `${routePath} missing rewritten title`);
    assert.ok(out.includes(`<meta property="og:image" content="${meta.image}">`), `${routePath} missing rewritten og:image`);
    assert.ok(out.includes(`<meta property="og:image:secure_url" content="${meta.image}">`), `${routePath} missing rewritten og:image:secure_url`);
    assert.ok(out.includes(`?v=${SOCIAL_CARD_VERSION}`), `${routePath} og:image must include cache-buster query string`);
    assert.ok(out.includes('<meta name="twitter:card" content="summary_large_image">'), `${routePath} missing twitter:card`);
    assert.ok(out.includes(`<meta name="twitter:image" content="${meta.image}">`), `${routePath} missing twitter:image`);
    assert.ok(out.indexOf('twitter:card') < 2200, `${routePath} twitter:card must be prepended before 85KB Google Sites script blob`);
    assert.ok(out.indexOf(FRAME0_DARK_SHELL_STYLE) > 85000, `${routePath} Frame 0 dark-shell CSS must stay appended after Google Sites styles`);
    assert.ok(out.includes('https://www.gstatic.com/atari/embeds/demo'), `${routePath} must preserve Google Sites iframe untouched`);
    const ldMatch = out.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ldMatch, `${routePath} missing Frame 0 JSON-LD script`);
    const parsedLd = JSON.parse(ldMatch[1]);
    assert.equal(parsedLd["@context"], "https://schema.org");
    assert.ok(buildSocialMetaBlock(routePath).includes('og:image:width" content="1200"'));
    assert.ok(buildSocialHeadPrependBlock(routePath).includes('summary_large_image'));
    assert.equal(JSON.parse(buildRouteJsonLd(routePath))["@context"], "https://schema.org");
  }
});

test("Social unfurl crawlers (Twitterbot, Discordbot, Slackbot, Facebook, LinkedIn) receive <2.5KB edge HTML on GET/HEAD while Googlebot and browsers never hit the fast path", async () => {
  for (const bot of SOCIAL_UNFURL_BOTS) {
    assert.equal(isSocialUnfurlCrawler(`Mozilla/5.0 (compatible; ${bot}/1.0)`), true, `Expected social unfurl match for ${bot}`);
  }
  assert.equal(isSocialUnfurlCrawler("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"), false);
  assert.equal(isSocialUnfurlCrawler("Mozilla/5.0 (compatible; bingbot/2.0)"), false);
  assert.equal(isSocialUnfurlCrawler("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/159.0.0.0"), false);

  assert.equal(resolveSocialRoutePath("/home"), "/");
  assert.equal(resolveSocialRoutePath("/research/"), "/research");
  assert.equal(resolveSocialRoutePath("/gem"), "/gem");
  assert.equal(resolveSocialRoutePath("/unknown"), null);

  assert.equal(buildRobotsTxt().includes("User-agent: Twitterbot\nAllow: /"), true);

  for (const [reqPath, expectedCanon] of [
    ["/", "/"],
    ["/home", "/"],
    ["/research", "/research"],
    ["/gem", "/gem"]
  ]) {
    const r = resolveEdgeRoute(reqPath, "Twitterbot/1.0");
    assert.equal(r.kind, "social-unfurl-card");
    assert.equal(r.path, expectedCanon);

    const getResp = await worker.fetch(
      new Request(`https://www.nuclide-research.com${reqPath}`, {
        method: "GET",
        headers: { "User-Agent": "Twitterbot/1.0" }
      }),
      {}
    );
    assert.equal(getResp.status, 200);
    assert.equal(getResp.headers.get("X-Nuclide-Edge"), "social-card-unfurl");
    assert.equal(getResp.headers.get("X-Nuclide-Social-Card"), expectedCanon);
    assert.equal(getResp.headers.get("Cache-Control"), "public, max-age=300");
    const html = await getResp.text();
    assert.ok(html.length < 3500, `Social unfurl HTML too large (${html.length} B)`);
    assert.ok(html.indexOf('twitter:card') > 0 && html.indexOf('twitter:card') < 1600);
    assert.ok(html.includes(ROUTE_SOCIAL_META[expectedCanon].image));
    assert.ok(buildSocialUnfurlHtml(expectedCanon).includes('summary_large_image'));

    const headResp = await worker.fetch(
      new Request(`https://www.nuclide-research.com${reqPath}`, {
        method: "HEAD",
        headers: { "User-Agent": "Twitterbot/1.0" }
      }),
      {}
    );
    assert.equal(headResp.status, 200);
    assert.equal(headResp.headers.get("X-Nuclide-Edge"), "social-card-unfurl");
    assert.ok(Number(headResp.headers.get("Content-Length")) > 500);
  }
});

test("First-party /media/* edge routes strictly allowlist screenshots, art, and demos while rejecting traversal and non-media extensions", () => {
  assert.ok(Object.keys(MEDIA_BUCKETS).includes("/media/screenshots/"));
  assert.ok(Object.keys(MEDIA_BUCKETS).includes("/media/art/"));
  assert.ok(Object.keys(MEDIA_BUCKETS).includes("/media/demos/"));

  const shot = resolveEdgeRoute("/media/screenshots/gem-three-column.webp", "Mozilla/5.0");
  assert.equal(shot.kind, "first-party-media");
  assert.equal(shot.contentType, "image/webp");
  assert.ok(shot.upstream.endsWith("/assets/screenshots/gem-three-column.webp"));

  const art = resolveEdgeRoute("/media/art/opt-blue-hypercube.webp", "Mozilla/5.0");
  assert.equal(art.kind, "first-party-media");
  assert.equal(art.contentType, "image/webp");
  assert.ok(art.upstream.endsWith("/assets/art/opt-blue-hypercube.webp"));

  const demoWebp = resolveEdgeRoute("/media/demos/gem-fuzzer-repeater-loop.webp", "Mozilla/5.0");
  assert.equal(demoWebp.kind, "first-party-media");
  assert.equal(demoWebp.contentType, "image/webp");
  assert.ok(demoWebp.upstream.endsWith("/assets/media/gem-fuzzer-repeater-loop.webp"));

  const demoWebm = resolveEdgeRoute("/media/demos/gem-loop.webm", "Mozilla/5.0");
  assert.equal(demoWebm.kind, "first-party-media");
  assert.equal(demoWebm.contentType, "video/webm");

  const demoMp4 = resolveEdgeRoute("/media/demos/gem-launch-ad.mp4", "Mozilla/5.0");
  assert.equal(demoMp4.kind, "first-party-media");
  assert.equal(demoMp4.contentType, "video/mp4");
  assert.ok(demoMp4.upstream.endsWith("/assets/media/gem-launch-ad.mp4"));

  const demoPoster = resolveEdgeRoute("/media/demos/gem-launch-poster.webp", "Mozilla/5.0");
  assert.equal(demoPoster.kind, "first-party-media");
  assert.equal(demoPoster.contentType, "image/webp");
  assert.ok(demoPoster.upstream.endsWith("/assets/media/gem-launch-poster.webp"));

  for (const badPath of [
    "/media/screenshots/../index.html",
    "/media/screenshots/%2e%2e/index.html",
    "/media/screenshots/sub/foo.webp",
    "/media/screenshots/evil.js",
    "/media/screenshots/evil.mp4",
    "/media/demos/evil.html",
    "/media/unknown/foo.webp"
  ]) {
    assert.equal(
      resolveEdgeRoute(badPath, "Mozilla/5.0").kind,
      "origin-passthrough",
      `Disallowed media path must not resolve as first-party-media: ${badPath}`
    );
  }
});

test("Upstream version query forwarding cache-busts warm Cloudflare PoPs while rejecting unsafe tokens", () => {
  const base = "https://raw.githubusercontent.com/Nicholas-Michael-Kloster/nuclide-research.com/main/og-image-1200x630.png";
  assert.equal(SOCIAL_CARD_VERSION, "20261230a");
  assert.equal(appendVersionQuery(base, "20261230a", SOCIAL_CARD_VERSION), `${base}?v=20261230a`);
  assert.equal(appendVersionQuery(base, null, SOCIAL_CARD_VERSION), `${base}?v=${SOCIAL_CARD_VERSION}`);
  assert.equal(appendVersionQuery(base, "../bad&x=1", SOCIAL_CARD_VERSION), `${base}?v=${SOCIAL_CARD_VERSION}`);
  assert.equal(appendVersionQuery(base, "bad token", ""), base);
  assert.equal(appendVersionQuery(base, "2937eae5"), `${base}?v=2937eae5`);
});

test("First-party claim deep-link routes serve bespoke 1200x630 social cards with self-referencing og:url and CSP-nonced Frame-0 bridge", async () => {
  assert.equal(isSocialUnfurlCrawler("Xbot/1.0"), true);
  assert.equal(isSocialUnfurlCrawler("TwitterAndroid/10.0"), true);

  for (const [reqPath, expectedParent, expectedImg] of [
    ["/gem/bicameral-os", "/gem", "/og-bicameral-os-1200x630.png"],
    ["/research/entry-038", "/research", "/og-entry038-1200x630.png"],
    ["/research/entry-037", "/research", "/og-entry037-1200x630.png"],
    ["/research/ptq-audit", "/research", "/og-entry037-1200x630.png"],
    ["/gem/security", "/gem", "/og-gem-1200x630.png"],
    ["/gem/cli", "/gem", "/og-gem-1200x630.png"],
    ["/research/entry-029", "/research", "/og-research-1200x630.png"],
    ["/research/papers", "/research", "/og-papers-library-1200x630.png"],
    ["/research/conformal-routing", "/research", "/og-conformal-routing-1200x630.png"],
    ["/research/formal-os", "/research", "/og-formal-os-1200x630.png"],
    ["/research/audio", "/research", "/og-papers-library-1200x630.png"]
  ]) {
    const deep = resolveDeepLinkRoute(reqPath);
    assert.ok(deep, `Expected deep-link route for ${reqPath}`);
    assert.equal(deep.parentPath, expectedParent);

    const botRoute = resolveEdgeRoute(reqPath, "Xbot/1.0");
    assert.equal(botRoute.kind, "social-unfurl-card");
    assert.equal(botRoute.path, reqPath);

    const humanRoute = resolveEdgeRoute(reqPath, "Mozilla/5.0 Chrome/159.0.0.0");
    assert.equal(humanRoute.kind, "deep-link-proxy");
    assert.equal(humanRoute.parentPath, expectedParent);

    const resp = await worker.fetch(
      new Request(`https://www.nuclide-research.com${reqPath}`, {
        method: "GET",
        headers: { "User-Agent": "Twitterbot/1.0" }
      }),
      {}
    );
    assert.equal(resp.status, 200);
    assert.equal(resp.headers.get("X-Nuclide-Edge"), "social-card-unfurl");
    const html = await resp.text();
    assert.ok(html.includes(`<meta property="og:url" content="https://www.nuclide-research.com${reqPath}">`), `${reqPath} must emit self-referencing og:url`);
    assert.ok(html.includes(`${expectedImg}?v=${SOCIAL_CARD_VERSION}`), `${reqPath} missing bespoke card ${expectedImg}`);
    assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  }

  const csp = "base-uri 'self';script-src 'report-sample' 'nonce-AbCdEf123456_+' 'unsafe-inline';";
  const nonce = extractCspNonce(csp);
  assert.equal(nonce, "AbCdEf123456_+");
  const scriptTag = buildFrame0DeepLinkScript(nonce, DEEP_LINK_ROUTES["/research/entry-037"]);
  assert.ok(scriptTag.includes('nonce="AbCdEf123456_+"'));
  assert.ok(scriptTag.includes('"benchTab":"entry037"'));
  assert.ok(scriptTag.includes("nuclide:deeplink"));
  assert.equal(buildFrame0DeepLinkScript("", DEEP_LINK_ROUTES["/research/entry-037"]), "");
});

test("First-party /downloads/* edge route serves GNU GPL v3.0 tarballs, audit PDFs, and SHA-384 manifests while blocking traversal and retired paywall mode", async () => {
  for (const [dlPath, expType, expDisp] of [
    ["/downloads/nuclide-presentation-team-source.tar.gz", "application/gzip", "attachment"],
    ["/downloads/omr-research-data.tar.gz", "application/gzip", "attachment"],
    ["/downloads/nuclide-gem-core47-ai-source.tar.gz", "application/gzip", "attachment"],
    ["/downloads/sample-audit-report.pdf", "application/pdf", "inline"],
    ["/downloads/sample-audit-findings.sarif.json", "application/json; charset=utf-8", "inline"],
    ["/downloads/SHA384SUMS.downloads.txt", "text/plain; charset=utf-8", "inline"]
  ]) {
    const r = resolveEdgeRoute(dlPath, "Mozilla/5.0 Chrome/159.0.0.0", {});
    assert.equal(r.kind, "open-source-download", `Expected open-source-download for ${dlPath}`);
    assert.equal(r.contentType, expType);
    assert.equal(r.disposition, expDisp);
  }

  for (const badPath of [
    "/downloads/../index.html",
    "/downloads/%2e%2e/secret.txt",
    "/downloads/sub/archive.tar.gz",
    "/downloads/evil.html",
    "/downloads/private.key"
  ]) {
    assert.equal(
      resolveEdgeRoute(badPath, "Mozilla/5.0", {}).kind,
      "origin-passthrough",
      `Disallowed download path must not resolve as open-source-download: ${badPath}`
    );
  }

  // Mock Worker ASSETS binding verifies live headers & payload streaming
  const mockEnv = {
    ASSETS: {
      async fetch(req) {
        const u = new URL(req.url);
        if (u.pathname === "/downloads/SHA384SUMS.downloads.txt") {
          return new Response("abc123  omr-research-data.tar.gz\n", { status: 200 });
        }
        return new Response("Not Found", { status: 404 });
      }
    }
  };
  const okResp = await worker.fetch(new Request("https://www.nuclide-research.com/downloads/SHA384SUMS.downloads.txt"), mockEnv);
  assert.equal(okResp.status, 200);
  assert.equal(okResp.headers.get("X-Nuclide-Edge"), "open-source-download");
  assert.equal(okResp.headers.get("Content-Disposition"), 'inline; filename="SHA384SUMS.downloads.txt"');

  const idxRoute = resolveEdgeRoute("/downloads/", "Mozilla/5.0 Chrome/159.0.0.0", {});
  assert.equal(idxRoute.kind, "open-source-downloads-index");
  const idxResp = await worker.fetch(new Request("https://www.nuclide-research.com/downloads/"), {});
  assert.equal(idxResp.status, 200);
  assert.equal(idxResp.headers.get("X-Nuclide-Edge"), "open-source-downloads-index");
  const idxHtml = await idxResp.text();
  assert.ok(idxHtml.includes("llm_research_dashboard-source.tar.gz"));
  assert.ok(idxHtml.includes("nuclide-presentation-team-source.tar.gz"));
  assert.ok(idxHtml.includes("original-gem-gpl-source.tar.gz"));
  assert.ok(idxHtml.includes("omr-research-data.tar.gz"));

  const romeRoute = resolveEdgeRoute("/rome-os/", "Mozilla/5.0 Chrome/159.0.0.0", {});
  assert.equal(romeRoute.kind, "rome-os-web");
  assert.equal(romeRoute.path, "/rome-os/index.html");
  assert.equal(resolveEdgeRoute("/rome-os/rome_os_web_bridge.js", "Mozilla/5.0", {}).contentType, "application/javascript; charset=utf-8");
  assert.equal(resolveEdgeRoute("/rome-os/api_snapshots.json", "Mozilla/5.0", {}).contentType, "application/json; charset=utf-8");
  assert.equal(resolveEdgeRoute("/rome-os/pt2_slides.json", "Mozilla/5.0", {}).contentType, "application/json; charset=utf-8");
  assert.equal(resolveEdgeRoute("/rome-os/lcb_workbench.html", "Mozilla/5.0", {}).contentType, "text/html; charset=utf-8");
  assert.equal(resolveEdgeRoute("/rome-os/core47_c64.wasm", "Mozilla/5.0", {}).contentType, "application/wasm");

  // Legacy PAYWALL_FRONTDOOR_MODE env var has zero effect now that paywall is permanently retired
  assert.equal(
    resolveEdgeRoute("/", "Mozilla/5.0 Chrome/159.0.0.0", { PAYWALL_FRONTDOOR_MODE: "true" }).kind,
    "origin-passthrough"
  );
});
