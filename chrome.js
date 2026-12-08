/* ==========================================================================
   nuclide-research.com - Shared Chrome Controller
   Handles Machined Obsidian / Daylight Archival Bone 1-click theme switch,
   mobile drawer, accent swatches, [data-copy-target] clipboard, and NuClideKit.
   100% Vanilla JS | Strict CSP 'self' | Pure DOM | Node VM Sandbox Safe
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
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

  function isValidAura(aura) {
    return typeof aura === "string" && Object.prototype.hasOwnProperty.call(VALID_AURAS, aura);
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
    } else if (typeof btn.hasAttribute === "function" && (btn.hasAttribute("data-theme-toggle") || btn.id === "themeToggle" || btn.id === "nsThemeBtn")) {
      btn.textContent = isNocturnal ? "Light" : "Dark";
    }
  }

  function syncThemeControls(normalized) {
    var toggle = safeGetById("themeToggle");
    if (toggle) {
      syncButtonState(toggle, normalized);
    }
    var barToggle = safeGetById("nsThemeBtn");
    if (barToggle) {
      syncButtonState(barToggle, normalized);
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

  function applyThemeVisuals(theme) {
    var normalized = theme === "vellum" ? "vellum" : "nocturnal";
    if (document && document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute("data-theme", normalized);
    }
    var metaTheme = safeQueryOne('meta[name="theme-color"]');
    if (metaTheme && typeof metaTheme.setAttribute === "function") {
      metaTheme.setAttribute(
        "content",
        normalized === "nocturnal" ? NOCTURNAL_THEME_COLOR : VELLUM_THEME_COLOR
      );
    }
    syncThemeControls(normalized);
    return normalized;
  }

  function dispatchThemeEvent(normalizedTheme) {
    try {
      if (typeof window !== "undefined" && typeof window.CustomEvent === "function" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalizedTheme } }));
      }
    } catch (_err) {
      // CustomEvent unavailable in constrained VM
    }
  }

  function applyTheme(theme, silentEvent) {
    var normalized = applyThemeVisuals(theme === "vellum" ? "vellum" : "nocturnal");
    try {
      if (window && window.localStorage) {
        window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
      }
    } catch (_err) {
      // Storage unavailable
    }
    if (!silentEvent) {
      dispatchThemeEvent(normalized);
    }
    return normalized;
  }

  function getCurrentBodyAura() {
    if (document && document.body && typeof document.body.getAttribute === "function") {
      var current = document.body.getAttribute("data-aura");
      if (isValidAura(current)) {
        return current;
      }
    }
    return "aqua";
  }

  function syncAuraControls(normalized) {
    var swatches = safeQueryAll("[data-aura-pick]");
    for (var i = 0; i < swatches.length; i += 1) {
      var btn = swatches[i];
      if (!btn || typeof btn.getAttribute !== "function") continue;
      var match = btn.getAttribute("data-aura-pick") === normalized;
      if (btn.classList && typeof btn.classList.toggle === "function") {
        btn.classList.toggle("is-active", match);
      }
      if (typeof btn.setAttribute === "function") {
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      }
    }
    var selAura = safeGetById("selAura");
    if (selAura && selAura.value !== normalized) {
      selAura.value = normalized;
    }
  }

  function dispatchAuraEvent(normalizedAura) {
    try {
      if (typeof window !== "undefined" && typeof window.CustomEvent === "function" && typeof window.dispatchEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-aura-change", { detail: { aura: normalizedAura } }));
      }
    } catch (_err) {
      // CustomEvent unavailable in constrained VM
    }
  }

  function applyAuraVisuals(aura) {
    var normalized = isValidAura(aura) ? aura : getCurrentBodyAura();
    if (document && document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute("data-aura", normalized);
    }
    syncAuraControls(normalized);
    return normalized;
  }

  function applyAura(aura, silentEvent) {
    var normalized = applyAuraVisuals(aura);
    try {
      if (window && window.localStorage) {
        window.localStorage.setItem(AURA_STORAGE_KEY, normalized);
      }
    } catch (_err) {
      // Storage unavailable
    }
    if (!silentEvent) {
      dispatchAuraEvent(normalized);
    }
    return normalized;
  }

  function applyStoredThemeImmediately() {
    var savedTheme = null;
    var savedAura = null;
    try {
      if (window && window.localStorage) {
        savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        savedAura = window.localStorage.getItem(AURA_STORAGE_KEY);
      }
    } catch (_err) {
      savedTheme = null;
      savedAura = null;
    }
    applyThemeVisuals(savedTheme === "vellum" ? "vellum" : "nocturnal");
    applyAuraVisuals(isValidAura(savedAura) ? savedAura : getCurrentBodyAura());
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

  function scheduleTimer(fn, ms) {
    if (typeof window !== "undefined" && window && typeof window.setTimeout === "function") {
      return window.setTimeout(fn, ms);
    }
    if (typeof setTimeout === "function") {
      return setTimeout(fn, ms);
    }
    return null;
  }

  function cancelTimer(timerId) {
    if (!timerId) return;
    if (typeof window !== "undefined" && window && typeof window.clearTimeout === "function") {
      window.clearTimeout(timerId);
    } else if (typeof clearTimeout === "function") {
      clearTimeout(timerId);
    }
  }

  var copyLiveRegionEl = null;
  var copyAnnounceFlip = false;

  function ensureCopyLiveRegion() {
    if (copyLiveRegionEl) {
      return copyLiveRegionEl;
    }
    var existing = safeGetById("zoeCopyLiveRegion");
    if (existing) {
      copyLiveRegionEl = existing;
      return existing;
    }
    if (!document || typeof document.createElement !== "function" || !document.body || typeof document.body.appendChild !== "function") {
      return null;
    }
    var region = document.createElement("div");
    region.id = "zoeCopyLiveRegion";
    region.className = "sr-only";
    if (typeof region.setAttribute === "function") {
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
    }
    document.body.appendChild(region);
    copyLiveRegionEl = region;
    return region;
  }

  function primeCopyTargetButton(btn) {
    if (!btn || typeof btn.getAttribute !== "function" || typeof btn.setAttribute !== "function") {
      return "Copy";
    }
    var savedDefault = btn.getAttribute("data-copy-default");
    if (!savedDefault) {
      var currentLabel = String(btn.textContent || "").trim();
      var cleanDefault = (currentLabel && !/^(?:\u2713\s*)?copied$/i.test(currentLabel))
        ? currentLabel
        : "Copy";
      btn.setAttribute("data-copy-default", cleanDefault);
      savedDefault = cleanDefault;
    }
    if (!btn.getAttribute("data-copy-has-aria")) {
      var origAria = btn.getAttribute("aria-label");
      if (origAria) {
        btn.setAttribute("data-copy-has-aria", "1");
        btn.setAttribute("data-copy-aria-default", origAria);
      } else {
        btn.setAttribute("data-copy-has-aria", "0");
      }
    }
    return savedDefault || "Copy";
  }

  function buildCopiedAnnouncement(defaultLabel) {
    var base = String(defaultLabel || "Copy").trim();
    var subject = base.replace(/^copy\b[\s:-]*/i, "").trim();
    return subject ? ("Copied " + subject + " to clipboard") : "Copied to clipboard";
  }

  function announceCopiedStatus(message) {
    var region = ensureCopyLiveRegion();
    if (!region) return;
    copyAnnounceFlip = !copyAnnounceFlip;
    region.textContent = message + (copyAnnounceFlip ? "." : ".\u00A0");
  }

  function fallbackCopyText(text) {
    if (!document || typeof document.createElement !== "function" || !document.body || typeof document.body.appendChild !== "function") {
      return false;
    }
    var prevActive = document.activeElement || null;
    var ta = null;
    try {
      ta = document.createElement("textarea");
      ta.value = text;
      if (typeof ta.setAttribute === "function") {
        ta.setAttribute("readonly", "");
        ta.setAttribute("aria-hidden", "true");
        ta.setAttribute("tabindex", "-1");
      }
      ta.className = "sr-only zs-copy-buffer";
      document.body.appendChild(ta);
      if (typeof ta.focus === "function") {
        try {
          ta.focus({ preventScroll: true });
        } catch (_focusErr) {
          ta.focus();
        }
      }
      if (typeof ta.select === "function") {
        ta.select();
      }
      if (typeof ta.setSelectionRange === "function") {
        ta.setSelectionRange(0, text.length);
      }
      var ok = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
      if (typeof document.body.removeChild === "function") {
        document.body.removeChild(ta);
      }
      if (prevActive && typeof prevActive.focus === "function") {
        try {
          prevActive.focus({ preventScroll: true });
        } catch (_restoreErr) {
          prevActive.focus();
        }
      }
      return Boolean(ok);
    } catch (_err) {
      if (ta && document.body && typeof document.body.removeChild === "function") {
        try {
          document.body.removeChild(ta);
        } catch (_rmErr) {
          // Ignore cleanup failure
        }
      }
      return false;
    }
  }

  function restoreCopyButton(btn) {
    if (!btn) return;
    var defaultLabel = (typeof btn.getAttribute === "function" && btn.getAttribute("data-copy-default")) || "Copy";
    btn.textContent = defaultLabel;
    if (btn.classList && typeof btn.classList.remove === "function") {
      btn.classList.remove("is-copied");
    }
    if (typeof btn.removeAttribute === "function") {
      btn.removeAttribute("data-copy-state");
    } else if (typeof btn.setAttribute === "function") {
      btn.setAttribute("data-copy-state", "");
    }
    if (typeof btn.getAttribute === "function" && typeof btn.setAttribute === "function") {
      if (btn.getAttribute("data-copy-has-aria") === "1") {
        btn.setAttribute("aria-label", btn.getAttribute("data-copy-aria-default") || defaultLabel);
      } else if (typeof btn.removeAttribute === "function") {
        btn.removeAttribute("aria-label");
      }
    }
    btn._zoeCopyTimer = null;
  }

  function confirmCopied(btn) {
    if (!btn) return;
    var defaultLabel = primeCopyTargetButton(btn);
    var announcement = buildCopiedAnnouncement(defaultLabel);

    cancelTimer(btn._zoeCopyTimer);
    if (btn._copyTimer) {
      cancelTimer(btn._copyTimer);
      btn._copyTimer = null;
    }

    btn.textContent = "Copied";
    if (btn.classList && typeof btn.classList.add === "function") {
      btn.classList.add("is-copied");
    }
    if (typeof btn.setAttribute === "function") {
      btn.setAttribute("data-copy-state", "copied");
      btn.setAttribute("aria-label", announcement);
    }
    announceCopiedStatus(announcement);

    btn._zoeCopyTimer = scheduleTimer(function () {
      restoreCopyButton(btn);
    }, 1800);
  }

  function handleCopyTargetClick(btn) {
    if (!btn || typeof btn.getAttribute !== "function") return;
    var targetId = btn.getAttribute("data-copy-target");
    if (!targetId) return;
    var targetEl = safeGetById(targetId);
    if (!targetEl) return;
    var rawText = (targetEl.tagName === "INPUT" || targetEl.tagName === "TEXTAREA")
      ? (targetEl.value || "")
      : (targetEl.textContent || "");
    var text = rawText.trim();
    if (!text) return;

    var canUseAsyncClipboard = Boolean(
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function" &&
      (typeof window === "undefined" || typeof window.isSecureContext !== "boolean" || window.isSecureContext)
    );

    if (canUseAsyncClipboard) {
      try {
        navigator.clipboard.writeText(text).then(
          function () { confirmCopied(btn); },
          function () {
            if (fallbackCopyText(text)) {
              confirmCopied(btn);
            }
          }
        );
        return;
      } catch (_clipErr) {
        // Fall through to synchronous execCommand buffer
      }
    }
    if (fallbackCopyText(text)) {
      confirmCopied(btn);
    }
  }

  window.ZoeClipboard = {
    confirmCopied: confirmCopied,
    copyFromTarget: handleCopyTargetClick
  };

  window.ZoeTheme = {
    get: function () {
      return document && document.body && typeof document.body.getAttribute === "function" && document.body.getAttribute("data-theme") === "vellum"
        ? "vellum"
        : "nocturnal";
    },
    apply: function (theme, silentEvent) {
      return applyTheme(theme, silentEvent);
    },
    sync: function (theme) {
      return applyThemeVisuals(theme);
    },
    getAura: function () {
      return getCurrentBodyAura();
    },
    applyAura: function (aura, silentEvent) {
      return applyAura(aura, silentEvent);
    },
    syncAura: function (aura) {
      return applyAuraVisuals(aura);
    },
    bind: bindThemeButton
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
    bindThemeButton(safeGetById("nsThemeBtn"));
    var dataToggles = safeQueryAll("[data-theme-toggle]");
    for (var t = 0; t < dataToggles.length; t += 1) {
      bindThemeButton(dataToggles[t]);
    }

    var navBtn = safeGetById("navToggle");
    var mobileNav = safeGetById("mobileNav");
    if (navBtn && mobileNav && typeof navBtn.getAttribute === "function" && navBtn.getAttribute("data-nav-bound") !== "1") {
      navBtn.setAttribute("data-nav-bound", "1");
      navBtn.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    ensureCopyLiveRegion();
    var copyTargets = safeQueryAll("[data-copy-target]");
    for (var c = 0; c < copyTargets.length; c += 1) {
      primeCopyTargetButton(copyTargets[c]);
    }

    var auraSwatches = safeQueryAll("[data-aura-pick]");
    for (var i = 0; i < auraSwatches.length; i += 1) {
      (function (btn) {
        if (!btn || typeof btn.getAttribute !== "function" || btn.getAttribute("data-aura-bound") === "1") return;
        btn.setAttribute("data-aura-bound", "1");
        btn.addEventListener("click", function () {
          var picked = btn.getAttribute("data-aura-pick");
          if (isValidAura(picked)) {
            applyAura(picked);
          }
        });
      })(auraSwatches[i]);
    }

    var selAura = safeGetById("selAura");
    if (selAura && typeof selAura.getAttribute === "function" && selAura.getAttribute("data-aura-bound") !== "1") {
      selAura.setAttribute("data-aura-bound", "1");
      selAura.addEventListener("change", function () {
        if (isValidAura(selAura.value)) {
          applyAura(selAura.value);
        }
      });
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

    if (!window.__zoeChromeEventsBound && window && typeof window.addEventListener === "function") {
      window.__zoeChromeEventsBound = true;
      window.addEventListener("zoe-theme-change", function (ev) {
        var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
        if (next === "nocturnal" || next === "vellum") {
          applyThemeVisuals(next);
        }
      });
      window.addEventListener("zoe-aura-change", function (ev) {
        var nextAura = ev && ev.detail && ev.detail.aura ? ev.detail.aura : null;
        if (isValidAura(nextAura)) {
          applyAuraVisuals(nextAura);
        }
      });
      window.addEventListener("storage", function (ev) {
        if (!ev) return;
        if (ev.key === THEME_STORAGE_KEY && (ev.newValue === "nocturnal" || ev.newValue === "vellum")) {
          applyThemeVisuals(ev.newValue);
        } else if (ev.key === AURA_STORAGE_KEY && isValidAura(ev.newValue)) {
          applyAuraVisuals(ev.newValue);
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
