/* ==========================================================================
   nuclide-research.com/values/values.js
   Interactive Epistemic Firewall Stage Inspector & 10 Constitutional Articles
   Filter / Search / Expand-Collapse & Active-Anchor Highlight Controller
   100% Vanilla JS | Strict CSP 'self' | Pure DOM | Offline file:// Ready
   ========================================================================== */
(function () {
  "use strict";

  var FIREWALL_DETAILS = {
    all: {
      kicker: "FIREWALL SUMMARY \u00B7 FOUR DISCRETE GATES",
      body: "In both Zoe's conversation loop and Ablation + GEM binary triage, an observation enters as a scoped Measurement, passes independent Evidence checks, updates the hypothesis ledger in Belief Update, and halts at the Action Gate until a human reviewer decides whether to proceed."
    },
    measurement: {
      kicker: "STAGE 01 \u00B7 MEASUREMENT != EVIDENCE",
      body: "Example: Ablation disassembles an ELF function or Zoe weighs competing explanations side by side. At this stage, the record captures inputs, architecture flags, and raw counts without declaring truth."
    },
    evidence: {
      kicker: "STAGE 02 \u00B7 EVIDENCE != BELIEF UPDATE",
      body: "Example: Before a vulnerability lead or biological hypothesis is promoted, a negative control, Z3 path check, or reproducible counterexample audit must confirm the signal is not a naming artifact or data leak."
    },
    belief: {
      kicker: "STAGE 03 \u00B7 BELIEF UPDATE != ACTION",
      body: "Example: Recording that one explanation survived checks while another was ruled out updates the session ledger and sets the gate to ANSWER. This state change is strictly informational and executes zero patches or network calls."
    },
    action: {
      kicker: "STAGE 04 \u00B7 REVIEW-REQUIRED ACTION GATE",
      body: "Example: Zoe presents the reviewed recommendation with advisory_only=True and clinical_action_authorized=False. Only an authorized human operator can accept, reject, or apply a change in the target environment."
    }
  };

  function initEpistemicFirewall() {
    var tabList = document.getElementById("epistemicStageTabs");
    var grid = document.getElementById("epistemicStagesGrid");
    var kicker = document.getElementById("epistemicInspectorKicker");
    var body = document.getElementById("epistemicInspectorBody");
    if (!tabList || !grid || !kicker || !body) {
      return;
    }

    var tabs = tabList.querySelectorAll("button[role='tab'][data-fw-stage]");
    var cards = grid.querySelectorAll("[data-stage]");

    function selectStage(stageKey) {
      var key = Object.prototype.hasOwnProperty.call(FIREWALL_DETAILS, stageKey) ? stageKey : "all";
      for (var i = 0; i < tabs.length; i += 1) {
        var isMatch = tabs[i].getAttribute("data-fw-stage") === key;
        tabs[i].classList.toggle("is-active", isMatch);
        tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
      }
      for (var j = 0; j < cards.length; j += 1) {
        var cardStage = cards[j].getAttribute("data-stage");
        var highlight = key === "all" || cardStage === key;
        cards[j].classList.toggle("is-highlighted", highlight);
      }
      kicker.textContent = FIREWALL_DETAILS[key].kicker;
      body.textContent = FIREWALL_DETAILS[key].body;
    }

    for (var k = 0; k < tabs.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectStage(btn.getAttribute("data-fw-stage") || "all");
        });
      })(tabs[k]);
    }
  }

  function setArticleExpanded(card, expanded) {
    if (!card) return;
    var btn = card.querySelector(".val-article-toggle");
    var bodyId = btn ? btn.getAttribute("aria-controls") : "";
    var bodyEl = bodyId ? document.getElementById(bodyId) : card.querySelector(".val-article-body");
    if (!btn || !bodyEl) return;

    card.classList.toggle("is-expanded", expanded);
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    btn.textContent = expanded ? "Collapse" : "Expand";
    bodyEl.hidden = !expanded;
  }

  function initConstitutionArticles() {
    var root = document.getElementById("constitutionArticles");
    if (!root) return;

    var filterBar = document.getElementById("constitutionFilterTabs");
    var indexBar = document.getElementById("constitutionIndexBar");
    var searchInput = document.getElementById("constitutionSearchInput");
    var expandAllBtn = document.getElementById("constitutionExpandAllBtn");
    var collapseAllBtn = document.getElementById("constitutionCollapseAllBtn");
    var countEl = document.getElementById("constitutionVisibleCount");
    var emptyNote = document.getElementById("constitutionEmptyNote");
    var cards = root.querySelectorAll(".val-article-card");
    var indexPills = indexBar ? indexBar.querySelectorAll("[data-art-jump]") : [];

    var activeCategory = "all";
    var anchorTimer = null;

    function clearAnchorHighlights() {
      root.classList.remove("is-anchor-active");
      for (var i = 0; i < cards.length; i += 1) {
        cards[i].classList.remove("is-anchor-active");
      }
      for (var p = 0; p < indexPills.length; p += 1) {
        indexPills[p].classList.remove("is-active");
      }
    }

    function setActiveCategoryTab(catKey) {
      activeCategory = catKey || "all";
      if (!filterBar) return;
      var filterTabs = filterBar.querySelectorAll("button[role='tab'][data-art-filter]");
      for (var x = 0; x < filterTabs.length; x += 1) {
        var active = filterTabs[x].getAttribute("data-art-filter") === activeCategory;
        filterTabs[x].classList.toggle("is-active", active);
        filterTabs[x].setAttribute("aria-selected", active ? "true" : "false");
      }
    }

    function applyArticleFilter() {
      var query = searchInput ? (searchInput.value || "").trim().toLowerCase() : "";
      var visibleCount = 0;

      for (var i = 0; i < cards.length; i += 1) {
        var card = cards[i];
        var cat = card.getAttribute("data-art-cat") || "";
        var catMatch = activeCategory === "all" || cat === activeCategory;
        var textMatch = !query || (card.textContent || "").toLowerCase().indexOf(query) !== -1;
        var show = catMatch && textMatch;
        card.hidden = !show;
        if (show) {
          visibleCount += 1;
          if (query) {
            setArticleExpanded(card, true);
          }
        }
      }

      if (countEl) {
        countEl.textContent = "Showing " + String(visibleCount) + " of " + String(cards.length) + " Constitutional Articles";
      }
      if (emptyNote) {
        emptyNote.hidden = visibleCount > 0;
      }
    }

    function highlightTargetHash(rawHash) {
      var hash = String(rawHash || "").replace(/^#/, "");
      if (!hash) return;

      if (hash === "constitutionArticles") {
        clearAnchorHighlights();
        root.classList.add("is-anchor-active");
        if (anchorTimer && typeof window !== "undefined" && typeof window.clearTimeout === "function") {
          window.clearTimeout(anchorTimer);
        }
        if (typeof window !== "undefined" && typeof window.setTimeout === "function") {
          anchorTimer = window.setTimeout(function () {
            root.classList.remove("is-anchor-active");
            anchorTimer = null;
          }, 4200);
        }
        return;
      }

      if (hash.indexOf("article-") === 0) {
        var targetCard = document.getElementById(hash);
        if (!targetCard) return;
        if (targetCard.hidden) {
          if (searchInput && searchInput.value) {
            searchInput.value = "";
          }
          setActiveCategoryTab("all");
          applyArticleFilter();
        }
        clearAnchorHighlights();
        root.classList.add("is-anchor-active");
        targetCard.classList.add("is-anchor-active");
        setArticleExpanded(targetCard, true);
        for (var p = 0; p < indexPills.length; p += 1) {
          var isMatch = indexPills[p].getAttribute("data-art-jump") === hash;
          indexPills[p].classList.toggle("is-active", isMatch);
        }
      }
    }

    if (filterBar) {
      var filterTabs = filterBar.querySelectorAll("button[role='tab'][data-art-filter]");
      for (var t = 0; t < filterTabs.length; t += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            setActiveCategoryTab(btn.getAttribute("data-art-filter") || "all");
            applyArticleFilter();
          });
        })(filterTabs[t]);
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyArticleFilter);
    }

    for (var i = 0; i < cards.length; i += 1) {
      (function (card) {
        var toggleBtn = card.querySelector(".val-article-toggle");
        if (!toggleBtn) return;
        toggleBtn.addEventListener("click", function () {
          var currentlyExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
          setArticleExpanded(card, !currentlyExpanded);
        });
      })(cards[i]);
    }

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", function () {
        for (var i = 0; i < cards.length; i += 1) {
          if (!cards[i].hidden) {
            setArticleExpanded(cards[i], true);
          }
        }
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", function () {
        for (var i = 0; i < cards.length; i += 1) {
          if (!cards[i].hidden) {
            setArticleExpanded(cards[i], false);
          }
        }
      });
    }

    var jumpLinks = document.querySelectorAll('a[href="#constitutionArticles"], a[href^="#article-"]');
    for (var j = 0; j < jumpLinks.length; j += 1) {
      (function (link) {
        link.addEventListener("click", function () {
          var href = link.getAttribute("href") || "";
          highlightTargetHash(href);
        });
      })(jumpLinks[j]);
    }

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("hashchange", function () {
        if (window.location && window.location.hash) {
          highlightTargetHash(window.location.hash);
        }
      });
    }

    applyArticleFilter();
    if (typeof window !== "undefined" && window.location && window.location.hash) {
      highlightTargetHash(window.location.hash);
    }
  }

  function initValuesPage() {
    initEpistemicFirewall();
    initConstitutionArticles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initValuesPage);
  } else {
    initValuesPage();
  }
})();
