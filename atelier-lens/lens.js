/* ==========================================================================
   nuclide-research.com/atelier-lens/lens.js
   Exhibition No. 02 - The Lens (Mineral Teal Halftone Tall-Scroll & Optical Loupe)
   - 380vh 5-chapter scroll scene on #2E6E86 Mineral Teal
   - Solid #090B0E HUD controls (> 14:1 contrast)
   - Live 200px circular optical cursor magnifier loupe (2.2x / click for 3.5x)
     resolving fine copperplate engraving & vernier coordinates inside halftone dots
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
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

  var CHAPTERS = [
    {
      index: 0,
      code: "01",
      plateKey: "roses",
      pitch: 16,
      angleDeg: 15,
      title: "Porcelain Rose Amplitude Matrix",
      summary:
        "Chapter 01: 16px Mineral Teal halftone screen over Porcelain Roses. Glide the 200px optical loupe to resolve fine copperplate petal hatching; click for 3.5x optical power."
    },
    {
      index: 1,
      code: "02",
      plateKey: "prisms",
      pitch: 14,
      angleDeg: 28,
      title: "Refractive Caustic Dispersion",
      summary:
        "Chapter 02: 14px rotated halftone lattice across Optical Prisms & Caustics. Inspect specular caustic beams and vernier reticle coordinates inside the 200px magnifier."
    },
    {
      index: 2,
      plateKey: "copperCorset",
      code: "03",
      pitch: 12,
      angleDeg: 42,
      title: "Botanical Lattice & Structural Ribs",
      summary:
        "Chapter 03: 12px screen lineature uniting botanical copperplate flora with structural rib geometry. Toggle 3.5x power to inspect micro-engraved intersections."
    },
    {
      index: 3,
      code: "04",
      plateKey: "hands",
      pitch: 11,
      angleDeg: 58,
      title: "Co-Movement Harmonic Moire",
      summary:
        "Chapter 04: 11px dual-axis halftone screen over Co-Movement Study, contrasting macro Mineral Teal restraint with crisp line engraving under the lens."
    },
    {
      index: 4,
      code: "05",
      plateKey: "portrait",
      pitch: 10,
      angleDeg: 72,
      title: "Zoe Portrait Focal Convergence",
      summary:
        "Chapter 05: 10px Sovereign Focal Plane converging on the archival portrait plate with sub-pixel optical coordinate readout."
    }
  ];

  var GRID_W = 112;
  var GRID_H = 80;
  var platesData = Object.create(null);
  var rawImages = Object.create(null);

  function sampleLuminanceGrid(img) {
    try {
      var off = document.createElement("canvas");
      off.width = GRID_W;
      off.height = GRID_H;
      var octx = off.getContext("2d");
      if (!octx) return null;
      octx.fillStyle = "#090B0E";
      octx.fillRect(0, 0, GRID_W, GRID_H);

      var iw = img.naturalWidth || img.width || GRID_W;
      var ih = img.naturalHeight || img.height || GRID_H;
      var scale = Math.min(GRID_W / iw, GRID_H / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      octx.drawImage(img, (GRID_W - dw) * 0.5, (GRID_H - dh) * 0.5, dw, dh);

      var raw = octx.getImageData(0, 0, GRID_W, GRID_H).data;
      var lum = new Float32Array(GRID_W * GRID_H);
      for (var i = 0; i < GRID_W * GRID_H; i += 1) {
        var idx = i * 4;
        lum[i] = (0.299 * raw[idx] + 0.587 * raw[idx + 1] + 0.114 * raw[idx + 2]) / 255;
      }
      return lum;
    } catch (_err) {
      return null;
    }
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

  var activeChapter = 0;
  var magnification = 2.2;
  var width = 1280;
  var height = 760;
  var loupeX = 640;
  var loupeY = 380;
  var targetLoupeX = 640;
  var targetLoupeY = 380;
  var needsRedraw = true;

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(460, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (targetLoupeX > width || targetLoupeY > height) {
      targetLoupeX = width * 0.48;
      targetLoupeY = height * 0.52;
    }
    needsRedraw = true;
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
    needsRedraw = true;
  }

  function toggleMagnification() {
    magnification = magnification < 3.0 ? 3.5 : 2.2;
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

  function updateTelemetry() {
    if (!telemetryEl) return;
    var ch = CHAPTERS[activeChapter];
    telemetryEl.textContent =
      "LOUPE 200PX \u00b7 MAG " +
      magnification.toFixed(1) +
      "X \u00b7 PITCH " +
      ch.pitch +
      "PX \u00b7 X " +
      pad4(loupeX) +
      " Y " +
      pad4(loupeY);
  }

  function getLuminanceAt(plateKey, nx, ny) {
    var grid = platesData[plateKey];
    if (grid) {
      var gx = Math.max(0, Math.min(GRID_W - 1, Math.floor(nx * GRID_W)));
      var gy = Math.max(0, Math.min(GRID_H - 1, Math.floor(ny * GRID_H)));
      return grid[gy * GRID_W + gx];
    }
    /* Procedural fallback rosette */
    var dx = nx - 0.5;
    var dy = ny - 0.5;
    var r = Math.hypot(dx, dy);
    var a = Math.atan2(dy, dx);
    return Math.max(0.05, Math.min(0.95, 0.55 - r * 0.9 + 0.25 * Math.cos(a * 6 + r * 14)));
  }

  function renderLensScene() {
    var ch = CHAPTERS[activeChapter];
    /* Mineral Teal gallery ground */
    ctx.fillStyle = "#2E6E86";
    ctx.fillRect(0, 0, width, height);

    /* Subtle architectural coordinate hairlines */
    ctx.strokeStyle = "rgba(236, 232, 220, 0.09)";
    ctx.lineWidth = 1;
    for (var gx = 64; gx < width; gx += 96) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }

    /* Macro procedural halftone matrix */
    var pitch = ch.pitch;
    var stageW = Math.min(width * 0.78, 920);
    var stageH = Math.min(height * 0.76, 620);
    var ox = (width - stageW) * 0.44;
    if (width < 900) {
      ox = (width - stageW) * 0.5;
    }
    var oy = (height - stageH) * 0.54;

    for (var y = pitch * 0.5; y < height; y += pitch) {
      for (var x = pitch * 0.5; x < width; x += pitch) {
        var inPlate = x >= ox && x <= ox + stageW && y >= oy && y <= oy + stageH;
        var lum = 0.14;
        if (inPlate) {
          lum = getLuminanceAt(ch.plateKey, (x - ox) / stageW, (y - oy) / stageH);
        }
        var maxR = pitch * 0.46;
        if (lum > 0.2) {
          var rBone = Math.max(1.0, lum * maxR);
          ctx.fillStyle = "rgba(236, 232, 220, 0.9)";
          ctx.beginPath();
          ctx.arc(x, y, rBone, 0, Math.PI * 2);
          ctx.fill();
        } else {
          var rInk = Math.max(0.9, (0.28 - lum) * maxR * 0.85);
          ctx.fillStyle = "rgba(9, 11, 14, 0.52)";
          ctx.beginPath();
          ctx.arc(x, y, rInk, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    /* ======================================================================
       LIVE 200PX CIRCULAR OPTICAL CURSOR MAGNIFIER LOUPE (R = 100PX)
       ====================================================================== */
    var R = 100;
    ctx.save();
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R, 0, Math.PI * 2);
    ctx.clip();

    /* Warm copperplate obsidian interior */
    ctx.fillStyle = "#0B0F14";
    ctx.fillRect(loupeX - R, loupeY - R, R * 2, R * 2);

    var rawImg = rawImages[ch.plateKey];
    if (rawImg) {
      var iw = rawImg.naturalWidth || rawImg.width || 620;
      var ih = rawImg.naturalHeight || rawImg.height || 460;
      var fitScale = Math.min(stageW / iw, stageH / ih);
      var drawW = iw * fitScale;
      var drawH = ih * fitScale;
      var drawX = ox + (stageW - drawW) * 0.5;
      var drawY = oy + (stageH - drawH) * 0.5;

      /* Magnify around (loupeX, loupeY) by 2.2x or 3.5x */
      var magX = loupeX + (drawX - loupeX) * magnification;
      var magY = loupeY + (drawY - loupeY) * magnification;
      ctx.drawImage(rawImg, magX, magY, drawW * magnification, drawH * magnification);
    }

    /* Fine copperplate cross-hatching engraving lines inside the optical lens */
    var hatchStep = magnification > 3 ? 3.5 : 4.5;
    var radAngle = (ch.angleDeg * Math.PI) / 180;
    ctx.save();
    ctx.translate(loupeX, loupeY);
    ctx.rotate(radAngle);
    ctx.strokeStyle = "rgba(240, 188, 94, 0.24)";
    ctx.lineWidth = 0.8;
    for (var hl = -R; hl <= R; hl += hatchStep) {
      ctx.beginPath();
      ctx.moveTo(-R, hl);
      ctx.lineTo(R, hl);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(114, 199, 227, 0.16)";
    for (var vl = -R; vl <= R; vl += hatchStep * 2) {
      ctx.beginPath();
      ctx.moveTo(vl, -R);
      ctx.lineTo(vl, R);
      ctx.stroke();
    }
    ctx.restore();

    /* Optical crosshair & in-lens telemetry */
    ctx.strokeStyle = "rgba(240, 188, 94, 0.72)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(loupeX - 18, loupeY);
    ctx.lineTo(loupeX - 5, loupeY);
    ctx.moveTo(loupeX + 5, loupeY);
    ctx.lineTo(loupeX + 18, loupeY);
    ctx.moveTo(loupeX, loupeY - 18);
    ctx.lineTo(loupeX, loupeY - 5);
    ctx.moveTo(loupeX, loupeY + 5);
    ctx.lineTo(loupeX, loupeY + 18);
    ctx.stroke();

    ctx.fillStyle = "rgba(9, 11, 14, 0.88)";
    ctx.fillRect(loupeX - 66, loupeY + 58, 132, 22);
    ctx.fillStyle = "#ECE8DC";
    ctx.font = "600 10.5px monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      magnification.toFixed(1) + "X \u00b7 " + pad4(loupeX) + "," + pad4(loupeY),
      loupeX,
      loupeY + 73
    );
    ctx.textAlign = "start";
    ctx.restore();

    /* Outer optical loupe brass & obsidian bezel + 36 vernier degree ticks */
    ctx.strokeStyle = "#090B0E";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R + 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#ECE8DC";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(loupeX, loupeY, R, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#F0BC5E";
    ctx.lineWidth = 1.2;
    for (var t = 0; t < 36; t += 1) {
      var ta = (t / 36) * Math.PI * 2;
      var inner = t % 3 === 0 ? R - 9 : R - 5;
      ctx.beginPath();
      ctx.moveTo(loupeX + Math.cos(ta) * inner, loupeY + Math.sin(ta) * inner);
      ctx.lineTo(loupeX + Math.cos(ta) * (R - 1), loupeY + Math.sin(ta) * (R - 1));
      ctx.stroke();
    }
  }

  /* Interactions */
  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    targetLoupeX = e.clientX - rect.left;
    targetLoupeY = e.clientY - rect.top;
    needsRedraw = true;
  });

  canvas.addEventListener("click", function () {
    toggleMagnification();
  });

  if (zoomBtn) {
    zoomBtn.addEventListener("click", toggleMagnification);
  }

  var programmaticScrollUntil = 0;

  for (var cb = 0; cb < chapterBtns.length; cb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-lens-chapter"));
        programmaticScrollUntil = Date.now() + 900;
        setChapter(idx);
        var card = document.querySelector('[data-chapter-anchor="' + idx + '"]');
        if (card && typeof card.scrollIntoView === "function") {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    })(chapterBtns[cb]);
  }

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
  targetLoupeX = width * 0.48;
  targetLoupeY = height * 0.52;
  loupeX = targetLoupeX;
  loupeY = targetLoupeY;
  setChapter(0);
  window.addEventListener("resize", resizeCanvas);

  function animateLens() {
    var dx = targetLoupeX - loupeX;
    var dy = targetLoupeY - loupeY;
    if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
      loupeX += dx * 0.22;
      loupeY += dy * 0.22;
      updateTelemetry();
      needsRedraw = true;
    }
    if (needsRedraw) {
      renderLensScene();
      needsRedraw = false;
    }
    window.requestAnimationFrame(animateLens);
  }

  animateLens();
})();
