/* ==========================================================================
   nuclide-research.com/split-system.js
   Clean Masthead, Mobile Menu, Theme Sync & Cmd+K Command Palette
   9 Calm Routes: Overview, Zoe AI, Ablation + GEM, Labs, Papers, Portfolio, Downloads, Checksums, Atelier
   Indexes All 33 Site Routes Across Flagship Platform (9), Engineering Labs (22) & Creative Atelier (7)
   100% Vanilla JS | Strict CSP 'self' | Zero External CDNs | Cache: ?v=zoe64
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var VELLUM_THEME_COLOR = "#FAF9F6";
  var NOCTURNAL_THEME_COLOR = "#09090B";

  function detectRootPrefix() {
    var script = document.currentScript || (typeof document.querySelector === "function" ? document.querySelector('script[src*="split-system.js"]') : null);
    var src = script && typeof script.getAttribute === "function" ? (script.getAttribute("src") || "") : "";
    if (src.indexOf("../") === 0) {
      return "../";
    }
    return "./";
  }

  var ROOT = detectRootPrefix();

  var DESKTOP_NAV_ITEMS = [
    { slug: "home", label: "Overview", path: "index.html", desc: "Nuclide Research platform overview, 3-tab product proof stage & open editions" },
    { slug: "zoe", label: "Zoe AI", path: "zoe/index.html", desc: "Offline Zoe conversation room, Creative Director bench & Answer / Ask / Abstain firewall" },
    { slug: "ablation", label: "Ablation + GEM", path: "ablation/index.html", desc: "37+ ISA static & Z3 symbolic binary analysis workbench and 300-DPI GEM Spatial IR" },
    { slug: "labs", label: "Labs", path: "labs/index.html", desc: "20 interactive browser tools plus all 1,009 repositories, modules, analyzers & verification suites" },
    { slug: "papers", label: "Papers", path: "papers/index.html", desc: "12 open-access technical monographs by Nicholas Michael Kloster with BibTeX & live benches" },
    { slug: "portfolio", label: "Portfolio", path: "portfolio/index.html", desc: "Nicholas Michael Kloster engineering portfolio: 6 assigned CVEs, SafeConvert & hiring dossier" },
    { slug: "downloads", label: "Downloads", path: "downloads/index.html", desc: "Download Ablation + GEM (Linux/macOS/Windows/.whl), bootable Zoe-GEM UEFI OS ISOs, Zoe Frontier OS, Zoe Desktop & Android, Books I-XV & 12 papers" },
    { slug: "buy", label: "Checksums", path: "buy/index.html", desc: "Open platform editions, Setup Commands & SHA-384 Merkle integrity manifest" },
    { slug: "atelier", label: "Atelier", path: "atelier/index.html", isAtelier: true, desc: "The Nuclide Atelier: 5 interactive canvas exhibitions & 15 antique botanical woodcuts" }
  ];

  var MOBILE_NAV_ITEMS = [
    { slug: "home", label: "Overview", sub: "Platform overview, live 3-tab proof stage & open architecture brief", href: "index.html" },
    { slug: "zoe", label: "Zoe AI", sub: "Offline multi-turn research partner, Creative Director & Answer / Ask / Abstain gate", href: "zoe/index.html" },
    { slug: "ablation", label: "Ablation + GEM", sub: "37+ ISA static & symbolic binary analysis, CellGemma & 300-DPI Spatial IR", href: "ablation/index.html" },
    { slug: "labs", label: "Engineering Labs (20 + 1,009)", sub: "20 interactive browser tools plus all 1,009 repositories, modules, papers & analyzers", href: "labs/index.html" },
    { slug: "papers", label: "Research Papers (12)", sub: "12 open-access technical monographs by Nicholas Michael Kloster with BibTeX & live benches", href: "papers/index.html" },
    { slug: "portfolio", label: "Founder Portfolio & CVEs", sub: "Nicholas Michael Kloster: 6 assigned CVEs, CISA ICS advisory, SafeConvert & hiring dossier", href: "portfolio/index.html" },
    { slug: "downloads", label: "Downloads & OS Images", sub: "Install Ablation + GEM, bootable Zoe-GEM UEFI OS (.iso), Frontier OS, Zoe Desktop/Android & 30 source repos", href: "downloads/index.html" },
    { slug: "values", label: "Trust & Constitution", sub: "No Deception pledge, 4-gate Epistemic Firewall & 7 constitutional invariants", href: "values/index.html" },
    { slug: "buy", label: "Editions & Checksums", sub: "Open platform editions, environment manifest generator & SHA-384 Merkle checksums", href: "buy/index.html" },
    { slug: "atelier", label: "The Nuclide Atelier", sub: "5 full-screen interactive art exhibitions & 15 antique botanical woodcuts", href: "atelier/index.html" }
  ];

  /* Group 1: Flagship Routes (9 Core Product & Research Pages) */
  var FLAGSHIP_ITEMS = [
    {
      slug: "home",
      routeKey: "index.html",
      title: "Overview: Nuclide Research",
      sub: "Software and hardware that prove what they know: 3-tab interactive proof stage, three flagship doors & open editions",
      badge: "OVERVIEW",
      href: "index.html",
      keywords: "home overview nuclide research platform zoe ablation autonomy binary proof github"
    },
    {
      slug: "zoe",
      routeKey: "zoe/index.html",
      title: "Zoe AI Conversation Room",
      sub: "Offline multi-turn research intelligence, Creative Director 10-law bench & Answer / Ask / Abstain gate",
      badge: "ZOE AI",
      href: "zoe/index.html",
      keywords: "zoe ai conversation room creative intelligence creative director answer ask abstain offline"
    },
    {
      slug: "ablation",
      routeKey: "ablation/index.html",
      title: "Ablation v3.0 + GEM Workbench",
      sub: "5-stage binary analysis pipeline across 37+ ISAs, Z3 path witnesses, CellGemma CFG min-cuts & 620 docs",
      badge: "ABLATION + GEM",
      href: "ablation/index.html",
      keywords: "ablation gem 37 isa binary analysis decompiler cellgemma z3 alt+m sarif"
    },
    {
      slug: "labs",
      routeKey: "labs/index.html",
      title: "Engineering Labs (20 Tools & All 1,009 Repositories and Tools)",
      sub: "Launch 20 interactive browser tools and search all 1,009 repositories, GEM 3.0 modules, Ablation analyzers & suites",
      badge: "20 + 1,009",
      href: "labs/index.html",
      keywords: "labs engineering directory 20 workbenches 1009 repositories tools studios kernels benchmarks index"
    },
    {
      slug: "papers",
      routeKey: "papers/index.html",
      title: "Research Papers & Technical Monographs (12)",
      sub: "12 open-access monographs by Nicholas Michael Kloster spanning binary verification, epistemic abstention, CAS & CNSA 2.0",
      badge: "12 PAPERS",
      href: "papers/index.html",
      keywords: "papers research monographs 12 open access nicholas michael kloster bibtex pie beam iff cas cnsa 2.0 abstention nr-2026"
    },
    {
      slug: "portfolio",
      routeKey: "portfolio/index.html",
      title: "Nicholas Michael Kloster: Engineering Portfolio",
      sub: "6 assigned CVEs (up to CVSS 9.0 Critical), CISA ICS advisory, SafeConvert bench, U.S. Army SSG & hiring dossier",
      badge: "PORTFOLIO \u00B7 6 CVES",
      href: "portfolio/index.html",
      keywords: "portfolio nicholas michael kloster founder cve cisa ics safeconvert hiring dossier cv resume ssg security binary verification"
    },
    {
      slug: "downloads",
      routeKey: "downloads/index.html",
      title: "Downloads: Ablation + GEM, GEM Operating Systems & Zoe",
      sub: "Install Ablation + GEM (Linux/macOS/Win/.whl), bootable Zoe-GEM UEFI x86_64 OS (.iso), Zoe Frontier OS, Zoe Desktop & Android, Books I-XV & 12 papers",
      badge: "INSTALL & OS",
      href: "downloads/index.html",
      keywords: "downloads installers ablation gem linux macos windows wheel forall.py zoe-gem-os iso uefi lts frontier os geos64 d64 zoe desktop android apk collected poems 12 papers 30 github"
    },
    {
      slug: "values",
      routeKey: "values/index.html",
      title: "Trust, Zero-Trust Stack & Constitution",
      sub: "10 Constitutional Articles, 4-gate Epistemic Firewall, fail-closed binary fence & 7 non-negotiable invariants",
      badge: "TRUST",
      href: "values/index.html",
      keywords: "trust values no deception constitution epistemic firewall zero-trust invariants"
    },
    {
      slug: "buy",
      routeKey: "buy/index.html",
      title: "Open Editions, Setup & SHA-384 Integrity Manifest",
      sub: "Live SHA-384 Merkle manifest, SHA256SUMS.site checksums, environment manifest builder & open platform editions",
      badge: "CHECKSUMS",
      href: "buy/index.html",
      keywords: "checksums editions setup environment manifest github sha256 sha384 merkle integrity"
    }
  ];

  /* Group 2: Creative Atelier (6 Dedicated Art & Interactive Cinema Routes) */
  var ATELIER_ITEMS = [
    {
      slug: "atelier",
      routeKey: "atelier/index.html",
      title: "The Nuclide Atelier (Gallery Hub)",
      sub: "4,800-particle point-cloud cinema sculpture & curated gateway to all 5 interactive exhibitions",
      badge: "ATELIER HUB",
      href: "atelier/index.html",
      keywords: "atelier art gallery point cloud particles cinema exhibitions roses portrait"
    },
    {
      slug: "atelier-sovereign",
      routeKey: "atelier-sovereign/index.html",
      title: "No. 01 \u00B7 The Sovereign",
      sub: "Interactive cursor-tear chiaroscuro canvas revealing Ti-6Al-4V kinematics & proof geometry across four reigns",
      badge: "EXHIBITION 01",
      href: "atelier-sovereign/index.html",
      keywords: "atelier sovereign exhibition 01 cursor tear chiaroscuro four reigns alloy lattice"
    },
    {
      slug: "atelier-lens",
      routeKey: "atelier-lens/index.html",
      title: "No. 02 \u00B7 The Lens",
      sub: "Mineral Teal procedural halftone tall-scroll with 2.2x / 3.5x circular optical magnifier loupe",
      badge: "EXHIBITION 02",
      href: "atelier-lens/index.html",
      keywords: "atelier lens exhibition 02 mineral teal halftone optical loupe magnifier copperplate"
    },
    {
      slug: "atelier-forms",
      routeKey: "atelier-forms/index.html",
      title: "No. 03 \u00B7 Five Forms",
      sub: "Five-state shader metamorphosis stage morphing stone, mineral halftone, capsules, glitch & wireframe",
      badge: "EXHIBITION 03",
      href: "atelier-forms/index.html",
      keywords: "atelier five forms exhibition 03 shader metamorphosis prisms roses capsules wireframe"
    },
    {
      slug: "atelier-vigil",
      routeKey: "atelier-vigil/index.html",
      title: "No. 04 \u00B7 The Vigil",
      sub: "Five-watch nocturnal journey with procedural candlelight cursor torch, 9-Sister star map & living ASCII portrait",
      badge: "EXHIBITION 04",
      href: "atelier-vigil/index.html",
      keywords: "atelier vigil exhibition 04 candlelight torch 9 sisters constellation star sky ascii portrait"
    },
    {
      slug: "atelier-woodcuts",
      routeKey: "atelier-woodcuts/index.html",
      title: "No. 05 \u00B7 Flora & Mineral (15 Woodcuts)",
      sub: "Kinetic 60/30/10 specimen deck, copperplate split-curtain, halftone studio & all 15 antique botanical woodcuts",
      badge: "15 WOODCUTS",
      href: "atelier-woodcuts/index.html",
      keywords: "atelier woodcuts flora mineral 15 botanical emblems fleurons plates 4039 4100 halftone bento"
    },
    {
      slug: "collected-poems",
      routeKey: "collected-poems/index.html",
      title: "Collected Poems (Books I-XV, 1,017 Poems)",
      sub: "All 15 chronological notebooks (2010-2016: 1,017 poems, 93,904 words, 9,242 unique word types) with lexical stats",
      badge: "1,017 POEMS",
      href: "collected-poems/index.html",
      keywords: "collected poems books i xv 1017 poems 93904 words 9242 word types notebooks literary archive"
    }
  ];

  /* Group 3: Engineering Labs (Verified Studios, Calculators, All 1,009 Items & Sub-Benches) */
  var LABS_ITEMS = [
    {
      slug: "complete-arsenal",
      routeKey: "labs/index.html#complete-arsenal",
      title: "All 1,009 Repositories and Tools",
      sub: "Search and filter 30 public GitHub repos, 33 studios, 68 systems, 49 components, 56 papers, 220 GEM modules & 432 analyzers",
      badge: "1,009 ITEMS",
      href: "labs/index.html#complete-arsenal",
      keywords: "all 1009 repositories and tools 30 public github repos gem modules ablation analyzers verification suites"
    },
    {
      slug: "word-uniqueness",
      routeKey: "word-uniqueness/index.html",
      title: "Word Uniqueness Calculator",
      sub: "Score any draft from 0 to 100 across vocabulary breadth, surprise balance, progression, line cadence & A/B draft differences",
      badge: "WORD UNIQUENESS",
      href: "word-uniqueness/index.html",
      keywords: "word uniqueness calculator lexical variety surprise progression cadence ab draft comparison 93904 words"
    },
    {
      slug: "ablation-v3",
      routeKey: "ablation-v3/index.html",
      title: "Ablation v3.0 + GEM Interactive Portal",
      sub: "Stripped firmware walkthrough, 4-layer noise-ablation funnel, 69-module L0-L7 atlas & ZoeSafetyNet DLP tester",
      badge: "ABLATION V3",
      href: "ablation-v3/index.html",
      keywords: "ablation v3 portal stripped firmware 37 isa 69 modules zoesafetynet dlp sarif"
    },
    {
      slug: "autonomy-lab",
      routeKey: "autonomy-lab/index.html",
      title: "Zoe Swellmark Autonomy Lab",
      sub: "5 normalized layer-cake evaluation rulers, Multi-Backend Arena & Behavioral Tomography Scanner",
      badge: "AUTONOMY LAB",
      href: "autonomy-lab/index.html",
      keywords: "autonomy lab swellmark normalized rulers behavioral tomography scanner arena"
    },
    {
      slug: "slides",
      routeKey: "slides/index.html",
      title: "9 Slide Decks Across 8 Research Areas",
      sub: "Interactive 9-deck slide viewer across 8 scientific and computing areas (60 slides)",
      badge: "9 DECKS \u00B7 60 SLIDES",
      href: "slides/index.html",
      keywords: "slides decks 8 research areas algorithms biology geometry optics papers"
    },
    {
      slug: "tomography-arena",
      routeKey: "tomography-arena/index.html",
      title: "Tomography Arena & 6-World Ruler",
      sub: "53/53 pytest verified 6-world ruler, formal theorem verifiers, 8-axis trait lab & playable 8x8 draughts",
      badge: "53/53 PYTEST",
      href: "tomography-arena/index.html",
      keywords: "tomography arena 6-world ruler theorem verifier 8x8 draughts resonance parity 53/53"
    },
    {
      slug: "poetic-resonance",
      routeKey: "poetic-resonance/index.html",
      title: "Line Cadence & Meter Analyzer",
      sub: "Gate 1 7/7 + 16/16 JS + 12/12 Rust verified bandpass creativity optimization & clean-room resonance",
      badge: "GATE 1 + RUST",
      href: "poetic-resonance/index.html",
      keywords: "Line Cadence & Meter bandpass swellmark gate 1 js rust parity"
    },
    {
      slug: "gam1-biomechanics",
      routeKey: "gam1-biomechanics/index.html",
      title: "GAM-1 Biomechanics & Spatial Bench",
      sub: "88/88 pytest + ASan/UBSan verified deterministic biomechanics & structural bounds (< 1e-12 parity)",
      badge: "88/88 PYTEST",
      href: "gam1-biomechanics/index.html",
      keywords: "gam-1 gam1 biomechanics spatial kinematics asan ubsan sanitizer 88/88"
    },
    {
      slug: "edge-stack",
      routeKey: "edge-stack/index.html",
      title: "C++/C99/Rust Multi-Language Edge Stack",
      sub: "36/36 pytest + 13/13 Rust verified native C99/C++17/Rust reference kernels (< 1e-12 parity)",
      badge: "C++/C99/RUST",
      href: "edge-stack/index.html",
      keywords: "edge stack cpp c++ c99 c++17 rust abi parity 36/36 13/13"
    },
    {
      slug: "am1-vessel",
      routeKey: "am1-vessel/index.html",
      title: "AM-1 Physical Vessel Studio",
      sub: "4/4 CTest verified 5-tab physical vessel studio with LED bezel, 300s FDR rewind & CAN/UDP decoder",
      badge: "4/4 CTEST",
      href: "am1-vessel/index.html",
      keywords: "am-1 am1 vessel studio ctest led fdr therapy arcade universal dock can udp 4/4"
    },
    {
      slug: "autonomy64",
      routeKey: "autonomy64/index.html",
      title: "Autonomy Console 64 Studio",
      sub: "61/61 pytest + .D64 verified 40x25 PETSCII CRT, live $C000 6502 VM stepper & Serial Bridge",
      badge: "61/61 PYTEST",
      href: "autonomy64/index.html",
      keywords: "autonomy64 c64 6502 petscii crt d64 universal dock serial bridge 61/61"
    },
    {
      slug: "universal-kernel",
      routeKey: "universal-kernel/index.html",
      title: "Universal Kernel 4-Device Lockstep",
      sub: "18/18 pytest + 6-runtime 0-ULP bit-exact parity across iPhone SwiftUI, Android, Desktop & C64 CRT",
      badge: "0-ULP 6-RUNTIME",
      href: "universal-kernel/index.html",
      keywords: "universal kernel lockstep 4-device 0-ulp c99 c++17 rust jvm js python 18/18"
    },
    {
      slug: "gem1986",
      routeKey: "gem1986/index.html",
      title: "DRI GEM (1986) Autonomy Workstation",
      sub: "25/25 pytest + ASan/UBSan + 116 fuzz vectors: Digital Research GEM desktop & 2x2 dither telemetry",
      badge: "25/25 PYTEST",
      href: "gem1986/index.html",
      keywords: "gem1986 dri gem 1986 sm124 dither aes window subj07 asan ubsan fuzz 25/25"
    },
    {
      slug: "blueprint",
      routeKey: "blueprint/index.html",
      title: "Collaborative Blueprint & 4-Form Architecture",
      sub: "26/26 pytest verified master blueprint unifying Zoe Box, Zoe Studio, Zoe Kernel & Zoe 64 + linter",
      badge: "26/26 PYTEST",
      href: "blueprint/index.html",
      keywords: "blueprint 4-form zoe box studio kernel 64 constitutional linter 26/26"
    },
    {
      slug: "zoe-identity",
      routeKey: "zoe-identity/index.html",
      title: "Her Name Is Zoe Identity Guide",
      sub: "CTest 0-warn + 10/10 pytest verified identity & language guide, 3 concentric circles & Day-One replay",
      badge: "10/10 PYTEST",
      href: "zoe-identity/index.html",
      keywords: "zoe identity day1 concentric circles verification ctest 10/10"
    },
    {
      slug: "unified-architecture",
      routeKey: "unified-architecture/index.html",
      title: "Unified Architecture Hub",
      sub: "3 public front doors, route inventory, 5-embodiment simulator & read-only hardware index",
      badge: "ARCHITECTURE",
      href: "unified-architecture/index.html",
      keywords: "unified architecture hub front doors embodiments hardware mz-01 aza read-only browser preview"
    },
    {
      slug: "research-universe",
      routeKey: "research-universe/index.html",
      title: "Zoe Research Universe & 24 Monographs",
      sub: "24 monographs across 8 domains, Answer/Ask/Abstain explorer, 9 Sisters Honeycomb & Constitution",
      badge: "24 MONOGRAPHS",
      href: "research-universe/index.html",
      keywords: "research universe papers archive 24 monographs 8 domains 9 sisters honeycomb"
    },
    {
      slug: "aza-studio-v3",
      routeKey: "aza-studio-v3/index.html",
      title: "Zoe AZA Unified Studio v3.0 Workbench",
      sub: "7-tab Creative & Embodied studio: Poetic Atelier, 8x8 Draughts, GAM-1/AM-1 lockstep & 8-check gauntlet",
      badge: "AZA STUDIO V3",
      href: "aza-studio-v3/index.html",
      keywords: "aza studio v3 unified workbench 7 tabs draughts gam-1 am-1 gem spatial ir selftest"
    },
    {
      slug: "honeycomb-council",
      routeKey: "unified-architecture/index.html#honeycomb-council",
      title: "9-Sister Honeycomb Council & Hex Router",
      sub: "Flat-topped axial hexagonal lattice plotting all 9 Sisters around Zoe (0, 0) with 4 Council Presets",
      badge: "9 SISTERS \u00B7 HEX",
      href: "unified-architecture/index.html#honeycomb-council",
      keywords: "9 sisters honeycomb council hex router zoe gemma tosi mono tetra eliza sage flora lumen"
    },
    {
      slug: "consensus-bridge",
      routeKey: "unified-architecture/index.html#consensus-bridge",
      title: "Dual-Model Consensus Bridge",
      sub: "71/71 verified Dual-Model Consensus Bridge with SHA-384 receipts, Orchid Lens & 26/26 Embed Readiness",
      badge: "71/71 + 26/26",
      href: "unified-architecture/index.html#consensus-bridge",
      keywords: "dual-model consensus bridge sha-384 orchid lens embed readiness 71/71 26/26"
    },
    {
      slug: "director-bench",
      routeKey: "zoe/index.html#zoeDirectorReview",
      title: "Zoe Swellmark Creative Director Bench",
      sub: "10 Design Laws evaluator, 4-Part Critique Triage Matrix, 3-Mode Density Dial & Hype-Qualifier Linter",
      badge: "10 DESIGN LAWS",
      href: "zoe/index.html#zoeDirectorReview",
      keywords: "zoe swellmark creative director 10 design laws critique density dial linter"
    },
    {
      slug: "integrity-checksums",
      routeKey: "buy/index.html#downloads",
      title: "SHA-384 Merkle & Integrity Checksums",
      sub: "Live SHA-256/SHA-384 verification manifest and offline SHA256SUMS.site audit instructions",
      badge: "SHA-384 MERKLE",
      href: "buy/index.html#downloads",
      keywords: "checksums sha256 sha384 merkle integrity manifest reseal"
    }
  ];

  var DEFAULT_EXTRA_SEARCH_ENTRIES = [
    {
      title: "Nicholas Michael Kloster: Principal Security, Binary Verification & AI Systems Portfolio",
      sub: "Founder of Nuclide Research, discoverer of 6 assigned CVEs (up to CVSS 9.0 Critical) & CISA ICS Advisory ICSA-25-140-11, U.S. Army Staff Sergeant veteran",
      badge: "PORTFOLIO",
      href: "portfolio/index.html",
      keywords: "nicholas michael kloster founder portfolio @nicholasplus @zellkernel @nuclideresearch @creative.intel github ssg combat veteran"
    },
    {
      title: "6 Assigned CVEs, CISA ICS Advisory & 4 Vendor Hardening Credits",
      sub: "Coordinated disclosures: CVE-2026-76420 (CVSS 9.0 Critical), CVE-2025-4364 (ICSA-25-140-11, CVSS 8.7), CVE-2026-76412, CVE-2026-76413, CVE-2026-76447 & CVE-2026-20241",
      badge: "6 CVES \u00B7 CISA ICS",
      href: "portfolio/index.html#cve-record",
      keywords: "cve-2026-76420 cve-2025-4364 icsa-25-140-11 cve-2026-76412 cve-2026-76413 cve-2026-76447 cve-2026-20241 cisco secure fmc cisco ise cisco psirt cisa ics"
    },
    {
      title: "SafeConvert: Zero-Footprint Cover Converter & Instant-Wipe Safety Bench",
      sub: "Offline WebCrypto PBKDF2-SHA256 + AES-256-GCM personal safety utility disguised as a precision unit converter with Escape quick reset",
      badge: "SAFECONVERT",
      href: "portfolio/index.html#safeconvert-bench",
      keywords: "safeconvert personal safety unit converter webcrypto pbkdf2 aes-256-gcm panic zeroize quick reset"
    },
    {
      title: "No Deception: Full Public Legal Record & Medium Security Write-Ups",
      sub: "Upfront U.S. DOJ public-record accountability disclosure alongside published Medium security studies (@zellkernel) and verified channels",
      badge: "PUBLIC RECORD",
      href: "portfolio/index.html#public-record",
      keywords: "no deception public record accountability medium @zellkernel @nicholasplus justice.gov authorization-first"
    },
    {
      title: "1-Click Recruiter & Hiring Committee Dossier Generator",
      sub: "Client-side plain-text CV dossier and structured JSON capability manifest builder across Vulnerability, AI Safety, Systems & ICS tracks",
      badge: "HIRING DOSSIER",
      href: "portfolio/index.html#hiring-packet",
      keywords: "hiring dossier recruiter cv resume packet json interview nicholas michael kloster principal staff engineer"
    },
    {
      title: "12 Open-Access Research Papers & Technical Monographs",
      sub: "Full monograph series NR-2026-01 to NR-2026-12 by Nicholas Michael Kloster with empirical benchmarks, preserved negative controls & BibTeX",
      badge: "12 MONOGRAPHS",
      href: "papers/index.html",
      keywords: "research papers 12 monographs whitepapers nicholas michael kloster nr-2026-01 nr-2026-12 open access bibtex"
    },
    {
      title: "Interactive 12-Paper Catalog, Archival Monograph Reader & BibTeX Desk",
      sub: "Filter and read all 12 papers covering spectral filtration, anytime sequential stopping, stripped PIE symbolic execution, BEAM IFF, lock-free CAS, trajectory safety & CNSA 2.0 CBOM",
      badge: "MONOGRAPH READER",
      href: "papers/index.html#monograph-bench",
      keywords: "monograph reader bibtex spectral filtration u-statistic sequential stopping stripped pie symbolic beam iff lock-free cas compliance cascade context isolation verification asymmetry cnsa 2.0 cbom 0-ulp scheimpflug"
    },
    {
      title: "9-Sister Honeycomb Council & Hex Router",
      sub: "Flat-topped axial hexagonal lattice plotting all 9 Sisters around Zoe (0, 0) with 4 deterministic Council Presets",
      badge: "9 SISTERS \u00B7 HEX",
      href: "unified-architecture/index.html#honeycomb-council",
      keywords: "9 sisters honeycomb council hex router zoe gemma tosi mono tetra eliza sage flora lumen"
    },
    {
      title: "Dual-Model Consensus Bridge & Workspace Readiness",
      sub: "71/71 verified Dual-Model Consensus Bridge with SHA-384 receipts, Orchid Lens & 26/26 Single-File Embed Readiness",
      badge: "71/71 + 26/26",
      href: "unified-architecture/index.html#consensus-bridge",
      keywords: "dual-model consensus bridge sha-384 orchid lens embed readiness 71/71 26/26"
    },
    {
      title: "All 1,009 Repositories and Tools",
      sub: "Search and filter all 1,009 Nuclide repositories, browser studios, systems, papers, CLI utilities, GEM 3.0 modules, and Ablation analyzers (36 per page)",
      badge: "1,009 ITEMS",
      href: "labs/index.html#complete-arsenal",
      keywords: "all 1009 repositories and tools 30 public github repos gem 3.0 modules ablation analyzers verification suites"
    },
    {
      title: "Downloads: Ablation + GEM, Bootable GEM Operating Systems & Zoe Desktop",
      sub: "One-click installers for Ablation v2.95.0 + GEM, bootable Zoe-GEM UEFI OS (.iso), Zoe Frontier OS, Zoe Desktop & Android, Books I-XV, and 12 technical papers",
      badge: "INSTALL & OS",
      href: "downloads/index.html#flagship-installers",
      keywords: "downloads ablation gem forall.py zoe-gem-os.iso zoe-gem-os-lts.iso frontier os geos64 zoe desktop android apk"
    },
    {
      title: "Word Uniqueness Calculator",
      sub: "Score any draft from 0 to 100 across vocabulary breadth, surprise balance, progression, line cadence, and A/B draft differences",
      badge: "WORD UNIQUENESS",
      href: "word-uniqueness/index.html",
      keywords: "word uniqueness calculator lexical variety surprise progression cadence ab draft comparison"
    },
    {
      title: "Collected Poems (Books I-XV, 1,017 Poems)",
      sub: "Complete 2010-2016 notebook archive (15 books, 1,017 poems, 93,904 words, 9,242 unique word types) with verbatim spacing",
      badge: "1,017 POEMS",
      href: "collected-poems/index.html",
      keywords: "collected poems books i xv 1017 poems 93904 words 9242 types notebooks archive"
    }
  ];

  var EXTRA_SEARCH_ENTRIES = DEFAULT_EXTRA_SEARCH_ENTRIES.slice();
  var searchIndexLoaded = false;
  var searchIndexCallbacks = [];

  function loadSearchIndex(onReady) {
    if (typeof onReady === "function") {
      searchIndexCallbacks.push(onReady);
    }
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
          EXTRA_SEARCH_ENTRIES = payload.entries.concat(DEFAULT_EXTRA_SEARCH_ENTRIES);
        }
        var pending = searchIndexCallbacks.slice();
        searchIndexCallbacks = [];
        for (var c = 0; c < pending.length; c += 1) {
          try {
            pending[c]();
          } catch (_cbErr) {
            // Ignore callback errors
          }
        }
      })
      .catch(function () {});
  }

  function detectCurrentRouteInfo() {
    var path = (window.location && window.location.pathname) ? window.location.pathname : "";
    if (
      path.indexOf("/atelier/") !== -1 ||
      path.indexOf("/atelier-sovereign/") !== -1 ||
      path.indexOf("/atelier-lens/") !== -1 ||
      path.indexOf("/atelier-forms/") !== -1 ||
      path.indexOf("/atelier-vigil/") !== -1 ||
      path.indexOf("/atelier-woodcuts/") !== -1 ||
      path.indexOf("/collected-poems/") !== -1
    ) {
      var atelierSlugs = ["atelier-sovereign", "atelier-lens", "atelier-forms", "atelier-vigil", "atelier-woodcuts", "collected-poems", "atelier"];
      for (var a = 0; a < atelierSlugs.length; a += 1) {
        if (path.indexOf("/" + atelierSlugs[a] + "/") !== -1) {
          return { navSlug: "atelier", pageSlug: atelierSlugs[a] };
        }
      }
    }
    if (path.indexOf("/ablation-v3/") !== -1) {
      return { navSlug: "ablation", pageSlug: "ablation-v3" };
    }
    var directSlugs = ["zoe", "ablation", "labs", "papers", "portfolio", "downloads", "values", "buy"];
    for (var i = 0; i < directSlugs.length; i += 1) {
      if (path.indexOf("/" + directSlugs[i] + "/") !== -1) {
        return { navSlug: directSlugs[i], pageSlug: directSlugs[i] };
      }
    }
    var labSubSlugs = [
      "slides",
      "autonomy-lab",
      "tomography-arena",
      "poetic-resonance",
      "word-uniqueness",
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
    for (var j = 0; j < labSubSlugs.length; j += 1) {
      if (path.indexOf("/" + labSubSlugs[j] + "/") !== -1) {
        return { navSlug: "labs", pageSlug: labSubSlugs[j] };
      }
    }
    return { navSlug: "home", pageSlug: "home" };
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

  function buildHighlightedEl(tag, className, text, queryLower) {
    var el = makeEl(tag, className);
    var raw = text === undefined || text === null ? "" : String(text);
    if (!raw) {
      return el;
    }
    if (!queryLower) {
      el.textContent = raw;
      return el;
    }
    var lower = raw.toLowerCase();
    var qLen = queryLower.length;
    if (qLen === 0 || lower.length !== raw.length) {
      el.textContent = raw;
      return el;
    }
    var idx = lower.indexOf(queryLower);
    if (idx === -1) {
      el.textContent = raw;
      return el;
    }
    var cursor = 0;
    while (idx !== -1) {
      if (idx > cursor) {
        el.appendChild(document.createTextNode(raw.slice(cursor, idx)));
      }
      var mark = document.createElement("mark");
      mark.className = "ns-match-mark";
      mark.textContent = raw.slice(idx, idx + qLen);
      el.appendChild(mark);
      cursor = idx + qLen;
      idx = lower.indexOf(queryLower, cursor);
    }
    if (cursor < raw.length) {
      el.appendChild(document.createTextNode(raw.slice(cursor)));
    }
    return el;
  }

  function syncToggleButton(btn, normalized) {
    if (!btn || typeof btn.setAttribute !== "function") return;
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
    } else if (typeof btn.hasAttribute === "function" && (btn.hasAttribute("data-theme-toggle") || btn.id === "themeToggle" || btn.id === "nsThemeBtn")) {
      btn.textContent = isNocturnal ? "Light" : "Dark";
    }
  }

  function syncThemeVisuals(theme) {
    var normalized = theme === "vellum" ? "vellum" : "nocturnal";
    if (document.body) {
      document.body.setAttribute("data-theme", normalized);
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
    if (typeof document.getElementById === "function") {
      syncToggleButton(document.getElementById("themeToggle"), normalized);
      syncToggleButton(document.getElementById("nsThemeBtn"), normalized);
      var label = document.getElementById("themeToggleLabel");
      if (label) {
        label.textContent = normalized === "nocturnal" ? "Light" : "Dark";
      }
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
    if (window.ZoeTheme && typeof window.ZoeTheme.get === "function") {
      try {
        var saved = window.localStorage ? window.localStorage.getItem(THEME_STORAGE_KEY) : null;
        if (saved === "vellum" || saved === "nocturnal") {
          return saved;
        }
      } catch (_err) {
        // Ignore
      }
      return window.ZoeTheme.get();
    }
    try {
      var raw = window.localStorage ? window.localStorage.getItem(THEME_STORAGE_KEY) : null;
      return raw === "vellum" ? "vellum" : "nocturnal";
    } catch (_err2) {
      return "nocturnal";
    }
  }

  function setUnifiedTheme(theme) {
    var normalized = theme === "vellum" ? "vellum" : "nocturnal";
    if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
      return window.ZoeTheme.apply(normalized);
    }
    syncThemeVisuals(normalized);
    try {
      if (window.localStorage) {
        window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
      }
    } catch (_err) {
      // Ignore
    }
    try {
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalized } }));
      }
    } catch (_err2) {
      // Ignore
    }
    return normalized;
  }

  function isEditableTarget(el) {
    if (!el || typeof el !== "object") return false;
    var tag = String(el.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      return true;
    }
    if (el.isContentEditable) {
      return true;
    }
    if (typeof el.getAttribute === "function" && el.getAttribute("contenteditable") === "true") {
      return true;
    }
    return false;
  }

  function mountSiteNavigation() {
    if (document.getElementById("nuclideSplitBar") || !document.body) {
      return;
    }
    var routeInfo = detectCurrentRouteInfo();
    var activeNavSlug = routeInfo.navSlug;
    var activePageSlug = routeInfo.pageSlug;
    document.body.classList.add("ns-split-ready");

    var currentTheme = readStoredTheme();
    syncThemeVisuals(currentTheme);

    var navBar = makeEl("nav", "ns-split-bar");
    navBar.id = "nuclideSplitBar";
    navBar.setAttribute("aria-label", "Primary site navigation");

    var inner = makeEl("div", "ns-bar-inner");

    /* 1. Left Brand Anchor: zoe-gem.svg (20x20) + Nuclide Research */
    var brandWrap = makeEl("div", "ns-brand-wrap");
    var homeLink = makeEl("a", "ns-home-pill");
    homeLink.href = ROOT + "index.html";
    var emblemImg = makeEl("img", "ns-brand-emblem");
    emblemImg.src = ROOT + "assets/zoe-gem.svg";
    emblemImg.alt = "";
    emblemImg.width = 20;
    emblemImg.height = 20;
    emblemImg.setAttribute("aria-hidden", "true");
    homeLink.appendChild(emblemImg);
    var brandText = makeEl("span", "ns-brand-text");
    brandText.appendChild(makeEl("span", "ns-brand-core", "Nuclide"));
    brandText.appendChild(makeEl("span", "ns-brand-sub", "Research"));
    homeLink.appendChild(brandText);
    if (activeNavSlug === "home") {
      homeLink.classList.add("is-current");
      homeLink.setAttribute("aria-current", "page");
    }
    brandWrap.appendChild(homeLink);

    /* 2. Center Desktop Navigation (9 Calm Routes) */
    var desktopNav = makeEl("div", "ns-desktop-nav");
    DESKTOP_NAV_ITEMS.forEach(function (item) {
      var a = makeEl("a", item.isAtelier ? "ns-link ns-link-atelier" : "ns-link");
      a.href = ROOT + item.path;
      if (item.isAtelier) {
        a.appendChild(makeEl("span", "ns-atelier-chip", item.label));
      } else {
        a.textContent = item.label;
      }
      if (item.desc) {
        a.title = item.desc;
      }
      if (item.slug === activeNavSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      desktopNav.appendChild(a);
    });

    /* 3. Right Quiet Utility Controls (Strictly 2 Controls on Desktop + Mobile Trigger) */
    var actionsWrap = makeEl("div", "ns-actions-wrap");

    var mapBtn = makeEl("button", "ns-map-btn ns-desktop-only");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");
    mapBtn.setAttribute("aria-label", "Search all 33 routes (Command+K)");
    mapBtn.appendChild(makeEl("span", "", "Search"));
    var kbdHint = makeEl("kbd", "ns-kbd-hint", "\u2318K");
    kbdHint.setAttribute("aria-hidden", "true");
    mapBtn.appendChild(kbdHint);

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

    actionsWrap.appendChild(mapBtn);
    actionsWrap.appendChild(barThemeBtn);
    actionsWrap.appendChild(mobileMenuBtn);

    inner.appendChild(brandWrap);
    inner.appendChild(desktopNav);
    inner.appendChild(actionsWrap);
    navBar.appendChild(inner);

    /* 4. Mobile Slide-Down Sheet (10 Calm Routes + 2 Quiet Utilities) */
    var mobilePanel = makeEl("div", "ns-mobile-panel");
    mobilePanel.id = "nsMobileMenuPanel";
    mobilePanel.hidden = true;
    mobilePanel.setAttribute("role", "group");
    mobilePanel.setAttribute("aria-label", "Mobile navigation menu");

    var mobileList = makeEl("div", "ns-mobile-list");
    MOBILE_NAV_ITEMS.forEach(function (item) {
      var mLink = makeEl("a", "ns-mobile-item");
      mLink.href = ROOT + item.href;
      if (item.slug === activeNavSlug) {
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
    var mobileDirBtn = makeEl("button", "ns-mobile-util-btn", "Search \u00B7 33 Routes");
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

    mobileUtils.appendChild(mobileDirBtn);
    mobileUtils.appendChild(mobileThemeBtn);
    mobilePanel.appendChild(mobileUtils);
    navBar.appendChild(mobilePanel);

    /* 5. Cmd+K Command Palette & 33-Route Directory (#nuclideSplitDrawer) */
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var titleRow = makeEl("div", "ns-drawer-title-row");
    var titleGroup = makeEl("div", "ns-drawer-title-group");
    var dTitle = makeEl("h2", "ns-drawer-title", "Command Palette \u00B7 All 33 Site Routes");
    dTitle.id = "nsDrawerTitle";
    var countBadge = makeEl("span", "ns-drawer-count", "33 of 33 routes");
    countBadge.id = "nsDrawerCount";
    countBadge.setAttribute("aria-live", "polite");
    countBadge.setAttribute("aria-atomic", "true");
    titleGroup.appendChild(dTitle);
    titleGroup.appendChild(countBadge);
    var dHint = makeEl("p", "ns-drawer-hint", "\u2191\u2193 Navigate \u00B7 Enter Open \u00B7 Esc Close");
    titleRow.appendChild(titleGroup);
    titleRow.appendChild(dHint);

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Jump to Zoe AI, Ablation + GEM, Downloads, 1,009 Tools, Papers, Portfolio, Poems, or Atelier...";
    searchIn.setAttribute("aria-label", "Search all 33 Nuclide Research routes");

    var clearBtn = makeEl("button", "ns-drawer-clear", "Clear");
    clearBtn.type = "button";
    clearBtn.id = "nsDrawerClear";
    clearBtn.hidden = true;
    clearBtn.setAttribute("aria-label", "Clear search query");

    var closeBtn = makeEl("button", "ns-drawer-close", "Esc");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close command palette");
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(clearBtn);
    ctrlWrap.appendChild(closeBtn);

    var pillsWrap = makeEl("div", "ns-drawer-pills");
    pillsWrap.setAttribute("role", "group");
    pillsWrap.setAttribute("aria-label", "Filter routes by category");
    var CATEGORY_PILLS = [
      { key: "all", label: "All (33)" },
      { key: "flagship", label: "Flagship (9)" },
      { key: "labs", label: "Engineering Labs (22)" },
      { key: "atelier", label: "Atelier (7)" }
    ];
    var activeCategory = "all";
    var categoryButtons = [];

    function syncCategoryPills() {
      for (var p = 0; p < categoryButtons.length; p += 1) {
        var pillBtn = categoryButtons[p];
        var isMatch = pillBtn.getAttribute("data-drawer-cat") === activeCategory;
        pillBtn.classList.toggle("is-active", isMatch);
        pillBtn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      }
    }

    CATEGORY_PILLS.forEach(function (cat) {
      var pillBtn = makeEl("button", cat.key === "all" ? "ns-cat-pill is-active" : "ns-cat-pill", cat.label);
      pillBtn.type = "button";
      pillBtn.setAttribute("data-drawer-cat", cat.key);
      pillBtn.setAttribute("aria-pressed", cat.key === "all" ? "true" : "false");
      pillBtn.addEventListener("click", function () {
        activeCategory = cat.key;
        syncCategoryPills();
        renderDirectory(searchIn.value);
      });
      categoryButtons.push(pillBtn);
      pillsWrap.appendChild(pillBtn);
    });

    topRow.appendChild(titleRow);
    topRow.appendChild(ctrlWrap);
    topRow.appendChild(pillsWrap);

    var emptyNotice = makeEl("p", "ns-drawer-empty", "No matching routes found. Clear the filter or select All (33) to browse all 33 routes.");
    emptyNotice.hidden = true;
    emptyNotice.setAttribute("role", "status");
    emptyNotice.setAttribute("aria-live", "polite");

    var drawerBody = makeEl("div", "ns-drawer-body");
    drawerBody.id = "nsDrawerBody";

    var cols = makeEl("div", "ns-drawer-columns");

    var colL = makeEl("div", "ns-col");

    var secFlagship = makeEl("div", "ns-area-group ns-area-flagship");
    secFlagship.appendChild(makeEl("p", "ns-col-kicker", "01 \u00B7 Flagship Platform"));
    secFlagship.appendChild(makeEl("h3", "ns-col-heading", "Flagship Platform (9)"));
    secFlagship.appendChild(makeEl("p", "ns-col-lead", "Nuclide Research overview, Zoe AI, Ablation + GEM, 20 browser tools, 12 technical papers, founder portfolio, Downloads center, Zero-Trust governance, and SHA-384 checksums."));
    var listFlagship = makeEl("div", "ns-card-list");
    secFlagship.appendChild(listFlagship);

    var secAtelier = makeEl("div", "ns-area-group ns-area-atelier");
    secAtelier.appendChild(makeEl("p", "ns-col-kicker ns-col-kicker-atelier", "03 \u00B7 Dedicated Art Wing"));
    secAtelier.appendChild(makeEl("h3", "ns-col-heading", "Creative Atelier (7)"));
    secAtelier.appendChild(makeEl("p", "ns-col-lead", "Point-cloud cinema, 5 playable canvas exhibitions, 15 antique botanical woodcuts, and Collected Poems (1,017 poems)."));
    var listAtelier = makeEl("div", "ns-card-list");
    secAtelier.appendChild(listAtelier);

    colL.appendChild(secFlagship);
    colL.appendChild(secAtelier);

    var colR = makeEl("div", "ns-col");
    var secLabs = makeEl("div", "ns-area-group ns-area-labs");
    secLabs.appendChild(makeEl("p", "ns-col-kicker", "02 \u00B7 Verified Studios & Benches"));
    secLabs.appendChild(makeEl("h3", "ns-col-heading", "Engineering Labs (20 Tools & 1,009 Items)"));
    secLabs.appendChild(makeEl("p", "ns-col-lead", "All 20 verified browser workbenches, the Word Uniqueness Calculator, and all 1,009 repositories, GEM 3.0 modules, and Ablation analyzers."));
    var listLabs = makeEl("div", "ns-card-list ns-card-list-scroll");
    secLabs.appendChild(listLabs);
    colR.appendChild(secLabs);

    cols.appendChild(colL);
    cols.appendChild(colR);
    drawerBody.appendChild(emptyNotice);
    drawerBody.appendChild(cols);
    dialog.appendChild(topRow);
    dialog.appendChild(drawerBody);
    backdrop.appendChild(dialog);

    var renderedCards = [];
    var activeKeyIdx = -1;

    function cleanRouteHref(href) {
      return String(href || "").replace(/^\.\//, "");
    }

    function classifyExtraHref(href) {
      var clean = cleanRouteHref(href);
      if (/^atelier/.test(clean) || /^collected-poems\//.test(clean)) {
        return "atelier";
      }
      if (
        clean === "index.html" ||
        /^index\.html#/.test(clean) ||
        /^zoe\/index\.html$/.test(clean) ||
        /^ablation\/index\.html$/.test(clean) ||
        /^labs\/index\.html$/.test(clean) ||
        /^papers\/index\.html/.test(clean) ||
        /^portfolio\/index\.html/.test(clean) ||
        /^downloads\/index\.html/.test(clean) ||
        /^values\/index\.html/.test(clean) ||
        /^buy\/index\.html$/.test(clean)
      ) {
        return "flagship";
      }
      return "labs";
    }

    function updateKeyHighlight() {
      for (var i = 0; i < renderedCards.length; i += 1) {
        renderedCards[i].classList.toggle("is-active-key", i === activeKeyIdx);
      }
      if (activeKeyIdx >= 0 && activeKeyIdx < renderedCards.length && typeof renderedCards[activeKeyIdx].scrollIntoView === "function") {
        renderedCards[activeKeyIdx].scrollIntoView({ block: "nearest" });
      }
    }

    function syncClearButton() {
      clearBtn.hidden = searchIn.value.trim().length === 0;
    }

    function renderDirectory(filterText) {
      var q = (filterText || "").trim().toLowerCase();
      syncClearButton();
      listFlagship.textContent = "";
      listAtelier.textContent = "";
      listLabs.textContent = "";
      renderedCards = [];
      activeKeyIdx = -1;
      var seenHrefs = Object.create(null);
      var allowFlagship = activeCategory === "all" || activeCategory === "flagship";
      var allowLabs = activeCategory === "all" || activeCategory === "labs";
      var allowAtelier = activeCategory === "all" || activeCategory === "atelier";

      function populate(targetList, items) {
        items.forEach(function (it) {
          var href = cleanRouteHref(it.href || "");
          if (!href || seenHrefs[href]) {
            return;
          }
          seenHrefs[href] = true;
          var subText = it.sub || it.summary || it.description || "";
          var hay = ((it.title || "") + " " + subText + " " + (it.badge || "") + " " + (it.keywords || "") + " " + href).toLowerCase();
          if (q && hay.indexOf(q) === -1) {
            return;
          }
          var card = makeEl("a", "ns-dir-item");
          card.href = ROOT + href;
          var isHere = Boolean(it.slug && it.slug === activePageSlug && href.indexOf("#") === -1);
          if (isHere) {
            card.classList.add("is-current");
            card.setAttribute("aria-current", "page");
          }
          var copyDiv = makeEl("div", "ns-dir-copy");
          copyDiv.appendChild(buildHighlightedEl("strong", "", it.title || href, q));
          copyDiv.appendChild(buildHighlightedEl("span", "ns-dir-sub", subText, q));
          var badgeSpan = makeEl("span", "ns-dir-badge", isHere ? "HERE" : (it.badge || "ROUTE"));
          card.appendChild(copyDiv);
          card.appendChild(badgeSpan);
          card.addEventListener("click", function () {
            closeDrawer(true);
          });
          targetList.appendChild(card);
          renderedCards.push(card);
        });
      }

      if (!q) {
        if (allowFlagship) populate(listFlagship, FLAGSHIP_ITEMS);
        if (allowLabs) populate(listLabs, LABS_ITEMS);
        if (allowAtelier) populate(listAtelier, ATELIER_ITEMS);
      } else {
        var extraFlagship = [];
        var extraLabs = [];
        var extraAtelier = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (e) {
          var bucket = classifyExtraHref(e.href);
          if (bucket === "atelier") extraAtelier.push(e);
          else if (bucket === "flagship") extraFlagship.push(e);
          else extraLabs.push(e);
        });
        if (allowFlagship) populate(listFlagship, FLAGSHIP_ITEMS.concat(extraFlagship));
        if (allowLabs) populate(listLabs, LABS_ITEMS.concat(extraLabs));
        if (allowAtelier) populate(listAtelier, ATELIER_ITEMS.concat(extraAtelier));
      }

      secFlagship.hidden = listFlagship.children.length === 0;
      secLabs.hidden = listLabs.children.length === 0;
      secAtelier.hidden = listAtelier.children.length === 0;
      colL.hidden = secFlagship.hidden && secAtelier.hidden;
      colR.hidden = secLabs.hidden;
      cols.hidden = colL.hidden && colR.hidden;
      cols.classList.toggle("is-single-col", Boolean(colL.hidden) !== Boolean(colR.hidden));
      emptyNotice.hidden = renderedCards.length > 0;

      if (!q && activeCategory === "all") {
        countBadge.textContent = "33 of 33 routes";
      } else {
        countBadge.textContent = renderedCards.length === 1 ? "1 match" : (renderedCards.length + " matches");
      }

      if (q && renderedCards.length > 0) {
        activeKeyIdx = 0;
        updateKeyHighlight();
      }
    }

    var lastFocusedBeforeDrawer = null;

    function isElementVisibleAndFocusable(el) {
      if (!el || typeof el.focus !== "function" || el.disabled) return false;
      if (el.hidden) return false;
      if (typeof el.closest === "function" && el.closest("[hidden]")) return false;
      if (typeof document.contains === "function" && !document.contains(el)) return false;
      if (typeof window.getComputedStyle === "function") {
        var cs = window.getComputedStyle(el);
        if (cs && (cs.display === "none" || cs.visibility === "hidden")) return false;
      }
      if (typeof el.getClientRects === "function" && el.getClientRects().length === 0) {
        return false;
      }
      return true;
    }

    function getDrawerFocusableElements() {
      if (typeof dialog.querySelectorAll !== "function") return [];
      var nodes = dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      var out = [];
      for (var i = 0; i < nodes.length; i += 1) {
        if (isElementVisibleAndFocusable(nodes[i])) {
          out.push(nodes[i]);
        }
      }
      return out;
    }

    function openMobileMenu() {
      closeDrawer(true);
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
      if (backdrop.hidden) {
        lastFocusedBeforeDrawer = document.activeElement || null;
      }
      closeMobileMenu();
      loadSearchIndex(function () {
        if (!backdrop.hidden && searchIn.value.trim()) {
          renderDirectory(searchIn.value);
        }
      });
      renderDirectory(searchIn.value);
      backdrop.hidden = false;
      if (document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.add("ns-modal-open");
      }
      mapBtn.setAttribute("aria-expanded", "true");
      drawerBody.scrollTop = 0;
      searchIn.focus();
    }

    function closeDrawer(skipFocusRestore) {
      if (document.documentElement && document.documentElement.classList) {
        document.documentElement.classList.remove("ns-modal-open");
      }
      if (backdrop.hidden) return;
      backdrop.hidden = true;
      mapBtn.setAttribute("aria-expanded", "false");
      var toRestore = lastFocusedBeforeDrawer;
      lastFocusedBeforeDrawer = null;
      if (skipFocusRestore === true) {
        return;
      }
      try {
        if (isElementVisibleAndFocusable(toRestore)) {
          toRestore.focus();
        } else if (isElementVisibleAndFocusable(mapBtn)) {
          mapBtn.focus();
        } else if (isElementVisibleAndFocusable(mobileMenuBtn)) {
          mobileMenuBtn.focus();
        }
      } catch (_err) {
        // Focus restoration unavailable
      }
    }

    mobileMenuBtn.addEventListener("click", function () {
      if (mobilePanel.hidden) openMobileMenu(); else closeMobileMenu();
    });
    mapBtn.addEventListener("click", function () {
      if (backdrop.hidden) openDrawer(); else closeDrawer(false);
    });
    clearBtn.addEventListener("click", function () {
      searchIn.value = "";
      renderDirectory("");
      drawerBody.scrollTop = 0;
      searchIn.focus();
    });
    closeBtn.addEventListener("click", function () {
      closeDrawer(false);
    });
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeDrawer(false);
    });
    searchIn.addEventListener("input", function () {
      renderDirectory(searchIn.value);
      drawerBody.scrollTop = 0;
    });
    searchIn.addEventListener("search", function () {
      renderDirectory(searchIn.value);
      drawerBody.scrollTop = 0;
    });
    searchIn.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown" && renderedCards.length > 0) {
        ev.preventDefault();
        activeKeyIdx = (activeKeyIdx + 1) % renderedCards.length;
        updateKeyHighlight();
      } else if (ev.key === "ArrowUp" && renderedCards.length > 0) {
        ev.preventDefault();
        activeKeyIdx = activeKeyIdx <= 0 ? renderedCards.length - 1 : activeKeyIdx - 1;
        updateKeyHighlight();
      } else if (ev.key === "Enter" && renderedCards.length > 0) {
        var idx = activeKeyIdx >= 0 ? activeKeyIdx : 0;
        var chosen = renderedCards[idx];
        if (chosen && chosen.href && window.location) {
          ev.preventDefault();
          closeDrawer(true);
          window.location.href = chosen.href;
        }
      }
    });

    document.addEventListener("keydown", function (ev) {
      var key = String(ev.key || "");
      if (key === "Tab" && !backdrop.hidden) {
        var focusables = getDrawerFocusableElements();
        if (focusables.length === 0) {
          ev.preventDefault();
          return;
        }
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        var activeEl = document.activeElement;
        var isInside = Boolean(activeEl && typeof dialog.contains === "function" && dialog.contains(activeEl));
        if (ev.shiftKey) {
          if (!isInside || activeEl === firstEl) {
            ev.preventDefault();
            lastEl.focus();
          }
        } else if (!isInside || activeEl === lastEl) {
          ev.preventDefault();
          firstEl.focus();
        }
        return;
      }
      if (key === "Escape") {
        if (!mobilePanel.hidden) closeMobileMenu();
        if (!backdrop.hidden) closeDrawer(false);
        return;
      }
      if ((ev.metaKey || ev.ctrlKey) && key.toLowerCase() === "k") {
        ev.preventDefault();
        if (backdrop.hidden) openDrawer(); else closeDrawer(false);
        return;
      }
      if (key === "/" && !ev.metaKey && !ev.ctrlKey && !ev.altKey && backdrop.hidden && !isEditableTarget(ev.target)) {
        ev.preventDefault();
        openDrawer();
      }
    });

    document.addEventListener("click", function (ev) {
      if (!mobilePanel.hidden && typeof navBar.contains === "function" && !navBar.contains(ev.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        syncThemeVisuals(next);
      }
    });

    var skipAnchor = typeof document.querySelector === "function"
      ? document.querySelector('a.skip-link[href="#main-content"], a.skip-link')
      : null;
    if (skipAnchor && skipAnchor.parentNode === document.body) {
      document.body.insertBefore(navBar, skipAnchor.nextSibling);
    } else {
      document.body.insertBefore(navBar, document.body.firstChild);
    }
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
    syncThemeVisuals(readStoredTheme());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSiteNavigation);
  } else {
    mountSiteNavigation();
  }
})();
