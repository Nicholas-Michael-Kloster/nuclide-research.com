#!/usr/bin/env python3
"""Build the zero-CDN, strict-CSP interactive Browser Rome OS + Presentation Team Studio.

Outputs directly into gitignored `workers/edge-assets/rome-os/` for first-party delivery at:
  https://www.nuclide-research.com/rome-os/

Includes:
  - Real freestanding 39 KB WebAssembly Core-47 OS kernel (`core47_c64.wasm`, 0 imports, 12/12 BIST)
  - Interactive Presentation Team 2.0 VDI 3.1 vector slide studio (live edit + PNG/SVG export)
  - Searchable 42-volume GEM & GSX Reference Library led by Balma & Fitler (1986) #01
  - Interactive VDI + Accessible Volume A_tau(p) & Phi_4(p) simplex workbench
  - Direct links to all verified GPL-2.0 Original GEM / FreeGEM and GPL-3.0 Nuclide downloads
  - Switchable Archival Bone (1985 GEM) & Obsidian Dark monitors
"""

from __future__ import annotations

import json
from pathlib import Path
import shutil
import sys

TOOLS_DIR = Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

from gem47_site_renderer import GEM_LIBRARY_BOOKS, ORIGINAL_GEM_GPL_ARCHIVES  # noqa: E402

REPO_ROOT = TOOLS_DIR.parent
OUT_DIR = REPO_ROOT / "workers" / "edge-assets" / "rome-os"
WASM_SRC = Path("/home/cowboy/research/nuclide-gem-core47-ai/wasm/core47_c64.wasm")

ROME_CSS = """/* Nuclide Research ||| · Rome OS + Presentation Team Web Desktop (Zero CDN, Strict CSP) */
:root {
  --bg: #F3EFE6;
  --desktop: #DFD9CB;
  --surface: #FAF8F2;
  --surface-alt: #EFEAE0;
  --ink: #111111;
  --ink-muted: #4B4F58;
  --border: #111111;
  --border-soft: #B8B0A0;
  --titlebar: #F6DC6B;
  --titlebar-ink: #111111;
  --accent-blue: #1D4ED8;
  --accent-pink: #DB2777;
  --accent-ok: #15803D;
  --term-bg: #0D1117;
  --term-ink: #E5E7EB;
  --term-green: #4ADE80;
  --font-sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "MonoLisa", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

html[data-monitor="obsidian"] {
  --bg: #0B0B0D;
  --desktop: #11131A;
  --surface: #14161D;
  --surface-alt: #1A1D27;
  --ink: #F8F9FA;
  --ink-muted: #9AA0A6;
  --border: #333A4D;
  --border-soft: #262C3B;
  --titlebar: #1D4ED8;
  --titlebar-ink: #FFFFFF;
  --accent-blue: #60A5FA;
  --accent-pink: #F472B6;
  --accent-ok: #4ADE80;
  --term-bg: #08090C;
  --term-ink: #F3F4F6;
  --term-green: #4ADE80;
}

* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  background: var(--desktop);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.45;
}

.os-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.os-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 8px 14px;
  background: var(--surface);
  border-bottom: 2px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 50;
}

.os-menu-left, .os-menu-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.os-brand {
  font-weight: 700;
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: 6px;
}

.bar-b { color: #2563EB; }
.bar-k { color: var(--ink); }
.bar-p { color: #EC4899; }

.os-btn {
  appearance: none;
  background: var(--surface-alt);
  color: var(--ink);
  border: 1.5px solid var(--border);
  border-radius: 4px;
  padding: 5px 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.os-btn:hover {
  background: var(--titlebar);
  color: var(--titlebar-ink);
}

.os-btn.primary {
  background: var(--accent-blue);
  color: #FFFFFF;
  border-color: var(--border);
}

.os-btn.pink {
  background: var(--accent-pink);
  color: #FFFFFF;
  border-color: var(--border);
}

.os-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 4px 8px;
  border: 1px solid var(--border);
  background: var(--surface-alt);
  border-radius: 3px;
}

.os-workspace {
  display: grid;
  grid-template-columns: 98px minmax(0, 1fr);
  flex: 1 1 auto;
}

.os-rail {
  background: var(--surface);
  border-right: 2px solid var(--border);
  padding: 10px 6px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.drive-btn {
  appearance: none;
  width: 100%;
  padding: 8px 4px;
  background: var(--surface-alt);
  color: var(--ink);
  border: 1.5px solid var(--border);
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}

.drive-btn[aria-pressed="true"] {
  background: var(--titlebar);
  color: var(--titlebar-ink);
}

.drive-letter {
  font-size: 13px;
  padding: 2px 6px;
  border: 1px solid currentColor;
}

.os-desktop-grid {
  padding: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  align-content: start;
}

.gem-win {
  background: var(--surface);
  border: 2px solid var(--border);
  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  min-height: 410px;
}

.gem-win.is-hidden { display: none; }
.gem-win.is-max { grid-column: 1 / -1; min-height: 76vh; }

.gem-win-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 8px;
  background: var(--titlebar);
  color: var(--titlebar-ink);
  border-bottom: 2px solid var(--border);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
}

.win-ctrl {
  appearance: none;
  width: 24px;
  height: 24px;
  background: var(--surface);
  color: var(--ink);
  border: 1.5px solid var(--border);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  line-height: 1;
}

.gem-win-sub {
  padding: 5px 10px;
  background: var(--surface-alt);
  border-bottom: 1px solid var(--border-soft);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
}

.gem-win-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1 1 auto;
}

.term-screen {
  background: var(--term-bg);
  color: var(--term-ink);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.5;
  padding: 10px 12px;
  border: 1.5px solid var(--border);
  height: 215px;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cmd-row {
  display: flex;
  gap: 6px;
}

.os-input {
  flex: 1 1 auto;
  padding: 7px 10px;
  border: 1.5px solid var(--border);
  background: var(--surface-alt);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 12px;
}

.canvas-box {
  width: 100%;
  border: 1.5px solid var(--border);
  background: #0B0B0D;
  display: block;
}

.pt-editor-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.lib-scroll {
  max-height: 280px;
  overflow-y: auto;
  display: grid;
  gap: 8px;
  padding-right: 4px;
}

.lib-item {
  padding: 9px 10px;
  border: 1px solid var(--border-soft);
  background: var(--surface-alt);
  border-left: 3px solid var(--accent-blue);
}

.lib-item-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-weight: 700;
  font-size: 13px;
}

.lib-item-meta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  margin: 2px 0 4px;
}

.lib-item-desc {
  font-size: 12px;
  margin: 0 0 6px;
}

.lib-item a {
  color: var(--accent-blue);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.slider-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
}

.slider-item label {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 11px;
  margin-bottom: 2px;
}

.slider-item input[type="range"] {
  width: 100%;
}

.metric-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.metric-cell {
  padding: 7px 8px;
  border: 1px solid var(--border-soft);
  background: var(--surface-alt);
  font-family: var(--font-mono);
}

.metric-k { font-size: 10px; color: var(--ink-muted); }
.metric-v { font-size: 13px; font-weight: 700; }

.os-footer {
  padding: 6px 14px;
  background: var(--surface);
  border-top: 2px solid var(--border);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--ink-muted);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
}

@media (max-width: 960px) {
  .os-workspace { grid-template-columns: 1fr; }
  .os-rail { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 2px solid var(--border); }
  .drive-btn { min-width: 78px; }
  .os-desktop-grid { grid-template-columns: 1fr; }
  .pt-editor-grid, .metric-strip { grid-template-columns: 1fr 1fr; }
}
"""

