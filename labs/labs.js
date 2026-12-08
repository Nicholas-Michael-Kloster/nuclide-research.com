/* ==========================================================================
   nuclide-research.com/labs/labs.js
   Instant Search & Filter Controller for 20 Browser Tools + All 1,008 Items
   100% Vanilla JS | Pure DOM | Strict CSP 'self' | Zero External Calls
   Zero innerHTML | Zero Inline Styles | Node VM Sandbox Safe
   ========================================================================== */
(function () {
  "use strict";

  function byId(id) {
    return (typeof document !== "undefined" && document && typeof document.getElementById === "function")
      ? document.getElementById(id)
      : null;
  }

  function collectElements(root, tagName, attrOrClass) {
    var out = [];
    if (!root) return out;
    var stack = Array.prototype.slice.call(root.children || []);
    while (stack.length > 0) {
      var cur = stack.shift();
      if (!cur) continue;
      var tagMatch = !tagName || String(cur.tagName || "").toUpperCase() === tagName.toUpperCase();
      if (tagMatch) {
        if (!attrOrClass) {
          out.push(cur);
        } else if (attrOrClass.charAt(0) === ".") {
          var cls = attrOrClass.slice(1);
          if (cur.classList && typeof cur.classList.contains === "function" && cur.classList.contains(cls)) {
            out.push(cur);
          }
        } else if (typeof cur.getAttribute === "function" && cur.getAttribute(attrOrClass) !== null) {
          out.push(cur);
        }
      }
      var kids = cur.children || [];
      for (var i = 0; i < kids.length; i += 1) {
        stack.push(kids[i]);
      }
    }
    return out;
  }

  function getRowSearchBlob(row) {
    var kw = typeof row.getAttribute === "function" ? (row.getAttribute("data-keywords") || "") : "";
    var cat = typeof row.getAttribute === "function" ? (row.getAttribute("data-category") || "") : "";
    var txt = row.textContent || "";
    return (kw + " " + cat + " " + txt).toLowerCase();
  }

  function initLabsDirectory() {
    var searchInput = byId("labsSearchInput");
    var clearBtn = byId("labsClearBtn");
    var resetBtn = byId("labsResetBtn");
    var catWrap = byId("labsCategoryTabs");
    var tbody = byId("labsTableBody");
    var countEl = byId("labsMatchCount");
    var emptyEl = byId("labsEmptyState");
    var emptyMsgEl = byId("labsEmptyMsg");
    if (!tbody) return;

    var rows = collectElements(tbody, "tr", ".labs-row");
    var catBtns = collectElements(catWrap, "button", "data-lab-cat");
    var totalCount = rows.length;
    var activeCategory = "all";

    var rowIndex = [];
    for (var i = 0; i < rows.length; i += 1) {
      rowIndex.push({
        node: rows[i],
        category: rows[i].getAttribute("data-category") || "all",
        blob: getRowSearchBlob(rows[i])
      });
    }

    function applyFilter() {
      var rawQuery = (searchInput && typeof searchInput.value === "string") ? searchInput.value.trim() : "";
      var tokens = rawQuery ? rawQuery.toLowerCase().split(/\s+/).filter(Boolean) : [];
      var hasActiveFilter = rawQuery.length > 0 || activeCategory !== "all";
      var visible = 0;

      if (clearBtn) {
        clearBtn.hidden = !hasActiveFilter;
      }

      if (tbody.classList && typeof tbody.classList.toggle === "function") {
        tbody.classList.toggle("is-filtered", hasActiveFilter);
      }

      for (var c = 0; c < catBtns.length; c += 1) {
        var btn = catBtns[c];
        var isCat = btn.getAttribute("data-lab-cat") === activeCategory;
        btn.classList.toggle("is-active", isCat);
        btn.setAttribute("aria-selected", isCat ? "true" : "false");
        btn.setAttribute("tabindex", isCat ? "0" : "-1");
      }

      for (var r = 0; r < rowIndex.length; r += 1) {
        var entry = rowIndex[r];
        var catOk = activeCategory === "all" || entry.category === activeCategory;
        var queryOk = true;
        if (catOk && tokens.length > 0) {
          for (var t = 0; t < tokens.length; t += 1) {
            if (entry.blob.indexOf(tokens[t]) === -1) {
              queryOk = false;
              break;
            }
          }
        }
        var show = catOk && queryOk;
        entry.node.hidden = !show;
        if (show) {
          visible += 1;
        }
        if (entry.node.classList && typeof entry.node.classList.toggle === "function") {
          entry.node.classList.toggle("is-zebra", show && (visible % 2 === 0));
        }
      }

      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + totalCount + " workbenches";
      }

      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
      if (emptyMsgEl && visible === 0) {
        emptyMsgEl.textContent = rawQuery
          ? "No engineering workbenches matched \"" + rawQuery.slice(0, 64) + "\"."
          : "No engineering workbenches in this category.";
      }
    }

    function resetAll() {
      activeCategory = "all";
      if (searchInput) {
        searchInput.value = "";
      }
      applyFilter();
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
      searchInput.addEventListener("keydown", function (ev) {
        if (ev && ev.key === "Escape") {
          if (searchInput.value || activeCategory !== "all") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            resetAll();
          }
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        resetAll();
        if (searchInput && typeof searchInput.focus === "function") {
          searchInput.focus();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        resetAll();
        if (searchInput && typeof searchInput.focus === "function") {
          searchInput.focus();
        }
      });
    }

    function activateCategoryByIndex(nextIdx, moveFocus) {
      if (!catBtns.length) return;
      var normalized = ((nextIdx % catBtns.length) + catBtns.length) % catBtns.length;
      var targetBtn = catBtns[normalized];
      if (!targetBtn) return;
      activeCategory = targetBtn.getAttribute("data-lab-cat") || "all";
      applyFilter();
      if (moveFocus && typeof targetBtn.focus === "function") {
        targetBtn.focus();
      }
    }

    for (var b = 0; b < catBtns.length; b += 1) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          activeCategory = btn.getAttribute("data-lab-cat") || "all";
          applyFilter();
        });
        btn.addEventListener("keydown", function (ev) {
          if (!ev || !ev.key) return;
          var key = ev.key;
          if (key === "ArrowRight" || key === "ArrowDown") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activateCategoryByIndex(idx + 1, true);
          } else if (key === "ArrowLeft" || key === "ArrowUp") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activateCategoryByIndex(idx - 1, true);
          } else if (key === "Home") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activateCategoryByIndex(0, true);
          } else if (key === "End") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activateCategoryByIndex(catBtns.length - 1, true);
          }
        });
      })(catBtns[b], b);
    }

    /* Support optional URL query ?cat=flagship|binary|silicon|epistemic&q=... */
    try {
      if (typeof window !== "undefined" && window.location && window.location.search && typeof URLSearchParams === "function") {
        var params = new URLSearchParams(window.location.search);
        var qCat = params.get("cat");
        var qText = params.get("q");
        if (qCat && (qCat === "flagship" || qCat === "binary" || qCat === "silicon" || qCat === "epistemic" || qCat === "all")) {
          activeCategory = qCat;
        }
        if (qText && searchInput) {
          searchInput.value = qText.slice(0, 80);
        }
      }
    } catch (_err) {
      /* Ignore URLSearchParams restrictions in constrained environments */
    }

    applyFilter();
  }

  var KIND_TAB_LABELS = {
    "all": "All Types",
    "Public GitHub Repo": "Public GitHub Repos",
    "Interactive Studio": "Interactive Studios",
    "Standalone System": "Standalone Systems",
    "Monorepo Component": "Monorepo Components",
    "Monograph & Deck": "Monographs & Decks",
    "CLI & Orchestration": "CLI & Orchestration",
    "GEM 3.0 Module": "GEM 3.0 Modules",
    "Ablation Analyzer": "Ablation Analyzers",
    "Verification Suite": "Verification Suites"
  };

  var DOMAIN_TAB_LABELS = {
    "all": "All Domains",
    "security-binary": "Security & Binary",
    "ai-epistemic": "Epistemic AI",
    "papers-studios": "Papers & Studios",
    "hardware-bio-optics": "Hardware, Bio & Optics",
    "os-kernels-cli": "OS, Kernels & CLI"
  };

  function clearChildren(node) {
    if (!node) return;
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
    if (Array.isArray(node.children)) {
      node.children.length = 0;
    }
    if (Array.isArray(node.childNodes)) {
      node.childNodes.length = 0;
    }
  }

  function makeEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (text !== undefined && text !== null) {
      el.textContent = String(text);
    }
    return el;
  }

  function buildArsenalCard(item) {
    var card = makeEl("article", "zs-card arsenal-card");
    if (item.id) {
      card.setAttribute("data-arsenal-id", item.id);
    }
    if (item.kind) {
      card.setAttribute("data-kind", item.kind);
    }
    if (item.category) {
      card.setAttribute("data-category", item.category);
    }

    var meta = makeEl("div", "arsenal-card-meta tabular-nums");
    meta.appendChild(makeEl("span", "arsenal-kind-pill", item.kind || "Tool"));
    if (item.stack) {
      meta.appendChild(makeEl("span", "arsenal-stack-pill", item.stack));
    }
    card.appendChild(meta);

    var h3 = makeEl("h3", "arsenal-card-title");
    var href = String(item.href || "../index.html");
    var isExternal = /^https?:\/\//i.test(href);
    var titleLink = makeEl("a", "arsenal-card-link", item.name || item.id || "Nuclide Tool");
    titleLink.setAttribute("href", href);
    titleLink.href = href;
    if (isExternal) {
      titleLink.setAttribute("rel", "noopener noreferrer");
    }
    h3.appendChild(titleLink);
    card.appendChild(h3);

    var desc = makeEl("p", "arsenal-card-desc", item.summary || "");
    card.appendChild(desc);

    var foot = makeEl("div", "arsenal-card-foot tabular-nums");
    var domainLabel = DOMAIN_TAB_LABELS[item.category] || item.category || "Nuclide Research";
    foot.appendChild(makeEl("span", "arsenal-domain-lbl", domainLabel));

    var openLink = makeEl(
      "a",
      "arsenal-open-btn",
      isExternal ? "GitHub Repo \u2197" : "Open Tool \u2192"
    );
    openLink.setAttribute("href", href);
    openLink.href = href;
    if (isExternal) {
      openLink.setAttribute("rel", "noopener noreferrer");
    }
    foot.appendChild(openLink);
    card.appendChild(foot);

    return card;
  }

  function initAllRepositoriesAndTools() {
    var grid = byId("arsenalCardsGrid");
    var searchInput = byId("arsenalSearchInput");
    var clearBtn = byId("arsenalClearBtn");
    var resetBtn = byId("arsenalResetBtn");
    var kindWrap = byId("arsenalKindTabs");
    var catWrap = byId("arsenalCategoryTabs");
    var countEl = byId("arsenalCountStatus");
    var emptyEl = byId("arsenalEmptyState");
    var emptyMsgEl = byId("arsenalEmptyMsg");
    var loadMoreBtn = byId("arsenalLoadMoreBtn");
    if (!grid) return;

    var catalog = (typeof window !== "undefined" && window && window.NUCLIDE_COMPLETE_ARSENAL)
      ? window.NUCLIDE_COMPLETE_ARSENAL
      : null;
    var rawItems = (catalog && Array.isArray(catalog.items)) ? catalog.items : [];
    var kindsMap = (catalog && catalog.kinds && typeof catalog.kinds === "object") ? catalog.kinds : {};
    var catsMap = (catalog && catalog.categories && typeof catalog.categories === "object") ? catalog.categories : {};
    var totalCatalogCount = (catalog && typeof catalog.total_count === "number")
      ? catalog.total_count
      : rawItems.length;

    var kindBtns = collectElements(kindWrap, "button", "data-arsenal-kind");
    var catBtns = collectElements(catWrap, "button", "data-arsenal-cat");

    for (var k = 0; k < kindBtns.length; k += 1) {
      var kBtn = kindBtns[k];
      var kKey = kBtn.getAttribute("data-arsenal-kind") || "all";
      var kLabel = KIND_TAB_LABELS[kKey] || kKey;
      var kCount = kKey === "all"
        ? totalCatalogCount
        : (typeof kindsMap[kKey] === "number" ? kindsMap[kKey] : 0);
      kBtn.textContent = kLabel + " (" + kCount + ")";
    }

    for (var d = 0; d < catBtns.length; d += 1) {
      var dBtn = catBtns[d];
      var dKey = dBtn.getAttribute("data-arsenal-cat") || "all";
      var dLabel = DOMAIN_TAB_LABELS[dKey] || dKey;
      var dCount = dKey === "all"
        ? totalCatalogCount
        : (typeof catsMap[dKey] === "number" ? catsMap[dKey] : 0);
      dBtn.textContent = dLabel + " (" + dCount + ")";
    }

    var indexedItems = [];
    for (var i = 0; i < rawItems.length; i += 1) {
      var it = rawItems[i];
      if (!it) continue;
      var domText = DOMAIN_TAB_LABELS[it.category] || it.category || "";
      indexedItems.push({
        item: it,
        kind: it.kind || "",
        category: it.category || "",
        blob: (
          (it.name || "") + " " +
          (it.kind || "") + " " +
          (it.stack || "") + " " +
          (it.category || "") + " " +
          domText + " " +
          (it.summary || "") + " " +
          (it.id || "")
        ).toLowerCase()
      });
    }

    var PAGE_SIZE = 36;
    var visibleLimit = PAGE_SIZE;
    var activeKind = "all";
    var activeCategory = "all";
    var matchedItems = [];
    var renderedCount = 0;

    function syncFilterButtons() {
      for (var kb = 0; kb < kindBtns.length; kb += 1) {
        var btnK = kindBtns[kb];
        var onK = btnK.getAttribute("data-arsenal-kind") === activeKind;
        btnK.classList.toggle("is-active", onK);
        btnK.setAttribute("aria-pressed", onK ? "true" : "false");
      }
      for (var cb = 0; cb < catBtns.length; cb += 1) {
        var btnC = catBtns[cb];
        var onC = btnC.getAttribute("data-arsenal-cat") === activeCategory;
        btnC.classList.toggle("is-active", onC);
        btnC.setAttribute("aria-pressed", onC ? "true" : "false");
      }
    }

    function appendBatch(startIdx, endIdx) {
      var targetEnd = Math.min(endIdx, matchedItems.length);
      if (targetEnd <= startIdx) return;
      var container = (typeof document.createDocumentFragment === "function")
        ? document.createDocumentFragment()
        : null;
      for (var idx = startIdx; idx < targetEnd; idx += 1) {
        var cardNode = buildArsenalCard(matchedItems[idx]);
        if (container) {
          container.appendChild(cardNode);
        } else {
          grid.appendChild(cardNode);
        }
      }
      if (container) {
        grid.appendChild(container);
      }
      renderedCount = targetEnd;
    }

    function syncStatusAndControls(rawQuery) {
      var totalMatches = matchedItems.length;
      if (countEl) {
        countEl.textContent = "Showing " + renderedCount + " of " + totalMatches + " items";
      }
      if (loadMoreBtn) {
        loadMoreBtn.hidden = renderedCount >= totalMatches;
      }
      if (emptyEl) {
        emptyEl.hidden = totalMatches > 0;
      }
      if (emptyMsgEl && totalMatches === 0) {
        emptyMsgEl.textContent = rawQuery
          ? "No repositories or tools matched \"" + rawQuery.slice(0, 64) + "\"."
          : "No repositories or tools match the selected type and domain filters.";
      }
      if (clearBtn) {
        clearBtn.hidden = !(rawQuery.length > 0 || activeKind !== "all" || activeCategory !== "all");
      }
    }

    function applyArsenalFilter(resetLimit) {
      if (resetLimit !== false) {
        visibleLimit = PAGE_SIZE;
      }
      var rawQuery = (searchInput && typeof searchInput.value === "string") ? searchInput.value.trim() : "";
      var tokens = rawQuery ? rawQuery.toLowerCase().split(/\s+/).filter(Boolean) : [];

      syncFilterButtons();

      matchedItems = [];
      for (var m = 0; m < indexedItems.length; m += 1) {
        var entry = indexedItems[m];
        if (activeKind !== "all" && entry.kind !== activeKind) continue;
        if (activeCategory !== "all" && entry.category !== activeCategory) continue;
        var ok = true;
        for (var t = 0; t < tokens.length; t += 1) {
          if (entry.blob.indexOf(tokens[t]) === -1) {
            ok = false;
            break;
          }
        }
        if (ok) {
          matchedItems.push(entry.item);
        }
      }

      clearChildren(grid);
      renderedCount = 0;
      appendBatch(0, visibleLimit);
      syncStatusAndControls(rawQuery);
    }

    function resetArsenalAll() {
      activeKind = "all";
      activeCategory = "all";
      if (searchInput) {
        searchInput.value = "";
      }
      applyArsenalFilter(true);
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        applyArsenalFilter(true);
      });
      searchInput.addEventListener("search", function () {
        applyArsenalFilter(true);
      });
      searchInput.addEventListener("keydown", function (ev) {
        if (ev && ev.key === "Escape") {
          if (searchInput.value || activeKind !== "all" || activeCategory !== "all") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            resetArsenalAll();
          }
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        resetArsenalAll();
        if (searchInput && typeof searchInput.focus === "function") {
          searchInput.focus();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        resetArsenalAll();
        if (searchInput && typeof searchInput.focus === "function") {
          searchInput.focus();
        }
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        var prevCount = renderedCount;
        visibleLimit = prevCount + PAGE_SIZE;
        appendBatch(prevCount, visibleLimit);
        var rawQuery = (searchInput && typeof searchInput.value === "string") ? searchInput.value.trim() : "";
        syncStatusAndControls(rawQuery);
      });
    }

    function wireFilterBar(btns, attrName, setKeyFn) {
      function activateAt(nextIdx, moveFocus) {
        if (!btns.length) return;
        var norm = ((nextIdx % btns.length) + btns.length) % btns.length;
        var target = btns[norm];
        if (!target) return;
        setKeyFn(target.getAttribute(attrName) || "all");
        applyArsenalFilter(true);
        if (moveFocus && typeof target.focus === "function") {
          target.focus();
        }
      }

      for (var b = 0; b < btns.length; b += 1) {
        (function (btn, idx) {
          btn.addEventListener("click", function () {
            setKeyFn(btn.getAttribute(attrName) || "all");
            applyArsenalFilter(true);
          });
          btn.addEventListener("keydown", function (ev) {
            if (!ev || !ev.key) return;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
              if (typeof ev.preventDefault === "function") ev.preventDefault();
              activateAt(idx + 1, true);
            } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
              if (typeof ev.preventDefault === "function") ev.preventDefault();
              activateAt(idx - 1, true);
            } else if (ev.key === "Home") {
              if (typeof ev.preventDefault === "function") ev.preventDefault();
              activateAt(0, true);
            } else if (ev.key === "End") {
              if (typeof ev.preventDefault === "function") ev.preventDefault();
              activateAt(btns.length - 1, true);
            }
          });
        })(btns[b], b);
      }
    }

    wireFilterBar(kindBtns, "data-arsenal-kind", function (val) {
      activeKind = val;
    });
    wireFilterBar(catBtns, "data-arsenal-cat", function (val) {
      activeCategory = val;
    });

    applyArsenalFilter(true);
  }

  function initAllLabs() {
    initLabsDirectory();
    initAllRepositoriesAndTools();
  }

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initAllLabs);
    } else {
      initAllLabs();
    }
  }
})();
