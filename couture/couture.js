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
  if (lb) lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && lb && !lb.hidden) closeLightbox();
  });

  // =========================================================================
  // LIVE ZERO-CDN WEBGL2 3D MODULAR FULL ANATOMY & COUTURE CAD INSPECTOR
  // =========================================================================
  
  const COUTURE_SKUS = {
    "MZ-ANATOMY-FULL-VAULT": { sku: "MZ-ANATOMY-FULL-VAULT", name: "Maison Zoe Complete 9-Assembly Modular Human Anatomy & Couture Vault (DMLS + Master CAD)", category: "couture", unit_price_cents: 4800000, cadence: "bespoke commission + commercial CAD license", thumb: "./assets/plates/zoe-anatomia-photoreal-portrait.jpg" },
    "MZ-HAND-DMANUS5-TI":    { sku: "MZ-HAND-DMANUS5-TI", name: "Maison Zoe Modular Forearm & 5-Fingered D'Manus-5 Titanium Hand (MZ-A4)", category: "couture", unit_price_cents: 1850000, cadence: "numbered titanium commission + licensed CAD", thumb: "./assets/plates/couture-look-02-dmanus-gauntlet.jpg" },
    "MZ-CORSET-SPINE-TI":    { sku: "MZ-CORSET-SPINE-TI", name: "Maison Zoe Modular 12-Rib Ti-6Al-4V Vertebral Spine Corset (MZ-01 / MZ-A2)", category: "couture", unit_price_cents: 1450000, cadence: "numbered haute-couture piece + licensed CAD", thumb: "./assets/plates/couture-look-01-titanium-corset.jpg" },
    "MZ-CHASSIS-ZONE-TI":    { sku: "MZ-CHASSIS-ZONE-TI", name: "Maison Zoe 1:1 Modular Anatomical Zone (MZ-A1 Cranium, MZ-A3 Pelvis, or MZ-A5 Limb)", category: "couture", unit_price_cents: 1250000, cadence: "per 1:1 modular titanium zone + licensed CAD", thumb: "./assets/plates/couture-look-04-tensegrity-cape.jpg" },
    "MZ-COLLAR-CUFF-DUO":    { sku: "MZ-COLLAR-CUFF-DUO", name: "Maison Zoe 4D Auxetic Honeycomb Collar & Kinetic Titanium Wrist Cuff (MZ-02 & MZ-03)", category: "couture", unit_price_cents: 480000, cadence: "paired wearable edition + licensed CAD", thumb: "./assets/plates/couture-look-05-kinetic-wrist.jpg" },
    "MZ-RING-SPLIT-TI":      { sku: "MZ-RING-SPLIT-TI", name: "Maison Zoe Architectural Titanium Split Ring (MZ-04 · US 4-13 Parametric)", category: "couture", unit_price_cents: 145000, cadence: "numbered titanium jewelry + licensed CAD", thumb: "./assets/plates/couture-look-03-artisanal-objects.jpg" }
  };

  function acquireCoutureSku(skuCode) {
    const meta = COUTURE_SKUS[skuCode];
    if (!meta) { window.location.href = "../shop/index.html#catalog"; return; }
    try {
      const raw = localStorage.getItem("nuclide_shop_cart_v1");
      const parsed = raw ? JSON.parse(raw) : [];
      const list = Array.isArray(parsed) ? parsed : [];
      const found = list.find(x => x && x.sku === skuCode);
      if (found) { found.qty = Math.min(99, (Number(found.qty) || 1) + 1); }
      else { list.push({ ...meta, qty: 1 }); }
      localStorage.setItem("nuclide_shop_cart_v1", JSON.stringify(list));
    } catch (_) {}
    window.location.href = "../shop/index.html#checkout";
  }

  document.querySelectorAll(".couture-buy-btn").forEach(btn => {
    btn.addEventListener("click", () => acquireCoutureSku(btn.getAttribute("data-buy-sku")));
  });

  const PIECES = {
    full_anatomy: {
      code: "MZ-A0-ANATOMY-FULL · 01 ZOE · WATERTIGHT 2-MANIFOLD",
      title: "Maison Zoe Full Modular Human Anatomy Chassis",
      desc: "Complete head-to-foot Vitruvian 8-head articulated titanium anatomy across six interlocking modular zones (cranium, thoracic spine corset, pelvis, bilateral arms with 5-fingered hands, and lower limbs with 5-ray feet). Prints in 1:4 desk edition or scales 4x cleanly to 1:1 stature.",
      repairTool: "REPAIRABILITY 10/10 · SINGLE TORX T5 / M3 DRIVER",
      swapTime: "FIELD SWAP < 75 S",
      repairDetail: "Zero permanent adhesives. 6 universal quick-swap bayonet & dovetail bays (Neck, Sternum, Pelvis, Wrists, Knees); all bearings, limbs, hands, and couture panels swap independently.",
      audit: "Watertight 2-Manifold · 0 open edges · 7,932 tris",
      bbox: "131.00 x 54.42 x 420.52 mm (1:4 Atelier / 4x = 1:1)",
      mass: "258.43 g Ti-6Al-4V · 58.92 g PA12 (58.34 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 or modular 1:1 split across MZ-A1..A5",
      bom: "28 captive M3 / Torx T5 fasteners + MR63ZZ / MR52ZZ ceramic bearing cartridges",
      price: "$48,000", terms: "Complete 9-Assembly Vault + Master .STL/.3MF License", sku: "MZ-ANATOMY-FULL-VAULT", base: "./downloads/maison_zoe_full_human_anatomy",
      dist: 0.82,
      pitch: 0.14,
    },
    cranium: {
      code: "MZ-A1-CRANIUM · 02 GEMMA · 1:1 CRANIAL & C1-C7 NECK",
      title: "Modular Cranial Vault & C1-C7 Cervical Gimbal",
      desc: "1:1 sculpted cranial meridian arches, zygomatic cheek & jawline frame, dual optical sensor rings, removable rear occipital service bay with 4 captive M3 bosses, and C1-C7 cervical gimbal.",
      repairTool: "REPAIRABILITY 10/10 · REAR OCCIPITAL HATCH",
      swapTime: "FIELD SWAP < 45 S",
      repairDetail: "Rear 32 mm occipital service bay opens with 4 captive M3 Torx T5 screws; optical mounts and C1-C2 ceramic bearings swap cleanly without reprinting.",
      audit: "Watertight 2-Manifold · 0 open edges · 6,136 tris",
      bbox: "158.40 x 192.93 x 220.36 mm (Min Wall >= 3.0 mm)",
      mass: "757.86 g Ti-6Al-4V · 172.79 g PA12 (171.07 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 (ASTM F3001) or SLS PA12 Nylon",
      bom: "4x captive M3x10 Torx screws + 2x MR63ZZ ceramic neck gimbal bearings",
      price: "$12,500", terms: "1:1 Cranial/Cervical Zone + Licensed .STL/.3MF (or $48k Full Vault)", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_cranial_cervical_module",
      dist: 0.46,
      pitch: 0.22,
    },
    corset: {
      code: "MZ-01-CORSET · 03 TOSI · 1:1 THORACIC SPINE CORE",
      title: "Modular Titanium Spine Corset (MZ-A2)",
      desc: "Ergonomic 12-rib sculptural vertebral corset upgraded with a rear 32 mm dorsal quick-swap expansion rail, 8 articulated M3 / MR63ZZ ceramic-bearing hinge bosses, and anterior 5 mm silk-lacing eyelets.",
      repairTool: "REPAIRABILITY 10/10 · DORSAL 32 MM RAIL",
      swapTime: "FIELD SWAP < 60 S",
      repairDetail: "Individual rib blades, MR63ZZ vertebral bearings, dorsal expansion modules, and raw silk lacing ribbons swap with a single Torx T5 / M3 driver.",
      audit: "Watertight 2-Manifold · 0 open edges · 11,328 tris",
      bbox: "266.36 x 212.97 x 283.37 mm (Min Wall >= 2.1 mm)",
      mass: "920.30 g Ti-6Al-4V · 209.82 g PA12 (207.74 cm3)",
      process: "DMLS / LPBF Ti-6Al-4V Grade 23 (ASTM F3001) or SLS PA12",
      bom: "8x MR63ZZ ceramic bearings or M3 Ti pins + 1.8 m raw silk ribbon",
      price: "$14,500", terms: "Numbered DMLS Ti-6Al-4V Corset + Licensed .STL/.3MF", sku: "MZ-CORSET-SPINE-TI", base: "./downloads/maison_zoe_titanium_spine_corset",
      dist: 0.58,
      pitch: 0.25,
    },
    pelvis: {
      code: "MZ-A3-PELVIS · 04 MONO · 1:1 PELVIC GIRDLE & HIPS",
      title: "Modular Pelvic Girdle & Dual Hip Gimbal Core",
      desc: "1:1 contoured bilateral iliac crest couture ribs, sacrum load core with rear L5 lumbar bayonet dock, anterior pubic quick-split clasp, and dual drop-in acetabular hip bearing cartridges.",
      repairTool: "REPAIRABILITY 10/10 · DROP-IN HIP CARTRIDGES",
      swapTime: "FIELD SWAP < 75 S",
      repairDetail: "Both 6804 ceramic hip bearing housings, the L5 32 mm lumbar bayonet, and the anterior pubic split clasp unbolt cleanly via 8 captive M3 Torx screws.",
      audit: "Watertight 2-Manifold · 0 open edges · 4,144 tris",
      bbox: "269.31 x 160.50 x 126.51 mm (Min Wall >= 3.4 mm)",
      mass: "1506.54 g Ti-6Al-4V · 343.48 g PA12 (340.08 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 (ASTM F3001) or SLS PA12 Nylon",
      bom: "2x 6804 hybrid ceramic hip bearing cartridges + 8 captive M3 Torx screws",
      price: "$12,500", terms: "1:1 Pelvic & Hip Gimbal Zone + Licensed .STL/.3MF", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_pelvic_girdle_module",
      dist: 0.52,
      pitch: 0.34,
    },
    arm_hand: {
      code: "MZ-A4-ARM-HAND · 05 TETRA · 1:1 FOREARM & D'MANUS-5",
      title: "Modular Forearm & 5-Fingered D'Manus-5 Hand",
      desc: "1:1 sculpted radius/ulna forearm exoskeleton with dorsal 24 mm tendon-drive bay, quick-disconnect wrist bayonet ring, ergonomic metacarpal palm, and all five articulated fingers with ceramic bearing knuckles.",
      repairTool: "REPAIRABILITY 10/10 · PER-FINGER CARTRIDGES",
      swapTime: "FIELD SWAP < 60 S",
      repairDetail: "Each individual finger, MR52ZZ ceramic joint bearing, 0.6 mm braided tungsten tendon, and 4D silicone fingertip sleeve replaces independently with a single Torx T5 driver.",
      audit: "Watertight 2-Manifold · 0 open edges · 4,480 tris",
      bbox: "94.14 x 83.01 x 319.40 mm (Min Wall >= 2.2 mm)",
      mass: "695.07 g Ti-6Al-4V · 158.47 g PA12 (156.90 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + overmolded 4D silicone fingertip sleeves",
      bom: "15x MR52ZZ ceramic bearings + 0.6 mm tungsten micro-tendons + wrist bayonet",
      price: "$18,500", terms: "1:1 Forearm & D'Manus-5 Hand + Licensed .STL/.3MF", sku: "MZ-HAND-DMANUS5-TI", base: "./downloads/maison_zoe_arm_dmanus5_module",
      dist: 0.62,
      pitch: 0.18,
    },
    leg_foot: {
      code: "MZ-A5-LEG-FOOT · 06 ELIZA · 1:1 KNEE, TIBIA & 5-RAY FOOT",
      title: "Modular Lower Limb, Knee Cartridge & 5-Ray Foot",
      desc: "1:1 sculpted anterior tibial crest and fibular struts anchored between a drop-in double-hinge knee bearing cartridge, talus ankle gimbal, and contoured 5-ray plantar foot architecture.",
      repairTool: "REPAIRABILITY 10/10 · SERVICEABLE KNEE & SOLE",
      swapTime: "FIELD SWAP < 75 S",
      repairDetail: "Anterior 24 mm tibial expansion rail, 6802 knee cartridge, ankle gimbal race, and snap-in TPU-90A plantar grip sole swap independently via single Torx T5 driver.",
      audit: "Watertight 2-Manifold · 0 open edges · 2,808 tris",
      bbox: "67.58 x 224.69 x 313.00 mm (Min Wall >= 3.5 mm)",
      mass: "636.00 g Ti-6Al-4V · 145.00 g PA12 (143.57 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + SLS TPU-90A replaceable plantar sole",
      bom: "2x 6802 ceramic knee bearings + ankle gimbal + 8 captive M3 screws",
      price: "$12,500", terms: "1:1 Lower Limb & 5-Ray Foot Zone + Licensed .STL/.3MF", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_lower_limb_foot_module",
      dist: 0.66,
      pitch: 0.22,
    },
    collar: {
      code: "MZ-02-COLLAR · 07 SAGE · 4D AUXETIC (-22 DEG)",
      title: "4D Auxetic Honeycomb Collar & Clasp",
      desc: "18-cell re-entrant auxetic (nu_eff < 0) sculptural neck collar that flexes ergonomically around the collarbone without pinching, complete with split-front clasp blocks and removable N52 magnet pods.",
      repairTool: "REPAIRABILITY 10/10 · TOOL-FREE CLASP PODS",
      swapTime: "FIELD SWAP < 30 S",
      repairDetail: "Press-fit N52 neodymium clasp magnets and optional platinum-cure silicone inner neck comfort liner swap cleanly with zero glue.",
      audit: "Watertight 2-Manifold · 0 open edges · 8,552 tris",
      bbox: "159.18 x 160.98 x 60.73 mm (Min Wall >= 1.65 mm)",
      mass: "49.19 g TPU-90A · 184.67 g Ti-6Al-4V (41.69 cm3)",
      process: "SLS TPU-90A (4D auxetic drape) or DMLS Ti-6Al-4V / PA12",
      bom: "4x N52 4x2 mm neodymium disc magnets in removable front clasp bores",
      price: "$4,800", terms: "Paired MZ-02 Collar & MZ-03 Cuff Duo + Licensed CAD", sku: "MZ-COLLAR-CUFF-DUO", base: "./downloads/maison_zoe_4d_auxetic_collar",
      dist: 0.34,
      pitch: 0.52,
    },
    cuff: {
      code: "MZ-03-CUFF · 08 FLORA · KINETIC TITANIUM HOROLOGY",
      title: "Kinetic Titanium Wrist Cuff",
      desc: "Ergonomic split brushed-titanium wrist cuff engineered with triple structural rails, 5 dorsal tendon strut bridges, and serviceable MR52ZZ miniature hybrid ceramic bearing seats.",
      repairTool: "REPAIRABILITY 10/10 · SERVICEABLE BEARING SEATS",
      swapTime: "FIELD SWAP < 45 S",
      repairDetail: "All 5 dorsal MR52ZZ ceramic bearings and 0.6 mm braided tungsten decorative micro-tendons swap cleanly without altering the titanium chassis.",
      audit: "Watertight 2-Manifold · 0 open edges · 6,492 tris",
      bbox: "75.51 x 56.12 x 57.67 mm (Min Wall >= 2.1 mm)",
      mass: "83.41 g Ti-6Al-4V · 19.02 g PA12 (18.83 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 or 316L Stainless Steel",
      bom: "5x MR52ZZ ceramic bearings (2x5x2.5 mm) + 0.6 mm tungsten cable",
      price: "$4,800", terms: "Paired MZ-03 Cuff & MZ-02 Collar Duo + Licensed CAD", sku: "MZ-COLLAR-CUFF-DUO", base: "./downloads/maison_zoe_kinetic_cuff",
      dist: 0.17,
      pitch: 0.38,
    },
    ring: {
      code: "MZ-04-RING · 09 LUMEN · US SIZE 7 (17.3 MM ID)",
      title: "Architectural Titanium Split Ring",
      desc: "Monolithic chamfered titanium split-band ring with tapered sculptural crown, comfort-fit inner bevel, and precision 10-degree architectural tension split. Infinitely refinishable lifetime heirloom.",
      repairTool: "REPAIRABILITY 10/10 · MONOLITHIC HEIRLOOM",
      swapTime: "CROWN INSERT < 15 S",
      repairDetail: "Zero wear fasteners; parametric inner diameter resizes cleanly across US 4-13 and tension-split crown accepts optional snap-in stone or NFC tile.",
      audit: "Watertight 2-Manifold · 0 open edges · 2,432 tris",
      bbox: "23.06 x 23.10 x 7.80 mm (Min Wall >= 2.5 mm)",
      mass: "4.55 g Ti-6Al-4V · 1.04 g PA12 (1.03 cm3)",
      process: "DMLS Ti-6Al-4V, 316L Steel, or Lost-Wax Sterling / Platinum",
      bom: "Single-piece monolithic printable sculptural heirloom",
      price: "$1,450", terms: "Numbered Ti-6Al-4V Ring + Parametric US 4-13 CAD", sku: "MZ-RING-SPLIT-TI", base: "./downloads/maison_zoe_split_ring",
      dist: 0.056,
      pitch: 0.55,
    },
    spinal_harness: {
      code: "MZ-05-SPINAL-HARNESS · 10 TETRA & ZOE · DORSAL SPINAL RECOVERY",
      title: "Dorsal Spinal Recovery Tensegrity Harness",
      desc: "Eleven interlocking bead-blasted Ti-6Al-4V thoracic vertebral segments following natural kyphosis, bilateral contoured scapular yokes, ten MR63ZZ hinge barrels and eight braided-tungsten tensegrity cables with swaged ferrules. Non-clinical ergonomic design study.",
      repairTool: "REPAIRABILITY 10/10 · SINGLE TORX T5 / M3 DRIVER",
      swapTime: "FIELD SWAP < 60 S",
      repairDetail: "Every vertebral block, MR63ZZ bearing, tension cable and silicone liner swaps independently with one Torx T5 driver; zero permanent adhesives.",
      audit: "Watertight 2-Manifold · 0 open edges · 8,224 tris",
      bbox: "285.18 x 80.49 x 289.00 mm (Min Wall >= 2.1 mm)",
      mass: "653.81 g Ti-6Al-4V · 149.06 g PA12 (147.59 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + SLS TPU-90A breathable liners",
      bom: "10x MR63ZZ ceramic bearings + 8x 1.2 mm tungsten cables + 6 captive M3 Torx T5 yoke bosses",
      price: "$14,500", terms: "Numbered DMLS Harness + Licensed .STL/.3MF/.SCAD/.OBJ", sku: "MZ-CORSET-SPINE-TI", base: "./downloads/maison_zoe_dorsal_spinal_harness",
      dist: 0.62,
      pitch: 0.20,
    },
    cervical_yoke: {
      code: "MZ-06-CERVICAL-YOKE · 11 GEMMA & ZOE · CERVICAL-CLAVICLE SUPPORT",
      title: "Modular Cervical-Clavicle Support Yoke",
      desc: "Open-front sculpted C6-T1 titanium collar sweeping into bilateral clavicle wings and symmetric acromial anchor rings, with recessed Torx T5 anterior clasp bosses and snap-in breathable silicone liners. Non-clinical ergonomic design study.",
      repairTool: "REPAIRABILITY 10/10 · RECESSED ANTERIOR CLASPS",
      swapTime: "FIELD SWAP < 35 S",
      repairDetail: "Four recessed M3 Torx T5 clasp fasteners and snap-in silicone cervical liners replace without tools beyond one T5 driver; acromial rings dock to the MZ-05 harness.",
      audit: "Watertight 2-Manifold · 0 open edges · 5,456 tris",
      bbox: "337.56 x 135.21 x 48.77 mm (Min Wall >= 2.4 mm)",
      mass: "398.23 g Ti-6Al-4V · 90.79 g PA12 (89.90 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + overmolded 4D silicone comfort liner",
      bom: "4x recessed M3 Torx T5 fasteners + 2x platinum-cure silicone cervical liners",
      price: "$12,500", terms: "1:1 Cervical-Clavicle Zone + Licensed .STL/.3MF/.SCAD/.OBJ", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_cervical_clavicle_yoke",
      dist: 0.58,
      pitch: 0.30,
    },
  };

  const FINISHES = {
    titanium: { base: [0.68, 0.70, 0.74], f0: [0.78, 0.80, 0.84], rough: 0.28, metal: 0.88 },
    obsidian: { base: [0.10, 0.10, 0.12], f0: [0.36, 0.36, 0.42], rough: 0.22, metal: 0.82 },
    alabaster: { base: [0.84, 0.81, 0.75], f0: [0.05, 0.05, 0.05], rough: 0.48, metal: 0.05 },
    champagne: { base: [0.82, 0.66, 0.36], f0: [0.95, 0.78, 0.44], rough: 0.24, metal: 0.92 },
  };

  const canvas = document.getElementById("cadCanvas");
  const statusEl = document.getElementById("cadStatus");
  if (!canvas) return;
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, depth: true, preserveDrawingBuffer: true });
  if (!gl) {
    if (statusEl) statusEl.textContent = "WebGL2 unavailable - licensed STL/3MF acquisition active";
    return;
  }

  const VS = `#version 300 es
  precision highp float;
  layout(location=0) in vec3 aPos;
  layout(location=1) in vec3 aNorm;
  uniform mat4 uVP;
  uniform mat4 uModel;
  uniform float uExplode;
  out vec3 vPos;
  out vec3 vLocal;
  out vec3 vNorm;
  void main() {
    vec3 p = aPos;
    if (uExplode > 0.001) {
      vec3 rad = vec3(p.x, p.y, 0.0);
      float rl = length(rad);
      vec3 dir = rl > 1e-4 ? rad / rl : vec3(sign(p.x + 1e-5), 0.0, 0.0);
      float band = sign(sin(p.z * 52.0));
      p.xy += dir.xy * (0.014 * uExplode * (0.65 + 0.35 * band));
      p.z += 0.008 * uExplode * sign(p.z);
    }
    vec4 wp = uModel * vec4(p, 1.0);
    vPos = wp.xyz;
    vLocal = aPos;
    vNorm = normalize(mat3(uModel) * aNorm);
    gl_Position = uVP * wp;
  }`;

  const FS = `#version 300 es
  precision highp float;
  in vec3 vPos;
  in vec3 vLocal;
  in vec3 vNorm;
  out vec4 fragColor;
  uniform vec3 uCam;
  uniform vec3 uBase;
  uniform vec3 uF0;
  uniform float uRough;
  uniform float uMetal;
  uniform float uSpot;
  uniform float uWire;

  float D_GGX(float ndh, float r) {
    float a = r * r, a2 = a * a;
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

    float grain = 0.94 + 0.06 * sin(vPos.y * 420.0 + vPos.x * 160.0);
    vec3 albedo = uBase * grain;

    vec3 L1 = normalize(mix(vec3(1.4, 1.8, 1.6), vec3(0.85, 2.25, 0.95), uSpot));
    vec3 L2 = normalize(vec3(-1.5, 0.6, 1.2));
    vec3 L3 = normalize(vec3(-0.6, 1.2, -1.8));
    vec3 C1 = mix(vec3(1.65, 1.58, 1.48), vec3(2.35, 2.08, 1.72), uSpot);
    vec3 C2 = mix(vec3(0.55, 0.64, 0.78), vec3(0.14, 0.18, 0.26), uSpot);
    vec3 C3 = mix(vec3(1.05, 0.82, 0.62), vec3(1.65, 1.12, 0.48), uSpot);

    vec3 col = vec3(0.0);
    vec3 Ls[3] = vec3[3](L1, L2, L3);
    vec3 Cs[3] = vec3[3](C1, C2, C3);
    for (int i = 0; i < 3; i++) {
      vec3 L = Ls[i];
      vec3 H = normalize(L + V);
      float ndl = max(dot(N, L), 0.0);
      vec3 F = F_Schlick(max(dot(H, V), 0.0), uF0);
      float D = D_GGX(max(dot(N, H), 0.0), max(0.14, uRough - 0.05 * uSpot));
      vec3 spec = (D * F) * 0.28 * ndl * Cs[i];
      vec3 diff = (vec3(1.0) - F) * (1.0 - uMetal) * albedo * ndl * Cs[i] * 0.65;
      col += diff + spec;
    }
    vec3 R = reflect(-V, N);
    float envTop = smoothstep(-0.2, 0.85, R.y);
    vec3 env = mix(vec3(0.10, 0.09, 0.12), vec3(0.72, 0.70, 0.68), envTop) * mix(1.0, 0.42, uSpot);
    float fres = pow(1.0 - ndv, 3.6);
    col += albedo * env * (0.28 + 0.62 * uMetal) + uF0 * fres * mix(0.42, 0.72, uSpot);

    if (uWire > 0.001) {
      float edge = clamp(length(fwidth(vNorm)) * 2.4 + length(fwidth(sin(vLocal * 260.0))) * 0.18, 0.0, 1.0);
      col = mix(col, vec3(0.95, 0.78, 0.42), edge * 0.62 * uWire);
    }

    col = pow(aces(col), vec3(1.0 / 2.2));
    fragColor = vec4(col, 1.0);
  }`;

  function sh(t, s) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    return o;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);

  const U = {
    vp: gl.getUniformLocation(prog, "uVP"),
    model: gl.getUniformLocation(prog, "uModel"),
    cam: gl.getUniformLocation(prog, "uCam"),
    base: gl.getUniformLocation(prog, "uBase"),
    f0: gl.getUniformLocation(prog, "uF0"),
    rough: gl.getUniformLocation(prog, "uRough"),
    metal: gl.getUniformLocation(prog, "uMetal"),
    explode: gl.getUniformLocation(prog, "uExplode"),
    spot: gl.getUniformLocation(prog, "uSpot"),
    wire: gl.getUniformLocation(prog, "uWire"),
  };

  function persp(fovy, asp, n, f) {
    const t = 1 / Math.tan(fovy * 0.5), nf = 1 / (n - f);
    return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]);
  }
  function lookAt(e, c, u) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    let zl = Math.hypot(zx, zy, zz) || 1; zx /= zl; zy /= zl; zz /= zl;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx;
    let xl = Math.hypot(xx, xy, xz) || 1; xx /= xl; xy /= xl; xz /= xl;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
      xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
      -(xx * e[0] + xy * e[1] + xz * e[2]),
      -(yx * e[0] + yy * e[1] + yz * e[2]),
      -(zx * e[0] + zy * e[1] + zz * e[2]), 1,
    ]);
  }
  function mul4(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  const ZUP_TO_YUP = new Float32Array([1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1]);

  function parseGlb(buf) {
    const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546C67) throw new Error("Invalid GLB magic");
    const jLen = dv.getUint32(12, true);
    const json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jLen)));
    const binOff = 20 + jLen + 8;
    const prim = json.meshes[0].primitives[0];
    const getView = accIdx => {
      const acc = json.accessors[accIdx];
      const bv = json.bufferViews[acc.bufferView];
      return { off: binOff + (bv.byteOffset || 0) + (acc.byteOffset || 0), len: bv.byteLength, count: acc.count };
    };
    const pv = getView(prim.attributes.POSITION);
    const nv = getView(prim.attributes.NORMAL);
    const iv = getView(prim.indices);
    return {
      pos: new Uint8Array(buf, pv.off, pv.len),
      norm: new Uint8Array(buf, nv.off, nv.len),
      idx: new Uint8Array(buf, iv.off, iv.len),
      iCount: iv.count,
    };
  }

  const meshCache = {};
  const st = { key: "full_anatomy", finish: "titanium", spot: 0, explode: 0, wire: 0, goalExplode: 0, yaw: 0.36, pitch: 0.14, dist: 0.82, dragging: false, lx: 0, ly: 0 };

  async function selectPiece(key) {
    const p = PIECES[key];
    if (!p) return;
    st.key = key;
    st.dist = p.dist;
    st.pitch = p.pitch;
    document.querySelectorAll(".piece-tab").forEach(b => {
      const a = b.getAttribute("data-piece") === key;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", a ? "true" : "false");
    });
    document.getElementById("pCode").textContent = p.code;
    document.getElementById("pTitle").textContent = p.title;
    document.getElementById("pDesc").textContent = p.desc;
    document.getElementById("pRepairTool").textContent = p.repairTool;
    document.getElementById("pSwapTime").textContent = p.swapTime;
    document.getElementById("pRepairDetail").textContent = p.repairDetail;
    document.getElementById("pAudit").textContent = p.audit;
    document.getElementById("pBbox").textContent = p.bbox;
    document.getElementById("pMass").textContent = p.mass;
    document.getElementById("pProcess").textContent = p.process;
    document.getElementById("pBom").textContent = p.bom;
    document.getElementById("pPrice").textContent = p.price;
    document.getElementById("pTerms").textContent = p.terms;
    const acqBtn = document.getElementById("btnAcquirePiece");
    if (acqBtn) {
      acqBtn.setAttribute("data-buy-sku", p.sku);
      acqBtn.textContent = "Acquire Edition (" + p.price + ") \u2192";
    }

    if (!meshCache[key]) {
      if (statusEl) statusEl.textContent = "Loading " + p.title + "...";
      const res = await fetch(p.base + ".glb");
      const parsed = parseGlb(await res.arrayBuffer());
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const vbP = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbP); gl.bufferData(gl.ARRAY_BUFFER, parsed.pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      const vbN = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbN); gl.bufferData(gl.ARRAY_BUFFER, parsed.norm, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
      const eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, parsed.idx, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      meshCache[key] = { vao, iCount: parsed.iCount };
    }
    if (statusEl) statusEl.textContent = p.code + " · LIVE WEBGL2";
    window.__coutureCadReady = (window.__coutureCadReady || 0) + 1;
  }

  document.querySelectorAll(".piece-tab").forEach(b => b.addEventListener("click", () => selectPiece(b.getAttribute("data-piece"))));
  const mainBuyBtn = document.getElementById("btnAcquirePiece");
  if (mainBuyBtn) mainBuyBtn.addEventListener("click", () => acquireCoutureSku(mainBuyBtn.getAttribute("data-buy-sku")));
  document.querySelectorAll(".finish-btn").forEach(b => b.addEventListener("click", () => {
    st.finish = b.getAttribute("data-finish") || "titanium";
    document.querySelectorAll(".finish-btn").forEach(x => x.classList.toggle("is-active", x === b));
  }));
  const bindHorology = (id, prop) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      st[prop] = st[prop] ? 0 : 1;
      el.classList.toggle("is-active", Boolean(st[prop]));
      el.setAttribute("aria-pressed", st[prop] ? "true" : "false");
    });
  };
  bindHorology("btnCoutureSpot", "spot");
  bindHorology("btnCoutureExplode", "goalExplode");
  bindHorology("btnCoutureWire", "wire");


  canvas.addEventListener("pointerdown", e => { st.dragging = true; st.lx = e.clientX; st.ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointerup", () => { st.dragging = false; });
  canvas.addEventListener("pointermove", e => {
    if (!st.dragging) return;
    st.yaw += (e.clientX - st.lx) * 0.01;
    st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + (e.clientY - st.ly) * 0.008));
    st.lx = e.clientX; st.ly = e.clientY;
  });
  canvas.addEventListener("wheel", e => {
    const p = PIECES[st.key];
    st.dist = Math.max(p.dist * 0.45, Math.min(p.dist * 2.2, st.dist * (1 + e.deltaY * 0.001)));
  }, { passive: true });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!st.dragging) st.yaw += dt * 0.30;
    st.explode += (st.goalExplode - st.explode) * Math.min(1, dt * 7.5);

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(2, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(2, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }

    gl.viewport(0, 0, w, h);
    gl.clearColor(st.spot ? 0.022 : 0.055, st.spot ? 0.019 : 0.048, st.spot ? 0.028 : 0.068, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);

    const m = meshCache[st.key];
    if (m) {
      const cam = [
        st.dist * Math.sin(st.yaw) * Math.cos(st.pitch),
        st.dist * Math.sin(st.pitch),
        st.dist * Math.cos(st.yaw) * Math.cos(st.pitch),
      ];
      const vp = mul4(persp(34 * Math.PI / 180, w / h, 0.005, 10.0), lookAt(cam, [0, 0, 0], [0, 1, 0]));
      const f = FINISHES[st.finish] || FINISHES.titanium;
      gl.useProgram(prog);
      gl.uniformMatrix4fv(U.vp, false, vp);
      gl.uniformMatrix4fv(U.model, false, ZUP_TO_YUP);
      gl.uniform3fv(U.cam, cam);
      gl.uniform3fv(U.base, f.base);
      gl.uniform3fv(U.f0, f.f0);
      gl.uniform1f(U.rough, f.rough);
      gl.uniform1f(U.metal, f.metal);
      gl.uniform1f(U.explode, st.explode);
      gl.uniform1f(U.spot, st.spot);
      gl.uniform1f(U.wire, st.wire);
      gl.bindVertexArray(m.vao);
      gl.drawElements(gl.TRIANGLES, m.iCount, gl.UNSIGNED_INT, 0);
    }
    requestAnimationFrame(frame);
  }

  selectPiece("full_anatomy").catch(err => {
    if (statusEl) statusEl.textContent = "3D preview unavailable - licensed STL/3MF acquisition active";
    console.error(err);
  });
  requestAnimationFrame(frame);
})();
