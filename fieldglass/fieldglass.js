/* ==========================================================================
   nuclide-research.com/fieldglass/fieldglass.js
   Fieldglass Observatory Interactive Workbench (31 Specimens, Braille Studio,
   Live 6-DOF Flight HUD Canvas, 5 Sandboxes, and 5 Engineering Dossiers)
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

  var PLATES = [
    { title: "Milestone #30 · Let's Create Something Magical", tag: "SPECIMEN #30 · ZOE / ZOOEY 4K", src: "../assets/gallery/fg-specimen30-magical.jpg", cap: "Rainbow sparkle archival vector SVG and studio intro frame." },
    { title: "Specimen #31 · Mughal Girih Rosette", tag: "SPECIMEN #31 · GENERATIVE MATH", src: "../assets/gallery/fg-specimen31-girih.jpg", cap: "Original Islamic geometric rosette from Beautiful With a Capital B." },
    { title: "Specimen #31 · Starship 6-DOF Flip & Catch", tag: "SPECIMEN #31 · AEROSPACE", src: "../assets/gallery/fg-specimen31-starship.jpg", cap: "Starship aerodynamic flip-and-tower-catch vector kinematics plate." },
    { title: "Specimen #13 · Haeckel Phaeodaria Radiolaria", tag: "SPECIMEN #13 · NATURAL HISTORY", src: "../assets/gallery/fg-haeckel-phaeodaria.jpg", cap: "Ernst Haeckel Kunstformen der Natur Tafel 1 museum vector plate." },
    { title: "Specimen #12 · Dr. Helen Ruth Horkan Jellyfish", tag: "SPECIMEN #12 · BIOLOGY LECTURE", src: "../assets/gallery/fg-helen-jellyfish.jpg", cap: "Inverted-chalk Cnidarian Jellyfish blackboard vector extraction (19m 44s lecture)." },
    { title: "Specimen #1 · Flowers for Zoe (Fig. 30)", tag: "SPECIMEN #1 · BOTANICAL", src: "../assets/gallery/fg-fig30-flowers.jpg", cap: "Spiranthes elata botanical illustration converted to GPS-scrubbed archival SVG." },
    { title: "Specimen #2 · Birds on a Wire", tag: "SPECIMEN #2 · FIELD CAPTURE", src: "../assets/gallery/fg-birds-wire.jpg", cap: "4K Google Pixel 7 sky capture distilled into clean silhouette vector lines." },
    { title: "Specimen #2 · Stelis Leucopogon (Fig. 57)", tag: "SPECIMEN #2 · BOTANICAL", src: "../assets/gallery/fg-fig57-stelis.jpg", cap: "Paired botanical orchid plate with Causal Chiasm provenance." },
    { title: "Specimen #3 · Linda Hall Chromatography", tag: "SPECIMEN #3 · LIBRARY STACKS", src: "../assets/gallery/fg-linda-hall.jpg", cap: "Linda Hall Library stacks scientific diagram vectorization." },
    { title: "Specimen #8 · Festschrift Zoller Hex Wheel", tag: "SPECIMEN #8 · CARTOGRAPHY", src: "../assets/gallery/fg-zoller-hex.jpg", cap: "Sociocultural hexagonal wheel and Alpine postglacial study." },
    { title: "Specimen #22 · 1974 DEC Hierarchical Network", tag: "SPECIMEN #22 · COMPUTING HISTORY", src: "../assets/gallery/fg-dec1974-network.jpg", cap: "1974 Digital Equipment Corporation hierarchical network tree vector plate." }
  ];

  var SANDBOXES = [
    { title: "6-DOF Flight Sim & HUD", tag: "AEROSPACE SANDBOX", src: "../assets/gallery/fg-flight-sim.jpg", desc: "Real-time attitude horizon, pitch ladder, telemetry chiasm SVG, and 2x4 Braille flight card." },
    { title: "MS-DOS 6.22 / 8086 Simulator", tag: "RETRO COMPUTING", src: "../assets/gallery/fg-msdos.jpg", desc: "Zero-CDN browser DOS 6.22 shell and 8086 register sandbox honoring classic microcomputer craft." },
    { title: "Simulated Medical Monitor (Non-Clinical)", tag: "EDUCATIONAL SIMULATOR", src: "../assets/gallery/fg-medical-sim.jpg", desc: "Strictly simulated/educational telemetry waveform viewer with non-clinical invariants (clinical_action_authorized=False)." },
    { title: "Fieldglass Software Workbench", tag: "DEVELOPER BENCH", src: "../assets/gallery/fg-software.jpg", desc: "Interactive offline software diagnostics, plate inspector, and Causal Chiasm verification console." },
    { title: "Zoe Hospital Edition (Win7-Era Kiosk)", tag: "LEGACY-SAFE OFFLINE KIOSK", src: "../assets/gallery/fg-improvements-hub.jpg", desc: "ES5/IE8-IE11 compatible offline HTML/HTA kiosk with stdlib Python 3.7+ loopback server (strictly simulated/educational)." }
  ];

  var DOSSIERS = [
    {
      key: "anthropic",
      name: "Anthropic",
      tagline: "Mechanistic telemetry, least-privilege tool leases & filtration context anchoring (independent proposal; not employed by Anthropic)",
      specs: [
        { id: "ANTH-01", title: "Mechanistic Interpretability Telemetry Overlay (FeatureAtlas-HUD)", impact: "34% -> 86%" },
        { id: "ANTH-02", title: "Capability-Scoped Tool Leases & Causal Chiasm Dry-Run Gate", impact: "4.2% -> 0.0%" },
        { id: "ANTH-03", title: "Cryptographic Span Anchoring & 200K+ Persistent Filtration Anchor", impact: "71% -> 96%" },
        { id: "ANTH-04", title: "Deterministic Seeded CI Replay & Hermetic Zero-CDN Artifact Seal", impact: "44% -> 99.5%" },
        { id: "ANTH-05", title: "Constitutional Rule Conflict Resolution Ledger (PolicyAudit-v1)", impact: "3.4 -> 1.3 turns (-62%)" }
      ]
    },
    {
      key: "chatgpt",
      name: "ChatGPT",
      tagline: "Typed tool contracts, entropy-bounded memory & calibrated uncertainty telemetry",
      specs: [
        { id: "CGPT-01", title: "Typed Tool-Call Contracts & CanvasProof-v1 Replayable Merkle DAG", impact: "11.4% -> <= 0.8%" },
        { id: "CGPT-02", title: "Kloster A_tau(p) Dynamic Stem Router & TTL-Scoped Memory Pinning", impact: "42% -> <= 8%" },
        { id: "CGPT-03", title: "Calibrated Uncertainty & Non-Sycophantic Refusal Telemetry", impact: "18.5% -> <= 2.0%" },
        { id: "CGPT-04", title: "Local-First Edge Redaction & Offline Fallback Handoff", impact: "3.2% -> 0.0%" },
        { id: "CGPT-05", title: "Mid-Chain Invariant Checkpoints & 2x4 Braille Transcript Export", impact: "9.1% -> 0.0%" }
      ]
    },
    {
      key: "grok",
      name: "Grok",
      tagline: "Dual-cone primary-source grounding, spectral bot de-echo & formal verification",
      specs: [
        { id: "GROK-01", title: "Dual-Cone Primary-Source Splitter & Domain Time-Decay Index", impact: "19.2% -> 3.8%" },
        { id: "GROK-02", title: "Pixel-Level Multimodal Chart & Frame Integrity Audit", impact: "27.0% -> <= 4.5%" },
        { id: "GROK-03", title: "Spectral Bot-Amplification & Echo-Cluster Deduplication", impact: "54% -> 76% (+41%)" },
        { id: "GROK-04", title: "Closed-Loop Sandboxed Code & Numerical Verification Harness", impact: "74% -> 96%" },
        { id: "GROK-05", title: "Separated ClaimLedger, Open-Audit Receipts & 2x4 Braille Timeline", impact: "52% -> 91%" }
      ]
    },
    {
      key: "spacex",
      name: "SpaceX",
      tagline: "Read-only Countdown Chiasm triage, SHA-256 HIL provenance & LEO handover buffers",
      specs: [
        { id: "SPX-01", title: "Read-Only Superlevel-Set A_tau(p_t) Mode-Transition Chiasm Advisor", impact: "38 s -> 21 s (-45%)" },
        { id: "SPX-02", title: "SHA-256 Sealed HIL, Monte Carlo & Webcast Flight-Frame Provenance", impact: "18% -> 100% SHA-256" },
        { id: "SPX-03", title: "Persistent Filtration GSE & Cryo Quick-Disconnect Drift Watch", impact: ">= 3 cycles prior" },
        { id: "SPX-04", title: "Starlink LEO Handover HTTP 206 Ring Buffer & Conjunction Explainability", impact: "2.40% -> < 0.05%" },
        { id: "SPX-05", title: "High-Contrast Dark-Observatory Anomaly HUD & 2x4 Braille Trajectory Plates", impact: "5% -> 92%" }
      ]
    },
    {
      key: "claire",
      name: "Claire (Grimes)",
      tagline: "Cryptographic Elf.Tech stem provenance, bar-quantized stage failover & Braille cymatics",
      specs: [
        { id: "GRIMES-01", title: "Cryptographic Elf.Tech Voice Provenance & 50/50 Consent Licensing Registry", impact: "31% -> 95%" },
        { id: "GRIMES-02", title: "Offline-First Stage Visuals & Bar-Quantized Modular Failover", impact: "8.5% -> < 0.3%" },
        { id: "GRIMES-03", title: "Archival Lore, Score & 2x4 Braille Cymatics Preservation Vault", impact: "0% -> 93%" },
        { id: "GRIMES-04", title: "Provenance-Tagged Fan Co-Creation Sandbox (LoreCoCreate-Gate)", impact: "41% -> 99%" },
        { id: "GRIMES-05", title: "Single-Take Studio Flow Capture & Immutable Patch DAG", impact: "240 min -> <= 4 min" }
      ]
    }
  ];

  var SPECIMENS = [
    { n: 31, cat: "milestones", title: "Beautiful With a Capital B", desc: "Original Mughal Girih rosette, Violet Poplar Snow & Starship 6-DOF Catch Triptych with original score." },
    { n: 30, cat: "milestones", title: "Let's Create Something Magical (Zoe / Zooey 4K)", desc: "4K studio introduction with Rainbow Sparkle and Studio Greeting archival vector SVGs." },
    { n: 29, cat: "folios", title: "A Deal With Bach & My Birds", desc: "Archival literary folio specimen processed with GPS scrub, vector ink tracing & Braille provenance." },
    { n: 28, cat: "folios", title: "Blue Poems & Dear Saba", desc: "Red-channel Prussian-indigo archival vector plate from nocturnal architectural study." },
    { n: 27, cat: "folios", title: "Copper Wire & The Sage", desc: "Archival notebook folio metadata with causal chiasm telemetry." },
    { n: 26, cat: "folios", title: "Midnight Moon", desc: "Botanical thornless rose and nocturnal folio vector extraction." },
    { n: 25, cat: "folios", title: "Neruda and I (Year-Long Journal)", desc: "Long-horizon journal archive indexed with SHA-256 chiasm receipts." },
    { n: 24, cat: "folios", title: "Archival Folio #24", desc: "Hand-bound personal manuscript specimen indexed by Fieldglass telemetry." },
    { n: 23, cat: "folios", title: "Yellow Folder & Sovio (1840)", desc: "Historical folder study with archival tone separation and Braille index." },
    { n: 22, cat: "science", title: "Network Poetry (1974 DEC x Scarab Beetle)", desc: "1974 DEC hierarchical tree & host frontend architecture vector plates paired with natural history." },
    { n: 21, cat: "folios", title: "Everything Is Singular (Part II)", desc: "Blue-ink atomic and molecular sketch vectorization with Causal Chiasm seal." },
    { n: 20, cat: "folios", title: "Everything Is Singular (Erik Satie Cue)", desc: "Acoustic cue alignment paired with archival studio folio telemetry." },
    { n: 19, cat: "folios", title: "Statues and Insomnia", desc: "Late-night studio folio metadata and vector edge extraction." },
    { n: 18, cat: "folios", title: "Kraft-Paper Manuscript", desc: "Warm kraft-paper texture isolation and high-contrast ink tracing." },
    { n: 17, cat: "folios", title: "The American (with Dr. Helen)", desc: "Collaborative literary and biology study with causal chiasm receipts." },
    { n: 16, cat: "folios", title: "The Poetry Briefcase", desc: "Field briefcase archive cataloged via local zero-cloud pipeline." },
    { n: 15, cat: "science", title: "Star-Spangled Banner Impulse Study", desc: "Acoustic impulse-response and harmonic envelope measurement specimen." },
    { n: 14, cat: "folios", title: "December Manuscript", desc: "Indigo pen-drawing and manuscript archival vector plate study." },
    { n: 13, cat: "science", title: "Ernst Haeckel: Kunstformen der Natur (Phaeodaria)", desc: "Tafel 1 Phaeodaria radiolaria and hexagonal tessellation museum SVGs." },
    { n: 12, cat: "science", title: "Dr. Helen Ruth Horkan Biology Lecture", desc: "19m 44s Cnidarian Jellyfish chalkboard lecture turned into crisp inverted-chalk SVGs." },
    { n: 11, cat: "science", title: "ASCE Lifelines & SCADA", desc: "Infrastructure resilience diagram vectorization and telemetry provenance." },
    { n: 10, cat: "science", title: "Live Studio Screencast", desc: "Real-time desktop telemetry capture with Kloster A_tau(p_t) film overlay." },
    { n: 9, cat: "science", title: "Let There Be Light (Nematostella & Ogham)", desc: "Cnidarian sea-anemone biology paired with ancient Ogham script geometry." },
    { n: 8, cat: "science", title: "Festschrift Zoller & Alps Postglacial Map", desc: "Kull sociocultural hex wheel and Alpine postglacial cartographic vector plates." },
    { n: 7, cat: "science", title: "Merzkirch Flow Visualization", desc: "Optical fluid-dynamics visualization specimen with causal chiasm telemetry." },
    { n: 6, cat: "science", title: "Constitutional Architecture Study", desc: "Structural invariants plate sealed with SHA-256 verification digest." },
    { n: 5, cat: "science", title: "Barium Titanate (BaTiO3) Ferroelectric Plate", desc: "Crystalline phase-transition physics specimen from library stacks." },
    { n: 4, cat: "science", title: "Darwin & The Azores", desc: "Historical biogeography archival plate extracted offline." },
    { n: 3, cat: "science", title: "Linda Hall Library Stacks", desc: "Chromatography Figure 1 museum vector extraction from Kansas City's Linda Hall Library." },
    { n: 2, cat: "science", title: "Birds on a Wire & Fig. 57 Stelis Leucopogon", desc: "4K Pixel 7 field sky capture paired with Stelis orchid botanical plate." },
    { n: 1, cat: "science", title: "Flowers for Zoe (Fig. 30 Spiranthes Elata)", desc: "The founding Fieldglass specimen: GPS-scrubbed botanical orchid plate and Causal Chiasm proof." }
  ];

  var BRAILLE_MAP = {
    a: "\u2801", b: "\u2803", c: "\u2809", d: "\u2819", e: "\u2811", f: "\u280b", g: "\u281b", h: "\u2813", i: "\u280a", j: "\u281a",
    k: "\u2805", l: "\u2807", m: "\u280d", n: "\u281d", o: "\u2815", p: "\u280f", q: "\u281f", r: "\u2817", s: "\u280e", t: "\u281e",
    u: "\u2825", v: "\u2827", w: "\u283a", x: "\u282d", y: "\u283d", z: "\u2835",
    "0": "\u281a", "1": "\u2801", "2": "\u2803", "3": "\u2809", "4": "\u2819", "5": "\u2811", "6": "\u280b", "7": "\u281b", "8": "\u2813", "9": "\u280a",
    " ": "\u2800", ".": "\u2832", ",": "\u2802", ":": "\u2812", "!": "\u2816", "?": "\u2826", "-": "\u2824", "#": "\u283c"
  };

  function toBraille(text) {
    var out = "";
    var s = String(text || "").toLowerCase();
    for (var i = 0; i < s.length; i += 1) {
      var ch = s.charAt(i);
      out += Object.prototype.hasOwnProperty.call(BRAILLE_MAP, ch) ? BRAILLE_MAP[ch] : "\u2800";
    }
    return out;
  }

  function openLightbox(src, title, cap) {
    var lb = document.getElementById("fgLightbox");
    var img = document.getElementById("fgLightboxImg");
    var caption = document.getElementById("fgLightboxCaption");
    if (!lb || !img || !caption) { return; }
    img.src = src;
    img.alt = title;
    caption.textContent = title + " · " + cap;
    lb.hidden = false;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    var closeBtn = document.getElementById("fgLightboxClose");
    if (closeBtn) { closeBtn.focus(); }
  }

  function closeLightbox() {
    var lb = document.getElementById("fgLightbox");
    if (!lb) { return; }
    lb.hidden = true;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
  }

  function boot() {
    // 1. Museum Plates
    var pGrid = document.getElementById("fgPlatesGrid");
    if (pGrid) {
      PLATES.forEach(function (pl) {
        var fig = el("figure", { className: "fg-plate-card" });
        var btn = el("button", { type: "button", className: "fg-plate-trigger", "aria-label": "Inspect " + pl.title });
        btn.appendChild(el("img", { src: pl.src, alt: pl.title, loading: "lazy" }));
        btn.addEventListener("click", function () { openLightbox(pl.src, pl.title, pl.cap); });
        fig.appendChild(btn);
        var cap = el("figcaption", { className: "fg-plate-cap" });
        cap.appendChild(el("span", { className: "fg-kicker" }, pl.tag));
        cap.appendChild(el("h3", null, pl.title));
        cap.appendChild(el("p", null, pl.cap));
        fig.appendChild(cap);
        pGrid.appendChild(fig);
      });
    }

    // 2. Braille Broadside Studio
    var bInput = document.getElementById("fgBrailleInput");
    var bOut = document.getElementById("fgBrailleText");
    var bMeta = document.getElementById("fgBrailleMeta");
    var bCanvas = document.getElementById("fgBrailleCanvas");
    var bPresets = document.getElementById("fgBraillePresets");
    var bCtx = bCanvas && bCanvas.getContext ? bCanvas.getContext("2d") : null;

    function drawBraille() {
      var raw = bInput ? bInput.value : "Flowers for Zoe";
      var br = toBraille(raw);
      if (bOut) { bOut.textContent = br; }
      if (bMeta) { bMeta.textContent = br.length + " tactile Braille cells rendered locally (U+2800..U+28FF)."; }
      if (bCtx && bCanvas) {
        var W = 520;
        var H = 240;
        bCanvas.width = W;
        bCanvas.height = H;
        bCtx.fillStyle = "#12040B";
        bCtx.fillRect(0, 0, W, H);
        bCtx.strokeStyle = "rgba(244, 198, 93, 0.35)";
        bCtx.strokeRect(10, 10, W - 20, H - 20);

        var cols = 18;
        var cellW = 26;
        var cellH = 42;
        var dotCoords = [
          [0, 0], [0, 1], [0, 2],
          [1, 0], [1, 1], [1, 2],
          [0, 3], [1, 3]
        ];
        for (var i = 0; i < Math.min(br.length, 72); i += 1) {
          var code = br.charCodeAt(i) - 0x2800;
          var cx = 24 + (i % cols) * cellW;
          var cy = 28 + Math.floor(i / cols) * cellH;
          for (var d = 0; d < 6; d += 1) {
            var lit = (code & (1 << d)) !== 0;
            bCtx.beginPath();
            bCtx.arc(cx + dotCoords[d][0] * 9, cy + dotCoords[d][1] * 9, lit ? 3.2 : 1.3, 0, Math.PI * 2);
            bCtx.fillStyle = lit ? "#F4C65D" : "rgba(92, 225, 230, 0.22)";
            bCtx.fill();
          }
        }
      }
    }

    if (bPresets) {
      [
        "Flowers for Zoe: Let us create something magical",
        "Haeckel Phaeodaria Radiolaria",
        "Dr Helen Chalkboard Moon Jellyfish",
        "Starship 6-DOF Flip and Catch"
      ].forEach(function (txt) {
        var btn = el("button", { type: "button", className: "fg-chip" }, txt.slice(0, 26));
        btn.addEventListener("click", function () {
          if (bInput) { bInput.value = txt; }
          drawBraille();
        });
        bPresets.appendChild(btn);
      });
    }
    if (bInput) { bInput.addEventListener("input", drawBraille); }
    drawBraille();

    // 3. 6-DOF Flight HUD Toy
    var pitchIn = document.getElementById("fgPitch");
    var rollIn = document.getElementById("fgRoll");
    var thrIn = document.getElementById("fgThrottle");
    var pVal = document.getElementById("fgPitchVal");
    var rVal = document.getElementById("fgRollVal");
    var tVal = document.getElementById("fgThrottleVal");
    var hudRead = document.getElementById("fgHudReadout");
    var hudCanvas = document.getElementById("fgHudCanvas");
    var hCtx = hudCanvas && hudCanvas.getContext ? hudCanvas.getContext("2d") : null;

    function drawHud() {
      var pitch = parseInt(pitchIn ? pitchIn.value : "0", 10) || 0;
      var roll = parseInt(rollIn ? rollIn.value : "0", 10) || 0;
      var thr = parseInt(thrIn ? thrIn.value : "72", 10) || 72;
      if (pVal) { pVal.textContent = pitch + " deg"; }
      if (rVal) { rVal.textContent = roll + " deg"; }
      if (tVal) { tVal.textContent = thr + "%"; }

      var mode = "NOMINAL CRUISE";
      if (Math.abs(pitch) > 22 || Math.abs(roll) > 30) {
        mode = "HIGH-G TRANSITION (DELIBERATE)";
      } else if (thr < 25) {
        mode = "LOW-THRUST GLIDE / FLARE";
      }
      if (hudRead) {
        hudRead.textContent = "Pitch " + pitch + " deg · Roll " + roll + " deg · Throttle " + thr + "% · Mode: " + mode;
      }

      if (hCtx && hudCanvas) {
        var W = 520;
        var H = 280;
        hudCanvas.width = W;
        hudCanvas.height = H;
        hCtx.fillStyle = "#081820";
        hCtx.fillRect(0, 0, W, H);

        hCtx.save();
        hCtx.translate(W / 2, H / 2);
        hCtx.rotate((roll * Math.PI) / 180);
        var py = pitch * 2.6;

        // Sky & ground tint
        hCtx.fillStyle = "rgba(24, 184, 191, 0.14)";
        hCtx.fillRect(-W, -H + py, W * 2, H);
        hCtx.fillStyle = "rgba(163, 17, 53, 0.18)";
        hCtx.fillRect(-W, py, W * 2, H);

        // Horizon line
        hCtx.strokeStyle = "#7CEBB2";
        hCtx.lineWidth = 2.2;
        hCtx.beginPath();
        hCtx.moveTo(-180, py);
        hCtx.lineTo(180, py);
        hCtx.stroke();

        // Pitch ladder
        hCtx.strokeStyle = "rgba(92, 225, 230, 0.72)";
        hCtx.lineWidth = 1.4;
        [-20, -10, 10, 20].forEach(function (deg) {
          var ly = py - deg * 2.6;
          hCtx.beginPath();
          hCtx.moveTo(-54, ly);
          hCtx.lineTo(-18, ly);
          hCtx.moveTo(18, ly);
          hCtx.lineTo(54, ly);
          hCtx.stroke();
        });
        hCtx.restore();

        // Center aircraft reticle
        hCtx.strokeStyle = "#F4C65D";
        hCtx.lineWidth = 2.4;
        hCtx.beginPath();
        hCtx.moveTo(W / 2 - 28, H / 2);
        hCtx.lineTo(W / 2 - 8, H / 2);
        hCtx.lineTo(W / 2, H / 2 + 8);
        hCtx.lineTo(W / 2 + 8, H / 2);
        hCtx.lineTo(W / 2 + 28, H / 2);
        hCtx.stroke();

        // Throttle gauge bar
        hCtx.strokeStyle = "rgba(244, 198, 93, 0.55)";
        hCtx.strokeRect(22, 36, 18, 200);
        var thH = (thr / 100) * 196;
        hCtx.fillStyle = thr > 85 ? "#FF3B5C" : "#5CE1E6";
        hCtx.fillRect(24, 234 - thH, 14, thH);

        hCtx.fillStyle = "#FAF2F5";
        hCtx.font = "bold 11px monospace";
        hCtx.fillText("THR " + thr + "%", 14, 256);
        hCtx.fillText("A_tau(p_t) " + mode, 120, 24);
      }
    }

    [pitchIn, rollIn, thrIn].forEach(function (inp) {
      if (inp) { inp.addEventListener("input", drawHud); }
    });
    var setHud = function (p, r, t) {
      if (pitchIn) { pitchIn.value = String(p); }
      if (rollIn) { rollIn.value = String(r); }
      if (thrIn) { thrIn.value = String(t); }
      drawHud();
    };
    var bLvl = document.getElementById("fgHudLevelBtn");
    var bFlp = document.getElementById("fgHudFlipBtn");
    var bCat = document.getElementById("fgHudCatchBtn");
    if (bLvl) { bLvl.addEventListener("click", function () { setHud(0, 0, 72); }); }
    if (bFlp) { bFlp.addEventListener("click", function () { setHud(-28, 34, 48); }); }
    if (bCat) { bCat.addEventListener("click", function () { setHud(12, -4, 92); }); }
    drawHud();

    // 4. Sandboxes Grid
    var sGrid = document.getElementById("fgSandboxGrid");
    if (sGrid) {
      SANDBOXES.forEach(function (sb) {
        var fig = el("figure", { className: "fg-plate-card" });
        var btn = el("button", { type: "button", className: "fg-plate-trigger", "aria-label": "Inspect " + sb.title });
        btn.appendChild(el("img", { src: sb.src, alt: sb.title, loading: "lazy" }));
        btn.addEventListener("click", function () { openLightbox(sb.src, sb.title, sb.desc); });
        fig.appendChild(btn);
        var cap = el("figcaption", { className: "fg-plate-cap" });
        cap.appendChild(el("span", { className: "fg-kicker" }, sb.tag));
        cap.appendChild(el("h3", null, sb.title));
        cap.appendChild(el("p", null, sb.desc));
        fig.appendChild(cap);
        sGrid.appendChild(fig);
      });
    }

    // 5. Engineering Improvement Dossiers
    var dTabs = document.getElementById("fgDossierTabs");
    var dPanel = document.getElementById("fgDossierPanel");
    var activeDossier = "anthropic";
    function drawDossiers() {
      if (!dTabs || !dPanel) { return; }
      dTabs.textContent = "";
      var cur = DOSSIERS[0];
      DOSSIERS.forEach(function (d) {
        var on = d.key === activeDossier;
        if (on) { cur = d; }
        var btn = el("button", {
          type: "button",
          className: "fg-chip" + (on ? " is-active" : ""),
          role: "tab",
          "aria-selected": on ? "true" : "false"
        }, d.name + " (5)");
        btn.addEventListener("click", function () { activeDossier = d.key; drawDossiers(); });
        dTabs.appendChild(btn);
      });

      dPanel.textContent = "";
      dPanel.appendChild(el("span", { className: "fg-kicker" }, "R2 STRUCTURED DOSSIER · 5 PROPOSALS"));
      dPanel.appendChild(el("h3", null, cur.name + " Engineering Dossier"));
      dPanel.appendChild(el("p", { className: "fg-copy" }, cur.tagline));
      var list = el("div", { className: "fg-dossier-list" });
      cur.specs.forEach(function (sp) {
        var card = el("div", { className: "fg-spec-item" });
        card.appendChild(el("span", { className: "fg-kicker" }, sp.id));
        card.appendChild(el("h4", null, sp.title));
        card.appendChild(el("span", { className: "fg-impact-pill" }, "Target delta: " + sp.impact));
        list.appendChild(card);
      });
      dPanel.appendChild(list);
    }
    drawDossiers();

    // 6. All 31 Specimens Explorer
    var spGrid = document.getElementById("fgSpecGrid");
    var spTabs = document.getElementById("fgSpecTabs");
    var spSearch = document.getElementById("fgSpecSearch");
    var spCount = document.getElementById("fgSpecCount");
    var activeSpCat = "all";
    var SP_CATS = [
      { key: "all", label: "All 31 Specimens" },
      { key: "milestones", label: "Milestones (#30-#31)" },
      { key: "science", label: "Biology & Science (14)" },
      { key: "folios", label: "Archival Folios Metadata (15)" }
    ];

    function drawSpecimens() {
      if (!spGrid || !spTabs) { return; }
      spTabs.textContent = "";
      SP_CATS.forEach(function (c) {
        var on = c.key === activeSpCat;
        var btn = el("button", {
          type: "button",
          className: "fg-chip" + (on ? " is-active" : ""),
          role: "tab",
          "aria-selected": on ? "true" : "false"
        }, c.label);
        btn.addEventListener("click", function () { activeSpCat = c.key; drawSpecimens(); });
        spTabs.appendChild(btn);
      });

      var q = (spSearch ? spSearch.value : "").trim().toLowerCase();
      var shown = SPECIMENS.filter(function (sp) {
        if (activeSpCat !== "all" && sp.cat !== activeSpCat) { return false; }
        if (!q) { return true; }
        return ("specimen #" + sp.n + " " + sp.title + " " + sp.desc).toLowerCase().indexOf(q) !== -1;
      });
      if (spCount) { spCount.textContent = "Showing " + shown.length + " of 31 Fieldglass specimens."; }
      spGrid.textContent = "";
      var frag = document.createDocumentFragment();
      shown.forEach(function (sp) {
        var card = el("article", { className: "fg-spec-item" });
        card.appendChild(el("span", { className: "fg-kicker" }, "SPECIMEN #" + sp.n + " · " + sp.cat.toUpperCase()));
        card.appendChild(el("h4", null, sp.title));
        card.appendChild(el("p", null, sp.desc));
        frag.appendChild(card);
      });
      spGrid.appendChild(frag);
    }
    if (spSearch) { spSearch.addEventListener("input", drawSpecimens); }
    drawSpecimens();

    // 7. Lightbox wiring
    var triggers = document.querySelectorAll("[data-fg-src]");
    for (var i = 0; i < triggers.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          openLightbox(btn.getAttribute("data-fg-src"), btn.getAttribute("data-fg-title") || "Fieldglass Plate", btn.getAttribute("data-fg-cap") || "");
        });
      })(triggers[i]);
    }
    var lbClose = document.getElementById("fgLightboxClose");
    var lb = document.getElementById("fgLightbox");
    if (lbClose) { lbClose.addEventListener("click", closeLightbox); }
    if (lb) { lb.addEventListener("click", function (ev) { if (ev.target === lb) { closeLightbox(); } }); }
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { closeLightbox(); } });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
