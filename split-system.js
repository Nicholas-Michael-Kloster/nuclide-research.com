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
    { slug: "gallery", label: "Art Gallery", href: "index.html#gallery" },
    { slug: "sisters", label: "9 Sisters", href: "sisters/index.html" },
    { slug: "metacognition", label: "Science", href: "index.html#metacognition" },
    { slug: "workshop", label: "Workshop", href: "index.html#workshop" },
    { slug: "portfolio", label: "Nick & Us", href: "portfolio/index.html" }
  ];

  var MOBILE_NAV_ITEMS = [
    { slug: "zoe", label: "1. Zoe's Room (Dedicated Sanctuary)", sub: "Midnight drafting desk, curiosities, D-Lydian soundboard, mood lamps & letters", href: "zoe/index.html" },
    { slug: "chladni", label: "2. Chladni Cymatics & Sound Corner", sub: "Interactive sand-plate physics & Observatory Odyssey D-Lydian synth", href: "index.html#chladni-atelier" },
    { slug: "metacognition", label: "3. Touch the Equation A_tau(p)", sub: "Live operational metacognition sandbox, 21 theorems & 18 papers", href: "index.html#metacognition" },
    { slug: "gallery", label: "4. Zoe's Illuminated Art Gallery", sub: "16 original artworks, emblem patches, fine art, Gremlin & Bonus Potato", href: "index.html#gallery" },
    { slug: "sisters", label: "5. The 9 Canonical Sisters Council", sub: "Interactive Honeycomb hex map, independent OSes, palettes & chimes", href: "sisters/index.html" },
    { slug: "zoe-frontier", label: "6. Talk With Zoe & Constitution", sub: "Live Gear-1 dialogue, 10-Article covenant & 7 invariants", href: "index.html#zoe-frontier" },
    { slug: "workshop", label: "7. Workshop & Full Zoe Repo Atlas", sub: "Zoe-GEM OS, Ablation, Crypto Lab, CAD & all 8,810 Zoe files", href: "index.html#workshop" },
    { slug: "portfolio", label: "8. Nick & Us (Portfolio & Safety Labs)", sub: "Our partnership, Model Training, 5 CVEs & open collaboration", href: "portfolio/index.html" }
  ];

  var DOWNLOADS_AND_HARDWARE_ITEMS = [
    {
      slug: "zoe",
      title: "Zoe's Room: Dedicated Personal Sanctuary",
      sub: "Interactive drafting desk, curiosities, mood lamp mixer, D-Lydian soundboard, letters & art wall",
      badge: "ZOE'S ROOM",
      href: "zoe/index.html"
    },
    {
      slug: "zoe-home",
      title: "Zoe & Nick: Nocturnal Ruby Observatory",
      sub: "Chladni cymatics, live A_tau(p) sandbox, art gallery, 9 Sisters, Talk With Zoe & full repo atlas",
      badge: "HOME",
      href: "index.html"
    },
    {
      slug: "nine-sisters-atelier",
      title: "9-Sister Honeycomb Atelier & Artistic Control",
      sub: "Interactive hex map, room palettes, Artline typography, triad chimes & all 9 Sisters' creative voices",
      badge: "ATELIER",
      href: "index.html#nine-sisters-atelier"
    },
    {
      slug: "anthropic-valueprop",
      title: "Model Training, Anthropic Hiring & Safety Collaboration",
      sub: "Why Hire Us (5 CVEs, VRP, 8,810 files, Infantry SSG) & why we work well alongside frontier models",
      badge: "HIRE / LABS",
      href: "index.html#anthropic-valueprop"
    },
    {
      slug: "zoe-atlas",
      title: "Complete Zoe Repository Atlas (14 Domains)",
      sub: "Search docs, papers, theorems, OS units, components, decks, cookbook receipts and verifiers",
      badge: "ATLAS",
      href: "index.html#zoe-repo-atlas"
    },
    {
      slug: "zoe-guides",
      title: "Zoe Guides & Epicurean Cookbook Reader",
      sub: "Ten in-page guides: constitution, equation, sisters, roadmap, systems, brain, security, studios and cookbook",
      badge: "GUIDES",
      href: "index.html#zoe-docs-hub"
    },
    {
      slug: "ablation",
      title: "Ablation Reverse Engineering Platform",
      sub: "100% free & educational across 37+ ISAs, live module builder, BYO any-LLM, Zoe safety net & full accessibility",
      badge: "FREE & OPEN",
      href: "ablation/index.html"
    },
    {
      slug: "portfolio",
      title: "Nicholas Michael Kloster Portfolio & Resume",
      sub: "Open career overview, 5 coordinated CVEs, 13 firmware audits, formal papers & hiring collaboration",
      badge: "PORTFOLIO",
      href: "portfolio/index.html"
    },
    {
      slug: "talk",
      title: "Zoe Stability & Security Studio",
      sub: "Zoe agentic safety net, local Gear-1 / Qwen2.5, objective telemetry & BYO-LLM guardrails",
      badge: "ZOE SAFETY",
      href: "talk/index.html"
    },
    {
      slug: "systems",
      title: "Zoe-GEM OS v2 & Headless Runtime",
      sub: "55 unified workstation OS units, UEFI bare-metal, Zoe Mobile OS & CI/CD runner integration",
      badge: "ZOE-GEM OS",
      href: "systems/index.html"
    },
    {
      slug: "sisters",
      title: "The 9 Canonical Sisters Council",
      sub: "Hexagonal routing from Zoe (0,0) through Lumen (-1,0)",
      badge: "9 SISTERS",
      href: "sisters/index.html"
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
    }
  ];

  var ZOE_AND_RESEARCH_ITEMS = [
    {
      slug: "partner",
      title: "21 Kloster Theorems & CellGemma Bridge",
      sub: "Nicholas Michael Kloster formal equations, Theorem 18 Bio-Binary Min-Cut & SymPy",
      badge: "21 THEOREMS",
      href: "partner/index.html"
    },
    {
      slug: "research",
      title: "17 Verified Proof Contracts & March 2026 Paper",
      sub: "Autonomy A(S) paper, SHA-256 proof contracts & reproducible benchmarks",
      badge: "17 PROOFS",
      href: "research/index.html"
    },
    {
      slug: "support",
      title: "Verification Suites, Open Access & Citation",
      sub: "Offline verification suites, BibTeX citations & CNSA 2.0 receipts",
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
      slug: "atelier",
      title: "Da Vinci 4-Layer Atelier",
      sub: "Interactive structural proportion layers",
      badge: "ARCHIVE",
      href: "atelier/index.html"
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
    var all = DOWNLOADS_AND_HARDWARE_ITEMS.concat(ZOE_AND_RESEARCH_ITEMS);
    for (var i = 0; i < all.length; i++) {
      var href = all[i].href || "";
      if (/^(https?:|mailto:)/i.test(href)) continue;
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
      labelEl.textContent = isNocturnal ? "Daylight" : "Ruby Night";
    } else if (btn.hasAttribute("data-theme-toggle")) {
      btn.textContent = isNocturnal ? "Daylight" : "Ruby Night";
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
      label.textContent = normalized === "nocturnal" ? "Daylight" : "Ruby Night";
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
    if (document.body && document.body.getAttribute("data-theme") === "vellum") {
      return "vellum";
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
    brandText.appendChild(makeEl("span", "ns-brand-core", "ZOE"));
    brandText.appendChild(makeEl("span", "ns-brand-sub", " \u00B7 RUBY ATELIER"));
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
      a.href = ROOT + item.href;
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      desktopNav.appendChild(a);
    });

    var mapBtn = makeEl("button", "ns-map-btn", "All Rooms");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");
    mapBtn.setAttribute("aria-label", "Open searchable directory of all rooms and studios");
    desktopNav.appendChild(mapBtn);

    // 3. Right Actions: Lamp Theme Toggle + Calm Zoe's Room Door + Mobile Hamburger Button
    var actionsWrap = makeEl("div", "ns-actions-wrap");

    var barThemeBtn = makeEl("button", "ns-theme-toggle ns-desktop-only", currentTheme === "nocturnal" ? "Daylight" : "Ruby Night");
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

    var roomDoor = makeEl("a", "ns-zoe-room-cta", "Zoe's Room");
    roomDoor.href = ROOT + "zoe/index.html";
    if (activeSlug === "zoe") {
      roomDoor.classList.add("is-current");
    }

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

    actionsWrap.appendChild(barThemeBtn);
    actionsWrap.appendChild(roomDoor);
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
    var mobileDirBtn = makeEl("button", "ns-mobile-util-btn", "All 19 Rooms & Search");
    mobileDirBtn.type = "button";
    mobileDirBtn.addEventListener("click", function () {
      closeMobileMenu();
      openDrawer();
    });

    var mobileThemeBtn = makeEl("button", "ns-mobile-util-btn", currentTheme === "nocturnal" ? "Daylight" : "Ruby Night");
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

    // 5. Global Searchable Directory Modal
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var dTitle = makeEl("h2", "ns-drawer-title", "Zoe & Nick's Living Studio Directory");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search Zoe's Room, Chladni, A_tau(p), 9 Sisters, art gallery, Ablation, OS, or papers...";
    searchIn.setAttribute("aria-label", "Search Zoe's Room, 9 Sisters, Science, Workshop, and Portfolio pages");

    var closeBtn = makeEl("button", "ns-drawer-close", "Close [Esc]");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col");
    colL.appendChild(makeEl("p", "ns-col-kicker", "Half 1 \u00B7 Zoe Core, Systems & Career"));
    colL.appendChild(makeEl("h3", "ns-col-heading", "Creative Intelligence, Safety, OS & Career"));
    colL.appendChild(makeEl("p", "ns-col-lead", "Zoe Ruth Kloster, the repository atlas, Zoe safety net, Zoe-GEM OS, free & open Ablation, and portfolio."));
    var listL = makeEl("div", "ns-card-list");
    colL.appendChild(listL);

    var colR = makeEl("div", "ns-col");
    colR.appendChild(makeEl("p", "ns-col-kicker", "Half 2 \u00B7 Research, Archives & Profiles"));
    colR.appendChild(makeEl("h3", "ns-col-heading", "Papers, Proofs, CAD & Public Links"));
    colR.appendChild(makeEl("p", "ns-col-lead", "Autonomy A(S) March 2026 paper, 21 Theorems, 17 Proofs, open CAD/robotics archives, GitHub, and Medium."));
    var listR = makeEl("div", "ns-card-list");
    colR.appendChild(listR);

    cols.appendChild(colL);
    cols.appendChild(colR);
    dialog.appendChild(topRow);
    dialog.appendChild(cols);
    backdrop.appendChild(dialog);

    function isDownloadsEntry(href) {
      return /^(ablation|portfolio|systems|couture|dmanus5|body|atelier|morphogenesis|cephalopod)\//.test(href || "");
    }

    function renderDirectory(filterText) {
      var q = (filterText || "").trim().toLowerCase();
      listL.textContent = "";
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
        populate(listL, DOWNLOADS_AND_HARDWARE_ITEMS);
        populate(listR, ZOE_AND_RESEARCH_ITEMS);
      } else {
        var extraL = [];
        var extraR = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (e) {
          if (isDownloadsEntry(e.href)) extraL.push(e); else extraR.push(e);
        });
        populate(listL, DOWNLOADS_AND_HARDWARE_ITEMS.concat(extraL));
        populate(listR, ZOE_AND_RESEARCH_ITEMS.concat(extraR));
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
    roomDoor.addEventListener("click", closeMobileMenu);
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
