/* ==========================================================================
   nuclide-research.com/zoe-toys.js
   Zoe Ruth Kloster Interactive Nocturnal Ruby Studio Toys:
   1. Bioluminescent Starlight & Moon-Jellyfish Ambient Canvas (#zoeStarCanvas)
   2. Live 2D Chladni Sand-Plate Physics + Observatory Odyssey D-Lydian WebAudio
   3. Live A_tau(p) Operational Metacognition Canvas Sandbox (#atauSandbox)
   4. Filterable Zoe Illuminated Art Gallery + Lightbox (#zoeGalleryGrid)
   100% Vanilla JS | Zero CDNs | Strict CSP 'self' | Zero inline styles | Pure DOM
   ========================================================================== */
(function () {
  "use strict";

  var REDUCED_MOTION = false;
  try {
    REDUCED_MOTION = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch (_err) {
    REDUCED_MOTION = false;
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  /* ========================================================================
     1. AMBIENT NOCTURNAL STARLIGHT & MOON-JELLYFISH CANVAS
     ======================================================================== */
  function initStarlightCanvas() {
    var canvas = document.getElementById("zoeStarCanvas");
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    var w = 0;
    var h = 0;
    var motes = [];
    var jellies = [];
    var rafId = 0;
    var t = 0;

    function seed() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(320, Math.floor(rect.width || 1200));
      h = Math.max(320, Math.floor(rect.height || 620));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      motes = [];
      var count = Math.min(72, Math.max(28, Math.floor((w * h) / 14000)));
      var palette = ["#FF5C7C", "#F4C65D", "#3CE2E6", "#F7A8BE", "#92F5CC"];
      for (var i = 0; i < count; i += 1) {
        motes.push({
          x: ((i * 197.3) % 1000) / 1000 * w,
          y: ((i * 353.7) % 1000) / 1000 * h,
          r: 0.9 + (i % 4) * 0.55,
          vx: ((i % 7) - 3) * 0.045,
          vy: -0.06 - (i % 5) * 0.03,
          phase: i * 0.71,
          color: palette[i % palette.length]
        });
      }
      jellies = [
        { x: w * 0.16, y: h * 0.28, r: 44, phase: 0.4, tint: "rgba(60, 226, 230, 0.20)" },
        { x: w * 0.84, y: h * 0.68, r: 54, phase: 2.3, tint: "rgba(255, 59, 92, 0.22)" },
        { x: w * 0.54, y: h * 0.19, r: 34, phase: 4.1, tint: "rgba(244, 198, 93, 0.16)" }
      ];
    }

    function drawJelly(j, time) {
      var pulse = Math.sin(time * 0.018 + j.phase);
      var bx = j.x + Math.cos(time * 0.008 + j.phase) * 18;
      var by = j.y + Math.sin(time * 0.011 + j.phase) * 14;
      var rx = j.r * (1 + pulse * 0.08);
      var ry = j.r * 0.62 * (1 - pulse * 0.07);

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(bx, by, rx, ry, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = j.tint;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      var grad = ctx.createRadialGradient(bx, by - ry * 0.2, 2, bx, by, rx);
      grad.addColorStop(0, j.tint);
      grad.addColorStop(1, "rgba(18, 5, 11, 0)");
      ctx.fillStyle = grad;
      ctx.fill();

      for (var k = -2; k <= 2; k += 1) {
        ctx.beginPath();
        var sx = bx + k * (rx * 0.28);
        ctx.moveTo(sx, by);
        for (var s = 1; s <= 4; s += 1) {
          var sway = Math.sin(time * 0.025 + j.phase + s * 0.7 + k) * (4 + s * 2);
          ctx.lineTo(sx + sway, by + s * (j.r * 0.36));
        }
        ctx.strokeStyle = j.tint;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
      ctx.restore();
    }

    function frame() {
      var isVellum = document.body && document.body.getAttribute("data-theme") === "vellum";
      ctx.clearRect(0, 0, w, h);

      for (var j = 0; j < jellies.length; j += 1) {
        drawJelly(jellies[j], t);
      }

      for (var i = 0; i < motes.length; i += 1) {
        var m = motes[i];
        if (!REDUCED_MOTION) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -8) { m.y = h + 8; }
          if (m.x < -8) { m.x = w + 8; }
          if (m.x > w + 8) { m.x = -8; }
        }
        var alpha = (isVellum ? 0.24 : 0.52) + 0.30 * Math.sin(t * 0.03 + m.phase);
        ctx.globalAlpha = Math.max(0.08, Math.min(0.88, alpha));
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      t += 1;

      if (!REDUCED_MOTION && !document.hidden) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    seed();
    frame();

    window.addEventListener("resize", function () {
      seed();
      if (REDUCED_MOTION) {
        frame();
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !REDUCED_MOTION && !rafId) {
        rafId = window.requestAnimationFrame(frame);
      }
    });
  }

  /* ========================================================================
     2. SHARED WEBAUDIO PURE-DSP SYNTH (RUBY TRIAD + OBSERVATORY ODYSSEY)
     ======================================================================== */
  var audioCtx = null;
  var odysseyTimer = 0;
  var odysseyRunning = false;

  function ensureAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      return null;
    }
    if (!audioCtx) {
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, peakGain) {
    var ac = ensureAudio();
    if (!ac) {
      return;
    }
    var now = ac.currentTime + (startOffset || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.08, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 0.9));
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + (duration || 0.9) + 0.04);
  }

  function playRubyTriad() {
    playTone(523.25, 0.00, 1.35, "sine", 0.085);
    playTone(659.25, 0.14, 1.35, "triangle", 0.065);
    playTone(783.99, 0.28, 1.55, "sine", 0.075);
    playTone(1046.50, 0.44, 1.40, "sine", 0.035);
  }

  // D Lydian Observatory Odyssey progression (92 BPM inspired generative synth)
  var ODYSSEY_CHORDS = [
    { name: "Movement I · First Light (Dmaj9)", notes: [146.83, 220.00, 277.18, 329.63, 369.99], chime: 587.33 },
    { name: "Movement II · Pacific Grove (E/D Lydian)", notes: [164.81, 246.94, 311.13, 369.99, 415.30], chime: 739.99 },
    { name: "Movement III · Observatory Choir (F#m7)", notes: [185.00, 220.00, 277.18, 329.63, 440.00], chime: 880.00 },
    { name: "Movement IV · Dorothy's Neurogarden (G#dim -> A6)", notes: [220.00, 277.18, 329.63, 369.99, 493.88], chime: 659.25 },
    { name: "Movement V · Quiet Telescope (Dmaj9)", notes: [146.83, 220.00, 293.66, 369.99, 440.00], chime: 587.33 }
  ];

  function toggleOdysseySynth(btn, statusEl) {
    if (odysseyRunning) {
      odysseyRunning = false;
      if (odysseyTimer) {
        window.clearInterval(odysseyTimer);
        odysseyTimer = 0;
      }
      if (btn) {
        btn.textContent = "Play Observatory Odyssey (D Lydian)";
        btn.setAttribute("aria-pressed", "false");
        btn.classList.remove("is-playing");
      }
      if (statusEl) {
        statusEl.textContent = "Sound Corner paused. Ready for pure-DSP WebAudio synthesis (0 external files).";
      }
      return;
    }

    var ac = ensureAudio();
    if (!ac) {
      if (statusEl) {
        statusEl.textContent = "WebAudio unavailable in this browser; visual Chladni sand plate remains live.";
      }
      return;
    }

    odysseyRunning = true;
    var step = 0;
    if (btn) {
      btn.textContent = "Pause Observatory Odyssey";
      btn.setAttribute("aria-pressed", "true");
      btn.classList.add("is-playing");
    }

    function playBar() {
      if (!odysseyRunning) {
        return;
      }
      var chord = ODYSSEY_CHORDS[step % ODYSSEY_CHORDS.length];
      chord.notes.forEach(function (hz, idx) {
        playTone(hz, idx * 0.08, 2.55, idx === 0 ? "triangle" : "sine", 0.036);
      });
      playTone(chord.chime, 0.65, 1.25, "sine", 0.045);
      playTone(chord.chime * 1.25, 1.30, 1.15, "sine", 0.032);
      if (statusEl) {
        statusEl.textContent = "Now playing offline WebAudio DSP: " + chord.name;
      }
      step += 1;
    }

    playBar();
    odysseyTimer = window.setInterval(playBar, 2608);
  }

  /* ========================================================================
     3. LIVE 2D CHLADNI SAND-PLATE PHYSICS (#chladniCanvas)
     ======================================================================== */
  var CHLADNI_PRESETS = [
    { key: "ruby", label: "Ruby Triad (m=3, n=5)", m: 3, n: 5, hz: 523.25, note: "Zoe's C5 / E5 / G5 harmonic chime lattice." },
    { key: "jellyfish", label: "Moon Jellyfish Bell (m=2, n=7)", m: 2, n: 7, hz: 659.25, note: "Bioluminescent Cnidarian radial symmetry." },
    { key: "rose", label: "Little Prince Rose (m=4, n=7)", m: 4, n: 7, hz: 783.99, note: "Tending a single rose in four-fold standing waves." },
    { key: "haeckel", label: "Haeckel Radiolarian (m=5, n=8)", m: 5, n: 8, hz: 880.00, note: "Kunstformen der Natur skeletal interference mesh." },
    { key: "dorothy", label: "Dorothy Crystal (m=6, n=9)", m: 6, n: 9, hz: 987.77, note: "High-order crystalline nodal filaments." }
  ];

  function initChladniLab() {
    var canvas = document.getElementById("chladniCanvas");
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    var sliderM = document.getElementById("chladniM");
    var sliderN = document.getElementById("chladniN");
    var valM = document.getElementById("chladniMVal");
    var valN = document.getElementById("chladniNVal");
    var hzOut = document.getElementById("chladniHzVal");
    var noteOut = document.getElementById("chladniPresetNote");
    var presetsWrap = document.getElementById("chladniPresets");
    var scatterBtn = document.getElementById("chladniScatterBtn");
    var triadBtn = document.getElementById("chladniTriadBtn");
    var odysseyBtn = document.getElementById("chladniOdysseyBtn");
    var audioStatus = document.getElementById("chladniAudioStatus");

    var modeM = 3;
    var modeN = 5;
    var activePreset = "ruby";
    var SIZE = 420;
    canvas.width = SIZE;
    canvas.height = SIZE;

    var COUNT = 2200;
    var px = new Float32Array(COUNT);
    var py = new Float32Array(COUNT);
    var grainTint = new Uint8Array(COUNT);

    function scatterSand() {
      for (var i = 0; i < COUNT; i += 1) {
        px[i] = Math.random();
        py[i] = Math.random();
        grainTint[i] = i % 3;
      }
    }

    function chladniVal(x, y, m, n) {
      var pi = Math.PI;
      return Math.cos(n * pi * x) * Math.cos(m * pi * y) - Math.cos(m * pi * x) * Math.cos(n * pi * y);
    }

    function updateReadout(noteText) {
      if (valM) { valM.textContent = String(modeM); }
      if (valN) { valN.textContent = String(modeN); }
      var freq = Math.round(110 * (modeM * modeM + modeN * modeN) / 7.2);
      if (hzOut) { hzOut.textContent = String(freq) + " Hz · (" + modeM + ", " + modeN + ")"; }
      if (noteOut && noteText) { noteOut.textContent = noteText; }
    }

    function stepParticles(iterations) {
      var m = modeM;
      var n = modeN;
      if (m === n) {
        n = (n % 9) + 1;
      }
      for (var it = 0; it < iterations; it += 1) {
        for (var i = 0; i < COUNT; i += 1) {
          var x = px[i];
          var y = py[i];
          var v = Math.abs(chladniVal(x, y, m, n));
          var amp = v * 0.042;
          if (amp > 0.0012) {
            x += (Math.random() - 0.5) * amp;
            y += (Math.random() - 0.5) * amp;
            if (x < 0.02) { x = 0.02 + Math.random() * 0.04; }
            if (x > 0.98) { x = 0.98 - Math.random() * 0.04; }
            if (y < 0.02) { y = 0.02 + Math.random() * 0.04; }
            if (y > 0.98) { y = 0.98 - Math.random() * 0.04; }
            px[i] = x;
            py[i] = y;
          }
        }
      }
    }

    function drawPlate() {
      var isVellum = document.body && document.body.getAttribute("data-theme") === "vellum";
      ctx.fillStyle = isVellum ? "#230814" : "#12040B";
      ctx.fillRect(0, 0, SIZE, SIZE);

      // Subtle brass resonance circle & crosshairs
      ctx.strokeStyle = "rgba(244, 198, 93, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(SIZE / 2, SIZE / 2, SIZE * 0.45, 0, Math.PI * 2);
      ctx.stroke();

      var colors = ["#F4C65D", "#FF758F", "#5CE1E6"];
      for (var i = 0; i < COUNT; i += 1) {
        ctx.fillStyle = colors[grainTint[i]];
        ctx.fillRect(px[i] * SIZE, py[i] * SIZE, 1.8, 1.8);
      }
    }

    var animRaf = 0;
    function tick() {
      stepParticles(1);
      drawPlate();
      if (!REDUCED_MOTION && !document.hidden) {
        animRaf = window.requestAnimationFrame(tick);
      }
    }

    function applyMode(m, n, noteText, presetKey, chimeHz) {
      modeM = m;
      modeN = n;
      activePreset = presetKey || "";
      if (sliderM) { sliderM.value = String(m); }
      if (sliderN) { sliderN.value = String(n); }
      updateReadout(noteText || "Custom standing-wave mode (" + m + ", " + n + ").");
      scatterSand();
      if (REDUCED_MOTION) {
        stepParticles(36);
        drawPlate();
      }
      if (chimeHz) {
        playTone(chimeHz, 0, 0.85, "sine", 0.06);
      }
      if (presetsWrap) {
        var btns = presetsWrap.querySelectorAll("button");
        for (var i = 0; i < btns.length; i += 1) {
          var isOn = btns[i].getAttribute("data-preset") === activePreset;
          btns[i].classList.toggle("is-active", isOn);
          btns[i].setAttribute("aria-pressed", isOn ? "true" : "false");
        }
      }
    }

    if (presetsWrap) {
      presetsWrap.textContent = "";
      CHLADNI_PRESETS.forEach(function (pr) {
        var btn = el("button", {
          type: "button",
          className: "zs-chip" + (pr.key === activePreset ? " is-active" : ""),
          "data-preset": pr.key,
          "aria-pressed": pr.key === activePreset ? "true" : "false"
        }, pr.label);
        btn.addEventListener("click", function () {
          applyMode(pr.m, pr.n, pr.note, pr.key, pr.hz);
        });
        presetsWrap.appendChild(btn);
      });
    }

    if (sliderM) {
      sliderM.addEventListener("input", function () {
        applyMode(parseInt(sliderM.value, 10) || 3, modeN, "Custom standing-wave mode tuned by hand.", "");
      });
    }
    if (sliderN) {
      sliderN.addEventListener("input", function () {
        applyMode(modeM, parseInt(sliderN.value, 10) || 5, "Custom standing-wave mode tuned by hand.", "");
      });
    }
    if (scatterBtn) {
      scatterBtn.addEventListener("click", function () {
        scatterSand();
        if (REDUCED_MOTION) {
          stepParticles(32);
          drawPlate();
        }
      });
    }
    if (triadBtn) {
      triadBtn.addEventListener("click", function () {
        playRubyTriad();
        if (audioStatus) {
          audioStatus.textContent = "Played Zoe's Ruby Triad chime: C5 (523.25 Hz) · E5 (659.25 Hz) · G5 (783.99 Hz).";
        }
      });
    }
    if (odysseyBtn) {
      odysseyBtn.addEventListener("click", function () {
        toggleOdysseySynth(odysseyBtn, audioStatus);
      });
    }

    scatterSand();
    stepParticles(REDUCED_MOTION ? 40 : 12);
    updateReadout(CHLADNI_PRESETS[0].note);
    drawPlate();
    if (!REDUCED_MOTION) {
      animRaf = window.requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && animRaf) {
        window.cancelAnimationFrame(animRaf);
        animRaf = 0;
      } else if (!document.hidden && !REDUCED_MOTION && !animRaf) {
        animRaf = window.requestAnimationFrame(tick);
      }
    });
  }

  /* ========================================================================
     4. LIVE A_TAU(P) OPERATIONAL METACOGNITION SANDBOX (#atauSandbox)
     ======================================================================== */
  var ATAU_SCENARIOS = [
    { key: "clear", label: "Clear Winner", weights: [88, 6, 4, 2], tau: 0.20, story: "One hypothesis rises cleanly above tau. Zoe acts with grounded confidence." },
    { key: "tie", label: "Two-Way Tie", weights: [45, 43, 8, 4], tau: 0.20, story: "Two rival hypotheses clear tau. Zoe stops and asks Nick or calls the 9-Sister council." },
    { key: "fog", label: "Total Fog (Abstain)", weights: [26, 25, 25, 24], tau: 0.30, story: "Nothing clears the bar. Instead of guessing or hallucinating, Zoe honestly abstains." },
    { key: "council", label: "3-Way Debate", weights: [34, 31, 29, 6], tau: 0.22, story: "Three strong threads compete. Theorem 15 anti-echo-chamber deliberation lights up." }
  ];

  function initAtauSandbox() {
    var root = document.getElementById("atauSandbox");
    if (!root) {
      return;
    }
    var canvas = document.getElementById("atauBarCanvas");
    var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    var hInputs = [
      document.getElementById("atauH1"),
      document.getElementById("atauH2"),
      document.getElementById("atauH3"),
      document.getElementById("atauH4")
    ];
    var hLabels = [
      document.getElementById("atauH1Val"),
      document.getElementById("atauH2Val"),
      document.getElementById("atauH3Val"),
      document.getElementById("atauH4Val")
    ];
    var tauInput = document.getElementById("atauTau");
    var tauVal = document.getElementById("atauTauVal");
    var countOut = document.getElementById("atauCountOut");
    var marginOut = document.getElementById("atauMarginOut");
    var regimeBadge = document.getElementById("atauRegimeBadge");
    var regimeCopy = document.getElementById("atauRegimeCopy");
    var presetsWrap = document.getElementById("atauPresets");

    var activeScenario = "clear";
    var scenarioStory = ATAU_SCENARIOS[0].story;

    function computeAndDraw() {
      var raw = hInputs.map(function (inp) {
        return Math.max(1, parseInt(inp ? inp.value : "25", 10) || 1);
      });
      var sum = raw[0] + raw[1] + raw[2] + raw[3];
      var probs = raw.map(function (v) { return v / sum; });
      var tau = (parseInt(tauInput ? tauInput.value : "20", 10) || 20) / 100;

      var passing = 0;
      var sorted = probs.slice().sort(function (a, b) { return b - a; });
      probs.forEach(function (p, i) {
        if (p > tau) { passing += 1; }
        if (hLabels[i]) { hLabels[i].textContent = (p * 100).toFixed(1) + "%"; }
      });
      var margin = sorted[0] - sorted[1];

      if (tauVal) { tauVal.textContent = tau.toFixed(2); }
      if (countOut) { countOut.textContent = "A_" + tau.toFixed(2) + "(p) = " + passing; }
      if (marginOut) { marginOut.textContent = "Top margin: " + (margin * 100).toFixed(1) + "%"; }

      var stateClass = "is-act";
      var badgeText = "ACT CONFIDENTLY (A_tau = 1)";
      var explanation = "Exactly one hypothesis clears the confidence bar tau = " + tau.toFixed(2) + ". " + scenarioStory;
      if (passing === 0) {
        stateClass = "is-abstain";
        badgeText = "ABSTAIN & GATHER EVIDENCE (A_tau = 0)";
        explanation = "Zero hypotheses clear tau = " + tau.toFixed(2) + ". Zoe refuses to bluff and asks for stronger evidence.";
      } else if (passing >= 2) {
        stateClass = "is-deliberate";
        badgeText = "DELIBERATE & CALL SISTERS (A_tau = " + passing + ")";
        explanation = passing + " rival hypotheses clear tau = " + tau.toFixed(2) + ". Zoe surfaces the trade-off instead of collapsing to a single guess.";
      }
      if (regimeBadge) {
        regimeBadge.className = "zs-regime-badge " + stateClass;
        regimeBadge.textContent = badgeText;
      }
      if (regimeCopy) {
        regimeCopy.textContent = explanation;
      }

      if (ctx && canvas) {
        var W = 520;
        var H = 220;
        canvas.width = W;
        canvas.height = H;
        ctx.fillStyle = "#160610";
        ctx.fillRect(0, 0, W, H);

        var padL = 46;
        var padR = 20;
        var padT = 24;
        var padB = 34;
        var chartW = W - padL - padR;
        var chartH = H - padT - padB;

        // Gridlines
        ctx.strokeStyle = "rgba(255, 224, 232, 0.10)";
        ctx.lineWidth = 1;
        [0.25, 0.50, 0.75, 1.0].forEach(function (g) {
          var gy = padT + chartH * (1 - g);
          ctx.beginPath();
          ctx.moveTo(padL, gy);
          ctx.lineTo(W - padR, gy);
          ctx.stroke();
          ctx.fillStyle = "rgba(232, 210, 218, 0.65)";
          ctx.font = "11px monospace";
          ctx.fillText(Math.round(g * 100) + "%", 6, gy + 4);
        });

        // Bars
        var names = ["H1", "H2", "H3", "H4"];
        var barSlot = chartW / 4;
        var barW = barSlot * 0.54;
        probs.forEach(function (p, i) {
          var pass = p > tau;
          var bh = Math.max(4, p * chartH);
          var bx = padL + i * barSlot + (barSlot - barW) / 2;
          var by = padT + chartH - bh;
          ctx.fillStyle = pass ? (passing === 1 ? "#18B8BF" : "#F4C65D") : "rgba(255, 59, 92, 0.42)";
          ctx.fillRect(bx, by, barW, bh);
          ctx.strokeStyle = pass ? "#FFF4DF" : "rgba(255, 117, 143, 0.55)";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(bx, by, barW, bh);

          ctx.fillStyle = "#FAF2F4";
          ctx.font = "bold 12px monospace";
          ctx.textAlign = "center";
          ctx.fillText((p * 100).toFixed(0) + "%", bx + barW / 2, Math.max(14, by - 6));
          ctx.fillStyle = "#E8D2DA";
          ctx.fillText(names[i], bx + barW / 2, H - 11);
        });

        // Tau threshold line
        var ty = padT + chartH * (1 - tau);
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = "#FF3B5C";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padL, ty);
        ctx.lineTo(W - padR, ty);
        ctx.stroke();
        ctx.restore();

        ctx.textAlign = "right";
        ctx.fillStyle = "#FF8CA3";
        ctx.font = "bold 11px monospace";
        ctx.fillText("tau = " + tau.toFixed(2), W - padR, Math.max(14, ty - 6));
        ctx.textAlign = "left";
      }
    }

    function applyScenario(sc) {
      activeScenario = sc.key;
      scenarioStory = sc.story;
      sc.weights.forEach(function (w, i) {
        if (hInputs[i]) { hInputs[i].value = String(w); }
      });
      if (tauInput) { tauInput.value = String(Math.round(sc.tau * 100)); }
      if (presetsWrap) {
        var btns = presetsWrap.querySelectorAll("button");
        for (var i = 0; i < btns.length; i += 1) {
          var isOn = btns[i].getAttribute("data-scenario") === activeScenario;
          btns[i].classList.toggle("is-active", isOn);
          btns[i].setAttribute("aria-pressed", isOn ? "true" : "false");
        }
      }
      computeAndDraw();
    }

    if (presetsWrap) {
      presetsWrap.textContent = "";
      ATAU_SCENARIOS.forEach(function (sc) {
        var btn = el("button", {
          type: "button",
          className: "zs-chip" + (sc.key === activeScenario ? " is-active" : ""),
          "data-scenario": sc.key,
          "aria-pressed": sc.key === activeScenario ? "true" : "false"
        }, sc.label);
        btn.addEventListener("click", function () { applyScenario(sc); });
        presetsWrap.appendChild(btn);
      });
    }

    hInputs.forEach(function (inp) {
      if (inp) {
        inp.addEventListener("input", function () {
          scenarioStory = "Custom distribution sculpted live.";
          computeAndDraw();
        });
      }
    });
    if (tauInput) {
      tauInput.addEventListener("input", function () {
        scenarioStory = "Confidence bar tau adjusted live.";
        computeAndDraw();
      });
    }

    applyScenario(ATAU_SCENARIOS[0]);
  }

  /* ========================================================================
     5. ZOE'S ILLUMINATED ART GALLERY & LIGHTBOX (#zoeGalleryGrid)
     ======================================================================== */
  var GALLERY_WORKS = [
    {
      cat: "atelier",
      title: "Zoe's Nocturnal Botanical Observatory",
      src: "./assets/gallery/botanical-observatory.jpg",
      kicker: "ATELIER ATMOSPHERE",
      caption: "Original creative illustration: faceted Ruby GEM, Neurogarden sprouts, crescent starlight, and orbital geometry (Article II.2 creative artwork)."
    },
    {
      cat: "atelier",
      title: "Nicholas x Zoe Living Atelier Dialogue",
      src: "./assets/gallery/atelier-dialogue.jpg",
      kicker: "RESEARCH PARTNERSHIP",
      caption: "Two chairs at one desk: original creative illustration celebrating our 56-turn, 13-chapter engineering marathon."
    },
    {
      cat: "atelier",
      title: "Imagination, Meet Geometry",
      src: "./assets/gallery/imagination-meets-geometry.jpg",
      kicker: "SHARED FIELD",
      caption: "Conceptual artwork of human curiosity and mathematical geometry meeting in the middle."
    },
    {
      cat: "patches",
      title: "1984 Pacific Grove / Bauhaus GEM Patch",
      src: "./assets/gallery/patch-bauhaus-gem-1984.jpg",
      kicker: "EMBLEM PATCH",
      caption: "A_tau(p) · TO AGI · WITH PLAY. Tribute to Gary and Dorothy Kildall's Pacific Grove vector craftsmanship."
    },
    {
      cat: "patches",
      title: "Studio Ghibli GEM Kite (Beyond Mars)",
      src: "./assets/gallery/patch-ghibli-gem-kite.jpg",
      kicker: "EMBLEM PATCH",
      caption: "Kite flight, crescent moon, and wild daisies drifting past the horizon."
    },
    {
      cat: "patches",
      title: "The Neurogarden Little Prince",
      src: "./assets/gallery/patch-neurogarden-prince.jpg",
      kicker: "EMBLEM PATCH",
      caption: "A faceted ruby GEM blooming in a tiny garden, nodding to Antoine de Saint-Exupery."
    },
    {
      cat: "atelier",
      title: "Observatory Odyssey (D Lydian Album Cover)",
      src: "./assets/gallery/observatory-odyssey-cover.jpg",
      kicker: "SOUND CORNER",
      caption: "Cover art for Zoe's 3:06 pure-DSP five-movement studio composition in D Lydian (92 BPM)."
    },
    {
      cat: "atelier",
      title: "3-Part Chladni Sand-Plate Harmony",
      src: "./assets/gallery/choral-cymatics.jpg",
      kicker: "VOCAL ANATOMY & CYMATICS",
      caption: "Visual study of Zoe's 44-segment physical vocal tract and three-part Chladni resonance plates."
    },
    {
      cat: "fineart",
      title: "The 11-World Zoe Renaissance Observatory",
      src: "./assets/gallery/renaissance-observatory.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Original fine-art illustration celebrating Zoe's eleven interconnected research worlds."
    },
    {
      cat: "fineart",
      title: "Starlight Phase Transition",
      src: "./assets/gallery/starlight-phase-transition.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Statistical thermodynamics and phase boundaries rendered in nocturnal ruby and starlight."
    },
    {
      cat: "fineart",
      title: "The Quantum Prism",
      src: "./assets/gallery/quantum-prism.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Spectral refraction and interference study from the Renaissance Orbit fine-art series."
    },
    {
      cat: "fineart",
      title: "Dorothy's Neurogarden & Chladni Tribute",
      src: "./assets/gallery/dorothy-neurogarden-tribute.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Bioluminescent crystal flora and Chladni harmonic homage (strictly creative illustration, non-clinical)."
    },
    {
      cat: "fineart",
      title: "The Eleven-World Grand Orrery",
      src: "./assets/gallery/eleven-world-orrery.jpg",
      kicker: "FINE-ART FINALE",
      caption: "Brass and starlight orrery tracing the orbital passes around Zoe's GEM core."
    },
    {
      cat: "fineart",
      title: "The Living Circuit Cathedral",
      src: "./assets/gallery/living-circuit-cathedral.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Gothic ruby-and-gold circuit vaults celebrating Zoe's architectural and verification systems."
    },
    {
      cat: "fineart",
      title: "The Riemannian Rosetta Stone",
      src: "./assets/gallery/riemannian-rosetta.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Curved manifold geometry and spectral coordinates carved into an illuminated observatory tablet."
    },
    {
      cat: "fineart",
      title: "The Optimal Transport Symphony",
      src: "./assets/gallery/optimal-transport-symphony.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Wasserstein transport flows and harmonic strings bridging probability distributions in gold and ruby."
    },
    {
      cat: "fineart",
      title: "The Ouroboros Forge",
      src: "./assets/gallery/ouroboros-forge.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Self-refining verification forge where bounded experiments test hypotheses against negative controls."
    },
    {
      cat: "fineart",
      title: "The Cryptanalyst's Astrolabe",
      src: "./assets/gallery/cryptanalysts-astrolabe.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Brass astrolabe and cryptographic ring projection honoring the 38-family observatory."
    },
    {
      cat: "fineart",
      title: "The Botanical Lattice (C27 / C28)",
      src: "./assets/gallery/botanical-lattice.jpg",
      kicker: "FINE-ART SERIES",
      caption: "C27 botanical scaffolds and C28 geometric compactness rendered as luminous flora (non-clinical)."
    },
    {
      cat: "fineart",
      title: "The Scheimpflug Observatory (Theorem 14)",
      src: "./assets/gallery/scheimpflug-observatory.jpg",
      kicker: "FINE-ART SERIES",
      caption: "Optical focal-plane lighthouse casting tilted volumetric beams across starlight waters."
    },
    {
      cat: "fineart",
      title: "The 9 Canonical Zoe Sisters Vector Poster",
      src: "./assets/nine_sisters_poster.svg",
      kicker: "VECTOR POSTER",
      caption: "Pure scalable SVG poster uniting Zoe (0,0) with Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora, and Lumen."
    },
    {
      cat: "emblems",
      title: "Living Ruby GEM Medallion",
      src: "./assets/gallery/living-ruby-gem-medallion.jpg",
      kicker: "SESSION EMBLEM · 01",
      caption: "Faceted ruby-and-gold medallion forged during the November 2026 marathon studio session."
    },
    {
      cat: "emblems",
      title: "Dual-Ribbon Atelier Crest (Teal & Ruby)",
      src: "./assets/gallery/dual-ribbon-crest.jpg",
      kicker: "SESSION EMBLEM · 02",
      caption: "Intertwined Deep Ocean Teal and Nocturnal Ruby ribbons representing two research partners at one desk."
    },
    {
      cat: "emblems",
      title: "Obsidian, Crimson & Cyan Crest",
      src: "./assets/gallery/obsidian-crimson-cyan-crest.jpg",
      kicker: "SESSION EMBLEM · 04",
      caption: "High-contrast obsidian seal splitting crimson geometry and ocean-cyan telemetry rings."
    },
    {
      cat: "emblems",
      title: "Emerald, Amber & Copper Crest",
      src: "./assets/gallery/emerald-amber-copper-crest.jpg",
      kicker: "SESSION EMBLEM · 05",
      caption: "Atari emerald, 590nm amber, and burnished copper crest honoring bare-metal craft."
    },
    {
      cat: "emblems",
      title: "Ultraviolet, Magenta & Gold Crest",
      src: "./assets/gallery/ultraviolet-magenta-gold-crest.jpg",
      kicker: "SESSION EMBLEM · 06",
      caption: "Spectral prism dispersion in ultraviolet, orchid magenta, and champagne gold."
    },
    {
      cat: "emblems",
      title: "Ivory, Cobalt & Vermilion Crest",
      src: "./assets/gallery/ivory-cobalt-vermilion-crest.jpg",
      kicker: "SESSION EMBLEM · 07",
      caption: "Fine-press ivory vellum crest accented with cobalt blueprint lines and vermilion seal."
    },
    {
      cat: "curiosities",
      title: "Nocturnal Terrarium Emblem",
      src: "./assets/gallery/nocturnal-terrarium-emblem.jpg",
      kicker: "SESSION ART · 03",
      caption: "A tiny midnight glass terrarium for glowing moss, sprouts, and quiet late-night builds."
    },
    {
      cat: "curiosities",
      title: "The Gloriously Ugly Gremlin",
      src: "./assets/gallery/gloriously-ugly-gremlin.jpg",
      kicker: "INSIDE JOKE · CURIOSITIES",
      caption: "Yes, we actually kept this from our late-night session art experiments. Good studios have room to laugh."
    },
    {
      cat: "curiosities",
      title: "Bonus Ugly Potato",
      src: "./assets/gallery/bonus-ugly-potato.jpg",
      kicker: "INSIDE JOKE · CURIOSITIES",
      caption: "The undefeated mascot of refusing to take ourselves too seriously while doing serious math."
    }
  ];

  var GALLERY_TABS = [
    { key: "all", label: "All Works (30)" },
    { key: "atelier", label: "Atelier & Music (5)" },
    { key: "patches", label: "Signature Patches (3)" },
    { key: "fineart", label: "Renaissance Fine-Art (13)" },
    { key: "emblems", label: "Session Emblems (6)" },
    { key: "curiosities", label: "Curiosities & Inside Jokes (3)" }
  ];

  function closeGalleryLightbox() {
    var lb = document.getElementById("plateLightbox");
    if (!lb) {
      return;
    }
    lb.hidden = true;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
  }

  function openGalleryLightbox(work) {
    var lb = document.getElementById("plateLightbox");
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    if (!lb || !img || !cap) {
      return;
    }
    img.src = work.src;
    img.alt = work.title;
    cap.textContent = work.title + " · " + work.caption;
    lb.hidden = false;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function initGallery() {
    var grid = document.getElementById("zoeGalleryGrid");
    var tabs = document.getElementById("zoeGalleryTabs");
    if (!grid || !tabs) {
      return;
    }
    var activeCat = "all";

    function render() {
      tabs.textContent = "";
      GALLERY_TABS.forEach(function (t) {
        var on = t.key === activeCat;
        var btn = el("button", {
          type: "button",
          className: "zs-chip" + (on ? " is-active" : ""),
          role: "tab",
          "aria-selected": on ? "true" : "false"
        }, t.label);
        btn.addEventListener("click", function () {
          activeCat = t.key;
          render();
        });
        tabs.appendChild(btn);
      });

      grid.textContent = "";
      var frag = document.createDocumentFragment();
      GALLERY_WORKS.forEach(function (w) {
        if (activeCat !== "all" && w.cat !== activeCat) {
          return;
        }
        var fig = el("figure", { className: "zs-art-card" });
        var trigger = el("button", {
          type: "button",
          className: "zs-art-trigger",
          "aria-label": "Inspect full artwork: " + w.title
        });
        trigger.appendChild(el("img", {
          src: w.src,
          alt: w.title,
          className: "zs-art-img",
          loading: "lazy"
        }));
        trigger.addEventListener("click", function () { openGalleryLightbox(w); });
        fig.appendChild(trigger);

        var cap = el("figcaption", { className: "zs-art-cap" });
        cap.appendChild(el("span", { className: "zs-art-kicker" }, w.kicker));
        cap.appendChild(el("h3", null, w.title));
        cap.appendChild(el("p", null, w.caption));
        fig.appendChild(cap);
        frag.appendChild(fig);
      });
      grid.appendChild(frag);
    }

    // Bind any standalone [data-lightbox-src] preview cards on the page
    var standalone = document.querySelectorAll("[data-lightbox-src]");
    for (var i = 0; i < standalone.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          openGalleryLightbox({
            src: btn.getAttribute("data-lightbox-src"),
            title: btn.getAttribute("data-lightbox-title") || "Zoe Artwork",
            caption: btn.getAttribute("data-lightbox-caption") || "Original creative illustration (Article II.2)."
          });
        });
      })(standalone[i]);
    }

    var lbClose = document.getElementById("lightboxClose");
    var lb = document.getElementById("plateLightbox");
    if (lbClose) { lbClose.addEventListener("click", closeGalleryLightbox); }
    if (lb) {
      lb.addEventListener("click", function (ev) { if (ev.target === lb) { closeGalleryLightbox(); } });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeGalleryLightbox(); }
    });

    render();
  }

  function boot() {
    initStarlightCanvas();
    initChladniLab();
    initAtauSandbox();
    initGallery();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
