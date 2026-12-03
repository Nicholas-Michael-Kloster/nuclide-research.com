/* ==========================================================================
   nuclide-research.com/split-system.js
   Universal Left-Side vs Right-Side Navigation, 2-Wing Directory & Deep Search
   LEFT SIDE (Part I - Primary Focus): Zoe Collaborative Research Partner, Math & Defense
   RIGHT SIDE (Part II): Maison Zoe Sculpted Body, Couture & Printable Hardware
   100% Vanilla JS | Strict CSP 'self' | Zero External Requests | Offline Safe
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

  // LEFT SIDE (PRIMARY FOCUS): ZOE COLLABORATIVE RESEARCH PARTNER, INTELLIGENCE, MATH & DEFENSE
  var LEFT_WING_ITEMS = [
    {
      slug: "talk",
      shortLabel: "Talk to Zoe",
      title: "Talk to Zoe: Carbon Partner OS & Kloster Master Equation Studio",
      sub: "55/55 Carbon OS units + 9-Sister Honeycomb router + live Pan-CNS K_NMK(phi; t) Theorem 21 solver",
      badge: "CARBON OS",
      href: "talk/index.html"
    },
    {
      slug: "partner",
      shortLabel: "Research Partner",
      title: "Zoe Collaborative Research Partner & Master Compendium",
      sub: "Theorem 21 Kloster Master Eq + CellGemma + Temporal SSM (Thm 19-20) + MechGemma + Ergo 1.1T",
      badge: "21 THEOREMS",
      href: "partner/index.html"
    },
    {
      slug: "sisters",
      shortLabel: "9 Sisters",
      title: "The 9 Canonical Sisters Honeycomb",
      sub: "Hexagonal routing across Zoe, Gemma, Tosi, Mono, Tetra, Eliza, Sage, Flora & Lumen",
      badge: "9 SEATS",
      href: "sisters/index.html"
    },
    {
      slug: "ablation",
      shortLabel: "Ablation",
      title: "Ablation x CellGemma Defensive Reverse Engineering",
      sub: "From-scratch 37-ISA binary auditor + Theorem 18 98.8M x min-cut & boilerplate subtraction",
      badge: "37 ISAS",
      href: "ablation/index.html"
    },
    {
      slug: "research",
      shortLabel: null,
      title: "Verified Proofs & University Odyssey Ledger",
      sub: "17 SHA-256 contracts (including MIT/Stanford/Harvard/Caltech OA Odyssey) & negative controls",
      badge: "17 PROOFS",
      href: "research/index.html"
    },
    {
      slug: "vault",
      shortLabel: "Vault & Proofs",
      title: "Zero-Knowledge SHA-384 Vault & Site Integrity",
      sub: "Client-side PBKDF2-HMAC-SHA-384 + AES-256-GCM sealing & live Merkle root verifier",
      badge: "SHA-384",
      href: "vault/index.html"
    },
    {
      slug: "crypto-lab",
      shortLabel: null,
      title: "Browser Cryptanalysis & PQC Lab",
      sub: "Interactive SHA-512 diffusion cliff, ML-KEM Ring-LWE, and negative-control sandbox",
      badge: "6 LABS",
      href: "crypto-lab/index.html"
    },
    {
      slug: "audit",
      shortLabel: null,
      title: "NuClide CryptoGate CLI & 72hCNSA 2.0 Playbook",
      sub: "Open-stdlib CNSA 2.0 CBOM/SARIF scanner (140/140 pytest) & air-gapped readiness protocol",
      badge: "CNSA 2.0",
      href: "audit/index.html"
    }
  ];

  // RIGHT SIDE: MAISON ZOE SCULPTED BODY, COUTURE & PRINTABLE HARDWARE
  var RIGHT_WING_ITEMS = [
    {
      slug: "couture",
      shortLabel: "Couture CAD",
      title: "Maison Zoe Carbon v5.0 & ISO 128 CAD Flagship",
      sub: "19 STEP/3MF/STL kits + shaded ISO 128 / ASME Y14.5 blueprints & IEEE 315 flex-PCB schematics",
      badge: "114 CAD FILES",
      href: "couture/index.html"
    },
    {
      slug: "dmanus5",
      shortLabel: "D'Manus Hand",
      title: "D'Manus-5 Titanium Hand & Stabilizer Rings",
      sub: "16-DoF DMLS Ti-6Al-4V tendon hand, 72 ReSkin sensors & zero-bruise fruit metrology",
      badge: "16-DOF CAD",
      href: "dmanus5/index.html"
    },
    {
      slug: "body",
      shortLabel: "3D/4D Body",
      title: "Anatomia Vitruviana 4D Studio",
      sub: "Interactive 153,676-triangle WebGL2 digital human with Da Vinci ecorche peel & silk drapery",
      badge: "LIVE WEBGL2",
      href: "body/index.html"
    },
    {
      slug: "atelier",
      shortLabel: null,
      title: "Da Vinci 4-Layer Carbon Atelier",
      sub: "Skeletal, muscular, vascular, and dermal anatomical inspection studio",
      badge: "4 LAYERS",
      href: "atelier/index.html"
    },
    {
      slug: "morphogenesis",
      shortLabel: null,
      title: "4D Auxetic Morphogenesis & Tensegrity",
      sub: "Negative-Poisson (nu < 0) re-entrant shells and closed-loop sensorimotor kinematics",
      badge: "4D LATTICE",
      href: "morphogenesis/index.html"
    },
    {
      slug: "cephalopod",
      shortLabel: null,
      title: "9-Brain Distributed Embodiment",
      sub: "Carbon articulated chassis with 2.0 ms peripheral withdrawal reflexes",
      badge: "26 DOFS",
      href: "cephalopod/index.html"
    },
    {
      slug: "shop",
      shortLabel: "Archive",
      title: "Open Artifact & CAD Archive",
      sub: "Unified repository index for all 21 SymPy theorems, PDFs, 114 CAD files, and 29 public GitHub repos",
      badge: "OPEN ARCHIVE",
      href: "shop/index.html"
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
      .catch(function () {
        // Offline file:// safe fallback: built-in LEFT_WING_ITEMS + RIGHT_WING_ITEMS remain active
      });
  }

  function currentPageSlug() {
    var path = (window.location && window.location.pathname) ? window.location.pathname : "";
    var all = LEFT_WING_ITEMS.concat(RIGHT_WING_ITEMS).concat([{ slug: "support", href: "support/index.html" }]);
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

  function mountSplitSystem() {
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
    navBar.setAttribute("aria-label", "NuClide Research Two-Wing Global Navigation");

    var inner = makeEl("div", "ns-bar-inner");

    // Left Wing: Collaborative Research Partner, Math & Defense
    var leftWing = makeEl("div", "ns-wing ns-wing-left");
    var leftTag = makeEl("a", "ns-side-tag ns-side-tag-left", "LEFT: RESEARCH PARTNER");
    leftTag.href = ROOT + "index.html#left-wing";
    leftWing.appendChild(leftTag);

    LEFT_WING_ITEMS.forEach(function (item) {
      if (!item.shortLabel) {
        return;
      }
      var a = makeEl("a", "ns-link", item.shortLabel);
      a.href = ROOT + item.href;
      if (item.slug === activeSlug || ((activeSlug === "research" || activeSlug === "crypto-lab" || activeSlug === "audit") && item.slug === "vault")) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      leftWing.appendChild(a);
    });

    // Center Split Hub
    var centerHub = makeEl("div", "ns-center-hub");
    var homeLink = makeEl("a", "ns-home-pill", "ZOE // PARTNER HOME");
    homeLink.href = ROOT + "index.html";
    if (activeSlug === "home") {
      homeLink.setAttribute("aria-current", "page");
    }
    var mapBtn = makeEl("button", "ns-map-btn", "[ ALL PAGES / SEARCH ]");
    mapBtn.type = "button";
    mapBtn.id = "nsOpenMapBtn";
    mapBtn.setAttribute("aria-expanded", "false");
    mapBtn.setAttribute("aria-controls", "nuclideSplitDrawer");

    centerHub.appendChild(homeLink);
    centerHub.appendChild(mapBtn);

    // Right Wing: Maison Zoe Body, Couture & Hardware
    var rightWing = makeEl("div", "ns-wing ns-wing-right");
    RIGHT_WING_ITEMS.forEach(function (item) {
      if (!item.shortLabel) {
        return;
      }
      var a = makeEl("a", "ns-link", item.shortLabel);
      a.href = ROOT + item.href;
      if (item.slug === activeSlug || (activeSlug === "support" && item.slug === "shop")) {
        a.classList.add("is-current");
        a.setAttribute("aria-current", "page");
      }
      rightWing.appendChild(a);
    });
    var rightTag = makeEl("a", "ns-side-tag ns-side-tag-right", "RIGHT: BODY & COUTURE");
    rightTag.href = ROOT + "index.html#right-wing";
    rightWing.appendChild(rightTag);

    inner.appendChild(leftWing);
    inner.appendChild(centerHub);
    inner.appendChild(rightWing);
    navBar.appendChild(inner);

    // Two-Side Directory & Deep Search Modal
    var backdrop = makeEl("div", "ns-drawer-backdrop");
    backdrop.id = "nuclideSplitDrawer";
    backdrop.hidden = true;

    var dialog = makeEl("div", "ns-drawer-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-labelledby", "nsDrawerTitle");

    var topRow = makeEl("div", "ns-drawer-top");
    var dTitle = makeEl("h2", "ns-drawer-title", "ZOE COLLABORATIVE PARTNER (LEFT)  |  MAISON ZOE BODY & COUTURE (RIGHT)");
    dTitle.id = "nsDrawerTitle";

    var ctrlWrap = makeEl("div", "ns-drawer-controls");
    var searchIn = makeEl("input", "ns-drawer-search");
    searchIn.type = "search";
    searchIn.id = "nsDrawerSearch";
    searchIn.placeholder = "Search 17 pages, Theorem 21, Claude, TikTok, CellGemma, ISO 128 CAD...";
    searchIn.setAttribute("aria-label", "Search all pages, theorems, AI partners, and CAD assemblies");

    var closeBtn = makeEl("button", "ns-drawer-close", "CLOSE [ESC]");
    closeBtn.type = "button";
    ctrlWrap.appendChild(searchIn);
    ctrlWrap.appendChild(closeBtn);
    topRow.appendChild(dTitle);
    topRow.appendChild(ctrlWrap);

    var cols = makeEl("div", "ns-drawer-columns");
    var colL = makeEl("div", "ns-col ns-col-left");
    colL.appendChild(makeEl("p", "ns-col-kicker", "LEFT SIDE // PART I (PRIMARY FOCUS)"));
    colL.appendChild(makeEl("h3", "ns-col-heading", "Zoe: A Collaborative Research Partner"));
    colL.appendChild(makeEl("p", "ns-col-lead", "Talk to Zoe Carbon OS, Theorem 21 Kloster Pan-CNS Master Equation, CellGemma, Temporal SSM (Thm 19-20), 37-ISA Ablation & SHA-384 Vault."));
    var listL = makeEl("div", "ns-card-list");
    colL.appendChild(listL);

    var colR = makeEl("div", "ns-col ns-col-right");
    colR.appendChild(makeEl("p", "ns-col-kicker", "RIGHT SIDE // PART II"));
    colR.appendChild(makeEl("h3", "ns-col-heading", "Maison Zoe: Body, Couture & ISO 128 CAD"));
    colR.appendChild(makeEl("p", "ns-col-lead", "Open 3D/4D printable anatomy, shaded ISO 128 / ASME Y14.5 blueprints, extra-oral smart-glasses jewelry, ocular prostheses & gentle robotics."));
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
          card.addEventListener("click", function () {
            closeDrawer();
          });
          targetList.appendChild(card);
        });
      }

      var baseRight = RIGHT_WING_ITEMS.concat([
        {
          slug: "support",
          title: "Open Collaboration, Reproducibility & Citation",
          sub: "Verification commands, BibTeX citation, constitutional boundaries, and 29 public GitHub repos",
          badge: "CITATION",
          href: "support/index.html"
        }
      ]);

      if (!q) {
        populate(listL, LEFT_WING_ITEMS);
        populate(listR, baseRight);
      } else {
        var extraLeft = [];
        var extraRight = [];
        EXTRA_SEARCH_ENTRIES.forEach(function (entry) {
          if (entry.wing === "right") {
            extraRight.push(entry);
          } else {
            extraLeft.push(entry);
          }
        });
        populate(listL, LEFT_WING_ITEMS.concat(extraLeft));
        populate(listR, baseRight.concat(extraRight));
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
      if (backdrop.hidden) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });

    closeBtn.addEventListener("click", closeDrawer);

    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) {
        closeDrawer();
      }
    });

    searchIn.addEventListener("input", function () {
      renderDirectory(searchIn.value);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !backdrop.hidden) {
        closeDrawer();
      }
    });

    document.body.insertBefore(navBar, document.body.firstChild);
    document.body.appendChild(backdrop);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSplitSystem);
  } else {
    mountSplitSystem();
  }
})();
