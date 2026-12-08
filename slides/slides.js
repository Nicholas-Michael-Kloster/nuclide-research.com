(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var manifest = null;
  var activeDeckIndex = 0;
  var activeSlideIndex = 0;
  var revealedCount = 0;
  var bandpassFloor = 0.06;
  var bandpassCeiling = 0.22;
  var activeTrajectoryStep = 0;
  var userLockedAura = false;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        var k = keys[i];
        node.setAttribute(k, String(attrs[k]));
      }
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function clearNode(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function clampWords(rawText, maxChars) {
    var clean = String(rawText || "").replace(/\s+/g, " ").trim();
    if (clean.length <= maxChars) {
      return clean;
    }
    var cut = clean.slice(0, Math.max(1, maxChars - 3));
    var lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > Math.floor(maxChars * 0.55)) {
      cut = cut.slice(0, lastSpace);
    }
    return cut.replace(/[,:;.\s]+$/, "") + "...";
  }

  function wrapWordsTwoLines(rawText, maxLineChars) {
    var clean = String(rawText || "").replace(/\s+/g, " ").trim();
    if (!clean) {
      return [];
    }
    if (clean.length <= maxLineChars) {
      return [clean];
    }
    var words = clean.split(" ");
    var line1 = "";
    var idx = 0;
    while (idx < words.length) {
      var candidate = line1 ? line1 + " " + words[idx] : words[idx];
      if (candidate.length <= maxLineChars || !line1) {
        line1 = candidate;
        idx += 1;
      } else {
        break;
      }
    }
    var rest = words.slice(idx).join(" ");
    if (!rest) {
      return [clampWords(line1, maxLineChars)];
    }
    return [line1, clampWords(rest, maxLineChars)];
  }

  function applyTheme(theme) {
    var next = theme === "vellum" ? "vellum" : "nocturnal";
    if (window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
      return window.ZoeTheme.apply(next);
    }
    document.body.setAttribute("data-theme", next);
    var btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.textContent = next === "vellum" ? "Dark" : "Light";
      btn.setAttribute("aria-pressed", next === "nocturnal" ? "true" : "false");
    }
    return next;
  }

  function getStoredUserAura() {
    var allowed = ["ruby", "aqua", "gold", "mint", "orchid", "rose"];
    try {
      if (window && window.localStorage) {
        var saved = window.localStorage.getItem("zoe_folio_aura");
        if (saved && allowed.indexOf(saved) >= 0) {
          return saved;
        }
      }
    } catch (_err) {
      /* Storage unavailable */
    }
    return null;
  }

  function resolveDeckAura(deck, index) {
    if (index === 0) {
      return "aqua";
    }
    var allowed = ["ruby", "aqua", "gold", "mint", "orchid", "rose"];
    var token = deck && deck.accent_token ? String(deck.accent_token) : "aqua";
    return allowed.indexOf(token) >= 0 ? token : "aqua";
  }

  function applyAura(aura, persist) {
    var allowed = ["ruby", "aqua", "gold", "mint", "orchid", "rose"];
    var next = allowed.indexOf(aura) >= 0 ? aura : "aqua";
    if (persist && window.ZoeTheme && typeof window.ZoeTheme.applyAura === "function") {
      window.ZoeTheme.applyAura(next);
      return;
    }
    if (!persist && window.ZoeTheme && typeof window.ZoeTheme.syncAura === "function") {
      window.ZoeTheme.syncAura(next);
      return;
    }
    document.body.setAttribute("data-aura", next);
    var buttons = document.querySelectorAll("[data-aura-pick]");
    for (var i = 0; i < buttons.length; i += 1) {
      var b = buttons[i];
      var match = b.getAttribute("data-aura-pick") === next;
      b.classList.toggle("is-active", match);
      b.setAttribute("aria-pressed", match ? "true" : "false");
    }
  }

  function bindThemeAndAura() {
    var storedAura = getStoredUserAura();
    if (storedAura) {
      userLockedAura = true;
      applyAura(storedAura, false);
    } else {
      userLockedAura = false;
      applyAura("aqua", false);
    }

    var themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      if (window.ZoeTheme && typeof window.ZoeTheme.bind === "function") {
        window.ZoeTheme.bind(themeBtn);
      } else if (themeBtn.getAttribute("data-theme-bound") !== "1") {
        themeBtn.setAttribute("data-theme-bound", "1");
        themeBtn.addEventListener("click", function () {
          var cur = document.body.getAttribute("data-theme") || "nocturnal";
          applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
        });
      }
    }
    var auraBtns = document.querySelectorAll("[data-aura-pick]");
    for (var i = 0; i < auraBtns.length; i += 1) {
      auraBtns[i].addEventListener("click", function () {
        userLockedAura = true;
        applyAura(this.getAttribute("data-aura-pick"), true);
      });
    }
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("zoe-aura-change", function () {
        userLockedAura = true;
      });
    }
  }

  function jumpToDeckSlug(slug) {
    if (!manifest || !manifest.decks) {
      return;
    }
    for (var i = 0; i < manifest.decks.length; i += 1) {
      if (manifest.decks[i].slug === slug || manifest.decks[i].area_id === slug) {
        selectDeck(i);
        return;
      }
    }
  }

  function renderBandpassDiagram(diag, controlsEl, svgHost, statusEl) {
    clearNode(controlsEl);
    clearNode(svgHost);

    var floorDown = el("button", "sd-btn sd-btn-quiet", "Floor -0.02");
    var floorUp = el("button", "sd-btn sd-btn-quiet", "Floor +0.02");
    var ceilDown = el("button", "sd-btn sd-btn-quiet", "Ceiling -0.02");
    var ceilUp = el("button", "sd-btn sd-btn-quiet", "Ceiling +0.02");
    var resetBtn = el("button", "sd-btn sd-btn-ghost", "Reset Window");

    floorDown.type = "button";
    floorUp.type = "button";
    ceilDown.type = "button";
    ceilUp.type = "button";
    resetBtn.type = "button";

    floorDown.addEventListener("click", function () {
      bandpassFloor = Math.max(0.02, Number((bandpassFloor - 0.02).toFixed(2)));
      if (bandpassFloor >= bandpassCeiling) {
        bandpassFloor = Number((bandpassCeiling - 0.02).toFixed(2));
      }
      renderBandpassDiagram(diag, controlsEl, svgHost, statusEl);
    });
    floorUp.addEventListener("click", function () {
      bandpassFloor = Math.min(Number((bandpassCeiling - 0.02).toFixed(2)), Number((bandpassFloor + 0.02).toFixed(2)));
      renderBandpassDiagram(diag, controlsEl, svgHost, statusEl);
    });
    ceilDown.addEventListener("click", function () {
      bandpassCeiling = Math.max(Number((bandpassFloor + 0.02).toFixed(2)), Number((bandpassCeiling - 0.02).toFixed(2)));
      renderBandpassDiagram(diag, controlsEl, svgHost, statusEl);
    });
    ceilUp.addEventListener("click", function () {
      bandpassCeiling = Math.min(0.24, Number((bandpassCeiling + 0.02).toFixed(2)));
      renderBandpassDiagram(diag, controlsEl, svgHost, statusEl);
    });
    resetBtn.addEventListener("click", function () {
      bandpassFloor = Number(diag.floor_default || 0.06);
      bandpassCeiling = Number(diag.ceiling_default || 0.22);
      renderBandpassDiagram(diag, controlsEl, svgHost, statusEl);
    });

    controlsEl.appendChild(floorDown);
    controlsEl.appendChild(floorUp);
    controlsEl.appendChild(ceilDown);
    controlsEl.appendChild(ceilUp);
    controlsEl.appendChild(resetBtn);

    var svg = svgEl("svg", {
      viewBox: "0 0 640 320",
      class: "sd-svg-root",
      role: "img",
      "aria-label": "Mesoscopic bandpass threshold chart"
    });
    svg.appendChild(svgEl("rect", { x: 4, y: 4, width: 632, height: 312, rx: 10, class: "sd-svg-bg" }));
    svg.appendChild(svgEl("text", { x: 20, y: 28, class: "sd-svg-accent-text" },
      "BANDPASS WINDOW | FLOOR " + bandpassFloor.toFixed(2) + " | CEILING " + bandpassCeiling.toFixed(2)));

    var chartX = 210;
    var chartW = 340;
    var maxScale = 0.25;
    var bars = diag.bars || [];
    var snapKey = bandpassFloor.toFixed(2) + "_" + bandpassCeiling.toFixed(2);
    var snap = (diag.snapshots && diag.snapshots[snapKey]) ? diag.snapshots[snapKey] : null;
    var surviving = snap ? Number(snap.surviving) : bars.length;
    var capped = snap ? Number(snap.capped) : 0;
    var windowMass = snap ? Number(snap.mass) : 0.52;
    var tailLeakPct = snap ? Number(snap.tail_leak_pct) : 0.0;

    var floorX = chartX + (bandpassFloor / maxScale) * chartW;
    var ceilX = chartX + (bandpassCeiling / maxScale) * chartW;

    for (var i = 0; i < bars.length; i += 1) {
      var bar = bars[i];
      var y = 48 + i * 31;
      var w = Number(bar.weight || 0);
      var inWindow = w > bandpassFloor;
      var isCapped = w > bandpassCeiling;

      var labelShort = String(bar.short_label || bar.label || "");
      svg.appendChild(svgEl("text", { x: 20, y: y + 15, class: "sd-svg-text" }, labelShort));
      svg.appendChild(svgEl("rect", { x: chartX, y: y + 2, width: chartW, height: 18, rx: 4, class: "sd-svg-track" }));

      var barW = Math.max(4, Math.min(chartW, (w / maxScale) * chartW));
      var barCls = !inWindow ? "sd-svg-bar-muted" : (isCapped ? "sd-svg-bar-warn" : "sd-svg-bar-ok");
      var barNode = svgEl("rect", { x: chartX, y: y + 2, width: barW, height: 18, rx: 4, class: barCls });
      (function (targetId) {
        barNode.addEventListener("click", function () {
          jumpToDeckSlug(targetId);
        });
      }(bar.id));
      svg.appendChild(barNode);

      svg.appendChild(svgEl("text", { x: chartX + chartW + 10, y: y + 15, class: "sd-svg-subtext" }, w.toFixed(3)));
    }

    svg.appendChild(svgEl("line", { x1: floorX, y1: 42, x2: floorX, y2: 298, class: "sd-svg-line-floor" }));
    svg.appendChild(svgEl("text", { x: floorX - 18, y: 309, class: "sd-svg-subtext" }, "Floor"));
    svg.appendChild(svgEl("line", { x1: ceilX, y1: 42, x2: ceilX, y2: 298, class: "sd-svg-line-ceiling" }));
    svg.appendChild(svgEl("text", { x: ceilX - 22, y: 309, class: "sd-svg-subtext" }, "Ceiling"));

    svgHost.appendChild(svg);
    statusEl.textContent = "Surviving: " + surviving + "/" + bars.length +
      " | Capped: " + capped +
      " | Window Coverage: " + windowMass.toFixed(4) +
      " | Tail Leak: " + tailLeakPct.toFixed(1) + "% (click any bar to open deck)";
  }

  function renderTrajectoryDiagram(diag, controlsEl, svgHost, statusEl) {
    clearNode(controlsEl);
    clearNode(svgHost);
    var steps = diag.steps || [];
    if (activeTrajectoryStep >= steps.length) {
      activeTrajectoryStep = 0;
    }

    for (var i = 0; i < steps.length; i += 1) {
      var st = steps[i];
      var btn = el("button", "sd-btn sd-btn-quiet", "Step " + st.step);
      btn.type = "button";
      if (i === activeTrajectoryStep) {
        btn.classList.add("is-active");
      }
      (function (idx) {
        btn.addEventListener("click", function () {
          activeTrajectoryStep = idx;
          renderTrajectoryDiagram(diag, controlsEl, svgHost, statusEl);
        });
      }(i));
      controlsEl.appendChild(btn);
    }

    var svg = svgEl("svg", {
      viewBox: "0 0 640 300",
      class: "sd-svg-root",
      role: "img",
      "aria-label": "Diverge to Crystallize closed-loop trajectory"
    });
    svg.appendChild(svgEl("rect", { x: 4, y: 4, width: 632, height: 292, rx: 10, class: "sd-svg-bg" }));
    svg.appendChild(svgEl("text", { x: 20, y: 28, class: "sd-svg-accent-text" },
      "CLOSED-LOOP TRAJECTORY | BRIDGE STEP " + diag.t_bridge + " | HORIZON " + diag.t_horizon));

    var n = Math.max(1, steps.length);
    var gap = 10;
    var cardW = Math.floor((600 - gap * (n - 1)) / n);
    var pts = [];

    for (var j = 0; j < steps.length; j += 1) {
      var item = steps[j];
      var x = 20 + j * (cardW + gap);
      var y = 48;
      var h = 156;
      var isSel = j === activeTrajectoryStep;
      var isCryst = item.stage === "crystallize";

      var card = svgEl("rect", {
        x: x,
        y: y,
        width: cardW,
        height: h,
        rx: 8,
        class: isSel ? "sd-svg-node is-active" : "sd-svg-node"
      });
      (function (idx) {
        card.addEventListener("click", function () {
          activeTrajectoryStep = idx;
          renderTrajectoryDiagram(diag, controlsEl, svgHost, statusEl);
        });
      }(j));
      svg.appendChild(card);

      svg.appendChild(svgEl("rect", {
        x: x + 4,
        y: y + 4,
        width: cardW - 8,
        height: 24,
        rx: 5,
        class: isCryst ? "sd-svg-pill-crystallize" : "sd-svg-pill-diverge"
      }));
      svg.appendChild(svgEl("text", { x: x + 10, y: y + 20, class: "sd-svg-pill-text" },
        "S" + item.step + " " + (isCryst ? "CRYST" : "DIV")));

      svg.appendChild(svgEl("text", { x: x + 10, y: y + 48, class: "sd-svg-text" },
        String(item.sub_stage || "").toUpperCase()));
      svg.appendChild(svgEl("text", { x: x + 10, y: y + 74, class: "sd-svg-subtext" },
        "Ceil " + Number(item.ceiling || 0).toFixed(2)));
      svg.appendChild(svgEl("text", { x: x + 10, y: y + 96, class: "sd-svg-subtext" },
        "Floor " + Number(item.floor || 0).toFixed(2)));
      svg.appendChild(svgEl("text", { x: x + 10, y: y + 118, class: "sd-svg-subtext" },
        "Surv " + Number(item.surviving || 0)));
      svg.appendChild(svgEl("text", { x: x + 10, y: y + 140, class: "sd-svg-subtext" },
        item.abstain ? "ABSTAIN" : "PROCEED"));

      var cx = x + cardW / 2;
      var cy = 276 - Math.min(1, Number(item.ceiling || 0)) * 52;
      pts.push(cx.toFixed(1) + "," + cy.toFixed(1));
    }

    svg.appendChild(svgEl("rect", { x: 20, y: 214, width: 600, height: 70, rx: 8, class: "sd-svg-track" }));
    svg.appendChild(svgEl("text", { x: 30, y: 232, class: "sd-svg-subtext" }, "Ceiling Schedule (0.25 -> 1.00)"));
    if (pts.length > 1) {
      svg.appendChild(svgEl("polyline", { points: pts.join(" "), class: "sd-svg-curve" }));
    }

    svgHost.appendChild(svg);
    var cur = steps[activeTrajectoryStep] || {};
    statusEl.textContent = "Step " + cur.step + " (" + cur.stage + " / " + cur.sub_stage +
      "): Ceiling=" + Number(cur.ceiling || 0).toFixed(3) +
      " | Floor=" + Number(cur.floor || 0).toFixed(3) +
      " | Surviving=" + cur.surviving +
      " | Gate=" + (cur.abstain ? "ABSTAIN_AND_WIDEN" : "PROCEED");
  }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var ang = (Math.PI / 180) * (60 * i);
      var px = cx + r * Math.cos(ang);
      var py = cy + r * Math.sin(ang);
      pts.push(px.toFixed(1) + "," + py.toFixed(1));
    }
    return pts.join(" ");
  }

  function renderHoneycombDiagram(diag, controlsEl, svgHost, statusEl) {
    clearNode(controlsEl);
    clearNode(svgHost);

    var nodes = diag.nodes || [];
    for (var c = 0; c < nodes.length; c += 1) {
      var cNode = nodes[c];
      if (!cNode.deck_slug) {
        continue;
      }
      var jumpBtn = el("button", "sd-btn sd-btn-quiet", cNode.name);
      jumpBtn.type = "button";
      jumpBtn.setAttribute("aria-label", "Open deck led by " + cNode.name + ": " + (cNode.area_title || ""));
      (function (nodeObj) {
        jumpBtn.addEventListener("click", function () {
          jumpToDeckSlug(nodeObj.deck_slug);
        });
      }(cNode));
      controlsEl.appendChild(jumpBtn);
    }

    var svg = svgEl("svg", {
      viewBox: "0 0 640 340",
      class: "sd-svg-root",
      role: "img",
      "aria-label": "Nine-Sister hexagonal honeycomb council"
    });
    svg.appendChild(svgEl("rect", { x: 4, y: 4, width: 632, height: 332, rx: 10, class: "sd-svg-bg" }));
    svg.appendChild(svgEl("text", { x: 20, y: 28, class: "sd-svg-accent-text" },
      "9-SISTER HONEYCOMB COUNCIL | CLICK OR SELECT ANY CELL TO OPEN DECK"));

    var originX = 320;
    var originY = 178;
    var hexR = 46;

    for (var i = 0; i < nodes.length; i += 1) {
      var nd = nodes[i];
      var q = Number(nd.q || 0);
      var r = Number(nd.r || 0);
      var cx = originX + hexR * 1.62 * q;
      var cy = originY + hexR * Math.sqrt(3) * (r + q / 2.0) * 0.96;

      var poly = svgEl("polygon", {
        points: hexPoints(cx, cy, hexR - 3),
        class: nd.id === "zoe" ? "sd-svg-node is-active" : "sd-svg-node",
        tabindex: "0",
        role: "button",
        "aria-label": nd.name + " (" + nd.q + ", " + nd.r + ") - " + (nd.area_title || nd.role || "Open deck")
      });
      (function (nodeObj) {
        poly.addEventListener("click", function () {
          jumpToDeckSlug(nodeObj.deck_slug);
        });
        poly.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            ev.stopPropagation();
            jumpToDeckSlug(nodeObj.deck_slug);
          }
        });
        poly.addEventListener("mouseenter", function () {
          statusEl.textContent = nodeObj.name + " (" + nodeObj.q + ", " + nodeObj.r + ") | " +
            nodeObj.role + " -> " + nodeObj.area_title;
        });
        poly.addEventListener("focus", function () {
          statusEl.textContent = nodeObj.name + " (" + nodeObj.q + ", " + nodeObj.r + ") | " +
            nodeObj.role + " -> " + nodeObj.area_title;
        });
      }(nd));

      svg.appendChild(poly);
      svg.appendChild(svgEl("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "sd-svg-text" }, nd.name));
      svg.appendChild(svgEl("text", { x: cx, y: cy + 14, "text-anchor": "middle", class: "sd-svg-subtext" },
        String(nd.signet || "").toUpperCase()));
    }

    svgHost.appendChild(svg);
    statusEl.textContent = "Zoe (0, 0) sits at center; outer ring maps eight Sisters directly to their led decks.";
  }

  function renderAreaPipelineDiagram(diag, controlsEl, svgHost, statusEl) {
    clearNode(controlsEl);
    clearNode(svgHost);

    var stages = (diag.stages || []).slice(0, 4);
    var isFour = stages.length === 4;
    var vbHeight = isFour ? 364 : 320;
    var svg = svgEl("svg", {
      viewBox: "0 0 640 " + vbHeight,
      class: "sd-svg-root",
      role: "img",
      "aria-label": "Area verification pipeline and preserved negative controls"
    });
    svg.appendChild(svgEl("rect", { x: 4, y: 4, width: 632, height: vbHeight - 8, rx: 10, class: "sd-svg-bg" }));
    svg.appendChild(svgEl("text", { x: 20, y: 28, class: "sd-svg-accent-text" },
      "VERIFICATION PIPELINE | LEAD: " + String(diag.sister || "").toUpperCase()));

    if (isFour) {
      var colGap = 16;
      var rowGap = 12;
      var gridCardW = 292;
      var gridCardH = 92;
      for (var i4 = 0; i4 < stages.length; i4 += 1) {
        var st4 = stages[i4];
        var col = i4 % 2;
        var row = Math.floor(i4 / 2);
        var x4 = 20 + col * (gridCardW + colGap);
        var y4 = 44 + row * (gridCardH + rowGap);
        svg.appendChild(svgEl("rect", { x: x4, y: y4, width: gridCardW, height: gridCardH, rx: 8, class: "sd-svg-node" }));
        svg.appendChild(svgEl("rect", { x: x4 + 4, y: y4 + 4, width: gridCardW - 8, height: 20, rx: 4, class: "sd-svg-pill-diverge" }));
        svg.appendChild(svgEl("text", { x: x4 + 10, y: y4 + 18, class: "sd-svg-pill-text" }, "STAGE " + (i4 + 1)));
        svg.appendChild(svgEl("text", { x: x4 + 10, y: y4 + 42, class: "sd-svg-text" },
          clampWords(st4.short_label || st4.label || "", 34)));
        svg.appendChild(svgEl("text", { x: x4 + 10, y: y4 + 62, class: "sd-svg-accent-text" },
          clampWords(st4.metric_value || "", 36)));
        svg.appendChild(svgEl("text", { x: x4 + 10, y: y4 + 80, class: "sd-svg-subtext" },
          clampWords(st4.metric_label || "", 38)));
      }
      svg.appendChild(svgEl("rect", { x: 20, y: 252, width: 600, height: 96, rx: 8, class: "sd-svg-track" }));
      svg.appendChild(svgEl("text", { x: 32, y: 272, class: "sd-svg-accent-text" }, "PRESERVED NEGATIVE CONTROLS"));
      var ncs4 = diag.negative_controls || [];
      var ncY4 = 290;
      for (var j4 = 0; j4 < Math.min(2, ncs4.length); j4 += 1) {
        var lines4 = wrapWordsTwoLines("- " + String(ncs4[j4] || ""), 84);
        for (var l4 = 0; l4 < lines4.length && ncY4 <= 340; l4 += 1) {
          svg.appendChild(svgEl("text", { x: l4 === 0 ? 32 : 42, y: ncY4, class: "sd-svg-subtext" }, lines4[l4]));
          ncY4 += 15;
        }
        ncY4 += 3;
      }
    } else {
      var n = Math.max(1, stages.length);
      var gap = 14;
      var cardW = Math.floor((600 - gap * (n - 1)) / n);
      var maxLblChars = n >= 3 ? 25 : 38;

      for (var i = 0; i < stages.length; i += 1) {
        var st = stages[i];
        var x = 20 + i * (cardW + gap);
        var y = 46;
        svg.appendChild(svgEl("rect", { x: x, y: y, width: cardW, height: 142, rx: 8, class: "sd-svg-node" }));
        svg.appendChild(svgEl("rect", { x: x + 4, y: y + 4, width: cardW - 8, height: 22, rx: 4, class: "sd-svg-pill-diverge" }));
        svg.appendChild(svgEl("text", { x: x + 10, y: y + 19, class: "sd-svg-pill-text" }, "STAGE " + (i + 1)));
        svg.appendChild(svgEl("text", { x: x + 10, y: y + 48, class: "sd-svg-text" },
          clampWords(st.short_label || st.label || "", maxLblChars)));
        svg.appendChild(svgEl("text", { x: x + 10, y: y + 78, class: "sd-svg-accent-text" },
          clampWords(st.metric_value || "", maxLblChars + 2)));
        var metricLines = wrapWordsTwoLines(st.metric_label || "", maxLblChars);
        for (var ml = 0; ml < metricLines.length; ml += 1) {
          svg.appendChild(svgEl("text", { x: x + 10, y: y + 104 + ml * 16, class: "sd-svg-subtext" }, metricLines[ml]));
        }
      }

      svg.appendChild(svgEl("rect", { x: 20, y: 204, width: 600, height: 98, rx: 8, class: "sd-svg-track" }));
      svg.appendChild(svgEl("text", { x: 32, y: 224, class: "sd-svg-accent-text" }, "PRESERVED NEGATIVE CONTROLS"));
      var ncs = diag.negative_controls || [];
      var ncY = 242;
      for (var j = 0; j < Math.min(2, ncs.length); j += 1) {
        var lines = wrapWordsTwoLines("- " + String(ncs[j] || ""), 84);
        for (var ln = 0; ln < lines.length && ncY <= 294; ln += 1) {
          svg.appendChild(svgEl("text", { x: ln === 0 ? 32 : 42, y: ncY, class: "sd-svg-subtext" }, lines[ln]));
          ncY += 15;
        }
        ncY += 3;
      }
    }

    svgHost.appendChild(svg);
    statusEl.textContent = "All pipeline stages trace to verified monorepo contracts with preserved negative controls.";
  }

  function renderRevealSteps(slide) {
    var listEl = document.getElementById("revealStepsList");
    var liveEl = document.getElementById("revealLiveRegion");
    var badgeEl = document.getElementById("revealProgressBadge");
    if (!listEl) {
      return;
    }
    clearNode(listEl);
    var steps = slide.reveal_steps || [];
    var totalSteps = steps.length;
    if (badgeEl) {
      badgeEl.textContent = revealedCount + " / " + totalSteps + " revealed \u00B7 Key R";
    }

    var revNextBtn = document.getElementById("revealNextBtn");
    var revAllBtn = document.getElementById("revealAllBtn");
    var revResetBtn = document.getElementById("revealResetBtn");
    var allUnlocked = revealedCount >= totalSteps;
    var atZero = revealedCount <= 0;
    if (revNextBtn) {
      revNextBtn.classList.toggle("is-at-bound", allUnlocked);
      revNextBtn.setAttribute("aria-disabled", allUnlocked ? "true" : "false");
    }
    if (revAllBtn) {
      revAllBtn.classList.toggle("is-at-bound", allUnlocked);
      revAllBtn.setAttribute("aria-disabled", allUnlocked ? "true" : "false");
    }
    if (revResetBtn) {
      revResetBtn.classList.toggle("is-at-bound", atZero);
      revResetBtn.setAttribute("aria-disabled", atZero ? "true" : "false");
    }

    for (var i = 0; i < totalSteps; i += 1) {
      var unlocked = i < revealedCount;
      var li = el("li", unlocked ? "sd-reveal-item" : "sd-reveal-item is-locked");
      li.textContent = unlocked ? steps[i] : "Step " + (i + 1) + " locked (tap, press Reveal Next, or press key R)";
      if (!unlocked) {
        li.setAttribute("tabindex", "0");
        li.setAttribute("role", "button");
        li.setAttribute("aria-label", "Reveal step " + (i + 1) + " of " + totalSteps);
        (function (targetCount) {
          li.addEventListener("click", function () {
            revealedCount = targetCount;
            renderRevealSteps(slide);
          });
          li.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              ev.stopPropagation();
              revealedCount = targetCount;
              renderRevealSteps(slide);
            }
          });
        }(i + 1));
      }
      listEl.appendChild(li);
    }
    if (liveEl) {
      if (revealedCount > 0 && revealedCount <= totalSteps) {
        liveEl.textContent = "Revealed step " + revealedCount + " of " + totalSteps + ": " + steps[revealedCount - 1];
      } else if (revealedCount === 0) {
        liveEl.textContent = "Progressive reveal reset for " + slide.title;
      }
    }
  }

  function collectDeckNegativeControls(deck, slide) {
    if (slide && slide.diagram_data && Array.isArray(slide.diagram_data.negative_controls) && slide.diagram_data.negative_controls.length) {
      return slide.diagram_data.negative_controls;
    }
    var deckSlides = (deck && deck.slides) || [];
    for (var i = 0; i < deckSlides.length; i += 1) {
      var dData = deckSlides[i].diagram_data;
      if (dData && Array.isArray(dData.negative_controls) && dData.negative_controls.length) {
        return dData.negative_controls;
      }
    }
    return [
      "Strict epistemic firewall preserved: measurement != evidence != belief update != action.",
      "Zero false-alarm anytime stopping (0/200 uniform-null streams) and honest selective abstention when evidence falls below floor."
    ];
  }

  function renderSpeakerNotesAndProvenance(deck, slide) {
    var rawNotes = String((slide && slide.speaker_notes) || "").replace(/\s*\|\s*/g, " | ").trim();
    var notesEl = document.getElementById("slideNotes");
    if (notesEl) {
      notesEl.textContent = rawNotes;
    }

    var ledgerEl = document.getElementById("slideProvenanceLedger");
    if (!ledgerEl) {
      return;
    }
    clearNode(ledgerEl);

    var sources = [];
    var contracts = [];
    var metaTags = [];
    var segments = rawNotes ? rawNotes.split(" | ") : [];
    for (var i = 0; i < segments.length; i += 1) {
      var seg = segments[i].trim();
      if (!seg) {
        continue;
      }
      if (seg.indexOf("Sources:") === 0) {
        var srcList = seg.slice("Sources:".length).split(",");
        for (var s = 0; s < srcList.length; s += 1) {
          var sTrim = srcList[s].trim();
          if (sTrim) {
            sources.push(sTrim);
          }
        }
      } else if (seg.indexOf("Contracts:") === 0) {
        var ctrList = seg.slice("Contracts:".length).split(",");
        for (var c = 0; c < ctrList.length; c += 1) {
          var cTrim = ctrList[c].trim();
          if (cTrim) {
            contracts.push(cTrim);
          }
        }
      } else if (seg.indexOf("Stage:") === 0 || seg.indexOf("Body words=") === 0 || seg === "Executive Digest Verified") {
        metaTags.push(seg);
      }
    }

    if (sources.length > 0) {
      var srcGroup = el("div", "sd-prov-group");
      srcGroup.appendChild(el("span", "sd-prov-label", "Verified Evidence Sources"));
      var srcChips = el("div", "sd-prov-chips");
      for (var si = 0; si < sources.length; si += 1) {
        srcChips.appendChild(el("span", "sd-prov-chip", sources[si]));
      }
      srcGroup.appendChild(srcChips);
      ledgerEl.appendChild(srcGroup);
    }

    if (contracts.length > 0) {
      var ctrGroup = el("div", "sd-prov-group");
      ctrGroup.appendChild(el("span", "sd-prov-label", "Provenance Schema Contracts"));
      var ctrChips = el("div", "sd-prov-chips");
      for (var ci = 0; ci < contracts.length; ci += 1) {
        ctrChips.appendChild(el("span", "sd-prov-chip", contracts[ci]));
      }
      ctrGroup.appendChild(ctrChips);
      ledgerEl.appendChild(ctrGroup);
    }

    var negControls = collectDeckNegativeControls(deck, slide);
    if (negControls.length > 0) {
      var ncGroup = el("div", "sd-prov-group sd-prov-group-wide");
      ncGroup.appendChild(el("span", "sd-prov-label", "Preserved Domain Negative Controls"));
      var ncList = el("ul", "sd-prov-nc-list");
      for (var ni = 0; ni < negControls.length; ni += 1) {
        ncList.appendChild(el("li", "", negControls[ni]));
      }
      ncGroup.appendChild(ncList);
      ledgerEl.appendChild(ncGroup);
    }

    var footerGroup = el("div", "sd-prov-group sd-prov-group-wide sd-prov-footer-row");
    var metaChips = el("div", "sd-prov-chips");
    for (var mi = 0; mi < metaTags.length; mi += 1) {
      metaChips.appendChild(el("span", "sd-prov-chip", metaTags[mi]));
    }
    footerGroup.appendChild(metaChips);
    var papersLink = el("a", "sd-btn sd-btn-quiet", "Read 12 Full Open-Access Papers \u2192");
    papersLink.setAttribute("href", "../papers/index.html#monograph-bench");
    footerGroup.appendChild(papersLink);
    ledgerEl.appendChild(footerGroup);
  }

  function renderActiveSlide() {
    if (!manifest || !manifest.decks || !manifest.decks.length) {
      return;
    }
    var deck = manifest.decks[activeDeckIndex];
    var slides = deck.slides || [];
    if (activeSlideIndex < 0) {
      activeSlideIndex = 0;
    }
    if (activeSlideIndex >= slides.length) {
      activeSlideIndex = slides.length - 1;
    }
    var slide = slides[activeSlideIndex];

    var deckKicker = document.getElementById("activeDeckKicker");
    if (deckKicker) {
      deckKicker.textContent = String(deck.title || "").toUpperCase() + " | DECK " + String(deck.order).padStart(2, "0");
    }
    var dlBtn = document.getElementById("activeDeckDownload");
    if (dlBtn) {
      dlBtn.setAttribute("href", deck.nda_request_path || "../buy/index.html");
      dlBtn.textContent = "Open Editions & Checksums";
    }

    document.getElementById("slideKicker").textContent = slide.kicker || "";
    var sisterBadge = document.getElementById("slideSisterBadge");
    if (sisterBadge) {
      var leadObj = deck.sister_lead || {};
      var leadName = String(leadObj.name || "sage").toUpperCase();
      var coordsArr = Array.isArray(leadObj.coords) && leadObj.coords.length === 2
        ? " (" + leadObj.coords[0] + ", " + leadObj.coords[1] + ")"
        : "";
      sisterBadge.textContent = "Lead: " + leadName + coordsArr;
    }
    document.getElementById("slideStageBadge").textContent =
      (slide.trajectory_stage === "crystallize" ? "Crystallize" : "Diverge") +
      " / " +
      String(slide.trajectory_sub_stage || "").toUpperCase();
    var totalSlides = Math.max(1, slides.length);
    var curSlideNum = activeSlideIndex + 1;
    var curNumStr = String(curSlideNum).padStart(2, "0");
    var totNumStr = String(totalSlides).padStart(2, "0");
    document.getElementById("slideCounter").textContent = curNumStr + " / " + totNumStr;

    var progressRail = document.getElementById("slideProgressRail");
    var progressPctEl = document.getElementById("slideProgressPct");
    var pct = Math.round((curSlideNum / totalSlides) * 100);
    if (progressRail) {
      clearNode(progressRail);
      progressRail.setAttribute("aria-valuemax", String(totalSlides));
      progressRail.setAttribute("aria-valuenow", String(curSlideNum));
      progressRail.setAttribute("aria-valuetext", "Slide " + curSlideNum + " of " + totalSlides + " (" + pct + "%)");
      for (var p = 0; p < totalSlides; p += 1) {
        var segCls = "sd-progress-seg";
        if (p < activeSlideIndex) {
          segCls += " is-complete";
        } else if (p === activeSlideIndex) {
          segCls += " is-current";
        }
        progressRail.appendChild(el("span", segCls));
      }
    }
    if (progressPctEl) {
      progressPctEl.textContent = "Slide " + curNumStr + " of " + totNumStr + " \u00B7 " + pct + "%";
    }

    var atStart = activeSlideIndex <= 0;
    var atEnd = activeSlideIndex >= totalSlides - 1;
    var firstBtn = document.getElementById("firstSlideBtn");
    var prevBtn = document.getElementById("prevSlideBtn");
    var nextBtn = document.getElementById("nextSlideBtn");
    var lastBtn = document.getElementById("lastSlideBtn");
    if (firstBtn) {
      firstBtn.classList.toggle("is-at-bound", atStart);
      firstBtn.setAttribute("aria-disabled", atStart ? "true" : "false");
    }
    if (prevBtn) {
      prevBtn.classList.toggle("is-at-bound", atStart);
      prevBtn.setAttribute("aria-disabled", atStart ? "true" : "false");
    }
    if (nextBtn) {
      nextBtn.classList.toggle("is-at-bound", atEnd);
      nextBtn.setAttribute("aria-disabled", atEnd ? "true" : "false");
    }
    if (lastBtn) {
      lastBtn.classList.toggle("is-at-bound", atEnd);
      lastBtn.setAttribute("aria-disabled", atEnd ? "true" : "false");
    }

    document.getElementById("slideTitle").textContent = slide.title || "";
    document.getElementById("slideHeadline").textContent = slide.headline || "";
    document.getElementById("slideProse").textContent = slide.prose || "";

    var bulletsEl = document.getElementById("slideBullets");
    clearNode(bulletsEl);
    var bullets = slide.bullets || [];
    for (var i = 0; i < bullets.length; i += 1) {
      bulletsEl.appendChild(el("li", "", bullets[i]));
    }

    var metricsEl = document.getElementById("slideMetrics");
    clearNode(metricsEl);
    var metrics = slide.metrics || [];
    for (var j = 0; j < metrics.length; j += 1) {
      var met = metrics[j];
      var card = el("div", "sd-metric-card");
      card.appendChild(el("span", "sd-metric-label", met.label || ""));
      card.appendChild(el("strong", "sd-metric-value", met.value || ""));
      card.appendChild(el("span", "sd-metric-unit", met.unit || ""));
      metricsEl.appendChild(card);
    }

    var diagPanel = document.getElementById("diagramPanel");
    var diagControls = document.getElementById("diagramControls");
    var diagHost = document.getElementById("diagramSvgHost");
    var diagStatus = document.getElementById("diagramStatus");
    if (slide.diagram_type && slide.diagram_type !== "none") {
      diagPanel.removeAttribute("hidden");
      if (slide.diagram_type === "bandpass") {
        renderBandpassDiagram(slide.diagram_data || {}, diagControls, diagHost, diagStatus);
      } else if (slide.diagram_type === "trajectory") {
        renderTrajectoryDiagram(slide.diagram_data || {}, diagControls, diagHost, diagStatus);
      } else if (slide.diagram_type === "honeycomb") {
        renderHoneycombDiagram(slide.diagram_data || {}, diagControls, diagHost, diagStatus);
      } else if (slide.diagram_type === "area-pipeline") {
        renderAreaPipelineDiagram(slide.diagram_data || {}, diagControls, diagHost, diagStatus);
      }
    } else {
      diagPanel.setAttribute("hidden", "");
      clearNode(diagControls);
      clearNode(diagHost);
      diagStatus.textContent = "";
    }

    renderRevealSteps(slide);
    renderSpeakerNotesAndProvenance(deck, slide);

    var dotsEl = document.getElementById("slideDots");
    clearNode(dotsEl);
    for (var k = 0; k < slides.length; k += 1) {
      var dot = el("button", k === activeSlideIndex ? "sd-dot-btn is-active" : "sd-dot-btn", String(k + 1));
      dot.type = "button";
      dot.setAttribute("aria-label", "Go to slide " + (k + 1));
      dot.setAttribute("aria-current", k === activeSlideIndex ? "true" : "false");
      (function (idx) {
        dot.addEventListener("click", function () {
          activeSlideIndex = idx;
          revealedCount = 0;
          renderActiveSlide();
        });
      }(k));
      dotsEl.appendChild(dot);
    }

    var tabButtons = document.querySelectorAll("#deckTabList [role='tab']");
    for (var t = 0; t < tabButtons.length; t += 1) {
      var isCur = t === activeDeckIndex;
      tabButtons[t].classList.toggle("is-active", isCur);
      tabButtons[t].setAttribute("aria-selected", isCur ? "true" : "false");
    }
  }

  function selectDeck(index) {
    if (!manifest || !manifest.decks || !manifest.decks[index]) {
      return;
    }
    activeDeckIndex = index;
    activeSlideIndex = 0;
    revealedCount = 0;
    activeTrajectoryStep = 0;
    if (!userLockedAura) {
      applyAura(resolveDeckAura(manifest.decks[index], index), false);
    }
    renderActiveSlide();
  }

  function renderDeckTabsAndDownloads() {
    var tabList = document.getElementById("deckTabList");
    var dlGrid = document.getElementById("downloadGrid");
    clearNode(tabList);
    clearNode(dlGrid);

    var decks = manifest.decks || [];
    for (var i = 0; i < decks.length; i += 1) {
      var deck = decks[i];
      var tab = el("button", i === 0 ? "sd-tab-btn is-active" : "sd-tab-btn",
        String(deck.order).padStart(2, "0") + " " + deck.title);
      tab.type = "button";
      tab.id = "sd-deck-tab-" + i;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", "activeSlideCard");
      tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
      (function (idx) {
        tab.addEventListener("click", function () {
          selectDeck(idx);
        });
      }(i));
      tabList.appendChild(tab);

      var card = el("article", "sd-download-card");
      card.appendChild(el("p", "sd-kicker",
        "DECK " + String(deck.order).padStart(2, "0") + " | " + deck.slide_count + " SLIDES"));
      card.appendChild(el("h3", "sd-download-title", deck.title));
      card.appendChild(el("p", "sd-download-meta",
        "Lead: " + String(deck.sister_lead && deck.sister_lead.name ? deck.sister_lead.name : "").toUpperCase() +
        " | Accent: " + resolveDeckAura(deck, i).toUpperCase()));
      var link = el("a", "sd-btn sd-btn-ghost", "Open Editions & Checksums");
      link.setAttribute("href", deck.nda_request_path || "../buy/index.html");
      card.appendChild(link);
      dlGrid.appendChild(card);
    }
  }

  function bindNavigation() {
    document.getElementById("firstSlideBtn").addEventListener("click", function () {
      activeSlideIndex = 0;
      revealedCount = 0;
      renderActiveSlide();
    });
    document.getElementById("prevSlideBtn").addEventListener("click", function () {
      if (activeSlideIndex > 0) {
        activeSlideIndex -= 1;
        revealedCount = 0;
        renderActiveSlide();
      }
    });
    document.getElementById("nextSlideBtn").addEventListener("click", function () {
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      if (deck && activeSlideIndex < deck.slides.length - 1) {
        activeSlideIndex += 1;
        revealedCount = 0;
        renderActiveSlide();
      }
    });
    document.getElementById("lastSlideBtn").addEventListener("click", function () {
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      if (deck) {
        activeSlideIndex = deck.slides.length - 1;
        revealedCount = 0;
        renderActiveSlide();
      }
    });
    document.getElementById("revealNextBtn").addEventListener("click", function () {
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      var slide = deck ? deck.slides[activeSlideIndex] : null;
      if (slide && revealedCount < (slide.reveal_steps || []).length) {
        revealedCount += 1;
        renderRevealSteps(slide);
      }
    });
    document.getElementById("revealAllBtn").addEventListener("click", function () {
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      var slide = deck ? deck.slides[activeSlideIndex] : null;
      if (slide) {
        revealedCount = (slide.reveal_steps || []).length;
        renderRevealSteps(slide);
      }
    });
    document.getElementById("revealResetBtn").addEventListener("click", function () {
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      var slide = deck ? deck.slides[activeSlideIndex] : null;
      if (slide) {
        revealedCount = 0;
        renderRevealSteps(slide);
      }
    });

    var notesDrawer = document.getElementById("speakerNotesDrawer");
    var toggleNotesBtn = document.getElementById("toggleNotesBtn");
    function syncNotesButton() {
      if (notesDrawer && toggleNotesBtn) {
        var isOpen = notesDrawer.hasAttribute("open");
        toggleNotesBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        toggleNotesBtn.classList.toggle("is-active", isOpen);
      }
    }
    if (notesDrawer && toggleNotesBtn) {
      toggleNotesBtn.addEventListener("click", function () {
        if (notesDrawer.hasAttribute("open")) {
          notesDrawer.removeAttribute("open");
        } else {
          notesDrawer.setAttribute("open", "");
        }
        syncNotesButton();
      });
      notesDrawer.addEventListener("toggle", syncNotesButton);
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) {
        return;
      }
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }
      var deck = manifest && manifest.decks ? manifest.decks[activeDeckIndex] : null;
      if (!deck) {
        return;
      }
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        if (activeSlideIndex < deck.slides.length - 1) {
          activeSlideIndex += 1;
          revealedCount = 0;
          renderActiveSlide();
        }
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        if (activeSlideIndex > 0) {
          activeSlideIndex -= 1;
          revealedCount = 0;
          renderActiveSlide();
        }
      } else if (ev.key === "Home") {
        ev.preventDefault();
        activeSlideIndex = 0;
        revealedCount = 0;
        renderActiveSlide();
      } else if (ev.key === "End") {
        ev.preventDefault();
        activeSlideIndex = deck.slides.length - 1;
        revealedCount = 0;
        renderActiveSlide();
      } else if (ev.key === " " && tag !== "BUTTON" && tag !== "A" && tag !== "SUMMARY" && tag !== "POLYGON" && !(ev.target && ev.target.getAttribute && ev.target.getAttribute("role") === "button")) {
        ev.preventDefault();
        if (activeSlideIndex < deck.slides.length - 1) {
          activeSlideIndex += 1;
          revealedCount = 0;
          renderActiveSlide();
        }
      } else if (ev.key === "r" || ev.key === "R") {
        var slide = deck.slides[activeSlideIndex];
        if (slide && revealedCount < (slide.reveal_steps || []).length) {
          revealedCount += 1;
          renderRevealSteps(slide);
        }
      } else if (ev.key === "n" || ev.key === "N") {
        if (notesDrawer) {
          if (notesDrawer.hasAttribute("open")) {
            notesDrawer.removeAttribute("open");
          } else {
            notesDrawer.setAttribute("open", "");
          }
          syncNotesButton();
        }
      } else if (ev.key === "Escape") {
        revealedCount = 0;
        renderRevealSteps(deck.slides[activeSlideIndex]);
      } else if (/^[1-9]$/.test(ev.key)) {
        var deckNum = parseInt(ev.key, 10) - 1;
        if (deckNum >= 0 && deckNum < manifest.decks.length) {
          selectDeck(deckNum);
        }
      }
    });
  }

  function hydrate(data) {
    manifest = data;
    renderDeckTabsAndDownloads();
    selectDeck(0);
  }

  function boot() {
    bindThemeAndAura();
    bindNavigation();
    if (window.location.protocol === "file:") {
      if (window.NUCLIDE_SLIDES_FALLBACK) {
        hydrate(window.NUCLIDE_SLIDES_FALLBACK);
      }
      return;
    }
    fetch("../slides/slides-manifest.json")
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error("HTTP " + resp.status);
        }
        return resp.json();
      })
      .then(function (data) {
        hydrate(data);
      })
      .catch(function () {
        if (window.NUCLIDE_SLIDES_FALLBACK) {
          hydrate(window.NUCLIDE_SLIDES_FALLBACK);
        }
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
}());
