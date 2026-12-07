/* ==========================================================================
   nuclide-research.com/atelier-lens/lens.js
   Exhibition No. 02 - The Lens (Mineral Teal Halftone Tall-Scroll & Doublet Loupe)
   - 380vh 5-chapter rotated halftone scroll scene on #2E6E86 Mineral Teal
   - Perimeter #090B0E HUD controls (> 14:1 contrast, max-width 360px)
   - Millimeter Vernier ruler ticks & live cursor tracking along all stage edges
   - Live 220px circular optical doublet magnifier loupe (2.2x / 3.5x) with
     spring-interpolated cursor inertia, #72C7E3 inner chromatic aberration rim,
     and #F0BC5E outer brass vernier ring resolving fine copperplate engraving
   - Keyboard: 1..5 chapter shortcuts | L or + toggle 2.2x / 3.5x magnification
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
  var kickerEl = document.getElementById("lensChapterKicker");
  var summaryEl = document.getElementById("lensChapterSummary");
  var telemetryEl = document.getElementById("lensTelemetry");
  var zoomBtn = document.getElementById("lensZoomBtn");
  var chapterBtns = document.querySelectorAll("[data-lens-chapter]");

  var LOUPE_DIAMETER = 220;
  var LOUPE_RADIUS = LOUPE_DIAMETER * 0.5;

  var CHAPTERS = [
    {
      index: 0,
      code: "01",
      plateKey: "roses",
      pitch: 16,
      angleDeg: 15,
      title: "Porcelain Rose Amplitude Matrix",
      summary:
        "Chapter 01: 16px Mineral Teal halftone screen over Porcelain Roses. Glide the 220px optical doublet loupe to resolve copperplate petal hatching; press L, +, or click for 3.5x."
    },
    {
      index: 1,
      code: "02",
      plateKey: "prisms",
      pitch: 14,
      angleDeg: 28,
      title: "Refractive Caustic Dispersion",
      summary:
        "Chapter 02: 14px rotated 28-degree halftone lattice across Optical Prisms. Inspect specular caustic beams inside the 220px achromatic doublet magnifier (Keys 1-5, L/+)."
    },
    {
      index: 2,
      code: "03",
      plateKey: "copperCorset",
      pitch: 12,
      angleDeg: 42,
      title: "Botanical Lattice & Structural Ribs",
      summary:
        "Chapter 03: 12px screen lineature uniting botanical copperplate flora with structural rib geometry. Press L or + to toggle 3.5x power and inspect micro-engraved intersections."
    },
    {
      index: 3,
      code: "04",
      plateKey: "hands",
      pitch: 11,
      angleDeg: 58,
      title: "Co-Movement Harmonic Moire",
      summary:
        "Chapter 04: 11px dual-axis halftone screen over Co-Movement Study, contrasting macro Mineral Teal restraint with crisp line engraving under the 220px doublet lens."
    },
    {
      index: 4,
      code: "05",
      plateKey: "portrait",
      pitch: 10,
      angleDeg: 72,
      title: "Zoe Portrait Focal Convergence",
      summary:
        "Chapter 05: 10px Sovereign Focal Plane converging on the archival portrait plate with spring-damped brass vernier tracking and sub-millimeter coordinate readout."
    }
  ];

  var GRID_W = 128;
  var GRID_H = 92;
  var platesData = Object.create(null);
  var rawImages = Object.create(null);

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
          var v = ((0.299 * raw[idx] + 0.587 * raw[idx + 1] + 0.114 * raw[idx + 2]) / 255) * alpha;
          var u = (c + 0.5 - ox) / Math.max(1, dw);
          var w = (r + 0.5 - oy) / Math.max(1, dh);
          if (u <= 0 || u >= 1 || w <= 0 || w >= 1) {
            lum[i] = 0;
          } else {
            var fade = smoothstep01(Math.min(u, 1 - u) / 0.08) * smoothstep01(Math.min(w, 1 - w) / 0.08);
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
  var velX = 0;
  var velY = 0;
  var SPRING_K = 0.145;
  var SPRING_DAMP = 0.74;
  var backdropDirty = true;
  var needsRedraw = true;

  var backdropCanvas = document.createElement("canvas");
  var backdropCtx = backdropCanvas.getContext("2d");

  function loadPlate(key, uri) {
    if (!uri || typeof window.Image !== "function") return;
    var im = new window.Image();
    im.onload = function () {
      rawImages[key] = im;
      var grid = sampleLuminanceGrid(im);
      if (grid) {
        platesData[key] = grid;
      }
      backdropDirty = true;
      needsRedraw = true;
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

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function computeStageRect() {
    var stageW = Math.min(width * 0.66, 780);
    var stageH = Math.min(height * 0.74, 590);
    if (width < 960) {
      stageW = width * 0.84;
      stageH = height * 0.66;
    }
    var ox = (width - stageW) * 0.5;
    var oy = (height - stageH) * 0.52;
    return { stageW: stageW, stageH: stageH, ox: ox, oy: oy };
  }

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(460, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    backdropCanvas.width = Math.round(width * dpr);
    backdropCanvas.height = Math.round(height * dpr);
    if (backdropCtx) {
      backdropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    if (targetLoupeX > width || targetLoupeY > height) {
      targetLoupeX = width * 0.5;
      targetLoupeY = width < 760 ? height * 0.61 : height * 0.52;
      loupeX = targetLoupeX;
      loupeY = targetLoupeY;
      velX = 0;
      velY = 0;
    }
    backdropDirty = true;
    needsRedraw = true;
    renderLensScene();
  }

  function setChapter(idx) {
    var clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    if (clamped === activeChapter && kickerEl && kickerEl.getAttribute("data-init") === "1") {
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
    updateTelemetry();
    backdropDirty = true;
    needsRedraw = true;
  }

  function toggleMagnification() {
    magnification = magnification < 3.0 ? 3.5 : 2.2;
    if (prefersReducedMotion()) {
      currentMag = magnification;
      magVel = 0;
    }
    var high = magnification > 3.0;
    if (zoomBtn) {
      zoomBtn.classList.toggle("is-active", high);
      zoomBtn.setAttribute("aria-pressed", high ? "true" : "false");
      zoomBtn.textContent = "Loupe: " + magnification.toFixed(1) + "x";
    }
    updateTelemetry();
    needsRedraw = true;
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
      LOUPE_DIAMETER +
      "PX \u00b7 MAG " +
      magnification.toFixed(1) +
      "X \u00b7 PITCH " +
      ch.pitch +
      "PX \u00b7 X " +
      pad4(loupeX) +
      " Y " +
      pad4(loupeY);
  }

  /* Bilinear luminance sampling for silky rotated halftone modulation */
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

  function drawStaticVernierRails(targetCtx) {
    targetCtx.save();
    targetCtx.fillStyle = "rgba(9, 15, 21, 0.44)";
    targetCtx.fillRect(0, 0, width, 16);
    targetCtx.fillRect(0, height - 16, width, 16);
    targetCtx.fillRect(0, 16, 16, height - 32);
    targetCtx.fillRect(width - 16, 16, 16, height - 32);

    targetCtx.strokeStyle = "rgba(236, 232, 220, 0.44)";
    targetCtx.fillStyle = "rgba(236, 232, 220, 0.74)";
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

  function rebuildBackdrop() {
    var bctx = backdropCtx || ctx;
    var ch = CHAPTERS[activeChapter];

    /* Mineral Teal gallery ground */
    var bgGrad = bctx.createRadialGradient(
      width * 0.5,
      height * 0.52,
      40,
      width * 0.5,
      height * 0.52,
      Math.max(width, height) * 0.66
    );
    bgGrad.addColorStop(0, "#347C97");
    bgGrad.addColorStop(0.64, "#2E6E86");
    bgGrad.addColorStop(1, "#1D4D5F");
    bctx.fillStyle = bgGrad;
    bctx.fillRect(0, 0, width, height);

    /* Subtle architectural coordinate hairlines */
    bctx.strokeStyle = "rgba(236, 232, 220, 0.08)";
    bctx.lineWidth = 1;
    for (var gx = 64; gx < width; gx += 96) {
      bctx.beginPath();
      bctx.moveTo(gx, 0);
      bctx.lineTo(gx, height);
      bctx.stroke();
    }
    for (var gy = 64; gy < height; gy += 96) {
      bctx.beginPath();
      bctx.moveTo(0, gy);
      bctx.lineTo(width, gy);
      bctx.stroke();
    }

    /* Rotated Mineral Teal halftone screen matching chapter angleDeg & pitch */
    var sr = computeStageRect();
    var pitch = ch.pitch;
    var rad = (ch.angleDeg * Math.PI) / 180;
    var cosA = Math.cos(rad);
    var sinA = Math.sin(rad);
    var cx0 = width * 0.5;
    var cy0 = height * 0.52;
    var halfDiag = Math.hypot(width, height) * 0.54;
    var maxR = pitch * 0.46;

    for (var v = -halfDiag; v <= halfDiag; v += pitch) {
      for (var u = -halfDiag; u <= halfDiag; u += pitch) {
        var x = cx0 + u * cosA - v * sinA;
        var y = cy0 + u * sinA + v * cosA;
        if (x < 18 || x > width - 18 || y < 18 || y > height - 18) continue;

        var inPlate =
          x >= sr.ox && x <= sr.ox + sr.stageW && y >= sr.oy && y <= sr.oy + sr.stageH;
        var lum = 0.09;
        if (inPlate) {
          lum = getLuminanceAt(ch.plateKey, (x - sr.ox) / sr.stageW, (y - sr.oy) / sr.stageH);
        }

        if (lum > 0.17) {
          var rBone = Math.max(1.0, lum * maxR);
          bctx.fillStyle = lum > 0.76 ? "#FAF7EE" : "rgba(236, 232, 220, 0.93)";
          bctx.beginPath();
          bctx.arc(x, y, rBone, 0, Math.PI * 2);
          bctx.fill();
        } else {
          var rInk = Math.max(0.85, (0.25 - lum) * maxR * 0.80);
          bctx.fillStyle = "rgba(9, 11, 14, 0.44)";
          bctx.beginPath();
          bctx.arc(x, y, rInk, 0, Math.PI * 2);
          bctx.fill();
        }
      }
    }

    drawStaticVernierRails(bctx);
    backdropDirty = false;
  }

  function drawDynamicVernierPointers() {
    ctx.save();
    ctx.strokeStyle = "#F0BC5E";
    ctx.fillStyle = "#F0BC5E";
    ctx.lineWidth = 1.9;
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

  function renderLensScene() {
    if (backdropDirty) {
      rebuildBackdrop();
    }
    if (backdropCtx) {
      ctx.drawImage(backdropCanvas, 0, 0, width, height);
    }

    drawDynamicVernierPointers();

    var ch = CHAPTERS[activeChapter];
    var sr = computeStageRect();
    var R = LOUPE_RADIUS;

    /* ======================================================================
       LIVE 220PX CIRCULAR OPTICAL DOUBLET MAGNIFIER LOUPE (R = 110PX)
       - Spring-interpolated cursor inertia (velX, velY) & zoom focus
       - Subtle chromatic aberration inner rim (#72C7E3)
       - Precision #F0BC5E outer brass vernier ring & 72 degree graduations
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
    shadowGrad.addColorStop(0, "rgba(5, 8, 11, 0.52)");
    shadowGrad.addColorStop(0.55, "rgba(5, 8, 11, 0.24)");
    shadowGrad.addColorStop(1, "rgba(5, 8, 11, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(loupeX + 4, loupeY + 9, R + 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R, 0, Math.PI * 2);
    ctx.clip();

    /* Deep copperplate obsidian aperture ground */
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

      /* Subtle optical doublet lateral dispersion whisper before primary crisp plate */
      var abShift = currentMag > 2.8 ? 1.8 : 1.3;
      ctx.globalAlpha = 0.22;
      ctx.drawImage(rawImg, magX - abShift, magY - abShift * 0.6, magW, magH);
      ctx.globalAlpha = 1;
      ctx.drawImage(rawImg, magX, magY, magW, magH);
    } else {
      /* Procedural copperplate rosette fallback prior to image decode */
      ctx.strokeStyle = "rgba(236, 232, 220, 0.58)";
      ctx.lineWidth = 1.1;
      for (var pr = 12; pr < R * 1.4; pr += 8) {
        ctx.beginPath();
        ctx.arc(
          loupeX + (width * 0.5 - loupeX) * (currentMag - 1),
          loupeY + (height * 0.52 - loupeY) * (currentMag - 1),
          pr * (currentMag * 0.45),
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
    }

    /* Fine copperplate cross-hatching engraving lines inside the optical doublet */
    var hatchStep = currentMag > 2.85 ? 3.4 : 4.5;
    var radAngle = (ch.angleDeg * Math.PI) / 180;
    ctx.save();
    ctx.translate(loupeX, loupeY);
    ctx.rotate(radAngle);
    ctx.strokeStyle = "rgba(240, 188, 94, 0.23)";
    ctx.lineWidth = 0.8;
    for (var hl = -R; hl <= R; hl += hatchStep) {
      ctx.beginPath();
      ctx.moveTo(-R, hl);
      ctx.lineTo(R, hl);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(114, 199, 227, 0.17)";
    for (var vl = -R; vl <= R; vl += hatchStep * 2) {
      ctx.beginPath();
      ctx.moveTo(vl, -R);
      ctx.lineTo(vl, R);
      ctx.stroke();
    }
    ctx.restore();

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
    domeGrad.addColorStop(0, "rgba(250, 247, 238, 0.13)");
    domeGrad.addColorStop(0.38, "rgba(250, 247, 238, 0.02)");
    domeGrad.addColorStop(0.84, "rgba(9, 13, 18, 0.06)");
    domeGrad.addColorStop(0.95, "rgba(114, 199, 227, 0.22)");
    domeGrad.addColorStop(1, "rgba(114, 199, 227, 0.42)");
    ctx.fillStyle = domeGrad;
    ctx.fillRect(loupeX - R, loupeY - R, R * 2, R * 2);

    /* Precision optical stadia crosshair */
    ctx.strokeStyle = "rgba(240, 188, 94, 0.80)";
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

    ctx.strokeStyle = "rgba(114, 199, 227, 0.52)";
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, 13, 0, Math.PI * 2);
    ctx.stroke();

    /* High-contrast in-lens telemetry plaque */
    ctx.fillStyle = "rgba(9, 11, 14, 0.92)";
    ctx.fillRect(loupeX - 68, loupeY + 64, 136, 22);
    ctx.strokeStyle = "rgba(114, 199, 227, 0.36)";
    ctx.lineWidth = 1;
    ctx.strokeRect(loupeX - 68, loupeY + 64, 136, 22);
    ctx.fillStyle = "#ECE8DC";
    ctx.font = "600 10.5px monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      magnification.toFixed(1) + "X \u00b7 " + pad4(loupeX) + "," + pad4(loupeY),
      loupeX,
      loupeY + 79
    );
    ctx.textAlign = "start";
    ctx.restore();

    /* ======================================================================
       ACHROMATIC DOUBLET BEZEL:
       - Subtle #72C7E3 inner chromatic aberration rim
       - Machined #090B0E obsidian barrel
       - #F0BC5E outer brass vernier ring & 72 degree ticks
       ====================================================================== */
    ctx.save();

    /* Machined obsidian barrel housing */
    ctx.strokeStyle = "#090B0E";
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 2, 0, Math.PI * 2);
    ctx.stroke();

    /* Inner subtle chromatic aberration doublet rim (#72C7E3) */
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

    /* Archival bone seating ring */
    ctx.strokeStyle = "rgba(236, 232, 220, 0.82)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 0.4, 0, Math.PI * 2);
    ctx.stroke();

    /* Outer #F0BC5E brass vernier ring */
    ctx.strokeStyle = "#F0BC5E";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 5.2, 0, Math.PI * 2);
    ctx.stroke();

    /* 72 graduated brass vernier ticks around the optical mount */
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
    if (card && typeof card.scrollIntoView === "function") {
      card.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "center"
      });
    }
  }

  /* Pointer & Click Interactions */
  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    targetLoupeX = Math.max(20, Math.min(width - 20, e.clientX - rect.left));
    targetLoupeY = Math.max(20, Math.min(height - 20, e.clientY - rect.top));
    needsRedraw = true;
  });

  canvas.addEventListener("click", function () {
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
      if (Date.now() < programmaticScrollUntil) return;
      var rect = runway.getBoundingClientRect();
      var scrollable = Math.max(1, rect.height - (window.innerHeight || 760));
      var progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
      var idx = Math.floor(progress * CHAPTERS.length);
      setChapter(idx);
    },
    { passive: true }
  );

  resizeCanvas();
  targetLoupeX = width * 0.5;
  targetLoupeY = width < 760 ? height * 0.61 : height * 0.52;
  loupeX = targetLoupeX;
  loupeY = targetLoupeY;
  setChapter(0);
  window.addEventListener("resize", resizeCanvas);

  function animateLens() {
    var dx = targetLoupeX - loupeX;
    var dy = targetLoupeY - loupeY;
    var dm = magnification - currentMag;

    if (prefersReducedMotion()) {
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 || Math.abs(dm) > 0.01) {
        loupeX = targetLoupeX;
        loupeY = targetLoupeY;
        currentMag = magnification;
        velX = 0;
        velY = 0;
        magVel = 0;
        updateTelemetry();
        needsRedraw = true;
      }
    } else {
      /* 2nd-order spring-interpolated cursor inertia & rack-focus zoom */
      velX = (velX + dx * SPRING_K) * SPRING_DAMP;
      velY = (velY + dy * SPRING_K) * SPRING_DAMP;
      magVel = (magVel + dm * 0.18) * 0.72;

      if (
        Math.abs(dx) > 0.08 ||
        Math.abs(dy) > 0.08 ||
        Math.abs(velX) > 0.05 ||
        Math.abs(velY) > 0.05 ||
        Math.abs(dm) > 0.004 ||
        Math.abs(magVel) > 0.004
      ) {
        loupeX += velX;
        loupeY += velY;
        currentMag += magVel;
        updateTelemetry();
        needsRedraw = true;
      } else {
        loupeX = targetLoupeX;
        loupeY = targetLoupeY;
        currentMag = magnification;
        velX = 0;
        velY = 0;
        magVel = 0;
      }
    }

    if (needsRedraw || backdropDirty) {
      renderLensScene();
      needsRedraw = false;
    }
    window.requestAnimationFrame(animateLens);
  }

  animateLens();
})();
