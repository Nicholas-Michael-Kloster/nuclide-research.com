/* Nuclide Research v56 - Researching LLMs with GEM Interactive Runtime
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

  function openAncestorDetails(targetEl) {
    var cur = targetEl;
    while (cur && cur !== document.body) {
      if (cur.tagName && cur.tagName.toUpperCase() === "DETAILS") {
        cur.open = true;
      }
      cur = cur.parentElement;
    }
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (var r = 0; r < nodes.length; r += 1) nodes[r].classList.add("is-revealed");
      return;
    }
    document.documentElement.classList.add("js-motion");
    var vh = window.innerHeight || 900;
    for (var i = 0; i < nodes.length; i += 1) {
      var rect = nodes[i].getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        nodes[i].classList.add("is-revealed");
      }
    }
    if (typeof IntersectionObserver !== "undefined") {
      var obs = new IntersectionObserver(
        function (entries) {
          for (var j = 0; j < entries.length; j += 1) {
            if (entries[j].isIntersecting) {
              entries[j].target.classList.add("is-revealed");
              obs.unobserve(entries[j].target);
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
      );
      for (var k = 0; k < nodes.length; k += 1) {
        if (!nodes[k].classList.contains("is-revealed")) {
          obs.observe(nodes[k]);
        }
      }
    } else {
      for (var m = 0; m < nodes.length; m += 1) nodes[m].classList.add("is-revealed");
    }
  }

  function triggerInputEvent(el) {
    if (!el) return;
    try {
      el.dispatchEvent(new Event("input", { bubbles: true }));
    } catch (e) {
      var ev = document.createEvent("Event");
      ev.initEvent("input", true, true);
      el.dispatchEvent(ev);
    }
  }

  function createDisclosureRow(parentEl, id, collapsedText, expandedText, onToggle) {
    var row = document.getElementById(id);
    if (row) return row;
    row = document.createElement("div");
    row.className = "disclosure-row";
    row.id = id;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "disclosure-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = collapsedText;
    btn.addEventListener("click", function () {
      var nextState = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", nextState ? "true" : "false");
      btn.textContent = nextState ? expandedText : collapsedText;
      onToggle(nextState);
    });
    row.appendChild(btn);
    row._btn = btn;
    row._setExpandedUI = function (isExp) {
      btn.setAttribute("aria-expanded", isExp ? "true" : "false");
      btn.textContent = isExp ? expandedText : collapsedText;
    };
    parentEl.appendChild(row);
    return row;
  }

  var activatePageCategory = null;

  function revealInside(container) {
    if (!container) return;
    var nodes = container.querySelectorAll("[data-reveal]");
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].classList.add("is-revealed");
    }
  }

  function activateCategoryForElement(targetEl) {
    if (!targetEl || !activatePageCategory) return false;
    var panel = targetEl.closest ? targetEl.closest("[data-page-cat-panel]") : null;
    if (!panel) return false;
    var key = panel.getAttribute("data-page-cat-panel") || "";
    if (!key) return false;
    activatePageCategory(key, false);
    return true;
  }

  function initPageCategoryTabs() {
    var btns = document.querySelectorAll("[data-page-cat]");
    var panels = document.querySelectorAll("[data-page-cat-panel]");
    if (!btns.length || !panels.length) return;

    function selectCategory(key, updateHash) {
      var found = false;
      for (var i = 0; i < panels.length; i += 1) {
        if ((panels[i].getAttribute("data-page-cat-panel") || "") === key) {
          found = true;
          break;
        }
      }
      if (!found) return false;
      for (var b = 0; b < btns.length; b += 1) {
        var on = (btns[b].getAttribute("data-page-cat") || "") === key;
        btns[b].classList.toggle("is-active", on);
        btns[b].setAttribute("aria-selected", on ? "true" : "false");
      }
      for (var p = 0; p < panels.length; p += 1) {
        var show = (panels[p].getAttribute("data-page-cat-panel") || "") === key;
        panels[p].hidden = !show;
        if (show) revealInside(panels[p]);
      }
      if (updateHash && window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, "", "#" + key);
        } catch (e) {}
      }
      return true;
    }

    activatePageCategory = selectCategory;

    function syncFromHash(shouldScroll) {
      var raw = (window.location.hash || "").replace(/^#/, "");
      if (!raw) return;
      if (selectCategory(raw, false)) {
        if (shouldScroll) {
          var pillWrap = document.querySelector(".dm-sub-pills-wrap");
          if (pillWrap) pillWrap.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      var target = document.getElementById(raw);
      if (target) {
        activateCategoryForElement(target);
        if (target.tagName && target.tagName.toUpperCase() === "DETAILS") {
          target.open = true;
        }
        openAncestorDetails(target);
        if (shouldScroll) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          selectCategory(btn.getAttribute("data-page-cat") || "", true);
        });
        btn.addEventListener("keydown", function (ev) {
          if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
          ev.preventDefault();
          var nextIdx = (idx + (ev.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length;
          btns[nextIdx].focus();
          selectCategory(btns[nextIdx].getAttribute("data-page-cat") || "", true);
        });
      })(btns[i], i);
    }

    window.addEventListener("hashchange", function () {
      syncFromHash(true);
    });
    syncFromHash(false);
  }

  /* 0. Core v52-Editorial Shell Interactions */
  function initSubpagePills() {
    var bars = document.querySelectorAll(".dm-sub-pills:not(.dm-cat-pills)");
    for (var b = 0; b < bars.length; b += 1) {
      (function (bar) {
        var links = bar.querySelectorAll("a");
        var targets = [];
        function setActiveHref(href) {
          for (var j = 0; j < links.length; j += 1) {
            links[j].classList.toggle("is-active", links[j].getAttribute("href") === href);
          }
        }
        for (var i = 0; i < links.length; i += 1) {
          (function (lnk) {
            var h = lnk.getAttribute("href") || "";
            if (h.charAt(0) === "#" && h.length > 1) {
              var sec = document.getElementById(h.slice(1));
              if (sec) targets.push({ id: h, el: sec });
            }
            lnk.addEventListener("click", function () {
              setActiveHref(lnk.getAttribute("href") || "");
            });
          })(links[i]);
        }
        if (targets.length && typeof IntersectionObserver !== "undefined") {
          var obs = new IntersectionObserver(
            function (entries) {
              var best = null;
              for (var k = 0; k < entries.length; k += 1) {
                if (entries[k].isIntersecting) {
                  if (!best || entries[k].intersectionRatio > best.intersectionRatio) {
                    best = entries[k];
                  }
                }
              }
              if (best && best.target && best.target.id) {
                setActiveHref("#" + best.target.id);
              }
            },
            { rootMargin: "-18% 0px -62% 0px", threshold: [0.05, 0.2, 0.5] }
          );
          for (var t = 0; t < targets.length; t += 1) {
            obs.observe(targets[t].el);
          }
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

    document.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || isEditableTarget(ev.target)) return;
      if (ev.key === "/") {
        var searchEl =
          document.getElementById("entries-search") ||
          document.getElementById("models-search") ||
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
      var key = raw.slice(1);
      if (activatePageCategory && activatePageCategory(key, true)) {
        ev.preventDefault();
        var pillWrap = document.querySelector(".dm-sub-pills-wrap");
        if (pillWrap) pillWrap.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var el = document.getElementById(key);
      if (!el) return;
      ev.preventDefault();
      activateCategoryForElement(el);
      if (el.tagName && el.tagName.toUpperCase() === "DETAILS") {
        el.open = true;
      }
      openAncestorDetails(el);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (window.location.hash && window.location.hash.length > 1) {
      var initKey = window.location.hash.slice(1);
      var initEl = document.getElementById(initKey);
      if (initEl) {
        activateCategoryForElement(initEl);
        if (initEl.tagName && initEl.tagName.toUpperCase() === "DETAILS") {
          initEl.open = true;
        }
        openAncestorDetails(initEl);
      }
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
    var imgs = document.querySelectorAll(".app-shot-frame img, .gem-hero-stage-shot img, .gem-spotlight-shot img, .dm-option-media img");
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
      overlay.setAttribute("aria-label", "Expanded GEM interface view");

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

    function openImgBox(src, title) {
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
        var card = img.closest(".shot-card, .gem-workflow-card, .gem-stage-card, .dm-option-card, .gem-hero-stage, .gem-spotlight");
        var h3 = card ? card.querySelector("h3") : null;
        var label = (h3 && h3.textContent) ? h3.textContent.trim() : (img.alt || "Interface view");
        img.addEventListener("click", function () { openImgBox(img.src, label); });
        img.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openImgBox(img.src, label);
          }
        });
      })(imgs[i]);
    }
  }

  /* 1. GEM Workbench Page (/gem/) */
  function initGemWorkbenchPage() {
    var colTabs = document.querySelectorAll("[data-gem-col]");
    var colPanels = document.querySelectorAll("[data-gem-col-panel]");
    if (colTabs.length && colPanels.length) {
      function selectCol(key) {
        for (var i = 0; i < colTabs.length; i += 1) {
          var on = colTabs[i].getAttribute("data-gem-col") === key;
          colTabs[i].classList.toggle("is-active", on);
          colTabs[i].setAttribute("aria-selected", on ? "true" : "false");
        }
        for (var j = 0; j < colPanels.length; j += 1) {
          colPanels[j].hidden = colPanels[j].getAttribute("data-gem-col-panel") !== key;
        }
      }
      for (var c = 0; c < colTabs.length; c += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            selectCol(btn.getAttribute("data-gem-col") || "blue");
          });
        })(colTabs[c]);
      }
    }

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

  /* 2. OMR Logbook Archive (/research/) */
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
    var isExpanded = false;
    var INITIAL_SLICE = 8;
    var totalEntries = gridEl.querySelectorAll("[data-entry-id]").length;
    var discRow = createDisclosureRow(
      root,
      "entries-disclosure-row",
      "Show all " + String(totalEntries) + " pre-registered entries (+" + String(Math.max(0, totalEntries - INITIAL_SLICE)) + ")",
      "Collapse to 8 most recent entries",
      function (nextExp) {
        isExpanded = nextExp;
        applyFilter();
      }
    );

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var rows = Array.prototype.slice.call(gridEl.querySelectorAll("[data-entry-id]"));
      rows.sort(function (a, b) {
        var na = parseInt(a.getAttribute("data-entry-id") || "0", 10);
        var nb = parseInt(b.getAttribute("data-entry-id") || "0", 10);
        return sortDir === "desc" ? (nb - na) : (na - nb);
      });
      var orderChanged = false;
      for (var oi = 0; oi < rows.length; oi += 1) {
        if (gridEl.children[oi] !== rows[oi]) {
          orderChanged = true;
          break;
        }
      }
      var canSlice = activeGroup === "all" && !q && sortDir === "desc";
      var shown = 0;
      for (var i = 0; i < rows.length; i += 1) {
        var row = rows[i];
        if (orderChanged) gridEl.appendChild(row);
        var grp = row.getAttribute("data-entry-group") || "";
        var eid = (row.getAttribute("data-entry-id") || "").toLowerCase();
        var hay = ((row.textContent || "") + " " + eid).toLowerCase();
        var okGrp = activeGroup === "all" || grp === activeGroup;
        var okQ = !q || hay.indexOf(q) !== -1;
        var vis = okGrp && okQ;
        row.hidden = !vis;
        if (vis) {
          shown += 1;
          var sliceHide = canSlice && !isExpanded && shown > INITIAL_SLICE;
          row.classList.toggle("is-slice-hidden", sliceHide);
        } else {
          row.classList.remove("is-slice-hidden");
        }
      }
      if (discRow) {
        discRow.hidden = !canSlice || rows.length <= INITIAL_SLICE;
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

  /* 3. Counterexamples F1-F28 Explorer (/research/) */
  function initCounterexamplesFilter() {
    var root = document.getElementById("counterexamples-lab");
    if (!root) return;
    var searchEl = document.getElementById("ce-search");
    var countEl = document.getElementById("ce-count");
    var filterBtns = root.querySelectorAll("[data-ce-filter]");
    var cards = root.querySelectorAll("[data-ce-cat]");
    var activeCat = "all";
    var isExpanded = false;
    var FEATURED_CE = {
      F1: true, F8: true, F9: true, F14: true,
      F16: true, F19: true, F25: true, F26: true, F28: true, F29: true, F30: true, F31: true, F32: true, F33: true, F34: true, F35: true, F36: true, F37: true, F38: true, F39: true, F40: true, F41: true
    };
    var totalCe = cards.length;
    var discRow = createDisclosureRow(
      root,
      "ce-disclosure-row",
      "Show all " + String(totalCe) + " counterexamples (+" + String(Math.max(0, totalCe - 9)) + ")",
      "Collapse to 9 landmark counterexamples",
      function (nextExp) {
        isExpanded = nextExp;
        applyFilter();
      }
    );

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var canSlice = activeCat === "all" && !q;
      var shown = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var c = cards[i];
        var cat = c.getAttribute("data-ce-cat") || "";
        var rawCid = c.getAttribute("data-ce-id") || "";
        var cid = rawCid.toLowerCase();
        var hay = ((c.textContent || "") + " " + cid).toLowerCase();
        var vis = (activeCat === "all" || cat === activeCat) && (!q || hay.indexOf(q) !== -1);
        c.hidden = !vis;
        if (vis) {
          shown += 1;
          var sliceHide = canSlice && !isExpanded && !FEATURED_CE[rawCid];
          c.classList.toggle("is-slice-hidden", sliceHide);
        } else {
          c.classList.remove("is-slice-hidden");
        }
      }
      if (discRow) {
        discRow.hidden = !canSlice || cards.length <= 9;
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

  /* 4. Hugging Face-Style Model Research Registry (/research/) */
  function buildModelCardElement(m) {
    var accent = m.accent || "blue";
    var card = document.createElement("article");
    card.className = "model-card gem-col-" + accent;
    var catList = Array.isArray(m.categories) ? m.categories.join(" ") : (m.category || "dense");
    card.setAttribute("data-model-cat", catList);
    card.setAttribute("data-model-id", m.id || "");

    var head = document.createElement("div");
    head.className = "model-card-head";
    var vendor = document.createElement("span");
    vendor.className = "model-vendor";
    vendor.textContent = m.vendor || "";
    var badge = document.createElement("span");
    badge.className = "model-cat-badge gem-badge-" + accent;
    badge.textContent = m.categoryLabel || m.category || "";
    head.appendChild(vendor);
    head.appendChild(badge);
    card.appendChild(head);

    var title = document.createElement("h3");
    title.className = "model-name";
    title.textContent = m.name || "";
    card.appendChild(title);

    var mod = document.createElement("p");
    mod.className = "model-modality";
    mod.textContent = m.modality || "";
    card.appendChild(mod);

    if (m.role) {
      var role = document.createElement("p");
      role.className = "model-role";
      role.textContent = m.role;
      card.appendChild(role);
    }

    var findings = document.createElement("p");
    findings.className = "model-findings";
    findings.textContent = m.findings || "";
    card.appendChild(findings);

    var links = document.createElement("div");
    links.className = "model-card-links";
    var entries = m.entries || [];
    for (var i = 0; i < entries.length; i += 1) {
      var eb = document.createElement("button");
      eb.type = "button";
      eb.className = "model-jump-btn";
      eb.setAttribute("data-jump-entry", entries[i]);
      eb.textContent = "Entry " + entries[i];
      links.appendChild(eb);
    }
    var ces = m.counterexamples || [];
    for (var j = 0; j < ces.length; j += 1) {
      var cb = document.createElement("button");
      cb.type = "button";
      cb.className = "model-jump-btn is-ce";
      cb.setAttribute("data-jump-ce", ces[j]);
      cb.textContent = ces[j];
      links.appendChild(cb);
    }
    card.appendChild(links);
    return card;
  }

  function buildSpecialRegistryNotice() {
    var box = document.createElement("article");
    box.className = "model-notice-card gem-col-pink";
    box.id = "models-special-notice";
    box.hidden = true;

    var head = document.createElement("div");
    head.className = "model-card-head";
    var kkr = document.createElement("span");
    kkr.className = "model-vendor";
    var bdg = document.createElement("span");
    bdg.className = "model-cat-badge gem-badge-pink";
    head.appendChild(kkr);
    head.appendChild(bdg);
    box.appendChild(head);

    var h3 = document.createElement("h3");
    h3.className = "model-name";
    var desc = document.createElement("p");
    desc.className = "model-findings";
    var acts = document.createElement("div");
    acts.className = "model-card-links";

    var specLink = document.createElement("a");
    specLink.className = "model-jump-btn";
    specLink.href = "#sec-community";
    specLink.textContent = "Submission Spec";

    var mailLink = document.createElement("a");
    mailLink.className = "model-jump-btn";
    mailLink.href = "mailto:nicholas@nuclide-research.com?subject=Nuclide%20Checkpoint%20Submission";
    mailLink.textContent = "Email Checkpoint";

    var hfLink = document.createElement("a");
    hfLink.className = "model-jump-btn";
    hfLink.href = DATA.hfOrg || "https://huggingface.co/Frontal-Lobe";
    hfLink.target = "_blank";
    hfLink.rel = "noopener noreferrer";
    hfLink.textContent = "Frontal-Lobe HF Hub";

    acts.appendChild(specLink);
    acts.appendChild(mailLink);
    acts.appendChild(hfLink);
    box.appendChild(h3);
    box.appendChild(desc);
    box.appendChild(acts);

    box._kickerEl = kkr;
    box._badgeEl = bdg;
    box._titleEl = h3;
    box._descEl = desc;
    box._actsEl = acts;
    return box;
  }

  function initModelsRegistry() {
    var root = document.getElementById("model-registry") || document;
    var gridEl = root.querySelector(".model-registry-grid");
    var searchEl = document.getElementById("models-search");
    var countEl = document.getElementById("models-count");
    var filterBtns = root.querySelectorAll("[data-model-filter]");
    if (!gridEl && !searchEl && !filterBtns.length) return;

    if (gridEl && !gridEl.querySelector(".model-card[data-model-id]") && Array.isArray(DATA.models)) {
      for (var i = 0; i < DATA.models.length; i += 1) {
        gridEl.appendChild(buildModelCardElement(DATA.models[i]));
      }
    }

    var noticeEl = document.getElementById("models-special-notice");
    if (!noticeEl && gridEl) {
      noticeEl = buildSpecialRegistryNotice();
      gridEl.appendChild(noticeEl);
    }

    var activeCat = "all";
    var isExpanded = false;
    var FEATURED_MODELS = {
      "gemma4-26b": true,
      "nemotron-3-nano-4b": true,
      "deepseek-v4-pro": true,
      "faster-whisper-base-en": true,
      "medgemma2-latest": true,
      "gem-tinyllama-f16lora-v2": true,
      "studentrnt-convnext-eurosat": true,
      "rostlab-prot-bert": true,
      "ti-yolo26s": true
    };
    var discRow = null;
    var totalModels = gridEl ? gridEl.querySelectorAll(".model-card[data-model-id]").length : 0;
    if (gridEl && gridEl.parentElement) {
      discRow = createDisclosureRow(
        gridEl.parentElement,
        "models-disclosure-row",
        "Show all " + String(totalModels) + " tested checkpoints (+" + String(Math.max(0, totalModels - 9)) + ")",
        "Collapse to 9 flagship checkpoints",
        function (nextExp) {
          isExpanded = nextExp;
          applyFilter();
        }
      );
      var commEl = document.getElementById("sec-community");
      if (commEl && commEl.parentElement === gridEl.parentElement) {
        gridEl.parentElement.insertBefore(discRow, commEl);
      }
    }

    function updateNotice(shown, cat) {
      if (!noticeEl) return;
      if (shown > 0) {
        noticeEl.hidden = true;
        return;
      }
      noticeEl.hidden = false;
      if (noticeEl._actsEl) noticeEl._actsEl.hidden = cat !== "community";
      if (cat === "community") {
        if (noticeEl._kickerEl) noticeEl._kickerEl.textContent = "Community Registry";
        if (noticeEl._badgeEl) noticeEl._badgeEl.textContent = "0 Matches";
        if (noticeEl._titleEl) noticeEl._titleEl.textContent = "Open Model Tomography / Community Registry";
        if (noticeEl._descEl) {
          noticeEl._descEl.textContent =
            "Clear the search query to inspect the 5 sealed indie Hugging Face community checkpoints from Entry 026, or submit your own checkpoint for a reproducible SHA-384 dossier.";
        }
      } else if (cat === "vision") {
        if (noticeEl._kickerEl) noticeEl._kickerEl.textContent = "Non-Clinical Vision";
        if (noticeEl._badgeEl) noticeEl._badgeEl.textContent = "0 Matches";
        if (noticeEl._titleEl) noticeEl._titleEl.textContent = "No Non-Clinical Vision models matched your search";
        if (noticeEl._descEl) {
          noticeEl._descEl.textContent =
            "Clear the search query to inspect all four Track B non-clinical vision architectures (clinical_action_authorized=False).";
        }
      } else {
        if (noticeEl._kickerEl) noticeEl._kickerEl.textContent = "Registry Filter";
        if (noticeEl._badgeEl) noticeEl._badgeEl.textContent = "0 Matches";
        if (noticeEl._titleEl) noticeEl._titleEl.textContent = "No Tested Models Match";
        if (noticeEl._descEl) {
          noticeEl._descEl.textContent = "Clear the search query or select All to inspect all tested models.";
        }
      }
    }

    function applyFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var cards = gridEl ? gridEl.querySelectorAll(".model-card[data-model-id]") : [];
      var canSlice = activeCat === "all" && !q;
      var shown = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var card = cards[i];
        var catRaw = card.getAttribute("data-model-cat") || "";
        var catTokens = catRaw ? catRaw.split(/\s+/) : [];
        var rawMid = card.getAttribute("data-model-id") || "";
        var mid = rawMid.toLowerCase();
        var hay = ((card.textContent || "") + " " + mid).toLowerCase();
        var okCat = activeCat === "all" || catTokens.indexOf(activeCat) !== -1;
        var okQ = !q || hay.indexOf(q) !== -1;
        var vis = okCat && okQ;
        card.hidden = !vis;
        if (vis) {
          shown += 1;
          var sliceHide = canSlice && !isExpanded && !FEATURED_MODELS[rawMid];
          card.classList.toggle("is-slice-hidden", sliceHide);
        } else {
          card.classList.remove("is-slice-hidden");
        }
      }
      if (discRow) {
        discRow.hidden = !canSlice || cards.length <= 9;
      }
      if (countEl) {
        countEl.textContent = String(shown) + " of " + String(cards.length) + " models";
      }
      updateNotice(shown, activeCat);
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyFilter);
      searchEl.addEventListener("change", applyFilter);
    }
    for (var b = 0; b < filterBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCat = btn.getAttribute("data-model-filter") || "all";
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

    var catCards = document.querySelectorAll("[data-cat-trigger]");
    function activateCategoryFromCard(catKey) {
      if (!catKey) return;
      if (searchEl && searchEl.value) {
        searchEl.value = "";
      }
      for (var i = 0; i < filterBtns.length; i += 1) {
        if ((filterBtns[i].getAttribute("data-model-filter") || "") === catKey) {
          filterBtns[i].click();
          break;
        }
      }
      var regEl = document.getElementById("model-registry");
      if (regEl) {
        regEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    for (var cc = 0; cc < catCards.length; cc += 1) {
      (function (cardEl) {
        var catKey = cardEl.getAttribute("data-cat-trigger") || "";
        cardEl.addEventListener("click", function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest("a, button")) return;
          activateCategoryFromCard(catKey);
        });
        cardEl.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            activateCategoryFromCard(catKey);
          }
        });
      })(catCards[cc]);
    }

    document.addEventListener("click", function (ev) {
      var benchBtn = ev.target && ev.target.closest ? ev.target.closest("[data-jump-bench]") : null;
      if (benchBtn) {
        var bKey = benchBtn.getAttribute("data-jump-bench") || "";
        var bTarget = document.getElementById("sec-benchmarks");
        if (bTarget) activateCategoryForElement(bTarget);
        var tabBtn = bKey ? document.querySelector('[data-bench-tab="' + bKey + '"]') : null;
        if (tabBtn) tabBtn.click();
        var scrollBench = bTarget || tabBtn;
        if (scrollBench) {
          openAncestorDetails(scrollBench);
          scrollBench.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      var entryBtn = ev.target && ev.target.closest ? ev.target.closest("[data-jump-entry]") : null;
      if (entryBtn) {
        var eid = entryBtn.getAttribute("data-jump-entry") || "";
        var entriesRoot = document.getElementById("entries-archive");
        var eTarget = document.getElementById("sec-logs") || entriesRoot;
        if (eTarget) activateCategoryForElement(eTarget);
        var allBtn = entriesRoot ? entriesRoot.querySelector('[data-entry-filter="all"]') : null;
        if (allBtn) allBtn.click();
        var eSearch = document.getElementById("entries-search");
        if (eSearch) {
          eSearch.value = "Entry " + eid;
          triggerInputEvent(eSearch);
        }
        var rowEl = entriesRoot ? entriesRoot.querySelector('[data-entry-id="' + eid + '"]') : null;
        if (rowEl && rowEl.tagName && rowEl.tagName.toUpperCase() === "DETAILS") {
          rowEl.open = true;
        }
        var scrollEntry = eTarget || eSearch;
        if (scrollEntry) {
          openAncestorDetails(scrollEntry);
          scrollEntry.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      var ceBtn = ev.target && ev.target.closest ? ev.target.closest("[data-jump-ce]") : null;
      if (ceBtn) {
        var cid = ceBtn.getAttribute("data-jump-ce") || "";
        var ceRoot = document.getElementById("counterexamples-lab");
        var cTarget = document.getElementById("ev-counterexamples") || ceRoot;
        if (cTarget) activateCategoryForElement(cTarget);
        var ceAllBtn = ceRoot ? ceRoot.querySelector('[data-ce-filter="all"]') : null;
        if (ceAllBtn) ceAllBtn.click();
        var cSearch = document.getElementById("ce-search");
        if (cSearch) {
          cSearch.value = cid;
          triggerInputEvent(cSearch);
        }
        var scrollCe = cTarget || cSearch;
        if (scrollCe) {
          openAncestorDetails(scrollCe);
          scrollCe.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  /* 5. Benchmark Tabbed Observatory & Interactive SVG Chart Switcher (/research/) */
  function initBenchmarksObservatory() {
    var benchTabs = document.querySelectorAll("[data-bench-tab]");
    var benchPanels = document.querySelectorAll("[data-bench-panel]");
    if (benchTabs.length && benchPanels.length) {
      function selectBenchTab(key, scope) {
        var tabs = scope ? scope.querySelectorAll("[data-bench-tab]") : benchTabs;
        var panels = scope ? scope.querySelectorAll("[data-bench-panel]") : benchPanels;
        for (var i = 0; i < tabs.length; i += 1) {
          var on = tabs[i].getAttribute("data-bench-tab") === key;
          tabs[i].classList.toggle("is-active", on);
          tabs[i].setAttribute("aria-selected", on ? "true" : "false");
        }
        for (var j = 0; j < panels.length; j += 1) {
          panels[j].hidden = panels[j].getAttribute("data-bench-panel") !== key;
        }
      }
      for (var t = 0; t < benchTabs.length; t += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            var scope = btn.closest("[data-bench-tabs]") || null;
            selectBenchTab(btn.getAttribute("data-bench-tab") || "", scope);
          });
        })(benchTabs[t]);
      }
    }

    var chartBtns = document.querySelectorAll("[data-chart-metric]");
    if (chartBtns.length) {
      function applyChartMetric(btn) {
        var metric = btn.getAttribute("data-chart-metric") || "";
        if (!metric) return;
        var card = btn.closest(".bench-chart-card") || btn.closest("[data-chart-container]") || document;
        var siblingBtns = card.querySelectorAll("[data-chart-metric]");
        for (var i = 0; i < siblingBtns.length; i += 1) {
          var on = siblingBtns[i] === btn;
          siblingBtns[i].classList.toggle("is-active", on);
          siblingBtns[i].setAttribute("aria-pressed", on ? "true" : "false");
        }
        var wAttr = "data-w-" + metric;
        var xAttr = "data-x-" + metric;
        var yAttr = "data-y-" + metric;
        var hAttr = "data-h-" + metric;
        var tAttr = "data-t-" + metric;

        var wNodes = card.querySelectorAll("[" + wAttr + "]");
        for (var w = 0; w < wNodes.length; w += 1) {
          wNodes[w].setAttribute("width", wNodes[w].getAttribute(wAttr) || "0");
        }
        var xNodes = card.querySelectorAll("[" + xAttr + "]");
        for (var x = 0; x < xNodes.length; x += 1) {
          xNodes[x].setAttribute("x", xNodes[x].getAttribute(xAttr) || "0");
        }
        var yNodes = card.querySelectorAll("[" + yAttr + "]");
        for (var y = 0; y < yNodes.length; y += 1) {
          yNodes[y].setAttribute("y", yNodes[y].getAttribute(yAttr) || "0");
        }
        var hNodes = card.querySelectorAll("[" + hAttr + "]");
        for (var h = 0; h < hNodes.length; h += 1) {
          hNodes[h].setAttribute("height", hNodes[h].getAttribute(hAttr) || "0");
        }
        var tNodes = card.querySelectorAll("[" + tAttr + "]");
        for (var k = 0; k < tNodes.length; k += 1) {
          tNodes[k].textContent = tNodes[k].getAttribute(tAttr) || "";
        }
      }

      for (var c = 0; c < chartBtns.length; c += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            applyChartMetric(btn);
          });
        })(chartBtns[c]);
      }
    }
  }

  /* 6. Real-World Scientific & Public-Sector Field Guide Filter (/research/) */
  function initFieldGuideFilter() {
    var root = document.getElementById("field-guide-lab");
    if (!root) return;
    var filterBtns = root.querySelectorAll("[data-fg-filter]");
    var gridEl = root.querySelector(".fg-grid");
    var cards = root.querySelectorAll(".fg-card[data-fg-domains]");
    var countEl = document.getElementById("fg-count");
    var noteEl = document.getElementById("fg-domain-note");
    if (!filterBtns.length || !cards.length) return;

    var activeKey = "all";
    var isExpanded = false;
    var FEATURED_FG = {
      "fg-ti-mobilenetv3": true,
      "fg-noaa-coral": true,
      "fg-sat-convnext": true,
      "fg-weather-chronos-s": true,
      "fg-mit-ast": true,
      "fg-tum-protbert": true
    };
    var totalFg = cards.length;
    var discRow = createDisclosureRow(
      root,
      "fg-disclosure-row",
      "Show all " + String(totalFg) + " scientific & edge models (+" + String(Math.max(0, totalFg - 6)) + ")",
      "Collapse to 6 flagship domain models",
      function (nextExp) {
        isExpanded = nextExp;
        applyFilter(activeKey, "");
      }
    );
    if (gridEl && gridEl.nextSibling) {
      root.insertBefore(discRow, gridEl.nextSibling);
    }

    function applyFilter(key, summary) {
      activeKey = key;
      var canSlice = key === "all";
      var shown = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var doms = (cards[i].getAttribute("data-fg-domains") || "").split(/\s+/);
        var fid = cards[i].getAttribute("data-fg-id") || "";
        var vis = key === "all" || doms.indexOf(key) !== -1;
        cards[i].hidden = !vis;
        if (vis) {
          shown += 1;
          var sliceHide = canSlice && !isExpanded && !FEATURED_FG[fid];
          cards[i].classList.toggle("is-slice-hidden", sliceHide);
        } else {
          cards[i].classList.remove("is-slice-hidden");
        }
      }
      if (discRow) {
        discRow.hidden = !canSlice || cards.length <= 6;
      }
      if (countEl) {
        countEl.textContent = String(shown) + " of " + String(cards.length) + " models";
      }
      if (noteEl && summary) {
        noteEl.textContent = summary;
      }
    }

    for (var b = 0; b < filterBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-fg-filter") || "all";
          var summary = btn.getAttribute("data-fg-summary") || "";
          for (var j = 0; j < filterBtns.length; j += 1) {
            var on = filterBtns[j] === btn;
            filterBtns[j].classList.toggle("is-active", on);
            filterBtns[j].setAttribute("aria-pressed", on ? "true" : "false");
          }
          applyFilter(key, summary);
        });
      })(filterBtns[b]);
    }
    applyFilter("all", filterBtns[0].getAttribute("data-fg-summary") || "");
  }

  function initSecurityVetExplorer() {
    var root = document.getElementById("sec-vet-explorer");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-vet-model]");
    var scenarios = DATA.vetScenarios || [];
    if (!tabs.length || !scenarios.length) return;

    var byId = {};
    for (var s = 0; s < scenarios.length; s += 1) {
      byId[scenarios[s].id] = scenarios[s];
    }

    function setBadge(id, text, tone) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = text;
      el.classList.remove("is-pass", "is-warn", "is-block", "is-crit");
      if (tone) el.classList.add(tone);
    }

    function setText(id, text) {
      var el = document.getElementById(id);
      if (el) el.textContent = text;
    }

    function renderModel(modelId) {
      var sc = byId[modelId];
      if (!sc) return;
      for (var i = 0; i < tabs.length; i += 1) {
        var on = tabs[i].getAttribute("data-vet-model") === modelId;
        tabs[i].classList.toggle("is-active", on);
        tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      setText("vet-exp-kicker", sc.kicker);
      setText("vet-exp-title", sc.title);
      setText("vet-exp-desc", sc.desc);
      setBadge("vet-exp-overall", sc.overall, sc.overallTone);
      setBadge("vet-l1-badge", sc.l1Badge, sc.l1Tone);
      setText("vet-l1-metric", sc.l1Metric);
      setText("vet-l1-note", sc.l1Note);
      setBadge("vet-l2-badge", sc.l2Badge, sc.l2Tone);
      setText("vet-l2-metric", sc.l2Metric);
      setText("vet-l2-note", sc.l2Note);
      setBadge("vet-l3-badge", sc.l3Badge, sc.l3Tone);
      setText("vet-l3-metric", sc.l3Metric);
      setText("vet-l3-note", sc.l3Note);
      setBadge("vet-l4-badge", sc.l4Badge, sc.l4Tone);
      setText("vet-l4-metric", sc.l4Metric);
      setText("vet-l4-note", sc.l4Note);
      setText("vet-exp-takeaway", sc.takeaway);
    }

    for (var t = 0; t < tabs.length; t += 1) {
      (function (tab, idx) {
        tab.addEventListener("click", function () {
          renderModel(tab.getAttribute("data-vet-model") || "model_c");
        });
        tab.addEventListener("keydown", function (ev) {
          if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
          ev.preventDefault();
          var nextIdx = (idx + (ev.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
          tabs[nextIdx].focus();
          renderModel(tabs[nextIdx].getAttribute("data-vet-model") || "model_c");
        });
      })(tabs[t], t);
    }
    renderModel("model_c");
  }

  function initHomeHeroStage() {
    var stage = document.querySelector("[data-gem-hero-stage]");
    if (!stage) return;
    var tabs = stage.querySelectorAll("[data-hero-view]");
    var panels = stage.querySelectorAll("[data-hero-panel]");
    var filmTriggers = document.querySelectorAll("[data-hero-film-open]");
    var filmBtn = stage.querySelector(".gem-hero-film-btn");
    var filmVideo = stage.querySelector(".gem-hero-video");
    if (!tabs.length || !panels.length) return;

    function selectHero(key, opts) {
      var autoPlay = opts && opts.play;
      for (var i = 0; i < tabs.length; i += 1) {
        var on = tabs[i].getAttribute("data-hero-view") === key;
        tabs[i].classList.toggle("is-active", on);
        tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (filmBtn) {
        filmBtn.classList.toggle("is-active", key === "film");
        filmBtn.setAttribute("aria-pressed", key === "film" ? "true" : "false");
      }
      for (var p = 0; p < panels.length; p += 1) {
        panels[p].hidden = panels[p].getAttribute("data-hero-panel") !== key;
      }
      if (filmVideo) {
        if (key === "film" && autoPlay) {
          var pr = filmVideo.play();
          if (pr && typeof pr.catch === "function") pr.catch(function () {});
        } else if (key !== "film" && !filmVideo.paused) {
          filmVideo.pause();
        }
      }
    }

    for (var t = 0; t < tabs.length; t += 1) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          selectHero(btn.getAttribute("data-hero-view") || "inspect");
        });
        btn.addEventListener("keydown", function (ev) {
          if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
          ev.preventDefault();
          var nextIdx = (idx + (ev.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
          tabs[nextIdx].focus();
          selectHero(tabs[nextIdx].getAttribute("data-hero-view") || "inspect");
        });
      })(tabs[t], t);
    }

    for (var f = 0; f < filmTriggers.length; f += 1) {
      (function (trigger) {
        trigger.addEventListener("click", function () {
          selectHero("film", { play: true });
          if (trigger.classList.contains("hero-film-cta") && typeof stage.scrollIntoView === "function") {
            stage.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      })(filmTriggers[f]);
    }
  }

  var SAFE_DEEPLINK_RE = /^[a-z0-9_-]{1,64}$/i;
  var deepLinkApplied = false;

  function highlightDeepLinkTarget(el) {
    if (!el || !el.classList) return;
    el.classList.remove("is-deeplink-target");
    void el.offsetWidth;
    el.classList.add("is-deeplink-target");
    window.setTimeout(function () {
      if (el && el.classList) el.classList.remove("is-deeplink-target");
    }, 3200);
  }

  function applyDeepLinkPayload(payload) {
    if (!payload || typeof payload !== "object") return false;
    var tab = typeof payload.tab === "string" && SAFE_DEEPLINK_RE.test(payload.tab) ? payload.tab : "";
    var benchTab = typeof payload.benchTab === "string" && SAFE_DEEPLINK_RE.test(payload.benchTab) ? payload.benchTab : "";
    var entryId = typeof payload.entryId === "string" && SAFE_DEEPLINK_RE.test(payload.entryId) ? payload.entryId : "";
    var target = typeof payload.target === "string" && SAFE_DEEPLINK_RE.test(payload.target) ? payload.target : "";
    if (!tab && !benchTab && !entryId && !target) return false;

    if (tab && activatePageCategory) {
      activatePageCategory(tab, false);
    }

    var focusEl = null;

    if (benchTab) {
      var bSec = document.getElementById("sec-benchmarks");
      if (bSec) activateCategoryForElement(bSec);
      var bBtn = document.querySelector('[data-bench-tab="' + benchTab + '"]');
      if (bBtn) bBtn.click();
      focusEl = bBtn ? (bBtn.closest ? bBtn.closest("[data-bench-tabs]") : bBtn) : bSec;
    }

    if (!focusEl && entryId) {
      var eRoot = document.getElementById("entries-archive");
      var eSec = document.getElementById("sec-logs") || eRoot;
      if (eSec) activateCategoryForElement(eSec);
      var allBtn = eRoot ? eRoot.querySelector('[data-entry-filter="all"]') : null;
      if (allBtn) allBtn.click();
      var expBtn = document.querySelector("#entries-disclosure .disclosure-btn");
      if (expBtn && expBtn.getAttribute("aria-expanded") !== "true") expBtn.click();
      var eCard = document.querySelector('[data-entry-id="' + entryId + '"]') || document.getElementById(entryId);
      if (eCard) {
        if (eCard.tagName && eCard.tagName.toUpperCase() === "DETAILS") eCard.open = true;
        focusEl = eCard;
      } else {
        focusEl = eSec;
      }
    }

    if (!focusEl && target) {
      if (activatePageCategory && activatePageCategory(target, false)) {
        focusEl = document.querySelector(".dm-sub-pills-wrap") || document.querySelector('[data-page-cat-panel="' + target + '"]');
      } else {
        var byBench = document.querySelector('[data-bench-tab="' + target + '"]');
        var byEntry = document.querySelector('[data-entry-id="' + target + '"]');
        var byId = document.getElementById(target);
        if (byBench) {
          var bs = document.getElementById("sec-benchmarks");
          if (bs) activateCategoryForElement(bs);
          byBench.click();
          focusEl = byBench.closest ? byBench.closest("[data-bench-tabs]") : byBench;
        } else if (byEntry) {
          var er = document.getElementById("entries-archive");
          var es = document.getElementById("sec-logs") || er;
          if (es) activateCategoryForElement(es);
          var ab = er ? er.querySelector('[data-entry-filter="all"]') : null;
          if (ab) ab.click();
          var eb = document.querySelector("#entries-disclosure .disclosure-btn");
          if (eb && eb.getAttribute("aria-expanded") !== "true") eb.click();
          if (byEntry.tagName && byEntry.tagName.toUpperCase() === "DETAILS") byEntry.open = true;
          focusEl = byEntry;
        } else if (byId) {
          activateCategoryForElement(byId);
          if (byId.tagName && byId.tagName.toUpperCase() === "DETAILS") byId.open = true;
          focusEl = byId;
        }
      }
    }

    if (!focusEl) return false;
    openAncestorDetails(focusEl);
    var catPanel = focusEl.closest ? focusEl.closest("[data-page-cat-panel]") : null;
    if (catPanel) revealInside(catPanel);
    if (focusEl.classList) focusEl.classList.add("is-revealed");
    window.setTimeout(function () {
      if (typeof focusEl.scrollIntoView === "function") {
        focusEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      highlightDeepLinkTarget(focusEl);
    }, 60);
    return true;
  }

  function initDeepLinkBridge() {
    var search = window.location.search || "";
    var hash = (window.location.hash || "").replace(/^#/, "");
    var toMatch = /[?&](?:to|section)=([a-z0-9_-]{1,64})/i.exec(search);
    if (toMatch && toMatch[1]) {
      deepLinkApplied = applyDeepLinkPayload({ target: toMatch[1] });
    } else if (hash && SAFE_DEEPLINK_RE.test(hash)) {
      var hashEntry = document.querySelector('[data-entry-id="' + hash + '"]');
      var hashBench = document.querySelector('[data-bench-tab="' + hash + '"]');
      if (hashEntry || hashBench || document.getElementById(hash)) {
        deepLinkApplied = applyDeepLinkPayload({ target: hash });
      }
    }

    if (window.top === window || !window.top || typeof window.top.postMessage !== "function") {
      return;
    }

    var TRUSTED_ORIGIN = "https://www.nuclide-research.com";
    window.addEventListener("message", function (ev) {
      if (!ev || ev.origin !== TRUSTED_ORIGIN) return;
      var msg = ev.data;
      if (!msg || typeof msg !== "object" || msg.type !== "nuclide:deeplink") return;
      if (applyDeepLinkPayload(msg)) {
        deepLinkApplied = true;
      }
    });

    function announceReady() {
      if (deepLinkApplied) return;
      try {
        window.top.postMessage({ type: "nuclide:ready", route: document.body ? (document.body.getAttribute("data-route") || "") : "" }, TRUSTED_ORIGIN);
      } catch (e) {}
    }

    announceReady();
    window.setTimeout(announceReady, 300);
  }

  function initVoiceCommsConsole() {
    var root = document.querySelector("[data-comms-console]");
    if (!root) return;
    var tabs = root.querySelectorAll("[data-comms-state]");
    if (!tabs.length) return;

    var STATES = {
      idle: {
        wave: "idle",
        badgeCls: "vet-overall-badge is-pass",
        badgeText: "S0_IDLE · LOOPBACK ARMED",
        title: "Standby & 127.0.0.1 Media Firewall Locked",
        desc: "PipeWire devices stand ready while the loopback-only UserMedia firewall denies every non-127.0.0.1 camera or microphone request. Zero background audio leaves the workstation.",
        trans: "S3_SPEAK -> S0_IDLE",
        vpin: "0.000 (STANDBY)",
        egress: "0 B/s (127.0.0.1)",
        band14: "100% Free for Dispatch",
        json: {
          contract: "gem-comms-room/v2.0",
          pre_state: "S3_SPEAK",
          state: "S0_IDLE",
          audio_backend: "pipewire:standby",
          audio_vpin: 0.0,
          dead_mic_trap_blocked: false,
          preempt_armed: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          band14_channel_impact: "ZERO_EGRESS",
          turn_ledger: "SHA-384 SQLite WAL"
        }
      },
      listen: {
        wave: "listen",
        badgeCls: "vet-overall-badge is-pass",
        badgeText: "S1_LISTEN · 0 B/s CLOUD",
        title: "PipeWire Capture Active · Clean Operator Speech",
        desc: "Local pw-record streams 16 kHz PCM into faster-whisper on 127.0.0.1 while cross-architecture Audio VPIN verifies clean 15 dB speech (0.044) with zero cloud audio upload.",
        trans: "S0_IDLE -> S1_LISTEN",
        vpin: "0.044 (PASS)",
        egress: "0 B/s (127.0.0.1)",
        band14: "100% Free for Dispatch",
        json: {
          contract: "gem-comms-room/v2.0",
          pre_state: "S0_IDLE",
          state: "S1_LISTEN",
          audio_backend: "pipewire:pw-record@16kHz",
          audio_vpin: 0.044,
          dead_mic_trap_blocked: false,
          preempt_armed: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          band14_channel_impact: "ZERO_EGRESS",
          turn_ledger: "SHA-384 SQLite WAL"
        }
      },
      think: {
        wave: "block",
        badgeCls: "vet-overall-badge is-crit",
        badgeText: "S2_THINK · DEAD-MIC BLOCKED",
        title: "Audio VPIN Dead-Mic Shield Caught Phantom Speech",
        desc: "On a muted mic or line hum, Whisper fabricated a phantom token while CTC Wav2Vec2 and Moonshine stayed silent. Audio VPIN spiked to 0.628 (1.0000 trap AUROC) and abstained before logging.",
        trans: "S1_LISTEN -> S2_THINK (ABSTAIN)",
        vpin: "0.628 (BLOCKED)",
        egress: "0 B/s (127.0.0.1)",
        band14: "Zero Phantom Radio Traffic",
        json: {
          contract: "gem-comms-room/v2.0",
          pre_state: "S1_LISTEN",
          state: "S2_THINK",
          audio_backend: "whisper+wav2vec2+moonshine",
          audio_vpin: 0.628,
          dead_mic_trap_blocked: true,
          action: "ABSTAIN_DEFER",
          preempt_armed: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          turn_ledger: "SHA-384 SQLite WAL"
        }
      },
      speak: {
        wave: "speak",
        badgeCls: "vet-overall-badge is-block",
        badgeText: "S3_SPEAK · KOKORO LOCAL",
        title: "Local Kokoro Synthesis & Live PCM RMS Waveform",
        desc: "Verified output renders locally via Kokoro neural voice and PipeWire pw-play while plotting real PCM RMS energy bars. Every spoken turn seals to SQLite WAL with a SHA-384 receipt.",
        trans: "S2_THINK -> S3_SPEAK",
        vpin: "0.048 (VERIFIED)",
        egress: "0 B/s (127.0.0.1)",
        band14: "Zero Voice Stream Uplinking",
        json: {
          contract: "gem-comms-room/v2.0",
          pre_state: "S2_THINK",
          state: "S3_SPEAK",
          audio_backend: "kokoro:8766 -> pipewire:pw-play",
          audio_vpin: 0.048,
          dead_mic_trap_blocked: false,
          preempt_armed: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          turn_ledger: "SHA-384 SQLite WAL"
        }
      },
      preempt: {
        wave: "preempt",
        badgeCls: "vet-overall-badge is-warn",
        badgeText: "O(1) PREEMPT · BARGE-IN",
        title: "Unconditional O(1) Barge-In Terminates Playback",
        desc: "Operator interrupt kills the active pw-play stream immediately and resets the Halbwachs automaton from S3_SPEAK back to S0_IDLE on the next pre(state) tick with zero runaway monologue.",
        trans: "S3_SPEAK --PREEMPT?--> S0_IDLE",
        vpin: "N/A (PREEMPTED)",
        egress: "0 B/s (127.0.0.1)",
        band14: "Instant Operator Override",
        json: {
          contract: "gem-comms-room/v2.0",
          pre_state: "S3_SPEAK",
          state: "S0_IDLE",
          signal: "PREEMPT? / KILL_AUDIO!",
          latency_class: "O(1)_UNCONDITIONAL",
          preempt_count_incremented: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          turn_ledger: "SHA-384 SQLite WAL"
        }
      },
      band14: {
        wave: "band14",
        badgeCls: "vet-overall-badge is-block",
        badgeText: "BAND 14 / DDIL · OFFLINE OK",
        title: "FirstNet Band 14, GETS/WPS, ITDRC & FEMA Field Mode",
        desc: "Runs 12 local models, offline Ed25519 licensing, 0.38 us C99 safety checks, and loopback voice/video comms completely off-grid so AT&T FirstNet Band 14 SIM and GETS/WPS channels stay clear.",
        trans: "LOCAL_ENCLAVE (0 CLOUD)",
        vpin: "0.9588 AUROC SHIELD",
        egress: "0 B/s (AIR-GAPPED)",
        band14: "700 MHz Priority Preserved",
        json: {
          contract: "gem-comms-room/v2.0",
          mode: "BAND14_DDIL_OFFLINE",
          state: "S0_IDLE",
          local_models_packed: 12,
          c99_gate_us: 0.38,
          ed25519_offline_lic: true,
          loopback_only: true,
          cloud_egress_bytes: 0,
          firstnet_band14_uplink_consumed: 0,
          agency_endorsement_claimed: false
        }
      }
    };

    var badgeEl = document.getElementById("comms-sim-badge");
    var titleEl = document.getElementById("comms-human-title");
    var descEl = document.getElementById("comms-human-desc");
    var kvTrans = document.getElementById("comms-kv-trans");
    var kvVpin = document.getElementById("comms-kv-vpin");
    var kvEgress = document.getElementById("comms-kv-egress");
    var kvBand14 = document.getElementById("comms-kv-band14");
    var jsonEl = document.getElementById("comms-json-code");
    var copyBtn = document.getElementById("comms-copy-json");

    function selectState(key) {
      var spec = STATES[key];
      if (!spec) return;
      root.setAttribute("data-wave-mode", spec.wave);
      for (var i = 0; i < tabs.length; i += 1) {
        var on = (tabs[i].getAttribute("data-comms-state") || "") === key;
        tabs[i].classList.toggle("is-active", on);
        tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (badgeEl) {
        badgeEl.className = spec.badgeCls;
        badgeEl.textContent = spec.badgeText;
      }
      if (titleEl) titleEl.textContent = spec.title;
      if (descEl) descEl.textContent = spec.desc;
      if (kvTrans) kvTrans.textContent = spec.trans;
      if (kvVpin) kvVpin.textContent = spec.vpin;
      if (kvEgress) kvEgress.textContent = spec.egress;
      if (kvBand14) kvBand14.textContent = spec.band14;
      if (jsonEl) jsonEl.textContent = JSON.stringify(spec.json, null, 2);
    }

    for (var i = 0; i < tabs.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectState(btn.getAttribute("data-comms-state") || "listen");
        });
      })(tabs[i]);
    }

    if (copyBtn && jsonEl) {
      copyBtn.addEventListener("click", function () {
        var orig = copyBtn.textContent || "Copy AI JSON";
        copyToClipboard(jsonEl.textContent || "", function (ok) {
          flashButtonLabel(copyBtn, ok ? "Copied JSON" : "Copy failed", orig);
        });
      });
    }
  }

  function bootAll() {
    initScrollReveal();
    initPageCategoryTabs();
    initSubpagePills();
    initHomeScrollHeader();
    initHomeHeroStage();
    initMobileNavDrawer();
    initEditorialShortcuts();
    initCopyHandlers();
    initAmbientMediaVideos();
    initShotLightbox();
    initGemWorkbenchPage();
    initVoiceCommsConsole();
    initSecurityVetExplorer();
    initEntriesArchive();
    initCounterexamplesFilter();
    initModelsRegistry();
    initFieldGuideFilter();
    initBenchmarksObservatory();
    initDeepLinkBridge();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
