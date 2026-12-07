/* ==========================================================================
   nuclide-research.com/atelier-forms/forms.js
   Exhibition No. 03 - Five Forms (5-State Shader Metamorphosis HUD)
   Morphs Optical Prisms, Titanium Corset, Porcelain Roses, and Zoe Portrait
   across:
     01 Weathered Stone
     02 Mineral Halftone
     03 Sculptural Capsules
     04 Chromatic Glitch
     05 Crystal Wireframe
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var canvas = document.getElementById("formsCanvas");
  if (!canvas || typeof canvas.getContext !== "function") {
    return;
  }
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var runway = document.getElementById("formsScrollRunway");
  var kickerEl = document.getElementById("formsStateKicker");
  var descEl = document.getElementById("formsStateDesc");
  var telemetryEl = document.getElementById("formsTelemetry");
  var stateBtns = document.querySelectorAll("[data-form-state]");
  var subjectBtns = document.querySelectorAll("[data-form-subject]");

  var STATES = [
    {
      index: 0,
      code: "01",
      name: "01 Weathered Stone",
      desc:
        "01 Weathered Stone: raking limestone relief, carved shadow bevels, and micro-chiselled archival mineral grain."
    },
    {
      index: 1,
      code: "02",
      name: "02 Mineral Halftone",
      desc:
        "02 Mineral Halftone: variable-radius Mineral Teal (#2E6E86) and Archival Bone (#ECE8DC) amplitude screen dots."
    },
    {
      index: 2,
      code: "03",
      name: "03 Sculptural Capsules",
      desc:
        "03 Sculptural Capsules: elongated pill capsules rotated along local Sobel luminance gradients with Carmine and Saffron accents."
    },
    {
      index: 3,
      code: "04",
      name: "04 Chromatic Glitch",
      desc:
        "04 Chromatic Glitch: deterministic scanline phase shear splitting Carmine Peony (#B8295E), Mineral Cyan (#72C7E3), and Saffron (#D99B26)."
    },
    {
      index: 4,
      code: "05",
      name: "05 Crystal Wireframe",
      desc:
        "05 Crystal Wireframe: triangulated iso-luminance contour mesh connecting structural ridge vertices in 3D parallax."
    }
  ];

  var SUBJECT_NAMES = {
    prisms: "OPTICAL PRISMS",
    corset: "TITANIUM CORSET",
    roses: "PORCELAIN ROSES",
    portrait: "ZOE PORTRAIT"
  };

  var COLS = 80;
  var ROWS = 54;
  var tensors = Object.create(null);

  function buildProceduralTensor(kind) {
    var lum = new Float32Array(COLS * ROWS);
    var gx = new Float32Array(COLS * ROWS);
    var gy = new Float32Array(COLS * ROWS);
    for (var r = 0; r < ROWS; r += 1) {
      for (var c = 0; c < COLS; c += 1) {
        var nx = (c / (COLS - 1)) * 2 - 1;
        var ny = (r / (ROWS - 1)) * 2 - 1;
        var rad = Math.hypot(nx, ny);
        var ang = Math.atan2(ny, nx);
        var v = 0;
        if (kind === "prisms") {
          v = Math.max(0, 0.85 - Math.abs(nx * 0.8 + ny * 0.5) * 0.9) * (0.6 + 0.4 * Math.cos(nx * 9));
        } else if (kind === "corset") {
          v = Math.max(0, (1 - Math.abs(nx) * (1.2 + ny * 0.35))) * (0.55 + 0.45 * Math.cos(ny * 18));
        } else if (kind === "roses") {
          v = Math.max(0, 0.9 - rad * 0.95) * (0.6 + 0.4 * Math.sin(ang * 5 + rad * 12));
        } else {
          v = Math.max(0, 0.92 - Math.hypot(nx * 1.15, ny * 0.9));
        }
        lum[r * COLS + c] = Math.max(0, Math.min(1, v));
      }
    }
    computeGradients(lum, gx, gy);
    return { lum: lum, gx: gx, gy: gy };
  }

  function computeGradients(lum, gx, gy) {
    for (var r = 1; r < ROWS - 1; r += 1) {
      for (var c = 1; c < COLS - 1; c += 1) {
        var idx = r * COLS + c;
        gx[idx] = lum[idx + 1] - lum[idx - 1];
        gy[idx] = lum[idx + COLS] - lum[idx - COLS];
      }
    }
  }

  function sampleImageToTensor(img) {
    try {
      var off = document.createElement("canvas");
      off.width = COLS;
      off.height = ROWS;
      var octx = off.getContext("2d");
      if (!octx) return null;
      octx.fillStyle = "#06080B";
      octx.fillRect(0, 0, COLS, ROWS);
      var iw = img.naturalWidth || img.width || COLS;
      var ih = img.naturalHeight || img.height || ROWS;
      var scale = Math.min(COLS / iw, ROWS / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      octx.drawImage(img, (COLS - dw) * 0.5, (ROWS - dh) * 0.5, dw, dh);
      var data = octx.getImageData(0, 0, COLS, ROWS).data;
      var lum = new Float32Array(COLS * ROWS);
      var gx = new Float32Array(COLS * ROWS);
      var gy = new Float32Array(COLS * ROWS);
      for (var i = 0; i < COLS * ROWS; i += 1) {
        var p = i * 4;
        lum[i] = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
      }
      computeGradients(lum, gx, gy);
      return { lum: lum, gx: gx, gy: gy };
    } catch (_err) {
      return null;
    }
  }

  tensors.prisms = buildProceduralTensor("prisms");
  tensors.corset = buildProceduralTensor("corset");
  tensors.roses = buildProceduralTensor("roses");
  tensors.portrait = buildProceduralTensor("portrait");

  function loadSubjectImage(key, uri) {
    if (!uri || typeof window.Image !== "function") return;
    var im = new window.Image();
    im.onload = function () {
      var t = sampleImageToTensor(im);
      if (t) {
        tensors[key] = t;
      }
    };
    im.src = uri;
  }

  if (vault) {
    if (vault.plates) {
      loadSubjectImage("prisms", vault.plates.prisms);
      loadSubjectImage("corset", vault.plates.corset);
      loadSubjectImage("roses", vault.plates.roses);
    }
    if (typeof vault.getPortraitSrc === "function") {
      loadSubjectImage("portrait", vault.getPortraitSrc("../"));
    }
  }

  var activeState = 0;
  var activeSubject = "prisms";
  var transitionAlpha = 1;
  var pointerX = 0.5;
  var pointerY = 0.5;
  var width = 1280;
  var height = 760;

  function resizeStage() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.round(rect.width));
    height = Math.max(460, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function syncHud() {
    var st = STATES[activeState];
    if (kickerEl) {
      kickerEl.textContent = "Exhibition No. 03 \u00b7 Form " + st.code + " of 05";
    }
    if (descEl) {
      descEl.textContent = st.desc;
    }
    if (telemetryEl) {
      telemetryEl.textContent =
        "STATE " +
        st.code +
        "/05 \u00b7 " +
        (SUBJECT_NAMES[activeSubject] || "OPTICAL PRISMS") +
        " \u00b7 80x54 LATTICE";
    }
    for (var i = 0; i < stateBtns.length; i += 1) {
      var match = Number(stateBtns[i].getAttribute("data-form-state")) === activeState;
      stateBtns[i].classList.toggle("is-active", match);
      stateBtns[i].setAttribute("aria-selected", match ? "true" : "false");
    }
    for (var j = 0; j < subjectBtns.length; j += 1) {
      var sm = subjectBtns[j].getAttribute("data-form-subject") === activeSubject;
      subjectBtns[j].classList.toggle("is-active", sm);
      subjectBtns[j].setAttribute("aria-pressed", sm ? "true" : "false");
    }
  }

  function setState(idx) {
    var next = Math.max(0, Math.min(STATES.length - 1, idx));
    if (next !== activeState) {
      activeState = next;
      transitionAlpha = 0.15;
      syncHud();
    }
  }

  function setSubject(key) {
    if (tensors[key] && key !== activeSubject) {
      activeSubject = key;
      transitionAlpha = 0.2;
      syncHud();
    }
  }

  for (var sb = 0; sb < stateBtns.length; sb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-form-state"));
        setState(idx);
      });
    })(stateBtns[sb]);
  }

  for (var jb = 0; jb < subjectBtns.length; jb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        setSubject(btn.getAttribute("data-form-subject"));
      });
    })(subjectBtns[jb]);
  }

  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = (e.clientX - rect.left) / rect.width;
    pointerY = (e.clientY - rect.top) / rect.height;
  });

  window.addEventListener(
    "scroll",
    function () {
      if (!runway) return;
      var rect = runway.getBoundingClientRect();
      var scrollable = Math.max(1, rect.height - (window.innerHeight || 760));
      if (rect.top <= 60 && rect.bottom >= (window.innerHeight || 760) * 0.5) {
        var p = Math.max(0, Math.min(0.999, -rect.top / scrollable));
        setState(Math.floor(p * STATES.length));
      }
    },
    { passive: true }
  );

  resizeStage();
  syncHud();
  window.addEventListener("resize", resizeStage);

  var clock = 0;
  function renderFrame() {
    clock += 0.018;
    if (transitionAlpha < 1) {
      transitionAlpha = Math.min(1, transitionAlpha + 0.06);
    }

    ctx.fillStyle = "#06080B";
    ctx.fillRect(0, 0, width, height);

    var tensor = tensors[activeSubject] || tensors.prisms;
    var stageW = Math.min(width * 0.72, 860);
    var stageH = Math.min(height * 0.68, 540);
    var startX = (width - stageW) * 0.5;
    var startY = (height - stageH) * 0.52;
    var cellW = stageW / COLS;
    var cellH = stageH / ROWS;

    /* Subtle HUD center reticle ticks */
    ctx.strokeStyle = "rgba(236, 232, 220, 0.09)";
    ctx.lineWidth = 1;
    ctx.strokeRect(startX - 10, startY - 10, stageW + 20, stageH + 20);

    var lx = pointerX - 0.5;
    var ly = pointerY - 0.5;

    for (var r = 0; r < ROWS; r += 1) {
      var rowShear = 0;
      if (activeState === 3) {
        var band = Math.sin(r * 0.55 + clock * 4.2);
        rowShear = band > 0.72 ? Math.sin(clock * 7 + r) * 22 : band * 4;
      }

      for (var c = 0; c < COLS; c += 1) {
        var idx = r * COLS + c;
        var lum = tensor.lum[idx];
        if (lum < 0.075) continue;

        var gx = tensor.gx[idx];
        var gy = tensor.gy[idx];
        var px = startX + (c + 0.5) * cellW;
        var py = startY + (r + 0.5) * cellH;

        if (activeState === 0) {
          /* 01 Weathered Stone: directional raking relief + limestone blocks */
          var relief = Math.max(0.1, Math.min(1, lum + (gx * (lx + 0.35) + gy * (ly + 0.35)) * 2.6));
          var stone = Math.round(44 + relief * 188);
          var warm = Math.round(stone * 0.94);
          var cool = Math.round(stone * 0.86);
          ctx.fillStyle = "rgb(" + stone + "," + warm + "," + cool + ")";
          var bw = cellW * 0.92 * transitionAlpha;
          var bh = cellH * 0.92 * transitionAlpha;
          ctx.fillRect(px - bw * 0.5, py - bh * 0.5, bw, bh);
        } else if (activeState === 1) {
          /* 02 Mineral Halftone: Teal + Archival Bone rotated dot screen */
          var radius = Math.max(0.8, lum * Math.min(cellW, cellH) * 0.58 * transitionAlpha);
          ctx.fillStyle = lum > 0.52 ? "#ECE8DC" : "#2E6E86";
          if (lum > 0.78 && (r + c) % 4 === 0) {
            ctx.fillStyle = "#F0BC5E";
          }
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeState === 2) {
          /* 03 Sculptural Capsules: gradient-oriented rounded capsules */
          var angle = Math.atan2(gy, gx) + Math.PI * 0.5 + lx * 0.4;
          var len = (3 + lum * cellW * 1.35) * transitionAlpha;
          ctx.strokeStyle = lum > 0.68 ? "#ECE8DC" : lum > 0.42 ? "#72C7E3" : "#B8295E";
          if ((r * 7 + c) % 19 === 0 && lum > 0.5) {
            ctx.strokeStyle = "#D99B26";
          }
          ctx.lineWidth = Math.max(1.4, lum * 3.8);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px - Math.cos(angle) * len * 0.5, py - Math.sin(angle) * len * 0.5);
          ctx.lineTo(px + Math.cos(angle) * len * 0.5, py + Math.sin(angle) * len * 0.5);
          ctx.stroke();
        } else if (activeState === 3) {
          /* 04 Chromatic Glitch: Carmine / Cyan / Saffron spectral split */
          var hBar = Math.max(1.5, cellH * 0.68);
          var wBar = cellW * lum * 1.15 * transitionAlpha;
          ctx.fillStyle = "rgba(184, 41, 94, 0.84)";
          ctx.fillRect(px + rowShear - 5 - wBar * 0.5, py - hBar * 0.5, wBar, hBar);
          ctx.fillStyle = "rgba(114, 199, 227, 0.84)";
          ctx.fillRect(px + rowShear + 5 - wBar * 0.5, py - hBar * 0.5, wBar, hBar);
          if (lum > 0.46) {
            ctx.fillStyle = "rgba(240, 188, 94, 0.9)";
            ctx.fillRect(px + rowShear - wBar * 0.35, py - hBar * 0.3, wBar * 0.7, hBar * 0.6);
          }
        } else {
          /* 05 Crystal Wireframe: triangulated 3D ridge mesh */
          if (r % 2 === 0 && c % 2 === 0 && r < ROWS - 2 && c < COLS - 2) {
            var z0 = (lum - 0.4) * 28;
            var x0 = px + lx * z0;
            var y0 = py + ly * z0;

            var lumR = tensor.lum[r * COLS + (c + 2)];
            var lumD = tensor.lum[(r + 2) * COLS + c];
            var xR = px + cellW * 2 + lx * (lumR - 0.4) * 28;
            var yR = py + ly * (lumR - 0.4) * 28;
            var xD = px + lx * (lumD - 0.4) * 28;
            var yD = py + cellH * 2 + ly * (lumD - 0.4) * 28;

            ctx.strokeStyle = lum > 0.55 ? "rgba(240, 188, 94, 0.75)" : "rgba(114, 199, 227, 0.52)";
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            if (lumR > 0.08) {
              ctx.moveTo(x0, y0);
              ctx.lineTo(xR, yR);
            }
            if (lumD > 0.08) {
              ctx.moveTo(x0, y0);
              ctx.lineTo(xD, yD);
            }
            if (lumR > 0.08 && lumD > 0.08) {
              ctx.moveTo(xR, yR);
              ctx.lineTo(xD, yD);
            }
            ctx.stroke();

            ctx.fillStyle = "#ECE8DC";
            ctx.fillRect(x0 - 1.2, y0 - 1.2, 2.4, 2.4);
          }
        }
      }
    }

    window.requestAnimationFrame(renderFrame);
  }

  renderFrame();
})();
