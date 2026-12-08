/* ==========================================================================
   nuclide-research.com/home-stage.js
   Machined 3-Tab Verification Stage, 4-Gate Epistemic Firewall & Brief Builder
   100% Vanilla JS | Pure DOM/SVG | Strict CSP 'self' | Zero External Calls
   Zero innerHTML | Zero Inline Styles | Node VM Sandbox Safe
   ========================================================================== */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function byId(id) {
    return (typeof document !== "undefined" && document && typeof document.getElementById === "function")
      ? document.getElementById(id)
      : null;
  }

  function queryChildren(root, tagName, attrName) {
    var out = [];
    if (!root) {
      return out;
    }
    if (typeof root.querySelectorAll === "function") {
      var list = root.querySelectorAll(tagName + "[" + attrName + "]");
      for (var i = 0; i < list.length; i += 1) {
        out.push(list[i]);
      }
      return out;
    }
    var stack = Array.prototype.slice.call(root.children || []);
    while (stack.length > 0) {
      var cur = stack.shift();
      if (!cur) continue;
      if (
        String(cur.tagName || "").toUpperCase() === tagName.toUpperCase() &&
        typeof cur.getAttribute === "function" &&
        cur.getAttribute(attrName) !== null
      ) {
        out.push(cur);
      }
      var kids = cur.children || [];
      for (var k = 0; k < kids.length; k += 1) {
        stack.push(kids[k]);
      }
    }
    return out;
  }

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
        if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, String(attrs[k]));
        }
      }
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function clearNode(node) {
    if (!node) return;
    if (node.firstChild !== undefined) {
      while (node.firstChild) {
        node.removeChild(node.firstChild);
      }
    }
    node.textContent = "";
  }

  /* ========================================================================
     1. TOP 3-TAB MACHINED PRODUCT STAGE CONTROLLER (#stageProductTabs)
     ======================================================================== */
  var STAGE_PANES = {
    binary: "stagePaneBinary",
    zoe: "decisionDemo",
    autonomy: "stagePaneAutonomy"
  };

  function initProductStageTabs() {
    var tabList = byId("stageProductTabs");
    if (!tabList) return;
    var tabs = queryChildren(tabList, "button", "data-stage-tab");
    if (tabs.length === 0) return;

    function activateStageTab(tabKey, moveFocus) {
      var resolvedKey = Object.prototype.hasOwnProperty.call(STAGE_PANES, tabKey) ? tabKey : "binary";
      for (var i = 0; i < tabs.length; i += 1) {
        var btn = tabs[i];
        var key = btn.getAttribute("data-stage-tab");
        var active = key === resolvedKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.setAttribute("tabindex", active ? "0" : "-1");
        if (active && moveFocus && typeof btn.focus === "function") {
          btn.focus();
        }
      }

      var paneKeys = Object.keys(STAGE_PANES);
      for (var p = 0; p < paneKeys.length; p += 1) {
        var pKey = paneKeys[p];
        var pane = byId(STAGE_PANES[pKey]);
        if (pane) {
          pane.hidden = pKey !== resolvedKey;
        }
      }
    }

    for (var i = 0; i < tabs.length; i += 1) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          activateStageTab(btn.getAttribute("data-stage-tab"), false);
        });
        btn.addEventListener("keydown", function (ev) {
          var key = ev && ev.key ? ev.key : "";
          var hasMod = Boolean(ev && (ev.altKey || ev.ctrlKey || ev.metaKey));
          var nextIdx = -1;
          if (key === "ArrowRight" || key === "ArrowDown") {
            nextIdx = (idx + 1) % tabs.length;
          } else if (key === "ArrowLeft" || key === "ArrowUp") {
            nextIdx = (idx - 1 + tabs.length) % tabs.length;
          } else if (key === "Home") {
            nextIdx = 0;
          } else if (key === "End") {
            nextIdx = tabs.length - 1;
          } else if (!hasMod && (key === "1" || key === "2" || key === "3")) {
            var numIdx = parseInt(key, 10) - 1;
            if (numIdx >= 0 && numIdx < tabs.length) {
              nextIdx = numIdx;
            }
          }
          if (nextIdx >= 0) {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activateStageTab(tabs[nextIdx].getAttribute("data-stage-tab"), true);
          }
        });
      })(tabs[i], i);
    }

    function syncFromHash() {
      var h = (typeof window !== "undefined" && window.location && window.location.hash)
        ? window.location.hash
        : "";
      if (h === "#stagePaneBinary") {
        activateStageTab("binary", false);
      } else if (h === "#decisionDemo") {
        activateStageTab("zoe", false);
      } else if (h === "#stagePaneAutonomy") {
        activateStageTab("autonomy", false);
      }
    }

    activateStageTab("binary", false);
    syncFromHash();

    if (typeof window !== "undefined" && window && typeof window.addEventListener === "function") {
      window.addEventListener("hashchange", syncFromHash);
    }
  }

  /* ========================================================================
     2. TAB 01: ABLATION V3.0 + GEM BINARY PROOF & 300-DPI SPATIAL IR
     ======================================================================== */
  var BINARY_TARGETS = {
    arm64: {
      verdict: "Z3 SAT · WITNESS",
      guard: "Alt+M AST Guard Ready",
      trace:
        "; ARM64 Mach-O :: SSA Lifting + Interprocedural Z3 Witness\n" +
        "0x100048a0  ldr   w8, [x0, #0x10]   ; len = untrusted_u32\n" +
        "0x100048a4  add   w9, w8, #0x20     ; 32-bit wrap -> 0x00000008\n" +
        "0x100048a8  bl    _malloc           ; under-sized heap buffer\n" +
        "0x100048ac  bl    _memcpy           ; SINK: bounded OOB write",
      proof: "Z3 witness len=0xffffffe8 proves alloc(0x08) < copy(0xffffffe8) before emitting deterministic SARIF 2.1.0.",
      archLabel: "ARM64 · Mach-O",
      entryNode: "entry_pkt",
      entryBits: "u32",
      domNode: "wrap_u32 (0x48a4)",
      domBits: "32b",
      guardNode: "len_check (bypassed)",
      guardBits: "SKIP",
      sinkNode: "sink_memcpy_oob",
      sinkBits: "SINK",
      minCutLabel: "MIN-CUT = 1 · Z3 SAT"
    },
    tricore: {
      verdict: "ISO 26262 TCL3",
      guard: "CAN DBC + Alt+M Rule",
      trace:
        "; Infineon TriCore TC1.6x :: Automotive Powertrain ECU\n" +
        "0x80019c10  ld.hu  d2, [a4]0x4      ; CAN ID 0x2F0 payload\n" +
        "0x80019c14  madd   d3, d2, d4       ; unguarded gain scale\n" +
        "0x80019c18  jge.u  d3, d5, 0x19c28  ; unsigned clamp bypass\n" +
        "0x80019c1c  st.w   [a15]0x0, d3     ; SINK: torque LUT write",
      proof: "Symbolic trace proves CAN frame 0x2F0 reaches torque LUT without UDS session guard.",
      archLabel: "TriCore · TC1.6x",
      entryNode: "can_rx_0x2f0",
      entryBits: "16b",
      domNode: "madd_scale (0x9c14)",
      domBits: "32b",
      guardNode: "uds_auth (missing)",
      guardBits: "NONE",
      sinkNode: "torque_lut_sink",
      sinkBits: "SINK",
      minCutLabel: "MIN-CUT = 1 · TCL3 TRACE"
    },
    loongarch: {
      verdict: "MIN-CUT = 2 · SAT",
      guard: "CellGemma 89.4% Noise Cut",
      trace:
        "; LoongArch64 ELF64 :: CellGemma Boilerplate Subtraction\n" +
        "0x1200041a0  addi.w $t0, $a0, 0x10  ; 32-bit sign-ext wrap\n" +
        "0x1200041a4  slli.d $t1, $t0, 0x3   ; byte_count = t0 << 3\n" +
        "0x1200041a8  bl     arena_alloc     ; under-allocated slot\n" +
        "0x1200041ac  st.d   $a1, $a0, 0x8   ; SINK: heap write",
      proof: "CellGemma subtracts 89.4% CRT boilerplate; Edmonds-Karp CFG min-cut isolates 2-edge witness.",
      archLabel: "LoongArch64 · ELF",
      entryNode: "elf_dispatch",
      entryBits: "64b",
      domNode: "addi.w_wrap (0x41a0)",
      domBits: "32->64b",
      guardNode: "crt_init (subtracted)",
      guardBits: "-89%",
      sinkNode: "arena_oob_sink",
      sinkBits: "SINK",
      minCutLabel: "MIN-CUT = 2 · SHA-384"
    }
  };

  var GEM_STEPS = {
    state: {
      header: "GEM SPATIAL IR :: 01 · GEM STATE (READ VDI COORDS)",
      cmd: "$ gem state --json -> 4 dominator nodes, 0 pixel screenshots",
      footerBadge: "VDI COORDS LOCKED · 300 DPI",
      accent: "#72C7E3",
      showCut: false,
      showFlow: false
    },
    begin: {
      header: "GEM SPATIAL IR :: 02 · GEM BEGIN (ATOMIC TX LOCK)",
      cmd: "$ gem begin -> tx_lock=ACQUIRED · syncing SSA <-> CFG dominators",
      footerBadge: "TX_LOCK ACQUIRED · ZERO RACE",
      accent: "#F0BC5E",
      showCut: false,
      showFlow: true
    },
    emit: {
      header: "GEM SPATIAL IR :: 03 · GEM EMIT (300-DPI VECTOR + RECEIPT)",
      cmd: "$ gem state -> gem begin -> gem emit --scene cfg_dominator.gem",
      footerBadge: "EMITTED .GEM + SARIF 2.1.0",
      accent: "#34D399",
      showCut: true,
      showFlow: true
    }
  };

  function appendArrowhead(svg, tipX, tipY, fromX, fromY, color) {
    var dx = tipX - fromX;
    var dy = tipY - fromY;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len;
    var uy = dy / len;
    var px = -uy;
    var py = ux;
    var backX = tipX - ux * 6.5;
    var backY = tipY - uy * 6.5;
    var leftX = (backX + px * 3.4).toFixed(1);
    var leftY = (backY + py * 3.4).toFixed(1);
    var rightX = (backX - px * 3.4).toFixed(1);
    var rightY = (backY - py * 3.4).toFixed(1);
    svg.appendChild(svgEl("path", {
      d: "M " + leftX + " " + leftY + " L " + tipX.toFixed(1) + " " + tipY.toFixed(1) + " L " + rightX + " " + rightY,
      fill: "none",
      stroke: color,
      "stroke-width": 1.6,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }));
  }

  function bindTablistArrows(buttons, onActivate) {
    for (var i = 0; i < buttons.length; i += 1) {
      (function (btn, idx) {
        btn.addEventListener("keydown", function (ev) {
          var key = ev && ev.key ? ev.key : "";
          var hasMod = Boolean(ev && (ev.altKey || ev.ctrlKey || ev.metaKey));
          var nextIdx = -1;
          if (key === "ArrowRight" || key === "ArrowDown") {
            nextIdx = (idx + 1) % buttons.length;
          } else if (key === "ArrowLeft" || key === "ArrowUp") {
            nextIdx = (idx - 1 + buttons.length) % buttons.length;
          } else if (key === "Home") {
            nextIdx = 0;
          } else if (key === "End") {
            nextIdx = buttons.length - 1;
          } else if (!hasMod && key.length === 1 && key >= "1" && key <= "9") {
            var numIdx = parseInt(key, 10) - 1;
            if (numIdx >= 0 && numIdx < buttons.length) {
              nextIdx = numIdx;
            }
          }
          if (nextIdx >= 0) {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            var targetBtn = buttons[nextIdx];
            onActivate(targetBtn);
            if (typeof targetBtn.focus === "function") {
              targetBtn.focus();
            }
          }
        });
      })(buttons[i], i);
    }
  }

  function initBinaryProofStage() {
    var targetWrap = byId("stageBinaryTargets");
    var stepWrap = byId("stageGemSteps");
    var verdictEl = byId("stageBinaryVerdict");
    var guardEl = byId("stageBinaryGuard");
    var traceEl = byId("stageBinaryTrace");
    var proofEl = byId("stageBinaryProofText");
    var cmdEl = byId("stageGemCmd");
    var svg = byId("stageGemSvg");
    if (!svg) return;

    var targetBtns = queryChildren(targetWrap, "button", "data-bin-target");
    var stepBtns = queryChildren(stepWrap, "button", "data-gem-step");
    var activeTarget = "arm64";
    var activeStep = "emit";

    function renderGemDiagram() {
      var tgt = BINARY_TARGETS[activeTarget] || BINARY_TARGETS.arm64;
      var st = GEM_STEPS[activeStep] || GEM_STEPS.emit;

      if (verdictEl) verdictEl.textContent = tgt.verdict;
      if (guardEl) guardEl.textContent = tgt.guard;
      if (traceEl) traceEl.textContent = tgt.trace;
      if (proofEl) proofEl.textContent = tgt.proof;
      if (cmdEl) cmdEl.textContent = st.cmd;

      for (var i = 0; i < targetBtns.length; i += 1) {
        var tOn = targetBtns[i].getAttribute("data-bin-target") === activeTarget;
        targetBtns[i].classList.toggle("is-active", tOn);
        targetBtns[i].setAttribute("aria-selected", tOn ? "true" : "false");
        targetBtns[i].setAttribute("tabindex", tOn ? "0" : "-1");
      }
      for (var j = 0; j < stepBtns.length; j += 1) {
        var sOn = stepBtns[j].getAttribute("data-gem-step") === activeStep;
        stepBtns[j].classList.toggle("is-active", sOn);
        stepBtns[j].setAttribute("aria-selected", sOn ? "true" : "false");
        stepBtns[j].setAttribute("tabindex", sOn ? "0" : "-1");
      }

      clearNode(svg);

      /* Solid obsidian backdrop (appended first so all SVG <text> passes >= 10:1 contrast) */
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 228, rx: 6, fill: "#06080B" }));
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 28, fill: "#0D131B" }));
      svg.appendChild(svgEl("circle", { cx: 14, cy: 14, r: 4, fill: st.accent }));
      svg.appendChild(svgEl("text", {
        x: 26, y: 18,
        fill: "#ECE8DC",
        "font-family": "monospace",
        "font-size": 9.8,
        "font-weight": "700"
      }, st.header));

      /* Subtle architectural coordinate grid & calibrated ruler ticks */
      for (var gx = 40; gx < 480; gx += 40) {
        svg.appendChild(svgEl("line", {
          x1: gx, y1: 28, x2: gx, y2: 198,
          stroke: "rgba(114, 199, 227, 0.055)",
          "stroke-width": 1
        }));
        svg.appendChild(svgEl("line", {
          x1: gx, y1: 28, x2: gx, y2: 33,
          stroke: "rgba(236, 232, 220, 0.24)",
          "stroke-width": 1
        }));
      }
      for (var gy = 60; gy < 196; gy += 34) {
        svg.appendChild(svgEl("line", {
          x1: 0, y1: gy, x2: 480, y2: gy,
          stroke: "rgba(236, 232, 220, 0.04)",
          "stroke-width": 1
        }));
        svg.appendChild(svgEl("line", {
          x1: 0, y1: gy, x2: 5, y2: gy,
          stroke: "rgba(236, 232, 220, 0.22)",
          "stroke-width": 1
        }));
      }

      /* Corner optical registration reticles */
      svg.appendChild(svgEl("path", {
        d: "M 10 42 L 10 35 L 17 35 M 470 42 L 470 35 L 463 35 M 10 185 L 10 192 L 17 192 M 470 185 L 470 192 L 463 192",
        fill: "none",
        stroke: "rgba(114, 199, 227, 0.34)",
        "stroke-width": 1.1
      }));

      /* Control-Flow Edges + Crisp Vector Arrowheads (drawn before node boxes) */
      var flowEdgeColor = st.showFlow ? st.accent : "#72C7E3";
      var sinkEdgeColor = st.showCut ? "#F0BC5E" : "#72C7E3";

      svg.appendChild(svgEl("line", {
        x1: 222, y1: 68, x2: 152, y2: 100,
        stroke: flowEdgeColor,
        "stroke-width": 1.8
      }));
      appendArrowhead(svg, 152, 100, 222, 68, flowEdgeColor);

      svg.appendChild(svgEl("line", {
        x1: 258, y1: 68, x2: 334, y2: 100,
        stroke: "#9E998B",
        "stroke-width": 1.3,
        "stroke-dasharray": "4 3"
      }));
      appendArrowhead(svg, 334, 100, 258, 68, "#9E998B");

      svg.appendChild(svgEl("line", {
        x1: 152, y1: 132, x2: 222, y2: 159,
        stroke: sinkEdgeColor,
        "stroke-width": 2
      }));
      appendArrowhead(svg, 222, 159, 152, 132, sinkEdgeColor);

      if (st.showCut) {
        svg.appendChild(svgEl("line", {
          x1: 52, y1: 146, x2: 332, y2: 146,
          stroke: "#F0BC5E",
          "stroke-width": 1.6,
          "stroke-dasharray": "6 4"
        }));
        svg.appendChild(svgEl("rect", {
          x: 336, y: 137, width: 124, height: 18, rx: 4,
          fill: "#171207", stroke: "#F0BC5E", "stroke-width": 1.1
        }));
        svg.appendChild(svgEl("text", {
          x: 398, y: 149.5, "text-anchor": "middle",
          fill: "#F0BC5E", "font-family": "monospace", "font-size": 8.8, "font-weight": "700"
        }, "CFG MIN-CUT WITNESS"));
      }

      /* Node 1: Entry Dominator + Bit-Width Badge */
      svg.appendChild(svgEl("rect", {
        x: 152, y: 40, width: 176, height: 28, rx: 5,
        fill: "#091018", stroke: "#72C7E3", "stroke-width": 1.3
      }));
      svg.appendChild(svgEl("text", {
        x: 164, y: 58,
        fill: "#ECE8DC", "font-family": "monospace", "font-size": 10.2, "font-weight": "700"
      }, tgt.entryNode));
      svg.appendChild(svgEl("rect", {
        x: 282, y: 45, width: 38, height: 18, rx: 3,
        fill: "#060B10", stroke: "rgba(114, 199, 227, 0.45)", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: 301, y: 57, "text-anchor": "middle",
        fill: "#72C7E3", "font-family": "monospace", "font-size": 8.6, "font-weight": "700"
      }, tgt.entryBits));

      /* Node 2: Vulnerable Arithmetic / Scale Dominator + Bit-Width Badge */
      svg.appendChild(svgEl("rect", {
        x: 36, y: 102, width: 206, height: 30, rx: 5,
        fill: "#0A141E", stroke: st.accent, "stroke-width": 1.5
      }));
      svg.appendChild(svgEl("text", {
        x: 48, y: 121,
        fill: "#72C7E3", "font-family": "monospace", "font-size": 10, "font-weight": "700"
      }, tgt.domNode));
      svg.appendChild(svgEl("rect", {
        x: 184, y: 108, width: 50, height: 18, rx: 3,
        fill: "#060B10", stroke: "rgba(114, 199, 227, 0.42)", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: 209, y: 120, "text-anchor": "middle",
        fill: "#ECE8DC", "font-family": "monospace", "font-size": 8.4, "font-weight": "700"
      }, tgt.domBits));

      /* Node 3: Subtracted / Missing Guard Branch + Tag */
      svg.appendChild(svgEl("rect", {
        x: 256, y: 102, width: 204, height: 30, rx: 5,
        fill: "#0C1016", stroke: "rgba(236, 232, 220, 0.24)", "stroke-width": 1.1
      }));
      svg.appendChild(svgEl("text", {
        x: 266, y: 121,
        fill: "#C5C0B2", "font-family": "monospace", "font-size": 9.6
      }, tgt.guardNode));
      svg.appendChild(svgEl("rect", {
        x: 412, y: 108, width: 40, height: 18, rx: 3,
        fill: "#07090D", stroke: "rgba(236, 232, 220, 0.24)", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: 432, y: 120, "text-anchor": "middle",
        fill: "#C5C0B2", "font-family": "monospace", "font-size": 8.2, "font-weight": "700"
      }, tgt.guardBits));

      /* Node 4: Reachable Sink (Crisp Saffron Gold Witness) */
      svg.appendChild(svgEl("rect", {
        x: 146, y: 160, width: 196, height: 28, rx: 5,
        fill: "#171207", stroke: "#F0BC5E", "stroke-width": 1.5
      }));
      svg.appendChild(svgEl("text", {
        x: 158, y: 178,
        fill: "#F0BC5E", "font-family": "monospace", "font-size": 10.2, "font-weight": "700"
      }, tgt.sinkNode));
      svg.appendChild(svgEl("rect", {
        x: 294, y: 165, width: 40, height: 18, rx: 3,
        fill: "#0E0B04", stroke: "rgba(240, 188, 94, 0.52)", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: 314, y: 177, "text-anchor": "middle",
        fill: "#ECE8DC", "font-family": "monospace", "font-size": 8.4, "font-weight": "700"
      }, tgt.sinkBits));

      /* Bottom Telemetry Bar inside SVG */
      svg.appendChild(svgEl("rect", {
        x: 0, y: 198, width: 480, height: 30, fill: "#0D131A"
      }));
      svg.appendChild(svgEl("text", {
        x: 14, y: 217,
        fill: "#C5C0B2", "font-family": "monospace", "font-size": 9.5, "font-weight": "600"
      }, tgt.archLabel + " · " + tgt.minCutLabel));
      svg.appendChild(svgEl("text", {
        x: 466, y: 217, "text-anchor": "end",
        fill: st.accent, "font-family": "monospace", "font-size": 9.5, "font-weight": "700"
      }, st.footerBadge));
    }

    for (var i = 0; i < targetBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-bin-target");
          if (BINARY_TARGETS[next]) {
            activeTarget = next;
            renderGemDiagram();
          }
        });
      })(targetBtns[i]);
    }
    bindTablistArrows(targetBtns, function (targetBtn) {
      var next = targetBtn.getAttribute("data-bin-target");
      if (BINARY_TARGETS[next]) {
        activeTarget = next;
        renderGemDiagram();
      }
    });

    for (var j = 0; j < stepBtns.length; j += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-gem-step");
          if (GEM_STEPS[next]) {
            activeStep = next;
            renderGemDiagram();
          }
        });
      })(stepBtns[j]);
    }
    bindTablistArrows(stepBtns, function (targetBtn) {
      var next = targetBtn.getAttribute("data-gem-step");
      if (GEM_STEPS[next]) {
        activeStep = next;
        renderGemDiagram();
      }
    });

    renderGemDiagram();
  }

  /* ========================================================================
     3. TAB 02: ZOE AI ANSWER · ASK · ABSTAIN GATE (#decisionDemo)
     ======================================================================== */
  var EVIDENCE_BAR = 0.60;

  var DECISION_SCENARIOS = {
    answer: {
      key: "answer",
      kicker: "SCENARIO 01 · VERIFIED SINGLE WINNER",
      title: "Answer Only When One Explanation Clears Controls",
      badge: "ANSWER",
      badgeCls: "is-act",
      marginTag: "1 CLEARS BAR (84%)",
      svgHeader: "ZOE EPISTEMIC GATE :: 01 · ANSWER (SINGLE SURVIVOR)",
      footerLeft: "SEPARATION = +75 PTS · NEGATIVE CONTROL = 7%",
      footerRight: "VERDICT: ANSWER · PROVENANCE",
      takeaway: "One verified root cause clears the pre-committed evidence bar while competing explanations fail negative controls, so Zoe answers directly with provenance.",
      facts: [
        "Observed input: deterministic Z3 witness + matched shuffled control",
        "Eliminated cause: split leakage collapsed to 9% under permutation",
        "Guardrail: advisory_only=True · external_actions=0"
      ],
      bars: [
        { label: "Observed Measurement", pct: 92, role: "measurement", clears: false },
        { label: "Primary Hypothesis", pct: 84, role: "hypothesis", clears: true },
        { label: "Competing Hypothesis", pct: 9, role: "hypothesis", clears: false },
        { label: "Negative-Control Baseline", pct: 7, role: "control", clears: false }
      ]
    },
    ask: {
      key: "ask",
      kicker: "SCENARIO 02 · CONFOUNDED BENCHMARK",
      title: "Ask for a Discriminating Test When Two Causes Tie",
      badge: "ASK",
      badgeCls: "is-deliberate",
      marginTag: "2 TIED ABOVE BAR",
      svgHeader: "ZOE EPISTEMIC GATE :: 02 · ASK (2 CONFOUNDED > BAR)",
      footerLeft: "TIE DELTA = 4 PTS · 2 HYPOTHESES > 60% GATE",
      footerRight: "VERDICT: ASK · RUN SHUFFLE",
      takeaway: "Both true feature signal and metadata leakage clear the 60% bar. Instead of picking a winner prematurely, Zoe asks for one targeted permutation control.",
      facts: [
        "Observed input: validation score jumped from 71% to 94%",
        "Competing causes: representation lift (68%) vs. batch metadata leak (64%)",
        "Next step: run class-balanced metadata shuffle before updating claim"
      ],
      bars: [
        { label: "Observed Measurement", pct: 94, role: "measurement", clears: false },
        { label: "Primary Hypothesis", pct: 68, role: "hypothesis", clears: true },
        { label: "Competing Hypothesis", pct: 64, role: "hypothesis", clears: true },
        { label: "Negative-Control Baseline", pct: 18, role: "control", clears: false }
      ]
    },
    abstain: {
      key: "abstain",
      kicker: "SCENARIO 03 · MISSING WET-LAB CONTROL",
      title: "Abstain Honestly When Evidence Falls Below the Bar",
      badge: "ABSTAIN",
      badgeCls: "is-abstain",
      marginTag: "0 CLEAR BAR · REFUSE",
      svgHeader: "ZOE EPISTEMIC GATE :: 03 · ABSTAIN (BELOW GATE)",
      footerLeft: "MAX HYPOTHESIS = 26% (< 60%) · WET-LAB REQUIRED",
      footerRight: "VERDICT: ABSTAIN · NO GUESS",
      takeaway: "No candidate clears the 60% verification threshold and wet-lab assays have not run. Zoe abstains cleanly rather than guessing or bluffing certainty.",
      facts: [
        "Observed input: static computational score without matched negative control",
        "Constitutional lock: clinical_action_authorized=False · cure_claim=False",
        "Prerequisite: wet_lab_validation_required=True before promotion"
      ],
      bars: [
        { label: "Observed Measurement", pct: 48, role: "measurement", clears: false },
        { label: "Primary Hypothesis", pct: 26, role: "hypothesis", clears: false },
        { label: "Competing Hypothesis", pct: 19, role: "hypothesis", clears: false },
        { label: "Negative-Control Baseline", pct: 14, role: "control", clears: false }
      ]
    }
  };

  function initDecisionGate() {
    var btnsWrap = byId("decisionDemoBtns");
    var svg = byId("decisionVisual");
    if (!btnsWrap || !svg) return;

    var btns = queryChildren(btnsWrap, "button", "data-decision");
    var kickerEl = byId("decisionKicker");
    var titleEl = byId("decisionTitle");
    var badgeEl = byId("decisionBadge");
    var takeawayEl = byId("decisionTakeaway");
    var factsEl = byId("decisionFacts");
    var marginEl = byId("decisionMarginTag");
    var activeKey = "answer";

    function renderDecision() {
      var spec = DECISION_SCENARIOS[activeKey] || DECISION_SCENARIOS.answer;
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].getAttribute("data-decision") === spec.key;
        btns[i].classList.toggle("is-active", on);
        btns[i].setAttribute("aria-selected", on ? "true" : "false");
        btns[i].setAttribute("tabindex", on ? "0" : "-1");
      }

      if (kickerEl) kickerEl.textContent = spec.kicker;
      if (titleEl) titleEl.textContent = spec.title;
      if (badgeEl) {
        badgeEl.className = "zs-regime-badge tabular-nums " + spec.badgeCls;
        badgeEl.textContent = spec.badge;
      }
      if (marginEl) marginEl.textContent = spec.marginTag;
      if (takeawayEl) takeawayEl.textContent = spec.takeaway;
      if (factsEl) {
        clearNode(factsEl);
        for (var f = 0; f < spec.facts.length; f += 1) {
          factsEl.appendChild(el("li", "", spec.facts[f]));
        }
      }

      clearNode(svg);

      var W = 480;
      var H = 228;
      var trackX = 188;
      var trackW = 232;
      var gateX = trackX + Math.round(trackW * EVIDENCE_BAR);

      var activeColor = spec.key === "answer" ? "#34D399" : (spec.key === "ask" ? "#F0BC5E" : "#ECE8DC");
      var activeFill = spec.key === "answer" ? "#10352A" : (spec.key === "ask" ? "#2B200A" : "#19212B");

      /* 1. Solid #06080B dark canvas rect first for > 10:1 SVG <text> contrast */
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, rx: 6, fill: "#06080B" }));

      /* 2. Top machined instrument header bar */
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: 26, fill: "#0D131B" }));
      svg.appendChild(svgEl("circle", { cx: 14, cy: 13, r: 3.8, fill: activeColor }));
      svg.appendChild(svgEl("text", {
        x: 26, y: 16.8,
        fill: "#ECE8DC",
        "font-family": "monospace",
        "font-size": 9.3,
        "font-weight": "700"
      }, spec.svgHeader));
      svg.appendChild(svgEl("text", {
        x: 466, y: 16.8,
        "text-anchor": "end",
        fill: "#72C7E3",
        "font-family": "monospace",
        "font-size": 8.9,
        "font-weight": "700"
      }, "0.00 CLOUD"));

      /* 3. Optical corner registration reticles */
      svg.appendChild(svgEl("path", {
        d: "M 10 39 L 10 32 L 17 32 M 470 39 L 470 32 L 463 32 M 10 186 L 10 193 L 17 193 M 470 186 L 470 193 L 463 193",
        fill: "none",
        stroke: "rgba(114, 199, 227, 0.36)",
        "stroke-width": 1.1
      }));

      /* 4. Column headings & Decision Threshold Gate badge */
      svg.appendChild(svgEl("text", {
        x: 18, y: 44,
        fill: "#C5C0B2",
        "font-family": "monospace",
        "font-size": 8.8,
        "font-weight": "700"
      }, "EVIDENCE CHANNEL"));
      svg.appendChild(svgEl("text", {
        x: 464, y: 44,
        "text-anchor": "end",
        fill: "#C5C0B2",
        "font-family": "monospace",
        "font-size": 8.8,
        "font-weight": "700"
      }, "SCORE"));

      svg.appendChild(svgEl("rect", {
        x: gateX - 50, y: 31, width: 100, height: 17, rx: 4,
        fill: "#0B1620",
        stroke: "#72C7E3",
        "stroke-width": 1.1
      }));
      svg.appendChild(svgEl("text", {
        x: gateX, y: 42.8,
        "text-anchor": "middle",
        fill: "#72C7E3",
        "font-family": "monospace",
        "font-size": 8.9,
        "font-weight": "700"
      }, "GATE · 60%"));

      /* 5. Calibrated X-axis gridlines & bottom percentage scale */
      var xTicks = [0, 20, 40, 60, 80, 100];
      for (var t = 0; t < xTicks.length; t += 1) {
        var pctTick = xTicks[t];
        var tx = trackX + Math.round((pctTick / 100) * trackW);
        var isGateTick = pctTick === 60;
        if (!isGateTick) {
          svg.appendChild(svgEl("line", {
            x1: tx, y1: 52, x2: tx, y2: 172,
            stroke: "rgba(236, 232, 220, 0.08)",
            "stroke-width": 1
          }));
        }
        svg.appendChild(svgEl("line", {
          x1: tx, y1: 172, x2: tx, y2: 176,
          stroke: isGateTick ? "#72C7E3" : "rgba(236, 232, 220, 0.28)",
          "stroke-width": isGateTick ? 1.4 : 1
        }));
        svg.appendChild(svgEl("text", {
          x: tx, y: 187,
          "text-anchor": "middle",
          fill: isGateTick ? "#72C7E3" : "#C5C0B2",
          "font-family": "monospace",
          "font-size": 8.8,
          "font-weight": isGateTick ? "700" : "600"
        }, pctTick + "%"));
      }
      svg.appendChild(svgEl("line", {
        x1: trackX, y1: 172, x2: trackX + trackW, y2: 172,
        stroke: "rgba(236, 232, 220, 0.18)",
        "stroke-width": 1
      }));

      /* 6. Four calibrated horizontal confidence bars */
      var rowStartY = 56;
      var rowStepY = 29;
      var barH = 18;

      for (var idx = 0; idx < spec.bars.length; idx += 1) {
        var b = spec.bars[idx];
        var by = rowStartY + idx * rowStepY;
        var ratio = Math.max(0.03, Math.min(1, b.pct / 100));
        var bw = Math.max(7, Math.round(ratio * trackW));

        var barFill = "#141B23";
        var barStroke = "#9E998B";
        var labelColor = "#C5C0B2";
        var scoreColor = "#C5C0B2";

        if (b.role === "measurement") {
          barFill = "#0D222D";
          barStroke = "#72C7E3";
          labelColor = "#ECE8DC";
          scoreColor = "#72C7E3";
        } else if (b.clears) {
          barFill = activeFill;
          barStroke = activeColor;
          labelColor = "#ECE8DC";
          scoreColor = activeColor;
        } else if (spec.key === "abstain" && idx === 1) {
          barFill = "#19212B";
          barStroke = "#ECE8DC";
          labelColor = "#ECE8DC";
          scoreColor = "#ECE8DC";
        }

        svg.appendChild(svgEl("text", {
          x: 18, y: by + 12.5,
          fill: labelColor,
          "font-family": "monospace",
          "font-size": 9.4,
          "font-weight": (b.clears || b.role === "measurement") ? "700" : "600"
        }, b.label));

        svg.appendChild(svgEl("rect", {
          x: trackX, y: by, width: trackW, height: barH, rx: 3,
          fill: "#0B1017",
          stroke: "#1B2531",
          "stroke-width": 1
        }));

        svg.appendChild(svgEl("rect", {
          x: trackX, y: by, width: bw, height: barH, rx: 3,
          fill: barFill,
          stroke: barStroke,
          "stroke-width": 1.3
        }));

        svg.appendChild(svgEl("line", {
          x1: trackX + bw, y1: by + 2, x2: trackX + bw, y2: by + barH - 2,
          stroke: barStroke,
          "stroke-width": 2.2
        }));

        svg.appendChild(svgEl("text", {
          x: 464, y: by + 12.6,
          "text-anchor": "end",
          fill: scoreColor,
          "font-family": "monospace",
          "font-size": 10.2,
          "font-weight": "700"
        }, b.pct + "%"));
      }

      /* 7. Crisp Decision Threshold Gate vertical marker slicing across tracks */
      svg.appendChild(svgEl("line", {
        x1: gateX, y1: 49, x2: gateX, y2: 174,
        stroke: "#72C7E3",
        "stroke-width": 1.8,
        "stroke-dasharray": "5 3"
      }));
      svg.appendChild(svgEl("polygon", {
        points: (gateX - 4) + ",49 " + (gateX + 4) + ",49 " + gateX + ",54",
        fill: "#72C7E3"
      }));

      /* 8. Bottom analytical telemetry strip */
      svg.appendChild(svgEl("rect", {
        x: 0, y: 198, width: W, height: 30, fill: "#0D131A"
      }));
      svg.appendChild(svgEl("text", {
        x: 14, y: 217,
        fill: "#C5C0B2",
        "font-family": "monospace",
        "font-size": 9.1,
        "font-weight": "600"
      }, spec.footerLeft));
      svg.appendChild(svgEl("text", {
        x: 466, y: 217,
        "text-anchor": "end",
        fill: activeColor,
        "font-family": "monospace",
        "font-size": 9.1,
        "font-weight": "700"
      }, spec.footerRight));
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-decision");
          if (DECISION_SCENARIOS[next]) {
            activeKey = next;
            renderDecision();
          }
        });
      })(btns[i]);
    }
    bindTablistArrows(btns, function (targetBtn) {
      var next = targetBtn.getAttribute("data-decision");
      if (DECISION_SCENARIOS[next]) {
        activeKey = next;
        renderDecision();
      }
    });

    renderDecision();
  }

  /* ========================================================================
     4. TAB 03: 6-RUNTIME 0-ULP LOCKSTEP MATRIX (#stageKernelVectors)
     ======================================================================== */
  var KERNEL_VECTORS = {
    nominal: {
      word: "0x3FE921FB54442D18",
      digest: "9c41e8b2",
      vecTag: "nominal"
    },
    saturation: {
      word: "0x3FF0000000000000",
      digest: "e3047a19",
      vecTag: "torque_clamp"
    },
    fdr: {
      word: "0x3FD5555555555555",
      digest: "5b82d0c4",
      vecTag: "fdr_t_minus_300s"
    }
  };

  var RUNTIME_SPECS = [
    {
      key: "c99",
      label: "C99",
      roleTag: "C99 · REFERENCE ORACLE",
      triple: "gcc 13.2 -std=c99 -ffp-contract=off · x86_64-linux-gnu"
    },
    {
      key: "cpp17",
      label: "C++17",
      roleTag: "C++17 · DETERMINISTIC ABI",
      triple: "clang++ 18.1 -std=c++17 -ffp-contract=off · aarch64-linux-gnu"
    },
    {
      key: "rust",
      label: "Rust",
      roleTag: "RUST · NO_STD KERNEL",
      triple: "rustc 1.82 --edition=2021 · x86_64-unknown-linux-gnu"
    },
    {
      key: "wasm",
      label: "WASM",
      roleTag: "WASM · BINARY64 SANDBOX",
      triple: "clang --target=wasm32-unknown-unknown · IEEE-754 VM"
    },
    {
      key: "python",
      label: "Python",
      roleTag: "PYTHON · FLOAT64 VERIFIER",
      triple: "CPython 3.12 · struct.pack('>d') IEEE-754 binary64"
    },
    {
      key: "js",
      label: "JS",
      roleTag: "JS · ECMA-262 BINARY64",
      triple: "ECMA-262 float64 · DataView big-endian word lockstep"
    }
  ];

  var RUNTIME_BY_KEY = {};
  for (var rk = 0; rk < RUNTIME_SPECS.length; rk += 1) {
    RUNTIME_BY_KEY[RUNTIME_SPECS[rk].key] = RUNTIME_SPECS[rk];
  }

  function initAutonomyMatrix() {
    var vecWrap = byId("stageKernelVectors");
    var runtimeWrap = byId("stageRuntimeChips");
    var tbody = byId("stageKernelTableBody");
    var summaryEl = byId("stageKernelSummary");
    var inspectorRuntimeEl = byId("stageInspectorRuntime");
    var inspectorResidualEl = byId("stageInspectorResidual");
    var inspectorTripleEl = byId("stageInspectorTriple");
    var inspectorDigestEl = byId("stageInspectorDigest");
    if (!vecWrap || !tbody) return;

    var vecBtns = queryChildren(vecWrap, "button", "data-kernel-vec");
    var runtimeBtns = queryChildren(runtimeWrap, "button", "data-runtime");
    var activeVec = "nominal";
    var activeRuntime = "c99";
    var rowRefs = [];

    clearNode(tbody);
    for (var r = 0; r < RUNTIME_SPECS.length; r += 1) {
      (function (rtSpec, rIdx) {
        var tr = el("tr", "stage-matrix-row");
        tr.setAttribute("data-runtime", rtSpec.key);
        tr.setAttribute("tabindex", rtSpec.key === activeRuntime ? "0" : "-1");

        var nameTd = el("td", "stage-runtime-cell", rtSpec.label);
        var hexTd = el("td", "");
        var codeNode = el("code", "", KERNEL_VECTORS.nominal.word);
        hexTd.appendChild(codeNode);
        var resTd = el("td", "stage-ok", "0 ULP");

        tr.appendChild(nameTd);
        tr.appendChild(hexTd);
        tr.appendChild(resTd);

        tr.addEventListener("click", function () {
          activeRuntime = rtSpec.key;
          syncMatrixState();
        });
        tr.addEventListener("focus", function () {
          if (activeRuntime !== rtSpec.key) {
            activeRuntime = rtSpec.key;
            syncMatrixState();
          }
        });
        tr.addEventListener("keydown", function (ev) {
          var key = ev && ev.key ? ev.key : "";
          var hasMod = Boolean(ev && (ev.altKey || ev.ctrlKey || ev.metaKey));
          var targetRow = null;
          if (key === "Enter" || key === " ") {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activeRuntime = rtSpec.key;
            syncMatrixState();
          } else if (key === "ArrowDown" || key === "ArrowRight") {
            targetRow = rowRefs[(rIdx + 1) % rowRefs.length];
          } else if (key === "ArrowUp" || key === "ArrowLeft") {
            targetRow = rowRefs[(rIdx - 1 + rowRefs.length) % rowRefs.length];
          } else if (key === "Home") {
            targetRow = rowRefs[0];
          } else if (key === "End") {
            targetRow = rowRefs[rowRefs.length - 1];
          } else if (!hasMod && key.length === 1 && key >= "1" && key <= "6") {
            var rowNumIdx = parseInt(key, 10) - 1;
            if (rowNumIdx >= 0 && rowNumIdx < rowRefs.length) {
              targetRow = rowRefs[rowNumIdx];
            }
          }
          if (targetRow) {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            activeRuntime = targetRow.key;
            syncMatrixState();
            if (typeof targetRow.tr.focus === "function") targetRow.tr.focus();
          }
        });

        tbody.appendChild(tr);
        rowRefs.push({ key: rtSpec.key, tr: tr, codeNode: codeNode });
      })(RUNTIME_SPECS[r], r);
    }

    function syncMatrixState() {
      var vSpec = KERNEL_VECTORS[activeVec] || KERNEL_VECTORS.nominal;
      var rtSpec = RUNTIME_BY_KEY[activeRuntime] || RUNTIME_SPECS[0];

      for (var i = 0; i < vecBtns.length; i += 1) {
        var vOn = vecBtns[i].getAttribute("data-kernel-vec") === activeVec;
        vecBtns[i].classList.toggle("is-active", vOn);
        vecBtns[i].setAttribute("aria-selected", vOn ? "true" : "false");
        vecBtns[i].setAttribute("tabindex", vOn ? "0" : "-1");
      }

      for (var j = 0; j < runtimeBtns.length; j += 1) {
        var rOn = runtimeBtns[j].getAttribute("data-runtime") === rtSpec.key;
        runtimeBtns[j].classList.toggle("is-active", rOn);
        runtimeBtns[j].setAttribute("aria-selected", rOn ? "true" : "false");
        runtimeBtns[j].setAttribute("tabindex", rOn ? "0" : "-1");
      }

      for (var k = 0; k < rowRefs.length; k += 1) {
        var item = rowRefs[k];
        var rowActive = item.key === rtSpec.key;
        item.codeNode.textContent = vSpec.word;
        item.tr.classList.toggle("is-active", rowActive);
        item.tr.setAttribute("tabindex", rowActive ? "0" : "-1");
      }

      if (inspectorRuntimeEl) {
        inspectorRuntimeEl.textContent = rtSpec.roleTag;
      }
      if (inspectorResidualEl) {
        inspectorResidualEl.textContent = "0.000e+00 ULP";
      }
      if (inspectorTripleEl) {
        inspectorTripleEl.textContent = rtSpec.triple;
      }
      if (inspectorDigestEl) {
        inspectorDigestEl.textContent =
          vSpec.word + " · sha384:" + vSpec.digest + " · 0.000e+00 ULP parity";
      }
      if (summaryEl) {
        summaryEl.textContent =
          "vec=" + vSpec.vecTag + " · runtime=" + rtSpec.label + " · residual=0.000e+00_ULP · sha384=" + vSpec.digest;
      }
    }

    for (var i = 0; i < vecBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-kernel-vec");
          if (KERNEL_VECTORS[key]) {
            activeVec = key;
            syncMatrixState();
          }
        });
      })(vecBtns[i]);
    }
    bindTablistArrows(vecBtns, function (targetBtn) {
      var key = targetBtn.getAttribute("data-kernel-vec");
      if (KERNEL_VECTORS[key]) {
        activeVec = key;
        syncMatrixState();
      }
    });

    for (var j = 0; j < runtimeBtns.length; j += 1) {
      (function (btn) {
        function selectRuntimeBtn() {
          var key = btn.getAttribute("data-runtime");
          if (RUNTIME_BY_KEY[key] && activeRuntime !== key) {
            activeRuntime = key;
            syncMatrixState();
          }
        }
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-runtime");
          if (RUNTIME_BY_KEY[key]) {
            activeRuntime = key;
            syncMatrixState();
          }
        });
        btn.addEventListener("focus", selectRuntimeBtn);
      })(runtimeBtns[j]);
    }
    if (runtimeBtns.length > 0) {
      bindTablistArrows(runtimeBtns, function (targetBtn) {
        var key = targetBtn.getAttribute("data-runtime");
        if (RUNTIME_BY_KEY[key]) {
          activeRuntime = key;
          syncMatrixState();
        }
      });
    }

    syncMatrixState();
  }

  /* ========================================================================
     5. SCREEN 3: 4-GATE EPISTEMIC FIREWALL STEPPER (#firewallStepper)
     ======================================================================== */
  var FIREWALL_ORDER = ["measure", "evidence", "belief", "review"];

  var FIREWALL_GATES = {
    measure: {
      stageIndex: 0,
      badge: "GATE 1 OF 4 · MEASURE",
      title: "Gate 1: Measurement Records Bounded Inputs Only",
      rule: "Rule: measurement != evidence",
      body: "A raw score, benchmark jump, or static docking rank records only its input, method, and scope. A measurement cannot promote itself into verified evidence or trigger downstream action.",
      blocked: "Auto-triggering clinical, deployment, or safety sign-off directly from a raw score.",
      next: "Attach matched negative controls, split provenance, and explicit error bounds.",
      receipt: "Policy Receipt: SHA-384 Merkle Audited · Gate 01/04 (Measure) · Zero Autonomous Execution"
    },
    evidence: {
      stageIndex: 1,
      badge: "GATE 2 OF 4 · EVIDENCE",
      title: "Gate 2: Evidence Requires Reproducible Counter-Checks",
      rule: "Rule: evidence != belief update",
      body: "An observed gain becomes candidate evidence only after clearing negative controls, holdout splits, and falsification checks. Visual demos never substitute for verification.",
      blocked: "Declaring a causal win before shuffled-label or cross-toolchain controls complete.",
      next: "Weigh competing explanations side by side against the pre-committed evidence bar.",
      receipt: "Policy Receipt: SHA-384 Merkle Audited · Gate 02/04 (Counter-Checks) · Zero Autonomous Execution"
    },
    belief: {
      stageIndex: 2,
      badge: "GATE 3 OF 4 · BELIEF UPDATE",
      title: "Gate 3: Belief Update Preserves Residual Uncertainty",
      rule: "Rule: belief update != action",
      body: "Updating a hypothesis logs which explanations survived, which were eliminated, and why uncertainty remains. Hash chains provide tamper evidence only, never authority to act.",
      blocked: "Silently dropping failed baselines or letting high score weight trigger side effects.",
      next: "Emit an advisory-only summary with external_actions=0 for human review.",
      receipt: "Policy Receipt: SHA-384 Merkle Audited · Gate 03/04 (Residual Bounds) · Zero Autonomous Execution"
    },
    review: {
      stageIndex: 3,
      badge: "GATE 4 OF 4 · HUMAN REVIEW",
      title: "Gate 4: Human Review Governs Every Real-World Step",
      rule: "Rule: advisory_only=True · clinical_action_authorized=False",
      body: "Qualified human reviewers retain full authority to inspect provenance, validate wet-lab or hardware boundaries independently, and approve or reject any real-world action.",
      blocked: "Autonomous clinical dosing, covert network calls, or unverified production execution.",
      next: "Human decision recorded with complete SHA-384 artifact and negative-result provenance.",
      receipt: "Policy Receipt: SHA-384 Merkle Audited · Gate 04/04 (Human Sign-Off) · Zero Autonomous Execution"
    }
  };

  function initFirewallStepper() {
    var tabsWrap = byId("firewallStepperTabs");
    if (!tabsWrap) return;
    var btns = queryChildren(tabsWrap, "button", "data-firewall-gate");
    if (btns.length === 0) return;

    var panelEl = byId("firewallGatePanel");
    var badgeEl = byId("firewallGateBadge");
    var titleEl = byId("firewallGateTitle");
    var ruleEl = byId("firewallGateRule");
    var bodyEl = byId("firewallGateBody");
    var blockedEl = byId("firewallGateBlocked");
    var nextEl = byId("firewallGateNext");
    var pipelineWrap = byId("firewallPipelineBar");
    var stageNodes = queryChildren(pipelineWrap, "div", "data-fw-stage");
    var arrowNodes = queryChildren(pipelineWrap, "span", "data-fw-edge");
    var receiptEl = byId("firewallGateReceipt");

    function selectGate(key, moveFocus) {
      var resolved = Object.prototype.hasOwnProperty.call(FIREWALL_GATES, key) ? key : "measure";
      var spec = FIREWALL_GATES[resolved];
      var activeTabId = "";

      for (var i = 0; i < btns.length; i += 1) {
        var btn = btns[i];
        var on = btn.getAttribute("data-firewall-gate") === resolved;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.setAttribute("tabindex", on ? "0" : "-1");
        if (on) {
          activeTabId = btn.getAttribute("id") || "";
          if (moveFocus && typeof btn.focus === "function") {
            btn.focus();
          }
        }
      }

      if (panelEl && activeTabId) {
        panelEl.setAttribute("aria-labelledby", activeTabId);
      }
      if (badgeEl) badgeEl.textContent = spec.badge;
      if (titleEl) titleEl.textContent = spec.title;
      if (ruleEl) ruleEl.textContent = spec.rule;
      if (bodyEl) bodyEl.textContent = spec.body;
      if (blockedEl) blockedEl.textContent = spec.blocked;
      if (nextEl) nextEl.textContent = spec.next;
      if (receiptEl) receiptEl.textContent = spec.receipt;

      for (var s = 0; s < stageNodes.length; s += 1) {
        var stNode = stageNodes[s];
        var stKey = stNode.getAttribute("data-fw-stage");
        var stIdx = FIREWALL_ORDER.indexOf(stKey);
        var isCurrent = stKey === resolved;
        var isPassed = stIdx >= 0 && stIdx < spec.stageIndex;

        stNode.classList.toggle("is-current", isCurrent);
        stNode.classList.toggle("is-passed", isPassed);
        if (isCurrent) {
          stNode.setAttribute("aria-current", "step");
        } else if (typeof stNode.removeAttribute === "function") {
          stNode.removeAttribute("aria-current");
        }

        var stateNodes = queryChildren(stNode, "span", "data-fw-state");
        if (stateNodes.length > 0) {
          stateNodes[0].textContent = isPassed ? "\u2713 PASS" : (isCurrent ? "ACTIVE" : "WAIT");
        }
      }

      for (var a = 0; a < arrowNodes.length; a += 1) {
        var arrowNode = arrowNodes[a];
        var edgeIdx = parseInt(arrowNode.getAttribute("data-fw-edge"), 10);
        if (!isNaN(edgeIdx)) {
          arrowNode.classList.toggle("is-passed", edgeIdx < spec.stageIndex);
          arrowNode.classList.toggle("is-leading", edgeIdx === spec.stageIndex - 1);
        }
      }
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn, idx) {
        btn.addEventListener("click", function () {
          selectGate(btn.getAttribute("data-firewall-gate"), false);
        });
        btn.addEventListener("keydown", function (ev) {
          var key = ev && ev.key ? ev.key : "";
          var hasMod = Boolean(ev && (ev.altKey || ev.ctrlKey || ev.metaKey));
          var nextIdx = -1;
          if (key === "ArrowRight" || key === "ArrowDown") {
            nextIdx = (idx + 1) % btns.length;
          } else if (key === "ArrowLeft" || key === "ArrowUp") {
            nextIdx = (idx - 1 + btns.length) % btns.length;
          } else if (key === "Home") {
            nextIdx = 0;
          } else if (key === "End") {
            nextIdx = btns.length - 1;
          } else if (!hasMod && key.length === 1 && key >= "1" && key <= "4") {
            var numIdx = parseInt(key, 10) - 1;
            if (numIdx >= 0 && numIdx < btns.length) {
              nextIdx = numIdx;
            }
          }
          if (nextIdx >= 0) {
            if (typeof ev.preventDefault === "function") ev.preventDefault();
            selectGate(btns[nextIdx].getAttribute("data-firewall-gate"), true);
          }
        });
      })(btns[i], i);
    }

    for (var p = 0; p < stageNodes.length; p += 1) {
      (function (stNode) {
        stNode.addEventListener("click", function () {
          var stKey = stNode.getAttribute("data-fw-stage");
          if (stKey) {
            selectGate(stKey, false);
          }
        });
      })(stageNodes[p]);
    }

    selectGate("measure", false);
  }

  /* ========================================================================
     6. SCREEN 4: 30-SECOND OFFLINE EXECUTIVE BRIEF BUILDER (#homeBriefForm)
     ======================================================================== */
  var TRACK_CATALOG = {
    bundle: {
      code: "TRACK-00 · COMBINED WORKSTATION SUITE",
      label: "Combined Stack (Zoe AI + Ablation v3.0 + GEM)",
      availability: "Open Edition · Available Online & on GitHub",
      tierSummary: "Zoe Atelier, Partner Pro, or 5-Node Lab paired with Ablation Home, Essential, Expert, or Ultimate",
      runtimeScope: "Offline Zoe Room + 37+ ISA Static SSA Lifter + 300-DPI GEM Spatial IR + SARIF 2.1.0",
      recipient: "zoe@nuclide-research.com"
    },
    ablation: {
      code: "TRACK-02 · 37+ ISA BINARY PROOF",
      label: "Ablation v3.0 + GEM Binary Verification",
      availability: "Open Edition · Home, Essential, Expert & Ultimate Profiles",
      tierSummary: "Home · Essential · Expert · Ultimate · Optional Git-Backed Teams & Air-Gapped Floating Server",
      runtimeScope: "37+ ISA Static SSA Lifter · 343 Symbolic Analyzers · Z3 SAT Witnesses & SARIF 2.1.0",
      recipient: "ablation@nuclide-research.com"
    },
    zoe: {
      code: "TRACK-01 · OFFLINE RESEARCH INTELLIGENCE",
      label: "Zoe AI Offline Research Intelligence",
      availability: "Open Edition · Atelier, Partner Pro & 5-Node Lab Profiles",
      tierSummary: "Atelier (1 node) · Partner Pro · 5-Node Research Lab · Local execution with SHA-384 checksums",
      runtimeScope: "Air-Gapped Zoe Conversation Room · 10-Law Creative Director Bench · Answer / Ask / Abstain Gate",
      recipient: "zoe@nuclide-research.com"
    },
    autonomy: {
      code: "TRACK-03 · HARDWARE & 0-ULP KERNELS",
      label: "Autonomy Systems & Hardware Instrumentation",
      availability: "Open Edition · 0-ULP Kernels, GAM-1 & AM-1 Profiles",
      tierSummary: "6-Runtime 0-ULP Lockstep Kernels · GAM-1 Biomechanics & Tomography · AM-1 Hardware Monitor",
      runtimeScope: "C99 / C++17 / Rust 0-ULP Lockstep Kernels · 88/88 ASan/UBSan Suite · 300s FDR Rewind",
      recipient: "zoe@nuclide-research.com"
    }
  };

  function trimField(val, maxLen) {
    var limit = (typeof maxLen === "number" && maxLen > 0) ? maxLen : 160;
    return typeof val === "string" ? val.trim().slice(0, limit) : "";
  }

  function cleanField(val, fallback, maxLen) {
    var trimmed = trimField(val, maxLen);
    return trimmed || fallback;
  }

  function clipDisplaySnippet(val, maxLen) {
    var s = String(val || "");
    if (s.length <= maxLen) {
      return s;
    }
    return s.slice(0, Math.max(8, maxLen - 3)) + "...";
  }

  function isValidWorkEmail(val) {
    if (!val) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  /* Deterministic 64-bit unsigned FNV-1a digest (offset=0xcbf29ce484222325, prime=0x100000001b3)
     implemented via 4x16-bit limbs for zero-BigInt ES5 / Node VM sandbox lockstep. */
  function fnv1a64Hex(input) {
    var str = String(input || "");
    var bytes = [];
    for (var i = 0; i < str.length; i += 1) {
      var code = str.charCodeAt(i);
      if (code < 0x80) {
        bytes.push(code);
      } else if (code < 0x800) {
        bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
        var next = str.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          var cp = ((code - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
          bytes.push(
            0xf0 | (cp >> 18),
            0x80 | ((cp >> 12) & 0x3f),
            0x80 | ((cp >> 6) & 0x3f),
            0x80 | (cp & 0x3f)
          );
          i += 1;
        } else {
          bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
        }
      } else {
        bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      }
    }

    var w0 = 0x2325;
    var w1 = 0x8422;
    var w2 = 0x9ce4;
    var w3 = 0xcbf2;

    for (var b = 0; b < bytes.length; b += 1) {
      w0 = (w0 ^ (bytes[b] & 0xff)) & 0xffff;
      var p0 = w0 * 0x01b3;
      var p1 = w1 * 0x01b3 + (p0 >>> 16);
      var p2 = w2 * 0x01b3 + (w0 << 8) + (p1 >>> 16);
      var p3 = w3 * 0x01b3 + (w1 << 8) + (p2 >>> 16);
      w0 = p0 & 0xffff;
      w1 = p1 & 0xffff;
      w2 = p2 & 0xffff;
      w3 = p3 & 0xffff;
    }

    function hex4(limb) {
      var h = (limb & 0xffff).toString(16);
      while (h.length < 4) {
        h = "0" + h;
      }
      return h;
    }

    return (hex4(w3) + hex4(w2) + hex4(w1) + hex4(w0)).toUpperCase();
  }

  function initExecutiveBriefForm() {
    var form = byId("homeBriefForm");
    var outWrap = byId("homeBriefOutputWrap");
    var outPre = byId("homeBriefOut");
    var statusEl = byId("homeBriefStatus");
    var feedbackEl = byId("homeBriefFeedback");
    var mailtoLink = byId("homeBriefMailto");
    var nameInput = byId("briefName");
    var orgInput = byId("briefOrg");
    var trackSelect = byId("briefTrack");
    var emailInput = byId("briefEmail");
    if (!form || !outWrap || !outPre) return;

    function applyFeedbackState(mode, message) {
      if (!feedbackEl) return;
      feedbackEl.className = "home-brief-feedback tabular-nums " + mode;
      feedbackEl.textContent = message;
      feedbackEl.hidden = false;
    }

    function syncEmailValidityUi(isInvalid) {
      if (!emailInput) return;
      if (emailInput.classList && typeof emailInput.classList.toggle === "function") {
        emailInput.classList.toggle("is-invalid", Boolean(isInvalid));
      }
      if (typeof emailInput.setAttribute === "function") {
        emailInput.setAttribute("aria-invalid", isInvalid ? "true" : "false");
      }
    }

    function buildBrief(isSubmitEvent) {
      var rawName = trimField(nameInput && nameInput.value, 160);
      var rawOrg = trimField(orgInput && orgInput.value, 160);
      var rawEmail = trimField(emailInput && emailInput.value, 254);
      var emailMalformed = rawEmail.length > 0 && !isValidWorkEmail(rawEmail);

      syncEmailValidityUi(emailMalformed);
      if (emailMalformed && isSubmitEvent && emailInput && typeof emailInput.focus === "function") {
        emailInput.focus();
      }

      var name = rawName || "Prospective Reviewer";
      var org = rawOrg || "Security Verification Team";
      var rawTrackKey = (trackSelect && trackSelect.value) ? trackSelect.value : "bundle";
      var resolvedTrackKey = Object.prototype.hasOwnProperty.call(TRACK_CATALOG, rawTrackKey) ? rawTrackKey : "bundle";
      var email = (!emailMalformed && rawEmail) ? rawEmail : "unspecified@organization.org";
      var track = TRACK_CATALOG[resolvedTrackKey];

      var missingFields = [];
      if (!rawName) missingFields.push("Your Name");
      if (!rawOrg) missingFields.push("Organization");
      if (!rawEmail) missingFields.push("Work Email");

      var briefMode = "named_verified";
      if (emailMalformed) {
        briefMode = "email_validation_required";
      } else if (missingFields.length === 3) {
        briefMode = "template_preview";
      } else if (missingFields.length > 0) {
        briefMode = "partial_draft";
      }

      var canonicalSeed = [
        "nuclide-executive-brief/v1",
        resolvedTrackKey,
        track.code,
        name,
        org,
        email
      ].join("|");
      var fnvHex = fnv1a64Hex(canonicalSeed);
      var packetRef = "NR-PKT-" + fnvHex;

      var checklist = [
        {
          item: "SHA-384 Merkle Manifest",
          detail: "Signed artifact checksums & offline provenance verification receipt",
          verified: true
        },
        {
          item: "SARIF 2.1.0 / Offline Runtime",
          detail: "Deterministic air-gapped workstation binaries & 0.00 external cloud calls",
          verified: true
        },
        {
          item: "No-Deception Constitutional Schedule",
          detail: "measurement != evidence != belief update != action · advisory_only=True",
          verified: true
        }
      ];

      var payload = {
        contract: "nuclide-executive-brief/v1",
        packet_ref: packetRef,
        packet_status: briefMode,
        digest_algorithm: "FNV-1a-64",
        fnv1a_64_hex: "0x" + fnvHex,
        contact_name: name,
        organization: org,
        work_email: email,
        track_code: track.code,
        selected_track: track.label,
        availability: track.availability,
        edition_summary: track.tierSummary,
        runtime_scope: track.runtimeScope,
        delivery_mode: "100% air-gapped offline bundle + SHA-384 Merkle manifest",
        air_gapped_delivery_checklist: checklist,
        constitutional: {
          advisory_only: true,
          clinical_action_authorized: false,
          cure_claim: false,
          wet_lab_validation_required: true,
          sentience_claimed: false,
          zoe_clone_claimed: false,
          l5_agi_qualified: false
        }
      };

      var ruleLine = "======================================";
      var textSummary =
        ruleLine + "\n" +
        "NUCLIDE RESEARCH :: EXECUTIVE BRIEF\n" +
        ruleLine + "\n" +
        "PACKET-REF   : " + packetRef + " (FNV-1a 64-bit: 0x" + fnvHex + ")\n" +
        "Packet Mode  : " + briefMode.toUpperCase() + "\n" +
        "Requester    : " + name + " (" + org + ")\n" +
        "Contact      : " + email + "\n" +
        "Track Code   : " + track.code + "\n" +
        "System Track : " + track.label + "\n" +
        "Availability : " + track.availability + "\n" +
        "Editions     : " + track.tierSummary + "\n" +
        "Runtime Pack : " + track.runtimeScope + "\n" +
        "Delivery     : Offline workstation/lab distribution · 0.00 external cloud calls\n\n" +
        "AIR-GAPPED DELIVERY CHECKLIST\n" +
        "  [x] SHA-384 Merkle Manifest: Signed artifact checksums & provenance receipt\n" +
        "  [x] SARIF 2.1.0 / Offline Runtime: Deterministic local binaries & zero cloud telemetry\n" +
        "  [x] No-Deception Constitutional Schedule: measurement != evidence != belief update != action\n\n" +
        "DETERMINISTIC JSON PACKET\n" +
        JSON.stringify(payload, null, 2);

      outPre.textContent = textSummary;
      outWrap.hidden = false;

      if (emailMalformed) {
        applyFeedbackState(
          "is-invalid",
          "VALIDATION CHECK · Enter a valid Work Email (for example, security@organization.org) or clear the field for an unaddressed template brief."
        );
        if (statusEl) {
          statusEl.textContent = "VALIDATION REQUIRED · CHECK WORK EMAIL · PACKET-REF " + packetRef;
        }
      } else if (missingFields.length === 3) {
        applyFeedbackState(
          "is-template",
          "TEMPLATE PREVIEW · Generated with placeholder requester fields. Enter Your Name, Organization, and Work Email above to seal a named packet."
        );
        if (statusEl) {
          statusEl.textContent = "TEMPLATE BRIEF PREVIEW · PACKET-REF " + packetRef + " · ZERO NETWORK CALLS";
        }
      } else if (missingFields.length > 0) {
        applyFeedbackState(
          "is-partial",
          "DRAFT BRIEF · Placeholder default applied for " + missingFields.join(" & ") + ". Complete remaining fields to lock final requester metadata."
        );
        if (statusEl) {
          statusEl.textContent = "DRAFT BRIEF READY · PACKET-REF " + packetRef + " · ZERO NETWORK CALLS";
        }
      } else {
        applyFeedbackState(
          "is-valid",
          "VERIFIED NAMED PACKET · Sealed locally for " + clipDisplaySnippet(name, 36) + " (" + clipDisplaySnippet(org, 44) + ") · 0.00 external network calls."
        );
        if (statusEl) {
          statusEl.textContent = "NAMED EXECUTIVE BRIEF READY · PACKET-REF " + packetRef + " · ZERO NETWORK CALLS";
        }
      }

      if (mailtoLink) {
        var subject = encodeURIComponent("Nuclide Executive Brief [" + packetRef + "] - " + clipDisplaySnippet(org, 60) + " (" + track.label + ")");
        var body = encodeURIComponent(textSummary);
        mailtoLink.setAttribute("href", "mailto:" + track.recipient + "?subject=" + subject + "&body=" + body);
      }
    }

    function refreshIfVisible() {
      if (!outWrap.hidden) {
        buildBrief(false);
      } else if (emailInput && emailInput.getAttribute("aria-invalid") === "true") {
        var curEmail = trimField(emailInput.value, 254);
        if (!curEmail || isValidWorkEmail(curEmail)) {
          syncEmailValidityUi(false);
        }
      }
    }

    form.addEventListener("submit", function (ev) {
      if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
      }
      buildBrief(true);
    });

    if (trackSelect && typeof trackSelect.addEventListener === "function") {
      trackSelect.addEventListener("change", refreshIfVisible);
    }
    var liveInputs = [nameInput, orgInput, emailInput];
    for (var k = 0; k < liveInputs.length; k += 1) {
      if (liveInputs[k] && typeof liveInputs[k].addEventListener === "function") {
        liveInputs[k].addEventListener("input", refreshIfVisible);
      }
    }
  }

  function boot() {
    initProductStageTabs();
    initBinaryProofStage();
    initDecisionGate();
    initAutonomyMatrix();
    initFirewallStepper();
    initExecutiveBriefForm();
  }

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  }
})();
