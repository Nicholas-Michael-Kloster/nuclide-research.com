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
        "group": "Zoe Zero-Cloud (0 Cloud)",
        "badge": "0 CLOUD TOKENS",
        "title": "Zoe Zero-Cloud Auto Mode (Offline-First)",
        "command": "ablation zoe --binary firmware.bin --va 0x4012a0 --mode zoe-auto",
        "provider": "Zoe Zero-Cloud Local Engine (local Qwen2.5 + Gear-1 ELIZA fallback)",
        "cloud_tokens": "0 cloud tokens (100% local execution)",
        "abstention_gate": "Zoe Calibrated Abstention Gate | Ambiguous => deliberate or abstain",
        "summary": "Built completely from scratch for defensive reverse-engineering: probes loopback llama-server (:8080) or Ollama (:11434) with strict loopback-only URL enforcement, or falls back in <5 ms to deterministic Gear-1 Zoe-ELIZA static taint & disassembly triage."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Zero-Cloud (0 Cloud)",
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
        "group": "Zoe Zero-Cloud (0 Cloud)",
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
        "price": "Evaluation",
        "cadence": "local evaluation · commercial dual-license required for production",
        "highlight": false,
        "features": [
          "Core Ablation CLI v2.96.0 + ablation zoe, ablation doctor, ablation gui",
          "Zoe Zero-Cloud Mode (gear1_eliza + loopback local_qwen, 0 cloud tokens)",
          "BYO-Agent adapters (Anthropic, OpenAI, Gemini, MCP stdio & CLI agents)",
          "Core ELF / PE / Mach-O / ARM / x86 / MIPS / RISC-V defensive analyzers",
          "SARIF 2.1.0, JSON & GEM Spatial IR exports"
        ],
        "cta_label": "Acquire Commercial License",
        "cta_href": "../shop/index.html#catalog"
      },
      {
        "id": "tier-pro",
        "badge": "COMMERCIAL DUAL-LICENSE*",
        "name": "Pro / Researcher",
        "price": "$2,400 / yr",
        "cadence": "or $4,900 perpetual commercial dual-license (+ 1 yr updates)",
        "highlight": true,
        "features": [
          "Everything in Community plus commercial dual-license on NuClide Research's original ablation code*",
          "Full 30+ ISA & esoteric target pack (PA-RISC, SPARC, z/OS S/390, Versal PDI/CDO, TriCore/RH850, BYOVD, DEX-to-JNI)",
          "MCP tool taint auditing & Kevlar firewall policy profiles",
          "Pre-built cross-platform desktop bundles & priority release channel",
          "Clean startup with optional emulation (unicorn) & YAML decoupling"
        ],
        "cta_label": "Acquire Commercial License",
        "cta_href": "../shop/index.html#catalog"
      },
      {
        "id": "tier-team",
        "badge": "ENTERPRISE & DEFENSE IR",
        "name": "Team / Commercial",
        "price": "$12,500 / yr",
        "cadence": "per air-gapped seat · $28,000 / yr w/ Cerotto C11 Forensics",
        "highlight": false,
        "features": [
          "Multi-seat commercial licensing for engineering, DFIR & firmware teams",
          "Air-gapped offline bundle + reproducible SHA-256 verification & provenance packs",
          "Optional proprietary Cerotto v0.6.0 C11 forensic agent-incident & E01 disk workbench add-on",
          "SSDF / NIST SP 800-218 SBOM attestation & TCL3 labeled-taint deliverables",
          "Custom ISA lifters, internal MCP security hardening & engineering retainer"
        ],
        "cta_label": "Acquire Commercial License",
        "cta_href": "../shop/index.html#catalog"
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
    { cat: "vm", name: "IBM TIMi/SAVF", detail: "QSYS SAVF" },
    { cat: "vm", name: "TclPro (.tbc)", detail: "Compiled Tcl" }
  ];

  var ABLATION_PLATES = [
    {
      tag: "GTK3 WORKBENCH",
      title: "GEM Lab Desktop GUI",
      src: "../assets/ablation/ablation-gem-lab-gui.png",
      alt: "Live GTK3 GEM Lab desktop workbench showing investigation tree, Spatial IR canvas, and embedded terminal",
      caption: "GTK3 + VTE 2.91 workbench."
    },
    {
      tag: "SPATIAL IR v1",
      title: "GEM Spatial IR Geometry",
      src: "../assets/ablation/ablation-gem-spatial-ir.png",
      alt: "Deterministic Spatial IR scene rendered with verified geometry primitives and assertions",
      caption: "6 primitives, 7 assertions, .gem VDI."
    },
    {
      tag: "CLI TRIAGE",
      title: "Offline CLI & Doctor",
      src: "../assets/ablation/ablation-cli-triage.png",
      alt: "Terminal capture of ablation analyze, ablation zoe offline triage, and ablation doctor diagnostics",
      caption: "0-token zoe-eliza ELF64 triage."
    },
    {
      tag: "RINGS VIEW",
      title: "Concentric Rings Chart",
      src: "../assets/ablation/ablation-rings-chart.png",
      alt: "Concentric Rings chart visualizing binary investigation hierarchy inside GEM Lab",
      caption: "Radial call-depth coverage."
    },
    {
      tag: "TREEMAP VIEW",
      title: "Subtree Treemap Chart",
      src: "../assets/ablation/ablation-treemap-chart.png",
      alt: "Subtree Treemap chart visualizing proportional binary section and function weights in GEM Lab",
      caption: "Section weights from events.jsonl."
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
      var isFree = m.group === "free" || (m.group && (m.group.indexOf("Zero-Cloud") !== -1 || m.group.indexOf("0 Cloud") !== -1 || m.group.indexOf("Free") !== -1));
      if (isFree) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    if (active) {
      var activeIsFree = active.group === "free" || (active.group && (active.group.indexOf("Zero-Cloud") !== -1 || active.group.indexOf("0 Cloud") !== -1 || active.group.indexOf("Free") !== -1));
      var set = function (id, val) {
        var n = document.getElementById(id);
        if (n) { n.textContent = val; }
      };
      set("modeTermBar", "ABLATION v2.96.0 · " + (activeIsFree ? "ZOE ZERO-CLOUD" : "BYO AGENT"));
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

    var frag = document.createDocumentFragment();
    ABLATION_PLATES.forEach(function (pl) {
      var card = el("article", { className: "plate-card" });
      var thumbBtn = el("button", {
        type: "button",
        className: "plate-thumb-btn",
        "aria-label": "Zoom " + pl.title
      });
      thumbBtn.appendChild(el("img", { src: pl.src, alt: pl.alt, loading: "eager" }));
      thumbBtn.addEventListener("click", function () { openLightbox(pl); });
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
      var baselineModes = JSON.stringify(FALLBACK_DATA.ablation_modes);
      var baselineTiers = JSON.stringify(FALLBACK_DATA.ablation_tiers);
      fetch("../sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && Array.isArray(json.ablation_modes) && json.ablation_modes.length >= 8 &&
              Array.isArray(json.ablation_tiers) && json.ablation_tiers.length === 3) {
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
