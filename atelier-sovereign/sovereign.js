/* ==========================================================================
   nuclide-research.com/atelier-sovereign/sovereign.js
   Exhibition No. 01 - The Sovereign (Cursor-Tear Chiaroscuro Canvas)
   4 Playable Reigns on Submerged Cobalt & Mineral Teal (#123446 / #2E6E86).
   Tears open upper chiaroscuro sculpture layer with organic ribbon physics
   and saffron/bone seam highlights to reveal Obsidian Ink Ti-6Al-4V kinematics
   and binary proof schematics beneath.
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
        "Reign I: Articulated Alloy Lattice. Tear open the submerged cobalt chiaroscuro veil to expose Ti-6Al-4V rib kinematics, flexion vectors, and bounded structural tolerances.",
      specCode: "TI-6AL-4V // RIB-KINEMATICS // PARITY < 1E-12",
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
      cobaltTop: "#13293D",
      cobaltMid: "#27627A"
    },
    {
      index: 2,
      numeral: "III",
      kicker: "Exhibition No. 01 \u00b7 Reign III of IV \u00b7 Refractive Caustics",
      plateKey: "prisms",
      synopsis:
        "Reign III: Optical Prisms & Caustics. Fracture the mineral surface to reveal ray-traced dispersion cones, 470-940nm spectral calibration ticks, and deterministic path witnesses.",
      specCode: "OPTICS // 470-940NM // Z3-PATH-WITNESS-VERIFIED",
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
        };
        im.src = uri;
      })(REIGNS[i].plateKey);
    }
  }

  var currentReign = 0;
  var width = 1280;
  var height = 760;

  /* Offscreen buffers:
     - upperLayerCanvas: holds the intact chiaroscuro sculpture veil
     - maskCanvas: accumulates torn ribbon polygons (alpha > 0 = torn open)
     - veilCompositeCanvas: upperLayer punched by maskCanvas */
  var upperLayerCanvas = document.createElement("canvas");
  var upperCtx = upperLayerCanvas.getContext("2d");
  var maskCanvas = document.createElement("canvas");
  var maskCtx = maskCanvas.getContext("2d");
  var veilCanvas = document.createElement("canvas");
  var veilCtx = veilCanvas.getContext("2d");

  var MASK_W = 320;
  var MASK_H = 190;
  maskCanvas.width = MASK_W;
  maskCanvas.height = MASK_H;

  var needsUpperRebuild = true;
  var seams = [];
  var lastPt = null;
  var frameCounter = 0;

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
    needsUpperRebuild = true;
  }

  function buildUpperChiaroscuro() {
    if (!upperCtx) return;
    var reign = REIGNS[currentReign];
    var g = upperCtx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, reign.cobaltTop);
    g.addColorStop(0.55, reign.cobaltMid);
    g.addColorStop(1, "#0C212E");
    upperCtx.fillStyle = g;
    upperCtx.fillRect(0, 0, width, height);

    /* Subtle copperplate paper ruling on upper veil */
    upperCtx.strokeStyle = "rgba(236, 232, 220, 0.08)";
    upperCtx.lineWidth = 1;
    for (var y = 24; y < height; y += 16) {
      upperCtx.beginPath();
      upperCtx.moveTo(0, y);
      upperCtx.lineTo(width, y);
      upperCtx.stroke();
    }

    /* Draw chiaroscuro plate centered with dramatic raking vignette */
    var img = loadedImages[reign.plateKey];
    var cx = width * 0.54;
    var cy = height * 0.52;
    if (img) {
      var iw = img.naturalWidth || img.width || 620;
      var ih = img.naturalHeight || img.height || 460;
      var scale = Math.min((width * 0.62) / iw, (height * 0.68) / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      upperCtx.save();
      upperCtx.globalAlpha = 0.84;
      upperCtx.drawImage(img, cx - dw * 0.5, cy - dh * 0.5, dw, dh);
      /* Mineral Teal chiaroscuro wash */
      upperCtx.globalCompositeOperation = "hard-light";
      upperCtx.fillStyle = "rgba(46, 110, 134, 0.36)";
      upperCtx.fillRect(cx - dw * 0.5, cy - dh * 0.5, dw, dh);
      upperCtx.restore();

      upperCtx.strokeStyle = "rgba(236, 232, 220, 0.28)";
      upperCtx.lineWidth = 1;
      upperCtx.strokeRect(cx - dw * 0.5 - 8, cy - dh * 0.5 - 8, dw + 16, dh + 16);
    } else {
      /* Procedural chiaroscuro sculpture silhouette fallback */
      var rg = upperCtx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, Math.min(width, height) * 0.34);
      rg.addColorStop(0, "rgba(236, 232, 220, 0.55)");
      rg.addColorStop(0.55, "rgba(46, 110, 134, 0.45)");
      rg.addColorStop(1, "rgba(9, 11, 14, 0.7)");
      upperCtx.fillStyle = rg;
      upperCtx.beginPath();
      upperCtx.arc(cx, cy, Math.min(width, height) * 0.28, 0, Math.PI * 2);
      upperCtx.fill();
    }

    /* Raking spotlight & prompt watermark on intact veil */
    upperCtx.fillStyle = "rgba(236, 232, 220, 0.68)";
    upperCtx.font = "600 12px monospace";
    upperCtx.fillText(
      "DRAG OR GLIDE CURSOR TO TEAR CHIAROSCURO VEIL // REIGN " + reign.numeral,
      Math.max(24, cx - 210),
      height - 92
    );

    needsUpperRebuild = false;
  }

  function stampTear(nx, ny, radiusNorm) {
    if (!maskCtx) return;
    var mx = nx * MASK_W;
    var my = ny * MASK_H;
    var mr = radiusNorm * MASK_W;

    maskCtx.fillStyle = "#FFFFFF";
    maskCtx.beginPath();
    var spikes = 9;
    for (var s = 0; s < spikes; s += 1) {
      var ang = (s / spikes) * Math.PI * 2 + (nx * 11 + ny * 7);
      var jag = mr * (0.68 + ((s * 37) % 10) * 0.055);
      var px = mx + Math.cos(ang) * jag;
      var py = my + Math.sin(ang) * jag;
      if (s === 0) {
        maskCtx.moveTo(px, py);
      } else {
        maskCtx.lineTo(px, py);
      }
    }
    maskCtx.closePath();
    maskCtx.fill();

    seams.push({
      nx: nx,
      ny: ny,
      r: radiusNorm,
      life: 1.0
    });
    if (seams.length > 220) {
      seams.shift();
    }
  }

  function addTearSegment(x0, y0, x1, y1) {
    if (!width || !height) return;
    var dx = x1 - x0;
    var dy = y1 - y0;
    var dist = Math.hypot(dx, dy);
    var steps = Math.max(1, Math.ceil(dist / 14));
    for (var i = 0; i <= steps; i += 1) {
      var u = i / steps;
      var px = x0 + dx * u;
      var py = y0 + dy * u;
      var speedBoost = Math.min(0.085, 0.038 + dist * 0.00045);
      stampTear(px / width, py / height, speedBoost);
    }
  }

  function updateTearPercentage() {
    if (!maskCtx) return;
    var data = maskCtx.getImageData(0, 0, MASK_W, MASK_H).data;
    var torn = 0;
    var total = MASK_W * MASK_H;
    for (var i = 3; i < data.length; i += 16) {
      if (data[i] > 120) {
        torn += 1;
      }
    }
    var sampledTotal = Math.ceil(total / 4);
    var pct = Math.min(100, Math.round((torn / sampledTotal) * 100));
    if (progressEl) {
      progressEl.value = pct;
    }
    if (pctEl) {
      pctEl.textContent = pct + "%";
    }
  }

  function resetSurface() {
    if (maskCtx) {
      maskCtx.clearRect(0, 0, MASK_W, MASK_H);
    }
    seams = [];
    lastPt = null;
    /* Seed a subtle initial invitation fracture */
    addTearSegment(width * 0.44, height * 0.56, width * 0.58, height * 0.46);
    updateTearPercentage();
  }

  function sweepRibbon() {
    var yBase = height * (0.32 + (currentReign % 3) * 0.14);
    addTearSegment(width * 0.2, yBase + 70, width * 0.52, yBase - 30);
    addTearSegment(width * 0.52, yBase - 30, width * 0.84, yBase + 45);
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

  function drawLowerObsidianSchematic(time) {
    var reign = REIGNS[currentReign];
    ctx.fillStyle = "#090B0E";
    ctx.fillRect(0, 0, width, height);

    /* Architectural 1px blueprint grid */
    ctx.strokeStyle = "rgba(114, 199, 227, 0.13)";
    ctx.lineWidth = 1;
    var step = 40;
    for (var gx = 0; gx < width; gx += step) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }
    for (var gy = 0; gy < height; gy += step) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    var cx = width * 0.54;
    var cy = height * 0.52;
    var rBase = Math.min(width, height) * 0.26;

    if (currentReign === 0) {
      /* Ti-6Al-4V Articulated Rib Kinematics */
      for (var rib = -4; rib <= 4; rib += 1) {
        var ry = cy + rib * 34;
        var span = rBase * (1.15 - Math.abs(rib) * 0.11);
        var flex = Math.sin(time * 1.6 + rib * 0.5) * 12;
        ctx.strokeStyle = rib === 0 ? "#F0BC5E" : "#72C7E3";
        ctx.lineWidth = rib === 0 ? 2.2 : 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - span, ry + flex);
        ctx.quadraticCurveTo(cx, ry - 26 - flex * 0.5, cx + span, ry + flex);
        ctx.stroke();

        ctx.fillStyle = "#ECE8DC";
        ctx.beginPath();
        ctx.arc(cx - span, ry + flex, 3.5, 0, Math.PI * 2);
        ctx.arc(cx + span, ry + flex, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (currentReign === 1) {
      /* Dual Co-Movement Phase Lock Envelopes */
      for (var ring = 1; ring <= 4; ring += 1) {
        var rr = rBase * (0.35 + ring * 0.2);
        ctx.strokeStyle = ring % 2 === 0 ? "#72C7E3" : "#F284AE";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx - 56, cy, rr * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + 56, cy, rr * 0.72, 0, Math.PI * 2);
        ctx.stroke();
      }
      var px = cx + Math.cos(time * 1.4) * 56;
      var py = cy + Math.sin(time * 1.4) * 56;
      ctx.strokeStyle = "#F0BC5E";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy);
      ctx.lineTo(px, py);
      ctx.lineTo(cx + 56, cy);
      ctx.stroke();
    } else if (currentReign === 2) {
      /* Optical Prism Dispersion Cones */
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - rBase * 0.78);
      ctx.lineTo(cx - rBase * 0.72, cy + rBase * 0.62);
      ctx.lineTo(cx + rBase * 0.72, cy + rBase * 0.62);
      ctx.closePath();
      ctx.stroke();

      var rayColors = ["#F284AE", "#F0BC5E", "#ECE8DC", "#72C7E3"];
      for (var rc = 0; rc < rayColors.length; rc += 1) {
        ctx.strokeStyle = rayColors[rc];
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx - rBase * 1.3, cy + 16);
        ctx.lineTo(cx - 28, cy - 10);
        ctx.lineTo(cx + rBase * 1.3, cy - 54 + rc * 34 + Math.sin(time + rc) * 8);
        ctx.stroke();
      }
    } else {
      /* Binary Merkle Tree + Golden Botanical Lattice */
      var levels = 4;
      for (var lv = 0; lv < levels; lv += 1) {
        var count = Math.pow(2, lv);
        var ly = cy - rBase * 0.75 + lv * (rBase * 0.5);
        for (var n = 0; n < count; n += 1) {
          var nx = cx - rBase + ((n + 0.5) / count) * (rBase * 2);
          ctx.fillStyle = lv === 0 ? "#F284AE" : "#F0BC5E";
          ctx.beginPath();
          ctx.arc(nx, ly, 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (lv < levels - 1) {
            var nextY = cy - rBase * 0.75 + (lv + 1) * (rBase * 0.5);
            var childL = cx - rBase + ((n * 2 + 0.5) / (count * 2)) * (rBase * 2);
            var childR = cx - rBase + ((n * 2 + 1.5) / (count * 2)) * (rBase * 2);
            ctx.strokeStyle = "rgba(114, 199, 227, 0.65)";
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(nx, ly);
            ctx.lineTo(childL, nextY);
            ctx.moveTo(nx, ly);
            ctx.lineTo(childR, nextY);
            ctx.stroke();
          }
        }
      }
    }

    /* Proof telemetry stamp inside lower schematic */
    ctx.fillStyle = "#F0BC5E";
    ctx.font = "600 12px monospace";
    ctx.fillText(reign.specCode, Math.max(28, cx - rBase), cy + rBase + 38);
    ctx.fillStyle = "rgba(236, 232, 220, 0.72)";
    ctx.fillText("01001110 01010101 01000011 01001100 01001001 01000100 01000101", Math.max(28, cx - rBase), cy + rBase + 58);
  }

  /* Bind interactions */
  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    if (lastPt) {
      addTearSegment(lastPt.x, lastPt.y, x, y);
    } else {
      stampTear(x / width, y / height, 0.045);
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
    stampTear(x / width, y / height, 0.072);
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

    drawLowerObsidianSchematic(clock);

    if (veilCtx) {
      veilCtx.clearRect(0, 0, width, height);
      veilCtx.globalCompositeOperation = "source-over";
      veilCtx.drawImage(upperLayerCanvas, 0, 0);
      veilCtx.globalCompositeOperation = "destination-out";
      veilCtx.drawImage(maskCanvas, 0, 0, width, height);
      ctx.drawImage(veilCanvas, 0, 0);
    }

    /* Gold and Archival Bone torn-ribbon seam highlights */
    for (var s = 0; s < seams.length; s += 1) {
      var sm = seams[s];
      if (sm.life > 0.14) {
        sm.life *= 0.985;
      }
      ctx.strokeStyle = s % 3 === 0
        ? "rgba(236, 232, 220," + (sm.life * 0.55).toFixed(2) + ")"
        : "rgba(240, 188, 94," + (sm.life * 0.65).toFixed(2) + ")";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(sm.nx * width, sm.ny * height, sm.r * width * 0.82, 0.3, 2.4);
      ctx.stroke();
    }

    window.requestAnimationFrame(renderFrame);
  }

  renderFrame();
})();
