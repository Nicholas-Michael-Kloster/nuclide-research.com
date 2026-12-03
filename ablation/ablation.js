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
      "id": "tier-open-access",
      "badge": "100% FREE & OPEN EDUCATIONAL ACCESS",
      "name": "Ablation Open Edition",
      "price": "Free & Open",
      "unit": "for everyone",
      "access": "100% Free & Open",
      "cadence": "Free & educational for individuals, students, researchers, and teams · Zero paywalls · Zero subscriptions",
      "highlight": true,
      "mission_quote": "Everyone can have it in the hopes it helps someone else chase their passion.",
      "summary": "Complete reverse-engineering platform with 37+ ISAs, live custom module builder, bring-any-LLM support, full UI/CLI accessibility, and Zoe's stability and security safety net, shared openly for everyone.",
      "features": [
        "All 37+ ISA disassemblers, decompilers & 16-ISA interprocedural taint engines",
        "Live custom module builder during reverse engineering (ablation module / Alt+M + FORGE gate)",
        "Bring any LLM model or external CLI agent at your own risk behind Zoe's safety net",
        "Zoe stability & security safety net with NFKD firewall, DLP redaction & SHA-384 Merkle receipts",
        "GEM Lab desktop workbench, Headless CLI & SARIF 2.1.0 automation",
        "Full UI and CLI accessibility (--accessible, NO_COLOR, WCAG AA/AAA, colorblind palettes)",
        "Complete offline documentation (620 module docs, 21 known anomalies, 9 workflows, ISO 26262 TCL3)",
        "Everyone can have it in the hopes it helps someone else chase their passion"
      ],
      "cta_label": "Explore Full Docs",
      "cta_href": "ablation/index.html#documentation"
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
    card.appendChild(el("div", { className: "tier-price" }, t.access || t.price || "Free & Open"));
    card.appendChild(el("p", { className: "tier-cadence" }, t.cadence));
    if (t.summary) { card.appendChild(el("p", { className: "tier-cadence" }, t.summary)); }
    var details = el("details", { className: "tier-details", open: "" });
    details.appendChild(el("summary", null, "Included open-access capabilities"));
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    details.appendChild(ul);
    card.appendChild(details);
    var href = t.cta_href || "#documentation";
    if (href.indexOf("ablation/index.html") === 0) {
      href = "./" + href.slice("ablation/".length);
    } else if (href.indexOf("index.html") === 0) {
      href = "../" + href;
    }
    var btnClass = t.highlight ? "btn btn-ruby" : "btn btn-teal-folio";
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

  function renderCapabilitiesAndDocs() {
    var catalog = window.ABLATION_CATALOG;
    if (!catalog) { return; }

    // 1. All 10 Capability Domains + Live Search
    var capTabs = document.getElementById("abCapTabs");
    var capGrid = document.getElementById("abCapGrid");
    var capStatus = document.getElementById("abCapStatus");
    var capSearch = document.getElementById("abCapSearch");
    if (capTabs && capGrid) {
      var domains = catalog.capability_domains || [];
      if (!state.activeCapDomain && domains.length) {
        state.activeCapDomain = domains[0].key;
      }

      var drawCaps = function () {
        var q = capSearch ? (capSearch.value || "").trim().toLowerCase() : "";
        capTabs.textContent = "";
        var totalAll = 0;
        domains.forEach(function (d) { totalAll += (d.items || []).length; });

        var addTab = function (key, label, count) {
          var active = !q && state.activeCapDomain === key;
          var btn = el("button", {
            type: "button",
            className: "ab-tab-btn" + (active ? " is-active" : ""),
            role: "tab",
            "aria-selected": active ? "true" : "false"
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

        var matches = [];
        domains.forEach(function (d) {
          if (!q && state.activeCapDomain !== "all" && d.key !== state.activeCapDomain) { return; }
          (d.items || []).forEach(function (it) {
            if (q) {
              var hay = (d.title + " " + it.name + " " + it.desc + " " + (it.code || []).join(" ")).toLowerCase();
              if (hay.indexOf(q) === -1) { return; }
            }
            matches.push({ domain: d.title, item: it });
          });
        });

        if (capStatus) {
          if (q) {
            capStatus.textContent = "Showing " + matches.length + " matching capabilities across all " + domains.length + " domains for \"" + q + "\".";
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
          if (q || state.activeCapDomain === "all") {
            card.appendChild(el("span", { className: "cap-kicker" }, entry.domain));
          }
          card.appendChild(el("h3", null, entry.item.name));
          card.appendChild(el("p", null, entry.item.desc));
          if (entry.item.code && entry.item.code.length) {
            card.appendChild(el("code", { className: "ab-code-path" }, entry.item.code.join(" · ")));
          }
          frag.appendChild(card);
        });
        if (!matches.length) {
          capGrid.appendChild(el("p", { className: "isa-status-note" }, "No capabilities matched that search term."));
        } else {
          capGrid.appendChild(frag);
        }
      };

      if (capSearch && capSearch.getAttribute("data-bound") !== "1") {
        capSearch.setAttribute("data-bound", "1");
        capSearch.addEventListener("input", drawCaps);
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
        card.appendChild(el("span", { className: "cap-kicker" }, w.kicker));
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
        tr.appendChild(el("td", null, row.dimension));
        tr.appendChild(el("td", { className: "is-ablation-col" }, row.ablation));
        tr.appendChild(el("td", null, row.legacy));
        tr.appendChild(el("td", null, row.oss));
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
            "aria-selected": isOn ? "true" : "false"
          }, g.title);
          btn.addEventListener("click", function () {
            state.activeDocKey = g.key;
            drawDoc();
          });
          docTabs.appendChild(btn);
        });

        docReader.textContent = "";
        if (!activeGuide) { return; }

        docReader.appendChild(el("span", { className: "cap-kicker" }, activeGuide.badge));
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
          var wrap = el("div", { className: "ab-compare-wrap ab-std-table-wrap" });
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
            tr.appendChild(el("td", null, r.id));
            tr.appendChild(el("td", null, r.requirement));
            tr.appendChild(el("td", null, r.source));
            tr.appendChild(el("td", null, r.practice));
            tr.appendChild(el("td", { className: "is-ablation-col" }, r.status));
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
            card.appendChild(el("span", { className: "cap-kicker" }, (a.ids && a.ids.length) ? a.ids.join(" · ") : "KNOWN ANOMALY"));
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
            card.appendChild(el("span", { className: "cap-kicker" }, "WORKFLOW · " + wf.slug));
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
    var refStatus = document.getElementById("abRefStatus");
    var refGrid = document.getElementById("abRefGrid");
    var refMoreBtn = document.getElementById("abRefMoreBtn");
    if (refGrid) {
      var allRefs = catalog.reference_modules || [];
      if (!state.refLimit) { state.refLimit = 24; }

      var drawRefs = function () {
        var q = refSearch ? (refSearch.value || "").trim().toLowerCase() : "";
        var filtered = allRefs.filter(function (m) {
          if (!q) { return true; }
          return (m.title + " " + m.slug + " " + m.summary).toLowerCase().indexOf(q) !== -1;
        });

        var cap = Math.min(filtered.length, state.refLimit);
        if (refStatus) {
          refStatus.textContent = q
            ? ("Showing " + cap + " of " + filtered.length + " matching module reference docs (out of " + allRefs.length + " total).")
            : ("Showing " + cap + " of " + allRefs.length + " module reference docs. Search above to filter instantaneously.");
        }

        refGrid.textContent = "";
        var rFrag = document.createDocumentFragment();
        for (var i = 0; i < cap; i += 1) {
          var m = filtered[i];
          var card = el("article", { className: "ab-ref-card" });
          card.appendChild(el("code", { className: "ab-code-path" }, m.slug + ".md"));
          card.appendChild(el("h4", null, m.title));
          card.appendChild(el("p", null, m.summary));
          rFrag.appendChild(card);
        }
        if (!filtered.length) {
          refGrid.appendChild(el("p", { className: "isa-status-note" }, "No module reference docs matched your query."));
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

  function renderAll() {
    renderDualMode();
    renderIsaMatrix();
    renderGallery();
    renderTiers();
    renderCapabilitiesAndDocs();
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
