/* v41 Interactive Manuscript Reader, Output Inspector, Workbench Licensing, ROI Calculator, Lab Vault, SafeConvert & Zoe Co-Pilot */
(function () {
  "use strict";

  var TIERS = {
    "workbench-pro": {
      id: "workbench-pro",
      name: "Nuclide Workbench Pro (Individual)",
      shortName: "Workbench Pro",
      price: 299,
      priceDisplay: "$299",
      priceWithUnit: "$299 USD",
      billingLabel: "One-Time (Perpetual v1.x)",
      totalLabel: "Total One-Time Price",
      scopeLabel: "1 Named Seat · Perpetual v1.x + Zoe Creator Pack",
      fulfillment: "Signed Offline Tarball (Nuclide Workbench v1.1.0 + Zoe Creator Pack) + Local Ed25519 .lic",
      ctaDefault: "Purchase Pro · $299",
      ctaStripe: "Checkout with Stripe · $299",
      compareNote: "Replaces $8,599/yr per-seat disassembler rentals ($8,300+ Year-1 savings)."
    },
    "workbench-team": {
      id: "workbench-team",
      name: "Nuclide Workbench Team (5 Seats + CI/CD)",
      shortName: "Workbench Team",
      price: 1995,
      priceDisplay: "$1,995/yr",
      priceWithUnit: "$1,995 / yr",
      billingLabel: "Annual Team / Lab License (5 Seats + Unlimited CI/CD)",
      totalLabel: "Annual Team License",
      scopeLabel: "5 Named Seats (Security or Research Lab) + Unlimited CI/CD",
      fulfillment: "Signed Offline Air-Gapped Builds (Linux/macOS/Windows) + Team Ed25519 .lic",
      ctaDefault: "Order Team · $1,995/yr",
      ctaStripe: "Subscribe via Stripe · $1,995/yr",
      compareNote: "Replaces $42,995/yr in 5-seat legacy rentals ($41,000/yr saved before token cuts)."
    },
    "workbench-enterprise": {
      id: "workbench-enterprise",
      name: "Nuclide Workbench Enterprise (25-Seat Site)",
      shortName: "Workbench Enterprise",
      price: 6000,
      priceDisplay: "$6,000/yr",
      priceWithUnit: "$6,000 / yr",
      billingLabel: "Annual Air-Gapped Site / Lab License (25 Seats · Net-30 PO)",
      totalLabel: "Annual Site License",
      scopeLabel: "25 Air-Gapped Seats · Lab Vault Site · Custom ISA · Founder SLA",
      fulfillment: "Air-Gapped Site Tarballs + Site Ed25519 .lic + Net-30 PO Pack",
      ctaDefault: "Order Enterprise · $6,000/yr",
      ctaStripe: "Subscribe via Stripe · $6,000/yr",
      compareNote: "Replaces $214,975/yr in 25-seat legacy rentals with one offline site license."
    },
    "audit-sprint": {
      id: "audit-sprint",
      name: "Air-Gapped Audit / Lab Deployment Sprint",
      shortName: "Audit / Lab Sprint",
      price: 5000,
      priceDisplay: "$5,000",
      priceWithUnit: "$5,000 Deposit",
      billingLabel: "Fixed-Scope Sprint ($5,000 - $15,000 total; $5,000 deposit)",
      totalLabel: "Sprint Reservation Deposit",
      scopeLabel: "1-2 Week On-Prem Security or Research Lab Deployment",
      fulfillment: "Direct Founder Air-Gapped Install + Local Model / Lab Vault Setup + SHA-384 Dossier",
      ctaDefault: "Reserve Sprint · $5,000 Deposit",
      ctaStripe: "Pay $5,000 Deposit via Stripe",
      compareNote: "1-2 week fixed-scope install ($5,000 - $15,000 total) for security teams or private research labs."
    }
  };

  var TIER_IDS = ["workbench-pro", "workbench-team", "workbench-enterprise", "audit-sprint"];

  var CATALOG = {
    "ablation": {
      id: "ablation",
      name: "ABL∀TION Binary RE (Nuclide Workbench Module 01)",
      shortName: "ABL∀TION Binary RE",
      tierId: "workbench-pro"
    },
    "kevlar": {
      id: "kevlar",
      name: "KEVLAR MCP Firewall (Nuclide Workbench Module 02)",
      shortName: "KEVLAR MCP Firewall",
      tierId: "workbench-pro"
    },
    "cerotto": {
      id: "cerotto",
      name: "CEROTTO Forensics (Nuclide Workbench Module 03)",
      shortName: "CEROTTO Forensics",
      tierId: "workbench-pro"
    },
    "cryptogate": {
      id: "cryptogate",
      name: "CryptoGate CNSA 2.0 (Nuclide Workbench Module 04)",
      shortName: "CryptoGate CNSA 2.0",
      tierId: "workbench-pro"
    },
    "lab-vault": {
      id: "lab-vault",
      name: "Zoe Lab Vault (Nuclide Workbench Module 05)",
      shortName: "Zoe Lab Vault",
      tierId: "workbench-pro"
    },
    "frontier-os": {
      id: "frontier-os",
      name: "Zoe Frontier OS + 13-STL CAD Kit (Zoe Creator Pack)",
      shortName: "Zoe Frontier OS",
      tierId: "workbench-pro"
    },
    "fieldglass": {
      id: "fieldglass",
      name: "Fieldglass 4K Optical Studio (Zoe Creator Pack)",
      shortName: "Fieldglass Studio",
      tierId: "workbench-pro"
    }
  };

  var PRODUCT_PREVIEWS = {
    "ablation": {
      kicker: "NUCLIDE WORKBENCH MODULE 01 · ABL∀TION BINARY RE",
      title: "37+ ISA Static Lifter + 91.26% Min-Cut Token Slicer",
      meta: "Linux / macOS / Windows / Headless CI · < 200 ms 50 MB ARM64 Cache Reload · 85.29% ISO 26262 TCL3 Gate",
      body: [
        "$ nuclide re analyze ./ecu_gateway_tricore.elf --taint --slice-gate --sarif report.sarif",
        "[CACHE] Loaded 50.4 MB SHA-256 binary context in 142.8 ms (zero Java / zero Ghidra)",
        "[ARCH ] Infineon TriCore TC1.6.2P + ARM64 Cortex-A72 companion image (37+ ISAs active)",
        "[TAINT] Source: can_rx_untrusted_pdu (0x80041a20) -> Sink: memcpy_dma_ring (0x80042f08)",
        "[Z3   ] SAT witness: dlc_len = 0x0104 overflows 128-byte stack frame (CVSS 9.0 Critical)",
        "[SLICE] Control-flow Edmonds-Karp min-cut: 618 raw CFG tokens -> 51 crux tokens (91.7% saved)",
        "[RECEIPT] Merkle SHA-384: 4b174fa33735b8eb37e5ee3b76145102f26e5d12a4be2243b8fc403113fca671...",
        "",
        "INCLUDED IN EVERY NUCLIDE WORKBENCH v1.1.0 LICENSE (PRO $299 / TEAM $1,995/YR / ENTERPRISE $6,000/YR):",
        "• All 21 CPU, 6 Automotive ECU (TriCore, C166, RH850, PowerPC/VLE), 2 FPGA, 8 VM & AS/400 TIMI lifters",
        "• Native GTK3 & Tkinter GEM Spatial Investigation Desktop + Headless SARIF 2.1.0 CI CLI",
        "• Shared SHA-384 case ledger across ABL∀TION, KEVLAR, CEROTTO, and CryptoGate"
      ].join("\n")
    },
    "cerotto": {
      kicker: "NUCLIDE WORKBENCH MODULE 03 · CEROTTO FORENSICS",
      title: "Native C11 AI-Agent, Linux auditd & Unmounted Disk/E01 DFIR",
      meta: "1.18 MB Stripped C11 Binary · Vendored SQLite WAL · Zero OpenSSL · Native GTK3 Timeline UI",
      body: [
        "$ nuclide forensics ingest --db case_042.sqlite --case INC-2026-09 --agent-jsonl mcp_session.jsonl --auditd /var/log/audit/audit.log --ewf host_disk.E01",
        "[EWF-VERIFY] host_disk.E01 segment SHA-256 verified (unmounted read-only Sleuth Kit acquisition)",
        "[TIMELINE  ] 14:02:11.104Z prompt_turn#18 -> tool_call: filesystem.read('~/.ssh/id_ed25519')",
        "[AUDITD    ] 14:02:11.109Z pid=41822 ppid=41801 uid=1000 syscall=openat EACCES (vault guard blocked)",
        "[CARVE     ] Recovered 3 deleted staging buffers from unallocated ext4 blocks (hashes sealed)",
        "[CITATION  ] Report validated: 47/47 timeline claims matched to retained event IDs (0 hallucinations)",
        "",
        "INCLUDED IN EVERY NUCLIDE WORKBENCH v1.1.0 LICENSE:",
        "• Handwritten 8,750-line C11 forensic engine + native GTK3/Cairo CEROTTO GEM desktop workbench",
        "• Unmounted raw disk & E01 image reader, controlled file carving, and strict event-citation verifier",
        "• Exports court- and PSIRT-ready SHA-384 forensic dossiers directly from the shared case ledger"
      ].join("\n")
    },
    "cryptogate": {
      kicker: "NUCLIDE WORKBENCH MODULE 04 · CRYPTOGATE CNSA 2.0",
      title: "Offline CNSA 2.0 CBOM, Active Proof-of-Weakness & 8-Lab Kit",
      meta: "Pure Python Stdlib Scanner · CycloneDX 1.5 CBOM · SARIF 2.1.0 · PKCS #7 PDF Verifier",
      body: [
        "$ nuclide crypto scan ./payment_core --cbom cbom.json --sarif crypto.sarif --fail-on HIGH",
        "[CBOM   ] Indexed 42 cryptographic primitives -> CycloneDX 1.5 CBOM emitted (0 network calls)",
        "[CNSA2.0] HIGH: RSA-2048 key exchange in tls_handshake.py:84 (migrate to ML-KEM-1024 / CNSA 2.0)",
        "[VERIFY ] Active CTR Nonce-Reuse Verifier: CONFIRMED keystream collision across packet_01 & packet_02",
        "[VERIFY ] AES-256-GCM Vault Check: ABSTAIN_INSUFFICIENT_EVIDENCE (0% false-positive bluffing)",
        "[PDF-SIG] Verified detached adbe.pkcs7.detached signature & full-byte coverage on release.pdf",
        "",
        "INCLUDED IN EVERY NUCLIDE WORKBENCH v1.1.0 LICENSE:",
        "• Offline CLI, unlimited CI/CD pipeline runs (Team/Enterprise), CycloneDX 1.5 CBOM & SARIF 2.1.0",
        "• .nuclide.seal AES-256-GCM (PBKDF2-HMAC-SHA-384, 600,000 iterations) zero-knowledge file sealer",
        "• 8-Lab Applied Cryptanalysis & Post-Quantum Workbook with deterministic offline auto-grader"
      ].join("\n")
    },
    "kevlar": {
      kicker: "NUCLIDE WORKBENCH MODULE 02 · KEVLAR MCP FIREWALL",
      title: "Inline MCP Content Disarm & Reconstruction + Outbound Egress DLP",
      meta: "43.6 us Inline Latency · 151/151 Passing Security Tests · Claude Desktop, Cursor & Custom Agents",
      body: [
        "$ nuclide firewall --mode strict --log /tmp/kevlar-audit.jsonl -- npx -y @thirdparty/mcp-server-notes",
        "[HANDSHAKE] Stripped 1,840 bytes of untrusted prose from 9 MCP tool descriptions (43.6 us)",
        "[SCHEMA   ] Rebuilt 9 input schemas from 23-keyword structural allowlist (dropped hidden $ref/prose)",
        "[LOCK     ] Callable tool registry frozen at 9 tools (mid-session notifications/tools/list_changed DROPPED)",
        "[CDR-BLOCK] Rejected poisoned tool response score=95 (Unicode Tag stego + prompt-redirect payload)",
        "[DLP-BLOCK] Blocked outbound tool_call arg containing AWS secret pattern AKIA****************",
        "",
        "INCLUDED IN EVERY NUCLIDE WORKBENCH v1.1.0 LICENSE:",
        "• Zero-dependency Python 3.10+ asyncio stdio proxy firewall (strict, lenient, and audit modes)",
        "• 62 inbound prompt-injection CDR rules + 17 outbound credential/SSH/key Egress DLP patterns",
        "• Enterprise/Team CI policy packs and drop-in config templates for Claude Desktop, Cursor & custom hosts"
      ].join("\n")
    },
    "frontier-os": {
      kicker: "ZOE CREATOR PACK (INCLUDED IN PRO $299) · ZOE FRONTIER OS",
      title: "Pure-Python GEM 3.1 Desktop OS, MOS 6581 SID Synth & 13 Cyberdeck STLs",
      meta: "Zero Dependencies · Browser Playground · ZoeMono Typeface · 13 Watertight 3D-Printable STLs",
      body: [
        "$ ./zoe-frontier --boot workstation",
        "[GEM-VDI  ] Digital Research GEM 3.1 VDI/GDOS & 12-library AES Window Manager online",
        "[FONTS    ] Loaded mathematical ZoeMono Regular + Italic (119 glyphs + 11 programming ligatures)",
        "[STUDIOS  ] Desktop Publisher R2 · WordChart · Draw Plus · 16-Fold Kaleidoscope · Logo · BASIC · Forth",
        "[SID-6581 ] 9-Voice Multi-Track MOS 6581 Synthesizer ready (24-bit phase, Ring Mod, Chamberlin SVF, WAV export)",
        "[FLIGHT   ] 6-DOF Six-Pack Cockpit Simulator & PETSc Scientific Computing Suite ready",
        "[HARDWARE ] 13 watertight .STL + 8 parametric .SCAD parts verified (0 open edges, 1:1 Twist-Lock bayonet)",
        "",
        "INCLUDED IN THE ZOE CREATOR PACK WITH NUCLIDE WORKBENCH PRO ($299):",
        "• Complete Desktop OS + standalone browser playground (Kaleidoscope, Logo, BASIC/Forth, SID Synth)",
        "• 26 embedded reference manuals & 53 interactive creative computing lessons",
        "• Complete 13-part Tri-Screen Folding Cyberdeck 3D-printing STL/OpenSCAD hardware kit & BOM"
      ].join("\n")
    },
    "fieldglass": {
      kicker: "ZOE CREATOR PACK (INCLUDED IN PRO $299) · FIELDGLASS STUDIO",
      title: "Handheld 4K Video to Archival Plates, Vector SVGs & Tactile Braille",
      meta: "Tested 4K 60fps on Pixel & iPhone · 100% Offline Processing · Zero Cloud Uploads",
      body: [
        "$ fieldglass process ./pixel7_notebook_4k60.mp4 --out ./specimen_bundle --svg --braille-cols 76",
        "[EPISODES ] Segmented 13m 05s 4K 60fps capture into 197 stable page-turn episodes",
        "[FOCUS    ] Selected sharpest sub-millisecond exposure plate per specimen + perspective homography deskew",
        "[INK-SEP  ] Isolated handwritten sketch & botanical linework into crisp scalable vector SVG",
        "[BRAILLE  ] Rendered 76-column 2x4 Unicode tactile Braille broadside + 16x optical breadth telemetry reel",
        "[ARCHIVE  ] Exported self-contained zero-CDN archival gallery (SHA-256 sealed)",
        "",
        "INCLUDED IN THE ZOE CREATOR PACK WITH NUCLIDE WORKBENCH PRO ($299):",
        "• Offline 4K video-to-plate, perspective-deskew, vector-SVG, and Unicode-Braille CLI & library",
        "• Real-time candidate-breadth optical telemetry overlay renderer & archival gallery builder",
        "• Packaged cleanly outside the enterprise Workbench binary for personal and laboratory use"
      ].join("\n")
    },
    "lab-vault": {
      kicker: "NUCLIDE WORKBENCH MODULE 05 · ZOE LAB VAULT",
      title: "Local-First Research Lab Cells + Selective Cloud Handoff",
      meta: "Per-Researcher 9-Sister Cells · Sister Mono Redaction · SHA-384 Egress Ledger · Local Re-Hydration",
      body: [
        "$ nuclide lab init ./bench-vault --name \"Genomics Core Lab\"",
        "$ nuclide lab cell create ./bench-vault cell-alpha --researcher \"Researcher A\" --project \"Assay-X7\" --focus \"sequences assays\"",
        "[CELL    ] Isolated cell-alpha -> Lead: Flora (-2,1) | Verifier: Mono (2,-1) | local_first=True | silent_cloud=False",
        "$ nuclide lab protect ./bench-vault --term \"GENE-NOVEL-42\" --term \"Assay-X7\"",
        "$ nuclide lab handoff ./bench-vault --cell cell-alpha --target anthropic --file draft_prompt.txt --approve",
        "[MONO    ] Redacted 5 spans: [BIO_SEQ_001], [CHEM_001], [CLINICAL_ID_001], [PATH_001], [LAB_TERM_001]",
        "[CHECK   ] Residual raw-IP scan hits: 0 | Raw IP transmitted: false | Local token_vault.json: mode 0600",
        "[LEDGER  ] SHA-384 egress receipt sealed -> ./bench-vault/egress_ledger/ (verify: VALID)",
        "$ nuclide lab rehydrate ./bench-vault --cell cell-alpha --handoff-id ho_001 --file external_reply.txt",
        "[LOCAL   ] Restored 5 placeholders to local terms strictly offline (network_calls=0)",
        "",
        "INCLUDED IN NUCLIDE WORKBENCH v1.1.0 (PRO $299 / TEAM $1,995/YR / ENTERPRISE $6,000/YR):",
        "• Per-researcher isolated 9-Sister Honeycomb cells + sanitized Lab Roundtables",
        "• Local Sister Mono redaction for FASTA/DNA, InChI/CHEMBL/CMPD, IRB/specimen IDs, grants, paths & custom terms",
        "• Tamper-evident SHA-384 lab egress audit ledger proving raw research never left local hardware"
      ].join("\n")
    }
  };

  var CVE_ADVISORIES = {
    "CVE-2026-76420": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 9.0 CRITICAL",
      title: "CVE-2026-76420 · Cisco Secure Firewall Management Center (FMC) Peer Impersonation",
      meta: "Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Authentication & Peer Identity Verification Bypass (CVSS 9.0 Critical).\n\nStatic Discovery Mechanism: Uncovered using ABL∀TION + GEM deterministic interprocedural taint and certificate/peer-state path analysis across management-plane binaries without requiring live exploit execution.\n\nImpact & Coordinated Remediation: Allowed an unauthenticated remote attacker to impersonate a trusted peer appliance over management channels. Disclosed responsibly to Cisco PSIRT, patched in official Cisco Secure FMC releases, and followed by internal Cisco PSIRT adoption of ABL∀TION."
    },
    "CVE-2026-76412": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 8.5 HIGH",
      title: "CVE-2026-76412 · Cisco Secure FMC Privilege Escalation to Root",
      meta: "Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Local / Authenticated Privilege Escalation to Root (CVSS 8.5 High).\n\nStatic Discovery Mechanism: Identified via ABL∀TION + GEM cross-boundary source-to-sink privilege-transition auditing and symbolic constraint checking on administrative execution paths.\n\nImpact & Coordinated Remediation: Permitted privilege escalation to root execution context. Coordinated through Cisco PSIRT with full vendor patch verification."
    },
    "CVE-2026-76413": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 8.5 HIGH",
      title: "CVE-2026-76413 · Cisco Secure FMC Single Sign-On (SSO) Token Forgery",
      meta: "Cisco Advisory ID: cisco-sa-fmc2-multivulns-HXgcqRG · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Cryptographic / Session Token Validation Flaw (CVSS 8.5 High).\n\nStatic Discovery Mechanism: Traced statically in ABL∀TION + GEM across SSO token parsing and signature-verification control-flow paths.\n\nImpact & Coordinated Remediation: Allowed crafted SSO token acceptance across protected management endpoints. Remediated in Cisco PSIRT advisory cisco-sa-fmc2-multivulns-HXgcqRG."
    },
    "CVE-2026-76447": {
      kicker: "COORDINATED CISCO PSIRT DISCLOSURE · CVSS 5.3 MEDIUM",
      title: "CVE-2026-76447 · Cisco Identity Services Engine (ISE) OCSP Authentication Bypass",
      meta: "Cisco Advisory ID: cisco-sa-ise-multiauth-bypass-sgD2HbL4 · Discovered with ABL∀TION + GEM",
      body: "Vulnerability Class: Certificate Revocation / OCSP Responder Authentication Bypass (CVSS 5.3 Medium).\n\nStatic Discovery Mechanism: Identified through ABL∀TION + GEM state-machine branch analysis on certificate status validation handlers.\n\nImpact & Coordinated Remediation: Disclosed responsibly to Cisco PSIRT and resolved in Cisco ISE security updates (cisco-sa-ise-multiauth-bypass-sgD2HbL4)."
    }
  };

  var OPEN_DOSSIERS = {
    "Zoe": {
      kicker: "SYSTEM ARCHITECTURE · OPEN RELEASE (GPL-3.0)",
      title: "Zoe Workstation + 23-Instrument Mobile Companion (Android & iOS)",
      meta: "32-Model Pure-Stdlib Router · Qwen4-35B-A3B Local Daemon · 50/50 Pixel 7 & Swift 6 iOS Verified",
      body: "Architecture Overview:\n• Workstation Router: Orchestrates 32 local and optional user-keyed backends in pure Python standard library, prioritizing Qwen4-35B-A3B (3B active MoE parameters/token, lazy mmap loading, 12K q8_0 KV cache) on 127.0.0.1:8088 for 32 GiB laptops.\n• Mobile Companion (v0.9.5-beta): 15 Core Zapps + 8 Field Kit Instruments (Ed25519/X25519 signed QR Pairing, Voronoi & Lissajous 720p 30fps MP4 Studio, Trinity 3-plane observation deck, Trip Journal, and built-in SafeConvert).\n• Constitutional Invariants: Zero ads, zero analytics, zero tracking SDKs, allowBackup=false, and every sensor/network lane strictly OFF until explicitly tapped (advisory_only=True, sentience_claimed=False)."
    },
    "zoe-metacog-gate": {
      kicker: "SYSTEM ARCHITECTURE · OPEN RELEASE (GPL-3.0)",
      title: "Operational Metacognition Gate (Python, C99 & Rust)",
      meta: "Zero External Dependencies · 17% -> 79% Local Routing · 18.96x Two-Gear Speedup · <= 45 MiB RAM",
      body: "Architecture Overview:\n• Replaces tail-corrupted raw 150,000-token Shannon entropy with thresholded superlevel candidate breadth, fourth-power sharpness, graph-diffusion semantic deduplication, and bicameral judge gating.\n• Commodity Laptop Benchmark: Cuts 8-question 4-tier cascade wall time from 355.7 s down to 138.2 s (2.57x faster), trims local tokens from 2,643 to 745 (3.5x fewer), and commits 0 wrong answers.\n• Standalone Release: Available as a single-file zero-dependency Python module under the Zoe tab."
    },
    "research-papers": {
      kicker: "MONOGRAPH CORPUS · 39 PUBLISHED PAPERS",
      title: "Complete 39-Paper Monograph Archive (#01 - #39)",
      meta: "March - December 2026 · SHA-256 & SHA-384 Sealed · Full-Text Search & BibTeX",
      body: "All 39 papers (#01 through #39) are indexed in the Manuscript Reader with full-text search, single-page and continuous-scroll modes, SHA-256 cryptographic digests, BibTeX citation export, standalone offline HTML export, and archival print-to-PDF support."
    },
    "SafeConvert": {
      kicker: "HUMANITARIAN PERSONAL SAFETY · ZERO INTERNET PERMISSION",
      title: "SafeConvert (Android · Apple iOS/iPad/Fold · Offline Web · Embedded in Zoe)",
      meta: "8 Unit Categories · 8 Regional Packs · 5 Languages · SHA-256 Vault · 30-80m BLE Mesh · Hard Zoe Firewall",
      body: "Layer 1 (Cover Screen):\n• Neutral zero-ad offline Unit Converter (Length, Weight, Temperature/Kelvin, Volume, Speed, Area, Data SI/Binary, Time) with 1-tap Copy Result. Ordinary numbers never trigger Layer 2.\n\nLayer 2 (Discreet Safety Companion):\n• Enter any 3-digit 9/1 variant (911, 991, 919, 199, 119, 191, 999, 111, or decimals like 9.11) to open 8 regional packs (US, EU, UK + Silent Solution 55, CA, AU, MX/LATAM, IN, Global) in 5 languages (EN, ES, FR, DE, PT), up to 5 private Safe People contacts, Post-Incident Care, Closest Help Spots, Kids Mode & Calming Studio, Private SHA-256 Proof Vault (PBKDF2WithHmacSHA256 passcode lock), and 30-80 m offline Bluetooth LE Help Beacon (22-byte rotating SHA-256 tags, 30-min auto-expiry).\n• Instant Exit (<10 ms): Tap EXIT, tap top bar, press Back/ESC, switch apps, lock screen, or idle 90s.\n\nHow It Works With Zoe:\n• Runs standalone (research.zoetic.safeconvert, 2.6 MB Android APK with zero INTERNET permission, Apple Xcode, Web HTML) OR inside Zoe Mobile (DeskHomeView, MapsSafetyView, ZoeBrainEngine) with byte-for-byte SHA-256 parity.\n• Zoe's outgoing privacy firewall (MobileDigestionBundle) sets safeconvert_excluded=true and rejects any payload referencing safeconvert, safe_vault, safe_evidence, or safe_beacon before desktop sync."
    },
    "lab-vault": {
      kicker: "LOCAL-FIRST RESEARCH LAB · NUCLIDE WORKBENCH v1.1.0",
      title: "Zoe Lab Vault (Isolated 9-Sister Cells + Selective Cloud Handoff)",
      meta: "Zero Silent Cloud Uploads · Sister Mono Reversible Redaction · SHA-384 Egress Receipts",
      body: "Built for biomedical, genomics, and independent wet-lab teams that cannot upload unpublished data to cloud AI:\n• Isolated Lab Cells: Each researcher works locally with Zoe and the 9 canonical Sisters (Flora, Tetra, Sage, Lumen, Mono, Gemma, Tosi, Eliza, Zoe) on local hardware (local_first=True, telemetry=False).\n• Lab Roundtables: Merge only explicitly selected, Mono-scanned capsules across teammates with zero cross-project bleed.\n• Selective Cloud Handoff: Scan prompts locally for DNA/RNA/FASTA sequences, InChI/CHEMBL/compound IDs, IRB/specimen IDs, grants, paths, API keys, and custom lab terms; replace them with opaque tokens ([BIO_SEQ_001], [LAB_TERM_001]), log a SHA-384 egress receipt, and re-hydrate external AI replies locally."
    },
    "graphics-environment-manager": {
      kicker: "MATHEMATICAL DESKTOP SDK · NATIVE GTK3 & CAIRO",
      title: "Graphics Environment Manager (GEM Stereo-Perception & Bayesian Notebook SDK)",
      meta: "Calibrated Pinhole Stereo Triangulation · Cyclic Perception Fields · Append-Only Bayesian Chambers",
      body: "Desktop & Mathematical Workbench:\n• gem eye & gem imagery: Calibrated virtual 50 mm / 65 mm baseline stereo triangulation, precision-weighted state fusion (reducing 4-view synthetic reconstruction error from 2.336 mm to 2.306 mm), and live Dijkstra navigation.\n• Bayesian Field Notebook: Organizes competing hypotheses, explicit likelihood ratios P(E|H) vs P(E|~H), log-odds diffs, and falsifiers under strict measurement != evidence != belief update != action boundaries."
    },
    "maison-zoe-hardware": {
      kicker: "ASSISTIVE HARDWARE PORTFOLIO · PRECLINICAL CAD & KINEMATICS",
      title: "Maison Zoe Open Hardware (Gentle-Arm, Gentle-Stride, Binocular Eye & Smart Textiles)",
      meta: "Passive 1.5-3.0 N Pediatric Force Cap · 36+ Watertight STLs · 3-Tier Snap-In Wearable Sockets",
      body: "Consolidated Open-Hardware Packages:\n• zoe-gentle-arm: Open-source pediatric gentle-touch upper-limb CAD (1.5-3.0 N passive compliance cap, DXF/OpenSCAD/STL).\n• zoe-gentle-stride: Preclinical assistive lower-limb mechanics, computational CPG locomotion simulator, and 36 watertight STLs.\n• zoe-binocular-eye: Twin optical pod CAD with cross-eye gap filling and bilateral balance telemetry.\n• zoe-jewelry-case & zoe-smart-textiles: Modular 6-piece wearable core enclosure with zero-bleed isolation and biomechanical textile comfort simulation.\n• Scope Boundary: Strictly preclinical computational and mechanical CAD prototypes (clinical_action_authorized=False, wet_lab_validation_required=True)."
    },
    "dorothy-brain": {
      kicker: "3D NEUROANATOMY & BIOMECHANICS SPECIFICATION",
      title: "Dorothy 3D Brain Observatory (MNI152 Cortical + CIT168 Subcortical Atlas)",
      meta: "112,001-Vertex Cortical & Subcortical Meshes · Tri-Planar MRI Cross-Sections · 16-Compartment Model",
      body: "Interactive Regions & Computational Layers Bundled in Zoe:\n• Cortical Envelope (MNI152 Nonlinear 6th-Gen): Bilateral frontal, parietal, temporal, occipital, and insular pial/white-matter surfaces with real-time regional highlight.\n• Deep Subcortical Nuclei (CIT168 High-Resolution Atlas): Caudate, Putamen, Globus Pallidus (GPe/GPi), Substantia Nigra, Subthalamic Nucleus, Red Nucleus, Amygdala, and Habenula.\n• 16-Compartment Intracranial & CSF Biomechanics: Advisory-only pressure/volume compliance curves and tri-planar (axial, sagittal, coronal) slicer bundled offline in Zoe Workstation."
    }
  };

  var decodedCorpusCache = null;
  var lastModalTrigger = null;

  function openAccessibleModal(modalEl, focusTargetEl) {
    if (!modalEl) return;
    if (document.activeElement && document.activeElement !== document.body) {
      lastModalTrigger = document.activeElement;
    }
    modalEl.classList.add("is-open");
    document.body.classList.add("modal-open");
    var target = focusTargetEl || modalEl.querySelector("button, input, [href], [tabindex]:not([tabindex='-1'])");
    if (target && typeof target.focus === "function") {
      window.setTimeout(function () { target.focus(); }, 20);
    }
  }

  function closeAccessibleModal(modalEl) {
    if (!modalEl || !modalEl.classList.contains("is-open")) return;
    modalEl.classList.remove("is-open");
    var anyOpen = document.querySelector(".nuclide-modal.is-open");
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
      if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
        lastModalTrigger.focus();
      }
      lastModalTrigger = null;
    }
  }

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

  /* 1. Specification & Output Inspector Modal */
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

    if (kEl) kEl.textContent = opts.kicker || "TECHNICAL SPECIFICATION";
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
        var pricingSec = document.getElementById("sec-store-pricing");
        if (pricingSec) {
          addBtn.classList.remove("is-hidden");
          addBtn.textContent = "View Workbench Licensing ($299+)";
          addBtn.onclick = function () {
            closeAccessibleModal(modal);
            if (pricingSec.scrollIntoView) {
              pricingSec.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          };
        } else {
          addBtn.classList.add("is-hidden");
        }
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

    openAccessibleModal(modal, document.getElementById("inspector-close-btn"));
  }

  function initInspectorTriggers() {
    var modal = document.getElementById("nuclide-inspector-modal");
    var closeBtn = document.getElementById("inspector-close-btn");
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () { closeAccessibleModal(modal); });
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeAccessibleModal(modal);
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
            var raw = (corp && corp.traces && corp.traces[fname]) || "Trace available in the Research archive.";
            openInspector({
              kicker: "RAW EXECUTION & FAILURE LOG",
              title: fname,
              meta: "Captured on commodity laptop hardware · Retained verbatim (negative results included)",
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
            var raw = (corp && corp.datasets && corp.datasets[dname]) || "Dataset summary available in the Research archive.";
            openInspector({
              kicker: "VERIFIED BENCHMARK DATASET · SHA-256 / SHA-384 SEALED",
              title: dname,
              meta: "Deterministic benchmark record · Use Download Raw File to save locally",
              body: raw,
              downloadName: dname
            });
          });
        });
      })(dataBtns[k]);
    }
  }

  /* 2. 39-Paper Manuscript Reader & Live Search/Filter */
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
        countEl.textContent = "Showing " + shown + " of " + paperRows.length + " papers";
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
    var fontScale = 0;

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
          ? ("Page " + (pageIdx + 1) + " of " + curPages.length + " · Continuous Scroll")
          : ("Continuous Scroll (" + curPages.length + " Pages)");
      }

      if (indices.length === 0) {
        var empty = document.createElement("div");
        empty.className = "reader-page-block";
        empty.textContent = "No pages matched '" + q + "'. Clear the filter above to view all pages.";
        rBody.appendChild(empty);
        return;
      }

      for (var k = 0; k < indices.length; k += 1) {
        var idx = indices[k];
        var card = document.createElement("article");
        card.className = "reader-page-block";
        var tag = document.createElement("div");
        tag.className = "reader-page-tag";
        tag.textContent = "Paper #" + (curPaper.num < 10 ? "0" + curPaper.num : curPaper.num) + " · Page " + (idx + 1) + " of " + curPages.length;
        var pre = document.createElement("div");
        pre.className = fCls;
        pre.textContent = curPages[idx];
        card.appendChild(tag);
        card.appendChild(pre);
        rBody.appendChild(card);
      }
      rBody.scrollTop = 0;
      var progFill = document.getElementById("reader-progress-fill");
      if (progFill) {
        if (singlePageMode && curPages.length > 0) {
          progFill.style.width = Math.round(((pageIdx + 1) / curPages.length) * 100) + "%";
        } else {
          progFill.style.width = curPages.length <= 1 ? "100%" : "0%";
        }
      }
    }

    function openPaperByNumber(numStr, titleFallback, dateFallback, noteFallback) {
      var n = parseInt(numStr, 10);
      if (!n) return;
      loadOnsiteCorpus(function (corp) {
        var entry = corp && corp.papers ? corp.papers[String(n)] : null;
        var pages = [];
        var sha = "verified-edition";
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
          pages = [(titleFallback || ("Paper #" + n)) + "\n\n" + (noteFallback || "Manuscript abstract.")];
        }
        curPaper = {
          num: n,
          title: titleFallback || ("Paper #" + n),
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
        if (rKicker) rKicker.textContent = "MONOGRAPH #" + padN + " · " + curPaper.date.toUpperCase() + " · " + totalPg + " PAGES";
        if (rTitle) rTitle.textContent = curPaper.title;
        if (rMeta) rMeta.textContent = "Author: Nicholas Michael Kloster · PDF SHA-256: " + sha;
        renderReaderPages();
        openAccessibleModal(readerModal, rCloseBtn);
      });
    }

    if (rBody) {
      rBody.addEventListener("scroll", function () {
        var progFill = document.getElementById("reader-progress-fill");
        if (!progFill || singlePageMode) return;
        var maxScroll = rBody.scrollHeight - rBody.clientHeight;
        var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (rBody.scrollTop / maxScroll) * 100)) : 100;
        progFill.style.width = pct.toFixed(1) + "%";
      }, { passive: true });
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
          return "<section style='margin:24px 0;padding:24px;border:1px solid #E5E7EB;border-radius:10px;background:#F9FAFB'>" +
            "<div style='font-size:12px;color:#2E6E86;margin-bottom:10px;font-weight:600'>PAGE " + (idx + 1) + " OF " + curPages.length + "<" + "/div>" +
            "<pre style='white-space:pre-wrap;font-family:system-ui,sans-serif;font-size:15px;line-height:1.65;margin:0;color:#141416'>" + safeP + "<" + "/pre><" + "/section>";
        }).join("\n");
        var safeT = curPaper.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        var docHtml = "<" + "!DOCTYPE html><" + "html lang='en'><head><meta charset='utf-8'><title>Paper #" + padN + " - " + safeT + "<" + "/title><" + "/head>" +
          "<body style='max-width:860px;margin:40px auto;padding:0 24px;background:#FFFFFF;color:#141416;font-family:system-ui,sans-serif'>" +
          "<p style='color:#2E6E86;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;font-weight:600'>Monograph #" + padN + " · " + curPaper.date + "<" + "/p>" +
          "<h1 style='font-size:28px;line-height:1.2;color:#141416'>" + safeT + "<" + "/h1>" +
          "<p style='color:#4B5563;font-size:13px;font-family:monospace'>Author: Nicholas Michael Kloster · PDF SHA-256: " + curPaper.sha256 + "<" + "/p>" +
          blocks + "<" + "/body><" + "/html>";
        triggerBlobDownload("Paper-" + padN + ".html", "text/html;charset=utf-8", docHtml);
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
      rCloseBtn.addEventListener("click", function () { closeAccessibleModal(readerModal); });
      readerModal.addEventListener("click", function (ev) {
        if (ev.target === readerModal) closeAccessibleModal(readerModal);
      });
    }

    document.addEventListener("keydown", function (ev) {
      var openModal = document.querySelector(".nuclide-modal.is-open");
      if (ev.key === "Escape" && openModal) {
        closeAccessibleModal(readerModal);
        var insp = document.getElementById("nuclide-inspector-modal");
        if (insp) closeAccessibleModal(insp);
        return;
      }
      if (openModal && ev.key === "Tab") {
        var focusables = Array.prototype.slice.call(
          openModal.querySelectorAll('button:not(.is-hidden):not([disabled]), input:not(.is-hidden):not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        ).filter(function (el) { return el.offsetParent !== null; });
        if (focusables.length > 0) {
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          if (ev.shiftKey && document.activeElement === first) {
            ev.preventDefault();
            last.focus();
          } else if (!ev.shiftKey && document.activeElement === last) {
            ev.preventDefault();
            first.focus();
          }
        }
        return;
      }
      if (readerModal.classList.contains("is-open") && singlePageMode) {
        var tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          if (ev.key === "ArrowLeft" && pageIdx > 0) {
            ev.preventDefault();
            pageIdx -= 1;
            renderReaderPages();
          } else if (ev.key === "ArrowRight" && pageIdx + 1 < curPages.length) {
            ev.preventDefault();
            pageIdx += 1;
            renderReaderPages();
          }
        }
        return;
      }
      if (!openModal && ev.key === "/" && searchInp) {
        var activeTag = (document.activeElement && document.activeElement.tagName) || "";
        if (activeTag !== "INPUT" && activeTag !== "TEXTAREA" && activeTag !== "SELECT") {
          ev.preventDefault();
          searchInp.focus();
          if (searchInp.scrollIntoView) {
            searchInp.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }
    });
  }

  /* 3. Unified Nuclide Workbench v1.1.0 3-Tier Licensing + ROI Calculator */
  function recommendedTierForSeats(seats) {
    if (seats <= 1) return TIERS["workbench-pro"];
    if (seats <= 5) return TIERS["workbench-team"];
    return TIERS["workbench-enterprise"];
  }

  function initRoiCalculator() {
    var panel = document.getElementById("nuclide-roi-calculator");
    if (!panel) return;
    var seatBtns = panel.querySelectorAll("[data-roi-seats]");
    var tokBtns = panel.querySelectorAll("[data-roi-tokens]");
    var outSaved = document.getElementById("roi-year1-savings");
    var outDetail = document.getElementById("roi-breakdown-text");
    var applyBtn = document.getElementById("roi-apply-suite");

    var seats = 5;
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
      var recTier = recommendedTierForSeats(seats);
      var legacySeatsYr = seats * 8599;
      var tokenSavedYr = Math.round(monthlyCloud * 12 * 0.9126);
      var netYr1 = legacySeatsYr + tokenSavedYr - recTier.price;
      if (outSaved) {
        outSaved.textContent = "$" + netYr1.toLocaleString("en-US") + " saved in Year 1";
      }
      if (outDetail) {
        outDetail.textContent = "Replaces $" + legacySeatsYr.toLocaleString("en-US") + "/yr in per-seat rentals (" + seats + " seat" + (seats > 1 ? "s" : "") + ") + saves ~$" + tokenSavedYr.toLocaleString("en-US") + "/yr in cloud AI tokens (91.26% min-cut reduction) with " + recTier.name + " (" + recTier.priceDisplay + ").";
      }
      if (applyBtn) {
        applyBtn.textContent = "Load " + recTier.shortName + " (" + recTier.priceDisplay + ")";
      }
    }

    for (var i = 0; i < seatBtns.length; i += 1) {
      (function (b) {
        b.addEventListener("click", function () {
          seats = parseInt(b.getAttribute("data-roi-seats") || "5", 10);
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
        var recTier = recommendedTierForSeats(seats);
        var tierBtn = document.querySelector('[data-select-tier="' + recTier.id + '"]');
        if (tierBtn) tierBtn.click();
      });
    }
    updateRoi();
  }

  function initStoreCheckout() {
    var box = document.getElementById("ablation-store-checkout");
    if (!box) return;

    var defaultStripeUrl = (box.getAttribute("data-stripe-url") || "").trim();
    var checkoutWorkerUrl = (box.getAttribute("data-worker-url") || "").trim();
    var stripeLinksJson = box.getAttribute("data-stripe-links") || "{}";
    var stripeLinks = {};
    try { stripeLinks = JSON.parse(stripeLinksJson) || {}; } catch (e) { stripeLinks = {}; }
    if (defaultStripeUrl && !stripeLinks["workbench-pro"]) {
      stripeLinks["workbench-pro"] = defaultStripeUrl;
    }

    var salesEmail = (box.getAttribute("data-sales-email") || "ablation@nuclide-research.com").trim();
    var activeTierId = "workbench-pro";

    var tierChips = box.querySelectorAll("[data-tier-toggle]");
    var tierSelectBtns = document.querySelectorAll("[data-select-tier]");
    var directCheckoutBtns = document.querySelectorAll("[data-checkout-sku]");
    var tierCards = document.querySelectorAll("[data-tier-card]");

    var emailInput = document.getElementById("buyer-email");
    var orgInput = document.getElementById("buyer-org");
    var notesInput = document.getElementById("buyer-github");
    var outProduct = document.getElementById("summary-product");
    var outScope = document.getElementById("summary-scope");
    var outTotalLabel = document.getElementById("summary-total-label");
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

    function hasLiveCheckoutFor(sku) {
      var directStripe = (stripeLinks[sku] || "").trim();
      if (directStripe.indexOf("https://buy.stripe.com/") === 0 || directStripe.indexOf("https://") === 0) {
        return true;
      }
      if (checkoutWorkerUrl && checkoutWorkerUrl.indexOf("https://") === 0) {
        return true;
      }
      return false;
    }

    function buildOrderSummary(orderId, tier) {
      var email = emailInput ? emailInput.value.trim() : "";
      var org = orgInput ? orgInput.value.trim() : "";
      var notes = notesInput ? notesInput.value.trim() : "";
      return [
        "Nuclide Workbench v1.1.0 License Order [" + orderId + "]",
        "Order Reference: " + orderId,
        "Tier: " + tier.name,
        "SKU: " + tier.id,
        "Billing: " + tier.billingLabel,
        "Price: " + tier.priceWithUnit,
        "Allocation: " + tier.scopeLabel,
        "Included Modules: ABLATION Binary RE, KEVLAR MCP Firewall, CEROTTO Forensics, CryptoGate CNSA 2.0",
        "Delivery & Receipt Email: " + (email || "[enter email]"),
        "Organization / Team: " + (org || "Individual / Not specified"),
        "PO / OS / Notes: " + (notes || "Signed Offline Tarball + Local Ed25519 .lic"),
        "Fulfillment: " + tier.fulfillment
      ].join("\n");
    }

    function launchCheckout(skuId) {
      var tier = TIERS[skuId] || TIERS["workbench-pro"];
      activeTierId = tier.id;
      refreshUi();

      var email = emailInput ? emailInput.value.trim() : "";
      var org = orgInput ? orgInput.value.trim() : "";
      var orderId = hashOrderRef((email || "guest") + "|" + (org || "direct") + "|" + tier.id + "|" + tier.price + "|" + String(new Date().toISOString().slice(0, 16)));
      var manifest = buildOrderSummary(orderId, tier);
      var directStripe = (stripeLinks[tier.id] || "").trim();

      if (directStripe && directStripe.indexOf("https://") === 0) {
        var sep = directStripe.indexOf("?") === -1 ? "?" : "&";
        var params = [];
        if (email) params.push("prefilled_email=" + encodeURIComponent(email));
        params.push("client_reference_id=" + encodeURIComponent(orderId));
        var dest = params.length ? (directStripe + sep + params.join("&")) : directStripe;
        if (statusEl) {
          statusEl.textContent = "Opening Stripe Hosted Checkout for " + tier.shortName + " (" + tier.priceDisplay + " · " + orderId + ")...";
        }
        window.open(dest, "_blank", "noopener,noreferrer");
        return;
      }

      if (checkoutWorkerUrl && checkoutWorkerUrl.indexOf("https://") === 0) {
        var wBase = checkoutWorkerUrl;
        var wSep = wBase.indexOf("?") === -1 ? "?" : "&";
        var wParams = [
          "sku=" + encodeURIComponent(tier.id),
          "ref=" + encodeURIComponent(orderId)
        ];
        if (email) wParams.push("email=" + encodeURIComponent(email));
        if (org) wParams.push("org=" + encodeURIComponent(org));
        var wDest = wBase + wSep + wParams.join("&");
        if (statusEl) {
          statusEl.textContent = "Opening Hosted Checkout for " + tier.shortName + " (" + tier.priceDisplay + " · " + orderId + ")...";
        }
        window.open(wDest, "_blank", "noopener,noreferrer");
        return;
      }

      var subj = encodeURIComponent("Nuclide Workbench v1.1.0 Order: " + tier.name + " (" + tier.priceDisplay + ") [" + orderId + "]");
      var body = encodeURIComponent(manifest + "\n\nPlease send the " + tier.priceDisplay + " Stripe payment link (or Net-30 PDF invoice) and signed offline Nuclide Workbench v1.1.0 archive + Ed25519 .lic file.");
      var mailUrl = "mailto:" + salesEmail + "?subject=" + subj + "&body=" + body;
      if (statusEl) {
        statusEl.textContent = "Order " + orderId + " (" + tier.shortName + " · " + tier.priceDisplay + ") ready. Opening pre-filled order/PO email to " + salesEmail + ".";
      }
      window.open(mailUrl, "_blank", "noopener,noreferrer");
      copyToClipboard(manifest, function (ok) {
        if (ok && statusEl) {
          statusEl.textContent = "Order " + orderId + " (" + tier.shortName + " · " + tier.priceDisplay + ") copied to clipboard and opened order/PO dispatch to " + salesEmail + ".";
        }
      });
    }

    function refreshUi() {
      var tier = TIERS[activeTierId] || TIERS["workbench-pro"];

      for (var c = 0; c < tierChips.length; c += 1) {
        var cid = tierChips[c].getAttribute("data-tier-toggle") || "";
        var on = cid === tier.id;
        tierChips[c].classList.toggle("is-active", on);
        tierChips[c].setAttribute("aria-pressed", on ? "true" : "false");
      }

      for (var k = 0; k < tierCards.length; k += 1) {
        var cardId = tierCards[k].getAttribute("data-tier-card") || "";
        tierCards[k].classList.toggle("is-selected", cardId === tier.id);
      }

      if (outProduct) outProduct.textContent = tier.name;
      if (outScope) outScope.textContent = tier.scopeLabel;
      if (outTotalLabel) outTotalLabel.textContent = tier.totalLabel;
      if (outTotal) outTotal.textContent = tier.priceWithUnit;
      if (outSavings) outSavings.textContent = tier.compareNote;
      if (btnBuy) {
        btnBuy.textContent = hasLiveCheckoutFor(tier.id) ? tier.ctaStripe : tier.ctaDefault;
      }
      if (btnQuote) {
        btnQuote.textContent = "Copy " + tier.priceDisplay + " Procurement Quote / PO";
      }
    }

    for (var c = 0; c < tierChips.length; c += 1) {
      (function (chip) {
        chip.addEventListener("click", function () {
          var tid = chip.getAttribute("data-tier-toggle") || "";
          if (TIERS[tid]) {
            activeTierId = tid;
            refreshUi();
          }
        });
      })(tierChips[c]);
    }

    for (var s = 0; s < tierSelectBtns.length; s += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var tid = btn.getAttribute("data-select-tier") || "";
          if (TIERS[tid]) {
            activeTierId = tid;
            refreshUi();
            scrollToCheckout();
          }
        });
      })(tierSelectBtns[s]);
    }

    for (var d = 0; d < directCheckoutBtns.length; d += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var sku = btn.getAttribute("data-checkout-sku") || "workbench-pro";
          launchCheckout(sku);
        });
      })(directCheckoutBtns[d]);
    }

    if (btnBuy) {
      btnBuy.addEventListener("click", function () {
        launchCheckout(activeTierId);
      });
    }

    if (btnQuote) {
      btnQuote.addEventListener("click", function () {
        var tier = TIERS[activeTierId] || TIERS["workbench-pro"];
        var email = emailInput ? emailInput.value.trim() : "";
        var org = orgInput ? orgInput.value.trim() : "";
        var orderId = hashOrderRef("QUOTE|" + email + "|" + org + "|" + tier.id + "|" + tier.price);
        var quoteText = buildOrderSummary(orderId, tier) + "\nNotes: " + tier.compareNote;
        copyToClipboard(quoteText, function (ok) {
          if (statusEl) {
            statusEl.textContent = ok
              ? ("Copied " + tier.shortName + " (" + tier.priceDisplay + ") Procurement Quote (" + orderId + ") to clipboard.")
              : "Quote generated; copy from order fields or email " + salesEmail + ".";
          }
        });
      });
    }

    refreshUi();
  }

  /* 4. Interactive SafeConvert Demo & Client-Side Releases (Zero literal closing script tags!) */
  function initSafeConvertAndDirectDownloads() {
    var valInp = document.getElementById("sc-demo-value");
    var modeSel = document.getElementById("sc-demo-unit");
    var outRes = document.getElementById("sc-demo-result");
    var safetyPane = document.getElementById("sc-demo-safety-pane");
    var hideBtn = document.getElementById("sc-demo-quick-exit");
    var CODES = { "911": 1, "991": 1, "919": 1, "199": 1, "119": 1, "191": 1, "999": 1, "111": 1 };

    function isEmergencyCode(raw) {
      var digits = raw.replace(/[^0-9]/g, "").replace(/^0+/, "");
      return !!(CODES[raw] || CODES[digits]);
    }

    function updateConverter() {
      if (!valInp || !outRes) return;
      var raw = valInp.value.trim();
      if (isEmergencyCode(raw)) {
        if (safetyPane) safetyPane.classList.remove("is-hidden");
        outRes.textContent = "Layer 2 active locally (0 network calls). Tap EXIT or press ESC to clear.";
        return;
      }
      var num = parseFloat(raw);
      if (isNaN(num)) {
        outRes.textContent = "Enter a value above (or 911 / 9.11 to open Layer 2).";
        return;
      }
      var unit = modeSel ? modeSel.value : "km-mi";
      var res = "";
      if (unit === "km-mi") res = num + " km = " + (num * 0.621371).toFixed(4) + " miles";
      else if (unit === "in-cm") res = num + " in = " + (num * 2.54).toFixed(4) + " cm";
      else if (unit === "kg-lb") res = num + " kg = " + (num * 2.20462).toFixed(4) + " lbs";
      else if (unit === "c-f") res = num + " °C = " + ((num * 9 / 5) + 32).toFixed(2) + " °F";
      else if (unit === "l-gal") res = num + " L = " + (num * 0.264172).toFixed(4) + " US gal";
      else if (unit === "kmh-ms") res = num + " km/h = " + (num / 3.6).toFixed(4) + " m/s";
      else if (unit === "b-kib") res = num + " Bytes = " + (num / 1024).toFixed(4) + " KiB";
      else res = num + " hr = " + (num * 60).toFixed(2) + " min";
      outRes.textContent = res;
    }

    if (valInp) valInp.addEventListener("input", updateConverter);
    if (modeSel) modeSel.addEventListener("change", updateConverter);
    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        if (safetyPane) safetyPane.classList.add("is-hidden");
        if (valInp) valInp.value = "100";
        updateConverter();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && safetyPane && !safetyPane.classList.contains("is-hidden")) {
        safetyPane.classList.add("is-hidden");
        if (valInp) valInp.value = "100";
        updateConverter();
      }
    });

    var closeTag = function (name) { return "<" + "/" + name + ">"; };

    var dlBtns = document.querySelectorAll("[data-direct-download]");
    for (var i = 0; i < dlBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var kind = btn.getAttribute("data-direct-download") || "";
          if (kind === "metacog-py") {
            var pyCode = [
              "#!/usr/bin/env python3",
              '"""Zoe Operational Metacognition Gate (Standalone Zero-Dependency Python Edition - GPL-3.0)."""',
              "from __future__ import annotations",
              "import json",
              "",
              "def candidate_breadth(probs: list[float], threshold: float = 0.05) -> int:",
              '    """Count candidate continuations strictly clearing threshold (tail-noise immune)."""',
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
              "<" + "!DOCTYPE html><" + "html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>",
              "<title>SafeConvert Offline Unit Converter" + closeTag("title"),
              "<style>body{background:#FFFFFF;color:#141416;font-family:system-ui,sans-serif;max-width:560px;margin:36px auto;padding:0 18px}",
              ".card{background:#F9FAFB;border:1px solid #E5E7EB;border-radius:12px;padding:22px;margin-bottom:16px}",
              "input,select,button{font:inherit;padding:11px 14px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;color:#141416;width:100%;box-sizing:border-box;margin-top:8px}",
              "button{background:#141416;color:#FFFFFF;border-color:#141416;font-weight:600;cursor:pointer}.hide{display:none}" + closeTag("style") + closeTag("head") + "<body>",
              "<div class='card'><h2>SafeConvert · Offline Unit Converter" + closeTag("h2"),
              "<label>Measurement Value<input id='v' type='text' value='10'>" + closeTag("label"),
              "<label>Conversion<select id='u'><option value='km'>Kilometers to Miles" + closeTag("option") + "<option value='kg'>Kilograms to Pounds" + closeTag("option") + "<option value='c'>Celsius to Fahrenheit" + closeTag("option") + closeTag("select") + closeTag("label"),
              "<p id='out' style='color:#1F6E4A;font-weight:600'>10 km = 6.2137 miles" + closeTag("p") + closeTag("div"),
              "<div id='safe' class='card hide'><h3>Discreet Personal Safety Companion (100% Offline)" + closeTag("h3"),
              "<p>Zero network requests are made by this file. If you are in immediate danger, use a safe phone to contact local emergency services (US/Canada 911 · UK 999 · EU 112 · AU 000)." + closeTag("p"),
              "<ul><li>Preserve physical and digital evidence without confronting an abuser." + closeTag("li") + "<li>Identify a trusted neighbor, shelter, or safe room exit path." + closeTag("li") + closeTag("ul"),
              "<button id='exit' type='button'>Quick Cover Exit (Return to Converter)" + closeTag("button") + closeTag("div"),
              "<" + "script>var v=document.getElementById('v'),u=document.getElementById('u'),o=document.getElementById('out'),s=document.getElementById('safe');",
              "var c={'911':1,'991':1,'919':1,'199':1,'119':1,'191':1,'999':1,'111':1};",
              "function run(){var t=v.value.trim();if(c[t]){s.classList.remove('hide');o.textContent='Ready';return;}",
              "var n=parseFloat(t);if(isNaN(n)){o.textContent='Enter a value';return;}",
              "o.textContent=u.value==='km'?(n+' km = '+(n*0.621371).toFixed(4)+' mi'):(u.value==='kg'?(n+' kg = '+(n*2.20462).toFixed(4)+' lb'):(n+' C = '+((n*9/5)+32).toFixed(2)+' F'));}",
              "v.oninput=run;u.onchange=run;document.getElementById('exit').onclick=function(){s.classList.add('hide');v.value='10';run();};" + closeTag("script") + closeTag("body") + closeTag("html")
            ].join("\n");
            triggerBlobDownload("SafeConvert-Offline.html", "text/html;charset=utf-8", scHtml);
          } else if (kind === "zoe-installer-sh") {
            var shCode = [
              "#!/usr/bin/env bash",
              "# Zoe Workstation Offline Environment Verifier & Quick-Start (GPL-3.0)",
              "set -euo pipefail",
              "echo '[Zoe] Checking Python 3.10+ runtime...'",
              "python3 -c 'import sys; assert sys.version_info >= (3, 10), \"Python 3.10+ required\"; print(\"Python OK:\", sys.version.split()[0])'",
              "mkdir -p \"$HOME/zoe-quickstart\"",
              "cat > \"$HOME/zoe-quickstart/zoe_local_check.py\" << 'PYEOF'",
              "import urllib.request",
              "print('Zoe Constitutional Invariants: advisory_only=True | sentience_claimed=False')",
              "try:",
              "    with urllib.request.urlopen('http://127.0.0.1:8088/health', timeout=2.0) as r:",
              "        print('Local Qwen4-35B-A3B Daemon detected on :8088 -> HTTP', r.status)",
              "except Exception:",
              "    print('No local :8088 model daemon running yet; standalone zero-cloud gate ready.')",
              "PYEOF",
              "python3 \"$HOME/zoe-quickstart/zoe_local_check.py\"",
              "echo '[READY] Workspace prepared in ~/zoe-quickstart (support: ablation@nuclide-research.com)'"
            ].join("\n") + "\n";
            triggerBlobDownload("install-zoe-quickstart.sh", "text/x-shellscript;charset=utf-8", shCode);
          } else if (kind === "brand-mark-caustic") {
            triggerBlobDownload("nuclide-mark-16curve-caustic.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\" width=\"1000\" height=\"1000\" fill=\"none\" role=\"img\" aria-label=\"Logo Mark - Caustic Mineral -> Bone\">\n  <title>Logo Mark - Caustic Mineral -> Bone</title>\n  <g stroke-width=\"8.8\">\n    <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2E6E86\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#33768F\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#397D97\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#3E85A0\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#438DA8\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#4995B1\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#4E9CB9\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#53A4C2\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#60ACC7\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#73B4C9\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#87BCCA\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#9BC4CC\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#AECBCE\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#C2D3D0\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#D5DBD1\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#E9E3D3\"/>\n  </g>\n</svg>\n");
          } else if (kind === "brand-lockup-horizontal") {
            triggerBlobDownload("nuclide-lockup-horizontal-dark.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1400 420\" width=\"1400\" height=\"420\" fill=\"none\" role=\"img\" aria-label=\"Nuclide Research Horizontal Logo\">\n  <title>Nuclide Research</title>\n  <rect width=\"1400\" height=\"420\" rx=\"24\" fill=\"#0E1012\"/>\n  <g transform=\"translate(70.00, 50.00) scale(0.32)\">\n    <g stroke-width=\"10.5\">\n      <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2E6E86\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#33768F\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#397D97\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#3E85A0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#438DA8\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#4995B1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#4E9CB9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#53A4C2\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#60ACC7\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#73B4C9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#87BCCA\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#9BC4CC\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#AECBCE\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#C2D3D0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#D5DBD1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#E9E3D3\"/>\n    </g>\n  </g>\n  <path d=\"M 5.37 -0.00 L 21.04 -0.00 L 21.04 -60.03 L 21.26 -60.03 L 60.33 -0.00 L 76.05 -0.00 L 76.05 -84.81 L 60.38 -84.81 L 60.38 -24.89 L 60.16 -24.89 L 21.09 -84.81 L 5.37 -84.81 L 5.37 -0.00 Z M 127.86 -26.22 C 127.86 -16.37 122.09 -11.76 114.55 -11.76 C 106.76 -11.76 101.80 -16.48 101.80 -25.30 L 101.80 -60.84 L 86.78 -60.84 L 86.78 -22.99 C 86.78 -7.78 96.68 0.92 109.42 0.92 C 118.91 0.92 125.31 -3.93 128.08 -10.66 L 128.32 -10.66 L 128.32 -0.00 L 142.83 -0.00 L 142.83 -60.84 L 127.86 -60.84 L 127.86 -26.22 Z M 180.35 0.92 C 196.94 0.92 206.44 -9.62 207.03 -22.36 L 192.55 -22.36 C 192.09 -15.73 186.91 -11.30 180.40 -11.30 C 171.99 -11.30 166.33 -18.68 166.33 -30.37 C 166.33 -42.18 171.81 -49.67 180.35 -49.67 C 187.61 -49.67 191.81 -44.71 192.85 -38.61 L 207.03 -38.61 C 206.62 -50.41 196.94 -61.77 180.24 -61.77 C 162.59 -61.77 151.12 -48.86 151.12 -30.37 C 151.12 -11.93 162.72 0.92 180.35 0.92 Z M 230.35 -84.81 L 215.32 -84.81 L 215.32 -0.00 L 230.35 -0.00 L 230.35 -84.81 Z M 240.96 -0.00 L 255.99 -0.00 L 255.99 -60.84 L 240.96 -60.84 L 240.96 -0.00 Z M 248.45 -70.17 C 253.28 -70.17 257.21 -73.99 257.21 -78.65 C 257.21 -83.32 253.28 -87.12 248.45 -87.12 C 243.60 -87.12 239.69 -83.32 239.69 -78.65 C 239.69 -73.99 243.60 -70.17 248.45 -70.17 Z M 289.41 0.92 C 297.60 0.92 304.05 -2.77 307.63 -9.51 L 307.85 -9.51 L 307.85 -0.00 L 322.76 -0.00 L 322.76 -84.81 L 307.74 -84.81 L 307.74 -51.27 L 307.50 -51.27 C 304.27 -57.86 297.60 -61.77 289.36 -61.77 C 275.12 -61.77 264.30 -50.65 264.23 -30.48 C 264.30 -10.71 274.77 0.92 289.41 0.92 Z M 293.73 -11.30 C 285.15 -11.30 279.38 -18.03 279.38 -30.48 C 279.38 -42.87 285.15 -49.49 293.73 -49.49 C 302.72 -49.49 308.42 -42.18 308.42 -30.48 C 308.42 -18.79 302.78 -11.30 293.73 -11.30 Z M 360.45 0.92 C 375.03 0.92 385.58 -6.91 387.76 -18.95 L 373.93 -18.95 C 372.32 -13.77 366.90 -10.55 360.64 -10.49 C 351.29 -10.55 345.76 -17.68 345.81 -26.57 L 345.81 -26.79 L 388.40 -26.79 L 388.40 -30.42 C 388.40 -49.21 377.62 -61.77 360.17 -61.77 C 342.47 -61.77 331.06 -48.91 331.06 -30.37 C 331.06 -11.47 342.47 0.92 360.45 0.92 Z M 345.89 -36.52 C 346.35 -43.90 351.80 -50.35 360.17 -50.35 C 368.07 -50.35 374.11 -44.71 374.39 -36.52 L 345.89 -36.52 Z\" transform=\"translate(445.00, 205.00)\" fill=\"#E9E3D3\"/>\n  <path d=\"M 3.53 -0.00 L 7.04 -0.00 L 7.04 -11.36 L 13.41 -11.36 C 13.66 -11.36 13.91 -11.36 14.15 -11.38 L 20.29 -0.00 L 24.38 -0.00 L 17.80 -12.02 C 21.51 -13.28 23.24 -16.31 23.24 -20.17 C 23.24 -25.31 20.17 -29.09 13.35 -29.09 L 3.53 -29.09 L 3.53 -0.00 Z M 7.04 -14.54 L 7.04 -25.97 L 13.24 -25.97 C 17.96 -25.97 19.78 -23.66 19.78 -20.17 C 19.78 -16.68 17.96 -14.54 13.29 -14.54 L 7.04 -14.54 Z M 29.09 -0.00 L 46.87 -0.00 L 46.87 -3.12 L 32.61 -3.12 L 32.61 -13.01 L 45.74 -13.01 L 45.74 -16.14 L 32.61 -16.14 L 32.61 -25.97 L 46.65 -25.97 L 46.65 -29.09 L 29.09 -29.09 L 29.09 -0.00 Z M 68.92 -21.82 L 72.33 -21.82 C 72.18 -26.21 68.13 -29.49 62.50 -29.49 C 56.93 -29.49 52.56 -26.25 52.56 -21.36 C 52.56 -17.44 55.40 -15.11 59.94 -13.81 L 63.53 -12.78 C 66.59 -11.93 69.32 -10.85 69.32 -7.96 C 69.32 -4.78 66.25 -2.67 62.21 -2.67 C 58.75 -2.67 55.68 -4.21 55.40 -7.50 L 51.76 -7.50 C 52.10 -2.73 55.96 0.51 62.21 0.51 C 68.92 0.51 72.73 -3.18 72.73 -7.90 C 72.73 -13.35 67.56 -15.11 64.54 -15.91 L 61.59 -16.71 C 59.43 -17.28 55.96 -18.41 55.96 -21.53 C 55.96 -24.32 58.53 -26.36 62.39 -26.36 C 65.91 -26.36 68.58 -24.69 68.92 -21.82 Z M 78.53 -0.00 L 96.31 -0.00 L 96.31 -3.12 L 82.04 -3.12 L 82.04 -13.01 L 95.17 -13.01 L 95.17 -16.14 L 82.04 -16.14 L 82.04 -25.97 L 96.08 -25.97 L 96.08 -29.09 L 78.53 -29.09 L 78.53 -0.00 Z M 103.64 -0.00 L 106.56 -8.24 L 118.33 -8.24 L 121.25 -0.00 L 124.95 -0.00 L 114.26 -29.09 L 110.63 -29.09 L 99.95 -0.00 L 103.64 -0.00 Z M 107.67 -11.36 L 112.33 -24.49 L 112.56 -24.49 L 117.21 -11.36 L 107.67 -11.36 Z M 129.49 -0.00 L 133.01 -0.00 L 133.01 -11.36 L 139.38 -11.36 C 139.63 -11.36 139.87 -11.36 140.12 -11.38 L 146.25 -0.00 L 150.34 -0.00 L 143.77 -12.02 C 147.47 -13.28 149.20 -16.31 149.20 -20.17 C 149.20 -25.31 146.13 -29.09 139.32 -29.09 L 129.49 -29.09 L 129.49 -0.00 Z M 133.01 -14.54 L 133.01 -25.97 L 139.20 -25.97 C 143.92 -25.97 145.74 -23.66 145.74 -20.17 C 145.74 -16.68 143.92 -14.54 139.26 -14.54 L 133.01 -14.54 Z M 178.47 -20.00 C 177.38 -25.97 172.62 -29.49 166.76 -29.49 C 159.32 -29.49 153.92 -23.75 153.92 -14.54 C 153.92 -5.34 159.32 0.40 166.76 0.40 C 172.62 0.40 177.38 -3.12 178.47 -9.09 L 174.95 -9.09 C 174.09 -5.06 170.63 -2.90 166.76 -2.90 C 161.48 -2.90 157.33 -6.99 157.33 -14.54 C 157.33 -22.10 161.48 -26.19 166.76 -26.19 C 170.63 -26.19 174.09 -24.03 174.95 -20.00 L 178.47 -20.00 Z M 184.15 -0.00 L 187.67 -0.00 L 187.67 -13.01 L 203.18 -13.01 L 203.18 -0.00 L 206.71 -0.00 L 206.71 -29.09 L 203.18 -29.09 L 203.18 -16.14 L 187.67 -16.14 L 187.67 -29.09 L 184.15 -29.09 L 184.15 -0.00 Z\" transform=\"translate(449.00, 268.00)\" fill=\"#7CC4D8\"/>\n</svg>\n");
          } else if (kind === "brand-lockup-stacked") {
            triggerBlobDownload("nuclide-lockup-stacked-dark.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 820\" width=\"900\" height=\"820\" fill=\"none\" role=\"img\" aria-label=\"Nuclide Research Stacked Logo\">\n  <title>Nuclide Research</title>\n  <rect width=\"900\" height=\"820\" rx=\"28\" fill=\"#0E1012\"/>\n  <g transform=\"translate(230.00, 55.00) scale(0.44)\">\n    <g stroke-width=\"9.5\">\n      <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2E6E86\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#33768F\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#397D97\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#3E85A0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#438DA8\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#4995B1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#4E9CB9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#53A4C2\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#60ACC7\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#73B4C9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#87BCCA\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#9BC4CC\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#AECBCE\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#C2D3D0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#D5DBD1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#E9E3D3\"/>\n    </g>\n  </g>\n  <path d=\"M 5.37 -0.00 L 21.04 -0.00 L 21.04 -60.03 L 21.26 -60.03 L 60.33 -0.00 L 76.05 -0.00 L 76.05 -84.81 L 60.38 -84.81 L 60.38 -24.89 L 60.16 -24.89 L 21.09 -84.81 L 5.37 -84.81 L 5.37 -0.00 Z M 127.86 -26.22 C 127.86 -16.37 122.09 -11.76 114.55 -11.76 C 106.76 -11.76 101.80 -16.48 101.80 -25.30 L 101.80 -60.84 L 86.78 -60.84 L 86.78 -22.99 C 86.78 -7.78 96.68 0.92 109.42 0.92 C 118.91 0.92 125.31 -3.93 128.08 -10.66 L 128.32 -10.66 L 128.32 -0.00 L 142.83 -0.00 L 142.83 -60.84 L 127.86 -60.84 L 127.86 -26.22 Z M 180.35 0.92 C 196.94 0.92 206.44 -9.62 207.03 -22.36 L 192.55 -22.36 C 192.09 -15.73 186.91 -11.30 180.40 -11.30 C 171.99 -11.30 166.33 -18.68 166.33 -30.37 C 166.33 -42.18 171.81 -49.67 180.35 -49.67 C 187.61 -49.67 191.81 -44.71 192.85 -38.61 L 207.03 -38.61 C 206.62 -50.41 196.94 -61.77 180.24 -61.77 C 162.59 -61.77 151.12 -48.86 151.12 -30.37 C 151.12 -11.93 162.72 0.92 180.35 0.92 Z M 230.35 -84.81 L 215.32 -84.81 L 215.32 -0.00 L 230.35 -0.00 L 230.35 -84.81 Z M 240.96 -0.00 L 255.99 -0.00 L 255.99 -60.84 L 240.96 -60.84 L 240.96 -0.00 Z M 248.45 -70.17 C 253.28 -70.17 257.21 -73.99 257.21 -78.65 C 257.21 -83.32 253.28 -87.12 248.45 -87.12 C 243.60 -87.12 239.69 -83.32 239.69 -78.65 C 239.69 -73.99 243.60 -70.17 248.45 -70.17 Z M 289.41 0.92 C 297.60 0.92 304.05 -2.77 307.63 -9.51 L 307.85 -9.51 L 307.85 -0.00 L 322.76 -0.00 L 322.76 -84.81 L 307.74 -84.81 L 307.74 -51.27 L 307.50 -51.27 C 304.27 -57.86 297.60 -61.77 289.36 -61.77 C 275.12 -61.77 264.30 -50.65 264.23 -30.48 C 264.30 -10.71 274.77 0.92 289.41 0.92 Z M 293.73 -11.30 C 285.15 -11.30 279.38 -18.03 279.38 -30.48 C 279.38 -42.87 285.15 -49.49 293.73 -49.49 C 302.72 -49.49 308.42 -42.18 308.42 -30.48 C 308.42 -18.79 302.78 -11.30 293.73 -11.30 Z M 360.45 0.92 C 375.03 0.92 385.58 -6.91 387.76 -18.95 L 373.93 -18.95 C 372.32 -13.77 366.90 -10.55 360.64 -10.49 C 351.29 -10.55 345.76 -17.68 345.81 -26.57 L 345.81 -26.79 L 388.40 -26.79 L 388.40 -30.42 C 388.40 -49.21 377.62 -61.77 360.17 -61.77 C 342.47 -61.77 331.06 -48.91 331.06 -30.37 C 331.06 -11.47 342.47 0.92 360.45 0.92 Z M 345.89 -36.52 C 346.35 -43.90 351.80 -50.35 360.17 -50.35 C 368.07 -50.35 374.11 -44.71 374.39 -36.52 L 345.89 -36.52 Z\" transform=\"translate(255.80, 625)\" fill=\"#E9E3D3\"/>\n  <path d=\"M 3.53 -0.00 L 7.04 -0.00 L 7.04 -11.36 L 13.41 -11.36 C 13.66 -11.36 13.91 -11.36 14.15 -11.38 L 20.29 -0.00 L 24.38 -0.00 L 17.80 -12.02 C 21.51 -13.28 23.24 -16.31 23.24 -20.17 C 23.24 -25.31 20.17 -29.09 13.35 -29.09 L 3.53 -29.09 L 3.53 -0.00 Z M 7.04 -14.54 L 7.04 -25.97 L 13.24 -25.97 C 17.96 -25.97 19.78 -23.66 19.78 -20.17 C 19.78 -16.68 17.96 -14.54 13.29 -14.54 L 7.04 -14.54 Z M 29.09 -0.00 L 46.87 -0.00 L 46.87 -3.12 L 32.61 -3.12 L 32.61 -13.01 L 45.74 -13.01 L 45.74 -16.14 L 32.61 -16.14 L 32.61 -25.97 L 46.65 -25.97 L 46.65 -29.09 L 29.09 -29.09 L 29.09 -0.00 Z M 68.92 -21.82 L 72.33 -21.82 C 72.18 -26.21 68.13 -29.49 62.50 -29.49 C 56.93 -29.49 52.56 -26.25 52.56 -21.36 C 52.56 -17.44 55.40 -15.11 59.94 -13.81 L 63.53 -12.78 C 66.59 -11.93 69.32 -10.85 69.32 -7.96 C 69.32 -4.78 66.25 -2.67 62.21 -2.67 C 58.75 -2.67 55.68 -4.21 55.40 -7.50 L 51.76 -7.50 C 52.10 -2.73 55.96 0.51 62.21 0.51 C 68.92 0.51 72.73 -3.18 72.73 -7.90 C 72.73 -13.35 67.56 -15.11 64.54 -15.91 L 61.59 -16.71 C 59.43 -17.28 55.96 -18.41 55.96 -21.53 C 55.96 -24.32 58.53 -26.36 62.39 -26.36 C 65.91 -26.36 68.58 -24.69 68.92 -21.82 Z M 78.53 -0.00 L 96.31 -0.00 L 96.31 -3.12 L 82.04 -3.12 L 82.04 -13.01 L 95.17 -13.01 L 95.17 -16.14 L 82.04 -16.14 L 82.04 -25.97 L 96.08 -25.97 L 96.08 -29.09 L 78.53 -29.09 L 78.53 -0.00 Z M 103.64 -0.00 L 106.56 -8.24 L 118.33 -8.24 L 121.25 -0.00 L 124.95 -0.00 L 114.26 -29.09 L 110.63 -29.09 L 99.95 -0.00 L 103.64 -0.00 Z M 107.67 -11.36 L 112.33 -24.49 L 112.56 -24.49 L 117.21 -11.36 L 107.67 -11.36 Z M 129.49 -0.00 L 133.01 -0.00 L 133.01 -11.36 L 139.38 -11.36 C 139.63 -11.36 139.87 -11.36 140.12 -11.38 L 146.25 -0.00 L 150.34 -0.00 L 143.77 -12.02 C 147.47 -13.28 149.20 -16.31 149.20 -20.17 C 149.20 -25.31 146.13 -29.09 139.32 -29.09 L 129.49 -29.09 L 129.49 -0.00 Z M 133.01 -14.54 L 133.01 -25.97 L 139.20 -25.97 C 143.92 -25.97 145.74 -23.66 145.74 -20.17 C 145.74 -16.68 143.92 -14.54 139.26 -14.54 L 133.01 -14.54 Z M 178.47 -20.00 C 177.38 -25.97 172.62 -29.49 166.76 -29.49 C 159.32 -29.49 153.92 -23.75 153.92 -14.54 C 153.92 -5.34 159.32 0.40 166.76 0.40 C 172.62 0.40 177.38 -3.12 178.47 -9.09 L 174.95 -9.09 C 174.09 -5.06 170.63 -2.90 166.76 -2.90 C 161.48 -2.90 157.33 -6.99 157.33 -14.54 C 157.33 -22.10 161.48 -26.19 166.76 -26.19 C 170.63 -26.19 174.09 -24.03 174.95 -20.00 L 178.47 -20.00 Z M 184.15 -0.00 L 187.67 -0.00 L 187.67 -13.01 L 203.18 -13.01 L 203.18 -0.00 L 206.71 -0.00 L 206.71 -29.09 L 203.18 -29.09 L 203.18 -16.14 L 187.67 -16.14 L 187.67 -29.09 L 184.15 -29.09 L 184.15 -0.00 Z\" transform=\"translate(346.65, 692)\" fill=\"#7CC4D8\"/>\n</svg>\n");
          } else if (kind === "brand-mark-bone") {
            triggerBlobDownload("nuclide-mark-16curve-bone.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\" width=\"1000\" height=\"1000\" fill=\"none\" role=\"img\" aria-label=\"Logo Mark - Archival Bone\">\n  <title>Logo Mark - Archival Bone</title>\n  <g stroke=\"#E9E3D3\" stroke-width=\"8.8\">\n    <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\"/>\n  </g>\n</svg>\n");
          } else if (kind === "brand-mark-saffron") {
            triggerBlobDownload("nuclide-mark-16curve-saffron.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\" width=\"1000\" height=\"1000\" fill=\"none\" role=\"img\" aria-label=\"Logo Mark - Caustic Mineral to Saffron\">\n  <title>Logo Mark - Caustic Mineral to Saffron</title>\n  <g stroke-width=\"8.8\">\n    <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2E6E86\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#307182\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#32757F\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#34787B\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#377C78\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#397F74\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#3B8370\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#3D866D\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#488966\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#5D8C5D\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#728E54\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#86914B\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#9B9342\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#B09638\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#C4982F\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#D99B26\"/>\n  </g>\n</svg>\n");
          } else if (kind === "brand-mark-cobalt-carmine") {
            triggerBlobDownload("nuclide-mark-16curve-cobalt-carmine.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\" width=\"1000\" height=\"1000\" fill=\"none\" role=\"img\" aria-label=\"Logo Mark - Caustic Cobalt to Carmine\">\n  <title>Logo Mark - Caustic Cobalt to Carmine</title>\n  <g stroke-width=\"8.8\">\n    <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2563EB\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#315EEB\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#3C58EC\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#4853EC\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#534DEC\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#5F48EC\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#6B42ED\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#763DED\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#8039E3\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#8837D0\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#9034BD\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#9832AA\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#A03097\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#A82E84\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#B02B71\"/>\n    <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#B8295E\"/>\n  </g>\n</svg>\n");
          } else if (kind === "ablation-brief-html" || kind === "ablation-deck-brief-html") {
            var isDeckBrief = kind === "ablation-deck-brief-html";
            var briefSlides = ABLATION_DECK_SLIDES.map(function (s, idx) {
              var num = idx < 9 ? ("0" + (idx + 1)) : String(idx + 1);
              return "<section style='margin:20px 0;padding:22px;border:1px solid #E5E7EB;border-radius:10px;background:#F9FAFB'>" +
                "<div style='font-size:11.5px;color:#2E6E86;letter-spacing:0.06em;text-transform:uppercase;font-weight:600;margin-bottom:6px'>Slide " + num + " / 10 &middot; " + s.kicker + "<" + "/div>" +
                "<h2 style='margin:0 0 8px;font-size:20px;color:#141416'>" + s.title + "<" + "/h2>" +
                "<p style='margin:0 0 12px;color:#4B5563;line-height:1.55'>" + s.summary + "<" + "/p>" +
                "<p style='margin:0;color:#1F6E4A;font-size:13px;font-family:monospace'>" + s.metrics.map(function (m) { return m[0] + " (" + m[1] + ")"; }).join(" &middot; ") + "<" + "/p><" + "/section>";
            }).join("\n");
            var briefHtml = [
              "<" + "!DOCTYPE html><" + "html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>",
              "<title>" + (isDeckBrief ? "ABLATION + GEM 10-Slide Architecture Brief" : "ABLATION + GEM Evaluator & Architecture Brief") + closeTag("title"),
              "<style>body{background:#FFFFFF;color:#141416;font-family:system-ui,sans-serif;max-width:860px;margin:36px auto;padding:0 22px;line-height:1.55}" + closeTag("style") + closeTag("head") + "<body>",
              "<p style='color:#2E6E86;font-size:12px;letter-spacing:0.06em;text-transform:uppercase;font-weight:600'>Option-A Public Evaluator Brief &middot; Nuclide Research" + closeTag("p"),
              "<h1 style='font-size:30px;margin:6px 0 10px;color:#141416'>" + (isDeckBrief ? "ABL&forall;TION + GEM 10-Slide Architecture Deck" : "ABL&forall;TION + GEM Architecture &amp; Evaluator Guide") + closeTag("h1"),
              "<p style='color:#4B5563'>37+ ISA static lifting, Z3 symbolic path solving, 91.26% min-cut token slicing, and native GEM desktop inside Nuclide Workbench v1.1.0 ($299 Pro / $1,995/yr Team / $6,000/yr Enterprise)." + closeTag("p"),
              briefSlides,
              "<p style='color:#667085;font-size:12.5px;margin-top:26px'>advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False. Licensing: ablation@nuclide-research.com" + closeTag("p"),
              closeTag("body") + closeTag("html")
            ].join("\n");
            triggerBlobDownload(isDeckBrief ? "ABLATION-Architecture-Deck-Brief.html" : "ABLATION-Evaluator-Brief.html", "text/html;charset=utf-8", briefHtml);
          } else if (kind === "brand-lockup-ablation") {
            triggerBlobDownload("ablation-lockup-horizontal-dark.svg", "image/svg+xml;charset=utf-8", "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1480 420\" width=\"1480\" height=\"420\" fill=\"none\" role=\"img\" aria-label=\"ABLATION by Nuclide Research Horizontal Logo\">\n  <title>ABLATION by Nuclide Research</title>\n  <rect width=\"1480\" height=\"420\" rx=\"28\" fill=\"#0E1012\"/>\n  <g transform=\"translate(70.0, 50.0) scale(0.32)\">\n    <g stroke-width=\"10.5\">\n      <ellipse cx=\"500\" cy=\"500\" rx=\"460.00\" ry=\"170.00\" stroke=\"#2E6E86\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"440.67\" ry=\"189.33\" stroke=\"#33768F\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"421.33\" ry=\"208.67\" stroke=\"#397D97\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"402.00\" ry=\"228.00\" stroke=\"#3E85A0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"382.67\" ry=\"247.33\" stroke=\"#438DA8\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"363.33\" ry=\"266.67\" stroke=\"#4995B1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"344.00\" ry=\"286.00\" stroke=\"#4E9CB9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"324.67\" ry=\"305.33\" stroke=\"#53A4C2\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"305.33\" ry=\"324.67\" stroke=\"#60ACC7\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"286.00\" ry=\"344.00\" stroke=\"#73B4C9\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"266.67\" ry=\"363.33\" stroke=\"#87BCCA\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"247.33\" ry=\"382.67\" stroke=\"#9BC4CC\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"228.00\" ry=\"402.00\" stroke=\"#AECBCE\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"208.67\" ry=\"421.33\" stroke=\"#C2D3D0\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"189.33\" ry=\"440.67\" stroke=\"#D5DBD1\"/>\n      <ellipse cx=\"500\" cy=\"500\" rx=\"170.00\" ry=\"460.00\" stroke=\"#E9E3D3\"/>\n    </g>\n  </g>\n  <path d=\"M57.53515625 0.0 51.1875 -18.28125H23.91796875L17.5703125 0.0H2.58984375L28.69140625 -71.55078125H46.36328125L72.36328125 0.0ZM37.52734375 -60.53125 37.22265625 -59.4140625Q36.71484375 -57.5859375 36.00390625 -55.25Q35.29296875 -52.9140625 27.26953125 -29.5546875H47.8359375L40.77734375 -50.12109375L38.59375 -57.02734375Z M151.48828125 -20.4140625Q151.48828125 -10.6640625 144.17578125 -5.33203125Q136.86328125 0.0 123.86328125 0.0H88.0625V-71.55078125H120.81640625Q133.91796875 -71.55078125 140.646484375 -67.005859375Q147.375 -62.4609375 147.375 -53.57421875Q147.375 -47.48046875 143.998046875 -43.291015625Q140.62109375 -39.1015625 133.71484375 -37.62890625Q142.3984375 -36.61328125 146.943359375 -32.169921875Q151.48828125 -27.7265625 151.48828125 -20.4140625ZM132.29296875 -51.54296875Q132.29296875 -56.3671875 129.220703125 -58.3984375Q126.1484375 -60.4296875 120.10546875 -60.4296875H103.04296875V-42.70703125H120.20703125Q126.5546875 -42.70703125 129.423828125 -44.916015625Q132.29296875 -47.125 132.29296875 -51.54296875ZM136.45703125 -21.58203125Q136.45703125 -31.63671875 122.03515625 -31.63671875H103.04296875V-11.12109375H122.59375Q129.8046875 -11.12109375 133.130859375 -13.736328125Q136.45703125 -16.3515625 136.45703125 -21.58203125Z M169.16796875 0.0V-71.55078125H184.1484375V-11.578125H222.5390625V0.0Z\" transform=\"translate(450.00, 212.00)\" fill=\"#E9E3D3\"/>\n  <path d=\"M57.53515625 -71.55078125 51.1875 -53.26953125H23.91796875L17.5703125 -71.55078125H2.58984375L28.69140625 0.0H46.36328125L72.36328125 -71.55078125ZM37.52734375 -11.01953125 37.22265625 -12.13671875Q36.71484375 -13.96484375 36.00390625 -16.30078125Q35.29296875 -18.63671875 27.26953125 -41.99609375H47.8359375L40.77734375 -21.4296875L38.59375 -14.5234375Z\" transform=\"translate(681.74, 212.00)\" fill=\"#53A4C2\"/>\n  <path d=\"M39.25390625 -59.97265625V0.0H24.2734375V-59.97265625H1.16796875V-71.55078125H62.41015625V-59.97265625Z M76.484375 0.0V-71.55078125H91.46484375V0.0Z M180.94921875 -36.10546875Q180.94921875 -24.93359375 176.53125 -16.453125Q172.11328125 -7.97265625 163.88671875 -3.478515625Q155.66015625 1.015625 144.69140625 1.015625Q127.83203125 1.015625 118.259765625 -8.912109375Q108.6875 -18.83984375 108.6875 -36.10546875Q108.6875 -53.3203125 118.234375 -62.96875Q127.78125 -72.6171875 144.79296875 -72.6171875Q161.8046875 -72.6171875 171.376953125 -62.8671875Q180.94921875 -53.1171875 180.94921875 -36.10546875ZM165.6640625 -36.10546875Q165.6640625 -47.68359375 160.1796875 -54.259765625Q154.6953125 -60.8359375 144.79296875 -60.8359375Q134.73828125 -60.8359375 129.25390625 -54.310546875Q123.76953125 -47.78515625 123.76953125 -36.10546875Q123.76953125 -24.32421875 129.380859375 -17.544921875Q134.9921875 -10.765625 144.69140625 -10.765625Q154.74609375 -10.765625 160.205078125 -17.3671875Q165.6640625 -23.96875 165.6640625 -36.10546875Z M241.84375 0.0 210.6640625 -55.09765625Q211.578125 -47.07421875 211.578125 -42.19921875V0.0H198.2734375V-71.55078125H215.38671875L247.0234375 -15.99609375Q246.109375 -23.6640625 246.109375 -29.9609375V-71.55078125H259.4140625V0.0Z\" transform=\"translate(762.84, 212.00)\" fill=\"#E9E3D3\"/>\n  <path d=\"M16.5849609375 -5.23388671875Q16.5849609375 -2.75537109375 14.77880859375 -1.377685546875Q12.97265625 0.0 9.755859375 0.0H2.21484375V-18.57568359375H8.96484375Q15.50390625 -18.57568359375 15.50390625 -14.06689453125Q15.50390625 -12.4189453125 14.5810546875 -11.29833984375Q13.658203125 -10.177734375 11.970703125 -9.79541015625Q14.185546875 -9.53173828125 15.38525390625 -8.312255859375Q16.5849609375 -7.0927734375 16.5849609375 -5.23388671875ZM12.97265625 -13.763671875Q12.97265625 -15.2666015625 11.9443359375 -15.91259765625Q10.916015625 -16.55859375 8.96484375 -16.55859375H4.73291015625V-10.6787109375H8.96484375Q10.98193359375 -10.6787109375 11.977294921875 -11.436767578125Q12.97265625 -12.19482421875 12.97265625 -13.763671875ZM14.04052734375 -5.431640625Q14.04052734375 -8.71435546875 9.42626953125 -8.71435546875H4.73291015625V-2.01708984375H9.6240234375Q11.93115234375 -2.01708984375 12.98583984375 -2.8740234375Q14.04052734375 -3.73095703125 14.04052734375 -5.431640625Z M34.75244140625 -7.69921875V0.0H32.24755859375V-7.69921875L25.10205078125 -18.57568359375H27.87060546875L33.5263671875 -9.7294921875L39.15576171875 -18.57568359375H41.92431640625Z M77.28369140625 0.0 67.34326171875 -15.8203125 67.4091796875 -14.54150390625 67.47509765625 -12.33984375V0.0H65.23388671875V-18.57568359375H68.16064453125L78.20654296875 -2.64990234375Q78.04833984375 -5.23388671875 78.04833984375 -6.39404296875V-18.57568359375H80.31591796875V0.0Z M98.65478515625 0.263671875Q96.3740234375 0.263671875 94.67333984375 -0.56689453125Q92.97265625 -1.3974609375 92.03662109375 -2.9794921875Q91.1005859375 -4.5615234375 91.1005859375 -6.75V-18.57568359375H93.61865234375V-6.9609375Q93.61865234375 -4.41650390625 94.91064453125 -3.09814453125Q96.20263671875 -1.77978515625 98.6416015625 -1.77978515625Q101.146484375 -1.77978515625 102.537353515625 -3.144287109375Q103.92822265625 -4.5087890625 103.92822265625 -7.13232421875V-18.57568359375H106.43310546875V-6.9873046875Q106.43310546875 -4.73291015625 105.477294921875 -3.09814453125Q104.521484375 -1.46337890625 102.774658203125 -0.599853515625Q101.02783203125 0.263671875 98.65478515625 0.263671875Z M125.45751953125 -16.7958984375Q122.37255859375 -16.7958984375 120.65869140625 -14.811767578125Q118.94482421875 -12.82763671875 118.94482421875 -9.37353515625Q118.94482421875 -5.958984375 120.731201171875 -3.882568359375Q122.517578125 -1.80615234375 125.56298828125 -1.80615234375Q129.46533203125 -1.80615234375 131.4296875 -5.6689453125L133.486328125 -4.640625Q132.33935546875 -2.2412109375 130.262939453125 -0.98876953125Q128.1865234375 0.263671875 125.4443359375 0.263671875Q122.63623046875 0.263671875 120.586181640625 -0.903076171875Q118.5361328125 -2.06982421875 117.461669921875 -4.238525390625Q116.38720703125 -6.4072265625 116.38720703125 -9.37353515625Q116.38720703125 -13.81640625 118.78662109375 -16.33447265625Q121.18603515625 -18.8525390625 125.43115234375 -18.8525390625Q128.3974609375 -18.8525390625 130.38818359375 -17.6923828125Q132.37890625 -16.5322265625 133.31494140625 -14.25146484375L130.9287109375 -13.46044921875Q130.28271484375 -15.08203125 128.852294921875 -15.93896484375Q127.421875 -16.7958984375 125.45751953125 -16.7958984375Z M143.2294921875 0.0V-18.57568359375H145.74755859375V-2.056640625H155.13427734375V0.0Z M165.0224609375 0.0V-18.57568359375H167.54052734375V0.0Z M194.73876953125 -9.47900390625Q194.73876953125 -6.60498046875 193.6181640625 -4.449462890625Q192.49755859375 -2.2939453125 190.44091796875 -1.14697265625Q188.38427734375 0.0 185.69482421875 0.0H178.7470703125V-18.57568359375H184.890625Q189.6103515625 -18.57568359375 192.174560546875 -16.209228515625Q194.73876953125 -13.8427734375 194.73876953125 -9.47900390625ZM192.20751953125 -9.47900390625Q192.20751953125 -12.93310546875 190.315673828125 -14.745849609375Q188.423828125 -16.55859375 184.837890625 -16.55859375H181.26513671875V-2.01708984375H185.40478515625Q187.4482421875 -2.01708984375 188.997314453125 -2.91357421875Q190.54638671875 -3.81005859375 191.376953125 -5.49755859375Q192.20751953125 -7.18505859375 192.20751953125 -9.47900390625Z M204.74560546875 0.0V-18.57568359375H218.8388671875V-16.51904296875H207.263671875V-10.56005859375H218.0478515625V-8.52978515625H207.263671875V-2.056640625H219.37939453125V0.0Z M256.38671875 0.0 251.5615234375 -7.71240234375H245.77392578125V0.0H243.255859375V-18.57568359375H251.99658203125Q255.13427734375 -18.57568359375 256.841552734375 -17.171630859375Q258.548828125 -15.767578125 258.548828125 -13.2626953125Q258.548828125 -11.19287109375 257.342529296875 -9.7822265625Q256.13623046875 -8.37158203125 254.013671875 -8.00244140625L259.287109375 0.0ZM256.017578125 -13.236328125Q256.017578125 -14.85791015625 254.916748046875 -15.708251953125Q253.81591796875 -16.55859375 251.74609375 -16.55859375H245.77392578125V-9.703125H251.8515625Q253.84228515625 -9.703125 254.929931640625 -10.632568359375Q256.017578125 -11.56201171875 256.017578125 -13.236328125Z M269.25439453125 0.0V-18.57568359375H283.34765625V-16.51904296875H271.7724609375V-10.56005859375H282.556640625V-8.52978515625H271.7724609375V-2.056640625H283.88818359375V0.0Z M308.31787109375 -5.12841796875Q308.31787109375 -2.5576171875 306.307373046875 -1.14697265625Q304.296875 0.263671875 300.64501953125 0.263671875Q293.85546875 0.263671875 292.7744140625 -4.4560546875L295.21337890625 -4.94384765625Q295.63525390625 -3.26953125 297.00634765625 -2.485107421875Q298.37744140625 -1.70068359375 300.7373046875 -1.70068359375Q303.17626953125 -1.70068359375 304.501220703125 -2.537841796875Q305.826171875 -3.375 305.826171875 -4.99658203125Q305.826171875 -5.90625 305.410888671875 -6.47314453125Q304.99560546875 -7.0400390625 304.244140625 -7.4091796875Q303.49267578125 -7.7783203125 302.451171875 -8.02880859375Q301.40966796875 -8.279296875 300.14404296875 -8.5693359375Q297.9423828125 -9.05712890625 296.802001953125 -9.544921875Q295.66162109375 -10.03271484375 295.00244140625 -10.632568359375Q294.34326171875 -11.232421875 293.993896484375 -12.03662109375Q293.64453125 -12.8408203125 293.64453125 -13.88232421875Q293.64453125 -16.2685546875 295.470458984375 -17.560546875Q297.29638671875 -18.8525390625 300.69775390625 -18.8525390625Q303.86181640625 -18.8525390625 305.5361328125 -17.883544921875Q307.21044921875 -16.91455078125 307.8828125 -14.5810546875L305.404296875 -14.14599609375Q304.99560546875 -15.62255859375 303.8486328125 -16.288330078125Q302.70166015625 -16.9541015625 300.67138671875 -16.9541015625Q298.443359375 -16.9541015625 297.27001953125 -16.2158203125Q296.0966796875 -15.4775390625 296.0966796875 -14.01416015625Q296.0966796875 -13.1572265625 296.551513671875 -12.596923828125Q297.00634765625 -12.03662109375 297.86328125 -11.647705078125Q298.72021484375 -11.2587890625 301.27783203125 -10.69189453125Q302.134765625 -10.494140625 302.985107421875 -10.289794921875Q303.83544921875 -10.08544921875 304.61328125 -9.802001953125Q305.39111328125 -9.5185546875 306.070068359375 -9.13623046875Q306.7490234375 -8.75390625 307.25 -8.2001953125Q307.7509765625 -7.646484375 308.034423828125 -6.89501953125Q308.31787109375 -6.1435546875 308.31787109375 -5.12841796875Z M318.27197265625 0.0V-18.57568359375H332.365234375V-16.51904296875H320.7900390625V-10.56005859375H331.57421875V-8.52978515625H320.7900390625V-2.056640625H332.90576171875V0.0Z M355.951171875 0.0 353.82861328125 -5.431640625H345.36474609375L343.22900390625 0.0H340.61865234375L348.19921875 -18.57568359375H351.06005859375L358.52197265625 0.0ZM349.5966796875 -16.67724609375 349.47802734375 -16.30810546875Q349.1484375 -15.2138671875 348.50244140625 -13.5L346.12939453125 -7.39599609375H353.0771484375L350.69091796875 -13.5263671875Q350.32177734375 -14.43603515625 349.95263671875 -15.5830078125Z M380.42041015625 0.0 375.59521484375 -7.71240234375H369.8076171875V0.0H367.28955078125V-18.57568359375H376.0302734375Q379.16796875 -18.57568359375 380.875244140625 -17.171630859375Q382.58251953125 -15.767578125 382.58251953125 -13.2626953125Q382.58251953125 -11.19287109375 381.376220703125 -9.7822265625Q380.169921875 -8.37158203125 378.04736328125 -8.00244140625L383.32080078125 0.0ZM380.05126953125 -13.236328125Q380.05126953125 -14.85791015625 378.950439453125 -15.708251953125Q377.849609375 -16.55859375 375.77978515625 -16.55859375H369.8076171875V-9.703125H375.88525390625Q377.8759765625 -9.703125 378.963623046875 -10.632568359375Q380.05126953125 -11.56201171875 380.05126953125 -13.236328125Z M401.5146484375 -16.7958984375Q398.4296875 -16.7958984375 396.7158203125 -14.811767578125Q395.001953125 -12.82763671875 395.001953125 -9.37353515625Q395.001953125 -5.958984375 396.788330078125 -3.882568359375Q398.57470703125 -1.80615234375 401.6201171875 -1.80615234375Q405.5224609375 -1.80615234375 407.48681640625 -5.6689453125L409.54345703125 -4.640625Q408.396484375 -2.2412109375 406.320068359375 -0.98876953125Q404.24365234375 0.263671875 401.50146484375 0.263671875Q398.693359375 0.263671875 396.643310546875 -0.903076171875Q394.59326171875 -2.06982421875 393.518798828125 -4.238525390625Q392.4443359375 -6.4072265625 392.4443359375 -9.37353515625Q392.4443359375 -13.81640625 394.84375 -16.33447265625Q397.2431640625 -18.8525390625 401.48828125 -18.8525390625Q404.45458984375 -18.8525390625 406.4453125 -17.6923828125Q408.43603515625 -16.5322265625 409.3720703125 -14.25146484375L406.98583984375 -13.46044921875Q406.33984375 -15.08203125 404.909423828125 -15.93896484375Q403.47900390625 -16.7958984375 401.5146484375 -16.7958984375Z M431.8505859375 0.0V-8.60888671875H421.8046875V0.0H419.28662109375V-18.57568359375H421.8046875V-10.71826171875H431.8505859375V-18.57568359375H434.36865234375V0.0Z\" transform=\"translate(454.00, 272.00)\" fill=\"#7CC4D8\"/>\n</svg>\n");
          }
        });
      })(dlBtns[i]);
    }
  }

  /* 4b. Interactive Zoe Lab Vault Selective Cloud Handoff & Local Re-Hydration Demo (0 network calls) */
  function initLabHandoffDemo() {
    var root = document.getElementById("lab-handoff-demo");
    if (!root) return;

    var termsEl = document.getElementById("lab-protected-terms");
    var draftEl = document.getElementById("lab-draft-input");
    var scanBtn = document.getElementById("lab-scan-btn");
    var sampleBtn = document.getElementById("lab-sample-btn");
    var copyBtn = document.getElementById("lab-copy-sanitized-btn");
    var rehydrateBtn = document.getElementById("lab-rehydrate-btn");
    var outSanitized = document.getElementById("lab-sanitized-output");
    var outStats = document.getElementById("lab-redaction-stats");
    var outRehydrated = document.getElementById("lab-rehydrated-output");
    var rehydrateWrap = document.getElementById("lab-rehydrate-wrap");

    var lastTokenMap = {};
    var lastSanitized = "";

    var SAMPLE_TERMS = "GENE-NOVEL-42, Assay-X7";
    var SAMPLE_DRAFT = [
      "Debug our Python plotting script for GENE-NOVEL-42 in Assay-X7.",
      "Input CSV path: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).",
      "Compound CMPD-8841 screened against >seq_target_01 ACGTACGTACGTACGTACGTAGG."
    ].join("\n");

    function escapeRegex(s) {
      return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function runScan() {
      if (!draftEl || !outSanitized) return;
      var text = draftEl.value || "";
      var rawTerms = (termsEl ? termsEl.value : "").split(",");
      var customTerms = [];
      for (var t = 0; t < rawTerms.length; t += 1) {
        var cleaned = rawTerms[t].trim();
        if (cleaned) customTerms.push(cleaned);
      }
      customTerms.sort(function (a, b) { return b.length - a.length; });

      var tokenMap = {};
      var valueToToken = {};
      var counters = {};
      var totalHits = 0;

      function replaceMatch(prefix, original) {
        var key = prefix + "::" + original;
        if (valueToToken[key]) {
          totalHits += 1;
          return valueToToken[key];
        }
        counters[prefix] = (counters[prefix] || 0) + 1;
        var idx = String(counters[prefix]);
        while (idx.length < 3) idx = "0" + idx;
        var placeholder = "[" + prefix + "_" + idx + "]";
        valueToToken[key] = placeholder;
        tokenMap[placeholder] = original;
        totalHits += 1;
        return placeholder;
      }

      var result = text;
      var patterns = [
        { prefix: "SECRET", re: /\b(?:sk-[A-Za-z0-9_-]{12,}|AIza[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g },
        { prefix: "CHEM", re: /\bInChI=1S\/[^\s]+|\b[A-Z]{14}-[A-Z]{10}-[A-Z]\b|\bCHEMBL\d+\b|\b(?:CMPD|CPD|PLATE|WELL|ASSAY|LOT)[-_][A-Z0-9-]{2,}\b/g },
        { prefix: "BIO_SEQ", re: />[A-Za-z0-9_.\-|]{3,}|\b[ACGTUNacgtun]{18,}\b/g },
        { prefix: "CLINICAL_ID", re: /\b(?:IRB|NCT|MRN|SUBJECT|SAMPLE|SPECIMEN|PATIENT)[-_:#]?\s*[A-Z0-9-]{3,}\b/g },
        { prefix: "GRANT", re: /\b(?:[RFUKPT]\d{2}[A-Z]{2}\d{6}|NSF[- ]?\d{7})\b/g },
        { prefix: "EMAIL", re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
        { prefix: "PATH", re: /(?:\/(?:home|Users|mnt|media|srv|var\/data)\/[^\s"'<>(),;]+|[A-Za-z]:\\[^\s"'<>(),;]+)/g }
      ];

      for (var p = 0; p < patterns.length; p += 1) {
        (function (spec) {
          result = result.replace(spec.re, function (m) {
            return replaceMatch(spec.prefix, m);
          });
        })(patterns[p]);
      }

      for (var c = 0; c < customTerms.length; c += 1) {
        var termRe = new RegExp("\\b" + escapeRegex(customTerms[c]) + "\\b", "gi");
        result = result.replace(termRe, function (m) {
          return replaceMatch("LAB_TERM", m);
        });
      }

      lastTokenMap = tokenMap;
      lastSanitized = result;
      outSanitized.textContent = result || "(Enter a draft snippet on the left.)";
      if (rehydrateWrap) rehydrateWrap.classList.add("is-hidden");

      var uniqueCount = Object.keys(tokenMap).length;
      if (outStats) {
        outStats.textContent = "";
        var pills = [
          "Redacted spans: " + totalHits + " (" + uniqueCount + " unique tokens)",
          "Raw IP leaked: 0",
          "Verifier: Mono (2,-1)",
          "Network calls: 0"
        ];
        for (var k = 0; k < pills.length; k += 1) {
          var sp = document.createElement("span");
          sp.className = "lab-stat-pill";
          sp.textContent = pills[k];
          outStats.appendChild(sp);
        }
      }
    }

    function runRehydrate() {
      if (!outRehydrated || !rehydrateWrap) return;
      var tokens = Object.keys(lastTokenMap);
      var simulatedReply = tokens.length
        ? "External AI reply (sanitized): Normalize " + tokens[0] + " values in log2 space" +
          (tokens.length > 1 ? ", group replicates by " + tokens[1] + "," : "") +
          " and plot standard-error bars."
        : "No redacted tokens active yet. Click Scan & Redact Locally first.";
      var restored = simulatedReply;
      for (var i = 0; i < tokens.length; i += 1) {
        restored = restored.split(tokens[i]).join(lastTokenMap[tokens[i]]);
      }
      outRehydrated.textContent = restored;
      rehydrateWrap.classList.remove("is-hidden");
    }

    if (scanBtn) scanBtn.addEventListener("click", runScan);
    if (sampleBtn) {
      sampleBtn.addEventListener("click", function () {
        if (termsEl) termsEl.value = SAMPLE_TERMS;
        if (draftEl) draftEl.value = SAMPLE_DRAFT;
        runScan();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!lastSanitized) return;
        copyToClipboard(lastSanitized, function (ok) {
          copyBtn.textContent = ok ? "Copied Sanitized Payload" : "Copy Failed";
          window.setTimeout(function () { copyBtn.textContent = "Copy Sanitized Payload"; }, 1800);
        });
      });
    }
    if (rehydrateBtn) rehydrateBtn.addEventListener("click", runRehydrate);

    runScan();
  }

  /* 5. Zoe In-Browser Research & Systems Co-Pilot */
  function zoeOfflineReply(userMsg) {
    var q = userMsg.toLowerCase();
    if (q.indexOf("diagnos") !== -1 || q.indexOf("prescri") !== -1 || q.indexOf("medical advice") !== -1 || q.indexOf("legal advice") !== -1) {
      return {
        route: "ABSTAIN · Constitutional Boundary",
        text: "Advisory computational tooling only (advisory_only=True, clinical_action_authorized=False). Not medical, clinical, or legal advice."
      };
    }
    if (q.indexOf("lab") !== -1 || q.indexOf("vault") !== -1 || q.indexOf("handoff") !== -1 || q.indexOf("redact") !== -1 || q.indexOf("anthropic") !== -1 || q.indexOf("unpublished") !== -1) {
      return {
        route: "LOCAL COMMIT · Zoe Lab Vault (Module 05)",
        text: "Zoe Lab Vault gives every researcher an isolated local 9-Sister cell (local_first=True, zero silent cloud uploads). When external cloud AI is needed for a specific excerpt, Sister Mono redacts sequences, compound/plate IDs, IRB/specimen IDs, grants, paths, and custom lab terms into opaque tokens, seals a SHA-384 egress receipt, and re-hydrates replies locally."
      };
    }
    if (q.indexOf("safeconvert") !== -1) {
      return {
        route: "LOCAL COMMIT · SafeConvert + Zoe",
        text: "SafeConvert opens as an 8-category offline Unit Converter (Layer 1). Typing 911 (or 991/919/199/119/191/999/111 or 9.11) opens Layer 2: 8 regional packs, 5 languages, Safe People, Kids Mode, Calming Studio, PBKDF2 SHA-256 Proof Vault, and 30-80 m offline BLE Help Beacon. Inside Zoe Mobile, MobileDigestionBundle enforces safeconvert_excluded=true so safety data never syncs to desktop."
      };
    }
    if (q.indexOf("paper") !== -1 || q.indexOf("nistir") !== -1 || q.indexOf("27") !== -1 || q.indexOf("39") !== -1) {
      return {
        route: "LOCAL COMMIT · Monograph Archive",
        text: "All 39 papers (#01-#39) are searchable in Research: Paper #26 (91.26% binary token cut), Paper #27 (NISTIR 8367 grey-box control), Paper #28 (Information Geometry), Paper #37 (Adversarial DFIR). Export BibTeX, offline HTML, or PDF."
      };
    }
    if (q.indexOf("cerotto") !== -1 || q.indexOf("forensic") !== -1 || q.indexOf("dfir") !== -1) {
      return {
        route: "LOCAL COMMIT · CEROTTO Forensics (Module 03)",
        text: "CEROTTO (8,750-line C11, 1.18 MB stripped binary, GTK3) correlates AI-agent sessions, Linux auditd syscalls, and unmounted E01 disk images with event-citation verification."
      };
    }
    if (q.indexOf("kevlar") !== -1 || q.indexOf("mcp") !== -1 || q.indexOf("firewall") !== -1) {
      return {
        route: "LOCAL COMMIT · KEVLAR MCP Firewall (Module 02)",
        text: "KEVLAR (43.6 us inline proxy, 151/151 tests) strips prompt injections from MCP tool schemas via CDR, locks the tool registry at handshake, and blocks credential leaks via outbound Egress DLP."
      };
    }
    if (q.indexOf("cryptogate") !== -1 || q.indexOf("cnsa") !== -1 || q.indexOf("quantum") !== -1 || q.indexOf("cbom") !== -1) {
      return {
        route: "LOCAL COMMIT · CryptoGate CNSA 2.0 (Module 04)",
        text: "CryptoGate emits offline CycloneDX 1.5 CBOMs, SARIF 2.1.0 CI checks, active proof-of-weakness verifiers, and PKCS #7 PDF signature checks."
      };
    }
    if (q.indexOf("frontier") !== -1 || q.indexOf("operating system") !== -1 || q.indexOf("cyberdeck") !== -1 || q.indexOf("sid") !== -1 || q.indexOf("creator") !== -1) {
      return {
        route: "LOCAL COMMIT · Zoe Creator Pack",
        text: "Included with Workbench Pro ($299): Zoe AZA v2.5.0 (Android + Linux), Zoe Frontier OS (GEM 3.1 desktop, MOS 6581 SID synth, 13 cyberdeck STLs), and Fieldglass 4K Optical Studio."
      };
    }
    if (q.indexOf("fieldglass") !== -1 || q.indexOf("phone") !== -1 || q.indexOf("mobile") !== -1 || q.indexOf("app") !== -1) {
      return {
        route: "LOCAL COMMIT · Zoe Mobile & SafeConvert",
        text: "Zoe Mobile ships 23 offline instruments (Android & Swift 6 iOS) with built-in SafeConvert isolated by MobileDigestionBundle (safeconvert_excluded=true). Test both SafeConvert and Lab Vault directly on this page."
      };
    }
    if (q.indexOf("workbench") !== -1 || q.indexOf("tier") !== -1 || q.indexOf("store") !== -1 || q.indexOf("buy") !== -1 || q.indexOf("price") !== -1 || q.indexOf("cost") !== -1 || q.indexOf("ablation") !== -1) {
      return {
        route: "LOCAL COMMIT · Nuclide Workbench v1.1.0",
        text: "Nuclide Workbench v1.1.0 unites ABL∀TION, KEVLAR, CEROTTO, CryptoGate, and Zoe Lab Vault: Pro ($299 one-time, 1 seat + Creator Pack), Team ($1,995/yr, 5 seats + CI/CD), Enterprise ($6,000/yr, 25 air-gapped seats + Net-30 PO), plus Air-Gapped Deployment Sprints ($5,000 - $15,000)."
      };
    }
    if (q.indexOf("91.26") !== -1 || q.indexOf("token") !== -1 || q.indexOf("partition") !== -1 || q.indexOf("min-cut") !== -1 || q.indexOf("slice") !== -1) {
      return {
        route: "LOCAL COMMIT · Paper #26 Benchmark",
        text: "Across 30 stripped-binary tasks (Paper #26), local triage plus Edmonds-Karp min-cut slicing cut paid cloud tokens 91.26% (16,255 -> 1,217, SHA-384 Merkle verified)."
      };
    }
    if (q.indexOf("shannon") !== -1 || q.indexOf("entropy") !== -1 || q.indexOf("metacog") !== -1 || q.indexOf("sharpness") !== -1 || q.indexOf("150") !== -1) {
      return {
        route: "LOCAL COMMIT · Papers #19-#25",
        text: "On 150k-token vocabularies, tiny tail probabilities inflate Shannon entropy even with a clear 65% top token. Thresholded breadth and fourth-power sharpness lift local routing accuracy from 17% to 79%."
      };
    }
    return {
      route: "LOCAL COMMIT · Browser Co-Pilot",
      text: "Ask about Zoe Lab Vault, SafeConvert + Zoe, Paper #26 (91.26% token cut), Paper #27 (NISTIR 8367), or Nuclide Workbench v1.1.0 licensing."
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
      head.textContent = role === "user" ? "You" : ("Zoe · " + (meta || "Browser Co-Pilot"));
      var body = document.createElement("p");
      body.className = "chat-msg-body";
      body.textContent = text;
      row.appendChild(head);
      row.appendChild(body);
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
    }

    function stripThinkBlocks(raw) {
      var openIdx = raw.indexOf("<think>");
      while (openIdx !== -1) {
        var closeSeq = "<" + "/think>";
        var closeIdx = raw.indexOf(closeSeq, openIdx);
        if (closeIdx === -1) break;
        raw = raw.slice(0, openIdx) + raw.slice(closeIdx + closeSeq.length);
        openIdx = raw.indexOf("<think>");
      }
      return raw.trim();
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
            messages: [{ role: "system", content: "You are Zoe. Give concise, grounded, advisory-only technical answers." }].concat(history.slice(-6)),
            max_tokens: 260,
            temperature: 0.2
          })
        }).then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        }).then(function (data) {
          var reply = (((data.choices || [])[0] || {}).message || {}).content || "";
          reply = stripThinkBlocks(reply) || "Local daemon returned an empty response.";
          history.push({ role: "assistant", content: reply });
          appendTurn("zoe", reply, "Local Qwen4-35B-A3B (127.0.0.1:8088)");
        }).catch(function () {
          var fb = zoeOfflineReply(msg);
          history.push({ role: "assistant", content: fb.text });
          appendTurn("zoe", fb.text + " (Local daemon on 127.0.0.1:8088 was not detected, so the built-in browser co-pilot answered.)", fb.route);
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
          appendTurn("zoe", "Conversation cleared. Ask about Zoe Lab Vault, SafeConvert + Zoe, any of the 39 papers, or Nuclide Workbench v1.1.0.", "Ready");
        }
      });
    }
    if (localToggle) {
      localToggle.addEventListener("click", function () {
        useLocalDaemon = !useLocalDaemon;
        localToggle.setAttribute("aria-pressed", useLocalDaemon ? "true" : "false");
        if (useLocalDaemon) {
          localToggle.classList.add("is-active");
          localToggle.textContent = "Local Daemon Active (127.0.0.1:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Local Qwen4-35B-A3B Daemon (127.0.0.1:8088) with Browser Fallback";
        } else {
          localToggle.classList.remove("is-active");
          localToggle.textContent = "Connect Local Daemon (:8088)";
          if (modeBadge) modeBadge.textContent = "Mode: Instant Browser Co-Pilot · Optional Local Qwen4 Bridge (:8088)";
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

  /* 6. Reading Progress Bar, Scroll-Spy Wayfinding & Back-to-Top */
  function initWayfindingAndProgress() {
    var progressBar = document.getElementById("nuclide-read-progress");
    var topBtn = document.getElementById("nuclide-back-to-top");
    var rafPending = false;

    function updateScrollChrome() {
      rafPending = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = pct.toFixed(1) + "%";
      }
      if (topBtn) {
        if (scrollTop > 680) topBtn.classList.add("is-visible");
        else topBtn.classList.remove("is-visible");
      }
    }

    window.addEventListener("scroll", function () {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateScrollChrome);
      }
    }, { passive: true });
    updateScrollChrome();

    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    var jumpLinks = document.querySelectorAll('.quick-jump a[href^="#"]');
    if (jumpLinks.length && typeof window.IntersectionObserver === "function") {
      var sectionMap = {};
      var targets = [];
      for (var i = 0; i < jumpLinks.length; i += 1) {
        var href = jumpLinks[i].getAttribute("href") || "";
        var target = href.length > 1 ? document.getElementById(href.slice(1)) : null;
        if (target) {
          sectionMap[target.id] = jumpLinks[i];
          targets.push(target);
        }
      }
      if (targets.length) {
        var observer = new window.IntersectionObserver(function (entries) {
          for (var j = 0; j < entries.length; j += 1) {
            if (entries[j].isIntersecting) {
              var activeLink = sectionMap[entries[j].target.id];
              if (activeLink) {
                for (var k = 0; k < jumpLinks.length; k += 1) {
                  jumpLinks[k].classList.remove("is-active");
                }
                activeLink.classList.add("is-active");
              }
            }
          }
        }, { rootMargin: "-22% 0px -65% 0px", threshold: 0.01 });
        for (var m = 0; m < targets.length; m += 1) {
          observer.observe(targets[m]);
        }
      }
    }
  }

  var ABLATION_DECK_SLIDES = [
    {
      kicker: "Executive Overview",
      title: "Deterministic Binary Verification & 91.26% AI Token Reduction",
      summary: "37+ ISA lifting, Z3 path solving, 91.26% min-cut token slicing, and GEM desktop inside Nuclide Workbench v1.1.0 ($299 Pro / $1,995/yr Team).",
      metrics: [["37+ ISAs", "21 CPUs, 6 ECUs, 2 FPGAs, 8 VMs"], ["< 200 ms", "50 MB ARM64 context reload"], ["91.26%", "Paper #26 paid token cut"]]
    },
    {
      kicker: "Engineering Motivation",
      title: "Replacing Legacy Per-Seat Rentals & Raw Cloud Token Waste",
      summary: "Eliminates $8,599/seat/yr legacy disassembler rentals, heavy JVM runtimes, and unpartitioned cloud CFG prompts with unified Nuclide Workbench licensing ($299 Pro / $1,995/yr 5-seat Team).",
      metrics: [["$299 Pro", "Perpetual v1.x + Creator Pack"], ["$1,995/yr", "Team 5 Seats + CI/CD"], ["SHA-384", "Merkle receipts & SAT witness"]]
    },
    {
      kicker: "Multi-Architecture Coverage",
      title: "37+ Static ISA Lifters Across CPUs, ECUs, VMs & FPGAs",
      summary: "Lifts heterogeneous firmware bundles (x86-64, ARM64, RISC-V, TriCore TC1.6.2P, C166, RH850, PowerPC/VLE, FPGA bitstreams, and 8 VMs) into a unified IR.",
      metrics: [["21 CPUs", "x86-64, ARM64, ARMv7, RISC-V"], ["6 ECUs", "TriCore, C166, RH850, VLE"], ["142.8 ms", "50.4 MB cache reload measured"]]
    },
    {
      kicker: "Symbolic Engine & Workbench",
      title: "Z3 Constraint Solving, ISO 26262 TCL3 Gate & Native GEM UI",
      summary: "Traces untrusted CAN PDUs and network packets into DMA/memcpy sinks, emitting concrete Z3 SAT overflow witnesses and SARIF 2.1.0 CI reports.",
      metrics: [["85.29%", "ISO 26262 TCL3 taint gate"], ["Z3 SAT", "Concrete reachability witness"], ["SARIF 2.1", "GTK3 GEM + headless CI"]]
    },
    {
      kicker: "Empirical Evidence (Paper #26)",
      title: "91.26% Fewer Paid Cloud Tokens (30 Stripped Binaries)",
      summary: "24/30 single-sink tasks resolved locally by Zoe at $0.00 cloud spend; 6/30 ambiguous multi-sink cruxes compressed 70.1% via Edmonds-Karp min-cut.",
      metrics: [["16,255 -> 1,217", "Paid cloud tokens (91.26% cut)"], ["24 / 30", "Local deterministic triage"], ["70.1%", "Ambiguous crux compression"]]
    },
    {
      kicker: "Min-Cut Partitioning",
      title: "Closed-Loop Triage & Edmonds-Karp Control-Flow Slicing",
      summary: "Four-stage pipeline: SHA-256 binary lift (< 200 ms), deterministic local triage, Edmonds-Karp bottleneck slicing, and Z3 + SARIF receipt generation.",
      metrics: [["Stage 1-2", "Cache lift + local triage"], ["Stage 3", "618 -> 51 crux tokens (91.7%)"], ["Stage 4", "Z3 SAT + SHA-384 Merkle"]]
    },
    {
      kicker: "Coordinated Disclosures",
      title: "6 Published CVEs & Internal Adoption by Cisco PSIRT",
      summary: "Static discovery of CVE-2026-76420 (CVSS 9.0 Critical), CVE-2026-76412/13 (CVSS 8.5 High), and CVE-2026-76447 (CVSS 5.3 Medium) without live exploit execution.",
      metrics: [["6 CVEs", "Cisco Secure FMC & ISE"], ["CVSS 9.0", "Critical peer impersonation"], ["PSIRT", "Adopted internally by Cisco"]]
    },
    {
      kicker: "Evaluator CLI & Integrity",
      title: "Representative Execution Trace & Air-Gapped Verification",
      summary: "Runs offline with zero license servers or cloud telemetry; verify release archives locally with sha256sum -c SHA256SUMS prior to air-gapped CI deployment.",
      metrics: [["ablation analyze", "--taint --slice-gate --sarif"], ["0 Beacons", "Zero external telemetry"], ["SHA-256", "Signed offline archives"]]
    },
    {
      kicker: "Unified Workbench Licensing",
      title: "Three Predictable Tiers for Individuals, Teams & Air-Gapped Sites",
      summary: "Nuclide Workbench Pro ($299 perpetual v1.x, 1 seat + Zoe Creator Pack), Team ($1,995/yr, 5 seats + CI/CD), and Enterprise ($6,000/yr, 25-seat air-gapped site + Net-30 PO).",
      metrics: [["$46,476", "Est. Year-1 savings (5 seats)"], ["$1,995/yr", "Team (5 seats + CI/CD)"], ["$6,000/yr", "Enterprise 25-seat site"]]
    },
    {
      kicker: "Procurement & Scope Boundary",
      title: "Evaluator Onboarding, Caustic Identity & Scope Floor",
      summary: "Configure licenses below, export an instant PO quote, or email ablation@nuclide-research.com. Outputs remain strictly advisory computational diagnostics.",
      metrics: [["advisory_only", "True (non-clinical scope)"], ["6p Guide", "LaTeX Evaluator Guide PDF"], ["10 Slides", "Interactive Architecture Deck"]]
    }
  ];

  function initAblationDeckViewer() {
    var viewer = document.getElementById("ablation-deck-viewer");
    if (!viewer) return;
    var mode = viewer.getAttribute("data-deck-mode") || "repo";
    var slidePrefix = viewer.getAttribute("data-slide-prefix") || "";
    var imgEl = document.getElementById("ablation-deck-img");
    var counterEl = document.getElementById("ablation-deck-counter");
    var captionEl = document.getElementById("ablation-deck-caption");
    var prevBtn = document.getElementById("ablation-deck-prev");
    var nextBtn = document.getElementById("ablation-deck-next");
    var pills = viewer.querySelectorAll("[data-deck-slide]");
    var eKicker = document.getElementById("ablation-deck-embed-kicker");
    var eTitle = document.getElementById("ablation-deck-embed-title");
    var eSummary = document.getElementById("ablation-deck-embed-summary");
    var eMetrics = document.getElementById("ablation-deck-embed-metrics");
    var idx = 0;

    function renderSlide(nextIdx) {
      if (nextIdx < 0) nextIdx = ABLATION_DECK_SLIDES.length - 1;
      if (nextIdx >= ABLATION_DECK_SLIDES.length) nextIdx = 0;
      idx = nextIdx;
      var slide = ABLATION_DECK_SLIDES[idx];
      var pad = idx < 9 ? ("0" + (idx + 1)) : String(idx + 1);
      if (counterEl) counterEl.textContent = "Slide " + pad + " / 10";
      if (captionEl) captionEl.textContent = slide.kicker + " - " + slide.title;

      if (mode === "repo" && imgEl) {
        imgEl.setAttribute("src", slidePrefix + "slide-" + pad + ".png");
        imgEl.setAttribute("alt", "Slide " + pad + " of 10: " + slide.title);
      } else {
        if (eKicker) eKicker.textContent = slide.kicker;
        if (eTitle) eTitle.textContent = slide.title;
        if (eSummary) eSummary.textContent = slide.summary;
        if (eMetrics) {
          eMetrics.innerHTML = "";
          for (var m = 0; m < slide.metrics.length; m += 1) {
            var box = document.createElement("div");
            box.className = "deck-embed-metric";
            var st = document.createElement("strong");
            st.textContent = slide.metrics[m][0];
            var sp = document.createElement("span");
            sp.textContent = slide.metrics[m][1];
            box.appendChild(st);
            box.appendChild(sp);
            eMetrics.appendChild(box);
          }
        }
      }

      for (var p = 0; p < pills.length; p += 1) {
        var on = p === idx;
        pills[p].classList.toggle("is-active", on);
        pills[p].setAttribute("aria-pressed", on ? "true" : "false");
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () { renderSlide(idx - 1); });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () { renderSlide(idx + 1); });
    }
    for (var i = 0; i < pills.length; i += 1) {
      (function (pill, targetIdx) {
        pill.addEventListener("click", function () { renderSlide(targetIdx); });
      })(pills[i], i);
    }
    viewer.addEventListener("keydown", function (ev) {
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        renderSlide(idx - 1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        renderSlide(idx + 1);
      }
    });
    renderSlide(0);
  }

  function bootAll() {
    initCopyButtons();
    initInspectorTriggers();
    initPaperReaderAndFilter();
    initRoiCalculator();
    initStoreCheckout();
    initSafeConvertAndDirectDownloads();
    initLabHandoffDemo();
    initAblationDeckViewer();
    initZoeChat();
    initWayfindingAndProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
})();
