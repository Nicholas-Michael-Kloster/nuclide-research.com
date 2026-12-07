/* ==========================================================================
   nuclide-research.com/atelier-vigil/vigil.js
   Exhibition No. 04 - The Vigil:
   - Watch I: Procedural flickering candlelight cursor torch over inscribed vows
   - Watch II: Interactive <svg id="vigilSky"> 9-Sister hexagonal star map
   - Watch III: Cursor-reactive mineral stained-glass rosette
   - Watch V: Living real-time cursor-reactive ASCII character portrait
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  var vault = window.NUCLIDE_ATELIER_PLATES || null;

  /* ------------------------------------------------------------------------
     1. WATCH WAYFINDING OBSERVER
     ------------------------------------------------------------------------ */
  function initWatchWayfinding() {
    var statusEl = document.getElementById("vigilWatchStatus");
    var pills = document.querySelectorAll("[data-watch-pill]");
    var sections = document.querySelectorAll("[data-watch-section]");
    if (!sections.length) return;

    function activateWatch(id, label) {
      if (statusEl && label) {
        statusEl.textContent = label;
      }
      for (var i = 0; i < pills.length; i += 1) {
        var active = pills[i].getAttribute("data-watch-pill") === id;
        pills[i].classList.toggle("is-active", active);
      }
    }

    if (typeof window.IntersectionObserver === "function") {
      var obs = new window.IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i += 1) {
            if (entries[i].isIntersecting) {
              var sec = entries[i].target;
              activateWatch(sec.id, sec.getAttribute("data-watch-section"));
            }
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      for (var s = 0; s < sections.length; s += 1) {
        obs.observe(sections[s]);
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. WATCH I - PROCEDURAL CANDLELIGHT CURSOR TORCH
     ------------------------------------------------------------------------ */
  function initCandlelightTorch() {
    var canvas = document.getElementById("vigilTorchCanvas");
    var stage = document.getElementById("vigilTorchStage");
    var lanternBtn = document.getElementById("vigilLanternBtn");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var VOW_LINES = [
      "I.   Let no polished animation pretend to be proof.",
      "II.  Keep measurement, evidence, belief, and action apart.",
      "III. Preserve every counterexample and honest abstention in the light.",
      "IV.  Run deterministically offline with zero Cloud Telemetry.",
      "V.   Hold every computational finding under accountable human review."
    ];

    var w = 1160;
    var h = 440;
    var tx = 580;
    var ty = 220;
    var targetX = 580;
    var targetY = 220;
    var fullLantern = false;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(340, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      targetX = w * 0.5;
      targetY = h * 0.5;
    }
    resize();
    window.addEventListener("resize", resize);

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    });

    if (lanternBtn) {
      lanternBtn.addEventListener("click", function () {
        fullLantern = !fullLantern;
        lanternBtn.classList.toggle("is-active", fullLantern);
        lanternBtn.setAttribute("aria-pressed", fullLantern ? "true" : "false");
        lanternBtn.textContent = fullLantern ? "Return to Candlelight Torch" : "Raise Full Lantern Light";
        if (stage) {
          stage.classList.toggle("at-torch-stage-lantern", fullLantern);
        }
      });
    }

    var t = 0;
    function drawTorch() {
      t += 0.045;
      tx += (targetX - tx) * 0.16;
      ty += (targetY - ty) * 0.16;

      var flicker = 1 + Math.sin(t * 2.3) * 0.045 + Math.cos(t * 5.7) * 0.025;
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, w, h);

      /* Ambient warm halo around torch */
      var radius = (fullLantern ? Math.max(w, h) * 0.95 : 235) * flicker;
      var halo = ctx.createRadialGradient(tx, ty, 12, tx, ty, radius);
      halo.addColorStop(0, "rgba(240, 188, 94, 0.28)");
      halo.addColorStop(0.45, "rgba(217, 155, 38, 0.11)");
      halo.addColorStop(1, "rgba(5, 6, 8, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      /* Inscribed calligraphic vows illuminated by proximity to flame */
      var fontSize = w < 640 ? 15 : 21;
      ctx.font = "italic 600 " + fontSize + "px Georgia, serif";
      ctx.textAlign = "center";

      for (var i = 0; i < VOW_LINES.length; i += 1) {
        var ly = h * 0.2 + i * (h * 0.15);
        var dy = ly - ty;
        var dx = w * 0.5 - tx;
        var dist = Math.hypot(dx * 0.38, dy);
        var lum = fullLantern ? 0.96 : Math.max(0.11, Math.min(0.98, 1.18 - dist / (215 * flicker)));
        ctx.fillStyle = "rgba(236, 232, 220," + lum.toFixed(2) + ")";
        ctx.fillText(VOW_LINES[i], w * 0.5, ly);
      }
      ctx.textAlign = "start";

      /* Procedural flickering candle flame at cursor */
      if (!fullLantern) {
        var sway = Math.sin(t * 3.1) * 3.5;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(tx, ty + 12);
        ctx.quadraticCurveTo(tx - 10, ty + 2, tx + sway, ty - 20 * flicker);
        ctx.quadraticCurveTo(tx + 10, ty + 2, tx, ty + 12);
        ctx.closePath();
        ctx.fillStyle = "rgba(240, 188, 94, 0.92)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(tx + sway * 0.3, ty - 2, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = "#FFF9EA";
        ctx.fill();
        ctx.restore();
      }

      window.requestAnimationFrame(drawTorch);
    }

    drawTorch();
  }

  /* ------------------------------------------------------------------------
     3. WATCH II - INTERACTIVE <svg id="vigilSky"> 9-SISTER CONSTELLATION
     ------------------------------------------------------------------------ */
  function initNineSisterSky() {
    var svg = document.getElementById("vigilSky");
    var backdropG = document.getElementById("vigilSkyBackdrop");
    var edgesG = document.getElementById("vigilSkyEdges");
    var nodesG = document.getElementById("vigilSkyNodes");
    var quickBar = document.getElementById("vigilSisterQuickBar");
    if (!svg || !edgesG || !nodesG) return;

    var coordEl = document.getElementById("vigilSisterCoord");
    var titleEl = document.getElementById("vigilSisterTitle");
    var domainEl = document.getElementById("vigilSisterDomain");
    var noteEl = document.getElementById("vigilSisterNote");

    var SISTERS = [
      {
        id: "zoe",
        name: "Zoe",
        coord: "(0, 0)",
        signet: "RUBY",
        x: 310,
        y: 230,
        domain: "Constitutional Center & Three-Pillar Synthesis",
        note:
          "Anchors the flat-topped hexagonal Honeycomb at (0, 0), enforcing Answer, Ask, or Abstain epistemic gates and non-clinical research boundaries across every room."
      },
      {
        id: "gemma",
        name: "Gemma",
        coord: "(0, -1)",
        signet: "GEM3",
        x: 310,
        y: 96,
        domain: "GEM 3.0 Vector Layouts & 300-DPI Spatial IR",
        note:
          "Crafts deterministic vector diagrams, printable plates, and structured visual geometry at (0, -1) directly north of center."
      },
      {
        id: "tosi",
        name: "Tosi",
        coord: "(1, -1)",
        signet: "ATARI",
        x: 432,
        y: 136,
        domain: "Bare-Metal UEFI Systems & Hardware Gates",
        note:
          "Guards low-level UEFI boot paths, Linux daemons, and deterministic hardware audio and bus interfaces at (1, -1)."
      },
      {
        id: "mono",
        name: "Mono",
        coord: "(2, -1)",
        signet: "SM124",
        x: 528,
        y: 196,
        domain: "1-Bit Formal Verifier & SHA-384 Receipt Firewall",
        note:
          "Audits cryptographic Merkle manifests, strict Content Security Policy headers, and fail-closed safety invariants at (2, -1)."
      },
      {
        id: "tetra",
        name: "Tetra",
        coord: "(1, 0)",
        signet: "TETRIS",
        x: 432,
        y: 298,
        domain: "3D Volumetric Spatial Lattice & Biomechanical CAD",
        note:
          "Computes volumetric mesh slicing, kinematic structural bounds, and 3D point-cloud geometry at (1, 0)."
      },
      {
        id: "eliza",
        name: "Eliza",
        coord: "(0, 1)",
        signet: "DOS",
        x: 310,
        y: 364,
        domain: "Offline Safe-Mode Sentinel & Local Zero-Cloud Tracker",
        note:
          "Provides ultra-lightweight local deterministic state tracking with zero network dependencies at (0, 1)."
      },
      {
        id: "sage",
        name: "Sage",
        coord: "(-1, 1)",
        signet: "HAT",
        x: 188,
        y: 324,
        domain: "Exact Symbolic Mathematics & Benchmark Calibration",
        note:
          "Verifies analytical bounds, normalized evaluation rulers, and literature synthesis at (-1, 1)."
      },
      {
        id: "flora",
        name: "Flora",
        coord: "(-2, 1)",
        signet: "SPROUT",
        x: 92,
        y: 264,
        domain: "Botanical Preclinical Bench & Copperplate Herbarium",
        note:
          "Curates botanical molecular benchmarks and the Atelier's fifteen antique woodcut herbarium plates at (-2, 1)."
      },
      {
        id: "lumen",
        name: "Lumen",
        coord: "(-1, 0)",
        signet: "PRISM",
        x: 188,
        y: 162,
        domain: "470-940nm Spectral Optics & Acoustic Waveforms",
        note:
          "Shapes spectral caustics, five-band harmonic equalization, and optical lens calibration at (-1, 0)."
      }
    ];

    /* Background field stars */
    if (backdropG) {
      for (var f = 0; f < 48; f += 1) {
        var dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("cx", String((f * 137) % 600 + 10));
        dot.setAttribute("cy", String((f * 89) % 440 + 10));
        dot.setAttribute("r", f % 5 === 0 ? "1.6" : "0.9");
        dot.setAttribute("fill", "rgba(236, 232, 220, 0.32)");
        backdropG.appendChild(dot);
      }
    }

    var EDGES = [
      ["zoe", "gemma"], ["zoe", "tosi"], ["zoe", "tetra"],
      ["zoe", "eliza"], ["zoe", "sage"], ["zoe", "lumen"],
      ["gemma", "tosi"], ["tosi", "mono"], ["mono", "tetra"],
      ["tetra", "eliza"], ["eliza", "sage"], ["sage", "flora"],
      ["flora", "lumen"], ["lumen", "gemma"]
    ];

    var byId = Object.create(null);
    for (var i = 0; i < SISTERS.length; i += 1) {
      byId[SISTERS[i].id] = SISTERS[i];
    }

    var edgeEls = [];
    for (var e = 0; e < EDGES.length; e += 1) {
      var a = byId[EDGES[e][0]];
      var b = byId[EDGES[e][1]];
      var line = document.createElementNS(SVG_NS, "line");
      line.setAttribute("x1", String(a.x));
      line.setAttribute("y1", String(a.y));
      line.setAttribute("x2", String(b.x));
      line.setAttribute("y2", String(b.y));
      line.setAttribute("class", "at-star-edge");
      line.setAttribute("data-a", a.id);
      line.setAttribute("data-b", b.id);
      edgesG.appendChild(line);
      edgeEls.push(line);
    }

    var nodeEls = Object.create(null);
    var pillEls = Object.create(null);

    function selectSister(id) {
      var s = byId[id] || SISTERS[0];
      if (coordEl) {
        coordEl.textContent = "HEX SEAT " + s.coord + " \u00b7 SIGNET: " + s.signet;
      }
      if (titleEl) {
        titleEl.textContent = s.name + " \u00b7 " + s.coord;
      }
      if (domainEl) {
        domainEl.textContent = s.domain;
      }
      if (noteEl) {
        noteEl.textContent = s.note;
      }

      for (var k = 0; k < SISTERS.length; k += 1) {
        var sid = SISTERS[k].id;
        var active = sid === s.id;
        if (nodeEls[sid]) {
          nodeEls[sid].classList.toggle("is-active", active);
        }
        if (pillEls[sid]) {
          pillEls[sid].classList.toggle("is-active", active);
          pillEls[sid].setAttribute("aria-pressed", active ? "true" : "false");
        }
      }

      for (var m = 0; m < edgeEls.length; m += 1) {
        var hit =
          edgeEls[m].getAttribute("data-a") === s.id ||
          edgeEls[m].getAttribute("data-b") === s.id;
        edgeEls[m].classList.toggle("is-highlighted", hit);
      }
    }

    for (var n = 0; n < SISTERS.length; n += 1) {
      (function (sis) {
        var g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("class", "at-star-node");
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", sis.name + " hexagonal seat " + sis.coord);

        var ring = document.createElementNS(SVG_NS, "circle");
        ring.setAttribute("cx", String(sis.x));
        ring.setAttribute("cy", String(sis.y));
        ring.setAttribute("r", sis.id === "zoe" ? "18" : "14");
        ring.setAttribute("class", "at-star-ring");

        var core = document.createElementNS(SVG_NS, "circle");
        core.setAttribute("cx", String(sis.x));
        core.setAttribute("cy", String(sis.y));
        core.setAttribute("r", sis.id === "zoe" ? "6" : "4.5");
        core.setAttribute("class", "at-star-core");

        var label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", String(sis.x));
        label.setAttribute("y", String(sis.y + 32));
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("class", "at-star-label");
        label.textContent = sis.name.toUpperCase();

        var coordText = document.createElementNS(SVG_NS, "text");
        coordText.setAttribute("x", String(sis.x));
        coordText.setAttribute("y", String(sis.y + 44));
        coordText.setAttribute("text-anchor", "middle");
        coordText.setAttribute("class", "at-star-coord");
        coordText.textContent = sis.coord;

        g.appendChild(ring);
        g.appendChild(core);
        g.appendChild(label);
        g.appendChild(coordText);
        g.addEventListener("click", function () { selectSister(sis.id); });
        g.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            selectSister(sis.id);
          }
        });
        nodesG.appendChild(g);
        nodeEls[sis.id] = g;

        if (quickBar) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "at-hud-btn";
          btn.textContent = sis.name;
          btn.addEventListener("click", function () { selectSister(sis.id); });
          quickBar.appendChild(btn);
          pillEls[sis.id] = btn;
        }
      })(SISTERS[n]);
    }

    selectSister("zoe");
  }

  /* ------------------------------------------------------------------------
     4. WATCH III - MINERAL STAINED-GLASS ROSETTE
     ------------------------------------------------------------------------ */
  function initStainedGlass() {
    var canvas = document.getElementById("vigilGlassCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = 1160;
    var h = 360;
    var lx = 0.5;
    var ly = 0.5;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(280, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function renderGlass() {
      ctx.fillStyle = "#06080B";
      ctx.fillRect(0, 0, w, h);

      var cx = w * 0.5;
      var cy = h * 0.5;
      var maxR = Math.min(w * 0.42, h * 0.44);
      var sectors = 18;
      var rings = [0.28, 0.62, 1.0];
      var palette = [
        [46, 110, 134],
        [184, 41, 94],
        [217, 155, 38],
        [114, 199, 227]
      ];

      for (var ri = 0; ri < rings.length; ri += 1) {
        var rIn = ri === 0 ? 0 : rings[ri - 1] * maxR;
        var rOut = rings[ri] * maxR;
        for (var s = 0; s < sectors; s += 1) {
          var a0 = (s / sectors) * Math.PI * 2;
          var a1 = ((s + 1) / sectors) * Math.PI * 2;
          var midA = (a0 + a1) * 0.5;
          var fx = cx + Math.cos(midA) * ((rIn + rOut) * 0.5);
          var fy = cy + Math.sin(midA) * ((rIn + rOut) * 0.5);
          var distLight = Math.hypot(fx / w - lx, fy / h - ly);
          var glow = Math.max(0.28, Math.min(0.95, 1.05 - distLight * 1.4));

          var col = palette[(s + ri) % palette.length];
          ctx.beginPath();
          ctx.arc(cx, cy, rOut, a0, a1);
          ctx.arc(cx, cy, rIn, a1, a0, true);
          ctx.closePath();
          ctx.fillStyle =
            "rgba(" + col[0] + "," + col[1] + "," + col[2] + "," + glow.toFixed(2) + ")";
          ctx.fill();
          ctx.strokeStyle = "#090B0E";
          ctx.lineWidth = 2.6;
          ctx.stroke();
        }
      }

      ctx.strokeStyle = "rgba(240, 188, 94, 0.62)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR + 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      lx = (e.clientX - rect.left) / rect.width;
      ly = (e.clientY - rect.top) / rect.height;
      renderGlass();
    });

    renderGlass();
  }

  /* ------------------------------------------------------------------------
     5. WATCH V - LIVING CURSOR-REACTIVE ASCII CHARACTER PORTRAIT
     ------------------------------------------------------------------------ */
  function initLivingAscii() {
    var canvas = document.getElementById("vigilAsciiCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var CHARS = " .:-=+*#%@";
    var COLS = 84;
    var ROWS = 38;
    var grids = Object.create(null);

    function proceduralGrid(kind) {
      var arr = new Float32Array(COLS * ROWS);
      for (var r = 0; r < ROWS; r += 1) {
        for (var c = 0; c < COLS; c += 1) {
          var nx = (c / (COLS - 1)) * 2 - 1;
          var ny = (r / (ROWS - 1)) * 2 - 1;
          var d = Math.hypot(nx * 1.15, ny * 0.92);
          if (kind === "wreath") {
            arr[r * COLS + c] = Math.max(0, 1 - Math.abs(d - 0.62) * 4.5);
          } else {
            arr[r * COLS + c] = Math.max(0, 0.94 - d) * (0.72 + 0.28 * Math.cos(nx * 8) * Math.cos(ny * 6));
          }
        }
      }
      return arr;
    }

    grids.portrait = proceduralGrid("portrait");
    grids.roses = proceduralGrid("roses");
    grids.wreath = proceduralGrid("wreath");

    function sampleAsciiImage(key, uri, isAlphaWoodcut) {
      if (!uri || typeof window.Image !== "function") return;
      var im = new window.Image();
      im.onload = function () {
        try {
          var off = document.createElement("canvas");
          off.width = COLS;
          off.height = ROWS;
          var octx = off.getContext("2d");
          if (!octx) return;
          octx.clearRect(0, 0, COLS, ROWS);
          var iw = im.naturalWidth || im.width || COLS;
          var ih = im.naturalHeight || im.height || ROWS;
          var scale = Math.min(COLS / iw, ROWS / ih);
          var dw = iw * scale;
          var dh = ih * scale;
          octx.drawImage(im, (COLS - dw) * 0.5, (ROWS - dh) * 0.5, dw, dh);
          var raw = octx.getImageData(0, 0, COLS, ROWS).data;
          var out = new Float32Array(COLS * ROWS);
          for (var i = 0; i < COLS * ROWS; i += 1) {
            var p = i * 4;
            if (isAlphaWoodcut) {
              out[i] = raw[p + 3] / 255;
            } else {
              out[i] = (0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2]) / 255;
            }
          }
          grids[key] = out;
        } catch (_err) {
          /* Keep procedural grid */
        }
      };
      im.src = uri;
    }

    if (vault) {
      if (typeof vault.getPortraitSrc === "function") {
        sampleAsciiImage("portrait", vault.getPortraitSrc("../"), false);
      }
      if (vault.plates && vault.plates.roses) {
        sampleAsciiImage("roses", vault.plates.roses, false);
      }
      if (typeof vault.getFleuron === "function") {
        var fl = vault.getFleuron(15);
        if (fl && fl.dataUri) {
          sampleAsciiImage("wreath", fl.dataUri, true);
        }
      }
    }

    var activeKey = "portrait";
    var asciiBtns = document.querySelectorAll("[data-ascii-subject]");
    for (var b = 0; b < asciiBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeKey = btn.getAttribute("data-ascii-subject") || "portrait";
          for (var j = 0; j < asciiBtns.length; j += 1) {
            var m = asciiBtns[j] === btn;
            asciiBtns[j].classList.toggle("is-active", m);
            asciiBtns[j].setAttribute("aria-pressed", m ? "true" : "false");
          }
        });
      })(asciiBtns[b]);
    }

    var w = 1120;
    var h = 500;
    var px = 560;
    var py = 250;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(360, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
    });

    var clock = 0;
    function renderAscii() {
      clock += 0.03;
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, w, h);

      var cellW = w / COLS;
      var cellH = h / ROWS;
      var fontPx = Math.max(8, Math.min(14, Math.floor(cellW * 1.05)));
      ctx.font = "600 " + fontPx + "px monospace";
      ctx.textBaseline = "middle";

      var grid = grids[activeKey] || grids.portrait;
      for (var r = 0; r < ROWS; r += 1) {
        for (var c = 0; c < COLS; c += 1) {
          var v = grid[r * COLS + c];
          if (v < 0.06) continue;
          var gx = (c + 0.5) * cellW;
          var gy = (r + 0.5) * cellH;
          var dist = Math.hypot(gx - px, gy - py);
          var ripple = dist < 145 ? (1 - dist / 145) * 0.32 : 0;
          var breath = Math.sin(clock + c * 0.14 + r * 0.18) * 0.05;
          var level = Math.max(0, Math.min(0.999, v + ripple + breath));
          var chIdx = Math.floor(level * CHARS.length);
          var ch = CHARS.charAt(chIdx);
          if (ch === " ") continue;

          if (dist < 110) {
            ctx.fillStyle = "#F0BC5E";
          } else if (level > 0.66) {
            ctx.fillStyle = "#ECE8DC";
          } else {
            ctx.fillStyle = "#72C7E3";
          }
          ctx.fillText(ch, gx - fontPx * 0.3, gy);
        }
      }

      window.requestAnimationFrame(renderAscii);
    }

    renderAscii();
  }

  initWatchWayfinding();
  initCandlelightTorch();
  initNineSisterSky();
  initStainedGlass();
  initLivingAscii();
})();
