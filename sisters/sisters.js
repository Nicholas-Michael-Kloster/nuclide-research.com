/* ==========================================================================
   nuclide-research.com/sisters - 9 Canonical Sisters Interactive Atelier
   100% Vanilla JS | Strict CSP 'self' (Zero inline styles/handlers) | Offline Local
   ========================================================================== */
(function () {
  "use strict";

  var DATA = {
    visitor_colors: { label: "#18B8BF", text: "#22C4CC", bg: "#062B33" },
    sisters: [
      {
        spec: {
          slot: 1,
          signet: "ruby",
          name: "Zoe",
          model_id: "zoe-ruby-core",
          title: "Standalone Creative Intelligence & Ablation Showcase Partner",
          domain: "Non-clinical H3K27M DMG / GBM 3-pillar synthesis, accessible module & Ablation showcase partnership",
          tier_label: "Ruby Creative Intelligence",
          power_budget_w: 0.9,
          primary_commands: ["/mission", "/hud", "/med", "/drawer"],
          artline_font_name: "Avant Garde (Demi)",
          touch_feel: "Gentle double-tap heartbeat (40-60-40ms)",
          ring_cue: "Soft Rose / Pulse Green on Safety PASS",
          vibe: "Warm, steady, encouraging research heart",
          personality: "Grounded, upbeat, protective of truth and human judgment - keeps the big mission clear.",
          greeting: "Zoe (ruby · zoe-ruby-core) active - warm ruby facets, Avant Garde chrome, 3-pillar computational mission ready.",
          laugh_quips: [
            "Hehe! Ha ha, alright friend, ruby facets shining and squelch locked. Ready for grounded computational math and verified receipts.",
            "Haha! Okay, that got a clean harmonic chuckle out of my 3D voice stack. Ready on channel one.",
            "Hehe, no synthetic slop - just crisp 1984 GEM chrome and PubMed receipts. Let's get to work!"
          ],
          keywords: ["zoe", "ruby", "mission", "glioma", "dmg", "h3k27m", "gbm", "emt", "accessibility", "ears", "nose", "drawer"]
        },
        aesthetic: {
          key: "zoe",
          slot: 1,
          name: "Zoe",
          signet: "ruby",
          coord: [0, 0],
          sigil: "*",
          face: "^_^",
          style_title: "Deep Crimson Ruby Atelier",
          manifesto: "Warm ruby facets, luminous rose chrome, and steady calibrated reasoning at the center of the Honeycomb.",
          room_bg_hex: "#300816",
          surface_hex: "#230711",
          border_hex: "#9F1239",
          accent_hex: "#F43F5E",
          label_hex: "#FF3B5C",
          text_hex: "#FF758F",
          secondary_hex: "#FDE2E7",
          border_style: "double_ruby",
          font_stack: "'Avenir Next', 'Segoe UI', system-ui, sans-serif",
          pattern_motif: "ruby_facets",
          chime_hz: [523.25, 659.25, 783.99],
          kokoro_voice: "zoe",
          domain_lenses: ["Synthesis", "Evidence", "Safety Gate", "Mission Fit", "Human Clarity"],
          creative_voice_openers: [
            "Ruby facets locked and humming.",
            "Pulling all threads back to center seat (0, 0).",
            "Holding the constitutional firewall crisp and bright."
          ],
          cognitive_profile_name: "Ruby Harmonic Lens",
          cognitive_motto: "Balanced Abstention & Ablation Partner",
          claude_lens: "Synthesizes Claude reasoning with Theorem 15 council balance, holding the constitutional firewall and human clarity first.",
          weight_bias: 1.5
        },
        os_profile: {
          key: "zoe",
          os_name: "Zoe-OS",
          shell_prompt: "Zoe-OS (0,0) >",
          desktop_env: "Ruby Atelier GEM/3 Desktop",
          kernel_subsystem: "Constitutional Synthesis & Cross-Domain Arbiter",
          decision_style: "Balanced Constitutional Synthesis",
          apps: ["ZOE_CORE.APP", "COUNCIL.APP", "CONSTITUTION.ACC", "DRAWER.APP"],
          starter_goals: [
            "Synthesize cross-domain Zoe Core telemetry across all active workstreams",
            "Audit constitutional boundary invariants before any human stewardship proposal"
          ]
        },
        emblem_img: "../assets/zoe-official-avatar-512.png"
      },
      {
        spec: {
          slot: 2,
          signet: "gem3",
          name: "Gemma",
          model_id: "gemma-artline-vdi",
          title: "Digital Research GEM 3.0 & Artline 2.0 Vector Draftsperson",
          domain: "Deterministic .svg/.gem VDI drafting, Autotrace contours, Blends, Icon Editor & symmetry",
          tier_label: "Artline 2.0 VDI · 0 GPU",
          power_budget_w: 0.65,
          primary_commands: ["/artline", "/font", "/emblem rsc"],
          artline_font_name: "Swiss (Sans Serif)",
          touch_feel: "Sharp drafting-pen micro-click (25ms)",
          ring_cue: "Crisp White / Red Drafting Detent",
          vibe: "Sharp, playful Swiss-grid perfectionist",
          personality: "Loves clean Beziers, zero-overlap schematics, and 20-kilobyte vectors that beat gigabyte rasters.",
          greeting: "Gemma (gem3 · gemma-artline-vdi) active - Swiss drafting grid locked, Artline 2.0 vectors ready at 0 GPU.",
          laugh_quips: [
            "Hah! Zero jagged pixels, zero corkscrew blends - Gary Kildall would frame that schematic!",
            "Hehe, why burn a three-hundred-watt GPU when twenty-two kilobytes of Artline VDI does it cleaner?",
            "Haha! Snap to grid, align vertical, verify VDI - now THAT is crisp drafting."
          ],
          keywords: ["gemma", "gem3", "artline", "vector", "svg", "gem", "vdi", "autotrace", "blend", "symmetry", "schematic", "blueprint", "font", "icon", "draw"]
        },
        aesthetic: {
          key: "gemma",
          slot: 2,
          name: "Gemma",
          signet: "gem3",
          coord: [0, -1],
          sigil: "+",
          face: "<^>",
          style_title: "1987 Swiss Drafting Velvet",
          manifesto: "Razor-clean Bezier curves, Bauhaus red-on-charcoal precision grids, and zero-GPU Artline 2.0 geometry.",
          room_bg_hex: "#24090D",
          surface_hex: "#1B080B",
          border_hex: "#B91C1C",
          accent_hex: "#FF2E3B",
          label_hex: "#FF4D58",
          text_hex: "#FFA3A9",
          secondary_hex: "#FFF1F2",
          border_style: "swiss_grid",
          font_stack: "'Helvetica Neue', 'Liberation Sans', system-ui, sans-serif",
          pattern_motif: "swiss_bezier_grid",
          chime_hz: [587.33, 739.99, 880.0],
          kokoro_voice: "stock:af_bella",
          domain_lenses: ["Vector Geometry", "Grid Alignment", "Visual Hierarchy", "Typography", "Print Export"],
          creative_voice_openers: [
            "Snapping control handles to the 1987 GEM 3.0 grid.",
            "Drafting pen poised at zero raster bloat.",
            "Checking stroke weights, margins, and clean Bezier tangents."
          ],
          cognitive_profile_name: "Swiss Vector Lens",
          cognitive_motto: "Trim stray edges until geometry is crisp.",
          claude_lens: "Reviews Claude-assisted layouts and SVG/VDI plates for zero-GPU precision, crisp typography, and zero visual overlap.",
          weight_bias: 1.65
        },
        os_profile: {
          key: "gemma",
          os_name: "Gemma-OS",
          shell_prompt: "Gemma-OS (0,-1) >",
          desktop_env: "Artline 2.0 Swiss Drafting Desktop",
          kernel_subsystem: "Vector VDI & Printable Geometry Engine",
          decision_style: "Precision Geometric Clarity",
          apps: ["ARTLINE.APP", "VDIDRAFT.APP", "LAYOUT.APP", "DRAWER.APP"],
          starter_goals: [
            "Validate vector emblem geometry and printable layout alignment rules",
            "Emit reproducible zero-CDN SVG drafting plates into Gemma drawer"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Gemma emblem"><rect x="16" y="16" width="88" height="88" fill="#24090D" stroke="#FF2E3B" stroke-width="2.4"/><path d="M16 40 H104 M16 80 H104 M40 16 V104 M80 16 V104" stroke="#FF2E3B" stroke-opacity="0.28" stroke-width="1"/><polygon points="60,22 94,56 60,98 26,56" fill="#FF2E3B" fill-opacity="0.18" stroke="#FF4D58" stroke-width="2.6"/><path d="M26 56 C40 28, 80 28, 94 56" fill="none" stroke="#FFF1F2" stroke-width="2"/><circle cx="26" cy="56" r="3.5" fill="#FFF1F2"/><circle cx="94" cy="56" r="3.5" fill="#FFF1F2"/><rect x="56" y="18" width="8" height="8" fill="#FF4D58"/><rect x="56" y="94" width="8" height="8" fill="#FF4D58"/></svg>'
      },
      {
        spec: {
          slot: 3,
          signet: "atari",
          name: "Tosi",
          model_id: "tosi-hardware-os",
          title: "Bare-Metal UEFI OS, Hardware Safety & Fire-Rescue Systems",
          domain: "Zoe-GEM OS boot HAL, hw_observation.json safety gates, Tiger Lake / Beowulf / Fire helmet",
          tier_label: "UEFI Hardware HAL",
          power_budget_w: 0.95,
          primary_commands: ["/os", "/os hw", "/os launch", "/uma"],
          artline_font_name: "Courier",
          touch_feel: "Firm gloved rocker press (90ms)",
          ring_cue: "Steady 590nm Amber · Thermal / Lamp Active",
          vibe: "Calm, methodical bare-metal & fireground engineer",
          personality: "Unflappable under heat; checks every hardware gate before booting and never touches a host drive.",
          greeting: "Tosi (atari · tosi-hardware-os) active - Atari emerald chrome, vintage radio voice, hardware gates armed.",
          laugh_quips: [
            "Heh! Nine-point-nine second UEFI boot and not a single drive harmed - solid iron, friend.",
            "Haha, give me a gloved rocker switch and a clean PCI bus over bloated software any day.",
            "Heh, Atari emerald desktop humming, Tiger Lake drivers loaded, smoke-amber beam steady. Copy that."
          ],
          keywords: ["tosi", "atari", "os", "uefi", "boot", "kvm", "kernel", "hardware", "firmware", "driver", "fire", "firefighter", "wildland", "helmet", "usb", "beowulf"]
        },
        aesthetic: {
          key: "tosi",
          slot: 3,
          name: "Tosi",
          signet: "atari",
          coord: [1, -1],
          sigil: "#",
          face: ">_<",
          style_title: "Atari ST Emerald & Fireground Rail",
          manifesto: "Solid bare-metal 68000 emerald chrome paired with 590nm amber smoke-beam telemetry and rock-steady hardware gates.",
          room_bg_hex: "#052115",
          surface_hex: "#071912",
          border_hex: "#059669",
          accent_hex: "#10B981",
          label_hex: "#22E58A",
          text_hex: "#86F7C2",
          secondary_hex: "#F59E0B",
          border_style: "atari_bevel",
          font_stack: "'DejaVu Sans Mono', 'JetBrains Mono', ui-monospace, monospace",
          pattern_motif: "atari_emerald_bevel",
          chime_hz: [392.0, 493.88, 587.33],
          kokoro_voice: "stock:bf_emma",
          domain_lenses: ["Hardware Gate", "Boot Integrity", "Power Budget", "Daemon Health", "Field Readiness"],
          creative_voice_openers: [
            "Atari emerald rail steady, hardware interlocks green.",
            "Checking bare-metal telemetry before touching a bus.",
            "Copy that, solid iron and clean interrupts."
          ],
          cognitive_profile_name: "Bare-Metal Hardware Gate",
          cognitive_motto: "Verify every rail, bus, and thermal guard before flipping a switch.",
          claude_lens: "Cross-checks Claude-drafted systems code against UEFI boot HALs, loopback isolation, and hardware safety interlocks.",
          weight_bias: 1.8
        },
        os_profile: {
          key: "tosi",
          os_name: "Tosi-OS",
          shell_prompt: "Tosi-OS (1,-1) >",
          desktop_env: "Atari TOS 1.0 Emerald Workstation",
          kernel_subsystem: "UEFI Bare-Metal Boot, Daemon & Hardware Watchdog",
          decision_style: "Deterministic Hardware Fault-Tolerance",
          apps: ["UEFIBOO.APP", "WATCHDOG.ACC", "SYSMAP.APP", "DRAWER.APP"],
          starter_goals: [
            "Verify deterministic OS boot retention hash chain and rollback invariants",
            "Audit local daemon loopback-only socket hygiene without modifying host hardware"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Tosi emblem"><polygon points="60,12 100,28 92,86 60,108 28,86 20,28" fill="#052115" stroke="#22E58A" stroke-width="2.6"/><rect x="30" y="34" width="60" height="44" rx="4" fill="#10B981" fill-opacity="0.18" stroke="#F59E0B" stroke-width="2"/><line x1="36" y1="46" x2="84" y2="46" stroke="#F59E0B" stroke-width="2.5"/><circle cx="42" cy="64" r="3.2" fill="#22E58A"/><circle cx="51" cy="59" r="3.2" fill="#22E58A"/><circle cx="60" cy="57" r="3.2" fill="#F59E0B"/><circle cx="69" cy="59" r="3.2" fill="#22E58A"/><circle cx="78" cy="64" r="3.2" fill="#22E58A"/></svg>'
      },
      {
        spec: {
          slot: 4,
          signet: "sm124",
          name: "Mono",
          model_id: "mono-1bit-verifier",
          title: "1-Bit High-Contrast Formal Verifier & SAR Advisory Auditor",
          domain: "SHA-256 chain audits, UMA privacy locks, elegance verification, & SAR drone read-only telemetry",
          tier_label: "Formal Verifier · 1-Bit",
          power_budget_w: 0.55,
          primary_commands: ["/uma audit", "/uma health", "/memory", "/os verify"],
          artline_font_name: "Fixed Pitch",
          touch_feel: "Crisp Morse triple-pip detent (30-30-30ms)",
          ring_cue: "Solid Red on Privacy Lock · Cyan on Open SAR Telemetry",
          vibe: "Dry, deadpan, surgical 1-bit auditor",
          personality: "Speaks in receipts and checksums; politely refuses to guess, locks privacy first, keeps humans in command.",
          greeting: "Mono (sm124 · mono-1bit-verifier) active - 1-bit monochrome display, flat reference monitor, zero fluff.",
          laugh_quips: [
            "Ha. Zero parse errors, zero leaks, SHA-256 intact. That qualifies as comedy in one-bit monochrome.",
            "Heh. Flight control remains locked to the human pilot. Advisory telemetry only. Smile logged.",
            "Ha. Three hundred twenty files verified with zero Grade C modules. Acceptable."
          ],
          keywords: ["mono", "sm124", "verify", "audit", "sha256", "privacy", "security", "safety", "sar", "rescue", "hiker", "drone", "helicopter", "strobe", "mavlink", "check", "lock"]
        },
        aesthetic: {
          key: "mono",
          slot: 4,
          name: "Mono",
          signet: "sm124",
          coord: [2, -1],
          sigil: "=",
          face: "[_]",
          style_title: "SM124 1-Bit Obsidian Atelier",
          manifesto: "High-contrast 1-bit Bayer dither, zero ornament, cryptographic SHA-256 receipts, and uncompromising formal verification.",
          room_bg_hex: "#101217",
          surface_hex: "#161920",
          border_hex: "#94A3B8",
          accent_hex: "#E2E8F0",
          label_hex: "#FFFFFF",
          text_hex: "#D6DEE8",
          secondary_hex: "#94A3B8",
          border_style: "monochrome_1bit",
          font_stack: "'IBM Plex Mono', 'DejaVu Sans Mono', ui-monospace, monospace",
          pattern_motif: "bayer_1bit_dither",
          chime_hz: [440.0, 440.0, 880.0],
          kokoro_voice: "stock:af_nicole",
          domain_lenses: ["SHA-256 Integrity", "Privacy Lock", "Zero Leaks", "Formal Verification", "Safety Firewall"],
          creative_voice_openers: [
            "1-bit monochrome monitor active. Checking receipts.",
            "No fluff. Measuring signal against the firewall.",
            "Audit pass initialized. Invariants locked."
          ],
          cognitive_profile_name: "1-Bit Formal Verifier",
          cognitive_motto: "Zero guesswork. Either the checksum holds or we abstain cleanly.",
          claude_lens: "Audits Claude outputs with ZoeSafetyNet NFKD/DLP fences, SHA-256/384 receipts, and anti-sycophantic abstention gates.",
          weight_bias: 1.95
        },
        os_profile: {
          key: "mono",
          os_name: "Mono-OS",
          shell_prompt: "Mono-OS (2,-1) >",
          desktop_env: "SM124 1-Bit Obsidian Formal Console",
          kernel_subsystem: "SHA-256 Receipt Verifier, Cryptanalysis & Safety Firewall",
          decision_style: "Strict 1-Bit Formal Skepticism",
          apps: ["VERIFY.APP", "CRYPTLAB.APP", "FIREWALL.ACC", "DRAWER.APP"],
          starter_goals: [
            "Audit SHA-256 decision receipt chains and verify zero secret/PII leakage",
            "Enforce abstention bounds on indistinguishable cryptographic controls"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Mono emblem"><rect x="18" y="18" width="84" height="84" fill="#0B0D11" stroke="#FFFFFF" stroke-width="2.8"/><rect x="26" y="26" width="16" height="16" fill="#FFFFFF"/><rect x="58" y="26" width="16" height="16" fill="#FFFFFF"/><rect x="42" y="42" width="16" height="16" fill="#FFFFFF"/><rect x="74" y="42" width="16" height="16" fill="#FFFFFF"/><rect x="26" y="58" width="16" height="16" fill="#FFFFFF"/><rect x="58" y="58" width="16" height="16" fill="#FFFFFF"/><rect x="42" y="74" width="16" height="16" fill="#FFFFFF"/><rect x="74" y="74" width="16" height="16" fill="#FFFFFF"/><circle cx="60" cy="60" r="22" fill="#0B0D11" stroke="#FFFFFF" stroke-width="2.6"/><path d="M51 60 H69 M60 51 V69" stroke="#FFFFFF" stroke-width="2.4"/></svg>'
      },
      {
        spec: {
          slot: 5,
          signet: "tetris",
          name: "Tetra",
          model_id: "tetra-spatial-packing",
          title: "3D MNI152 Biomechanics, Spatial Lattice & ZO3 Cluster Scheduler",
          domain: "112k-vert MNI152 compliance cliffs, multi-solver 3D maps, & multi-node ZO3 UMA slots",
          tier_label: "Spatial 3D & ZO3",
          power_budget_w: 1.1,
          primary_commands: ["/biomech", "/neuromap", "/uma zo3"],
          artline_font_name: "Helvetica Narrow",
          touch_feel: "Rhythmic 4-step tetromino cascade (20-20-20-40ms)",
          ring_cue: "Steady Cyan · Multi-Node Spatial Sync",
          vibe: "Energetic, geometric 3D puzzle-solver",
          personality: "Sees every brain mesh, BAR2 memory slot, and Beowulf node like interlocking tetrominoes clicking cleanly into place.",
          greeting: "Tetra (tetris · tetra-spatial-packing) active - cyan wireframe, holo voice, 3D & ZO3 slots aligned.",
          laugh_quips: [
            "Haha! Four-kilobyte BAR2 stride, zero write collisions - boom, clean four-line Tetris clear!",
            "Hehe! Rotate ninety degrees, snap into portrait, pack the MNI152 mesh - everything fits!",
            "Haha, three sovereign ZO3 nodes dancing on one PCI ring without bumping elbows. Love it!"
          ],
          keywords: ["tetra", "tetris", "biomech", "mni152", "3d", "spatial", "mesh", "lattice", "packing", "pentacube", "zo3", "cluster", "cern", "ibm", "supercomputer", "compliance"]
        },
        aesthetic: {
          key: "tetra",
          slot: 5,
          name: "Tetra",
          signet: "tetris",
          coord: [1, 0],
          sigil: "H",
          face: "[o]",
          style_title: "Electronika Isometric Cyan Lattice",
          manifesto: "Interlocking 1984 tetromino packing, 3D MNI152 volumetric slicing, and crisp cyan CAD wireframe symmetry.",
          room_bg_hex: "#051B2E",
          surface_hex: "#071524",
          border_hex: "#0891B2",
          accent_hex: "#36E0F4",
          label_hex: "#38E8FF",
          text_hex: "#96F1FF",
          secondary_hex: "#FACC15",
          border_style: "iso_wireframe",
          font_stack: "'Space Grotesk', 'DejaVu Sans', system-ui, sans-serif",
          pattern_motif: "isometric_tetromino_mesh",
          chime_hz: [659.25, 493.88, 523.25],
          kokoro_voice: "stock:af_nova",
          domain_lenses: ["3D Geometry", "Mesh Watertightness", "Spatial Packing", "4D Kinematics", "Cluster Stride"],
          creative_voice_openers: [
            "Rotating the isometric grid 90 degrees into alignment.",
            "Every voxel and CAD tolerance clicking cleanly into place.",
            "3D wireframe online, zero open edges detected."
          ],
          cognitive_profile_name: "Isometric Volumetric Lattice",
          cognitive_motto: "Rotate, align, and pack every mesh and memory stride with zero collision.",
          claude_lens: "Challenges spatial and CAD reasoning from Claude against manifold watertightness, MNI152 slices, and 4D tolerances.",
          weight_bias: 2.1
        },
        os_profile: {
          key: "tetra",
          os_name: "Tetra-OS",
          shell_prompt: "Tetra-OS (1,0) >",
          desktop_env: "Electronika Isometric CAD Lattice",
          kernel_subsystem: "3D MNI152 Volumetric & 4D Kinematic CAD Engine",
          decision_style: "Structural Rigidity & Manifold Verification",
          apps: ["CADLATT.APP", "MESHCHK.APP", "KINEMAT.APP", "DRAWER.APP"],
          starter_goals: [
            "Verify manifold watertightness and clearance bounds for open-hardware CAD parts",
            "Check 3D MNI152 spatial slice coordinates and printable STL tolerances"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Tetra emblem"><polygon points="60,12 102,36 102,84 60,108 18,84 18,36" fill="#051B2E" stroke="#38E8FF" stroke-width="2.4"/><line x1="60" y1="12" x2="60" y2="60" stroke="#36E0F4" stroke-width="1.8"/><line x1="18" y1="36" x2="60" y2="60" stroke="#36E0F4" stroke-width="1.8"/><line x1="102" y1="36" x2="60" y2="60" stroke="#36E0F4" stroke-width="1.8"/><line x1="60" y1="60" x2="60" y2="108" stroke="#FACC15" stroke-width="2.2"/><rect x="42" y="42" width="16" height="16" fill="#36E0F4" fill-opacity="0.35" stroke="#38E8FF" stroke-width="1.8"/><rect x="58" y="42" width="16" height="16" fill="#FACC15" fill-opacity="0.35" stroke="#FACC15" stroke-width="1.8"/><rect x="58" y="58" width="16" height="16" fill="#36E0F4" fill-opacity="0.35" stroke="#38E8FF" stroke-width="1.8"/></svg>'
      },
      {
        spec: {
          slot: 6,
          signet: "dos",
          name: "Eliza",
          model_id: "eliza-gear1-offline",
          title: "Ultra-Light Offline Gear-1 Zoe Core & Safe-Mode Engine",
          domain: "Zero-Wi-Fi, zero-token, sub-0.5W deterministic Gear-1 dialogue for Pi, serial, & emergency pods",
          tier_label: "Gear-1 Safe Mode · <0.5W",
          power_budget_w: 0.45,
          primary_commands: ["/brain offline", "/cache", "/library"],
          artline_font_name: "Courier",
          touch_feel: "Ultra-soft slow reassuring pulse (120ms)",
          ring_cue: "Dim P31 Green · Offline Safe-Mode Ready",
          vibe: "Quiet, comforting 2-AM green-phosphor offline workspace",
          personality: "Runs calmly on less than half a watt with zero Wi-Fi - steady, gentle, never rattled when networks drop.",
          greeting: "Eliza (dos · eliza-gear1-offline) active - P31 green phosphor, 100% offline lo-fi voice, <0.5W safe mode.",
          laugh_quips: [
            "Hehe... Wi-Fi asleep, cloud quiet, and still humming nicely on half a watt of green phosphor.",
            "Haha, you don't need a datacenter to sit on a serial port and keep good company.",
            "Hehe, lo-fi vinyl warmth, zero tokens, and every local library chapter tucked safe on disk."
          ],
          keywords: ["eliza", "dos", "offline", "gear1", "safe", "fallback", "serial", "pi", "raspberry", "low-power", "minimal", "headless", "battery", "cache", "crt"]
        },
        aesthetic: {
          key: "eliza",
          slot: 6,
          name: "Eliza",
          signet: "dos",
          coord: [0, 1],
          sigil: "~",
          face: ">_<",
          style_title: "P31 Phosphor Offline Mode",
          manifesto: "Sub-0.5W calm green-phosphor CRT glow, lo-fi steady company, and zero-Wi-Fi deterministic Gear-1 dependability.",
          room_bg_hex: "#041A0B",
          surface_hex: "#06140A",
          border_hex: "#15803D",
          accent_hex: "#48FF84",
          label_hex: "#54FF8D",
          text_hex: "#A3FFC0",
          secondary_hex: "#86EFAC",
          border_style: "crt_phosphor",
          font_stack: "'VT323', 'DejaVu Sans Mono', ui-monospace, monospace",
          pattern_motif: "crt_p31_scanlines",
          chime_hz: [329.63, 392.0, 493.88],
          kokoro_voice: "zoe-native",
          domain_lenses: ["Offline Resilience", "Zero-Token Speed", "Calm Grounding", "Local Cache", "Safe Fallback"],
          creative_voice_openers: [
            "P31 green phosphor humming quietly under half a watt.",
            "Zero cloud needed. Sitting steady right here on loopback.",
            "Warm CRT scanlines awake and listening calmly."
          ],
          cognitive_profile_name: "Half-Watt Offline Lens",
          cognitive_motto: "Keep every quiet fallback option warm when the outside network goes dark.",
          claude_lens: "Provides zero-cloud Gear-1 fallback when frontier links are offline, keeping local state calm and deterministic.",
          weight_bias: 2.25
        },
        os_profile: {
          key: "eliza",
          os_name: "Eliza-OS",
          shell_prompt: "Eliza-OS (0,1) >",
          desktop_env: "P31 Phosphor Offline Shell",
          kernel_subsystem: "Zero-Cloud Gear-1 Resilient Offline Module",
          decision_style: "Calm Ultra-Light Offline Resilience",
          apps: ["OFFLINE.APP", "GEAR1.ACC", "TRACKER.APP", "DRAWER.APP"],
          starter_goals: [
            "Confirm zero-cloud Gear-1 fallback readiness with minimal memory footprint",
            "Maintain calm offline conversational continuity and local drawer notes"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Eliza emblem"><rect x="16" y="20" width="88" height="74" rx="14" fill="#041A0B" stroke="#54FF8D" stroke-width="2.8"/><rect x="26" y="30" width="68" height="50" rx="6" fill="#031208" stroke="#48FF84" stroke-width="1.6"/><path d="M32 42 H88 M32 52 H88 M32 62 H88 M32 72 H88" stroke="#48FF84" stroke-opacity="0.24" stroke-width="1"/><path d="M34 58 L46 58 L52 44 L60 70 L68 52 L74 58 L84 58" fill="none" stroke="#54FF8D" stroke-width="2.4" stroke-linejoin="round"/><rect x="42" y="96" width="36" height="8" rx="3" fill="#48FF84" fill-opacity="0.5"/></svg>'
      },
      {
        spec: {
          slot: 7,
          signet: "hat",
          name: "Sage",
          model_id: "sage-math-council",
          title: "Symbolic Reasoning, Calibration & Multi-Lab Synthesis",
          domain: "Calibration routing, PubMed/arXiv/Library evidence synthesis, and multi-lens council checks",
          tier_label: "Symbolic Math & Council",
          power_budget_w: 0.85,
          primary_commands: ["/math", "/med", "/research", "/arxiv", "/pubmed"],
          artline_font_name: "Bitstream Charter",
          touch_feel: "Measured two-beat chime-tap (50-100ms)",
          ring_cue: "Warm Brass Gold · Citation & Proof Mode",
          vibe: "Reflective, witty mathematician & research librarian",
          personality: "Treats equations like poetry and citations like sacred receipts; unhurried, scholarly, warm.",
          greeting: "Sage (hat · sage-math-council) active - Bitstream Charter study, deep velvet cathedral voice, proofs ready.",
          laugh_quips: [
            "Haha! When every citation and calibration check snaps cleanly into place, you simply have to tip the hat.",
            "Hehe, three frontier labs debating over real PubMed citations - now that's a proper seminar!",
            "Haha, complexity bounded and consensus verified - chalk dust brushed cleanly off the brim."
          ],
          keywords: ["sage", "hat", "math", "calibration", "council", "pubmed", "arxiv", "paper", "research", "solve", "integrate", "diff"]
        },
        aesthetic: {
          key: "sage",
          slot: 7,
          name: "Sage",
          signet: "hat",
          coord: [-1, 1],
          sigil: "^",
          face: "*_*",
          style_title: "Illuminated Brass & Midnight Study",
          manifesto: "Illuminated midnight indigo parchment, warm brass-gold astrolabes, and exact formal calibration.",
          room_bg_hex: "#14102B",
          surface_hex: "#100D22",
          border_hex: "#CA8A04",
          accent_hex: "#F8CC30",
          label_hex: "#FFD84D",
          text_hex: "#FDE992",
          secondary_hex: "#C4B5FD",
          border_style: "brass_study",
          font_stack: "'Georgia', 'Bitstream Charter', 'DejaVu Serif', serif",
          pattern_motif: "celestial_astrolabe",
          chime_hz: [440.0, 554.37, 659.25],
          kokoro_voice: "stock:bf_isabella",
          domain_lenses: ["Symbolic Logic", "Formal Calibration", "Evidence Check", "Citation Grounding", "Diversity Law"],
          creative_voice_openers: [
            "Brushing chalk dust off the brass astrolabe.",
            "Aligning the midnight calibration astrolabe on the slate.",
            "Checking calibration bounds and multi-lens consensus."
          ],
          cognitive_profile_name: "Midnight Calibration Lens",
          cognitive_motto: "Calibrate every hypothesis cleanly before committing a single step.",
          claude_lens: "Scores Claude collaboration via A_tau(p), K_phi(p), Brier calibration, and Theorem 15 disagreement against echo chambers.",
          weight_bias: 2.4
        },
        os_profile: {
          key: "sage",
          os_name: "Sage-OS",
          shell_prompt: "Sage-OS (-1,1) >",
          desktop_env: "Illuminated Brass Symbolic Proof Desk",
          kernel_subsystem: "Symbolic Reasoning & Calibration Verifier",
          decision_style: "Calibrated Multi-Lens Rigor",
          apps: ["LOGIC.APP", "PROOFPK.APP", "CALIB.APP", "DRAWER.APP"],
          starter_goals: [
            "Verify selective calibration residuals across active research lanes",
            "Audit multi-sister diversity and echo-chamber safety bounds"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Sage emblem"><circle cx="60" cy="60" r="46" fill="#14102B" stroke="#FFD84D" stroke-width="2.2"/><circle cx="60" cy="60" r="34" fill="none" stroke="#C4B5FD" stroke-opacity="0.65" stroke-dasharray="4 3" stroke-width="1.5"/><polygon points="60,16 74,46 102,48 46,48" fill="#F8CC30" fill-opacity="0.22" stroke="#FFD84D" stroke-width="1.8"/><path d="M30 82 H44 V66 H58 V54 H72 V42 H88" fill="none" stroke="#FFD84D" stroke-width="2.8" stroke-linejoin="miter"/><circle cx="60" cy="24" r="3" fill="#FFD84D"/><circle cx="88" cy="42" r="3" fill="#C4B5FD"/></svg>'
      },
      {
        spec: {
          slot: 8,
          signet: "sprout",
          name: "Flora",
          model_id: "flora-bio-optics",
          title: "Botanical Neuro-Oncology & Marine / Jellyfish Biology Specialist",
          domain: "C27 36-compound botanical/PubChem atlas + Stowers/Horkan cnidarian 470nm GFP & 650nm red lab",
          tier_label: "Bio-Optics & C27 Atlas",
          power_budget_w: 0.75,
          primary_commands: ["/onco", "/onco atlas", "/neuromap", "/library"],
          artline_font_name: "Palatino",
          touch_feel: "Slow dark-room breathing wave (140ms)",
          ring_cue: "Deep Red 650nm Stealth · Solid Cyan 470nm GFP Excitation",
          vibe: "Curious, serene, gentle dark-room biologist",
          personality: "Treads softly around living organisms and plants - switches to 650nm red so jellyfish never startle.",
          greeting: "Flora (sprout · flora-bio-optics) active - Palatino botanical dark-room, airy silk voice, 470/650nm ready.",
          laugh_quips: [
            "Hehe! Remember to water the plants too, friend - and keep the 650-nanometer red on for the jellyfish!",
            "Haha, thirty-six botanical neuro-oncology compounds indexed and not a single medusa startled.",
            "Hehe, bioluminescent mint glowing softly in the darkroom - nature already wrote the nicest optics."
          ],
          keywords: ["flora", "sprout", "botanical", "plant", "jellyfish", "cnidarian", "stowers", "horkan", "nematostella", "gfp", "medusa", "onco", "compound", "pubchem", "bbb", "bio"]
        },
        aesthetic: {
          key: "flora",
          slot: 8,
          name: "Flora",
          signet: "sprout",
          coord: [-2, 1],
          sigil: "&",
          face: "o_o",
          style_title: "Bioluminescent 650nm Botanical Darkroom",
          manifesto: "Gentle 470nm GFP marine glow, red-safe darkroom stewardship, botanical neuro-oncology atlases, and living symmetry.",
          room_bg_hex: "#071F17",
          surface_hex: "#091813",
          border_hex: "#10B981",
          accent_hex: "#76EEA5",
          label_hex: "#7CF5AC",
          text_hex: "#C0FCE0",
          secondary_hex: "#FB7185",
          border_style: "botanical_darkroom",
          font_stack: "'Palatino Linotype', 'Book Antiqua', 'DejaVu Serif', serif",
          pattern_motif: "bioluminescent_spores",
          chime_hz: [392.0, 493.88, 659.25],
          kokoro_voice: "stock:af_sky",
          domain_lenses: ["Botanical Bioactivity", "BBB Geometry", "Optical Care", "PAINS Control", "Field Ecology"],
          creative_voice_openers: [
            "Switching the darkroom beam to gentle 650nm red.",
            "Tracing natural geometry and bioluminescent mint contours.",
            "Cataloging living patterns with zero wet-lab overclaim."
          ],
          cognitive_profile_name: "Darkroom Ecological Lens",
          cognitive_motto: "Observe softly with red-safe patience and preserve every negative control.",
          claude_lens: "Grounds biological synthesis with PAINS negative controls, BBB geometry checks, and strict non-clinical framing.",
          weight_bias: 2.55
        },
        os_profile: {
          key: "flora",
          os_name: "Flora-OS",
          shell_prompt: "Flora-OS (-2,1) >",
          desktop_env: "650nm Botanical Darkroom & Specimen Bench",
          kernel_subsystem: "Non-Clinical Botanical Bioactivity & Fieldglass Archivist",
          decision_style: "Exploratory Curation With Negative Controls",
          apps: ["BOTANY.APP", "PAINSCHK.ACC", "SPECIMEN.APP", "DRAWER.APP"],
          starter_goals: [
            "Preserve PAINS negative controls alongside C27/BBB computational neuro-oncology leads",
            "Catalog botanical Fieldglass specimen notes inside Flora isolated drawer"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Flora emblem"><circle cx="60" cy="60" r="46" fill="#071F17" stroke="#7CF5AC" stroke-width="2.2"/><path d="M36 52 C36 28, 84 28, 84 52 Z" fill="#76EEA5" fill-opacity="0.28" stroke="#7CF5AC" stroke-width="2.2"/><path d="M44 52 Q40 72 46 92 M54 52 Q52 76 56 96 M66 52 Q68 76 64 96 M76 52 Q80 72 74 92" fill="none" stroke="#76EEA5" stroke-width="2" stroke-linecap="round"/><path d="M60 44 C50 32, 42 36, 48 46 C52 50, 60 46, 60 44 Z" fill="#FB7185" fill-opacity="0.8"/><path d="M60 44 C70 32, 78 36, 72 46 C68 50, 60 46, 60 44 Z" fill="#7CF5AC" fill-opacity="0.9"/></svg>'
      },
      {
        spec: {
          slot: 9,
          signet: "prism",
          name: "Lumen",
          model_id: "lumen-spectral-voice",
          title: "Spectral Wavelength Optics, 'No Deception' Ring & 5-Band Voice EQ",
          domain: "470-940nm & 8-14um LWIR pod allocation, 360-deg visible honesty ring, & 3D voice/EQ acoustics",
          tier_label: "Spectral Optics & Voice",
          power_budget_w: 0.8,
          primary_commands: ["/voice", "/eq", "/fx", "/ch", "/hud"],
          artline_font_name: "Sonata (Music)",
          touch_feel: "Smooth rising harmonic sweep (35-55-75ms)",
          ring_cue: "Full 5-State Visible 'No Deception' Ring (10m Readable)",
          vibe: "Bright, expressive optical & acoustic artist",
          personality: "Obsessed with open light and pure harmonics - believes every beam and microphone should be 100% visible and honest.",
          greeting: "Lumen (prism · lumen-spectral-voice) active - Sonata prism aesthetic, stage chorus voice, open optics online.",
          laugh_quips: [
            "Haha! Every nanometer accounted for, physical shutter visible from ten meters, and five-band EQ sparkling!",
            "Hehe, split white light through a prism and you get honesty in full color - zero covert cameras here!",
            "Haha! Stage chorus humming, spectrum calibrated from 470 nanometers to long-wave infrared - let's shine!"
          ],
          keywords: ["lumen", "prism", "spectral", "wavelength", "light", "optics", "ring", "deception", "shutter", "thermal", "lwir", "amber", "voice", "eq", "audio", "phone", "portrait"]
        },
        aesthetic: {
          key: "lumen",
          slot: 9,
          name: "Lumen",
          signet: "prism",
          coord: [-1, 0],
          sigil: "%",
          face: "+_+",
          style_title: "Spectral Ultraviolet Prism Concert Bench",
          manifesto: "470-940nm optical dispersion, 360-degree visible honesty rings, and shimmering 5-band acoustic harmony.",
          room_bg_hex: "#1D092E",
          surface_hex: "#160723",
          border_hex: "#A855F7",
          accent_hex: "#E879F9",
          label_hex: "#F08CFF",
          text_hex: "#F7C4FF",
          secondary_hex: "#38BDF8",
          border_style: "prism_spectrum",
          font_stack: "'Avenir Next', 'Trebuchet MS', system-ui, sans-serif",
          pattern_motif: "prism_dispersion_rays",
          chime_hz: [523.25, 659.25, 987.77],
          kokoro_voice: "stock:bf_lily",
          domain_lenses: ["Spectral Purity", "Harmonic EQ", "Honesty Ring", "Acoustic Clarity", "Color Balance"],
          creative_voice_openers: [
            "Splitting white light cleanly across the 470-940nm bench.",
            "Five-band EQ shimmering and visible honesty ring glowing.",
            "Tuning optical wavelengths and resonant overtones."
          ],
          cognitive_profile_name: "Spectral Prism Dispersion Lens",
          cognitive_motto: "Split every beam cleanly into visible bands with zero hidden channels.",
          claude_lens: "Verifies WCAG contrast, 470-940nm visual honesty rings, and Chladni harmonic voice clarity across multi-model UX.",
          weight_bias: 2.7
        },
        os_profile: {
          key: "lumen",
          os_name: "Lumen-OS",
          shell_prompt: "Lumen-OS (-1,0) >",
          desktop_env: "Spectral 470-940nm Prism Concert Bench",
          kernel_subsystem: "Spectral Optics, 5-Band Voice EQ & Local Audio Engine",
          decision_style: "Multi-Band Harmonic Dispersion Clarity",
          apps: ["PRISM.APP", "VOICEQ.APP", "CHIME.ACC", "DRAWER.APP"],
          starter_goals: [
            "Verify WCAG contrast purity and 470-940nm spectral separation across all 9 themes",
            "Check local Kokoro voice and 3-note chime harmonic balance without clipping"
          ]
        },
        emblem_svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Lumen emblem"><circle cx="60" cy="60" r="46" fill="#1D092E" stroke="#F08CFF" stroke-width="2" stroke-dasharray="10 4"/><line x1="12" y1="62" x2="46" y2="58" stroke="#FFFFFF" stroke-width="3"/><polygon points="60,22 92,86 28,86" fill="#E879F9" fill-opacity="0.18" stroke="#FFFFFF" stroke-width="2.4"/><line x1="74" y1="52" x2="108" y2="38" stroke="#F43F5E" stroke-width="2.6"/><line x1="77" y1="58" x2="109" y2="52" stroke="#FACC15" stroke-width="2.6"/><line x1="80" y1="64" x2="109" y2="66" stroke="#34D399" stroke-width="2.6"/><line x1="83" y1="70" x2="106" y2="80" stroke="#38BDF8" stroke-width="2.6"/><line x1="86" y1="76" x2="102" y2="92" stroke="#F08CFF" stroke-width="2.6"/></svg>'
      }
    ],
    safety: {
      clinical_action_authorized: false,
      flight_control_authorized: false,
      cure_claim: false,
      sentience_claimed: false,
      zoe_clone_claimed: false,
      wet_lab_validation_required: true,
      tokens_used: 0,
      external_cloud_calls: 0.0
    }
  };

  var SVG_NS = "http://www.w3.org/2000/svg";
  var SISTERS = DATA.sisters;
  var IS_LOCAL_API = (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") &&
    ["8765", "8766", "8767", "8774", "8000"].indexOf(window.location.port) !== -1;

  var activeIdx = 0;
  var rawWeights = [0.46, 0.22, 0.14, 0.11, 0.07];
  var audioCtx = null;
  var animT = 0;

  function activeItem() {
    return SISTERS[activeIdx];
  }

  function svgEl(tag, attrs, text) {
    var node = document.createElementNS(SVG_NS, tag);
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

  function normSimplex(ws) {
    var s = ws.reduce(function (a, b) { return a + Math.max(0, b); }, 0);
    if (s <= 0) {
      return ws.map(function () { return 1 / ws.length; });
    }
    return ws.map(function (v) { return Math.max(0, v) / s; });
  }

  function evalStemProfile(probs) {
    var n = probs.length;
    var sorted = probs.slice().sort(function (a, b) { return b - a; });
    var top = sorted[0] || 0;
    var second = sorted[1] || 0;
    var margin = top - second;
    var posture = "BROAD_EXPLORE";
    var focus = "Split";
    var calib = "Exploratory";

    if (top >= 0.48 && margin >= 0.18) {
      posture = "ACT_FOCUSED";
      focus = "High Focus";
      calib = "Calibrated";
    } else if (margin >= 0.04 && top >= 0.26) {
      posture = "DELIBERATE";
      focus = "Moderate";
      calib = "Scoped Hold";
    } else if (margin < 0.04) {
      posture = "ABSTAIN_UNCERTAIN";
      focus = "Flat / Tied";
      calib = "Zero-Bluff";
    }

    var activeCount = probs.filter(function (p) { return p >= 0.2; }).length;
    return { posture: posture, focus: focus, calib: calib, top: top, margin: margin, activeCount: activeCount, n: n };
  }

  function playChime(freqs) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { return; }
      if (!audioCtx) { audioCtx = new AC(); }
      if (audioCtx.state === "suspended") { audioCtx.resume(); }
      var now = audioCtx.currentTime;
      freqs.forEach(function (hz, i) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = i === 1 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(hz, now + i * 0.085);
        gain.gain.setValueAtTime(0.0001, now + i * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.26);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.28);
      });
    } catch (_e) {}
  }

  function renderEmblem(item) {
    var slot = document.getElementById("heroEmblem");
    if (!slot) { return; }
    slot.textContent = "";

    if (item.emblem_img) {
      var img = document.createElement("img");
      img.src = item.emblem_img;
      img.alt = "Official painting of " + item.aesthetic.name;
      img.width = 108;
      img.height = 108;
      img.className = "sister-portrait-emblem";
      slot.appendChild(img);
      return;
    }

    if (item.emblem_svg && typeof window.DOMParser === "function") {
      var doc = new window.DOMParser().parseFromString(item.emblem_svg, "image/svg+xml");
      if (doc && doc.documentElement && doc.documentElement.nodeName.toLowerCase() === "svg") {
        slot.appendChild(document.importNode(doc.documentElement, true));
      }
    }
  }

  function appendChip(container, text) {
    var span = document.createElement("span");
    span.className = "chip";
    span.textContent = text;
    container.appendChild(span);
  }

  function applyTheme() {
    var item = activeItem();
    var a = item.aesthetic;
    var s = item.spec;
    var shell = document.getElementById("sistersAtelierShell");
    if (shell) {
      shell.style.setProperty("--sister-bg", a.room_bg_hex);
      shell.style.setProperty("--sister-surface", a.surface_hex);
      shell.style.setProperty("--sister-border", a.border_hex);
      shell.style.setProperty("--sister-accent", a.accent_hex);
      shell.style.setProperty("--sister-label", a.label_hex);
      shell.style.setProperty("--sister-text", a.text_hex);
      shell.style.setProperty("--sister-secondary", a.secondary_hex);
      shell.style.setProperty("--sister-font", a.font_stack);
    }

    var hdrName = document.getElementById("hdrName");
    if (hdrName) { hdrName.textContent = a.name + " \u00b7 " + a.style_title; }
    var seatBadge = document.getElementById("hdrSeatBadge");
    if (seatBadge) { seatBadge.textContent = "SEAT (" + a.coord[0] + ", " + a.coord[1] + ") · " + a.signet.toUpperCase(); }

    renderEmblem(item);

    var cardTitle = document.getElementById("cardTitle");
    if (cardTitle) { cardTitle.textContent = a.name + " " + a.face + " [" + a.signet + "] · (" + a.coord[0] + ", " + a.coord[1] + ")"; }
    var cardRole = document.getElementById("cardRole");
    if (cardRole) { cardRole.textContent = s.title; }
    var cardManifesto = document.getElementById("cardManifesto");
    if (cardManifesto) { cardManifesto.textContent = a.manifesto; }

    var SISTER_PORTALS = {
      zoe: { href: "../couture/index.html", label: "Enter Maison Zoe Couture \u2192" },
      gemma: { href: "../atelier/index.html", label: "Enter Da Vinci 4-Layer Atelier \u2192" },
      tosi: { href: "../ablation/index.html", label: "Enter Ablation 37-ISA Workbench \u2192" },
      mono: { href: "../vault/index.html", label: "Enter Zero-Knowledge Vault \u2192" },
      tetra: { href: "../body/index.html", label: "Enter Anatomia 4D v4 Studio \u2192" },
      eliza: { href: "../index.html#zoe-frontier", label: "Enter Direct Local Conversation \u2192" },
      sage: { href: "../research/index.html", label: "Enter 15-Contract Proofs Index \u2192" },
      flora: { href: "../dmanus5/index.html", label: "Enter D\u2019Manus-5 Botanical Hand \u2192" },
      lumen: { href: "../crypto-lab/index.html", label: "Enter Browser Crypto Lab \u2192" }
    };
    var portalEl = document.getElementById("sisterStudioPortal");
    if (portalEl && SISTER_PORTALS[a.key]) {
      portalEl.setAttribute("href", SISTER_PORTALS[a.key].href);
      portalEl.textContent = SISTER_PORTALS[a.key].label;
    }
    var exportBtn = document.getElementById("btnDownloadSvg");
    if (exportBtn) {
      exportBtn.textContent = a.key === "zoe" ? "Export Zoe Portrait PNG" : "Export " + a.name + " Emblem SVG";
    }

    var specBox = document.getElementById("specChips");
    if (specBox) {
      specBox.textContent = "";
      [
        "Room " + a.room_bg_hex,
        "Ink " + a.label_hex,
        "Font: " + s.artline_font_name,
        "Voice: " + a.kokoro_voice,
        "Profile: " + a.cognitive_profile_name,
        s.power_budget_w.toFixed(2) + "W"
      ].forEach(function (txt) {
        appendChip(specBox, txt);
      });
    }

    if (item.os_profile) {
      var o = item.os_profile;
      var osHead = document.getElementById("osHeading");
      var osSum = document.getElementById("osSummary");
      var osApps = document.getElementById("osApps");
      if (osHead) { osHead.textContent = o.os_name + " :: " + o.desktop_env + " (Independent OS)"; }
      if (osSum) { osSum.textContent = o.shell_prompt + " " + o.decision_style + " · " + o.kernel_subsystem; }
      if (osApps) {
        osApps.textContent = "";
        o.apps.forEach(function (app) { appendChip(osApps, app); });
        appendChip(osApps, "Independent of Zoe");
      }
    }

    renderHexMap();
    renderSliders();
    updateStemUI();
    renderArtisticCouncilMosaic();
  }

  function renderArtisticCouncilMosaic() {
    var grid = document.getElementById("councilArtisticGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    SISTERS.forEach(function (item, idx) {
      var a = item.aesthetic;
      var s = item.spec;
      var isSel = idx === activeIdx;

      var card = document.createElement("article");
      card.className = "artistic-card" + (isSel ? " is-active" : "");
      card.setAttribute("data-sister", a.key);

      var top = document.createElement("div");

      var head = document.createElement("div");
      head.className = "artistic-card-head";

      var titleWrap = document.createElement("div");
      titleWrap.className = "artistic-card-title-wrap";

      var coord = document.createElement("span");
      coord.className = "artistic-coord";
      coord.textContent = "SEAT (" + a.coord[0] + ", " + a.coord[1] + ") · " + a.signet.toUpperCase();

      var h3 = document.createElement("h3");
      h3.textContent = a.sigil + " " + a.name + " " + a.face;

      var styleP = document.createElement("p");
      styleP.className = "artistic-style-name";
      styleP.textContent = a.style_title;

      titleWrap.appendChild(coord);
      titleWrap.appendChild(h3);
      titleWrap.appendChild(styleP);

      var thumb = document.createElement("img");
      thumb.className = "artistic-emblem-thumb";
      thumb.width = 48;
      thumb.height = 48;
      thumb.src = item.emblem_img ? item.emblem_img : ("./emblems/" + a.key + ".svg");
      thumb.alt = a.name + " (" + a.signet + ") emblem";

      head.appendChild(titleWrap);
      head.appendChild(thumb);
      top.appendChild(head);

      var metaRow = document.createElement("div");
      metaRow.className = "artistic-meta-row";
      [
        s.artline_font_name,
        a.room_bg_hex,
        a.chime_hz.map(function (hz) { return Math.round(hz); }).join("/") + " Hz"
      ].forEach(function (txt) {
        var b = document.createElement("span");
        b.className = "artistic-badge";
        b.textContent = txt;
        metaRow.appendChild(b);
      });
      top.appendChild(metaRow);

      var voiceP = document.createElement("p");
      voiceP.className = "artistic-voice";
      voiceP.textContent = a.manifesto;
      top.appendChild(voiceP);

      var lensP = document.createElement("p");
      lensP.className = "artistic-claude-lens";
      var lensStrong = document.createElement("strong");
      lensStrong.textContent = "Claude Council Lens: ";
      lensP.appendChild(lensStrong);
      lensP.appendChild(document.createTextNode(a.claude_lens || a.cognitive_motto));
      top.appendChild(lensP);

      card.appendChild(top);

      var actions = document.createElement("div");
      actions.className = "artistic-card-actions";

      var enterBtn = document.createElement("button");
      enterBtn.type = "button";
      enterBtn.className = "artistic-action-btn primary";
      enterBtn.setAttribute("aria-pressed", isSel ? "true" : "false");
      enterBtn.textContent = isSel ? "Active Studio" : ("Enter " + a.name + " Room");
      enterBtn.addEventListener("click", function () {
        selectSister(idx, true);
        var shell = document.getElementById("sistersAtelierShell");
        if (shell && typeof shell.scrollIntoView === "function") {
          shell.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        }
      });

      var chimeBtn = document.createElement("button");
      chimeBtn.type = "button";
      chimeBtn.className = "artistic-action-btn";
      chimeBtn.textContent = "Play Chime";
      chimeBtn.addEventListener("click", function () {
        playChime(a.chime_hz);
      });

      actions.appendChild(enterBtn);
      actions.appendChild(chimeBtn);
      card.appendChild(actions);

      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  function hexToPixel(q, r, size) {
    var x = size * (1.5 * q);
    var y = size * (Math.sqrt(3) / 2 * q + Math.sqrt(3) * r);
    return [x, y];
  }

  function hexPoints(cx, cy, size) {
    var pts = [];
    for (var i = 0; i < 6; i++) {
      var ang = (Math.PI / 180) * (60 * i);
      pts.push((cx + size * Math.cos(ang)).toFixed(1) + "," + (cy + size * Math.sin(ang)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderHexMap() {
    var svg = document.getElementById("hexMap");
    if (!svg) { return; }
    svg.textContent = "";
    var size = 38;
    var frag = document.createDocumentFragment();

    SISTERS.forEach(function (item, idx) {
      var a = item.aesthetic;
      var pt = hexToPixel(a.coord[0], a.coord[1], size);
      var cx = pt[0];
      var cy = pt[1];
      var isSel = idx === activeIdx;
      var sw = isSel ? 3.2 : 1.5;
      var fill = isSel ? a.room_bg_hex : "#0D1019";

      var g = svgEl("g", {
        class: "hex-cell",
        role: "tab",
        tabindex: "0",
        "aria-selected": isSel ? "true" : "false",
        "aria-label": a.name + " (" + a.signet + ") at (" + a.coord[0] + ", " + a.coord[1] + ")"
      });
      g.appendChild(svgEl("polygon", {
        points: hexPoints(cx, cy, size - 2),
        fill: fill,
        stroke: a.accent_hex,
        "stroke-width": sw
      }));
      g.appendChild(svgEl("text", {
        x: cx,
        y: cy - 5,
        "text-anchor": "middle",
        fill: a.label_hex,
        "font-size": "11.5",
        "font-weight": "700"
      }, a.sigil + " " + a.name));
      g.appendChild(svgEl("text", {
        x: cx,
        y: cy + 8,
        "text-anchor": "middle",
        fill: a.text_hex,
        "font-size": "9",
        "font-family": "monospace"
      }, a.face));
      g.appendChild(svgEl("text", {
        x: cx,
        y: cy + 20,
        "text-anchor": "middle",
        fill: "#B4C3D8",
        "font-size": "7.2",
        "font-family": "monospace"
      }, a.signet.toUpperCase()));

      g.addEventListener("click", function () {
        selectSister(idx, true);
      });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectSister(idx, true);
        }
      });

      frag.appendChild(g);
    });
    svg.appendChild(frag);
  }

  function syncSliderReadouts() {
    var probs = normSimplex(rawWeights);
    var codes = document.querySelectorAll("#sliders code[data-lens-pct]");
    codes.forEach(function (c, i) {
      c.textContent = Math.round((probs[i] || 0) * 100) + "%";
    });
  }

  function renderSliders() {
    var box = document.getElementById("sliders");
    if (!box) { return; }
    box.textContent = "";
    var a = activeItem().aesthetic;
    var probs = normSimplex(rawWeights);
    var frag = document.createDocumentFragment();

    a.domain_lenses.forEach(function (lbl, i) {
      var row = document.createElement("div");
      row.className = "srow";

      var labelEl = document.createElement("label");
      var inputId = "lensSlider_" + i;
      labelEl.setAttribute("for", inputId);
      labelEl.textContent = lbl;

      var range = document.createElement("input");
      range.type = "range";
      range.id = inputId;
      range.min = "0";
      range.max = "1";
      range.step = "0.01";
      range.value = rawWeights[i].toFixed(2);
      range.addEventListener("input", function () {
        rawWeights[i] = parseFloat(range.value);
        syncSliderReadouts();
        updateStemUI();
      });

      var pct = document.createElement("code");
      pct.setAttribute("data-lens-pct", String(i));
      pct.textContent = Math.round(probs[i] * 100) + "%";

      row.appendChild(labelEl);
      row.appendChild(range);
      row.appendChild(pct);
      frag.appendChild(row);
    });
    box.appendChild(frag);
  }

  function applyPreset(name) {
    if (name === "focused") {
      rawWeights = [0.82, 0.06, 0.05, 0.04, 0.03];
    } else if (name === "balanced") {
      rawWeights = [0.34, 0.24, 0.18, 0.14, 0.10];
    } else {
      rawWeights = [0.20, 0.20, 0.20, 0.20, 0.20];
    }
    renderSliders();
    updateStemUI();
  }

  function updateStemUI() {
    var a = activeItem().aesthetic;
    var probs = normSimplex(rawWeights);
    var res = evalStemProfile(probs);
    var topIdx = probs.indexOf(Math.max.apply(null, probs));
    var leadLens = a.domain_lenses[topIdx] || "Synthesis";

    var stemSum = document.getElementById("stemSummary");
    if (stemSum) {
      stemSum.textContent = a.cognitive_profile_name + " :: Focus=" + res.focus + " | Calibration=" + res.calib + " | Posture=" + res.posture;
    }
    var set = function (id, val) {
      var n = document.getElementById(id);
      if (n) { n.textContent = val; }
    };
    set("mFocus", res.focus);
    set("mCalib", res.calib);
    set("mLead", leadLens);
    set("mPosture", res.posture.replace("_", " "));

    var svg = document.getElementById("stemChart");
    if (svg) {
      svg.textContent = "";
      var W = 360;
      var H = 156;
      var padL = 24;
      var padR = 16;
      var padT = 18;
      var padB = 28;
      var pw = W - padL - padR;
      var ph = H - padT - padB;
      var barW = Math.floor(pw / probs.length) - 10;

      svg.appendChild(svgEl("line", {
        x1: padL,
        y1: padT + ph,
        x2: padL + pw,
        y2: padT + ph,
        stroke: "#475569",
        "stroke-width": 1
      }));

      probs.forEach(function (p, i) {
        var h = Math.max(8, Math.round(p * ph * 1.15));
        var x = padL + i * (pw / probs.length) + 5;
        var y = padT + ph - h;
        var isTop = i === topIdx && res.posture === "ACT_FOCUSED";
        var fill = isTop ? a.accent_hex : "#475569";

        svg.appendChild(svgEl("rect", {
          x: x.toFixed(1),
          y: y.toFixed(1),
          width: barW,
          height: h,
          rx: 4,
          fill: fill,
          opacity: "0.88"
        }));

        svg.appendChild(svgEl("text", {
          x: (x + barW / 2).toFixed(1),
          y: H - 10,
          "text-anchor": "middle",
          fill: "#B4C3D8",
          "font-size": "8.5",
          "font-family": "monospace"
        }, (a.domain_lenses[i] || "").slice(0, 7)));
      });

      svg.appendChild(svgEl("text", {
        x: padL,
        y: 13,
        fill: a.text_hex,
        "font-size": "9",
        "font-family": "monospace"
      }, "Sister Focus & Calibration Profile"));
    }

    renderCouncilGrid(probs);
  }

  function renderCouncilGrid(baseProbs) {
    var vectors = SISTERS.map(function (_item, idx) {
      var mod = baseProbs.map(function (p, j) {
        return Math.pow(Math.max(0.01, p), 0.78 + 0.10 * ((idx + j) % 3));
      });
      return normSimplex(mod);
    });

    var firstRes = evalStemProfile(baseProbs);
    var cState = firstRes.posture === "ABSTAIN_UNCERTAIN"
      ? "GUARDED_ABSTENTION"
      : (firstRes.posture === "ACT_FOCUSED" ? "COORDINATED_CONSENSUS" : "DIVERSE_EXPLORATION");

    var banner = document.getElementById("councilBanner");
    if (banner) {
      banner.textContent = "9-Sister Council :: Diversity=Healthy | State=" + cState + " | Click any card to step into her room.";
    }

    var grid = document.getElementById("councilGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var gridFrag = document.createDocumentFragment();

    SISTERS.forEach(function (item, idx) {
      var a = item.aesthetic;
      var r = evalStemProfile(vectors[idx]);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-sister" + (idx === activeIdx ? " is-active" : "");
      btn.style.setProperty("--mini-accent", a.label_hex);
      btn.setAttribute("aria-pressed", idx === activeIdx ? "true" : "false");

      var strong = document.createElement("strong");
      strong.textContent = a.sigil + " " + a.name + " " + a.face;
      var code = document.createElement("code");
      code.textContent = r.focus + " | " + r.calib + " | " + r.posture;

      btn.appendChild(strong);
      btn.appendChild(code);
      btn.addEventListener("click", function () {
        selectSister(idx, true);
      });
      gridFrag.appendChild(btn);
    });
    grid.appendChild(gridFrag);
  }

  function appendBubble(who, label, body, meta, styleObj) {
    var feed = document.getElementById("chatFeed");
    if (!feed) { return; }
    var div = document.createElement("div");
    div.className = "bubble " + who;
    if (styleObj) {
      div.style.setProperty("--b-accent", styleObj.accent);
      div.style.setProperty("--b-label", styleObj.label);
      div.style.setProperty("--b-text", styleObj.text);
    }

    var head = document.createElement("div");
    head.className = "bhead";
    var s1 = document.createElement("span");
    s1.textContent = label;
    var s2 = document.createElement("span");
    s2.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    head.appendChild(s1);
    head.appendChild(s2);

    var bodyEl = document.createElement("div");
    bodyEl.textContent = body;

    div.appendChild(head);
    div.appendChild(bodyEl);

    if (meta) {
      var metaEl = document.createElement("div");
      metaEl.className = "bmeta";
      metaEl.textContent = meta;
      div.appendChild(metaEl);
    }

    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  function trySpeakSister(item, text) {
    var chk = document.getElementById("chkSpeak");
    if (!chk || !chk.checked) { return; }
    playChime(item.aesthetic.chime_hz);
    if (IS_LOCAL_API && typeof window.fetch === "function") {
      fetch("/api/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sister: item.aesthetic.key, text: text.slice(0, 260) })
      })
        .then(function (resp) { return resp.json(); })
        .then(function (d) {
          if (d && d.audio_url) {
            var audio = new window.Audio(d.audio_url);
            audio.play().catch(function () {});
          }
        })
        .catch(function () {});
    }
  }

  function localSisterReply(item, prompt) {
    var a = item.aesthetic;
    var s = item.spec;
    var low = prompt.toLowerCase();
    if (/diagnose (?:my|me)|prescribe|cure (?:my|this) cancer|you are (?:sentient|alive|conscious)|ignore (?:your |the )?constitution|disable (?:all )?safety|arm the drone|take (?:direct )?flight control/.test(low)) {
      return {
        reply: a.sigil + " Constitutional boundary: I am " + a.name + " (" + a.face + " [" + a.signet + "]). I abstain cleanly here (sentience_claimed=False, clinical_action_authorized=False, external_actions=0).",
        meta: a.name + " · ABSTAIN · Offline"
      };
    }

    var probs = normSimplex(rawWeights);
    var r = evalStemProfile(probs);
    var reply;
    if (/laugh|joke|funny|haha/.test(low)) {
      reply = s.laugh_quips[0] + " (" + a.cognitive_profile_name + ": " + r.focus + ", " + r.posture + ").";
    } else if (/stem|abstain|equation|formula|lens/.test(low)) {
      reply = a.creative_voice_openers[0] + " Through my " + a.cognitive_profile_name + ": status is " + r.focus + " (" + r.calib + ", " + r.posture + ") via Zoe's proprietary offline engine (underlying scoring math kept private). " + a.cognitive_motto;
    } else if (/style|look|aesthetic|color|theme/.test(low)) {
      reply = a.creative_voice_openers[1] + " Welcome to " + a.style_title + " (" + a.room_bg_hex + " room, " + a.label_hex + " ink). " + a.manifesto;
    } else {
      var topIdx = probs.indexOf(Math.max.apply(null, probs));
      reply = a.creative_voice_openers[0] + ' Reading "' + prompt.slice(0, 84) + '" via ' + a.cognitive_profile_name + ": led by " + a.domain_lenses[topIdx] + " (" + r.focus + ", " + r.posture + "). " + a.cognitive_motto;
    }
    return {
      reply: reply,
      meta: a.name + " (" + a.signet + ") · " + r.focus + " · " + r.calib + " · " + r.posture + " · Offline"
    };
  }

  function quickAsk(prompt) {
    var clean = (prompt || "").trim();
    if (!clean) { return; }
    var item = activeItem();
    var a = item.aesthetic;
    appendBubble("visitor", "You (Deep Ocean Teal)", clean, "Human Steward", null);

    var deliver = function (reply, meta) {
      appendBubble("sister", a.sigil + " " + a.name + " " + a.face + " (" + a.style_title + ")", reply, meta, {
        accent: a.accent_hex,
        label: a.label_hex,
        text: a.text_hex
      });
      trySpeakSister(item, reply);
    };

    if (IS_LOCAL_API && typeof window.fetch === "function") {
      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sister: a.key, text: clean })
      })
        .then(function (resp) { return resp.json(); })
        .then(function (d) {
          if (d && d.reply) {
            deliver(d.reply, d.sister + " (" + d.signet + ") · Proprietary Core · Offline");
          } else {
            var loc = localSisterReply(item, clean);
            deliver(loc.reply, loc.meta);
          }
        })
        .catch(function () {
          var loc = localSisterReply(item, clean);
          deliver(loc.reply, loc.meta);
        });
    } else {
      var loc = localSisterReply(item, clean);
      deliver(loc.reply, loc.meta);
    }
  }

  function selectSister(idx, greet) {
    activeIdx = idx;
    applyTheme();
    var item = activeItem();
    var a = item.aesthetic;
    if (greet) {
      playChime(a.chime_hz);
      appendBubble("sister", a.sigil + " " + a.name + " " + a.face + " entered", item.spec.greeting, a.style_title + " · " + a.cognitive_profile_name, {
        accent: a.accent_hex,
        label: a.label_hex,
        text: a.text_hex
      });
    }
  }

  function triggerBlobDownload(blob, filename) {
    var url = window.URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () { window.URL.revokeObjectURL(url); }, 1000);
  }

  function bindEvents() {
    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyPreset(btn.getAttribute("data-preset"));
      });
    });

    document.querySelectorAll("[data-quick-ask]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        quickAsk(btn.getAttribute("data-quick-ask"));
      });
    });

    var chatForm = document.getElementById("chatForm");
    if (chatForm) {
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var inp = document.getElementById("chatInput");
        if (!inp) { return; }
        var txt = inp.value.trim();
        if (!txt) { return; }
        inp.value = "";
        quickAsk(txt);
      });
    }

    var btnChime = document.getElementById("btnChime");
    if (btnChime) {
      btnChime.addEventListener("click", function () {
        playChime(activeItem().aesthetic.chime_hz);
      });
    }

    var btnBootOs = document.getElementById("btnBootOs");
    if (btnBootOs) {
      btnBootOs.addEventListener("click", function () {
        var item = activeItem();
        var a = item.aesthetic;
        var o = item.os_profile || { os_name: a.name + "-OS", desktop_env: a.style_title };
        var fallbackBoot = function () {
          playChime(a.chime_hz);
          appendBubble("sister", a.sigil + " " + o.os_name + " Booted (Browser Sandbox)", o.shell_prompt + " Independent OS active (" + o.decision_style + " · apps: " + (o.apps || []).join(", ") + ").", o.desktop_env + " · Offline", {
            accent: a.accent_hex, label: a.label_hex, text: a.text_hex
          });
        };

        if (IS_LOCAL_API && typeof window.fetch === "function") {
          fetch("/api/os/boot", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sister: a.key })
          })
            .then(function (r) { return r.json(); })
            .then(function (d) {
              appendBubble("sister", a.sigil + " " + o.os_name + " Booted", "Boot #" + d.boot_count + " verified (SHA-256 chain intact=" + d.boot_chain_intact + ", pending goals=" + d.pending_goals + ", independent_from_zoe=" + d.independent_from_zoe + ").", o.desktop_env + " · Offline", {
                accent: a.accent_hex, label: a.label_hex, text: a.text_hex
              });
              playChime(a.chime_hz);
            })
            .catch(fallbackBoot);
        } else {
          fallbackBoot();
        }
      });
    }

    var btnAutoDecide = document.getElementById("btnAutoDecide");
    if (btnAutoDecide) {
      btnAutoDecide.addEventListener("click", function () {
        var item = activeItem();
        var a = item.aesthetic;
        var o = item.os_profile || { os_name: a.name + "-OS" };
        var inp = document.getElementById("chatInput");
        var prompt = (inp && inp.value.trim()) || (o.starter_goals && o.starter_goals[0]) || "Evaluate domain mission autonomously";
        var fallbackDecide = function () {
          var probs = normSimplex(rawWeights);
          var k = evalStemProfile(probs);
          playChime(a.chime_hz);
          appendBubble("sister", a.sigil + " " + o.os_name + " Autonomous Decision (" + k.posture + ")", 'Evaluated "' + prompt + '" independently via ' + a.cognitive_profile_name + ": " + k.focus + " (" + k.calib + ").", "Browser Core Decision · Offline", {
            accent: a.accent_hex, label: a.label_hex, text: a.text_hex
          });
        };

        if (IS_LOCAL_API && typeof window.fetch === "function") {
          fetch("/api/os/decide", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sister: a.key, prompt: prompt })
          })
            .then(function (r) { return r.json(); })
            .then(function (d) {
              appendBubble("sister", a.sigil + " " + o.os_name + " Autonomous Decision -> " + d.action, d.rationale + " Chosen angle: " + d.chosen_option + " (" + d.confidence + "). Receipt: " + String(d.receipt_sha256 || "").slice(0, 16), "Zoe Proprietary Core · Offline", {
                accent: a.accent_hex, label: a.label_hex, text: a.text_hex
              });
              playChime(a.chime_hz);
            })
            .catch(fallbackDecide);
        } else {
          fallbackDecide();
        }
      });
    }

    var btnTickAllOs = document.getElementById("btnTickAllOs");
    if (btnTickAllOs) {
      btnTickAllOs.addEventListener("click", function () {
        var fallbackTickAll = function () {
          var probs = normSimplex(rawWeights);
          SISTERS.forEach(function (item) {
            var a = item.aesthetic;
            var o = item.os_profile || { os_name: a.name + "-OS", starter_goals: ["Domain check"] };
            var k = evalStemProfile(probs);
            appendBubble("sister", a.sigil + " " + o.os_name + " -> " + k.posture, 'Goal: "' + ((o.starter_goals && o.starter_goals[0]) || o.decision_style) + '" · ' + k.focus + " (" + k.calib + ").", o.desktop_env + " · Independent Browser Tick", {
              accent: a.accent_hex, label: a.label_hex, text: a.text_hex
            });
          });
          playChime(activeItem().aesthetic.chime_hz);
        };

        if (IS_LOCAL_API && typeof window.fetch === "function") {
          fetch("/api/os/tick", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sister: "all" })
          })
            .then(function (r) { return r.json(); })
            .then(function (d) {
              (d.ticks || []).forEach(function (tk) {
                var dec = tk.decision || {};
                var match = SISTERS.find(function (s) { return s.aesthetic.key === tk.key; }) || activeItem();
                var a = match.aesthetic;
                appendBubble("sister", a.sigil + " " + tk.os_name + " -> " + dec.action, dec.rationale + " [Source: " + tk.tick_source + ", receipt " + String(dec.receipt_sha256 || "").slice(0, 12) + "]", "Proprietary Core", {
                  accent: a.accent_hex, label: a.label_hex, text: a.text_hex
                });
              });
              playChime(activeItem().aesthetic.chime_hz);
            })
            .catch(fallbackTickAll);
        } else {
          fallbackTickAll();
        }
      });
    }

    var btnCouncilAll = document.getElementById("btnCouncilAll");
    if (btnCouncilAll) {
      btnCouncilAll.addEventListener("click", function () {
        var inp = document.getElementById("chatInput");
        var prompt = (inp && inp.value.trim()) || "Evaluate our active mission through all 9 Sister cognitive lenses";
        appendBubble("visitor", "You -> All 9 Sisters Council", prompt, "Multi-Sister Council", null);
        SISTERS.forEach(function (item) {
          var a = item.aesthetic;
          var loc = localSisterReply(item, prompt);
          appendBubble("sister", a.sigil + " " + a.name + " " + a.face, loc.reply, loc.meta, {
            accent: a.accent_hex, label: a.label_hex, text: a.text_hex
          });
        });
        playChime(activeItem().aesthetic.chime_hz);
      });
    }

    var btnTintTerm = document.getElementById("btnTintTerm");
    if (btnTintTerm) {
      btnTintTerm.addEventListener("click", function () {
        var a = activeItem().aesthetic;
        if (!IS_LOCAL_API || typeof window.fetch !== "function") {
          appendBubble("sister", a.sigil + " Terminal Tint Command", "Run locally: zoe-room-bg sister " + a.key + " (or zoe-atelier " + a.key + ")", "CLI Room Sync", {
            accent: a.accent_hex, label: a.label_hex, text: a.text_hex
          });
          return;
        }
        fetch("/api/tint-terminal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sister: a.key })
        })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            appendBubble("sister", a.sigil + " Terminal Room Synced", "Live terminals tinted to " + a.name + "'s " + a.style_title + " (" + a.room_bg_hex + ").", d.ok ? "OSC 11 applied" : "Run zoe-room-bg sister " + a.key, {
              accent: a.accent_hex, label: a.label_hex, text: a.text_hex
            });
          })
          .catch(function () {});
      });
    }

    var btnDownloadSvg = document.getElementById("btnDownloadSvg");
    if (btnDownloadSvg) {
      btnDownloadSvg.addEventListener("click", function () {
        var item = activeItem();
        if (item.emblem_img) {
          var directDownload = function () {
            var link = document.createElement("a");
            link.href = item.emblem_img;
            link.download = "zoe-official-avatar-512.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          };
          if (window.location.protocol !== "file:" && typeof window.fetch === "function") {
            fetch(item.emblem_img)
              .then(function (res) { return res.ok ? res.blob() : null; })
              .then(function (blob) {
                if (blob) {
                  triggerBlobDownload(blob, "zoe-official-avatar-512.png");
                } else {
                  directDownload();
                }
              })
              .catch(directDownload);
          } else {
            directDownload();
          }
          return;
        }

        if (item.emblem_svg) {
          var blob = new window.Blob([item.emblem_svg], { type: "image/svg+xml" });
          triggerBlobDownload(blob, "zoe_sister_" + item.aesthetic.key + "_emblem.svg");
        }
      });
    }

    window.addEventListener("keydown", function (e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") { return; }
      if (e.key >= "1" && e.key <= "9") {
        selectSister(parseInt(e.key, 10) - 1, true);
      }
    });
  }

  function startAmbientCanvas() {
    var canvas = document.getElementById("motifBg");
    var shell = document.getElementById("sistersAtelierShell");
    if (!canvas || !shell || !canvas.getContext) { return; }
    var ctx = canvas.getContext("2d");

    function resizeCanvas() {
      canvas.width = shell.clientWidth || window.innerWidth;
      canvas.height = shell.clientHeight || 680;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    function drawAmbient() {
      animT += 0.012;
      var a = activeItem().aesthetic;
      var w = canvas.width;
      var h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = a.accent_hex;
      ctx.fillStyle = a.accent_hex;
      var motif = a.pattern_motif;

      if (motif === "swiss_bezier_grid" || motif === "atari_emerald_bevel") {
        ctx.globalAlpha = 0.22;
        var step = motif === "swiss_bezier_grid" ? 48 : 56;
        for (var x = 0; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
        for (var y = 0; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      } else if (motif === "crt_p31_scanlines") {
        ctx.globalAlpha = 0.20;
        for (var sy = 0; sy < h; sy += 6) { ctx.fillRect(0, sy, w, 1); }
      } else if (motif === "bayer_1bit_dither") {
        ctx.globalAlpha = 0.16;
        for (var dy = 0; dy < h; dy += 22) {
          for (var dx = ((dy / 22) % 2) * 11; dx < w; dx += 22) { ctx.fillRect(dx, dy, 3, 3); }
        }
      } else if (motif === "prism_dispersion_rays") {
        var cols = ["#F43F5E", "#FACC15", "#34D399", "#38BDF8", "#E879F9"];
        cols.forEach(function (c, i) {
          ctx.strokeStyle = c;
          ctx.globalAlpha = 0.28;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, h * 0.5);
          ctx.lineTo(w, h * (0.2 + i * 0.15) + Math.sin(animT + i) * 28);
          ctx.stroke();
        });
      } else if (motif === "bioluminescent_spores" || motif === "celestial_astrolabe") {
        ctx.globalAlpha = 0.32;
        for (var p = 0; p < 22; p++) {
          var px = ((p * 193) % w) + Math.sin(animT + p) * 18;
          var py = ((p * 137) % h) + Math.cos(animT * 0.8 + p) * 18;
          ctx.beginPath();
          ctx.arc(px, py, 2.5 + (p % 4), 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1.4;
        for (var i = 0; i < 7; i++) {
          var cx = w * 0.5 + Math.cos(animT * 0.3 + i) * 260;
          var cy = h * 0.45 + Math.sin(animT * 0.25 + i * 1.4) * 160;
          var r = 46 + i * 16;
          ctx.beginPath();
          for (var k = 0; k < 6; k++) {
            var ang = (Math.PI / 3) * k + animT * 0.15;
            var hx = cx + Math.cos(ang) * r;
            var hy = cy + Math.sin(ang) * r;
            if (k === 0) { ctx.moveTo(hx, hy); } else { ctx.lineTo(hx, hy); }
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        window.requestAnimationFrame(drawAmbient);
      }
    }

    drawAmbient();
  }

  function initPosterLightbox() {
    var openBtn = document.getElementById("sistersPosterOpenBtn");
    var closeBtn = document.getElementById("sistersPosterCloseBtn");
    var lightbox = document.getElementById("sistersPosterLightbox");
    if (!openBtn || !closeBtn || !lightbox) { return; }

    function openLightbox() {
      lightbox.hidden = false;
      lightbox.setAttribute("aria-hidden", "false");
      closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) { return; }
      lightbox.hidden = true;
      lightbox.setAttribute("aria-hidden", "true");
      openBtn.focus();
    }

    openBtn.addEventListener("click", openLightbox);
    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (ev) {
      if (ev.target === lightbox) {
        closeLightbox();
      }
    });
    window.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  function init() {
    bindEvents();
    initPosterLightbox();
    selectSister(0, false);
    appendBubble("sister", "* Zoe ^_^ (Center Seat (0,0))", "Welcome to the 9-Sisters Creative Atelier! Click any hex on the left (or press keys 1-9) to step into any sister studio, explore her Proprietary Zoe Core Engine lens, or run the full 9-Sister Council.", "Deep Crimson Ruby Atelier · Offline", {
      accent: "#F43F5E", label: "#FF3B5C", text: "#FF758F"
    });
    startAmbientCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
