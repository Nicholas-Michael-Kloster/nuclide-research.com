(() => {
  "use strict";

  const STORAGE_THEME_KEY = "maison_zoe_dmanus5_edition";

  // Grounded RK4 (dt = 1.0 ms) Telemetry & 16-DoF Cradle Presets from dmanus5-report.json
  const FRUITS = {
    ripe_raspberry: {
      title: "Ripe Raspberry",
      latin: "Rubus idaeus (hollow drupelet torus) · 4.8 g · 18.5 mm",
      citation: "Hall et al., Biosystems Eng. (12-16 kPa)",
      diam_mm: 18.5,
      aspect_z: 1.08,
      color: [0.76, 0.10, 0.22],
      roughness: 0.48,
      bruise_kpa: 14.5,
      dmanus: { g: 0.741, force_n: 0.96, area_mm2: 153.7, press_kpa: 7.22, slip: 1.38, damp: 0.96 },
      rigid3: { g: 0.036, force_n: 2.09, area_mm2: 85.5, press_kpa: 41.14 },
      pose: {
        thumb_cmc_opposition: 46, thumb_cmc_flexion: 24, thumb_mcp_flexion: 30, thumb_ip_flexion: 28,
        index_mcp_abduction: -3, index_mcp_flexion: 42, index_pip_flexion: 46,
        middle_mcp_abduction: 0, middle_mcp_flexion: 40, middle_pip_flexion: 44,
        ring_mcp_abduction: 3.5, ring_mcp_flexion: 43, ring_pip_flexion: 46,
        little_mcp_abduction: 7, little_mcp_flexion: 46, little_pip_flexion: 48
      }
    },
    strawberry: {
      title: "Strawberry",
      latin: "Fragaria x ananassa (achene receptacle) · 22.0 g · 34.0 mm",
      citation: "Aliasgarian et al., Postharvest Biol. Technol.",
      diam_mm: 34.0,
      aspect_z: 1.18,
      color: [0.84, 0.14, 0.18],
      roughness: 0.36,
      bruise_kpa: 22.0,
      dmanus: { g: 0.797, force_n: 2.57, area_mm2: 328.3, press_kpa: 9.20, slip: 1.38, damp: 0.96 },
      rigid3: { g: 0.066, force_n: 4.73, area_mm2: 158.4, press_kpa: 50.50 },
      pose: {
        thumb_cmc_opposition: 42, thumb_cmc_flexion: 18, thumb_mcp_flexion: 24, thumb_ip_flexion: 22,
        index_mcp_abduction: -4, index_mcp_flexion: 34, index_pip_flexion: 38,
        middle_mcp_abduction: 0, middle_mcp_flexion: 32, middle_pip_flexion: 36,
        ring_mcp_abduction: 4, ring_mcp_flexion: 35, ring_pip_flexion: 38,
        little_mcp_abduction: 8, little_mcp_flexion: 38, little_pip_flexion: 42
      }
    },
    blueberry: {
      title: "Blueberry",
      latin: "Vaccinium corymbosum (epicuticular bloom berry) · 2.4 g · 14.5 mm",
      citation: "Yu et al., Trans. ASABE (30-35 kPa)",
      diam_mm: 14.5,
      aspect_z: 0.92,
      color: [0.18, 0.22, 0.46],
      roughness: 0.52,
      bruise_kpa: 32.0,
      dmanus: { g: 0.859, force_n: 1.07, area_mm2: 135.9, press_kpa: 9.13, slip: 1.38, damp: 0.96 },
      rigid3: { g: 0.062, force_n: 2.42, area_mm2: 59.8, press_kpa: 64.48 },
      pose: {
        thumb_cmc_opposition: 48, thumb_cmc_flexion: 26, thumb_mcp_flexion: 34, thumb_ip_flexion: 30,
        index_mcp_abduction: -2, index_mcp_flexion: 46, index_pip_flexion: 50,
        middle_mcp_abduction: 0, middle_mcp_flexion: 44, middle_pip_flexion: 48,
        ring_mcp_abduction: 3, ring_mcp_flexion: 47, ring_pip_flexion: 50,
        little_mcp_abduction: 6, little_mcp_flexion: 50, little_pip_flexion: 52
      }
    },
    cherry_tomato: {
      title: "Cherry Tomato",
      latin: "Solanum lycopersicum var. cerasiforme · 16.5 g · 27.0 mm",
      citation: "Li et al., Postharvest Biol. Technol. (42-50 kPa)",
      diam_mm: 27.0,
      aspect_z: 0.98,
      color: [0.88, 0.20, 0.11],
      roughness: 0.18,
      bruise_kpa: 45.0,
      dmanus: { g: 0.868, force_n: 3.45, area_mm2: 312.3, press_kpa: 13.05, slip: 1.38, damp: 0.96 },
      rigid3: { g: 0.107, force_n: 6.36, area_mm2: 138.1, press_kpa: 76.23 },
      pose: {
        thumb_cmc_opposition: 44, thumb_cmc_flexion: 20, thumb_mcp_flexion: 26, thumb_ip_flexion: 24,
        index_mcp_abduction: -3.5, index_mcp_flexion: 37, index_pip_flexion: 41,
        middle_mcp_abduction: 0, middle_mcp_flexion: 35, middle_pip_flexion: 39,
        ring_mcp_abduction: 3.5, ring_mcp_flexion: 38, ring_pip_flexion: 41,
        little_mcp_abduction: 7.5, little_mcp_flexion: 41, little_pip_flexion: 44
      }
    },
    ripe_peach: {
      title: "Ripe Peach",
      latin: "Prunus persica (melting-flesh freestone drupe) · 145.0 g · 66.0 mm",
      citation: "Crisosto et al., HortTechnology (25-32 kPa)",
      diam_mm: 66.0,
      aspect_z: 0.96,
      color: [0.92, 0.46, 0.26],
      roughness: 0.62,
      bruise_kpa: 28.0,
      dmanus: { g: 0.806, force_n: 6.94, area_mm2: 690.0, press_kpa: 11.66, slip: 1.38, damp: 0.95 },
      rigid3: { g: 0.047, force_n: 12.82, area_mm2: 241.8, press_kpa: 78.48 },
      pose: {
        thumb_cmc_opposition: 34, thumb_cmc_flexion: 10, thumb_mcp_flexion: 16, thumb_ip_flexion: 16,
        index_mcp_abduction: -7.5, index_mcp_flexion: 21, index_pip_flexion: 25,
        middle_mcp_abduction: 0, middle_mcp_flexion: 19, middle_pip_flexion: 23,
        ring_mcp_abduction: 6.5, ring_mcp_flexion: 22, ring_pip_flexion: 26,
        little_mcp_abduction: 11.5, little_mcp_flexion: 25, little_pip_flexion: 29
      }
    },
    table_grape: {
      title: "Table Grape",
      latin: "Vitis vinifera (thin-cuticle crisp berry) · 8.5 g · 21.5 mm",
      citation: "Postharvest Biol. Technol. (35-42 kPa)",
      diam_mm: 21.5,
      aspect_z: 1.24,
      color: [0.44, 0.66, 0.28],
      roughness: 0.25,
      bruise_kpa: 38.0,
      dmanus: { g: 0.852, force_n: 2.17, area_mm2: 210.6, press_kpa: 11.96, slip: 1.38, damp: 0.96 },
      rigid3: { g: 0.090, force_n: 3.98, area_mm2: 88.4, press_kpa: 71.93 },
      pose: {
        thumb_cmc_opposition: 45, thumb_cmc_flexion: 22, thumb_mcp_flexion: 28, thumb_ip_flexion: 26,
        index_mcp_abduction: -3, index_mcp_flexion: 40, index_pip_flexion: 44,
        middle_mcp_abduction: 0, middle_mcp_flexion: 38, middle_pip_flexion: 42,
        ring_mcp_abduction: 3.5, ring_mcp_flexion: 41, ring_pip_flexion: 44,
        little_mcp_abduction: 7, little_mcp_flexion: 44, little_pip_flexion: 46
      }
    }
  };

  const OPEN_ANATOMICAL_POSE = {
    thumb_cmc_opposition: 18, thumb_cmc_flexion: 4, thumb_mcp_flexion: 6, thumb_ip_flexion: 5,
    index_mcp_abduction: -5, index_mcp_flexion: 6, index_pip_flexion: 7,
    middle_mcp_abduction: 0, middle_mcp_flexion: 5, middle_pip_flexion: 6,
    ring_mcp_abduction: 5, ring_mcp_flexion: 6, ring_pip_flexion: 7,
    little_mcp_abduction: 10, little_mcp_flexion: 8, little_pip_flexion: 9
  };

  // =========================================================================
  // THEME TOGGLE (ARCHIVAL VELLUM <-> NOCTURNAL VELVET)
  // =========================================================================
  const body = document.body;
  const editionBtn = document.getElementById("btnEditionToggle");

  function setEdition(ed, opts = {}) {
    const velvet = ed === "velvet" || ed === "nocturnal";
    const themeName = velvet ? "nocturnal" : "vellum";
    body.setAttribute("data-edition", velvet ? "velvet" : "vellum");
    body.setAttribute("data-theme", themeName);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", velvet ? "#12070E" : "#FDF6E4");
    if (editionBtn) {
      editionBtn.setAttribute("aria-pressed", velvet ? "true" : "false");
      editionBtn.textContent = velvet ? "Archival Vellum" : "Nocturnal Velvet";
    }
    if (opts.broadcast) {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, velvet ? "velvet" : "vellum");
        localStorage.setItem("zoe_folio_theme", themeName);
      } catch (_) {}
      window.dispatchEvent(new CustomEvent("zoe-theme-change", { detail: { theme: themeName, source: "dmanus5" } }));
    }
    drawRk4Waveform();
  }

  try {
    const globalTheme = localStorage.getItem("zoe_folio_theme");
    const savedEd = localStorage.getItem(STORAGE_THEME_KEY);
    if (globalTheme === "nocturnal" || globalTheme === "vellum") {
      setEdition(globalTheme === "nocturnal" ? "velvet" : "vellum", { broadcast: false });
    } else if (savedEd === "velvet" || savedEd === "vellum") {
      setEdition(savedEd, { broadcast: false });
    }
  } catch (_) {}

  if (editionBtn) {
    editionBtn.addEventListener("click", () => {
      const next = body.getAttribute("data-edition") === "velvet" ? "vellum" : "velvet";
      setEdition(next, { broadcast: true });
    });
  }

  window.addEventListener("zoe-theme-change", (ev) => {
    const detail = ev && ev.detail;
    if (!detail || detail.source === "dmanus5") return;
    setEdition(detail.theme === "nocturnal" ? "velvet" : "vellum", { broadcast: false });
  });

  // =========================================================================
  // DIRECT OPEN CAD ACCESS
  // =========================================================================
  document.querySelectorAll(".open-dmanus5-cad-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      window.location.href = "../couture/index.html#printable-vault";
    });
  });

  // =========================================================================
  // LIGHTBOX ZOOM FOR SVG PLATE & ZOE PORTRAIT
  // =========================================================================
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbClose = document.getElementById("lbClose");

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    if (lbImg) lbImg.removeAttribute("src");
  }

  document.querySelectorAll(".zoom-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-zoom");
      const cap = btn.getAttribute("data-caption") || "";
      if (!src || !lb || !lbImg) return;
      lbImg.src = src;
      lbImg.alt = cap;
      if (lbCap) lbCap.textContent = cap;
      lb.hidden = false;
      if (lbClose) lbClose.focus();
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", ev => { if (ev.target === lb) closeLightbox(); });
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && lb && !lb.hidden) closeLightbox();
  });

  // =========================================================================
  // TELEMETRY READOUT & LIVE 2D RK4 WAVEFORM CANVAS
  // =========================================================================
  const state = {
    fruitKey: "ripe_raspberry",
    finish: "titanium",
    poseMode: "cradle",
    exploded: false,
    explodeBlend: 0.0,
    currentAngles: { ...FRUITS.ripe_raspberry.pose },
    targetAngles: { ...FRUITS.ripe_raspberry.pose },
    yaw: 0.48,
    pitch: 0.16,
    dist: 0.34,
    dragging: false,
    lx: 0,
    ly: 0
  };

  function drawRk4Waveform() {
    const cvs = document.getElementById("rk4TraceCanvas");
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;

    const f = FRUITS[state.fruitKey] || FRUITS.ripe_raspberry;
    const velvet = body.getAttribute("data-edition") === "velvet";
    const w = cvs.width;
    const h = cvs.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = velvet ? "#12070E" : "#FFFDF6";
    ctx.fillRect(0, 0, w, h);

    const padL = 44;
    const padR = 16;
    const padT = 14;
    const padB = 22;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const yMax = Math.max(f.rigid3.press_kpa * 1.12, f.bruise_kpa * 1.6);

    const yToPx = val => padT + ph - Math.min(ph, Math.max(0, (val / yMax) * ph));

    // Grid lines
    ctx.strokeStyle = velvet ? "rgba(244,238,228,0.10)" : "rgba(13,11,14,0.09)";
    ctx.lineWidth = 1;
    for (let g = 0.25; g <= 0.75; g += 0.25) {
      const gy = padT + ph * g;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(padL + pw, gy);
      ctx.stroke();
    }

    // Bruise threshold dashed line
    const yBruise = yToPx(f.bruise_kpa);
    ctx.save();
    ctx.setLineDash([5, 3]);
    ctx.strokeStyle = velvet ? "#e0b868" : "#a06d0c";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padL, yBruise);
    ctx.lineTo(padL + pw, yBruise);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = velvet ? "#e0b868" : "#8a5a00";
    ctx.font = "10px monospace";
    ctx.fillText("sigma_bruise = " + f.bruise_kpa.toFixed(1) + " kPa", padL + 6, Math.max(11, yBruise - 4));

    // Synthesize physically faithful 600 ms RK4 profile anchored to verified peak & steady metrics
    const drawCurve = (peakKpa, isDmanus, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      const nPts = 80;
      for (let i = 0; i <= nPts; i++) {
        const u = i / nPts; // 0..1 -> 0..600 ms
        const tMs = u * 600.0;
        let p = 0.0;
        if (isDmanus) {
          if (tMs > 85) {
            const ramp = 1.0 - Math.exp(-(tMs - 85) / 48.0);
            const liftBell = 0.26 * Math.exp(-Math.pow((tMs - 385) / 75.0, 2));
            p = peakKpa * (0.76 * ramp + liftBell);
          }
        } else {
          if (tMs > 55) {
            const base = 0.66 * (1.0 - Math.exp(-(tMs - 55) / 22.0));
            const impactSpike = 0.34 * Math.exp(-Math.pow((tMs - 95) / 26.0, 2));
            const liftSpike = 0.28 * Math.exp(-Math.pow((tMs - 375) / 68.0, 2));
            p = peakKpa * Math.min(1.0, base + impactSpike + liftSpike);
          }
        }
        const xx = padL + u * pw;
        const yy = yToPx(p);
        if (i === 0) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
    };

    drawCurve(f.rigid3.press_kpa, false, velvet ? "#e05668" : "#b2283a", 1.9);
    drawCurve(f.dmanus.press_kpa, true, velvet ? "#38c695" : "#1b6b50", 2.5);

    // Axes labels
    ctx.fillStyle = velvet ? "#ada294" : "#5a524a";
    ctx.font = "10px monospace";
    ctx.fillText("0 ms", padL, h - 6);
    ctx.fillText("300 ms (harvest lift)", padL + pw * 0.38, h - 6);
    ctx.fillText("600 ms", padL + pw - 38, h - 6);
    ctx.fillText(Math.round(yMax) + " kPa", 4, padT + 8);
    ctx.fillText("0", 26, padT + ph);
  }

  function selectFruit(key) {
    const f = FRUITS[key];
    if (!f) return;
    state.fruitKey = key;
    state.poseMode = "cradle";
    state.targetAngles = { ...f.pose };

    document.querySelectorAll(".fruit-tab").forEach(btn => {
      const active = btn.getAttribute("data-fruit") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    const btnCradle = document.getElementById("btnPoseCradle");
    const btnOpen = document.getElementById("btnPoseOpen");
    if (btnCradle) btnCradle.classList.add("is-active");
    if (btnOpen) btnOpen.classList.remove("is-active");

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("fTitle", f.title);
    setTxt("fLatin", f.latin);
    setTxt("fCitation", f.citation);
    setTxt("kpiGDmanus", f.dmanus.g.toFixed(3));
    setTxt("kpiGRigid", "vs. " + f.rigid3.g.toFixed(3) + " Rigid 3-Finger");
    setTxt("kpiPressureDmanus", f.dmanus.press_kpa.toFixed(2) + " kPa");
    setTxt(
      "kpiBruiseLimit",
      "Limit: " + f.bruise_kpa.toFixed(1) + " kPa (Rigid 3F: " + f.rigid3.press_kpa.toFixed(2) + " kPa BRUISED)"
    );
    setTxt("kpiForceDmanus", f.dmanus.force_n.toFixed(2) + " N");
    setTxt("kpiForceRigid", "5-Ray Auxetic vs. " + f.rigid3.force_n.toFixed(2) + " N Rigid 3F");
    setTxt("kpiAreaDmanus", f.dmanus.area_mm2.toFixed(1) + " mm\u00b2");
    setTxt("kpiSlipMargin", "Coulomb Slip Margin: " + f.dmanus.slip.toFixed(2) + "x · Damping: " + f.dmanus.damp.toFixed(2));

    drawRk4Waveform();
  }

  document.querySelectorAll(".fruit-tab").forEach(btn => {
    btn.addEventListener("click", () => selectFruit(btn.getAttribute("data-fruit")));
  });

  const btnPoseCradle = document.getElementById("btnPoseCradle");
  const btnPoseOpen = document.getElementById("btnPoseOpen");
  const btnExplodeTorx = document.getElementById("btnExplodeTorx");

  if (btnPoseCradle) {
    btnPoseCradle.addEventListener("click", () => {
      state.poseMode = "cradle";
      state.targetAngles = { ...(FRUITS[state.fruitKey] || FRUITS.ripe_raspberry).pose };
      btnPoseCradle.classList.add("is-active");
      if (btnPoseOpen) btnPoseOpen.classList.remove("is-active");
    });
  }

  if (btnPoseOpen) {
    btnPoseOpen.addEventListener("click", () => {
      state.poseMode = "open";
      state.targetAngles = { ...OPEN_ANATOMICAL_POSE };
      btnPoseOpen.classList.add("is-active");
      if (btnPoseCradle) btnPoseCradle.classList.remove("is-active");
    });
  }

  if (btnExplodeTorx) {
    btnExplodeTorx.addEventListener("click", () => {
      state.exploded = !state.exploded;
      btnExplodeTorx.classList.toggle("is-active", state.exploded);
      btnExplodeTorx.setAttribute("aria-pressed", state.exploded ? "true" : "false");
    });
  }

  document.querySelectorAll(".finish-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      state.finish = btn.getAttribute("data-finish") || "titanium";
      document.querySelectorAll(".finish-pill").forEach(b => b.classList.toggle("is-active", b === btn));
    });
  });

  // =========================================================================
  // 60 FPS ZERO-CDN WEBGL2 22-LINK HIERARCHICAL 3D HAND & FRUIT SHOWROOM
  // =========================================================================
  const canvas = document.getElementById("dmanusCanvas");
  const statusEl = document.getElementById("webglStatus");
  const gl = canvas ? canvas.getContext("webgl2", { antialias: true, alpha: false }) : null;

  const FINISH_PALETTES = {
    titanium: {
      mat0: { base: [0.76, 0.78, 0.81], f0: [0.62, 0.64, 0.68], rough: 0.27, metal: 0.88 },
      mat1: { base: [0.85, 0.72, 0.48], f0: [0.82, 0.68, 0.42], rough: 0.22, metal: 0.90 },
      mat2: { base: [0.92, 0.86, 0.82], f0: [0.05, 0.05, 0.05], rough: 0.56, metal: 0.05 }
    },
    obsidian: {
      mat0: { base: [0.16, 0.16, 0.19], f0: [0.38, 0.39, 0.44], rough: 0.24, metal: 0.86 },
      mat1: { base: [0.86, 0.70, 0.44], f0: [0.84, 0.68, 0.40], rough: 0.20, metal: 0.92 },
      mat2: { base: [0.82, 0.36, 0.44], f0: [0.06, 0.05, 0.05], rough: 0.50, metal: 0.08 }
    },
    champagne: {
      mat0: { base: [0.84, 0.77, 0.64], f0: [0.78, 0.70, 0.54], rough: 0.25, metal: 0.90 },
      mat1: { base: [0.92, 0.82, 0.60], f0: [0.88, 0.78, 0.55], rough: 0.19, metal: 0.92 },
      mat2: { base: [0.95, 0.91, 0.86], f0: [0.05, 0.05, 0.05], rough: 0.54, metal: 0.04 }
    },
    reskin: {
      mat0: { base: [0.58, 0.61, 0.66], f0: [0.52, 0.54, 0.58], rough: 0.32, metal: 0.82 },
      mat1: { base: [0.80, 0.68, 0.46], f0: [0.76, 0.64, 0.42], rough: 0.24, metal: 0.88 },
      mat2: { base: [0.96, 0.28, 0.46], f0: [0.18, 0.08, 0.12], rough: 0.34, metal: 0.15 }
    }
  };

  function mat4Identity() {
    return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  }

  function mat4Mul(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        o[c * 4 + r] =
          a[r] * b[c * 4] +
          a[4 + r] * b[c * 4 + 1] +
          a[8 + r] * b[c * 4 + 2] +
          a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }

  function mat4FromAxisAngleTrans(axis, angleRad, tx, ty, tz, sx, sy, sz) {
    let ax = axis[0], ay = axis[1], az = axis[2];
    const len = Math.hypot(ax, ay, az) || 1;
    ax /= len; ay /= len; az /= len;
    const c = Math.cos(angleRad);
    const s = Math.sin(angleRad);
    const omc = 1 - c;
    const scaleX = sx === undefined ? 1 : sx;
    const scaleY = sy === undefined ? 1 : sy;
    const scaleZ = sz === undefined ? 1 : sz;
    return new Float32Array([
      (c + ax * ax * omc) * scaleX, (ay * ax * omc + az * s) * scaleX, (az * ax * omc - ay * s) * scaleX, 0,
      (ax * ay * omc - az * s) * scaleY, (c + ay * ay * omc) * scaleY, (az * ay * omc + ax * s) * scaleY, 0,
      (ax * az * omc + ay * s) * scaleZ, (ay * az * omc - ax * s) * scaleZ, (c + az * az * omc) * scaleZ, 0,
      tx, ty, tz, 1
    ]);
  }

  function mat4Persp(fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy * 0.5);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mat4LookAt(eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    let xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xy /= xl; xz /= xl;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zz * eye[2] + zx * eye[0] + zy * eye[1]),
      1
    ]);
  }

  // Convert CAD Z-up frame to WebGL Y-up camera stage
  const ZUP_TO_YUP = new Float32Array([
    1, 0, 0, 0,
    0, 0, -1, 0,
    0, 1, 0, 0,
    0, 0, 0, 1
  ]);

  function buildUvSphereMesh(glCtx, nLat, nLon) {
    const pos = [];
    const norm = [];
    const idx = [];
    for (let i = 0; i <= nLat; i++) {
      const v = i / nLat;
      const phi = v * Math.PI;
      const sp = Math.sin(phi);
      const cp = Math.cos(phi);
      for (let j = 0; j <= nLon; j++) {
        const u = j / nLon;
        const th = u * Math.PI * 2.0;
        // Subtle organic berry lobing
        const lobe = 1.0 + 0.028 * Math.cos(6.0 * th) * Math.sin(phi);
        const nx = sp * Math.cos(th);
        const ny = sp * Math.sin(th);
        const nz = cp;
        pos.push(nx * lobe, ny * lobe, nz * lobe);
        norm.push(nx, ny, nz);
      }
    }
    const ring = nLon + 1;
    for (let i = 0; i < nLat; i++) {
      for (let j = 0; j < nLon; j++) {
        const a = i * ring + j;
        const b = a + ring;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    const vao = glCtx.createVertexArray();
    glCtx.bindVertexArray(vao);
    const bP = glCtx.createBuffer();
    glCtx.bindBuffer(glCtx.ARRAY_BUFFER, bP);
    glCtx.bufferData(glCtx.ARRAY_BUFFER, new Float32Array(pos), glCtx.STATIC_DRAW);
    glCtx.enableVertexAttribArray(0);
    glCtx.vertexAttribPointer(0, 3, glCtx.FLOAT, false, 0, 0);

    const bN = glCtx.createBuffer();
    glCtx.bindBuffer(glCtx.ARRAY_BUFFER, bN);
    glCtx.bufferData(glCtx.ARRAY_BUFFER, new Float32Array(norm), glCtx.STATIC_DRAW);
    glCtx.enableVertexAttribArray(1);
    glCtx.vertexAttribPointer(1, 3, glCtx.FLOAT, false, 0, 0);

    const bI = glCtx.createBuffer();
    glCtx.bindBuffer(glCtx.ELEMENT_ARRAY_BUFFER, bI);
    glCtx.bufferData(glCtx.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), glCtx.STATIC_DRAW);
    glCtx.bindVertexArray(null);

    return { vao, count: idx.length, indexType: glCtx.UNSIGNED_SHORT };
  }

  function parseHierarchicalGlb(glCtx, arrayBuf) {
    const dv = new DataView(arrayBuf);
    if (dv.getUint32(0, true) !== 0x46546c67) {
      throw new Error("Invalid GLB header");
    }
    const jsonLen = dv.getUint32(12, true);
    const gltf = JSON.parse(new TextDecoder().decode(new Uint8Array(arrayBuf, 20, jsonLen)));
    const binOffset = 20 + jsonLen + 8;

    const getSlice = accIdx => {
      const acc = gltf.accessors[accIdx];
      const bv = gltf.bufferViews[acc.bufferView];
      const byteOff = binOffset + (bv.byteOffset || 0) + (acc.byteOffset || 0);
      return {
        bytes: new Uint8Array(arrayBuf, byteOff, bv.byteLength),
        count: acc.count,
        componentType: acc.componentType
      };
    };

    const gpuMeshes = gltf.meshes.map(m => {
      const prims = m.primitives.map(p => {
        const pv = getSlice(p.attributes.POSITION);
        const nv = getSlice(p.attributes.NORMAL);
        const iv = getSlice(p.indices);

        const vao = glCtx.createVertexArray();
        glCtx.bindVertexArray(vao);

        const vbP = glCtx.createBuffer();
        glCtx.bindBuffer(glCtx.ARRAY_BUFFER, vbP);
        glCtx.bufferData(glCtx.ARRAY_BUFFER, pv.bytes, glCtx.STATIC_DRAW);
        glCtx.enableVertexAttribArray(0);
        glCtx.vertexAttribPointer(0, 3, glCtx.FLOAT, false, 0, 0);

        const vbN = glCtx.createBuffer();
        glCtx.bindBuffer(glCtx.ARRAY_BUFFER, vbN);
        glCtx.bufferData(glCtx.ARRAY_BUFFER, nv.bytes, glCtx.STATIC_DRAW);
        glCtx.enableVertexAttribArray(1);
        glCtx.vertexAttribPointer(1, 3, glCtx.FLOAT, false, 0, 0);

        const eb = glCtx.createBuffer();
        glCtx.bindBuffer(glCtx.ELEMENT_ARRAY_BUFFER, eb);
        glCtx.bufferData(glCtx.ELEMENT_ARRAY_BUFFER, iv.bytes, glCtx.STATIC_DRAW);

        glCtx.bindVertexArray(null);
        return {
          vao,
          count: iv.count,
          indexType: iv.componentType === 5123 ? glCtx.UNSIGNED_SHORT : glCtx.UNSIGNED_INT,
          material: p.material || 0
        };
      });
      return { name: m.name, prims };
    });

    const parentOf = new Array(gltf.nodes.length).fill(-1);
    gltf.nodes.forEach((nd, pIdx) => {
      (nd.children || []).forEach(chIdx => {
        parentOf[chIdx] = pIdx;
      });
    });

    const nodes = gltf.nodes.map((nd, idx) => ({
      idx,
      name: nd.name,
      parentIdx: parentOf[idx],
      meshIdx: nd.mesh,
      translation: nd.translation || [0, 0, 0],
      extras: nd.extras || {}
    }));

    return { nodes, gpuMeshes };
  }

  function initWebGlShowroom() {
    if (!canvas || !gl) {
      if (statusEl) statusEl.textContent = "2D RK4 Telemetry Active (WebGL2 Unavailable)";
      return;
    }

    const VS = `#version 300 es
    precision highp float;
    layout(location = 0) in vec3 aPos;
    layout(location = 1) in vec3 aNorm;
    uniform mat4 uVP;
    uniform mat4 uModel;
    out vec3 vPos;
    out vec3 vNorm;
    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vPos = wp.xyz;
      vNorm = normalize(mat3(uModel) * aNorm);
      gl_Position = uVP * wp;
    }`;

    const FS = `#version 300 es
    precision highp float;
    in vec3 vPos;
    in vec3 vNorm;
    out vec4 fragColor;
    uniform vec3 uCam;
    uniform vec3 uBase;
    uniform vec3 uF0;
    uniform float uRough;
    uniform float uMetal;
    uniform float uEmissive;

    float D_GGX(float ndh, float r) {
      float a = r * r;
      float a2 = a * a;
      float d = ndh * ndh * (a2 - 1.0) + 1.0;
      return a2 / (3.14159265 * d * d + 1e-5);
    }
    vec3 F_Schlick(float ct, vec3 f0) {
      return f0 + (1.0 - f0) * pow(clamp(1.0 - ct, 0.0, 1.0), 5.0);
    }
    vec3 aces(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }
    void main() {
      vec3 N = normalize(vNorm);
      if (!gl_FrontFacing) N = -N;
      vec3 V = normalize(uCam - vPos);
      float ndv = max(dot(N, V), 0.001);

      float grain = 0.96 + 0.04 * sin(vPos.y * 380.0 + vPos.x * 180.0);
      vec3 albedo = uBase * grain;

      vec3 Ls[3] = vec3[3](
        normalize(vec3(1.3, 1.8, 1.5)),
        normalize(vec3(-1.5, 0.7, 1.1)),
        normalize(vec3(-0.3, 1.1, -1.7))
      );
      vec3 Cs[3] = vec3[3](
        vec3(1.65, 1.56, 1.46),
        vec3(0.58, 0.66, 0.82),
        vec3(1.08, 0.84, 0.64)
      );

      vec3 col = vec3(0.0);
      for (int i = 0; i < 3; i++) {
        vec3 L = Ls[i];
        vec3 H = normalize(L + V);
        float ndl = max(dot(N, L), 0.0);
        vec3 F = F_Schlick(max(dot(H, V), 0.0), uF0);
        float D = D_GGX(max(dot(N, H), 0.0), max(0.08, uRough));
        vec3 spec = (D * F) * 0.27 * ndl * Cs[i];
        vec3 diff = (vec3(1.0) - F) * (1.0 - uMetal) * albedo * ndl * Cs[i] * 0.68;
        col += diff + spec;
      }

      vec3 R = reflect(-V, N);
      float sky = smoothstep(-0.25, 0.85, R.y);
      vec3 env = mix(vec3(0.09, 0.08, 0.11), vec3(0.74, 0.71, 0.68), sky);
      float fres = pow(1.0 - ndv, 3.4);
      col += albedo * env * (0.25 + 0.62 * uMetal) + uF0 * fres * 0.38;
      col += uBase * uEmissive * (0.35 + 0.65 * fres);

      col = pow(aces(col), vec3(1.0 / 2.2));
      fragColor = vec4(col, 1.0);
    }`;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(s) || "Shader compile error");
      }
      return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);

    const U = {
      vp: gl.getUniformLocation(prog, "uVP"),
      model: gl.getUniformLocation(prog, "uModel"),
      cam: gl.getUniformLocation(prog, "uCam"),
      base: gl.getUniformLocation(prog, "uBase"),
      f0: gl.getUniformLocation(prog, "uF0"),
      rough: gl.getUniformLocation(prog, "uRough"),
      metal: gl.getUniformLocation(prog, "uMetal"),
      emissive: gl.getUniformLocation(prog, "uEmissive")
    };

    const fruitSphere = buildUvSphereMesh(gl, 20, 28);
    let rig = null;

    fetch("./dmanus5_hand_showroom.glb")
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.arrayBuffer();
      })
      .then(buf => {
        rig = parseHierarchicalGlb(gl, buf);
        if (statusEl) {
          statusEl.textContent = "D'MANUS-5 · 22 LINKS · 16 DOF · LIVE 60 FPS WEBGL2";
        }
        window.__dmanus5WebglReady = true;
      })
      .catch(() => {
        if (statusEl) {
          statusEl.textContent = "D'MANUS-5 · BOTANICAL CONTACT STAGE READY";
        }
      });

    canvas.addEventListener("pointerdown", ev => {
      state.dragging = true;
      state.lx = ev.clientX;
      state.ly = ev.clientY;
      try { canvas.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    canvas.addEventListener("pointerup", () => { state.dragging = false; });
    canvas.addEventListener("pointercancel", () => { state.dragging = false; });
    canvas.addEventListener("pointermove", ev => {
      if (!state.dragging) return;
      state.yaw += (ev.clientX - state.lx) * 0.009;
      state.pitch = Math.max(-1.05, Math.min(1.05, state.pitch + (ev.clientY - state.ly) * 0.008));
      state.lx = ev.clientX;
      state.ly = ev.clientY;
    });
    canvas.addEventListener("wheel", ev => {
      state.dist = Math.max(0.18, Math.min(0.65, state.dist * (1 + ev.deltaY * 0.001)));
    }, { passive: true });

    let prevNow = performance.now();

    function renderFrame(now) {
      const dt = Math.min(0.05, (now - prevNow) * 0.001);
      prevNow = now;

      if (!state.dragging) {
        state.yaw += dt * 0.24;
      }

      // Smooth 60 FPS kinematic joint interpolation + Torx T5 cartridge explode blend
      const alpha = 1.0 - Math.exp(-8.5 * dt);
      Object.keys(state.targetAngles).forEach(jn => {
        const cur = state.currentAngles[jn] !== undefined ? state.currentAngles[jn] : state.targetAngles[jn];
        state.currentAngles[jn] = cur + (state.targetAngles[jn] - cur) * alpha;
      });
      const expTarget = state.exploded ? 1.0 : 0.0;
      state.explodeBlend += (expTarget - state.explodeBlend) * alpha;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(2, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(2, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      gl.viewport(0, 0, w, h);
      gl.clearColor(0.052, 0.044, 0.064, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);

      const cam = [
        state.dist * Math.sin(state.yaw) * Math.cos(state.pitch),
        state.dist * Math.sin(state.pitch) + 0.02,
        state.dist * Math.cos(state.yaw) * Math.cos(state.pitch)
      ];
      const vp = mat4Mul(
        mat4Persp((35 * Math.PI) / 180, w / h, 0.01, 5.0),
        mat4LookAt(cam, [0, 0.025, 0], [0, 1, 0])
      );

      gl.useProgram(prog);
      gl.uniformMatrix4fv(U.vp, false, vp);
      gl.uniform3fv(U.cam, cam);

      const pal = FINISH_PALETTES[state.finish] || FINISH_PALETTES.titanium;
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.0035);

      if (rig) {
        const worldMats = new Array(rig.nodes.length);
        for (let i = 0; i < rig.nodes.length; i++) {
          const nd = rig.nodes[i];
          const ex = nd.extras || {};
          let deg = ex.rest_angle_deg || 0;
          if (ex.joint_type === "revolute" && ex.joint_name && state.currentAngles[ex.joint_name] !== undefined) {
            deg = state.currentAngles[ex.joint_name];
          } else if (ex.joint_type === "coupled_revolute" && ex.mimic_joint) {
            const pDeg = state.currentAngles[ex.mimic_joint] !== undefined ? state.currentAngles[ex.mimic_joint] : 22;
            deg = pDeg * (ex.mimic_multiplier || 0.68);
          }

          let tx = nd.translation[0];
          let ty = nd.translation[1];
          let tz = nd.translation[2];

          // Single-Tool Torx T5 Exploded Cartridge Visualization
          if (state.explodeBlend > 0.001) {
            const eb = state.explodeBlend;
            if (nd.name === "metacarpal_palm") {
              tz += 0.020 * eb;
            } else if (nd.name.endsWith("_mcp_abductor")) {
              tz += 0.024 * eb;
              tx *= 1.0 + 0.16 * eb;
            } else if (nd.name === "thumb_cmc_saddle") {
              tx -= 0.018 * eb;
              ty -= 0.012 * eb;
            }
          }

          const ax = ex.axis || [0, 0, 1];
          const loc = mat4FromAxisAngleTrans(ax, (deg * Math.PI) / 180, tx, ty, tz);
          worldMats[i] = nd.parentIdx >= 0 ? mat4Mul(worldMats[nd.parentIdx], loc) : mat4Mul(ZUP_TO_YUP, loc);

          if (nd.meshIdx !== undefined && rig.gpuMeshes[nd.meshIdx]) {
            gl.uniformMatrix4fv(U.model, false, worldMats[i]);
            const gm = rig.gpuMeshes[nd.meshIdx];
            for (let p = 0; p < gm.prims.length; p++) {
              const pr = gm.prims[p];
              const mSpec = pr.material === 1 ? pal.mat1 : pr.material === 2 ? pal.mat2 : pal.mat0;
              gl.uniform3fv(U.base, mSpec.base);
              gl.uniform3fv(U.f0, mSpec.f0);
              gl.uniform1f(U.rough, mSpec.rough);
              gl.uniform1f(U.metal, mSpec.metal);
              const em = pr.material === 2 && state.finish === "reskin" ? 0.24 + 0.22 * pulse : 0.0;
              gl.uniform1f(U.emissive, em);
              gl.bindVertexArray(pr.vao);
              gl.drawElements(gl.TRIANGLES, pr.count, pr.indexType, 0);
            }
          }
        }
      }

      // Render active botanical fruit inside the palmar cradle when in Fruit Cradle Pose
      if (state.poseMode === "cradle") {
        const f = FRUITS[state.fruitKey] || FRUITS.ripe_raspberry;
        const rMeters = (f.diam_mm * 0.5) * 0.001;
        // Position fruit cleanly in the palmar opposition pocket (CAD meters: x=-0.004, y=-0.028 - 0.55*r, z=0.068)
        const fruitCadMat = mat4FromAxisAngleTrans(
          [0, 0, 1],
          now * 0.0004,
          -0.003,
          -0.025 - 0.55 * rMeters,
          0.066 + 0.020 * state.explodeBlend,
          rMeters,
          rMeters,
          rMeters * f.aspect_z
        );
        const fruitWorld = mat4Mul(ZUP_TO_YUP, fruitCadMat);
        gl.uniformMatrix4fv(U.model, false, fruitWorld);
        gl.uniform3fv(U.base, f.color);
        gl.uniform3fv(U.f0, [0.045, 0.045, 0.045]);
        gl.uniform1f(U.rough, f.roughness);
        gl.uniform1f(U.metal, 0.0);
        gl.uniform1f(U.emissive, 0.06);
        gl.bindVertexArray(fruitSphere.vao);
        gl.drawElements(gl.TRIANGLES, fruitSphere.count, fruitSphere.indexType, 0);
      }

      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }

  selectFruit("ripe_raspberry");
  initWebGlShowroom();
})();
