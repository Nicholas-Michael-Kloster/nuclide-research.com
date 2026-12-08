/* ==========================================================================
   nuclide-research.com/atelier-woodcuts/woodcuts.js
   Exhibition No. 05 - Flora x Mineral Bento, Split-Curtain & 15 Woodcut Studio
   - IntersectionObserver + document.hidden RAF pause/resume lifecycle on
     #woodcutHeroCanvas and #wcBurstCanvas with synchronous Frame-0 & resize draw
   - Deterministic 96x96 Atelier paper-grain (#2E6E86, #58B8C4, #D97A38,
     #F0BC5E, #07080A), Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B)
     Bezier contour waves, and double-hairline frames (outer 1px + 4px inset)
   - Stacked Folder-Tab Specimen Deck with WAI-ARIA keyboard navigation and
     direct handoff to both 920-Stipple Burst and 960x600 Halftone Studio
   - Copperplate <-> Sculptural Capsules Split-Curtain Comparator (0..100%)
   - 960x600 Custom Image Halftone / Capsule / Stipple / Static Shader Studio
     with contour-aligned gradients, woodcut emblem rendering, local upload & PNG export
   - All 15 De-Bleeded Antique Botanical Woodcuts (Plates 4039-4100)
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var fleurons = vault && vault.fleurons ? vault.fleurons : [];
  var STIPPLE_COUNT = 920;
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    prefersReducedMotion = false;
  }

  /* Active White Bronco curatorial notes for all 15 plates (Plates 4039-4100) */
  var WOODCUT_NOTES = {
    fl01: "Plate 4039 isolates an antique botanical urn and wild rose finial on transparent alpha so hand-cut stipple strokes rest on rag paper.",
    fl02: "Plate 4042 lifts a woodland violet stem and serrated leaf study onto clear alpha with intact vein hatching.",
    fl03: "Plate 4044 balances symmetrical grapevine tendrils and clustered leaves across a wide horizontal vignette.",
    fl04: "Plate 4051 frames an engraved trefoil shield inside mirrored acanthus scrollwork.",
    fl05: "Plate 4061 pairs two nocturnal moths on either side of an open botanical blossom.",
    fl06: "Plate 4091 traces a horizontal foliate rule shaded with graded burin stipples.",
    fl07: "Plate 4092 binds a central floral divider in ribbon folds proportioned for chapter colophons.",
    fl08: "Plate 4098 crowns a hatched classical amphora finial with curling botanical shoots.",
    fl09: "Plate 4093 cuts a compact wild brier blossom signet suited for narrow folio margins.",
    fl10: "Plate 4094 curves a nocturne scroll tailpiece toward matched five-petal terminals.",
    fl11: "Plate 4095 crosses a ceremonial lance behind a crisp line-engraved ribbon cartouche.",
    fl12: "Plate 4096 links a petite blossom garland with fine stippled flower centers.",
    fl13: "Plate 4097 arches three winter snowdrop bells in high-contrast woodcut ink.",
    fl14: "Plate 4099 encircles a central rose medallion with radial copperplate hatching.",
    fl15: "Plate 4100 interlocks twin laurel wreaths to close the fifteen-plate herbarium sequence."
  };

  function getFleuronNote(fl) {
    if (!fl) return "";
    return WOODCUT_NOTES[fl.id] || fl.caption || "";
  }

  /* ------------------------------------------------------------------------
     THEME SYNCHRONIZATION & RAF PAUSE/RESUME LIFECYCLE GOVERNANCE
     ------------------------------------------------------------------------ */
  var themeWatchers = [];
  var rafControllers = [];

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

  function createCanvasRafController(canvasEl, stepFn, onWakeFn) {
    var ctrl = {
      canvas: canvasEl,
      inView: isElementNearViewport(canvasEl),
      rafId: 0,
      frames: 0,
      sync: null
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
          if (typeof onWakeFn === "function") {
            onWakeFn();
          }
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

    rafControllers.push(ctrl);
    sync();
    return ctrl;
  }

  document.addEventListener("visibilitychange", function () {
    for (var i = 0; i < rafControllers.length; i += 1) {
      if (!document.hidden) {
        rafControllers[i].inView = isElementNearViewport(rafControllers[i].canvas);
      }
      rafControllers[i].sync();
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
              alpha = 13;
            } else if (pick === 1) {
              rgb = pigments[2];
              alpha = 11;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 13;
            } else if (pick === 3) {
              rgb = pigments[4];
              alpha = 11;
            } else if (pick === 4) {
              rgb = pigments[1];
              alpha = 10;
            }
          } else {
            if (pick === 0) {
              rgb = pigments[1];
              alpha = 15;
            } else if (pick === 1) {
              rgb = pigments[0];
              alpha = 17;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 13;
            } else if (pick === 3) {
              rgb = pigments[2];
              alpha = 11;
            } else if ((pick & 7) === 0) {
              rgb = pigments[4];
              alpha = 18;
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
      /* Ignore pattern restriction in constrained headless contexts */
    }
  }

  function drawMineralWaves(targetCtx, x0, y0, w, h, phase, vellumMode) {
    targetCtx.save();
    var count = 4;
    for (var i = 0; i < count; i += 1) {
      var ratio = (i + 1) / (count + 1);
      var baseY = y0 + h * (0.14 + ratio * 0.72);
      var amp = (7 + i * 2.5) * (w >= 640 ? 1.0 : 0.65);
      var d1 = Math.sin(phase * 0.55 + i * 1.18) * amp;
      var d2 = Math.cos(phase * 0.44 + i * 0.96) * amp * 0.85;
      var isCyan = i % 2 === 1;
      if (vellumMode) {
        targetCtx.strokeStyle = isCyan
          ? "rgba(46, 110, 134, 0.12)"
          : "rgba(29, 78, 107, 0.15)";
      } else {
        targetCtx.strokeStyle = isCyan
          ? "rgba(114, 199, 227, 0.12)"
          : "rgba(29, 78, 107, 0.28)";
      }
      targetCtx.lineWidth = isCyan ? 0.95 : 1.2;
      targetCtx.beginPath();
      targetCtx.moveTo(x0 + 14, baseY + d1 * 0.35);
      targetCtx.bezierCurveTo(
        x0 + w * 0.32,
        baseY - d1 - 7,
        x0 + w * 0.68,
        baseY + d2 + 7,
        x0 + w - 14,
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
      ? "rgba(21, 72, 90, 0.48)"
      : "rgba(240, 188, 94, 0.28)";
    targetCtx.strokeRect(o, o, ow, oh);

    targetCtx.strokeStyle = vellumMode
      ? "rgba(14, 16, 18, 0.24)"
      : "rgba(236, 232, 220, 0.14)";
    targetCtx.strokeRect(o + 4, o + 4, ow - 8, oh - 8);
    targetCtx.restore();
  }

  function drawRegCrosshair(targetCtx, x, y, stroke) {
    targetCtx.save();
    targetCtx.strokeStyle = stroke;
    targetCtx.lineWidth = 1;
    targetCtx.beginPath();
    targetCtx.moveTo(x - 6, y);
    targetCtx.lineTo(x + 6, y);
    targetCtx.moveTo(x, y - 6);
    targetCtx.lineTo(x, y + 6);
    targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.arc(x, y, 3.1, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.restore();
  }

  function parseHexRgb(hex) {
    var clean = String(hex || "#000000").replace("#", "");
    var n = parseInt(clean, 16);
    if (isNaN(n)) return [0, 0, 0];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function mixRgbCss(rgbA, rgbB, t) {
    var u = t < 0 ? 0 : t > 1 ? 1 : t;
    var r = Math.round(rgbA[0] + (rgbB[0] - rgbA[0]) * u);
    var g = Math.round(rgbA[1] + (rgbB[1] - rgbA[1]) * u);
    var b = Math.round(rgbA[2] + (rgbB[2] - rgbA[2]) * u);
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  /* Fix initial aria-pressed on non-active palette button if present */
  var allPaletteBtns = document.querySelectorAll("[data-studio-palette]");
  for (var pb = 0; pb < allPaletteBtns.length; pb += 1) {
    var isMin = allPaletteBtns[pb].getAttribute("data-studio-palette") === "mineral";
    allPaletteBtns[pb].classList.toggle("is-active", isMin);
    allPaletteBtns[pb].setAttribute("aria-pressed", isMin ? "true" : "false");
  }

  /* Preload studio plates and all 15 woodcut emblem Images */
  var plateImages = Object.create(null);
  var fleuronImages = Object.create(null);
  var activeSharedFleuron = fleurons[0] || null;

  function preloadStudioPlates(onReady) {
    if (!vault || typeof window.Image !== "function") return;
    var entries = [];
    if (vault.plates) {
      entries.push(["corset", vault.plates.corset]);
      entries.push(["hands", vault.plates.hands]);
      entries.push(["prisms", vault.plates.prisms]);
      entries.push(["copperCorset", vault.plates.copperCorset]);
      entries.push(["roses", vault.plates.roses]);
    }
    if (typeof vault.getPortraitSrc === "function") {
      entries.push(["portrait", vault.getPortraitSrc("../")]);
    }
    for (var i = 0; i < entries.length; i += 1) {
      (function (key, uri) {
        if (!uri) return;
        var im = new window.Image();
        im.onload = function () {
          plateImages[key] = im;
          if (typeof onReady === "function") onReady(key, im);
        };
        im.src = uri;
      })(entries[i][0], entries[i][1]);
    }

    for (var f = 0; f < fleurons.length; f += 1) {
      (function (fl) {
        if (!fl || !fl.dataUri) return;
        var fim = new window.Image();
        fim.onload = function () {
          fleuronImages[fl.id] = fim;
          if (typeof onReady === "function") onReady(fl.id, fim);
        };
        fim.src = fl.dataUri;
      })(fleurons[f]);
    }
  }

  /* ------------------------------------------------------------------------
     0. EDITORIAL HERO MEDALLION & 60/30/10 PROPORTION GAUGE (#woodcutHeroCanvas)
     ------------------------------------------------------------------------ */
  function initWoodcutHeroMedallion() {
    var canvas = document.getElementById("woodcutHeroCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var LOGICAL_W = 520;
    var LOGICAL_H = 360;
    var emblemImg = null;
    var heroClock = 0.25;

    if (fleurons.length && typeof window.Image === "function") {
      var pick = fleurons[14] || fleurons[0];
      if (pick && pick.dataUri) {
        var im = new window.Image();
        im.onload = function () {
          emblemImg = im;
          drawHeroMedallion(heroClock);
        };
        im.src = pick.dataUri;
      }
    }

    function syncBacking() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(LOGICAL_W * dpr);
      var targetH = Math.round(LOGICAL_H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawHeroMedallion(time) {
      var w = LOGICAL_W;
      var h = LOGICAL_H;

      /* Warm Archival Vellum rag sheet (#F2EDE0) + deterministic Atelier paper-grain */
      ctx.fillStyle = "#F2EDE0";
      ctx.fillRect(0, 0, w, h);
      applyPaperGrain(ctx, 0, 0, w, h, true);

      /* Subtle laid paper horizontal chain lines & Mineral Teal/Sapphire Bezier contours */
      ctx.strokeStyle = "rgba(14, 16, 18, 0.05)";
      ctx.lineWidth = 1;
      for (var ly = 10; ly < h; ly += 8) {
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(w, ly);
        ctx.stroke();
      }
      drawMineralWaves(ctx, 16, 36, w - 32, 232, time * 0.9, true);

      /* Double-hairline frame border (outer 1px solid + 4px inset 1px rule) & corner crosshairs */
      drawDoubleHairlineFrame(ctx, w, h, 11, true);
      drawRegCrosshair(ctx, 28, 28, "rgba(14, 16, 18, 0.55)");
      drawRegCrosshair(ctx, w - 28, 28, "rgba(14, 16, 18, 0.55)");
      drawRegCrosshair(ctx, 28, h - 78, "rgba(14, 16, 18, 0.55)");
      drawRegCrosshair(ctx, w - 28, h - 78, "rgba(14, 16, 18, 0.55)");

      /* Header plate inscription (+16px clear of corner registration crosshairs) */
      var regClearX = 50;
      ctx.fillStyle = "#15485A";
      ctx.font = "600 10px monospace";
      ctx.fillText("HERBARIUM FOLIO // PLATES 4039-4100", regClearX, 31);
      ctx.textAlign = "right";
      ctx.fillStyle = "#8F1845";
      ctx.fillText("ALPHA COPPERPLATE", w - regClearX, 31);
      ctx.textAlign = "start";

      /* Central rotating Copperplate Botanical Medallion */
      var cx = w * 0.5;
      var cy = 152;
      var outerR = 104;

      /* Dual-ellipse orbital copperplate watermark halo behind compass ring */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.48 + Math.sin(time * 0.35) * 0.04);
      ctx.strokeStyle = "rgba(21, 72, 90, 0.22)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 132, 52, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(0.96);
      ctx.strokeStyle = "rgba(143, 24, 69, 0.18)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 132, 52, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      /* Mineral Teal outer compass ring */
      ctx.fillStyle = "#0E2532";
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#2E6E86";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR - 3, 0, Math.PI * 2);
      ctx.stroke();

      /* Rotating 48-tick vernier degree bezel & Saffron/Carmine stipple orbit */
      for (var deg = 0; deg < 48; deg += 1) {
        var da = (deg / 48) * Math.PI * 2 + time * 0.24;
        var rIn = deg % 4 === 0 ? outerR - 15 : outerR - 10;
        ctx.strokeStyle = deg % 4 === 0 ? "#F0BC5E" : "rgba(236, 232, 220, 0.55)";
        ctx.lineWidth = deg % 4 === 0 ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(da) * rIn, cy + Math.sin(da) * rIn);
        ctx.lineTo(cx + Math.cos(da) * (outerR - 4), cy + Math.sin(da) * (outerR - 4));
        ctx.stroke();

        if (deg % 2 === 0) {
          var stA = -time * 0.32 + (deg / 48) * Math.PI * 2;
          var sx = cx + Math.cos(stA) * (outerR - 21);
          var sy = cy + Math.sin(stA) * (outerR - 21);
          ctx.fillStyle = deg % 6 === 0 ? "#F284AE" : deg % 4 === 0 ? "#72C7E3" : "#F0BC5E";
          ctx.beginPath();
          ctx.arc(sx, sy, deg % 6 === 0 ? 2.6 : 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* Inner Archival Vellum engraved botanical disc */
      var innerR = 76;
      ctx.fillStyle = "#F5F1E5";
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#D99B26";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      /* Rotating 16-petal copperplate acanthus & rose rosette */
      var petals = 16;
      for (var p = 0; p < petals; p += 1) {
        var pa = (p / petals) * Math.PI * 2 + time * 0.18;
        var tipR = 68;
        var baseR = 16;
        var tipX = cx + Math.cos(pa) * tipR;
        var tipY = cy + Math.sin(pa) * tipR;
        var ctrlLX = cx + Math.cos(pa - 0.19) * 44;
        var ctrlLY = cy + Math.sin(pa - 0.19) * 44;
        var ctrlRX = cx + Math.cos(pa + 0.19) * 44;
        var ctrlRY = cy + Math.sin(pa + 0.19) * 44;
        var bx = cx + Math.cos(pa) * baseR;
        var by = cy + Math.sin(pa) * baseR;

        ctx.strokeStyle = p % 2 === 0 ? "#0E1012" : "#15485A";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(ctrlLX, ctrlLY, tipX, tipY);
        ctx.quadraticCurveTo(ctrlRX, ctrlRY, bx, by);
        ctx.stroke();

        ctx.strokeStyle = "rgba(143, 24, 69, 0.42)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(pa) * 20, cy + Math.sin(pa) * 20);
        ctx.lineTo(cx + Math.cos(pa) * 58, cy + Math.sin(pa) * 58);
        ctx.stroke();
      }

      /* Overlaid de-bleeded antique woodcut emblem when decoded */
      if (emblemImg) {
        var iw = emblemImg.naturalWidth || emblemImg.width || 220;
        var ih = emblemImg.naturalHeight || emblemImg.height || 64;
        var sc = Math.min(116 / iw, 54 / ih);
        var dw = iw * sc;
        var dh = ih * sc;
        ctx.fillStyle = "rgba(245, 241, 229, 0.90)";
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#15485A";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.drawImage(emblemImg, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
      } else {
        ctx.fillStyle = "#15485A";
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F0BC5E";
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Bottom 60 / 30 / 10 Chromatic Proportion Gauge */
      var gx = 28;
      var gy = 298;
      var gw = w - 56;
      var gh = 26;

      ctx.fillStyle = "#0E1012";
      ctx.font = "700 10px monospace";
      ctx.fillText("60 / 30 / 10 CHROMATIC PROPORTION GAUGE", regClearX, 285);
      ctx.textAlign = "right";
      ctx.fillStyle = "#15485A";
      ctx.font = "600 10px monospace";
      ctx.fillText("60 : 30 : 10", w - regClearX, 285);
      ctx.textAlign = "start";

      var w60 = Math.round(gw * 0.60);
      var w30 = Math.round(gw * 0.30);
      var w10 = gw - w60 - w30;

      ctx.fillStyle = "#090B0E";
      ctx.fillRect(gx, gy, w60, gh);
      ctx.fillStyle = "#ECE8DC";
      ctx.font = "600 10.5px monospace";
      ctx.fillText("60% OBSIDIAN & VELLUM", gx + 10, gy + 17);

      ctx.fillStyle = "#2E6E86";
      ctx.fillRect(gx + w60, gy, w30, gh);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("30% TEAL", gx + w60 + 10, gy + 17);

      ctx.fillStyle = "#B8295E";
      ctx.fillRect(gx + w60 + w30, gy, Math.round(w10 * 0.55), gh);
      ctx.fillStyle = "#D99B26";
      ctx.fillRect(
        gx + w60 + w30 + Math.round(w10 * 0.55),
        gy,
        w10 - Math.round(w10 * 0.55),
        gh
      );
      ctx.fillStyle = "#090B0E";
      ctx.font = "700 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("10%", gx + w60 + w30 + w10 * 0.5, gy + 17);
      ctx.textAlign = "start";

      ctx.strokeStyle = "#0E1012";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(gx, gy, gw, gh);

      /* Vernier balance caliper marker sliding gently along gauge */
      var needleX = gx + w60 + Math.sin(time * 1.1) * 28;
      ctx.fillStyle = "#D99B26";
      ctx.beginPath();
      ctx.moveTo(needleX, gy - 1);
      ctx.lineTo(needleX - 5, gy - 8);
      ctx.lineTo(needleX + 5, gy - 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#090B0E";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function handleResize() {
      syncBacking();
      drawHeroMedallion(heroClock);
    }

    /* Render complete initial Frame 0 synchronously on boot and on resize */
    handleResize();
    window.addEventListener("resize", handleResize);
    themeWatchers.push(function () {
      drawHeroMedallion(heroClock);
    });

    createCanvasRafController(canvas, function () {
      heroClock += 0.02;
      drawHeroMedallion(heroClock);
    });
  }

  /* ------------------------------------------------------------------------
     1. STACKED FOLDER-TAB SPECIMEN DECK (WAI-ARIA TABLIST + KEYBOARD NAV)
     ------------------------------------------------------------------------ */
  var triggerBurstForFleuron = function (_fl) {};
  var loadFleuronInStudio = function (_fl) {};

  function initFolderDeck() {
    var tabs = document.querySelectorAll("[data-folder-idx]");
    var panelEl = document.getElementById("wcFolderPanel");
    var imgEl = document.getElementById("wcFolderImg");
    var plateEl = document.getElementById("wcFolderPlate");
    var catEl = document.getElementById("wcFolderCat");
    var titleEl = document.getElementById("wcFolderTitle");
    var descEl = document.getElementById("wcFolderDesc");
    var burstBtn = document.getElementById("wcFolderBurstBtn");
    var studioBtn = document.getElementById("wcFolderStudioBtn");

    var specimenIndices = [0, 4, 3, 14];
    var currentTabIdx = 0;
    var currentFleuron = fleurons[0] || null;

    function selectFolder(tabIdx, moveFocus) {
      if (!tabs.length) return;
      var safeIdx = ((tabIdx % tabs.length) + tabs.length) % tabs.length;
      currentTabIdx = safeIdx;
      var flIdx = specimenIndices[safeIdx] || 0;
      var fl = fleurons[flIdx] || fleurons[0];
      if (!fl) return;
      currentFleuron = fl;

      for (var i = 0; i < tabs.length; i += 1) {
        var active = i === safeIdx;
        tabs[i].setAttribute("aria-selected", active ? "true" : "false");
        tabs[i].setAttribute("tabindex", active ? "0" : "-1");
        if (active && panelEl && tabs[i].id) {
          panelEl.setAttribute("aria-labelledby", tabs[i].id);
        }
      }
      if (moveFocus && tabs[safeIdx] && typeof tabs[safeIdx].focus === "function") {
        tabs[safeIdx].focus();
      }
      if (imgEl && fl.dataUri) {
        imgEl.src = fl.dataUri;
        imgEl.alt = fl.name;
      }
      if (plateEl) {
        plateEl.textContent = fl.plateNo + " \u00b7 " + fl.width + "\u00d7" + fl.height + " Alpha PNG";
      }
      if (catEl) {
        catEl.textContent = fl.category;
      }
      if (titleEl) {
        titleEl.textContent = fl.name;
      }
      if (descEl) {
        descEl.textContent = getFleuronNote(fl);
      }
    }

    for (var t = 0; t < tabs.length; t += 1) {
      (function (idx, btn) {
        btn.addEventListener("click", function () {
          selectFolder(idx, false);
        });
        btn.addEventListener("keydown", function (ev) {
          var key = ev.key;
          if (key === "ArrowRight") {
            ev.preventDefault();
            selectFolder(currentTabIdx + 1, true);
          } else if (key === "ArrowLeft") {
            ev.preventDefault();
            selectFolder(currentTabIdx - 1, true);
          } else if (key === "Home") {
            ev.preventDefault();
            selectFolder(0, true);
          } else if (key === "End") {
            ev.preventDefault();
            selectFolder(tabs.length - 1, true);
          }
        });
      })(t, tabs[t]);
    }

    if (burstBtn) {
      burstBtn.addEventListener("click", function () {
        if (currentFleuron) {
          triggerBurstForFleuron(currentFleuron);
          var vaultSec = document.getElementById("woodcut-vault");
          if (vaultSec && typeof vaultSec.scrollIntoView === "function") {
            vaultSec.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          }
        }
      });
    }

    if (studioBtn) {
      studioBtn.addEventListener("click", function () {
        if (currentFleuron) {
          loadFleuronInStudio(currentFleuron);
          var studioSec = document.getElementById("shader-studio");
          if (studioSec && typeof studioSec.scrollIntoView === "function") {
            studioSec.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          }
        }
      });
    }

    selectFolder(0, false);
  }

  /* ------------------------------------------------------------------------
     2. COPPERPLATE <-> SCULPTURAL CAPSULES SPLIT-CURTAIN COMPARATOR (0..100%)
     ------------------------------------------------------------------------ */
  var redrawSplitCurtain = function () {};

  function initSplitCurtain() {
    var canvas = document.getElementById("wcSplitCanvas");
    var range = document.getElementById("wcSplitRange");
    var readout = document.getElementById("wcSplitReadout");
    var plateBtns = document.querySelectorAll("[data-split-plate]");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var splitPct = 52;
    var activePlate = "copperCorset";
    var sampleCols = 72;
    var sampleRows = 42;
    var cachedLums = Object.create(null);

    function getPlateLuminance(key) {
      if (cachedLums[key]) return cachedLums[key];
      var img = plateImages[key];
      if (!img) return null;
      try {
        var off = document.createElement("canvas");
        off.width = sampleCols;
        off.height = sampleRows;
        var octx = off.getContext("2d");
        octx.fillStyle = "#090B0E";
        octx.fillRect(0, 0, sampleCols, sampleRows);
        var iw = img.naturalWidth || img.width || sampleCols;
        var ih = img.naturalHeight || img.height || sampleRows;
        var s = Math.min(sampleCols / iw, sampleRows / ih);
        octx.drawImage(img, (sampleCols - iw * s) * 0.5, (sampleRows - ih * s) * 0.5, iw * s, ih * s);
        var raw = octx.getImageData(0, 0, sampleCols, sampleRows).data;
        var lum = new Float32Array(sampleCols * sampleRows);
        for (var i = 0; i < sampleCols * sampleRows; i += 1) {
          var p = i * 4;
          lum[i] = (0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2]) / 255;
        }
        cachedLums[key] = lum;
        return lum;
      } catch (_err) {
        return null;
      }
    }

    function sampleProceduralFallback(c, r) {
      var nx = c / sampleCols - 0.5;
      var ny = r / sampleRows - 0.5;
      var rad = Math.hypot(nx, ny);
      var ang = Math.atan2(ny, nx);
      var petalWave = 0.68 + 0.32 * Math.cos(ang * 8);
      return Math.max(0.06, Math.min(1, (0.82 - rad * 1.38) * petalWave));
    }

    function draw() {
      var w = canvas.width;
      var h = canvas.height;
      var splitX = Math.round((splitPct / 100) * w);
      var img = plateImages[activePlate];
      var rgbLow = [184, 41, 94];
      var rgbMid = [114, 199, 227];
      var rgbHi = [236, 232, 220];

      /* Left side (0..splitX): Tinted Copperplate Engraving */
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();
      ctx.fillStyle = "#0F151C";
      ctx.fillRect(0, 0, w, h);
      applyPaperGrain(ctx, 0, 0, w, h, false);

      if (img) {
        var iw = img.naturalWidth || img.width || 620;
        var ih = img.naturalHeight || img.height || 360;
        var sc = Math.min((w * 0.86) / iw, (h * 0.86) / ih);
        var dw = iw * sc;
        var dh = ih * sc;
        ctx.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      } else {
        for (var pr = 0; pr < 24; pr += 1) {
          var pa = (pr / 24) * Math.PI * 2;
          ctx.strokeStyle = pr % 3 === 0 ? "#F0BC5E" : pr % 2 === 0 ? "#ECE8DC" : "#72C7E3";
          ctx.lineWidth = pr % 3 === 0 ? 1.7 : 1.25;
          ctx.beginPath();
          ctx.moveTo(w * 0.5 + Math.cos(pa) * 24, h * 0.5 + Math.sin(pa) * 24);
          ctx.quadraticCurveTo(
            w * 0.5 + Math.cos(pa - 0.22) * 130,
            h * 0.5 + Math.sin(pa - 0.22) * 105,
            w * 0.5 + Math.cos(pa) * 210,
            h * 0.5 + Math.sin(pa) * 172
          );
          ctx.stroke();
        }
      }

      /* Fine copperplate ruled lines + double-hairline frame */
      ctx.strokeStyle = "rgba(240, 188, 94, 0.12)";
      ctx.lineWidth = 1;
      for (var hy = 0; hy < h; hy += 5) {
        ctx.beginPath();
        ctx.moveTo(0, hy);
        ctx.lineTo(splitX, hy);
        ctx.stroke();
      }
      drawDoubleHairlineFrame(ctx, w, h, 10, false);

      ctx.fillStyle = "#090B0E";
      ctx.fillRect(20, 20, 192, 28);
      ctx.strokeStyle = "rgba(240, 188, 94, 0.42)";
      ctx.lineWidth = 1;
      ctx.strokeRect(20.5, 20.5, 191, 27);
      ctx.fillStyle = "#F0BC5E";
      ctx.font = "600 11px monospace";
      ctx.fillText("COPPERPLATE ENGRAVING", 30, 38);
      ctx.restore();

      /* Right side (splitX..w): Contour-Aligned Sculptural Capsules */
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();
      ctx.fillStyle = "#07080A";
      ctx.fillRect(splitX, 0, w - splitX, h);
      applyPaperGrain(ctx, splitX, 0, w - splitX, h, false);
      drawMineralWaves(ctx, 0, 0, w, h, 0.65, false);

      var lumGrid = getPlateLuminance(activePlate);
      var cw = w / sampleCols;
      var ch = h / sampleRows;
      for (var r = 0; r < sampleRows; r += 1) {
        for (var c = 0; c < sampleCols; c += 1) {
          var px = (c + 0.5) * cw;
          if (px < splitX - cw) continue;
          var py = (r + 0.5) * ch;
          var lum = lumGrid ? lumGrid[r * sampleCols + c] : sampleProceduralFallback(c, r);
          if (lum < 0.08) continue;

          var cPrev = c > 0 ? c - 1 : c;
          var cNext = c < sampleCols - 1 ? c + 1 : c;
          var rPrev = r > 0 ? r - 1 : r;
          var rNext = r < sampleRows - 1 ? r + 1 : r;
          var lLeft = lumGrid ? lumGrid[r * sampleCols + cPrev] : sampleProceduralFallback(cPrev, r);
          var lRight = lumGrid ? lumGrid[r * sampleCols + cNext] : sampleProceduralFallback(cNext, r);
          var lUp = lumGrid ? lumGrid[rPrev * sampleCols + c] : sampleProceduralFallback(c, rPrev);
          var lDown = lumGrid ? lumGrid[rNext * sampleCols + c] : sampleProceduralFallback(c, rNext);
          var gx = lRight - lLeft;
          var gy = lDown - lUp;
          var angle = Math.abs(gx) + Math.abs(gy) > 0.015 ? Math.atan2(gx, -gy) : 0.28;

          var len = 3.5 + lum * cw * 0.96;
          var dx = Math.cos(angle) * len * 0.5;
          var dy = Math.sin(angle) * len * 0.5;

          if ((r + c) % 9 === 0 && lum > 0.46) {
            ctx.strokeStyle = "#F0BC5E";
          } else if (lum >= 0.55) {
            ctx.strokeStyle = mixRgbCss(rgbMid, rgbHi, (lum - 0.55) / 0.45);
          } else {
            ctx.strokeStyle = mixRgbCss(rgbLow, rgbMid, (lum - 0.08) / 0.47);
          }
          ctx.lineWidth = Math.max(1.7, lum * 5.1);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px - dx, py - dy);
          ctx.lineTo(px + dx, py + dy);
          ctx.stroke();
        }
      }

      drawDoubleHairlineFrame(ctx, w, h, 10, false);

      ctx.fillStyle = "#090B0E";
      ctx.fillRect(w - 212, 20, 192, 28);
      ctx.strokeStyle = "rgba(114, 199, 227, 0.42)";
      ctx.lineWidth = 1;
      ctx.strokeRect(w - 211.5, 20.5, 191, 27);
      ctx.fillStyle = "#72C7E3";
      ctx.font = "600 11px monospace";
      ctx.fillText("SCULPTURAL CAPSULES", w - 198, 38);
      ctx.restore();

      /* Split curtain divider line & tactile handle */
      ctx.strokeStyle = "#F0BC5E";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(splitX, 0);
      ctx.lineTo(splitX, h);
      ctx.stroke();

      ctx.fillStyle = "#090B0E";
      ctx.beginPath();
      ctx.arc(splitX, h * 0.5, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = "rgba(240, 188, 94, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(splitX, h * 0.5, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#F0BC5E";
      ctx.font = "700 12px monospace";
      ctx.textAlign = "center";
      ctx.fillText("\u2194", splitX, h * 0.5 + 4);
      ctx.textAlign = "start";
    }

    function setSplit(val) {
      splitPct = Math.max(0, Math.min(100, Math.round(val)));
      if (range) range.value = String(splitPct);
      if (readout) readout.textContent = splitPct + "%";
      draw();
    }

    if (range) {
      range.addEventListener("input", function () {
        setSplit(Number(range.value));
      });
    }

    var dragging = false;
    function scrubFromEvent(e) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSplit(pct);
    }
    canvas.addEventListener("pointerdown", function (e) {
      dragging = true;
      try {
        if (typeof canvas.setPointerCapture === "function" && e.pointerId !== undefined) {
          canvas.setPointerCapture(e.pointerId);
        }
      } catch (_err) {
        /* Ignore synthetic pointer events */
      }
      scrubFromEvent(e);
    });
    window.addEventListener("pointermove", function (e) {
      if (dragging) scrubFromEvent(e);
    });
    window.addEventListener("pointerup", function () {
      dragging = false;
    });
    window.addEventListener("pointercancel", function () {
      dragging = false;
    });

    for (var i = 0; i < plateBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activePlate = btn.getAttribute("data-split-plate") || "copperCorset";
          for (var j = 0; j < plateBtns.length; j += 1) {
            var m = plateBtns[j] === btn;
            plateBtns[j].classList.toggle("is-active", m);
            plateBtns[j].setAttribute("aria-pressed", m ? "true" : "false");
          }
          draw();
        });
      })(plateBtns[i]);
    }

    redrawSplitCurtain = draw;
    window.addEventListener("resize", draw);
    themeWatchers.push(draw);
    draw();
  }

  /* ------------------------------------------------------------------------
     3. 960x600 CUSTOM IMAGE HALFTONE / CAPSULE / STIPPLE / STATIC STUDIO
     ------------------------------------------------------------------------ */
  var redrawStudio = function () {};

  function initShaderStudio() {
    var canvas = document.getElementById("wcStudioCanvas");
    if (!canvas || typeof canvas.getContext !== "function") return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var modeBtns = document.querySelectorAll("[data-studio-mode]");
    var paletteBtns = document.querySelectorAll("[data-studio-palette]");
    var presetBtns = document.querySelectorAll("[data-studio-preset]");
    var pitchRange = document.getElementById("wcPitchRange");
    var pitchReadout = document.getElementById("wcPitchReadout");
    var fileInput = document.getElementById("wcFileInput");
    var fileLabelText = document.getElementById("wcFileLabelText");
    var exportBtn = document.getElementById("wcExportBtn");

    var studioMode = "halftone";
    var studioPalette = "mineral";
    var activeSourceKey = "roses";
    var customImage = null;
    var customFileName = "";
    var pitch = 11;

    var PALETTES = {
      mineral: {
        bg: "#07080A",
        deep: "#123446",
        low: "#2E6E86",
        mid: "#72C7E3",
        hi: "#ECE8DC",
        accent: "#F0BC5E"
      },
      carmine: {
        bg: "#08070B",
        deep: "#56122C",
        low: "#B8295E",
        mid: "#F0BC5E",
        hi: "#ECE8DC",
        accent: "#72C7E3"
      },
      archival: {
        bg: "#F2EDE0",
        deep: "#8A806E",
        low: "#2E6E86",
        mid: "#15485A",
        hi: "#0E1012",
        accent: "#8F1845",
        invertLum: true
      }
    };

    function sampleFleuronGrid(fl, cols, rows) {
      var fim = fl ? fleuronImages[fl.id] : null;
      if (!fim) return null;
      try {
        var off = document.createElement("canvas");
        off.width = cols;
        off.height = rows;
        var octx = off.getContext("2d");
        octx.clearRect(0, 0, cols, rows);

        /* Subtle copperplate medallion rings around the de-bleeded woodcut */
        var cx = cols * 0.5;
        var cy = rows * 0.5;
        var rx = cols * 0.42;
        var ry = rows * 0.38;
        octx.strokeStyle = "rgba(255, 255, 255, 0.36)";
        octx.lineWidth = Math.max(1, cols / 92);
        octx.beginPath();
        octx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        octx.stroke();

        var iw = fim.naturalWidth || fim.width || 240;
        var ih = fim.naturalHeight || fim.height || 64;
        var sc = Math.min((cols * 0.72) / iw, (rows * 0.56) / ih);
        var dw = iw * sc;
        var dh = ih * sc;
        octx.drawImage(fim, (cols - dw) * 0.5, (rows - dh) * 0.5, dw, dh);

        var raw = octx.getImageData(0, 0, cols, rows).data;
        var out = new Float32Array(cols * rows);
        for (var i = 0; i < cols * rows; i += 1) {
          var p = i * 4;
          var alpha = raw[p + 3] / 255;
          var lum = (0.299 * raw[p] + 0.587 * raw[p + 1] + 0.114 * raw[p + 2]) / 255;
          /* Dark woodcut ink on transparent alpha maps to high engraving energy */
          var inkStrength = alpha * (1 - lum * 0.55);
          out[i] = Math.min(1, Math.max(inkStrength, alpha * 0.42));
        }
        return out;
      } catch (_err) {
        return null;
      }
    }

    function renderStudio() {
      var W = canvas.width;
      var H = canvas.height;
      var pal = PALETTES[studioPalette] || PALETTES.mineral;
      var isPaper = Boolean(pal.invertLum);

      var rgbDeep = parseHexRgb(pal.deep);
      var rgbLow = parseHexRgb(pal.low);
      var rgbMid = parseHexRgb(pal.mid);
      var rgbHi = parseHexRgb(pal.hi);

      var cols = Math.max(24, Math.floor(W / pitch));
      var rows = Math.max(16, Math.floor(H / pitch));
      var lumArr = null;
      var directEnergy = false;

      if (activeSourceKey === "fleuron") {
        lumArr = sampleFleuronGrid(activeSharedFleuron || fleurons[0], cols, rows);
        if (lumArr) {
          directEnergy = true;
        }
      }

      if (!lumArr) {
        lumArr = new Float32Array(cols * rows);
        var srcImg =
          activeSourceKey === "custom" && customImage
            ? customImage
            : plateImages[activeSourceKey];

        if (srcImg) {
          try {
            var off = document.createElement("canvas");
            off.width = cols;
            off.height = rows;
            var octx = off.getContext("2d");
            octx.fillStyle = "#000000";
            octx.fillRect(0, 0, cols, rows);
            var iw = srcImg.naturalWidth || srcImg.width || cols;
            var ih = srcImg.naturalHeight || srcImg.height || rows;
            var sc = Math.min(cols / iw, rows / ih);
            var dw = iw * sc;
            var dh = ih * sc;
            octx.drawImage(srcImg, (cols - dw) * 0.5, (rows - dh) * 0.5, dw, dh);
            var data = octx.getImageData(0, 0, cols, rows).data;
            for (var i = 0; i < cols * rows; i += 1) {
              var p = i * 4;
              lumArr[i] = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
            }
          } catch (_err) {
            srcImg = null;
          }
        }

        if (!srcImg) {
          for (var r0 = 0; r0 < rows; r0 += 1) {
            for (var c0 = 0; c0 < cols; c0 += 1) {
              var d = Math.hypot(c0 / cols - 0.5, r0 / rows - 0.5);
              var a0 = Math.atan2(r0 / rows - 0.5, c0 / cols - 0.5);
              var rosette = (0.88 - d * 1.32) * (0.64 + 0.36 * Math.cos(a0 * 8));
              var ring = Math.max(0, 0.28 - Math.abs(d - 0.31) * 3.4);
              lumArr[r0 * cols + c0] = Math.max(0, Math.min(1, rosette + ring));
            }
          }
        }
      }

      /* Canvas ground + deterministic Atelier paper-grain + subtle Mineral/Sapphire waves */
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);
      applyPaperGrain(ctx, 0, 0, W, H, isPaper);
      drawMineralWaves(ctx, 14, 14, W - 28, H - 52, 1.15, isPaper);

      var cellW = W / cols;
      var cellH = H / rows;

      function cellEnergy(idxVal) {
        if (directEnergy) return idxVal;
        return isPaper ? (1 - idxVal * 0.88) * (idxVal > 0.05 ? 1 : 0) : idxVal;
      }

      function toneForEnergy(e, r, c) {
        if ((r * 7 + c * 11) % 29 === 0 && e > 0.54) {
          return pal.accent;
        }
        if (e >= 0.68) {
          return mixRgbCss(rgbMid, rgbHi, (e - 0.68) / 0.32);
        }
        if (e >= 0.36) {
          return mixRgbCss(rgbLow, rgbMid, (e - 0.36) / 0.32);
        }
        return mixRgbCss(rgbDeep, rgbLow, (e - 0.06) / 0.30);
      }

      for (var r = 0; r < rows; r += 1) {
        for (var c = 0; c < cols; c += 1) {
          /* Leave clean margin around colophon footer & double-hairline frame */
          var x = (c + 0.5) * cellW;
          var y = (r + 0.5) * cellH;
          if (x < 18 || x > W - 18 || y < 18 || y > H - 36) continue;

          var rawVal = lumArr[r * cols + c];
          var energy = cellEnergy(rawVal);
          if (energy < 0.065) continue;

          var color = toneForEnergy(energy, r, c);

          if (studioMode === "halftone") {
            var rad = Math.max(0.85, energy * pitch * 0.48);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
            if (energy > 0.74 && rad > 2.6) {
              ctx.strokeStyle = pal.accent;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.arc(x, y, rad * 0.58, 0, Math.PI * 2);
              ctx.stroke();
            }
          } else if (studioMode === "capsules") {
            var cPrev = c > 0 ? c - 1 : c;
            var cNext = c < cols - 1 ? c + 1 : c;
            var rPrev = r > 0 ? r - 1 : r;
            var rNext = r < rows - 1 ? r + 1 : r;
            var gx = cellEnergy(lumArr[r * cols + cNext]) - cellEnergy(lumArr[r * cols + cPrev]);
            var gy = cellEnergy(lumArr[rNext * cols + c]) - cellEnergy(lumArr[rPrev * cols + c]);
            var ang = Math.abs(gx) + Math.abs(gy) > 0.015 ? Math.atan2(gx, -gy) : 0;
            var span = Math.max(2.2, energy * cellW * 0.96);
            var dx = Math.cos(ang) * span * 0.5;
            var dy = Math.sin(ang) * span * 0.5;
            ctx.strokeStyle = color;
            ctx.lineWidth = Math.max(1.4, energy * pitch * 0.44);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(x - dx, y - dy);
            ctx.lineTo(x + dx, y + dy);
            ctx.stroke();
          } else if (studioMode === "stipple") {
            var dots = Math.max(1, Math.round(energy * 5));
            for (var dIdx = 0; dIdx < dots; dIdx += 1) {
              var jx = (((r * 31 + c * 17 + dIdx * 43) % 100) / 100 - 0.5) * cellW * 0.86;
              var jy = (((r * 19 + c * 29 + dIdx * 61) % 100) / 100 - 0.5) * cellH * 0.86;
              var dSize = dIdx === 0 && energy > 0.62 ? 2.2 : 1.65;
              ctx.fillStyle = dIdx === 1 && energy > 0.72 ? pal.accent : color;
              ctx.fillRect(x + jx, y + jy, dSize, dSize);
            }
          } else {
            /* Static scanline modulation */
            var barH = Math.max(1.2, energy * cellH * 0.82);
            var jitter = ((r * 13 + c * 7) % 5) - 2;
            ctx.fillStyle = color;
            ctx.fillRect(x - cellW * 0.46 + jitter * 0.4, y - barH * 0.5, cellW * 0.92, barH);
          }
        }
      }

      /* Double-hairline frame & corner registration crosshairs */
      drawDoubleHairlineFrame(ctx, W, H, 8, isPaper);
      var crossColor = isPaper ? "rgba(14, 16, 18, 0.45)" : "rgba(236, 232, 220, 0.34)";
      drawRegCrosshair(ctx, 22, 22, crossColor);
      drawRegCrosshair(ctx, W - 22, 22, crossColor);

      /* Archival colophon stamp in footer bar */
      var srcTag = activeSourceKey.toUpperCase();
      if (activeSourceKey === "fleuron" && activeSharedFleuron) {
        srcTag = activeSharedFleuron.plateNo.toUpperCase();
      } else if (activeSourceKey === "custom" && customFileName) {
        srcTag = "LOCAL: " + customFileName.toUpperCase();
      }
      ctx.fillStyle = isPaper ? "rgba(14, 16, 18, 0.78)" : "rgba(236, 232, 220, 0.78)";
      ctx.font = "600 11px monospace";
      ctx.fillText(
        "NUCLIDE ATELIER // 960x600 // " +
          studioMode.toUpperCase() +
          " // PITCH " +
          pitch +
          "PX // " +
          srcTag,
        22,
        H - 17
      );
    }

    function activatePresetButton(val) {
      for (var j = 0; j < presetBtns.length; j += 1) {
        var active = presetBtns[j].getAttribute("data-studio-preset") === val;
        presetBtns[j].classList.toggle("is-active", active);
        presetBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
      }
    }

    function bindRadioGroup(btns, attr, onPick) {
      for (var i = 0; i < btns.length; i += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            var val = btn.getAttribute(attr);
            for (var j = 0; j < btns.length; j += 1) {
              var active = btns[j] === btn;
              btns[j].classList.toggle("is-active", active);
              btns[j].setAttribute("aria-pressed", active ? "true" : "false");
            }
            onPick(val);
          });
        })(btns[i]);
      }
    }

    bindRadioGroup(modeBtns, "data-studio-mode", function (v) {
      studioMode = v || "halftone";
      renderStudio();
    });

    bindRadioGroup(paletteBtns, "data-studio-palette", function (v) {
      studioPalette = v || "mineral";
      renderStudio();
    });

    bindRadioGroup(presetBtns, "data-studio-preset", function (v) {
      activeSourceKey = v || "roses";
      renderStudio();
    });

    loadFleuronInStudio = function (fl) {
      if (!fl) return;
      activeSharedFleuron = fl;
      activeSourceKey = "fleuron";
      activatePresetButton("fleuron");
      renderStudio();
    };

    if (pitchRange) {
      pitchRange.addEventListener("input", function () {
        pitch = Math.max(6, Math.min(20, Number(pitchRange.value) || 11));
        if (pitchReadout) pitchReadout.textContent = pitch + "px";
        renderStudio();
      });
    }

    if (fileInput && typeof window.FileReader === "function") {
      fileInput.addEventListener("change", function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        var rawName = String(file.name || "image").replace(/\.[^.]+$/, "");
        customFileName = rawName.length > 18 ? rawName.slice(0, 18) : rawName;
        if (fileLabelText) {
          fileLabelText.textContent = "Loaded: " + customFileName;
        }
        var reader = new window.FileReader();
        reader.onload = function (ev) {
          var uri = ev && ev.target ? ev.target.result : null;
          if (typeof uri !== "string") return;
          var im = new window.Image();
          im.onload = function () {
            customImage = im;
            activeSourceKey = "custom";
            activatePresetButton("");
            renderStudio();
          };
          im.src = uri;
        };
        reader.readAsDataURL(file);
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        try {
          var pngUri = canvas.toDataURL("image/png");
          var link = document.createElement("a");
          link.href = pngUri;
          link.setAttribute("download", "nuclide-atelier-" + studioMode + "-960x600.png");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (_err) {
          /* Ignore in restricted headless sandbox */
        }
      });
    }

    redrawStudio = renderStudio;
    window.addEventListener("resize", renderStudio);
    themeWatchers.push(renderStudio);
    renderStudio();
  }

  /* ------------------------------------------------------------------------
     4. ALL 15 ANTIQUE BOTANICAL WOODCUTS + 920-PARTICLE STIPPLE BURST
     ------------------------------------------------------------------------ */
  function classifyFleuronGroup(fl) {
    var cat = (fl.category || "").toLowerCase();
    if (
      cat.indexOf("fauna") >= 0 ||
      cat.indexOf("herbarium") >= 0 ||
      cat.indexOf("flora") >= 0 ||
      cat.indexOf("tendril") >= 0 ||
      cat.indexOf("signet") >= 0
    ) {
      return "flora";
    }
    if (
      cat.indexOf("vessel") >= 0 ||
      cat.indexOf("crest") >= 0 ||
      cat.indexOf("amphora") >= 0 ||
      cat.indexOf("heraldic") >= 0
    ) {
      return "heraldic";
    }
    return "ornament";
  }

  function initWoodcutVault() {
    var gridEl = document.getElementById("wcGalleryGrid");
    var burstCanvas = document.getElementById("wcBurstCanvas");
    var burstKicker = document.getElementById("wcBurstKicker");
    var burstTitle = document.getElementById("wcBurstTitle");
    var burstCaption = document.getElementById("wcBurstCaption");
    var replayBtn = document.getElementById("wcReplayBurstBtn");
    var mountToggle = document.getElementById("wcMountToggle");
    var filterBtns = document.querySelectorAll("[data-wc-filter]");
    var countReadout = document.getElementById("wcCountReadout");

    if (!gridEl || !fleurons.length) return;

    var cardMap = Object.create(null);
    var selectedFleuron = fleurons[0];
    var nocturnalMount = false;

    /* Build all 15 woodcut cards strictly via createElement & textContent */
    for (var i = 0; i < fleurons.length; i += 1) {
      (function (fl, idx) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "at-woodcut-card";
        card.setAttribute("data-wc-group", classifyFleuronGroup(fl));
        card.setAttribute("data-wc-id", fl.id);
        card.setAttribute("aria-pressed", idx === 0 ? "true" : "false");

        var head = document.createElement("div");
        head.className = "at-woodcut-head";

        var plateSpan = document.createElement("span");
        plateSpan.className = "at-woodcut-plate";
        plateSpan.textContent = "No. " + fl.code + " \u00b7 " + fl.plateNo;

        var catSpan = document.createElement("span");
        catSpan.className = "at-woodcut-cat";
        catSpan.textContent = fl.category;

        head.appendChild(plateSpan);
        head.appendChild(catSpan);

        var mat = document.createElement("div");
        mat.className = "at-woodcut-mat";

        var img = document.createElement("img");
        img.className = "at-woodcut-img";
        img.src = fl.dataUri;
        img.alt = fl.name + " - " + getFleuronNote(fl);
        img.width = fl.width;
        img.height = fl.height;
        mat.appendChild(img);

        var title = document.createElement("h3");
        title.className = "at-woodcut-title";
        title.textContent = fl.title;

        var desc = document.createElement("p");
        desc.className = "at-woodcut-desc";
        desc.textContent = getFleuronNote(fl);

        card.appendChild(head);
        card.appendChild(mat);
        card.appendChild(title);
        card.appendChild(desc);

        card.addEventListener("click", function () {
          launchStippleBurst(fl, false);
        });

        gridEl.appendChild(card);
        cardMap[fl.id] = card;
      })(fleurons[i], i);
    }

    for (var f = 0; f < filterBtns.length; f += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var group = btn.getAttribute("data-wc-filter") || "all";
          for (var j = 0; j < filterBtns.length; j += 1) {
            var active = filterBtns[j] === btn;
            filterBtns[j].classList.toggle("is-active", active);
            filterBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
          }
          var shown = 0;
          for (var k = 0; k < fleurons.length; k += 1) {
            var c = cardMap[fleurons[k].id];
            if (!c) continue;
            var match = group === "all" || c.getAttribute("data-wc-group") === group;
            c.classList.toggle("is-filtered-out", !match);
            if (match) shown += 1;
          }
          if (countReadout) {
            countReadout.textContent = "Showing " + shown + " of 15 plates (4039-4100)";
          }
        });
      })(filterBtns[f]);
    }

    /* 920-Particle Stipple Burst Engine with IntersectionObserver + document.hidden RAF Governance */
    if (!burstCanvas || typeof burstCanvas.getContext !== "function") return;
    var bctx = burstCanvas.getContext("2d");
    if (!bctx) return;

    var LOGICAL_W = 720;
    var LOGICAL_H = 260;
    var burstPhase = 0.35;
    var burstCtrl = null;

    function syncBurstBacking() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(LOGICAL_W * dpr);
      var targetH = Math.round(LOGICAL_H * dpr);
      if (burstCanvas.width !== targetW || burstCanvas.height !== targetH) {
        burstCanvas.width = targetW;
        burstCanvas.height = targetH;
      }
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    var stipples = new Array(STIPPLE_COUNT);
    for (var s = 0; s < STIPPLE_COUNT; s += 1) {
      var ang = (s / STIPPLE_COUNT) * Math.PI * 2;
      var petalR = 112 * (0.55 + 0.45 * Math.cos(ang * 6));
      var px0 = LOGICAL_W * 0.5 + Math.cos(ang) * petalR * 1.45;
      var py0 = LOGICAL_H * 0.5 + Math.sin(ang) * petalR * 0.58;
      stipples[s] = {
        x: px0,
        y: py0,
        vx: 0,
        vy: 0,
        tx: px0,
        ty: py0,
        toneKey: s % 9 === 0 ? "cyan" : s % 7 === 0 ? "carmine" : s % 3 === 0 ? "saffron" : "primary",
        sz: s % 5 === 0 ? 2.3 : 1.65
      };
    }

    function scatterBurstRing() {
      for (var p = 0; p < STIPPLE_COUNT; p += 1) {
        var a = (p / STIPPLE_COUNT) * Math.PI * 2 + (p % 11) * 0.27;
        var rad = 104 + ((p * 37) % 128);
        stipples[p].x = LOGICAL_W * 0.5 + Math.cos(a) * rad;
        stipples[p].y = LOGICAL_H * 0.5 + Math.sin(a) * (rad * 0.50);
        stipples[p].vx = Math.cos(a) * 4.0;
        stipples[p].vy = Math.sin(a) * 2.5;
      }
    }

    function advancePhysicsSteps(steps) {
      for (var step = 0; step < steps; step += 1) {
        for (var p = 0; p < STIPPLE_COUNT; p += 1) {
          var st = stipples[p];
          st.vx = st.vx * 0.84 + (st.tx - st.x) * 0.088;
          st.vy = st.vy * 0.84 + (st.ty - st.y) * 0.088;
          st.x += st.vx;
          st.y += st.vy;
        }
      }
    }

    function drawBurstFrame() {
      var cw = LOGICAL_W;
      var ch = LOGICAL_H;

      /* Dark obsidian copperplate ground or archival vellum inspection ground */
      var useVellumPlate = false;
      bctx.fillStyle = nocturnalMount ? "#040609" : "#07080A";
      bctx.fillRect(0, 0, cw, ch);
      applyPaperGrain(bctx, 0, 0, cw, ch, useVellumPlate);
      drawMineralWaves(bctx, 14, 14, cw - 28, ch - 28, burstPhase, useVellumPlate);
      drawDoubleHairlineFrame(bctx, cw, ch, 10, useVellumPlate);

      var regStroke = "rgba(236, 232, 220, 0.30)";
      drawRegCrosshair(bctx, 26, 26, regStroke);
      drawRegCrosshair(bctx, cw - 26, 26, regStroke);
      drawRegCrosshair(bctx, 26, ch - 26, regStroke);
      drawRegCrosshair(bctx, cw - 26, ch - 26, regStroke);

      /* Plate specification inscription inside top-left & top-right margin */
      if (selectedFleuron) {
        bctx.fillStyle = "rgba(114, 199, 227, 0.82)";
        bctx.font = "600 10px monospace";
        bctx.fillText(
          "NO. " +
            selectedFleuron.code +
            " // " +
            selectedFleuron.plateNo.toUpperCase() +
            " // " +
            selectedFleuron.width +
            "x" +
            selectedFleuron.height +
            " ALPHA PNG",
          42,
          29
        );
        bctx.textAlign = "right";
        bctx.fillStyle = nocturnalMount
          ? "rgba(242, 132, 174, 0.86)"
          : "rgba(240, 188, 94, 0.86)";
        bctx.fillText(
          nocturnalMount ? "MOUNT: NOCTURNAL PLATE" : "MOUNT: ARCHIVAL VELLUM",
          cw - 42,
          29
        );
        bctx.textAlign = "start";
      }

      for (var p = 0; p < STIPPLE_COUNT; p += 1) {
        var st = stipples[p];
        if (st.toneKey === "carmine") {
          bctx.fillStyle = "#F284AE";
        } else if (st.toneKey === "saffron") {
          bctx.fillStyle = "#F0BC5E";
        } else if (st.toneKey === "cyan") {
          bctx.fillStyle = "#72C7E3";
        } else {
          bctx.fillStyle = "#ECE8DC";
        }
        bctx.fillRect(st.x, st.y, st.sz, st.sz);
      }
    }

    function applyTargetsFromImage(im, settleImmediately) {
      try {
        var sw = 188;
        var sh = 68;
        var off = document.createElement("canvas");
        off.width = sw;
        off.height = sh;
        var octx = off.getContext("2d");
        octx.clearRect(0, 0, sw, sh);
        var iw = im.naturalWidth || im.width || sw;
        var ih = im.naturalHeight || im.height || sh;
        var sc = Math.min((sw * 0.88) / iw, (sh * 0.84) / ih);
        var dw = iw * sc;
        var dh = ih * sc;
        octx.drawImage(im, (sw - dw) * 0.5, (sh - dh) * 0.5, dw, dh);
        var raw = octx.getImageData(0, 0, sw, sh).data;
        var hits = [];
        for (var py = 0; py < sh; py += 1) {
          for (var px = 0; px < sw; px += 1) {
            var alpha = raw[(py * sw + px) * 4 + 3];
            if (alpha > 32) {
              hits.push({ nx: px / sw, ny: py / sh });
            }
          }
        }
        if (hits.length < 24) return;
        var stride = hits.length / STIPPLE_COUNT;
        for (var m = 0; m < STIPPLE_COUNT; m += 1) {
          var hPt = hits[Math.min(hits.length - 1, Math.floor(m * stride))];
          stipples[m].tx = LOGICAL_W * 0.14 + hPt.nx * (LOGICAL_W * 0.72);
          stipples[m].ty = LOGICAL_H * 0.18 + hPt.ny * (LOGICAL_H * 0.68);
        }
        if (settleImmediately || prefersReducedMotion || (burstCtrl && !burstCtrl.inView)) {
          advancePhysicsSteps(prefersReducedMotion ? 90 : 44);
        }
        drawBurstFrame();
      } catch (_err) {
        drawBurstFrame();
      }
    }

    function sampleWoodcutTargets(fl, isBoot) {
      if (!fl || !fl.dataUri || typeof window.Image !== "function") return;
      var cached = fleuronImages[fl.id];
      if (cached) {
        applyTargetsFromImage(cached, isBoot);
        return;
      }
      var im = new window.Image();
      im.onload = function () {
        fleuronImages[fl.id] = im;
        if (selectedFleuron && selectedFleuron.id === fl.id) {
          applyTargetsFromImage(im, isBoot);
        }
      };
      im.src = fl.dataUri;
    }

    function launchStippleBurst(fl, isBoot) {
      if (!fl) return;
      selectedFleuron = fl;
      activeSharedFleuron = fl;
      redrawStudio();

      for (var k = 0; k < fleurons.length; k += 1) {
        var card = cardMap[fleurons[k].id];
        if (card) {
          var isSel = fleurons[k].id === fl.id;
          card.classList.toggle("is-selected", isSel);
          card.setAttribute("aria-pressed", isSel ? "true" : "false");
        }
      }
      if (burstKicker) {
        burstKicker.textContent = "920-PARTICLE STIPPLE BURST \u00b7 " + fl.plateNo.toUpperCase();
      }
      if (burstTitle) {
        burstTitle.textContent = fl.code + " \u00b7 " + fl.title;
      }
      if (burstCaption) {
        burstCaption.textContent = getFleuronNote(fl);
      }

      if (!prefersReducedMotion) {
        scatterBurstRing();
      }
      drawBurstFrame();
      sampleWoodcutTargets(fl, Boolean(isBoot));

      if (burstCtrl) {
        burstCtrl.inView = isElementNearViewport(burstCanvas);
        burstCtrl.sync();
      }
    }

    if (mountToggle) {
      mountToggle.addEventListener("click", function () {
        nocturnalMount = !nocturnalMount;
        gridEl.classList.toggle("at-mount-nocturnal", nocturnalMount);
        mountToggle.classList.toggle("is-active", nocturnalMount);
        mountToggle.setAttribute("aria-pressed", nocturnalMount ? "true" : "false");
        mountToggle.textContent = nocturnalMount
          ? "Mount: Nocturnal Plate"
          : "Mount: Archival Vellum";
        drawBurstFrame();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        launchStippleBurst(selectedFleuron, false);
      });
    }

    function handleBurstResize() {
      syncBurstBacking();
      drawBurstFrame();
    }

    triggerBurstForFleuron = function (fl) {
      launchStippleBurst(fl, false);
    };

    /* Synchronous initial Frame-0 render on boot and on every resize */
    syncBurstBacking();
    drawBurstFrame();
    window.addEventListener("resize", handleBurstResize);
    themeWatchers.push(drawBurstFrame);

    burstCtrl = createCanvasRafController(burstCanvas, function () {
      burstPhase += 0.015;
      advancePhysicsSteps(1);
      drawBurstFrame();
    });

    launchStippleBurst(fleurons[0], true);
  }

  preloadStudioPlates(function () {
    redrawSplitCurtain();
    redrawStudio();
  });
  initWoodcutHeroMedallion();
  initFolderDeck();
  initSplitCurtain();
  initShaderStudio();
  initWoodcutVault();
})();
