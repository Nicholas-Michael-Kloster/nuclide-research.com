/* Nuclide Research Interactive Multi-Product Storefront & Free Zoe Browser Chat (Zero-CDN, Zero-Storage, CSP-Safe) */
(function () {
  "use strict";

  var CATALOG = {
    "ablation": {
      id: "ablation",
      name: "ABL∀TION + GEM",
      shortName: "ABL∀TION + GEM",
      price: 200,
      repo: "Nicholas-Michael-Kloster/ablation",
      compareNote: "Saves $8,399+ in Year 1 vs $8,599/yr per-seat disassembler subscriptions."
    },
    "cerotto": {
      id: "cerotto",
      name: "CEROTTO + GEM",
      shortName: "CEROTTO + GEM",
      price: 149,
      repo: "Nicholas-Michael-Kloster/cerotto",
      compareNote: "Saves $3,850+/yr vs annual enterprise DFIR & endpoint forensic suites."
    },
    "cryptogate": {
      id: "cryptogate",
      name: "Nuclide CryptoGate Pro + PQC Lab Kit",
      shortName: "CryptoGate Pro",
      price: 99,
      repo: "Nicholas-Michael-Kloster/nuclide-cryptogate",
      compareNote: "Zero-cloud CNSA 2.0 CBOM, active proof-of-weakness verifiers & 8-lab kit ($0 recurring)."
    },
    "kevlar": {
      id: "kevlar",
      name: "KEVLAR MCP Proxy Firewall",
      shortName: "KEVLAR Firewall",
      price: 79,
      repo: "Nicholas-Michael-Kloster/kevlar",
      compareNote: "Zero-trust MCP prompt-injection CDR, tool-registry lock & Egress DLP forever."
    },
    "frontier-os": {
      id: "frontier-os",
      name: "Zoe Frontier OS + Cyberdeck CAD Kit",
      shortName: "Zoe Frontier OS",
      price: 59,
      repo: "Nicholas-Michael-Kloster/zoe-frontier-os",
      compareNote: "Includes full GEM 3.1 desktop OS, MOS 6581 SID synth, ZoeMono font & 13 printable STLs."
    },
    "fieldglass": {
      id: "fieldglass",
      name: "Fieldglass 4K Optical Studio",
      shortName: "Fieldglass Studio",
      price: 39,
      repo: "Nicholas-Michael-Kloster/fieldglass",
      compareNote: "Offline 4K phone-to-vector SVG, Braille broadside & focus-plate studio ($0 cloud fees)."
    }
  };

  var ALL_IDS = ["ablation", "cerotto", "cryptogate", "kevlar", "frontier-os", "fieldglass"];
  var SEC_IDS = ["ablation", "cerotto", "cryptogate", "kevlar"];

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

  function hashOrderRef(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i += 1) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var hex = (h >>> 0).toString(16).toUpperCase();
    while (hex.length < 8) { hex = "0" + hex; }
    return "NUC-2026-" + hex.slice(0, 6);
  }

  function initCopyButtons() {
    var btns = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var payload = btn.getAttribute("data-copy-target") || "";
          var orig = btn.textContent;
          copyToClipboard(payload, function (ok) {
            btn.textContent = ok ? "Copied" : "Copy manually";
            window.setTimeout(function () { btn.textContent = orig; }, 1800);
          });
        });
      })(btns[i]);
    }
  }

  function computeCartPricing(selectedMap) {
    var chosen = [];
    var rawSum = 0;
    for (var i = 0; i < ALL_IDS.length; i += 1) {
      var id = ALL_IDS[i];
      if (selectedMap[id] && CATALOG[id]) {
        chosen.push(CATALOG[id]);
        rawSum += CATALOG[id].price;
      }
    }
    if (chosen.length === 0) {
      selectedMap.ablation = true;
      chosen.push(CATALOG.ablation);
      rawSum = CATALOG.ablation.price;
    }

    var hasAll6 = chosen.length === 6;
    var hasSec4 = true;
    for (var s = 0; s < SEC_IDS.length; s += 1) {
      if (!selectedMap[SEC_IDS[s]]) { hasSec4 = false; break; }
    }

    // Automatic Best-Price Subadditive Bundle Optimizer:
    // 1. If all 6 selected OR raw total > $449 -> cap at Complete All-Access Vault ($449, includes all 6!)
    // 2. If the 4 security products (+ optional extras) beat individual pricing:
    //    Security Suite ($399) + any extra OS/Fieldglass items, capped at $449 Vault!
    var finalTotal = rawSum;
    var skuKey = chosen.length === 1 ? chosen[0].id : "custom";
    var label = chosen.length === 1 ? chosen[0].name : (chosen.length + " Perpetual Products");
    var savingsNote = chosen.length === 1 ? chosen[0].compareNote : "One-time perpetual ownership across all selected tools ($0 renewals).";
    var upgradedRepos = chosen.map(function (c) { return c.repo; });

    if (hasAll6 || rawSum >= 449) {
      finalTotal = 449;
      skuKey = "bundle-vault";
      label = "Nuclide Complete All-Access Vault (All 6 Products)";
      var savedVault = 625 - 449;
      savingsNote = "Auto-applied Complete Vault discount: all 6 commercial products unlocked for $449 (saves $" + savedVault + " off $625 list).";
      upgradedRepos = ALL_IDS.map(function (k) { return CATALOG[k].repo; });
    } else if (hasSec4) {
      var extraSum = 0;
      for (var j = 0; j < chosen.length; j += 1) {
        if (SEC_IDS.indexOf(chosen[j].id) === -1) extraSum += chosen[j].price;
      }
      if (399 + extraSum < finalTotal) {
        finalTotal = 399 + extraSum;
        if (extraSum === 0) {
          skuKey = "bundle-security";
          label = "Security & AI Defense Suite (4 Products)";
          savingsNote = "Auto-applied Security Suite discount: saves $128 off $527 standalone list.";
        } else if (finalTotal >= 449) {
          finalTotal = 449;
          skuKey = "bundle-vault";
          label = "Nuclide Complete All-Access Vault (All 6 Products)";
          savingsNote = "Auto-upgraded to Complete All-Access Vault ($449 for all 6 products, saving $176).";
          upgradedRepos = ALL_IDS.map(function (k) { return CATALOG[k].repo; });
        } else {
          savingsNote = "Auto-applied Security Suite ($399) + add-on savings ($" + (rawSum - finalTotal) + " saved).";
        }
      }
    } else if (rawSum > 399) {
      var onlySec = true;
      for (var m = 0; m < chosen.length; m += 1) {
        if (SEC_IDS.indexOf(chosen[m].id) === -1) { onlySec = false; break; }
      }
      if (onlySec) {
        finalTotal = 399;
        skuKey = "bundle-security";
        label = "Security & AI Defense Suite (4 Products)";
        savingsNote = "Auto-upgraded to full 4-product Security & AI Defense Suite for $399 (saves $128).";
        upgradedRepos = SEC_IDS.map(function (k) { return CATALOG[k].repo; });
      }
    }

    return {
      chosen: chosen,
      rawSum: rawSum,
      finalTotal: finalTotal,
      skuKey: skuKey,
      label: label,
      savingsNote: savingsNote,
      repos: upgradedRepos
    };
  }

  function initStoreCheckout() {
    var box = document.getElementById("ablation-store-checkout");
    if (!box) return;

    var defaultStripeUrl = (box.getAttribute("data-stripe-url") || "").trim();
    var stripeLinksJson = box.getAttribute("data-stripe-links") || "{}";
    var stripeLinks = {};
    try { stripeLinks = JSON.parse(stripeLinksJson) || {}; } catch (e) { stripeLinks = {}; }
    if (defaultStripeUrl && !stripeLinks.ablation) {
      stripeLinks.ablation = defaultStripeUrl;
    }

    var salesEmail = (box.getAttribute("data-sales-email") || "ablation@nuclide-research.com").trim();
    var scope = "team";
    var selected = {
      "ablation": true,
      "cerotto": false,
      "cryptogate": false,
      "kevlar": false,
      "frontier-os": false,
      "fieldglass": false
    };

    var scopeBtns = box.querySelectorAll("[data-license-scope]");
    var cartChips = box.querySelectorAll("[data-cart-toggle]");
    var catalogToggleBtns = document.querySelectorAll("[data-select-product]");
    var bundleSelectBtns = document.querySelectorAll("[data-select-bundle]");

    var emailInput = document.getElementById("buyer-email");
    var ghInput = document.getElementById("buyer-github");
    var outProduct = document.getElementById("summary-product");
    var outScope = document.getElementById("summary-scope");
    var outTotal = document.getElementById("summary-total-amount");
    var outSavings = document.getElementById("summary-savings-pill");
    var btnBuy = document.getElementById("btn-buy-ablation");
    var btnQuote = document.getElementById("btn-copy-ablation-quote");
    var statusEl = document.getElementById("store-checkout-status");

    function scrollToCheckout() {
      if (box.scrollIntoView) {
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function buildOrderSummary(orderId, pricing) {
      var email = emailInput ? emailInput.value.trim() : "";
      var gh = ghInput ? ghInput.value.trim() : "";
      var scopeLabel = scope === "individual"
        ? "Individual Perpetual (Keep Forever, Updates Included)"
        : "Team & Organization Perpetual (All Internal Seats & Updates Included)";
      var itemNames = pricing.chosen.map(function (c) { return c.name + " ($" + c.price + ")"; }).join(", ");
      return [
        "Nuclide Research - Perpetual Software Order [" + orderId + "]",
        "Order Reference: " + orderId,
        "Package: " + pricing.label,
        "Selected Items: " + itemNames,
        "License Scope: " + scopeLabel,
        "Total One-Time Price: $" + pricing.finalTotal + ".00 USD (0 Subscriptions, Future Updates Included)",
        "Buyer Email: " + (email || "[enter email]"),
        "GitHub Handle / Org (for private repo & signed release access): " + (gh || "[enter GitHub username or org]"),
        "Private Repositories Provisioned: " + pricing.repos.join(", ")
      ].join("\n");
    }

    function refreshUi() {
      var pricing = computeCartPricing(selected);

      for (var i = 0; i < scopeBtns.length; i += 1) {
        var active = scopeBtns[i].getAttribute("data-license-scope") === scope;
        if (active) {
          scopeBtns[i].classList.add("is-active");
          scopeBtns[i].setAttribute("aria-pressed", "true");
        } else {
          scopeBtns[i].classList.remove("is-active");
          scopeBtns[i].setAttribute("aria-pressed", "false");
        }
      }

      for (var c = 0; c < cartChips.length; c += 1) {
        var cid = cartChips[c].getAttribute("data-cart-toggle") || "";
        var on = Boolean(selected[cid]);
        if (on) {
          cartChips[c].classList.add("is-active");
          cartChips[c].setAttribute("aria-pressed", "true");
        } else {
          cartChips[c].classList.remove("is-active");
          cartChips[c].setAttribute("aria-pressed", "false");
        }
      }

      for (var k = 0; k < catalogToggleBtns.length; k += 1) {
        var btn = catalogToggleBtns[k];
        var pid = btn.getAttribute("data-select-product") || "";
        var card = btn.closest ? btn.closest(".product-card") : null;
        var isSel = Boolean(selected[pid]);
        if (card) {
          if (isSel) card.classList.add("is-selected");
          else card.classList.remove("is-selected");
        }
        var pInfo = CATALOG[pid];
        if (pInfo) {
          btn.textContent = isSel
            ? ("Selected in Order ($" + pInfo.price + ") - Checkout Below")
            : ("Add " + pInfo.shortName + " ($" + pInfo.price + " Perpetual)");
          if (isSel) {
            btn.classList.remove("btn-secondary");
            btn.classList.add("btn-primary");
          } else {
            btn.classList.remove("btn-primary");
            btn.classList.add("btn-secondary");
          }
        }
      }

      if (outProduct) outProduct.textContent = pricing.label;
      if (outScope) {
        outScope.textContent = scope === "individual"
          ? "Individual Perpetual (Keep Forever)"
          : "Team Perpetual (Unlimited Internal Seats)";
      }
      if (outTotal) outTotal.textContent = "$" + pricing.finalTotal + " USD";
      if (outSavings) outSavings.textContent = pricing.savingsNote;
      if (btnBuy) {
        btnBuy.textContent = "Purchase Now - $" + pricing.finalTotal + " Perpetual";
      }
      if (btnQuote) {
        btnQuote.textContent = "Copy Formal $" + pricing.finalTotal + " Procurement Quote / PO";
      }
    }

    for (var i = 0; i < scopeBtns.length; i += 1) {
      (function (b) {
        b.addEventListener("click", function () {
          scope = b.getAttribute("data-license-scope") || "team";
          refreshUi();
        });
      })(scopeBtns[i]);
    }

    for (var c = 0; c < cartChips.length; c += 1) {
      (function (chip) {
        chip.addEventListener("click", function () {
          var cid = chip.getAttribute("data-cart-toggle") || "";
          if (!CATALOG[cid]) return;
          var activeCount = 0;
          for (var z = 0; z < ALL_IDS.length; z += 1) {
            if (selected[ALL_IDS[z]]) activeCount += 1;
          }
          if (selected[cid] && activeCount <= 1) {
            if (statusEl) statusEl.textContent = "Keep at least one product selected, or choose another item first.";
            return;
          }
          selected[cid] = !selected[cid];
          refreshUi();
        });
      })(cartChips[c]);
    }

    for (var p = 0; p < catalogToggleBtns.length; p += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-select-product") || "";
          if (!CATALOG[pid]) return;
          if (!selected[pid]) {
            selected[pid] = true;
            refreshUi();
          }
          scrollToCheckout();
        });
      })(catalogToggleBtns[p]);
    }

    for (var b = 0; b < bundleSelectBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var btype = btn.getAttribute("data-select-bundle") || "";
          for (var z = 0; z < ALL_IDS.length; z += 1) {
            var id = ALL_IDS[z];
            if (btype === "bundle-vault") {
              selected[id] = true;
            } else if (btype === "bundle-security") {
              selected[id] = SEC_IDS.indexOf(id) !== -1;
            } else if (btype === "only-ablation") {
              selected[id] = id === "ablation";
            }
          }
          refreshUi();
          scrollToCheckout();
        });
      })(bundleSelectBtns[b]);
    }

    if (btnBuy) {
      btnBuy.addEventListener("click", function () {
        var pricing = computeCartPricing(selected);
        var email = emailInput ? emailInput.value.trim() : "";
        var gh = ghInput ? ghInput.value.trim() : "";
        var orderId = hashOrderRef((email || "guest") + "|" + (gh || "user") + "|" + pricing.skuKey + "|" + pricing.finalTotal + "|" + scope + "|" + String(new Date().toISOString().slice(0, 16)));
        var manifest = buildOrderSummary(orderId, pricing);
        var directStripe = (stripeLinks[pricing.skuKey] || "").trim();

        if (directStripe && (directStripe.indexOf("https://") === 0 || directStripe.indexOf("http://") === 0)) {
          var sep = directStripe.indexOf("?") === -1 ? "?" : "&";
          var params = [];
          if (email) params.push("prefilled_email=" + encodeURIComponent(email));
          var ref = (gh ? gh.replace(/[^A-Za-z0-9_.-]/g, "_") : "") || orderId;
          params.push("client_reference_id=" + encodeURIComponent(ref));
          var dest = params.length ? (directStripe + sep + params.join("&")) : directStripe;
          if (statusEl) {
            statusEl.textContent = "Opening Stripe $" + pricing.finalTotal + " Checkout (" + orderId + ")...";
          }
          window.open(dest, "_blank", "noopener,noreferrer");
          return;
        }

        copyToClipboard(manifest, function () {
          var subj = encodeURIComponent("Nuclide Research Order: " + pricing.label + " ($" + pricing.finalTotal + ") [" + orderId + "]");
          var body = encodeURIComponent(manifest + "\n\nPlease send the live $" + pricing.finalTotal + " Stripe card checkout link (or PDF invoice) and activate private GitHub repository access.");
          var mailUrl = "mailto:" + salesEmail + "?subject=" + subj + "&body=" + body;
          if (statusEl) {
            statusEl.textContent = "Order " + orderId + " ($" + pricing.finalTotal + ") copied to clipboard. Opening email dispatch to " + salesEmail + " for instant Stripe checkout link & private repo activation.";
          }
          window.open(mailUrl, "_blank", "noopener,noreferrer");
        });
      });
    }

    if (btnQuote) {
      btnQuote.addEventListener("click", function () {
        var pricing = computeCartPricing(selected);
        var email = emailInput ? emailInput.value.trim() : "";
        var gh = ghInput ? ghInput.value.trim() : "";
        var orderId = hashOrderRef("QUOTE|" + email + "|" + gh + "|" + pricing.skuKey + "|" + pricing.finalTotal + "|" + scope);
        var quoteText = buildOrderSummary(orderId, pricing) + "\nNotes: " + pricing.savingsNote;
        copyToClipboard(quoteText, function (ok) {
          if (statusEl) {
            statusEl.textContent = ok
              ? ("Copied formal $" + pricing.finalTotal + " Perpetual License Quote (" + orderId + ") to clipboard.")
              : "Quote generated; copy from order fields or email " + salesEmail + ".";
          }
        });
      });
    }

    refreshUi();
  }

  function zoeOfflineReply(userMsg) {
    var q = userMsg.toLowerCase();
    if (q.indexOf("diagnos") !== -1 || q.indexOf("prescri") !== -1 || q.indexOf("medical advice") !== -1 || q.indexOf("legal advice") !== -1) {
      return {
        route: "ABSTAIN (Constitutional Boundary)",
        text: "I abstain from clinical, medical, or legal diagnosis. Zoe outputs are strictly computational research advisories (advisory_only=True, clinical_action_authorized=False). Ask me about Operational Metacognition, our free desktop and phone apps, our 6 perpetual commercial tools, or Papers #01-#39."
      };
    }
    if (q.indexOf("cerotto") !== -1 || q.indexOf("forensic") !== -1 || q.indexOf("dfir") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · CEROTTO + GEM $149)",
        text: "CEROTTO + GEM ($149 one-time perpetual) is our handwritten C11 (1.18 MB stripped native binary) and GTK3 desktop forensics workbench. It answers 'What did the AI agent do on the computer?' by correlating prompts, MCP tool calls, Linux auditd syscalls, and unmounted raw disk or E01 images into citation-verified reports."
      };
    }
    if (q.indexOf("kevlar") !== -1 || q.indexOf("mcp") !== -1 || q.indexOf("firewall") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · KEVLAR $79)",
        text: "KEVLAR ($79 one-time perpetual) is our zero-dependency MCP proxy firewall (151/151 tests, 43.6 us latency). It sits inline between Claude Desktop, Cursor, or custom agents and untrusted MCP servers, stripping hidden prompt injections from tool descriptions, locking the tool registry at handshake, and blocking credential leaks with outbound Egress DLP."
      };
    }
    if (q.indexOf("cryptogate") !== -1 || q.indexOf("cnsa") !== -1 || q.indexOf("quantum") !== -1 || q.indexOf("cbom") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · CryptoGate Pro $99)",
        text: "Nuclide CryptoGate Pro ($99 one-time perpetual) audits codebases offline for Post-Quantum / CNSA 2.0 readiness, emits CycloneDX 1.5 CBOMs and SARIF 2.1.0 alerts, runs active Proof-of-Weakness verifiers with zero false-positive bluffing, verifies PKCS #7 PDF signatures, and includes an 8-lab self-grading Cryptanalysis Workbook."
      };
    }
    if (q.indexOf("frontier") !== -1 || q.indexOf("operating system") !== -1 || q.indexOf("cyberdeck") !== -1 || q.indexOf("sid") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · Zoe Frontier OS $59)",
        text: "Zoe Frontier OS ($59 one-time perpetual) is our zero-dependency pure-Python creative desktop operating system and browser playground: GEM 3.1 window manager, Desktop Publisher, original ZoeMono typeface, 9-voice MOS 6581 SID synthesizer, Logo, 1980s BASIC, Forth, 6-DOF Flight Sim, plus 13 watertight printable STL files for the folding tri-screen hardware workstation."
      };
    }
    if (q.indexOf("fieldglass") !== -1 || q.indexOf("phone") !== -1 || q.indexOf("mobile") !== -1 || q.indexOf("safeconvert") !== -1 || q.indexOf("app") !== -1) {
      return {
        route: "LOCAL COMMIT (Phone & Mobile Apps)",
        text: "We offer three phone & field experiences: (1) Zoe Mobile Companion ($0.00 FREE, Android & iPhone/iPad Swift 6 with 23 built-in offline Zapps); (2) SafeConvert ($0.00 FREE humanitarian personal-safety app disguised as an offline unit converter with zero internet permissions); and (3) Fieldglass Studio ($39 perpetual 4K phone-to-vector SVG, Braille broadside, and optical telemetry pipeline)."
      };
    }
    if (q.indexOf("bundle") !== -1 || q.indexOf("store") !== -1 || q.indexOf("buy") !== -1 || q.indexOf("price") !== -1 || q.indexOf("cost") !== -1 || q.indexOf("ablation") !== -1) {
      return {
        route: "LOCAL COMMIT (Nuclide Store Catalog)",
        text: "Zoe, Zoe Mobile (23 Zapps), SafeConvert, and all 39 papers are 100% free ($0.00). In our Store (/ablation), every paid product is a one-time perpetual license with teams and updates included: ABLATION + GEM ($200), CEROTTO + GEM ($149), CryptoGate Pro ($99), KEVLAR ($79), Zoe Frontier OS ($59), Fieldglass Studio ($39), Security Suite ($399, save $128), or Complete Vault ($449 for all 6, save $176)."
      };
    }
    if (q.indexOf("download") !== -1 || q.indexOf("install") !== -1 || q.indexOf("free") !== -1) {
      return {
        route: "LOCAL COMMIT ($0.00 Browser Co-Pilot)",
        text: "Zoe Desktop and Zoe Mobile (23 Zapps) are completely free ($0.00, GPL-3.0). Click 'Download Zoe Free (.zip)' right below this chat, or run: git clone https://github.com/Nicholas-Michael-Kloster/Zoe.git && cd Zoe && python3 desktop/zoe_desktop.py. Once running locally on port 8088, toggle 'Connect Local Zoe (127.0.0.1:8088)' above to chat with your local 35B model."
      };
    }
    if (q.indexOf("91.26") !== -1 || q.indexOf("token") !== -1 || q.indexOf("partition") !== -1 || q.indexOf("min-cut") !== -1 || q.indexOf("slice") !== -1) {
      return {
        route: "LOCAL COMMIT (Paper #26 Empirical Proof)",
        text: "Across the 30-task stripped-binary benchmark (Paper #26), Zoe handles deterministic boilerplate locally at $0.00 and uses control-flow min-cut slicing on ambiguous multi-sink functions, cutting billed frontier tokens by 91.26% (16,255 down to 1,217 tokens) with a SHA-384 Merkle-verified audit trail."
      };
    }
    if (q.indexOf("shannon") !== -1 || q.indexOf("entropy") !== -1 || q.indexOf("metacog") !== -1 || q.indexOf("sharpness") !== -1 || q.indexOf("150") !== -1) {
      return {
        route: "LOCAL COMMIT (Papers #19-#25)",
        text: "On modern 150,000-token vocabularies, tiny probability dust across thousands of irrelevant tail tokens inflates Shannon entropy even when a model has a clear 65% winner. Zoe replaces raw entropy with tail-robust fourth-power sharpness and thresholded candidate breadth, raising local $0 routing from 17% to 79% while cutting unsafe wrong commits (Papers #19-#25)."
      };
    }
    if (q.indexOf("qwen") !== -1 || q.indexOf("32") !== -1 || q.indexOf("ram") !== -1 || q.indexOf("8088") !== -1 || q.indexOf("local model") !== -1) {
      return {
        route: "LOCAL COMMIT (32-Model Router)",
        text: "Zoe's pure-stdlib router orchestrates 32 local and optional cloud backends, prioritizing Qwen4-35B-A3B (MoE with 3B active parameters per token, lazy mmap loading, and 12K q8_0 KV cache) on 127.0.0.1:8088 so a 32 GiB Linux laptop runs fast 100% offline inference without desktop memory pressure."
      };
    }
    if (q.indexOf("brain") !== -1 || q.indexOf("dorothy") !== -1 || q.indexOf("mri") !== -1 || q.indexOf("3d") !== -1) {
      return {
        route: "LOCAL COMMIT (Dorothy Observatory)",
        text: "Zoe includes the Dorothy 3D Brain Observatory (112,001-vertex MNI152 cortical & CIT168 subcortical meshes, tri-planar MRI cross-sections, and 16-compartment biomechanics simulation). Launch it free in your browser via the 'Open 3D Brain Observatory' button below."
      };
    }
    return {
      route: "LOCAL COMMIT ($0.00 Browser Co-Pilot)",
      text: "Hello! I am Zoe, Nuclide Research's free local-first partner ($0.00, GPL-3.0). Ask me about downloading Zoe Desktop or Zoe Mobile (23 Zapps) free, SafeConvert ($0), our 39 research papers, or our one-time perpetual Store lineup: ABLATION + GEM ($200), CEROTTO + GEM ($149), CryptoGate Pro ($99), KEVLAR ($79), Zoe Frontier OS ($59), and Fieldglass Studio ($39)."
    };
  }

  function initZoeChat() {
    var studio = document.getElementById("zoe-chat-studio");
    if (!studio) return;

    var log = document.getElementById("zoe-chat-log");
    var input = document.getElementById("zoe-chat-input");
    var sendBtn = document.getElementById("zoe-chat-send");
    var clearBtn = document.getElementById("zoe-chat-clear");
    var localToggle = document.getElementById("zoe-connect-local");
    var modeBadge = document.getElementById("zoe-mode-badge");
    var chips = studio.querySelectorAll("[data-zoe-prompt]");
    var useLocalDaemon = false;
    var history = [];

    function appendTurn(role, text, meta) {
      if (!log) return;
      var row = document.createElement("div");
      row.className = role === "user" ? "chat-msg chat-msg-user" : "chat-msg chat-msg-zoe";
      var head = document.createElement("div");
      head.className = "chat-msg-head";
      head.textContent = role === "user" ? "You" : ("Zoe · " + (meta || "$0.00 Browser Co-Pilot"));
      var body = document.createElement("p");
      body.className = "chat-msg-body";
      body.textContent = text;
      row.appendChild(head);
      row.appendChild(body);
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
    }

    function sendPrompt(rawText) {
      var msg = (rawText || "").trim();
      if (!msg) return;
      appendTurn("user", msg, "");
      history.push({ role: "user", content: msg });
      if (input) input.value = "";

      if (useLocalDaemon && window.fetch) {
        fetch("http://127.0.0.1:8088/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "qwen4-35b-a3b",
            messages: [{ role: "system", content: "You are Zoe by Nuclide Research. Give concise, grounded, advisory-only technical answers." }].concat(history.slice(-6)),
            max_tokens: 260,
            temperature: 0.2
          })
        }).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        }).then(function (data) {
          var reply = (((data.choices || [])[0] || {}).message || {}).content || "";
          reply = reply.replace(/<think>[\s\S]*?<\/think>/g, "").trim() || "Local daemon responded with empty text.";
          history.push({ role: "assistant", content: reply });
          appendTurn("zoe", reply, "Local Qwen4-35B-A3B (127.0.0.1:8088 · $0.00)");
        }).catch(function () {
          var fb = zoeOfflineReply(msg);
          history.push({ role: "assistant", content: fb.text });
          appendTurn("zoe", fb.text + " (Note: 127.0.0.1:8088 was not detected on this device, so the built-in browser co-pilot answered instead.)", fb.route);
        });
        return;
      }

      var ans = zoeOfflineReply(msg);
      history.push({ role: "assistant", content: ans.text });
      appendTurn("zoe", ans.text, ans.route);
    }

    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        sendPrompt(input ? input.value : "");
      });
    }
    if (input) {
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && !ev.shiftKey) {
          ev.preventDefault();
          sendPrompt(input.value);
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        history = [];
        if (log) {
          log.innerHTML = "";
          appendTurn("zoe", "Conversation cleared. Ask me about our free desktop and phone apps (Zoe & SafeConvert), Papers #01-#39, or our 6 perpetual Store products.", "READY · $0.00");
        }
      });
    }
    if (localToggle) {
      localToggle.addEventListener("click", function () {
        useLocalDaemon = !useLocalDaemon;
        localToggle.setAttribute("aria-pressed", useLocalDaemon ? "true" : "false");
        if (useLocalDaemon) {
          localToggle.classList.add("is-active");
          localToggle.textContent = "Local Daemon Enabled (127.0.0.1:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Local Qwen4 Daemon (127.0.0.1:8088) with Browser Fallback";
        } else {
          localToggle.classList.remove("is-active");
          localToggle.textContent = "Connect Local Zoe (127.0.0.1:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Instant In-Browser Zoe Co-Pilot ($0.00 · Zero Install)";
        }
      });
    }
    for (var i = 0; i < chips.length; i += 1) {
      (function (chip) {
        chip.addEventListener("click", function () {
          sendPrompt(chip.getAttribute("data-zoe-prompt") || "");
        });
      })(chips[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initCopyButtons();
      initStoreCheckout();
      initZoeChat();
    });
  } else {
    initCopyButtons();
    initStoreCheckout();
    initZoeChat();
  }
})();
