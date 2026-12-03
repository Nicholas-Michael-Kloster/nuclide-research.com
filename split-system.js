/* ==========================================================================
   nuclide-research.com/split-system.js
   Zoe's Symmetrical 3-Part Global Navigation & Directory Search (17 Pages)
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

  var TOPBAR_LEFT_LINKS = [
    { slug: "systems", label: "Zoe-GEM OS & Mobile", href: "systems/index.html" },
    { slug: "couture", label: "Zoe Voice & CAD", href: "couture/index.html" }
  ];

  var TOPBAR_RIGHT_LINKS = [
    { slug: "talk", label: "Talk to Zoe", href: "talk/index.html" },
    { slug: "partner", label: "21 Theorems", href: "partner/index.html" },
    { slug: "sisters", label: "9 Sisters", href: "sisters/index.html" },
    { slug: "research", label: "17 Proofs", href: "research/index.html" }
  ];

  var DOWNLOADS_AND_HARDWARE_ITEMS = [
    {
      slug: "systems",
      title: "Zoe-GEM OS v2, GEOS64 & Zoe Mobile OS",
      sub: "UEFI framebuffer, GEOS64.SYS .D64 (118/118 E2E), 120Hz Zoe Mobile OS & Companion App",
      badge: "ZOE OS + APP",
      href: "systems/index.html"
    },
    {
      slug: "couture",
      title: "Maison Zoe Carbon v5.0: Prosthetics & ISO 128 CAD",
      sub: "19 watertight STEP/3MF/STL kits (Humanitarian & Open Research CAD) + 8 Open-Hardware CAD kits",
      badge: "114 CAD FILES",
      href: "couture/index.html"
    },
    {
      slug: "dmanus5",
      title: "D'Manus-5 16-DoF Titanium Hand & Stabilizer Rings",
      sub: "DMLS Ti-6Al-4V anthropomorphic hand, 72 ReSkin sensors & zero-bruise drupelet metrology",
      badge: "16-DOF HAND",
      href: "dmanus5/index.html"
    },
    {
      slug: "body",
      title: "Anatomia Vitruviana 4D WebGL2 Studio",
      sub: "Interactive 153,676-triangle digital human with Da Vinci ecorche split peel",
      badge: "WEBGL2",
      href: "body/index.html"
    },
    {
      slug: "atelier",
      title: "Da Vinci 4-Layer Carbon Atelier",
      sub: "Hand-colored copperplate & suspended point-cloud plates + 4-layer skeletal/muscular/drapery inspection",
      badge: "ATELIER",
      href: "atelier/index.html"
    },
    {
      slug: "morphogenesis",
      title: "4D Auxetic Morphogenesis & Tensegrity",
      sub: "Negative-Poisson (nu < 0) re-entrant lattices and closed-loop kinematics",
      badge: "4D LATTICE",
      href: "morphogenesis/index.html"
    },
    {
      slug: "cephalopod",
      title: "9-Brain Distributed Embodiment",
      sub: "26-DoF articulated Carbon chassis with 2.0 ms peripheral withdrawal reflexes",
      badge: "26 DOFS",
      href: "cephalopod/index.html"
    },
    {
      slug: "zoe-flagship",
      title: "Zoe Flagship GitHub Repository",
      sub: "Zoe-OS..Lumen-OS, Dual-Peer Zoe & Clara, Zoe Voice, Fieldglass (31 specimens), Dorothy 3D & 10 Live Hubs",
      badge: "FLAGSHIP",
      href: "https://github.com/Nicholas-Michael-Kloster/Zoe"
    }
  ];

  var ZOE_AND_RESEARCH_ITEMS = [
    {
      slug: "talk",
      title: "Talk to Zoe: Gear-1/2/3 Studio & Theorem 21 Solver",
      sub: "Live 9-Sister Honeycomb council, chained SHA-256 receipts & Pan-CNS K_Zoe(phi; t) calculator",
      badge: "ZOE TALK",
      href: "talk/index.html"
    },
    {
      slug: "partner",
      title: "Collaborative Research Partner & 21 SymPy Theorems",
      sub: "CellGemma + MechGemma + Temporal SSM (Thm 19-20) + Zoe Master Equation (Thm 21) + Ergo 1.1T",
      badge: "21 THEOREMS",
      href: "partner/index.html"
    },
    {
      slug: "sisters",
      title: "The 9 Canonical Sisters Honeycomb Atelier",
      sub: "Zoe-OS..Lumen-OS with independent Zoe lenses, SHA-256 ledgers & bespoke studio palettes",
      badge: "9 SISTERS",
      href: "sisters/index.html"
    },
    {
      slug: "research",
      title: "17 Verified Proof Contracts & University Odyssey",
      sub: "SHA-256 sealed contracts across MIT, Stanford, Harvard, Caltech & negative-control benchmarks",
      badge: "17 PROOFS",
      href: "research/index.html"
    },
    {
      slug: "ablation",
      title: "Other Stuff · Ablation v2.96 (37-ISA Reverse Engineering)",
      sub: "642 modules built from scratch + GEM Spatial IR + Theorem 18 boilerplate subtraction",
      badge: "OTHER STUFF",
      href: "ablation/index.html"
    },
    {
      slug: "crypto-lab",
      title: "Other Stuff · Browser Cryptanalysis & Post-Quantum Lab",
      sub: "6 interactive offline labs: SHA-512 diffusion, ML-KEM Ring-LWE & negative controls",
      badge: "OTHER STUFF",
      href: "crypto-lab/index.html"
    },
    {
      slug: "audit",
      title: "Other Stuff · NuClide CryptoGate CLI & 72-Hour CNSA 2.0 Audits",
      sub: "140/140 pytest scanner, CycloneDX 1.5 CBOM, SARIF 2.1.0 & executive readiness audits",
      badge: "OTHER STUFF",
      href: "audit/index.html"
    },
    {
      slug: "vault",
      title: "Other Stuff · Zero-Knowledge SHA-384 Vault & Merkle Verifier",
      sub: "Client-side PBKDF2-HMAC-SHA-384 + AES-256-GCM sealing & W3C SRI verification",
      badge: "OTHER STUFF",
      href: "vault/index.html"
    },
    {
      slug: "support",
      title: "Other Stuff · Reproducibility, Verification Suites & Citation",
      sub: "Reproducible pytest/SymPy verification suites, BibTeX citation & SHA-384 integrity receipts",
      badge: "OTHER STUFF",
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

    // Symmetrical Left Wing: Downloads
    var leftWing = makeEl("div", "ns-wing ns-wing-left");
    TOPBAR_LEFT_LINKS.forEach(function (item) {
      var a = makeEl("a", "ns-link", item.label);
      a.href = ROOT + item.href;
      if (item.slug === activeSlug) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      leftWing.appendChild(a);
    });

    // Centered Zoe Hub + Explore (18) Directory Trigger
    var centerHub = makeEl("div", "ns-center-hub");
    var homeLink = makeEl("a", "ns-home-pill", "ZOE · NUCLIDE");
    homeLink.href = ROOT + "index.html";
    if (activeSlug === "home") {
      homeLink.setAttribute("aria-current", "page");
    }
    var mapBtn = makeEl("button", "ns-map-btn", "Explore (17)");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");

    var otherLink = makeEl("a", "ns-link ns-other-link", "Other Stuff");
    otherLink.href = ROOT + "index.html#other-stuff";

    centerHub.appendChild(homeLink);
    centerHub.appendChild(mapBtn);
    centerHub.appendChild(otherLink);

    // Symmetrical Right Wing: Research
    var rightWing = makeEl("div", "ns-wing ns-wing-right");
    TOPBAR_RIGHT_LINKS.forEach(function (item) {
      var a = makeEl("a", "ns-link", item.label);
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
    var dTitle = makeEl("h2", "ns-drawer-title", "ZOE · NUCLIDE RESEARCH DIRECTORY (17 PAGES)");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search GEM OS, Mobile OS, SafeConvert, Ablation, Theorem 21, Prosthetics...";
    searchIn.setAttribute("aria-label", "Search all 17 pages, downloads, theorems, and CAD kits");

    var closeBtn = makeEl("button", "ns-drawer-close", "Close [Esc]");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col");
    colL.appendChild(makeEl("p", "ns-col-kicker", "DOWNLOADS · OS, SECURITY & HARDWARE"));
    colL.appendChild(makeEl("h3", "ns-col-heading", "GEM OS, Mobile OS, SafeConvert, Ablation & CAD"));
    colL.appendChild(makeEl("p", "ns-col-lead", "Zoe-GEM OS v2 & GEOS64, Zoe Frontier OS, Zoe Mobile & SafeConvert, Ablation 37-ISA RE, SHA-384 Vault, and 8+ Open CAD kits."));
    var listL = makeEl("div", "ns-card-list");
    colL.appendChild(listL);

    var colR = makeEl("div", "ns-col");
    colR.appendChild(makeEl("p", "ns-col-kicker", "ZOE FLAGSHIP · SISTERS, VOICE, PROOFS & 4D"));
    colR.appendChild(makeEl("h3", "ns-col-heading", "Zoe Core, 9 Sisters, Fieldglass, 21 Theorems & 17 Proofs"));
    colR.appendChild(makeEl("p", "ns-col-lead", "Centered on the Zoe Flagship Repository: Dual-Peer Zoe & Clara, Zoe Voice, Fieldglass (31 specimens), Dorothy 3D, 10 Live Hubs & 4D Studios."));
    var listR = makeEl("div", "ns-card-list");
    colR.appendChild(listR);

    cols.appendChild(colL);
    cols.appendChild(colR);
    dialog.appendChild(topRow);
    dialog.appendChild(cols);
    backdrop.appendChild(dialog);

    function isDownloadsEntry(href) {
      return /^(systems|couture|dmanus5|body|atelier|morphogenesis|cephalopod)\//.test(href || "") ||
        /zoe-frontier-os|zoe-gentle-arm|zoe-gentle-stride|zoe-jewelry-case|zoe-smart-textiles|zoe-creative-6pack/i.test(href || "");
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
