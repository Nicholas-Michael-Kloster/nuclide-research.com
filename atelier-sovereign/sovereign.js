/* ==========================================================================
   nuclide-research.com/atelier-sovereign/sovereign.js
   Exhibition No. 01 - The Sovereign (Cursor-Tear Chiaroscuro Canvas)
   4 Playable Reigns on Submerged Cobalt & Mineral Teal (#123446 / #2E6E86):
     - Reign I:   Articulated Alloy (Ti-6Al-4V Rib Splines & Stress Truss)
     - Reign II:  Co-Movement Study (Vesica Phase Lock, 2:3 Lissajous & Gate-04)
     - Reign III: Optical Prisms & Caustics (Dual-Face Snell Dispersion & Wavefronts)
     - Reign IV:  Botanical Copperplate Lattice (8-Petal Calyx & SHA-384 Merkle Tree)
   Features:
     - Deterministic Atelier paper-grain texture (#2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A)
     - Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave contours
     - HUD-aware unoccluded #090C10 telemetry callout pills across 1440/1024/768/390/375px
     - Pointer capture (mouse glide/drag, touch, stylus/pen coalesced events)
     - IntersectionObserver + document.hidden RAF pause/resume with synchronous Frame 0
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var canvas = document.getElementById("sovereignCanvas");
  if (!canvas || typeof canvas.getContext !== "function") {
    return;
  }
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    prefersReducedMotion = false;
  }

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var stageSection =
    (typeof canvas.closest === "function" && canvas.closest(".at-sovereign-stage")) ||
    document.querySelector(".at-sovereign-stage") ||
    canvas;
  var hudTopEl = document.querySelector(".at-sovereign-hud-top");
  var hudCardEl = document.querySelector(".at-sovereign-card");
  var hudTabsEl = document.querySelector(".at-sovereign-hud-top .at-reign-bar");
  var hudBottomEl = document.querySelector(".at-sovereign-hud-bottom");

  var kickerEl = document.getElementById("sovereignKicker");
  var synopsisEl = document.getElementById("sovereignSynopsis");
  var progressEl = document.getElementById("sovereignTearProgress");
  var pctEl = document.getElementById("sovereignTearPct");
  var resetBtn = document.getElementById("sovereignResetBtn");
  var sweepBtn = document.getElementById("sovereignSweepBtn");
  var nextBtn = document.getElementById("sovereignNextBtn");
  var reignBtns = document.querySelectorAll("[data-reign]");

  var REIGNS = [
    {
      index: 0,
      numeral: "I",
      kicker: "Exhibition No. 01 \u00b7 Reign I of IV \u00b7 Articulated Alloy",
      plateKey: "corset",
      synopsis:
        "Drag or glide across the Cobalt veil to expose Ti-6Al-4V rib splines and finite-element stress trusses. Saffron-rimmed seams frame live vernier coordinates and Z3 proof witnesses.",
      topLine1: "VERNIER // RIB-02 X+184.2MM Y-042.8MM",
      topLine1Compact: "VERNIER // RIB-02 X+184.2",
      topLine2: "Z3_WITNESS // 0x9F4A:7C12:E804:3B19",
      topLine2Compact: "Z3_WITNESS // 0x9F4A:7C12",
      botLine1: "TI-6AL-4V // RIB-TRUSS // PARITY < 1E-12",
      botLine1Compact: "TI-6AL-4V // PARITY < 1E-12",
      botLine2: "FEM_NODE 0x004F:A8C1 // DET_PARITY_OK",
      botLine2Compact: "FEM_NODE 0x004F // PARITY_OK",
      cobaltTop: "#102D3E",
      cobaltMid: "#2E6E86"
    },
    {
      index: 1,
      numeral: "II",
      kicker: "Exhibition No. 01 \u00b7 Reign II of IV \u00b7 Co-Movement Study",
      plateKey: "hands",
      synopsis:
        "Reign II pairs dual phase-lock hubs with a 2:3 Lissajous orbit and four-bar caliper linkage. Tear the plate to inspect Gate-04 human sign-off teeth and advisory interlocks.",
      topLine1: "PHASE_LOCK // LISSAJOUS 2:3 // 0.002RAD",
      topLine1Compact: "PHASE_LOCK // LISSAJOUS 2:3",
      topLine2: "Z3_WITNESS // 0x4D82:A1F0:63C9:0E7B",
      topLine2Compact: "Z3_WITNESS // 0x4D82:A1F0",
      botLine1: "GATE-04 // HUMAN-SIGN-OFF // ADVISORY_ONLY",
      botLine1Compact: "GATE-04 // ADVISORY_ONLY=TRUE",
      botLine2: "ESCAPEMENT 0x02B7:D41E // INTERLOCK_OK",
      botLine2Compact: "INTERLOCK 0x02B7 // LOCKED_OK",
      cobaltTop: "#13293D",
      cobaltMid: "#27627A"
    },
    {
      index: 2,
      numeral: "III",
      kicker: "Exhibition No. 01 \u00b7 Reign III of IV \u00b7 Optical Prisms & Caustics",
      plateKey: "prisms",
      synopsis:
        "Reign III refracts a collimated beam through an equilateral prism into six 470-940nm spectral bands. Peel back the mineral surface to trace Snell normals and Huygens wavefronts.",
      topLine1: "DISPERSION // 470-940NM // N_D 1.6204",
      topLine1Compact: "DISPERSION // 470-940NM N1.62",
      topLine2: "Z3_WITNESS // 0x7E21:C509:1A8F:D462",
      topLine2Compact: "Z3_WITNESS // 0x7E21:C509",
      botLine1: "OPTICS // SNELL-PRISM // CAUSTIC-FAN",
      botLine1Compact: "OPTICS // SNELL-CAUSTIC-FAN",
      botLine2: "WAVEFRONT 0x07C3:E912 // PATH_PARITY_OK",
      botLine2Compact: "WAVEFRONT 0x07C3 // PATH_OK",
      cobaltTop: "#0F3142",
      cobaltMid: "#2E6E86"
    },
    {
      index: 3,
      numeral: "IV",
      kicker: "Exhibition No. 01 \u00b7 Reign IV of IV \u00b7 Botanical Copperplate Lattice",
      plateKey: "copperCorset",
      synopsis:
        "Reign IV intertwines an eight-petal copperplate calyx with a curvilinear SHA-384 binary Merkle tree. Tear the engraving to verify proof leaves from root crown to base.",
      topLine1: "MERKLE_ROOT // DEPTH 05 // 16 LEAVES",
      topLine1Compact: "MERKLE_ROOT // 08 PROOF LEAVES",
      topLine2: "Z3_WITNESS // 0xB308:5E74:92DA:F1C6",
      topLine2Compact: "Z3_WITNESS // 0xB308:5E74",
      botLine1: "SHA-384 // CALYX-TREE // 0-CLOUD-CALLS",
      botLine1Compact: "SHA-384 // 0.00-CLOUD-CALLS",
      botLine2: "LEAF_HASH 0x8A1D:4F20 // MERKLE_PARITY_OK",
      botLine2Compact: "LEAF_HASH 0x8A1D // MERKLE_OK",
      cobaltTop: "#152D3B",
      cobaltMid: "#2B6980"
    }
  ];

  /* ------------------------------------------------------------------------
     DETERMINISTIC ATELIER PAPER-GRAIN & MINERAL BEZIER WAVE CONTOURS
     Pigments: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A + #72C7E3 / #1D4E6B
     ------------------------------------------------------------------------ */
  var grainTileCache = {
    noir: null,
    mineral: null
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
          if (mode === "noir") {
            if (pick === 0) {
              rgb = pigments[1];
              alpha = 16;
            } else if (pick === 1 || pick === 2) {
              rgb = pigments[0];
              alpha = 18;
            } else if (pick === 3) {
              rgb = pigments[3];
              alpha = 12;
            } else if (pick === 4) {
              rgb = pigments[2];
              alpha = 11;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 20;
            }
          } else {
            if (pick === 0 || pick === 1) {
              rgb = pigments[1];
              alpha = 18;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 15;
            } else if (pick === 3) {
              rgb = pigments[2];
              alpha = 13;
            } else if ((pick & 3) === 0) {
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

  function applyPaperGrain(c, w, h, mode) {
    if (!c || typeof c.createPattern !== "function") return;
    var tile = buildGrainTile(mode);
    if (!tile) return;
    try {
      var pat = c.createPattern(tile, "repeat");
      if (pat) {
        c.fillStyle = pat;
        c.fillRect(0, 0, w, h);
      }
    } catch (_err) {
      /* Ignore pattern constraints in minimal mocks */
    }
  }

  function drawMineralWaveContours(c, w, h, phase, ox, oy, opacityScale) {
    if (!c) return;
    var scaleA = typeof opacityScale === "number" ? opacityScale : 1;
    var count = 5;
    c.save();
    for (var wi = 0; wi < count; wi += 1) {
      var ratio = (wi + 1) / (count + 1);
      var baseY = h * (0.16 + ratio * 0.68) + oy * (0.16 + wi * 0.04);
      var amp = (13 + wi * 4.8) * (w >= 720 ? 1.14 : 0.78);
      var drift = Math.sin(phase * 0.65 + wi * 1.12) * amp;
      var counter = Math.cos(phase * 0.48 + wi * 0.86) * amp * 0.82;
      var isCyan = wi % 2 === 1;
      var alpha = (isCyan ? 0.14 : 0.24) * scaleA;
      /* Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) */
      c.strokeStyle = isCyan
        ? "rgba(114, 199, 227, " + alpha.toFixed(3) + ")"
        : "rgba(29, 78, 107, " + alpha.toFixed(3) + ")";
      c.lineWidth = isCyan ? 1.05 : 1.35;
      c.beginPath();
      c.moveTo(-12, baseY + drift * 0.45);
      c.bezierCurveTo(
        w * 0.28 + ox * 0.22,
        baseY - drift - 15,
        w * 0.68 - ox * 0.22,
        baseY + counter + 15,
        w + 12,
        baseY - counter * 0.4
      );
      c.stroke();
    }
    c.restore();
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

  var currentReign = 0;
  var width = 1280;
  var height = 760;
  var clock = 0;
  var rafId = null;
  var isCanvasInView = isElementInViewport(stageSection);

  /* Cached layout & HUD safe-zone metrics */
  var layout = {
    isDesktop: true,
    compact: false,
    cx: 768,
    cy: 395,
    rBase: 210,
    safeTop: 92,
    safeBot: 660,
    cardRight: 420,
    cardBottom: 196,
    topPill: { x: 800, y: 240, w: 256, h: 44 },
    botPill: { x: 560, y: 470, w: 288, h: 44 }
  };

  /* Offscreen buffers:
     - lowerBgCanvas: cached #07080A Obsidian CAD ground, grid, fiducials & noir grain
     - upperLayerCanvas: panoramic feathered chiaroscuro sculpture veil + mineral grain & waves
     - maskCanvas: accumulates jagged torn-ribbon polygons
     - goldMaskCanvas / boneMaskCanvas / rimCanvas: double-layered deckle edge rim
     - veilCanvas: upperLayer punched cleanly by maskCanvas */
  var lowerBgCanvas = document.createElement("canvas");
  var lowerBgCtx = lowerBgCanvas.getContext("2d");
  var upperLayerCanvas = document.createElement("canvas");
  var upperCtx = upperLayerCanvas.getContext("2d");
  var plateFeatherCanvas = document.createElement("canvas");
  var plateFeatherCtx = plateFeatherCanvas.getContext("2d");

  var MASK_W = 420;
  var MASK_H = 250;
  var maskCanvas = document.createElement("canvas");
  maskCanvas.width = MASK_W;
  maskCanvas.height = MASK_H;
  var maskCtx = maskCanvas.getContext("2d");

  var goldMaskCanvas = document.createElement("canvas");
  goldMaskCanvas.width = MASK_W;
  goldMaskCanvas.height = MASK_H;
  var goldMaskCtx = goldMaskCanvas.getContext("2d");

  var boneMaskCanvas = document.createElement("canvas");
  boneMaskCanvas.width = MASK_W;
  boneMaskCanvas.height = MASK_H;
  var boneMaskCtx = boneMaskCanvas.getContext("2d");

  var veilCanvas = document.createElement("canvas");
  var veilCtx = veilCanvas.getContext("2d");
  var rimCanvas = document.createElement("canvas");
  var rimCtx = rimCanvas.getContext("2d");

  var needsLowerBgRebuild = true;
  var needsUpperRebuild = true;
  var veilDirty = true;

  var lastPt = null;
  var isPointerDown = false;
  var activePointerId = null;
  var frameCounter = 0;

  var loadedImages = Object.create(null);
  if (vault && vault.plates && typeof window.Image === "function") {
    for (var i = 0; i < REIGNS.length; i += 1) {
      (function (key) {
        var uri = vault.plates[key];
        if (!uri) return;
        var im = new window.Image();
        im.onload = function () {
          loadedImages[key] = im;
          needsUpperRebuild = true;
          veilDirty = true;
          drawFrameNow();
        };
        im.src = uri;
      })(REIGNS[i].plateKey);
    }
  }

  function measurePillBox(line1, line2, font, pillH, padX) {
    ctx.save();
    ctx.font = font;
    var w1 = ctx.measureText(line1).width;
    var w2 = ctx.measureText(line2).width;
    ctx.restore();
    var textW = Math.max(w1, w2);
    return {
      w: Math.min(width - 24, Math.max(168, Math.ceil(textW + padX * 2 + 4))),
      h: pillH
    };
  }

  function computeLayoutMetrics() {
    var cRect = canvas.getBoundingClientRect();
    var isDesktop = width >= 960;
    var compact = width < 640;

    var safeTop = isDesktop ? 88 : compact ? 226 : 216;
    var safeBot = height - (isDesktop ? 86 : compact ? 156 : 94);
    var cardRight = isDesktop ? 426 : 24;
    var cardBottom = 200;

    if (cRect && cRect.height > 0) {
      if (isDesktop) {
        if (hudTabsEl && typeof hudTabsEl.getBoundingClientRect === "function") {
          var tRect = hudTabsEl.getBoundingClientRect();
          if (tRect.height > 0) {
            safeTop = Math.max(82, Math.ceil(tRect.bottom - cRect.top) + 14);
          }
        }
        if (hudCardEl && typeof hudCardEl.getBoundingClientRect === "function") {
          var cardR = hudCardEl.getBoundingClientRect();
          if (cardR.width > 0) {
            cardRight = Math.ceil(cardR.right - cRect.left) + 16;
            cardBottom = Math.ceil(cardR.bottom - cRect.top) + 14;
          }
        }
      } else if (hudTopEl && typeof hudTopEl.getBoundingClientRect === "function") {
        var topR = hudTopEl.getBoundingClientRect();
        if (topR.height > 0) {
          safeTop = Math.max(84, Math.ceil(topR.bottom - cRect.top) + (compact ? 8 : 12));
        }
      }

      if (hudBottomEl && typeof hudBottomEl.getBoundingClientRect === "function") {
        var botR = hudBottomEl.getBoundingClientRect();
        if (botR.height > 0 && botR.top > cRect.top + 140) {
          safeBot = Math.min(height - 64, Math.floor(botR.top - cRect.top) - (compact ? 8 : 12));
        }
      }
    }

    if (safeBot - safeTop < 96) {
      var midFallback = Math.round((safeTop + safeBot) * 0.5);
      safeTop = Math.max(72, midFallback - 48);
      safeBot = Math.min(height - 64, midFallback + 48);
    }

    var availH = Math.max(96, safeBot - safeTop);
    var cx = isDesktop
      ? Math.round(Math.max(cardRight + 150, width * 0.60))
      : Math.round(width * 0.50);
    cx = Math.min(Math.round(width * 0.68), cx);

    var cy = isDesktop
      ? Math.round(Math.max(safeTop + availH * 0.46, Math.min(safeBot - availH * 0.44, height * 0.51)))
      : Math.round((safeTop + safeBot) * 0.5);

    var rBase = isDesktop
      ? Math.min(width * 0.25, availH * 0.37, 224)
      : Math.max(58, Math.min(width * 0.28, availH * 0.36));

    var reign = REIGNS[currentReign];
    var merkleLevels = width < 520 ? 4 : 5;
    var topL1 = compact ? reign.topLine1Compact : reign.topLine1;
    if (currentReign === 3 && !compact && merkleLevels === 4) {
      topL1 = "MERKLE_ROOT // DEPTH 04 // 08 LEAVES";
    } else if (currentReign === 3 && compact && merkleLevels === 5) {
      topL1 = "MERKLE_ROOT // 16 PROOF LEAVES";
    }
    var topL2 = compact ? reign.topLine2Compact : reign.topLine2;
    var botL1 = compact ? reign.botLine1Compact : reign.botLine1;
    var botL2 = compact ? reign.botLine2Compact : reign.botLine2;

    var pillFont = compact ? "600 8.6px monospace" : "600 10.5px monospace";
    var pillH = compact ? 34 : 44;
    var padX = compact ? 9 : 12;

    var topSize = measurePillBox(topL1, topL2, pillFont, pillH, padX);
    var botSize = measurePillBox(botL1, botL2, pillFont, pillH, padX);

    var topX;
    var topY;
    var botX;
    var botY;

    if (isDesktop) {
      topX = Math.round(
        Math.min(width - topSize.w - 28, Math.max(cardRight, cx + rBase * 0.14))
      );
      topY = Math.round(Math.max(safeTop, cy - rBase * 0.72));
      if (topX < cardRight && topY < cardBottom) {
        topY = cardBottom;
      }

      botY = Math.round(Math.min(safeBot - botSize.h, cy + rBase * 0.44));
      var minBotX = botY < cardBottom ? cardRight : 28;
      botX = Math.round(
        Math.max(minBotX, Math.min(width - botSize.w - 28, cx - rBase * 0.92))
      );
    } else {
      var sideMargin = compact ? 14 : 24;
      topX = compact
        ? Math.round(Math.max(sideMargin, width - topSize.w - sideMargin))
        : Math.round(
            Math.min(
              width - topSize.w - sideMargin,
              Math.max(sideMargin, cx + rBase * 0.96 - topSize.w)
            )
          );
      topY = Math.round(Math.max(safeTop, cy - rBase * 0.98));

      botX = compact
        ? sideMargin
        : Math.round(
            Math.max(
              sideMargin,
              Math.min(width - botSize.w - sideMargin, cx - rBase * 0.96)
            )
          );
      botY = Math.round(Math.min(safeBot - botSize.h, cy + rBase * 0.52));
    }

    if (botY < topY + topSize.h + 18) {
      topY = safeTop;
      botY = Math.max(topY + topSize.h + 12, safeBot - botSize.h);
    }

    layout.isDesktop = isDesktop;
    layout.compact = compact;
    layout.cx = cx;
    layout.cy = cy;
    layout.rBase = rBase;
    layout.safeTop = safeTop;
    layout.safeBot = safeBot;
    layout.cardRight = cardRight;
    layout.cardBottom = cardBottom;
    layout.merkleLevels = merkleLevels;
    layout.pillFont = pillFont;
    layout.topPill = {
      x: topX,
      y: topY,
      w: topSize.w,
      h: topSize.h,
      line1: topL1,
      line2: topL2
    };
    layout.botPill = {
      x: botX,
      y: botY,
      w: botSize.w,
      h: botSize.h,
      line1: botL1,
      line2: botL2
    };
  }

  function resizeStage() {
    var rect = canvas.getBoundingClientRect();
    var cssW = rect && rect.width ? rect.width : canvas.width || 1280;
    var cssH = rect && rect.height ? rect.height : canvas.height || 760;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(cssW));
    height = Math.max(460, Math.round(cssH));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    lowerBgCanvas.width = width;
    lowerBgCanvas.height = height;
    upperLayerCanvas.width = width;
    upperLayerCanvas.height = height;
    veilCanvas.width = width;
    veilCanvas.height = height;
    rimCanvas.width = width;
    rimCanvas.height = height;

    computeLayoutMetrics();
    needsLowerBgRebuild = true;
    needsUpperRebuild = true;
    veilDirty = true;
  }

  function buildLowerObsidianGround() {
    if (!lowerBgCtx) return;
    var cx = layout.cx;
    var cy = layout.cy;
    var rBase = layout.rBase;

    /* Deep Noir / Obsidian Ink (#07080A -> #0A1017) CAD ground */
    var bgGrad = lowerBgCtx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#07080A");
    bgGrad.addColorStop(0.55, "#090D13");
    bgGrad.addColorStop(1, "#07080A");
    lowerBgCtx.fillStyle = bgGrad;
    lowerBgCtx.fillRect(0, 0, width, height);

    /* Radial Mineral Teal & Deep Sapphire CAD workbench back-illumination */
    var cadGlow = lowerBgCtx.createRadialGradient(cx, cy, 12, cx, cy, rBase * 1.55);
    cadGlow.addColorStop(0, "rgba(46, 110, 134, 0.16)");
    cadGlow.addColorStop(0.54, "rgba(29, 78, 107, 0.08)");
    cadGlow.addColorStop(1, "rgba(7, 8, 10, 0)");
    lowerBgCtx.fillStyle = cadGlow;
    lowerBgCtx.fillRect(0, 0, width, height);

    /* Minor 20px + Major 60px architectural CAD blueprint grid */
    lowerBgCtx.strokeStyle = "rgba(114, 199, 227, 0.042)";
    lowerBgCtx.lineWidth = 1;
    lowerBgCtx.beginPath();
    for (var mx = 0; mx < width; mx += 20) {
      lowerBgCtx.moveTo(mx, 0);
      lowerBgCtx.lineTo(mx, height);
    }
    for (var my = 0; my < height; my += 20) {
      lowerBgCtx.moveTo(0, my);
      lowerBgCtx.lineTo(width, my);
    }
    lowerBgCtx.stroke();

    lowerBgCtx.strokeStyle = "rgba(114, 199, 227, 0.115)";
    lowerBgCtx.beginPath();
    for (var gx = 0; gx < width; gx += 60) {
      lowerBgCtx.moveTo(gx, 0);
      lowerBgCtx.lineTo(gx, height);
    }
    for (var gy = 0; gy < height; gy += 60) {
      lowerBgCtx.moveTo(0, gy);
      lowerBgCtx.lineTo(width, gy);
    }
    lowerBgCtx.stroke();

    /* Subtle CAD registration fiducial crosses at 180px intervals */
    lowerBgCtx.strokeStyle = "rgba(240, 188, 94, 0.18)";
    lowerBgCtx.lineWidth = 1;
    lowerBgCtx.beginPath();
    for (var fx = 60; fx < width - 40; fx += 180) {
      for (var fy = 60; fy < height - 40; fy += 180) {
        lowerBgCtx.moveTo(fx - 4, fy);
        lowerBgCtx.lineTo(fx + 4, fy);
        lowerBgCtx.moveTo(fx, fy - 4);
        lowerBgCtx.lineTo(fx, fy + 4);
      }
    }
    lowerBgCtx.stroke();

    /* Deterministic Atelier noir paper-grain texture */
    applyPaperGrain(lowerBgCtx, width, height, "noir");
    needsLowerBgRebuild = false;
  }

  function buildUpperChiaroscuro() {
    if (!upperCtx) return;
    var reign = REIGNS[currentReign];
    var cx = layout.cx;
    var cy = layout.cy;

    /* Submerged Cobalt -> Mineral Teal panoramic ground */
    var g = upperCtx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, reign.cobaltTop);
    g.addColorStop(0.54, reign.cobaltMid);
    g.addColorStop(1, "#091A25");
    upperCtx.fillStyle = g;
    upperCtx.fillRect(0, 0, width, height);

    /* Subtle Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave lines */
    drawMineralWaveContours(
      upperCtx,
      width,
      height,
      0.85 + currentReign * 0.92,
      (currentReign - 1.5) * 18,
      0,
      1.15
    );

    /* Ambient raking chiaroscuro key-light behind panoramic focal zone */
    var spotR = Math.max(width, height) * 0.56;
    var spot = upperCtx.createRadialGradient(cx - 36, cy - 30, 24, cx, cy, spotR);
    spot.addColorStop(0, "rgba(236, 232, 220, 0.22)");
    spot.addColorStop(0.45, "rgba(46, 110, 134, 0.24)");
    spot.addColorStop(1, "rgba(7, 15, 22, 0.50)");
    upperCtx.fillStyle = spot;
    upperCtx.fillRect(0, 0, width, height);

    /* Panoramic chiaroscuro plate with smooth radial vignette blend */
    var img = loadedImages[reign.plateKey];
    if (img && plateFeatherCtx) {
      var iw = img.naturalWidth || img.width || 640;
      var ih = img.naturalHeight || img.height || 480;
      var scale = Math.max((width * 0.72) / iw, (height * 0.78) / ih);
      var dw = Math.max(64, Math.round(iw * scale));
      var dh = Math.max(64, Math.round(ih * scale));

      plateFeatherCanvas.width = dw;
      plateFeatherCanvas.height = dh;
      plateFeatherCtx.clearRect(0, 0, dw, dh);
      plateFeatherCtx.globalCompositeOperation = "source-over";
      plateFeatherCtx.drawImage(img, 0, 0, dw, dh);

      plateFeatherCtx.globalCompositeOperation = "hard-light";
      plateFeatherCtx.fillStyle = "rgba(46, 110, 134, 0.34)";
      plateFeatherCtx.fillRect(0, 0, dw, dh);

      plateFeatherCtx.globalCompositeOperation = "destination-in";
      plateFeatherCtx.save();
      plateFeatherCtx.translate(dw * 0.5, dh * 0.5);
      plateFeatherCtx.scale(1, dh / dw);
      var vigR = dw * 0.49;
      var vig = plateFeatherCtx.createRadialGradient(0, 0, vigR * 0.22, 0, 0, vigR);
      vig.addColorStop(0, "rgba(255, 255, 255, 0.94)");
      vig.addColorStop(0.56, "rgba(255, 255, 255, 0.78)");
      vig.addColorStop(0.82, "rgba(255, 255, 255, 0.28)");
      vig.addColorStop(1, "rgba(255, 255, 255, 0)");
      plateFeatherCtx.fillStyle = vig;
      plateFeatherCtx.beginPath();
      plateFeatherCtx.arc(0, 0, vigR, 0, Math.PI * 2);
      plateFeatherCtx.fill();
      plateFeatherCtx.restore();

      upperCtx.save();
      upperCtx.drawImage(plateFeatherCanvas, cx - dw * 0.5, cy - dh * 0.5);
      upperCtx.restore();
    } else {
      var pRad = Math.min(width, height) * 0.38;
      var rg = upperCtx.createRadialGradient(cx - 42, cy - 38, 16, cx, cy, pRad * 1.18);
      rg.addColorStop(0, "rgba(236, 232, 220, 0.62)");
      rg.addColorStop(0.46, "rgba(114, 199, 227, 0.32)");
      rg.addColorStop(0.78, "rgba(18, 52, 70, 0.38)");
      rg.addColorStop(1, "rgba(12, 33, 46, 0)");
      upperCtx.fillStyle = rg;
      upperCtx.fillRect(0, 0, width, height);

      for (var cr = 1; cr <= 5; cr += 1) {
        upperCtx.strokeStyle = "rgba(236, 232, 220," + (0.24 - cr * 0.03).toFixed(2) + ")";
        upperCtx.lineWidth = 1.4;
        upperCtx.beginPath();
        upperCtx.ellipse(
          cx,
          cy,
          pRad * (0.28 + cr * 0.14),
          pRad * (0.22 + cr * 0.12),
          -0.24,
          0,
          Math.PI * 2
        );
        upperCtx.stroke();
      }
    }

    /* Deterministic Atelier mineral paper-grain texture across chiaroscuro plate */
    applyPaperGrain(upperCtx, width, height, "mineral");

    /* Fine horizontal copperplate paper ruling across panoramic veil */
    upperCtx.strokeStyle = "rgba(236, 232, 220, 0.058)";
    upperCtx.lineWidth = 1;
    upperCtx.beginPath();
    for (var y = 20; y < height; y += 14) {
      upperCtx.moveTo(0, y);
      upperCtx.lineTo(width, y);
    }
    upperCtx.stroke();

    /* Delicate perimeter architectural vernier ticks */
    upperCtx.strokeStyle = "rgba(236, 232, 220, 0.22)";
    upperCtx.beginPath();
    for (var tx = 40; tx < width - 40; tx += 48) {
      upperCtx.moveTo(tx, height - 10);
      upperCtx.lineTo(tx, height - (tx % 144 === 0 ? 18 : 14));
    }
    upperCtx.stroke();

    if (width >= 960) {
      upperCtx.save();
      upperCtx.fillStyle = "rgba(236, 232, 220, 0.74)";
      upperCtx.font = "600 11px monospace";
      upperCtx.textAlign = "center";
      upperCtx.fillText(
        "DRAG OR GLIDE CURSOR TO TEAR CHIAROSCURO VEIL // KEYS 1-4 REIGN // R RESET // REIGN " +
          reign.numeral,
        cx,
        Math.min(height - 88, layout.safeBot - 6)
      );
      upperCtx.restore();
    }

    needsUpperRebuild = false;
    veilDirty = true;
  }

  function rebuildCompositeAndDeckle() {
    if (!veilCtx || !rimCtx || !maskCtx || !goldMaskCtx || !boneMaskCtx) return;

    /* 1. Punch torn mask out of upper chiaroscuro veil */
    veilCtx.clearRect(0, 0, width, height);
    veilCtx.globalCompositeOperation = "source-over";
    veilCtx.drawImage(upperLayerCanvas, 0, 0);
    veilCtx.globalCompositeOperation = "destination-out";
    veilCtx.drawImage(maskCanvas, 0, 0, width, height);
    veilCtx.globalCompositeOperation = "source-over";

    /* 2. Build tinted Saffron Gold & Archival Bone mask silhouettes */
    goldMaskCtx.clearRect(0, 0, MASK_W, MASK_H);
    goldMaskCtx.globalCompositeOperation = "source-over";
    goldMaskCtx.drawImage(maskCanvas, 0, 0);
    goldMaskCtx.globalCompositeOperation = "source-in";
    goldMaskCtx.fillStyle = "#F0BC5E";
    goldMaskCtx.fillRect(0, 0, MASK_W, MASK_H);

    boneMaskCtx.clearRect(0, 0, MASK_W, MASK_H);
    boneMaskCtx.globalCompositeOperation = "source-over";
    boneMaskCtx.drawImage(maskCanvas, 0, 0);
    boneMaskCtx.globalCompositeOperation = "source-in";
    boneMaskCtx.fillStyle = "#ECE8DC";
    boneMaskCtx.fillRect(0, 0, MASK_W, MASK_H);

    /* 3. Dilate gold outer glow + gold seam + inner bone paper deckle lip, then punch interior */
    rimCtx.clearRect(0, 0, width, height);
    rimCtx.globalCompositeOperation = "source-over";

    var dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [0.72, 0.72],
      [-0.72, 0.72],
      [0.72, -0.72],
      [-0.72, -0.72]
    ];

    rimCtx.globalAlpha = 0.25;
    for (var d0 = 0; d0 < dirs.length; d0 += 1) {
      rimCtx.drawImage(goldMaskCanvas, dirs[d0][0] * 6.4, dirs[d0][1] * 6.4, width, height);
    }

    rimCtx.globalAlpha = 0.94;
    for (var d1 = 0; d1 < dirs.length; d1 += 1) {
      rimCtx.drawImage(goldMaskCanvas, dirs[d1][0] * 3.3, dirs[d1][1] * 3.3, width, height);
    }

    rimCtx.globalAlpha = 0.98;
    for (var d2 = 0; d2 < dirs.length; d2 += 1) {
      rimCtx.drawImage(boneMaskCanvas, dirs[d2][0] * 1.55, dirs[d2][1] * 1.55, width, height);
    }

    rimCtx.globalAlpha = 1.0;
    rimCtx.globalCompositeOperation = "destination-out";
    rimCtx.drawImage(maskCanvas, 0, 0, width, height);
    rimCtx.globalCompositeOperation = "source-over";

    veilDirty = false;
  }

  function stampTear(nx, ny, radiusNorm) {
    if (!maskCtx) return;
    var mx = nx * MASK_W;
    var my = ny * MASK_H;
    var mr = radiusNorm * MASK_W;

    maskCtx.fillStyle = "#FFFFFF";
    maskCtx.beginPath();
    var spikes = 12;
    for (var s = 0; s < spikes; s += 1) {
      var ang = (s / spikes) * Math.PI * 2 + (nx * 13 + ny * 9);
      var jag = mr * (0.72 + ((s * 41 + Math.round(nx * 50)) % 11) * 0.044);
      var px = mx + Math.cos(ang) * jag;
      var py = my + Math.sin(ang) * (jag * 0.94);
      if (s === 0) {
        maskCtx.moveTo(px, py);
      } else {
        maskCtx.lineTo(px, py);
      }
    }
    maskCtx.closePath();
    maskCtx.fill();
    veilDirty = true;
  }

  function addTearSegment(x0, y0, x1, y1, radiusScale) {
    if (!width || !height) return;
    var scale = typeof radiusScale === "number" ? radiusScale : 1;
    var dx = x1 - x0;
    var dy = y1 - y0;
    var dist = Math.hypot(dx, dy);
    var steps = Math.max(1, Math.ceil(dist / 10));
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var px = x0 + dx * u;
      var py = y0 + dy * u;
      var speedBoost = Math.min(0.092, (0.044 + dist * 0.00045) * scale);
      stampTear(px / width, py / height, speedBoost);
    }
  }

  function clearTearWindowForPill(pill) {
    if (!pill || !width || !height) return;
    var padX = 18;
    var padY = 12;
    var xStart = Math.max(12, pill.x - padX);
    var xEnd = Math.min(width - 12, pill.x + pill.w + padX);
    var cyPill = pill.y + pill.h * 0.5;
    /* Compute normalized radius large enough in both X and Y so deckle spikes never clip pill corners */
    var minHalfH = pill.h * 0.5 + padY;
    var rFromH = (minHalfH / Math.max(1, height)) * (MASK_H / MASK_W) * 1.62;
    var rNorm = Math.max(0.056, Math.min(0.115, rFromH));
    var steps = Math.max(6, Math.ceil((xEnd - xStart) / 22));
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var px = xStart + (xEnd - xStart) * u;
      var waveY = cyPill + Math.sin(u * Math.PI) * -3;
      stampTear(px / width, waveY / height, rNorm);
    }
  }

  function updateTearPercentage() {
    if (!maskCtx) return;
    var data = maskCtx.getImageData(0, 0, MASK_W, MASK_H).data;
    var torn = 0;
    var sampled = 0;
    for (var i = 3; i < data.length; i += 16) {
      sampled += 1;
      if (data[i] > 120) {
        torn += 1;
      }
    }
    var pct = Math.min(100, Math.round((torn / Math.max(1, sampled)) * 100));
    if (progressEl) {
      progressEl.value = pct;
    }
    if (pctEl) {
      pctEl.textContent = pct + "%";
    }
  }

  function cubicPt(p0, p1, p2, p3, t) {
    var mt = 1 - t;
    return (
      mt * mt * mt * p0 +
      3 * mt * mt * t * p1 +
      3 * mt * t * t * p2 +
      t * t * t * p3
    );
  }

  function seedInitialSCurveTear() {
    computeLayoutMetrics();
    var cxN = layout.cx / Math.max(1, width);
    var cyN = layout.cy / Math.max(1, height);
    var xSpan = layout.isDesktop ? 0.25 : 0.34;
    var ySpan = Math.min(0.22, (layout.rBase * 1.05) / Math.max(1, height));

    var x0 = cxN - xSpan;
    var y0 = cyN + ySpan;
    var x1 = cxN - 0.06;
    var y1 = cyN - ySpan * 0.72;
    var x2 = cxN + 0.09;
    var y2 = cyN + ySpan * 0.74;
    var x3 = cxN + xSpan;
    var y3 = cyN - ySpan;

    var steps = 54;
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var nx = cubicPt(x0, x1, x2, x3, u);
      var ny = cubicPt(y0, y1, y2, y3, u);
      var envelope = Math.sin(u * Math.PI);
      var rNorm = 0.034 + envelope * 0.072 + 0.007 * Math.sin(u * 19);
      stampTear(nx, ny, rNorm);
    }

    /* Connect center S-curve smoothly into both telemetry callout windows so pills are 100% unoccluded */
    var topMidX = layout.topPill.x + layout.topPill.w * 0.35;
    var topMidY = layout.topPill.y + layout.topPill.h * 0.5;
    addTearSegment(layout.cx + layout.rBase * 0.08, layout.cy - layout.rBase * 0.16, topMidX, topMidY, 0.92);
    clearTearWindowForPill(layout.topPill);

    var botMidX = layout.botPill.x + layout.botPill.w * 0.62;
    var botMidY = layout.botPill.y + layout.botPill.h * 0.5;
    addTearSegment(layout.cx - layout.rBase * 0.10, layout.cy + layout.rBase * 0.12, botMidX, botMidY, 0.92);
    clearTearWindowForPill(layout.botPill);
  }

  function resetSurface(skipDraw) {
    if (maskCtx) {
      maskCtx.clearRect(0, 0, MASK_W, MASK_H);
    }
    lastPt = null;
    seedInitialSCurveTear();
    veilDirty = true;
    updateTearPercentage();
    if (!skipDraw) {
      drawFrameNow();
    }
  }

  function sweepRibbon() {
    var bandH = Math.max(120, layout.safeBot - layout.safeTop);
    var yBase = layout.safeTop + bandH * (0.28 + (currentReign % 3) * 0.22);
    addTearSegment(width * 0.16, yBase + 54, width * 0.52, yBase - 28, 1.08);
    addTearSegment(width * 0.52, yBase - 28, width * 0.88, yBase + 40, 1.08);
    updateTearPercentage();
    drawFrameNow();
  }

  function selectReign(idx, focusTab) {
    currentReign = ((idx % REIGNS.length) + REIGNS.length) % REIGNS.length;
    var r = REIGNS[currentReign];
    if (kickerEl) {
      kickerEl.textContent = r.kicker;
    }
    if (synopsisEl) {
      synopsisEl.textContent = r.synopsis;
    }
    for (var b = 0; b < reignBtns.length; b += 1) {
      var active = Number(reignBtns[b].getAttribute("data-reign")) === currentReign;
      reignBtns[b].classList.toggle("is-active", active);
      reignBtns[b].setAttribute("aria-selected", active ? "true" : "false");
      reignBtns[b].setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab && typeof reignBtns[b].focus === "function") {
        reignBtns[b].focus();
      }
    }
    computeLayoutMetrics();
    needsLowerBgRebuild = true;
    needsUpperRebuild = true;
    resetSurface(true);
    drawFrameNow();
  }

  function drawVertexPin(px, py, coreHex, haloRgba, radius) {
    ctx.fillStyle = haloRgba;
    ctx.beginPath();
    ctx.arc(px, py, radius * 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = coreHex;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.arc(px, py, radius * 1.48, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = coreHex;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function fillRoundedPill(x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawCalloutPill(opts) {
    var px = opts.pill.x;
    var py = opts.pill.y;
    var pw = opts.pill.w;
    var ph = opts.pill.h;
    var ax = opts.anchorX;
    var ay = opts.anchorY;

    /* Compute clean orthogonal/angled CAD leader attachment directly onto the pill frame */
    var attachX;
    var attachY;
    var elbowX;
    var elbowY;

    if (ax < px - 14) {
      attachX = px;
      attachY = py + ph * 0.5;
      elbowX = Math.min(px - 10, Math.max(ax + 10, (ax + px) * 0.54));
      elbowY = attachY;
    } else if (ax > px + pw + 14) {
      attachX = px + pw;
      attachY = py + ph * 0.5;
      elbowX = Math.max(px + pw + 10, Math.min(ax - 10, (ax + px + pw) * 0.46));
      elbowY = attachY;
    } else if (py >= ay) {
      attachY = py;
      attachX = Math.max(px + 18, Math.min(px + pw - 18, ax + (ax < layout.cx ? -16 : 16)));
      elbowX = attachX;
      elbowY = ay + (py - ay) * 0.52;
    } else {
      attachY = py + ph;
      attachX = Math.max(px + 18, Math.min(px + pw - 18, ax + (ax < layout.cx ? -16 : 16)));
      elbowX = attachX;
      elbowY = ay - (ay - (py + ph)) * 0.52;
    }

    ctx.strokeStyle = opts.leaderColor;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(attachX, attachY);
    ctx.stroke();

    drawVertexPin(ax, ay, opts.accentHex, opts.haloRgba, 2.3);

    /* Solid #090C10 Obsidian callout pill drawn AFTER CAD lines so text is 100% crisp & unoccluded */
    fillRoundedPill(px, py, pw, ph, 6);
    ctx.fillStyle = "#090C10";
    ctx.fill();
    ctx.strokeStyle = opts.borderRgba;
    ctx.lineWidth = 1.15;
    ctx.stroke();

    /* Terminal CAD junction dot on pill border */
    ctx.fillStyle = opts.accentHex;
    ctx.beginPath();
    ctx.arc(attachX, attachY, 2.0, 0, Math.PI * 2);
    ctx.fill();

    /* Left precision calibration accent bar */
    ctx.fillStyle = opts.accentHex;
    ctx.fillRect(px + 1.5, py + 6, 2.5, ph - 12);

    ctx.save();
    ctx.font = layout.pillFont;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = opts.line1Hex;
    ctx.fillText(opts.pill.line1, px + (layout.compact ? 9.5 : 11), py + (layout.compact ? 14.0 : 17.5));
    ctx.fillStyle = opts.line2Hex;
    ctx.fillText(opts.pill.line2, px + (layout.compact ? 9.5 : 11), py + (layout.compact ? 26.5 : 34.5));
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     4-REIGN LOWER OBSIDIAN CAD SCHEMATIC RENDERERS
     ------------------------------------------------------------------------ */
  function drawReignIAlloy(cx, cy, rBase, time) {
    /* Reign I: Ti-6Al-4V Articulated Cortical Rib Splines, Vertebral Vernier Axis & FEM Stress Truss */
    var spineTop = cy - rBase * 0.96;
    var spineBot = cy + rBase * 0.96;

    /* Dual paraspinal guide rails */
    ctx.strokeStyle = "rgba(114, 199, 227, 0.25)";
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(cx - 7, spineTop);
    ctx.lineTo(cx - 7, spineBot);
    ctx.moveTo(cx + 7, spineTop);
    ctx.lineTo(cx + 7, spineBot);
    ctx.stroke();

    /* Central dorsal vertebral spine axis */
    ctx.strokeStyle = "rgba(240, 188, 94, 0.66)";
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(cx, spineTop - 8);
    ctx.lineTo(cx, spineBot + 8);
    ctx.stroke();

    /* Graduated vertebral spine axis vernier ticks */
    var tickStep = Math.max(7, Math.round(rBase * 0.05));
    var tickIdx = 0;
    for (var ty = spineTop; ty <= spineBot; ty += tickStep) {
      var isMajorTick = tickIdx % 3 === 0;
      var halfTick = isMajorTick ? 11.5 : 5.0;
      ctx.strokeStyle = isMajorTick
        ? "rgba(240, 188, 94, 0.60)"
        : "rgba(236, 232, 220, 0.30)";
      ctx.lineWidth = isMajorTick ? 1.05 : 0.8;
      ctx.beginPath();
      ctx.moveTo(cx - halfTick, ty);
      ctx.lineTo(cx + halfTick, ty);
      ctx.stroke();
      tickIdx += 1;
    }

    var ribGeom = [];
    for (var rib = -5; rib <= 5; rib += 1) {
      var ry = cy + rib * (rBase * 0.155);
      var normRib = Math.abs(rib) / 5.5;
      var span = rBase * (1.14 - normRib * normRib * 0.52);
      var flex = Math.sin(time * 1.55 + rib * 0.48) * (rBase * 0.036);
      var arch = rBase * (0.10 + (1 - normRib) * 0.075);
      var ribDepth = Math.max(5.5, rBase * (0.034 + (1 - normRib) * 0.02));
      ribGeom.push({
        rib: rib,
        lx: cx - span,
        ly: ry + flex,
        rx: cx + span,
        ry: ry + flex,
        c1x: cx - span * 0.48,
        c1y: ry - arch - flex * 0.38,
        c2x: cx + span * 0.48,
        c2y: ry - arch - flex * 0.38,
        lc1x: cx - span * 0.46,
        lc1y: ry - arch - flex * 0.38 + ribDepth,
        lc2x: cx + span * 0.46,
        lc2y: ry - arch - flex * 0.38 + ribDepth
      });
    }

    /* Inter-rib finite-element diagonal stress isoline web */
    ctx.strokeStyle = "rgba(114, 199, 227, 0.19)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (var rgIdx = 0; rgIdx < ribGeom.length - 1; rgIdx += 1) {
      var gA = ribGeom[rgIdx];
      var gB = ribGeom[rgIdx + 1];
      var aL26x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.26);
      var aL26y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.26);
      var bL26x = cubicPt(gB.lx, gB.c1x, gB.c2x, gB.rx, 0.26);
      var bL26y = cubicPt(gB.ly, gB.c1y, gB.c2y, gB.ry, 0.26);
      var aL14x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.14);
      var aL14y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.14);

      var aR74x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.74);
      var aR74y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.74);
      var bR74x = cubicPt(gB.lx, gB.c1x, gB.c2x, gB.rx, 0.74);
      var bR74y = cubicPt(gB.ly, gB.c1y, gB.c2y, gB.ry, 0.74);
      var aR86x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.86);
      var aR86y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.86);

      ctx.moveTo(aL26x, aL26y);
      ctx.lineTo(bL26x, bL26y);
      ctx.moveTo(aL14x, aL14y);
      ctx.lineTo(bL26x, bL26y);

      ctx.moveTo(aR74x, aR74y);
      ctx.lineTo(bR74x, bR74y);
      ctx.moveTo(aR86x, aR86y);
      ctx.lineTo(bR74x, bR74y);
    }
    ctx.stroke();

    var topAnchor = { x: cx + rBase * 0.28, y: cy - rBase * 0.34 };
    var botAnchor = { x: cx - rBase * 0.30, y: cy + rBase * 0.18 };

    for (var rIdx = 0; rIdx < ribGeom.length; rIdx += 1) {
      var g = ribGeom[rIdx];
      var isDatum = g.rib === 0;
      var isBone = !isDatum && Math.abs(g.rib) % 2 === 0;

      ctx.beginPath();
      ctx.moveTo(g.lx, g.ly);
      ctx.bezierCurveTo(g.c1x, g.c1y, g.c2x, g.c2y, g.rx, g.ry);
      ctx.bezierCurveTo(g.lc2x, g.lc2y, g.lc1x, g.lc1y, g.lx, g.ly);
      ctx.closePath();
      ctx.fillStyle =
        isDatum || Math.abs(g.rib) === 3
          ? "rgba(240, 188, 94, 0.12)"
          : "rgba(114, 199, 227, 0.14)";
      ctx.fill();

      ctx.strokeStyle = isDatum
        ? "rgba(240, 188, 94, 0.48)"
        : "rgba(114, 199, 227, 0.44)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(g.lx, g.ly);
      ctx.bezierCurveTo(g.lc1x, g.lc1y, g.lc2x, g.lc2y, g.rx, g.ry);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = isDatum
        ? "rgba(240, 188, 94, 0.45)"
        : "rgba(236, 232, 220, 0.30)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(g.lx + 6, g.ly);
      ctx.bezierCurveTo(
        (g.c1x + g.lc1x) * 0.5,
        (g.c1y + g.lc1y) * 0.5,
        (g.c2x + g.lc2x) * 0.5,
        (g.c2y + g.lc2y) * 0.5,
        g.rx - 6,
        g.ry
      );
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = isDatum ? "#F0BC5E" : isBone ? "#ECE8DC" : "#72C7E3";
      ctx.lineWidth = isDatum ? 1.75 : 1.4;
      ctx.beginPath();
      ctx.moveTo(g.lx, g.ly);
      ctx.bezierCurveTo(g.c1x, g.c1y, g.c2x, g.c2y, g.rx, g.ry);
      ctx.stroke();

      var pinHex = isDatum ? "#F0BC5E" : isBone ? "#ECE8DC" : "#72C7E3";
      var pinHalo = isDatum
        ? "rgba(240, 188, 94, 0.24)"
        : isBone
          ? "rgba(236, 232, 220, 0.20)"
          : "rgba(114, 199, 227, 0.24)";
      drawVertexPin(g.lx, g.ly, pinHex, pinHalo, 2.2);
      drawVertexPin(g.rx, g.ry, pinHex, pinHalo, 2.2);

      var crownY = cubicPt(g.ly, g.c1y, g.c2y, g.ry, 0.5);
      drawVertexPin(
        cx,
        crownY,
        isDatum ? "#F0BC5E" : "#ECE8DC",
        "rgba(240, 188, 94, 0.22)",
        1.9
      );

      var qLx = cubicPt(g.lx, g.c1x, g.c2x, g.rx, 0.26);
      var qLy = cubicPt(g.ly, g.c1y, g.c2y, g.ry, 0.26);
      var qRx = cubicPt(g.lx, g.c1x, g.c2x, g.rx, 0.74);
      var qRy = cubicPt(g.ly, g.c1y, g.c2y, g.ry, 0.74);

      if (g.rib === -2) {
        topAnchor = { x: qRx, y: qRy };
      } else if (g.rib === 1) {
        botAnchor = { x: qLx, y: qLy };
      }

      ctx.fillStyle = "#72C7E3";
      ctx.beginPath();
      ctx.arc(qLx, qLy, 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(qRx, qRy, 1.45, 0, Math.PI * 2);
      ctx.fill();
    }

    return { topAnchor: topAnchor, botAnchor: botAnchor };
  }

  function drawReignIICoMovement(cx, cy, rBase, time) {
    /* Reign II: Dual-Hub Vesica Piscis Phase Lock, 2:3 Lissajous Orbit & Gate-04 Escapement */
    var sep = rBase * 0.36;
    var lx = cx - sep;
    var rx = cx + sep;
    var vesicaR = sep * 1.65;

    /* Vesica Piscis overlap lens glow between left & right hubs */
    var halfChordAngle = Math.acos(Math.min(0.98, sep / vesicaR));
    var vesicaApexY = cy - Math.sin(halfChordAngle) * vesicaR;
    var vesicaBaseY = cy + Math.sin(halfChordAngle) * vesicaR;

    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, cy, vesicaR, -halfChordAngle, halfChordAngle, false);
    ctx.arc(rx, cy, vesicaR, Math.PI - halfChordAngle, Math.PI + halfChordAngle, false);
    ctx.closePath();
    ctx.fillStyle = "rgba(240, 188, 94, 0.11)";
    ctx.fill();
    ctx.strokeStyle = "rgba(240, 188, 94, 0.62)";
    ctx.lineWidth = 1.35;
    ctx.stroke();
    ctx.restore();

    /* Dual 5-ring harmonic phase envelopes with counter-rotating dashed inner tracks */
    for (var ring = 1; ring <= 5; ring += 1) {
      var rr = rBase * (0.20 + ring * 0.145);
      ctx.save();
      if (ring % 2 === 1) {
        ctx.setLineDash([5, 4]);
      }
      ctx.strokeStyle =
        ring === 3
          ? "rgba(236, 232, 220, 0.56)"
          : ring % 2 === 0
            ? "rgba(114, 199, 227, 0.46)"
            : "rgba(242, 132, 174, 0.42)";
      ctx.lineWidth = ring === 3 ? 1.35 : 1.05;
      ctx.beginPath();
      ctx.arc(lx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    /* Smooth 2:3 Lissajous co-movement trajectory ribbon across both hubs */
    var lissaSteps = 84;
    ctx.strokeStyle = "#72C7E3";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (var ls = 0; ls <= lissaSteps; ls += 1) {
      var u = (ls / lissaSteps) * Math.PI * 2;
      var ox = cx + Math.sin(2 * u + time * 0.85) * (rBase * 0.88);
      var oy = cy + Math.sin(3 * u) * (rBase * 0.52);
      if (ls === 0) {
        ctx.moveTo(ox, oy);
      } else {
        ctx.lineTo(ox, oy);
      }
    }
    ctx.closePath();
    ctx.stroke();

    /* Central Gate-04 Human Sign-Off Ratchet Escapement wheel */
    var gearR = rBase * 0.22;
    ctx.fillStyle = "rgba(9, 12, 16, 0.86)";
    ctx.beginPath();
    ctx.arc(cx, cy, gearR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#F0BC5E";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    for (var tooth = 0; tooth < 12; tooth += 1) {
      var ta = (tooth / 12) * Math.PI * 2 - time * 0.45;
      ctx.strokeStyle = tooth % 3 === 0 ? "#F284AE" : "#F0BC5E";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ta) * gearR, cy + Math.sin(ta) * gearR);
      ctx.lineTo(cx + Math.cos(ta) * (gearR + 6.5), cy + Math.sin(ta) * (gearR + 6.5));
      ctx.stroke();
    }

    /* Articulated 4-bar pantograph caliper linkage & orbiting sign-off joints */
    var orbitR = rBase * 0.46;
    var px = cx + Math.cos(time * 1.15) * (orbitR * 0.62);
    var py = cy - Math.abs(Math.sin(time * 1.15)) * (orbitR * 0.72) - rBase * 0.14;
    var qx = cx - (px - cx);
    var qy = cy + (cy - py);

    ctx.fillStyle = "rgba(114, 199, 227, 0.11)";
    ctx.beginPath();
    ctx.moveTo(lx, cy);
    ctx.lineTo(px, py);
    ctx.lineTo(rx, cy);
    ctx.lineTo(qx, qy);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#ECE8DC";
    ctx.lineWidth = 1.55;
    ctx.stroke();

    /* Cross-baseline datum axis */
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "rgba(236, 232, 220, 0.36)";
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(lx - rBase * 0.45, cy);
    ctx.lineTo(rx + rBase * 0.45, cy);
    ctx.moveTo(cx, vesicaApexY - 14);
    ctx.lineTo(cx, vesicaBaseY + 14);
    ctx.stroke();
    ctx.restore();

    drawVertexPin(cx, cy, "#F284AE", "rgba(242, 132, 174, 0.28)", 2.6);
    drawVertexPin(lx, cy, "#F0BC5E", "rgba(240, 188, 94, 0.28)", 2.6);
    drawVertexPin(rx, cy, "#72C7E3", "rgba(114, 199, 227, 0.28)", 2.6);
    drawVertexPin(cx, vesicaApexY, "#72C7E3", "rgba(114, 199, 227, 0.28)", 2.4);
    drawVertexPin(cx, vesicaBaseY, "#ECE8DC", "rgba(236, 232, 220, 0.24)", 2.3);
    drawVertexPin(px, py, "#F0BC5E", "rgba(240, 188, 94, 0.26)", 2.4);
    drawVertexPin(qx, qy, "#ECE8DC", "rgba(236, 232, 220, 0.24)", 2.3);

    return {
      topAnchor: { x: cx, y: vesicaApexY },
      botAnchor: { x: lx, y: cy }
    };
  }

  function drawReignIIIPrisms(cx, cy, rBase, time) {
    /* Reign III: Double-Bevel Equilateral Flint Prism, Dual-Face Snell Refraction & 470-940nm Caustics */
    var apexX = cx - rBase * 0.06;
    var apexY = cy - rBase * 0.80;
    var baseLX = apexX - rBase * 0.74;
    var baseRX = apexX + rBase * 0.74;
    var baseY = cy + rBase * 0.58;

    /* Collimated incident beam striking left prism face at entry point E */
    var entryT = 0.52;
    var entryX = apexX + (baseLX - apexX) * entryT;
    var entryY = apexY + (baseY - apexY) * entryT;
    var srcX = cx - rBase * 1.24;
    var srcY = entryY + rBase * 0.28;

    /* Incident beam & transverse coherent wavefront ticks */
    ctx.strokeStyle = "#ECE8DC";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(srcX, srcY);
    ctx.lineTo(entryX, entryY);
    ctx.stroke();

    var inDx = entryX - srcX;
    var inDy = entryY - srcY;
    var inLen = Math.max(1, Math.hypot(inDx, inDy));
    var perpX = (-inDy / inLen) * 7.5;
    var perpY = (inDx / inLen) * 7.5;
    ctx.strokeStyle = "rgba(114, 199, 227, 0.52)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var wf = 1; wf <= 6; wf += 1) {
      var wu = ((wf / 7 + (time * 0.22) % (1 / 7)));
      if (wu > 0.08 && wu < 0.94) {
        var wx = srcX + inDx * wu;
        var wy = srcY + inDy * wu;
        ctx.moveTo(wx - perpX, wy - perpY);
        ctx.lineTo(wx + perpX, wy + perpY);
      }
    }
    ctx.stroke();

    /* Surface normal perpendicular dashed axis at entry face E */
    var faceDx = baseLX - apexX;
    var faceDy = baseY - apexY;
    var faceLen = Math.max(1, Math.hypot(faceDx, faceDy));
    var normX = faceDy / faceLen;
    var normY = -faceDx / faceLen;
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(240, 188, 94, 0.52)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(entryX - normX * (rBase * 0.34), entryY - normY * (rBase * 0.34));
    ctx.lineTo(entryX + normX * (rBase * 0.28), entryY + normY * (rBase * 0.28));
    ctx.stroke();
    ctx.restore();

    /* Outer & inner double-bevel equilateral prism body */
    var prismGrad = ctx.createLinearGradient(apexX, apexY, apexX, baseY);
    prismGrad.addColorStop(0, "rgba(114, 199, 227, 0.18)");
    prismGrad.addColorStop(0.55, "rgba(46, 110, 134, 0.12)");
    prismGrad.addColorStop(1, "rgba(240, 188, 94, 0.08)");

    ctx.fillStyle = prismGrad;
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(baseLX, baseY);
    ctx.lineTo(baseRX, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#ECE8DC";
    ctx.lineWidth = 1.65;
    ctx.stroke();

    /* Inner bevel contour triangle */
    var centX = apexX;
    var centY = (apexY + baseY * 2) / 3;
    ctx.strokeStyle = "rgba(114, 199, 227, 0.42)";
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(centX + (apexX - centX) * 0.86, centY + (apexY - centY) * 0.86);
    ctx.lineTo(centX + (baseLX - centX) * 0.86, centY + (baseY - centY) * 0.86);
    ctx.lineTo(centX + (baseRX - centX) * 0.86, centY + (baseY - centY) * 0.86);
    ctx.closePath();
    ctx.stroke();

    /* 6-band 470-940nm internal & external Snell dispersion rays */
    var bands = [
      { nm: "470", hex: "#58B8C4", exitT: 0.38, spread: -0.52 },
      { nm: "530", hex: "#72C7E3", exitT: 0.43, spread: -0.30 },
      { nm: "590", hex: "#ECE8DC", exitT: 0.48, spread: -0.08 },
      { nm: "650", hex: "#F0BC5E", exitT: 0.53, spread: 0.14 },
      { nm: "780", hex: "#D97A38", exitT: 0.58, spread: 0.36 },
      { nm: "940", hex: "#F284AE", exitT: 0.63, spread: 0.58 }
    ];

    var detX = cx + rBase * 1.18;
    var upperExitPt = { x: apexX, y: apexY };
    var fanTopY = cy;
    var fanBotY = cy;

    for (var b = 0; b < bands.length; b += 1) {
      var band = bands[b];
      var ex = apexX + (baseRX - apexX) * band.exitT;
      var ey = apexY + (baseY - apexY) * band.exitT;
      var shimmer = Math.sin(time * 1.45 + b * 0.55) * (rBase * 0.025);
      var outY = cy + band.spread * (rBase * 0.82) + shimmer;

      if (b === 0) {
        upperExitPt = { x: ex, y: ey };
        fanTopY = outY;
      }
      if (b === bands.length - 1) {
        fanBotY = outY;
      }

      /* Internal glass dispersion ray E -> X_b */
      ctx.strokeStyle = band.hex;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(entryX, entryY);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      /* External refracted spectral ray X_b -> focal detector plane */
      ctx.globalAlpha = 0.96;
      ctx.lineWidth = 1.55;
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(detX, outY);
      ctx.stroke();

      /* Focal detector tick & micro-pin */
      ctx.beginPath();
      ctx.arc(detX, outY, 2.0, 0, Math.PI * 2);
      ctx.fillStyle = band.hex;
      ctx.fill();
    }
    ctx.globalAlpha = 1.0;

    /* Curved Huygens caustic wavefront arcs across outgoing spectral cone */
    var fanOriginX = apexX + (baseRX - apexX) * 0.50;
    var fanOriginY = apexY + (baseY - apexY) * 0.50;
    var maxFanR = Math.max(40, detX - fanOriginX);
    for (var cw = 1; cw <= 3; cw += 1) {
      var cwFrac = ((cw * 0.28 + time * 0.14) % 0.92) + 0.08;
      var cwR = maxFanR * cwFrac;
      ctx.strokeStyle = "rgba(236, 232, 220, " + (0.34 - cwFrac * 0.22).toFixed(2) + ")";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(fanOriginX, fanOriginY, cwR, -0.44, 0.52);
      ctx.stroke();
    }

    /* Right-hand spectral focal detector ruler bar */
    ctx.strokeStyle = "rgba(114, 199, 227, 0.52)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(detX + 5, fanTopY - 12);
    ctx.lineTo(detX + 5, fanBotY + 12);
    ctx.stroke();

    drawVertexPin(apexX, apexY, "#ECE8DC", "rgba(236, 232, 220, 0.26)", 2.4);
    drawVertexPin(baseLX, baseY, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
    drawVertexPin(baseRX, baseY, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
    drawVertexPin(entryX, entryY, "#F0BC5E", "rgba(240, 188, 94, 0.30)", 2.7);
    drawVertexPin(upperExitPt.x, upperExitPt.y, "#72C7E3", "rgba(114, 199, 227, 0.28)", 2.4);

    return {
      topAnchor: upperExitPt,
      botAnchor: { x: entryX, y: entryY }
    };
  }

  function drawReignIVBotanicalMerkle(cx, cy, rBase, time) {
    /* Reign IV: 8-Petal Copperplate Botanical Calyx + Phyllotaxis Stamen + Curvilinear SHA-384 Merkle Tree */
    var rosetteY = cy - rBase * 0.04;
    var petalCount = 8;
    var petalLen = rBase * 0.94;
    var petalWid = rBase * 0.28;

    /* 1. 8-Fold Engraved Copperplate Botanical Rosette Calyx */
    for (var p = 0; p < petalCount; p += 1) {
      var ang = (p / petalCount) * Math.PI * 2 + time * 0.06;
      ctx.save();
      ctx.translate(cx, rosetteY);
      ctx.rotate(ang);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(petalLen * 0.34, -petalWid, petalLen * 0.76, -petalWid * 0.64, petalLen, 0);
      ctx.bezierCurveTo(petalLen * 0.76, petalWid * 0.64, petalLen * 0.34, petalWid, 0, 0);
      ctx.closePath();

      ctx.fillStyle =
        p % 2 === 0 ? "rgba(240, 188, 94, 0.075)" : "rgba(114, 199, 227, 0.075)";
      ctx.fill();
      ctx.strokeStyle =
        p % 2 === 0 ? "rgba(240, 188, 94, 0.36)" : "rgba(114, 199, 227, 0.34)";
      ctx.lineWidth = 1.05;
      ctx.stroke();

      /* Copperplate midrib botanical vein */
      ctx.strokeStyle = "rgba(236, 232, 220, 0.22)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(petalLen * 0.90, 0);
      ctx.stroke();
      ctx.restore();
    }

    /* Golden-angle (137.508 deg) phyllotaxis seed halo around calyx core */
    var goldenAng = 2.399963;
    for (var s = 1; s <= 18; s += 1) {
      var sr = Math.sqrt(s) * (rBase * 0.068);
      var sa = s * goldenAng - time * 0.12;
      var sx = cx + Math.cos(sa) * sr;
      var sy = rosetteY + Math.sin(sa) * sr;
      ctx.fillStyle = s % 3 === 0 ? "rgba(240, 188, 94, 0.48)" : "rgba(114, 199, 227, 0.42)";
      ctx.beginPath();
      ctx.arc(sx, sy, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    /* 2. Curvilinear SHA-384 Binary Merkle Verification Tree (5 levels desktop/tablet, 4 compact) */
    var levels = layout.merkleLevels || 5;
    var treeTop = cy - rBase * 0.78;
    var treeSpanY = rBase * 1.54;
    var levelStepY = treeSpanY / (levels - 1);
    var treeWidth = rBase * 1.98;

    var rootAnchor = { x: cx, y: treeTop };
    var branchAnchor = { x: cx - rBase * 0.48, y: treeTop + levelStepY * 2 };

    /* Draw organic S-curve Bezier Merkle edges first so node pins gleam cleanly on top */
    for (var lv = 0; lv < levels - 1; lv += 1) {
      var count = Math.pow(2, lv);
      var ly = treeTop + lv * levelStepY;
      var nextY = treeTop + (lv + 1) * levelStepY;
      var midY = (ly + nextY) * 0.5;

      for (var n = 0; n < count; n += 1) {
        var nx = cx - treeWidth * 0.5 + ((n + 0.5) / count) * treeWidth;
        var childL = cx - treeWidth * 0.5 + ((n * 2 + 0.5) / (count * 2)) * treeWidth;
        var childR = cx - treeWidth * 0.5 + ((n * 2 + 1.5) / (count * 2)) * treeWidth;

        ctx.strokeStyle =
          lv === 0
            ? "rgba(240, 188, 94, 0.76)"
            : lv === 1
              ? "rgba(236, 232, 220, 0.62)"
              : "rgba(114, 199, 227, 0.58)";
        ctx.lineWidth = lv === 0 ? 1.55 : 1.2;

        ctx.beginPath();
        ctx.moveTo(nx, ly);
        ctx.bezierCurveTo(nx, midY, childL, midY, childL, nextY);
        ctx.moveTo(nx, ly);
        ctx.bezierCurveTo(nx, midY, childR, midY, childR, nextY);
        ctx.stroke();
      }
    }

    /* Leaf proof verification baseline bar */
    var leafY = treeTop + (levels - 1) * levelStepY;
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "rgba(240, 188, 94, 0.42)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - treeWidth * 0.52, leafY + 12);
    ctx.lineTo(cx + treeWidth * 0.52, leafY + 12);
    ctx.stroke();
    ctx.restore();

    /* Draw Merkle root, internal hash nodes, and leaf proof pins */
    for (var lvNode = 0; lvNode < levels; lvNode += 1) {
      var nodeCount = Math.pow(2, lvNode);
      var nyNode = treeTop + lvNode * levelStepY;
      for (var k = 0; k < nodeCount; k += 1) {
        var nxNode = cx - treeWidth * 0.5 + ((k + 0.5) / nodeCount) * treeWidth;
        if (lvNode === 2 && k === 1) {
          branchAnchor = { x: nxNode, y: nyNode };
        }
        var nodeHex =
          lvNode === 0
            ? "#F284AE"
            : lvNode === levels - 1
              ? "#72C7E3"
              : lvNode % 2 === 1
                ? "#F0BC5E"
                : "#ECE8DC";
        var nodeHalo =
          lvNode === 0
            ? "rgba(242, 132, 174, 0.30)"
            : lvNode === levels - 1
              ? "rgba(114, 199, 227, 0.24)"
              : "rgba(240, 188, 94, 0.24)";
        var pinR = lvNode === 0 ? 3.2 : lvNode === levels - 1 ? 1.85 : 2.3;
        drawVertexPin(nxNode, nyNode, nodeHex, nodeHalo, pinR);
      }
    }

    return {
      topAnchor: rootAnchor,
      botAnchor: branchAnchor
    };
  }

  function drawLowerObsidianSchematic(time) {
    var cx = layout.cx;
    var cy = layout.cy;
    var rBase = layout.rBase;

    /* 1. Blit cached Obsidian CAD ground + blueprint grid + noir paper-grain */
    ctx.drawImage(lowerBgCanvas, 0, 0);

    /* 2. Live subtle Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave lines */
    drawMineralWaveContours(ctx, width, height, time * 0.72, 0, 0, 0.95);

    /* 3. Animated harmonic stress isoline rings & 36 polar azimuth vernier ticks */
    for (var sr = 1; sr <= 3; sr += 1) {
      var pulseR = rBase * (0.46 + sr * 0.26) + Math.sin(time * 1.7 - sr) * 3.5;
      ctx.save();
      if (sr === 1) {
        ctx.setLineDash([4, 5]);
      }
      ctx.strokeStyle =
        sr === 2 ? "rgba(240, 188, 94, 0.28)" : "rgba(114, 199, 227, 0.20)";
      ctx.lineWidth = sr === 2 ? 1.2 : 0.95;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = "rgba(240, 188, 94, 0.36)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var deg = 0; deg < 36; deg += 1) {
      var da = (deg / 36) * Math.PI * 2 + time * 0.08;
      var rIn = rBase * 1.22;
      var rOut = deg % 3 === 0 ? rBase * 1.31 : rBase * 1.26;
      ctx.moveTo(cx + Math.cos(da) * rIn, cy + Math.sin(da) * rIn);
      ctx.lineTo(cx + Math.cos(da) * rOut, cy + Math.sin(da) * rOut);
    }
    ctx.stroke();

    /* 4. Render active Reign CAD geometry and receive structural vertex anchors */
    var anchors;
    if (currentReign === 0) {
      anchors = drawReignIAlloy(cx, cy, rBase, time);
    } else if (currentReign === 1) {
      anchors = drawReignIICoMovement(cx, cy, rBase, time);
    } else if (currentReign === 2) {
      anchors = drawReignIIIPrisms(cx, cy, rBase, time);
    } else {
      anchors = drawReignIVBotanicalMerkle(cx, cy, rBase, time);
    }

    /* 5. Crisp unoccluded #090C10 telemetry callout pills drawn LAST */
    drawCalloutPill({
      pill: layout.topPill,
      anchorX: anchors.topAnchor.x,
      anchorY: anchors.topAnchor.y,
      leaderColor: "rgba(114, 199, 227, 0.72)",
      accentHex: "#72C7E3",
      haloRgba: "rgba(114, 199, 227, 0.28)",
      borderRgba: "rgba(114, 199, 227, 0.50)",
      line1Hex: "#F0BC5E",
      line2Hex: "#72C7E3"
    });

    drawCalloutPill({
      pill: layout.botPill,
      anchorX: anchors.botAnchor.x,
      anchorY: anchors.botAnchor.y,
      leaderColor: "rgba(240, 188, 94, 0.72)",
      accentHex: "#F0BC5E",
      haloRgba: "rgba(240, 188, 94, 0.28)",
      borderRgba: "rgba(240, 188, 94, 0.48)",
      line1Hex: "#F0BC5E",
      line2Hex: "#ECE8DC"
    });
  }

  /* ------------------------------------------------------------------------
     SYNCHRONOUS FRAME RENDERER & OFF-SCREEN / HIDDEN-TAB RAF LIFECYCLE
     ------------------------------------------------------------------------ */
  function drawFrameNow() {
    if (needsLowerBgRebuild) {
      buildLowerObsidianGround();
    }
    if (needsUpperRebuild) {
      buildUpperChiaroscuro();
    }
    if (veilDirty) {
      rebuildCompositeAndDeckle();
    }
    drawLowerObsidianSchematic(clock);
    ctx.drawImage(veilCanvas, 0, 0);
    ctx.drawImage(rimCanvas, 0, 0);
  }

  function shouldAnimate() {
    return !prefersReducedMotion && isCanvasInView && !document.hidden;
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function stepAnimation() {
    rafId = null;
    if (!shouldAnimate()) {
      return;
    }
    clock += 0.018;
    drawFrameNow();
    if (shouldAnimate()) {
      rafId = window.requestAnimationFrame(stepAnimation);
    }
  }

  function startLoop() {
    if (rafId !== null || !shouldAnimate()) return;
    rafId = window.requestAnimationFrame(stepAnimation);
  }

  function syncLifecycle() {
    if (shouldAnimate()) {
      startLoop();
    } else {
      stopLoop();
    }
  }

  /* ------------------------------------------------------------------------
     POINTER CAPTURE (MOUSE GLIDE/DRAG, TOUCH & PEN COALESCED STROKES)
     ------------------------------------------------------------------------ */
  function toCanvasCoords(evt) {
    var rect = canvas.getBoundingClientRect();
    var x = Math.max(0, Math.min(width, evt.clientX - rect.left));
    var y = Math.max(0, Math.min(height, evt.clientY - rect.top));
    return { x: x, y: y };
  }

  function getPressureScale(evt) {
    if (evt && (evt.pointerType === "pen" || evt.pointerType === "touch")) {
      var p = typeof evt.pressure === "number" && evt.pressure > 0 ? evt.pressure : 0.55;
      return Math.max(0.78, Math.min(1.32, 0.74 + p * 0.62));
    }
    return isPointerDown ? 1.12 : 1.0;
  }

  canvas.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && typeof e.button === "number" && e.button !== 0) {
      return;
    }
    isPointerDown = true;
    activePointerId = e.pointerId;
    if (typeof canvas.setPointerCapture === "function") {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_err) {
        /* Ignore synthetic events without active pointerId */
      }
    }
    var pt = toCanvasCoords(e);
    var pScale = getPressureScale(e);
    stampTear(pt.x / width, pt.y / height, 0.072 * pScale);
    lastPt = pt;
    updateTearPercentage();
    if (rafId === null) {
      drawFrameNow();
    }
  });

  canvas.addEventListener("pointermove", function (e) {
    if (activePointerId !== null && e.pointerId !== activePointerId) {
      return;
    }
    if (e.pointerType !== "mouse" && !isPointerDown) {
      return;
    }

    var events =
      typeof e.getCoalescedEvents === "function" ? e.getCoalescedEvents() : null;
    var list = events && events.length ? events : [e];
    var pScale = getPressureScale(e);

    for (var idx = 0; idx < list.length; idx += 1) {
      var pt = toCanvasCoords(list[idx]);
      if (lastPt) {
        addTearSegment(lastPt.x, lastPt.y, pt.x, pt.y, pScale);
      } else {
        stampTear(pt.x / width, pt.y / height, 0.048 * pScale);
      }
      lastPt = pt;
    }

    frameCounter += 1;
    if (frameCounter % 7 === 0) {
      updateTearPercentage();
    }
    if (rafId === null) {
      drawFrameNow();
    }
  });

  function endPointerStroke(e) {
    if (activePointerId !== null && e && e.pointerId !== activePointerId) {
      return;
    }
    if (
      e &&
      typeof canvas.releasePointerCapture === "function" &&
      typeof canvas.hasPointerCapture === "function"
    ) {
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch (_err) {
        /* Ignore already-released capture */
      }
    }
    if (isPointerDown || lastPt) {
      updateTearPercentage();
    }
    isPointerDown = false;
    activePointerId = null;
    lastPt = null;
    if (rafId === null) {
      drawFrameNow();
    }
  }

  canvas.addEventListener("pointerup", endPointerStroke);
  canvas.addEventListener("pointercancel", endPointerStroke);
  canvas.addEventListener("lostpointercapture", function () {
    isPointerDown = false;
    activePointerId = null;
    lastPt = null;
  });

  canvas.addEventListener("pointerleave", function () {
    if (!isPointerDown) {
      lastPt = null;
    }
  });

  /* ------------------------------------------------------------------------
     REIGN TABLIST CONTROLS & KEYBOARD SHORTCUTS
     ------------------------------------------------------------------------ */
  for (var rb = 0; rb < reignBtns.length; rb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        selectReign(Number(btn.getAttribute("data-reign")), false);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          selectReign(currentReign + 1, true);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          selectReign(currentReign - 1, true);
        } else if (e.key === "Home") {
          e.preventDefault();
          selectReign(0, true);
        } else if (e.key === "End") {
          e.preventDefault();
          selectReign(REIGNS.length - 1, true);
        }
      });
    })(reignBtns[rb]);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      resetSurface(false);
    });
  }
  if (sweepBtn) {
    sweepBtn.addEventListener("click", sweepRibbon);
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      selectReign(currentReign + 1, false);
    });
  }

  window.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var active = document.activeElement;
    var tag = active && active.tagName ? active.tagName.toUpperCase() : "";
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      (active && active.isContentEditable)
    ) {
      return;
    }

    var key = e.key;
    if (key === "1" || key === "2" || key === "3" || key === "4") {
      selectReign(Number(key) - 1, false);
    } else if (key === "r" || key === "R") {
      resetSurface(false);
    } else if (key === " " || e.code === "Space") {
      var isOtherControl =
        tag === "A" ||
        (tag === "BUTTON" &&
          active.id !== "sovereignResetBtn" &&
          !active.hasAttribute("data-reign"));
      if (!isOtherControl) {
        e.preventDefault();
        resetSurface(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     BOOT, SYNCHRONOUS FRAME 0, RESIZE & VISIBILITY / INTERSECTION GOVERNANCE
     ------------------------------------------------------------------------ */
  resizeStage();
  resetSurface(true);
  /* Critical Non-Blank Canvas Rule: synchronous initial Frame 0 on boot */
  drawFrameNow();

  window.addEventListener("resize", function () {
    resizeStage();
    resetSurface(true);
    /* Critical Non-Blank Canvas Rule: synchronous repaint on resize even if offscreen */
    drawFrameNow();
    if (typeof window.IntersectionObserver !== "function") {
      isCanvasInView = isElementInViewport(stageSection);
    }
    syncLifecycle();
  });

  if (typeof window.IntersectionObserver === "function" && stageSection) {
    var stageObserver = new window.IntersectionObserver(
      function (entries) {
        for (var ei = 0; ei < entries.length; ei += 1) {
          if (entries[ei].target === stageSection) {
            isCanvasInView = Boolean(entries[ei].isIntersecting);
          }
        }
        syncLifecycle();
      },
      { rootMargin: "64px 0px", threshold: 0.01 }
    );
    stageObserver.observe(stageSection);
  } else {
    window.addEventListener(
      "scroll",
      function () {
        isCanvasInView = isElementInViewport(stageSection);
        syncLifecycle();
      },
      { passive: true }
    );
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      isCanvasInView = isElementInViewport(stageSection);
    }
    syncLifecycle();
  });

  syncLifecycle();
})();
