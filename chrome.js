/* ==========================================================================
   nuclide-research.com - Shared Carbon Folio Chrome Controller
   Handles Vellum/Velvet theme toggle, mobile navigation drawer, Zoe aura
   swatches, clipboard copy controls, and prototype-safe NuClideKit pinboard.
   100% Vanilla JS | Strict CSP 'self' | Pure Open Research Runtime | Pure DOM
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var KIT_STORAGE_KEY = "nuclide_research_kit_v5";
  var VELLUM_THEME_COLOR = "#FDF6E4";
  var NOCTURNAL_THEME_COLOR = "#0E1014";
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

  function syncThemeControls(normalized) {
    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", normalized === "nocturnal" ? "true" : "false");
    }
    var label = document.getElementById("themeToggleLabel");
    if (label) {
      label.textContent = normalized === "nocturnal" ? "Vellum" : "Velvet";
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

  function applyTheme(theme) {
    var normalized = applyThemeVisuals(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_err) {
      // Storage unavailable
    }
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
    }
    applyAuraVisuals(isValidAura(savedAura) ? savedAura : "ruby");
  }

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

    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var cur = document.body ? document.body.getAttribute("data-theme") : "vellum";
        applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
      });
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInteractiveChrome);
  } else {
    initInteractiveChrome();
  }
})();
