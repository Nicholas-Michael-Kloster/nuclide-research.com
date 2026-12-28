import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  INDEXNOW_KEY,
  resolveEdgeRoute
} from "../workers/ai_visibility_edge.js";

test("edge router serves home directly, collapses subroutes to home, and validates /downloads/ filenames", () => {
  assert.equal(resolveEdgeRoute("/").kind, "home");
  assert.equal(resolveEdgeRoute("/index.html").kind, "home");
  assert.equal(resolveEdgeRoute("/gem").kind, "redirect-home");
  assert.equal(resolveEdgeRoute("/research").kind, "redirect-home");
  assert.equal(resolveEdgeRoute("/buy").kind, "redirect-home");
  assert.equal(resolveEdgeRoute("/luxury.css").kind, "static-asset");
  assert.equal(resolveEdgeRoute("/robots.txt").kind, "static-asset");
  assert.equal(resolveEdgeRoute("/sitemap.xml").kind, "static-asset");
  assert.equal(resolveEdgeRoute("/llms.txt").kind, "static-asset");
  assert.equal(resolveEdgeRoute(`/${INDEXNOW_KEY}.txt`).kind, "static-asset");

  const dl = resolveEdgeRoute("/downloads/llm-research-dashboard_2.8.0_all.deb");
  assert.equal(dl.kind, "download");
  assert.equal(dl.filename, "llm-research-dashboard_2.8.0_all.deb");
  assert.equal(dl.contentType, "application/vnd.debian.binary-package");

  assert.equal(resolveEdgeRoute("/downloads/../secret.txt").kind, "not-found");
  assert.equal(resolveEdgeRoute("/downloads/nested/file.zip").kind, "not-found");
});

test("worker serves index.html with strict CSP and /downloads/ with Content-Disposition", async () => {
  const mockEnv = {
    ASSETS: {
      async fetch(req) {
        const p = new URL(req.url).pathname;
        if (p === "/index.html") {
          return new Response("<!doctype html><html><body>Nuclide Research |||</body></html>", { status: 200 });
        }
        if (p === "/downloads/test.tar.gz") {
          return new Response("archive-bytes", { status: 200, headers: { "Content-Length": "13" } });
        }
        return new Response("Not Found", { status: 404 });
      }
    }
  };

  const homeResp = await worker.fetch(new Request("https://www.nuclide-research.com/"), mockEnv);
  assert.equal(homeResp.status, 200);
  assert.ok((homeResp.headers.get("Content-Security-Policy") || "").includes("script-src 'none'"));
  assert.equal(homeResp.headers.get("X-Nuclide-Edge"), "direct-home");

  const dlResp = await worker.fetch(new Request("https://www.nuclide-research.com/downloads/test.tar.gz"), mockEnv);
  assert.equal(dlResp.status, 200);
  assert.equal(dlResp.headers.get("Content-Disposition"), 'attachment; filename="test.tar.gz"');
  assert.equal(dlResp.headers.get("X-Nuclide-Edge"), "direct-download");

  const redirResp = await worker.fetch(new Request("https://www.nuclide-research.com/gem"), mockEnv);
  assert.equal(redirResp.status, 301);
  assert.equal(redirResp.headers.get("Location"), "https://www.nuclide-research.com/");
});
