/* ==========================================================================
   nuclide-research.com/atelier-sovereign/sovereign.js
   Exhibition No. 01 - The Sovereign (Cursor-Tear Chiaroscuro Canvas)
   4 Playable Reigns on Submerged Cobalt & Mineral Teal (#123446 / #2E6E86).
   Tears open panoramic chiaroscuro sculpture veil with organic S-curve ribbon
   physics and double-layered Saffron Gold & Archival Bone deckle edges to
   reveal Obsidian Ink Ti-6Al-4V rib splines, vernier callouts, Z3 witness hex
   addresses, and harmonic stress rings beneath.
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

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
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
        "Reign I: Articulated Alloy Lattice. Tear open the panoramic cobalt chiaroscuro veil to expose Ti-6Al-4V rib splines, vernier coordinates, and Z3 witness proofs.",
      specCode: "TI-6AL-4V // RIB-KINEMATICS // PARITY < 1E-12",
      witnessHex: "Z3_WITNESS // 0x9F4A:7C12:E804:3B19",
      cobaltTop: "#102D3E",
      cobaltMid: "#2E6E86"
    },
    {
      index: 1,
      numeral: "II",
      kicker: "Exhibition No. 01 \u00b7 Reign II of IV \u00b7 Co-Movement Study",
      plateKey: "hands",
      synopsis:
        "Reign II: Co-Movement Study. Peel back raking chiaroscuro gesture to inspect dual-trajectory phase locks, human sign-off gates, and non-autonomous interlock geometry.",
      specCode: "GATE-04 // HUMAN-SIGN-OFF // ADVISORY_ONLY=TRUE",
      witnessHex: "Z3_WITNESS // 0x4D82:A1F0:63C9:0E7B",
      cobaltTop: "#13293D",
      cobaltMid: "#27627A"
    },
    {
      index: 2,
      numeral: "III",
      kicker: "Exhibition No. 01 \u00b7 Reign III of IV \u00b7 Refractive Caustics",
      plateKey: "prisms",
      synopsis:
        "Reign III: Optical Prisms & Caustics. Fracture the mineral surface to reveal ray-traced dispersion cones, 470-940nm spectral calibration ticks, and path witnesses.",
      specCode: "OPTICS // 470-940NM // Z3-PATH-WITNESS-VERIFIED",
      witnessHex: "Z3_WITNESS // 0x7E21:C509:1A8F:D462",
      cobaltTop: "#0F3142",
      cobaltMid: "#2E6E86"
    },
    {
      index: 3,
      numeral: "IV",
      kicker: "Exhibition No. 01 \u00b7 Reign IV of IV \u00b7 Botanical Copperplate",
      plateKey: "copperCorset",
      synopsis:
        "Reign IV: Botanical Copperplate Lattice. Tear open hand-tinted engraving lines to reveal the SHA-384 binary Merkle tree uniting organic flora with verifiable proof leaves.",
      specCode: "SHA-384 // MERKLE-ROOT // 0.00-CLOUD-CALLS",
      witnessHex: "Z3_WITNESS // 0xB308:5E74:92DA:F1C6",
      cobaltTop: "#152D3B",
      cobaltMid: "#2B6980"
    }
  ];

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
        };
        im.src = uri;
      })(REIGNS[i].plateKey);
    }
  }

  var currentReign = 0;
  var width = 1280;
  var height = 760;

  /* Offscreen buffers:
     - upperLayerCanvas: panoramic feathered chiaroscuro sculpture veil
     - maskCanvas: accumulates jagged torn-ribbon polygons
     - goldMaskCanvas / boneMaskCanvas / rimCanvas: double-layered deckle edge rim
     - veilCanvas: upperLayer punched cleanly by maskCanvas */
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

  var needsUpperRebuild = true;
  var veilDirty = true;
  var lastPt = null;
  var frameCounter = 0;

  function getFocalCenter() {
    var isDesktop = width >= 960;
    return {
      cx: isDesktop ? width * 0.60 : width * 0.50,
      cy: height * 0.52
    };
  }

  function resizeStage() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(460, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    upperLayerCanvas.width = width;
    upperLayerCanvas.height = height;
    veilCanvas.width = width;
    veilCanvas.height = height;
    rimCanvas.width = width;
    rimCanvas.height = height;
    needsUpperRebuild = true;
    veilDirty = true;
  }

  function buildUpperChiaroscuro() {
    if (!upperCtx) return;
    var reign = REIGNS[currentReign];
    var focal = getFocalCenter();
    var cx = focal.cx;
    var cy = focal.cy;

    /* Submerged Cobalt -> Mineral Teal panoramic ground */
    var g = upperCtx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, reign.cobaltTop);
    g.addColorStop(0.54, reign.cobaltMid);
    g.addColorStop(1, "#0A1D29");
    upperCtx.fillStyle = g;
    upperCtx.fillRect(0, 0, width, height);

    /* Ambient raking chiaroscuro key-light behind panoramic focal zone */
    var spotR = Math.max(width, height) * 0.56;
    var spot = upperCtx.createRadialGradient(cx - 36, cy - 30, 24, cx, cy, spotR);
    spot.addColorStop(0, "rgba(236, 232, 220, 0.22)");
    spot.addColorStop(0.45, "rgba(46, 110, 134, 0.24)");
    spot.addColorStop(1, "rgba(9, 19, 27, 0.48)");
    upperCtx.fillStyle = spot;
    upperCtx.fillRect(0, 0, width, height);

    /* Panoramic chiaroscuro plate with smooth radial vignette blend (zero harsh inner box) */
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

      /* Submerged Mineral Teal chiaroscuro wash */
      plateFeatherCtx.globalCompositeOperation = "hard-light";
      plateFeatherCtx.fillStyle = "rgba(46, 110, 134, 0.34)";
      plateFeatherCtx.fillRect(0, 0, dw, dh);

      /* Seamless elliptical radial vignette feather so zero rectangular border exists */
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
      /* Procedural chiaroscuro sculpture relief fallback before async decode */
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
        upperCtx.ellipse(cx, cy, pRad * (0.28 + cr * 0.14), pRad * (0.22 + cr * 0.12), -0.24, 0, Math.PI * 2);
        upperCtx.stroke();
      }
    }

    /* Fine horizontal copperplate paper ruling across panoramic veil */
    upperCtx.strokeStyle = "rgba(236, 232, 220, 0.065)";
    upperCtx.lineWidth = 1;
    for (var y = 20; y < height; y += 14) {
      upperCtx.beginPath();
      upperCtx.moveTo(0, y);
      upperCtx.lineTo(width, y);
      upperCtx.stroke();
    }

    /* Delicate perimeter architectural ticks & prompt watermark */
    upperCtx.strokeStyle = "rgba(236, 232, 220, 0.22)";
    for (var tx = 40; tx < width - 40; tx += 48) {
      upperCtx.beginPath();
      upperCtx.moveTo(tx, height - 10);
      upperCtx.lineTo(tx, height - (tx % 144 === 0 ? 18 : 14));
      upperCtx.stroke();
    }

    if (width >= 760) {
      upperCtx.save();
      upperCtx.fillStyle = "rgba(236, 232, 220, 0.74)";
      upperCtx.font = "600 11.5px monospace";
      upperCtx.textAlign = "center";
      upperCtx.fillText(
        "DRAG OR GLIDE CURSOR TO TEAR CHIAROSCURO VEIL // KEYS 1-4 REIGN // R RESET // REIGN " + reign.numeral,
        cx,
        height - 88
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
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [0.72, 0.72], [-0.72, 0.72], [0.72, -0.72], [-0.72, -0.72]
    ];

    /* Soft Saffron Gold halo around deckle edge */
    rimCtx.globalAlpha = 0.26;
    for (var d0 = 0; d0 < dirs.length; d0 += 1) {
      rimCtx.drawImage(goldMaskCanvas, dirs[d0][0] * 6.5, dirs[d0][1] * 6.5, width, height);
    }

    /* Crisp Saffron Gold (#F0BC5E) outer foil seam */
    rimCtx.globalAlpha = 0.94;
    for (var d1 = 0; d1 < dirs.length; d1 += 1) {
      rimCtx.drawImage(goldMaskCanvas, dirs[d1][0] * 3.4, dirs[d1][1] * 3.4, width, height);
    }

    /* Crisp Archival Bone (#ECE8DC) inner torn-vellum deckle edge */
    rimCtx.globalAlpha = 0.98;
    for (var d2 = 0; d2 < dirs.length; d2 += 1) {
      rimCtx.drawImage(boneMaskCanvas, dirs[d2][0] * 1.6, dirs[d2][1] * 1.6, width, height);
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
    var spikes = 11;
    for (var s = 0; s < spikes; s += 1) {
      var ang = (s / spikes) * Math.PI * 2 + (nx * 13 + ny * 9);
      var jag = mr * (0.66 + ((s * 41 + Math.round(nx * 50)) % 11) * 0.052);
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

  function addTearSegment(x0, y0, x1, y1) {
    if (!width || !height) return;
    var dx = x1 - x0;
    var dy = y1 - y0;
    var dist = Math.hypot(dx, dy);
    var steps = Math.max(1, Math.ceil(dist / 12));
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var px = x0 + dx * u;
      var py = y0 + dy * u;
      var speedBoost = Math.min(0.088, 0.042 + dist * 0.00045);
      stampTear(px / width, py / height, speedBoost);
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
    /* Artful sweeping diagonal S-curve tear (~20-23% torn) across focal sculpture center */
    var isDesktop = width >= 960;
    var cxN = isDesktop ? 0.60 : 0.50;
    var cyN = 0.52;
    var xSpan = isDesktop ? 0.28 : 0.36;

    var x0 = cxN - xSpan;
    var y0 = cyN + 0.25;
    var x1 = cxN - 0.06;
    var y1 = cyN - 0.17;
    var x2 = cxN + 0.10;
    var y2 = cyN + 0.18;
    var x3 = cxN + xSpan;
    var y3 = cyN - 0.25;

    var steps = 56;
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var nx = cubicPt(x0, x1, x2, x3, u);
      var ny = cubicPt(y0, y1, y2, y3, u);
      var envelope = Math.sin(u * Math.PI);
      var rNorm = 0.034 + envelope * 0.080 + 0.008 * Math.sin(u * 19);
      stampTear(nx, ny, rNorm);
    }

    /* Upper-right & lower-left harmonic branch spurs framing telemetry callout windows */
    var upperSpurSteps = 14;
    for (var uIdx = 0; uIdx <= upperSpurSteps; uIdx += 1) {
      var uu = uIdx / upperSpurSteps;
      var ux = cxN + 0.03 + uu * (isDesktop ? 0.18 : 0.24);
      var uy = cyN - 0.10 - uu * 0.05;
      stampTear(ux, uy, 0.056 * (1 - uu * 0.22));
    }

    var lowerSpurSteps = 16;
    for (var k = 0; k <= lowerSpurSteps; k += 1) {
      var su = k / lowerSpurSteps;
      var sx = cxN - (isDesktop ? 0.16 : 0.22) + su * (isDesktop ? 0.21 : 0.30);
      var sy = cyN + 0.12 + su * 0.03;
      stampTear(sx, sy, 0.058 * (1 - su * 0.24));
    }
  }

  function resetSurface() {
    if (maskCtx) {
      maskCtx.clearRect(0, 0, MASK_W, MASK_H);
    }
    lastPt = null;
    seedInitialSCurveTear();
    veilDirty = true;
    updateTearPercentage();
  }

  function sweepRibbon() {
    var yBase = height * (0.30 + (currentReign % 3) * 0.14);
    addTearSegment(width * 0.18, yBase + 74, width * 0.54, yBase - 34);
    addTearSegment(width * 0.54, yBase - 34, width * 0.88, yBase + 48);
    updateTearPercentage();
  }

  function selectReign(idx) {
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
    }
    needsUpperRebuild = true;
    resetSurface();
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
    /* Leader vector from structural vertex to callout pill */
    ctx.strokeStyle = opts.leaderColor;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(opts.anchorX, opts.anchorY);
    ctx.lineTo(opts.elbowX, opts.elbowY);
    ctx.lineTo(opts.pillX + 10, opts.elbowY);
    ctx.stroke();

    drawVertexPin(opts.anchorX, opts.anchorY, opts.accentHex, opts.haloRgba, 2.2);

    /* Clean 100% opaque #090C10 callout pill drawn AFTER ribs so text is never occluded */
    fillRoundedPill(opts.pillX, opts.pillY, opts.pillW, opts.pillH, 6);
    ctx.fillStyle = "#090C10";
    ctx.fill();
    ctx.strokeStyle = opts.borderRgba;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    /* Left precision calibration accent bar */
    ctx.fillStyle = opts.accentHex;
    ctx.fillRect(opts.pillX + 1, opts.pillY + 6, 2.5, opts.pillH - 12);

    ctx.font = opts.font || "600 10.5px monospace";
    ctx.fillStyle = opts.line1Hex;
    ctx.fillText(opts.line1, opts.pillX + 10, opts.pillY + 17);
    ctx.fillStyle = opts.line2Hex;
    ctx.fillText(opts.line2, opts.pillX + 10, opts.pillY + 34);
  }

  function drawLowerObsidianSchematic(time) {
    var reign = REIGNS[currentReign];
    var focal = getFocalCenter();
    var cx = focal.cx;
    var cy = focal.cy;
    var rBase = Math.min(width, height) * 0.29;

    ctx.fillStyle = "#080B0F";
    ctx.fillRect(0, 0, width, height);

    /* Subtle radial CAD workbench back-illumination */
    var cadGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, rBase * 1.45);
    cadGlow.addColorStop(0, "rgba(46, 110, 134, 0.13)");
    cadGlow.addColorStop(0.62, "rgba(18, 52, 70, 0.05)");
    cadGlow.addColorStop(1, "rgba(8, 11, 15, 0)");
    ctx.fillStyle = cadGlow;
    ctx.fillRect(0, 0, width, height);

    /* Minor 20px + Major 60px architectural CAD blueprint grid */
    ctx.strokeStyle = "rgba(114, 199, 227, 0.045)";
    ctx.lineWidth = 1;
    for (var mx = 0; mx < width; mx += 20) {
      ctx.beginPath();
      ctx.moveTo(mx, 0);
      ctx.lineTo(mx, height);
      ctx.stroke();
    }
    for (var my = 0; my < height; my += 20) {
      ctx.beginPath();
      ctx.moveTo(0, my);
      ctx.lineTo(width, my);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(114, 199, 227, 0.13)";
    for (var gx = 0; gx < width; gx += 60) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }
    for (var gy = 0; gy < height; gy += 60) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    /* Animated harmonic stress isoline rings & 36 polar vernier ticks */
    for (var sr = 1; sr <= 3; sr += 1) {
      var pulseR = rBase * (0.46 + sr * 0.27) + Math.sin(time * 1.8 - sr) * 4.0;
      if (sr === 1) {
        ctx.setLineDash([4, 5]);
      }
      ctx.strokeStyle =
        sr === 2 ? "rgba(240, 188, 94, 0.30)" : "rgba(114, 199, 227, 0.22)";
      ctx.lineWidth = sr === 2 ? 1.25 : 0.95;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      if (sr === 1) {
        ctx.setLineDash([]);
      }
    }

    ctx.strokeStyle = "rgba(240, 188, 94, 0.36)";
    ctx.lineWidth = 1;
    for (var deg = 0; deg < 36; deg += 1) {
      var da = (deg / 36) * Math.PI * 2 + time * 0.1;
      var rIn = rBase * 1.24;
      var rOut = deg % 3 === 0 ? rBase * 1.33 : rBase * 1.28;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(da) * rIn, cy + Math.sin(da) * rIn);
      ctx.lineTo(cx + Math.cos(da) * rOut, cy + Math.sin(da) * rOut);
      ctx.stroke();
    }

    if (currentReign === 0) {
      /* Reign I: Museum-Grade Ti-6Al-4V CAD Wireframe, Vertebral Spine Axis Ticks & Translucent Stress Isolines */
      var spineTop = cy - rBase * 0.98;
      var spineBot = cy + rBase * 0.98;

      /* Dual paraspinal guide rails */
      ctx.strokeStyle = "rgba(114, 199, 227, 0.24)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx - 7, spineTop);
      ctx.lineTo(cx - 7, spineBot);
      ctx.moveTo(cx + 7, spineTop);
      ctx.lineTo(cx + 7, spineBot);
      ctx.stroke();

      /* Central dorsal vertebral spine axis */
      ctx.strokeStyle = "rgba(240, 188, 94, 0.62)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, spineTop - 8);
      ctx.lineTo(cx, spineBot + 8);
      ctx.stroke();

      /* Graduated vertebral spine axis vernier ticks */
      var tickStep = Math.max(7, Math.round(rBase * 0.048));
      var tickIdx = 0;
      for (var ty = spineTop; ty <= spineBot; ty += tickStep) {
        var isMajorTick = tickIdx % 3 === 0;
        var halfTick = isMajorTick ? 11.5 : 5.0;
        ctx.strokeStyle = isMajorTick
          ? "rgba(240, 188, 94, 0.58)"
          : "rgba(236, 232, 220, 0.30)";
        ctx.lineWidth = isMajorTick ? 1.05 : 0.8;
        ctx.beginPath();
        ctx.moveTo(cx - halfTick, ty);
        ctx.lineTo(cx + halfTick, ty);
        ctx.stroke();
        tickIdx += 1;
      }

      /* Precompute rib Bezier geometry for finite-element stress truss + wireframe */
      var ribGeom = [];
      for (var rib = -5; rib <= 5; rib += 1) {
        var ry = cy + rib * (rBase * 0.155);
        var normRib = Math.abs(rib) / 5.5;
        var span = rBase * (1.15 - normRib * normRib * 0.54);
        var flex = Math.sin(time * 1.55 + rib * 0.48) * 8.0;
        var arch = 20 + (1 - normRib) * 15;
        var ribDepth = 7.0 + (1 - normRib) * 4.0;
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

      /* Delicate inter-rib finite-element diagonal stress isoline web */
      ctx.strokeStyle = "rgba(114, 199, 227, 0.17)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (var rgIdx = 0; rgIdx < ribGeom.length - 1; rgIdx += 1) {
        var gA = ribGeom[rgIdx];
        var gB = ribGeom[rgIdx + 1];
        var aL28x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.26);
        var aL28y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.26);
        var bL28x = cubicPt(gB.lx, gB.c1x, gB.c2x, gB.rx, 0.26);
        var bL28y = cubicPt(gB.ly, gB.c1y, gB.c2y, gB.ry, 0.26);
        var aL14x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.14);
        var aL14y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.14);

        var aR72x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.74);
        var aR72y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.74);
        var bR72x = cubicPt(gB.lx, gB.c1x, gB.c2x, gB.rx, 0.74);
        var bR72y = cubicPt(gB.ly, gB.c1y, gB.c2y, gB.ry, 0.74);
        var aR86x = cubicPt(gA.lx, gA.c1x, gA.c2x, gA.rx, 0.86);
        var aR86y = cubicPt(gA.ly, gA.c1y, gA.c2y, gA.ry, 0.86);

        ctx.moveTo(aL28x, aL28y);
        ctx.lineTo(bL28x, bL28y);
        ctx.moveTo(aL14x, aL14y);
        ctx.lineTo(bL28x, bL28y);

        ctx.moveTo(aR72x, aR72y);
        ctx.lineTo(bR72x, bR72y);
        ctx.moveTo(aR86x, aR86y);
        ctx.lineTo(bR72x, bR72y);
      }
      ctx.stroke();

      /* Render translucent vector stress isoline envelopes + crisp 1.4px wireframe Bezier ribs + glowing vertex pins */
      for (var rIdx = 0; rIdx < ribGeom.length; rIdx += 1) {
        var g = ribGeom[rIdx];
        var isDatum = g.rib === 0;
        var isBone = !isDatum && Math.abs(g.rib) % 2 === 0;

        /* Subtle translucent crescent stress isoline fill between upper & lower cortical splines */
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

        /* Lower cortical CAD wireframe spline */
        ctx.strokeStyle = isDatum
          ? "rgba(240, 188, 94, 0.46)"
          : "rgba(114, 199, 227, 0.42)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(g.lx, g.ly);
        ctx.bezierCurveTo(g.lc1x, g.lc1y, g.lc2x, g.lc2y, g.rx, g.ry);
        ctx.stroke();

        /* Internal dashed neutral-axis stress isoline */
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

        /* Crisp 1.4px Bone / Cyan / Saffron primary wireframe Bezier rib */
        ctx.strokeStyle = isDatum ? "#F0BC5E" : isBone ? "#ECE8DC" : "#72C7E3";
        ctx.lineWidth = isDatum ? 1.7 : 1.4;
        ctx.beginPath();
        ctx.moveTo(g.lx, g.ly);
        ctx.bezierCurveTo(g.c1x, g.c1y, g.c2x, g.c2y, g.rx, g.ry);
        ctx.stroke();

        /* Glowing vertex pins (each circle isolated in its own beginPath so zero triangles fill!) */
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

        /* Quarter-arch strain-gauge micro-pins */
        var qLx = cubicPt(g.lx, g.c1x, g.c2x, g.rx, 0.26);
        var qLy = cubicPt(g.ly, g.c1y, g.c2y, g.ry, 0.26);
        var qRx = cubicPt(g.lx, g.c1x, g.c2x, g.rx, 0.74);
        var qRy = cubicPt(g.ly, g.c1y, g.c2y, g.ry, 0.74);
        ctx.fillStyle = "#72C7E3";
        ctx.beginPath();
        ctx.arc(qLx, qLy, 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(qRx, qRy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (currentReign === 1) {
      /* Reign II: Dual Co-Movement Phase Lock Envelopes & Kinematic Linkage */
      for (var ring = 1; ring <= 5; ring += 1) {
        var rr = rBase * (0.28 + ring * 0.17);
        if (ring === 3) {
          ctx.fillStyle = "rgba(114, 199, 227, 0.10)";
          ctx.beginPath();
          ctx.arc(cx - 58, cy, rr * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(240, 188, 94, 0.09)";
          ctx.beginPath();
          ctx.arc(cx + 58, cy, rr * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = ring % 3 === 0 ? "#ECE8DC" : ring % 2 === 0 ? "#72C7E3" : "#F284AE";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx - 58, cy, rr * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 58, cy, rr * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }
      var px = cx + Math.cos(time * 1.4) * 62;
      var py = cy + Math.sin(time * 1.4) * 62;
      var qx = cx - (px - cx);
      var qy = cy - (py - cy);

      ctx.fillStyle = "rgba(240, 188, 94, 0.12)";
      ctx.beginPath();
      ctx.moveTo(cx - 58, cy);
      ctx.lineTo(px, py);
      ctx.lineTo(cx + 58, cy);
      ctx.lineTo(qx, qy);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#F0BC5E";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      drawVertexPin(cx - 58, cy, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
      drawVertexPin(cx + 58, cy, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
      drawVertexPin(px, py, "#F0BC5E", "rgba(240, 188, 94, 0.26)", 2.6);
      drawVertexPin(qx, qy, "#ECE8DC", "rgba(236, 232, 220, 0.24)", 2.4);
    } else if (currentReign === 2) {
      /* Reign III: Optical Prism Dispersion Cones & 470-940nm Wavefronts */
      var apexX = cx;
      var apexY = cy - rBase * 0.82;
      var baseLX = cx - rBase * 0.76;
      var baseRX = cx + rBase * 0.76;
      var baseY = cy + rBase * 0.62;

      ctx.fillStyle = "rgba(114, 199, 227, 0.12)";
      ctx.beginPath();
      ctx.moveTo(apexX, apexY);
      ctx.lineTo(baseLX, baseY);
      ctx.lineTo(baseRX, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      var rayColors = ["#F284AE", "#F0BC5E", "#ECE8DC", "#72C7E3", "#2E6E86"];
      for (var rc = 0; rc < rayColors.length; rc += 1) {
        var outY = cy - 68 + rc * 32 + Math.sin(time * 1.5 + rc) * 8;
        ctx.strokeStyle = rayColors[rc];
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(cx - rBase * 1.35, cy + 20);
        ctx.lineTo(cx - 32, cy - 10);
        ctx.lineTo(cx + rBase * 1.35, outY);
        ctx.stroke();
      }

      drawVertexPin(apexX, apexY, "#ECE8DC", "rgba(236, 232, 220, 0.24)", 2.4);
      drawVertexPin(baseLX, baseY, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
      drawVertexPin(baseRX, baseY, "#72C7E3", "rgba(114, 199, 227, 0.24)", 2.4);
      drawVertexPin(cx - 32, cy - 10, "#F0BC5E", "rgba(240, 188, 94, 0.28)", 2.6);
    } else {
      /* Reign IV: 5-Level SHA-384 Binary Merkle Tree + Golden Botanical Lattice */
      var levels = 5;
      for (var lv = 0; lv < levels; lv += 1) {
        var count = Math.pow(2, lv);
        var ly = cy - rBase * 0.82 + lv * (rBase * 0.41);
        for (var n = 0; n < count; n += 1) {
          var nx = cx - rBase * 1.05 + ((n + 0.5) / count) * (rBase * 2.1);
          if (lv < levels - 1) {
            var nextY = cy - rBase * 0.82 + (lv + 1) * (rBase * 0.41);
            var childL = cx - rBase * 1.05 + ((n * 2 + 0.5) / (count * 2)) * (rBase * 2.1);
            var childR = cx - rBase * 1.05 + ((n * 2 + 1.5) / (count * 2)) * (rBase * 2.1);
            ctx.strokeStyle = "rgba(114, 199, 227, 0.56)";
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(nx, ly);
            ctx.lineTo(childL, nextY);
            ctx.moveTo(nx, ly);
            ctx.lineTo(childR, nextY);
            ctx.stroke();
          }
          var nodeHex = lv === 0 ? "#F284AE" : lv % 2 === 0 ? "#ECE8DC" : "#F0BC5E";
          var nodeHalo = lv === 0 ? "rgba(242, 132, 174, 0.26)" : "rgba(240, 188, 94, 0.22)";
          drawVertexPin(nx, ly, nodeHex, nodeHalo, lv === 0 ? 3.2 : 2.1);
        }
      }
    }

    /* Clean opaque #090C10 Vernier & Z3 Witness callout pills drawn LAST so telemetry is 100% crisp and unoccluded */
    var compact = width < 640;
    var topPillW = compact ? 188 : 238;
    var topPillH = compact ? 40 : 44;
    var topPillX = compact
      ? Math.round(cx - topPillW * 0.44)
      : Math.min(width - topPillW - 24, cx + rBase * 0.16);
    var topPillY = compact
      ? Math.round(cy - rBase * 0.44)
      : Math.max(92, cy - rBase * 0.52);

    drawCalloutPill({
      anchorX: cx + rBase * 0.06,
      anchorY: cy - rBase * 0.20,
      elbowX: topPillX - 6,
      elbowY: topPillY + topPillH * 0.5,
      pillX: topPillX,
      pillY: topPillY,
      pillW: topPillW,
      pillH: topPillH,
      leaderColor: "rgba(114, 199, 227, 0.68)",
      accentHex: "#72C7E3",
      haloRgba: "rgba(114, 199, 227, 0.28)",
      borderRgba: "rgba(114, 199, 227, 0.48)",
      font: compact ? "600 8.8px monospace" : "600 10.5px monospace",
      line1: compact ? "VERNIER // X+184.2 Y-42.8" : "VERNIER // X+184.2MM Y-042.8MM",
      line1Hex: "#F0BC5E",
      line2: compact ? reign.witnessHex.slice(0, 26) : reign.witnessHex,
      line2Hex: "#72C7E3"
    });

    var botPillW = compact ? 198 : 332;
    var botPillH = compact ? 40 : 44;
    var botPillX = compact
      ? Math.round(cx - botPillW * 0.54)
      : Math.max(24, cx - rBase * 0.96);
    var botPillY = compact
      ? Math.round(cy + rBase * 0.14)
      : Math.min(height - 128, cy + rBase * 0.30);

    drawCalloutPill({
      anchorX: cx - rBase * 0.14,
      anchorY: cy + rBase * 0.04,
      elbowX: botPillX + botPillW * 0.5,
      elbowY: botPillY - 6,
      pillX: botPillX,
      pillY: botPillY,
      pillW: botPillW,
      pillH: botPillH,
      leaderColor: "rgba(240, 188, 94, 0.68)",
      accentHex: "#F0BC5E",
      haloRgba: "rgba(240, 188, 94, 0.28)",
      borderRgba: "rgba(240, 188, 94, 0.46)",
      font: compact ? "600 8.8px monospace" : "600 10.5px monospace",
      line1: compact ? reign.specCode.slice(0, 28) : reign.specCode,
      line1Hex: "#F0BC5E",
      line2: compact ? "PROOF 0x004F:A8C1 // PARITY_OK" : "PROOF_ADDR 0x004F:A8C1 // DET_PARITY_OK",
      line2Hex: "#ECE8DC"
    });
  }

  /* Bind interactions */
  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    if (lastPt) {
      addTearSegment(lastPt.x, lastPt.y, x, y);
    } else {
      stampTear(x / width, y / height, 0.048);
    }
    lastPt = { x: x, y: y };
    frameCounter += 1;
    if (frameCounter % 8 === 0) {
      updateTearPercentage();
    }
  });

  canvas.addEventListener("pointerdown", function (e) {
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    stampTear(x / width, y / height, 0.074);
    lastPt = { x: x, y: y };
    updateTearPercentage();
  });

  canvas.addEventListener("pointerleave", function () {
    lastPt = null;
  });

  for (var rb = 0; rb < reignBtns.length; rb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        selectReign(Number(btn.getAttribute("data-reign")));
      });
    })(reignBtns[rb]);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetSurface);
  }
  if (sweepBtn) {
    sweepBtn.addEventListener("click", sweepRibbon);
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      selectReign(currentReign + 1);
    });
  }

  /* Keyboard shortcuts: 1..4 switch Reign I..IV; R or Space resets torn surface (when not in an input) */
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
      selectReign(Number(key) - 1);
    } else if (key === "r" || key === "R") {
      resetSurface();
    } else if (key === " " || e.code === "Space") {
      var isOtherControl =
        tag === "A" ||
        (tag === "BUTTON" &&
          active.id !== "sovereignResetBtn" &&
          !active.hasAttribute("data-reign"));
      if (!isOtherControl) {
        e.preventDefault();
        resetSurface();
      }
    }
  });

  resizeStage();
  window.addEventListener("resize", function () {
    resizeStage();
    resetSurface();
  });
  resetSurface();

  var clock = 0;
  function renderFrame() {
    clock += 0.018;
    if (needsUpperRebuild) {
      buildUpperChiaroscuro();
    }
    if (veilDirty) {
      rebuildCompositeAndDeckle();
    }

    drawLowerObsidianSchematic(clock);
    ctx.drawImage(veilCanvas, 0, 0);
    ctx.drawImage(rimCanvas, 0, 0);

    window.requestAnimationFrame(renderFrame);
  }

  renderFrame();
})();
