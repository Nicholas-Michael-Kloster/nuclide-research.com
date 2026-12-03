(() => {
  "use strict";

  const body = document.body;
  const CONTRAST_KEY = "mz_carbon_contrast";
  const KIT_KEY = "mz_open_cad_kit_v5";

  // =========================================================================
  // 1. ALL 19 CARBON v5.0 SPECIMENS (VERIFIED METRICS & OPEN CAD DOWNLOADS)
  // =========================================================================
  const SPECIMENS = [
    {
      key: "oris_piercings",
      line: "07",
      cats: ["perioral", "track_b"],
      code: "LINE 07 // PRL-01-PERIORAL-SUITE · LUMEN, TETRA & SAGE",
      shortTab: "07 · PRL-01 Perioral",
      title: "PRL-01 Bidirectional Extra-Oral Lip Jewelry & Glasses Suite",
      specSummary: "u-LPBF ASTM F136 Ti-6Al-4V ELI + 4D SMP/LCE (Tg 34.5 C) · 26,120 Tris",
      desc: "Strictly extra-oral (zero intraoral discs, zero tooth/gingival contact) bidirectional 400 Hz electromagnetic articulography and 150 Hz 4D magneto-active vermilion pacing bridged to Snap Specs and Meta Glasses via shared 3.20 mm UCC-01 capsules.",
      img1: "./downloads/decortique_ucc01_perioral_xray.svg",
      img2: "./downloads/decortique_ucc01_perioral_xray.svg",
      xraySvg: "./downloads/decortique_ucc01_perioral_xray.svg",
      telemetryMode: "perioral",
      trackALabel: "TRACK A : PIERCED ASTM F136 TOP",
      trackBLabel: "TRACK B : 4D SELF-CONFORMING CUFF",
      massA: "0.41 g (< 0.65 g limit)",
      massB: "0.58 g (< 0.65 g limit)",
      gattA: "0x01 (-0.85 mm normal, 1.00x PWM)",
      gattB: "0x02 (-1.45 mm normal, +12% PWM)",
      sizesA: ["16G (1.2 mm) Curved Barbell + 0.45 mm Bent Push-Pin", "14G (1.6 mm) Curved Barbell + 0.45 mm Bent Push-Pin"],
      sizesB: ["CUFF-S (7.5 mm Wrap · 2.007 kPa · 22C & 35C CAD)", "CUFF-M (10.0 mm Wrap · 1.940 kPa · 22C & 35C CAD)", "CUFF-L (12.5 mm Wrap · 1.900 kPa · 22C & 35C CAD)"],
      accSafety: "Strictly extra-oral geometry: zero flat-back discs inside the oral cavity, eliminating enamel abrasion, gingival recession, saliva pH corrosion, and aspiration risk. Hermetic IP68 Grade 23 titanium shell; ISO 10993-5/10 non-cytotoxic outer surfaces.",
      accProcess: "Track A: u-LPBF ASTM F3001 Ti-6Al-4V ELI (15 um layers, 720 C 2h < 10^-5 mbar vacuum anneal, electropolished Ra < 0.2 um). Track B: 3-zone Micro-DLP urethane-acrylate SMP / thiol-acrylate LCE (Tg = 34.5 C, 13.2 s recovery) + DIW 30 wt% 5 um Parylene-C NdFeB 4D MAE pad.",
      accFea: "Watertight 2-Manifold · 0 open edges · 26,120 tris (20,688B + 5,432W) · BBox 116.00 x 80.76 x 115.85 mm · 24-State Riccati EKF 400 Hz RMS: 0.276 mm (Pierced) / 0.364 mm (4D Cuff) <= 0.40 mm · SNR 59.66 dB @ 65 mm · MAE shear 95.6 um.",
      accBom: "4x UCC-01 Universal Core Capsules (3.20x1.65 mm) + Track A 0.45 mm push-pin crowns (2.0 N retention) + Track B CUFF-S/M/L (wet shear > 1.01 N) · Quarter-turn jeweler bayonet swap in 8 s.",
      base: "./downloads/maison_zoe_oris_lip_piercing_suite",
      dist: 0.23, pitch: 0.08, yaw: 0.16
    },
    {
      key: "ucc01_kit",
      line: "00",
      cats: ["perioral", "track_b"],
      code: "LINE 00 // UCC-01-DUAL-TRACK-KIT · ZOE, GEMMA & MONO",
      shortTab: "00 · UCC-01 Core Kit",
      title: "UCC-01 Universal Core Capsule, Push-Pin Tops & CUFF-S/M/L Plate",
      specSummary: "3.20 x 1.65 mm Grade 23 Ti Core + 22C/35C 4D Cuffs · 10,128 Tris",
      desc: "Complete Phase 1 perioral manufacturing build plate containing the shared 3.20 x 1.65 mm UCC-01 cartridge, Track A 4.20 mm threadless push-pin cabochons, and Track B CUFF-S/M/L non-pierced 4D lip cuffs in both 22 C open print state and 35 C recovered verification meshes.",
      img1: "./downloads/decortique_ucc01_perioral_xray.svg",
      img2: "./downloads/decortique_ucc01_perioral_xray.svg",
      xraySvg: "./downloads/decortique_ucc01_perioral_xray.svg",
      telemetryMode: "perioral",
      trackALabel: "TRACK A : 4.20 MM TI CABOCHON",
      trackBLabel: "TRACK B : TRI-ZONE 4D SMP CUFF",
      massA: "0.41 g w/ UCC-01 Core",
      massB: "0.52 - 0.64 g (S / M / L)",
      gattA: "0x01 (3.22 mm H7/h6 Bore)",
      gattB: "0x02 (80x120 um Wet-Grip Pillars)",
      sizesA: ["UCC-01 Core (3.20 mm OD x 1.65 mm H) + 0.45x4.80 mm 5-deg Pin"],
      sizesB: ["CUFF-S (7.5 mm) + CUFF-M (10.0 mm) + CUFF-L (12.5 mm) Multi-State Plate"],
      accSafety: "0.15 mm laser-welded Grade 23 Ti-6Al-4V cup completely isolates the Parylene-C coated N52 dipole; external 0.20 mm quarter-turn bayonet locks at > 8 N without adhesives.",
      accProcess: "180 mT Halbach array UV cross-linking aligns 5 um NdFeB microparticles at 45 deg inside Shore 25A medical platinum silicone (0.35 mm compliant tactile membrane).",
      accFea: "Watertight 2-Manifold · 0 open edges · 10,128 tris (384B + 9,744W) · BBox 76.00 x 76.00 x 14.10 mm · Euler-Bernoulli clamping: 2.007 / 1.940 / 1.900 kPa (< 2.5 kPa capillary safe).",
      accBom: "UCC-01 Grade 23 Ti cups + 1.50x1.00 mm N52 cylinders (|m| = 2.081e-3 A*m^2) + Track A push-pin tops + Track B 22C/35C cuffs · Swap time 6 s.",
      base: "./downloads/maison_zoe_ucc01_and_4d_cuffs",
      dist: 0.14, pitch: 0.42, yaw: 0.24
    },
    {
      key: "mz09_ocular",
      line: "09",
      cats: ["ocular", "track_b"],
      code: "LINE 09 // MZ-09-OCULAR-PROSTHESIS · LUMEN, FLORA, TETRA & MONO",
      shortTab: "09 · MZ-09 Ocular",
      title: "MZ-09 Bidirectional 3D/4D Couture Ocular Prosthesis & Orbital Suite",
      specSummary: "4D Photo-LCE Iris + 25 um PMPC Hydrogel + 18.5 MHz Au LC · 2,880 Tris",
      desc: "Zero-battery, zero-wire ocular prosthesis (< 2.1 g nitrogen-vaulted SG 1.041) uniting an autonomous 4D photo-responsive pupil (2.35 mm daylight <-> 6.35 mm dim), 250 Hz conjugate gaze & dry-blink sensing via smart-glasses eyewire ring, and MRI-conditional pure gold LC core.",
      img1: "./downloads/decortique_mz09_ocular_xray.svg",
      img2: "./downloads/decortique_mz09_ocular_xray.svg",
      xraySvg: "./downloads/decortique_mz09_ocular_xray.svg",
      telemetryMode: "ocular",
      trackALabel: "OCU-CORE-MRI : 18.5 MHZ PURE AU LC",
      trackBLabel: "OCU-CORE-MAG : N52 + TI MRI VESSEL",
      massA: "1.841 g Full / 0.92 g Scleral Shell",
      massB: "1.843 g (+ REMOVE PRIOR TO MRI Vessel)",
      gattA: "0.0000 N*m 3.0T MRI Torque (Safe)",
      gattB: "1.011 mN*m @ 3T (Must Remove for MRI)",
      sizesA: ["MZ-09-FULL Biomimetic OCT Match + OCU-CORE-MRI (Au LC)", "MZ-09-SHELL (0.9-1.2 mm Scleral) + Shahr-i Sokhta 24k Gold"],
      sizesB: ["MZ-09-FULL Kintsugi Titanium & Pearl + OCU-CORE-MAG + Ti Vessel", "MZ-09-SHELL Deep Ocean Teal 4D Lattice + OCU-CORE-MAG + Ti Vessel"],
      accSafety: "Zero batteries, zero wires, zero orbital heat. OCU-CORE-MRI uses a 4.5 mm pure gold planar spiral LC resonator (0.0 N*m ferromagnetic torque at 3.0T). OCU-CORE-MAG ships with an engraved Grade 5 titanium REMOVE PRIOR TO MRI storage vessel.",
      accProcess: "Multi-material voxel PolyJet biocompatible methacrylate (hollow N2 buoyancy vault SG = 1.041) + u-SLA azobenzene/spiropyran 4D LCE iris (1.68 s constriction) + Ra < 15 nm PMMA dome grafted with 25 um zwitterionic PMPC brush (> 65% blink friction drop).",
      accFea: "Watertight 2-Manifold · 0 open edges · 2,880 tris (576B + 2,304W) · BBox 71.00 x 71.00 x 12.77 mm · Resonant f0 = 18.50 MHz (L = 1.48 uH, C = 50 pF) · Clip-on OCU-RIM-01 eyewire reader < 3.2 g @ 250 Hz.",
      accBom: "MZ-09-FULL & MZ-09-SHELL meshes + 4D LCE iris disc + OCU-CORE-MRI Au spiral + engraved Ti MRI vessel + silicone suction cup · 2 s removal.",
      base: "./downloads/maison_zoe_mz09_ocular_prosthesis",
      dist: 0.13, pitch: 0.44, yaw: 0.20
    },
    {
      key: "dhm01_hub",
      line: "04",
      cats: ["upperlimb", "track_b"],
      code: "LINE 04 // DHM-01-HAATH-PHOOL · TETRA, GEMMA & LUMEN",
      shortTab: "04 · DHM-01 Haath Phool",
      title: "DHM-01 Dorsal Hand Medallion & Haath Phool 5-Finger Telemetry Hub",
      specSummary: "18.0 x 4.2 mm Grade 23 Ti + 6x TMR + N/S/E/W 4D MAE · 5,316 Tris",
      desc: "Ultra-low-profile 18.0 mm dorsal metacarpal medallion reading all 5 battery-free 4D LCE finger rings (11.2 - 14.8 MHz LC + N52) while delivering silent 4-quadrant (North/South/East/West) 4D MAE spatial navigation cues to the back of the hand.",
      img1: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      img2: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      xraySvg: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "TRACK A : 14G DERMAL ANCHOR BAYONET",
      trackBLabel: "TRACK B : HAATH PHOOL CHAIN HARNESS",
      massA: "3.40 g Snap-Top Medallion",
      massB: "6.80 g w/ Ti Chain & Wrist Loop",
      gattA: "6x TMR + 11.2-14.8 MHz LC Reader",
      gattB: "4-Quadrant N/S/E/W 4D MAE Pad",
      sizesA: ["18.0 x 4.2 mm Medallion for 14G (1.6 mm) 3rd-Metacarpal Dermal"],
      sizesB: ["Haath Phool S/M (145-165 mm Wrist) + 5 Ring Tethers", "Haath Phool M/L (165-190 mm Wrist) + 5 Ring Tethers"],
      accSafety: "Keeps palms and fingertips 100% bare and unobstructed for natural tactile touch, grip, and washability; Track B requires zero piercings via articulated titanium micro-chains.",
      accProcess: "DMLS Grade 23 Ti-6Al-4V medallion bezel + 4-layer polyimide flex PCB + DIW 4-quadrant anisotropic 4D MAE skin-contact compass pad.",
      accFea: "Watertight 2-Manifold · 0 open edges · 5,316 tris (600B + 4,716W) · BBox 88.80 x 120.89 x 27.29 mm · 5-finger orthogonal LC frequency separation >= 900 kHz.",
      accBom: "DHM-01 18 mm medallion + 6x TMR2309 + planar multi-freq LC coil + BNO086 9-axis IMU + Haath Phool chain harness.",
      base: "./downloads/maison_zoe_dhm01_haath_phool_hub",
      dist: 0.21, pitch: 0.38, yaw: 0.25
    },
    {
      key: "bazuband_cuff",
      line: "03",
      cats: ["upperlimb", "track_b"],
      code: "LINE 03 // MZ-03B-BAZUBAND · TOSI, ELIZA & TETRA",
      shortTab: "03 · MZ-03B Bazuband",
      title: "MZ-03B Coiled 4D Bazuband 8-Ch Dry sEMG & Deep-Pressure Arm Cuff",
      specSummary: "8-Ch 2 kHz ADS1298 sEMG + nRF54H20 + Qorvo UWB · 4,336 Tris",
      desc: "Classical coiled upper-arm/forearm Bazuband pairing a self-conforming 4D SMP/LCE band (200 - 340 mm circumference, < 3.0 kPa) with 8 dry Ag/CNT-TPU sEMG electrodes, a silent 0.5-4 Hz parasympathetic deep-pressure squeeze actuator, and UWB spatial ranging.",
      img1: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      img2: "./downloads/electronics_flex_pcb_schematic.svg",
      xraySvg: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "FOREARM MYOELECTRIC (8-CH 2 KHZ)",
      trackBLabel: "BICEP DEEP-PRESSURE + UWB ANCHOR",
      massA: "38.5 g Complete Compute Band",
      massB: "42.0 g w/ Calming Squeeze Sleeve",
      gattA: "ADS1298 (>110 dB CMRR, < 12 ms)",
      gattB: "nRF54H20 BLE 5.4 ISO + DW3120 UWB",
      sizesA: ["Coiled 4D SMP/LCE Forearm Fit (200 - 275 mm, < 3.0 kPa)"],
      sizesB: ["Coiled 4D SMP/LCE Upper-Arm Fit (260 - 340 mm, < 3.0 kPa)"],
      accSafety: "Offloads 100% of lithium battery capacity (180 mAh LiFePO4/LiPo in sealed dorsal Ti pod) away from fingers, lips, and eyes; Qi2 magnetic charging.",
      accProcess: "Multi-material conductive CNT/Ag-TPU dry flower-petal electrodes co-printed inside Shore 35A biocompatible elastomer + brushed Ti-6Al-4V dorsal compute clasp.",
      accFea: "Watertight 2-Manifold · 0 open edges · 4,336 tris (216B + 4,120W) · BBox 89.18 x 85.98 x 84.00 mm · 14+ hr active battery life · End-to-end gesture-to-glasses latency < 12 ms.",
      accBom: "TI ADS1298 24-bit 8-ch AFE + Nordic nRF54H20 + Qorvo DW3120 UWB + 8 dry Ag/CNT-TPU pads + Qi2 receiver coil.",
      base: "./downloads/maison_zoe_bazuband_semg_cuff",
      dist: 0.19, pitch: 0.30, yaw: 0.32
    },
    {
      key: "glass_pod",
      line: "06",
      cats: ["perioral", "ocular"],
      code: "LINE 06 // GLASS-POD-01 · TOSI, LUMEN & SAGE",
      shortTab: "06 · GLASS-POD-01",
      title: "GLASS-POD-01 Smart-Glasses Nose-Bridge TMR & Rim-Coil Bridge",
      specSummary: "< 7.6 g Snap-On for Meta Wayfarer & Snap Specs · 5,184 Tris",
      desc: "Featherweight (< 8 g) snap-on nose-bridge and lower-eyewire module adapting Meta Ray-Ban Wayfarer and Snap Specs frames with 5x non-coplanar 400 Hz 3-axis TMR sensors, 6-axis IMU, nRF5340 Riccati EKF, and planar Class-D lower-rim 4D MAE drive coils.",
      img1: "./downloads/decortique_ucc01_perioral_xray.svg",
      img2: "./downloads/electronics_flex_pcb_schematic.svg",
      xraySvg: "./downloads/electronics_flex_pcb_schematic.svg",
      telemetryMode: "perioral",
      trackALabel: "META RAY-BAN WAYFARER CLIP",
      trackBLabel: "SNAP SPECS WAVEGUIDE CLIP",
      massA: "7.40 g (< 8.0 g spec)",
      massB: "7.65 g (< 8.0 g spec)",
      gattA: "BLE LE Audio Whisper (< 22 ms)",
      gattB: "Snap Lens Studio HUD Cue (< 8 ms)",
      sizesA: ["Meta Wayfarer Standard Bridge (20-22 mm) + Planar Rim Coils"],
      sizesB: ["Snap Specs Waveguide Bridge + OCU-RIM-01 Eyewire Port"],
      accSafety: "Hardware 5.6% max PWM duty clamp holds lower-rim steady-state temperature at 34.94 C (< 38.0 C IEC 60601-1 skin-adjacent thermal ceiling) with 9.14 mW average coil dissipation.",
      accProcess: "SLS PA12 matte charcoal snap saddle + 4-layer polyimide flex PCB (12-turn 0.18 mm Cu planar rim coils, R = 1.85 Ohm) + silicone nose-pad boots.",
      accFea: "Watertight 2-Manifold · 0 open edges · 5,184 tris (2,000B + 3,184W) · BBox 122.40 x 13.05 x 40.67 mm · SNR 59.66 dB @ 65 mm, 48.46 dB @ 100 mm (> 25 dB PASS).",
      accBom: "5x TDK TMR2309 (80 pT/rtHz) + InvenSense ICM-42688-P + Nordic nRF5340-QKAA + TI DRV8837C H-bridge · Full KiCad 7.0 schematic included.",
      base: "./downloads/maison_zoe_smart_glasses_bridge_pod",
      dist: 0.21, pitch: 0.22, yaw: 0.26
    },
    {
      key: "bench_rig",
      line: "00",
      cats: ["perioral"],
      code: "LINE 00 // JIG-MAG-RIG-LIP-01 · MONO, SAGE & TETRA",
      shortTab: "00 · JIG-MAG & RIG-LIP",
      title: "JIG-MAG-01 Halbach DIW Curing Jig & RIG-LIP-01 Heated Lip Phantom",
      specSummary: "180 mT Halbach UV Jig + 35.5 C Ecoflex 00-30 Servo Rig · 4,008 Tris",
      desc: "Open benchtop fabrication and verification fixtures: JIG-MAG-01 orients 5 um NdFeB microparticles at 45 deg under a 180 mT Halbach array during UV DIW curing, and RIG-LIP-01 validates 400 Hz tracking and < 2.5 kPa clamping at 65 mm nose-to-lip distance.",
      img1: "./downloads/decortique_ucc01_perioral_xray.svg",
      img2: "./downloads/decortique_ucc01_perioral_xray.svg",
      xraySvg: "./downloads/decortique_ucc01_perioral_xray.svg",
      telemetryMode: "perioral",
      trackALabel: "JIG-MAG-01 (180 MT HALBACH DIW)",
      trackBLabel: "RIG-LIP-01 (35.5 C SERVO PHANTOM)",
      massA: "8-Magnet Halbach Ring (Zero Iron)",
      massB: "65.0 mm Glasses-to-Lip Calibration",
      gattA: "45 deg Anisotropic MAE Orientation",
      gattB: "Dual Non-Magnetic Servo Trajectory",
      sizesA: ["4-Well UCC-01 3.20 mm Curing Insert + UV Optical Window"],
      sizesB: ["Heated 35.5 C PTC Ecoflex 00-30 Upper/Lower Lip Phantom"],
      accSafety: "Uses strictly non-magnetic Grade 2 titanium M3 fasteners and remote nylon pushrods so zero stray steel distorts the 400 Hz TMR calibration baseline.",
      accProcess: "FDM PETG / SLS PA12 structural frame + cast Smooth-On Ecoflex 00-30 anatomical upper/lower vermilion ridges.",
      accFea: "Watertight 2-Manifold · 0 open edges · 4,008 tris (456B + 3,552W) · BBox 104.00 x 104.00 x 93.00 mm.",
      accBom: "8x 6x6x12 mm N52 Halbach segments + 2x micro-servos (120 mm remote linkage) + 5V Kapton PTC heater + NTC thermistor.",
      base: "./downloads/maison_zoe_bench_fixtures_lip_rig",
      dist: 0.22, pitch: 0.30, yaw: 0.35
    },
    {
      key: "corset",
      line: "01",
      cats: ["exoskeleton"],
      code: "LINE 01 // MZ-01-CORSET · TOSI, TETRA & ZOE",
      shortTab: "01 · MZ-01 Corset",
      title: "MZ-01 Sculpted Hourglass Liner & 12-Rib Titanium Spine Corset",
      specSummary: "2.2 mm Breathable Shell + 12 Torx T5 Ti Ribs · 27,480 Tris",
      desc: "True hollow 2.2 mm comfort-beveled wearable hourglass torso shell (11,040 body tris) interlocked with 12 surface-conformal Grade 23 titanium rib blades, sculpted sternal shield, and 7 MR63ZZ ceramic butterfly vertebral hinges (16,440 wearable tris).",
      img1: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "TRACK A : RIGID DMLS TI-6AL-4V RIBS",
      trackBLabel: "TRACK B : BREATHABLE TPU-90A LINER",
      massA: "542.4 g Hybrid PA12/TPU + Ti Ribs",
      massB: "2,379.1 g Full Solid Ti Reference",
      gattA: "CORSET-CORE-01 Dorsal IMU Bayonet",
      gattB: "12x Captive M3 Torx T5 Sternal Ribs",
      sizesA: ["Atelier 1:1 Sculpted Torso (310.1 x 225.0 x 271.2 mm · >= 2.2 mm Wall)"],
      sizesB: ["Parametric .SCAD Ribcage Scaling (XS - XL Thoracic Envelope)"],
      accSafety: "Non-clinical postural and ergonomic wearable research sculpture; rolled comfort edges and breathable 2.2 mm liner prevent pinch points.",
      accProcess: "DMLS Ti-6Al-4V Grade 23 rib blades and dorsal butterfly vertebrae + SLS TPU-90A / PA12 breathable inner hourglass shell.",
      accFea: "Watertight 2-Manifold · 0 open edges · Exact 27,480 tris (11,040B + 16,440W) · Single-tool Torx T5 field service < 60 s.",
      accBom: "12x captive M3 Torx T5 titanium screws + 7x MR63ZZ hybrid ceramic bearings + CORSET-CORE-01 dorsal telemetry dock.",
      base: "./downloads/maison_zoe_titanium_spine_corset",
      dist: 0.58, pitch: 0.16, yaw: 0.28
    },
    {
      key: "spinal_harness",
      line: "01",
      cats: ["exoskeleton"],
      code: "LINE 01 // MZ-05-SPINAL-HARNESS · TETRA & ZOE",
      shortTab: "01 · MZ-05 Tensegrity",
      title: "MZ-05 Sculpted Dorsal Spinal Recovery Tensegrity Exoskeleton",
      specSummary: "11 Butterfly Vertebrae + 8 Tungsten Tensegrity Cables · 18,888 Tris",
      desc: "Eleven sculpted butterfly-vertebra medallions molded to natural C7-L1 curvature (7,816 tris) interlocked with over-shoulder scapular couture saddles and eight braided-tungsten tensegrity cables (||QP||_F = 1.42e-12, 11,072 wearable tris).",
      img1: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "TRACK A : DMLS TI BUTTERFLY SPINE",
      trackBLabel: "TRACK B : OVER-SHOULDER SADDLES",
      massA: "619.65 g Ti-6Al-4V Exoskeleton",
      massB: "141.27 g Lightweight SLS PA12",
      gattA: "Tensegrity Equilibrium 1.42e-12",
      gattB: "11x MR63ZZ Ceramic Hinge Barrels",
      sizesA: ["C7-L1 Dorsal Column (307.24 x 140.61 x 305.49 mm)"],
      sizesB: ["Parametric .SCAD Kyphosis & Scapular Saddle Span"],
      accSafety: "Non-clinical biomechanical tensegrity design study; zero permanent glue, captive swaged cable ferrules.",
      accProcess: "DMLS Ti-6Al-4V vertebral medallions + burnished Champagne-Gold PVD scapular couture saddles.",
      accFea: "Watertight 2-Manifold · 0 open edges · 18,888 tris (7,816B + 11,072W) · SymPy-verified Snelson tensegrity balance.",
      accBom: "11x MR63ZZ ceramic bearings + 8x 0.8 mm braided tungsten cables + 6x Torx T5 cape bosses · Field swap < 60 s.",
      base: "./downloads/maison_zoe_dorsal_spinal_harness",
      dist: 0.62, pitch: 0.16, yaw: 2.75
    },
    {
      key: "arm_hand",
      line: "02",
      cats: ["upperlimb", "exoskeleton"],
      code: "LINE 02 // MZ-A4-ARM-HAND · TETRA & GEMMA",
      shortTab: "02 · MZ-A4 D'Manus-5",
      title: "MZ-A4 Sculpted D'Manus-5 Hand & Phalanx Stabilizer Ring Parure",
      specSummary: "0.42 mm Phalanx Grooves + 6/6 Fruit Gentleness · 28,142 Tris",
      desc: "Flagship paired hand-and-jewelry system: print the sculpted 1:1 forearm and 5-fingered hand (13,862 body tris with 0.42 mm annular docking grooves), then slide on 4 interlocking stabilizer rings and the 5-bearing wrist cuff (14,280 wearable tris).",
      img1: "../dmanus5/dmanus5_gentleness_matrix.svg",
      img2: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      xraySvg: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "DMLS TI-6AL-4V SCULPTED HAND",
      trackBLabel: "INTERLOCKING GOLD RING PARURE",
      massA: "420.0 g Gyroid PA12 / 1,842 g Solid Ti",
      massB: "1.42 N Gentle Raspberry Touch (6/6)",
      gattA: "0.42 mm Keyed Phalanx Channels",
      gattB: "Passive N52 ReSkin Hall Calibration",
      sizesA: ["1:1 Anatomia Forearm + 5-Finger Hand (129.4 x 83.7 x 258.5 mm)"],
      sizesB: ["4x Interlocking Phalanx Rings + 5-Bearing Wrist Horology Bridge"],
      accSafety: "Closed-loop force clamp verified across 6/6 delicate fruit grasps (raspberry 1.42 N < 2.2 N bruise threshold; 0 crushed specimens).",
      accProcess: "DMLS Ti-6Al-4V or SLS PA12 hand chassis + Champagne-Gold PVD stabilizer rings.",
      accFea: "Watertight 2-Manifold · 0 open edges · Exact 28,142 tris (13,862B + 14,280W) · Ring dock/calibration < 15 s.",
      accBom: "4x Hall-flux phalanx rings + 5x MR52ZZ wrist bridge bearings + 37.5 mm Torx T5 bayonet plinth.",
      base: "./downloads/maison_zoe_arm_dmanus5_module",
      dist: 0.50, pitch: 0.14, yaw: 0.22
    },
    {
      key: "auris_earrings",
      line: "08",
      cats: ["perioral", "track_b"],
      code: "LINE 08 // MZ-08-AURIS-EARRINGS · LUMEN & ELIZA",
      shortTab: "08 · MZ-08 Auris Pair",
      title: "MZ-08 Auris Hearing-Assist & Live Translation Chandelier Earrings",
      specSummary: "4.6 g Zero-Tug Mastoid Saddle + BLE 5.3 Auracast · 9,536 Tris",
      desc: "Matched Left + Right pair of featherweight (4.6 g) behind-the-ear Ti-6Al-4V helix-to-mastoid bone-conduction saddles and open-concha waveguides paired with 18k Champagne-Gold 7-louver endfire dual-MEMS beamforming chandeliers (< 22 ms whispered translation).",
      img1: "./downloads/decortique_ucc01_perioral_xray.svg",
      img2: "./downloads/electronics_flex_pcb_schematic.svg",
      xraySvg: "./downloads/electronics_flex_pcb_schematic.svg",
      telemetryMode: "perioral",
      trackALabel: "PIERCED POST + MASTOID SADDLE",
      trackBLabel: "NON-PIERCED HELIX EAR-CUFF SADDLE",
      massA: "4.60 g / Ear (78% on Mastoid Saddle)",
      massB: "4.75 g / Ear (Zero Earlobe Tug)",
      gattA: "BLE 5.3 LE Audio LC3 (< 22 ms)",
      gattB: "9.8 - 11.5 dB MVDR Noise Rejection",
      sizesA: ["Matched Left + Right Pair (20G ASTM F136 Post + Mastoid Saddle)"],
      sizesB: ["Matched Left + Right Non-Pierced Helix-Concha Cuff Pair"],
      accSafety: "100% open ear canal preserves natural environmental awareness while routing 78% of mass onto the retro-auricular mastoid saddle.",
      accProcess: "DMLS Ti-6Al-4V mastoid conduction saddles + 18k Champagne-Gold PVD 7-louver acoustic chandeliers.",
      accFea: "Watertight 2-Manifold · 0 open edges · 9,536 tris (2,112B + 7,424W) · BBox 73.60 x 36.78 x 66.93 mm · 18 mm endfire dual-MEMS spacing.",
      accBom: "4x digital PDM MEMS mics + bilateral mastoid bone transducers + BLE 5.3 LE Audio LC3 / Auracast SoC.",
      base: "./downloads/maison_zoe_auris_translation_earrings",
      dist: 0.145, pitch: 0.16, yaw: 0.52
    },
    {
      key: "ring",
      line: "04",
      cats: ["upperlimb", "track_b"],
      code: "LINE 04 // MZ-04-RING · LUMEN & TETRA",
      shortTab: "04 · MZ-04 4D Ring",
      title: "MZ-04 Battery-Free 4D LCE Self-Sizing Phalanx Stabilizer Ring",
      specSummary: "Tg 33 C 4D LCE Liner + 11.2-14.8 MHz LC + N52 · 5,776 Tris",
      desc: "Twin comfort-beveled Ti-6Al-4V phalanx cradles united by a Champagne-Gold X-cross PIP stabilizer bridge, compliant Tg = 33 C 4D LCE self-sizing inner sleeve (+/- 1.5 US ring sizes for diurnal edema), and unique per-finger resonant LC + N52 fiducials.",
      img1: "./downloads/decortique_mz09_ocular_xray.svg",
      img2: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      xraySvg: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "HUMAN FINGER 4D SELF-SIZING",
      trackBLabel: "MZ-A4 PRINTED HAND DOCK FIT",
      massA: "1.82 g Hollow Ti/LCE (< 1.9 g)",
      massB: "6.31 g Solid Cast Platinum/Gold",
      gattA: "Thumb 11.2 .. Pinky 14.8 MHz LC",
      gattB: "0.0 mW Passive IP68 Washable",
      sizesA: ["US 4-6.5 Self-Sizing 4D LCE", "US 7-9.5 Self-Sizing 4D LCE (17.3 mm Nominal)", "US 10-13 Self-Sizing 4D LCE"],
      sizesB: ["0.42 mm Keyed MZ-A4 D'Manus-5 Phalanx Groove Fit"],
      accSafety: "Zero batteries or electronics on the fingers; completely waterproof (IP68) for handwashing; prevents lateral PIP hyperextension without blocking flexion.",
      accProcess: "u-LPBF Ti-6Al-4V / 18k Gold PVD outer cradle + micro-DLP Tg = 33 C liquid crystal elastomer inner sizing band.",
      accFea: "Watertight 2-Manifold · 0 open edges · 5,776 tris (3,584B + 2,192W) · BBox 24.87 x 23.33 x 17.90 mm.",
      accBom: "Twin phalanx bands + X-bridge + 1.5x0.8 mm N52 dipole + printed gold spiral LC tank.",
      base: "./downloads/maison_zoe_split_ring",
      dist: 0.062, pitch: 0.36, yaw: 0.26
    },
    {
      key: "cuff",
      line: "03",
      cats: ["upperlimb"],
      code: "LINE 03 // MZ-03-CUFF · FLORA & TOSI",
      shortTab: "03 · MZ-03 Wrist Cuff",
      title: "MZ-03 Sculpted Kinetic Wrist Cuff & 5-Bearing Horology Bridge",
      specSummary: "Oval-Saddle Ti-6Al-4V + 5x MR52ZZ Ceramic Bearings · 13,608 Tris",
      desc: "Anatomical oval-saddle brushed-titanium wrist frame (8,640 tris) interlocked with a detachable Champagne-Gold dorsal horological bridge housing 5 miniature MR52ZZ hybrid ceramic bearings (4,968 wearable tris).",
      img1: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      img2: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      xraySvg: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "STANDALONE KINETIC WRIST CUFF",
      trackBLabel: "DOCKED ON MZ-A4 PRINTED FOREARM",
      massA: "21.05 g PA12 / 92.33 g Solid Ti",
      massB: "5x MR52ZZ (2x5x2.5 mm) Bearings",
      gattA: "Zero-Friction Tendon Routing",
      gattB: "Single Torx T5 Bridge Release",
      sizesA: ["Oval Wrist Saddle (73.95 x 57.96 x 60.95 mm · Min Wall 2.1 mm)"],
      sizesB: ["Parametric .SCAD Wrist Major/Minor Axis"],
      accSafety: "Smooth chamfered ulnar-styloid relief prevents wrist bone pressure during pronation and supination.",
      accProcess: "DMLS Ti-6Al-4V saddle frame + burnished Champagne-Gold PVD horology bridge.",
      accFea: "Watertight 2-Manifold · 0 open edges · 13,608 tris (8,640B + 4,968W) · Bridge swap < 35 s.",
      accBom: "5x MR52ZZ ceramic bearings + 0.6 mm braided tungsten cables + captive M3 Torx T5 screws.",
      base: "./downloads/maison_zoe_kinetic_cuff",
      dist: 0.17, pitch: 0.34, yaw: 0.22
    },
    {
      key: "collar",
      line: "05",
      cats: ["exoskeleton", "track_b"],
      code: "LINE 05 // MZ-02-COLLAR · SAGE & GEMMA",
      shortTab: "05 · MZ-02 4D Collar",
      title: "MZ-02 Saddle-Contoured 4D Auxetic Collar (-22 deg Re-Entrant)",
      specSummary: "40-Cell Auxetic Lattice (nu_eff < 0) + N52 Clasps · 16,384 Tris",
      desc: "2-tier 40-cell re-entrant auxetic honeycomb collar (-22 deg, nu_yx = -0.535 < 0) contoured to the human trapezius and clavicle saddle so it expands synclastically during breathing and neck rotation without pinching.",
      img1: "./downloads/decortique_mz09_ocular_xray.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "SLS TPU-90A FLEXIBLE 4D LATTICE",
      trackBLabel: "DMLS TI + GOLD CALIBRATION CLASPS",
      massA: "53.12 g SLS TPU-90A",
      massB: "199.41 g Full Ti Sculpture",
      gattA: "nu_yx = -0.535 (SymPy Verified)",
      gattB: "4x N52 Slide-Keyed Clasp Pods",
      sizesA: ["Standard Clavicle Saddle (162.98 x 152.64 x 62.88 mm)"],
      sizesB: ["Parametric .SCAD Neck Radius & Cell Angle theta"],
      accSafety: "Breakaway magnetic anterior clasp releases cleanly under > 18 N snag load for wearer safety.",
      accProcess: "SLS TPU-90A elastomers + DMLS Champagne-Gold PVD clasp pods.",
      accFea: "Watertight 2-Manifold · 0 open edges · 16,384 tris (14,784B + 1,600W) · Clasp swap < 25 s.",
      accBom: "4x 4x2 mm N52 neodymium magnets in removable Torx T5 pods.",
      base: "./downloads/maison_zoe_4d_auxetic_collar",
      dist: 0.34, pitch: 0.42, yaw: 0.25
    },
    {
      key: "cervical_yoke",
      line: "05",
      cats: ["upperlimb", "exoskeleton", "track_b"],
      code: "LINE 05 // MZ-06-CERVICAL-YOKE · GEMMA, LUMEN & ZOE",
      shortTab: "05 · MZ-06 Shoulder Yoke",
      title: "MZ-06 Spatial Compass Shoulder Epaulette & Clavicle Couture Yoke",
      specSummary: "6-Zone 360 deg Wideband LRA Compass + Clavicle Wings · 6,304 Tris",
      desc: "Surface-molded C6-T1 cervical-acromial couture yoke sweeping across the clavicles and deltoid ridge, integrating a 6-zone 360 deg wideband LRA spatial radar (80-250 Hz) paired with smart-glasses ToF/CV blind-spot detection.",
      img1: "./downloads/decortique_dmanus5_haath_phool_xray.svg",
      img2: "./downloads/electronics_flex_pcb_schematic.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "upperlimb",
      trackALabel: "TRACK A : 3-NODE CLAVICLE DERMALS",
      trackBLabel: "TRACK B : DRAPED EPAULETTE SADDLE",
      massA: "89.83 g SLS PA12 / Carbon",
      massB: "394.01 g DMLS Ti-6Al-4V",
      gattA: "6-Zone 360 deg Spatial LRA Array",
      gattB: "Mates w/ MZ-01, MZ-05 & MZ-09",
      sizesA: ["3-Point Clavicle-Acromion ConstellationPods"],
      sizesB: ["Full Draped Clavicle Yoke (391.82 x 150.16 x 80.90 mm)"],
      accSafety: "Translates blind-side pedestrian/vehicle approach vectors and speaker azimuth into intuitive shoulder taps without audio occlusion.",
      accProcess: "DMLS Ti-6Al-4V neck saddle + Champagne-Gold clavicle wings + 6 encapsulated resonant LRAs.",
      accFea: "Watertight 2-Manifold · 0 open edges · 6,304 tris (1,232B + 5,072W) · Field swap < 35 s.",
      accBom: "6x Vybronics VLV101040A wideband LRAs + 4x recessed M3 Torx T5 sternal clasps.",
      base: "./downloads/maison_zoe_cervical_clavicle_yoke",
      dist: 0.58, pitch: 0.28, yaw: 0.20
    },
    {
      key: "full_anatomy",
      line: "02",
      cats: ["exoskeleton"],
      code: "LINE 02 // MZ-A0-ANATOMY-FULL · ZOE (0,0) FULL COUNCIL",
      shortTab: "02 · MZ-A0 Full Parure",
      title: "MZ-A0 Sculpted Vitruvian Figure & Complete Interlocking Couture Parure",
      specSummary: "27,404 Body Tris + 5,256 Couture Wearable Tris · 32,660 Tris",
      desc: "Master reference sculpture uniting CC0 1.0 Vitruvian female anatomy (27,404 body tris) with surface-conformal interlocking haute-couture wearables (5,256 wearable tris): clavicle yoke, 8-rib corset, iliac girdle, wrist cuffs, and phalanx rings.",
      img1: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "1:4 DESKTOP ATELIER MAQUETTE",
      trackBLabel: "4X = 1.68 M FULL STATURE SCALE",
      massA: "868.76 g SLS PA12",
      massB: "3,810.49 g Solid Ti-6Al-4V",
      gattA: "Object 1 Body + Object 2 Parure",
      gattB: "Single Torx T5 / M3 Bayonets",
      sizesA: ["1:4 Maquette Scale (167.02 x 139.97 x 423.20 mm)"],
      sizesB: ["1:1 Full Stature Segmented Across MZ-A1 .. MZ-A5"],
      accSafety: "Derived from clean CC0 1.0 Public Domain human surface topology; strictly non-clinical fine-art and biomechanical reference.",
      accProcess: "Multi-object .3MF separates Object 1 (Anatomy) and Object 2 (Couture Parure) for dual-material printing.",
      accFea: "Watertight 2-Manifold · 0 open edges · 32,660 tris (27,404B + 5,256W).",
      accBom: "Captive M3 / Torx T5 bayonets + passive N52 Hall-flux calibration fiducials.",
      base: "./downloads/maison_zoe_full_human_anatomy",
      dist: 0.78, pitch: 0.10, yaw: 0.24
    },
    {
      key: "cranium",
      line: "02",
      cats: ["exoskeleton"],
      code: "LINE 02 // MZ-A1-CRANIUM · GEMMA & LUMEN",
      shortTab: "02 · MZ-A1 Bust + Collar",
      title: "MZ-A1 Sculpted Portrait Bust, Corneal Globes & Cervical Collar",
      specSummary: "10,080 Bust Tris + 3,208 Collar & Tiara Tris · 13,288 Tris",
      desc: "Gallery portrait bust with sculpted corneal globes, neck, clavicles, and machined Torx T5 pedestal paired with an interlocking cervical stabilizer collar, clavicle wings, and crown IMU calibration arc.",
      img1: "../assets/zoe-official-portrait.jpg",
      img2: "./downloads/decortique_mz09_ocular_xray.svg",
      xraySvg: "./downloads/decortique_mz09_ocular_xray.svg",
      telemetryMode: "ocular",
      trackALabel: "GYROID SLS PA12 GALLERY BUST",
      trackBLabel: "DMLS TI + GOLD COLLAR & TIARA",
      massA: "2,311.5 g SLS PA12",
      massB: "Keyed Cervical + Orbital Display",
      gattA: "Vestibular & Gaze Fiducial Arc",
      gattB: "Torx T5 Pedestal Mount",
      sizesA: ["1:1 Portrait Bust (186.00 x 182.28 x 251.62 mm · >= 3.0 mm Wall)"],
      sizesB: ["Desktop 0.5x Studio Scale"],
      accSafety: "Display and sensor-calibration bust for testing GLASS-POD-01, PRL-01, MZ-08, and MZ-09 benchtop alignment.",
      accProcess: "SLS PA12 / SLA matte limestone resin bust + DMLS Champagne-Gold collar.",
      accFea: "Watertight 2-Manifold · 0 open edges · 13,288 tris (10,080B + 3,208W).",
      accBom: "Bayonet pedestal + cervical collar + crown IMU calibration tiara · Swap < 30 s.",
      base: "./downloads/maison_zoe_cranial_cervical_module",
      dist: 0.54, pitch: 0.12, yaw: 0.22
    },
    {
      key: "pelvis",
      line: "02",
      cats: ["exoskeleton"],
      code: "LINE 02 // MZ-A3-PELVIS · MONO & TETRA",
      shortTab: "02 · MZ-A3 Pelvic Girdle",
      title: "MZ-A3 Wearable Pelvic Shell & Bilateral 6804 Hip-Axis Stabilizer",
      specSummary: "2.4 mm Hollow Shell + Iliac Couture Arches · 9,792 Tris",
      desc: "Hollow 2.4 mm comfort-beveled pelvic-hip shell (5,008 tris) interlocked with dual surface-molded iliac crest couture arches, sacral butterfly docks, and bilateral 6804 ceramic hip-axis gait calibration rings (4,784 wearable tris).",
      img1: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "SLS PA12 BREATHABLE SHELL",
      trackBLabel: "DMLS TI ILIAC ARCHES + 6804 RINGS",
      massA: "421.70 g SLS PA12",
      massB: "1,849.65 g Ti-6Al-4V",
      gattA: "Bilateral Pelvic Gait Symmetry IMU",
      gattB: "8x Captive M3 Torx T5 Screws",
      sizesA: ["1:1 Pelvic Girdle (341.58 x 237.29 x 158.82 mm)"],
      sizesB: ["Parametric .SCAD Iliac Crest Width"],
      accSafety: "Non-clinical gait kinematics and ergonomic hip-axis symmetry study.",
      accProcess: "SLS PA12 shell + DMLS Ti-6Al-4V iliac arches.",
      accFea: "Watertight 2-Manifold · 0 open edges · 9,792 tris (5,008B + 4,784W) · Field swap < 60 s.",
      accBom: "2x 6804 hybrid ceramic hip-axis bearings + 8x captive M3 Torx T5 fasteners.",
      base: "./downloads/maison_zoe_pelvic_girdle_module",
      dist: 0.56, pitch: 0.20, yaw: 0.28
    },
    {
      key: "leg_foot",
      line: "02",
      cats: ["exoskeleton"],
      code: "LINE 02 // MZ-A5-LEG-FOOT · ELIZA & TETRA",
      shortTab: "02 · MZ-A5 Limb + Cuff",
      title: "MZ-A5 Sculpted Lower Limb, 5-Toed Foot & Malleolar Ankle Cuff",
      specSummary: "9,684 Limb Tris + 2,848 Malleolar Cuff Tris · 12,532 Tris",
      desc: "1:1 Loop-subdivided sculpted calf, Achilles contour, ankle, and 5-toed plantar foot capped with a tibial Torx T5 flange, paired with a conformal malleolar ankle horology cuff and dorsal instep arch stirrup.",
      img1: "../dmanus5/dmanus5_gentleness_matrix.svg",
      img2: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      xraySvg: "./downloads/decortique_mz01_mz05_spinal_xray.svg",
      telemetryMode: "exoskeleton",
      trackALabel: "GYROID SLS PA12 LIMB CHASSIS",
      trackBLabel: "MALLEOLAR ANKLE STABILIZER CUFF",
      massA: "1,636.8 g Solid / ~410 g Gyroid PA12",
      massB: "Bilateral Malleolar Gait IMU Pods",
      gattA: "Plantar Heel-Strike Phase Timing",
      gattB: "Tibial Torx T5 Bayonet Flange",
      sizesA: ["1:1 Lower Limb + Foot (118.28 x 227.09 x 326.20 mm)"],
      sizesB: ["Standalone Malleolar Ankle Cuff (Object 2 in .3MF)"],
      accSafety: "Contoured malleolar recesses clear medial and lateral ankle prominences cleanly.",
      accProcess: "Gyroid-infill SLS PA12 + Champagne-Gold PVD malleolar cuff.",
      accFea: "Watertight 2-Manifold · 0 open edges · 12,532 tris (9,684B + 2,848W) · Cuff swap < 45 s.",
      accBom: "Tibial bayonet flange + malleolar ankle cuff + 2x gait phase IMU medallions.",
      base: "./downloads/maison_zoe_lower_limb_foot_module",
      dist: 0.62, pitch: 0.16, yaw: 0.42
    }
  ];

  const SPECIMEN_MAP = {};
  SPECIMENS.forEach(s => { SPECIMEN_MAP[s.key] = s; });

  const LINE_CAPTIONS = {
    all: "ARCHIVE LINES 00-09 // ALL 19 CARBON ASSEMBLIES OPEN RESEARCH DOWNLOAD",
    "00": "LINE (00) // UNIVERSAL UCC-01 CORE CAPSULE, 4D CUFF PLATES & BENCH FIXTURES",
    "01": "LINE (01) // SPINAL RECOVERY CORSET (MZ-01) & DORSAL TENSEGRITY EXOSKELETON (MZ-05)",
    "02": "LINE (02) // D'MANUS-5 HAND (MZ-A4) & SCULPTED VITRUVIAN ANATOMY MODULES",
    "03": "LINE (03) // COILED BAZUBAND 8-CH sEMG (MZ-03B) & KINETIC WRIST HOROLOGY (MZ-03)",
    "04": "LINE (04) // 4D LCE SELF-SIZING RINGS (MZ-04) & DHM-01 HAATH PHOOL DORSAL HUB",
    "05": "LINE (05) // 4D AUXETIC COLLAR (MZ-02) & 360 DEG SPATIAL SHOULDER YOKE (MZ-06)",
    "06": "LINE (06) // GLASS-POD-01 SMART-GLASSES NOSE-BRIDGE TMR & RIM-COIL BRIDGE",
    "07": "LINE (07) // PRL-01 STRICTLY EXTRA-ORAL BIDIRECTIONAL PERIORAL JEWELRY",
    "08": "LINE (08) // MZ-08 AURIS HEARING-ASSIST & WHISPERED TRANSLATION EARRINGS",
    "09": "LINE (09) // MZ-09 BIDIRECTIONAL 3D/4D COUTURE OCULAR PROSTHESIS & MRI-SAFE LC"
  };

  // =========================================================================
  // 2. CONTRAST INVERT (WCAG 2.2 AAA), REDUCED MOTION & HEADER MENUS
  // =========================================================================
  const reducedMotionMedia = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionPaused = Boolean(reducedMotionMedia && reducedMotionMedia.matches);

  const btnContrast = document.getElementById("btnContrastToggle");
  const btnMotion = document.getElementById("btnMotionToggle");
  const btnPauseTel = document.getElementById("btnPauseTelemetry");

  function setContrast(mode) {
    const inv = mode === "invert";
    body.setAttribute("data-contrast", inv ? "invert" : "standard");
    if (btnContrast) {
      btnContrast.setAttribute("aria-pressed", inv ? "true" : "false");
      btnContrast.textContent = inv ? "[ STANDARD #FFF ]" : "[ INVERT AAA ]";
    }
    try { localStorage.setItem(CONTRAST_KEY, inv ? "invert" : "standard"); } catch (_) {}
  }

  try {
    if (localStorage.getItem(CONTRAST_KEY) === "invert") setContrast("invert");
    const savedTheme = localStorage.getItem("zoe_folio_theme");
    if (savedTheme === "nocturnal" || savedTheme === "vellum") {
      body.setAttribute("data-theme", savedTheme);
      const mt = document.querySelector('meta[name="theme-color"]');
      if (mt) mt.setAttribute("content", savedTheme === "nocturnal" ? "#12070E" : "#FDF6E4");
    }
  } catch (_) {}

  window.addEventListener("zoe-theme-change", (ev) => {
    const theme = ev && ev.detail && ev.detail.theme === "nocturnal" ? "nocturnal" : "vellum";
    body.setAttribute("data-theme", theme);
    const mt = document.querySelector('meta[name="theme-color"]');
    if (mt) mt.setAttribute("content", theme === "nocturnal" ? "#12070E" : "#FDF6E4");
  });

  if (btnContrast) {
    btnContrast.addEventListener("click", () => {
      setContrast(body.getAttribute("data-contrast") === "invert" ? "standard" : "invert");
    });
  }

  function syncMotionButtons() {
    if (btnMotion) {
      btnMotion.setAttribute("aria-pressed", motionPaused ? "true" : "false");
      btnMotion.textContent = motionPaused ? "[ RESUME MOTION ]" : "[ PAUSE MOTION ]";
    }
    if (btnPauseTel) {
      btnPauseTel.setAttribute("aria-pressed", motionPaused ? "true" : "false");
      btnPauseTel.textContent = motionPaused ? "[ RESUME TELEMETRY ]" : "[ PAUSE TELEMETRY ]";
    }
  }
  syncMotionButtons();

  function toggleMotion() {
    motionPaused = !motionPaused;
    st.autoSpin = !motionPaused;
    const spinBtn = document.getElementById("btnCoutureSpin");
    if (spinBtn) {
      spinBtn.classList.toggle("is-active", st.autoSpin);
      spinBtn.setAttribute("aria-pressed", st.autoSpin ? "true" : "false");
    }
    syncMotionButtons();
  }
  if (btnMotion) btnMotion.addEventListener("click", toggleMotion);
  if (btnPauseTel) btnPauseTel.addEventListener("click", toggleMotion);

  // Mega-Menu & Search Strip
  const btnMega = document.getElementById("btnMegaMenu");
  const megaMenu = document.getElementById("megaMenu");
  const btnSearch = document.getElementById("btnSearchToggle");
  const searchStrip = document.getElementById("searchStrip");
  const searchInput = document.getElementById("searchInput");

  function closeMega() {
    if (!megaMenu || !btnMega) return;
    megaMenu.hidden = true;
    btnMega.setAttribute("aria-expanded", "false");
    btnMega.textContent = "= MENU";
  }

  if (btnMega && megaMenu) {
    btnMega.addEventListener("click", () => {
      const open = megaMenu.hidden;
      megaMenu.hidden = !open;
      btnMega.setAttribute("aria-expanded", open ? "true" : "false");
      btnMega.textContent = open ? "X CLOSE" : "= MENU";
    });
  }

  if (btnSearch && searchStrip) {
    btnSearch.addEventListener("click", () => {
      const open = searchStrip.hidden;
      searchStrip.hidden = !open;
      btnSearch.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && searchInput) searchInput.focus();
    });
  }

  // =========================================================================
  // 3. RENDER 4-COLUMN #F5F5F5 4:5 STUDIO GRID + ROVING 00-09 FILTERING
  // =========================================================================
  let activeLine = "all";
  let activeCat = "all";
  let searchQuery = "";

  const gridEl = document.getElementById("productGrid");
  const countEl = document.getElementById("gridCountReadout");

  function renderGrid() {
    if (!gridEl) return;
    gridEl.textContent = "";
    const q = searchQuery.trim().toLowerCase();
    const visible = SPECIMENS.filter(s => {
      if (activeLine !== "all" && s.line !== activeLine) return false;
      if (activeCat !== "all" && !s.cats.includes(activeCat)) return false;
      if (q) {
        const hay = (s.code + " " + s.title + " " + s.specSummary + " " + s.desc).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = "SHOWING " + visible.length + " OF " + SPECIMENS.length + " SPECIMENS";
    }

    visible.forEach(s => {
      const card = document.createElement("article");
      card.className = "mz-card";
      card.setAttribute("data-key", s.key);

      const well = document.createElement("div");
      well.className = "mz-card-well";

      const img = document.createElement("img");
      img.className = s.img1.endsWith(".svg") ? "mz-card-img is-blueprint" : "mz-card-img";
      img.src = s.img1;
      img.alt = s.title;
      img.loading = "lazy";
      img.width = 640;
      img.height = 800;
      let showingAlt = false;

      const setSlide = useAlt => {
        showingAlt = useAlt;
        const nextSrc = showingAlt ? s.img2 : s.img1;
        img.src = nextSrc;
        img.classList.toggle("is-blueprint", nextSrc.endsWith(".svg"));
      };

      well.addEventListener("mouseenter", () => setSlide(true));
      well.addEventListener("mouseleave", () => setSlide(false));

      const topBar = document.createElement("div");
      topBar.className = "mz-card-top-bar";
      const tag = document.createElement("span");
      tag.className = "mz-card-tag";
      tag.textContent = "LINE " + s.line;
      const openBadge = document.createElement("span");
      openBadge.className = "mz-card-open";
      openBadge.textContent = "OPEN CAD";
      topBar.appendChild(tag);
      topBar.appendChild(openBadge);

      const scrub = document.createElement("div");
      scrub.className = "mz-card-scrub";
      const prevB = document.createElement("button");
      prevB.type = "button";
      prevB.className = "mz-scrub-btn";
      prevB.setAttribute("aria-label", "Studio view for " + s.title);
      prevB.textContent = "<";
      prevB.addEventListener("click", e => { e.stopPropagation(); setSlide(!showingAlt); });

      const nextB = document.createElement("button");
      nextB.type = "button";
      nextB.className = "mz-scrub-btn";
      nextB.setAttribute("aria-label", "CAD X-Ray view for " + s.title);
      nextB.textContent = ">";
      nextB.addEventListener("click", e => { e.stopPropagation(); setSlide(!showingAlt); });

      scrub.appendChild(prevB);
      scrub.appendChild(nextB);
      well.appendChild(img);
      well.appendChild(topBar);
      well.appendChild(scrub);

      const bodyDiv = document.createElement("div");
      bodyDiv.className = "mz-card-body";

      const metaWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "mz-card-title";
      h3.textContent = s.title;
      const pSpec = document.createElement("p");
      pSpec.className = "mz-card-spec";
      pSpec.textContent = s.specSummary;
      metaWrap.appendChild(h3);
      metaWrap.appendChild(pSpec);

      const dlStrip = document.createElement("div");
      dlStrip.className = "mz-card-dl-strip";
      [".step", ".3mf", ".stl", ".scad"].forEach(ext => {
        const a = document.createElement("a");
        a.href = s.base + ext;
        a.setAttribute("download", "");
        a.textContent = ext.toUpperCase();
        dlStrip.appendChild(a);
      });

      const actRow = document.createElement("div");
      actRow.className = "mz-card-actions";
      const bDos = document.createElement("button");
      bDos.type = "button";
      bDos.className = "mz-mini-btn is-solid";
      bDos.textContent = "OPEN DOSSIER";
      bDos.addEventListener("click", () => {
        loadDossier(s.key, "A");
        const sec = document.getElementById("specimen-dossier");
        if (sec) sec.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth" });
      });

      const b3d = document.createElement("button");
      b3d.type = "button";
      b3d.className = "mz-mini-btn";
      b3d.textContent = "3D SHOWROOM";
      b3d.addEventListener("click", () => open3dDrawer(s.key));

      actRow.appendChild(bDos);
      actRow.appendChild(b3d);

      bodyDiv.appendChild(metaWrap);
      bodyDiv.appendChild(dlStrip);
      bodyDiv.appendChild(actRow);

      card.appendChild(well);
      card.appendChild(bodyDiv);
      gridEl.appendChild(card);
    });
  }

  // Roving Tabindex on 00 - 09 Numerical Index
  const numBtns = Array.from(document.querySelectorAll(".mz-num-btn"));
  const lineCap = document.getElementById("activeLineCaption");

  function activateLineBtn(btn, focusIt) {
    activeLine = btn.getAttribute("data-line") || "all";
    numBtns.forEach(b => {
      const a = b === btn;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", a ? "true" : "false");
      b.setAttribute("tabindex", a ? "0" : "-1");
    });
    if (focusIt) btn.focus();
    if (lineCap) lineCap.textContent = LINE_CAPTIONS[activeLine] || LINE_CAPTIONS.all;
    renderGrid();
  }

  numBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => activateLineBtn(btn, false));
    btn.addEventListener("keydown", e => {
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % numBtns.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + numBtns.length) % numBtns.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = numBtns.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        activateLineBtn(numBtns[nextIdx], true);
      }
    });
  });

  // Category filter chips & search input
  const catChips = Array.from(document.querySelectorAll(".mz-filter-bar .mz-chip[data-filter]"));
  catChips.forEach(ch => {
    ch.addEventListener("click", () => {
      activeCat = ch.getAttribute("data-filter") || "all";
      catChips.forEach(x => x.classList.toggle("is-active", x === ch));
      renderGrid();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value || "";
      renderGrid();
    });
  }
  const btnSearchClear = document.getElementById("btnSearchClear");
  if (btnSearchClear && searchInput) {
    btnSearchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      renderGrid();
    });
  }

  // =========================================================================
  // 4. ASYMMETRIC DOSSIER, DUAL-TRACK SWITCHER & + / - ACCORDIONS
  // =========================================================================
  let currentDossierKey = "oris_piercings";
  let currentTrack = "A";

  const btnTrackA = document.getElementById("btnTrackA");
  const btnTrackB = document.getElementById("btnTrackB");
  const sizeSelect = document.getElementById("dosSizeSelect");

  function applyTrack(track) {
    currentTrack = track === "B" ? "B" : "A";
    const s = SPECIMEN_MAP[currentDossierKey];
    if (!s) return;
    if (btnTrackA && btnTrackB) {
      btnTrackA.setAttribute("aria-checked", currentTrack === "A" ? "true" : "false");
      btnTrackB.setAttribute("aria-checked", currentTrack === "B" ? "true" : "false");
    }
    const mEl = document.getElementById("dosMassVal");
    const gEl = document.getElementById("dosGattVal");
    if (mEl) mEl.textContent = currentTrack === "A" ? s.massA : s.massB;
    if (gEl) gEl.textContent = currentTrack === "A" ? s.gattA : s.gattB;

    if (sizeSelect) {
      sizeSelect.textContent = "";
      const opts = currentTrack === "A" ? s.sizesA : s.sizesB;
      opts.forEach(label => {
        const o = document.createElement("option");
        o.value = label;
        o.textContent = label;
        sizeSelect.appendChild(o);
      });
    }
  }

  function loadDossier(key, track) {
    const s = SPECIMEN_MAP[key];
    if (!s) return;
    currentDossierKey = key;

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("dosLineCode", s.code);
    setTxt("dosTitle", s.title);
    setTxt("dosDesc", s.desc);

    if (btnTrackA) btnTrackA.textContent = s.trackALabel;
    if (btnTrackB) btnTrackB.textContent = s.trackBLabel;

    const p1 = document.getElementById("dosPlate1Img");
    if (p1) { p1.src = s.img1; p1.alt = s.title; }
    const p3 = document.getElementById("dosPlate3Img");
    if (p3) { p3.src = s.xraySvg; p3.alt = s.title + " Decortique CAD X-Ray Blueprint"; }
    const svgDl = document.getElementById("dosSvgDownload");
    if (svgDl) svgDl.href = s.xraySvg;

    const stem = s.base.split("/").pop();
    const bindDl = (id, ext) => {
      const a = document.getElementById(id);
      if (a) {
        a.href = s.base + ext;
        a.setAttribute("download", stem + ext);
      }
    };
    bindDl("dlStepPrimary", ".step");
    bindDl("dl3mf", ".3mf");
    bindDl("dlStl", ".stl");
    bindDl("dlScad", ".scad");
    bindDl("dlObj", ".obj");
    bindDl("dlGlb", ".glb");

    setTxt("accPanel1", s.accSafety);
    setTxt("accPanel2", s.accProcess);
    setTxt("accPanel3", s.accFea);
    setTxt("accPanel4", s.accBom);

    applyTrack(track || "A");
  }

  if (btnTrackA) btnTrackA.addEventListener("click", () => applyTrack("A"));
  if (btnTrackB) btnTrackB.addEventListener("click", () => applyTrack("B"));

  document.querySelectorAll("[data-open-dossier]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-open-dossier");
      closeMega();
      if (k) {
        loadDossier(k, "A");
        const sec = document.getElementById("specimen-dossier");
        if (sec) sec.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth" });
      }
    });
  });

  // Left-edge Dossier plate rail ticks
  const railTicks = Array.from(document.querySelectorAll(".mz-rail-tick[data-scroll-plate]"));
  railTicks.forEach(tk => {
    tk.addEventListener("click", () => {
      railTicks.forEach(x => x.classList.toggle("is-active", x === tk));
      const target = document.getElementById(tk.getAttribute("data-scroll-plate"));
      if (target) target.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth", block: "start" });
    });
  });

  // + / - Accordions
  document.querySelectorAll(".mz-acc-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const icon = btn.querySelector(".mz-acc-icon");
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (icon) icon.textContent = expanded ? "+" : "-";
      if (panel) panel.hidden = expanded;
    });
  });

  // =========================================================================
  // 5. SAVED CAD KIT DRAWER & LIGHTBOX
  // =========================================================================
  let savedKit = [];
  try {
    const raw = JSON.parse(localStorage.getItem(KIT_KEY) || "[]");
    if (Array.isArray(raw)) savedKit = raw.filter(k => Boolean(SPECIMEN_MAP[k]));
  } catch (_) {}

  const kitDrawer = document.getElementById("kitDrawer");
  const btnKitToggle = document.getElementById("btnKitToggle");
  const btnCloseKit = document.getElementById("btnCloseKit");
  const btnSaveToKit = document.getElementById("btnSaveToKit");
  const kitCount = document.getElementById("kitCount");
  const kitList = document.getElementById("kitList");
  const backdrop = document.getElementById("drawerBackdrop");

  function renderKit() {
    if (kitCount) kitCount.textContent = String(savedKit.length);
    if (!kitList) return;
    kitList.textContent = "";
    if (savedKit.length === 0) {
      const empty = document.createElement("p");
      empty.className = "mz-card-spec";
      empty.textContent = "Your CAD Kit is empty. Save any of the 19 specimens to collect direct .STEP, .3MF, and .STL download links (Open Research Release - Open Access).";
      kitList.appendChild(empty);
      return;
    }
    savedKit.forEach(k => {
      const s = SPECIMEN_MAP[k];
      if (!s) return;
      const item = document.createElement("div");
      item.className = "mz-kit-item";
      const ttl = document.createElement("strong");
      ttl.className = "mz-kit-title";
      ttl.textContent = "LINE " + s.line + " // " + s.title;
      const row = document.createElement("div");
      row.className = "mz-card-dl-strip";
      [".step", ".3mf", ".stl", ".scad"].forEach(ext => {
        const a = document.createElement("a");
        a.href = s.base + ext;
        a.setAttribute("download", "");
        a.textContent = ext.slice(1).toUpperCase();
        row.appendChild(a);
      });
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "mz-chip";
      rm.textContent = "REMOVE";
      rm.addEventListener("click", () => {
        savedKit = savedKit.filter(x => x !== k);
        try { localStorage.setItem(KIT_KEY, JSON.stringify(savedKit)); } catch (_) {}
        renderKit();
      });
      row.appendChild(rm);
      item.appendChild(ttl);
      item.appendChild(row);
      kitList.appendChild(item);
    });
  }
  renderKit();

  function openKitDrawer() {
    if (!kitDrawer) return;
    kitDrawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    if (btnKitToggle) btnKitToggle.setAttribute("aria-expanded", "true");
  }
  function closeKitDrawer() {
    if (!kitDrawer) return;
    kitDrawer.hidden = true;
    if (drawer3d && drawer3d.hidden && backdrop) backdrop.hidden = true;
    if (btnKitToggle) btnKitToggle.setAttribute("aria-expanded", "false");
  }
  if (btnKitToggle) btnKitToggle.addEventListener("click", () => kitDrawer.hidden ? openKitDrawer() : closeKitDrawer());
  if (btnCloseKit) btnCloseKit.addEventListener("click", closeKitDrawer);
  if (btnSaveToKit) {
    btnSaveToKit.addEventListener("click", () => {
      if (!savedKit.includes(currentDossierKey)) {
        savedKit.push(currentDossierKey);
        try { localStorage.setItem(KIT_KEY, JSON.stringify(savedKit)); } catch (_) {}
        renderKit();
      }
      openKitDrawer();
    });
  }

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbClose = document.getElementById("lbClose");
  const btnZoomPlate1 = document.getElementById("btnZoomPlate1");

  if (btnZoomPlate1 && lb && lbImg) {
    btnZoomPlate1.addEventListener("click", () => {
      const s = SPECIMEN_MAP[currentDossierKey];
      if (!s) return;
      lbImg.src = s.img1;
      lbImg.alt = s.title;
      if (lbCap) lbCap.textContent = s.code + " // " + s.title;
      lb.hidden = false;
      if (lbClose) lbClose.focus();
    });
  }
  function closeLightbox() {
    if (lb) lb.hidden = true;
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);

  // =========================================================================
  // 6. REAL-TIME TELEMETRY OSCILLOSCOPE CANVAS (PLATE 02 IN DOSSIER)
  // =========================================================================
  const telCanvas = document.getElementById("telemetryCanvas");
  const telCtx = telCanvas ? telCanvas.getContext("2d") : null;

  function drawTelemetry(tSec) {
    if (!telCtx || !telCanvas) return;
    const w = telCanvas.width;
    const h = telCanvas.height;
    const inv = body.getAttribute("data-contrast") === "invert";
    const noc = body.getAttribute("data-theme") === "nocturnal";
    const dark = inv || noc;
    telCtx.fillStyle = inv ? "#0A0A0A" : (noc ? "#160B12" : "#FFFDF6");
    telCtx.fillRect(0, 0, w, h);

    telCtx.strokeStyle = inv ? "#2A2A2A" : (noc ? "rgba(229,169,42,0.16)" : "rgba(181,124,20,0.18)");
    telCtx.lineWidth = 1;
    for (let x = 0; x < w; x += 60) { telCtx.beginPath(); telCtx.moveTo(x, 0); telCtx.lineTo(x, h); telCtx.stroke(); }
    for (let y = 0; y < h; y += 46) { telCtx.beginPath(); telCtx.moveTo(0, y); telCtx.lineTo(w, y); telCtx.stroke(); }

    const s = SPECIMEN_MAP[currentDossierKey] || SPECIMENS[0];
    const ink = inv ? "#FFFFFF" : (noc ? "#F9EFE6" : "#B31237");
    const sub = dark ? "#CBB0B9" : "#5C434B";
    telCtx.font = '11px "JetBrains Mono", monospace';
    telCtx.fillStyle = ink;

    if (s.telemetryMode === "ocular") {
      telCtx.fillText("MZ-09 250 HZ CONJUGATE GAZE + 4D PHOTO-LCE PUPIL (2.35 <-> 6.35 MM) + 18.50 MHZ AU LC (0.0 N*m 3T MRI)", 14, 22);
      telCtx.strokeStyle = ink;
      telCtx.lineWidth = 1.6;
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 3) {
        const u = x / w;
        const saccade = Math.tanh(Math.sin(tSec * 2.1 + u * 8.0) * 4.0) * 34;
        const blink = Math.exp(-Math.pow(((u * 3 + tSec * 0.6) % 1.0 - 0.5) / 0.03, 2)) * -55;
        const y = h * 0.46 + saccade + blink;
        if (x === 14) telCtx.moveTo(x, y); else telCtx.lineTo(x, y);
      }
      telCtx.stroke();

      telCtx.strokeStyle = sub;
      telCtx.setLineDash([5, 4]);
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 4) {
        const u = x / w;
        const pupil = h * 0.78 - 26 * (0.5 + 0.5 * Math.sin(tSec * 0.9 + u * 4.0));
        if (x === 14) telCtx.moveTo(x, pupil); else telCtx.lineTo(x, pupil);
      }
      telCtx.stroke();
      telCtx.setLineDash([]);
      telCtx.fillStyle = sub;
      telCtx.fillText("SOLID: 250 HZ GAZE YAW + DRY-BLINK DETECTOR  |  DASHED: 4D LCE PUPIL DIAMETER  |  CORE: " + (currentTrack === "A" ? "OCU-CORE-MRI" : "OCU-CORE-MAG"), 14, h - 12);
    } else if (s.telemetryMode === "upperlimb") {
      telCtx.fillText("REV 2.0 UPPER-LIMB // 5-RING LC (11.2-14.8 MHZ) + 8-CH 2 KHZ DRY sEMG + 1.42 N GENTLE GRASP CLAMP", 14, 22);
      telCtx.strokeStyle = ink;
      telCtx.lineWidth = 1.5;
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 3) {
        const u = x / w;
        const env = 0.35 + 0.65 * Math.max(0, Math.sin(tSec * 2.4 + u * 6.2));
        const emg = Math.sin(tSec * 38.0 + x * 0.45) * Math.cos(x * 0.19) * 42 * env;
        const y = h * 0.48 + emg;
        if (x === 14) telCtx.moveTo(x, y); else telCtx.lineTo(x, y);
      }
      telCtx.stroke();
      telCtx.fillStyle = sub;
      telCtx.fillText("ADS1298 CMRR > 110 dB  |  DHM-01 4-QUADRANT N/S/E/W COMPASS  |  UWB RANGING LATENCY < 12 MS", 14, h - 12);
    } else if (s.telemetryMode === "exoskeleton") {
      telCtx.fillText("CARBON VITRUVIAN BIOMECHANICS // TENSEGRITY ||QP||_F = 1.42e-12 & AUXETIC POISSON nu_yx = -0.535", 14, 22);
      telCtx.strokeStyle = ink;
      telCtx.lineWidth = 1.6;
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 3) {
        const u = x / w;
        const resp = Math.sin(tSec * 1.6 + u * 5.0) * 32 + Math.sin(tSec * 3.2 + u * 11.0) * 10;
        const y = h * 0.50 - resp;
        if (x === 14) telCtx.moveTo(x, y); else telCtx.lineTo(x, y);
      }
      telCtx.stroke();
      telCtx.fillStyle = sub;
      telCtx.fillText("SINGLE-TOOL TORX T5 MODULARITY  |  0 BOUNDARY EDGES  |  OPEN ISO 10303-21 .STEP + .3MF", 14, h - 12);
    } else {
      const zOff = currentTrack === "A" ? "-0.85 mm (1.00x PWM)" : "-1.45 mm (+12% PWM)";
      telCtx.fillText("400 HZ 24-STATE RICCATI EKF (RMS 0.28/0.36 MM <= 0.40 MM) + 150 HZ 4D MAE PACING | GATT 0x04: " + zOff, 14, 22);
      telCtx.strokeStyle = ink;
      telCtx.lineWidth = 1.6;
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 3) {
        const u = x / w;
        const aperture = 36 * Math.sin(tSec * 4.2 + u * 9.0) + 12 * Math.cos(tSec * 8.4 + u * 5.0);
        const y = h * 0.45 - aperture;
        if (x === 14) telCtx.moveTo(x, y); else telCtx.lineTo(x, y);
      }
      telCtx.stroke();

      telCtx.strokeStyle = sub;
      telCtx.beginPath();
      for (let x = 14; x < w - 14; x += 2) {
        const u = x / w;
        const burst = ((u * 2.0 + tSec * 0.4) % 1.0) < 0.18 ? Math.sin(x * 0.9) * 18 : 0;
        const y = h * 0.78 + burst;
        if (x === 14) telCtx.moveTo(x, y); else telCtx.lineTo(x, y);
      }
      telCtx.stroke();
      telCtx.fillStyle = sub;
      telCtx.fillText("SNR@65MM: 59.66 dB | RIM TEMP: 34.94 C (<38 C) | 4D CUFF CLAMP: 1.94 kPa (<2.5 kPa) IN 13.2 S", 14, h - 12);
    }
  }

  // =========================================================================
  // 7. 64VW SLIDE-OVER WEBGL2 DUAL-METAL 3D SHOWROOM DRAWER (ALL 19 .GLBS)
  // =========================================================================
  const drawer3d = document.getElementById("drawer3d");
  const pieceStrip = document.getElementById("drawerPieceStrip");
  const btnOpen3dDrawer = document.getElementById("btnOpen3dDrawer");
  const btnHeroOpen3d = document.getElementById("btnHeroOpen3d");
  const btnClose3d = document.getElementById("btnClose3d");
  const canvas = document.getElementById("cadCanvas");
  const statusEl = document.getElementById("cadStatus");
  const triHudEl = document.getElementById("cadTriHud");

  if (pieceStrip) {
    SPECIMENS.forEach(s => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mz-piece-tab";
      b.setAttribute("role", "tab");
      b.setAttribute("data-piece", s.key);
      b.textContent = s.shortTab;
      b.addEventListener("click", () => selectPiece(s.key));
      pieceStrip.appendChild(b);
    });
  }

  function open3dDrawer(key) {
    if (!drawer3d) return;
    drawer3d.hidden = false;
    if (backdrop) backdrop.hidden = false;
    selectPiece(key || currentDossierKey);
    if (btnClose3d) btnClose3d.focus();
  }

  function close3dDrawer() {
    if (!drawer3d) return;
    drawer3d.hidden = true;
    if (kitDrawer && kitDrawer.hidden && backdrop) backdrop.hidden = true;
  }

  if (btnOpen3dDrawer) btnOpen3dDrawer.addEventListener("click", () => open3dDrawer(currentDossierKey));
  if (btnHeroOpen3d) btnHeroOpen3d.addEventListener("click", () => open3dDrawer("oris_piercings"));
  if (btnClose3d) btnClose3d.addEventListener("click", close3dDrawer);
  if (backdrop) backdrop.addEventListener("click", () => { close3dDrawer(); closeKitDrawer(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeLightbox();
      close3dDrawer();
      closeKitDrawer();
      closeMega();
    }
  });

  const FINISHES = {
    titanium: {
      base: [0.66, 0.68, 0.72], f0: [0.78, 0.80, 0.85], rough: 0.28, metal: 0.88,
      wBase: [0.84, 0.68, 0.38], wF0: [0.96, 0.80, 0.46], wRough: 0.20, wMetal: 0.94
    },
    obsidian: {
      base: [0.12, 0.12, 0.15], f0: [0.38, 0.38, 0.44], rough: 0.24, metal: 0.82,
      wBase: [0.86, 0.70, 0.36], wF0: [0.97, 0.82, 0.45], wRough: 0.19, wMetal: 0.95
    },
    teal: {
      base: [0.64, 0.67, 0.71], f0: [0.76, 0.79, 0.84], rough: 0.27, metal: 0.86,
      wBase: [0.09, 0.48, 0.54], wF0: [0.32, 0.76, 0.82], wRough: 0.21, wMetal: 0.92
    },
    alabaster: {
      base: [0.84, 0.82, 0.78], f0: [0.06, 0.06, 0.06], rough: 0.42, metal: 0.06,
      wBase: [0.80, 0.62, 0.46], wF0: [0.92, 0.76, 0.58], wRough: 0.22, wMetal: 0.90
    }
  };

  const meshCache = {};
  const st = {
    key: "oris_piercings",
    finish: "titanium",
    spot: 0,
    explode: 0,
    goalExplode: 0,
    undock: 0,
    goalUndock: 0,
    wire: 0,
    autoSpin: !motionPaused,
    yaw: 0.16,
    pitch: 0.08,
    dist: 0.23,
    dragging: false,
    lx: 0,
    ly: 0
  };

  const gl = canvas ? canvas.getContext("webgl2", { antialias: true, alpha: false, depth: true, preserveDrawingBuffer: true }) : null;
  let prog = null;
  let U = null;

  if (gl) {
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

      float isWear = smoothstep(0.62, 0.88, vRole);
      float isHard = smoothstep(0.22, 0.42, vRole) * (1.0 - isWear);

      vec3 hBase = mix(uBase * 0.72, uWBase * 0.92, 0.45);
      vec3 hF0   = mix(uF0, uWF0, 0.55);
      vec3 mBase = mix(mix(uBase, hBase, isHard), uWBase, isWear);
      vec3 mF0   = mix(mix(uF0,   hF0,   isHard), uWF0,   isWear);
      float mRough = mix(mix(uRough, 0.20, isHard), uWRough, isWear);
      float mMetal = mix(mix(uMetal, 0.92, isHard), uWMetal, isWear);

      float grain = 0.96 + 0.04 * sin(vLocal.z * 520.0 + vLocal.x * 180.0);
      vec3 albedo = mBase * grain;

      vec3 L1 = normalize(mix(vec3(1.25, 1.75, 1.85), vec3(0.85, 2.25, 1.10), uSpot));
      vec3 L2 = normalize(vec3(-1.55, 0.55, 1.15));
      vec3 L3 = normalize(vec3(-0.45, 1.25, -1.75));
      vec3 C1 = mix(vec3(1.68, 1.64, 1.60), vec3(2.38, 2.10, 1.74), uSpot);
      vec3 C2 = mix(vec3(0.72, 0.76, 0.82), vec3(0.16, 0.20, 0.28), uSpot);
      vec3 C3 = mix(vec3(1.10, 0.92, 0.74), vec3(1.72, 1.18, 0.52), uSpot);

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
        vec3 diff = (vec3(1.0) - F) * (1.0 - mMetal) * albedo * ndl * Cs[i] * 0.70;
        col += diff + spec;
      }
      vec3 R = reflect(-V, N);
      float envTop = smoothstep(-0.25, 0.85, R.y);
      vec3 env = mix(vec3(0.18, 0.18, 0.20), vec3(0.86, 0.86, 0.86), envTop) * mix(1.0, 0.45, uSpot);
      float fres = pow(1.0 - ndv, 3.5);
      col += albedo * env * (0.32 + 0.62 * mMetal) + mF0 * fres * mix(0.36, 0.68, uSpot);

      if (uWire > 0.001) {
        float edge = clamp(length(fwidth(vNorm)) * 2.4 + length(fwidth(sin(vLocal * 260.0))) * 0.18, 0.0, 1.0);
        col = mix(col, vec3(0.05, 0.05, 0.05), edge * 0.75 * uWire);
      }

      col = pow(aces(col), vec3(1.0 / 2.2));
      fragColor = vec4(col, 1.0);
    }`;

    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      return o;
    };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);

    U = {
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
      wire: gl.getUniformLocation(prog, "uWire")
    };
  }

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
        componentType: acc.componentType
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
      iType: gl && iv.componentType === 5123 ? gl.UNSIGNED_SHORT : (gl ? gl.UNSIGNED_INT : 5125)
    };
  }

  async function selectPiece(key) {
    const p = SPECIMEN_MAP[key];
    if (!p) return;
    st.key = key;
    st.dist = p.dist;
    st.pitch = p.pitch;
    if (typeof p.yaw === "number") st.yaw = p.yaw;

    loadDossier(key, currentTrack);

    document.querySelectorAll(".mz-piece-tab").forEach(b => {
      const a = b.getAttribute("data-piece") === key;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", a ? "true" : "false");
    });

    const dStep = document.getElementById("drawerStepLink");
    const d3mf = document.getElementById("drawer3mfLink");
    if (dStep) dStep.href = p.base + ".step";
    if (d3mf) d3mf.href = p.base + ".3mf";

    if (!gl) {
      if (statusEl) statusEl.textContent = "WEBGL2 UNAVAILABLE // OPEN DIRECT CAD DOWNLOADS ACTIVE";
      return;
    }

    if (!meshCache[key]) {
      if (statusEl) statusEl.textContent = "LOADING " + p.title.toUpperCase() + "...";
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
    const tris = Math.round(meshCache[key].iCount / 3).toLocaleString();
    if (statusEl) statusEl.textContent = p.code + " // OPEN CAD";
    if (triHudEl) triHudEl.textContent = tris + " WATERTIGHT TRIS // 0 OPEN EDGES";
    window.__coutureCadReady = (window.__coutureCadReady || 0) + 1;
  }

  window.__selectCouturePiece = selectPiece;
  window.__openCouture3dDrawer = open3dDrawer;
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

  document.querySelectorAll(".finish-btn").forEach(b => b.addEventListener("click", () => {
    st.finish = b.getAttribute("data-finish") || "titanium";
    document.querySelectorAll(".finish-btn").forEach(x => x.classList.toggle("is-active", x === b));
  }));

  const bindToggle = (id, prop, onTxt, offTxt) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      st[prop] = st[prop] ? 0 : 1;
      el.classList.toggle("is-active", Boolean(st[prop]));
      el.setAttribute("aria-pressed", st[prop] ? "true" : "false");
      if (onTxt && offTxt) el.textContent = st[prop] ? onTxt : offTxt;
    });
  };
  bindToggle("btnCoutureDock", "goalUndock", "DOCK WEARABLES", "UNDOCK WEARABLES");
  bindToggle("btnCoutureExplode", "goalExplode");
  bindToggle("btnCoutureWire", "wire");
  bindToggle("btnCoutureSpot", "spot");
  bindToggle("btnCoutureSpin", "autoSpin");

  if (canvas) {
    canvas.addEventListener("pointerdown", e => { st.dragging = true; st.lx = e.clientX; st.ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointerup", () => { st.dragging = false; });
    canvas.addEventListener("pointermove", e => {
      if (!st.dragging) return;
      st.yaw += (e.clientX - st.lx) * 0.01;
      st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + (e.clientY - st.ly) * 0.008));
      st.lx = e.clientX; st.ly = e.clientY;
    });
    canvas.addEventListener("wheel", e => {
      const p = SPECIMEN_MAP[st.key] || SPECIMENS[0];
      st.dist = Math.max(p.dist * 0.45, Math.min(p.dist * 2.2, st.dist * (1 + e.deltaY * 0.001)));
    }, { passive: true });
  }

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
      -(zx * e[0] + zy * e[1] + zz * e[2]), 1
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

  let last = performance.now();
  let simClock = 0;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!motionPaused) simClock += dt;

    drawTelemetry(simClock);

    if (gl && drawer3d && !drawer3d.hidden) {
      if (!st.dragging && st.autoSpin && !motionPaused) st.yaw += dt * 0.24;
      st.explode += (st.goalExplode - st.explode) * Math.min(1, dt * 7.5);
      st.undock += (st.goalUndock - st.undock) * Math.min(1, dt * 6.5);

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(2, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(2, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }

      gl.viewport(0, 0, w, h);
      const inv = body.getAttribute("data-contrast") === "invert";
      const noc = body.getAttribute("data-theme") === "nocturnal";
      if (st.spot || inv || noc) {
        gl.clearColor(0.071, 0.027, 0.055, 1.0);
      } else {
        // Warm Archival Vellum (#FDF6E4) studio stage
        gl.clearColor(0.992, 0.965, 0.894, 1.0);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);

      const m = meshCache[st.key];
      if (m && prog) {
        const cam = [
          st.dist * Math.sin(st.yaw) * Math.cos(st.pitch),
          st.dist * Math.sin(st.pitch),
          st.dist * Math.cos(st.yaw) * Math.cos(st.pitch)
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
    }
    requestAnimationFrame(frame);
  }

  renderGrid();
  loadDossier("oris_piercings", "A");
  selectPiece("oris_piercings").catch(err => console.error(err));
  requestAnimationFrame(frame);
})();
