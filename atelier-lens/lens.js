/* ==========================================================================
   nuclide-research.com/atelier-lens/lens.js
   Exhibition No. 02 - The Lens (5-Chapter Halftone Stage & 220px Doublet Loupe)
   - 380vh 5-chapter rotated halftone tall-scroll (16px -> 10px pitch, 15 -> 72 deg)
   - Nocturnal Mineral Teal (#2E6E86) & Daylight Vellum (#F6F2E7) cotton-rag proofs
   - Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave contours
   - Deterministic 96x96 Atelier paper-grain (#2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A)
   - Double-hairline copperplate plate-mark border & millimeter vernier rails
   - HUD-aware safe-zone geometry (zero loupe/card collisions at 1440/1024/768/375px)
   - Idle spring sleep + IntersectionObserver + document.hidden RAF pause/resume
     with synchronous non-blank renders on boot, chapter change, zoom, theme, & resize
   100% Vanilla JS | Strict CSP 'self' | Zero DOM Injection | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var canvas = document.getElementById("lensCanvas");
  if (!canvas || typeof canvas.getContext !== "function") {
    return;
  }
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var runway = document.getElementById("lensScrollRunway");
  var stickyStage = document.getElementById("lensStickyStage") || canvas.parentElement || canvas;
  var chaptersRailEl =
    document.getElementById("lensChaptersRail") || document.querySelector(".at-lens-chapters");
  var topHudEl = document.querySelector(".at-lens-hud-top");
  var titleBoxEl = document.querySelector(".at-lens-title-box");
  var reignBarEl = document.querySelector(".at-lens-hud-top .at-reign-bar");
  var botHudEl = document.querySelector(".at-lens-hud-bottom");

  var kickerEl = document.getElementById("lensChapterKicker");
  var summaryEl = document.getElementById("lensChapterSummary");
  var telemetryEl = document.getElementById("lensTelemetry");
  var zoomBtn = document.getElementById("lensZoomBtn");
  var chapterBtns = document.querySelectorAll("[data-lens-chapter]");

  var BASE_LOUPE_DIAMETER = 220;
  var loupeDiameter = BASE_LOUPE_DIAMETER;
  var loupeRadius = BASE_LOUPE_DIAMETER * 0.5;

  var CHAPTERS = [
    {
      index: 0,
      code: "01",
      plateKey: "roses",
      pitch: 16,
      angleDeg: 15,
      dualAxis: false,
      modeTag: "RADIAL CALYX",
      title: "Porcelain Roses in Halftone",
      summary:
        "Chapter 01 modulates a 16px halftone screen over Porcelain Roses. Move the 220px loupe to resolve radial petal hatching, or press L for 3.5x."
    },
    {
      index: 1,
      code: "02",
      plateKey: "prisms",
      pitch: 14,
      angleDeg: 28,
      dualAxis: false,
      modeTag: "470-940NM CAUSTIC",
      title: "Refractive Caustic Dispersion",
      summary:
        "Chapter 02 rotates a 14px halftone lattice to 28 degrees across Optical Prisms. Inspect 470-940nm caustic dispersion inside the doublet lens (Keys 1-5, L/+)."
    },
    {
      index: 2,
      code: "03",
      plateKey: "copperCorset",
      pitch: 12,
      angleDeg: 42,
      dualAxis: false,
      modeTag: "BURIN LATTICE",
      title: "Botanical Lattice & Rib Geometry",
      summary:
        "Chapter 03 pairs botanical copperplate flora with structural rib arcs at 12px pitch. Toggle 3.5x power to inspect diamond cross-hatching and stipple joints."
    },
    {
      index: 3,
      code: "04",
      plateKey: "hands",
      pitch: 11,
      angleDeg: 58,
      dualAxis: true,
      modeTag: "DUAL-AXIS MOIRE",
      title: "Co-Movement Harmonic Moire",
      summary:
        "Chapter 04 overlays 58-degree and 88-degree lattices across Co-Movement Study. The 220px lens isolates crisp gesture contours beneath calm rosette interference."
    },
    {
      index: 4,
      code: "05",
      plateKey: "portrait",
      pitch: 10,
      angleDeg: 72,
      dualAxis: false,
      modeTag: "FOCAL PLANE",
      title: "Portrait Focal Convergence",
      summary:
        "Chapter 05 tightens the focal plane to 10px at 72 degrees over the portrait plate. Brass vernier rails track sub-millimeter coordinates across Nocturnal and Vellum proofs."
    }
  ];

  var GRID_W = 128;
  var GRID_H = 92;
  var platesData = Object.create(null);
  var rawImages = Object.create(null);

  /* ------------------------------------------------------------------------
     DETERMINISTIC ATELIER PAPER-GRAIN & MINERAL BEZIER WAVE CONTOURS
     Pigments: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A + #72C7E3 / #1D4E6B
     ------------------------------------------------------------------------ */
  var grainTileCache = {
    mineral: null,
    vellum: null,
    chamber: null
  };

  function buildGrainTile(mode) {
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
      /* Canonical Atelier grain pigments: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A */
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
            if (pick === 0 || pick === 1) {
              rgb = pigments[0];
              alpha = 13;
            } else if (pick === 2) {
              rgb = pigments[2];
              alpha = 11;
            } else if (pick === 3) {
              rgb = pigments[3];
              alpha = 14;
            } else if (pick === 4) {
              rgb = pigments[1];
              alpha = 10;
            } else if ((pick & 7) === 0) {
              rgb = pigments[4];
              alpha = 10;
            }
          } else if (mode === "chamber") {
            if (pick === 0) {
              rgb = pigments[1];
              alpha = 14;
            } else if (pick === 1) {
              rgb = pigments[3];
              alpha = 11;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 18;
            }
          } else {
            if (pick === 0 || pick === 1) {
              rgb = pigments[1];
              alpha = 18;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 14;
            } else if (pick === 3) {
              rgb = pigments[2];
              alpha = 12;
            } else if (pick === 4) {
              rgb = pigments[0];
              alpha = 18;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 17;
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

  function applyPaperGrain(targetCtx, x, y, w, h, mode) {
    if (!targetCtx || typeof targetCtx.createPattern !== "function") return;
    var tile = buildGrainTile(mode);
    if (!tile) return;
    try {
      var pat = targetCtx.createPattern(tile, "repeat");
      if (pat) {
        targetCtx.save();
        targetCtx.fillStyle = pat;
        targetCtx.fillRect(x, y, w, h);
        targetCtx.restore();
      }
    } catch (_err) {
      /* Ignore pattern limits in constrained canvas mocks */
    }
  }

  function drawMineralWaveContours(targetCtx, w, h, phase, shiftX, vellumMode) {
    if (!targetCtx) return;
    var count = 6;
    targetCtx.save();
    for (var wi = 0; wi < count; wi += 1) {
      var ratio = (wi + 1) / (count + 1);
      var baseY = h * (0.14 + ratio * 0.72);
      var amp = (12 + wi * 4.5) * (w >= 720 ? 1.12 : 0.76);
      var drift = Math.sin(phase * 0.72 + wi * 1.08) * amp;
      var counter = Math.cos(phase * 0.54 + wi * 0.88) * amp * 0.84;
      var isCyan = wi % 2 === 1;
      if (vellumMode) {
        /* Subtle Mineral Teal (#2E6E86), Deep Sapphire (#1D4E6B) & Mineral Cyan (#72C7E3) watermark contours */
        targetCtx.strokeStyle = isCyan
          ? "rgba(46, 110, 134, 0.14)"
          : "rgba(29, 78, 107, 0.17)";
      } else {
        /* Canonical Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave lines */
        targetCtx.strokeStyle = isCyan
          ? "rgba(114, 199, 227, 0.17)"
          : "rgba(29, 78, 107, 0.30)";
      }
      targetCtx.lineWidth = isCyan ? 1.05 : 1.4;
      targetCtx.beginPath();
      targetCtx.moveTo(16, baseY + drift * 0.42);
      targetCtx.bezierCurveTo(
        w * 0.30 + shiftX * 0.25,
        baseY - drift - 14,
        w * 0.70 - shiftX * 0.25,
        baseY + counter + 14,
        w - 16,
        baseY - counter * 0.38
      );
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function isVellumTheme() {
    return Boolean(
      document.body &&
        typeof document.body.getAttribute === "function" &&
        document.body.getAttribute("data-theme") === "vellum"
    );
  }

  function prefersReducedMotion() {
    try {
      return Boolean(
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch (_err) {
      return false;
    }
  }

  function isElementInViewport(el) {
    if (!el || typeof el.getBoundingClientRect !== "function") return true;
    var r = el.getBoundingClientRect();
    if (!r.width && !r.height) return false;
    var vh =
      window.innerHeight ||
      (document.documentElement && document.documentElement.clientHeight) ||
      800;
    var vw =
      window.innerWidth ||
      (document.documentElement && document.documentElement.clientWidth) ||
      1280;
    return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  }

  function smoothstep01(t) {
    var x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  }

  function sampleLuminanceGrid(img) {
    try {
      var off = document.createElement("canvas");
      off.width = GRID_W;
      off.height = GRID_H;
      var octx = off.getContext("2d");
      if (!octx) return null;
      octx.fillStyle = "#000000";
      octx.fillRect(0, 0, GRID_W, GRID_H);

      var iw = img.naturalWidth || img.width || GRID_W;
      var ih = img.naturalHeight || img.height || GRID_H;
      var scale = Math.min(GRID_W / iw, GRID_H / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      var ox = (GRID_W - dw) * 0.5;
      var oy = (GRID_H - dh) * 0.5;
      octx.drawImage(img, ox, oy, dw, dh);

      var raw = octx.getImageData(0, 0, GRID_W, GRID_H).data;
      var lum = new Float32Array(GRID_W * GRID_H);
      var minL = 1.0;
      var maxL = 0.0;
      for (var r = 0; r < GRID_H; r += 1) {
        for (var c = 0; c < GRID_W; c += 1) {
          var i = r * GRID_W + c;
          var idx = i * 4;
          var alpha = raw[idx + 3] / 255;
          var v =
            ((0.299 * raw[idx] + 0.587 * raw[idx + 1] + 0.114 * raw[idx + 2]) / 255) * alpha;
          var u = (c + 0.5 - ox) / Math.max(1, dw);
          var w = (r + 0.5 - oy) / Math.max(1, dh);
          if (u <= 0 || u >= 1 || w <= 0 || w >= 1) {
            lum[i] = 0;
          } else {
            var fade =
              smoothstep01(Math.min(u, 1 - u) / 0.08) * smoothstep01(Math.min(w, 1 - w) / 0.08);
            var fv = v * fade;
            lum[i] = fv;
            if (fv > 0.04 && fv < minL) minL = fv;
            if (fv > maxL) maxL = fv;
          }
        }
      }
      var span = Math.max(0.18, maxL - minL);
      for (var j = 0; j < GRID_W * GRID_H; j += 1) {
        if (lum[j] > 0.035) {
          lum[j] = Math.pow(Math.max(0, Math.min(1, (lum[j] - minL * 0.62) / span)), 0.84);
        } else {
          lum[j] = 0;
        }
      }
      return lum;
    } catch (_err) {
      return null;
    }
  }

  var activeChapter = 0;
  var magnification = 2.2;
  var currentMag = 2.2;
  var magVel = 0;
  var width = 1280;
  var height = 760;
  var dpr = 1;
  var loupeX = 640;
  var loupeY = 380;
  var targetLoupeX = 640;
  var targetLoupeY = 380;
  var defaultLoupeX = 640;
  var defaultLoupeY = 380;
  var hasUserMovedPointer = false;
  var velX = 0;
  var velY = 0;
  var SPRING_K = 0.165;
  var SPRING_DAMP = 0.70;
  var backdropDirty = true;
  var needsRedraw = true;
  var lastRenderedTheme = isVellumTheme() ? "vellum" : "nocturnal";

  var rafId = null;
  var isCanvasInView = isElementInViewport(stickyStage);

  var hudSafe = {
    isDesktopRail: true,
    safeTop: 92,
    safeBot: 700,
    corridorLeft: 28,
    corridorRight: 1252,
    stageRect: { stageW: 760, stageH: 540, ox: 260, oy: 110 }
  };

  var backdropCanvas = document.createElement("canvas");
  var backdropCtx = backdropCanvas.getContext("2d");

  /* ------------------------------------------------------------------------
     RESPONSIVE CHAPTER RAIL & HUD SAFE-ZONE GEOMETRY
     Guarantees zero collision between HUD cards and central optical loupe at
     1440px desktop, 1024px laptop, 768x1024 tablet, and 390/375px mobile.
     ------------------------------------------------------------------------ */
  function syncResponsiveChaptersAndHud() {
    var viewportW =
      window.innerWidth ||
      (document.documentElement && document.documentElement.clientWidth) ||
      width;
    var isDesktopRail = viewportW > 960 && width > 960;

    /* At <= 960px (768px tablet & 375px mobile), atelier.css centers .at-lens-chapter-card,
       which would scroll straight over the central optical loupe while .at-lens-title-box
       already displays live chapter kickers and summaries. Hide the duplicate rail at <= 960px
       while preserving the 380vh tall-scroll runway on #lensScrollRunway. */
    if (chaptersRailEl) {
      if (isDesktopRail) {
        if (chaptersRailEl.classList) {
          chaptersRailEl.classList.remove("ns-col");
        }
        chaptersRailEl.hidden = false;
        chaptersRailEl.removeAttribute("aria-hidden");
      } else {
        if (chaptersRailEl.classList) {
          chaptersRailEl.classList.add("ns-col");
        }
        chaptersRailEl.hidden = true;
        chaptersRailEl.setAttribute("aria-hidden", "true");
      }
    }

    var cRect = canvas.getBoundingClientRect();
    var topHudBottom = isDesktopRail ? 76 : 290;
    var titleRight = 420;
    var titleBottom = 236;
    var reignBottom = 68;
    var botHudTop = height - (width < 640 ? 116 : 68);
    var rightCardLeft = isDesktopRail ? Math.max(580, width - 392) : width - 24;

    if (cRect && cRect.height > 0) {
      if (topHudEl && typeof topHudEl.getBoundingClientRect === "function") {
        var thR = topHudEl.getBoundingClientRect();
        if (thR.height > 0) {
          topHudBottom = Math.max(24, Math.ceil(thR.bottom - cRect.top));
        }
      }
      if (titleBoxEl && typeof titleBoxEl.getBoundingClientRect === "function") {
        var tbR = titleBoxEl.getBoundingClientRect();
        if (tbR.width > 0 && tbR.height > 0) {
          titleRight = Math.ceil(tbR.right - cRect.left);
          titleBottom = Math.ceil(tbR.bottom - cRect.top);
        }
      }
      if (reignBarEl && typeof reignBarEl.getBoundingClientRect === "function") {
        var rbR = reignBarEl.getBoundingClientRect();
        if (rbR.height > 0) {
          reignBottom = Math.ceil(rbR.bottom - cRect.top);
        }
      }
      if (botHudEl && typeof botHudEl.getBoundingClientRect === "function") {
        var bhR = botHudEl.getBoundingClientRect();
        if (bhR.height > 0 && bhR.top > cRect.top + 140) {
          botHudTop = Math.floor(bhR.top - cRect.top);
        }
      }
      if (isDesktopRail && chaptersRailEl) {
        var sampleCard = chaptersRailEl.querySelector(".at-lens-chapter-card");
        if (sampleCard && typeof sampleCard.getBoundingClientRect === "function") {
          var scR = sampleCard.getBoundingClientRect();
          if (scR.width > 0) {
            rightCardLeft = Math.floor(scR.left - cRect.left);
          }
        }
      }
    }

    var verticalClearGap = Math.max(120, botHudTop - (isDesktopRail ? reignBottom : topHudBottom));
    if (!isDesktopRail && verticalClearGap < 244) {
      loupeRadius = Math.max(
        78,
        Math.min(110, Math.floor(Math.min(width * 0.29, (verticalClearGap - 22) * 0.5)))
      );
    } else {
      loupeRadius = BASE_LOUPE_DIAMETER * 0.5;
    }
    loupeDiameter = Math.round(loupeRadius * 2);

    var bezelPad = loupeRadius + 16;
    var restX = Math.round(width * 0.5);
    var restY = Math.round(height * 0.52);

    if (isDesktopRail) {
      var betweenCardsW = rightCardLeft - titleRight;
      if (betweenCardsW >= loupeDiameter + 56) {
        /* Wide desktop (e.g. 1440px): open central gallery lane between left & right plaques */
        restX = Math.round((titleRight + rightCardLeft) * 0.5);
        restY = Math.round(
          Math.max(reignBottom + bezelPad + 8, Math.min(botHudTop - bezelPad - 8, height * 0.52))
        );
      } else {
        /* Compact desktop (e.g. 1024px): position below left title box & clear left of right chapter rail */
        var lowerCorridorTop = titleBottom + 14;
        var lowerCorridorBot = botHudTop - 14;
        restY = Math.round((lowerCorridorTop + lowerCorridorBot) * 0.5);
        restX = Math.round(
          Math.max(bezelPad + 20, Math.min(width * 0.5, rightCardLeft - bezelPad - 12))
        );
      }
    } else {
      /* Tablet (768x1024) & Mobile (390/375px): center cleanly inside unobstructed corridor */
      var openTop = topHudBottom + 10;
      var openBot = botHudTop - 10;
      restX = Math.round(width * 0.5);
      restY = Math.round((openTop + openBot) * 0.5);
    }

    defaultLoupeX = Math.max(24, Math.min(width - 24, restX));
    defaultLoupeY = Math.max(24, Math.min(height - 24, restY));

    /* Compute central copperplate halftone stage rectangle aligned to the open corridor */
    var stageW;
    var stageH;
    var ox;
    var oy;
    if (isDesktopRail) {
      stageW = Math.min(width * 0.64, 780);
      stageH = Math.min(height * 0.72, 580);
      ox = Math.round((width - stageW) * 0.5);
      oy = Math.round(
        Math.max(reignBottom + 18, Math.min(botHudTop - stageH - 18, (height - stageH) * 0.52))
      );
    } else {
      var corridorH = Math.max(180, botHudTop - topHudBottom);
      stageW = Math.round(Math.min(width - 52, width * 0.84, 620));
      stageH = Math.round(Math.min(540, Math.max(210, corridorH - 24)));
      ox = Math.round((width - stageW) * 0.5);
      oy = Math.round(topHudBottom + (corridorH - stageH) * 0.5);
    }

    hudSafe.isDesktopRail = isDesktopRail;
    hudSafe.safeTop = isDesktopRail ? reignBottom : topHudBottom;
    hudSafe.safeBot = botHudTop;
    hudSafe.corridorLeft = isDesktopRail ? titleRight : 24;
    hudSafe.corridorRight = isDesktopRail ? rightCardLeft : width - 24;
    hudSafe.stageRect = { stageW: stageW, stageH: stageH, ox: ox, oy: oy };
  }

  function computeStageRect() {
    return hudSafe.stageRect;
  }

  function loadPlate(key, uri) {
    if (!uri || typeof window.Image !== "function") return;
    var im = new window.Image();
    im.onload = function () {
      rawImages[key] = im;
      var grid = sampleLuminanceGrid(im);
      if (grid) {
        platesData[key] = grid;
      }
      var ch = CHAPTERS[activeChapter];
      if (ch && ch.plateKey === key) {
        backdropDirty = true;
        needsRedraw = true;
        renderFrameSync();
      }
    };
    im.src = uri;
  }

  if (vault) {
    if (vault.plates) {
      loadPlate("roses", vault.plates.roses);
      loadPlate("prisms", vault.plates.prisms);
      loadPlate("copperCorset", vault.plates.copperCorset);
      loadPlate("hands", vault.plates.hands);
    }
    if (typeof vault.getPortraitSrc === "function") {
      loadPlate("portrait", vault.getPortraitSrc("../"));
    }
  }

  /* ------------------------------------------------------------------------
     IDLE SPRING SLEEP + DOCUMENT.HIDDEN + INTERSECTIONOBSERVER RAF GOVERNANCE
     ------------------------------------------------------------------------ */
  function hasActiveSpringMotion() {
    if (prefersReducedMotion()) return false;
    var dx = targetLoupeX - loupeX;
    var dy = targetLoupeY - loupeY;
    var dm = magnification - currentMag;
    return (
      Math.abs(dx) > 0.12 ||
      Math.abs(dy) > 0.12 ||
      Math.abs(velX) > 0.08 ||
      Math.abs(velY) > 0.08 ||
      Math.abs(dm) > 0.004 ||
      Math.abs(magVel) > 0.004
    );
  }

  function stopRafLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function renderFrameSync() {
    renderLensScene();
    needsRedraw = false;
  }

  function stepLensLoop() {
    rafId = null;
    if (document.hidden || !isCanvasInView) {
      return;
    }

    var dx = targetLoupeX - loupeX;
    var dy = targetLoupeY - loupeY;
    var dm = magnification - currentMag;

    if (prefersReducedMotion()) {
      loupeX = targetLoupeX;
      loupeY = targetLoupeY;
      currentMag = magnification;
      velX = 0;
      velY = 0;
      magVel = 0;
      updateTelemetry();
      renderFrameSync();
      return;
    }

    /* 2nd-order spring-interpolated cursor inertia & rack-focus zoom */
    velX = (velX + dx * SPRING_K) * SPRING_DAMP;
    velY = (velY + dy * SPRING_K) * SPRING_DAMP;
    magVel = (magVel + dm * 0.18) * 0.72;

    if (
      Math.abs(dx) > 0.12 ||
      Math.abs(dy) > 0.12 ||
      Math.abs(velX) > 0.08 ||
      Math.abs(velY) > 0.08 ||
      Math.abs(dm) > 0.004 ||
      Math.abs(magVel) > 0.004
    ) {
      loupeX += velX;
      loupeY += velY;
      currentMag += magVel;
      updateTelemetry();
      needsRedraw = true;
    } else {
      if (
        loupeX !== targetLoupeX ||
        loupeY !== targetLoupeY ||
        currentMag !== magnification
      ) {
        loupeX = targetLoupeX;
        loupeY = targetLoupeY;
        currentMag = magnification;
        updateTelemetry();
        needsRedraw = true;
      }
      velX = 0;
      velY = 0;
      magVel = 0;
    }

    if (needsRedraw || backdropDirty) {
      renderFrameSync();
    }

    /* Sleep automatically at rest (0 idle RAF ticks once spring settles) */
    if (hasActiveSpringMotion()) {
      rafId = window.requestAnimationFrame(stepLensLoop);
    }
  }

  function syncLifecycle() {
    if (document.hidden || !isCanvasInView) {
      stopRafLoop();
      return;
    }
    if (prefersReducedMotion()) {
      stopRafLoop();
      loupeX = targetLoupeX;
      loupeY = targetLoupeY;
      currentMag = magnification;
      velX = 0;
      velY = 0;
      magVel = 0;
      updateTelemetry();
      if (needsRedraw || backdropDirty) {
        renderFrameSync();
      }
      return;
    }
    if (needsRedraw || backdropDirty) {
      renderFrameSync();
    }
    if (rafId === null && hasActiveSpringMotion()) {
      rafId = window.requestAnimationFrame(stepLensLoop);
    }
  }

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    var cssW = rect && rect.width ? rect.width : canvas.width || 1280;
    var cssH = rect && rect.height ? rect.height : canvas.height || 760;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(cssW));
    height = Math.max(460, Math.round(cssH));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    backdropCanvas.width = Math.round(width * dpr);
    backdropCanvas.height = Math.round(height * dpr);
    if (backdropCtx) {
      backdropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncResponsiveChaptersAndHud();

    if (
      !hasUserMovedPointer ||
      targetLoupeX < 20 ||
      targetLoupeX > width - 20 ||
      targetLoupeY < 20 ||
      targetLoupeY > height - 20
    ) {
      targetLoupeX = defaultLoupeX;
      targetLoupeY = defaultLoupeY;
      loupeX = defaultLoupeX;
      loupeY = defaultLoupeY;
      velX = 0;
      velY = 0;
    }

    updateTelemetry();
    backdropDirty = true;
    needsRedraw = true;
    /* Critical Non-Blank Canvas Rule: always paint synchronously on resize even when offscreen */
    renderFrameSync();
  }

  function setChapter(idx) {
    var clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    var isInitialized = Boolean(kickerEl && kickerEl.getAttribute("data-init") === "1");
    if (clamped === activeChapter && isInitialized) {
      return;
    }
    activeChapter = clamped;
    var ch = CHAPTERS[activeChapter];
    if (kickerEl) {
      kickerEl.setAttribute("data-init", "1");
      kickerEl.textContent =
        "Exhibition No. 02 \u00b7 Chapter " + ch.code + " of 05 \u00b7 " + ch.title;
    }
    if (summaryEl) {
      summaryEl.textContent = ch.summary;
    }
    for (var b = 0; b < chapterBtns.length; b += 1) {
      var match = Number(chapterBtns[b].getAttribute("data-lens-chapter")) === activeChapter;
      chapterBtns[b].classList.toggle("is-active", match);
      chapterBtns[b].setAttribute("aria-pressed", match ? "true" : "false");
    }

    /* Re-check HUD safe zone after summary height change without jumping active user cursor */
    syncResponsiveChaptersAndHud();
    if (!hasUserMovedPointer) {
      targetLoupeX = defaultLoupeX;
      targetLoupeY = defaultLoupeY;
      loupeX = defaultLoupeX;
      loupeY = defaultLoupeY;
    }

    updateTelemetry();
    backdropDirty = true;
    needsRedraw = true;
    /* Synchronous render on chapter change so #lensCanvas is never stale or blank */
    renderFrameSync();
    syncLifecycle();
  }

  function toggleMagnification() {
    magnification = magnification < 3.0 ? 3.5 : 2.2;
    if (prefersReducedMotion() || document.hidden || !isCanvasInView) {
      currentMag = magnification;
      magVel = 0;
    } else {
      /* Advance first spring impulse immediately for synchronous visual feedback */
      magVel = (magVel + (magnification - currentMag) * 0.24) * 0.76;
      currentMag += magVel;
    }
    var high = magnification > 3.0;
    if (zoomBtn) {
      zoomBtn.classList.toggle("is-active", high);
      zoomBtn.setAttribute("aria-pressed", high ? "true" : "false");
      zoomBtn.textContent = "Loupe: " + magnification.toFixed(1) + "x";
    }
    updateTelemetry();
    needsRedraw = true;
    /* Synchronous render on magnification toggle */
    renderFrameSync();
    syncLifecycle();
  }

  function pad4(n) {
    var s = String(Math.max(0, Math.round(n)));
    while (s.length < 4) s = "0" + s;
    return s;
  }

  function pad3(n) {
    var s = String(Math.max(0, Math.round(n)));
    while (s.length < 3) s = "0" + s;
    return s;
  }

  function updateTelemetry() {
    if (!telemetryEl) return;
    var ch = CHAPTERS[activeChapter];
    telemetryEl.textContent =
      "LOUPE " +
      loupeDiameter +
      "PX \u00b7 MAG " +
      magnification.toFixed(1) +
      "X \u00b7 PITCH " +
      ch.pitch +
      "PX \u00b7 X " +
      pad4(loupeX) +
      " Y " +
      pad4(loupeY);
  }

  /* Bilinear luminance sampling for smooth rotated halftone modulation */
  function getLuminanceAt(plateKey, nx, ny) {
    if (nx <= 0 || nx >= 1 || ny <= 0 || ny >= 1) return 0.08;
    var grid = platesData[plateKey];
    if (grid) {
      var fx = Math.max(0, Math.min(GRID_W - 1.001, nx * (GRID_W - 1)));
      var fy = Math.max(0, Math.min(GRID_H - 1.001, ny * (GRID_H - 1)));
      var x0 = Math.floor(fx);
      var y0 = Math.floor(fy);
      var tx = fx - x0;
      var ty = fy - y0;
      var i00 = y0 * GRID_W + x0;
      var v00 = grid[i00];
      var v10 = grid[i00 + 1];
      var v01 = grid[i00 + GRID_W];
      var v11 = grid[i00 + GRID_W + 1];
      var top = v00 + (v10 - v00) * tx;
      var bot = v01 + (v11 - v01) * tx;
      return Math.max(0.08, top + (bot - top) * ty);
    }
    var dx = nx - 0.5;
    var dy = ny - 0.5;
    var r = Math.hypot(dx, dy);
    var a = Math.atan2(dy, dx);
    return Math.max(0.08, Math.min(0.95, 0.58 - r * 0.92 + 0.26 * Math.cos(a * 6 + r * 14)));
  }

  function drawStaticVernierRails(targetCtx, vellumMode) {
    targetCtx.save();
    if (vellumMode) {
      targetCtx.fillStyle = "rgba(229, 222, 207, 0.96)";
    } else {
      targetCtx.fillStyle = "rgba(9, 15, 21, 0.48)";
    }
    targetCtx.fillRect(0, 0, width, 16);
    targetCtx.fillRect(0, height - 16, width, 16);
    targetCtx.fillRect(0, 16, 16, height - 32);
    targetCtx.fillRect(width - 16, 16, 16, height - 32);

    if (vellumMode) {
      targetCtx.strokeStyle = "rgba(13, 16, 20, 0.24)";
      targetCtx.strokeRect(16.5, 16.5, width - 33, height - 33);
      targetCtx.strokeStyle = "rgba(13, 16, 20, 0.54)";
      targetCtx.fillStyle = "#0D1014";
    } else {
      targetCtx.strokeStyle = "rgba(236, 232, 220, 0.44)";
      targetCtx.fillStyle = "rgba(236, 232, 220, 0.76)";
    }
    targetCtx.font = "600 9px monospace";
    targetCtx.lineWidth = 1;

    for (var rx = 16; rx < width - 16; rx += 8) {
      var isMajorX = (rx - 16) % 80 === 0;
      var isMidX = (rx - 16) % 40 === 0;
      var lenX = isMajorX ? 11 : isMidX ? 7 : 4;
      targetCtx.beginPath();
      targetCtx.moveTo(rx, 0);
      targetCtx.lineTo(rx, lenX);
      targetCtx.moveTo(rx, height);
      targetCtx.lineTo(rx, height - lenX);
      targetCtx.stroke();

      if (isMajorX && rx < width - 56) {
        var mmX = Math.round((rx - 16) * 0.25);
        targetCtx.fillText(pad3(mmX), rx + 3, 12);
      }
    }

    for (var ry = 16; ry < height - 16; ry += 8) {
      var isMajorY = (ry - 16) % 80 === 0;
      var isMidY = (ry - 16) % 40 === 0;
      var lenY = isMajorY ? 11 : isMidY ? 7 : 4;
      targetCtx.beginPath();
      targetCtx.moveTo(0, ry);
      targetCtx.lineTo(lenY, ry);
      targetCtx.moveTo(width, ry);
      targetCtx.lineTo(width - lenY, ry);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function drawCopperplatePlateMark(targetCtx, sr, ch, vellumMode) {
    targetCtx.save();
    var outerStroke = vellumMode ? "rgba(13, 16, 20, 0.24)" : "rgba(236, 232, 220, 0.20)";
    var innerStroke = vellumMode ? "rgba(21, 72, 90, 0.18)" : "rgba(240, 188, 94, 0.16)";
    var tickStroke = vellumMode ? "#15485A" : "#F0BC5E";

    /* Double-hairline copperplate plate-mark border (outer 1px + 4px inset 1px rule) */
    targetCtx.lineWidth = 1;
    targetCtx.strokeStyle = outerStroke;
    targetCtx.strokeRect(sr.ox + 0.5, sr.oy + 0.5, sr.stageW - 1, sr.stageH - 1);
    targetCtx.strokeStyle = innerStroke;
    targetCtx.strokeRect(sr.ox + 4.5, sr.oy + 4.5, sr.stageW - 9, sr.stageH - 9);

    /* Corner registration ticks */
    var tk = 10;
    targetCtx.strokeStyle = tickStroke;
    targetCtx.lineWidth = 1.25;
    targetCtx.beginPath();
    targetCtx.moveTo(sr.ox, sr.oy + tk);
    targetCtx.lineTo(sr.ox, sr.oy);
    targetCtx.lineTo(sr.ox + tk, sr.oy);

    targetCtx.moveTo(sr.ox + sr.stageW - tk, sr.oy);
    targetCtx.lineTo(sr.ox + sr.stageW, sr.oy);
    targetCtx.lineTo(sr.ox + sr.stageW, sr.oy + tk);

    targetCtx.moveTo(sr.ox, sr.oy + sr.stageH - tk);
    targetCtx.lineTo(sr.ox, sr.oy + sr.stageH);
    targetCtx.lineTo(sr.ox + tk, sr.oy + sr.stageH);

    targetCtx.moveTo(sr.ox + sr.stageW - tk, sr.oy + sr.stageH);
    targetCtx.lineTo(sr.ox + sr.stageW, sr.oy + sr.stageH);
    targetCtx.lineTo(sr.ox + sr.stageW, sr.oy + sr.stageH - tk);
    targetCtx.stroke();

    /* Subtle engraved plate inscription inside lower-left plate margin */
    if (sr.stageW >= 290 && sr.stageH >= 320) {
      targetCtx.fillStyle = vellumMode ? "rgba(21, 72, 90, 0.84)" : "rgba(236, 232, 220, 0.68)";
      targetCtx.font = "600 9.5px monospace";
      targetCtx.fillText(
        "PLATE " + ch.code + " // " + ch.pitch + "PX \u00b7 " + ch.angleDeg + " DEG \u00b7 " + ch.modeTag,
        sr.ox + 12,
        sr.oy + sr.stageH - 10
      );
    }
    targetCtx.restore();
  }

  function rebuildBackdrop() {
    var bctx = backdropCtx || ctx;
    var ch = CHAPTERS[activeChapter];
    var vellumMode = isVellumTheme();
    lastRenderedTheme = vellumMode ? "vellum" : "nocturnal";

    var sr = computeStageRect();
    var focusCx = sr.ox + sr.stageW * 0.5;
    var focusCy = sr.oy + sr.stageH * 0.5;

    if (vellumMode) {
      /* Daylight Vellum cotton-rag proof sheet mounted inside vernier bezel */
      bctx.fillStyle = "#245B70";
      bctx.fillRect(0, 0, width, height);

      var ragGrad = bctx.createRadialGradient(
        focusCx,
        focusCy,
        36,
        focusCx,
        focusCy,
        Math.max(width, height) * 0.68
      );
      ragGrad.addColorStop(0, "#FAF7EE");
      ragGrad.addColorStop(0.62, "#F3EFE3");
      ragGrad.addColorStop(1, "#E5DEC9");
      bctx.fillStyle = ragGrad;
      bctx.fillRect(16, 16, width - 32, height - 32);

      applyPaperGrain(bctx, 16, 16, width - 32, height - 32, "vellum");
    } else {
      /* Nocturnal Mineral Teal & Deep Sapphire gallery ground */
      var bgGrad = bctx.createRadialGradient(
        focusCx,
        focusCy,
        36,
        focusCx,
        focusCy,
        Math.max(width, height) * 0.68
      );
      bgGrad.addColorStop(0, "#347C97");
      bgGrad.addColorStop(0.58, "#2E6E86");
      bgGrad.addColorStop(1, "#163E4F");
      bctx.fillStyle = bgGrad;
      bctx.fillRect(0, 0, width, height);

      applyPaperGrain(bctx, 0, 0, width, height, "mineral");
    }

    /* Subtle Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave lines */
    drawMineralWaveContours(
      bctx,
      width,
      height,
      0.7 + activeChapter * 0.88,
      (activeChapter - 2) * 16,
      vellumMode
    );

    /* Architectural coordinate hairlines */
    bctx.strokeStyle = vellumMode ? "rgba(21, 72, 90, 0.085)" : "rgba(236, 232, 220, 0.075)";
    bctx.lineWidth = 1;
    for (var gx = 64; gx < width - 16; gx += 96) {
      bctx.beginPath();
      bctx.moveTo(gx, 16);
      bctx.lineTo(gx, height - 16);
      bctx.stroke();
    }
    for (var gy = 64; gy < height - 16; gy += 96) {
      bctx.beginPath();
      bctx.moveTo(16, gy);
      bctx.lineTo(width - 16, gy);
      bctx.stroke();
    }

    drawCopperplatePlateMark(bctx, sr, ch, vellumMode);

    /* Rotated halftone screen matching chapter angleDeg & pitch */
    var pitch = ch.pitch;
    var rad = (ch.angleDeg * Math.PI) / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);
    var halfDiag = Math.hypot(width, height) * 0.56;
    var maxR = pitch * 0.455;

    for (var v = -halfDiag; v <= halfDiag; v += pitch) {
      for (var u = -halfDiag; u <= halfDiag; u += pitch) {
        var x = focusCx + u * cosA - v * sinA;
        var y = focusCy + u * sinA + v * cosA;
        if (x < 20 || x > width - 20 || y < 20 || y > height - 20) continue;

        var inPlate =
          x >= sr.ox + 6 &&
          x <= sr.ox + sr.stageW - 6 &&
          y >= sr.oy + 6 &&
          y <= sr.oy + sr.stageH - 6;
        var lum = 0.09;
        if (inPlate) {
          lum = getLuminanceAt(ch.plateKey, (x - sr.ox) / sr.stageW, (y - sr.oy) / sr.stageH);
        }

        if (vellumMode) {
          if (lum > 0.17) {
            var rIntaglio = Math.max(1.0, lum * maxR);
            if (activeChapter === 1 && lum > 0.78) {
              bctx.fillStyle = "#1D4E6B";
            } else if (activeChapter === 2 && lum > 0.80) {
              bctx.fillStyle = "#0D1014";
            } else {
              bctx.fillStyle = lum > 0.68 ? "#0D1014" : "#15485A";
            }
            bctx.beginPath();
            bctx.arc(x, y, rIntaglio, 0, Math.PI * 2);
            bctx.fill();
          } else {
            var rReg = Math.max(0.75, (0.24 - lum) * maxR * 0.52);
            bctx.fillStyle = "rgba(21, 72, 90, 0.16)";
            bctx.beginPath();
            bctx.arc(x, y, rReg, 0, Math.PI * 2);
            bctx.fill();
          }
        } else {
          if (lum > 0.17) {
            var rBone = Math.max(1.0, lum * maxR);
            if (activeChapter === 1 && lum > 0.82) {
              bctx.fillStyle = "#D8F3FC";
            } else if (activeChapter === 2 && lum > 0.84) {
              bctx.fillStyle = "#F7E6C4";
            } else {
              bctx.fillStyle = lum > 0.76 ? "#FAF7EE" : "rgba(236, 232, 220, 0.93)";
            }
            bctx.beginPath();
            bctx.arc(x, y, rBone, 0, Math.PI * 2);
            bctx.fill();
          } else {
            var rInk = Math.max(0.85, (0.25 - lum) * maxR * 0.78);
            bctx.fillStyle = "rgba(9, 11, 14, 0.44)";
            bctx.beginPath();
            bctx.arc(x, y, rInk, 0, Math.PI * 2);
            bctx.fill();
          }
        }
      }
    }

    /* Chapter 04 Dual-Axis Harmonic Moire secondary +30-degree rosette sub-lattice */
    if (ch.dualAxis) {
      var rad2 = ((ch.angleDeg + 30) * Math.PI) / 180;
      var cosB = Math.cos(rad2);
      var sinB = Math.sin(rad2);
      var subHalfW = Math.hypot(sr.stageW, sr.stageH) * 0.54;
      bctx.fillStyle = vellumMode
        ? "rgba(29, 78, 107, 0.28)"
        : "rgba(114, 199, 227, 0.30)";
      for (var sv = -subHalfW; sv <= subHalfW; sv += pitch) {
        for (var su = -subHalfW; su <= subHalfW; su += pitch) {
          var sx = focusCx + su * cosB - sv * sinB;
          var sy = focusCy + su * sinB + sv * cosB;
          if (
            sx < sr.ox + 8 ||
            sx > sr.ox + sr.stageW - 8 ||
            sy < sr.oy + 8 ||
            sy > sr.oy + sr.stageH - 8
          ) {
            continue;
          }
          var sLum = getLuminanceAt(
            ch.plateKey,
            (sx - sr.ox) / sr.stageW,
            (sy - sr.oy) / sr.stageH
          );
          if (sLum > 0.24) {
            bctx.beginPath();
            bctx.arc(sx, sy, Math.max(0.85, sLum * maxR * 0.54), 0, Math.PI * 2);
            bctx.fill();
          }
        }
      }
    }

    drawStaticVernierRails(bctx, vellumMode);
    backdropDirty = false;
  }

  function drawDynamicVernierPointers(vellumMode) {
    ctx.save();
    ctx.strokeStyle = vellumMode ? "#8F1845" : "#F0BC5E";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(loupeX, 0);
    ctx.lineTo(loupeX, 16);
    ctx.moveTo(loupeX, height - 16);
    ctx.lineTo(loupeX, height);
    ctx.moveTo(0, loupeY);
    ctx.lineTo(16, loupeY);
    ctx.moveTo(width - 16, loupeY);
    ctx.lineTo(width, loupeY);
    ctx.stroke();
    ctx.restore();
  }

  function drawChapterLoupeEngraving(ch, R) {
    var hatchStep = currentMag > 2.85 ? 3.4 : 4.5;
    var radAngle = (ch.angleDeg * Math.PI) / 180;

    ctx.save();
    ctx.translate(loupeX, loupeY);
    ctx.rotate(radAngle);

    /* Primary burin engraving lines */
    ctx.strokeStyle = "rgba(240, 188, 94, 0.22)";
    ctx.lineWidth = 0.8;
    for (var hl = -R; hl <= R; hl += hatchStep) {
      ctx.beginPath();
      ctx.moveTo(-R, hl);
      ctx.lineTo(R, hl);
      ctx.stroke();
    }

    /* Chapter-specific optical cross-hatching & reticle harmonics */
    if (activeChapter === 0) {
      /* Ch 01: Radial petal burin contour rings */
      ctx.strokeStyle = "rgba(236, 232, 220, 0.16)";
      for (var cr = 22; cr < R; cr += 22) {
        ctx.beginPath();
        ctx.arc(0, 0, cr, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (activeChapter === 1) {
      /* Ch 02: 470-940nm tri-band refractive caustic rays */
      var rayColors = [
        "rgba(114, 199, 227, 0.30)",
        "rgba(240, 188, 94, 0.26)",
        "rgba(242, 132, 174, 0.24)"
      ];
      for (var rc = 0; rc < 3; rc += 1) {
        ctx.strokeStyle = rayColors[rc];
        ctx.lineWidth = 1.05;
        var spread = (rc - 1) * 14;
        ctx.beginPath();
        ctx.moveTo(-R, spread - 18);
        ctx.lineTo(R, spread + 18);
        ctx.stroke();
      }
    } else if (activeChapter === 2) {
      /* Ch 03: Diamond copperplate cross-hatching & rib intersections */
      ctx.rotate(Math.PI / 3);
      ctx.strokeStyle = "rgba(114, 199, 227, 0.20)";
      for (var dl = -R; dl <= R; dl += hatchStep * 1.5) {
        ctx.beginPath();
        ctx.moveTo(-R, dl);
        ctx.lineTo(R, dl);
        ctx.stroke();
      }
    } else if (activeChapter === 3) {
      /* Ch 04: Dual-axis +30 deg harmonic rosette & phase-lock arcs */
      ctx.rotate(Math.PI / 6);
      ctx.strokeStyle = "rgba(114, 199, 227, 0.22)";
      for (var ml = -R; ml <= R; ml += hatchStep * 1.6) {
        ctx.beginPath();
        ctx.moveTo(-R, ml);
        ctx.lineTo(R, ml);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(240, 188, 94, 0.34)";
      ctx.beginPath();
      ctx.arc(-14, 0, 28, 0, Math.PI * 2);
      ctx.arc(14, 0, 28, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      /* Ch 05: Fine focal-plane convergence rings */
      ctx.strokeStyle = "rgba(114, 199, 227, 0.18)";
      for (var vl = -R; vl <= R; vl += hatchStep * 2) {
        ctx.beginPath();
        ctx.moveTo(vl, -R);
        ctx.lineTo(vl, R);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(240, 188, 94, 0.34)";
      ctx.beginPath();
      ctx.arc(0, 0, R * 0.32, 0, Math.PI * 2);
      ctx.arc(0, 0, R * 0.58, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function renderLensScene() {
    var currentTheme = isVellumTheme() ? "vellum" : "nocturnal";
    if (currentTheme !== lastRenderedTheme) {
      backdropDirty = true;
    }
    if (backdropDirty) {
      rebuildBackdrop();
    }
    if (backdropCtx) {
      ctx.drawImage(backdropCanvas, 0, 0, width, height);
    }

    var vellumMode = currentTheme === "vellum";
    drawDynamicVernierPointers(vellumMode);

    var ch = CHAPTERS[activeChapter];
    var sr = computeStageRect();
    var R = loupeRadius;

    /* ======================================================================
       LIVE CIRCULAR OPTICAL DOUBLET MAGNIFIER LOUPE (220PX DEFAULT)
       - Spring-interpolated cursor inertia (velX, velY) & rack-focus zoom
       - #72C7E3 inner chromatic aberration rim & darkfield optical chamber
       - #F0BC5E outer brass vernier ring with 72 degree graduations
       ====================================================================== */

    /* Soft physical barrel contact shadow over halftone sheet */
    var shadowGrad = ctx.createRadialGradient(
      loupeX + 3,
      loupeY + 8,
      R - 4,
      loupeX + 4,
      loupeY + 10,
      R + 26
    );
    if (vellumMode) {
      shadowGrad.addColorStop(0, "rgba(13, 16, 20, 0.36)");
      shadowGrad.addColorStop(0.55, "rgba(13, 16, 20, 0.16)");
      shadowGrad.addColorStop(1, "rgba(13, 16, 20, 0)");
    } else {
      shadowGrad.addColorStop(0, "rgba(5, 8, 11, 0.52)");
      shadowGrad.addColorStop(0.55, "rgba(5, 8, 11, 0.24)");
      shadowGrad.addColorStop(1, "rgba(5, 8, 11, 0)");
    }
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(loupeX + 4, loupeY + 9, R + 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R, 0, Math.PI * 2);
    ctx.clip();

    /* Darkfield copperplate obsidian optical chamber */
    ctx.fillStyle = "#090D12";
    ctx.fillRect(loupeX - R, loupeY - R, R * 2, R * 2);

    var rawImg = rawImages[ch.plateKey];
    if (rawImg) {
      var iw = rawImg.naturalWidth || rawImg.width || 620;
      var ih = rawImg.naturalHeight || rawImg.height || 460;
      var fitScale = Math.min(sr.stageW / iw, sr.stageH / ih);
      var drawW = iw * fitScale;
      var drawH = ih * fitScale;
      var drawX = sr.ox + (sr.stageW - drawW) * 0.5;
      var drawY = sr.oy + (sr.stageH - drawH) * 0.5;

      var magW = drawW * currentMag;
      var magH = drawH * currentMag;
      var magX = loupeX + (drawX - loupeX) * currentMag;
      var magY = loupeY + (drawY - loupeY) * currentMag;

      /* Subtle optical doublet lateral dispersion whisper before crisp plate */
      var abShift = currentMag > 2.8 ? 1.8 : 1.3;
      ctx.globalAlpha = 0.22;
      ctx.drawImage(rawImg, magX - abShift, magY - abShift * 0.6, magW, magH);
      ctx.globalAlpha = 1;
      ctx.drawImage(rawImg, magX, magY, magW, magH);
    } else {
      /* Procedural copperplate rosette fallback prior to image decode */
      var stageCx = sr.ox + sr.stageW * 0.5;
      var stageCy = sr.oy + sr.stageH * 0.5;
      ctx.strokeStyle = "rgba(236, 232, 220, 0.58)";
      ctx.lineWidth = 1.1;
      for (var pr = 12; pr < R * 1.4; pr += 8) {
        ctx.beginPath();
        ctx.arc(
          loupeX + (stageCx - loupeX) * (currentMag - 1),
          loupeY + (stageCy - loupeY) * (currentMag - 1),
          pr * (currentMag * 0.45),
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
    }

    applyPaperGrain(ctx, loupeX - R, loupeY - R, R * 2, R * 2, "chamber");
    drawChapterLoupeEngraving(ch, R);

    /* Convex crown/flint doublet glass dome reflection responding to spring velocity */
    var glintShiftX = Math.max(-14, Math.min(14, -velX * 0.45));
    var glintShiftY = Math.max(-14, Math.min(14, -velY * 0.45));
    var domeGrad = ctx.createRadialGradient(
      loupeX - R * 0.34 + glintShiftX,
      loupeY - R * 0.36 + glintShiftY,
      R * 0.06,
      loupeX,
      loupeY,
      R
    );
    domeGrad.addColorStop(0, "rgba(250, 247, 238, 0.14)");
    domeGrad.addColorStop(0.38, "rgba(250, 247, 238, 0.02)");
    domeGrad.addColorStop(0.84, "rgba(9, 13, 18, 0.06)");
    domeGrad.addColorStop(0.95, "rgba(114, 199, 227, 0.22)");
    domeGrad.addColorStop(1, "rgba(114, 199, 227, 0.42)");
    ctx.fillStyle = domeGrad;
    ctx.fillRect(loupeX - R, loupeY - R, R * 2, R * 2);

    /* Precision optical stadia crosshair */
    ctx.strokeStyle = "rgba(240, 188, 94, 0.82)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(loupeX - 22, loupeY);
    ctx.lineTo(loupeX - 5, loupeY);
    ctx.moveTo(loupeX + 5, loupeY);
    ctx.lineTo(loupeX + 22, loupeY);
    ctx.moveTo(loupeX, loupeY - 22);
    ctx.lineTo(loupeX, loupeY - 5);
    ctx.moveTo(loupeX, loupeY + 5);
    ctx.lineTo(loupeX, loupeY + 22);
    ctx.stroke();

    ctx.strokeStyle = "rgba(114, 199, 227, 0.54)";
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, 13, 0, Math.PI * 2);
    ctx.stroke();

    /* High-contrast in-lens telemetry plaque (> 14:1 AAA) */
    var plaqueW = Math.min(148, Math.round(R * 1.35));
    var plaqueY = loupeY + Math.round(R * 0.51);
    ctx.fillStyle = "rgba(9, 11, 14, 0.94)";
    ctx.fillRect(loupeX - plaqueW * 0.5, plaqueY, plaqueW, 22);
    ctx.strokeStyle = "rgba(114, 199, 227, 0.38)";
    ctx.lineWidth = 1;
    ctx.strokeRect(loupeX - plaqueW * 0.5, plaqueY, plaqueW, 22);
    ctx.fillStyle = "#ECE8DC";
    ctx.font = "600 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      "CH" + ch.code + " \u00b7 " + magnification.toFixed(1) + "X \u00b7 " + pad4(loupeX) + "," + pad4(loupeY),
      loupeX,
      plaqueY + 14.5
    );
    ctx.textAlign = "start";
    ctx.restore();

    /* ======================================================================
       ACHROMATIC DOUBLET BEZEL:
       - Subtle #72C7E3 inner chromatic aberration rim
       - Machined #090B0E obsidian barrel
       - #F0BC5E / #D99B26 outer brass vernier ring & 72 degree ticks
       ====================================================================== */
    ctx.save();

    ctx.strokeStyle = "#090B0E";
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(242, 132, 174, 0.28)";
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R - 3.6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#72C7E3";
    ctx.lineWidth = 1.85;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R - 1.6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(236, 232, 220, 0.82)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 0.4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = vellumMode ? "#D99B26" : "#F0BC5E";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 5.2, 0, Math.PI * 2);
    ctx.stroke();

    for (var t = 0; t < 72; t += 1) {
      var ta = (t / 72) * Math.PI * 2;
      var isMajor = t % 6 === 0;
      var isMid = t % 2 === 0;
      var innerR = isMajor ? R - 9.5 : isMid ? R - 6.0 : R - 3.8;
      ctx.strokeStyle = isMajor ? "#F0BC5E" : "rgba(240, 188, 94, 0.68)";
      ctx.lineWidth = isMajor ? 1.35 : 0.9;
      ctx.beginPath();
      ctx.moveTo(loupeX + Math.cos(ta) * innerR, loupeY + Math.sin(ta) * innerR);
      ctx.lineTo(loupeX + Math.cos(ta) * (R - 0.6), loupeY + Math.sin(ta) * (R - 0.6));
      ctx.stroke();
    }

    ctx.restore();
  }

  var programmaticScrollUntil = 0;

  function jumpToChapter(idx) {
    var clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    programmaticScrollUntil = Date.now() + 900;
    setChapter(clamped);

    var card = document.querySelector('[data-chapter-anchor="' + clamped + '"]');
    var useCardScroll = Boolean(
      card &&
        hudSafe.isDesktopRail &&
        (!chaptersRailEl || !chaptersRailEl.hidden) &&
        typeof card.scrollIntoView === "function"
    );

    if (useCardScroll) {
      card.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center"
      });
    } else if (runway && typeof window.scrollTo === "function") {
      var rRect = runway.getBoundingClientRect();
      var scrollTopNow = window.pageYOffset || window.scrollY || 0;
      var runwayDocTop = scrollTopNow + rRect.top;
      var scrollable = Math.max(1, rRect.height - (window.innerHeight || 760));
      var targetY =
        clamped === 0
          ? Math.max(0, Math.round(runwayDocTop - 56))
          : Math.round(runwayDocTop + ((clamped + 0.5) / CHAPTERS.length) * scrollable);
      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    }
  }

  /* Pointer, Touch Drag & Click Interactions */
  var downClientX = 0;
  var downClientY = 0;
  var movedDuringPress = false;

  function updateTargetFromPointer(e) {
    var rect = canvas.getBoundingClientRect();
    targetLoupeX = Math.max(20, Math.min(width - 20, e.clientX - rect.left));
    targetLoupeY = Math.max(20, Math.min(height - 20, e.clientY - rect.top));
    hasUserMovedPointer = true;
    needsRedraw = true;
    syncLifecycle();
  }

  canvas.addEventListener("pointerdown", function (e) {
    downClientX = e.clientX;
    downClientY = e.clientY;
    movedDuringPress = false;
    updateTargetFromPointer(e);
  });

  canvas.addEventListener("pointermove", function (e) {
    if (Math.hypot(e.clientX - downClientX, e.clientY - downClientY) > 10) {
      movedDuringPress = true;
    }
    updateTargetFromPointer(e);
  });

  canvas.addEventListener("click", function () {
    if (movedDuringPress) {
      movedDuringPress = false;
      return;
    }
    toggleMagnification();
  });

  if (zoomBtn) {
    zoomBtn.addEventListener("click", toggleMagnification);
  }

  for (var cb = 0; cb < chapterBtns.length; cb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-lens-chapter"));
        jumpToChapter(idx);
      });
    })(chapterBtns[cb]);
  }

  /* Keyboard shortcuts: 1..5 chapter jump, L / + (or =) toggle 2.2x and 3.5x magnification */
  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var target = e.target;
    if (target) {
      var tag = target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) {
        return;
      }
    }
    var key = e.key;
    if (key >= "1" && key <= "5") {
      e.preventDefault();
      jumpToChapter(Number(key) - 1);
    } else if (key === "l" || key === "L" || key === "+" || key === "=") {
      e.preventDefault();
      toggleMagnification();
    } else if (key === "ArrowLeft") {
      e.preventDefault();
      jumpToChapter((activeChapter - 1 + CHAPTERS.length) % CHAPTERS.length);
    } else if (key === "ArrowRight") {
      e.preventDefault();
      jumpToChapter((activeChapter + 1) % CHAPTERS.length);
    }
  });

  window.addEventListener(
    "scroll",
    function () {
      if (!runway) return;
      if (typeof window.IntersectionObserver !== "function") {
        isCanvasInView = isElementInViewport(stickyStage);
        syncLifecycle();
      }
      if (Date.now() < programmaticScrollUntil) return;
      var rect = runway.getBoundingClientRect();
      var scrollable = Math.max(1, rect.height - (window.innerHeight || 760));
      var progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
      var idx = Math.floor(progress * CHAPTERS.length);
      setChapter(idx);
    },
    { passive: true }
  );

  /* Theme change synchronization (CustomEvent + body[data-theme] MutationObserver) */
  function handleThemeSync() {
    var nextTheme = isVellumTheme() ? "vellum" : "nocturnal";
    if (nextTheme !== lastRenderedTheme) {
      backdropDirty = true;
      needsRedraw = true;
      renderFrameSync();
      syncLifecycle();
    }
  }

  window.addEventListener("zoe-theme-change", handleThemeSync);

  if (typeof window.MutationObserver === "function" && document.body) {
    var themeObserver = new window.MutationObserver(handleThemeSync);
    themeObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });
  }

  /* ------------------------------------------------------------------------
     BOOT, SYNCHRONOUS FRAME 0, RESIZE & VISIBILITY / INTERSECTION GOVERNANCE
     ------------------------------------------------------------------------ */
  resizeCanvas();
  setChapter(0);
  /* Critical Non-Blank Canvas Rule: synchronous initial Frame 0 on boot */
  renderFrameSync();

  window.addEventListener("resize", function () {
    resizeCanvas();
    if (typeof window.IntersectionObserver !== "function") {
      isCanvasInView = isElementInViewport(stickyStage);
    }
    syncLifecycle();
  });

  if (typeof window.IntersectionObserver === "function" && stickyStage) {
    var stageObserver = new window.IntersectionObserver(
      function (entries) {
        for (var ei = 0; ei < entries.length; ei += 1) {
          if (entries[ei].target === stickyStage) {
            isCanvasInView = Boolean(entries[ei].isIntersecting);
          }
        }
        syncLifecycle();
      },
      { rootMargin: "64px 0px", threshold: 0.01 }
    );
    stageObserver.observe(stickyStage);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      isCanvasInView = isElementInViewport(stickyStage);
    }
    syncLifecycle();
  });

  syncLifecycle();
})();
