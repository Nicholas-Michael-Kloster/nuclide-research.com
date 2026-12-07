/* ==========================================================================
   nuclide-research.com/atelier/atelier-hub.js
   The NuClide Atelier Hub Controller:
   - 4,800-particle interactive point-cloud sculpture morphing across
     Porcelain Roses, Zoe Official Portrait, and Botanical Twin Wreaths (4100)
   - Scroll / hold radial orbital burst + drag rotation
   - Optional WebAudio Gmaj7 warm harmonic pulse toggle
   - Line Reveal IntersectionObserver curatorial typography
   - 5 Live-Animated 16:10 miniature exhibition canvas portals with Play/Pause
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
  var heroCanvas = document.getElementById("atelierHeroCanvas");
  var telemetryEl = document.getElementById("atelierTelemetry");
  var holdBtn = document.getElementById("atelierHoldBtn");
  var holdLabel = document.getElementById("atelierHoldLabel");
  var soundBtn = document.getElementById("atelierSoundBtn");
  var subjectBtns = document.querySelectorAll("[data-hero-subject]");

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
      var r = 236;
      var g = 232;
      var b = 220;

      if (kind === "roses") {
        /* Phyllotaxis double-rose bloom */
        var cluster = i % 2 === 0 ? -0.26 : 0.26;
        var rad = 0.56 * Math.sqrt((i % (PARTICLE_COUNT / 2)) / (PARTICLE_COUNT / 2));
        var theta = i * 2.399963;
        var petalWave = 1 + 0.18 * Math.sin(theta * 5);
        x = cluster + Math.cos(theta) * rad * petalWave;
        y = (cluster * 0.25) + Math.sin(theta) * rad * petalWave * 0.86;
        z = Math.cos(rad * 5.2) * 0.24;
        if (rad < 0.22) {
          r = 184;
          g = 41;
          b = 94;
        } else if (rad < 0.4) {
          r = 240;
          g = 188;
          b = 94;
        }
      } else if (kind === "portrait") {
        /* Sculpted bust silhouette lattice */
        var angle = i * 2.399963;
        var rr = Math.sqrt(u);
        x = Math.cos(angle) * rr * 0.54;
        y = Math.sin(angle) * rr * 0.72 - 0.04;
        z = (1 - rr * rr) * 0.34;
        r = 114 + Math.round((1 - rr) * 120);
        g = 199 + Math.round((1 - rr) * 32);
        b = 227;
      } else {
        /* Interlocked twin botanical wreaths (Plate 4100) */
        var ringOffset = i % 2 === 0 ? -0.32 : 0.32;
        var phi = u * Math.PI * 24;
        var ringR = 0.44 + ((i % 19) / 19 - 0.5) * 0.11 + 0.04 * Math.sin(phi * 8);
        x = ringOffset + Math.cos(phi) * ringR;
        y = Math.sin(phi) * ringR * 0.72;
        z = Math.sin(phi * 3) * 0.16;
        r = 217;
        g = 155;
        b = 38;
      }
      pts[i] = { x: x, y: y, z: z, r: r, g: g, b: b };
    }
    return pts;
  }

  function sampleImageToCloud(img, kind) {
    try {
      var off = document.createElement("canvas");
      var sw = 136;
      var sh = 102;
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
      var candidates = [];

      for (var py = 0; py < sh; py += 1) {
        for (var px = 0; px < sw; px += 1) {
          var idx = (py * sw + px) * 4;
          var cr = data[idx];
          var cg = data[idx + 1];
          var cb = data[idx + 2];
          var ca = data[idx + 3];
          var lum = (0.299 * cr + 0.587 * cg + 0.114 * cb) / 255;

          var weight = 0;
          var outR = cr;
          var outG = cg;
          var outB = cb;

          if (kind === "wreath") {
            /* Alpha woodcut: dark engraving ink on transparent alpha */
            if (ca > 28) {
              weight = (ca / 255) * (1.15 - lum * 0.5);
              outR = 236;
              outG = 204;
              outB = 132;
              if ((px + py) % 7 === 0) {
                outR = 242;
                outG = 132;
                outB = 174;
              }
            }
          } else {
            /* Studio JPEG / Portrait: emphasize bright highlights and midtones above dark backdrop */
            if (lum > 0.11) {
              weight = lum;
              if (kind === "roses") {
                outR = Math.min(255, Math.round(cr * 1.12 + 22));
                outG = Math.min(255, Math.round(cg * 1.05 + 14));
                outB = Math.min(255, Math.round(cb * 1.02 + 12));
              } else {
                outR = Math.min(255, Math.round(cr * 0.92 + 34));
                outG = Math.min(255, Math.round(cg * 0.96 + 38));
                outB = Math.min(255, Math.round(cb * 1.02 + 42));
              }
            }
          }

          if (weight > 0.08) {
            candidates.push({
              nx: (px / (sw - 1)) * 2 - 1,
              ny: (py / (sh - 1)) * 2 - 1,
              nz: (weight - 0.45) * 0.52,
              w: weight,
              r: outR,
              g: outG,
              b: outB
            });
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
        var jitterX = (((m * 73) % 100) / 100 - 0.5) * 0.016;
        var jitterY = (((m * 37) % 100) / 100 - 0.5) * 0.016;
        pts[m] = {
          x: c.nx * 0.92 + jitterX,
          y: c.ny * 0.74 + jitterY,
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
    for (var i = 0; i < PARTICLE_COUNT; i += 1) {
      var src = clouds.roses[i];
      var orbitAngle = (i / PARTICLE_COUNT) * Math.PI * 2 + (i % 13) * 0.48;
      var orbitRadius = 0.55 + ((i * 29) % 100) / 100 * 0.78;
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
        size: i % 9 === 0 ? 2.1 : 1.35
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
    var burstLevel = 0;
    var scrollBurst = 0;
    var pointerRotX = 0;
    var pointerRotY = 0;
    var targetRotX = 0;
    var targetRotY = 0;
    var lastManualSwitch = 0;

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

    for (var sb = 0; sb < subjectBtns.length; sb += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-hero-subject");
          lastManualSwitch = Date.now();
          applyTargetSubject(key);
        });
      })(subjectBtns[sb]);
    }

    if (holdBtn) {
      holdBtn.addEventListener("pointerdown", function () { setHolding(true); });
      holdBtn.addEventListener("pointerup", function () { setHolding(false); });
      holdBtn.addEventListener("pointerleave", function () { setHolding(false); });
      holdBtn.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          setHolding(!isHolding);
        }
      });
    }

    heroCanvas.addEventListener("pointerdown", function () { setHolding(true); });
    window.addEventListener("pointerup", function () {
      if (isHolding) setHolding(false);
    });

    heroCanvas.addEventListener("pointermove", function (e) {
      var rect = heroCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      var ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = nx * 0.42;
      targetRotX = -ny * 0.28;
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

    var width = 1280;
    var height = 760;
    function resizeHero() {
      var rect = heroCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(420, Math.round(rect.height));
      heroCanvas.width = Math.round(width * dpr);
      heroCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeHero();
    window.addEventListener("resize", resizeHero);

    var order = ["roses", "portrait", "wreath"];
    var orderIdx = 0;
    var clock = 0;

    function renderHeroFrame() {
      clock += prefersReducedMotion ? 0.004 : 0.014;

      if (!prefersReducedMotion && Date.now() - lastManualSwitch > 9500 && Math.floor(clock * 100) % 620 === 0) {
        orderIdx = (orderIdx + 1) % order.length;
        applyTargetSubject(order[orderIdx]);
      }

      var desiredBurst = Math.max(isHolding ? 1 : 0, scrollBurst * 0.92);
      burstLevel += (desiredBurst - burstLevel) * 0.08;
      modulateHarmonicBurst(burstLevel);

      pointerRotX += (targetRotX - pointerRotX) * 0.07;
      pointerRotY += (targetRotY + Math.sin(clock * 0.45) * 0.14 - pointerRotY) * 0.07;

      ctx.fillStyle = "#050608";
      ctx.fillRect(0, 0, width, height);

      /* Subtle mineral halo behind sculpture */
      var cx = width * 0.58;
      if (width < 860) {
        cx = width * 0.5;
      }
      var cy = height * 0.5;
      var scale = Math.min(width, height) * 0.44;

      var cosY = Math.cos(pointerRotY);
      var sinY = Math.sin(pointerRotY);
      var cosX = Math.cos(pointerRotX);
      var sinX = Math.sin(pointerRotX);

      for (var p = 0; p < PARTICLE_COUNT; p += 1) {
        var pt = particles[p];
        pt.x += (pt.tx - pt.x) * 0.075;
        pt.y += (pt.ty - pt.y) * 0.075;
        pt.z += (pt.tz - pt.z) * 0.075;
        pt.r += (pt.tr - pt.r) * 0.08;
        pt.g += (pt.tg - pt.g) * 0.08;
        pt.b += (pt.tb - pt.b) * 0.08;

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

        var persp = 1.65 / (1.85 - rz * 0.65);
        var sx = cx + rx * scale * persp;
        var sy = cy + ry * scale * persp;

        if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) {
          continue;
        }

        var alpha = Math.max(0.24, Math.min(0.96, 0.58 + rz * 0.45));
        var rr = Math.round(pt.r);
        var gg = Math.round(pt.g);
        var bb = Math.round(pt.b);
        if (burstLevel > 0.25 && p % 11 === 0) {
          rr = 240;
          gg = 188;
          bb = 94;
        }

        ctx.fillStyle = "rgba(" + rr + "," + gg + "," + bb + "," + alpha.toFixed(2) + ")";
        var sz = pt.size * persp;
        ctx.fillRect(sx, sy, sz, sz);
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(renderHeroFrame);
      }
    }

    renderHeroFrame();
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
    var states = [];
    for (var i = 0; i < ids.length; i += 1) {
      var cv = document.getElementById(ids[i]);
      if (cv && typeof cv.getContext === "function") {
        states.push({
          index: i,
          canvas: cv,
          ctx: cv.getContext("2d"),
          playing: !prefersReducedMotion
        });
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
            }
          }
        });
      })(toggleBtns[b]);
    }

    var t = 0;
    function drawPortal(st, time) {
      var c = st.ctx;
      if (!c) return;
      var w = st.canvas.width;
      var h = st.canvas.height;

      if (st.index === 0) {
        /* No. 01 The Sovereign: submerged cobalt + diagonal saffron-lined tear */
        var grad = c.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, "#123446");
        grad.addColorStop(1, "#2E6E86");
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);

        /* Tear ribbon opening */
        c.save();
        c.beginPath();
        var wave = Math.sin(time * 1.4) * 28;
        c.moveTo(w * 0.14, h * 0.78);
        c.quadraticCurveTo(w * 0.48, h * 0.26 + wave, w * 0.86, h * 0.24);
        c.quadraticCurveTo(w * 0.56, h * 0.62 + wave, w * 0.14, h * 0.78);
        c.closePath();
        c.fillStyle = "#090B0E";
        c.fill();
        c.clip();

        c.strokeStyle = "rgba(114, 199, 227, 0.35)";
        c.lineWidth = 1;
        for (var gx = 0; gx < w; gx += 28) {
          c.beginPath();
          c.moveTo(gx, 0);
          c.lineTo(gx, h);
          c.stroke();
        }
        for (var gy = 0; gy < h; gy += 28) {
          c.beginPath();
          c.moveTo(0, gy);
          c.lineTo(w, gy);
          c.stroke();
        }
        c.strokeStyle = "#ECE8DC";
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(w * 0.5, h * 0.48, 74, 0, Math.PI * 2);
        c.stroke();
        c.restore();

        c.strokeStyle = "#F0BC5E";
        c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(w * 0.14, h * 0.78);
        c.quadraticCurveTo(w * 0.48, h * 0.26 + wave, w * 0.86, h * 0.24);
        c.stroke();
      } else if (st.index === 1) {
        /* No. 02 The Lens: Mineral Teal halftone + orbiting 2.2x optical loupe */
        c.fillStyle = "#2E6E86";
        c.fillRect(0, 0, w, h);
        var lx = w * 0.5 + Math.cos(time * 0.9) * 110;
        var ly = h * 0.5 + Math.sin(time * 1.1) * 55;

        for (var y = 18; y < h; y += 18) {
          for (var x = 18; x < w; x += 18) {
            var dCenter = Math.hypot(x - w * 0.5, y - h * 0.5);
            var rad = Math.max(1.5, 6.2 - dCenter * 0.018 + Math.sin(x * 0.04 + time) * 1.1);
            c.fillStyle = "rgba(236, 232, 220, 0.82)";
            c.beginPath();
            c.arc(x, y, rad, 0, Math.PI * 2);
            c.fill();
          }
        }

        c.save();
        c.beginPath();
        c.arc(lx, ly, 72, 0, Math.PI * 2);
        c.clip();
        c.fillStyle = "#090B0E";
        c.fillRect(lx - 76, ly - 76, 152, 152);
        c.strokeStyle = "#F0BC5E";
        c.lineWidth = 1;
        for (var r = 12; r <= 68; r += 10) {
          c.beginPath();
          c.arc(lx, ly, r, 0, Math.PI * 2);
          c.stroke();
        }
        c.restore();

        c.strokeStyle = "#ECE8DC";
        c.lineWidth = 3;
        c.beginPath();
        c.arc(lx, ly, 72, 0, Math.PI * 2);
        c.stroke();
      } else if (st.index === 2) {
        /* No. 03 Five Forms: morphing capsules & crystal wireframe */
        c.fillStyle = "#07090D";
        c.fillRect(0, 0, w, h);
        var phase = (Math.sin(time * 0.9) + 1) * 0.5;
        for (var row = 0; row < 10; row += 1) {
          for (var col = 0; col < 14; col += 1) {
            var px = 54 + col * 41;
            var py = 46 + row * 34;
            var waveVal = Math.sin(col * 0.45 + row * 0.4 + time * 1.8);
            var len = 8 + (waveVal + 1) * 9 * (1 - phase * 0.4);
            c.strokeStyle = (row + col) % 5 === 0 ? "#F284AE" : "#72C7E3";
            c.lineWidth = 3.2 - phase * 1.8;
            c.lineCap = "round";
            c.beginPath();
            c.moveTo(px - len * 0.5, py);
            c.lineTo(px + len * 0.5, py + phase * waveVal * 10);
            c.stroke();
          }
        }
      } else if (st.index === 3) {
        /* No. 04 The Vigil: 9-Sister hexagonal constellation & warm torch glow */
        c.fillStyle = "#05070A";
        c.fillRect(0, 0, w, h);
        var tx = w * 0.5 + Math.cos(time * 0.8) * 85;
        var ty = h * 0.52 + Math.sin(time * 1.2) * 45;
        var torch = c.createRadialGradient(tx, ty, 6, tx, ty, 155);
        torch.addColorStop(0, "rgba(240, 188, 94, 0.34)");
        torch.addColorStop(1, "rgba(5, 7, 10, 0)");
        c.fillStyle = torch;
        c.fillRect(0, 0, w, h);

        var cx = w * 0.5;
        var cy = h * 0.5;
        c.strokeStyle = "rgba(114, 199, 227, 0.36)";
        c.lineWidth = 1.2;
        for (var k = 0; k < 8; k += 1) {
          var a = (k / 8) * Math.PI * 2;
          var sx = cx + Math.cos(a) * 108;
          var sy = cy + Math.sin(a) * 84;
          c.beginPath();
          c.moveTo(cx, cy);
          c.lineTo(sx, sy);
          c.stroke();
          c.fillStyle = k % 2 === 0 ? "#ECE8DC" : "#F0BC5E";
          c.beginPath();
          c.arc(sx, sy, 4.5, 0, Math.PI * 2);
          c.fill();
        }
        c.fillStyle = "#F284AE";
        c.beginPath();
        c.arc(cx, cy, 6.5, 0, Math.PI * 2);
        c.fill();
      } else {
        /* No. 05 Flora x Mineral: 60/30/10 split curtain & botanical stipple */
        var splitX = w * (0.5 + Math.sin(time * 0.85) * 0.24);
        c.fillStyle = "#F2EDE0";
        c.fillRect(0, 0, splitX, h);
        c.fillStyle = "#090B0E";
        c.fillRect(splitX, 0, w - splitX, h);

        for (var i = 0; i < 64; i += 1) {
          var ang = (i / 64) * Math.PI * 2;
          var rr = 92 + Math.sin(ang * 6 + time) * 14;
          var bx = w * 0.5 + Math.cos(ang) * rr;
          var by = h * 0.5 + Math.sin(ang) * (rr * 0.68);
          c.fillStyle = bx < splitX ? "#0E1012" : (i % 3 === 0 ? "#B8295E" : "#D99B26");
          c.beginPath();
          c.arc(bx, by, bx < splitX ? 2.6 : 4.2, 0, Math.PI * 2);
          c.fill();
        }

        c.strokeStyle = "#2E6E86";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(splitX, 0);
        c.lineTo(splitX, h);
        c.stroke();
      }
    }

    /* Initial draw */
    for (var j = 0; j < states.length; j += 1) {
      drawPortal(states[j], 0.4);
    }

    function stepPortals() {
      t += 0.022;
      var anyPlaying = false;
      for (var s = 0; s < states.length; s += 1) {
        if (states[s].playing) {
          anyPlaying = true;
          drawPortal(states[s], t);
        }
      }
      if (anyPlaying || !prefersReducedMotion) {
        window.requestAnimationFrame(stepPortals);
      }
    }

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(stepPortals);
    }
  }

  initLineReveal();
  initHeroPointCloud();
  initPortalPreviews();
})();
