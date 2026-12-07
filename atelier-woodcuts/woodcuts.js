/* ==========================================================================
   nuclide-research.com/atelier-woodcuts/woodcuts.js
   Exhibition No. 05 - Flora x Mineral Bento, Split-Curtain & 15 Woodcut Studio
   - 2-Column Editorial Hero Medallion (#woodcutHeroCanvas) with rotating
     copperplate botanical rosette & 60/30/10 proportion gauge
   - Stacked Folder-Tab Specimen Deck
   - Copperplate <-> Capsules Split-Curtain Slider (0..100%)
   - 960x600 Custom Image Halftone / Capsule / Stipple / Static Shader Studio
     with local client-side image upload & PNG export
   - All 15 De-Bleeded Antique Botanical Woodcuts (Plates 4039-4100)
     with 920-Particle Stipple Burst & Archival Vellum / Nocturnal Plate mount
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var fleurons = (vault && vault.fleurons) ? vault.fleurons : [];
  var STIPPLE_COUNT = 920;
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    prefersReducedMotion = false;
  }

  /* Fix initial aria-pressed on non-active palette button if present */
  var allPaletteBtns = document.querySelectorAll("[data-studio-palette]");
  for (var pb = 0; pb < allPaletteBtns.length; pb += 1) {
    var isMin = allPaletteBtns[pb].getAttribute("data-studio-palette") === "mineral";
    allPaletteBtns[pb].classList.toggle("is-active", isMin);
    allPaletteBtns[pb].setAttribute("aria-pressed", isMin ? "true" : "false");
  }

  var plateImages = Object.create(null);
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

    var heroClock = 0.25;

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

    function drawRegMark(x, y) {
      ctx.strokeStyle = "rgba(14, 16, 18, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - 6, y);
      ctx.lineTo(x + 6, y);
      ctx.moveTo(x, y - 6);
      ctx.lineTo(x, y + 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    function drawHeroMedallion(time) {
      var w = LOGICAL_W;
      var h = LOGICAL_H;

      /* Warm Archival Vellum rag sheet (#F2EDE0) */
      ctx.fillStyle = "#F2EDE0";
      ctx.fillRect(0, 0, w, h);

      /* Subtle laid paper horizontal chain lines */
      ctx.strokeStyle = "rgba(14, 16, 18, 0.055)";
      ctx.lineWidth = 1;
      for (var ly = 10; ly < h; ly += 8) {
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(w, ly);
        ctx.stroke();
      }

      /* Double copperplate plate-mark borders & corner registration marks */
      ctx.strokeStyle = "#15485A";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.strokeStyle = "rgba(14, 16, 18, 0.32)";
      ctx.lineWidth = 0.9;
      ctx.strokeRect(17, 17, w - 34, h - 34);

      drawRegMark(28, 28);
      drawRegMark(w - 28, 28);
      drawRegMark(28, h - 78);
      drawRegMark(w - 28, h - 78);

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
          ctx.fillStyle = deg % 6 === 0 ? "#F284AE" : "#F0BC5E";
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
        ctx.fillStyle = "rgba(245, 241, 229, 0.88)";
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

      /* Bottom 60 / 30 / 10 Chromatic Proportion Gauge (label +16px clear of registration crosshair) */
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

      /* 60% Machined Obsidian */
      ctx.fillStyle = "#090B0E";
      ctx.fillRect(gx, gy, w60, gh);
      ctx.fillStyle = "#ECE8DC";
      ctx.font = "600 10.5px monospace";
      ctx.fillText("60% OBSIDIAN & VELLUM", gx + 10, gy + 17);

      /* 30% Mineral Teal */
      ctx.fillStyle = "#2E6E86";
      ctx.fillRect(gx + w60, gy, w30, gh);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("30% TEAL", gx + w60 + 10, gy + 17);

      /* 10% Carmine & Saffron Signet */
      ctx.fillStyle = "#B8295E";
      ctx.fillRect(gx + w60 + w30, gy, Math.round(w10 * 0.55), gh);
      ctx.fillStyle = "#D99B26";
      ctx.fillRect(gx + w60 + w30 + Math.round(w10 * 0.55), gy, w10 - Math.round(w10 * 0.55), gh);
      ctx.fillStyle = "#090B0E";
      ctx.font = "700 10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("10%", gx + w60 + w30 + w10 * 0.5, gy + 17);
      ctx.textAlign = "start";

      ctx.strokeStyle = "#0E1012";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(gx, gy, gw, gh);

      /* Animated Vernier balance caliper marker sliding gently along gauge */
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

    /* Render non-blank pixels immediately on load and on every resize */
    handleResize();
    window.addEventListener("resize", handleResize);

    function stepHeroMedallion() {
      heroClock += 0.02;
      drawHeroMedallion(heroClock);
      if (!prefersReducedMotion) {
        window.requestAnimationFrame(stepHeroMedallion);
      }
    }

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(stepHeroMedallion);
    }
  }

  /* ------------------------------------------------------------------------
     1. STACKED FOLDER-TAB SPECIMEN DECK
     ------------------------------------------------------------------------ */
  var triggerBurstForFleuron = function (_fl) {};

  function initFolderDeck() {
    var tabs = document.querySelectorAll("[data-folder-idx]");
    var imgEl = document.getElementById("wcFolderImg");
    var plateEl = document.getElementById("wcFolderPlate");
    var catEl = document.getElementById("wcFolderCat");
    var titleEl = document.getElementById("wcFolderTitle");
    var descEl = document.getElementById("wcFolderDesc");
    var burstBtn = document.getElementById("wcFolderBurstBtn");

    var specimenIndices = [0, 4, 3, 14];
    var currentFleuron = fleurons[0] || null;

    function selectFolder(tabIdx) {
      var flIdx = specimenIndices[tabIdx] || 0;
      var fl = fleurons[flIdx] || fleurons[0];
      if (!fl) return;
      currentFleuron = fl;

      for (var i = 0; i < tabs.length; i += 1) {
        var active = i === tabIdx;
        tabs[i].setAttribute("aria-selected", active ? "true" : "false");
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
        descEl.textContent = fl.caption;
      }
    }

    for (var t = 0; t < tabs.length; t += 1) {
      (function (idx, btn) {
        btn.addEventListener("click", function () {
          selectFolder(idx);
        });
      })(t, tabs[t]);
    }

    if (burstBtn) {
      burstBtn.addEventListener("click", function () {
        if (currentFleuron) {
          triggerBurstForFleuron(currentFleuron);
          var vaultSec = document.getElementById("woodcut-vault");
          if (vaultSec && typeof vaultSec.scrollIntoView === "function") {
            vaultSec.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    }

    selectFolder(0);
  }

  /* ------------------------------------------------------------------------
     2. COPPERPLATE <-> CAPSULES SPLIT-CURTAIN COMPARATOR (0..100%)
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

    function draw() {
      var w = canvas.width;
      var h = canvas.height;
      var splitX = Math.round((splitPct / 100) * w);
      var img = plateImages[activePlate];

      /* Left side (0..splitX): Tinted Copperplate Engraving */
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, h);
      ctx.clip();
      ctx.fillStyle = "#10161D";
      ctx.fillRect(0, 0, w, h);

      if (img) {
        var iw = img.naturalWidth || img.width || 620;
        var ih = img.naturalHeight || img.height || 360;
        var sc = Math.min((w * 0.86) / iw, (h * 0.86) / ih);
        var dw = iw * sc;
        var dh = ih * sc;
        ctx.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      } else {
        /* Immediate rich procedural copperplate rosette before async plate decode */
        for (var pr = 0; pr < 16; pr += 1) {
          var pa = (pr / 16) * Math.PI * 2;
          ctx.strokeStyle = pr % 2 === 0 ? "#ECE8DC" : "#F0BC5E";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(w * 0.5, h * 0.5);
          ctx.quadraticCurveTo(
            w * 0.5 + Math.cos(pa - 0.2) * 110,
            h * 0.5 + Math.sin(pa - 0.2) * 90,
            w * 0.5 + Math.cos(pa) * 180,
            h * 0.5 + Math.sin(pa) * 150
          );
          ctx.stroke();
        }
      }

      /* Fine copperplate ruled lines */
      ctx.strokeStyle = "rgba(240, 188, 94, 0.14)";
      ctx.lineWidth = 1;
      for (var hy = 0; hy < h; hy += 5) {
        ctx.beginPath();
        ctx.moveTo(0, hy);
        ctx.lineTo(splitX, hy);
        ctx.stroke();
      }
      ctx.fillStyle = "#090B0E";
      ctx.fillRect(18, 18, 188, 28);
      ctx.fillStyle = "#F0BC5E";
      ctx.font = "600 11px monospace";
      ctx.fillText("COPPERPLATE ENGRAVING", 28, 36);
      ctx.restore();

      /* Right side (splitX..w): Procedural Capsules & Mineral Halftone */
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();
      ctx.fillStyle = "#080B0F";
      ctx.fillRect(splitX, 0, w - splitX, h);

      var lumGrid = getPlateLuminance(activePlate);
      var cw = w / sampleCols;
      var ch = h / sampleRows;
      for (var r = 0; r < sampleRows; r += 1) {
        for (var c = 0; c < sampleCols; c += 1) {
          var px = (c + 0.5) * cw;
          if (px < splitX - cw) continue;
          var py = (r + 0.5) * ch;
          var lum = lumGrid
            ? lumGrid[r * sampleCols + c]
            : Math.max(0.1, 0.7 - Math.hypot(c / sampleCols - 0.5, r / sampleRows - 0.5));
          if (lum < 0.08) continue;

          var len = 4 + lum * cw * 0.95;
          ctx.strokeStyle = lum > 0.62 ? "#ECE8DC" : lum > 0.36 ? "#72C7E3" : "#B8295E";
          if ((r + c) % 9 === 0 && lum > 0.45) {
            ctx.strokeStyle = "#D99B26";
          }
          ctx.lineWidth = Math.max(1.8, lum * 5.2);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px - len * 0.5, py - lum * 2);
          ctx.lineTo(px + len * 0.5, py + lum * 2);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "#090B0E";
      ctx.fillRect(w - 208, 18, 190, 28);
      ctx.fillStyle = "#72C7E3";
      ctx.font = "600 11px monospace";
      ctx.fillText("SCULPTURAL CAPSULES", w - 196, 36);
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
      ctx.arc(splitX, h * 0.5, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 2;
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
      scrubFromEvent(e);
    });
    window.addEventListener("pointermove", function (e) {
      if (dragging) scrubFromEvent(e);
    });
    window.addEventListener("pointerup", function () {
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
    var exportBtn = document.getElementById("wcExportBtn");

    var studioMode = "halftone";
    var studioPalette = "mineral";
    var activeSourceKey = "roses";
    var customImage = null;
    var pitch = 11;

    var PALETTES = {
      mineral: { bg: "#090B0E", hi: "#ECE8DC", mid: "#72C7E3", low: "#2E6E86" },
      carmine: { bg: "#09080C", hi: "#ECE8DC", mid: "#F0BC5E", low: "#B8295E" },
      archival: { bg: "#F2EDE0", hi: "#0E1012", mid: "#2E6E86", low: "#5A5347", invertLum: true }
    };

    function renderStudio() {
      var W = canvas.width;
      var H = canvas.height;
      var pal = PALETTES[studioPalette] || PALETTES.mineral;

      var srcImg = activeSourceKey === "custom" && customImage
        ? customImage
        : plateImages[activeSourceKey];

      var cols = Math.max(24, Math.floor(W / pitch));
      var rows = Math.max(16, Math.floor(H / pitch));

      var lumArr = new Float32Array(cols * rows);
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
          /* Fall back below */
        }
      } else {
        for (var r0 = 0; r0 < rows; r0 += 1) {
          for (var c0 = 0; c0 < cols; c0 += 1) {
            var d = Math.hypot(c0 / cols - 0.5, r0 / rows - 0.5);
            var a0 = Math.atan2(r0 / rows - 0.5, c0 / cols - 0.5);
            lumArr[r0 * cols + c0] = Math.max(0, (0.85 - d * 1.35) * (0.65 + 0.35 * Math.cos(a0 * 6)));
          }
        }
      }

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      var cellW = W / cols;
      var cellH = H / rows;

      for (var r = 0; r < rows; r += 1) {
        for (var c = 0; c < cols; c += 1) {
          var lum = lumArr[r * cols + c];
          var energy = pal.invertLum ? (1 - lum * 0.88) * (lum > 0.06 ? 1 : 0) : lum;
          if (energy < 0.07) continue;

          var x = (c + 0.5) * cellW;
          var y = (r + 0.5) * cellH;
          var color = energy > 0.66 ? pal.hi : energy > 0.36 ? pal.mid : pal.low;

          if (studioMode === "halftone") {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, Math.max(0.8, energy * pitch * 0.48), 0, Math.PI * 2);
            ctx.fill();
          } else if (studioMode === "capsules") {
            ctx.strokeStyle = color;
            ctx.lineWidth = Math.max(1.4, energy * pitch * 0.44);
            ctx.lineCap = "round";
            var span = energy * cellW * 0.92;
            ctx.beginPath();
            ctx.moveTo(x - span * 0.5, y);
            ctx.lineTo(x + span * 0.5, y);
            ctx.stroke();
          } else if (studioMode === "stipple") {
            ctx.fillStyle = color;
            var dots = Math.max(1, Math.round(energy * 5));
            for (var dIdx = 0; dIdx < dots; dIdx += 1) {
              var jx = (((r * 31 + c * 17 + dIdx * 43) % 100) / 100 - 0.5) * cellW * 0.85;
              var jy = (((r * 19 + c * 29 + dIdx * 61) % 100) / 100 - 0.5) * cellH * 0.85;
              ctx.fillRect(x + jx, y + jy, 1.8, 1.8);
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

      /* Subtle archival colophon stamp in corner */
      ctx.fillStyle = pal.invertLum ? "rgba(14, 16, 18, 0.72)" : "rgba(236, 232, 220, 0.72)";
      ctx.font = "600 11px monospace";
      ctx.fillText(
        "NUCLIDE ATELIER // 960x600 // " + studioMode.toUpperCase() + " // PITCH " + pitch + "PX",
        20,
        H - 18
      );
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
        var reader = new window.FileReader();
        reader.onload = function (ev) {
          var uri = ev && ev.target ? ev.target.result : null;
          if (typeof uri !== "string") return;
          var im = new window.Image();
          im.onload = function () {
            customImage = im;
            activeSourceKey = "custom";
            for (var j = 0; j < presetBtns.length; j += 1) {
              presetBtns[j].classList.remove("is-active");
              presetBtns[j].setAttribute("aria-pressed", "false");
            }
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
    renderStudio();
  }

  /* ------------------------------------------------------------------------
     4. ALL 15 ANTIQUE BOTANICAL WOODCUTS + 920-PARTICLE STIPPLE BURST
     ------------------------------------------------------------------------ */
  function classifyFleuronGroup(fl) {
    var cat = (fl.category || "").toLowerCase();
    if (cat.indexOf("fauna") >= 0 || cat.indexOf("herbarium") >= 0 || cat.indexOf("flora") >= 0 || cat.indexOf("tendril") >= 0 || cat.indexOf("signet") >= 0) {
      return "flora";
    }
    if (cat.indexOf("vessel") >= 0 || cat.indexOf("crest") >= 0 || cat.indexOf("amphora") >= 0 || cat.indexOf("heraldic") >= 0) {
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
      (function (fl) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "at-woodcut-card";
        card.setAttribute("role", "listitem");
        card.setAttribute("data-wc-group", classifyFleuronGroup(fl));
        card.setAttribute("data-wc-id", fl.id);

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
        img.alt = fl.name + " - " + fl.caption;
        img.width = fl.width;
        img.height = fl.height;
        mat.appendChild(img);

        var title = document.createElement("h3");
        title.className = "at-woodcut-title";
        title.textContent = fl.title;

        var desc = document.createElement("p");
        desc.className = "at-woodcut-desc";
        desc.textContent = fl.caption;

        card.appendChild(head);
        card.appendChild(mat);
        card.appendChild(title);
        card.appendChild(desc);

        card.addEventListener("click", function () {
          launchStippleBurst(fl);
        });

        gridEl.appendChild(card);
        cardMap[fl.id] = card;
      })(fleurons[i]);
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
      });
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

    /* 920-Particle Stipple Burst Engine */
    if (!burstCanvas || typeof burstCanvas.getContext !== "function") return;
    var bctx = burstCanvas.getContext("2d");
    if (!bctx) return;

    var stipples = new Array(STIPPLE_COUNT);
    for (var s = 0; s < STIPPLE_COUNT; s += 1) {
      var ang = (s / STIPPLE_COUNT) * Math.PI * 2;
      stipples[s] = {
        x: 360 + Math.cos(ang) * 280,
        y: 130 + Math.sin(ang) * 110,
        vx: 0,
        vy: 0,
        tx: 360 + Math.cos(ang) * 120,
        ty: 130 + Math.sin(ang) * 42,
        tone: s % 7 === 0 ? "#F284AE" : s % 3 === 0 ? "#F0BC5E" : "#ECE8DC",
        sz: s % 5 === 0 ? 2.3 : 1.6
      };
    }

    function scatterBurstRing() {
      var cw = burstCanvas.width;
      var ch = burstCanvas.height;
      for (var p = 0; p < STIPPLE_COUNT; p += 1) {
        var a = (p / STIPPLE_COUNT) * Math.PI * 2 + (p % 11) * 0.27;
        var rad = 110 + ((p * 37) % 130);
        stipples[p].x = cw * 0.5 + Math.cos(a) * rad;
        stipples[p].y = ch * 0.5 + Math.sin(a) * (rad * 0.52);
        stipples[p].vx = Math.cos(a) * 4.2;
        stipples[p].vy = Math.sin(a) * 2.6;
      }
    }

    function sampleWoodcutTargets(fl) {
      if (!fl || !fl.dataUri || typeof window.Image !== "function") return;
      var im = new window.Image();
      im.onload = function () {
        try {
          var sw = 180;
          var sh = 64;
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
          var cw = burstCanvas.width;
          var ch = burstCanvas.height;
          var stride = hits.length / STIPPLE_COUNT;
          for (var m = 0; m < STIPPLE_COUNT; m += 1) {
            var hPt = hits[Math.min(hits.length - 1, Math.floor(m * stride))];
            stipples[m].tx = cw * 0.14 + hPt.nx * (cw * 0.72);
            stipples[m].ty = ch * 0.14 + hPt.ny * (ch * 0.72);
          }
        } catch (_err) {
          /* Keep ring targets */
        }
      };
      im.src = fl.dataUri;
    }

    function launchStippleBurst(fl) {
      if (!fl) return;
      selectedFleuron = fl;
      for (var k = 0; k < fleurons.length; k += 1) {
        var card = cardMap[fleurons[k].id];
        if (card) {
          card.classList.toggle("is-selected", fleurons[k].id === fl.id);
        }
      }
      if (burstKicker) {
        burstKicker.textContent = "920-PARTICLE STIPPLE BURST \u00b7 " + fl.plateNo.toUpperCase();
      }
      if (burstTitle) {
        burstTitle.textContent = fl.code + " \u00b7 " + fl.title;
      }
      if (burstCaption) {
        burstCaption.textContent = fl.caption;
      }
      scatterBurstRing();
      sampleWoodcutTargets(fl);
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        launchStippleBurst(selectedFleuron);
      });
    }

    triggerBurstForFleuron = launchStippleBurst;
    launchStippleBurst(fleurons[0]);

    function animateBurst() {
      var cw = burstCanvas.width;
      var ch = burstCanvas.height;
      bctx.fillStyle = "#05070A";
      bctx.fillRect(0, 0, cw, ch);

      /* Subtle copperplate registration crosshairs */
      bctx.strokeStyle = "rgba(236, 232, 220, 0.14)";
      bctx.lineWidth = 1;
      bctx.strokeRect(16, 16, cw - 32, ch - 32);

      for (var p = 0; p < STIPPLE_COUNT; p += 1) {
        var st = stipples[p];
        st.vx = st.vx * 0.84 + (st.tx - st.x) * 0.085;
        st.vy = st.vy * 0.84 + (st.ty - st.y) * 0.085;
        st.x += st.vx;
        st.y += st.vy;

        bctx.fillStyle = st.tone;
        bctx.fillRect(st.x, st.y, st.sz, st.sz);
      }

      window.requestAnimationFrame(animateBurst);
    }

    animateBurst();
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
