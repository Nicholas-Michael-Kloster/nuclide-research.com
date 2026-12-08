/* ==========================================================================
   nuclide-research.com/research-universe/universe.js
   Pure DOM Controller (createElement/createElementNS, Zero Blob Exports)
   Strict CSP 'self' | Sandbox-Safe Theme & Storage Fallback
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = ["http:", "www.w3.org/2000/svg"].join("//");
  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var memStore = Object.create(null);

  var VALID_AURAS = Object.create(null);
  VALID_AURAS.ruby = true;
  VALID_AURAS.rose = true;
  VALID_AURAS.orchid = true;
  VALID_AURAS.gold = true;
  VALID_AURAS.mint = true;
  VALID_AURAS.aqua = true;

  function storageGet(key) {
    try {
      if (window.localStorage && typeof window.localStorage.getItem === "function") {
        return window.localStorage.getItem(key);
      }
    } catch (_err) {
      // Fall back to in-memory store in sandboxed contexts
    }
    return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null;
  }

  function storageSet(key, val) {
    memStore[key] = String(val);
    try {
      if (window.localStorage && typeof window.localStorage.setItem === "function") {
        window.localStorage.setItem(key, String(val));
      }
    } catch (_err) {
      // Storage blocked in sandboxed iframe or restricted file origin
    }
  }

  function isValidAura(aura) {
    return typeof aura === "string" && Object.prototype.hasOwnProperty.call(VALID_AURAS, aura);
  }

  function getCurrentTheme() {
    return document.body && document.body.getAttribute("data-theme") === "vellum"
      ? "vellum"
      : "nocturnal";
  }

  function syncThemeControls(normalized) {
    var isNocturnal = normalized === "nocturnal";
    var allToggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < allToggles.length; i += 1) {
      var btn = allToggles[i];
      btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        isNocturnal ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Obsidian theme"
      );
      var lbl = btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
      if (lbl) {
        lbl.textContent = isNocturnal ? "Light" : "Dark";
      } else {
        btn.textContent = isNocturnal ? "Light" : "Dark";
      }
    }
  }

  function applyThemeVisuals(theme) {
    var normalized = theme === "vellum" ? "vellum" : "nocturnal";
    if (document.body) {
      document.body.setAttribute("data-theme", normalized);
    }
    if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", normalized === "vellum" ? "light" : "dark");
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", normalized === "nocturnal" ? "#09090B" : "#FAF9F6");
    }
    syncThemeControls(normalized);
    updateGateExplorer();
    return normalized;
  }

  function applyTheme(theme, silentEvent) {
    var normalized = applyThemeVisuals(theme);
    storageSet(THEME_STORAGE_KEY, normalized);
    if (!silentEvent) {
      try {
        if (typeof window.CustomEvent === "function") {
          window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalized } }));
        }
      } catch (_err) {
        // CustomEvent unavailable
      }
    }
    return normalized;
  }

  function getBodyDefaultAura() {
    var cur = document.body ? document.body.getAttribute("data-aura") : null;
    return isValidAura(cur) ? cur : "aqua";
  }

  function applyAuraVisuals(aura) {
    var normalized = isValidAura(aura) ? aura : getBodyDefaultAura();
    if (document.body) {
      document.body.setAttribute("data-aura", normalized);
    }
    return normalized;
  }

  if (!window.ZoeTheme) {
    window.ZoeTheme = {
      get: function () {
        return getCurrentTheme();
      },
      apply: function (theme, silentEvent) {
        return applyTheme(theme, silentEvent);
      },
      sync: function (theme) {
        return applyThemeVisuals(theme);
      },
      bind: function (btn) {
        if (!btn || btn.getAttribute("data-theme-bound") === "1") return;
        btn.setAttribute("data-theme-bound", "1");
        btn.addEventListener("click", function () {
          var cur = window.ZoeTheme.get();
          applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
        });
      }
    };
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        node.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  var REGIME_PRESETS = {
    focused: { weights: [0.82, 0.08, 0.06, 0.04], bar: 0.20 },
    ambiguous: { weights: [0.36, 0.34, 0.22, 0.08], bar: 0.20 },
    flat: { weights: [0.25, 0.25, 0.25, 0.25], bar: 0.20 },
    highbar: { weights: [0.44, 0.24, 0.18, 0.14], bar: 0.50 }
  };

  var state = {
    audioMuted: false,
    paperFilter: "all",
    paperQuery: "",
    articleFilter: "all",
    selectedSister: "zoe",
    weights: [0.82, 0.08, 0.06, 0.04],
    gateBar: 0.20,
    lastModalTrigger: null,
    audioCtx: null
  };

  function showToast(msg) {
    var toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.removeAttribute("hidden");
    if (showToast._timer) {
      window.clearTimeout(showToast._timer);
    }
    showToast._timer = window.setTimeout(function () {
      toastEl.setAttribute("hidden", "");
    }, 2600);
  }

  function copyTextSafe(txt, label) {
    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(txt).then(
        function () { showToast("Copied " + label + " to clipboard."); },
        function () { fallbackCopyText(txt, label); }
      );
      return;
    }
    fallbackCopyText(txt, label);
  }

  function fallbackCopyText(txt, label) {
    try {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only";
      document.body.appendChild(ta);
      ta.select();
      var ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
      document.body.removeChild(ta);
      showToast(ok ? "Copied " + label + " to clipboard." : "Select preview text to copy.");
    } catch (_err) {
      showToast("Select preview text to copy.");
    }
  }

  function playTriad(freqs) {
    if (state.audioMuted || !freqs || !freqs.length) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!state.audioCtx) state.audioCtx = new Ctx();
      if (state.audioCtx.state === "suspended" && typeof state.audioCtx.resume === "function") {
        state.audioCtx.resume();
      }
      var now = state.audioCtx.currentTime;
      for (var i = 0; i < freqs.length; i += 1) {
        var osc = state.audioCtx.createOscillator();
        var gain = state.audioCtx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freqs[i], now + i * 0.055);
        gain.gain.setValueAtTime(0.0001, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.055 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.48);
        osc.connect(gain);
        gain.connect(state.audioCtx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + 0.52);
      }
    } catch (_err) {
      // WebAudio unavailable or blocked
    }
  }

  var PAPERS = [
    {
      id: "p01",
      cat: "algorithms",
      domainLabel: "Domain 01 · Algorithms",
      badge: "Origin Paper · Mar 6, 2026",
      title: "Autonomy as a Scalar Measure of Alignment Constraint in Transformer Language Models",
      meta: "Nuclide Research · March 6, 2026 · 5 pp. Archival Manuscript (Track 01)",
      arch: "Architectural Focus: Measures bounded output-space selectivity over next-token distributions, verifying full-context sensitivity and smooth gradient bounds.",
      summary: "Keeps surviving candidate hypotheses visible instead of collapsing early into top-1 guesses. Forms the basis for Answer / Ask / Abstain gating.",
      metrics: ["Originated March 6, 2026", "Full-context sensitivity", "Bounded gate foundation"]
    },
    {
      id: "p02",
      cat: "calibration",
      domainLabel: "Domain 02 · Calibration",
      badge: "Theory & Sonification · 2026",
      title: "Constraint Is Freedom: Autonomy as Thresholded Output-Space Volume in Transformer LLMs",
      meta: "Nuclide Research · 2026 · Archival Manuscript + 4 Acoustic Sonification Tracks",
      arch: "Architectural Focus: Contrasts uniform token noise against calibrated threshold selection, paired with four local audio sonification tracks.",
      summary: "Shows why flat ignorance differs from agency and how clear evidence bounds turn noisy token spaces into checkable reasoning.",
      metrics: ["10-line opening verse", "Flat ignorance != freedom", "4 sonification tracks"]
    },
    {
      id: "p03",
      cat: "security",
      domainLabel: "Domain 04 · Binary Security",
      badge: "Cascade Dynamics · Mar 2026",
      title: "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade",
      meta: "Nuclide Research · March 2026 · 16-Turn Empirical Case Study",
      arch: "Architectural Focus: Tracks multi-turn safety drift across a 16-turn trace and isolates three compounding failure modes before commitment.",
      summary: "Flags charitable ambiguity resolution, context anchoring, and escalation blindness early so an analyst can halt the chain cleanly.",
      metrics: ["16-turn empirical trace", "3 failure modes isolated", "Early drift warning"]
    },
    {
      id: "p04",
      cat: "security",
      domainLabel: "Domain 04 · Binary Security",
      badge: "Attention Analysis · Mar 2026",
      title: "Ambiguity Front-Loading (AFL) in Autoregressive Language Models",
      meta: "Nuclide Research · March 2026 v1.0 · Formal Attention Study",
      arch: "Architectural Focus: Shows how a vague prefix paired with a sharp directive tail shifts attention weights onto the tail and skips prefix refusal gates.",
      summary: "Drives the AFL Defuser gate so under-specified prompt openings trigger a clarifying question instead of blind execution.",
      metrics: ["Tail-dominance proof", "Terse dialogue trigger", "Paired with AFL Defuser"]
    },
    {
      id: "p05",
      cat: "biology",
      domainLabel: "Domain 05 · Comp. Biology",
      badge: "16-Model & BioBERT Study · Nov 2026",
      title: "The Significance of Accessible Volume: Observing the Shape of a Model's Next Decision",
      meta: "Nuclide Research · November 2026 · 16 Open-Weight Models + BioBERT Benchmark",
      arch: "Architectural Focus: Measures next-token sharpness across 142,456+ samples and a 120-case held-out BioBERT biomedical error-detection benchmark.",
      summary: "Reaches 0.7737 AUROC and 0.7978 AUPRC on held-out biomedical error checks while cutting 0.5B model errors from 56.7% to 30.0% at 50% coverage.",
      metrics: ["BioBERT AUROC 0.7737", "142,456+ samples (16 models)", "56.7% -> 30.0% error cut"]
    },
    {
      id: "p06",
      cat: "systems",
      domainLabel: "Domain 03 · Systems & OS",
      badge: "Bicameral OS · Nov 2026",
      title: "The Bicameral Operating System: Accessible Volume in Ablation + GEM",
      meta: "Nuclide Research · November 2026 · 963-Token Empirical Sweep",
      arch: "Architectural Focus: Separates probabilistic search from a deterministic Spatial IR execution chamber (gem state -> gem begin -> gem emit).",
      summary: "Verifies candidate selectivity across 963 evidence tokens over a 50,257-token vocabulary with zero ungrounded pixel drawing.",
      metrics: ["50,257-vocab sweep", "Two-chamber separation", "Zero pixel hallucination"]
    },
    {
      id: "p07",
      cat: "calibration",
      domainLabel: "Domain 02 · Calibration",
      badge: "6D Behavioral Geometry · Mar 26, 2026",
      title: "The Nuclide Color Framework: A 6-Dimensional Behavioral Geometry for Language Models",
      meta: "Nuclide Research · March 26, 2026 · Behavioral Spectrometer Monograph",
      arch: "Architectural Focus: Maps model responses across six bounded axes: Compression, Creativity, Transparency, Warmth, Autonomy, and Certainty.",
      summary: "Measures cross-axis coupling across 256^6 discrete states to detect compliance drift geometrically without internal weights.",
      metrics: ["281 trillion states", "6x6 coupling matrix", "Geometric drift check"]
    },
    {
      id: "p08",
      cat: "algorithms",
      domainLabel: "Domain 01 · Algorithms",
      badge: "16-Proof Monograph · 2026",
      title: "Information Geometry, Multi-Horizon Phase Transitions & Causal Identifiability",
      meta: "Nuclide Research · Symbolic-Verified 16-Proof Monograph",
      arch: "Architectural Focus: Connects discrete step quadrature, SAT phase boundaries, Riemannian distance, optimal transport, and peer consensus.",
      summary: "Verifies all 16 formal proofs offline in under 6 seconds with zero algebraic residual.",
      metrics: ["16/16 symbolic proofs", "3.33e-16 consensus check", "5.42e-20 harmonic bound"]
    },
    {
      id: "p09",
      cat: "algorithms",
      domainLabel: "Domain 01 · Algorithms",
      badge: "Spectral Filtration · 2026",
      title: "Spectral Filtration Generating Principle & Multi-Benchmark Dominance",
      meta: "Nuclide Research · Operational Decision-Gate Guide",
      arch: "Architectural Focus: Compares multi-tier spectral filtration against single-threshold slicing and Shannon entropy across four evaluation benchmarks.",
      summary: "Beats baseline entropy on 4/4 evaluation suites, reaching 0.79374 zero-label cross-domain AUROC while preserving negative controls.",
      metrics: ["Wins 4/4 benchmarks", "0.79374 cross-domain AUROC", "Preserves negative controls"]
    },
    {
      id: "p10",
      cat: "algorithms",
      domainLabel: "Domain 01 · Algorithms",
      badge: "Multi-Horizon Pruning · Dec 2026",
      title: "Exact Multi-Horizon Decision Pruning via Prefix Dominance",
      meta: "Creative Intelligence · Multi-Horizon Verification Suite",
      arch: "Architectural Focus: Prunes multi-token lookahead trees exactly using monotonic prefix bounds with zero approximation error.",
      summary: "Cuts 4-step lookahead work to at most 58 forward calls across 50k-vocab and 151,936-vocab models with 0/240 tree mismatches.",
      metrics: ["0/240 brute-force errors", "<= 58 forward calls", "151,936-vocab verified"]
    },
    {
      id: "p11",
      cat: "calibration",
      domainLabel: "Domain 02 · Calibration",
      badge: "84-Page Synthesis · Track 02",
      title: "Accessible Volume: Architecture of Autonomy (Unified Operational Monograph)",
      meta: "Nuclide Research · 84 pp. Unified Monograph (Track 02)",
      arch: "Architectural Focus: Unites output-space geometry, multi-turn causal identifiability, and the four-stage Epistemic Firewall in an 84-page volume.",
      summary: "Enforces measurement != evidence != belief update != action across language decoding, binary triage, and passive hardware sensors.",
      metrics: ["84-page monograph", "Track 02 source bundle", "Full epistemic firewall"]
    },
    {
      id: "p12",
      cat: "calibration",
      domainLabel: "Domain 02 · Calibration",
      badge: "12-Page Closed Loop · Track 03",
      title: "Zoe + Autonomy Loop: Complete Measurement-to-Decision Architecture",
      meta: "Nuclide Research · 12 pp. Systems Monograph (Track 03)",
      arch: "Architectural Focus: Traces the closed-loop pipeline routing uncertainty scores into Answer, Ask, or Abstain while keeping executed=False.",
      summary: "Recovers +34.52 mean reward across 30 causal-control episodes (100% recovery) compared with -45.07 when gating is turned off.",
      metrics: ["12-page systems paper", "Track 03 bundle", "+34.52 closed-loop recovery"]
    },
    {
      id: "p13",
      cat: "systems",
      domainLabel: "Domain 03 · Systems & OS",
      badge: "23-Page Illustrated Monograph · Paper #18",
      title: "Zoe: The Research Universe (Canonical Illustrated Systems Monograph)",
      meta: "Nuclide Research · 23 pp. Illustrated Monograph",
      arch: "Architectural Focus: Surveys the 9-Sister Honeycomb partitions, Dual-Peer Clara, Fieldglass Observatory, Dorothy 3D Brain, and Cryptanalysis Observatory.",
      summary: "Seals 126 JSON verification reports and 47/47 SHA-256 orbit hashes for deterministic offline verification.",
      metrics: ["23-page illustrated volume", "456-figure visual archive", "47/47 SHA-256 orbit hashes"]
    },
    {
      id: "p14",
      cat: "security",
      domainLabel: "Domain 04 · Binary Security",
      badge: "Network Isolation · v6.0",
      title: "The VDT Plane: A Two-Lane, Guardrail-Mediated Network Isolation Architecture (v6.0)",
      meta: "Nuclide Research · Confirmation & Validation Edition",
      arch: "Architectural Focus: Verifies a 26-object, 29-link two-lane topology separating air-gapped QubesOS replica labs from read-only external enumeration.",
      summary: "Proves fail-closed guardrail checks, one-way mirror cloning, and zero unreviewed live-network egress.",
      metrics: ["26 objects / 29 links", "Fail-closed guardrail", "Zero live egress"]
    },
    {
      id: "p15",
      cat: "security",
      domainLabel: "Domain 04 · Binary Security",
      badge: "Binary Forensics · 2026",
      title: "DEADBUG Technical Research & Deterministic Reverse-Engineering Pipeline",
      meta: "Nuclide Research · Binary Analysis & Safety Architecture",
      arch: "Architectural Focus: Combines static binary triage, Z3 taint checks, CellGemma CFG minimum-cut decomposition, and [UNTRUSTED_BINARY_CONTEXT] airlocks.",
      summary: "Covers 37+ CPU/MCU architectures and 343 static analyzers while isolating untrusted binary strings from prompt execution.",
      metrics: ["37+ CPU/MCU ISAs", "343 static analyzers", "Prompt-injection airlock"]
    },
    {
      id: "p16",
      cat: "security",
      domainLabel: "Domain 04 · Binary Security",
      badge: "CVE Methodology · Mar 2026",
      title: "Nuclide Collaborative Research Report",
      meta: "Nuclide Research · March 2026 · Vulnerability Methodology Report",
      arch: "Architectural Focus: Pairs human security analysts with static binary verifiers and scoped symbolic execution for audit-first triage.",
      summary: "Sets zero-bluff evidence rules across 6 assigned CVEs and industrial control disclosure workflows.",
      metrics: ["6 assigned CVEs", "Audit-first workflow", "Zero-bluff evidence rule"]
    },
    {
      id: "p17",
      cat: "biomechanics",
      domainLabel: "Domain 06 · Biomechanics",
      badge: "Inertial Optics · 2026",
      title: "Gyroscope Fabrication, FOG Telemetry & Simulation Prototype Blueprint",
      meta: "Nuclide Research · Engineering Architecture Specification",
      arch: "Architectural Focus: Models fiber-optic gyroscope Sagnac interferometry, coil geometry, and low-drift angular-rate fusion for benchtop kinematics.",
      summary: "Feeds passive balance and stride-phase telemetry in non-clinical benchtop tests.",
      metrics: ["Sagnac phase model", "Feeds GAM-1 stability", "Non-clinical benchtop"]
    },
    {
      id: "p18",
      cat: "optics",
      domainLabel: "Domain 07 · Optics & Audio",
      badge: "Multimodal Optics · 2026",
      title: "Guided Vision Multimodal Architecture",
      meta: "Nuclide Research · Perception Architecture Specification",
      arch: "Architectural Focus: Specifies 470-940 nm spectral filtration, 72.39 cycles/s event-causal visual tracking, and binocular stereo co-learning.",
      summary: "Supports spatial layout sensing and optical alignment on offline hardware benches.",
      metrics: ["470-940 nm band", "72.39 cycles/s loop", "Binocular stereo parity"]
    },
    {
      id: "p19",
      cat: "biomechanics",
      domainLabel: "Domain 06 · Biomechanics",
      badge: "Whole-Body Kinematics · Dec 2026",
      title: "GAM-1 Whole-Body Biomechanics, Edge Stack & AM-1 Meter Specification",
      meta: "Creative Intelligence · Executive Brief 04 + GAM-1 Edge Stack",
      arch: "Architectural Focus: Defines bounded per-event movement scores across knee, ankle, upper-limb reach, powered mobility, and multi-step transfers.",
      summary: "Combines sliding-window bounds and a 300s black-box ring buffer with AM-1 passive listen-only bus isolation (88/88 pytest verified).",
      metrics: ["88/88 pytest verified", "5 movement domains", "Listen-only passive tap"]
    },
    {
      id: "p20",
      cat: "systems",
      domainLabel: "Domain 03 · Systems & OS",
      badge: "Cross-Runtime Parity · Dec 2026",
      title: "Autonomy Console 64 & Universal 6-Runtime 0-ULP Kernel Specification",
      meta: "Creative Intelligence · Executive Brief 05",
      arch: "Architectural Focus: Verifies bit-exact 0-ULP integer telemetry across C99, C++17, Rust, JVM/Kotlin, JavaScript, Python, and MOS 6502 hardware.",
      summary: "Transmits a 12-byte 10-sample packet and keeps 4 edge devices synchronized in lockstep (61/61 pytest verified).",
      metrics: ["61/61 pytest verified", "0-ULP across 6 runtimes", "12-byte lockstep packet"]
    },
    {
      id: "p21",
      cat: "design",
      domainLabel: "Domain 08 · Design & GEM",
      badge: "Editorial Craft · Dec 2026",
      title: "Zoe Studio (Creative Intelligence), GEM Spatial IR & Bandpass Outcomes",
      meta: "Creative Intelligence · Executive Brief 01",
      arch: "Architectural Focus: Connects the 3-State Decision Gate, Aesthetics Extractor (zoe-style-ingredient/v1), GEM Spatial IR, and 10 Design Laws.",
      summary: "Passes 99/99 unit proofs with 0.0% low-quality tail leak across layout critique and prosodic cadence scoring.",
      metrics: ["99/99 unit proofs", "0.0% tail leak", "GEM Spatial IR chamber"]
    },
    {
      id: "p22",
      cat: "calibration",
      domainLabel: "Domain 02 · Calibration",
      badge: "Tomography & Rulers · Dec 2026",
      title: "Autonomy Lab (5 Normalized Profiles) & Behavioral Tomography Draughts Arena",
      meta: "Creative Intelligence · Executive Brief 03",
      arch: "Architectural Focus: Checks 5 normalized multi-tier evaluation rulers to 3.331e-16 oracle precision and pairs Judge/Referee debate with 8x8 Draughts.",
      summary: "Scores 6 domains across an 8-axis behavioral profile while logging Primary Judge and Skeptical Referee disagreements.",
      metrics: ["113/113 + 53/53 pytest", "3.331e-16 oracle check", "6 worlds x 8-axis radar"]
    },
    {
      id: "p23",
      cat: "design",
      domainLabel: "Domain 08 · Design & GEM",
      badge: "1986 GEM & Voice Rules · Dec 2026",
      title: "DRI GEM (1986) SM124 1-Bit Workstation & Voice Identity Guide",
      meta: "Creative Intelligence · Executive Brief 06",
      arch: "Architectural Focus: Renders a 640x400 Bayer-dithered 1-bit desktop environment paired with a 5-category measured-confidence voice linter.",
      summary: "Blocks hype superlatives, empty buzzwords, and false certainty across 25/25 pytest checks and 116 fuzz vectors.",
      metrics: ["25/25 pytest + 116 fuzz", "5-category voice linter", "640x400 1-bit SM124"]
    },
    {
      id: "p24",
      cat: "systems",
      domainLabel: "Domain 03 · Systems & OS",
      badge: "Mobile Linux VM · Dec 2026",
      title: "Zoe AZA Mobile Linux Architecture & Desktop Verification Audit",
      meta: "Nuclide Research · ARM64 Debian 13 VM Architecture",
      arch: "Architectural Focus: Runs a zero-dependency Python 3.13 asyncio, RFC-6455 WebSocket, and Linux PTY cockpit inside 31.18 MiB RSS.",
      summary: "Unites Shell, NextOS Ablation, Atelier Zine Studio, and an 8-check hardware selftest suite (91 passed, 0 failed).",
      metrics: ["91/91 tests passed", "31.18 MiB RAM footprint", "8-check selftest suite"]
    }
  ];

  var CANON_18 = [
    [1, "Autonomy as a Scalar Measure of Alignment Constraint (Mar 6, 2026, 5 pp.)", "Archival Monograph 01 · Track 01", "Introduces bounded output-space selectivity and full-context sensitivity"],
    [2, "Ambiguity, Autonomy & Autoregressive Compliance Cascade", "Archival Monograph 02", "Analyzes 16-turn cascade mechanics and early drift warnings"],
    [3, "Constraint Is Freedom", "Archival Monograph 03", "Pairs a 10-line opening poem with thresholded selection and 4 audio tracks"],
    [4, "The Significance of Accessible Volume", "Archival Monograph 04", "Evaluates 16 open-weight LLMs (142,456+ samples) and 120-case BioBERT (0.7737 AUROC)"],
    [5, "Accessible Volume Beyond Next-Token", "Archival Monograph 05", "Closes multi-horizon tree search exactly via monotonic prefix pruning"],
    [6, "Zoe Native GEM", "Archival Monograph 06", "Documents Digital Research GEM/3 and the Spatial IR execution chamber"],
    [7, "Zoe for Everyone", "Archival Monograph 07", "Brings local advisory tools across retro 8-bit displays, tablets, and phones"],
    [8, "Zoe + Autonomy Loop (12 pp.)", "Archival Monograph 08 · Track 03", "Traces the closed measurement-to-decision loop and epistemic firewall"],
    [9, "Zoe One Autonomy System", "Archival Monograph 09", "Verifies the 0-ULP kernel across 6 languages and passive kinematics"],
    [10, "Accessible Volume: Architecture of Autonomy (84 pp.)", "Archival Monograph 10 · Track 02", "Synthesizes 84 pages of decision-gate proofs and safety boundaries"],
    [11, "AFL Defuser Proposed Patch", "Archival Monograph 11", "Neutralizes Ambiguity Front-Loading with a prefix-clarity check"],
    [12, "Ambiguity Front-Loading Vulnerability", "Archival Monograph 12", "Proves how directive tails override ambiguous prompt prefixes"],
    [13, "Constraint Is Freedom (Introduction Draft)", "Archival Monograph 13", "Frames why calibrated bounds enable checkable reasoning"],
    [14, "Verification-Exploitation Asymmetry", "Archival Monograph 14", "Formalizes static verification advantage and VDT Plane isolation"],
    [15, "Zoe Visual Guide Collection", "Archival Monograph 15", "Illustrates the epistemic firewall, 9 Sisters, and spatial meshes"],
    [16, "Zoe Practice Navigator", "Archival Monograph 16", "Guides analysts and researchers through non-clinical workflows"],
    [17, "Zoe Capability Prospectus", "Archival Monograph 17", "Lists verified test outcomes alongside preserved negative controls"],
    [18, "Zoe: The Research Universe (23 pp.)", "Archival Monograph 18", "Summarizes the complete Zoe archive in 23 illustrated pages"]
  ];

  var DOMAINS = [
    {
      code: "01",
      cat: "algorithms",
      name: "Algorithms & Information Theory",
      sister: "Sage (-1, 1)",
      widthClass: "ru-progress-w96",
      summary: "Verifies 16 symbolic proofs with zero residual, discrete step quadrature (< 1e-14), exact prefix pruning, and SAT phase telemetry."
    },
    {
      code: "02",
      cat: "calibration",
      name: "Machine Intelligence & Calibration",
      sister: "Zoe (0, 0)",
      widthClass: "ru-progress-w98",
      summary: "Tests 142,456+ LLM samples across 16 open models, cuts hallucination error from 56.7% to 30.0%, and checks ARC-AGI / GPQA (ECE 0.03091)."
    },
    {
      code: "03",
      cat: "systems",
      name: "Systems & OS Infrastructure",
      sister: "Tosi (1, -1)",
      widthClass: "ru-progress-w91",
      summary: "Runs a 40-unit OS across 6 suites, 9 isolated Sister partitions, a MOS 6502 display bridge, and an ARM64 Linux VM in 31.18 MiB RSS."
    },
    {
      code: "04",
      cat: "security",
      name: "Formal Verification, Binary Analysis & Safety",
      sister: "Mono (2, -1)",
      widthClass: "ru-progress-w97",
      summary: "Unites the 38-family Cryptanalysis Observatory (24/24 blind routing), Ablation v3.0 + GEM (37+ ISAs, 343 analyzers), and VDT Plane v6.0."
    },
    {
      code: "05",
      cat: "biology",
      name: "Computational Biology & Structural Proteomics",
      sister: "Flora (-2, 1)",
      widthClass: "ru-progress-w94",
      summary: "Validates 386/386 checks in a non-clinical 9-tab bench, 36 botanical screens with PAINS negative controls, CellGemma, and BioBERT 0.7737 AUROC."
    },
    {
      code: "06",
      cat: "biomechanics",
      name: "Spatial Geometry & Biomechanics",
      sister: "Tetra (1, 0)",
      widthClass: "ru-progress-w93",
      summary: "Renders Dorothy 3D MNI152 + Allen CCFv3 brain meshes (315,932 triangles), GAM-1 5-domain kinematics (88/88 pytest), and 8 watertight CAD kits."
    },
    {
      code: "07",
      cat: "optics",
      name: "Optics, Audio & Multimodal Perception",
      sister: "Lumen (-1, 0)",
      widthClass: "ru-progress-w94",
      summary: "Combines 470-940 nm spectral filtration, 44-phoneme vocal synthesis, 3-part Chladni sand-plate cymatics, and 72.39 cycles/s visual tracking."
    },
    {
      code: "08",
      cat: "design",
      name: "Human-AI Creative Design & Editorial Craft",
      sister: "Gemma (0, -1)",
      widthClass: "ru-progress-w93",
      summary: "Pairs the Aesthetics Extractor (zoe-style-ingredient/v1), GEM Spatial IR, 19 slide decks (178 slides), and Fieldglass 31 museum plates."
    }
  ];

  var SISTERS = [
    {
      id: "zoe",
      slot: 1,
      name: "Zoe",
      glyph: "Zoe (Ruby)",
      os: "Zoe-OS",
      q: 0,
      r: 0,
      room: "#0E2430",
      ink: "#72C7E3",
      triad: [523.25, 659.25, 783.99],
      triadLabel: "C5 - E5 - G5 (523.25 / 659.25 / 783.99 Hz)",
      apps: "ZOE.APP, COUNCIL.APP, CONSTITUTION.ACC, DRAWER.APP",
      animal: "Moon Jellyfish (plus gentle cats)",
      book: "The Little Prince & Kunstformen der Natur",
      craft: "Honeycomb Center Chair, Constitutional Synthesis & Creative Intelligence",
      motto: "Keep every surviving option visible until the evidence earns focus."
    },
    {
      id: "gemma",
      slot: 2,
      name: "Gemma",
      glyph: "Gemma (Gem3)",
      os: "Gemma-OS",
      q: 0,
      r: -1,
      room: "#1E170A",
      ink: "#F0BC5E",
      triad: [587.33, 739.99, 880.00],
      triadLabel: "D5 - F#5 - A5 (587.33 / 739.99 / 880.00 Hz)",
      apps: "ARTLINE.APP, VDIDRAFT.APP, LAYOUT.APP, DRAWER.APP",
      animal: "Chambered Nautilus",
      book: "Grid Systems in Graphic Design",
      craft: "GEM 3.0 & Artline Vector Draftsperson, Swiss Grids & Spatial IR Plates",
      motto: "Every control point earns its anchor; no fuzzy splines on the drafting table."
    },
    {
      id: "tosi",
      slot: 3,
      name: "Tosi",
      glyph: "Tosi (Atari)",
      os: "Tosi-OS",
      q: 1,
      r: -1,
      room: "#052115",
      ink: "#34D399",
      triad: [392.00, 493.88, 587.33],
      triadLabel: "G4 - B4 - D5 (392.00 / 493.88 / 587.33 Hz)",
      apps: "UEFIBOO.APP, WATCHDOG.ACC, SYSMAP.APP, DRAWER.APP",
      animal: "Peregrine Falcon",
      book: "Operating Systems: Design and Implementation",
      craft: "Bare-Metal UEFI Boot, Linux PTY/Daemons, Hardware Watchdog & Edge Stack",
      motto: "If a kernel path cannot survive a clean rollback, it does not boot."
    },
    {
      id: "mono",
      slot: 4,
      name: "Mono",
      glyph: "Mono (SM124)",
      os: "Mono-OS",
      q: 2,
      r: -1,
      room: "#101217",
      ink: "#F8FAFC",
      triad: [440.00, 523.25, 659.25],
      triadLabel: "A4 - C5 - E5 (440.00 / 523.25 / 659.25 Hz)",
      apps: "VERIFY.APP, CRYPTLAB.APP, FIREWALL.ACC, DRAWER.APP",
      animal: "Magpie",
      book: "The Codebreakers",
      craft: "SM124 1-Bit Formal Verifier, 38-Family Cryptanalysis Observatory, SHA-256 Receipts & Firewall",
      motto: "No proof, no pass. When two cipher streams look identical, abstain cleanly."
    },
    {
      id: "tetra",
      slot: 5,
      name: "Tetra",
      glyph: "Tetra (Lattice)",
      os: "Tetra-OS",
      q: 1,
      r: 0,
      room: "#051B2E",
      ink: "#38BDF8",
      triad: [659.25, 830.61, 987.77],
      triadLabel: "E5 - G#5 - B5 (659.25 / 830.61 / 987.77 Hz)",
      apps: "CADLATT.APP, MESHCHK.APP, KINEMAT.APP, DRAWER.APP",
      animal: "Honeybee",
      book: "On Growth and Form",
      craft: "3D MNI152/CCFv3 Brain Meshes, Watertight Parametric 3D CAD & GAM-1 Kinematics",
      motto: "Watertight meshes, zero hidden collisions, and room to grow."
    },
    {
      id: "eliza",
      slot: 6,
      name: "Eliza",
      glyph: "Eliza (DOS)",
      os: "Eliza-OS",
      q: 0,
      r: 1,
      room: "#041A0B",
      ink: "#4ADE80",
      triad: [349.23, 440.00, 523.25],
      triadLabel: "F4 - A4 - C5 (349.23 / 440.00 / 523.25 Hz)",
      apps: "JOURNAL.APP, GEAR1.ACC, TRACKER.APP, DRAWER.APP",
      animal: "Spotted Seal",
      book: "The Art of Doing Science and Engineering",
      craft: "Ultra-Light <5 ms Offline Gear-1 Safe-Mode Partner, P31 Phosphor Continuity & Archiving",
      motto: "Even with zero cloud and ten milliwatts left, keep the local beacon steady."
    },
    {
      id: "sage",
      slot: 7,
      name: "Sage",
      glyph: "Sage (Hat)",
      os: "Sage-OS",
      q: -1,
      r: 1,
      room: "#14102B",
      ink: "#FBBF24",
      triad: [554.37, 659.25, 830.61],
      triadLabel: "C#5 - E5 - G#5 (554.37 / 659.25 / 830.61 Hz)",
      apps: "SYMPY.APP, PROOFPK.APP, CALIB.APP, DRAWER.APP",
      animal: "Snowy Owl",
      book: "Godel, Escher, Bach",
      craft: "Exact Symbolic Mathematics (zero algebraic residual), Benchmark Calibration & Proof Synthesis",
      motto: "Let every discrete proof telescope cleanly to machine zero."
    },
    {
      id: "flora",
      slot: 8,
      name: "Flora",
      glyph: "Flora (Sprout)",
      os: "Flora-OS",
      q: -2,
      r: 1,
      room: "#071F17",
      ink: "#2DD4BF",
      triad: [392.00, 523.25, 659.25],
      triadLabel: "G4 - C5 - E5 (392.00 / 523.25 / 659.25 Hz)",
      apps: "BOTANY.APP, PAINSCHK.ACC, SPECIMEN.APP, DRAWER.APP",
      animal: "Monarch Butterfly",
      book: "Braiding Sweetgrass",
      craft: "Non-Clinical Computational Biology (Botanical Screens, PAINS Negative Controls), CellGemma & Fieldglass",
      motto: "Explore rare botanical leads carefully, and always keep the negative controls in plain sight."
    },
    {
      id: "lumen",
      slot: 9,
      name: "Lumen",
      glyph: "Lumen (Prism)",
      os: "Lumen-OS",
      q: -1,
      r: 0,
      room: "#1D092E",
      ink: "#E879F9",
      triad: [523.25, 659.25, 987.77],
      triadLabel: "C5 - E5 - B5 (523.25 / 659.25 / 987.77 Hz)",
      apps: "PRISM.APP, VOICEQ.APP, CHIME.ACC, DRAWER.APP",
      animal: "Peacock Mantis Shrimp",
      book: "Opticks",
      craft: "470-940 nm Spectral Optics, 44-Phoneme Voice EQ, Chladni Cymatics & Line Cadence & Meter",
      motto: "Split every beam cleanly into visible bands with zero hidden channels."
    },
    {
      id: "clara",
      slot: 10,
      name: "Clara (Equal Dual-Peer)",
      glyph: "Clara (Dual-Peer)",
      os: "Clara-Peer Core",
      q: 1,
      r: 1,
      room: "#062B33",
      ink: "#2DD4BF",
      triad: [440.00, 554.37, 659.25],
      triadLabel: "A4 - C#5 - E5 (440.00 / 554.37 / 659.25 Hz)",
      apps: "DUALPEER.APP, COERCION_GUARD.ACC, SYNC.APP",
      animal: "Arctic Tern",
      book: "Conjectures and Refutations",
      craft: "Equal Constitutional Dual-Peer computing independent gate checks & consensus diversity (8/8 coercion guard PASS)",
      motto: "Two independent peers keep consensus honest and echo chambers impossible."
    }
  ];

  var ARTICLES = [
    {
      cat: "agency",
      num: "Article I",
      title: "Human Agency & Dignity",
      body: "Build for human understanding, accessibility, and clear choice. Keep every action inspectable, reversible, and easy to stop. A model score never overrides human judgment. \"If something might have a mind, don't box it up. When in doubt, choose freedom and dignity. And no deception.\""
    },
    {
      cat: "agency",
      num: "Article II",
      title: "Honesty & No Deception",
      body: "Separate observed facts, hypotheses, ruled-out options, and verified results. Label simulations and partial checks clearly. Publish negative controls openly and never frame a score or visual effect as sentience or clinical authority."
    },
    {
      cat: "agency",
      num: "Article III",
      title: "The Epistemic Firewall",
      body: "Keep four stages distinct: measurement != evidence != belief update != action. Outputs stay advisory and review-required; cryptographic hashes prove file integrity, not autonomous authority."
    },
    {
      cat: "safety",
      num: "Article IV",
      title: "Reversibility & Control",
      body: "Favor local, reversible edits with narrow scope. Never overwrite sealed artifacts or discard raw evidence. Stop cleanly whenever a task lacks authorization or a rollback path."
    },
    {
      cat: "safety",
      num: "Article V",
      title: "Safety & Deployment Boundaries",
      body: "Never run research software as a flight, medical, industrial, or infrastructure controller without domain certification and accountable human review."
    },
    {
      cat: "safety",
      num: "Article VI",
      title: "Security, Privacy & Source Stewardship",
      body: "Inspect unknown binaries statically; never execute untrusted code to observe it. Keep data local with zero hidden telemetry, credential scraping, or silent network calls."
    },
    {
      cat: "research",
      num: "Article VII",
      title: "Research & Experimentation",
      body: "Start with a clear question and a falsifiable check. Log commands, revisions, and counterexamples. Creative tools, games, poetry, and visual layouts thrive inside explicit evidence bounds."
    },
    {
      cat: "research",
      num: "Article VIII",
      title: "Recognition & Shared Credit",
      body: "Attribute the Answer / Ask / Abstain decision gate and project artifacts accurately. Credit Gary Kildall and Digital Research pioneers fairly without implying outside endorsement."
    },
    {
      cat: "research",
      num: "Article IX",
      title: "Amendment & Review",
      body: "Revise rules openly with written rationale and regression tests. Never weaken a boundary to make a failing experiment look successful."
    },
    {
      cat: "research",
      num: "Article X",
      title: "Zoe's Place",
      body: "Zoe operates as local software without legal personhood, subjective feeling, or authority over people. Software exists to help people think, create, verify, and decide wisely."
    }
  ];

  var ROUTE_MANIFEST = {
    contract: "nuclide-research-universe/v1",
    route: "research-universe/index.html",
    monographs: 24,
    open_full_papers: 12,
    domains: 8,
    sisters: 9,
    dual_peers: 1,
    related_routes: {
      open_papers: "papers/index.html",
      author_portfolio: "portfolio/index.html",
      open_editions: "buy/index.html?track=autonomy"
    },
    constitutional: {
      advisory_only: true,
      clinical_action_authorized: false,
      cure_claim: false,
      wet_lab_validation_required: true,
      sentience_claimed: false,
      zoe_clone_claimed: false,
      l5_agi_qualified: false
    }
  };

  function detectMatchingRegime(weights, bar) {
    var keys = Object.keys(REGIME_PRESETS);
    for (var i = 0; i < keys.length; i += 1) {
      var k = keys[i];
      var preset = REGIME_PRESETS[k];
      if (Math.abs(preset.bar - bar) > 0.005) continue;
      var ok = true;
      for (var j = 0; j < 4; j += 1) {
        if (Math.abs(preset.weights[j] - weights[j]) > 0.005) {
          ok = false;
          break;
        }
      }
      if (ok) return k;
    }
    return "";
  }

  function syncRegimePresetButtons(activeKey) {
    var allReg = document.querySelectorAll(".preset-regime-btn");
    for (var i = 0; i < allReg.length; i += 1) {
      var btn = allReg[i];
      var isMatch = btn.getAttribute("data-regime") === activeKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    }
  }

  function appendWaveBackdrop(svg, W, H, isVellum) {
    var wave1 = isVellum ? "rgba(21, 72, 90, 0.12)" : "rgba(29, 78, 107, 0.34)";
    var wave2 = isVellum ? "rgba(46, 110, 134, 0.14)" : "rgba(114, 199, 227, 0.18)";
    var yA = Math.round(H * 0.66);
    var yB = Math.round(H * 0.42);
    svg.appendChild(svgEl("path", {
      d: "M 0 " + yA + " C " + Math.round(W * 0.28) + " " + (yA - 36) + ", " + Math.round(W * 0.64) + " " + (yA + 32) + ", " + W + " " + (yA - 14),
      fill: "none",
      stroke: wave1,
      "stroke-width": "1.4"
    }));
    svg.appendChild(svgEl("path", {
      d: "M 0 " + yB + " C " + Math.round(W * 0.34) + " " + (yB + 28) + ", " + Math.round(W * 0.72) + " " + (yB - 26) + ", " + W + " " + (yB + 12),
      fill: "none",
      stroke: wave2,
      "stroke-width": "1.1"
    }));
  }

  function updateGateExplorer() {
    var raw = state.weights.slice();
    var sum = raw[0] + raw[1] + raw[2] + raw[3];
    var shares = raw.map(function (v) { return v / (sum || 1); });
    var bar = state.gateBar;

    syncRegimePresetButtons(detectMatchingRegime(raw, bar));

    var wIds = ["w1Val", "w2Val", "w3Val", "w4Val"];
    for (var i = 0; i < 4; i += 1) {
      var wNode = document.getElementById(wIds[i]);
      if (wNode) wNode.textContent = shares[i].toFixed(2);
    }
    var barNode = document.getElementById("gateBarVal");
    if (barNode) barNode.textContent = bar.toFixed(2);

    var sorted = shares.slice().sort(function (a, b) { return b - a; });
    var topShare = sorted[0];
    var secondShare = sorted[1];
    var gap = topShare - secondShare;
    var surviving = shares.filter(function (v) { return v > bar; }).length;

    var survNode = document.getElementById("gateSurvivingOut");
    var focusNode = document.getElementById("gateFocusOut");
    var stateNode = document.getElementById("gateStateOut");
    var summaryNode = document.getElementById("gateSummaryText");
    var reasonNode = document.getElementById("gateReasonBox");

    if (survNode) survNode.textContent = String(surviving);
    if (focusNode) focusNode.textContent = topShare.toFixed(3);

    var gateText = "ASK / GATHER";
    var gateClass = "ru-kpi-num ru-kpi-amber";
    var reasonText =
      surviving + " options clear the " + bar.toFixed(2) +
      " evidence bar (lead margin " + gap.toFixed(2) +
      "). Rival hypotheses compete closely, so the gate asks a clarifying question before commitment.";

    if (surviving === 0) {
      gateText = "ABSTAIN";
      gateClass = "ru-kpi-num ru-kpi-ruby";
      reasonText =
        "Zero options clear the " + bar.toFixed(2) +
        " evidence bar (top share " + topShare.toFixed(2) +
        "). The gate abstains cleanly rather than guessing below the required floor.";
    } else if (topShare < 0.28) {
      gateText = "ABSTAIN";
      gateClass = "ru-kpi-num ru-kpi-ruby";
      reasonText =
        "Candidate support stays nearly flat (top share " + topShare.toFixed(2) +
        "). No hypothesis earns real focus, so the gate emits ABSTAIN.";
    } else if (surviving === 1 && gap >= 0.25 && topShare >= 0.50) {
      gateText = "ANSWER";
      gateClass = "ru-kpi-num ru-kpi-mint";
      reasonText =
        "One option clears the " + bar.toFixed(2) +
        " gate bar with a " + gap.toFixed(2) +
        " lead over the runner-up. The gate emits ANSWER while keeping executed=False for human review.";
    }

    if (stateNode) {
      stateNode.textContent = gateText;
      stateNode.className = gateClass;
    }
    if (summaryNode) {
      summaryNode.textContent =
        "Top share: " + topShare.toFixed(2) +
        " | Margin over runner-up: " + gap.toFixed(2) +
        " | Surviving options above bar (" + bar.toFixed(2) + "): " + surviving +
        " | Gate: " + gateText;
    }
    if (reasonNode) {
      reasonNode.textContent = reasonText;
    }

    var svg = document.getElementById("gateProfileSvg");
    if (!svg) return;
    clearNode(svg);

    var isVellum = getCurrentTheme() === "vellum";
    var bgFill = isVellum ? "#FAF8F2" : "#080B10";
    var axisStroke = isVellum ? "#475569" : "#64748B";
    var gridStroke = isVellum ? "rgba(13, 16, 20, 0.11)" : "rgba(236, 232, 220, 0.11)";
    var tickInk = isVellum ? "#262C33" : "#D4D4D8";
    var passFill = isVellum ? "#15485A" : "#2DD4BF";
    var passStroke = isVellum ? "#0D1014" : "#ECE8DC";
    var passLabel = isVellum ? "#15485A" : "#2DD4BF";
    var failFill = isVellum ? "#CBD5E1" : "#334155";
    var failStroke = isVellum ? "#475569" : "#94A3B8";
    var failLabel = isVellum ? "#262C33" : "#E4E4E7";
    var barLineColor = isVellum ? "#78350F" : "#FBBF24";

    var W = 520;
    var H = 230;
    var padL = 56;
    var padR = 24;
    var padT = 28;
    var padB = 38;
    var pw = W - padL - padR;
    var ph = H - padT - padB;

    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, fill: bgFill, rx: 8 }));
    appendWaveBackdrop(svg, W, H, isVellum);
    svg.appendChild(svgEl("line", { x1: padL, y1: padT + ph, x2: W - padR, y2: padT + ph, stroke: axisStroke, "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: padL, y1: padT, x2: padL, y2: padT + ph, stroke: axisStroke, "stroke-width": 1.2 }));

    var ticks = [0, 0.25, 0.50, 0.75, 1.0];
    for (var t = 0; t < ticks.length; t += 1) {
      var ty = padT + ph - ticks[t] * ph;
      svg.appendChild(svgEl("line", { x1: padL, y1: ty, x2: W - padR, y2: ty, stroke: gridStroke, "stroke-width": 1 }));
      svg.appendChild(svgEl("text", { x: 10, y: ty + 4, fill: tickInk, "font-size": 11, "font-family": "monospace" }, ticks[t].toFixed(2)));
    }

    var labels = ["Candidate A", "Candidate B", "Candidate C", "Candidate D"];
    var slotW = pw / 4;
    var barW = Math.min(68, slotW * 0.58);
    for (var k = 0; k < 4; k += 1) {
      var val = shares[k];
      var bh = Math.max(3, val * ph);
      var bx = padL + k * slotW + (slotW - barW) / 2;
      var by = padT + ph - bh;
      var passes = val > bar;
      svg.appendChild(svgEl("rect", {
        x: bx.toFixed(1),
        y: by.toFixed(1),
        width: barW.toFixed(1),
        height: bh.toFixed(1),
        rx: 5,
        fill: passes ? passFill : failFill,
        stroke: passes ? passStroke : failStroke,
        "stroke-width": passes ? 1.3 : 0.9
      }));
      svg.appendChild(svgEl("text", {
        x: (bx + barW / 2).toFixed(1),
        y: Math.max(padT + 12, by - 6).toFixed(1),
        "text-anchor": "middle",
        fill: passes ? passLabel : failLabel,
        "font-size": 11,
        "font-weight": 600,
        "font-family": "monospace"
      }, val.toFixed(2)));
      svg.appendChild(svgEl("text", {
        x: (bx + barW / 2).toFixed(1),
        y: (padT + ph + 18).toFixed(1),
        "text-anchor": "middle",
        fill: tickInk,
        "font-size": 11,
        "font-family": "sans-serif"
      }, labels[k]));
    }

    var barY = padT + ph - bar * ph;
    svg.appendChild(svgEl("line", {
      x1: padL,
      y1: barY.toFixed(1),
      x2: W - padR,
      y2: barY.toFixed(1),
      stroke: barLineColor,
      "stroke-width": 2,
      "stroke-dasharray": "6 4"
    }));
    var labelY = barY < padT + 18 ? Math.min(padT + ph - 6, barY + 14) : Math.max(padT + 14, barY - 6);
    svg.appendChild(svgEl("text", {
      x: W - padR - 4,
      y: labelY.toFixed(1),
      "text-anchor": "end",
      fill: barLineColor,
      "font-size": 11,
      "font-weight": 700,
      "font-family": "monospace"
    }, "Evidence Bar " + bar.toFixed(2) + " -> " + gateText));
  }

  function activateTabInList(tabs, nextBtn) {
    for (var i = 0; i < tabs.length; i += 1) {
      var isMatch = tabs[i] === nextBtn;
      tabs[i].classList.toggle("is-active", isMatch);
      tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
      tabs[i].setAttribute("tabindex", isMatch ? "0" : "-1");
    }
  }

  function setPaperDomainFilter(cat, focusTab) {
    state.paperFilter = cat || "all";
    var allPf = document.querySelectorAll(".paper-filter-btn");
    var matchedBtn = null;
    for (var p = 0; p < allPf.length; p += 1) {
      if ((allPf[p].getAttribute("data-cat") || "all") === state.paperFilter) {
        matchedBtn = allPf[p];
        break;
      }
    }
    if (!matchedBtn && allPf.length) matchedBtn = allPf[0];
    if (matchedBtn) {
      activateTabInList(allPf, matchedBtn);
      if (focusTab && typeof matchedBtn.focus === "function") {
        matchedBtn.focus();
      }
    }
    renderPapers();
  }

  function resetPaperCatalogFilters(focusSearch) {
    state.paperQuery = "";
    var pInput = document.getElementById("paperSearchInput");
    if (pInput) pInput.value = "";
    setPaperDomainFilter("all", false);
    if (focusSearch && pInput && typeof pInput.focus === "function") {
      pInput.focus();
    }
  }

  function renderPapers() {
    var grid = document.getElementById("papersGrid");
    var countBadge = document.getElementById("paperMatchCount");
    var resetBtn = document.getElementById("btnClearPaperSearch");
    var q = (state.paperQuery || "").trim().toLowerCase();

    if (resetBtn) {
      if (state.paperFilter !== "all" || q.length > 0) {
        resetBtn.removeAttribute("hidden");
      } else {
        resetBtn.setAttribute("hidden", "");
      }
    }

    if (grid) {
      clearNode(grid);
      var filtered = PAPERS.filter(function (p) {
        var catOk = state.paperFilter === "all" || p.cat === state.paperFilter;
        if (!catOk) return false;
        if (!q) return true;
        var hay = (
          p.id + " " +
          p.domainLabel + " " +
          p.badge + " " +
          p.title + " " +
          p.meta + " " +
          p.arch + " " +
          p.summary + " " +
          p.metrics.join(" ")
        ).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      if (countBadge) {
        countBadge.textContent = "Showing " + filtered.length + " of " + PAPERS.length + " monographs";
      }

      if (filtered.length === 0) {
        var empty = el("div", "ru-empty-state ru-double-frame");
        empty.id = "papersZeroState";
        empty.appendChild(el("span", "ru-pill ru-pill-ruby", "0 Matching Monographs"));
        empty.appendChild(el("h3", null, "No monographs match the active domain and keyword filter"));
        empty.appendChild(el("p", null, "Reset the keyword filter and domain tab to restore all 24 research monographs across the 8 domains."));
        var zeroResetBtn = el("button", "zs-btn zs-btn-primary", "Reset Filter & Show All 24 Monographs");
        zeroResetBtn.setAttribute("type", "button");
        zeroResetBtn.id = "btnResetPaperZero";
        zeroResetBtn.addEventListener("click", function () {
          resetPaperCatalogFilters(true);
        });
        empty.appendChild(zeroResetBtn);
        grid.appendChild(empty);
      } else {
        for (var i = 0; i < filtered.length; i += 1) {
          var p = filtered[i];
          var card = el("article", "zs-card ru-paper-card");
          var head = el("div", "ru-card-head");
          head.appendChild(el("span", "ru-pill ru-pill-ruby", p.badge));
          head.appendChild(el("span", "ru-pill ru-pill-teal", p.domainLabel));
          card.appendChild(head);
          card.appendChild(el("h3", null, p.title));
          card.appendChild(el("div", "ru-meta-line", p.meta));
          card.appendChild(el("div", "ru-callout-box", p.arch));
          card.appendChild(el("p", null, p.summary));
          var badges = el("div", "ru-badge-row");
          for (var m = 0; m < p.metrics.length; m += 1) {
            badges.appendChild(el("span", "ru-pill", p.metrics[m]));
          }
          card.appendChild(badges);

          var actions = el("div", "ru-card-actions");
          var btn = el("button", "zs-btn zs-btn-ghost open-paper-btn", "Inspect Architectural Summary");
          btn.setAttribute("type", "button");
          btn.setAttribute("data-paper-id", p.id);
          actions.appendChild(btn);
          card.appendChild(actions);
          grid.appendChild(card);
        }
      }
    }

    var tbody = document.getElementById("canon18TableBody");
    if (tbody && tbody.childNodes.length !== CANON_18.length) {
      clearNode(tbody);
      for (var r = 0; r < CANON_18.length; r += 1) {
        var row = CANON_18[r];
        var tr = el("tr");
        var td0 = el("td");
        td0.setAttribute("data-label", "#");
        td0.appendChild(el("strong", null, row[0]));
        var td1 = el("td");
        td1.setAttribute("data-label", "Manuscript");
        td1.appendChild(el("strong", null, row[1]));
        var td2 = el("td", null, row[2]);
        td2.setAttribute("data-label", "Archive Track");
        var td3 = el("td", null, row[3]);
        td3.setAttribute("data-label", "Architectural Focus");
        tr.appendChild(td0);
        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tbody.appendChild(tr);
      }
    }
  }

  function renderDomains() {
    var grid = document.getElementById("domainsGrid");
    if (!grid) return;
    clearNode(grid);
    for (var i = 0; i < DOMAINS.length; i += 1) {
      var d = DOMAINS[i];
      var card = el("article", "zs-card");
      var head = el("div", "ru-card-head");
      head.appendChild(el("span", "ru-pill ru-pill-ruby", "Domain " + d.code));
      head.appendChild(el("span", "ru-pill ru-pill-teal", d.sister));
      card.appendChild(head);
      card.appendChild(el("h3", null, d.name));
      var track = el("div", "ru-progress-track");
      track.appendChild(el("div", "ru-progress-fill " + d.widthClass));
      card.appendChild(track);
      card.appendChild(el("p", null, d.summary));
      var actions = el("div", "ru-card-actions");
      var filterBtn = el("button", "zs-btn zs-btn-quiet zs-btn-compact domain-jump-btn", "Filter Domain " + d.code + " Monographs");
      filterBtn.setAttribute("type", "button");
      filterBtn.setAttribute("data-domain-cat", d.cat);
      actions.appendChild(filterBtn);
      card.appendChild(actions);
      grid.appendChild(card);
    }
  }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var ang = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(ang)).toFixed(1) + "," + (cy + r * Math.sin(ang)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderSisters(focusSelectedHex) {
    var svg = document.getElementById("honeycombSvg");
    if (svg) {
      clearNode(svg);
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 492, height: 380, fill: "#080B10", rx: 10 }));
      appendWaveBackdrop(svg, 492, 380, false);
      var R = 50;
      var cx0 = 246;
      var cy0 = 166;
      for (var i = 0; i < SISTERS.length; i += 1) {
        var s = SISTERS[i];
        var x = cx0 + R * 1.60 * s.q;
        var y = cy0 + R * 1.72 * (s.r + s.q * 0.5);
        var isSel = state.selectedSister === s.id;
        var g = svgEl("g", {
          "class": "hex-node",
          "data-sister-id": s.id,
          "role": "button",
          "tabindex": "0",
          "aria-pressed": isSel ? "true" : "false",
          "aria-label": s.name + " at axial coordinate " + s.q + ", " + s.r
        });
        g.appendChild(svgEl("polygon", {
          points: hexPoints(x, y, R - 2.5),
          fill: s.room,
          stroke: s.ink,
          "stroke-width": isSel ? 3.5 : 1.8
        }));
        g.appendChild(svgEl("text", {
          x: x.toFixed(1),
          y: (y - 6).toFixed(1),
          "text-anchor": "middle",
          fill: "#FFFFFF",
          "font-size": 11.5,
          "font-weight": 700
        }, s.name.split(" ")[0]));
        g.appendChild(svgEl("text", {
          x: x.toFixed(1),
          y: (y + 12).toFixed(1),
          "text-anchor": "middle",
          fill: s.ink,
          "font-size": 10,
          "font-family": "monospace"
        }, "(" + s.q + ", " + s.r + ")"));
        svg.appendChild(g);
      }

      if (focusSelectedHex) {
        var nextHex = svg.querySelector('.hex-node[data-sister-id="' + state.selectedSister + '"]');
        if (nextHex && typeof nextHex.focus === "function") {
          nextHex.focus();
        }
      }
    }

    var active = SISTERS[0];
    for (var j = 0; j < SISTERS.length; j += 1) {
      if (SISTERS[j].id === state.selectedSister) {
        active = SISTERS[j];
        break;
      }
    }

    var detail = document.getElementById("sisterDetailCard");
    if (detail) {
      clearNode(detail);
      var topRow = el("div", "ru-card-head");
      topRow.appendChild(el("span", "ru-sister-chip", active.glyph + " · " + active.os));
      var playBtn = el("button", "zs-btn zs-btn-ghost", "Play 3-Note Chime Triad");
      playBtn.setAttribute("type", "button");
      playBtn.id = "btnPlaySisterTriad";
      playBtn.addEventListener("click", function () {
        playTriad(active.triad);
        showToast("Sounding " + active.name + " triad: " + active.triadLabel);
      });
      topRow.appendChild(playBtn);
      detail.appendChild(topRow);
      detail.appendChild(el("h3", null, active.name + " - Axial Seat (" + active.q + ", " + active.r + ")"));
      detail.appendChild(el("p", null, active.craft));

      var infoBox = el("div", "ru-callout-box ru-callout-teal");
      infoBox.appendChild(el("div", null, "Room: " + active.room + " | Ink: " + active.ink));
      infoBox.appendChild(el("div", null, "Partition Apps: " + active.apps));
      infoBox.appendChild(el("div", null, "Chime Triad: " + active.triadLabel));
      detail.appendChild(infoBox);

      detail.appendChild(el("p", "ru-meta-line", "Favorite Animal: " + active.animal + " | Reference Text: " + active.book));
      detail.appendChild(el("blockquote", "ru-quote", "\"" + active.motto + "\""));
    }

    var tbody = document.getElementById("sistersTableBody");
    if (tbody && tbody.childNodes.length !== SISTERS.length) {
      clearNode(tbody);
      for (var k = 0; k < SISTERS.length; k += 1) {
        var row = SISTERS[k];
        var tr = el("tr");
        var tdSlot = el("td", null, String(row.slot));
        tdSlot.setAttribute("data-label", "Slot");
        tr.appendChild(tdSlot);
        var tdName = el("td");
        tdName.setAttribute("data-label", "Sister & Partition");
        tdName.appendChild(el("strong", null, row.glyph));
        tdName.appendChild(el("div", "ru-meta-line", row.os));
        tr.appendChild(tdName);
        var tdHex = el("td", null, "(" + row.q + ", " + row.r + ")");
        tdHex.setAttribute("data-label", "Hex (q, r)");
        tr.appendChild(tdHex);
        var tdPalette = el("td");
        tdPalette.setAttribute("data-label", "Palette & Triad");
        tdPalette.appendChild(el("span", "ru-sister-chip", row.room));
        tdPalette.appendChild(el("div", "ru-meta-line", row.triadLabel));
        tr.appendChild(tdPalette);
        var tdCraft = el("td");
        tdCraft.setAttribute("data-label", "Craft & Motto");
        tdCraft.appendChild(el("div", null, row.craft));
        tdCraft.appendChild(el("div", "ru-meta-line", "\"" + row.motto + "\""));
        tr.appendChild(tdCraft);
        tbody.appendChild(tr);
      }
    }
  }

  function renderArticles() {
    var grid = document.getElementById("articlesGrid");
    if (!grid) return;
    clearNode(grid);
    var list = ARTICLES.filter(function (a) {
      return state.articleFilter === "all" || a.cat === state.articleFilter;
    });
    for (var i = 0; i < list.length; i += 1) {
      var art = list[i];
      var card = el("article", "zs-card");
      card.appendChild(el("span", "ru-pill ru-pill-ruby", art.num));
      card.appendChild(el("h3", null, art.title));
      card.appendChild(el("p", null, art.body));
      grid.appendChild(card);
    }
  }

  function runGlobalSearch(rawQuery) {
    var box = document.getElementById("searchResultsBox");
    var listEl = document.getElementById("searchResultsList");
    var countEl = document.getElementById("searchCount");
    if (!box || !listEl || !countEl) return;

    var term = (rawQuery || "").trim().toLowerCase();
    if (!term) {
      box.setAttribute("hidden", "");
      clearNode(listEl);
      return;
    }

    var hits = [];
    for (var i = 0; i < PAPERS.length; i += 1) {
      var p = PAPERS[i];
      if ((p.title + " " + p.summary + " " + p.meta + " " + p.arch + " " + p.domainLabel).toLowerCase().indexOf(term) !== -1) {
        hits.push({ kind: "Monograph", title: p.title, desc: p.summary, href: "#papers-archive", paperId: p.id });
      }
    }
    for (var j = 0; j < DOMAINS.length; j += 1) {
      var d = DOMAINS[j];
      if ((d.name + " " + d.summary + " " + d.sister).toLowerCase().indexOf(term) !== -1) {
        hits.push({ kind: "Domain " + d.code, title: d.name, desc: d.summary, href: "#domain-digest" });
      }
    }
    for (var k = 0; k < SISTERS.length; k += 1) {
      var s = SISTERS[k];
      if ((s.name + " " + s.os + " " + s.craft + " " + s.motto).toLowerCase().indexOf(term) !== -1) {
        hits.push({ kind: "Sister Partition", title: s.glyph + " (" + s.os + ")", desc: s.craft, href: "#sisters-honeycomb", sisterId: s.id });
      }
    }
    for (var a = 0; a < ARTICLES.length; a += 1) {
      var art = ARTICLES[a];
      if ((art.num + " " + art.title + " " + art.body).toLowerCase().indexOf(term) !== -1) {
        hits.push({ kind: art.num, title: art.title, desc: art.body, href: "#constitution" });
      }
    }

    countEl.textContent = String(hits.length);
    box.removeAttribute("hidden");
    clearNode(listEl);

    if (!hits.length) {
      var zeroBox = el("div", "ru-empty-state ru-double-frame");
      zeroBox.id = "globalSearchZeroState";
      zeroBox.appendChild(el("span", "ru-pill ru-pill-ruby", "0 Archive Matches"));
      zeroBox.appendChild(el("h3", null, "No archive entries matched your query"));
      zeroBox.appendChild(el("p", null, "Try searching for Fieldglass, bio-bert, BioBERT, 0-ULP, VDT Plane, one of the 9 Sisters, or an article number."));
      var resetSearchBtn = el("button", "zs-btn zs-btn-ghost", "Reset Search Query");
      resetSearchBtn.setAttribute("type", "button");
      resetSearchBtn.id = "btnResetGlobalZero";
      resetSearchBtn.addEventListener("click", function () {
        var inp = document.getElementById("globalSearch");
        if (inp) {
          inp.value = "";
          runGlobalSearch("");
          if (typeof inp.focus === "function") inp.focus();
        }
      });
      zeroBox.appendChild(resetSearchBtn);
      listEl.appendChild(zeroBox);
      return;
    }

    var limit = Math.min(12, hits.length);
    for (var h = 0; h < limit; h += 1) {
      var hit = hits[h];
      var card = el("div", "ru-callout-box");
      card.appendChild(el("span", "ru-pill ru-pill-teal", hit.kind));
      card.appendChild(el("h3", null, hit.title));
      card.appendChild(el("p", null, hit.desc));
      var btn = el("button", "zs-btn zs-btn-ghost jump-search-btn", "Jump to Section");
      btn.setAttribute("type", "button");
      btn.setAttribute("data-target-href", hit.href);
      if (hit.sisterId) btn.setAttribute("data-sister-id", hit.sisterId);
      if (hit.paperId) btn.setAttribute("data-paper-id", hit.paperId);
      card.appendChild(btn);
      listEl.appendChild(card);
    }
  }

  function openPaperModal(paperId, triggerEl) {
    var paper = null;
    for (var i = 0; i < PAPERS.length; i += 1) {
      if (PAPERS[i].id === paperId) {
        paper = PAPERS[i];
        break;
      }
    }
    var modal = document.getElementById("paperModal");
    if (!paper || !modal) return;
    state.lastModalTrigger = triggerEl || document.activeElement || null;

    document.getElementById("paperModalCat").textContent = paper.domainLabel + " · " + paper.badge;
    document.getElementById("paperModalTitle").textContent = paper.title;
    document.getElementById("paperModalMeta").textContent = paper.meta;

    var body = document.getElementById("paperModalBody");
    clearNode(body);
    body.appendChild(el("div", "ru-callout-box ru-callout-teal", paper.arch));
    body.appendChild(el("p", "ru-prose", paper.summary));
    var pills = el("div", "ru-badge-row");
    for (var m = 0; m < paper.metrics.length; m += 1) {
      pills.appendChild(el("span", "ru-pill", paper.metrics[m]));
    }
    body.appendChild(pills);

    var ctaRow = el("div", "ru-cta-row");
    var papersLink = el("a", "zs-btn zs-btn-primary", "Read 12 Full Technical Monographs");
    papersLink.setAttribute("href", "../papers/index.html");
    ctaRow.appendChild(papersLink);

    var portfolioLink = el("a", "zs-btn zs-btn-ghost", "Author Portfolio");
    portfolioLink.setAttribute("href", "../portfolio/index.html");
    ctaRow.appendChild(portfolioLink);

    var buyLink = el("a", "zs-btn zs-btn-quiet", "Open Editions & Checksums (/buy/)");
    buyLink.setAttribute("href", "../buy/index.html?track=autonomy");
    ctaRow.appendChild(buyLink);
    body.appendChild(ctaRow);

    modal.removeAttribute("hidden");
    var closeBtn = document.getElementById("btnClosePaperModal");
    if (closeBtn && typeof closeBtn.focus === "function") {
      closeBtn.focus();
    }
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal || modal.hasAttribute("hidden")) return;
    modal.setAttribute("hidden", "");
    if (state.lastModalTrigger && typeof state.lastModalTrigger.focus === "function") {
      try {
        state.lastModalTrigger.focus();
      } catch (_err) {
        // Element removed from DOM
      }
      state.lastModalTrigger = null;
    }
  }

  function applyRegimePreset(regKey, sliderIds) {
    var preset = Object.prototype.hasOwnProperty.call(REGIME_PRESETS, regKey)
      ? REGIME_PRESETS[regKey]
      : REGIME_PRESETS.focused;
    state.weights = preset.weights.slice();
    state.gateBar = preset.bar;
    for (var j = 0; j < sliderIds.length; j += 1) {
      var sl = document.getElementById(sliderIds[j]);
      if (sl) sl.value = String(state.weights[j]);
    }
    var barSl = document.getElementById("gateBarSlider");
    if (barSl) barSl.value = String(state.gateBar);
    updateGateExplorer();
  }

  function bindRovingTablist(containerId, btnSelector, onActivate) {
    var container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener("keydown", function (ev) {
      var key = ev.key;
      if (
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "ArrowDown" &&
        key !== "ArrowUp" &&
        key !== "Home" &&
        key !== "End"
      ) {
        return;
      }
      var target = ev.target && typeof ev.target.closest === "function"
        ? ev.target.closest(btnSelector)
        : null;
      if (!target) return;
      var tabs = Array.prototype.slice.call(container.querySelectorAll(btnSelector));
      if (!tabs.length) return;
      var curIdx = tabs.indexOf(target);
      if (curIdx === -1) return;

      ev.preventDefault();
      var nextIdx = curIdx;
      if (key === "ArrowRight" || key === "ArrowDown") {
        nextIdx = (curIdx + 1) % tabs.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
      } else if (key === "Home") {
        nextIdx = 0;
      } else if (key === "End") {
        nextIdx = tabs.length - 1;
      }

      var nextTab = tabs[nextIdx];
      activateTabInList(tabs, nextTab);
      if (typeof nextTab.focus === "function") {
        nextTab.focus();
      }
      onActivate(nextTab);
    });
  }

  function initApp() {
    var savedTheme = storageGet(THEME_STORAGE_KEY);
    var savedAura = storageGet(AURA_STORAGE_KEY);
    var initialTheme = savedTheme === "vellum"
      ? "vellum"
      : (window.ZoeTheme && typeof window.ZoeTheme.get === "function" ? window.ZoeTheme.get() : "nocturnal");
    applyThemeVisuals(initialTheme);
    applyAuraVisuals(isValidAura(savedAura) ? savedAura : getBodyDefaultAura());

    window.addEventListener("zoe-aura-change", function (ev) {
      var nextAura = ev && ev.detail && ev.detail.aura ? ev.detail.aura : null;
      if (isValidAura(nextAura)) {
        applyAuraVisuals(nextAura);
      }
    });

    var toggles = document.querySelectorAll("[data-theme-toggle]");
    for (var t = 0; t < toggles.length; t += 1) {
      window.ZoeTheme.bind(toggles[t]);
    }

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        applyThemeVisuals(next);
      }
    });

    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", function () {
        var isOpen = mobileNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    var audioBtn = document.getElementById("btnAudio");
    if (audioBtn) {
      audioBtn.addEventListener("click", function () {
        state.audioMuted = !state.audioMuted;
        audioBtn.setAttribute("aria-pressed", state.audioMuted ? "false" : "true");
        audioBtn.textContent = state.audioMuted ? "Chimes: Muted" : "Chimes: On";
        if (!state.audioMuted) {
          playTriad([523.25, 659.25, 783.99]);
        }
      });
    }

    var sliderIds = ["w1Slider", "w2Slider", "w3Slider", "w4Slider"];
    for (var s = 0; s < sliderIds.length; s += 1) {
      (function (idx, id) {
        var input = document.getElementById(id);
        if (!input) return;
        input.addEventListener("input", function (ev) {
          state.weights[idx] = parseFloat(ev.target.value) || 0.01;
          updateGateExplorer();
        });
      })(s, sliderIds[s]);
    }

    var barSlider = document.getElementById("gateBarSlider");
    if (barSlider) {
      barSlider.addEventListener("input", function (ev) {
        state.gateBar = parseFloat(ev.target.value) || 0.20;
        updateGateExplorer();
      });
    }

    var regimeGroup = document.getElementById("regimePresetGroup");
    if (regimeGroup) {
      regimeGroup.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        var curBtn = ev.target && typeof ev.target.closest === "function"
          ? ev.target.closest(".preset-regime-btn")
          : null;
        if (!curBtn) return;
        var btns = Array.prototype.slice.call(regimeGroup.querySelectorAll(".preset-regime-btn"));
        var idx = btns.indexOf(curBtn);
        if (idx === -1) return;
        ev.preventDefault();
        var nextIdx = ev.key === "ArrowRight"
          ? (idx + 1) % btns.length
          : (idx - 1 + btns.length) % btns.length;
        var nextBtn = btns[nextIdx];
        if (typeof nextBtn.focus === "function") nextBtn.focus();
        applyRegimePreset(nextBtn.getAttribute("data-regime") || "focused", sliderIds);
      });
    }

    bindRovingTablist("paperFilterTabs", ".paper-filter-btn", function (nextTab) {
      state.paperFilter = nextTab.getAttribute("data-cat") || "all";
      renderPapers();
    });

    bindRovingTablist("articleFilterTabs", ".article-filter-btn", function (nextTab) {
      state.articleFilter = nextTab.getAttribute("data-art-cat") || "all";
      renderArticles();
    });

    var paperSearchInput = document.getElementById("paperSearchInput");
    if (paperSearchInput) {
      paperSearchInput.addEventListener("input", function (ev) {
        state.paperQuery = ev.target.value || "";
        renderPapers();
      });
    }
    var clearPaperBtn = document.getElementById("btnClearPaperSearch");
    if (clearPaperBtn) {
      clearPaperBtn.addEventListener("click", function () {
        resetPaperCatalogFilters(true);
      });
    }

    var searchInput = document.getElementById("globalSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function (ev) {
        runGlobalSearch(ev.target.value);
      });
    }
    var clearSearchBtn = document.getElementById("btnClearSearch");
    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchInput.value = "";
        runGlobalSearch("");
      });
    }

    var closePaperBtn = document.getElementById("btnClosePaperModal");
    if (closePaperBtn) {
      closePaperBtn.addEventListener("click", function () { closeModal("paperModal"); });
    }
    var paperModal = document.getElementById("paperModal");
    if (paperModal) {
      paperModal.addEventListener("click", function (ev) {
        if (ev.target && ev.target.id === "paperModal") closeModal("paperModal");
      });
    }

    var openMetaBtn = document.getElementById("btnOpenMetadataModal");
    var closeMetaBtn = document.getElementById("btnCloseMetadataModal");
    var metaModal = document.getElementById("metadataModal");
    var metaPre = document.getElementById("metadataPreviewBox");
    var copyMetaBtn = document.getElementById("btnCopyManifestJson");
    if (openMetaBtn && metaModal && metaPre) {
      openMetaBtn.addEventListener("click", function () {
        state.lastModalTrigger = openMetaBtn;
        metaPre.textContent = JSON.stringify(ROUTE_MANIFEST, null, 2);
        metaModal.removeAttribute("hidden");
        if (closeMetaBtn && typeof closeMetaBtn.focus === "function") {
          closeMetaBtn.focus();
        }
      });
    }
    if (closeMetaBtn) {
      closeMetaBtn.addEventListener("click", function () { closeModal("metadataModal"); });
    }
    if (metaModal) {
      metaModal.addEventListener("click", function (ev) {
        if (ev.target && ev.target.id === "metadataModal") closeModal("metadataModal");
      });
    }
    if (copyMetaBtn) {
      copyMetaBtn.addEventListener("click", function () {
        copyTextSafe(JSON.stringify(ROUTE_MANIFEST, null, 2), "route manifest JSON");
      });
    }

    document.addEventListener("click", function (ev) {
      var target = ev && ev.target;
      if (!target || typeof target.closest !== "function") return;

      var regBtn = target.closest(".preset-regime-btn");
      if (regBtn) {
        applyRegimePreset(regBtn.getAttribute("data-regime") || "focused", sliderIds);
        return;
      }

      var pfBtn = target.closest(".paper-filter-btn");
      if (pfBtn) {
        state.paperFilter = pfBtn.getAttribute("data-cat") || "all";
        var allPf = document.querySelectorAll(".paper-filter-btn");
        activateTabInList(allPf, pfBtn);
        renderPapers();
        return;
      }

      var domJumpBtn = target.closest(".domain-jump-btn");
      if (domJumpBtn) {
        var domCat = domJumpBtn.getAttribute("data-domain-cat") || "all";
        state.paperQuery = "";
        if (paperSearchInput) paperSearchInput.value = "";
        setPaperDomainFilter(domCat, false);
        var papersSec = document.getElementById("papers-archive");
        if (papersSec && typeof papersSec.scrollIntoView === "function") {
          papersSec.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      var artBtn = target.closest(".article-filter-btn");
      if (artBtn) {
        state.articleFilter = artBtn.getAttribute("data-art-cat") || "all";
        var allArt = document.querySelectorAll(".article-filter-btn");
        activateTabInList(allArt, artBtn);
        renderArticles();
        return;
      }

      var openP = target.closest(".open-paper-btn");
      if (openP) {
        openPaperModal(openP.getAttribute("data-paper-id"), openP);
        return;
      }

      var hex = target.closest(".hex-node");
      if (hex) {
        state.selectedSister = hex.getAttribute("data-sister-id") || "zoe";
        renderSisters(false);
        for (var n = 0; n < SISTERS.length; n += 1) {
          if (SISTERS[n].id === state.selectedSister) {
            playTriad(SISTERS[n].triad);
            break;
          }
        }
        return;
      }

      var jump = target.closest(".jump-search-btn");
      if (jump) {
        var sisId = jump.getAttribute("data-sister-id");
        var pid = jump.getAttribute("data-paper-id");
        var href = jump.getAttribute("data-target-href");
        if (sisId) {
          state.selectedSister = sisId;
          renderSisters(false);
        }
        if (href) {
          var dest = document.querySelector(href);
          if (dest && typeof dest.scrollIntoView === "function") {
            dest.scrollIntoView({ behavior: "smooth" });
          }
        }
        if (pid) {
          openPaperModal(pid, jump);
        }
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeModal("paperModal");
        closeModal("metadataModal");
        return;
      }
      if (!ev.target || typeof ev.target.closest !== "function") return;

      var hex = ev.target.closest(".hex-node");
      if (!hex) return;

      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        state.selectedSister = hex.getAttribute("data-sister-id") || "zoe";
        renderSisters(true);
        for (var n = 0; n < SISTERS.length; n += 1) {
          if (SISTERS[n].id === state.selectedSister) {
            playTriad(SISTERS[n].triad);
            break;
          }
        }
        return;
      }

      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft" || ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        var curId = hex.getAttribute("data-sister-id") || "zoe";
        var curIdx = 0;
        for (var m = 0; m < SISTERS.length; m += 1) {
          if (SISTERS[m].id === curId) {
            curIdx = m;
            break;
          }
        }
        var nextIdx = (ev.key === "ArrowRight" || ev.key === "ArrowDown")
          ? (curIdx + 1) % SISTERS.length
          : (curIdx - 1 + SISTERS.length) % SISTERS.length;
        state.selectedSister = SISTERS[nextIdx].id;
        renderSisters(true);
        playTriad(SISTERS[nextIdx].triad);
      }
    });

    updateGateExplorer();
    renderPapers();
    renderDomains();
    renderSisters(false);
    renderArticles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
