/* ==========================================================================
   nuclide-research.com - Shared Folio Chrome Controller
   Handles Vellum/Velvet theme toggle, mobile navigation drawer, Zoe aura
   swatches, and clipboard copy controls across all 7 pages.
   100% Vanilla JS | Strict CSP 'self' | Zero external calls
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var VELLUM_THEME_COLOR = "#F5EDE0";
  var NOCTURNAL_THEME_COLOR = "#11070E";
  var VALID_AURAS = { ruby: true, rose: true, orchid: true, gold: true, mint: true, aqua: true };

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
      // Storage unavailable (private browsing / restricted file:// context)
    }
  }

  function applyAuraVisuals(aura) {
    var normalized = VALID_AURAS[aura] ? aura : "ruby";
    if (document.body) {
      document.body.setAttribute("data-aura", normalized);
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
      // Storage unavailable
    }

    var fallbackTheme = (document.body && document.body.getAttribute("data-theme")) || "vellum";
    applyThemeVisuals(savedTheme === "nocturnal" || savedTheme === "vellum" ? savedTheme : fallbackTheme);

    if (savedAura && VALID_AURAS[savedAura]) {
      applyAuraVisuals(savedAura);
    }
  }

  // Execute synchronously at parse time right after <body> opens to guarantee zero FOUC
  applyStoredThemeImmediately();

  function bindThemeToggle() {
    var toggle = document.getElementById("themeToggle");
    var initial = (document.body && document.body.getAttribute("data-theme")) || "vellum";

    try {
      var saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "nocturnal" || saved === "vellum") {
        initial = saved;
      }
    } catch (_err) {
      // Ignore storage read errors
    }

    applyThemeVisuals(initial);

    if (!toggle || toggle.getAttribute("data-chrome-bound") === "1") {
      return;
    }
    toggle.setAttribute("data-chrome-bound", "1");

    toggle.addEventListener("click", function () {
      var current = (document.body && document.body.getAttribute("data-theme")) || "vellum";
      applyTheme(current === "nocturnal" ? "vellum" : "nocturnal");
    });
  }

  function bindMobileNav() {
    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (!navToggle || !mobileNav) {
      return;
    }
    if (navToggle.getAttribute("data-chrome-bound") === "1") {
      return;
    }
    navToggle.setAttribute("data-chrome-bound", "1");
    mobileNav.setAttribute("data-chrome-bound", "1");

    function setOpen(open) {
      mobileNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    navToggle.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var nextOpen = !mobileNav.classList.contains("is-open");
      setOpen(nextOpen);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("click", function (ev) {
      if (!mobileNav.classList.contains("is-open")) {
        return;
      }
      if (!mobileNav.contains(ev.target) && !navToggle.contains(ev.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && mobileNav.classList.contains("is-open")) {
        var returnFocus = mobileNav.contains(document.activeElement);
        setOpen(false);
        if (returnFocus) {
          navToggle.focus();
        }
      }
    });
  }

  function bindAuraSwatches() {
    var buttons = document.querySelectorAll("[data-aura-pick]");
    if (!buttons.length) {
      return;
    }
    var currentAura = (document.body && document.body.getAttribute("data-aura")) || "ruby";

    function syncSwatches(aura) {
      buttons.forEach(function (btn) {
        var active = btn.getAttribute("data-aura-pick") === aura;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    syncSwatches(applyAuraVisuals(currentAura));

    buttons.forEach(function (btn) {
      if (btn.getAttribute("data-chrome-bound") === "1") {
        return;
      }
      btn.setAttribute("data-chrome-bound", "1");
      btn.addEventListener("click", function () {
        var aura = applyAuraVisuals(btn.getAttribute("data-aura-pick") || "ruby");
        try {
          window.localStorage.setItem(AURA_STORAGE_KEY, aura);
        } catch (_err) {
          // Ignore storage write errors
        }
        syncSwatches(aura);
      });
    });
  }

  function fallbackCopyText(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.className = "sr-only";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function bindCopyButtons() {
    var buttons = document.querySelectorAll(".copy-btn[data-copy-target]");
    buttons.forEach(function (btn) {
      if (btn.getAttribute("data-chrome-bound") === "1") {
        return;
      }
      btn.setAttribute("data-chrome-bound", "1");
      var originalLabel = btn.textContent || "Copy";

      function showCopiedFeedback() {
        btn.textContent = "Copied!";
        window.setTimeout(function () {
          btn.textContent = originalLabel;
        }, 1400);
      }

      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy-target");
        var target = targetId ? document.getElementById(targetId) : null;
        if (!target) {
          return;
        }
        var txt = typeof target.value === "string" ? target.value : (target.textContent || "");
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(txt).then(showCopiedFeedback).catch(function () {
            if (fallbackCopyText(txt)) {
              showCopiedFeedback();
            }
          });
        } else if (fallbackCopyText(txt)) {
          showCopiedFeedback();
        }
      });
    });
  }

  function initChrome() {
    if (document.documentElement) {
      document.documentElement.setAttribute("data-chrome-bound", "1");
    }
    bindThemeToggle();
    bindMobileNav();
    bindAuraSwatches();
    bindCopyButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChrome);
  } else {
    initChrome();
  }
}());
