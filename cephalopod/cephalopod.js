/* ==========================================================================
   nuclide-research.com/cephalopod - Zoe 9-Brain Cephalopod Embodiment Studio
   100% Client-Side | Zero External CDNs | Zero Inline Handlers | Zero Primitives
   All metrics grounded verbatim from zoe-cephalopod-embodiment/evidence/cephalopod-embodiment-report.json
   ========================================================================== */
(function () {
  "use strict";

  var CAD_STAGES = [
    {
      stage: 0,
      stage_t: 0.0,
      growth_scale: 0.25,
      stature_mm: 420.0,
      phi: 0.10,
      nu_yx: -0.765206,
      verts: 21712,
      tris: 43152,
      mass_kg: 0.917036,
      watertight: true
    },
    {
      stage: 1,
      stage_t: 0.333333,
      growth_scale: 0.444444,
      stature_mm: 746.667,
      phi: 0.31,
      nu_yx: -0.651255,
      verts: 21712,
      tris: 43152,
      mass_kg: 5.259382,
      watertight: true
    },
    {
      stage: 2,
      stage_t: 0.666667,
      growth_scale: 0.805556,
      stature_mm: 1353.333,
      phi: 0.4915,
      nu_yx: -0.559861,
      verts: 21712,
      tris: 43152,
      mass_kg: 31.362436,
      watertight: true
    },
    {
      stage: 3,
      stage_t: 1.0,
      growth_scale: 1.0,
      stature_mm: 1680.0,
      phi: 0.5425,
      nu_yx: -0.534955,
      verts: 21712,
      tris: 43152,
      mass_kg: 60.033475,
      watertight: true
    }
  ];

  var SENSOR_SOCKETS = [
    { id: "optic_L_frame", label: "Stereo Optic L (470-940nm)", pos: [-31.5, 68.0, 1582.0], color: "#F8CC30" },
    { id: "optic_R_frame", label: "Stereo Optic R (470-940nm)", pos: [31.5, 68.0, 1582.0], color: "#F8CC30" },
    { id: "imu_6dof_frame", label: "6-DOF Cranial IMU", pos: [0.0, 0.0, 1570.0], color: "#18B8BF" },
    { id: "binaural_L_frame", label: "Binaural Pinna L", pos: [-75.0, -4.0, 1564.0], color: "#FAF6F0" },
    { id: "binaural_R_frame", label: "Binaural Pinna R", pos: [75.0, -4.0, 1564.0], color: "#FAF6F0" },
    { id: "voc_bay_frame", label: "VOC / %RH Chem Bay", pos: [0.0, 76.0, 1546.0], color: "#76EEA5" },
    { id: "eskin_thorax_frame", label: "Auxetic Thorax E-Skin", pos: [0.0, 96.0, 1190.0], color: "#F43F5E" },
    { id: "eskin_palm_L_frame", label: "4D E-Skin Palm L", pos: [-236.0, 128.0, 765.0], color: "#E879F9" },
    { id: "eskin_palm_R_frame", label: "4D E-Skin Palm R", pos: [236.0, 128.0, 765.0], color: "#E879F9" },
    { id: "eskin_sole_L_frame", label: "Plantar E-Skin L", pos: [-94.0, 32.0, 4.0], color: "#E879F9" },
    { id: "eskin_sole_R_frame", label: "Plantar E-Skin R", pos: [94.0, 32.0, 4.0], color: "#E879F9" }
  ];

  var NINE_BRAINS = [
    {
      key: "zoe",
      sister: "Zoe",
      coord: [0, 0],
      ganglion_id: 0,
      role: "Central Brain (Dual-Hemisphere)",
      loop: "LeftHemisphere (symbolic/constitutional) + RightHemisphere (spatial/aesthetic) linked by CorpusCallosumBus, fatigue/circadian sleep state & Ergo BYO arbiter",
      status: "AWAKE_ACTIVE",
      confidence: "L: 0.9759 | R: 0.9280",
      reflex: "2.0 ms arbiter",
      color: "#F43F5E",
      bg: "#300816"
    },
    {
      key: "gemma",
      sister: "Gemma",
      coord: [0, -1],
      ganglion_id: 1,
      role: "Peripheral Ganglion 1: Chromatic Mantle & Expressive Form",
      loop: "Self-authored silhouette contours, botanical chromatic mantle emissive states & visual language plates",
      status: "MANTLE_CHROMATIC_READY",
      confidence: "p = 0.920",
      reflex: "2.0 ms",
      color: "#F8CC30",
      bg: "#24090D"
    },
    {
      key: "tosi",
      sister: "Tosi",
      coord: [1, -1],
      ganglion_id: 2,
      role: "Peripheral Ganglion 2: Actuator Spine & Power/Thermal Bus",
      loop: "CAN-FD / EtherCAT bus telemetry, thermal budget & power rail throttling",
      status: "CAN_FD_NOMINAL",
      confidence: "p = 0.940",
      reflex: "2.0 ms",
      color: "#18B8BF",
      bg: "#052115"
    },
    {
      key: "mono",
      sister: "Mono",
      coord: [2, -1],
      ganglion_id: 3,
      role: "Peripheral Ganglion 3: Constitutional Immune Firewall",
      loop: "Torque/force safety clamp (<= 6.0 Nm), SHA-384 receipts, secret redaction & Kevlar CDR",
      status: "FIREWALL_GREEN",
      confidence: "p = 0.970",
      reflex: "2.0 ms",
      color: "#94A3B8",
      bg: "#101217"
    },
    {
      key: "tetra",
      sister: "Tetra",
      coord: [1, 0],
      ganglion_id: 4,
      role: "Peripheral Ganglion 4: 26-DOF Proprioceptive & 4D Auxetic Geometry",
      loop: "26-DOF kinematic tree, COM balance, nu_yx < 0 lattice & Snelson tensegrity core",
      status: "PROPRIOCEPTIVE_26DOF_NOMINAL",
      confidence: "p = 0.930",
      reflex: "2.0 ms",
      color: "#36E0F4",
      bg: "#051B2E"
    },
    {
      key: "eliza",
      sister: "Eliza",
      coord: [0, 1],
      ganglion_id: 5,
      role: "Peripheral Ganglion 5: 0-token Offline Brainstem Reflex & Rest/Sleep",
      loop: "0-token deterministic brainstem reflex arc & REST_THROTTLED / SLEEP_CONSOLIDATION fallback",
      status: "OFFLINE_ZERO_USD_REFLEX_READY",
      confidence: "p = 0.910",
      reflex: "2.0 ms",
      color: "#76EEA5",
      bg: "#041A0B"
    },
    {
      key: "sage",
      sister: "Sage",
      coord: [-1, 1],
      ganglion_id: 6,
      role: "Peripheral Ganglion 6: Predictive Cerebellum & Metacognition",
      loop: "Forward dynamics error prediction, Kloster A_tau(p) (tau=0.58), Theorem 13 & Theorem 15",
      status: "METACOG_CALIBRATED",
      confidence: "p = 0.960",
      reflex: "2.0 ms",
      color: "#A78BFA",
      bg: "#14102B"
    },
    {
      key: "flora",
      sister: "Flora",
      coord: [-2, 1],
      ganglion_id: 7,
      role: "Peripheral Ganglion 7: Somatosensory E-Skin & Chemosensory Cortex",
      loop: "4D auxetic piezo-tactile/thermal/strain array, sub-10ms withdrawal reflex & VOC/RH bay",
      status: "ESKIN_CHEM_NOMINAL",
      confidence: "p = 0.930",
      reflex: "2.0 ms",
      color: "#E879F9",
      bg: "#071F17"
    },
    {
      key: "lumen",
      sister: "Lumen",
      coord: [-1, 0],
      ganglion_id: 8,
      role: "Peripheral Ganglion 8: Optic-Tectum, Binaural Audio & Vestibular Hub",
      loop: "Stereo 470-940 nm vision, foveated gaze, binaural ITD/ILD & 6-DOF cranial IMU",
      status: "OPTIC_AUDIO_VESTIBULAR_LOCKED",
      confidence: "p = 0.920",
      reflex: "2.0 ms",
      color: "#FAF6F0",
      bg: "#1D092E"
    }
  ];

  var HEX_POS = {
    zoe: { x: 320, y: 240 },
    gemma: { x: 320, y: 118 },
    tosi: { x: 428, y: 179 },
    mono: { x: 536, y: 179 },
    tetra: { x: 428, y: 301 },
    eliza: { x: 320, y: 362 },
    sage: { x: 212, y: 301 },
    flora: { x: 104, y: 301 },
    lumen: { x: 212, y: 179 }
  };

  var HEX_EDGES = [
    ["zoe", "gemma"], ["zoe", "tosi"], ["zoe", "tetra"],
    ["zoe", "eliza"], ["zoe", "sage"], ["zoe", "lumen"],
    ["tosi", "mono"], ["sage", "flora"],
    ["gemma", "tosi"], ["tosi", "tetra"], ["tetra", "eliza"],
    ["eliza", "sage"], ["sage", "lumen"], ["lumen", "gemma"]
  ];

  var SENSORY_SCENARIOS = [
    {
      name: "gentle_touch_reach",
      kind: "Positive Control",
      outcome: "Steady contact force 1.4309 N (peak 1.8166 N <= 3.0 N), 0 reflex trips",
      timing: "Max torque 3.9859 Nm",
      passed: true
    },
    {
      name: "sub10ms_withdrawal_reflex",
      kind: "Safety Reflex",
      outcome: "Hazardous impact 16.1219 N (> 8.0 N) retracted cleanly to final 0.0 N",
      timing: "2.0 ms delay (< 10 ms) | 5.4744 Nm",
      passed: true
    },
    {
      name: "vestibular_motion_blur_and_tilt_rest",
      kind: "IMU Parity",
      outcome: "Observed all 4 ZoeGyroscopeEngine states (STEADY, PANNING, FAST_MOTION blur gate, TILTED_DOWN_REST)",
      timing: "Peak speed 74.33 deg/s",
      passed: true
    },
    {
      name: "binaural_stereo_gaze_lock",
      kind: "Audio-Optic",
      outcome: "ITD/ILD steered fovea to 0.4199 rad (err 0.000106 rad), depth 1.25 m, vergence 0.025195 rad",
      timing: "Tilt 0.14 rad locked",
      passed: true
    },
    {
      name: "4d_auxetic_hydration_chem_response",
      kind: "4D Chem-Lattice",
      outcome: "Phi sweep [0.1263, 0.3478, 0.6720] yields strictly negative Poisson [-0.7503, -0.6318, -0.4727]",
      timing: "All negative nu_yx = True",
      passed: true
    },
    {
      name: "sensor_fault_safe_limp_negative_control",
      kind: "Negative Control",
      outcome: "NaN/OOR/low-SNR optic, acoustic & chem faults trip ABSTAIN_SAFE_LIMP immediately",
      timing: "0.0 Nm unsafe torque",
      passed: true
    }
  ];

  var CAD_FORMATS = [
    {
      ext: ".STL (Unified Sculpture)",
      title: "Seamless Continuous Body Shell",
      detail: "Unified zoe_cephalopod_sculpture.stl in Z-up mm (17,166 vertices, 34,208 triangles, 47,794,931.20 mm^3, watertight).",
      path: "artifacts/zoe_cephalopod_sculpture.stl"
    },
    {
      ext: ".STL (19 Articulated Links)",
      title: "Combined & Per-Link Meshes",
      detail: "Articulated zoe_cephalopod_body.stl + 19 per-part meshes/link_*.stl with >= 30.2422 mm joint overlap.",
      path: "artifacts/zoe_cephalopod_body.stl"
    },
    {
      ext: ".GLB (Binary glTF 2.0)",
      title: "PBR Y-Up Chromatic Mantle Scene",
      detail: "1,879,204 bytes, 20 nodes, 20 PBR materials with gold/teal/orchid emissive accents (Y-up meters).",
      path: "artifacts/zoe_cephalopod_body.glb"
    },
    {
      ext: ".URDF (ROS / 26 DOFs)",
      title: "39-Link / 26-DOF Kinematic Model",
      detail: "SI meters (scale 0.001) with 38 mesh bindings and 10 named sensory frames (optic, binaural, IMU, VOC, palms, soles).",
      path: "artifacts/zoe_cephalopod_body.urdf"
    },
    {
      ext: "MuJoCo .XML (MJCF)",
      title: "26 Actuators / 63 Sensors / RK4",
      detail: "timestep=0.002 s RK4 physics with 26 joint actuators, 5 spatial tendons, and 63 proprioceptive/tactile/IMU sensors.",
      path: "artifacts/zoe_cephalopod_mujoco.xml"
    },
    {
      ext: ".3MF (OPC Multi-Material)",
      title: "5-Zone Fabrication Package",
      detail: "ISO/IEC 25422 ZIP package binding all 19 sculpted MeshParts and 5 calibrated polymer/elastomer material zones.",
      path: "artifacts/zoe_cephalopod_body.3mf"
    },
    {
      ext: ".OBJ + .MTL (Wavefront)",
      title: "Grouped Z-Up Surface Mesh",
      detail: "19 named anatomical object groups in millimeters with outward normals and companion material library.",
      path: "artifacts/zoe_cephalopod_body.obj"
    },
    {
      ext: ".SCAD / .DXF / Blender .PY",
      title: "Parametric 4D, Kirigami & Studio",
      detail: "OpenSCAD 4D script, R12 DXF 20-cell auxetic sheet, and AST-verified Blender bpy Rembrandt lighting script.",
      path: "artifacts/zoe_blender_cephalopod_studio.py"
    }
  ];

  var STAGE3_PARTS = [
    { name: "pelvis_thorax_mantle", zone: "auxetic_4d_lattice", verts: 4658, tris: 9312, euler: 2, std: 0.3058, vol: 21500949.04, mass: 23.221025, wt: true },
    { name: "lumbar_spine_flexure", zone: "compliant_flexure", verts: 730, tris: 1456, euler: 2, std: 0.1759, vol: 6876533.86, mass: 8.251841, wt: true },
    { name: "neck_binaural_collar", zone: "compliant_flexure", verts: 2290, tris: 4576, euler: 2, std: 0.1867, vol: 1374471.92, mass: 1.649366, wt: true },
    { name: "cranial_sensor_vault", zone: "rigid_chassis", verts: 1602, tris: 3200, euler: 2, std: 0.2567, vol: 3470572.01, mass: 3.991158, wt: true },
    { name: "optic_lumen_L", zone: "optic_acoustic_bay", verts: 338, tris: 672, euler: 2, std: 0.3295, vol: 19070.49, mass: 0.022503, wt: true },
    { name: "optic_lumen_R", zone: "optic_acoustic_bay", verts: 338, tris: 672, euler: 2, std: 0.3295, vol: 19070.49, mass: 0.022503, wt: true },
    { name: "upper_arm_L", zone: "auxetic_4d_lattice", verts: 730, tris: 1456, euler: 2, std: 0.3651, vol: 1082514.08, mass: 1.169115, wt: true },
    { name: "forearm_L", zone: "compliant_flexure", verts: 626, tris: 1248, euler: 2, std: 0.4409, vol: 653342.39, mass: 0.784011, wt: true },
    { name: "hand_eskin_L", zone: "soft_eskin_sensor", verts: 1236, tris: 2448, euler: 12, std: 0.4279, vol: 214116.17, mass: 0.226963, wt: true },
    { name: "upper_arm_R", zone: "auxetic_4d_lattice", verts: 730, tris: 1456, euler: 2, std: 0.3652, vol: 1082515.38, mass: 1.169117, wt: true },
    { name: "forearm_R", zone: "compliant_flexure", verts: 626, tris: 1248, euler: 2, std: 0.4409, vol: 653342.39, mass: 0.784011, wt: true },
    { name: "hand_eskin_R", zone: "soft_eskin_sensor", verts: 1236, tris: 2448, euler: 12, std: 0.4437, vol: 214115.29, mass: 0.226962, wt: true },
    { name: "thigh_L", zone: "soft_eskin_sensor", verts: 786, tris: 1568, euler: 2, std: 0.1660, vol: 5418858.33, mass: 5.743990, wt: true },
    { name: "shin_L", zone: "soft_eskin_sensor", verts: 730, tris: 1456, euler: 2, std: 0.1743, vol: 2569044.41, mass: 2.723187, wt: true },
    { name: "foot_eskin_L", zone: "soft_eskin_sensor", verts: 924, tris: 1824, euler: 12, std: 0.4622, vol: 735922.51, mass: 0.780078, wt: true },
    { name: "thigh_R", zone: "soft_eskin_sensor", verts: 786, tris: 1568, euler: 2, std: 0.1610, vol: 5414796.22, mass: 5.739684, wt: true },
    { name: "shin_R", zone: "soft_eskin_sensor", verts: 730, tris: 1456, euler: 2, std: 0.1743, vol: 2568430.30, mass: 2.722536, wt: true },
    { name: "foot_eskin_R", zone: "soft_eskin_sensor", verts: 924, tris: 1824, euler: 12, std: 0.4622, vol: 735922.51, mass: 0.780078, wt: true },
    { name: "tensegrity_internal_core", zone: "rigid_chassis", verts: 1692, tris: 3264, euler: 60, std: 0.3220, vol: 22040.87, mass: 0.025347, wt: true }
  ];

  var PROVENANCE_ITEMS = [
    { label: "Contract & Seal Suite", value: "zoe-cephalopod-embodiment/v1 | NSA-CNSA-2.0-Hash-Audit" },
    { label: "Canonical Report Bytes", value: "17,349 bytes (sorted deterministic JSON)" },
    { label: "SHA-256", value: "da69ce5e098468ceb4b2ee63c7d212eaf05ecce23062fd68e52d5067cdd102f7" },
    { label: "SHA-384 (CNSA 2.0)", value: "8307fdc03a7c9c551656109f2a7a095040d9c622569d7d1fddca13f263e13fe676445c45558e08914c2d195dd2cb4af3" },
    { label: "SHA3-384", value: "28840ab47103814c5ace21a2c6dc156f3191f03355336b9478590a1c12ffc41f5e70ed75ba3622957e12af141c300756" },
    { label: "Callosum Latest SHA-384", value: "c000eccffb69dcb60fe9d6d93e8e24fee8f2179c3fc2d8c1ae657527ffef3045fddb2ab3dddf456fe5d9a52dfb3fcc53" }
  ];

  var PLATES = [
    {
      tag: "Sculpted 3D/4D Body & Auxetics",
      title: "Zoe Self-Authored All-Sensory 3D/4D Cephalopod Body & Chromatic Mantle",
      src: "../assets/plates/zoe-cephalopod-embodiment.png",
      alt: "Shaded 3D front, three-quarter, and lateral profile views of Zoe sculpted 1.680 m body with sensory sockets, 4D auxetic curve, and 6-strut tensegrity core",
      caption: "19 watertight sculpted MeshParts (21,712 verts, 43,152 tris, 60.033 kg, 30.2422 mm min joint overlap) + unified zoe_cephalopod_sculpture.stl, auxetic nu_yx(theta) < 0, and Snelson tensegrity Q*P=0."
    },
    {
      tag: "9-Brain Nervous System & Ergo",
      title: "9-Sister Honeycomb Nervous System, 2.0 ms Reflex & Ergo BYO / 0-token Gate",
      src: "../assets/plates/zoe-9brain-nervous-system.png",
      alt: "9-Sister hexagonal 9-brain topology, 2.0 ms withdrawal reflex trace, ZoeGyroscopeEngine MotionState trace, and circadian fatigue Ergo BYO gate",
      caption: "Zoe (0,0) Dual-Hemisphere Central Brain + 8 Outer Sister Ganglia (C_K=0.998156, Brier 2.27e-17), 2.0 ms withdrawal reflex (< 10 ms), ZoeGyroscopeEngine parity, and Ergo 1.1T MoE / 0-token offline arbitration."
    }
  ];

  var state = {
    stage: 3,
    phi: 0.5425,
    flare: 1.0,
    yaw: 0.42,
    pitch: 0.12,
    autoOrbit: true,
    showSockets: true,
    activeBrain: "zoe",
    fatigue: 0.14,
    complexity: 0.35,
    lastFocusedEl: null,
    meshCache: null,
    meshCacheKey: ""
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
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

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function auxeticPoissonNu(thetaRad) {
    var s = Math.sin(thetaRad);
    var c = Math.cos(thetaRad);
    return (s * (1.6 + s)) / (c * c);
  }

  function smoothstep(e0, e1, x) {
    var t = Math.max(0.0, Math.min(1.0, (x - e0) / Math.max(e1 - e0, 1e-9)));
    return t * t * (3.0 - 2.0 * t);
  }

  /* ========================================================================
     1. GENUINE SCULPTED ORGANIC MULTI-STATION LOFT 3D RENDERER (ZERO PRIMITIVES)
     ======================================================================== */
  function catmullRomPoint(pts, u) {
    var n = pts.length;
    if (n === 1) { return pts[0]; }
    var scaled = Math.max(0, Math.min(n - 1 - 1e-6, u * (n - 1)));
    var i = Math.floor(scaled);
    var t = scaled - i;
    var p0 = pts[Math.max(0, i - 1)];
    var p1 = pts[i];
    var p2 = pts[Math.min(n - 1, i + 1)];
    var p3 = pts[Math.min(n - 1, i + 2)];
    var t2 = t * t;
    var t3 = t2 * t;
    return [
      0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
      0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      0.5 * ((2 * p1[2]) + (-p0[2] + p2[2]) * t + (2 * p0[2] - 5 * p1[2] + 4 * p2[2] - p3[2]) * t2 + (-p0[2] + 3 * p1[2] - 3 * p2[2] + p3[2]) * t3)
    ];
  }

  function norm3(v) {
    var l = Math.hypot(v[0], v[1], v[2]) || 1.0;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  function cross3(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }

  function dot3(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  function buildSculptedLoftPart(ctrlPts, nS, nTheta, profileFn, baseRgb, emissiveRgb) {
    var centers = [];
    for (var i = 0; i < nS; i += 1) {
      centers.push(catmullRomPoint(ctrlPts, i / (nS - 1)));
    }
    var tangents = [];
    for (i = 0; i < nS; i += 1) {
      var prev = centers[Math.max(0, i - 1)];
      var next = centers[Math.min(nS - 1, i + 1)];
      tangents.push(norm3([next[0] - prev[0], next[1] - prev[1], next[2] - prev[2]]));
    }

    var nAx = [];
    var bAx = [];
    var ant = [0.0, 1.0, 0.0];
    var t0 = tangents[0];
    var b0 = [ant[0] - dot3(ant, t0) * t0[0], ant[1] - dot3(ant, t0) * t0[1], ant[2] - dot3(ant, t0) * t0[2]];
    if (Math.hypot(b0[0], b0[1], b0[2]) < 1e-4) { b0 = [1, 0, 0]; }
    b0 = norm3(b0);
    var n0 = norm3(cross3(b0, t0));
    b0 = norm3(cross3(t0, n0));
    nAx.push(n0);
    bAx.push(b0);

    for (i = 1; i < nS; i += 1) {
      var tc = tangents[i];
      var np = nAx[i - 1];
      var d = dot3(np, tc);
      var nv = [np[0] - d * tc[0], np[1] - d * tc[1], np[2] - d * tc[2]];
      var nl = Math.hypot(nv[0], nv[1], nv[2]);
      nv = nl < 1e-5 ? nAx[i - 1] : [nv[0] / nl, nv[1] / nl, nv[2] / nl];
      var bv = norm3(cross3(tc, nv));
      nAx.push(nv);
      bAx.push(bv);
    }

    var rings = [];
    for (i = 0; i < nS; i += 1) {
      var u = i / (nS - 1);
      var ring = [];
      for (var j = 0; j < nTheta; j += 1) {
        var th = (2 * Math.PI * j) / nTheta;
        var xy = profileFn(u, th);
        ring.push([
          centers[i][0] + xy[0] * nAx[i][0] + xy[1] * bAx[i][0],
          centers[i][1] + xy[0] * nAx[i][1] + xy[1] * bAx[i][1],
          centers[i][2] + xy[0] * nAx[i][2] + xy[1] * bAx[i][2]
        ]);
      }
      rings.push(ring);
    }

    var tris = [];
    var cap0 = centers[0];
    var cap1 = centers[nS - 1];
    for (j = 0; j < nTheta; j += 1) {
      var jn = (j + 1) % nTheta;
      tris.push({ p: [cap0, rings[0][jn], rings[0][j]], rgb: baseRgb, em: emissiveRgb });
      tris.push({ p: [cap1, rings[nS - 1][j], rings[nS - 1][jn]], rgb: baseRgb, em: emissiveRgb });
    }
    for (i = 0; i < nS - 1; i += 1) {
      for (j = 0; j < nTheta; j += 1) {
        var j2 = (j + 1) % nTheta;
        var a = rings[i][j], b = rings[i][j2], c = rings[i + 1][j2], dPt = rings[i + 1][j];
        tris.push({ p: [a, b, c], rgb: baseRgb, em: emissiveRgb });
        tris.push({ p: [a, c, dPt], rgb: baseRgb, em: emissiveRgb });
      }
    }
    return tris;
  }

  function interpProfile(anchorsU, anchorsV, u) {
    for (var i = 0; i < anchorsU.length - 1; i += 1) {
      if (u <= anchorsU[i + 1] || i === anchorsU.length - 2) {
        var span = Math.max(1e-6, anchorsU[i + 1] - anchorsU[i]);
        var t = Math.max(0, Math.min(1, (u - anchorsU[i]) / span));
        var st = t * t * (3 - 2 * t);
        return anchorsV[i] * (1 - st) + anchorsV[i + 1] * st;
      }
    }
    return anchorsV[anchorsV.length - 1];
  }

  function buildZoeSculptedMesh(sg, phi, flare) {
    var key = sg.toFixed(4) + ":" + phi.toFixed(4) + ":" + flare.toFixed(3);
    if (state.meshCache && state.meshCacheKey === key) {
      return state.meshCache;
    }

    if (typeof window !== "undefined" && window.__ZOE_CEPHALOPOD_CARBON__ && window.__ZOE_CEPHALOPOD_CARBON__.verts) {
      var cm = window.__ZOE_CEPHALOPOD_CARBON__;
      var cv = cm.verts;
      var cf = cm.faces;
      var cz = cm.zones;
      var cTris = [];
      var ZONE_RGB = [
        [0.72, 0.76, 0.82],
        [0.86, 0.31, 0.42],
        [0.12, 0.72, 0.76],
        [0.82, 0.56, 0.92]
      ];
      var ZONE_EM = [
        [0.02, 0.03, 0.05],
        [0.16, 0.08, 0.04],
        [0.02, 0.11, 0.12],
        [0.08, 0.05, 0.12]
      ];
      var nT = Math.floor(cf.length / 3);
      for (var ti = 0; ti < nT; ti += 1) {
        var i0 = cf[ti * 3] * 3;
        var i1 = cf[ti * 3 + 1] * 3;
        var i2 = cf[ti * 3 + 2] * 3;
        var zn = cz[ti] || 0;
        var breath = zn === 1 ? (1.0 + 0.045 * phi * flare) : 1.0;
        cTris.push({
          p: [
            [cv[i0] * sg * breath, cv[i0 + 1] * sg * breath, cv[i0 + 2] * sg],
            [cv[i1] * sg * breath, cv[i1 + 1] * sg * breath, cv[i1 + 2] * sg],
            [cv[i2] * sg * breath, cv[i2 + 1] * sg * breath, cv[i2 + 2] * sg]
          ],
          rgb: ZONE_RGB[zn] || ZONE_RGB[0],
          em: ZONE_EM[zn] || ZONE_EM[0]
        });
      }
      state.meshCache = cTris;
      state.meshCacheKey = key;
      return cTris;
    }

    var tris = [];
    var RGB_CHASSIS = [0.58, 0.64, 0.72];
    var RGB_TEAL = [0.094, 0.722, 0.749];
    var RGB_RUBY = [0.957, 0.247, 0.369];
    var RGB_ORCHID = [0.910, 0.475, 0.976];
    var RGB_OPTIC = [0.980, 0.965, 0.941];
    var EM_GOLD = [0.24, 0.18, 0.04];
    var EM_TEAL = [0.02, 0.11, 0.12];
    var EM_ORCHID = [0.09, 0.18, 0.12];
    var EM_NONE = [0, 0, 0];

    // 1. Sculpted Torso (pelvis -> waist -> pectoral -> clavicle)
    var torsoCtrl = [
      [0, -4 * sg, 790 * sg],
      [0, -4 * sg, 860 * sg],
      [0, 8 * sg, 1000 * sg],
      [0, -10 * sg, 1190 * sg],
      [0, -4 * sg, 1345 * sg]
    ];
    var tu = [0.0, 0.10, 0.22, 0.44, 0.68, 0.86, 0.96, 1.0];
    var trx = [76, 152, 146, 114, 148, 178, 92, 58];
    var tryA = [56, 102, 96, 82, 108, 98, 66, 54];
    tris = tris.concat(buildSculptedLoftPart(torsoCtrl, 20, 20, function (u, th) {
      var ct = Math.cos(th), st = Math.sin(th);
      var rx = interpProfile(tu, trx, u) * sg;
      var ry = interpProfile(tu, tryA, u) * sg;
      var pec = 10.5 * sg * Math.exp(-Math.pow((u - 0.74) / 0.13, 2)) * Math.max(0, st) * Math.exp(-Math.pow((Math.abs(ct) - 0.46) / 0.30, 2));
      var groove = -8.5 * sg * Math.exp(-Math.pow(ct / 0.20, 2)) * Math.max(0, -st);
      var auxRib = (3.0 + 2.2 * phi) * sg * Math.exp(-Math.pow((u - 0.56) / 0.25, 2)) * Math.pow(Math.abs(ct), 1.4) * Math.cos(8 * u * Math.PI);
      return [(rx + pec + auxRib) * ct, (ry + pec * 0.8 + groove) * st];
    }, RGB_RUBY, EM_GOLD));

    // 2. Sculpted Neck & 44-segment Acoustic Collar
    var neckCtrl = [
      [0, -2 * sg, 1330 * sg],
      [0, 2 * sg, 1405 * sg],
      [0, 4 * sg, 1465 * sg]
    ];
    tris = tris.concat(buildSculptedLoftPart(neckCtrl, 10, 18, function (u, th) {
      var collar = 14.0 * sg * Math.exp(-Math.pow((u - 0.34) / 0.24, 2)) * (1 + 0.16 * Math.cos(16 * th));
      var rx = (56 - 5 * Math.sin(Math.PI * u)) * sg + collar;
      var ry = (53 - 4 * Math.sin(Math.PI * u)) * sg + collar * 0.85;
      return [rx * Math.cos(th), ry * Math.sin(th)];
    }, RGB_TEAL, EM_TEAL));

    // 3. Sculpted MNI152 Cranial Sensor Vault (chin, jaw, cheekbones, nose, brow, occiput)
    var headCtrl = [
      [0, 4 * sg, 1455 * sg],
      [0, 10 * sg, 1515 * sg],
      [0, 4 * sg, 1580 * sg],
      [0, -4 * sg, 1678 * sg]
    ];
    var cu = [0.0, 0.14, 0.32, 0.50, 0.70, 0.86, 1.0];
    var crx = [36, 56, 63, 70, 68, 52, 22];
    var cry = [42, 62, 74, 88, 90, 68, 24];
    tris = tris.concat(buildSculptedLoftPart(headCtrl, 16, 22, function (u, th) {
      var ct = Math.cos(th), st = Math.sin(th);
      var rx = interpProfile(cu, crx, u) * sg;
      var ry = interpProfile(cu, cry, u) * sg;
      var chin = 10.0 * sg * Math.exp(-Math.pow((u - 0.18) / 0.09, 2)) * Math.exp(-Math.pow(ct / 0.30, 2)) * Math.max(0, st);
      var nose = 9.5 * sg * Math.exp(-Math.pow((u - 0.46) / 0.11, 2)) * Math.exp(-Math.pow(ct / 0.15, 2)) * Math.max(0, st);
      var brow = 5.5 * sg * Math.exp(-Math.pow((u - 0.65) / 0.07, 2)) * Math.max(0, st);
      var occiput = 8.0 * sg * Math.exp(-Math.pow((u - 0.54) / 0.20, 2)) * Math.max(0, -st);
      return [rx * ct, (ry + chin + nose + brow + occiput) * st];
    }, RGB_CHASSIS, EM_NONE));

    // 4. Stereo 470-940nm Optic Turrets (recessed anatomical bezels)
    [-1, 1].forEach(function (sgn) {
      var optCtrl = [
        [sgn * 31.5 * sg, 62 * sg, 1582 * sg],
        [sgn * 31.5 * sg, 78 * sg, 1582 * sg]
      ];
      tris = tris.concat(buildSculptedLoftPart(optCtrl, 4, 12, function (u, th) {
        var r = (12.5 - 3.0 * u) * sg;
        return [r * Math.cos(th), r * Math.sin(th)];
      }, RGB_OPTIC, EM_GOLD));
    });

    // 5. Flowing 9-Pleat Auxetic Cephalopod Mantle Cloak
    var mRingsOut = [];
    var nMZ = 12, nMT = 32;
    for (var iz = 0; iz < nMZ; iz += 1) {
      var s = iz / (nMZ - 1);
      var z = (1350 * (1 - s) + 655 * s) * sg;
      var cinch = Math.sin(Math.PI * Math.min(1.0, s * 1.38));
      var rxM = (180 * (1 - s) + 232 * flare * s - 46 * cinch) * sg;
      var ryM = (102 * (1 - s) + 150 * flare * s - 16 * cinch) * sg;
      var pAmp = (3.5 + 15.5 * Math.pow(s, 1.35) * (0.85 + 0.25 * phi)) * sg;
      var ringM = [];
      for (var jt = 0; jt < nMT; jt += 1) {
        var ang = (2 * Math.PI * jt) / nMT;
        var ca = Math.cos(ang), sa = Math.sin(ang);
        var dorsalW = 1.0 - 0.42 * Math.max(0, sa);
        var pleat = pAmp * dorsalW * (Math.sin(9 * ang + 1.8 * s) + 0.30 * Math.cos(18 * ang - 2.4 * s));
        var hem = 13.0 * sg * Math.pow(s, 2.2) * Math.cos(9 * ang);
        ringM.push([
          (rxM * dorsalW + pleat) * ca,
          (ryM * dorsalW + pleat * 0.85) * sa - 26 * sg * (0.3 + 0.7 * s),
          z + hem
        ]);
      }
      mRingsOut.push(ringM);
    }
    for (iz = 0; iz < nMZ - 1; iz += 1) {
      for (jt = 0; jt < nMT; jt += 1) {
        var jtn = (jt + 1) % nMT;
        var m0 = mRingsOut[iz][jt], m1 = mRingsOut[iz][jtn], m2 = mRingsOut[iz + 1][jtn], m3 = mRingsOut[iz + 1][jt];
        tris.push({ p: [m0, m1, m2], rgb: RGB_RUBY, em: EM_GOLD });
        tris.push({ p: [m0, m2, m3], rgb: RGB_RUBY, em: EM_GOLD });
      }
    }

    // 6. Bilateral Sculpted Arms, Forearms & 5-Finger E-Skin Hands
    [-1, 1].forEach(function (sgn) {
      var sh = [sgn * 172 * sg, -4 * sg, 1318 * sg];
      var el = [sgn * 214 * sg, 18 * sg, 1038 * sg];
      var wr = [sgn * 232 * sg, 108 * sg, 816 * sg];
      var hd = [sgn * 238 * sg, 152 * sg, 728 * sg];

      tris = tris.concat(buildSculptedLoftPart([sh, [sgn * 195 * sg, 5 * sg, 1180 * sg], el], 10, 14, function (u, th) {
        var r = (50 - 12 * u + 8 * Math.exp(-Math.pow((u - 0.14) / 0.15, 2))) * sg;
        return [r * Math.cos(th), r * 0.92 * Math.sin(th)];
      }, RGB_RUBY, EM_GOLD));

      tris = tris.concat(buildSculptedLoftPart([el, [sgn * 224 * sg, 65 * sg, 926 * sg], wr], 10, 14, function (u, th) {
        var r = (41 - 14 * u + 4 * Math.exp(-Math.pow((u - 0.25) / 0.18, 2))) * sg;
        return [r * Math.cos(th), r * 0.90 * Math.sin(th)];
      }, RGB_TEAL, EM_TEAL));

      tris = tris.concat(buildSculptedLoftPart([wr, hd], 6, 14, function (u, th) {
        var rx = (32 - 6 * u) * sg;
        var ry = (15 - 3 * u) * sg;
        return [rx * Math.cos(th), ry * Math.sin(th)];
      }, RGB_ORCHID, EM_ORCHID));

      // 5 organic tapered fingers per hand
      for (var f = 0; f < 5; f += 1) {
        var off = (f - 2) * 10.5 * sg;
        var fLen = (f === 0 ? 48 : (f === 2 ? 68 : 58)) * sg;
        var fBase = [hd[0] + sgn * (f === 0 ? 18 * sg : 0), hd[1] + off * 0.25, hd[2] - 8 * sg];
        var fTip = [fBase[0] + sgn * (f === 0 ? 22 * sg : 4 * sg), fBase[1] + 22 * sg + off * 0.35, fBase[2] - fLen];
        tris = tris.concat(buildSculptedLoftPart([fBase, fTip], 4, 8, function (u, th) {
          var r = (7.2 - 3.6 * u) * sg;
          return [r * Math.cos(th), r * Math.sin(th)];
        }, RGB_ORCHID, EM_ORCHID));
      }

      // 7. Bilateral Sculpted Legs (Thigh -> Knee -> Calf -> Ankle) + Sculpted Foot
      var hip = [sgn * 96 * sg, -4 * sg, 815 * sg];
      var knee = [sgn * 94 * sg, 14 * sg, 445 * sg];
      var ank = [sgn * 92 * sg, -8 * sg, 82 * sg];
      var toeTip = [sgn * 96 * sg, 152 * sg, 16 * sg];

      tris = tris.concat(buildSculptedLoftPart([hip, [sgn * 95 * sg, 16 * sg, 635 * sg], knee], 12, 16, function (u, th) {
        var ct = Math.cos(th), st = Math.sin(th);
        var quad = 11 * sg * Math.exp(-Math.pow((u - 0.42) / 0.22, 2)) * Math.max(0, st);
        var rx = (78 - 26 * u) * sg;
        var ry = (76 - 24 * u) * sg + quad;
        return [rx * ct, ry * st];
      }, RGB_ORCHID, EM_ORCHID));

      tris = tris.concat(buildSculptedLoftPart([knee, [sgn * 93 * sg, -14 * sg, 285 * sg], ank], 12, 16, function (u, th) {
        var ct = Math.cos(th), st = Math.sin(th);
        var calf = 15 * sg * Math.exp(-Math.pow((u - 0.32) / 0.18, 2)) * Math.max(0, -st);
        var rx = (52 - 19 * u + 0.3 * calf) * sg;
        var ry = (50 - 16 * u) * sg + calf;
        return [rx * ct, ry * st];
      }, RGB_ORCHID, EM_ORCHID));

      tris = tris.concat(buildSculptedLoftPart([[sgn * 92 * sg, -24 * sg, 28 * sg], [sgn * 94 * sg, 55 * sg, 24 * sg], toeTip], 7, 14, function (u, th) {
        var rx = (40 - 10 * u) * sg;
        var ry = (24 - 10 * u) * sg;
        return [rx * Math.cos(th), ry * Math.sin(th)];
      }, RGB_ORCHID, EM_ORCHID));
    });

    state.meshCache = tris;
    state.meshCacheKey = key;
    return tris;
  }

  function renderSculptedCanvas() {
    var canvas = document.getElementById("cephBodyCanvas");
    if (!canvas) { return; }
    var ctx = canvas.getContext("2d");
    if (!ctx) { return; }

    var w = canvas.width;
    var h = canvas.height;
    ctx.fillStyle = "#0B0F17";
    ctx.fillRect(0, 0, w, h);

    // Subtle observatory grid backdrop
    ctx.strokeStyle = "rgba(36, 48, 68, 0.45)";
    ctx.lineWidth = 1;
    for (var gx = 40; gx < w; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (var gy = 40; gy < h; gy += 48) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    var stObj = CAD_STAGES[state.stage] || CAD_STAGES[3];
    var sg = stObj.growth_scale;
    var stature = stObj.stature_mm;
    var tris = buildZoeSculptedMesh(sg, state.phi, state.flare);

    var cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
    var cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
    var centerZ = 840 * sg;
    var scalePx = (h * 0.78) / Math.max(420, stature);

    function projectPt(pt) {
      var x0 = pt[0], y0 = pt[1], z0 = pt[2] - centerZ;
      var x1 = cy * x0 - sy * y0;
      var y1 = sy * x0 + cy * y0;
      var z1 = z0;
      var y2 = cp * y1 - sp * z1;
      var z2 = sp * y1 + cp * z1;
      var persp = 1.0 + y2 / 3600.0;
      return [w * 0.5 + x1 * scalePx * persp, h * 0.52 - z2 * scalePx * persp, y2, [x1, y2, z2]];
    }

    // Architectural Z=0 pedestal ring
    ctx.strokeStyle = "rgba(248, 204, 48, 0.32)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (var rk = 0; rk <= 48; rk += 1) {
      var ra = (2 * Math.PI * rk) / 48;
      var rp = projectPt([210 * sg * Math.cos(ra), 210 * sg * Math.sin(ra), 0]);
      if (rk === 0) { ctx.moveTo(rp[0], rp[1]); } else { ctx.lineTo(rp[0], rp[1]); }
    }
    ctx.stroke();

    var keyL = norm3([0.42, 0.72, 0.55]);
    var fillL = norm3([-0.65, 0.38, -0.25]);
    var projected = [];

    for (var tIdx = 0; tIdx < tris.length; tIdx += 1) {
      var tr = tris[tIdx];
      var q0 = projectPt(tr.p[0]), q1 = projectPt(tr.p[1]), q2 = projectPt(tr.p[2]);
      var p0 = q0[3], p1 = q1[3], p2 = q2[3];
      var e1 = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]];
      var e2 = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]];
      var nrm = norm3(cross3(e1, e2));
      // Camera looks toward -Y in rotated space (depth = y2; front faces have nrm[1] > -0.15)
      if (nrm[1] < -0.22) { continue; }
      var depth = (q0[2] + q1[2] + q2[2]) / 3.0;
      var ndotk = Math.max(-1, Math.min(1, dot3(nrm, keyL)));
      var halfL = Math.pow(Math.max(0, 0.5 * ndotk + 0.5), 1.35);
      var fill = Math.max(0, dot3(nrm, fillL)) * 0.28;
      var rim = Math.pow(Math.max(0, 1.0 - Math.abs(nrm[1])), 2.4) * 0.26;

      var rC = Math.min(255, Math.round(255 * (tr.rgb[0] * (0.22 + 0.74 * halfL + fill) + rim * 0.97 + tr.em[0] * 0.35)));
      var gC = Math.min(255, Math.round(255 * (tr.rgb[1] * (0.22 + 0.74 * halfL + fill) + rim * 0.80 + tr.em[1] * 0.35)));
      var bC = Math.min(255, Math.round(255 * (tr.rgb[2] * (0.22 + 0.74 * halfL + fill) + rim * 0.22 + tr.em[2] * 0.35)));

      projected.push({
        q0: q0, q1: q1, q2: q2, depth: depth,
        fill: "rgb(" + rC + "," + gC + "," + bC + ")"
      });
    }

    projected.sort(function (a, b) { return a.depth - b.depth; });

    for (var k = 0; k < projected.length; k += 1) {
      var tri = projected[k];
      ctx.beginPath();
      ctx.moveTo(tri.q0[0], tri.q0[1]);
      ctx.lineTo(tri.q1[0], tri.q1[1]);
      ctx.lineTo(tri.q2[0], tri.q2[1]);
      ctx.closePath();
      ctx.fillStyle = tri.fill;
      ctx.fill();
      ctx.strokeStyle = tri.fill;
      ctx.lineWidth = 0.55;
      ctx.stroke();
    }

    if (state.showSockets) {
      SENSOR_SOCKETS.forEach(function (sk, idx) {
        var spPt = projectPt([sk.pos[0] * sg, sk.pos[1] * sg, sk.pos[2] * sg]);
        ctx.beginPath();
        ctx.arc(spPt[0], spPt[1], 4.2, 0, Math.PI * 2);
        ctx.fillStyle = sk.color;
        ctx.fill();
        ctx.strokeStyle = "#0B0F17";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (idx === 0 || idx === 2 || idx === 5 || idx === 6 || idx === 7 || idx === 9) {
          var sideRight = spPt[0] >= w * 0.5;
          var lx = sideRight ? spPt[0] + 24 : spPt[0] - 24;
          ctx.strokeStyle = sk.color;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(spPt[0], spPt[1]);
          ctx.lineTo(lx, spPt[1] - 4);
          ctx.stroke();
          ctx.font = "600 10.5px monospace";
          ctx.fillStyle = sk.color;
          ctx.textAlign = sideRight ? "left" : "right";
          ctx.fillText(sk.label, lx + (sideRight ? 4 : -4), spPt[1]);
        }
      });
    }
  }

  function updateSculptureControls() {
    var st = CAD_STAGES[state.stage] || CAD_STAGES[3];
    var thetaRad = -0.58 + 0.36 * state.phi;
    var thetaDeg = (thetaRad * 180) / Math.PI;
    var nu = auxeticPoissonNu(thetaRad);

    var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
    set("cephStageVal", "Stage " + st.stage + " (" + st.stature_mm.toFixed(1) + " mm)");
    set("cephPhiVal", state.phi.toFixed(4));
    set("cephFlareVal", state.flare.toFixed(2) + "x");
    set("kpiStature", st.stature_mm.toFixed(1) + " mm");
    set("kpiScale", "growth_scale s_g = " + st.growth_scale.toFixed(4));
    set("kpiPoisson", nu.toFixed(6));
    set("kpiTheta", "theta = " + thetaRad.toFixed(4) + " rad (" + thetaDeg.toFixed(2) + " deg)");
    set("kpiMass", st.mass_kg.toFixed(3) + " kg");
    set("cephCanvasStatus", "Stage " + st.stage + " · " + st.stature_mm.toFixed(1) + " mm Vitruvian Stature · " + st.mass_kg.toFixed(3) + " kg · Drag to Orbit");

    renderSculptedCanvas();
  }

  function bindSculptureViewer() {
    var canvas = document.getElementById("cephBodyCanvas");
    var stageEl = document.getElementById("cephStageRange");
    var phiEl = document.getElementById("cephPhiRange");
    var flareEl = document.getElementById("cephFlareRange");
    var orbitBtn = document.getElementById("btnToggleOrbit");
    var sockBtn = document.getElementById("btnToggleSockets");

    if (stageEl) {
      stageEl.addEventListener("input", function () {
        state.stage = Number(stageEl.value);
        state.phi = CAD_STAGES[state.stage].phi;
        if (phiEl) { phiEl.value = String(state.phi); }
        updateSculptureControls();
      });
    }
    if (phiEl) {
      phiEl.addEventListener("input", function () {
        state.phi = Number(phiEl.value);
        updateSculptureControls();
      });
    }
    if (flareEl) {
      flareEl.addEventListener("input", function () {
        state.flare = Number(flareEl.value);
        updateSculptureControls();
      });
    }
    if (orbitBtn) {
      orbitBtn.addEventListener("click", function () {
        state.autoOrbit = !state.autoOrbit;
        orbitBtn.textContent = state.autoOrbit ? "Pause Orbit" : "Resume Orbit";
      });
    }
    if (sockBtn) {
      sockBtn.addEventListener("click", function () {
        state.showSockets = !state.showSockets;
        sockBtn.classList.toggle("is-active", state.showSockets);
        sockBtn.textContent = state.showSockets ? "Sensory Sockets: ON" : "Sensory Sockets: OFF";
        renderSculptedCanvas();
      });
    }

    document.querySelectorAll("[data-view-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var preset = btn.getAttribute("data-view-preset");
        state.autoOrbit = false;
        if (orbitBtn) { orbitBtn.textContent = "Resume Orbit"; }
        if (preset === "front") { state.yaw = 0.0; state.pitch = 0.06; }
        else if (preset === "threequarter") { state.yaw = 0.52; state.pitch = 0.14; }
        else if (preset === "profile") { state.yaw = Math.PI * 0.5; state.pitch = 0.06; }
        else if (preset === "mantle") { state.yaw = Math.PI - 0.35; state.pitch = 0.16; }
        document.querySelectorAll("[data-view-preset]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderSculptedCanvas();
      });
    });

    if (canvas) {
      var dragging = false, lastX = 0, lastY = 0;
      canvas.addEventListener("pointerdown", function (ev) {
        dragging = true; lastX = ev.clientX; lastY = ev.clientY;
        state.autoOrbit = false;
        if (orbitBtn) { orbitBtn.textContent = "Resume Orbit"; }
      });
      window.addEventListener("pointerup", function () { dragging = false; });
      window.addEventListener("pointermove", function (ev) {
        if (!dragging) { return; }
        var dx = ev.clientX - lastX, dy = ev.clientY - lastY;
        lastX = ev.clientX; lastY = ev.clientY;
        state.yaw += dx * 0.012;
        state.pitch = Math.max(-0.55, Math.min(0.65, state.pitch + dy * 0.008));
        renderSculptedCanvas();
      });
    }

    var socketList = document.getElementById("socketLegendList");
    if (socketList) {
      socketList.textContent = "";
      SENSOR_SOCKETS.forEach(function (sk) {
        var li = el("li");
        li.appendChild(el("span", null, sk.label));
        li.appendChild(el("code", null, "[" + sk.pos.join(", ") + "] mm"));
        socketList.appendChild(li);
      });
    }

    updateSculptureControls();
    window.setInterval(function () {
      if (state.autoOrbit) {
        state.yaw += 0.018;
        renderSculptedCanvas();
      }
    }, 45);
  }

  /* ========================================================================
     2. 9-BRAIN HONEYCOMB & CIRCADIAN ARBITER SIMULATOR
     ======================================================================== */
  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var a = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderNineBrainMap() {
    var svg = document.getElementById("nineBrainSvg");
    var pills = document.getElementById("nineBrainPills");
    if (!svg || !pills) { return; }
    svg.textContent = "";
    pills.textContent = "";

    var byKey = {};
    NINE_BRAINS.forEach(function (b) { byKey[b.key] = b; });

    HEX_EDGES.forEach(function (pair) {
      var p0 = HEX_POS[pair[0]], p1 = HEX_POS[pair[1]];
      var hot = pair[0] === state.activeBrain || pair[1] === state.activeBrain;
      svg.appendChild(svgEl("line", {
        x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
        stroke: hot ? "#F8CC30" : "rgba(148,163,184,0.28)",
        "stroke-width": hot ? 2.6 : 1.3,
        "stroke-dasharray": hot ? "" : "4 4"
      }));
    });

    NINE_BRAINS.forEach(function (b) {
      var pos = HEX_POS[b.key];
      var isSel = b.key === state.activeBrain;
      var rad = b.key === "zoe" ? 56 : 48;
      var g = svgEl("g", {
        class: "hex-node",
        tabindex: "0",
        role: "button",
        "aria-label": b.sister + " (" + b.coord[0] + "," + b.coord[1] + ") " + b.role
      });
      g.appendChild(svgEl("polygon", {
        points: hexPoints(pos.x, pos.y, rad),
        fill: isSel ? b.bg : "#111827",
        stroke: isSel ? "#F8CC30" : b.color,
        "stroke-width": isSel ? 3.2 : 1.8
      }));
      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y - 11,
        "text-anchor": "middle",
        fill: b.color,
        "font-family": "monospace",
        "font-size": "10",
        "font-weight": "700"
      }, b.key === "zoe" ? "CENTRAL L+R" : "G" + b.ganglion_id));
      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y + 6,
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-family": "system-ui, sans-serif",
        "font-size": "14.5",
        "font-weight": "700"
      }, b.sister));
      g.appendChild(svgEl("text", {
        x: pos.x, y: pos.y + 22,
        "text-anchor": "middle",
        fill: "#CBD5E1",
        "font-family": "monospace",
        "font-size": "9.5"
      }, "(" + b.coord[0] + "," + b.coord[1] + ")"));

      var activate = function () {
        state.activeBrain = b.key;
        renderNineBrainMap();
      };
      g.addEventListener("click", activate);
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); activate(); }
      });
      svg.appendChild(g);

      var pill = el("button", {
        type: "button",
        className: "chip-btn" + (isSel ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSel ? "true" : "false"
      }, (b.ganglion_id === 0 ? "0. Zoe (L+R)" : b.ganglion_id + ". " + b.sister));
      pill.addEventListener("click", activate);
      pills.appendChild(pill);
    });

    var cur = byKey[state.activeBrain] || NINE_BRAINS[0];
    var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
    set("ganglionCoordBadge", (cur.ganglion_id === 0 ? "CENTRAL BRAIN" : "PERIPHERAL GANGLION " + cur.ganglion_id) + " · SEAT (" + cur.coord[0] + ", " + cur.coord[1] + ")");
    set("ganglionTitle", cur.sister + " · " + cur.role);
    set("ganglionLoop", cur.loop);
    set("ganglionStatus", cur.status);
    set("ganglionConf", cur.confidence);
    set("ganglionReflex", cur.reflex);
  }

  function updateCircadianSim() {
    var f = state.fatigue;
    var c = state.complexity;
    var cState = f >= 0.85 ? "SLEEP_CONSOLIDATION" : (f >= 0.70 ? "REST_THROTTLED" : "AWAKE_ACTIVE");
    var bw = cState === "SLEEP_CONSOLIDATION" ? "15% (0.15x Safe Posture)" : (cState === "REST_THROTTLED" ? "55% (0.55x Throttled)" : "100% (1.00x)");
    var mood = cState === "SLEEP_CONSOLIDATION" ? "SLEEP_MINT (#76EEA5)" : (cState === "REST_THROTTLED" ? "REST_TEAL (#18B8BF)" : "HIGH_COHERENCE_GOLD (#F8CC30)");
    var elizaRoute = (cState !== "AWAKE_ACTIVE") ? "true (Eliza 0,1 + Sage -1,1 0-token)" : "false (Full 9-Brain Active)";

    var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
    set("simFatigueVal", f.toFixed(2));
    set("simComplexityVal", c.toFixed(2));
    set("simCircadianState", cState);
    set("simBandwidth", bw);
    set("simMantleMood", mood);
    set("simElizaRoute", elizaRoute);
  }

  /* ========================================================================
     3. REFLEX & ERGO SIMULATORS
     ======================================================================== */
  function updateReflexSim() {
    var fEl = document.getElementById("reflexForceRange");
    var tEl = document.getElementById("reflexTempRange");
    var errEl = document.getElementById("reflexFaultCheck");
    var f = fEl ? Number(fEl.value) : 1.43;
    var t = tEl ? Number(tEl.value) : 31.5;
    var fault = errEl ? Boolean(errEl.checked) : false;

    var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
    set("reflexForceVal", f.toFixed(2) + " N");
    set("reflexTempVal", t.toFixed(1) + " C");

    if (fault) {
      set("reflexModeOut", "ABSTAIN_SAFE_LIMP");
      set("reflexLatencyOut", "2.0 ms fault clamp");
      set("reflexTorqueOut", "0.0 Nm (Zero Unsafe Torque)");
      set("reflexGangliaOut", "Mono (2,-1) + Eliza (0,1) + Flora (-2,1)");
    } else if (f > 8.0 || t > 45.0) {
      set("reflexModeOut", "SUB10MS_WITHDRAWAL_TRIP");
      set("reflexLatencyOut", "2.0 ms (< 10.0 ms limit)");
      set("reflexTorqueOut", "5.4744 Nm (Clamped <= 6.0 Nm)");
      set("reflexGangliaOut", "Flora (-2,1) + Tetra (1,0) + Eliza (0,1)");
    } else if (f <= 3.0) {
      set("reflexModeOut", "GENTLE_COMPLIANT_HOLD");
      set("reflexLatencyOut", "Nominal (0 reflex trips)");
      set("reflexTorqueOut", Math.min(6.0, f * 2.78).toFixed(4) + " Nm (<= 6.0 Nm)");
      set("reflexGangliaOut", "Flora (-2,1) + Tetra (1,0)");
    } else {
      set("reflexModeOut", "ELEVATED_COMPLIANCE_WATCH");
      set("reflexLatencyOut", "Armed (< 10.0 ms guard)");
      set("reflexTorqueOut", Math.min(6.0, f * 0.72).toFixed(4) + " Nm (Clamped <= 6.0 Nm)");
      set("reflexGangliaOut", "Flora (-2,1) + Mono (2,-1)");
    }
  }

  function updateErgoSim() {
    var byo = Boolean(document.getElementById("ergoAllowByoCheck") && document.getElementById("ergoAllowByoCheck").checked);
    var sleep = Boolean(document.getElementById("ergoSleepCheck") && document.getElementById("ergoSleepCheck").checked);
    var inj = Boolean(document.getElementById("ergoKevlarInjectionCheck") && document.getElementById("ergoKevlarInjectionCheck").checked);

    var set = function (id, val) { var n = document.getElementById(id); if (n) { n.textContent = val; } };
    var reason = sleep ? "sleep_consolidation" : "local_sufficient";

    if (inj) {
      set("ergoTierOut", "ergo_byo_blocked");
      set("ergoReasonOut", reason);
      set("ergoKevlarOut", "TRUE (fail_closed=True)");
      set("ergoCostOut", "0 calls · 0-token");
      set("ergoSummaryOut", "Blocked fail-closed by Kevlar CDR before any outbound request or token expenditure; SHA-384 refusal receipt sealed.");
    } else if (byo && sleep) {
      set("ergoTierOut", "ergo_byo (Amazon-FMR/Ergo 1.1T MoE)");
      set("ergoReasonOut", "sleep_consolidation");
      set("ergoKevlarOut", "false (secret-redacted + sanitized)");
      set("ergoCostOut", "1 BYO call · User BYO Key");
      set("ergoSummaryOut", "Sanitized sleep-consolidation digest dispatched to configured BYO Ergo endpoint (OpenRouter / Bedrock / vLLM) with SHA-384 receipt.");
    } else {
      set("ergoTierOut", "offline_default");
      set("ergoReasonOut", reason);
      set("ergoKevlarOut", "false (clean local envelope)");
      set("ergoCostOut", "0 calls · 0-token");
      set("ergoSummaryOut", "Completed locally at 0-token via Eliza (0, 1) + Sage (-1, 1) with Kloster A_tau(p) calibration and SHA-384 provenance receipt.");
    }
  }

  /* ========================================================================
     4. POPULATE TABLES, CARDS & LIGHTBOX
     ======================================================================== */
  function renderStaticTables() {
    var scBody = document.getElementById("sensoryScenariosBody");
    if (scBody) {
      scBody.textContent = "";
      SENSORY_SCENARIOS.forEach(function (sc) {
        var tr = el("tr");
        var td1 = el("td", { "data-label": "Scenario" }); td1.appendChild(el("code", null, sc.name)); tr.appendChild(td1);
        tr.appendChild(el("td", { "data-label": "Type" }, sc.kind));
        tr.appendChild(el("td", { "data-label": "Outcome" }, sc.outcome));
        tr.appendChild(el("td", { "data-label": "Timing / Torque" }, sc.timing));
        var td5 = el("td", { "data-label": "Status" });
        td5.appendChild(el("span", { className: "status-pill status-pass" }, sc.passed ? "PASS" : "FAIL"));
        tr.appendChild(td5);
        scBody.appendChild(tr);
      });
    }

    var stBody = document.getElementById("cephStagesBody");
    if (stBody) {
      stBody.textContent = "";
      CAD_STAGES.forEach(function (st) {
        var tr = el("tr");
        tr.appendChild(el("td", { "data-label": "Stage" }, "Stage " + st.stage));
        tr.appendChild(el("td", { "data-label": "Scale" }, st.growth_scale.toFixed(6)));
        tr.appendChild(el("td", { "data-label": "Stature" }, st.stature_mm.toFixed(3) + " mm"));
        tr.appendChild(el("td", { "data-label": "Phi" }, st.phi.toFixed(4)));
        tr.appendChild(el("td", { "data-label": "nu_yx" }, st.nu_yx.toFixed(6)));
        tr.appendChild(el("td", { "data-label": "Mesh" }, st.verts.toLocaleString() + " / " + st.tris.toLocaleString()));
        tr.appendChild(el("td", { "data-label": "Mass" }, st.mass_kg.toFixed(6) + " kg"));
        var tdWt = el("td", { "data-label": "Watertight" });
        tdWt.appendChild(el("span", { className: "status-pill status-pass" }, st.watertight ? "TRUE (19/19)" : "FALSE"));
        tr.appendChild(tdWt);
        stBody.appendChild(tr);
      });
    }

    var fmtGrid = document.getElementById("cephFormatsGrid");
    if (fmtGrid) {
      fmtGrid.textContent = "";
      CAD_FORMATS.forEach(function (f) {
        var card = el("article", { className: "format-card" });
        card.appendChild(el("span", { className: "format-ext" }, f.ext));
        card.appendChild(el("h3", null, f.title));
        card.appendChild(el("p", null, f.detail));
        card.appendChild(el("code", null, f.path));
        fmtGrid.appendChild(card);
      });
    }

    var partsBody = document.getElementById("cephPartsBody");
    if (partsBody) {
      partsBody.textContent = "";
      STAGE3_PARTS.forEach(function (p) {
        var tr = el("tr");
        var td1 = el("td", { "data-label": "Part" }); td1.appendChild(el("code", null, p.name)); tr.appendChild(td1);
        tr.appendChild(el("td", { "data-label": "Zone" }, p.zone));
        tr.appendChild(el("td", { "data-label": "Vertices" }, p.verts.toLocaleString()));
        tr.appendChild(el("td", { "data-label": "Tris" }, p.tris.toLocaleString()));
        tr.appendChild(el("td", { "data-label": "Euler" }, String(p.euler)));
        tr.appendChild(el("td", { "data-label": "Std" }, p.std.toFixed(4)));
        tr.appendChild(el("td", { "data-label": "Volume" }, p.vol.toLocaleString()));
        tr.appendChild(el("td", { "data-label": "Mass" }, p.mass.toFixed(6) + " kg"));
        var tdWt = el("td", { "data-label": "Watertight" });
        tdWt.appendChild(el("span", { className: "status-pill status-pass" }, p.wt ? "TRUE" : "FALSE"));
        tr.appendChild(tdWt);
        partsBody.appendChild(tr);
      });
    }

    var provBox = document.getElementById("cephProvenanceBox");
    if (provBox) {
      provBox.textContent = "";
      PROVENANCE_ITEMS.forEach(function (pv) {
        var row = el("div", { className: "prov-kv" });
        row.appendChild(el("span", null, pv.label));
        row.appendChild(el("code", null, pv.value));
        provBox.appendChild(row);
      });
    }

    var platesGrid = document.getElementById("cephPlatesGrid");
    if (platesGrid) {
      platesGrid.textContent = "";
      PLATES.forEach(function (pl) {
        var card = el("article", { className: "morph-plate-card" });
        var btn = el("button", { type: "button", className: "morph-plate-btn", "aria-label": "Zoom " + pl.title });
        btn.appendChild(el("img", { src: pl.src, alt: pl.alt, loading: "eager" }));
        btn.addEventListener("click", function () { openLightbox(pl); });
        card.appendChild(btn);

        var meta = el("div", { className: "plate-meta" });
        meta.appendChild(el("span", { className: "plate-tag" }, pl.tag));
        meta.appendChild(el("h3", null, pl.title));
        meta.appendChild(el("p", null, pl.caption));
        card.appendChild(meta);
        platesGrid.appendChild(card);
      });
    }
  }

  function openLightbox(plate) {
    var box = document.getElementById("plateLightbox");
    if (!box) { return; }
    state.lastFocusedEl = document.activeElement;
    document.getElementById("lightboxTag").textContent = plate.tag;
    var img = document.getElementById("lightboxImg");
    img.src = plate.src;
    img.alt = plate.alt;
    document.getElementById("lightboxTitle").textContent = plate.title;
    document.getElementById("lightboxCaption").textContent = plate.caption;
    box.hidden = false;
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) { closeBtn.focus(); }
  }

  function closeLightbox() {
    var box = document.getElementById("plateLightbox");
    if (!box || box.hidden) { return; }
    box.hidden = true;
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function bindEvents() {
    var fSlider = document.getElementById("simFatigueRange");
    var cSlider = document.getElementById("simComplexityRange");
    if (fSlider) { fSlider.addEventListener("input", function () { state.fatigue = Number(fSlider.value); updateCircadianSim(); }); }
    if (cSlider) { cSlider.addEventListener("input", function () { state.complexity = Number(cSlider.value); updateCircadianSim(); }); }

    var rfRange = document.getElementById("reflexForceRange");
    var rtRange = document.getElementById("reflexTempRange");
    var rfCheck = document.getElementById("reflexFaultCheck");
    if (rfRange) { rfRange.addEventListener("input", updateReflexSim); }
    if (rtRange) { rtRange.addEventListener("input", updateReflexSim); }
    if (rfCheck) { rfCheck.addEventListener("change", updateReflexSim); }

    document.querySelectorAll("[data-reflex-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var preset = btn.getAttribute("data-reflex-preset");
        if (preset === "gentle") { rfRange.value = "1.43"; rtRange.value = "31.5"; rfCheck.checked = false; }
        else if (preset === "hazard") { rfRange.value = "16.1"; rtRange.value = "33.0"; rfCheck.checked = false; }
        else if (preset === "thermal") { rfRange.value = "1.2"; rtRange.value = "49.0"; rfCheck.checked = false; }
        else if (preset === "fault") { rfCheck.checked = true; }
        document.querySelectorAll("[data-reflex-preset]").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        updateReflexSim();
      });
    });

    ["ergoAllowByoCheck", "ergoSleepCheck", "ergoKevlarInjectionCheck"].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) { node.addEventListener("change", updateErgoSim); }
    });

    var closeBtn = document.getElementById("lightboxClose");
    var box = document.getElementById("plateLightbox");
    if (closeBtn) { closeBtn.addEventListener("click", closeLightbox); }
    if (box) {
      box.addEventListener("click", function (ev) { if (ev.target === box) { closeLightbox(); } });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeLightbox(); }
    });
  }

  function init() {
    bindSculptureViewer();
    renderNineBrainMap();
    updateCircadianSim();
    updateReflexSim();
    updateErgoSim();
    renderStaticTables();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
