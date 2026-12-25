import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  AI_CRAWLERS,
  ALL_ROBOTS_BOTS,
  INDEXNOW_KEY,
  buildRobotsTxt,
  buildRootSitemapXml,
  isVerifiedAiCrawler,
  resolveEdgeRoute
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
  assert.equal(robots.includes("papers.nuclide-research.com"), false, "robots.txt must not reference legacy papers subdomain");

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
