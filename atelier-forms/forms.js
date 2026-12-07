/* ==========================================================================
   nuclide-research.com/atelier-forms/forms.js
   Exhibition No. 03 - Five Forms (5-State High-Definition Shader Metamorphosis)
   High-definition 136x88 contrast-normalized luminance & smoothed Sobel normal
   tensor morphing Optical Prisms, Titanium Corset, Porcelain Roses, and
   Zoe Portrait across:
     01 Weathered Stone (chiselled raking-light limestone micro-relief & stipple)
     02 Mineral Halftone (rosette amplitude-modulated dots on Mineral Teal)
     03 Sculptural Capsules (flow-aligned contours shaded by raking light)
     04 Chromatic Glitch (tri-channel spectral dispersion & phase shear)
     05 Crystal Wireframe (faceted iso-luminance ridge mesh & glowing nodes)
   Keyboard: 1..5 select form state | ArrowLeft / ArrowRight step states
   100% Vanilla JS | Strict CSP 'self' | Zero DOM Injection | Zero Inline Styles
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
        "01 Weathered Stone: chiselled raking-light limestone micro-relief with contour-aligned bevels and mineral grain stipple. Keys 1-5 or Left/Right switch forms."
    },
    {
      index: 1,
      code: "02",
      name: "02 Mineral Halftone",
      desc:
        "02 Mineral Halftone: angled lithographic rosette screen dots on submerged Mineral Teal (#102834 / #2E6E86) with raking Bone and Saffron highlights."
    },
    {
      index: 2,
      code: "03",
      name: "03 Sculptural Capsules",
      desc:
        "03 Sculptural Capsules: contour-tangent vector lozenges rotated perpendicular to smoothed Sobel normals with directional raking sheen."
    },
    {
      index: 3,
      code: "04",
      name: "04 Chromatic Glitch",
      desc:
        "04 Chromatic Glitch: calibrated tri-channel spectral dispersion (#F284AE, #72C7E3, #F0BC5E) with harmonic interferometric phase shear."
    },
    {
      index: 4,
      code: "05",
      name: "05 Crystal Wireframe",
      desc:
        "05 Crystal Wireframe: faceted iso-luminance contour mesh connecting structural ridges with glowing circular optical vertex nodes."
    }
  ];

  var SUBJECT_NAMES = {
    prisms: "OPTICAL PRISMS",
    corset: "TITANIUM CORSET",
    roses: "PORCELAIN ROSES",
    portrait: "ZOE PORTRAIT"
  };

  var COLS = 136;
  var ROWS = 88;
  var tensors = Object.create(null);

  function smoothScalarField(src) {
    var out = new Float32Array(COLS * ROWS);
    for (var r = 0; r < ROWS; r += 1) {
      var r0 = Math.max(0, r - 1);
      var r1 = r;
      var r2 = Math.min(ROWS - 1, r + 1);
      for (var c = 0; c < COLS; c += 1) {
        var c0 = Math.max(0, c - 1);
        var c1 = c;
        var c2 = Math.min(COLS - 1, c + 1);
        var sum =
          src[r0 * COLS + c0] +
          2 * src[r0 * COLS + c1] +
          src[r0 * COLS + c2] +
          2 * src[r1 * COLS + c0] +
          4 * src[r1 * COLS + c1] +
          2 * src[r1 * COLS + c2] +
          src[r2 * COLS + c0] +
          2 * src[r2 * COLS + c1] +
          src[r2 * COLS + c2];
        out[r * COLS + c] = sum * 0.0625;
      }
    }
    return out;
  }

  function computeSobelGradients(lum, gx, gy, gmag) {
    /* Smooth luminance slightly before Sobel so relief normals curve cleanly */
    var blurred = smoothScalarField(lum);
    var rawGx = new Float32Array(COLS * ROWS);
    var rawGy = new Float32Array(COLS * ROWS);

    for (var r = 1; r < ROWS - 1; r += 1) {
      for (var c = 1; c < COLS - 1; c += 1) {
        var idx = r * COLS + c;
        var tl = blurred[idx - COLS - 1];
        var tc = blurred[idx - COLS];
        var tr = blurred[idx - COLS + 1];
        var ml = blurred[idx - 1];
        var mr = blurred[idx + 1];
        var bl = blurred[idx + COLS - 1];
        var bc = blurred[idx + COLS];
        var br = blurred[idx + COLS + 1];

        rawGx[idx] = ((tr + 2 * mr + br) - (tl + 2 * ml + bl)) * 0.25;
        rawGy[idx] = ((bl + 2 * bc + br) - (tl + 2 * tc + tr)) * 0.25;
      }
    }

    /* Second light pass on gradient components for silky chiselled relief normals */
    var smGx = smoothScalarField(rawGx);
    var smGy = smoothScalarField(rawGy);
    for (var i = 0; i < COLS * ROWS; i += 1) {
      gx[i] = rawGx[i] * 0.45 + smGx[i] * 0.55;
      gy[i] = rawGy[i] * 0.45 + smGy[i] * 0.55;
      gmag[i] = Math.hypot(gx[i], gy[i]);
    }
  }

  function normalizeLuminanceBuffer(lum) {
    var minL = 1.0;
    var maxL = 0.0;
    var total = COLS * ROWS;
    for (var i = 0; i < total; i += 1) {
      var v = lum[i];
      if (v > 0.042 && v < minL) minL = v;
      if (v > maxL) maxL = v;
    }
    if (maxL <= minL + 0.08) {
      minL = 0.04;
      maxL = 0.96;
    }
    var span = Math.max(0.16, maxL - minL);
    for (var j = 0; j < total; j += 1) {
      var raw = lum[j];
      if (raw <= 0.042) {
        lum[j] = 0;
      } else {
        var norm = Math.max(0, Math.min(1, (raw - minL * 0.76) / span));
        var curved = Math.pow(norm, 0.80);
        lum[j] = Math.max(0, Math.min(1, curved * (1.06 - 0.06 * curved)));
      }
    }
  }

  function buildProceduralTensor(kind) {
    var lum = new Float32Array(COLS * ROWS);
    var gx = new Float32Array(COLS * ROWS);
    var gy = new Float32Array(COLS * ROWS);
    var gmag = new Float32Array(COLS * ROWS);

    for (var r = 0; r < ROWS; r += 1) {
      for (var c = 0; c < COLS; c += 1) {
        var nx = (c / (COLS - 1)) * 2 - 1;
        var ny = (r / (ROWS - 1)) * 2 - 1;
        var v = 0;

        if (kind === "prisms") {
          var triTop = ny + 0.56;
          var triLeft = (nx + 0.52) * 1.15 - (ny + 0.56) * 0.62;
          var triRight = (0.52 - nx) * 1.15 - (ny + 0.56) * 0.62;
          var inTri = ny < 0.48 && triTop > 0 && triLeft > 0 && triRight > 0;
          if (inTri) {
            var edgeDist = Math.min(0.48 - ny, Math.min(triLeft, triRight));
            var internalFacet = 0.42 + 0.48 * Math.max(0, 1 - Math.abs(nx - 0.06) * 2.4);
            var bevel = edgeDist < 0.075 ? 0.96 : internalFacet;
            v = bevel;
          }
          var beamIn = Math.abs(ny - (-0.06 - nx * 0.24));
          if (nx < -0.14 && beamIn < 0.055) {
            v = Math.max(v, (1 - beamIn / 0.055) * 0.88);
          }
          if (nx > 0.12) {
            for (var ray = -2; ray <= 2; ray += 1) {
              var rayY = -0.04 + (nx - 0.12) * (0.18 + ray * 0.17);
              var dRay = Math.abs(ny - rayY);
              if (dRay < 0.045) {
                v = Math.max(v, (1 - dRay / 0.045) * (0.86 - Math.abs(ray) * 0.08));
              }
            }
          }
        } else if (kind === "corset") {
          var waist = 0.36 + 0.26 * ny * ny;
          var absX = Math.abs(nx);
          if (absX < waist && Math.abs(ny) < 0.84) {
            var cylinder = Math.sqrt(Math.max(0, 1 - (absX / waist) * (absX / waist)));
            var ribWave = Math.pow(0.5 + 0.5 * Math.cos(ny * 22 - absX * 3.2), 1.6);
            var spine = absX < 0.045 ? 0.95 : 0;
            v = Math.max(spine, cylinder * (0.34 + 0.64 * ribWave));
          }
        } else if (kind === "roses") {
          var d1 = Math.hypot(nx + 0.28, ny - 0.06);
          var a1 = Math.atan2(ny - 0.06, nx + 0.28);
          var d2 = Math.hypot(nx - 0.28, ny + 0.08);
          var a2 = Math.atan2(ny + 0.08, nx - 0.28);
          var r1 = d1 < 0.56 ? (1 - d1 / 0.56) * (0.52 + 0.48 * Math.abs(Math.cos(a1 * 3.5 + d1 * 18))) : 0;
          var r2 = d2 < 0.50 ? (1 - d2 / 0.50) * (0.52 + 0.48 * Math.abs(Math.sin(a2 * 3.5 - d2 * 18))) : 0;
          v = Math.max(r1, r2);
        } else {
          var headD = Math.hypot(nx * 1.45, (ny + 0.18) * 1.18);
          if (headD < 0.58) {
            var dome = Math.sqrt(Math.max(0, 1 - headD * headD * 2.8));
            var keyLight = 0.58 + 0.42 * (nx * 1.4 - (ny + 0.18) * 0.6);
            v = Math.max(0.18, dome * keyLight);
          }
          var shoulderW = 0.68 - Math.max(0, 0.32 - ny) * 0.9;
          if (ny > 0.26 && ny < 0.88 && Math.abs(nx) < shoulderW) {
            v = Math.max(v, (1 - Math.abs(nx) / shoulderW) * 0.72);
          }
        }

        lum[r * COLS + c] = Math.max(0, Math.min(1, v));
      }
    }

    normalizeLuminanceBuffer(lum);
    computeSobelGradients(lum, gx, gy, gmag);
    return { lum: lum, gx: gx, gy: gy, gmag: gmag };
  }

  function smoothstep01(t) {
    var x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  }

  function sampleImageToTensor(img) {
    try {
      var off = document.createElement("canvas");
      off.width = COLS;
      off.height = ROWS;
      var octx = off.getContext("2d");
      if (!octx) return null;
      octx.fillStyle = "#000000";
      octx.fillRect(0, 0, COLS, ROWS);

      var iw = img.naturalWidth || img.width || COLS;
      var ih = img.naturalHeight || img.height || ROWS;
      var scale = Math.min((COLS * 0.92) / iw, (ROWS * 0.92) / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      var ox = (COLS - dw) * 0.5;
      var oy = (ROWS - dh) * 0.5;
      octx.drawImage(img, ox, oy, dw, dh);

      var data = octx.getImageData(0, 0, COLS, ROWS).data;
      var lum = new Float32Array(COLS * ROWS);
      var gx = new Float32Array(COLS * ROWS);
      var gy = new Float32Array(COLS * ROWS);
      var gmag = new Float32Array(COLS * ROWS);

      /* Feather plate perimeter so rectangular JPEG edges never create artificial step seams */
      for (var r = 0; r < ROWS; r += 1) {
        for (var c = 0; c < COLS; c += 1) {
          var i = r * COLS + c;
          var p = i * 4;
          var alpha = data[p + 3] / 255;
          var raw = ((0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255) * alpha;
          var u = (c + 0.5 - ox) / Math.max(1, dw);
          var v = (r + 0.5 - oy) / Math.max(1, dh);
          if (u <= 0 || u >= 1 || v <= 0 || v >= 1) {
            lum[i] = 0;
          } else {
            var fadeU = smoothstep01(Math.min(u, 1 - u) / 0.10);
            var fadeV = smoothstep01(Math.min(v, 1 - v) / 0.10);
            lum[i] = Math.max(0, raw - 0.035) * fadeU * fadeV;
          }
        }
      }

      normalizeLuminanceBuffer(lum);
      computeSobelGradients(lum, gx, gy, gmag);
      return { lum: lum, gx: gx, gy: gy, gmag: gmag };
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
  var pointerX = 0.24;
  var pointerY = 0.22;
  var smoothPointerX = 0.24;
  var smoothPointerY = 0.22;
  var programmaticStateUntil = 0;
  var width = 1200;
  var height = 520;

  function resizeStage() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(280, Math.round(rect.width));
    height = Math.max(300, Math.round(rect.height));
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
        " \u00b7 136x88 TENSOR";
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

  function setState(idx, lockScrollMs) {
    var next = Math.max(0, Math.min(STATES.length - 1, idx));
    if (lockScrollMs) {
      programmaticStateUntil = Date.now() + lockScrollMs;
    }
    if (next !== activeState) {
      activeState = next;
      transitionAlpha = 0.28;
      syncHud();
    }
  }

  function stepState(delta) {
    var wrapped = (activeState + delta + STATES.length) % STATES.length;
    setState(wrapped, 900);
  }

  function setSubject(key) {
    if (tensors[key] && key !== activeSubject) {
      activeSubject = key;
      transitionAlpha = 0.28;
      syncHud();
    }
  }

  for (var sb = 0; sb < stateBtns.length; sb += 1) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-form-state"));
        setState(idx, 900);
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

  /* Keyboard shortcuts: 1..5 select form state, ArrowLeft / ArrowRight step states */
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
      var chosen = Number(key) - 1;
      setState(chosen, 900);
      if (target && target.getAttribute && target.getAttribute("role") === "tab" && stateBtns[chosen]) {
        stateBtns[chosen].focus();
      }
    } else if (key === "ArrowLeft") {
      e.preventDefault();
      stepState(-1);
      if (target && target.getAttribute && target.getAttribute("role") === "tab" && stateBtns[activeState]) {
        stateBtns[activeState].focus();
      }
    } else if (key === "ArrowRight") {
      e.preventDefault();
      stepState(1);
      if (target && target.getAttribute && target.getAttribute("role") === "tab" && stateBtns[activeState]) {
        stateBtns[activeState].focus();
      }
    }
  });

  canvas.addEventListener("pointermove", function (e) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  });

  window.addEventListener(
    "scroll",
    function () {
      if (!runway) return;
      if (Date.now() < programmaticStateUntil) return;
      var rect = runway.getBoundingClientRect();
      var scrollable = Math.max(1, rect.height - (window.innerHeight || 760));
      if (rect.top <= 60 && rect.bottom >= (window.innerHeight || 760) * 0.5) {
        var p = Math.max(0, Math.min(0.999, -rect.top / scrollable));
        setState(Math.floor(p * STATES.length), 0);
      }
    },
    { passive: true }
  );

  resizeStage();
  syncHud();
  window.addEventListener("resize", resizeStage);

  /* Limestone palette interpolation: deep carved umber -> warm Bath travertine -> sunlit chalk ivory */
  function limestoneColor(shade) {
    var s = Math.max(0, Math.min(1, shade));
    var rC;
    var gC;
    var bC;
    if (s < 0.42) {
      var t0 = s / 0.42;
      rC = 19 + t0 * 88;
      gC = 18 + t0 * 83;
      bC = 17 + t0 * 73;
    } else if (s < 0.78) {
      var t1 = (s - 0.42) / 0.36;
      rC = 107 + t1 * 96;
      gC = 101 + t1 * 91;
      bC = 90 + t1 * 80;
    } else {
      var t2 = (s - 0.78) / 0.22;
      rC = 203 + t2 * 47;
      gC = 192 + t2 * 49;
      bC = 170 + t2 * 56;
    }
    return "rgb(" + Math.round(rC) + "," + Math.round(gC) + "," + Math.round(bC) + ")";
  }

  var clock = 0;
  function renderFrame() {
    clock += 0.018;
    if (transitionAlpha < 1) {
      transitionAlpha = Math.min(1, transitionAlpha + 0.075);
    }

    smoothPointerX += (pointerX - smoothPointerX) * 0.14;
    smoothPointerY += (pointerY - smoothPointerY) * 0.14;

    /* Stage ground */
    if (activeState === 0) {
      var stoneBg = ctx.createRadialGradient(
        width * 0.48,
        height * 0.46,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.68
      );
      stoneBg.addColorStop(0, "#121315");
      stoneBg.addColorStop(0.58, "#0A0B0D");
      stoneBg.addColorStop(1, "#050608");
      ctx.fillStyle = stoneBg;
    } else if (activeState === 1) {
      var tealBg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.66
      );
      tealBg.addColorStop(0, "#173F52");
      tealBg.addColorStop(0.62, "#0E2632");
      tealBg.addColorStop(1, "#07131A");
      ctx.fillStyle = tealBg;
    } else {
      ctx.fillStyle = "#06080B";
    }
    ctx.fillRect(0, 0, width, height);

    var tensor = tensors[activeSubject] || tensors.prisms;

    /* Unobstructed centered artwork stage fitted cleanly inside dedicated viewport */
    var padX = 24;
    var padY = 18;
    var availW = Math.max(200, width - padX * 2);
    var availH = Math.max(180, height - padY * 2);
    var aspect = COLS / ROWS;
    var stageW = availW;
    var stageH = stageW / aspect;
    if (stageH > availH) {
      stageH = availH;
      stageW = stageH * aspect;
    }
    var startX = (width - stageW) * 0.5;
    var startY = (height - stageH) * 0.5;
    var cellW = stageW / COLS;
    var cellH = stageH / ROWS;

    /* Subtle stage plate mark & calibration hairlines */
    ctx.strokeStyle = "rgba(236, 232, 220, 0.11)";
    ctx.lineWidth = 1;
    ctx.strokeRect(startX - 8, startY - 8, stageW + 16, stageH + 16);

    /* Directional raking light vector (lightX, lightY) controlled by cursor */
    var rawLX = (0.5 - smoothPointerX) * 1.45 + 0.24;
    var rawLY = (0.5 - smoothPointerY) * 1.45 + 0.28;
    var rawLZ = 0.54;
    var lNorm = Math.hypot(rawLX, rawLY, rawLZ);
    var lightX = rawLX / lNorm;
    var lightY = rawLY / lNorm;
    var lightZ = rawLZ / lNorm;

    if (activeState === 4) {
      /* 05 Crystal Wireframe: faceted iso-luminance ridge mesh & glowing circular vertex nodes */
      var parX = (smoothPointerX - 0.5) * 24;
      var parY = (smoothPointerY - 0.5) * 24;
      for (var wr = 0; wr < ROWS - 2; wr += 2) {
        for (var wc = 0; wc < COLS - 2; wc += 2) {
          var wIdx = wr * COLS + wc;
          var wLum = tensor.lum[wIdx];
          if (wLum < 0.055) continue;

          var wGx = tensor.gx[wIdx];
          var wGy = tensor.gy[wIdx];
          var wMag = tensor.gmag[wIdx];
          var wRake = wGx * lightX + wGy * lightY;

          var px0 = startX + (wc + 0.5) * cellW + parX * (wLum - 0.35);
          var py0 = startY + (wr + 0.5) * cellH + parY * (wLum - 0.35);

          var lumR = tensor.lum[wr * COLS + (wc + 2)];
          var lumD = tensor.lum[(wr + 2) * COLS + wc];
          var lumDR = tensor.lum[(wr + 2) * COLS + (wc + 2)];

          var xR = startX + (wc + 2.5) * cellW + parX * (lumR - 0.35);
          var yR = startY + (wr + 0.5) * cellH + parY * (lumR - 0.35);
          var xD = startX + (wc + 0.5) * cellW + parX * (lumD - 0.35);
          var yD = startY + (wr + 2.5) * cellH + parY * (lumD - 0.35);
          var xDR = startX + (wc + 2.5) * cellW + parX * (lumDR - 0.35);
          var yDR = startY + (wr + 2.5) * cellH + parY * (lumDR - 0.35);

          var isRidge = wMag > 0.11 || wLum > 0.66;

          /* Translucent crystal facet fill on active sculptural slopes */
          if (lumR > 0.055 && lumD > 0.055 && (wLum > 0.24 || isRidge)) {
            var facetAlpha = Math.max(0.03, Math.min(0.16, (0.05 + wLum * 0.08 + Math.max(0, wRake) * 0.22) * transitionAlpha));
            ctx.fillStyle = isRidge
              ? "rgba(240, 188, 94," + facetAlpha.toFixed(3) + ")"
              : "rgba(114, 199, 227," + facetAlpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(px0, py0);
            ctx.lineTo(xR, yR);
            ctx.lineTo(xD, yD);
            ctx.closePath();
            ctx.fill();
          }

          var edgeBoost = Math.max(0, wRake * 1.6);
          ctx.strokeStyle = isRidge
            ? "rgba(240, 188, 94," + Math.min(0.96, (0.44 + wLum * 0.46 + edgeBoost) * transitionAlpha).toFixed(2) + ")"
            : "rgba(114, 199, 227," + Math.min(0.9, (0.24 + wLum * 0.5 + edgeBoost) * transitionAlpha).toFixed(2) + ")";
          ctx.lineWidth = isRidge ? 1.2 : 0.82;
          ctx.beginPath();
          if (lumR > 0.055) {
            ctx.moveTo(px0, py0);
            ctx.lineTo(xR, yR);
          }
          if (lumD > 0.055) {
            ctx.moveTo(px0, py0);
            ctx.lineTo(xD, yD);
          }
          if (lumDR > 0.055 && (isRidge || (wr + wc) % 4 === 0)) {
            ctx.moveTo(px0, py0);
            ctx.lineTo(xDR, yDR);
          }
          ctx.stroke();

          if (isRidge) {
            var nodeR = (wLum > 0.76 ? 1.85 : 1.3) * transitionAlpha;
            ctx.fillStyle = wLum > 0.76 ? "#FAF6EA" : "#72C7E3";
            ctx.beginPath();
            ctx.arc(px0, py0, nodeR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      window.requestAnimationFrame(renderFrame);
      return;
    }

    /* ======================================================================
       01 WEATHERED STONE: TRUE CHISELLED LIMESTONE MICRO-RELIEF
       Two sculptural passes (continuous overlapping elliptical mineral body
       followed by contour-tangent chisel bevels & circular mineral stipple)
       shaded by (gx * lightX + gy * lightY) directional raking light.
       ====================================================================== */
    if (activeState === 0) {
      /* Pass 1: Continuous overlapping elliptical mineral relief cushions (zero square grid blocks) */
      for (var sr = 0; sr < ROWS; sr += 1) {
        var stagger = ((sr & 1) - 0.5) * cellW * 0.28;
        for (var sc = 0; sc < COLS; sc += 1) {
          var sIdx = sr * COLS + sc;
          var sLum = tensor.lum[sIdx];
          if (sLum < 0.032) continue;

          var sGx = tensor.gx[sIdx];
          var sGy = tensor.gy[sIdx];
          var sMag = tensor.gmag[sIdx];

          /* Deterministic organic mineral grain jitter breaking cartesian grid */
          var jx = ((((sr * 79 + sc * 43) % 19) - 9) / 19) * cellW * 0.34;
          var jy = ((((sr * 53 + sc * 97) % 23) - 11) / 23) * cellH * 0.34;
          var cx = startX + (sc + 0.5) * cellW + stagger + jx;
          var cy = startY + (sr + 0.5) * cellH + jy;

          /* Directional raking light inner product (gx * lightX + gy * lightY) */
          var raking = sGx * lightX + sGy * lightY;
          var slopeSq = (sGx * sGx + sGy * sGy) * 14;
          var nz = 1 / Math.sqrt(1 + slopeSq);
          var creviceAO = 1 - Math.min(0.36, sMag * 0.72);
          var ooliticTex = (Math.sin(sc * 1.71 + sr * 2.39) + Math.cos(sc * 2.83 - sr * 1.43)) * 0.024;

          var stoneShade =
            sLum * 0.50 * creviceAO +
            0.12 +
            raking * 2.45 +
            nz * lightZ * 0.26 * Math.pow(sLum, 0.54) +
            ooliticTex;
          stoneShade = Math.max(0.04, Math.min(1, stoneShade));

          var contourAngle = sMag > 0.015 ? Math.atan2(sGy, sGx) + Math.PI * 0.5 : ((sr + sc) % 7) * 0.45;
          var rx = cellW * (0.70 + 0.26 * sLum) * transitionAlpha;
          var ry = cellH * (0.62 + 0.22 * sLum) * transitionAlpha;

          ctx.fillStyle = limestoneColor(stoneShade);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, contourAngle, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* Pass 2: Contour-aligned chisel bevels, leeward undercut shadows & fine circular mineral stipple */
      for (var mr = 0; mr < ROWS; mr += 1) {
        var mStagger = ((mr & 1) - 0.5) * cellW * 0.28;
        for (var mc = 0; mc < COLS; mc += 1) {
          var mIdx = mr * COLS + mc;
          var mLum = tensor.lum[mIdx];
          if (mLum < 0.038) continue;

          var mGx = tensor.gx[mIdx];
          var mGy = tensor.gy[mIdx];
          var mMag = tensor.gmag[mIdx];

          var mjx = ((((mr * 79 + mc * 43) % 19) - 9) / 19) * cellW * 0.34;
          var mjy = ((((mr * 53 + mc * 97) % 23) - 11) / 23) * cellH * 0.34;
          var mcx = startX + (mc + 0.5) * cellW + mStagger + mjx;
          var mcy = startY + (mr + 0.5) * cellH + mjy;

          var mRake = mGx * lightX + mGy * lightY;
          var mAngle = mMag > 0.015 ? Math.atan2(mGy, mGx) + Math.PI * 0.5 : 0.35;

          /* Curved contour-tangent chisel ridge bevel & carved undercut (zero horizontal scan dashes) */
          if (mMag > 0.038) {
            var cRx = cellW * (0.50 + Math.min(0.46, mMag * 1.35)) * transitionAlpha;
            var cRy = Math.max(0.75, cellH * 0.23) * transitionAlpha;
            if (mRake > 0.014) {
              var bevAlpha = Math.min(0.84, 0.22 + mRake * 3.1 + mLum * 0.18);
              ctx.fillStyle = "rgba(252, 247, 234," + bevAlpha.toFixed(3) + ")";
              ctx.beginPath();
              ctx.ellipse(
                mcx - lightX * cellW * 0.16,
                mcy - lightY * cellH * 0.16,
                cRx,
                cRy,
                mAngle,
                0,
                Math.PI * 2
              );
              ctx.fill();
            } else if (mRake < -0.014) {
              var cutAlpha = Math.min(0.78, 0.20 + Math.abs(mRake) * 2.8);
              ctx.fillStyle = "rgba(7, 8, 10," + cutAlpha.toFixed(3) + ")";
              ctx.beginPath();
              ctx.ellipse(
                mcx + lightX * cellW * 0.18,
                mcy + lightY * cellH * 0.18,
                cRx * 1.04,
                cRy * 1.15,
                mAngle,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }

          /* Fine circular oolitic limestone pores & crystalline calcite mineral stipple */
          var hash = (mr * 131 + mc * 67) % 17;
          var stippleR = Math.max(0.58, Math.min(cellW, cellH) * 0.155) * transitionAlpha;
          var offA = hash * 0.92;
          var gxOff = Math.cos(offA) * cellW * 0.26;
          var gyOff = Math.sin(offA) * cellH * 0.26;

          if (mRake > 0.042 || (mLum > 0.72 && hash < 7)) {
            ctx.fillStyle = "rgba(255, 251, 241, 0.66)";
            ctx.beginPath();
            ctx.arc(mcx + gxOff, mcy + gyOff, stippleR, 0, Math.PI * 2);
            ctx.fill();
          } else if (hash < 6 && mLum > 0.12) {
            ctx.fillStyle = "rgba(15, 14, 13, 0.44)";
            ctx.beginPath();
            ctx.arc(mcx - gxOff, mcy - gyOff, stippleR * 0.94, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      window.requestAnimationFrame(renderFrame);
      return;
    }

    /* ======================================================================
       STATES 02, 03, 04: MINERAL HALFTONE, SCULPTURAL CAPSULES, CHROMATIC GLITCH
       ====================================================================== */
    for (var r = 0; r < ROWS; r += 1) {
      var rowShear = 0;
      if (activeState === 3) {
        var band = Math.sin(r * 0.34 + clock * 3.6);
        rowShear = band > 0.72 ? Math.sin(clock * 6.2 + r * 0.68) * 14 : band * 2.6;
      }

      var halftoneOffset = activeState === 1 ? ((r & 1) - 0.5) * cellW * 0.48 : 0;

      for (var c = 0; c < COLS; c += 1) {
        var idx = r * COLS + c;
        var lum = tensor.lum[idx];
        var px = startX + (c + 0.5) * cellW + halftoneOffset;
        var py = startY + (r + 0.5) * cellH;

        if (lum < 0.05) {
          if (activeState === 1 && (r + c) % 2 === 0) {
            /* Subtle submerged negative-space lithographic screen matrix */
            ctx.fillStyle = "rgba(6, 16, 22, 0.48)";
            ctx.beginPath();
            ctx.arc(px, py, Math.max(0.65, Math.min(cellW, cellH) * 0.14), 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        var gx = tensor.gx[idx];
        var gy = tensor.gy[idx];
        var gmag = tensor.gmag[idx];
        var rake = gx * lightX + gy * lightY;

        if (activeState === 1) {
          /* 02 Mineral Halftone: angled rosette amplitude-modulated dots with raking specular accents */
          var litLum = Math.max(0.06, Math.min(1, lum + rake * 0.48));
          var maxDotR = Math.min(cellW, cellH) * 0.55;
          var radius = Math.max(0.75, Math.pow(litLum, 0.84) * maxDotR * transitionAlpha);
          if (litLum > 0.80 && (r + c) % 2 === 0) {
            ctx.fillStyle = "#F0BC5E";
          } else if (litLum > 0.48) {
            ctx.fillStyle = "#ECE8DC";
          } else if (litLum > 0.25) {
            ctx.fillStyle = "#72C7E3";
          } else {
            ctx.fillStyle = "#2E6E86";
          }
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();

          if (litLum > 0.84 && radius > 2.0) {
            ctx.fillStyle = "#FAF7EE";
            ctx.beginPath();
            ctx.arc(px - lightX * radius * 0.22, py - lightY * radius * 0.22, radius * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (activeState === 2) {
          /* 03 Sculptural Capsules: contour-tangent vector lozenges shaded by raking light */
          var angle = gmag > 0.02
            ? Math.atan2(gy, gx) + Math.PI * 0.5
            : lum * Math.PI * 0.62 + (smoothPointerX - 0.5) * 0.45;
          var capLit = Math.max(0.08, Math.min(1, lum + rake * 0.58));
          var len = (2.1 + (capLit * 0.86 + Math.min(0.46, gmag)) * cellW * 1.46) * transitionAlpha;
          var cosA = Math.cos(angle);
          var sinA = Math.sin(angle);

          if ((gmag > 0.13 && capLit > 0.56) || rake > 0.085) {
            ctx.strokeStyle = "#F0BC5E";
          } else if (capLit > 0.62) {
            ctx.strokeStyle = "#ECE8DC";
          } else if (capLit > 0.32) {
            ctx.strokeStyle = "#72C7E3";
          } else {
            ctx.strokeStyle = "#F284AE";
          }
          var capW = Math.max(1.15, capLit * Math.min(cellW, cellH) * 0.54);
          ctx.lineWidth = capW;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px - cosA * len * 0.5, py - sinA * len * 0.5);
          ctx.lineTo(px + cosA * len * 0.5, py + sinA * len * 0.5);
          ctx.stroke();

          if (capLit > 0.74 && gmag > 0.08) {
            ctx.strokeStyle = "rgba(250, 247, 238, 0.78)";
            ctx.lineWidth = Math.max(0.7, capW * 0.36);
            ctx.beginPath();
            ctx.moveTo(px - cosA * len * 0.34, py - sinA * len * 0.34);
            ctx.lineTo(px + cosA * len * 0.34, py + sinA * len * 0.34);
            ctx.stroke();
          }
        } else if (activeState === 3) {
          /* 04 Chromatic Glitch: calibrated tri-channel spectral dispersion & rounded interferometric pulses */
          var hBar = Math.max(1.15, cellH * 0.68);
          var wBar = Math.max(1.5, cellW * (0.46 + lum * 0.88) * transitionAlpha);
          var disp = 2.2 + gmag * 7.8 + Math.abs(rake) * 3.2;

          ctx.lineCap = "round";
          ctx.lineWidth = hBar;

          ctx.strokeStyle = "rgba(242, 132, 174, 0.80)";
          ctx.beginPath();
          ctx.moveTo(px + rowShear - disp - wBar * 0.42, py);
          ctx.lineTo(px + rowShear - disp + wBar * 0.42, py);
          ctx.stroke();

          ctx.strokeStyle = "rgba(114, 199, 227, 0.84)";
          ctx.beginPath();
          ctx.moveTo(px + rowShear + disp - wBar * 0.42, py);
          ctx.lineTo(px + rowShear + disp + wBar * 0.42, py);
          ctx.stroke();

          if (lum > 0.34 || gmag > 0.10) {
            ctx.strokeStyle = lum > 0.72 ? "rgba(246, 242, 230, 0.94)" : "rgba(240, 188, 94, 0.90)";
            ctx.lineWidth = Math.max(0.95, hBar * 0.74);
            ctx.beginPath();
            ctx.moveTo(px + rowShear - wBar * 0.34, py);
            ctx.lineTo(px + rowShear + wBar * 0.34, py);
            ctx.stroke();
          }
        }
      }
    }

    window.requestAnimationFrame(renderFrame);
  }

  renderFrame();
})();
