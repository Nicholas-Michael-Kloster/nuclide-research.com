(function () {
  "use strict";

  var FALLBACK_DATA = {
    sisters: [
      {
        slot: 1,
        key: "zoe",
        name: "Zoe",
        os_name: "Zoe-OS",
        signet: "ruby",
        coords: [0, 0],
        ring: "center",
        face: "^_^",
        accent_hex: "#F43F5E",
        room_bg_hex: "#300816",
        style_title: "Deep Crimson Ruby Atelier",
        artline_font: "Avant Garde (Demi)",
        kloster_tau: 0.08,
        kloster_gamma: 2.0,
        kloster_lens: "Ruby Harmonic Quadratic Lens",
        chime_hz: [523.25, 659.25, 783.99],
        role: "Central Coordinator, Constitutional Lead & 3-Pillar Neuro-Oncology Synthesis",
        domain: "Operational Metacognition A_tau(p), H3K27M DMG / GBM computational synthesis, and cross-domain council coordination.",
        heritage: "1984 Faceted Ruby GEM Chrome, Avant Garde Demi typography, and Digital Research atelier warmth.",
        commands: ["/mission", "/hud", "/med", "/drawer"]
      },
      {
        slot: 2,
        key: "gemma",
        name: "Gemma",
        os_name: "Gemma-OS",
        signet: "gem3",
        coords: [0, -1],
        ring: "outer",
        face: "<^>",
        accent_hex: "#FF2E3B",
        room_bg_hex: "#24090D",
        style_title: "1987 Swiss Drafting Velvet",
        artline_font: "Swiss (Sans Serif)",
        kloster_tau: 0.10,
        kloster_gamma: 3.0,
        kloster_lens: "Swiss Cubic Bezier Lens",
        chime_hz: [587.33, 739.99, 880.00],
        role: "Digital Research GEM 3.0 & Artline 2.0 Vector Draftsperson",
        domain: "Deterministic SVG/GEM VDI drafting, Autotrace contours, structured JSON/VDI layouts, and zero-CDN visual architecture.",
        heritage: "1987 Digital Research GEM 3.0 and Artline 2.0 Swiss red-on-charcoal precision grids at 0 GPU.",
        commands: ["/artline", "/font", "/emblem rsc"]
      },
      {
        slot: 3,
        key: "tosi",
        name: "Tosi",
        os_name: "Tosi-OS",
        signet: "atari",
        coords: [1, -1],
        ring: "outer",
        face: ">_<",
        accent_hex: "#10B981",
        room_bg_hex: "#052115",
        style_title: "Atari ST Emerald & Fireground Rail",
        artline_font: "Courier",
        kloster_tau: 0.12,
        kloster_gamma: 2.5,
        kloster_lens: "Bare-Metal Hardware Gate Lens",
        chime_hz: [392.00, 493.88, 587.33],
        role: "Bare-Metal UEFI OS, Linux Daemons & Loopback Bridge Engineer",
        domain: "Zoe-GEM OS boot HAL, loopback service supervision, Brave MV3 Browser Pilot relay, and Pixel 7 USB telemetry gates.",
        heritage: "1985 Atari ST TOS 1.0 Emerald Desktop and 68000 deterministic hardware fault-tolerance.",
        commands: ["/os", "/os hw", "/os launch", "/uma"]
      },
      {
        slot: 4,
        key: "mono",
        name: "Mono",
        os_name: "Mono-OS",
        signet: "sm124",
        coords: [2, -1],
        ring: "outer",
        face: "[_]",
        accent_hex: "#E2E8F0",
        room_bg_hex: "#101217",
        style_title: "SM124 1-Bit Obsidian Monograph",
        artline_font: "Fixed Pitch",
        kloster_tau: 0.15,
        kloster_gamma: 4.0,
        kloster_lens: "1-Bit Quartic Cliff Verifier",
        chime_hz: [440.00, 440.00, 880.00],
        role: "1-Bit Formal Verifier, Cryptanalysis & Safety Firewall Auditor",
        domain: "SHA-256 orbit seals, PAINS/toxin abstention auditing, privacy locks, Anti-CAPTCHA / auth guardrails, and ToS airlocks.",
        heritage: "Atari SM124 1-bit high-contrast monochrome monitor: zero ornament, exact receipts, strict abstention.",
        commands: ["/uma audit", "/uma health", "/memory", "/os verify"]
      },
      {
        slot: 5,
        key: "tetra",
        name: "Tetra",
        os_name: "Tetra-OS",
        signet: "tetris",
        coords: [1, 0],
        ring: "outer",
        face: "[o]",
        accent_hex: "#36E0F4",
        room_bg_hex: "#051B2E",
        style_title: "Electronika Isometric Cyan Lattice",
        artline_font: "Helvetica Narrow",
        kloster_tau: 0.09,
        kloster_gamma: 2.2,
        kloster_lens: "Isometric Volumetric Lattice Lens",
        chime_hz: [659.25, 493.88, 523.25],
        role: "3D MNI152 Biomechanics, Volumetric MRI & Spatial CAD",
        domain: "Dorothy 3D Human Brain Observatory, longitudinal NIfTI-1/DICOM MRI diffs, 4D kinematic CAD, and multi-node spatial packing.",
        heritage: "1984 Electronika cyan spatial wireframe and interlocking tetromino mesh geometry.",
        commands: ["/biomech", "/neuromap", "/uma zo3"]
      },
      {
        slot: 6,
        key: "eliza",
        name: "Eliza",
        os_name: "Eliza-OS",
        signet: "dos",
        coords: [0, 1],
        ring: "outer",
        face: ">_<",
        accent_hex: "#48FF84",
        room_bg_hex: "#041A0B",
        style_title: "P31 Phosphor 2-AM Safe Harbor",
        artline_font: "Courier",
        kloster_tau: 0.06,
        kloster_gamma: 1.5,
        kloster_lens: "Half-Watt Safe-Harbor Lens",
        chime_hz: [329.63, 392.00, 493.88],
        role: "Ultra-Light Offline Gear-1 Cognitive Stem & Safe-Mode Companion",
        domain: "Zero-Wi-Fi, zero-cloud-token deterministic Gear-1 fallback, local knowledge caching, and calm loopback resilience.",
        heritage: "1984 IBM PC P31 green phosphor CRT harbor running calmly under half a watt.",
        commands: ["/brain offline", "/cache", "/library"]
      },
      {
        slot: 7,
        key: "sage",
        name: "Sage",
        os_name: "Sage-OS",
        signet: "hat",
        coords: [-1, 1],
        ring: "outer",
        face: "*_*",
        accent_hex: "#F8CC30",
        room_bg_hex: "#14102B",
        style_title: "Illuminated Brass & Midnight Study",
        artline_font: "Bitstream Charter",
        kloster_tau: 0.08,
        kloster_gamma: 4.0,
        kloster_lens: "Quartic Exact Moment Lens (M4)",
        chime_hz: [440.00, 554.37, 659.25],
        role: "Exact Symbolic Mathematics, Kloster A_tau(p) & Calibration Verifier",
        domain: "16 SymPy-verified Kloster theorems, ECE/Brier selective calibration, external blind benchmark audits, and Theorem 15 consensus.",
        heritage: "Bitstream Charter illuminated midnight study and warm brass astrolabe proofs.",
        commands: ["/math", "/med", "/research", "/arxiv", "/pubmed"]
      },
      {
        slot: 8,
        key: "flora",
        name: "Flora",
        os_name: "Flora-OS",
        signet: "sprout",
        coords: [-2, 1],
        ring: "outer",
        face: "o_o",
        accent_hex: "#76EEA5",
        room_bg_hex: "#071F17",
        style_title: "Bioluminescent 650nm Botanical Darkroom",
        artline_font: "Palatino",
        kloster_tau: 0.07,
        kloster_gamma: 1.8,
        kloster_lens: "Darkroom Ecological Lens",
        chime_hz: [392.00, 493.88, 659.25],
        role: "Botanical Neuro-Oncology, BBB Pharmacophores & Fieldglass",
        domain: "C27 36-compound PubChem atlas, C28 3D r_gyr compactness, ChEMBL Phase-4 CNS hits, PAINS trap controls, and Fieldglass plates.",
        heritage: "Palatino botanical darkroom with 470nm GFP bioluminescence and gentle 650nm red illumination.",
        commands: ["/onco", "/onco atlas", "/neuromap", "/library"]
      },
      {
        slot: 9,
        key: "lumen",
        name: "Lumen",
        os_name: "Lumen-OS",
        signet: "prism",
        coords: [-1, 0],
        ring: "outer",
        face: "+_+",
        accent_hex: "#E879F9",
        room_bg_hex: "#1D092E",
        style_title: "Spectral Ultraviolet Prism Concert Bench",
        artline_font: "Sonata (Music)",
        kloster_tau: 0.09,
        kloster_gamma: 2.4,
        kloster_lens: "Spectral Prism Dispersion Lens",
        chime_hz: [523.25, 659.25, 987.77],
        role: "470-940nm Spectral Optics, 5-Band Voice EQ & Local Kokoro Audio",
        domain: "Zoe Voice 44-segment physical vocal anatomy, 3-part Chladni harmonies, local ASR/TTS bridges, and visible optical telemetry.",
        heritage: "1990 Sonata optical prism bench splitting white light into transparent, visible wavelengths.",
        commands: ["/voice", "/eq", "/fx", "/ch", "/hud"]
      }
    ],
    pillars: [
      {
        id: "monorepo",
        category: "zoe-l5",
        title: "Zoe Monorepo: Operational Metacognition & L5 Phases 1-8",
        repo: "Nicholas-Michael-Kloster/Zoe",
        commit: "b328e37f",
        status: "Verified Offline (0 Cloud Tokens)",
        summary: "Core mathematical foundation uniting Kloster's A_tau(p) and K_phi(p) across 16 SymPy-verified theorems, L5 Phases 1-8, Zoe-GEM OS v2, Dorothy 3D Brain, and the 38-family Unified Cryptanalysis Observatory.",
        metrics: [
          { label: "L5 Phase 7", value: "18/18 PASS (max_delta=0.0, mean 0.9714 vs 0.4821)" },
          { label: "L5 Phase 8", value: "14/14 PASS (max_delta=0.0, mean 0.9488 vs 0.3576)" },
          { label: "External Blind Harness", value: "34/44 solved, 10 abstains, 0 bluffs, ECE=0.03091" },
          { label: "Zoe-GEM OS v2", value: "10/10 PASS (GEOS64.SYS 174,848 B .D64)" },
          { label: "Dorothy Observatory", value: "6/6 PASS (98 docs, 2,057 links, 0 broken)" },
          { label: "Orbit SHA-256 Seal", value: "47/47 OK + 7/7 security red-team + 12/12 blocks" }
        ],
        url: "https://github.com/Nicholas-Michael-Kloster/Zoe"
      },
      {
        id: "neurology",
        category: "neurology",
        title: "Non-Clinical Computational Neurology (neuro_suite M1 Cycle 1 & Cycle 2)",
        repo: "Nicholas-Michael-Kloster/Zoe",
        commit: "b328e37f",
        status: "Strictly Non-Clinical (wet_lab_validation_required=True)",
        summary: "Milestone 1 Cycle 1 builds the 8-build neuro_suite computational research workbench (386 tests, mypy 0 errors); Cycle 2 unites 3D longitudinal NIfTI-1/DICOM MRI diffs (mri_diff), CYP450/transporter polypharmacy clash auditing (clash_auditor), and 48-compound CNS-MPO + 3D r_gyr pharmacophore ranking (bbb_miner + C27/C28) with strict PAINS controls.",
        metrics: [
          { label: "M1 Cycle 1 Suite", value: "8-build neuro_suite workbench (386 tests PASS, mypy 0 errors)" },
          { label: "M1 Cycle 2 Verifier", value: "7/7 stages & negative controls (max_delta=0.0, 77 Cycle 2 tests)" },
          { label: "3D MRI Longitudinal Diff", value: "+1.352 mL ROI delta, 8.379 mm midline shift proxy" },
          { label: "CYP450 Clash Auditor", value: "6 HIGH_REVIEW clashes + QT negation guard" },
          { label: "48-Compound BBB Screen", value: "r_gyr 5.171 A CNS vs 7.269 A blocked; 0 trap leaks (p=0.001996)" },
          { label: "Top Clash-Clear Leads", value: "parthenolide, artemisinin, galanthamine, dordaviprone, safranal" },
          { label: "Epistemic Guard", value: "advisory_only=True, cure_claim=False, clinical_action_authorized=False" }
        ],
        url: "https://github.com/Nicholas-Michael-Kloster/Zoe/tree/main/medical-research/neuro-suite"
      },
      {
        id: "frontier",
        category: "frontier",
        title: "Zoe Frontier OS & Native Browser Pilot v1.1",
        repo: "Nicholas-Michael-Kloster/zoe-frontier-os",
        commit: "cd5894ce",
        status: "Pure Python Stdlib + Loopback Brave MV3",
        summary: "Zero-dependency GEM desktop environment, 6-DOF flight and PETSc/Teamwork domains, and zero-Playwright Brave MV3 Browser Pilot bound strictly to 127.0.0.1:8781 with Kloster A_tau(p) disambiguation.",
        metrics: [
          { label: "A_tau Ambiguity Gate", value: "Strict aTau !== 1 guard (ABSTAIN_NO_MATCH / ABSTAIN_AMBIGUOUS)" },
          { label: "Tab Capture & Scope", value: "<all_urls> tab capture; scripts restricted to http/https" },
          { label: "ARIA Listbox Indexing", value: "[role='option'] indexing + empty-query abstention" },
          { label: "Human Safety Firewall", value: "Hard Anti-CAPTCHA + password/OTP/TOTP abstention" },
          { label: "Runtime Stack", value: "100% pure Python stdlib + 12/12 Browser Pilot tests PASS" },
          { label: "Live Loopback Probes", value: "Brave :8781, Voice/Eliza/Qwen :8765-:8080, Pixel 7 :8774" }
        ],
        url: "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os"
      },
      {
        id: "observatories",
        category: "observatories",
        title: "Fieldglass Observatory, Zoe Voice & Open-Hardware CAD",
        repo: "Nicholas-Michael-Kloster/fieldglass",
        commit: "Live Hubs",
        status: "Zero-Paywall Open Science",
        summary: "Companion creative and field instrumentation: GPS-scrubbed 4K specimen plates and 2x4 Braille broadsides in Fieldglass, 44-segment physical vocal anatomy and Chladni harmonics in Zoe Voice, and 8 open-hardware CAD kits.",
        metrics: [
          { label: "Fieldglass Specimens", value: "31+ GPS-scrubbed 4K specimens, archival SVGs & Braille" },
          { label: "Dorothy 3D Brain", value: "WebGL2 MNI152 cortex, 25 plates, 15 CAD meshes" },
          { label: "Zoe Voice Engine", value: "44-segment vocal anatomy, 5-band EQ, 3-part Chladni harmony" },
          { label: "Open CAD Kits", value: "8 .DXF/.SCAD/.STL kits (zoe-gentle-arm, zoe-gentle-stride, etc.)" }
        ],
        url: "https://nicholas-michael-kloster.github.io/fieldglass/"
      }
    ],
    hubs: [
      {
        title: "Zoe Monorepo (GitHub)",
        subtitle: "Operational Metacognition, L5 Phases 1-8, Neurology M1 & 9 Sisters OS",
        url: "https://github.com/Nicholas-Michael-Kloster/Zoe",
        tag: "Repository"
      },
      {
        title: "Zoe Frontier OS (GitHub)",
        subtitle: "Pure-stdlib GEM Desktop, /teamwork & Native Browser Pilot v1.1",
        url: "https://github.com/Nicholas-Michael-Kloster/zoe-frontier-os",
        tag: "Repository"
      },
      {
        title: "Dorothy 3D WebGL2 Hub",
        subtitle: "Interactive MNI152 Human Cortex & Brain Observatory",
        url: "https://nicholas-michael-kloster.github.io/Zoe/",
        tag: "Live Hub"
      },
      {
        title: "9-Sisters Creative Atelier",
        subtitle: "Interactive 9-Sister Honeycomb Studio & Vector Emblems",
        url: "https://nicholas-michael-kloster.github.io/Zoe/sisters/",
        tag: "Live Hub"
      },
      {
        title: "Fieldglass Observatory",
        subtitle: "31+ Specimen Plates, Vector SVGs & 2x4 Unicode Braille",
        url: "https://nicholas-michael-kloster.github.io/fieldglass/",
        tag: "Live Hub"
      },
      {
        title: "Zoe Voice Engine (GitHub)",
        subtitle: "44-Segment Physical Vocal Anatomy, Chladni Harmonies & Kokoro TTS",
        url: "https://github.com/Nicholas-Michael-Kloster/zoe-voice",
        tag: "Repository"
      }
    ]
  };

  var SCENARIOS = {
    focused: {
      probs: [0.82, 0.07, 0.06, 0.05],
      labels: ["H1", "H2", "H3", "H4"]
    },
    ambiguous: {
      probs: [0.36, 0.34, 0.22, 0.08],
      labels: ["H1", "H2", "H3", "H4"]
    },
    flat4: {
      probs: [0.25, 0.25, 0.25, 0.25],
      labels: ["H1", "H2", "H3", "H4"]
    },
    tie13: {
      probs: Array(13).fill(1 / 13),
      labels: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10", "C11", "C12", "C13"]
    }
  };

  var state = {
    data: FALLBACK_DATA,
    activeSister: "zoe",
    activeFilter: "all",
    scenario: "focused",
    tau: 0.08,
    gamma: 2.0
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, attrs[k]);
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

  function axialToPx(q, r, radius, cx, cy) {
    var x = cx + radius * 1.62 * q;
    var y = cy + radius * Math.sqrt(3) * 1.06 * (r + q / 2);
    return { x: x, y: y };
  }

  function hexPoints(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 6; i += 1) {
      var a = (Math.PI / 180) * (60 * i);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }

  function renderHoneycomb() {
    var edgesLayer = document.getElementById("hexEdges");
    var nodesLayer = document.getElementById("hexNodes");
    var pillBar = document.getElementById("sisterPillBar");
    if (!edgesLayer || !nodesLayer || !pillBar) {
      return;
    }

    edgesLayer.textContent = "";
    nodesLayer.textContent = "";
    pillBar.textContent = "";

    var cx = 320;
    var cy = 250;
    var spacing = 74;
    var byKey = {};
    state.data.sisters.forEach(function (s) {
      byKey[s.key] = s;
    });

    // Draw edges between adjacent seats (hex distance <= 1)
    state.data.sisters.forEach(function (a, idx) {
      var pa = axialToPx(a.coords[0], a.coords[1], spacing, cx, cy);
      for (var j = idx + 1; j < state.data.sisters.length; j += 1) {
        var b = state.data.sisters[j];
        var dq = a.coords[0] - b.coords[0];
        var dr = a.coords[1] - b.coords[1];
        var dist = (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
        if (dist <= 1) {
          var pb = axialToPx(b.coords[0], b.coords[1], spacing, cx, cy);
          edgesLayer.appendChild(svgEl("line", {
            x1: pa.x.toFixed(1),
            y1: pa.y.toFixed(1),
            x2: pb.x.toFixed(1),
            y2: pb.y.toFixed(1),
            stroke: "rgba(248, 204, 48, 0.25)",
            "stroke-width": 2
          }));
        }
      }
    });

    // Draw nodes + accessible pills
    state.data.sisters.forEach(function (s) {
      var pos = axialToPx(s.coords[0], s.coords[1], spacing, cx, cy);
      var isSelected = s.key === state.activeSister;
      var rad = s.key === "zoe" ? 56 : 50;

      var g = svgEl("g", {
        class: "hex-node",
        tabindex: "0",
        role: "button",
        "aria-label": s.name + " (" + s.signet + "), coordinates (" + s.coords[0] + ", " + s.coords[1] + ")",
        "aria-pressed": isSelected ? "true" : "false"
      });

      if (isSelected) {
        g.setAttribute("filter", "url(#hexGlow)");
      }

      g.appendChild(svgEl("polygon", {
        class: "hex-poly",
        points: hexPoints(pos.x, pos.y, rad),
        fill: isSelected ? s.room_bg_hex : "#181018",
        stroke: isSelected ? "#F8CC30" : s.accent_hex,
        "stroke-width": isSelected ? 3.5 : 2
      }));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y - 12).toFixed(1),
        "text-anchor": "middle",
        fill: s.accent_hex,
        "font-family": "IBM Plex Mono, monospace",
        "font-size": "11",
        "font-weight": "700"
      }, s.signet.toUpperCase()));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y + 6).toFixed(1),
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-family": "Avenir Next, Segoe UI, sans-serif",
        "font-size": "16",
        "font-weight": "700"
      }, s.name));

      g.appendChild(svgEl("text", {
        x: pos.x.toFixed(1),
        y: (pos.y + 23).toFixed(1),
        "text-anchor": "middle",
        fill: "#D4C4CA",
        "font-family": "IBM Plex Mono, monospace",
        "font-size": "10.5"
      }, "(" + s.coords[0] + "," + s.coords[1] + ")"));

      g.addEventListener("click", function () {
        selectSister(s.key);
      });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectSister(s.key);
        }
      });

      nodesLayer.appendChild(g);

      var pill = el("button", {
        type: "button",
        className: "sister-pill" + (isSelected ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSelected ? "true" : "false"
      }, s.slot + ". " + s.name);
      pill.addEventListener("click", function () {
        selectSister(s.key);
      });
      pillBar.appendChild(pill);
    });

    // Sync council preset buttons
    document.querySelectorAll(".council-presets .chip-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-sister") === state.activeSister);
    });

    updateInspector(byKey[state.activeSister] || state.data.sisters[0]);
  }

  function updateInspector(s) {
    document.getElementById("inspHeader").style.background = s.room_bg_hex;
    document.getElementById("inspSlot").textContent =
      "SLOT " + s.slot + " · " + (s.ring === "center" ? "CENTER SEAT" : "OUTER RING") +
      " (" + s.coords[0] + ", " + s.coords[1] + ")";
    document.getElementById("inspName").textContent = s.name + " · " + s.os_name + " " + s.face;

    var signetEl = document.getElementById("inspSignet");
    signetEl.textContent = s.signet;
    signetEl.style.borderColor = s.accent_hex;
    signetEl.style.color = s.accent_hex;

    document.getElementById("inspRole").textContent = s.role;
    document.getElementById("inspDomain").textContent = s.domain;
    document.getElementById("inspLens").textContent =
      "tau = " + s.kloster_tau.toFixed(2) + ", gamma = " + s.kloster_gamma.toFixed(1);
    document.getElementById("inspLensName").textContent = s.kloster_lens;
    document.getElementById("inspStyle").textContent = s.style_title;
    document.getElementById("inspFont").textContent = "Artline: " + s.artline_font;
    document.getElementById("inspHeritage").textContent = s.heritage;
    document.getElementById("inspChimeHz").textContent =
      s.chime_hz.map(function (hz) { return hz.toFixed(2); }).join(" / ") + " Hz";

    var cmdsEl = document.getElementById("inspCommands");
    cmdsEl.textContent = "";
    s.commands.forEach(function (cmd) {
      cmdsEl.appendChild(el("code", { className: "cmd-pill" }, cmd));
    });
  }

  function selectSister(key) {
    state.activeSister = key;
    renderHoneycomb();
  }

  function playSisterChime() {
    var sister = state.data.sisters.find(function (s) {
      return s.key === state.activeSister;
    });
    if (!sister) {
      return;
    }
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return;
    }
    var ctx = new AudioCtx();
    var now = ctx.currentTime;
    sister.chime_hz.forEach(function (freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.45);
    });
  }

  function renderExplorer() {
    var sc = SCENARIOS[state.scenario] || SCENARIOS.focused;
    var probs = sc.probs;
    var tau = state.tau;
    var gamma = state.gamma;

    var aTau = 0;
    var m4Sum = 0;
    var kPhi = 0;

    probs.forEach(function (p) {
      if (p > tau) {
        aTau += 1;
      }
      m4Sum += Math.pow(p, 4);
      kPhi += Math.pow(p, gamma);
    });

    var m4Root = Math.pow(m4Sum, 0.25);
    var verdict = "ABSTAIN_AMBIGUOUS";
    if (aTau === 0) {
      verdict = "ABSTAIN_NO_MATCH";
    } else if (aTau === 1) {
      verdict = "ACT_IN_SCOPE";
    } else if (aTau <= 3) {
      verdict = "DELIBERATE / GATHER_EVIDENCE";
    }

    document.getElementById("tauValue").textContent = tau.toFixed(2);
    document.getElementById("outATau").textContent = String(aTau);
    document.getElementById("outM4").textContent = m4Root.toFixed(3);
    document.getElementById("outKPhi").textContent = kPhi.toFixed(3);
    document.getElementById("outVerdict").textContent = verdict;

    var barsEl = document.getElementById("klosterBars");
    barsEl.textContent = "";

    var maxP = Math.max.apply(null, probs.concat([tau, 0.25]));
    var lineBottom = Math.min(138, Math.round((tau / maxP) * 124) + 22);
    var tauLine = el("div", { className: "tau-line", style: "bottom:" + lineBottom + "px" });
    tauLine.appendChild(el("span", { className: "tau-tag" }, "tau = " + tau.toFixed(2)));
    barsEl.appendChild(tauLine);

    probs.forEach(function (p, i) {
      var col = el("div", { className: "bar-col" });
      var h = Math.max(4, Math.round((p / maxP) * 124));
      var active = p > tau;
      col.appendChild(el("span", { className: "bar-val" }, p.toFixed(2)));
      col.appendChild(el("div", {
        className: "bar-fill",
        style: "height:" + h + "px; background:" + (active ? "#F43F5E" : "#3F4B56") + ";"
      }));
      col.appendChild(el("span", { className: "bar-lbl" }, sc.labels[i]));
      barsEl.appendChild(col);
    });
  }

  function renderPillars() {
    var grid = document.getElementById("pillarsGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var items = state.data.pillars.filter(function (p) {
      return state.activeFilter === "all" || p.category === state.activeFilter;
    });

    items.forEach(function (p) {
      var card = el("article", { className: "pillar-card" });

      var top = el("div", { className: "pillar-top" });
      top.appendChild(el("span", { className: "pillar-repo" }, p.repo + " (" + p.commit + ")"));
      top.appendChild(el("span", { className: "pillar-status" }, p.status));
      card.appendChild(top);

      card.appendChild(el("h3", null, p.title));
      card.appendChild(el("p", { className: "pillar-summary" }, p.summary));

      var ul = el("ul", { className: "metric-list" });
      p.metrics.forEach(function (m) {
        var li = el("li");
        li.appendChild(el("strong", null, m.label + ":"));
        li.appendChild(document.createTextNode(m.value));
        ul.appendChild(li);
      });
      card.appendChild(ul);

      card.appendChild(el("a", {
        className: "pillar-link",
        href: p.url,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Inspect source & evidence ->"));

      grid.appendChild(card);
    });
  }

  function renderHubs() {
    var grid = document.getElementById("hubsGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    state.data.hubs.forEach(function (h) {
      var card = el("a", {
        className: "hub-card",
        href: h.url,
        target: "_blank",
        rel: "noopener noreferrer"
      });
      card.appendChild(el("span", { className: "hub-tag" }, h.tag));
      card.appendChild(el("h3", null, h.title));
      card.appendChild(el("p", null, h.subtitle));
      card.appendChild(el("span", { className: "hub-url" }, h.url));
      grid.appendChild(card);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".council-presets .chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectSister(btn.getAttribute("data-sister"));
      });
    });

    var chimeBtn = document.getElementById("playChimeBtn");
    if (chimeBtn) {
      chimeBtn.addEventListener("click", playSisterChime);
    }

    document.querySelectorAll(".scenario-buttons .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".scenario-buttons .seg-btn").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        state.scenario = btn.getAttribute("data-scenario");
        renderExplorer();
      });
    });

    var tauSlider = document.getElementById("tauSlider");
    if (tauSlider) {
      tauSlider.addEventListener("input", function () {
        state.tau = parseFloat(tauSlider.value);
        renderExplorer();
      });
    }

    var gammaSelect = document.getElementById("gammaSelect");
    if (gammaSelect) {
      gammaSelect.addEventListener("change", function () {
        state.gamma = parseFloat(gammaSelect.value);
        renderExplorer();
      });
    }

    document.querySelectorAll(".filter-tabs .chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter-tabs .chip-btn").forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        state.activeFilter = btn.getAttribute("data-filter");
        renderPillars();
      });
    });
  }

  function init() {
    bindEvents();
    renderHoneycomb();
    renderExplorer();
    renderPillars();
    renderHubs();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      fetch("./sisters-data.json")
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (json) {
          if (json && Array.isArray(json.sisters) && json.sisters.length === 9) {
            state.data = json;
            renderHoneycomb();
            renderPillars();
            renderHubs();
          }
        })
        .catch(function () {
          // Offline fallback already rendered
        });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
