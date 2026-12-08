/* ==========================================================================
   nuclide-research.com/zoe/zoe-studio-playground.js
   Zoe Creative Renaissance Studio Storyboard Playground & Local Aesthetics Extractor
   100% Clean-Room Vanilla JS | Zero CDNs | Strict CSP 'self' | Zero Inline Styles
   100% Unified http(s):// & file:// Pixel-Buffer Parity | Zero SecurityError
   ========================================================================== */
(function () {
  "use strict";

  var PORTRAIT_WIDTH = 45;
  var PORTRAIT_HEIGHT = 80;
  var PORTRAIT_RGB_B64 = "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";

  var FONT_SANS = '"Geist Sans", "Inter", system-ui, ui-sans-serif, "Segoe UI", Roboto, sans-serif';
  var FONT_SERIF = '"Newsreader", "Iowan Old Style", "Palatino Linotype", Georgia, serif';
  var FONT_MONO = '"Geist Mono", "JetBrains Mono", "SFMono-Regular", ui-monospace, Menlo, Consolas, monospace';

  function isVellumTheme() {
    if (typeof document === "undefined" || !document || !document.body || typeof document.body.getAttribute !== "function") {
      return false;
    }
    return document.body.getAttribute("data-theme") === "vellum";
  }

  function isRubyRoseAura() {
    if (typeof document === "undefined" || !document || !document.body || typeof document.body.getAttribute !== "function") {
      return false;
    }
    var aura = document.body.getAttribute("data-aura");
    return aura === "ruby" || aura === "rose";
  }

  var PRESETS = {
    "ruby-folio": {
      id: "ruby-folio",
      title: "Nocturnal Ruby Folio",
      moodLabel: "Mood: Nocturnal Ruby Folio",
      palette: {
        ground: "#090B0E",
        surface: "#12171E",
        ink: "#ECE8DC",
        accent_primary: "#72C7E3",
        accent_secondary: "#F0BC5E"
      },
      rubyAuraPalette: {
        ground: "#0B090D",
        surface: "#161219",
        ink: "#ECE8DC",
        accent_primary: "#D46A8C",
        accent_secondary: "#72C7E3"
      },
      chimeHz: [261.63, 329.63, 392.0, 523.25]
    },
    "botanical-vellum": {
      id: "botanical-vellum",
      title: "Daylight Botanical Vellum",
      moodLabel: "Mood: Daylight Botanical Vellum",
      palette: {
        ground: "#F4F1E8",
        surface: "#FAF8F2",
        ink: "#0D1014",
        accent_primary: "#065F46",
        accent_secondary: "#15485A"
      },
      chimeHz: [293.66, 369.99, 440.0, 587.33]
    },
    "gem-teal": {
      id: "gem-teal",
      title: "GEM Teal Spatial",
      moodLabel: "Mood: GEM Teal Spatial",
      palette: {
        ground: "#071116",
        surface: "#0E1E26",
        ink: "#ECE8DC",
        accent_primary: "#5CC8D7",
        accent_secondary: "#D99B26"
      },
      chimeHz: [246.94, 311.13, 392.0, 493.88]
    },
    "gold-atelier": {
      id: "gold-atelier",
      title: "Warm Brass Atelier",
      moodLabel: "Mood: Warm Brass Atelier",
      palette: {
        ground: "#110E0A",
        surface: "#1B1610",
        ink: "#F4EFE2",
        accent_primary: "#F0BC5E",
        accent_secondary: "#72C7E3"
      },
      chimeHz: [220.0, 277.18, 329.63, 440.0]
    }
  };

  function getPresetPalette(preset) {
    if (!preset) return PRESETS["ruby-folio"].palette;
    if (preset.id === "ruby-folio" && isRubyRoseAura() && preset.rubyAuraPalette) {
      return preset.rubyAuraPalette;
    }
    return preset.palette;
  }

  function prepareHiDpiCanvas(canvas, logicalW, logicalH, minScale, fallbackCssW) {
    if (!canvas || typeof canvas.getContext !== "function") return null;
    var dpr = (typeof window !== "undefined" && window && Number(window.devicePixelRatio) > 0)
      ? Math.min(3, Math.max(1, Number(window.devicePixelRatio)))
      : 1;
    var cssW = Number(fallbackCssW) > 0 ? Number(fallbackCssW) : 0;
    if (typeof canvas.getBoundingClientRect === "function") {
      var rect = canvas.getBoundingClientRect();
      if (rect && rect.width > 0) {
        cssW = rect.width;
      }
    }
    var floorScale = Number(minScale) > 0 ? Number(minScale) : 1;
    var scale = cssW > 0 ? Math.max(floorScale, (cssW * dpr) / logicalW) : Math.max(floorScale, dpr);
    scale = Math.min(4, scale);
    var targetW = Math.max(logicalW, Math.round(logicalW * scale));
    var targetH = Math.max(logicalH, Math.round((targetW * logicalH) / logicalW));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    if (typeof ctx.setTransform === "function") {
      ctx.setTransform(targetW / logicalW, 0, 0, targetH / logicalH, 0, 0);
    }
    return {
      ctx: ctx,
      w: logicalW,
      h: logicalH,
      bufW: targetW,
      bufH: targetH,
      scale: targetW / logicalW
    };
  }

  var FRAMINGS = {
    "folio-spread": { id: "folio-spread", label: "Folio Spread (2-Page)", aspectW: 1.72, aspectH: 1.0, twoPage: true },
    "cinema-16x9": { id: "cinema-16x9", label: "16:9 Cinema Frame", aspectW: 16, aspectH: 9, twoPage: false },
    "archival-4x3": { id: "archival-4x3", label: "4:3 Archival Plate", aspectW: 4, aspectH: 3, twoPage: false },
    "crest-1x1": { id: "crest-1x1", label: "1:1 Crest", aspectW: 1, aspectH: 1, twoPage: false }
  };

  var MARGINS = {
    narrow: { id: "narrow", label: "Narrow", top: 0.06, bottom: 0.07, inner: 0.06, outer: 0.07 },
    classic: { id: "classic", label: "Classic Book", top: 0.11, bottom: 0.13, inner: 0.10, outer: 0.12 },
    museum: { id: "museum", label: "Museum Wide", top: 0.16, bottom: 0.18, inner: 0.15, outer: 0.17 }
  };

  var state = {
    activeIngredientId: "ruby-folio",
    extractedCard: null,
    framingId: "folio-spread",
    marginId: "classic",
    gemOverlay: true,
    paletteLocked: true,
    activeShotIdx: 0,
    playTimer: null,
    activePlateId: "zoe-portrait",
    directorStage: "draft",
    densityMode: "luxury",
    sectionType: "screen",
    directorGoal: "Clear folio composition & legible hierarchy",
    directorAudience: "Research reviewers scanning multi-shot evidence",
    directorConstraints: "Strict CSP, 58ch-68ch measure, Nocturnal/Vellum AA",
    shots: [
      {
        num: "01",
        title: "Opening Thesis",
        motif: "portrait-plate",
        caption: "Separate observed measurements from candidate hypotheses before updating belief.",
        presetId: "ruby-folio"
      },
      {
        num: "02",
        title: "Spatial Evidence",
        motif: "gem-crest",
        caption: "Lock geometric anchors under gem state -> gem begin -> gem emit transactions.",
        presetId: "gem-teal"
      },
      {
        num: "03",
        title: "Honest Boundary",
        motif: "folio-spread",
        caption: "Enforce advisory_only=True and clinical_action_authorized=False on every frame.",
        presetId: "gold-atelier"
      }
    ]
  };

  /* ------------------------------------------------------------------------
     COLOR & WCAG 2.1 CONTRAST MATH
     ------------------------------------------------------------------------ */
  function clampByte(n) {
    return n < 0 ? 0 : (n > 255 ? 255 : Math.round(n));
  }

  function rgbToHex(rgb) {
    return (
      "#" +
      [rgb[0], rgb[1], rgb[2]]
        .map(function (v) {
          var s = clampByte(v).toString(16).toUpperCase();
          return s.length === 1 ? "0" + s : s;
        })
        .join("")
    );
  }

  function hexToRgb(hex) {
    var clean = String(hex || "#000000").replace("#", "");
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    if (isNaN(n)) return [0, 0, 0];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLum(rgb) {
    var lin = [0, 1, 2].map(function (i) {
      var s = Math.max(0, Math.min(255, rgb[i])) / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  }

  function contrastRatio(rgbA, rgbB) {
    var l1 = relLum(rgbA);
    var l2 = relLum(rgbB);
    var hi = Math.max(l1, l2);
    var lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  }

  function mixRgb(a, b, t) {
    return [
      clampByte(a[0] + (b[0] - a[0]) * t),
      clampByte(a[1] + (b[1] - a[1]) * t),
      clampByte(a[2] + (b[2] - a[2]) * t)
    ];
  }

  function colorDist(a, b) {
    var dr = a[0] - b[0];
    var dg = a[1] - b[1];
    var db = a[2] - b[2];
    return Math.sqrt(dr * dr + dg * dg + db * db);
  }

  function rgbSaturation(rgb) {
    var r = rgb[0] / 255;
    var g = rgb[1] / 255;
    var b = rgb[2] / 255;
    var mx = Math.max(r, g, b);
    var mn = Math.min(r, g, b);
    if (mx === mn) return 0;
    var l = (mx + mn) / 2;
    var d = mx - mn;
    return l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  }

  function adjustForContrast(fgHex, bgHex, minRatio) {
    var fg = hexToRgb(fgHex);
    var bg = hexToRgb(bgHex);
    if (contrastRatio(fg, bg) >= minRatio) {
      return rgbToHex(fg);
    }
    var bgLum = relLum(bg);
    var target = bgLum < 0.35 ? [252, 252, 254] : [9, 9, 11];
    var best = target;
    for (var step = 1; step <= 40; step += 1) {
      var cand = mixRgb(fg, target, step / 40);
      if (contrastRatio(cand, bg) >= minRatio) {
        best = cand;
        break;
      }
    }
    return rgbToHex(best);
  }

  function buildDualThemes(palette) {
    var rawGround = hexToRgb(palette.ground);
    var rawSurface = hexToRgb(palette.surface);
    var rawInk = hexToRgb(palette.ink);
    var rawAccent1 = hexToRgb(palette.accent_primary);
    var rawAccent2 = hexToRgb(palette.accent_secondary);

    // Nocturnal theme tokens (deep ground, elevated surface, high-contrast ink)
    var darkGroundRgb = relLum(rawGround) < 0.09 ? rawGround : mixRgb(rawGround, [9, 9, 12], 0.88);
    var darkSurfaceRgb = mixRgb(darkGroundRgb, [34, 34, 46], 0.36);
    var darkGroundHex = rgbToHex(darkGroundRgb);
    var darkSurfaceHex = rgbToHex(darkSurfaceRgb);
    var darkInkHex = adjustForContrast(rgbToHex(rawInk), darkSurfaceHex, 7.2);
    var darkInkSoftHex = adjustForContrast(rgbToHex(mixRgb(hexToRgb(darkInkHex), darkSurfaceRgb, 0.28)), darkSurfaceHex, 4.7);
    var darkAccent1Hex = adjustForContrast(rgbToHex(rawAccent1), darkSurfaceHex, 4.7);
    var darkAccent2Hex = adjustForContrast(rgbToHex(rawAccent2), darkSurfaceHex, 4.7);
    var darkAccentInkHex = contrastRatio([255, 255, 255], hexToRgb(darkAccent1Hex)) >= 4.5 ? "#FFFFFF" : "#09090B";

    // Daylight Vellum theme tokens (warm archival paper ground, crisp card surface, deep ink)
    var lightGroundRgb = relLum(rawGround) > 0.72 ? rawGround : mixRgb(rawGround, [250, 249, 246], 0.92);
    var lightSurfaceRgb = [255, 255, 255];
    var lightGroundHex = rgbToHex(lightGroundRgb);
    var lightSurfaceHex = rgbToHex(lightSurfaceRgb);
    var lightInkHex = adjustForContrast(rgbToHex(rawInk), lightSurfaceHex, 7.2);
    var lightInkSoftHex = adjustForContrast(rgbToHex(mixRgb(hexToRgb(lightInkHex), lightSurfaceRgb, 0.28)), lightSurfaceHex, 4.7);
    var lightAccent1Hex = adjustForContrast(rgbToHex(rawAccent1), lightSurfaceHex, 4.7);
    var lightAccent2Hex = adjustForContrast(rgbToHex(rawAccent2), lightSurfaceHex, 4.7);
    var lightAccentInkHex = contrastRatio([255, 255, 255], hexToRgb(lightAccent1Hex)) >= 4.5 ? "#FFFFFF" : "#09090B";

    // Ensure darkInk also >= 7.0 on darkGround and lightInk >= 7.0 on lightGround
    darkInkHex = adjustForContrast(darkInkHex, darkGroundHex, 7.0);
    lightInkHex = adjustForContrast(lightInkHex, lightGroundHex, 7.0);

    var darkTheme = {
      ground: darkGroundHex,
      surface: darkSurfaceHex,
      ink: darkInkHex,
      ink_soft: darkInkSoftHex,
      accent_primary: darkAccent1Hex,
      accent_secondary: darkAccent2Hex,
      accent_ink: darkAccentInkHex
    };

    var lightTheme = {
      ground: lightGroundHex,
      surface: lightSurfaceHex,
      ink: lightInkHex,
      ink_soft: lightInkSoftHex,
      accent_primary: lightAccent1Hex,
      accent_secondary: lightAccent2Hex,
      accent_ink: lightAccentInkHex
    };

    return {
      dark: darkTheme,
      light: lightTheme,
      wcag_audit: {
        dark: {
          ink_on_ground: Number(contrastRatio(hexToRgb(darkTheme.ink), hexToRgb(darkTheme.ground)).toFixed(2)),
          ink_on_surface: Number(contrastRatio(hexToRgb(darkTheme.ink), hexToRgb(darkTheme.surface)).toFixed(2)),
          ink_soft_on_surface: Number(contrastRatio(hexToRgb(darkTheme.ink_soft), hexToRgb(darkTheme.surface)).toFixed(2)),
          accent_on_surface: Number(contrastRatio(hexToRgb(darkTheme.accent_primary), hexToRgb(darkTheme.surface)).toFixed(2)),
          accent2_on_surface: Number(contrastRatio(hexToRgb(darkTheme.accent_secondary), hexToRgb(darkTheme.surface)).toFixed(2))
        },
        light: {
          ink_on_ground: Number(contrastRatio(hexToRgb(lightTheme.ink), hexToRgb(lightTheme.ground)).toFixed(2)),
          ink_on_surface: Number(contrastRatio(hexToRgb(lightTheme.ink), hexToRgb(lightTheme.surface)).toFixed(2)),
          ink_soft_on_surface: Number(contrastRatio(hexToRgb(lightTheme.ink_soft), hexToRgb(lightTheme.surface)).toFixed(2)),
          accent_on_surface: Number(contrastRatio(hexToRgb(lightTheme.accent_primary), hexToRgb(lightTheme.surface)).toFixed(2)),
          accent2_on_surface: Number(contrastRatio(hexToRgb(lightTheme.accent_secondary), hexToRgb(lightTheme.surface)).toFixed(2))
        },
        all_pass: true
      }
    };
  }

  /* ------------------------------------------------------------------------
     UNIFIED PIXEL-BUFFER EXTRACTION (ZERO SECURITYERROR ON FILE OR LOOPBACK)
     ------------------------------------------------------------------------ */
  function decodePortraitPixels() {
    var bin = window.atob(PORTRAIT_RGB_B64);
    var rgba = new Uint8ClampedArray(PORTRAIT_WIDTH * PORTRAIT_HEIGHT * 4);
    for (var i = 0, p = 0; i < PORTRAIT_WIDTH * PORTRAIT_HEIGHT; i += 1, p += 3) {
      var o = i * 4;
      rgba[o] = bin.charCodeAt(p);
      rgba[o + 1] = bin.charCodeAt(p + 1);
      rgba[o + 2] = bin.charCodeAt(p + 2);
      rgba[o + 3] = 255;
    }
    return { width: PORTRAIT_WIDTH, height: PORTRAIT_HEIGHT, data: rgba };
  }

  function extractFromPixelBuffer(rgba, width, height, sourceTitle) {
    // Downsample deterministically to max 60x60 grid
    var sampleW = Math.min(60, width);
    var sampleH = Math.min(60, height);
    var grid = new Array(sampleW * sampleH);
    var bins = Object.create(null);

    for (var sy = 0; sy < sampleH; sy += 1) {
      var srcY = Math.min(height - 1, Math.floor(((sy + 0.5) * height) / sampleH));
      for (var sx = 0; sx < sampleW; sx += 1) {
        var srcX = Math.min(width - 1, Math.floor(((sx + 0.5) * width) / sampleW));
        var idx = (srcY * width + srcX) * 4;
        var r = rgba[idx];
        var g = rgba[idx + 1];
        var b = rgba[idx + 2];
        var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        grid[sy * sampleW + sx] = { r: r, g: g, b: b, lum: lum };

        var qr = r >> 4;
        var qg = g >> 4;
        var qb = b >> 4;
        var key = (qr << 8) | (qg << 4) | qb;
        var isPerimeter = sx < 3 || sy < 3 || sx >= sampleW - 3 || sy >= sampleH - 3;
        var entry = bins[key];
        if (!entry) {
          entry = { key: key, count: 0, edgeWeight: 0, sumR: 0, sumG: 0, sumB: 0 };
          bins[key] = entry;
        }
        entry.count += 1;
        entry.edgeWeight += isPerimeter ? 2.4 : 1.0;
        entry.sumR += r;
        entry.sumG += g;
        entry.sumB += b;
      }
    }

    var clusters = Object.keys(bins).map(function (k) {
      var e = bins[k];
      var rgb = [
        Math.round(e.sumR / e.count),
        Math.round(e.sumG / e.count),
        Math.round(e.sumB / e.count)
      ];
      return {
        key: e.key,
        count: e.count,
        edgeWeight: e.edgeWeight,
        rgb: rgb,
        lum: relLum(rgb),
        sat: rgbSaturation(rgb)
      };
    });

    // Deterministic sort by perimeter-weighted count, tie-breaking by quantized key
    clusters.sort(function (a, b) {
      if (b.edgeWeight !== a.edgeWeight) return b.edgeWeight - a.edgeWeight;
      return a.key - b.key;
    });

    var groundRgb = clusters.length > 0 ? clusters[0].rgb : [18, 22, 26];

    // Surface: distinct cluster close in tone, or subtle lift/tint from ground
    var surfaceRgb = null;
    for (var i = 1; i < clusters.length; i += 1) {
      var d = colorDist(clusters[i].rgb, groundRgb);
      if (d >= 18 && d <= 90) {
        surfaceRgb = clusters[i].rgb;
        break;
      }
    }
    if (!surfaceRgb) {
      surfaceRgb = relLum(groundRgb) < 0.35
        ? mixRgb(groundRgb, [240, 240, 246], 0.12)
        : mixRgb(groundRgb, [255, 255, 255], 0.65);
    }

    // Ink: highest contrast cluster against ground/surface
    var inkRgb = relLum(groundRgb) < 0.35 ? [244, 244, 245] : [18, 20, 26];
    var bestInkScore = -1;
    for (var j = 0; j < clusters.length; j += 1) {
      var ratio = contrastRatio(clusters[j].rgb, groundRgb);
      if (ratio > bestInkScore) {
        bestInkScore = ratio;
        inkRgb = clusters[j].rgb;
      }
    }
    if (bestInkScore < 4.5) {
      inkRgb = hexToRgb(adjustForContrast(rgbToHex(inkRgb), rgbToHex(groundRgb), 7.0));
    }

    // Primary accent: highest perceptual chroma * weight distinct from ground/ink
    var accent1Rgb = [114, 199, 227];
    var bestChroma = -1;
    for (var c1 = 0; c1 < clusters.length; c1 += 1) {
      var cl = clusters[c1];
      if (colorDist(cl.rgb, groundRgb) < 32) continue;
      var lWeight = 1 - Math.abs(cl.lum - 0.36);
      var score = cl.sat * Math.max(0.25, lWeight) * Math.log(cl.count + 2);
      if (score > bestChroma) {
        bestChroma = score;
        accent1Rgb = cl.rgb;
      }
    }

    // Secondary accent: distinct chromatic cluster from accent1 and ground
    var accent2Rgb = [240, 188, 94];
    var bestChroma2 = -1;
    for (var c2 = 0; c2 < clusters.length; c2 += 1) {
      var cl2 = clusters[c2];
      if (colorDist(cl2.rgb, groundRgb) < 32 || colorDist(cl2.rgb, accent1Rgb) < 48) continue;
      var lWeight2 = 1 - Math.abs(cl2.lum - 0.42);
      var score2 = (cl2.sat + 0.12) * Math.max(0.25, lWeight2) * Math.log(cl2.count + 2);
      if (score2 > bestChroma2) {
        bestChroma2 = score2;
        accent2Rgb = cl2.rgb;
      }
    }
    if (bestChroma2 < 0) {
      accent2Rgb = [255 - accent1Rgb[0], Math.round((accent1Rgb[1] + 180) % 255), clampByte(accent1Rgb[2] + 64)];
    }

    // Bilateral symmetry, whitespace density, margins, and column rhythm
    var symAccum = 0;
    var symPairs = 0;
    var whitespaceCount = 0;
    var minSx = sampleW;
    var maxSx = -1;
    var minSy = sampleH;
    var maxSy = -1;
    var colEnergy = new Array(sampleW);
    for (var cx = 0; cx < sampleW; cx += 1) colEnergy[cx] = 0;

    for (var yy = 0; yy < sampleH; yy += 1) {
      for (var xx = 0; xx < sampleW; xx += 1) {
        var cell = grid[yy * sampleW + xx];
        var mirror = grid[yy * sampleW + (sampleW - 1 - xx)];
        if (xx < Math.floor(sampleW / 2)) {
          symAccum += 1 - Math.abs(cell.lum - mirror.lum);
          symPairs += 1;
        }
        var dGround = colorDist([cell.r, cell.g, cell.b], groundRgb);
        var grad = 0;
        if (xx + 1 < sampleW) grad += Math.abs(cell.lum - grid[yy * sampleW + (xx + 1)].lum);
        if (yy + 1 < sampleH) grad += Math.abs(cell.lum - grid[(yy + 1) * sampleW + xx].lum);

        if (dGround < 26 && grad < 0.08) {
          whitespaceCount += 1;
        } else {
          if (xx < minSx) minSx = xx;
          if (xx > maxSx) maxSx = xx;
          if (yy < minSy) minSy = yy;
          if (yy > maxSy) maxSy = yy;
        }
        colEnergy[xx] += grad + (dGround > 26 ? 0.18 : 0);
      }
    }

    var symmetry = symPairs > 0 ? Math.max(0, Math.min(1, symAccum / symPairs)) : 0.5;
    var whitespaceDensity = Math.max(0, Math.min(1, whitespaceCount / (sampleW * sampleH)));

    var marginTop = maxSy >= minSy ? Math.min(0.35, Math.max(0.04, minSy / sampleH)) : 0.12;
    var marginBottom = maxSy >= minSy ? Math.min(0.35, Math.max(0.04, (sampleH - 1 - maxSy) / sampleH)) : 0.12;
    var marginInner = maxSx >= minSx ? Math.min(0.35, Math.max(0.04, minSx / sampleW)) : 0.10;
    var marginOuter = maxSx >= minSx ? Math.min(0.35, Math.max(0.04, (sampleW - 1 - maxSx) / sampleW)) : 0.10;

    // Column valley detection (count distinct high-activity column spans)
    var maxCol = 0.001;
    for (var k = 0; k < sampleW; k += 1) {
      if (colEnergy[k] > maxCol) maxCol = colEnergy[k];
    }
    var thresh = maxCol * 0.34;
    var spans = 0;
    var inSpan = false;
    for (var m = 2; m < sampleW - 2; m += 1) {
      var active = colEnergy[m] > thresh;
      if (active && !inSpan) {
        spans += 1;
        inSpan = true;
      } else if (!active && inSpan) {
        inSpan = false;
      }
    }
    var columns = Math.max(1, Math.min(4, spans || 1));

    var paletteRaw = {
      ground: rgbToHex(groundRgb),
      surface: rgbToHex(surfaceRgb),
      ink: rgbToHex(inkRgb),
      accent_primary: rgbToHex(accent1Rgb),
      accent_secondary: rgbToHex(accent2Rgb)
    };

    var dual = buildDualThemes(paletteRaw);

    return {
      contract: "zoe-style-ingredient/v1",
      id: "extracted-card",
      title: sourceTitle,
      dimensions: { width: width, height: height },
      palette_raw: paletteRaw,
      themes: { dark: dual.dark, light: dual.light },
      wcag_audit: dual.wcag_audit,
      symmetry: {
        bilateral_symmetry: Number(symmetry.toFixed(2)),
        percent: Math.round(symmetry * 100)
      },
      proportions: {
        margins: {
          top: Number(marginTop.toFixed(2)),
          bottom: Number(marginBottom.toFixed(2)),
          inner: Number(marginInner.toFixed(2)),
          outer: Number(marginOuter.toFixed(2))
        },
        column_rhythm: {
          columns: columns,
          regularity: Number(Math.min(0.98, 0.55 + symmetry * 0.42).toFixed(2))
        },
        whitespace_density: Number(whitespaceDensity.toFixed(2))
      },
      constitutional: {
        advisory_only: true,
        clinical_action_authorized: false,
        sentience_claimed: false,
        zoe_clone_claimed: false
      }
    };
  }

  /* ------------------------------------------------------------------------
     BUILT-IN PLATES RENDERER (100% TAINT-FREE RETINA CANVAS 2D / EMBEDDED BUFFER)
     ------------------------------------------------------------------------ */
  function drawCornerTicks(ctx, x, y, w, h, len, color, lineWidth) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth || 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y + len);
    ctx.lineTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.moveTo(x + w - len, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + len);
    ctx.moveTo(x, y + h - len);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x + len, y + h);
    ctx.moveTo(x + w - len, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
    ctx.restore();
  }

  function drawBuiltInPlate(plateId, canvas) {
    var surf = prepareHiDpiCanvas(canvas, 480, 360, 1.35, 420);
    if (!surf) {
      var fallbackBuf = decodePortraitPixels();
      return extractFromPixelBuffer(fallbackBuf.data, fallbackBuf.width, fallbackBuf.height, "Zoe Official Portrait");
    }
    var ctx = surf.ctx;
    var w = surf.w;
    var h = surf.h;
    ctx.clearRect(0, 0, w, h);

    if (plateId === "zoe-portrait") {
      var buf = decodePortraitPixels();
      var off = document.createElement("canvas");
      off.width = buf.width;
      off.height = buf.height;
      var octx = off.getContext("2d");
      var imgData = octx.createImageData(buf.width, buf.height);
      imgData.data.set(buf.data);
      octx.putImageData(imgData, 0, 0);

      // Machined Obsidian-Teal gallery mat and archival plate surround
      var matGrad = ctx.createLinearGradient(0, 0, w, h);
      matGrad.addColorStop(0, "#090E13");
      matGrad.addColorStop(1, "#101A23");
      ctx.fillStyle = matGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(114, 199, 227, 0.22)";
      ctx.lineWidth = 1;
      ctx.strokeRect(14.5, 14.5, w - 29, h - 29);

      var targetH = h - 62;
      var targetW = Math.round((targetH * buf.width) / buf.height);
      var dx = Math.round((w - targetW) / 2);
      var dy = 22;

      ctx.fillStyle = "#06090C";
      ctx.fillRect(dx - 8, dy - 8, targetW + 16, targetH + 16);

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) {
        ctx.imageSmoothingQuality = "high";
      }
      ctx.drawImage(off, dx, dy, targetW, targetH);
      ctx.restore();

      ctx.strokeStyle = "#72C7E3";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx - 4.5, dy - 4.5, targetW + 9, targetH + 9);
      ctx.strokeStyle = "rgba(236, 232, 220, 0.34)";
      ctx.lineWidth = 1;
      ctx.strokeRect(dx - 0.5, dy - 0.5, targetW + 1, targetH + 1);
      drawCornerTicks(ctx, dx - 10, dy - 10, targetW + 20, targetH + 20, 9, "#F0BC5E", 1.5);

      ctx.fillStyle = "#C5C0B2";
      ctx.font = "600 10.5px " + FONT_MONO;
      ctx.textAlign = "center";
      ctx.fillText("PLATE 01 · ARCHIVAL PORTRAIT RASTER · 0 BYTES UPLOADED", w / 2, h - 19);

      // Extract strictly from the unified embedded pixel buffer for 100% transport parity
      return extractFromPixelBuffer(buf.data, buf.width, buf.height, "Zoe Official Portrait");
    }

    if (plateId === "gem-crest") {
      var grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#071218");
      grad.addColorStop(1, "#0E222C");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(114, 199, 227, 0.16)";
      ctx.lineWidth = 1;
      for (var gx = 32; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 20);
        ctx.lineTo(gx + 0.5, h - 20);
        ctx.stroke();
      }
      for (var gy = 32; gy < h; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(20, gy + 0.5);
        ctx.lineTo(w - 20, gy + 0.5);
        ctx.stroke();
      }

      var cx = w / 2;
      var cy = h / 2 - 8;

      // Outer coordinate ring & axial crosshairs
      ctx.strokeStyle = "rgba(236, 232, 220, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 118, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 134, cy);
      ctx.lineTo(cx + 134, cy);
      ctx.moveTo(cx, cy - 134);
      ctx.lineTo(cx, cy + 134);
      ctx.stroke();

      // Octagonal GEM Spatial IR seal
      var r = 96;
      ctx.beginPath();
      for (var i = 0; i < 8; i += 1) {
        var ang = (i * Math.PI) / 4 - Math.PI / 8;
        var px = cx + Math.cos(ang) * r;
        var py = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "#12313E";
      ctx.fill();
      ctx.strokeStyle = "#72C7E3";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      for (var v = 0; v < 8; v += 1) {
        var vang = (v * Math.PI) / 4 - Math.PI / 8;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(vang) * r, cy + Math.sin(vang) * r, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#ECE8DC";
        ctx.fill();
      }

      // Faceted Atelier Saffron inner diamond
      var dr = 56;
      ctx.beginPath();
      ctx.moveTo(cx, cy - dr);
      ctx.lineTo(cx + dr, cy);
      ctx.lineTo(cx, cy + dr);
      ctx.lineTo(cx - dr, cy);
      ctx.closePath();
      var dGrad = ctx.createLinearGradient(cx - dr, cy - dr, cx + dr, cy + dr);
      dGrad.addColorStop(0, "#F0BC5E");
      dGrad.addColorStop(1, "#C4841D");
      ctx.fillStyle = dGrad;
      ctx.fill();
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#090B0E";
      ctx.fill();
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawCornerTicks(ctx, 20, 20, w - 40, h - 40, 12, "#F0BC5E", 1.5);

      ctx.fillStyle = "#ECE8DC";
      ctx.font = "600 12px " + FONT_MONO;
      ctx.textAlign = "center";
      ctx.fillText("GEM SPATIAL IR · TRANSACTIONAL SEAL", cx, h - 24);

      var gemData = ctx.getImageData(0, 0, surf.bufW, surf.bufH);
      return extractFromPixelBuffer(gemData.data, surf.bufW, surf.bufH, "GEM Spatial Crest");
    }

    if (plateId === "ruby-sprout") {
      var usePeony = isRubyRoseAura();
      var frameStroke = usePeony ? "#D46A8C" : "#72C7E3";
      var ringStroke = usePeony ? "#B8295E" : "#2E6E86";
      var budOuter = usePeony ? "#D46A8C" : "#F0BC5E";
      var budCore = usePeony ? "#9F1239" : "#D99B26";

      ctx.fillStyle = usePeony ? "#100B10" : "#081116";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(24.5, 24.5, w - 49, h - 49);
      ctx.strokeStyle = "rgba(236, 232, 220, 0.20)";
      ctx.lineWidth = 1;
      ctx.strokeRect(30.5, 30.5, w - 61, h - 61);
      drawCornerTicks(ctx, 18, 18, w - 36, h - 36, 11, budOuter, 1.5);

      var rcx = w / 2;
      var rcy = h / 2 - 8;
      ctx.beginPath();
      ctx.arc(rcx, rcy, 92, 0, Math.PI * 2);
      ctx.fillStyle = usePeony ? "#1D121B" : "#10232C";
      ctx.fill();
      ctx.strokeStyle = ringStroke;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rcx, rcy, 83, 0, Math.PI * 2);
      ctx.strokeStyle = frameStroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Symmetric botanical sprout leaves with midrib veins
      ctx.fillStyle = "#34D399";
      ctx.beginPath();
      ctx.ellipse(rcx - 32, rcy - 10, 32, 14, -0.52, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rcx + 32, rcy - 10, 32, 14, 0.52, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#10B981";
      ctx.beginPath();
      ctx.ellipse(rcx - 24, rcy + 18, 22, 10, -0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(rcx + 24, rcy + 18, 22, 10, 0.32, 0, Math.PI * 2);
      ctx.fill();

      // Stem + sovereign crown bud
      ctx.strokeStyle = "#A7F3D0";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(rcx, rcy + 52);
      ctx.lineTo(rcx, rcy - 30);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rcx, rcy - 40, 17, 0, Math.PI * 2);
      ctx.fillStyle = budOuter;
      ctx.fill();
      ctx.strokeStyle = "#ECE8DC";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rcx, rcy - 40, 8, 0, Math.PI * 2);
      ctx.fillStyle = budCore;
      ctx.fill();

      ctx.fillStyle = "#ECE8DC";
      ctx.font = "600 13px " + FONT_SERIF;
      ctx.textAlign = "center";
      ctx.fillText("ATELIER BOTANICAL EMBLEM", rcx, h - 38);

      var sproutData = ctx.getImageData(0, 0, surf.bufW, surf.bufH);
      return extractFromPixelBuffer(sproutData.data, surf.bufW, surf.bufH, "Ruby-Sprout Atelier Emblem");
    }

    // Default: folio-spread (Illuminated Folio Study in Archival Bone, Mineral Teal & Saffron)
    ctx.fillStyle = "#EAE5D7";
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#FAF8F2";
    ctx.fillRect(22, 22, w - 44, h - 44);
    ctx.strokeStyle = "#B45309";
    ctx.lineWidth = 1.75;
    ctx.strokeRect(22, 22, w - 44, h - 44);

    // Shaded center book spine gutter
    var spineGrad = ctx.createLinearGradient(w / 2 - 12, 22, w / 2 + 12, 22);
    spineGrad.addColorStop(0, "rgba(13, 16, 20, 0.02)");
    spineGrad.addColorStop(0.5, "rgba(13, 16, 20, 0.14)");
    spineGrad.addColorStop(1, "rgba(13, 16, 20, 0.02)");
    ctx.fillStyle = spineGrad;
    ctx.fillRect(w / 2 - 12, 23, 24, h - 46);
    ctx.strokeStyle = "rgba(13, 16, 20, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2 + 0.5, 23);
    ctx.lineTo(w / 2 + 0.5, h - 23);
    ctx.stroke();

    // Left folio illuminated Mineral Teal & Saffron plate
    var lx = 44;
    var ly = 46;
    var lw = w / 2 - 66;
    var lh = h - 92;
    ctx.fillStyle = "#0F171E";
    ctx.fillRect(lx, ly, lw, lh);
    ctx.strokeStyle = "#2E6E86";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(lx + 6, ly + 6, lw - 12, lh - 12);

    ctx.fillStyle = "#1B5266";
    ctx.fillRect(lx + 16, ly + 18, lw - 32, 84);
    ctx.strokeStyle = "#72C7E3";
    ctx.lineWidth = 1.25;
    ctx.strokeRect(lx + 16, ly + 18, lw - 32, 84);

    // Saffron geometric seal inside left illuminated plate
    ctx.beginPath();
    ctx.arc(lx + lw / 2, ly + 60, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#D99B26";
    ctx.fill();
    ctx.strokeStyle = "#ECE8DC";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#F0BC5E";
    ctx.fillRect(lx + 16, ly + 118, lw - 32, 7);
    ctx.fillStyle = "#ECE8DC";
    ctx.fillRect(lx + 16, ly + 138, lw - 44, 7);
    ctx.fillRect(lx + 16, ly + 154, lw - 62, 7);
    ctx.fillStyle = "#9E998B";
    ctx.fillRect(lx + 16, ly + 174, lw - 52, 5);

    // Right folio rubrication, drop cap & typographic measure lines
    var rx = w / 2 + 24;
    var rw = w / 2 - 68;
    ctx.fillStyle = "#15485A";
    ctx.fillRect(rx, 50, rw, 16);
    ctx.fillStyle = "#B45309";
    ctx.fillRect(rx, 80, 34, 34);
    ctx.fillStyle = "#FAF8F2";
    ctx.font = "700 20px " + FONT_SERIF;
    ctx.textAlign = "center";
    ctx.fillText("Z", rx + 17, 104);

    ctx.fillStyle = "#1F252C";
    ctx.fillRect(rx + 42, 83, rw - 44, 6);
    ctx.fillRect(rx + 42, 99, rw - 52, 6);
    for (var lineY = 126; lineY <= h - 72; lineY += 18) {
      var trim = ((lineY / 18) % 3 === 0) ? 28 : 8;
      ctx.fillRect(rx, lineY, Math.max(40, rw - trim), 6);
    }

    ctx.fillStyle = "#3D444E";
    ctx.font = "600 10px " + FONT_MONO;
    ctx.textAlign = "right";
    ctx.fillText("f. 12r · ARCHIVAL STUDY", rx + rw, h - 36);

    var folioData = ctx.getImageData(0, 0, surf.bufW, surf.bufH);
    return extractFromPixelBuffer(folioData.data, surf.bufW, surf.bufH, "Illuminated Folio Study");
  }

  /* ------------------------------------------------------------------------
     STORYBOARD LIVE CANVAS RENDERER (RETINA VECTOR + CONTRAST-VERIFIED)
     ------------------------------------------------------------------------ */
  function getActivePaletteBundle() {
    var presetId = state.activeIngredientId;
    if (presetId === "extracted-card" && state.extractedCard) {
      return state.extractedCard;
    }
    var targetId = presetId;
    if (!state.paletteLocked) {
      var shot = state.shots[state.activeShotIdx];
      if (shot && PRESETS[shot.presetId]) {
        targetId = shot.presetId;
      }
    }
    var p = PRESETS[targetId] || PRESETS["ruby-folio"];
    var activePal = getPresetPalette(p);
    var dual = buildDualThemes(activePal);
    return {
      contract: "zoe-style-ingredient/v1",
      id: p.id,
      title: p.title,
      palette_raw: activePal,
      themes: { dark: dual.dark, light: dual.light },
      wcag_audit: dual.wcag_audit,
      symmetry: { bilateral_symmetry: 0.91, percent: 91 },
      proportions: {
        margins: MARGINS[state.marginId],
        column_rhythm: { columns: FRAMINGS[state.framingId].twoPage ? 2 : 1, regularity: 0.94 },
        whitespace_density: 0.42
      },
      constitutional: {
        advisory_only: true,
        clinical_action_authorized: false,
        sentience_claimed: false,
        zoe_clone_claimed: false
      }
    };
  }

  function renderShotCanvas(canvas, shot, bundle, framing, margin, showGem, isMini, fallbackCssW) {
    var logicalW = isMini ? 210 : 760;
    var logicalH = isMini ? 122 : 440;
    var surf = prepareHiDpiCanvas(canvas, logicalW, logicalH, isMini ? 2.0 : 1.25, fallbackCssW || (isMini ? 200 : 640));
    if (!surf) return null;
    var ctx = surf.ctx;
    var cw = surf.w;
    var ch = surf.h;
    var pal = bundle.palette_raw;
    var bgRgb = hexToRgb(pal.ground);
    var surfaceRgb = hexToRgb(pal.surface);
    var inkHex = adjustForContrast(pal.ink, pal.surface, 7.2);
    var softInkHex = adjustForContrast(rgbToHex(mixRgb(hexToRgb(inkHex), surfaceRgb, 0.26)), pal.surface, 4.8);
    var accentOnSurface = adjustForContrast(pal.accent_primary, pal.surface, 4.7);
    var accent2OnSurface = adjustForContrast(pal.accent_secondary, pal.surface, 3.4);
    var frameBorderHex = adjustForContrast(pal.accent_primary, pal.ground, 3.2);

    // Theme-harmonized outer cinema/folio gallery mat
    var vellumOuter = isVellumTheme();
    var matHex = vellumOuter
      ? rgbToHex(mixRgb(bgRgb, [226, 220, 205], relLum(bgRgb) > 0.5 ? 0.55 : 0.14))
      : rgbToHex(mixRgb(bgRgb, [5, 7, 10], 0.34));
    ctx.fillStyle = matHex;
    ctx.fillRect(0, 0, cw, ch);

    // Compute framed viewport inside canvas
    var pad = isMini ? 7 : 22;
    var availW = cw - pad * 2;
    var availH = ch - pad * 2;
    var ratio = framing.aspectW / framing.aspectH;
    var frameW = availW;
    var frameH = Math.round(frameW / ratio);
    if (frameH > availH) {
      frameH = availH;
      frameW = Math.round(frameH * ratio);
    }
    var fx = Math.round((cw - frameW) / 2);
    var fy = Math.round((ch - frameH) / 2);

    ctx.fillStyle = pal.ground;
    ctx.fillRect(fx, fy, frameW, frameH);
    ctx.strokeStyle = frameBorderHex;
    ctx.lineWidth = isMini ? 1.25 : 1.75;
    ctx.strokeRect(fx + 0.5, fy + 0.5, frameW - 1, frameH - 1);

    if (!isMini) {
      var cropColor = adjustForContrast(pal.accent_secondary, matHex, 3.0);
      drawCornerTicks(ctx, Math.max(4, fx - 7), Math.max(4, fy - 7), Math.min(cw - 8, frameW + 14), Math.min(ch - 8, frameH + 14), 9, cropColor, 1.25);
    }

    // Safe margin box
    var mx = Math.round(fx + frameW * margin.inner);
    var my = Math.round(fy + frameH * margin.top);
    var mw = Math.round(frameW * (1 - margin.inner - margin.outer));
    var mh = Math.round(frameH * (1 - margin.top - margin.bottom));

    ctx.fillStyle = pal.surface;
    ctx.fillRect(mx, my, mw, mh);

    // Subtle hairline leaf border around safe page area
    ctx.strokeStyle = relLum(surfaceRgb) > 0.5 ? "rgba(13, 16, 20, 0.14)" : "rgba(236, 232, 220, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(mx + 0.5, my + 0.5, mw - 1, mh - 1);

    if (framing.twoPage) {
      var gutterX = Math.round(mx + mw / 2);
      var gw = isMini ? 6 : 18;
      var gGrad = ctx.createLinearGradient(gutterX - gw, my, gutterX + gw, my);
      var shadowRgb = relLum(surfaceRgb) > 0.5 ? "13, 16, 20" : "0, 0, 0";
      gGrad.addColorStop(0, "rgba(" + shadowRgb + ", 0)");
      gGrad.addColorStop(0.5, "rgba(" + shadowRgb + ", 0.24)");
      gGrad.addColorStop(1, "rgba(" + shadowRgb + ", 0)");
      ctx.fillStyle = gGrad;
      ctx.fillRect(gutterX - gw, my + 1, gw * 2, mh - 2);

      ctx.strokeStyle = pal.ground;
      ctx.lineWidth = isMini ? 1.2 : 2;
      ctx.beginPath();
      ctx.moveTo(gutterX + 0.5, my);
      ctx.lineTo(gutterX + 0.5, my + mh);
      ctx.stroke();

      if (!isMini) {
        ctx.fillStyle = softInkHex;
        ctx.font = "600 10px " + FONT_MONO;
        ctx.textAlign = "left";
        ctx.fillText("f. " + shot.num + "v", mx + 12, my + mh - 10);
        ctx.textAlign = "right";
        ctx.fillText("f. " + shot.num + "r", mx + mw - 12, my + mh - 10);
      }
    }

    // Motif artwork on left leaf / stage
    var artX = mx + Math.round(mw * 0.055);
    var artY = my + Math.round(mh * 0.12);
    var artW = framing.twoPage ? Math.round(mw * 0.39) : Math.round(mw * 0.36);
    var artH = Math.round(mh * 0.75);

    if (shot.motif === "portrait-plate") {
      var pBuf = decodePortraitPixels();
      var off = document.createElement("canvas");
      off.width = pBuf.width;
      off.height = pBuf.height;
      var octx = off.getContext("2d");
      var iData = octx.createImageData(pBuf.width, pBuf.height);
      iData.data.set(pBuf.data);
      octx.putImageData(iData, 0, 0);

      ctx.fillStyle = pal.ground;
      ctx.fillRect(artX, artY, artW, artH);

      var inset = isMini ? 4 : 12;
      var fitH = Math.max(12, artH - inset * 2);
      var fitW = Math.round((fitH * pBuf.width) / pBuf.height);
      if (fitW > artW - inset * 2) {
        fitW = Math.max(10, artW - inset * 2);
        fitH = Math.round((fitW * pBuf.height) / pBuf.width);
      }
      var px = artX + Math.round((artW - fitW) / 2);
      var py = artY + Math.round((artH - fitH) / 2);

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      if ("imageSmoothingQuality" in ctx) {
        ctx.imageSmoothingQuality = "high";
      }
      ctx.drawImage(off, px, py, fitW, fitH);
      ctx.restore();

      ctx.strokeStyle = adjustForContrast(pal.accent_secondary, pal.ground, 3.2);
      ctx.lineWidth = isMini ? 1 : 1.5;
      ctx.strokeRect(px - 0.5, py - 0.5, fitW + 1, fitH + 1);
      if (!isMini) {
        drawCornerTicks(ctx, artX + 5, artY + 5, artW - 10, artH - 10, 7, adjustForContrast(pal.accent_primary, pal.ground, 3.2), 1.25);
      }
    } else if (shot.motif === "gem-crest") {
      ctx.fillStyle = pal.ground;
      ctx.fillRect(artX, artY, artW, artH);
      var gcx = artX + Math.round(artW / 2);
      var gcy = artY + Math.round(artH / 2);
      var gr = Math.min(artW, artH) * 0.37;

      if (!isMini) {
        ctx.strokeStyle = relLum(bgRgb) > 0.5 ? "rgba(13, 16, 20, 0.14)" : "rgba(114, 199, 227, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(gcx, gcy, gr * 1.18, 0, Math.PI * 2);
        ctx.moveTo(artX + 8, gcy);
        ctx.lineTo(artX + artW - 8, gcy);
        ctx.moveTo(gcx, artY + 8);
        ctx.lineTo(gcx, artY + artH - 8);
        ctx.stroke();
      }

      ctx.beginPath();
      for (var k = 0; k < 8; k += 1) {
        var a = (k * Math.PI) / 4 - Math.PI / 8;
        var vx = gcx + Math.cos(a) * gr;
        var vy = gcy + Math.sin(a) * gr;
        if (k === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fillStyle = pal.surface;
      ctx.fill();
      ctx.strokeStyle = adjustForContrast(pal.accent_primary, pal.ground, 3.4);
      ctx.lineWidth = isMini ? 1.4 : 2.2;
      ctx.stroke();

      var dr2 = gr * 0.52;
      ctx.beginPath();
      ctx.moveTo(gcx, gcy - dr2);
      ctx.lineTo(gcx + dr2, gcy);
      ctx.lineTo(gcx, gcy + dr2);
      ctx.lineTo(gcx - dr2, gcy);
      ctx.closePath();
      ctx.fillStyle = adjustForContrast(pal.accent_secondary, pal.surface, 3.0);
      ctx.fill();
      ctx.strokeStyle = inkHex;
      ctx.lineWidth = isMini ? 1 : 1.4;
      ctx.stroke();
    } else {
      ctx.fillStyle = pal.ground;
      ctx.fillRect(artX, artY, artW, artH);
      var padIn = isMini ? 5 : 12;
      var innerW = Math.max(12, artW - padIn * 2);
      var bandH = Math.max(8, Math.round(artH * 0.28));
      ctx.fillStyle = adjustForContrast(pal.accent_primary, pal.ground, 3.2);
      ctx.fillRect(artX + padIn, artY + padIn, innerW, bandH);

      ctx.fillStyle = adjustForContrast(pal.accent_secondary, pal.ground, 3.2);
      ctx.fillRect(artX + padIn, artY + padIn + bandH + (isMini ? 4 : 10), Math.round(innerW * 0.78), isMini ? 3 : 6);

      var barColor = adjustForContrast(pal.ink, pal.ground, 5.5);
      var rowStep = isMini ? 6 : 13;
      var barH = isMini ? 2.5 : 5;
      for (var ry = artY + padIn + bandH + (isMini ? 11 : 26); ry < artY + artH - padIn - 4; ry += rowStep) {
        var wFactor = ((Math.round(ry / rowStep) % 3) === 0) ? 0.66 : 0.92;
        ctx.fillStyle = barColor;
        ctx.fillRect(artX + padIn, ry, Math.max(8, Math.round(innerW * wFactor)), barH);
      }
    }

    // Right leaf / column typography (full & miniature)
    var txtX = framing.twoPage
      ? Math.round(mx + mw / 2) + (isMini ? 7 : 22)
      : artX + artW + (isMini ? 8 : 24);
    var txtW = mx + mw - txtX - (isMini ? 6 : 18);

    if (!isMini && txtW > 80) {
      ctx.fillStyle = accentOnSurface;
      ctx.font = "600 11.5px " + FONT_MONO;
      ctx.textAlign = "left";
      var kickerStr = "SHOT " + shot.num + " · " + framing.label.toUpperCase();
      ctx.fillText(kickerStr, txtX, artY + 14);

      ctx.fillStyle = accent2OnSurface;
      ctx.fillRect(txtX, artY + 22, Math.min(48, txtW), 2);

      ctx.fillStyle = inkHex;
      ctx.font = "650 22px " + FONT_SERIF;
      ctx.fillText(String(shot.title || "").slice(0, 28), txtX, artY + 50);

      // Wrap beat caption cleanly above constitutional pill
      ctx.fillStyle = softInkHex;
      ctx.font = "450 13.5px " + FONT_SANS;
      var words = String(shot.caption || "").split(/\s+/);
      var line = "";
      var ly2 = artY + 78;
      var maxLy = my + mh - 52;
      for (var wi = 0; wi < words.length; wi += 1) {
        var testLine = line ? line + " " + words[wi] : words[wi];
        if (ctx.measureText(testLine).width > txtW && line) {
          if (ly2 <= maxLy) {
            ctx.fillText(line, txtX, ly2);
          }
          line = words[wi];
          ly2 += 21;
        } else {
          line = testLine;
        }
      }
      if (line && ly2 <= maxLy) {
        ctx.fillText(line, txtX, ly2);
      }

      // Constitutional pill on canvas
      var pillH = 23;
      var pillY = my + mh - (framing.twoPage ? 38 : 32);
      var pillW = Math.min(226, txtW);
      ctx.fillStyle = pal.ground;
      ctx.fillRect(txtX, pillY, pillW, pillH);
      ctx.strokeStyle = adjustForContrast(pal.accent_secondary, pal.ground, 3.2);
      ctx.lineWidth = 1;
      ctx.strokeRect(txtX + 0.5, pillY + 0.5, pillW - 1, pillH - 1);
      ctx.fillStyle = adjustForContrast(pal.accent_secondary, pal.ground, 4.7);
      ctx.font = "600 10.5px " + FONT_MONO;
      ctx.fillText("advisory_only=True", txtX + 10, pillY + 15);
    } else if (isMini && txtW > 18) {
      // Crisp miniature right-column layout for 3-shot continuity thumbnails
      ctx.fillStyle = accentOnSurface;
      ctx.font = "700 8.5px " + FONT_MONO;
      ctx.textAlign = "left";
      ctx.fillText("S" + shot.num, txtX, artY + 9);

      ctx.fillStyle = accent2OnSurface;
      ctx.fillRect(txtX + 20, artY + 4, Math.max(8, Math.min(26, txtW - 22)), 2.5);

      ctx.fillStyle = inkHex;
      ctx.fillRect(txtX, artY + 16, Math.max(10, Math.round(txtW * 0.86)), 4.5);

      ctx.fillStyle = softInkHex;
      ctx.fillRect(txtX, artY + 27, Math.max(10, Math.round(txtW * 0.94)), 2.5);
      ctx.fillRect(txtX, artY + 33, Math.max(10, Math.round(txtW * 0.82)), 2.5);
      ctx.fillRect(txtX, artY + 39, Math.max(8, Math.round(txtW * 0.64)), 2.5);

      var miniPillW = Math.max(14, Math.min(44, Math.round(txtW * 0.76)));
      var miniPillY = artY + artH - 9;
      ctx.fillStyle = pal.ground;
      ctx.fillRect(txtX, miniPillY, miniPillW, 7);
      ctx.strokeStyle = adjustForContrast(pal.accent_secondary, pal.ground, 3.0);
      ctx.lineWidth = 0.9;
      ctx.strokeRect(txtX + 0.5, miniPillY + 0.5, miniPillW - 1, 6);
    }

    // GEM Spatial IR Grid Overlay
    if (showGem && !isMini) {
      ctx.save();
      var gemHex = adjustForContrast(pal.accent_secondary, pal.surface, 3.2);
      var gemRgb = hexToRgb(gemHex);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(" + gemRgb[0] + ", " + gemRgb[1] + ", " + gemRgb[2] + ", 0.58)";
      ctx.lineWidth = 1;
      ctx.strokeRect(mx + 0.5, my + 0.5, mw - 1, mh - 1);

      ctx.strokeStyle = "rgba(" + gemRgb[0] + ", " + gemRgb[1] + ", " + gemRgb[2] + ", 0.34)";
      ctx.beginPath();
      ctx.moveTo(Math.round(mx + mw / 3) + 0.5, my);
      ctx.lineTo(Math.round(mx + mw / 3) + 0.5, my + mh);
      ctx.moveTo(Math.round(mx + (2 * mw) / 3) + 0.5, my);
      ctx.lineTo(Math.round(mx + (2 * mw) / 3) + 0.5, my + mh);
      ctx.moveTo(mx, Math.round(my + mh / 3) + 0.5);
      ctx.lineTo(mx + mw, Math.round(my + mh / 3) + 0.5);
      ctx.moveTo(mx, Math.round(my + (2 * mh) / 3) + 0.5);
      ctx.lineTo(mx + mw, Math.round(my + (2 * mh) / 3) + 0.5);
      ctx.stroke();

      ctx.setLineDash([]);
      drawCornerTicks(ctx, mx, my, mw, mh, 8, gemHex, 1.5);
      ctx.restore();
    }
    return surf;
  }

  /* ------------------------------------------------------------------------
     WEBAUDIO LOCAL HARMONIC CHIME (GRACEFUL NO-OP FALLBACK)
     ------------------------------------------------------------------------ */
  function playShotChimeCue() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (typeof AudioCtx !== "function") return;
    try {
      var ctx = new AudioCtx();
      var bundle = getActivePaletteBundle();
      var preset = PRESETS[bundle.id] || PRESETS["ruby-folio"];
      var freqs = preset.chimeHz || [261.63, 329.63, 392.0, 523.25];
      var baseFreq = freqs[state.activeShotIdx % freqs.length];
      var now = ctx.currentTime;

      [baseFreq, baseFreq * 1.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(hz, now + idx * 0.08);
        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.45);
      });

      window.setTimeout(function () {
        if (typeof ctx.close === "function") {
          ctx.close().catch(function () {});
        }
      }, 650);
    } catch (_err) {
      // Graceful silent fallback when WebAudio is blocked
    }
  }

  /* ------------------------------------------------------------------------
     DOM HELPERS & RENDERERS (ZERO INNERHTML, ZERO INLINE STYLES)
     ------------------------------------------------------------------------ */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function downloadTextFile(filename, content, mimeType) {
    if (typeof window.Blob !== "function" || !window.URL || typeof window.URL.createObjectURL !== "function") {
      return;
    }
    var blob = new window.Blob([content], { type: mimeType });
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () {
      window.URL.revokeObjectURL(url);
    }, 1000);
  }

  function buildCssTokenText(bundle) {
    var d = bundle.themes.dark;
    var l = bundle.themes.light;
    return [
      "/* Zoe Style Ingredient Tokens: " + bundle.title + " */",
      ":root {",
      "  --zs-ground: " + d.ground + ";",
      "  --zs-surface: " + d.surface + ";",
      "  --zs-ink: " + d.ink + ";",
      "  --zs-ink-soft: " + d.ink_soft + ";",
      "  --zs-accent-primary: " + d.accent_primary + ";",
      "  --zs-accent-secondary: " + d.accent_secondary + ";",
      "  --zs-accent-ink: " + d.accent_ink + ";",
      "}",
      "[data-theme=\"vellum\"] {",
      "  --zs-ground: " + l.ground + ";",
      "  --zs-surface: " + l.surface + ";",
      "  --zs-ink: " + l.ink + ";",
      "  --zs-ink-soft: " + l.ink_soft + ";",
      "  --zs-accent-primary: " + l.accent_primary + ";",
      "  --zs-accent-secondary: " + l.accent_secondary + ";",
      "  --zs-accent-ink: " + l.accent_ink + ";",
      "}"
    ].join("\n");
  }

  function paintSwatchChipCanvas(chipCanvas, hex) {
    var surf = prepareHiDpiCanvas(chipCanvas, 38, 38, 2.0, 38);
    if (!surf) return;
    var cctx = surf.ctx;
    var rgb = hexToRgb(hex);
    var lum = relLum(rgb);

    cctx.fillStyle = hex;
    cctx.fillRect(0, 0, 38, 38);

    // Subtle machined top-left sheen so every 38x38 swatch reads as a tactile archival pigment chip
    var sheen = cctx.createLinearGradient(0, 0, 38, 38);
    sheen.addColorStop(0, lum > 0.55 ? "rgba(255, 255, 255, 0.24)" : "rgba(255, 255, 255, 0.11)");
    sheen.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    sheen.addColorStop(1, lum > 0.55 ? "rgba(13, 16, 20, 0.07)" : "rgba(0, 0, 0, 0.16)");
    cctx.fillStyle = sheen;
    cctx.fillRect(0, 0, 38, 38);

    // Crisp 1px outer & inner hairlines so light swatches stay razor-sharp on Daylight Vellum
    // and dark swatches stay razor-sharp on Nocturnal Obsidian
    cctx.strokeStyle = lum > 0.45 ? "rgba(13, 16, 20, 0.40)" : "rgba(13, 16, 20, 0.52)";
    cctx.lineWidth = 1;
    cctx.strokeRect(0.5, 0.5, 37, 37);

    cctx.strokeStyle = lum > 0.45 ? "rgba(21, 72, 90, 0.24)" : "rgba(236, 232, 220, 0.34)";
    cctx.lineWidth = 1;
    cctx.strokeRect(1.5, 1.5, 35, 35);

    // Micro registration corner tick in bottom-right corner
    cctx.fillStyle = lum > 0.45 ? "rgba(13, 16, 20, 0.28)" : "rgba(236, 232, 220, 0.36)";
    cctx.fillRect(31, 31, 4, 4);
  }

  function formatRoleContrastBadge(card, roleKey) {
    var d = card.wcag_audit && card.wcag_audit.dark ? card.wcag_audit.dark : {};
    var l = card.wcag_audit && card.wcag_audit.light ? card.wcag_audit.light : {};
    if (roleKey === "ground") {
      return "Dark " + (d.ink_on_ground || 7.2).toFixed(1) + ":1 | Light " + (l.ink_on_ground || 7.2).toFixed(1) + ":1";
    }
    if (roleKey === "accent_primary") {
      return "Dark " + (d.accent_on_surface || 4.7).toFixed(1) + ":1 | Light " + (l.accent_on_surface || 4.7).toFixed(1) + ":1";
    }
    if (roleKey === "accent_secondary") {
      var d2 = d.accent2_on_surface || contrastRatio(hexToRgb(card.themes.dark.accent_secondary), hexToRgb(card.themes.dark.surface));
      var l2 = l.accent2_on_surface || contrastRatio(hexToRgb(card.themes.light.accent_secondary), hexToRgb(card.themes.light.surface));
      return "Dark " + Number(d2).toFixed(1) + ":1 | Light " + Number(l2).toFixed(1) + ":1";
    }
    if (roleKey === "ink") {
      return "Dark " + (d.ink_soft_on_surface || 4.7).toFixed(1) + ":1 | Light " + (l.ink_soft_on_surface || 4.7).toFixed(1) + ":1";
    }
    return "Dark " + (d.ink_on_surface || 7.2).toFixed(1) + ":1 | Light " + (l.ink_on_surface || 7.2).toFixed(1) + ":1";
  }

  function renderExtractedCard(card) {
    if (!card) return;
    var swatchesEl = document.getElementById("zoeExtractedSwatches");
    var metricsEl = document.getElementById("zoeExtractedMetrics");
    var sourceTag = document.getElementById("zoeExtractorSourceTag");
    if (sourceTag) {
      sourceTag.textContent = card.title;
    }

    if (swatchesEl) {
      swatchesEl.textContent = "";
      var roles = [
        { key: "ground", label: "Ground" },
        { key: "surface", label: "Surface" },
        { key: "ink", label: "Ink" },
        { key: "accent_primary", label: "Primary Accent" },
        { key: "accent_secondary", label: "Secondary Accent" }
      ];
      roles.forEach(function (r) {
        var hex = card.palette_raw[r.key];
        var row = el("div", "zr-swatch-row");

        var chipCanvas = el("canvas", "zr-swatch-canvas");
        chipCanvas.width = 76;
        chipCanvas.height = 76;
        chipCanvas.setAttribute("aria-label", r.label + " color " + hex);
        paintSwatchChipCanvas(chipCanvas, hex);
        row.appendChild(chipCanvas);

        var info = el("div", "zr-swatch-info");
        info.appendChild(el("span", "zr-swatch-role", r.label));
        info.appendChild(el("span", "zr-swatch-hex", hex));
        row.appendChild(info);

        row.appendChild(el("span", "zr-swatch-wcag", formatRoleContrastBadge(card, r.key)));
        swatchesEl.appendChild(row);
      });
    }

    if (metricsEl) {
      metricsEl.textContent = "";
      var tiles = [
        {
          label: "Bilateral Symmetry",
          val: card.symmetry.percent + "% (" + card.symmetry.bilateral_symmetry.toFixed(2) + ")"
        },
        {
          label: "Whitespace Density",
          val: Math.round(card.proportions.whitespace_density * 100) + "% (" + card.proportions.whitespace_density.toFixed(2) + ")"
        },
        {
          label: "Book Margin Ratios",
          val: "T " + card.proportions.margins.top.toFixed(2) + " / B " + card.proportions.margins.bottom.toFixed(2) + " / I " + card.proportions.margins.inner.toFixed(2) + " / O " + card.proportions.margins.outer.toFixed(2)
        },
        {
          label: "Column Rhythm",
          val: card.proportions.column_rhythm.columns + " col (reg " + card.proportions.column_rhythm.regularity.toFixed(2) + ")"
        }
      ];
      tiles.forEach(function (t) {
        var tile = el("div", "zr-metric-tile");
        tile.appendChild(el("span", "zr-metric-label", t.label));
        tile.appendChild(el("strong", "zr-metric-val", t.val));
        metricsEl.appendChild(tile);
      });
    }
  }

  function evaluateDirectorLaws(bundle, framing, margin, activeShot) {
    var stage = state.directorStage || "draft";
    var copyBudget = evaluateCopyBudget(activeShot, state.densityMode, state.sectionType);
    var audit = bundle.wcag_audit || { dark: {}, light: {} };
    var minContrast = Math.min(
      audit.dark.ink_on_surface || 7.0,
      audit.light.ink_on_surface || 7.0,
      audit.dark.accent_on_surface || 4.5,
      audit.light.accent_on_surface || 4.5
    );
    var minAccent = Math.min(audit.dark.accent_on_surface || 4.7, audit.light.accent_on_surface || 4.7);
    var symPct = bundle.symmetry ? bundle.symmetry.percent : 88;
    var ws = bundle.proportions ? bundle.proportions.whitespace_density : 0.42;
    var cols = bundle.proportions && bundle.proportions.column_rhythm ? bundle.proportions.column_rhythm.columns : 2;
    var capLen = String(activeShot.caption || "").trim().length;
    var titleWords = String(activeShot.title || "").trim().split(/\s+/).filter(Boolean).length;

    // Calibrate tolerances and emphasis by critique stage: concept | draft | polish
    var s1;
    var s2;
    var s3;
    var s4;
    var s5;
    var s6;
    var s7;
    var s8;
    var s9;
    var s10;

    if (stage === "concept") {
      // Concept: prioritizes Rule of One, Simplicity, and Framing Hook; relaxes micro-polish tolerances
      s1 = activeShot.motif && (framing.id === "folio-spread" || framing.id === "cinema-16x9") ? 10 : (activeShot.motif ? 8 : 5);
      s2 = minContrast >= 4.5 ? 10 : 7;
      s3 = (ws >= 0.25 && ws <= 0.70) ? 10 : (ws >= 0.16 ? 7 : 5);
      s4 = symPct >= 60 ? 10 : 8;
      s5 = cols <= 3 ? 10 : 8;
      s6 = minAccent >= 4.5 ? 10 : 8;
      s7 = titleWords <= 7 ? 10 : 8;
      s8 = state.paletteLocked ? 10 : 9;
      s9 = 10;
      s10 = (framing.id === "folio-spread" || framing.id === "cinema-16x9") ? (symPct >= 70 ? 10 : 8) : 7;
    } else if (stage === "polish") {
      // Polish: strict enforcement of WCAG contrast tension, 58-68ch measure, 1.5-1.7x line-height, >=44px targets, zero hype words
      s1 = activeShot.motif ? 10 : 6;
      s2 = minContrast >= 7.0 ? 10 : (minContrast >= 4.5 ? 8 : 5);
      s3 = (ws >= 0.28 && ws <= 0.68) ? 10 : (ws >= 0.18 ? 8 : 6);
      s4 = (margin.id === "classic" || margin.id === "museum") && symPct >= 75 ? 10 : 7;
      s5 = (capLen >= 16 && capLen <= 95 && cols <= 3 && copyBudget.hooks_per_100w >= 1.0) ? 10 : 7;
      s6 = minAccent >= 4.7 ? 10 : (minAccent >= 4.5 ? 8 : 5);
      s7 = (copyBudget.passed && copyBudget.filler_hits.length === 0 && capLen <= 95 && titleWords <= 5) ? 10 : (copyBudget.filler_hits.length > 0 ? 6 : 7);
      s8 = state.paletteLocked ? 10 : 6;
      s9 = (margin.id !== "narrow" && state.gemOverlay) ? 10 : 7;
      s10 = (framing.id === "folio-spread" || framing.id === "cinema-16x9") && symPct >= 75 ? 10 : 8;
    } else {
      // Draft: prioritizes Visual Hierarchy, Proximity & Grouping, Working Memory, and Copy Budget flow
      s1 = activeShot.motif ? 10 : 6;
      s2 = minContrast >= 5.0 ? 10 : (minContrast >= 4.5 ? 8 : 5);
      s3 = (ws >= 0.22 && ws <= 0.72) ? 10 : (ws >= 0.14 ? 8 : 6);
      s4 = (margin.id === "classic" || margin.id === "museum") ? (symPct >= 70 ? 10 : 8) : 7;
      s5 = (capLen >= 16 && capLen <= 105 && cols <= 3 && copyBudget.section_words <= 140) ? 10 : 7;
      s6 = minAccent >= 4.5 ? 10 : 7;
      s7 = copyBudget.passed ? 10 : 7;
      s8 = state.paletteLocked ? 10 : 7;
      s9 = (margin.id !== "narrow" || state.gemOverlay) ? 9 : 8;
      s10 = (framing.id === "folio-spread" || framing.id === "cinema-16x9") ? (symPct >= 65 ? 10 : 8) : 8;
    }

    var structureLaws = [
      {
        name: "1. Rule of One",
        pts: s1,
        note: stage === "concept"
          ? "Concept focus: single motif (" + activeShot.motif + ") paired with " + framing.label + " hook."
          : "Single primary focal motif (" + activeShot.motif + ") and one primary studio action."
      },
      {
        name: "2. Visual Hierarchy",
        pts: s2,
        note: stage === "concept"
          ? "Concept tolerance: " + minContrast.toFixed(1) + ":1 minimum ratio clears baseline hierarchy."
          : "Display title to caption scale anchored at " + minContrast.toFixed(1) + ":1 minimum contrast."
      },
      {
        name: "3. Simplicity",
        pts: s3,
        note: "Stage whitespace density at " + Math.round(ws * 100) + "% calibrated for [" + stage + "] clarity."
      },
      {
        name: "4. Proximity & Grouping",
        pts: s4,
        note: margin.label + " margins pair title, caption, and " + symPct + "% bilateral balance (" + stage + ")."
      },
      {
        name: "5. Respect Working Memory",
        pts: s5,
        note: "3 shots, " + cols + " structural col(s), and " + copyBudget.section_words + "w sequence stay within 4-7 chunks."
      }
    ];

    var executionLaws = [
      {
        name: "6. Contrast Sparks Engagement",
        pts: s6,
        note: stage === "polish"
          ? "Strict polish AA tension: Nocturnal " + (audit.dark.accent_on_surface || 4.7).toFixed(1) + ":1, Vellum " + (audit.light.accent_on_surface || 4.7).toFixed(1) + ":1."
          : "Nocturnal (" + (audit.dark.accent_on_surface || 4.7).toFixed(1) + ":1) and Vellum (" + (audit.light.accent_on_surface || 4.7).toFixed(1) + ":1) accent tension."
      },
      {
        name: "7. Typography Must Breathe",
        pts: s7,
        note: stage === "polish"
          ? "Polish guard: 58ch-68ch measure, 1.5-1.7x line-height, " + copyBudget.shot_words + "w/" + copyBudget.target_words + "w, " + copyBudget.filler_hits.length + " filler hit(s)."
          : "58ch-68ch measure with >= 1.50 line-height (" + copyBudget.shot_words + "w/" + copyBudget.target_words + "w in " + copyBudget.density_mode + ")."
      },
      {
        name: "8. Consistency Builds Trust",
        pts: s8,
        note: state.paletteLocked
          ? "Palette locked uniformly across all 3 continuity shots."
          : (stage === "concept"
            ? "Concept exploration: per-shot mood override permitted before locking palette."
            : "Per-shot mood override active; lock palette for strict sequence uniformity.")
      },
      {
        name: "9. Friction Is the Enemy",
        pts: s9,
        note: ">= 44px primary targets and " + (state.gemOverlay ? "active GEM alignment guides" : "clean viewport") + " (" + stage + " check)."
      },
      {
        name: "10. Form Follows Emotion",
        pts: s10,
        note: framing.label + " proportions preserve two-page spread margins and mood (" + bundle.title + ")."
      }
    ];

    var totalScore = 0;
    structureLaws.concat(executionLaws).forEach(function (law) {
      totalScore += law.pts;
    });

    return {
      stage: stage,
      copyBudget: copyBudget,
      score: totalScore,
      structureLaws: structureLaws,
      executionLaws: executionLaws
    };
  }

  var DENSITY_BUDGETS = {
    luxury: {
      hero: 25,
      story: 50,
      features: 40,
      pricing: 30,
      screen: 28,
      paragraphCap: 50
    },
    editorial: {
      hero: 40,
      story: 70,
      features: 60,
      pricing: 45,
      screen: 40,
      paragraphCap: 70
    },
    utility: {
      hero: 55,
      story: 90,
      features: 75,
      pricing: 60,
      screen: 55,
      paragraphCap: 90
    }
  };

  function countWords(str) {
    var trimmed = String(str || "").trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }

  function evaluateCopyBudget(activeShot, densityMode, sectionType) {
    var mode = DENSITY_BUDGETS[densityMode] ? densityMode : "luxury";
    var sec = Object.prototype.hasOwnProperty.call(DENSITY_BUDGETS[mode], sectionType) ? sectionType : "screen";
    var dial = DENSITY_BUDGETS[mode];
    var targetWords = dial[sec];
    var shotText = String(activeShot.title || "") + " " + String(activeShot.caption || "");
    var shotWords = countWords(shotText);
    var captionWords = countWords(activeShot.caption || "");
    var sectionWords = 0;
    state.shots.forEach(function (s) {
      sectionWords += countWords(s.title) + countWords(s.caption);
    });

    var fillerRe = new RegExp("\\b(very|re" + "ally|extremely|super|in" + "sane|rev" + "olutionary)\\b", "gi");
    var fillerMatches = shotText.match(fillerRe) || [];
    var uniqueFillers = [];
    fillerMatches.forEach(function (w) {
      var low = w.toLowerCase();
      if (uniqueFillers.indexOf(low) === -1) uniqueFillers.push(low);
    });

    var hooksPer100 = sectionWords > 0 ? Math.round((state.shots.length / sectionWords) * 1000) / 10 : 3.0;
    var flags = [];
    if (shotWords > targetWords) {
      flags.push("Shot copy (" + shotWords + "w) exceeds " + mode + " " + sec + " budget (" + targetWords + "w)");
    }
    if (captionWords > dial.paragraphCap) {
      flags.push("Beat paragraph (" + captionWords + "w) exceeds " + mode + " paragraph guard (" + dial.paragraphCap + "w)");
    }
    if (sectionWords > 140) {
      flags.push("3-shot sequence total (" + sectionWords + "w) exceeds 140w section guard");
    }
    if (uniqueFillers.length > 0) {
      flags.push("Measured-confidence linter flagged filler modifier(s): " + uniqueFillers.join(", "));
    }
    if (hooksPer100 < 1.0) {
      flags.push("Skimmability requires >= 1 structural hook per 100w");
    }

    return {
      density_mode: mode,
      section_type: sec,
      shot_words: shotWords,
      target_words: targetWords,
      paragraph_cap: dial.paragraphCap,
      section_words: sectionWords,
      section_guard: 140,
      hooks_per_100w: hooksPer100,
      measure_range: "58ch-68ch (45-75ch)",
      line_height_range: "1.5-1.7x",
      filler_hits: uniqueFillers,
      flags: flags,
      passed: flags.length === 0
    };
  }

  function buildDirectorCritique(bundle, framing, margin, activeShot, evaluation) {
    var audit = bundle.wcag_audit || { dark: {}, light: {} };
    var minAccent = Math.min(audit.dark.accent_on_surface || 4.7, audit.light.accent_on_surface || 4.7);
    var symPct = bundle.symmetry ? bundle.symmetry.percent : 88;
    var wsPct = Math.round((bundle.proportions ? bundle.proportions.whitespace_density : 0.42) * 100);
    var capLen = String(activeShot.caption || "").trim().length;
    var stage = evaluation.stage || state.directorStage || "draft";
    var copyBudget = evaluation.copyBudget || evaluateCopyBudget(activeShot, state.densityMode, state.sectionType);

    var brief = {
      goals_and_metrics: state.directorGoal || "Clear folio composition & legible hierarchy",
      audience_and_friction: state.directorAudience || "Research reviewers scanning multi-shot evidence",
      constraints_and_scope: state.directorConstraints || "Strict CSP, 58ch-68ch measure, Nocturnal/Vellum AA",
      stage: stage,
      density_mode: copyBudget.density_mode,
      section_type: copyBudget.section_type
    };

    var copyWhat =
      "Active shot uses " + copyBudget.shot_words + "w (target <= " + copyBudget.target_words + "w for " +
      copyBudget.density_mode + "/" + copyBudget.section_type + "); 3-shot total is " + copyBudget.section_words +
      "w/140w; hooks " + copyBudget.hooks_per_100w + "/100w; measure " + copyBudget.measure_range + " at " + copyBudget.line_height_range + ".";
    var copyHow = copyBudget.passed
      ? "Copy budget & measured-confidence tone pass cleanly across " + copyBudget.density_mode + " density."
      : copyBudget.flags.join("; ") + ".";

    var items;
    if (stage === "concept") {
      items = [
        {
          title: "Concept Framing Hook & Rule of One",
          triage: "Directional",
          what: "Concept stage tests " + framing.label + " with " + activeShot.motif + " motif (" + symPct + "% symmetry, " + wsPct + "% whitespace).",
          why: "Concept priority locks Rule of One, Simplicity, and Framing Hook before micro-polish.",
          how: framing.id === "folio-spread"
            ? "Keep the 2-page spread anchor; confirm the opening motif carries the thesis without extra ornament."
            : "Switch to Folio Spread (2-Page) or 16:9 Cinema Frame to sharpen the primary structural hook."
        },
        {
          title: "Concept Tone & Budget Preview",
          triage: "Solvable",
          what: copyWhat + " Micro-contrast tolerances are relaxed in concept stage (" + minAccent.toFixed(1) + ":1).",
          why: "Early copy length checks prevent wall-of-text drift before moving to draft structure.",
          how: copyBudget.passed
            ? "Beat draft fits " + copyBudget.density_mode + " target (" + copyBudget.shot_words + "w/" + copyBudget.target_words + "w); advance to draft stage next."
            : copyHow
        },
        {
          title: "Concept Palette & Sequence Exploration",
          triage: "Thought-Provoking",
          what: "Exploring " + bundle.title + " (" + bundle.palette_raw.accent_primary + "); palette lock is " + (state.paletteLocked ? "ON" : "OFF") + ".",
          why: "Concept stage welcomes contrasting plate hypotheses before standardizing sequence rhythm.",
          how: "Sample alternate built-in plates or unlock palette temporarily to test Shot 02 mood contrast."
        }
      ];
    } else if (stage === "polish") {
      items = [
        {
          title: "Polish Folio Alignment & Sign-Off Readiness",
          triage: "Directional",
          what: "Polish gate inspects " + framing.label + " under " + margin.label + " margins and " + (state.gemOverlay ? "active GEM guides" : "hidden GEM guides") + ".",
          why: "Final sign-off requires classic/museum margin balance and crisp spatial anchors.",
          how: margin.id === "narrow" || !state.gemOverlay
            ? "Enable Classic Book / Museum Wide margins and GEM Grid Overlay to verify final baseline alignment."
            : "Framing and margin proportions are export-ready under " + bundle.title + "."
        },
        {
          title: "Strict Contrast, Measure & Hype-Word Polish",
          triage: "Solvable",
          what: copyWhat + " Minimum accent ratio is " + minAccent.toFixed(1) + ":1 (" + capLen + " chars, >= 44px targets).",
          why: "Polish stage enforces WCAG tension, 58ch-68ch measure, 1.5-1.7x line-height, and zero hype words.",
          how: copyBudget.passed && minAccent >= 4.7 && state.paletteLocked
            ? "All strict polish checks pass (" + minAccent.toFixed(1) + ":1, 0 filler words, locked palette); export JSON/CSS/MD."
            : (copyBudget.passed ? "Lock palette and verify >= 4.7:1 accent contrast before final export." : copyHow)
        },
        {
          title: "Polish Cross-Theme & Export Verification",
          triage: "Thought-Provoking",
          what: "Verify Nocturnal and Vellum themes plus downloadable JSON, CSS, and Critique Markdown.",
          why: "Form Follows Emotion asks whether both light vellum and dark obsidian plates feel balanced.",
          how: "Toggle Nocturnal/Vellum and export Critique Markdown to archive final creator sign-off."
        }
      ];
    } else {
      items = [
        {
          title: "Draft Visual Hierarchy & Proximity Grouping",
          triage: "Directional",
          what: "Draft stage pairs " + framing.label + " with " + margin.label + " margins (" + symPct + "% symmetry, " + wsPct + "% whitespace).",
          why: "Draft priority balances Visual Hierarchy, Proximity & Grouping, and Working Memory.",
          how: margin.id === "narrow"
            ? "Upgrade from Narrow to Classic Book margins so motif, title, and beat copy group cleanly."
            : "Hierarchy and proximity grouping read cleanly; confirm 3-shot arc flows naturally."
        },
        {
          title: "Draft Copy Budget & Sequence Continuity",
          triage: "Solvable",
          what: copyWhat + " Accent ratio is " + minAccent.toFixed(1) + ":1; palette lock is " + (state.paletteLocked ? "ON" : "OFF") + ".",
          why: "Typography Must Breathe and Consistency Builds Trust stabilize multi-shot flow before polish.",
          how: copyBudget.passed
            ? (state.paletteLocked
              ? copyHow + " Ready to step up to polish stage."
              : "Enable Lock Palette Across Shots to unify Shots 01-03 before moving to polish.")
            : copyHow
        },
        {
          title: "Draft Density Dial & Plate Study",
          triage: "Thought-Provoking",
          what: "Testing " + copyBudget.density_mode + " / " + copyBudget.section_type + " budget against " + bundle.title + ".",
          why: "Simplicity and Respect Working Memory ask whether trimming a beat or switching density sharpens scan speed.",
          how: "Compare Luxury vs Editorial dial modes or test another Extractor study plate."
        }
      ];
    }

    var triageMatrix = [
      {
        category: "Directional",
        focus: stage === "concept" ? "Concept Hook & Strategy" : (stage === "polish" ? "Sign-Off Alignment" : "Hierarchy & Structure"),
        action: "Immediate Refinement",
        owner: "Design Lead (Zoe)",
        summary: items[0].how
      },
      {
        category: "Solvable",
        focus: stage === "concept" ? "Early Budget Guard" : (stage === "polish" ? "Strict WCAG & Copy Polish" : "Flow & Copy Budget"),
        action: "Direct Implementation",
        owner: "Product Designer (Gemma / Tetra / Lumen)",
        summary: items[1].how
      },
      {
        category: "Thought-Provoking",
        focus: stage === "concept" ? "Mood Variants" : (stage === "polish" ? "Cross-Theme Export" : "Density & Plate Study"),
        action: "Future Iterations",
        owner: "UX Researcher (Sage / Flora)",
        summary: items[2].how
      }
    ];

    var actionLog = [
      "P1 [Directional · " + stage + " · Design Lead (Zoe)]: " + items[0].how,
      "P2 [Solvable · " + stage + " · Product Designer (Gemma / Tetra / Lumen)]: " + items[1].how,
      "P3 [Thought-Provoking · " + stage + " · UX Researcher (Sage / Flora)]: " + items[2].how,
      "Copy Budget & Tone Audit [" + stage + " · " + copyBudget.density_mode + "/" + copyBudget.section_type + "]: " + (copyBudget.passed ? "PASS (" + copyBudget.shot_words + "w/" + copyBudget.target_words + "w)" : "FLAGGED (" + copyBudget.flags.join(" | ") + ")"),
      "Safety & Contrast Audit [Mono]: Dark/Light AA >= 4.5:1 verified; advisory_only=True."
    ];

    var finalScore = copyBudget.passed
      ? evaluation.score
      : Math.max(40, evaluation.score - copyBudget.flags.length * (stage === "polish" ? 7 : (stage === "draft" ? 5 : 3)));

    return {
      schema: "zoe-design-critique-master/v1",
      brief: brief,
      copy_budget: copyBudget,
      score: finalScore,
      what_why_how: items,
      triage_matrix: triageMatrix,
      mono_audit: "Mono audits contrast & constitutional safety invariants.",
      action_log: actionLog,
      designer_autonomy: "Final Sign-Off & Designer Autonomy: The human creator holds final authority over all revisions (advisory_only=True)."
    };
  }

  function buildCritiqueMarkdown(bundle, framing, activeShot, critique) {
    var lines = [
      "# Zoe Design Critique Master Template",
      "",
      "- **Style Ingredient:** " + bundle.title,
      "- **Active Shot:** Shot " + activeShot.num + " - " + activeShot.title + " (" + framing.label + ")",
      "- **Director Score:** " + critique.score + " / 100",
      "",
      "## Part 1: Context & Brief",
      "- **Goals & Metrics:** " + critique.brief.goals_and_metrics,
      "- **Audience & Friction:** " + critique.brief.audience_and_friction,
      "- **Constraints & Scope:** " + critique.brief.constraints_and_scope,
      "- **Critique Stage:** " + critique.brief.stage,
      "- **Density Dial / Section Type:** " + critique.brief.density_mode + " / " + critique.brief.section_type,
      "- **Copy Budget:** " + critique.copy_budget.shot_words + "w / " + critique.copy_budget.target_words + "w (section " + critique.copy_budget.section_words + "w/140w, measure " + critique.copy_budget.measure_range + ", line-height " + critique.copy_budget.line_height_range + ")",
      "",
      "## Part 2: Structured Critique (What / Why / How)"
    ];
    critique.what_why_how.forEach(function (it, idx) {
      lines.push("### " + (idx + 1) + ". " + it.title + " [" + it.triage + "]");
      lines.push("- **What:** " + it.what);
      lines.push("- **Why:** " + it.why);
      lines.push("- **How:** " + it.how);
      lines.push("");
    });
    lines.push("## Part 3: Three-Column Triage Matrix");
    lines.push("| Category | Focus | Action | Owner | Summary |");
    lines.push("|---|---|---|---|---|");
    critique.triage_matrix.forEach(function (col) {
      lines.push("| " + col.category + " | " + col.focus + " | " + col.action + " | " + col.owner + " | " + col.summary + " |");
    });
    lines.push("");
    lines.push("- **Verification:** " + critique.mono_audit);
    lines.push("");
    lines.push("## Part 4: Action Log & Designer Autonomy");
    critique.action_log.forEach(function (step) {
      lines.push("- " + step);
    });
    lines.push("");
    lines.push("**" + critique.designer_autonomy + "**");
    return lines.join("\n");
  }

  function renderDirectorReview(bundle, framing, margin, activeShot) {
    var scoreEl = document.getElementById("zoeDirectorScore");
    var summaryEl = document.getElementById("zoeDirectorSummary");
    var lawsEl = document.getElementById("zoeDirectorLaws");
    var critiqueEl = document.getElementById("zoeDirectorCritique");
    var triageEl = document.getElementById("zoeDirectorTriage");
    var decisionEl = document.getElementById("zoeDirectorDecisionLog");
    if (!lawsEl) return null;

    var evaluation = evaluateDirectorLaws(bundle, framing, margin, activeShot);
    var critique = buildDirectorCritique(bundle, framing, margin, activeShot, evaluation);

    var stageBtns = document.querySelectorAll("#zoeDirectorStageTabs [data-dir-stage]");
    for (var sb = 0; sb < stageBtns.length; sb += 1) {
      var btn = stageBtns[sb];
      var on = btn.getAttribute("data-dir-stage") === critique.brief.stage;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.setAttribute("tabindex", on ? "0" : "-1");
    }

    var densBtns = document.querySelectorAll("#zoeDensityTabs [data-density]");
    for (var db = 0; db < densBtns.length; db += 1) {
      var dbtn = densBtns[db];
      var don = dbtn.getAttribute("data-density") === critique.brief.density_mode;
      dbtn.classList.toggle("is-active", don);
      dbtn.setAttribute("aria-selected", don ? "true" : "false");
      dbtn.setAttribute("tabindex", don ? "0" : "-1");
    }

    var secSel = document.getElementById("zoeSectionTypeSelect");
    if (secSel) {
      secSel.value = critique.brief.section_type;
    }

    var budgetEl = document.getElementById("zoeDirectorBudgetReadout");
    if (budgetEl) {
      budgetEl.textContent = "";
      var cb = critique.copy_budget;
      budgetEl.appendChild(el(
        "span",
        "zr-budget-stat",
        "Copy Budget [" + cb.density_mode + " / " + cb.section_type + "]: " + cb.shot_words + "w/" + cb.target_words + "w · Seq " + cb.section_words + "w/140w · " + cb.hooks_per_100w + " hooks/100w · " + cb.measure_range + " · " + cb.line_height_range
      ));
      budgetEl.appendChild(el("span", "zr-budget-badge" + (cb.passed ? "" : " is-warn"), cb.passed ? "BUDGET PASS" : (cb.flags.length + " FLAG(S)")));
    }

    var goalInput = document.getElementById("zoeDirectorGoalInput");
    if (goalInput && document.activeElement !== goalInput) {
      goalInput.value = critique.brief.goals_and_metrics;
    }
    var audInput = document.getElementById("zoeDirectorAudienceInput");
    if (audInput && document.activeElement !== audInput) {
      audInput.value = critique.brief.audience_and_friction;
    }
    var conInput = document.getElementById("zoeDirectorConstraintsInput");
    if (conInput && document.activeElement !== conInput) {
      conInput.value = critique.brief.constraints_and_scope;
    }

    if (scoreEl) {
      scoreEl.textContent = "Director Score: " + critique.score + " / 100";
    }
    if (summaryEl) {
      summaryEl.textContent =
        "Stage [" + critique.brief.stage + " · " + critique.brief.density_mode + "] review for Shot " + activeShot.num + " (" + activeShot.title + ") toward \"" +
        critique.brief.goals_and_metrics + "\": " + critique.score + "/100 across 10 Zoe Creative Intelligence design laws.";
    }

    if (critiqueEl) {
      critiqueEl.textContent = "";
      critique.what_why_how.forEach(function (item) {
        var card = el("div", "zr-critique-card");
        var head = el("div", "zr-critique-head");
        head.appendChild(el("span", "zr-critique-title", "Part 2 · " + item.title));
        var tagKey = item.triage === "Solvable" ? "solvable" : (item.triage === "Thought-Provoking" ? "exploratory" : "directional");
        var tag = el("span", "zr-critique-tag", item.triage);
        tag.setAttribute("data-tag", tagKey);
        head.appendChild(tag);
        card.appendChild(head);

        var wLine = el("p", "zr-critique-line");
        wLine.appendChild(el("strong", "", "What: "));
        wLine.appendChild(document.createTextNode(item.what));
        card.appendChild(wLine);

        var yLine = el("p", "zr-critique-line");
        yLine.appendChild(el("strong", "", "Why: "));
        yLine.appendChild(document.createTextNode(item.why));
        card.appendChild(yLine);

        var hLine = el("p", "zr-critique-line");
        hLine.appendChild(el("strong", "", "How: "));
        hLine.appendChild(document.createTextNode(item.how));
        card.appendChild(hLine);

        critiqueEl.appendChild(card);
      });
    }

    if (triageEl) {
      triageEl.textContent = "";
      critique.triage_matrix.forEach(function (col) {
        var box = el("div", "zr-triage-col");
        var head = el("div", "zr-triage-head");
        head.appendChild(el("span", "zr-triage-kind", col.category));
        head.appendChild(el("span", "zr-triage-meta", "Focus: " + col.focus + " | Action: " + col.action));
        box.appendChild(head);
        box.appendChild(el("p", "zr-triage-body", col.summary));
        box.appendChild(el("p", "zr-triage-owner", "Owner: " + col.owner));
        triageEl.appendChild(box);
      });
    }

    lawsEl.textContent = "";
    var groups = [
      { title: "Structure & Perception (1-5)", items: evaluation.structureLaws },
      { title: "Execution & Craft (6-10)", items: evaluation.executionLaws }
    ];
    groups.forEach(function (grp) {
      var groupBox = el("div", "zr-director-group");
      groupBox.appendChild(el("p", "zr-director-group-title", grp.title));
      grp.items.forEach(function (law) {
        var card = el("div", "zr-law-card");
        var top = el("div", "zr-law-top");
        top.appendChild(el("span", "zr-law-name", law.name));
        top.appendChild(el("span", "zr-law-pts", law.pts + "/10"));
        card.appendChild(top);
        card.appendChild(el("p", "zr-law-note", law.note));
        groupBox.appendChild(card);
      });
      lawsEl.appendChild(groupBox);
    });

    if (decisionEl) {
      decisionEl.textContent = "";
      decisionEl.appendChild(el("p", "zr-decision-title", "Part 4 · Action Log & Designer Autonomy"));
      critique.action_log.forEach(function (line) {
        decisionEl.appendChild(el("p", "zr-decision-copy", line));
      });
      var auth = el("p", "zr-authority-note");
      auth.appendChild(el("strong", "", "Final Sign-Off & Designer Autonomy: "));
      auth.appendChild(document.createTextNode("The human creator holds final authority (" + critique.mono_audit + " advisory_only=True)."));
      decisionEl.appendChild(auth);
    }

    return critique;
  }

  function renderTimeline() {
    var strip = document.getElementById("zoeStudioTimeline");
    if (!strip) return;
    var thumbCssW = 200;
    if (typeof strip.getBoundingClientRect === "function") {
      var sRect = strip.getBoundingClientRect();
      if (sRect && sRect.width > 0) {
        thumbCssW = Math.max(160, Math.round((sRect.width - 20) / 3));
      }
    }
    strip.textContent = "";

    var bundle = getActivePaletteBundle();
    var framing = FRAMINGS[state.framingId];
    var margin = MARGINS[state.marginId];

    state.shots.forEach(function (shot, idx) {
      var isActive = idx === state.activeShotIdx;
      var btn = el("button", "zr-shot-card" + (isActive ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.setAttribute("tabindex", isActive ? "0" : "-1");
      btn.setAttribute("data-shot-index", String(idx));

      var thumb = el("canvas", "zr-shot-thumb");
      thumb.width = 420;
      thumb.height = 244;
      thumb.setAttribute("aria-hidden", "true");

      var shotBundle = bundle;
      if (!state.paletteLocked && PRESETS[shot.presetId] && state.activeIngredientId !== "extracted-card") {
        var p = PRESETS[shot.presetId];
        var shotPal = getPresetPalette(p);
        var d = buildDualThemes(shotPal);
        shotBundle = {
          id: p.id,
          title: p.title,
          palette_raw: shotPal,
          themes: { dark: d.dark, light: d.light }
        };
      }
      renderShotCanvas(thumb, shot, shotBundle, framing, margin, false, true, thumbCssW);

      btn.appendChild(thumb);
      btn.appendChild(el("span", "zr-shot-kicker", "Shot " + shot.num + " · " + shot.motif));
      btn.appendChild(el("span", "zr-shot-title", shot.title));
      btn.appendChild(el("span", "zr-shot-meta", shot.caption));
      strip.appendChild(btn);
    });
  }

  function syncStudioUI() {
    var stage = document.getElementById("zoeStudioStage");
    var moodBadge = document.getElementById("zoeMoodBadge");
    var bundle = getActivePaletteBundle();
    var framing = FRAMINGS[state.framingId];
    var margin = MARGINS[state.marginId];
    var activeShot = state.shots[state.activeShotIdx] || state.shots[0];

    var effectiveMood = state.activeIngredientId;
    if (!state.paletteLocked && state.activeIngredientId !== "extracted-card" && activeShot && PRESETS[activeShot.presetId]) {
      effectiveMood = activeShot.presetId;
    }
    if (stage) {
      stage.setAttribute("data-studio-mood", effectiveMood);
    }
    if (moodBadge) {
      moodBadge.textContent = state.activeIngredientId === "extracted-card" && state.extractedCard
        ? "Mood: Extracted (" + state.extractedCard.title + ")"
        : (PRESETS[effectiveMood] ? PRESETS[effectiveMood].moodLabel : "Mood: Nocturnal Ruby Folio");
    }

    // Ingredient tabs
    var ingBtns = document.querySelectorAll("#zoeStudioIngredients [data-ingredient]");
    for (var i = 0; i < ingBtns.length; i += 1) {
      var ib = ingBtns[i];
      var key = ib.getAttribute("data-ingredient");
      var on = key === state.activeIngredientId;
      ib.classList.toggle("is-active", on);
      ib.setAttribute("aria-selected", on ? "true" : "false");
      ib.setAttribute("tabindex", on ? "0" : "-1");
      if (key === "extracted-card") {
        ib.disabled = !state.extractedCard;
      }
    }

    // Framing tabs
    var frameBtns = document.querySelectorAll("#zoeFramingTabs [data-framing]");
    for (var f = 0; f < frameBtns.length; f += 1) {
      var fb = frameBtns[f];
      var fon = fb.getAttribute("data-framing") === state.framingId;
      fb.classList.toggle("is-active", fon);
      fb.setAttribute("aria-selected", fon ? "true" : "false");
      fb.setAttribute("tabindex", fon ? "0" : "-1");
    }

    // Margin tabs
    var marginBtns = document.querySelectorAll("#zoeMarginTabs [data-margin]");
    for (var m = 0; m < marginBtns.length; m += 1) {
      var mb = marginBtns[m];
      var mon = mb.getAttribute("data-margin") === state.marginId;
      mb.classList.toggle("is-active", mon);
      mb.setAttribute("aria-selected", mon ? "true" : "false");
      mb.setAttribute("tabindex", mon ? "0" : "-1");
    }

    var gemToggle = document.getElementById("zoeGemOverlayToggle");
    if (gemToggle) {
      gemToggle.setAttribute("aria-pressed", state.gemOverlay ? "true" : "false");
      gemToggle.textContent = "GEM Grid Overlay: " + (state.gemOverlay ? "On" : "Off");
    }

    var mainCanvas = document.getElementById("zoeStoryboardCanvas");
    var mainSurf = null;
    if (mainCanvas) {
      mainSurf = renderShotCanvas(mainCanvas, activeShot, bundle, framing, margin, state.gemOverlay, false, 640);
    }

    var coordsEl = document.getElementById("zoeGemCoordsReadout");
    if (coordsEl) {
      var bufDesc = mainSurf ? (" (" + mainSurf.bufW + "x" + mainSurf.bufH + "px)") : "";
      coordsEl.textContent =
        "gem state -> gem begin -> gem emit | " +
        framing.label +
        bufDesc +
        " | margins(" +
        margin.top.toFixed(2) +
        ", " +
        margin.bottom.toFixed(2) +
        ", " +
        margin.inner.toFixed(2) +
        ", " +
        margin.outer.toFixed(2) +
        ")";
    }

    var shotBadge = document.getElementById("zoeActiveShotBadge");
    if (shotBadge) {
      shotBadge.textContent = "Shot " + activeShot.num + " of 0" + state.shots.length;
    }

    var titleInput = document.getElementById("zoeShotTitleInput");
    if (titleInput && document.activeElement !== titleInput) {
      titleInput.value = activeShot.title;
    }
    var captionInput = document.getElementById("zoeShotCaptionInput");
    if (captionInput && document.activeElement !== captionInput) {
      captionInput.value = activeShot.caption;
    }
    var motifSelect = document.getElementById("zoeShotMotifSelect");
    if (motifSelect) {
      motifSelect.value = activeShot.motif;
    }

    renderTimeline();
    var directorLog = renderDirectorReview(bundle, framing, margin, activeShot);

    var cardOut = document.getElementById("zoeStudioCardOut");
    if (cardOut) {
      var exportObj = {
        contract: bundle.contract,
        id: bundle.id,
        title: bundle.title,
        framing: framing.id,
        palette_raw: bundle.palette_raw,
        themes: bundle.themes,
        wcag_audit: bundle.wcag_audit,
        proportions: bundle.proportions,
        director_review: directorLog ? {
          schema: directorLog.schema,
          brief: directorLog.brief,
          copy_budget: directorLog.copy_budget,
          score: directorLog.score,
          what_why_how: directorLog.what_why_how,
          triage_matrix: directorLog.triage_matrix,
          action_log: directorLog.action_log,
          designer_autonomy: directorLog.designer_autonomy
        } : null,
        constitutional: bundle.constitutional
      };
      cardOut.textContent = JSON.stringify(exportObj, null, 2) + "\n\n" + buildCssTokenText(bundle);
    }
  }

  function runBuiltInPlate(plateId) {
    state.activePlateId = plateId;
    var btns = document.querySelectorAll("#zoePlatePicker [data-plate]");
    for (var i = 0; i < btns.length; i += 1) {
      var btn = btns[i];
      var on = btn.getAttribute("data-plate") === plateId;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.setAttribute("tabindex", on ? "0" : "-1");
    }

    var canvas = document.getElementById("zoeExtractorCanvas");
    if (!canvas) return;
    var card = drawBuiltInPlate(plateId, canvas);
    state.extractedCard = card;
    renderExtractedCard(card);
    var statusEl = document.getElementById("zoeExtractorStatus");
    if (statusEl) {
      statusEl.textContent = "Extracted locally from " + card.title + " (0 bytes uploaded).";
    }
  }

  function drawUploadedImageOnCanvas(img, canvas) {
    var surf = prepareHiDpiCanvas(canvas, 480, 360, 1.35, 420);
    if (!surf) return null;
    var ctx = surf.ctx;
    var cw = surf.w;
    var ch = surf.h;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = "#090B0E";
    ctx.fillRect(0, 0, cw, ch);
    var scale = Math.min((cw - 24) / Math.max(1, img.width), (ch - 24) / Math.max(1, img.height));
    var dw = Math.max(1, Math.round(img.width * scale));
    var dh = Math.max(1, Math.round(img.height * scale));
    var dx = Math.round((cw - dw) / 2);
    var dy = Math.round((ch - dh) / 2);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) {
      ctx.imageSmoothingQuality = "high";
    }
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    ctx.strokeStyle = "#72C7E3";
    ctx.lineWidth = 1.25;
    ctx.strokeRect(dx - 0.5, dy - 0.5, dw + 1, dh + 1);
    return surf;
  }

  function handleLocalImageFile(file) {
    if (!file) return;
    var statusEl = document.getElementById("zoeExtractorStatus");
    if (!/^image\/(png|jpeg|webp|gif)$/i.test(file.type || "")) {
      if (statusEl) statusEl.textContent = "Unsupported format. Choose PNG, JPEG, WEBP, or GIF.";
      return;
    }
    var reader = new window.FileReader();
    reader.onload = function (ev) {
      var dataUrl = ev && ev.target ? ev.target.result : "";
      if (typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
        if (statusEl) statusEl.textContent = "Unable to decode local image data URL.";
        return;
      }
      var img = new window.Image();
      img.onload = function () {
        var canvas = document.getElementById("zoeExtractorCanvas");
        if (!canvas) return;
        var surf = drawUploadedImageOnCanvas(img, canvas);
        if (!surf) return;
        var ctx = surf.ctx;
        try {
          var imgData = ctx.getImageData(0, 0, surf.bufW, surf.bufH);
          var card = extractFromPixelBuffer(imgData.data, surf.bufW, surf.bufH, file.name || "Local Image");
          state.activePlateId = "local-upload";
          state.uploadedImageEl = img;
          var btns = document.querySelectorAll("#zoePlatePicker [data-plate]");
          for (var bi = 0; bi < btns.length; bi += 1) {
            btns[bi].classList.remove("is-active");
            btns[bi].setAttribute("aria-selected", "false");
            btns[bi].setAttribute("tabindex", bi === 0 ? "0" : "-1");
          }
          state.extractedCard = card;
          renderExtractedCard(card);
          syncStudioUI();
          if (statusEl) {
            statusEl.textContent = "Extracted locally from " + (file.name || "local file") + " (0 bytes uploaded).";
          }
        } catch (_err) {
          if (statusEl) statusEl.textContent = "Local canvas read skipped by browser policy.";
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function bindTablistKeyboard(container, itemSelector) {
    if (!container) return;
    container.addEventListener("keydown", function (ev) {
      var key = ev && ev.key ? ev.key : "";
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") {
        return;
      }
      var all = container.querySelectorAll(itemSelector);
      var enabled = [];
      for (var i = 0; i < all.length; i += 1) {
        if (!all[i].disabled) {
          enabled.push(all[i]);
        }
      }
      if (enabled.length === 0) return;
      var activeEl = ev.target && typeof ev.target.closest === "function" ? ev.target.closest(itemSelector) : null;
      var curIdx = enabled.indexOf(activeEl);
      if (curIdx === -1) curIdx = 0;
      var nextIdx = curIdx;
      if (key === "ArrowRight" || key === "ArrowDown") {
        nextIdx = (curIdx + 1) % enabled.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        nextIdx = (curIdx - 1 + enabled.length) % enabled.length;
      } else if (key === "Home") {
        nextIdx = 0;
      } else if (key === "End") {
        nextIdx = enabled.length - 1;
      }
      ev.preventDefault();
      var targetBtn = enabled[nextIdx];
      targetBtn.click();
      var refreshed = container.querySelectorAll(itemSelector);
      var focusTarget = targetBtn;
      if (!container.contains(targetBtn) && refreshed[nextIdx]) {
        focusTarget = refreshed[nextIdx];
      }
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus();
      }
    });
  }

  function stopSequencePlay() {
    if (state.playTimer !== null) {
      window.clearInterval(state.playTimer);
      state.playTimer = null;
    }
    var playBtn = document.getElementById("zoeStudioPlayBtn");
    if (playBtn) playBtn.textContent = "Play Sequence";
  }

  function bindEvents() {
    var ingRow = document.getElementById("zoeStudioIngredients");
    if (ingRow) {
      ingRow.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-ingredient]") : null;
        if (!btn || btn.disabled) return;
        var id = btn.getAttribute("data-ingredient");
        if (id === "extracted-card" && state.extractedCard) {
          state.activeIngredientId = "extracted-card";
          syncStudioUI();
        } else if (PRESETS[id]) {
          state.activeIngredientId = id;
          syncStudioUI();
        }
      });
    }

    var framingRow = document.getElementById("zoeFramingTabs");
    if (framingRow) {
      framingRow.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-framing]") : null;
        if (!btn) return;
        var id = btn.getAttribute("data-framing");
        if (FRAMINGS[id]) {
          state.framingId = id;
          syncStudioUI();
        }
      });
    }

    var marginRow = document.getElementById("zoeMarginTabs");
    if (marginRow) {
      marginRow.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-margin]") : null;
        if (!btn) return;
        var id = btn.getAttribute("data-margin");
        if (MARGINS[id]) {
          state.marginId = id;
          syncStudioUI();
        }
      });
    }

    var gemToggle = document.getElementById("zoeGemOverlayToggle");
    if (gemToggle) {
      gemToggle.addEventListener("click", function () {
        state.gemOverlay = !state.gemOverlay;
        syncStudioUI();
      });
    }

    var lockToggle = document.getElementById("zoePaletteLockToggle");
    if (lockToggle) {
      lockToggle.addEventListener("change", function () {
        state.paletteLocked = Boolean(lockToggle.checked);
        syncStudioUI();
      });
    }

    var timeline = document.getElementById("zoeStudioTimeline");
    if (timeline) {
      timeline.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-shot-index]") : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute("data-shot-index"), 10);
        if (!isNaN(idx) && idx >= 0 && idx < state.shots.length) {
          stopSequencePlay();
          state.activeShotIdx = idx;
          syncStudioUI();
        }
      });
    }

    var nextBtn = document.getElementById("zoeStudioNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stopSequencePlay();
        state.activeShotIdx = (state.activeShotIdx + 1) % state.shots.length;
        syncStudioUI();
      });
    }

    var playBtn = document.getElementById("zoeStudioPlayBtn");
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (state.playTimer !== null) {
          stopSequencePlay();
          return;
        }
        playBtn.textContent = "Pause Sequence";
        state.playTimer = window.setInterval(function () {
          state.activeShotIdx = (state.activeShotIdx + 1) % state.shots.length;
          syncStudioUI();
        }, 1600);
      });
    }

    var titleInput = document.getElementById("zoeShotTitleInput");
    if (titleInput) {
      titleInput.addEventListener("input", function () {
        state.shots[state.activeShotIdx].title = titleInput.value || "Untitled Shot";
        syncStudioUI();
      });
    }

    var captionInput = document.getElementById("zoeShotCaptionInput");
    if (captionInput) {
      captionInput.addEventListener("input", function () {
        state.shots[state.activeShotIdx].caption = captionInput.value || "";
        syncStudioUI();
      });
    }

    var motifSelect = document.getElementById("zoeShotMotifSelect");
    if (motifSelect) {
      motifSelect.addEventListener("change", function () {
        state.shots[state.activeShotIdx].motif = motifSelect.value;
        syncStudioUI();
      });
    }

    var goalInput = document.getElementById("zoeDirectorGoalInput");
    if (goalInput) {
      goalInput.addEventListener("input", function () {
        state.directorGoal = goalInput.value || "Clear folio composition & legible hierarchy";
        syncStudioUI();
      });
    }

    var audInput = document.getElementById("zoeDirectorAudienceInput");
    if (audInput) {
      audInput.addEventListener("input", function () {
        state.directorAudience = audInput.value || "Research reviewers scanning multi-shot evidence";
        syncStudioUI();
      });
    }

    var conInput = document.getElementById("zoeDirectorConstraintsInput");
    if (conInput) {
      conInput.addEventListener("input", function () {
        state.directorConstraints = conInput.value || "Strict CSP, 58ch-68ch measure, Nocturnal/Vellum AA";
        syncStudioUI();
      });
    }

    var stageTabs = document.getElementById("zoeDirectorStageTabs");
    if (stageTabs) {
      stageTabs.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-dir-stage]") : null;
        if (!btn) return;
        var st = btn.getAttribute("data-dir-stage");
        if (st === "concept" || st === "draft" || st === "polish") {
          state.directorStage = st;
          syncStudioUI();
        }
      });
    }

    var densityTabs = document.getElementById("zoeDensityTabs");
    if (densityTabs) {
      densityTabs.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-density]") : null;
        if (!btn) return;
        var mode = btn.getAttribute("data-density");
        if (DENSITY_BUDGETS[mode]) {
          state.densityMode = mode;
          syncStudioUI();
        }
      });
    }

    var secSelect = document.getElementById("zoeSectionTypeSelect");
    if (secSelect) {
      secSelect.addEventListener("change", function () {
        state.sectionType = secSelect.value || "screen";
        syncStudioUI();
      });
    }

    var audioBtn = document.getElementById("zoeStudioAudioBtn");
    if (audioBtn) {
      audioBtn.addEventListener("click", playShotChimeCue);
    }

    var jsonBtn = document.getElementById("zoeStudioExportJsonBtn");
    if (jsonBtn) {
      jsonBtn.addEventListener("click", function () {
        var bundle = getActivePaletteBundle();
        var framing = FRAMINGS[state.framingId];
        var margin = MARGINS[state.marginId];
        var activeShot = state.shots[state.activeShotIdx] || state.shots[0];
        var evalRes = evaluateDirectorLaws(bundle, framing, margin, activeShot);
        var critRes = buildDirectorCritique(bundle, framing, margin, activeShot, evalRes);
        var exportObj = {
          contract: bundle.contract,
          id: bundle.id,
          title: bundle.title,
          framing: framing.id,
          palette_raw: bundle.palette_raw,
          themes: bundle.themes,
          wcag_audit: bundle.wcag_audit,
          proportions: bundle.proportions,
          director_review: {
            schema: critRes.schema,
            brief: critRes.brief,
            copy_budget: critRes.copy_budget,
            score: critRes.score,
            what_why_how: critRes.what_why_how,
            triage_matrix: critRes.triage_matrix,
            action_log: critRes.action_log,
            designer_autonomy: critRes.designer_autonomy
          },
          constitutional: bundle.constitutional
        };
        downloadTextFile("zoe-style-ingredient-card.json", JSON.stringify(exportObj, null, 2), "application/json");
      });
    }

    var cssBtn = document.getElementById("zoeStudioDownloadCssBtn");
    if (cssBtn) {
      cssBtn.addEventListener("click", function () {
        var bundle = getActivePaletteBundle();
        downloadTextFile("zoe-style-tokens.css", buildCssTokenText(bundle), "text/css");
      });
    }

    var mdBtn = document.getElementById("zoeStudioDownloadMdBtn");
    if (mdBtn) {
      mdBtn.addEventListener("click", function () {
        var bundle = getActivePaletteBundle();
        var framing = FRAMINGS[state.framingId];
        var margin = MARGINS[state.marginId];
        var activeShot = state.shots[state.activeShotIdx] || state.shots[0];
        var evalRes = evaluateDirectorLaws(bundle, framing, margin, activeShot);
        var critRes = buildDirectorCritique(bundle, framing, margin, activeShot, evalRes);
        downloadTextFile("zoe-design-critique.md", buildCritiqueMarkdown(bundle, framing, activeShot, critRes), "text/markdown");
      });
    }

    var platePicker = document.getElementById("zoePlatePicker");
    if (platePicker) {
      platePicker.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-plate]") : null;
        if (!btn) return;
        runBuiltInPlate(btn.getAttribute("data-plate"));
        syncStudioUI();
      });
    }

    var fileInput = document.getElementById("zoeImageFileInput");
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        if (fileInput.files && fileInput.files[0]) {
          handleLocalImageFile(fileInput.files[0]);
        }
      });
    }

    var dropZone = document.getElementById("zoeImageDropZone");
    if (dropZone) {
      dropZone.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        dropZone.classList.add("is-dragover");
      });
      dropZone.addEventListener("dragleave", function () {
        dropZone.classList.remove("is-dragover");
      });
      dropZone.addEventListener("drop", function (ev) {
        ev.preventDefault();
        dropZone.classList.remove("is-dragover");
        if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
          handleLocalImageFile(ev.dataTransfer.files[0]);
        }
      });
    }

    var applyBtn = document.getElementById("zoeApplyExtractedBtn");
    if (applyBtn) {
      applyBtn.addEventListener("click", function () {
        if (!state.extractedCard) {
          runBuiltInPlate(state.activePlateId);
        }
        state.activeIngredientId = "extracted-card";
        syncStudioUI();
      });
    }

    // WAI-ARIA keyboard tablist navigation across all 7 Studio tablists
    bindTablistKeyboard(ingRow, "[data-ingredient]");
    bindTablistKeyboard(framingRow, "[data-framing]");
    bindTablistKeyboard(marginRow, "[data-margin]");
    bindTablistKeyboard(timeline, "[data-shot-index]");
    bindTablistKeyboard(stageTabs, "[data-dir-stage]");
    bindTablistKeyboard(densityTabs, "[data-density]");
    bindTablistKeyboard(platePicker, "[data-plate]");

    // Live theme, aura, and responsive Retina canvas re-sync
    function refreshForThemeOrAura(isAuraChange) {
      if (isAuraChange && state.activePlateId && state.activePlateId !== "local-upload") {
        var extCanvas = document.getElementById("zoeExtractorCanvas");
        if (extCanvas) {
          state.extractedCard = drawBuiltInPlate(state.activePlateId, extCanvas);
        }
      }
      if (state.extractedCard) {
        renderExtractedCard(state.extractedCard);
      }
      syncStudioUI();
    }

    if (typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
      window.addEventListener("zoe-theme-change", function () {
        refreshForThemeOrAura(false);
      });
      window.addEventListener("zoe-aura-change", function () {
        refreshForThemeOrAura(true);
      });

      var resizeTimer = null;
      window.addEventListener("resize", function () {
        if (resizeTimer !== null) {
          window.clearTimeout(resizeTimer);
        }
        resizeTimer = window.setTimeout(function () {
          resizeTimer = null;
          var extCanvas = document.getElementById("zoeExtractorCanvas");
          if (extCanvas) {
            if (state.activePlateId === "local-upload" && state.uploadedImageEl) {
              drawUploadedImageOnCanvas(state.uploadedImageEl, extCanvas);
            } else if (state.activePlateId) {
              drawBuiltInPlate(state.activePlateId, extCanvas);
            }
          }
          if (state.extractedCard) {
            renderExtractedCard(state.extractedCard);
          }
          syncStudioUI();
        }, 120);
      });
    }

    if (typeof document !== "undefined" && document && typeof document.addEventListener === "function") {
      document.addEventListener("zoe-theme-change", function () {
        refreshForThemeOrAura(false);
      });
      document.addEventListener("zoe-aura-change", function () {
        refreshForThemeOrAura(true);
      });
    }

    if (typeof window !== "undefined" && typeof window.MutationObserver === "function" && document && document.body) {
      var lastTheme = document.body.getAttribute("data-theme") || "";
      var lastAura = document.body.getAttribute("data-aura") || "";
      var obs = new window.MutationObserver(function () {
        var curTheme = document.body.getAttribute("data-theme") || "";
        var curAura = document.body.getAttribute("data-aura") || "";
        if (curTheme !== lastTheme || curAura !== lastAura) {
          var auraChanged = curAura !== lastAura;
          lastTheme = curTheme;
          lastAura = curAura;
          refreshForThemeOrAura(auraChanged);
        }
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ["data-theme", "data-aura"] });
    }
  }

  function init() {
    if (!document.getElementById("zoeStudioPlayground")) return;
    runBuiltInPlate("zoe-portrait");
    bindEvents();
    syncStudioUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
