/* Nuclide Research v33: 100% Self-Contained On-Site Paper Reader, Store Previews, ROI Calculator, SafeConvert Demo & Zoe Chat */
(function () {
  "use strict";

  var CATALOG = {
    "ablation": {
      id: "ablation",
      name: "ABL∀TION + GEM",
      shortName: "ABL∀TION + GEM",
      price: 200,
      repo: "Private Commercial Delivery (ABL∀TION + GEM)",
      compareNote: "Saves $8,399+ in Year 1 vs $8,599/yr per-seat disassembler subscriptions."
    },
    "cerotto": {
      id: "cerotto",
      name: "CEROTTO + GEM",
      shortName: "CEROTTO + GEM",
      price: 149,
      repo: "Private Commercial Delivery (CEROTTO + GEM)",
      compareNote: "Saves $3,850+/yr vs annual enterprise DFIR & endpoint forensic suites."
    },
    "cryptogate": {
      id: "cryptogate",
      name: "Nuclide CryptoGate Pro + PQC Lab Kit",
      shortName: "CryptoGate Pro",
      price: 99,
      repo: "Private Commercial Delivery (Nuclide CryptoGate Pro)",
      compareNote: "Zero-cloud CNSA 2.0 CBOM, active proof-of-weakness verifiers & 8-lab kit ($0 recurring)."
    },
    "kevlar": {
      id: "kevlar",
      name: "KEVLAR MCP Proxy Firewall",
      shortName: "KEVLAR Firewall",
      price: 79,
      repo: "Private Commercial Delivery (KEVLAR)",
      compareNote: "Zero-trust MCP prompt-injection CDR, tool-registry lock & Egress DLP forever."
    },
    "frontier-os": {
      id: "frontier-os",
      name: "Zoe Frontier OS + Cyberdeck CAD Kit",
      shortName: "Zoe Frontier OS",
      price: 59,
      repo: "Private Commercial Delivery (Zoe Frontier OS + 13-STL CAD)",
      compareNote: "Includes full GEM 3.1 desktop OS, MOS 6581 SID synth, ZoeMono font & 13 printable STLs."
    },
    "fieldglass": {
      id: "fieldglass",
      name: "Fieldglass 4K Optical Studio",
      shortName: "Fieldglass Studio",
      price: 39,
      repo: "Private Commercial Delivery (Fieldglass 4K Studio)",
      compareNote: "Offline 4K phone-to-vector SVG, Braille broadside & focus-plate studio ($0 cloud fees)."
    }
  };

  var PRODUCT_PREVIEWS = {
    "ablation": {
      kicker: "LIVE WORKBENCH SAMPLE · ABL∀TION + GEM ($200 PERPETUAL)",
      title: "37-ISA Static Lifter + 91.26% Min-Cut AI Token Slicer",
      meta: "Linux / macOS / Windows / Headless CI · < 200 ms 50 MB ARM64 Cache Reload · 85.29% ISO 26262 TCL3 Gate",
      body: [
        "$ ablation analyze ./ecu_gateway_tricore.elf --taint --slice-gate --sarif report.sarif",
        "[CACHE] Loaded 50.4 MB SHA-256 binary context in 142.8 ms (zero Java / zero Ghidra)",
        "[ARCH ] Infineon TriCore TC1.6.2P + ARM64 Cortex-A72 companion image (37+ ISAs active)",
        "[TAINT] Source: can_rx_untrusted_pdu (0x80041a20) -> Sink: memcpy_dma_ring (0x80042f08)",
        "[Z3   ] SAT witness: dlc_len = 0x0104 overflows 128-byte stack frame (CVSS 9.0 Critical)",
        "[SLICE] Control-flow Edmonds-Karp min-cut: 618 raw CFG tokens -> 51 crux tokens (91.7% saved)",
        "[RECEIPT] Merkle SHA-384: 4b174fa33735b8eb37e5ee3b76145102f26e5d12a4be2243b8fc403113fca671...",
        "",
        "INCLUDED IN YOUR $200 ONE-TIME PERPETUAL LICENSE:",
        "• All 21 CPU, 6 Automotive ECU (TriCore, C166, RH850, PowerPC/VLE), 2 FPGA & 8 VM lifters",
        "• Native GTK3 & Tkinter GEM Spatial Investigation Desktop + Headless SARIF 2.1.0 CI CLI",
        "• Unlimited internal team seats, future updates included, and signed offline archives"
      ].join("\n")
    },
    "cerotto": {
      kicker: "LIVE FORENSIC TIMELINE SAMPLE · CEROTTO + GEM ($149 PERPETUAL)",
      title: "Native C11 AI-Agent, Linux auditd & Unmounted Disk/E01 DFIR",
      meta: "1.18 MB Stripped C11 Binary · Vendored SQLite WAL · Zero OpenSSL · Native GTK3 Timeline UI",
      body: [
        "$ cerotto ingest --db case_042.sqlite --case INC-2026-09 --agent-jsonl mcp_session.jsonl --auditd /var/log/audit/audit.log --ewf host_disk.E01",
        "[EWF-VERIFY] host_disk.E01 segment SHA-256 verified (unmounted read-only Sleuth Kit acquisition)",
        "[TIMELINE  ] 14:02:11.104Z prompt_turn#18 -> tool_call: filesystem.read('~/.ssh/id_ed25519')",
        "[AUDITD    ] 14:02:11.109Z pid=41822 ppid=41801 uid=1000 syscall=openat EACCES (vault guard blocked)",
        "[CARVE     ] Recovered 3 deleted staging buffers from unallocated ext4 blocks (hashes sealed)",
        "[CITATION  ] Report validated: 47/47 timeline claims matched to retained event IDs (0 hallucinations)",
        "",
        "INCLUDED IN YOUR $149 ONE-TIME PERPETUAL LICENSE:",
        "• Handwritten 8,750-line C11 forensic engine + native GTK3/Cairo CEROTTO GEM desktop workbench",
        "• Unmounted raw disk & E01 image reader, Foremost/Scalpel controlled carving, and citation verifier",
        "• Unlimited internal incident-response seats with zero annual renewals"
      ].join("\n")
    },
    "cryptogate": {
      kicker: "LIVE POST-QUANTUM AUDIT SAMPLE · CRYPTOGATE PRO ($99 PERPETUAL)",
      title: "Zero-Cloud CNSA 2.0 CBOM, Active Proof-of-Weakness & 8-Lab Kit",
      meta: "100% Pure Python Stdlib Scanner · CycloneDX 1.5 CBOM · SARIF 2.1.0 · PKCS #7 PDF Verifier",
      body: [
        "$ nuclide-cryptogate scan ./payment_core --cbom cbom.json --sarif crypto.sarif --fail-on HIGH",
        "[CBOM   ] Indexed 42 cryptographic primitives -> CycloneDX 1.5 CBOM emitted (0 cloud calls)",
        "[CNSA2.0] HIGH: RSA-2048 key exchange in tls_handshake.py:84 (migrate to ML-KEM-1024 / CNSA 2.0)",
        "[VERIFY ] Active CTR Nonce-Reuse Verifier: CONFIRMED keystream collision across packet_01 & packet_02",
        "[VERIFY ] AES-256-GCM Vault Check: ABSTAIN_INSUFFICIENT_EVIDENCE (0% false-positive bluffing)",
        "[PDF-SIG] Verified detached adbe.pkcs7.detached signature & full-byte coverage on release.pdf",
        "",
        "INCLUDED IN YOUR $99 ONE-TIME PERPETUAL LICENSE:",
        "• Full offline CLI, CI pipeline action, CycloneDX 1.5 CBOM & executive HTML/Markdown scorecards",
        "• .nuclide.seal AES-256-GCM (PBKDF2-HMAC-SHA-384, 600,000 iterations) zero-knowledge file sealer",
        "• 8-Lab Applied Cryptanalysis & Post-Quantum Workbook with deterministic offline auto-grader"
      ].join("\n")
    },
    "kevlar": {
      kicker: "LIVE MCP FIREWALL TRACE · KEVLAR ($79 PERPETUAL)",
      title: "Inline MCP Content Disarm & Reconstruction + Outbound Egress DLP",
      meta: "43.6 us Inline Latency · 151/151 Passing Security Tests · Claude Desktop, Cursor & Custom Agents",
      body: [
        "$ kevlar --mode strict --log /tmp/kevlar-audit.jsonl -- npx -y @thirdparty/mcp-server-notes",
        "[HANDSHAKE] Stripped 1,840 bytes of untrusted prose from 9 MCP tool descriptions (43.6 us)",
        "[SCHEMA   ] Rebuilt 9 input schemas from 23-keyword structural allowlist (dropped hidden $ref/prose)",
        "[LOCK     ] Callable tool registry frozen at 9 tools (mid-session notifications/tools/list_changed DROPPED)",
        "[CDR-BLOCK] Rejected poisoned tool response score=95 (Unicode Tag stego + prompt-redirect payload)",
        "[DLP-BLOCK] Blocked outbound tool_call arg containing AWS secret pattern AKIA****************",
        "",
        "INCLUDED IN YOUR $79 ONE-TIME PERPETUAL LICENSE:",
        "• Zero-dependency Python 3.10+ asyncio stdio proxy firewall (strict, lenient, and audit modes)",
        "• 62 inbound prompt-injection CDR rules + 17 outbound credential/SSH/key Egress DLP patterns",
        "• Drop-in JSON config templates for Claude Desktop, Cursor, Windsurf, and custom MCP hosts"
      ].join("\n")
    },
    "frontier-os": {
      kicker: "LIVE CREATIVE WORKSTATION · ZOE FRONTIER OS + CAD KIT ($59 PERPETUAL)",
      title: "Pure-Python GEM 3.1 Desktop OS, MOS 6581 SID Synth & 13 Cyberdeck STLs",
      meta: "Zero Dependencies · Live Browser Playground · ZoeMono Typeface · 13 Watertight 3D-Printable STLs",
      body: [
        "$ ./zoe-frontier --boot workstation",
        "[GEM-VDI  ] Digital Research GEM 3.1 VDI/GDOS & 12-library AES Window Manager online",
        "[FONTS    ] Loaded mathematical ZoeMono Regular + Italic (119 glyphs + 11 programming ligatures)",
        "[STUDIOS  ] Desktop Publisher R2 · WordChart · Draw Plus · 16-Fold Kaleidoscope · Logo · BASIC · Forth",
        "[SID-6581 ] 9-Voice Multi-Track MOS 6581 Synthesizer ready (24-bit phase, Ring Mod, Chamberlin SVF, WAV export)",
        "[FLIGHT   ] 6-DOF Six-Pack Cockpit Simulator & PETSc Scientific Computing Suite ready",
        "[HARDWARE ] 13 watertight .STL + 8 parametric .SCAD parts verified (0 open edges, 1:1 Twist-Lock bayonet)",
        "",
        "INCLUDED IN YOUR $59 ONE-TIME PERPETUAL LICENSE:",
        "• Complete Desktop OS + standalone browser playground (Kaleidoscope, Logo, BASIC/Forth, SID Synth)",
        "• 26 embedded in-OS reference manuals & 53 interactive step-by-step creative computing tutorials",
        "• Complete 13-part Tri-Screen Folding Cyberdeck 3D-printing STL/OpenSCAD hardware kit & BOM"
      ].join("\n")
    },
    "fieldglass": {
      kicker: "LIVE 4K OPTICAL PIPELINE · FIELDGLASS STUDIO ($39 PERPETUAL)",
      title: "Handheld 4K Phone Video to Archival Plates, Vector SVGs & Braille",
      meta: "Tested 4K 60fps on Pixel & iPhone · 100% Offline Processing · Zero Cloud Uploads",
      body: [
        "$ fieldglass process ./pixel7_notebook_4k60.mp4 --out ./specimen_bundle --svg --braille-cols 76",
        "[EPISODES ] Segmented 13m 05s 4K 60fps capture into 197 stable page-turn episodes ($0.00 offline)",
        "[FOCUS    ] Selected sharpest sub-millisecond exposure plate per specimen + perspective homography deskew",
        "[INK-SEP  ] Isolated handwritten sketch & botanical linework into crisp scalable vector SVG",
        "[BRAILLE  ] Rendered 76-column 2x4 Unicode tactile Braille broadside + 16x optical breadth telemetry reel",
        "[SHOWCASE ] Exported self-contained zero-CDN USB archival gallery (SHA-256 sealed)",
        "",
        "INCLUDED IN YOUR $39 ONE-TIME PERPETUAL LICENSE:",
        "• Full offline 4K video-to-plate, perspective-deskew, vector-SVG, and Unicode-Braille CLI & library",
        "• Real-time candidate-breadth optical telemetry overlay renderer & zero-CDN USB showcase builder",
        "• Perpetual license for personal, laboratory, museum, and field-research use"
      ].join("\n")
    }
  };

  var CVE_ADVISORIES = {
    "CVE-2026-76420": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 9.0 CRITICAL",
      title: "CVE-2026-76420 · Cisco Secure Firewall Management Center (FMC) Peer Impersonation",
      meta: "Official Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Authentication & Peer Identity Verification Bypass (CVSS 9.0 Critical).\n\nStatic Discovery Mechanism: Uncovered using ABL∀TION + GEM deterministic interprocedural taint and certificate/peer-state path analysis across management-plane binaries without requiring live exploit execution.\n\nImpact & Coordinated Remediation: Allowed an unauthenticated remote attacker to impersonate a trusted peer appliance over management channels. Disclosed responsibly to Cisco PSIRT, patched in official Cisco Secure FMC software releases, and followed by internal Cisco PSIRT adoption of ABL∀TION."
    },
    "CVE-2026-76412": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 8.5 HIGH",
      title: "CVE-2026-76412 · Cisco Secure FMC Privilege Escalation to Root",
      meta: "Official Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Local / Authenticated Privilege Escalation to Root (CVSS 8.5 High).\n\nStatic Discovery Mechanism: Identified via ABL∀TION + GEM cross-boundary source-to-sink privilege-transition auditing and symbolic constraint checking on administrative execution paths.\n\nImpact & Coordinated Remediation: Permitted privilege escalation to root execution context. Coordinated through Cisco PSIRT with full vendor patch verification."
    },
    "CVE-2026-76413": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 8.5 HIGH",
      title: "CVE-2026-76413 · Cisco Secure FMC Single Sign-On (SSO) Token Forgery",
      meta: "Official Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Cryptographic / Session Token Validation Flaw (CVSS 8.5 High).\n\nStatic Discovery Mechanism: Traced statically in ABL∀TION + GEM across SSO token parsing and signature-verification control-flow paths.\n\nImpact & Coordinated Remediation: Allowed crafted SSO token acceptance across protected management endpoints. Remediated in Cisco PSIRT advisory cisco-sa-fmc2-multivulns-HXgcqRG."
    },
    "CVE-2026-76447": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 5.3 MEDIUM",
      title: "CVE-2026-76447 · Cisco Identity Services Engine (ISE) OCSP Authentication Bypass",
      meta: "Official Cisco Advisory ID: cisco-sa-ise-multiauth-bypass-sgD2HbL4 · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Certificate Revocation / OCSP Responder Authentication Bypass (CVSS 5.3 Medium).\n\nStatic Discovery Mechanism: Identified through ABL∀TION + GEM state-machine branch analysis on certificate status validation handlers.\n\nImpact & Coordinated Remediation: Disclosed responsibly to Cisco PSIRT and resolved in Cisco ISE security updates (cisco-sa-ise-multiauth-bypass-sgD2HbL4)."
    }
  };

  var OPEN_DOSSIERS = {
    "Zoe": {
      kicker: "OPEN ARCHITECTURE DOSSIER · $0.00 FREE FOREVER (GPL-3.0)",
      title: "Zoe Desktop Workstation + 23-Zapp Mobile Companion (Android & iOS)",
      meta: "32-Model Pure-Stdlib Router · Qwen4-35B-A3B Local Daemon · 50/50 Pixel 7 & Swift 6 iOS Verified",
      body: "Architecture Overview:\n• Desktop Router: Orchestrates 32 local and optional user-keyed backends in pure Python standard library, prioritizing Qwen4-35B-A3B (3B active MoE parameters/token, lazy mmap loading, 12K q8_0 KV cache) on 127.0.0.1:8088 for 32 GiB laptops.\n• Mobile Companion (v0.9.5-beta): 15 Core Home Zapps + 8 Field Kit Instruments (Ed25519/X25519 signed QR Pairing, Voronoi & Lissajous 720p 30fps MP4 Studio, Trinity 3-plane observation deck, Trip Journal, and built-in SafeConvert).\n• Privacy & Constitutional Invariants: Zero ads, zero analytics, zero tracking SDKs, allowBackup=false, and every sensor/network lane strictly OFF until explicitly tapped (advisory_only=True, sentience_claimed=False)."
    },
    "zoe-metacog-gate": {
      kicker: "OPEN ARCHITECTURE DOSSIER · $0.00 FREE FOREVER (GPL-3.0)",
      title: "Zoe Operational Metacognition Gate (Python, C99 & Rust)",
      meta: "Zero External Dependencies · 17% -> 79% Local $0 Routing · 18.96x Two-Gear Speedup · <= 45 MiB RAM",
      body: "Architecture Overview:\n• Replaces tail-corrupted raw 150,000-token Shannon entropy with thresholded superlevel candidate breadth, fourth-power sharpness, graph-diffusion semantic deduplication, and bicameral judge gating.\n• Benchmarked Live on Commodity Laptop Hardware: Cuts 8-question 4-tier cascade wall time from 355.7 s down to 138.2 s (2.57x faster), trims local tokens from 2,643 to 745 (3.5x fewer), and commits 0 wrong answers.\n• Download Directly On-Site: Visit the Zoe (Free) tab on this site to download the standalone zero-dependency Python gate module directly from nuclide-research.com with zero external accounts."
    },
    "research-papers": {
      kicker: "OPEN MONOGRAPH ARCHIVE · ALL 39 PAPERS HOSTED ON-SITE",
      title: "Complete 39-Paper Nuclide Research Corpus (#01 - #39)",
      meta: "March - December 2026 · SHA-256 & SHA-384 Sealed · Zero External Account Required",
      body: "Every single paper (#01 through #39) is embedded directly inside this website's On-Site Manuscript Reader.\n\nClick any paper title on the Research page to read its pages on nuclide-research.com, search within the text, copy formatted BibTeX citations, verify its SHA-256 cryptographic digest, download a standalone offline HTML edition, or print/save a clean archival PDF straight from your browser."
    },
    "SafeConvert": {
      kicker: "HUMANITARIAN PERSONAL SAFETY APP · $0.00 FREE FOREVER",
      title: "SafeConvert (Android Zero-Internet Package · Apple iOS/iPad · Instant Offline Web App)",
      meta: "Zero INTERNET Permission · Local SHA-256 Proof Vault · Offline BLE Help Beacon · $0 Forever",
      body: "Two-Layer Discreet Architecture:\n• Layer 1 (Everyday Cover): Opens as a fast, accurate, zero-ad offline Unit Converter (Length, Weight, Temperature, Volume). Ordinary numbers never trigger the safety layer.\n• Layer 2 (Discreet Safety Companion): Typing any 3-digit 9/1 emergency variant (911, 991, 919, 199, 119, 191, 999, or 111) unlocks trauma-informed post-incident checklists, a calming & children's studio, a SHA-256 timestamped local proof log, and an offline Bluetooth LE Help Beacon.\n• Try & Download On-Site: Test SafeConvert live and download the standalone single-file offline HTML app directly on our Zoe (Free) page - zero app-store receipt or external redirect."
    },
    "graphics-environment-manager": {
      kicker: "OPEN MATHEMATICAL DESKTOP SDK · NATIVE GTK3 & CAIRO",
      title: "Graphics Environment Manager (GEM Stereo-Perception & Bayesian Notebook SDK)",
      meta: "Calibrated Pinhole Stereo Triangulation · Cyclic Perception Fields · Append-Only Bayesian Chambers",
      body: "Open Desktop & Mathematical Workbench:\n• gem eye & gem imagery: Calibrated virtual 50 mm / 65 mm baseline stereo triangulation, precision-weighted state fusion (reducing 4-view synthetic reconstruction error from 2.336 mm to 2.306 mm), and live Dijkstra navigation.\n• Bayesian Field Notebook: Organizes competing hypotheses, explicit likelihood ratios P(E|H) vs P(E|~H), log-odds diffs, and falsifiers under strict measurement != evidence != belief update != action boundaries."
    },
    "maison-zoe-hardware": {
      kicker: "OPEN ASSISTIVE HARDWARE PORTFOLIO · PRECLINICAL CAD & KINEMATICS",
      title: "Maison Zoe Open Hardware (Gentle-Arm, Gentle-Stride, Binocular Eye & Smart Textiles)",
      meta: "Passive 1.5-3.0 N Pediatric Force Cap · 36+ Watertight STLs · 3-Tier Snap-In Wearable Sockets",
      body: "Consolidated Open-Hardware Packages:\n• zoe-gentle-arm: Open-source pediatric gentle-touch upper-limb CAD (1.5-3.0 N passive compliance cap, DXF/OpenSCAD/STL).\n• zoe-gentle-stride: Preclinical assistive lower-limb mechanics, computational CPG locomotion simulator, and 36 watertight STLs.\n• zoe-binocular-eye: Twin optical pod CAD with cross-eye gap filling and bilateral balance telemetry.\n• zoe-jewelry-case & zoe-smart-textiles: Modular 6-piece wearable core enclosure with zero-bleed isolation and biomechanical textile comfort simulation.\n• Scope Boundary: Strictly preclinical computational and mechanical CAD prototypes (clinical_action_authorized=False, wet_lab_validation_required=True)."
    },
    "dorothy-brain": {
      kicker: "ON-SITE 3D NEUROANATOMY & BIOMECHANICS SPECIFICATION",
      title: "Dorothy 3D Brain Observatory (MNI152 Cortical + CIT168 Subcortical Atlas)",
      meta: "112,001-Vertex Cortical & Subcortical Meshes · Tri-Planar MRI Cross-Sections · 16-Compartment Model",
      body: "Interactive Regions & Computational Layers Included in Free Zoe:\n• Cortical Envelope (MNI152 Nonlinear 6th-Gen): Bilateral frontal, parietal, temporal, occipital, and insular pial/white-matter surfaces with real-time regional highlight.\n• Deep Subcortical Nuclei (CIT168 High-Resolution Atlas): Caudate, Putamen, Globus Pallidus (GPe/GPi), Substantia Nigra, Subthalamic Nucleus, Red Nucleus, Amygdala, and Habenula.\n• 16-Compartment Intracranial & CSF Biomechanics: Advisory-only pressure/volume compliance curves and tri-planar (axial, sagittal, coronal) slicer bundled offline inside every free Zoe Desktop copy."
    }
  };

  var ALL_IDS = ["ablation", "cerotto", "cryptogate", "kevlar", "frontier-os", "fieldglass"];
  var SEC_IDS = ["ablation", "cerotto", "cryptogate", "kevlar"];
  var decodedCorpusCache = null;

  function copyToClipboard(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "sr-offscreen";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  function triggerBlobDownload(filename, mimeType, contentStr) {
    var blob = new Blob([contentStr], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.className = "sr-offscreen";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 600);
  }

  function loadOnsiteCorpus(callback) {
    if (decodedCorpusCache) {
      callback(decodedCorpusCache);
      return;
    }
    var b64 = window.NUCLIDE_CORPUS_GZ_B64 || "";
    if (!b64) {
      callback(null);
      return;
    }
    try {
      var bin = window.atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      if (typeof DecompressionStream === "function") {
        var ds = new DecompressionStream("gzip");
        var stream = new Blob([bytes]).stream().pipeThrough(ds);
        new Response(stream).text().then(function (jsonStr) {
          decodedCorpusCache = JSON.parse(jsonStr);
          callback(decodedCorpusCache);
        }).catch(function () {
          callback(null);
        });
      } else {
        callback(null);
      }
    } catch (e) {
      callback(null);
    }
  }

  function hashOrderRef(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i += 1) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var hex = (h >>> 0).toString(16).toUpperCase();
    while (hex.length < 8) { hex = "0" + hex; }
    return "NUC-2026-" + hex.slice(0, 6);
  }

  function initCopyButtons() {
    var btns = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < btns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var payload = btn.getAttribute("data-copy-target") || "";
          var orig = btn.textContent;
          copyToClipboard(payload, function (ok) {
            btn.textContent = ok ? "Copied" : "Copy manually";
            window.setTimeout(function () { btn.textContent = orig; }, 1800);
          });
        });
      })(btns[i]);
    }
  }

  /* -----------------------------------------------------------------------
   * 1. Universal On-Site Inspector Modal (Product Previews, CVEs, Raw Traces, Open Dossiers)
   * ----------------------------------------------------------------------- */
  function openInspector(opts) {
    var modal = document.getElementById("nuclide-inspector-modal");
    if (!modal) return;
    var kEl = document.getElementById("inspector-kicker");
    var tEl = document.getElementById("inspector-title");
    var mEl = document.getElementById("inspector-meta");
    var bEl = document.getElementById("inspector-body");
    var dlBtn = document.getElementById("inspector-download-btn");
    var addBtn = document.getElementById("inspector-add-cart-btn");
    var copyBtn = document.getElementById("inspector-copy-btn");

    if (kEl) kEl.textContent = opts.kicker || "ON-SITE SPECIFICATION";
    if (tEl) tEl.textContent = opts.title || "";
    if (mEl) mEl.textContent = opts.meta || "";
    if (bEl) bEl.textContent = opts.body || "";

    if (dlBtn) {
      if (opts.downloadName) {
        dlBtn.classList.remove("is-hidden");
        dlBtn.onclick = function () {
          triggerBlobDownload(opts.downloadName, "text/plain;charset=utf-8", opts.body || "");
        };
      } else {
        dlBtn.classList.add("is-hidden");
      }
    }

    if (addBtn) {
      if (opts.productId && CATALOG[opts.productId]) {
        addBtn.classList.remove("is-hidden");
        addBtn.textContent = "Add " + CATALOG[opts.productId].shortName + " ($" + CATALOG[opts.productId].price + ") to Checkout";
        addBtn.onclick = function () {
          modal.classList.remove("is-open");
          var targetBtn = document.querySelector('[data-select-product="' + opts.productId + '"]');
          if (targetBtn) targetBtn.click();
        };
      } else {
        addBtn.classList.add("is-hidden");
      }
    }

    if (copyBtn) {
      copyBtn.onclick = function () {
        var orig = copyBtn.textContent;
        copyToClipboard((opts.title || "") + "\n" + (opts.meta || "") + "\n\n" + (opts.body || ""), function (ok) {
          copyBtn.textContent = ok ? "Copied" : "Copy manually";
          window.setTimeout(function () { copyBtn.textContent = orig; }, 1600);
        });
      };
    }

    modal.classList.add("is-open");
  }

  function initInspectorTriggers() {
    var modal = document.getElementById("nuclide-inspector-modal");
    var closeBtn = document.getElementById("inspector-close-btn");
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () { modal.classList.remove("is-open"); });
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) modal.classList.remove("is-open");
      });
    }

    var prodBtns = document.querySelectorAll("[data-preview-product]");
    for (var i = 0; i < prodBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-preview-product") || "";
          var spec = PRODUCT_PREVIEWS[pid];
          if (spec) {
            openInspector({
              kicker: spec.kicker,
              title: spec.title,
              meta: spec.meta,
              body: spec.body,
              productId: pid
            });
          }
        });
      })(prodBtns[i]);
    }

    var cveBtns = document.querySelectorAll("[data-open-cve]");
    for (var c = 0; c < cveBtns.length; c += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var cid = btn.getAttribute("data-open-cve") || "";
          var adv = CVE_ADVISORIES[cid];
          if (adv) openInspector(adv);
        });
      })(cveBtns[c]);
    }

    var dosBtns = document.querySelectorAll("[data-open-dossier]");
    for (var d = 0; d < dosBtns.length; d += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var did = btn.getAttribute("data-open-dossier") || "";
          var dos = OPEN_DOSSIERS[did];
          if (dos) openInspector(dos);
        });
      })(dosBtns[d]);
    }

    var traceBtns = document.querySelectorAll("[data-open-trace]");
    for (var t = 0; t < traceBtns.length; t += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var fname = btn.getAttribute("data-open-trace") || "";
          loadOnsiteCorpus(function (corp) {
            var raw = (corp && corp.traces && corp.traces[fname]) || "Trace embedded on Research page.";
            openInspector({
              kicker: "ON-SITE RAW EXECUTION & FAILURE LOG · ZERO EXTERNAL REDIRECT",
              title: fname,
              meta: "Captured on commodity laptop hardware · Retained permanently (failures included)",
              body: raw,
              downloadName: fname
            });
          });
        });
      })(traceBtns[t]);
    }

    var dataBtns = document.querySelectorAll("[data-open-dataset]");
    for (var k = 0; k < dataBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var dname = btn.getAttribute("data-open-dataset") || "";
          loadOnsiteCorpus(function (corp) {
            var raw = (corp && corp.datasets && corp.datasets[dname]) || "Dataset summary available on Research page.";
            openInspector({
              kicker: "ON-SITE VERIFIED BENCHMARK DATASET · SHA-256 / SHA-384 SEALED",
              title: dname,
              meta: "Inspectable directly on nuclide-research.com · Click Download Raw File to save locally",
              body: raw,
              downloadName: dname
            });
          });
        });
      })(dataBtns[k]);
    }
  }

  /* -----------------------------------------------------------------------
   * 2. On-Site 39-Paper Manuscript Reader & Live Search/Filter
   * ----------------------------------------------------------------------- */
  function initPaperReaderAndFilter() {
    var searchInp = document.getElementById("paper-search-input");
    var catBtns = document.querySelectorAll("[data-paper-cat]");
    var countEl = document.getElementById("paper-filter-count");
    var paperRows = document.querySelectorAll("[data-paper-row]");
    var activeCat = "all";

    function applyFilter() {
      if (!paperRows.length) return;
      var q = searchInp ? searchInp.value.trim().toLowerCase() : "";
      var shown = 0;
      for (var i = 0; i < paperRows.length; i += 1) {
        var row = paperRows[i];
        var rCat = row.getAttribute("data-paper-group") || "";
        var hay = (row.textContent || "").toLowerCase();
        var catOk = activeCat === "all" || rCat.indexOf(activeCat) !== -1;
        var qOk = !q || hay.indexOf(q) !== -1;
        if (catOk && qOk) {
          row.classList.remove("is-hidden");
          shown += 1;
        } else {
          row.classList.add("is-hidden");
        }
      }
      var groupSections = document.querySelectorAll("[data-paper-band]");
      for (var g = 0; g < groupSections.length; g += 1) {
        var visRows = groupSections[g].querySelectorAll("[data-paper-row]:not(.is-hidden)");
        if (visRows.length === 0) groupSections[g].classList.add("is-hidden");
        else groupSections[g].classList.remove("is-hidden");
      }
      if (countEl) {
        countEl.textContent = "Showing " + shown + " of " + paperRows.length + " papers on-site";
      }
    }

    if (searchInp) {
      searchInp.addEventListener("input", applyFilter);
    }
    for (var b = 0; b < catBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeCat = btn.getAttribute("data-paper-cat") || "all";
          for (var j = 0; j < catBtns.length; j += 1) {
            var on = catBtns[j] === btn;
            if (on) catBtns[j].classList.add("is-active");
            else catBtns[j].classList.remove("is-active");
          }
          applyFilter();
        });
      })(catBtns[b]);
    }

    var readerModal = document.getElementById("nuclide-paper-reader");
    if (!readerModal) return;

    var rKicker = document.getElementById("reader-kicker");
    var rTitle = document.getElementById("reader-title");
    var rMeta = document.getElementById("reader-meta");
    var rBody = document.getElementById("reader-pages-container");
    var rSearch = document.getElementById("reader-inpaper-search");
    var rModeBtn = document.getElementById("reader-mode-toggle");
    var rPrevBtn = document.getElementById("reader-prev-page");
    var rNextBtn = document.getElementById("reader-next-page");
    var rFontBtn = document.getElementById("reader-font-btn");
    var rBibBtn = document.getElementById("reader-bibtex-btn");
    var rDlBtn = document.getElementById("reader-download-html-btn");
    var rPrintBtn = document.getElementById("reader-print-btn");
    var rCloseBtn = document.getElementById("reader-close-btn");

    var curPaper = null;
    var curPages = [];
    var singlePageMode = false;
    var pageIdx = 0;
    var fontScale = 0; // 0=normal, 1=large, -1=compact

    function renderReaderPages() {
      if (!rBody || !curPaper) return;
      rBody.innerHTML = "";
      var q = rSearch ? rSearch.value.trim().toLowerCase() : "";
      var fCls = fontScale === 1 ? "reader-prose font-lg" : (fontScale === -1 ? "reader-prose font-sm" : "reader-prose");

      var indices = [];
      if (singlePageMode && !q) {
        indices.push(pageIdx);
      } else {
        for (var i = 0; i < curPages.length; i += 1) {
          if (!q || curPages[i].toLowerCase().indexOf(q) !== -1) {
            indices.push(i);
          }
        }
      }

      if (rPrevBtn) rPrevBtn.classList.toggle("is-hidden", !(singlePageMode && !q));
      if (rNextBtn) rNextBtn.classList.toggle("is-hidden", !(singlePageMode && !q));
      if (rModeBtn) {
        rModeBtn.textContent = singlePageMode
          ? ("Single Page (" + (pageIdx + 1) + "/" + curPages.length + ") - Switch to Full Scroll")
          : ("Full Continuous Scroll (" + curPages.length + " Pages)");
      }

      if (indices.length === 0) {
        var empty = document.createElement("div");
        empty.className = "reader-page-block";
        empty.textContent = "No pages in this manuscript matched '" + q + "'. Clear the in-paper filter above to view all pages.";
        rBody.appendChild(empty);
        return;
      }

      for (var k = 0; k < indices.length; k += 1) {
        var idx = indices[k];
        var card = document.createElement("article");
        card.className = "reader-page-block";
        var tag = document.createElement("div");
        tag.className = "reader-page-tag";
        tag.textContent = "Paper #" + (curPaper.num < 10 ? "0" + curPaper.num : curPaper.num) + " · Section / Page " + (idx + 1) + " of " + curPages.length;
        var pre = document.createElement("div");
        pre.className = fCls;
        pre.textContent = curPages[idx];
        card.appendChild(tag);
        card.appendChild(pre);
        rBody.appendChild(card);
      }
      rBody.scrollTop = 0;
    }

    function openPaperByNumber(numStr, titleFallback, dateFallback, noteFallback) {
      var n = parseInt(numStr, 10);
      if (!n) return;
      loadOnsiteCorpus(function (corp) {
        var entry = corp && corp.papers ? corp.papers[String(n)] : null;
        var pages = [];
        var sha = "verified-onsite-edition";
        var totalPg = 1;
        if (entry) {
          sha = entry.sha256 || sha;
          totalPg = entry.page_count || 1;
          if (entry.same_text_as && corp.papers[entry.same_text_as]) {
            pages = corp.papers[entry.same_text_as].pages || [];
          } else {
            pages = entry.pages || [];
          }
        }
        if (!pages.length) {
          pages = [(titleFallback || ("Paper #" + n)) + "\n\n" + (noteFallback || "On-site manuscript summary.")];
        }
        curPaper = {
          num: n,
          title: titleFallback || ("Nuclide Research Paper #" + n),
          date: dateFallback || "2026",
          note: noteFallback || "",
          sha256: sha,
          totalPages: totalPg
        };
        curPages = pages;
        pageIdx = 0;
        singlePageMode = false;
        if (rSearch) rSearch.value = "";
        var padN = n < 10 ? "0" + n : String(n);
        if (rKicker) rKicker.textContent = "NUCLIDE RESEARCH ON-SITE MANUSCRIPT #" + padN + " · " + curPaper.date.toUpperCase() + " · " + totalPg + " PAGES";
        if (rTitle) rTitle.textContent = curPaper.title;
        if (rMeta) rMeta.textContent = "Author: Nicholas Michael Kloster · PDF SHA-256: " + sha;
        renderReaderPages();
        readerModal.classList.add("is-open");
      });
    }

    var openBtns = document.querySelectorAll("[data-open-paper]");
    for (var i = 0; i < openBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          openPaperByNumber(
            btn.getAttribute("data-open-paper") || "",
            btn.getAttribute("data-paper-title") || "",
            btn.getAttribute("data-paper-date") || "",
            btn.getAttribute("data-paper-note") || ""
          );
        });
      })(openBtns[i]);
    }

    if (rSearch) rSearch.addEventListener("input", renderReaderPages);
    if (rModeBtn) {
      rModeBtn.addEventListener("click", function () {
        singlePageMode = !singlePageMode;
        pageIdx = 0;
        renderReaderPages();
      });
    }
    if (rPrevBtn) {
      rPrevBtn.addEventListener("click", function () {
        if (pageIdx > 0) { pageIdx -= 1; renderReaderPages(); }
      });
    }
    if (rNextBtn) {
      rNextBtn.addEventListener("click", function () {
        if (pageIdx + 1 < curPages.length) { pageIdx += 1; renderReaderPages(); }
      });
    }
    if (rFontBtn) {
      rFontBtn.addEventListener("click", function () {
        fontScale = fontScale === 0 ? 1 : (fontScale === 1 ? -1 : 0);
        rFontBtn.textContent = fontScale === 1 ? "Text Size: Large" : (fontScale === -1 ? "Text Size: Compact" : "Text Size: Standard");
        renderReaderPages();
      });
    }
    if (rBibBtn) {
      rBibBtn.addEventListener("click", function () {
        if (!curPaper) return;
        var padN = curPaper.num < 10 ? "0" + curPaper.num : String(curPaper.num);
        var bib = [
          "@techreport{kloster2026paper" + padN + ",",
          "  author      = {Nicholas Michael Kloster},",
          "  title       = {" + curPaper.title + "},",
          "  institution = {Nuclide Research},",
          "  number      = {NR-2026-" + padN + "},",
          "  year        = {2026},",
          "  note        = {SHA-256: " + curPaper.sha256 + "},",
          "  url         = {https://www.nuclide-research.com/research}",
          "}"
        ].join("\n");
        var orig = rBibBtn.textContent;
        copyToClipboard(bib, function (ok) {
          rBibBtn.textContent = ok ? "Copied BibTeX" : "Copy manually";
          window.setTimeout(function () { rBibBtn.textContent = orig; }, 1700);
        });
      });
    }
    if (rDlBtn) {
      rDlBtn.addEventListener("click", function () {
        if (!curPaper) return;
        var padN = curPaper.num < 10 ? "0" + curPaper.num : String(curPaper.num);
        var blocks = curPages.map(function (p, idx) {
          var safeP = p.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          return "<section style='margin:24px 0;padding:24px;border:1px solid #262630;border-radius:12px;background:#0E0E13'>" +
            "<div style='font-size:12px;color:#87BCCA;margin-bottom:10px;font-weight:600'>PAGE " + (idx + 1) + " OF " + curPages.length + "</div>" +
            "<pre style='white-space:pre-wrap;font-family:system-ui,sans-serif;font-size:15px;line-height:1.65;margin:0;color:#F5F5F7'>" + safeP + "</pre></section>";
        }).join("\n");
        var safeT = curPaper.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        var docHtml = "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>Paper #" + padN + " - " + safeT + "</title></head>" +
          "<body style='max-width:880px;margin:40px auto;padding:0 24px;background:#070709;color:#F5F5F7;font-family:system-ui,sans-serif'>" +
          "<p style='color:#7EE2B8;font-size:12px;letter-spacing:0.08em;text-transform:uppercase'>Nuclide Research · Offline Archival Manuscript #" + padN + " · " + curPaper.date + "</p>" +
          "<h1 style='font-size:28px;line-height:1.2'>" + safeT + "</h1>" +
          "<p style='color:#9A9AA6;font-size:13px;font-family:monospace'>Author: Nicholas Michael Kloster · PDF SHA-256: " + curPaper.sha256 + "</p>" +
          blocks + "</body></html>";
        triggerBlobDownload("Nuclide-Research-Paper-" + padN + ".html", "text/html;charset=utf-8", docHtml);
      });
    }
    if (rPrintBtn) {
      rPrintBtn.addEventListener("click", function () {
        if (singlePageMode) {
          singlePageMode = false;
          renderReaderPages();
        }
        window.print();
      });
    }
    if (rCloseBtn) {
      rCloseBtn.addEventListener("click", function () { readerModal.classList.remove("is-open"); });
      readerModal.addEventListener("click", function (ev) {
        if (ev.target === readerModal) readerModal.classList.remove("is-open");
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        readerModal.classList.remove("is-open");
        var insp = document.getElementById("nuclide-inspector-modal");
        if (insp) insp.classList.remove("is-open");
      }
    });
  }

  /* -----------------------------------------------------------------------
   * 3. Storefront Multi-Product Cart + Interactive Team & Token ROI Calculator
   * ----------------------------------------------------------------------- */
  function computeCartPricing(selectedMap) {
    var chosen = [];
    var rawSum = 0;
    for (var i = 0; i < ALL_IDS.length; i += 1) {
      var id = ALL_IDS[i];
      if (selectedMap[id] && CATALOG[id]) {
        chosen.push(CATALOG[id]);
        rawSum += CATALOG[id].price;
      }
    }
    if (chosen.length === 0) {
      selectedMap.ablation = true;
      chosen.push(CATALOG.ablation);
      rawSum = CATALOG.ablation.price;
    }

    var hasAll6 = chosen.length === 6;
    var hasSec4 = true;
    for (var s = 0; s < SEC_IDS.length; s += 1) {
      if (!selectedMap[SEC_IDS[s]]) { hasSec4 = false; break; }
    }

    var finalTotal = rawSum;
    var skuKey = chosen.length === 1 ? chosen[0].id : "custom";
    var label = chosen.length === 1 ? chosen[0].name : (chosen.length + " Perpetual Products");
    var savingsNote = chosen.length === 1 ? chosen[0].compareNote : "One-time perpetual ownership across all selected tools ($0 renewals).";
    var upgradedRepos = chosen.map(function (c) { return c.repo; });

    if (hasAll6 || rawSum >= 449) {
      finalTotal = 449;
      skuKey = "bundle-vault";
      label = "Nuclide Complete All-Access Vault (All 6 Products)";
      savingsNote = "Auto-applied Complete Vault discount: all 6 commercial products unlocked for $449 (saves $176 off $625 list).";
      upgradedRepos = ALL_IDS.map(function (k) { return CATALOG[k].repo; });
    } else if (hasSec4) {
      var extraSum = 0;
      for (var j = 0; j < chosen.length; j += 1) {
        if (SEC_IDS.indexOf(chosen[j].id) === -1) extraSum += chosen[j].price;
      }
      if (399 + extraSum < finalTotal) {
        finalTotal = 399 + extraSum;
        if (extraSum === 0) {
          skuKey = "bundle-security";
          label = "Security & AI Defense Suite (4 Products)";
          savingsNote = "Auto-applied Security Suite discount: saves $128 off $527 standalone list.";
        } else if (finalTotal >= 449) {
          finalTotal = 449;
          skuKey = "bundle-vault";
          label = "Nuclide Complete All-Access Vault (All 6 Products)";
          savingsNote = "Auto-upgraded to Complete All-Access Vault ($449 for all 6 products, saving $176).";
          upgradedRepos = ALL_IDS.map(function (k) { return CATALOG[k].repo; });
        } else {
          savingsNote = "Auto-applied Security Suite ($399) + add-on savings ($" + (rawSum - finalTotal) + " saved).";
        }
      }
    } else if (rawSum > 399) {
      var onlySec = true;
      for (var m = 0; m < chosen.length; m += 1) {
        if (SEC_IDS.indexOf(chosen[m].id) === -1) { onlySec = false; break; }
      }
      if (onlySec) {
        finalTotal = 399;
        skuKey = "bundle-security";
        label = "Security & AI Defense Suite (4 Products)";
        savingsNote = "Auto-upgraded to full 4-product Security & AI Defense Suite for $399 (saves $128).";
        upgradedRepos = SEC_IDS.map(function (k) { return CATALOG[k].repo; });
      }
    }

    return {
      chosen: chosen,
      rawSum: rawSum,
      finalTotal: finalTotal,
      skuKey: skuKey,
      label: label,
      savingsNote: savingsNote,
      repos: upgradedRepos
    };
  }

  function initRoiCalculator() {
    var panel = document.getElementById("nuclide-roi-calculator");
    if (!panel) return;
    var seatBtns = panel.querySelectorAll("[data-roi-seats]");
    var tokBtns = panel.querySelectorAll("[data-roi-tokens]");
    var outSaved = document.getElementById("roi-year1-savings");
    var outDetail = document.getElementById("roi-breakdown-text");
    var applyBtn = document.getElementById("roi-apply-suite");

    var seats = 3;
    var monthlyCloud = 500;

    function updateRoi() {
      for (var i = 0; i < seatBtns.length; i += 1) {
        var sVal = parseInt(seatBtns[i].getAttribute("data-roi-seats") || "1", 10);
        if (sVal === seats) seatBtns[i].classList.add("is-active");
        else seatBtns[i].classList.remove("is-active");
      }
      for (var j = 0; j < tokBtns.length; j += 1) {
        var tVal = parseInt(tokBtns[j].getAttribute("data-roi-tokens") || "100", 10);
        if (tVal === monthlyCloud) tokBtns[j].classList.add("is-active");
        else tokBtns[j].classList.remove("is-active");
      }
      var legacySeatsYr = seats * 8599;
      var tokenSavedYr = Math.round(monthlyCloud * 12 * 0.9126);
      var nuclideCost = 399; // Security & AI Defense Suite covers whole internal team forever
      var netYr1 = legacySeatsYr + tokenSavedYr - nuclideCost;
      if (outSaved) {
        outSaved.textContent = "$" + netYr1.toLocaleString("en-US") + " saved in Year 1";
      }
      if (outDetail) {
        outDetail.textContent = "Replaces $" + legacySeatsYr.toLocaleString("en-US") + "/yr in per-seat rentals (" + seats + " seat" + (seats > 1 ? "s" : "") + ") + saves ~$" + tokenSavedYr.toLocaleString("en-US") + "/yr in cloud AI tokens (91.26% min-cut reduction) for one flat $399 team purchase.";
      }
    }

    for (var i = 0; i < seatBtns.length; i += 1) {
      (function (b) {
        b.addEventListener("click", function () {
          seats = parseInt(b.getAttribute("data-roi-seats") || "3", 10);
          updateRoi();
        });
      })(seatBtns[i]);
    }
    for (var j = 0; j < tokBtns.length; j += 1) {
      (function (b) {
        b.addEventListener("click", function () {
          monthlyCloud = parseInt(b.getAttribute("data-roi-tokens") || "500", 10);
          updateRoi();
        });
      })(tokBtns[j]);
    }
    if (applyBtn) {
      applyBtn.addEventListener("click", function () {
        var bBtn = document.querySelector('[data-select-bundle="bundle-security"]');
        if (bBtn) bBtn.click();
      });
    }
    updateRoi();
  }

  function initStoreCheckout() {
    var box = document.getElementById("ablation-store-checkout");
    if (!box) return;

    var defaultStripeUrl = (box.getAttribute("data-stripe-url") || "").trim();
    var stripeLinksJson = box.getAttribute("data-stripe-links") || "{}";
    var stripeLinks = {};
    try { stripeLinks = JSON.parse(stripeLinksJson) || {}; } catch (e) { stripeLinks = {}; }
    if (defaultStripeUrl && !stripeLinks.ablation) {
      stripeLinks.ablation = defaultStripeUrl;
    }

    var salesEmail = (box.getAttribute("data-sales-email") || "ablation@nuclide-research.com").trim();
    var scope = "team";
    var selected = {
      "ablation": true,
      "cerotto": false,
      "cryptogate": false,
      "kevlar": false,
      "frontier-os": false,
      "fieldglass": false
    };

    var scopeBtns = box.querySelectorAll("[data-license-scope]");
    var cartChips = box.querySelectorAll("[data-cart-toggle]");
    var catalogToggleBtns = document.querySelectorAll("[data-select-product]");
    var bundleSelectBtns = document.querySelectorAll("[data-select-bundle]");

    var emailInput = document.getElementById("buyer-email");
    var ghInput = document.getElementById("buyer-github");
    var outProduct = document.getElementById("summary-product");
    var outScope = document.getElementById("summary-scope");
    var outTotal = document.getElementById("summary-total-amount");
    var outSavings = document.getElementById("summary-savings-pill");
    var btnBuy = document.getElementById("btn-buy-ablation");
    var btnQuote = document.getElementById("btn-copy-ablation-quote");
    var statusEl = document.getElementById("store-checkout-status");

    function scrollToCheckout() {
      if (box.scrollIntoView) {
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function buildOrderSummary(orderId, pricing) {
      var email = emailInput ? emailInput.value.trim() : "";
      var gh = ghInput ? ghInput.value.trim() : "";
      var scopeLabel = scope === "individual"
        ? "Individual Perpetual (Keep Forever, Updates Included)"
        : "Team & Organization Perpetual (All Internal Seats & Updates Included)";
      var itemNames = pricing.chosen.map(function (c) { return c.name + " ($" + c.price + ")"; }).join(", ");
      return [
        "Nuclide Research - Perpetual Software Order [" + orderId + "]",
        "Order Reference: " + orderId,
        "Package: " + pricing.label,
        "Selected Items: " + itemNames,
        "License Scope: " + scopeLabel,
        "Total One-Time Price: $" + pricing.finalTotal + ".00 USD (0 Subscriptions, Future Updates Included)",
        "Delivery & Receipt Email: " + (email || "[enter email]"),
        "Optional Developer Handle (or Signed Direct Archive Delivery): " + (gh || "Direct Signed Offline Bundle via Email"),
        "Fulfillment: " + pricing.repos.join(", ")
      ].join("\n");
    }

    function refreshUi() {
      var pricing = computeCartPricing(selected);

      for (var i = 0; i < scopeBtns.length; i += 1) {
        var active = scopeBtns[i].getAttribute("data-license-scope") === scope;
        if (active) {
          scopeBtns[i].classList.add("is-active");
          scopeBtns[i].setAttribute("aria-pressed", "true");
        } else {
          scopeBtns[i].classList.remove("is-active");
          scopeBtns[i].setAttribute("aria-pressed", "false");
        }
      }

      for (var c = 0; c < cartChips.length; c += 1) {
        var cid = cartChips[c].getAttribute("data-cart-toggle") || "";
        var on = Boolean(selected[cid]);
        if (on) {
          cartChips[c].classList.add("is-active");
          cartChips[c].setAttribute("aria-pressed", "true");
        } else {
          cartChips[c].classList.remove("is-active");
          cartChips[c].setAttribute("aria-pressed", "false");
        }
      }

      for (var k = 0; k < catalogToggleBtns.length; k += 1) {
        var btn = catalogToggleBtns[k];
        var pid = btn.getAttribute("data-select-product") || "";
        var card = btn.closest ? btn.closest(".product-card") : null;
        var isSel = Boolean(selected[pid]);
        if (card) {
          if (isSel) card.classList.add("is-selected");
          else card.classList.remove("is-selected");
        }
        var pInfo = CATALOG[pid];
        if (pInfo) {
          btn.textContent = isSel
            ? ("Selected in Order ($" + pInfo.price + ") - Checkout Below")
            : ("Add " + pInfo.shortName + " ($" + pInfo.price + " Perpetual)");
          if (isSel) {
            btn.classList.remove("btn-secondary");
            btn.classList.add("btn-primary");
          } else {
            btn.classList.remove("btn-primary");
            btn.classList.add("btn-secondary");
          }
        }
      }

      if (outProduct) outProduct.textContent = pricing.label;
      if (outScope) {
        outScope.textContent = scope === "individual"
          ? "Individual Perpetual (Keep Forever)"
          : "Team Perpetual (Unlimited Internal Seats)";
      }
      if (outTotal) outTotal.textContent = "$" + pricing.finalTotal + " USD";
      if (outSavings) outSavings.textContent = pricing.savingsNote;
      if (btnBuy) {
        btnBuy.textContent = "Purchase Now - $" + pricing.finalTotal + " Perpetual";
      }
      if (btnQuote) {
        btnQuote.textContent = "Copy Formal $" + pricing.finalTotal + " Procurement Quote / PO";
      }
    }

    for (var i = 0; i < scopeBtns.length; i += 1) {
      (function (b) {
        b.addEventListener("click", function () {
          scope = b.getAttribute("data-license-scope") || "team";
          refreshUi();
        });
      })(scopeBtns[i]);
    }

    for (var c = 0; c < cartChips.length; c += 1) {
      (function (chip) {
        chip.addEventListener("click", function () {
          var cid = chip.getAttribute("data-cart-toggle") || "";
          if (!CATALOG[cid]) return;
          var activeCount = 0;
          for (var z = 0; z < ALL_IDS.length; z += 1) {
            if (selected[ALL_IDS[z]]) activeCount += 1;
          }
          if (selected[cid] && activeCount <= 1) {
            if (statusEl) statusEl.textContent = "Keep at least one product selected, or choose another item first.";
            return;
          }
          selected[cid] = !selected[cid];
          refreshUi();
        });
      })(cartChips[c]);
    }

    for (var p = 0; p < catalogToggleBtns.length; p += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-select-product") || "";
          if (!CATALOG[pid]) return;
          if (!selected[pid]) {
            selected[pid] = true;
            refreshUi();
          }
          scrollToCheckout();
        });
      })(catalogToggleBtns[p]);
    }

    for (var b = 0; b < bundleSelectBtns.length; b += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var btype = btn.getAttribute("data-select-bundle") || "";
          for (var z = 0; z < ALL_IDS.length; z += 1) {
            var id = ALL_IDS[z];
            if (btype === "bundle-vault") {
              selected[id] = true;
            } else if (btype === "bundle-security") {
              selected[id] = SEC_IDS.indexOf(id) !== -1;
            } else if (btype === "only-ablation") {
              selected[id] = id === "ablation";
            }
          }
          refreshUi();
          scrollToCheckout();
        });
      })(bundleSelectBtns[b]);
    }

    if (btnBuy) {
      btnBuy.addEventListener("click", function () {
        var pricing = computeCartPricing(selected);
        var email = emailInput ? emailInput.value.trim() : "";
        var gh = ghInput ? ghInput.value.trim() : "";
        var orderId = hashOrderRef((email || "guest") + "|" + (gh || "direct") + "|" + pricing.skuKey + "|" + pricing.finalTotal + "|" + scope + "|" + String(new Date().toISOString().slice(0, 16)));
        var manifest = buildOrderSummary(orderId, pricing);
        var directStripe = (stripeLinks[pricing.skuKey] || "").trim();

        if (directStripe && (directStripe.indexOf("https://") === 0 || directStripe.indexOf("http://") === 0)) {
          var sep = directStripe.indexOf("?") === -1 ? "?" : "&";
          var params = [];
          if (email) params.push("prefilled_email=" + encodeURIComponent(email));
          var ref = (gh ? gh.replace(/[^A-Za-z0-9_.-]/g, "_") : "") || orderId;
          params.push("client_reference_id=" + encodeURIComponent(ref));
          var dest = params.length ? (directStripe + sep + params.join("&")) : directStripe;
          if (statusEl) {
            statusEl.textContent = "Opening Stripe $" + pricing.finalTotal + " Checkout (" + orderId + ")...";
          }
          window.open(dest, "_blank", "noopener,noreferrer");
          return;
        }

        copyToClipboard(manifest, function () {
          var subj = encodeURIComponent("Nuclide Research Order: " + pricing.label + " ($" + pricing.finalTotal + ") [" + orderId + "]");
          var body = encodeURIComponent(manifest + "\n\nPlease send the live $" + pricing.finalTotal + " Stripe card checkout link (or PDF invoice) and signed offline release download.");
          var mailUrl = "mailto:" + salesEmail + "?subject=" + subj + "&body=" + body;
          if (statusEl) {
            statusEl.textContent = "Order " + orderId + " ($" + pricing.finalTotal + ") copied to clipboard. Opening email dispatch to " + salesEmail + " for instant Stripe checkout link & direct signed download.";
          }
          window.open(mailUrl, "_blank", "noopener,noreferrer");
        });
      });
    }

    if (btnQuote) {
      btnQuote.addEventListener("click", function () {
        var pricing = computeCartPricing(selected);
        var email = emailInput ? emailInput.value.trim() : "";
        var gh = ghInput ? ghInput.value.trim() : "";
        var orderId = hashOrderRef("QUOTE|" + email + "|" + gh + "|" + pricing.skuKey + "|" + pricing.finalTotal + "|" + scope);
        var quoteText = buildOrderSummary(orderId, pricing) + "\nNotes: " + pricing.savingsNote;
        copyToClipboard(quoteText, function (ok) {
          if (statusEl) {
            statusEl.textContent = ok
              ? ("Copied formal $" + pricing.finalTotal + " Perpetual License Quote (" + orderId + ") to clipboard.")
              : "Quote generated; copy from order fields or email " + salesEmail + ".";
          }
        });
      });
    }

    refreshUi();
  }

  /* -----------------------------------------------------------------------
   * 4. Interactive On-Site SafeConvert Demo & Direct Zero-Redirect Free Downloads
   * ----------------------------------------------------------------------- */
  function initSafeConvertAndDirectDownloads() {
    var valInp = document.getElementById("sc-demo-value");
    var modeSel = document.getElementById("sc-demo-unit");
    var outRes = document.getElementById("sc-demo-result");
    var safetyPane = document.getElementById("sc-demo-safety-pane");
    var hideBtn = document.getElementById("sc-demo-quick-exit");
    var CODES = { "911": 1, "991": 1, "919": 1, "199": 1, "119": 1, "191": 1, "999": 1, "111": 1 };

    function updateConverter() {
      if (!valInp || !outRes) return;
      var raw = valInp.value.trim();
      if (CODES[raw]) {
        if (safetyPane) safetyPane.classList.remove("is-hidden");
        outRes.textContent = "Discreet Layer-2 Safety Companion unlocked locally (0 network calls). Tap Quick Cover Exit anytime.";
        return;
      }
      var num = parseFloat(raw);
      if (isNaN(num)) {
        outRes.textContent = "Enter any measurement above (or test 911 to preview Layer 2).";
        return;
      }
      var unit = modeSel ? modeSel.value : "km-mi";
      var res = "";
      if (unit === "km-mi") res = num + " km = " + (num * 0.621371).toFixed(4) + " miles";
      else if (unit === "kg-lb") res = num + " kg = " + (num * 2.20462).toFixed(4) + " lbs";
      else if (unit === "c-f") res = num + " °C = " + ((num * 9 / 5) + 32).toFixed(2) + " °F";
      else res = num + " L = " + (num * 0.264172).toFixed(4) + " US gal";
      outRes.textContent = res;
    }

    if (valInp) valInp.addEventListener("input", updateConverter);
    if (modeSel) modeSel.addEventListener("change", updateConverter);
    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        if (safetyPane) safetyPane.classList.add("is-hidden");
        if (valInp) valInp.value = "25";
        updateConverter();
      });
    }

    var dlBtns = document.querySelectorAll("[data-direct-download]");
    for (var i = 0; i < dlBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var kind = btn.getAttribute("data-direct-download") || "";
          if (kind === "metacog-py") {
            var pyCode = [
              "#!/usr/bin/env python3",
              '"""Zoe Operational Metacognition Gate (Standalone Zero-Dependency Python Edition - GPL-3.0, $0.00 Free)."""',
              "from __future__ import annotations",
              "import json, sys",
              "",
              "def candidate_breadth(probs: list[float], threshold: float = 0.05) -> int:",
              '    """Count serious candidate continuations strictly clearing threshold (tail-noise immune)."""',
              "    return sum(1 for p in probs if p > threshold)",
              "",
              "def fourth_power_sharpness(probs: list[float]) -> float:",
              '    """Compute tail-robust l4 sharpness norm without log() tail inflation."""',
              "    s = sum(p * p * p * p for p in probs if p > 0.0)",
              "    return s ** 0.25",
              "",
              "def decide_action(probs: list[float], threshold: float = 0.05) -> dict[str, object]:",
              "    total = sum(probs) or 1.0",
              "    norm = [max(0.0, p) / total for p in probs]",
              "    breadth = candidate_breadth(norm, threshold)",
              "    sharpness = fourth_power_sharpness(norm)",
              "    if sharpness >= 0.58 and breadth <= 2:",
              "        verdict = 'COMMIT_LOCAL'",
              "    elif breadth >= 4:",
              "        verdict = 'ASK_CLARIFYING_QUESTION'",
              "    elif sharpness < 0.28:",
              "        verdict = 'ABSTAIN_OR_ESCALATE_SLICE'",
              "    else:",
              "        verdict = 'DELIBERATE_SECOND_JUDGE'",
              "    return {'verdict': verdict, 'breadth': breadth, 'sharpness': round(sharpness, 4), 'advisory_only': True}",
              "",
              "if __name__ == '__main__':",
              "    sample = [0.65] + [0.35 / 150000.0] * 150000",
              "    print(json.dumps(decide_action(sample), indent=2))"
            ].join("\n") + "\n";
            triggerBlobDownload("zoe_metacog_gate.py", "text/x-python;charset=utf-8", pyCode);
          } else if (kind === "safeconvert-html") {
            var scHtml = [
              "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>",
              "<title>SafeConvert Offline Unit Converter</title>",
              "<style>body{background:#070709;color:#F5F5F7;font-family:system-ui,sans-serif;max-width:560px;margin:36px auto;padding:0 18px}",
              ".card{background:#0E0E13;border:1px solid #282834;border-radius:14px;padding:22px;margin-bottom:16px}",
              "input,select,button{font:inherit;padding:11px 14px;border-radius:10px;border:1px solid #323242;background:#070709;color:#F5F5F7;width:100%;box-sizing:border-box;margin-top:8px}",
              "button{background:#F5F5F7;color:#070709;font-weight:600;cursor:pointer}.hide{display:none}</style></head><body>",
              "<div class='card'><h2>SafeConvert · Offline Unit Converter</h2>",
              "<label>Measurement Value<input id='v' type='text' value='10'></label>",
              "<label>Conversion<select id='u'><option value='km'>Kilometers to Miles</option><option value='kg'>Kilograms to Pounds</option><option value='c'>Celsius to Fahrenheit</option></select></label>",
              "<p id='out' style='color:#7EE2B8;font-weight:600'>10 km = 6.2137 miles</p></div>",
              "<div id='safe' class='card hide'><h3>Discreet Personal Safety Companion (100% Offline)</h3>",
              "<p>Zero network requests are made by this file. If you are in immediate danger, use a safe phone to contact local emergency services (US/Canada 911 · UK 999 · EU 112 · AU 000).</p>",
              "<ul><li>Preserve physical and digital evidence without confronting an abuser.</li><li>Identify a trusted neighbor, shelter, or safe room exit path.</li></ul>",
              "<button id='exit' type='button'>Quick Cover Exit (Return to Converter)</button></div>",
              "<script>var v=document.getElementById('v'),u=document.getElementById('u'),o=document.getElementById('out'),s=document.getElementById('safe');",
              "var c={'911':1,'991':1,'919':1,'199':1,'119':1,'191':1,'999':1,'111':1};",
              "function run(){var t=v.value.trim();if(c[t]){s.classList.remove('hide');o.textContent='Ready';return;}",
              "var n=parseFloat(t);if(isNaN(n)){o.textContent='Enter a value';return;}",
              "o.textContent=u.value==='km'?(n+' km = '+(n*0.621371).toFixed(4)+' mi'):(u.value==='kg'?(n+' kg = '+(n*2.20462).toFixed(4)+' lb'):(n+' C = '+((n*9/5)+32).toFixed(2)+' F'));}",
              "v.oninput=run;u.onchange=run;document.getElementById('exit').onclick=function(){s.classList.add('hide');v.value='10';run();};</script></body></html>"
            ].join("\n");
            triggerBlobDownload("SafeConvert-Offline.html", "text/html;charset=utf-8", scHtml);
          } else if (kind === "zoe-installer-sh") {
            var shCode = [
              "#!/usr/bin/env bash",
              "# Nuclide Research - Free Zoe Workstation Offline Environment Verifier & Quick-Start ($0.00, GPL-3.0)",
              "set -euo pipefail",
              "echo '[Nuclide Research] Checking Python 3.10+ runtime for Free Zoe Workstation...'",
              "python3 -c 'import sys; assert sys.version_info >= (3, 10), \"Python 3.10+ required\"; print(\"Python OK:\", sys.version.split()[0])'",
              "mkdir -p \"$HOME/zoe-free-quickstart\"",
              "cat > \"$HOME/zoe-free-quickstart/zoe_local_check.py\" << 'PYEOF'",
              "import urllib.request, json",
              "print('Zoe Constitutional Invariants: advisory_only=True | sentience_claimed=False | cost=$0.00')",
              "try:",
              "    with urllib.request.urlopen('http://127.0.0.1:8088/health', timeout=2.0) as r:",
              "        print('Local Qwen4-35B-A3B Daemon detected on :8088 -> HTTP', r.status)",
              "except Exception:",
              "    print('No local :8088 model daemon running yet; standalone zero-cloud gate ready.')",
              "PYEOF",
              "python3 \"$HOME/zoe-free-quickstart/zoe_local_check.py\"",
              "echo '[READY] Workspace prepared in ~/zoe-free-quickstart (support: ablation@nuclide-research.com)'"
            ].join("\n") + "\n";
            triggerBlobDownload("install-zoe-free.sh", "text/x-shellscript;charset=utf-8", shCode);
          }
        });
      })(dlBtns[i]);
    }
  }

  /* -----------------------------------------------------------------------
   * 5. Zoe In-Browser Live Co-Pilot (Knows All 39 On-Site Papers & 6 Store Tools)
   * ----------------------------------------------------------------------- */
  function zoeOfflineReply(userMsg) {
    var q = userMsg.toLowerCase();
    if (q.indexOf("diagnos") !== -1 || q.indexOf("prescri") !== -1 || q.indexOf("medical advice") !== -1 || q.indexOf("legal advice") !== -1) {
      return {
        route: "ABSTAIN (Constitutional Boundary)",
        text: "I abstain from clinical, medical, or legal diagnosis. Zoe outputs are strictly computational research advisories (advisory_only=True, clinical_action_authorized=False). Ask me about any of our 39 on-site research papers (#01-#39), our free desktop and phone apps, or our 6 perpetual Store products."
      };
    }
    if (q.indexOf("paper") !== -1 || q.indexOf("nistir") !== -1 || q.indexOf("27") !== -1 || q.indexOf("39") !== -1 || q.indexOf("github") !== -1) {
      return {
        route: "LOCAL COMMIT (All 39 Papers On-Site)",
        text: "All 39 Nuclide Research papers (#01 through #39, including #26 on 91.26% binary token slicing, #27 on NISTIR 8367 Fuzzy-Trace grey-box control, #28 on 16-theorem Information Geometry, and #37 on Adversarial DFIR) are hosted directly on our Research page! You can read, search, print to PDF, or save offline HTML editions right on nuclide-research.com with zero GitHub account or external redirects."
      };
    }
    if (q.indexOf("cerotto") !== -1 || q.indexOf("forensic") !== -1 || q.indexOf("dfir") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · CEROTTO + GEM $149)",
        text: "CEROTTO + GEM ($149 one-time perpetual) is our handwritten C11 (1.18 MB stripped native binary) and GTK3 desktop forensics workbench. You can click 'Preview Output & Specs' right on the Store page to inspect a sample timeline before purchasing."
      };
    }
    if (q.indexOf("kevlar") !== -1 || q.indexOf("mcp") !== -1 || q.indexOf("firewall") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · KEVLAR $79)",
        text: "KEVLAR ($79 one-time perpetual) is our zero-dependency MCP proxy firewall (151/151 tests, 43.6 us latency). It strips hidden prompt injections from MCP tool descriptions, locks the tool registry at handshake, and blocks credential leaks with outbound Egress DLP."
      };
    }
    if (q.indexOf("cryptogate") !== -1 || q.indexOf("cnsa") !== -1 || q.indexOf("quantum") !== -1 || q.indexOf("cbom") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · CryptoGate Pro $99)",
        text: "Nuclide CryptoGate Pro ($99 one-time perpetual) audits codebases offline for Post-Quantum / CNSA 2.0 readiness, emits CycloneDX 1.5 CBOMs and SARIF 2.1.0 alerts, runs active Proof-of-Weakness verifiers with zero false-positive bluffing, verifies PKCS #7 PDF signatures, and includes an 8-lab Cryptanalysis Workbook."
      };
    }
    if (q.indexOf("frontier") !== -1 || q.indexOf("operating system") !== -1 || q.indexOf("cyberdeck") !== -1 || q.indexOf("sid") !== -1) {
      return {
        route: "LOCAL COMMIT (Store · Zoe Frontier OS $59)",
        text: "Zoe Frontier OS ($59 one-time perpetual) is our zero-dependency pure-Python creative desktop operating system: GEM 3.1 window manager, Desktop Publisher, original ZoeMono typeface, 9-voice MOS 6581 SID synthesizer, Logo, 1980s BASIC, Forth, 6-DOF Flight Sim, plus 13 watertight printable STL files for the folding tri-screen cyberdeck."
      };
    }
    if (q.indexOf("fieldglass") !== -1 || q.indexOf("phone") !== -1 || q.indexOf("mobile") !== -1 || q.indexOf("safeconvert") !== -1 || q.indexOf("app") !== -1) {
      return {
        route: "LOCAL COMMIT (Phone & Mobile Apps)",
        text: "Right below this chat on the Zoe (Free) page, you can test SafeConvert live in your browser and download SafeConvert-Offline.html ($0.00, zero network requests), explore Zoe Mobile Companion ($0.00, 23 offline Zapps on Android & iOS), or visit the Store for Fieldglass Studio ($39 perpetual 4K phone-to-SVG & Braille pipeline)."
      };
    }
    if (q.indexOf("bundle") !== -1 || q.indexOf("store") !== -1 || q.indexOf("buy") !== -1 || q.indexOf("price") !== -1 || q.indexOf("cost") !== -1 || q.indexOf("ablation") !== -1) {
      return {
        route: "LOCAL COMMIT (Nuclide Store Catalog)",
        text: "Zoe, SafeConvert, and all 39 on-site papers are 100% free ($0.00). In our Store (/ablation), every paid tool is a one-time perpetual license with teams and updates included: ABLATION + GEM ($200), CEROTTO + GEM ($149), CryptoGate Pro ($99), KEVLAR ($79), Zoe Frontier OS ($59), Fieldglass Studio ($39), Security Suite ($399, save $128), or Complete Vault ($449 for all 6, save $176)."
      };
    }
    if (q.indexOf("91.26") !== -1 || q.indexOf("token") !== -1 || q.indexOf("partition") !== -1 || q.indexOf("min-cut") !== -1 || q.indexOf("slice") !== -1) {
      return {
        route: "LOCAL COMMIT (Paper #26 On-Site)",
        text: "Across the 30-task stripped-binary benchmark (Paper #26, readable in full on our Research page), Zoe handles deterministic boilerplate locally at $0.00 and uses control-flow min-cut slicing on ambiguous multi-sink functions, cutting billed cloud tokens by 91.26% (16,255 down to 1,217 tokens)."
      };
    }
    if (q.indexOf("shannon") !== -1 || q.indexOf("entropy") !== -1 || q.indexOf("metacog") !== -1 || q.indexOf("sharpness") !== -1 || q.indexOf("150") !== -1) {
      return {
        route: "LOCAL COMMIT (Papers #19-#25 On-Site)",
        text: "On modern 150,000-token vocabularies, tiny probability dust across thousands of irrelevant tail tokens inflates Shannon entropy even when a model has a clear 65% winner. Zoe replaces raw entropy with tail-robust fourth-power sharpness and thresholded candidate breadth, raising local $0 routing from 17% to 79% (read Papers #19-#25 directly on our Research tab)."
      };
    }
    return {
      route: "LOCAL COMMIT ($0.00 Browser Co-Pilot)",
      text: "Hello! Everything on nuclide-research.com now works 100% on-site without needing a GitHub account or leaving the domain. Ask me about reading any of our 39 on-site papers (#01-#39), trying SafeConvert live below, downloading the standalone Metacognition Gate (.py), or previewing our 6 perpetual Store products ($39-$200)."
    };
  }

  function initZoeChat() {
    var studio = document.getElementById("zoe-chat-studio");
    if (!studio) return;

    var log = document.getElementById("zoe-chat-log");
    var input = document.getElementById("zoe-chat-input");
    var sendBtn = document.getElementById("zoe-chat-send");
    var clearBtn = document.getElementById("zoe-chat-clear");
    var localToggle = document.getElementById("zoe-connect-local");
    var modeBadge = document.getElementById("zoe-mode-badge");
    var chips = studio.querySelectorAll("[data-zoe-prompt]");
    var useLocalDaemon = false;
    var history = [];

    function appendTurn(role, text, meta) {
      if (!log) return;
      var row = document.createElement("div");
      row.className = role === "user" ? "chat-msg chat-msg-user" : "chat-msg chat-msg-zoe";
      var head = document.createElement("div");
      head.className = "chat-msg-head";
      head.textContent = role === "user" ? "You" : ("Zoe · " + (meta || "$0.00 Browser Co-Pilot"));
      var body = document.createElement("p");
      body.className = "chat-msg-body";
      body.textContent = text;
      row.appendChild(head);
      row.appendChild(body);
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
    }

    function sendPrompt(rawText) {
      var msg = (rawText || "").trim();
      if (!msg) return;
      appendTurn("user", msg, "");
      history.push({ role: "user", content: msg });
      if (input) input.value = "";

      if (useLocalDaemon && window.fetch) {
        fetch("http://127.0.0.1:8088/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "qwen4-35b-a3b",
            messages: [{ role: "system", content: "You are Zoe by Nuclide Research. Give concise, grounded, advisory-only technical answers." }].concat(history.slice(-6)),
            max_tokens: 260,
            temperature: 0.2
          })
        }).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        }).then(function (data) {
          var reply = (((data.choices || [])[0] || {}).message || {}).content || "";
          reply = reply.replace(/<think>[\s\S]*?<\/think>/g, "").trim() || "Local daemon responded with empty text.";
          history.push({ role: "assistant", content: reply });
          appendTurn("zoe", reply, "Local Qwen4-35B-A3B (127.0.0.1:8088 · $0.00)");
        }).catch(function () {
          var fb = zoeOfflineReply(msg);
          history.push({ role: "assistant", content: fb.text });
          appendTurn("zoe", fb.text + " (Note: 127.0.0.1:8088 was not detected on this device, so the built-in browser co-pilot answered instead.)", fb.route);
        });
        return;
      }

      var ans = zoeOfflineReply(msg);
      history.push({ role: "assistant", content: ans.text });
      appendTurn("zoe", ans.text, ans.route);
    }

    if (sendBtn) {
      sendBtn.addEventListener("click", function () {
        sendPrompt(input ? input.value : "");
      });
    }
    if (input) {
      input.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && !ev.shiftKey) {
          ev.preventDefault();
          sendPrompt(input.value);
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        history = [];
        if (log) {
          log.innerHTML = "";
          appendTurn("zoe", "Conversation cleared. Ask me about any of our 39 on-site papers, live SafeConvert & free tools below, or our 6 perpetual Store products.", "READY · $0.00");
        }
      });
    }
    if (localToggle) {
      localToggle.addEventListener("click", function () {
        useLocalDaemon = !useLocalDaemon;
        localToggle.setAttribute("aria-pressed", useLocalDaemon ? "true" : "false");
        if (useLocalDaemon) {
          localToggle.classList.add("is-active");
          localToggle.textContent = "Local Daemon Enabled (127.0.0.1:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Local Qwen4 Daemon (127.0.0.1:8088) with Browser Fallback";
        } else {
          localToggle.classList.remove("is-active");
          localToggle.textContent = "Connect Local Zoe (127.0.0.1:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Instant In-Browser Zoe Co-Pilot ($0.00 · Zero Install)";
        }
      });
    }
    for (var i = 0; i < chips.length; i += 1) {
      (function (chip) {
        chip.addEventListener("click", function () {
          sendPrompt(chip.getAttribute("data-zoe-prompt") || "");
        });
      })(chips[i]);
    }
  }

  function bootAll() {
    initCopyButtons();
    initInspectorTriggers();
    initPaperReaderAndFilter();
    initRoiCalculator();
    initStoreCheckout();
    initSafeConvertAndDirectDownloads();
    initZoeChat();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
