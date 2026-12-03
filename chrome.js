/* ==========================================================================
   nuclide-research.com - Shared Folio Chrome Controller
   Handles Vellum/Velvet theme toggle, mobile navigation drawer, Zoe aura
   swatches, [data-copy-target] clipboard controls, and NuClideKit pinboard.
   100% Vanilla JS | Strict CSP 'self' | Pure Open Research Runtime | Pure DOM
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var KIT_STORAGE_KEY = "nuclide_research_kit_v5";
  var VELLUM_THEME_COLOR = "#FDF6E4";
  var NOCTURNAL_THEME_COLOR = "#13050C";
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

  function syncButtonState(btn, normalized) {
    if (!btn) return;
    var isNocturnal = normalized === "nocturnal";
    btn.setAttribute("aria-pressed", isNocturnal ? "true" : "false");
    btn.setAttribute(
      "aria-label",
      isNocturnal ? "Switch to Daylight Vellum theme" : "Switch to Nocturnal Ruby theme"
    );
    var labelEl = btn.querySelector("#themeToggleLabel, [data-theme-toggle-label]");
    if (labelEl) {
      labelEl.textContent = isNocturnal ? "Daylight" : "Ruby Night";
    } else if (btn.hasAttribute("data-theme-toggle")) {
      btn.textContent = isNocturnal ? "Daylight" : "Ruby Night";
    }
  }

  function syncThemeControls(normalized) {
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      syncButtonState(toggle, normalized);
    }
    var label = document.getElementById("themeToggleLabel");
    if (label) {
      label.textContent = normalized === "nocturnal" ? "Daylight" : "Ruby Night";
    }
    var allToggles = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < allToggles.length; i += 1) {
      syncButtonState(allToggles[i], normalized);
    }
  }

  function applyThemeVisuals(theme) {
    var normalized = theme === "nocturnal" ? "nocturnal" : "vellum";
    if (document.body) {
      document.body.setAttribute("data-theme", normalized);
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        normalized === "nocturnal" ? NOCTURNAL_THEME_COLOR : VELLUM_THEME_COLOR
      );
    }
    syncThemeControls(normalized);
    return normalized;
  }

  function dispatchThemeChange(normalized) {
    try {
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("zoe-theme-change", { detail: { theme: normalized } }));
      }
    } catch (_err) {
      // CustomEvent unavailable in constrained VM
    }
  }

  function applyTheme(theme, silentEvent) {
    var normalized = applyThemeVisuals(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_err) {
      // Storage unavailable
    }
    if (!silentEvent) {
      dispatchThemeChange(normalized);
    }
    return normalized;
  }

  function syncAuraControls(normalized) {
    var swatches = document.querySelectorAll("[data-aura-pick]");
    for (var i = 0; i < swatches.length; i += 1) {
      var btn = swatches[i];
      var match = btn.getAttribute("data-aura-pick") === normalized;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    }
  }

  function applyAuraVisuals(aura) {
    var normalized = isValidAura(aura) ? aura : "ruby";
    if (document.body) {
      document.body.setAttribute("data-aura", normalized);
    }
    syncAuraControls(normalized);
    return normalized;
  }

  function applyAura(aura) {
    var normalized = applyAuraVisuals(aura);
    try {
      window.localStorage.setItem(AURA_STORAGE_KEY, normalized);
    } catch (_err) {
      // Storage unavailable
    }
    return normalized;
  }

  function applyStoredThemeImmediately() {
    var savedTheme = null;
    var savedAura = null;
    try {
      savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      savedAura = window.localStorage.getItem(AURA_STORAGE_KEY);
    } catch (_err) {
      savedTheme = null;
    }
    if (savedTheme === "nocturnal" || savedTheme === "vellum") {
      applyThemeVisuals(savedTheme);
    } else if (document.body && document.body.getAttribute("data-theme") === "vellum") {
      applyThemeVisuals("vellum");
    } else {
      applyThemeVisuals("nocturnal");
    }
    applyAuraVisuals(isValidAura(savedAura) ? savedAura : "ruby");
  }

  function bindThemeButton(btn) {
    if (!btn || btn.getAttribute("data-theme-bound") === "1") return;
    btn.setAttribute("data-theme-bound", "1");
    btn.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "nocturnal";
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
      return document.body && document.body.getAttribute("data-theme") === "nocturnal"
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

    bindThemeButton(document.getElementById("themeToggle"));
    var dataToggles = document.querySelectorAll("[data-theme-toggle]");
    for (var t = 0; t < dataToggles.length; t += 1) {
      bindThemeButton(dataToggles[t]);
    }

    var navBtn = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (navBtn && mobileNav) {
      navBtn.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        navBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var auraSwatches = document.querySelectorAll("[data-aura-pick]");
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

    if (document.getAttribute && document.getAttribute("data-copy-delegated") !== "1") {
      // No-op guard for plain DOM documents
    }
    if (!window.__zoeCopyDelegated) {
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

    window.addEventListener("zoe-theme-change", function (ev) {
      var next = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (next === "nocturnal" || next === "vellum") {
        applyThemeVisuals(next);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInteractiveChrome);
  } else {
    initInteractiveChrome();
  }
})();
