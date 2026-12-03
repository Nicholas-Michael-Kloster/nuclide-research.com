/* ==========================================================================
   nuclide-research.com/split-system.js
   Hex-Rays Desktop & Mobile Navigation, Slide-Down Mobile Menu, Theme Sync & Directory
   Artistic & Aesthetic Direction: Zoe (0, 0) | 100% Vanilla JS | Strict CSP 'self'
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var VELLUM_THEME_COLOR = "#FDF6E4";
  var NOCTURNAL_THEME_COLOR = "#0E1014";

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
    { slug: "capabilities", label: "What It Does", href: "index.html#capabilities" },
    { slug: "zoe-frontier", label: "Zoe Safety", href: "index.html#zoe-frontier" },
    { slug: "editions", label: "Pricing", href: "index.html#editions" },
    { slug: "ablation", label: "Engine Specs", href: "ablation/index.html" },
    { slug: "papers", label: "Papers", href: "index.html#papers" }
  ];

  var MOBILE_NAV_ITEMS = [
    { slug: "capabilities", label: "1. Here Is Everything Ablation Does", sub: "37+ ISAs, live module builder, any LLM & accessibility", href: "index.html#capabilities" },
    { slug: "zoe-frontier", label: "2. Zoe Stability & Security Safety Net", sub: "Safety background, telemetry & constitutional bounds", href: "index.html#zoe-frontier" },
    { slug: "editions", label: "3. Flat $500 One-Time Price", sub: "Keep forever, individuals & teams, updates included", href: "index.html#editions" },
    { slug: "buy", label: "4. How to Buy Ablation ($500)", sub: "Static order workflow & offline verification", href: "index.html#buy" },
    { slug: "ablation", label: "5. Full Engine Specs & 37+ ISAs", sub: "Interactive ISA matrix, module builder & headless CLI", href: "ablation/index.html" },
    { slug: "papers", label: "6. Formal Papers & Equations", sub: "Autonomy A(S) (Mar 2026) & 21 formal theorems", href: "index.html#papers" }
  ];

  var DOWNLOADS_AND_HARDWARE_ITEMS = [
    {
      slug: "ablation",
      title: "Ablation Reverse Engineering Platform",
      sub: "$500 perpetual license, 37+ ISAs, live custom module builder, BYO any-LLM, Zoe safety net & full accessibility",
      badge: "ABLATION",
      href: "ablation/index.html"
    },
    {
      slug: "buy-ablation",
      title: "Buy Ablation ($500 One-Time Perpetual)",
      sub: "Everyone including teams, keep forever, updates included, zero free tier, zero monthly subscriptions",
      badge: "BUY $500",
      href: "index.html#buy"
    },
    {
      slug: "talk",
      title: "Zoe Stability & Security Studio",
      sub: "Zoe agentic safety net, local Gear-1 / Qwen2.5, Amazon-FMR/Ergo & BYO-LLM guardrails",
      badge: "ZOE SAFETY",
      href: "talk/index.html"
    },
    {
      slug: "systems",
      title: "Zoe-GEM OS v2 & Headless Runtime",
      sub: "55 unified workstation OS units, UEFI bare-metal & CI/CD runner integration",
      badge: "ZOE-GEM OS",
      href: "systems/index.html"
    },
    {
      slug: "sisters",
      title: "The 9 Canonical Sisters Council",
      sub: "Hexagonal routing from Zoe-OS (0,0) through Lumen-OS (-1,0)",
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
      title: "Verification Suites, Licensing & Citation",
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
      isNocturnal ? "Switch to Archival Vellum theme" : "Switch to Nocturnal Velvet theme"
    );
    var labelEl = btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
    if (labelEl) {
      labelEl.textContent = isNocturnal ? "Vellum" : "Velvet";
    } else if (btn.hasAttribute("data-theme-toggle")) {
      btn.textContent = isNocturnal ? "Vellum" : "Velvet";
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
      label.textContent = normalized === "nocturnal" ? "Vellum" : "Velvet";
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
    if (document.body && document.body.getAttribute("data-theme") === "nocturnal") {
      return "nocturnal";
    }
    return "vellum";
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
    homeLink.appendChild(makeEl("span", "ns-brand-text", "ABLATION \u00B7 ZOE"));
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

    var mapBtn = makeEl("button", "ns-map-btn", "Directory");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");
    mapBtn.setAttribute("aria-label", "Open searchable directory of all pages");
    desktopNav.appendChild(mapBtn);

    // 3. Right Actions: Theme Toggle + Buy $500 CTA + Mobile Hamburger Button
    var actionsWrap = makeEl("div", "ns-actions-wrap");

    var barThemeBtn = makeEl("button", "ns-theme-toggle ns-desktop-only", currentTheme === "nocturnal" ? "Vellum" : "Velvet");
    barThemeBtn.type = "button";
    barThemeBtn.setAttribute("data-theme-toggle", "true");
    barThemeBtn.setAttribute("data-theme-bound", "1");
    barThemeBtn.setAttribute("aria-pressed", currentTheme === "nocturnal" ? "true" : "false");
    barThemeBtn.setAttribute(
      "aria-label",
      currentTheme === "nocturnal" ? "Switch to Archival Vellum theme" : "Switch to Nocturnal Velvet theme"
    );
    barThemeBtn.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "vellum";
      setUnifiedTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
    });

    var buyCta = makeEl("a", "ns-buy-cta", "Buy $500");
    buyCta.href = ROOT + "index.html#buy";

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
    actionsWrap.appendChild(buyCta);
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
    var mobileDirBtn = makeEl("button", "ns-mobile-util-btn", "All 17 Pages & Search");
    mobileDirBtn.type = "button";
    mobileDirBtn.addEventListener("click", function () {
      closeMobileMenu();
      openDrawer();
    });

    var mobileThemeBtn = makeEl("button", "ns-mobile-util-btn", currentTheme === "nocturnal" ? "Vellum" : "Velvet");
    mobileThemeBtn.type = "button";
    mobileThemeBtn.setAttribute("data-theme-toggle", "true");
    mobileThemeBtn.setAttribute("data-theme-bound", "1");
    mobileThemeBtn.setAttribute("aria-pressed", currentTheme === "nocturnal" ? "true" : "false");
    mobileThemeBtn.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "vellum";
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
    var dTitle = makeEl("h2", "ns-drawer-title", "Ablation & Zoe Safety Directory");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search Ablation, $500 license, Zoe safety, custom modules, or papers...";
    searchIn.setAttribute("aria-label", "Search Ablation and Zoe Safety pages");

    var closeBtn = makeEl("button", "ns-drawer-close", "Close [Esc]");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col");
    colL.appendChild(makeEl("p", "ns-col-kicker", "Ablation & Zoe Safety Net"));
    colL.appendChild(makeEl("h3", "ns-col-heading", "Platform, Purchase, Safety & OS"));
    colL.appendChild(makeEl("p", "ns-col-lead", "Ablation $500 perpetual license, 37+ ISAs, custom module builder, Zoe safety net, and Zoe-GEM OS."));
    var listL = makeEl("div", "ns-card-list");
    colL.appendChild(listL);

    var colR = makeEl("div", "ns-col");
    colR.appendChild(makeEl("p", "ns-col-kicker", "Formal Papers & Research Archive"));
    colR.appendChild(makeEl("h3", "ns-col-heading", "Kloster Equations, Proofs & Archives"));
    colR.appendChild(makeEl("p", "ns-col-lead", "Autonomy A(S) March 2026 paper, 21 Theorems, 17 Proofs, and open research archives."));
    var listR = makeEl("div", "ns-card-list");
    colR.appendChild(listR);

    cols.appendChild(colL);
    cols.appendChild(colR);
    dialog.appendChild(topRow);
    dialog.appendChild(cols);
    backdrop.appendChild(dialog);

    function isDownloadsEntry(href) {
      return /^(ablation|systems|couture|dmanus5|body|atelier|morphogenesis|cephalopod)\//.test(href || "");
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
          var isExternal = /^https?:\/\//i.test(it.href || "");
          card.href = isExternal ? it.href : (ROOT + it.href);
          if (isExternal) {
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
    buyCta.addEventListener("click", closeMobileMenu);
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
