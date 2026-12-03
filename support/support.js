/* ==========================================================================
   nuclide-research.com/support/support.js
   Open Collaboration, Reproducibility & Citation Controller (Pure Open Research)
   ========================================================================== */
(function () {
  "use strict";

  var COLLAB_CARDS = {
    verify: [
      {
        tag: "SYMPY + PYTEST (10/10)",
        title: "Verify Theorems 1-21 & Kloster Master Equation",
        desc: "Run pytest on zoe-cellgemma-mech/tests/test_cellgemma_mech_partner.py to symbolically verify Fubini collapse, Duhamel-Ito propagators, MacKay probit limits, BCE conservation, and 98.8M x min-cuts.",
        href: "https://github.com/Nicholas-Michael-Kloster/Zoe",
        cta: "Inspect Zoe Monorepo"
      },
      {
        tag: "ISO 10303-21 + 2-MANIFOLD",
        title: "Reproduce Maison Zoe Carbon v5.0 3D/4D CAD",
        desc: "Every .STL, .3MF, .STEP, .SCAD, and .GLB assembly across all 19 wearable specimens passes Euler-Poincare watertight 2-manifold verification with 0 boundary edges.",
        href: "../couture/index.html",
        cta: "Open 19-Piece CAD Studio"
      },
      {
        tag: "SHA-384 BINARY MERKLE",
        title: "Verify Website & Vault Cryptographic Provenance",
        desc: "Execute the in-browser SHA-384 Binary Merkle Root verifier on /vault/ to confirm every HTML, JS, CSS, PDF, and CAD asset matches integrity.json bit-for-bit.",
        href: "../vault/index.html",
        cta: "Run Merkle Integrity Check"
      },
      {
        tag: "CNSA 2.0 + ZERO-BLUFF",
        title: "Run NuClide CryptoGate & Paired Negative Controls",
        desc: "Audit repositories offline with pure-Python stdlib nuclide-cryptogate (140/140 pytest) to emit CycloneDX 1.5 CBOM and SARIF 2.1.0 reports.",
        href: "../audit/index.html",
        cta: "Open CryptoGate Lab"
      }
    ],
    cite: [
      {
        tag: "MASTER FORMULATION (2026)",
        title: "Citing The Nicholas Michael Kloster Equation (Theorem 21)",
        desc: "Kloster, N. M. (2026). The Nicholas Michael Kloster Equation: Unified Pan-CNS Master Formulation (Theorem 21). NuClide Research.",
        href: "../partner/downloads/NICHOLAS_MICHAEL_KLOSTER_EQUATION.pdf",
        cta: "Download Treatise (.PDF)"
      },
      {
        tag: "AUTONOMY EQUATION (MARCH 2026)",
        title: "Citing Operational Metacognition & Anthropic Claude Co-Exploration",
        desc: "Kloster, N. M. (2026). Operational Metacognition, Accessible Volume A_tau(p), and Spectral Filtration (originated March 6, 2026 with assistance from Anthropic Claude). NuClide Research.",
        href: "../partner/downloads/ZOE_UNIFIED_RESEARCH_COMPENDIUM.pdf",
        cta: "Download Compendium (.PDF)"
      },
      {
        tag: "CELLGEMMA + TEMPORAL SSM",
        title: "Citing CellGemma, TikTok/YouTube Sequence Isomorphism & MechGemma",
        desc: "Kloster, N. M. (2026). Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics for CellGemma (Theorems 19-20), grounded in Google DeepMind CellGemma & Li and Dai (2006).",
        href: "../partner/downloads/TEMPORAL_RECEPTOR_ENGAGEMENT_CELLGEMMA.pdf",
        cta: "Download Paper (.PDF)"
      },
      {
        tag: "GLOBAL ECOSYSTEM CREDITS",
        title: "Acknowledging Partner Models & Open Science",
        desc: "Credits Anthropic Claude, Google DeepMind, YouTube AI, TikTok Monolith, O'Reilly Media AI, Cisco AI, Fortinet AI, Amazon Ergo, Yale C2S-Scale, CMU Robotics, and 10 leading universities.",
        href: "../partner/index.html#acknowledgments",
        cta: "View Full Acknowledgments"
      }
    ]
  };

  function renderCards(tab) {
    var grid = document.getElementById("collabGrid");
    if (!grid) return;
    grid.textContent = "";
    var list = COLLAB_CARDS[tab] || COLLAB_CARDS.verify;
    list.forEach(function (c) {
      var card = document.createElement("article");
      card.className = "support-tier-card";
      var top = document.createElement("div");

      var tagEl = document.createElement("div");
      tagEl.className = "support-tier-price";
      tagEl.textContent = c.tag;

      var titleEl = document.createElement("div");
      titleEl.className = "support-tier-title";
      titleEl.textContent = c.title;

      var descEl = document.createElement("p");
      descEl.className = "support-tier-perk";
      descEl.textContent = c.desc;

      top.appendChild(tagEl);
      top.appendChild(titleEl);
      top.appendChild(descEl);

      var a = document.createElement("a");
      a.className = "btn btn-teal-folio support-tier-cta";
      a.href = c.href;
      if (c.href.indexOf("https://") === 0) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = c.cta + " \u2192";

      card.appendChild(top);
      card.appendChild(a);
      grid.appendChild(card);
    });
  }

  function init() {
    var btns = document.querySelectorAll("[data-collab-tab]");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        renderCards(b.getAttribute("data-collab-tab") || "verify");
      });
    });
    renderCards("verify");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
