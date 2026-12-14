/* v43 Sales Checkout & Local Lab Redaction Demo */
(function () {
  "use strict";

  var TIERS = {
    "workbench-pro": {
      id: "workbench-pro",
      name: "Nuclide Workbench Pro",
      price: 299,
      priceDisplay: "$299",
      priceWithUnit: "$299 USD",
      billingLabel: "One-time payment (v1.x)",
      totalLabel: "One-Time Total",
      scopeLabel: "1 seat · All 6 tools + Zoe extras",
      fulfillment: "Local download package + license key file",
      ctaDefault: "Buy Pro · $299",
      ctaStripe: "Checkout · $299"
    },
    "workbench-team": {
      id: "workbench-team",
      name: "Nuclide Workbench Team / Lab",
      price: 1995,
      priceDisplay: "$1,995/yr",
      priceWithUnit: "$1,995 / yr",
      billingLabel: "Annual license (5 seats)",
      totalLabel: "Annual Total",
      scopeLabel: "5 seats · Security team or 5-person research lab",
      fulfillment: "Team download package + 5-seat license file",
      ctaDefault: "Buy Team · $1,995/yr",
      ctaStripe: "Subscribe · $1,995/yr"
    },
    "workbench-enterprise": {
      id: "workbench-enterprise",
      name: "Nuclide Workbench Enterprise",
      price: 6000,
      priceDisplay: "$6,000/yr",
      priceWithUnit: "$6,000 / yr",
      billingLabel: "Annual site license (25 seats)",
      totalLabel: "Annual Site Total",
      scopeLabel: "25 seats · Custom setup · Net-30 invoicing",
      fulfillment: "Site package + Net-30 invoice or card checkout",
      ctaDefault: "Order Enterprise · $6,000/yr",
      ctaStripe: "Subscribe · $6,000/yr"
    },
    "audit-sprint": {
      id: "audit-sprint",
      name: "On-Site Setup Sprint",
      price: 5000,
      priceDisplay: "$5,000",
      priceWithUnit: "$5,000 Deposit",
      billingLabel: "Fixed-scope setup ($5,000 - $15,000 total; $5,000 deposit)",
      totalLabel: "Deposit",
      scopeLabel: "1-2 week direct installation for your team or lab",
      fulfillment: "Direct setup, redaction rules & team onboarding",
      ctaDefault: "Book Setup Sprint · $5,000",
      ctaStripe: "Pay Deposit · $5,000"
    }
  };

  function copyToClipboard(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-offscreen";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  /* 1. Store Checkout & Order Builder */
  function initStoreCheckout() {
    var panel = document.getElementById("ablation-store-checkout");
    if (!panel) return;

    var stripeUrl = (panel.getAttribute("data-stripe-url") || "").trim();
    var workerUrl = (panel.getAttribute("data-worker-url") || "").trim();
    var salesEmail = (panel.getAttribute("data-sales-email") || "ablation@nuclide-research.com").trim();
    var stripeLinks = {};
    try {
      var rawLinks = panel.getAttribute("data-stripe-links") || "{}";
      stripeLinks = JSON.parse(rawLinks) || {};
    } catch (e) {
      stripeLinks = {};
    }

    var emailInp = document.getElementById("buyer-email");
    var orgInp = document.getElementById("buyer-org");
    var notesInp = document.getElementById("buyer-github");
    var buyBtn = document.getElementById("btn-buy-ablation");
    var copyBtn = document.getElementById("btn-copy-ablation-quote");
    var statusEl = document.getElementById("store-checkout-status");

    var sumProduct = document.getElementById("summary-product");
    var sumScope = document.getElementById("summary-scope");
    var sumTotalLbl = document.getElementById("summary-total-label");
    var sumTotalAmt = document.getElementById("summary-total-amount");

    var activeTierId = "workbench-pro";

    function resolveStripeUrl(tierId) {
      var direct = (stripeLinks[tierId] || "").trim();
      if (direct.indexOf("https://") === 0) return direct;
      if (stripeUrl.indexOf("https://") === 0 && tierId === "workbench-pro") return stripeUrl;
      return "";
    }

    function selectTier(tierId, shouldScroll) {
      if (!TIERS[tierId]) return;
      activeTierId = tierId;
      refreshUi();
      if (shouldScroll) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function buildOrderId() {
      var d = new Date();
      var y = d.getUTCFullYear();
      var m = String(d.getUTCMonth() + 1).padStart(2, "0");
      var day = String(d.getUTCDate()).padStart(2, "0");
      var rnd = String(Math.floor(1000 + Math.random() * 9000));
      return "NUC-" + y + m + day + "-" + rnd;
    }

    function buildQuoteText(orderId) {
      var tier = TIERS[activeTierId] || TIERS["workbench-pro"];
      var email = emailInp ? emailInp.value.trim() : "";
      var org = orgInp ? orgInp.value.trim() : "";
      var notes = notesInp ? notesInp.value.trim() : "";
      return [
        "Nuclide Workbench Order [" + orderId + "]",
        "Plan: " + tier.name,
        "Price: " + tier.priceWithUnit + " (" + tier.billingLabel + ")",
        "Includes: " + tier.scopeLabel,
        "Delivery: " + tier.fulfillment,
        "Email: " + (email || "[enter email]"),
        "Team / Lab: " + (org || "[optional]"),
        "Notes / PO: " + (notes || "[optional]"),
        "Contact: " + salesEmail
      ].join("\n");
    }

    function refreshUi() {
      var tier = TIERS[activeTierId] || TIERS["workbench-pro"];
      var directLink = resolveStripeUrl(activeTierId);
      var hasOnline = directLink.length > 0 || workerUrl.indexOf("https://") === 0;

      if (sumProduct) sumProduct.textContent = tier.name;
      if (sumScope) sumScope.textContent = tier.scopeLabel;
      if (sumTotalLbl) sumTotalLbl.textContent = tier.totalLabel;
      if (sumTotalAmt) sumTotalAmt.textContent = tier.priceWithUnit;

      if (buyBtn) {
        buyBtn.textContent = hasOnline ? tier.ctaStripe : tier.ctaDefault;
      }
      if (copyBtn) {
        copyBtn.textContent = "Copy " + tier.priceDisplay + " Quote / PO";
      }

      var chips = panel.querySelectorAll("[data-tier-toggle]");
      for (var i = 0; i < chips.length; i += 1) {
        var tid = chips[i].getAttribute("data-tier-toggle");
        var isOn = tid === activeTierId;
        chips[i].classList.toggle("is-active", isOn);
        chips[i].setAttribute("aria-pressed", isOn ? "true" : "false");
      }

      var cards = document.querySelectorAll("[data-tier-card]");
      for (var j = 0; j < cards.length; j += 1) {
        var cid = cards[j].getAttribute("data-tier-card");
        cards[j].classList.toggle("is-selected", cid === activeTierId);
      }
    }

    function launchCheckout(tierId) {
      if (tierId && TIERS[tierId]) {
        activeTierId = tierId;
        refreshUi();
      }
      var tier = TIERS[activeTierId] || TIERS["workbench-pro"];
      var email = emailInp ? emailInp.value.trim() : "";
      var org = orgInp ? orgInp.value.trim() : "";
      var notes = notesInp ? notesInp.value.trim() : "";
      var orderId = buildOrderId();

      var directLink = resolveStripeUrl(activeTierId);
      if (directLink) {
        var sep = directLink.indexOf("?") === -1 ? "?" : "&";
        var target = directLink + sep + "client_reference_id=" + encodeURIComponent(orderId);
        if (email) target += "&prefilled_email=" + encodeURIComponent(email);
        window.open(target, "_blank", "noopener");
        if (statusEl) statusEl.textContent = "Opened Stripe Checkout (" + orderId + ").";
        return;
      }

      if (workerUrl.indexOf("https://") === 0) {
        var q = [
          "sku=" + encodeURIComponent(activeTierId),
          "order_id=" + encodeURIComponent(orderId)
        ];
        if (email) q.push("email=" + encodeURIComponent(email));
        if (org) q.push("org=" + encodeURIComponent(org));
        if (notes) q.push("notes=" + encodeURIComponent(notes));
        var wsep = workerUrl.indexOf("?") === -1 ? "?" : "&";
        window.open(workerUrl + wsep + q.join("&"), "_blank", "noopener");
        if (statusEl) statusEl.textContent = "Opened Stripe Checkout (" + orderId + ").";
        return;
      }

      var manifest = buildQuoteText(orderId);
      var subj = encodeURIComponent("Order: " + tier.name + " (" + tier.priceDisplay + ") [" + orderId + "]");
      var body = encodeURIComponent(manifest + "\n\nPlease send the payment link or Net-30 invoice and download package.");
      var mailto = "mailto:" + salesEmail + "?subject=" + subj + "&body=" + body;
      window.location.href = mailto;
      copyToClipboard(manifest, function () {});
      if (statusEl) {
        statusEl.textContent = "Order " + orderId + " copied and email draft opened to " + salesEmail + ".";
      }
    }

    var tierChips = panel.querySelectorAll("[data-tier-toggle]");
    for (var i = 0; i < tierChips.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectTier(btn.getAttribute("data-tier-toggle"), false);
        });
      })(tierChips[i]);
    }

    var selectBtns = document.querySelectorAll("[data-select-tier]");
    for (var s = 0; s < selectBtns.length; s += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectTier(btn.getAttribute("data-select-tier"), true);
        });
      })(selectBtns[s]);
    }

    var checkoutBtns = document.querySelectorAll("[data-checkout-sku]");
    for (var c = 0; c < checkoutBtns.length; c += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          launchCheckout(btn.getAttribute("data-checkout-sku"));
        });
      })(checkoutBtns[c]);
    }

    if (buyBtn) {
      buyBtn.addEventListener("click", function () {
        launchCheckout(activeTierId);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var orderId = buildOrderId();
        var quote = buildQuoteText(orderId);
        copyToClipboard(quote, function (ok) {
          if (statusEl) {
            statusEl.textContent = ok
              ? "Copied quote " + orderId + " to clipboard."
              : "Copy failed. Email " + salesEmail + " directly.";
          }
        });
      });
    }

    refreshUi();
  }

  /* 2. Interactive Zoe Lab Redaction & Local Re-Hydration Demo (0 network calls) */
  function initLabHandoffDemo() {
    var root = document.getElementById("lab-handoff-demo");
    if (!root) return;

    var termsEl = document.getElementById("lab-protected-terms");
    var draftEl = document.getElementById("lab-draft-input");
    var scanBtn = document.getElementById("lab-scan-btn");
    var sampleBtn = document.getElementById("lab-sample-btn");
    var copyBtn = document.getElementById("lab-copy-sanitized-btn");
    var rehydrateBtn = document.getElementById("lab-rehydrate-btn");
    var outSanitized = document.getElementById("lab-sanitized-output");
    var outStats = document.getElementById("lab-redaction-stats");
    var outRehydrated = document.getElementById("lab-rehydrated-output");
    var rehydrateWrap = document.getElementById("lab-rehydrate-wrap");

    var lastTokenMap = {};
    var lastSanitized = "";

    var SAMPLE_TERMS = "GENE-NOVEL-42, Assay-X7";
    var SAMPLE_DRAFT = [
      "Fix our Python chart script for GENE-NOVEL-42 in Assay-X7.",
      "Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).",
      "Compound CMPD-8841 tested on >seq_target_01 ACGTACGTACGTACGTACGTAGG."
    ].join("\n");

    function escapeRegex(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function runScan() {
      if (!draftEl || !outSanitized) return;
      var text = draftEl.value || "";
      var rawTerms = (termsEl ? termsEl.value : "").split(",");
      var customTerms = [];
      for (var t = 0; t < rawTerms.length; t += 1) {
        var cleaned = rawTerms[t].trim();
        if (cleaned) customTerms.push(cleaned);
      }
      customTerms.sort(function (a, b) { return b.length - a.length; });

      var tokenMap = {};
      var valueToToken = {};
      var counters = {};
      var totalHits = 0;

      function replaceMatch(prefix, original) {
        var key = prefix + "::" + original;
        if (valueToToken[key]) {
          totalHits += 1;
          return valueToToken[key];
        }
        counters[prefix] = (counters[prefix] || 0) + 1;
        var idx = String(counters[prefix]);
        while (idx.length < 3) idx = "0" + idx;
        var placeholder = "[" + prefix + "_" + idx + "]";
        valueToToken[key] = placeholder;
        tokenMap[placeholder] = original;
        totalHits += 1;
        return placeholder;
      }

      var result = text;
      var patterns = [
        { prefix: "SECRET", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|AIza[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g },
        { prefix: "CHEM", re: /\bInChI=1S\/[^\s]+|\b[A-Z]{14}-[A-Z]{10}-[A-Z]\b|\bCHEMBL\d+\b|\b(?:CMPD|CPD|PLATE|WELL|ASSAY|LOT)[-_][A-Z0-9-]{2,}\b/g },
        { prefix: "BIO_SEQ", re: />[A-Za-z0-9_.\-|]{3,}|\b[ACGTUNacgtun]{18,}\b/g },
        { prefix: "CLINICAL_ID", re: /\b(?:IRB|NCT|MRN|SUBJECT|SAMPLE|SPECIMEN|PATIENT)[-_:#]?\s*[A-Z0-9-]{3,}\b/g },
        { prefix: "GRANT", re: /\b(?:[RFUKPT]\d{2}[A-Z]{2}\d{6}|NSF[- ]?\d{7})\b/g },
        { prefix: "EMAIL", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
        { prefix: "PATH", re: /(?:\/(?:home|Users|mnt|media|srv|var\/data)\/[^\s"'<>(),;]+|[A-Za-z]:\\[^\s"'<>(),;]+)/g }
      ];

      for (var p = 0; p < patterns.length; p += 1) {
        (function (spec) {
          result = result.replace(spec.re, function (m) {
            return replaceMatch(spec.prefix, m);
          });
        })(patterns[p]);
      }

      for (var c = 0; c < customTerms.length; c += 1) {
        var termRe = new RegExp("\\b" + escapeRegex(customTerms[c]) + "\\b", "gi");
        result = result.replace(termRe, function (m) {
          return replaceMatch("LAB_TERM", m);
        });
      }

      lastTokenMap = tokenMap;
      lastSanitized = result;
      outSanitized.textContent = result || "(Enter a draft on the left.)";
      if (rehydrateWrap) rehydrateWrap.classList.add("is-hidden");

      var uniqueCount = Object.keys(tokenMap).length;
      if (outStats) {
        outStats.textContent = "";
        var pills = [
          "Hidden: " + totalHits + " items (" + uniqueCount + " tokens)",
          "Raw data sent: 0",
          "Runs 100% locally"
        ];
        for (var k = 0; k < pills.length; k += 1) {
          var sp = document.createElement("span");
          sp.className = "lab-stat-pill";
          sp.textContent = pills[k];
          outStats.appendChild(sp);
        }
      }
    }

    function runRehydrate() {
      if (!outRehydrated || !rehydrateWrap) return;
      var tokens = Object.keys(lastTokenMap);
      var simulatedReply = tokens.length
        ? "External AI reply: Normalize " + tokens[0] + " values" +
          (tokens.length > 1 ? ", group replicates by " + tokens[1] + "," : "") +
          " and plot error bars."
        : "Click Redact Locally first.";
      var restored = simulatedReply;
      for (var i = 0; i < tokens.length; i += 1) {
        restored = restored.split(tokens[i]).join(lastTokenMap[tokens[i]]);
      }
      outRehydrated.textContent = restored;
      rehydrateWrap.classList.remove("is-hidden");
    }

    if (scanBtn) scanBtn.addEventListener("click", runScan);
    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        if (termsEl) termsEl.value = SAMPLE_TERMS;
        if (draftEl) draftEl.value = SAMPLE_DRAFT;
        runScan();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastSanitized) return;
        copyToClipboard(lastSanitized, function (ok) {
          copyBtn.textContent = ok ? "Copied" : "Copy Failed";
          window.setTimeout(function () { copyBtn.textContent = "Copy Redacted Prompt"; }, 1800);
        });
      });
    }
    if (rehydrateBtn) rehydrateBtn.addEventListener("click", runRehydrate);

    runScan();
  }

  /* 3. Screenshot Gallery Category Filters */
  function initGalleryFilter() {
    var bars = document.querySelectorAll("[data-gallery-bar]");
    for (var b = 0; b < bars.length; b += 1) {
      (function (bar) {
        var gridId = bar.getAttribute("data-gallery-bar") || "";
        var grid = gridId ? document.getElementById(gridId) : null;
        if (!grid) return;
        var buttons = bar.querySelectorAll("[data-gallery-filter]");
        var cards = grid.querySelectorAll("[data-shot-cat]");

        function applyFilter(cat) {
          for (var i = 0; i < buttons.length; i += 1) {
            var isMatch = buttons[i].getAttribute("data-gallery-filter") === cat;
            buttons[i].classList.toggle("is-active", isMatch);
            buttons[i].setAttribute("aria-pressed", isMatch ? "true" : "false");
          }
          for (var j = 0; j < cards.length; j += 1) {
            var cardCat = cards[j].getAttribute("data-shot-cat") || "";
            var show = cat === "all" || cardCat === cat;
            cards[j].classList.toggle("is-hidden", !show);
          }
        }

        for (var k = 0; k < buttons.length; k += 1) {
          (function (btn) {
            btn.addEventListener("click", function () {
              applyFilter(btn.getAttribute("data-gallery-filter") || "all");
            });
          })(buttons[k]);
        }
      })(bars[b]);
    }
  }

  /* 4. Zero-Dependency Click-to-Zoom Screenshot Lightbox */
  function initShotLightbox() {
    var imgs = document.querySelectorAll(".app-shot-frame img");
    if (!imgs.length) return;

    var overlay = null;
    var captionEl = null;
    var closeBtn = null;
    var zoomImg = null;

    function closeBox() {
      if (!overlay) return;
      overlay.classList.add("is-hidden");
      document.body.classList.remove("modal-open");
    }

    function ensureOverlay() {
      if (overlay) return;
      overlay = document.createElement("div");
      overlay.className = "shot-lightbox is-hidden";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Expanded product screenshot");

      var inner = document.createElement("div");
      inner.className = "shot-lightbox-inner";

      var topRow = document.createElement("div");
      topRow.className = "shot-lightbox-bar";
      captionEl = document.createElement("span");
      captionEl.className = "shot-lightbox-caption";
      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-on-dark shot-lightbox-close";
      closeBtn.textContent = "Close";
      topRow.appendChild(captionEl);
      topRow.appendChild(closeBtn);

      zoomImg = document.createElement("img");
      zoomImg.className = "shot-lightbox-img";
      zoomImg.alt = "";

      inner.appendChild(topRow);
      inner.appendChild(zoomImg);
      overlay.appendChild(inner);
      document.body.appendChild(overlay);

      closeBtn.addEventListener("click", closeBox);
      overlay.addEventListener("click", function (ev) {
        if (ev.target === overlay) closeBox();
      });
    }

    function openBox(src, title) {
      ensureOverlay();
      zoomImg.src = src;
      zoomImg.alt = title;
      captionEl.textContent = title;
      overlay.classList.remove("is-hidden");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && overlay && !overlay.classList.contains("is-hidden")) {
        closeBox();
      }
    });

    for (var i = 0; i < imgs.length; i += 1) {
      (function (img) {
        img.setAttribute("tabindex", "0");
        img.setAttribute("title", "Click to enlarge");
        var card = img.closest(".shot-card");
        var h3 = card ? card.querySelector("h3") : null;
        var label = (h3 && h3.textContent) ? h3.textContent.trim() : (img.alt || "Product screenshot");
        img.addEventListener("click", function () { openBox(img.src, label); });
        img.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openBox(img.src, label);
          }
        });
      })(imgs[i]);
    }
  }

  /* 5. Interactive 6-Layer Cyber-Physical Stack Explorer & CLI Copy Buttons */
  function initCyberPhysicalExplorer() {
    var root = document.getElementById("cyber-physical-stack-explorer");
    if (root) {
      var tabs = root.querySelectorAll("[data-cp-tab]");
      var panels = root.querySelectorAll("[data-cp-panel]");

      function activateTab(key, focusTab) {
        for (var i = 0; i < tabs.length; i += 1) {
          var tKey = tabs[i].getAttribute("data-cp-tab") || "";
          var isSel = tKey === key;
          tabs[i].classList.toggle("is-active", isSel);
          tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
          tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
          if (isSel && focusTab) {
            tabs[i].focus();
          }
        }
        for (var j = 0; j < panels.length; j += 1) {
          var pKey = panels[j].getAttribute("data-cp-panel") || "";
          var isMatch = pKey === key;
          panels[j].classList.toggle("is-hidden", !isMatch);
          if (isMatch) {
            panels[j].removeAttribute("hidden");
          } else {
            panels[j].setAttribute("hidden", "");
          }
        }
      }

      for (var k = 0; k < tabs.length; k += 1) {
        (function (tab, idx) {
          tab.addEventListener("click", function () {
            activateTab(tab.getAttribute("data-cp-tab") || "ics", false);
          });
          tab.addEventListener("keydown", function (ev) {
            var nextIdx = -1;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
              nextIdx = (idx + 1) % tabs.length;
            } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
              nextIdx = (idx - 1 + tabs.length) % tabs.length;
            } else if (ev.key === "Home") {
              nextIdx = 0;
            } else if (ev.key === "End") {
              nextIdx = tabs.length - 1;
            }
            if (nextIdx !== -1) {
              ev.preventDefault();
              var nextKey = tabs[nextIdx].getAttribute("data-cp-tab") || "ics";
              activateTab(nextKey, true);
            }
          });
        })(tabs[k], k);
      }
    }

    var copyBtns = document.querySelectorAll("[data-copy-cmd]");
    for (var c = 0; c < copyBtns.length; c += 1) {
      (function (btn) {
        var defaultLabel = (btn.textContent || "Copy Command").trim();
        btn.addEventListener("click", function () {
          var cmd = btn.getAttribute("data-copy-cmd") || "";
          if (!cmd) return;
          copyToClipboard(cmd, function (ok) {
            btn.textContent = ok ? "Copied Command" : "Copy Failed";
            window.setTimeout(function () {
              btn.textContent = defaultLabel;
            }, 1800);
          });
        });
      })(copyBtns[c]);
    }
  }

  function bootAll() {
    initStoreCheckout();
    initLabHandoffDemo();
    initGalleryFilter();
    initShotLightbox();
    initCyberPhysicalExplorer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
