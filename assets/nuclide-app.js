/* Nuclide Research v54 - Researching LLMs with GEM Interactive Runtime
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

  /* 0. Core v52-Editorial Shell Interactions */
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
      document.documentElement.classList.toggle("is-scrolled", window.scrollY > 56);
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

  function initAmbientMediaVideos() {
    var vids = document.querySelectorAll("video[autoplay]");
    for (var i = 0; i < vids.length; i += 1) {
      vids[i].muted = true;
      vids[i].playsInline = true;
      if (vids[i].play) {
        try {
          var pr = vids[i].play();
          if (pr && pr.catch) pr.catch(function () {});
        } catch (e) {}
      }
    }
  }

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
      overlay.setAttribute("aria-label", "Expanded interface view");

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
        var label = (h3 && h3.textContent) ? h3.textContent.trim() : (img.alt || "Interface view");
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

  /* 1. GEM Workbench Page (/gem/) */
  function initGemWorkbenchPage() {
    var osTabs = document.querySelectorAll("[data-gem-os]");
    var osPanels = document.querySelectorAll("[data-gem-os-panel]");
    if (osTabs.length && osPanels.length) {
      function selectOs(key) {
        for (var i = 0; i < osTabs.length; i += 1) {
          var on = osTabs[i].getAttribute("data-gem-os") === key;
          osTabs[i].classList.toggle("is-active", on);
          osTabs[i].setAttribute("aria-selected", on ? "true" : "false");
        }
        for (var j = 0; j < osPanels.length; j += 1) {
          var show = osPanels[j].getAttribute("data-gem-os-panel") === key;
          osPanels[j].hidden = !show;
        }
      }
      for (var t = 0; t < osTabs.length; t += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            selectOs(btn.getAttribute("data-gem-os") || "linux");
          });
        })(osTabs[t]);
      }
    }

    var kitTabs = document.querySelectorAll("[data-gem-kit]");
    var kitPanels = document.querySelectorAll("[data-gem-kit-panel]");
    if (kitTabs.length && kitPanels.length) {
      function selectKit(key) {
        for (var i = 0; i < kitTabs.length; i += 1) {
          var on = kitTabs[i].getAttribute("data-gem-kit") === key;
          kitTabs[i].classList.toggle("is-active", on);
          kitTabs[i].setAttribute("aria-pressed", on ? "true" : "false");
        }
        for (var j = 0; j < kitPanels.length; j += 1) {
          kitPanels[j].hidden = kitPanels[j].getAttribute("data-gem-kit-panel") !== key;
        }
      }
      for (var k = 0; k < kitTabs.length; k += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            selectKit(btn.getAttribute("data-gem-kit") || "laptop");
          });
        })(kitTabs[k]);
      }
    }
  }

  /* 2. OMR 24-Entry Logbook Archive (/research/) */
  function initEntriesArchive() {
    var root = document.getElementById("entries-archive");
    if (!root) return;

    var searchEl = document.getElementById("entries-search");
    var countEl = document.getElementById("entries-count");
    var sortBtn = document.getElementById("entries-sort-btn");
    var gridEl = document.getElementById("entries-grid");
    var filterBtns = root.querySelectorAll("[data-entry-filter]");
    if (!gridEl) return;

    var activeGroup = "all";
    var sortDir = sortBtn ? (sortBtn.getAttribute("data-sort-dir") || "desc") : "desc";

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var rows = Array.prototype.slice.call(gridEl.querySelectorAll("[data-entry-id]"));
      rows.sort(function (a, b) {
        var na = parseInt(a.getAttribute("data-entry-id") || "0", 10);
        var nb = parseInt(b.getAttribute("data-entry-id") || "0", 10);
        return sortDir === "desc" ? (nb - na) : (na - nb);
      });
      var shown = 0;
      for (var i = 0; i < rows.length; i += 1) {
        var row = rows[i];
        gridEl.appendChild(row);
        var grp = row.getAttribute("data-entry-group") || "";
        var hay = (row.textContent || "").toLowerCase();
        var okGrp = activeGroup === "all" || grp === activeGroup;
        var okQ = !q || hay.indexOf(q) !== -1;
        var vis = okGrp && okQ;
        row.hidden = !vis;
        if (vis) shown += 1;
      }
      if (countEl) {
        countEl.textContent = String(shown) + " of " + String(rows.length) + " entries";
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

  /* 3. Counterexamples F1-F18 Explorer (/research/) */
  function initCounterexamplesFilter() {
    var root = document.getElementById("counterexamples-lab");
    if (!root) return;
    var searchEl = document.getElementById("ce-search");
    var countEl = document.getElementById("ce-count");
    var filterBtns = root.querySelectorAll("[data-ce-filter]");
    var cards = root.querySelectorAll("[data-ce-cat]");
    var activeCat = "all";

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var shown = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var c = cards[i];
        var cat = c.getAttribute("data-ce-cat") || "";
        var hay = (c.textContent || "").toLowerCase();
        var vis = (activeCat === "all" || cat === activeCat) && (!q || hay.indexOf(q) !== -1);
        c.hidden = !vis;
        if (vis) shown += 1;
      }
      if (countEl) {
        countEl.textContent = String(shown) + " of " + String(cards.length) + " counterexamples";
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
      searchEl.addEventListener("change", applyFilter);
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
    initAmbientMediaVideos();
    initShotLightbox();
    initGemWorkbenchPage();
    initEntriesArchive();
    initCounterexamplesFilter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
