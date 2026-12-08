/* ==========================================================================
   nuclide-research.com/ablation - Ablation v3.0 + GEM Showcase Client
   100% Vanilla JS | Zero External CDNs | Offline file:// Parity Guaranteed
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "ablation_modes": [
      {
        "key": "zoe-auto",
        "group": "Zoe Offline Safety Default",
        "badge": "ZOE DEFAULT",
        "title": "ZOE Offline Auto Mode (Default Safety Net)",
        "command": "ablation gui firmware.bin",
        "provider": "Zoe Safety Net (local deterministic runtime + Gear-1 safe-mode fallback)",
        "cloud_tokens": "Local offline by default",
        "abstention_gate": "ZoeSafetyNet DLP + Answer / Ask / Abstain Gate",
        "summary": "Default unified Ablation + GEM workbench (gem state -> gem begin -> gem emit) paired with offline safety fencing."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Offline Safety Default",
        "badge": "GEAR-1 <5 MS",
        "title": "Gear-1 Deterministic Engine",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "Zoe Gear-1 Deterministic Engine (pure Python stdlib)",
        "cloud_tokens": "Offline deterministic execution",
        "abstention_gate": "Bounded confidence with static callee rationale",
        "summary": "Instant deterministic static triage and offline REPL with zero external network calls."
      },
      {
        "key": "zoe-local",
        "group": "Zoe Offline Safety Default",
        "badge": "LOCAL LOOPBACK",
        "title": "Loopback Local Workstation Server",
        "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080 --model local-runtime",
        "provider": "Loopback 127.0.0.1:8080 / :11434 (Local Offline Runtime)",
        "cloud_tokens": "Runs locally in workstation RAM/VRAM",
        "abstention_gate": "Loopback-only SSRF guard + ZoeSafetyNet DLP",
        "summary": "Connects any local workstation inference server over loopback behind outbound DLP and binary context fencing."
      },
      {
        "key": "byo-endpoint",
        "group": "BYO Any LLM & External Agent",
        "badge": "CUSTOM ENDPOINT",
        "title": "Custom External Endpoint (Provider-Agnostic)",
        "command": "ablation zoe --mode endpoint --base-url https://endpoint.example/v1 --model custom-id --binary fw.bin",
        "provider": "Provider-agnostic REST /v1/chat/completions endpoint",
        "cloud_tokens": "User-owned credentials & retention policy (user own risk)",
        "abstention_gate": "Separates static evidence from hypotheses + ZoeSafetyNet DLP",
        "summary": "Attach any external model endpoint behind outbound DLP redaction and explicit [UNTRUSTED_BINARY_CONTEXT] isolation."
      },
      {
        "key": "byo-cli",
        "group": "BYO Any LLM & External Agent",
        "badge": "EXTERNAL CLI",
        "title": "Custom External Agent CLI (At Your Own Risk)",
        "command": "ablation gui target.elf --agent custom-agent-cli",
        "provider": "User-supplied external agent CLI",
        "cloud_tokens": "User-owned agent policy (user_agent_own_risk=True)",
        "abstention_gate": "shell=False execution + ZoeSafetyNet inbound/outbound guard",
        "summary": "Run your own external CLI tool while Ablation + GEM supplies static IR and strict binary prompt-injection fencing."
      }
    ],
    "ablation_tiers": [
      {
        "id": "tier-ablation-home",
        "badge": "WORKSTATION PROFILE",
        "name": "Ablation Home",
        "tagline": "Single-workstation profile for independent deterministic binary verification.",
        "price": "Open Edition",
        "access": "Available Online & on GitHub",
        "availability": "OPEN & AVAILABLE",
        "cadence": "Single dedicated workstation node (1 node locked) · Linux, Windows & macOS GEM Workbench",
        "highlight": false,
        "non_commercial": true,
        "seats_locked": 1,
        "details_label": "Included in Ablation Home",
        "features": [
          "37+ ISA disassemblers plus core desktop & mobile lifters",
          "Unified Ablation + GEM workbench (gem state/begin/emit) & CLI",
          "Local offline ZoeSafetyNet with [UNTRUSTED_BINARY_CONTEXT] binary fencing",
          "Live Alt+M AST-validated Custom Module Builder"
        ],
        "cta_label": "Configure Ablation Home",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Home%20Open%20Edition",
        "buy_path": "buy/index.html?tier=tier-ablation-home"
      },
      {
        "id": "tier-ablation-essential",
        "badge": "2-PACK LIFTER PROFILE",
        "name": "Ablation Essential",
        "tagline": "Focused multi-node workstation profile with 2 local decompiler & taint packs.",
        "price": "Open Edition",
        "access": "Available Online & on GitHub",
        "availability": "OPEN & AVAILABLE",
        "cadence": "Multi-node workstation profile · Includes 2 architecture-family decompiler & taint packs",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Essential",
        "features": [
          "37+ ISA disassemblers plus 2 architecture-family decompiler packs",
          "Shared 300-DPI GEM Visual Workbench across three OSes",
          "BYO endpoint routing behind DLP & SHA-384 receipts",
          "SARIF 2.1.0, YARA generation & WCAG --accessible CLI"
        ],
        "cta_label": "Configure Ablation Essential",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Essential%20Open%20Edition",
        "buy_path": "buy/index.html?tier=tier-ablation-essential"
      },
      {
        "id": "tier-ablation-expert",
        "badge": "SYMBOLIC Z3 PROFILE",
        "name": "Ablation Expert",
        "tagline": "Air-gapped symbolic profile with 6 local decompiler, ECU & Z3 taint packs.",
        "price": "Open Edition",
        "access": "Available Online & on GitHub",
        "availability": "OPEN & AVAILABLE",
        "cadence": "100% local air-gapped execution · Supports Teams Collaboration & Distributed Lab modules",
        "highlight": true,
        "non_commercial": false,
        "details_label": "Included in Ablation Expert",
        "features": [
          "6 local decompiler & interprocedural Z3 taint packs",
          "CellGemma boilerplate subtraction & Edmonds-Karp CFG min-cut",
          "Automotive XDF/A2L, CAN DBC & ISO 26262 TCL3",
          "FORGE two-pass AST modules with SHA-256 registry pinning"
        ],
        "cta_label": "Configure Ablation Expert",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Expert%20Open%20Edition",
        "buy_path": "buy/index.html?tier=tier-ablation-expert"
      },
      {
        "id": "tier-ablation-ultimate",
        "badge": "FULL 37+ ISA SUITE",
        "name": "Ablation Ultimate",
        "tagline": "All 37+ local ISA lifters plus Headless SARIF CI/CD fleet automation.",
        "price": "Open Edition",
        "access": "Available Online & on GitHub",
        "availability": "OPEN & AVAILABLE",
        "cadence": "All 37+ local ISAs · HeadlessEngine CI/CD · Teams & Distributed Lab modules",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Ultimate",
        "features": [
          "All 37+ local ISA lifters across CPUs, ECUs, FPGAs & VMs",
          "HeadlessEngine Python API & CI/CD batch CLI",
          "NIST SP 800-218 SSDF, MIL-HDBK-115C & CycloneDX SBOM",
          "Teams Collaboration & Distributed Lab Coordinator modules"
        ],
        "cta_label": "Configure Ablation Ultimate",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Ultimate%20Open%20Edition",
        "buy_path": "buy/index.html?tier=tier-ablation-ultimate"
      }
    ]
  };

  var ISA_TARGETS = [
    // Native CPUs (21)
    { cat: "native", name: "x86-32", detail: "CDECL32/PLT" },
    { cat: "native", name: "x86-64", detail: "SysV/Win64/BYOVD" },
    { cat: "native", name: "ARM32", detail: "EABI/AAPCS32" },
    { cat: "native", name: "ARM64", detail: "AAPCS64/Mach-O" },
    { cat: "native", name: "Thumb-2", detail: "16/32-bit MCU" },
    { cat: "native", name: "MIPS32", detail: "O32 delay-slot" },
    { cat: "native", name: "MIPS64", detail: "N64/OCTEON" },
    { cat: "native", name: "nanoMIPS", detail: "16/32/48-bit" },
    { cat: "native", name: "PPC32", detail: "SysV/PEF/VLE" },
    { cat: "native", name: "PPC64", detail: "ELFv1/v2/XCOFF" },
    { cat: "native", name: "PPC476", detail: "Book E" },
    { cat: "native", name: "RISC-V RV32", detail: "ilp32/WS63" },
    { cat: "native", name: "RISC-V RV64", detail: "lp64 ELF" },
    { cat: "native", name: "Alpha AXP", detail: "ECOFF/ELF" },
    { cat: "native", name: "Synopsys ARC", detail: "EM/HS/770D" },
    { cat: "native", name: "LoongArch64", detail: "LP64D/KASAN" },
    { cat: "native", name: "PA-RISC", detail: "SOM/DLT" },
    { cat: "native", name: "SunOS SPARC", detail: "OMAGIC/Reloc" },
    { cat: "native", name: "z/OS S/390", detail: "XPLINK/NETDATA" },
    { cat: "native", name: "Motorola M88K", detail: "DG/UX ELF" },
    { cat: "native", name: "MCS-51 / 8051", detail: "SFR/CC254x" },

    // Automotive & Industrial ECUs (6)
    { cat: "automotive", name: "TriCore", detail: "TC1.6x ECU" },
    { cat: "automotive", name: "C166 / C167", detail: "CFG + DPP" },
    { cat: "automotive", name: "V850 / RH850", detail: "E2R/G3M ASIL-D" },
    { cat: "automotive", name: "M68K / CPU32", detail: "68000-040 ECU" },
    { cat: "automotive", name: "Renesas SH-2A", detail: "SuperH CFG" },
    { cat: "automotive", name: "TI TMS320C28x", detail: "COFF2 DSP" },

    // FPGA & Telecom Silicon (2)
    { cat: "fpga", name: "MicroBlaze", detail: "Soft-core MMIO" },
    { cat: "fpga", name: "Versal & ZynqMP", detail: "PDI/CDO/RTL" },

    // VMs, Mobile & Bytecode Runtimes (8)
    { cat: "vm", name: "Android DEX+JNI", detail: "APK/Binder" },
    { cat: "vm", name: "Java JVM", detail: ".class/.JAR" },
    { cat: "vm", name: "HarmonyOS ArkTS", detail: ".abc Panda" },
    { cat: "vm", name: "Erlang BEAM", detail: "IFF 85" },
    { cat: "vm", name: "MicroPython", detail: ".mpy v6" },
    { cat: "vm", name: "Python Bytecode", detail: ".pyc 3.8-3.12" },
    { cat: "vm", name: "OS/400 TIMI/SAVF", detail: "QSYS SAVF" },
    { cat: "vm", name: "TclPro (.tbc)", detail: "Compiled Tcl" }
  ];

  var ABLATION_PLATES = [
    {
      tag: "ABLATION + GEM",
      title: "Unified Ruby-Sprout Workbench Emblem",
      src: "../assets/zoe-gem.svg",
      alt: "Ablation and GEM ruby diamond with mint sprout vector emblem",
      caption: "Shared identity for Ablation v3.0 static engine and GEM Spatial IR."
    },
    {
      tag: "GTK3 WORKBENCH",
      title: "GEM Lab Spatial Vector Crest",
      src: "../assets/card-crest-gem.svg",
      alt: "Engraved GEM Lab workbench vector emblem",
      caption: "GTK3, Tcl/Tk & macOS GEM.app deterministic Spatial IR workbench."
    },
    {
      tag: "CLI TRIAGE",
      title: "Local Shield & ZoeSafetyNet",
      src: "../assets/card-crest-shield.svg",
      alt: "Engraved shield vector emblem for offline static taint and DLP fencing",
      caption: "Offline static taint triage behind [UNTRUSTED_BINARY_CONTEXT] fencing."
    },
    {
      tag: "37+ ISAS",
      title: "Multi-Target Architecture Crest",
      src: "../assets/card-crest-os.svg",
      alt: "Engraved architecture crest representing 37 supported CPU, ECU, FPGA, and VM targets",
      caption: "Unified lifting across 21 CPUs, 6 ECUs, 2 FPGAs, and 8 runtimes."
    }
  ];

  var BENCH_SAMPLES = [
    {
      id: "arm64-elf",
      name: "router_fw.elf",
      meta: "ARM64 · ELF64 · Stripped",
      regime: "ANSWER",
      regimeClass: "is-act",
      atau: "ANSWER (1 focused sink path)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · DLP clean",
      receipt: "SHA-384 Merkle · Z3 SAT verified",
      summary: "Interprocedural ARM64 taint traces unvalidated TLV length from recv() into memcpy() at 0x4018a4 after CellGemma strips 64% libc boilerplate.",
      tabs: {
        taint: "[BinaryContext] router_fw.elf | arch=aarch64 | reload=142ms\n[SinkArgClassifier] 0x4018a4 memcpy(x0, x1, x2) -> ARG_PROPAGATED\n[TaintTracker ARM64] source=recv@0x401410 -> hop=2 -> sink=0x4018a4\n[Z3 PathSolver] SAT: tlv_len > dst_cap (dst_cap=0x80, unguarded)",
        cellgemma: "[CellGemma Min-Cut] CRT/libc baseline subtraction: 118 -> 42 blocks\n[Dominators] Cooper-Harvey-Kennedy tree built (depth=5)\n[Edmonds-Karp Min-Cut] 3 choke-point guard edges isolated\n[Action] Candidate promoted for human analyst verification",
        gem: "gem state --session router_fw\ngem begin --pane cfg --focus 0x4018a4\nablation super-re router_fw.elf --json\ngem emit --scene router_cfg.gem  # 7 spatial assertions PASS",
        module: "ablation module create tlv_len_guard --template taint --binary router_fw.elf --register\n[FORGE AST] Pass 1/2: zero forbidden imports (subprocess/socket/ctypes blocked)\n[FORGE Pin] SHA-256 pinned in ~/.ablation/registry.json (fcntl.flock)"
      }
    },
    {
      id: "tricore-ecu",
      name: "ecu_gateway.hex",
      meta: "TriCore TC1.6x · UDS 0x27",
      regime: "ASK",
      regimeClass: "is-deliberate",
      atau: "ASK (2 paths tied; verify A2L offset)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · ISO 26262 TCL3",
      receipt: "SHA-384 Merkle · 85.29% coverage gate",
      summary: "ECU calibration audit correlates XDF/A2L tables with TriCore TC1.6x UDS SecurityAccess 0x27 seed generation and flags two candidate PRNG paths.",
      tabs: {
        taint: "[ECU Detector] TriCore TC1.6x ROM | base=0x80000000\n[UDS 0x27 Scanner] service_27_handler @ 0x80024c10\n[TaintTracker TriCore] fixed-seed LCG branch detected at 0x80024ca8\n[Known Anomaly Check] Checked against KA-TRICORE-04 (indirect call)",
        cellgemma: "[CellGemma Min-Cut] AUTOSAR RTE boilerplate subtracted (61% reduction)\n[Min-Cut] 2 seed-derivation entry blocks isolated for review\n[Decision Gate] ASK: two candidate seed routines tie above the evidence bar",
        gem: "gem state --session ecu_uds27\ngem begin --pane ecu_cal --focus 0x80024c10\nablation gui ecu_gateway.hex --accessible\ngem emit --scene uds27_taint.gem",
        module: "ablation module create uds27_prng_check --template scanner --binary ecu_gateway.hex\n[FORGE AST] Validated read-only ROM slice inspection\n[SARIF 2.1.0] Emitted CWE-330 diagnostic with byte offsets"
      }
    },
    {
      id: "win-driver",
      name: "kernel_drv.sys",
      meta: "x86-64 · Windows PE IOCTL",
      regime: "ANSWER",
      regimeClass: "is-act",
      atau: "ANSWER (METHOD_NEITHER isolated)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · shell=False",
      receipt: "SHA-384 Merkle · PE/SEH verified",
      summary: "Windows PE driver analysis maps IOCTL 0x222004 dispatch, detects unprobed Type3InputBuffer dereference and ExAllocatePoolWithTag integer wrap.",
      tabs: {
        taint: "[KernelDriverAnalyzer] IRP_MJ_DEVICE_CONTROL @ 0x140003100\n[IOCTL Surface] 0x222004 (METHOD_NEITHER) -> CRITICAL candidate\n[WindowsPoolTaint] InputBufferLength + 0x18 -> ExAllocatePoolWithTag\n[Z3 PathSolver] SAT: user_len = 0xFFFFFFFF wraps allocation size",
        cellgemma: "[CellGemma] WDK CRT security_cookie & prologue boilerplate subtracted\n[Dominators] Unchecked fast-path bypasses ProbeForRead guard\n[BYOVD Detector] Physical memory map primitive: NOT PRESENT",
        gem: "gem state --session kernel_drv\ngem begin --pane pe_ioctl --focus 0x140003100\nablation super-re kernel_drv.sys --json\ngem emit --scene ioctl_dispatch.gem",
        module: "ablation module create pe_ioctl_guard --template analyzer --binary kernel_drv.sys --register\n[FORGE AST] Verified safe BinaryContext read-only API\n[Registry] Pinned SHA-256 for headless CI batch"
      }
    },
    {
      id: "android-apk",
      name: "mobile_bridge.apk",
      meta: "Android DEX + JNI ARM64",
      regime: "ABSTAIN",
      regimeClass: "is-abstain",
      atau: "ABSTAIN (native .so stripped)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · Honest Abstention",
      receipt: "SHA-384 Merkle · Abstention logged",
      summary: "DEX-to-JNI bridge links exported Binder interface to libbridge.so; when native symbol table is encrypted, Zoe abstains cleanly instead of guessing.",
      tabs: {
        taint: "[Android DEX+JNI] ACC_NATIVE com.example.Bridge.parsePacket\n[JNI Resolver] Matched Java_com_example_Bridge_parsePacket in libbridge.so\n[EntropyMapper] .text section H=7.91 (packed/encrypted stub)\n[Decision Gate] ABSTAIN until unpacked section is supplied",
        cellgemma: "[CellGemma] Refuses speculative CFG min-cut on encrypted bytes (H > 7.5)\n[No Deception] Reports missing unpacked .text rather than inventing pseudo-C",
        gem: "gem state --session mobile_bridge\ngem begin --pane apk_jni --focus libbridge.so\nablation safety --prompt \"Inspect encrypted .text\" --json\ngem emit --scene jni_bridge.gem",
        module: "ablation module create apk_binder_audit --template parser --binary mobile_bridge.apk\n[FORGE AST] Manifest & Binder transaction code extraction verified\n[Status] Ready for manual unpacker input"
      }
    }
  ];

  var STAGE_LABELS = [
    { key: "taint", label: "SSA & Taint" },
    { key: "cellgemma", label: "CellGemma Min-Cut" },
    { key: "gem", label: "GEM Spatial IR" },
    { key: "module", label: "Alt+M AST Module" }
  ];

  var state = {
    data: FALLBACK_DATA,
    activeMode: "zoe-auto",
    activeIsaFilter: "all",
    activeBenchSample: BENCH_SAMPLES[0].id,
    activeBenchStage: "taint",
    activePlateIdx: 0,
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

  function bindTablistKeyboard(container) {
    if (!container || container.getAttribute("data-kb-bound") === "1") { return; }
    container.setAttribute("data-kb-bound", "1");
    container.addEventListener("keydown", function (ev) {
      var key = ev.key;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") { return; }
      var tabs = container.querySelectorAll('button[role="tab"]');
      if (!tabs || tabs.length < 2) { return; }
      var curIdx = -1;
      for (var i = 0; i < tabs.length; i += 1) {
        if (tabs[i] === document.activeElement || tabs[i].getAttribute("aria-selected") === "true") {
          if (tabs[i] === document.activeElement) {
            curIdx = i;
            break;
          }
          if (curIdx === -1) { curIdx = i; }
        }
      }
      if (curIdx === -1) { curIdx = 0; }
      var nextIdx = curIdx;
      if (key === "ArrowRight") {
        nextIdx = (curIdx + 1) % tabs.length;
      } else if (key === "ArrowLeft") {
        nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
      } else if (key === "Home") {
        nextIdx = 0;
      } else if (key === "End") {
        nextIdx = tabs.length - 1;
      }
      ev.preventDefault();
      var targetBtn = tabs[nextIdx];
      if (targetBtn) {
        targetBtn.click();
        var refreshed = container.querySelectorAll('button[role="tab"]');
        if (refreshed && refreshed[nextIdx] && typeof refreshed[nextIdx].focus === "function") {
          refreshed[nextIdx].focus();
        } else if (typeof targetBtn.focus === "function") {
          targetBtn.focus();
        }
      }
    });
  }

  function renderBench() {
    var samplesBox = document.getElementById("abBenchSamples");
    var tabsBox = document.getElementById("abBenchTabs");
    var outEl = document.getElementById("abBenchOut");
    if (!samplesBox || !tabsBox || !outEl) { return; }

    var activeSample = BENCH_SAMPLES[0];
    BENCH_SAMPLES.forEach(function (s) {
      if (s.id === state.activeBenchSample) { activeSample = s; }
    });

    samplesBox.textContent = "";
    BENCH_SAMPLES.forEach(function (s) {
      var on = s.id === activeSample.id;
      var btn = el("button", {
        type: "button",
        className: "zs-preset-btn" + (on ? " is-active" : ""),
        role: "tab",
        "aria-selected": on ? "true" : "false",
        "aria-controls": "abBenchOut",
        tabindex: on ? "0" : "-1"
      });
      btn.appendChild(el("strong", null, s.name));
      btn.appendChild(el("span", null, s.meta));
      btn.addEventListener("click", function () {
        state.activeBenchSample = s.id;
        renderBench();
      });
      samplesBox.appendChild(btn);
    });

    tabsBox.textContent = "";
    STAGE_LABELS.forEach(function (st) {
      var on = st.key === state.activeBenchStage;
      var btn = el("button", {
        type: "button",
        className: "zs-tab-btn" + (on ? " is-active" : ""),
        role: "tab",
        "aria-selected": on ? "true" : "false",
        "aria-controls": "abBenchOut",
        tabindex: on ? "0" : "-1"
      }, st.label);
      btn.addEventListener("click", function () {
        state.activeBenchStage = st.key;
        renderBench();
      });
      tabsBox.appendChild(btn);
    });

    var titleEl = document.getElementById("abBenchTitle");
    var regimeEl = document.getElementById("abBenchRegime");
    var sumEl = document.getElementById("abBenchSummary");
    var atauEl = document.getElementById("abBenchAtau");
    var fenceEl = document.getElementById("abBenchFence");
    var receiptEl = document.getElementById("abBenchReceipt");

    if (titleEl) { titleEl.textContent = activeSample.meta; }
    if (regimeEl) {
      regimeEl.textContent = activeSample.regime;
      regimeEl.className = "zs-regime-badge " + activeSample.regimeClass;
    }
    if (sumEl) { sumEl.textContent = activeSample.summary; }
    if (atauEl) { atauEl.textContent = activeSample.atau; }
    if (fenceEl) { fenceEl.textContent = activeSample.fence; }
    if (receiptEl) { receiptEl.textContent = activeSample.receipt; }

    bindTablistKeyboard(samplesBox);
    bindTablistKeyboard(tabsBox);
    outEl.textContent = activeSample.tabs[state.activeBenchStage] || activeSample.tabs.taint;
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
        "aria-selected": isSel ? "true" : "false",
        "aria-controls": "modeCmd",
        tabindex: isSel ? "0" : "-1"
      }, m.badge);
      btn.addEventListener("click", function () {
        state.activeMode = m.key;
        renderDualMode();
      });
      var isZeroCloud = m.group === "zero_cloud" || (m.group && (m.group.indexOf("Zoe Offline") !== -1 || m.group.indexOf("Local") !== -1 || m.group.indexOf("Zero-Cloud") !== -1));
      if (isZeroCloud) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    if (active) {
      var activeIsZeroCloud = active.group === "zero_cloud" || (active.group && (active.group.indexOf("Zoe Offline") !== -1 || active.group.indexOf("Local") !== -1 || active.group.indexOf("Zero-Cloud") !== -1));
      var set = function (id, val) {
        var n = document.getElementById(id);
        if (n) { n.textContent = val; }
      };
      set("modeTermBar", "ABLATION · " + (activeIsZeroCloud ? "ZOE SAFETY DEFAULT" : "BYO ANY LLM & AGENT"));
      set("modeBadge", active.badge);
      set("modeTitle", active.title);
      set("modeCmd", active.command);
      set("modeProvider", active.provider);
      set("modeTokens", active.cloud_tokens || active.tokens || "");
      set("modeGate", active.abstention_gate);
      set("modeSummary", active.summary);
    }
    bindTablistKeyboard(freeBox);
    bindTablistKeyboard(byoBox);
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
      status.textContent = filtered.length + " / " + ISA_TARGETS.length + " architectures";
    }

    var frag = document.createDocumentFragment();
    filtered.forEach(function (item) {
      var card = el("article", { className: "isa-card", "data-cat": item.cat });
      card.appendChild(el("h3", null, item.name));
      card.appendChild(el("p", null, item.detail));
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function syncLightboxPlate(idx) {
    var safeIdx = (typeof idx === "number" && idx >= 0 && idx < ABLATION_PLATES.length) ? idx : 0;
    state.activePlateIdx = safeIdx;
    var plate = ABLATION_PLATES[safeIdx];
    var tagEl = document.getElementById("lightboxTag");
    var imgEl = document.getElementById("lightboxImg");
    var titleEl = document.getElementById("lightboxTitle");
    var capEl = document.getElementById("lightboxCaption");
    var navEl = document.getElementById("lightboxPlateNav");
    if (tagEl) { tagEl.textContent = plate.tag; }
    if (imgEl) {
      imgEl.src = plate.src;
      imgEl.alt = plate.alt;
    }
    if (titleEl) { titleEl.textContent = plate.title; }
    if (capEl) { capEl.textContent = plate.caption; }
    if (navEl) {
      navEl.textContent = "";
      ABLATION_PLATES.forEach(function (pl, pIdx) {
        var isOn = pIdx === safeIdx;
        var chip = el("button", {
          type: "button",
          className: "lightbox-plate-chip" + (isOn ? " is-active" : ""),
          "aria-pressed": isOn ? "true" : "false"
        }, pl.tag);
        chip.addEventListener("click", function () {
          syncLightboxPlate(pIdx);
        });
        navEl.appendChild(chip);
      });
    }
  }

  function openLightbox(plateOrIdx, triggerEl) {
    var box = document.getElementById("plateLightbox");
    if (!box) { return; }
    if (box.hidden) {
      state.lastFocusedEl = triggerEl || document.activeElement;
    }
    var idx = 0;
    if (typeof plateOrIdx === "number") {
      idx = plateOrIdx;
    } else if (plateOrIdx) {
      for (var i = 0; i < ABLATION_PLATES.length; i += 1) {
        if (ABLATION_PLATES[i] === plateOrIdx || ABLATION_PLATES[i].src === plateOrIdx.src) {
          idx = i;
          break;
        }
      }
    }
    syncLightboxPlate(idx);
    box.hidden = false;
    if (document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.add("ns-modal-open");
    }
    var closeBtn = document.getElementById("lightboxClose");
    if (closeBtn && typeof closeBtn.focus === "function") { closeBtn.focus(); }
  }

  function closeLightbox() {
    var box = document.getElementById("plateLightbox");
    if (!box || box.hidden) { return; }
    box.hidden = true;
    if (document.documentElement && document.documentElement.classList) {
      document.documentElement.classList.remove("ns-modal-open");
    }
    var restoreTarget = state.lastFocusedEl;
    if (!restoreTarget || restoreTarget.isConnected === false || typeof restoreTarget.focus !== "function") {
      restoreTarget = document.getElementById("heroZoomChip");
    }
    state.lastFocusedEl = null;
    if (restoreTarget && typeof restoreTarget.focus === "function") {
      restoreTarget.focus();
    }
  }

  function renderGallery() {
    var grid = document.getElementById("ablationGalleryGrid");
    if (!grid) { return; }
    grid.textContent = "";

    var frag = document.createDocumentFragment();
    ABLATION_PLATES.forEach(function (pl, idx) {
      var card = el("article", { className: "plate-card" });
      var thumbBtn = el("button", {
        type: "button",
        className: "plate-thumb-btn",
        "aria-haspopup": "dialog",
        "aria-controls": "plateLightbox",
        "aria-label": "Zoom " + pl.title
      });
      thumbBtn.appendChild(el("img", { src: pl.src, alt: pl.alt, loading: "eager" }));
      thumbBtn.addEventListener("click", function () { openLightbox(idx, thumbBtn); });
      card.appendChild(thumbBtn);

      var meta = el("div", { className: "plate-meta" });
      meta.appendChild(el("span", { className: "plate-tag" }, pl.tag));
      meta.appendChild(el("h3", null, pl.title));
      meta.appendChild(el("p", null, pl.caption));
      card.appendChild(meta);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function resolveFromSubdir(rawHref) {
    var href = String(rawHref || "../buy/index.html");
    if (href.indexOf("./") === 0) {
      href = href.slice(2);
    }
    if (href.indexOf("ablation/index.html") === 0) {
      return "./" + href.slice("ablation/".length);
    }
    if (
      href.charAt(0) !== "#" &&
      href.indexOf("mailto:") !== 0 &&
      href.indexOf("http") !== 0 &&
      href.indexOf("../") !== 0 &&
      href.indexOf("./") !== 0
    ) {
      return "../" + href;
    }
    return href;
  }

  function buildTierCard(t) {
    var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
    card.appendChild(el("span", { className: "tier-badge" }, t.badge));
    card.appendChild(el("h3", null, t.name));
    card.appendChild(el("div", { className: "tier-price" }, t.price || t.access || "Open Edition"));
    card.appendChild(el("p", { className: "tier-cadence" }, t.cadence));
    if (t.tagline || t.summary) { card.appendChild(el("p", { className: "tier-cadence" }, t.tagline || t.summary)); }
    var details = el("details", { className: "tier-details", open: "" });
    details.appendChild(el("summary", null, t.details_label || "Included capabilities"));
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    details.appendChild(ul);
    card.appendChild(details);
    var href = resolveFromSubdir(t.buy_path || t.cta_href || "buy/index.html");
    var btnClass = "zs-btn zs-btn-ghost";
    card.appendChild(el("a", linkAttrs(btnClass, href), t.cta_label));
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
    // ISA Filter Pills
    var isaBar = document.getElementById("isaFilterBar");
    bindTablistKeyboard(isaBar);
    document.querySelectorAll("[data-isa-filter]").forEach(function (btn) {
      var initOn = btn.getAttribute("aria-selected") === "true";
      btn.setAttribute("tabindex", initOn ? "0" : "-1");
      btn.addEventListener("click", function () {
        state.activeIsaFilter = btn.getAttribute("data-isa-filter");
        document.querySelectorAll("[data-isa-filter]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", on ? "true" : "false");
          b.setAttribute("tabindex", on ? "0" : "-1");
        });
        renderIsaMatrix();
      });
    });

    // Hero preview button -> open primary GEM crest plate in lightbox
    var heroPreviewBtn = document.getElementById("heroPreviewBtn");
    var heroZoomChip = document.getElementById("heroZoomChip");
    if (heroPreviewBtn) {
      heroPreviewBtn.addEventListener("click", function () { openLightbox(0, heroPreviewBtn); });
    }
    if (heroZoomChip) {
      heroZoomChip.addEventListener("click", function () { openLightbox(0, heroZoomChip); });
    }

    // Lightbox controls + Tab focus trap + Escape close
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
      lightboxLink.addEventListener("click", function () {
        state.lastFocusedEl = null;
        closeLightbox();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (!box || box.hidden) { return; }
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeLightbox();
        return;
      }
      if (ev.key === "Tab") {
        var focusables = box.querySelectorAll("button:not([hidden]):not([disabled]), a[href]:not([hidden])");
        if (!focusables || !focusables.length) { return; }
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
    });
  }

  function buildEmptyState(kicker, heading, detail, suggestions, onPick, onReset, resetLabel) {
    var wrap = el("div", { className: "ab-empty-state", role: "status" });
    wrap.appendChild(el("span", { className: "zs-kicker zs-kicker-teal" }, kicker));
    wrap.appendChild(el("h4", { className: "ab-empty-title" }, heading));
    wrap.appendChild(el("p", { className: "ab-empty-copy" }, detail));
    if (suggestions && suggestions.length) {
      var chipRow = el("div", { className: "ab-empty-chips", role: "group", "aria-label": "Suggested filter terms" });
      suggestions.forEach(function (term) {
        var chip = el("button", {
          type: "button",
          className: "ab-suggest-chip"
        }, term);
        chip.addEventListener("click", function () {
          onPick(term);
        });
        chipRow.appendChild(chip);
      });
      wrap.appendChild(chipRow);
    }
    var actions = el("div", { className: "ab-empty-actions" });
    var clearBtn = el("button", {
      type: "button",
      className: "zs-btn zs-btn-ghost zs-btn-compact"
    }, resetLabel || "Clear Search");
    clearBtn.addEventListener("click", onReset);
    actions.appendChild(clearBtn);
    wrap.appendChild(actions);
    return wrap;
  }

  function renderCapabilitiesAndDocs() {
    var catalog = window.ABLATION_CATALOG;
    if (!catalog) { return; }

    // 1. All 10 Capability Domains + Live Search
    var capTabs = document.getElementById("abCapTabs");
    var capGrid = document.getElementById("abCapGrid");
    var capStatus = document.getElementById("abCapStatus");
    var capSearch = document.getElementById("abCapSearch");
    var capReset = document.getElementById("abCapResetBtn");
    if (capTabs && capGrid) {
      var domains = catalog.capability_domains || [];
      var defaultDomainKey = domains.length ? domains[0].key : "all";
      if (!state.activeCapDomain && domains.length) {
        state.activeCapDomain = domains[0].key;
      }

      var formatSeq = function (num) {
        if (num < 10) { return "#00" + num; }
        if (num < 100) { return "#0" + num; }
        return "#" + num;
      };

      var resetCapFilter = function (focusInput) {
        if (capSearch) { capSearch.value = ""; }
        state.activeCapDomain = defaultDomainKey;
        drawCaps();
        if (focusInput && capSearch && typeof capSearch.focus === "function") {
          capSearch.focus();
        }
      };

      var drawCaps = function () {
        var rawQuery = capSearch ? (capSearch.value || "").trim() : "";
        var q = rawQuery.toLowerCase();
        capTabs.textContent = "";
        var totalAll = 0;
        domains.forEach(function (d) { totalAll += (d.items || []).length; });

        if (capReset) {
          capReset.hidden = !q && state.activeCapDomain === defaultDomainKey;
        }

        var addTab = function (key, label, count) {
          var active = !q && state.activeCapDomain === key;
          var btn = el("button", {
            type: "button",
            className: "ab-tab-btn ab-filter-chip" + (active ? " is-active" : ""),
            role: "tab",
            "aria-selected": active ? "true" : "false",
            "aria-controls": "abCapGrid",
            tabindex: active ? "0" : "-1"
          }, label + " (" + count + ")");
          btn.addEventListener("click", function () {
            if (capSearch) { capSearch.value = ""; }
            state.activeCapDomain = key;
            drawCaps();
          });
          capTabs.appendChild(btn);
        };

        addTab("all", "All Domains", totalAll);
        domains.forEach(function (d) {
          addTab(d.key, d.title, (d.items || []).length);
        });
        bindTablistKeyboard(capTabs);

        var matches = [];
        var runningSeq = 0;
        domains.forEach(function (d) {
          var domainMatches = !q && state.activeCapDomain !== "all" && d.key !== state.activeCapDomain;
          (d.items || []).forEach(function (it) {
            runningSeq += 1;
            if (domainMatches) { return; }
            if (q) {
              var hay = (d.title + " " + it.name + " " + it.desc + " " + (it.code || []).join(" ")).toLowerCase();
              if (hay.indexOf(q) === -1) { return; }
            }
            matches.push({ domain: d.title, item: it, seq: runningSeq });
          });
        });

        if (capStatus) {
          if (q) {
            capStatus.textContent = "Showing " + matches.length + " matching capabilities across all " + domains.length + " domains for \"" + rawQuery + "\".";
          } else if (state.activeCapDomain === "all") {
            capStatus.textContent = "Showing all " + matches.length + " verified capabilities across " + domains.length + " domains.";
          } else {
            var curD = domains.filter(function (d) { return d.key === state.activeCapDomain; })[0];
            capStatus.textContent = (curD ? curD.title : "Domain") + ": " + matches.length + " capabilities (click All Domains or search to explore all " + totalAll + ").";
          }
        }

        capGrid.textContent = "";
        var frag = document.createDocumentFragment();
        matches.forEach(function (entry) {
          var card = el("article", { className: "ab-cap-card" });
          var headRow = el("div", { className: "ab-cap-head-row" });
          headRow.appendChild(el("span", { className: "zs-kicker" }, entry.domain));
          headRow.appendChild(el("span", { className: "ab-cap-seq" }, formatSeq(entry.seq)));
          card.appendChild(headRow);
          card.appendChild(el("h3", null, entry.item.name));
          card.appendChild(el("p", null, entry.item.desc));
          if (entry.item.code && entry.item.code.length) {
            var codeWrap = el("div", { className: "ab-code-list" });
            entry.item.code.forEach(function (cPath) {
              var cStr = String(cPath);
              var cCls = "ab-code-path" + (cStr.length > 26 ? (/\s/.test(cStr) ? " code-wrap" : " code-hash") : "");
              codeWrap.appendChild(el("code", { className: cCls }, cStr));
            });
            card.appendChild(codeWrap);
          }
          frag.appendChild(card);
        });
        if (!matches.length) {
          capGrid.appendChild(buildEmptyState(
            "ZERO MATCHES IN 135-CAPABILITY INVENTORY",
            "No capabilities matched \"" + rawQuery + "\".",
            "Try an architecture, taint engine, output schema, or module path below, or reset the filter to browse all " + totalAll + " curated capabilities.",
            ["arm64", "taint", "cellgemma", "sarif", "tricore", "z3"],
            function (term) {
              if (capSearch) {
                capSearch.value = term;
                drawCaps();
                if (typeof capSearch.focus === "function") { capSearch.focus(); }
              }
            },
            function () { resetCapFilter(true); },
            "Reset Capability Filter"
          ));
        } else {
          capGrid.appendChild(frag);
        }
      };

      if (capSearch && capSearch.getAttribute("data-bound") !== "1") {
        capSearch.setAttribute("data-bound", "1");
        capSearch.addEventListener("input", drawCaps);
        capSearch.addEventListener("keydown", function (ev) {
          var lb = document.getElementById("plateLightbox");
          if (ev.key === "Escape" && (!lb || lb.hidden) && capSearch.value) {
            ev.preventDefault();
            resetCapFilter(true);
          }
        });
      }
      if (capReset && capReset.getAttribute("data-bound") !== "1") {
        capReset.setAttribute("data-bound", "1");
        capReset.addEventListener("click", function () {
          resetCapFilter(true);
        });
      }
      drawCaps();
    }

    // 2. Why Ablation Is Different + Comparison Table
    var whyGrid = document.getElementById("abWhyGrid");
    if (whyGrid) {
      whyGrid.textContent = "";
      var wFrag = document.createDocumentFragment();
      (catalog.why_different || []).forEach(function (w) {
        var card = el("article", { className: "ab-why-card" });
        card.appendChild(el("span", { className: "zs-kicker" }, w.kicker));
        card.appendChild(el("h3", null, w.title));
        card.appendChild(el("p", null, w.detail));
        wFrag.appendChild(card);
      });
      whyGrid.appendChild(wFrag);
    }

    var cmpBody = document.getElementById("abCompareBody");
    if (cmpBody) {
      cmpBody.textContent = "";
      var cFrag = document.createDocumentFragment();
      (catalog.comparison_rows || []).forEach(function (row) {
        var tr = el("tr");
        tr.appendChild(el("td", { "data-col": "Capability & Architecture" }, row.dimension));
        tr.appendChild(el("td", { className: "is-ablation-col", "data-col": "Ablation v3.0 + GEM" }, row.ablation));
        tr.appendChild(el("td", { "data-col": "Proprietary Legacy Suites" }, row.legacy));
        tr.appendChild(el("td", { "data-col": "Open-Source Viewers" }, row.oss));
        cFrag.appendChild(tr);
      });
      cmpBody.appendChild(cFrag);
    }

    // 3. Complete Documentation Reader (10 Guides)
    var docTabs = document.getElementById("abDocTabs");
    var docReader = document.getElementById("abDocReader");
    if (docTabs && docReader) {
      var guides = catalog.doc_guides || [];
      if (!state.activeDocKey && guides.length) {
        state.activeDocKey = guides[0].key;
      }

      var drawDoc = function () {
        docTabs.textContent = "";
        var activeGuide = guides[0];
        guides.forEach(function (g) {
          var isOn = g.key === state.activeDocKey;
          if (isOn) { activeGuide = g; }
          var btn = el("button", {
            type: "button",
            className: "ab-tab-btn" + (isOn ? " is-active" : ""),
            role: "tab",
            "aria-selected": isOn ? "true" : "false",
            "aria-controls": "abDocReader",
            tabindex: isOn ? "0" : "-1"
          }, g.title);
          btn.addEventListener("click", function () {
            state.activeDocKey = g.key;
            drawDoc();
          });
          docTabs.appendChild(btn);
        });
        bindTablistKeyboard(docTabs);

        docReader.textContent = "";
        if (!activeGuide) { return; }

        docReader.appendChild(el("span", { className: "zs-kicker" }, activeGuide.badge));
        docReader.appendChild(el("h3", { className: "ab-doc-title" }, activeGuide.title));
        docReader.appendChild(el("p", { className: "ab-doc-summary" }, activeGuide.summary));

        (activeGuide.sections || []).forEach(function (sec) {
          var box = el("section", { className: "ab-doc-section" });
          box.appendChild(el("h4", null, sec.heading));
          box.appendChild(el("p", null, sec.body));
          if (sec.code) {
            var pre = el("pre", { className: "ab-doc-pre" });
            pre.appendChild(el("code", null, sec.code));
            box.appendChild(pre);
          }
          docReader.appendChild(box);
        });

        if (activeGuide.standards_rows && activeGuide.standards_rows.length) {
          var wrap = el("div", {
            className: "ab-compare-wrap ab-std-table-wrap",
            role: "region",
            tabindex: "0",
            "aria-label": "Standards compliance matrix"
          });
          var tbl = el("table", { className: "ab-compare-table" });
          var thead = el("thead");
          var htr = el("tr");
          ["ID", "Requirement", "Framework", "Ablation Implementation", "Status"].forEach(function (h) {
            htr.appendChild(el("th", { scope: "col" }, h));
          });
          thead.appendChild(htr);
          tbl.appendChild(thead);
          var tbody = el("tbody");
          activeGuide.standards_rows.forEach(function (r) {
            var tr = el("tr");
            tr.appendChild(el("td", { "data-col": "ID" }, r.id));
            tr.appendChild(el("td", { "data-col": "Requirement" }, r.requirement));
            tr.appendChild(el("td", { "data-col": "Framework" }, r.source));
            tr.appendChild(el("td", { "data-col": "Ablation Implementation" }, r.practice));
            tr.appendChild(el("td", { className: "is-ablation-col", "data-col": "Status" }, r.status));
            tbody.appendChild(tr);
          });
          tbl.appendChild(tbody);
          wrap.appendChild(tbl);
          docReader.appendChild(wrap);
        }

        if (activeGuide.anomalies_rows && activeGuide.anomalies_rows.length) {
          var aGrid = el("div", { className: "ab-cap-grid ab-doc-subgrid" });
          activeGuide.anomalies_rows.forEach(function (a) {
            var card = el("article", { className: "ab-cap-card" });
            card.appendChild(el("span", { className: "zs-kicker" }, (a.ids && a.ids.length) ? a.ids.join(" · ") : "KNOWN ANOMALY"));
            card.appendChild(el("h4", null, a.title));
            card.appendChild(el("p", null, a.summary));
            aGrid.appendChild(card);
          });
          docReader.appendChild(aGrid);
        }

        if (activeGuide.workflows_rows && activeGuide.workflows_rows.length) {
          var wfGrid = el("div", { className: "ab-cap-grid ab-doc-subgrid" });
          activeGuide.workflows_rows.forEach(function (wf) {
            var card = el("article", { className: "ab-cap-card" });
            card.appendChild(el("span", { className: "zs-kicker zs-kicker-teal" }, "WORKFLOW · " + wf.slug));
            card.appendChild(el("h4", null, wf.title));
            card.appendChild(el("p", null, wf.summary));
            wfGrid.appendChild(card);
          });
          docReader.appendChild(wfGrid);
        }
      };

      drawDoc();
    }

    // 4. Searchable 620-Module Reference Catalog
    var refSearch = document.getElementById("abRefSearch");
    var refReset = document.getElementById("abRefResetBtn");
    var refStatus = document.getElementById("abRefStatus");
    var refGrid = document.getElementById("abRefGrid");
    var refMoreBtn = document.getElementById("abRefMoreBtn");
    if (refGrid) {
      var allRefs = catalog.reference_modules || [];
      if (!state.refLimit) { state.refLimit = 24; }

      var resetRefFilter = function (focusInput) {
        if (refSearch) { refSearch.value = ""; }
        state.refLimit = 24;
        drawRefs();
        if (focusInput && refSearch && typeof refSearch.focus === "function") {
          refSearch.focus();
        }
      };

      var drawRefs = function () {
        var rawQuery = refSearch ? (refSearch.value || "").trim() : "";
        var q = rawQuery.toLowerCase();
        if (refReset) {
          refReset.hidden = !q;
        }
        var filtered = allRefs.filter(function (m) {
          if (!q) { return true; }
          return (m.title + " " + m.slug + " " + m.summary).toLowerCase().indexOf(q) !== -1;
        });

        var cap = Math.min(filtered.length, state.refLimit);
        if (refStatus) {
          refStatus.textContent = q
            ? ("Showing " + cap + " of " + filtered.length + " matching module reference docs for \"" + rawQuery + "\" (out of " + allRefs.length + " total).")
            : ("Showing " + cap + " of " + allRefs.length + " module reference docs. Search above to filter instantaneously.");
        }

        refGrid.textContent = "";
        var rFrag = document.createDocumentFragment();
        for (var i = 0; i < cap; i += 1) {
          var m = filtered[i];
          var card = el("article", { className: "ab-ref-card" });
          var refPath = m.slug + ".md";
          var refCls = "ab-code-path" + (refPath.length > 26 ? (/\s/.test(refPath) ? " code-wrap" : " code-hash") : "");
          card.appendChild(el("code", { className: refCls }, refPath));
          card.appendChild(el("h4", null, m.title));
          card.appendChild(el("p", null, m.summary));
          rFrag.appendChild(card);
        }
        if (!filtered.length) {
          refGrid.appendChild(buildEmptyState(
            "ZERO MATCHES IN 620-MODULE REFERENCE CATALOG",
            "No module reference documents matched \"" + rawQuery + "\".",
            "Try an analyzer slug, binary container, solver, or ECU architecture below, or clear the search filter to browse all " + allRefs.length + " module reference documents.",
            ["taint", "tricore", "xcoff", "z3", "yara", "elf"],
            function (term) {
              if (refSearch) {
                refSearch.value = term;
                state.refLimit = 24;
                drawRefs();
                if (typeof refSearch.focus === "function") { refSearch.focus(); }
              }
            },
            function () { resetRefFilter(true); },
            "Clear Module Search"
          ));
        } else {
          refGrid.appendChild(rFrag);
        }

        if (refMoreBtn) {
          if (cap < filtered.length) {
            refMoreBtn.hidden = false;
            refMoreBtn.textContent = "Show More Module Docs (" + (filtered.length - cap) + " remaining)";
          } else {
            refMoreBtn.hidden = true;
          }
        }
      };

      if (refSearch && refSearch.getAttribute("data-bound") !== "1") {
        refSearch.setAttribute("data-bound", "1");
        refSearch.addEventListener("input", function () {
          state.refLimit = 24;
          drawRefs();
        });
        refSearch.addEventListener("keydown", function (ev) {
          var lb = document.getElementById("plateLightbox");
          if (ev.key === "Escape" && (!lb || lb.hidden) && refSearch.value) {
            ev.preventDefault();
            resetRefFilter(true);
          }
        });
      }
      if (refReset && refReset.getAttribute("data-bound") !== "1") {
        refReset.setAttribute("data-bound", "1");
        refReset.addEventListener("click", function () {
          resetRefFilter(true);
        });
      }
      if (refMoreBtn && refMoreBtn.getAttribute("data-bound") !== "1") {
        refMoreBtn.setAttribute("data-bound", "1");
        refMoreBtn.addEventListener("click", function () {
          state.refLimit += 36;
          drawRefs();
        });
      }
      drawRefs();
    }
  }

  var SETUP_MATRIX = {
    linux: {
      gem: {
        title: "Linux Workstation :: 1. GEM (Ablation + GEM Visual Workbench)",
        badge: "GTK3 + CAIRO 300-DPI · UMA",
        cmd:
          "python3 forall.py --profile gem --verify-sha384\n" +
          "gem launch --no-agent && gem state\n" +
          "gem begin && ablation super-re firmware.bin --json && gem emit --scene cfg.gem\n" +
          "ablation gui firmware.bin   # Left: Ablation Lab | Right: Zoe Stability & Security",
        checks: [
          "Unified download: installs Ablation v3.0 + GEM GTK3/Cairo workbench with zero external CDN calls.",
          "Shared workspace protocol: gem state -> gem begin -> gem emit keeps human and CLI views deterministic.",
          "Press Alt+M inside GEM Lab to author two-pass FORGE AST-validated custom RE modules live.",
          "Verify safety spine: ablation doctor && ablation safety --json && ablation tiers."
        ]
      },
      cli: {
        title: "Linux Server / CI :: 2. CLI Only (Headless & SARIF 2.1.0)",
        badge: "HEADLESS · SHELL=FALSE · AIR-GAPPED",
        cmd:
          "python3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor && ablation --accessible --no-color tiers\n" +
          "ablation headless ./firmware/*.elf --sarif audit.sarif --sbom sbom.cdx.json\n" +
          "ablation zoe --repl   # offline local ZoeSafetyNet & /module /safety /autonomy",
        checks: [
          "Zero display-server dependencies: runs cleanly in air-gapped Linux build containers and fleets.",
          "Emits deterministic SARIF 2.1.0, CycloneDX SBOMs, YARA signatures, and 96-hex SHA-384 Merkle receipts.",
          "All 37+ ISA lifters, Z3 PathSolver, and HeadlessEngine Python API included in the Ablation Ultimate profile for CI/CD fleets.",
          "WCAG screen-reader terminal output supported via --accessible --no-color."
        ]
      }
    },
    windows: {
      gem: {
        title: "Windows 10/11 x64 :: 1. GEM (Native Tcl/Tk Visual Workbench)",
        badge: "WINDOWS X64 · TCL/TK + VDI",
        cmd:
          "py -3 forall.py --profile gem --verify-sha384\n" +
          "gem launch --no-agent && gem state\n" +
          "ablation gui target_driver.sys   # PE/COFF CFG, SEH, COM/RPC/ETW + ZoeSafetyNet\n" +
          "ablation module create pe_ioctl_guard --binary target_driver.sys --register",
        checks: [
          "Self-contained Windows x64 Tcl/Tk + VDI desktop workbench with Ruby-sprout GEM menu.",
          "Deep Windows PE/COFF/SEH, C++ vtable, COM/RPC/ETW, and kernel IOCTL taint analysis built in.",
          "Hostile binary strings isolated inside [UNTRUSTED_BINARY_CONTEXT] with shell=False subprocess policy.",
          "Available across Home, Essential, Expert, and Ultimate open workstation profiles."
        ]
      },
      cli: {
        title: "Windows 10/11 x64 :: 2. CLI Only (PowerShell & CI Runners)",
        badge: "POWERSHELL · HEADLESS SARIF",
        cmd:
          "py -3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor\n" +
          "ablation headless C:\\samples\\*.sys --sarif windows_drivers.sarif\n" +
          "ablation safety --prompt \"triage IOCTL 0x222004\" --json",
        checks: [
          "Native PowerShell and Windows Server runner execution with zero GUI overhead.",
          "Batch-audits PE drivers, ECU hex dumps, and firmware archives into SARIF 2.1.0.",
          "Supports local offline ZoeSafetyNet by default or BYO endpoint behind outbound DLP scrubbing.",
          "Deterministic SHA-256 BinaryContext cache reloads binaries in under 200 ms."
        ]
      }
    },
    macos: {
      gem: {
        title: "macOS (ARM64 & x86_64) :: 1. GEM (GEM.app + Ablation)",
        badge: "MACOS GEM.APP · 300-DPI RETINA",
        cmd:
          "python3 forall.py --profile gem --bundle-macos-app --verify-sha384\n" +
          "open -a GEM --args --no-agent && gem state\n" +
          "ablation gui app_universal.macho   # ARM64e PAC/BTI + x86_64 + CellGemma\n" +
          "gem begin && ablation super-re app_universal.macho --json && gem emit",
        checks: [
          "Builds and verifies native macOS GEM.app bundle wired directly to the Ablation v3.0 engine.",
          "Retina vector VDI rendering for CFG dominators, Edmonds-Karp min-cuts, and cross-layer APK/JNI.",
          "Includes Ruby-diamond-with-sprout menu: a11y Optimization, Zoe Safety Net, and Alt+M Module Builder.",
          "Supports single-workstation, Teams Collaboration, and Distributed Lab Coordinator profiles."
        ]
      },
      cli: {
        title: "macOS :: 2. CLI Only (Terminal & Headless Analysis)",
        badge: "MACOS CLI · ZERO CLOUD EGRESS",
        cmd:
          "python3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor && ablation tiers\n" +
          "ablation super-re firmware.bin --json\n" +
          "ablation headless *.bin --sarif macos_batch.sarif",
        checks: [
          "Lightweight command-line installation for macOS terminals and local build agents.",
          "Full CellGemma CRT/libc boilerplate subtraction and 16-ISA interprocedural taint.",
          "Zero telemetry, zero cloud lock-in, and cryptographic SHA-384 Merkle audit trails.",
          "Switch to the full GEM visual workbench anytime via forall.py --profile gem."
        ]
      }
    }
  };

  function initUniversalSetup() {
    var osWrap = document.getElementById("abSetupOsTabs");
    var modeWrap = document.getElementById("abSetupModeTabs");
    var titleEl = document.getElementById("abSetupTitle");
    var badgeEl = document.getElementById("abSetupRuntimeBadge");
    var cmdEl = document.getElementById("abSetupCmdOut");
    var checksEl = document.getElementById("abSetupChecks");
    if (!osWrap || !modeWrap || !cmdEl) { return; }

    var osBtns = osWrap.querySelectorAll("button[data-setup-os]");
    var modeBtns = modeWrap.querySelectorAll("button[data-setup-mode]");
    var osCards = document.querySelectorAll("[data-os-card]");
    var osSelectBtns = document.querySelectorAll("button[data-select-os]");
    var osSelectLabels = {
      linux: "Select Linux",
      windows: "Select Windows",
      macos: "Select macOS"
    };
    var activeOs = "linux";
    var activeMode = "gem";

    bindTablistKeyboard(osWrap);
    bindTablistKeyboard(modeWrap);

    function syncSetup() {
      var osGroup = SETUP_MATRIX[activeOs] || SETUP_MATRIX.linux;
      var spec = osGroup[activeMode] || osGroup.gem;
      for (var i = 0; i < osBtns.length; i += 1) {
        var onOs = osBtns[i].getAttribute("data-setup-os") === activeOs;
        osBtns[i].classList.toggle("is-active", onOs);
        osBtns[i].setAttribute("aria-selected", onOs ? "true" : "false");
        osBtns[i].setAttribute("tabindex", onOs ? "0" : "-1");
      }
      for (var c = 0; c < osCards.length; c += 1) {
        var cardOs = osCards[c].getAttribute("data-os-card") === activeOs;
        osCards[c].classList.toggle("is-active", cardOs);
      }
      for (var s = 0; s < osSelectBtns.length; s += 1) {
        var selKey = osSelectBtns[s].getAttribute("data-select-os") || "linux";
        var isSelOs = selKey === activeOs;
        osSelectBtns[s].setAttribute("aria-pressed", isSelOs ? "true" : "false");
        osSelectBtns[s].textContent = isSelOs ? "Selected OS" : (osSelectLabels[selKey] || "Select OS");
      }
      for (var j = 0; j < modeBtns.length; j += 1) {
        var onMode = modeBtns[j].getAttribute("data-setup-mode") === activeMode;
        modeBtns[j].classList.toggle("is-active", onMode);
        modeBtns[j].setAttribute("aria-selected", onMode ? "true" : "false");
        modeBtns[j].setAttribute("tabindex", onMode ? "0" : "-1");
      }
      if (titleEl) { titleEl.textContent = spec.title; }
      if (badgeEl) { badgeEl.textContent = spec.badge; }
      cmdEl.textContent = spec.cmd;
      if (checksEl) {
        checksEl.textContent = "";
        spec.checks.forEach(function (item) {
          checksEl.appendChild(el("li", null, item));
        });
      }
    }

    for (var i = 0; i < osBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeOs = btn.getAttribute("data-setup-os") || "linux";
          syncSetup();
        });
      })(osBtns[i]);
    }
    for (var k = 0; k < osSelectBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeOs = btn.getAttribute("data-select-os") || "linux";
          syncSetup();
        });
      })(osSelectBtns[k]);
    }
    for (var j = 0; j < modeBtns.length; j += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeMode = btn.getAttribute("data-setup-mode") || "gem";
          syncSetup();
        });
      })(modeBtns[j]);
    }
    syncSetup();
  }

  function renderAll() {
    renderBench();
    renderDualMode();
    renderIsaMatrix();
    renderGallery();
    renderTiers();
    renderCapabilitiesAndDocs();
    initUniversalSetup();
  }

  function init() {
    bindEvents();
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      var baselineModes = JSON.stringify(FALLBACK_DATA.ablation_modes);
      var baselineTiers = JSON.stringify(FALLBACK_DATA.ablation_tiers);
      fetch("../sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.ablation_modes) && json.ablation_modes.length >= 1 &&
              Array.isArray(json.ablation_tiers) && json.ablation_tiers.length >= 1) {
            state.data = json;
            if (JSON.stringify(json.ablation_modes) !== baselineModes) {
              renderDualMode();
            }
            if (JSON.stringify(json.ablation_tiers) !== baselineTiers) {
              renderTiers();
            }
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
