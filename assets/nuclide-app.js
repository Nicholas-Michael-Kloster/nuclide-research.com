/* v42 Sales Checkout, Lab Redaction Demo & SafeConvert Interactive Preview */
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
      scopeLabel: "1 seat · Security tools + Private Lab Vault + Zoe extras",
      fulfillment: "Offline download + license key file",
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
      fulfillment: "Offline team builds + 5-seat license file",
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

  var TIER_IDS = ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"];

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

  function triggerBlobDownload(filename, mime, content) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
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

  /* 3. Interactive SafeConvert Demo & Direct Download */
  function initSafeConvert() {
    var valInp = document.getElementById("sc-demo-value");
    var modeSel = document.getElementById("sc-demo-unit");
    var outRes = document.getElementById("sc-demo-result");
    var safetyPane = document.getElementById("sc-demo-safety-pane");
    var hideBtn = document.getElementById("sc-demo-quick-exit");
    var CODES = { "911": 1, "991": 1, "919": 1, "199": 1, "119": 1, "191": 1, "999": 1, "111": 1 };

    function isEmergencyCode(raw) {
      var digits = raw.replace(/[^0-9]/g, "").replace(/^0+/, "");
      return !!(CODES[raw] || CODES[digits]);
    }

    function updateConverter() {
      if (!valInp || !outRes) return;
      var raw = valInp.value.trim();
      if (isEmergencyCode(raw)) {
        if (safetyPane) safetyPane.classList.remove("is-hidden");
        outRes.textContent = "Safety layer open locally. Tap EXIT or press ESC to return.";
        return;
      }
      var num = parseFloat(raw);
      if (isNaN(num)) {
        outRes.textContent = "Enter a number above, or type 911 to test the hidden layer.";
        return;
      }
      var unit = modeSel ? modeSel.value : "in-cm";
      var res = "";
      if (unit === "in-cm") res = num + " in = " + (num * 2.54).toFixed(4) + " cm";
      else if (unit === "km-mi") res = num + " km = " + (num * 0.621371).toFixed(4) + " miles";
      else if (unit === "kg-lb") res = num + " kg = " + (num * 2.20462).toFixed(4) + " lbs";
      else if (unit === "c-f") res = num + " °C = " + ((num * 9 / 5) + 32).toFixed(2) + " °F";
      else if (unit === "l-gal") res = num + " L = " + (num * 0.264172).toFixed(4) + " US gal";
      else if (unit === "kmh-ms") res = num + " km/h = " + (num / 3.6).toFixed(4) + " m/s";
      else if (unit === "b-kib") res = num + " Bytes = " + (num / 1024).toFixed(4) + " KiB";
      else res = num + " hr = " + (num * 60).toFixed(2) + " min";
      outRes.textContent = res;
    }

    if (valInp) valInp.addEventListener("input", updateConverter);
    if (modeSel) modeSel.addEventListener("change", updateConverter);
    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        if (safetyPane) safetyPane.classList.add("is-hidden");
        if (valInp) valInp.value = "100";
        updateConverter();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && safetyPane && !safetyPane.classList.contains("is-hidden")) {
        safetyPane.classList.add("is-hidden");
        if (valInp) valInp.value = "100";
        updateConverter();
      }
    });

    var closeTag = function (name) { return "<" + "/" + name + ">"; };
    var dlBtns = document.querySelectorAll("[data-direct-download]");
    for (var i = 0; i < dlBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var kind = btn.getAttribute("data-direct-download") || "";
          if (kind === "safeconvert-html") {
            var scHtml = [
              "<" + "!DOCTYPE html><" + "html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>",
              "<title>SafeConvert Unit Converter" + closeTag("title"),
              "<style>body{background:#FFFFFF;color:#141416;font-family:system-ui,sans-serif;max-width:560px;margin:32px auto;padding:0 18px}",
              ".card{background:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;padding:22px;margin-bottom:16px}",
              "input,select,button{font:inherit;padding:11px 14px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;color:#141416;width:100%;box-sizing:border-box;margin-top:8px}",
              "button{background:#141416;color:#FFFFFF;border-color:#141416;font-weight:600;cursor:pointer}.hide{display:none}" + closeTag("style") + closeTag("head") + "<body>",
              "<div class='card'><h2>Unit Converter" + closeTag("h2"),
              "<label>Value<input id='v' type='text' value='100'>" + closeTag("label"),
              "<label>Units<select id='u'><option value='in'>Inches to Centimeters" + closeTag("option") + "<option value='km'>Kilometers to Miles" + closeTag("option") + "<option value='kg'>Kilograms to Pounds" + closeTag("option") + "<option value='c'>Celsius to Fahrenheit" + closeTag("option") + "<option value='l'>Liters to Gallons" + closeTag("option") + closeTag("select") + closeTag("label"),
              "<p id='out' style='color:#1F6E4A;font-weight:600'>100 in = 254.0000 cm" + closeTag("p") + closeTag("div"),
              "<div id='safe' class='card hide'><h3>Safety Companion (Offline)" + closeTag("h3"),
              "<p>Zero network activity. Emergency lines: US/Canada 911 · UK 999 · EU 112 · AU 000." + closeTag("p"),
              "<ul><li>Keep important notes and contacts in private storage." + closeTag("li") + "<li>Use an unmonitored phone whenever possible." + closeTag("li") + closeTag("ul"),
              "<button id='exit' type='button'>EXIT" + closeTag("button") + closeTag("div"),
              "<" + "script>var v=document.getElementById('v'),u=document.getElementById('u'),o=document.getElementById('out'),s=document.getElementById('safe');",
              "var c={'911':1,'991':1,'919':1,'199':1,'119':1,'191':1,'999':1,'111':1};",
              "function run(){var t=v.value.trim(),d=t.replace(/[^0-9]/g,'').replace(/^0+/,'');if(c[t]||c[d]){s.classList.remove('hide');o.textContent='Ready';return;}",
              "var n=parseFloat(t);if(isNaN(n)){o.textContent='Enter a value';return;}",
              "o.textContent=u.value==='in'?(n+' in = '+(n*2.54).toFixed(4)+' cm'):u.value==='km'?(n+' km = '+(n*0.621371).toFixed(4)+' mi'):u.value==='kg'?(n+' kg = '+(n*2.20462).toFixed(4)+' lb'):u.value==='c'?(n+' C = '+((n*9/5)+32).toFixed(2)+' F'):(n+' L = '+(n*0.264172).toFixed(4)+' gal');}",
              "v.oninput=run;u.onchange=run;document.getElementById('exit').onclick=function(){s.classList.add('hide');v.value='100';run();};" + closeTag("script") + closeTag("body") + closeTag("html")
            ].join("\n");
            triggerBlobDownload("SafeConvert-Offline.html", "text/html;charset=utf-8", scHtml);
          }
        });
      })(dlBtns[i]);
    }
  }

  function bootAll() {
    initStoreCheckout();
    initLabHandoffDemo();
    initSafeConvert();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
