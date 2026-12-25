/* Nuclide Research v55 - Researching LLMs with GEM Interactive Runtime
 * Pure vanilla JS under strict CSP (script-src 'self').
 * Zero dynamic code execution, zero persistent browser storage, zero inline style attributes, zero network calls.
 */
(function () {
  "use strict";

  var DATA = window.NUCLIDE_DATA || {};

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

  function flashButtonLabel(btn, okText, origText) {
    btn.textContent = okText;
    window.setTimeout(function () { btn.textContent = origText; }, 1600);
  }

  function initSubpagePills() {
    var bars = document.querySelectorAll(".dm-sub-pills");
    for (var b = 0; b < bars.length; b += 1) {
      (function (bar) {
        var links = bar.querySelectorAll("a");
        for (var i = 0; i < links.length; i += 1) {
          (function (lnk) {
            lnk.addEventListener("click", function () {
              for (var j = 0; j < links.length; j += 1) {
                links[j].classList.toggle("is-active", links[j] === lnk);
              }
            });
          })(links[i]);
        }
      })(bars[b]);
    }
  }

  function initHomeScrollHeader() {
    if ((document.documentElement.getAttribute("data-page") || "") !== "home") return;
    function syncScroll() {
      document.documentElement.classList.toggle("is-scrolled", window.scrollY > 40);
    }
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();
  }

  function initMobileNavDrawer() {
    var headerEl = document.querySelector("header.site-header");
    var toggleBtn = headerEl ? headerEl.querySelector("[data-nav-toggle]") : null;
    var drawerEl = headerEl ? headerEl.querySelector("[data-nav-drawer]") : null;
    var ecoBtn = headerEl ? headerEl.querySelector("[data-eco-toggle]") : null;
    var ecoMenu = headerEl ? headerEl.querySelector("[data-eco-menu]") : null;
    if (!headerEl) return;

    function setDrawerOpen(open) {
      if (!toggleBtn || !drawerEl) return;
      headerEl.classList.toggle("is-menu-open", open);
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      drawerEl.hidden = !open;
      document.body.classList.toggle("modal-open", open);
      if (open) setEcoOpen(false);
    }

    function setEcoOpen(open) {
      if (!ecoBtn || !ecoMenu) return;
      headerEl.classList.toggle("is-eco-open", open);
      ecoBtn.setAttribute("aria-expanded", open ? "true" : "false");
      ecoMenu.hidden = !open;
      if (open && headerEl.classList.contains("is-menu-open")) setDrawerOpen(false);
    }

    if (toggleBtn && drawerEl) {
      toggleBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setDrawerOpen(!headerEl.classList.contains("is-menu-open"));
      });
      drawerEl.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest("a")) setDrawerOpen(false);
      });
      var accBtns = drawerEl.querySelectorAll("[data-drawer-acc]");
      for (var i = 0; i < accBtns.length; i += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            var subId = btn.getAttribute("aria-controls") || "";
            var subEl = subId ? document.getElementById(subId) : null;
            var willOpen = btn.getAttribute("aria-expanded") !== "true";
            for (var j = 0; j < accBtns.length; j += 1) {
              var oId = accBtns[j].getAttribute("aria-controls") || "";
              var oEl = oId ? document.getElementById(oId) : null;
              var openNow = accBtns[j] === btn && willOpen;
              accBtns[j].setAttribute("aria-expanded", openNow ? "true" : "false");
              accBtns[j].classList.toggle("is-open", openNow);
              if (oEl) oEl.hidden = !openNow;
            }
            if (subEl) subEl.hidden = !willOpen;
          });
        })(accBtns[i]);
      }
    }

    if (ecoBtn && ecoMenu) {
      ecoBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setEcoOpen(!headerEl.classList.contains("is-eco-open"));
      });
      ecoMenu.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest("a")) setEcoOpen(false);
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") return;
      if (headerEl.classList.contains("is-eco-open")) {
        setEcoOpen(false);
        if (ecoBtn) ecoBtn.focus();
      } else if (headerEl.classList.contains("is-menu-open")) {
        setDrawerOpen(false);
        if (toggleBtn) toggleBtn.focus();
      }
    });

    document.addEventListener("click", function (ev) {
      if (headerEl.classList.contains("is-eco-open") && !headerEl.contains(ev.target)) {
        setEcoOpen(false);
      }
    });
  }

  function initEditorialShortcuts() {
    function isEditableTarget(el) {
      if (!el || !el.tagName) return false;
      var t = el.tagName.toUpperCase();
      return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || el.isContentEditable;
    }

    function openDetailsForTarget(targetEl) {
      var cur = targetEl;
      while (cur && cur !== document.body) {
        if (cur.tagName && cur.tagName.toUpperCase() === "DETAILS") {
          cur.open = true;
        }
        cur = cur.parentElement;
      }
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || isEditableTarget(ev.target)) return;
      if (ev.key === "/") {
        var searchEl =
          document.getElementById("entries-search") ||
          document.getElementById("ce-search");
        if (searchEl) {
          ev.preventDefault();
          searchEl.focus();
          searchEl.select();
        }
      }
    });

    document.addEventListener("click", function (ev) {
      var lnk = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
      if (!lnk) return;
      var raw = lnk.getAttribute("href") || "";
      if (raw.length < 2) return;
      var el = document.getElementById(raw.slice(1));
      if (!el) return;
      ev.preventDefault();
      openDetailsForTarget(el);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (window.location.hash && window.location.hash.length > 1) {
      var initEl = document.getElementById(window.location.hash.slice(1));
      if (initEl) openDetailsForTarget(initEl);
    }
  }

  function initCopyHandlers() {
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest
        ? ev.target.closest("[data-copy-cmd], [data-copy-prompt], [data-copy-bib]")
        : null;
      if (!btn) return;
      var text = "";
      var orig = btn.getAttribute("data-orig-label") || btn.textContent || "Copy";
      if (!btn.getAttribute("data-orig-label")) btn.setAttribute("data-orig-label", orig);

      if (btn.hasAttribute("data-copy-cmd")) {
        text = btn.getAttribute("data-copy-cmd") || "";
      } else if (btn.hasAttribute("data-copy-prompt")) {
        var key = btn.getAttribute("data-copy-prompt") || "";
        if (key === "install") {
          text = DATA.gemInstallPrompt || "";
        } else {
          var faqs = DATA.gemFaqPrompts || [];
          for (var i = 0; i < faqs.length; i += 1) {
            if (faqs[i].id === key) {
              text = faqs[i].prompt;
              break;
            }
          }
        }
      } else if (btn.hasAttribute("data-copy-bib")) {
        var eid = btn.getAttribute("data-copy-bib") || "";
        var entry = null;
        var entries = DATA.entries || [];
        for (var k = 0; k < entries.length; k += 1) {
          if (entries[k].id === eid) {
            entry = entries[k];
            break;
          }
        }
        if (eid === "paper") {
          text = [
            "@article{kloster2026conformal_llm_routing,",
            "  author  = {Kloster, Nicholas Michael},",
            "  title   = {Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs},",
            "  year    = {2026},",
            "  publisher = {Nuclide Research},",
            "  url     = {https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing}",
            "}"
          ].join("\n");
        } else if (entry) {
          text = [
            "@misc{kloster2026omr_entry" + entry.id + ",",
            "  author  = {Kloster, Nicholas Michael},",
            "  title   = {Operational Metacognition Research Entry " + entry.id + ": " + entry.title + "},",
            "  year    = {2026},",
            "  publisher = {Nuclide Research},",
            "  url     = {" + entry.url + "}",
            "}"
          ].join("\n");
        }
      }
      if (!text) return;
      copyToClipboard(text, function (ok) {
        flashButtonLabel(btn, ok ? "Copied" : "Copy failed", orig);
      });
    });
  }

  /* Reusable Lightbox for Spotlight & GEM Studio Stage */
  var lightboxApi = null;
  function getLightbox() {
    if (lightboxApi) return lightboxApi;
    var overlay = document.createElement("div");
    overlay.className = "shot-lightbox is-hidden";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Expanded interface view");

    var inner = document.createElement("div");
    inner.className = "shot-lightbox-inner";

    var topRow = document.createElement("div");
    topRow.className = "shot-lightbox-bar";
    var captionEl = document.createElement("span");
    captionEl.className = "shot-lightbox-caption";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-inline-sm shot-lightbox-close";
    closeBtn.textContent = "Close";
    topRow.appendChild(captionEl);
    topRow.appendChild(closeBtn);

    var zoomImg = document.createElement("img");
    zoomImg.className = "shot-lightbox-img";
    zoomImg.alt = "";

    inner.appendChild(topRow);
    inner.appendChild(zoomImg);
    overlay.appendChild(inner);
    document.body.appendChild(overlay);

    function closeBox() {
      overlay.classList.add("is-hidden");
      document.body.classList.remove("modal-open");
    }

    function openBox(src, title) {
      zoomImg.src = src;
      zoomImg.alt = title;
      captionEl.textContent = title;
      overlay.classList.remove("is-hidden");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    }

    closeBtn.addEventListener("click", closeBox);
    overlay.addEventListener("click", function (ev) {
      if (ev.target === overlay) closeBox();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !overlay.classList.contains("is-hidden")) {
        closeBox();
      }
    });

    lightboxApi = { open: openBox, close: closeBox };
    return lightboxApi;
  }

  function initShotLightbox() {
    var zoomables = document.querySelectorAll("[data-zoomable-img]");
    for (var i = 0; i < zoomables.length; i += 1) {
      (function (img) {
        img.setAttribute("tabindex", "0");
        img.setAttribute("title", "Click to expand");
        function trigger() {
          var lbl = img.getAttribute("data-zoom-title") || img.alt || "GEM interface view";
          getLightbox().open(img.currentSrc || img.src, lbl);
        }
        img.addEventListener("click", trigger);
        img.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            trigger();
          }
        });
      })(zoomables[i]);
    }
  }

  /* Generic Accessible Tab Switcher */
  function bindTabGroup(tabAttr, panelAttr) {
    var tabs = document.querySelectorAll("[" + tabAttr + "]");
    var panels = document.querySelectorAll("[" + panelAttr + "]");
    if (!tabs.length || !panels.length) return;

    function select(key) {
      for (var i = 0; i < tabs.length; i += 1) {
        var on = tabs[i].getAttribute(tabAttr) === key;
        tabs[i].classList.toggle("is-active", on);
        if (tabs[i].getAttribute("role") === "tab") {
          tabs[i].setAttribute("aria-selected", on ? "true" : "false");
        } else {
          tabs[i].setAttribute("aria-pressed", on ? "true" : "false");
        }
      }
      for (var j = 0; j < panels.length; j += 1) {
        panels[j].hidden = panels[j].getAttribute(panelAttr) !== key;
      }
    }

    for (var t = 0; t < tabs.length; t += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          select(btn.getAttribute(tabAttr) || "");
        });
      })(tabs[t]);
    }
  }

  /* GEM 9-View Interactive Studio Stage */
  function initGemStudio() {
    var stageImg = document.getElementById("gem-studio-img");
    var stageTitle = document.getElementById("gem-studio-title");
    var stageDesc = document.getElementById("gem-studio-desc");
    var stageCount = document.getElementById("gem-studio-counter");
    var expandBtn = document.getElementById("gem-studio-expand");
    var thumbs = document.querySelectorAll("[data-studio-thumb]");
    if (!stageImg || !thumbs.length) return;

    function showIndex(idx) {
      var clamped = (idx + thumbs.length) % thumbs.length;
      var btn = thumbs[clamped];
      var thumbImg = btn.querySelector("img");
      var src = thumbImg ? (thumbImg.getAttribute("src") || "") : "";
      var title = btn.getAttribute("data-studio-title") || "";
      var desc = btn.getAttribute("data-studio-desc") || "";
      stageImg.src = src;
      stageImg.alt = desc || title;
      stageImg.setAttribute("data-zoom-title", title);
      if (stageTitle) stageTitle.textContent = title;
      if (stageDesc) stageDesc.textContent = desc;
      if (stageCount) stageCount.textContent = String(clamped + 1) + " / " + String(thumbs.length);
      for (var i = 0; i < thumbs.length; i += 1) {
        var on = i === clamped;
        thumbs[i].classList.toggle("is-active", on);
        thumbs[i].setAttribute("aria-pressed", on ? "true" : "false");
      }
    }

    for (var i = 0; i < thumbs.length; i += 1) {
      (function (idx) {
        thumbs[idx].addEventListener("click", function () { showIndex(idx); });
      })(i);
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        var lbl = stageImg.getAttribute("data-zoom-title") || stageImg.alt || "GEM interface view";
        getLightbox().open(stageImg.currentSrc || stageImg.src, lbl);
      });
    }
  }

  /* Pre-Registered Logbook Archive with Progressive Expand (/research/) */
  function initEntriesArchive() {
    var root = document.getElementById("entries-archive");
    if (!root) return;

    var searchEl = document.getElementById("entries-search");
    var countEl = document.getElementById("entries-count");
    var sortBtn = document.getElementById("entries-sort-btn");
    var gridEl = document.getElementById("entries-grid");
    var expandWrap = document.getElementById("entries-expand-wrap");
    var expandBtn = document.getElementById("entries-expand-btn");
    var filterBtns = root.querySelectorAll("[data-entry-filter]");
    if (!gridEl) return;

    var activeGroup = "all";
    var sortDir = sortBtn ? (sortBtn.getAttribute("data-sort-dir") || "desc") : "desc";
    var expanded = false;
    var PREVIEW_CAP = 6;

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var rows = Array.prototype.slice.call(gridEl.querySelectorAll("[data-entry-id]"));
      rows.sort(function (a, b) {
        var na = parseInt(a.getAttribute("data-entry-id") || "0", 10);
        var nb = parseInt(b.getAttribute("data-entry-id") || "0", 10);
        return sortDir === "desc" ? (nb - na) : (na - nb);
      });

      var forceAll = expanded || Boolean(q) || activeGroup !== "all";
      var matched = 0;
      for (var i = 0; i < rows.length; i += 1) {
        var row = rows[i];
        gridEl.appendChild(row);
        var grp = row.getAttribute("data-entry-group") || "";
        var hay = (row.textContent || "").toLowerCase();
        var ok = (activeGroup === "all" || grp === activeGroup) && (!q || hay.indexOf(q) !== -1);
        if (ok) {
          matched += 1;
          row.hidden = (!forceAll && matched > PREVIEW_CAP);
        } else {
          row.hidden = true;
        }
      }
      if (countEl) {
        countEl.textContent = String(matched) + " of " + String(rows.length) + " entries";
      }
      if (expandWrap && expandBtn) {
        var needsToggle = !q && activeGroup === "all" && matched > PREVIEW_CAP;
        expandWrap.hidden = !needsToggle;
        expandBtn.textContent = expanded
          ? "Show latest " + String(PREVIEW_CAP)
          : "Show all " + String(matched) + " entries";
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
      searchEl.addEventListener("change", applyFilter);
    }
    if (sortBtn) {
      sortBtn.addEventListener("click", function () {
        sortDir = sortDir === "desc" ? "asc" : "desc";
        sortBtn.setAttribute("data-sort-dir", sortDir);
        sortBtn.textContent = sortDir === "desc" ? "Newest first" : "Oldest first";
        applyFilter();
      });
    }
    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        expanded = !expanded;
        applyFilter();
      });
    }
    for (var b = 0; b < filterBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeGroup = btn.getAttribute("data-entry-filter") || "all";
          for (var j = 0; j < filterBtns.length; j += 1) {
            var on = filterBtns[j] === btn;
            filterBtns[j].classList.toggle("is-active", on);
            filterBtns[j].setAttribute("aria-pressed", on ? "true" : "false");
          }
          applyFilter();
        });
      })(filterBtns[b]);
    }
    applyFilter();
  }

  /* Counterexamples Registry with Progressive Expand (/research/) */
  function initCounterexamplesFilter() {
    var root = document.getElementById("counterexamples-lab");
    if (!root) return;
    var searchEl = document.getElementById("ce-search");
    var countEl = document.getElementById("ce-count");
    var expandWrap = document.getElementById("ce-expand-wrap");
    var expandBtn = document.getElementById("ce-expand-btn");
    var filterBtns = root.querySelectorAll("[data-ce-filter]");
    var cards = root.querySelectorAll("[data-ce-cat]");
    var activeCat = "all";
    var expanded = false;
    var PREVIEW_CAP = 6;

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var forceAll = expanded || Boolean(q) || activeCat !== "all";
      var matched = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var c = cards[i];
        var cat = c.getAttribute("data-ce-cat") || "";
        var hay = (c.textContent || "").toLowerCase();
        var ok = (activeCat === "all" || cat === activeCat) && (!q || hay.indexOf(q) !== -1);
        if (ok) {
          matched += 1;
          c.hidden = (!forceAll && matched > PREVIEW_CAP);
        } else {
          c.hidden = true;
        }
      }
      if (countEl) {
        countEl.textContent = String(matched) + " of " + String(cards.length) + " counterexamples";
      }
      if (expandWrap && expandBtn) {
        var needsToggle = !q && activeCat === "all" && matched > PREVIEW_CAP;
        expandWrap.hidden = !needsToggle;
        expandBtn.textContent = expanded
          ? "Show latest " + String(PREVIEW_CAP)
          : "Show all " + String(matched) + " counterexamples";
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
      searchEl.addEventListener("change", applyFilter);
    }
    if (expandBtn) {
      expandBtn.addEventListener("click", function () {
        expanded = !expanded;
        applyFilter();
      });
    }
    for (var b = 0; b < filterBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCat = btn.getAttribute("data-ce-filter") || "all";
          for (var j = 0; j < filterBtns.length; j += 1) {
            var on = filterBtns[j] === btn;
            filterBtns[j].classList.toggle("is-active", on);
            filterBtns[j].setAttribute("aria-pressed", on ? "true" : "false");
          }
          applyFilter();
        });
      })(filterBtns[b]);
    }
    applyFilter();
  }

  function bootAll() {
    initSubpagePills();
    initHomeScrollHeader();
    initMobileNavDrawer();
    initEditorialShortcuts();
    initCopyHandlers();
    initShotLightbox();
    initGemStudio();
    bindTabGroup("data-gem-os", "data-gem-os-panel");
    bindTabGroup("data-gem-kit", "data-gem-kit-panel");
    bindTabGroup("data-gem-ref-tab", "data-gem-ref-panel");
    bindTabGroup("data-bench-tab", "data-bench-panel");
    initEntriesArchive();
    initCounterexamplesFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
