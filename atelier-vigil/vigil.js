/* ==========================================================================
   nuclide-research.com/atelier-vigil/vigil.js
   Exhibition No. 04 - The Vigil:
   - Watch I: Procedural flickering candlelight cursor torch + beeswax taper
   - Watch II: Interactive <svg id="vigilSky"> 9-Sister hexagonal star map
     with 1..9 and ArrowLeft / ArrowRight keyboard star cycling
   - Watch III: Ornate cathedral mineral stained-glass rose window (12/24/36)
     with radial caustic bloom, Nocturnal Obsidian & Daylight Vellum rendering
   - Watch V: High-definition 104x46 contrast-normalized living ASCII portrait
     with edge-crispened positive rendering in both Nocturnal & Daylight Vellum
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    prefersReducedMotion = false;
  }

  var themeWatchers = [];
  function isVellumTheme() {
    return Boolean(
      document.body &&
      typeof document.body.getAttribute === "function" &&
      document.body.getAttribute("data-theme") === "vellum"
    );
  }

  function notifyThemeWatchers() {
    for (var i = 0; i < themeWatchers.length; i += 1) {
      themeWatchers[i]();
    }
  }

  window.addEventListener("zoe-theme-change", notifyThemeWatchers);
  if (typeof window.MutationObserver === "function" && document.body) {
    var bodyThemeObs = new window.MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i += 1) {
        if (mutations[i].attributeName === "data-theme") {
          notifyThemeWatchers();
          break;
        }
      }
    });
    bodyThemeObs.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  }

  /* ------------------------------------------------------------------------
     1. WATCH WAYFINDING OBSERVER & SMOOTH PILL NAVIGATION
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
        if (active) {
          pills[i].setAttribute("aria-current", "location");
        } else {
          pills[i].removeAttribute("aria-current");
        }
      }
    }

    for (var p = 0; p < pills.length; p += 1) {
      (function (pill) {
        pill.addEventListener("click", function (ev) {
          var targetId = pill.getAttribute("data-watch-pill");
          if (!targetId) return;
          var targetSec = document.getElementById(targetId);
          if (!targetSec) return;
          ev.preventDefault();
          activateWatch(targetId, targetSec.getAttribute("data-watch-section"));
          if (typeof targetSec.scrollIntoView === "function") {
            targetSec.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start"
            });
          }
          if (window.history && typeof window.history.replaceState === "function") {
            try {
              window.history.replaceState(null, "", "#" + targetId);
            } catch (_err) {
              /* Ignore history restriction on file:// */
            }
          }
        });
      })(pills[p]);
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
        { rootMargin: "-22% 0px -55% 0px", threshold: 0.05 }
      );
      for (var s = 0; s < sections.length; s += 1) {
        obs.observe(sections[s]);
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. WATCH I - PROCEDURAL CANDLELIGHT CURSOR TORCH & BEESWAX TAPER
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
    var t = 0.4;

    function renderTorchFrame() {
      var flicker = 1 + Math.sin(t * 2.3) * 0.045 + Math.cos(t * 5.7) * 0.025;
      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, w, h);

      /* Subtle inscribed slate border frame */
      ctx.strokeStyle = "rgba(240, 188, 94, 0.14)";
      ctx.lineWidth = 1;
      ctx.strokeRect(16, 16, w - 32, h - 32);

      /* Ambient warm halo around torch */
      var radius = (fullLantern ? Math.max(w, h) * 0.98 : 248) * flicker;
      var halo = ctx.createRadialGradient(tx, ty, 10, tx, ty, radius);
      halo.addColorStop(0, "rgba(240, 188, 94, 0.32)");
      halo.addColorStop(0.42, "rgba(217, 155, 38, 0.13)");
      halo.addColorStop(0.75, "rgba(184, 41, 94, 0.04)");
      halo.addColorStop(1, "rgba(5, 6, 8, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      /* Inscribed calligraphic vows illuminated by proximity to flame */
      var fontSize = w < 640 ? 15 : 21;
      ctx.font = "italic 600 " + fontSize + "px Georgia, serif";
      ctx.textAlign = "center";

      for (var i = 0; i < VOW_LINES.length; i += 1) {
        var ly = h * 0.19 + i * (h * 0.15);
        var dy = ly - ty;
        var dx = w * 0.5 - tx;
        var dist = Math.hypot(dx * 0.36, dy);
        var lum = fullLantern ? 0.96 : Math.max(0.13, Math.min(0.99, 1.22 - dist / (225 * flicker)));
        ctx.fillStyle = "rgba(236, 232, 220," + lum.toFixed(2) + ")";
        ctx.fillText(VOW_LINES[i], w * 0.5, ly);
      }
      ctx.textAlign = "start";

      /* Slender beeswax taper silhouette + multi-layered flickering candle flame */
      if (!fullLantern) {
        var sway = Math.sin(t * 3.1) * 3.2;
        ctx.save();

        /* Slender beeswax taper column below flame */
        var taperTop = ty + 14;
        var taperH = Math.min(78, Math.max(28, h - taperTop));
        var waxGrad = ctx.createLinearGradient(tx - 6, taperTop, tx + 6, taperTop);
        waxGrad.addColorStop(0, "#6E5322");
        waxGrad.addColorStop(0.38, "#DFC896");
        waxGrad.addColorStop(0.72, "#B7934D");
        waxGrad.addColorStop(1, "#443214");
        ctx.fillStyle = waxGrad;
        ctx.beginPath();
        ctx.moveTo(tx - 4.4, taperTop);
        ctx.quadraticCurveTo(tx, taperTop - 2.2, tx + 4.4, taperTop);
        ctx.lineTo(tx + 5.8, taperTop + taperH);
        ctx.lineTo(tx - 5.8, taperTop + taperH);
        ctx.closePath();
        ctx.fill();

        /* Melted wax cup rim highlight */
        ctx.strokeStyle = "rgba(255, 246, 222, 0.65)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(tx, taperTop, 4.4, 1.6, 0, 0, Math.PI * 2);
        ctx.stroke();

        /* Charred cotton wick & ember tip */
        ctx.strokeStyle = "#1C1713";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, taperTop);
        ctx.quadraticCurveTo(tx + sway * 0.15, ty + 9, tx + sway * 0.25, ty + 5);
        ctx.stroke();

        ctx.fillStyle = "#F284AE";
        ctx.beginPath();
        ctx.arc(tx + sway * 0.25, ty + 5.5, 1.3, 0, Math.PI * 2);
        ctx.fill();

        /* Outer amber flame mantle */
        ctx.beginPath();
        ctx.moveTo(tx, ty + 10);
        ctx.quadraticCurveTo(tx - 13, ty - 1, tx + sway * 1.15, ty - 25 * flicker);
        ctx.quadraticCurveTo(tx + 13, ty - 1, tx, ty + 10);
        ctx.closePath();
        ctx.fillStyle = "rgba(217, 155, 38, 0.34)";
        ctx.fill();

        /* Middle Saffron teardrop flame */
        ctx.beginPath();
        ctx.moveTo(tx, ty + 9);
        ctx.quadraticCurveTo(tx - 9.5, ty + 1, tx + sway, ty - 20 * flicker);
        ctx.quadraticCurveTo(tx + 9.5, ty + 1, tx, ty + 9);
        ctx.closePath();
        ctx.fillStyle = "rgba(240, 188, 94, 0.94)";
        ctx.fill();

        /* Subtle blue-teal base oxygenation collar */
        ctx.beginPath();
        ctx.arc(tx, ty + 6.5, 3.6, 0, Math.PI, false);
        ctx.fillStyle = "rgba(114, 199, 227, 0.42)";
        ctx.fill();

        /* Luminous ivory-white inner core */
        ctx.beginPath();
        ctx.ellipse(tx + sway * 0.3, ty - 1.5, 3.6, 6.2 * flicker, sway * 0.03, 0, Math.PI * 2);
        ctx.fillStyle = "#FFF9EA";
        ctx.fill();

        ctx.restore();
      }
    }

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
      tx = targetX;
      ty = targetY;
      renderTorchFrame();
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
        renderTorchFrame();
      });
    }

    function stepTorch() {
      t += 0.045;
      tx += (targetX - tx) * 0.16;
      ty += (targetY - ty) * 0.16;
      renderTorchFrame();
      if (!prefersReducedMotion) {
        window.requestAnimationFrame(stepTorch);
      }
    }

    stepTorch();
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

    /* Explicit opaque nocturnal backing rect + background field stars (> 14:1 AAA SVG text contrast) */
    if (backdropG) {
      var bgRect = document.createElementNS(SVG_NS, "rect");
      bgRect.setAttribute("x", "0");
      bgRect.setAttribute("y", "0");
      bgRect.setAttribute("width", "620");
      bgRect.setAttribute("height", "460");
      bgRect.setAttribute("rx", "10");
      bgRect.setAttribute("fill", "#060A10");
      backdropG.appendChild(bgRect);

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
    var indexById = Object.create(null);
    for (var i = 0; i < SISTERS.length; i += 1) {
      byId[SISTERS[i].id] = SISTERS[i];
      indexById[SISTERS[i].id] = i;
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
    var activeIndex = 0;

    function selectSister(id, focusMode) {
      var idx = Object.prototype.hasOwnProperty.call(indexById, id) ? indexById[id] : 0;
      activeIndex = idx;
      var s = SISTERS[idx];
      var ordinal = idx + 1 < 10 ? "0" + String(idx + 1) : String(idx + 1);
      if (coordEl) {
        coordEl.textContent =
          "STAR " + ordinal + " / 09 \u00b7 HEX SEAT " + s.coord + " \u00b7 SIGNET: " + s.signet;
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

      svg.setAttribute("data-active-sister", s.id);
      svg.setAttribute("data-active-index", String(idx + 1));

      for (var k = 0; k < SISTERS.length; k += 1) {
        var sid = SISTERS[k].id;
        var active = sid === s.id;
        if (nodeEls[sid]) {
          nodeEls[sid].classList.toggle("is-active", active);
          nodeEls[sid].setAttribute("aria-pressed", active ? "true" : "false");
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

      if (focusMode === "node" && nodeEls[s.id] && typeof nodeEls[s.id].focus === "function") {
        try {
          nodeEls[s.id].focus({ preventScroll: true });
        } catch (_err) {
          nodeEls[s.id].focus();
        }
      } else if (focusMode === "pill" && pillEls[s.id] && typeof pillEls[s.id].focus === "function") {
        try {
          pillEls[s.id].focus({ preventScroll: true });
        } catch (_err) {
          pillEls[s.id].focus();
        }
      }
    }

    function selectSisterByIndex(nextIdx, focusMode) {
      var total = SISTERS.length;
      var wrapped = ((nextIdx % total) + total) % total;
      selectSister(SISTERS[wrapped].id, focusMode);
    }

    function handleConstellationKey(ev, focusMode) {
      if (!ev || ev.ctrlKey || ev.metaKey || ev.altKey) return false;
      var key = ev.key;
      if (key >= "1" && key <= "9") {
        ev.preventDefault();
        selectSisterByIndex(Number(key) - 1, focusMode);
        return true;
      }
      if (key === "ArrowRight" || key === "Right") {
        ev.preventDefault();
        selectSisterByIndex(activeIndex + 1, focusMode);
        return true;
      }
      if (key === "ArrowLeft" || key === "Left") {
        ev.preventDefault();
        selectSisterByIndex(activeIndex - 1, focusMode);
        return true;
      }
      if (key === "Home") {
        ev.preventDefault();
        selectSisterByIndex(0, focusMode);
        return true;
      }
      if (key === "End") {
        ev.preventDefault();
        selectSisterByIndex(SISTERS.length - 1, focusMode);
        return true;
      }
      return false;
    }

    for (var n = 0; n < SISTERS.length; n += 1) {
      (function (sis, idx) {
        var slotNum = String(idx + 1);
        var g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("id", "vigilStar-" + sis.id);
        g.setAttribute("class", "at-star-node");
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
        g.setAttribute("aria-keyshortcuts", slotNum + " ArrowLeft ArrowRight");
        g.setAttribute("data-sister-index", slotNum);
        g.setAttribute("aria-label", slotNum + ". " + sis.name + " hexagonal seat " + sis.coord);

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

        /* Opaque obsidian label backing pill so lines never reduce SVG text contrast */
        var labelBg = document.createElementNS(SVG_NS, "rect");
        labelBg.setAttribute("x", String(sis.x - 32));
        labelBg.setAttribute("y", String(sis.y + 20));
        labelBg.setAttribute("width", "64");
        labelBg.setAttribute("height", "28");
        labelBg.setAttribute("rx", "5");
        labelBg.setAttribute("fill", "#090B0E");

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
        g.appendChild(labelBg);
        g.appendChild(label);
        g.appendChild(coordText);
        g.addEventListener("click", function () { selectSister(sis.id, null); });
        g.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            selectSister(sis.id, "node");
            return;
          }
          if (handleConstellationKey(ev, "node")) {
            ev.stopPropagation();
          }
        });
        nodesG.appendChild(g);
        nodeEls[sis.id] = g;

        if (quickBar) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "at-hud-btn";
          btn.setAttribute("aria-keyshortcuts", slotNum);
          btn.setAttribute("data-sister-index", slotNum);
          btn.textContent = slotNum + " \u00b7 " + sis.name;
          btn.addEventListener("click", function () { selectSister(sis.id, null); });
          quickBar.appendChild(btn);
          pillEls[sis.id] = btn;
        }
      })(SISTERS[n], n);
    }

    svg.addEventListener("keydown", function (ev) {
      var mode = ev.target === svg ? null : "node";
      handleConstellationKey(ev, mode);
    });

    if (quickBar) {
      quickBar.addEventListener("keydown", function (ev) {
        handleConstellationKey(ev, "pill");
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var activeEl = document.activeElement;
      if (activeEl) {
        var tag = (activeEl.tagName || "").toUpperCase();
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || activeEl.isContentEditable) {
          return;
        }
      }
      var watch02 = document.getElementById("watch-02");
      var insideWatch02 = Boolean(watch02 && activeEl && typeof watch02.contains === "function" && watch02.contains(activeEl));
      var onBody = !activeEl || activeEl === document.body || activeEl === document.documentElement;
      if ((ev.key >= "1" && ev.key <= "9") || insideWatch02 || onBody) {
        handleConstellationKey(ev, null);
      }
    });

    selectSister("zoe", null);
  }

  /* ------------------------------------------------------------------------
     4. WATCH III - ORNATE CATHEDRAL MINERAL STAINED-GLASS ROSE WINDOW
        (Fixed resize redraw + continuous rAF orbital light drift)
     ------------------------------------------------------------------------ */
  function initStainedGlass() {
    var canvas = document.getElementById("vigilGlassCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = 1160;
    var h = 360;
    var lx = 0.52;
    var ly = 0.42;
    var pointerX = 0.52;
    var pointerY = 0.42;
    var lastPointerTs = 0;
    var glassClock = 0.35;

    var PALETTE = [
      [46, 110, 134],   /* Mineral Teal */
      [184, 41, 94],    /* Carmine Peony */
      [217, 155, 38],   /* Saffron Gold */
      [114, 199, 227],  /* Mineral Cyan */
      [236, 232, 220],  /* Warm Archival Bone */
      [28, 78, 102]     /* Deep Cobalt Glass */
    ];

    function drawLancetPetal(cx, cy, rIn, rMid, rTip, a0, a1, fillStr, highlightStr, cameColor) {
      var midA = (a0 + a1) * 0.5;
      var tipX = cx + Math.cos(midA) * rTip;
      var tipY = cy + Math.sin(midA) * rTip;
      var shLX = cx + Math.cos(a0) * rMid;
      var shLY = cy + Math.sin(a0) * rMid;
      var shRX = cx + Math.cos(a1) * rMid;
      var shRY = cy + Math.sin(a1) * rMid;

      ctx.beginPath();
      ctx.arc(cx, cy, rIn, a0, a1, false);
      ctx.lineTo(shRX, shRY);
      ctx.quadraticCurveTo(
        cx + Math.cos(midA + (a1 - midA) * 0.45) * ((rMid + rTip) * 0.53),
        cy + Math.sin(midA + (a1 - midA) * 0.45) * ((rMid + rTip) * 0.53),
        tipX,
        tipY
      );
      ctx.quadraticCurveTo(
        cx + Math.cos(midA - (midA - a0) * 0.45) * ((rMid + rTip) * 0.53),
        cy + Math.sin(midA - (midA - a0) * 0.45) * ((rMid + rTip) * 0.53),
        shLX,
        shLY
      );
      ctx.closePath();
      ctx.fillStyle = fillStr;
      ctx.fill();

      if (highlightStr) {
        ctx.strokeStyle = highlightStr;
        ctx.lineWidth = 1.05;
        ctx.stroke();
      }

      /* Heavy leaded dark iron came rib */
      ctx.strokeStyle = cameColor || "#07090D";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    function renderGlass() {
      var vellum = isVellumTheme();
      var cameStroke = vellum ? "#0E131B" : "#07090D";
      ctx.fillStyle = vellum ? "#F2EDE0" : "#06080B";
      ctx.fillRect(0, 0, w, h);

      if (vellum) {
        /* Laid archival limestone courses & double copperplate spandrel border */
        ctx.strokeStyle = "rgba(14, 16, 18, 0.045)";
        ctx.lineWidth = 1;
        for (var sy = 12; sy < h; sy += 10) {
          ctx.beginPath();
          ctx.moveTo(0, sy);
          ctx.lineTo(w, sy);
          ctx.stroke();
        }
        ctx.strokeStyle = "#15485A";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = "rgba(14, 16, 18, 0.24)";
        ctx.lineWidth = 0.9;
        ctx.strokeRect(15, 15, w - 30, h - 30);
      } else {
        ctx.strokeStyle = "rgba(240, 188, 94, 0.16)";
        ctx.lineWidth = 1.1;
        ctx.strokeRect(12, 12, w - 24, h - 24);
      }

      var cx = w * 0.5;
      var cy = h * 0.5;
      var maxR = Math.min(w * 0.44, h * 0.43);
      var lightPx = lx * w;
      var lightPy = ly * h;

      /* 1. Radial caustic light bloom projected across stone / limestone surround */
      var caustX = cx + (cx - lightPx) * 0.28;
      var caustY = cy + (cy - lightPy) * 0.28;
      var causticBloom = ctx.createRadialGradient(caustX, caustY, maxR * 0.1, caustX, caustY, maxR * 1.72);
      if (vellum) {
        causticBloom.addColorStop(0, "rgba(217, 155, 38, 0.26)");
        causticBloom.addColorStop(0.38, "rgba(46, 110, 134, 0.20)");
        causticBloom.addColorStop(0.72, "rgba(184, 41, 94, 0.12)");
        causticBloom.addColorStop(1, "rgba(242, 237, 224, 0)");
      } else {
        causticBloom.addColorStop(0, "rgba(240, 188, 94, 0.25)");
        causticBloom.addColorStop(0.38, "rgba(46, 110, 134, 0.22)");
        causticBloom.addColorStop(0.70, "rgba(184, 41, 94, 0.12)");
        causticBloom.addColorStop(1, "rgba(6, 8, 11, 0)");
      }
      ctx.fillStyle = causticBloom;
      ctx.fillRect(0, 0, w, h);

      /* Projected caustic rays flanking the rose window */
      for (var cr = 0; cr < 16; cr += 1) {
        var rayA = (cr / 16) * Math.PI * 2 + glassClock * 0.08;
        var rx1 = cx + Math.cos(rayA) * (maxR * 1.03);
        var ry1 = cy + Math.sin(rayA) * (maxR * 1.03);
        var rx2 = caustX + Math.cos(rayA) * (maxR * 1.62);
        var ry2 = caustY + Math.sin(rayA) * (maxR * 1.48);
        if (vellum) {
          ctx.strokeStyle = cr % 2 === 0 ? "rgba(21, 72, 90, 0.12)" : "rgba(180, 118, 14, 0.14)";
        } else {
          ctx.strokeStyle = cr % 2 === 0 ? "rgba(114, 199, 227, 0.11)" : "rgba(240, 188, 94, 0.10)";
        }
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(rx1, ry1);
        ctx.lineTo(rx2, ry2);
        ctx.stroke();
      }

      /* Architectural folio labels on wide desktop canvas */
      if (w >= 640) {
        ctx.font = "600 10px monospace";
        ctx.fillStyle = vellum ? "#15485A" : "rgba(236, 232, 220, 0.72)";
        ctx.fillText("WATCH III // 72-FACET MINERAL ROSETTE", 26, 30);
        ctx.textAlign = "right";
        ctx.fillStyle = vellum ? "#664204" : "rgba(240, 188, 94, 0.80)";
        ctx.fillText(vellum ? "DAYLIGHT VELLUM CAUSTICS" : "NOCTURNAL OBSIDIAN CAUSTICS", w - 26, 30);
        ctx.textAlign = "start";
      }

      /* Outer stone reveal collar & dark leaded rose window wheel bed */
      if (vellum) {
        ctx.fillStyle = "#17212B";
        ctx.beginPath();
        ctx.arc(cx, cy, maxR + 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#15485A";
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }
      ctx.fillStyle = vellum ? "#0D1219" : "#080B10";
      ctx.beginPath();
      ctx.arc(cx, cy, maxR + 6, 0, Math.PI * 2);
      ctx.fill();

      /* 2. OUTER RING: 36 mineral glass petals + spandrel oculus jewels */
      var outerCount = 36;
      var r2Out = maxR * 0.62;
      var r3Mid = maxR * 0.87;
      var r3Tip = maxR * 0.98;
      for (var s3 = 0; s3 < outerCount; s3 += 1) {
        var a30 = (s3 / outerCount) * Math.PI * 2;
        var a31 = ((s3 + 1) / outerCount) * Math.PI * 2;
        var mid3 = (a30 + a31) * 0.5;
        var fx3 = cx + Math.cos(mid3) * (maxR * 0.80);
        var fy3 = cy + Math.sin(mid3) * (maxR * 0.80);
        var d3 = Math.hypot((fx3 - lightPx) / (maxR * 2.1), (fy3 - lightPy) / (maxR * 2.1));
        var minA3 = vellum ? 0.76 : 0.44;
        var alpha3 = Math.max(minA3, Math.min(0.98, (vellum ? 1.16 : 1.10) - d3 * (vellum ? 0.55 : 0.88)));
        var c3 = PALETTE[(s3 + 1) % PALETTE.length];
        var boost3 = Math.max(0, (vellum ? 0.44 : 0.38) - d3 * 0.45);
        var rCol3 = Math.min(255, Math.round(c3[0] + boost3 * 92));
        var gCol3 = Math.min(255, Math.round(c3[1] + boost3 * 82));
        var bCol3 = Math.min(255, Math.round(c3[2] + boost3 * 66));

        drawLancetPetal(
          cx,
          cy,
          r2Out,
          r3Mid,
          r3Tip,
          a30,
          a31,
          "rgba(" + rCol3 + "," + gCol3 + "," + bCol3 + "," + alpha3.toFixed(2) + ")",
          vellum ? "rgba(255, 250, 238, 0.42)" : "rgba(248, 244, 234, 0.32)",
          cameStroke
        );

        /* Tiny quatrefoil oculus roundel at every 3rd spandrel */
        if (s3 % 3 === 0) {
          var ox = cx + Math.cos(a30) * (maxR * 0.93);
          var oy = cy + Math.sin(a30) * (maxR * 0.93);
          ctx.fillStyle = "rgba(240, 188, 94, 0.92)";
          ctx.beginPath();
          ctx.arc(ox, oy, Math.max(2.2, maxR * 0.022), 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = cameStroke;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      /* 3. MIDDLE RING: 24 Gothic lancet facets */
      var midCount = 24;
      var r1Out = maxR * 0.31;
      var r2Mid = maxR * 0.53;
      for (var s2 = 0; s2 < midCount; s2 += 1) {
        var a20 = (s2 / midCount) * Math.PI * 2;
        var a21 = ((s2 + 1) / midCount) * Math.PI * 2;
        var mid2 = (a20 + a21) * 0.5;
        var fx2 = cx + Math.cos(mid2) * (maxR * 0.46);
        var fy2 = cy + Math.sin(mid2) * (maxR * 0.46);
        var d2 = Math.hypot((fx2 - lightPx) / (maxR * 1.9), (fy2 - lightPy) / (maxR * 1.9));
        var minA2 = vellum ? 0.80 : 0.48;
        var alpha2 = Math.max(minA2, Math.min(0.99, (vellum ? 1.18 : 1.14) - d2 * (vellum ? 0.52 : 0.86)));
        var c2 = PALETTE[(s2 * 2) % PALETTE.length];
        var boost2 = Math.max(0, (vellum ? 0.48 : 0.44) - d2 * 0.5);
        var rCol2 = Math.min(255, Math.round(c2[0] + boost2 * 96));
        var gCol2 = Math.min(255, Math.round(c2[1] + boost2 * 86));
        var bCol2 = Math.min(255, Math.round(c2[2] + boost2 * 70));

        drawLancetPetal(
          cx,
          cy,
          r1Out,
          r2Mid,
          r2Out,
          a20,
          a21,
          "rgba(" + rCol2 + "," + gCol2 + "," + bCol2 + "," + alpha2.toFixed(2) + ")",
          "rgba(240, 188, 94, 0.44)",
          cameStroke
        );
      }

      /* 4. INNER RING: 12-petal jewel core */
      var innerCount = 12;
      var rCore = maxR * 0.095;
      var r1Mid = maxR * 0.24;
      for (var s1 = 0; s1 < innerCount; s1 += 1) {
        var a10 = (s1 / innerCount) * Math.PI * 2;
        var a11 = ((s1 + 1) / innerCount) * Math.PI * 2;
        var mid1 = (a10 + a11) * 0.5;
        var fx1 = cx + Math.cos(mid1) * (maxR * 0.20);
        var fy1 = cy + Math.sin(mid1) * (maxR * 0.20);
        var d1 = Math.hypot((fx1 - lightPx) / (maxR * 1.7), (fy1 - lightPy) / (maxR * 1.7));
        var minA1 = vellum ? 0.86 : 0.58;
        var alpha1 = Math.max(minA1, Math.min(0.99, 1.18 - d1 * (vellum ? 0.45 : 0.80)));
        var c1 = PALETTE[(s1 + 2) % 5];
        var rCol1 = Math.min(255, Math.round(c1[0] + 38));
        var gCol1 = Math.min(255, Math.round(c1[1] + 32));
        var bCol1 = Math.min(255, Math.round(c1[2] + 28));

        drawLancetPetal(
          cx,
          cy,
          rCore,
          r1Mid,
          r1Out,
          a10,
          a11,
          "rgba(" + rCol1 + "," + gCol1 + "," + bCol1 + "," + alpha1.toFixed(2) + ")",
          "rgba(255, 249, 234, 0.54)",
          cameStroke
        );
      }

      /* Central Ruby & Saffron jewel boss */
      var bossGrad = ctx.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, rCore);
      bossGrad.addColorStop(0, "#FFF9EA");
      bossGrad.addColorStop(0.45, "#F0BC5E");
      bossGrad.addColorStop(1, "#B8295E");
      ctx.fillStyle = bossGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, rCore, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = cameStroke;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      /* 5. Machined brass Gothic tracery rings & outer stone reveal */
      var traceryRadii = [rCore, r1Out, r2Out, maxR + 1, maxR + 6];
      for (var tr = 0; tr < traceryRadii.length; tr += 1) {
        if (vellum && tr === 4) {
          ctx.strokeStyle = "#8C6210";
        } else {
          ctx.strokeStyle = tr >= 3 ? "rgba(240, 188, 94, 0.84)" : "rgba(240, 188, 94, 0.56)";
        }
        ctx.lineWidth = tr === 3 ? 2.1 : 1.25;
        ctx.beginPath();
        ctx.arc(cx, cy, traceryRadii[tr], 0, Math.PI * 2);
        ctx.stroke();
      }

      /* Raking light caustic highlight sheen across the glass */
      var sheen = ctx.createRadialGradient(lightPx, lightPy, 4, lightPx, lightPy, maxR * 0.95);
      sheen.addColorStop(0, vellum ? "rgba(255, 252, 242, 0.28)" : "rgba(255, 250, 236, 0.24)");
      sheen.addColorStop(0.5, "rgba(240, 188, 94, 0.10)");
      sheen.addColorStop(1, "rgba(255, 250, 236, 0)");
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - maxR, cy - maxR, maxR * 2, maxR * 2);
      ctx.restore();
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(260, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Immediately render after setting canvas.width so Watch III is NEVER blank */
      renderGlass();
    }
    resize();
    window.addEventListener("resize", resize);
    themeWatchers.push(renderGlass);

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      lastPointerTs = Date.now();
    });

    function stepGlass() {
      glassClock += 0.02;
      var idleElapsed = Date.now() - lastPointerTs;
      var targetLX;
      var targetLY;
      if (lastPointerTs > 0 && idleElapsed < 3200) {
        targetLX = pointerX;
        targetLY = pointerY;
      } else {
        targetLX = 0.5 + Math.cos(glassClock * 0.72) * 0.24;
        targetLY = 0.5 + Math.sin(glassClock * 0.94) * 0.22;
      }
      lx += (targetLX - lx) * 0.08;
      ly += (targetLY - ly) * 0.08;
      renderGlass();

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(stepGlass);
      }
    }

    stepGlass();
  }

  /* ------------------------------------------------------------------------
     5. WATCH V - HIGH-DEFINITION 104x46 LIVING CURSOR-REACTIVE ASCII PORTRAIT
     ------------------------------------------------------------------------ */
  function initLivingAscii() {
    var canvas = document.getElementById("vigilAsciiCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var CHARS = " .,:;+*?%S#@";
    var COLS = 104;
    var ROWS = 46;
    var grids = Object.create(null);
    var gridsVellum = Object.create(null);

    function normalizeAsciiBuffer(buf) {
      var minV = 1.0;
      var maxV = 0.0;
      for (var i = 0; i < buf.length; i += 1) {
        var v = buf[i];
        if (v > 0.04 && v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      if (maxV <= minV + 0.08) {
        minV = 0.04;
        maxV = 0.96;
      }
      var span = Math.max(0.16, maxV - minV);
      for (var j = 0; j < buf.length; j += 1) {
        if (buf[j] <= 0.04) {
          buf[j] = 0;
        } else {
          var norm = Math.max(0, Math.min(1, (buf[j] - minV * 0.65) / span));
          buf[j] = Math.pow(norm, 0.78);
        }
      }
    }

    function computeEdgeMap(lumBuf, maskBuf) {
      var edges = new Float32Array(COLS * ROWS);
      function sampleLum(index, fallback) {
        if (maskBuf && maskBuf[index] <= 0.08) return fallback;
        return lumBuf[index];
      }
      for (var r = 1; r < ROWS - 1; r += 1) {
        for (var c = 1; c < COLS - 1; c += 1) {
          var idx = r * COLS + c;
          if (maskBuf && maskBuf[idx] <= 0.08) continue;
          var center = lumBuf[idx];
          var tl = sampleLum(idx - COLS - 1, center);
          var tc = sampleLum(idx - COLS, center);
          var tr = sampleLum(idx - COLS + 1, center);
          var ml = sampleLum(idx - 1, center);
          var mr = sampleLum(idx + 1, center);
          var bl = sampleLum(idx + COLS - 1, center);
          var bc = sampleLum(idx + COLS, center);
          var br = sampleLum(idx + COLS + 1, center);
          var gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
          var gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
          edges[idx] = Math.min(1, Math.hypot(gx, gy) * 0.65);
        }
      }
      return edges;
    }

    function proceduralGrid(kind) {
      var arr = new Float32Array(COLS * ROWS);
      for (var r = 0; r < ROWS; r += 1) {
        for (var c = 0; c < COLS; c += 1) {
          var nx = (c / (COLS - 1)) * 2 - 1;
          var ny = (r / (ROWS - 1)) * 2 - 1;
          var val = 0;
          if (kind === "wreath") {
            var wl = Math.hypot((nx + 0.30) * 1.15, ny * 0.95);
            var wr = Math.hypot((nx - 0.30) * 1.15, ny * 0.95);
            var leafL = Math.max(0, 1 - Math.abs(wl - 0.50) * 6.2);
            var leafR = Math.max(0, 1 - Math.abs(wr - 0.50) * 6.2);
            val = Math.max(leafL, leafR);
          } else if (kind === "roses") {
            var d1 = Math.hypot(nx + 0.26, ny - 0.05);
            var a1 = Math.atan2(ny - 0.05, nx + 0.26);
            var d2 = Math.hypot(nx - 0.26, ny + 0.07);
            var a2 = Math.atan2(ny + 0.07, nx - 0.26);
            var b1 = d1 < 0.55 ? (1 - d1 / 0.55) * (0.55 + 0.45 * Math.abs(Math.cos(a1 * 4 + d1 * 18))) : 0;
            var b2 = d2 < 0.50 ? (1 - d2 / 0.50) * (0.55 + 0.45 * Math.abs(Math.sin(a2 * 4 - d2 * 18))) : 0;
            val = Math.max(b1, b2);
          } else {
            var hd = Math.hypot(nx * 1.45, (ny + 0.16) * 1.16);
            if (hd < 0.58) {
              var dome = Math.sqrt(Math.max(0, 1 - hd * hd * 2.75));
              val = dome * (0.62 + 0.38 * Math.cos(nx * 5.2));
            }
            var shW = 0.66 - Math.max(0, 0.34 - ny) * 0.85;
            if (ny > 0.28 && ny < 0.9 && Math.abs(nx) < shW) {
              val = Math.max(val, (1 - Math.abs(nx) / shW) * 0.74);
            }
          }
          arr[r * COLS + c] = Math.max(0, Math.min(1, val));
        }
      }
      normalizeAsciiBuffer(arr);
      return arr;
    }

    grids.portrait = proceduralGrid("portrait");
    grids.roses = proceduralGrid("roses");
    grids.wreath = proceduralGrid("wreath");
    gridsVellum.portrait = grids.portrait;
    gridsVellum.roses = grids.roses;
    gridsVellum.wreath = grids.wreath;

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
          /* Compensate character cell aspect (~1:1.35) so portrait proportions stay true */
          var fitW = COLS * 0.88;
          var fitH = ROWS * 0.94;
          var scale = Math.min(fitW / iw, (fitH * 1.25) / ih);
          var dw = Math.min(COLS * 0.94, iw * scale);
          var dh = Math.min(ROWS * 0.94, (ih * scale) / 1.25);
          octx.drawImage(im, (COLS - dw) * 0.5, (ROWS - dh) * 0.5, dw, dh);
          var raw = octx.getImageData(0, 0, COLS, ROWS).data;
          var lumBuf = new Float32Array(COLS * ROWS);
          var maskBuf = new Float32Array(COLS * ROWS);
          var outDark = new Float32Array(COLS * ROWS);
          var outVellum = new Float32Array(COLS * ROWS);

          for (var i = 0; i < COLS * ROWS; i += 1) {
            var p = i * 4;
            var a = raw[p + 3] / 255;
            var lum = (0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2]) / 255;
            maskBuf[i] = a;
            lumBuf[i] = lum;
          }

          var edges = computeEdgeMap(lumBuf, maskBuf);

          var x0 = (COLS - dw) * 0.5;
          var y0 = (ROWS - dh) * 0.5;
          for (var k = 0; k < COLS * ROWS; k += 1) {
            var alpha = maskBuf[k];
            if (alpha <= 0.08) {
              outDark[k] = 0;
              outVellum[k] = 0;
              continue;
            }
            var kc = k % COLS;
            var kr = Math.floor(k / COLS);
            var lVal = lumBuf[k];
            var eVal = edges[k];
            if (isAlphaWoodcut) {
              var woodcutInk = alpha * (1.12 - lVal * 0.45);
              outDark[k] = woodcutInk;
              outVellum[k] = woodcutInk;
            } else if (key === "portrait") {
              /* Oval cameo falloff suppresses flat studio backdrop while sculpting facial features */
              var pnx = ((kc - x0) / Math.max(1, dw)) * 2 - 1;
              var pny = ((kr - y0) / Math.max(1, dh)) * 2 - 1;
              var oval = Math.hypot(pnx * 0.96, (pny - 0.04) * 0.90);
              var cameo = Math.max(0, Math.min(1, 1.24 - oval * 0.88));
              var darkContrast = Math.pow(Math.max(0, lVal - 0.14) / 0.86, 1.28);
              outDark[k] = Math.min(1, (darkContrast * 0.88 + eVal * 0.22) * (0.35 + 0.65 * cameo));
              var vellumInk = Math.pow(Math.max(0, 0.94 - lVal) / 0.94, 1.45) * 0.86 + eVal * 0.42;
              outVellum[k] = oval > 1.06 ? 0 : Math.min(1, vellumInk * cameo);
            } else {
              /* Studio plates on dark ground (Porcelain Roses): keep blank background & sculpt petal creases */
              outDark[k] = Math.min(1, lVal * 0.92 + eVal * 0.22);
              outVellum[k] = lVal <= 0.09 ? 0 : Math.min(1, 0.16 + Math.pow(1 - lVal, 1.2) * 0.54 + eVal * 0.52);
            }
          }

          normalizeAsciiBuffer(outDark);
          normalizeAsciiBuffer(outVellum);
          grids[key] = outDark;
          gridsVellum[key] = outVellum;
          drawAsciiFrame();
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
          drawAsciiFrame();
        });
      })(asciiBtns[b]);
    }

    var w = 1120;
    var h = 500;
    var px = 560;
    var py = 250;
    var clock = 0;

    function drawAsciiFrame() {
      var vellum = isVellumTheme();
      ctx.fillStyle = vellum ? "#F2EDE0" : "#050608";
      ctx.fillRect(0, 0, w, h);

      /* Subtle cursor proximity halo + museum plate-mark border */
      var loupe = ctx.createRadialGradient(px, py, 8, px, py, 165);
      if (vellum) {
        loupe.addColorStop(0, "rgba(217, 155, 38, 0.14)");
        loupe.addColorStop(1, "rgba(242, 237, 224, 0)");
      } else {
        loupe.addColorStop(0, "rgba(240, 188, 94, 0.10)");
        loupe.addColorStop(1, "rgba(5, 6, 8, 0)");
      }
      ctx.fillStyle = loupe;
      ctx.fillRect(0, 0, w, h);

      if (vellum) {
        ctx.strokeStyle = "rgba(21, 72, 90, 0.34)";
        ctx.lineWidth = 1.4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = "rgba(13, 16, 20, 0.14)";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
      } else {
        ctx.strokeStyle = "rgba(240, 188, 94, 0.16)";
        ctx.lineWidth = 1.0;
        ctx.strokeRect(6, 6, w - 12, h - 12);
      }

      var cellW = w / COLS;
      var cellH = h / ROWS;
      var fontPx = Math.max(7, Math.min(13, Math.round(Math.min(cellW * 1.12, cellH * 0.94))));
      ctx.font = "700 " + fontPx + "px ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      var sourceBank = vellum ? gridsVellum : grids;
      var grid = sourceBank[activeKey] || sourceBank.portrait || grids.portrait;
      for (var r = 0; r < ROWS; r += 1) {
        for (var c = 0; c < COLS; c += 1) {
          var v = grid[r * COLS + c];
          if (v < 0.05) continue;
          var gx = (c + 0.5) * cellW;
          var gy = (r + 0.5) * cellH;
          var dist = Math.hypot(gx - px, gy - py);
          var ripple = dist < 150 ? (1 - dist / 150) * 0.26 : 0;
          var breath = Math.sin(clock + c * 0.12 + r * 0.16) * 0.032;
          var level = Math.max(0, Math.min(0.999, v + ripple + breath));
          var chIdx = Math.floor(level * CHARS.length);
          var ch = CHARS.charAt(chIdx);
          if (ch === " ") continue;

          if (vellum) {
            /* Daylight Vellum AAA letterpress inks (> 8.1:1 contrast on #F2EDE0) */
            if (dist < 112) {
              ctx.fillStyle = "#664204";
            } else if (level > 0.70) {
              ctx.fillStyle = "#0D1014";
            } else if (level > 0.40) {
              ctx.fillStyle = "#15485A";
            } else {
              ctx.fillStyle = "#2B3540";
            }
          } else {
            /* Nocturnal Obsidian AAA phosphor-bone inks (> 10.3:1 contrast on #050608) */
            if (dist < 112) {
              ctx.fillStyle = "#F0BC5E";
            } else if (level > 0.72) {
              ctx.fillStyle = "#FAF6EA";
            } else if (level > 0.40) {
              ctx.fillStyle = "#ECE8DC";
            } else {
              ctx.fillStyle = "#72C7E3";
            }
          }
          ctx.fillText(ch, gx, gy);
        }
      }
      ctx.textAlign = "start";
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(300, Math.round(rect.width));
      h = Math.max(360, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      px = w * 0.5;
      py = h * 0.48;
      drawAsciiFrame();
    }
    resize();
    window.addEventListener("resize", resize);
    themeWatchers.push(drawAsciiFrame);

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
    });

    function renderAscii() {
      clock += 0.03;
      drawAsciiFrame();
      if (!prefersReducedMotion) {
        window.requestAnimationFrame(renderAscii);
      }
    }

    renderAscii();
  }

  initWatchWayfinding();
  initCandlelightTorch();
  initNineSisterSky();
  initStainedGlass();
  initLivingAscii();
})();
