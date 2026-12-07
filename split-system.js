/* ==========================================================================
   nuclide-research.com/split-system.js
   Shared 7-Route Navigation Bar, Slide-Down Mobile Menu, Theme Sync & Search Drawer
   Routes: Home, Zoe, Slides, Autonomy Lab, Ablation + GEM, Buy & Download, Values | Cache: ?v=zoe61
   100% Vanilla JS | Strict CSP 'self' | Zero External CDNs
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var MINERAL_MODE_STORAGE_KEY = "nuclide_mineral_mode";
  var VELLUM_THEME_COLOR = "#FAF9F6";
  var NOCTURNAL_THEME_COLOR = "#09090B";

  var VALID_MINERAL_MODES = Object.create(null);
  VALID_MINERAL_MODES.nocturnal = "Nocturnal";
  VALID_MINERAL_MODES.mineral = "Mineral";
  VALID_MINERAL_MODES.duotone = "Duotone";
  VALID_MINERAL_MODES.vellum = "Vellum";
  var MINERAL_MODE_ORDER = ["nocturnal", "mineral", "duotone", "vellum"];

  function detectRootPrefix() {
    var script = document.currentScript || document.querySelector('script[src*="split-system.js"]');
    var src = script ? (script.getAttribute("src") || "") : "";
    if (src.indexOf("../") === 0) {
      return "../";
    }
    return "./";
  }

  var ROOT = detectRootPrefix();

  var DESKTOP_NAV_ITEMS = [
    { slug: "home", label: "Home", path: "index.html", desc: "Zoe | Ablation centered entry, three-pillar introductions, previews, Buy & Values" },
    { slug: "zoe", label: "Zoe", path: "zoe/index.html", desc: "Interactive offline Zoe conversation room: multi-turn research partner showcase" },
    { slug: "slides", label: "Slides", path: "slides/index.html", desc: "Interactive 9-deck research digest across 8 scientific & computing domains (Request Full Technical Deck Under NDA)" },
    { slug: "autonomy-lab", label: "Autonomy Lab", path: "autonomy-lab/index.html", desc: "Zoe Swellmark Autonomy Lab: 5 normalized evaluation rulers, Multi-Backend Arena & Behavioral Tomography Scanner" },
    { slug: "ablation", label: "Ablation + GEM", path: "ablation/index.html", desc: "Ablation v3.0 + GEM 37+ ISA binary analysis workbench, CellGemma, Alt+M & 620 docs" },
    { slug: "buy", label: "Buy & Download", path: "buy/index.html", desc: "Ablation ($2,499 to $39,999/yr) & Zoe pricing configurator, static order packet & integrity manifest" },
    { slug: "values", label: "Values", path: "values/index.html", desc: "No Deception pledge, Epistemic Firewall & Zoe's 10-Article Constitution" }
  ];

  var MOBILE_NAV_ITEMS = [
    { slug: "home", label: "Home (Zoe | Ablation)", sub: "Centered Zoe | Ablation selector, introductions, live previews & overview", href: "index.html" },
    { slug: "zoe", label: "Zoe Conversation Room", sub: "100% offline multi-turn research partner showcase & Answer / Ask / Abstain gate", href: "zoe/index.html" },
    { slug: "slides", label: "Research Slides Digest", sub: "Interactive 9-deck research digest across 8 domains (Request Full Technical Deck Under NDA)", href: "slides/index.html" },
    { slug: "autonomy-lab", label: "Zoe Swellmark Autonomy Lab", sub: "5 normalized evaluation rulers, Multi-Backend Arena & Behavioral Tomography Scanner", href: "autonomy-lab/index.html" },
    { slug: "ablation", label: "Ablation + GEM Workbench", sub: "37+ ISA static & symbolic binary analysis, CellGemma, Alt+M & 620 docs", href: "ablation/index.html" },
    { slug: "buy", label: "Buy, Download & Pricing", sub: "Ablation & Zoe package selector, static order packet & SHA-256/SHA-384 manifest", href: "buy/index.html" },
    { slug: "values", label: "Values & Constitution", sub: "No Deception pledge, Epistemic Firewall & 7 constitutional invariants", href: "values/index.html" }
  ];

  var AREA_ZOE_ITEMS = [
    {
      slug: "home",
      title: "Home: Zoe | Ablation",
      sub: "Two-way entry selector, interactive exhibits for Who is Zoe (Creative Intelligence), GEM & Ablation, and live previews",
      badge: "HOME",
      href: "index.html",
      keywords: "home zoe who is zoe ablation gem creative intelligence entry"
    },
    {
      slug: "mineral-edition",
      title: "Mineral Edition Design System & Shader Studio",
      sub: "Edition N° 14 triadic 60/30/10 palette (#2E6E86, #E9E3D3, #0E1012), kinetic editorial bento, live WCAG luminance calculator & 4-mode halftone studio",
      badge: "EDITION N° 14",
      href: "index.html#mineral-edition",
      keywords: "mineral edition design system 60 30 10 mineral teal archival bone obsidian ink vellum halftone shader bento rosette"
    },
    {
      slug: "zoe",
      title: "Who is Zoe (Conversation Room)",
      sub: "Creative Intelligence: multi-turn research partner threads, capability lenses & Answer / Ask / Abstain gate",
      badge: "ZOE · CREATIVE INTELLIGENCE",
      href: "zoe/index.html",
      keywords: "who is zoe conversation room creative intelligence research partner answer ask abstain uncertainty"
    },
    {
      slug: "slides",
      title: "Research Slides Digest (9 Decks)",
      sub: "Interactive 9-deck research digest across 8 scientific & computing domains (Request Full Technical Deck Under NDA)",
      badge: "9 DECKS · NDA",
      href: "slides/index.html",
      keywords: "slides decks digest swellmark bandpass eight domains algorithms biology geometry optics nda"
    },
    {
      slug: "autonomy-lab",
      title: "Zoe Swellmark Autonomy Lab",
      sub: "5 normalized layer-cake evaluation rulers, Multi-Backend Arena & Behavioral Tomography Scanner",
      badge: "AUTONOMY LAB",
      href: "autonomy-lab/index.html",
      keywords: "autonomy lab swellmark normalized rulers behavioral tomography scanner arena judge referee"
    },
    {
      slug: "tomography-arena",
      title: "Tomography Arena & 6-World Ruler",
      sub: "53/53 pytest verified 6-world ruler, formal theorem verifiers, 8-axis trait lab, playable 8x8 draughts arena & resonance bandpass (< 1e-12 parity)",
      badge: "53/53 PYTEST",
      href: "tomography-arena/index.html",
      keywords: "tomography arena 6-world ruler theorem verifier character trait lab 8x8 draughts resonance bandpass parity 53/53"
    },
    {
      slug: "poetic-resonance",
      title: "Poetic Resonance & Bandpass Lab",
      sub: "Gate 1 7/7 + 16/16 JS + 12/12 Rust verified bandpass creativity optimization & clean-room poetic resonance",
      badge: "GATE 1 + RUST",
      href: "poetic-resonance/index.html",
      keywords: "poetic resonance bandpass swellmark gate 1 js rust parity"
    },
    {
      slug: "gam1-biomechanics",
      title: "GAM-1 Biomechanics & Spatial Bench",
      sub: "88/88 pytest + ASan/UBSan verified deterministic biomechanics & structural bounds (< 1e-12 parity)",
      badge: "88/88 PYTEST",
      href: "gam1-biomechanics/index.html",
      keywords: "gam-1 gam1 biomechanics spatial kinematics asan ubsan sanitizer parity 88/88"
    },
    {
      slug: "edge-stack",
      title: "C++/C99/Rust Multi-Language Edge Stack",
      sub: "36/36 pytest + 13/13 Rust verified native C99/C++17/Rust reference kernels (< 1e-12 parity)",
      badge: "C++/C99/RUST",
      href: "edge-stack/index.html",
      keywords: "edge stack cpp c++ c99 c++17 rust abi parity 36/36 13/13"
    },
    {
      slug: "am1-vessel",
      title: "AM-1 Physical Vessel Studio",
      sub: "4/4 CTest verified 5-tab physical vessel studio with LED bezel, 300s FDR rewind, Therapy Arcade & CAD/CAN decoder",
      badge: "4/4 CTEST",
      href: "am1-vessel/index.html",
      keywords: "am-1 am1 vessel studio ctest led fdr therapy arcade universal dock cad can udp 4/4"
    },
    {
      slug: "autonomy64",
      title: "Autonomy Console 64 Studio",
      sub: "61/61 pytest + .D64 verified 40x25 PETSCII CRT, live $C000 6502 VM stepper, Universal Dock & Serial Bridge",
      badge: "61/61 PYTEST",
      href: "autonomy64/index.html",
      keywords: "autonomy64 c64 commodore 64 6502 petscii crt d64 universal dock serial bridge 61/61"
    },
    {
      slug: "universal-kernel",
      title: "Universal Kernel 4-Device Lockstep",
      sub: "18/18 pytest + 6-runtime 0-ULP bit-exact parity across iPhone SwiftUI, Android Tablet, Desktop & C64 CRT",
      badge: "0-ULP 6-RUNTIME",
      href: "universal-kernel/index.html",
      keywords: "universal kernel lockstep 4-device iphone android desktop c64 0-ulp c99 cpp rust jvm js python 18/18"
    },
    {
      slug: "gem1986",
      title: "DRI GEM (1986) Autonomy Workstation",
      sub: "25/25 pytest + ASan/UBSan + 116 fuzz vectors: Digital Research GEM desktop, 2x2 dither & subj07 cohort telemetry",
      badge: "25/25 PYTEST",
      href: "gem1986/index.html",
      keywords: "gem1986 dri gem 1986 atari sm124 dither aes window subj07 asan ubsan fuzz 25/25"
    },
    {
      slug: "blueprint",
      title: "Collaborative Blueprint & 4-Form Architecture",
      sub: "26/26 pytest verified master editorial blueprint unifying Zoe Box, Zoe Studio, Zoe Kernel & Zoe 64 + linter lab",
      badge: "26/26 PYTEST",
      href: "blueprint/index.html",
      keywords: "blueprint 4-form zoe box studio kernel 64 reflection constitutional linter 26/26"
    },
    {
      slug: "zoe-identity",
      title: "Her Name Is Zoe Identity Guide",
      sub: "CTest 0-warn + 10/10 pytest verified identity & language guide, 3 concentric circles & Day-One verification replay",
      badge: "10/10 PYTEST",
      href: "zoe-identity/index.html",
      keywords: "zoe identity day1 day one concentric circles verification ctest 10/10"
    },
    {
      slug: "unified-architecture",
      title: "Unified Architecture Hub",
      sub: "3 public front doors, 21-route IA consolidation explorer, 5-embodiment qualitative studio & Option A IP-locked hardware index",
      badge: "21-ROUTE IA",
      href: "unified-architecture/index.html",
      keywords: "unified architecture hub front doors 21 routes consolidation embodiments hardware mz-01 aza option a ip lock"
    },
    {
      slug: "research-universe",
      title: "Zoe Research Universe & Complete Papers Archive",
      sub: "24 monographs, 8 domains, Answer/Ask/Abstain explorer, 9 Sisters Honeycomb, Option A hardware summaries & 10-Article Constitution",
      badge: "RESEARCH UNIVERSE",
      href: "research-universe/index.html",
      keywords: "research universe papers archive 24 monographs 8 domains 9 sisters honeycomb answer ask abstain option a ip lock constitution"
    },
    {
      slug: "aza-studio-v3",
      title: "Zoe AZA Unified Studio v3.0 Workbench",
      sub: "7-tab Creative & Embodied studio: Poetic Atelier, 8x8 Draughts, GAM-1/AM-1 lockstep, GEM Spatial IR, PTY shell & 8-check gauntlet",
      badge: "AZA STUDIO V3",
      href: "aza-studio-v3/index.html",
      keywords: "aza studio v3 unified workbench 7 tabs poetic atelier draughts arena gam-1 am-1 lockstep gem spatial ir pty shell selftest gauntlet"
    },
    {
      slug: "values",
      title: "Values (No Deception) & Constitution",
      sub: "10 Constitutional Articles, Epistemic Firewall & 7 non-negotiable invariants",
      badge: "VALUES",
      href: "values/index.html",
      keywords: "values no deception constitution epistemic firewall invariants"
    }
  ];

  var AREA_ABLATION_ITEMS = [
    {
      slug: "ablation",
      title: "Ablation v3.0 + GEM Workbench",
      sub: "5-stage binary analysis pipeline, 37+ ISAs, CellGemma CFG min-cut, Alt+M & 620 docs",
      badge: "ABLATION + GEM",
      href: "ablation/index.html",
      keywords: "ablation gem 37 isa binary analysis decompiler cellgemma alt+m sarif"
    },
    {
      slug: "ablation-v3",
      title: "Ablation v3.0 + GEM Interactive Portal",
      sub: "Plain-English stripped firmware walkthrough, 4-layer noise-ablation funnel, 37+ ISAs (21+6+2+8), 69-module L0-L7 pipeline atlas, 135 curated capabilities, 620 reference docs, black-box ZoeSafetyNet DLP tester, and workstation editions ($2,499 to $39,999/yr).",
      badge: "ABLATION V3 + GEM",
      href: "ablation-v3/index.html",
      keywords: "ablation v3 gem 37 isa cellgemma min-cut z3 pathsolver versiontracker attr_list_add_impl zoesafetynet dlp sarif sha-384 merkle 69 pipeline modules 620 docs"
    },
    {
      slug: "buy",
      title: "Buy, Download & Pricing Configurator",
      sub: "Ablation ($2,499-$39,999/yr + Teams & Floating) & Zoe tiers, order packet & checksums",
      badge: "BUY & DOWNLOAD",
      href: "buy/index.html",
      keywords: "buy download pricing ablation home essential expert ultimate zoe atelier partner pro lab teams floating"
    },
    {
      slug: "downloads",
      title: "Integrity Manifest & Verification Checksums",
      sub: "Live SHA-256/SHA-384 verification manifest and SHA256SUMS.site instructions",
      badge: "CHECKSUMS",
      href: "buy/index.html#downloads",
      keywords: "downloads checksums sha256 sha384 integrity manifest forall.py"
    }
  ];

  var EXTRA_SEARCH_ENTRIES = [
    {
      slug: "tomography-arena",
      title: "Tomography Arena & 6-World Ruler",
      sub: "53/53 pytest verified 6-world ruler, formal theorem verifiers, 8-axis trait lab, playable 8x8 draughts arena & resonance bandpass (< 1e-12 parity)",
      badge: "53/53 PYTEST",
      href: "tomography-arena/index.html",
      keywords: "tomography arena 6-world ruler theorem verifier character trait lab 8x8 draughts resonance bandpass parity 53/53"
    },
    {
      slug: "poetic-resonance",
      title: "Poetic Resonance & Bandpass Lab",
      sub: "Gate 1 7/7 + 16/16 JS + 12/12 Rust verified bandpass creativity optimization & clean-room poetic resonance",
      badge: "GATE 1 + RUST",
      href: "poetic-resonance/index.html",
      keywords: "poetic resonance bandpass swellmark gate 1 js rust parity"
    },
    {
      slug: "gam1-biomechanics",
      title: "GAM-1 Biomechanics & Spatial Bench",
      sub: "88/88 pytest + ASan/UBSan verified deterministic biomechanics & structural bounds (< 1e-12 parity)",
      badge: "88/88 PYTEST",
      href: "gam1-biomechanics/index.html",
      keywords: "gam-1 gam1 biomechanics spatial kinematics asan ubsan sanitizer parity 88/88"
    },
    {
      slug: "edge-stack",
      title: "C++/C99/Rust Multi-Language Edge Stack",
      sub: "36/36 pytest + 13/13 Rust verified native C99/C++17/Rust reference kernels (< 1e-12 parity)",
      badge: "C++/C99/RUST",
      href: "edge-stack/index.html",
      keywords: "edge stack cpp c++ c99 c++17 rust abi parity 36/36 13/13"
    },
    {
      slug: "am1-vessel",
      title: "AM-1 Physical Vessel Studio",
      sub: "4/4 CTest verified 5-tab physical vessel studio with LED bezel, 300s FDR rewind, Therapy Arcade & CAD/CAN decoder",
      badge: "4/4 CTEST",
      href: "am1-vessel/index.html",
      keywords: "am-1 am1 vessel studio ctest led fdr therapy arcade universal dock cad can udp 4/4"
    },
    {
      slug: "autonomy64",
      title: "Autonomy Console 64 Studio",
      sub: "61/61 pytest + .D64 verified 40x25 PETSCII CRT, live $C000 6502 VM stepper, Universal Dock & Serial Bridge",
      badge: "61/61 PYTEST",
      href: "autonomy64/index.html",
      keywords: "autonomy64 c64 commodore 64 6502 petscii crt d64 universal dock serial bridge 61/61"
    },
    {
      slug: "universal-kernel",
      title: "Universal Kernel 4-Device Lockstep",
      sub: "18/18 pytest + 6-runtime 0-ULP bit-exact parity across iPhone SwiftUI, Android Tablet, Desktop & C64 CRT",
      badge: "0-ULP 6-RUNTIME",
      href: "universal-kernel/index.html",
      keywords: "universal kernel lockstep 4-device iphone android desktop c64 0-ulp c99 cpp rust jvm js python 18/18"
    },
    {
      slug: "gem1986",
      title: "DRI GEM (1986) Autonomy Workstation",
      sub: "25/25 pytest + ASan/UBSan + 116 fuzz vectors: Digital Research GEM desktop, 2x2 dither & subj07 cohort telemetry",
      badge: "25/25 PYTEST",
      href: "gem1986/index.html",
      keywords: "gem1986 dri gem 1986 atari sm124 dither aes window subj07 asan ubsan fuzz 25/25"
    },
    {
      slug: "blueprint",
      title: "Collaborative Blueprint & 4-Form Architecture",
      sub: "26/26 pytest verified master editorial blueprint unifying Zoe Box, Zoe Studio, Zoe Kernel & Zoe 64 + linter lab",
      badge: "26/26 PYTEST",
      href: "blueprint/index.html",
      keywords: "blueprint 4-form zoe box studio kernel 64 reflection constitutional linter 26/26"
    },
    {
      slug: "zoe-identity",
      title: "Her Name Is Zoe Identity Guide",
      sub: "CTest 0-warn + 10/10 pytest verified identity & language guide, 3 concentric circles & Day-One verification replay",
      badge: "10/10 PYTEST",
      href: "zoe-identity/index.html",
      keywords: "zoe identity day1 day one concentric circles verification ctest 10/10"
    },
    {
      slug: "unified-architecture",
      title: "Unified Architecture Hub",
      sub: "3 public front doors, 21-route IA consolidation explorer, 5-embodiment qualitative studio & Option A IP-locked hardware index",
      badge: "21-ROUTE IA",
      href: "unified-architecture/index.html",
      keywords: "unified architecture hub front doors 21 routes consolidation embodiments hardware mz-01 aza option a ip lock"
    },
    {
      slug: "honeycomb-council",
      title: "9-Sister Honeycomb Council & Hex Router",
      sub: "Flat-topped axial hexagonal lattice plotting all 9 Sisters around Zoe (0, 0) with shortest-path routing and 4 Council Presets",
      badge: "9 SISTERS · HEX",
      href: "unified-architecture/index.html#honeycomb-council",
      keywords: "9 sisters honeycomb council hex router flat-topped axial lattice zoe gemma tosi mono tetra eliza sage flora lumen presets"
    },
    {
      slug: "consensus-bridge",
      title: "Dual-Model Consensus Bridge & Workspace Readiness",
      sub: "71/71 verified Dual-Model Consensus Bridge with SHA-384 receipts, Orchid Lens & 26/26 Single-File Embed Readiness (16/19 pass, 0 fail)",
      badge: "71/71 + 26/26",
      href: "unified-architecture/index.html#consensus-bridge",
      keywords: "dual-model consensus bridge medical vision-language 1m-context sha-384 orchid lens workspace embed readiness 71/71 26/26 x86_64 aarch64"
    },
    {
      slug: "mineral-edition",
      title: "Mineral Edition Design System & Shader Studio",
      sub: "Edition N° 14 triadic 60/30/10 palette (#2E6E86, #E9E3D3, #0E1012), kinetic editorial bento, live WCAG luminance calculator & 4-mode halftone studio",
      badge: "EDITION N° 14",
      href: "index.html#mineral-edition",
      keywords: "mineral edition design system 60 30 10 mineral teal archival bone obsidian ink vellum halftone shader bento rosette"
    },
    {
      slug: "firewall-stepper",
      title: "Epistemic Firewall 4-Gate Stepper",
      sub: "Interactive Article III audit stepping through Measure, Evidence, Belief Update, and Human Review",
      badge: "4 GATES · ARTICLE III",
      href: "index.html#firewallStepper",
      keywords: "epistemic firewall stepper 4 gates measure evidence belief update human review article iii values"
    },
    {
      slug: "research-universe",
      title: "Zoe Research Universe & Complete Papers Archive",
      sub: "24 monographs, 8 domains, Answer/Ask/Abstain explorer, 9 Sisters Honeycomb, Option A hardware summaries & 10-Article Constitution",
      badge: "RESEARCH UNIVERSE",
      href: "research-universe/index.html",
      keywords: "research universe papers archive 24 monographs 8 domains 9 sisters honeycomb answer ask abstain option a ip lock constitution"
    },
    {
      slug: "aza-studio-v3",
      title: "Zoe AZA Unified Studio v3.0 Workbench",
      sub: "7-tab Creative & Embodied studio: Poetic Atelier, 8x8 Draughts, GAM-1/AM-1 lockstep, GEM Spatial IR, PTY shell & 8-check gauntlet",
      badge: "AZA STUDIO V3",
      href: "aza-studio-v3/index.html",
      keywords: "aza studio v3 unified workbench 7 tabs poetic atelier draughts arena gam-1 am-1 lockstep gem spatial ir pty shell selftest gauntlet"
    },
    {
      slug: "ablation-v3",
      title: "Ablation v3.0 + GEM Interactive Portal",
      sub: "Plain-English stripped firmware walkthrough, 4-layer noise-ablation funnel, 37+ ISAs (21+6+2+8), 69-module L0-L7 pipeline atlas, 135 curated capabilities, 620 reference docs, black-box ZoeSafetyNet DLP tester, and workstation editions ($2,499 to $39,999/yr).",
      badge: "ABLATION V3 + GEM",
      href: "ablation-v3/index.html",
      keywords: "ablation v3 gem 37 isa cellgemma min-cut z3 pathsolver versiontracker attr_list_add_impl zoesafetynet dlp sarif sha-384 merkle 69 pipeline modules 620 docs"
    }
  ];
  var searchIndexLoaded = false;

  function loadSearchIndex() {
    if (searchIndexLoaded || typeof window.fetch !== "function") {
      return;
    }
    if (window.location && window.location.protocol === "file:") {
      return;
    }
    searchIndexLoaded = true;
    window.fetch(ROOT + "search-index.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (payload) {
        if (payload && Array.isArray(payload.entries)) {
          EXTRA_SEARCH_ENTRIES = payload.entries;
        }
      })
      .catch(function () {});
  }

  function currentPageSlug() {
    var path = (window.location && window.location.pathname) ? window.location.pathname : "";
    if (path.indexOf("/ablation-v3/") !== -1) {
      return "ablation";
    }
    var slugs = ["zoe", "slides", "autonomy-lab", "ablation", "buy", "values"];
    for (var i = 0; i < slugs.length; i += 1) {
      if (path.indexOf("/" + slugs[i] + "/") !== -1) {
        return slugs[i];
      }
    }
    var autonomyShowcaseSlugs = [
      "tomography-arena",
      "poetic-resonance",
      "gam1-biomechanics",
      "edge-stack",
      "am1-vessel",
      "autonomy64",
      "universal-kernel",
      "gem1986",
      "blueprint",
      "zoe-identity",
      "unified-architecture",
      "research-universe",
      "aza-studio-v3"
    ];
    for (var j = 0; j < autonomyShowcaseSlugs.length; j += 1) {
      if (path.indexOf("/" + autonomyShowcaseSlugs[j] + "/") !== -1) {
        return "autonomy-lab";
      }
    }
    return "home";
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  function isValidMineralMode(mode) {
    return typeof mode === "string" && Object.prototype.hasOwnProperty.call(VALID_MINERAL_MODES, mode);
  }

  function themeForMineralMode(mode) {
    return (mode === "duotone" || mode === "vellum") ? "vellum" : "nocturnal";
  }

  function readStoredPaletteMode() {
    if (window.NuClideMineral && typeof window.NuClideMineral.getMode === "function") {
      return window.NuClideMineral.getMode();
    }
    var savedMode = null;
    var savedTheme = null;
    try {
      if (window.localStorage) {
        savedMode = window.localStorage.getItem(MINERAL_MODE_STORAGE_KEY);
        savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      }
    } catch (_err) {
      savedMode = null;
      savedTheme = null;
    }
    if (isValidMineralMode(savedMode)) {
      if ((savedTheme === "nocturnal" || savedTheme === "vellum") && themeForMineralMode(savedMode) !== savedTheme) {
        return savedTheme;
      }
      return savedMode;
    }
    if (savedTheme === "nocturnal" || savedTheme === "vellum") {
      return savedTheme;
    }
    return "nocturnal";
  }

  function syncPaletteUi(mode) {
    var cleanMode = isValidMineralMode(mode) ? mode : "nocturnal";
    var shortLabel = VALID_MINERAL_MODES[cleanMode];
    var fullLabel = "60/30/10: " + shortLabel;
    if (document.body) {
      document.body.setAttribute("data-palette-mode", cleanMode);
    }
    if (typeof document.querySelectorAll === "function") {
      var shortNodes = document.querySelectorAll("[data-palette-mode-short]");
      for (var i = 0; i < shortNodes.length; i += 1) {
        shortNodes[i].textContent = shortLabel;
      }
      var fullNodes = document.querySelectorAll("[data-palette-mode-label]");
      for (var j = 0; j < fullNodes.length; j += 1) {
        fullNodes[j].textContent = fullLabel;
      }
      var pills = document.querySelectorAll("[data-palette-cycle]");
      for (var k = 0; k < pills.length; k += 1) {
        pills[k].setAttribute("data-active-mode", cleanMode);
        pills[k].setAttribute("aria-label", "Cycle 60/30/10 Mineral Edition palette (current: " + shortLabel + ")");
      }
    }
    var headerLabel = typeof document.getElementById === "function" ? document.getElementById("headerModeLabel") : null;
    if (headerLabel) {
      headerLabel.textContent = fullLabel;
    }
  }

  function applyUnifiedPaletteMode(mode) {
    var cleanMode = isValidMineralMode(mode) ? mode : "nocturnal";
    if (window.NuClideMineral && typeof window.NuClideMineral.applyMode === "function") {
      var applied = window.NuClideMineral.applyMode(cleanMode);
      syncThemeVisuals(themeForMineralMode(applied));
      syncPaletteUi(applied);
      return applied;
    }
    var mappedTheme = themeForMineralMode(cleanMode);
    syncThemeVisuals(mappedTheme);
    syncPaletteUi(cleanMode);
    try {
      if (window.localStorage) {
        window.localStorage.setItem(MINERAL_MODE_STORAGE_KEY, cleanMode);
        window.localStorage.setItem(THEME_STORAGE_KEY, mappedTheme);
      }
    } catch (_err) {
      // Storage unavailable
    }
    try {
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: mappedTheme, mode: cleanMode } }));
        window.dispatchEvent(new window.CustomEvent("nuclide-palette-change", { detail: { mode: cleanMode, theme: mappedTheme } }));
      }
    } catch (_err2) {
      // CustomEvent unavailable
    }
    return cleanMode;
  }

  function cycleUnifiedPaletteMode() {
    var cur = readStoredPaletteMode();
    var idx = MINERAL_MODE_ORDER.indexOf(cur);
    var next = MINERAL_MODE_ORDER[(idx + 1) % MINERAL_MODE_ORDER.length];
    return applyUnifiedPaletteMode(next);
  }

  function syncToggleButton(btn, normalized) {
    if (!btn) return;
    var isNocturnal = normalized === "nocturnal";
    btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      isNocturnal ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Obsidian theme"
    );
    var labelEl = typeof btn.querySelector === "function"
      ? btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]")
      : null;
    if (labelEl) {
      labelEl.textContent = isNocturnal ? "Light" : "Dark";
    } else if (btn.hasAttribute("data-theme-toggle")) {
      btn.textContent = isNocturnal ? "Light" : "Dark";
    }
  }

  function syncThemeVisuals(theme) {
    var normalized = theme === "nocturnal" ? "nocturnal" : "vellum";
    if (document.body) {
      document.body.setAttribute("data-theme", normalized);
      var curMode = document.body.getAttribute("data-palette-mode");
      if (!isValidMineralMode(curMode) || themeForMineralMode(curMode) !== normalized) {
        document.body.setAttribute("data-palette-mode", normalized);
      }
    }
    var metaTheme = typeof document.querySelector === "function"
      ? document.querySelector('meta[name="theme-color"]')
      : null;
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        normalized === "nocturnal" ? NOCTURNAL_THEME_COLOR : VELLUM_THEME_COLOR
      );
    }
    syncToggleButton(document.getElementById("themeToggle"), normalized);
    var label = document.getElementById("themeToggleLabel");
    if (label) {
      label.textContent = normalized === "nocturnal" ? "Light" : "Dark";
    }
    var allToggles = typeof document.querySelectorAll === "function"
      ? document.querySelectorAll("[data-theme-toggle]")
      : [];
    for (var i = 0; i < allToggles.length; i += 1) {
      syncToggleButton(allToggles[i], normalized);
    }
    return normalized;
  }

  function readStoredTheme() {
    return themeForMineralMode(readStoredPaletteMode());
  }

  function setUnifiedTheme(theme) {
    var normalized = theme === "nocturnal" ? "nocturnal" : "vellum";
    applyUnifiedPaletteMode(normalized);
    return normalized;
  }

  function mountStippleInterstitial() {
    var existing = document.getElementById("stippleInterstitial");
    var canvas = document.getElementById("interstitialCanvas");
    if (!existing) {
      existing = makeEl("div", "ns-stipple-modal");
      existing.id = "stippleInterstitial";
      existing.hidden = true;
      existing.setAttribute("role", "dialog");
      existing.setAttribute("aria-modal", "true");
      existing.setAttribute("aria-label", "NuClide Stipple Rosette Emblem");

      canvas = makeEl("canvas", "ns-stipple-canvas");
      canvas.id = "interstitialCanvas";
      canvas.width = 380;
      canvas.height = 340;
      canvas.setAttribute("aria-hidden", "true");

      var kicker = makeEl("p", "ns-stipple-kicker", "\u2698 NUCLIDE RESEARCH \u00B7 EDITION N\u00B0 14");
      var sub = makeEl("p", "ns-stipple-sub", "Mineral Teal, Archival Bone & Obsidian Ink - click anywhere or press Esc to return");

      existing.appendChild(canvas);
      existing.appendChild(kicker);
      existing.appendChild(sub);
      document.body.appendChild(existing);
    }

    var rafId = null;

    function closeRosette() {
      existing.classList.remove("is-open");
      existing.hidden = true;
      if (rafId && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(rafId);
      }
      rafId = null;
    }

    function openRosette() {
      existing.hidden = false;
      existing.classList.add("is-open");
      if (!canvas || typeof canvas.getContext !== "function") {
        return;
      }
      var ctx = canvas.getContext("2d");
      if (!ctx) {
        return;
      }
      var W = canvas.width || 380;
      var H = canvas.height || 340;
      var reduced = false;
      try {
        reduced = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      } catch (_err) {
        reduced = false;
      }

      var particles = [];
      for (var i = 0; i < 920; i += 1) {
        var t = (i / 920) * Math.PI * 2;
        var petal = Math.cos(3 * t);
        var baseR = 36 + 78 * Math.abs(petal);
        var seedA = Math.sin(i * 12.9898 + 1.7) * 43758.5453;
        var fracA = seedA - Math.floor(seedA);
        var seedB = Math.sin(i * 78.233 + 3.1) * 29431.1127;
        var fracB = seedB - Math.floor(seedB);
        var spread = (fracA - 0.5) * 26;
        var r = baseR + spread;
        var tx = W * 0.5 + Math.cos(t) * r;
        var ty = H * 0.48 + Math.sin(t) * r;
        particles.push({
          x: reduced ? tx : (W * 0.5 + (fracA - 0.5) * W),
          y: reduced ? ty : (H * 0.5 + (fracB - 0.5) * H),
          tx: tx,
          ty: ty,
          sz: fracB < 0.72 ? 1.6 : 2.5,
          teal: fracA < 0.34
        });
      }

      if (rafId && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }

      var frame = 0;
      function drawFrame() {
        frame += 1;
        ctx.fillStyle = "#0E1012";
        ctx.fillRect(0, 0, W, H);
        for (var p = 0; p < particles.length; p += 1) {
          var pt = particles[p];
          if (!reduced) {
            pt.x += (pt.tx - pt.x) * 0.09 + Math.sin(frame * 0.04 + p) * 0.35;
            pt.y += (pt.ty - pt.y) * 0.09 + Math.cos(frame * 0.04 + p) * 0.35;
          }
          ctx.fillStyle = pt.teal ? "#2E6E86" : "#E9E3D3";
          ctx.fillRect(pt.x, pt.y, pt.sz, pt.sz);
        }
        if (!reduced && existing.classList.contains("is-open") && typeof window.requestAnimationFrame === "function") {
          rafId = window.requestAnimationFrame(drawFrame);
        }
      }
      drawFrame();
    }

    existing.addEventListener("click", closeRosette);

    if (!window.NuClideMineral) {
      window.NuClideMineral = {
        getMode: readStoredPaletteMode,
        applyMode: applyUnifiedPaletteMode,
        cycleMode: cycleUnifiedPaletteMode,
        openRosette: openRosette,
        closeRosette: closeRosette
      };
    } else if (typeof window.NuClideMineral.registerRosetteHandlers === "function") {
      window.NuClideMineral.registerRosetteHandlers(openRosette, closeRosette);
    } else {
      window.NuClideMineral.openRosette = openRosette;
      window.NuClideMineral.closeRosette = closeRosette;
    }

    return { modal: existing, openRosette: openRosette, closeRosette: closeRosette };
  }

  function mountSiteNavigation() {
    if (document.getElementById("nuclideSplitBar") || !document.body) {
      return;
    }
    var activeSlug = currentPageSlug();
    document.body.classList.add("ns-split-ready");

    var initialPaletteMode = readStoredPaletteMode();
    var currentTheme = themeForMineralMode(initialPaletteMode);
    syncThemeVisuals(currentTheme);
    syncPaletteUi(initialPaletteMode);

    var rosetteCtrl = mountStippleInterstitial();

    var navBar = makeEl("nav", "ns-split-bar");
    navBar.id = "nuclideSplitBar";
    navBar.setAttribute("aria-label", "Primary site navigation");

    var inner = makeEl("div", "ns-bar-inner");

    // 1. Brand Anchor
    var brandWrap = makeEl("div", "ns-brand-wrap");
    var homeLink = makeEl("a", "ns-home-pill");
    homeLink.href = ROOT + "index.html";
    var emblemImg = makeEl("img", "ns-brand-emblem");
    emblemImg.src = ROOT + "assets/zoe-gem.svg";
    emblemImg.alt = "";
    emblemImg.width = 22;
    emblemImg.height = 22;
    emblemImg.setAttribute("aria-hidden", "true");
    homeLink.appendChild(emblemImg);
    var brandText = makeEl("span", "ns-brand-text");
    brandText.appendChild(makeEl("span", "ns-brand-core", "NuClide Research"));
    brandText.appendChild(makeEl("span", "ns-brand-sub", " \u00B7 Zoe & Ablation"));
    homeLink.appendChild(brandText);
    if (activeSlug === "home") {
      homeLink.classList.add("is-current");
      homeLink.setAttribute("aria-current", "page");
    }
    brandWrap.appendChild(homeLink);

    // 2. Desktop Navigation (7 Canonical Routes)
    var desktopNav = makeEl("div", "ns-desktop-nav");
    DESKTOP_NAV_ITEMS.forEach(function (item) {
      var a = makeEl("a", "ns-link", item.label);
      a.href = ROOT + item.path;
      if (item.desc) {
        a.title = item.desc;
      }
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      desktopNav.appendChild(a);
    });

    // 3. Right Utility Controls
    var actionsWrap = makeEl("div", "ns-actions-wrap");

    var rosetteBtn = makeEl("button", "ns-rosette-btn", "\u2698");
    rosetteBtn.type = "button";
    rosetteBtn.id = "nsRosetteBtn";
    rosetteBtn.title = "Play NuClide Stipple Rosette Emblem";
    rosetteBtn.setAttribute("aria-label", "Open NuClide stipple rosette emblem");
    rosetteBtn.addEventListener("click", function () {
      rosetteCtrl.openRosette();
    });

    var paletteBtn = makeEl("button", "ns-palette-pill ns-desktop-only");
    paletteBtn.type = "button";
    paletteBtn.id = "nsPaletteBtn";
    paletteBtn.setAttribute("data-palette-cycle", "true");
    paletteBtn.setAttribute("data-active-mode", initialPaletteMode);
    paletteBtn.setAttribute("aria-label", "Cycle 60/30/10 Mineral Edition palette (current: " + VALID_MINERAL_MODES[initialPaletteMode] + ")");
    var pigmentDots = makeEl("span", "ns-pigment-dots");
    pigmentDots.setAttribute("aria-hidden", "true");
    pigmentDots.appendChild(makeEl("span", "ns-pigment-dot ns-pigment-dot-ink"));
    pigmentDots.appendChild(makeEl("span", "ns-pigment-dot ns-pigment-dot-teal"));
    pigmentDots.appendChild(makeEl("span", "ns-pigment-dot ns-pigment-dot-bone"));
    var palettePrefix = makeEl("span", "ns-palette-prefix", "60/30/10: ");
    var paletteShort = makeEl("span", "ns-palette-short", VALID_MINERAL_MODES[initialPaletteMode]);
    paletteShort.setAttribute("data-palette-mode-short", "true");
    paletteBtn.appendChild(pigmentDots);
    paletteBtn.appendChild(palettePrefix);
    paletteBtn.appendChild(paletteShort);
    paletteBtn.addEventListener("click", function () {
      cycleUnifiedPaletteMode();
    });

    var mapBtn = makeEl("button", "ns-map-btn ns-desktop-only", "Search");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");
    mapBtn.setAttribute("aria-label", "Open site search directory");

    var barThemeBtn = makeEl("button", "ns-theme-toggle ns-desktop-only", currentTheme === "nocturnal" ? "Light" : "Dark");
    barThemeBtn.type = "button";
    barThemeBtn.id = "nsThemeBtn";
    barThemeBtn.setAttribute("data-theme-toggle", "true");
    barThemeBtn.setAttribute("data-theme-bound", "1");
    barThemeBtn.setAttribute("aria-pressed", currentTheme === "nocturnal" ? "true" : "false");
    barThemeBtn.setAttribute(
      "aria-label",
      currentTheme === "nocturnal" ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Obsidian theme"
    );
    barThemeBtn.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "nocturnal";
      setUnifiedTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
    });

    var mobileMenuBtn = makeEl("button", "ns-hamburger-btn");
    mobileMenuBtn.type = "button";
    mobileMenuBtn.id = "nsMobileMenuBtn";
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.setAttribute("aria-controls", "nsMobileMenuPanel");
    mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
    var bars = makeEl("span", "ns-hamburger-bars");
    bars.setAttribute("aria-hidden", "true");
    bars.appendChild(makeEl("span", ""));
    bars.appendChild(makeEl("span", ""));
    bars.appendChild(makeEl("span", ""));
    var menuLabel = makeEl("span", "ns-hamburger-label", "Menu");
    mobileMenuBtn.appendChild(bars);
    mobileMenuBtn.appendChild(menuLabel);

    actionsWrap.appendChild(rosetteBtn);
    actionsWrap.appendChild(paletteBtn);
    actionsWrap.appendChild(mapBtn);
    actionsWrap.appendChild(barThemeBtn);
    actionsWrap.appendChild(mobileMenuBtn);

    inner.appendChild(brandWrap);
    inner.appendChild(desktopNav);
    inner.appendChild(actionsWrap);
    navBar.appendChild(inner);

    // 4. Mobile Slide-Down Sheet (7 Canonical Routes)
    var mobilePanel = makeEl("div", "ns-mobile-panel");
    mobilePanel.id = "nsMobileMenuPanel";
    mobilePanel.hidden = true;
    mobilePanel.setAttribute("aria-label", "Mobile navigation menu");

    var mobileList = makeEl("div", "ns-mobile-list");
    MOBILE_NAV_ITEMS.forEach(function (item) {
      var mLink = makeEl("a", "ns-mobile-item");
      mLink.href = ROOT + item.href;
      if (item.slug === activeSlug) {
        mLink.classList.add("is-current");
        mLink.setAttribute("aria-current", "page");
      }
      mLink.appendChild(makeEl("strong", "", item.label));
      mLink.appendChild(makeEl("span", "", item.sub));
      mLink.addEventListener("click", closeMobileMenu);
      mobileList.appendChild(mLink);
    });
    mobilePanel.appendChild(mobileList);

    var mobileUtils = makeEl("div", "ns-mobile-utils");
    var mobileDirBtn = makeEl("button", "ns-mobile-util-btn", "Search Site");
    mobileDirBtn.type = "button";
    mobileDirBtn.addEventListener("click", function () {
      closeMobileMenu();
      openDrawer();
    });

    var mobileThemeBtn = makeEl("button", "ns-mobile-util-btn", currentTheme === "nocturnal" ? "Light" : "Dark");
    mobileThemeBtn.type = "button";
    mobileThemeBtn.setAttribute("data-theme-toggle", "true");
    mobileThemeBtn.setAttribute("data-theme-bound", "1");
    mobileThemeBtn.setAttribute("aria-pressed", currentTheme === "nocturnal" ? "true" : "false");
    mobileThemeBtn.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "nocturnal";
      setUnifiedTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
    });

    var mobileRosetteBtn = makeEl("button", "ns-mobile-util-btn", "\u2698 Stipple Emblem");
    mobileRosetteBtn.type = "button";
    mobileRosetteBtn.addEventListener("click", function () {
      closeMobileMenu();
      rosetteCtrl.openRosette();
    });

    var mobilePaletteBtn = makeEl("button", "ns-mobile-util-btn");
    mobilePaletteBtn.type = "button";
    mobilePaletteBtn.setAttribute("data-palette-cycle", "true");
    var mobilePaletteTxt = makeEl("span", "", "60/30/10: " + VALID_MINERAL_MODES[initialPaletteMode]);
    mobilePaletteTxt.setAttribute("data-palette-mode-label", "true");
    mobilePaletteBtn.appendChild(mobilePaletteTxt);
    mobilePaletteBtn.addEventListener("click", function () {
      cycleUnifiedPaletteMode();
    });

    mobileUtils.appendChild(mobileDirBtn);
    mobileUtils.appendChild(mobileThemeBtn);
    mobileUtils.appendChild(mobileRosetteBtn);
    mobileUtils.appendChild(mobilePaletteBtn);
    mobilePanel.appendChild(mobileUtils);
    navBar.appendChild(mobilePanel);

    // 5. Searchable Directory Modal (#nuclideSplitDrawer)
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var dTitle = makeEl("h2", "ns-drawer-title", "Site Directory (Zoe, Slides, Autonomy Lab, Ablation + GEM, Buy & Values)");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search Zoe, GEM, Ablation ISAs, pricing tiers, checksums, or Values...";
    searchIn.setAttribute("aria-label", "Search Zoe, Ablation + GEM, Buy & Download, and Values pages");

    var closeBtn = makeEl("button", "ns-drawer-close", "Esc");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");

    var colL = makeEl("div", "ns-col");
    var secL = makeEl("div", "ns-area-group ns-area-zoe");
    secL.appendChild(makeEl("p", "ns-col-kicker", "01 \u00B7 Zoe & Values"));
    secL.appendChild(makeEl("h3", "ns-col-heading", "Zoe, Creative Intelligence & Constitution"));
    secL.appendChild(makeEl("p", "ns-col-lead", "Explore the centered Zoe | Ablation gateway, the interactive offline Zoe conversation room, and No Deception values."));
    var listL = makeEl("div", "ns-card-list");
    secL.appendChild(listL);
    colL.appendChild(secL);

    var colR = makeEl("div", "ns-col");
    var secR = makeEl("div", "ns-area-group ns-area-ablation");
    secR.appendChild(makeEl("p", "ns-col-kicker ns-col-kicker-teal", "02 \u00B7 Ablation + GEM & Buy"));
    secR.appendChild(makeEl("h3", "ns-col-heading", "Ablation + GEM, Pricing & Downloads"));
    secR.appendChild(makeEl("p", "ns-col-lead", "37+ ISA binary analysis workbench, GEM visual workspace, licensing tiers ($1,999 to $39,999/yr), and verified checksums."));
    var listR = makeEl("div", "ns-card-list");
    secR.appendChild(listR);
    colR.appendChild(secR);

    cols.appendChild(colL);
    cols.appendChild(colR);
    dialog.appendChild(topRow);
    dialog.appendChild(cols);
    backdrop.appendChild(dialog);

    function cleanRouteHref(href) {
      return String(href || "").replace(/^\.\//, "");
    }

    function isZoeOrValuesHref(href) {
      var clean = cleanRouteHref(href);
      return /^(zoe|values|slides|autonomy-lab|tomography-arena|poetic-resonance|gam1-biomechanics|edge-stack|am1-vessel|autonomy64|universal-kernel|gem1986|blueprint|zoe-identity|unified-architecture|research-universe|aza-studio-v3)\//.test(clean) || clean === "index.html" || /^index\.html#/.test(clean);
    }

    function renderDirectory(filterText) {
      var q = (filterText || "").trim().toLowerCase();
      listL.textContent = "";
      listR.textContent = "";
      var seenHrefs = Object.create(null);

      function populate(targetList, items) {
        items.forEach(function (it) {
          var href = cleanRouteHref(it.href || "");
          if (seenHrefs[href]) {
            return;
          }
          seenHrefs[href] = true;
          var hay = ((it.title || "") + " " + (it.sub || "") + " " + (it.badge || "") + " " + (it.keywords || "")).toLowerCase();
          if (q && hay.indexOf(q) === -1) {
            return;
          }
          var card = makeEl("a", "ns-dir-item");
          card.href = ROOT + href;
          if (it.slug && it.slug === activeSlug) {
            card.classList.add("is-current");
            card.setAttribute("aria-current", "page");
          }
          var copyDiv = makeEl("div", "");
          copyDiv.appendChild(makeEl("strong", "", it.title));
          copyDiv.appendChild(makeEl("span", "ns-dir-sub", it.sub));
          var badgeSpan = makeEl("span", "ns-dir-badge", (it.slug && it.slug === activeSlug) ? "HERE" : (it.badge || "SECTION"));
          card.appendChild(copyDiv);
          card.appendChild(badgeSpan);
          card.addEventListener("click", closeDrawer);
          targetList.appendChild(card);
        });
      }

      if (!q) {
        populate(listL, AREA_ZOE_ITEMS);
        populate(listR, AREA_ABLATION_ITEMS);
        secL.hidden = false;
        secR.hidden = false;
      } else {
        var extraL = [];
        var extraR = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (e) {
          if (isZoeOrValuesHref(e.href)) {
            extraL.push(e);
          } else {
            extraR.push(e);
          }
        });
        populate(listL, AREA_ZOE_ITEMS.concat(extraL));
        populate(listR, AREA_ABLATION_ITEMS.concat(extraR));
        secL.hidden = listL.children.length === 0;
        secR.hidden = listR.children.length === 0;
      }
    }

    function openMobileMenu() {
      closeDrawer();
      mobilePanel.hidden = false;
      mobileMenuBtn.classList.add("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileMenuBtn.setAttribute("aria-label", "Close navigation menu");
      menuLabel.textContent = "Close";
    }

    function closeMobileMenu() {
      if (mobilePanel.hidden) return;
      mobilePanel.hidden = true;
      mobileMenuBtn.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenuBtn.setAttribute("aria-label", "Open navigation menu");
      menuLabel.textContent = "Menu";
    }

    function openDrawer() {
      closeMobileMenu();
      loadSearchIndex();
      renderDirectory(searchIn.value);
      backdrop.hidden = false;
      mapBtn.setAttribute("aria-expanded", "true");
      searchIn.focus();
    }

    function closeDrawer() {
      backdrop.hidden = true;
      mapBtn.setAttribute("aria-expanded", "false");
    }

    mobileMenuBtn.addEventListener("click", function () {
      if (mobilePanel.hidden) openMobileMenu(); else closeMobileMenu();
    });
    mapBtn.addEventListener("click", function () {
      if (backdrop.hidden) openDrawer(); else closeDrawer();
    });
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeDrawer();
    });
    searchIn.addEventListener("input", function () {
      renderDirectory(searchIn.value);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (!mobilePanel.hidden) closeMobileMenu();
        if (!backdrop.hidden) closeDrawer();
        if (!rosetteCtrl.modal.hidden) rosetteCtrl.closeRosette();
      }
    });
    document.addEventListener("click", function (ev) {
      if (!mobilePanel.hidden && !navBar.contains(ev.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      var mode = ev && ev.detail && ev.detail.mode ? ev.detail.mode : null;
      if (next === "nocturnal" || next === "vellum") {
        syncThemeVisuals(next);
      }
      if (isValidMineralMode(mode)) {
        syncPaletteUi(mode);
      } else if (next === "nocturnal" || next === "vellum") {
        syncPaletteUi(next);
      }
    });

    window.addEventListener("nuclide-palette-change", function (ev) {
      var mode = ev && ev.detail && ev.detail.mode ? ev.detail.mode : null;
      if (isValidMineralMode(mode)) {
        syncThemeVisuals(themeForMineralMode(mode));
        syncPaletteUi(mode);
      }
    });

    document.body.insertBefore(navBar, document.body.firstChild);
    document.body.appendChild(backdrop);

    var footerToggle = document.getElementById("themeToggle");
    if (footerToggle && footerToggle.getAttribute("data-theme-bound") !== "1") {
      if (window.ZoeTheme && typeof window.ZoeTheme.bind === "function") {
        window.ZoeTheme.bind(footerToggle);
      } else {
        footerToggle.setAttribute("data-theme-bound", "1");
        footerToggle.addEventListener("click", function () {
          var cur = document.body ? document.body.getAttribute("data-theme") : "nocturnal";
          setUnifiedTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
        });
      }
    }
    var syncedMode = readStoredPaletteMode();
    syncThemeVisuals(themeForMineralMode(syncedMode));
    syncPaletteUi(syncedMode);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSiteNavigation);
  } else {
    mountSiteNavigation();
  }
})();
