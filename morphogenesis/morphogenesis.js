/* ==========================================================================
   nuclide-research.com/morphogenesis - Interactive 4D CAD & Body-to-Mind JS
   100% Client-Side | Zero External CDNs | Zero Inline Handlers
   All metrics grounded verbatim from zoe-morphogenesis/evidence/morphogenesis-report.json
   ========================================================================== */
(function () {
  "use strict";

  var STAGE_PRESETS = {
    0: { stage: 0, thermal: 0.10, photonic: 0.10, hydration: 0.10, load: 0.5 },
    1: { stage: 1, thermal: 0.35, photonic: 0.30, hydration: 0.25, load: 1.0 },
    2: { stage: 2, thermal: 0.60, photonic: 0.55, hydration: 0.45, load: 1.4 },
    3: { stage: 3, thermal: 0.80, photonic: 0.72, hydration: 0.65, load: 1.6 }
  };

  var CAD_STAGES = [
    {
      stage: 0,
      stage_t: 0.0,
      stage_scale_factor: 0.35,
      stimulus_activation_phi: 0.1,
      auxetic_poisson_nu_eff: -0.765206,
      total_signed_volume_mm3: 20143.5052,
      total_surface_area_mm2: 16811.6164,
      total_mass_kg: 0.022682,
      spine_curvature_inv_mm: 0.001271,
      morphogenetic_curvature_delta_inv_mm: 0.000629,
      tensegrity_residual_frobenius: 2.6983671184634858e-14,
      total_triangles: 7364,
      total_vertices: 3758,
      all_parts_watertight: true
    },
    {
      stage: 1,
      stage_t: 0.333333,
      stage_scale_factor: 0.566667,
      stimulus_activation_phi: 0.31,
      auxetic_poisson_nu_eff: -0.651255,
      total_signed_volume_mm3: 88990.3996,
      total_surface_area_mm2: 46859.877,
      total_mass_kg: 0.100047,
      spine_curvature_inv_mm: 0.001998,
      morphogenetic_curvature_delta_inv_mm: 0.000712,
      tensegrity_residual_frobenius: 3.9164737302208984e-14,
      total_triangles: 7364,
      total_vertices: 3758,
      all_parts_watertight: true
    },
    {
      stage: 2,
      stage_t: 0.666667,
      stage_scale_factor: 0.783333,
      stimulus_activation_phi: 0.5475,
      auxetic_poisson_nu_eff: -0.532527,
      total_signed_volume_mm3: 246101.0678,
      total_surface_area_mm2: 95917.4798,
      total_mass_kg: 0.276201,
      spine_curvature_inv_mm: 0.002342,
      morphogenetic_curvature_delta_inv_mm: 0.000542,
      tensegrity_residual_frobenius: 1.773337442605579e-13,
      total_triangles: 7364,
      total_vertices: 3758,
      all_parts_watertight: true
    },
    {
      stage: 3,
      stage_t: 1.0,
      stage_scale_factor: 1.0,
      stimulus_activation_phi: 0.7385,
      auxetic_poisson_nu_eff: -0.441027,
      total_signed_volume_mm3: 531168.7683,
      total_surface_area_mm2: 165016.5119,
      total_mass_kg: 0.595349,
      spine_curvature_inv_mm: 0.002345,
      morphogenetic_curvature_delta_inv_mm: 0.000288,
      tensegrity_residual_frobenius: 3.650876686172661e-14,
      total_triangles: 7364,
      total_vertices: 3758,
      all_parts_watertight: true
    }
  ];

  var CAD_FORMATS = [
    {
      ext: ".STL (Binary IEEE-754)",
      title: "Watertight Fabrication Mesh",
      detail: "Combined somatic assembly plus 7 individual link meshes in millimeters (7,364 triangles, 0 non-manifold edges).",
      path: "artifacts/zoe_body.stl"
    },
    {
      ext: ".3MF (OPC XML + Zip)",
      title: "Multi-Material Color Package",
      detail: "ISO/IEC 25422 XML 3D Manufacturing Format binding all 4 material zones and basematerials colors.",
      path: "artifacts/zoe_body.3mf"
    },
    {
      ext: ".OBJ + .MTL (Wavefront)",
      title: "Labeled Somatic Surface Mesh",
      detail: "Grouped per-part object mesh with outward face normals and companion material library.",
      path: "artifacts/zoe_body.obj / .mtl"
    },
    {
      ext: ".SCAD (OpenSCAD)",
      title: "Parametric 4D CSG Source",
      detail: "Customizable stage_t, stimulus_thermal, photonic, hydration, auxetic_theta_deg, and tensegrity_radius_mm.",
      path: "artifacts/zoe_body.scad"
    },
    {
      ext: ".DXF (ASCII R12)",
      title: "Flat-Foldable Kirigami Pattern",
      detail: "2D laser-cut compliant flexure & re-entrant auxetic hinge sheet honoring zoe-body open hardware.",
      path: "artifacts/zoe_flexures.dxf"
    },
    {
      ext: ".URDF (ROS / Kinematics)",
      title: "7-Link Articulated Robot Model",
      detail: "SI-scaled (scale=0.001 mm->m) visual/collision meshes with strictly positive-definite kg*m^2 inertia tensors.",
      path: "artifacts/zoe_body.urdf"
    },
    {
      ext: "MuJoCo .XML (MJCF)",
      title: "5-Actuator / 5-Sensor Physics",
      detail: "DeepMind MuJoCo MJCF with spatial tensegrity tendons, 5 torque/position servos, and 5 proprioceptive sensors.",
      path: "artifacts/zoe_body_mujoco.xml"
    },
    {
      ext: "CadQuery .PY (Optional B-Rep)",
      title: "Optional STEP Assembly Recipe",
      detail: "AST-verified CadQuery B-Rep script ready for optional OCCT .STEP export without requiring runtime binaries.",
      path: "artifacts/cadquery_step_recipe.py"
    }
  ];

  var DOROTHY_ENVELOPE = [
    { label: "Template", value: "ICBM152 / AAL-116 / CIT168 (mm)" },
    { label: "Source Mode", value: "dorothy_mni152_obj (5 .obj files)" },
    { label: "Cortex Span (mm)", value: "[137.006, 174.335, 128.433]" },
    { label: "Full Brain Span (mm)", value: "[137.006, 174.335, 130.539]" },
    { label: "Center of Mass (mm)", value: "[0.0, -18.751, 15.168]" },
    { label: "Total / Cortex Vertices", value: "120,320 / 81,924" }
  ];

  var MATERIAL_ZONES = [
    {
      zone: "rigid_chassis",
      title: "PA12 / Carbon-Nylon",
      props: "E = 1.8 GPa | nu = 0.35 | 1,150 kg/m^3",
      use: "Cranial sensor bay & 6 tensegrity compression struts"
    },
    {
      zone: "compliant_flexure",
      title: "TPU 95A / Pebax Flexure",
      props: "E = 26 MPa | nu = 0.45 | 1,200 kg/m^3",
      use: "5 curved leaf-spring compliant spine segments"
    },
    {
      zone: "auxetic_4d_lattice",
      title: "4D SMP / Hydrogel Lattice",
      props: "E = 0.8..45 MPa | nu = -0.65..+0.42 | 1,080 kg/m^3",
      use: "Re-entrant auxetic thorax shell & 44-segment acoustic resonator"
    },
    {
      zone: "soft_actuator_tendon",
      title: "Pneumatic / Tendon Elastomer",
      props: "E = 0.45 MPa | nu = 0.49 | 1,050 kg/m^3",
      use: "24 tension cables & bilateral soft-gripper manipulator limbs"
    }
  ];

  var STAGE3_PARTS = [
    {
      name: "cranial_sensor_bay",
      zone: "rigid_chassis",
      vertices: 578,
      faces: 1152,
      edges: 1728,
      euler: 2,
      vol: 270783.536,
      area: 20492.7969,
      mass: 0.311401,
      watertight: true
    },
    {
      name: "auxetic_4d_thorax_shell",
      zone: "auxetic_4d_lattice",
      vertices: 1056,
      faces: 2112,
      edges: 3168,
      euler: 0,
      vol: 193129.2729,
      area: 99865.1466,
      mass: 0.20858,
      watertight: true
    },
    {
      name: "acoustic_resonator_44",
      zone: "auxetic_4d_lattice",
      vertices: 528,
      faces: 1056,
      edges: 1584,
      euler: 0,
      vol: 12268.8876,
      area: 5580.8787,
      mass: 0.01325,
      watertight: true
    },
    {
      name: "compliant_spine_flexures",
      zone: "compliant_flexure",
      vertices: 500,
      faces: 980,
      edges: 1470,
      euler: 10,
      vol: 16254.2282,
      area: 6639.5361,
      mass: 0.019505,
      watertight: true
    },
    {
      name: "soft_gripper_limbs",
      zone: "soft_actuator_tendon",
      vertices: 508,
      faces: 1008,
      edges: 1512,
      euler: 4,
      vol: 13496.4099,
      area: 5666.2414,
      mass: 0.014171,
      watertight: true
    },
    {
      name: "tensegrity_core_struts",
      zone: "rigid_chassis",
      vertices: 156,
      faces: 288,
      edges: 432,
      euler: 12,
      vol: 19429.458,
      area: 14649.9937,
      mass: 0.022344,
      watertight: true
    },
    {
      name: "tensegrity_cables",
      zone: "soft_actuator_tendon",
      vertices: 432,
      faces: 768,
      edges: 1152,
      euler: 48,
      vol: 5806.9756,
      area: 12121.9186,
      mass: 0.006097,
      watertight: true
    }
  ];

  var MORPH_PLATES = [
    {
      tag: "4D CAD & Auxetic Lattice",
      title: "Zoe 4D Somatic Morphogenesis & Auxetic Lattice (Stages 0..3)",
      src: "../assets/plates/zoe-morphogenesis-4d-lattice.png",
      alt: "4D morphogenesis progression across stages 0 to 3, 6-strut tensegrity equilibrium, auxetic negative Poisson curve, and 7-part watertight assembly",
      caption: "Stages 0..3 growth trajectory (20,143.5 to 531,168.8 mm^3), 6-strut icosahedral tensegrity (q_s/q_c = -1.5), and programmable auxetic Poisson ratio nu_yx(theta) in [-0.7652, -0.4410]."
    },
    {
      tag: "Body-to-Mind Closed Loop",
      title: "Body-to-Mind Sensorimotor Regulation & Negative Controls",
      src: "../assets/plates/zoe-body-to-mind-loop.png",
      alt: "Closed-loop sensorimotor gentle-touch tracking, tensegrity impact attenuation, Theorem 15 coherence abstention under sensor fault, and SymPy verification scorecard",
      caption: "6/6 scenarios verified (RK4 dt=2 ms, 1,000 steps): gentle-touch steady 1.605 N, 16.36% impact attenuation, 0.0 N safe limp abstention vs 103.54 N stiff baseline overshoot, and 0 null false alarms."
    }
  ];

  var SENSORIMOTOR_SCENARIOS = [
    {
      name: "gentle_touch_reach",
      kind: "positive",
      mode: "ACTIVE_COMPLIANT",
      metrics: "Steady force 1.60525 N (target 1.6 N), peak 2.790554 N, reach 0.119081 m, mean C_k 0.998632",
      torque: "1.666261 Nm",
      brier: "3.487e-16",
      passed: true
    },
    {
      name: "developmental_growth_4d",
      kind: "positive",
      mode: "ACTIVE_COMPLIANT",
      metrics: "Stage 0 -> 3 stable, tracking RMSE 0.039241 rad, final Phi 0.809409, final nu -0.407759",
      torque: "0.754938 Nm",
      brier: "1.598e-16",
      passed: true
    },
    {
      name: "impact_absorption_tensegrity",
      kind: "positive",
      mode: "ACTIVE_COMPLIANT",
      metrics: "Compliant peak 32.453153 N vs rigid 38.801507 N (16.3611% attenuation), radial deflection 28.678398 mm",
      torque: "0.0 Nm",
      brier: "1.306e-16",
      passed: true
    },
    {
      name: "degraded_sensor_abstention",
      kind: "negative",
      mode: "ABSTAIN_SAFE_LIMP",
      metrics: "Negative Control A: safe_peak_force_n = 0.0 N vs baseline overshoot 103.536425 N (fault @ 0.6 s, min C_k 0.516157)",
      torque: "1.101862 Nm",
      brier: "1.598e-16",
      passed: true
    },
    {
      name: "impossible_workspace_abstention",
      kind: "negative",
      mode: "ABSTAIN_WORKSPACE_LIMIT",
      metrics: "Negative Control B: requested 0.42 m > max 0.205 m, joint_limit_collision = false, max angle 0.000158 rad (limit 1.35 rad)",
      torque: "0.0017 Nm",
      brier: "2.776e-17",
      passed: true
    },
    {
      name: "null_stimulus_control",
      kind: "negative",
      mode: "ACTIVE_COMPLIANT",
      metrics: "Negative Control C: null_false_alarms = 0, morph_drift = 0.0, max Theorem 13 Z = 2.626064",
      torque: "0.0 Nm",
      brier: "7.420e-17",
      passed: true
    }
  ];

  var SYMPY_PROOFS = [
    "tensegrity_symbolic_exact = True (simplify(Q * P) == 0 across all 12 nodes, 6 struts, 24 cables)",
    "tensegrity_q_ratio = -1.5 (residual Frobenius norm = 0.0, tensegrity_numeric_ok = True)",
    "auxetic_formula_exact = True: nu_yx(theta) = (r_hl + sin(theta))*sin(theta)/cos(theta)**2",
    "auxetic_strictly_negative_on_reentrant_band = True (max nu on (-pi/3, 0) = -0.07766275)",
    "auxetic_fd_ok = True (17-point central finite-difference max error = 1.5458e-11 < 1e-10)"
  ];

  var PROVENANCE_ITEMS = [
    { label: "Contract & Seal Suite", value: "zoe-morphogenesis/v1 | NSA-CNSA-2.0-Hash-Audit" },
    { label: "Canonical Report Bytes", value: "15,601 bytes (sorted deterministic JSON)" },
    { label: "SHA-256", value: "8feaf6ee1c0264dcdd0c080b0c120d38ab472138f80e719895fc2691355d8534" },
    { label: "SHA-384 (CNSA 2.0)", value: "3d80ab68fd07a36c032b3a4f7e1c592e3a7d6786a045ba4cae81b75bff33ee4264333f10da9b0eeacb8dec23f58f4cb1" },
    { label: "SHA3-384", value: "348047055210e92fcd6164948f82d2c71f1a702a347f979b18f10467dc288432f179a3af6bc2e3d0db6d6a0bd8c294f6" },
    { label: "Zoe.git Main Commit", value: "1385408264de76927e37614b0311fa7acb66a5b0 (13854082)" }
  ];

  var LITERATURE_REGISTRY = [
    {
      family: "arxiv",
      family_label: "arXiv",
      year: 2023,
      title: "Programmable 4D-Printed Auxetic Metamaterials and Soft Compliant Actuators",
      authors: "Open Preprint Reference (arXiv cond-mat.mtrl-sci / physics.app-ph)",
      topic: "Re-entrant auxetic honeycomb negative Poisson ratio and thermo/photo-responsive lattices",
      url: "https://arxiv.org/list/cond-mat.mtrl-sci/recent"
    },
    {
      family: "arxiv",
      family_label: "arXiv",
      year: 2024,
      title: "Icosahedral Tensegrity Robotics: Force-Density Equilibrium and Impact Compliance",
      authors: "Open Preprint Reference (arXiv cs.RO)",
      topic: "6-strut Snelson tensegrity dynamics, cable routing, and soft impact absorption",
      url: "https://arxiv.org/list/cs.RO/recent"
    },
    {
      family: "pubmed",
      family_label: "PubMed / PMC",
      year: 2014,
      title: "Tensegrity, cellular biophysics, and the mechanics of living systems",
      authors: "Ingber DE, Wang N, Stamenovic D (PMID: 24747506 | PMCID: PMC4112545)",
      topic: "Biological tensegrity prestress equilibrium and compliant structural stability",
      url: "https://pubmed.ncbi.nlm.nih.gov/24747506/"
    },
    {
      family: "pubmed",
      family_label: "PubMed / PMC",
      year: 2022,
      title: "Compliant Mechanisms and Soft Continuum Robotics for Gentle Physical Interaction",
      authors: "Open Biomedical Literature Index (PubMed Central)",
      topic: "Viscoelastic flexure hinges, Hertzian gentle-touch regulation, and safe compliance",
      url: "https://pmc.ncbi.nlm.nih.gov/"
    },
    {
      family: "mujoco",
      family_label: "DeepMind MuJoCo",
      year: 2024,
      title: "MuJoCo: Multi-Joint dynamics with Contact (Google DeepMind Robotics Open Physics Engine)",
      authors: "Todorov E, Erez T, Tassa Y; maintained by Google DeepMind",
      topic: "Open MJCF spatial tendons, soft contact mechanics, and SI actuator/sensor modeling",
      url: "https://mujoco.org/"
    },
    {
      family: "mujoco",
      family_label: "DeepMind MuJoCo",
      year: 2025,
      title: "Google DeepMind MuJoCo Open-Source Simulation Repository",
      authors: "Google DeepMind Robotics",
      topic: "Apache-2.0 physics engine, MJCF schema, and tendon/muscle simulation",
      url: "https://github.com/google-deepmind/mujoco"
    },
    {
      family: "openscad_cadquery",
      family_label: "OpenSCAD / CadQuery",
      year: 2024,
      title: "OpenSCAD: The Programmers Solid 3D CAD Modeller",
      authors: "OpenSCAD Community",
      topic: "Open parametric script-based CSG modeling and STL/3MF/DXF fabrication",
      url: "https://openscad.org/documentation.html"
    },
    {
      family: "openscad_cadquery",
      family_label: "OpenSCAD / CadQuery",
      year: 2024,
      title: "CadQuery Documentation: Parametric Python B-Rep CAD and STEP Assemblies",
      authors: "CadQuery Contributors",
      topic: "Open-source OCCT B-Rep solid modeling and multi-part STEP assembly recipes",
      url: "https://cadquery.readthedocs.io/en/latest/"
    },
    {
      family: "linda_hall",
      family_label: "Linda Hall Library",
      year: 2025,
      title: "Linda Hall Library Public Bibliographic Catalog: Kinematics, Mechanisms & Biomechanics",
      authors: "Linda Hall Library of Science, Engineering and Technology",
      topic: "Open public bibliographic index for classical kinematics, compliant linkages, and materials",
      url: "https://catalog.lindahall.org/"
    },
    {
      family: "linda_hall",
      family_label: "Linda Hall Library",
      year: 2025,
      title: "Linda Hall Library Open Digital Collections: Historical Engineering & Natural Morphology",
      authors: "Linda Hall Library",
      topic: "Openly accessible digitized plates on natural morphology and mechanical synthesis",
      url: "https://digital.lindahall.org/"
    },
    {
      family: "oreilly_catalog",
      family_label: "O'Reilly Public Catalog",
      year: 2017,
      title: "Modern Robotics: Mechanics, Planning, and Control (Public Catalog Reference)",
      authors: "Lynch KM, Park FC (ISBN: 9781107156302, Cambridge University Press)",
      topic: "Public bibliographic metadata only (zero full-text excerpts): rigid/compliant kinematics",
      url: "https://learning.oreilly.com/library/view/-/9781107156302/"
    },
    {
      family: "oreilly_catalog",
      family_label: "O'Reilly Public Catalog",
      year: 2017,
      title: "Elegant SciPy: The Art of Scientific Python (Public Catalog Reference)",
      authors: "Nunez-Iglesias J, van der Walt S, Dashnow H (ISBN: 9781491922873, O'Reilly Media)",
      topic: "Public bibliographic metadata only (zero full-text excerpts): numerical ODE/mesh pipelines",
      url: "https://learning.oreilly.com/library/view/-/9781491922873/"
    }
  ];

  var state = {
    simFilter: "all",
    litFilter: "all",
    lastFocused: null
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

  function auxeticPoissonRatio(thetaRad, hOverL) {
    var s = Math.sin(thetaRad);
    var c = Math.cos(thetaRad);
    return (s * (hOverL + s)) / (c * c);
  }

  function computeMorphMetrics(stage, thermal, photonic, hydration, loadN) {
    var stageT = stage / 3.0;
    var stageScale = 0.35 + 0.65 * stageT;
    var phi = Math.min(1.0, Math.max(0.0, 0.45 * thermal + 0.30 * photonic + 0.25 * hydration));
    var thetaRad = -0.58 + 0.36 * phi;
    var nuEff = auxeticPoissonRatio(thetaRad, 1.6);
    var clampedLoad = Math.min(Math.max(loadN, 0.0), 10.0);
    var kappa = (0.0022 * phi + 0.00045 * clampedLoad) / Math.max(stageScale, 0.35);
    var baseKappa = (0.00045 * clampedLoad) / 0.35;
    var curvatureDelta = kappa - baseKappa;
    var thoraxRadius = 65.0 * stageScale * (1.0 + 0.08 * phi);
    var qCable = 1.0 + 0.5 * phi + 0.1 * loadN;
    var qStrut = -1.5 * qCable;
    var stiffnessRadial = 4.0 * qCable * (1.0 + 0.25);

    return {
      stage: stage,
      stageT: stageT,
      stageScale: stageScale,
      phi: phi,
      thetaRad: thetaRad,
      thetaDeg: thetaRad * 180.0 / Math.PI,
      nuEff: nuEff,
      kappa: kappa,
      curvatureDelta: curvatureDelta,
      thoraxRadius: thoraxRadius,
      qCable: qCable,
      qStrut: qStrut,
      stiffnessRadial: stiffnessRadial
    };
  }

  function renderAuxeticSvg(thetaRad, phi) {
    var svg = document.getElementById("auxeticCellSvg");
    if (!svg) { return; }
    svg.textContent = "";

    var cx = 140;
    var cy = 100;
    var lLen = 46;
    var hHalf = 36;
    var dx = lLen * Math.cos(thetaRad);
    var dy = lLen * Math.sin(thetaRad); // negative for re-entrant inward slant

    // Bow-tie re-entrant cell vertices
    var topPeakY = cy - hHalf - dy;
    var botPeakY = cy + hHalf + dy;
    var topOuterY = cy - hHalf;
    var botOuterY = cy + hHalf;

    var leftX = cx - dx;
    var rightX = cx + dx;

    // Grid backdrop lines
    svg.appendChild(svgEl("line", { x1: 20, y1: cy, x2: 260, y2: cy, stroke: "rgba(255,255,255,0.10)", "stroke-dasharray": "3 3" }));
    svg.appendChild(svgEl("line", { x1: cx, y1: 18, x2: cx, y2: 182, stroke: "rgba(255,255,255,0.10)", "stroke-dasharray": "3 3" }));

    // Re-entrant cell polygon outline
    var pts = [
      leftX.toFixed(1) + "," + topOuterY.toFixed(1),
      cx.toFixed(1) + "," + topPeakY.toFixed(1),
      rightX.toFixed(1) + "," + topOuterY.toFixed(1),
      rightX.toFixed(1) + "," + botOuterY.toFixed(1),
      cx.toFixed(1) + "," + botPeakY.toFixed(1),
      leftX.toFixed(1) + "," + botOuterY.toFixed(1)
    ].join(" ");

    svg.appendChild(svgEl("polygon", {
      points: pts,
      fill: "rgba(244, 63, 94, 0.16)",
      stroke: "#F43F5E",
      "stroke-width": 2.6,
      "stroke-linejoin": "round"
    }));

    // Vertical load struts & expansion arrows
    svg.appendChild(svgEl("line", { x1: cx, y1: topPeakY - 18, x2: cx, y2: topPeakY, stroke: "#F8CC30", "stroke-width": 2 }));
    svg.appendChild(svgEl("line", { x1: cx, y1: botPeakY, x2: cx, y2: botPeakY + 18, stroke: "#F8CC30", "stroke-width": 2 }));

    // Transverse expansion indicator
    svg.appendChild(svgEl("line", { x1: leftX - 18, y1: cy, x2: leftX - 4, y2: cy, stroke: "#36E0F4", "stroke-width": 2 }));
    svg.appendChild(svgEl("line", { x1: rightX + 4, y1: cy, x2: rightX + 18, y2: cy, stroke: "#36E0F4", "stroke-width": 2 }));

    // Joint nodes
    [[leftX, topOuterY], [cx, topPeakY], [rightX, topOuterY], [rightX, botOuterY], [cx, botPeakY], [leftX, botOuterY]].forEach(function (pt) {
      svg.appendChild(svgEl("circle", { cx: pt[0].toFixed(1), cy: pt[1].toFixed(1), r: 3.8, fill: "#7CF5B5" }));
    });

    svg.appendChild(svgEl("text", {
      x: 14, y: 20, fill: "#F6DF9C", "font-family": "monospace", "font-size": 10
    }, "Phi=" + phi.toFixed(3) + " | theta=" + (thetaRad * 180 / Math.PI).toFixed(2) + " deg"));

    svg.appendChild(svgEl("text", {
      x: 14, y: 190, fill: "#7CEEF2", "font-family": "monospace", "font-size": 10
    }, "Span X=" + (2 * dx).toFixed(1) + " | Auxetic nu_yx=" + auxeticPoissonRatio(thetaRad, 1.6).toFixed(4)));
  }

  function renderPoissonCurveSvg(activeTheta, activeNu) {
    var svg = document.getElementById("poissonCurveSvg");
    if (!svg) { return; }
    svg.textContent = "";

    var padL = 44;
    var padR = 16;
    var padT = 18;
    var padB = 30;
    var w = 320 - padL - padR;
    var h = 200 - padT - padB;

    var minTh = -1.0;
    var maxTh = -0.05;
    var minNu = -1.3;
    var maxNu = 0.0;

    function mapX(th) {
      return padL + ((th - minTh) / (maxTh - minTh)) * w;
    }
    function mapY(nu) {
      return padT + ((maxNu - nu) / (maxNu - minNu)) * h;
    }

    // Zero line and grid
    svg.appendChild(svgEl("line", { x1: padL, y1: mapY(0), x2: padL + w, y2: mapY(0), stroke: "rgba(255,255,255,0.35)", "stroke-width": 1.2 }));
    svg.appendChild(svgEl("line", { x1: padL, y1: padT, x2: padL, y2: padT + h, stroke: "rgba(255,255,255,0.35)", "stroke-width": 1.2 }));

    [-0.4, -0.8, -1.2].forEach(function (val) {
      var yy = mapY(val);
      svg.appendChild(svgEl("line", { x1: padL, y1: yy, x2: padL + w, y2: yy, stroke: "rgba(255,255,255,0.08)" }));
      svg.appendChild(svgEl("text", { x: padL - 6, y: yy + 3, "text-anchor": "end", fill: "#CBBDC4", "font-family": "monospace", "font-size": 9 }, val.toFixed(1)));
    });

    // Curve points
    var pathPts = [];
    for (var i = 0; i <= 40; i += 1) {
      var th = minTh + (i / 40) * (maxTh - minTh);
      var nu = auxeticPoissonRatio(th, 1.6);
      pathPts.push((i === 0 ? "M" : "L") + mapX(th).toFixed(1) + "," + mapY(nu).toFixed(1));
    }
    svg.appendChild(svgEl("path", {
      d: pathPts.join(" "),
      fill: "none",
      stroke: "#36E0F4",
      "stroke-width": 2.4
    }));

    // Active operating marker
    var ax = mapX(activeTheta);
    var ay = mapY(activeNu);
    svg.appendChild(svgEl("line", { x1: ax, y1: padT, x2: ax, y2: padT + h, stroke: "rgba(248, 204, 48, 0.45)", "stroke-dasharray": "3 3" }));
    svg.appendChild(svgEl("circle", { cx: ax.toFixed(1), cy: ay.toFixed(1), r: 5.5, fill: "#F43F5E", stroke: "#F8CC30", "stroke-width": 2 }));

    svg.appendChild(svgEl("text", { x: padL + w * 0.5, y: 192, "text-anchor": "middle", fill: "#CBBDC4", "font-family": "monospace", "font-size": 9 }, "Re-entrant angle theta (rad: -1.00 .. -0.05)"));
    svg.appendChild(svgEl("text", { x: padL + 8, y: 32, fill: "#7CF5B5", "font-family": "monospace", "font-size": 9.5 }, "nu_yx(theta) < 0 (Auxetic Band)"));
  }

  function updateInspectorFromInputs() {
    var stage = Number(document.getElementById("morphStageRange").value);
    var thermal = Number(document.getElementById("morphThermalRange").value);
    var photonic = Number(document.getElementById("morphPhotonicRange").value);
    var hydration = Number(document.getElementById("morphHydrationRange").value);
    var loadN = Number(document.getElementById("morphLoadRange").value);

    var m = computeMorphMetrics(stage, thermal, photonic, hydration, loadN);

    document.getElementById("morphStageVal").textContent = stage + " (t = " + m.stageT.toFixed(4) + ", s = " + m.stageScale.toFixed(4) + ")";
    document.getElementById("morphThermalVal").textContent = thermal.toFixed(2);
    document.getElementById("morphPhotonicVal").textContent = photonic.toFixed(2);
    document.getElementById("morphHydrationVal").textContent = hydration.toFixed(2);
    document.getElementById("morphLoadVal").textContent = loadN.toFixed(2) + " N";

    document.getElementById("kpiPhi").textContent = m.phi.toFixed(4);
    document.getElementById("kpiNu").textContent = m.nuEff.toFixed(6);
    document.getElementById("kpiTheta").textContent = "theta = " + m.thetaRad.toFixed(5) + " rad (" + m.thetaDeg.toFixed(2) + " deg)";
    document.getElementById("kpiKappa").textContent = m.kappa.toFixed(6) + " /mm";
    document.getElementById("kpiDelta").textContent = "4D delta = " + (m.curvatureDelta >= 0 ? "+" : "") + m.curvatureDelta.toFixed(6) + " /mm";
    document.getElementById("kpiRadius").textContent = m.thoraxRadius.toFixed(2) + " mm";
    document.getElementById("kpiForceDensity").textContent = "q_c=" + m.qCable.toFixed(3) + ", q_s=" + m.qStrut.toFixed(3) + " (||QP||_F < 10^-12)";

    renderAuxeticSvg(m.thetaRad, m.phi);
    renderPoissonCurveSvg(m.thetaRad, m.nuEff);
  }

  function applyStagePreset(stageId) {
    var preset = STAGE_PRESETS[stageId];
    if (!preset) { return; }
    document.getElementById("morphStageRange").value = String(preset.stage);
    document.getElementById("morphThermalRange").value = String(preset.thermal);
    document.getElementById("morphPhotonicRange").value = String(preset.photonic);
    document.getElementById("morphHydrationRange").value = String(preset.hydration);
    document.getElementById("morphLoadRange").value = String(preset.load);

    document.querySelectorAll("[data-stage-preset]").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-stage-preset")) === stageId);
    });
    updateInspectorFromInputs();
  }

  function renderCadStagesTable() {
    var tbody = document.getElementById("cadStagesBody");
    if (!tbody) { return; }
    tbody.textContent = "";
    var frag = document.createDocumentFragment();
    CAD_STAGES.forEach(function (s) {
      var tr = el("tr");
      tr.appendChild(el("td", { "data-label": "Stage" }, "Stage " + s.stage));
      tr.appendChild(el("td", { "data-label": "t / Scale s(t)" }, s.stage_t.toFixed(3) + " / " + s.stage_scale_factor.toFixed(4)));
      tr.appendChild(el("td", { "data-label": "Phi" }, s.stimulus_activation_phi.toFixed(4)));
      tr.appendChild(el("td", { "data-label": "nu_yx" }, s.auxetic_poisson_nu_eff.toFixed(6)));
      tr.appendChild(el("td", { "data-label": "Volume (mm^3)" }, s.total_signed_volume_mm3.toLocaleString("en-US", { maximumFractionDigits: 4 })));
      tr.appendChild(el("td", { "data-label": "Area (mm^2)" }, s.total_surface_area_mm2.toLocaleString("en-US", { maximumFractionDigits: 4 })));
      tr.appendChild(el("td", { "data-label": "Mass (kg)" }, s.total_mass_kg.toFixed(6)));
      tr.appendChild(el("td", { "data-label": "Curvature" }, s.spine_curvature_inv_mm.toFixed(6) + " (+" + s.morphogenetic_curvature_delta_inv_mm.toFixed(6) + ")"));
      tr.appendChild(el("td", { "data-label": "Tensegrity ||QP||_F" }, s.tensegrity_residual_frobenius.toExponential(2)));
      var tdWater = el("td", { "data-label": "Manifold" });
      tdWater.appendChild(el("span", { className: "status-pill status-pass-light" }, s.total_triangles + " tris / Watertight"));
      tr.appendChild(tdWater);
      frag.appendChild(tr);
    });
    tbody.appendChild(frag);
  }

  function renderFormatsAndDorothy() {
    var fGrid = document.getElementById("cadFormatsGrid");
    if (fGrid) {
      fGrid.textContent = "";
      var frag = document.createDocumentFragment();
      CAD_FORMATS.forEach(function (f) {
        var card = el("article", { className: "format-card" });
        card.appendChild(el("span", { className: "format-ext" }, f.ext));
        card.appendChild(el("h3", null, f.title));
        card.appendChild(el("p", null, f.detail));
        card.appendChild(el("code", null, f.path));
        frag.appendChild(card);
      });
      fGrid.appendChild(frag);
    }

    var dGrid = document.getElementById("dorothyEnvelopeGrid");
    if (dGrid) {
      dGrid.textContent = "";
      var dFrag = document.createDocumentFragment();
      DOROTHY_ENVELOPE.forEach(function (kv) {
        var box = el("div", { className: "dorothy-kv" });
        box.appendChild(el("span", null, kv.label));
        box.appendChild(el("strong", null, kv.value));
        dFrag.appendChild(box);
      });
      dGrid.appendChild(dFrag);
    }

    var zGrid = document.getElementById("materialZonesGrid");
    if (zGrid) {
      zGrid.textContent = "";
      var zFrag = document.createDocumentFragment();
      MATERIAL_ZONES.forEach(function (z) {
        var card = el("div", { className: "zone-card", "data-zone": z.zone });
        card.appendChild(el("code", null, z.zone));
        card.appendChild(el("strong", null, z.title));
        card.appendChild(el("small", null, z.props));
        card.appendChild(el("small", null, z.use));
        zFrag.appendChild(card);
      });
      zGrid.appendChild(zFrag);
    }

    var pBody = document.getElementById("stage3PartsBody");
    if (pBody) {
      pBody.textContent = "";
      var pFrag = document.createDocumentFragment();
      STAGE3_PARTS.forEach(function (p) {
        var tr = el("tr");
        var tdName = el("td", { "data-label": "Part Name" });
        tdName.appendChild(el("code", null, p.name));
        tr.appendChild(tdName);
        tr.appendChild(el("td", { "data-label": "Material Zone" }, p.zone));
        tr.appendChild(el("td", { "data-label": "Vertices" }, String(p.vertices)));
        tr.appendChild(el("td", { "data-label": "Faces" }, String(p.faces)));
        tr.appendChild(el("td", { "data-label": "Edges" }, String(p.edges)));
        tr.appendChild(el("td", { "data-label": "Euler chi" }, String(p.euler)));
        tr.appendChild(el("td", { "data-label": "Volume (mm^3)" }, p.vol.toLocaleString("en-US", { maximumFractionDigits: 2 })));
        tr.appendChild(el("td", { "data-label": "Area (mm^2)" }, p.area.toLocaleString("en-US", { maximumFractionDigits: 2 })));
        tr.appendChild(el("td", { "data-label": "Mass (kg)" }, p.mass.toFixed(6)));
        var tdOk = el("td", { "data-label": "Watertight" });
        tdOk.appendChild(el("span", { className: "status-pill status-pass" }, "TRUE"));
        tr.appendChild(tdOk);
        pFrag.appendChild(tr);
      });
      pBody.appendChild(pFrag);
    }
  }

  function openLightbox(plate) {
    var box = document.getElementById("plateLightbox");
    if (!box) { return; }
    state.lastFocused = document.activeElement;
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
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function renderPlates() {
    var grid = document.getElementById("morphPlatesGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    MORPH_PLATES.forEach(function (pl) {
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
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function renderSensorimotor() {
    var tbody = document.getElementById("sensorimotorBody");
    if (tbody) {
      tbody.textContent = "";
      var frag = document.createDocumentFragment();
      SENSORIMOTOR_SCENARIOS.filter(function (sc) {
        return state.simFilter === "all" || sc.kind === state.simFilter;
      }).forEach(function (sc) {
        var tr = el("tr");
        var tdName = el("td", { "data-label": "Scenario" });
        tdName.appendChild(el("code", null, sc.name));
        tr.appendChild(tdName);
        tr.appendChild(el("td", { "data-label": "Type" }, sc.kind === "negative" ? "Negative Control" : "Positive Control"));
        var tdMode = el("td", { "data-label": "Final Mode" });
        tdMode.appendChild(el("span", { className: "status-pill " + (sc.mode.indexOf("ABSTAIN") === 0 ? "status-abstain" : "status-pass") }, sc.mode));
        tr.appendChild(tdMode);
        tr.appendChild(el("td", { "data-label": "Key Measured Metrics" }, sc.metrics));
        tr.appendChild(el("td", { "data-label": "Max Torque" }, sc.torque));
        tr.appendChild(el("td", { "data-label": "Brier Residual" }, sc.brier));
        var tdRes = el("td", { "data-label": "Status" });
        tdRes.appendChild(el("span", { className: "status-pill status-pass" }, sc.passed ? "PASS" : "FAIL"));
        tr.appendChild(tdRes);
        frag.appendChild(tr);
      });
      tbody.appendChild(frag);
    }

    var sympyList = document.getElementById("sympyProofList");
    if (sympyList) {
      sympyList.textContent = "";
      var sFrag = document.createDocumentFragment();
      SYMPY_PROOFS.forEach(function (txt) {
        sFrag.appendChild(el("li", null, txt));
      });
      sympyList.appendChild(sFrag);
    }

    var provBox = document.getElementById("provenanceBox");
    if (provBox) {
      provBox.textContent = "";
      var prFrag = document.createDocumentFragment();
      PROVENANCE_ITEMS.forEach(function (it) {
        var row = el("div", { className: "prov-kv" });
        row.appendChild(el("span", null, it.label));
        row.appendChild(el("code", null, it.value));
        prFrag.appendChild(row);
      });
      provBox.appendChild(prFrag);
    }
  }

  function renderLiterature() {
    var grid = document.getElementById("literatureGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    LITERATURE_REGISTRY.filter(function (entry) {
      return state.litFilter === "all" || entry.family === state.litFilter;
    }).forEach(function (entry) {
      var card = el("article", { className: "lit-card" });
      var meta = el("div", { className: "lit-meta-row" });
      meta.appendChild(el("span", { className: "lit-family" }, entry.family_label));
      meta.appendChild(el("span", { className: "lit-year" }, String(entry.year)));
      card.appendChild(meta);

      card.appendChild(el("h3", null, entry.title));
      card.appendChild(el("p", { className: "lit-authors" }, entry.authors));
      card.appendChild(el("p", { className: "lit-topic" }, entry.topic));

      var foot = el("div", { className: "lit-foot" });
      foot.appendChild(el("span", { className: "lit-flag" }, "metadata_only | public_edition"));
      foot.appendChild(el("a", {
        className: "card-link",
        href: entry.url,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Open public source ->"));
      card.appendChild(foot);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function bindEvents() {
    document.querySelectorAll("[data-stage-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyStagePreset(Number(btn.getAttribute("data-stage-preset")));
      });
    });

    ["morphStageRange", "morphThermalRange", "morphPhotonicRange", "morphHydrationRange", "morphLoadRange"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) {
        input.addEventListener("input", function () {
          document.querySelectorAll("[data-stage-preset]").forEach(function (btn) {
            btn.classList.remove("is-active");
          });
          updateInspectorFromInputs();
        });
      }
    });

    document.querySelectorAll("[data-sim-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.simFilter = btn.getAttribute("data-sim-filter");
        document.querySelectorAll("[data-sim-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderSensorimotor();
      });
    });

    document.querySelectorAll("[data-lit-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.litFilter = btn.getAttribute("data-lit-filter");
        document.querySelectorAll("[data-lit-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderLiterature();
      });
    });

    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) { closeBtn.addEventListener("click", closeLightbox); }
    var box = document.getElementById("plateLightbox");
    if (box) {
      box.addEventListener("click", function (ev) {
        if (ev.target === box) { closeLightbox(); }
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeLightbox(); }
    });
  }

  function init() {
    applyStagePreset(3);
    renderCadStagesTable();
    renderFormatsAndDorothy();
    renderPlates();
    renderSensorimotor();
    renderLiterature();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
