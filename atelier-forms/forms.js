/* ==========================================================================
   nuclide-research.com/atelier-forms/forms.js
   Exhibition No. 03 - Five Forms (5-State 136x88 Shader Stage)
   - 20 Subject x Shader combinations (4 Subjects x 5 States):
     Subjects: Optical Prisms, Titanium Corset, Porcelain Roses, Zoe Portrait
     States:
       01 Weathered Stone (chiselled raking-light limestone micro-relief)
       02 Mineral Halftone (rosette dots & edge micro-screen on Mineral Teal)
       03 Sculptural Capsules (contour-tangent lozenges with dimensional relief)
       04 Chromatic Glitch (tri-channel dispersion & harmonic row shear)
       05 Crystal Wireframe (ridge-preserving 2.5D facet mesh & optical nodes)
   - Deterministic 96x96 Atelier paper-grain (#2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A)
   - Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave contours
   - Double-hairline copperplate plate-mark border (outer 1px + 4px inset 1px)
   - IntersectionObserver + document.hidden + idle-settle RAF pause/resume
     with synchronous non-blank renders on boot, image load, state/subject
     switch, theme toggle, and resize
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
      shortTitle: "Weathered Stone",
      fullLabel: "01 Weathered Stone",
      midLabel: "01 Stone",
      compactLabel: "01 Stone",
      desc:
        "01 Weathered Stone carves limestone micro-relief from the 136x88 luminance field under cursor raking light. Keys 1-5 or Left and Right switch forms."
    },
    {
      index: 1,
      code: "02",
      shortTitle: "Mineral Halftone",
      fullLabel: "02 Mineral Halftone",
      midLabel: "02 Halftone",
      compactLabel: "02 Dots",
      desc:
        "02 Mineral Halftone modulates angled rosette dots across Mineral Teal (#2E6E86) with Bone and Saffron highlights. Move the cursor to steer raking light."
    },
    {
      index: 2,
      code: "03",
      shortTitle: "Sculptural Capsules",
      fullLabel: "03 Sculptural Capsules",
      midLabel: "03 Capsules",
      compactLabel: "03 Caps",
      desc:
        "03 Sculptural Capsules aligns rounded vector strokes along Sobel contour tangents. Steep ridges catch Saffron and Bone specular sheen."
    },
    {
      index: 3,
      code: "04",
      shortTitle: "Chromatic Glitch",
      fullLabel: "04 Chromatic Glitch",
      midLabel: "04 Glitch",
      compactLabel: "04 Glitch",
      desc:
        "04 Chromatic Glitch splits the tensor into Carmine, Cyan, and Saffron channels with harmonic row shear. Keys 1-5 or Left and Right step states."
    },
    {
      index: 4,
      code: "05",
      shortTitle: "Crystal Wireframe",
      fullLabel: "05 Crystal Wireframe",
      midLabel: "05 Wireframe",
      compactLabel: "05 Mesh",
      desc:
        "05 Crystal Wireframe triangulates ridge contours into a 2.5D facet mesh with glowing optical vertex nodes. Glide across the stage to shift parallax."
    }
  ];

  var SUBJECT_META = {
    prisms: {
      telemetry: "OPTICAL PRISMS",
      fullLabel: "Optical Prisms",
      compactLabel: "Prisms"
    },
    corset: {
      telemetry: "TITANIUM CORSET",
      fullLabel: "Titanium Corset",
      compactLabel: "Corset"
    },
    roses: {
      telemetry: "PORCELAIN ROSES",
      fullLabel: "Porcelain Roses",
      compactLabel: "Roses"
    },
    portrait: {
      telemetry: "ZOE PORTRAIT",
      fullLabel: "Zoe Portrait",
      compactLabel: "Portrait"
    }
  };

  var COLS = 136;
  var ROWS = 88;
  var tensors = Object.create(null);

  /* ------------------------------------------------------------------------
     DETERMINISTIC ATELIER PAPER-GRAIN & CHAMBER BEZIER WAVE CONTOURS
     Pigments: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A + #72C7E3 / #1D4E6B
     ------------------------------------------------------------------------ */
  var grainTileCache = {
    stone: null,
    mineral: null,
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
          if (mode === "mineral") {
            if (pick === 0 || pick === 1) {
              rgb = pigments[1];
              alpha = 18;
            } else if (pick === 2) {
              rgb = pigments[3];
              alpha = 14;
            } else if (pick === 3) {
              rgb = pigments[2];
              alpha = 11;
            } else if (pick === 4) {
              rgb = pigments[0];
              alpha = 17;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 16;
            }
          } else if (mode === "stone") {
            if (pick === 0) {
              rgb = pigments[3];
              alpha = 13;
            } else if (pick === 1) {
              rgb = pigments[2];
              alpha = 11;
            } else if (pick === 2) {
              rgb = pigments[0];
              alpha = 10;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 17;
            }
          } else {
            if (pick === 0) {
              rgb = pigments[1];
              alpha = 14;
            } else if (pick === 1) {
              rgb = pigments[3];
              alpha = 11;
            } else if (pick === 2) {
              rgb = pigments[0];
              alpha = 13;
            } else if ((pick & 3) === 0) {
              rgb = pigments[4];
              alpha = 16;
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

  function drawChamberWaves(targetCtx, w, h, phase, shiftX, tealStage) {
    if (!targetCtx) return;
    var count = 5;
    targetCtx.save();
    for (var wi = 0; wi < count; wi += 1) {
      var ratio = (wi + 1) / (count + 1);
      var baseY = h * (0.12 + ratio * 0.76);
      var amp = (9 + wi * 3.4) * (w >= 720 ? 1.05 : 0.72);
      var drift = Math.sin(phase * 0.62 + wi * 1.14) * amp;
      var counter = Math.cos(phase * 0.48 + wi * 0.92) * amp * 0.82;
      var isCyan = wi % 2 === 1;
      /* Subtle Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave lines */
      if (tealStage) {
        targetCtx.strokeStyle = isCyan
          ? "rgba(114, 199, 227, 0.16)"
          : "rgba(29, 78, 107, 0.34)";
      } else {
        targetCtx.strokeStyle = isCyan
          ? "rgba(114, 199, 227, 0.11)"
          : "rgba(29, 78, 107, 0.24)";
      }
      targetCtx.lineWidth = isCyan ? 0.95 : 1.25;
      targetCtx.beginPath();
      targetCtx.moveTo(10, baseY + drift * 0.38);
      targetCtx.bezierCurveTo(
        w * 0.30 + shiftX * 18,
        baseY - drift - 10,
        w * 0.70 - shiftX * 18,
        baseY + counter + 10,
        w - 10,
        baseY - counter * 0.36
      );
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function drawDoubleHairlinePlateMark(targetCtx, sx, sy, sw, sh, vellumMode) {
    var ox = Math.round(sx) - 10.5;
    var oy = Math.round(sy) - 10.5;
    var ow = Math.round(sw) + 21;
    var oh = Math.round(sh) + 21;

    targetCtx.save();
    /* Outer 1px solid rule + 4px inset 1px hairline rule */
    targetCtx.lineWidth = 1;
    targetCtx.strokeStyle = vellumMode
      ? "rgba(240, 188, 94, 0.28)"
      : "rgba(236, 232, 220, 0.18)";
    targetCtx.strokeRect(ox, oy, ow, oh);

    targetCtx.strokeStyle = vellumMode
      ? "rgba(236, 232, 220, 0.15)"
      : "rgba(114, 199, 227, 0.14)";
    targetCtx.strokeRect(ox + 4, oy + 4, ow - 8, oh - 8);

    /* Midpoint vernier calibration ticks */
    var midX = ox + ow * 0.5;
    var midY = oy + oh * 0.5;
    targetCtx.strokeStyle = "rgba(240, 188, 94, 0.36)";
    targetCtx.beginPath();
    targetCtx.moveTo(midX, oy - 3);
    targetCtx.lineTo(midX, oy + 4);
    targetCtx.moveTo(midX, oy + oh - 4);
    targetCtx.lineTo(midX, oy + oh + 3);
    targetCtx.moveTo(ox - 3, midY);
    targetCtx.lineTo(ox + 4, midY);
    targetCtx.moveTo(ox + ow - 4, midY);
    targetCtx.lineTo(ox + ow + 3, midY);
    targetCtx.stroke();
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

  /* ------------------------------------------------------------------------
     136x88 SCALAR SMOOTHING, SOBEL NORMALS & PERCENTILE NORMALIZATION
     ------------------------------------------------------------------------ */
  function smoothGridField(src, cols, rows) {
    var out = new Float32Array(cols * rows);
    for (var r = 0; r < rows; r += 1) {
      var r0 = Math.max(0, r - 1);
      var r1 = r;
      var r2 = Math.min(rows - 1, r + 1);
      for (var c = 0; c < cols; c += 1) {
        var c0 = Math.max(0, c - 1);
        var c1 = c;
        var c2 = Math.min(cols - 1, c + 1);
        var sum =
          src[r0 * cols + c0] +
          2 * src[r0 * cols + c1] +
          src[r0 * cols + c2] +
          2 * src[r1 * cols + c0] +
          4 * src[r1 * cols + c1] +
          2 * src[r1 * cols + c2] +
          src[r2 * cols + c0] +
          2 * src[r2 * cols + c1] +
          src[r2 * cols + c2];
        out[r * cols + c] = sum * 0.0625;
      }
    }
    return out;
  }

  function computeSobelGradients(lum, gx, gy, gmag) {
    var blurred = smoothGridField(lum, COLS, ROWS);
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

        rawGx[idx] = (tr + 2 * mr + br - (tl + 2 * ml + bl)) * 0.25;
        rawGy[idx] = (bl + 2 * bc + br - (tl + 2 * tc + tr)) * 0.25;
      }
    }

    var smGx = smoothGridField(rawGx, COLS, ROWS);
    var smGy = smoothGridField(rawGy, COLS, ROWS);
    for (var i = 0; i < COLS * ROWS; i += 1) {
      gx[i] = rawGx[i] * 0.48 + smGx[i] * 0.52;
      gy[i] = rawGy[i] * 0.48 + smGy[i] * 0.52;
      gmag[i] = Math.hypot(gx[i], gy[i]);
    }
  }

  function percentileFromSorted(sortedArr, q) {
    if (!sortedArr || sortedArr.length === 0) return 0;
    var pos = Math.max(0, Math.min(sortedArr.length - 1, Math.floor(q * (sortedArr.length - 1))));
    return sortedArr[pos];
  }

  function normalizeLuminanceBuffer(lum, gammaPow) {
    var total = COLS * ROWS;
    var active = [];
    for (var i = 0; i < total; i += 1) {
      if (lum[i] > 0.028) {
        active.push(lum[i]);
      }
    }
    if (active.length < 16) {
      return;
    }
    active.sort(function (a, b) {
      return a - b;
    });
    var pLo = percentileFromSorted(active, 0.04);
    var pHi = percentileFromSorted(active, 0.985);
    var span = Math.max(0.15, pHi - pLo * 0.72);
    var g = gammaPow || 0.76;

    for (var j = 0; j < total; j += 1) {
      var raw = lum[j];
      if (raw <= 0.028) {
        lum[j] = 0;
      } else {
        var norm = Math.max(0, Math.min(1, (raw - pLo * 0.72) / span));
        var curved = Math.pow(norm, g);
        lum[j] = Math.max(0, Math.min(1, curved * (1.05 - 0.05 * curved)));
      }
    }
  }

  function recenterTensorMass(lum) {
    var sumW = 0;
    var sumC = 0;
    var sumR = 0;
    var minC = COLS;
    var maxC = 0;
    var minR = ROWS;
    var maxR = 0;

    for (var r = 0; r < ROWS; r += 1) {
      for (var c = 0; c < COLS; c += 1) {
        var v = lum[r * COLS + c];
        if (v > 0.06) {
          var w = v * v;
          sumW += w;
          sumC += c * w;
          sumR += r * w;
          if (c < minC) minC = c;
          if (c > maxC) maxC = c;
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
        }
      }
    }
    if (sumW <= 0.001 || maxC < minC) return lum;

    var meanC = sumC / sumW;
    var meanR = sumR / sumW;
    var shiftC = Math.round((COLS - 1) * 0.5 - meanC);
    var shiftR = Math.round((ROWS - 1) * 0.5 - meanR);

    /* Clamp shift so active sculptural edges keep >= 3 cells of breathing room */
    var minAllowedShiftC = 3 - minC;
    var maxAllowedShiftC = COLS - 4 - maxC;
    if (minAllowedShiftC <= maxAllowedShiftC) {
      shiftC = Math.max(minAllowedShiftC, Math.min(maxAllowedShiftC, shiftC));
    } else {
      shiftC = Math.round((minAllowedShiftC + maxAllowedShiftC) * 0.5);
    }

    var minAllowedShiftR = 3 - minR;
    var maxAllowedShiftR = ROWS - 4 - maxR;
    if (minAllowedShiftR <= maxAllowedShiftR) {
      shiftR = Math.max(minAllowedShiftR, Math.min(maxAllowedShiftR, shiftR));
    } else {
      shiftR = Math.round((minAllowedShiftR + maxAllowedShiftR) * 0.5);
    }

    if (shiftC === 0 && shiftR === 0) return lum;

    var shifted = new Float32Array(COLS * ROWS);
    for (var sr = 0; sr < ROWS; sr += 1) {
      var dstR = sr + shiftR;
      if (dstR < 0 || dstR >= ROWS) continue;
      for (var sc = 0; sc < COLS; sc += 1) {
        var dstC = sc + shiftC;
        if (dstC < 0 || dstC >= COLS) continue;
        shifted[dstR * COLS + dstC] = lum[sr * COLS + sc];
      }
    }
    return shifted;
  }

  function smoothstep01(t) {
    var x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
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
          var triTop = ny + 0.58;
          var triLeft = (nx + 0.50) * 1.16 - (ny + 0.58) * 0.60;
          var triRight = (0.50 - nx) * 1.16 - (ny + 0.58) * 0.60;
          var inTri = ny < 0.50 && triTop > 0 && triLeft > 0 && triRight > 0;
          if (inTri) {
            var edgeDist = Math.min(0.50 - ny, Math.min(triLeft, triRight));
            var internalFacet = 0.38 + 0.52 * Math.max(0, 1 - Math.abs(nx - 0.04) * 2.3);
            var caustic = 0.22 * Math.max(0, Math.cos((nx - ny * 0.5) * 14));
            v = edgeDist < 0.078 ? 0.96 : Math.min(0.92, internalFacet + caustic);
          }
          var beamIn = Math.abs(ny - (-0.05 - nx * 0.24));
          if (nx < -0.12 && beamIn < 0.058) {
            v = Math.max(v, (1 - beamIn / 0.058) * 0.88);
          }
          if (nx > 0.10) {
            for (var ray = -2; ray <= 2; ray += 1) {
              var rayY = -0.04 + (nx - 0.10) * (0.17 + ray * 0.16);
              var dRay = Math.abs(ny - rayY);
              if (dRay < 0.048) {
                v = Math.max(v, (1 - dRay / 0.048) * (0.88 - Math.abs(ray) * 0.08));
              }
            }
          }
        } else if (kind === "corset") {
          var waist = 0.38 + 0.26 * ny * ny;
          var absX = Math.abs(nx);
          if (absX < waist && Math.abs(ny) < 0.84) {
            var cylinder = Math.sqrt(Math.max(0, 1 - (absX / waist) * (absX / waist)));
            var ribWave = Math.pow(0.5 + 0.5 * Math.cos(ny * 22 - absX * 3.2), 1.5);
            var spine = absX < 0.044 ? 0.95 : 0;
            var stay = Math.abs(absX - waist * 0.64) < 0.032 ? 0.78 * cylinder : 0;
            v = Math.max(spine, Math.max(stay, cylinder * (0.34 + 0.64 * ribWave)));
          }
        } else if (kind === "roses") {
          var d1 = Math.hypot(nx + 0.25, ny - 0.05);
          var a1 = Math.atan2(ny - 0.05, nx + 0.25);
          var d2 = Math.hypot(nx - 0.26, ny + 0.08);
          var a2 = Math.atan2(ny + 0.08, nx - 0.26);
          var r1 =
            d1 < 0.56
              ? (1 - d1 / 0.56) * (0.50 + 0.50 * Math.abs(Math.cos(a1 * 3.5 + d1 * 18)))
              : 0;
          var r2 =
            d2 < 0.50
              ? (1 - d2 / 0.50) * (0.50 + 0.50 * Math.abs(Math.sin(a2 * 3.5 - d2 * 18)))
              : 0;
          var stemD = Math.abs(nx + 0.04 + (ny - 0.22) * 0.34);
          var stem = ny > 0.22 && ny < 0.84 && stemD < 0.036 ? (1 - stemD / 0.036) * 0.52 : 0;
          v = Math.max(stem, Math.max(r1, r2));
        } else {
          /* Sculptural portrait bust medallion fallback with brow, cheekbones, nose, and drapery */
          var hx = nx * 1.38;
          var hy = (ny + 0.16) * 1.18;
          var headD = Math.hypot(hx, hy);
          if (headD < 0.58) {
            var dome = Math.sqrt(Math.max(0, 1 - headD * headD * 2.75));
            var keyLight = 0.58 + 0.36 * (hx * 0.95 - hy * 0.55);
            var nose =
              Math.abs(hx) < 0.085 && hy > -0.14 && hy < 0.18
                ? (1 - Math.abs(hx) / 0.085) * 0.24
                : 0;
            var eyeL = Math.hypot(hx + 0.18, hy + 0.08) < 0.09 ? -0.16 : 0;
            var eyeR = Math.hypot(hx - 0.18, hy + 0.08) < 0.09 ? -0.16 : 0;
            var hairWave =
              headD > 0.38 && hy < 0.18
                ? 0.12 * Math.cos(Math.atan2(hy, hx) * 14 + headD * 16)
                : 0;
            v = Math.max(0.14, dome * keyLight + nose + eyeL + eyeR + hairWave);
          }
          var shoulderW = 0.66 - Math.max(0, 0.34 - ny) * 0.86;
          if (ny > 0.26 && ny < 0.88 && Math.abs(nx) < shoulderW) {
            var fold = 0.08 * Math.cos(nx * 14 + ny * 6);
            v = Math.max(v, (1 - Math.abs(nx) / shoulderW) * 0.74 + fold);
          }
        }

        lum[r * COLS + c] = Math.max(0, Math.min(1, v));
      }
    }

    lum = recenterTensorMass(lum);
    normalizeLuminanceBuffer(lum, 0.78);
    computeSobelGradients(lum, gx, gy, gmag);
    return { lum: lum, gx: gx, gy: gy, gmag: gmag };
  }

  function sampleImageToTensor(img, kind) {
    try {
      var iw = img.naturalWidth || img.width || COLS;
      var ih = img.naturalHeight || img.height || ROWS;
      var sx = 0;
      var sy = 0;
      var sw = iw;
      var sh = ih;
      var isPortraitPlate = kind === "portrait" || ih > iw * 1.25;

      /* Frame vertical portrait onto sculptural head-and-shoulders bust so it fills the stage */
      if (isPortraitPlate) {
        sy = Math.round(ih * 0.035);
        sh = Math.round(ih * 0.64);
      }

      var workW = 240;
      var workH = Math.max(140, Math.round((workW * sh) / Math.max(1, sw)));
      if (workH > 260) {
        workH = 260;
        workW = Math.max(140, Math.round((workH * sw) / Math.max(1, sh)));
      }

      var workCanvas = document.createElement("canvas");
      workCanvas.width = workW;
      workCanvas.height = workH;
      var wctx = workCanvas.getContext("2d");
      if (!wctx) return null;
      wctx.fillStyle = "#000000";
      wctx.fillRect(0, 0, workW, workH);
      wctx.drawImage(img, sx, sy, sw, sh, 0, 0, workW, workH);

      var wData = wctx.getImageData(0, 0, workW, workH).data;
      var rawBuf = new Float32Array(workW * workH);
      for (var wi = 0; wi < workW * workH; wi += 1) {
        var wp = wi * 4;
        var wAlpha = wData[wp + 3] / 255;
        rawBuf[wi] =
          ((0.299 * wData[wp] + 0.587 * wData[wp + 1] + 0.114 * wData[wp + 2]) / 255) * wAlpha;
      }

      /* Estimate ambient perimeter backdrop floor from outer 6% border samples */
      var bw = Math.max(2, Math.floor(workW * 0.06));
      var bh = Math.max(2, Math.floor(workH * 0.06));
      var borderSamples = [];
      for (var br = 0; br < workH; br += 2) {
        for (var bc = 0; bc < workW; bc += 2) {
          if (br < bh || br >= workH - bh || bc < bw || bc >= workW - bw) {
            borderSamples.push(rawBuf[br * workW + bc]);
          }
        }
      }
      borderSamples.sort(function (a, b) {
        return a - b;
      });
      var bgMed = percentileFromSorted(borderSamples, 0.45);

      /* Local smoothing pass for unsharp sculptural relief enhancement */
      var blurredWork = smoothGridField(smoothGridField(rawBuf, workW, workH), workW, workH);
      var fgBuf = new Float32Array(workW * workH);

      var activeSamples = [];
      for (var yr = 0; yr < workH; yr += 1) {
        var uy = (yr / Math.max(1, workH - 1)) * 2 - 0.94;
        for (var xc = 0; xc < workW; xc += 1) {
          var k = yr * workW + xc;
          var rawVal = rawBuf[k];
          var detail = rawVal - blurredWork[k];
          var val = 0;

          if (isPortraitPlate) {
            /* Sculptural bust-and-shoulders medallion vignette dissolves flat studio wall */
            var ux = (xc / Math.max(1, workW - 1)) * 2 - 1;
            var headR = Math.hypot(ux / 0.70, (uy + 0.16) / 0.78);
            var shldR = Math.hypot(ux / 0.96, Math.max(-0.35, uy - 0.58) / 0.60);
            var headEnv = 1 - smoothstep01((headR - 0.56) / 0.42);
            var shldEnv = uy > 0.06 ? 1 - smoothstep01((shldR - 0.56) / 0.40) : 0;
            var env = Math.max(headEnv, shldEnv);
            var lifted = rawVal + detail * 0.72 - bgMed * (1 - 0.70 * env);
            val = Math.max(0, lifted) * env;
          } else {
            var floorSub = Math.min(0.20, bgMed * 0.82);
            val = Math.max(0, rawVal + detail * 0.34 - floorSub);
          }

          fgBuf[k] = val;
          if (val > 0.025) {
            activeSamples.push(val);
          }
        }
      }

      activeSamples.sort(function (a, b) {
        return a - b;
      });
      var fgThresh = Math.max(0.032, percentileFromSorted(activeSamples, 0.96) * 0.085);

      /* Active sculptural bounding box crop so subject fills the 136x88 tensor stage */
      var xs = [];
      var ys = [];
      for (var cr = 0; cr < workH; cr += 1) {
        for (var cc = 0; cc < workW; cc += 1) {
          if (fgBuf[cr * workW + cc] > fgThresh) {
            xs.push(cc);
            ys.push(cr);
          }
        }
      }

      var x0 = 0;
      var x1 = workW - 1;
      var y0 = 0;
      var y1 = workH - 1;
      if (xs.length > 40) {
        xs.sort(function (a, b) {
          return a - b;
        });
        ys.sort(function (a, b) {
          return a - b;
        });
        x0 = percentileFromSorted(xs, 0.015);
        x1 = percentileFromSorted(xs, 0.985);
        y0 = percentileFromSorted(ys, 0.015);
        y1 = percentileFromSorted(ys, 0.985);
        var padX = Math.round((x1 - x0) * 0.07) + 3;
        var padY = Math.round((y1 - y0) * 0.07) + 3;
        x0 = Math.max(0, x0 - padX);
        x1 = Math.min(workW - 1, x1 + padX);
        y0 = Math.max(0, y0 - padY);
        y1 = Math.min(workH - 1, y1 + padY);
      }

      var cropW = Math.max(12, x1 - x0 + 1);
      var cropH = Math.max(12, y1 - y0 + 1);
      var fitFrac = isPortraitPlate ? 0.94 : 0.92;
      var scale = Math.min((COLS * fitFrac) / cropW, (ROWS * fitFrac) / cropH);
      var dw = Math.max(12, Math.round(cropW * scale));
      var dh = Math.max(12, Math.round(cropH * scale));
      var ox = Math.floor((COLS - dw) * 0.5);
      var oy = Math.floor((ROWS - dh) * 0.5);

      var lum = new Float32Array(COLS * ROWS);
      for (var tr = 0; tr < dh; tr += 1) {
        var dstR = oy + tr;
        if (dstR < 0 || dstR >= ROWS) continue;
        var vFrac = (tr + 0.5) / dh;
        var srcY = y0 + vFrac * (cropH - 1);
        var sy0 = Math.max(0, Math.min(workH - 1, Math.floor(srcY)));
        var sy1 = Math.max(0, Math.min(workH - 1, sy0 + 1));
        var fy = srcY - sy0;
        var fadeV = smoothstep01(Math.min(vFrac, 1 - vFrac) / 0.08);

        for (var tc = 0; tc < dw; tc += 1) {
          var dstC = ox + tc;
          if (dstC < 0 || dstC >= COLS) continue;
          var uFrac = (tc + 0.5) / dw;
          var srcX = x0 + uFrac * (cropW - 1);
          var sx0 = Math.max(0, Math.min(workW - 1, Math.floor(srcX)));
          var sx1 = Math.max(0, Math.min(workW - 1, sx0 + 1));
          var fx = srcX - sx0;
          var fadeU = smoothstep01(Math.min(uFrac, 1 - uFrac) / 0.08);

          var p00 = fgBuf[sy0 * workW + sx0];
          var p10 = fgBuf[sy0 * workW + sx1];
          var p01 = fgBuf[sy1 * workW + sx0];
          var p11 = fgBuf[sy1 * workW + sx1];
          var topInterp = p00 + (p10 - p00) * fx;
          var botInterp = p01 + (p11 - p01) * fx;
          var interp = topInterp + (botInterp - topInterp) * fy;

          lum[dstR * COLS + dstC] = interp * fadeU * fadeV;
        }
      }

      lum = recenterTensorMass(lum);
      normalizeLuminanceBuffer(lum, isPortraitPlate ? 0.74 : 0.76);

      var gx = new Float32Array(COLS * ROWS);
      var gy = new Float32Array(COLS * ROWS);
      var gmag = new Float32Array(COLS * ROWS);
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

  /* ------------------------------------------------------------------------
     STAGE STATE, HUD SYNCHRONIZATION & LIFECYCLE GOVERNANCE
     ------------------------------------------------------------------------ */
  var activeState = 0;
  var activeSubject = "prisms";
  var transitionAlpha = 1;
  var pointerX = 0.24;
  var pointerY = 0.22;
  var smoothPointerX = 0.24;
  var smoothPointerY = 0.22;
  var programmaticStateUntil = 0;
  var lastScrollY = typeof window.scrollY === "number" ? window.scrollY : 0;
  var lastScrollBand = 0;
  var width = 1200;
  var height = 520;
  var clock = 1.35;
  var rafId = null;
  var isCanvasInView = isElementInViewport(canvas);
  var needsRedraw = true;
  var lastRenderedTheme = isVellumTheme() ? "vellum" : "nocturnal";
  var labelTier = "full";

  function syncResponsiveHudLabels() {
    var vw =
      window.innerWidth ||
      (document.documentElement && document.documentElement.clientWidth) ||
      width;
    var nextTier = vw >= 1260 ? "full" : vw >= 700 ? "mid" : "compact";
    labelTier = nextTier;

    for (var i = 0; i < stateBtns.length; i += 1) {
      var stIdx = Number(stateBtns[i].getAttribute("data-form-state"));
      var stMeta = STATES[stIdx];
      if (!stMeta) continue;
      var stText =
        nextTier === "full"
          ? stMeta.fullLabel
          : nextTier === "mid"
            ? stMeta.midLabel
            : stMeta.compactLabel;
      if (stateBtns[i].textContent !== stText) {
        stateBtns[i].textContent = stText;
      }
      stateBtns[i].setAttribute("aria-label", stMeta.fullLabel);
    }

    for (var j = 0; j < subjectBtns.length; j += 1) {
      var subjKey = subjectBtns[j].getAttribute("data-form-subject");
      var sMeta = SUBJECT_META[subjKey];
      if (!sMeta) continue;
      var sText = nextTier === "compact" ? sMeta.compactLabel : sMeta.fullLabel;
      if (subjectBtns[j].textContent !== sText) {
        subjectBtns[j].textContent = sText;
      }
      subjectBtns[j].setAttribute("aria-label", sMeta.fullLabel);
    }
  }

  function syncHud() {
    var st = STATES[activeState];
    var subj = SUBJECT_META[activeSubject] || SUBJECT_META.prisms;
    syncResponsiveHudLabels();

    if (kickerEl) {
      kickerEl.textContent =
        "Exhibition No. 03 \u00b7 Form " + st.code + " of 05 \u00b7 " + st.shortTitle;
    }
    if (descEl) {
      descEl.textContent = st.desc;
    }
    if (telemetryEl) {
      telemetryEl.textContent =
        st.code + "/05 \u00b7 " + subj.telemetry + " \u00b7 136x88";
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

  /* Limestone palette ramp: deep carved umber -> warm Bath travertine -> sunlit chalk ivory */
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

  function paintScene() {
    var vellumMode = isVellumTheme();
    lastRenderedTheme = vellumMode ? "vellum" : "nocturnal";

    /* 1. Stage ground + deterministic 96x96 Atelier paper-grain */
    if (activeState === 0) {
      var stoneBg = ctx.createRadialGradient(
        width * 0.48,
        height * 0.46,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.70
      );
      stoneBg.addColorStop(0, "#131518");
      stoneBg.addColorStop(0.58, "#0A0C0F");
      stoneBg.addColorStop(1, "#050608");
      ctx.fillStyle = stoneBg;
      ctx.fillRect(0, 0, width, height);
      applyPaperGrain(ctx, 0, 0, width, height, "stone");
    } else if (activeState === 1) {
      var tealBg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.68
      );
      tealBg.addColorStop(0, "#1A475C");
      tealBg.addColorStop(0.62, "#0F2936");
      tealBg.addColorStop(1, "#07131A");
      ctx.fillStyle = tealBg;
      ctx.fillRect(0, 0, width, height);
      applyPaperGrain(ctx, 0, 0, width, height, "mineral");
    } else {
      var chamberBg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      );
      chamberBg.addColorStop(0, "#0D131B");
      chamberBg.addColorStop(0.64, "#080B10");
      chamberBg.addColorStop(1, "#05070A");
      ctx.fillStyle = chamberBg;
      ctx.fillRect(0, 0, width, height);
      applyPaperGrain(ctx, 0, 0, width, height, "chamber");
    }

    /* 2. Subtle Mineral Cyan (#72C7E3) & Deep Sapphire (#1D4E6B) Bezier wave contours */
    drawChamberWaves(
      ctx,
      width,
      height,
      activeState === 3 ? clock : 1.1 + smoothPointerX * 0.8,
      smoothPointerX - 0.5,
      activeState === 1
    );

    var tensor = tensors[activeSubject] || tensors.prisms;

    /* 3. Centered artwork plate geometry */
    var padX = width < 480 ? 18 : 26;
    var padY = height < 380 ? 16 : 20;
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

    /* 4. Double-hairline copperplate plate-mark border (outer 1px + 4px inset 1px) */
    drawDoubleHairlinePlateMark(ctx, startX, startY, stageW, stageH, vellumMode);

    /* Directional raking light vector controlled by cursor / touch */
    var rawLX = (0.5 - smoothPointerX) * 1.45 + 0.24;
    var rawLY = (0.5 - smoothPointerY) * 1.45 + 0.28;
    var rawLZ = 0.54;
    var lNorm = Math.hypot(rawLX, rawLY, rawLZ);
    var lightX = rawLX / lNorm;
    var lightY = rawLY / lNorm;
    var lightZ = rawLZ / lNorm;

    /* ======================================================================
       05 CRYSTAL WIREFRAME: RIDGE-PRESERVING 2.5D FACET MESH & OPTICAL NODES
       ====================================================================== */
    if (activeState === 4) {
      var parX = (smoothPointerX - 0.5) * 22;
      var parY = (smoothPointerY - 0.5) * 22;
      var mCols = Math.floor(COLS / 2);
      var mRows = Math.floor(ROWS / 2);
      var vLum = new Float32Array(mCols * mRows);
      var vMag = new Float32Array(mCols * mRows);
      var vRake = new Float32Array(mCols * mRows);
      var vX = new Float32Array(mCols * mRows);
      var vY = new Float32Array(mCols * mRows);

      /* Sample 2x2 ridge-preserving block energy so fine rays/ribs/facial lines never drop out */
      for (var mr0 = 0; mr0 < mRows; mr0 += 1) {
        var rBase = mr0 * 2;
        for (var mc0 = 0; mc0 < mCols; mc0 += 1) {
          var cBase = mc0 * 2;
          var i00 = rBase * COLS + cBase;
          var i10 = i00 + 1;
          var i01 = i00 + COLS;
          var i11 = i01 + 1;

          var bestIdx = i00;
          var maxScore = tensor.lum[i00] + tensor.gmag[i00] * 0.65;
          var sc10 = tensor.lum[i10] + tensor.gmag[i10] * 0.65;
          if (sc10 > maxScore) {
            maxScore = sc10;
            bestIdx = i10;
          }
          var sc01 = tensor.lum[i01] + tensor.gmag[i01] * 0.65;
          if (sc01 > maxScore) {
            maxScore = sc01;
            bestIdx = i01;
          }
          var sc11 = tensor.lum[i11] + tensor.gmag[i11] * 0.65;
          if (sc11 > maxScore) {
            bestIdx = i11;
          }

          var avgL =
            (tensor.lum[i00] + tensor.lum[i10] + tensor.lum[i01] + tensor.lum[i11]) * 0.25;
          var blendedL = avgL * 0.42 + tensor.lum[bestIdx] * 0.58;
          var mSlot = mr0 * mCols + mc0;
          vLum[mSlot] = blendedL;
          vMag[mSlot] = tensor.gmag[bestIdx];
          vRake[mSlot] = tensor.gx[bestIdx] * lightX + tensor.gy[bestIdx] * lightY;
          vX[mSlot] = startX + (cBase + 1) * cellW + parX * (blendedL - 0.34);
          vY[mSlot] = startY + (rBase + 1) * cellH + parY * (blendedL - 0.34);
        }
      }

      for (var wr = 0; wr < mRows - 1; wr += 1) {
        for (var wc = 0; wc < mCols - 1; wc += 1) {
          var s00 = wr * mCols + wc;
          var s10 = s00 + 1;
          var s01 = s00 + mCols;
          var s11 = s01 + 1;

          var wLum = vLum[s00];
          var lumR = vLum[s10];
          var lumD = vLum[s01];
          var lumDR = vLum[s11];
          if (wLum < 0.048 && lumR < 0.048 && lumD < 0.048) continue;

          var wMag = vMag[s00];
          var wRake = vRake[s00];
          var px0 = vX[s00];
          var py0 = vY[s00];
          var xR = vX[s10];
          var yR = vY[s10];
          var xD = vX[s01];
          var yD = vY[s01];
          var xDR = vX[s11];
          var yDR = vY[s11];

          var isRidge = wMag > 0.095 || wLum > 0.64;

          /* Translucent crystal facet fills */
          if (wLum > 0.048 && lumR > 0.048 && lumD > 0.048 && (wLum > 0.18 || isRidge)) {
            var facetAlpha = Math.max(
              0.035,
              Math.min(0.19, (0.05 + wLum * 0.09 + Math.max(0, wRake) * 0.24) * transitionAlpha)
            );
            ctx.fillStyle = isRidge
              ? "rgba(240, 188, 94," + facetAlpha.toFixed(3) + ")"
              : wLum > 0.38
                ? "rgba(114, 199, 227," + facetAlpha.toFixed(3) + ")"
                : "rgba(29, 78, 107," + Math.min(0.24, facetAlpha * 1.35).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(px0, py0);
            ctx.lineTo(xR, yR);
            ctx.lineTo(xD, yD);
            ctx.closePath();
            ctx.fill();
          }

          var edgeBoost = Math.max(0, wRake * 1.65);
          ctx.strokeStyle = isRidge
            ? "rgba(240, 188, 94," +
              Math.min(0.96, (0.46 + wLum * 0.46 + edgeBoost) * transitionAlpha).toFixed(2) +
              ")"
            : wLum > 0.30
              ? "rgba(114, 199, 227," +
                Math.min(0.92, (0.28 + wLum * 0.52 + edgeBoost) * transitionAlpha).toFixed(2) +
                ")"
              : "rgba(46, 110, 134," +
                Math.min(0.78, (0.24 + wLum * 0.48) * transitionAlpha).toFixed(2) +
                ")";
          ctx.lineWidth = isRidge ? 1.22 : 0.85;
          ctx.beginPath();
          if (wLum > 0.048 && lumR > 0.048) {
            ctx.moveTo(px0, py0);
            ctx.lineTo(xR, yR);
          }
          if (wLum > 0.048 && lumD > 0.048) {
            ctx.moveTo(px0, py0);
            ctx.lineTo(xD, yD);
          }
          /* Choose ridge-coherent diagonal across quad */
          if (Math.abs(wLum - lumDR) <= Math.abs(lumR - lumD)) {
            if (wLum > 0.055 && lumDR > 0.055 && (isRidge || (wr + wc) % 2 === 0)) {
              ctx.moveTo(px0, py0);
              ctx.lineTo(xDR, yDR);
            }
          } else if (lumR > 0.055 && lumD > 0.055 && (isRidge || (wr + wc) % 2 === 0)) {
            ctx.moveTo(xR, yR);
            ctx.lineTo(xD, yD);
          }
          ctx.stroke();

          if (isRidge && wLum > 0.06) {
            var nodeR = (wLum > 0.74 ? 1.9 : 1.32) * transitionAlpha;
            if (wLum > 0.74) {
              ctx.fillStyle = "rgba(240, 188, 94, 0.30)";
              ctx.beginPath();
              ctx.arc(px0, py0, nodeR * 1.9, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = wLum > 0.74 ? "#FAF6EA" : "#72C7E3";
            ctx.beginPath();
            ctx.arc(px0, py0, nodeR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      return;
    }

    /* ======================================================================
       01 WEATHERED STONE: CHISELLED LIMESTONE MICRO-RELIEF
       Pass 1: Overlapping elliptical mineral cushions shaded by raking light.
       Pass 2: Contour-tangent chisel bevels, leeward undercut shadows & stipple.
       ====================================================================== */
    if (activeState === 0) {
      for (var sr = 0; sr < ROWS; sr += 1) {
        var stagger = ((sr & 1) - 0.5) * cellW * 0.28;
        for (var sc = 0; sc < COLS; sc += 1) {
          var sIdx = sr * COLS + sc;
          var sLum = tensor.lum[sIdx];
          if (sLum < 0.032) continue;

          var sGx = tensor.gx[sIdx];
          var sGy = tensor.gy[sIdx];
          var sMag = tensor.gmag[sIdx];

          var jx = ((((sr * 79 + sc * 43) % 19) - 9) / 19) * cellW * 0.34;
          var jy = ((((sr * 53 + sc * 97) % 23) - 11) / 23) * cellH * 0.34;
          var cx = startX + (sc + 0.5) * cellW + stagger + jx;
          var cy = startY + (sr + 0.5) * cellH + jy;

          var raking = sGx * lightX + sGy * lightY;
          var slopeSq = (sGx * sGx + sGy * sGy) * 14;
          var nz = 1 / Math.sqrt(1 + slopeSq);
          var creviceAO = 1 - Math.min(0.38, sMag * 0.74);
          var ooliticTex =
            (Math.sin(sc * 1.71 + sr * 2.39) + Math.cos(sc * 2.83 - sr * 1.43)) * 0.024;

          var stoneShade =
            sLum * 0.52 * creviceAO +
            0.11 +
            raking * 2.48 +
            nz * lightZ * 0.26 * Math.pow(sLum, 0.54) +
            ooliticTex;
          stoneShade = Math.max(0.04, Math.min(1, stoneShade));

          var contourAngle =
            sMag > 0.015 ? Math.atan2(sGy, sGx) + Math.PI * 0.5 : ((sr + sc) % 7) * 0.45;
          var rx = cellW * (0.72 + 0.26 * sLum) * transitionAlpha;
          var ry = cellH * (0.64 + 0.22 * sLum) * transitionAlpha;

          ctx.fillStyle = limestoneColor(stoneShade);
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, contourAngle, 0, Math.PI * 2);
          ctx.fill();
        }
      }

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

          if (mMag > 0.036) {
            var cRx = cellW * (0.50 + Math.min(0.48, mMag * 1.38)) * transitionAlpha;
            var cRy = Math.max(0.75, cellH * 0.23) * transitionAlpha;
            if (mRake > 0.014) {
              var bevAlpha = Math.min(0.86, 0.22 + mRake * 3.1 + mLum * 0.18);
              ctx.fillStyle =
                mRake > 0.065 && mMag > 0.11
                  ? "rgba(249, 234, 198," + bevAlpha.toFixed(3) + ")"
                  : "rgba(252, 247, 234," + bevAlpha.toFixed(3) + ")";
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
              var cutAlpha = Math.min(0.80, 0.20 + Math.abs(mRake) * 2.85);
              ctx.fillStyle = "rgba(7, 8, 10," + cutAlpha.toFixed(3) + ")";
              ctx.beginPath();
              ctx.ellipse(
                mcx + lightX * cellW * 0.18,
                mcy + lightY * cellH * 0.18,
                cRx * 1.05,
                cRy * 1.16,
                mAngle,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }

          var hash = (mr * 131 + mc * 67) % 17;
          var stippleR = Math.max(0.58, Math.min(cellW, cellH) * 0.155) * transitionAlpha;
          var offA = hash * 0.92;
          var gxOff = Math.cos(offA) * cellW * 0.26;
          var gyOff = Math.sin(offA) * cellH * 0.26;

          if (mRake > 0.042 || (mLum > 0.72 && hash < 7)) {
            ctx.fillStyle = "rgba(255, 251, 241, 0.68)";
            ctx.beginPath();
            ctx.arc(mcx + gxOff, mcy + gyOff, stippleR, 0, Math.PI * 2);
            ctx.fill();
          } else if (hash < 6 && mLum > 0.12) {
            ctx.fillStyle = "rgba(15, 14, 13, 0.45)";
            ctx.beginPath();
            ctx.arc(mcx - gxOff, mcy - gyOff, stippleR * 0.94, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      return;
    }

    /* ======================================================================
       STATES 02, 03, 04: MINERAL HALFTONE, SCULPTURAL CAPSULES, CHROMATIC GLITCH
       ====================================================================== */
    for (var r = 0; r < ROWS; r += 1) {
      var rowShear = 0;
      if (activeState === 3) {
        var phaseClock = prefersReducedMotion() ? 1.35 : clock;
        var band = Math.sin(r * 0.34 + phaseClock * 3.5);
        rowShear = band > 0.72 ? Math.sin(phaseClock * 6.0 + r * 0.68) * 13.5 : band * 2.5;
      }

      var halftoneOffset = activeState === 1 ? ((r & 1) - 0.5) * cellW * 0.48 : 0;

      for (var c = 0; c < COLS; c += 1) {
        var idx = r * COLS + c;
        var lum = tensor.lum[idx];
        var px = startX + (c + 0.5) * cellW + halftoneOffset;
        var py = startY + (r + 0.5) * cellH;

        if (lum < 0.046) {
          if (activeState === 1 && (r + c) % 2 === 0) {
            /* Submerged negative-space lithographic rosette screen matrix */
            ctx.fillStyle = "rgba(6, 16, 22, 0.46)";
            ctx.beginPath();
            ctx.arc(px, py, Math.max(0.62, Math.min(cellW, cellH) * 0.135), 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        var gx = tensor.gx[idx];
        var gy = tensor.gy[idx];
        var gmag = tensor.gmag[idx];
        var rake = gx * lightX + gy * lightY;

        if (activeState === 1) {
          /* 02 Mineral Halftone: angled rosette dots + secondary copperplate ridge micro-screen */
          var litLum = Math.max(0.06, Math.min(1, lum + rake * 0.50));
          var maxDotR = Math.min(cellW, cellH) * 0.56;
          var radius = Math.max(0.75, Math.pow(litLum, 0.82) * maxDotR * transitionAlpha);

          if (litLum > 0.78 && (r + c) % 2 === 0) {
            ctx.fillStyle = "#F0BC5E";
          } else if (litLum > 0.47) {
            ctx.fillStyle = "#ECE8DC";
          } else if (litLum > 0.24) {
            ctx.fillStyle = "#72C7E3";
          } else {
            ctx.fillStyle = "#2E6E86";
          }
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();

          if (gmag > 0.085 && litLum > 0.22) {
            var microR = Math.max(0.55, radius * 0.34);
            ctx.fillStyle = litLum > 0.58 ? "rgba(240, 188, 94, 0.72)" : "rgba(114, 199, 227, 0.64)";
            ctx.beginPath();
            ctx.arc(px + cellW * 0.36, py + cellH * 0.32, microR, 0, Math.PI * 2);
            ctx.fill();
          }

          if (litLum > 0.83 && radius > 1.9) {
            ctx.fillStyle = "#FAF7EE";
            ctx.beginPath();
            ctx.arc(
              px - lightX * radius * 0.22,
              py - lightY * radius * 0.22,
              radius * 0.42,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        } else if (activeState === 2) {
          /* 03 Sculptural Capsules: contour-tangent lozenges with leeward relief & 5-stop palette */
          var angle =
            gmag > 0.018
              ? Math.atan2(gy, gx) + Math.PI * 0.5
              : lum * Math.PI * 0.62 + (smoothPointerX - 0.5) * 0.45;
          var capLit = Math.max(0.08, Math.min(1, lum + rake * 0.60));
          var len =
            (2.2 + (capLit * 0.88 + Math.min(0.48, gmag)) * cellW * 1.48) * transitionAlpha;
          var cosA = Math.cos(angle);
          var sinA = Math.sin(angle);
          var capW = Math.max(1.22, (0.20 + capLit * 0.80) * Math.min(cellW, cellH) * 0.62);

          ctx.lineCap = "round";

          /* Dimensional leeward under-shadow */
          ctx.strokeStyle = "rgba(4, 6, 9, 0.54)";
          ctx.lineWidth = capW * 1.06;
          ctx.beginPath();
          ctx.moveTo(
            px + lightX * 1.15 - cosA * len * 0.48,
            py + lightY * 1.15 - sinA * len * 0.48
          );
          ctx.lineTo(
            px + lightX * 1.15 + cosA * len * 0.48,
            py + lightY * 1.15 + sinA * len * 0.48
          );
          ctx.stroke();

          if ((gmag > 0.12 && capLit > 0.55) || rake > 0.082) {
            ctx.strokeStyle = "#F0BC5E";
          } else if (capLit > 0.64) {
            ctx.strokeStyle = "#ECE8DC";
          } else if (capLit > 0.38) {
            ctx.strokeStyle = "#72C7E3";
          } else if (gmag > 0.075 || capLit > 0.24) {
            ctx.strokeStyle = "#F284AE";
          } else {
            ctx.strokeStyle = "#2E6E86";
          }

          ctx.lineWidth = capW;
          ctx.beginPath();
          ctx.moveTo(px - cosA * len * 0.5, py - sinA * len * 0.5);
          ctx.lineTo(px + cosA * len * 0.5, py + sinA * len * 0.5);
          ctx.stroke();

          if (capLit > 0.72 && gmag > 0.075) {
            ctx.strokeStyle = "rgba(250, 247, 238, 0.82)";
            ctx.lineWidth = Math.max(0.72, capW * 0.36);
            ctx.beginPath();
            ctx.moveTo(px - cosA * len * 0.34, py - sinA * len * 0.34);
            ctx.lineTo(px + cosA * len * 0.34, py + sinA * len * 0.34);
            ctx.stroke();
          }
        } else if (activeState === 3) {
          /* 04 Chromatic Glitch: calibrated tri-channel dispersion & Deep Sapphire shadow carrier */
          var hBar = Math.max(1.18, cellH * 0.68);
          var wBar = Math.max(1.55, cellW * (0.48 + lum * 0.88) * transitionAlpha);
          var disp = 2.1 + gmag * 7.8 + Math.abs(rake) * 3.2;

          ctx.lineCap = "round";

          if (lum <= 0.34) {
            ctx.strokeStyle = "rgba(29, 78, 107, 0.62)";
            ctx.lineWidth = hBar * 0.92;
            ctx.beginPath();
            ctx.moveTo(px + rowShear - wBar * 0.44, py);
            ctx.lineTo(px + rowShear + wBar * 0.44, py);
            ctx.stroke();
          }

          ctx.lineWidth = hBar;
          ctx.strokeStyle = "rgba(242, 132, 174, 0.82)";
          ctx.beginPath();
          ctx.moveTo(px + rowShear - disp - wBar * 0.42, py);
          ctx.lineTo(px + rowShear - disp + wBar * 0.42, py);
          ctx.stroke();

          ctx.strokeStyle = "rgba(114, 199, 227, 0.86)";
          ctx.beginPath();
          ctx.moveTo(px + rowShear + disp - wBar * 0.42, py);
          ctx.lineTo(px + rowShear + disp + wBar * 0.42, py);
          ctx.stroke();

          if (lum > 0.30 || gmag > 0.095) {
            ctx.strokeStyle =
              lum > 0.70 ? "rgba(246, 242, 230, 0.95)" : "rgba(240, 188, 94, 0.92)";
            ctx.lineWidth = Math.max(0.95, hBar * 0.74);
            ctx.beginPath();
            ctx.moveTo(px + rowShear - wBar * 0.35, py);
            ctx.lineTo(px + rowShear + wBar * 0.35, py);
            ctx.stroke();
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     INTERSECTIONOBSERVER + DOCUMENT.HIDDEN + IDLE-SETTLE RAF LIFECYCLE
     ------------------------------------------------------------------------ */
  function hasActiveAnimation() {
    if (prefersReducedMotion()) return false;
    if (activeState === 3) return true;
    if (transitionAlpha < 0.998) return true;
    if (
      Math.abs(pointerX - smoothPointerX) > 0.0008 ||
      Math.abs(pointerY - smoothPointerY) > 0.0008
    ) {
      return true;
    }
    return false;
  }

  function stopRafLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function renderFrameSync() {
    paintScene();
    needsRedraw = false;
  }

  function stepFormsLoop() {
    rafId = null;
    if (document.hidden || !isCanvasInView) {
      return;
    }

    if (prefersReducedMotion()) {
      transitionAlpha = 1;
      smoothPointerX = pointerX;
      smoothPointerY = pointerY;
      renderFrameSync();
      return;
    }

    if (activeState === 3) {
      clock += 0.018;
    }
    if (transitionAlpha < 1) {
      transitionAlpha = Math.min(1, transitionAlpha + 0.14);
    }

    var dx = pointerX - smoothPointerX;
    var dy = pointerY - smoothPointerY;
    if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
      smoothPointerX += dx * 0.16;
      smoothPointerY += dy * 0.16;
    } else {
      smoothPointerX = pointerX;
      smoothPointerY = pointerY;
    }

    renderFrameSync();

    if (hasActiveAnimation()) {
      rafId = window.requestAnimationFrame(stepFormsLoop);
    }
  }

  function syncLifecycle() {
    if (document.hidden || !isCanvasInView) {
      stopRafLoop();
      return;
    }
    if (prefersReducedMotion()) {
      stopRafLoop();
      transitionAlpha = 1;
      smoothPointerX = pointerX;
      smoothPointerY = pointerY;
      if (needsRedraw) {
        renderFrameSync();
      }
      return;
    }
    if (needsRedraw) {
      renderFrameSync();
    }
    if (rafId === null && hasActiveAnimation()) {
      rafId = window.requestAnimationFrame(stepFormsLoop);
    }
  }

  function resizeStage() {
    syncResponsiveHudLabels();
    var rect = canvas.getBoundingClientRect();
    var cssW = rect && rect.width ? rect.width : canvas.width || 1200;
    var cssH = rect && rect.height ? rect.height : canvas.height || 520;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(260, Math.round(cssW));
    height = Math.max(260, Math.round(cssH));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    needsRedraw = true;
    /* Critical Non-Blank Canvas Rule: synchronous render on resize even if offscreen */
    renderFrameSync();
  }

  function loadSubjectImage(key, uri) {
    if (!uri || typeof window.Image !== "function") return;
    var im = new window.Image();
    im.onload = function () {
      var t = sampleImageToTensor(im, key);
      if (t) {
        tensors[key] = t;
        if (key === activeSubject) {
          needsRedraw = true;
          /* Synchronous render on image load so #formsCanvas updates immediately */
          renderFrameSync();
          syncLifecycle();
        }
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

  function setState(idx, lockScrollMs) {
    var next = Math.max(0, Math.min(STATES.length - 1, idx));
    if (lockScrollMs) {
      programmaticStateUntil = Date.now() + lockScrollMs;
    }
    if (next !== activeState) {
      activeState = next;
      transitionAlpha =
        prefersReducedMotion() || document.hidden || !isCanvasInView ? 1 : 0.74;
      syncHud();
      needsRedraw = true;
      /* Synchronous render on state switch */
      renderFrameSync();
      syncLifecycle();
    }
  }

  function stepState(delta) {
    var wrapped = (activeState + delta + STATES.length) % STATES.length;
    setState(wrapped, 900);
  }

  function setSubject(key) {
    if (tensors[key] && key !== activeSubject) {
      activeSubject = key;
      transitionAlpha =
        prefersReducedMotion() || document.hidden || !isCanvasInView ? 1 : 0.74;
      syncHud();
      needsRedraw = true;
      /* Synchronous render on subject switch */
      renderFrameSync();
      syncLifecycle();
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
      if (
        target &&
        target.getAttribute &&
        target.getAttribute("role") === "tab" &&
        stateBtns[activeState]
      ) {
        stateBtns[activeState].focus();
      }
    } else if (key === "ArrowRight") {
      e.preventDefault();
      stepState(1);
      if (
        target &&
        target.getAttribute &&
        target.getAttribute("role") === "tab" &&
        stateBtns[activeState]
      ) {
        stateBtns[activeState].focus();
      }
    }
  });

  function handlePointerUpdate(e) {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    needsRedraw = true;
    syncLifecycle();
  }

  canvas.addEventListener("pointerdown", handlePointerUpdate);
  canvas.addEventListener("pointermove", handlePointerUpdate);

  window.addEventListener(
    "scroll",
    function () {
      if (!runway) return;
      if (typeof window.IntersectionObserver !== "function") {
        isCanvasInView = isElementInViewport(canvas);
        syncLifecycle();
      }
      var curY = typeof window.scrollY === "number" ? window.scrollY : window.pageYOffset || 0;
      var movedY = Math.abs(curY - lastScrollY);
      lastScrollY = curY;

      if (Date.now() < programmaticStateUntil || movedY < 2) return;

      var rect = runway.getBoundingClientRect();
      var vh = window.innerHeight || 760;
      var scrollable = Math.max(1, rect.height - vh);
      if (rect.top <= 60 && rect.bottom >= vh * 0.45) {
        var p = Math.max(0, Math.min(0.999, -rect.top / scrollable));
        var band = Math.floor(p * STATES.length);
        if (band !== lastScrollBand) {
          lastScrollBand = band;
          setState(band, 0);
        }
      }
    },
    { passive: true }
  );

  /* Theme change synchronization (CustomEvent + body[data-theme] MutationObserver) */
  function handleThemeSync() {
    var nextTheme = isVellumTheme() ? "vellum" : "nocturnal";
    if (nextTheme !== lastRenderedTheme) {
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
     BOOT, SYNCHRONOUS FRAME 0, RESIZE & INTERSECTION / VISIBILITY GOVERNANCE
     ------------------------------------------------------------------------ */
  syncHud();
  transitionAlpha = 1;
  resizeStage();
  /* Critical Non-Blank Canvas Rule: synchronous initial Frame 0 on boot */
  renderFrameSync();

  window.addEventListener("resize", function () {
    resizeStage();
    if (typeof window.IntersectionObserver !== "function") {
      isCanvasInView = isElementInViewport(canvas);
    }
    syncLifecycle();
  });

  if (typeof window.IntersectionObserver === "function") {
    var canvasObserver = new window.IntersectionObserver(
      function (entries) {
        for (var ei = 0; ei < entries.length; ei += 1) {
          if (entries[ei].target === canvas) {
            isCanvasInView = Boolean(entries[ei].isIntersecting);
          }
        }
        syncLifecycle();
      },
      { threshold: 0.01 }
    );
    canvasObserver.observe(canvas);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      isCanvasInView = isElementInViewport(canvas);
    }
    syncLifecycle();
  });

  syncLifecycle();
})();
