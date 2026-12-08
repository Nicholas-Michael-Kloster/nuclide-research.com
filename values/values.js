/* ==========================================================================
   nuclide-research.com/values/values.js
   Interactive Epistemic Firewall Stage Inspector & 10 Constitutional Articles
   Filter / Clause Explorer / Expand-Collapse & Active-Anchor Controller
   100% Vanilla JS | Strict CSP 'self' | Pure DOM | Zero innerHTML | VM Safe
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

  function bindRovingTablist(tabs, onActivateIndex) {
    if (!tabs || !tabs.length) return;
    for (var i = 0; i < tabs.length; i += 1) {
      (function (btn, idx) {
        btn.addEventListener("keydown", function (ev) {
          if (!ev || !ev.key) return;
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
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            onActivateIndex(nextIdx, true);
          }
        });
      })(tabs[i], i);
    }
  }

  function initEpistemicFirewall() {
    if (typeof document === "undefined" || !document || typeof document.getElementById !== "function") {
      return;
    }
    var tabList = document.getElementById("epistemicStageTabs");
    var grid = document.getElementById("epistemicStagesGrid");
    var kicker = document.getElementById("epistemicInspectorKicker");
    var body = document.getElementById("epistemicInspectorBody");
    if (!tabList || !grid || !kicker || !body || typeof tabList.querySelectorAll !== "function") {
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
        tabs[i].setAttribute("tabindex", isMatch ? "0" : "-1");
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

    bindRovingTablist(tabs, function (targetIdx, moveFocus) {
      var targetBtn = tabs[targetIdx];
      if (!targetBtn) return;
      selectStage(targetBtn.getAttribute("data-fw-stage") || "all");
      if (moveFocus && typeof targetBtn.focus === "function") {
        targetBtn.focus();
      }
    });
  }

  function setArticleExpanded(card, expanded) {
    if (!card || typeof card.querySelector !== "function") return;
    var btn = card.querySelector(".val-article-toggle");
    var bodyId = btn ? btn.getAttribute("aria-controls") : "";
    var bodyEl = (bodyId && typeof document !== "undefined" && document.getElementById)
      ? document.getElementById(bodyId)
      : card.querySelector(".val-article-body");
    if (!btn || !bodyEl) return;

    var roman = card.getAttribute("data-art-num") || "";
    var headingEl = card.querySelector("h3");
    var headingText = headingEl && headingEl.textContent ? headingEl.textContent.trim() : "";

    card.classList.toggle("is-expanded", expanded);
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    btn.textContent = expanded ? "Collapse" : "Expand";
    if (roman || headingText) {
      var labelPrefix = expanded ? "Collapse Article " : "Expand Article ";
      btn.setAttribute("aria-label", labelPrefix + roman + (headingText ? ": " + headingText : ""));
    }
    bodyEl.hidden = !expanded;
  }

  function initConstitutionArticles() {
    if (typeof document === "undefined" || !document || typeof document.getElementById !== "function") {
      return;
    }
    var root = document.getElementById("constitutionArticles");
    if (!root || typeof root.querySelectorAll !== "function") return;

    var filterBar = document.getElementById("constitutionFilterTabs");
    var indexBar = document.getElementById("constitutionIndexBar");
    var searchInput = document.getElementById("constitutionSearchInput");
    var expandAllBtn = document.getElementById("constitutionExpandAllBtn");
    var collapseAllBtn = document.getElementById("constitutionCollapseAllBtn");
    var clearBtn = document.getElementById("constitutionClearBtn");
    var countEl = document.getElementById("constitutionVisibleCount");
    var emptyNote = document.getElementById("constitutionEmptyNote");
    var emptyMsg = document.getElementById("constitutionEmptyMsg");
    var emptyResetBtn = document.getElementById("constitutionEmptyResetBtn");
    var cards = root.querySelectorAll(".val-article-card");
    var indexPills = (indexBar && typeof indexBar.querySelectorAll === "function")
      ? indexBar.querySelectorAll("[data-art-jump]")
      : [];
    var filterTabs = (filterBar && typeof filterBar.querySelectorAll === "function")
      ? filterBar.querySelectorAll("button[role='tab'][data-art-filter]")
      : [];

    var activeCategory = "all";
    var anchorTimer = null;

    var articleRecords = [];
    var totalClauses = 0;
    for (var c = 0; c < cards.length; c += 1) {
      var cardNode = cards[c];
      var clauseNodes = typeof cardNode.querySelectorAll === "function"
        ? cardNode.querySelectorAll(".val-clauses li")
        : [];
      totalClauses += clauseNodes.length;
      articleRecords.push({
        card: cardNode,
        cat: cardNode.getAttribute("data-art-cat") || "",
        blob: String(cardNode.textContent || "").toLowerCase(),
        clauses: clauseNodes
      });
      var initBtn = cardNode.querySelector(".val-article-toggle");
      var initExpanded = initBtn ? initBtn.getAttribute("aria-expanded") === "true" : cardNode.classList.contains("is-expanded");
      setArticleExpanded(cardNode, initExpanded);
    }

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
      for (var x = 0; x < filterTabs.length; x += 1) {
        var active = filterTabs[x].getAttribute("data-art-filter") === activeCategory;
        filterTabs[x].classList.toggle("is-active", active);
        filterTabs[x].setAttribute("aria-selected", active ? "true" : "false");
        filterTabs[x].setAttribute("tabindex", active ? "0" : "-1");
      }
    }

    function updateStatusLine(visibleCount, matchedClauseCount, rawQuery) {
      if (!countEl) return;
      var expandedVisible = 0;
      var visibleClauses = 0;
      for (var i = 0; i < articleRecords.length; i += 1) {
        var rec = articleRecords[i];
        if (!rec.card.hidden) {
          visibleClauses += rec.clauses.length;
          if (rec.card.classList.contains("is-expanded")) {
            expandedVisible += 1;
          }
        }
      }
      if (rawQuery) {
        var clauseSuffix = matchedClauseCount > 0
          ? " \u00B7 " + String(matchedClauseCount) + (matchedClauseCount === 1 ? " matching clause" : " matching clauses")
          : "";
        countEl.textContent = "Showing " + String(visibleCount) + " of " + String(cards.length) + " Constitutional Articles" + clauseSuffix;
      } else {
        var clauseTotal = activeCategory === "all" ? totalClauses : visibleClauses;
        countEl.textContent =
          "Showing " + String(visibleCount) + " of " + String(cards.length) +
          " Constitutional Articles \u00B7 " + String(clauseTotal) + " clauses (" +
          String(expandedVisible) + " expanded)";
      }
    }

    function applyArticleFilter() {
      var rawQuery = searchInput && typeof searchInput.value === "string" ? searchInput.value.trim() : "";
      var tokens = rawQuery ? rawQuery.toLowerCase().split(/\s+/).filter(Boolean) : [];
      var hasActiveFilter = tokens.length > 0 || activeCategory !== "all";
      var visibleCount = 0;
      var matchedClauseCount = 0;

      if (clearBtn) {
        clearBtn.hidden = !hasActiveFilter;
      }

      for (var i = 0; i < articleRecords.length; i += 1) {
        var rec = articleRecords[i];
        var catMatch = activeCategory === "all" || rec.cat === activeCategory;
        var textMatch = true;
        if (catMatch && tokens.length > 0) {
          for (var t = 0; t < tokens.length; t += 1) {
            if (rec.blob.indexOf(tokens[t]) === -1) {
              textMatch = false;
              break;
            }
          }
        }
        var show = catMatch && textMatch;
        rec.card.hidden = !show;

        for (var cl = 0; cl < rec.clauses.length; cl += 1) {
          var clauseEl = rec.clauses[cl];
          var isClauseHit = false;
          if (show && tokens.length > 0) {
            var clauseText = String(clauseEl.textContent || "").toLowerCase();
            for (var tk = 0; tk < tokens.length; tk += 1) {
              if (clauseText.indexOf(tokens[tk]) !== -1) {
                isClauseHit = true;
                break;
              }
            }
          }
          if (isClauseHit) {
            matchedClauseCount += 1;
          }
          if (clauseEl.classList && typeof clauseEl.classList.toggle === "function") {
            clauseEl.classList.toggle("is-clause-match", isClauseHit);
          }
        }

        if (show) {
          visibleCount += 1;
          if (tokens.length > 0) {
            setArticleExpanded(rec.card, true);
          }
        }
      }

      updateStatusLine(visibleCount, matchedClauseCount, rawQuery);

      if (emptyNote) {
        emptyNote.hidden = visibleCount > 0;
      }
      if (emptyMsg && visibleCount === 0) {
        emptyMsg.textContent = rawQuery
          ? "No constitutional articles or clauses matched \"" + rawQuery.slice(0, 64) + "\". Reset the filter to inspect all 10 articles."
          : "No constitutional articles matched the active category filter.";
      }
    }

    function resetArticleFilters(focusSearch) {
      if (searchInput) {
        searchInput.value = "";
      }
      setActiveCategoryTab("all");
      applyArticleFilter();
      if (focusSearch && searchInput && typeof searchInput.focus === "function") {
        searchInput.focus();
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
        var rawQuery = searchInput && typeof searchInput.value === "string" ? searchInput.value.trim() : "";
        var visNow = 0;
        for (var v = 0; v < cards.length; v += 1) {
          if (!cards[v].hidden) visNow += 1;
        }
        updateStatusLine(visNow, 0, rawQuery);
        for (var p = 0; p < indexPills.length; p += 1) {
          var isMatch = indexPills[p].getAttribute("data-art-jump") === hash;
          indexPills[p].classList.toggle("is-active", isMatch);
        }
      }
    }

    for (var t = 0; t < filterTabs.length; t += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          setActiveCategoryTab(btn.getAttribute("data-art-filter") || "all");
          applyArticleFilter();
        });
      })(filterTabs[t]);
    }

    bindRovingTablist(filterTabs, function (targetIdx, moveFocus) {
      var targetBtn = filterTabs[targetIdx];
      if (!targetBtn) return;
      setActiveCategoryTab(targetBtn.getAttribute("data-art-filter") || "all");
      applyArticleFilter();
      if (moveFocus && typeof targetBtn.focus === "function") {
        targetBtn.focus();
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyArticleFilter);
      searchInput.addEventListener("keydown", function (ev) {
        if (ev && ev.key === "Escape") {
          if (searchInput.value || activeCategory !== "all") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            resetArticleFilters(false);
          }
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        resetArticleFilters(true);
      });
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", function () {
        resetArticleFilters(true);
      });
    }

    for (var i = 0; i < cards.length; i += 1) {
      (function (card) {
        var toggleBtn = card.querySelector(".val-article-toggle");
        if (!toggleBtn) return;
        toggleBtn.addEventListener("click", function () {
          var currentlyExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
          setArticleExpanded(card, !currentlyExpanded);
          var rawQuery = searchInput && typeof searchInput.value === "string" ? searchInput.value.trim() : "";
          var visNow = 0;
          for (var k = 0; k < cards.length; k += 1) {
            if (!cards[k].hidden) visNow += 1;
          }
          updateStatusLine(visNow, 0, rawQuery);
        });
      })(cards[i]);
    }

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", function () {
        for (var i = 0; i < cards.length; i += 1) {
          setArticleExpanded(cards[i], true);
        }
        applyArticleFilter();
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", function () {
        for (var i = 0; i < cards.length; i += 1) {
          setArticleExpanded(cards[i], false);
        }
        var rawQuery = searchInput && typeof searchInput.value === "string" ? searchInput.value.trim() : "";
        var visNow = 0;
        for (var k = 0; k < cards.length; k += 1) {
          if (!cards[k].hidden) visNow += 1;
        }
        updateStatusLine(visNow, 0, rawQuery);
      });
    }

    if (typeof document.querySelectorAll === "function") {
      var jumpLinks = document.querySelectorAll('a[href="#constitutionArticles"], a[href^="#article-"]');
      for (var j = 0; j < jumpLinks.length; j += 1) {
        (function (link) {
          link.addEventListener("click", function () {
            var href = link.getAttribute("href") || "";
            highlightTargetHash(href);
          });
        })(jumpLinks[j]);
      }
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

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initValuesPage);
    } else {
      initValuesPage();
    }
  }
})();
