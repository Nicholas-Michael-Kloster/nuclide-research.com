/* ==========================================================================
   nuclide-research.com/ablation - Ablation x Zoe v2.96.0 Showcase Client
   100% Vanilla JS | Zero External CDNs | Offline file:// Parity Guaranteed
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "ablation_modes": [
      {
        "key": "zoe-auto",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "0 CLOUD TOKENS",
        "title": "Zoe Free-Token Auto Mode (Offline-First)",
        "command": "ablation zoe --binary firmware.bin --va 0x4012a0 --mode zoe-auto",
        "provider": "Zoe Free-Token Local Engine (local Qwen2.5 + Gear-1 ELIZA fallback)",
        "cloud_tokens": "$0.00 marginal cloud token cost (0 tokens)",
        "abstention_gate": "Zoe Calibrated Abstention Gate | Ambiguous => deliberate or abstain",
        "summary": "Built completely from scratch for defensive reverse-engineering: probes loopback llama-server (:8080) or Ollama (:11434) with strict loopback-only URL enforcement, or falls back in <5 ms to deterministic Gear-1 Zoe-ELIZA static taint & disassembly triage."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "OFFLINE <5 MS",
        "title": "Gear-1 Deterministic Zoe-ELIZA Companion",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "Zoe Gear-1 ELIZA Engine (pure Python stdlib)",
        "cloud_tokens": "0 tokens (zero network, zero GPU required)",
        "abstention_gate": "Calibrated bounded confidence + deterministic callee/taint rationale",
        "summary": "Produces AnalysisOutput-compatible role, name, and defensive vulnerability rationale from static disassembly, callees, and strings even on air-gapped hosts with zero third-party model SDKs."
      },
      {
        "key": "zoe-local",
        "group": "Zoe Free-Token (0 Cloud)",
        "badge": "LOCAL QWEN2.5",
        "title": "Loopback Qwen2.5 Local Workstation Stem",
        "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080",
        "provider": "Loopback 127.0.0.1:8080 / :11434 (Qwen2.5)",
        "cloud_tokens": "0 cloud tokens (100% local RAM/VRAM inference)",
        "abstention_gate": "Loopback-only guard rejects non-local hosts and userinfo URLs",
        "summary": "Connects your local llama.cpp or Ollama workstation server directly to Ablation's from-scratch BinaryContext and FuncProfiler pipelines while keeping proprietary firmware off public clouds."
      },
      {
        "key": "anthropic",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO ANTHROPIC",
        "title": "Bring-Your-Own Anthropic Claude",
        "command": "ablation zoe --mode anthropic --model claude-sonnet-4-5 --binary fw.bin",
        "provider": "Anthropic SDK or local claude CLI",
        "cloud_tokens": "User-owned ANTHROPIC_API_KEY (never logged or persisted)",
        "abstention_gate": "Ablation BinaryContext + FunctionDB prior retrieval pre-grounds prompt",
        "summary": "Plug your own Anthropic API key or Claude CLI directly into Ablation's reverse-engineering loop inside AgentLoop and the GEM Lab embedded terminal."
      },
      {
        "key": "openai",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO OPENAI / LOCAL",
        "title": "Bring-Your-Own OpenAI or Compatible Endpoint",
        "command": "ablation zoe --mode openai --model gpt-4o --binary kernel_drv.sys",
        "provider": "OpenAI SDK or stdlib /v1/chat/completions",
        "cloud_tokens": "User-owned OPENAI_API_KEY / OPENAI_BASE_URL",
        "abstention_gate": "Keeps deterministic static evidence separated from model hypotheses",
        "summary": "Integrates cleanly with OpenAI models or any self-hosted OpenAI-compatible vLLM, LM Studio, or local gateway endpoint."
      },
      {
        "key": "gemini",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO GEMINI",
        "title": "Bring-Your-Own Google Gemini",
        "command": "ablation zoe --mode gemini --binary app.apk --va 0x1040",
        "provider": "google-genai SDK or REST endpoint",
        "cloud_tokens": "User-owned GEMINI_API_KEY / GOOGLE_API_KEY",
        "abstention_gate": "Combines Android DEX-to-JNI static taint with Gemini reasoning",
        "summary": "Connects your own Gemini credentials to inspect stripped ELF, Mach-O, PE, and cross-layer Android APK targets without vendor lock-in."
      },
      {
        "key": "cli",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO CLI AGENT",
        "title": "Bring-Your-Own Interactive CLI Agent",
        "command": "ablation zoe --mode cli --agent-cmd \"kimi -p {prompt}\" --binary firmware.bin",
        "provider": "External CLI executable (kimi, claude, codex, or custom command)",
        "cloud_tokens": "User-owned CLI subscription or local agent policy",
        "abstention_gate": "shell=False isolated process execution + GEM shared Lab state protocol",
        "summary": "Invokes your own installed interactive CLI agent directly via argv without shell interpolation, grounding prompts with Ablation BinaryContext and FuncProfiler static evidence."
      },
      {
        "key": "mcp",
        "group": "BYO-Agent (Your Keys / Tools)",
        "badge": "BYO MCP / CLI",
        "title": "Bring-Your-Own MCP Server or CLI Agent (Kevlar-Ready)",
        "command": "ablation gui target.elf --agent kimi",
        "provider": "MCP stdio JSON-RPC or CLI (kimi, claude, codex, custom)",
        "cloud_tokens": "User-selected external agent or proxy policy",
        "abstention_gate": "shell=False isolated execution + Kevlar CDR firewall compatible",
        "summary": "Embeds your favorite CLI agent inside the native GEM Lab workbench or routes stdio MCP tool calls through Kevlar prompt-injection and tool-taint defenses."
      }
    ],
    "ablation_tiers": [
      {
        "id": "tier-community",
        "badge": "EARLY ACCESS · LICENSED CORE",
        "name": "Community CLI & Workbench",
        "price": "$0",
        "cadence": "Free for researchers, students & air-gapped labs (via Sponsors / Access)",
        "highlight": false,
        "features": [
          "Core Ablation CLI v2.96.0 + ablation zoe, ablation doctor, ablation gui",
          "Zoe Free-Token Mode (gear1_eliza + loopback local_qwen, 0 cloud tokens)",
          "BYO-Agent adapters (Anthropic, OpenAI, Gemini, MCP stdio & CLI agents)",
          "Core ELF / PE / Mach-O / ARM / x86 / MIPS / RISC-V defensive analyzers",
          "SARIF 2.1.0, JSON & GEM Spatial IR exports"
        ],
        "cta_label": "Request Access via GitHub Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      },
      {
        "id": "tier-pro",
        "badge": "COMMERCIAL DUAL-LICENSE*",
        "name": "Pro / Researcher",
        "price": "$149-$299/yr",
        "cadence": "or $199 perpetual + 1 yr updates (no GPL disclosure obligation)",
        "highlight": true,
        "features": [
          "Everything in Community plus commercial dual-license on NuClide Research's original ablation code*",
          "Full 30+ ISA & esoteric target pack (PA-RISC, SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, BYOVD, DEX-to-JNI)",
          "MCP tool taint auditing & Kevlar firewall policy profiles",
          "Pre-built cross-platform desktop bundles & priority release channel",
          "Clean startup with optional emulation (unicorn) & YAML decoupling"
        ],
        "cta_label": "License / Sponsor Pro Tier",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      },
      {
        "id": "tier-team",
        "badge": "ENTERPRISE & DEFENSE IR",
        "name": "Team / Commercial",
        "price": "$750-$1,500+",
        "cadence": "per seat / yr (+ Custom Air-Gapped & Cerotto Enterprise Add-On)",
        "highlight": false,
        "features": [
          "Multi-seat commercial licensing for engineering, DFIR & firmware teams",
          "Air-gapped offline bundle + reproducible SHA-256 verification & provenance packs",
          "Optional proprietary Cerotto v0.6.0 C11 forensic agent-incident & E01 disk workbench add-on",
          "SSDF / NIST SP 800-218 SBOM attestation & TCL3 labeled-taint deliverables",
          "Custom ISA lifters, internal MCP security hardening & engineering retainer"
        ],
        "cta_label": "Team / Enterprise Inquiry via Sponsors",
        "cta_href": "https://github.com/sponsors/Nicholas-Michael-Kloster"
      }
    ]
  };

  var ISA_TARGETS = [
    // Native CPUs (21)
    { cat: "native", catLabel: "Native CPU", name: "x86-32 (i386)", abi: "CDECL32 / PIC & non-PIC PLT", detail: "Stack frame recovery, GOT/PLT thunk resolution, and defensive taint auditing." },
    { cat: "native", catLabel: "Native CPU", name: "x86-64 (AMD64 / PE)", abi: "SysV AMD64 / Win64 / BYOVD", detail: "RIP-relative xref indexing, Windows kernel driver IOCTL & BYOVD auditing." },
    { cat: "native", catLabel: "Native CPU", name: "ARM32", abi: "EABI / AAPCS32", detail: "Interprocedural taint tracking and integer overflow detection on 32-bit ELF." },
    { cat: "native", catLabel: "Native CPU", name: "ARM64 (AArch64)", abi: "AAPCS64 / Mach-O / ELF", detail: "Symbolic slicing, flow-sensitive taint, and pointer-auth aware call graphs." },
    { cat: "native", catLabel: "Native CPU", name: "Thumb / Thumb-2", abi: "Mixed 16/32-bit Embedded", detail: "Firmware mode-switch lifting and compact microcontroller disassembly." },
    { cat: "native", catLabel: "Native CPU", name: "MIPS32", abi: "O32 ABI (BE / LE)", detail: "Delay-slot CFG builder, GP-relative string resolution, and router firmware taint." },
    { cat: "native", catLabel: "Native CPU", name: "MIPS64", abi: "N64 ABI / Cisco OCTEON / RouterOS", detail: "64-bit network appliance and telecom control-plane binary auditing." },
    { cat: "native", catLabel: "Native CPU", name: "nanoMIPS", abi: "Compact 16/32/48-bit Frame", detail: "Custom frame decoder and taint tracker for embedded baseband targets." },
    { cat: "native", catLabel: "Native CPU", name: "PowerPC 32 (PPC32)", abi: "SysV / GOT2 PIC / PEF CFM / VLE", detail: "Variable-length encoding, Mac OS 8/9 CFM PEF, and GOT2 PIC resolution." },
    { cat: "native", catLabel: "Native CPU", name: "PowerPC 64 (PPC64)", abi: "ELFv1 / ELFv2 / AIX XCOFF32/64", detail: "TOC pointer tracking and enterprise AIX XCOFF security inspection." },
    { cat: "native", catLabel: "Native CPU", name: "PPC476 Book E", abi: "Book E Embedded Lifter", detail: "Dedicated PowerPC 476 Book E instruction lifting and MMU-aware analysis." },
    { cat: "native", catLabel: "Native CPU", name: "RISC-V RV32", abi: "ilp32 / HiSilicon WS63 / BS21", detail: "Standard RV32IMAC plus HiSilicon WS63/Hi3863/BS21 custom extension decoding." },
    { cat: "native", catLabel: "Native CPU", name: "RISC-V RV64", abi: "lp64 Linux & Firmware ELF", detail: "64-bit RISC-V compressed decoding, GP resolution, and taint propagation." },
    { cat: "native", catLabel: "Native CPU", name: "Alpha AXP", abi: "21064 / 21164 / 21264 ECOFF & ELF", detail: "Raw decoder and PALcode-aware static analysis for legacy Alpha binaries." },
    { cat: "native", catLabel: "Native CPU", name: "Synopsys ARC", abi: "ARC EM / ARC HS / 770D", detail: "Embedded IoT and storage controller firmware lifting across ARC families." },
    { cat: "native", catLabel: "Native CPU", name: "LoongArch64", abi: "LP64D / KASAN & KCOV V2", detail: "LoongArch64 ELF lifting with kernel sanitizer instrumentation awareness." },
    { cat: "native", catLabel: "Native CPU", name: "HP-UX PA-RISC 1.0 / 1.1", abi: "SOM / DLT / PLT / Unwind", detail: "Enterprise PA-RISC SOM object parsing, unwind tables, and taint tracing." },
    { cat: "native", catLabel: "Native CPU", name: "SunOS SPARC", abi: "OMAGIC a.out / 12-byte Relocs", detail: "Register-window aware SPARC lifting and legacy SunOS relocation decoding." },
    { cat: "native", catLabel: "Native CPU", name: "IBM z/OS S/390 & z/Arch", abi: "XPLINK / BFP / Pseudo-C / NETDATA", detail: "Mainframe calling-convention recovery, Pseudo-C output, and NETDATA parsing." },
    { cat: "native", catLabel: "Native CPU", name: "Motorola MC88100 (M88K)", abi: "DG/UX ELF & BCS COFF", detail: "Dedicated M88K RISC decoder for historic UNIX workstation binaries." },
    { cat: "native", catLabel: "Native CPU", name: "Intel MCS-51 / 8051", abi: "8051 / TI CC254x", detail: "Banked SFR memory modeling and BLE/wireless microcontroller firmware audits." },

    // Automotive & Industrial ECUs (6)
    { cat: "automotive", catLabel: "Automotive ECU", name: "Infineon TriCore TC1.6x", abi: "TriCore 32-bit ECU", detail: "Powertrain and ASIL safety controller static CFG and taint auditing." },
    { cat: "automotive", catLabel: "Automotive ECU", name: "Infineon / Siemens C166 / C167", abi: "CFG + DPP Register Model", detail: "Data Page Pointer (DPP) segment tracking and interrupt vector recovery." },
    { cat: "automotive", catLabel: "Automotive ECU", name: "Renesas V850 / RH850", abi: "V850E2R / V850E3V5 / RH850 G3M", detail: "ASIL-D automotive gateway and body-control firmware vulnerability scanning." },
    { cat: "automotive", catLabel: "Automotive ECU", name: "Motorola M68K / CPU32", abi: "68000-68040 / CPU32 ECU", detail: "Classic industrial, Atari/Mac, and embedded ECU firmware disassembly." },
    { cat: "automotive", catLabel: "Automotive ECU", name: "Renesas SH-2A", abi: "SuperH Embedded Control", detail: "Fixed-width SuperH lifting, literal-pool xrefs, and control-flow checks." },
    { cat: "automotive", catLabel: "Automotive ECU", name: "TI DSP TMS320C28x", abi: "C28x / COFF2 Real-Time DSP", detail: "Motor-control and power-electronics DSP COFF2 firmware auditing." },

    // FPGA & Telecom Silicon (2)
    { cat: "fpga", catLabel: "FPGA & Silicon", name: "Xilinx MicroBlaze", abi: "Soft-Core FPGA ELF / Raw", detail: "Delay-slot CFG builder and peripheral MMIO taint inside FPGA bitstreams." },
    { cat: "fpga", catLabel: "FPGA & Silicon", name: "Xilinx Versal & ZynqMP", abi: "PDI / CDO / NPI / WDB / BOOT.BIN", detail: "Boot-image container auditing plus Verilog/VHDL RTL, lpGBT, and SPECS checks." },

    // VMs, Mobile & Bytecode Runtimes (8)
    { cat: "vm", catLabel: "VM & Mobile", name: "Android Dalvik / ART DEX + JNI", abi: "APK / XAPK / Binary XML / Binder", detail: "Cross-layer Java-to-JNI native taint tracking and manifest/IPC auditing." },
    { cat: "vm", catLabel: "VM & Mobile", name: "Java JVM", abi: ".class / .JAR Bytecode", detail: "Constant-pool resolution, gadget chain sinks, and deserialization auditing." },
    { cat: "vm", catLabel: "VM & Mobile", name: "HarmonyOS ArkTS", abi: ".abc Panda Bytecode", detail: "ArkTS .abc parser, register disassembler, and high-level decompiler." },
    { cat: "vm", catLabel: "VM & Mobile", name: "Erlang BEAM", abi: ".beam IFF 85 Bytecode", detail: "Obfuscated BEAM chunk inspection and bytecode lifting for telecom switches." },
    { cat: "vm", catLabel: "VM & Mobile", name: "MicroPython", abi: ".mpy v6 Bytecode Lifter", detail: "Frozen embedded MicroPython module disassembly and sink auditing." },
    { cat: "vm", catLabel: "VM & Mobile", name: "Python Bytecode", abi: ".pyc 3.8-3.12 Scanner", detail: "Cross-version marshal & opcode inspection for unsafe deserialization and exec sinks." },
    { cat: "vm", catLabel: "VM & Mobile", name: "IBM TIMi / QSYS SAVF", abi: "IBM i / AS400 Save File", detail: "Native IBM QSYS SAVF container extraction and TIMi bytecode auditing." },
    { cat: "vm", catLabel: "VM & Mobile", name: "TclPro (.tbc)", abi: "Compiled Tcl Bytecode", detail: "TclPro bytecode stream decoder and command-injection surface recovery." }
  ];

  var ABLATION_PLATES = [
    {
      tag: "GTK3 DESKTOP WORKBENCH · LIVE CAPTURE",
      title: "Live GEM Lab Desktop GUI & Embedded Terminal",
      src: "../assets/ablation/ablation-gem-lab-gui.png",
      alt: "Live GTK3 GEM Lab desktop workbench showing investigation tree, Spatial IR canvas, and embedded terminal",
      caption: "Captured directly from gem-lab GTK3 + VTE 2.91 on synthetic firmware fixtures: shared append-only events.jsonl tree, chart pane, and isolated agent terminal."
    },
    {
      tag: "SPATIAL IR SCHEMA v1 · DETERMINISTIC REPLAY",
      title: "GEM Spatial IR Geometry & Numeric Assertions",
      src: "../assets/ablation/ablation-gem-spatial-ir.png",
      alt: "Deterministic Spatial IR scene rendered with verified geometry primitives and assertions",
      caption: "Rendered by gem render from Spatial IR v1 (6 primitives, 7 deterministic assertions) alongside SHA-256 verified CGA/VGA/NDC .gem VDI replay."
    },
    {
      tag: "CLI TRIAGE · ZOE FREE-TOKEN OFFLINE",
      title: "Real CLI Triage: analyze, zoe --offline & doctor",
      src: "../assets/ablation/ablation-cli-triage.png",
      alt: "Terminal capture of ablation analyze, ablation zoe offline triage, and ablation doctor diagnostics",
      caption: "Verbatim CLI output from synthetic ELF64 binary analysis, Gear-1 zoe-eliza offline function triage ($0.00 / 0 cloud tokens), and dependency health diagnostics."
    },
    {
      tag: "BAOBAB-ADAPTED VIEW · CONCENTRIC RINGS",
      title: "GEM Lab Concentric Rings Investigation Chart",
      src: "../assets/ablation/ablation-rings-chart.png",
      alt: "Concentric Rings chart visualizing binary investigation hierarchy inside GEM Lab",
      caption: "Radial concentric rings hierarchy view showing call-depth and module coverage across analyzed binary subsystems inside gem-lab."
    },
    {
      tag: "SUBTREE COVERAGE · TREEMAP",
      title: "GEM Lab Subtree Treemap Visualization",
      src: "../assets/ablation/ablation-treemap-chart.png",
      alt: "Subtree Treemap chart visualizing proportional binary section and function weights in GEM Lab",
      caption: "Proportional treemap breakdown derived from authoritative events.jsonl investigation logs for rapid binary surface triage."
    }
  ];

  var state = {
    data: FALLBACK_DATA,
    activeMode: "zoe-auto",
    activeIsaFilter: "all",
    lastFocusedEl: null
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

  function linkAttrs(className, href) {
    var attrs = { className: className, href: href || "#" };
    if (href && href.indexOf("http") === 0) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    return attrs;
  }

  function renderDualMode() {
    var modes = state.data.ablation_modes || FALLBACK_DATA.ablation_modes;
    var freeBox = document.getElementById("ablationModeTabsFree");
    var byoBox = document.getElementById("ablationModeTabsByo");
    if (!freeBox || !byoBox) { return; }

    freeBox.textContent = "";
    byoBox.textContent = "";

    var active = modes[0];
    modes.forEach(function (m) {
      var isSel = m.key === state.activeMode;
      if (isSel) { active = m; }
      var btn = el("button", {
        type: "button",
        className: "mode-tab-btn" + (isSel ? " is-active" : ""),
        role: "tab",
        "aria-selected": isSel ? "true" : "false"
      }, m.badge);
      btn.addEventListener("click", function () {
        state.activeMode = m.key;
        renderDualMode();
      });
      var isFree = m.group === "free" || (m.group && m.group.indexOf("Free") !== -1);
      if (isFree) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    if (active) {
      var activeIsFree = active.group === "free" || (active.group && active.group.indexOf("Free") !== -1);
      var set = function (id, val) {
        var n = document.getElementById(id);
        if (n) { n.textContent = val; }
      };
      set("modeTermBar", "ABLATION v2.96.0 · " + (activeIsFree ? "ZOE FREE-TOKEN" : "BYO AGENT"));
      set("modeBadge", active.badge);
      set("modeTitle", active.title);
      set("modeCmd", active.command);
      set("modeProvider", active.provider);
      set("modeTokens", active.cloud_tokens || active.tokens || "");
      set("modeGate", active.abstention_gate);
      set("modeSummary", active.summary);
    }
  }

  function renderIsaMatrix() {
    var grid = document.getElementById("isaMatrixGrid");
    var status = document.getElementById("isaCountStatus");
    if (!grid) { return; }
    grid.textContent = "";

    var filtered = ISA_TARGETS.filter(function (item) {
      return state.activeIsaFilter === "all" || item.cat === state.activeIsaFilter;
    });

    if (status) {
      status.textContent = "Showing " + filtered.length + " of " + ISA_TARGETS.length + " verified architectures & runtimes";
    }

    filtered.forEach(function (item) {
      var card = el("article", { className: "isa-card", "data-cat": item.cat });
      card.appendChild(el("span", { className: "isa-cat-tag" }, item.catLabel));
      card.appendChild(el("h3", null, item.name));
      card.appendChild(el("p", null, item.detail));
      card.appendChild(el("div", { className: "isa-abi" }, item.abi));
      grid.appendChild(card);
    });
  }

  function openLightbox(plate) {
    var box = document.getElementById("plateLightbox");
    if (!box) { return; }
    state.lastFocusedEl = document.activeElement;
    var tagEl = document.getElementById("lightboxTag");
    var imgEl = document.getElementById("lightboxImg");
    var titleEl = document.getElementById("lightboxTitle");
    var capEl = document.getElementById("lightboxCaption");
    if (tagEl) { tagEl.textContent = plate.tag; }
    if (imgEl) {
      imgEl.src = plate.src;
      imgEl.alt = plate.alt;
    }
    if (titleEl) { titleEl.textContent = plate.title; }
    if (capEl) { capEl.textContent = plate.caption; }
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

  function renderGallery() {
    var grid = document.getElementById("ablationGalleryGrid");
    if (!grid) { return; }
    grid.textContent = "";

    ABLATION_PLATES.forEach(function (pl) {
      var card = el("article", { className: "plate-card" });
      var thumbBtn = el("button", {
        type: "button",
        className: "plate-thumb-btn",
        "aria-label": "Zoom " + pl.title
      });
      thumbBtn.appendChild(el("img", { src: pl.src, alt: pl.alt, loading: "lazy" }));
      thumbBtn.addEventListener("click", function () { openLightbox(pl); });
      card.appendChild(thumbBtn);

      var meta = el("div", { className: "plate-meta" });
      meta.appendChild(el("span", { className: "plate-tag" }, pl.tag));
      meta.appendChild(el("h3", null, pl.title));
      meta.appendChild(el("p", null, pl.caption));
      card.appendChild(meta);
      grid.appendChild(card);
    });
  }

  function buildTierCard(t) {
    var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
    card.appendChild(el("span", { className: "tier-badge" }, t.badge));
    card.appendChild(el("h4", null, t.name));
    card.appendChild(el("div", { className: "tier-price" }, t.price));
    card.appendChild(el("div", { className: "tier-cadence" }, t.cadence));
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    card.appendChild(ul);
    var btnClass = t.highlight ? "btn btn-ruby" : "btn btn-teal-folio";
    card.appendChild(el("a", linkAttrs(btnClass, t.cta_href), t.cta_label));
    return card;
  }

  function renderTiers() {
    var grid = document.getElementById("ablationTiersGrid");
    if (!grid) { return; }
    grid.textContent = "";
    var tiers = (state.data && state.data.ablation_tiers) || FALLBACK_DATA.ablation_tiers;
    tiers.forEach(function (t) {
      grid.appendChild(buildTierCard(t));
    });
  }

  function bindEvents() {
    // Mobile nav drawer toggle
    var navToggle = document.getElementById("navToggle");
    var mobileNav = document.getElementById("mobileNav");
    if (navToggle && mobileNav) {
      navToggle.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 1-Click Vellum / Nocturnal Velvet Folio Theme Toggle
    var themeToggle = document.getElementById("themeToggle");
    var themeLabel = document.getElementById("themeToggleLabel");
    function applyTheme(t) {
      document.body.setAttribute("data-theme", t);
      if (themeLabel) {
        themeLabel.textContent = t === "nocturnal" ? "Vellum" : "Velvet";
      }
      try { window.localStorage.setItem("zoe_folio_theme", t); } catch (_e) {}
    }
    try {
      var savedTheme = window.localStorage.getItem("zoe_folio_theme");
      if (savedTheme === "nocturnal" || savedTheme === "vellum") {
        applyTheme(savedTheme);
      }
    } catch (_e) {}
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var cur = document.body.getAttribute("data-theme") || "vellum";
        applyTheme(cur === "nocturnal" ? "vellum" : "nocturnal");
      });
    }

    // Copy buttons
    document.querySelectorAll(".copy-btn[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) { return; }
        var txt = target.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            btn.textContent = "Copied!";
            setTimeout(function () { btn.textContent = "Copy"; }, 1400);
          }).catch(function () {});
        }
      });
    });

    // ISA Filter Pills
    document.querySelectorAll("[data-isa-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeIsaFilter = btn.getAttribute("data-isa-filter");
        document.querySelectorAll("[data-isa-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
        });
        renderIsaMatrix();
      });
    });

    // Hero preview buttons -> open primary GEM Lab GUI plate in lightbox
    var openHeroPlate = function () { openLightbox(ABLATION_PLATES[0]); };
    var heroPreviewBtn = document.getElementById("heroPreviewBtn");
    var heroZoomChip = document.getElementById("heroZoomChip");
    if (heroPreviewBtn) { heroPreviewBtn.addEventListener("click", openHeroPlate); }
    if (heroZoomChip) { heroZoomChip.addEventListener("click", openHeroPlate); }

    // Lightbox controls
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) { closeBtn.addEventListener("click", closeLightbox); }
    var box = document.getElementById("plateLightbox");
    if (box) {
      box.addEventListener("click", function (ev) {
        if (ev.target === box) { closeLightbox(); }
      });
    }
    var lightboxLink = document.getElementById("lightboxLink");
    if (lightboxLink) {
      lightboxLink.addEventListener("click", function () { closeLightbox(); });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") { closeLightbox(); }
    });
  }

  function renderAll() {
    renderDualMode();
    renderIsaMatrix();
    renderGallery();
    renderTiers();
  }

  function init() {
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      fetch("../sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.ablation_modes) && json.ablation_modes.length >= 8 &&
              Array.isArray(json.ablation_tiers) && json.ablation_tiers.length === 3) {
            state.data = json;
            renderDualMode();
            renderTiers();
          }
        })
        .catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
