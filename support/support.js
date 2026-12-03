/* ==========================================================================
   nuclide-research.com/support - Voluntary GitHub Sponsors & Patch Patronage
   100% Vanilla JS | Strict CSP 'self' (Zero inline styles/handlers, No fixed prices)
   ========================================================================== */
(function () {
  "use strict";

  var TIERS = {
    monthly: [
      {
        price: "Open Monthly",
        title: "Open-Science Supporter",
        perk: "Choose any voluntary monthly contribution on GitHub Sponsors (0% fee) to sustain Browser Crypto Lab, Zero-Knowledge Vault & 9-Sisters Atelier."
      },
      {
        price: "Wearable CAD Patron",
        title: "Maison Zoe Open CAD Patron",
        perk: "Sustains free multi-object .3MF/.STL/.SCAD releases across sculpted body parts, stabilizer rings, Oris-15 lip piercings & Auris earrings."
      },
      {
        price: "Woven Patch Patron",
        title: "Zoe Woven Patch Supporter",
        perk: "Funds open-hardware prototyping & speech/hearing assistive testing. Pairs with our merrowed-edge 3.5\" Woven Atelier Patches."
      },
      {
        price: "OS & Mobile Patron",
        title: "Sovereign OS & Mobile Supporter",
        perk: "Sustains Desktop UEFI OS builds, Android/Apple Fine-Press Folio releases, and local on-device Qwen2.5 / ML Kit verification."
      },
      {
        price: "Defense & PQC Patron",
        title: "Ablation & CryptoGate Supporter",
        perk: "Sustains 37-ISA defensive reverse engineering, Kevlar MCP CDR firewall rules, and pure-stdlib CNSA 2.0 CBOM verifiers."
      },
      {
        price: "Lab Stewardship",
        title: "Open Research Lab Sponsor",
        perk: "Sustains full-time independent open science so every CAD package, research paper, and software tool stays 100% free for everyone."
      }
    ],
    onetime: [
      {
        price: "Custom Donation",
        title: "Any One-Time Contribution",
        perk: "Donate any custom one-time amount on GitHub Sponsors with 0% platform fees to fuel open verification suites & public research tools."
      },
      {
        price: "1 Woven Patch",
        title: "Single 3.5\" Woven Atelier Patch",
        perk: "Support open science by picking up the 1984 Bauhaus GEM, Skyward GEM Kite, or Neurogarden Rose 3.5-inch merrowed-edge woven patch."
      },
      {
        price: "3-Patch Set",
        title: "Complete 3-Patch Woven Atelier Set",
        perk: "All three 3.5-inch woven atelier patches (Bauhaus, Skyward Kite & Neurogarden Rose) directly funding free CAD & software."
      },
      {
        price: "CAD & Bench Gift",
        title: " biocompatible Ti-6Al-4V Test Stock",
        perk: "Helps fund ASTM F136 titanium labret/earring test coupons, acoustic couplers, and smart-glasses magnetometer calibration rigs."
      },
      {
        price: "Compute Gift",
        title: "Local Open-Weight & Audio Bench",
        perk: "Supports offline open-weight speech/translation models and BLE 5.3 LE Audio latency benches for hard-of-hearing accessibility."
      },
      {
        price: "Archival Gift",
        title: "Zero-CDN Hosting & Provenance Storage",
        perk: "Covers domain stewardship, offline SSD archival mirrors, and SHA-384 Merkle provenance infrastructure."
      },
      {
        price: "Accessibility Gift",
        title: "Speech-Motor & Hearing-Assist Research",
        perk: "Supports open non-clinical L2 pronunciation coaching and orbicularis-oris myofunctional physical-therapy prototyping."
      },
      {
        price: "Open-Science Grant",
        title: "Institutional & Foundation Grant",
        perk: "Supports public-good defensive security, post-quantum readiness, and 100% free open-hardware biomechanics."
      }
    ]
  };

  var SPONSORS_URL = "https://github.com/sponsors/Nicholas-Michael-Kloster";

  function buildTierCard(t) {
    var card = document.createElement("article");
    card.className = "support-tier-card";

    var top = document.createElement("div");
    var priceEl = document.createElement("div");
    priceEl.className = "support-tier-price";
    priceEl.textContent = t.price;

    var titleEl = document.createElement("div");
    titleEl.className = "support-tier-title";
    titleEl.textContent = t.title.trim();

    var perkEl = document.createElement("p");
    perkEl.className = "support-tier-perk";
    perkEl.textContent = t.perk;

    top.appendChild(priceEl);
    top.appendChild(titleEl);
    top.appendChild(perkEl);

    var cta = document.createElement("a");
    cta.className = "btn btn-teal-folio support-tier-cta";
    cta.href = SPONSORS_URL;
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.textContent = "Sponsor on GitHub \u2192";

    card.appendChild(top);
    card.appendChild(cta);
    return card;
  }

  function showTiers(kind) {
    var monthlyBtn = document.getElementById("tabMonthly");
    var onetimeBtn = document.getElementById("tabOnetime");
    if (monthlyBtn) {
      var mActive = kind === "monthly";
      monthlyBtn.classList.toggle("is-active", mActive);
      monthlyBtn.setAttribute("aria-selected", mActive ? "true" : "false");
    }
    if (onetimeBtn) {
      var oActive = kind === "onetime";
      onetimeBtn.classList.toggle("is-active", oActive);
      onetimeBtn.setAttribute("aria-selected", oActive ? "true" : "false");
    }

    var grid = document.getElementById("tierGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    (TIERS[kind] || TIERS.monthly).forEach(function (t) {
      frag.appendChild(buildTierCard(t));
    });
    grid.appendChild(frag);
  }

  function init() {
    document.querySelectorAll("[data-tier-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showTiers(btn.getAttribute("data-tier-tab"));
      });
    });
    showTiers("monthly");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
