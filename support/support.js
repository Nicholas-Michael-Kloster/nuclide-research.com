(function () {
  "use strict";

  var PATRONAGE_URL = "https://github.com/sponsors/Nicholas-Michael-Kloster";

  var MONTHLY_TIERS = [
    {
      code: "01 · ATELIER PATRONAGE",
      price: "$50 / mo",
      cadence: "Monthly Private Atelier",
      title: "Private Atelier Patron",
      featured: false,
      summary: "Sustains bare-metal OS builds, mobile device verification, and offline cryptographic tooling while keeping core research open.",
      points: [
        "Sustains Zoe-GEM OS UEFI & Android / Apple signing cycles",
        "Opt-in Collector Archive gift: Complete 9-Sisters Collector Box after 2 months",
        "Quarterly private atelier notes on verified milestones"
      ],
      cta_label: "Acquire via Atelier",
      cta_href: PATRONAGE_URL
    },
    {
      code: "02 · ARCHIVE PARTNER",
      price: "$150 / mo",
      cadence: "Monthly Research Partner",
      title: "Research Partner Archive",
      featured: true,
      summary: "Supports local GPU workstation calibration, independent benchmarks, and Ablation defensive reverse-engineering suites.",
      points: [
        "Funds local open-weight calibration & offline benchmark suites",
        "Full 9-Sisters Collector Box + priority release notifications",
        "Private Atelier briefing access on 37-ISA & Kevlar CDR work"
      ],
      cta_label: "Private Atelier Inquiry",
      cta_href: PATRONAGE_URL
    },
    {
      code: "03 · FOUNDING LAB",
      price: "$1,000 / mo",
      cadence: "Monthly Lab Patronage",
      title: "Founding Lab Atelier",
      featured: false,
      summary: "Underwrites full-time independent open research, dedicated defensive security engineering, and air-gapped verification.",
      points: [
        "Dedicated Ablation, Kevlar MCP & CryptoGate advisory collaboration",
        "Quarterly air-gapped architecture briefings & Collector Box",
        "Founding Lab Archive credit across verified releases"
      ],
      cta_label: "Commission Atelier",
      cta_href: PATRONAGE_URL
    }
  ];

  var ONETIME_TIERS = [
    {
      code: "01 · WOVEN EDITION",
      price: "$45",
      cadence: "One-Time Collector Acquisition",
      title: "Collector Woven Patch & Ruby GEM Edition",
      featured: false,
      summary: "One custom 3.5-inch merrowed-edge woven iron-on patch (your choice of Bauhaus, Skyward Kite, or Neurogarden) paired with the 3-inch Ruby GEM vinyl edition.",
      points: [
        "Choice of 3.5\" woven patch (Plates 01, 02, or 03)",
        "3\" Deep Crimson Ruby GEM weatherproof matte vinyl edition",
        "Tracked US dispatch supporting independent hardware rigs"
      ],
      cta_label: "Acquire Woven Edition",
      cta_href: PATRONAGE_URL
    },
    {
      code: "02 · COMPLETE ARCHIVE",
      price: "$120",
      cadence: "One-Time Collector Box",
      title: "Complete 9-Sisters Collector Box",
      featured: true,
      summary: "The full physical atelier suite: all three 3.5-inch woven patches, the 4\"x6\" 9-Sisters kiss-cut sheet, the 3\" Ruby GEM vinyl, and the 1.25\" metal pinback button.",
      points: [
        "All 3 woven patches (Bauhaus, Skyward Kite, Neurogarden)",
        "4\"x6\" 9-Sisters kiss-cut sheet + 3\" Ruby GEM + 1.25\" button",
        "Sustains Desktop OS and Pixel 7 mobile verification testing"
      ],
      cta_label: "Acquire Collector Box",
      cta_href: PATRONAGE_URL
    },
    {
      code: "03 · PRIVATE COMMISSION",
      price: "$500",
      cadence: "One-Time Advisory Session",
      title: "Private Architecture & Security Commission",
      featured: false,
      summary: "Bounded 1-on-1 defensive architecture, CNSA 2.0 readiness, or Ablation Spatial IR review alongside the Complete 9-Sisters Collector Box.",
      points: [
        "Private architecture or cryptographic hygiene review session",
        "Funds SSD archival verification storage & build tooling",
        "Includes Complete 9-Sisters Collector Box"
      ],
      cta_label: "Commission Review",
      cta_href: PATRONAGE_URL
    },
    {
      code: "04 · HARDWARE ARCHIVE",
      price: "$5,000",
      cadence: "One-Time Founding Archive",
      title: "Founding Workstation & Hardware Archive",
      featured: false,
      summary: "Underwrites dedicated Linux open-science workstation compute, local model evaluation hardware, and bare-metal UEFI verification rigs.",
      points: [
        "Dedicated offline Linux & local GPU compute expansion",
        "Collaborative technical sessions + Complete Collector Box",
        "Permanent Founding Archive recognition"
      ],
      cta_label: "Private Atelier Inquiry",
      cta_href: PATRONAGE_URL
    }
  ];

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function showTiers(kind) {
    var tabMonthly = document.getElementById("tabMonthly");
    var tabOnetime = document.getElementById("tabOnetime");
    var grid = document.getElementById("tierGrid");
    if (!grid) {
      return;
    }

    var isMonthly = kind !== "onetime";
    if (tabMonthly) {
      tabMonthly.classList.toggle("is-active", isMonthly);
      tabMonthly.setAttribute("aria-selected", isMonthly ? "true" : "false");
    }
    if (tabOnetime) {
      tabOnetime.classList.toggle("is-active", !isMonthly);
      tabOnetime.setAttribute("aria-selected", !isMonthly ? "true" : "false");
    }

    var items = isMonthly ? MONTHLY_TIERS : ONETIME_TIERS;
    grid.classList.toggle("is-four-up", !isMonthly);
    grid.textContent = "";

    items.forEach(function (tier) {
      var card = el("article", {
        className: "atelier-tier-card" + (tier.featured ? " is-featured" : "")
      });

      var top = el("div", { className: "atelier-tier-top" });
      top.appendChild(el("span", {
        className: "house-code" + (tier.featured ? " house-code-lemon" : "")
      }, tier.code));
      top.appendChild(el("span", { className: "atelier-cadence" }, tier.cadence));
      card.appendChild(top);

      card.appendChild(el("div", { className: "atelier-price" }, tier.price));
      card.appendChild(el("h3", { className: "atelier-tier-title" }, tier.title));
      card.appendChild(el("p", { className: "atelier-tier-summary" }, tier.summary));

      var ul = el("ul", { className: "atelier-tier-points" });
      tier.points.forEach(function (pt) {
        ul.appendChild(el("li", null, pt));
      });
      card.appendChild(ul);

      var foot = el("div", { className: "atelier-tier-foot" });
      var cta = el("a", {
        className: "btn " + (tier.featured ? "btn-ruby" : "btn-couture"),
        href: tier.cta_href,
        target: "_blank",
        rel: "noopener noreferrer"
      }, tier.cta_label);
      foot.appendChild(cta);
      card.appendChild(foot);

      grid.appendChild(card);
    });
  }

  function init() {
    var tabMonthly = document.getElementById("tabMonthly");
    var tabOnetime = document.getElementById("tabOnetime");
    if (tabMonthly) {
      tabMonthly.addEventListener("click", function () { showTiers("monthly"); });
    }
    if (tabOnetime) {
      tabOnetime.addEventListener("click", function () { showTiers("onetime"); });
    }
    showTiers("monthly");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
