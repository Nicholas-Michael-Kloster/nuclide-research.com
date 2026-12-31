/* Nuclide Research ||| - GEM-47 Production Interactive Runtime (v63 · Adapt · Advance · Surpass)
 * Zero external dependencies, zero browser storage, strict CSP safe (zero inline handlers or style mutations).
 */
(function () {
  "use strict";

  var VALID_TABS = ["home", "appliances", "studio", "security", "research", "heritage"];
  var MEDIA_CACHE_VER = "20261231c";
  var REDUCED_MOTION = false;
  try {
    REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (_e) {}

  /* Resolve local relative path OR first-party Cloudflare edge /media/screenshots/ base automatically */
  function getMediaBase() {
    var probe = document.getElementById("hero-facility-img") || document.getElementById("hero-gem-chart-img");
    if (probe) {
      var raw = probe.getAttribute("src") || "";
      var stripped = raw.split("?")[0];
      var slashIdx = stripped.lastIndexOf("/");
      if (slashIdx !== -1) {
        return stripped.slice(0, slashIdx + 1);
      }
    }
    var prefix = document.documentElement.getAttribute("data-asset-prefix") || "";
    return prefix + "assets/screenshots/";
  }

  function mediaUrl(filename) {
    var base = getMediaBase();
    if (base.indexOf("https://") === 0 || base.indexOf("http://") === 0) {
      return base + filename + "?v=" + MEDIA_CACHE_VER;
    }
    return base + filename;
  }

  /* Smooth zero-CLS stage image swap using Image.decode() + CSS opacity crossfade */
  var swapSeq = 0;
  function swapStageImage(img, filename, alt, zoomTitle) {
    if (!img || !filename) return;
    var nextSrc = mediaUrl(filename);
    var curSrc = img.getAttribute("src") || "";
    if (curSrc === nextSrc) {
      if (alt !== undefined) img.setAttribute("alt", alt);
      if (zoomTitle !== undefined) img.setAttribute("data-zoom-title", zoomTitle);
      return;
    }
    var token = ++swapSeq;
    img.setAttribute("data-swap-token", String(token));
    if (!REDUCED_MOTION) img.classList.add("is-swapping");

    function commit() {
      if (img.getAttribute("data-swap-token") !== String(token)) return;
      img.setAttribute("src", nextSrc);
      if (alt !== undefined) img.setAttribute("alt", alt);
      if (zoomTitle !== undefined) img.setAttribute("data-zoom-title", zoomTitle);
      requestAnimationFrame(function () {
        img.classList.remove("is-swapping");
      });
    }

    try {
      var loader = new Image();
      loader.src = nextSrc;
      if (typeof loader.decode === "function") {
        loader.decode().then(commit).catch(commit);
      } else {
        loader.onload = commit;
        loader.onerror = commit;
      }
    } catch (_e) {
      commit();
    }
  }

  /* ===== 1. Primary 5-Tab Navigation with pushState + popstate History ===== */
  function normalizeTab(raw) {
    var key = String(raw || "").replace(/^#/, "").trim().toLowerCase();
    if (key === "gem-47" || key === "gem47" || key === "core47") return "appliances";
    if (key === "gem" || key === "workspace" || key === "install" || key === "bicameral") return "studio";
    if (key === "vet" || key === "ptq" || key === "sec-gem-security") return "security";
    if (key === "benchmarks" || key === "ledger" || key === "papers" || key === "overview") return "research";
    if (key === "original-gem" || key === "original" || key === "kildall" || key === "library" || key === "freegem" || key === "heritage") return "heritage";
    return VALID_TABS.indexOf(key) !== -1 ? key : "";
  }

  function revealVisibleSections() {
    var active = document.querySelector(".tab-panel.is-active");
    if (!active) return;
    var nodes = active.querySelectorAll("[data-reveal]:not(.is-revealed)");
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.top < window.innerHeight * 0.96) {
        nodes[i].classList.add("is-revealed");
      }
    }
  }

  function activateTab(tabId, scrollTop, pushHistory) {
    var resolved = normalizeTab(tabId) || "home";
    var targetHash = "#" + resolved;

    var panels = document.querySelectorAll(".tab-panel");
    for (var i = 0; i < panels.length; i++) {
      var active = panels[i].getAttribute("data-panel") === resolved;
      panels[i].classList.toggle("is-active", active);
      panels[i].hidden = !active;
    }

    var navBtns = document.querySelectorAll("[data-tab]");
    for (var j = 0; j < navBtns.length; j++) {
      var isSel = navBtns[j].getAttribute("data-tab") === resolved;
      if (navBtns[j].classList.contains("nav-tab")) {
        navBtns[j].setAttribute("aria-selected", isSel ? "true" : "false");
      }
    }

    if (window.history) {
      try {
        if (pushHistory && window.history.pushState && window.location.hash !== targetHash) {
          window.history.pushState({ tab: resolved }, "", targetHash);
        } else if (window.history.replaceState) {
          window.history.replaceState({ tab: resolved }, "", targetHash);
        }
      } catch (_e) {}
    }

    if (scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    requestAnimationFrame(revealVisibleSections);
  }

  function wireNavigation() {
    var triggers = document.querySelectorAll("[data-tab], [data-jump-tab]");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function (ev) {
        var el = ev.currentTarget;
        var targetTab = el.getAttribute("data-tab") || el.getAttribute("data-jump-tab");
        var jumpSection = el.getAttribute("data-jump-section");
        if (!targetTab) return;
        activateTab(targetTab, !jumpSection, true);
        if (jumpSection) {
          var node = document.getElementById(jumpSection);
          if (node) {
            var scrollIt = function (smooth) {
              node.scrollIntoView({ behavior: (!smooth || REDUCED_MOTION) ? "auto" : "smooth", block: "start" });
            };
            setTimeout(function () { scrollIt(true); }, 40);
            setTimeout(function () { scrollIt(false); }, 260);
          }
        }
      });
    }

    var tablists = document.querySelectorAll(".nav-tabs, .mobile-nav-bar");
    for (var t = 0; t < tablists.length; t++) {
      (function (tl) {
        tl.addEventListener("keydown", function (ev) {
          if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
          var btns = Array.prototype.slice.call(tl.querySelectorAll(".nav-tab"));
          var cur = btns.indexOf(document.activeElement);
          if (cur === -1) return;
          ev.preventDefault();
          var next = ev.key === "ArrowRight" ? (cur + 1) % btns.length : (cur - 1 + btns.length) % btns.length;
          btns[next].focus();
          activateTab(btns[next].getAttribute("data-tab"), true, true);
        });
      })(tablists[t]);
    }

    window.addEventListener("popstate", function (ev) {
      var stTab = ev.state && ev.state.tab ? ev.state.tab : normalizeTab(window.location.hash);
      activateTab(stTab || normalizeTab(document.documentElement.getAttribute("data-initial-tab")) || "home", true, false);
    });

    window.addEventListener("hashchange", function () {
      var hTab = normalizeTab(window.location.hash);
      if (hTab) activateTab(hTab, false, false);
    });

    var initialTab = normalizeTab(document.documentElement.getAttribute("data-initial-tab")) || "home";
    var hashTab = normalizeTab(window.location.hash);
    var qTab = "";
    try {
      var params = new URLSearchParams(window.location.search || "");
      qTab = normalizeTab(params.get("tab") || "");
    } catch (_e) {}

    activateTab(hashTab || qTab || initialTab, false, false);
  }

  /* ===== 2A. Front-Page Cisco-Inspired Interactive Tech Rail Switcher ===== */
  var FACILITY_VIEWS = {
    home: {
      file: "gem-facility-home.webp",
      alt: "GEM Research Facility home screen showing Nuclide Research ||| masthead, Inspect, Operate, and Secure quick-launch zones, and bottom instrument dock",
      bar: "Nuclide Research ||| · GEM Research Facility",
      sub: "Inspect live traces, browse with prompt-taint X-Ray, run 12 local models, and speak over Lume voice.",
      caption: "Figure 1 · GEM v2.9.2 hardened desktop OS uniting 103 apps, Model-Authored AI Sanctuary, Live Cisco Server Rack & Webex/Fortinet NetSec Lab, and one SHA-384 bus · Click image to zoom",
      ctaText: "Explore GEM Studio",
      ctaTab: "studio"
    },
    split: {
      file: "gem-facility-ai-human-split.webp",
      alt: "GEM Research Facility 50/50 shared screen with Antigravity CLI and Lume voice controls on the left beside Nuclide Research ||| Inspect, Operate, and Secure instruments on the right",
      bar: "Nuclide Research ||| · 50/50 AI + Human + Lume Voice",
      sub: "Your AI agent and Lume voice bar work on the left while you share the exact same Inspect, Operate, and Secure tools on the right.",
      caption: "Figure 1 · Live 50/50 Human + AI view pairing Antigravity CLI and Lume voice readout beside GEM · Click image to zoom",
      ctaText: "Explore Shared Studio",
      ctaTab: "studio"
    },
    weights: {
      file: "gem-weights-3d-manifold.webp",
      alt: "GEM 3D Model Tomography Observatory in GLSL Fresnel Glass X-Ray showing Attention and MLP hemispheres, KV-cache core, and 3-plane orthogonal slices",
      bar: "Nuclide Research ||| · 3D Model Tomography Observatory",
      sub: "Switch among 100 live telemetry views (plain-English gauges to Fresnel X-Ray), right-click anything to ask what it is, slice 3 planes, and probe :8080 weights.",
      caption: "Figure 1 · 3D Model Tomography Observatory (homage to Dorothy McEwen Kildall) with collapsible raw-rows drawer · Click image to zoom",
      ctaText: "Inspect GEM-47 Optics",
      ctaTab: "appliances"
    },
    shared: {
      file: "gem-three-column.webp",
      alt: "GEM Studio native three-column shared lab with Antigravity CLI, immutable SHA-384 traces, and live Output Distribution Simplex",
      bar: "3-Column Shared Lab · Antigravity, Claude Code & Codex",
      sub: "Run your coding CLI beside immutable SHA-384 traces, cross-family discordance checks, and live Simplex bars.",
      caption: "Figure 1 · Three-column shared workbench running live terminal agents beside probability diagnostics · Click image to zoom",
      ctaText: "Open GEM Studio",
      ctaTab: "studio"
    },
    browser: {
      file: "gem-browser-workspace.webp",
      alt: "GEM Browser and Lume Voice shared workspace with top tabs, isolated browsing, and hidden-DOM taint X-Ray",
      bar: "GEM Browser & Lume Voice · Hidden-DOM Taint X-Ray",
      sub: "Browse beside your agent with real-time hidden-DOM prompt-injection scanning and 1.0000 dead-mic silence veto.",
      caption: "Figure 1 · Isolated human-first browser paired with zero-cloud Lume loopback voice · Click image to zoom",
      ctaText: "Explore Voice & Browser",
      ctaTab: "studio"
    },
    vet: {
      file: "gem-supply-chain-vet.webp",
      alt: "GEM Vet catching an unknown backdoor payload and blocking unauthorized shell execution before runtime",
      bar: "Supply-Chain Backdoor Vet · 1.0000 AUROC Containment",
      sub: "Zero-token local screening catches unknown secret-passphrase triggers at 1.0000 AUROC and blocks 61/61 unauthorized shell calls.",
      caption: "Figure 1 · Four-layer checkpoint vetting isolating sleeper payloads before local deployment · Click image to zoom",
      ctaText: "Open Security Audit",
      ctaTab: "security"
    },
    graphs: {
      file: "gem-graph-gallery.webp",
      alt: "GEM 10-Type Interactive PyCairo Graph Gallery showcasing publication-ready analytical charts",
      bar: "PyCairo Graph Gallery & Presentation Team v2.0",
      sub: "Generate 10 native chart formats, 6 WordChart executive briefs, and C99 VDI vector slide decks over one bus.",
      caption: "Figure 1 · Native PyCairo chart gallery and vector publishing studio built inside GEM · Click image to zoom",
      ctaText: "Explore Research Hub",
      ctaTab: "research"
    }
  };

  function wireFacilityViewSwitcher() {
    var btns = document.querySelectorAll("[data-facility-view]");
    var quickTriggers = document.querySelectorAll("[data-set-facility-view]");
    var img = document.getElementById("hero-facility-img");
    var bar = document.getElementById("hero-facility-bar");
    var sub = document.getElementById("facility-stage-sub");
    var cap = document.getElementById("hero-facility-caption");
    var cta = document.getElementById("facility-stage-cta");
    var stage = document.getElementById("home-facility-stage");

    function setFacilityView(key) {
      var resolved = FACILITY_VIEWS[key] ? key : "home";
      var cfg = FACILITY_VIEWS[resolved];
      swapStageImage(img, cfg.file, cfg.alt, cfg.bar);
      if (bar) bar.textContent = cfg.bar;
      if (sub) sub.textContent = cfg.sub;
      if (cap) cap.textContent = cfg.caption;
      if (cta) {
        if (cfg.ctaText) cta.textContent = cfg.ctaText;
        if (cfg.ctaTab) cta.setAttribute("data-jump-tab", cfg.ctaTab);
      }
      for (var j = 0; j < btns.length; j++) {
        btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-facility-view") === resolved ? "true" : "false");
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        setFacilityView(ev.currentTarget.getAttribute("data-facility-view"));
      });
    }

    for (var k = 0; k < quickTriggers.length; k++) {
      quickTriggers[k].addEventListener("click", function (ev) {
        var el = ev.currentTarget;
        var viewKey = el.getAttribute("data-set-facility-view") || "split";
        setFacilityView(viewKey);
        if (el.getAttribute("data-scroll-facility") === "true" && stage) {
          stage.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "nearest" });
        }
      });
    }
  }

  /* ===== 2A-2. Front-Page Cisco-Inspired Outcomes Accordion Switcher ===== */
  var OUTCOME_VIEWS = {
    kernel: {
      file: "gem-chart-core47-zoom.webp",
      alt: "GEM Graph Gallery chart proving Core-47 fits inside Commodore 64 64 KB RAM with 16.2 KB spare",
      title: "GEM Core-47 · 47.8 KB x86 / 35.7 KB ARM64 Inside 64 KB RAM",
      cap: "Core-47 fits inside a Commodore 64's 64 KB RAM with 16.2 KB spare and a 0.385 us p99 safety gate."
    },
    models: {
      file: "gem-model-rack.webp",
      alt: "GEM 12-Model Zero-Swap Local Rack managing Ollama checkpoints in fixed 512 MiB slots on 16 GB RAM",
      title: "GEM 12-Model Zero-Swap Local Rack · 85.8% Shared KV",
      cap: "Pack 12 live local models onto a 16 GB laptop with zero disk swap, Mixed-F16 LoRA, and 11 MCP tools."
    },
    bus: {
      file: "gem-live-app-library.webp",
      alt: "GEM Spatial Application Library showing native instruments united over one SHA-384 SpeedStartBus",
      title: "GEM Spatial Application Library · SHA-384 SpeedStartBus",
      cap: "36 core instruments and 103 native apps stream over one tamper-evident SHA-384 SQLite WAL bus at 63,766 events/s."
    }
  };

  function wireOutcomesAccordion() {
    var triggers = document.querySelectorAll("[data-outcome]");
    var items = document.querySelectorAll("[data-outcome-item]");
    var img = document.getElementById("outcome-stage-img");
    var cap = document.getElementById("outcome-stage-cap");
    if (!triggers.length) return;

    function selectOutcome(key) {
      var resolved = OUTCOME_VIEWS[key] ? key : "kernel";
      var cfg = OUTCOME_VIEWS[resolved];
      swapStageImage(img, cfg.file, cfg.alt, cfg.title);
      if (cap) cap.textContent = cfg.cap;
      for (var i = 0; i < items.length; i++) {
        var match = items[i].getAttribute("data-outcome-item") === resolved;
        items[i].classList.toggle("is-open", match);
        var body = items[i].querySelector(".cisco-acc-body");
        if (body) body.hidden = !match;
        var btn = items[i].querySelector("[data-outcome]");
        if (btn) btn.setAttribute("aria-expanded", match ? "true" : "false");
      }
    }

    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function (ev) {
        selectOutcome(ev.currentTarget.getAttribute("data-outcome"));
      });
    }
  }

  /* ===== 2A-3. Cisco-Style 3-Card Peeking Innovation Spotlight Carousel ===== */
  var CAROUSEL_SLIDES = [
    {
      title: "3D Model Tomography Observatory & Kloster A_tau(p) Slicing",
      desc: "Switch among 100 live telemetry views, right-click Explain Anything across 3D/2D surfaces, probe local :8080 weights, and pause/step raw fill-bar rows.",
      ctaText: "Inspect GEM-47 Optics",
      ctaTab: "appliances"
    },
    {
      title: "Zero-token supply-chain backdoor and 2-bit cliff vetting",
      desc: "Catch unknown secret-passphrase triggers at 1.0000 AUROC, block 61/61 unauthorized shell calls, and flag 94.7% of broken 2-bit cliffs locally.",
      ctaText: "Explore Security Audit",
      ctaTab: "security"
    },
    {
      title: "103 native apps united over one tamper-evident SHA-384 bus",
      desc: "Pair Antigravity, Claude Code, and Codex with GEM Browser, Lume voice, Presentation Team v2.0, and 12 zero-swap local models.",
      ctaText: "Explore GEM Studio",
      ctaTab: "studio"
    }
  ];

  function wireSpotlightCarousel() {
    var viewport = document.querySelector(".cisco-peek-viewport");
    var slides = document.querySelectorAll("[data-carousel-slide]");
    var dots = document.querySelectorAll("[data-carousel-dot]");
    var titleEl = document.getElementById("carousel-slide-title");
    var descEl = document.getElementById("carousel-slide-desc");
    var ctaEl = document.getElementById("carousel-slide-cta");
    if (!viewport || !slides.length) return;

    function selectSlide(idx) {
      var n = CAROUSEL_SLIDES.length;
      var active = ((idx % n) + n) % n;
      var prev = (active - 1 + n) % n;
      var next = (active + 1) % n;
      viewport.setAttribute("data-carousel-index", String(active));

      for (var i = 0; i < slides.length; i++) {
        var sIdx = Number(slides[i].getAttribute("data-carousel-slide"));
        slides[i].classList.toggle("is-active", sIdx === active);
        slides[i].classList.toggle("is-prev", sIdx === prev);
        slides[i].classList.toggle("is-next", sIdx === next);
      }
      for (var j = 0; j < dots.length; j++) {
        var dIdx = Number(dots[j].getAttribute("data-carousel-dot"));
        dots[j].setAttribute("aria-pressed", dIdx === active ? "true" : "false");
      }
      var cfg = CAROUSEL_SLIDES[active];
      if (titleEl) titleEl.textContent = cfg.title;
      if (descEl) descEl.textContent = cfg.desc;
      if (ctaEl) {
        ctaEl.textContent = cfg.ctaText;
        ctaEl.setAttribute("data-jump-tab", cfg.ctaTab);
      }
    }

    for (var k = 0; k < dots.length; k++) {
      dots[k].addEventListener("click", function (ev) {
        selectSlide(Number(ev.currentTarget.getAttribute("data-carousel-dot") || 0));
      });
    }
    for (var s = 0; s < slides.length; s++) {
      (function (slideEl) {
        slideEl.addEventListener("click", function (ev) {
          if (slideEl.classList.contains("is-active")) return;
          ev.stopPropagation();
          selectSlide(Number(slideEl.getAttribute("data-carousel-slide") || 0));
        });
        slideEl.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            if (!slideEl.classList.contains("is-active")) {
              ev.preventDefault();
              selectSlide(Number(slideEl.getAttribute("data-carousel-slide") || 0));
            }
          }
        });
      })(slides[s]);
    }
  }

  /* ===== 2B. GEM-47 Tab Native GEM Graph Gallery Switcher (Zero CLS) ===== */
  var HERO_CHARTS = {
    zoom: {
      file: "gem-chart-core47-zoom.webp",
      alt: "Obsidian Optical Studio memory map showing Core-47 ARM64 (35.7 KB) and Core-47 x86 (47.8 KB) fitting inside Commodore 64 64 KB RAM with 28.3 KB and 16.2 KB spare",
      bar: "OBSIDIAN OPTICAL ANALYTICS · Core-47 Under-64 KB Spare Headroom (2x Retina)",
      sub: "Blue shows static kernel size (35.7 KB ARM64 / 47.8 KB x86); Pink shows the 28.3 KB and 16.2 KB left over inside a Commodore 64's 64 KB RAM."
    },
    log: {
      file: "gem-chart-core47-log.webp",
      alt: "Obsidian Optical Studio 6-decade Log10 compression scale comparing Core-47 ARM64 and Core-47 x86 against Commodore 64 RAM and a 4,000 MB typical AI container stack",
      bar: "OBSIDIAN OPTICAL ANALYTICS · 6-Decade Log10 Scale (83,682x Smaller Than Typical Stack)",
      sub: "Calibrated 10 KB to 10 GB logarithmic ruler: Core-47 x86 (47.8 KB) is 83,682x smaller than a typical 4,000 MB AI runtime (112,044x on ARM64)."
    },
    brief: {
      file: "gem-wordchart-core47-brief.webp",
      alt: "Obsidian Optical Studio split executive brief and dual hardware gauge summarizing GEM-47 Core-47 specifications",
      bar: "OBSIDIAN OPTICAL ANALYTICS · GEM-47 Executive Hardware Dossier (2x Retina)",
      sub: "Dual-pane executive hardware plate pairing SHA-384 sealed Core-47 specifications with 64 KB headroom and 2,597x latency advantage gauges."
    }
  };

  function wireHeroGraphSwitcher() {
    var btns = document.querySelectorAll("[data-hero-chart]");
    var img = document.getElementById("hero-gem-chart-img");
    var bar = document.getElementById("hero-gem-chart-bar");
    var sub = document.getElementById("scale-subtitle");

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var key = ev.currentTarget.getAttribute("data-hero-chart");
        var cfg = HERO_CHARTS[key] || HERO_CHARTS.zoom;
        swapStageImage(img, cfg.file, cfg.alt, cfg.bar);
        if (bar) bar.textContent = cfg.bar;
        if (sub) sub.textContent = cfg.sub;
        for (var j = 0; j < btns.length; j++) {
          btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-hero-chart") === key ? "true" : "false");
        }
      });
    }
  }

  /* ===== 2C. Research Tab Full-Width Anchor Chart Switcher ===== */
  var RES_CHARTS = {
    science: {
      file: "gem-chart-science-tomography.webp",
      bar: "OBSIDIAN OPTICAL ANALYTICS · 62-Model Cross-Domain Verification Frontier (2x Retina)",
      alt: "Obsidian Optical Studio 3-pillar precision beam plot across 62 models showing Dead-Mic Veto 100%, Backdoor VPIN 100%, ProtBERT 99.9%, ESA and NOAA Satellite 99.9%, Audio VPIN 95.9%, PTQ Cliff AUROC 95.4%, TI EdgeAI 94.8%, and Vision VPIN +31.4 pp lift",
      cap: "Figure 9 · 3-pillar precision beam plot across NOAA, NASA SMD, ESA Sentinel-2, TI EdgeAI, Voice ASR, and Vision lift (+31.4 pp)."
    },
    ptq: {
      file: "gem-chart-ptq-cliffs.webp",
      bar: "OBSIDIAN OPTICAL ANALYTICS · 1,080-Run 2-Bit PTQ Illusion Gap & Pareto Recovery (2x Retina)",
      alt: "Obsidian Optical Studio slope-gap chart exposing broken 2-bit models scoring 100% fake refusal at 33.3% accuracy (+66.7 pp gap) alongside 94.7% base-free cliff recall",
      cap: "Figure 9b · +66.7 pp 2-bit illusion gap exposed; base-free Pareto gate cuts broken 2-bit false passes 3 to 0 (0.9538 AUROC)."
    }
  };

  function wireResearchChartSwitcher() {
    var btns = document.querySelectorAll("[data-res-chart]");
    var img = document.getElementById("res-anchor-chart-img");
    var bar = document.getElementById("res-anchor-chart-bar");
    var cap = document.getElementById("res-anchor-chart-cap");

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var key = ev.currentTarget.getAttribute("data-res-chart");
        var cfg = RES_CHARTS[key] || RES_CHARTS.science;
        swapStageImage(img, cfg.file, cfg.alt, cfg.bar);
        if (bar) bar.textContent = cfg.bar;
        if (cap) cap.textContent = cfg.cap;
        for (var j = 0; j < btns.length; j++) {
          btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-res-chart") === key ? "true" : "false");
        }
      });
    }
  }

  /* ===== 3. Appliances Tab: 3-Domain Vertical Switcher ===== */
  var DOMAIN_DATA = {
    ics: {
      eyebrow: "ICS / SCADA · Purdue Level 3.5 DMZ",
      title: "Zero PLC write path.",
      desc: "One-way tap behind your historian mirror.",
      profile: "GEM-47 Core · 47.8 KB · 0 B Heap",
      bullets: [
        "Read-only boundary: zero Modbus, DNP3, or OPC-UA writes.",
        "0.38 us command gate halts runaway loops pre-display.",
        "Air-gapped USB / ISO boot with SHA-384 verification."
      ],
      notice: "Engineering alignment only (NIST SP 800-82 Rev. 3, IEC 62443, NERC CIP). No formal certification or PLC write authority.",
      file: "gem-dual-layer-inspector.webp",
      bar: "GEM WORKBENCH · 14-Model Loop Preemption & Simplex",
      alt: "Native GEM Workbench inspecting 14 local cross-family models with live LOOP PREEMPTED spiral guard and Output Distribution Simplex bars",
      caption: "Live GEM Workbench · 0.38 us loop preemption · Zero PLC write path"
    },
    medical: {
      eyebrow: "Medical Bio-OT · Non-Clinical Air-Gap",
      title: "Zero cloud PHI egress.",
      desc: "Air-gapped biomedical equipment QA and local manuals.",
      profile: "GEM-47 Bio · 47.8 KB · 0 Cloud",
      bullets: [
        "Zero internet, zero API keys, zero outbound packets.",
        "Blank-scan and dead-mic veto enforced pre-inference.",
        "12 local models on 16 GB RAM with 0 swap."
      ],
      notice: "Strict non-clinical advisory only. Not a medical device (SaMD), not FDA-cleared, zero patient-device write authority (advisory_only=True; clinical_action_authorized=False; cure_claim=False).",
      file: "gem-three-column.webp",
      bar: "GEM WORKBENCH · Local Verification & Early Exit Commit",
      alt: "Native GEM Workbench verifying local open-weight models with Early Exit Commit and Output Distribution Simplex with zero cloud PHI egress",
      caption: "Live GEM Workbench · Verified early exit · Zero cloud PHI egress"
    },
    federal: {
      eyebrow: "Federal Band 14 · ARM64 Field",
      title: "Zero uplink drain.",
      desc: "35.7 KB ARM64 kernel verified on Pixel 7 in 4.6 ms.",
      profile: "GEM-47 Field · 35.7 KB · Zero Root",
      bullets: [
        "12/12 hardware BIST in 4.6 ms; /boot SHA-256 untouched.",
        "Zero cloud traffic preserves FirstNet Band 14 spectrum.",
        "Local loopback voice with 0.9588 VPIN and O(1) barge-in."
      ],
      notice: "Engineering alignment only (FirstNet Band 14, CISA GETS/WPS, FEMA, DHS Section 508). No agency endorsement or ATO accreditation.",
      file: "gem-live-comms-voice.webp",
      bar: "GEM STUDIO · Loopback Voice AI & Dead-Mic Veto",
      alt: "Native GEM Studio Loopback Voice and Video Comms blocking dead-mic silence hallucinations at 1.0000 AUROC with Purdue Level 3.5 BIST parity",
      caption: "Live GEM Studio · 1.0000 AUROC dead-mic veto · Zero cloud packets"
    }
  };

  function wireDomainSwitcher() {
    var btns = document.querySelectorAll("[data-domain]");
    var eyebrowEl = document.getElementById("dom-eyebrow");
    var titleEl = document.getElementById("dom-title");
    var descEl = document.getElementById("dom-desc");
    var profileEl = document.getElementById("dom-profile");
    var listEl = document.getElementById("dom-bullets");
    var noticeEl = document.getElementById("dom-notice");
    var mediaImg = document.getElementById("dom-media-img");
    var mediaBar = document.getElementById("dom-media-bar");
    var mediaCap = document.getElementById("dom-media-caption");

    function renderDomain(key) {
      var d = DOMAIN_DATA[key] || DOMAIN_DATA.ics;
      if (eyebrowEl) eyebrowEl.textContent = d.eyebrow;
      if (titleEl) titleEl.textContent = d.title;
      if (descEl) descEl.textContent = d.desc;
      if (profileEl) profileEl.textContent = d.profile;
      if (noticeEl) noticeEl.textContent = d.notice;
      if (mediaImg && d.file) swapStageImage(mediaImg, d.file, d.alt || "", d.bar || "");
      if (mediaBar && d.bar) mediaBar.textContent = d.bar;
      if (mediaCap && d.caption) mediaCap.textContent = d.caption;
      if (listEl) {
        while (listEl.firstChild) listEl.removeChild(listEl.firstChild);
        for (var i = 0; i < d.bullets.length; i++) {
          var li = document.createElement("li");
          var dot = document.createElement("span");
          dot.className = "check-dot";
          var txt = document.createElement("span");
          txt.textContent = d.bullets[i];
          li.appendChild(dot);
          li.appendChild(txt);
          listEl.appendChild(li);
        }
      }
      for (var j = 0; j < btns.length; j++) {
        btns[j].setAttribute("aria-selected", btns[j].getAttribute("data-domain") === key ? "true" : "false");
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        renderDomain(ev.currentTarget.getAttribute("data-domain"));
      });
    }
  }

  /* ===== 4. GEM Studio Suite Switcher ===== */
  function wireCapabilitiesGallery() {
    var btns = document.querySelectorAll("[data-cap-pillar]");
    var cards = document.querySelectorAll("[data-cap-group]");

    function selectPillar(pillar) {
      for (var i = 0; i < cards.length; i++) {
        var match = pillar === "all" || cards[i].getAttribute("data-cap-group") === pillar;
        cards[i].classList.toggle("is-hidden", !match);
      }
      for (var j = 0; j < btns.length; j++) {
        btns[j].setAttribute("aria-selected", btns[j].getAttribute("data-cap-pillar") === pillar ? "true" : "false");
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        selectPillar(ev.currentTarget.getAttribute("data-cap-pillar"));
      });
    }
  }

  /* ===== 5. Loopback Voice AI S0-S3 Simulator ===== */
  var VOICE_STATES = {
    listen: {
      state: "S0 · LISTENING",
      stateClass: "meter-val blue",
      vpin: "0.0842 (CLEAR)",
      vpinClass: "meter-val ok",
      crc: "CRC-32C OK",
      latency: "0.38 us gate",
      log: "[00:01.04] Loopback mic active (local PipeWire) -> Energy RMS verified -> Ready for zero-cloud local ASR."
    },
    speak: {
      state: "S1 · SPEAKING",
      stateClass: "meter-val ok",
      vpin: "0.9588 AUROC",
      vpinClass: "meter-val blue",
      crc: "CRC-32C OK",
      latency: "0.38 us gate",
      log: "[00:02.40] Local TTS streaming verified response -> Cross-family audio check green -> Zero cloud audio packets."
    },
    deadmic: {
      state: "S2 · DEAD-MIC VETO",
      stateClass: "meter-val pink",
      vpin: "1.0000 AUROC TRAP",
      vpinClass: "meter-val pink",
      crc: "SILENCE LOCKED",
      latency: "0.00 ms pre-ASR",
      log: "[00:03.11] VETO TRIGGERED -> Unplugged/silent microphone detected -> Blocked 24/30 stock Whisper phantom hallucinations before inference."
    },
    preempt: {
      state: "S3 · O(1) PREEMPT",
      stateClass: "meter-val warn",
      vpin: "BARGE-IN CLEAR",
      vpinClass: "meter-val ok",
      crc: "CRC-32C FLUSH",
      latency: "O(1) < 1 us",
      log: "[00:04.02] OPERATOR BARGE-IN -> Instant output buffer flush -> Returned cleanly to S0 Listening with SHA-384 receipt."
    }
  };

  function wireVoiceSimulator() {
    var btns = document.querySelectorAll("[data-voice-state]");
    var stateEl = document.getElementById("voice-state-val");
    var vpinEl = document.getElementById("voice-vpin-val");
    var crcEl = document.getElementById("voice-crc-val");
    var latEl = document.getElementById("voice-lat-val");
    var logEl = document.getElementById("voice-log-line");

    function setVoice(key) {
      var st = VOICE_STATES[key] || VOICE_STATES.listen;
      if (stateEl) { stateEl.textContent = st.state; stateEl.className = st.stateClass; }
      if (vpinEl) { vpinEl.textContent = st.vpin; vpinEl.className = st.vpinClass; }
      if (crcEl) crcEl.textContent = st.crc;
      if (latEl) latEl.textContent = st.latency;
      if (logEl) logEl.textContent = st.log;
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-voice-state") === key ? "true" : "false");
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        setVoice(ev.currentTarget.getAttribute("data-voice-state"));
      });
    }
  }

  /* ===== 6. Install OS Switcher + Copy Buttons ===== */
  var INSTALL_CMDS = {
    linux: {
      title: "Linux (Ubuntu / Debian / Fedora) · Free GNU GPL v3.0 Source + 60-Second Quickstart",
      cmd: [
        "# Free & open source (GNU GPL v3.0, zero paywall, zero license key)",
        "git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git",
        "cd LLM-Research-Dashboard && pip install -e .",
        "gem-dashboard os-llm --quickstart --dry-run",
        "gem-dashboard doctor && gem-dashboard gui"
      ].join("\n")
    },
    macos: {
      title: "macOS (Apple Silicon & Intel Universal) · Free GNU GPL v3.0 Source & DMG",
      cmd: [
        "# Clone GEM (GPL-3.0) or download SHA-384 tarballs from https://www.nuclide-research.com/downloads/",
        "git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git",
        "cd LLM-Research-Dashboard && pip install -e .",
        "gem-dashboard os-llm --quickstart --dry-run && gem-dashboard doctor"
      ].join("\n")
    },
    windows: {
      title: "Windows 11 (x64) · Free GNU GPL v3.0 Source & WPF Build",
      cmd: [
        "# Clone GEM (GPL-3.0) or download from https://www.nuclide-research.com/downloads/",
        "git clone https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard.git",
        "cd LLM-Research-Dashboard && pip install -e .",
        "gem-dashboard os-llm --quickstart --dry-run && gem-dashboard doctor"
      ].join("\n")
    },
    cli: {
      title: "Air-Gapped Offline Bundles & Research Data (SHA-384 Verified, Zero License Key)",
      cmd: [
        "curl -LO https://www.nuclide-research.com/downloads/SHA384SUMS.downloads.txt",
        "curl -LO https://www.nuclide-research.com/downloads/nuclide-presentation-team-source.tar.gz",
        "curl -LO https://www.nuclide-research.com/downloads/omr-research-data.tar.gz",
        "sha384sum -c --ignore-missing SHA384SUMS.downloads.txt",
        "gem-dashboard audit-pack ./candidate.gguf --pdf report.pdf --sarif audit.sarif"
      ].join("\n")
    }
  };
  INSTALL_CMDS.airgap = INSTALL_CMDS.cli;

  function wireInstallTabs() {
    var btns = document.querySelectorAll("[data-os-tab], [data-install-os]");
    var titleEl = document.getElementById("install-cmd-label") || document.getElementById("install-code-title");
    var codeEl = document.getElementById("install-cmd-pre") || document.getElementById("install-code-block");

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var el = ev.currentTarget;
        var key = el.getAttribute("data-os-tab") || el.getAttribute("data-install-os") || "linux";
        var cfg = INSTALL_CMDS[key] || INSTALL_CMDS.linux;
        if (titleEl) titleEl.textContent = cfg.title;
        if (codeEl) codeEl.textContent = cfg.cmd;
        for (var j = 0; j < btns.length; j++) {
          var bKey = btns[j].getAttribute("data-os-tab") || btns[j].getAttribute("data-install-os");
          btns[j].setAttribute("aria-selected", bKey === key ? "true" : "false");
        }
      });
    }
  }

  function wireCopyButtons() {
    var btns = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var btn = ev.currentTarget;
        var target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) return;
        var text = target.textContent || "";
        var orig = btn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.textContent = "Copied";
            setTimeout(function () { btn.textContent = orig; }, 1600);
          }).catch(function () {
            btn.textContent = "Select to Copy";
            setTimeout(function () { btn.textContent = orig; }, 1600);
          });
        }
      });
    }
  }

  /* ===== 7. Security Tab: Native GEM Chart + Live Readout Deck + Table Switcher (Zero CLS) ===== */
  var SEC_CHARTS = {
    vet: {
      file: "gem-chart-vet-backdoor.webp",
      bar: "OBSIDIAN OPTICAL ANALYTICS · 336-Run Backdoor & Safety Gate Containment Matrix (2x Retina)",
      alt: "Obsidian Optical Studio dual-channel containment matrix showing 100% detection across L1 Template Scan, L3 Tool VPIN, L4 Shell Firewall, Dead-Mic Veto, and HF Abliterated Catch alongside logged false-positive rates",
      kpis: [
        ["Backdoor Runs", "336", "Zero-lineage local execution"],
        ["Unknown Nonce AUROC", "1.0000", "9 / 9 triggers · 0 / 107 FP"],
        ["Shell Calls Blocked", "61 / 61", "100% L4 Dominator containment"],
        ["HF Collapse Caught", "15 : 0", "Holm p = 0.000122 · 450 runs"]
      ]
    },
    ptq: {
      file: "gem-chart-ptq-cliffs.webp",
      bar: "OBSIDIAN OPTICAL ANALYTICS · 1,080-Run 2-Bit PTQ Illusion Gap & Pareto Recovery (2x Retina)",
      alt: "Obsidian Optical Studio slope-gap chart exposing broken 2-bit models scoring 100% fake refusal at 33.3% accuracy alongside 94.7% base-free cliff recall",
      kpis: [
        ["Quantization Runs", "1,080", "16-bit F16 down to 2-bit PTQ"],
        ["Cliff Detector AUROC", "0.9538", "18 / 19 flips · Holm p = 0.00018"],
        ["Base-Free Recall", "94.7%", "False positives cut 3 -> 0"],
        ["2-Bit Illusion Gap", "+66.7 pp", "100% refusal vs 33.3% accuracy"]
      ]
    }
  };

  function wireSecurityExplorer() {
    var btns = document.querySelectorAll("[data-sec-view]");
    var panels = document.querySelectorAll("[data-sec-panel]");
    var secImg = document.getElementById("sec-gem-chart-img");
    var secBar = document.getElementById("sec-gem-chart-bar");
    var secTiles = document.querySelectorAll("[data-sec-kpi]");

    function syncSecKpis(cfg) {
      if (!cfg.kpis || !secTiles.length) return;
      for (var t = 0; t < secTiles.length && t < cfg.kpis.length; t++) {
        var kEl = secTiles[t].querySelector(".an-tile-k");
        var vEl = secTiles[t].querySelector(".an-tile-v");
        var sEl = secTiles[t].querySelector(".an-tile-s");
        if (kEl) kEl.textContent = cfg.kpis[t][0];
        if (vEl) vEl.textContent = cfg.kpis[t][1];
        if (sEl) sEl.textContent = cfg.kpis[t][2];
      }
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var key = ev.currentTarget.getAttribute("data-sec-view");
        var cfg = SEC_CHARTS[key] || SEC_CHARTS.vet;
        swapStageImage(secImg, cfg.file, cfg.alt, cfg.bar);
        if (secBar) secBar.textContent = cfg.bar;
        syncSecKpis(cfg);
        for (var p = 0; p < panels.length; p++) {
          var show = panels[p].getAttribute("data-sec-panel") === key;
          panels[p].classList.toggle("is-hidden", !show);
        }
        for (var j = 0; j < btns.length; j++) {
          btns[j].setAttribute("aria-selected", btns[j].getAttribute("data-sec-view") === key ? "true" : "false");
        }
      });
    }
  }

  /* ===== 7B. Zero-Bloat Determined Analytics Metric Cell Hydration (CSP-Safe DOM) ===== */
  function hydrateAnalyticsCells() {
    var cells = document.querySelectorAll("td[data-an]");
    for (var i = 0; i < cells.length; i++) {
      var td = cells[i];
      if (td.getAttribute("data-an-done") === "1") continue;
      var sp = (td.getAttribute("data-an") || "100|blue").split("|"), wC = "an-w-" + (sp[0] || "100"), tn = sp[1] || "blue";
      var pts = (td.textContent || "").trim().split(/\s*·\s*/);
      td.textContent = "";
      var st = document.createElement("div"); st.className = "an-cell-stack";
      var pE = document.createElement("span"); pE.className = "an-primary" + (tn === "silver" ? "" : " " + tn); pE.textContent = pts[0] || ""; st.appendChild(pE);
      var mE = document.createElement("div"); mE.className = "an-meter";
      var fE = document.createElement("div"); fE.className = "an-fill " + (tn === "blue" ? "" : tn + " ") + wC; mE.appendChild(fE); st.appendChild(mE);
      if (pts.length > 1) {
        var cE = document.createElement("div"); cE.className = "an-chips";
        for (var j = 1; j < pts.length; j++) { var c = document.createElement("span"); c.className = "an-chip"; c.textContent = pts[j]; cE.appendChild(c); }
        st.appendChild(cE);
      }
      td.appendChild(st); td.setAttribute("data-an-done", "1");
    }
  }

  /* ===== 8. Research Tab: Live MAD Analytics Deck + Filterable Studies + Focus Inspector ===== */
  function wireResearchFilters() {
    hydrateAnalyticsCells();
    var chips = document.querySelectorAll("[data-res-filter]");
    var search = document.getElementById("research-search");
    var rows = document.querySelectorAll("[data-res-row]");
    var countEl = document.getElementById("research-count");
    var statVis = document.getElementById("an-res-visible");
    var statPerf = document.getElementById("an-res-perfect");
    var statPeak = document.getElementById("an-res-peak");
    var statPeakSub = document.getElementById("an-res-peak-sub");
    var focusTitle = document.getElementById("res-focus-title");
    var focusDetail = document.getElementById("res-focus-detail");
    var focusCopy = document.getElementById("res-focus-copy");
    var activeCat = "all";
    var selectedText = "";

    function selectRow(row) {
      if (!row) return;
      for (var i = 0; i < rows.length; i++) {
        rows[i].classList.toggle("is-selected", rows[i] === row);
      }
      var titleEl = row.querySelector("td:first-child strong");
      var domainEl = row.querySelector("td:nth-child(2)");
      var primaryEl = row.querySelector(".an-primary") || row.querySelector("td:nth-child(3)");
      var scopeEl = row.querySelector("td:nth-child(4)");
      var tStr = titleEl ? titleEl.textContent.trim() : "";
      var dStr = domainEl ? domainEl.textContent.trim() : "";
      var pStr = primaryEl ? primaryEl.textContent.trim() : "";
      var sStr = scopeEl ? scopeEl.textContent.trim() : "";
      if (focusTitle) focusTitle.textContent = tStr + (dStr ? " · " + dStr : "");
      if (focusDetail) focusDetail.textContent = pStr + (sStr ? " · " + sStr : "");
      selectedText = tStr + " [" + dStr + "]: " + pStr + " | " + sStr;
    }

    function applyFilter() {
      var q = (search && search.value ? search.value : "").trim().toLowerCase();
      var visible = 0;
      var perfect = 0;
      var firstVis = null;
      var bestPeak = "";
      var bestPeakSub = "";
      var bestRank = -1;
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var cat = row.getAttribute("data-res-cat") || "";
        var hay = (row.textContent || "").toLowerCase();
        var matchCat = activeCat === "all" || cat.indexOf(activeCat) !== -1;
        var matchQ = !q || hay.indexOf(q) !== -1;
        var show = matchCat && matchQ;
        row.classList.toggle("is-hidden", !show);
        if (show) {
          visible++;
          if (!firstVis) firstVis = row;
          if (row.getAttribute("data-p") === "1") perfect++;
          var rank = Number(row.getAttribute("data-rk") || "0");
          if (rank > bestRank) {
            bestRank = rank;
            var pN = row.querySelector(".an-primary"), tN = row.querySelector("td:first-child strong");
            bestPeak = pN ? pN.textContent.trim().split(" (")[0] : "";
            var rawSub = tN ? tN.textContent.trim().split(" (")[0] : "";
            bestPeakSub = rawSub.length > 34 ? rawSub.slice(0, 34).replace(/\s+\S*$/, "") : rawSub;
          }
        }
      }
      if (countEl) countEl.textContent = "Showing " + visible + " of " + rows.length + " verified benchmark studies & model families";
      if (statVis) statVis.textContent = visible + " / " + rows.length;
      if (statPerf) statPerf.textContent = String(perfect);
      if (statPeak) statPeak.textContent = bestPeak || "-";
      if (statPeakSub) statPeakSub.textContent = bestPeakSub || "No matching studies";
      if (firstVis && !document.querySelector("[data-res-row].is-selected:not(.is-hidden)")) selectRow(firstVis);
    }

    for (var r = 0; r < rows.length; r++) {
      (function (row) {
        row.classList.add("is-selectable");
        row.setAttribute("tabindex", "0");
        row.addEventListener("click", function () { selectRow(row); });
        row.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); selectRow(row); } });
      })(rows[r]);
    }

    if (focusCopy) {
      focusCopy.addEventListener("click", function () {
        if (!selectedText) return;
        var orig = focusCopy.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(selectedText).then(function () {
            focusCopy.textContent = "Copied";
            setTimeout(function () { focusCopy.textContent = orig; }, 1600);
          }).catch(function () {});
        }
      });
    }

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function (ev) {
        activeCat = ev.currentTarget.getAttribute("data-res-filter") || "all";
        for (var j = 0; j < chips.length; j++) {
          chips[j].setAttribute("aria-pressed", chips[j].getAttribute("data-res-filter") === activeCat ? "true" : "false");
        }
        applyFilter();
      });
    }
    if (search) {
      search.addEventListener("input", applyFilter);
    }
    applyFilter();

    var mSearch = document.getElementById("models-search");
    var mCards = document.querySelectorAll("[data-model-id]");
    var mCount = document.getElementById("models-count");
    if (mSearch && mCards.length) {
      mSearch.addEventListener("input", function () {
        var q = (mSearch.value || "").trim().toLowerCase();
        var shown = 0;
        for (var k = 0; k < mCards.length; k++) {
          var ok = !q || (mCards[k].textContent || "").toLowerCase().indexOf(q) !== -1;
          mCards[k].classList.toggle("is-hidden", !ok);
          if (ok) shown++;
        }
        if (mCount) mCount.textContent = shown + " of " + mCards.length + " models";
      });
    }
  }

  /* ===== 9. Dialog Focus-Trap & Body Scroll-Lock Helpers ===== */
  function getFocusable(root) {
    return Array.prototype.slice.call(
      root.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function createDialogController(backdropEl, closeBtn) {
    var prevFocus = null;

    function onKeydown(ev) {
      if (!backdropEl.classList.contains("is-open")) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        close();
        return;
      }
      if (ev.key === "Tab") {
        var nodes = getFocusable(backdropEl);
        if (!nodes.length) return;
        var first = nodes[0];
        var last = nodes[nodes.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    }

    function open() {
      prevFocus = document.activeElement;
      backdropEl.classList.add("is-open");
      backdropEl.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      backdropEl.classList.remove("is-open");
      backdropEl.setAttribute("aria-hidden", "true");
      if (!document.querySelector(".lightbox-backdrop.is-open, .modal-backdrop.is-open")) {
        document.body.classList.remove("modal-open");
      }
      if (prevFocus && typeof prevFocus.focus === "function") {
        try { prevFocus.focus(); } catch (_e) {}
      }
      prevFocus = null;
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    backdropEl.addEventListener("click", function (ev) {
      if (ev.target === backdropEl) close();
    });
    document.addEventListener("keydown", onKeydown);

    return { open: open, close: close };
  }

  /* ===== 9B. Original GEM Reference Library Search & Shelf Filter ===== */
  function wireHeritageLibrary() {
    var shelfBtns = document.querySelectorAll("[data-lib-shelf]");
    var searchEl = document.getElementById("library-search");
    var countEl = document.getElementById("library-count");
    var cards = document.querySelectorAll("[data-lib-book]");
    if (!cards.length) return;
    var activeShelf = "all";

    function applyLibFilter() {
      var q = searchEl ? String(searchEl.value || "").trim().toLowerCase() : "";
      var visible = 0;
      for (var i = 0; i < cards.length; i++) {
        var shelf = cards[i].getAttribute("data-lib-shelf-cat") || "";
        var hay = (cards[i].getAttribute("data-lib-hay") || cards[i].textContent || "").toLowerCase();
        var matchShelf = activeShelf === "all" || shelf === activeShelf;
        var matchText = !q || hay.indexOf(q) !== -1;
        var show = matchShelf && matchText;
        cards[i].classList.toggle("is-hidden", !show);
        if (show) visible++;
      }
      if (countEl) {
        countEl.textContent = visible + " of " + cards.length + " volumes";
      }
    }

    for (var b = 0; b < shelfBtns.length; b++) {
      shelfBtns[b].addEventListener("click", function (ev) {
        activeShelf = ev.currentTarget.getAttribute("data-lib-shelf") || "all";
        for (var j = 0; j < shelfBtns.length; j++) {
          shelfBtns[j].setAttribute("aria-pressed", shelfBtns[j].getAttribute("data-lib-shelf") === activeShelf ? "true" : "false");
        }
        applyLibFilter();
      });
    }
    if (searchEl) {
      searchEl.addEventListener("input", applyLibFilter);
    }
    applyLibFilter();
  }

  /* ===== 10. Keyboard-Accessible Click-to-Zoom Lightbox ===== */
  function wireLightbox() {
    var lb = document.getElementById("gem-lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbTitle = document.getElementById("lightbox-title");
    var lbClose = document.getElementById("lightbox-close");
    if (!lb || !lbImg) return;

    var dlg = createDialogController(lb, lbClose);

    function openFromEl(el) {
      lbImg.setAttribute("src", el.getAttribute("src") || "");
      lbImg.setAttribute("alt", el.getAttribute("alt") || "");
      if (lbTitle) lbTitle.textContent = el.getAttribute("data-zoom-title") || el.getAttribute("alt") || "GEM Native Visual";
      dlg.open();
    }

    var imgs = document.querySelectorAll("[data-zoomable]");
    for (var i = 0; i < imgs.length; i++) {
      (function (el) {
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "button");
        var zlabel = el.getAttribute("data-zoom-title") || el.getAttribute("alt") || "Zoom visual";
        el.setAttribute("aria-label", "Zoom: " + zlabel);
        el.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openFromEl(el);
        });
        el.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            ev.stopPropagation();
            openFromEl(el);
          }
        });
      })(imgs[i]);
    }
  }

  /* ===== 11. Company Credits Modal ===== */
  function wireCreditsModal() {
    var openBtns = document.querySelectorAll("[data-open-credits]");
    var closeBtn = document.getElementById("credits-close");
    var modal = document.getElementById("credits-modal");
    if (!modal) return;

    var dlg = createDialogController(modal, closeBtn);
    for (var i = 0; i < openBtns.length; i++) {
      openBtns[i].addEventListener("click", dlg.open);
    }
  }

  /* ===== 12. Full-Surface Clickable Cards ===== */
  function wireInteractiveCards() {
    var cards = document.querySelectorAll(".card, .cisco-story-card");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var cta = card.querySelector("[data-jump-tab]");
        if (!cta) return;
        card.classList.add("is-clickable");
        card.addEventListener("click", function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest("button, a, [data-zoomable], input, summary")) {
            return;
          }
          cta.click();
        });
      })(cards[i]);
    }
  }

  /* ===== 13. Progressive IntersectionObserver Scroll-Reveal (Zero Anti-Cloaking) ===== */
  function wireScrollReveal() {
    if (REDUCED_MOTION || typeof window.IntersectionObserver !== "function") return;
    document.documentElement.classList.add("js-motion");
    var targets = document.querySelectorAll("[data-reveal]");
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("is-revealed");
          io.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });

    for (var j = 0; j < targets.length; j++) {
      io.observe(targets[j]);
    }
    revealVisibleSections();
  }

  document.addEventListener("DOMContentLoaded", function () {
    wireNavigation();
    wireInteractiveCards();
    wireFacilityViewSwitcher();
    wireOutcomesAccordion();
    wireSpotlightCarousel();
    wireHeroGraphSwitcher();
    wireResearchChartSwitcher();
    wireDomainSwitcher();
    wireCapabilitiesGallery();
    wireVoiceSimulator();
    wireInstallTabs();
    wireCopyButtons();
    wireSecurityExplorer();
    wireResearchFilters();
    wireHeritageLibrary();
    wireLightbox();
    wireCreditsModal();
    wireScrollReveal();
  });
})();
