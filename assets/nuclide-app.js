/* Nuclide Research ||| - GEM-47 Production Interactive Runtime (v62 · Adapt · Advance · Surpass)
 * Zero external dependencies, zero browser storage, strict CSP safe (zero inline handlers or style mutations).
 */
(function () {
  "use strict";

  var VALID_TABS = ["home", "appliances", "studio", "security", "research"];
  var MEDIA_CACHE_VER = "20261229a";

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

  /* ===== 1. Primary 5-Tab Navigation ===== */
  function normalizeTab(raw) {
    var key = String(raw || "").replace(/^#/, "").trim().toLowerCase();
    if (key === "gem-47" || key === "gem47" || key === "core47") return "appliances";
    if (key === "gem" || key === "workspace" || key === "install" || key === "bicameral") return "studio";
    if (key === "vet" || key === "ptq" || key === "sec-gem-security") return "security";
    if (key === "benchmarks" || key === "ledger" || key === "papers" || key === "overview") return "research";
    return VALID_TABS.indexOf(key) !== -1 ? key : "";
  }

  function activateTab(tabId, scrollTop) {
    var resolved = normalizeTab(tabId) || "home";

    var panels = document.querySelectorAll(".tab-panel");
    for (var i = 0; i < panels.length; i++) {
      var active = panels[i].getAttribute("data-panel") === resolved;
      panels[i].classList.toggle("is-active", active);
      panels[i].hidden = !active;
    }

    var navBtns = document.querySelectorAll("[data-tab]");
    for (var j = 0; j < navBtns.length; j++) {
      var isSel = navBtns[j].getAttribute("data-tab") === resolved;
      navBtns[j].setAttribute("aria-selected", isSel ? "true" : "false");
    }

    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", "#" + resolved);
      } catch (_e) {}
    }

    if (scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function wireNavigation() {
    var triggers = document.querySelectorAll("[data-tab], [data-jump-tab]");
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener("click", function (ev) {
        var el = ev.currentTarget;
        var targetTab = el.getAttribute("data-tab") || el.getAttribute("data-jump-tab");
        var jumpSection = el.getAttribute("data-jump-section");
        if (!targetTab) return;
        activateTab(targetTab, !jumpSection);
        if (jumpSection) {
          var node = document.getElementById(jumpSection);
          if (node) {
            setTimeout(function () {
              node.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 40);
          }
        }
      });
    }

    var tablist = document.querySelector(".nav-tabs");
    if (tablist) {
      tablist.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        var btns = Array.prototype.slice.call(tablist.querySelectorAll(".nav-tab"));
        var cur = btns.indexOf(document.activeElement);
        if (cur === -1) return;
        ev.preventDefault();
        var next = ev.key === "ArrowRight" ? (cur + 1) % btns.length : (cur - 1 + btns.length) % btns.length;
        btns[next].focus();
        activateTab(btns[next].getAttribute("data-tab"), true);
      });
    }

    var initialTab = normalizeTab(document.documentElement.getAttribute("data-initial-tab")) || "home";
    var hashTab = normalizeTab(window.location.hash);
    var qTab = "";
    try {
      var params = new URLSearchParams(window.location.search || "");
      qTab = normalizeTab(params.get("tab") || "");
    } catch (_e) {}

    activateTab(hashTab || qTab || initialTab, false);
  }

  /* ===== 2A. Front-Page GEM Research Facility Stage Switcher (Solo Facility <-> 50/50 AI + Human + Lume) ===== */
  var FACILITY_VIEWS = {
    home: {
      file: "gem-facility-home.webp",
      alt: "GEM Research Facility home screen showing Nuclide Research ||| masthead, Inspect, Operate, and Secure quick-launch zones, and bottom instrument dock",
      bar: "Nuclide Research ||| · GEM Research Facility · Inspect · Operate · Secure",
      sub: "One shared dark desktop where you and your AI inspect live model traces, browse with hidden-DOM taint X-Ray, run 12 local models, and speak over Lume voice.",
      caption: "Figure 1 · GEM Research Facility home screen uniting Inspect, Operate, and Secure instruments over one SHA-384 bus."
    },
    split: {
      file: "gem-facility-ai-human-split.webp",
      alt: "GEM Research Facility 50/50 shared screen with Antigravity CLI and Lume voice controls on the left beside Nuclide Research ||| Inspect, Operate, and Secure instruments on the right",
      bar: "Nuclide Research ||| · 50/50 Shared UI · Antigravity CLI + Lume Voice + GEM Research Facility",
      sub: "Side-by-side collaboration: your AI agent and Lume voice bar work on the left while you share the exact same Inspect, Operate, and Secure instruments on the right.",
      caption: "Figure 1 · Live 50/50 Human + AI view pairing Antigravity CLI and Lume voice readout beside the GEM Research Facility."
    }
  };

  function wireFacilityViewSwitcher() {
    var btns = document.querySelectorAll("[data-facility-view]");
    var quickTriggers = document.querySelectorAll("[data-set-facility-view]");
    var img = document.getElementById("hero-facility-img");
    var bar = document.getElementById("hero-facility-bar");
    var sub = document.getElementById("facility-stage-sub");
    var cap = document.getElementById("hero-facility-caption");
    var stage = document.getElementById("home-facility-stage");

    function setFacilityView(key) {
      var resolved = FACILITY_VIEWS[key] ? key : "home";
      var cfg = FACILITY_VIEWS[resolved];
      if (img) {
        img.setAttribute("src", mediaUrl(cfg.file));
        img.setAttribute("alt", cfg.alt);
        img.setAttribute("data-zoom-title", cfg.bar);
      }
      if (bar) bar.textContent = cfg.bar;
      if (sub) sub.textContent = cfg.sub;
      if (cap) cap.textContent = cfg.caption;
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
          stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }
  }

  /* ===== 2B. GEM-47 Tab Native GEM Graph Gallery Switcher (100% Rendered Inside GEM) ===== */
  var HERO_CHARTS = {
    zoom: {
      file: "gem-chart-core47-zoom.webp",
      alt: "GEM Graph Gallery horizontal bar chart showing Core-47 ARM64 (35.7 KB) and Core-47 x86 (47.8 KB) fitting inside Commodore 64 64 KB RAM with 28.3 KB and 16.2 KB spare",
      bar: "MADE IN GEM · GEM Graph Gallery (PyCairo) · Core-47 Under-64 KB Spare Headroom",
      sub: "Blue shows static kernel size (35.7 KB ARM64 / 47.8 KB x86); Pink shows the 28.3 KB and 16.2 KB left over inside a Commodore 64's 64 KB RAM for a C64 program."
    },
    log: {
      file: "gem-chart-core47-log.webp",
      alt: "GEM Graph Gallery Log10 scale chart comparing Core-47 ARM64 and Core-47 x86 against Commodore 64 RAM and a 4,000 MB typical AI container stack",
      bar: "MADE IN GEM · GEM Graph Gallery (PyCairo) · Log10 Scale (83,682x Smaller Than Typical Stack)",
      sub: "Log10(KB) comparison rendered directly inside GEM Graph Gallery: Core-47 x86 (47.8 KB) is 83,682x smaller than a typical 4,000 MB AI runtime."
    },
    brief: {
      file: "gem-wordchart-core47-brief.webp",
      alt: "GEM WordChart Studio split executive brief and live graph summarizing GEM-47 Core-47 hardware specifications",
      bar: "MADE IN GEM · GEM WordChart Studio (Split Brief + Live Graph) · GEM-47 Executive Card",
      sub: "Rendered natively by GEM WordChart Studio combining SHA-384 sealed hardware specifications alongside GEM's live Enhanced 3D graph."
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
        if (img) {
          img.setAttribute("src", mediaUrl(cfg.file));
          img.setAttribute("alt", cfg.alt);
          img.setAttribute("data-zoom-title", cfg.bar);
        }
        if (bar) bar.textContent = cfg.bar;
        if (sub) sub.textContent = cfg.sub;
        for (var j = 0; j < btns.length; j++) {
          btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-hero-chart") === key ? "true" : "false");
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
      if (mediaImg && d.file) {
        mediaImg.setAttribute("src", mediaUrl(d.file));
        mediaImg.setAttribute("alt", d.alt || "");
        mediaImg.setAttribute("data-zoom-title", d.bar || "");
      }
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

  /* ===== 4. GEM Studio & Home Visual Atlas Suite Switchers ===== */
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

    var atlasBtns = document.querySelectorAll("[data-atlas-filter]");
    var atlasCards = document.querySelectorAll("[data-atlas-group]");
    function selectAtlas(group) {
      for (var k = 0; k < atlasCards.length; k++) {
        var show = group === "all" || atlasCards[k].getAttribute("data-atlas-group") === group;
        atlasCards[k].classList.toggle("is-hidden", !show);
      }
      for (var m = 0; m < atlasBtns.length; m++) {
        atlasBtns[m].setAttribute("aria-selected", atlasBtns[m].getAttribute("data-atlas-filter") === group ? "true" : "false");
      }
    }
    for (var a = 0; a < atlasBtns.length; a++) {
      atlasBtns[a].addEventListener("click", function (ev) {
        selectAtlas(ev.currentTarget.getAttribute("data-atlas-filter"));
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
      title: "Linux (Ubuntu / Debian / Fedora) · Licensed Wheel + Offline Ed25519 .lic",
      cmd: "# Download your licensed bundle from https://buy.nuclide-research.com\nsha384sum -c SHA384SUMS.bundle.txt\npip install ./gem_dashboard-*.whl\ngem-dashboard license install ./gem_pro.lic && gem-dashboard doctor && gem-dashboard gui"
    },
    macos: {
      title: "macOS (Apple Silicon & Intel Universal) · Signed Native Swift DMG",
      cmd: "# Download GEM-macOS-Universal.dmg from https://buy.nuclide-research.com\nshasum -a 384 -c SHA384SUMS.bundle.txt\nopen ./GEM-macOS-Universal.dmg\ngem-dashboard license install ./gem_pro.lic && gem-dashboard doctor"
    },
    windows: {
      title: "Windows 11 (x64) · Signed Native .NET 8 WPF Installer",
      cmd: "# Download GEM-Setup-Windows-x64.exe from https://buy.nuclide-research.com\nGet-FileHash .\\GEM-Setup-Windows-x64.exe -Algorithm SHA384\n.\\GEM-Setup-Windows-x64.exe\ngem-dashboard license install .\\gem_pro.lic"
    },
    cli: {
      title: "Air-Gapped USB / GEM-47 Appliance Stage (Zero Network)",
      cmd: "sha384sum -c SHA384SUMS.bundle.txt\ngem-dashboard license install ./license/gem_pro.lic\ngem-dashboard pro-pack install ./pro_packs/gem-pro-security.gempack\ngem-dashboard audit-pack ./candidate.gguf --pdf report.pdf --sarif audit.sarif"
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

  /* ===== 7. Security Tab: Native GEM Chart + Table Switcher ===== */
  var SEC_CHARTS = {
    vet: {
      file: "gem-chart-vet-backdoor.webp",
      bar: "MADE IN GEM · GEM Graph Gallery · 336-Run Backdoor & Safety Gate Scorecard",
      alt: "GEM Graph Gallery 3D vertical bar chart showing 100% detection across L1 Template Scan, L3 Tool VPIN, L4 Shell Firewall, HF Abliterated, and Dead-Mic Veto"
    },
    ptq: {
      file: "gem-chart-ptq-cliffs.webp",
      bar: "MADE IN GEM · GEM Graph Gallery · 1,080-Run 2-Bit PTQ Cliff Exposure",
      alt: "GEM Graph Gallery Line and Bar chart exposing broken 2-bit models scoring 100% fake refusal at 33.3% accuracy alongside 94.7% base-free cliff recall"
    }
  };

  function wireSecurityExplorer() {
    var btns = document.querySelectorAll("[data-sec-view]");
    var panels = document.querySelectorAll("[data-sec-panel]");
    var secImg = document.getElementById("sec-gem-chart-img");
    var secBar = document.getElementById("sec-gem-chart-bar");

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (ev) {
        var key = ev.currentTarget.getAttribute("data-sec-view");
        var cfg = SEC_CHARTS[key] || SEC_CHARTS.vet;
        if (secImg) {
          secImg.setAttribute("src", mediaUrl(cfg.file));
          secImg.setAttribute("alt", cfg.alt);
          secImg.setAttribute("data-zoom-title", cfg.bar);
        }
        if (secBar) secBar.textContent = cfg.bar;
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

  /* ===== 8. Research Tab: Filterable Studies + 62-Model Registry Search ===== */
  function wireResearchFilters() {
    var chips = document.querySelectorAll("[data-res-filter]");
    var search = document.getElementById("research-search");
    var rows = document.querySelectorAll("[data-res-row]");
    var countEl = document.getElementById("research-count");
    var activeCat = "all";

    function applyFilter() {
      var q = (search && search.value ? search.value : "").trim().toLowerCase();
      var visible = 0;
      for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var cat = row.getAttribute("data-res-cat") || "";
        var hay = (row.textContent || "").toLowerCase();
        var matchCat = activeCat === "all" || cat.indexOf(activeCat) !== -1;
        var matchQ = !q || hay.indexOf(q) !== -1;
        var show = matchCat && matchQ;
        row.classList.toggle("is-hidden", !show);
        if (show) visible++;
      }
      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + rows.length + " verified benchmark studies & model families";
      }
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

  /* ===== 9. Click-to-Zoom Lightbox for Every Native GEM Visual ===== */
  function wireLightbox() {
    var lb = document.getElementById("gem-lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbTitle = document.getElementById("lightbox-title");
    var lbClose = document.getElementById("lightbox-close");
    if (!lb || !lbImg) return;

    function openLb(src, alt, title) {
      lbImg.setAttribute("src", src);
      lbImg.setAttribute("alt", alt || "");
      if (lbTitle) lbTitle.textContent = title || alt || "GEM Native Visual";
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      if (lbClose) lbClose.focus();
    }
    function closeLb() {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
    }

    var imgs = document.querySelectorAll("[data-zoomable]");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].addEventListener("click", function (ev) {
        ev.stopPropagation();
        var el = ev.currentTarget;
        openLb(el.getAttribute("src"), el.getAttribute("alt"), el.getAttribute("data-zoom-title"));
      });
    }
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) closeLb();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && lb.classList.contains("is-open")) closeLb();
    });
  }

  /* ===== 10. Company Credits Modal ===== */
  function wireCreditsModal() {
    var openBtns = document.querySelectorAll("[data-open-credits]");
    var closeBtn = document.getElementById("credits-close");
    var modal = document.getElementById("credits-modal");
    if (!modal) return;

    function openModal() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    }
    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    for (var i = 0; i < openBtns.length; i++) {
      openBtns[i].addEventListener("click", openModal);
    }
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ===== 11. Full-Surface Clickable Cards (Product & Mission Cards) ===== */
  function wireInteractiveCards() {
    var cards = document.querySelectorAll(".card");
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

  document.addEventListener("DOMContentLoaded", function () {
    wireNavigation();
    wireInteractiveCards();
    wireFacilityViewSwitcher();
    wireHeroGraphSwitcher();
    wireDomainSwitcher();
    wireCapabilitiesGallery();
    wireVoiceSimulator();
    wireInstallTabs();
    wireCopyButtons();
    wireSecurityExplorer();
    wireResearchFilters();
    wireLightbox();
    wireCreditsModal();
  });
})();
