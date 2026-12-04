/* ==========================================================================
   nuclide-research.com/research/research-reader.js
   Interactive Full-Text Monograph Reader (94 Papers & Monographs), 21 Theorems & 17 Algorithms
   Table, 19 Slide Decks (178 Slides), and 81 Empirical Evidence Packets.
   100% Vanilla JS | Strict CSP 'self' | Zero External Requests
   ========================================================================== */
(function () {
  "use strict";

  var corpus = window.NUCLIDE_RESEARCH_CORPUS;
  if (!corpus) {
    return;
  }

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  // -------------------------------------------------------------------------
  // 1. 94 Papers & Monographs Split-Pane Reader
  // -------------------------------------------------------------------------
  var paperState = {
    cat: "All",
    query: "",
    activeId: corpus.papers.length ? corpus.papers[0].id : ""
  };

  function getPaperCategories() {
    var seen = Object.create(null);
    var out = ["All"];
    corpus.papers.forEach(function (p) {
      if (p.category && !seen[p.category]) {
        seen[p.category] = true;
        out.push(p.category);
      }
    });
    return out;
  }

  function filteredPapers() {
    var q = paperState.query.trim().toLowerCase();
    return corpus.papers.filter(function (p) {
      if (paperState.cat !== "All" && p.category !== paperState.cat) {
        return false;
      }
      if (!q) return true;
      var secText = (p.sections || []).map(function (s) { return s.heading + " " + s.body; }).join(" ");
      var hay = (p.number + " " + p.title + " " + p.category + " " + p.sister + " " + p.equation + " " + p.abstract + " " + secText).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderPaperReader(paper) {
    var stage = document.getElementById("paperReaderStage");
    if (!stage) return;
    stage.textContent = "";
    if (!paper) {
      stage.appendChild(make("p", "rr-empty", "No publication matched the active filter."));
      return;
    }

    var metaTop = make("div", "rr-reader-meta");
    metaTop.appendChild(make("span", "rr-reader-num", paper.number));
    metaTop.appendChild(make("span", "rr-reader-cat", paper.category));
    metaTop.appendChild(make("span", "rr-reader-date", paper.date + " · Lead: " + paper.sister));
    stage.appendChild(metaTop);

    stage.appendChild(make("h3", "rr-reader-title", paper.title));
    stage.appendChild(make("p", "rr-reader-authors", "Authors: " + paper.authors));

    if (paper.equation) {
      var eqBox = make("div", "rr-eq-box");
      eqBox.appendChild(make("span", "rr-eq-label", "Core Formalism / Scope"));
      eqBox.appendChild(make("code", "rr-eq-code", paper.equation));
      stage.appendChild(eqBox);
    }

    if (paper.download) {
      var dlRow = make("div", "rr-dl-row");
      var dlLink = make("a", "btn btn-ruby btn-sm", "Download Full Artifact");
      dlLink.href = paper.download;
      dlLink.setAttribute("download", "");
      dlRow.appendChild(dlLink);
      stage.appendChild(dlRow);
    }

    var secsWrap = make("div", "rr-sections");
    (paper.sections || []).forEach(function (sec) {
      var blk = make("section", "rr-sec-block");
      blk.appendChild(make("h4", "rr-sec-heading", sec.heading));
      sec.body.split(/\n\n+/).forEach(function (para) {
        var cleanP = para.trim();
        if (cleanP) {
          blk.appendChild(make("p", "rr-sec-para", cleanP));
        }
      });
      secsWrap.appendChild(blk);
    });
    stage.appendChild(secsWrap);
  }

  function renderPapersList() {
    var listEl = document.getElementById("paperIndexList");
    var countEl = document.getElementById("paperCountOut");
    if (!listEl) return;

    var list = filteredPapers();
    if (countEl) {
      countEl.textContent = list.length + " of " + corpus.papers.length + " publications";
    }

    var activePaper = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === paperState.activeId) {
        activePaper = list[i];
        break;
      }
    }
    if (!activePaper && list.length > 0) {
      activePaper = list[0];
      paperState.activeId = activePaper.id;
    }

    listEl.textContent = "";
    var frag = document.createDocumentFragment();
    list.forEach(function (p) {
      var btn = make("button", "rr-list-item" + (p.id === paperState.activeId ? " is-active" : ""));
      btn.type = "button";
      btn.setAttribute("aria-pressed", p.id === paperState.activeId ? "true" : "false");
      var top = make("div", "rr-item-top");
      top.appendChild(make("span", "rr-item-num", p.number));
      top.appendChild(make("span", "rr-item-date", p.date));
      btn.appendChild(top);
      btn.appendChild(make("strong", "rr-item-title", p.title));
      btn.appendChild(make("span", "rr-item-cat", p.category + " · " + p.sister));
      btn.addEventListener("click", function () {
        paperState.activeId = p.id;
        renderPapersList();
      });
      frag.appendChild(btn);
    });
    listEl.appendChild(frag);
    renderPaperReader(activePaper);
  }

  function initPaperLibrary() {
    var catBar = document.getElementById("paperCatTabs");
    var searchIn = document.getElementById("paperSearchInput");
    if (!catBar) return;

    var cats = getPaperCategories();
    catBar.textContent = "";
    cats.forEach(function (c) {
      var b = make("button", "rr-tab-btn" + (c === "All" ? " is-active" : ""), c === "All" ? "All (" + corpus.papers.length + ")" : c);
      b.type = "button";
      b.addEventListener("click", function () {
        paperState.cat = c;
        catBar.querySelectorAll(".rr-tab-btn").forEach(function (el) {
          el.classList.toggle("is-active", el === b);
        });
        renderPapersList();
      });
      catBar.appendChild(b);
    });

    if (searchIn) {
      searchIn.addEventListener("input", function () {
        paperState.query = searchIn.value || "";
        renderPapersList();
      });
    }
    renderPapersList();
  }

  // -------------------------------------------------------------------------
  // 2. 21 Theorems & 17 Algorithms Ledger
  // -------------------------------------------------------------------------
  function initTheoremsLedger() {
    var tbody = document.getElementById("theoremsTableBody");
    var modeBtns = document.querySelectorAll("[data-math-mode]");
    if (!tbody) return;

    function renderRows(mode) {
      tbody.textContent = "";
      var rows = mode === "algorithms" ? corpus.algorithms : (mode === "theorems" ? corpus.theorems : corpus.theorems.concat(corpus.algorithms));
      var frag = document.createDocumentFragment();
      rows.forEach(function (r) {
        var tr = make("tr", "");
        tr.appendChild(make("td", "rr-td-id", r.id));
        var tdMain = make("td", "rr-td-main");
        tdMain.appendChild(make("strong", "", r.title));
        tdMain.appendChild(make("p", "", r.desc));
        tr.appendChild(tdMain);
        var tdEq = make("td", "rr-td-eq");
        tdEq.appendChild(make("code", "", r.eq));
        tr.appendChild(tdEq);
        frag.appendChild(tr);
      });
      tbody.appendChild(frag);
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var m = btn.getAttribute("data-math-mode") || "all";
        modeBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        renderRows(m);
      });
    });
    renderRows("theorems");
  }

  // -------------------------------------------------------------------------
  // 3. 19 Sealed Presentations (178 Slides Reader)
  // -------------------------------------------------------------------------
  function initDecksReader() {
    var deckList = document.getElementById("deckSelectorList");
    var deckStage = document.getElementById("deckSlideStage");
    if (!deckList || !deckStage || !corpus.decks.length) return;

    var activeSlug = corpus.decks[0].slug;

    function renderDeck() {
      deckList.textContent = "";
      var current = corpus.decks[0];
      corpus.decks.forEach(function (d) {
        if (d.slug === activeSlug) current = d;
        var btn = make("button", "rr-list-item" + (d.slug === activeSlug ? " is-active" : ""));
        btn.type = "button";
        var top = make("div", "rr-item-top");
        top.appendChild(make("span", "rr-item-num", "Deck " + d.num));
        top.appendChild(make("span", "rr-item-date", d.slides_count + " slides"));
        btn.appendChild(top);
        btn.appendChild(make("strong", "rr-item-title", d.title));
        btn.appendChild(make("span", "rr-item-cat", d.category + " · " + d.date));
        btn.addEventListener("click", function () {
          activeSlug = d.slug;
          renderDeck();
        });
        deckList.appendChild(btn);
      });

      deckStage.textContent = "";
      var meta = make("div", "rr-reader-meta");
      meta.appendChild(make("span", "rr-reader-num", "Deck " + current.num));
      meta.appendChild(make("span", "rr-reader-cat", current.category));
      meta.appendChild(make("span", "rr-reader-date", current.date + " · " + current.slides_count + " slides · SHA-256 " + current.sha256));
      deckStage.appendChild(meta);
      deckStage.appendChild(make("h3", "rr-reader-title", current.title));
      deckStage.appendChild(make("p", "rr-sec-para", current.summary));

      var slidesGrid = make("div", "rr-slides-grid");
      (current.slides || []).forEach(function (s) {
        var card = make("article", "rr-slide-card");
        card.appendChild(make("span", "rr-item-num", "Slide " + s.num));
        card.appendChild(make("h4", "rr-slide-title", s.title));
        if (s.notes) {
          card.appendChild(make("p", "rr-slide-notes", s.notes));
        }
        if (s.points && s.points.length) {
          var ul = make("ul", "rr-slide-points");
          s.points.forEach(function (pt) {
            ul.appendChild(make("li", "", pt));
          });
          card.appendChild(ul);
        }
        slidesGrid.appendChild(card);
      });
      deckStage.appendChild(slidesGrid);
    }

    renderDeck();
  }

  // -------------------------------------------------------------------------
  // 4. Master Project & 57-Component Encyclopedia
  // -------------------------------------------------------------------------
  function initMasterInventory() {
    var grid = document.getElementById("masterInventoryGrid");
    var tabsBar = document.getElementById("masterDomainTabs");
    var searchIn = document.getElementById("masterSearchInput");
    var countOut = document.getElementById("masterCountOut");
    var items = corpus.master_inventory || [];
    if (!grid || !items.length) return;

    var activeDom = "All";
    var query = "";

    var seen = Object.create(null);
    var doms = ["All"];
    items.forEach(function (it) {
      if (it.domain && !seen[it.domain]) {
        seen[it.domain] = true;
        doms.push(it.domain);
      }
    });

    function render() {
      var q = query.trim().toLowerCase();
      var list = items.filter(function (it) {
        if (activeDom !== "All" && it.domain !== activeDom) return false;
        if (!q) return true;
        return (it.title + " " + it.domain + " " + it.badge + " " + it.summary).toLowerCase().indexOf(q) !== -1;
      });
      if (countOut) {
        countOut.textContent = list.length + " of " + items.length + " projects";
      }
      grid.textContent = "";
      var frag = document.createDocumentFragment();
      list.forEach(function (it) {
        var c = make("article", "rr-ev-card rr-master-card");
        var top = make("div", "rr-item-top");
        top.appendChild(make("span", "rr-ev-dom", it.domain));
        top.appendChild(make("code", "rr-item-date", it.badge));
        c.appendChild(top);
        c.appendChild(make("strong", "rr-master-title", it.title));
        c.appendChild(make("p", "rr-ev-desc", it.summary));
        if (it.href) {
          var a = make("a", "rr-master-link", "Inspect Studio / Spec \u2192");
          a.href = it.href;
          c.appendChild(a);
        }
        frag.appendChild(c);
      });
      grid.appendChild(frag);
    }

    if (tabsBar) {
      tabsBar.textContent = "";
      doms.forEach(function (d) {
        var cnt = d === "All" ? items.length : items.filter(function (x) { return x.domain === d; }).length;
        var b = make("button", "rr-tab-btn" + (d === "All" ? " is-active" : ""), d + " (" + cnt + ")");
        b.type = "button";
        b.addEventListener("click", function () {
          activeDom = d;
          tabsBar.querySelectorAll(".rr-tab-btn").forEach(function (el) {
            el.classList.toggle("is-active", el === b);
          });
          render();
        });
        tabsBar.appendChild(b);
      });
    }

    if (searchIn) {
      searchIn.addEventListener("input", function () {
        query = searchIn.value || "";
        render();
      });
    }
    render();
  }

  // -------------------------------------------------------------------------
  // 5. 81 Empirical Evidence Packets Explorer
  // -------------------------------------------------------------------------
  function initEvidenceGrid() {
    var grid = document.getElementById("evidencePacketsGrid");
    var searchIn = document.getElementById("evidenceSearchInput");
    var countOut = document.getElementById("evidenceCountOut");
    if (!grid) return;

    function render(qText) {
      var q = (qText || "").trim().toLowerCase();
      var list = corpus.evidence.filter(function (e) {
        if (!q) return true;
        return (e.slug + " " + e.domain + " " + e.summary).toLowerCase().indexOf(q) !== -1;
      });
      if (countOut) {
        countOut.textContent = list.length + " of " + corpus.evidence.length + " evidence directories";
      }
      grid.textContent = "";
      var frag = document.createDocumentFragment();
      list.forEach(function (e) {
        var c = make("article", "rr-ev-card");
        var top = make("div", "rr-item-top");
        top.appendChild(make("code", "rr-ev-slug", "evidence/" + e.slug));
        top.appendChild(make("span", "rr-item-date", e.file_count + " files"));
        c.appendChild(top);
        c.appendChild(make("span", "rr-ev-dom", e.domain));
        c.appendChild(make("p", "rr-ev-desc", e.summary));
        frag.appendChild(c);
      });
      grid.appendChild(frag);
    }

    if (searchIn) {
      searchIn.addEventListener("input", function () {
        render(searchIn.value);
      });
    }
    render("");
  }

  function boot() {
    initPaperLibrary();
    initMasterInventory();
    initTheoremsLedger();
    initDecksReader();
    initEvidenceGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
