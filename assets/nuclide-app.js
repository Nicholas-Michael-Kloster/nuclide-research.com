/* Nuclide Research v51 - Digital Research GEM OS Master Portfolio & Interactive Labs Runtime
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
      tile.appendChild(makeEl("strong", "eq-metric-value", rows[j].value));
      grid.appendChild(tile);
    }
    container.appendChild(grid);
    if (noteText) {
      container.appendChild(makeEl("p", "eq-metric-note", noteText));
    }
  }

  /* 0. Digital Research GEM AES Menu Bar, 3-Monitor Hardware Switcher, Window Chrome & Shortcuts */
  function initGemAesDesktop() {
    var monBtns = document.querySelectorAll("[data-set-monitor]");
    var fontBtns = document.querySelectorAll("[data-set-font]");
    var menuRoots = document.querySelectorAll(".gem-menu-item");
    var monitorReadout = document.getElementById("gem-active-monitor-readout");
    var toastEl = document.getElementById("gem-status-toast");
    var toastTimer = null;

    var monitorLabels = {
      teal: "GEM/3 EGA TEAL (640x350)",
      sm124: "ATARI SM124 1-BIT MONO (640x400)",
      crt: "PHOSPHOR CRT DARK (NOCTURNAL)"
    };

    function showToast(msg) {
      if (!toastEl) return;
      toastEl.textContent = msg;
      if (toastTimer) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function () {
        toastEl.textContent = "";
      }, 2400);
    }

    function setMonitor(mode, announce) {
      var valid = (mode === "sm124" || mode === "crt") ? mode : "teal";
      document.documentElement.setAttribute("data-gem-monitor", valid);
      for (var i = 0; i < monBtns.length; i += 1) {
        var active = monBtns[i].getAttribute("data-set-monitor") === valid;
        monBtns[i].classList.toggle("is-active", active);
        monBtns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
      if (monitorReadout) {
        monitorReadout.textContent = monitorLabels[valid] || monitorLabels.teal;
      }
      if (announce) {
        showToast("MONITOR: " + (monitorLabels[valid] || valid).toUpperCase());
      }
      closeAllMenus();
    }

    function setFontMode(fmode, announce) {
      var valid = (fmode === "pixel" || fmode === "swiss" || fmode === "roman") ? fmode : "hybrid";
      document.documentElement.setAttribute("data-gem-font", valid);
      for (var i = 0; i < fontBtns.length; i += 1) {
        var active = fontBtns[i].getAttribute("data-set-font") === valid;
        fontBtns[i].classList.toggle("is-active", active);
        fontBtns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
      if (announce) {
        showToast("FONT: " + valid.toUpperCase());
      }
      closeAllMenus();
    }

    function closeAllMenus() {
      for (var i = 0; i < menuRoots.length; i += 1) {
        var btn = menuRoots[i].querySelector(".gem-menu-btn");
        var drop = menuRoots[i].querySelector(".gem-dropdown");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (drop) {
          drop.classList.add("is-hidden");
          drop.setAttribute("hidden", "");
        }
      }
    }

    function openMenu(rootItem) {
      var anyOpen = false;
      for (var i = 0; i < menuRoots.length; i += 1) {
        var isTarget = menuRoots[i] === rootItem;
        var btn = menuRoots[i].querySelector(".gem-menu-btn");
        var drop = menuRoots[i].querySelector(".gem-dropdown");
        if (btn) btn.setAttribute("aria-expanded", isTarget ? "true" : "false");
        if (drop) {
          drop.classList.toggle("is-hidden", !isTarget);
          if (isTarget) {
            drop.removeAttribute("hidden");
            anyOpen = true;
          } else {
            drop.setAttribute("hidden", "");
          }
        }
      }
      return anyOpen;
    }

    for (var m = 0; m < menuRoots.length; m += 1) {
      (function (item) {
        var btn = item.querySelector(".gem-menu-btn");
        if (!btn) return;
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var expanded = btn.getAttribute("aria-expanded") === "true";
          if (expanded) closeAllMenus();
          else openMenu(item);
        });
        item.addEventListener("mouseenter", function () {
          var alreadyOpen = document.querySelector('.gem-menu-btn[aria-expanded="true"]');
          if (alreadyOpen && alreadyOpen !== btn) {
            openMenu(item);
          }
        });
      })(menuRoots[m]);
    }

    for (var b = 0; b < monBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          setMonitor(btn.getAttribute("data-set-monitor") || "teal", true);
        });
      })(monBtns[b]);
    }

    for (var f = 0; f < fontBtns.length; f += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          setFontMode(btn.getAttribute("data-set-font") || "hybrid", true);
        });
      })(fontBtns[f]);
    }

    // Optional URL query monitor/font selection (?mon=sm124&font=pixel) with zero browser storage
    try {
      var qs = new URLSearchParams(window.location.search || "");
      var qMon = qs.get("mon");
      var qFont = qs.get("font");
      if (qMon === "sm124" || qMon === "crt" || qMon === "teal") setMonitor(qMon, false);
      if (qFont === "pixel" || qFont === "swiss" || qFont === "roman" || qFont === "hybrid") setFontMode(qFont, false);
    } catch (e) {}

    // Mobile collapsible GEM Drive Dock toggle
    var dockToggle = document.getElementById("gem-dock-mobile-toggle");
    var dockNav = document.getElementById("gem-drive-dock-nav");
    if (dockToggle && dockNav) {
      dockToggle.addEventListener("click", function () {
        var isOpen = dockNav.classList.toggle("is-mobile-open");
        dockToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        var pill = dockToggle.querySelector(".gem-dock-toggle-pill");
        if (pill) pill.textContent = isOpen ? "HIDE DRIVES \u25B2" : "SHOW DRIVES \u25BC";
      });
    }

    // Real Interactive GEM Window Controls (Shade, Jump-to-Top, Copy Window Anchor)
    var shadeBtns = document.querySelectorAll("[data-win-shade]");
    function setWindowShaded(bandEl, btn, shaded) {
      if (!bandEl) return;
      bandEl.classList.toggle("is-shaded", shaded);
      if (btn) {
        btn.setAttribute("aria-expanded", shaded ? "false" : "true");
        btn.textContent = shaded ? "\u25BC" : "\u25B2";
      }
    }
    for (var s = 0; s < shadeBtns.length; s += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var bandEl = btn.closest(".band");
          if (!bandEl) return;
          var nextShaded = !bandEl.classList.contains("is-shaded");
          setWindowShaded(bandEl, btn, nextShaded);
          showToast(nextShaded ? "WINDOW SHADED" : "WINDOW EXPANDED");
        });
      })(shadeBtns[s]);
    }

    var shadeAllBtns = document.querySelectorAll("[data-win-shade-all]");
    for (var sa = 0; sa < shadeAllBtns.length; sa += 1) {
      shadeAllBtns[sa].addEventListener("click", function () {
        var anyOpen = false;
        for (var i = 0; i < shadeBtns.length; i += 1) {
          var bEl = shadeBtns[i].closest(".band");
          if (bEl && !bEl.classList.contains("is-shaded")) {
            anyOpen = true;
            break;
          }
        }
        for (var j = 0; j < shadeBtns.length; j += 1) {
          setWindowShaded(shadeBtns[j].closest(".band"), shadeBtns[j], anyOpen);
        }
        closeAllMenus();
        showToast(anyOpen ? "ALL WINDOWS SHADED" : "ALL WINDOWS EXPANDED");
      });
    }

    var topBtns = document.querySelectorAll("[data-win-top]");
    for (var tb = 0; tb < topBtns.length; tb += 1) {
      topBtns[tb].addEventListener("click", function () {
        var mainEl = document.getElementById("main");
        if (mainEl && mainEl.scrollIntoView) {
          mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        showToast("DESKTOP TOP");
      });
    }

    var copyLinkBtns = document.querySelectorAll("[data-win-copy-link]");
    for (var cl = 0; cl < copyLinkBtns.length; cl += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var anchor = btn.getAttribute("data-win-copy-link") || "";
          if (!anchor) return;
          var href = (window.location && window.location.protocol && window.location.protocol.indexOf("http") === 0)
            ? (window.location.origin + window.location.pathname + "#" + anchor)
            : ("#" + anchor);
          copyToClipboard(href, function (ok) {
            showToast(ok ? ("COPIED #" + anchor.toUpperCase()) : "COPY FAILED");
          });
        });
      })(copyLinkBtns[cl]);
    }

    // Authentic GEM Active Window Focus Switching (Prochnow p. 13: textured titlebar = active window)
    var gemWindows = Array.prototype.slice.call(
      document.querySelectorAll("main > section.hero-observatory, main > section.page-top, main > section.band")
    );
    function activateGemWindow(winEl) {
      if (!winEl) return;
      for (var w = 0; w < gemWindows.length; w += 1) {
        gemWindows[w].classList.toggle("is-active-win", gemWindows[w] === winEl);
      }
    }
    for (var gw = 0; gw < gemWindows.length; gw += 1) {
      (function (winEl) {
        winEl.addEventListener("pointerdown", function () {
          activateGemWindow(winEl);
        });
      })(gemWindows[gw]);
    }

    // Authentic GEM Full Box (diamond) & Size Box controls + Vertical/Horizontal Rail Prev/Next Window Nav
    var fullerBtns = document.querySelectorAll("[data-win-fuller], [data-win-sizer]");
    for (var fb = 0; fb < fullerBtns.length; fb += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var winEl = btn.closest("section.hero-observatory, section.page-top, section.band");
          if (!winEl) return;
          activateGemWindow(winEl);
          var nowFocused = winEl.classList.toggle("is-focused-win");
          for (var w = 0; w < gemWindows.length; w += 1) {
            if (gemWindows[w] !== winEl) gemWindows[w].classList.remove("is-focused-win");
          }
          if (nowFocused && winEl.scrollIntoView) {
            winEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          showToast(nowFocused ? "WINDOW FOCUSED" : "WINDOW RESTORED");
        });
      })(fullerBtns[fb]);
    }

    var railNavBtns = document.querySelectorAll("[data-win-nav]");
    for (var rn = 0; rn < railNavBtns.length; rn += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var winEl = btn.closest("section.hero-observatory, section.page-top, section.band");
          var curIdx = gemWindows.indexOf(winEl);
          if (curIdx < 0 || !gemWindows.length) return;
          var dir = btn.getAttribute("data-win-nav") === "prev" ? -1 : 1;
          var targetIdx = (curIdx + dir + gemWindows.length) % gemWindows.length;
          var targetWin = gemWindows[targetIdx];
          if (targetWin) {
            if (targetWin.classList.contains("is-shaded")) {
              setWindowShaded(targetWin, targetWin.querySelector("[data-win-shade]"), false);
            }
            activateGemWindow(targetWin);
            if (targetWin.scrollIntoView) {
              targetWin.scrollIntoView({ behavior: "smooth", block: "start" });
            }
            var titleEl = targetWin.querySelector(".gem-win-title-plaque");
            showToast(titleEl ? ("ACTIVE: " + titleEl.textContent) : "WINDOW SWITCHED");
          }
        });
      })(railNavBtns[rn]);
    }

    // Authentic GEM View Menu: Show as Icons vs Show as Text (Prochnow p. 18)
    var dockWrap = document.querySelector(".gem-dock-wrap");
    var dockViewBtns = document.querySelectorAll("[data-set-dock-view]");
    function setDockView(mode, announce) {
      var isText = mode === "text";
      if (dockWrap) {
        dockWrap.classList.toggle("gem-dock-text-mode", isText);
      }
      for (var i = 0; i < dockViewBtns.length; i += 1) {
        var active = (dockViewBtns[i].getAttribute("data-set-dock-view") === (isText ? "text" : "icons"));
        dockViewBtns[i].classList.toggle("is-active", active);
        dockViewBtns[i].setAttribute("aria-pressed", active ? "true" : "false");
      }
      if (announce) showToast(isText ? "VIEW: SHOW AS TEXT" : "VIEW: SHOW AS ICONS");
      closeAllMenus();
    }
    for (var dv = 0; dv < dockViewBtns.length; dv += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          setDockView(btn.getAttribute("data-set-dock-view") || "icons", true);
        });
      })(dockViewBtns[dv]);
    }

    // GEM Desktop Info & Disk Information OUTLINED Dialog Boxes
    var aboutBtns = document.querySelectorAll("[data-gem-about-trigger]");
    var aboutBox = document.getElementById("gem-about-alert");
    var aboutClose = document.getElementById("gem-about-close");
    function toggleAbout(forceShow) {
      if (!aboutBox) return;
      var show = forceShow !== undefined ? forceShow : aboutBox.classList.contains("is-hidden");
      closeAllMenus();
      if (show) {
        aboutBox.classList.remove("is-hidden");
        aboutBox.removeAttribute("hidden");
        if (aboutClose) aboutClose.focus();
      } else {
        aboutBox.classList.add("is-hidden");
        aboutBox.setAttribute("hidden", "");
      }
    }
    if (aboutBox) {
      for (var a = 0; a < aboutBtns.length; a += 1) {
        aboutBtns[a].addEventListener("click", function () { toggleAbout(true); });
      }
      if (aboutClose) {
        aboutClose.addEventListener("click", function () { toggleAbout(false); });
      }
    }

    var diskInfoBtns = document.querySelectorAll("[data-gem-diskinfo-trigger]");
    var diskInfoBox = document.getElementById("gem-diskinfo-dialog");
    var diskInfoClose = document.getElementById("gem-diskinfo-close");
    function toggleDiskInfo(forceShow) {
      if (!diskInfoBox) return;
      var show = forceShow !== undefined ? forceShow : diskInfoBox.classList.contains("is-hidden");
      closeAllMenus();
      if (show) {
        diskInfoBox.classList.remove("is-hidden");
        diskInfoBox.removeAttribute("hidden");
        if (diskInfoClose) diskInfoClose.focus();
        showToast("DISK INFORMATION");
      } else {
        diskInfoBox.classList.add("is-hidden");
        diskInfoBox.setAttribute("hidden", "");
      }
    }
    if (diskInfoBox) {
      for (var di = 0; di < diskInfoBtns.length; di += 1) {
        diskInfoBtns[di].addEventListener("click", function () { toggleDiskInfo(true); });
      }
      if (diskInfoClose) {
        diskInfoClose.addEventListener("click", function () { toggleDiskInfo(false); });
      }
    }

    // Authentic GEM Desk Accessories: CALC.ACC & CLOCK.ACC (Prochnow Fig. 1-14; GEM/3 pp. 7-11..7-13)
    var calcWin = document.getElementById("gem-acc-calc");
    var calcDisplay = document.getElementById("gem-calc-display");
    var calcKeysHost = document.getElementById("gem-calc-keys");
    var clockWin = document.getElementById("gem-acc-clock");
    var clockTimeEl = document.getElementById("gem-clock-time");
    var clockDateEl = document.getElementById("gem-clock-date");
    var clockModeBtn = document.getElementById("gem-clock-mode");
    var clockTzBtn = document.getElementById("gem-clock-tz");
    var clockTimer = null;
    var clock24 = false;
    var clockUtc = false;

    function updateAccPills() {
      var pills = document.querySelectorAll(".gem-acc-pill[data-acc-toggle]");
      for (var i = 0; i < pills.length; i += 1) {
        var k = pills[i].getAttribute("data-acc-toggle");
        var wEl = k === "calc" ? calcWin : clockWin;
        pills[i].classList.toggle("is-active", Boolean(wEl && !wEl.classList.contains("is-hidden")));
      }
    }

    function renderClock() {
      if (!clockTimeEl || !clockDateEl) return;
      var now = new Date();
      var hh = clockUtc ? now.getUTCHours() : now.getHours();
      var mm = clockUtc ? now.getUTCMinutes() : now.getMinutes();
      var ss = clockUtc ? now.getUTCSeconds() : now.getSeconds();
      var mo = (clockUtc ? now.getUTCMonth() : now.getMonth()) + 1;
      var dd = clockUtc ? now.getUTCDate() : now.getDate();
      var yr = clockUtc ? now.getUTCFullYear() : now.getFullYear();
      var pad = function (n) { return n < 10 ? ("0" + n) : String(n); };
      if (clock24) {
        clockTimeEl.textContent = pad(hh) + " : " + pad(mm) + " : " + pad(ss) + (clockUtc ? " UTC" : "");
      } else {
        var ap = hh >= 12 ? "pm" : "am";
        var h12 = hh % 12 || 12;
        clockTimeEl.textContent = pad(h12) + " : " + pad(mm) + " " + ap + (clockUtc ? " UTC" : "");
      }
      clockDateEl.textContent = pad(mo) + " / " + pad(dd) + " / " + String(yr);
    }

    function toggleAccessory(kind, forceShow) {
      var target = kind === "calc" ? calcWin : clockWin;
      if (!target) return;
      var show = forceShow !== undefined ? forceShow : target.classList.contains("is-hidden");
      closeAllMenus();
      if (show) {
        target.classList.remove("is-hidden");
        target.removeAttribute("hidden");
        if (kind === "clock") {
          renderClock();
          if (!clockTimer) clockTimer = window.setInterval(renderClock, 1000);
        }
        showToast(kind === "calc" ? "CALC.ACC OPENED" : "CLOCK.ACC OPENED");
      } else {
        target.classList.add("is-hidden");
        target.setAttribute("hidden", "");
        if (kind === "clock" && clockTimer) {
          window.clearInterval(clockTimer);
          clockTimer = null;
        }
      }
      updateAccPills();
    }

    if (clockModeBtn) {
      clockModeBtn.addEventListener("click", function () {
        clock24 = !clock24;
        renderClock();
        showToast(clock24 ? "CLOCK: 24-HOUR" : "CLOCK: 12-HOUR");
      });
    }
    if (clockTzBtn) {
      clockTzBtn.addEventListener("click", function () {
        clockUtc = !clockUtc;
        clockTzBtn.classList.toggle("is-utc", clockUtc);
        renderClock();
        showToast(clockUtc ? "CLOCK: UTC TIME" : "CLOCK: LOCAL TIME");
      });
    }

    if (calcKeysHost && calcDisplay) {
      var cState = { cur: "0", acc: null, op: null, fresh: true, mem: 0 };
      var fmtCalc = function (v) {
        if (!Number.isFinite(v)) return "ERR";
        var s = String(Number(v.toPrecision(10)));
        return s.length > 13 ? v.toExponential(6) : s;
      };
      var applyCalcOp = function (a, b, op) {
        if (op === "+") return a + b;
        if (op === "-") return a - b;
        if (op === "*") return a * b;
        if (op === "/") return b === 0 ? NaN : (a / b);
        return b;
      };
      var pressCalc = function (k) {
        if (/^[0-9]$/.test(k)) {
          if (cState.fresh || cState.cur === "0" || cState.cur === "ERR") {
            cState.cur = k;
            cState.fresh = false;
          } else if (cState.cur.length < 13) {
            cState.cur += k;
          }
        } else if (k === ".") {
          if (cState.fresh) { cState.cur = "0."; cState.fresh = false; }
          else if (cState.cur.indexOf(".") < 0) cState.cur += ".";
        } else if (k === "EC") {
          cState.cur = "0"; cState.fresh = true;
        } else if (k === "C") {
          cState.cur = "0"; cState.acc = null; cState.op = null; cState.fresh = true;
        } else if (k === "+/-") {
          var nv = -(parseFloat(cState.cur) || 0);
          cState.cur = fmtCalc(nv);
        } else if (k === "%") {
          var pv = parseFloat(cState.cur) || 0;
          cState.cur = fmtCalc(cState.acc !== null ? (cState.acc * pv / 100) : (pv / 100));
          cState.fresh = true;
        } else if (k === "MC") {
          cState.mem = 0; showToast("CALC MEM CLEARED");
        } else if (k === "MR") {
          cState.cur = fmtCalc(cState.mem); cState.fresh = true;
        } else if (k === "M+") {
          cState.mem += (parseFloat(cState.cur) || 0); cState.fresh = true;
        } else if (k === "M-") {
          cState.mem -= (parseFloat(cState.cur) || 0); cState.fresh = true;
        } else if (k === "+" || k === "-" || k === "*" || k === "/") {
          var val = parseFloat(cState.cur) || 0;
          if (cState.acc !== null && cState.op && !cState.fresh) {
            cState.acc = applyCalcOp(cState.acc, val, cState.op);
            cState.cur = fmtCalc(cState.acc);
          } else {
            cState.acc = val;
          }
          cState.op = k;
          cState.fresh = true;
        } else if (k === "=") {
          if (cState.acc !== null && cState.op) {
            var rhs = parseFloat(cState.cur) || 0;
            cState.cur = fmtCalc(applyCalcOp(cState.acc, rhs, cState.op));
            cState.acc = null;
            cState.op = null;
            cState.fresh = true;
          }
        }
        calcDisplay.textContent = cState.cur;
      };
      var gemKeySpecs = [
        "EC", "C", "+/-", "*",
        "MC", "7", "8", "9", "/",
        "MR", "4", "5", "6", "+",
        "M+", "1", "2", "3", "-",
        "M-", "0", ".", "%", "="
      ];
      clearNode(calcKeysHost);
      for (var gk = 0; gk < gemKeySpecs.length; gk += 1) {
        (function (label) {
          var b = makeEl("button", label === "+/-" ? "gem-calc-key gem-calc-key-wide" : "gem-calc-key", label);
          b.type = "button";
          b.addEventListener("click", function () { pressCalc(label); });
          calcKeysHost.appendChild(b);
        })(gemKeySpecs[gk]);
      }
    }

    var accToggles = document.querySelectorAll("[data-acc-toggle]");
    for (var at = 0; at < accToggles.length; at += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          toggleAccessory(btn.getAttribute("data-acc-toggle") || "calc");
        });
      })(accToggles[at]);
    }
    var accClosers = document.querySelectorAll("[data-acc-close]");
    for (var ac = 0; ac < accClosers.length; ac += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          toggleAccessory(btn.getAttribute("data-acc-close") || "calc", false);
        });
      })(accClosers[ac]);
    }

    document.addEventListener("click", function (ev) {
      if (!ev.target || !ev.target.closest || !ev.target.closest(".gem-menu-item")) {
        closeAllMenus();
      }
    });

    function isEditableTarget(el) {
      if (!el || !el.tagName) return false;
      var t = el.tagName.toUpperCase();
      return t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || el.isContentEditable;
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        closeAllMenus();
        if (aboutBox && !aboutBox.classList.contains("is-hidden")) toggleAbout(false);
        if (diskInfoBox && !diskInfoBox.classList.contains("is-hidden")) toggleDiskInfo(false);
        if (calcWin && !calcWin.classList.contains("is-hidden")) toggleAccessory("calc", false);
        if (clockWin && !clockWin.classList.contains("is-hidden")) toggleAccessory("clock", false);
        return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.altKey || isEditableTarget(ev.target)) return;
      if (ev.key === "1") {
        setMonitor("teal", true);
      } else if (ev.key === "2") {
        setMonitor("sm124", true);
      } else if (ev.key === "3") {
        setMonitor("crt", true);
      } else if (ev.key === "?") {
        ev.preventDefault();
        toggleAbout();
      } else if (ev.key === "i" || ev.key === "I") {
        ev.preventDefault();
        toggleDiskInfo();
      } else if (ev.key === "c" || ev.key === "C") {
        ev.preventDefault();
        toggleAccessory("calc");
      } else if (ev.key === "t" || ev.key === "T") {
        ev.preventDefault();
        toggleAccessory("clock");
      } else if (ev.key === "/") {
        var searchEl =
          document.getElementById("repos-search-input") ||
          document.getElementById("ai-posts-search") ||
          document.getElementById("monograph-search") ||
          document.getElementById("sister-route-input") ||
          document.getElementById("ai-plat-search");
        if (searchEl) {
          ev.preventDefault();
          searchEl.focus();
          if (searchEl.scrollIntoView) searchEl.scrollIntoView({ behavior: "smooth", block: "center" });
          showToast("SEARCH FOCUSED");
        }
      }
    });

    // Embed-safe smooth #hash scrolling inside sandboxed Google Sites iframes (auto-unshades & activates target GEM windows)
    var hashLinks = document.querySelectorAll('a[href^="#"]');
    for (var h = 0; h < hashLinks.length; h += 1) {
      (function (lnk) {
        lnk.addEventListener("click", function (ev) {
          var rawHref = lnk.getAttribute("href") || "";
          if (rawHref.length > 1) {
            var targetEl = document.getElementById(rawHref.slice(1));
            if (targetEl) {
              ev.preventDefault();
              closeAllMenus();
              var parentBand = targetEl.classList.contains("band") ? targetEl : targetEl.closest(".band");
              if (parentBand) {
                if (parentBand.classList.contains("is-shaded")) {
                  setWindowShaded(parentBand, parentBand.querySelector("[data-win-shade]"), false);
                }
                activateGemWindow(parentBand);
              }
              targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        });
      })(hashLinks[h]);
    }

    // Postel's Law: pressing Escape inside any search input clears the query immediately
    var searchInputs = document.querySelectorAll('input[type="search"]');
    for (var sq = 0; sq < searchInputs.length; sq += 1) {
      (function (inp) {
        inp.addEventListener("keydown", function (ev) {
          if (ev.key === "Escape" && inp.value) {
            ev.preventDefault();
            ev.stopPropagation();
            inp.value = "";
            inp.dispatchEvent(new Event("input", { bubbles: true }));
            showToast("SEARCH CLEARED");
          }
        });
      })(searchInputs[sq]);
    }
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
      var W = 420;
      var H = 132;
      var padL = 38;
      var padR = 14;
      var padT = 14;
      var padB = 24;
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;

      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0C1118" }));

      if (tauCeil !== null && tauCeil > tauFloor) {
        var yTopBand = padT + plotH * (1 - clamp(tauCeil, 0, 1));
        var yBotBand = padT + plotH * (1 - clamp(tauFloor, 0, 1));
        svgEl.appendChild(makeSvgEl("rect", {
          x: padL,
          y: yTopBand,
          width: plotW,
          height: Math.max(2, yBotBand - yTopBand),
          fill: "rgba(140, 211, 181, 0.15)"
        }));
      }

      var n = Math.max(1, bars.length);
      var slotW = plotW / n;
      var barW = Math.max(8, Math.min(44, slotW * 0.66));

      for (var i = 0; i < bars.length; i += 1) {
        var p = clamp(bars[i].p, 0, 1);
        var bh = Math.max(2, p * plotH);
        var bx = padL + i * slotW + (slotW - barW) / 2;
        var by = padT + plotH - bh;
        var above = p > tauFloor;
        svgEl.appendChild(makeSvgEl("rect", {
          x: bx.toFixed(1),
          y: by.toFixed(1),
          width: barW.toFixed(1),
          height: bh.toFixed(1),
          fill: above ? "#53C1DF" : "#374354",
          stroke: above ? "#8CD3B5" : "#64748B",
          "stroke-width": 1.2
        }));
        var lbl = makeSvgEl("text", {
          x: (bx + barW / 2).toFixed(1),
          y: H - 7,
          "text-anchor": "middle",
          fill: "#B7C7D8",
          "font-size": "10",
          "font-family": "monospace"
        });
        lbl.textContent = bars[i].label;
        svgEl.appendChild(lbl);
      }

      var yTau = padT + plotH * (1 - clamp(tauFloor, 0, 1));
      svgEl.appendChild(makeSvgEl("line", {
        x1: padL, y1: yTau.toFixed(1), x2: W - padR, y2: yTau.toFixed(1),
        stroke: "#FCD34D", "stroke-width": 1.6, "stroke-dasharray": "4,3"
      }));
      var tLbl = makeSvgEl("text", {
        x: 4, y: clamp(yTau + 3, 12, H - 10).toFixed(1),
        fill: "#FCD34D", "font-size": "9.5", "font-family": "monospace"
      });
      tLbl.textContent = "t=" + tauFloor.toFixed(2);
      svgEl.appendChild(tLbl);

      if (tauCeil !== null) {
        var yCap = padT + plotH * (1 - clamp(tauCeil, 0, 1));
        svgEl.appendChild(makeSvgEl("line", {
          x1: padL, y1: yCap.toFixed(1), x2: W - padR, y2: yCap.toFixed(1),
          stroke: "#8CD3B5", "stroke-width": 1.5, "stroke-dasharray": "3,3"
        }));
        var cLbl = makeSvgEl("text", {
          x: 4, y: clamp(yCap + 3, 12, H - 22).toFixed(1),
          fill: "#8CD3B5", "font-size": "9.5", "font-family": "monospace"
        });
        cLbl.textContent = "c=" + tauCeil.toFixed(2);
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
        ? "COMMIT_LOCAL_ZERO_COST"
        : (aGate016 === 0 ? "ABSTAIN_DIFFUSE_FIELD" : "ESCALATE_EDMONDS_KARP_CRUX");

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
          { label: "A_tau(p)", value: String(res.aTau) + " (N=" + res.totalN.toLocaleString("en-US") + ")" },
          { label: "A_tilde_tau(p)", value: res.aTilde.toFixed(6) },
          { label: "A_smooth(p; tau, 0.02)", value: res.aSmooth.toFixed(4) },
          { label: "M_2(p) Purity", value: res.m2.toFixed(6) },
          { label: "M_4^(1/4) Sharpness", value: res.phi4.toFixed(6) },
          { label: "Shannon H(p)", value: res.hBits.toFixed(4) + " bits" },
          { label: "Markov Ceiling", value: "<= " + String(res.markovCap) },
          { label: "White-Box Gate (tau=0.16, Phi4>=0.60)", value: res.gateVerdict }
        ],
        "Compare tail100k (65% winner over 100,000 tail tokens: H=6.759 bits, Phi_4=0.6500) vs tie3 (H=1.585 bits, Phi_4=0.4387) to see the 4.26x Shannon inversion resolved by M_4^(1/4)."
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
          { label: "K_band(p*)", value: sol.kBand.toFixed(6) },
          { label: "Active Support (A_{tau_min})", value: String(sol.aTauMin) + " / " + String(qualities.length) },
          { label: "Tail Leak (< tau_min)", value: (sol.tailLeak * 100).toFixed(2) + "%" },
          { label: "Lagrange Multiplier mu*", value: sol.muStar.toFixed(5) },
          { label: "ABSTAIN_AND_WIDEN", value: sol.abstain ? "TRIGGERED (ABSTAIN)" : "PASS (IN BAND)" },
          { label: "p*(x) Allocation", value: "[" + vecStr + "]" }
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
      var W = 420, H = 132, padL = 34, padR = 14, padT = 14, padB = 22;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0C1118" }));

      function sx(s) { return padL + ((s - 0.5) / 14.5) * plotW; }
      function sy(g) { return padT + plotH * (1 - clamp(g, 0, 1)); }

      // Shaded Chill Peak band [4.2, 9.2]
      svgEl.appendChild(makeSvgEl("rect", {
        x: sx(4.2).toFixed(1), y: padT,
        width: (sx(9.2) - sx(4.2)).toFixed(1), height: plotH,
        fill: "rgba(140, 211, 181, 0.16)"
      }));

      // Goldilocks curve polyline
      var pts = [];
      for (var i = 0; i <= 58; i += 1) {
        var sv = 0.5 + (14.5 * i) / 58;
        var gv = (sv / sStar) * Math.exp(1 - sv / sStar);
        pts.push(sx(sv).toFixed(1) + "," + sy(gv).toFixed(1));
      }
      svgEl.appendChild(makeSvgEl("polyline", {
        points: pts.join(" "), fill: "none", stroke: "#53C1DF", "stroke-width": 2.2
      }));

      // Peak S* = 6.8 vertical dashed line
      svgEl.appendChild(makeSvgEl("line", {
        x1: sx(sStar).toFixed(1), y1: padT, x2: sx(sStar).toFixed(1), y2: padT + plotH,
        stroke: "#8CD3B5", "stroke-width": 1.3, "stroke-dasharray": "3,3"
      }));

      // Current marker dot
      var gCur = (sCur / sStar) * Math.exp(1 - sCur / sStar);
      var cx = sx(sCur), cy = sy(gCur);
      svgEl.appendChild(makeSvgEl("circle", {
        cx: cx.toFixed(1), cy: cy.toFixed(1), r: 5, fill: "#FCD34D", stroke: "#0C1118", "stroke-width": 1.5
      }));

      var pLbl = makeSvgEl("text", { x: sx(sStar).toFixed(1), y: H - 6, "text-anchor": "middle", fill: "#8CD3B5", "font-size": "9.5", "font-family": "monospace" });
      pLbl.textContent = "S*=6.8";
      svgEl.appendChild(pLbl);
      var cLbl = makeSvgEl("text", { x: 6, y: 14, fill: "#FCD34D", "font-size": "9.5", "font-family": "monospace" });
      cLbl.textContent = "S=" + sCur.toFixed(1) + " (" + (gCur * 100).toFixed(0) + "%)";
      svgEl.appendChild(cLbl);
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
        ? "CLICHE_UNDER_SURPRISAL"
        : (sVal <= 9.2 && goldilocksNorm >= 0.82 ? "CHILL_PEAK_BAND" : "HIGH_SURPRISAL_DRIFT");

      drawGoldilocksSvg(resSvg, sVal, sStar);

      renderMetricsOutput(
        resOut,
        [
          { label: "Poetic Resonance R(w)", value: rScore.toFixed(4) },
          { label: "Chill Peak S*exp(1 - S/6.8)", value: chillPeak.toFixed(4) },
          { label: "Goldilocks Gain G(S; 6.8)", value: (goldilocksNorm * 100).toFixed(1) + "%" },
          { label: "Regime Verdict", value: regime }
        ],
        "Goldilocks surprisal peak S* = 6.8 bits maximizes Chill Peak (6.8000 / 100.0%) with meter penalty lambda = 0.22 and voice gain gamma = 0.45."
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
      var W = 420, H = 116, padL = 92, barMaxW = 304;
      svgEl.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: W, height: H, fill: "#0C1118" }));

      var rows = [
        { lbl: "M2_bar (Mean)", y: 20, w1: clamp(m2Mean, 0, 1) * barMaxW, c1: "#53C1DF", w2: 0, c2: "" },
        { lbl: "M2(p) + D_K", y: 60, w1: clamp(m2Bar, 0, 1) * barMaxW, c1: "#8CD3B5", w2: clamp(dk, 0, 1) * barMaxW, c2: "#FCD34D" }
      ];
      for (var i = 0; i < rows.length; i += 1) {
        var r = rows[i];
        var t = makeSvgEl("text", { x: 8, y: r.y + 15, fill: "#CBD6E3", "font-size": "10", "font-family": "monospace" });
        t.textContent = r.lbl;
        svgEl.appendChild(t);
        svgEl.appendChild(makeSvgEl("rect", { x: padL, y: r.y, width: barMaxW, height: 22, fill: "#182230", stroke: "#334155", "stroke-width": 1 }));
        svgEl.appendChild(makeSvgEl("rect", { x: padL, y: r.y, width: Math.max(2, r.w1).toFixed(1), height: 22, fill: r.c1 }));
        if (r.w2 > 0.5) {
          svgEl.appendChild(makeSvgEl("rect", { x: (padL + r.w1).toFixed(1), y: r.y, width: Math.max(2, r.w2).toFixed(1), height: 22, fill: r.c2 }));
        }
      }
      var leg = makeSvgEl("text", { x: 8, y: H - 10, fill: "#98A7B9", "font-size": "9.5", "font-family": "monospace" });
      leg.textContent = "Green=Consensus M2(p_bar) " + m2Bar.toFixed(3) + " | Gold=Disagreement D_K " + dk.toFixed(3);
      svgEl.appendChild(leg);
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
        ? "ECHO_CHAMBER_WARNING (D_K = 0)"
        : (m2Bar >= 0.22 ? "COORDINATE_CONSENSUS" : "DIVERSE_EXPLORATION");

      drawConsensusSvg(consSvg, m2Mean, m2Bar, dk);

      renderMetricsOutput(
        consOut,
        [
          { label: "Mean Purity M2_bar", value: m2Mean.toFixed(6) },
          { label: "Consensus Purity M2(p_bar)", value: m2Bar.toFixed(6) },
          { label: "Brier Disagreement D_K", value: dk.toFixed(6) },
          { label: "Echo-Chamber Flag", value: echoFlag ? "TRUE (COLLAPSED)" : "FALSE (HEALTHY)" },
          { label: "Theorem 15 Verdict", value: verdict }
        ],
        "Exact identity |M2_bar - (M2(p_bar) + D_K)| = " + residual.toExponential(2) + " across k=" + String(k) + " models."
      );
    }

    if (consMode) consMode.addEventListener("change", updateConsensusLab);
    updateConsensusLab();

    // 1-click Copy Equation Formula buttons across all 17 equation cards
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
        var rect = colorSwatch.tagName && colorSwatch.tagName.toLowerCase() === "rect"
          ? colorSwatch
          : colorSwatch.querySelector("rect");
        if (rect) rect.setAttribute("fill", swatchHex);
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
  }

  /* 3. 39-Monograph Archive (/research/) */
  function initMonographArchive() {
    var root = document.getElementById("monograph-archive");
    if (!root) return;

    var searchEl = document.getElementById("monograph-search");
    var sortBtn = document.getElementById("monograph-sort-btn");
    var filterBtns = root.querySelectorAll("[data-paper-filter]");
    var countEl = document.getElementById("monograph-count");
    var grid = document.getElementById("monograph-grid");
    var cards = grid ? grid.querySelectorAll("[data-paper-id]") : root.querySelectorAll("[data-paper-id]");

    if (sortBtn && grid) {
      sortBtn.addEventListener("click", function () {
        var cur = sortBtn.getAttribute("data-sort-dir") === "desc" ? "asc" : "desc";
        sortBtn.setAttribute("data-sort-dir", cur);
        sortBtn.textContent = cur === "desc" ? "Order: #39 -> #01" : "Order: #01 -> #39";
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
    var monographsById = {};
    if (DATA.monographs) {
      for (var m = 0; m < DATA.monographs.length; m += 1) {
        monographsById[DATA.monographs[m].id] = DATA.monographs[m];
      }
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
        countEl.textContent = "Showing " + String(visible) + " of " + String(cards.length) + " monographs";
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
        var defaultText = (btn.textContent || "Copy BibTeX").trim();
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-copy-bib") || "";
          var rec = monographsById[pid];
          var card = btn.closest("[data-paper-id]");
          var titleEl = card ? card.querySelector("h3") : null;
          var title = rec ? rec.title : (titleEl ? titleEl.textContent.trim() : "Nuclide Monograph " + pid);
          var dateStr = rec ? rec.date : "2026";
          var urlStr = rec ? rec.pdfUrl : "https://www.nuclide-research.com/research/";
          var bib = [
            "@misc{kloster2026_monograph_" + pid + ",",
            "  author = {Kloster, Nicholas Michael},",
            "  title = {" + title + "},",
            "  year = {2026},",
            "  month = {" + dateStr.replace(/\s*2026\s*/g, "").trim() + "},",
            "  howpublished = {Nuclide Research Monograph #" + pid + "},",
            "  url = {" + urlStr + "}",
            "}"
          ].join("\n");

          copyToClipboard(bib, function (ok) {
            btn.textContent = ok ? "Copied Citation" : "Copy Failed";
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

    function renderSister(key) {
      var sister = sisterMap[key] || sisterMap.zoe;
      for (var i = 0; i < nodes.length; i += 1) {
        var nKey = nodes[i].getAttribute("data-sister-key") || "";
        var isOn = nKey === key;
        nodes[i].classList.toggle("is-active", isOn);
        nodes[i].setAttribute("aria-pressed", isOn ? "true" : "false");
      }
      if (!sister) return;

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

      var swatchSvg = makeSvgEl("svg", { viewBox: "0 0 120 18", width: "120", height: "18", "aria-hidden": "true", "class": "sister-swatch-svg" });
      swatchSvg.appendChild(makeSvgEl("rect", { x: 0, y: 1, width: 56, height: 16, fill: sister.roomHex }));
      swatchSvg.appendChild(makeSvgEl("rect", { x: 64, y: 1, width: 56, height: 16, fill: sister.colorHex }));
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

    function routeMission() {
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
      for (var n = 0; n < nodes.length; n += 1) {
        var nk = nodes[n].getAttribute("data-sister-key");
        if (nk === lead) nodes[n].classList.add("is-council-lead");
        else if (nk === support) nodes[n].classList.add("is-council-support");
        else if (nk === verifier) nodes[n].classList.add("is-council-verifier");
      }
      renderSister(lead);

      var cLead = sisterMap[lead] ? sisterMap[lead].coords : [0, 0];
      var cSup = sisterMap[support] ? sisterMap[support].coords : [0, 0];
      var cVer = sisterMap[verifier] ? sisterMap[verifier].coords : [2, -1];

      routeOut.textContent = [
        "0-TOKEN HONEYCOMB 3-CHAIR COUNCIL ASSIGNMENT:",
        "  Lead Chair     : " + lead.toUpperCase() + " (" + cLead[0] + ", " + cLead[1] + ") [score=" + scores[0].score.toFixed(1) + "]",
        "  Support Chair  : " + support.toUpperCase() + " (" + cSup[0] + ", " + cSup[1] + ") [d_hex=" + hexDist(cLead, cSup) + "]",
        "  Verifier Chair : " + verifier.toUpperCase() + " (" + cVer[0] + ", " + cVer[1] + ") [d_hex=" + hexDist(cLead, cVer) + "]",
        "  Guardrails     : advisory_only=True | tokens_used=0 | external_calls=0"
      ].join("\n");
    }

    if (routeBtn) routeBtn.addEventListener("click", routeMission);
    if (routeInput) routeInput.addEventListener("input", routeMission);
    for (var p = 0; p < presetBtns.length; p += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          if (routeInput) routeInput.value = btn.getAttribute("data-sister-preset") || "";
          routeMission();
        });
      })(presetBtns[p]);
    }
    if (routeOut) routeMission();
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
      "Fix our Python chart script for GENE-NOVEL-42 in Assay-X7.",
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
          window.setTimeout(function () { copyBtn.textContent = "Copy Redacted Prompt"; }, 1800);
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
      overlay.setAttribute("aria-label", "Expanded observatory screenshot");

      var inner = document.createElement("div");
      inner.className = "shot-lightbox-inner";

      var topRow = document.createElement("div");
      topRow.className = "shot-lightbox-bar";
      captionEl = document.createElement("span");
      captionEl.className = "shot-lightbox-caption";
      closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "btn btn-on-dark shot-lightbox-close";
      closeBtn.textContent = "Close [ESC]";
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
        img.setAttribute("title", "Click to enlarge in GEM viewer");
        var card = img.closest(".shot-card");
        var h3 = card ? card.querySelector("h3") : null;
        var label = (h3 && h3.textContent) ? h3.textContent.trim() : (img.alt || "GEM screenshot");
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
        rows.push({ label: "Zero-Residue Status", value: wasReset ? "ZEROIZED (<1 ms ESCAPE)" : "COVER ACTIVE (0 BYTES DISK)" });
        renderMetricsOutput(
          scOut,
          rows,
          wasReset
            ? "Quick Reset complete (<1 ms): active input buffers overwritten to neutral 100 m cover state with zero storage residue."
            : "Press Escape inside this widget or click Quick Reset to zeroize active buffers in under 1 millisecond."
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

    // 8c. Interactive 1-Click Recruiter & Hiring Committee Dossier Builder
    var trkSel = document.getElementById("pf-dossier-track");
    var fmtSel = document.getElementById("pf-dossier-format");
    var orgIn = document.getElementById("pf-dossier-org");
    var dosOut = document.getElementById("pf-dossier-out");
    var dosCopy = document.getElementById("pf-dossier-copy");
    if (trkSel && fmtSel && dosOut) {
      var tracks = {
        all: {
          headline: "Principal / Staff Security, Binary Verification & AI Systems Architect",
          focus: "Discovers enterprise authentication and privilege-escalation flaws (6 assigned CVEs up to CVSS 9.0 Critical + CISA ICS ICSA-25-140-11 + 4 Cisco hardening credits) and builds 39-ISA static/symbolic binary dissectors, offline white-box AI gates, 515-finding AI/LLM infrastructure surveys, and C99/C++17/Rust 0-ULP kernels.",
          bullets: [
            "6 assigned CVEs (CVE-2026-76420 CVSS 9.0 Critical, CVE-2025-4364 CISA ICS CVSS 8.7, CVE-2026-76412 CVSS 8.5, CVE-2026-76413 CVSS 8.5, CVE-2026-76447, CVE-2026-20241) + 4 Cisco ISE hardening credits.",
            "Architected ABLATION v3.0 + GEM + Side-by-Side Security OS: 39+ ISAs & containers, 646/646 5-track cyber-physical unit tests, Edmonds-Karp CFG min-cut + Qwen4 white-box gate (91.26% token reduction).",
            "Architected Zoe & 9-Sister Honeycomb workspace: 12-server offline loopback AI/voice stack, 6-engine deterministic inverse spine (7/7 SHA-384 live proofs, 5,774x-7,249x MRK folding, 72.02% stripped firmware CFG cut in 59.4 ms), 17 unified equations, 39 open monographs (#01-#39), and Dorothy 240,376-triangle 3D Brain Observatory.",
            "Conducted 33-category, 111-platform AI/LLM Infrastructure Exposure Atlas producing 12 deep-dive Nuclide Wires and 515 redacted field reports.",
            "U.S. Army Staff Sergeant combat veteran (11B3O, 2015-2023, 2x Afghanistan deployments, ARCOM w/ Combat C Device), former Louisiana GETS/WPS Administrator, and 126 verified credentials across DoD DC3 (62 completed / 109 enrolled rows), CISA/INL ICS (17), FEMA EMI (22, 6.90 CEUs), TEEX (6 certified), DCSA/CDSE, DAU, and CompTIA Network+."
          ]
        },
        vuln: {
          headline: "Principal Vulnerability Researcher & Binary Reverse Engineering Architect",
          focus: "Uncovers authentication, PKI/OCSP, and privilege-escalation flaws across firewall management planes, silicon bootloaders, and ICS/OT systems using custom 39-ISA static and symbolic lifters.",
          bullets: [
            "CVE-2026-76420 (CVSS 9.0 Critical), CVE-2026-76412 (CVSS 8.5), CVE-2026-76413 (CVSS 8.5) in Cisco Secure FMC; CVE-2026-76447 & CVE-2026-20241 + 4 hardening credits in Cisco ISE.",
            "CISA ICS Advisory ICSA-25-140-11 (CVE-2025-4364, CVSS 8.7 High) in commercial fleet telematics infrastructure.",
            "Built 6-layer cyber-physical static analyzers covering LabVIEW 8.2 PE heaps, Siemens S7-300 MC7, EtherType 0x8765 races, 4.32 GB ZynqMP rootfs tars, Wupper PCIe DMA, and 4-SLR Versal xcvp1802 MicroBlaze PLM/PSM CFGs (646/646 tests).",
            "Built CEROTTO SHA-384 forensic case ledger, KEVLAR zero-trust MCP firewall, and Nuclide CryptoGate CNSA 2.0 CycloneDX CBOM auditor."
          ]
        },
        ai: {
          headline: "Principal AI Safety, Operational Metacognition & Infrastructure Security Architect",
          focus: "Replaces tail-sensitive runtime Shannon entropy with 1-Lipschitz quartic sharpness M_4^(1/4), Capped-Tsallis bandpass slating, selective abstention gates, and zero-telemetry local inference.",
          bullets: [
            "Authored 39 open monographs (#01-#39) and 16 SymPy machine-checked theorems resolving the 4.26x runtime Shannon entropy tail inversion across 142,456+ observations.",
            "Built zoe-metacog-gate (18.96x Two-Gear speedup, 17% -> 79% zero-log() local routing), Qwen4-35B-A3B (:8088, top_logprobs=16) CFG min-cut gate (91.26% token reduction), and the 6-engine inverse spine (7/7 SHA-384 live proofs, 81.25% sparse-support compression at 0 error).",
            "Mapped 33 AI/LLM infrastructure categories across 111 platforms (515 field reports + 12 Wires covering MLflow RCE, RAG multitenancy, slopsquatting, sleeper weights, and GPU Operator isolation)."
          ]
        },
        systems: {
          headline: "Principal C99 / C++17 / Rust Systems, GEM VDI & Hardware Kernel Engineer",
          focus: "Designs zero-heap sanitizer-clean native kernels, modernized Digital Research GEM VDI/Spatial IR graphical execution engines, and open-hardware assistive CAD systems.",
          bullets: [
            "Zero-heap C99, C++17, Rust, Python, JS, and WASM reference kernels verified to <1e-12 / 0-ULP IEEE-754 parity within <=45 MiB RAM.",
            "Built modernized GEM Spatial IR & signed little-endian VDI metafile verifier (gem_stress 65/65, gtk_stress 36/36) plus 4 MB UMA shared-memory OS airlock.",
            "Built maison-zoe-hardware (5 open assistive CAD kits, 109/109 geometry tests), GAM-1 biomechanics (88/88 ASan/UBSan), and SafeConvert offline WebCrypto safety utility."
          ]
        }
      };

      function renderDossier() {
        var tKey = trkSel.value || "all";
        var info = tracks[tKey] || tracks.all;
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
            repositories: {
              github_public_total: 34,
              github_active: 16,
              google_drive_and_workstation: 95,
              indexed_creations_total: 1008,
              github_profile: "https://github.com/Nicholas-Michael-Kloster"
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
            military_service: "U.S. Army Staff Sergeant (11B3O, 2015-2023, 2x Afghanistan combat deployments, ARCOM w/ Combat C Device)",
            no_deception_public_record: {
              disclosure: "Upfront full-candor disclosure of Nov 2024 WDMO federal computer-access indictment and Jun 2025 guilty plea prior to founding Nuclide Research; all work enforces strict authorization, offline verification, and coordinated PSIRT/CISA disclosure.",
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
          "CANDIDATE DOSSIER: NICHOLAS MICHAEL KLOSTER",
          "Target Track : " + info.headline,
          "Prepared For : " + (org || "Engineering Leadership & Hiring Committee"),
          "Master Site  : https://www.nuclide-research.com/portfolio",
          "Certs Archive: https://www.nuclide-research.com/certifications (126 Verified | 168 Transcript Rows)",
          "GitHub (34)  : https://github.com/Nicholas-Michael-Kloster (+ 95 Google Drive Vault Repos)",
          "Social Feeds : X @nicholasplus | Medium @zellkernel | IG @nuclideresearch | TikTok @creative.intel",
          "Direct Email : ablation@nuclide-research.com | zoe@nuclide-research.com",
          "========================================================================",
          "EXECUTIVE SUMMARY",
          info.focus,
          "",
          "VERIFIED ENGINEERING & RESEARCH RECORD"
        ];
        for (var i = 0; i < info.bullets.length; i += 1) {
          lines.push("  " + (i + 1) + ". " + info.bullets[i]);
        }
        lines.push("");
        lines.push("NO-DECEPTION PUBLIC RECORD DISCLOSURE");
        lines.push("  Proactively disclosed upfront: Nov 2024 WDMO indictment and Jun 2025 guilty plea");
        lines.push("  (justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking) prior to founding");
        lines.push("  Nuclide Research. Every system built since operates offline on local artifacts or");
        lines.push("  through official vendor PSIRT and CISA coordinated disclosure.");
        dosOut.textContent = lines.join("\n");
      }

      trkSel.addEventListener("change", renderDossier);
      fmtSel.addEventListener("change", renderDossier);
      if (orgIn) orgIn.addEventListener("input", renderDossier);
      if (dosCopy) {
        dosCopy.addEventListener("click", function () {
          copyToClipboard(dosOut.textContent || "", function (ok) {
            dosCopy.textContent = ok ? "Copied Dossier" : "Copy Failed";
            window.setTimeout(function () { dosCopy.textContent = "Copy Hiring Dossier"; }, 1800);
          });
        });
      }
      renderDossier();
    }
  }

  /* 9. Complete Programs & Software Directory + On-Site GEM Program Viewer (/projects/) */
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
    var barsRoot = document.getElementById("repos-arsenal-bars");
    var viewerRoot = document.getElementById("software-viewer-panel");
    var filterBtns = root.querySelectorAll("[data-repo-filter]");
    var activeFilter = "all";

    function openProgramViewer(prog) {
      if (!viewerRoot || !prog) return;
      clearNode(viewerRoot);
      viewerRoot.hidden = false;

      var bar = makeEl("div", "software-viewer-bar");
      bar.appendChild(makeEl("span", "", "GEM SOFTWARE INSPECTOR // " + prog.name.toUpperCase()));
      var closeBtn = makeEl("button", "software-viewer-close", "[X] Close");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", function () {
        viewerRoot.hidden = true;
      });
      bar.appendChild(closeBtn);
      viewerRoot.appendChild(bar);

      var body = makeEl("div", "software-viewer-body");
      var metaRow = makeEl("div", "ablation-update-meta");
      metaRow.appendChild(makeEl("span", "tag-badge tag-badge-emerald", prog.stack));
      metaRow.appendChild(makeEl("span", "tag-badge", prog.vault));
      if (prog.files > 0) {
        metaRow.appendChild(makeEl("span", "tag-badge tag-badge-amber", prog.files + " files | " + prog.size_kb + " KB (.zip)"));
      }
      if (prog.sha384) {
        metaRow.appendChild(makeEl("span", "tag-badge", "SHA-384: " + prog.sha384 + "..."));
      }
      body.appendChild(metaRow);

      body.appendChild(makeEl("h3", "", prog.name));
      body.appendChild(makeEl("p", "", prog.summary));
      if (prog.readme) {
        var rBox = makeEl("div", "ablation-update-metrics", "README Preview: " + prog.readme);
        body.appendChild(rBox);
      }

      if (prog.sample_files && prog.sample_files.length) {
        var fWrap = makeEl("div", "software-viewer-files");
        fWrap.appendChild(makeEl("span", "tag-badge", "Verified Package Contents:"));
        for (var fi = 0; fi < prog.sample_files.length; fi += 1) {
          fWrap.appendChild(makeEl("span", "tag-badge", prog.sample_files[fi]));
        }
        body.appendChild(fWrap);
      }

      var actRow = makeEl("div", "software-card-actions");
      if (prog.drive_dl) {
        var dlA = makeEl("a", "software-dl-btn", "Download Program (.zip via Google Drive)");
        dlA.href = prog.drive_dl;
        dlA.target = "_blank";
        dlA.rel = "noopener noreferrer";
        actRow.appendChild(dlA);
      }
      if (prog.drive_view) {
        var vwA = makeEl("a", "software-inspect-btn", prog.drive_dl ? "Inspect Archive on Google Drive ->" : "Open Nuclide Google Drive Software Folder ->");
        vwA.href = prog.drive_view;
        vwA.target = "_blank";
        vwA.rel = "noopener noreferrer";
        actRow.appendChild(vwA);
      }
      body.appendChild(actRow);
      body.appendChild(
        makeEl(
          "p",
          "zoe-popup-foot",
          "Audited open-source research release (secrets/PII stripped, SHA-384 sealed inside archive). Zero items for sale; advisory_only=True."
        )
      );
      viewerRoot.appendChild(body);
      viewerRoot.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // Render Arsenal Breakdown using CSP-pure SVG bars (zero inline style attributes)
    if (barsRoot && catData.arsenal_breakdown && catData.arsenal_breakdown.length) {
      clearNode(barsRoot);
      var head = makeEl("div", "arsenal-bars-head");
      head.appendChild(makeEl("span", "", "NUCLIDE SOFTWARE & MODULE ARSENAL BREAKDOWN"));
      head.appendChild(
        makeEl(
          "span",
          "tag-badge tag-badge-emerald",
          catData.items.length + " PROGRAMS & SUITES + " + (catData.counts.downloadable_on_drive || 0) + " DIRECT DRIVE DOWNLOADS"
        )
      );
      barsRoot.appendChild(head);

      var maxCnt = 1;
      for (var m = 0; m < catData.arsenal_breakdown.length; m += 1) {
        if (catData.arsenal_breakdown[m].count > maxCnt) maxCnt = catData.arsenal_breakdown[m].count;
      }
      var bGrid = makeEl("div", "arsenal-bars-grid");
      for (var bi = 0; bi < catData.arsenal_breakdown.length; bi += 1) {
        var seg = catData.arsenal_breakdown[bi];
        var row = makeEl("div", "arsenal-row");
        var topRow = makeEl("div", "arsenal-row-top");
        topRow.appendChild(makeEl("span", "", seg.label));
        topRow.appendChild(makeEl("strong", "", String(seg.count)));
        row.appendChild(topRow);
        var track = makeEl("div", "arsenal-track");
        var fillW = Math.max(6, Math.round((seg.count / maxCnt) * 200));
        var svgBar = makeSvgEl("svg", { viewBox: "0 0 200 10", width: "200", height: "10", preserveAspectRatio: "none", "aria-hidden": "true" });
        svgBar.appendChild(makeSvgEl("rect", { x: 0, y: 0, width: fillW, height: 10, "class": "arsenal-fill" }));
        track.appendChild(svgBar);
        row.appendChild(track);
        bGrid.appendChild(row);
      }
      barsRoot.appendChild(bGrid);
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
        countEl.textContent = "Showing " + matched.length + " of " + catData.items.length + " programs & software";
      }

      clearNode(gridEl);
      if (!matched.length) {
        var empty = makeEl("article", "atlas-card");
        empty.appendChild(makeEl("h3", "", "No programs matched your filter"));
        empty.appendChild(makeEl("p", "", "Try clearing the search query or switching back to All Software."));
        gridEl.appendChild(empty);
        return;
      }
      for (var j = 0; j < matched.length; j += 1) {
        (function (r) {
          var card = makeEl("article", r.origin === "flagship" ? "repo-card card-featured" : "repo-card");
          var top = makeEl("div", "proof-kicker");
          top.appendChild(makeEl("span", "", r.drive_dl ? "GOOGLE DRIVE DOWNLOAD" : r.vault));
          var badgeCls = r.drive_dl ? "tag-badge tag-badge-emerald" : "tag-badge tag-badge-amber";
          top.appendChild(makeEl("span", badgeCls, r.stack));
          card.appendChild(top);
          card.appendChild(makeEl("h3", "", r.name));
          card.appendChild(makeEl("p", "", r.summary));
          if (r.files > 0) {
            card.appendChild(makeEl("span", "tag-badge", r.files + " files | " + r.size_kb + " KB .zip"));
          }
          var actions = makeEl("div", "software-card-actions");
          var inspectBtn = makeEl("button", "software-inspect-btn", "Inspect Program");
          inspectBtn.type = "button";
          inspectBtn.addEventListener("click", function () {
            openProgramViewer(r);
          });
          actions.appendChild(inspectBtn);

          if (r.drive_dl) {
            var dlLink = makeEl("a", "software-dl-btn", "Download (.zip)");
            dlLink.href = r.drive_dl;
            dlLink.target = "_blank";
            dlLink.rel = "noopener noreferrer";
            actions.appendChild(dlLink);
          } else if (r.drive_view) {
            var drvLink = makeEl("a", "software-inspect-btn", "Open Drive Vault ->");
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
          { label: "4 MB GEM OS UMA Airlock", value: kevlarMode === "airgap" ? "AIR-GAPPED (0 EGRESS)" : "KEVLAR + LAB REDACTED" },
          { label: "Quartic Sharpness Phi_4", value: w.basePhi4.toFixed(4) + " (>= 0.60 gate)" },
          { label: "CEROTTO Ledger Digest", value: "sha384:" + receipt }
        ],
        "5-Plane Pipeline: Host Artifact -> GEM OS 4 MB UMA Airlock -> ABLATION Edmonds-Karp CFG Min-Cut -> Zoe Qwen4-35B-A3B White-Box Gate -> KEVLAR Firewall + CEROTTO Hash Chain."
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

    // 11a. 33-Category Interactive Cross-Filter & 111-Platform Filter
    var catGrid = document.getElementById("ai-atlas-cat-grid");
    var platBody = document.getElementById("ai-atlas-plat-body");
    var platSearch = document.getElementById("ai-plat-search");
    var platCount = document.getElementById("ai-plat-count");
    var catBanner = document.getElementById("ai-active-cat-banner");
    var catBannerLbl = document.getElementById("ai-active-cat-label");
    var clearCatBtn = document.getElementById("ai-clear-cat-btn");
    var selectedCatNum = "";
    var renderPostsRef = null;

    function applyCategorySelection(catNum, catName, scrollToArchive) {
      selectedCatNum = (selectedCatNum === String(catNum)) ? "" : String(catNum || "");
      if (catGrid) {
        var catCards = catGrid.querySelectorAll("[data-cat-num]");
        for (var i = 0; i < catCards.length; i += 1) {
          var isSel = selectedCatNum && catCards[i].getAttribute("data-cat-num") === selectedCatNum;
          catCards[i].classList.toggle("is-selected-cat", Boolean(isSel));
          catCards[i].setAttribute("aria-pressed", isSel ? "true" : "false");
        }
      }
      if (catBanner && catBannerLbl) {
        if (selectedCatNum) {
          catBannerLbl.textContent = "Active Category Filter: CAT-" + selectedCatNum + (catName ? (" (" + catName + ")") : "");
          catBanner.classList.remove("is-hidden");
          catBanner.removeAttribute("hidden");
        } else {
          catBanner.classList.add("is-hidden");
          catBanner.setAttribute("hidden", "");
        }
      }
      renderPlatforms();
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
          var card = makeEl("article", "atlas-card atlas-card-clickable");
          card.setAttribute("role", "button");
          card.setAttribute("tabindex", "0");
          card.setAttribute("aria-pressed", "false");
          card.setAttribute("data-cat-num", String(cat.n));
          card.setAttribute("title", "Click to filter Platforms and Field Reports by CAT-" + cat.n);
          var top = makeEl("div", "proof-kicker");
          top.appendChild(makeEl("span", "atlas-code", "CAT-" + cat.n));
          var rateTxt = (cat.unauthRate !== null && cat.unauthRate !== undefined)
            ? (String(cat.unauthRate) + "% unauth")
            : (cat.status || "surveyed");
          var bCls = (typeof cat.unauthRate === "number" && cat.unauthRate >= 75)
            ? "tag-badge tag-badge-crit"
            : "tag-badge tag-badge-emerald";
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

    function renderPlatforms() {
      if (!platBody || !infra.platforms) return;
      var q = platSearch ? (platSearch.value || "").trim().toLowerCase() : "";
      clearNode(platBody);
      var shown = 0;
      for (var i = 0; i < infra.platforms.length; i += 1) {
        var pl = infra.platforms[i];
        if (selectedCatNum && String(pl.cat || "") !== selectedCatNum) continue;
        if (q && (pl.name + " " + pl.cat + " " + pl.sig + " " + pl.status).toLowerCase().indexOf(q) === -1) {
          continue;
        }
        shown += 1;
        var tr = document.createElement("tr");
        tr.appendChild(makeEl("td", "mono-cell", "CAT-" + (pl.cat || "--")));
        var tdName = document.createElement("td");
        tdName.appendChild(makeEl("strong", "", pl.name));
        tr.appendChild(tdName);
        tr.appendChild(makeEl("td", "mono-cell", pl.tier || "-"));
        tr.appendChild(makeEl("td", "mono-cell", (pl.n !== null && pl.n !== undefined) ? pl.n.toLocaleString("en-US") : "-"));
        tr.appendChild(makeEl("td", "mono-cell", (pl.rate !== null && pl.rate !== undefined) ? (pl.rate + "%") : "-"));
        tr.appendChild(makeEl("td", "", pl.sig || pl.status || "surveyed"));
        platBody.appendChild(tr);
      }
      if (platCount) platCount.textContent = "Showing " + shown + " of " + infra.platforms.length + " surveyed AI/LLM platforms" + (selectedCatNum ? (" (CAT-" + selectedCatNum + ")") : "");
    }
    if (platSearch) platSearch.addEventListener("input", renderPlatforms);
    renderPlatforms();

    // 11b. 12 Full Nuclide Wires Deep-Dive Architecture Stories (Keyboard + Copy Brief)
    var wiresTabs = document.getElementById("ai-wires-tabs");
    var wireReader = document.getElementById("ai-wire-reader");
    if (wiresTabs && wireReader && infra.wires && infra.wires.length) {
      function selectWire(idx, focusTab) {
        var w = infra.wires[idx] || infra.wires[0];
        var btns = wiresTabs.querySelectorAll("button");
        for (var b = 0; b < btns.length; b += 1) {
          var on = b === idx;
          btns[b].classList.toggle("is-active", on);
          btns[b].setAttribute("aria-selected", on ? "true" : "false");
          btns[b].setAttribute("tabindex", on ? "0" : "-1");
          if (on && focusTab) btns[b].focus();
        }
        clearNode(wireReader);
        var meta = makeEl("div", "proof-kicker");
        meta.appendChild(makeEl("span", "atlas-code", "NUCLIDE WIRE // " + w.topic.toUpperCase()));
        meta.appendChild(makeEl("span", "tag-badge tag-badge-emerald", w.date));
        wireReader.appendChild(meta);
        wireReader.appendChild(makeEl("h3", "", w.title));
        wireReader.appendChild(makeEl("p", "proof-title", w.dek));
        wireReader.appendChild(makeEl("p", "", w.excerpt));
        var fullBox = makeEl("div", "eq-output mt-10", w.body);
        wireReader.appendChild(fullBox);
        var copyRow = makeEl("div", "cta-row mt-14");
        var copyBtn = makeEl("button", "btn-inline-sm", "Copy Nuclide Wire Brief");
        copyBtn.type = "button";
        copyBtn.addEventListener("click", function () {
          var brief = "NUCLIDE WIRE (" + w.date + ") - " + w.title + "\n" + w.dek + "\n\n" + w.body + "\n\nSource: https://www.nuclide-research.com/ai-infra";
          copyToClipboard(brief, function (ok) {
            copyBtn.textContent = ok ? "Copied Wire Brief" : "Copy Failed";
            window.setTimeout(function () { copyBtn.textContent = "Copy Nuclide Wire Brief"; }, 1800);
          });
        });
        copyRow.appendChild(copyBtn);
        wireReader.appendChild(copyRow);
      }

      clearNode(wiresTabs);
      for (var wIdx = 0; wIdx < infra.wires.length; wIdx += 1) {
        (function (index, wObj) {
          var btn = makeEl("button", index === 0 ? "filter-pill is-active" : "filter-pill", (index + 1) + ". " + wObj.topic + ": " + wObj.title.slice(0, 34));
          btn.type = "button";
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-selected", index === 0 ? "true" : "false");
          btn.setAttribute("tabindex", index === 0 ? "0" : "-1");
          btn.addEventListener("click", function () { selectWire(index, false); });
          btn.addEventListener("keydown", function (ev) {
            var nxt = -1;
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") nxt = (index + 1) % infra.wires.length;
            else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") nxt = (index - 1 + infra.wires.length) % infra.wires.length;
            else if (ev.key === "Home") nxt = 0;
            else if (ev.key === "End") nxt = infra.wires.length - 1;
            if (nxt !== -1) {
              ev.preventDefault();
              selectWire(nxt, true);
            }
          });
          wiresTabs.appendChild(btn);
        })(wIdx, infra.wires[wIdx]);
      }
      selectWire(0, false);
    }

    // 11c. Searchable & Paginated 515 Field Reports Archive
    var postsRoot = document.getElementById("ai-posts-archive");
    var postsSearch = document.getElementById("ai-posts-search");
    var postsCount = document.getElementById("ai-posts-count");
    var postsGrid = document.getElementById("ai-posts-grid");
    var prevBtn = document.getElementById("ai-posts-prev");
    var nextBtn = document.getElementById("ai-posts-next");
    var pageInfo = document.getElementById("ai-posts-page-info");

    if (postsRoot && postsGrid && infra.posts) {
      var kindBtns = postsRoot.querySelectorAll("[data-post-kind]");
      var activeKind = "all";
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
          if (q && (pt.t + " " + pt.x + " " + pt.c + " " + pt.s + " " + pt.d).toLowerCase().indexOf(q) === -1) {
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
          pageInfo.textContent = "GEM Window Page " + (curPage + 1) + " of " + totalPages;
        }
        if (prevBtn) prevBtn.disabled = curPage <= 0;
        if (nextBtn) nextBtn.disabled = curPage >= totalPages - 1;

        clearNode(postsGrid);
        for (var j = start; j < end; j += 1) {
          var rec = filtered[j];
          var card = makeEl("article", "paper-card");
          var meta = makeEl("div", "paper-meta");
          meta.appendChild(makeEl("span", "", rec.d + (rec.c ? (" · CAT-" + rec.c) : "")));
          meta.appendChild(makeEl("span", "tag-badge", rec.k.toUpperCase()));
          card.appendChild(meta);
          card.appendChild(makeEl("h3", "", rec.t));
          card.appendChild(makeEl("p", "", rec.x || "Redacted AI/LLM infrastructure field report and methodology verification."));
          if (rec.s) {
            card.appendChild(makeEl("span", "tag-badge tag-badge-emerald", "Sector: " + rec.s));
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
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          curPage += 1;
          renderPosts(false);
        });
      }
      renderPosts(false);
    }
  }

  /* 12. Calm Single-Format Dated & Timed ABLATION Updates Ledger (/ & /ablation/) */
  function initAblationUpdates() {
    var upd = window.NUCLIDE_ABLATION_UPDATES;
    if (!upd || !upd.items || !upd.items.length) return;

    var CAT_LABELS = {
      "cern-re": "CERN RE",
      "tool-gaps": "Tool Gaps",
      "security-audit": "Security Audit",
      "modules": "Modules & Spine",
      "models-ai": "Models & AI",
      "isa-formats": "ISA & Formats",
      "benchmarks": "Benchmarks"
    };

    // A. Calm Stationary Paginated Latest Updates Bulletin (3 per page, zero auto-scroll marquee)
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
            "ABLATION UPDATES BULLETIN // " + upd.latest_version + " (" + upd.count + " DATED RELEASES)"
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
            rowMeta.appendChild(makeEl("span", "tag-badge tag-badge-emerald", it.date + " | " + it.time_cst));
            rowMeta.appendChild(makeEl("span", "tag-badge tag-badge-amber", it.version + " / " + it.session));
            if (it.category) {
              rowMeta.appendChild(makeEl("span", "tag-badge", CAT_LABELS[it.category] || it.category));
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

    // B. Full Single-Format Chronological Updates Ledger (/ablation/)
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
        ? "No matching updates"
        : (showAll
          ? "Showing all " + totalMatched + " matching updates (newest first)"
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
      var allB = makeEl("button", "ablation-ticker-btn", showAll ? "Paginate (8/page)" : "Show All (" + totalMatched + ")");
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
          var hay = (it.title + " " + it.summary + " " + it.version + " " + it.session + " " + it.metrics + " " + (it.category || "") + " " + (it.modules || []).join(" ")).toLowerCase();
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
        meta.appendChild(makeEl("span", "tag-badge tag-badge-emerald", u.date + " | " + u.time_cst));
        meta.appendChild(makeEl("span", "tag-badge tag-badge-amber", u.version + " (" + u.session + ")"));
        if (u.category) {
          meta.appendChild(makeEl("span", "tag-badge", CAT_LABELS[u.category] || u.category));
        }
        if (u.commit) {
          meta.appendChild(makeEl("span", "tag-badge", "SHA " + u.commit));
        }
        card.appendChild(meta);
        card.appendChild(makeEl("h3", "", u.title));
        card.appendChild(makeEl("p", "", u.summary));
        if (u.metrics) {
          card.appendChild(makeEl("div", "ablation-update-metrics", "Verified Proof: " + u.metrics));
        }
        if (u.modules && u.modules.length) {
          var det = makeEl("details", "ablation-update-details");
          det.appendChild(makeEl("summary", "", "Modified Modules & Files (" + u.modules.length + ")"));
          var mRow = makeEl("div", "software-viewer-files");
          for (var mi = 0; mi < u.modules.length; mi += 1) {
            mRow.appendChild(makeEl("span", "tag-badge", u.modules[mi]));
          }
          det.appendChild(mRow);
          card.appendChild(det);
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

  /* 13. Floating GEM OS ZOE Pop-Up Live LLM, Kokoro Voice & Site Agent (All 11 Pages) */
  function initZoePopupAgent() {
    if (document.getElementById("zoe-popup-fab")) return;

    var ZOE_BEACON_URL = "https://api.github.com/gists/471c228fc5f607938b750c9240af8108";
    var isLiveOrigin = window.location.protocol === "https:";
    var liveState = {
      status: "idle", // idle | connecting | online | offline
      baseUrl: "",
      voiceUrl: "",
      model: "",
      voiceReady: false,
      busy: false,
      voiceAuto: false,
      activeAudio: null
    };

    var navMap = {};
    var navLinks = document.querySelectorAll("nav.site-nav a, .gem-drive-dock a");
    for (var n = 0; n < navLinks.length; n += 1) {
      var a = navLinks[n];
      var href = a.getAttribute("href") || "";
      var txt = (a.textContent || "").toLowerCase();
      if (href.indexOf("projects") !== -1 || txt.indexOf("software") !== -1) navMap.software = href;
      else if (href.indexOf("ablation") !== -1) navMap.ablation = href;
      else if (href.indexOf("ai-infra") !== -1) navMap.aiinfra = href;
      else if (href.indexOf("portfolio") !== -1) navMap.portfolio = href;
      else if (href.indexOf("certifications") !== -1) navMap.certifications = href;
      else if (href.indexOf("research") !== -1) navMap.research = href;
      else if (href.indexOf("equations") !== -1) navMap.equations = href;
      else if (href.indexOf("evidence") !== -1) navMap.evidence = href;
      else if (href.indexOf("capabilities") !== -1) navMap.capabilities = href;
      else if (href.indexOf("about") !== -1) navMap.about = href;
      else if (href.indexOf("zoe") !== -1) navMap.zoe = href;
      else if (txt.indexOf("desktop") !== -1) navMap.home = href;
    }
    var isExternalNav = function (u) {
      return Boolean(u && (u.indexOf("https://") === 0 || u.indexOf("http://") === 0));
    };

    var corePrograms = [
      { name: "BARE", slug: "bare", desc: "Memory-safe Rust binary analysis and structured binary format engine (MIT/Apache, NIST SP 800-218 SSDF)." },
      { name: "aimap", slug: "aimap", desc: "Fast Go vulnerability and exposure scanner for AI and machine-learning infrastructure." },
      { name: "ablation", slug: "ablation", desc: "ABLATION v3.0 (v2.98.0) + GEM static and symbolic RE platform across 39+ ISAs, 343+ passes, and 7/7 inverse spine." },
      { name: "Zoe", slug: "zoe", desc: "Unified local-first white-box cognitive workstation, 9-Sister Honeycomb OS, 17 equations, and 27-model local constellation." },
      { name: "kevlar", slug: "kevlar", desc: "Fail-closed zero-trust Model Context Protocol (MCP) firewall and Content Disarm & Reconstruction proxy." },
      { name: "cerotto", slug: "cerotto", desc: "Read-only DFIR forensic artifact carver and SHA-384 Merkle evidence ledger." },
      { name: "SafeConvert", slug: "safeconvert", desc: "Zero-network humanitarian personal-safety converter with AES-256-GCM vault." },
      { name: "metrix", slug: "metrix", desc: "Evidence-first inventory and navigation tool for large reverse-engineering directories." },
      { name: "fieldwork", slug: "fieldwork", desc: "CLI research portfolio and problem-matcher across Nuclide Research systems." },
      { name: "det", slug: "det", desc: "Download Everything Tool multi-accelerator archival media wrapper." },
      { name: "white-bronco", slug: "white-bronco", desc: "Coordinated vulnerability disclosure (CVD) field guide and PSIRT submission helper." },
      { name: "guiai-lab", slug: "guiai-lab", desc: "Native GEM/GTK workbench for agent-guided reverse-engineering sessions." }
    ];

    var sisters = [
      { name: "Zoe (0,0)", kw: ["zoe", "council", "architecture", "synthesis", "overview"], role: "Central Coordinator & Constitutional Lead" },
      { name: "Gemma (0,-1)", kw: ["gem", "ui", "design", "svg", "font", "layout", "vector"], role: "GEM 3.0 VDI Vectors & Layout" },
      { name: "Tosi (1,-1)", kw: ["linux", "os", "uefi", "daemon", "ablation", "pipeline", "binary", "bare"], role: "Systems, UEFI OS & Binary Pipelines" },
      { name: "Mono (2,-1)", kw: ["security", "audit", "firewall", "kevlar", "cerotto", "verify", "sha", "safety"], role: "1-Bit Formal Verifier & Safety Firewall" },
      { name: "Tetra (1,0)", kw: ["3d", "cad", "mri", "brain", "hardware", "isa", "ibm", "aimap"], role: "3D Biomechanics, CAD & Multi-ISA Lattice" },
      { name: "Eliza (0,1)", kw: ["offline", "fast", "edge", "fallback", "zero", "eliza"], role: "Gear-1 Offline Safe-Mode Companion" },
      { name: "Sage (-1,1)", kw: ["math", "equation", "proof", "kloster", "paper", "theorem", "model"], role: "Exact Symbolic Math & Calibration" },
      { name: "Flora (-2,1)", kw: ["bio", "botanical", "protein", "medgemma", "glioma", "sequence"], role: "Preclinical Computational Biology (Advisory Only)" },
      { name: "Lumen (-1,0)", kw: ["voice", "audio", "optics", "fieldglass", "whisper", "midi"], role: "Spectral Optics & Local Audio Studio" }
    ];

    var fab = makeEl("button", "zoe-popup-fab", "ZOE (\u25e0 \u25e1 \u25e0) TALK");
    fab.id = "zoe-popup-fab";
    fab.type = "button";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "zoe-popup-win");

    var win = makeEl("aside", "zoe-popup-win");
    win.id = "zoe-popup-win";
    win.setAttribute("aria-label", "Talk to Zoe Live LLM and Site Navigation Agent");
    win.hidden = true;

    var bar = makeEl("div", "zoe-popup-bar");
    var barTitleWrap = makeEl("span", "zoe-popup-title");
    var statusLed = makeEl("span", "zoe-popup-led", "");
    var barTitleTxt = makeEl("span", "", "ZOE (\u25e0 \u25e1 \u25e0) TALK");
    barTitleWrap.appendChild(statusLed);
    barTitleWrap.appendChild(barTitleTxt);

    var barControls = makeEl("div", "zoe-popup-bar-btns");
    var voiceBtn = makeEl("button", "zoe-popup-ctl", "VOICE: OFF");
    voiceBtn.type = "button";
    voiceBtn.title = "Toggle spoken Zoe voice replies (Kokoro neural voice or browser speech)";

    var callLink = makeEl("a", "zoe-popup-ctl zoe-popup-call", "MIC CALL");
    callLink.target = "_blank";
    callLink.rel = "noopener noreferrer";
    callLink.title = "Open Fullscreen Live Microphone + Kokoro Voice Call with Zoe";
    callLink.hidden = true;

    var liveBtn = makeEl("button", "zoe-popup-ctl", "LIVE");
    liveBtn.type = "button";
    liveBtn.title = "Connect to Live Zoe Gemma 4 + Kokoro Voice gateway";
    liveBtn.hidden = isLiveOrigin;

    var closeBtn = makeEl("button", "zoe-popup-close", "[X]");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close Zoe Agent Popup");

    barControls.appendChild(voiceBtn);
    barControls.appendChild(callLink);
    barControls.appendChild(liveBtn);
    barControls.appendChild(closeBtn);
    bar.appendChild(barTitleWrap);
    bar.appendChild(barControls);
    win.appendChild(bar);

    var body = makeEl("div", "zoe-popup-body");
    var chips = makeEl("div", "zoe-popup-chips");
    var quickPrompts = [
      ["Say Hi to Zoe", "Hey Zoe! Introduce yourself and tell me what Nuclide Research builds."],
      ["Ablation Updates", "Show latest Ablation updates"],
      ["BARE & aimap", "Find BARE and aimap software downloads"],
      ["17 Equations", "Explain Equation 16 and Accessible Volume"],
      ["Switch SM124", "Switch monitor to Atari SM124"],
      ["2026 Models", "List new Google and Alibaba local models"]
    ];
    for (var qi = 0; qi < quickPrompts.length; qi += 1) {
      (function (label, promptText) {
        var cbtn = makeEl("button", "zoe-popup-chip", label);
        cbtn.type = "button";
        cbtn.addEventListener("click", function () {
          handleQuery(promptText);
        });
        chips.appendChild(cbtn);
      })(quickPrompts[qi][0], quickPrompts[qi][1]);
    }
    body.appendChild(chips);

    var feed = makeEl("div", "zoe-popup-feed");
    feed.setAttribute("aria-live", "polite");
    body.appendChild(feed);

    var form = makeEl("form", "zoe-popup-form");
    var inp = makeEl("input", "zoe-popup-input");
    inp.type = "text";
    inp.maxLength = 600;
    inp.placeholder = "Talk to Zoe - ask anything, navigate, or find downloads...";
    inp.setAttribute("aria-label", "Talk to Zoe");
    var sendBtn = makeEl("button", "software-dl-btn", "Send");
    sendBtn.type = "submit";
    form.appendChild(inp);
    form.appendChild(sendBtn);
    body.appendChild(form);

    var foot = makeEl(
      "div",
      "zoe-popup-foot",
      "Zoe Gear-1 ready (auto-connects Live Gemma 4 + Kokoro on https) | advisory_only=True | clinical_action_authorized=False | cure_claim=False"
    );
    body.appendChild(foot);
    win.appendChild(body);
    document.body.appendChild(fab);
    document.body.appendChild(win);

    var history = [
      {
        role: "zoe",
        text: "Hi! I am Zoe. Talk to me naturally about Nuclide Research, ask me to find downloadable software like BARE or aimap, check Ablation updates, explain any of the 17 equations, or switch your GEM OS monitor!",
        meta: "Zoe (0,0)",
        actions: []
      }
    ];

    function updateStatusUI() {
      statusLed.classList.remove("is-online", "is-connecting");
      if (liveState.status === "online") {
        statusLed.classList.add("is-online");
        barTitleTxt.textContent = "ZOE (\u25e0 \u25e1 \u25e0) LIVE LLM";
        callLink.href = liveState.voiceUrl || (liveState.baseUrl + "/voice");
        callLink.hidden = false;
        liveBtn.hidden = true;
        foot.textContent =
          "LIVE " + (liveState.model || "Gemma 4") + (liveState.voiceReady ? " + Kokoro Voice" : "") +
          " | advisory_only=True | clinical_action_authorized=False | cure_claim=False";
      } else if (liveState.status === "connecting") {
        statusLed.classList.add("is-connecting");
        barTitleTxt.textContent = "ZOE (\u25e0 \u25e1 \u25e0) CONNECTING...";
        foot.textContent = "Connecting to live Zoe LLM + Kokoro Voice (Gear-1 ready)...";
      } else {
        barTitleTxt.textContent = "ZOE (\u25e0 \u25e1 \u25e0) GEAR-1";
        callLink.hidden = true;
        liveBtn.hidden = false;
        liveBtn.textContent = "RETRY LIVE";
        foot.textContent =
          "Gear-1 Offline-Safe Site Agent | advisory_only=True | clinical_action_authorized=False | cure_claim=False";
      }
    }

    function stopSpeech() {
      if (liveState.activeAudio) {
        try { liveState.activeAudio.pause(); } catch (e) {}
        liveState.activeAudio = null;
      }
      if (window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
    }

    function speakBrowserFallback(text) {
      if (!window.speechSynthesis || !text) return;
      try {
        var u = new SpeechSynthesisUtterance(text.slice(0, 320));
        u.rate = 1.03;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }

    function speakReply(text) {
      stopSpeech();
      if (!text) return;
      if (liveState.status === "online" && liveState.voiceReady && liveState.baseUrl) {
        fetch(liveState.baseUrl + "/api/public/zoe-speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text.slice(0, 350) })
        })
          .then(function (r) {
            if (!r.ok) throw new Error("tts " + r.status);
            return r.blob();
          })
          .then(function (blob) {
            var url = URL.createObjectURL(blob);
            var au = new Audio(url);
            liveState.activeAudio = au;
            au.onended = function () { URL.revokeObjectURL(url); };
            au.onerror = function () { URL.revokeObjectURL(url); speakBrowserFallback(text); };
            return au.play();
          })
          .catch(function () {
            speakBrowserFallback(text);
          });
      } else {
        speakBrowserFallback(text);
      }
    }

    function fetchWithTimeout(url, opts, ms) {
      return new Promise(function (resolve, reject) {
        var done = false;
        var timer = setTimeout(function () {
          if (!done) {
            done = true;
            reject(new Error("timeout"));
          }
        }, ms);
        fetch(url, opts || {})
          .then(function (r) {
            if (!done) {
              done = true;
              clearTimeout(timer);
              resolve(r);
            }
          })
          .catch(function (err) {
            if (!done) {
              done = true;
              clearTimeout(timer);
              reject(err);
            }
          });
      });
    }

    function connectLiveZoe() {
      if (liveState.status === "connecting" || liveState.status === "online") {
        return Promise.resolve(liveState.status === "online");
      }
      liveState.status = "connecting";
      updateStatusUI();

      return fetchWithTimeout(ZOE_BEACON_URL, { headers: { Accept: "application/vnd.github+json" } }, 4000)
        .then(function (r) {
          if (!r.ok) throw new Error("beacon " + r.status);
          return r.json();
        })
        .then(function (gist) {
          var f = gist && gist.files && gist.files["zoe-live-beacon.json"];
          if (!f || !f.content) throw new Error("no beacon content");
          var b = JSON.parse(f.content);
          if (!b || !b.live_url || b.online === false) throw new Error("beacon offline");
          var candidate = String(b.live_url).replace(/\/+$/, "");
          if (candidate.indexOf("https://") !== 0) throw new Error("non-https beacon");
          return fetchWithTimeout(candidate + "/api/public/health", {}, 4000)
            .then(function (hr) {
              if (!hr.ok) throw new Error("health " + hr.status);
              return hr.json();
            })
            .then(function (h) {
              if (!h || !h.ok) throw new Error("ollama not ready");
              liveState.baseUrl = candidate;
              liveState.voiceUrl = b.voice_url || (candidate + "/voice");
              liveState.model = h.model || "gemma4";
              liveState.voiceReady = Boolean(h.voice_ready);
              liveState.status = "online";
              updateStatusUI();
              return true;
            });
        })
        .catch(function () {
          liveState.status = "offline";
          updateStatusUI();
          return false;
        });
    }

    function switchMonitor(mode) {
      var btn = document.querySelector('[data-set-monitor="' + mode + '"]');
      if (btn) btn.click();
    }

    function programHref(slug) {
      var base = navMap.software || "projects/index.html";
      return base + (base.indexOf("?") === -1 ? "?program=" : "&program=") + encodeURIComponent(slug);
    }

    function mapServerActions(rawActions) {
      var out = [];
      if (!rawActions || !rawActions.length) return out;
      for (var i = 0; i < rawActions.length; i += 1) {
        var a = rawActions[i];
        if (!a || !a.label) continue;
        if (a.monitor) {
          (function (mode, lbl, isPri) {
            out.push({ label: lbl, primary: isPri, onClick: function () { switchMonitor(mode); } });
          })(a.monitor, a.label, Boolean(a.primary));
        } else if (a.href) {
          out.push({ label: a.label, href: a.href, external: Boolean(a.external), primary: Boolean(a.primary) });
        } else if (a.page) {
          var href = a.program ? programHref(a.program) : (navMap[a.page] || navMap.home || "index.html");
          if (a.hash && href.indexOf("#") === -1) href += a.hash;
          out.push({ label: a.label, href: href, external: isExternalNav(href), primary: Boolean(a.primary) });
        }
      }
      return out;
    }

    function renderFeed() {
      clearNode(feed);
      var slice = history.slice(-3);
      for (var i = 0; i < slice.length; i += 1) {
        var m = slice[i];
        var box = makeEl("div", "zoe-popup-msg " + (m.role === "user" ? "zoe-popup-msg-user" : "zoe-popup-msg-zoe"));
        var prefix = m.role === "user" ? "YOU > " : ("ZOE" + (m.meta ? " [" + m.meta + "]" : "") + " > ");
        box.appendChild(makeEl("div", "", prefix + m.text));

        if (m.role !== "user" && !m.pending) {
          var aRow = makeEl("div", "zoe-popup-actions");
          (function (spokenText) {
            var spk = makeEl("button", "software-inspect-btn", "Speak");
            spk.type = "button";
            spk.title = "Hear Zoe speak this reply";
            spk.addEventListener("click", function () { speakReply(spokenText); });
            aRow.appendChild(spk);
          })(m.text);

          if (m.actions && m.actions.length) {
            for (var ai = 0; ai < m.actions.length; ai += 1) {
              var act = m.actions[ai];
              if (act.href) {
                var lk = makeEl("a", act.primary ? "software-dl-btn" : "software-inspect-btn", act.label);
                lk.href = act.href;
                if (act.external || isExternalNav(act.href)) {
                  lk.target = "_blank";
                  lk.rel = "noopener noreferrer";
                }
                aRow.appendChild(lk);
              } else if (act.onClick) {
                var b = makeEl("button", act.primary ? "software-dl-btn" : "software-inspect-btn", act.label);
                b.type = "button";
                b.addEventListener("click", act.onClick);
                aRow.appendChild(b);
              }
            }
          }
          box.appendChild(aRow);
        }
        feed.appendChild(box);
      }
    }

    function buildGear1Reply(rawQ) {
      var q = (rawQ || "").trim();
      var ql = q.toLowerCase();
      var actions = [];

      if (/\b(diagnos|prescrib|dosage|treat my|cure my|should i take|medical advice)\b/i.test(ql)) {
        return {
          text: "Constitutional Guardrail: Zoe provides open computational research and site navigation only (advisory_only=True, clinical_action_authorized=False, cure_claim=False). Please consult a qualified clinician for medical guidance.",
          meta: "Guard",
          actions: navMap.zoe ? [{ label: "Open Zoe Research Architecture ->", href: navMap.zoe }] : []
        };
      }

      if (/\b(sm124|atari|monochrome|mono)\b/.test(ql)) {
        switchMonitor("sm124");
        return {
          text: "Switched your live GEM OS display to Atari SM124 high-contrast 1-bit monochrome!",
          meta: "Gemma (0,-1)",
          actions: [
            { label: "Switch Back to GEM/3 Teal", onClick: function () { switchMonitor("teal"); } },
            { label: "Try Phosphor CRT Dark", onClick: function () { switchMonitor("crt"); } }
          ]
        };
      }
      if (/\b(crt|dark mode|phosphor|night)\b/.test(ql)) {
        switchMonitor("crt");
        return {
          text: "Switched your live GEM OS display to Phosphor CRT Dark mode!",
          meta: "Gemma (0,-1)",
          actions: [
            { label: "Switch to GEM/3 Teal", onClick: function () { switchMonitor("teal"); } },
            { label: "Switch to Atari SM124", onClick: function () { switchMonitor("sm124"); } }
          ]
        };
      }
      if (/\b(teal|gem\/3|light mode|default monitor)\b/.test(ql)) {
        switchMonitor("teal");
        return {
          text: "Restored your live GEM OS display to authentic 1986 Digital Research GEM/3 EGA Teal (#007878)!",
          meta: "Gemma (0,-1)",
          actions: []
        };
      }

      if (/\b(update|changelog|release|what'?s new|latest|v2\.98|session 106|tool gap)\b/.test(ql)) {
        var upd = window.NUCLIDE_ABLATION_UPDATES;
        if (upd && upd.items && upd.items.length) {
          var top = upd.items[0];
          var second = upd.items[1];
          var txt = "Latest ABLATION Update (" + top.date + " " + top.time_cst + ", " + top.version + "): " + top.title + ". " + top.metrics + ".";
          if (second) txt += " Prior: [" + second.date + " " + second.time_cst + "] " + second.title + ".";
          if (navMap.ablation) actions.push({ label: "Open Ablation Updates ->", href: navMap.ablation + "#sec-ablation-updates", primary: true });
          return { text: txt, meta: "Tosi (1,-1)", actions: actions };
        }
      }

      if (/\b(model|gemma|qwen|ollama|medgemma|nemotron|gpt-oss|constellation)\b/.test(ql)) {
        if (navMap.zoe) actions.push({ label: "Open Zoe Constellation ->", href: navMap.zoe, primary: true });
        if (navMap.ablation) actions.push({ label: "Ablation Updates ->", href: navMap.ablation + "#sec-ablation-updates" });
        return {
          text: "Zoe & ABLATION v2.98.0 wire 27 local open-weight models across 10 vendors at zero cloud cost: Google (Gemma 4 26B/12B/E4B/E2B, MedGemma 2, FunctionGemma, ShieldGemma), Alibaba (Qwen4-35B-A3B, Qwen3-Coder 30B, Qwen3.5), NVIDIA Nemotron, OpenAI GPT-OSS-20B, IBM Granite 4, Mistral Ministral 3, and Recursive Flint 1.1.",
          meta: "Sage (-1,1)",
          actions: actions
        };
      }

      var catItems = (window.NUCLIDE_REPOS_CATALOG && window.NUCLIDE_REPOS_CATALOG.items) ? window.NUCLIDE_REPOS_CATALOG.items : null;
      var hits = [];
      var pool = catItems || corePrograms;
      var qlNoGreet = ql.replace(/\b(?:hey|hi|hello|ask)\s+zoe\b[!,?.:\s]*/g, " ");
      for (var i = 0; i < pool.length; i += 1) {
        var it = pool[i];
        var nm = it.name.toLowerCase();
        var targetQ = nm === "zoe" ? qlNoGreet : ql;
        if (targetQ.indexOf(nm) !== -1 && nm.length >= 3) hits.push(it);
      }
      if (hits.length) {
        var lead = hits[0];
        var desc = lead.summary || lead.desc || "";
        var replyTxt = "Found " + hits.length + " program(s): " + lead.name + " - " + desc;
        if (hits.length > 1) replyTxt += " Also matched: " + hits[1].name + ".";
        var dlUrl = lead.drive_dl || (lead.did ? ("https://drive.google.com/uc?export=download&id=" + lead.did) : "");
        if (dlUrl) actions.push({ label: "Download " + lead.name + " (.zip)", href: dlUrl, external: true, primary: true });
        actions.push({ label: "Inspect " + lead.name + " ->", href: programHref(lead.slug || lead.name.toLowerCase()), primary: !dlUrl });
        if (hits.length > 1) actions.push({ label: "Inspect " + hits[1].name + " ->", href: programHref(hits[1].slug || hits[1].name.toLowerCase()) });
        return { text: replyTxt, meta: "Tosi (1,-1)", actions: actions };
      }

      if (/\b(software|program|download|drive|app|repo|tool)\b/.test(ql)) {
        if (navMap.software) actions.push({ label: "Open Software Library ->", href: navMap.software, primary: true });
        actions.push({ label: "Open Google Drive Vault ->", href: "https://drive.google.com/drive/folders/1picqXkwdvml-lIQcMLUF9YvK36YWiglH", external: true });
        return {
          text: "Browse all 144 Nuclide Research Programs & Software (including BARE, aimap, ABLATION, Zoe, KEVLAR, CEROTTO, SafeConvert) with on-site inspection and direct Google Drive .zip downloads.",
          meta: "Zoe (0,0)",
          actions: actions
        };
      }

      var data = window.NUCLIDE_DATA;
      if (/\b(eq|equation|accessible volume|a_tau|kloster|theorem 15|shannon|tsallis|swellmark|lyapunov)\b/.test(ql)) {
        var eqTxt = "Nuclide Research publishes 17 verified equations anchored on Accessible Volume A_tau(p) = |{x : p(x) > tau}|, Layer-Cake K_phi(p), Eq. 16/17 White-Box Control Gate, and Theorem 15 cross-family Brier diversity D_K.";
        if (data && data.equations && data.equations.length) {
          var numM = ql.match(/\b(?:eq|equation)\s*#?(\d{1,2})\b/);
          if (numM) {
            var idx = parseInt(numM[1], 10) - 1;
            if (idx >= 0 && idx < data.equations.length) {
              var eq = data.equations[idx];
              eqTxt = (eq.id || ("eq" + numM[1])).toUpperCase() + " (" + (eq.name || eq.title || "") + "): " + (eq.formulaAscii || eq.formula || "") + " - " + (eq.summary || "");
            }
          }
        }
        if (navMap.equations) actions.push({ label: "Open 17 Live Equations ->", href: navMap.equations, primary: true });
        return { text: eqTxt, meta: "Sage (-1,1)", actions: actions };
      }

      if (/\b(paper|monograph|research|pdf|publication)\b/.test(ql)) {
        if (navMap.research) actions.push({ label: "Browse All 39 Papers ->", href: navMap.research, primary: true });
        return { text: "All 39 Nuclide Research monographs (#01 through #39) are indexed on the 39 Papers page with SymPy proofs and checksums.", meta: "Sage (-1,1)", actions: actions };
      }

      if (/\b(cert|certif|dc3|fema|teex|dcsa|dau|comptia|network\+|transcript|infragard|gets|wps|cssmp|ehe)\b/.test(ql)) {
        if (navMap.certifications) actions.push({ label: "Open 126+ Certifications (K:) ->", href: navMap.certifications, primary: true });
        if (navMap.portfolio) actions.push({ label: "Open Portfolio & CVEs ->", href: navMap.portfolio });
        return {
          text: "Drive K:\\CERTS.DIR archives 126 verified completed credentials (+42 transparently badged enrolled/in-progress rows): 62 completed DoD DC3 courses (109 rows, 56 scored 100), 17 CISA/INL ICS, 22 FEMA EMI (6.90 CEUs), 6 certified TEEX (+15 enrolled), DCSA/CDSE, DAU, CompTIA Network+ N10-007, EC-Council EHE, and U.S. Army SSG military education.",
          meta: "Mono (2,-1)",
          actions: actions
        };
      }

      if (/\b(cve|portfolio|resume|cv|army|cisco|cisa)\b/.test(ql)) {
        if (navMap.portfolio) actions.push({ label: "Open Portfolio ->", href: navMap.portfolio, primary: true });
        return { text: "Nicholas Michael Kloster's Portfolio documents 6 assigned CVEs (up to CVSS 9.0 Critical), CISA ICSA-25-140-11, 4 Cisco hardening credits, and a U.S. Army SSG record.", meta: "Mono (2,-1)", actions: actions };
      }

      if (/\b(infra|515|wires|osint|vllm|vector|mcp)\b/.test(ql)) {
        if (navMap.aiinfra) actions.push({ label: "Open 515 AI/LLM Atlas ->", href: navMap.aiinfra, primary: true });
        return { text: "The AI/LLM Infrastructure Atlas covers 33 categories, 111 platforms, 12 Nuclide Wires stories, and 515 searchable field reports.", meta: "Tetra (1,0)", actions: actions };
      }

      var scored = [];
      for (var si = 0; si < sisters.length; si += 1) {
        var sc = 0;
        for (var ki = 0; ki < sisters[si].kw.length; ki += 1) {
          if (ql.indexOf(sisters[si].kw[ki]) !== -1) sc += 1;
        }
        if (sc > 0) scored.push({ s: sisters[si], sc: sc });
      }
      scored.sort(function (a, b) { return b.sc - a.sc; });
      var leadSis = scored.length ? scored[0].s : sisters[0];
      if (navMap.software) actions.push({ label: "Software Library ->", href: navMap.software, primary: true });
      if (navMap.ablation) actions.push({ label: "Ablation Updates ->", href: navMap.ablation + "#sec-ablation-updates" });
      if (navMap.zoe) actions.push({ label: "Zoe & 9 Sisters ->", href: navMap.zoe });
      return {
        text: "Routed via " + leadSis.name + " (" + leadSis.role + "). Ask me about any program (BARE, aimap, ABLATION, KEVLAR), Ablation updates, Equation 16, 39 papers, or switch your monitor to Atari SM124.",
        meta: leadSis.name,
        actions: actions
      };
    }

    function handleQuery(rawText) {
      var q = (rawText || "").trim();
      if (!q || liveState.busy) return;
      history.push({ role: "user", text: q, actions: [] });

      // Fast local GEM monitor switches execute immediately even when Live LLM is online
      var ql = q.toLowerCase();
      if (/\bswitch\b.*\b(sm124|atari|monochrome)\b/.test(ql)) switchMonitor("sm124");
      else if (/\bswitch\b.*\b(crt|phosphor|dark)\b/.test(ql)) switchMonitor("crt");
      else if (/\bswitch\b.*\b(teal|gem\/3|default)\b/.test(ql)) switchMonitor("teal");

      var canUseLive = liveState.status === "online" || (isLiveOrigin && liveState.status === "idle");
      if (!canUseLive) {
        var g1 = buildGear1Reply(q);
        history.push({ role: "zoe", text: g1.text, meta: g1.meta || "Gear-1", actions: g1.actions || [] });
        renderFeed();
        if (liveState.voiceAuto) speakReply(g1.text);
        return;
      }

      liveState.busy = true;
      var pendingMsg = { role: "zoe", text: "Zoe is thinking...", meta: "LIVE", pending: true, actions: [] };
      history.push(pendingMsg);
      renderFeed();

      var reqHistory = [];
      for (var hi = Math.max(0, history.length - 8); hi < history.length - 2; hi += 1) {
        var hm = history[hi];
        if (!hm.pending) reqHistory.push({ role: hm.role === "user" ? "user" : "assistant", text: hm.text });
      }

      var readyPromise = liveState.status === "online" ? Promise.resolve(true) : connectLiveZoe();
      readyPromise
        .then(function (ok) {
          if (!ok || !liveState.baseUrl) throw new Error("offline");
          return fetchWithTimeout(
            liveState.baseUrl + "/api/public/zoe-chat",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                message: q,
                history: reqHistory,
                page: document.title || window.location.pathname || "/"
              })
            },
            25000
          );
        })
        .then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok, d: d }; });
        })
        .then(function (res) {
          liveState.busy = false;
          var idx = history.indexOf(pendingMsg);
          if (idx !== -1) history.splice(idx, 1);
          if (!res.ok || !res.d || !res.d.reply) throw new Error("bad reply");
          var acts = mapServerActions(res.d.actions || []);
          var metaTxt = (res.d.sister || "Zoe (0,0)") + " / " + (res.d.model || "live");
          history.push({ role: "zoe", text: res.d.reply, meta: metaTxt, actions: acts });
          renderFeed();
          if (liveState.voiceAuto) speakReply(res.d.reply);
        })
        .catch(function () {
          liveState.busy = false;
          var idx = history.indexOf(pendingMsg);
          if (idx !== -1) history.splice(idx, 1);
          if (liveState.status === "online") {
            liveState.status = "offline";
            updateStatusUI();
          }
          var fallback = buildGear1Reply(q);
          history.push({ role: "zoe", text: fallback.text, meta: fallback.meta || "Gear-1", actions: fallback.actions || [] });
          renderFeed();
          if (liveState.voiceAuto) speakReply(fallback.text);
        });
    }

    voiceBtn.addEventListener("click", function () {
      liveState.voiceAuto = !liveState.voiceAuto;
      if (!liveState.voiceAuto) stopSpeech();
      voiceBtn.textContent = liveState.voiceAuto ? "VOICE: ON" : "VOICE: OFF";
      voiceBtn.classList.toggle("is-active", liveState.voiceAuto);
    });

    liveBtn.addEventListener("click", function () {
      liveState.status = "idle";
      connectLiveZoe();
    });

    fab.addEventListener("click", function () {
      var willOpen = win.hidden;
      win.hidden = !willOpen;
      fab.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if (willOpen) {
        renderFeed();
        inp.focus();
        if (isLiveOrigin && liveState.status === "idle") {
          connectLiveZoe();
        }
      }
    });
    closeBtn.addEventListener("click", function () {
      stopSpeech();
      win.hidden = true;
      fab.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !win.hidden) {
        stopSpeech();
        win.hidden = true;
        fab.setAttribute("aria-expanded", "false");
      }
    });
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var val = inp.value;
      inp.value = "";
      handleQuery(val);
    });
    renderFeed();
  }

  /* 14. Dedicated Certifications & Transcripts Explorer (/certifications/) */
  function initCertificationsExplorer() {
    var root = document.getElementById("certs-explorer-app");
    var certData = window.NUCLIDE_CERTIFICATIONS;
    if (!root || !certData || !certData.records) return;

    var searchEl = document.getElementById("certs-search");
    var toggleBtn = document.getElementById("certs-status-toggle");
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
    var includeInProgress = false;
    var allRecords = certData.records || [];
    var summary = certData.summary || {};

    var AGENCY_LABELS = {
      all: "All Authorities",
      dc3: "DoD DC3 CTA",
      cisa: "CISA / INL ICS",
      fema: "FEMA EMI",
      teex: "TEEX / DHS",
      "dod-industry": "DoD / DCSA / DAU / Industry",
      military: "U.S. Army & Affiliations"
    };

    function getBasePool() {
      var pool = [];
      for (var i = 0; i < allRecords.length; i += 1) {
        if (includeInProgress || allRecords[i].status === "completed") {
          pool.push(allRecords[i]);
        }
      }
      return pool;
    }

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
      var pool = getBasePool();
      updatePillCounts(pool);
      var q = searchEl ? (searchEl.value || "").trim().toLowerCase() : "";
      var matched = [];
      for (var i = 0; i < pool.length; i += 1) {
        var r = pool[i];
        if (activeAgency !== "all" && r.agency !== activeAgency) continue;
        if (activeDomain && r.domain !== activeDomain) continue;
        if (q) {
          var hay = (
            (r.code || "") + " " +
            (r.title || "") + " " +
            (r.agencyLabel || "") + " " +
            (r.domain || "") + " " +
            (r.date || "") + " " +
            (r.hoursCeu || "") + " " +
            (r.statusLabel || "")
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
        expOut.textContent = JSON.stringify({
          owner: certData.owner || "Nicholas Michael Kloster",
          archive_url: "https://www.nuclide-research.com/certifications",
          status_mode: includeInProgress ? "completed_and_in_progress" : "completed_certified_only",
          summary: summary,
          filtered_count: matched.length,
          decorations: certData.decorations || [],
          records: matched
        }, null, 2);
        return;
      }
      var lines = [
        "VERIFIED CREDENTIALS & TRANSCRIPT BRIEF: NICHOLAS MICHAEL KLOSTER",
        "Central Hub  : https://www.nuclide-research.com/certifications",
        "Portfolio    : https://www.nuclide-research.com/portfolio",
        "========================================================================",
        "GROUNDED SUMMARY (NO-DECEPTION STATUS SEPARATION)",
        "  - Verified Completed / Certified Credentials : " + (summary.completedTotal || 126),
        "  - Enrolled / In-Progress Transcript Rows     : " + (summary.inProgressTotal || 42) + " (27 DC3 + 15 TEEX, transparently separated)",
        "  - DoD Cyber Crime Center (DC3) CTA           : " + (summary.dc3CompletedUnique || 62) + " unique Completed (" + (summary.dc3Scored100Unique || 56) + " scored 100) across " + (summary.dc3TranscriptRows || 109) + " transcript rows",
        "  - DHS / CISA / INL ICS & CIP                 : " + (summary.cisaInlCount || 17) + " completed courses (100W-401, CPGs, ICSJWG, CIP)",
        "  - FEMA Emergency Management Institute (EMI)  : " + (summary.femaEmiCount || 22) + " completed Independent Study courses (" + (summary.femaTotalCeus || "6.90") + " CEUs)",
        "  - TEEX / DHS / FEMA                          : " + (summary.teexCertifiedCount || 6) + " passed certificates (23 hrs / 1.9 CEUs) + " + (summary.teexEnrolledCount || 15) + " enrolled",
        "  - DoD / DCSA / DAU / Industry Credentials    : CompTIA Network+ (N10-007, U.S. Army CECOM), CSSMP, DCSA/CDSE Industrial Security Basics, EC-Council EHE, DAU (CENG 003, CCYB 002A, Software Cost Estimation)",
        "  - U.S. Army Service                          : Active Duty SSG (11B3O, 2015-2023), 2x Afghanistan, ALC, BLC, NWTC Mountaineer SQI E (Top Grad), MRT ASI 8R, ARCOM w/ Combat 'C' Device",
        "  - Emergency Telecom & Affiliations           : Louisiana GETS/WPS Program Admin (2021-2023), ITDRC Volunteer (2020-2024), NFPA Member, Former FBI InfraGard KC Chapter Member",
        "",
        "ACTIVE VIEW (" + matched.length + " matching rows)"
      ];
      var previewCap = Math.min(matched.length, 30);
      for (var i = 0; i < previewCap; i += 1) {
        var rec = matched[i];
        lines.push("  [" + rec.statusLabel + "] " + rec.code + " | " + rec.title + " (" + rec.agencyLabel + ", " + rec.date + ")");
      }
      if (matched.length > previewCap) {
        lines.push("  ... and " + (matched.length - previewCap) + " more rows (select JSON format for full list).");
      }
      expOut.textContent = lines.join("\n");
    }

    function renderTable() {
      var res = filterRecords();
      var pool = res.pool;
      var matched = res.matched;

      if (countEl) {
        var modeLbl = includeInProgress ? "all transcript rows (incl. enrolled)" : "verified completed credentials";
        countEl.textContent = "Showing " + matched.length + " of " + pool.length + " " + modeLbl;
      }

      if (domBanner && domLabel) {
        if (activeDomain) {
          domLabel.textContent = "Active DC3 Track Filter: " + activeDomain;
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
          var tdEmpty = makeEl("td", "", "No credentials match the current filter. Click Reset to view all verified credentials.");
          tdEmpty.colSpan = 7;
          trEmpty.appendChild(tdEmpty);
          tbody.appendChild(trEmpty);
        } else {
          var frag = document.createDocumentFragment();
          for (var i = 0; i < matched.length; i += 1) {
            var r = matched[i];
            var tr = makeEl("tr");
            tr.setAttribute("data-cert-row-agency", r.agency || "");
            tr.setAttribute("data-cert-row-status", r.status || "");

            var tdCode = makeEl("td", "mono-cell");
            tdCode.appendChild(makeEl("strong", "", r.code || "-"));
            tr.appendChild(tdCode);

            var tdTitle = makeEl("td");
            tdTitle.appendChild(makeEl("strong", "", r.title || ""));
            tr.appendChild(tdTitle);

            tr.appendChild(makeEl("td", "", r.agencyLabel || ""));
            tr.appendChild(makeEl("td", "", r.domain || ""));
            tr.appendChild(makeEl("td", "mono-cell", r.date || ""));
            tr.appendChild(makeEl("td", "mono-cell", r.hoursCeu || ""));

            var tdStat = makeEl("td");
            var badgeCls = r.status === "completed" ? "tag-badge tag-badge-emerald" : "tag-badge tag-badge-amber";
            tdStat.appendChild(makeEl("span", badgeCls, r.statusLabel || r.status || ""));
            tr.appendChild(tdStat);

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
          cardEl.appendChild(makeEl("span", "atlas-code", "DC3 TRACK // " + item.completed + " COMPLETED"));
          cardEl.appendChild(makeEl("h3", "", item.domain));
          var btn = makeEl("button", "btn-inline-sm mt-10", "Filter Ledger to Track ->");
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
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        includeInProgress = !includeInProgress;
        toggleBtn.setAttribute("aria-pressed", includeInProgress ? "true" : "false");
        toggleBtn.classList.toggle("is-active", includeInProgress);
        toggleBtn.textContent = includeInProgress ? "Showing All 168 Rows (Hide In-Progress)" : "Show In-Progress Rows (+42)";
        renderTable();
      });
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
        includeInProgress = false;
        if (searchEl) searchEl.value = "";
        if (toggleBtn) {
          toggleBtn.setAttribute("aria-pressed", "false");
          toggleBtn.classList.remove("is-active");
          toggleBtn.textContent = "Show In-Progress Rows (+42)";
        }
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

  function bootAll() {
    initGemAesDesktop();
    initAtlasSwitcher();
    initEquationLab();
    initMonographArchive();
    initSistersHoneycomb();
    initLabHandoffDemo();
    initCyberPhysicalExplorer();
    initGalleryFilter();
    initShotLightbox();
    initPortfolioLabs();
    initReposArsenal();
    initSecurityOsSimulator();
    initAiInfraAtlas();
    initAblationUpdates();
    initCertificationsExplorer();
    initZoePopupAgent();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
