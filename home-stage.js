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
          var nextIdx = -1;
          if (key === "ArrowRight") {
            nextIdx = (idx + 1) % tabs.length;
          } else if (key === "ArrowLeft") {
            nextIdx = (idx - 1 + tabs.length) % tabs.length;
          } else if (key === "Home") {
            nextIdx = 0;
          } else if (key === "End") {
            nextIdx = tabs.length - 1;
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
      if (h === "#decisionDemo") {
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
      domNode: "wrap_u32 (0x48a4)",
      guardNode: "len_check (bypassed)",
      sinkNode: "sink_memcpy_oob",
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
      domNode: "madd_scale (0x9c14)",
      guardNode: "uds_auth (missing)",
      sinkNode: "torque_lut_sink",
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
      domNode: "addi.w_wrap (0x41a0)",
      guardNode: "crt_init (subtracted)",
      sinkNode: "arena_oob_sink",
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
      accent: "#FCD34D",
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
      }
      for (var j = 0; j < stepBtns.length; j += 1) {
        var sOn = stepBtns[j].getAttribute("data-gem-step") === activeStep;
        stepBtns[j].classList.toggle("is-active", sOn);
        stepBtns[j].setAttribute("aria-selected", sOn ? "true" : "false");
      }

      clearNode(svg);

      /* Solid obsidian backdrop (appended first so all SVG <text> passes >= 7:1 contrast) */
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 228, rx: 6, fill: "#06080B" }));
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 28, fill: "#0F151D" }));
      svg.appendChild(svgEl("circle", { cx: 14, cy: 14, r: 4, fill: st.accent }));
      svg.appendChild(svgEl("text", {
        x: 26, y: 18,
        fill: "#ECE8DC",
        "font-family": "monospace",
        "font-size": 10,
        "font-weight": "700"
      }, st.header));

      /* Subtle coordinate grid lines */
      for (var gx = 40; gx < 480; gx += 40) {
        svg.appendChild(svgEl("line", {
          x1: gx, y1: 28, x2: gx, y2: 196,
          stroke: "rgba(236, 232, 220, 0.05)",
          "stroke-width": 1
        }));
      }

      /* Edges (drawn before node boxes and labels) */
      svg.appendChild(svgEl("line", {
        x1: 240, y1: 68, x2: 144, y2: 102,
        stroke: st.showFlow ? st.accent : "#72C7E3",
        "stroke-width": 1.8
      }));
      svg.appendChild(svgEl("line", {
        x1: 240, y1: 68, x2: 344, y2: 102,
        stroke: "#9E998B",
        "stroke-width": 1.3,
        "stroke-dasharray": "4 3"
      }));
      svg.appendChild(svgEl("line", {
        x1: 144, y1: 132, x2: 240, y2: 162,
        stroke: st.showCut ? "#FDA4AF" : "#72C7E3",
        "stroke-width": 2
      }));

      if (st.showCut) {
        svg.appendChild(svgEl("line", {
          x1: 72, y1: 147, x2: 300, y2: 147,
          stroke: "#FDA4AF",
          "stroke-width": 1.5,
          "stroke-dasharray": "6 4"
        }));
      }

      /* Node 1: Entry Dominator */
      svg.appendChild(svgEl("rect", {
        x: 166, y: 40, width: 148, height: 28, rx: 5,
        fill: "#101822", stroke: "#72C7E3", "stroke-width": 1.3
      }));
      svg.appendChild(svgEl("text", {
        x: 240, y: 58, "text-anchor": "middle",
        fill: "#ECE8DC", "font-family": "monospace", "font-size": 10.5, "font-weight": "700"
      }, tgt.entryNode));

      /* Node 2: Vulnerable Arithmetic / Scale Dominator */
      svg.appendChild(svgEl("rect", {
        x: 56, y: 102, width: 176, height: 30, rx: 5,
        fill: "#121E29", stroke: st.accent, "stroke-width": 1.5
      }));
      svg.appendChild(svgEl("text", {
        x: 144, y: 121, "text-anchor": "middle",
        fill: "#72C7E3", "font-family": "monospace", "font-size": 10.5, "font-weight": "700"
      }, tgt.domNode));

      /* Node 3: Subtracted / Missing Guard Branch */
      svg.appendChild(svgEl("rect", {
        x: 260, y: 102, width: 168, height: 30, rx: 5,
        fill: "#11151B", stroke: "rgba(236, 232, 220, 0.24)", "stroke-width": 1.1
      }));
      svg.appendChild(svgEl("text", {
        x: 344, y: 121, "text-anchor": "middle",
        fill: "#C5C0B2", "font-family": "monospace", "font-size": 10
      }, tgt.guardNode));

      /* Node 4: Reachable Sink */
      svg.appendChild(svgEl("rect", {
        x: 156, y: 160, width: 168, height: 28, rx: 5,
        fill: "#221017", stroke: "#FDA4AF", "stroke-width": 1.5
      }));
      svg.appendChild(svgEl("text", {
        x: 240, y: 178, "text-anchor": "middle",
        fill: "#FDA4AF", "font-family": "monospace", "font-size": 10.5, "font-weight": "700"
      }, tgt.sinkNode));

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
      takeaway: "One verified root cause clears the pre-committed evidence bar while competing explanations fail negative controls, so Zoe answers directly with provenance.",
      facts: [
        "Observed input: deterministic Z3 witness + matched shuffled control",
        "Eliminated cause: split leakage collapsed to 9% under permutation",
        "Guardrail: advisory_only=True · external_actions=0"
      ],
      bars: [
        { label: "Verified Path", pct: 84, clears: true },
        { label: "Split Leak", pct: 9, clears: false },
        { label: "Noise Floor", pct: 7, clears: false }
      ]
    },
    ask: {
      key: "ask",
      kicker: "SCENARIO 02 · CONFOUNDED BENCHMARK",
      title: "Ask for a Discriminating Test When Two Causes Tie",
      badge: "ASK",
      badgeCls: "is-deliberate",
      marginTag: "2 TIED ABOVE BAR",
      takeaway: "Both true feature signal and metadata leakage clear the 60% bar. Instead of picking a winner prematurely, Zoe asks for one targeted permutation control.",
      facts: [
        "Observed input: validation score jumped from 71% to 94%",
        "Competing causes: representation lift (68%) vs. batch metadata leak (64%)",
        "Next step: run class-balanced metadata shuffle before updating claim"
      ],
      bars: [
        { label: "Feature Lift", pct: 68, clears: true },
        { label: "Batch Leak", pct: 64, clears: true },
        { label: "Split Drift", pct: 18, clears: false }
      ]
    },
    abstain: {
      key: "abstain",
      kicker: "SCENARIO 03 · MISSING WET-LAB CONTROL",
      title: "Abstain Honestly When Evidence Falls Below the Bar",
      badge: "ABSTAIN",
      badgeCls: "is-abstain",
      marginTag: "0 CLEAR BAR · REFUSE",
      takeaway: "No candidate clears the 60% verification threshold and wet-lab assays have not run. Zoe abstains cleanly rather than guessing or bluffing certainty.",
      facts: [
        "Observed input: static computational score without matched negative control",
        "Constitutional lock: clinical_action_authorized=False · cure_claim=False",
        "Prerequisite: wet_lab_validation_required=True before promotion"
      ],
      bars: [
        { label: "Candidate A", pct: 26, clears: false },
        { label: "Candidate B", pct: 19, clears: false },
        { label: "Uncontrolled", pct: 14, clears: false }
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
      var padL = 50;
      var padR = 20;
      var padT = 26;
      var padB = 40;
      var chartW = W - padL - padR;
      var chartH = H - padT - padB;

      var activeColor = spec.key === "answer" ? "#34D399" : (spec.key === "ask" ? "#FCD34D" : "#FDA4AF");
      var activeFill = spec.key === "answer" ? "#114234" : (spec.key === "ask" ? "#3B2E0D" : "#3B1522");

      /* Solid dark canvas rect first for >= 8:1 SVG <text> contrast */
      svg.appendChild(svgEl("rect", { x: 0, y: 0, width: W, height: H, rx: 6, fill: "#06080B" }));

      var ticks = [0.25, 0.50, 0.75, 1.0];
      for (var t = 0; t < ticks.length; t += 1) {
        var g = ticks[t];
        var gy = Math.round(padT + chartH * (1 - g));
        svg.appendChild(svgEl("line", {
          x1: padL, y1: gy, x2: W - padR, y2: gy,
          stroke: "rgba(236, 232, 220, 0.09)", "stroke-width": 1
        }));
        svg.appendChild(svgEl("text", {
          x: padL - 8, y: gy + 4, "text-anchor": "end",
          fill: "#C5C0B2", "font-family": "monospace", "font-size": 10.5
        }, Math.round(g * 100) + "%"));
      }

      var count = spec.bars.length;
      var slot = chartW / count;
      var barW = Math.min(84, Math.round(slot * 0.54));

      for (var idx = 0; idx < count; idx += 1) {
        var b = spec.bars[idx];
        var ratio = Math.max(0.04, Math.min(1, b.pct / 100));
        var bh = Math.round(ratio * chartH);
        var bx = Math.round(padL + idx * slot + (slot - barW) / 2);
        var by = Math.round(padT + chartH - bh);
        var cx = Math.round(bx + barW / 2);
        var highlight = b.clears || spec.key === "abstain";

        svg.appendChild(svgEl("rect", {
          x: bx, y: by, width: barW, height: bh, rx: 4,
          fill: highlight ? activeFill : "#151B23",
          stroke: highlight ? activeColor : "#9E998B",
          "stroke-width": 1.5
        }));

        svg.appendChild(svgEl("text", {
          x: cx, y: Math.max(16, by - 7), "text-anchor": "middle",
          fill: highlight ? activeColor : "#ECE8DC",
          "font-family": "monospace", "font-size": 12, "font-weight": "700"
        }, b.pct + "%"));

        svg.appendChild(svgEl("text", {
          x: cx, y: H - 15, "text-anchor": "middle",
          fill: "#ECE8DC", "font-family": "sans-serif", "font-size": 11, "font-weight": "600"
        }, b.label));
      }

      var barY = Math.round(padT + chartH * (1 - EVIDENCE_BAR));
      svg.appendChild(svgEl("line", {
        x1: padL, y1: barY, x2: W - padR, y2: barY,
        stroke: "#72C7E3", "stroke-width": 1.8, "stroke-dasharray": "6 4"
      }));
      svg.appendChild(svgEl("rect", {
        x: W - padR - 112, y: barY - 21, width: 112, height: 18, rx: 4,
        fill: "#0B131B", stroke: "rgba(114, 199, 227, 0.45)", "stroke-width": 1
      }));
      svg.appendChild(svgEl("text", {
        x: W - padR - 8, y: barY - 9, "text-anchor": "end",
        fill: "#72C7E3", "font-family": "monospace", "font-size": 10, "font-weight": "700"
      }, "Evidence Bar 60%"));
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

    renderDecision();
  }

  /* ========================================================================
     4. TAB 03: 6-RUNTIME 0-ULP LOCKSTEP MATRIX (#stageKernelVectors)
     ======================================================================== */
  var KERNEL_VECTORS = {
    nominal: {
      word: "0x3FE921FB54442D18",
      summary: "vec=nominal · 6/6 runtimes=0_ULP · sha384_receipt=verified"
    },
    saturation: {
      word: "0x3FF0000000000000",
      summary: "vec=torque_clamp · saturation=1.000000000000 · 6/6 runtimes=0_ULP"
    },
    fdr: {
      word: "0x3FD5555555555555",
      summary: "vec=fdr_t_minus_300s · can_frame=0x1A4 · 6/6 runtimes=0_ULP"
    }
  };

  var RUNTIMES = ["C99", "C++17", "Rust", "JVM", "JS", "Python"];

  function initAutonomyMatrix() {
    var vecWrap = byId("stageKernelVectors");
    var tbody = byId("stageKernelTableBody");
    var summaryEl = byId("stageKernelSummary");
    if (!vecWrap || !tbody) return;

    var btns = queryChildren(vecWrap, "button", "data-kernel-vec");
    var activeVec = "nominal";

    function renderMatrix() {
      var spec = KERNEL_VECTORS[activeVec] || KERNEL_VECTORS.nominal;
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].getAttribute("data-kernel-vec") === activeVec;
        btns[i].classList.toggle("is-active", on);
        btns[i].setAttribute("aria-selected", on ? "true" : "false");
      }

      clearNode(tbody);
      for (var r = 0; r < RUNTIMES.length; r += 1) {
        var tr = el("tr", "");
        tr.appendChild(el("td", "", RUNTIMES[r]));
        var hexTd = el("td", "");
        hexTd.appendChild(el("code", "", spec.word));
        tr.appendChild(hexTd);
        tr.appendChild(el("td", "stage-ok", "0 ULP"));
        tbody.appendChild(tr);
      }

      if (summaryEl) summaryEl.textContent = spec.summary;
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-kernel-vec");
          if (KERNEL_VECTORS[key]) {
            activeVec = key;
            renderMatrix();
          }
        });
      })(btns[i]);
    }

    renderMatrix();
  }

  /* ========================================================================
     5. SCREEN 3: 4-GATE EPISTEMIC FIREWALL STEPPER (#firewallStepper)
     ======================================================================== */
  var FIREWALL_GATES = {
    measure: {
      badge: "GATE 1 OF 4 · MEASURE",
      title: "Gate 1: Measurement Records Bounded Inputs Only",
      rule: "Rule: measurement != evidence",
      body: "A raw score, benchmark jump, or static docking rank records only its input, method, and scope. A measurement cannot promote itself into verified evidence or trigger downstream action.",
      blocked: "Auto-triggering clinical, deployment, or safety sign-off directly from a raw score.",
      next: "Attach matched negative controls, split provenance, and explicit error bounds."
    },
    evidence: {
      badge: "GATE 2 OF 4 · EVIDENCE",
      title: "Gate 2: Evidence Requires Reproducible Counter-Checks",
      rule: "Rule: evidence != belief update",
      body: "An observed gain becomes candidate evidence only after clearing negative controls, holdout splits, and falsification checks. Visual demos never substitute for verification.",
      blocked: "Declaring a causal win before shuffled-label or cross-toolchain controls complete.",
      next: "Weigh competing explanations side by side against the pre-committed evidence bar."
    },
    belief: {
      badge: "GATE 3 OF 4 · BELIEF UPDATE",
      title: "Gate 3: Belief Update Preserves Residual Uncertainty",
      rule: "Rule: belief update != action",
      body: "Updating a hypothesis logs which explanations survived, which were eliminated, and why uncertainty remains. Hash chains provide tamper evidence only, never authority to act.",
      blocked: "Silently dropping failed baselines or letting high score weight trigger side effects.",
      next: "Emit an advisory-only summary with external_actions=0 for human review."
    },
    review: {
      badge: "GATE 4 OF 4 · HUMAN REVIEW",
      title: "Gate 4: Human Review Governs Every Real-World Step",
      rule: "Rule: advisory_only=True · clinical_action_authorized=False",
      body: "Qualified human reviewers retain full authority to inspect provenance, validate wet-lab or hardware boundaries independently, and approve or reject any real-world action.",
      blocked: "Autonomous clinical dosing, covert network calls, or unverified production execution.",
      next: "Human decision recorded with complete SHA-384 artifact and negative-result provenance."
    }
  };

  function initFirewallStepper() {
    var tabsWrap = byId("firewallStepperTabs");
    if (!tabsWrap) return;
    var btns = queryChildren(tabsWrap, "button", "data-firewall-gate");
    var badgeEl = byId("firewallGateBadge");
    var titleEl = byId("firewallGateTitle");
    var ruleEl = byId("firewallGateRule");
    var bodyEl = byId("firewallGateBody");
    var blockedEl = byId("firewallGateBlocked");
    var nextEl = byId("firewallGateNext");

    function selectGate(key) {
      var resolved = FIREWALL_GATES[key] ? key : "measure";
      var spec = FIREWALL_GATES[resolved];
      for (var i = 0; i < btns.length; i += 1) {
        var on = btns[i].getAttribute("data-firewall-gate") === resolved;
        btns[i].classList.toggle("is-active", on);
        btns[i].setAttribute("aria-selected", on ? "true" : "false");
      }
      if (badgeEl) badgeEl.textContent = spec.badge;
      if (titleEl) titleEl.textContent = spec.title;
      if (ruleEl) ruleEl.textContent = spec.rule;
      if (bodyEl) bodyEl.textContent = spec.body;
      if (blockedEl) blockedEl.textContent = spec.blocked;
      if (nextEl) nextEl.textContent = spec.next;
    }

    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          selectGate(btn.getAttribute("data-firewall-gate"));
        });
      })(btns[i]);
    }

    selectGate("measure");
  }

  /* ========================================================================
     6. SCREEN 4: 30-SECOND OFFLINE EXECUTIVE BRIEF BUILDER (#homeBriefForm)
     ======================================================================== */
  var TRACK_CATALOG = {
    bundle: {
      label: "Combined Platform (Zoe AI + Ablation v3.0 + GEM)",
      pricing: "Ablation ($2,499 - $39,999/yr) + Zoe AI ($1,999 - $19,999/yr with 15% bundle credit)",
      recipient: "zoe@nuclide-research.com"
    },
    ablation: {
      label: "Ablation v3.0 + GEM Binary Verification",
      pricing: "$2,499 to $39,999 / yr (+Teams $4,999/yr, +Floating $9,999/yr)",
      recipient: "ablation@nuclide-research.com"
    },
    zoe: {
      label: "Zoe AI Offline Research Intelligence",
      pricing: "$1,999 (Atelier) · $4,999 (Partner Pro) · $19,999 / yr (5-Seat Research Lab)",
      recipient: "zoe@nuclide-research.com"
    },
    autonomy: {
      label: "Autonomy Systems & Hardware Instrumentation",
      pricing: "$7,500 (0-ULP Kernels) · $18,500 (GAM-1 Suite) · $45,000 / yr (AM-1 Lab)",
      recipient: "zoe@nuclide-research.com"
    }
  };

  function cleanField(val, fallback) {
    var trimmed = typeof val === "string" ? val.trim() : "";
    return trimmed ? trimmed.slice(0, 120) : fallback;
  }

  function initExecutiveBriefForm() {
    var form = byId("homeBriefForm");
    var outWrap = byId("homeBriefOutputWrap");
    var outPre = byId("homeBriefOut");
    var mailtoLink = byId("homeBriefMailto");
    var nameInput = byId("briefName");
    var orgInput = byId("briefOrg");
    var trackSelect = byId("briefTrack");
    var emailInput = byId("briefEmail");
    if (!form || !outWrap || !outPre) return;

    function buildBrief() {
      var name = cleanField(nameInput && nameInput.value, "Prospective Reviewer");
      var org = cleanField(orgInput && orgInput.value, "Enterprise Evaluation Team");
      var trackKey = (trackSelect && trackSelect.value) ? trackSelect.value : "bundle";
      var email = cleanField(emailInput && emailInput.value, "unspecified@organization.org");
      var track = TRACK_CATALOG[trackKey] || TRACK_CATALOG.bundle;

      var payload = {
        contract: "nuclide-executive-brief/v1",
        contact_name: name,
        organization: org,
        work_email: email,
        selected_track: track.label,
        annual_pricing_band: track.pricing,
        delivery_mode: "100% air-gapped offline bundle + SHA-384 Merkle manifest",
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

      var textSummary =
        "NUCLIDE RESEARCH :: EXECUTIVE LICENSING BRIEF\n" +
        "Requester    : " + name + " (" + org + ")\n" +
        "Contact      : " + email + "\n" +
        "System Track : " + track.label + "\n" +
        "Annual Band  : " + track.pricing + "\n" +
        "Delivery     : Offline workstation/lab distribution · 0.00 external cloud calls\n\n" +
        JSON.stringify(payload, null, 2);

      outPre.textContent = textSummary;
      outWrap.hidden = false;

      if (mailtoLink) {
        var subject = encodeURIComponent("NuClide Executive Brief - " + org + " (" + track.label + ")");
        var body = encodeURIComponent(textSummary);
        mailtoLink.setAttribute("href", "mailto:" + track.recipient + "?subject=" + subject + "&body=" + body);
      }
    }

    form.addEventListener("submit", function (ev) {
      if (ev && typeof ev.preventDefault === "function") {
        ev.preventDefault();
      }
      buildBrief();
    });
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
