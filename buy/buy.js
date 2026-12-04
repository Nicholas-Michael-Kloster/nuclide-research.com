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
      priceUsd: 365,
      nonCommercial: true,
      seatsLocked: 1,
      eligibleAddons: false
    },
    "tier-ablation-essential": {
      id: "tier-ablation-essential",
      name: "Ablation Essential",
      priceUsd: 1099,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: false
    },
    "tier-ablation-expert": {
      id: "tier-ablation-expert",
      name: "Ablation Expert",
      priceUsd: 4999,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: true
    },
    "tier-ablation-ultimate": {
      id: "tier-ablation-ultimate",
      name: "Ablation Ultimate",
      priceUsd: 8599,
      nonCommercial: false,
      seatsLocked: null,
      eligibleAddons: true
    }
  };

  var ZOE_TIERS = {
    "tier-zoe-core": {
      id: "tier-zoe-core",
      name: "Zoe Core (Personal)",
      priceUsd: 0,
      nonCommercial: true,
      seatsLocked: 1,
      packSize: null
    },
    "tier-zoe-partner-pro": {
      id: "tier-zoe-partner-pro",
      name: "Zoe Partner Pro",
      priceUsd: 299,
      nonCommercial: false,
      seatsLocked: null,
      packSize: null
    },
    "tier-zoe-research-lab": {
      id: "tier-zoe-research-lab",
      name: "Zoe Research Lab",
      priceUsd: 1499,
      nonCommercial: false,
      seatsLocked: null,
      packSize: 5
    }
  };

  var ALLOWED_TIER_IDS = Object.create(null);
  ALLOWED_TIER_IDS["tier-ablation-home"] = true;
  ALLOWED_TIER_IDS["tier-ablation-essential"] = true;
  ALLOWED_TIER_IDS["tier-ablation-expert"] = true;
  ALLOWED_TIER_IDS["tier-ablation-ultimate"] = true;
  ALLOWED_TIER_IDS["tier-zoe-core"] = true;
  ALLOWED_TIER_IDS["tier-zoe-partner-pro"] = true;
  ALLOWED_TIER_IDS["tier-zoe-research-lab"] = true;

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
    seats: 1,
    addonTeams: false,
    addonFloating: false,
    addonClassroom: false,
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
    if (!rawTier || !Object.prototype.hasOwnProperty.call(ALLOWED_TIER_IDS, rawTier)) {
      return;
    }
    if (Object.prototype.hasOwnProperty.call(ABLATION_TIERS, rawTier)) {
      state.track = "ablation";
      state.ablationTier = rawTier;
      if (rawTier === "tier-ablation-home") {
        state.seats = 1;
      }
    } else if (Object.prototype.hasOwnProperty.call(ZOE_TIERS, rawTier)) {
      state.track = "zoe";
      state.zoeTier = rawTier;
      if (rawTier === "tier-zoe-core") {
        state.seats = 1;
      }
    }
  }

  function enforceConstraints() {
    state.seats = clampSeats(state.seats);

    if (state.track === "zoe") {
      state.addonTeams = false;
      state.addonFloating = false;
      state.addonClassroom = false;
      if (state.zoeTier === "tier-zoe-core") {
        state.seats = 1;
      }
      return;
    }

    var ab = ABLATION_TIERS[state.ablationTier] || ABLATION_TIERS["tier-ablation-expert"];
    if (ab.seatsLocked === 1) {
      state.seats = 1;
    }

    if (state.addonClassroom) {
      state.addonTeams = false;
      state.addonFloating = false;
      if (state.track === "bundle") {
        state.zoeTier = "tier-zoe-core";
      }
    }

    if (!ab.eligibleAddons) {
      state.addonTeams = false;
      state.addonFloating = false;
    }

    if (state.track === "bundle" && state.ablationTier === "tier-ablation-home") {
      state.seats = 1;
      if (state.zoeTier === "tier-zoe-research-lab") {
        state.zoeTier = state.addonClassroom ? "tier-zoe-core" : "tier-zoe-partner-pro";
      }
    }
  }

  function computeQuote() {
    enforceConstraints();

    var hasAblation = state.track === "ablation" || state.track === "bundle";
    var hasZoe = state.track === "zoe" || state.track === "bundle";
    var ab = ABLATION_TIERS[state.ablationTier];
    var zoe = ZOE_TIERS[state.zoeTier];

    var effectiveSeats = state.seats;
    var ablationSubtotal = 0;
    var addonsSubtotal = 0;
    var zoeSubtotal = 0;
    var zoePacks = 0;
    var bundleCredit = 0;

    if (hasAblation) {
      if (state.addonClassroom) {
        ablationSubtotal = 0;
        addonsSubtotal = 0;
      } else {
        ablationSubtotal = ab.seatsLocked === 1 ? ab.priceUsd : (ab.priceUsd * effectiveSeats);
        addonsSubtotal = (state.addonTeams ? 999 : 0) + (state.addonFloating ? 2500 : 0);
      }
    }

    if (hasZoe) {
      if (state.addonClassroom && state.track === "bundle") {
        zoeSubtotal = 0;
      } else if (zoe.id === "tier-zoe-core") {
        zoeSubtotal = 0;
      } else if (zoe.id === "tier-zoe-partner-pro") {
        zoeSubtotal = zoe.priceUsd * effectiveSeats;
      } else if (zoe.id === "tier-zoe-research-lab") {
        zoePacks = Math.ceil(effectiveSeats / 5);
        zoeSubtotal = zoePacks * zoe.priceUsd;
      }
    }

    if (state.track === "bundle" && !state.addonClassroom && ablationSubtotal > 0 && zoeSubtotal > 0) {
      bundleCredit = Math.round(zoeSubtotal * 0.15);
    }

    var annualTotal = ablationSubtotal + addonsSubtotal + zoeSubtotal - bundleCredit;

    return {
      track: state.track,
      hasAblation: hasAblation,
      hasZoe: hasZoe,
      ablation: ab,
      zoe: zoe,
      seats: effectiveSeats,
      zoePacks: zoePacks,
      ablationSubtotal: ablationSubtotal,
      addonsSubtotal: addonsSubtotal,
      zoeSubtotal: zoeSubtotal,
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
      seats: quote.seats,
      zoe_packs: quote.hasZoe && quote.zoe.id === "tier-zoe-research-lab" ? quote.zoePacks : null,
      addons: {
        teams_collaboration: Boolean(quote.hasAblation && state.addonTeams && !state.addonClassroom),
        floating_seat_server: Boolean(quote.hasAblation && state.addonFloating && !state.addonClassroom),
        classroom_academic: Boolean(quote.hasAblation && state.addonClassroom)
      },
      target_os: state.os,
      runtime_profile: state.profile,
      organization: state.org.trim() || null,
      contact_email: state.email.trim() || null,
      pricing_usd: {
        ablation_subtotal: quote.ablationSubtotal,
        addons_subtotal: quote.addonsSubtotal,
        zoe_subtotal: quote.zoeSubtotal,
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
    if (abPanel) {
      abPanel.hidden = !quote.hasAblation;
    }
    if (zoePanel) {
      zoePanel.hidden = !quote.hasZoe;
    }

    var trackHint = document.getElementById("buyTrackHint");
    if (trackHint) {
      if (state.track === "ablation") {
        trackHint.textContent = "Configuring Ablation v3.0 + GEM workstation licensing ($365 to $8,599 / yr, or Classroom $0).";
      } else if (state.track === "zoe") {
        trackHint.textContent = "Configuring standalone Zoe Creative Intelligence research partner licensing ($0, $299, or $1,499 / yr per 5-seat pack).";
      } else {
        trackHint.textContent = "Bundle mode applies a 15% credit to paid Zoe tiers when paired with a paid Ablation edition.";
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

    // 3. Zoe tier buttons & bundle/classroom gating
    var zoeBtns = document.querySelectorAll("#buyZoeGrid [data-zoe-tier]");
    for (var z = 0; z < zoeBtns.length; z += 1) {
      var zBtn = zoeBtns[z];
      var zId = zBtn.getAttribute("data-zoe-tier");
      var isZSelected = zId === state.zoeTier;
      var zDisabled = false;
      if (state.track === "bundle") {
        if (state.addonClassroom && zId !== "tier-zoe-core") {
          zDisabled = true;
        } else if (state.ablationTier === "tier-ablation-home" && zId === "tier-zoe-research-lab") {
          zDisabled = true;
        }
      }
      zBtn.disabled = zDisabled;
      zBtn.classList.toggle("is-selected", isZSelected);
      zBtn.setAttribute("aria-checked", isZSelected ? "true" : "false");
    }

    var zoeRuleNote = document.getElementById("buyZoeRuleNote");
    if (zoeRuleNote) {
      if (state.track === "bundle" && state.addonClassroom) {
        zoeRuleNote.textContent = "Classroom Academic ($0 override) pairs exclusively with Zoe Core ($0). Uncheck Classroom Academic to select commercial Zoe tiers.";
      } else if (state.track === "bundle" && state.ablationTier === "tier-ablation-home") {
        zoeRuleNote.textContent = "Ablation Home is locked to 1 non-commercial seat; Zoe Research Lab (5-seat team pack) is disabled in Home bundle mode.";
      } else {
        zoeRuleNote.textContent = "";
      }
    }

    // 4. Seat input & lock rules
    var seatsInput = document.getElementById("buySeatsInput");
    var seatsHelp = document.getElementById("buySeatsHelp");
    var seatsLocked = (quote.hasAblation && state.ablationTier === "tier-ablation-home") ||
      (state.track === "zoe" && state.zoeTier === "tier-zoe-core");
    if (seatsInput) {
      seatsInput.value = String(quote.seats);
      seatsInput.disabled = seatsLocked;
    }
    if (seatsHelp) {
      if (seatsLocked) {
        seatsHelp.textContent = "Locked to 1 non-commercial seat for selected edition.";
      } else if (quote.hasZoe && quote.zoe.id === "tier-zoe-research-lab" && !(quote.hasAblation && state.addonClassroom)) {
        var packWord = quote.zoePacks === 1 ? "pack" : "packs";
        seatsHelp.textContent = quote.seats + (quote.seats === 1 ? " seat" : " seats") + " -> " + quote.zoePacks + " " + packWord + " (up to " + (quote.zoePacks * 5) + " seats).";
      } else {
        seatsHelp.textContent = quote.seats + (quote.seats === 1 ? " seat selected." : " seats selected.");
      }
    }

    // 5. Add-on checkboxes
    var teamsEl = document.getElementById("buyAddonTeams");
    var floatEl = document.getElementById("buyAddonFloating");
    var classEl = document.getElementById("buyAddonClassroom");

    var addonsEligible = quote.hasAblation && !state.addonClassroom && Boolean(quote.ablation.eligibleAddons);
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
    if (classEl) {
      classEl.checked = state.addonClassroom;
      classEl.disabled = !quote.hasAblation;
      if (classEl.parentElement) {
        classEl.parentElement.classList.toggle("is-disabled", !quote.hasAblation);
      }
    }

    // 6. Summary list & Total
    var summaryList = document.getElementById("buySummaryList");
    if (summaryList) {
      summaryList.textContent = "";
      addSummaryRow(summaryList, "Licensing Track", state.track === "ablation" ? "Ablation + GEM" : (state.track === "zoe" ? "Standalone Zoe" : "Ablation + Zoe Bundle"));
      if (quote.hasAblation) {
        var abLabel = quote.ablation.name + (state.addonClassroom ? " (Classroom Academic $0)" : " (" + quote.seats + (quote.seats === 1 ? " seat" : " seats") + ")");
        addSummaryRow(summaryList, abLabel, formatUsd(quote.ablationSubtotal) + " / yr");
        if (state.addonTeams && !state.addonClassroom) {
          addSummaryRow(summaryList, "Teams Collaboration (flat add-on)", "+$999 / yr");
        }
        if (state.addonFloating && !state.addonClassroom) {
          addSummaryRow(summaryList, "Floating Seat Server (flat add-on)", "+$2,500 / yr");
        }
      }
      if (quote.hasZoe) {
        var zLabel = quote.zoe.name;
        if (quote.zoe.id === "tier-zoe-research-lab" && !(quote.hasAblation && state.addonClassroom)) {
          var pWord = quote.zoePacks === 1 ? "pack" : "packs";
          zLabel += " (" + quote.zoePacks + " " + pWord + ", up to " + (quote.zoePacks * 5) + " seats)";
        } else if (quote.zoe.id === "tier-zoe-partner-pro" && !(quote.hasAblation && state.addonClassroom)) {
          zLabel += " (" + quote.seats + (quote.seats === 1 ? " seat" : " seats") + ")";
        } else {
          zLabel += " (1 seat)";
        }
        addSummaryRow(summaryList, zLabel, formatUsd(quote.zoeSubtotal) + " / yr");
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
    hRow.appendChild(el("th", "", "Artifact Path"));
    hRow.appendChild(el("th", "", "Bytes"));
    hRow.appendChild(el("th", "", "SHA-256 Prefix"));
    hRow.appendChild(el("th", "", "SRI (SHA-384)"));
    thead.appendChild(hRow);
    table.appendChild(thead);

    var tbody = el("tbody");
    files.forEach(function (entry) {
      var tr = el("tr");
      tr.appendChild(el("td", "", String(entry.path || "")));
      tr.appendChild(el("td", "", String(entry.size_bytes || 0)));
      tr.appendChild(el("td", "", String(entry.sha256 || "").slice(0, 16) + "..."));
      tr.appendChild(el("td", "", String(entry.sri || "").slice(0, 24) + "..."));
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
        if (nextTrack === "ablation" || nextTrack === "zoe" || nextTrack === "bundle") {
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

    var classEl = document.getElementById("buyAddonClassroom");
    if (classEl) {
      classEl.addEventListener("change", function () {
        state.addonClassroom = Boolean(classEl.checked);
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
