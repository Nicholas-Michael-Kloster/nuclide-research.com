/* Collected Poems (Books I-XV, 1,017 Poems) Interactive Archive Reader (Strict CSP, Zero innerHTML) */
(function () {
  "use strict";

  var PAGE_SIZE = 24;

  function clearChildren(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  function boot() {
    var data = window.NUCLIDE_COLLECTED_POEMS;
    if (!data || !Array.isArray(data.books)) return;

    var flat = [];
    data.books.forEach(function (b) {
      b.poems.forEach(function (p) {
        flat.push({
          id: p.id,
          seq: p.seq,
          num: p.num,
          bookId: b.id,
          bookRoman: b.roman,
          bookHeading: b.heading,
          bookSubtitle: b.subtitle,
          title: p.title,
          words: p.words,
          lines: p.lines,
          staggered: p.staggered,
          text: p.text,
          searchBlob: (b.heading + " " + p.title + " " + p.text).toLowerCase()
        });
      });
    });

    var activeBook = "all";
    var staggerOnly = false;
    var query = "";
    var visibleLimit = PAGE_SIZE;
    var filtered = flat.slice();
    var activeIndex = 0;

    var booksTbody = document.getElementById("cpBooksTbody");
    var bookTabs = document.getElementById("cpBookTabs");
    var searchInput = document.getElementById("cpSearchInput");
    var indentBtn = document.getElementById("cpIndentToggleBtn");
    var matchStatus = document.getElementById("cpMatchStatus");
    var grid = document.getElementById("cpPoemsGrid");
    var loadMoreBtn = document.getElementById("cpLoadMoreBtn");

    function renderActivePoem() {
      if (!filtered.length) {
        document.getElementById("cpActiveBookBadge").textContent = "0 Matches";
        document.getElementById("cpActiveTitle").textContent = "No matching poem found";
        document.getElementById("cpActiveMeta").textContent = "Reset filters or try another phrase.";
        document.getElementById("cpActivePoemBody").textContent = "";
        return;
      }
      if (activeIndex < 0) activeIndex = 0;
      if (activeIndex >= filtered.length) activeIndex = filtered.length - 1;
      var item = filtered[activeIndex];
      document.getElementById("cpActiveBookBadge").textContent = item.bookHeading + " (#" + item.seq + " of " + flat.length + ")";
      document.getElementById("cpActiveTitle").textContent = item.title;
      document.getElementById("cpActiveMeta").textContent =
        item.words + " words · " + item.lines + " lines · " + (item.staggered ? "Staggered 2D line indentation" : "Left-aligned stanza");
      document.getElementById("cpActivePoemBody").textContent = item.text;
    }

    function renderGrid() {
      clearChildren(grid);
      var slice = filtered.slice(0, visibleLimit);
      slice.forEach(function (item, idx) {
        var card = document.createElement("article");
        card.className = "cp-poem-card";

        var top = document.createElement("div");
        var pill = document.createElement("span");
        pill.className = "cp-pill";
        pill.textContent = "Book " + item.bookRoman + " · #" + item.num + (item.staggered ? " · 2D" : "");
        var h4 = document.createElement("h4");
        h4.className = "cp-card-title";
        h4.textContent = item.title;
        var ex = document.createElement("p");
        ex.className = "cp-card-excerpt";
        var previewLines = item.text.split("\n").slice(0, 4).join("\n");
        ex.textContent = previewLines;
        top.appendChild(pill);
        top.appendChild(h4);
        top.appendChild(ex);

        var foot = document.createElement("div");
        foot.className = "cp-reader-btns";
        var readBtn = document.createElement("button");
        readBtn.type = "button";
        readBtn.className = "cp-btn";
        readBtn.textContent = "Read Full Poem (" + item.words + "w)";
        readBtn.addEventListener("click", function () {
          activeIndex = idx;
          renderActivePoem();
          document.getElementById("cpActivePoemPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        foot.appendChild(readBtn);

        card.appendChild(top);
        card.appendChild(foot);
        grid.appendChild(card);
      });

      matchStatus.textContent =
        "Showing " + Math.min(visibleLimit, filtered.length) + " of " + filtered.length +
        " matching poems (from 1,017 total across Books I-XV).";
      loadMoreBtn.hidden = visibleLimit >= filtered.length;
    }

    function applyFilters() {
      var q = query.trim().toLowerCase();
      filtered = flat.filter(function (it) {
        if (activeBook !== "all" && it.bookId !== activeBook) return false;
        if (staggerOnly && !it.staggered) return false;
        if (q && it.searchBlob.indexOf(q) === -1) return false;
        return true;
      });
      visibleLimit = PAGE_SIZE;
      activeIndex = 0;
      bookTabs.querySelectorAll("[data-book-id]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-book-id") === activeBook ? "true" : "false");
      });
      renderActivePoem();
      renderGrid();
    }

    // Build 15-book table with mobile card labels
    var BOOK_COL_LABELS = [
      "Book",
      "Notebook Title",
      "Poems",
      "Words",
      "Mean Score",
      "Raw Quality",
      "2D Indent",
      "Words/Line"
    ];
    clearChildren(booksTbody);
    data.books.forEach(function (b) {
      var tr = document.createElement("tr");
      tr.className = "cp-book-row";
      var cols = [
        "Book " + b.roman,
        b.subtitle,
        String(b.poem_count),
        b.word_count.toLocaleString(),
        b.mean_score.toFixed(2) + " / 100",
        b.raw_quality.toFixed(2) + " / 100",
        b.staggered_pct.toFixed(1) + "%",
        b.words_per_line.toFixed(2)
      ];
      cols.forEach(function (c, colIdx) {
        var td = document.createElement("td");
        td.setAttribute("data-label", BOOK_COL_LABELS[colIdx] || "");
        td.textContent = c;
        tr.appendChild(td);
      });
      tr.addEventListener("click", function () {
        activeBook = b.id;
        applyFilters();
        document.getElementById("reader-bench").scrollIntoView({ behavior: "smooth", block: "start" });
      });
      booksTbody.appendChild(tr);
    });

    // Build book filter tabs
    clearChildren(bookTabs);
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "cp-tab-btn";
    allBtn.setAttribute("data-book-id", "all");
    allBtn.setAttribute("aria-pressed", "true");
    allBtn.textContent = "All 15 Books (" + flat.length + ")";
    allBtn.addEventListener("click", function () { activeBook = "all"; applyFilters(); });
    bookTabs.appendChild(allBtn);

    data.books.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cp-tab-btn";
      btn.setAttribute("data-book-id", b.id);
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Book " + b.roman + " (" + b.poem_count + ")";
      btn.addEventListener("click", function () { activeBook = b.id; applyFilters(); });
      bookTabs.appendChild(btn);
    });

    searchInput.addEventListener("input", function () {
      query = searchInput.value || "";
      applyFilters();
    });

    indentBtn.addEventListener("click", function () {
      staggerOnly = !staggerOnly;
      indentBtn.setAttribute("aria-pressed", staggerOnly ? "true" : "false");
      applyFilters();
    });

    document.getElementById("cpRandomBtn").addEventListener("click", function () {
      if (!filtered.length) return;
      activeIndex = Math.floor(Math.random() * filtered.length);
      renderActivePoem();
    });

    document.getElementById("cpResetBtn").addEventListener("click", function () {
      activeBook = "all";
      staggerOnly = false;
      query = "";
      searchInput.value = "";
      indentBtn.setAttribute("aria-pressed", "false");
      applyFilters();
    });

    document.getElementById("cpPrevPoemBtn").addEventListener("click", function () {
      if (!filtered.length) return;
      activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      renderActivePoem();
    });

    document.getElementById("cpNextPoemBtn").addEventListener("click", function () {
      if (!filtered.length) return;
      activeIndex = (activeIndex + 1) % filtered.length;
      renderActivePoem();
    });

    document.getElementById("cpCopyPoemBtn").addEventListener("click", function () {
      if (!filtered.length) return;
      var item = filtered[activeIndex];
      var txt = item.bookHeading + " - " + item.title + "\n\n" + item.text;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      matchStatus.textContent = "Copied " + item.bookHeading + " - " + item.title + " to clipboard.";
    });

    document.getElementById("cpScoreInWuBtn").addEventListener("click", function () {
      if (!filtered.length) return;
      var item = filtered[activeIndex];
      try {
        localStorage.setItem("nuclide_selected_poem_v1", JSON.stringify({
          id: item.id,
          book: item.bookHeading,
          title: item.title,
          text: item.text
        }));
      } catch (_) {}
      window.location.href = "../word-uniqueness/index.html";
    });

    loadMoreBtn.addEventListener("click", function () {
      visibleLimit += PAGE_SIZE;
      renderGrid();
    });

    applyFilters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
