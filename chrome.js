/* ==========================================================================
   nuclide-research.com - Shared Folio Chrome Controller
   Handles Vellum/Velvet theme toggle, mobile navigation drawer, Zoe aura
   swatches, clipboard copy controls, and persistent site-wide Cart Drawer.
   100% Vanilla JS | Strict CSP 'self' | Zero external calls | Pure DOM APIs
   ========================================================================== */
(function () {
  "use strict";

  var THEME_STORAGE_KEY = "zoe_folio_theme";
  var AURA_STORAGE_KEY = "zoe_folio_aura";
  var CART_STORAGE_KEY = "nuclide_shop_cart_v1";
  var VELLUM_THEME_COLOR = "#F5EDE0";
  var NOCTURNAL_THEME_COLOR = "#11070E";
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

  function computeRootPrefix() {
    var scriptEl = document.currentScript || document.querySelector('script[src$="chrome.js"]');
    var attr = scriptEl ? (scriptEl.getAttribute("src") || "") : "";
    if (!attr) {
      return "./";
    }
    if (attr.indexOf("../") === 0) {
      return attr.replace(/[^/]+$/, "");
    }
    if (attr.charAt(0) === "/") {
      return "/";
    }
    return "./";
  }

  var ROOT_PREFIX = computeRootPrefix();

  function isOnShopPage() {
    var p = (window.location && window.location.pathname) ? window.location.pathname : "";
    return /(?:^|\/)shop(?:\/(?:index\.html)?)?$/i.test(p);
  }

  function resolveRootUrl(relPath) {
    if (!relPath) {
      return ROOT_PREFIX + "assets/zoe-official-avatar-512.png";
    }
    if (
      relPath.indexOf("http://") === 0 ||
      relPath.indexOf("https://") === 0 ||
      relPath.indexOf("data:") === 0 ||
      relPath.indexOf("blob:") === 0 ||
      relPath.indexOf("../") === 0 ||
      relPath.charAt(0) === "/"
    ) {
      return relPath;
    }
    if (relPath.indexOf("./") === 0) {
      return ROOT_PREFIX + relPath.slice(2);
    }
    return ROOT_PREFIX + relPath;
  }

  /* ========================================================================
     THEME, AURA, MOBILE NAV & COPY CONTROLS
     ======================================================================== */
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
    var normalized = isValidAura(aura) ? aura : "ruby";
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

    if (savedAura && isValidAura(savedAura)) {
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

  /* ========================================================================
     PERSISTENT SHOPPING CART & SLIDE-OUT DRAWER (window.NuClideCart)
     ======================================================================== */
  var memoryCart = [];
  var lastFocusedBeforeCart = null;

  function formatUsd(cents) {
    var safeCents = Math.max(0, Math.round(Number(cents) || 0));
    var dollars = safeCents / 100;
    return "$" + dollars.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function clampQty(qty) {
    var n = Math.floor(Number(qty));
    if (!isFinite(n) || n <= 0) {
      return 0;
    }
    return n > 99 ? 99 : n;
  }

  function sanitizeCartItem(raw) {
    if (!raw || typeof raw !== "object") {
      return null;
    }
    var sku = typeof raw.sku === "string" ? raw.sku.trim() : "";
    if (!sku) {
      return null;
    }
    var rawCents = Number(raw.unit_price_cents);
    if (!isFinite(rawCents) || rawCents < 0) {
      return null;
    }
    var unitPriceCents = Math.round(rawCents);
    var qty = clampQty(raw.qty);
    if (qty <= 0) {
      return null;
    }
    return {
      sku: sku,
      name: (typeof raw.name === "string" && raw.name.trim()) ? raw.name.trim() : sku,
      category: typeof raw.category === "string" ? raw.category.trim() : "",
      unit_price_cents: unitPriceCents,
      cadence: typeof raw.cadence === "string" ? raw.cadence.trim() : "",
      qty: qty,
      thumb: typeof raw.thumb === "string" ? raw.thumb.trim() : ""
    };
  }

  function cloneItems(items) {
    return items.map(function (it) {
      return {
        sku: it.sku,
        name: it.name,
        category: it.category,
        unit_price_cents: it.unit_price_cents,
        cadence: it.cadence,
        qty: it.qty,
        thumb: it.thumb
      };
    });
  }

  function normalizeCartList(rawList) {
    if (!Array.isArray(rawList)) {
      return [];
    }
    var bySku = Object.create(null);
    var out = [];
    rawList.forEach(function (entry) {
      var clean = sanitizeCartItem(entry);
      if (!clean) {
        return;
      }
      if (Object.prototype.hasOwnProperty.call(bySku, clean.sku)) {
        bySku[clean.sku].qty = clampQty(bySku[clean.sku].qty + clean.qty) || 1;
      } else {
        bySku[clean.sku] = clean;
        out.push(clean);
      }
    });
    return out;
  }

  function readCart() {
    try {
      var raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw === null) {
        return cloneItems(memoryCart);
      }
      var parsed = JSON.parse(raw);
      var clean = normalizeCartList(parsed);
      memoryCart = cloneItems(clean);
      return clean;
    } catch (_err) {
      return cloneItems(memoryCart);
    }
  }

  function writeCart(items) {
    var clean = normalizeCartList(items);
    memoryCart = cloneItems(clean);
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(clean));
    } catch (_err) {
      // Ignore storage write errors (in-memory fallback already updated)
    }
    return clean;
  }

  function summarizeItems(items) {
    var itemCount = 0;
    var subtotalCents = 0;
    items.forEach(function (it) {
      itemCount += it.qty;
      subtotalCents += it.unit_price_cents * it.qty;
    });
    return {
      items: cloneItems(items),
      itemCount: itemCount,
      subtotalCents: subtotalCents,
      subtotalFormatted: formatUsd(subtotalCents)
    };
  }

  function dispatchCartChange(summary) {
    try {
      var ev = new CustomEvent("nuclide:cart-change", { detail: summary });
      window.dispatchEvent(ev);
    } catch (_err) {
      // Ignore CustomEvent issues in legacy environments
    }
  }

  function makeEl(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else if (k === "hidden") {
          if (attrs[k]) {
            node.setAttribute("hidden", "");
          }
        } else {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function ensureCartDrawerDOM() {
    if (!document.body) {
      return null;
    }
    var backdrop = document.getElementById("cartDrawerBackdrop");
    var drawer = document.getElementById("cartDrawer");

    if (!backdrop) {
      backdrop = makeEl("div", {
        id: "cartDrawerBackdrop",
        className: "cart-drawer-backdrop",
        hidden: true
      });
      backdrop.addEventListener("click", closeCartDrawer);
      document.body.appendChild(backdrop);
    }

    if (!drawer) {
      drawer = makeEl("aside", {
        id: "cartDrawer",
        className: "cart-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "cartDrawerTitle",
        hidden: true
      });

      var head = makeEl("div", { className: "cart-drawer-head" });
      var titleWrap = makeEl("div", { className: "cart-drawer-title-wrap" });
      titleWrap.appendChild(makeEl("span", { className: "cart-drawer-kicker" }, "NUCLIDE STOREFRONT CART"));
      titleWrap.appendChild(makeEl("h2", { id: "cartDrawerTitle" }, "Your Folio Cart"));
      head.appendChild(titleWrap);

      var closeBtn = makeEl("button", {
        type: "button",
        id: "cartDrawerClose",
        className: "btn btn-folio btn-sm cart-drawer-close",
        "aria-label": "Close shopping cart"
      }, "Close");
      closeBtn.addEventListener("click", closeCartDrawer);
      head.appendChild(closeBtn);
      drawer.appendChild(head);

      var body = makeEl("div", {
        id: "cartDrawerBody",
        className: "cart-drawer-body"
      });
      drawer.appendChild(body);

      var foot = makeEl("div", {
        id: "cartDrawerFoot",
        className: "cart-drawer-foot"
      });

      var subRow = makeEl("div", { className: "cart-subtotal-row" });
      subRow.appendChild(makeEl("span", { className: "cart-subtotal-label" }, "Subtotal (USD)"));
      subRow.appendChild(makeEl("strong", { id: "cartSubtotalValue", className: "cart-subtotal-value" }, "$0.00"));
      foot.appendChild(subRow);

      foot.appendChild(makeEl(
        "p",
        { className: "cart-foot-note" },
        "All software, research & 3D/4D CAD are 100% free. Cart is solely for optional Woven Patch patronage."
      ));

      var actions = makeEl("div", { className: "cart-foot-actions" });

      if (isOnShopPage()) {
        var checkoutBtn = makeEl("button", {
          type: "button",
          id: "cartCheckoutAction",
          className: "btn btn-ruby cart-checkout-btn"
        }, "Proceed to On-Site Checkout");
        checkoutBtn.addEventListener("click", function () {
          closeCartDrawer();
          var target = document.getElementById("checkout");
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            if (!target.hasAttribute("tabindex")) {
              target.setAttribute("tabindex", "-1");
            }
            window.setTimeout(function () {
              try {
                target.focus({ preventScroll: true });
              } catch (_err) {
                target.focus();
              }
            }, 60);
          }
        });
        actions.appendChild(checkoutBtn);
      } else {
        var checkoutLink = makeEl("a", {
          id: "cartCheckoutAction",
          className: "btn btn-ruby cart-checkout-btn",
          href: ROOT_PREFIX + "shop/index.html#checkout"
        }, "Proceed to On-Site Checkout");
        actions.appendChild(checkoutLink);
      }

      var clearBtn = makeEl("button", {
        type: "button",
        id: "cartClearBtn",
        className: "btn btn-folio btn-sm cart-clear-btn"
      }, "Clear Cart");
      clearBtn.addEventListener("click", function () {
        window.NuClideCart.clear();
      });
      actions.appendChild(clearBtn);

      foot.appendChild(actions);
      drawer.appendChild(foot);
      document.body.appendChild(drawer);
    }

    return drawer;
  }

  function renderCartUI() {
    var items = readCart();
    var summary = summarizeItems(items);

    var badge = document.getElementById("cartBadgeCount");
    if (badge) {
      badge.textContent = String(summary.itemCount);
      badge.classList.toggle("has-items", summary.itemCount > 0);
    }

    var toggle = document.getElementById("cartDrawerToggle");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        "Open shopping cart (" + summary.itemCount + " item" + (summary.itemCount === 1 ? "" : "s") + ")"
      );
    }

    var body = document.getElementById("cartDrawerBody");
    var subVal = document.getElementById("cartSubtotalValue");
    var clearBtn = document.getElementById("cartClearBtn");
    var checkoutAction = document.getElementById("cartCheckoutAction");
    if (!body) {
      return summary;
    }

    body.textContent = "";
    if (subVal) {
      subVal.textContent = summary.subtotalFormatted;
    }

    if (!summary.items.length) {
      var empty = makeEl("div", { className: "cart-empty-state" });
      empty.appendChild(makeEl("p", { className: "cart-empty-title" }, "Your Woven Patch patronage cart is empty."));
      empty.appendChild(makeEl(
        "p",
        { className: "cart-empty-copy" },
        "Everything on NuClide Research (software, proofs & 65 CAD files) is 100% free. Optional patronage is via collector Woven Patches or GitHub Sponsors."
      ));
      if (!isOnShopPage()) {
        empty.appendChild(makeEl("a", {
          className: "btn btn-teal-folio btn-sm",
          href: ROOT_PREFIX + "shop/index.html#patches"
        }, "View Woven Patches & Free Vault"));
      }
      body.appendChild(empty);

      if (clearBtn) {
        clearBtn.disabled = true;
      }
      if (checkoutAction && checkoutAction.tagName === "BUTTON") {
        checkoutAction.disabled = true;
      }
      return summary;
    }

    if (clearBtn) {
      clearBtn.disabled = false;
    }
    if (checkoutAction && checkoutAction.tagName === "BUTTON") {
      checkoutAction.disabled = false;
    }

    var list = makeEl("div", { className: "cart-item-list" });
    summary.items.forEach(function (item) {
      var row = makeEl("article", {
        className: "cart-item",
        "data-sku": item.sku
      });

      var thumbWrap = makeEl("div", { className: "cart-item-thumb-wrap" });
      thumbWrap.appendChild(makeEl("img", {
        className: "cart-item-thumb",
        src: resolveRootUrl(item.thumb),
        alt: item.name,
        loading: "lazy"
      }));
      row.appendChild(thumbWrap);

      var info = makeEl("div", { className: "cart-item-info" });
      info.appendChild(makeEl("span", { className: "cart-item-sku" }, item.sku));
      info.appendChild(makeEl("h3", { className: "cart-item-name" }, item.name));

      var metaText = formatUsd(item.unit_price_cents) + (item.cadence ? " / " + item.cadence : "");
      info.appendChild(makeEl("div", { className: "cart-item-meta" }, metaText));

      var controls = makeEl("div", { className: "cart-item-controls" });
      var qtyGroup = makeEl("div", { className: "cart-qty-group" });

      var decBtn = makeEl("button", {
        type: "button",
        className: "cart-qty-btn",
        "aria-label": "Decrease quantity of " + item.name
      }, "-");
      decBtn.addEventListener("click", function () {
        window.NuClideCart.setQty(item.sku, item.qty - 1);
      });

      var qtyVal = makeEl("span", {
        className: "cart-qty-val",
        "aria-live": "polite"
      }, String(item.qty));

      var incBtn = makeEl("button", {
        type: "button",
        className: "cart-qty-btn",
        "aria-label": "Increase quantity of " + item.name
      }, "+");
      incBtn.addEventListener("click", function () {
        window.NuClideCart.setQty(item.sku, item.qty + 1);
      });

      qtyGroup.appendChild(decBtn);
      qtyGroup.appendChild(qtyVal);
      qtyGroup.appendChild(incBtn);
      controls.appendChild(qtyGroup);

      controls.appendChild(makeEl(
        "strong",
        { className: "cart-item-line-total" },
        formatUsd(item.unit_price_cents * item.qty)
      ));

      var removeBtn = makeEl("button", {
        type: "button",
        className: "cart-remove-btn",
        "aria-label": "Remove " + item.name + " from cart"
      }, "Remove");
      removeBtn.addEventListener("click", function () {
        window.NuClideCart.removeItem(item.sku);
      });
      controls.appendChild(removeBtn);

      info.appendChild(controls);
      row.appendChild(info);
      list.appendChild(row);
    });

    body.appendChild(list);
    return summary;
  }

  function openCartDrawer() {
    var drawer = ensureCartDrawerDOM();
    var backdrop = document.getElementById("cartDrawerBackdrop");
    if (!drawer || !backdrop) {
      return;
    }
    lastFocusedBeforeCart = document.activeElement;
    renderCartUI();
    backdrop.hidden = false;
    drawer.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });

    var toggle = document.getElementById("cartDrawerToggle");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "true");
    }

    var closeBtn = document.getElementById("cartDrawerClose");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeCartDrawer() {
    var drawer = document.getElementById("cartDrawer");
    var backdrop = document.getElementById("cartDrawerBackdrop");
    if (!drawer || drawer.hidden) {
      return;
    }
    drawer.classList.remove("is-open");
    if (backdrop) {
      backdrop.classList.remove("is-open");
      backdrop.hidden = true;
    }
    drawer.hidden = true;

    var toggle = document.getElementById("cartDrawerToggle");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
    }

    if (toggle && typeof toggle.focus === "function") {
      toggle.focus();
    } else if (lastFocusedBeforeCart && typeof lastFocusedBeforeCart.focus === "function") {
      lastFocusedBeforeCart.focus();
    }
    lastFocusedBeforeCart = null;
  }

  function bindCartControls() {
    ensureCartDrawerDOM();
    renderCartUI();

    var toggle = document.getElementById("cartDrawerToggle");
    if (toggle && toggle.getAttribute("data-chrome-bound") !== "1") {
      toggle.setAttribute("data-chrome-bound", "1");
      toggle.addEventListener("click", function () {
        var drawer = document.getElementById("cartDrawer");
        if (drawer && !drawer.hidden) {
          closeCartDrawer();
        } else {
          openCartDrawer();
        }
      });
    }

    if (!document.documentElement.getAttribute("data-cart-listeners")) {
      document.documentElement.setAttribute("data-cart-listeners", "1");

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          var drawer = document.getElementById("cartDrawer");
          if (drawer && !drawer.hidden) {
            closeCartDrawer();
          }
        }
      });

      window.addEventListener("storage", function (ev) {
        if (!ev || ev.key === CART_STORAGE_KEY || ev.key === null) {
          var summary = renderCartUI();
          dispatchCartChange(summary);
        }
      });
    }
  }

  window.NuClideCart = {
    STORAGE_KEY: CART_STORAGE_KEY,
    getItems: function () {
      return readCart();
    },
    getSummary: function () {
      return summarizeItems(readCart());
    },
    addItem: function (item, qty, opts) {
      var candidate = sanitizeCartItem({
        sku: item && item.sku,
        name: item && item.name,
        category: item && item.category,
        unit_price_cents: item && item.unit_price_cents,
        cadence: item && item.cadence,
        qty: qty === undefined ? 1 : qty,
        thumb: item && item.thumb
      });
      if (!candidate) {
        return summarizeItems(readCart());
      }
      var current = readCart();
      var found = false;
      current.forEach(function (existing) {
        if (existing.sku === candidate.sku) {
          existing.qty = clampQty(existing.qty + candidate.qty) || 1;
          existing.name = candidate.name;
          existing.category = candidate.category;
          existing.unit_price_cents = candidate.unit_price_cents;
          existing.cadence = candidate.cadence;
          if (candidate.thumb) {
            existing.thumb = candidate.thumb;
          }
          found = true;
        }
      });
      if (!found) {
        current.push(candidate);
      }
      var saved = writeCart(current);
      var summary = renderCartUI();
      if (!document.getElementById("cartDrawerBody")) {
        summary = summarizeItems(saved);
      }
      dispatchCartChange(summary);
      if (opts && (opts.open === true || opts.openDrawer === true)) {
        openCartDrawer();
      }
      return summary;
    },
    setQty: function (sku, qty) {
      var cleanSku = typeof sku === "string" ? sku.trim() : "";
      if (!cleanSku) {
        return summarizeItems(readCart());
      }
      var nextQty = clampQty(qty);
      var current = readCart();
      var next = [];
      current.forEach(function (it) {
        if (it.sku === cleanSku) {
          if (nextQty > 0) {
            it.qty = nextQty;
            next.push(it);
          }
        } else {
          next.push(it);
        }
      });
      var saved = writeCart(next);
      var summary = renderCartUI();
      if (!document.getElementById("cartDrawerBody")) {
        summary = summarizeItems(saved);
      }
      dispatchCartChange(summary);
      return summary;
    },
    removeItem: function (sku) {
      return window.NuClideCart.setQty(sku, 0);
    },
    clear: function () {
      var saved = writeCart([]);
      var summary = renderCartUI();
      if (!document.getElementById("cartDrawerBody")) {
        summary = summarizeItems(saved);
      }
      dispatchCartChange(summary);
      return summary;
    },
    openDrawer: openCartDrawer,
    closeDrawer: closeCartDrawer
  };

  function initChrome() {
    if (document.documentElement) {
      document.documentElement.setAttribute("data-chrome-bound", "1");
    }
    bindThemeToggle();
    bindMobileNav();
    bindAuraSwatches();
    bindCopyButtons();
    bindCartControls();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChrome);
  } else {
    initChrome();
  }
}());
