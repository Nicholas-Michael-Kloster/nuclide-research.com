/* ==========================================================================
   nuclide-research.com - Shared Chrome Controller
   Handles Nocturnal Obsidian / Daylight Vellum theme toggle, mobile drawer,
   accent swatches, [data-copy-target] clipboard controls, and NuClideKit.
   100% Vanilla JS | Strict CSP 'self' | Pure DOM
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var MINERAL_MODE_STORAGE_KEY = "nuclide_mineral_mode";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var KIT_STORAGE_KEY = "nuclide_research_kit_v5";
  var VELLUM_THEME_COLOR = "#FAF9F6";
  var NOCTURNAL_THEME_COLOR = "#09090B";

  var VALID_AURAS = Object.create(null);
  VALID_AURAS.ruby = true;
  VALID_AURAS.rose = true;
  VALID_AURAS.orchid = true;
  VALID_AURAS.gold = true;
  VALID_AURAS.mint = true;
  VALID_AURAS.aqua = true;

  var VALID_MINERAL_MODES = Object.create(null);
  VALID_MINERAL_MODES.nocturnal = "Nocturnal";
  VALID_MINERAL_MODES.mineral = "Mineral";
  VALID_MINERAL_MODES.duotone = "Duotone";
  VALID_MINERAL_MODES.vellum = "Vellum";

  var MINERAL_MODE_ORDER = ["nocturnal", "mineral", "duotone", "vellum"];
  var rosetteHandlers = { open: null, close: null };

  function isValidAura(aura) {
    return typeof aura === "string" && Object.prototype.hasOwnProperty.call(VALID_AURAS, aura);
  }

  function isValidMineralMode(mode) {
    return typeof mode === "string" && Object.prototype.hasOwnProperty.call(VALID_MINERAL_MODES, mode);
  }

  function themeForMineralMode(mode) {
    return (mode === "duotone" || mode === "vellum") ? "vellum" : "nocturnal";
  }

  function safeGetById(id) {
    return (document && typeof document.getElementById === "function") ? document.getElementById(id) : null;
  }

  function safeQueryOne(sel) {
    return (document && typeof document.querySelector === "function") ? document.querySelector(sel) : null;
  }

  function safeQueryAll(sel) {
    return (document && typeof document.querySelectorAll === "function") ? document.querySelectorAll(sel) : [];
  }

  function syncPaletteControls(mode) {
    var cleanMode = isValidMineralMode(mode) ? mode : "nocturnal";
    var shortLabel = VALID_MINERAL_MODES[cleanMode];
    var fullLabel = "60/30/10: " + shortLabel;
    var shortNodes = safeQueryAll("[data-palette-mode-short]");
    for (var i = 0; i < shortNodes.length; i += 1) {
      shortNodes[i].textContent = shortLabel;
    }
    var fullNodes = safeQueryAll("[data-palette-mode-label]");
    for (var j = 0; j < fullNodes.length; j += 1) {
      fullNodes[j].textContent = fullLabel;
    }
    var headerLabel = safeGetById("headerModeLabel");
    if (headerLabel) {
      headerLabel.textContent = fullLabel;
    }
    var pills = safeQueryAll("[data-palette-cycle]");
    for (var k = 0; k < pills.length; k += 1) {
      if (typeof pills[k].setAttribute === "function") {
        pills[k].setAttribute("data-active-mode", cleanMode);
        pills[k].setAttribute("aria-label", "Cycle 60/30/10 Mineral Edition palette (current: " + shortLabel + ")");
      }
    }
  }

  function syncButtonState(btn, normalized) {
    if (!btn || typeof btn.setAttribute !== "function") return;
    var isNocturnal = normalized === "nocturnal";
    btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      isNocturnal ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Obsidian theme"
    );
    var labelEl = typeof btn.querySelector === "function"
      ? btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]")
      : null;
    if (labelEl) {
      labelEl.textContent = isNocturnal ? "Light" : "Dark";
    } else if (typeof btn.hasAttribute === "function" && btn.hasAttribute("data-theme-toggle")) {
      btn.textContent = isNocturnal ? "Light" : "Dark";
    }
  }

  function syncThemeControls(normalized) {
    var toggle = safeGetById("themeToggle");
    if (toggle) {
      syncButtonState(toggle, normalized);
    }
    var label = safeGetById("themeToggleLabel");
    if (label) {
      label.textContent = normalized === "nocturnal" ? "Light" : "Dark";
    }
    var allToggles = safeQueryAll("[data-theme-toggle]");
    for (var i = 0; i < allToggles.length; i += 1) {
      syncButtonState(allToggles[i], normalized);
    }
  }

  function applyPaletteVisuals(mode) {
    var cleanMode = isValidMineralMode(mode) ? mode : "nocturnal";
    var normalizedTheme = themeForMineralMode(cleanMode);
    if (document && document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute("data-theme", normalizedTheme);
      document.body.setAttribute("data-palette-mode", cleanMode);
    }
    var metaTheme = safeQueryOne('meta[name="theme-color"]');
    if (metaTheme && typeof metaTheme.setAttribute === "function") {
      metaTheme.setAttribute(
        "content",
        normalizedTheme === "nocturnal" ? NOCTURNAL_THEME_COLOR : VELLUM_THEME_COLOR
      );
    }
    syncThemeControls(normalizedTheme);
    syncPaletteControls(cleanMode);
    return { mode: cleanMode, theme: normalizedTheme };
  }

  function applyThemeVisuals(theme) {
    var normalized = theme === "nocturnal" ? "nocturnal" : "vellum";
    var curMode = (document && document.body && typeof document.body.getAttribute === "function")
      ? document.body.getAttribute("data-palette-mode")
      : null;
    var nextMode = normalized;
    if (isValidMineralMode(curMode) && themeForMineralMode(curMode) === normalized) {
      nextMode = curMode;
    }
    applyPaletteVisuals(nextMode);
    return normalized;
  }

  function dispatchThemeAndPaletteEvents(normalizedTheme, cleanMode) {
    try {
      if (typeof window !== "undefined" && typeof window.CustomEvent === "function" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalizedTheme, mode: cleanMode } }));
        window.dispatchEvent(new window.CustomEvent("nuclide-palette-change", { detail: { mode: cleanMode, theme: normalizedTheme } }));
      }
    } catch (_err) {
      // CustomEvent unavailable in constrained VM
    }
  }

  function applyMineralMode(mode, silentEvent) {
    var cleanMode = isValidMineralMode(mode) ? mode : "nocturnal";
    var applied = applyPaletteVisuals(cleanMode);
    try {
      if (window && window.localStorage) {
        window.localStorage.setItem(MINERAL_MODE_STORAGE_KEY, applied.mode);
        window.localStorage.setItem(THEME_STORAGE_KEY, applied.theme);
      }
    } catch (_err) {
      // Storage unavailable
    }
    if (!silentEvent) {
      dispatchThemeAndPaletteEvents(applied.theme, applied.mode);
    }
    return applied.mode;
  }

  function cycleMineralMode(silentEvent) {
    var current = getActiveMineralMode();
    var idx = MINERAL_MODE_ORDER.indexOf(current);
    var next = MINERAL_MODE_ORDER[(idx + 1) % MINERAL_MODE_ORDER.length];
    return applyMineralMode(next, silentEvent);
  }

  function getActiveMineralMode() {
    var attr = (document && document.body && typeof document.body.getAttribute === "function")
      ? document.body.getAttribute("data-palette-mode")
      : null;
    if (isValidMineralMode(attr)) {
      return attr;
    }
    var themeAttr = (document && document.body && typeof document.body.getAttribute === "function")
      ? document.body.getAttribute("data-theme")
      : null;
    return themeAttr === "vellum" ? "vellum" : "nocturnal";
  }

  function applyTheme(theme, silentEvent) {
    var normalized = theme === "nocturnal" ? "nocturnal" : "vellum";
    applyMineralMode(normalized, silentEvent);
    return normalized;
  }

  function syncAuraControls(normalized) {
    var swatches = safeQueryAll("[data-aura-pick]");
    for (var i = 0; i < swatches.length; i += 1) {
      var btn = swatches[i];
      var match = btn.getAttribute("data-aura-pick") === normalized;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    }
  }

  function applyAuraVisuals(aura) {
    var normalized = isValidAura(aura) ? aura : "ruby";
    if (document && document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute("data-aura", normalized);
    }
    syncAuraControls(normalized);
    return normalized;
  }

  function applyAura(aura) {
    var normalized = applyAuraVisuals(aura);
    try {
      if (window && window.localStorage) {
        window.localStorage.setItem(AURA_STORAGE_KEY, normalized);
      }
    } catch (_err) {
      // Storage unavailable
    }
    return normalized;
  }

  function applyStoredThemeImmediately() {
    var savedTheme = null;
    var savedMode = null;
    var savedAura = null;
    try {
      if (window && window.localStorage) {
        savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        savedMode = window.localStorage.getItem(MINERAL_MODE_STORAGE_KEY);
        savedAura = window.localStorage.getItem(AURA_STORAGE_KEY);
      }
    } catch (_err) {
      savedTheme = null;
      savedMode = null;
    }
    if (isValidMineralMode(savedMode)) {
      if ((savedTheme === "nocturnal" || savedTheme === "vellum") && themeForMineralMode(savedMode) !== savedTheme) {
        applyPaletteVisuals(savedTheme);
      } else {
        applyPaletteVisuals(savedMode);
      }
    } else if (savedTheme === "nocturnal" || savedTheme === "vellum") {
      applyPaletteVisuals(savedTheme);
    } else {
      applyPaletteVisuals("nocturnal");
    }
    applyAuraVisuals(isValidAura(savedAura) ? savedAura : "ruby");
  }

  function bindThemeButton(btn) {
    if (!btn || typeof btn.getAttribute !== "function" || btn.getAttribute("data-theme-bound") === "1") return;
    btn.setAttribute("data-theme-bound", "1");
    btn.addEventListener("click", function () {
      var cur = (document && document.body && typeof document.body.getAttribute === "function")
        ? document.body.getAttribute("data-theme")
        : "nocturnal";
      applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
    });
  }

  function fallbackCopyText(text) {
    if (!document || !document.createElement || !document.body) {
      return false;
    }
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only";
      document.body.appendChild(ta);
      if (typeof ta.select === "function") {
        ta.select();
      }
      var ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
      if (typeof document.body.removeChild === "function") {
        document.body.removeChild(ta);
      }
      return Boolean(ok);
    } catch (_err) {
      return false;
    }
  }

  function confirmCopied(btn) {
    if (!btn) return;
    if (!btn.getAttribute("data-copy-default")) {
      btn.setAttribute("data-copy-default", btn.textContent || "Copy");
    }
    btn.setAttribute("aria-live", "polite");
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    var prevTimer = btn._zoeCopyTimer;
    if (prevTimer) {
      window.clearTimeout(prevTimer);
    }
    btn._zoeCopyTimer = window.setTimeout(function () {
      btn.textContent = btn.getAttribute("data-copy-default") || "Copy";
      btn.classList.remove("is-copied");
      btn._zoeCopyTimer = null;
    }, 1800);
  }

  function handleCopyTargetClick(btn) {
    if (!btn) return;
    var targetId = btn.getAttribute("data-copy-target");
    if (!targetId) return;
    var targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    var rawText = (targetEl.tagName === "INPUT" || targetEl.tagName === "TEXTAREA")
      ? (targetEl.value || "")
      : (targetEl.textContent || "");
    var text = rawText.trim();
    if (!text) return;

    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () { confirmCopied(btn); },
        function () {
          if (fallbackCopyText(text)) {
            confirmCopied(btn);
          }
        }
      );
    } else if (fallbackCopyText(text)) {
      confirmCopied(btn);
    }
  }

  window.ZoeTheme = {
    get: function () {
      return document && document.body && typeof document.body.getAttribute === "function" && document.body.getAttribute("data-theme") === "nocturnal"
        ? "nocturnal"
        : "vellum";
    },
    apply: function (theme, silentEvent) {
      return applyTheme(theme, silentEvent);
    },
    sync: function (theme) {
      return applyThemeVisuals(theme);
    },
    bind: bindThemeButton
  };

  window.NuClideMineral = {
    getMode: getActiveMineralMode,
    applyMode: applyMineralMode,
    cycleMode: cycleMineralMode,
    syncControls: syncPaletteControls,
    openRosette: function () {
      if (typeof rosetteHandlers.open === "function") {
        rosetteHandlers.open();
      }
    },
    closeRosette: function () {
      if (typeof rosetteHandlers.close === "function") {
        rosetteHandlers.close();
      }
    },
    registerRosetteHandlers: function (openFn, closeFn) {
      rosetteHandlers.open = openFn;
      rosetteHandlers.close = closeFn;
    }
  };

  applyStoredThemeImmediately();

  /* ========================================================================
     PROTOTYPE-POLLUTION-SAFE RESEARCH KIT PINBOARD (PURE RESEARCH METADATA)
     ======================================================================== */
  function normalizeKitList(rawList) {
    if (!Array.isArray(rawList)) {
      return [];
    }
    var byCode = Object.create(null);
    var order = [];
    for (var i = 0; i < rawList.length; i++) {
      var entry = rawList[i];
      if (!entry || typeof entry !== "object") continue;
      var code = typeof entry.code === "string" ? entry.code.trim() : "";
      if (!code) continue;
      var qty = Number.isInteger(entry.qty) && entry.qty > 0 ? Math.min(entry.qty, 99) : 1;
      if (!Object.prototype.hasOwnProperty.call(byCode, code)) {
        byCode[code] = {
          code: code,
          title: typeof entry.title === "string" ? entry.title.slice(0, 140) : code,
          qty: qty
        };
        order.push(code);
      } else {
        byCode[code].qty = Math.min(99, byCode[code].qty + qty);
      }
    }
    return order.map(function (k) { return byCode[k]; });
  }

  function readStoredKit() {
    try {
      var raw = window.localStorage.getItem(KIT_STORAGE_KEY);
      if (!raw) return [];
      return normalizeKitList(JSON.parse(raw));
    } catch (_err) {
      return [];
    }
  }

  var NuClideKit = {
    getItems: function () {
      return readStoredKit();
    },
    pinArtifact: function (item) {
      var cur = readStoredKit();
      cur.push(item);
      var next = normalizeKitList(cur);
      try {
        window.localStorage.setItem(KIT_STORAGE_KEY, JSON.stringify(next));
      } catch (_err) {
        // Ignore storage restrictions
      }
      return next;
    },
    clear: function () {
      try {
        window.localStorage.removeItem(KIT_STORAGE_KEY);
      } catch (_err) {
        // Ignore
      }
      return [];
    }
  };

  window.NuClideKit = NuClideKit;

  function initInteractiveChrome() {
    applyStoredThemeImmediately();

    bindThemeButton(safeGetById("themeToggle"));
    var dataToggles = safeQueryAll("[data-theme-toggle]");
    for (var t = 0; t < dataToggles.length; t += 1) {
      bindThemeButton(dataToggles[t]);
    }

    var navBtn = safeGetById("navToggle");
    var mobileNav = safeGetById("mobileNav");
    if (navBtn && mobileNav) {
      navBtn.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var auraSwatches = safeQueryAll("[data-aura-pick]");
    for (var i = 0; i < auraSwatches.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var picked = btn.getAttribute("data-aura-pick");
          if (isValidAura(picked)) {
            applyAura(picked);
          }
        });
      })(auraSwatches[i]);
    }

    if (document && document.getAttribute && document.getAttribute("data-copy-delegated") !== "1") {
      // No-op guard for plain DOM documents
    }
    if (!window.__zoeCopyDelegated && document && typeof document.addEventListener === "function") {
      window.__zoeCopyDelegated = true;
      document.addEventListener("click", function (ev) {
        var target = ev && ev.target;
        var btn = target && typeof target.closest === "function"
          ? target.closest("[data-copy-target]")
          : null;
        if (btn) {
          handleCopyTargetClick(btn);
        }
      });
    }

    if (window && typeof window.addEventListener === "function") {
      window.addEventListener("zoe-theme-change", function (ev) {
        var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
        var mode = ev && ev.detail && ev.detail.mode ? ev.detail.mode : null;
        if (isValidMineralMode(mode)) {
          applyPaletteVisuals(mode);
        } else if (next === "nocturnal" || next === "vellum") {
          applyThemeVisuals(next);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInteractiveChrome);
  } else {
    initInteractiveChrome();
  }
})();
