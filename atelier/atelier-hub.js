/* ==========================================================================
   nuclide-research.com/atelier/atelier-hub.js
   The Nuclide Atelier Hub Controller:
   - 4,800-particle interactive point-cloud sculpture morphing across
     Porcelain Roses, Zoe Official Portrait, and Botanical Twin Wreaths (4100)
     with Mineral Teal / Saffron core glow and constellation filaments
   - Scroll / hold radial orbital burst + drag rotation
   - Optional WebAudio Gmaj7 warm harmonic pulse toggle
   - Line Reveal IntersectionObserver curatorial typography
   - 5 Live-Animated 16:10 miniature exhibition canvas portals with Play/Pause
   - IntersectionObserver + visibilitychange offscreen RAF lifecycle governance
   100% Vanilla JS | Strict CSP 'self' | Zero innerHTML | Zero Inline Styles
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  var PARTICLE_COUNT = 4800;
  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    prefersReducedMotion = false;
  }

  var vault = window.NUCLIDE_ATELIER_PLATES || null;
  var heroStage = document.getElementById("atelierHeroStage");
  var heroCanvas = document.getElementById("atelierHeroCanvas");
  var telemetryEl = document.getElementById("atelierTelemetry");
  var holdBtn = document.getElementById("atelierHoldBtn");
  var holdLabel = document.getElementById("atelierHoldLabel");
  var soundBtn = document.getElementById("atelierSoundBtn");
  var subjectBtns = document.querySelectorAll("[data-hero-subject]");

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
     0. DETERMINISTIC PAPER-GRAIN TEXTURE & BEZIER WAVE CONTOURS
     Palette: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A + #72C7E3 / #1D4E6B
     ------------------------------------------------------------------------ */
  var grainTileCache = {
    noir: null,
    mineral: null,
    rag: null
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
      /* Exact Atelier palette RGB tuples: #2E6E86, #58B8C4, #D97A38, #F0BC5E, #07080A */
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
              alpha = 15;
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
          } else if (mode === "mineral") {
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
          } else {
            if (pick === 0) {
              rgb = pigments[0];
              alpha = 14;
            } else if (pick === 1) {
              rgb = pigments[2];
              alpha = 12;
            } else if ((pick & 7) === 0) {
              rgb = pigments[4];
              alpha = 11;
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
      /* Ignore pattern creation constraints in headless mocks */
    }
  }

  function drawMineralWaveContours(c, w, h, phase, ox, oy, opacityScale) {
    var scaleA = typeof opacityScale === "number" ? opacityScale : 1;
    var count = 5;
    c.save();
    for (var wi = 0; wi < count; wi += 1) {
      var ratio = (wi + 1) / (count + 1);
      var baseY = h * (0.16 + ratio * 0.68) + oy * (0.18 + wi * 0.05);
      var amp = (14 + wi * 5) * (w >= 720 ? 1.15 : 0.78);
      var drift = Math.sin(phase * 0.65 + wi * 1.12) * amp;
      var counter = Math.cos(phase * 0.48 + wi * 0.86) * amp * 0.82;
      var isCyan = wi % 2 === 1;
      var alpha = (isCyan ? 0.14 : 0.24) * scaleA;
      c.strokeStyle = isCyan
        ? "rgba(114, 199, 227, " + alpha.toFixed(3) + ")"
        : "rgba(29, 78, 107, " + alpha.toFixed(3) + ")";
      c.lineWidth = isCyan ? 1.05 : 1.35;
      c.beginPath();
      c.moveTo(-12, baseY + drift * 0.45);
      c.bezierCurveTo(
        w * 0.28 + ox * 0.25,
        baseY - drift - 16,
        w * 0.68 - ox * 0.25,
        baseY + counter + 16,
        w + 12,
        baseY - counter * 0.4
      );
      c.stroke();
    }
    c.restore();
  }

  /* ------------------------------------------------------------------------
     1. LINE REVEAL CURATORIAL NOTE
     ------------------------------------------------------------------------ */
  function initLineReveal() {
    var lines = document.querySelectorAll(".at-reveal-line");
    if (!lines || !lines.length) return;
    if (prefersReducedMotion || typeof window.IntersectionObserver !== "function") {
      for (var i = 0; i < lines.length; i += 1) {
        lines[i].classList.add("is-visible");
      }
      return;
    }
    if (document.body) {
      document.body.classList.add("at-js-ready");
    }
    var obs = new window.IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j += 1) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-visible");
          }
        }
      },
      { threshold: 0.18 }
    );
    for (var k = 0; k < lines.length; k += 1) {
      obs.observe(lines[k]);
    }
  }

  /* ------------------------------------------------------------------------
     2. OPTIONAL WEBAUDIO GMAJ7 HARMONIC PULSE SYNTHESIZER
     ------------------------------------------------------------------------ */
  var audioState = {
    ctx: null,
    master: null,
    lfo: null,
    lfoGain: null,
    filter: null,
    active: false
  };

  function toggleHarmonicSound() {
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      if (soundBtn) {
        soundBtn.textContent = "Audio N/A";
      }
      return;
    }
    if (!audioState.ctx) {
      try {
        var ctx = new AudioCtor();
        var master = ctx.createGain();
        master.gain.value = 0.0001;

        var filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 540;
        filter.Q.value = 0.9;

        /* Gmaj7 voicing: G2, D3, F#3, B3, D4 */
        var freqs = [98.0, 146.83, 185.0, 246.94, 293.66];
        for (var i = 0; i < freqs.length; i += 1) {
          var osc = ctx.createOscillator();
          var voiceGain = ctx.createGain();
          osc.type = i % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = freqs[i];
          osc.detune.value = (i - 2) * 3.5;
          voiceGain.gain.value = 0.18 / freqs.length;
          osc.connect(voiceGain);
          voiceGain.connect(filter);
          osc.start();
        }

        var lfo = ctx.createOscillator();
        var lfoGain = ctx.createGain();
        lfo.type = "sine";
        lfo.frequency.value = 0.18;
        lfoGain.gain.value = 130;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        filter.connect(master);
        master.connect(ctx.destination);

        audioState.ctx = ctx;
        audioState.master = master;
        audioState.filter = filter;
        audioState.lfo = lfo;
        audioState.lfoGain = lfoGain;
      } catch (_err) {
        return;
      }
    }

    audioState.active = !audioState.active;
    var now = audioState.ctx.currentTime;
    if (audioState.active) {
      if (audioState.ctx.state === "suspended") {
        audioState.ctx.resume();
      }
      audioState.master.gain.cancelScheduledValues(now);
      audioState.master.gain.setTargetAtTime(0.22, now, 0.35);
    } else {
      audioState.master.gain.cancelScheduledValues(now);
      audioState.master.gain.setTargetAtTime(0.0001, now, 0.2);
    }

    if (soundBtn) {
      soundBtn.classList.toggle("is-active", audioState.active);
      soundBtn.setAttribute("aria-pressed", audioState.active ? "true" : "false");
      soundBtn.textContent = audioState.active ? "Sound on" : "Sound off";
    }
  }

  function modulateHarmonicBurst(burstAmount) {
    if (!audioState.active || !audioState.ctx || !audioState.filter) return;
    var targetFreq = 520 + burstAmount * 680;
    audioState.filter.frequency.setTargetAtTime(targetFreq, audioState.ctx.currentTime, 0.12);
  }

  /* ------------------------------------------------------------------------
     3. 4,800-PARTICLE POINT-CLOUD SCULPTURE ENGINE
     ------------------------------------------------------------------------ */
  var SUBJECT_LABELS = {
    roses: "4,800 PARTICLES \u00b7 MORPH 01: PORCELAIN ROSES",
    portrait: "4,800 PARTICLES \u00b7 MORPH 02: ZOE PORTRAIT",
    wreath: "4,800 PARTICLES \u00b7 MORPH 03: BOTANICAL WREATH 4100"
  };

  function makeProceduralCloud(kind) {
    var pts = new Array(PARTICLE_COUNT);
    for (var i = 0; i < PARTICLE_COUNT; i += 1) {
      var u = i / PARTICLE_COUNT;
      var x = 0;
      var y = 0;
      var z = 0;
      var r = 246;
      var g = 242;
      var b = 230;

      if (kind === "roses") {
        /* Luminous twin phyllotaxis porcelain rose blooms */
        var isRight = i % 2 === 1;
        var clusterX = isRight ? 0.29 : -0.27;
        var clusterY = isRight ? -0.06 : 0.08;
        var localIdx = Math.floor(i / 2);
        var localU = localIdx / (PARTICLE_COUNT / 2);
        var rad = 0.56 * Math.sqrt(localU);
        var theta = localIdx * 2.399963;
        var whorl = 1 + 0.22 * Math.sin(theta * 5 + rad * 7.5);
        x = clusterX + Math.cos(theta) * rad * whorl;
        y = clusterY + Math.sin(theta) * rad * whorl * 0.88;
        z = Math.cos(rad * 4.4) * 0.32 + 0.06 * Math.sin(theta * 5);
        if (rad < 0.15) {
          r = 245;
          g = 198;
          b = 98;
        } else if (rad < 0.34) {
          r = 242;
          g = 132;
          b = 174;
        } else if (i % 13 === 0) {
          r = 114;
          g = 199;
          b = 227;
        } else {
          r = 248;
          g = 244;
          b = 234;
        }
      } else if (kind === "portrait") {
        /* Sculpted classical portrait bust silhouette with raking light */
        var angle = i * 2.399963;
        if (u < 0.72) {
          var hu = u / 0.72;
          var hr = Math.sqrt(hu);
          x = Math.cos(angle) * hr * 0.44;
          y = Math.sin(angle) * hr * 0.56 - 0.14;
          var featureRelief = 0.08 * Math.cos(x * 7.5) * Math.cos((y + 0.14) * 6.2);
          z = (1 - hr * hr) * 0.42 + featureRelief;
          if (x > -0.14) {
            r = 248;
            g = 236;
            b = 212;
          } else {
            r = 114;
            g = 199;
            b = 227;
          }
          if (hr < 0.42 && i % 7 === 0) {
            r = 240;
            g = 188;
            b = 94;
          }
        } else {
          var su = (u - 0.72) / 0.28;
          x = (((i * 79) % 1000) / 1000 - 0.5) * (1.12 + su * 0.25);
          y = 0.36 + su * 0.36 + Math.abs(x) * 0.14;
          z = (0.26 - Math.abs(x) * 0.28);
          r = 132;
          g = 204;
          b = 228;
        }
      } else {
        /* Interlocked twin botanical wreaths (Plate 4100) */
        var ringOffset = i % 2 === 0 ? -0.32 : 0.32;
        var phi = u * Math.PI * 28;
        var leafWave = 0.065 * Math.sin(phi * 9);
        var ringR = 0.46 + ((i % 17) / 17 - 0.5) * 0.11 + leafWave;
        x = ringOffset + Math.cos(phi) * ringR;
        y = Math.sin(phi) * ringR * 0.76;
        z = Math.sin(phi * 3) * 0.22;
        if (i % 9 === 0) {
          r = 242;
          g = 132;
          b = 174;
        } else if (i % 3 === 0) {
          r = 246;
          g = 242;
          b = 230;
        } else {
          r = 244;
          g = 194;
          b = 96;
        }
      }
      pts[i] = { x: x, y: y, z: z, r: r, g: g, b: b };
    }
    return pts;
  }

  function sampleImageToCloud(img, kind) {
    try {
      var off = document.createElement("canvas");
      var sw = 156;
      var sh = 118;
      off.width = sw;
      off.height = sh;
      var octx = off.getContext("2d");
      if (!octx) return null;

      octx.clearRect(0, 0, sw, sh);
      var iw = img.naturalWidth || img.width || sw;
      var ih = img.naturalHeight || img.height || sh;
      var scale = Math.min(sw / iw, sh / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      var dx = (sw - dw) * 0.5;
      var dy = (sh - dh) * 0.5;
      octx.drawImage(img, dx, dy, dw, dh);

      var data = octx.getImageData(0, 0, sw, sh).data;
      var minLum = 1.0;
      var maxLum = 0.0;
      var totalPixels = sw * sh;

      for (var sIdx = 0; sIdx < totalPixels; sIdx += 1) {
        var bIdx = sIdx * 4;
        if (data[bIdx + 3] > 24) {
          var lVal = (0.299 * data[bIdx] + 0.587 * data[bIdx + 1] + 0.114 * data[bIdx + 2]) / 255;
          if (lVal > 0.05 && lVal < minLum) minLum = lVal;
          if (lVal > maxLum) maxLum = lVal;
        }
      }
      if (maxLum <= minLum + 0.08) {
        minLum = 0.05;
        maxLum = 0.95;
      }
      var lumSpan = Math.max(0.15, maxLum - minLum);

      var candidates = [];
      for (var py = 0; py < sh; py += 1) {
        for (var px = 0; px < sw; px += 1) {
          var idx = (py * sw + px) * 4;
          var cr = data[idx];
          var cg = data[idx + 1];
          var cb = data[idx + 2];
          var ca = data[idx + 3];
          var rawLum = (0.299 * cr + 0.587 * cg + 0.114 * cb) / 255;
          var normLum = Math.max(0, Math.min(1, (rawLum - minLum) / lumSpan));
          var boosted = Math.pow(normLum, 0.74);

          var weight = 0;
          var outR = cr;
          var outG = cg;
          var outB = cb;

          if (kind === "wreath") {
            /* Alpha woodcut: dark engraving ink on transparent alpha -> radiant gold & bone */
            if (ca > 24) {
              weight = (ca / 255) * (1.2 - rawLum * 0.45);
              if ((px + py) % 8 === 0) {
                outR = 242;
                outG = 138;
                outB = 178;
              } else if ((px * 3 + py) % 5 === 0) {
                outR = 248;
                outG = 244;
                outB = 232;
              } else {
                outR = 245;
                outG = 196;
                outB = 98;
              }
            }
          } else {
            /* Studio JPEG / Portrait: vivid sculptural highlights & luminous midtones */
            if (boosted > 0.12) {
              weight = boosted;
              var gain = 1.24 + (1 - boosted) * 0.22;
              if (kind === "roses") {
                outR = Math.min(255, Math.round(cr * gain + 34));
                outG = Math.min(255, Math.round(cg * (gain * 0.96) + 24));
                outB = Math.min(255, Math.round(cb * (gain * 0.94) + 22));
                if (boosted > 0.72 && (px + py) % 6 === 0) {
                  outR = 248;
                  outG = 206;
                  outB = 118;
                }
              } else {
                outR = Math.min(255, Math.round(cr * gain + 36));
                outG = Math.min(255, Math.round(cg * (gain * 1.02) + 42));
                outB = Math.min(255, Math.round(cb * (gain * 1.06) + 48));
                if (boosted < 0.34) {
                  outR = Math.min(255, Math.round(outR * 0.72 + 32));
                  outG = Math.min(255, Math.round(outG * 0.92 + 56));
                  outB = Math.min(255, Math.round(outB + 74));
                }
              }
            }
          }

          if (weight > 0.1) {
            var entry = {
              nx: (px / (sw - 1)) * 2 - 1,
              ny: (py / (sh - 1)) * 2 - 1,
              nz: (weight - 0.42) * 0.66,
              w: weight,
              r: outR,
              g: outG,
              b: outB
            };
            candidates.push(entry);
            /* Extra density on bright sculptural contours */
            if (weight > 0.66) {
              candidates.push(entry);
            }
          }
        }
      }

      if (candidates.length < 180) {
        return null;
      }

      var pts = new Array(PARTICLE_COUNT);
      var stride = candidates.length / PARTICLE_COUNT;
      for (var m = 0; m < PARTICLE_COUNT; m += 1) {
        var cIdx = Math.min(candidates.length - 1, Math.floor(m * stride));
        var c = candidates[cIdx];
        var jitterX = (((m * 73) % 100) / 100 - 0.5) * 0.014;
        var jitterY = (((m * 37) % 100) / 100 - 0.5) * 0.014;
        pts[m] = {
          x: c.nx * 0.92 + jitterX,
          y: c.ny * 0.76 + jitterY,
          z: c.nz,
          r: c.r,
          g: c.g,
          b: c.b
        };
      }
      return pts;
    } catch (_err) {
      return null;
    }
  }

  function initHeroPointCloud() {
    if (!heroCanvas || typeof heroCanvas.getContext !== "function") return;
    var ctx = heroCanvas.getContext("2d");
    if (!ctx) return;

    var clouds = {
      roses: makeProceduralCloud("roses"),
      portrait: makeProceduralCloud("portrait"),
      wreath: makeProceduralCloud("wreath")
    };

    var activeSubject = "roses";
    var particles = new Array(PARTICLE_COUNT);
    var milestoneCount = Math.ceil(PARTICLE_COUNT / 24);
    var milestones = new Array(milestoneCount);
    for (var mi = 0; mi < milestoneCount; mi += 1) {
      milestones[mi] = { sx: 0, sy: 0, rz: 0, valid: false };
    }

    for (var i = 0; i < PARTICLE_COUNT; i += 1) {
      var src = clouds.roses[i];
      var orbitAngle = (i / PARTICLE_COUNT) * Math.PI * 2 + (i % 13) * 0.48;
      var orbitRadius = 0.55 + (((i * 29) % 100) / 100) * 0.78;
      var baseSz = i % 24 === 0 ? 2.55 : i % 7 === 0 ? 2.15 : 1.55;
      particles[i] = {
        x: src.x,
        y: src.y,
        z: src.z,
        tx: src.x,
        ty: src.y,
        tz: src.z,
        r: src.r,
        g: src.g,
        b: src.b,
        tr: src.r,
        tg: src.g,
        tb: src.b,
        oa: orbitAngle,
        or: orbitRadius,
        oz: (((i * 17) % 100) / 100 - 0.5) * 0.85,
        size: baseSz
      };
    }

    function applyTargetSubject(key) {
      if (!clouds[key]) return;
      activeSubject = key;
      var target = clouds[key];
      for (var p = 0; p < PARTICLE_COUNT; p += 1) {
        var t = target[p];
        particles[p].tx = t.x;
        particles[p].ty = t.y;
        particles[p].tz = t.z;
        particles[p].tr = t.r;
        particles[p].tg = t.g;
        particles[p].tb = t.b;
      }
      if (telemetryEl) {
        telemetryEl.textContent = SUBJECT_LABELS[key] || SUBJECT_LABELS.roses;
      }
      for (var b = 0; b < subjectBtns.length; b += 1) {
        var match = subjectBtns[b].getAttribute("data-hero-subject") === key;
        subjectBtns[b].classList.toggle("is-active", match);
        subjectBtns[b].setAttribute("aria-pressed", match ? "true" : "false");
      }
    }

    var heroTargetEl = heroStage || heroCanvas;
    var heroRafId = null;
    var heroInView = isElementInViewport(heroTargetEl);

    function shouldAnimateHero() {
      return !prefersReducedMotion && heroInView && !document.hidden;
    }

    function snapHeroParticlesToTarget() {
      for (var p = 0; p < PARTICLE_COUNT; p += 1) {
        particles[p].x = particles[p].tx;
        particles[p].y = particles[p].ty;
        particles[p].z = particles[p].tz;
        particles[p].r = particles[p].tr;
        particles[p].g = particles[p].tg;
        particles[p].b = particles[p].tb;
      }
    }

    /* Load real image plates asynchronously from NUCLIDE_ATELIER_PLATES */
    function loadSubjectPlate(key, srcUri) {
      if (!srcUri || typeof window.Image !== "function") return;
      var img = new window.Image();
      img.onload = function () {
        var sampled = sampleImageToCloud(img, key);
        if (sampled) {
          clouds[key] = sampled;
          if (activeSubject === key) {
            applyTargetSubject(key);
            if (!shouldAnimateHero()) {
              /* Keep offscreen or reduced-motion canvas synchronously up to date */
              snapHeroParticlesToTarget();
              drawHeroScene();
            }
          }
        }
      };
      img.src = srcUri;
    }

    if (vault) {
      if (vault.plates && vault.plates.roses) {
        loadSubjectPlate("roses", vault.plates.roses);
      }
      if (typeof vault.getPortraitSrc === "function") {
        loadSubjectPlate("portrait", vault.getPortraitSrc("../"));
      }
      if (typeof vault.getFleuron === "function") {
        var fl15 = vault.getFleuron(15);
        if (fl15 && fl15.dataUri) {
          loadSubjectPlate("wreath", fl15.dataUri);
        }
      }
    }

    var isHolding = false;
    var holdLockedByBtn = false;
    var holdTimer = null;
    var burstLevel = 0;
    var scrollBurst = 0;

    /* Spring-damped cursor glide parallax + free 3D drag orbital rotation */
    var SPRING_K = 0.068;
    var SPRING_DAMP = 0.80;
    var parallaxTargetX = 0;
    var parallaxTargetY = 0;
    var parallaxTargetShiftX = 0;
    var parallaxTargetShiftY = 0;
    var tiltX = 0;
    var tiltY = 0;
    var velTiltX = 0;
    var velTiltY = 0;
    var shiftX = 0;
    var shiftY = 0;
    var velShiftX = 0;
    var velShiftY = 0;

    var isPointerDown = false;
    var isDragging = false;
    var downX = 0;
    var downY = 0;
    var lastDragX = 0;
    var lastDragY = 0;
    var dragRotX = 0;
    var dragRotY = 0;
    var dragVelX = 0;
    var dragVelY = 0;
    var lastManualSwitch = 0;

    var width = 1280;
    var height = 760;
    var order = ["roses", "portrait", "wreath"];
    var orderIdx = 0;
    var clock = 0;

    function clearHoldTimer() {
      if (holdTimer !== null) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
    }

    function setHolding(flag) {
      isHolding = Boolean(flag);
      if (holdBtn) {
        holdBtn.classList.toggle("is-holding", isHolding);
        holdBtn.setAttribute("aria-pressed", isHolding ? "true" : "false");
      }
      if (holdLabel) {
        holdLabel.textContent = isHolding ? "Orbital burst active" : "Scroll \u00b7 or hold";
      }
    }

    function selectManualSubject(key) {
      if (!clouds[key]) return;
      lastManualSwitch = Date.now();
      for (var oi = 0; oi < order.length; oi += 1) {
        if (order[oi] === key) {
          orderIdx = oi;
          break;
        }
      }
      applyTargetSubject(key);
      if (!shouldAnimateHero()) {
        snapHeroParticlesToTarget();
        drawHeroScene();
      } else {
        velTiltY += 0.015;
        startHeroLoop();
      }
    }

    for (var sb = 0; sb < subjectBtns.length; sb += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectManualSubject(btn.getAttribute("data-hero-subject"));
        });
      })(subjectBtns[sb]);
    }

    /* Keyboard 1..3 morph shortcuts (Porcelain Roses, Zoe Portrait, Wreath 4100) */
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
      if (e.key === "1") {
        selectManualSubject("roses");
      } else if (e.key === "2") {
        selectManualSubject("portrait");
      } else if (e.key === "3") {
        selectManualSubject("wreath");
      }
    });

    if (holdBtn) {
      holdBtn.addEventListener("pointerdown", function () {
        holdLockedByBtn = true;
        setHolding(true);
      });
      holdBtn.addEventListener("pointerup", function () {
        holdLockedByBtn = false;
        setHolding(false);
      });
      holdBtn.addEventListener("pointerleave", function () {
        if (holdLockedByBtn) {
          holdLockedByBtn = false;
          setHolding(false);
        }
      });
      holdBtn.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          setHolding(!isHolding);
        }
      });
    }

    heroCanvas.addEventListener("pointerdown", function (e) {
      isPointerDown = true;
      isDragging = false;
      downX = e.clientX;
      downY = e.clientY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      dragVelX = 0;
      dragVelY = 0;
      clearHoldTimer();
      holdTimer = window.setTimeout(function () {
        holdTimer = null;
        if (isPointerDown && !isDragging) {
          setHolding(true);
        }
      }, 210);
    });

    window.addEventListener("pointerup", function () {
      clearHoldTimer();
      isPointerDown = false;
      if (isDragging) {
        isDragging = false;
        heroCanvas.classList.remove("is-dragging");
      }
      if (isHolding && !holdLockedByBtn) {
        setHolding(false);
      }
    });

    var parallaxSurface = heroStage || heroCanvas;
    parallaxSurface.addEventListener("pointermove", function (e) {
      var rect = heroCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      /* Subtle 3D cursor glide depth parallax target */
      parallaxTargetY = nx * 0.34;
      parallaxTargetX = -ny * 0.24;
      parallaxTargetShiftX = nx * 24;
      parallaxTargetShiftY = ny * 16;

      /* Free 3D orbital rotation while dragging */
      if (isPointerDown) {
        var totalMove = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (!isDragging && totalMove >= 7) {
          clearHoldTimer();
          isDragging = true;
          heroCanvas.classList.add("is-dragging");
          if (isHolding && !holdLockedByBtn) {
            setHolding(false);
          }
        }
        if (isDragging) {
          var dx = e.clientX - lastDragX;
          var dy = e.clientY - lastDragY;
          dragVelY = dx * 0.0068;
          dragVelX = -dy * 0.0052;
          dragRotY += dragVelY;
          dragRotX = Math.max(-1.18, Math.min(1.18, dragRotX + dragVelX));
          lastDragX = e.clientX;
          lastDragY = e.clientY;
        }
      }
    });

    parallaxSurface.addEventListener("pointerleave", function () {
      if (!isPointerDown) {
        parallaxTargetX = 0;
        parallaxTargetY = 0;
        parallaxTargetShiftX = 0;
        parallaxTargetShiftY = 0;
      }
    });

    window.addEventListener(
      "scroll",
      function () {
        var sy = window.scrollY || window.pageYOffset || 0;
        var h = window.innerHeight || 760;
        scrollBurst = Math.max(0, Math.min(1, sy / (h * 0.72)));
      },
      { passive: true }
    );

    if (soundBtn) {
      soundBtn.addEventListener("click", toggleHarmonicSound);
    }

    function drawHeroScene() {
      ctx.fillStyle = "#07080A";
      ctx.fillRect(0, 0, width, height);
      applyPaperGrain(ctx, width, height, "noir");
      drawMineralWaveContours(ctx, width, height, clock, -shiftX * 0.5, -shiftY * 0.5, 1.0);

      /* Position sculpture right of the 470px title card on desktop, and in the clear upper window on tablet/mobile */
      var isDesktop = width >= 960;
      var cx = isDesktop ? width * 0.65 : width * 0.50;
      var cy = isDesktop ? height * 0.50 : height * 0.35;
      var scale = Math.min(width, height) * (isDesktop ? 0.44 : 0.34);

      /* Multi-plane parallax ambient Mineral Teal & Saffron core glow */
      var glowX = cx + shiftX * 0.34;
      var glowY = cy + shiftY * 0.34;
      var outerGlow = ctx.createRadialGradient(glowX, glowY, scale * 0.05, glowX, glowY, scale * 1.42);
      outerGlow.addColorStop(0, "rgba(46, 110, 134, 0.32)");
      outerGlow.addColorStop(0.46, "rgba(29, 78, 107, 0.18)");
      outerGlow.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = outerGlow;
      ctx.fillRect(0, 0, width, height);

      var coreX = cx + shiftX * 0.52;
      var coreY = cy + shiftY * 0.52;
      var coreGlow = ctx.createRadialGradient(coreX, coreY, 4, coreX, coreY, scale * 0.74);
      coreGlow.addColorStop(0, "rgba(240, 188, 94, 0.19)");
      coreGlow.addColorStop(0.48, "rgba(184, 41, 94, 0.08)");
      coreGlow.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      /* Counter-parallax armillary calibration rings & cardinal vernier ticks framing focal plane */
      var outerRingX = cx - shiftX * 0.42;
      var outerRingY = cy - shiftY * 0.42;
      var outerRingR = scale * 0.92;
      ctx.strokeStyle = "rgba(114, 199, 227, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(outerRingX, outerRingY, outerRingR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(114, 199, 227, 0.24)";
      for (var cTick = 0; cTick < 12; cTick += 1) {
        var cta = (cTick / 12) * Math.PI * 2 + tiltY * 0.25;
        var tickLen = cTick % 3 === 0 ? 8 : 4;
        ctx.beginPath();
        ctx.moveTo(
          outerRingX + Math.cos(cta) * (outerRingR - tickLen),
          outerRingY + Math.sin(cta) * (outerRingR - tickLen)
        );
        ctx.lineTo(
          outerRingX + Math.cos(cta) * (outerRingR + tickLen * 0.5),
          outerRingY + Math.sin(cta) * (outerRingR + tickLen * 0.5)
        );
        ctx.stroke();
      }

      var innerRingX = cx + shiftX * 0.22;
      var innerRingY = cy + shiftY * 0.22;
      ctx.strokeStyle = "rgba(240, 188, 94, 0.10)";
      ctx.beginPath();
      ctx.arc(innerRingX, innerRingY, scale * 0.62, 0, Math.PI * 2);
      ctx.stroke();

      var totalRotY = dragRotY + tiltY + Math.sin(clock * 0.45) * 0.13;
      var totalRotX = Math.max(-1.35, Math.min(1.35, dragRotX + tiltX));
      var cosY = Math.cos(totalRotY);
      var sinY = Math.sin(totalRotY);
      var cosX = Math.cos(totalRotX);
      var sinX = Math.sin(totalRotX);

      var mIdx = 0;

      for (var p = 0; p < PARTICLE_COUNT; p += 1) {
        var pt = particles[p];
        pt.x += (pt.tx - pt.x) * 0.082;
        pt.y += (pt.ty - pt.y) * 0.082;
        pt.z += (pt.tz - pt.z) * 0.082;
        pt.r += (pt.tr - pt.r) * 0.09;
        pt.g += (pt.tg - pt.g) * 0.09;
        pt.b += (pt.tb - pt.b) * 0.09;

        var spinA = pt.oa + clock * (0.35 + (p % 5) * 0.06);
        var ox = Math.cos(spinA) * pt.or * 1.25;
        var oy = Math.sin(spinA) * pt.or * 0.88;
        var oz = pt.oz;

        var bx = pt.x * (1 - burstLevel) + ox * burstLevel;
        var by = pt.y * (1 - burstLevel) + oy * burstLevel;
        var bz = pt.z * (1 - burstLevel) + oz * burstLevel;

        /* 3D rotation */
        var rx = bx * cosY - bz * sinY;
        var rz1 = bx * sinY + bz * cosY;
        var ry = by * cosX - rz1 * sinX;
        var rz = by * sinX + rz1 * cosX;

        var persp = 1.72 / (1.86 - rz * 0.68);
        var depthParallax = 0.46 + rz * 0.68;
        var sx = cx + rx * scale * persp + shiftX * depthParallax;
        var sy = cy + ry * scale * persp + shiftY * depthParallax;

        var isMilestone = p % 24 === 0;
        if (isMilestone && mIdx < milestoneCount) {
          var onScreen = sx >= -12 && sx <= width + 12 && sy >= -12 && sy <= height + 12;
          milestones[mIdx].sx = sx;
          milestones[mIdx].sy = sy;
          milestones[mIdx].rz = rz;
          milestones[mIdx].valid = onScreen;
          mIdx += 1;
        }

        if (sx < -5 || sx > width + 5 || sy < -5 || sy > height + 5) {
          continue;
        }

        var alpha = Math.max(0.34, Math.min(0.99, 0.68 + rz * 0.48));
        var rr = Math.round(pt.r);
        var gg = Math.round(pt.g);
        var bb = Math.round(pt.b);
        if (burstLevel > 0.25 && p % 11 === 0) {
          rr = 244;
          gg = 196;
          bb = 98;
        }

        var sz = Math.max(1.4, Math.min(3.6, pt.size * persp));
        ctx.fillStyle = "rgba(" + rr + "," + gg + "," + bb + "," + alpha.toFixed(2) + ")";
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      }

      /* Delicate constellation filaments between nearby bright milestone particles (p % 24 === 0) */
      var maxDist = scale * 0.23;
      var maxDistSq = maxDist * maxDist;
      var minDistSq = 81;
      ctx.lineWidth = 0.85;

      for (var a = 0; a < mIdx; a += 1) {
        var ma = milestones[a];
        if (!ma.valid) continue;
        var links = 0;
        for (var b = a + 1; b < mIdx; b += 1) {
          var mb = milestones[b];
          if (!mb.valid) continue;
          if (Math.abs(ma.rz - mb.rz) > 0.34) continue;
          var dx = ma.sx - mb.sx;
          var dy = ma.sy - mb.sy;
          var dSq = dx * dx + dy * dy;
          if (dSq > minDistSq && dSq < maxDistSq) {
            var closeness = 1 - Math.sqrt(dSq) / maxDist;
            var lineAlpha = (0.14 + closeness * 0.24) * (1 - burstLevel * 0.55);
            ctx.strokeStyle =
              (a + b) % 3 === 0
                ? "rgba(240, 188, 94," + lineAlpha.toFixed(2) + ")"
                : "rgba(114, 199, 227," + lineAlpha.toFixed(2) + ")";
            ctx.beginPath();
            ctx.moveTo(ma.sx, ma.sy);
            ctx.lineTo(mb.sx, mb.sy);
            ctx.stroke();
            links += 1;
            if (links >= 2) break;
          }
        }
        /* Crisp star vertex jewel on milestone particle */
        if (ma.rz > -0.15) {
          ctx.fillStyle = a % 3 === 0 ? "rgba(240, 188, 94, 0.92)" : "rgba(248, 244, 234, 0.94)";
          ctx.beginPath();
          ctx.arc(ma.sx, ma.sy, 1.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function resizeHero() {
      var rect = heroCanvas.getBoundingClientRect();
      var measuredW = rect && rect.width ? rect.width : heroCanvas.width || 1280;
      var measuredH = rect && rect.height ? rect.height : heroCanvas.height || 680;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, Math.round(measuredW));
      height = Math.max(420, Math.round(measuredH));
      heroCanvas.width = Math.round(width * dpr);
      heroCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawHeroScene();
    }

    function stopHeroLoop() {
      if (heroRafId !== null) {
        window.cancelAnimationFrame(heroRafId);
        heroRafId = null;
      }
    }

    function renderHeroFrame() {
      heroRafId = null;
      if (!shouldAnimateHero()) {
        return;
      }

      clock += 0.014;

      if (Date.now() - lastManualSwitch > 9500 && Math.floor(clock * 100) % 620 === 0) {
        orderIdx = (orderIdx + 1) % order.length;
        applyTargetSubject(order[orderIdx]);
      }

      var desiredBurst = Math.max(isHolding ? 1 : 0, scrollBurst * 0.92);
      burstLevel += (desiredBurst - burstLevel) * 0.08;
      modulateHarmonicBurst(burstLevel);

      /* Hooke's-law spring-damper integration for 3D cursor glide parallax */
      velTiltX = (velTiltX + (parallaxTargetX - tiltX) * SPRING_K) * SPRING_DAMP;
      tiltX += velTiltX;
      velTiltY = (velTiltY + (parallaxTargetY - tiltY) * SPRING_K) * SPRING_DAMP;
      tiltY += velTiltY;
      velShiftX = (velShiftX + (parallaxTargetShiftX - shiftX) * SPRING_K) * SPRING_DAMP;
      shiftX += velShiftX;
      velShiftY = (velShiftY + (parallaxTargetShiftY - shiftY) * SPRING_K) * SPRING_DAMP;
      shiftY += velShiftY;

      /* Inertial coasting after free 3D drag release */
      if (!isDragging) {
        dragRotY += dragVelY;
        dragRotX = Math.max(-1.18, Math.min(1.18, dragRotX + dragVelX));
        dragVelY *= 0.92;
        dragVelX *= 0.92;
      }

      drawHeroScene();

      if (shouldAnimateHero()) {
        heroRafId = window.requestAnimationFrame(renderHeroFrame);
      }
    }

    function startHeroLoop() {
      if (heroRafId !== null || !shouldAnimateHero()) return;
      heroRafId = window.requestAnimationFrame(renderHeroFrame);
    }

    function syncHeroLifecycle() {
      if (shouldAnimateHero()) {
        startHeroLoop();
      } else {
        stopHeroLoop();
      }
    }

    /* Always render synchronous initial frame on boot and resize */
    resizeHero();
    window.addEventListener("resize", function () {
      resizeHero();
      if (typeof window.IntersectionObserver !== "function") {
        heroInView = isElementInViewport(heroTargetEl);
      }
      syncHeroLifecycle();
    });
    window.addEventListener("zoe-theme-change", function () {
      window.requestAnimationFrame(resizeHero);
    });

    if (typeof window.IntersectionObserver === "function" && heroTargetEl) {
      var heroObserver = new window.IntersectionObserver(
        function (entries) {
          for (var ei = 0; ei < entries.length; ei += 1) {
            if (entries[ei].target === heroTargetEl) {
              heroInView = Boolean(entries[ei].isIntersecting);
            }
          }
          syncHeroLifecycle();
        },
        { rootMargin: "48px 0px", threshold: 0.01 }
      );
      heroObserver.observe(heroTargetEl);
    } else {
      window.addEventListener(
        "scroll",
        function () {
          heroInView = isElementInViewport(heroTargetEl);
          syncHeroLifecycle();
        },
        { passive: true }
      );
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        heroInView = isElementInViewport(heroTargetEl);
      }
      syncHeroLifecycle();
    });
    syncHeroLifecycle();
  }

  /* ------------------------------------------------------------------------
     4. FIVE LIVE-ANIMATED 16:10 EXHIBITION PORTAL PREVIEWS
     ------------------------------------------------------------------------ */
  function initPortalPreviews() {
    var ids = [
      "portalCanvas01",
      "portalCanvas02",
      "portalCanvas03",
      "portalCanvas04",
      "portalCanvas05"
    ];
    var LOGICAL_W = 640;
    var LOGICAL_H = 400;
    var states = [];

    for (var i = 0; i < ids.length; i += 1) {
      var cv = document.getElementById(ids[i]);
      if (cv && typeof cv.getContext === "function") {
        var cardEl = cv.closest ? cv.closest(".at-portal-card") : null;
        var stObj = {
          index: i,
          canvas: cv,
          card: cardEl,
          ctx: cv.getContext("2d"),
          playing: !prefersReducedMotion,
          hovered: false,
          hoverMix: 0,
          px: 0.5,
          py: 0.5,
          targetPx: 0.5,
          targetPy: 0.5
        };
        if (cardEl) {
          (function (stRef, cardRef) {
            cardRef.addEventListener("pointerenter", function () {
              stRef.hovered = true;
              cardRef.classList.add("is-hovered");
              syncPortalsLifecycle();
            });
            cardRef.addEventListener("pointermove", function (e) {
              var vr = stRef.canvas.getBoundingClientRect();
              if (!vr.width || !vr.height) return;
              stRef.hovered = true;
              stRef.targetPx = Math.max(0.06, Math.min(0.94, (e.clientX - vr.left) / vr.width));
              stRef.targetPy = Math.max(0.08, Math.min(0.92, (e.clientY - vr.top) / vr.height));
              syncPortalsLifecycle();
            });
            cardRef.addEventListener("pointerleave", function () {
              stRef.hovered = false;
              stRef.targetPx = 0.5;
              stRef.targetPy = 0.5;
              cardRef.classList.remove("is-hovered");
            });
          })(stObj, cardEl);
        }
        states.push(stObj);
      }
    }
    if (!states.length) return;

    var toggleBtns = document.querySelectorAll("[data-portal-toggle]");
    for (var b = 0; b < toggleBtns.length; b += 1) {
      (function (btn) {
        var idx = Number(btn.getAttribute("data-portal-toggle"));
        if (prefersReducedMotion) {
          btn.textContent = "Play";
          btn.setAttribute("aria-pressed", "false");
        }
        btn.addEventListener("click", function () {
          for (var s = 0; s < states.length; s += 1) {
            if (states[s].index === idx) {
              states[s].playing = !states[s].playing;
              btn.textContent = states[s].playing ? "Pause" : "Play";
              btn.setAttribute("aria-pressed", states[s].playing ? "true" : "false");
              drawPortal(states[s], states[s].playing ? t : 0.45);
            }
          }
          syncPortalsLifecycle();
        });
      })(toggleBtns[b]);
    }

    var t = 0.45;

    function syncPortalBacking(st) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(LOGICAL_W * dpr);
      var targetH = Math.round(LOGICAL_H * dpr);
      if (st.canvas.width !== targetW || st.canvas.height !== targetH) {
        st.canvas.width = targetW;
        st.canvas.height = targetH;
      }
      if (st.ctx) {
        st.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    function drawPortal(st, time) {
      var c = st.ctx;
      if (!c) return;
      var w = LOGICAL_W;
      var h = LOGICAL_H;

      var hm = st.hoverMix || 0;
      var hpx = st.px;
      var hpy = st.py;

      if (st.index === 0) {
        /* No. 01 The Sovereign: chiaroscuro radial sculpture + gold-rimmed tear exposing CAD wireframe splines */
        var grad = c.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, "#1D4E6B");
        grad.addColorStop(0.55, "#2E6E86");
        grad.addColorStop(1, "#0B1E2B");
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "mineral");
        drawMineralWaveContours(c, w, h, time, (hpx - 0.5) * 16 * hm, (hpy - 0.5) * 10 * hm, 0.95);

        /* Chiaroscuro radial sculpture relief on upper veil */
        var scX = w * 0.52 + (hpx - 0.5) * 18 * hm;
        var scY = h * 0.52 + (hpy - 0.5) * 12 * hm;
        var scGlow = c.createRadialGradient(scX - 28, scY - 26, 12, scX, scY, 175);
        scGlow.addColorStop(0, "rgba(236, 232, 220, 0.42)");
        scGlow.addColorStop(0.45, "rgba(114, 199, 227, 0.22)");
        scGlow.addColorStop(1, "rgba(11, 30, 43, 0)");
        c.fillStyle = scGlow;
        c.fillRect(0, 0, w, h);

        c.strokeStyle = "rgba(236, 232, 220, 0.14)";
        c.lineWidth = 1;
        for (var rl = 24; rl < h; rl += 14) {
          c.beginPath();
          c.moveTo(0, rl);
          c.lineTo(w, rl);
          c.stroke();
        }
        for (var sr = 36; sr <= 148; sr += 28) {
          c.strokeStyle = "rgba(236, 232, 220, 0.2)";
          c.beginPath();
          c.arc(scX, scY, sr, 0, Math.PI * 2);
          c.stroke();
        }

        /* Sweeping S-curve tear polygon widening smoothly on hover choreography */
        var wave = Math.sin(time * 1.35) * 18 + (hpy - 0.5) * 34 * hm;
        var hoverSpread = hm * 16;
        function traceTearPath(offset) {
          var off = offset + hoverSpread;
          c.beginPath();
          c.moveTo(w * 0.10, h * 0.80 + offset);
          c.bezierCurveTo(
            w * 0.32, h * 0.58 + wave - 28 - off,
            w * 0.56, h * 0.24 - wave * 0.6 - off,
            w * 0.89, h * 0.22 - offset
          );
          c.bezierCurveTo(
            w * 0.66, h * 0.46 - wave * 0.4 + 34 + off,
            w * 0.42, h * 0.78 + wave + 26 + off,
            w * 0.10, h * 0.80 + offset
          );
          c.closePath();
        }

        /* Outer Saffron Gold glow & Archival Bone deckle lip */
        traceTearPath(4);
        c.fillStyle = "rgba(240, 188, 94, 0.88)";
        c.fill();

        traceTearPath(1.8);
        c.fillStyle = "#ECE8DC";
        c.fill();

        /* Punched Obsidian CAD blueprint interior */
        c.save();
        traceTearPath(0);
        c.fillStyle = "#07080A";
        c.fill();
        c.clip();
        applyPaperGrain(c, w, h, "noir");

        c.strokeStyle = "rgba(114, 199, 227, 0.16)";
        c.lineWidth = 1;
        for (var gx = 0; gx < w; gx += 24) {
          c.beginPath();
          c.moveTo(gx, 0);
          c.lineTo(gx, h);
          c.stroke();
        }
        for (var gy = 0; gy < h; gy += 24) {
          c.beginPath();
          c.moveTo(0, gy);
          c.lineTo(w, gy);
          c.stroke();
        }

        /* Dorsal vertebral spine axis + ticks */
        c.strokeStyle = "rgba(240, 188, 94, 0.55)";
        c.lineWidth = 1.3;
        c.beginPath();
        c.moveTo(scX, scY - 110);
        c.lineTo(scX, scY + 110);
        c.stroke();

        for (var tyP = scY - 96; tyP <= scY + 96; tyP += 12) {
          c.strokeStyle = "rgba(236, 232, 220, 0.34)";
          c.lineWidth = 0.85;
          c.beginPath();
          c.moveTo(scX - 6, tyP);
          c.lineTo(scX + 6, tyP);
          c.stroke();
        }

        /* Translucent stress isolines + crisp 1.4px Bone/Cyan/Saffron wireframe Bezier ribs */
        for (var rib = -3; rib <= 3; rib += 1) {
          var ry = scY + rib * 24;
          var span = 148 - Math.abs(rib) * 18;
          var flex = Math.sin(time * 1.8 + rib * 0.6) * 8;
          var archP = 20 + (3 - Math.abs(rib)) * 4;

          c.beginPath();
          c.moveTo(scX - span, ry + flex);
          c.bezierCurveTo(
            scX - span * 0.48, ry - archP - flex * 0.4,
            scX + span * 0.48, ry - archP - flex * 0.4,
            scX + span, ry + flex
          );
          c.bezierCurveTo(
            scX + span * 0.46, ry - archP + 7 - flex * 0.4,
            scX - span * 0.46, ry - archP + 7 - flex * 0.4,
            scX - span, ry + flex
          );
          c.closePath();
          c.fillStyle = rib === 0 ? "rgba(240, 188, 94, 0.13)" : "rgba(114, 199, 227, 0.14)";
          c.fill();

          c.strokeStyle = rib === 0 ? "#F0BC5E" : Math.abs(rib) % 2 === 0 ? "#ECE8DC" : "#72C7E3";
          c.lineWidth = rib === 0 ? 1.7 : 1.4;
          c.beginPath();
          c.moveTo(scX - span, ry + flex);
          c.bezierCurveTo(
            scX - span * 0.48, ry - archP - flex * 0.4,
            scX + span * 0.48, ry - archP - flex * 0.4,
            scX + span, ry + flex
          );
          c.stroke();

          /* Isolated beginPath() per glowing vertex pin */
          c.fillStyle = rib === 0 ? "#F0BC5E" : "#ECE8DC";
          c.beginPath();
          c.arc(scX - span, ry + flex, 2.3, 0, Math.PI * 2);
          c.fill();
          c.beginPath();
          c.arc(scX + span, ry + flex, 2.3, 0, Math.PI * 2);
          c.fill();
          c.beginPath();
          c.arc(scX, ry - archP * 0.75 - flex * 0.3, 2.0, 0, Math.PI * 2);
          c.fill();
        }

        c.strokeStyle = "rgba(240, 188, 94, 0.42)";
        c.lineWidth = 1.1;
        c.beginPath();
        c.arc(scX, scY, 86 + Math.sin(time * 2) * 4, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      } else if (st.index === 1) {
        /* No. 02 The Lens: Mineral Teal halftone + Vernier ticks + cursor-choreographed optical loupe */
        c.fillStyle = "#2E6E86";
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "mineral");
        drawMineralWaveContours(c, w, h, time * 0.85, (hpx - 0.5) * 14 * hm, 0, 0.9);
        var autoLx = w * 0.52 + Math.cos(time * 0.85) * 108;
        var autoLy = h * 0.54 + Math.sin(time * 1.05) * 52;
        var lx = autoLx * (1 - hm) + (hpx * w) * hm;
        var ly = autoLy * (1 - hm) + (hpy * h) * hm;

        for (var y = 16; y < h; y += 16) {
          for (var x = 16; x < w; x += 16) {
            var dx2 = x - w * 0.5;
            var dy2 = y - h * 0.52;
            var dCenter = Math.hypot(dx2, dy2);
            var petalA = Math.atan2(dy2, dx2);
            var bloom = Math.cos(petalA * 6 + dCenter * 0.04) * 1.3;
            var rad = Math.max(1.2, 6.2 - dCenter * 0.02 + bloom);
            c.fillStyle = dCenter < 165 ? "rgba(236, 232, 220, 0.88)" : "rgba(9, 11, 14, 0.34)";
            c.beginPath();
            c.arc(x, y, rad, 0, Math.PI * 2);
            c.fill();
          }
        }

        /* Edge Vernier ticks */
        c.strokeStyle = "rgba(236, 232, 220, 0.42)";
        c.lineWidth = 1;
        for (var vt = 16; vt < w - 16; vt += 12) {
          var tLen = vt % 48 === 0 ? 9 : 4;
          c.beginPath();
          c.moveTo(vt, h);
          c.lineTo(vt, h - tLen);
          c.stroke();
        }

        c.save();
        c.beginPath();
        c.arc(lx, ly, 74, 0, Math.PI * 2);
        c.clip();
        c.fillStyle = "#090B0E";
        c.fillRect(lx - 78, ly - 78, 156, 156);

        /* Magnified fine copperplate rosette hatching inside loupe */
        for (var pr = 12; pr <= 68; pr += 9) {
          c.strokeStyle = pr % 18 === 0 ? "#72C7E3" : "#F0BC5E";
          c.lineWidth = 1.1;
          c.beginPath();
          for (var pa = 0; pa <= 48; pa += 1) {
            var angP = (pa / 48) * Math.PI * 2;
            var rMod = pr * (1 + 0.14 * Math.cos(angP * 6 + time));
            var pxL = lx + Math.cos(angP) * rMod;
            var pyL = ly + Math.sin(angP) * rMod;
            if (pa === 0) c.moveTo(pxL, pyL);
            else c.lineTo(pxL, pyL);
          }
          c.stroke();
        }
        c.strokeStyle = "rgba(236, 232, 220, 0.6)";
        c.beginPath();
        c.moveTo(lx - 16, ly);
        c.lineTo(lx + 16, ly);
        c.moveTo(lx, ly - 16);
        c.lineTo(lx, ly + 16);
        c.stroke();
        c.restore();

        c.strokeStyle = "#090B0E";
        c.lineWidth = 6;
        c.beginPath();
        c.arc(lx, ly, 75, 0, Math.PI * 2);
        c.stroke();

        c.strokeStyle = "#ECE8DC";
        c.lineWidth = 2.4;
        c.beginPath();
        c.arc(lx, ly, 74, 0, Math.PI * 2);
        c.stroke();
      } else if (st.index === 2) {
        /* No. 03 Five Forms: sculpted concentric prism relief morphing capsules & crystal mesh */
        c.fillStyle = "#07080A";
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "noir");
        drawMineralWaveContours(c, w, h, time * 0.9, (hpx - 0.5) * 18 * hm, (hpy - 0.5) * 12 * hm, 0.95);

        /* Corner reticle brackets */
        c.strokeStyle = "rgba(240, 188, 94, 0.72)";
        c.lineWidth = 1.8;
        var pad = 18;
        var brk = 16;
        c.beginPath();
        c.moveTo(pad, pad + brk); c.lineTo(pad, pad); c.lineTo(pad + brk, pad);
        c.moveTo(w - pad - brk, pad); c.lineTo(w - pad, pad); c.lineTo(w - pad, pad + brk);
        c.moveTo(pad, h - pad - brk); c.lineTo(pad, h - pad); c.lineTo(pad + brk, h - pad);
        c.moveTo(w - pad - brk, h - pad); c.lineTo(w - pad, h - pad); c.lineTo(w - pad, h - pad - brk);
        c.stroke();

        var cx3 = w * 0.5 + (hpx - 0.5) * 26 * hm;
        var cy3 = h * 0.53 + (hpy - 0.5) * 18 * hm;
        var phase = (Math.sin(time * 0.95) + 1) * 0.5 * (1 - hm * 0.45) + hpx * hm * 0.45;

        /* Sculpted concentric prism/crystal rings & contour-aligned capsules */
        var rings3 = 6;
        var prevRingPts = null;
        for (var rg = 1; rg <= rings3; rg += 1) {
          var baseR = rg * 24;
          var segs = 12 + rg * 4;
          var curPts = [];
          for (var sg = 0; sg < segs; sg += 1) {
            var a3 = (sg / segs) * Math.PI * 2 + time * 0.22 * (rg % 2 === 0 ? 1 : -1);
            var facet = 1 + 0.18 * Math.cos(a3 * 3) + 0.08 * Math.sin(a3 * 6 - time);
            var r3 = baseR * facet;
            var vx = cx3 + Math.cos(a3) * r3 * 1.24;
            var vy = cy3 + Math.sin(a3) * r3 * 0.88;
            curPts.push({ x: vx, y: vy, a: a3 });

            /* Tangential sculptural capsule */
            var tang = a3 + Math.PI * 0.5;
            var capLen = (7 + (rings3 - rg) * 1.8) * (1 - phase * 0.25);
            c.strokeStyle = rg % 3 === 0 ? "#F284AE" : rg % 2 === 0 ? "#F0BC5E" : "#72C7E3";
            c.lineWidth = Math.max(1.5, 4.0 - phase * 2.1);
            c.lineCap = "round";
            c.beginPath();
            c.moveTo(vx - Math.cos(tang) * capLen * 0.5, vy - Math.sin(tang) * capLen * 0.5);
            c.lineTo(vx + Math.cos(tang) * capLen * 0.5, vy + Math.sin(tang) * capLen * 0.5);
            c.stroke();
          }

          /* Crystal wireframe mesh edges emerging with phase */
          c.strokeStyle = "rgba(114, 199, 227," + (0.18 + phase * 0.45).toFixed(2) + ")";
          c.lineWidth = 1.0;
          c.beginPath();
          for (var p3 = 0; p3 < curPts.length; p3 += 1) {
            var np3 = curPts[(p3 + 1) % curPts.length];
            c.moveTo(curPts[p3].x, curPts[p3].y);
            c.lineTo(np3.x, np3.y);
            if (prevRingPts && p3 % 2 === 0) {
              var innerMatch = prevRingPts[Math.floor((p3 / curPts.length) * prevRingPts.length)];
              c.moveTo(curPts[p3].x, curPts[p3].y);
              c.lineTo(innerMatch.x, innerMatch.y);
            }
          }
          c.stroke();

          for (var v3 = 0; v3 < curPts.length; v3 += 2) {
            c.fillStyle = "#ECE8DC";
            c.fillRect(curPts[v3].x - 1.5, curPts[v3].y - 1.5, 3, 3);
          }
          prevRingPts = curPts;
        }
      } else if (st.index === 3) {
        /* No. 04 The Vigil: full 9-Sister hexagonal constellation lines + warm flickering candle halo */
        c.fillStyle = "#07080A";
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "noir");
        drawMineralWaveContours(c, w, h, time * 0.6, 0, 0, 0.78);

        /* Subtle background field stars */
        c.fillStyle = "rgba(236, 232, 220, 0.34)";
        for (var fs = 0; fs < 36; fs += 1) {
          var fsx = ((fs * 173) % (w - 24)) + 12;
          var fsy = ((fs * 97) % (h - 24)) + 12;
          c.fillRect(fsx, fsy, fs % 4 === 0 ? 2 : 1.2, fs % 4 === 0 ? 2 : 1.2);
        }

        var cx4 = w * 0.5;
        var cy4 = h * 0.53;

        /* Warm flickering candle halo + flame tracking hover cursor smoothly */
        var flick = 1 + Math.sin(time * 5.2) * 0.05 + Math.cos(time * 8.3) * 0.03;
        var autoTx = cx4 + Math.cos(time * 0.72) * 96;
        var autoTy = cy4 + Math.sin(time * 0.96) * 54;
        var tx = autoTx * (1 - hm) + (hpx * w) * hm;
        var ty = autoTy * (1 - hm) + (hpy * h) * hm;
        var torch = c.createRadialGradient(tx, ty, 5, tx, ty, 175 * flick);
        torch.addColorStop(0, "rgba(240, 188, 94, 0.40)");
        torch.addColorStop(0.45, "rgba(217, 155, 38, 0.14)");
        torch.addColorStop(1, "rgba(5, 7, 10, 0)");
        c.fillStyle = torch;
        c.fillRect(0, 0, w, h);

        /* Full 9-Sister flat-topped hexagonal Honeycomb constellation */
        var nodes = [
          { x: cx4, y: cy4, core: "#F284AE", ring: "#F0BC5E", r: 7.5 },            /* 0: Zoe (0,0) */
          { x: cx4, y: cy4 - 106, core: "#ECE8DC", ring: "#72C7E3", r: 5.2 },      /* 1: Gemma (0,-1) */
          { x: cx4 + 98, y: cy4 - 72, core: "#F0BC5E", ring: "#72C7E3", r: 5.2 },  /* 2: Tosi (1,-1) */
          { x: cx4 + 174, y: cy4 - 22, core: "#ECE8DC", ring: "#F0BC5E", r: 5.2 }, /* 3: Mono (2,-1) */
          { x: cx4 + 98, y: cy4 + 56, core: "#F0BC5E", ring: "#72C7E3", r: 5.2 },  /* 4: Tetra (1,0) */
          { x: cx4, y: cy4 + 106, core: "#ECE8DC", ring: "#72C7E3", r: 5.2 },      /* 5: Eliza (0,1) */
          { x: cx4 - 98, y: cy4 + 72, core: "#F0BC5E", ring: "#72C7E3", r: 5.2 },  /* 6: Sage (-1,1) */
          { x: cx4 - 174, y: cy4 + 22, core: "#F284AE", ring: "#F0BC5E", r: 5.2 }, /* 7: Flora (-2,1) */
          { x: cx4 - 98, y: cy4 - 56, core: "#ECE8DC", ring: "#72C7E3", r: 5.2 }   /* 8: Lumen (-1,0) */
        ];
        var edges = [
          [0, 1], [0, 2], [0, 4], [0, 5], [0, 6], [0, 8],
          [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1]
        ];

        for (var ei = 0; ei < edges.length; ei += 1) {
          var na = nodes[edges[ei][0]];
          var nb = nodes[edges[ei][1]];
          var midDist = Math.hypot((na.x + nb.x) * 0.5 - tx, (na.y + nb.y) * 0.5 - ty);
          var lit = midDist < 130;
          c.strokeStyle = lit ? "rgba(240, 188, 94, 0.78)" : "rgba(114, 199, 227, 0.36)";
          c.lineWidth = lit ? 1.9 : 1.2;
          c.beginPath();
          c.moveTo(na.x, na.y);
          c.lineTo(nb.x, nb.y);
          c.stroke();
        }

        for (var ni = 0; ni < nodes.length; ni += 1) {
          var nd = nodes[ni];
          c.fillStyle = "#090B0E";
          c.beginPath();
          c.arc(nd.x, nd.y, nd.r + 3.5, 0, Math.PI * 2);
          c.fill();
          c.strokeStyle = nd.ring;
          c.lineWidth = 1.6;
          c.stroke();

          c.fillStyle = nd.core;
          c.beginPath();
          c.arc(nd.x, nd.y, nd.r * 0.58, 0, Math.PI * 2);
          c.fill();
        }

        /* Flickering candle flame silhouette */
        var sway = Math.sin(time * 4.2) * 2.4;
        c.fillStyle = "rgba(216, 195, 148, 0.75)";
        c.fillRect(tx - 2.2, ty + 8, 4.4, 22);
        c.beginPath();
        c.moveTo(tx, ty + 7);
        c.quadraticCurveTo(tx - 7, ty, tx + sway, ty - 15 * flick);
        c.quadraticCurveTo(tx + 7, ty, tx, ty + 7);
        c.closePath();
        c.fillStyle = "rgba(240, 188, 94, 0.94)";
        c.fill();
        c.beginPath();
        c.arc(tx + sway * 0.3, ty - 1, 2.8, 0, Math.PI * 2);
        c.fillStyle = "#FFF9EA";
        c.fill();
      } else {
        /* No. 05 Flora x Mineral: Warm Archival Vellum copperplate rosette <-> Mineral Teal/Obsidian halftone stipple */
        var autoSplitX = w * (0.5 + Math.sin(time * 0.8) * 0.22);
        var splitX = Math.round(autoSplitX * (1 - hm) + (hpx * w) * hm);
        var cx5 = w * 0.5;
        var cy5 = h * 0.53;

        /* LEFT HALF: Warm Archival Vellum (#F2EDE0) + detailed multi-petal engraved copperplate rosette */
        c.save();
        c.beginPath();
        c.rect(0, 0, splitX, h);
        c.clip();

        c.fillStyle = "#F2EDE0";
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "rag");

        /* Laid rag paper horizontal chain lines */
        c.strokeStyle = "rgba(14, 16, 18, 0.06)";
        c.lineWidth = 1;
        for (var py5 = 12; py5 < h; py5 += 10) {
          c.beginPath();
          c.moveTo(0, py5);
          c.lineTo(w, py5);
          c.stroke();
        }

        /* Double engraved copperplate plate-mark border rules (outer 1px + 4px inset 1px rule) */
        c.strokeStyle = "#15485A";
        c.lineWidth = 1.4;
        c.strokeRect(18, 56, w - 36, h - 74);
        c.strokeStyle = "rgba(14, 16, 18, 0.34)";
        c.lineWidth = 1.0;
        c.strokeRect(22, 60, w - 44, h - 82);

        /* Dual-ellipse orbital copperplate signet in bottom-left plaque corner */
        c.save();
        c.translate(44, h - 40);
        c.strokeStyle = "#15485A";
        c.lineWidth = 1.05;
        c.beginPath();
        c.ellipse(0, 0, 12, 5.2, 0.52, 0, Math.PI * 2);
        c.stroke();
        c.strokeStyle = "#8F1845";
        c.beginPath();
        c.ellipse(0, 0, 12, 5.2, -0.52, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = "#0E1012";
        c.beginPath();
        c.arc(0, 0, 2, 0, Math.PI * 2);
        c.fill();
        c.restore();

        /* Multi-petal engraved copperplate botanical rosette */
        var petalsOuter = 16;
        for (var po = 0; po < petalsOuter; po += 1) {
          var aOut = (po / petalsOuter) * Math.PI * 2 + time * 0.14;
          var aLeft = aOut - 0.17;
          var aRight = aOut + 0.17;
          var tipX = cx5 + Math.cos(aOut) * 124;
          var tipY = cy5 + Math.sin(aOut) * 112;
          var ctrlLX = cx5 + Math.cos(aLeft) * 78;
          var ctrlLY = cy5 + Math.sin(aLeft) * 70;
          var ctrlRX = cx5 + Math.cos(aRight) * 78;
          var ctrlRY = cy5 + Math.sin(aRight) * 70;

          c.strokeStyle = po % 2 === 0 ? "#0E1012" : "#15485A";
          c.lineWidth = 1.35;
          c.beginPath();
          c.moveTo(cx5 + Math.cos(aOut) * 26, cy5 + Math.sin(aOut) * 24);
          c.quadraticCurveTo(ctrlLX, ctrlLY, tipX, tipY);
          c.quadraticCurveTo(ctrlRX, ctrlRY, cx5 + Math.cos(aOut) * 26, cy5 + Math.sin(aOut) * 24);
          c.stroke();

          /* Fine burin mid-vein line */
          c.strokeStyle = "rgba(14, 16, 18, 0.48)";
          c.lineWidth = 0.85;
          c.beginPath();
          c.moveTo(cx5 + Math.cos(aOut) * 30, cy5 + Math.sin(aOut) * 28);
          c.lineTo(cx5 + Math.cos(aOut) * 106, cy5 + Math.sin(aOut) * 96);
          c.stroke();
        }

        /* Inner 12-petal engraved corolla & concentric burin rings */
        for (var pi = 0; pi < 12; pi += 1) {
          var aIn = (pi / 12) * Math.PI * 2 - time * 0.18;
          var ix = cx5 + Math.cos(aIn) * 64;
          var iy = cy5 + Math.sin(aIn) * 58;
          c.strokeStyle = "#8F1845";
          c.lineWidth = 1.25;
          c.beginPath();
          c.arc((cx5 + ix) * 0.5, (cy5 + iy) * 0.5, 22, aIn - 1.1, aIn + 1.1);
          c.stroke();
        }

        c.strokeStyle = "#0E1012";
        c.lineWidth = 1.4;
        c.beginPath();
        c.arc(cx5, cy5, 130, 0, Math.PI * 2);
        c.stroke();
        c.beginPath();
        c.arc(cx5, cy5, 26, 0, Math.PI * 2);
        c.stroke();

        c.fillStyle = "#15485A";
        c.beginPath();
        c.arc(cx5, cy5, 9, 0, Math.PI * 2);
        c.fill();
        c.restore();

        /* RIGHT HALF: Deep Mineral Teal / Obsidian (#0D1F29) + vivid Saffron & Carmine halftone stipple rings */
        c.save();
        c.beginPath();
        c.rect(splitX, 0, w - splitX, h);
        c.clip();

        var rightGrad = c.createLinearGradient(0, 0, w, h);
        rightGrad.addColorStop(0, "#1D4E6B");
        rightGrad.addColorStop(0.55, "#0D1F29");
        rightGrad.addColorStop(1, "#07080A");
        c.fillStyle = rightGrad;
        c.fillRect(0, 0, w, h);
        applyPaperGrain(c, w, h, "noir");
        drawMineralWaveContours(c, w, h, time * 0.75, 0, 0, 0.85);

        c.strokeStyle = "rgba(114, 199, 227, 0.12)";
        c.lineWidth = 1;
        for (var gx5 = 24; gx5 < w; gx5 += 24) {
          c.beginPath();
          c.moveTo(gx5, 0);
          c.lineTo(gx5, h);
          c.stroke();
        }
        c.strokeStyle = "rgba(114, 199, 227, 0.34)";
        c.lineWidth = 1.4;
        c.strokeRect(18, 56, w - 36, h - 74);

        var stippleRings = [28, 48, 68, 88, 108, 126];
        for (var srIdx = 0; srIdx < stippleRings.length; srIdx += 1) {
          var radS = stippleRings[srIdx];
          var countS = 16 + srIdx * 8;
          for (var sp = 0; sp < countS; sp += 1) {
            var angS = (sp / countS) * Math.PI * 2 + time * (srIdx % 2 === 0 ? 0.16 : -0.14);
            var petalMod = 1 + 0.11 * Math.cos(angS * 8);
            var sx5 = cx5 + Math.cos(angS) * radS * petalMod;
            var sy5 = cy5 + Math.sin(angS) * (radS * 0.9) * petalMod;
            var dotR = 2.2 + (1 - srIdx / stippleRings.length) * 2.4 + Math.sin(angS * 4 + time) * 0.6;
            if ((sp + srIdx) % 4 === 0) {
              c.fillStyle = "#D97A38";
            } else if ((sp + srIdx) % 3 === 0) {
              c.fillStyle = "#F284AE";
            } else if ((sp + srIdx) % 2 === 0) {
              c.fillStyle = "#F0BC5E";
            } else {
              c.fillStyle = "#58B8C4";
            }
            c.beginPath();
            c.arc(sx5, sy5, Math.max(1.6, dotR), 0, Math.PI * 2);
            c.fill();
          }
        }
        c.fillStyle = "#F0BC5E";
        c.beginPath();
        c.arc(cx5, cy5, 10, 0, Math.PI * 2);
        c.fill();
        c.restore();

        /* Split-curtain divider line & machined circular handle */
        c.strokeStyle = "#F0BC5E";
        c.lineWidth = 2.6;
        c.beginPath();
        c.moveTo(splitX, 0);
        c.lineTo(splitX, h);
        c.stroke();

        var hy5 = h * 0.53;
        c.fillStyle = "#090B0E";
        c.beginPath();
        c.arc(splitX, hy5, 17, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = "#F0BC5E";
        c.lineWidth = 2.2;
        c.stroke();

        c.strokeStyle = "#ECE8DC";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(splitX - 4, hy5 - 4);
        c.lineTo(splitX - 8, hy5);
        c.lineTo(splitX - 4, hy5 + 4);
        c.moveTo(splitX + 4, hy5 - 4);
        c.lineTo(splitX + 8, hy5);
        c.lineTo(splitX + 4, hy5 + 4);
        c.stroke();
      }
    }

    var portalsSection =
      document.querySelector(".at-portals-section") ||
      document.getElementById("exhibitions") ||
      states[0].canvas;
    var portalsRafId = null;
    var portalsInView = isElementInViewport(portalsSection);

    function hasActivePortalMotion() {
      for (var s = 0; s < states.length; s += 1) {
        if (states[s].playing || states[s].hovered || states[s].hoverMix > 0.005) {
          return true;
        }
      }
      return false;
    }

    function shouldAnimatePortals() {
      return !prefersReducedMotion && portalsInView && !document.hidden && hasActivePortalMotion();
    }

    function stopPortalsLoop() {
      if (portalsRafId !== null) {
        window.cancelAnimationFrame(portalsRafId);
        portalsRafId = null;
      }
    }

    function refreshAllPortals() {
      for (var j = 0; j < states.length; j += 1) {
        syncPortalBacking(states[j]);
        drawPortal(states[j], states[j].playing ? t : 0.45);
      }
    }

    function stepPortals() {
      portalsRafId = null;
      if (!shouldAnimatePortals()) {
        return;
      }

      t += 0.022;
      for (var s = 0; s < states.length; s += 1) {
        var stItem = states[s];
        var desiredHover = stItem.hovered && !prefersReducedMotion ? 1 : 0;
        stItem.hoverMix += (desiredHover - stItem.hoverMix) * 0.11;
        if (stItem.hoverMix < 0.001 && !stItem.hovered) {
          stItem.hoverMix = 0;
        }
        stItem.px += (stItem.targetPx - stItem.px) * 0.13;
        stItem.py += (stItem.targetPy - stItem.py) * 0.13;
        if (stItem.playing || stItem.hovered || stItem.hoverMix > 0) {
          drawPortal(stItem, stItem.playing ? t : 0.45);
        }
      }

      if (shouldAnimatePortals()) {
        portalsRafId = window.requestAnimationFrame(stepPortals);
      }
    }

    function startPortalsLoop() {
      if (portalsRafId !== null || !shouldAnimatePortals()) return;
      portalsRafId = window.requestAnimationFrame(stepPortals);
    }

    function syncPortalsLifecycle() {
      if (shouldAnimatePortals()) {
        startPortalsLoop();
      } else {
        stopPortalsLoop();
      }
    }

    /* Always render synchronous initial frame for all 5 portals on boot and resize */
    refreshAllPortals();
    window.addEventListener("resize", function () {
      refreshAllPortals();
      if (typeof window.IntersectionObserver !== "function") {
        portalsInView = isElementInViewport(portalsSection);
      }
      syncPortalsLifecycle();
    });

    if (typeof window.IntersectionObserver === "function" && portalsSection) {
      var portalsObserver = new window.IntersectionObserver(
        function (entries) {
          for (var pi = 0; pi < entries.length; pi += 1) {
            if (entries[pi].target === portalsSection) {
              portalsInView = Boolean(entries[pi].isIntersecting);
            }
          }
          syncPortalsLifecycle();
        },
        { rootMargin: "64px 0px", threshold: 0.01 }
      );
      portalsObserver.observe(portalsSection);
    } else {
      window.addEventListener(
        "scroll",
        function () {
          portalsInView = isElementInViewport(portalsSection);
          syncPortalsLifecycle();
        },
        { passive: true }
      );
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        portalsInView = isElementInViewport(portalsSection);
      }
      syncPortalsLifecycle();
    });
    syncPortalsLifecycle();
  }

  initLineReveal();
  initHeroPointCloud();
  initPortalPreviews();
})();
