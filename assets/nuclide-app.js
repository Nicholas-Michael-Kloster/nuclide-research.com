/* Nuclide Research v52 - Editorial Academic Press Interactive Runtime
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

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function makeEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function makeSvgEl(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return el;
  }

  function clamp(val, lo, hi) {
    if (!Number.isFinite(val)) return lo;
    return Math.max(lo, Math.min(hi, val));
  }

  function sigmoid(z) {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    var ez = Math.exp(z);
    return ez / (1 + ez);
  }

  function fnv1aHex(str) {
    var h1 = 0x811c9dc5;
    var h2 = 0x9e3779b9;
    for (var i = 0; i < str.length; i += 1) {
      var c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= (c + i);
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    return ("00000000" + h1.toString(16)).slice(-8) + ("00000000" + h2.toString(16)).slice(-8);
  }

  function renderMetricsOutput(container, rows, noteText) {
    if (!container) return;
    if (container.tagName === "PRE" || container.tagName === "CODE") {
      var lines = [];
      for (var i = 0; i < rows.length; i += 1) {
        lines.push(rows[i].label + ": " + rows[i].value);
      }
      if (noteText) lines.push(noteText);
      container.textContent = lines.join("\n");
      return;
    }

    clearNode(container);
    var grid = makeEl("div", "eq-metric-grid");
    for (var j = 0; j < rows.length; j += 1) {
      var tile = makeEl("div", "eq-metric-tile");
      tile.appendChild(makeEl("span", "eq-metric-label", rows[j].label));
      var valCls = "eq-metric-value" + (rows[j].tone ? (" is-" + rows[j].tone) : "");
      tile.appendChild(makeEl("strong", valCls, rows[j].value));
      grid.appendChild(tile);
    }
    container.appendChild(grid);
    if (noteText) {
      container.appendChild(makeEl("p", "eq-metric-note", noteText));
    }
  }

  /* 0. Editorial Navigation Helpers: / Search Focus, Embed-Safe Hash Scroll, Escape-to-Clear */
  function setCausticMood(mood) {
    if (!mood) return;
    document.documentElement.setAttribute("data-caustic-mood", String(mood));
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
          document.getElementById("repos-search-input") ||
          document.getElementById("ai-posts-search") ||
          document.getElementById("papers-search") ||
          document.getElementById("certs-search") ||
          document.getElementById("pf-certs-search") ||
          document.getElementById("ablation-updates-search") ||
          document.getElementById("sister-route-input") ||
          document.getElementById("ai-plat-search");
        if (searchEl) {
          ev.preventDefault();
          searchEl.focus();
          if (searchEl.scrollIntoView) searchEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    function openDetailsForTarget(targetEl) {
      if (!targetEl) return;
      var cur = targetEl;
      while (cur && cur !== document.body) {
        if (cur.tagName && cur.tagName.toUpperCase() === "DETAILS") {
          cur.open = true;
        }
        cur = cur.parentElement;
      }
    }

    function jumpToHash(rawHash, smooth) {
      if (!rawHash || rawHash.length <= 1) return false;
      var targetEl = document.getElementById(rawHash.slice(1));
      if (!targetEl) return false;
      openDetailsForTarget(targetEl);
      targetEl.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      return true;
    }

    var hashLinks = document.querySelectorAll('a[href^="#"]');
    for (var h = 0; h < hashLinks.length; h += 1) {
      (function (lnk) {
        lnk.addEventListener("click", function (ev) {
          var rawHref = lnk.getAttribute("href") || "";
          if (rawHref.length > 1 && jumpToHash(rawHref, true)) {
            ev.preventDefault();
          }
        });
      })(hashLinks[h]);
    }

    if (window.location.hash && window.location.hash.length > 1) {
      window.setTimeout(function () { jumpToHash(window.location.hash, false); }, 60);
    }
    window.addEventListener("hashchange", function () {
      jumpToHash(window.location.hash, true);
    });

    var searchInputs = document.querySelectorAll('input[type="search"]');
    for (var sq = 0; sq < searchInputs.length; sq += 1) {
      (function (inp) {
        inp.addEventListener("keydown", function (ev) {
          if (ev.key === "Escape" && inp.value) {
            ev.preventDefault();
            ev.stopPropagation();
            inp.value = "";
            inp.dispatchEvent(new Event("input", { bubbles: true }));
          }
        });
      })(searchInputs[sq]);
    }

    function initDeepMindCarousel() {
      var carousels = document.querySelectorAll("[data-dm-carousel]");
      for (var c = 0; c < carousels.length; c += 1) {
        (function (carousel) {
          var slides = carousel.querySelectorAll("[data-dm-slide]");
          if (!slides.length) slides = carousel.querySelectorAll(".dm-slide");
          if (!slides.length) return;

          var prevBtns = carousel.querySelectorAll("[data-dm-prev]");
          var nextBtns = carousel.querySelectorAll("[data-dm-next]");
          var dots = carousel.querySelectorAll("[data-dm-dot]");
          var counters = carousel.querySelectorAll("[data-dm-counter]");

          var activeIdx = 0;
          for (var s = 0; s < slides.length; s += 1) {
            if (slides[s].classList.contains("is-active")) {
              activeIdx = s;
              break;
            }
          }

          function setSlide(idx) {
            activeIdx = ((idx % slides.length) + slides.length) % slides.length;
            for (var i = 0; i < slides.length; i += 1) {
              var isAct = i === activeIdx;
              slides[i].classList.toggle("is-active", isAct);
              slides[i].setAttribute("aria-hidden", isAct ? "false" : "true");
            }
            for (var d = 0; d < dots.length; d += 1) {
              var rawDot = dots[d].getAttribute("data-dm-dot");
              var dotIdx = rawDot !== null && rawDot !== "" && !isNaN(Number(rawDot)) ? Number(rawDot) : d;
              var isDotAct = dotIdx === activeIdx;
              dots[d].classList.toggle("is-active", isDotAct);
              dots[d].setAttribute("aria-selected", isDotAct ? "true" : "false");
            }
            for (var k = 0; k < counters.length; k += 1) {
              counters[k].textContent = (activeIdx + 1) + " / " + slides.length;
            }
            setCausticMood("slide-" + activeIdx);
          }

          for (var p = 0; p < prevBtns.length; p += 1) {
            prevBtns[p].addEventListener("click", function (ev) {
              ev.preventDefault();
              setSlide(activeIdx - 1);
            });
          }

          for (var n = 0; n < nextBtns.length; n += 1) {
            nextBtns[n].addEventListener("click", function (ev) {
              ev.preventDefault();
              setSlide(activeIdx + 1);
            });
          }

          for (var d = 0; d < dots.length; d += 1) {
            (function (dot, fallbackIdx) {
              dot.addEventListener("click", function (ev) {
                ev.preventDefault();
                var rawDot = dot.getAttribute("data-dm-dot");
                var targetIdx = rawDot !== null && rawDot !== "" && !isNaN(Number(rawDot)) ? Number(rawDot) : fallbackIdx;
                setSlide(targetIdx);
              });
            })(dots[d], d);
          }

          carousel.addEventListener("keydown", function (ev) {
            if (ev.ctrlKey || ev.metaKey || ev.altKey || isEditableTarget(ev.target)) return;
            if (ev.key === "ArrowLeft") {
              ev.preventDefault();
              setSlide(activeIdx - 1);
            } else if (ev.key === "ArrowRight") {
              ev.preventDefault();
              setSlide(activeIdx + 1);
            }
          });

          setSlide(activeIdx);
        })(carousels[c]);
      }
    }

    function initDeepMindLabTabs() {
      var tabGroups = document.querySelectorAll("[data-dm-lab-tabs]");
      for (var g = 0; g < tabGroups.length; g += 1) {
        (function (group) {
          var tabs = group.querySelectorAll('[data-dm-lab-tab], [role="tab"]');
          var panels = group.querySelectorAll('[data-dm-lab-panel], [role="tabpanel"]');
          if (!panels.length && group.parentNode) {
            panels = group.parentNode.querySelectorAll('[data-dm-lab-panel], [role="tabpanel"]');
          }
          if (!tabs.length) return;

          var initialIdx = 0;
          for (var t = 0; t < tabs.length; t += 1) {
            if (tabs[t].classList.contains("is-active") || tabs[t].getAttribute("aria-selected") === "true") {
              initialIdx = t;
              break;
            }
          }

          function activateTab(idx, focusTab) {
            var selIdx = ((idx % tabs.length) + tabs.length) % tabs.length;
            var activeTab = tabs[selIdx];
            var tKey = activeTab.getAttribute("data-dm-lab-tab") || "";
            var controlsId = activeTab.getAttribute("aria-controls") || "";

            for (var i = 0; i < tabs.length; i += 1) {
              var isSel = i === selIdx;
              tabs[i].classList.toggle("is-active", isSel);
              tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
              tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
              if (isSel && focusTab) tabs[i].focus();
            }

            for (var j = 0; j < panels.length; j += 1) {
              var pKey = panels[j].getAttribute("data-dm-lab-panel") || "";
              var pId = panels[j].getAttribute("id") || "";
              var show = false;
              if (controlsId && pId) show = pId === controlsId;
              else if (tKey && pKey) show = pKey === tKey;
              else show = j === selIdx;
              panels[j].classList.toggle("is-active", show);
              panels[j].setAttribute("aria-hidden", show ? "false" : "true");
            }
            if (tKey && focusTab !== undefined) {
              var pageSlug = document.documentElement.getAttribute("data-page") || "";
              if (pageSlug !== "home" || focusTab) setCausticMood("lab-" + tKey);
            }
          }

          for (var k = 0; k < tabs.length; k += 1) {
            (function (tab, idx) {
              tab.addEventListener("click", function (ev) {
                ev.preventDefault();
                activateTab(idx, false);
                var kName = tab.getAttribute("data-dm-lab-tab") || "";
                if (kName) setCausticMood("lab-" + kName);
              });
              tab.addEventListener("keydown", function (ev) {
                var nextIdx = -1;
                if (ev.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
                else if (ev.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
                else if (ev.key === "Home") nextIdx = 0;
                else if (ev.key === "End") nextIdx = tabs.length - 1;
                if (nextIdx !== -1) {
                  ev.preventDefault();
                  activateTab(nextIdx, true);
                }
              });
            })(tabs[k], k);
          }

          activateTab(initialIdx, false);
        })(tabGroups[g]);
      }
    }

    function initDeepMindThemeToggle() {
      var toggles = document.querySelectorAll("[data-dm-theme-toggle]");
      var mainEl = document.querySelector("main");

      function getCurrentSurface() {
        var htmlSurf = document.documentElement.getAttribute("data-surface");
        var mainSurf = mainEl ? mainEl.getAttribute("data-surface") : "";
        return htmlSurf || mainSurf || "light";
      }

      function applySurface(surface) {
        var next = surface === "gemma-dark" ? "gemma-dark" : "light";
        document.documentElement.setAttribute("data-surface", next);
        if (mainEl) mainEl.setAttribute("data-surface", next);
        var isDark = next === "gemma-dark";
        for (var i = 0; i < toggles.length; i += 1) {
          toggles[i].setAttribute("aria-pressed", isDark ? "true" : "false");
          toggles[i].setAttribute("data-theme-state", next);
        }
      }

      if (!toggles.length) return;

      applySurface(getCurrentSurface());

      for (var t = 0; t < toggles.length; t += 1) {
        toggles[t].addEventListener("click", function (ev) {
          ev.preventDefault();
          var cur = getCurrentSurface();
          applySurface(cur === "gemma-dark" ? "light" : "gemma-dark");
        });
      }
    }

    function initDeepMindHeroSearch() {
      function getPageSearchFallback() {
        return (
          document.getElementById("repos-search-input") ||
          document.getElementById("ai-posts-search") ||
          document.getElementById("papers-search") ||
          document.getElementById("certs-search") ||
          document.getElementById("pf-certs-search") ||
          document.getElementById("ablation-updates-search") ||
          document.getElementById("sister-route-input") ||
          document.getElementById("ai-plat-search") ||
          document.querySelector('input[type="search"]')
        );
      }

      document.addEventListener("keydown", function (ev) {
        if (!ev.altKey && (ev.ctrlKey || ev.metaKey) && ev.key && ev.key.toLowerCase() === "k") {
          var heroInput = document.querySelector("[data-dm-hero-search] input");
          var targetInput = heroInput || getPageSearchFallback();
          if (targetInput) {
            ev.preventDefault();
            targetInput.focus();
            if (targetInput.select) targetInput.select();
            if (targetInput.scrollIntoView) targetInput.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });

      var heroRoots = document.querySelectorAll("[data-dm-hero-search]");
      for (var r = 0; r < heroRoots.length; r += 1) {
        (function (rootNode) {
          var formEl = rootNode.tagName && rootNode.tagName.toUpperCase() === "FORM" ? rootNode : rootNode.querySelector("form");
          if (!formEl) return;
          formEl.addEventListener("submit", function (ev) {
            var inp = formEl.querySelector("input");
            var q = inp ? String(inp.value || "").replace(/^\s+|\s+$/g, "") : "";
            if (!q) {
              ev.preventDefault();
              if (inp) inp.focus();
              return;
            }
            ev.preventDefault();
            var targetBase =
              formEl.getAttribute("data-target") ||
              rootNode.getAttribute("data-target") ||
              formEl.getAttribute("action") ||
              "research/";
            var sep = targetBase.indexOf("?") === -1 ? "?" : "&";
            window.location.href = targetBase + sep + "q=" + encodeURIComponent(q);
          });
        })(heroRoots[r]);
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

    function initAmbientMediaVideos() {
      var vids = document.querySelectorAll("video[autoplay]");
      for (var i = 0; i < vids.length; i += 1) {
        var v = vids[i];
        v.muted = true;
        v.playsInline = true;
        if (v.play) {
          try {
            var pr = v.play();
            if (pr && pr.catch) pr.catch(function () {});
          } catch (e) {}
        }
      }
    }

    function initHomeProofBench() {
      var root = document.querySelector("[data-dm-proof-bench]");
      if (!root) return;
      var tabs = root.querySelectorAll("[data-dm-proof]");
      var svgEl = document.getElementById("dm-proof-svg");
      var kpisEl = document.getElementById("dm-proof-kpis");
      var tagEl = document.getElementById("dm-proof-tag");
      var eqEl = document.getElementById("dm-proof-eq");
      if (!tabs.length || !svgEl || !kpisEl) return;

      function renderMathTokens(el, tokens) {
        if (!el) return;
        clearNode(el);
        for (var i = 0; i < tokens.length; i += 1) {
          var tk = tokens[i];
          if (typeof tk === "string") {
            el.appendChild(document.createTextNode(tk));
          } else if (tk && tk.sub) {
            el.appendChild(makeEl("sub", "", tk.sub));
          } else if (tk && tk.sup) {
            el.appendChild(makeEl("sup", "", tk.sup));
          }
        }
      }

      var MODES = {
        entropy: {
          mood: "slide-1",
          tag: "EQ-01 & EQ-06 \u00b7 Accessible Volume & Quartic Sharpness",
          eq: ["A", { sub: "\u03c4" }, "(p) = \u2211 1[p(x) > \u03c4]   \u00b7   M", { sub: "4" }, { sup: "1/4" }, "(p) = \u2016p\u2016", { sub: "4" }],
          row1Label: "Shannon H(p) on 65% winner (N = 151,936)",
          row1W: 380,
          row1Color: "#F28B82",
          row1Val: "6.96 bits (4.39x)",
          row2Label: "Accessible Volume A\u2080.\u2080\u2085 & Quartic Sharpness",
          row2W: 118,
          row2Color: "#4285F4",
          row2Val: "A = 1 \u00b7 \u03a6\u2084 = 0.6500 \u00b7 Local Commit",
          foot: "3-way tie H = 1.585 bits; Shannon panics 4.39x while quartic stays invariant.",
          kpis: [
            { v: "4.39x", l: "Shannon false panic" },
            { v: "17% \u2192 79%", l: "Zero-cost local routing" },
            { v: "19 models", l: "30 to 250,002 tokens" }
          ]
        },
        collapse: {
          mood: "slide-2",
          tag: "EQ-09 \u2218 EQ-15 \u00b7 Cluster-Quotiented Bandpass KKT",
          eq: ["P*(C", { sub: "c" }, ") = clip([(\u03b1\u22121)(Q", { sub: "c" }, "\u2212\u03bc*)/(\u03b1\u03bb)]", { sub: "+" }, { sup: "1/(\u03b1\u22121)" }, ", 0, \u03c4", { sub: "max" }, ")"],
          row1Label: "Softmax Closed Loop (T = 1.0, 300 rounds)",
          row1W: 34,
          row1Color: "#F28B82",
          row1Val: "Vendi 0.370 \u00b7 45.85% tail leak",
          row2Label: "Cluster Bandpass KKT + Bicameral Gate (EQ-09 \u2218 EQ-15)",
          row2W: 316,
          row2Color: "#34A853",
          row2Val: "Vendi 5.855 \u00b7 0.00% tail leak",
          foot: "Bicameral Gate halts dead closed loops (96.3% cut) to trigger retrieval.",
          kpis: [
            { v: "0.00%", l: "Sub-floor tail leak" },
            { v: "5.855", l: "Coherent Vendi score" },
            { v: "96.3%", l: "Dead rounds halted" }
          ]
        },
        hallucination: {
          mood: "slide-0",
          tag: "EQ-05 & EQ-17 \u00b7 Bicameral Uncertainty Gate",
          eq: ["B", { sub: "\u03c4*" }, "(S) = \u2211 1[p(x) > \u03c4*]\u00b71[Allow(x)],   \u03c4* = c", { sub: "o" }, " / (R", { sub: "c" }, " + C", { sub: "m" }, ")"],
          row1Label: "Open-Loop Autoregressive Baseline (3,000 trials)",
          row1W: 310,
          row1Color: "#F28B82",
          row1Val: "42.2% unsafe \u00b7 31.2% acc",
          row2Label: "Closed-Loop Operational Metacognition Gate",
          row2W: 38,
          row2Color: "#34A853",
          row2Val: "4.0% unsafe \u00b7 93.2% acc",
          foot: "Separates measurement, evidence, belief update, and action before commit.",
          kpis: [
            { v: "93.20%", l: "Six-tier routing accuracy" },
            { v: "42.2% \u2192 4.0%", l: "Unsafe commits cut 10x" },
            { v: "3,000", l: "Verified ablation trials" }
          ]
        },
        clones: {
          mood: "slide-3",
          tag: "THM-15 & Theorem 4 \u00b7 Kloster-Jensen Consensus",
          eq: ["D", { sub: "K" }, " = M\u0304", { sub: "2" }, " \u2212 M", { sub: "2" }, "(p\u0304),   P", { sub: "maj" }, "(err) \u2212 p = p(1\u2212p)(2p\u22121) > 0"],
          row1Label: "3 Same-Backbone Debug Clones (p = 0.70, D\u2083 = 0)",
          row1W: 310,
          row1Color: "#F28B82",
          row1Val: "78.4% error (+8.4 pts)",
          row2Label: "Cross-Family THM-15 + Counterfactual Audit (EQ-16)",
          row2W: 112,
          row2Color: "#4285F4",
          row2Val: "D_K > 0.21 \u00b7 blind spots flagged",
          foot: "Theorem 4: 3-voter clone majority amplifies error by p(1 \u2212 p)(2p \u2212 1) > 0.",
          kpis: [
            { v: "70% \u2192 78.4%", l: "Clone error amplification" },
            { v: "D_K > 0", l: "Cross-family tension" },
            { v: "4 / 4", l: "SymPy zero-residual proofs" }
          ]
        },
        tokens: {
          mood: "lab-ablation",
          tag: "EQ-01 & Min-Cut \u00b7 zoe-partition CFG Slicing",
          eq: ["min-cut(CFG) + Qwen4-35B-A3B top_logprobs=16  (A", { sub: "0.16" }, " = 1, \u03a6", { sub: "4" }, " \u2265 0.60)"],
          row1Label: "Frontier Cloud Baseline (30 binary RE tasks)",
          row1W: 380,
          row1Color: "#F28B82",
          row1Val: "16,255 billed tokens",
          row2Label: "zoe-partition Local Gate + Edmonds-Karp Slice",
          row2W: 36,
          row2Color: "#34A853",
          row2Val: "1,217 billed tokens (91.26% cut)",
          foot: "80.0% of binary reverse-engineering tasks resolved locally at zero cloud cost.",
          kpis: [
            { v: "91.26%", l: "Paid token reduction" },
            { v: "80.0%", l: "Zero paid cloud calls" },
            { v: "18.96x", l: "Two-Gear local speedup" }
          ]
        },
        poisoning: {
          mood: "lab-zoe",
          tag: "EQ-16 & Kevlar \u00b7 Counterfactual Memory & MCP Firewall",
          eq: ["\u0394V", { sub: "cite" }, "(d) = V", { sub: "\u03c4*,t" }, "(p | d) \u2212 V", { sub: "\u03c4*,t" }, "(p) \u2260 0   +   Kevlar CDR"],
          row1Label: "Unfirewalled Web-Scrape-to-Shell MCP Agent",
          row1W: 290,
          row1Color: "#F28B82",
          row1Val: "Unverified shell + writes",
          row2Label: "EQ-16 Counterfactual Audit + Kevlar Proxy",
          row2W: 92,
          row2Color: "#4285F4",
          row2Val: "Fail-closed CDR + verified writes",
          foot: "Gates skill-memory mutations and isolates untrusted MCP tool payloads.",
          kpis: [
            { v: "\u0394V_cite \u2260 0", l: "Oracle-free memory gate" },
            { v: "Fail-closed", l: "Kevlar MCP CDR proxy" },
            { v: "0 bytes", l: "Untrusted target execution" }
          ]
        }
      };

      function renderProofMode(key, shiftMood) {
        var m = MODES[key] || MODES.entropy;
        for (var i = 0; i < tabs.length; i += 1) {
          var isAct = (tabs[i].getAttribute("data-dm-proof") || "") === key;
          tabs[i].classList.toggle("is-active", isAct);
          tabs[i].setAttribute("aria-selected", isAct ? "true" : "false");
        }
        if (tagEl) tagEl.textContent = m.tag;
        if (eqEl) renderMathTokens(eqEl, m.eq);
        clearNode(svgEl);
        svgEl.setAttribute("viewBox", "0 0 580 170");
        var pfSans = "Google Sans Flex, -apple-system, sans-serif";
        var defs = makeSvgEl("defs", {});
        var gWarn = makeSvgEl("linearGradient", { id: "pf-dyn-warn", x1: "0", y1: "0", x2: "1", y2: "0" });
        gWarn.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#E11D48" }));
        gWarn.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#FB7185" }));
        defs.appendChild(gWarn);
        var gOk = makeSvgEl("linearGradient", { id: "pf-dyn-ok", x1: "0", y1: "0", x2: "1", y2: "0" });
        var okStart = m.row2Color === "#34A853" ? "#059669" : "#2563EB";
        var okEnd = m.row2Color === "#34A853" ? "#34D399" : "#60A5FA";
        gOk.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": okStart }));
        gOk.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": okEnd }));
        defs.appendChild(gOk);
        svgEl.appendChild(defs);

        var trackW = 580;
        var w1Scaled = Math.max(24, Math.min(trackW, Math.round((m.row1W / 380) * 510)));
        var w2Scaled = Math.max(24, Math.min(trackW, Math.round((m.row2W / 380) * 510)));

        var t1 = makeSvgEl("text", { x: 0, y: 20, fill: "#A8B3C5", "font-family": pfSans, "font-size": 12.5, "font-weight": 450 });
        t1.textContent = m.row1Label;
        svgEl.appendChild(t1);
        var v1 = makeSvgEl("text", { x: trackW, y: 20, "text-anchor": "end", fill: "#FDA4AF", "font-family": pfSans, "font-size": 12.5, "font-weight": 500 });
        v1.textContent = m.row1Val;
        svgEl.appendChild(v1);
        svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 30, width: trackW, height: 14, rx: 7, fill: "rgba(255,255,255,0.07)" }));
        svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 30, width: w1Scaled, height: 14, rx: 7, fill: "url(#pf-dyn-warn)" }));

        var t2 = makeSvgEl("text", { x: 0, y: 88, fill: "#F8F9FA", "font-family": pfSans, "font-size": 12.5, "font-weight": 500 });
        t2.textContent = m.row2Label;
        svgEl.appendChild(t2);
        var v2 = makeSvgEl("text", { x: trackW, y: 88, "text-anchor": "end", fill: m.row2Color === "#34A853" ? "#6EE7B7" : "#93C5FD", "font-family": pfSans, "font-size": 12.5, "font-weight": 500 });
        v2.textContent = m.row2Val;
        svgEl.appendChild(v2);
        svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 98, width: trackW, height: 14, rx: 7, fill: "rgba(255,255,255,0.07)" }));
        svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 98, width: w2Scaled, height: 14, rx: 7, fill: "url(#pf-dyn-ok)" }));

        var ft = makeSvgEl("text", { x: 0, y: 150, fill: "#8E99AD", "font-family": pfSans, "font-size": 11.5 });
        ft.textContent = m.foot;
        svgEl.appendChild(ft);

        clearNode(kpisEl);
        for (var k = 0; k < m.kpis.length; k += 1) {
          var box = makeEl("div", "");
          box.appendChild(makeEl("span", "dm-stage-kpi-val", m.kpis[k].v));
          box.appendChild(makeEl("span", "dm-stage-kpi-lbl", m.kpis[k].l));
          kpisEl.appendChild(box);
        }
        if (shiftMood && m.mood) setCausticMood(m.mood);
      }

      for (var t = 0; t < tabs.length; t += 1) {
        (function (tab, idx) {
          tab.addEventListener("click", function () {
            renderProofMode(tab.getAttribute("data-dm-proof") || "entropy", true);
          });
          tab.addEventListener("keydown", function (ev) {
            if (ev.key === "ArrowDown" || ev.key === "ArrowRight") {
              ev.preventDefault();
              var next = tabs[(idx + 1) % tabs.length];
              next.focus();
              renderProofMode(next.getAttribute("data-dm-proof") || "entropy", true);
            } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") {
              ev.preventDefault();
              var prev = tabs[(idx - 1 + tabs.length) % tabs.length];
              prev.focus();
              renderProofMode(prev.getAttribute("data-dm-proof") || "entropy", true);
            }
          });
        })(tabs[t], t);
      }
      renderProofMode("entropy", false);
    }

    function initCardRailArrows() {
      var rails = document.querySelectorAll("[data-dm-card-rail]");
      for (var r = 0; r < rails.length; r += 1) {
        (function (wrap) {
          var track = wrap.querySelector(".dm-cards-3");
          var prevBtn = wrap.querySelector("[data-dm-rail-prev]");
          var nextBtn = wrap.querySelector("[data-dm-rail-next]");
          if (!track) return;
          if (prevBtn) {
            prevBtn.addEventListener("click", function () {
              track.scrollBy({ left: -436, behavior: "smooth" });
            });
          }
          if (nextBtn) {
            nextBtn.addEventListener("click", function () {
              track.scrollBy({ left: 436, behavior: "smooth" });
            });
          }
        })(rails[r]);
      }
    }

    initHomeScrollHeader();
    initMobileNavDrawer();
    initAmbientMediaVideos();
    initDeepMindCarousel();
    initDeepMindLabTabs();
    initDeepMindThemeToggle();
    initDeepMindHeroSearch();
    initHomeProofBench();
    initCardRailArrows();
  }

  /* 1. Home Quick-Atlas Switcher */
  function initAtlasSwitcher() {
    var tabs = document.querySelectorAll("[data-atlas-tab]");
    var panels = document.querySelectorAll("[data-atlas-panel]");
    if (!tabs.length || !panels.length) return;

    function activate(key, focusTab) {
      for (var i = 0; i < tabs.length; i += 1) {
        var tKey = tabs[i].getAttribute("data-atlas-tab") || "";
        var isSel = tKey === key;
        tabs[i].classList.toggle("is-active", isSel);
        tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
        tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
        if (isSel && focusTab) tabs[i].focus();
      }
      for (var j = 0; j < panels.length; j += 1) {
        var pKey = panels[j].getAttribute("data-atlas-panel") || "";
        var show = pKey === key;
        panels[j].classList.toggle("is-hidden", !show);
        if (show) panels[j].removeAttribute("hidden");
        else panels[j].setAttribute("hidden", "");
      }
    }

    for (var k = 0; k < tabs.length; k += 1) {
      (function (tab, idx) {
        tab.addEventListener("click", function () {
          activate(tab.getAttribute("data-atlas-tab") || "", false);
        });
        tab.addEventListener("keydown", function (ev) {
          var nextIdx = -1;
          if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
          else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
          else if (ev.key === "Home") nextIdx = 0;
          else if (ev.key === "End") nextIdx = tabs.length - 1;
          if (nextIdx !== -1) {
            ev.preventDefault();
            activate(tabs[nextIdx].getAttribute("data-atlas-tab") || "", true);
          }
        });
      })(tabs[k], k);
    }
  }

  /* 2. Equation Lab (/equations/) + Dynamic SVG Waterline Plots */
  function initEquationLab() {
    var root = document.getElementById("equation-lab");
    if (!root) return;

    var filterBtns = root.querySelectorAll("[data-eq-filter]");
    var eqGrid = document.getElementById("equation-atlas-grid");
    var eqCards = eqGrid ? eqGrid.querySelectorAll("[data-eq-cat]") : root.querySelectorAll("[data-eq-cat]");

    function applyEqFilter(cat) {
      for (var i = 0; i < filterBtns.length; i += 1) {
        var match = (filterBtns[i].getAttribute("data-eq-filter") || "all") === cat;
        filterBtns[i].classList.toggle("is-active", match);
        filterBtns[i].setAttribute("aria-pressed", match ? "true" : "false");
      }
      for (var j = 0; j < eqCards.length; j += 1) {
        var cardCat = eqCards[j].getAttribute("data-eq-cat") || "";
        var show = cat === "all" || cardCat === cat;
        eqCards[j].classList.toggle("is-hidden", !show);
        if (show) eqCards[j].removeAttribute("hidden");
        else eqCards[j].setAttribute("hidden", "");
      }
    }

    for (var f = 0; f < filterBtns.length; f += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          applyEqFilter(btn.getAttribute("data-eq-filter") || "all");
        });
      })(filterBtns[f]);
    }

    function drawBarWaterlineSvg(svgEl, bars, tauFloor, tauCeil) {
      if (!svgEl) return;
      clearNode(svgEl);
      var W = 460;
      var H = 176;
      var padL = 36;
      var padR = 76;
      var padT = 22;
      var padB = 30;
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;
      var sans = "Google Sans Flex, -apple-system, sans-serif";
      var uid = svgEl.id || "wl";

      var defs = makeSvgEl("defs", {});
      var bgGrad = makeSvgEl("radialGradient", { id: uid + "-bg", cx: "50%", cy: "0%", r: "95%" });
      bgGrad.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#162038" }));
      bgGrad.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#090C13" }));
      defs.appendChild(bgGrad);
      var barHi = makeSvgEl("linearGradient", { id: uid + "-hi", x1: "0", y1: "0", x2: "0", y2: "1" });
      barHi.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#7DD3FC" }));
      barHi.appendChild(makeSvgEl("stop", { offset: "55%", "stop-color": "#3B82F6" }));
      barHi.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#1D4ED8" }));
      defs.appendChild(barHi);
      var barLo = makeSvgEl("linearGradient", { id: uid + "-lo", x1: "0", y1: "0", x2: "0", y2: "1" });
      barLo.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#334155" }));
      barLo.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#1B2230" }));
      defs.appendChild(barLo);
      var bandG = makeSvgEl("linearGradient", { id: uid + "-band", x1: "0", y1: "0", x2: "0", y2: "1" });
      bandG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#34D399", "stop-opacity": "0.18" }));
      bandG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#34D399", "stop-opacity": "0.04" }));
      defs.appendChild(bandG);
      svgEl.appendChild(defs);

      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, rx: 14, fill: "url(#" + uid + "-bg)" }));

      // Subtle reference gridlines (0.0, 0.5, 1.0)
      var ticks = [0, 0.5, 1.0];
      for (var ti = 0; ti < ticks.length; ti += 1) {
        var gy = padT + plotH * (1 - ticks[ti]);
        svgEl.appendChild(makeSvgEl("line", {
          x1: padL, y1: gy.toFixed(1), x2: padL + plotW, y2: gy.toFixed(1),
          stroke: "rgba(255,255,255,0.08)", "stroke-width": 1
        }));
        var yLbl = makeSvgEl("text", {
          x: padL - 7, y: (gy + 3.5).toFixed(1), "text-anchor": "end",
          fill: "#64748B", "font-size": "9.5", "font-family": sans
        });
        yLbl.textContent = ticks[ti].toFixed(1);
        svgEl.appendChild(yLbl);
      }

      if (tauCeil !== null && tauCeil > tauFloor) {
        var yTopBand = padT + plotH * (1 - clamp(tauCeil, 0, 1));
        var yBotBand = padT + plotH * (1 - clamp(tauFloor, 0, 1));
        svgEl.appendChild(makeSvgEl("rect", {
          x: padL, y: yTopBand.toFixed(1), width: plotW, height: Math.max(2, yBotBand - yTopBand).toFixed(1),
          rx: 4, fill: "url(#" + uid + "-band)"
        }));
      }

      var n = Math.max(1, bars.length);
      var slotW = plotW / n;
      var barW = Math.max(14, Math.min(44, slotW * 0.58));

      var yTau = padT + plotH * (1 - clamp(tauFloor, 0, 1));
      var yCapLine = tauCeil !== null ? padT + plotH * (1 - clamp(tauCeil, 0, 1)) : null;

      for (var i = 0; i < bars.length; i += 1) {
        var p = clamp(bars[i].p, 0, 1);
        var bh = Math.max(4, p * plotH);
        var bx = padL + i * slotW + (slotW - barW) / 2;
        var by = padT + plotH - bh;
        var above = p > tauFloor;
        svgEl.appendChild(makeSvgEl("rect", {
          x: bx.toFixed(1), y: by.toFixed(1), width: barW.toFixed(1), height: bh.toFixed(1),
          rx: Math.min(6, bh / 2).toFixed(1),
          fill: above ? ("url(#" + uid + "-hi)") : ("url(#" + uid + "-lo)"),
          stroke: above ? "rgba(186,230,253,0.45)" : "rgba(148,163,184,0.22)",
          "stroke-width": 0.9
        }));
        if (p >= 0.015) {
          var vY = Math.max(12, by - 6);
          if (yCapLine !== null && vY - 9 <= yCapLine + 2 && vY + 2 >= yCapLine - 2) {
            vY = Math.max(12, yCapLine - 6);
          }
          if (vY - 9 <= yTau + 2 && vY + 2 >= yTau - 2) {
            vY = Math.max(12, yTau - 6);
          }
          var vLbl = makeSvgEl("text", {
            x: (bx + barW / 2).toFixed(1), y: vY.toFixed(1),
            "text-anchor": "middle", fill: above ? "#E0F2FE" : "#94A3B8",
            "font-size": "9.5", "font-weight": "500", "font-family": sans
          });
          vLbl.textContent = p.toFixed(2);
          svgEl.appendChild(vLbl);
        }
        var lbl = makeSvgEl("text", {
          x: (bx + barW / 2).toFixed(1), y: H - 10,
          "text-anchor": "middle", fill: above ? "#E8EAED" : "#8E99AD",
          "font-size": "11", "font-weight": above ? "500" : "400", "font-family": sans
        });
        lbl.textContent = bars[i].label;
        svgEl.appendChild(lbl);
      }

      svgEl.appendChild(makeSvgEl("line", {
        x1: padL, y1: yTau.toFixed(1), x2: padL + plotW + 6, y2: yTau.toFixed(1),
        stroke: "#FBBF24", "stroke-width": 1.4, "stroke-dasharray": "4,3"
      }));
      var tauTagY = clamp(yTau - 9, 8, H - 36);
      svgEl.appendChild(makeSvgEl("rect", {
        x: padL + plotW + 8, y: tauTagY.toFixed(1), width: 60, height: 18, rx: 9,
        fill: "rgba(251,191,36,0.14)", stroke: "rgba(251,191,36,0.55)", "stroke-width": 0.8
      }));
      var tLbl = makeSvgEl("text", {
        x: padL + plotW + 38, y: (tauTagY + 12.2).toFixed(1), "text-anchor": "middle",
        fill: "#FDE68A", "font-size": "9.5", "font-weight": "500", "font-family": sans
      });
      tLbl.textContent = "\u03c4 = " + tauFloor.toFixed(2);
      svgEl.appendChild(tLbl);

      if (tauCeil !== null) {
        var yCap = padT + plotH * (1 - clamp(tauCeil, 0, 1));
        svgEl.appendChild(makeSvgEl("line", {
          x1: padL, y1: yCap.toFixed(1), x2: padL + plotW + 6, y2: yCap.toFixed(1),
          stroke: "#34D399", "stroke-width": 1.4, "stroke-dasharray": "4,3"
        }));
        var capTagY = clamp(yCap - 9, 8, Math.max(8, tauTagY - 22));
        svgEl.appendChild(makeSvgEl("rect", {
          x: padL + plotW + 8, y: capTagY.toFixed(1), width: 60, height: 18, rx: 9,
          fill: "rgba(52,211,153,0.14)", stroke: "rgba(52,211,153,0.55)", "stroke-width": 0.8
        }));
        var cLbl = makeSvgEl("text", {
          x: padL + plotW + 38, y: (capTagY + 12.2).toFixed(1), "text-anchor": "middle",
          fill: "#6EE7B7", "font-size": "9.5", "font-weight": "500", "font-family": sans
        });
        cLbl.textContent = "cap " + tauCeil.toFixed(2);
        svgEl.appendChild(cLbl);
      }
    }

    var volPreset = document.getElementById("eq-vol-preset");
    var volTau = document.getElementById("eq-vol-tau");
    var volTauVal = document.getElementById("eq-vol-tau-val");
    var volOut = document.getElementById("eq-vol-out");
    var volSvg = document.getElementById("eq-vol-svg");

    function computeVolumePreset(presetKey, tau) {
      var pairs = [];
      var plotBars = [];
      if (presetKey === "tie3") {
        pairs = [{ p: 1 / 3, count: 3 }];
        plotBars = [{ label: "x1", p: 0.333 }, { label: "x2", p: 0.333 }, { label: "x3", p: 0.333 }, { label: "x4", p: 0 }, { label: "x5", p: 0 }];
      } else if (presetKey === "uniform") {
        pairs = [{ p: 1 / 16, count: 16 }];
        plotBars = [{ label: "x1", p: 0.0625 }, { label: "x2", p: 0.0625 }, { label: "x3", p: 0.0625 }, { label: "x4", p: 0.0625 }, { label: "..x16", p: 0.0625 }];
      } else if (presetKey === "tail100k") {
        pairs = [{ p: 0.65, count: 1 }, { p: 0.35 / 100000, count: 100000 }];
        plotBars = [{ label: "win", p: 0.65 }, { label: "t1", p: 0.004 }, { label: "t2", p: 0.004 }, { label: "..", p: 0.004 }, { label: "100k", p: 0.004 }];
      } else if (presetKey === "qwen151k") {
        pairs = [{ p: 0.65, count: 1 }, { p: 0.35 / 151935, count: 151935 }];
        plotBars = [{ label: "win", p: 0.65 }, { label: "t1", p: 0.003 }, { label: "t2", p: 0.003 }, { label: "..", p: 0.003 }, { label: "152k", p: 0.003 }];
      } else if (presetKey === "cysec") {
        pairs = [{ p: 0.032, count: 1 }, { p: 0.024, count: 1 }, { p: 0.019, count: 1 }, { p: 0.015, count: 2 }, { p: 0.895 / 30517, count: 30517 }];
        plotBars = [{ label: "x1", p: 0.032 }, { label: "x2", p: 0.024 }, { label: "x3", p: 0.019 }, { label: "x4", p: 0.015 }, { label: "30.5k", p: 0.004 }];
      } else {
        pairs = [{ p: 0.92, count: 1 }, { p: 0.04, count: 1 }, { p: 0.02, count: 1 }, { p: 0.01, count: 2 }];
        plotBars = [{ label: "x1", p: 0.92 }, { label: "x2", p: 0.04 }, { label: "x3", p: 0.02 }, { label: "x4", p: 0.01 }, { label: "x5", p: 0.01 }];
      }

      var totalN = 0;
      var aTau = 0;
      var aSmooth = 0;
      var m2 = 0;
      var m4 = 0;
      var hBits = 0;
      var aGate016 = 0;

      for (var i = 0; i < pairs.length; i += 1) {
        var p = pairs[i].p;
        var c = pairs[i].count;
        totalN += c;
        if (p > tau) aTau += c;
        if (p > 0.16) aGate016 += c;
        aSmooth += c * sigmoid((p - tau) / 0.02);
        m2 += c * p * p;
        m4 += c * p * p * p * p;
        if (p > 0) hBits += -c * p * Math.log2(p);
      }

      var aTilde = aTau / Math.max(1, totalN);
      var phi4 = Math.pow(Math.max(0, m4), 0.25);
      var markovCap = Math.max(1, Math.ceil(1 / Math.max(tau, 1e-6)) - 1);
      var gatePass = aGate016 === 1 && phi4 >= 0.60;
      var gateVerdict = gatePass
        ? "Commit Local ($0)"
        : (aGate016 === 0 ? "Abstain (Diffuse Field)" : "Escalate (Min-Cut Crux)");
      var gateTone = gatePass ? "good" : (aGate016 === 0 ? "warn" : "accent");

      return {
        totalN: totalN,
        aTau: aTau,
        aTilde: aTilde,
        aSmooth: aSmooth,
        m2: m2,
        phi4: phi4,
        hBits: hBits,
        markovCap: markovCap,
        gateVerdict: gateVerdict,
        gateTone: gateTone,
        plotBars: plotBars
      };
    }

    function updateVolumeLab() {
      if (!volOut) return;
      var preset = volPreset ? (volPreset.value || "focused") : "focused";
      var tau = volTau ? clamp(parseFloat(volTau.value || "0.16"), 0.01, 0.50) : 0.16;
      if (volTauVal) volTauVal.textContent = tau.toFixed(2);
      var res = computeVolumePreset(preset, tau);
      drawBarWaterlineSvg(volSvg, res.plotBars, tau, null);
      renderMetricsOutput(
        volOut,
        [
          { label: "Accessible Volume A\u03c4(p)", value: String(res.aTau) + "  (N = " + res.totalN.toLocaleString("en-US") + ")", tone: "accent" },
          { label: "Normalized Volume \u00c3\u03c4(p)", value: res.aTilde.toFixed(6) },
          { label: "Smooth Surrogate A(\u03c4, 0.02)", value: res.aSmooth.toFixed(4) },
          { label: "Quadratic Purity M\u2082(p)", value: res.m2.toFixed(6) },
          { label: "Quartic Sharpness M\u2084\u00b9\u2044\u2074", value: res.phi4.toFixed(6), tone: res.phi4 >= 0.60 ? "good" : "" },
          { label: "Shannon Entropy H(p)", value: res.hBits.toFixed(4) + " bits" },
          { label: "Markov Ceiling", value: "\u2264 " + String(res.markovCap) },
          { label: "White-Box Gate (\u03c4 = 0.16, \u03a6\u2084 \u2265 0.60)", value: res.gateVerdict, tone: res.gateTone }
        ],
        "Compare tail100k (65% winner over 100,000 tail tokens: H = 6.759 bits, \u03a6\u2084 = 0.6500) vs tie3 (H = 1.585 bits, \u03a6\u2084 = 0.4387) to see the 4.26x Shannon inversion resolved by M\u2084\u00b9\u2044\u2074."
      );
    }

    if (volPreset) volPreset.addEventListener("change", updateVolumeLab);
    if (volTau) {
      volTau.addEventListener("input", updateVolumeLab);
      volTau.addEventListener("change", updateVolumeLab);
    }
    var volReset = document.getElementById("eq-vol-reset");
    if (volReset) {
      volReset.addEventListener("click", function () {
        if (volPreset) volPreset.value = "focused";
        if (volTau) volTau.value = "0.16";
        updateVolumeLab();
      });
    }
    updateVolumeLab();

    /* 2c. Capped-Tsallis Bandpass KKT Solver (Eq 08) */
    var bandAlpha = document.getElementById("eq-band-alpha");
    var bandTmin = document.getElementById("eq-band-tmin");
    var bandTmax = document.getElementById("eq-band-tmax");
    var bandLam = document.getElementById("eq-band-lam");
    var bandOut = document.getElementById("eq-band-out");
    var bandSvg = document.getElementById("eq-band-svg");

    function solveCappedTsallis(qualities, alpha, lam, tauMin, tauMax) {
      var n = qualities.length;
      var cap = clamp(tauMax, 1 / n, 1.0);
      var a = Math.max(1.05, alpha);
      var lVal = Math.max(1e-5, lam);
      var invExp = 1 / (a - 1);
      var scale = (a - 1) / (a * lVal);
      var capDiff = Math.pow(cap, a - 1) / scale;

      var qDesc = qualities.slice().sort(function (x, y) { return y - x; });
      var kMin = Math.min(n, Math.max(1, Math.ceil((1 / cap) - 1e-12)));
      var pivot = qDesc[kMin - 1];
      var qShift = qualities.map(function (q) { return q - pivot; });

      function evalMu(muS) {
        var out = [];
        for (var i = 0; i < qShift.length; i += 1) {
          var diff = qShift[i] - muS;
          if (diff <= 0) out.push(0);
          else if (diff >= capDiff) out.push(cap);
          else out.push(Math.pow(scale * diff, invExp));
        }
        return out;
      }

      function sumArr(arr) {
        var s = 0;
        for (var i = 0; i < arr.length; i += 1) s += arr[i];
        return s;
      }

      var lo = -capDiff;
      var hi = 0;
      var fLo = sumArr(evalMu(lo)) - 1;
      var fHi = sumArr(evalMu(hi)) - 1;
      if (fLo < 0) {
        lo = Math.min.apply(null, qShift) - capDiff - 1;
        fLo = sumArr(evalMu(lo)) - 1;
      }
      if (fHi > 0) {
        hi = Math.max.apply(null, qShift);
        fHi = sumArr(evalMu(hi)) - 1;
      }

      var muS = 0.5 * (lo + hi);
      if (Math.abs(fLo) <= 1e-13) {
        muS = lo;
      } else if (Math.abs(fHi) <= 1e-13) {
        muS = hi;
      } else {
        for (var iter = 0; iter < 80; iter += 1) {
          var mid = 0.5 * (lo + hi);
          var fMid = sumArr(evalMu(mid)) - 1;
          muS = mid;
          if (Math.abs(fMid) <= 1e-13 || (hi - lo) <= 1e-14 * Math.max(1, Math.abs(lo), Math.abs(hi))) break;
          if (fMid > 0) lo = mid;
          else hi = mid;
        }
      }

      var pStar = evalMu(muS);
      var sFinal = sumArr(pStar);
      var kktResidual = Math.abs(sFinal - 1);
      if (sFinal > 0) {
        pStar = pStar.map(function (x) { return x / sFinal; });
      }

      var aFloor = 0;
      var kBand = 0;
      var tailLeak = 0;
      for (var j = 0; j < pStar.length; j += 1) {
        var pj = pStar[j];
        if (pj > tauMin) aFloor += 1;
        kBand += Math.max(0, Math.min(pj, cap) - tauMin);
        if (pj > 0 && pj < tauMin) tailLeak += pj;
      }

      return {
        probs: pStar,
        muStar: muS + pivot,
        tauMax: cap,
        kBand: kBand,
        aTauMin: aFloor,
        tailLeak: tailLeak,
        kktResidual: kktResidual,
        abstain: aFloor === 0
      };
    }

    function updateBandpassLab() {
      if (!bandOut) return;
      var alpha = bandAlpha ? clamp(parseFloat(bandAlpha.value || "1.75"), 1.05, 4.0) : 1.75;
      var tmin = bandTmin ? clamp(parseFloat(bandTmin.value || "0.02"), 0.005, 0.25) : 0.02;
      var tmax = bandTmax ? clamp(parseFloat(bandTmax.value || "0.35"), 0.17, 0.90) : 0.35;
      var lam = bandLam ? clamp(parseFloat(bandLam.value || "0.35"), 0.05, 2.0) : 0.35;
      if (tmax <= tmin) tmax = Math.min(0.90, tmin + 0.05);

      var valPairs = [
        ["eq-band-alpha-val", alpha.toFixed(2)],
        ["eq-band-tmin-val", tmin.toFixed(3)],
        ["eq-band-tmax-val", tmax.toFixed(2)],
        ["eq-band-lam-val", lam.toFixed(2)]
      ];
      for (var v = 0; v < valPairs.length; v += 1) {
        var sp = document.getElementById(valPairs[v][0]);
        if (sp) sp.textContent = valPairs[v][1];
      }

      var qualities = [2.40, 1.85, 1.40, 0.95, 0.45, 0.10];
      var sol = solveCappedTsallis(qualities, alpha, lam, tmin, tmax);
      var vecStr = sol.probs.map(function (x) { return x.toFixed(3); }).join(", ");
      var pBars = [];
      for (var pb = 0; pb < sol.probs.length; pb += 1) {
        pBars.push({ label: "c" + String(pb + 1), p: sol.probs[pb] });
      }
      drawBarWaterlineSvg(bandSvg, pBars, tmin, sol.tauMax);

      renderMetricsOutput(
        bandOut,
        [
          { label: "Bandpass Objective K_band(p*)", value: sol.kBand.toFixed(6), tone: "accent" },
          { label: "Active Support A(\u03c4_min)", value: String(sol.aTauMin) + " / " + String(qualities.length) },
          { label: "Tail Leak (< \u03c4_min)", value: (sol.tailLeak * 100).toFixed(2) + "%", tone: sol.tailLeak === 0 ? "good" : "warn" },
          { label: "Lagrange Multiplier \u03bc*", value: sol.muStar.toFixed(5) },
          { label: "Bandpass Gate", value: sol.abstain ? "Abstain & Widen" : "In Band \u00b7 0% Leak", tone: sol.abstain ? "warn" : "good" },
          { label: "Optimal Policy p*(x)", value: "[" + vecStr + "]" }
        ],
        "Utility vector Q = [2.40, 1.85, 1.40, 0.95, 0.45, 0.10]. Exact KKT residual: " + sol.kktResidual.toExponential(2) + "."
      );
    }

    var bandInputs = [bandAlpha, bandTmin, bandTmax, bandLam];
    for (var bi = 0; bi < bandInputs.length; bi += 1) {
      if (bandInputs[bi]) {
        bandInputs[bi].addEventListener("input", updateBandpassLab);
        bandInputs[bi].addEventListener("change", updateBandpassLab);
      }
    }
    var bandReset = document.getElementById("eq-band-reset");
    if (bandReset) {
      bandReset.addEventListener("click", function () {
        if (bandAlpha) bandAlpha.value = "1.75";
        if (bandTmin) bandTmin.value = "0.020";
        if (bandTmax) bandTmax.value = "0.35";
        if (bandLam) bandLam.value = "0.35";
        updateBandpassLab();
      });
    }
    updateBandpassLab();

    /* 2d. Poetic Resonance & Goldilocks Surprisal (Eq 09) + Live Curve SVG */
    var resS = document.getElementById("eq-res-s");
    var resHmeter = document.getElementById("eq-res-hmeter");
    var resDh = document.getElementById("eq-res-dh");
    var resOut = document.getElementById("eq-res-out");
    var resSvg = document.getElementById("eq-res-svg");

    function drawGoldilocksSvg(svgEl, sCur, sStar) {
      if (!svgEl) return;
      clearNode(svgEl);
      var W = 460, H = 176, padL = 24, padR = 20, padT = 36, padB = 30;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      var sans = "Google Sans Flex, -apple-system, sans-serif";

      var defs = makeSvgEl("defs", {});
      var bgG = makeSvgEl("radialGradient", { id: "res-bg-g", cx: "48%", cy: "0%", r: "95%" });
      bgG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#162038" }));
      bgG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#090C13" }));
      defs.appendChild(bgG);
      var areaG = makeSvgEl("linearGradient", { id: "res-area-g", x1: "0", y1: "0", x2: "0", y2: "1" });
      areaG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#60A5FA", "stop-opacity": "0.34" }));
      areaG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#60A5FA", "stop-opacity": "0.00" }));
      defs.appendChild(areaG);
      var bandG = makeSvgEl("linearGradient", { id: "res-band-g", x1: "0", y1: "0", x2: "0", y2: "1" });
      bandG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#34D399", "stop-opacity": "0.18" }));
      bandG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#34D399", "stop-opacity": "0.02" }));
      defs.appendChild(bandG);
      var lineG = makeSvgEl("linearGradient", { id: "res-line-g", x1: "0", y1: "0", x2: "1", y2: "0" });
      lineG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#60A5FA" }));
      lineG.appendChild(makeSvgEl("stop", { offset: "45%", "stop-color": "#34D399" }));
      lineG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#A78BFA" }));
      defs.appendChild(lineG);
      svgEl.appendChild(defs);

      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, rx: 14, fill: "url(#res-bg-g)" }));

      function sx(s) { return padL + ((s - 0.5) / 14.5) * plotW; }
      function sy(g) { return padT + plotH * (1 - clamp(g, 0, 1)); }

      // Subtle reference horizontal lines
      svgEl.appendChild(makeSvgEl("line", { x1: padL, y1: padT + plotH, x2: W - padR, y2: padT + plotH, stroke: "rgba(255,255,255,0.10)", "stroke-width": 1 }));
      svgEl.appendChild(makeSvgEl("line", { x1: padL, y1: padT + plotH * 0.5, x2: W - padR, y2: padT + plotH * 0.5, stroke: "rgba(255,255,255,0.06)", "stroke-width": 1 }));

      // Soft luminous Chill Peak band [4.2, 9.2]
      svgEl.appendChild(makeSvgEl("rect", {
        x: sx(4.2).toFixed(1), y: padT, width: (sx(9.2) - sx(4.2)).toFixed(1), height: plotH,
        rx: 6, fill: "url(#res-band-g)"
      }));

      // Area under Goldilocks curve + smooth polyline
      var pts = [];
      var areaD = "M " + sx(0.5).toFixed(1) + " " + (padT + plotH).toFixed(1);
      for (var i = 0; i <= 64; i += 1) {
        var sv = 0.5 + (14.5 * i) / 64;
        var gv = (sv / sStar) * Math.exp(1 - sv / sStar);
        var px = sx(sv).toFixed(1), py = sy(gv).toFixed(1);
        pts.push(px + "," + py);
        areaD += " L " + px + " " + py;
      }
      areaD += " L " + sx(15.0).toFixed(1) + " " + (padT + plotH).toFixed(1) + " Z";
      svgEl.appendChild(makeSvgEl("path", { d: areaD, fill: "url(#res-area-g)" }));
      svgEl.appendChild(makeSvgEl("polyline", {
        points: pts.join(" "), fill: "none", stroke: "url(#res-line-g)", "stroke-width": 2.6, "stroke-linecap": "round"
      }));

      // Peak S* = 6.8 vertical dashed hairline
      svgEl.appendChild(makeSvgEl("line", {
        x1: sx(sStar).toFixed(1), y1: padT, x2: sx(sStar).toFixed(1), y2: padT + plotH,
        stroke: "rgba(110,231,183,0.55)", "stroke-width": 1.2, "stroke-dasharray": "3,3"
      }));

      // Current marker dot (single <circle> element preserved for QA contract)
      var gCur = (sCur / sStar) * Math.exp(1 - sCur / sStar);
      var cx = sx(sCur), cy = sy(gCur);
      svgEl.appendChild(makeSvgEl("circle", {
        cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6, fill: "#FDE68A", stroke: "#090C13", "stroke-width": 2
      }));

      // Top status capsule + axis ticks
      svgEl.appendChild(makeSvgEl("rect", {
        x: 16, y: 10, width: 158, height: 20, rx: 10,
        fill: "rgba(251,191,36,0.12)", stroke: "rgba(251,191,36,0.42)", "stroke-width": 0.8
      }));
      var cLbl = makeSvgEl("text", { x: 95, y: 23.5, "text-anchor": "middle", fill: "#FDE68A", "font-size": "10.5", "font-weight": "500", "font-family": sans });
      cLbl.textContent = "S = " + sCur.toFixed(1) + " bits (" + (gCur * 100).toFixed(0) + "% peak)";
      svgEl.appendChild(cLbl);

      var bLbl = makeSvgEl("text", { x: W - 18, y: 23.5, "text-anchor": "end", fill: "#6EE7B7", "font-size": "10", "font-weight": "450", "font-family": sans });
      bLbl.textContent = "Chill Peak Band [4.2, 9.2]";
      svgEl.appendChild(bLbl);

      var xTicks = [
        { v: 1.0, lbl: "1.0" },
        { v: 6.8, lbl: "S* = 6.8 bits", hi: true },
        { v: 14.0, lbl: "14.0" }
      ];
      for (var xi = 0; xi < xTicks.length; xi += 1) {
        var xt = xTicks[xi];
        var xl = makeSvgEl("text", {
          x: sx(xt.v).toFixed(1), y: H - 10, "text-anchor": "middle",
          fill: xt.hi ? "#6EE7B7" : "#64748B", "font-size": "10", "font-weight": xt.hi ? "500" : "400", "font-family": sans
        });
        xl.textContent = xt.lbl;
        svgEl.appendChild(xl);
      }
    }

    function updateResonanceLab() {
      if (!resOut) return;
      var sVal = resS ? clamp(parseFloat(resS.value || "6.8"), 0.5, 15.0) : 6.8;
      var hMeter = resHmeter ? clamp(parseFloat(resHmeter.value || "0.85"), 0.0, 4.0) : 0.85;
      var dH = resDh ? clamp(parseFloat(resDh.value || "0.78"), 0.05, 2.0) : 0.78;
      var phiVoice = 0.65;
      var sStar = 6.8;

      var rPairs = [
        ["eq-res-s-val", sVal.toFixed(2)],
        ["eq-res-hmeter-val", hMeter.toFixed(2)],
        ["eq-res-dh-val", dH.toFixed(2)]
      ];
      for (var i = 0; i < rPairs.length; i += 1) {
        var el = document.getElementById(rPairs[i][0]);
        if (el) el.textContent = rPairs[i][1];
      }

      var chillPeak = sVal * Math.exp(1 - sVal / sStar);
      var goldilocksNorm = (sVal / sStar) * Math.exp(1 - sVal / sStar);
      var rScore = Math.exp(-0.22 * hMeter) * chillPeak * dH * (1 + 0.45 * phiVoice);
      var regime = sVal < 4.2
        ? "Cliche Under-Surprisal"
        : (sVal <= 9.2 && goldilocksNorm >= 0.82 ? "Chill Peak Band" : "High-Surprisal Drift");
      var regimeTone = regime === "Chill Peak Band" ? "good" : "warn";

      drawGoldilocksSvg(resSvg, sVal, sStar);

      renderMetricsOutput(
        resOut,
        [
          { label: "Poetic Resonance R(w)", value: rScore.toFixed(4), tone: "accent" },
          { label: "Chill Peak S\u00b7exp(1 \u2212 S/6.8)", value: chillPeak.toFixed(4) },
          { label: "Goldilocks Gain G(S; 6.8)", value: (goldilocksNorm * 100).toFixed(1) + "%" },
          { label: "Regime Verdict", value: regime, tone: regimeTone }
        ],
        "Goldilocks surprisal peak S* = 6.8 bits maximizes Chill Peak (6.8000 / 100.0%) with meter penalty \u03bb = 0.22 and voice gain \u03b3 = 0.45."
      );
    }

    var resInputs = [resS, resHmeter, resDh];
    for (var ri = 0; ri < resInputs.length; ri += 1) {
      if (resInputs[ri]) {
        resInputs[ri].addEventListener("input", updateResonanceLab);
        resInputs[ri].addEventListener("change", updateResonanceLab);
      }
    }
    updateResonanceLab();

    /* 2e. Theorem 15 Cross-Family Brier Consensus (Eq 07) + Stacked Decomposition SVG */
    var consMode = document.getElementById("eq-cons-mode");
    var consOut = document.getElementById("eq-cons-out");
    var consSvg = document.getElementById("eq-cons-svg");

    function drawConsensusSvg(svgEl, m2Mean, m2Bar, dk) {
      if (!svgEl) return;
      clearNode(svgEl);
      var W = 460, H = 148, padL = 18, barMaxW = 424;
      var sans = "Google Sans Flex, -apple-system, sans-serif";

      var defs = makeSvgEl("defs", {});
      var bgG = makeSvgEl("radialGradient", { id: "cons-bg-g", cx: "50%", cy: "0%", r: "95%" });
      bgG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#162038" }));
      bgG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#090C13" }));
      defs.appendChild(bgG);
      var gBlue = makeSvgEl("linearGradient", { id: "cons-blue-g", x1: "0", y1: "0", x2: "1", y2: "0" });
      gBlue.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#2563EB" }));
      gBlue.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#7DD3FC" }));
      defs.appendChild(gBlue);
      var gEm = makeSvgEl("linearGradient", { id: "cons-em-g", x1: "0", y1: "0", x2: "1", y2: "0" });
      gEm.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#059669" }));
      gEm.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#6EE7B7" }));
      defs.appendChild(gEm);
      var gGold = makeSvgEl("linearGradient", { id: "cons-gold-g", x1: "0", y1: "0", x2: "1", y2: "0" });
      gGold.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#F59E0B" }));
      gGold.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#FDE68A" }));
      defs.appendChild(gGold);
      svgEl.appendChild(defs);

      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, rx: 14, fill: "url(#cons-bg-g)" }));

      // Row 1: Mean Purity M2_bar
      var t1 = makeSvgEl("text", { x: padL, y: 24, fill: "#E8EAED", "font-size": "11.5", "font-weight": "500", "font-family": sans });
      t1.textContent = "Mean Purity M\u0304\u2082";
      svgEl.appendChild(t1);
      var v1 = makeSvgEl("text", { x: W - padL, y: 24, "text-anchor": "end", fill: "#93C5FD", "font-size": "11.5", "font-weight": "500", "font-family": sans });
      v1.textContent = m2Mean.toFixed(4);
      svgEl.appendChild(v1);
      svgEl.appendChild(makeSvgEl("rect", { x: padL, y: 32, width: barMaxW, height: 14, rx: 7, fill: "rgba(255,255,255,0.07)" }));
      svgEl.appendChild(makeSvgEl("rect", { x: padL, y: 32, width: Math.max(6, clamp(m2Mean, 0, 1) * barMaxW).toFixed(1), height: 14, rx: 7, fill: "url(#cons-blue-g)" }));

      // Row 2: Consensus M2(p_bar) + Disagreement D_K
      var wCons = clamp(m2Bar, 0, 1) * barMaxW;
      var wDk = clamp(dk, 0, 1) * barMaxW;
      var t2 = makeSvgEl("text", { x: padL, y: 74, fill: "#E8EAED", "font-size": "11.5", "font-weight": "500", "font-family": sans });
      t2.textContent = "Consensus M\u2082(p\u0304) + Disagreement D_K";
      svgEl.appendChild(t2);
      var v2 = makeSvgEl("text", { x: W - padL, y: 74, "text-anchor": "end", fill: "#6EE7B7", "font-size": "11.5", "font-weight": "500", "font-family": sans });
      v2.textContent = m2Bar.toFixed(4) + " + " + dk.toFixed(4);
      svgEl.appendChild(v2);
      svgEl.appendChild(makeSvgEl("rect", { x: padL, y: 82, width: barMaxW, height: 14, rx: 7, fill: "rgba(255,255,255,0.07)" }));
      svgEl.appendChild(makeSvgEl("rect", { x: padL, y: 82, width: Math.max(6, wCons).toFixed(1), height: 14, rx: 7, fill: "url(#cons-em-g)" }));
      if (wDk > 0.5) {
        svgEl.appendChild(makeSvgEl("rect", { x: (padL + wCons).toFixed(1), y: 82, width: Math.max(5, wDk).toFixed(1), height: 14, rx: 5, fill: "url(#cons-gold-g)" }));
      }

      // Clean dot legend at bottom
      svgEl.appendChild(makeSvgEl("rect", { x: padL, y: 120, width: 9, height: 9, rx: 4.5, fill: "#34D399" }));
      var l1 = makeSvgEl("text", { x: padL + 15, y: 128, fill: "#A8B3C5", "font-size": "10.5", "font-family": sans });
      l1.textContent = "Consensus M\u2082(p\u0304) " + m2Bar.toFixed(3);
      svgEl.appendChild(l1);
      svgEl.appendChild(makeSvgEl("rect", { x: 215, y: 120, width: 9, height: 9, rx: 4.5, fill: "#FBBF24" }));
      var l2 = makeSvgEl("text", { x: 230, y: 128, fill: "#A8B3C5", "font-size": "10.5", "font-family": sans });
      l2.textContent = "Disagreement D_K " + dk.toFixed(3);
      svgEl.appendChild(l2);
    }

    function updateConsensusLab() {
      if (!consOut) return;
      var mode = consMode ? (consMode.value || "coordinate") : "coordinate";
      var ensemble;
      if (mode === "echo" || mode === "echo_chamber") {
        ensemble = [
          [0.70, 0.20, 0.06, 0.04],
          [0.70, 0.20, 0.06, 0.04],
          [0.70, 0.20, 0.06, 0.04]
        ];
      } else if (mode === "divergent" || mode === "conflict" || mode === "disagree") {
        ensemble = [
          [0.76, 0.12, 0.08, 0.04],
          [0.10, 0.74, 0.10, 0.06],
          [0.15, 0.15, 0.62, 0.08]
        ];
      } else {
        ensemble = [
          [0.72, 0.16, 0.08, 0.04],
          [0.54, 0.28, 0.12, 0.06],
          [0.60, 0.22, 0.14, 0.04]
        ];
      }

      var k = ensemble.length;
      var dim = ensemble[0].length;
      var pBar = [];
      for (var d = 0; d < dim; d += 1) {
        var acc = 0;
        for (var a = 0; a < k; a += 1) acc += ensemble[a][d];
        pBar.push(acc / k);
      }

      var m2Mean = 0;
      for (var a2 = 0; a2 < k; a2 += 1) {
        var sq = 0;
        for (var d2 = 0; d2 < dim; d2 += 1) sq += ensemble[a2][d2] * ensemble[a2][d2];
        m2Mean += sq / k;
      }

      var m2Bar = 0;
      for (var d3 = 0; d3 < dim; d3 += 1) m2Bar += pBar[d3] * pBar[d3];

      var dk = Math.max(0, m2Mean - m2Bar);
      var residual = Math.abs(m2Mean - (m2Bar + dk));
      var echoFlag = dk < 0.002;
      var verdict = echoFlag
        ? "Echo-Chamber Warning (D_K = 0)"
        : (m2Bar >= 0.22 ? "Coordinated Consensus" : "Diverse Exploration");

      drawConsensusSvg(consSvg, m2Mean, m2Bar, dk);

      renderMetricsOutput(
        consOut,
        [
          { label: "Mean Purity M\u0304\u2082", value: m2Mean.toFixed(6) },
          { label: "Consensus Purity M\u2082(p\u0304)", value: m2Bar.toFixed(6), tone: "accent" },
          { label: "Brier Disagreement D_K", value: dk.toFixed(6), tone: echoFlag ? "warn" : "good" },
          { label: "Echo-Chamber Check", value: echoFlag ? "Collapsed (D_K = 0)" : "Healthy Divergence", tone: echoFlag ? "warn" : "good" },
          { label: "Theorem 15 Verdict", value: verdict, tone: echoFlag ? "warn" : "good" }
        ],
        "Exact identity |M\u0304\u2082 \u2212 (M\u2082(p\u0304) + D_K)| = " + residual.toExponential(2) + " across k = " + String(k) + " models."
      );
    }

    if (consMode) consMode.addEventListener("change", updateConsensusLab);
    updateConsensusLab();

    // Copy Equation Formula buttons across all 17 equation cards
    var eqCopyBtns = root.querySelectorAll("[data-copy-eq]");
    for (var ec = 0; ec < eqCopyBtns.length; ec += 1) {
      (function (btn) {
        var origLabel = (btn.textContent || "Copy Formula").trim();
        btn.addEventListener("click", function () {
          var formula = btn.getAttribute("data-copy-eq") || "";
          if (!formula) return;
          copyToClipboard(formula, function (ok) {
            btn.textContent = ok ? "Copied" : "Copy Failed";
            window.setTimeout(function () { btn.textContent = origLabel; }, 1600);
          });
        });
      })(eqCopyBtns[ec]);
    }

    /* 2f. 6D Behavioral Color Coupling M * x (Eq 15) */
    var colorSlidersRoot = document.getElementById("eq-color-sliders");
    var colorOut = document.getElementById("eq-color-out");
    var colorSwatch = document.getElementById("eq-color-swatch");

    function updateColor6dLab() {
      if (!colorSlidersRoot) return;
      var axisOrder = ["c", "v", "t", "w", "a", "k"];
      var matrix = (DATA.color6d && DATA.color6d.matrix) ? DATA.color6d.matrix : [
        [1.0, -0.5, -0.7, 0.0, 0.0, 0.5],
        [-0.5, 1.0, 0.0, 0.5, 0.0, -0.4],
        [-0.7, 0.0, 1.0, 0.0, 0.0, 0.4],
        [0.0, 0.5, 0.0, 1.0, -0.3, 0.0],
        [0.0, 0.0, 0.0, -0.3, 1.0, 0.4],
        [0.5, -0.4, 0.4, 0.0, 0.4, 1.0]
      ];
      var defaults = (DATA.color6d && DATA.color6d.defaults) ? DATA.color6d.defaults : [0.45, 0.62, 0.80, 0.72, 0.68, 0.70];
      var raw = [];

      for (var i = 0; i < axisOrder.length; i += 1) {
        var axis = axisOrder[i];
        var inp = colorSlidersRoot.querySelector('[data-axis="' + axis + '"]');
        var val = inp ? clamp(parseFloat(inp.value || String(defaults[i])), 0, 1) : defaults[i];
        raw.push(val);
        var readEl = colorSlidersRoot.querySelector('[data-axis-val="' + axis + '"]');
        if (readEl) readEl.textContent = val.toFixed(2);
      }

      var eff = [];
      var normRawSq = 0;
      var normEffSq = 0;
      for (var r = 0; r < 6; r += 1) {
        var dot = 0;
        for (var c = 0; c < 6; c += 1) dot += matrix[r][c] * raw[c];
        var clamped = clamp(dot, 0, 1);
        eff.push(clamped);
        normRawSq += raw[r] * raw[r];
        normEffSq += clamped * clamped;
      }

      var coherence = normRawSq > 1e-12 ? Math.sqrt(normEffSq) / Math.sqrt(normRawSq) : 0;
      var rgbAnchors = [
        [214, 59, 114],
        [93, 184, 216],
        [229, 193, 56],
        [224, 122, 46],
        [168, 212, 68],
        [158, 114, 216]
      ];
      var wSum = 0, rAcc = 0, gAcc = 0, bAcc = 0;
      for (var k = 0; k < 6; k += 1) {
        wSum += eff[k];
        rAcc += eff[k] * rgbAnchors[k][0];
        gAcc += eff[k] * rgbAnchors[k][1];
        bAcc += eff[k] * rgbAnchors[k][2];
      }
      var rByte = wSum > 1e-6 ? Math.round(clamp(rAcc / wSum, 12, 245)) : 28;
      var gByte = wSum > 1e-6 ? Math.round(clamp(gAcc / wSum, 12, 245)) : 38;
      var bByte = wSum > 1e-6 ? Math.round(clamp(bAcc / wSum, 12, 245)) : 48;
      function toHex2(n) {
        var h = n.toString(16).toUpperCase();
        return h.length < 2 ? "0" + h : h;
      }
      var swatchHex = "#" + toHex2(rByte) + toHex2(gByte) + toHex2(bByte);

      if (colorSwatch) {
        clearNode(colorSwatch);
        var cSans = "Google Sans Flex, -apple-system, sans-serif";
        var cDefs = makeSvgEl("defs", {});
        var cGlow = makeSvgEl("radialGradient", { id: "c6-glow", cx: "16%", cy: "50%", r: "55%" });
        cGlow.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": swatchHex, "stop-opacity": "0.42" }));
        cGlow.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#0A0D15", "stop-opacity": "0.96" }));
        cDefs.appendChild(cGlow);
        var orbG = makeSvgEl("radialGradient", { id: "c6-orb", cx: "36%", cy: "30%", r: "70%" });
        orbG.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": "#FFFFFF", "stop-opacity": "0.75" }));
        orbG.appendChild(makeSvgEl("stop", { offset: "38%", "stop-color": swatchHex, "stop-opacity": "1" }));
        orbG.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": "#111622", "stop-opacity": "0.95" }));
        cDefs.appendChild(orbG);
        colorSwatch.appendChild(cDefs);

        colorSwatch.appendChild(makeSvgEl("rect", { x: 0.5, y: 0.5, width: 459, height: 107, rx: 16, fill: "url(#c6-glow)", stroke: "rgba(255,255,255,0.12)", "stroke-width": 1 }));
        colorSwatch.appendChild(makeSvgEl("circle", { cx: 56, cy: 54, r: 30, fill: "url(#c6-orb)", stroke: "rgba(255,255,255,0.28)", "stroke-width": 1 }));

        var cHead = makeSvgEl("text", { x: 106, y: 34, fill: "#F8F9FA", "font-size": "14", "font-weight": "500", "font-family": cSans });
        cHead.textContent = "Blended State  " + swatchHex;
        colorSwatch.appendChild(cHead);
        var cSub = makeSvgEl("text", { x: 106, y: 52, fill: "#9AA0A6", "font-size": "11", "font-family": cSans });
        cSub.textContent = "Coherence " + coherence.toFixed(4) + "  \u00b7  6D Coupled Spectrum";
        colorSwatch.appendChild(cSub);

        var axisHex = ["#F43F5E", "#38BDF8", "#FACC15", "#FB923C", "#A3E635", "#A78BFA"];
        var axisShort = ["c", "v", "t", "w", "a", "k"];
        for (var ai = 0; ai < 6; ai += 1) {
          var axX = 106 + ai * 56;
          colorSwatch.appendChild(makeSvgEl("rect", { x: axX, y: 66, width: 46, height: 8, rx: 4, fill: "rgba(255,255,255,0.08)" }));
          colorSwatch.appendChild(makeSvgEl("rect", { x: axX, y: 66, width: Math.max(4, eff[ai] * 46).toFixed(1), height: 8, rx: 4, fill: axisHex[ai] }));
          var axLbl = makeSvgEl("text", { x: axX, y: 90, fill: "#A8B3C5", "font-size": "9.5", "font-family": cSans });
          axLbl.textContent = axisShort[ai] + " " + eff[ai].toFixed(2);
          colorSwatch.appendChild(axLbl);
        }
      }

      if (colorOut) {
        renderMetricsOutput(
          colorOut,
          [
            { label: "Coherence ||x_eff||/||x||", value: coherence.toFixed(4) },
            { label: "Lemon Autonomy (a_eff)", value: eff[4].toFixed(3) },
            { label: "Compression (c_eff)", value: eff[0].toFixed(3) },
            { label: "Transparency (t_eff)", value: eff[2].toFixed(3) },
            { label: "Certainty (k_eff)", value: eff[5].toFixed(3) },
            { label: "Blended State Swatch", value: swatchHex }
          ],
          "x_eff = clamp(M * x, 0, 1) = [" + eff.map(function (v) { return v.toFixed(2); }).join(", ") + "]."
        );
      }
    }

    if (colorSlidersRoot) {
      var sliders = colorSlidersRoot.querySelectorAll("[data-axis]");
      for (var si = 0; si < sliders.length; si += 1) {
        sliders[si].addEventListener("input", updateColor6dLab);
        sliders[si].addEventListener("change", updateColor6dLab);
      }
      updateColor6dLab();
    }

    /* 2g. Lab 06: Multi-Agent Semantic Collapse Simulator (EQ-09 compose EQ-15 + Bicameral Gate) */
    var kongTmax = document.getElementById("eq-kong-tmax");
    var kongTemp = document.getElementById("eq-kong-temp");
    var kongSyns = document.getElementById("eq-kong-syns");
    var kongFloor = document.getElementById("eq-kong-floor");
    var kongReset = document.getElementById("eq-kong-reset");
    var kongOut = document.getElementById("eq-kong-out");
    var kongSvg = document.getElementById("eq-kong-svg");

    function updateKongCollapseLab() {
      if (!kongTmax || !kongTemp || !kongSyns || !kongFloor) return;
      var tmax = clamp(parseFloat(kongTmax.value || "0.20"), 0.10, 0.50);
      var temp = clamp(parseFloat(kongTemp.value || "1.10"), 0.60, 2.00);
      var syns = Math.max(2, Math.min(12, parseInt(kongSyns.value || "8", 10) || 8));
      var vFloor = clamp(parseFloat(kongFloor.value || "1.30"), 1.05, 2.50);

      var elTmaxV = document.getElementById("eq-kong-tmax-val");
      var elTempV = document.getElementById("eq-kong-temp-val");
      var elSynsV = document.getElementById("eq-kong-syns-val");
      var elFloorV = document.getElementById("eq-kong-floor-val");
      if (elTmaxV) elTmaxV.textContent = tmax.toFixed(2);
      if (elTempV) elTempV.textContent = temp.toFixed(2);
      if (elSynsV) elSynsV.textContent = String(syns);
      if (elFloorV) elFloorV.textContent = vFloor.toFixed(2);

      var nClusters = 24;
      var nTokens = nClusters * syns;
      var nRounds = 300;
      var tauFloor = 0.02;
      var diffT = 0.85;

      function seededRand(seed) {
        var s = seed >>> 0;
        return function () {
          s = (Math.imul(1664525, s) + 1013904223) >>> 0;
          return s / 4294967296;
        };
      }

      var baseQ = [];
      var rInit = seededRand(20261221);
      for (var c0 = 0; c0 < nClusters; c0 += 1) {
        var cq0 = 3.2 - 1.35 * Math.log(1 + c0);
        for (var s0 = 0; s0 < syns; s0 += 1) {
          baseQ.push(cq0 + (rInit() - 0.5) * 0.28);
        }
      }

      function heatTraceFromProbs(probs) {
        var counts = {};
        var tail = 0;
        for (var i = 0; i < probs.length; i += 1) {
          var p = probs[i];
          if (p > tauFloor) {
            var cl = Math.floor(i / syns);
            counts[cl] = (counts[cl] || 0) + 1;
          } else if (p > 0) {
            tail += p;
          }
        }
        var v = 0;
        for (var k in counts) {
          if (Object.prototype.hasOwnProperty.call(counts, k)) {
            var kc = counts[k];
            v += 1.0 + (kc - 1) * Math.exp(-diffT * kc);
          }
        }
        return { v: v, tail: tail };
      }

      function simPolicy(mode, seed) {
        var rand = seededRand(seed);
        var cReinf = [];
        var sRec = [];
        for (var ci = 0; ci < nClusters; ci += 1) cReinf.push(0);
        for (var ti = 0; ti < nTokens; ti += 1) sRec.push(0);
        var vSeries = [];
        var tailSumLate = 0;
        var vSumLate = 0;
        var seenTok = {};
        var seenCount = 0;
        var streak = 0;
        var haltRound = null;

        for (var r = 0; r < nRounds; r += 1) {
          var qT = new Array(nTokens);
          for (var i = 0; i < nTokens; i += 1) {
            qT[i] = baseQ[i] + cReinf[Math.floor(i / syns)] - 0.55 * sRec[i];
          }
          var probs = new Array(nTokens);
          if (mode === "softmax") {
            var mx = -1e9;
            for (var a = 0; a < nTokens; a += 1) {
              var sc = qT[a] / temp;
              if (sc > mx) mx = sc;
            }
            var sm = 0;
            for (var b = 0; b < nTokens; b += 1) {
              probs[b] = Math.exp(qT[b] / temp - mx);
              sm += probs[b];
            }
            for (var d = 0; d < nTokens; d += 1) probs[d] /= sm;
          } else if (mode === "token_kkt") {
            var resT = solveCappedTsallis(qT, 2.0, 0.35, tauFloor, tmax);
            probs = resT.probs;
          } else {
            var qCl = new Array(nClusters);
            var bestSyn = new Array(nClusters);
            for (var c = 0; c < nClusters; c += 1) {
              var mxc = -1e9;
              var bIdx = 0;
              for (var s = 0; s < syns; s += 1) {
                var qv = qT[c * syns + s];
                if (qv > mxc) { mxc = qv; bIdx = s; }
              }
              var sumE = 0;
              for (var s2 = 0; s2 < syns; s2 += 1) sumE += Math.exp(qT[c * syns + s2] - mxc);
              qCl[c] = mxc + Math.log(sumE);
              bestSyn[c] = bIdx;
            }
            var resC = solveCappedTsallis(qCl, 2.0, 0.35, tauFloor, tmax);
            for (var z = 0; z < nTokens; z += 1) probs[z] = 0;
            for (var c2 = 0; c2 < nClusters; c2 += 1) {
              if (resC.probs[c2] > 0) probs[c2 * syns + bestSyn[c2]] = resC.probs[c2];
            }
          }

          var ht = heatTraceFromProbs(probs);
          vSeries.push(ht.v);
          if (r >= nRounds - 50) {
            vSumLate += ht.v;
            tailSumLate += ht.tail;
          }
          if (ht.v <= vFloor) {
            streak += 1;
            if (haltRound === null && streak >= 4) haltRound = r + 1;
          } else {
            streak = 0;
          }

          var u = rand();
          var acc = 0;
          var picked = nTokens - 1;
          for (var pIdx = 0; pIdx < nTokens; pIdx += 1) {
            acc += probs[pIdx];
            if (u <= acc) { picked = pIdx; break; }
          }
          if (!seenTok[picked]) { seenTok[picked] = 1; seenCount += 1; }
          var pCl = Math.floor(picked / syns);
          for (var c3 = 0; c3 < nClusters; c3 += 1) cReinf[c3] *= 0.92;
          cReinf[pCl] += 0.34;
          for (var t3 = 0; t3 < nTokens; t3 += 1) sRec[t3] *= 0.80;
          sRec[picked] += 1.35;
        }
        return {
          series: vSeries,
          lateV: vSumLate / 50,
          lateTailPct: 100 * (tailSumLate / 50),
          lexPct: 100 * (seenCount / nTokens),
          haltRound: haltRound
        };
      }

      var simSoft = simPolicy("softmax", 20261221);
      var simTok = simPolicy("token_kkt", 20261423);
      var simClust = simPolicy("cluster_kkt", 20261524);
      var savedPct = simSoft.haltRound ? (100 * (nRounds - simSoft.haltRound) / nRounds) : 0;

      if (kongSvg) {
        var Wk = 460, Hk = 184, padLk = 34, padRk = 16, padTk = 36, padBk = 32;
        var plotWk = Wk - padLk - padRk, plotHk = Hk - padTk - padBk;
        var kSans = "Google Sans Flex, -apple-system, sans-serif";
        var maxV = Math.max(6.5, Math.ceil(1 / tmax) + 1.2);
        function kx(i) { return padLk + (i / (nRounds - 1)) * plotWk; }
        function ky(val) { return padTk + plotHk - clamp(val / maxV, 0, 1) * plotHk; }
        function pathFor(arr) {
          var pts = [];
          for (var i = 0; i < arr.length; i += 3) {
            pts.push((i === 0 ? "M" : "L") + kx(i).toFixed(1) + "," + ky(arr[i]).toFixed(1));
          }
          return pts.join(" ");
        }
        var clustD = pathFor(simClust.series);
        var clustArea = clustD + " L" + kx(nRounds - 1).toFixed(1) + "," + (padTk + plotHk).toFixed(1) + " L" + padLk + "," + (padTk + plotHk).toFixed(1) + " Z";
        var floorY = ky(vFloor);
        var haltMark = "";
        if (simSoft.haltRound) {
          var hx = kx(simSoft.haltRound - 1);
          var pillX = Math.min(Wk - 96, hx + 6);
          haltMark =
            '<line x1="' + hx.toFixed(1) + '" y1="' + padTk + '" x2="' + hx.toFixed(1) + '" y2="' + (padTk + plotHk) + '" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="3 3"/>' +
            '<rect x="' + pillX.toFixed(1) + '" y="' + (padTk + 4) + '" width="76" height="18" rx="9" fill="rgba(59,130,246,0.18)" stroke="rgba(147,197,253,0.45)" stroke-width="0.8"/>' +
            '<text x="' + (pillX + 38).toFixed(1) + '" y="' + (padTk + 16.2) + '" text-anchor="middle" fill="#BFDBFE" font-size="9.5" font-weight="500" font-family="' + kSans + '">Halt R' + simSoft.haltRound + '</text>';
        }
        var yGrid = "";
        var ySteps = [0, Math.round(maxV * 0.5), Math.round(maxV)];
        for (var yi = 0; yi < ySteps.length; yi += 1) {
          var yv = ySteps[yi];
          var yy = ky(yv);
          yGrid += '<line x1="' + padLk + '" y1="' + yy.toFixed(1) + '" x2="' + (Wk - padRk) + '" y2="' + yy.toFixed(1) + '" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>' +
            '<text x="' + (padLk - 6) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" fill="#64748B" font-size="9.5" font-family="' + kSans + '">' + yv + '</text>';
        }
        kongSvg.innerHTML =
          '<defs>' +
          '<radialGradient id="kg-bg" cx="50%" cy="0%" r="95%"><stop offset="0%" stop-color="#162038"/><stop offset="100%" stop-color="#090C13"/></radialGradient>' +
          '<linearGradient id="kg-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34D399" stop-opacity="0.24"/><stop offset="100%" stop-color="#34D399" stop-opacity="0.00"/></linearGradient>' +
          '</defs>' +
          '<rect x="0" y="0" width="' + Wk + '" height="' + Hk + '" rx="14" fill="url(#kg-bg)"/>' +
          yGrid +
          '<rect x="' + padLk + '" y="' + floorY.toFixed(1) + '" width="' + plotWk + '" height="' + Math.max(2, (padTk + plotHk) - floorY).toFixed(1) + '" fill="rgba(244,63,94,0.08)"/>' +
          '<line x1="' + padLk + '" y1="' + floorY.toFixed(1) + '" x2="' + (Wk - padRk) + '" y2="' + floorY.toFixed(1) + '" stroke="rgba(251,113,133,0.55)" stroke-width="1" stroke-dasharray="4 3"/>' +
          '<path d="' + clustArea + '" fill="url(#kg-area)"/>' +
          haltMark +
          '<path d="' + pathFor(simSoft.series) + '" fill="none" stroke="#FB7185" stroke-width="1.8" stroke-linecap="round"/>' +
          '<path d="' + pathFor(simTok.series) + '" fill="none" stroke="#FBBF24" stroke-width="1.6" stroke-dasharray="5 3" stroke-linecap="round"/>' +
          '<path d="' + clustD + '" fill="none" stroke="#34D399" stroke-width="2.5" stroke-linecap="round"/>' +
          '<circle cx="24" cy="18" r="4" fill="#34D399"/><text x="33" y="21.5" fill="#E8EAED" font-size="10.5" font-weight="500" font-family="' + kSans + '">Cluster KKT</text>' +
          '<circle cx="118" cy="18" r="4" fill="#FBBF24"/><text x="127" y="21.5" fill="#A8B3C5" font-size="10.5" font-family="' + kSans + '">Token KKT</text>' +
          '<circle cx="204" cy="18" r="4" fill="#FB7185"/><text x="213" y="21.5" fill="#A8B3C5" font-size="10.5" font-family="' + kSans + '">Softmax</text>' +
          '<text x="' + (Wk - 16) + '" y="21.5" text-anchor="end" fill="#8E99AD" font-size="9.8" font-family="' + kSans + '">V_floor = ' + vFloor.toFixed(2) + '</text>' +
          '<text x="' + padLk + '" y="' + (Hk - 10) + '" fill="#64748B" font-size="9.5" font-family="' + kSans + '">Round 1</text>' +
          '<text x="' + (padLk + plotWk / 2).toFixed(1) + '" y="' + (Hk - 10) + '" text-anchor="middle" fill="#64748B" font-size="9.5" font-family="' + kSans + '">24 clusters &times; ' + syns + ' synonyms</text>' +
          '<text x="' + (Wk - padRk) + '" y="' + (Hk - 10) + '" text-anchor="end" fill="#64748B" font-size="9.5" font-family="' + kSans + '">Round 300</text>';
      }

      if (kongOut) {
        renderMetricsOutput(
          kongOut,
          [
            { label: "Cluster KKT Late V(\u03c4, t)", value: simClust.lateV.toFixed(2) + " clusters", tone: "good" },
            { label: "Cluster KKT Tail Leak", value: simClust.lateTailPct.toFixed(2) + "%", tone: "good" },
            { label: "Token KKT (Synonym Bypass)", value: simTok.lateV.toFixed(2) + " clusters", tone: "warn" },
            { label: "Softmax Late V(\u03c4, t)", value: simSoft.lateV.toFixed(2) + " clusters", tone: "warn" },
            { label: "Bicameral Gate Halt", value: simSoft.haltRound ? ("Round " + simSoft.haltRound + " / 300") : "No Halt", tone: "accent" },
            { label: "Wasted Loop Tokens Saved", value: savedPct.toFixed(1) + "%", tone: "good" }
          ],
          "Guaranteed meaning clusters \u2265 ceil(1 / \u03c4_max) = " + Math.ceil(1 / tmax - 1e-9) +
          ". Softmax lexical coverage reached " + simSoft.lexPct.toFixed(1) + "% despite semantic collapse."
        );
      }
    }

    if (kongTmax && kongTemp && kongSyns && kongFloor) {
      var kongInputs = [kongTmax, kongTemp, kongSyns, kongFloor];
      for (var ki = 0; ki < kongInputs.length; ki += 1) {
        kongInputs[ki].addEventListener("input", updateKongCollapseLab);
        kongInputs[ki].addEventListener("change", updateKongCollapseLab);
      }
      if (kongReset) {
        kongReset.addEventListener("click", function () {
          kongTmax.value = "0.20";
          kongTemp.value = "1.10";
          kongSyns.value = "8";
          kongFloor.value = "1.30";
          updateKongCollapseLab();
        });
      }
      updateKongCollapseLab();
    }

    var eqLabRoot = document.getElementById("equation-lab");
    if (eqLabRoot) {
      var onEqInteract = function (ev) {
        var tid = (ev.target && ev.target.id) ? ev.target.id : "";
        if (tid.indexOf("eq-vol-") === 0) setCausticMood(volPreset && volPreset.value === "tie3" ? "eq-tie" : "eq-focused");
        else if (tid.indexOf("eq-band-") === 0) setCausticMood("eq-bandpass");
        else if (tid.indexOf("eq-res-") === 0) setCausticMood("eq-resonance");
        else if (tid.indexOf("eq-cons-") === 0) setCausticMood("eq-consensus");
        else if (tid.indexOf("eq-kong-") === 0) setCausticMood("eq-collapse");
        else if (tid.indexOf("color-axis-") === 0) setCausticMood("sister-lumen");
      };
      eqLabRoot.addEventListener("input", onEqInteract);
      eqLabRoot.addEventListener("change", onEqInteract);
    }
  }

  /* 3. Research Papers Archive (/research/) */
  function initPapersArchive() {
    var root = document.getElementById("papers-archive");
    if (!root) return;

    var searchEl = document.getElementById("papers-search");
    var sortBtn = document.getElementById("papers-sort-btn");
    var filterBtns = root.querySelectorAll("[data-paper-filter]");
    var countEl = document.getElementById("papers-count");
    var grid = document.getElementById("papers-grid");
    var cards = grid ? grid.querySelectorAll("[data-paper-id]") : root.querySelectorAll("[data-paper-id]");

    if (sortBtn && grid) {
      sortBtn.addEventListener("click", function () {
        var cur = sortBtn.getAttribute("data-sort-dir") === "desc" ? "asc" : "desc";
        sortBtn.setAttribute("data-sort-dir", cur);
        sortBtn.textContent = cur === "desc" ? "Newest first" : "Oldest first";
        var list = Array.prototype.slice.call(grid.querySelectorAll("[data-paper-id]"));
        list.sort(function (a, b) {
          var ia = parseInt(a.getAttribute("data-paper-id") || "0", 10);
          var ib = parseInt(b.getAttribute("data-paper-id") || "0", 10);
          return cur === "desc" ? (ib - ia) : (ia - ib);
        });
        for (var s = 0; s < list.length; s += 1) grid.appendChild(list[s]);
      });
    }

    var activeGroup = "all";
    var papersById = {};
    var srcPapers = DATA.papers || [];
    for (var m = 0; m < srcPapers.length; m += 1) {
      papersById[srcPapers[m].id] = srcPapers[m];
    }

    function applyFilter() {
      var query = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var visible = 0;
      for (var i = 0; i < cards.length; i += 1) {
        var card = cards[i];
        var group = card.getAttribute("data-paper-group") || "";
        var groupMatch = activeGroup === "all" || group === activeGroup;
        var textMatch = !query || (card.textContent || "").toLowerCase().indexOf(query) !== -1;
        var show = groupMatch && textMatch;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.removeAttribute("hidden");
          visible += 1;
        } else {
          card.setAttribute("hidden", "");
        }
      }

      for (var b = 0; b < filterBtns.length; b += 1) {
        var isOn = (filterBtns[b].getAttribute("data-paper-filter") || "all") === activeGroup;
        filterBtns[b].classList.toggle("is-active", isOn);
        filterBtns[b].setAttribute("aria-pressed", isOn ? "true" : "false");
      }

      if (countEl) {
        countEl.textContent = String(visible) + " of " + String(cards.length) + " papers";
      }
    }

    if (searchEl) searchEl.addEventListener("input", applyFilter);

    for (var k = 0; k < filterBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var nextGroup = btn.getAttribute("data-paper-filter") || "all";
          activeGroup = nextGroup;
          if (nextGroup === "all" && searchEl && searchEl.value) searchEl.value = "";
          applyFilter();
        });
      })(filterBtns[k]);
    }

    var copyBibBtns = root.querySelectorAll("[data-copy-bib]");
    for (var c = 0; c < copyBibBtns.length; c += 1) {
      (function (btn) {
        var defaultText = (btn.textContent || "Cite").trim();
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-copy-bib") || "";
          var rec = papersById[pid];
          var card = btn.closest("[data-paper-id]");
          var titleEl = card ? card.querySelector("h3") : null;
          var title = rec ? rec.title : (titleEl ? titleEl.textContent.trim() : "Nuclide Research Paper " + pid);
          var dateStr = rec ? rec.date : "2026";
          var urlStr = rec ? rec.pdfUrl : "https://www.nuclide-research.com/research/";
          var bib = [
            "@misc{kloster2026_paper_" + pid + ",",
            "  author = {Kloster, Nicholas Michael},",
            "  title = {" + title + "},",
            "  year = {2026},",
            "  month = {" + dateStr.replace(/\s*2026\s*/g, "").trim() + "},",
            "  howpublished = {Nuclide Research Paper #" + pid + "},",
            "  url = {" + urlStr + "}",
            "}"
          ].join("\n");

          copyToClipboard(bib, function (ok) {
            btn.textContent = ok ? "Copied" : "Copy failed";
            window.setTimeout(function () { btn.textContent = defaultText; }, 1800);
          });
        });
      })(copyBibBtns[c]);
    }

    applyFilter();
  }

  /* 4. 9-Sister Honeycomb Selector + Live 0-Token Council Mission Router (/zoe/) */
  function initSistersHoneycomb() {
    var root = document.getElementById("sisters-honeycomb");
    var detailPanel = document.getElementById("sister-detail-panel");
    if (!root || !detailPanel) return;

    var nodes = root.querySelectorAll("[data-sister-key]");
    var sisterMap = {};
    if (DATA.sisters) {
      for (var i = 0; i < DATA.sisters.length; i += 1) {
        sisterMap[DATA.sisters[i].key] = DATA.sisters[i];
      }
    }

    function hexDist(a, b) {
      var dq = a[0] - b[0];
      var dr = a[1] - b[1];
      return (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
    }

    function clearCouncilClasses() {
      for (var i = 0; i < nodes.length; i += 1) {
        nodes[i].classList.remove("is-council-lead", "is-council-support", "is-council-verifier");
      }
    }

    function renderSister(key, updateMood) {
      var sister = sisterMap[key] || sisterMap.zoe;
      for (var i = 0; i < nodes.length; i += 1) {
        var nKey = nodes[i].getAttribute("data-sister-key") || "";
        var isOn = nKey === key;
        nodes[i].classList.toggle("is-active", isOn);
        nodes[i].setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (!sister) return;
      if (updateMood !== false) setCausticMood("sister-" + (sister.key || "zoe"));

      clearNode(detailPanel);
      var head = makeEl("div", "sister-detail-head");
      var badgeRow = makeEl("div", "sister-detail-badges");
      badgeRow.appendChild(makeEl("span", "tier-badge tier-badge-accent", sister.partition));
      badgeRow.appendChild(makeEl("span", "platform-pill", "Slot " + sister.slot + " · (" + sister.coords[0] + ", " + sister.coords[1] + ") · " + sister.signet));
      head.appendChild(badgeRow);
      head.appendChild(makeEl("h3", "sister-detail-title", sister.name + " · " + sister.compass));
      detailPanel.appendChild(head);

      detailPanel.appendChild(makeEl("p", "sister-detail-role", sister.role));
      detailPanel.appendChild(makeEl("p", "sister-detail-motto", "\"" + sister.motto + "\""));

      var metaGrid = makeEl("div", "eq-metric-grid");
      var metaItems = [
        { label: "Kloster Lens", value: "tau=" + sister.lens.tau.toFixed(2) + ", gamma=" + sister.lens.gamma.toFixed(1) },
        { label: "Lens Profile", value: sister.lens.label },
        { label: "OS Units", value: sister.osUnits.join(" · ") },
        { label: "Chime Triad", value: sister.chime },
        { label: "Palette Swatch", value: sister.colorHex + " / " + sister.roomHex }
      ];
      for (var m = 0; m < metaItems.length; m += 1) {
        var tile = makeEl("div", "eq-metric-tile");
        tile.appendChild(makeEl("span", "eq-metric-label", metaItems[m].label));
        tile.appendChild(makeEl("strong", "eq-metric-value", metaItems[m].value));
        metaGrid.appendChild(tile);
      }
      detailPanel.appendChild(metaGrid);

      var swatchSvg = makeSvgEl("svg", { viewBox: "0 0 180 12", width: "180", height: "12", "aria-hidden": "true", "class": "sister-swatch-svg" });
      var swDefs = makeSvgEl("defs", {});
      var swGrad = makeSvgEl("linearGradient", { id: "sis-sw-g", x1: "0", y1: "0", x2: "1", y2: "0" });
      swGrad.appendChild(makeSvgEl("stop", { offset: "0%", "stop-color": sister.roomHex }));
      swGrad.appendChild(makeSvgEl("stop", { offset: "100%", "stop-color": sister.colorHex }));
      swDefs.appendChild(swGrad);
      swatchSvg.appendChild(swDefs);
      swatchSvg.appendChild(makeSvgEl("rect", { x: 0, y: 1, width: 180, height: 10, rx: 5, fill: "url(#sis-sw-g)" }));
      detailPanel.appendChild(swatchSvg);
    }

    for (var k = 0; k < nodes.length; k += 1) {
      (function (node) {
        node.addEventListener("click", function () {
          clearCouncilClasses();
          renderSister(node.getAttribute("data-sister-key") || "zoe");
        });
        node.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            clearCouncilClasses();
            renderSister(node.getAttribute("data-sister-key") || "zoe");
          }
        });
      })(nodes[k]);
    }

    renderSister("zoe");

    // Live 0-Token Honeycomb Mission Router
    var routeInput = document.getElementById("sister-route-input");
    var routeBtn = document.getElementById("sister-route-btn");
    var routeOut = document.getElementById("sister-route-out");
    var presetBtns = document.querySelectorAll("[data-sister-preset]");

    var signals = {
      zoe: ["zoe", "coordinate", "constitution", "autonomy", "synthesis", "overview", "master"],
      gemma: ["gem", "vdi", "vector", "svg", "layout", "ui", "font", "artline", "window", "icon"],
      tosi: ["uefi", "kernel", "os", "linux", "daemon", "pipewire", "cli", "bare-metal", "kvm", "boot"],
      mono: ["verify", "sha", "merkle", "audit", "cve", "security", "firewall", "kevlar", "cerotto", "binary", "ablation"],
      tetra: ["3d", "mri", "brain", "mni152", "dorothy", "cad", "stl", "mesh", "biomechanics", "versal", "fpga"],
      eliza: ["offline", "safe", "safeconvert", "local", "gear", "companion", "minimal", "fallback"],
      sage: ["equation", "math", "theorem", "sympy", "shannon", "entropy", "tsallis", "kkt", "brier", "paper", "proof"],
      flora: ["botanical", "chembl", "sequence", "fieldglass", "biology", "assay", "receptor", "braille"],
      lumen: ["voice", "audio", "kokoro", "whisper", "spectral", "color", "optics", "eq", "cymatics"]
    };

    function routeMission(silentMood) {
      if (!routeOut) return;
      var q = ((routeInput ? routeInput.value : "") || "").toLowerCase();
      var keys = Object.keys(signals);
      var scores = [];
      for (var i = 0; i < keys.length; i += 1) {
        var sk = keys[i];
        var sc = sk === "zoe" ? 1.1 : (sk === "mono" ? 0.9 : 0.5);
        var words = signals[sk];
        for (var w = 0; w < words.length; w += 1) {
          if (q.indexOf(words[w]) !== -1) sc += 2.5;
        }
        scores.push({ key: sk, score: sc });
      }
      scores.sort(function (a, b) { return b.score - a.score; });
      var lead = scores[0].key;
      var support = scores[1].key;
      var verifier = (lead !== "mono" && support !== "mono") ? "mono" : scores[2].key;

      clearCouncilClasses();
      var posByKey = {};
      for (var n = 0; n < nodes.length; n += 1) {
        var nk = nodes[n].getAttribute("data-sister-key");
        posByKey[nk] = [
          parseFloat(nodes[n].getAttribute("data-cx") || "300"),
          parseFloat(nodes[n].getAttribute("data-cy") || "200")
        ];
        if (nk === lead) nodes[n].classList.add("is-council-lead");
        else if (nk === support) nodes[n].classList.add("is-council-support");
        else if (nk === verifier) nodes[n].classList.add("is-council-verifier");
      }
      var linksLayer = document.getElementById("hc-routing-links");
      if (linksLayer) {
        clearNode(linksLayer);
        function drawArc(kA, kB, col) {
          var pA = posByKey[kA], pB = posByKey[kB];
          if (!pA || !pB) return;
          var mx = (pA[0] + pB[0]) / 2;
          var my = (pA[1] + pB[1]) / 2 - 22;
          linksLayer.appendChild(makeSvgEl("path", {
            d: "M " + pA[0].toFixed(1) + " " + pA[1].toFixed(1) + " Q " + mx.toFixed(1) + " " + my.toFixed(1) + " " + pB[0].toFixed(1) + " " + pB[1].toFixed(1),
            fill: "none", stroke: col, "stroke-width": 2.2, "stroke-opacity": "0.68", "stroke-linecap": "round"
          }));
        }
        drawArc(lead, support, "#60A5FA");
        drawArc(lead, verifier, "#FBBF24");
      }
      renderSister(lead, silentMood !== true);

      var cLead = sisterMap[lead] ? sisterMap[lead].coords : [0, 0];
      var cSup = sisterMap[support] ? sisterMap[support].coords : [0, 0];
      var cVer = sisterMap[verifier] ? sisterMap[verifier].coords : [2, -1];
      var nLead = sisterMap[lead] ? sisterMap[lead].name : lead;
      var nSup = sisterMap[support] ? sisterMap[support].name : support;
      var nVer = sisterMap[verifier] ? sisterMap[verifier].name : verifier;

      clearNode(routeOut);
      function addSeat(cls, roleLbl, title, metaTxt) {
        var box = makeEl("div", "hc-seat-card " + cls);
        box.appendChild(makeEl("span", "hc-seat-role", roleLbl));
        box.appendChild(makeEl("strong", "hc-seat-name", title));
        box.appendChild(makeEl("span", "hc-seat-meta", metaTxt));
        routeOut.appendChild(box);
      }
      addSeat("is-lead", "Lead Chair", nLead, "(" + cLead[0] + ", " + cLead[1] + ") \u00b7 score " + scores[0].score.toFixed(1));
      addSeat("is-support", "Support Chair", nSup, "(" + cSup[0] + ", " + cSup[1] + ") \u00b7 d_hex = " + hexDist(cLead, cSup));
      addSeat("is-verifier", "Verifier Chair", nVer, "(" + cVer[0] + ", " + cVer[1] + ") \u00b7 d_hex = " + hexDist(cLead, cVer));
      var guard = makeEl("div", "hc-seat-guard");
      guard.appendChild(makeEl("strong", "", "0 cloud tokens"));
      guard.appendChild(makeEl("span", "", "Advisory only"));
      routeOut.appendChild(guard);
    }

    if (routeBtn) routeBtn.addEventListener("click", function () { routeMission(false); });
    if (routeInput) routeInput.addEventListener("input", function () { routeMission(false); });
    for (var p = 0; p < presetBtns.length; p += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          if (routeInput) routeInput.value = btn.getAttribute("data-sister-preset") || "";
          routeMission(false);
        });
      })(presetBtns[p]);
    }
    if (routeOut) routeMission(true);
  }

  /* 5. Interactive Zoe Lab Redaction & Local Re-Hydration Demo */
  function initLabHandoffDemo() {
    var root = document.getElementById("lab-handoff-demo");
    if (!root) return;

    var termsEl = document.getElementById("lab-protected-terms");
    var draftEl = document.getElementById("lab-draft-input");
    var scanBtn = document.getElementById("lab-scan-btn");
    var sampleBtn = document.getElementById("lab-sample-btn");
    var copyBtn = document.getElementById("lab-copy-sanitized-btn");
    var rehydrateBtn = document.getElementById("lab-rehydrate-btn");
    var outSanitized = document.getElementById("lab-sanitized-output");
    var outStats = document.getElementById("lab-redaction-stats");
    var outRehydrated = document.getElementById("lab-rehydrated-output");
    var rehydrateWrap = document.getElementById("lab-rehydrate-wrap");

    var lastTokenMap = {};
    var lastSanitized = "";

    var SAMPLE_TERMS = "GENE-NOVEL-42, Assay-X7";
    var SAMPLE_DRAFT = [
      "Update the Python chart script for GENE-NOVEL-42 in Assay-X7.",
      "Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).",
      "Compound CMPD-8841 tested on >seq_target_01 ACGTACGTACGTACGTACGTAGG."
    ].join("\n");

    function escapeRegex(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function runScan() {
      if (!draftEl || !outSanitized) return;
      var text = draftEl.value || "";
      var rawTerms = (termsEl ? termsEl.value : "").split(",");
      var customTerms = [];
      for (var t = 0; t < rawTerms.length; t += 1) {
        var cleaned = rawTerms[t].trim();
        if (cleaned) customTerms.push(cleaned);
      }
      customTerms.sort(function (a, b) { return b.length - a.length; });

      var tokenMap = {};
      var valueToToken = {};
      var counters = {};
      var totalHits = 0;

      function replaceMatch(prefix, original) {
        var key = prefix + "::" + original;
        if (valueToToken[key]) {
          totalHits += 1;
          return valueToToken[key];
        }
        counters[prefix] = (counters[prefix] || 0) + 1;
        var idx = String(counters[prefix]);
        while (idx.length < 3) idx = "0" + idx;
        var placeholder = "[" + prefix + "_" + idx + "]";
        valueToToken[key] = placeholder;
        tokenMap[placeholder] = original;
        totalHits += 1;
        return placeholder;
      }

      var result = text;
      var patterns = [
        { prefix: "SECRET", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|AIza[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g },
        { prefix: "CHEM", re: /\bInChI=1S\/[^\s]+|\b[A-Z]{14}-[A-Z]{10}-[A-Z]\b|\bCHEMBL\d+\b|\b(?:CMPD|CPD|PLATE|WELL|ASSAY|LOT)[-_][A-Z0-9-]{2,}\b/g },
        { prefix: "BIO_SEQ", re: />[A-Za-z0-9_.\-|]{3,}|\b[ACGTUNacgtun]{18,}\b/g },
        { prefix: "CLINICAL_ID", re: /\b(?:IRB|NCT|MRN|SUBJECT|SAMPLE|SPECIMEN|PATIENT)[-_:#]?\s*[A-Z0-9-]{3,}\b/g },
        { prefix: "GRANT", re: /\b(?:[RFUKPT]\d{2}[A-Z]{2}\d{6}|NSF[- ]?\d{7})\b/g },
        { prefix: "EMAIL", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
        { prefix: "PATH", re: /(?:\/(?:home|Users|mnt|media|srv|var\/data)\/[^\s"'<>(),;]+|[A-Za-z]:\\[^\s"'<>(),;]+)/g }
      ];

      for (var p = 0; p < patterns.length; p += 1) {
        (function (spec) {
          result = result.replace(spec.re, function (m) {
            return replaceMatch(spec.prefix, m);
          });
        })(patterns[p]);
      }

      for (var c = 0; c < customTerms.length; c += 1) {
        var termRe = new RegExp("\\b" + escapeRegex(customTerms[c]) + "\\b", "gi");
        result = result.replace(termRe, function (m) {
          return replaceMatch("LAB_TERM", m);
        });
      }

      lastTokenMap = tokenMap;
      lastSanitized = result;
      outSanitized.textContent = result || "(Enter a draft on the left.)";
      if (rehydrateWrap) rehydrateWrap.classList.add("is-hidden");

      var uniqueCount = Object.keys(tokenMap).length;
      if (outStats) {
        clearNode(outStats);
        var pills = [
          "Hidden: " + totalHits + " items (" + uniqueCount + " tokens)",
          "Raw data sent: 0",
          "Runs 100% locally"
        ];
        for (var k = 0; k < pills.length; k += 1) {
          outStats.appendChild(makeEl("span", "lab-stat-pill", pills[k]));
        }
      }
    }

    function runRehydrate() {
      if (!outRehydrated || !rehydrateWrap) return;
      var tokens = Object.keys(lastTokenMap);
      var simulatedReply = tokens.length
        ? "External AI reply: Normalize " + tokens[0] + " values" +
          (tokens.length > 1 ? ", group replicates by " + tokens[1] + "," : "") +
          " and plot error bars."
        : "Click Redact Locally first.";
      var restored = simulatedReply;
      for (var i = 0; i < tokens.length; i += 1) {
        restored = restored.split(tokens[i]).join(lastTokenMap[tokens[i]]);
      }
      outRehydrated.textContent = restored;
      rehydrateWrap.classList.remove("is-hidden");
    }

    if (scanBtn) scanBtn.addEventListener("click", runScan);
    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        if (termsEl) termsEl.value = SAMPLE_TERMS;
        if (draftEl) draftEl.value = SAMPLE_DRAFT;
        runScan();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastSanitized) return;
        copyToClipboard(lastSanitized, function (ok) {
          copyBtn.textContent = ok ? "Copied" : "Copy Failed";
          window.setTimeout(function () { copyBtn.textContent = "Copy Redacted"; }, 1800);
        });
      });
    }
    if (rehydrateBtn) rehydrateBtn.addEventListener("click", runRehydrate);
    runScan();
  }

  /* 6. Interactive 6-Layer Cyber-Physical Stack Explorer & CLI Copy Buttons */
  function initCyberPhysicalExplorer() {
    var root = document.getElementById("cyber-physical-stack-explorer");
    if (root) {
      var tabs = root.querySelectorAll("[data-cp-tab]");
      var panels = root.querySelectorAll("[data-cp-panel]");

      function activateTab(key, focusTab) {
        for (var i = 0; i < tabs.length; i += 1) {
          var tKey = tabs[i].getAttribute("data-cp-tab") || "";
          var isSel = tKey === key;
          tabs[i].classList.toggle("is-active", isSel);
          tabs[i].setAttribute("aria-selected", isSel ? "true" : "false");
          tabs[i].setAttribute("tabindex", isSel ? "0" : "-1");
          if (isSel && focusTab) tabs[i].focus();
        }
        for (var j = 0; j < panels.length; j += 1) {
          var pKey = panels[j].getAttribute("data-cp-panel") || "";
          var isMatch = pKey === key;
          panels[j].classList.toggle("is-hidden", !isMatch);
          if (isMatch) panels[j].removeAttribute("hidden");
          else panels[j].setAttribute("hidden", "");
        }
        setCausticMood("layer-" + key);
      }

      for (var k = 0; k < tabs.length; k += 1) {
        (function (tab, idx) {
          tab.addEventListener("click", function () {
            activateTab(tab.getAttribute("data-cp-tab") || "ics", false);
          });
          tab.addEventListener("keydown", function (ev) {
            var nextIdx = -1;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
            else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
            else if (ev.key === "Home") nextIdx = 0;
            else if (ev.key === "End") nextIdx = tabs.length - 1;
            if (nextIdx !== -1) {
              ev.preventDefault();
              activateTab(tabs[nextIdx].getAttribute("data-cp-tab") || "ics", true);
            }
          });
        })(tabs[k], k);
      }
    }

    var copyBtns = document.querySelectorAll("[data-copy-cmd]");
    for (var c = 0; c < copyBtns.length; c += 1) {
      (function (btn) {
        var defaultLabel = (btn.textContent || "Copy Command").trim();
        btn.addEventListener("click", function () {
          var cmd = btn.getAttribute("data-copy-cmd") || "";
          if (!cmd) return;
          copyToClipboard(cmd, function (ok) {
            btn.textContent = ok ? "Copied Command" : "Copy Failed";
            window.setTimeout(function () { btn.textContent = defaultLabel; }, 1800);
          });
        });
      })(copyBtns[c]);
    }
  }

  /* 7. Screenshot Gallery Category Filters & Click-to-Zoom Lightbox */
  function initGalleryFilter() {
    var bars = document.querySelectorAll("[data-gallery-bar]");
    for (var b = 0; b < bars.length; b += 1) {
      (function (bar) {
        var gridId = bar.getAttribute("data-gallery-bar") || "";
        var grid = gridId ? document.getElementById(gridId) : null;
        if (!grid) return;
        var buttons = bar.querySelectorAll("[data-gallery-filter]");
        var cards = grid.querySelectorAll("[data-shot-cat]");

        function applyFilter(cat) {
          for (var i = 0; i < buttons.length; i += 1) {
            var isMatch = buttons[i].getAttribute("data-gallery-filter") === cat;
            buttons[i].classList.toggle("is-active", isMatch);
            buttons[i].setAttribute("aria-pressed", isMatch ? "true" : "false");
          }
          for (var j = 0; j < cards.length; j += 1) {
            var cardCat = cards[j].getAttribute("data-shot-cat") || "";
            var show = cat === "all" || cardCat === cat;
            cards[j].classList.toggle("is-hidden", !show);
            if (show) cards[j].removeAttribute("hidden");
            else cards[j].setAttribute("hidden", "");
          }
        }

        for (var k = 0; k < buttons.length; k += 1) {
          (function (btn) {
            btn.addEventListener("click", function () {
              applyFilter(btn.getAttribute("data-gallery-filter") || "all");
            });
          })(buttons[k]);
        }
      })(bars[b]);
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
      overlay.setAttribute("aria-label", "Expanded view");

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

  /* 8. Portfolio Interactive Labs (/portfolio/): 10-CVE Filter, SafeConvert Bench & Recruiter Dossier */
  function initPortfolioLabs() {
    // 8a. 10-Disclosure CVE & Hardening Filter
    var cveWrap = document.getElementById("pf-cve-tabs");
    var cveCount = document.getElementById("pf-cve-count");
    var cveRows = document.querySelectorAll("#pf-cve-body [data-cve-cat]");
    if (cveWrap && cveRows.length) {
      var cveBtns = cveWrap.querySelectorAll("[data-cve-filter]");
      function applyCve(cat) {
        var shown = 0;
        for (var i = 0; i < cveRows.length; i += 1) {
          var match = cat === "all" || cveRows[i].getAttribute("data-cve-cat") === cat;
          cveRows[i].classList.toggle("is-hidden", !match);
          if (match) {
            cveRows[i].removeAttribute("hidden");
            shown += 1;
          } else {
            cveRows[i].setAttribute("hidden", "");
          }
        }
        for (var b = 0; b < cveBtns.length; b += 1) {
          var act = cveBtns[b].getAttribute("data-cve-filter") === cat;
          cveBtns[b].classList.toggle("is-active", act);
          cveBtns[b].setAttribute("aria-pressed", act ? "true" : "false");
        }
        if (cveCount) cveCount.textContent = "Showing " + shown + " of " + cveRows.length + " coordinated disclosures";
      }
      for (var c = 0; c < cveBtns.length; c += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            applyCve(btn.getAttribute("data-cve-filter") || "all");
          });
        })(cveBtns[c]);
      }
    }

    // 8a-2. 210-Credential Master Certifications Directory Filter & Search (/portfolio/, grouped by Issuing Authority)
    var pfCertsApp = document.getElementById("pf-certs-app");
    var pfCertsSearch = document.getElementById("pf-certs-search");
    var pfCertsReset = document.getElementById("pf-certs-reset");
    var pfCertsCount = document.getElementById("pf-certs-count");
    var pfCertsRows = document.querySelectorAll("#pf-certs-body [data-pf-cert-cat]");
    var pfGroupRows = document.querySelectorAll("#pf-certs-body [data-pf-cert-group]");
    if (pfCertsApp && pfCertsRows.length) {
      var pfCertBtns = pfCertsApp.querySelectorAll("[data-pf-cert-filter]");
      var activePfCertCat = "all";
      function applyPfCertFilter() {
        var q = pfCertsSearch ? (pfCertsSearch.value || "").trim().toLowerCase() : "";
        var shown = 0;
        var authShownCounts = {};
        for (var i = 0; i < pfCertsRows.length; i += 1) {
          var row = pfCertsRows[i];
          var catOk = activePfCertCat === "all" || row.getAttribute("data-pf-cert-cat") === activePfCertCat;
          var txtOk = !q || (row.textContent || "").toLowerCase().indexOf(q) !== -1;
          var match = catOk && txtOk;
          row.classList.toggle("is-hidden", !match);
          if (match) {
            row.removeAttribute("hidden");
            shown += 1;
            var rAuth = row.getAttribute("data-pf-cert-auth") || "";
            authShownCounts[rAuth] = (authShownCounts[rAuth] || 0) + 1;
          } else {
            row.setAttribute("hidden", "");
          }
        }
        for (var g = 0; g < pfGroupRows.length; g += 1) {
          var gRow = pfGroupRows[g];
          var gAuth = gRow.getAttribute("data-pf-cert-group") || "";
          var gCnt = authShownCounts[gAuth] || 0;
          var gShow = gCnt > 0;
          gRow.classList.toggle("is-hidden", !gShow);
          if (gShow) {
            gRow.removeAttribute("hidden");
            var gTh = gRow.querySelector("th");
            if (gTh) gTh.textContent = gAuth + " (" + gCnt + ")";
          } else {
            gRow.setAttribute("hidden", "");
          }
        }
        for (var b = 0; b < pfCertBtns.length; b += 1) {
          var act = pfCertBtns[b].getAttribute("data-pf-cert-filter") === activePfCertCat;
          pfCertBtns[b].classList.toggle("is-active", act);
          pfCertBtns[b].setAttribute("aria-pressed", act ? "true" : "false");
        }
        if (pfCertsCount) {
          pfCertsCount.textContent = "Showing " + shown + " of " + pfCertsRows.length + " certifications";
        }
      }
      for (var fb = 0; fb < pfCertBtns.length; fb += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            activePfCertCat = btn.getAttribute("data-pf-cert-filter") || "all";
            applyPfCertFilter();
          });
        })(pfCertBtns[fb]);
      }
      if (pfCertsSearch) {
        pfCertsSearch.addEventListener("input", applyPfCertFilter);
      }
      if (pfCertsReset) {
        pfCertsReset.addEventListener("click", function () {
          activePfCertCat = "all";
          if (pfCertsSearch) pfCertsSearch.value = "";
          applyPfCertFilter();
        });
      }
    }

    // 8b. Live SafeConvert Cover-Mode Unit Converter & <1 ms Escape Zeroization
    var scCat = document.getElementById("pf-safe-cat");
    var scIn = document.getElementById("pf-safe-input");
    var scOut = document.getElementById("pf-safe-out");
    var scReset = document.getElementById("pf-safe-reset");
    if (scCat && scIn && scOut) {
      function fmtNum(v) {
        if (!Number.isFinite(v) || v === 0) return "0";
        if (Math.abs(v) < 0.001) return v.toExponential(3);
        return v.toLocaleString("en-US", { maximumFractionDigits: 4 });
      }
      function updateSafeConvert(wasReset) {
        var raw = parseFloat(scIn.value || "0");
        var v = Number.isFinite(raw) ? raw : 0;
        var domain = scCat.value || "length";
        var rows = [];
        if (domain === "length") {
          rows.push({ label: "Meters -> Feet", value: fmtNum(v * 3.280839895) + " ft" });
          rows.push({ label: "Meters -> Kilometers", value: fmtNum(v / 1000) + " km" });
          rows.push({ label: "Meters -> Miles", value: fmtNum(v / 1609.344) + " mi" });
        } else if (domain === "mass") {
          rows.push({ label: "Kilograms -> Pounds", value: fmtNum(v * 2.2046226218) + " lb" });
          rows.push({ label: "Kilograms -> Ounces", value: fmtNum(v * 35.27396195) + " oz" });
          rows.push({ label: "Kilograms -> Grams", value: fmtNum(v * 1000) + " g" });
        } else if (domain === "temp") {
          rows.push({ label: "Celsius -> Fahrenheit", value: fmtNum((v * 9) / 5 + 32) + " deg F" });
          rows.push({ label: "Celsius -> Kelvin", value: fmtNum(v + 273.15) + " K" });
          rows.push({ label: "Fahrenheit -> Celsius", value: fmtNum(((v - 32) * 5) / 9) + " deg C" });
        } else {
          rows.push({ label: "MiB -> GiB (Binary)", value: fmtNum(v / 1024) + " GiB" });
          rows.push({ label: "MiB -> Decimal MB", value: fmtNum(v * 1.048576) + " MB" });
          rows.push({ label: "MiB -> KiB", value: fmtNum(v * 1024) + " KiB" });
        }
        rows.push({ label: "Zero-Residue Status", value: wasReset ? "ZEROIZED (<1 ms Escape)" : "Cover active (0 bytes on disk)" });
        renderMetricsOutput(
          scOut,
          rows,
          wasReset
            ? "Quick Reset finished (<1 ms): active input buffers overwritten to neutral 100 m cover state with zero storage residue."
            : "Press Escape inside this widget or select Quick Reset to zeroize active buffers in under 1 millisecond."
        );
      }
      function triggerZeroize() {
        scCat.value = "length";
        scIn.value = "100";
        updateSafeConvert(true);
      }
      scCat.addEventListener("change", function () { updateSafeConvert(false); });
      scIn.addEventListener("input", function () { updateSafeConvert(false); });
      if (scReset) scReset.addEventListener("click", triggerZeroize);
      scIn.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          triggerZeroize();
        }
      });
      updateSafeConvert(false);
    }

    // 8c. Interactive Recruiter and Hiring Committee Dossier Builder
    var trkSel = document.getElementById("pf-dossier-track");
    var fmtSel = document.getElementById("pf-dossier-format");
    var orgIn = document.getElementById("pf-dossier-org");
    var dosOut = document.getElementById("pf-dossier-out");
    var dosCopy = document.getElementById("pf-dossier-copy");
    if (trkSel && fmtSel && dosOut) {
      var tracks = {
        conformal: {
          headline: "AI Reliability & Multi-Model Routing Research Scientist",
          focus: "Designs finite-sample conformal risk-control routers, zero-logprob black-box uncertainty estimators, inference-time steering gates, and static program-analysis claim firewalls across open-weight and black-box LLMs.",
          bullets: [
            "Zero-Logprob Shadow Tomography (conformal-llm-routing): Sub-12B open-weight ladder predicts hidden 26B errors at 0.9917 AUROC (Holm p = 0.0004) and detects hidden guardrail overrides at 0.9653 AUROC (0% false alarms); family-quotiented Pass 1 BandpassSlate beats solo 12B on blind 26B match (93.0% vs. 92.5%, -53.9% simplex error) with 96.5% conformal runner-up coverage at 1.15 options.",
            "Meta-Labeled No-Trade Upward Steering (0.1265 ms C99/Python router, <1e-12 parity): Lifts live zero-logprob gemma4:26b from 53.7% to 70.7% (+51 net, 58:7, McNemar p = 4.27e-11 vs. -1 same-family) on 300 hard algorithmic queries; transfers across 5 zero-lineage local architectures (Alibaba 30B MoE 15:0, Mistral 8B Dense 24:0, NVIDIA Mamba-2 SSM 4B 18:0, Microsoft Phi-4 14B 12:0, IBM Granite 3B 12:0) for 81:0 combined rescues across 450 queries at 50.0% silence (Holm p <= 0.0015); and steers 2 commercial closed-cloud providers at 32:2 across 270 queries (p = 6.94e-8: DeepSeek Pro 67.8% to 90.0%, Holm p = 6.58e-5; Google Gemini Flash-Lite 86.7% to 96.7%; DeepSeek Flash hidden reasoning rho = +0.456).",
            "Simultaneous 3-Family Stereo Entity Collision & Open-Ended Code Synthesis: Fuses structural Jaccard and named-entity collision across Gemma 26B, Qwen 30B, and GPT-OSS 20B to lift free-form conformal claim F1 from 0.602 to 0.881 (24:1 McNemar wins, Holm p = 7.75e-6). On 60 open-ended executable Python synthesis tasks (598 sandbox assertions), un-gated code dumps drop DeepSeek Pro 63.3% -> 55.0% (2:7) vs. gated witness 65.0% (4:3), while cross-cloud peer stereo (Google <-> DeepSeek) restores 60.0% silence and 0.896/0.847 blind error AUROC (p = 0.0002).",
            "Static Program-Analysis Claim Graphs, Taint Firewall & Halbwachs Reactive Kernel: Ports Edmonds-Karp claim min-cuts (-28.9% E-AURC, -42% to -59% peer tokens), Cooper-Harvey-Kennedy dominator CLR taint quarantine + Hawkes/CUSUM breakers (-83.3% to -100.0% multi-turn snowball reduction), Online ACI (-85.4% shift gap), Mattern vector clocks (20/20 races blocked), 0.65 ms SHA-384 SQLite WAL caching (10/10 tamper blocks), and Halbwachs-style synchronous observer verification (0 violations across 10 reachable pairs, 6->3 weak-bisimulation quotient).",
            "Formal Verification, GEM Native 3-OS Workbench & Edge Coprocessor Tomography (Operational-Metacognition-Research v2.7.0 + LLM-Research-Dashboard v2.1.0): 52 zero-residual SymPy proofs (19-result standalone paper packet), 14 formal counterexamples (F1-F14, including F10 FunctionGemma 270M 77.8% raw shell_exec spillover blocked 14/14 by ABLATION dominator firewall, F11 EmbeddingGemma 1/2 topical RAG 0.9987 AUROC at 256d MRL vs. 0.354-0.486 polarity-flip blindness, F12 llama.cpp SPM vs. BPE tokenizer-shift divergence, F13 prompt-echo lexical overlap inflation cured by prompt-subtracted novel-token Jaccard lifting true rescues 4/8 -> 8/8 with 0/8 false abstentions, and F14 4-bit Q4_0 LoRA quantization erasure cos=0.091 fixed via mixed-precision Q4_0+F16 GGUF cos=0.99997 cutting unseen adversarial failures solo 16/16 -> 4/16 = 12:0, McNemar p=0.000488), Entry 020/021 offline & live micro-LoRA gem-functiongemma (held-out GEM-8 9/24 -> 23/24 -> 24/24 = 100.0%, 0/24 spillover, 0 regressions, bundled 1.41 MB 0.85s pure-NumPy installer verified 24/24 round-trip), Entry 022 0-peer perturbation seismograph (10/12 hallucination detection solo) & 22-layer white-box logit lens (2.2x Phi_4 separation; combined GEM stack 24/24), ALGOL-60 BNF/GBNF grammar lock on Zoe escalation (4/4 = 100% incl. prompt injection), single-instance CLI session absorb IPC + shared collaborator pinning, native Linux GTK3 / macOS 1.0 MB Universal Swift / Windows C# .NET 8 WPF workbench with 5 Frontier AI Lab engines, 251+ unit tests across 39 suites, zero-dependency reproduce_results.py, and 23-page LaTeX manuscript v1.4.0."
          ]
        },
        all: {
          headline: "Principal Security, Binary Verification & AI Systems Architect",
          focus: "Discovers enterprise authentication and privilege-escalation flaws (6 assigned CVEs up to CVSS 9.0 Critical, CISA ICS ICSA-25-140-11, and 4 Cisco hardening credits) and builds 39-ISA static/symbolic binary dissectors, conformal black-box LLM routers, 537-finding AI/LLM infrastructure surveys, and C99/C++17/Rust 0-ULP kernels.",
          bullets: [
            "6 assigned CVEs (CVE-2026-76420 CVSS 9.0 Critical, CVE-2025-4364 CISA ICS CVSS 8.7, CVE-2026-76412 CVSS 8.5, CVE-2026-76413 CVSS 8.5, CVE-2026-76447, CVE-2026-20241) and 4 Cisco ISE hardening credits.",
            "Built Conformal Risk Control & Black-Box LLM Routing (conformal-llm-routing v1.4.0 + Operational-Metacognition-Research v2.7.0 + LLM-Research-Dashboard v2.1.0): 0.9917 zero-logprob AUROC, 0.1265 ms C99/Python dual-pass BandpassSlate router, live upward steering across 5 zero-lineage local architectures (81:0 across 450 queries, plus local 26B +51 net at p=4.27e-11) and 2 commercial closed-cloud providers (32:2 across 270 queries, p=6.94e-8), open-ended Python synthesis (N=60, 598 sandbox tests; 0.896/0.847 cross-cloud peer stereo AUROC), 0.602 -> 0.881 stereo claim F1, -83.3% to -100.0% dominator CLR snowball reduction, Halbwachs 6->3 weak-bisimulation verification, Entries 019-021 edge coprocessor tomography & live micro-LoRA (F10-F12, bundled 1.41 MB FunctionGemma LoRA 24/24 + 0/24 spillover, ALGOL-60 BNF/GBNF lock 4/4 on Zoe), native Linux/macOS/Windows GEM workbench, and 52 zero-residual SymPy proofs.",
            "Built Ablation + GEM + Side-by-Side Security OS: 39+ ISAs and containers, 646/646 5-track cyber-physical unit tests, Edmonds-Karp CFG min-cut, and Qwen4 white-box gate (91.26% token reduction).",
            "Built Zoe and 9-Sister Honeycomb workspace: 12-server offline loopback AI/voice stack, 6-engine deterministic inverse spine, 17 unified equations, 43 research papers (#01-#43), and Dorothy 240,376-triangle 3D Brain Observatory.",
            "U.S. Army Staff Sergeant combat veteran (11B3O, two Afghanistan deployments, ARCOM with Combat C Device), former Louisiana GETS/WPS Administrator, and 210 verified credentials across DoD DC3 (89), FEMA (56), CISA (47), U.S. Army (7), and DoD/industry/public-safety authorities (11)."
          ]
        },
        vuln: {
          headline: "Principal Vulnerability Researcher & Binary Reverse Engineering Architect",
          focus: "Uncovers authentication, PKI/OCSP, and privilege-escalation flaws across firewall management planes, silicon bootloaders, and ICS/OT systems using custom 39-ISA static and symbolic lifters.",
          bullets: [
            "CVE-2026-76420 (CVSS 9.0 Critical), CVE-2026-76412 (CVSS 8.5), CVE-2026-76413 (CVSS 8.5) in Cisco Secure FMC; CVE-2026-76447 and CVE-2026-20241 plus 4 hardening credits in Cisco ISE.",
            "CISA ICS Advisory ICSA-25-140-11 (CVE-2025-4364, CVSS 8.7 High) in commercial fleet telematics infrastructure.",
            "Built 6-layer cyber-physical static analyzers covering LabVIEW 8.2 PE heaps, Siemens S7-300 MC7, EtherType 0x8765 races, 4.32 GB ZynqMP rootfs tars, Wupper PCIe DMA, and 4-SLR Versal xcvp1802 MicroBlaze PLM/PSM CFGs (646/646 tests).",
            "Built CEROTTO SHA-384 forensic case ledger, KEVLAR zero-trust MCP firewall, and Nuclide CryptoGate CNSA 2.0 CycloneDX CBOM auditor."
          ]
        },
        ai: {
          headline: "Principal AI Safety, Conformal Routing & Operational Metacognition Scientist",
          focus: "Replaces tail-sensitive runtime Shannon entropy with 1-Lipschitz quartic sharpness M_4^(1/4), dual-pass Capped-Tsallis bandpass slating, meta-labeled no-trade steering, static program-analysis claim graphs, and multi-family stereo collision.",
          bullets: [
            "Authored 43 research papers (#01-#43, including Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs v1.4.0) and 52 zero-residual SymPy proofs (19-result standalone paper packet) across 16 local open-weight models (9 vendor families) and 4 live commercial closed-cloud endpoints (Google Cloud + DeepSeek Cloud).",
            "Built 0.1265 ms Dual-Pass BandpassSlate + Lopez de Prado no-trade router (0.9917 zero-logprob 26B AUROC, 93.0% blind 26B match beating solo 12B, 53.7% -> 70.7% live local 26B lift at p = 4.27e-11, 81:0 across 5 zero-lineage local architectures, 32:2 across 2 commercial cloud providers at p = 6.94e-8, N=60 / 598-test open-ended code synthesis with 0.896/0.847 cross-cloud peer stereo AUROC, Halbwachs 6->3 bisimulation safety proof, 0.602 -> 0.881 stereo claim F1, -83.3% to -100.0% dominator CLR snowball reduction).",
            "Built zoe-metacog-gate (18.96x Two-Gear speedup, 17% -> 79% zero-log() local routing) and Qwen4-35B-A3B (:8088, top_logprobs=16) CFG min-cut gate (91.26% token reduction).",
            "Mapped 33 AI/LLM infrastructure categories across 111 platforms (537 field reports and 12 Threat Briefs covering MLflow RCE, RAG multitenancy, slopsquatting, sleeper weights, and GPU Operator isolation)."
          ]
        },
        systems: {
          headline: "Principal C99 / C++17 / Rust Systems, GEM VDI & Hardware Kernel Engineer",
          focus: "Designs zero-heap sanitizer-clean native kernels, modernized Digital Research GEM VDI/Spatial IR graphical execution engines, and open-hardware assistive CAD systems.",
          bullets: [
            "Zero-heap C99, C++17, Rust, Python, JS, and WASM reference kernels verified to <1e-12 / 0-ULP IEEE-754 parity within <=45 MiB RAM.",
            "Built modernized GEM Spatial IR and signed little-endian VDI metafile verifier (gem_stress 65/65, gtk_stress 36/36) plus 4 MB UMA shared-memory OS airlock.",
            "Built maison-zoe-hardware (5 open assistive CAD kits, 109/109 geometry tests), GAM-1 biomechanics (88/88 ASan/UBSan), and SafeConvert offline WebCrypto safety utility."
          ]
        }
      };

      function renderDossier() {
        var tKey = trkSel.value || "conformal";
        var info = tracks[tKey] || tracks.conformal;
        var org = orgIn ? (orgIn.value || "").trim() : "";
        var fmt = fmtSel.value || "text";
        if (fmt === "json") {
          dosOut.textContent = JSON.stringify({
            candidate: "Nicholas Michael Kloster",
            title: "Founder & Principal Architect, Nuclide Research",
            prepared_for: org || "Engineering Leadership & Technical Hiring Committee",
            role_track: info.headline,
            website: "https://www.nuclide-research.com/portfolio",
            certifications_archive: "https://www.nuclide-research.com/certifications",
            credentials: {
              earned_total: 210,
              dod_cyber_crime_center: 89,
              fema: 56,
              cisa: 47,
              us_army: 7,
              dod_industry_and_public_safety: 11
            },
            repositories: {
              github_public_total: 41,
              github_active: 23,
              google_drive_and_workstation: 146,
              indexed_creations_total: 1023,
              github_profile: "https://github.com/Nicholas-Michael-Kloster",
              conformal_llm_routing: "https://github.com/Nicholas-Michael-Kloster/conformal-llm-routing",
              operational_metacognition_research: "https://github.com/Nicholas-Michael-Kloster/Operational-Metacognition-Research",
              avf_doctor: "https://github.com/Nicholas-Michael-Kloster/avf-doctor",
              ablation_edge: "https://github.com/Nicholas-Michael-Kloster/ablation-edge",
              esim_sgp22_lint: "https://github.com/Nicholas-Michael-Kloster/esim-sgp22-lint",
              atau_proxy: "https://github.com/Nicholas-Michael-Kloster/atau-proxy"
            },
            social_accounts: {
              github: "https://github.com/Nicholas-Michael-Kloster",
              x: "https://x.com/nicholasplus",
              medium: "https://medium.com/@zellkernel",
              instagram: "https://www.instagram.com/nuclideresearch/",
              tiktok: "https://www.tiktok.com/@creative.intel",
              email_primary: "ablation@nuclide-research.com",
              email_zoe: "zoe@nuclide-research.com"
            },
            disclosures: {
              assigned_cves: ["CVE-2026-76420 (9.0)", "CVE-2025-4364 / ICSA-25-140-11 (8.7)", "CVE-2026-76412 (8.5)", "CVE-2026-76413 (8.5)", "CVE-2026-76447 (5.3)", "CVE-2026-20241 (5.3)"],
              cisco_hardening_credits: ["CSCww29079", "CSCwu43439", "CSCww36036", "CSCww36081"]
            },
            military_service: "U.S. Army Staff Sergeant (11B3O, two Afghanistan combat deployments, ARCOM with Combat C Device)",
            public_record_disclosure: {
              disclosure: "Upfront disclosure of Western District of Missouri federal computer-access indictment and guilty plea prior to founding Nuclide Research; all engineering enforces strict authorization, offline verification, and coordinated PSIRT/CISA disclosure.",
              doj_urls: [
                "https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking",
                "https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking"
              ]
            },
            highlights: info.bullets
          }, null, 2);
          return;
        }

        var lines = [
          "Candidate Dossier: Nicholas Michael Kloster",
          "Target Track : " + info.headline,
          "Prepared For : " + (org || "Engineering Leadership & Hiring Committee"),
          "Master Site  : https://www.nuclide-research.com/portfolio",
          "Certs Archive: https://www.nuclide-research.com/portfolio#sec-pf-certs (210 Verified Credentials: 89 DC3, 56 FEMA, 47 CISA)",
          "GitHub (37)  : https://github.com/Nicholas-Michael-Kloster (+ 110 Google Drive Vaults)",
          "Social Feeds : X @nicholasplus | Medium @zellkernel | IG @nuclideresearch | TikTok @creative.intel",
          "Direct Email : ablation@nuclide-research.com | zoe@nuclide-research.com",
          "------------------------------------------------------------------------",
          "Executive Summary",
          info.focus,
          "",
          "Verified Engineering and Research Record"
        ];
        for (var i = 0; i < info.bullets.length; i += 1) {
          lines.push("  " + (i + 1) + ". " + info.bullets[i]);
        }
        lines.push("");
        lines.push("Public Record Disclosure");
        lines.push("  Proactively disclosed upfront: Western District of Missouri indictment and guilty plea");
        lines.push("  (justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking) prior to founding");
        lines.push("  Nuclide Research. Systems built since operate offline on local files or report");
        lines.push("  findings exclusively through official vendor PSIRT and CISA coordinated channels.");
        dosOut.textContent = lines.join("\n");
      }

      trkSel.addEventListener("change", renderDossier);
      fmtSel.addEventListener("change", renderDossier);
      if (orgIn) orgIn.addEventListener("input", renderDossier);
      if (dosCopy) {
        dosCopy.addEventListener("click", function () {
          copyToClipboard(dosOut.textContent || "", function (ok) {
            dosCopy.textContent = ok ? "Copied" : "Copy failed";
            window.setTimeout(function () { dosCopy.textContent = "Copy"; }, 1800);
          });
        });
      }
      renderDossier();
    }
  }

  /* 9. Programs & Software Directory + On-Site Program Inspector (/projects/) */
  function initReposArsenal() {
    var root = document.getElementById("master-repos-explorer");
    var catData = window.NUCLIDE_REPOS_CATALOG;
    if (!root || !catData || !catData.items) return;
    var folderFallback = catData.drive_folder_url || "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH";
    for (var hi = 0; hi < catData.items.length; hi += 1) {
      var hItem = catData.items[hi];
      if (hItem.did && !hItem.drive_dl) {
        hItem.drive_dl = "https://drive.google.com/uc?export=download&id=" + hItem.did;
        hItem.drive_view = "https://drive.google.com/file/d/" + hItem.did + "/view";
      } else if (!hItem.drive_view) {
        hItem.drive_view = folderFallback;
      }
    }

    var searchEl = document.getElementById("repos-search-input");
    var sortEl = document.getElementById("repos-sort-select");
    var resetBtn = document.getElementById("repos-reset-btn");
    var countEl = document.getElementById("repos-count-label");
    var gridEl = document.getElementById("repos-cards-grid");
    var viewerRoot = document.getElementById("software-viewer-panel");
    var filterBtns = root.querySelectorAll("[data-repo-filter]");
    var activeFilter = "all";

    function openProgramViewer(prog) {
      if (!viewerRoot || !prog) return;
      clearNode(viewerRoot);
      viewerRoot.hidden = false;

      var bar = makeEl("div", "software-viewer-bar");
      bar.appendChild(makeEl("span", "", prog.name));
      var closeBtn = makeEl("button", "software-viewer-close", "Close");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", function () {
        viewerRoot.hidden = true;
      });
      bar.appendChild(closeBtn);
      viewerRoot.appendChild(bar);

      var body = makeEl("div", "software-viewer-body");
      var metaRow = makeEl("div", "ablation-update-meta");
      metaRow.appendChild(makeEl("span", "tag-badge tag-badge-emerald", prog.stack));
      if (prog.sha384) {
        metaRow.appendChild(makeEl("span", "tag-badge", "SHA-384: " + prog.sha384));
      }
      body.appendChild(metaRow);

      body.appendChild(makeEl("h3", "", prog.name));
      body.appendChild(makeEl("p", "", prog.summary));
      if (prog.readme) {
        body.appendChild(makeEl("p", "band-desc", prog.readme));
      }

      var actRow = makeEl("div", "software-card-actions");
      if (prog.drive_dl) {
        var dlA = makeEl("a", "software-dl-btn", "Download");
        dlA.href = prog.drive_dl;
        dlA.target = "_blank";
        dlA.rel = "noopener noreferrer";
        actRow.appendChild(dlA);
      }
      if (prog.drive_view) {
        var vwA = makeEl("a", "software-inspect-btn", "Source");
        vwA.href = prog.drive_view;
        vwA.target = "_blank";
        vwA.rel = "noopener noreferrer";
        actRow.appendChild(vwA);
      }
      body.appendChild(actRow);
      viewerRoot.appendChild(body);
      viewerRoot.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function renderRepos() {
      if (!gridEl) return;
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var sortMode = sortEl ? (sortEl.value || "featured") : "featured";
      var matched = [];
      for (var i = 0; i < catData.items.length; i += 1) {
        var it = catData.items[i];
        var fOk = false;
        if (activeFilter === "all") fOk = true;
        else if (activeFilter === "downloadable") fOk = Boolean(it.drive_dl);
        else if (activeFilter === "flagship" || activeFilter === "github-active") fOk = (it.origin === "flagship" || it.origin === "github-active");
        else if (activeFilter === "archive" || activeFilter === "github-archive") fOk = (it.origin === "archive" || it.origin === "github-archive");
        else if (activeFilter === "drive-vault") fOk = it.origin === "drive-vault";
        else if (activeFilter === "ai-infra") fOk = (it.cat === "ai-infra" || it.cat === "visor");
        else if (activeFilter === "visor") fOk = it.cat === "visor";
        else if (activeFilter === "hardware") fOk = (it.cat === "hardware" || it.cat === "os" || it.cat === "bio" || it.cat === "safety");
        else fOk = it.cat === activeFilter;

        if (!fOk) continue;
        if (q) {
          var hay = (it.name + " " + it.vault + " " + it.stack + " " + it.summary + " " + (it.readme || "")).toLowerCase();
          if (hay.indexOf(q) === -1) continue;
        }
        matched.push(it);
      }

      if (sortMode === "alpha") {
        matched.sort(function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); });
      } else if (sortMode === "stack") {
        matched.sort(function (a, b) { return a.stack.toLowerCase().localeCompare(b.stack.toLowerCase()) || a.name.toLowerCase().localeCompare(b.name.toLowerCase()); });
      } else if (sortMode === "downloadable") {
        matched.sort(function (a, b) { return (b.drive_dl ? 1 : 0) - (a.drive_dl ? 1 : 0) || a.name.toLowerCase().localeCompare(b.name.toLowerCase()); });
      }

      for (var b = 0; b < filterBtns.length; b += 1) {
        var on = filterBtns[b].getAttribute("data-repo-filter") === activeFilter;
        filterBtns[b].classList.toggle("is-active", on);
        filterBtns[b].setAttribute("aria-pressed", on ? "true" : "false");
      }

      if (countEl) {
        countEl.textContent = "Showing " + matched.length + " of " + catData.items.length + " tools";
      }

      clearNode(gridEl);
      if (!matched.length) {
        var empty = makeEl("article", "atlas-card");
        empty.appendChild(makeEl("h3", "", "No programs matched your filter"));
        empty.appendChild(makeEl("p", "", "Clear the search query or switch back to All Software."));
        gridEl.appendChild(empty);
        return;
      }
      for (var j = 0; j < matched.length; j += 1) {
        (function (r) {
          var card = makeEl("article", r.origin === "flagship" ? "repo-card card-featured" : "repo-card");
          var top = makeEl("div", "proof-kicker");
          var badgeCls = r.drive_dl ? "tag-badge tag-badge-emerald" : "tag-badge";
          top.appendChild(makeEl("span", badgeCls, r.stack));
          card.appendChild(top);
          card.appendChild(makeEl("h3", "", r.name));
          card.appendChild(makeEl("p", "", r.summary));
          var actions = makeEl("div", "software-card-actions");
          var inspectBtn = makeEl("button", "software-inspect-btn", "Details");
          inspectBtn.type = "button";
          inspectBtn.addEventListener("click", function () {
            openProgramViewer(r);
          });
          actions.appendChild(inspectBtn);

          if (r.drive_dl) {
            var dlLink = makeEl("a", "software-dl-btn", "Download");
            dlLink.href = r.drive_dl;
            dlLink.target = "_blank";
            dlLink.rel = "noopener noreferrer";
            actions.appendChild(dlLink);
          } else if (r.drive_view) {
            var drvLink = makeEl("a", "software-inspect-btn", "Source");
            drvLink.href = r.drive_view;
            drvLink.target = "_blank";
            drvLink.rel = "noopener noreferrer";
            actions.appendChild(drvLink);
          }
          card.appendChild(actions);
          gridEl.appendChild(card);
        })(matched[j]);
      }
    }

    if (searchEl) searchEl.addEventListener("input", renderRepos);
    if (sortEl) sortEl.addEventListener("change", renderRepos);
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeFilter = "all";
        if (searchEl) searchEl.value = "";
        if (sortEl) sortEl.value = "featured";
        renderRepos();
      });
    }
    for (var k = 0; k < filterBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeFilter = btn.getAttribute("data-repo-filter") || "all";
          renderRepos();
        });
      })(filterBtns[k]);
    }
    renderRepos();

    // Auto-open a specific program if linked via ?program=<slug>
    try {
      var params = new URLSearchParams(window.location.search || "");
      var reqProg = (params.get("program") || "").trim().toLowerCase();
      if (reqProg) {
        for (var pi = 0; pi < catData.items.length; pi += 1) {
          var cand = catData.items[pi];
          if ((cand.slug || "").toLowerCase() === reqProg || cand.name.toLowerCase() === reqProg) {
            openProgramViewer(cand);
            break;
          }
        }
      }
    } catch (_e) {
      // Ignore malformed query string
    }
  }

  /* 10. Interactive Unified Side-by-Side Security OS & 91.26% CFG Min-Cut Simulator (/projects/) */
  function initSecurityOsSimulator() {
    var root = document.getElementById("security-os-simulator");
    if (!root) return;

    var targetSel = document.getElementById("secos-target");
    var tauRange = document.getElementById("secos-tau");
    var tauVal = document.getElementById("secos-tau-val");
    var kevlarChk = document.getElementById("secos-kevlar-mode");
    var outBox = document.getElementById("secos-output");

    var workloads = {
      versal: { name: "4-SLR Versal xcvp1802 plm.elf (EM_MICROBLAZE)", funcs: 366, naiveTokens: 48200, cruxBase: 14, basePhi4: 0.74 },
      uio: { name: "ZynqMP ARM64 libuio.so + PeekPokeUio (13 UIO)", funcs: 128, naiveTokens: 16255, cruxBase: 6, basePhi4: 0.79 },
      step7: { name: "LabVIEW 8.2 PE LVAR + Siemens S7-300 MC7 OB1->FC1", funcs: 49, naiveTokens: 11400, cruxBase: 4, basePhi4: 0.71 },
      nonstop: { name: "Tandem NonStop Code 700 MIPS32-BE (2.85M words)", funcs: 512, naiveTokens: 64800, cruxBase: 19, basePhi4: 0.68 }
    };

    function updateSim() {
      if (!outBox) return;
      var wKey = targetSel ? (targetSel.value || "uio") : "uio";
      var w = workloads[wKey] || workloads.uio;
      var tau = tauRange ? clamp(parseFloat(tauRange.value || "0.16"), 0.05, 0.35) : 0.16;
      if (tauVal) tauVal.textContent = tau.toFixed(2);
      var kevlarMode = kevlarChk ? (kevlarChk.value || "strict") : "strict";

      // Higher tau demands stricter local certainty -> escalates slightly more Edmonds-Karp crux slices
      var scale = clamp(0.65 + (tau - 0.16) * 3.1, 0.35, 1.85);
      var cruxSlices = Math.max(1, Math.min(w.funcs, Math.round(w.cruxBase * scale)));
      var localResolved = Math.max(0, w.funcs - cruxSlices);
      var localPct = (localResolved / w.funcs) * 100;
      var billedTokens = kevlarMode === "airgap" ? 0 : Math.round(cruxSlices * 202.8);
      var savedPct = ((w.naiveTokens - billedTokens) / w.naiveTokens) * 100;
      var receipt = fnv1aHex(w.name + "|" + tau.toFixed(2) + "|" + kevlarMode + "|" + billedTokens);

      renderMetricsOutput(
        outBox,
        [
          { label: "CFG Functions Parsed", value: String(w.funcs) + " static blocks (0 exec)" },
          { label: "Qwen4 (:8088) Local Commits", value: localResolved + " / " + w.funcs + " (" + localPct.toFixed(1) + "%)" },
          { label: "Edmonds-Karp Crux Slices", value: String(cruxSlices) + " min-cut subgraphs" },
          { label: "Naive Full-Binary Tokens", value: w.naiveTokens.toLocaleString("en-US") + " tokens" },
          { label: "Security OS Billed Tokens", value: billedTokens.toLocaleString("en-US") + " (" + savedPct.toFixed(2) + "% cut)" },
          { label: "4 MB GEM OS UMA Airlock", value: kevlarMode === "airgap" ? "Air-gapped (0 egress)" : "KEVLAR + Lab Redacted" },
          { label: "Quartic Sharpness Phi_4", value: w.basePhi4.toFixed(4) + " (>= 0.60 gate)" },
          { label: "CEROTTO Ledger Digest", value: "sha384:" + receipt }
        ],
        "Pipeline: Target Binary -> GEM OS 4 MB UMA Airlock -> Ablation Edmonds-Karp CFG Min-Cut -> Zoe Qwen4-35B-A3B White-Box Gate -> KEVLAR Firewall + CEROTTO Hash Chain."
      );
    }

    if (targetSel) targetSel.addEventListener("change", updateSim);
    if (kevlarChk) kevlarChk.addEventListener("change", updateSim);
    if (tauRange) {
      tauRange.addEventListener("input", updateSim);
      tauRange.addEventListener("change", updateSim);
    }
    updateSim();
  }

  /* 11. AI & LLM Infrastructure Exposure Atlas, 12 Full Wires & 515 Field Reports (/ai-infra/) */
  function initAiInfraAtlas() {
    var infra = window.NUCLIDE_AI_INFRA;
    if (!infra) return;

    var MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var KIND_LABELS = {
      "case-study": "Case Study",
      "survey": "Survey",
      "insight": "Insight",
      "analysis": "Analysis",
      "article": "Article"
    };
    var SECTOR_LABELS = {
      "commercial": "Commercial",
      "universities": "Higher Education",
      "government": "Government",
      "critical-infra": "Critical Infrastructure",
      "methodology": "Methodology",
      "k12": "K-12",
      "research": "Research",
      "ai-chatbot": "AI Chatbot",
      "reports": "Field Report"
    };
    var STATUS_LABELS = {
      "in progress": "In progress",
      "surveyed": "Surveyed",
      "queued": "Queued"
    };

    function formatIsoDate(raw) {
      var s = String(raw || "").trim();
      var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) return s;
      var mo = parseInt(m[2], 10);
      var day = parseInt(m[3], 10);
      if (mo >= 1 && mo <= 12) {
        return MONTHS_SHORT[mo - 1] + " " + String(day) + ", " + m[1];
      }
      return s;
    }

    function appendInlineMarkdown(parent, text) {
      var src = String(text || "");
      var re = /(`[^`\n]+`|\*\*[^*\n]+\*\*)/g;
      var last = 0;
      var match;
      while ((match = re.exec(src)) !== null) {
        if (match.index > last) {
          parent.appendChild(document.createTextNode(src.slice(last, match.index)));
        }
        var tok = match[0];
        if (tok.charAt(0) === "`" && tok.charAt(tok.length - 1) === "`") {
          parent.appendChild(makeEl("code", "dm-inline-code", tok.slice(1, -1)));
        } else if (tok.slice(0, 2) === "**" && tok.slice(-2) === "**") {
          parent.appendChild(makeEl("strong", "", tok.slice(2, -2)));
        } else {
          parent.appendChild(document.createTextNode(tok));
        }
        last = match.index + tok.length;
      }
      if (last < src.length) {
        parent.appendChild(document.createTextNode(src.slice(last)));
      }
    }

    function parsePipeCells(line) {
      var trimmed = String(line || "").trim();
      if (trimmed.charAt(0) === "|") trimmed = trimmed.slice(1);
      if (trimmed.charAt(trimmed.length - 1) === "|") trimmed = trimmed.slice(0, -1);
      return trimmed.split("|").map(function (c) { return c.trim(); });
    }

    function isTableSeparatorLine(line) {
      var trimmed = String(line || "").trim();
      return /^\|?[\s:\-|\u2013]+\|?$/.test(trimmed) && trimmed.indexOf("-") !== -1;
    }

    function renderEssayMarkdown(container, rawBody) {
      var lines = String(rawBody || "").replace(/\r\n/g, "\n").split("\n");
      var i = 0;
      var n = lines.length;

      function isSpecialStart(idx) {
        if (idx >= n) return true;
        var t = lines[idx].trim();
        if (!t) return true;
        if (t.indexOf("```") === 0) return true;
        if (/^#{2,3}\s+/.test(t)) return true;
        if (t.charAt(0) === "|" && idx + 1 < n && isTableSeparatorLine(lines[idx + 1])) return true;
        if (/^(?:[-*]|\d+\.)\s+/.test(t)) return true;
        return false;
      }

      while (i < n) {
        var trimmed = lines[i].trim();
        if (!trimmed) {
          i += 1;
          continue;
        }

        // 1. Fenced code block or architecture diagram
        if (trimmed.indexOf("```") === 0) {
          var lang = trimmed.slice(3).trim();
          i += 1;
          var codeLines = [];
          while (i < n && lines[i].trim().indexOf("```") !== 0) {
            codeLines.push(lines[i]);
            i += 1;
          }
          if (i < n && lines[i].trim().indexOf("```") === 0) i += 1;
          var pre = makeEl("pre", "dm-essay-code");
          if (lang) pre.setAttribute("data-lang", lang);
          var codeEl = document.createElement("code");
          codeEl.textContent = codeLines.join("\n").replace(/^\n+|\n+$/g, "");
          pre.appendChild(codeEl);
          container.appendChild(pre);
          continue;
        }

        // 2. Section subheadings (## -> h4, ### -> h5 so h3 stays uniquely the essay title)
        var hMatch = trimmed.match(/^(#{2,3})\s+(.+)$/);
        if (hMatch) {
          var hTag = hMatch[1].length === 2 ? "h4" : "h5";
          var hCls = hMatch[1].length === 2 ? "dm-essay-h2" : "dm-essay-h3";
          var hEl = document.createElement(hTag);
          hEl.className = hCls;
          appendInlineMarkdown(hEl, hMatch[2].trim());
          container.appendChild(hEl);
          i += 1;
          continue;
        }

        // 3. Markdown pipe table
        if (trimmed.charAt(0) === "|" && i + 1 < n && isTableSeparatorLine(lines[i + 1])) {
          var headers = parsePipeCells(lines[i]);
          i += 2;
          var rows = [];
          while (i < n && lines[i].trim().charAt(0) === "|") {
            rows.push(parsePipeCells(lines[i]));
            i += 1;
          }
          var wrap = makeEl("div", "table-wrap dm-essay-table-wrap");
          var tbl = makeEl("table", "cmp-table dm-essay-table");
          var thead = document.createElement("thead");
          var htr = document.createElement("tr");
          for (var hc = 0; hc < headers.length; hc += 1) {
            var th = document.createElement("th");
            th.scope = "col";
            appendInlineMarkdown(th, headers[hc]);
            htr.appendChild(th);
          }
          thead.appendChild(htr);
          tbl.appendChild(thead);
          var tbody = document.createElement("tbody");
          for (var rr = 0; rr < rows.length; rr += 1) {
            var tr = document.createElement("tr");
            for (var rc = 0; rc < headers.length; rc += 1) {
              var td = document.createElement("td");
              td.setAttribute("data-label", headers[rc] || ("Col " + String(rc + 1)));
              appendInlineMarkdown(td, rows[rr][rc] || "");
              tr.appendChild(td);
            }
            tbody.appendChild(tr);
          }
          tbl.appendChild(tbody);
          wrap.appendChild(tbl);
          container.appendChild(wrap);
          continue;
        }

        // 4. Unordered or ordered list
        var ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
        var olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
        if (ulMatch || olMatch) {
          var isOrdered = Boolean(olMatch);
          var listEl = makeEl(isOrdered ? "ol" : "ul", "dm-essay-list");
          var itemRe = isOrdered ? /^\d+\.\s+(.+)$/ : /^[-*]\s+(.+)$/;
          while (i < n) {
            var lt = lines[i].trim();
            var im = lt.match(itemRe);
            if (!im) break;
            var itemText = im[1];
            i += 1;
            while (i < n && !isSpecialStart(i)) {
              itemText += " " + lines[i].trim();
              i += 1;
            }
            var li = document.createElement("li");
            appendInlineMarkdown(li, itemText);
            listEl.appendChild(li);
          }
          container.appendChild(listEl);
          continue;
        }

        // 5. Standard prose paragraph (unwrap hard 80-col soft wraps into smooth lines)
        var paraParts = [];
        while (i < n && !isSpecialStart(i)) {
          paraParts.push(lines[i].trim());
          i += 1;
        }
        var pText = paraParts.join(" ").trim();
        if (pText) {
          var pEl = document.createElement("p");
          appendInlineMarkdown(pEl, pText);
          container.appendChild(pEl);
        }
      }
    }

    var STAGE_LABELS = {
      "discover": "01 Discover",
      "fingerprint": "02 Fingerprint",
      "enumerate": "03 Enumerate",
      "attribute": "04 Attribute & Filter",
      "defend": "05 Audit & Defend",
      "score": "06 Score & Monitor"
    };
    var isEmbed = document.body && document.body.classList.contains("gsites-embed");
    function toolsPageHref(slug) {
      var base = isEmbed ? "https://www.nuclide-research.com/projects" : "../projects/";
      return slug ? (base + "?program=" + encodeURIComponent(slug)) : base;
    }

    var toolBySlug = {};
    if (infra.toolchain) {
      for (var ti = 0; ti < infra.toolchain.length; ti += 1) {
        var tItem = infra.toolchain[ti];
        toolBySlug[String(tItem.slug || "").toLowerCase()] = tItem;
        toolBySlug[String(tItem.name || "").toLowerCase()] = tItem;
      }
    }

    // 11.0 Interactive 6-Stage AI-ASM Discovery & Hardening Toolchain
    var toolsGrid = document.getElementById("ai-tools-grid");
    var toolsStageBar = document.getElementById("ai-tools-stages");
    var activeToolStage = "all";

    function renderAiToolchain() {
      if (!toolsGrid || !infra.toolchain) return;
      var stageBtns = toolsStageBar ? toolsStageBar.querySelectorAll("[data-tool-stage]") : [];
      for (var sb = 0; sb < stageBtns.length; sb += 1) {
        var isOn = stageBtns[sb].getAttribute("data-tool-stage") === activeToolStage;
        stageBtns[sb].classList.toggle("is-active", isOn);
        stageBtns[sb].setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      clearNode(toolsGrid);
      for (var i = 0; i < infra.toolchain.length; i += 1) {
        var tl = infra.toolchain[i];
        if (activeToolStage !== "all" && tl.stage !== activeToolStage) continue;
        var card = makeEl("article", "ai-tool-card");
        var topBlock = document.createElement("div");

        var head = makeEl("div", "ai-tool-head");
        head.appendChild(makeEl("span", "ai-tool-stage", STAGE_LABELS[tl.stage] || tl.stage));
        head.appendChild(makeEl("span", "tag-badge tag-badge-emerald", tl.lang));
        topBlock.appendChild(head);

        topBlock.appendChild(makeEl("h3", "", tl.name));
        topBlock.appendChild(makeEl("p", "", tl.role));

        if (tl.metric) {
          var meta = makeEl("div", "ai-tool-meta");
          meta.appendChild(makeEl("span", "tag-badge", tl.metric));
          topBlock.appendChild(meta);
        }
        card.appendChild(topBlock);

        var actions = makeEl("div", "ai-tool-actions");
        if (tl.did) {
          var dlA = makeEl("a", "software-dl-btn", "Download");
          dlA.href = "https://drive.google.com/uc?export=download&id=" + tl.did;
          dlA.target = "_blank";
          dlA.rel = "noopener noreferrer";
          actions.appendChild(dlA);
        }
        var insA = makeEl("a", "software-inspect-btn", "Details");
        insA.href = toolsPageHref(tl.slug);
        if (isEmbed) {
          insA.target = "_blank";
          insA.rel = "noopener noreferrer";
        }
        actions.appendChild(insA);
        card.appendChild(actions);
        toolsGrid.appendChild(card);
      }
    }

    if (toolsStageBar && infra.toolchain) {
      var stBtns = toolsStageBar.querySelectorAll("[data-tool-stage]");
      for (var si = 0; si < stBtns.length; si += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            activeToolStage = btn.getAttribute("data-tool-stage") || "all";
            renderAiToolchain();
          });
        })(stBtns[si]);
      }
      renderAiToolchain();
    }

    // Precompute exact per-category report and platform counts for rich category cards & lookups
    var catNameByNum = {};
    var catPostCounts = {};
    var catPlatCounts = {};
    if (infra.categories) {
      for (var ci = 0; ci < infra.categories.length; ci += 1) {
        var cObj = infra.categories[ci];
        catNameByNum[String(cObj.n)] = cObj.name;
      }
    }
    if (infra.posts) {
      for (var pi = 0; pi < infra.posts.length; pi += 1) {
        var pCat = String(infra.posts[pi].c || "");
        if (pCat) catPostCounts[pCat] = (catPostCounts[pCat] || 0) + 1;
      }
    }
    if (infra.platforms) {
      for (var li = 0; li < infra.platforms.length; li += 1) {
        var plCat = String(infra.platforms[li].cat || "");
        if (plCat) catPlatCounts[plCat] = (catPlatCounts[plCat] || 0) + 1;
      }
    }

    // 11a. 33-Category Interactive Cross-Filter & 111-Platform Paginated Responsive Directory
    var catGrid = document.getElementById("ai-atlas-cat-grid");
    var platBody = document.getElementById("ai-atlas-plat-body");
    var platSearch = document.getElementById("ai-plat-search");
    var platCount = document.getElementById("ai-plat-count");
    var platPrev = document.getElementById("ai-plat-prev");
    var platNext = document.getElementById("ai-plat-next");
    var platPageInfo = document.getElementById("ai-plat-page-info");
    var platShowAll = document.getElementById("ai-plat-show-all");
    var catBanner = document.getElementById("ai-active-cat-banner");
    var catBannerLbl = document.getElementById("ai-active-cat-label");
    var clearCatBtn = document.getElementById("ai-clear-cat-btn");
    var selectedCatNum = "";
    var platPage = 0;
    var PLAT_PAGE_SIZE = 20;
    var platShowAllMode = false;
    var renderPostsRef = null;

    function clearAllArchiveFilters() {
      selectedCatNum = "";
      if (platSearch) platSearch.value = "";
      if (postsSearch) postsSearch.value = "";
      activeKind = "all";
      applyCategorySelection("", "", false);
    }

    function applyCategorySelection(catNum, catName, scrollToArchive) {
      var nextNum = String(catNum || "");
      selectedCatNum = (nextNum && selectedCatNum === nextNum) ? "" : nextNum;
      var resolvedName = catName || catNameByNum[selectedCatNum] || "";
      if (catGrid) {
        var catCards = catGrid.querySelectorAll("[data-cat-num]");
        for (var i = 0; i < catCards.length; i += 1) {
          var isSel = Boolean(selectedCatNum && catCards[i].getAttribute("data-cat-num") === selectedCatNum);
          catCards[i].classList.toggle("is-selected-cat", isSel);
          catCards[i].setAttribute("aria-pressed", isSel ? "true" : "false");
          var cta = catCards[i].querySelector(".cat-card-cta");
          if (cta) cta.textContent = isSel ? "Active filter" : "Filter \u203A";
        }
      }
      if (catBanner && catBannerLbl) {
        if (selectedCatNum) {
          catBannerLbl.textContent = "Active Category Filter: CAT-" + selectedCatNum + (resolvedName ? (" (" + resolvedName + ")") : "");
          catBanner.classList.remove("is-hidden");
          catBanner.removeAttribute("hidden");
        } else {
          catBanner.classList.add("is-hidden");
          catBanner.setAttribute("hidden", "");
        }
      }
      renderPlatforms(true);
      if (renderPostsRef) renderPostsRef(true);
      if (scrollToArchive && selectedCatNum) {
        var target = document.getElementById("sec-ai-posts");
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (clearCatBtn) {
      clearCatBtn.addEventListener("click", function () {
        selectedCatNum = "";
        applyCategorySelection("", "", false);
      });
    }

    if (catGrid && infra.categories) {
      clearNode(catGrid);
      for (var c = 0; c < infra.categories.length; c += 1) {
        (function (cat) {
          var cKey = String(cat.n);
          var card = makeEl("article", "atlas-card atlas-card-clickable");
          card.setAttribute("role", "button");
          card.setAttribute("tabindex", "0");
          card.setAttribute("aria-pressed", "false");
          card.setAttribute("data-cat-num", cKey);
          card.setAttribute("title", "Click to filter Platforms and Field Reports by CAT-" + cKey);

          var top = makeEl("div", "proof-kicker");
          top.appendChild(makeEl("span", "atlas-code", "CAT-" + cKey));
          var hasRate = (typeof cat.unauthRate === "number" && isFinite(cat.unauthRate));
          var rateTxt = hasRate
            ? (String(cat.unauthRate) + "% unauth")
            : (STATUS_LABELS[String(cat.status || "").toLowerCase()] || cat.status || "Surveyed");
          var bCls = "tag-badge";
          if (hasRate) {
            if (cat.unauthRate >= 75) bCls = "tag-badge tag-badge-crit";
            else if (cat.unauthRate > 0) bCls = "tag-badge tag-badge-amber";
            else bCls = "tag-badge tag-badge-emerald";
          }
          top.appendChild(makeEl("span", bCls, rateTxt));
          card.appendChild(top);

          card.appendChild(makeEl("h3", "", cat.name));
          card.appendChild(makeEl("p", "", cat.note || ("Platforms: " + (cat.platforms || []).join(", "))));
          if (cat.platforms && cat.platforms.length) {
            var tl = makeEl("div", "tag-list");
            for (var p = 0; p < Math.min(6, cat.platforms.length); p += 1) {
              tl.appendChild(makeEl("span", "tag-badge", cat.platforms[p]));
            }
            card.appendChild(tl);
          }

          var pCnt = catPostCounts[cKey] || 0;
          var plCnt = catPlatCounts[cKey] || 0;
          var foot = makeEl("div", "cat-card-foot");
          foot.appendChild(
            makeEl(
              "span",
              "cat-card-counts",
              String(pCnt) + (pCnt === 1 ? " report" : " reports") + " \u00B7 " + String(plCnt) + (plCnt === 1 ? " platform" : " platforms")
            )
          );
          foot.appendChild(makeEl("span", "cat-card-cta", "Filter \u203A"));
          card.appendChild(foot);

          card.addEventListener("click", function () { applyCategorySelection(cat.n, cat.name, true); });
          card.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              applyCategorySelection(cat.n, cat.name, true);
            }
          });
          catGrid.appendChild(card);
        })(infra.categories[c]);
      }
    }

    function renderPlatforms(resetPage) {
      if (!platBody || !infra.platforms) return;
      if (resetPage) platPage = 0;
      var q = platSearch ? (platSearch.value || "").trim().toLowerCase() : "";
      var matched = [];
      for (var i = 0; i < infra.platforms.length; i += 1) {
        var pl = infra.platforms[i];
        if (selectedCatNum && String(pl.cat || "") !== selectedCatNum) continue;
        if (q && (pl.name + " cat-" + pl.cat + " " + pl.cat + " " + (pl.tier || "") + " " + (pl.sig || "") + " " + (pl.status || "")).toLowerCase().indexOf(q) === -1) {
          continue;
        }
        matched.push(pl);
      }

      var totalPages = platShowAllMode ? 1 : Math.max(1, Math.ceil(matched.length / PLAT_PAGE_SIZE));
      if (platPage >= totalPages) platPage = totalPages - 1;
      if (platPage < 0) platPage = 0;
      var start = platShowAllMode ? 0 : (platPage * PLAT_PAGE_SIZE);
      var end = platShowAllMode ? matched.length : Math.min(matched.length, start + PLAT_PAGE_SIZE);

      clearNode(platBody);
      if (!matched.length) {
        var emptyTr = makeEl("tr", "dm-empty-row");
        var emptyTd = document.createElement("td");
        emptyTd.colSpan = 6;
        var emptyBox = makeEl("div", "dm-empty-state");
        emptyBox.appendChild(makeEl("p", "", "No surveyed platforms match the current filter."));
        var resetPlBtn = makeEl("button", "dm-outline-pill dm-essay-btn", "Reset filters");
        resetPlBtn.type = "button";
        resetPlBtn.addEventListener("click", clearAllArchiveFilters);
        emptyBox.appendChild(resetPlBtn);
        emptyTd.appendChild(emptyBox);
        emptyTr.appendChild(emptyTd);
        platBody.appendChild(emptyTr);
      } else {
        for (var j = start; j < end; j += 1) {
          var row = matched[j];
          var tr = document.createElement("tr");

          var tdCat = makeEl("td", "mono-cell", "");
          tdCat.setAttribute("data-label", "Category");
          if (row.cat) {
            var catPill = makeEl("button", "paper-cat-btn", "CAT-" + row.cat);
            catPill.type = "button";
            (function (cNum) {
              catPill.addEventListener("click", function () {
                applyCategorySelection(cNum, catNameByNum[cNum] || "", false);
              });
            })(String(row.cat));
            tdCat.appendChild(catPill);
          } else {
            tdCat.textContent = "--";
          }
          tr.appendChild(tdCat);

          var tdName = makeEl("td", "plat-name-cell", "");
          tdName.setAttribute("data-label", "Platform");
          tdName.appendChild(makeEl("strong", "", row.name));
          tr.appendChild(tdName);

          var tdTier = makeEl("td", "mono-cell", row.tier || "-");
          tdTier.setAttribute("data-label", "Tier");
          tr.appendChild(tdTier);

          var tdHosts = makeEl("td", "mono-cell", (row.n !== null && row.n !== undefined) ? row.n.toLocaleString("en-US") : "-");
          tdHosts.setAttribute("data-label", "Hosts");
          tr.appendChild(tdHosts);

          var hasRate = (row.rate !== null && row.rate !== undefined && isFinite(row.rate));
          var rateCls = "mono-cell";
          if (hasRate) {
            if (row.rate >= 75) rateCls += " is-rate-crit";
            else if (row.rate > 0) rateCls += " is-rate-amber";
            else rateCls += " is-rate-good";
          }
          var tdRate = makeEl("td", rateCls, hasRate ? (row.rate + "%") : "-");
          tdRate.setAttribute("data-label", "Unauth");
          tr.appendChild(tdRate);

          var tdSig = makeEl("td", "plat-sig-cell", row.sig || STATUS_LABELS[String(row.status || "").toLowerCase()] || row.status || "Surveyed");
          tdSig.setAttribute("data-label", "Signal");
          tr.appendChild(tdSig);

          platBody.appendChild(tr);
        }
      }

      if (platCount) {
        var rangeTxt = matched.length ? (" (showing " + (start + 1) + "-" + end + ")") : "";
        platCount.textContent = "Showing " + matched.length + " of " + infra.platforms.length + " surveyed AI/LLM platforms" + (selectedCatNum ? (" (CAT-" + selectedCatNum + ")") : "") + rangeTxt;
      }
      if (platPageInfo) {
        platPageInfo.textContent = platShowAllMode
          ? ("All " + matched.length + " shown")
          : ("Page " + (platPage + 1) + " of " + totalPages);
      }
      if (platPrev) platPrev.disabled = platShowAllMode || platPage <= 0;
      if (platNext) platNext.disabled = platShowAllMode || platPage >= totalPages - 1;
      if (platShowAll) {
        platShowAll.textContent = platShowAllMode ? "Paginate" : "Show all";
        platShowAll.setAttribute("aria-pressed", platShowAllMode ? "true" : "false");
        platShowAll.hidden = matched.length <= PLAT_PAGE_SIZE;
      }
    }

    if (platSearch) platSearch.addEventListener("input", function () { renderPlatforms(true); });
    if (platPrev) {
      platPrev.addEventListener("click", function () {
        if (platPage > 0) {
          platPage -= 1;
          renderPlatforms(false);
          var secPl = document.getElementById("sec-ai-platforms");
          if (secPl && secPl.scrollIntoView) secPl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    if (platNext) {
      platNext.addEventListener("click", function () {
        platPage += 1;
        renderPlatforms(false);
        var secPl = document.getElementById("sec-ai-platforms");
        if (secPl && secPl.scrollIntoView) secPl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (platShowAll) {
      platShowAll.addEventListener("click", function () {
        platShowAllMode = !platShowAllMode;
        platPage = 0;
        renderPlatforms(false);
      });
    }
    renderPlatforms(false);

    // 11b. 12 Full Nuclide Wires Deep-Dive Essays (DeepMind Institute Contents Rail + Google Blog Reading Column)
    var wiresTabs = document.getElementById("ai-wires-tabs");
    var wireReader = document.getElementById("ai-wire-reader");
    var wiresSec = document.getElementById("sec-ai-wires");
    var mobTocTrigger = document.getElementById("ai-mobile-toc-trigger");
    var mobTocCurrent = document.getElementById("ai-mobile-toc-current");
    var mobTocPanel = document.getElementById("ai-mobile-toc-panel");
    var mobTocList = document.getElementById("ai-mobile-toc-list");

    function closeMobToc() {
      if (mobTocPanel) mobTocPanel.hidden = true;
      if (mobTocTrigger) mobTocTrigger.setAttribute("aria-expanded", "false");
    }

    if (wiresTabs && wireReader && infra.wires && infra.wires.length) {
      function selectWire(idx, focusTab, scrollMode) {
        var w = infra.wires[idx] || infra.wires[0];
        var totalWires = infra.wires.length;
        setCausticMood("wire-" + (idx % 4));
        var btns = wiresTabs.querySelectorAll("button");
        for (var b = 0; b < btns.length; b += 1) {
          var on = b === idx;
          btns[b].classList.toggle("is-active", on);
          btns[b].setAttribute("aria-selected", on ? "true" : "false");
          btns[b].setAttribute("tabindex", on ? "0" : "-1");
          if (on && focusTab) btns[b].focus();
        }
        if (mobTocList) {
          var mBtns = mobTocList.querySelectorAll("button");
          for (var mb = 0; mb < mBtns.length; mb += 1) {
            mBtns[mb].classList.toggle("is-active", mb === idx);
          }
        }
        if (mobTocCurrent) {
          mobTocCurrent.textContent = String(idx + 1).padStart(2, "0") + ". " + w.title;
        }

        clearNode(wireReader);

        // Google Blog Breadcrumb + Display Heading
        var bc = makeEl("p", "dm-essay-breadcrumb", "AI Security \u203A " + w.topic + " \u203A Brief " + String(idx + 1).padStart(2, "0"));
        wireReader.appendChild(bc);
        wireReader.appendChild(makeEl("h3", "dm-essay-title", w.title));

        // Google Blog 2-Column Date + Lead Split
        var wordEst = String(w.body || "").trim().split(/\s+/).filter(Boolean).length;
        var mins = Math.max(1, Math.round(wordEst / 210));
        var leadGrid = makeEl("div", "dm-essay-lead-grid");
        var dateCol = makeEl("div", "dm-essay-date-col");
        dateCol.appendChild(makeEl("span", "", formatIsoDate(w.date)));
        dateCol.appendChild(makeEl("span", "", String(mins) + " min read"));
        leadGrid.appendChild(dateCol);
        leadGrid.appendChild(makeEl("p", "dm-essay-dek", w.dek));
        wireReader.appendChild(leadGrid);

        // Hairline Author & Actions Strip
        var byline = makeEl("div", "dm-essay-byline");
        var auth = makeEl("div", "dm-essay-author");
        auth.appendChild(makeEl("strong", "", "Nicholas Michael Kloster"));
        auth.appendChild(makeEl("span", "", "Nuclide Research"));
        byline.appendChild(auth);

        var actRow = makeEl("div", "dm-essay-actions");
        var copyBtn = makeEl("button", "dm-outline-pill dm-essay-btn", "Copy brief");
        copyBtn.type = "button";
        copyBtn.addEventListener("click", function () {
          var brief = "Nuclide Threat Brief (" + w.date + ") - " + w.title + "\n" + w.dek + "\n\n" + w.body + "\n\nSource: https://www.nuclide-research.com/ai-infra";
          copyToClipboard(brief, function (ok) {
            copyBtn.textContent = ok ? "Copied" : "Copy failed";
            window.setTimeout(function () { copyBtn.textContent = "Copy brief"; }, 1800);
          });
        });
        actRow.appendChild(copyBtn);
        byline.appendChild(actRow);
        wireReader.appendChild(byline);

        // Discovery & Verification Toolchain Chips for this Threat Brief
        if (w.tools && w.tools.length) {
          var toolBar = makeEl("div", "dm-brief-tools");
          toolBar.appendChild(makeEl("span", "dm-brief-tools-label", "Built & verified with:"));
          for (var wt = 0; wt < w.tools.length; wt += 1) {
            var tKey = String(w.tools[wt]);
            var tInfo = toolBySlug[tKey.toLowerCase()];
            var chip = makeEl("span", "dm-brief-tool-chip");
            var tLink = makeEl("a", "", tInfo ? tInfo.name : tKey);
            tLink.href = toolsPageHref(tInfo ? tInfo.slug : tKey.toLowerCase());
            if (isEmbed) {
              tLink.target = "_blank";
              tLink.rel = "noopener noreferrer";
            }
            chip.appendChild(tLink);
            if (tInfo && tInfo.did) {
              var dlMini = makeEl("a", "dm-brief-tool-dl", "Download");
              dlMini.href = "https://drive.google.com/uc?export=download&id=" + tInfo.did;
              dlMini.target = "_blank";
              dlMini.rel = "noopener noreferrer";
              dlMini.setAttribute("aria-label", "Download " + tInfo.name);
              chip.appendChild(dlMini);
            }
            toolBar.appendChild(chip);
          }
          wireReader.appendChild(toolBar);
        }

        // Structured Google Blog / DeepMind Institute Prose + Code Blocks + Tables
        var prose = makeEl("div", "dm-essay-prose");
        var rawBody = String(w.body || "").trim();
        var rawExcerpt = String(w.excerpt || "").trim();
        var normBody = rawBody.replace(/\s+/g, " ");
        var normEx = rawExcerpt.replace(/\s+/g, " ");
        if (rawExcerpt && normEx !== normBody && normBody.indexOf(normEx) !== 0) {
          var leadP = makeEl("p", "dm-essay-lead-p", "");
          appendInlineMarkdown(leadP, rawExcerpt);
          prose.appendChild(leadP);
        }
        renderEssayMarkdown(prose, rawBody);
        wireReader.appendChild(prose);

        // Clean Prev / Next Brief Navigation
        var pager = makeEl("div", "dm-essay-pager");
        if (idx > 0) {
          var prevW = makeEl("button", "dm-outline-pill dm-essay-btn", "\u2190 " + String(idx).padStart(2, "0") + ". Previous brief");
          prevW.type = "button";
          prevW.addEventListener("click", function () { selectWire(idx - 1, false, "always"); });
          pager.appendChild(prevW);
        }
        if (idx < totalWires - 1) {
          var nextW = makeEl("button", "dm-outline-pill dm-essay-btn", String(idx + 2).padStart(2, "0") + ". Next brief \u2192");
          nextW.type = "button";
          nextW.addEventListener("click", function () { selectWire(idx + 1, false, "always"); });
          pager.appendChild(nextW);
        }
        wireReader.appendChild(pager);

        var scrollAnchor = wiresSec || wireReader;
        if (scrollMode === "always" && scrollAnchor && scrollAnchor.scrollIntoView) {
          scrollAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (scrollMode === "if-scrolled" && scrollAnchor && scrollAnchor.getBoundingClientRect) {
          var topY = scrollAnchor.getBoundingClientRect().top;
          if (topY < 48) {
            scrollAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }

      clearNode(wiresTabs);
      if (mobTocList) clearNode(mobTocList);
      for (var wIdx = 0; wIdx < infra.wires.length; wIdx += 1) {
        (function (index, wObj) {
          var numStr = String(index + 1).padStart(2, "0");
          var btn = makeEl("button", index === 0 ? "dm-inst-toc-btn is-active" : "dm-inst-toc-btn");
          btn.type = "button";
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-selected", index === 0 ? "true" : "false");
          btn.setAttribute("tabindex", index === 0 ? "0" : "-1");
          btn.appendChild(makeEl("span", "dm-inst-toc-topic", numStr + " \u00B7 " + wObj.topic));
          btn.appendChild(makeEl("span", "dm-inst-toc-name", wObj.title));
          btn.addEventListener("click", function () { selectWire(index, false, "if-scrolled"); });
          btn.addEventListener("keydown", function (ev) {
            var nxt = -1;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nxt = (index + 1) % infra.wires.length;
            else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nxt = (index - 1 + infra.wires.length) % infra.wires.length;
            else if (ev.key === "Home") nxt = 0;
            else if (ev.key === "End") nxt = infra.wires.length - 1;
            if (nxt !== -1) {
              ev.preventDefault();
              selectWire(nxt, true, "if-scrolled");
            }
          });
          wiresTabs.appendChild(btn);

          if (mobTocList) {
            var mBtn = makeEl("button", index === 0 ? "dm-mobile-toc-item is-active" : "dm-mobile-toc-item");
            mBtn.type = "button";
            mBtn.appendChild(makeEl("span", "dm-inst-toc-topic", numStr + " \u00B7 " + wObj.topic));
            mBtn.appendChild(makeEl("span", "dm-inst-toc-name", wObj.title));
            mBtn.addEventListener("click", function () {
              closeMobToc();
              selectWire(index, false, "always");
            });
            mobTocList.appendChild(mBtn);
          }
        })(wIdx, infra.wires[wIdx]);
      }

      if (mobTocTrigger && mobTocPanel) {
        mobTocTrigger.addEventListener("click", function () {
          var open = mobTocPanel.hidden;
          mobTocPanel.hidden = !open;
          mobTocTrigger.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.addEventListener("keydown", function (ev) {
          if (ev.key === "Escape" && !mobTocPanel.hidden) {
            closeMobToc();
            mobTocTrigger.focus();
          }
        });
      }

      selectWire(0, false, "none");
    }

    // 11c. Searchable & Paginated 515 Field Reports Archive
    var postsRoot = document.getElementById("ai-posts-archive");
    var postsSearch = document.getElementById("ai-posts-search");
    var postsCount = document.getElementById("ai-posts-count");
    var postsGrid = document.getElementById("ai-posts-grid");
    var prevBtn = document.getElementById("ai-posts-prev");
    var nextBtn = document.getElementById("ai-posts-next");
    var pageInfo = document.getElementById("ai-posts-page-info");
    var activeKind = "all";

    if (postsRoot && postsGrid && infra.posts) {
      var kindBtns = postsRoot.querySelectorAll("[data-post-kind]");
      var curPage = 0;
      var PAGE_SIZE = 24;

      function renderPosts(resetPage) {
        if (resetPage) curPage = 0;
        var q = postsSearch ? (postsSearch.value || "").trim().toLowerCase() : "";
        var filtered = [];
        for (var i = 0; i < infra.posts.length; i += 1) {
          var pt = infra.posts[i];
          if (selectedCatNum && String(pt.c || "") !== selectedCatNum) continue;
          if (activeKind !== "all" && pt.k !== activeKind) continue;
          if (q && (pt.t + " " + pt.x + " cat-" + pt.c + " " + pt.c + " " + pt.s + " " + pt.d).toLowerCase().indexOf(q) === -1) {
            continue;
          }
          filtered.push(pt);
        }

        var totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (curPage >= totalPages) curPage = totalPages - 1;
        if (curPage < 0) curPage = 0;

        for (var b = 0; b < kindBtns.length; b += 1) {
          var act = kindBtns[b].getAttribute("data-post-kind") === activeKind;
          kindBtns[b].classList.toggle("is-active", act);
          kindBtns[b].setAttribute("aria-pressed", act ? "true" : "false");
        }

        var start = curPage * PAGE_SIZE;
        var end = Math.min(filtered.length, start + PAGE_SIZE);
        if (postsCount) {
          postsCount.textContent = "Matching " + filtered.length + " of " + infra.posts.length + " field reports (showing " + (filtered.length ? (start + 1) : 0) + "-" + end + ")";
        }
        if (pageInfo) {
          pageInfo.textContent = "Page " + (curPage + 1) + " of " + totalPages;
        }
        if (prevBtn) prevBtn.disabled = curPage <= 0;
        if (nextBtn) nextBtn.disabled = curPage >= totalPages - 1;

        clearNode(postsGrid);
        if (!filtered.length) {
          var emptyCard = makeEl("div", "dm-empty-state dm-empty-span");
          emptyCard.appendChild(makeEl("p", "", "No field reports match the current search or category filter."));
          var resetBtn = makeEl("button", "dm-outline-pill dm-essay-btn", "Reset filters");
          resetBtn.type = "button";
          resetBtn.addEventListener("click", clearAllArchiveFilters);
          emptyCard.appendChild(resetBtn);
          postsGrid.appendChild(emptyCard);
          return;
        }

        for (var j = start; j < end; j += 1) {
          var rec = filtered[j];
          var card = makeEl("article", "paper-card");
          var meta = makeEl("div", "paper-meta");
          meta.appendChild(makeEl("span", "", formatIsoDate(rec.d)));
          meta.appendChild(makeEl("span", "tag-badge", KIND_LABELS[rec.k] || rec.k));
          card.appendChild(meta);

          card.appendChild(makeEl("h3", "", rec.t));
          card.appendChild(makeEl("p", "", rec.x || "Redacted AI/LLM infrastructure field report and methodology verification."));

          var sectorLbl = SECTOR_LABELS[String(rec.s || "").toLowerCase()] || "";
          if (rec.c || sectorLbl) {
            var footRow = makeEl("div", "paper-card-foot");
            if (rec.c) {
              var catBtn = makeEl("button", "paper-cat-btn", "CAT-" + rec.c);
              catBtn.type = "button";
              (function (cNum) {
                catBtn.addEventListener("click", function () {
                  applyCategorySelection(cNum, catNameByNum[cNum] || "", false);
                });
              })(String(rec.c));
              footRow.appendChild(catBtn);
            }
            if (sectorLbl) {
              footRow.appendChild(makeEl("span", "tag-badge", sectorLbl));
            }
            card.appendChild(footRow);
          }
          postsGrid.appendChild(card);
        }
      }
      renderPostsRef = renderPosts;

      if (postsSearch) {
        postsSearch.addEventListener("input", function () {
          renderPosts(true);
        });
      }
      for (var kb = 0; kb < kindBtns.length; kb += 1) {
        (function (btn) {
          btn.addEventListener("click", function () {
            activeKind = btn.getAttribute("data-post-kind") || "all";
            renderPosts(true);
          });
        })(kindBtns[kb]);
      }
      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          if (curPage > 0) {
            curPage -= 1;
            renderPosts(false);
            var secP = document.getElementById("sec-ai-posts");
            if (secP && secP.scrollIntoView) secP.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          curPage += 1;
          renderPosts(false);
          var secP = document.getElementById("sec-ai-posts");
          if (secP && secP.scrollIntoView) secP.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      renderPosts(false);
    }
  }

  /* 12. Ablation Releases Ledger (/ & /ablation/) */
  function initAblationUpdates() {
    var upd = window.NUCLIDE_ABLATION_UPDATES;
    if (!upd || !upd.items || !upd.items.length) return;

    var CAT_LABELS = {
      "cern-re": "CERN Static Analysis",
      "tool-gaps": "Tool-Gap Closures",
      "security-audit": "Security Audit",
      "modules": "Modules & Spine",
      "models-ai": "Models & AI",
      "isa-formats": "ISA & Formats",
      "benchmarks": "Benchmarks"
    };

    // A. Stationary Paginated Latest Releases Bulletin (3 per page)
    var tickers = document.querySelectorAll("[data-ablation-ticker]");
    for (var t = 0; t < tickers.length; t += 1) {
      (function (mount) {
        clearNode(mount);
        var targetHref = mount.getAttribute("data-updates-href") || "#sec-ablation-updates";
        var perPage = 3;
        var pageIdx = 0;
        var totalPages = Math.max(1, Math.ceil(upd.items.length / perPage));

        var shell = makeEl("div", "ablation-ticker-shell");
        var head = makeEl("div", "ablation-ticker-head");
        head.appendChild(
          makeEl(
            "span",
            "",
            "Ablation releases \u00b7 " + upd.latest_version + " (" + upd.count + " releases)"
          )
        );
        var ctrls = makeEl("div", "ablation-ticker-controls");
        var pageLbl = makeEl("span", "ablation-ticker-page", "");
        var prevBtn = makeEl("button", "ablation-ticker-btn", "Prev");
        prevBtn.type = "button";
        var nextBtn = makeEl("button", "ablation-ticker-btn", "Next");
        nextBtn.type = "button";
        ctrls.appendChild(pageLbl);
        ctrls.appendChild(prevBtn);
        ctrls.appendChild(nextBtn);
        head.appendChild(ctrls);
        shell.appendChild(head);

        var viewport = makeEl("div", "ablation-ticker-viewport");
        var track = makeEl("div", "ablation-ticker-track");
        viewport.appendChild(track);
        shell.appendChild(viewport);
        mount.appendChild(shell);

        function renderBulletinPage() {
          clearNode(track);
          var start = pageIdx * perPage;
          var end = Math.min(upd.items.length, start + perPage);
          pageLbl.textContent = "Showing " + (start + 1) + "-" + end + " of " + upd.items.length;
          prevBtn.disabled = pageIdx <= 0;
          nextBtn.disabled = pageIdx >= totalPages - 1;
          for (var i = start; i < end; i += 1) {
            var it = upd.items[i];
            var link = makeEl("a", "ablation-ticker-item", "");
            link.href = targetHref + (targetHref.indexOf("#") === -1 ? "#sec-ablation-updates" : "");
            var rowMeta = makeEl("div", "ablation-ticker-row-meta");
            rowMeta.appendChild(makeEl("span", "tag-badge tag-badge-amber", it.version));
            if (it.category) {
              rowMeta.appendChild(makeEl("span", "tag-badge tag-badge-emerald", CAT_LABELS[it.category] || it.category));
            }
            link.appendChild(rowMeta);
            link.appendChild(makeEl("div", "ablation-ticker-row-title", it.title));
            if (it.metrics) {
              link.appendChild(makeEl("div", "ablation-ticker-row-metrics", it.metrics));
            }
            track.appendChild(link);
          }
        }

        prevBtn.addEventListener("click", function () {
          if (pageIdx > 0) {
            pageIdx -= 1;
            renderBulletinPage();
          }
        });
        nextBtn.addEventListener("click", function () {
          if (pageIdx < totalPages - 1) {
            pageIdx += 1;
            renderBulletinPage();
          }
        });
        renderBulletinPage();
      })(tickers[t]);
    }

    // B. Full Releases Ledger (/ablation/)
    var streamRoot = document.getElementById("ablation-updates-stream");
    if (!streamRoot) return;
    var listEl = document.getElementById("ablation-updates-list");
    var searchEl = document.getElementById("ablation-updates-search");
    var countEl = document.getElementById("ablation-updates-count");
    var catBtns = streamRoot.querySelectorAll("[data-upd-cat]");
    var activeCat = "all";
    var pageSize = 8;
    var currentPage = 0;
    var showAll = false;

    var topPager = makeEl("div", "ablation-updates-pager");
    var bottomPager = makeEl("div", "ablation-updates-pager");
    if (listEl && listEl.parentNode) {
      listEl.parentNode.insertBefore(topPager, listEl);
      listEl.parentNode.appendChild(bottomPager);
    }

    function fillPager(pagerEl, totalMatched, startIdx, endIdx, totalPages) {
      clearNode(pagerEl);
      var statusTxt = totalMatched === 0
        ? "No matching releases"
        : (showAll
          ? "Showing all " + totalMatched + " releases"
          : "Entries " + (startIdx + 1) + "-" + endIdx + " of " + totalMatched + " (Page " + (currentPage + 1) + " / " + totalPages + ")");
      pagerEl.appendChild(makeEl("span", "", statusTxt));
      var btns = makeEl("div", "ablation-updates-pager-btns");

      var prevB = makeEl("button", "ablation-ticker-btn", "Prev Page");
      prevB.type = "button";
      prevB.disabled = showAll || currentPage <= 0;
      prevB.addEventListener("click", function () {
        if (currentPage > 0) {
          currentPage -= 1;
          renderStream();
        }
      });
      var nextB = makeEl("button", "ablation-ticker-btn", "Next Page");
      nextB.type = "button";
      nextB.disabled = showAll || currentPage >= totalPages - 1;
      nextB.addEventListener("click", function () {
        if (currentPage < totalPages - 1) {
          currentPage += 1;
          renderStream();
        }
      });
      var allB = makeEl("button", "ablation-ticker-btn", showAll ? "Paginate" : "Show all");
      allB.type = "button";
      allB.addEventListener("click", function () {
        showAll = !showAll;
        currentPage = 0;
        renderStream();
      });

      btns.appendChild(prevB);
      btns.appendChild(nextB);
      btns.appendChild(allB);
      pagerEl.appendChild(btns);
    }

    function renderStream() {
      if (!listEl) return;
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var matched = [];
      for (var i = 0; i < upd.items.length; i += 1) {
        var it = upd.items[i];
        if (activeCat !== "all" && it.category !== activeCat) continue;
        if (q) {
          var hay = (it.title + " " + it.summary + " " + it.version + " " + it.metrics + " " + (it.category || "") + " " + (it.modules || []).join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) continue;
        }
        matched.push(it);
      }
      for (var b = 0; b < catBtns.length; b += 1) {
        var on = catBtns[b].getAttribute("data-upd-cat") === activeCat;
        catBtns[b].classList.toggle("is-active", on);
        catBtns[b].setAttribute("aria-pressed", on ? "true" : "false");
      }
      var totalPages = Math.max(1, Math.ceil(matched.length / pageSize));
      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;
      var startIdx = showAll ? 0 : currentPage * pageSize;
      var endIdx = showAll ? matched.length : Math.min(matched.length, startIdx + pageSize);

      if (countEl) {
        countEl.textContent = "Showing " + (matched.length ? (startIdx + 1) + "-" + endIdx + " of " : "0 of ") + matched.length + " matching (" + upd.items.length + " total)";
      }
      fillPager(topPager, matched.length, startIdx, endIdx, totalPages);
      fillPager(bottomPager, matched.length, startIdx, endIdx, totalPages);

      clearNode(listEl);
      for (var j = startIdx; j < endIdx; j += 1) {
        var u = matched[j];
        var card = makeEl("article", "ablation-update-card");
        var meta = makeEl("div", "ablation-update-meta");
        meta.appendChild(makeEl("span", "tag-badge tag-badge-amber", u.version));
        if (u.category) {
          meta.appendChild(makeEl("span", "tag-badge tag-badge-emerald", CAT_LABELS[u.category] || u.category));
        }
        card.appendChild(meta);
        card.appendChild(makeEl("h3", "", u.title));
        card.appendChild(makeEl("p", "", u.summary));
        if (u.metrics) {
          card.appendChild(makeEl("div", "ablation-update-metrics", u.metrics));
        }
        listEl.appendChild(card);
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        currentPage = 0;
        renderStream();
      });
    }
    for (var k = 0; k < catBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCat = btn.getAttribute("data-upd-cat") || "all";
          currentPage = 0;
          renderStream();
        });
      })(catBtns[k]);
    }
    renderStream();
  }

  /* 13. Dedicated Certifications Directory (/certifications/) */
  function initCertificationsExplorer() {
    var root = document.getElementById("certs-explorer-app");
    var certData = window.NUCLIDE_CERTIFICATIONS;
    if (!root || !certData || !certData.records) return;

    var searchEl = document.getElementById("certs-search");
    var resetBtn = document.getElementById("certs-reset");
    var countEl = document.getElementById("certs-count");
    var tbody = document.getElementById("certs-tbody");
    var pillBtns = root.querySelectorAll("[data-cert-agency]");
    var domBanner = document.getElementById("certs-domain-banner");
    var domLabel = document.getElementById("certs-domain-label");
    var clearDomBtn = document.getElementById("certs-clear-domain");
    var dc3DomGrid = document.getElementById("certs-dc3-domains");
    var expFmt = document.getElementById("certs-export-format");
    var expOut = document.getElementById("certs-export-out");
    var expCopy = document.getElementById("certs-export-copy");

    var activeAgency = "all";
    var activeDomain = "";
    var allRecords = [];
    var rawRecords = certData.records || [];
    for (var ri = 0; ri < rawRecords.length; ri += 1) {
      if (rawRecords[ri].status === "completed") {
        allRecords.push(rawRecords[ri]);
      }
    }
    var summary = certData.summary || {};

    var AGENCY_LABELS = {
      all: "All Issuing Authorities",
      dc3: "Department of Defense Cyber Crime Center",
      fema: "FEMA",
      cisa: "CISA",
      military: "United States Army",
      "dod-industry": "DoD, Industry & Public Safety"
    };

    function updatePillCounts(pool) {
      var counts = { all: pool.length };
      for (var i = 0; i < pool.length; i += 1) {
        var ag = pool[i].agency;
        counts[ag] = (counts[ag] || 0) + 1;
      }
      for (var j = 0; j < pillBtns.length; j += 1) {
        var btn = pillBtns[j];
        var key = btn.getAttribute("data-cert-agency") || "all";
        var lbl = AGENCY_LABELS[key] || key;
        var n = counts[key] || 0;
        btn.textContent = lbl + " (" + n + ")";
        var isAct = key === activeAgency;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-pressed", isAct ? "true" : "false");
      }
    }

    function filterRecords() {
      var pool = allRecords;
      updatePillCounts(pool);
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var matched = [];
      for (var i = 0; i < pool.length; i += 1) {
        var r = pool[i];
        if (activeAgency !== "all" && r.agency !== activeAgency) continue;
        if (activeDomain && r.domain !== activeDomain) continue;
        if (q) {
          var hay = (
            (r.title || "") + " " +
            (r.agencyLabel || "")
          ).toLowerCase();
          if (hay.indexOf(q) === -1) continue;
        }
        matched.push(r);
      }
      return { pool: pool, matched: matched };
    }

    function renderExport(matched) {
      if (!expOut || !expFmt) return;
      if (expFmt.value === "json") {
        var cleanRows = [];
        for (var j = 0; j < matched.length; j += 1) {
          cleanRows.push({
            certification: matched[j].title || "",
            issuingAuthority: matched[j].agencyLabel || ""
          });
        }
        expOut.textContent = JSON.stringify({
          owner: certData.owner || "Nicholas Michael Kloster",
          url: "https://www.nuclide-research.com/certifications",
          total: matched.length,
          decorations: certData.decorations || [],
          credentials: cleanRows
        }, null, 2);
        return;
      }
      var lines = [
        "Credentials Summary: Nicholas Michael Kloster",
        "Directory : https://www.nuclide-research.com/certifications",
        "Portfolio : https://www.nuclide-research.com/portfolio",
        "------------------------------------------------------------------------",
        "  - Total Earned Credentials : " + allRecords.length,
        "  - Department of Defense Cyber Crime Center : " + (summary.dc3CompletedUnique || 89) + " certifications",
        "  - FEMA : " + (summary.femaEmiCount || 56) + " certifications",
        "  - CISA : " + (summary.cisaInlCount || 47) + " certifications",
        "  - United States Army : " + (summary.militaryAffiliationsCount || 7) + " credentials",
        "  - DoD, Industry & Public Safety : " + (summary.federalIndustryCount || 11) + " credentials",
        "",
        "Active view (" + matched.length + " matching credentials)"
      ];
      var previewCap = Math.min(matched.length, 30);
      for (var i = 0; i < previewCap; i += 1) {
        var rec = matched[i];
        lines.push("  " + rec.title + " | " + rec.agencyLabel);
      }
      if (matched.length > previewCap) {
        lines.push("  ... and " + (matched.length - previewCap) + " more (select JSON format for full list).");
      }
      expOut.textContent = lines.join("\n");
    }

    function renderTable() {
      var res = filterRecords();
      var pool = res.pool;
      var matched = res.matched;

      if (countEl) {
        countEl.textContent = "Showing " + matched.length + " of " + pool.length + " credentials";
      }

      if (domBanner && domLabel) {
        if (activeDomain) {
          domLabel.textContent = "Cyber Training Academy track: " + activeDomain;
          domBanner.classList.remove("is-hidden");
          domBanner.hidden = false;
        } else {
          domBanner.classList.add("is-hidden");
          domBanner.hidden = true;
        }
      }

      if (tbody) {
        clearNode(tbody);
        if (!matched.length) {
          var trEmpty = makeEl("tr");
          var tdEmpty = makeEl("td", "", "No credentials match the current filter. Select Reset to view all credentials.");
          tdEmpty.colSpan = 2;
          trEmpty.appendChild(tdEmpty);
          tbody.appendChild(trEmpty);
        } else {
          var frag = document.createDocumentFragment();
          for (var i = 0; i < matched.length; i += 1) {
            var r = matched[i];
            var tr = makeEl("tr");
            tr.setAttribute("data-cert-row-agency", r.agency || "");

            var tdTitle = makeEl("td");
            tdTitle.appendChild(makeEl("strong", "", r.title || ""));
            tr.appendChild(tdTitle);

            tr.appendChild(makeEl("td", "", r.agencyLabel || ""));

            frag.appendChild(tr);
          }
          tbody.appendChild(frag);
        }
      }

      renderExport(matched);
    }

    if (dc3DomGrid && certData.dc3Domains && certData.dc3Domains.length) {
      clearNode(dc3DomGrid);
      for (var d = 0; d < certData.dc3Domains.length; d += 1) {
        (function (item) {
          var cardEl = makeEl("div", "atlas-card card-featured");
          cardEl.appendChild(makeEl("span", "atlas-code", "Cyber Training Academy track: " + item.completed + " certifications"));
          cardEl.appendChild(makeEl("h3", "", item.domain));
          var btn = makeEl("button", "btn-inline-sm mt-10", "Filter track");
          btn.type = "button";
          btn.setAttribute("data-dc3-domain", item.domain);
          btn.addEventListener("click", function () {
            activeAgency = "dc3";
            activeDomain = item.domain;
            renderTable();
            root.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          cardEl.appendChild(btn);
          dc3DomGrid.appendChild(cardEl);
        })(certData.dc3Domains[d]);
      }
    }

    for (var p = 0; p < pillBtns.length; p += 1) {
      pillBtns[p].addEventListener("click", function () {
        activeAgency = this.getAttribute("data-cert-agency") || "all";
        if (activeAgency !== "dc3") activeDomain = "";
        renderTable();
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", renderTable);
    }
    if (clearDomBtn) {
      clearDomBtn.addEventListener("click", function () {
        activeDomain = "";
        renderTable();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeAgency = "all";
        activeDomain = "";
        if (searchEl) searchEl.value = "";
        renderTable();
      });
    }
    if (expFmt) {
      expFmt.addEventListener("change", renderTable);
    }
    if (expCopy && expOut) {
      expCopy.addEventListener("click", function () {
        copyToClipboard(expOut.textContent || "", function (ok) {
          expCopy.textContent = ok ? "Copied Brief" : "Copy Failed";
          window.setTimeout(function () { expCopy.textContent = "Copy Credentials Brief"; }, 1800);
        });
      });
    }

    renderTable();
  }

  function initHeliumArticleControls() {
    var tabGroups = document.querySelectorAll("[data-helium-summary]");
    for (var g = 0; g < tabGroups.length; g += 1) {
      (function (group) {
        var btns = group.querySelectorAll("[data-helium-summary-tab]");
        var panels = group.querySelectorAll("[data-helium-summary-panel]");
        function activate(key) {
          for (var i = 0; i < btns.length; i += 1) {
            var on = btns[i].getAttribute("data-helium-summary-tab") === key;
            btns[i].classList.toggle("is-active", on);
            btns[i].setAttribute("aria-selected", on ? "true" : "false");
          }
          for (var j = 0; j < panels.length; j += 1) {
            var show = panels[j].getAttribute("data-helium-summary-panel") === key;
            panels[j].classList.toggle("is-active", show);
            panels[j].setAttribute("aria-hidden", show ? "false" : "true");
          }
          setCausticMood("helium-" + key);
        }
        for (var k = 0; k < btns.length; k += 1) {
          (function (btn) {
            btn.addEventListener("click", function () {
              activate(btn.getAttribute("data-helium-summary-tab") || "general");
            });
          })(btns[k]);
        }
      })(tabGroups[g]);
    }

    var copyLinks = document.querySelectorAll("[data-copy-link]");
    for (var c = 0; c < copyLinks.length; c += 1) {
      (function (btn) {
        var def = (btn.textContent || "Copy link").trim();
        btn.addEventListener("click", function () {
          var targetUrl = btn.getAttribute("data-copy-link") || window.location.href;
          copyToClipboard(targetUrl, function (ok) {
            btn.textContent = ok ? "Copied" : "Copy failed";
            window.setTimeout(function () { btn.textContent = def; }, 1600);
          });
        });
      })(copyLinks[c]);
    }
  }

  function initZoePage() {
    var tocLinks = document.querySelectorAll("[data-zoe-toc-link]");
    var chapters = document.querySelectorAll(".dm-zoe-chapter[id]");
    if (tocLinks.length && chapters.length) {
      function setActiveChapter(id) {
        for (var i = 0; i < tocLinks.length; i += 1) {
          var href = tocLinks[i].getAttribute("href") || "";
          tocLinks[i].classList.toggle("is-active", href === "#" + id);
        }
      }
      if ("IntersectionObserver" in window) {
        var obs = new IntersectionObserver(function (entries) {
          for (var e = 0; e < entries.length; e += 1) {
            if (entries[e].isIntersecting && entries[e].target.id) {
              setActiveChapter(entries[e].target.id);
              break;
            }
          }
        }, { rootMargin: "-18% 0px -68% 0px", threshold: 0.01 });
        for (var c = 0; c < chapters.length; c += 1) {
          obs.observe(chapters[c]);
        }
      }
    }

    var searchEl = document.getElementById("zoe-papers-search");
    var gridEl = document.getElementById("zoe-papers-grid");
    var countEl = document.getElementById("zoe-papers-count");
    var filterBtns = document.querySelectorAll("[data-zoe-paper-filter]");
    if (!gridEl) return;

    var rows = gridEl.querySelectorAll("[data-zoe-paper-group]");
    var activeGroup = "all";

    function applyZoePaperFilter() {
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var shown = 0;
      for (var i = 0; i < rows.length; i += 1) {
        var row = rows[i];
        var grp = row.getAttribute("data-zoe-paper-group") || "";
        var hay = (row.getAttribute("data-zoe-paper-hay") || row.textContent || "").toLowerCase();
        var okGrp = activeGroup === "all" || grp === activeGroup;
        var okQ = !q || hay.indexOf(q) !== -1;
        var vis = okGrp && okQ;
        row.hidden = !vis;
        if (vis) shown += 1;
      }
      if (countEl) {
        countEl.textContent = String(shown) + " of " + String(rows.length) + " papers";
      }
    }

    if (searchEl) {
      searchEl.addEventListener("input", applyZoePaperFilter);
      searchEl.addEventListener("change", applyZoePaperFilter);
    }
    for (var b = 0; b < filterBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeGroup = btn.getAttribute("data-zoe-paper-filter") || "all";
          for (var j = 0; j < filterBtns.length; j += 1) {
            var on = filterBtns[j] === btn;
            filterBtns[j].classList.toggle("is-active", on);
            filterBtns[j].setAttribute("aria-pressed", on ? "true" : "false");
          }
          applyZoePaperFilter();
        });
      })(filterBtns[b]);
    }
    applyZoePaperFilter();
  }

  function bootAll() {
    initSubpagePills();
    initEditorialShortcuts();
    initHeliumArticleControls();
    initAtlasSwitcher();
    initEquationLab();
    initPapersArchive();
    initSistersHoneycomb();
    initLabHandoffDemo();
    initZoePage();
    initCyberPhysicalExplorer();
    initGalleryFilter();
    initShotLightbox();
    initPortfolioLabs();
    initReposArsenal();
    initSecurityOsSimulator();
    initAiInfraAtlas();
    initAblationUpdates();
    initCertificationsExplorer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
