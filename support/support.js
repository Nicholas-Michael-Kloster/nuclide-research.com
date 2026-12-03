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
        title: "Verify Theorems 1-21",
        desc: "Run pytest to verify SymPy proofs and Fubini collapse.",
        detail: "Command: pytest zoe-cellgemma-mech/tests/test_cellgemma_mech_partner.py",
        href: "../partner/index.html",
        cta: "Open 21 Theorems"
      },
      {
        tag: "ISO 10303-21 + 2-MANIFOLD",
        title: "Reproduce Maison Zoe CAD",
        desc: "Verify all 19 wearable STL, STEP, and 3MF assemblies.",
        detail: "Every specimen passes Euler-Poincare watertight 2-manifold checks with zero boundary edges.",
        href: "../couture/index.html",
        cta: "Open 19-Piece CAD Studio"
      },
      {
        tag: "SHA-384 BINARY MERKLE",
        title: "Verify Site Merkle Root",
        desc: "Confirm every site asset matches integrity.json bit-for-bit.",
        detail: "Run the client-side WebCrypto SHA-384 verifier inside the Vault studio.",
        href: "../vault/index.html#panel-integrity",
        cta: "Run Merkle Check"
      },
      {
        tag: "CNSA 2.0 + ZERO-BLUFF",
        title: "Run NuClide CryptoGate",
        desc: "Scan local repositories for weak crypto and emit CBOM.",
        detail: "Pure Python stdlib nuclide-cryptogate (140/140 pytest) outputs CycloneDX 1.5 and SARIF 2.1.0.",
        href: "../audit/index.html",
        cta: "Open CryptoGate Lab"
      }
    ],
    cite: [
      {
        tag: "THEOREM 21 (2026)",
        title: "Pan-CNS Master Equation",
        desc: "Authored by Nicholas Michael Kloster (2026).",
        detail: "Nicholas Michael Kloster (2026). The Pan-CNS Master Equation K_NMK(phi; t) / K_Zoe(phi; t): Unified Formulation (Theorem 21).",
        href: "../partner/downloads/ZOE_MASTER_EQUATION.pdf",
        cta: "Download Treatise (.PDF)"
      },
      {
        tag: "AUTONOMY EQUATION (2026)",
        title: "Operational Metacognition A_tau(p)",
        desc: "Authored by Nicholas Michael Kloster (2026).",
        detail: "Nicholas Michael Kloster (2026). Operational Metacognition, Kloster Autonomy Equation A_tau(p), K_phi(p), and Spectral Filtration.",
        href: "../partner/downloads/ZOE_UNIFIED_RESEARCH_COMPENDIUM.pdf",
        cta: "Download Compendium (.PDF)"
      },
      {
        tag: "CELLGEMMA + MECHGEMMA",
        title: "Temporal Receptor Signaling (Thm 19-20)",
        desc: "Authored by Nicholas Michael Kloster (2026).",
        detail: "Nicholas Michael Kloster (2026). Unified Temporal Engagement & Cellular Receptor-Signaling Dynamics for CellGemma (Theorems 19-20).",
        href: "../partner/downloads/TEMPORAL_RECEPTOR_ENGAGEMENT_CELLGEMMA.pdf",
        cta: "Download Paper (.PDF)"
      },
      {
        tag: "BIBTEX RECORD",
        title: "BibTeX Citation (2026)",
        desc: "Copy-ready BibTeX record for Nicholas Michael Kloster.",
        detail: "@misc{kloster2026zoe, author = {Nicholas Michael Kloster}, title = {Zoe: Operational Metacognition A_tau(p) and the Pan-CNS Master Equation K_NMK(phi; t)}, year = {2026}, publisher = {NuClide Research}, url = {https://nuclide-research.com/partner/}}",
        href: "../partner/index.html",
        cta: "View Theorems & Papers"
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

      var titleEl = document.createElement("h3");
      titleEl.className = "support-tier-title";
      titleEl.textContent = c.title;

      var descEl = document.createElement("p");
      descEl.className = "support-tier-perk";
      descEl.textContent = c.desc;

      top.appendChild(tagEl);
      top.appendChild(titleEl);
      top.appendChild(descEl);

      if (c.detail) {
        var det = document.createElement("details");
        det.className = "folio-details";
        var sum = document.createElement("summary");
        sum.textContent = tab === "cite" ? "Full citation / BibTeX" : "Verification details";
        var p = document.createElement("p");
        p.className = "support-detail-text";
        p.textContent = c.detail;
        det.appendChild(sum);
        det.appendChild(p);
        top.appendChild(det);
      }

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
        btns.forEach(function (x) {
          var on = x === b;
          x.classList.toggle("is-active", on);
          x.setAttribute("aria-pressed", on ? "true" : "false");
        });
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
