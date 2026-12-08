/* ABL∀TION Interactive Pricing, PO & Copy Helper (Zero-CDN, Zero-Storage) */
(function () {
  "use strict";

  /* Optional live Squarespace Pay Links or Stripe Payment Links.
   * Drop live URLs here to route Card Checkout straight to hosted 1-click card payment.
   */
  var CHECKOUT_LINKS = {
    pro_1yr: "",
    pro_2yr: "",
    team_1yr: "",
    team_2yr: ""
  };

  var SALES_EMAIL = "ablation@nuclide-research.com";
  var IDA_ULTIMATE_ANNUAL = 8599;

  var TIERS = {
    pro: {
      name: "ABL∀TION Pro (Commercial Individual)",
      unitPrice: 790,
      renewalPrice: 590,
      minSeats: 1,
      maxSeats: 10,
      fallback: "Perpetual Fallback included after 12 months",
      license: "Commercial Non-GPL + All 37+ ISAs + Automotive ECU + AI Agent Bridge"
    },
    team: {
      name: "ABL∀TION Team (Commercial Multi-Seat)",
      unitPrice: 1950,
      renewalPrice: 1490,
      minSeats: 1,
      maxSeats: 50,
      fallback: "Perpetual Fallback included after 12 months",
      license: "Commercial Non-GPL + FORGE CI Gate + SARIF/YARA + Signed Offline + Priority SLA"
    },
    enterprise: {
      name: "ABL∀TION Enterprise / Site License",
      unitPrice: 14500,
      renewalPrice: 14500,
      minSeats: 1,
      maxSeats: 10,
      isSiteBase: true,
      fallback: "Air-gapped signed offline bundles + SSDF/CISA/MIL-HDBK-115C Compliance Packet",
      license: "Site-Wide / Floating Licensing + Compliance Attestation + Dedicated Engineering SLA"
    }
  };

  function fmtUsd(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        onDone(true);
      }, function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    onDone(ok);
  }

  function initCopyButtons() {
    var btns = document.querySelectorAll("[data-copy-text]");
    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var payload = btn.getAttribute("data-copy-text") || "";
          var orig = btn.textContent;
          copyText(payload, function (ok) {
            btn.textContent = ok ? "Copied" : "Select & Copy";
            window.setTimeout(function () {
              btn.textContent = orig;
            }, 1800);
          });
        });
      })(btns[i]);
    }
  }

  function initCheckoutBuilder() {
    var root = document.getElementById("ablation-checkout");
    if (!root) return;

    var state = {
      tier: "team",
      seats: 3,
      years: 1,
      payment: "card"
    };

    var tierBtns = root.querySelectorAll("[data-tier]");
    var termBtns = root.querySelectorAll("[data-years]");
    var payBtns = root.querySelectorAll("[data-payment]");
    var seatDec = document.getElementById("seat-dec");
    var seatInc = document.getElementById("seat-inc");
    var seatVal = document.getElementById("seat-val");
    var seatLabel = document.getElementById("seat-unit-label");

    var outTier = document.getElementById("sum-tier");
    var outSeats = document.getElementById("sum-seats");
    var outTerm = document.getElementById("sum-term");
    var outRenewal = document.getElementById("sum-renewal");
    var outTotal = document.getElementById("sum-total");
    var outSavings = document.getElementById("sum-savings");
    var btnOrder = document.getElementById("btn-open-order");
    var btnCard = document.getElementById("btn-card-checkout");
    var btnCopy = document.getElementById("btn-copy-quote");
    var copyStatus = document.getElementById("copy-status");

    function setActive(list, attr, val) {
      for (var i = 0; i < list.length; i += 1) {
        var isMatch = list[i].getAttribute(attr) === String(val);
        if (isMatch) {
          list[i].classList.add("is-active");
          list[i].setAttribute("aria-pressed", "true");
        } else {
          list[i].classList.remove("is-active");
          list[i].setAttribute("aria-pressed", "false");
        }
      }
    }

    function computeQuote() {
      var spec = TIERS[state.tier] || TIERS.team;
      var seats = Math.max(spec.minSeats, Math.min(spec.maxSeats, state.seats));
      state.seats = seats;

      var annualList = spec.unitPrice * seats;
      var volDiscount = (!spec.isSiteBase && seats >= 5) ? 0.10 : 0.0;
      var termDiscount = state.years === 2 ? 0.10 : 0.0;
      var annualNet = annualList * (1 - volDiscount);
      var totalDue = state.years === 2 ? (annualNet * 2 * (1 - termDiscount)) : annualNet;
      var renewalEst = spec.renewalPrice * seats * (1 - volDiscount);

      var equivSeats = spec.isSiteBase ? Math.max(5, seats * 5) : seats;
      var idaCost = IDA_ULTIMATE_ANNUAL * equivSeats * state.years;
      var savings = Math.max(0, idaCost - totalDue);

      var payLabel = state.payment === "card"
        ? "Corporate Card / Instant Pay Link"
        : (state.payment === "po" ? "Purchase Order / Net-30 Invoice" : "Wire / ACH Transfer");

      var termLabel = state.years === 2 ? "2 Years (10% Multi-Year Lock)" : "1 Year (Annual)";
      var unitLabel = spec.isSiteBase ? (seats === 1 ? "1 Site Package" : seats + " Site Packages") : (seats === 1 ? "1 Seat" : seats + " Seats");

      var quoteText = [
        "ABL∀TION Commercial License Order / Quote Summary",
        "Tier: " + spec.name,
        "Quantity: " + unitLabel,
        "Term: " + termLabel,
        "Payment Method: " + payLabel,
        "Total Due: " + (spec.isSiteBase ? "From " : "") + fmtUsd(totalDue) + " USD",
        "Optional Annual Renewal Estimate: " + fmtUsd(renewalEst) + "/yr USD",
        "Included: " + spec.license,
        "Guarantee: " + spec.fallback,
        "Procurement Contact: " + SALES_EMAIL
      ].join("\n");

      return {
        spec: spec,
        unitLabel: unitLabel,
        termLabel: termLabel,
        payLabel: payLabel,
        totalDue: totalDue,
        renewalEst: renewalEst,
        savings: savings,
        quoteText: quoteText
      };
    }

    function render() {
      var q = computeQuote();
      setActive(tierBtns, "data-tier", state.tier);
      setActive(termBtns, "data-years", state.years);
      setActive(payBtns, "data-payment", state.payment);

      if (seatVal) seatVal.textContent = String(state.seats);
      if (seatLabel) seatLabel.textContent = q.spec.isSiteBase ? "Site Packages" : "Named / Commercial Seats";
      if (outTier) outTier.textContent = q.spec.name;
      if (outSeats) outSeats.textContent = q.unitLabel;
      if (outTerm) outTerm.textContent = q.termLabel;
      if (outRenewal) outRenewal.textContent = fmtUsd(q.renewalEst) + " / yr";
      if (outTotal) outTotal.textContent = (q.spec.isSiteBase ? "From " : "") + fmtUsd(q.totalDue);
      if (outSavings) {
        outSavings.textContent = "Saves " + fmtUsd(q.savings) + " vs IDA Pro Ultimate over " +
          (state.years === 2 ? "2 years" : "1 year") + " with all 37+ ISAs included.";
      }

      var subject = encodeURIComponent("ABL∀TION License Order: " + q.spec.name + " (" + q.unitLabel + ")");
      var body = encodeURIComponent(
        "Hello Nuclide Research Procurement,\n\n" +
        "Please send an invoice / checkout link for the following ABL∀TION commercial license:\n\n" +
        q.quoteText + "\n\n" +
        "Organization Name:\n" +
        "Billing Contact:\n" +
        "Target Start Date:\n"
      );
      var mailtoHref = "mailto:" + SALES_EMAIL + "?subject=" + subject + "&body=" + body;

      if (btnOrder) {
        btnOrder.setAttribute("href", mailtoHref);
        btnOrder.textContent = state.payment === "po" ? "Send PO / Invoice Request" : "Email Order to Procurement";
      }

      if (btnCard) {
        var linkKey = state.tier + "_" + state.years + "yr";
        var payUrl = CHECKOUT_LINKS[linkKey] || "";
        if (payUrl) {
          btnCard.setAttribute("href", payUrl);
          btnCard.textContent = "Pay by Card Now (" + fmtUsd(q.totalDue) + ")";
        } else {
          var cardSubj = encodeURIComponent("Instant Card Pay Link Request: " + q.spec.name + " (" + q.unitLabel + ")");
          btnCard.setAttribute("href", "mailto:" + SALES_EMAIL + "?subject=" + cardSubj + "&body=" + body);
          btnCard.textContent = "Request Instant Card Pay Link (" + (q.spec.isSiteBase ? "From " : "") + fmtUsd(q.totalDue) + ")";
        }
      }
    }

    for (var i = 0; i < tierBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          state.tier = btn.getAttribute("data-tier") || "team";
          if (state.tier === "pro" || state.tier === "enterprise") {
            state.seats = 1;
          } else if (state.tier === "team" && state.seats < 3) {
            state.seats = 3;
          }
          render();
        });
      })(tierBtns[i]);
    }

    for (var j = 0; j < termBtns.length; j += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          state.years = Number(btn.getAttribute("data-years")) === 2 ? 2 : 1;
          render();
        });
      })(termBtns[j]);
    }

    for (var k = 0; k < payBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          state.payment = btn.getAttribute("data-payment") || "card";
          render();
        });
      })(payBtns[k]);
    }

    if (seatDec) {
      seatDec.addEventListener("click", function () {
        state.seats = Math.max(1, state.seats - 1);
        render();
      });
    }
    if (seatInc) {
      seatInc.addEventListener("click", function () {
        var maxS = (TIERS[state.tier] && TIERS[state.tier].maxSeats) || 50;
        state.seats = Math.min(maxS, state.seats + 1);
        render();
      });
    }

    if (btnCopy) {
      btnCopy.addEventListener("click", function () {
        var q = computeQuote();
        copyText(q.quoteText, function (ok) {
          if (copyStatus) {
            copyStatus.textContent = ok
              ? "Quote copied to clipboard for internal approval or procurement."
              : "Clipboard unavailable; use Email Order to Procurement above.";
            window.setTimeout(function () {
              copyStatus.textContent = "";
            }, 3500);
          }
        });
      });
    }

    /* Quick-select buttons on pricing tier cards */
    var quickSelects = document.querySelectorAll("[data-select-tier]");
    for (var m = 0; m < quickSelects.length; m += 1) {
      (function (el) {
        el.addEventListener("click", function (ev) {
          var targetTier = el.getAttribute("data-select-tier");
          if (targetTier && TIERS[targetTier]) {
            ev.preventDefault();
            state.tier = targetTier;
            state.seats = targetTier === "team" ? 3 : 1;
            render();
            root.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      })(quickSelects[m]);
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCopyButtons();
    initCheckoutBuilder();
  });
})();
