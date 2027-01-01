#!/usr/bin/env python3
"""Export the authentic GEM / Rome OS v2.0 desktop from local :8774 for public web deployment.

Produces a sanitized, zero-PII, zero-CDN static bundle inside gitignored
`workers/edge-assets/rome-os/` served live at:
  https://www.nuclide-research.com/rome-os/

What this script does:
  1. Fetches the real live GEM / Rome OS v2.0 HTML document from http://127.0.0.1:8774/.
  2. Snapshots safe read-only /api/* JSON & HTML endpoints (excluding private local drawers,
     secrets, or host-mutating routes) into `api_snapshots.json` and `lcb_workbench.html`.
  3. Strictly sanitizes all local paths (/home/cowboy, /media/cowboy), loopback links
     (127.0.0.1:8770/8780), private keys/tokens, and replaces /api/rome/drawer with a clean
     public open-source notice.
  4. Injects `rome_os_web_bridge.js` ahead of Rome OS's runtime so every GET/POST `/api/*`
     call resolves smoothly offline/at the Cloudflare edge without needing a local Python daemon.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
import shutil
import urllib.request

TOOLS_DIR = Path(__file__).resolve().parent
REPO_ROOT = TOOLS_DIR.parent
OUT_DIR = REPO_ROOT / "workers" / "edge-assets" / "rome-os"
WASM_SRC = Path("/home/cowboy/research/nuclide-gem-core47-ai/wasm/core47_c64.wasm")
ROME_ORIGIN = "http://127.0.0.1:8774"

SECRET_PATTERNS = (
    re.compile(r"AIza[0-9A-Za-z_-]{35}"),
    re.compile(r"sk-(?:proj-|ant-)?[A-Za-z0-9_-]{24,}"),
    re.compile(r"gh[pousr]_[A-Za-z0-9]{30,}"),
    re.compile(r"github_pat_[A-Za-z0-9_]{40,}"),
    re.compile(r"-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----"),
)

# Safe read-only GET API endpoints to snapshot from live :8774 (base path -> query URL)
SAFE_JSON_ENDPOINTS: list[tuple[str, str]] = [
    ("/api/health", "/api/health"),
    ("/api/rome/atari/blitter", "/api/rome/atari/blitter"),
    ("/api/rome/atari/gemdos", "/api/rome/atari/gemdos"),
    ("/api/rome/atari/xhdi-unix", "/api/rome/atari/xhdi-unix"),
    ("/api/rome/atari/codecs", "/api/rome/atari/codecs?q=&limit=8"),
    ("/api/rome/atari/status", "/api/rome/atari/status"),
    ("/api/rome/cern/audit-bench", "/api/rome/cern/audit-bench?crossings=16"),
    ("/api/rome/cern/lcb-c68-receipts", "/api/rome/cern/lcb-c68-receipts?byte=0x79"),
    ("/api/rome/cern/metacog", "/api/rome/cern/metacog"),
    ("/api/rome/cern/status", "/api/rome/cern/status"),
    ("/api/rome/cern/wave-corpus", "/api/rome/cern/wave-corpus"),
    ("/api/rome/cern/docs", "/api/rome/cern/docs?q=&complexity=&limit=35"),
    ("/api/rome/cern/findings", "/api/rome/cern/findings?q="),
    ("/api/rome/cern/hci", "/api/rome/cern/hci?mode=live&index=0&seed=42&field=2.0&tau=0.12&recoil=1&fault=0"),
    ("/api/rome/cern/lcb-consensus", "/api/rome/cern/lcb-consensus?limit=10&tau=0.12"),
    ("/api/rome/cern/lcb-llm", "/api/rome/cern/lcb-llm?limit=10&tau=0.12&inject_fault=0"),
    ("/api/rome/fleet", "/api/rome/fleet"),
    ("/api/rome/freegem", "/api/rome/freegem"),
    ("/api/rome/gem-sunburst", "/api/rome/gem-sunburst"),
    ("/api/rome/gem4/demo", "/api/rome/gem4/demo"),
    ("/api/rome/gem4/status", "/api/rome/gem4/status"),
    ("/api/rome/gem4/formulas", "/api/rome/gem4/formulas"),
    ("/api/rome/gem4/cellarray", "/api/rome/gem4/cellarray?rows=8&cols=12"),
    ("/api/rome/gemz-os/status", "/api/rome/gemz-os/status"),
    ("/api/rome/knowledgeset", "/api/rome/knowledgeset?q=&limit=16"),
    ("/api/rome/merged/bridges", "/api/rome/merged/bridges"),
    ("/api/rome/merged/hdl", "/api/rome/merged/hdl"),
    ("/api/rome/merged/status", "/api/rome/merged/status"),
    ("/api/rome/metacog/bar0-stream", "/api/rome/metacog/bar0-stream?tau=0.12&band_lo=0.05&band_hi=0.80&limit=10"),
    ("/api/rome/metacog/consensus", "/api/rome/metacog/consensus?tau=0.12&live_peers=0"),
    ("/api/rome/pixel", "/api/rome/pixel"),
    ("/api/rome/pt2/decks", "/api/rome/pt2/decks"),
    ("/api/rome/silicon", "/api/rome/silicon"),
    ("/api/rome/symbiote", "/api/rome/symbiote"),
    ("/api/rome/symbiote/apps", "/api/rome/symbiote/apps?q=&limit=40"),
    ("/api/rome/token-flip", "/api/rome/token-flip"),
    ("/api/rome/weights/session-spine", "/api/rome/weights/session-spine"),
    ("/api/rome/zoeverse", "/api/rome/zoeverse?realm=stem"),
    ("/api/rome/braille", "/api/rome/braille?template=zoe"),
    ("/api/rome/headlamp", "/api/rome/headlamp?pod=1&bright=80"),
    ("/api/rome/metacog/visual", "/api/rome/metacog/visual?source=bar0&tau=0.12&band_lo=0.05&band_hi=0.80"),
    ("/api/rome/pixel/preview", "/api/rome/pixel/preview?preset=rome&theme=obsidian"),
    ("/api/rome/gem4/cpx", "/api/rome/gem4/cpx?cpx=color"),
    ("/api/rome/cern/exposure", "/api/rome/cern/exposure?mode=live&index=0&seed=42&field=2.0&tau=0.12&recoil=1&fault=0"),
]


def sanitize_text(text: str) -> str:
    """Strip host-specific user paths, loopback desktop links, and check for secrets."""
    out = text
    out = out.replace("http://127.0.0.1:8774/", "https://www.nuclide-research.com/rome-os/")
    out = out.replace("http://127.0.0.1:8774", "https://www.nuclide-research.com/rome-os")
    out = out.replace("http://127.0.0.1:8770/", "https://www.nuclide-research.com/")
    out = out.replace("http://127.0.0.1:8780/", "https://www.nuclide-research.com/")
    out = out.replace("http://127.0.0.1:8770", "https://www.nuclide-research.com")
    out = out.replace("http://127.0.0.1:8780", "https://www.nuclide-research.com")
    out = out.replace("127.0.0.1:8780", "www.nuclide-research.com")
    out = out.replace("127.0.0.1:8774", "www.nuclide-research.com/rome-os")
    out = out.replace("usb loopback :8774", "Public Web Edge")
    out = out.replace("/home/cowboy/.zoe/nick_drawer.json", "$HOME/.zoe/public_drawer.json")
    out = out.replace("/home/cowboy/.zoe/", "$HOME/.zoe/")
    out = out.replace("/home/cowboy/research/", "$HOME/research/")
    out = out.replace("/media/cowboy/research/", "/research/")
    out = out.replace("/home/cowboy/", "$HOME/")
    out = out.replace("/media/cowboy/", "/media/")
    out = out.replace("v2.0 Unified &middot; Loopback :8774", "v2.0 Unified &middot; Public GNU GPL v3.0")
    out = out.replace("v2.0 Unified · Loopback :8774", "v2.0 Unified · Public GNU GPL v3.0")
    out = out.replace("Live Python Engine (127.0.0.1)", "Public Web Edge · GNU GPL v3.0")
    out = out.replace("window.open('/phone','_blank')", "window.open('https://www.nuclide-research.com/downloads/','_blank')")
    out = out.replace('href="/phone"', 'href="https://www.nuclide-research.com/downloads/"')
    out = out.replace("Open Mobile Phone App (/phone)", "Open Free Downloads (/downloads/)")
    out = out.replace("\u2014", " - ")
    for rx in SECRET_PATTERNS:
        m = rx.search(out)
        if m:
            raise RuntimeError(f"Secret-like token detected during Rome OS web export: {m.group(0)[:16]}...")
    return out


def fetch_url(path: str, timeout: float = 4.0) -> tuple[int, str, bytes]:
    req = urllib.request.Request(f"{ROME_ORIGIN}{path}", headers={"User-Agent": "NuclideRomeExporter/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.headers.get("Content-Type", ""), resp.read()


def fetch_post_json(path: str, payload: dict, timeout: float = 4.0) -> dict | None:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        f"{ROME_ORIGIN}{path}",
        data=data,
        headers={"Content-Type": "application/json", "User-Agent": "NuclideRomeExporter/1.0"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8", errors="ignore"))
    except Exception:
        return None


BRIDGE_JS = r"""/* Nuclide Research ||| · Rome OS v2.0 Static Edge Bridge (Public GPL-3.0 Web Mode) */
(function () {
  "use strict";

  var origFetch = window.fetch.bind(window);
  var ASSET_BASE = "/rome-os/";
  var snapshotsPromise = null;
  var pt2SlidesPromise = null;

  function loadSnapshots() {
    if (!snapshotsPromise) {
      snapshotsPromise = origFetch(ASSET_BASE + "api_snapshots.json")
        .then(function (r) { return r.ok ? r.json() : {}; })
        .catch(function () { return {}; });
    }
    return snapshotsPromise;
  }

  function loadPt2Slides() {
    if (!pt2SlidesPromise) {
      pt2SlidesPromise = origFetch(ASSET_BASE + "pt2_slides.json")
        .then(function (r) { return r.ok ? r.json() : {}; })
        .catch(function () { return {}; });
    }
    return pt2SlidesPromise;
  }

  function jsonResp(obj, status) {
    return new Response(JSON.stringify(obj), {
      status: status || 200,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }

  function computeClaraStep(body) {
    var agree = typeof body.peer_agreement === "number" ? body.peer_agreement : 0.78;
    var samples = typeof body.samples === "number" ? body.samples : 96;
    var tau = typeof body.tau === "number" ? body.tau : 0.05;
    var ood = !!body.ood;
    var estop = !!body.estop;
    var p1 = Math.max(0.05, Math.min(0.97, agree));
    var rem = (1 - p1) / 3;
    var probs = [p1, rem, rem, rem];
    var atau = probs.filter(function (p) { return p > tau; }).length;
    var m4 = probs.reduce(function (acc, p) { return acc + Math.pow(p, 4); }, 0);
    var phi4 = Math.pow(m4, 0.25);
    var dk = Math.max(0, Number(((1 - p1) * (1 - p1) * 0.22).toFixed(5)));
    var ck = Number((1 - dk).toFixed(6));
    var abst = estop || ood || p1 < 0.35;
    return {
      ok: true,
      mode: "public_edge_deterministic",
      goal: abst ? "abstain_and_protect" : "decide_and_preserve",
      selected: abst ? "abstain_safe_hold" : "zoe-clara-balanced-commit",
      D_K: dk,
      C_K: ck,
      M4_quarter: Number(phi4.toFixed(6)),
      A_tau: atau,
      samples: samples,
      belief_updated: !abst,
      clinical_diagnostic_claim: false,
      advisory_only: true
    };
  }

  function computeElizaReply(body) {
    var q = String((body && (body.prompt || body.message || body.q)) || "").trim();
    return {
      ok: true,
      mode: "public_edge_gear1",
      reply: q
        ? "ELIZA.ACC [Public Edge]: Received '" + q.slice(0, 120) + "'. Running 0-weight deterministic mode on nuclide-research.com/rome-os/. Clone LLM-Research-Dashboard (GPL-3.0) for live local Ollama/Qwen4 inference."
        : "ELIZA.ACC [CS:0] ready in Public Edge Mode (0 weights, 0 cloud keys, GNU GPL v3.0).",
      advisory_only: true
    };
  }

  window.fetch = function (input, init) {
    var rawUrl = typeof input === "string" ? input : (input && input.url ? input.url : "");
    var pathname = "";
    var searchParams = null;
    try {
      var u = new URL(rawUrl, window.location.origin);
      pathname = u.pathname;
      searchParams = u.searchParams;
    } catch (_e) {
      pathname = rawUrl;
    }

    if (pathname.indexOf("/api/") !== 0) {
      return origFetch(input, init);
    }

    if (pathname === "/api/rome/cern/lcb-c68-workbench") {
      return origFetch(ASSET_BASE + "lcb_workbench.html");
    }

    if (pathname === "/api/rome/pt2/slide") {
      var deck = searchParams ? (searchParams.get("deck") || "") : "";
      var file = searchParams ? (searchParams.get("file") || "") : "";
      var slideKey = deck + "/" + file;
      return loadPt2Slides().then(function (slides) {
        if (Object.prototype.hasOwnProperty.call(slides, slideKey)) {
          return jsonResp(slides[slideKey]);
        }
        var keys = Object.keys(slides);
        for (var i = 0; i < keys.length; i++) {
          if (keys[i].indexOf(deck + "/") === 0) {
            return jsonResp(slides[keys[i]]);
          }
        }
        return jsonResp(keys.length ? slides[keys[0]] : { ok: false, error: "Slide not in public snapshot" });
      });
    }

    var method = (init && init.method ? String(init.method) : "GET").toUpperCase();
    var parsedBody = {};
    if (init && typeof init.body === "string") {
      try { parsedBody = JSON.parse(init.body); } catch (_e) {}
    }

    return loadSnapshots().then(function (snaps) {
      if (pathname === "/api/clara/super-step" && method === "POST") {
        var baseClara = snaps["POST:/api/clara/super-step"] || {};
        return jsonResp(Object.assign({}, baseClara, computeClaraStep(parsedBody)));
      }
      if (pathname === "/api/eliza/ask" && method === "POST") {
        return jsonResp(computeElizaReply(parsedBody));
      }
      if (pathname === "/api/rome/sister-chat" && method === "POST") {
        var sis = String((parsedBody && parsedBody.sister) || "zoe");
        var msg = String((parsedBody && (parsedBody.message || parsedBody.prompt)) || "").trim();
        return jsonResp({
          ok: true,
          sister: sis,
          reply: "[" + sis.toUpperCase() + " · Public Edge] " + (msg ? "Logged: '" + msg.slice(0, 100) + "'. " : "") + "Run GEM / Rome OS locally (GNU GPL v3.0) for full live Ollama/Qwen4 inference.",
          advisory_only: true
        });
      }
      if (pathname === "/api/rome/vault") {
        return jsonResp({
          ok: true,
          count: 3,
          ideas: [
            { id: "PUB-001", status: "DONE", priority: 1, category: "open-source", title: "100% Free GNU GPL v3.0 Release (68 Public Repos + 24 Public HF Datasets)", hypothesis: "Digital Research + Nuclide Research = Open Research: all training data, telemetry, software, and OMR Entries 001-053 are public with SHA-384 verification." },
            { id: "PUB-002", status: "DONE", priority: 1, category: "heritage", title: "Original GEM / FreeGEM Tribute to Gary & Dorothy Kildall", hypothesis: "42-volume GEM/GSX catalog + 35 verified GPL-2.0 Caldera/FreeGEM source packages." },
            { id: "PUB-003", status: "DONE", priority: 1, category: "os", title: "GEM / Rome OS v2.0 + Presentation Team 2.0 Public Web Edition", hypothesis: "Authentic Rome OS v2.0 desktop with 54 Nuclide Presentation Team .PTS vector slides live on nuclide-research.com/rome-os/." }
          ],
          advisory_only: true
        });
      }
      if (pathname === "/api/rome/freegem/inspect") {
        var arch = searchParams ? (searchParams.get("archive") || "") : "";
        var fgKey = "/api/rome/freegem/inspect:" + arch;
        if (Object.prototype.hasOwnProperty.call(snaps, fgKey)) {
          return jsonResp(snaps[fgKey]);
        }
        if (Object.prototype.hasOwnProperty.call(snaps, "/api/rome/freegem/inspect:default")) {
          return jsonResp(snaps["/api/rome/freegem/inspect:default"]);
        }
      }
      if (pathname === "/api/rome/drawer") {
        return jsonResp({
          ok: true,
          notes: [
            {
              id: "public-welcome",
              title: "Nuclide Research ||| · GEM / Rome OS v2.0 (Public GNU GPL v3.0)",
              body: "Welcome to the public web edition of GEM / Rome OS v2.0. All source code, Presentation Team 2.0, 35 verified GPL-2.0 Original GEM packages, and OMR Entries 001-051 data are free at https://www.nuclide-research.com/downloads/."
            }
          ],
          advisory_only: true
        });
      }
      if (Object.prototype.hasOwnProperty.call(snaps, pathname)) {
        return jsonResp(snaps[pathname]);
      }
      if (Object.prototype.hasOwnProperty.call(snaps, method + ":" + pathname)) {
        return jsonResp(snaps[method + ":" + pathname]);
      }
      return jsonResp({
        ok: true,
        public_web_mode: true,
        endpoint: pathname,
        note: "Read-only public web snapshot mode. Run locally via LLM-Research-Dashboard (GPL-3.0) for host daemon actions.",
        advisory_only: true
      });
    });
  };

  document.addEventListener("DOMContentLoaded", function () {
    var frames = document.querySelectorAll('iframe[src*="/api/rome/cern/lcb-c68-workbench"]');
    for (var i = 0; i < frames.length; i++) {
      frames[i].setAttribute("src", ASSET_BASE + "lcb_workbench.html");
    }
    var themeBtn = document.getElementById("nuclideFrameThemeBtn");
    if (themeBtn && themeBtn.parentNode && !document.getElementById("rome-back-home")) {
      var back = document.createElement("a");
      back.id = "rome-back-home";
      back.className = "nuclide-theme-btn";
      back.href = "https://www.nuclide-research.com/";
      back.textContent = "<- nuclide-research.com";
      back.style.cssText = "text-decoration:none;margin-right:8px;display:inline-flex;align-items:center;";
      var wrap = document.createElement("div");
      wrap.style.cssText = "display:inline-flex;align-items:center;gap:8px;";
      themeBtn.parentNode.insertBefore(wrap, themeBtn);
      wrap.appendChild(back);
      wrap.appendChild(themeBtn);
    }
  });
})();
"""


CONSTITUTIONAL_META = (
    '<meta name="zoe-constitutional" content="advisory_only=True; '
    'clinical_action_authorized=False; cure_claim=False; '
    'wet_lab_validation_required=True; sentience_claimed=False; '
    'zoe_clone_claimed=False; l5_agi_qualified=False">'
)


def strip_sample01(obj):
    """Recursively remove the 1990 commercial floppy sample01 deck from public JSON snapshots."""
    if isinstance(obj, list):
        return [strip_sample01(item) for item in obj if not (isinstance(item, dict) and item.get("deck_id") == "sample01")]
    if isinstance(obj, dict):
        out = {}
        for k, v in obj.items():
            if k == "pt2_root":
                out[k] = "nuclide://pt2/decks"
            else:
                out[k] = strip_sample01(v)
        return out
    return obj


def inject_head_tags(html: str, extra_head: str) -> str:
    if "<head>" in html:
        return html.replace("<head>", "<head>\n" + extra_head + "\n", 1)
    if "<HEAD>" in html:
        return html.replace("<HEAD>", "<HEAD>\n" + extra_head + "\n", 1)
    return extra_head + "\n" + html


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Fetch real live Rome OS v2.0 HTML from :8774
    status, _ctype, raw_html_bytes = fetch_url("/", timeout=6.0)
    if status != 200 or len(raw_html_bytes) < 100_000:
        raise RuntimeError(f"Unexpected Rome OS HTML from {ROME_ORIGIN}/ (status={status}, bytes={len(raw_html_bytes)})")
    raw_html = sanitize_text(raw_html_bytes.decode("utf-8", errors="ignore"))
    raw_html = re.sub(r'\s*<option value="pt2:sample01">[^<]*</option>', "", raw_html)

    # Inject constitutional meta + bridge script right after <head> so window.fetch is patched before Rome OS boots
    head_inject = f'{CONSTITUTIONAL_META}\n<script src="/rome-os/rome_os_web_bridge.js"></script>'
    patched_html = inject_head_tags(raw_html, head_inject)

    # Rewrite any direct /api/rome/cern/lcb-c68-workbench?t= iframe src to static /rome-os/lcb_workbench.html
    patched_html = patched_html.replace("/api/rome/cern/lcb-c68-workbench?t=", "/rome-os/lcb_workbench.html?t=")

    # 2. Snapshot safe read-only GET endpoints
    snapshots: dict[str, object] = {}
    for key, query_path in SAFE_JSON_ENDPOINTS:
        try:
            st, _ct, body = fetch_url(query_path, timeout=4.0)
            if st == 200:
                clean_str = sanitize_text(body.decode("utf-8", errors="ignore"))
                snapshots[key] = strip_sample01(json.loads(clean_str))
        except Exception:
            continue

    # Snapshot all 54 original Nuclide PT2 slides (sample01 already stripped)
    pt2_slides: dict[str, object] = {}
    pt2_meta = snapshots.get("/api/rome/pt2/decks")
    if isinstance(pt2_meta, dict):
        for d in pt2_meta.get("decks", []):
            did = str(d.get("deck_id", ""))
            for s in d.get("slides", []):
                fn = str(s.get("filename", ""))
                if not did or not fn:
                    continue
                try:
                    st, _ct, body = fetch_url(
                        f"/api/rome/pt2/slide?deck={urllib.request.quote(did)}&file={urllib.request.quote(fn)}",
                        timeout=4.0,
                    )
                    if st == 200:
                        pt2_slides[f"{did}/{fn}"] = strip_sample01(json.loads(sanitize_text(body.decode("utf-8", errors="ignore"))))
                except Exception:
                    continue

    # Snapshot top 3 FreeGEM archive inspections for E:\ FREEGEM window
    for idx, arch in enumerate(("Gem5.tar.gz", "aes30.zip", "2048.zip")):
        try:
            st, _ct, body = fetch_url(f"/api/rome/freegem/inspect?archive={urllib.request.quote(arch)}&src=", timeout=4.0)
            if st == 200:
                parsed = strip_sample01(json.loads(sanitize_text(body.decode("utf-8", errors="ignore"))))
                snapshots[f"/api/rome/freegem/inspect:{arch}"] = parsed
                if idx == 0:
                    snapshots["/api/rome/freegem/inspect:default"] = parsed
        except Exception:
            continue

    # Snapshot initial default POST payloads for Clara & Helen DR-Logo so initial boot matches live :8774
    clara_snap = fetch_post_json("/api/clara/super-step", {"peer_agreement": 0.78, "samples": 96, "tau": 0.05})
    if clara_snap:
        snapshots["POST:/api/clara/super-step"] = strip_sample01(json.loads(sanitize_text(json.dumps(clara_snap))))
    helen_snap = fetch_post_json("/api/helen/dr-logo", {"code": "COLOR 5\nREPEAT 12 [ELLIPSE 112 36 RT 15]"})
    if helen_snap:
        snapshots["POST:/api/helen/dr-logo"] = strip_sample01(json.loads(sanitize_text(json.dumps(helen_snap))))

    # 3. Snapshot LCB C68 workbench HTML cleanly with constitutional meta tag
    try:
        st, _ct, wb_bytes = fetch_url("/api/rome/cern/lcb-c68-workbench", timeout=4.0)
        if st == 200:
            wb_html = inject_head_tags(sanitize_text(wb_bytes.decode("utf-8", errors="ignore")), CONSTITUTIONAL_META)
            (OUT_DIR / "lcb_workbench.html").write_text(wb_html, encoding="utf-8")
    except Exception:
        (OUT_DIR / "lcb_workbench.html").write_text(
            f"<!doctype html><html><head>{CONSTITUTIONAL_META}</head><body>LCB Workbench</body></html>",
            encoding="utf-8",
        )

    # 4. Write real Rome OS v2.0 bundle into workers/edge-assets/rome-os/
    (OUT_DIR / "index.html").write_text(patched_html, encoding="utf-8")
    (OUT_DIR / "rome_os_web_bridge.js").write_text(BRIDGE_JS, encoding="utf-8")
    (OUT_DIR / "api_snapshots.json").write_text(json.dumps(snapshots, separators=(",", ":")), encoding="utf-8")
    (OUT_DIR / "pt2_slides.json").write_text(json.dumps(pt2_slides, separators=(",", ":")), encoding="utf-8")
    if WASM_SRC.is_file():
        shutil.copy2(WASM_SRC, OUT_DIR / "core47_c64.wasm")

    # Clean up old mockup CSS/JS if present
    for old in ("rome_os.css", "rome_os.js"):
        old_fp = OUT_DIR / old
        if old_fp.exists():
            old_fp.unlink()

    print(f"Exported authentic GEM / Rome OS v2.0 ({len(snapshots)} live API snapshots, {len(pt2_slides)} PT 2.0 slides):")
    for fp in sorted(OUT_DIR.iterdir()):
        if fp.is_file():
            print(f"  rome-os/{fp.name:24s} {fp.stat().st_size:9,d} B")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
