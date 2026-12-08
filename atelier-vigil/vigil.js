/* ==========================================================================
   nuclide-research.com/atelier-vigil/vigil.js
   Exhibition No. 04 - The Vigil:
   - Per-Watch IntersectionObserver + document.hidden RAF sleep/wake controllers
     across Watch I (#vigilTorchCanvas), Watch III (#vigilGlassCanvas), and
     Watch V (#vigilAsciiCanvas) with synchronous Frame-0 & resize rendering
   - Deterministic 96x96 Atelier paper-grain (#2E6E86, #58B8C4, #D97A38,
     #F0BC5E, #07080A), Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B)
     Bezier wave contours, and double-hairline frames (outer 1px + 4px inset)
   - Watch I: Flickering candlelight cursor torch, beeswax taper, responsive
     vow wrapping, and Nocturnal / Daylight Vellum museum mat & lantern modes
   - Watch II: Interactive <svg id="vigilSky"> 9-Sister hexagonal astrolabe
     with >= 45px mobile star touch targets and 1..9 / Arrow keyboard cycling
   - Watch III: 72-facet cathedral mineral stained-glass rose window (12/24/36)
     with radial caustic bloom in Nocturnal Obsidian & Daylight Vellum
   - Watch V: 104x46 living cursor-reactive ASCII portrait with pre-baked
     Zoe portrait cameo grids (instant Frame-0 & offline file:// fidelity)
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

  /* ------------------------------------------------------------------------
     THEME SYNCHRONIZATION & PER-WATCH RAF LIFECYCLE GOVERNANCE
     ------------------------------------------------------------------------ */
  var themeWatchers = [];
  var watchControllers = [];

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

  function isElementNearViewport(el) {
    if (!el || typeof el.getBoundingClientRect !== "function") return true;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    var vh =
      window.innerHeight ||
      (document.documentElement && document.documentElement.clientHeight) ||
      900;
    var vw =
      window.innerWidth ||
      (document.documentElement && document.documentElement.clientWidth) ||
      1440;
    return r.bottom > -48 && r.top < vh + 48 && r.right > 0 && r.left < vw;
  }

  function createWatchRafController(canvasEl, stepFn, renderSyncFn) {
    var ctrl = {
      canvas: canvasEl,
      inView: isElementNearViewport(canvasEl),
      rafId: 0,
      frames: 0,
      sync: null,
      renderOnce: renderSyncFn
    };

    function loop() {
      ctrl.rafId = 0;
      if (!ctrl.inView || document.hidden || prefersReducedMotion) {
        canvasEl.setAttribute("data-raf-state", "sleeping");
        return;
      }
      ctrl.frames += 1;
      stepFn();
      canvasEl.setAttribute("data-raf-state", "running");
      ctrl.rafId = window.requestAnimationFrame(loop);
    }

    function sync() {
      var shouldRun = Boolean(ctrl.inView && !document.hidden && !prefersReducedMotion);
      if (shouldRun) {
        canvasEl.setAttribute("data-raf-state", "running");
        if (ctrl.rafId === 0) {
          ctrl.rafId = window.requestAnimationFrame(loop);
        }
      } else {
        if (ctrl.rafId !== 0) {
          window.cancelAnimationFrame(ctrl.rafId);
          ctrl.rafId = 0;
        }
        canvasEl.setAttribute("data-raf-state", "sleeping");
      }
    }

    ctrl.sync = sync;

    if (typeof window.IntersectionObserver === "function") {
      var io = new window.IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i += 1) {
            if (entries[i].target === canvasEl) {
              ctrl.inView = Boolean(entries[i].isIntersecting);
            }
          }
          sync();
        },
        { rootMargin: "48px 0px 48px 0px", threshold: 0.01 }
      );
      io.observe(canvasEl);
    } else {
      window.addEventListener(
        "scroll",
        function () {
          ctrl.inView = isElementNearViewport(canvasEl);
          sync();
        },
        { passive: true }
      );
    }

    watchControllers.push(ctrl);
    sync();
    return ctrl;
  }

  document.addEventListener("visibilitychange", function () {
    for (var i = 0; i < watchControllers.length; i += 1) {
      if (!document.hidden) {
        watchControllers[i].inView = isElementNearViewport(watchControllers[i].canvas);
      }
      watchControllers[i].sync();
    }
  });

  /* ------------------------------------------------------------------------
     DETERMINISTIC ATELIER PAPER-GRAIN, BEZIER WAVES & DOUBLE-HAIRLINE FRAMES
     Pigments: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A + #72C7E3 / #1D4E6B
     ------------------------------------------------------------------------ */
  var grainTileCache = {
    nocturnal: null,
    vellum: null
  };

  function getGrainTile(mode) {
    if (grainTileCache[mode]) return grainTileCache[mode];
    try {
      var tile = document.createElement("canvas");
      var size = 96;
      tile.width = size;
      tile.height = size;
      var tctx = tile.getContext("2d");
      if (!tctx || typeof tctx.createImageData !== "function") return null;
      var imgData = tctx.createImageData(size, size);
      var buf = imgData.data;
      /* Canonical Atelier paper-grain palette: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A */
      var pigments = [
        [46, 110, 134],
        [88, 184, 196],
        [217, 122, 56],
        [240, 188, 94],
        [7, 8, 10]
      ];
      for (var y = 0; y < size; y += 1) {
        for (var x = 0; x < size; x += 1) {
          var idx = (y * size + x) * 4;
          var h = ((x * 374761393) ^ (y * 668265263) ^ 0x5bf03635) >>> 0;
          h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
          var pick = h & 31;
          var alpha = 0;
          var rgb = pigments[4];
          if (mode === "vellum") {
            if (pick === 0) {
              rgb = pigments[0];
              alpha = 11;
            } else if (pick === 1) {
              rgb = pigments[2];
              alpha = 9;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 11;
            } else if (pick === 3) {
              rgb = pigments[4];
              alpha = 10;
            }
          } else {
            if (pick === 0) {
              rgb = pigments[1];
              alpha = 13;
            } else if (pick === 1) {
              rgb = pigments[0];
              alpha = 15;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 11;
            } else if (pick === 3) {
              rgb = pigments[2];
              alpha = 9;
            } else if ((pick & 7) === 0) {
              rgb = pigments[4];
              alpha = 16;
            }
          }
          buf[idx] = rgb[0];
          buf[idx + 1] = rgb[1];
          buf[idx + 2] = rgb[2];
          buf[idx + 3] = alpha;
        }
      }
      tctx.putImageData(imgData, 0, 0);
      grainTileCache[mode] = tile;
      return tile;
    } catch (_err) {
      return null;
    }
  }

  function applyPaperGrain(targetCtx, x, y, w, h, vellumMode) {
    var tile = getGrainTile(vellumMode ? "vellum" : "nocturnal");
    if (!tile || typeof targetCtx.createPattern !== "function") return;
    try {
      var pat = targetCtx.createPattern(tile, "repeat");
      if (pat) {
        targetCtx.save();
        targetCtx.fillStyle = pat;
        targetCtx.fillRect(x, y, w, h);
        targetCtx.restore();
      }
    } catch (_err) {
      /* Ignore constrained canvas pattern limits */
    }
  }

  function drawBezierWaves(targetCtx, w, h, phase, vellumMode) {
    targetCtx.save();
    var count = 4;
    for (var i = 0; i < count; i += 1) {
      var ratio = (i + 1) / (count + 1);
      var baseY = h * (0.14 + ratio * 0.72);
      var amp = (8 + i * 2.8) * (w >= 680 ? 1.0 : 0.65);
      var d1 = Math.sin(phase * 0.55 + i * 1.18) * amp;
      var d2 = Math.cos(phase * 0.44 + i * 0.96) * amp * 0.85;
      var isCyan = i % 2 === 1;
      if (vellumMode) {
        targetCtx.strokeStyle = isCyan
          ? "rgba(46, 110, 134, 0.11)"
          : "rgba(29, 78, 107, 0.13)";
      } else {
        targetCtx.strokeStyle = isCyan
          ? "rgba(114, 199, 227, 0.10)"
          : "rgba(29, 78, 107, 0.24)";
      }
      targetCtx.lineWidth = isCyan ? 0.95 : 1.2;
      targetCtx.beginPath();
      targetCtx.moveTo(16, baseY + d1 * 0.35);
      targetCtx.bezierCurveTo(
        w * 0.32,
        baseY - d1 - 8,
        w * 0.68,
        baseY + d2 + 8,
        w - 16,
        baseY - d2 * 0.35
      );
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function drawDoubleHairlineFrame(targetCtx, w, h, inset, vellumMode) {
    var o = Math.round(inset) + 0.5;
    var ow = Math.round(w) - o * 2;
    var oh = Math.round(h) - o * 2;
    if (ow <= 16 || oh <= 16) return;
    targetCtx.save();
    targetCtx.lineWidth = 1;
    targetCtx.strokeStyle = vellumMode
      ? "rgba(21, 72, 90, 0.42)"
      : "rgba(240, 188, 94, 0.24)";
    targetCtx.strokeRect(o, o, ow, oh);

    /* 4px inset 1px hairline rule */
    targetCtx.strokeStyle = vellumMode
      ? "rgba(117, 77, 6, 0.28)"
      : "rgba(114, 199, 227, 0.16)";
    targetCtx.strokeRect(o + 4, o + 4, ow - 8, oh - 8);
    targetCtx.restore();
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
      "III. Preserve every counterexample and abstention in the light.",
      "IV.  Run deterministically offline with zero cloud telemetry.",
      "V.   Hold every computational output under human review."
    ];

    var w = 1160;
    var h = 440;
    var tx = 580;
    var ty = 365;
    var targetX = 580;
    var targetY = 365;
    var fullLantern = false;
    var t = 0.4;
    var torchCtrl = null;

    function wrapLineToWidth(lineText, maxWidth) {
      if (ctx.measureText(lineText).width <= maxWidth) {
        return [lineText];
      }
      var words = lineText.split(/\s+/);
      var lines = [];
      var current = words[0] || "";
      for (var wi = 1; wi < words.length; wi += 1) {
        var candidate = current + " " + words[wi];
        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          lines.push(current);
          current = words[wi];
        }
      }
      if (current) lines.push(current);
      return lines;
    }

    function renderTorchFrame() {
      var vellum = isVellumTheme();
      var vellumLantern = Boolean(vellum && fullLantern);
      var flicker = 1 + Math.sin(t * 2.3) * 0.042 + Math.cos(t * 5.7) * 0.022;
      var matPad = vellum && !vellumLantern ? 10 : 0;

      if (vellumLantern) {
        /* Sunlit archival rag-paper lantern sheet in Daylight Vellum */
        ctx.fillStyle = "#F4EFE2";
        ctx.fillRect(0, 0, w, h);
        applyPaperGrain(ctx, 0, 0, w, h, true);
        drawBezierWaves(ctx, w, h, t * 0.25, true);
      } else {
        if (matPad > 0) {
          ctx.fillStyle = "#F2EDE0";
          ctx.fillRect(0, 0, w, h);
          applyPaperGrain(ctx, 0, 0, w, h, true);
        }
        ctx.fillStyle = "#07080A";
        ctx.fillRect(matPad, matPad, w - matPad * 2, h - matPad * 2);
        applyPaperGrain(ctx, matPad, matPad, w - matPad * 2, h - matPad * 2, false);
        drawBezierWaves(ctx, w, h, t * 0.25, false);
      }

      /* Double-hairline copperplate border (outer 1px + 4px inset 1px) */
      if (matPad > 0) {
        drawDoubleHairlineFrame(ctx, w, h, 4, true);
        ctx.strokeStyle = "rgba(240, 188, 94, 0.24)";
        ctx.lineWidth = 1;
        ctx.strokeRect(matPad + 6.5, matPad + 6.5, w - (matPad + 6.5) * 2, h - (matPad + 6.5) * 2);
      } else {
        drawDoubleHairlineFrame(ctx, w, h, 10, vellumLantern);
      }

      /* Ambient warm saffron halo around torch or full lantern */
      var radius = (fullLantern ? Math.max(w, h) * 0.98 : Math.max(305, h * 0.74)) * flicker;
      var halo = ctx.createRadialGradient(tx, ty, 8, tx, ty, radius);
      if (vellumLantern) {
        halo.addColorStop(0, "rgba(217, 155, 38, 0.22)");
        halo.addColorStop(0.55, "rgba(46, 110, 134, 0.08)");
        halo.addColorStop(1, "rgba(244, 239, 226, 0)");
      } else {
        halo.addColorStop(0, "rgba(240, 188, 94, 0.34)");
        halo.addColorStop(0.45, "rgba(217, 155, 38, 0.14)");
        halo.addColorStop(0.78, "rgba(184, 41, 94, 0.045)");
        halo.addColorStop(1, "rgba(7, 8, 10, 0)");
      }
      ctx.fillStyle = halo;
      ctx.fillRect(matPad, matPad, w - matPad * 2, h - matPad * 2);

      /* Inscribed calligraphic vows illuminated by proximity to flame */
      var fontSize = w < 440 ? 13.5 : w < 680 ? 15.5 : 20.5;
      ctx.font = "italic 600 " + fontSize + "px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      var maxTextW = Math.max(220, w - (matPad + 28) * 2);
      var topY = h * (w < 520 ? 0.14 : 0.15);
      var stepY = h * (w < 520 ? 0.135 : 0.128);

      for (var i = 0; i < VOW_LINES.length; i += 1) {
        var ly = topY + i * stepY;
        var dy = ly - ty;
        var dx = w * 0.5 - tx;
        var dist = Math.hypot(dx * 0.34, dy);
        var wrapped = wrapLineToWidth(VOW_LINES[i], maxTextW);
        var subLineStep = fontSize * 1.18;
        var startSubY = ly - ((wrapped.length - 1) * subLineStep) * 0.5;

        if (vellumLantern) {
          ctx.fillStyle = "#0D1014";
        } else {
          var lum = fullLantern
            ? 0.96
            : Math.max(0.18, Math.min(0.99, 1.24 - dist / (285 * flicker)));
          ctx.fillStyle = "rgba(236, 232, 220," + lum.toFixed(2) + ")";
        }

        for (var sl = 0; sl < wrapped.length; sl += 1) {
          ctx.fillText(wrapped[sl], w * 0.5, startSubY + sl * subLineStep);
        }
      }
      ctx.textAlign = "start";
      ctx.textBaseline = "alphabetic";

      /* Slender beeswax taper silhouette + multi-layered flickering candle flame */
      if (!fullLantern) {
        var sway = Math.sin(t * 3.1) * 3.0;
        ctx.save();

        var taperTop = ty + 13;
        var maxBottom = h - matPad - 12;
        var taperH = Math.min(72, Math.max(24, maxBottom - taperTop));
        if (taperH > 8) {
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

          ctx.strokeStyle = "rgba(255, 246, 222, 0.65)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(tx, taperTop, 4.4, 1.6, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        /* Charred cotton wick & ember tip */
        ctx.strokeStyle = "#1C1713";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, taperTop);
        ctx.quadraticCurveTo(tx + sway * 0.15, ty + 8, tx + sway * 0.25, ty + 4.5);
        ctx.stroke();

        ctx.fillStyle = "#F284AE";
        ctx.beginPath();
        ctx.arc(tx + sway * 0.25, ty + 5, 1.3, 0, Math.PI * 2);
        ctx.fill();

        /* Outer amber flame mantle */
        ctx.beginPath();
        ctx.moveTo(tx, ty + 9);
        ctx.quadraticCurveTo(tx - 12.5, ty - 1, tx + sway * 1.15, ty - 24 * flicker);
        ctx.quadraticCurveTo(tx + 12.5, ty - 1, tx, ty + 9);
        ctx.closePath();
        ctx.fillStyle = "rgba(217, 155, 38, 0.34)";
        ctx.fill();

        /* Middle Saffron teardrop flame */
        ctx.beginPath();
        ctx.moveTo(tx, ty + 8);
        ctx.quadraticCurveTo(tx - 9.2, ty + 0.5, tx + sway, ty - 19 * flicker);
        ctx.quadraticCurveTo(tx + 9.2, ty + 0.5, tx, ty + 8);
        ctx.closePath();
        ctx.fillStyle = "rgba(240, 188, 94, 0.94)";
        ctx.fill();

        /* Blue-teal oxygenation collar */
        ctx.beginPath();
        ctx.arc(tx, ty + 6, 3.5, 0, Math.PI, false);
        ctx.fillStyle = "rgba(114, 199, 227, 0.42)";
        ctx.fill();

        /* Luminous ivory-white inner core */
        ctx.beginPath();
        ctx.ellipse(tx + sway * 0.3, ty - 1.5, 3.5, 6.0 * flicker, sway * 0.03, 0, Math.PI * 2);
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
      /* Upright vigil taper rests below the fifth vow line so zero glyphs are occluded on boot */
      targetX = w * 0.5;
      targetY = h * 0.81;
      tx = targetX;
      ty = targetY;
      renderTorchFrame();
    }

    resize();
    window.addEventListener("resize", resize);
    themeWatchers.push(renderTorchFrame);

    function handleTorchPointer(e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(24, Math.min(w - 24, e.clientX - rect.left));
      targetY = Math.max(34, Math.min(h - 22, e.clientY - rect.top));
      if (prefersReducedMotion || !torchCtrl || torchCtrl.rafId === 0) {
        tx = targetX;
        ty = targetY;
        renderTorchFrame();
      }
    }

    canvas.addEventListener("pointerdown", handleTorchPointer);
    canvas.addEventListener("pointermove", handleTorchPointer);

    if (lanternBtn) {
      lanternBtn.addEventListener("click", function () {
        fullLantern = !fullLantern;
        lanternBtn.classList.toggle("is-active", fullLantern);
        lanternBtn.setAttribute("aria-pressed", fullLantern ? "true" : "false");
        lanternBtn.textContent = fullLantern
          ? "Return to Candlelight Torch"
          : "Raise Full Lantern Light";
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
    }

    torchCtrl = createWatchRafController(canvas, stepTorch, renderTorchFrame);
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
        domain: "Center Coordinator & Three-Pillar Synthesis",
        note:
          "Zoe anchors the hexagonal Honeycomb at (0, 0). She enforces Answer, Ask, or Abstain gates and non-clinical research limits across every room."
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
          "Gemma drafts deterministic vector diagrams, printable plates, and structured visual geometry at (0, -1) north of center."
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
          "Tosi guards low-level UEFI boot paths, Linux daemons, and deterministic PipeWire hardware gates at (1, -1)."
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
          "Mono audits SHA-384 Merkle manifests, strict Content Security Policy headers, and fail-closed safety rules at (2, -1)."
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
          "Tetra slices volumetric meshes, verifies kinematic structural bounds, and maps 3D point-cloud lattices at (1, 0)."
      },
      {
        id: "eliza",
        name: "Eliza",
        coord: "(0, 1)",
        signet: "DOS",
        x: 310,
        y: 364,
        domain: "Offline Safe-Mode Sentinel & Zero-Cloud Tracker",
        note:
          "Eliza tracks local deterministic state in Gear-1 offline mode with zero network calls at (0, 1)."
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
          "Sage verifies symbolic bounds, calibrated evaluation rulers, and primary literature synthesis at (-1, 1)."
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
          "Flora curates preclinical botanical benchmarks and fifteen antique woodcut herbarium plates at (-2, 1)."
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
          "Lumen calibrates spectral caustics, five-band voice equalization, and local optical waveforms at (-1, 0)."
      }
    ];

    var outerFrameRect = null;
    var innerFrameRect = null;

    /* Opaque celestial astrolabe backing (> 15:1 AAA SVG text contrast in Nocturnal & Vellum) */
    if (backdropG) {
      var bgRect = document.createElementNS(SVG_NS, "rect");
      bgRect.setAttribute("x", "0");
      bgRect.setAttribute("y", "0");
      bgRect.setAttribute("width", "620");
      bgRect.setAttribute("height", "460");
      bgRect.setAttribute("rx", "10");
      bgRect.setAttribute("fill", "#060A10");
      backdropG.appendChild(bgRect);

      /* Double-hairline astrolabe plate-mark frame (outer 1px + 4px inset 1px) */
      outerFrameRect = document.createElementNS(SVG_NS, "rect");
      outerFrameRect.setAttribute("x", "6");
      outerFrameRect.setAttribute("y", "6");
      outerFrameRect.setAttribute("width", "608");
      outerFrameRect.setAttribute("height", "448");
      outerFrameRect.setAttribute("rx", "8");
      outerFrameRect.setAttribute("fill", "none");
      outerFrameRect.setAttribute("stroke-width", "1.1");
      backdropG.appendChild(outerFrameRect);

      innerFrameRect = document.createElementNS(SVG_NS, "rect");
      innerFrameRect.setAttribute("x", "10");
      innerFrameRect.setAttribute("y", "10");
      innerFrameRect.setAttribute("width", "600");
      innerFrameRect.setAttribute("height", "440");
      innerFrameRect.setAttribute("rx", "6");
      innerFrameRect.setAttribute("fill", "none");
      innerFrameRect.setAttribute("stroke-width", "0.95");
      backdropG.appendChild(innerFrameRect);

      /* Subtle concentric celestial astrolabe rings & cardinal axis ticks around Zoe (310, 230) */
      var orbitRadii = [126, 204];
      for (var or = 0; or < orbitRadii.length; or += 1) {
        var orb = document.createElementNS(SVG_NS, "circle");
        orb.setAttribute("cx", "310");
        orb.setAttribute("cy", "230");
        orb.setAttribute("r", String(orbitRadii[or]));
        orb.setAttribute("fill", "none");
        orb.setAttribute("stroke", or === 0 ? "rgba(114, 199, 227, 0.12)" : "rgba(29, 78, 107, 0.28)");
        orb.setAttribute("stroke-width", "1");
        backdropG.appendChild(orb);
      }

      var ticks = [
        [310, 14, 310, 24],
        [310, 436, 310, 446],
        [14, 230, 24, 230],
        [596, 230, 606, 230]
      ];
      for (var tk = 0; tk < ticks.length; tk += 1) {
        var tickLine = document.createElementNS(SVG_NS, "line");
        tickLine.setAttribute("x1", String(ticks[tk][0]));
        tickLine.setAttribute("y1", String(ticks[tk][1]));
        tickLine.setAttribute("x2", String(ticks[tk][2]));
        tickLine.setAttribute("y2", String(ticks[tk][3]));
        tickLine.setAttribute("stroke", "rgba(240, 188, 94, 0.42)");
        tickLine.setAttribute("stroke-width", "1.1");
        backdropG.appendChild(tickLine);
      }

      for (var f = 0; f < 48; f += 1) {
        var dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("cx", String((f * 137) % 584 + 18));
        dot.setAttribute("cy", String((f * 89) % 424 + 18));
        dot.setAttribute("r", f % 5 === 0 ? "1.5" : "0.9");
        dot.setAttribute("fill", "rgba(236, 232, 220, 0.30)");
        backdropG.appendChild(dot);
      }
    }

    function syncSkyTheme() {
      var vellum = isVellumTheme();
      if (outerFrameRect) {
        outerFrameRect.setAttribute(
          "stroke",
          vellum ? "rgba(240, 188, 94, 0.46)" : "rgba(240, 188, 94, 0.24)"
        );
      }
      if (innerFrameRect) {
        innerFrameRect.setAttribute(
          "stroke",
          vellum ? "rgba(114, 199, 227, 0.28)" : "rgba(114, 199, 227, 0.16)"
        );
      }
    }
    syncSkyTheme();
    themeWatchers.push(syncSkyTheme);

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
    var labelBgEls = Object.create(null);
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
        if (labelBgEls[sid]) {
          labelBgEls[sid].setAttribute(
            "stroke",
            active ? "rgba(240, 188, 94, 0.72)" : "rgba(114, 199, 227, 0.24)"
          );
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

        /* 90x90 SVG-unit transparent touch target (>= 45x45 CSS px on 375px mobile) */
        var hitTarget = document.createElementNS(SVG_NS, "circle");
        hitTarget.setAttribute("cx", String(sis.x));
        hitTarget.setAttribute("cy", String(sis.y + 8));
        hitTarget.setAttribute("r", "45");
        hitTarget.setAttribute("fill", "rgba(0, 0, 0, 0.001)");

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

        /* Opaque obsidian cartel backing pill so edges never lower SVG text contrast */
        var labelBg = document.createElementNS(SVG_NS, "rect");
        labelBg.setAttribute("x", String(sis.x - 33));
        labelBg.setAttribute("y", String(sis.y + 20));
        labelBg.setAttribute("width", "66");
        labelBg.setAttribute("height", "29");
        labelBg.setAttribute("rx", "5");
        labelBg.setAttribute("fill", "#090B0E");
        labelBg.setAttribute("stroke", "rgba(114, 199, 227, 0.24)");
        labelBg.setAttribute("stroke-width", "0.9");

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

        g.appendChild(hitTarget);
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
        labelBgEls[sis.id] = labelBg;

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
      var insideWatch02 = Boolean(
        watch02 && activeEl && typeof watch02.contains === "function" && watch02.contains(activeEl)
      );
      var onBody =
        !activeEl || activeEl === document.body || activeEl === document.documentElement;
      if ((ev.key >= "1" && ev.key <= "9") || insideWatch02 || onBody) {
        handleConstellationKey(ev, null);
      }
    });

    selectSister("zoe", null);
  }

  /* ------------------------------------------------------------------------
     4. WATCH III - ORNATE CATHEDRAL MINERAL STAINED-GLASS ROSE WINDOW
        (Per-watch IntersectionObserver + document.hidden sleep/wake)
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
    var glassCtrl = null;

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
      ctx.fillStyle = vellum ? "#F2EDE0" : "#07080A";
      ctx.fillRect(0, 0, w, h);

      applyPaperGrain(ctx, 0, 0, w, h, vellum);
      drawBezierWaves(ctx, w, h, glassClock * 0.35, vellum);

      if (vellum) {
        /* Laid archival limestone courses & double-hairline spandrel border */
        ctx.strokeStyle = "rgba(14, 16, 18, 0.042)";
        ctx.lineWidth = 1;
        for (var sy = 14; sy < h - 10; sy += 10) {
          ctx.beginPath();
          ctx.moveTo(14, sy);
          ctx.lineTo(w - 14, sy);
          ctx.stroke();
        }
      }
      drawDoubleHairlineFrame(ctx, w, h, 10, vellum);

      var cx = w * 0.5;
      var cy = h * 0.5;
      var maxR = Math.min(w * 0.44, h * 0.43);
      var lightPx = lx * w;
      var lightPy = ly * h;

      /* 1. Radial caustic light bloom projected across stone / limestone surround */
      var caustX = cx + (cx - lightPx) * 0.28;
      var caustY = cy + (cy - lightPy) * 0.28;
      var causticBloom = ctx.createRadialGradient(
        caustX,
        caustY,
        maxR * 0.1,
        caustX,
        caustY,
        maxR * 1.72
      );
      if (vellum) {
        causticBloom.addColorStop(0, "rgba(217, 155, 38, 0.26)");
        causticBloom.addColorStop(0.38, "rgba(46, 110, 134, 0.20)");
        causticBloom.addColorStop(0.72, "rgba(184, 41, 94, 0.12)");
        causticBloom.addColorStop(1, "rgba(242, 237, 224, 0)");
      } else {
        causticBloom.addColorStop(0, "rgba(240, 188, 94, 0.25)");
        causticBloom.addColorStop(0.38, "rgba(46, 110, 134, 0.22)");
        causticBloom.addColorStop(0.70, "rgba(184, 41, 94, 0.12)");
        causticBloom.addColorStop(1, "rgba(7, 8, 10, 0)");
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
        ctx.font = "600 10px ui-monospace, Menlo, Consolas, monospace";
        ctx.fillStyle = vellum ? "#15485A" : "rgba(236, 232, 220, 0.76)";
        ctx.fillText("WATCH III // 72-FACET MINERAL ROSETTE", 26, 30);
        ctx.textAlign = "right";
        ctx.fillStyle = vellum ? "#664204" : "rgba(240, 188, 94, 0.84)";
        ctx.fillText(
          vellum ? "DAYLIGHT VELLUM CAUSTICS" : "NOCTURNAL OBSIDIAN CAUSTICS",
          w - 26,
          30
        );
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
        var alpha3 = Math.max(
          minA3,
          Math.min(0.98, (vellum ? 1.16 : 1.10) - d3 * (vellum ? 0.55 : 0.88))
        );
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
        var alpha2 = Math.max(
          minA2,
          Math.min(0.99, (vellum ? 1.18 : 1.14) - d2 * (vellum ? 0.52 : 0.86))
        );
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
      /* Synchronous redraw after resize so Watch III is NEVER blank */
      renderGlass();
    }

    resize();
    window.addEventListener("resize", resize);
    themeWatchers.push(renderGlass);

    function handleGlassPointer(e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      lastPointerTs = Date.now();
      if (prefersReducedMotion || !glassCtrl || glassCtrl.rafId === 0) {
        lx = pointerX;
        ly = pointerY;
        renderGlass();
      }
    }

    canvas.addEventListener("pointerdown", handleGlassPointer);
    canvas.addEventListener("pointermove", handleGlassPointer);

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
    }

    glassCtrl = createWatchRafController(canvas, stepGlass, renderGlass);
  }

  /* ------------------------------------------------------------------------
     5. WATCH V - HIGH-DEFINITION 104x46 LIVING CURSOR-REACTIVE ASCII PORTRAIT
        (Pre-baked RLE-hex portrait cameo + per-watch RAF sleep/wake)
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

    /* Pre-baked 104x46 Zoe Portrait head-and-shoulders cameo grids ([0-9a-fz] RLE-hex)
       Guarantees instant Frame-0 fidelity and bypasses file:// cross-origin canvas taint */
    var PORTRAIT_DARK_HEX =
      "zf90406060604040504040606050607070706070504040404z4f0508090a0a09090806050506060606080809060606050606060606z4a080908081012120d121810090505070808070809090a0807070707070607070303z460e111612061513150b1d21190d0604090a080a090b13120c0807080607060808030404z4310100b171d140409090d0b211e1a0e0607050a0d090a0e191a10090a0a0a0a0707080504040405z400c0813100e0809191b16100b15161c150a0b0a0606z01040b0b140c060d0f100c090607060404040506z3e0b0d0c030f110b221f2115110b0914191408070a06030f0b16180b071a1d191e1409070708050504030306z3c160d080d05181209141b1205z0103z02060503z050b251d131026201b201c130f0a0809030507070706z3a161c100e1410080e180408090f1012110f0f1112141610121506101c1408241a211c1f241e10080706050707070606z3818120a07152725192d26130d131110181c1b1c22282c2a251d1d1d080a1b0a151b221f202322120a060605050907050506z36080e0a0a0f1724241e221f2210100e15202429323a393737393830221b0703z010a141512161b1a131008060605050607060505z34040809080c17252520221a1d2615071419212a3333302f312f2e31373623160b0c1813110f160e1116190b06080808080908070503z33080b0d0b0f121a1a1013111b170b09101f2a3230303031313132313136361d0911171c1f160a111015110805090908070808080604z321b1307z030c201e0b191b251003080a1f32312f2f3232313333333031392c140d1c22100e0c191b0b05070508080607090a070504z320d1217150d0913211a0a1b2515z010b070f2436333533323132343433323436361e0c1617100f14191a100a0c0706080a090708060504z32110f1313140d060c060507150b090cz0115282e3334393f3e36333433383c3a38250f1110130c1519130715130a080609080709090603z320b0b1f20121a12040d17190az010808071b1e1b1e1f1f1f2e3e36343c3f342f2c250e14111018130c14170d0e0a0f0b08080709080603z320c1d2321121417080c1f27140909z01161f1c22202419151d31383b351f1d1d1d210e0d140b140e0f1922180b0c120f08090809070503z320e1c2424260d12090a1a24100b0dz011b26150e10040e243532373f2613131918191006110e090c1c1a1c1c0f070c0b09090808050304z320c1b171d1d0f1909z01090c0b040b0618312d2d2e202d35383233392a2917090a1310z010f110b0b0e100b0a06080e0c0a070908050809z320a160f130c1c110b0e070605080d0b1530322e313437363330313532372e2b281f12z010c1417191809070e100b0d13120d0d0b05080cz3208161b1c120f08131b1404060d0c06162e312e3436363432313232303739372e27150306111b1e15z010e0d18110712100e100e0a0709z3208152009161203171e2110z010c070b1029333031323232342e2f3030333436362b1705030b140f06z010a0d0e0f090e100d0e100b060az32060909192c19051b1b1d1812110d1az011e362f31333335373638372f33333335221006030706050a06040507050c0d0a0b0a0c0e0606z320907112921240d131b141b2923181a0d1b2f31303031352d2338342b353131311d0a0b070509080c04090d07030b0a080a0907060508z32050711201e28160715121d242019190c1d252d2f2e3339342215172c332f312f160d160a050f0d0907140d090a070808060b0b0a0404z32090a12161f27140d1c14191a1d1a120d192125272a2c3039373234322f2e2e270c1317080c1212141013150f090b070903090c0c0a07z321509130f1c1d08161b1a1006100b100e15242424252b20101517152125282f1e080f0e030f120e0d120c0e0d080b060808060c0a0c0az32090a1a1b1916091320171412150b121111222324272b352b211b2c39292c2613050608z010c110c0e121417180b0c0a040604070b0c0az320509161d170c080c1e1e0e0e1117170914191f23262927333532312b2f2d1607z0204z010d110b07162a26180d130e05070707080a09z320707080c0b060c0c040f1614141d10061516162227242a3131322b2d2e1808z020705z010e0c070f1725250e1a1a0c07090608060805z33080b10051a191a16z01100c0809050f111a171621272a3130312c251f0f0505z010c0c04110808080e1212091c0f090e090608040404z33090c0e0b130f121809040404070a150d191c1b0f1418181916151e1c090a0az010f09050f090c14140e0d0e0d12150e080606050504z34080c0b0d0d0a1211z010a050908160e1b202225231f2125292d2e1d0b0a09z0108z010c0b070f150c0e121206191a100608080805z36090b0e0e151710060805040d1a141b2222282e313434302a2e2010060d0708z010c0d040a0a1115140a16151b0f08080908z380e090b0d0f0e0a0708030f1d14202326292727292828282b2613z01090c08z010b0a0513091316170917120d0c080707z3a11100c0b0b08090c0410191824222326262627272929272b190d070d060608060712090b04080b0b080b0d0a06z3c0a090909080c0ez010e181c2122222424252628272726262316080a08060a0a0808161617180d070a0b080dz3e09070a090a0bz010d17171d201e2424232527252426212524181212060b0c0c0c1e181318140d060a09z40060a0a0706040a16191e201f202422202221222322232628221b120a0b0c0f140f0d161717080bz430a0903040b1417201e1e1e20222222222222212424242727231c1109111818181a1b13z4705060d15151e1b1b1d20201f2021212022232221202024251d0d0b13141215zf4";

    var PORTRAIT_VELLUM_HEX =
      "zf90f0f0e10101010121211101111101011101011100f0f0fz4f0f1214131113151412121213121213131111121112121111111110z4a101212131314121318181a1615141514141513131415141313121111111112100fz46121613151212101114170e1b1916161614141415181718171213131312121013121110z430f0b0c0c0e15151813181c181218201818181a1a1d1b1c15121c1917141413131213131111100ez400e13131316191b1c1513181c2222121e1b1a1a201e1c1d1d1d21201e1d1b1818141414141312111110z3e120f151a15141513091a2421232726252625232020221a21221f2726251f1d161e18141414161212121210z3c0f130f151812151b222029241f2423252a282120222022262d1e1729291e0d12121e221d18141515141212100fz3a111516151a1e1b1f1f201a212323252a2b2e31343130322927272d202225221e110c10181d1c16161514141210100fz38101b201d1e151821161b2920191b2022252b2b27232122262d2c28282d1e2b2c251a1c190f182019171615151312111010z361611191b231e110a070d121d1e1c1a1e1b1e231e1b1613141a1d212b30282a272e2321201e1e181b1e1b171615151312121110z340f110f131517130e1c1a1b161b272420201e1b150d05z0204040814202c33282d2726231a161d1b12191e19181616141112111110z331414161517201c191f1919142c2620262721160a0403z02020503051222322c27281b141f211c1721231e1b191514141212111111z320e161e1a141926151a1b1e111f2b231f2c2d21100604030303z020404071c29362b28162f21241e1d2b211b1a1a1716161213141210z320e0e15181a191c172325251a2f271e26302b1c0d0c0a050303040403050714253525281f26202416222427201c1a1816141314151211z3210141017191c1c25221e252629251d2833291f222523211a0d06060609121723322727211a241c1b23231b191f1b1918161413141413z32141e1511151223202124252d2421242c30201e232934382d210c0b1a242a2d2933372d26251a22252025201d191c1d18151514151413z32201712131c121d222722172f2622273125171f2729282b362913152a3b362d28323e39292a292626200b22211f161818151515161413z3221180e07141c1c262529202c202229331d29262e343b362a21111e3431242d2e2f3d3836222d301d2a2f2722221f1b1a171617161514z321b161819171719271e2b2c25281f293823272c2c392f2a1910081d30303a382f2f3d373d2630322135362f231f1e1c1d191518151514z321d1713111a17211825292321271c293b270f1a212723160b0704141d282f3132373f363b32272328302e2e27221d17191b1819161512z321c1c0c12192529261d2d282624202b3928140c10110e080808070a0e121c222a343f37383b2927342b2527171d201d14131318171512z32151912181928242816242f27242128302c1d0c0a0704060a0909090809071222313f3833382b33322c272529241f1d17191612171212z3211171b1e14222525171929322c2c20273425100b09080d19191211130f0b162a383a333230292a282429202627221a1b171818151613z3211131f15081b28241d141c2127241e283328160d0d0c0e252a282620110f182d3c2f332e2d2a252a2b2b1d2825221b1a181516181513z3211131b170d1926262018171116191e2126251b1312130e1d262325200f141c2e392c2835322b28343228252822201a191a1914181513z3213151317101927251e131d26221f1f1c23221a15121b2b28241c1b1f18162434362a28353229242c2e251a211f1a19181b1b14141614z32101213160c1e25231816211f1a221b1d2621161211152c373e3f3d2913192b3b312d2d2c2e241c1d1c1e18211d181c17171816121212z3213161407181f1c2517191b1a1a24181f28231914130f212d363c2e1f1522323b2e2d2b2c312322221f27251e1c181c19161517140f0fz32101417141e231f2820181a1716141f2524221e19140f0d1b25271b0b202b3f302b292b2b311f21222919151e1f1a1d18161514131212z320f1014181a20262120281f1c24202824241d1c1c1615140d050a141c283a34272c282e2c2d1e201c251d1f1d13171c18151411131112z330e11141d181a182224232327272122221b151a1e1e202325221f25323b2b292d27292c261e1d221f1d1f20121d1b15141213131110z330f0e10151212121c26211b211f251b1d1f16191c1b2123201c182231332d272b262529211c1f1d16171a131a141617141212120f0ez34100e0f100f151a22211c1b19251c1b1e15161d23282a28241c1f2f352e212c2522241c1f2018171814171d18111b1312111010z36100e0d0f0b121e1e1b191d251c181c14131416191815100d1b2a352d2025202223191d1f1c181414161410111811100e0fz380c0f0e1314171819191b25181518120e0a06060505060a152332272b192422201c201818171615181217151212100ez3a0a0d0f101314151a1c231c17120c0a080504040404080f1d2a2c281a24201d1b1d1716151616141614100d110fz3c11100f1012111c1f231c15110a0908050405z0105070c14202a271c1f1d1b1a181f191917151913120f100dz3e0d0f0e1113191b201a15120b0908040507060705090f141d25241c1c1a15191e140b0e0b1615100f0ez400f0d121415161c1813100a060806030404040307090c12181c1f231d1412181310120d11111110z430f1315141916140e0606070703z01030403040607080a0e15181b1a1313100b0c070e13z4712121310100b050806050305040202030403030304060b1013121412080e08zf4";

    function decodeRleHexGrid(encoded) {
      var out = new Float32Array(COLS * ROWS);
      var writeIdx = 0;
      var i = 0;
      var total = COLS * ROWS;
      while (i < encoded.length && writeIdx < total) {
        if (encoded.charAt(i) === "z") {
          var run = parseInt(encoded.slice(i + 1, i + 3), 16) || 0;
          writeIdx = Math.min(total, writeIdx + run);
          i += 3;
        } else {
          var val = parseInt(encoded.slice(i, i + 2), 16) || 0;
          out[writeIdx] = Math.min(1, val / 63);
          writeIdx += 1;
          i += 2;
        }
      }
      return out;
    }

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

    function proceduralBotanicalGrid(kind) {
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
          } else {
            var d1 = Math.hypot(nx + 0.26, ny - 0.05);
            var a1 = Math.atan2(ny - 0.05, nx + 0.26);
            var d2 = Math.hypot(nx - 0.26, ny + 0.07);
            var a2 = Math.atan2(ny + 0.07, nx - 0.26);
            var b1 =
              d1 < 0.55
                ? (1 - d1 / 0.55) * (0.55 + 0.45 * Math.abs(Math.cos(a1 * 4 + d1 * 18)))
                : 0;
            var b2 =
              d2 < 0.50
                ? (1 - d2 / 0.50) * (0.55 + 0.45 * Math.abs(Math.sin(a2 * 4 - d2 * 18)))
                : 0;
            val = Math.max(b1, b2);
          }
          arr[r * COLS + c] = Math.max(0, Math.min(1, val));
        }
      }
      normalizeAsciiBuffer(arr);
      return arr;
    }

    grids.portrait = decodeRleHexGrid(PORTRAIT_DARK_HEX);
    gridsVellum.portrait = decodeRleHexGrid(PORTRAIT_VELLUM_HEX);
    grids.roses = proceduralBotanicalGrid("roses");
    grids.wreath = proceduralBotanicalGrid("wreath");
    gridsVellum.roses = grids.roses;
    gridsVellum.wreath = grids.wreath;

    var activeKey = "portrait";
    var w = 1120;
    var h = 500;
    var px = 560;
    var py = 250;
    var clock = 0;
    var asciiCtrl = null;

    function drawAsciiFrame() {
      var vellum = isVellumTheme();
      ctx.fillStyle = vellum ? "#F2EDE0" : "#07080A";
      ctx.fillRect(0, 0, w, h);

      applyPaperGrain(ctx, 0, 0, w, h, vellum);
      drawBezierWaves(ctx, w, h, clock * 0.4, vellum);

      /* Cursor proximity halo + double-hairline copperplate plate-mark border */
      var loupe = ctx.createRadialGradient(px, py, 8, px, py, 168);
      if (vellum) {
        loupe.addColorStop(0, "rgba(217, 155, 38, 0.16)");
        loupe.addColorStop(1, "rgba(242, 237, 224, 0)");
      } else {
        loupe.addColorStop(0, "rgba(240, 188, 94, 0.11)");
        loupe.addColorStop(1, "rgba(7, 8, 10, 0)");
      }
      ctx.fillStyle = loupe;
      ctx.fillRect(0, 0, w, h);

      drawDoubleHairlineFrame(ctx, w, h, 6, vellum);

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
          var ripple = dist < 150 ? (1 - dist / 150) * 0.25 : 0;
          var breath = Math.sin(clock + c * 0.12 + r * 0.16) * 0.03;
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
            /* Nocturnal Obsidian AAA phosphor-bone inks (> 10.3:1 contrast on #07080A) */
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
      ctx.textBaseline = "alphabetic";
    }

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

          var sx = 0;
          var sy = 0;
          var sw = iw;
          var sh = ih;
          if (key === "portrait" && ih > iw * 1.35) {
            /* Head-and-shoulders bust crop so portrait cameo fills ~54x42 cells */
            sx = Math.round(iw * 0.036);
            sy = Math.round(ih * 0.03);
            sw = Math.max(1, iw - sx * 2);
            sh = Math.min(ih - sy, Math.round(sw * 0.89));
          }

          var fitW = key === "portrait" ? 54 : COLS * 0.90;
          var fitH = ROWS * 0.91;
          var scale = Math.min(fitW / sw, fitH / sh);
          var dw = Math.min(COLS * 0.94, sw * scale);
          var dh = Math.min(ROWS * 0.92, sh * scale);
          var x0 = (COLS - dw) * 0.5;
          var y0 = (ROWS - dh) * 0.5;

          octx.drawImage(im, sx, sy, sw, sh, x0, y0, dw, dh);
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
              var pnx = ((kc - x0) / Math.max(1, dw)) * 2 - 1;
              var pny = ((kr - y0) / Math.max(1, dh)) * 2 - 1;
              var oval = Math.hypot(pnx * 0.96, (pny - 0.02) * 0.94);
              if (oval > 1.04) {
                outDark[k] = 0;
                outVellum[k] = 0;
                continue;
              }
              var cameo = Math.max(0, Math.min(1, 1.22 - oval * 0.86));
              var darkContrast = Math.pow(Math.max(0, lVal - 0.14) / 0.86, 1.28);
              outDark[k] = Math.min(1, (darkContrast * 0.88 + eVal * 0.24) * (0.35 + 0.65 * cameo));
              var vellumInk = Math.pow(Math.max(0, 0.94 - lVal) / 0.94, 1.45) * 0.86 + eVal * 0.44;
              outVellum[k] = Math.min(1, vellumInk * cameo);
            } else {
              outDark[k] = Math.min(1, lVal * 0.92 + eVal * 0.22);
              outVellum[k] =
                lVal <= 0.09 ? 0 : Math.min(1, 0.16 + Math.pow(1 - lVal, 1.2) * 0.54 + eVal * 0.52);
            }
          }

          normalizeAsciiBuffer(outDark);
          normalizeAsciiBuffer(outVellum);
          grids[key] = outDark;
          gridsVellum[key] = outVellum;
          drawAsciiFrame();
        } catch (_err) {
          /* Retain pre-baked RLE-hex portrait or procedural botanical grid on file:// */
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
      py = h * 0.46;
      drawAsciiFrame();
    }

    resize();
    window.addEventListener("resize", resize);
    themeWatchers.push(drawAsciiFrame);

    function handleAsciiPointer(e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      if (prefersReducedMotion || !asciiCtrl || asciiCtrl.rafId === 0) {
        drawAsciiFrame();
      }
    }

    canvas.addEventListener("pointerdown", handleAsciiPointer);
    canvas.addEventListener("pointermove", handleAsciiPointer);

    function stepAscii() {
      clock += 0.03;
      drawAsciiFrame();
    }

    asciiCtrl = createWatchRafController(canvas, stepAscii, drawAsciiFrame);
  }

  initWatchWayfinding();
  initCandlelightTorch();
  initNineSisterSky();
  initStainedGlass();
  initLivingAscii();
})();
