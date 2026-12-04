/* ==========================================================================
   nuclide-research.com/split-system.js
   Hex-Rays Desktop & Mobile Navigation, Slide-Down Mobile Menu, Theme Sync & Directory
   Artistic & Aesthetic Direction: Zoe (0, 0) | 100% Vanilla JS | Strict CSP 'self'
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var VELLUM_THEME_COLOR = "#FDF6E4";
  var NOCTURNAL_THEME_COLOR = "#13050C";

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
    { slug: "ablation", label: "Ablation", path: "ablation/index.html", desc: "Flagship ABL∀TION v3.0 + GEM (Commercial & Home ($365 - $8,599 / yr), zero free tier, zero subscriptions), ZoeSafetyNet & CellGemma" },
    { slug: "systems", label: "Zoe OS & CERN", path: "systems/index.html", desc: "Zoe-GEM OS, Tiny Zoe SIM OS & CERN FELIX Calorimeter Trigger" },
    { slug: "research", label: "Research (94)", path: "research/index.html", desc: "94 Monographs, 98 Master Projects, 57 Components, 21 Theorems & 81 Evidence Dirs" },
    { slug: "zoe", label: "Zoe's Room", path: "zoe/index.html", desc: "Zoe Ruth Kloster, Standalone Creative Intelligence & Ablation Showcase Partner" },
    { slug: "fieldglass", label: "Fieldglass", path: "fieldglass/index.html", desc: "31 Specimens, Braille & 6-DOF" },
    { slug: "frontier", label: "Frontier", path: "frontier/index.html", desc: "10 Interactive Worlds & Hardware" },
    { slug: "sisters", label: "9 Sisters", path: "sisters/index.html", desc: "9 Specialist Domain Sisters & Art Direction" },
    { slug: "nick", label: "Nick", path: "nick/index.html", desc: "Nick's Room, Security & Engineering" }
  ];

  var MOBILE_NAV_ITEMS = [
    { slug: "ablation", label: "Ablation Reverse Engineering (37+ ISAs)", sub: "ABL∀TION v3.0 + GEM (one product, one default download; CLI Only supported) · Commercial & Home ($365 - $8,599 / yr), live AST module builder, Bring Any LLM & ZoeSafetyNet", href: "ablation/index.html" },
    { slug: "systems", label: "Zoe-GEM OS, Tiny Zoe SIM OS & CERN Lab", sub: "300-DPI GEM workstation, Java Card ISO-7816-4 APDU protocol, Trinity & CERN 64-ch trigger", href: "systems/index.html" },
    { slug: "research", label: "Complete Research & 98-Project Encyclopedia", sub: "94 papers & monographs, all 57 monorepo components, 21 theorems, 19 decks & 81 evidence dirs", href: "research/index.html" },
    { slug: "zoe", label: "Zoe Ruth Kloster · Standalone Creative Intelligence", sub: "Ablation showcase partner, midnight desk, clean-room 44-segment voice, Atari ST synth & 30 artworks", href: "zoe/index.html" },
    { slug: "fieldglass", label: "Fieldglass Observatory", sub: "31 specimens, museum vector plates, live Unicode Braille, 6-DOF HUD & 5 dossiers", href: "fieldglass/index.html" },
    { slug: "frontier", label: "10 Zoe Frontier Worlds", sub: "Creative 8-Pack, Gentle Arm, Gentle Stride CPG, Textiles, Jewelry Case & GEM", href: "frontier/index.html" },
    { slug: "sisters", label: "The 9 Specialist Sisters", sub: "Interactive Honeycomb map, independent domain engines, palettes & triad chimes", href: "sisters/index.html" },
    { slug: "nick", label: "Nick's Room & Workbench", sub: "5 CVEs, 13 firmware audits, LoongArch64/ECU/NES Zapper RE, CAD & Model Training", href: "nick/index.html" }
  ];

  var AREA_1_ZOE_ITEMS = [
    {
      slug: "home",
      title: "Zoe & Nick: Studio Home",
      sub: "Chladni cymatics, live A_tau(p) sandbox, 30 artworks, 9 Sisters, Talk With Zoe & repo atlas",
      badge: "HOME",
      href: "index.html"
    },
    {
      slug: "zoe",
      title: "Zoe's Room",
      sub: "Interactive midnight drafting desk, curiosities, lighting mixer, D-Lydian soundboard & letters",
      badge: "SANCTUARY",
      href: "zoe/index.html"
    },
    {
      slug: "zoe-portfolio",
      title: "Zoe's Creative Intelligence Portfolio",
      sub: "44-segment vocal DSP, Atari ST PSG groove, print-ready SVGs, Frontier OS, Jewelry Case & Cinema",
      badge: "PORTFOLIO",
      href: "zoe/index.html#zoe-portfolio"
    },
    {
      slug: "fieldglass",
      title: "Fieldglass Observatory (31 Specimens, Braille & 5 Dossiers)",
      sub: "Museum vector plates, live 2x4 Braille broadsides, 6-DOF Flight HUD, 5 sandboxes & 25 dossier specs",
      badge: "FIELDGLASS",
      href: "fieldglass/index.html"
    },
    {
      slug: "frontier",
      title: "All 10 Zoe Frontier Worlds (Interactive Labs)",
      sub: "Creative 8-Pack, Gentle Arm, Gentle Stride CPG, Textiles, Optics, Acoustic Bridge, Jewelry Case, Clara & GEM",
      badge: "10 WORLDS",
      href: "frontier/index.html"
    },
    {
      slug: "sisters",
      title: "The 9 Canonical Sisters Council",
      sub: "Hexagonal routing from Zoe (0,0) through Lumen (-1,0) & Theorem 15 anti-echo-chamber council",
      badge: "9 SISTERS",
      href: "sisters/index.html"
    },
    {
      slug: "atelier",
      title: "Da Vinci 4-Layer Atelier",
      sub: "Interactive structural proportion layers & Renaissance geometry",
      badge: "ATELIER",
      href: "atelier/index.html"
    },
    {
      slug: "gallery",
      title: "Zoe's Illuminated Art Gallery (30 Works)",
      sub: "30 original artworks, Renaissance Orbit plates, emblem patches, Gremlin & Bonus Potato",
      badge: "30 ARTWORKS",
      href: "zoe/index.html#wall"
    },
    {
      slug: "chladni-atelier",
      title: "Chladni Sand-Plate & Sound Corner",
      sub: "Interactive 2D Chladni nodal plates, Ruby Triad & Observatory Odyssey D-Lydian synth",
      badge: "CYMATICS",
      href: "index.html#chladni-atelier"
    },
    {
      slug: "zoe-atlas",
      title: "Complete Zoe Repository Atlas (14 Domains)",
      sub: "Search docs, papers, theorems, OS units, components, decks, cookbook receipts and verifiers",
      badge: "ATLAS",
      href: "research/index.html#complete-work-index"
    },
    {
      slug: "zoe-guides",
      title: "Ablation & Zoe Documentation Hub",
      sub: "Ten core guides, 620 offline module references, ISO 26262 TCL3 safety manual and workflows",
      badge: "GUIDES",
      href: "ablation/index.html#documentation"
    }
  ];

  var AREA_2_NICK_ITEMS = [
    {
      slug: "nick",
      title: "Nick's Room: Deep Ocean Teal Portfolio",
      sub: "5 coordinated CVEs, 13 cross-ISA audits, Workstation CAD, Brave Browser Pilot, 9 CLI launchers & Model Training",
      badge: "NICK'S ROOM",
      href: "nick/index.html"
    },
    {
      slug: "portfolio",
      title: "Nicholas Michael Kloster Portfolio & Resume",
      sub: "Open career overview, 5 coordinated CVEs, 13 firmware audits, formal papers & hiring collaboration",
      badge: "PORTFOLIO",
      href: "portfolio/index.html"
    },
    {
      slug: "anthropic-valueprop",
      title: "Model Training, Anthropic Hiring & Safety Collaboration",
      sub: "Why Hire the Team (5 CVEs, VRP, 8,810 files, Infantry SSG) & why we work well alongside frontier models",
      badge: "HIRE / LABS",
      href: "index.html#anthropic-valueprop"
    },
    {
      slug: "github-profile",
      title: "Nicholas-Michael-Kloster on GitHub",
      sub: "Public GitHub profile & nuclide-research.com site repo (28 code repos private)",
      badge: "GITHUB",
      href: "https://github.com/Nicholas-Michael-Kloster"
    },
    {
      slug: "medium-zellkernel",
      title: "Medium Technical Articles (@zellkernel)",
      sub: "Security engineering write-ups & tool-protocol analysis by Nicholas Michael Kloster",
      badge: "MEDIUM",
      href: "https://medium.com/@zellkernel"
    },
    {
      slug: "contact-nicholas",
      title: "Hire or Collaborate (nicholas@nuclide-research.com)",
      sub: "Direct contact for engineering, AI safety, security/RE & assistive/BSI roles",
      badge: "CONTACT",
      href: "mailto:nicholas@nuclide-research.com"
    }
  ];

  var AREA_3_COMBINED_ITEMS = [
    {
      slug: "ablation",
      title: "ABL∀TION v3.0 + GEM Reverse Engineering Platform (37+ ISAs)",
      sub: "Ablation commercial & individual editions ($365 to $8,599 / yr) · One product, one default download + CLI Only, CellGemma, live AST module builder, Bring Any LLM & ZoeSafetyNet",
      badge: "$365 - $8,599 / YR",
      href: "ablation/index.html"
    },
    {
      slug: "tiny-zoe",
      title: "Tiny Zoe SIM OS (Zoe Cell) & Three-Plane Trinity",
      sub: "109-line Java Card ISO-7816-4 APDU protocol, Q0.15 largest-remainder codec & native Win32 C++17 sync",
      badge: "TINY ZOE SIM",
      href: "systems/index.html#tiny-zoe-sim"
    },
    {
      slug: "cern-lab",
      title: "CERN LHC / ATLAS FELIX Readout, Wupper Repair & Trigger Lab",
      sub: "64-channel Kloster calorimeter trigger (0.99992 AUROC, 0% glitch FA), 9,965 Boutique files & HDL recovery",
      badge: "CERN LAB",
      href: "systems/index.html#cern-felix-lab"
    },
    {
      slug: "systems",
      title: "Zoe-GEM OS v2, Bare-Metal UEFI & 23-ZApp Mobile OS",
      sub: "55 unified workstation OS modules, UEFI KVM, GEOS64, SafeConvert & Pixel 7 verified mobile studio",
      badge: "ZOE-GEM OS",
      href: "systems/index.html"
    },
    {
      slug: "research",
      title: "94 Monographs, 98 Master Projects & All 57 Components",
      sub: "Complete full-text reader, zero-skipped engineering encyclopedia, 19 slide decks & 81 evidence packets",
      badge: "94 PAPERS",
      href: "research/index.html"
    },
    {
      slug: "partner",
      title: "21 Kloster Theorems & CellGemma Bridge",
      sub: "Nicholas Michael Kloster formal equations, Theorem 18 Bio-Binary Min-Cut & SymPy",
      badge: "21 THEOREMS",
      href: "partner/index.html"
    },
    {
      slug: "talk",
      title: "Zoe Stability & Security Studio",
      sub: "Zoe agentic safety net, local Gear-1 / Qwen2.5, objective telemetry & BYO-LLM guardrails",
      badge: "ZOE SAFETY",
      href: "talk/index.html"
    },
    {
      slug: "crypto-lab",
      title: "38-Family Browser Cryptanalysis Lab",
      sub: "Interactive WebCrypto labs for symmetric ciphers, SHA-512, and Ring-LWE",
      badge: "CRYPTO LAB",
      href: "crypto-lab/index.html"
    },
    {
      slug: "audit",
      title: "NuClide CryptoGate CLI & 72h Audits",
      sub: "Offline scanner generating CycloneDX 1.5 CBOM, SARIF 2.1.0 & CNSA 2.0",
      badge: "AUDITS",
      href: "audit/index.html"
    },
    {
      slug: "vault",
      title: "CNSA 2.0 SHA-384 Merkle Vault",
      sub: "AES-256-GCM sealing and tracked-file SHA-384 integrity verification",
      badge: "VAULT",
      href: "vault/index.html"
    },
    {
      slug: "support",
      title: "Verification Suites, Open Access & Grants",
      sub: "Offline verification suites, BibTeX citations, CNSA 2.0 receipts & NLnet/OTF grant readiness",
      badge: "VERIFY",
      href: "support/index.html"
    },
    {
      slug: "body",
      title: "Anatomia 4D WebGL2 Studio",
      sub: "Interactive 3D anatomical research visualizer",
      badge: "ARCHIVE",
      href: "body/index.html"
    },
    {
      slug: "couture",
      title: "Maison Zoe Open CAD Archive",
      sub: "Watertight STEP, 3MF & STL CAD blueprints",
      badge: "ARCHIVE",
      href: "couture/index.html"
    },
    {
      slug: "dmanus5",
      title: "D'Manus-5 Robotics Archive",
      sub: "16-DoF open-hardware hand metrology",
      badge: "ARCHIVE",
      href: "dmanus5/index.html"
    },
    {
      slug: "morphogenesis",
      title: "4D Auxetic Morphogenesis Archive",
      sub: "Negative-Poisson lattices and kinematics",
      badge: "ARCHIVE",
      href: "morphogenesis/index.html"
    },
    {
      slug: "cephalopod",
      title: "9-Brain Embodiment Archive",
      sub: "Distributed reflex architecture archive",
      badge: "ARCHIVE",
      href: "cephalopod/index.html"
    }
  ];

  var EXTRA_SEARCH_ENTRIES = [];
  var searchIndexLoaded = false;

  function loadSearchIndex() {
    if (searchIndexLoaded || typeof window.fetch !== "function") {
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
    var all = AREA_1_ZOE_ITEMS.concat(AREA_2_NICK_ITEMS, AREA_3_COMBINED_ITEMS);
    for (var i = 0; i < all.length; i++) {
      var href = all[i].href || "";
      if (/^(https?:|mailto:)/i.test(href) || href.indexOf("#") !== -1 || href === "index.html") {
        continue;
      }
      var s = all[i].slug;
      if (path.indexOf("/" + s + "/") !== -1) {
        return s;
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

  function syncToggleButton(btn, normalized) {
    if (!btn) return;
    var isNocturnal = normalized === "nocturnal";
    btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      isNocturnal ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Ruby theme"
    );
    var labelEl = btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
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
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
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
    var allToggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < allToggles.length; i += 1) {
      syncToggleButton(allToggles[i], normalized);
    }
    return normalized;
  }

  function readStoredTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_err) {
      saved = null;
    }
    if (saved === "nocturnal" || saved === "vellum") {
      return saved;
    }
    return "nocturnal";
  }

  function setUnifiedTheme(theme) {
    if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
      return window.ZoeTheme.apply(theme);
    }
    var normalized = syncThemeVisuals(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_err) {
      // Storage unavailable
    }
    try {
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalized } }));
      }
    } catch (_err2) {
      // CustomEvent unavailable
    }
    return normalized;
  }

  function mountHexRaysNavigation() {
    if (document.getElementById("nuclideSplitBar") || !document.body) {
      return;
    }
    var activeSlug = currentPageSlug();
    document.body.classList.add("ns-split-ready");
    if (activeSlug === "body") {
      document.body.classList.add("ns-fullscreen-canvas");
    }

    var currentTheme = readStoredTheme();
    syncThemeVisuals(currentTheme);

    var navBar = makeEl("nav", "ns-split-bar");
    navBar.id = "nuclideSplitBar";
    navBar.setAttribute("aria-label", "Primary site navigation");

    var inner = makeEl("div", "ns-bar-inner");

    // 1. Far-Left Brand Identity (Hex-Rays Brand Anchor)
    var brandWrap = makeEl("div", "ns-brand-wrap");
    var homeLink = makeEl("a", "ns-home-pill");
    homeLink.href = ROOT + "index.html";
    var emblemImg = makeEl("img", "ns-brand-emblem");
    emblemImg.src = ROOT + "assets/zoe-gem.svg";
    emblemImg.alt = "";
    emblemImg.width = 24;
    emblemImg.height = 24;
    emblemImg.setAttribute("aria-hidden", "true");
    homeLink.appendChild(emblemImg);
    var brandText = makeEl("span", "ns-brand-text");
    brandText.appendChild(makeEl("span", "ns-brand-core", "ABLATION"));
    brandText.appendChild(makeEl("span", "ns-brand-sub", " \u00B7 ZOE ATELIER"));
    homeLink.appendChild(brandText);
    if (activeSlug === "home") {
      homeLink.classList.add("is-current");
      homeLink.setAttribute("aria-current", "page");
    }
    brandWrap.appendChild(homeLink);

    // 2. Center Horizontal Desktop Navigation Links + Directory Trigger
    var desktopNav = makeEl("div", "ns-desktop-nav");
    DESKTOP_NAV_ITEMS.forEach(function (item) {
      var a = makeEl("a", "ns-link", item.label);
      a.href = ROOT + (item.path || item.href || "");
      if (item.desc) {
        a.title = item.desc;
      }
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      desktopNav.appendChild(a);
    });

    var mapBtn = makeEl("button", "ns-map-btn ns-desktop-only", "Directory");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");
    mapBtn.setAttribute("aria-label", "Open searchable directory of all 22 rooms and studios");

    // 3. Right Actions: Quiet Directory Trigger + Theme Toggle + Mobile Menu
    var actionsWrap = makeEl("div", "ns-actions-wrap");

    var barThemeBtn = makeEl("button", "ns-theme-toggle ns-desktop-only", currentTheme === "nocturnal" ? "Light" : "Dark");
    barThemeBtn.type = "button";
    barThemeBtn.id = "nsThemeBtn";
    barThemeBtn.setAttribute("data-theme-toggle", "true");
    barThemeBtn.setAttribute("data-theme-bound", "1");
    barThemeBtn.setAttribute("aria-pressed", currentTheme === "nocturnal" ? "true" : "false");
    barThemeBtn.setAttribute(
      "aria-label",
      currentTheme === "nocturnal" ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Ruby theme"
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

    // 4. Hex-Rays Slide-Down Mobile Navigation Sheet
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
      }
      mLink.appendChild(makeEl("strong", "", item.label));
      mLink.appendChild(makeEl("span", "", item.sub));
      mLink.addEventListener("click", closeMobileMenu);
      mobileList.appendChild(mLink);
    });
    mobilePanel.appendChild(mobileList);

    var mobileUtils = makeEl("div", "ns-mobile-utils");
    var mobileDirBtn = makeEl("button", "ns-mobile-util-btn", "All 22 Rooms & Search");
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

    // 5. Global Searchable Directory Modal (All 22 Rooms & Search)
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var dTitle = makeEl("h2", "ns-drawer-title", "Site Directory (22 Rooms Across Three Wings)");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Filter rooms, labs, papers, theorems, artworks, or hardware...";
    searchIn.setAttribute("aria-label", "Search Zoe's Room, Nick's Room, 9 Sisters, and all Combined Research Area rooms");

    var closeBtn = makeEl("button", "ns-drawer-close", "Esc");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col");

    var secL1 = makeEl("div", "ns-area-group ns-area-zoe");
    secL1.appendChild(makeEl("p", "ns-col-kicker", "01 \u00B7 Zoe's Studio"));
    secL1.appendChild(makeEl("h3", "ns-col-heading", "Zoe's Room & Creative Portfolio"));
    secL1.appendChild(makeEl("p", "ns-col-lead", "Sanctuary, clean-room vocal synthesis, Fieldglass Observatory, 10 Frontier Worlds, 9 Sisters, and original artworks."));
    var listL1 = makeEl("div", "ns-card-list");
    secL1.appendChild(listL1);

    var secL2 = makeEl("div", "ns-area-group ns-area-nick");
    secL2.appendChild(makeEl("p", "ns-col-kicker ns-col-kicker-teal", "02 \u00B7 Nick's Workbench"));
    secL2.appendChild(makeEl("h3", "ns-col-heading", "Nick's Room & Security Engineering"));
    secL2.appendChild(makeEl("p", "ns-col-lead", "Nicholas Michael Kloster's coordinated CVEs, cross-ISA firmware audits, Workstation CAD, and Model Training."));
    var listL2 = makeEl("div", "ns-card-list");
    secL2.appendChild(listL2);

    colL.appendChild(secL1);
    colL.appendChild(secL2);

    var colR = makeEl("div", "ns-col");
    var secR = makeEl("div", "ns-area-group ns-area-combined");
    secR.appendChild(makeEl("p", "ns-col-kicker", "03 \u00B7 Shared Research"));
    secR.appendChild(makeEl("h3", "ns-col-heading", "Combined Research & Verification Labs"));
    secR.appendChild(makeEl("p", "ns-col-lead", "ABL∀TION v3.0 + GEM (Commercial & Home ($365 - $8,599 / yr)), CERN FELIX & Tiny Zoe SIM OS, 94 Monographs, 98 Master Projects, 57 Components, 21 Theorems, 17 Proofs, Zoe-GEM OS v2, Crypto Lab, Audits, Vault, and Bio/CAD."));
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

    function isArea2Nick(href) {
      var clean = cleanRouteHref(href);
      return /^(nick|portfolio)\//.test(clean) || /^index\.html#(anthropic-valueprop|career)\b/.test(clean);
    }

    function isArea1Zoe(href) {
      var clean = cleanRouteHref(href);
      return /^(zoe|fieldglass|frontier|sisters|atelier)\//.test(clean) || clean === "index.html" || (/^index\.html#/.test(clean) && !isArea2Nick(clean));
    }

    function renderDirectory(filterText) {
      var q = (filterText || "").trim().toLowerCase();
      listL1.textContent = "";
      listL2.textContent = "";
      listR.textContent = "";

      function populate(targetList, items) {
        items.forEach(function (it) {
          var hay = (it.title + " " + it.sub + " " + it.badge + " " + (it.keywords || "")).toLowerCase();
          if (q && hay.indexOf(q) === -1) {
            return;
          }
          var card = makeEl("a", "ns-dir-item");
          var isHttp = /^https?:\/\//i.test(it.href || "");
          var isMail = /^mailto:/i.test(it.href || "");
          card.href = (isHttp || isMail) ? it.href : (ROOT + it.href);
          if (isHttp) {
            card.target = "_blank";
            card.rel = "noopener noreferrer";
          }
          if (it.slug && it.slug === activeSlug) {
            card.classList.add("is-current");
            card.setAttribute("aria-current", "page");
          }
          var copyDiv = makeEl("div", "");
          copyDiv.appendChild(makeEl("strong", "", it.title));
          copyDiv.appendChild(makeEl("span", "ns-dir-sub", it.sub));
          var badgeSpan = makeEl("span", "ns-dir-badge", (it.slug && it.slug === activeSlug) ? "HERE" : it.badge);
          card.appendChild(copyDiv);
          card.appendChild(badgeSpan);
          card.addEventListener("click", closeDrawer);
          targetList.appendChild(card);
        });
      }

      if (!q) {
        populate(listL1, AREA_1_ZOE_ITEMS);
        populate(listL2, AREA_2_NICK_ITEMS);
        populate(listR, AREA_3_COMBINED_ITEMS);
        secL1.hidden = false;
        secL2.hidden = false;
        secR.hidden = false;
      } else {
        var extraL1 = [];
        var extraL2 = [];
        var extraR = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (e) {
          if (isArea2Nick(e.href)) {
            extraL2.push(e);
          } else if (isArea1Zoe(e.href)) {
            extraL1.push(e);
          } else {
            extraR.push(e);
          }
        });
        populate(listL1, AREA_1_ZOE_ITEMS.concat(extraL1));
        populate(listL2, AREA_2_NICK_ITEMS.concat(extraL2));
        populate(listR, AREA_3_COMBINED_ITEMS.concat(extraR));
        secL1.hidden = listL1.children.length === 0;
        secL2.hidden = listL2.children.length === 0;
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
      }
    });
    document.addEventListener("click", function (ev) {
      if (!mobilePanel.hidden && !navBar.contains(ev.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        syncThemeVisuals(next);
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
          var cur = document.body ? document.body.getAttribute("data-theme") : "vellum";
          setUnifiedTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
        });
      }
    }
    syncThemeVisuals(readStoredTheme());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHexRaysNavigation);
  } else {
    mountHexRaysNavigation();
  }
})();
