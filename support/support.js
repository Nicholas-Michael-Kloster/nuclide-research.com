/* ==========================================================================
   nuclide-research.com/support - Opt-In GitHub Sponsors Patronage Tiers
   100% Vanilla JS | Strict CSP 'self' (Zero inline styles/handlers)
   ========================================================================== */
(function () {
  "use strict";

  var TIERS = {
    monthly: [
      {
        price: "$250 / mo",
        title: "Open-Science Supporter",
        perk: "Supports Browser Crypto Lab, Zero-Knowledge Vault & 9-Sisters Atelier + Sponsors Wall credit & digital 9-Sisters emblem pack."
      },
      {
        price: "$500 / mo",
        title: "Sticker Patron",
        perk: "Funds domains, CI & archival storage. Opt-in gift (after 2 mos): 3\" Zoe Ruby GEM sticker + 4\"x6\" 9-Sisters sticker sheet."
      },
      {
        price: "$1,200 / mo",
        title: "Zoe Woven Patch Patron",
        perk: "Funds defensive verification suites & open-hardware prototyping. Opt-in gift: 1 custom 3.5\" woven Zoe patch (your choice of 3) + sticker."
      },
      {
        price: "$2,500 / mo",
        title: "9-Sisters Collector Patron",
        perk: "Sustains Desktop OS builds & mobile testing. Opt-in gift: Full Collector Pack (all 3 woven patches + 9-Sisters sheet + 1.25\" button, tracked US)."
      },
      {
        price: "$5,000 / mo",
        title: "Research Partner & Collector",
        perk: "Funds local GPU compute & independent benchmarks. Full 9-Sisters Collector Pack + featured Sponsors Wall credit & priority updates."
      },
      {
        price: "$12,500 / mo",
        title: "Research Lab & Tooling Sponsor",
        perk: "Sustains full-time independent open science + dedicated security/Ablation tooling collaboration, quarterly briefings & Collector Pack."
      }
    ],
    onetime: [
      {
        price: "$500",
        title: "Open-Science Supporter",
        perk: "Fuels offline verification suites & open research tools + opt-in Sponsors Wall credit & digital 9-Sisters wallpaper/emblem pack."
      },
      {
        price: "$1,500",
        title: "9-Sisters Sticker & Button Pack",
        perk: "Covers domains & mobile store maintenance. Opt-in gift: 3\" Zoe Ruby GEM sticker + 4\"x6\" 9-Sisters sheet + 1.25\" pinback button."
      },
      {
        price: "$3,500",
        title: "Zoe Woven Iron-On Patch",
        perk: "Funds hardware test rigs & CAD parts. Opt-in gift: 1 custom 3.5\" woven Zoe patch (your choice of 3) + 3\" Ruby GEM sticker."
      },
      {
        price: "$7,500",
        title: "Full 9-Sisters Collector Box",
        perk: "Funds Desktop OS & mobile testing. Opt-in gift: all 3 Zoe woven patches + 4\"x6\" 9-Sisters sheet + 1.25\" button (tracked US bubble mailer)."
      },
      {
        price: "$15,000",
        title: "Compute & Collector Patron",
        perk: "Funds local open-weight models, audio weights & test rigs. Full 9-Sisters Collector Box + featured Sponsors Wall recognition."
      },
      {
        price: "$25,000",
        title: "Research Equipment & Storage Grant",
        perk: "Funds SSD archival storage & verification hardware. Full Collector Box + optional 1-on-1 architecture or security session."
      },
      {
        price: "$50,000",
        title: "Mobile Vision & Hardware Grant",
        perk: "Funds Android/edge test hardware for mobile Guided Vision & Screenshare testing + Collector Box & private technical briefing."
      },
      {
        price: "$100,000",
        title: "Workstation & Independent Lab Grant",
        perk: "Funds dedicated Linux open-science workstation & local GPU compute + permanent Founding Lab Patron credit & collaborative sessions."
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
    titleEl.textContent = t.title;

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
    cta.textContent = "Fund Grant / Retainer \u2192";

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
