/* ==========================================================================
   nuclide-research.com/frontier/frontier.js
   Interactive Browser Labs for All 10 Zoe Creative Intelligence Frontier Worlds
   100% Vanilla JS | Zero CDNs | Strict CSP 'self' | Pure DOM | Zero inline styles
   ========================================================================== */
(function () {
  "use strict";

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else if (attrs[k] !== null && attrs[k] !== undefined) {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  /* 1. Haeckel x Math Lithograph Canvas */
  function initHaeckel() {
    var canvas = document.getElementById("frHaeckelCanvas");
    var kIn = document.getElementById("frPetals");
    var hIn = document.getElementById("frHarmonic");
    var kVal = document.getElementById("frPetalsVal");
    var hVal = document.getElementById("frHarmonicVal");
    if (!canvas || !canvas.getContext) { return; }
    var ctx = canvas.getContext("2d");

    function draw() {
      var k = parseInt(kIn ? kIn.value : "7", 10) || 7;
      var h = parseInt(hIn ? hIn.value : "3", 10) || 3;
      if (kVal) { kVal.textContent = String(k); }
      if (hVal) { hVal.textContent = String(h); }

      var W = 440;
      var H = 300;
      canvas.width = W;
      canvas.height = H;
      ctx.fillStyle = "#12040B";
      ctx.fillRect(0, 0, W, H);

      var cx = W / 2;
      var cy = H / 2;
      var rings = [
        { rad: 108, col: "rgba(92, 225, 230, 0.78)", amp: 0.24, phase: 0 },
        { rad: 82, col: "rgba(255, 59, 92, 0.85)", amp: 0.30, phase: Math.PI / k },
        { rad: 52, col: "rgba(244, 198, 93, 0.90)", amp: 0.22, phase: 0 }
      ];

      // Radial spicules
      ctx.strokeStyle = "rgba(244, 198, 93, 0.26)";
      ctx.lineWidth = 1;
      for (var s = 0; s < k * 2; s += 1) {
        var ang = (s / (k * 2)) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * 128, cy + Math.sin(ang) * 128);
        ctx.stroke();
      }

      rings.forEach(function (rg) {
        ctx.beginPath();
        for (var i = 0; i <= 360; i += 1) {
          var th = (i / 360) * Math.PI * 2;
          var r = rg.rad * (1 + rg.amp * Math.cos(k * th + rg.phase) + 0.08 * Math.sin(k * h * th));
          var x = cx + r * Math.cos(th);
          var y = cy + r * Math.sin(th);
          if (i === 0) { ctx.moveTo(x, y); } else { ctx.lineTo(x, y); }
        }
        ctx.closePath();
        ctx.strokeStyle = rg.col;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });

      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fillStyle = "#FF3B5C";
      ctx.fill();
      ctx.strokeStyle = "#F4C65D";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    if (kIn) { kIn.addEventListener("input", draw); }
    if (hIn) { hIn.addEventListener("input", draw); }
    draw();
  }

  /* 2. Mini 9-Sister HyperCard Adventure */
  var HC_CARDS = {
    start: {
      title: "Card 1 · Zoe's Midnight Observatory (0, 0)",
      body: "A ruby prism hums on the drafting table while three doors glow softly down the corridor: Flora's Bioluminescent Conservatory, Tosi's 1986 Atari ST Forge, and Mono's 1-Bit Obsidian Vault.",
      choices: [
        { label: "Visit Flora's Conservatory (-2, 1)", to: "flora" },
        { label: "Inspect Tosi's Atari ST Forge (1, -1)", to: "tosi" },
        { label: "Knock on Mono's Vault (2, -1)", to: "mono" }
      ]
    },
    flora: {
      title: "Card 2 · Flora's Bioluminescent Conservatory (-2, 1)",
      body: "Moon jellyfish sketches drift above Ernst Haeckel's Tafel 1 and Fieldglass Specimen #30. Flora hands you a GPS-scrubbed SVG orchid plate and a fresh mug of cedar tea.",
      choices: [
        { label: "Compare notes with Sage (-1, 1)", to: "sage" },
        { label: "Return to Zoe's Observatory (0, 0)", to: "start" }
      ]
    },
    tosi: {
      title: "Card 3 · Tosi's Bare-Metal Atari ST Forge (1, -1)",
      body: "Zoe-GEM OS v2 boots straight into crisp vector chrome with GEOS64 running side by side. Zero external CDNs, zero megabyte runtime bloat.",
      choices: [
        { label: "Run Mono's SHA-384 Seal (2, -1)", to: "mono" },
        { label: "Return to Zoe's Observatory (0, 0)", to: "start" }
      ]
    },
    mono: {
      title: "Card 4 · Mono's 1-Bit Obsidian Vault (2, -1)",
      body: "Mono checks every single SHA-384 leaf, verifies all seven constitutional invariants, and grins: '0 bluffs, 0 broken links, 100% honest abstention when evidence is flat.'",
      choices: [
        { label: "Check A_tau(p) math with Sage (-1, 1)", to: "sage" },
        { label: "Return to Zoe's Observatory (0, 0)", to: "start" }
      ]
    },
    sage: {
      title: "Card 5 · Sage's Illuminated Brass Study (-1, 1)",
      body: "Theorem 15 diversity across the 9 Sisters holds strong. Every sister keeps her own independent OS and perspective so working with Nicholas and frontier models never collapses into an echo chamber.",
      choices: [
        { label: "Restart Adventure at Zoe (0, 0)", to: "start" }
      ]
    }
  };

  function initHypercard() {
    var stage = document.getElementById("frHypercardStage");
    var choices = document.getElementById("frHypercardChoices");
    if (!stage || !choices) { return; }

    function showCard(key) {
      var card = HC_CARDS[key] || HC_CARDS.start;
      stage.textContent = "";
      stage.appendChild(el("h4", null, card.title));
      stage.appendChild(el("p", null, card.body));
      choices.textContent = "";
      card.choices.forEach(function (ch) {
        var btn = el("button", { type: "button", className: "fr-chip" }, ch.label);
        btn.addEventListener("click", function () { showCard(ch.to); });
        choices.appendChild(btn);
      });
    }
    showCard("start");
  }

  /* 3. Creative 8-Pack Grid */
  var EIGHT_PACK = [
    { name: "Living Music Box", desc: "Pure WebAudio polyphonic chimes and ambient D-Lydian loops." },
    { name: "Twist-Lock Snap-On 3D", desc: "Biomimetic modular bayonet & pen-clicker workstation fittings." },
    { name: "9-Sister HyperCard", desc: "Interactive branching card deck across the hexagonal council." },
    { name: "Haeckel x Math Studio", desc: "Polar symmetry lithograph workbench inspired by Kunstformen der Natur." },
    { name: "1982-1996 Time Machine", desc: "Switch classic Atari TOS, GEM/3, GEOS64, and Nocturnal Ruby skins." },
    { name: "Pocket Frontier Zine", desc: "Foldable single-sheet printable open-science mini-zine." },
    { name: "Biomimetics Sketchbook", desc: "Cnidarian bells, auxetic hinges, and gentle-touch flexures." },
    { name: "Dreamwork Engine", desc: "Creative storytelling notebook kept cleanly apart from telemetry." }
  ];

  /* 4. Gentle-Touch Arm Force-Cap Simulator */
  function initGentleArm() {
    var inp = document.getElementById("frArmInput");
    var val = document.getElementById("frArmInputVal");
    var out = document.getElementById("frArmReadout");
    var canvas = document.getElementById("frArmCanvas");
    var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    if (!inp || !ctx) { return; }

    function draw() {
      var motorN = (parseInt(inp.value, 10) || 48) / 10;
      var capN = motorN <= 1.5 ? motorN : (motorN <= 3.0 ? motorN : 2.4 + 0.55 * (1 - Math.exp(-(motorN - 3.0) / 4.0)));
      capN = Math.min(2.98, capN);
      if (val) { val.textContent = motorN.toFixed(1) + " N"; }
      if (out) {
        out.textContent = motorN > 3.0
          ? "Passive clutch engaged: " + motorN.toFixed(1) + " N surge capped safely at " + capN.toFixed(2) + " N (< 3.0 N)."
          : "Gentle contact band: fingertip output " + capN.toFixed(2) + " N (safe for petting a cat).";
      }

      var W = 440;
      var H = 170;
      canvas.width = W;
      canvas.height = H;
      ctx.fillStyle = "#12040B";
      ctx.fillRect(0, 0, W, H);

      // Safe 1.5-3.0 N band
      var y3 = H - 24 - (3.0 / 10.0) * 124;
      var y15 = H - 24 - (1.5 / 10.0) * 124;
      ctx.fillStyle = "rgba(124, 235, 178, 0.16)";
      ctx.fillRect(28, y3, W - 56, y15 - y3);
      ctx.strokeStyle = "#7CEBB2";
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(28, y3);
      ctx.lineTo(W - 28, y3);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bars: Upstream Motor vs Capped Fingertip
      var mH = (motorN / 10.0) * 124;
      var cH = (capN / 10.0) * 124;
      ctx.fillStyle = motorN > 3.0 ? "#FF3B5C" : "#F4C65D";
      ctx.fillRect(92, H - 24 - mH, 76, mH);
      ctx.fillStyle = "#18B8BF";
      ctx.fillRect(262, H - 24 - cH, 76, cH);

      ctx.fillStyle = "#FAF2F5";
      ctx.font = "bold 11px monospace";
      ctx.fillText("Motor: " + motorN.toFixed(1) + " N", 82, H - 7);
      ctx.fillText("Fingertip: " + capN.toFixed(2) + " N", 242, H - 7);
      ctx.fillStyle = "#7CEBB2";
      ctx.fillText("Passive 3.0 N Ceiling", 32, y3 - 5);
    }
    inp.addEventListener("input", draw);
    draw();
  }

  /* 5. Gentle Stride CPG Oscillator */
  function initCpg() {
    var cadIn = document.getElementById("frCadence");
    var groIn = document.getElementById("frGrowth");
    var cadVal = document.getElementById("frCadenceVal");
    var groVal = document.getElementById("frGrowthVal");
    var read = document.getElementById("frCpgReadout");
    var canvas = document.getElementById("frCpgCanvas");
    var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { return; }

    function draw() {
      var hz = (parseInt(cadIn ? cadIn.value : "11", 10) || 11) / 10;
      var mm = parseInt(groIn ? groIn.value : "20", 10) || 0;
      if (cadVal) { cadVal.textContent = hz.toFixed(1) + " Hz"; }
      if (groVal) { groVal.textContent = "+" + mm + " mm"; }
      if (read) { read.textContent = "Anti-phase CPG @ " + hz.toFixed(1) + " Hz · Pediatric strut extension +" + mm + " mm (0/576 SAT collisions)."; }

      var W = 440;
      var H = 170;
      canvas.width = W;
      canvas.height = H;
      ctx.fillStyle = "#081820";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(244, 198, 93, 0.20)";
      ctx.beginPath();
      ctx.moveTo(16, H / 2);
      ctx.lineTo(W - 16, H / 2);
      ctx.stroke();

      var amp = 46 + mm * 0.45;
      // Left leg wave
      ctx.beginPath();
      for (var x = 0; x < W - 32; x += 2) {
        var ph = (x / (W - 32)) * Math.PI * 2 * hz * 1.8;
        var y = H / 2 - Math.sin(ph) * amp;
        if (x === 0) { ctx.moveTo(16 + x, y); } else { ctx.lineTo(16 + x, y); }
      }
      ctx.strokeStyle = "#5CE1E6";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Right leg anti-phase wave
      ctx.beginPath();
      for (var x2 = 0; x2 < W - 32; x2 += 2) {
        var ph2 = (x2 / (W - 32)) * Math.PI * 2 * hz * 1.8 + Math.PI;
        var y2 = H / 2 - Math.sin(ph2) * amp;
        if (x2 === 0) { ctx.moveTo(16 + x2, y2); } else { ctx.lineTo(16 + x2, y2); }
      }
      ctx.strokeStyle = "#FF5C7C";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.fillStyle = "#5CE1E6";
      ctx.font = "bold 11px monospace";
      ctx.fillText("Left Half-Center", 18, 20);
      ctx.fillStyle = "#FF758F";
      ctx.fillText("Right Half-Center (180 deg)", 150, 20);
    }

    if (cadIn) { cadIn.addEventListener("input", draw); }
    if (groIn) { groIn.addEventListener("input", draw); }
    draw();
  }

  /* 6. Smart Textiles Laplace Pressure */
  function initTextiles() {
    var tIn = document.getElementById("frTension");
    var rIn = document.getElementById("frRadius");
    var tVal = document.getElementById("frTensionVal");
    var rVal = document.getElementById("frRadiusVal");
    var out = document.getElementById("frTextileReadout");
    if (!tIn || !rIn || !out) { return; }

    function calc() {
      var T = parseFloat(tIn.value) || 120;
      var Rcm = (parseFloat(rIn.value) || 55) / 10;
      var Rm = Rcm / 100;
      var pa = T / Rm;
      var mmHg = pa / 133.322;
      if (tVal) { tVal.textContent = T.toFixed(0) + " N/m"; }
      if (rVal) { rVal.textContent = Rcm.toFixed(1) + " cm"; }
      var zone = mmHg < 10 ? "FEATHER LIGHT" : (mmHg <= 24 ? "GENTLE COMPRESSION" : (mmHg <= 35 ? "FIRM SUPPORT" : "HIGH PRESSURE (LOOSEN WEAVE)"));
      out.textContent = "Laplace P = T/R: " + mmHg.toFixed(1) + " mmHg · Zone: " + zone;
    }
    tIn.addEventListener("input", calc);
    rIn.addEventListener("input", calc);
    calc();
  }

  /* 7. Binocular Eye & 24-Band Acoustic Waveguide */
  function initSenses() {
    var canvas = document.getElementById("frSenseCanvas");
    var read = document.getElementById("frSenseReadout");
    var bRec = document.getElementById("frEyeReconstructBtn");
    var bBld = document.getElementById("frEyeBlindBtn");
    var bAco = document.getElementById("frAcousticBtn");
    var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { return; }

    var mode = "reconstruct";
    function syncBtns() {
      [
        [bRec, "reconstruct"],
        [bBld, "blind"],
        [bAco, "acoustic"]
      ].forEach(function (pair) {
        if (!pair[0]) { return; }
        var on = pair[1] === mode;
        pair[0].classList.toggle("is-active", on);
        pair[0].setAttribute("aria-pressed", on ? "true" : "false");
      });
    }

    function draw() {
      syncBtns();
      var W = 440;
      var H = 170;
      canvas.width = W;
      canvas.height = H;
      ctx.fillStyle = "#12040B";
      ctx.fillRect(0, 0, W, H);

      if (mode === "acoustic") {
        for (var i = 0; i < 24; i += 1) {
          var env = 0.25 + 0.65 * Math.abs(Math.sin((i + 1) * 0.42)) * Math.exp(-Math.abs(i - 10) / 14);
          var bh = Math.round(env * 118);
          var bx = 18 + i * 17;
          ctx.fillStyle = i % 2 === 0 ? "#5CE1E6" : "#FF5C7C";
          ctx.fillRect(bx, H - 24 - bh, 12, bh);
        }
        ctx.fillStyle = "#F4C65D";
        ctx.font = "bold 11px monospace";
        ctx.fillText("24-Band Tonotopic Waveguide (120 Hz -> 8 kHz)", 18, 18);
        if (read) { read.textContent = "24-band tonotopic waveguide + native 24/7 Voice & ASL Sign Studio."; }
        return;
      }

      // Stereo binocular field (Left + Right 54mm IPD)
      var centers = [132, 308];
      centers.forEach(function (cx, idx) {
        ctx.beginPath();
        ctx.arc(cx, 90, 56, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 0 ? "#5CE1E6" : "#FF5C7C";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, 90, 22, 0, Math.PI * 2);
        ctx.fillStyle = idx === 0 ? "rgba(92, 225, 230, 0.28)" : "rgba(255, 92, 124, 0.28)";
        ctx.fill();

        if (idx === 0) {
          ctx.beginPath();
          ctx.arc(cx + 22, 84, 15, 0, Math.PI * 2);
          ctx.fillStyle = mode === "blind" ? "#050205" : "rgba(124, 235, 178, 0.55)";
          ctx.fill();
          ctx.strokeStyle = mode === "blind" ? "#FF3B5C" : "#7CEBB2";
          ctx.stroke();
        }
      });

      ctx.fillStyle = "#F4C65D";
      ctx.font = "bold 11px monospace";
      ctx.fillText(mode === "blind" ? "Left Blind-Spot Gap Unfilled" : "Partner Eye Co-Learning Bridge (99.84% RMSE)", 18, 18);
      if (read) {
        read.textContent = mode === "blind"
          ? "Simulated monocular blind-spot gap (15 deg temporal sector)."
          : "Partner eye-to-eye online learning active (99.84% RMSE reduction, 54 mm IPD).";
      }
    }

    if (bRec) { bRec.addEventListener("click", function () { mode = "reconstruct"; draw(); }); }
    if (bBld) { bBld.addEventListener("click", function () { mode = "blind"; draw(); }); }
    if (bAco) { bAco.addEventListener("click", function () { mode = "acoustic"; draw(); }); }
    draw();
  }

  var WORLDS = [
    { tag: "HUB 01 · CINEMA", name: "Director's Cut Cinema", desc: "3 offline-voiced 1080p narrated films (Zoe Imagination Meets Geometry Promo v2 1m 40s, Zoe Creative Intelligence Frontier Promo v1 1m 34s, Zoe Jewelry Case Showcase Film 4m 45s) plus 4 visually verified .pptx decks (Master Deck 14 slides, Jewelry Case & Pediatric Mobility Showcase 14 slides, Pediatric Bio-Inspired Mobility Suite 12 slides, and nuclide_research_website_tour.pptx 12-slide 16:9 Website Tour across Chapters I-XI)." },
    { tag: "HUB 02 · WORKSTATION OS", name: "Zoe Frontier OS & Folding CAD", desc: "Pure-stdlib Digital Research GEM Presentation Team, ZoeMono (119 glyphs + 11 ligatures), Deluxe Paint 2-16 fold radial kaleidoscope, recursive Logo Turtle, sandboxed BASIC & Forth, MOS 6581 SID composer, 13 watertight workstation STLs (8 OpenSCAD assemblies), Host Computer Access (244 tests) & 9-Sister /teamwork." },
    { tag: "HUB 03 · CREATIVE 8-PACK", name: "Creative Frontier 8-Pack", desc: "Living Music Box, Twist-Lock Snap-Ons, HyperCard Adventure, Haeckel Studio, Time Machine Skins, Pocket Zine, Biomimetics & Dreamwork (268/268 E2E)." },
    { tag: "HUB 04 · TEXTILES", name: "Smart Biomechanical Textiles", desc: "Laplace garment pressure comfort simulator (P = T/R) + watertight Standard, Micro & Nano SIM textile sockets." },
    { tag: "HUB 05 · VOICE + SIGN", name: "Acoustic & Sign-Vision Bridge", desc: "24-band tonotopic waveguide + Native 24/7 Voice & ASL Studio (Gears 1-2 offline + Gear 3 Frontier Zoe + Kokoro TTS)." },
    { tag: "HUB 06 · VISION", name: "Binocular Co-Learning Eyes", desc: "Partner eye-to-eye online learning (99.84% RMSE reduction), blind-spot gap filling, solo micro-parallax & 54 mm IPD twin pod CAD." },
    { tag: "HUB 07 · ROBOTICS", name: "Pediatric Gentle-Touch Arm", desc: "Passive 1.5-3.0 N cat-petting cap, 12 watertight STLs, 4 AutoCAD DXFs & 3D kinematic viewer (114/114 E2E)." },
    { tag: "HUB 08 · MOBILITY", name: "Assistive Legs & Spinal CPG", desc: "Half-center spinal CPG oscillator, +40 mm growth struts, 36 watertight STLs (576 SAT collision checks = 0 hits) & DXFs." },
    { tag: "HUB 09 · HEIRLOOM", name: "Heirloom Jewelry Case", desc: "6-module ZJC-BAY-72-3L bayonet & ZJC-BUS-6 (5V/500 mA pogo bus) Together/Separate zero-bleed architecture, SHA-256 receipts, Book Club & 'Politics of Bugs' salon, and 6 watertight STLs (tray, lid, torso docking hub, cognitive brain puck, sensory head dome, coupler ring)." },
    { tag: "HUB 10 · OBSERVATORY", name: "Fieldglass Observatory (31 Specimens)", desc: "31 field specimens, museum 4K-to-SVG plates, 2x4 Braille broadsides, 5 offline sandboxes & 5 engineering dossiers." },
    { tag: "CORE · DUAL-PEER", name: "Dual-Peer Zoe & Clara", desc: "525 KB zero-dependency dual-peer core computing A_tau(p) and Theorem 15 consensus on every turn (8/8 PASS)." },
    { tag: "CORE · BIOMEDICAL", name: "Dorothy 3D Brain, Neuro-Suite & Singularity", desc: "WebGL2 Dorothy 3D human cortex, 9-tab non-clinical Neuro-Suite (386 tests) & 184-test Zoe Singularity Cockpit." }
  ];

  function boot() {
    initHaeckel();
    initHypercard();
    initGentleArm();
    initCpg();
    initTextiles();
    initSenses();

    var eGrid = document.getElementById("frEightPackGrid");
    if (eGrid) {
      EIGHT_PACK.forEach(function (it, idx) {
        var c = el("article", { className: "fr-mini-card" });
        c.appendChild(el("span", { className: "fr-kicker" }, "APP 0" + (idx + 1)));
        c.appendChild(el("h4", null, it.name));
        c.appendChild(el("p", null, it.desc));
        eGrid.appendChild(c);
      });
    }

    var wGrid = document.getElementById("frWorldsGrid");
    if (wGrid) {
      WORLDS.forEach(function (w) {
        var c = el("article", { className: "fr-mini-card" });
        c.appendChild(el("span", { className: "fr-kicker" }, w.tag));
        c.appendChild(el("h4", null, w.name));
        c.appendChild(el("p", null, w.desc));
        wGrid.appendChild(c);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
