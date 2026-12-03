/* ==========================================================================
   nuclide-research.com/ablation - Ablation x Zoe v3.0.0 Showcase Client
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
      "title": "Zoe Offline Auto Mode (Default Safety Net)",
      "command": "ablation gui firmware.bin",
      "provider": "Zoe Safety Net (local Qwen2.5 + Gear-1 ELIZA fallback)",
      "cloud_tokens": "Local offline by default",
      "abstention_gate": "ZoeSafetyNet DLP + Autonomy A(S) + A_tau(p)",
      "summary": "Default offline Zoe stability and security safety net inside Ablation GEM Lab and CLI."
    },
    {
      "key": "zoe-eliza",
      "group": "Zoe Offline Safety Default",
      "badge": "GEAR-1 <5 MS",
      "title": "Gear-1 Deterministic Zoe-ELIZA Engine",
      "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
      "provider": "Zoe Gear-1 ELIZA Engine (pure Python stdlib)",
      "cloud_tokens": "Offline deterministic execution",
      "abstention_gate": "Bounded confidence with static callee rationale",
      "summary": "Instant static triage on air-gapped workstations with zero external network calls."
    },
    {
      "key": "zoe-local",
      "group": "Zoe Offline Safety Default",
      "badge": "LOCAL ANY-LLM",
      "title": "Loopback Local Workstation Runtime (Any GGUF/Ollama Model)",
      "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080 --model any-local-model",
      "provider": "Loopback 127.0.0.1:8080 / :11434 (any local model)",
      "cloud_tokens": "Runs locally in workstation RAM/VRAM",
      "abstention_gate": "Loopback-only SSRF guard + ZoeSafetyNet DLP",
      "summary": "Connects local llama.cpp, Ollama, vLLM, or LM Studio with any model ID."
    },
    {
      "key": "amazon-ergo",
      "group": "BYO Any LLM & External Agent",
      "badge": "AMAZON ERGO 1M",
      "title": "Amazon-FMR/Ergo (1.1T MoE / 1M Context)",
      "command": "ablation gui firmware.bin --mode amazon-ergo",
      "provider": "Amazon-FMR/Ergo & Ergo-dspark (Bedrock, OpenRouter, or self-hosted vLLM)",
      "cloud_tokens": "Zero-data-retention BYO transport (user own risk)",
      "abstention_gate": "ZoeSafetyNet DLP redaction + SSRF guard",
      "summary": "Whole-firmware 1,048,576-token cross-binary reasoning behind Zoe's safety net."
    },
    {
      "key": "bedrock",
      "group": "BYO Any LLM & External Agent",
      "badge": "AMAZON BEDROCK",
      "title": "Amazon Bedrock Converse (Any Bedrock Model)",
      "command": "ablation zoe --mode bedrock --model amazon.nova-premier-v1:0 --binary fw.bin",
      "provider": "AWS Bedrock Converse (Ergo-1.0, Nova, Titan, or custom model ID)",
      "cloud_tokens": "User-supplied AWS credentials (user own risk)",
      "abstention_gate": "X-Amzn-Bedrock-Data-Retention: zero + ZoeSafetyNet DLP",
      "summary": "Bedrock Converse integration wrapped by Zoe's outbound DLP and Merkle telemetry."
    },
    {
      "key": "anthropic",
      "group": "BYO Any LLM & External Agent",
      "badge": "BYO ANTHROPIC",
      "title": "Bring-Your-Own Anthropic Model",
      "command": "ablation zoe --mode anthropic --model any-anthropic-model --binary fw.bin",
      "provider": "Anthropic SDK or local CLI runner",
      "cloud_tokens": "User-owned ANTHROPIC_API_KEY (user own risk, never persisted)",
      "abstention_gate": "BinaryContext grounding + ZoeSafetyNet guard",
      "summary": "Attach any Anthropic model ID inside Ablation behind Zoe's safety firewall."
    },
    {
      "key": "openai",
      "group": "BYO Any LLM & External Agent",
      "badge": "BYO ANY OPENAI",
      "title": "Bring Any OpenAI or Compatible Model & Endpoint",
      "command": "ablation zoe --mode openai --base-url https://api.example/v1 --model custom-model --binary fw.bin",
      "provider": "OpenAI SDK or stdlib /v1/chat/completions (any model string)",
      "cloud_tokens": "User-owned OPENAI_API_KEY / ABLATION_LLM_BASE_URL (user own risk)",
      "abstention_gate": "Separates static evidence from model hypotheses + DLP",
      "summary": "Connect any remote or local OpenAI-compatible endpoint with zero model allowlist."
    },
    {
      "key": "gemini",
      "group": "BYO Any LLM & External Agent",
      "badge": "BYO GEMINI",
      "title": "Bring-Your-Own Google Gemini Model",
      "command": "ablation zoe --mode gemini --model gemini-2.5-pro --binary app.apk --va 0x1040",
      "provider": "google-genai SDK or REST endpoint",
      "cloud_tokens": "User-owned GEMINI_API_KEY (user own risk)",
      "abstention_gate": "Combines Android DEX-to-JNI taint with ZoeSafetyNet",
      "summary": "Inspects stripped ELF, Mach-O, PE, and APK targets with user-supplied Gemini models."
    },
    {
      "key": "cli",
      "group": "BYO Any LLM & External Agent",
      "badge": "BYO OWN AGENT",
      "title": "Bring-Your-Own External AI Agent (At Your Own Risk)",
      "command": "ablation gui target.elf --agent custom-agent-cli",
      "provider": "External user-supplied AI agent CLI",
      "cloud_tokens": "User-owned agent policy (user_agent_own_risk=True)",
      "abstention_gate": "shell=False execution + ZoeSafetyNet outbound/inbound guard",
      "summary": "Use your own external AI agent at your own risk while Ablation supplies RE and Zoe's safety net."
    }
  ],
  "ablation_tiers": [
    {
      "id": "tier-perpetual",
      "badge": "ONE-TIME PERPETUAL",
      "name": "Ablation",
      "price": "$500",
      "unit": "one-time",
      "access": "$500",
      "cadence": "Everyone including teams \u00b7 Keep forever \u00b7 Updates included \u00b7 Zero subscriptions",
      "highlight": true,
      "summary": "Complete reverse-engineering platform with 37+ ISAs, live custom module builder, bring-any-LLM support, full UI/CLI accessibility, and Zoe's stability and security safety net.",
      "features": [
        "All 37+ ISA disassemblers, decompilers & taint engines",
        "Live custom module builder during reverse engineering (ablation module)",
        "Bring any LLM model or external CLI agent at your own risk",
        "Zoe stability & security safety net with SHA-384 Merkle receipts",
        "GEM Lab desktop workbench, Headless CLI & SARIF 2.1.0",
        "Full UI and CLI accessibility (--accessible, NO_COLOR, WCAG AA/AAA)",
        "Everyone including teams \u00b7 Keep forever \u00b7 Updates included when released"
      ],
      "cta_label": "Buy Ablation ($500)",
      "cta_href": "#buy"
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
      tag: "SPATIAL IR v1",
      title: "GEM Spatial IR Network Topology",
      src: "../assets/plates/zoe-network-topologies.svg",
      alt: "Vector schematic of deterministic Spatial IR topology and verification graph",
      caption: "6 primitives, 7 assertions, .gem VDI replay."
    },
    {
      tag: "GTK3 WORKBENCH",
      title: "GEM Lab Spatial Vector Crest",
      src: "../assets/card-crest-gem.svg",
      alt: "Engraved GEM Lab workbench vector emblem",
      caption: "GTK3 + VTE 2.91 workbench architecture."
    },
    {
      tag: "CLI TRIAGE",
      title: "Local Shield & Doctor",
      src: "../assets/card-crest-shield.svg",
      alt: "Engraved shield vector emblem for offline static taint and Kevlar CDR triage",
      caption: "Offline ELF64 static taint triage."
    },
    {
      tag: "RINGS & KERNEL",
      title: "37-ISA Architecture Coverage",
      src: "../assets/card-crest-os.svg",
      alt: "Engraved architecture crest representing 37 supported CPU, ECU, FPGA, and VM targets",
      caption: "Radial call-depth & ISA coverage."
    },
    {
      tag: "BENCHMARK SCORECARD",
      title: "Theorem 18 Boilerplate Subtraction",
      src: "../assets/plates/zoe-university-odyssey-scorecard.svg",
      alt: "Vector scorecard summarizing verified symbolic and static benchmark suites",
      caption: "2,999 pytest + 93/93 ISO 26262 TCL3."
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
      var isZeroCloud = m.group === "zero_cloud" || (m.group && (m.group.indexOf("Zoe Offline") !== -1 || m.group.indexOf("Zoe Frontier") !== -1 || m.group.indexOf("Local") !== -1 || m.group.indexOf("Zero-Cloud") !== -1));
      if (isZeroCloud) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    if (active) {
      var activeIsZeroCloud = active.group === "zero_cloud" || (active.group && (active.group.indexOf("Zoe Offline") !== -1 || active.group.indexOf("Zoe Frontier") !== -1 || active.group.indexOf("Local") !== -1 || active.group.indexOf("Zero-Cloud") !== -1));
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
    card.appendChild(el("h3", null, t.name));
    card.appendChild(el("div", { className: "tier-price" }, t.access || t.price || "Open Access"));
    card.appendChild(el("p", { className: "tier-cadence" }, t.cadence));
    if (t.summary) { card.appendChild(el("p", { className: "tier-cadence" }, t.summary)); }
    var details = el("details", { className: "tier-details", open: "" });
    details.appendChild(el("summary", null, "Included capabilities"));
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    details.appendChild(ul);
    card.appendChild(details);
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
