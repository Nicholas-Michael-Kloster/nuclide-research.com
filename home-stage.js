/* ==========================================================================
   nuclide-research.com/home-stage.js
   Lightweight Client-Side OS Detection for 1-Click Homepage Downloads
   100% Vanilla JS | Strict CSP 'self' | Zero External Calls | Pure DOM
   ========================================================================== */
(function () {
  "use strict";

  function detectVisitorOs() {
    if (typeof navigator === "undefined" || !navigator) {
      return null;
    }
    var ua = String(navigator.userAgent || "").toLowerCase();
    var plat = String(navigator.platform || "").toLowerCase();
    if (ua.indexOf("android") !== -1) {
      return { key: "android", label: "Android" };
    }
    if (ua.indexOf("win") !== -1 || plat.indexOf("win") !== -1) {
      return { key: "windows", label: "Windows" };
    }
    if (ua.indexOf("mac") !== -1 || plat.indexOf("mac") !== -1) {
      return { key: "macos", label: "macOS" };
    }
    if (ua.indexOf("linux") !== -1 || plat.indexOf("linux") !== -1) {
      return { key: "linux", label: "Linux" };
    }
    return null;
  }

  function highlightDetectedOsDownloads() {
    if (typeof document === "undefined" || !document) {
      return;
    }
    var detected = detectVisitorOs();
    if (!detected) {
      return;
    }

    var note = typeof document.getElementById === "function"
      ? document.getElementById("homeDetectedOsNote")
      : null;
    if (note) {
      note.textContent = "Detected " + detected.label + " \u00B7 Matching packages highlighted below (all platforms available).";
    }

    if (typeof document.querySelectorAll !== "function") {
      return;
    }
    var cards = document.querySelectorAll(".home-product-card");
    for (var i = 0; i < cards.length; i += 1) {
      var card = cards[i];
      if (!card || typeof card.querySelectorAll !== "function") continue;
      var btns = card.querySelectorAll("[data-os-btn]");
      if (!btns || btns.length === 0) continue;
      var matched = null;
      for (var j = 0; j < btns.length; j += 1) {
        if (btns[j].getAttribute("data-os-btn") === detected.key) {
          matched = btns[j];
          break;
        }
      }
      if (!matched) continue;
      for (var k = 0; k < btns.length; k += 1) {
        var b = btns[k];
        if (b === matched) {
          b.classList.remove("zs-btn-ghost");
          b.classList.add("zs-btn-primary");
          b.classList.add("is-detected-os");
        } else {
          b.classList.remove("zs-btn-primary");
          b.classList.remove("is-detected-os");
          b.classList.add("zs-btn-ghost");
        }
      }
    }
  }

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading" && typeof document.addEventListener === "function") {
      document.addEventListener("DOMContentLoaded", highlightDetectedOsDownloads);
    } else {
      highlightDetectedOsDownloads();
    }
  }
})();
