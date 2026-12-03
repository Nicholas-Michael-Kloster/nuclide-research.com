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
  // LIVE ZERO-CDN WEBGL2 SCULPTOR ANATOMY & INTERLOCKING WEARABLE INSPECTOR
  // =========================================================================

  const COUTURE_SKUS = {
    "MZ-ANATOMY-FULL-VAULT": { sku: "MZ-ANATOMY-FULL-VAULT", name: "Maison Zoe Complete 11-Assembly Sculpted Human Anatomy & Interlocking Couture Vault (DMLS + Master CAD)", category: "couture", unit_price_cents: 4800000, cadence: "bespoke commission + commercial CAD license", thumb: "./assets/plates/zoe-anatomia-photoreal-portrait.jpg" },
    "MZ-HAND-DMANUS5-TI":    { sku: "MZ-HAND-DMANUS5-TI", name: "Maison Zoe Sculpted 5-Fingered Hand & Interlocking Stabilizer Ring Parure (MZ-A4)", category: "couture", unit_price_cents: 1850000, cadence: "numbered titanium commission + licensed CAD", thumb: "./assets/plates/couture-look-03-artisanal-objects.jpg" },
    "MZ-CORSET-SPINE-TI":    { sku: "MZ-CORSET-SPINE-TI", name: "Maison Zoe Sculpted Hourglass Core & Interlocking 12-Rib Spine Corset (MZ-01 / MZ-05)", category: "couture", unit_price_cents: 1450000, cadence: "numbered haute-couture piece + licensed CAD", thumb: "./assets/plates/couture-look-01-titanium-corset.jpg" },
    "MZ-CHASSIS-ZONE-TI":    { sku: "MZ-CHASSIS-ZONE-TI", name: "Maison Zoe 1:1 Sculpted Anatomical Zone + Interlocking Wearable (MZ-A1, MZ-A3, MZ-A5, MZ-06)", category: "couture", unit_price_cents: 1250000, cadence: "per 1:1 sculpted titanium zone + licensed CAD", thumb: "./assets/plates/couture-look-04-tensegrity-cape.jpg" },
    "MZ-COLLAR-CUFF-DUO":    { sku: "MZ-COLLAR-CUFF-DUO", name: "Maison Zoe 2-Tier 4D Auxetic Collar & Sculpted Kinetic Calibration Cuff (MZ-02 & MZ-03)", category: "couture", unit_price_cents: 480000, cadence: "paired wearable edition + licensed CAD", thumb: "./assets/plates/couture-look-05-kinetic-wrist.jpg" },
    "MZ-RING-SPLIT-TI":      { sku: "MZ-RING-SPLIT-TI", name: "Maison Zoe Articulated Phalanx Stabilizer & Hall-Flux Calibration Ring (MZ-04 · US 4-13)", category: "couture", unit_price_cents: 145000, cadence: "numbered titanium/gold jewelry + licensed CAD", thumb: "./assets/plates/couture-look-03-artisanal-objects.jpg" }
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
      code: "MZ-A0-ANATOMY-FULL · 01 ZOE · SCULPTED BODY + FULL PARURE",
      title: "Sculpted Vitruvian Figure & Interlocking Couture Parure",
      desc: "Museum-grade sculpted Vitruvian female anatomy (27,404 body tris) paired with surface-conformal interlocking haute-couture wearables (5,256 wearable tris): clavicle yoke, 8-rib corset, iliac girdle, kinetic wrist cuffs, and phalanx stabilizer rings. Click 'Undock Wearables' to inspect every mechanical docking vector.",
      repairTool: "PAIRED BODY + WEARABLE · SINGLE TORX T5 / M3",
      swapTime: "WEARABLE DOCK < 30 S",
      repairDetail: "Multi-object .3MF separates sculpted anatomy (Object 1) and interlocking couture jewelry (Object 2) for independent or dual-metal DMLS printing.",
      audit: "Watertight 2-Manifold · 0 open edges · 32,660 tris (27,404B + 5,256W)",
      bbox: "167.02 x 139.97 x 423.20 mm (1:4 Atelier / 4x = 1.68 m 1:1)",
      mass: "3,810.49 g Ti-6Al-4V · 868.76 g PA12 (860.16 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + Champagne-Gold PVD Interlocking Parure",
      bom: "Captive M3 / Torx T5 bayonets + N52 Hall-flux & IMU calibration fiducials",
      price: "$48,000", terms: "Complete 11-Assembly Sculptor Vault + Master .STL/.3MF/.SCAD License", sku: "MZ-ANATOMY-FULL-VAULT", base: "./downloads/maison_zoe_full_human_anatomy",
      dist: 0.78,
      pitch: 0.10,
      yaw: 0.24,
    },
    arm_hand: {
      code: "MZ-A4-ARM-HAND · 05 TETRA & GEMMA · PRINTABLE HAND + STABILIZER RINGS",
      title: "Sculpted 5-Fingered Hand & Phalanx Stabilizer Ring Parure",
      desc: "Hero paired system: print the sculpted 1:1 forearm and 5-fingered hand (13,862 tris, machined with 0.42 mm annular phalanx grooves), then slide on 4 sculptural Champagne-Gold stabilizer rings (X-bridge PIP, double-hinge, chevron, and thumb MCP) plus the 5-bearing wrist cuff to stabilize joints and calibrate Hall-flux sensors faster.",
      repairTool: "SLIDE-KEYED PHALANX RINGS · TORX T5 BAYONET",
      swapTime: "RING CALIBRATION < 15 S",
      repairDetail: "Click 'Undock Wearables' to watch all 4 stabilizer rings slide off the fingertips along their exact phalanx axes; embedded N52 fiducials give ReSkin magnetometers instant drift-free calibration.",
      audit: "Watertight 2-Manifold · 0 open edges · 28,142 tris (13,862B + 14,280W)",
      bbox: "129.41 x 83.65 x 258.51 mm (Min Wall >= 2.2 mm)",
      mass: "1,842.33 g Ti-6Al-4V · 420.04 g PA12 (415.88 cm3)",
      process: "DMLS Ti-6Al-4V Hand + Burnished Champagne-Gold PVD Stabilizer Rings",
      bom: "4x Interlocking Hall-flux calibration rings + 5-bearing kinetic wrist cuff + 37.5 mm bayonet plinth",
      price: "$18,500", terms: "1:1 Sculpted Hand + 4 Stabilizer Rings + Multi-Object .3MF/.STL", sku: "MZ-HAND-DMANUS5-TI", base: "./downloads/maison_zoe_arm_dmanus5_module",
      dist: 0.50,
      pitch: 0.14,
      yaw: 0.22,
    },
    corset: {
      code: "MZ-01-CORSET · 03 TOSI · WEARABLE HOURGLASS SHELL + 12 RIBS",
      title: "Sculpted Hourglass Core & Interlocking 12-Rib Spine Corset",
      desc: "True hollow 2.2 mm comfort-beveled wearable hourglass torso shell (11,040 tris) interlocked with 12 surface-conformal titanium rib blades, sculpted sternal shield, and 7 dorsal butterfly-vertebra medallions (16,440 wearable tris) for dignified postural support and rapid strain-sensor calibration.",
      repairTool: "HOLLOW 2.2 MM SHELL · SINGLE TORX T5 / M3",
      swapTime: "RIB / LINER SWAP < 60 S",
      repairDetail: "Anterior sternal shield, 12 contoured rib blades, 7 MR63ZZ butterfly vertebral hinges, and breathable inner torso liner separate cleanly without glue.",
      audit: "Watertight 2-Manifold · 0 open edges · 27,480 tris (11,040B + 16,440W)",
      bbox: "310.08 x 224.98 x 271.16 mm (Min Wall >= 2.2 mm)",
      mass: "542.40 g SLS PA12 Liner + Exoskeleton · 2,379.06 g Full Ti (537.03 cm3)",
      process: "DMLS Ti-6Al-4V Exoskeleton + Breathable SLS TPU-90A / PA12 Liner Shell",
      bom: "12x M3 Torx T5 sternal rib screws + 7x MR63ZZ ceramic butterfly spine hinges",
      price: "$14,500", terms: "Numbered DMLS Ti-6Al-4V Corset + Multi-Object .3MF/.STL/.SCAD", sku: "MZ-CORSET-SPINE-TI", base: "./downloads/maison_zoe_titanium_spine_corset",
      dist: 0.58,
      pitch: 0.16,
      yaw: 0.28,
    },
    cranium: {
      code: "MZ-A1-CRANIUM · 02 GEMMA · PORTRAIT BUST + CERVICAL COLLAR",
      title: "Sculpted Portrait Bust & Cervical Calibration Collar",
      desc: "Gallery portrait bust with sculpted corneal globes, neck, clavicles, and machined Torx T5 pedestal (10,080 tris), paired with an interlocking conformal cervical collar, clavicle drape wings, and crown IMU calibration tiara arc (3,208 wearable tris).",
      repairTool: "KEYED CERVICAL DOCK · TORX T5 PEDESTAL",
      swapTime: "COLLAR SWAP < 30 S",
      repairDetail: "Conformal cervical stabilizer collar, clavicle wings, and crown tiara arc lift cleanly off keyed channels for rapid vestibular and gaze calibration.",
      audit: "Watertight 2-Manifold · 0 open edges · 13,288 tris (10,080B + 3,208W)",
      bbox: "186.00 x 182.28 x 251.62 mm (Min Wall >= 3.0 mm)",
      mass: "2,311.48 g SLS PA12 · 10,138.46 g Solid Ti-6Al-4V (2,288.59 cm3)",
      process: "DMLS Ti-6Al-4V / Gyroid-Infill SLS + Champagne-Gold Calibration Collar",
      bom: "Bayonet pedestal + cervical collar + clavicle wings + crown IMU tiara",
      price: "$12,500", terms: "1:1 Portrait Bust & Cervical Collar + Licensed .STL/.3MF", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_cranial_cervical_module",
      dist: 0.54,
      pitch: 0.12,
      yaw: 0.22,
    },
    pelvis: {
      code: "MZ-A3-PELVIS · 04 MONO · WEARABLE PELVIC SHELL + ILIAC GIRDLE",
      title: "Sculpted Pelvic Shell & Interlocking Iliac Stabilizer",
      desc: "Hollow 2.4 mm comfort-beveled wearable pelvic-hip shell (5,008 tris) paired with dual surface-molded iliac crest couture arches, anterior medallion, sacral butterfly docks, and bilateral 6804 hip-axis gait calibration rings (4,784 wearable tris).",
      repairTool: "HOLLOW 2.4 MM SHELL · DUAL HIP CALIBRATION RINGS",
      swapTime: "FIELD SWAP < 60 S",
      repairDetail: "Iliac couture bands and bilateral hip-axis IMU/bearing rings unbolt cleanly via 8 captive M3 Torx T5 fasteners to calibrate pelvic gait symmetry.",
      audit: "Watertight 2-Manifold · 0 open edges · 9,792 tris (5,008B + 4,784W)",
      bbox: "341.58 x 237.29 x 158.82 mm (Min Wall >= 3.2 mm)",
      mass: "421.70 g SLS PA12 · 1,849.65 g Ti-6Al-4V (417.53 cm3)",
      process: "DMLS Ti-6Al-4V Grade 23 + Champagne-Gold Iliac Couture Arches",
      bom: "2x 6804 hybrid ceramic hip-axis rings + 8 captive M3 Torx screws",
      price: "$12,500", terms: "1:1 Wearable Pelvic Girdle + Licensed Multi-Object .3MF/.STL", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_pelvic_girdle_module",
      dist: 0.56,
      pitch: 0.20,
      yaw: 0.28,
    },
    leg_foot: {
      code: "MZ-A5-LEG-FOOT · 06 ELIZA · SCULPTED LIMB + MALLEOLAR CUFF",
      title: "Sculpted Lower Limb, 5-Toed Foot & Malleolar Stabilizer",
      desc: "1:1 Loop-subdivided sculpted calf, Achilles contour, ankle, and 5-toed plantar foot (9,684 tris) capped with a tibial Torx T5 flange, paired with a conformal malleolar ankle horology cuff and dorsal instep arch stabilizer (2,848 wearable tris).",
      repairTool: "MALLEOLAR GAIT DOCK · TIBIAL TORX T5 FLANGE",
      swapTime: "CUFF SWAP < 45 S",
      repairDetail: "Conformal ankle cuff, bilateral malleolar IMU medallions, and dorsal instep stirrup dock onto the sculpted ankle for lateral stabilization and plantar phase timing.",
      audit: "Watertight 2-Manifold · 0 open edges · 12,532 tris (9,684B + 2,848W)",
      bbox: "118.28 x 227.09 x 326.20 mm (Min Wall >= 3.2 mm)",
      mass: "1,636.79 g SLS PA12 · 7,179.17 g Solid Ti-6Al-4V (1,620.58 cm3)",
      process: "DMLS Ti-6Al-4V / Gyroid SLS + Champagne-Gold Malleolar Stabilizer",
      bom: "Tibial bayonet flange + malleolar ankle cuff + 2 gait IMU medallions",
      price: "$12,500", terms: "1:1 Sculpted Limb & Ankle Stabilizer + Licensed .STL/.3MF", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_lower_limb_foot_module",
      dist: 0.62,
      pitch: 0.16,
      yaw: 0.42,
    },
    collar: {
      code: "MZ-02-COLLAR · 07 SAGE · 2-TIER SADDLE 4D AUXETIC (-22 DEG)",
      title: "Saddle-Contoured 4D Auxetic Collar & Calibration Clasp",
      desc: "2-tier 40-cell re-entrant auxetic honeycomb collar (-22 deg, nu_eff < 0) contoured to the human trapezius and clavicle saddle so it expands smoothly without pinching, finished with interlocking Champagne-Gold magnetic calibration clasps.",
      repairTool: "SLIDE-KEYED MAGNETIC CLASPS · ZERO GLUE",
      swapTime: "CLASP SWAP < 25 S",
      repairDetail: "Sculpted anterior clasp pods house 4 press-fit N52 neodymium magnets and Hall-flux fiducials that mate directly with MZ-A1 and MZ-06.",
      audit: "Watertight 2-Manifold · 0 open edges · 16,384 tris (14,784B + 1,600W)",
      bbox: "162.98 x 152.64 x 62.88 mm (Min Wall >= 1.65 mm)",
      mass: "53.12 g SLS TPU-90A · 199.41 g Ti-6Al-4V (45.01 cm3)",
      process: "SLS TPU-90A 4D Auxetic Lattice + DMLS Ti/Gold Calibration Clasps",
      bom: "4x N52 4x2 mm neodymium clasp & fiducial magnets in removable pods",
      price: "$4,800", terms: "Paired MZ-02 Collar & MZ-03 Cuff Duo + Licensed CAD", sku: "MZ-COLLAR-CUFF-DUO", base: "./downloads/maison_zoe_4d_auxetic_collar",
      dist: 0.34,
      pitch: 0.42,
      yaw: 0.25,
    },
    cuff: {
      code: "MZ-03-CUFF · 08 FLORA · WRIST SADDLE + 5-BEARING BRIDGE",
      title: "Sculpted Kinetic Wrist Cuff & Calibration Bridge",
      desc: "Anatomical oval-saddle brushed-titanium wrist frame (8,640 tris) interlocked with a detachable Champagne-Gold dorsal horological bridge housing 5 miniature MR52ZZ ceramic bearings (4,968 wearable tris) to link forearm IMU telemetry with finger rings.",
      repairTool: "DETACHABLE 5-BEARING HOROLOGY BRIDGE",
      swapTime: "BRIDGE SWAP < 35 S",
      repairDetail: "Wears standalone as kinetic haute horology or docks onto the MZ-A4 printed forearm to synchronize wrist posture with phalanx stabilizer rings.",
      audit: "Watertight 2-Manifold · 0 open edges · 13,608 tris (8,640B + 4,968W)",
      bbox: "73.95 x 57.96 x 60.95 mm (Min Wall >= 2.1 mm)",
      mass: "92.33 g Ti-6Al-4V · 21.05 g PA12 (20.84 cm3)",
      process: "DMLS Ti-6Al-4V Saddle Frame + Champagne-Gold PVD Horology Bridge",
      bom: "5x MR52ZZ hybrid ceramic bearings (2x5x2.5 mm) + 0.6 mm tungsten cables",
      price: "$4,800", terms: "Paired MZ-03 Cuff & MZ-02 Collar Duo + Licensed CAD", sku: "MZ-COLLAR-CUFF-DUO", base: "./downloads/maison_zoe_kinetic_cuff",
      dist: 0.17,
      pitch: 0.34,
      yaw: 0.22,
    },
    ring: {
      code: "MZ-04-RING · 09 LUMEN · PHALANX STABILIZER & HALL-FLUX RING",
      title: "Articulated Phalanx Stabilizer & Calibration Ring",
      desc: "Twin comfort-beveled Ti-6Al-4V phalanx cradles (3,584 tris) united by an interlocking Champagne-Gold X-cross knuckle stabilizer bridge and dual dorsal N52 Hall-flux calibration bezels (2,192 wearable tris). Fits both human fingers and MZ-A4 printed hands.",
      repairTool: "HUMAN + PRINTED HAND FIT · US 4-13 PARAMETRIC",
      swapTime: "CROWN SWAP < 15 S",
      repairDetail: "Stabilizes lateral PIP joint play while passive Hall-flux fiducials accelerate tactile/pose adaptation; OpenSCAD source resizes cleanly across US 4-13.",
      audit: "Watertight 2-Manifold · 0 open edges · 5,776 tris (3,584B + 2,192W)",
      bbox: "24.87 x 23.33 x 17.90 mm (US 7 / 17.30 mm ID · Min Wall >= 2.3 mm)",
      mass: "6.31 g Ti-6Al-4V/Gold · 1.44 g PA12 (1.42 cm3)",
      process: "DMLS Ti-6Al-4V Cradle + 18k Champagne-Gold PVD or Cast Platinum Crown",
      bom: "Twin comfort phalanx bands + X-stabilizer bridge + 2x N52 Hall-flux bezels",
      price: "$1,450", terms: "Numbered Ti/Gold Stabilizer Ring + Parametric US 4-13 CAD", sku: "MZ-RING-SPLIT-TI", base: "./downloads/maison_zoe_split_ring",
      dist: 0.062,
      pitch: 0.36,
      yaw: 0.26,
    },
    spinal_harness: {
      code: "MZ-05-SPINAL-HARNESS · 10 TETRA & ZOE · BUTTERFLY SPINE + SCAPULAR SADDLES",
      title: "Sculpted Dorsal Spinal Recovery Tensegrity Exoskeleton",
      desc: "Eleven sculpted butterfly-vertebra medallions molded directly to natural C7-L1 kyphosis (7,816 tris), interlocked with surface-conformal over-shoulder scapular couture saddles and eight braided-tungsten tensegrity cables with swaged ferrules (11,072 wearable tris). Non-clinical ergonomic study.",
      repairTool: "SCAPULAR SADDLES · SINGLE TORX T5 / M3",
      swapTime: "FIELD SWAP < 60 S",
      repairDetail: "Every sculpted butterfly vertebra, MR63ZZ ceramic hinge, over-shoulder scapular saddle, and tension cable replaces independently with zero adhesives.",
      audit: "Watertight 2-Manifold · 0 open edges · 18,888 tris (7,816B + 11,072W)",
      bbox: "307.24 x 140.61 x 305.49 mm (Min Wall >= 2.1 mm)",
      mass: "619.65 g Ti-6Al-4V · 141.27 g PA12 (139.88 cm3)",
      process: "DMLS Ti-6Al-4V Butterfly Spine + Champagne-Gold Scapular Saddles",
      bom: "11x MR63ZZ ceramic bearings + 8x tungsten cables + 6 Torx T5 cape bosses",
      price: "$14,500", terms: "Numbered DMLS Exoskeleton + Multi-Object .3MF/.STL/.SCAD", sku: "MZ-CORSET-SPINE-TI", base: "./downloads/maison_zoe_dorsal_spinal_harness",
      dist: 0.62,
      pitch: 0.16,
      yaw: 2.75,
    },
    cervical_yoke: {
      code: "MZ-06-CERVICAL-YOKE · 11 GEMMA & ZOE · CONFORMAL CLAVICLE YOKE",
      title: "Sculpted Cervical-Clavicle Couture Yoke",
      desc: "Surface-molded C6-T1 cervical saddle collar (1,232 tris) sweeping into interlocking bifurcated S-curved clavicle couture wings, sculpted acromial shoulder drape rings, and recessed Torx T5 sternal clasps (5,072 wearable tris). Mates directly with MZ-A1 and MZ-05.",
      repairTool: "RECESSED STERNAL CLASPS · ACROMIAL RINGS",
      swapTime: "FIELD SWAP < 35 S",
      repairDetail: "Four recessed M3 Torx T5 sternal-clavicle fasteners and acromial drape rings service cleanly with one T5 driver; non-clinical ergonomic design study.",
      audit: "Watertight 2-Manifold · 0 open edges · 6,304 tris (1,232B + 5,072W)",
      bbox: "391.82 x 150.16 x 80.90 mm (Min Wall >= 2.4 mm)",
      mass: "394.01 g Ti-6Al-4V · 89.83 g PA12 (88.94 cm3)",
      process: "DMLS Ti-6Al-4V Neck Saddle + Champagne-Gold Clavicle Wings",
      bom: "4x recessed M3 Torx T5 sternal clasps + bilateral acromial drape rings",
      price: "$12,500", terms: "1:1 Sculpted Clavicle Yoke + Licensed .STL/.3MF/.SCAD/.OBJ", sku: "MZ-CHASSIS-ZONE-TI", base: "./downloads/maison_zoe_cervical_clavicle_yoke",
      dist: 0.58,
      pitch: 0.28,
      yaw: 0.20,
    },
  };

  // Dual-material pairings: [Body Chassis, Interlocking Couture Wearable]
  const FINISHES = {
    titanium: {
      base: [0.68, 0.70, 0.74], f0: [0.78, 0.80, 0.85], rough: 0.29, metal: 0.88,
      wBase: [0.84, 0.68, 0.38], wF0: [0.96, 0.80, 0.46], wRough: 0.21, wMetal: 0.94,
    },
    obsidian: {
      base: [0.11, 0.11, 0.14], f0: [0.38, 0.38, 0.44], rough: 0.24, metal: 0.82,
      wBase: [0.85, 0.69, 0.39], wF0: [0.96, 0.81, 0.48], wRough: 0.20, wMetal: 0.94,
    },
    alabaster: {
      base: [0.86, 0.83, 0.77], f0: [0.05, 0.05, 0.05], rough: 0.44, metal: 0.06,
      wBase: [0.78, 0.64, 0.44], wF0: [0.90, 0.76, 0.56], wRough: 0.23, wMetal: 0.90,
    },
    champagne: {
      base: [0.82, 0.66, 0.36], f0: [0.95, 0.78, 0.44], rough: 0.24, metal: 0.92,
      wBase: [0.74, 0.76, 0.80], wF0: [0.86, 0.88, 0.92], wRough: 0.22, wMetal: 0.92,
    },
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
  layout(location=2) in vec4 aDockRole;
  uniform mat4 uVP;
  uniform mat4 uModel;
  uniform float uExplode;
  uniform float uUndock;
  out vec3 vPos;
  out vec3 vLocal;
  out vec3 vNorm;
  out float vRole;
  void main() {
    vec3 p = aPos;
    if (uUndock > 0.0005 && aDockRole.w > 0.20) {
      p += aDockRole.xyz * uUndock;
    }
    if (uExplode > 0.001) {
      vec3 rad = vec3(p.x, p.y, 0.0);
      float rl = length(rad);
      vec3 dir = rl > 1e-4 ? rad / rl : vec3(sign(p.x + 1e-5), 0.0, 0.0);
      float wBoost = aDockRole.w > 0.20 ? 1.55 : 0.75;
      p.xy += dir.xy * (0.014 * uExplode * wBoost);
      p.z += 0.007 * uExplode * sign(p.z);
    }
    vec4 wp = uModel * vec4(p, 1.0);
    vPos = wp.xyz;
    vLocal = aPos;
    vNorm = normalize(mat3(uModel) * aNorm);
    vRole = aDockRole.w;
    gl_Position = uVP * wp;
  }`;

  const FS = `#version 300 es
  precision highp float;
  in vec3 vPos;
  in vec3 vLocal;
  in vec3 vNorm;
  in float vRole;
  out vec4 fragColor;
  uniform vec3 uCam;
  uniform vec3 uBase;
  uniform vec3 uF0;
  uniform float uRough;
  uniform float uMetal;
  uniform vec3 uWBase;
  uniform vec3 uWF0;
  uniform float uWRough;
  uniform float uWMetal;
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

    // Blend Body Part (0.0), Hardware Fiducial/Plinth (0.5), and Couture Wearable (1.0)
    float isWear = smoothstep(0.62, 0.88, vRole);
    float isHard = smoothstep(0.22, 0.42, vRole) * (1.0 - isWear);

    vec3 hBase = mix(uBase * 0.72, uWBase * 0.92, 0.45);
    vec3 hF0   = mix(uF0, uWF0, 0.55);
    vec3 mBase = mix(mix(uBase, hBase, isHard), uWBase, isWear);
    vec3 mF0   = mix(mix(uF0,   hF0,   isHard), uWF0,   isWear);
    float mRough = mix(mix(uRough, 0.20, isHard), uWRough, isWear);
    float mMetal = mix(mix(uMetal, 0.92, isHard), uWMetal, isWear);

    float grain = 0.955 + 0.045 * sin(vLocal.z * 520.0 + vLocal.x * 180.0);
    vec3 albedo = mBase * grain;

    vec3 L1 = normalize(mix(vec3(1.25, 1.75, 1.85), vec3(0.85, 2.25, 1.10), uSpot));
    vec3 L2 = normalize(vec3(-1.55, 0.55, 1.15));
    vec3 L3 = normalize(vec3(-0.45, 1.25, -1.75));
    vec3 C1 = mix(vec3(1.68, 1.60, 1.50), vec3(2.38, 2.10, 1.74), uSpot);
    vec3 C2 = mix(vec3(0.58, 0.66, 0.80), vec3(0.16, 0.20, 0.28), uSpot);
    vec3 C3 = mix(vec3(1.10, 0.86, 0.64), vec3(1.72, 1.18, 0.52), uSpot);

    vec3 col = vec3(0.0);
    vec3 Ls[3] = vec3[3](L1, L2, L3);
    vec3 Cs[3] = vec3[3](C1, C2, C3);
    for (int i = 0; i < 3; i++) {
      vec3 L = Ls[i];
      vec3 H = normalize(L + V);
      float ndl = max(dot(N, L), 0.0);
      vec3 F = F_Schlick(max(dot(H, V), 0.0), mF0);
      float D = D_GGX(max(dot(N, H), 0.0), max(0.13, mRough - 0.04 * uSpot));
      vec3 spec = (D * F) * 0.28 * ndl * Cs[i];
      vec3 diff = (vec3(1.0) - F) * (1.0 - mMetal) * albedo * ndl * Cs[i] * 0.68;
      col += diff + spec;
    }
    vec3 R = reflect(-V, N);
    float envTop = smoothstep(-0.25, 0.85, R.y);
    vec3 env = mix(vec3(0.11, 0.10, 0.13), vec3(0.76, 0.73, 0.69), envTop) * mix(1.0, 0.45, uSpot);
    float fres = pow(1.0 - ndv, 3.5);
    col += albedo * env * (0.30 + 0.62 * mMetal) + mF0 * fres * mix(0.40, 0.70, uSpot);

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
    wBase: gl.getUniformLocation(prog, "uWBase"),
    wF0: gl.getUniformLocation(prog, "uWF0"),
    wRough: gl.getUniformLocation(prog, "uWRough"),
    wMetal: gl.getUniformLocation(prog, "uWMetal"),
    explode: gl.getUniformLocation(prog, "uExplode"),
    undock: gl.getUniformLocation(prog, "uUndock"),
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
      return {
        off: binOff + (bv.byteOffset || 0) + (acc.byteOffset || 0),
        len: bv.byteLength,
        count: acc.count,
        componentType: acc.componentType,
      };
    };
    const pv = getView(prim.attributes.POSITION);
    const nv = getView(prim.attributes.NORMAL);
    const cv = prim.attributes.COLOR_0 !== undefined ? getView(prim.attributes.COLOR_0) : null;
    const iv = getView(prim.indices);
    return {
      pos: new Uint8Array(buf, pv.off, pv.len),
      norm: new Uint8Array(buf, nv.off, nv.len),
      col: cv ? new Uint8Array(buf, cv.off, cv.len) : new Float32Array(pv.count * 4),
      idx: new Uint8Array(buf, iv.off, iv.len),
      iCount: iv.count,
      iType: iv.componentType === 5123 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT,
    };
  }

  const meshCache = {};
  const st = {
    key: "full_anatomy", finish: "titanium",
    spot: 0, explode: 0, goalExplode: 0, undock: 0, goalUndock: 0, wire: 0,
    autoSpin: true, yaw: 0.24, pitch: 0.10, dist: 0.78, dragging: false, lx: 0, ly: 0,
  };

  async function selectPiece(key) {
    const p = PIECES[key];
    if (!p) return;
    st.key = key;
    st.dist = p.dist;
    st.pitch = p.pitch;
    if (typeof p.yaw === "number") st.yaw = p.yaw;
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
      const vbC = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbC); gl.bufferData(gl.ARRAY_BUFFER, parsed.col, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
      const eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, parsed.idx, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      meshCache[key] = { vao, iCount: parsed.iCount, iType: parsed.iType };
    }
    if (statusEl) statusEl.textContent = p.code + " · DUAL-METAL WEBGL2";
    window.__coutureCadReady = (window.__coutureCadReady || 0) + 1;
  }

  window.__selectCouturePiece = selectPiece;
  window.__setCoutureView = opts => {
    if (!opts) return;
    if (typeof opts.autoSpin === "boolean") st.autoSpin = opts.autoSpin;
    if (typeof opts.yaw === "number") st.yaw = opts.yaw;
    if (typeof opts.pitch === "number") st.pitch = opts.pitch;
    if (typeof opts.dist === "number") st.dist = opts.dist;
    if (typeof opts.undock === "number") { st.undock = opts.undock; st.goalUndock = opts.undock; }
    if (typeof opts.spot === "number") st.spot = opts.spot;
    if (typeof opts.finish === "string") st.finish = opts.finish;
  };

  document.querySelectorAll(".piece-tab").forEach(b => b.addEventListener("click", () => selectPiece(b.getAttribute("data-piece"))));
  const mainBuyBtn = document.getElementById("btnAcquirePiece");
  if (mainBuyBtn) mainBuyBtn.addEventListener("click", () => acquireCoutureSku(mainBuyBtn.getAttribute("data-buy-sku")));
  document.querySelectorAll(".finish-btn").forEach(b => b.addEventListener("click", () => {
    st.finish = b.getAttribute("data-finish") || "titanium";
    document.querySelectorAll(".finish-btn").forEach(x => x.classList.toggle("is-active", x === b));
  }));

  const bindHorology = (id, prop, activeLabel, idleLabel) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      st[prop] = st[prop] ? 0 : 1;
      el.classList.toggle("is-active", Boolean(st[prop]));
      el.setAttribute("aria-pressed", st[prop] ? "true" : "false");
      if (activeLabel && idleLabel) el.textContent = st[prop] ? activeLabel : idleLabel;
    });
  };
  bindHorology("btnCoutureDock", "goalUndock", "\u2726 Dock Wearables", "\u2726 Undock Wearables");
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
    if (!st.dragging && st.autoSpin) st.yaw += dt * 0.26;
    st.explode += (st.goalExplode - st.explode) * Math.min(1, dt * 7.5);
    st.undock += (st.goalUndock - st.undock) * Math.min(1, dt * 6.5);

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
      gl.uniform3fv(U.wBase, f.wBase);
      gl.uniform3fv(U.wF0, f.wF0);
      gl.uniform1f(U.wRough, f.wRough);
      gl.uniform1f(U.wMetal, f.wMetal);
      gl.uniform1f(U.explode, st.explode);
      gl.uniform1f(U.undock, st.undock);
      gl.uniform1f(U.spot, st.spot);
      gl.uniform1f(U.wire, st.wire);
      gl.bindVertexArray(m.vao);
      gl.drawElements(gl.TRIANGLES, m.iCount, m.iType, 0);
    }
    requestAnimationFrame(frame);
  }

  selectPiece("full_anatomy").catch(err => {
    if (statusEl) statusEl.textContent = "3D preview unavailable - licensed STL/3MF acquisition active";
    console.error(err);
  });
  requestAnimationFrame(frame);
})();
