(() => {
  "use strict";

  const body = document.body;
  const modeBtn = document.getElementById("btnModeToggle");
  const STORAGE_KEY = "maison_zoe_couture_edition";

  function applyEdition(ed) {
    const nocturnal = ed === "nocturnal";
    body.setAttribute("data-edition", nocturnal ? "nocturnal" : "chalk");
    if (modeBtn) {
      modeBtn.setAttribute("aria-pressed", nocturnal ? "true" : "false");
      modeBtn.textContent = nocturnal ? "Raw Chalk Gallery" : "Nocturnal Runway";
    }
    try { localStorage.setItem(STORAGE_KEY, nocturnal ? "nocturnal" : "chalk"); } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const urlEd = params.get("edition");
  if (urlEd === "nocturnal" || urlEd === "chalk") {
    applyEdition(urlEd);
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "nocturnal" || saved === "chalk") applyEdition(saved);
    } catch (_) {}
  }

  if (modeBtn) {
    modeBtn.addEventListener("click", () => {
      const cur = body.getAttribute("data-edition") === "nocturnal" ? "chalk" : "nocturnal";
      applyEdition(cur);
    });
  }

  // Filter collection looks
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const spreads = Array.from(document.querySelectorAll(".spread[data-category]"));
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      spreads.forEach(sp => {
        const cats = (sp.getAttribute("data-category") || "").split(/\s+/);
        const show = target === "all" || cats.includes(target);
        sp.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Stark museum zoom lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbClose = document.getElementById("lbClose");

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    lbImg.removeAttribute("src");
  }

  document.querySelectorAll(".zoom-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-zoom");
      const cap = btn.getAttribute("data-caption") || "";
      if (!src || !lb) return;
      lbImg.src = src;
      lbImg.alt = cap;
      lbCap.textContent = cap;
      lb.hidden = false;
      lbClose.focus();
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && lb && !lb.hidden) closeLightbox();
  });
})();
