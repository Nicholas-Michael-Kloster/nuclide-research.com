/* ==========================================================================
   nuclide-research.com/buy/buy.js
   Interactive Package Selector, Deterministic Pricing Math, Static Order Handoff
   & Circular-Free Live integrity.json Verification Manifest.
   100% Vanilla JS | Strict CSP 'self' | Pure DOM textContent | Zero Telemetry
   ========================================================================== */
(function () {
  "use strict";

  var ABLATION_TIERS = {
    "tier-ablation-home": {
      id: "tier-ablation-home",
      name: "Ablation Home",
      priceUsd: 2499,
      nonCommercial: true,
      seatsLocked: 1,
      eligibleAddons: false
    },
    "tier-ablation-essential": {
      id: "tier-ablation-essential",
      name: "Ablation Essential",
      priceUsd: 6999,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: false
    },
    "tier-ablation-expert": {
      id: "tier-ablation-expert",
      name: "Ablation Expert",
      priceUsd: 19999,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: true
    },
    "tier-ablation-ultimate": {
      id: "tier-ablation-ultimate",
      name: "Ablation Ultimate",
      priceUsd: 39999,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: true
    }
  };

  var ZOE_TIERS = {
    "tier-zoe-atelier": {
      id: "tier-zoe-atelier",
      name: "Zoe Atelier",
      priceUsd: 1999,
      nonCommercial: true,
      seatsLocked: 1,
      packSize: null
    },
    "tier-zoe-partner-pro": {
      id: "tier-zoe-partner-pro",
      name: "Zoe Partner Pro",
      priceUsd: 4999,
      nonCommercial: false,
      seatsLocked: null,
      packSize: null
    },
    "tier-zoe-research-lab": {
      id: "tier-zoe-research-lab",
      name: "Zoe Research Lab",
      priceUsd: 19999,
      nonCommercial: false,
      seatsLocked: null,
      packSize: 5
    }
  };

  var AUTONOMY_TIERS = {
    "tier-autonomy-lab": {
      id: "tier-autonomy-lab",
      name: "Swellmark Autonomy Lab License",
      priceUsd: 7500,
      nonCommercial: false,
      seatsLocked: 1,
      packType: null
    },
    "tier-autonomy-edge-pro": {
      id: "tier-autonomy-edge-pro",
      name: "GAM-1 Edge SDK & C++/C99/Rust License",
      priceUsd: 18500,
      nonCommercial: false,
      seatsLocked: null,
      packType: null
    },
    "tier-autonomy-hardware-partner": {
      id: "tier-autonomy-hardware-partner",
      name: "Hardware Partner & Site Integration Kit",
      priceUsd: 45000,
      nonCommercial: false,
      seatsLocked: 1,
      packType: "site"
    }
  };

  var ALLOWED_TIER_IDS = Object.create(null);
  ALLOWED_TIER_IDS["tier-ablation-home"] = true;
  ALLOWED_TIER_IDS["tier-ablation-essential"] = true;
  ALLOWED_TIER_IDS["tier-ablation-expert"] = true;
  ALLOWED_TIER_IDS["tier-ablation-ultimate"] = true;
  ALLOWED_TIER_IDS["tier-zoe-atelier"] = true;
  ALLOWED_TIER_IDS["tier-zoe-partner-pro"] = true;
  ALLOWED_TIER_IDS["tier-zoe-research-lab"] = true;
  ALLOWED_TIER_IDS["tier-autonomy-lab"] = true;
  ALLOWED_TIER_IDS["tier-autonomy-edge-pro"] = true;
  ALLOWED_TIER_IDS["tier-autonomy-hardware-partner"] = true;

  var SETUP_COMMANDS = {
    linux: [
      "# Verify static site integrity and bootstrapper SHA-384 provenance",
      "sha256sum -c --quiet SHA256SUMS.site",
      "python3 forall.py --profile gem --verify-sha384",
      "# Launch unified Ablation + GEM workbench (offline default)",
      "ablation gui firmware.bin"
    ].join("\n"),
    windows: [
      "# Verify static manifest and bootstrapper checksums (PowerShell)",
      "python forall.py --profile gem --verify-sha384",
      "# Launch GEM visual workspace on Windows 10/11 x64",
      "ablation.exe gui firmware.bin"
    ].join("\n"),
    macos: [
      "# Verify site SHA-256 / SHA-384 provenance on macOS",
      "shasum -a 256 -c SHA256SUMS.site",
      "python3 forall.py --profile gem --verify-sha384",
      "# Launch GEM.app workbench",
      "open -a GEM --args firmware.bin"
    ].join("\n")
  };

  var state = {
    track: "bundle",
    ablationTier: "tier-ablation-expert",
    zoeTier: "tier-zoe-partner-pro",
    autonomyTier: "tier-autonomy-edge-pro",
    seats: 1,
    addonTeams: false,
    addonFloating: false,
    os: "Linux x86_64",
    profile: "GEM Workbench (Default)",
    org: "",
    email: "",
    setupOs: "linux"
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function formatUsd(amount) {
    var n = Math.round(Number(amount) || 0);
    return "$" + n.toLocaleString("en-US");
  }

  function clampSeats(val) {
    var n = parseInt(String(val || "1"), 10);
    if (!Number.isFinite(n) || n < 1) {
      return 1;
    }
    if (n > 50) {
      return 50;
    }
    return n;
  }

  function applyQueryAllowlist() {
    if (!window.location || typeof window.URLSearchParams !== "function") {
      return;
    }
    var params = new window.URLSearchParams(window.location.search || "");
    var rawTier = params.get("tier");
    if (rawTier && Object.prototype.hasOwnProperty.call(ALLOWED_TIER_IDS, rawTier)) {
      if (Object.prototype.hasOwnProperty.call(ABLATION_TIERS, rawTier)) {
        state.track = "ablation";
        state.ablationTier = rawTier;
        if (ABLATION_TIERS[rawTier].seatsLocked === 1) {
          state.seats = 1;
        }
      } else if (Object.prototype.hasOwnProperty.call(ZOE_TIERS, rawTier)) {
        state.track = "zoe";
        state.zoeTier = rawTier;
        if (ZOE_TIERS[rawTier].seatsLocked === 1) {
          state.seats = 1;
        }
      } else if (Object.prototype.hasOwnProperty.call(AUTONOMY_TIERS, rawTier)) {
        state.track = "autonomy";
        state.autonomyTier = rawTier;
        if (AUTONOMY_TIERS[rawTier].seatsLocked === 1) {
          state.seats = 1;
        }
      }
      return;
    }

    var rawTrack = params.get("track");
    if (rawTrack === "autonomy" || rawTrack === "ablation" || rawTrack === "zoe" || rawTrack === "bundle") {
      state.track = rawTrack;
    }
  }

  function enforceConstraints() {
    state.seats = clampSeats(state.seats);

    if (state.track === "autonomy") {
      state.addonTeams = false;
      state.addonFloating = false;
      var au = AUTONOMY_TIERS[state.autonomyTier] || AUTONOMY_TIERS["tier-autonomy-edge-pro"];
      if (au.seatsLocked === 1) {
        state.seats = 1;
      }
      return;
    }

    if (state.track === "zoe") {
      state.addonTeams = false;
      state.addonFloating = false;
      if (state.zoeTier === "tier-zoe-atelier") {
        state.seats = 1;
      }
      return;
    }

    var ab = ABLATION_TIERS[state.ablationTier] || ABLATION_TIERS["tier-ablation-expert"];
    if (ab.seatsLocked === 1) {
      state.seats = 1;
    }

    if (!ab.eligibleAddons) {
      state.addonTeams = false;
      state.addonFloating = false;
    }

    if (state.track === "bundle" && state.ablationTier === "tier-ablation-home") {
      state.seats = 1;
      if (state.zoeTier === "tier-zoe-research-lab") {
        state.zoeTier = "tier-zoe-partner-pro";
      }
    }
  }

  function computeQuote() {
    enforceConstraints();

    var hasAblation = state.track === "ablation" || state.track === "bundle";
    var hasZoe = state.track === "zoe" || state.track === "bundle";
    var hasAutonomy = state.track === "autonomy";
    var ab = ABLATION_TIERS[state.ablationTier];
    var zoe = ZOE_TIERS[state.zoeTier];
    var autonomy = AUTONOMY_TIERS[state.autonomyTier] || AUTONOMY_TIERS["tier-autonomy-edge-pro"];

    var effectiveSeats = state.seats;
    var ablationSubtotal = 0;
    var addonsSubtotal = 0;
    var zoeSubtotal = 0;
    var autonomySubtotal = 0;
    var zoePacks = 0;
    var bundleCredit = 0;

    if (hasAblation) {
      ablationSubtotal = ab.seatsLocked === 1 ? ab.priceUsd : (ab.priceUsd * effectiveSeats);
      addonsSubtotal = (state.addonTeams ? 4999 : 0) + (state.addonFloating ? 9999 : 0);
    }

    if (hasZoe) {
      if (zoe.id === "tier-zoe-atelier") {
        zoeSubtotal = zoe.priceUsd;
      } else if (zoe.id === "tier-zoe-partner-pro") {
        zoeSubtotal = zoe.priceUsd * effectiveSeats;
      } else if (zoe.id === "tier-zoe-research-lab") {
        zoePacks = Math.ceil(effectiveSeats / 5);
        zoeSubtotal = zoePacks * zoe.priceUsd;
      }
    }

    if (hasAutonomy) {
      autonomySubtotal = autonomy.seatsLocked === 1 ? autonomy.priceUsd : (autonomy.priceUsd * effectiveSeats);
    }

    if (state.track === "bundle" && ablationSubtotal > 0 && zoeSubtotal > 0) {
      bundleCredit = Math.round(zoeSubtotal * 0.15);
    }

    var annualTotal = ablationSubtotal + addonsSubtotal + zoeSubtotal + autonomySubtotal - bundleCredit;

    return {
      track: state.track,
      hasAblation: hasAblation,
      hasZoe: hasZoe,
      hasAutonomy: hasAutonomy,
      ablation: ab,
      zoe: zoe,
      autonomy: autonomy,
      seats: effectiveSeats,
      zoePacks: zoePacks,
      ablationSubtotal: ablationSubtotal,
      addonsSubtotal: addonsSubtotal,
      zoeSubtotal: zoeSubtotal,
      autonomySubtotal: autonomySubtotal,
      bundleCredit: bundleCredit,
      annualTotal: annualTotal
    };
  }

  function buildOrderPacket(quote) {
    var packet = {
      contract: "nuclide-order-request/v1",
      track: quote.track,
      ablation_tier: quote.hasAblation ? quote.ablation.id : null,
      zoe_tier: quote.hasZoe ? quote.zoe.id : null,
      autonomy_tier: quote.hasAutonomy ? quote.autonomy.id : null,
      seats: quote.seats,
      zoe_packs: quote.hasZoe && quote.zoe.id === "tier-zoe-research-lab" ? quote.zoePacks : null,
      addons: {
        teams_collaboration: Boolean(quote.hasAblation && state.addonTeams),
        floating_seat_server: Boolean(quote.hasAblation && state.addonFloating)
      },
      target_os: state.os,
      runtime_profile: state.profile,
      organization: state.org.trim() || null,
      contact_email: state.email.trim() || null,
      pricing_usd: {
        ablation_subtotal: quote.ablationSubtotal,
        addons_subtotal: quote.addonsSubtotal,
        zoe_subtotal: quote.zoeSubtotal,
        autonomy_subtotal: quote.autonomySubtotal,
        bundle_credit_15pct: quote.bundleCredit,
        annual_total: quote.annualTotal
      },
      billing_notice: "Static order packet only. Zero third-party payment processors, credit card capture, or telemetry scripts are loaded.",
      constitutional: {
        advisory_only: true,
        clinical_action_authorized: false,
        cure_claim: false,
        wet_lab_validation_required: true,
        sentience_claimed: false,
        zoe_clone_claimed: false,
        l5_agi_qualified: false
      }
    };
    return packet;
  }

  function addSummaryRow(listEl, label, value, extraClass) {
    var li = el("li", "buy-summary-row" + (extraClass ? " " + extraClass : ""));
    li.appendChild(el("span", "buy-summary-label", label));
    li.appendChild(el("span", "buy-summary-val", value));
    listEl.appendChild(li);
  }

  function renderUI() {
    var quote = computeQuote();

    // 1. Track tabs & panel visibility
    var trackBtns = document.querySelectorAll("#buyTrackTabs [data-track]");
    for (var t = 0; t < trackBtns.length; t += 1) {
      var btn = trackBtns[t];
      var active = btn.getAttribute("data-track") === state.track;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    }

    var abPanel = document.getElementById("buyAblationPanel");
    var zoePanel = document.getElementById("buyZoePanel");
    var autonomyPanel = document.getElementById("buyAutonomyPanel");
    if (abPanel) {
      abPanel.hidden = !quote.hasAblation;
    }
    if (zoePanel) {
      zoePanel.hidden = !quote.hasZoe;
    }
    if (autonomyPanel) {
      autonomyPanel.hidden = !quote.hasAutonomy;
    }

    var trackHint = document.getElementById("buyTrackHint");
    if (trackHint) {
      if (state.track === "ablation") {
        trackHint.textContent = "Configuring Ablation v3.0 + GEM workstation licensing ($2,499 to $39,999 / yr).";
      } else if (state.track === "zoe") {
        trackHint.textContent = "Configuring standalone Zoe Creative Intelligence licensing ($1,999, $4,999, or $19,999 / yr per 5-seat pack).";
      } else if (state.track === "autonomy") {
        trackHint.textContent = "Configuring Autonomy Instrumentation & Kits ($7,500, $18,500/seat, or $45,000 site kit / yr).";
      } else {
        trackHint.textContent = "Bundle mode applies a 15% credit to Zoe tiers when paired with any Ablation edition.";
      }
    }

    // 2. Ablation tier buttons
    var abBtns = document.querySelectorAll("#buyAblationGrid [data-ablation-tier]");
    for (var a = 0; a < abBtns.length; a += 1) {
      var abBtn = abBtns[a];
      var abId = abBtn.getAttribute("data-ablation-tier");
      var isAbSelected = abId === state.ablationTier;
      abBtn.classList.toggle("is-selected", isAbSelected);
      abBtn.setAttribute("aria-checked", isAbSelected ? "true" : "false");
    }

    // 3. Zoe tier buttons & bundle gating
    var zoeBtns = document.querySelectorAll("#buyZoeGrid [data-zoe-tier]");
    for (var z = 0; z < zoeBtns.length; z += 1) {
      var zBtn = zoeBtns[z];
      var zId = zBtn.getAttribute("data-zoe-tier");
      var isZSelected = zId === state.zoeTier;
      var zDisabled = false;
      if (state.track === "bundle" && state.ablationTier === "tier-ablation-home" && zId === "tier-zoe-research-lab") {
        zDisabled = true;
      }
      zBtn.disabled = zDisabled;
      zBtn.classList.toggle("is-selected", isZSelected);
      zBtn.setAttribute("aria-checked", isZSelected ? "true" : "false");
    }

    var zoeRuleNote = document.getElementById("buyZoeRuleNote");
    if (zoeRuleNote) {
      if (state.track === "bundle" && state.ablationTier === "tier-ablation-home") {
        zoeRuleNote.textContent = "Ablation Home is locked to 1 non-commercial seat; Zoe Research Lab (5-seat team pack) is disabled in Home bundle mode.";
      } else if (state.track === "bundle" && state.zoeTier === "tier-zoe-atelier" && quote.seats > 1) {
        zoeRuleNote.textContent = "Zoe Atelier covers 1 private seat ($1,999 flat with 15% bundle credit) alongside your multi-seat Ablation deployment.";
      } else {
        zoeRuleNote.textContent = "";
      }
    }

    // 3b. Autonomy tier buttons & rule note
    var autonomyBtns = document.querySelectorAll("#buyAutonomyGrid [data-autonomy-tier]");
    for (var au = 0; au < autonomyBtns.length; au += 1) {
      var auBtn = autonomyBtns[au];
      var auId = auBtn.getAttribute("data-autonomy-tier");
      var isAuSelected = auId === state.autonomyTier;
      auBtn.classList.toggle("is-selected", isAuSelected);
      auBtn.setAttribute("aria-checked", isAuSelected ? "true" : "false");
    }

    var autonomyRuleNote = document.getElementById("buyAutonomyRuleNote");
    if (autonomyRuleNote) {
      if (quote.hasAutonomy && quote.autonomy.packType === "site") {
        autonomyRuleNote.textContent = "Hardware Partner & Site Integration Kit is licensed per site (1 site integration license, flat $45,000 / yr).";
      } else if (quote.hasAutonomy && quote.autonomy.seatsLocked === 1) {
        autonomyRuleNote.textContent = "Swellmark Autonomy Lab License is locked to 1 seat ($7,500 / yr).";
      } else {
        autonomyRuleNote.textContent = "";
      }
    }

    // 4. Seat input & lock rules
    var seatsInput = document.getElementById("buySeatsInput");
    var seatsHelp = document.getElementById("buySeatsHelp");
    var seatsLocked = (quote.hasAblation && state.ablationTier === "tier-ablation-home") ||
      (state.track === "zoe" && state.zoeTier === "tier-zoe-atelier") ||
      (quote.hasAutonomy && quote.autonomy.seatsLocked === 1);
    if (seatsInput) {
      seatsInput.value = String(quote.seats);
      seatsInput.disabled = seatsLocked;
    }
    if (seatsHelp) {
      if (seatsLocked) {
        if (quote.hasAutonomy && quote.autonomy.packType === "site") {
          seatsHelp.textContent = "Locked to 1 site integration license for selected kit.";
        } else if (quote.hasAutonomy) {
          seatsHelp.textContent = "Locked to 1 seat for selected autonomy license.";
        } else {
          seatsHelp.textContent = "Locked to 1 private / non-commercial seat for selected edition.";
        }
      } else if (quote.hasZoe && quote.zoe.id === "tier-zoe-research-lab") {
        var packWord = quote.zoePacks === 1 ? "pack" : "packs";
        seatsHelp.textContent = quote.seats + (quote.seats === 1 ? " seat" : " seats") + " -> " + quote.zoePacks + " " + packWord + " (up to " + (quote.zoePacks * 5) + " seats).";
      } else {
        seatsHelp.textContent = quote.seats + (quote.seats === 1 ? " seat selected." : " seats selected.");
      }
    }

    // 5. Add-on checkboxes
    var teamsEl = document.getElementById("buyAddonTeams");
    var floatEl = document.getElementById("buyAddonFloating");

    var addonsEligible = quote.hasAblation && Boolean(quote.ablation.eligibleAddons);
    if (teamsEl) {
      teamsEl.checked = state.addonTeams;
      teamsEl.disabled = !addonsEligible;
      if (teamsEl.parentElement) {
        teamsEl.parentElement.classList.toggle("is-disabled", !addonsEligible);
      }
    }
    if (floatEl) {
      floatEl.checked = state.addonFloating;
      floatEl.disabled = !addonsEligible;
      if (floatEl.parentElement) {
        floatEl.parentElement.classList.toggle("is-disabled", !addonsEligible);
      }
    }

    // 6. Summary list & Total
    var summaryList = document.getElementById("buySummaryList");
    if (summaryList) {
      summaryList.textContent = "";
      var trackLabel = state.track === "ablation"
        ? "Ablation + GEM"
        : (state.track === "zoe"
          ? "Standalone Zoe"
          : (state.track === "autonomy" ? "Autonomy Instrumentation & Kits" : "Ablation + Zoe Bundle"));
      addSummaryRow(summaryList, "Licensing Track", trackLabel);
      if (quote.hasAblation) {
        var abLabel = quote.ablation.name + " (" + quote.seats + (quote.seats === 1 ? " seat" : " seats") + ")";
        addSummaryRow(summaryList, abLabel, formatUsd(quote.ablationSubtotal) + " / yr");
        if (state.addonTeams) {
          addSummaryRow(summaryList, "Teams Collaboration (flat add-on)", "+$4,999 / yr");
        }
        if (state.addonFloating) {
          addSummaryRow(summaryList, "Floating Seat Server (flat add-on)", "+$9,999 / yr");
        }
      }
      if (quote.hasZoe) {
        var zLabel = quote.zoe.name;
        if (quote.zoe.id === "tier-zoe-research-lab") {
          var pWord = quote.zoePacks === 1 ? "pack" : "packs";
          zLabel += " (" + quote.zoePacks + " " + pWord + ", up to " + (quote.zoePacks * 5) + " seats)";
        } else if (quote.zoe.id === "tier-zoe-partner-pro") {
          zLabel += " (" + quote.seats + (quote.seats === 1 ? " seat" : " seats") + ")";
        } else {
          zLabel += " (1 seat)";
        }
        addSummaryRow(summaryList, zLabel, formatUsd(quote.zoeSubtotal) + " / yr");
      }
      if (quote.hasAutonomy) {
        var auLabel = quote.autonomy.name;
        if (quote.autonomy.packType === "site") {
          auLabel += " (1 site)";
        } else if (quote.autonomy.seatsLocked === 1) {
          auLabel += " (1 seat)";
        } else {
          auLabel += " (" + quote.seats + (quote.seats === 1 ? " seat" : " seats") + ")";
        }
        addSummaryRow(summaryList, auLabel, formatUsd(quote.autonomySubtotal) + " / yr");
      }
      if (quote.bundleCredit > 0) {
        addSummaryRow(summaryList, "15% Zoe Bundle Credit", "-" + formatUsd(quote.bundleCredit) + " / yr", "is-credit");
      }
      addSummaryRow(summaryList, "Target Environment", state.os + " | " + state.profile);
    }

    var totalOut = document.getElementById("buyTotalOut");
    if (totalOut) {
      totalOut.textContent = formatUsd(quote.annualTotal) + " / yr";
    }

    // 7. JSON Order Packet & mailto href
    var packet = buildOrderPacket(quote);
    var jsonText = JSON.stringify(packet, null, 2);
    var jsonOut = document.getElementById("buyOrderJsonOut");
    if (jsonOut) {
      jsonOut.textContent = jsonText;
    }

    var mailBtn = document.getElementById("buyMailtoBtn");
    if (mailBtn) {
      var recipient = state.track === "zoe" ? "zoe@nuclide-research.com" : "ablation@nuclide-research.com";
      var subject = "NuClide Research Order Request (" + formatUsd(quote.annualTotal) + "/yr)";
      var bodyLines = [
        "NuClide Research Static Order Request",
        "Track: " + packet.track,
        "Ablation Edition: " + (packet.ablation_tier || "None"),
        "Zoe Edition: " + (packet.zoe_tier || "None"),
        "Autonomy Edition: " + (packet.autonomy_tier || "None"),
        "Seats: " + packet.seats,
        "Estimated Annual Total: " + formatUsd(quote.annualTotal) + " / yr",
        "Target OS / Profile: " + state.os + " / " + state.profile,
        "",
        "JSON Packet:",
        jsonText
      ];
      mailBtn.href = "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyLines.join("\n"));
    }
  }

  function renderSetupCommands() {
    var tabs = document.querySelectorAll("#buySetupOsTabs [data-setup-os]");
    for (var i = 0; i < tabs.length; i += 1) {
      var btn = tabs[i];
      var on = btn.getAttribute("data-setup-os") === state.setupOs;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    }
    var out = document.getElementById("buySetupCmdOut");
    if (out) {
      out.textContent = SETUP_COMMANDS[state.setupOs] || SETUP_COMMANDS.linux;
    }
  }

  function renderStaticVerifyCard(container, badgeEl, reason) {
    if (badgeEl) {
      badgeEl.textContent = "OFFLINE VERIFICATION MODE";
    }
    if (!container) return;
    container.textContent = "";

    var card = el("div", "buy-static-verify-card");
    card.appendChild(el("strong", "", "Static Offline Verification (SHA256SUMS.site)"));
    card.appendChild(el("p", "", reason + " Verify every static file offline using the sealed checksum list or reseal manifest:"));

    var cmd = el("pre", "zs-bench-cmd", "sha256sum -c --quiet SHA256SUMS.site\npython3 forall.py --profile gem --verify-sha384");
    card.appendChild(cmd);

    var actions = el("div", "buy-actions-row");
    var sumsLink = el("a", "zs-btn zs-btn-ghost zs-btn-compact", "Open SHA256SUMS.site");
    sumsLink.href = "../SHA256SUMS.site";
    var jsonLink = el("a", "zs-btn zs-btn-quiet zs-btn-compact", "Open integrity.json");
    jsonLink.href = "../integrity.json";
    actions.appendChild(sumsLink);
    actions.appendChild(jsonLink);
    card.appendChild(actions);

    container.appendChild(card);
  }

  function renderLiveManifest(manifest) {
    var body = document.getElementById("buyManifestBody");
    var badge = document.getElementById("buyManifestModeBadge");
    if (!body) return;

    var files = Array.isArray(manifest && manifest.files) ? manifest.files : [];
    if (badge) {
      badge.textContent = "LIVE HTTP(S) INTEGRITY.JSON";
    }
    body.textContent = "";

    var meta = el("div", "buy-manifest-meta");
    var t1 = el("div", "buy-meta-tile");
    t1.appendChild(el("span", "", "Sealed File Count"));
    t1.appendChild(el("strong", "", String(manifest.file_count || files.length) + " verified artifacts"));

    var t2 = el("div", "buy-meta-tile");
    t2.appendChild(el("span", "", "Merkle Root (SHA-384)"));
    var rootStr = String(manifest.merkle_root_sha384 || "");
    t2.appendChild(el("strong", "", rootStr ? (rootStr.slice(0, 32) + "...") : "unavailable"));

    var t3 = el("div", "buy-meta-tile");
    t3.appendChild(el("span", "", "Generated At (UTC)"));
    t3.appendChild(el("strong", "", String(manifest.generated_at || "unlisted")));

    meta.appendChild(t1);
    meta.appendChild(t2);
    meta.appendChild(t3);
    body.appendChild(meta);

    var wrap = el("div", "buy-manifest-table-wrap");
    var table = el("table", "buy-manifest-table");
    var thead = el("thead");
    var hRow = el("tr");
    hRow.appendChild(el("th", "buy-col-path", "Artifact Path"));
    hRow.appendChild(el("th", "buy-col-bytes", "Bytes"));
    hRow.appendChild(el("th", "buy-col-hash", "SHA-256 Prefix"));
    hRow.appendChild(el("th", "buy-col-sri", "SRI (SHA-384)"));
    thead.appendChild(hRow);
    table.appendChild(thead);

    var tbody = el("tbody");
    files.forEach(function (entry) {
      var tr = el("tr");
      var tdPath = el("td", "buy-col-path", String(entry.path || ""));
      tdPath.setAttribute("data-label", "Artifact Path");
      var byteCount = Number(entry.size_bytes || 0);
      var tdBytes = el("td", "buy-col-bytes", Number.isFinite(byteCount) ? byteCount.toLocaleString("en-US") : "0");
      tdBytes.setAttribute("data-label", "Bytes");
      var tdSha = el("td", "buy-col-hash", String(entry.sha256 || "").slice(0, 16) + "...");
      tdSha.setAttribute("data-label", "SHA-256 Prefix");
      var tdSri = el("td", "buy-col-sri", String(entry.sri || "").slice(0, 24) + "...");
      tdSri.setAttribute("data-label", "SRI (SHA-384)");
      tr.appendChild(tdPath);
      tr.appendChild(tdBytes);
      tr.appendChild(tdSha);
      tr.appendChild(tdSri);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    body.appendChild(wrap);
  }

  function loadIntegrityManifest() {
    var body = document.getElementById("buyManifestBody");
    var badge = document.getElementById("buyManifestModeBadge");
    if (!body) return;

    if (!window.location || window.location.protocol === "file:" || typeof window.fetch !== "function") {
      renderStaticVerifyCard(body, badge, "Running under local file:// mode where cross-file fetch is restricted.");
      return;
    }

    window.fetch("../integrity.json")
      .then(function (res) {
        if (!res.ok) {
          throw new Error("HTTP " + res.status);
        }
        return res.json();
      })
      .then(function (manifest) {
        if (!manifest || !Array.isArray(manifest.files)) {
          throw new Error("Invalid manifest schema");
        }
        renderLiveManifest(manifest);
      })
      .catch(function () {
        renderStaticVerifyCard(body, badge, "Unable to fetch live ../integrity.json over current transport.");
      });
  }

  function bindEvents() {
    var trackTabs = document.getElementById("buyTrackTabs");
    if (trackTabs) {
      trackTabs.addEventListener("click", function (ev) {
        var target = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-track]") : null;
        if (!target) return;
        var nextTrack = target.getAttribute("data-track");
        if (nextTrack === "ablation" || nextTrack === "zoe" || nextTrack === "bundle" || nextTrack === "autonomy") {
          state.track = nextTrack;
          renderUI();
        }
      });
    }

    var abGrid = document.getElementById("buyAblationGrid");
    if (abGrid) {
      abGrid.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-ablation-tier]") : null;
        if (!btn || btn.disabled) return;
        var id = btn.getAttribute("data-ablation-tier");
        if (Object.prototype.hasOwnProperty.call(ABLATION_TIERS, id)) {
          state.ablationTier = id;
          renderUI();
        }
      });
    }

    var zoeGrid = document.getElementById("buyZoeGrid");
    if (zoeGrid) {
      zoeGrid.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-zoe-tier]") : null;
        if (!btn || btn.disabled) return;
        var id = btn.getAttribute("data-zoe-tier");
        if (Object.prototype.hasOwnProperty.call(ZOE_TIERS, id)) {
          state.zoeTier = id;
          renderUI();
        }
      });
    }

    var autonomyGrid = document.getElementById("buyAutonomyGrid");
    if (autonomyGrid) {
      autonomyGrid.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-autonomy-tier]") : null;
        if (!btn || btn.disabled) return;
        var id = btn.getAttribute("data-autonomy-tier");
        if (Object.prototype.hasOwnProperty.call(AUTONOMY_TIERS, id)) {
          state.autonomyTier = id;
          renderUI();
        }
      });
    }

    var seatsInput = document.getElementById("buySeatsInput");
    if (seatsInput) {
      seatsInput.addEventListener("input", function () {
        state.seats = clampSeats(seatsInput.value);
        renderUI();
      });
      seatsInput.addEventListener("change", function () {
        state.seats = clampSeats(seatsInput.value);
        renderUI();
      });
    }

    var teamsEl = document.getElementById("buyAddonTeams");
    if (teamsEl) {
      teamsEl.addEventListener("change", function () {
        state.addonTeams = Boolean(teamsEl.checked);
        renderUI();
      });
    }

    var floatEl = document.getElementById("buyAddonFloating");
    if (floatEl) {
      floatEl.addEventListener("change", function () {
        state.addonFloating = Boolean(floatEl.checked);
        renderUI();
      });
    }

    var osSelect = document.getElementById("buyOsSelect");
    if (osSelect) {
      osSelect.addEventListener("change", function () {
        state.os = osSelect.value;
        renderUI();
      });
    }

    var profSelect = document.getElementById("buyProfileSelect");
    if (profSelect) {
      profSelect.addEventListener("change", function () {
        state.profile = profSelect.value;
        renderUI();
      });
    }

    var orgInput = document.getElementById("buyOrgInput");
    if (orgInput) {
      orgInput.addEventListener("input", function () {
        state.org = orgInput.value;
        renderUI();
      });
    }

    var emailInput = document.getElementById("buyEmailInput");
    if (emailInput) {
      emailInput.addEventListener("input", function () {
        state.email = emailInput.value;
        renderUI();
      });
    }

    var feedbackTimer = null;
    function announceOrderAction(feedbackText, badgeText) {
      var feedbackEl = document.getElementById("buyCopyFeedback");
      var badgeEl = document.getElementById("buyJsonStateBadge");
      var jsonOut = document.getElementById("buyOrderJsonOut");
      if (feedbackEl) {
        feedbackEl.textContent = feedbackText;
        feedbackEl.hidden = false;
      }
      if (badgeEl && badgeEl.classList) {
        badgeEl.textContent = badgeText;
        badgeEl.classList.add("is-confirmed");
      }
      if (jsonOut && jsonOut.classList) {
        jsonOut.classList.add("is-flash-copied");
      }
      if (feedbackTimer && typeof window.clearTimeout === "function") {
        window.clearTimeout(feedbackTimer);
      }
      if (typeof window.setTimeout === "function") {
        feedbackTimer = window.setTimeout(function () {
          if (feedbackEl) {
            feedbackEl.hidden = true;
          }
          if (badgeEl && badgeEl.classList) {
            badgeEl.textContent = "Zero Network Transmission";
            badgeEl.classList.remove("is-confirmed");
          }
          if (jsonOut && jsonOut.classList) {
            jsonOut.classList.remove("is-flash-copied");
          }
          feedbackTimer = null;
        }, 2400);
      }
    }

    var copyBtn = document.getElementById("buyCopyJsonBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        announceOrderAction(
          "Copied nuclide-order-request.json packet to clipboard (local only).",
          "Copied Locally"
        );
      });
    }

    var dlBtn = document.getElementById("buyDownloadJsonBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        var jsonOut = document.getElementById("buyOrderJsonOut");
        var payload = jsonOut ? (jsonOut.textContent || "{}") : "{}";
        if (typeof window.Blob !== "function" || !window.URL || typeof window.URL.createObjectURL !== "function") {
          return;
        }
        var blob = new window.Blob([payload], { type: "application/json" });
        var url = window.URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "nuclide-order-request.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        announceOrderAction(
          "Downloaded nuclide-order-request.json locally (zero network transmission).",
          "Saved JSON Locally"
        );
        window.setTimeout(function () {
          window.URL.revokeObjectURL(url);
        }, 1000);
      });
    }

    var setupTabs = document.getElementById("buySetupOsTabs");
    if (setupTabs) {
      setupTabs.addEventListener("click", function (ev) {
        var btn = ev.target && typeof ev.target.closest === "function" ? ev.target.closest("[data-setup-os]") : null;
        if (!btn) return;
        var nextOs = btn.getAttribute("data-setup-os");
        if (nextOs && Object.prototype.hasOwnProperty.call(SETUP_COMMANDS, nextOs)) {
          state.setupOs = nextOs;
          renderSetupCommands();
        }
      });
    }
  }

  function init() {
    applyQueryAllowlist();
    bindEvents();
    renderUI();
    renderSetupCommands();
    loadIntegrityManifest();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
