/* Nuclide Research ||| - GEM-47 Production Interactive Runtime (v62 · Adapt · Advance · Surpass)
 * Zero external dependencies, zero browser storage, strict CSP safe (zero inline handlers or style mutations).
 */
(function () {
  "use strict";

  var VALID_TABS = ["home", "appliances", "studio", "security", "research"];
  var MEDIA_CACHE_VER = "20261228a";

  /* Resolve local relative path OR first-party Cloudflare edge /media/screenshots/ base automatically */
  function getMediaBase() {
    var probe = document.getElementById("hero-gem-chart-img");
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

  /* ===== 2. Hero Native GEM Graph Gallery Switcher (100% Rendered Inside GEM) ===== */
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
      eyebrow: "ICS / SCADA Industrial Control · Purdue Level 3.5 DMZ",
      title: "Read-only substation, water, and plant sensor feeds with zero PLC write path",
      desc: "GEM-47 Core sits behind a one-way network tap or historian mirror. Operators query local maintenance manuals, fault logs, and sensor anomalies while the 47.8 KB GEM Core-47 kernel enforces hardware isolation and zero outbound actuation.",
      profile: "GEM-47 Core (x86 DIN-Rail / 1U Rack · C47 47.8 KB · 0 B Heap · 12/12 BIST)",
      bullets: [
        "Strict physical and software read-only boundary: zero Modbus, DNP3, or OPC-UA write authority.",
        "0.38 us command verification stops runaway loops and dead-sensor hallucinations before operator display.",
        "Engineered for operational alignment with NIST SP 800-82 Rev. 3, IEC 62443, and NERC CIP workflows.",
        "Boots directly from air-gapped USB, El Torito ISO (1.8 MiB), or ELF with SHA-384 verification cards."
      ],
      notice: "Engineering alignment only: references to NIST SP 800-82 Rev. 3, IEC 62443, and NERC CIP do not imply formal certification or agency endorsement. Zero PLC actuation authority.",
      file: "gem-dual-layer-inspector.webp",
      bar: "GEM WORKBENCH · Live 14-Model Loop Preemption & Distributional Simplex",
      alt: "Native GEM Workbench inspecting 14 local cross-family models with live LOOP PREEMPTED spiral guard and Output Distribution Simplex bars",
      caption: "Figure 3 · Native GEM Workbench enforcing 0.38 us loop preemption and cross-family consensus with zero PLC write path."
    },
    medical: {
      eyebrow: "Medical Equipment & Hospital Biomedical OT · Read-Only Non-Clinical",
      title: "Air-gapped biomedical equipment advisory with zero cloud PHI egress",
      desc: "GEM-47 Bio runs strictly inside hospital biomedical engineering and lab enclaves. It blocks blank-scan and dead-sensor hallucinations pre-inference and never transmits hospital records, logs, or equipment data to any cloud.",
      profile: "GEM-47 Bio (x86 Biomedical Cart / Enclave · C47 47.8 KB · 0 Cloud Egress)",
      bullets: [
        "100% air-gapped processing: zero internet requirement, zero API keys, zero cloud PHI transmission.",
        "Dead-sensor, dead-microphone (1.0000 AUROC), and blank-scan hallucination veto enforced before output.",
        "Aligned with IEC 81001-5-1, FDA Section 524B cybersecurity principles, and HIPAA air-gap isolation.",
        "Supports up to 12 local models on 16 GB RAM with 0 disk swap for offline equipment manuals and QA logs."
      ],
      notice: "Strict Non-Clinical Scope: GEM-47 Bio is NOT a medical device (SaMD), NOT FDA-cleared for clinical diagnosis or patient treatment, and holds zero write or actuation authority over patient-connected devices (advisory_only=True; clinical_action_authorized=False; cure_claim=False).",
      file: "gem-three-column.webp",
      bar: "GEM WORKBENCH · Air-Gapped Local Verification & Early Exit Commit",
      alt: "Native GEM Workbench verifying local open-weight models with Early Exit Commit and Output Distribution Simplex with zero cloud PHI egress",
      caption: "Figure 3 · Native GEM Workbench auditing local open-weight models with 0 cloud PHI egress and verified early exit."
    },
    federal: {
      eyebrow: "Federal Band 14 & Field Operations · ARM64 Handheld + USB",
      title: "Zero-uplink-drain tactical AI for FirstNet Band 14 and field emergency teams",
      desc: "GEM-47 Field deploys the 35.7 KB GEM Core-47 ARM64 safety kernel onto unmodified Android hardware (verified on Google Pixel 7 Tensor G2 in 4.6 ms without root), preserving scarce Band 14 spectrum for mission voice and field links.",
      profile: "GEM-47 Field (ARM64 Pixel 7 Tensor G2 · Core-47 35.7 KB · 4.6 ms · Zero Root)",
      bullets: [
        "Runs 12/12 hardware self-tests in 4.6 ms (23 ms across 5 runs) on physical Pixel 7 with /boot SHA-256 untouched.",
        "Zero cloud traffic preserves AT&T FirstNet Band 14 bandwidth during disasters and degraded-link deployments.",
        "Engineered for operational alignment with CISA GETS/WPS, InfraGard, CISA Cyber Hygiene, ITDRC, FEMA, and DHS Section 508.",
        "Pairs with local loopback voice AI featuring 0.9588 Audio VPIN and O(1) instant operator barge-in."
      ],
      notice: "Engineering alignment only: references to AT&T FirstNet Band 14, CISA GETS/WPS, CISA Cyber Hygiene, ITDRC, FEMA, and DHS Section 508 do not imply agency endorsement, affiliation, or formal FedRAMP/ATO accreditation.",
      file: "gem-live-comms-voice.webp",
      bar: "GEM STUDIO · Loopback Voice AI, Dead-Mic Veto & Band 14 Barge-In",
      alt: "Native GEM Studio Loopback Voice and Video Comms blocking dead-mic silence hallucinations at 1.0000 AUROC with Purdue Level 3.5 BIST parity",
      caption: "Figure 3 · Native GEM Studio loopback voice console blocking dead-mic hallucinations pre-inference with zero cloud traffic."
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
          li.textContent = d.bullets[i];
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

  /* ===== 4. GEM Studio: All Capabilities Suite Switcher (16 Native Captures) ===== */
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