ROME_JS_TEMPLATE = r"""/* Nuclide Research ||| · Rome OS + Presentation Team Web Runtime (Zero CDN, Strict CSP) */
(function () {
  "use strict";

  var LIBRARY_BOOKS = __LIBRARY_JSON__;
  var GPL_ARCHIVES = __GPL_JSON__;

  /* ===== 1. Monitor Theme & Clock ===== */
  var monitorBtn = document.getElementById("btn-monitor");
  function setMonitor(mode) {
    document.documentElement.setAttribute("data-monitor", mode);
    if (monitorBtn) {
      monitorBtn.textContent = mode === "obsidian" ? "Monitor: Obsidian Dark" : "Monitor: Archival Bone";
    }
  }
  if (monitorBtn) {
    monitorBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-monitor") || "bone";
      setMonitor(cur === "obsidian" ? "bone" : "obsidian");
    });
  }
  var clockEl = document.getElementById("os-clock");
  function tickClock() {
    if (!clockEl) return;
    var d = new Date();
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    clockEl.textContent = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ===== 2. GEM AES Window Manager (Show / Hide / Maximize / Tile) ===== */
  function syncDriveButtons() {
    var btns = document.querySelectorAll("[data-drive]");
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute("data-drive");
      var win = document.getElementById("win-" + id);
      var open = !!(win && !win.classList.contains("is-hidden"));
      btns[i].setAttribute("aria-pressed", open ? "true" : "false");
    }
  }

  var driveBtns = document.querySelectorAll("[data-drive]");
  for (var i = 0; i < driveBtns.length; i++) {
    driveBtns[i].addEventListener("click", function (ev) {
      var id = ev.currentTarget.getAttribute("data-drive");
      var win = document.getElementById("win-" + id);
      if (!win) return;
      win.classList.toggle("is-hidden");
      if (!win.classList.contains("is-hidden")) {
        win.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      syncDriveButtons();
    });
  }

  var closeBtns = document.querySelectorAll("[data-win-close]");
  for (var c = 0; c < closeBtns.length; c++) {
    closeBtns[c].addEventListener("click", function (ev) {
      var id = ev.currentTarget.getAttribute("data-win-close");
      var win = document.getElementById("win-" + id);
      if (win) win.classList.add("is-hidden");
      syncDriveButtons();
    });
  }

  var maxBtns = document.querySelectorAll("[data-win-max]");
  for (var m = 0; m < maxBtns.length; m++) {
    maxBtns[m].addEventListener("click", function (ev) {
      var id = ev.currentTarget.getAttribute("data-win-max");
      var win = document.getElementById("win-" + id);
      if (win) win.classList.toggle("is-max");
    });
  }

  var tileBtn = document.getElementById("btn-tile-default");
  if (tileBtn) {
    tileBtn.addEventListener("click", function () {
      var all = document.querySelectorAll(".gem-win");
      for (var w = 0; w < all.length; w++) {
        all[w].classList.remove("is-max");
        var keep = all[w].id === "win-core47" || all[w].id === "win-pt2" || all[w].id === "win-library" || all[w].id === "win-vdi";
        all[w].classList.toggle("is-hidden", !keep);
      }
      syncDriveButtons();
    });
  }
  syncDriveButtons();

  /* ===== 3. Window A:\ Live WebAssembly Core-47 OS Kernel (core47_c64.wasm) ===== */
  var termEl = document.getElementById("core47-term");
  var wasmBadge = document.getElementById("wasm-status-badge");
  var wasmExports = null;
  var wasmMem = null;
  var dec = new TextDecoder();
  var enc = new TextEncoder();

  function termAppend(line) {
    if (!termEl) return;
    termEl.textContent += (termEl.textContent ? "\n" : "") + line;
    termEl.scrollTop = termEl.scrollHeight;
  }

  function execCore47(cmd) {
    var clean = String(cmd || "").trim();
    if (!clean) return;
    termAppend("A:\\> " + clean);
    if (!wasmExports || !wasmMem) {
      termAppend("[waiting for core47_c64.wasm]");
      return;
    }
    var ptr = wasmExports.core47_in_buf();
    var bytes = enc.encode(clean);
    wasmMem.set(bytes, ptr);
    wasmMem[ptr + bytes.length] = 0;
    wasmExports.core47_exec_cmd(bytes.length);
    var outPtr = wasmExports.core47_out_buf();
    var outLen = wasmExports.core47_out_len();
    var outText = dec.decode(wasmMem.slice(outPtr, outPtr + outLen)).trim();
    termAppend(outText || "(ok)");
  }

  fetch("./core47_c64.wasm")
    .then(function (r) { return r.arrayBuffer(); })
    .then(function (buf) { return WebAssembly.instantiate(buf); })
    .then(function (res) {
      wasmExports = res.instance.exports;
      wasmMem = new Uint8Array(wasmExports.memory.buffer);
      wasmExports.core47_init();
      var passed = wasmExports.core47_bist_passed();
      var mask = (wasmExports.core47_bist_mask() >>> 0).toString(16).toUpperCase();
      var crc = (wasmExports.core47_ai_lockstep_crc() >>> 0).toString(16).toUpperCase();
      if (wasmBadge) {
        wasmBadge.textContent = "WASM LIVE · BIST " + passed + "/12 · CRC 0x" + crc;
      }
      termAppend("Nuclide Rome OS · Core-47 WebAssembly Kernel (39 KB · 0 Imports · 0 Heap)");
      termAppend("In tribute to Gary Arlen Kildall & Dorothy Gene McEwen Kildall (CP/M -> GSX -> GEM)");
      termAppend("BIST: " + passed + "/12 PASS (0x" + mask + ") · Lockstep CRC: 0x" + crc);
      execCore47("HELP");
    })
    .catch(function (err) {
      if (wasmBadge) wasmBadge.textContent = "WASM OFFLINE";
      termAppend("Failed loading core47_c64.wasm: " + String(err));
    });

  var cmdForm = document.getElementById("core47-form");
  var cmdInput = document.getElementById("core47-input");
  if (cmdForm && cmdInput) {
    cmdForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      execCore47(cmdInput.value);
      cmdInput.value = "";
    });
  }
  var cmdChips = document.querySelectorAll("[data-wasm-cmd]");
  for (var k = 0; k < cmdChips.length; k++) {
    cmdChips[k].addEventListener("click", function (ev) {
      execCore47(ev.currentTarget.getAttribute("data-wasm-cmd"));
    });
  }

  /* ===== 4. Window P:\ Presentation Team 2.0 Clean-Room VDI 3.1 Slide Studio ===== */
  var PT_SLIDES = [
    {
      kicker: "SLIDE 1/6 · TRIBUTE TO GARY & DOROTHY KILDALL",
      title: "From CP/M & GSX to GEM & Rome OS",
      bullets: [
        "Gary Arlen Kildall introduced GEM on February 28, 1985",
        "Dorothy Gene McEwen Kildall co-founded Digital Research",
        "Portable VDI graphics + AES windowing + deterministic OBJECT trees",
        "April 1999 Caldera GPL-2.0 release preserved GEM for everyone"
      ],
      accent: "#3B82F6"
    },
    {
      kicker: "SLIDE 2/6 · BOOK #01 ON THE SHELF",
      title: "Programmer's Guide to GEM (Balma & Fitler)",
      bullets: [
        "Philip Balma & William Fitler (Sybex, 1986 · ISBN 0-89588-297-3)",
        "Clear architectural blueprint for VDI workstations & AES windows",
        "Exact WF_FIRSTXYWH / WF_NEXTXYWH disjoint rectangle redraw lists",
        "Directly informs Nuclide's clean-room C99 VDI 3.1 & AES engine"
      ],
      accent: "#60A5FA"
    },
    {
      kicker: "SLIDE 3/6 · PRESENTATION TEAM 2.0 CLEAN-ROOM",
      title: "61 Authored C99 + Python Source Files",
      bullets: [
        "22 freestanding zero-libc C99 AES + VDI 3.1 files (nm -u == 0)",
        "28 Python Presentation Team v2.0 & .PTP compiler modules",
        "11 original Zoe PT v1 files + declarative decks + 617 formulas",
        "Download free under GNU GPL v3.0: nuclide-presentation-team-source.tar.gz"
      ],
      accent: "#EC4899"
    },
    {
      kicker: "SLIDE 4/6 · CORE-47 LIVE IN YOUR BROWSER",
      title: "47.8 KB Zero-Heap Safety Kernel",
      bullets: [
        "Fits inside a Commodore 64's 64 KB RAM with 16.2 KB spare",
        "39 KB WebAssembly build runs live in Window A:\\ right now",
        "12/12 hardware BIST · 0.385 us C99 safety gate · 0 B dynamic heap",
        "Also ships for x86 BIOS/UEFI, Google Pixel 7 ARM64, and ECP5 FPGA"
      ],
      accent: "#22C55E"
    },
    {
      kicker: "SLIDE 5/6 · OPERATIONAL METACOGNITION (ENTRIES 001-051)",
      title: "Accessible Volume A_tau(p) & Quartic Phi_4",
      bullets: [
        "A_tau(p) = |{x : p(x) > tau}| counts viable options above threshold",
        "1.0000 AUROC live backdoor detection & 94.7% 2-bit cliff recall",
        "96+ zero-residual SymPy proofs across 51 pre-registered studies",
        "All 140 evidence JSON files + 21 benchmarks free to download"
      ],
      accent: "#F472B6"
    },
    {
      kicker: "SLIDE 6/6 · 100% FREE & OPEN SOURCE (GNU GPL V3.0)",
      title: "Every Repo, Source Archive & Dataset Unlocked",
      bullets: [
        "65 / 65 public repositories on github.com/Nicholas-Michael-Kloster",
        "Zero paywalls, zero .lic keys, permanent 301 from buy.nuclide-research.com",
        "35 verified GPL-2.0 Original GEM / FreeGEM archives included",
        "SHA-384 verified direct downloads at nuclide-research.com/downloads/"
      ],
      accent: "#3B82F6"
    }
  ];

  var ptIdx = 0;
  var ptCanvas = document.getElementById("pt-canvas");
  var ptTitleIn = document.getElementById("pt-title-in");
  var ptBulletIn = document.getElementById("pt-bullet-in");
  var ptCounter = document.getElementById("pt-counter");

  function drawPtSlide() {
    if (!ptCanvas) return;
    var ctx = ptCanvas.getContext("2d");
    var w = ptCanvas.width;
    var h = ptCanvas.height;
    var s = PT_SLIDES[ptIdx];

    ctx.fillStyle = "#0B0B0D";
    ctx.fillRect(0, 0, w, h);

    // VDI 3.1 Rule-of-3 top stripe (Blue | White | Pink)
    ctx.fillStyle = "#1D4ED8";
    ctx.fillRect(0, 0, w / 3, 6);
    ctx.fillStyle = "#E5E7EB";
    ctx.fillRect(w / 3, 0, w / 3, 6);
    ctx.fillStyle = "#EC4899";
    ctx.fillRect((w * 2) / 3, 0, w / 3, 6);

    // Subtle VDI coordinate grid
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (var gx = 32; gx < w; gx += 32) {
      ctx.beginPath(); ctx.moveTo(gx, 6); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (var gy = 38; gy < h; gy += 32) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Accent frame
    ctx.strokeStyle = s.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 22, w - 40, h - 44);

    ctx.fillStyle = s.accent;
    ctx.font = "600 12px monospace";
    ctx.fillText(s.kicker, 38, 52);

    ctx.fillStyle = "#F8F9FA";
    ctx.font = "700 24px sans-serif";
    ctx.fillText(s.title.slice(0, 48), 38, 88);

    ctx.font = "400 14px sans-serif";
    for (var b = 0; b < s.bullets.length; b++) {
      var y = 132 + b * 36;
      ctx.fillStyle = s.accent;
      ctx.fillRect(38, y - 9, 8, 8);
      ctx.fillStyle = "#D1D5DB";
      ctx.fillText(s.bullets[b].slice(0, 68), 56, y);
    }

    ctx.fillStyle = "#9AA0A6";
    ctx.font = "500 11px monospace";
    ctx.fillText("Nuclide Research ||| · Presentation Team 2.0 · VDI 3.1 NDC 0..32767 · GNU GPL v3.0", 38, h - 32);

    if (ptCounter) ptCounter.textContent = (ptIdx + 1) + " / " + PT_SLIDES.length;
    if (ptTitleIn) ptTitleIn.value = s.title;
    if (ptBulletIn) ptBulletIn.value = s.bullets[0] || "";
  }

  var prevBtn = document.getElementById("pt-prev");
  var nextBtn = document.getElementById("pt-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { ptIdx = (ptIdx + PT_SLIDES.length - 1) % PT_SLIDES.length; drawPtSlide(); });
  if (nextBtn) nextBtn.addEventListener("click", function () { ptIdx = (ptIdx + 1) % PT_SLIDES.length; drawPtSlide(); });
  if (ptTitleIn) {
    ptTitleIn.addEventListener("input", function () {
      PT_SLIDES[ptIdx].title = ptTitleIn.value || "Untitled Slide";
      drawPtSlide();
    });
  }
  if (ptBulletIn) {
    ptBulletIn.addEventListener("input", function () {
      PT_SLIDES[ptIdx].bullets[0] = ptBulletIn.value;
      drawPtSlide();
    });
  }
  var ptPngBtn = document.getElementById("pt-export-png");
  if (ptPngBtn && ptCanvas) {
    ptPngBtn.addEventListener("click", function () {
      var a = document.createElement("a");
      a.download = "rome-os-pt-slide-" + (ptIdx + 1) + ".png";
      a.href = ptCanvas.toDataURL("image/png");
      a.click();
    });
  }
  drawPtSlide();

  /* ===== 5. Window B:\ Searchable 42-Volume GEM Reference Library (Balma & Fitler #01) ===== */
  var libList = document.getElementById("rome-lib-list");
  var libSearch = document.getElementById("rome-lib-search");
  var libCount = document.getElementById("rome-lib-count");
  var activeShelf = "all";

  function renderLibrary() {
    if (!libList) return;
    var q = libSearch ? String(libSearch.value || "").trim().toLowerCase() : "";
    var html = [];
    var shown = 0;
    for (var i = 0; i < LIBRARY_BOOKS.length; i++) {
      var b = LIBRARY_BOOKS[i];
      if (activeShelf !== "all" && b.cat !== activeShelf) continue;
      var hay = (b.num + " " + b.shelf + " " + b.title + " " + b.author + " " + b.desc).toLowerCase();
      if (q && hay.indexOf(q) === -1) continue;
      shown++;
      var ext = b.url.indexOf("https://www.nuclide-research.com/downloads/") === 0 ? "" : ' target="_blank" rel="noopener noreferrer"';
      var lbl = ext ? "Open Public Archive ->" : "Download Clean-Room Source ->";
      html.push(
        '<div class="lib-item">' +
          '<div class="lib-item-head"><span>' + b.num + " · " + b.title + '</span><span>' + b.shelf + '</span></div>' +
          '<div class="lib-item-meta">' + b.author + '</div>' +
          '<p class="lib-item-desc">' + b.desc + '</p>' +
          '<a href="' + b.url + '"' + ext + '>' + lbl + '</a>' +
        '</div>'
      );
    }
    libList.innerHTML = html.join("");
    if (libCount) libCount.textContent = shown + " / " + LIBRARY_BOOKS.length + " volumes";
  }

  var libChips = document.querySelectorAll("[data-rome-shelf]");
  for (var s = 0; s < libChips.length; s++) {
    libChips[s].addEventListener("click", function (ev) {
      activeShelf = ev.currentTarget.getAttribute("data-rome-shelf") || "all";
      renderLibrary();
    });
  }
  if (libSearch) libSearch.addEventListener("input", renderLibrary);
  renderLibrary();

  /* ===== 6. Window C:\ Live VDI 3.1 + Accessible Volume A_tau(p) Canvas ===== */
  var vdiCanvas = document.getElementById("vdi-canvas");
  var slIds = ["sl-p1", "sl-p2", "sl-p3", "sl-p4", "sl-tau"];
  function updateVdi() {
    var vals = [0, 0, 0, 0];
    var sum = 0;
    for (var i = 0; i < 4; i++) {
      var el = document.getElementById(slIds[i]);
      vals[i] = el ? Number(el.value) : 25;
      sum += vals[i];
    }
    if (sum <= 0) sum = 1;
    var probs = vals.map(function (v) { return v / sum; });
    var tauEl = document.getElementById("sl-tau");
    var tau = tauEl ? Number(tauEl.value) / 100 : 0.12;

    var atau = 0;
    var m4 = 0;
    var H = 0;
    for (var j = 0; j < 4; j++) {
      var p = probs[j];
      if (p > tau) atau++;
      m4 += Math.pow(p, 4);
      if (p > 1e-12) H -= p * Math.log2(p);
    }
    var phi4 = Math.pow(m4, 0.25);
    var gate = atau === 1 && phi4 >= 0.7 ? "COMMIT" : (atau >= 2 ? "GATHER_MORE" : "ABSTAIN");

    var setTxt = function (id, txt) { var n = document.getElementById(id); if (n) n.textContent = txt; };
    setTxt("val-p1", probs[0].toFixed(2));
    setTxt("val-p2", probs[1].toFixed(2));
    setTxt("val-p3", probs[2].toFixed(2));
    setTxt("val-p4", probs[3].toFixed(2));
    setTxt("val-tau", tau.toFixed(2));
    setTxt("m-atau", String(atau));
    setTxt("m-phi4", phi4.toFixed(4));
    setTxt("m-ent", H.toFixed(3) + " b");
    setTxt("m-gate", gate);

    if (!vdiCanvas) return;
    var ctx = vdiCanvas.getContext("2d");
    var w = vdiCanvas.width;
    var h = vdiCanvas.height;
    ctx.fillStyle = "#0B0B0D";
    ctx.fillRect(0, 0, w, h);

    var padL = 42, padB = 28, padT = 18, padR = 16;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var colors = ["#3B82F6", "#9CA3AF", "#EC4899", "#22C55E"];
    var bw = plotW / 4;

    for (var b = 0; b < 4; b++) {
      var bh = probs[b] * plotH;
      var bx = padL + b * bw + 14;
      var by = padT + (plotH - bh);
      ctx.fillStyle = probs[b] > tau ? colors[b] : "rgba(156,163,175,0.28)";
      ctx.fillRect(bx, by, bw - 28, bh);
      ctx.fillStyle = "#F8F9FA";
      ctx.font = "600 11px monospace";
      ctx.fillText("x" + (b + 1) + "=" + probs[b].toFixed(2), bx, h - 10);
    }

    var tauY = padT + (1 - tau) * plotH;
    ctx.strokeStyle = "#F472B6";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, tauY);
    ctx.lineTo(w - padR, tauY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#F472B6";
    ctx.font = "700 11px monospace";
    ctx.fillText("tau=" + tau.toFixed(2), 4, tauY + 4);
  }
  for (var si = 0; si < slIds.length; si++) {
    var sel = document.getElementById(slIds[si]);
    if (sel) sel.addEventListener("input", updateVdi);
  }
  updateVdi();

  /* ===== 7. Window E:\ FreeGEM GPL-2.0 Package List ===== */
  var gplBox = document.getElementById("rome-gpl-list");
  if (gplBox) {
    gplBox.innerHTML = GPL_ARCHIVES.map(function (g) {
      return '<div class="lib-item"><div class="lib-item-head"><span>' + g.pkg + '</span><span>' + g.size + '</span></div><p class="lib-item-desc">' + g.desc + '</p></div>';
    }).join("");
  }
})();
"""

