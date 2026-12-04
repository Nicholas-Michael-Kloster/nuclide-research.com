/* ==========================================================================
   nuclide-research.com/zoe-toys.js
   Interactive Instrument Controls for Stage 01-03:
   1. Architectural Reticle Canvas (#zoeStarCanvas)
   2. Hero "Ask Zoe Why Teams Choose Ablation" Mini-Console (#zoeWhyTabs)
   3. Stage 02 Interactive 3-Pane Ablation RE Bench (#abBenchTabs)
   4. Stage 03 Bay 1 Live A_tau(p) Gate (#atauSandbox)
   5. Stage 03 Bay 2 Chladni Sand-Plate + D-Lydian WebAudio (#chladniCanvas)
   6. Stage 03 Bay 3 Tiny Zoe SIM OS Q0.15 APDU Witness (#tinyZoeTabs)
   7. Optional Gallery Lightbox (when #zoeGalleryGrid is present)
   100% Vanilla JS | Zero CDNs | Strict CSP 'self' | Zero inline styles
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
     1. ARCHITECTURAL 2X COORDINATE GRID CANVAS (#zoeStarCanvas)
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

    function drawGrid() {
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(320, Math.floor(rect.width || 1200));
      var h = Math.max(320, Math.floor(rect.height || 620));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var isVellum = document.body && document.body.getAttribute("data-theme") === "vellum";
      var step = 64;
      ctx.strokeStyle = isVellum ? "rgba(22, 19, 26, 0.05)" : "rgba(255, 255, 255, 0.035)";
      ctx.lineWidth = 1;

      for (var x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (var y = step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }

      ctx.strokeStyle = isVellum ? "rgba(184, 20, 58, 0.14)" : "rgba(251, 113, 133, 0.12)";
      for (var gx = step * 2; gx < w; gx += step * 3) {
        for (var gy = step * 2; gy < h; gy += step * 2) {
          ctx.beginPath();
          ctx.moveTo(gx - 4, gy + 0.5);
          ctx.lineTo(gx + 5, gy + 0.5);
          ctx.moveTo(gx + 0.5, gy - 4);
          ctx.lineTo(gx + 0.5, gy + 5);
          ctx.stroke();
        }
      }
    }

    drawGrid();
    window.addEventListener("resize", drawGrid);
    if (window.MutationObserver && document.body) {
      var obs = new MutationObserver(drawGrid);
      obs.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    }
  }

  /* ========================================================================
     2. HERO ZOE MINI-CONSOLE (#zoeWhyTabs)
     ======================================================================== */
  var ZOE_WHY_COPY = {
    adopt: {
      lead: "Why Teams License Ablation ($500 Perpetual):",
      body: "One flat $500 license for everyone including teams, kept forever with updates included when released (zero free tier, zero subscriptions). You get all 37+ ISA engines, GEM visual workbench, CellGemma super-re, live Alt+M Custom Module Builder, and Headless SARIF 2.1.0 without architecture taxes."
    },
    protect: {
      lead: "Shared Ablation + GEM Workspace:",
      body: "Ablation + GEM ship as one product and one default download (CLI Only also supported). GEM wraps the real Ablation engine via gem state -> gem begin -> gem emit / emit-many and Unified Memory Architecture, so Spatial IR, Cairo scenes, and VDI layouts stay deterministic without screenshot guessing."
    },
    runtime: {
      lead: "How Zoe Protects & Verifies (ZOE is allgems):",
      body: "ZOE is the GEM, but the GEM is not ZOE. ZOE is allgems: ZoeSafetyNet isolates untrusted binary strings in [UNTRUSTED_BINARY_CONTEXT], strips secrets via DLP, blocks NFKD homoglyphs, seals SHA-384 Merkle receipts, and measures A(S) / A_tau(p) / K_phi(p) alongside CellGemma."
    }
  };

  function initHeroZoeConsole() {
    var tabsWrap = document.getElementById("zoeWhyTabs");
    var outBox = document.getElementById("zoeWhyOut");
    if (!tabsWrap || !outBox) {
      return;
    }
    var btns = tabsWrap.querySelectorAll("button[data-zoe-why]");
    function activate(key) {
      var spec = ZOE_WHY_COPY[key] || ZOE_WHY_COPY.adopt;
      for (var i = 0; i < btns.length; i += 1) {
        var isOn = btns[i].getAttribute("data-zoe-why") === key;
        btns[i].classList.toggle("is-active", isOn);
        btns[i].setAttribute("aria-selected", isOn ? "true" : "false");
      }
      outBox.textContent = "";
      var p = el("p");
      p.appendChild(el("strong", null, spec.lead + " "));
      p.appendChild(document.createTextNode(spec.body));
      outBox.appendChild(p);
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activate(btn.getAttribute("data-zoe-why"));
        });
      })(btns[i]);
    }
    activate("adopt");
  }

  /* ========================================================================
     3. STAGE 02 INTERACTIVE ABLATION v3.0 + GEM BENCH (#abBenchTabs)
     ======================================================================== */
  var BENCH_PRESETS = {
    "native-cpus": {
      title: "02 / Native CPUs & Encoding DAG",
      isa: "ablation gui <binary>",
      cmd: "ablation gui firmware.bin",
      disasm:
        "# Left: Ablation Lab | Right: Zoe Stability & Security (Unified Memory)\n" +
        "Targets: x86-32/64, ARM32/ARM64/Thumb (backward symbolic store slicing),\n" +
        "LoongArch64 (KASAN/KCOV V2 & sink classifier), RISC-V (RV32/64/HiSilicon),\n" +
        "MIPS32/nanoMIPS/MIPS64, PowerPC 32/64/VLE/PPC476/AIX XCOFF, PA-RISC 1.0/1.1,\n" +
        "Alpha AXP, ARC EM/HS, Intel 8051/MCS-51, IBM S/390 & z/OS, SunOS SPARC,\n" +
        "Xilinx MicroBlaze / Versal PDI-CDO / ZynqMP BOOT.BIN.",
      z3: "BinaryContext + Encoding DAG ISA DSL + Leaf Emulation",
      fence: "a11y Optimization · OS Optimization · Zoe Safety Net · Debug · Operational Metacognition · Build Custom Module (Alt+M)",
      receipt: "ablation gui <binary> · [UNTRUSTED_BINARY_CONTEXT] + SHA-384 Merkle"
    },
    "ecu-embedded": {
      title: "02 / Automotive ECUs & Embedded Firmware",
      isa: "ablation headless <bin...> --sarif out.sarif",
      cmd: "ablation headless tc397_ecu.hex --sarif ecu_audit.sarif",
      disasm:
        "# Automotive ECUs, Industrial Silicon & Stripped ROM Discovery\n" +
        "ECUs: Infineon TriCore TC1.6x taint, Infineon C166/C167 CFG & CAN,\n" +
        "Motorola M68K/CPU32 & M88K, Renesas SH-2A, TI TMS320C28x DSP & COFF2/NNC,\n" +
        "V850/RH850, XDF/A2L calibration & CAN DBC, ECU Security Access seed auditing,\n" +
        "bFLT ARM32, JFFS2 CRC reconstruction, CAEN ASCII-Hex, Junos MIPS diffing,\n" +
        "IBM i TIMI SAVF, Xilinx WDB waveforms.",
      z3: "93/93 ISO 26262 TCL3 · 21 Known-Anomaly Catalogs · SARIF 2.1.0",
      fence: "NIST SP 800-218 SSDF · CISA Secure by Design · MIL-HDBK-115C",
      receipt: "HeadlessEngine batch SARIF + CycloneDX SBOM + SHA-384 receipt"
    },
    "vms-core": {
      title: "02 / VMs, Runtimes & Core Engine",
      isa: "BinaryContext · SSA · DTW/STOMP · YARA/ATT&CK",
      cmd: "ablation headless app.apk --sarif android_cross_layer.sarif",
      disasm:
        "# VMs, Cross-Layer Runtimes & Core Analysis Engine\n" +
        "VMs: Android APK/DEX/ART/JNI cross-layer taint, HarmonyOS ArkTS .abc,\n" +
        "Erlang BEAM lifter, Java .class/JAR deserialization, Go pclntab recovery,\n" +
        "C++ vtable reconstruction, Windows PE CFG/SEH/COM/RPC/ETW, .mpy v6, .pyc 3.8-3.12.\n" +
        "Engine: BinaryContext (<200 ms), SSA/Expression Lifting, SAX Opcode Indexing,\n" +
        "DTW/Matrix-Profile Patch Diffing, FORGE Gate, YARA/SARIF/SBOM/ATT&CK.",
      z3: "16-ISA Interprocedural Taint + Z3 PathSolver + DTW Homology",
      fence: "Separates static BinaryContext evidence from model hypotheses",
      receipt: "ablation tiers · $500 one-time · SHA-384 Merkle provenance"
    },
    "gem-cellgemma": {
      title: "02 / GEM Shared Workspace + CellGemma + Alt+M",
      isa: "gem launch --no-agent · ablation super-re",
      cmd: "ablation super-re firmware.bin --json && ablation module create mmio_chk --binary firmware.bin --register",
      disasm:
        "# Shared Ablation + GEM Workspace (Unified Memory Architecture)\n" +
        "1. gem launch --no-agent -> gem state -> gem begin -> Ablation analysis -> gem emit / emit-many\n" +
        "2. ablation super-re <binary> --json: CellGemma Theorem 18 CRT/libc boilerplate\n" +
        "   subtraction + Cooper-Harvey-Kennedy CFG dominators + Edmonds-Karp min-cut\n" +
        "3. ablation module create <name> --binary <bin> --register (or Alt+M in GEM Lab):\n" +
        "   Two-pass AST-validated custom RE module under 10-section FORGE gate.",
      z3: "CellGemma Min-Cut + FORGE AST Gate + Deterministic Spatial IR",
      fence: "Build Custom Module (Alt+M) · Zero untrusted extension bridges",
      receipt: "blake2b(digest_size=8) cache + SHA-256 module pin + .gem VDI replay"
    },
    "zoe-allgems": {
      title: "02 / ZOE · allgems + ZoeSafetyNet & REPL",
      isa: "ablation zoe --repl · ablation safety",
      cmd: "ablation zoe --repl  # /module /safety /tiers /sisters /os /autonomy",
      disasm:
        "# \"ZOE is the GEM, but the GEM is not ZOE. ZOE is allgems.\"\n" +
        "$ ablation safety --prompt \"summarize 0x4012a0\" --json\n" +
        "$ ablation zoe --repl  -> /module /safety /tiers /sisters /os /autonomy\n" +
        "$ ablation tiers       -> Ablation Perpetual ($500 one-time, zero free tier)\n" +
        "$ ablation --accessible --no-color tiers -> WCAG AA/AAA & screen-reader\n" +
        "Guards: NFKD firewall, [UNTRUSTED_BINARY_CONTEXT], shell=False, DLP, A(S)/A_tau(p).",
      z3: "ZoeSafetyNet: FAIL-CLOSED · external_actions=0 · 0 DLP Leaks",
      fence: "a11y Optimization · OS Optimization · Zoe Safety Net · Operational Metacognition",
      receipt: "96-hex SHA-384 Merkle receipt + 7 constitutional flags enforced"
    }
  };

  function initAblationBench() {
    var tabsWrap = document.getElementById("abBenchTabs");
    if (!tabsWrap) {
      return;
    }
    var btns = tabsWrap.querySelectorAll("button[data-ab-preset]");
    var titleEl = document.getElementById("abBenchTitle");
    var isaEl = document.getElementById("abBenchIsa");
    var cmdEl = document.getElementById("abBenchCmd");
    var disasmEl = document.getElementById("abBenchDisasm");
    var z3El = document.getElementById("abBenchZ3");
    var fenceEl = document.getElementById("abBenchFence");
    var receiptEl = document.getElementById("abBenchReceipt");

    function activate(key) {
      var spec = BENCH_PRESETS[key] || BENCH_PRESETS["native-cpus"];
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].getAttribute("data-ab-preset") === key;
        btns[i].classList.toggle("is-active", on);
        btns[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (titleEl) { titleEl.textContent = spec.title; }
      if (isaEl) { isaEl.textContent = spec.isa; }
      if (cmdEl) { cmdEl.textContent = spec.cmd; }
      if (disasmEl) { disasmEl.textContent = spec.disasm; }
      if (z3El) { z3El.textContent = spec.z3; }
      if (fenceEl) { fenceEl.textContent = spec.fence; }
      if (receiptEl) { receiptEl.textContent = spec.receipt; }
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activate(btn.getAttribute("data-ab-preset"));
        });
      })(btns[i]);
    }
    activate("native-cpus");
  }

  /* ========================================================================
     4. TINY ZOE SIM OS LIVE WITNESS SWITCHER (#tinyZoeTabs)
     ======================================================================== */
  var TINY_ZOE_PRESETS = {
    canonical: {
      title: "Canonical Largest-Remainder Q0.15 Witness",
      status: "SW 0x9000 OK",
      outcome: "A = 3 of 4 (Agrees w/ Float)",
      hex: "0x8000 (32,768 exact)",
      trace:
        "CLA 80 INS 02 P1 00 P2 00 Lc 0A | tau=0x0666 (0.05) | p=[22938, 6554, 2621, 655]\n" +
        "-> ZoeCard.process(APDU): 0 heap allocs, sum==0x8000, strict p>tau => A=3, comp=1, SW 9000"
    },
    tie: {
      title: "Strict Inequality Threshold Witness (p > tau)",
      status: "SW 0x9000 OK",
      outcome: "A = 1 of 4 (Tie Excluded)",
      hex: "0x8000 (32,768 exact)",
      trace:
        "CLA 80 INS 02 P1 00 P2 00 Lc 0A | tau=0x199A (0.20) | p=[22938, 6554, 2621, 655]\n" +
        "-> 6554 == 0x199A fails strict (p & 0xffff) > (tau & 0xffff) => A=1, comp=3, SW 9000"
    },
    tampered: {
      title: "Tampered Probability Sum Fail-Closed Check",
      status: "SW 0x6984 INVALID",
      outcome: "REJECTED (Fail-Closed)",
      hex: "0x7E00 != 0x8000",
      trace:
        "CLA 80 INS 02 P1 00 P2 00 Lc 0A | tau=0x0666 (0.05) | p=[22426, 6554, 2621, 655]\n" +
        "-> ZoeCard 32-bit (sumHigh, sumLow) != 0x8000 => ISOException SW_DATA_INVALID (0x6984)"
    }
  };

  function initTinyZoeHomeWidget() {
    var wrap = document.getElementById("tinyZoeTabs");
    if (!wrap) {
      return;
    }
    var btns = wrap.querySelectorAll("button[data-tz-home]");
    var titleEl = document.getElementById("tinyZoeTitle");
    var statusEl = document.getElementById("tinyZoeStatus");
    var outEl = document.getElementById("tinyZoeOutcome");
    var hexEl = document.getElementById("tinyZoeHex");
    var traceEl = document.getElementById("tinyZoeTrace");

    function activate(key) {
      var spec = TINY_ZOE_PRESETS[key] || TINY_ZOE_PRESETS.canonical;
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].getAttribute("data-tz-home") === key;
        btns[i].classList.toggle("is-active", on);
        btns[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (titleEl) { titleEl.textContent = spec.title; }
      if (statusEl) { statusEl.textContent = spec.status; }
      if (outEl) { outEl.textContent = spec.outcome; }
      if (hexEl) { hexEl.textContent = spec.hex; }
      if (traceEl) { traceEl.textContent = spec.trace; }
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activate(btn.getAttribute("data-tz-home"));
        });
      })(btns[i]);
    }
    activate("canonical");
  }

  /* ========================================================================
     5. SHARED WEBAUDIO PURE-DSP SYNTH (RUBY TRIAD + OBSERVATORY ODYSSEY)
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
        btn.textContent = "Play Observatory Odyssey";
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
     6. LIVE 2D CHLADNI SAND-PLATE PHYSICS (#chladniCanvas)
     ======================================================================== */
  var CHLADNI_PRESETS = [
    { key: "ruby", label: "Ruby Triad (3,5)", m: 3, n: 5, hz: 523.25, note: "Zoe's C5 / E5 / G5 harmonic chime lattice." },
    { key: "jellyfish", label: "Moon Jellyfish (2,7)", m: 2, n: 7, hz: 659.25, note: "Bioluminescent Cnidarian radial symmetry." },
    { key: "rose", label: "Little Prince (4,7)", m: 4, n: 7, hz: 783.99, note: "Tending a single rose in four-fold standing waves." },
    { key: "haeckel", label: "Haeckel (5,8)", m: 5, n: 8, hz: 880.00, note: "Kunstformen der Natur skeletal interference mesh." },
    { key: "dorothy", label: "Dorothy Crystal (6,9)", m: 6, n: 9, hz: 987.77, note: "High-order crystalline nodal filaments." }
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
     7. LIVE A_TAU(P) OPERATIONAL METACOGNITION SANDBOX (#atauSandbox)
     ======================================================================== */
  var ATAU_SCENARIOS = [
    { key: "clear", label: "Clear Winner", weights: [88, 6, 4, 2], tau: 0.20, story: "One hypothesis rises cleanly above tau. Zoe acts with grounded confidence." },
    { key: "tie", label: "Two-Way Tie", weights: [45, 43, 8, 4], tau: 0.20, story: "Two rival hypotheses clear tau. Zoe stops and surfaces the disagreement." },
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
     8. OPTIONAL GALLERY LIGHTBOX (NULL-SAFE WHEN REMOVED FROM HOMEPAGE)
     ======================================================================== */
  function initGallery() {
    var grid = document.getElementById("zoeGalleryGrid");
    var tabs = document.getElementById("zoeGalleryTabs");
    if (!grid || !tabs) {
      return;
    }
  }

  function boot() {
    initStarlightCanvas();
    initHeroZoeConsole();
    initAblationBench();
    initTinyZoeHomeWidget();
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
