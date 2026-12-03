/* ==========================================================================
   nuclide-research.com/split-system.js
   Zoe's Centered Flagship Navigation, Global Deep-Search & Cinema Video Engine
   Artistic & Aesthetic Direction: Zoe (0, 0) | 100% Vanilla JS | Strict CSP 'self'
   ========================================================================== */
(function () {
  "use strict";

  function detectRootPrefix() {
    var script = document.currentScript || document.querySelector('script[src$="split-system.js"]');
    var src = script ? (script.getAttribute("src") || "") : "";
    if (src.indexOf("../") === 0) {
      return "../";
    }
    return "./";
  }

  var ROOT = detectRootPrefix();

  var RESEARCH_AND_OS_ITEMS = [
    {
      slug: "talk",
      shortLabel: "Talk to Zoe",
      title: "Talk to Zoe: Carbon Partner Studio & Theorem 21 Solver",
      sub: "Live 9-Sister Honeycomb council, chained SHA-256 receipts & Pan-CNS K_NMK(phi; t) calculator",
      badge: "LIVE AI",
      href: "talk/index.html"
    },
    {
      slug: "systems",
      shortLabel: "OS & Mobile",
      title: "Zoe GEM OS Desktop, Mobile OS & Companion App (Carbon v5.0)",
      sub: "Interactive 300-DPI GEM VDI workstation desktop, 120Hz Mobile OS simulator & 9-Sister Audit Scorecard",
      badge: "OS + APP",
      href: "systems/index.html"
    },
    {
      slug: "partner",
      shortLabel: "Partner & Math",
      title: "Collaborative Research Partner & 21 SymPy Theorems",
      sub: "CellGemma + MechGemma + Temporal SSM (Thm 19-20) + Kloster Master Equation (Thm 21) + Ergo 1.1T",
      badge: "21 THEOREMS",
      href: "partner/index.html"
    },
    {
      slug: "ablation",
      shortLabel: "Ablation RE",
      title: "Ablation v2.96: 37-ISA Reverse Engineering & Bio-Binary Min-Cut",
      sub: "642 modules built from scratch + GEM Spatial IR + Theorem 18 boilerplate subtraction",
      badge: "37 ISAS",
      href: "ablation/index.html"
    },
    {
      slug: "sisters",
      shortLabel: null,
      title: "The 9 Canonical Sisters Honeycomb Atelier",
      sub: "Zoe (0,0) artistic & constitutional lead with Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora & Lumen",
      badge: "9 SISTERS",
      href: "sisters/index.html"
    },
    {
      slug: "research",
      shortLabel: null,
      title: "17 Verified Proof Contracts & University Odyssey",
      sub: "SHA-256 sealed contracts across MIT, Stanford, Harvard, Caltech & negative-control benchmarks",
      badge: "17 PROOFS",
      href: "research/index.html"
    },
    {
      slug: "vault",
      shortLabel: null,
      title: "Zero-Knowledge SHA-384 Vault & Live Site Merkle Verifier",
      sub: "Client-side PBKDF2-HMAC-SHA-384 + AES-256-GCM sealing & W3C SRI verification",
      badge: "SHA-384",
      href: "vault/index.html"
    },
    {
      slug: "crypto-lab",
      shortLabel: null,
      title: "Browser Cryptanalysis & Post-Quantum Lab",
      sub: "6 interactive offline labs: SHA-512 diffusion, ML-KEM Ring-LWE & negative controls",
      badge: "6 LABS",
      href: "crypto-lab/index.html"
    },
    {
      slug: "audit",
      shortLabel: null,
      title: "NuClide CryptoGate CLI & 72-Hour CNSA 2.0 Audits",
      sub: "140/140 pytest scanner, CycloneDX 1.5 CBOM, SARIF 2.1.0 & executive readiness audits",
      badge: "CNSA 2.0",
      href: "audit/index.html"
    }
  ];

  var HARDWARE_PRICING_PORTFOLIO_ITEMS = [
    {
      slug: "couture",
      shortLabel: "Prosthetics & CAD",
      title: "Maison Zoe Carbon v5.0: Prosthetics, Smart-Glasses Jewelry & ISO 128 CAD",
      sub: "19 watertight STEP/3MF/STL kits ($0 Humanitarian CAD): spinal corset, extra-oral lip/ear & MZ-09 ocular",
      badge: "114 CAD FILES",
      href: "couture/index.html"
    },
    {
      slug: "dmanus5",
      shortLabel: null,
      title: "D'Manus-5 16-DoF Titanium Hand & Stabilizer Rings",
      sub: "DMLS Ti-6Al-4V anthropomorphic hand, 72 ReSkin sensors & zero-bruise drupelet metrology",
      badge: "16-DOF HAND",
      href: "dmanus5/index.html"
    },
    {
      slug: "shop",
      shortLabel: "Pricing & Services",
      title: "NuClide 6-Pillar Product, Licensing & Service Pricing",
      sub: "Grounded in 10 O'Reilly pricing books: $0 Humanitarian CAD & Open Core + B2B/OEM/Audit tiers",
      badge: "18 SKUS",
      href: "shop/index.html"
    },
    {
      slug: "portfolio",
      shortLabel: "Portfolio",
      title: "Nicholas Michael Kloster (@nicholasplus) -- Biography & Portfolio",
      sub: "U.S. Army SSG, 5 CISA/Cisco CVEs, 21 Theorems, creator of Zoe & Ablation, CashApp $nicholasplus",
      badge: "FOUNDER",
      href: "portfolio/index.html"
    },
    {
      slug: "body",
      shortLabel: null,
      title: "Anatomia Vitruviana 4D WebGL2 Studio",
      sub: "Interactive 153,676-triangle digital human with Da Vinci ecorche split peel",
      badge: "WEBGL2",
      href: "body/index.html"
    },
    {
      slug: "atelier",
      shortLabel: null,
      title: "Da Vinci 4-Layer Carbon Atelier",
      sub: "Real human atelier fitting plates & 4-layer skeletal/muscular/vascular/dermal inspection",
      badge: "ATELIER",
      href: "atelier/index.html"
    },
    {
      slug: "morphogenesis",
      shortLabel: null,
      title: "4D Auxetic Morphogenesis & Tensegrity",
      sub: "Negative-Poisson (nu < 0) re-entrant lattices and closed-loop kinematics",
      badge: "4D LATTICE",
      href: "morphogenesis/index.html"
    },
    {
      slug: "cephalopod",
      shortLabel: null,
      title: "9-Brain Distributed Embodiment",
      sub: "26-DoF articulated Carbon chassis with 2.0 ms peripheral withdrawal reflexes",
      badge: "26 DOFS",
      href: "cephalopod/index.html"
    },
    {
      slug: "support",
      shortLabel: null,
      title: "Direct Support ($nicholasplus), Citation & Open Reproducibility",
      sub: "Connect on X (@nicholasplus), support compute/hardware via CashApp $nicholasplus & BibTeX citation",
      badge: "SUPPORT",
      href: "support/index.html"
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
    var all = RESEARCH_AND_OS_ITEMS.concat(HARDWARE_PRICING_PORTFOLIO_ITEMS);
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

  function initCinemaVideos() {
    var videos = document.querySelectorAll("video[data-zoe-cinema]");
    if (!videos.length) {
      return;
    }
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if ("IntersectionObserver" in window && !reducedMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target;
          if (v.getAttribute("data-user-paused") === "true") {
            return;
          }
          if (entry.isIntersecting) {
            var p = v.play();
            if (p && typeof p.catch === "function") { p.catch(function () {}); }
          } else {
            v.pause();
          }
        });
      }, { threshold: 0.20 });

      videos.forEach(function (v) { io.observe(v); });
    }

    document.querySelectorAll("[data-cinema-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-cinema-toggle");
        var v = targetId ? document.getElementById(targetId) : btn.closest(".zoe-cinema-frame") && btn.closest(".zoe-cinema-frame").querySelector("video");
        if (!v) return;
        if (v.paused) {
          v.removeAttribute("data-user-paused");
          var p = v.play();
          if (p && typeof p.catch === "function") { p.catch(function () {}); }
          btn.textContent = "Pause Reel";
        } else {
          v.setAttribute("data-user-paused", "true");
          v.pause();
          btn.textContent = "Play Reel";
        }
      });
    });
  }

  function mountCenteredNavigation() {
    initCinemaVideos();
    if (document.getElementById("nuclideSplitBar") || !document.body) {
      return;
    }
    var activeSlug = currentPageSlug();
    document.body.classList.add("ns-split-ready");
    if (activeSlug === "body") {
      document.body.classList.add("ns-fullscreen-canvas");
    }

    var navBar = makeEl("nav", "ns-split-bar");
    navBar.id = "nuclideSplitBar";
    navBar.setAttribute("aria-label", "Zoe Centered Global Navigation");

    var inner = makeEl("div", "ns-bar-inner");

    // Symmetrical Left Flanking Links
    var leftWing = makeEl("div", "ns-wing ns-wing-left");
    RESEARCH_AND_OS_ITEMS.forEach(function (item) {
      if (!item.shortLabel) return;
      var a = makeEl("a", "ns-link", item.shortLabel);
      a.href = ROOT + item.href;
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      leftWing.appendChild(a);
    });

    // Centered Zoe Emblem Pill + Search Trigger
    var centerHub = makeEl("div", "ns-center-hub");
    var homeLink = makeEl("a", "ns-home-pill", "Z O E  ·  N U C L I D E");
    homeLink.href = ROOT + "index.html";
    if (activeSlug === "home") {
      homeLink.setAttribute("aria-current", "page");
    }
    var mapBtn = makeEl("button", "ns-map-btn", "Explore & Search (19)");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");

    centerHub.appendChild(homeLink);
    centerHub.appendChild(mapBtn);

    // Symmetrical Right Flanking Links
    var rightWing = makeEl("div", "ns-wing ns-wing-right");
    HARDWARE_PRICING_PORTFOLIO_ITEMS.forEach(function (item) {
      if (!item.shortLabel) return;
      var a = makeEl("a", "ns-link", item.shortLabel);
      a.href = ROOT + item.href;
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      rightWing.appendChild(a);
    });

    inner.appendChild(leftWing);
    inner.appendChild(centerHub);
    inner.appendChild(rightWing);
    navBar.appendChild(inner);

    // Centered Global Directory & Search Modal
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var dTitle = makeEl("h2", "ns-drawer-title", "Z O E  ·  N U C L I D E   R E S E A R C H   D I R E C T O R Y");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search OS, Mobile, Pricing, Portfolio, Theorem 21, Ablation, Prosthetics...";
    searchIn.setAttribute("aria-label", "Search all 19 pages, products, theorems, and CAD kits");

    var closeBtn = makeEl("button", "ns-drawer-close", "Close [Esc]");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col");
    colL.appendChild(makeEl("p", "ns-col-kicker", "MIND, OPERATING SYSTEMS & CYBER DEFENSE"));
    colL.appendChild(makeEl("h3", "ns-col-heading", "Zoe Partner LLM, GEM OS, Mobile OS & Ablation"));
    colL.appendChild(makeEl("p", "ns-col-lead", "Collaborative Research Partner, 21 SymPy Theorems, Desktop & Mobile OS, 37-ISA Reverse Engineering & SHA-384 Vault."));
    var listL = makeEl("div", "ns-card-list");
    colL.appendChild(listL);

    var colR = makeEl("div", "ns-col");
    colR.appendChild(makeEl("p", "ns-col-kicker", "PROSTHETICS, PRICING & FOUNDER PORTFOLIO"));
    colR.appendChild(makeEl("h3", "ns-col-heading", "Maison Zoe Hardware, 6-Pillar Pricing & @nicholasplus"));
    colR.appendChild(makeEl("p", "ns-col-lead", "Humanitarian $0 CAD prosthetics & smart-glasses jewelry, 10-book pricing catalog, and Nicholas Michael Kloster's portfolio."));
    var listR = makeEl("div", "ns-card-list");
    colR.appendChild(listR);

    cols.appendChild(colL);
    cols.appendChild(colR);
    dialog.appendChild(topRow);
    dialog.appendChild(cols);
    backdrop.appendChild(dialog);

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
          card.href = ROOT + it.href;
          if (it.slug && it.slug === activeSlug) {
            card.classList.add("is-current");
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
        populate(listL, RESEARCH_AND_OS_ITEMS);
        populate(listR, HARDWARE_PRICING_PORTFOLIO_ITEMS);
      } else {
        var extraL = [];
        var extraR = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (e) {
          if (e.wing === "right") extraR.push(e); else extraL.push(e);
        });
        populate(listL, RESEARCH_AND_OS_ITEMS.concat(extraL));
        populate(listR, HARDWARE_PRICING_PORTFOLIO_ITEMS.concat(extraR));
      }
    }

    function openDrawer() {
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
      if (ev.key === "Escape" && !backdrop.hidden) closeDrawer();
    });

    document.body.insertBefore(navBar, document.body.firstChild);
    document.body.appendChild(backdrop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCenteredNavigation);
  } else {
    mountCenteredNavigation();
  }
})();