ROME_HTML = """<!DOCTYPE html>
<html lang="en" data-monitor="bone">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self';">
  <meta name="zoe-constitutional" content="advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False">
  <title>Rome OS &amp; Presentation Team · Nuclide Research |||</title>
  <link rel="stylesheet" href="./rome_os.css">
  <script src="./rome_os.js" defer></script>
</head>
<body>
  <div class="os-shell">
    <header class="os-topbar">
      <div class="os-menu-left">
        <span class="os-brand"><span>Nuclide Research</span><span class="bar-b">|</span><span class="bar-k">|</span><span class="bar-p">|</span><span>&middot; Rome OS</span></span>
        <button type="button" class="os-btn" id="btn-tile-default">Tile Desktop</button>
        <button type="button" class="os-btn" id="btn-monitor">Monitor: Archival Bone</button>
        <a class="os-btn primary" href="https://www.nuclide-research.com/downloads/">All Free Downloads</a>
        <a class="os-btn" href="https://www.nuclide-research.com/">Back to Site</a>
      </div>
      <div class="os-menu-right">
        <span class="os-badge" id="wasm-status-badge">Booting core47_c64.wasm...</span>
        <span class="os-badge" id="os-clock">00:00:00</span>
      </div>
    </header>

    <div class="os-workspace">
      <aside class="os-rail" aria-label="Rome OS Drives">
        <button type="button" class="drive-btn" data-drive="core47" aria-pressed="true"><span class="drive-letter">A:\</span><span>CORE-47</span></button>
        <button type="button" class="drive-btn" data-drive="pt2" aria-pressed="true"><span class="drive-letter">P:\</span><span>PT 2.0</span></button>
        <button type="button" class="drive-btn" data-drive="library" aria-pressed="true"><span class="drive-letter">B:\</span><span>BOOKS</span></button>
        <button type="button" class="drive-btn" data-drive="vdi" aria-pressed="true"><span class="drive-letter">C:\</span><span>VDI LAB</span></button>
        <button type="button" class="drive-btn" data-drive="freegem" aria-pressed="false"><span class="drive-letter">E:\</span><span>FREEGEM</span></button>
        <button type="button" class="drive-btn" data-drive="downloads" aria-pressed="false"><span class="drive-letter">D:\</span><span>FILES</span></button>
      </aside>

      <main class="os-desktop-grid">
        <!-- Window A: Live WebAssembly Core-47 OS -->
        <section class="gem-win" id="win-core47" aria-label="Core-47 WebAssembly OS">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="core47" aria-label="Close Core-47">X</button>
            <span>A:\CORE-47 :: Live 39 KB WebAssembly Kernel (CP/M -&gt; GEM -&gt; Core-47)</span>
            <button type="button" class="win-ctrl" data-win-max="core47" aria-label="Maximize Core-47">^</button>
          </div>
          <div class="gem-win-sub">
            <span>Real freestanding core47_c64.wasm (0 imports · 0 heap · 12/12 BIST)</span>
            <span>GNU GPL v3.0</span>
          </div>
          <div class="gem-win-body">
            <div class="chip-row">
              <button type="button" class="os-btn" data-wasm-cmd="BIST">BIST</button>
              <button type="button" class="os-btn" data-wasm-cmd="VER">VER</button>
              <button type="button" class="os-btn" data-wasm-cmd="PROCS">PROCS</button>
              <button type="button" class="os-btn" data-wasm-cmd="GATE SHARP">GATE SHARP</button>
              <button type="button" class="os-btn" data-wasm-cmd="GATE SPLIT">GATE SPLIT</button>
              <button type="button" class="os-btn" data-wasm-cmd="VPIN DEAD">VPIN DEAD</button>
              <button type="button" class="os-btn" data-wasm-cmd="PREEMPT">PREEMPT</button>
              <button type="button" class="os-btn" data-wasm-cmd="HELP">HELP</button>
            </div>
            <div class="term-screen" id="core47-term" role="log" aria-live="polite"></div>
            <form class="cmd-row" id="core47-form">
              <input class="os-input" id="core47-input" type="text" placeholder="Type Core-47 command (e.g. BIST, VER, PROCS, GATE SPLIT, VPIN LIVE)...">
              <button type="submit" class="os-btn primary">Run</button>
            </form>
          </div>
        </section>

        <!-- Window P: Presentation Team 2.0 Studio -->
        <section class="gem-win" id="win-pt2" aria-label="Presentation Team 2.0 Studio">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="pt2" aria-label="Close Presentation Team">X</button>
            <span>P:\PT2.APP :: Presentation Team 2.0 Clean-Room VDI 3.1 Studio</span>
            <button type="button" class="win-ctrl" data-win-max="pt2" aria-label="Maximize Presentation Team">^</button>
          </div>
          <div class="gem-win-sub">
            <span>Live VDI 3.1 vector deck editor &middot; Slide <strong id="pt-counter">1 / 6</strong></span>
            <a href="https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz">Download PT Source (926 KB)</a>
          </div>
          <div class="gem-win-body">
            <canvas class="canvas-box" id="pt-canvas" width="640" height="320"></canvas>
            <div class="pt-editor-grid">
              <input class="os-input" id="pt-title-in" type="text" aria-label="Edit slide title" placeholder="Slide title">
              <input class="os-input" id="pt-bullet-in" type="text" aria-label="Edit first bullet" placeholder="First bullet">
            </div>
            <div class="chip-row">
              <button type="button" class="os-btn" id="pt-prev">&lt;- Prev Slide</button>
              <button type="button" class="os-btn" id="pt-next">Next Slide -&gt;</button>
              <button type="button" class="os-btn primary" id="pt-export-png">Export PNG</button>
              <a class="os-btn pink" href="https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz">PT Source (.tar.gz)</a>
            </div>
          </div>
        </section>

        <!-- Window B: Original GEM Book Library (Balma & Fitler #01) -->
        <section class="gem-win" id="win-library" aria-label="GEM Book Library">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="library" aria-label="Close GEM Books">X</button>
            <span>B:\BOOKS :: GEM &amp; GSX Library (#01 Balma &amp; Fitler · 42 Volumes)</span>
            <button type="button" class="win-ctrl" data-win-max="library" aria-label="Maximize GEM Books">^</button>
          </div>
          <div class="gem-win-sub">
            <span>In tribute to Gary Arlen Kildall &amp; Dorothy Gene McEwen Kildall</span>
            <span id="rome-lib-count">42 / 42 volumes</span>
          </div>
          <div class="gem-win-body">
            <div class="chip-row">
              <button type="button" class="os-btn" data-rome-shelf="all">All (42)</button>
              <button type="button" class="os-btn" data-rome-shelf="foundations">Foundations</button>
              <button type="button" class="os-btn" data-rome-shelf="dri">DRI</button>
              <button type="button" class="os-btn" data-rome-shelf="apps">Apps &amp; PT</button>
              <button type="button" class="os-btn" data-rome-shelf="gsx">GSX</button>
              <button type="button" class="os-btn" data-rome-shelf="gdos">GDOS/NVDI</button>
              <button type="button" class="os-btn" data-rome-shelf="atari">Atari</button>
            </div>
            <input class="os-input" id="rome-lib-search" type="search" placeholder="Search 42 volumes (Balma, Fitler, VDI, Presentation Team, GSX)...">
            <div class="lib-scroll" id="rome-lib-list"></div>
          </div>
        </section>

        <!-- Window C: Live VDI 3.1 + Accessible Volume A_tau(p) Lab -->
        <section class="gem-win" id="win-vdi" aria-label="VDI Accessible Volume Lab">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="vdi" aria-label="Close VDI Lab">X</button>
            <span>C:\VDI_LAB :: Accessible Volume A_tau(p) &amp; Quartic Sharpness Phi_4</span>
            <button type="button" class="win-ctrl" data-win-max="vdi" aria-label="Maximize VDI Lab">^</button>
          </div>
          <div class="gem-win-sub">
            <span>A_tau(p) = |{x : p(x) &gt; tau}| · Phi_4 = M_4^(1/4)</span>
            <span>Interactive Simplex</span>
          </div>
          <div class="gem-win-body">
            <canvas class="canvas-box" id="vdi-canvas" width="560" height="175"></canvas>
            <div class="metric-strip">
              <div class="metric-cell"><div class="metric-k">A_tau(p)</div><div class="metric-v" id="m-atau">1</div></div>
              <div class="metric-cell"><div class="metric-k">Phi_4</div><div class="metric-v" id="m-phi4">0.0000</div></div>
              <div class="metric-cell"><div class="metric-k">Entropy H</div><div class="metric-v" id="m-ent">0.000 b</div></div>
              <div class="metric-cell"><div class="metric-k">Gate</div><div class="metric-v" id="m-gate">COMMIT</div></div>
            </div>
            <div class="slider-grid">
              <div class="slider-item"><label><span>Option x1</span><span id="val-p1">0.70</span></label><input id="sl-p1" type="range" min="1" max="100" value="70"></div>
              <div class="slider-item"><label><span>Option x2</span><span id="val-p2">0.15</span></label><input id="sl-p2" type="range" min="1" max="100" value="15"></div>
              <div class="slider-item"><label><span>Option x3</span><span id="val-p3">0.10</span></label><input id="sl-p3" type="range" min="1" max="100" value="10"></div>
              <div class="slider-item"><label><span>Option x4</span><span id="val-p4">0.05</span></label><input id="sl-p4" type="range" min="1" max="100" value="5"></div>
              <div class="slider-item"><label><span>Threshold tau</span><span id="val-tau">0.12</span></label><input id="sl-tau" type="range" min="2" max="50" value="12"></div>
            </div>
          </div>
        </section>

        <!-- Window E: Original GEM / FreeGEM Verified GPL-2.0 Source -->
        <section class="gem-win is-hidden" id="win-freegem" aria-label="Original GEM GPL-2.0 Source">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="freegem" aria-label="Close FreeGEM">X</button>
            <span>E:\FREEGEM :: 35 Verified GPL-2.0 Caldera / FreeGEM Packages (4.5 MB)</span>
            <button type="button" class="win-ctrl" data-win-max="freegem" aria-label="Maximize FreeGEM">^</button>
          </div>
          <div class="gem-win-sub">
            <span>April 1999 Caldera Thin Clients GPL-2.0 Release + John Elliott FreeGEM</span>
            <a href="https://www.nuclide-research.com/downloads/original-gem-gpl-source.tar.gz">Download 4.5 MB Pack</a>
          </div>
          <div class="gem-win-body">
            <div class="chip-row">
              <a class="os-btn primary" href="https://www.nuclide-research.com/downloads/original-gem-gpl-source.tar.gz">Download Original GEM GPL (4.5 MB)</a>
              <a class="os-btn" href="https://www.seasip.info/Gem/" target="_blank" rel="noopener noreferrer">Seasip GEM Archive -&gt;</a>
            </div>
            <div class="lib-scroll" id="rome-gpl-list"></div>
          </div>
        </section>

        <!-- Window D: All Free Open-Source Downloads -->
        <section class="gem-win is-hidden" id="win-downloads" aria-label="All Nuclide Downloads">
          <div class="gem-win-bar">
            <button type="button" class="win-ctrl" data-win-close="downloads" aria-label="Close Downloads">X</button>
            <span>D:\FILES :: All Free GNU GPL v3.0 Source &amp; Research Data Archives</span>
            <button type="button" class="win-ctrl" data-win-max="downloads" aria-label="Maximize Downloads">^</button>
          </div>
          <div class="gem-win-sub">
            <span>100% Free &middot; Zero Paywall &middot; SHA-384 Verified</span>
            <a href="https://www.nuclide-research.com/downloads/SHA384SUMS.downloads.txt">SHA384SUMS.downloads.txt</a>
          </div>
          <div class="gem-win-body">
            <div class="lib-scroll">
              <div class="lib-item"><div class="lib-item-head"><span>GEM Desktop &amp; CLI Source</span><span>5.9 MB</span></div><a href="https://www.nuclide-research.com/downloads/llm_research_dashboard-source.tar.gz">llm_research_dashboard-source.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>Original Presentation Team Source (61 C99+Py Files)</span><span>926 KB</span></div><a href="https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz">nuclide-presentation-team-source.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>Original GEM / FreeGEM Verified GPL-2.0 Pack (35 Archives)</span><span>4.5 MB</span></div><a href="https://www.nuclide-research.com/downloads/original-gem-gpl-source.tar.gz">original-gem-gpl-source.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>GEM Core-47 AI OS &amp; RV64I Silicon RTL Source</span><span>2.3 MB</span></div><a href="https://www.nuclide-research.com/downloads/nuclide-gem-core47-ai-source.tar.gz">nuclide-gem-core47-ai-source.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>All OMR Research Data (Entries 001-051, 140 Evidence Files)</span><span>5.3 MB</span></div><a href="https://www.nuclide-research.com/downloads/omr-research-data.tar.gz">omr-research-data.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>Nuclide Workbench Offline Bundle</span><span>3.1 MB</span></div><a href="https://www.nuclide-research.com/downloads/nuclide-workbench-1.1.0-offline.tar.gz">nuclide-workbench-1.1.0-offline.tar.gz -&gt;</a></div>
              <div class="lib-item"><div class="lib-item-head"><span>Sample Audit PDF + SARIF 2.1.0</span><span>52 KB</span></div><a href="https://www.nuclide-research.com/downloads/sample-audit-report.pdf">sample-audit-report.pdf</a> &middot; <a href="https://www.nuclide-research.com/downloads/sample-audit-findings.sarif.json">SARIF</a></div>
            </div>
          </div>
        </section>
      </main>
    </div>

    <footer class="os-footer">
      <span>Nuclide Research ||| · Rome OS + Presentation Team 2.0 (GNU GPL v3.0 · Tribute to Gary &amp; Dorothy Kildall)</span>
      <span>advisory_only=True; clinical_action_authorized=False; wet_lab_validation_required=True</span>
    </footer>
  </div>
</body>
</html>
"""


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if not WASM_SRC.is_file():
        raise FileNotFoundError(f"Missing core47_c64.wasm: {WASM_SRC}")

    lib_data = [
        {"num": n, "cat": c, "shelf": s, "title": t, "author": a, "desc": d, "url": u}
        for n, c, s, _b, t, a, d, u in GEM_LIBRARY_BOOKS
    ]
    gpl_data = [{"pkg": p, "size": sz, "desc": d} for p, sz, d in ORIGINAL_GEM_GPL_ARCHIVES]

    js_out = (
        ROME_JS_TEMPLATE.replace("__LIBRARY_JSON__", json.dumps(lib_data, ensure_ascii=True))
        .replace("__GPL_JSON__", json.dumps(gpl_data, ensure_ascii=True))
    )

    (OUT_DIR / "index.html").write_text(ROME_HTML, encoding="utf-8")
    (OUT_DIR / "rome_os.css").write_text(ROME_CSS, encoding="utf-8")
    (OUT_DIR / "rome_os.js").write_text(js_out, encoding="utf-8")
    shutil.copy2(WASM_SRC, OUT_DIR / "core47_c64.wasm")

    for name in ("index.html", "rome_os.css", "rome_os.js", "core47_c64.wasm"):
        fp = OUT_DIR / name
        print(f"rome-os  {name:18s} {fp.stat().st_size:8,d} B")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
