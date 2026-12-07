/* ==========================================================================
   nuclide-research.com/labs/labs.js
   Instant Search & Category Filter Controller for the 20-Workbench Directory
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

    for (var b = 0; b < catBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCategory = btn.getAttribute("data-lab-cat") || "all";
          applyFilter();
        });
      })(catBtns[b]);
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

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initLabsDirectory);
    } else {
      initLabsDirectory();
    }
  }
})();
