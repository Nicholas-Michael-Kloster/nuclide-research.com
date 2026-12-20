/* Nuclide Research v51 - Upgraded Y2K Retro Side-Panel Pop-Up Ad Parodies
 * 100% First-Party, Zero External CDNs, Zero Inline Script/Eval, Zero Sales/Currency,
 * Zero U+2014 Em Dashes, Zero Nested Scrollbars.
 * Bespoke high-craft SVG pixel/vector artwork replacing crude draft shapes.
 */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function makeEl(tag, cls, txt) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt !== undefined && txt !== null) el.textContent = txt;
    return el;
  }

  function clearNode(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function parseSvg(svgMarkup) {
    var doc = new DOMParser().parseFromString(svgMarkup, "image/svg+xml");
    var svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== "svg") {
      return document.createElementNS(SVG_NS, "svg");
    }
    return document.importNode(svg, true);
  }

  /* =========================================================================
     BESPOKE HIGH-CRAFT RETRO SVG ARTWORK (UPGRADED FROM DRAFT FOUNDRY)
     ========================================================================= */

  // 1. Crisp 168-pin PC133 SDRAM DIMM Module + Gold Edge Pins + Silkscreen
  var SVG_RAM_STICK =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 58" width="144" height="58" shape-rendering="crispEdges" role="img" aria-label="PC133 SDRAM memory module">' +
    '<rect x="2" y="4" width="140" height="44" fill="#0d6e35" stroke="#000" stroke-width="2"/>' +
    '<rect x="4" y="6" width="136" height="4" fill="#18a350"/>' +
    '<line x1="6" y1="12" x2="138" y2="12" stroke="#22c55e" stroke-width="1"/>' +
    '<line x1="6" y1="42" x2="138" y2="42" stroke="#073d1d" stroke-width="1"/>' +
    // Mounting notches
    '<rect x="2" y="20" width="4" height="8" fill="#000833"/>' +
    '<rect x="138" y="20" width="4" height="8" fill="#000833"/>' +
    // 6 Matte-Black Silicon Memory ICs with highlights & pins
    '<rect x="10" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="12" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="12" y="20" width="9" height="2" fill="#88ffcc"/>' +
    '<rect x="31" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="33" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="33" y="20" width="9" height="2" fill="#88ffcc"/>' +
    '<rect x="52" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="54" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="54" y="20" width="9" height="2" fill="#88ffcc"/>' +
    '<rect x="75" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="77" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="77" y="20" width="9" height="2" fill="#88ffcc"/>' +
    '<rect x="96" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="98" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="98" y="20" width="9" height="2" fill="#88ffcc"/>' +
    '<rect x="117" y="13" width="17" height="24" fill="#14181f" stroke="#000" stroke-width="1"/>' +
    '<rect x="119" y="15" width="13" height="2" fill="#3a4559"/>' +
    '<rect x="119" y="20" width="9" height="2" fill="#88ffcc"/>' +
    // SMD Capacitors
    '<rect x="28" y="38" width="2" height="3" fill="#eab308"/>' +
    '<rect x="49" y="38" width="2" height="3" fill="#eab308"/>' +
    '<rect x="71" y="38" width="2" height="3" fill="#eab308"/>' +
    '<rect x="93" y="38" width="2" height="3" fill="#eab308"/>' +
    '<rect x="114" y="38" width="2" height="3" fill="#eab308"/>' +
    // Gold 168-pin edge fingers with key slot
    '<rect x="6" y="47" width="60" height="8" fill="#d97706" stroke="#000" stroke-width="1"/>' +
    '<rect x="74" y="47" width="64" height="8" fill="#d97706" stroke="#000" stroke-width="1"/>' +
    '<path d="M9 48v6M13 48v6M17 48v6M21 48v6M25 48v6M29 48v6M33 48v6M37 48v6M41 48v6M45 48v6M49 48v6M53 48v6M57 48v6M61 48v6M77 48v6M81 48v6M85 48v6M89 48v6M93 48v6M97 48v6M101 48v6M105 48v6M109 48v6M113 48v6M117 48v6M121 48v6M125 48v6M129 48v6M133 48v6" stroke="#fde047" stroke-width="2"/>' +
    '</svg>';

  // 1b. Crisp 8-Bit Stepped Retro Pixel Flames
  var SVG_PIXEL_FLAMES =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 44" width="160" height="44" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path fill="#dc2626" d="M0 44V20h8v-8h8v8h8v-14h8v10h8v-6h8v12h8v-16h8v12h8v-8h8v10h8v-14h8v12h8v-6h8v10h8v-12h8v8h8v-10h8v14h8v-8h8v24z"/>' +
    '<path fill="#f97316" d="M0 44V28h10v-6h10v8h10v-10h10v8h10v-6h10v10h10v-12h10v10h10v-8h10v8h10v-10h10v10h10v-6h10v8h10v-8h10v24z"/>' +
    '<path fill="#facc15" d="M0 44V35h14v-5h12v6h14v-7h12v6h14v-5h14v6h14v-7h12v6h14v-5h14v6h14v-5h12v14z"/>' +
    '</svg>';

  // 2. High-Craft 48x48 Shaded 16-Bit Arcade Cyber-Monkey SVG
  var SVG_CYBER_MONKEY =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="84" height="84" shape-rendering="crispEdges" role="img" aria-label="16-bit cyber monkey sprite">' +
    // Antenna & glowing beacon
    '<rect x="23" y="2" width="2" height="6" fill="#00ff66"/>' +
    '<rect x="21" y="0" width="6" height="3" fill="#ffff00"/>' +
    '<rect x="22" y="1" width="4" height="1" fill="#ffffff"/>' +
    // Sculpted Left & Right Ears with 3-tone shading
    '<rect x="3" y="14" width="8" height="12" fill="#5c2c0c"/>' +
    '<rect x="4" y="15" width="6" height="10" fill="#8b4513"/>' +
    '<rect x="5" y="17" width="4" height="6" fill="#f4a460"/>' +
    '<rect x="6" y="18" width="2" height="4" fill="#d97736"/>' +
    '<rect x="37" y="14" width="8" height="12" fill="#5c2c0c"/>' +
    '<rect x="38" y="15" width="6" height="10" fill="#8b4513"/>' +
    '<rect x="39" y="17" width="4" height="6" fill="#f4a460"/>' +
    '<rect x="40" y="18" width="2" height="4" fill="#d97736"/>' +
    // Rounded Head Silhouette + Crown Fur Highlight
    '<rect x="13" y="7" width="22" height="3" fill="#5c2c0c"/>' +
    '<rect x="10" y="9" width="28" height="23" fill="#5c2c0c"/>' +
    '<rect x="12" y="9" width="24" height="21" fill="#8b4513"/>' +
    '<rect x="15" y="9" width="18" height="3" fill="#a85b22"/>' +
    '<rect x="18" y="10" width="12" height="1" fill="#c77636"/>' +
    // Face & Muzzle Mask with Shading
    '<rect x="13" y="20" width="22" height="11" fill="#f4a460"/>' +
    '<rect x="15" y="19" width="18" height="2" fill="#f4a460"/>' +
    '<rect x="14" y="29" width="20" height="2" fill="#d98746"/>' +
    // Nostrils & Cheeky 16-bit Grin
    '<rect x="20" y="22" width="2" height="2" fill="#4a2107"/>' +
    '<rect x="26" y="22" width="2" height="2" fill="#4a2107"/>' +
    '<rect x="16" y="26" width="16" height="3" fill="#2d1303"/>' +
    '<rect x="17" y="26" width="14" height="2" fill="#ffffff"/>' +
    '<rect x="20" y="26" width="1" height="2" fill="#cbd5e1"/>' +
    '<rect x="24" y="26" width="1" height="2" fill="#cbd5e1"/>' +
    '<rect x="28" y="26" width="1" height="2" fill="#cbd5e1"/>' +
    // Neon Y2K Cyber-Visor Shades with Specular Glint
    '<rect x="8" y="13" width="32" height="8" fill="#090d16"/>' +
    '<rect x="9" y="14" width="30" height="6" fill="#1e293b"/>' +
    '<rect x="10" y="14" width="12" height="5" fill="#00e5ff"/>' +
    '<rect x="26" y="14" width="12" height="5" fill="#ff3df0"/>' +
    '<rect x="11" y="15" width="4" height="1" fill="#ffffff"/>' +
    '<rect x="12" y="16" width="2" height="1" fill="#ffffff"/>' +
    '<rect x="27" y="15" width="4" height="1" fill="#ffffff"/>' +
    '<rect x="28" y="16" width="2" height="1" fill="#ffffff"/>' +
    '<rect x="22" y="15" width="4" height="2" fill="#facc15"/>' +
    // Cyber Armor Vest & Shoulders
    '<rect x="13" y="32" width="22" height="13" fill="#0f172a"/>' +
    '<rect x="15" y="33" width="18" height="11" fill="#e11d48"/>' +
    '<rect x="19" y="34" width="10" height="9" fill="#facc15"/>' +
    '<rect x="21" y="36" width="6" height="5" fill="#000080"/>' +
    '<rect x="23" y="37" width="2" height="3" fill="#00ff66"/>' +
    '<rect x="9" y="34" width="4" height="8" fill="#8b4513"/>' +
    '<rect x="35" y="34" width="4" height="8" fill="#8b4513"/>' +
    '</svg>';

  // 3a. Crisp 3D Beveled 1998 Warning Shield Triangle
  var SVG_WIN98_WARN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 26" width="28" height="26" shape-rendering="crispEdges" aria-hidden="true">' +
    '<polygon points="14,1 27,25 1,25" fill="#000000"/>' +
    '<polygon points="14,3 25,24 3,24" fill="#facc15"/>' +
    '<polygon points="14,5 23,23 5,23" fill="#fef08a"/>' +
    '<polygon points="14,6 22,23 14,23" fill="#eab308"/>' +
    '<rect x="13" y="9" width="2" height="8" fill="#000000"/>' +
    '<rect x="13" y="19" width="2" height="3" fill="#000000"/>' +
    '</svg>';

  // 3b. Crisp Phosphor CRT Dual-Ring Radar Sweep
  var SVG_CRT_RADAR =
    '<svg xmlns="http://www.w3.org/2000/svg" class="y2k-radar-svg" viewBox="0 0 76 76" width="74" height="74" role="img" aria-label="CRT phosphor radar sweep">' +
    '<rect x="0" y="0" width="76" height="76" rx="4" fill="#021104"/>' +
    '<circle cx="38" cy="38" r="33" fill="#031c08" stroke="#22c55e" stroke-width="1.6"/>' +
    '<circle cx="38" cy="38" r="22" fill="none" stroke="#15803d" stroke-width="0.9" stroke-dasharray="2 2"/>' +
    '<circle cx="38" cy="38" r="11" fill="none" stroke="#15803d" stroke-width="0.9"/>' +
    '<line x1="5" y1="38" x2="71" y2="38" stroke="#15803d" stroke-width="0.8"/>' +
    '<line x1="38" y1="5" x2="38" y2="71" stroke="#15803d" stroke-width="0.8"/>' +
    '<g class="y2k-radar-hand">' +
    '<path d="M38,38 L38,5 A33,33 0 0,1 67,22 Z" fill="#22c55e" fill-opacity="0.35"/>' +
    '<line x1="38" y1="38" x2="38" y2="5" stroke="#86efac" stroke-width="2"/>' +
    '</g>' +
    '<circle cx="51" cy="22" r="2.6" fill="#ff2244"/>' +
    '<circle cx="24" cy="49" r="2.4" fill="#facc15"/>' +
    '<circle cx="48" cy="52" r="2.2" fill="#ff2244"/>' +
    '<circle cx="38" cy="38" r="2" fill="#86efac"/>' +
    '</svg>';

  // 4. COMPLETELY REDESIGNED High-Detail Retro Cyber-Cranium & Holographic Cortex SVG
  var SVG_CYBER_BRAIN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 96" width="132" height="96" role="img" aria-label="Wireframe cyber cortex diagram">' +
    '<defs>' +
    '<linearGradient id="cbBg" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0%" stop-color="#050b18"/><stop offset="100%" stop-color="#0c1b36"/>' +
    '</linearGradient>' +
    '<linearGradient id="cbBeam1" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0%" stop-color="#ffff00" stop-opacity="0.95"/><stop offset="100%" stop-color="#ff0066" stop-opacity="0.15"/>' +
    '</linearGradient>' +
    '<linearGradient id="cbBeam2" x1="0" y1="0" x2="1" y2="0">' +
    '<stop offset="0%" stop-color="#00f0ff" stop-opacity="0.95"/><stop offset="100%" stop-color="#00ff88" stop-opacity="0.15"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<rect x="0" y="0" width="132" height="96" fill="url(#cbBg)"/>' +
    // Perspective retro grid floor & horizon
    '<line x1="0" y1="68" x2="132" y2="68" stroke="#1e3a5f" stroke-width="1"/>' +
    '<line x1="0" y1="78" x2="132" y2="78" stroke="#1e3a5f" stroke-width="1"/>' +
    '<line x1="0" y1="88" x2="132" y2="88" stroke="#1e3a5f" stroke-width="1"/>' +
    '<line x1="18" y1="68" x2="4" y2="96" stroke="#1e3a5f" stroke-width="0.9"/>' +
    '<line x1="44" y1="68" x2="36" y2="96" stroke="#1e3a5f" stroke-width="0.9"/>' +
    '<line x1="72" y1="68" x2="74" y2="96" stroke="#1e3a5f" stroke-width="0.9"/>' +
    '<line x1="100" y1="68" x2="112" y2="96" stroke="#1e3a5f" stroke-width="0.9"/>' +
    // Sculpted Anatomical Side-Profile Head & Jaw Silhouette
    '<path d="M32,88 L32,68 C21,64 15,52 16,38 C17,20 31,9 49,9 C66,9 77,19 79,34 L84,45 L79,48 L79,57 C79,61 75,63 70,64 L64,65 L60,72 L60,88 Z" fill="#0f2544" stroke="#38bdf8" stroke-width="1.6"/>' +
    // Glowing Multi-Lobe Cortical Gyri & Circuit Pathways
    '<path d="M24,38 C24,25 35,16 49,16 C61,16 70,24 70,34 C70,42 63,48 54,48 C48,48 45,51 40,51 C30,51 24,45 24,38 Z" fill="#173866" stroke="#00f0ff" stroke-width="1.2"/>' +
    '<path d="M29,34 Q36,24 44,30 Q51,21 60,29 Q66,33 63,40" fill="none" stroke="#ff5df9" stroke-width="1.5"/>' +
    '<path d="M30,41 Q40,35 49,42 Q56,45 64,39" fill="none" stroke="#00ff88" stroke-width="1.3"/>' +
    '<path d="M36,24 L42,24 L46,31 L55,31 M34,44 L44,44 L48,38" fill="none" stroke="#7dd3fc" stroke-width="0.9"/>' +
    // Neural PCB Nodes
    '<circle cx="36" cy="24" r="2" fill="#facc15"/>' +
    '<circle cx="55" cy="31" r="2" fill="#00ff88"/>' +
    '<circle cx="44" cy="44" r="2" fill="#ff5df9"/>' +
    '<circle cx="46" cy="31" r="1.8" fill="#ffffff"/>' +
    // Cyber Visor Eye & Layered Holographic Laser Cones
    '<polygon class="y2k-laser-beam" points="73,40 132,12 132,32" fill="url(#cbBeam1)"/>' +
    '<polygon class="y2k-laser-beam" points="73,41 132,34 132,54" fill="url(#cbBeam2)"/>' +
    '<line class="y2k-laser-beam" x1="73" y1="40" x2="132" y2="21" stroke="#ffff00" stroke-width="1.8"/>' +
    '<line class="y2k-laser-beam" x1="73" y1="41" x2="132" y2="44" stroke="#00f0ff" stroke-width="1.6"/>' +
    '<rect x="66" y="36" width="12" height="8" rx="2" fill="#090d16" stroke="#00f0ff" stroke-width="1.2"/>' +
    '<circle cx="73" cy="40" r="2.6" fill="#ffff00"/>' +
    '<circle cx="73" cy="40" r="1.2" fill="#ffffff"/>' +
    // Neck Cyber Collar Trace
    '<path d="M37,72 L55,72 M37,78 L55,78 M46,72 L46,88" stroke="#38bdf8" stroke-width="1.1"/>' +
    '</svg>';

  // 5. COMPLETELY REDESIGNED Mystical Crystal Orb & Brass Astrolabe SVG
  var SVG_CRYSTAL_ORB =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 78" width="90" height="76" role="img" aria-label="Y2K tarot crystal orb">' +
    '<defs>' +
    '<radialGradient id="orbGrad" cx="38%" cy="32%" r="65%">' +
    '<stop offset="0%" stop-color="#a855f7"/><stop offset="45%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#14042e"/>' +
    '</radialGradient>' +
    '</defs>' +
    // Spinning Astrolabe Ring
    '<g class="y2k-orb-ring">' +
    '<circle cx="46" cy="36" r="31" fill="none" stroke="#ffd700" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<circle cx="46" cy="36" r="27" fill="none" stroke="#e879f9" stroke-width="0.7"/>' +
    '<polygon points="46,2 49,9 43,9" fill="#ffd700"/>' +
    '<polygon points="46,70 49,63 43,63" fill="#ffd700"/>' +
    '<polygon points="12,36 19,33 19,39" fill="#00f0ff"/>' +
    '<polygon points="80,36 73,33 73,39" fill="#00f0ff"/>' +
    '</g>' +
    // Crystal Sphere & Nebula Arcs
    '<circle cx="46" cy="36" r="22" fill="url(#orbGrad)" stroke="#f0abfc" stroke-width="1.6"/>' +
    '<path d="M29,42 Q46,26 63,40" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-opacity="0.6"/>' +
    '<ellipse cx="37" cy="24" rx="6" ry="3.5" transform="rotate(-25 37 24)" fill="#ffffff" fill-opacity="0.38"/>' +
    // All-Seeing Crisp Eye
    '<path d="M31,36 Q46,24 61,36 Q46,48 31,36 Z" fill="#fefce8" stroke="#1e1b4b" stroke-width="1.2"/>' +
    '<circle cx="46" cy="36" r="6" fill="#9333ea" stroke="#1e1b4b" stroke-width="0.9"/>' +
    '<circle cx="46" cy="36" r="3.2" fill="#00f0ff"/>' +
    '<circle cx="46" cy="36" r="1.4" fill="#000000"/>' +
    '<circle cx="44" cy="34" r="1.1" fill="#ffffff"/>' +
    // Engraved Stepped Brass Pedestal
    '<path d="M31,58 L61,58 L57,63 L35,63 Z" fill="#ca8a04" stroke="#000" stroke-width="1"/>' +
    '<path d="M25,63 L67,63 L64,71 L28,71 Z" fill="#facc15" stroke="#000" stroke-width="1.2"/>' +
    '<line x1="31" y1="67" x2="61" y2="67" stroke="#854d0e" stroke-width="1.2"/>' +
    '</svg>';

  // 6. COMPLETELY REDESIGNED Holographic CD-ROM & 3.5" Floppy Diskette SVG
  var SVG_HYPER_CD =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 136 82" width="136" height="82" role="img" aria-label="Holographic CD-ROM and 3.5 inch floppy diskette">' +
    // Spinning Holographic CD-ROM
    '<g class="y2k-cd-spin">' +
    '<circle cx="48" cy="41" r="36" fill="#cbd5e1" stroke="#ffffff" stroke-width="2"/>' +
    '<path d="M48,41 L48,6 A35,35 0 0,1 78,23 Z" fill="#38bdf8" fill-opacity="0.72"/>' +
    '<path d="M48,41 L78,23 A35,35 0 0,1 82,50 Z" fill="#f472b6" fill-opacity="0.72"/>' +
    '<path d="M48,41 L82,50 A35,35 0 0,1 58,74 Z" fill="#fde047" fill-opacity="0.72"/>' +
    '<path d="M48,41 L58,74 A35,35 0 0,1 22,63 Z" fill="#4ade80" fill-opacity="0.72"/>' +
    '<path d="M48,41 L22,63 A35,35 0 0,1 14,32 Z" fill="#a855f7" fill-opacity="0.72"/>' +
    '<path d="M48,41 L14,32 A35,35 0 0,1 48,6 Z" fill="#ffffff" fill-opacity="0.65"/>' +
    '<circle cx="48" cy="41" r="28" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.9"/>' +
    '<circle cx="48" cy="41" r="20" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.9"/>' +
    '<circle cx="48" cy="41" r="13" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>' +
    '<circle cx="48" cy="41" r="7" fill="#00134d" stroke="#ffffff" stroke-width="1.5"/>' +
    '</g>' +
    // Crisp 3.5-inch 1.44MB Floppy Diskette Badge (Right side)
    '<g shape-rendering="crispEdges">' +
    '<polygon points="88,24 128,24 132,28 132,74 88,74" fill="#1e3a8a" stroke="#ffffff" stroke-width="1.5"/>' +
    '<rect x="97" y="25" width="24" height="17" fill="#cbd5e1" stroke="#000" stroke-width="1"/>' +
    '<rect x="112" y="28" width="5" height="11" fill="#1e293b"/>' +
    '<rect x="94" y="48" width="32" height="23" fill="#fefce8" stroke="#000" stroke-width="1"/>' +
    '<rect x="94" y="48" width="32" height="5" fill="#dc2626"/>' +
    '<line x1="97" y1="58" x2="123" y2="58" stroke="#1e3a8a" stroke-width="1.5"/>' +
    '<line x1="97" y1="63" x2="119" y2="63" stroke="#1e3a8a" stroke-width="1.5"/>' +
    '<line x1="97" y1="68" x2="114" y2="68" stroke="#1e3a8a" stroke-width="1.5"/>' +
    '</g>' +
    '</svg>';

  /* =========================================================================
     INTERACTIVE AD UNIT BUILDERS (100% CSP-CLEAN DOM, ZERO INLINE STYLE/EVAL)
     ========================================================================= */

  function buildRamAd() {
    var root = makeEl("div", "y2k-ad y2k-ram");

    var tape = makeEl("div", "y2k-ram-tape");
    tape.appendChild(makeEl("span", "", "HARDWARE ALERT"));
    root.appendChild(tape);

    var alertBar = makeEl("div", "y2k-ram-alert", "MEMORY CRITICAL: 99.7% FULL!!");
    root.appendChild(alertBar);

    var hero = makeEl("div", "y2k-ram-hero");
    hero.appendChild(makeEl("div", "y2k-ram-h1", "DOWNLOAD MORE RAM!!"));
    hero.appendChild(makeEl("div", "y2k-ram-ver", "v4.2 TURBO | PC133 / GEM"));
    root.appendChild(hero);

    var stickWrap = makeEl("div", "y2k-svg-stage");
    stickWrap.appendChild(parseSvg(SVG_RAM_STICK));
    root.appendChild(stickWrap);

    var ledBox = makeEl("div", "y2k-ram-ledbox");
    var ledHdr = makeEl("div", "y2k-ram-ledhdr");
    ledHdr.appendChild(makeEl("span", "", "BUS_LOAD:"));
    var pctLbl = makeEl("span", "", "99.7%");
    ledHdr.appendChild(pctLbl);
    ledBox.appendChild(ledHdr);
    var ledBars = makeEl("div", "y2k-ram-leds");
    for (var i = 0; i < 10; i += 1) {
      var cls = i < 3 ? "y2k-led on-g" : (i < 6 ? "y2k-led on-y" : "y2k-led on-r");
      ledBars.appendChild(makeEl("div", cls));
    }
    ledBox.appendChild(ledBars);
    root.appendChild(ledBox);

    var chkPanel = makeEl("div", "y2k-ram-chks");
    chkPanel.appendChild(makeEl("div", "y2k-ram-chkhdr", "SELECT FREE UPGRADES:"));
    var opts = ["+512MB PC133 SDRAM", "3DFX VOODOO BOOST", "OVERCLOCK 9,000 MHz"];
    for (var c = 0; c < opts.length; c += 1) {
      var lbl = makeEl("label", "y2k-ram-chkrow");
      var inp = document.createElement("input");
      inp.type = "checkbox";
      inp.checked = true;
      lbl.appendChild(inp);
      lbl.appendChild(document.createTextNode(" " + opts[c]));
      chkPanel.appendChild(lbl);
    }
    root.appendChild(chkPanel);

    var zone = makeEl("div", "y2k-ram-zone");
    var btn = makeEl("button", "y2k-ram-btn", "INJECT RAM NOW >>");
    btn.type = "button";
    zone.appendChild(btn);

    var prog = makeEl("div", "y2k-ram-prog");
    var progTitle = makeEl("div", "y2k-ram-progtitle", "READY: CLICK TO INJECT");
    var progTrack = makeEl("div", "y2k-ram-track");
    progTrack.appendChild(makeEl("div", "y2k-prog-blk"));
    progTrack.appendChild(makeEl("div", "y2k-prog-blk"));
    prog.appendChild(progTitle);
    prog.appendChild(progTrack);
    zone.appendChild(prog);
    root.appendChild(zone);

    var foot = makeEl("div", "y2k-ram-flames");
    foot.appendChild(parseSvg(SVG_PIXEL_FLAMES));
    foot.appendChild(makeEl("div", "y2k-ram-fine", "*Requires 1.44MB Floppy Swap"));
    root.appendChild(foot);

    var timer = null;
    btn.addEventListener("click", function () {
      if (timer) window.clearInterval(timer);
      var pct = 0;
      clearNode(progTrack);
      btn.textContent = "INJECTING...";
      progTitle.textContent = "MEGABYTES.EXE LOADING...";
      timer = window.setInterval(function () {
        pct += 35;
        if (pct <= 420) {
          progTrack.appendChild(makeEl("div", pct > 140 ? "y2k-prog-blk is-hot" : "y2k-prog-blk"));
          progTitle.textContent = "INJECTING RAM: " + pct + "%";
          pctLbl.textContent = pct + "%";
        } else {
          window.clearInterval(timer);
          timer = null;
          progTitle.textContent = "420% TURBO ACHIEVED!!";
          alertBar.textContent = "9,000 MHz OVERCLOCK LOCKED!";
          btn.textContent = "MORE RAM!! (+512MB)";
        }
      }, 95);
    });

    return root;
  }

  function buildMonkeyAd() {
    var root = makeEl("div", "y2k-ad y2k-mk");

    var top = makeEl("div", "y2k-mk-top");
    top.appendChild(makeEl("div", "y2k-mk-vis", "#000,999,999"));
    top.appendChild(makeEl("div", "y2k-mk-head", "ZAP THE CYBER-MONKEY!"));
    root.appendChild(top);

    var marq = makeEl("div", "y2k-mk-marq");
    marq.appendChild(
      makeEl("div", "y2k-mk-marq-trk", "CONGRATULATIONS!! ZAP THE MONKEY TO WIN A TRANSLUCENT BONDI-BLUE PAGER (JPEG)!!  *  INSTANT WINNER!!  ")
    );
    root.appendChild(marq);

    var score = makeEl("div", "y2k-mk-score", "ZAPS: 0 | PRIZE: UNCLAIMED");
    root.appendChild(score);

    var arena = makeEl("div", "y2k-mk-arena");
    var spriteBtn = makeEl("button", "y2k-mk-sprite pos-0");
    spriteBtn.type = "button";
    spriteBtn.setAttribute("aria-label", "Zap the Cyber Monkey");
    spriteBtn.appendChild(parseSvg(SVG_CYBER_MONKEY));
    arena.appendChild(spriteBtn);

    var prizeBox = makeEl("div", "y2k-mk-prize");
    prizeBox.hidden = true;
    var pBar = makeEl("div", "y2k-mk-pbar");
    pBar.appendChild(makeEl("span", "", "PRIZE_CLAIM.EXE"));
    pBar.appendChild(makeEl("span", "", "[OK]"));
    var pTxt = makeEl("div", "", "WON: 1x UNREGISTERED WINRAR TRIAL!");
    prizeBox.appendChild(pBar);
    prizeBox.appendChild(pTxt);
    arena.appendChild(prizeBox);
    root.appendChild(arena);

    var foot = makeEl("div", "y2k-mk-foot");
    var cta = makeEl("div", "y2k-mk-cta", "CLICK MONKEY TO ZAP!");
    foot.appendChild(cta);
    foot.appendChild(makeEl("div", "y2k-mk-sub", "Odds of winning pager: 1 in 4,294,967,295"));
    root.appendChild(foot);

    var zaps = 0;
    var posIdx = 0;
    var posClasses = ["pos-0", "pos-1", "pos-2", "pos-3", "pos-4", "pos-5"];
    var prizes = [
      "WON: 1x UNREGISTERED WINRAR TRIAL!",
      "WON: TRANSLUCENT BONDI-BLUE PAGER (JPEG)!",
      "WON: 14MB REALPLAYER BUFFERING LOOP!",
      "MONKEY OVERLORD PROMOTED YOU TO VIP!"
    ];

    function hop() {
      spriteBtn.classList.remove(posClasses[posIdx]);
      posIdx = (posIdx + 1 + Math.floor(Math.random() * 4)) % posClasses.length;
      spriteBtn.classList.add(posClasses[posIdx]);
    }

    var hopTimer = window.setInterval(function () {
      if (!document.body.contains(root)) {
        window.clearInterval(hopTimer);
        return;
      }
      hop();
    }, 1150);

    spriteBtn.addEventListener("click", function () {
      zaps += 1;
      spriteBtn.classList.add("is-zapped");
      window.setTimeout(function () {
        spriteBtn.classList.remove("is-zapped");
      }, 200);
      score.textContent = "ZAPS: " + zaps + " | PRIZE: UNLOCKED!";
      prizeBox.hidden = false;
      pTxt.textContent = prizes[(zaps - 1) % prizes.length];
      cta.textContent = "ZAPPED x" + zaps + "! KEEP ZAPPING!";
      hop();
    });

    return root;
  }

  function buildWin98Ad() {
    var root = makeEl("div", "y2k-ad y2k-w98");

    function makeDialog(titleTxt, bodyTxt, extraCls, isRed) {
      var w = makeEl("div", "y2k-w98-win " + extraCls);
      var bar = makeEl("div", "y2k-w98-tbar");
      var lbl = makeEl("span", "", titleTxt);
      var xbtn = makeEl("button", "y2k-w98-x", "X");
      xbtn.type = "button";
      xbtn.addEventListener("click", function () {
        lbl.textContent = "NICE TRY.EXE";
        w.classList.remove("is-shake");
        void w.offsetWidth;
        w.classList.add("is-shake");
      });
      bar.appendChild(lbl);
      bar.appendChild(xbtn);
      w.appendChild(bar);
      if (bodyTxt) {
        w.appendChild(makeEl("div", isRed ? "y2k-w98-mini is-red" : "y2k-w98-mini", bodyTxt));
      }
      return { win: w, titleEl: lbl };
    }

    root.appendChild(makeDialog("KERNEL32.DLL", "Illegal Vibe Operation at 0x00F9", "y2k-c1", false).win);
    root.appendChild(makeDialog("COOKIE_DAEMON.EXE", "CRITICAL HAUNTING DETECTED!", "y2k-c2", true).win);

    var main = makeDialog("SYSTEM VIBE ALERT", "", "y2k-c3", false);
    var body = makeEl("div", "y2k-w98-body");

    var warnRow = makeEl("div", "y2k-w98-warn");
    warnRow.appendChild(parseSvg(SVG_WIN98_WARN));
    warnRow.appendChild(makeEl("div", "", "WARNING: 47 ROGUE COOKIES & 3 HAUNTED DLLs!"));
    body.appendChild(warnRow);

    var radarBox = makeEl("div", "y2k-w98-radar");
    var sectorLbl = makeEl("div", "", "SCAN: ENTROPY SECTOR 7G");
    var soulLbl = makeEl("div", "", "SOUL FRAGMENTATION: 88%");
    radarBox.appendChild(sectorLbl);
    radarBox.appendChild(parseSvg(SVG_CRT_RADAR));
    radarBox.appendChild(soulLbl);
    body.appendChild(radarBox);

    var stack = makeEl("div", "y2k-tb-stack");
    stack.appendChild(makeEl("div", "y2k-cursed-tb tb-0", "BonziSearch [Go!]"));
    body.appendChild(stack);

    var btnRow = makeEl("div", "y2k-w98-btns");
    var defragBtn = makeEl("button", "y2k-w98-btn", "[ DEFRAG SOUL ]");
    defragBtn.type = "button";
    var tbBtn = makeEl("button", "y2k-w98-btn is-hot", "[ +14 TOOLBARS ]");
    tbBtn.type = "button";
    btnRow.appendChild(defragBtn);
    btnRow.appendChild(tbBtn);

    main.win.appendChild(body);
    main.win.appendChild(btnRow);
    root.appendChild(main.win);

    var taskbar = makeEl("div", "y2k-w98-taskbar");
    taskbar.appendChild(makeEl("span", "y2k-w98-start", "Start"));
    taskbar.appendChild(makeEl("span", "", "19:99 PM"));
    root.appendChild(taskbar);

    defragBtn.addEventListener("click", function () {
      soulLbl.textContent = "DEFRAGGING CLUSTERS...";
      window.setTimeout(function () {
        soulLbl.textContent = "SOUL OPTIMIZED (0% BAD)";
        sectorLbl.textContent = "VIBES: CERTIFIED PURE";
      }, 480);
    });

    var tbNames = [
      ["tb-1", "CursorMania! [Sparkle]"],
      ["tb-2", "WeatherBug 99: 72F"],
      ["tb-3", "SmileyCentral [1,000+]"],
      ["tb-4", "HotBar Skin: Alien"],
      ["tb-5", "FrogFind MP3z [DL]"],
      ["tb-0", "AskJeeves Helper Bar"]
    ];
    var tbIdx = 0;
    tbBtn.addEventListener("click", function () {
      var item = tbNames[tbIdx % tbNames.length];
      tbIdx += 1;
      stack.insertBefore(makeEl("div", "y2k-cursed-tb " + item[0], item[1]), stack.firstChild);
      while (stack.children.length > 5) stack.removeChild(stack.lastChild);
      main.titleEl.textContent = "TOOLBARS: " + (tbIdx + 1);
    });

    return root;
  }

  function buildHexAd() {
    var root = makeEl("div", "y2k-ad y2k-hex");

    var top = makeEl("div", "");
    top.appendChild(makeEl("div", "y2k-hex-pill", "SHOCKING REPORT"));
    top.appendChild(makeEl("div", "y2k-hex-head", "SYSADMINS HATE HIM!!"));
    top.appendChild(makeEl("div", "y2k-hex-sub", "LOCAL MAN DECOMPILES REALITY USING 1 WEIRD HEX EDITOR TRICK!"));
    root.appendChild(top);

    var bCard = makeEl("div", "y2k-hex-brain");
    bCard.appendChild(makeEl("div", "y2k-hex-blbl", "BEFORE: 56K BRAIN"));
    bCard.appendChild(parseSvg(SVG_CYBER_BRAIN));
    bCard.appendChild(makeEl("div", "y2k-hex-albl", "AFTER: T1 GALAXY CORTEX"));
    root.appendChild(bCard);

    var qBox = makeEl("div", "y2k-hex-quote");
    qBox.appendChild(makeEl("div", "", "\"My baud rate tripled in 4 minutes!\""));
    qBox.appendChild(makeEl("div", "y2k-hex-attr", "- Kevin, 2001"));
    root.appendChild(qBox);

    var opBox = makeEl("div", "y2k-hex-op", "[LOCKED OPCODE] CLICK BELOW TO PEEK");
    root.appendChild(opBox);

    var foot = makeEl("div", "");
    var btn = makeEl("button", "y2k-hex-btn", "REVEAL FORBIDDEN OPCODES >>>");
    btn.type = "button";
    foot.appendChild(btn);
    foot.appendChild(makeEl("div", "y2k-hex-foot", "CLIP & SAVE THIS BANNER"));
    root.appendChild(foot);

    var dumps = [
      "0xCAFEBABE // BIG_RAM_ENERGY",
      "0xDEADBEEF // BYPASS_DIALUP_CAP",
      "0x1337C0DE // UNLOCK_T3_CORTEX",
      "0x00FF00FF // INFINITE_SHAREWARE",
      "JMP 0x1999 // ZERO_PING_NIRVANA"
    ];
    var idx = 0;
    btn.addEventListener("click", function () {
      opBox.textContent = dumps[idx % dumps.length];
      opBox.classList.toggle("is-alt", idx % 2 === 1);
      idx += 1;
    });

    return root;
  }

  function buildTarotPlusCdAd() {
    var stack = makeEl("div", "y2k-ad y2k-dual");

    // Top Half (288px): Madame Zora's Y2K Bug Tarot
    var zora = makeEl("div", "y2k-zora");
    var zHdr = makeEl("div", "y2k-zora-hdr");
    zHdr.appendChild(makeEl("div", "y2k-zora-title", "MADAME ZORA'S Y2K BUG TAROT"));
    zHdr.appendChild(makeEl("div", "y2k-zora-sub", "WILL YOUR HDD SURVIVE 2000?"));
    zora.appendChild(zHdr);

    var orbStage = makeEl("div", "y2k-svg-stage");
    orbStage.appendChild(parseSvg(SVG_CRYSTAL_ORB));
    zora.appendChild(orbStage);

    var sel = document.createElement("select");
    sel.className = "y2k-zora-sel";
    sel.setAttribute("aria-label", "Select vintage OS sign");
    var signs = [
      ["win95", "OS Sign: Win95 OSR2"],
      ["gem3", "OS Sign: DRI GEM/3 1986"],
      ["redhat", "OS Sign: RedHat 6.0"],
      ["amiga", "OS Sign: AmigaOS 3.5"],
      ["beos", "OS Sign: BeOS R4.5"]
    ];
    for (var s = 0; s < signs.length; s += 1) {
      var o = document.createElement("option");
      o.value = signs[s][0];
      o.textContent = signs[s][1];
      sel.appendChild(o);
    }
    zora.appendChild(sel);

    var orbBtn = makeEl("button", "y2k-zora-btn", "CONSULT THE ORB");
    orbBtn.type = "button";
    zora.appendChild(orbBtn);

    var out = makeEl("div", "y2k-zora-out", "Select thy OS Sign & gaze into the Millennium Orb...");
    zora.appendChild(out);

    var readings = {
      win95: "12/31/99: Clock rolls to 1900. Clippy rules FAT32.",
      gem3: "GEM AES/VDI 1986: 1-bit pixel immunity to Y2K.",
      redhat: "Kernel 2.2 laughs at 2-digit years. Beware RPM hell.",
      amiga: "GURU MEDITATION #1999: Copper chip ascends unscathed.",
      beos: "Multithreaded bliss! Pure 60fps media harmony."
    };
    orbBtn.addEventListener("click", function () {
      out.textContent = "CHANNELING RTC BIOS...";
      var k = sel.value;
      window.setTimeout(function () {
        out.textContent = readings[k] || readings.win95;
      }, 240);
    });
    stack.appendChild(zora);

    // Bottom Half (288px): Free* 9,000 Hrs Hyper-Net CD-ROM
    var cd = makeEl("div", "y2k-cd");
    var cdHdr = makeEl("div", "y2k-cd-hdr");
    cdHdr.appendChild(makeEl("div", "y2k-cd-big", "FREE* 9,000 HRS"));
    cdHdr.appendChild(makeEl("div", "y2k-cd-sub", "HYPER-NET 2000 CD-ROM!!"));
    cd.appendChild(cdHdr);

    var cdStage = makeEl("div", "y2k-svg-stage");
    cdStage.appendChild(parseSvg(SVG_HYPER_CD));
    cd.appendChild(cdStage);

    var stamp = makeEl("div", "y2k-cd-stamp", "SHIPPED VIA CARRIER PIGEON! (ETA: Q4 1999)");
    stamp.hidden = true;
    cd.appendChild(stamp);

    var mailBtn = makeEl("button", "y2k-cd-btn", "MAIL ME MY DISC!");
    mailBtn.type = "button";
    mailBtn.addEventListener("click", function () {
      stamp.hidden = false;
      mailBtn.textContent = "PIGEON EN ROUTE!!";
    });
    cd.appendChild(mailBtn);
    cd.appendChild(makeEl("div", "y2k-cd-fine", "*999 Floppies/min dial-up tax applies after min 1."));
    stack.appendChild(cd);

    return stack;
  }

  // 7. UPGRADED Detailed 16-Bit Vintage Mainframes (Sun SPARC-20, Cray-2 Liquid Tower, IBM AS/400)
  var SVG_MAINFRAME_SUN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 104" width="116" height="104" shape-rendering="crispEdges" role="img" aria-label="Sun SPARCstation 20 workstation">' +
    // CRT Monitor Shell (Beige 1994 Industrial Design)
    '<rect x="20" y="6" width="76" height="58" fill="#d6d0c0" stroke="#000" stroke-width="2"/>' +
    '<rect x="22" y="8" width="72" height="4" fill="#ebe6d8"/>' +
    '<rect x="28" y="14" width="60" height="40" fill="#10253a" stroke="#475569" stroke-width="2"/>' +
    // Phosphor Solaris Terminal Lines
    '<rect x="33" y="20" width="24" height="3" fill="#00ffcc"/>' +
    '<rect x="33" y="26" width="42" height="2" fill="#38bdf8"/>' +
    '<rect x="33" y="31" width="34" height="2" fill="#ff66cc"/>' +
    '<rect x="33" y="36" width="46" height="2" fill="#00ff66"/>' +
    '<rect x="33" y="42" width="10" height="5" fill="#ffff00"/>' +
    // Sun Badge & Monitor Stand
    '<rect x="52" y="56" width="12" height="4" fill="#6d28d9"/>' +
    '<rect x="44" y="64" width="28" height="6" fill="#9e9888" stroke="#000"/>' +
    // Pizza-Box Chassis
    '<rect x="8" y="70" width="100" height="26" fill="#cfc9b8" stroke="#000" stroke-width="2"/>' +
    '<rect x="10" y="72" width="96" height="3" fill="#ebe6d8"/>' +
    '<rect x="15" y="78" width="28" height="5" fill="#334155" stroke="#000"/>' +
    '<rect x="18" y="80" width="14" height="1" fill="#000"/>' +
    '<rect x="48" y="78" width="24" height="10" fill="#64748b" stroke="#000"/>' +
    '<rect x="82" y="79" width="6" height="4" fill="#00ff66"/>' +
    '<rect x="92" y="79" width="6" height="4" fill="#facc15"/>' +
    '<line x1="15" y1="88" x2="43" y2="88" stroke="#64748b" stroke-width="2"/>' +
    '<line x1="15" y1="91" x2="43" y2="91" stroke="#64748b" stroke-width="2"/>' +
    '</svg>';

  var SVG_MAINFRAME_CRAY =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 104" width="116" height="104" shape-rendering="crispEdges" role="img" aria-label="Cray-2 liquid cooled supercomputer">' +
    // Fluorinert Bubble Coolant Columns
    '<rect x="14" y="24" width="14" height="58" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.5"/>' +
    '<rect x="88" y="24" width="14" height="58" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.5"/>' +
    '<rect x="18" y="34" width="4" height="4" fill="#ffffff"/>' +
    '<rect x="21" y="54" width="3" height="3" fill="#bae6fd"/>' +
    '<rect x="18" y="68" width="4" height="4" fill="#ffffff"/>' +
    '<rect x="92" y="30" width="4" height="4" fill="#ffffff"/>' +
    '<rect x="95" y="48" width="3" height="3" fill="#bae6fd"/>' +
    '<rect x="92" y="66" width="4" height="4" fill="#ffffff"/>' +
    // Iconic Crimson C-Chassis Tower
    '<rect x="28" y="10" width="60" height="72" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>' +
    '<rect x="30" y="12" width="56" height="6" fill="#f87171"/>' +
    // 4 Vertical Module Bays
    '<rect x="34" y="22" width="10" height="54" fill="#1f050a" stroke="#fb7185"/>' +
    '<rect x="47" y="22" width="10" height="54" fill="#1f050a" stroke="#fb7185"/>' +
    '<rect x="60" y="22" width="10" height="54" fill="#1f050a" stroke="#fb7185"/>' +
    '<rect x="73" y="22" width="10" height="54" fill="#1f050a" stroke="#fb7185"/>' +
    // Blinking Vector Processor LEDs
    '<rect x="37" y="27" width="4" height="3" fill="#ffff00"/>' +
    '<rect x="50" y="34" width="4" height="3" fill="#00ff66"/>' +
    '<rect x="63" y="42" width="4" height="3" fill="#00f0ff"/>' +
    '<rect x="76" y="30" width="4" height="3" fill="#ff5df9"/>' +
    // Iconic Circular Bench Pedestal
    '<rect x="10" y="82" width="96" height="14" fill="#991b1b" stroke="#ffffff" stroke-width="1.5"/>' +
    '<rect x="16" y="85" width="84" height="4" fill="#fca5a5"/>' +
    '</svg>';

  var SVG_MAINFRAME_AS400 =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 104" width="116" height="104" shape-rendering="crispEdges" role="img" aria-label="IBM AS/400 midrange tower">' +
    // Classic 9406 Dark Slate Tower with Top Fin Louvers
    '<rect x="24" y="6" width="68" height="90" fill="#1e2430" stroke="#94a3b8" stroke-width="2"/>' +
    '<rect x="26" y="8" width="64" height="8" fill="#334155"/>' +
    // Top Operator Panel + Green Status LCD + Keylock
    '<rect x="32" y="20" width="52" height="18" fill="#090d14" stroke="#64748b"/>' +
    '<rect x="36" y="24" width="22" height="9" fill="#052e16" stroke="#22c55e"/>' +
    '<rect x="39" y="27" width="14" height="3" fill="#4ade80"/>' +
    '<rect x="64" y="25" width="6" height="6" fill="#eab308"/>' +
    '<rect x="74" y="25" width="6" height="6" fill="#ef4444"/>' +
    // Tape Drive & Twinax Bay
    '<rect x="32" y="42" width="52" height="14" fill="#0f172a" stroke="#475569"/>' +
    '<rect x="36" y="46" width="32" height="5" fill="#000"/>' +
    '<rect x="72" y="46" width="8" height="5" fill="#00ff66"/>' +
    // Iconic Front Horizontal Slats
    '<rect x="32" y="61" width="52" height="5" fill="#475569"/>' +
    '<rect x="32" y="69" width="52" height="5" fill="#475569"/>' +
    '<rect x="32" y="77" width="52" height="5" fill="#475569"/>' +
    '<rect x="32" y="85" width="52" height="5" fill="#475569"/>' +
    '</svg>';

  // 8. UPGRADED 64x96 Shaded Purple Shareware Pal-Buddy Gorilla SVG (Toggleable Ribs vs Belly)
  var SVG_PAL_BUDDY =
    '<svg xmlns="http://www.w3.org/2000/svg" class="y2k-pb-svg" viewBox="0 0 64 98" width="112" height="172" shape-rendering="crispEdges" role="img" aria-label="Retro purple shareware desktop buddy">' +
    '<rect x="2" y="26" width="9" height="2" fill="#00f0ff"/>' +
    '<rect x="52" y="60" width="10" height="2" fill="#ff5df9"/>' +
    // Crown Tuft & Sculpted Ears
    '<rect x="28" y="2" width="3" height="6" fill="#a855f7"/>' +
    '<rect x="33" y="1" width="3" height="7" fill="#d8b4fe"/>' +
    '<rect x="11" y="15" width="6" height="10" fill="#581c87"/>' +
    '<rect x="12" y="17" width="4" height="6" fill="#e9d5ff"/>' +
    '<rect x="47" y="15" width="6" height="10" fill="#581c87"/>' +
    '<rect x="48" y="17" width="4" height="6" fill="#e9d5ff"/>' +
    // Shaded Head
    '<rect x="16" y="7" width="32" height="28" fill="#581c87"/>' +
    '<rect x="18" y="8" width="28" height="26" fill="#9333ea"/>' +
    '<rect x="21" y="9" width="22" height="3" fill="#a855f7"/>' +
    // Big Glassy Shareware Eyes + Tears
    '<rect x="20" y="13" width="10" height="10" fill="#ffffff"/>' +
    '<rect x="34" y="13" width="10" height="10" fill="#ffffff"/>' +
    '<rect x="23" y="15" width="6" height="7" fill="#090d16"/>' +
    '<rect x="37" y="15" width="6" height="7" fill="#090d16"/>' +
    '<rect x="24" y="16" width="2" height="2" fill="#ffffff"/>' +
    '<rect x="38" y="16" width="2" height="2" fill="#ffffff"/>' +
    '<rect x="21" y="23" width="3" height="2" fill="#38bdf8"/>' +
    '<rect x="40" y="23" width="3" height="2" fill="#38bdf8"/>' +
    // Muzzle & Grin
    '<rect x="20" y="24" width="24" height="10" fill="#e9d5ff"/>' +
    '<rect x="28" y="25" width="2" height="2" fill="#4c1d95"/>' +
    '<rect x="34" y="25" width="2" height="2" fill="#4c1d95"/>' +
    '<rect x="25" y="30" width="14" height="2" fill="#4c1d95"/>' +
    // Torso + Silk Tie
    '<rect x="18" y="35" width="28" height="37" fill="#6b21a8"/>' +
    '<rect x="29" y="35" width="6" height="3" fill="#facc15"/>' +
    '<rect x="30" y="38" width="4" height="9" fill="#ef4444"/>' +
    // Gaunt Ribs Group (Default)
    '<g class="y2k-pb-ribs">' +
    '<rect x="21" y="48" width="8" height="2" fill="#f3e8ff"/>' +
    '<rect x="35" y="48" width="8" height="2" fill="#f3e8ff"/>' +
    '<rect x="21" y="53" width="8" height="2" fill="#f3e8ff"/>' +
    '<rect x="35" y="53" width="8" height="2" fill="#f3e8ff"/>' +
    '<rect x="22" y="58" width="7" height="2" fill="#f3e8ff"/>' +
    '<rect x="35" y="58" width="7" height="2" fill="#f3e8ff"/>' +
    '</g>' +
    // Plump Belly Group (Shown when fed!)
    '<g class="y2k-pb-belly">' +
    '<rect x="14" y="45" width="36" height="26" fill="#9333ea"/>' +
    '<rect x="18" y="48" width="28" height="20" fill="#e9d5ff"/>' +
    '<rect x="31" y="59" width="3" height="3" fill="#6b21a8"/>' +
    '</g>' +
    // Arms & Legs
    '<rect x="10" y="37" width="8" height="31" fill="#7e22ce"/>' +
    '<rect x="46" y="37" width="8" height="31" fill="#7e22ce"/>' +
    '<rect x="9" y="68" width="9" height="6" fill="#e9d5ff"/>' +
    '<rect x="46" y="68" width="9" height="6" fill="#e9d5ff"/>' +
    '<rect x="20" y="72" width="9" height="18" fill="#581c87"/>' +
    '<rect x="35" y="72" width="9" height="18" fill="#581c87"/>' +
    '<rect x="16" y="90" width="14" height="6" fill="#e9d5ff"/>' +
    '<rect x="34" y="90" width="14" height="6" fill="#e9d5ff"/>' +
    '</svg>';

  // 9. UPGRADED Exposed Metallic 40GB IDE Platter, Gold Actuator Arm & Sparks SVG
  var SVG_IDE_PLATTER =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 146" width="132" height="146" role="img" aria-label="Exposed 40GB IDE hard drive platter">' +
    '<rect x="3" y="3" width="126" height="140" rx="5" fill="#1e242c" stroke="#94a3b8" stroke-width="2"/>' +
    '<circle cx="11" cy="11" r="3.5" fill="#cbd5e1"/><circle cx="121" cy="11" r="3.5" fill="#cbd5e1"/>' +
    '<circle cx="11" cy="135" r="3.5" fill="#cbd5e1"/><circle cx="121" cy="135" r="3.5" fill="#cbd5e1"/>' +
    '<g class="y2k-platter-disc">' +
    '<circle cx="66" cy="64" r="50" fill="#cbd5e1" stroke="#ffffff" stroke-width="1.8"/>' +
    '<path d="M66,64 L66,14 A50,50 0 0,1 108,37 Z" fill="#ffffff" fill-opacity="0.6"/>' +
    '<path d="M66,64 L66,114 A50,50 0 0,1 24,91 Z" fill="#ffffff" fill-opacity="0.45"/>' +
    '<circle cx="66" cy="64" r="36" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="6 4"/>' +
    '<circle cx="66" cy="64" r="24" fill="none" stroke="#94a3b8" stroke-width="0.9"/>' +
    '<circle cx="66" cy="64" r="14" fill="#334155" stroke="#ffffff" stroke-width="2"/>' +
    '<circle cx="66" cy="64" r="5" fill="#94a3b8"/>' +
    '</g>' +
    '<circle cx="28" cy="122" r="11" fill="#64748b" stroke="#000" stroke-width="1.5"/>' +
    '<polygon points="26,116 34,122 78,66 73,63" fill="#f59e0b" stroke="#000" stroke-width="1.2"/>' +
    '<rect x="72" y="61" width="7" height="5" fill="#ef4444"/>' +
    '<g class="y2k-ide-sparks">' +
    '<line x1="76" y1="63" x2="98" y2="46" stroke="#ffff00" stroke-width="2"/>' +
    '<line x1="76" y1="63" x2="104" y2="66" stroke="#ff3300" stroke-width="2"/>' +
    '<line x1="76" y1="63" x2="90" y2="85" stroke="#ffffff" stroke-width="1.8"/>' +
    '<rect x="98" y="44" width="4" height="4" fill="#ffff00"/>' +
    '<rect x="103" y="65" width="4" height="4" fill="#ff3300"/>' +
    '</g>' +
    '</svg>';

  // 10. UPGRADED Mil-Spec 3.5" Floppy Diskette Vault SVG
  var SVG_FLOPPY_VAULT =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" shape-rendering="crispEdges" role="img" aria-label="Mil-Spec 1.44MB 3.5-inch floppy diskette">' +
    '<polygon points="6,4 82,4 90,12 90,92 6,92" fill="#1d4ed8" stroke="#000" stroke-width="2"/>' +
    '<rect x="24" y="4" width="46" height="32" fill="#cbd5e1" stroke="#000" stroke-width="1.5"/>' +
    '<rect x="26" y="6" width="6" height="28" fill="#f8fafc"/>' +
    '<rect x="52" y="8" width="11" height="24" fill="#1d4ed8" stroke="#000"/>' +
    '<rect x="16" y="44" width="64" height="44" fill="#fefce8" stroke="#000" stroke-width="1.5"/>' +
    '<rect x="16" y="44" width="64" height="10" fill="#dc2626"/>' +
    '<line x1="20" y1="61" x2="76" y2="61" stroke="#64748b" stroke-width="1.5"/>' +
    '<line x1="20" y1="70" x2="76" y2="70" stroke="#64748b" stroke-width="1.5"/>' +
    '<line x1="20" y1="79" x2="64" y2="79" stroke="#64748b" stroke-width="1.5"/>' +
    '<rect x="9" y="78" width="6" height="10" fill="#000000"/>' +
    '<rect class="y2k-fv-tab" x="9" y="83" width="6" height="5" fill="#ff3300"/>' +
    '</svg>';

  // 11. UPGRADED 1966 Mainframe Holographic Brain SVG for Dr. ELIZA.EXE
  var SVG_ELIZA_BRAIN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 58" width="100" height="58" role="img" aria-label="1966 wireframe mainframe brain">' +
    '<rect x="0" y="0" width="100" height="58" fill="#021406"/>' +
    '<g class="y2k-eliza-spin">' +
    '<ellipse cx="50" cy="29" rx="34" ry="22" fill="none" stroke="#00ff66" stroke-width="1.5"/>' +
    '<ellipse cx="50" cy="29" rx="20" ry="22" fill="none" stroke="#16a34a" stroke-width="1"/>' +
    '<ellipse cx="50" cy="29" rx="34" ry="10" fill="none" stroke="#16a34a" stroke-width="1"/>' +
    '<line x1="16" y1="29" x2="84" y2="29" stroke="#00ff66" stroke-width="1"/>' +
    '<line x1="50" y1="7" x2="50" y2="51" stroke="#00ff66" stroke-width="1"/>' +
    '<circle cx="35" cy="22" r="2" fill="#facc15"/>' +
    '<circle cx="65" cy="36" r="2" fill="#facc15"/>' +
    '<circle cx="50" cy="29" r="2.2" fill="#ffffff"/>' +
    '</g>' +
    '</svg>';

  function buildHotMainframesAd() {
    var root = makeEl("div", "y2k-ad y2k-hm");
    var hdr = makeEl("div", "y2k-hm-hdr");
    hdr.appendChild(makeEl("div", "y2k-hm-hearts", "RAW PORT 23 SINGLES"));
    hdr.appendChild(makeEl("div", "y2k-hm-h1", "HOT LOCAL MAINFRAMES!!"));
    root.appendChild(hdr);
    root.appendChild(makeEl("div", "y2k-hm-dist", "3 SERVERS 0.4 MI AWAY WANT TO TELNET!"));

    var profiles = [
      {
        name: "SUN_SPARC_20",
        bio: "\"Loves clean 50-pin SCSI termination & late-night cron jobs.\"",
        line: "SYN-ACK!! \"ARE YOU AN IRQ CONFLICT? BECAUSE YOU STOP MY BUS.\"",
        svg: SVG_MAINFRAME_SUN
      },
      {
        name: "CRAY_2_BUBBLES",
        bio: "\"Fluorinert liquid-cooled supercomputer seeks high-FLOPS romance.\"",
        line: "SYN-ACK!! \"BABY, YOU MAKE MY COOLANT BOIL AT 1.9 GIGAFLOPS.\"",
        svg: SVG_MAINFRAME_CRAY
      },
      {
        name: "AS400_FOREVER",
        bio: "\"Uptime since 1994. Zero drama, rock-solid RPG II commitment.\"",
        line: "SYN-ACK!! \"I NEVER REBOOT ON A RELATIONSHIP. MOUNT MY TAPE?\"",
        svg: SVG_MAINFRAME_AS400
      }
    ];
    var cur = 0;

    var card = makeEl("div", "y2k-hm-card");
    var av = makeEl("div", "y2k-hm-avatar");
    var handle = makeEl("div", "y2k-hm-handle", "");
    var bio = makeEl("div", "y2k-hm-bio", "");
    var nav = makeEl("div", "y2k-hm-nav");
    var prevBtn = makeEl("button", "", "<< PREV BOX");
    prevBtn.type = "button";
    var nextBtn = makeEl("button", "", "NEXT BOX >>");
    nextBtn.type = "button";
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    card.appendChild(av);
    card.appendChild(handle);
    card.appendChild(bio);
    card.appendChild(nav);
    root.appendChild(card);

    var chat = makeEl("div", "y2k-hm-chat", "> PORT 23 OPEN... CLICK [SEND SYN] TO HANDSHAKE!");
    root.appendChild(chat);

    var synBtn = makeEl("button", "y2k-hm-syn", "[ SEND SYN ] >>");
    synBtn.type = "button";
    root.appendChild(synBtn);

    function render() {
      var p = profiles[cur];
      clearNode(av);
      av.appendChild(parseSvg(p.svg));
      handle.textContent = p.name + " [ONLINE]";
      bio.textContent = p.bio;
    }
    prevBtn.addEventListener("click", function () { cur = (cur - 1 + profiles.length) % profiles.length; render(); });
    nextBtn.addEventListener("click", function () { cur = (cur + 1) % profiles.length; render(); });
    synBtn.addEventListener("click", function () { chat.textContent = "> " + profiles[cur].line; });
    render();
    return root;
  }

  function buildPalBuddyAd() {
    var root = makeEl("div", "y2k-ad y2k-pb");
    var tbar = makeEl("div", "y2k-pb-tbar");
    tbar.appendChild(makeEl("span", "", "PAL_BUDDY_2K.EXE"));
    tbar.appendChild(makeEl("span", "", "[?]"));
    root.appendChild(tbar);
    root.appendChild(makeEl("div", "y2k-pb-dep", "DEPRECATED SINCE 2004"));

    var bubble = makeEl("div", "y2k-pb-bubble", "\"PLEASE SIR... SPARE 64KB OF SDRAM? MY RIBS ARE PIXELATING!\"");
    root.appendChild(bubble);

    var stage = makeEl("div", "y2k-svg-stage y2k-pb-stage");
    stage.appendChild(parseSvg(SVG_PAL_BUDDY));
    root.appendChild(stage);

    var meter = makeEl("div", "y2k-pb-meter");
    var mlbl = makeEl("div", "y2k-pb-mlbl");
    mlbl.appendChild(makeEl("span", "", "RAM HUNGER:"));
    var hTxt = makeEl("span", "", "99% CRIT");
    mlbl.appendChild(hTxt);
    var barBg = makeEl("div", "y2k-pb-barbg");
    var barFill = makeEl("div", "y2k-pb-barfill");
    barBg.appendChild(barFill);
    meter.appendChild(mlbl);
    meter.appendChild(barBg);
    root.appendChild(meter);

    var log = makeEl("div", "y2k-pb-err", "STATUS: STARVING IN SYSTEM TRAY");
    root.appendChild(log);

    var btns = makeEl("div", "y2k-pb-btns");
    var feedBtn = makeEl("button", "y2k-pb-feed", "[ FEED 64KB RAM ]");
    feedBtn.type = "button";
    var unBtn = makeEl("button", "y2k-pb-uninst", "[ UNINSTALL ]");
    unBtn.type = "button";
    btns.appendChild(feedBtn);
    btns.appendChild(unBtn);
    root.appendChild(btns);

    var lines = [
      "\"NICE IP ADDRESS, PARTNER! I TOLD 14 AD NETWORKS!\"",
      "\"YUM!! I JUST SORTED YOUR REGISTRY ALPHABETICALLY!\"",
      "\"INSTALLING 9 HELPFUL SHAREWARE TOOLBARS...\"",
      "\"SING WITH ME, FRIEND! DAISY, DAISY, PORT 80...\""
    ];
    var idx = 0;
    var hunger = 99;
    feedBtn.addEventListener("click", function () {
      hunger = Math.max(0, hunger - 35);
      root.classList.add("is-fed");
      hTxt.textContent = hunger === 0 ? "STUFFED!" : ("HUNGER: " + hunger + "%");
      bubble.textContent = lines[idx % lines.length];
      log.textContent = "ATE 64KB! TOOLBARS_ADDED: +" + ((idx + 1) * 3);
      idx += 1;
    });
    unBtn.addEventListener("click", function () {
      log.classList.add("is-crit");
      log.textContent = "ERROR: FRIENDSHIP IS PERMANENT.DLL";
      bubble.textContent = "\"YOU CANNOT DELETE BEST FRIENDS, DAVE.\"";
    });
    return root;
  }

  function buildIdeOverclockAd() {
    var root = makeEl("div", "y2k-ad y2k-ide");
    var hdr = makeEl("div", "y2k-ide-hdr");
    hdr.appendChild(makeEl("div", "y2k-ide-h1", "OVERCLOCK 40GB IDE TO 90,000 RPM!!"));
    root.appendChild(hdr);
    root.appendChild(makeEl("div", "y2k-ide-copy", "FREE* SOFTWARE BALL-BEARINGS!"));

    var pbox = makeEl("div", "y2k-ide-pbox");
    pbox.appendChild(parseSvg(SVG_IDE_PLATTER));
    root.appendChild(pbox);

    var gauge = makeEl("div", "y2k-ide-gauge");
    var rpmTxt = makeEl("div", "y2k-ide-rpm", "4,200 RPM");
    var smartTxt = makeEl("div", "y2k-ide-smart", "SMART STATUS: BORING");
    gauge.appendChild(rpmTxt);
    gauge.appendChild(smartTxt);
    root.appendChild(gauge);

    var dip = makeEl("div", "y2k-ide-dip");
    dip.appendChild(makeEl("div", "y2k-ide-dipt", "JUMPER: GOD MODE DIP"));
    var drow = makeEl("div", "y2k-ide-diprow");
    for (var d = 1; d <= 4; d += 1) {
      (function (num) {
        var sw = makeEl("button", num % 2 === 1 ? "y2k-dip-sw is-on" : "y2k-dip-sw");
        sw.type = "button";
        sw.appendChild(makeEl("span", "y2k-dip-nub"));
        sw.appendChild(makeEl("span", "", String(num)));
        sw.addEventListener("click", function () { sw.classList.toggle("is-on"); });
        drow.appendChild(sw);
      })(d);
    }
    dip.appendChild(drow);
    root.appendChild(dip);

    var boostBtn = makeEl("button", "y2k-ide-btn", "[ BOOST RPM ] >>");
    boostBtn.type = "button";
    root.appendChild(boostBtn);

    var stage = 0;
    var stages = [
      { rpm: "4,200 RPM", smart: "SMART STATUS: COOLED DOWN", cls: "", btn: "[ BOOST RPM ] >>" },
      { rpm: "27,200 RPM", smart: "SMART: BEARINGS WARMING!", cls: "is-fast", btn: "[ BOOST RPM ] >>" },
      { rpm: "64,000 RPM", smart: "SMART: BALL-BEARINGS GLOWING!", cls: "is-fast", btn: "[ BOOST RPM ] >>" },
      { rpm: "96,000 RPM", smart: "SMART STATUS: LEVITATING!!", cls: "is-turbo", btn: "96K RPM! [COOLDOWN]" }
    ];
    boostBtn.addEventListener("click", function () {
      stage = (stage + 1) % stages.length;
      var st = stages[stage];
      root.classList.remove("is-fast", "is-turbo");
      if (st.cls) root.classList.add(st.cls);
      rpmTxt.textContent = st.rpm;
      smartTxt.textContent = st.smart;
      boostBtn.textContent = st.btn;
    });
    return root;
  }

  function buildFloppyVaultAd() {
    var root = makeEl("div", "y2k-ad y2k-fv");
    var top = makeEl("div", "y2k-fv-top");
    top.appendChild(makeEl("div", "y2k-fv-cls", "AREA-51 CLEARANCE"));
    top.appendChild(makeEl("div", "y2k-fv-h1", "MIL-SPEC 1.44MB FLOPPY VAULT"));
    root.appendChild(top);

    var dStage = makeEl("div", "y2k-fv-stage");
    var svg = parseSvg(SVG_FLOPPY_VAULT);
    dStage.appendChild(svg);
    var tabBtn = makeEl("button", "y2k-fv-wptog", "TAB: WRITABLE [SLIDE]");
    tabBtn.type = "button";
    dStage.appendChild(tabBtn);
    root.appendChild(dStage);

    root.appendChild(makeEl("div", "y2k-fv-seal", "COMPRESS 14 DVDs ONTO ONE A:\\ DISK!!"));

    var trks = makeEl("div", "y2k-fv-tracks");
    var trkLbl = makeEl("div", "y2k-fv-trklbl", "80-TRACK MAP: IDLE");
    var grid = makeEl("div", "y2k-fv-grid");
    var cells = [];
    for (var i = 0; i < 80; i += 1) {
      var cell = makeEl("div", "y2k-fv-sec");
      grid.appendChild(cell);
      cells.push(cell);
    }
    trks.appendChild(trkLbl);
    trks.appendChild(grid);
    root.appendChild(trks);

    var msg = makeEl("div", "y2k-fv-msg", "CIPHER: DOUBLE-ROT13 (ROT-26) READY");
    root.appendChild(msg);

    var encBtn = makeEl("button", "y2k-fv-btn", "[ ENCRYPT A:\\ ]");
    encBtn.type = "button";
    root.appendChild(encBtn);

    var locked = false;
    var tabRect = svg.querySelector(".y2k-fv-tab");
    tabBtn.addEventListener("click", function () {
      locked = !locked;
      if (tabRect) {
        tabRect.setAttribute("y", locked ? "78" : "83");
        tabRect.setAttribute("fill", locked ? "#111111" : "#ff3300");
      }
      tabBtn.textContent = locked ? "TAB: WRITE-PROTECT!" : "TAB: WRITABLE [SLIDE]";
    });

    encBtn.addEventListener("click", function () {
      if (locked) {
        msg.textContent = "ERR: A:\\ WRITE-PROTECT NOTCH OPEN!!";
        msg.classList.add("is-err");
        return;
      }
      msg.classList.remove("is-err");
      for (var c = 0; c < cells.length; c += 1) cells[c].className = "y2k-fv-sec";
      var t = 0;
      var iv = window.setInterval(function () {
        for (var k = 0; k < 5 && t < 80; k += 1, t += 1) {
          cells[t].className = t === 42 ? "y2k-fv-sec is-bad" : "y2k-fv-sec is-enc";
        }
        trkLbl.textContent = "SEEKING TRACK " + (t < 10 ? "0" + t : t) + "/79";
        if (t >= 80) {
          window.clearInterval(iv);
          msg.textContent = "SECURED WITH DOUBLE-ROT13 (ROT-26)!";
        }
      }, 35);
    });
    return root;
  }

  function buildDrElizaAd() {
    var root = makeEl("div", "y2k-ad y2k-el");
    var hot = makeEl("div", "y2k-el-hot");
    hot.appendChild(makeEl("div", "y2k-el-rate", "99 BAUD/MIN LIVE!"));
    hot.appendChild(makeEl("div", "y2k-el-big", "TALK TO 1966 AI CYBER-SHRINK!"));
    root.appendChild(hot);

    var leds = makeEl("div", "y2k-el-leds");
    leds.appendChild(makeEl("span", "", "* TX"));
    leds.appendChild(makeEl("span", "", "* RX"));
    leds.appendChild(makeEl("span", "", "* CD"));
    root.appendChild(leds);

    var brainBox = makeEl("div", "y2k-el-brain");
    brainBox.appendChild(parseSvg(SVG_ELIZA_BRAIN));
    brainBox.appendChild(makeEl("div", "y2k-el-blbl", "DR_ELIZA.EXE [MIT-66]"));
    root.appendChild(brainBox);

    var term = makeEl("div", "y2k-el-term");
    var lines = ["> HELLO NETIZEN.", "> TELL ME ABOUT YOUR IRQ CONFLICTS."];
    function renderTerm() {
      clearNode(term);
      var sl = lines.slice(-4);
      for (var i = 0; i < sl.length; i += 1) {
        term.appendChild(makeEl("div", sl[i].indexOf("YOU>") === 0 ? "y2k-el-usr" : "", sl[i]));
      }
    }
    renderTerm();
    root.appendChild(term);

    var chips = makeEl("div", "y2k-el-chips");
    var replies = {
      "MODEM SCREAMS": "DOES THE 56K HANDSHAKE REMIND YOU OF YOUR FATHER?",
      "Y2K DREAD": "WHY DO TWO-DIGIT YEARS MAKE YOU FEEL UNALLOCATED?",
      "KERNEL PANIC": "HOW LONG HAS YOUR MOTHERBOARD REJECTED YOU?"
    };
    var fallbacks = [
      "TELL ME MORE ABOUT YOUR FAT32 SECTORS.",
      "PERHAPS YOUR INNER CHILD NEEDS A JUMPER SHUNT.",
      "IS THAT WHY YOU CLEAR YOUR NETSCAPE CACHE?"
    ];
    var fIdx = 0;
    function ask(q) {
      lines.push("YOU> " + q);
      lines.push("ELIZA> " + (replies[q] || fallbacks[fIdx++ % fallbacks.length]));
      renderTerm();
    }
    var chipKeys = ["MODEM SCREAMS", "Y2K DREAD", "KERNEL PANIC"];
    for (var ck = 0; ck < chipKeys.length; ck += 1) {
      (function (k) {
        var b = makeEl("button", "y2k-el-chip", "[" + k + "]");
        b.type = "button";
        b.addEventListener("click", function () { ask(k); });
        chips.appendChild(b);
      })(chipKeys[ck]);
    }
    root.appendChild(chips);

    var inp = document.createElement("input");
    inp.className = "y2k-el-inp";
    inp.type = "text";
    inp.placeholder = "TYPE & HIT ENTER";
    inp.setAttribute("aria-label", "Ask Dr Eliza 1966 shrink");
    inp.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && inp.value.trim()) {
        ask(inp.value.trim().toUpperCase().slice(0, 28));
        inp.value = "";
      }
    });
    root.appendChild(inp);
    root.appendChild(makeEl("div", "y2k-el-fine", "*100% SATIRE (ADVISORY ONLY)"));
    return root;
  }

  /* =========================================================================
     LEFT & RIGHT FLANKING SKYSCRAPER RAILS + MOBILE/DESKTOP FAKE Y2K POP-UP ADS
     ========================================================================= */
  var AD_SLOTS = [
    { id: "hot-mainframes", label: "HOT MAINFRAMES", teaser: "HOT LOCAL MAINFRAMES ON PORT 23!! SEND SYN HANDSHAKE NOW!!", build: buildHotMainframesAd },
    { id: "ram-turbo", label: "RAM v4.2 TURBO", teaser: "LOW RAM ALERT!! DOWNLOAD MORE PC133 SDRAM v4.2 TURBO (420% BOOST)!!", build: buildRamAd },
    { id: "pal-buddy", label: "PAL-BUDDY 2000", teaser: "PAL-BUDDY 2000 NEEDS 64KB RAM!! FEED YOUR DESKTOP GORILLA NOW!!", build: buildPalBuddyAd },
    { id: "ide-overclock", label: "90,000 RPM IDE", teaser: "OVERCLOCK YOUR 40GB IDE HARD DRIVE TO 90,000 RPM!! FLIP GOD MODE DIP!!", build: buildIdeOverclockAd },
    { id: "zap-monkey", label: "CYBER-MONKEY", teaser: "CONGRATS VISITOR #000,999,999!! ZAP THE CYBER-MONKEY TO WIN A 94-LB CRT!!", build: buildMonkeyAd },
    { id: "win98-vibe", label: "WIN98 VIBE", teaser: "WIN98 KERNEL VIBE ALERT!! INSTALL +14 CURSED BROWSER TOOLBARS FREE!!", build: buildWin98Ad },
    { id: "dr-eliza", label: "DR. ELIZA.EXE", teaser: "DR. ELIZA.EXE (1966 MAINFRAME SHRINK)!! 99 BAUD DIAL-UP THERAPY!!", build: buildDrElizaAd },
    { id: "hex-trick", label: "1 WEIRD HEX", teaser: "SYSADMINS HATE HIM!! 1 WEIRD 0xCAFEBABE HEX TRICK FOR 10X BAUD!!", build: buildHexAd },
    { id: "floppy-vault", label: "1.44MB VAULT", teaser: "MIL-SPEC 1.44MB FLOPPY VAULT!! DOUBLE-ROT13 (ROT-26) SECTOR ENCRYPTION!!", build: buildFloppyVaultAd },
    { id: "tarot-cd", label: "TAROT + CD-ROM", teaser: "FREE* 9,000 HOURS OF HYPER-NET CD-ROM + MADAME ZORA Y2K TAROT!!", build: buildTarotPlusCdAd }
  ];

  function createFakePopupModal(initialIdx, onHideAll) {
    var modalIdx = ((initialIdx % AD_SLOTS.length) + AD_SLOTS.length) % AD_SLOTS.length;

    var backdrop = makeEl("div", "y2k-pop-backdrop");
    backdrop.id = "y2k-fake-popup-modal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Retro 1999 Fake Y2K Parody Pop-Up Advertisement");
    backdrop.hidden = true;

    var win = makeEl("div", "y2k-pop-win");

    var tbar = makeEl("div", "y2k-pop-tbar");
    var titleEl = makeEl("span", "y2k-pop-title", "NETSCAPE '99 FAKE POP-UP // " + AD_SLOTS[modalIdx].label);
    var closeX = makeEl("button", "y2k-pop-x", "[X]");
    closeX.type = "button";
    closeX.setAttribute("aria-label", "Close fake Y2K pop-up ad");
    tbar.appendChild(titleEl);
    tbar.appendChild(closeX);
    win.appendChild(tbar);

    var notice = makeEl("div", "y2k-pop-notice", "100% FAKE Y2K PARODY AD - INTERACTIVE ART - NOTHING FOR SALE");
    win.appendChild(notice);

    var stageWrap = makeEl("div", "y2k-pop-stagewrap");
    var stage = makeEl("div", "y2k-pop-stage");
    stageWrap.appendChild(stage);
    win.appendChild(stageWrap);

    var foot = makeEl("div", "y2k-pop-foot");
    var prevBtn = makeEl("button", "y2k-pop-ctl", "<< PREV");
    prevBtn.type = "button";
    var nextBtn = makeEl("button", "y2k-pop-ctl y2k-pop-ctl-hot", "NEXT FAKE AD >>");
    nextBtn.type = "button";
    var hideBtn = makeEl("button", "y2k-pop-ctl", "HIDE ADS");
    hideBtn.type = "button";
    var doneBtn = makeEl("button", "y2k-pop-ctl", "CLOSE");
    doneBtn.type = "button";
    foot.appendChild(prevBtn);
    foot.appendChild(nextBtn);
    foot.appendChild(hideBtn);
    foot.appendChild(doneBtn);
    win.appendChild(foot);

    backdrop.appendChild(win);
    document.body.appendChild(backdrop);

    function mountModal(i) {
      modalIdx = ((i % AD_SLOTS.length) + AD_SLOTS.length) % AD_SLOTS.length;
      clearNode(stage);
      stage.appendChild(AD_SLOTS[modalIdx].build());
      titleEl.textContent = "FAKE POP-UP (" + (modalIdx + 1) + "/" + AD_SLOTS.length + ") // " + AD_SLOTS[modalIdx].label;
    }

    function openModal(i) {
      if (typeof i === "number") modalIdx = i;
      mountModal(modalIdx);
      backdrop.hidden = false;
      closeX.focus();
    }

    function closeModal() {
      backdrop.hidden = true;
    }

    prevBtn.addEventListener("click", function () { mountModal(modalIdx - 1); });
    nextBtn.addEventListener("click", function () { mountModal(modalIdx + 1); });
    closeX.addEventListener("click", closeModal);
    doneBtn.addEventListener("click", closeModal);
    hideBtn.addEventListener("click", function () {
      closeModal();
      if (onHideAll) onHideAll();
    });
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !backdrop.hidden) closeModal();
    });

    return { el: backdrop, open: openModal, close: closeModal, getIdx: function () { return modalIdx; } };
  }

  function createMobileBanner(initialIdx, onOpenPopup, onDisableAll) {
    var idx = ((initialIdx % AD_SLOTS.length) + AD_SLOTS.length) % AD_SLOTS.length;
    var strip = makeEl("aside", "y2k-mobile-banner");
    strip.id = "y2k-mobile-banner";
    strip.setAttribute("aria-label", "Mobile Retro 1999 Fake Y2K Parody Pop-Up Banner");

    var topBar = makeEl("div", "y2k-mob-tbar");
    topBar.appendChild(makeEl("span", "y2k-mob-tag", "FAKE '99 POP-UP AD (PARODY - FREE)"));
    var dismissClicks = 0;
    var topClose = makeEl("button", "y2k-mob-x", "x");
    topClose.type = "button";
    topClose.setAttribute("aria-label", "Dismiss mobile fake Y2K banner");
    topBar.appendChild(topClose);
    strip.appendChild(topBar);

    var row = makeEl("div", "y2k-mob-row");
    var badge = makeEl("div", "y2k-mob-badge", "99!");
    var copy = makeEl("div", "y2k-mob-copy");
    var headline = makeEl("div", "y2k-mob-hl", "");
    var sub = makeEl("div", "y2k-mob-sub", "Tap OPEN POP-UP for all 10 interactive fake 1999 Y2K ads on mobile!");
    copy.appendChild(headline);
    copy.appendChild(sub);
    row.appendChild(badge);
    row.appendChild(copy);
    strip.appendChild(row);

    var actRow = makeEl("div", "y2k-mob-acts");
    var openBtn = makeEl("button", "y2k-mob-open", "OPEN FAKE POP-UP!!");
    openBtn.type = "button";
    var nextBtn = makeEl("button", "y2k-mob-next", "NEXT AD >>");
    nextBtn.type = "button";
    actRow.appendChild(openBtn);
    actRow.appendChild(nextBtn);
    strip.appendChild(actRow);

    function syncTeaser() {
      var slot = AD_SLOTS[idx];
      badge.textContent = "#" + (idx + 1);
      headline.textContent = slot.teaser;
    }

    openBtn.addEventListener("click", function () {
      onOpenPopup(idx);
    });
    nextBtn.addEventListener("click", function () {
      idx = (idx + 1) % AD_SLOTS.length;
      syncTeaser();
    });
    topClose.addEventListener("click", function () {
      dismissClicks += 1;
      if (dismissClicks === 1) {
        sub.textContent = "NICE TRY, NETIZEN! Tap [x] once more to actually hide fake Y2K ads.";
        topClose.textContent = "HIDE";
      } else {
        if (onDisableAll) onDisableAll();
      }
    });

    syncTeaser();
    return strip;
  }

  function createRail(side, initialIdx, onOpenPopup) {
    var idx = ((initialIdx % AD_SLOTS.length) + AD_SLOTS.length) % AD_SLOTS.length;
    var aside = makeEl("aside", "y2k-side-rail y2k-rail-" + side);
    aside.setAttribute("aria-label", "Retro 1999 parody side-panel advertisement (" + side + ")");

    var chrome = makeEl("div", "y2k-rail-bar");
    var titleSpan = makeEl("span", "", "HyperBanner '99");
    var btns = makeEl("div", "y2k-rail-btns");
    var popBtn = makeEl("button", "y2k-rail-btn", "Pop");
    popBtn.type = "button";
    popBtn.title = "Open centered fake 1999 pop-up ad window";
    var nextBtn = makeEl("button", "y2k-rail-btn", "Next");
    nextBtn.type = "button";
    nextBtn.title = "Serve next retro 1999 parody ad";
    var closeBtn = makeEl("button", "y2k-rail-btn", "x");
    closeBtn.type = "button";
    closeBtn.title = "Try closing ad (or use Y2K ADS in GEM bar)";
    btns.appendChild(popBtn);
    btns.appendChild(nextBtn);
    btns.appendChild(closeBtn);
    chrome.appendChild(titleSpan);
    chrome.appendChild(btns);
    aside.appendChild(chrome);

    var stage = makeEl("div", "y2k-rail-stage");
    aside.appendChild(stage);

    var gag = makeEl("div", "y2k-rail-gag");
    gag.hidden = true;
    gag.appendChild(makeEl("strong", "", "NICE TRY, NETIZEN!"));
    gag.appendChild(makeEl("p", "", "Closing requires HyperBanner Platinum (43 Floppies). Or click Y2K ADS in the GEM top bar!"));
    var resumeBtn = makeEl("button", "y2k-rail-resume", "SERVE ANOTHER AD >>");
    resumeBtn.type = "button";
    gag.appendChild(resumeBtn);
    aside.appendChild(gag);

    function mount(i) {
      idx = ((i % AD_SLOTS.length) + AD_SLOTS.length) % AD_SLOTS.length;
      gag.hidden = true;
      clearNode(stage);
      stage.appendChild(AD_SLOTS[idx].build());
      titleSpan.textContent = AD_SLOTS[idx].label;
    }

    popBtn.addEventListener("click", function () { if (onOpenPopup) onOpenPopup(idx); });
    nextBtn.addEventListener("click", function () { mount(idx + 1); });
    resumeBtn.addEventListener("click", function () { mount(idx + 1); });
    closeBtn.addEventListener("click", function () { gag.hidden = false; });

    mount(idx);
    return aside;
  }

  function initY2kSidePanels() {
    if (document.querySelector(".y2k-side-rail")) return;

    // Deterministic route seed so each wing of the site starts with a fresh pair of parody ads
    var seed = 0;
    var p = (window.location.pathname || "/") + (document.title || "");
    for (var i = 0; i < p.length; i += 1) seed = (seed * 31 + p.charCodeAt(i)) % 997;

    var leftIdx = seed % AD_SLOTS.length;
    var rightIdx = (leftIdx + 1) % AD_SLOTS.length;
    var enabled = true;
    var modal = null;
    var mobileBanner = null;
    var popFab = null;
    var leftRail = null;
    var rightRail = null;

    function syncState() {
      document.documentElement.classList.toggle("y2k-rails-on", enabled);
      if (leftRail) leftRail.hidden = !enabled;
      if (rightRail) rightRail.hidden = !enabled;
      if (mobileBanner) mobileBanner.hidden = !enabled;
      if (popFab) popFab.hidden = !enabled;
      if (!enabled && modal) modal.close();
      var toggles = document.querySelectorAll("[data-y2k-toggle]");
      for (var t = 0; t < toggles.length; t += 1) {
        toggles[t].setAttribute("aria-pressed", enabled ? "true" : "false");
        toggles[t].textContent = enabled ? "Y2K ADS: ON" : "Y2K ADS: OFF";
      }
    }

    modal = createFakePopupModal(leftIdx, function () {
      enabled = false;
      syncState();
    });

    leftRail = createRail("left", leftIdx, function (i) { modal.open(i); });
    rightRail = createRail("right", rightIdx, function (i) { modal.open(i); });
    document.body.appendChild(leftRail);
    document.body.appendChild(rightRail);

    // Mobile-native inline retro fake Y2K banner strip (visible on phones & tablets < 1360px)
    mobileBanner = createMobileBanner(
      leftIdx,
      function (i) { modal.open(i); },
      function () { enabled = false; syncState(); }
    );
    var mainEl = document.getElementById("main") || document.querySelector("main") || document.body;
    var dockWrap = mainEl.querySelector(".gem-dock-wrap");
    if (dockWrap && dockWrap.parentNode) {
      dockWrap.parentNode.insertBefore(mobileBanner, dockWrap.nextSibling);
    } else if (mainEl.firstChild) {
      mainEl.insertBefore(mobileBanner, mainEl.firstChild);
    } else {
      mainEl.appendChild(mobileBanner);
    }

    // Bottom-left retro fake Y2K pop-up launcher (opposite bottom-right Zoe Talk FAB)
    popFab = makeEl("button", "y2k-pop-fab", "99 FAKE AD!");
    popFab.id = "y2k-pop-fab";
    popFab.type = "button";
    popFab.title = "Launch interactive fake 1999 Y2K retro pop-up ad (parody art)";
    popFab.addEventListener("click", function () {
      modal.open((modal.getIdx() + 1) % AD_SLOTS.length);
    });
    document.body.appendChild(popFab);

    var toggles = document.querySelectorAll("[data-y2k-toggle]");
    for (var t = 0; t < toggles.length; t += 1) {
      toggles[t].addEventListener("click", function () {
        enabled = !enabled;
        syncState();
      });
    }
    syncState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initY2kSidePanels);
  } else {
    initY2kSidePanels();
  }
})();
