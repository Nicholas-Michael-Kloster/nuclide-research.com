/* ==========================================================================
   nuclide-research.com - Shared Atelier Chrome Controller
   Single binding authority for theme toggle, mobile drawer, aura swatches,
   and clipboard copy controls across all 7 pages.
   100% Vanilla JS | Zero External Requests | Strict CSP Compatible
   ========================================================================== */
(function () {
  "use strict";

  var THEME_KEY = "zoe_folio_theme";
  var AURA_KEY = "zoe_folio_aura";
  var VELLUM_HEX = "#F6EFE4";
  var VELVET_HEX = "#13040B";

  function normalizeTheme(val) {
    if (val === "velvet" || val === "nocturnal") {
      return "velvet";
    }
    return "vellum";
  }

  function updateThemeMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "velvet" ? VELVET_HEX : VELLUM_HEX);
    }
  }

  function applyTheme(rawTheme, persist) {
    var theme = normalizeTheme(rawTheme);
    if (document.body) {
      document.body.setAttribute("data-theme", theme);
    }
    var label = document.getElementById("themeToggleLabel");
    if (label) {
      label.textContent = theme === "velvet" ? "Vellum" : "Velvet";
    }
    var toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", theme === "velvet" ? "true" : "false");
    }
    updateThemeMeta(theme);
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, theme);
      } catch (_e) {}
    }
  }

  function bindThemeToggle() {
    var savedTheme = null;
    try {
      savedTheme = window.localStorage.getItem(THEME_KEY);
    } catch (_e) {}

    if (savedTheme === "nocturnal") {
      applyTheme("velvet", true);
    } else if (savedTheme === "velvet" || savedTheme === "vellum") {
      applyTheme(savedTheme, false);
    } else if (document.body) {
      applyTheme(document.body.getAttribute("data-theme") || "vellum", false);
    }

    var toggle = document.getElementById("themeToggle");
    if (!toggle || toggle.getAttribute("data-chrome-bound") === "1") {
      return;
    }
    toggle.setAttribute("data-chrome-bound", "1");
    toggle.addEventListener("click", function () {
      var cur = document.body ? document.body.getAttribute("data-theme") : "vellum";
      var next = normalizeTheme(cur) === "velvet" ? "vellum" : "velvet";
      applyTheme(next, true);
    });
  }

  function bindMobileNav() {
    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (!navToggle || !mobileNav || navToggle.getAttribute("data-chrome-bound") === "1") {
      return;
    }

    navToggle.setAttribute("data-chrome-bound", "1");
    mobileNav.setAttribute("data-chrome-bound", "1");

    function closeNav() {
      mobileNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var open = mobileNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (ev) {
      if (!mobileNav.classList.contains("is-open")) {
        return;
      }
      if (!mobileNav.contains(ev.target) && !navToggle.contains(ev.target)) {
        closeNav();
      }
    });
  }

  function bindAuraSwatches() {
    var buttons = document.querySelectorAll("[data-aura-pick]");
    if (!buttons || !buttons.length) {
      return;
    }

    function setAura(aura, persist) {
      if (!aura) {
        return;
      }
      if (document.body) {
        document.body.setAttribute("data-aura", aura);
      }
      buttons.forEach(function (btn) {
        var active = btn.getAttribute("data-aura-pick") === aura;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (persist) {
        try {
          window.localStorage.setItem(AURA_KEY, aura);
        } catch (_e) {}
      }
    }

    var savedAura = null;
    try {
      savedAura = window.localStorage.getItem(AURA_KEY);
    } catch (_e) {}

    if (savedAura) {
      var hasMatch = false;
      buttons.forEach(function (btn) {
        if (btn.getAttribute("data-aura-pick") === savedAura) {
          hasMatch = true;
        }
      });
      if (hasMatch) {
        setAura(savedAura, false);
      }
    }

    buttons.forEach(function (btn) {
      if (btn.getAttribute("data-chrome-bound") === "1") {
        return;
      }
      btn.setAttribute("data-chrome-bound", "1");
      btn.addEventListener("click", function () {
        setAura(btn.getAttribute("data-aura-pick"), true);
      });
    });
  }

  function fallbackCopyText(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_e) {
      return false;
    }
  }

  function bindCopyButtons() {
    var buttons = document.querySelectorAll(".copy-btn[data-copy-target]");
    if (!buttons || !buttons.length) {
      return;
    }

    buttons.forEach(function (btn) {
      if (btn.getAttribute("data-chrome-bound") === "1") {
        return;
      }
      btn.setAttribute("data-chrome-bound", "1");
      var idleText = btn.textContent || "Copy";

      function showCopied() {
        btn.textContent = "Copied";
        window.setTimeout(function () {
          btn.textContent = idleText;
        }, 1400);
      }

      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy-target");
        var target = targetId ? document.getElementById(targetId) : null;
        if (!target) {
          return;
        }
        var txt = target.textContent || "";
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(txt).then(showCopied).catch(function () {
            if (fallbackCopyText(txt)) {
              showCopied();
            }
          });
        } else if (fallbackCopyText(txt)) {
          showCopied();
        }
      });
    });
  }

  function initChrome() {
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
