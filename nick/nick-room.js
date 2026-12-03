/* ==========================================================================
   nuclide-research.com/nick/nick-room.js
   Nick's Room | Filterable Portfolio Workbench, Workstation CAD Kit (8/13),
   Brave MV3 Browser Pilot Toggle & 9-Script CLI Launcher Suite
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var ROOM_MOODS = [
    { id: "ocean", label: "Deep Ocean Teal", theme: "nocturnal" },
    { id: "ruby", label: "Ruby Night", theme: "nocturnal" },
    { id: "starlight", label: "Brass Starlight", theme: "nocturnal" },
    { id: "vellum", label: "Daylight Vellum", theme: "vellum" }
  ];

  var WORKBENCH_ITEMS = [
    {
      cat: "cve",
      code: "CVE-2025-4364 · CISA ICSA-25-140-11",
      badge: "ICS RCE",
      title: "Coordinated Industrial Control System Advisory",
      desc: "Disclosed remote code execution vulnerability in industrial control infrastructure coordinated through CISA ICS-CERT advisory ICSA-25-140-11.",
      href: "https://medium.com/@zellkernel",
      cta: "Read @zellkernel Disclosures"
    },
    {
      cat: "cve",
      code: "CVE-2026-76420 · 76412 · 76413",
      badge: "CVSS 9.0 CRITICAL",
      title: "Enterprise Firewall Management Chain & SSO Token Forgery",
      desc: "Three coordinated enterprise firewall advisories: CVE-2026-76420 (CVSS 9.0 Critical peer impersonation), CVE-2026-76412 (8.5 High privilege escalation), and CVE-2026-76413 (8.5 High SSO token forgery).",
      href: "../portfolio/index.html#portfolio",
      cta: "Inspect Full CVE Ledger"
    },
    {
      cat: "cve",
      code: "CVE-2026-76447 · VRP DISCLOSURES",
      badge: "SOLO CREDIT · AI / CLOUD VRP",
      title: "Identity OCSP Auth Bypass & Frontier AI VRP Reports",
      desc: "Solo-credit CVE-2026-76447 (5.3 Medium identity appliance OCSP authentication bypass), paired with accepted vulnerability reports across Anthropic (Claude 4.6/4.7), Amazon (RXVM), and Google VRP.",
      href: "../portfolio/index.html#links",
      cta: "View Public Profiles & Write-Ups"
    },
    {
      cat: "isa",
      code: "13 AUDITS · 8 CPU ARCHITECTURES",
      badge: "172 LOONGARCH64 FINDINGS",
      title: "Cross-ISA Firmware & Compiler Root-Cause Audits",
      desc: "Completed 13 cross-architecture firmware and kernel engagements spanning LoongArch64 (172 findings including GCC compiler bug root-cause isolation), ARM64, PPC32/64, RISC-V rv32gc, x86-64, Java, and Windows WDM.",
      href: "../ablation/index.html#documentation",
      cta: "Browse 620 Ablation Docs"
    },
    {
      cat: "isa",
      code: "ABLATION v3.0.0 · CRYPTOGATE · BARE",
      badge: "37+ ISAs · 140/140 PYTEST",
      title: "Static Reverse Engineering & Pure-Stdlib Scanners",
      desc: "343 analyzers, 102 domain modules, ISO 26262 TCL3 control matrix (32/32), NuClide CryptoGate (140/140 pytest, CNSA 2.0 CBOM + SARIF), aimap AI infra scanner, and BARE behavioral adversarial RE engine.",
      href: "../crypto-lab/index.html",
      cta: "Open Browser Crypto Lab"
    },
    {
      cat: "cad",
      code: "zoe-workstation-cad",
      badge: "8 SCAD · 13 WATERTIGHT STLs",
      title: "Tri-Screen Clamshell Workstation Mechanical Kit",
      desc: "Eight parametric OpenSCAD modules (01_biomimetic_twistlock through 08_folding_battery_base) compiled into 13 manifold-verified watertight STL parts (zero open edges, zero non-manifold edges).",
      href: "#workstation-cad",
      cta: "Inspect All 8 CAD Modules"
    },
    {
      cat: "cad",
      code: "zoe-browser-extension · 127.0.0.1:8781",
      badge: "BRAVE MV3 · A_tau(p) PILOT",
      title: "Loopback-Only Native Browser Pilot",
      desc: "Zero external dependencies and zero cloud tokens. Loopback-only HTTP relay on 127.0.0.1:8781 with 256-bit bearer token, anti-CAPTCHA and password/OTP abstention, A_tau(p) disambiguation (tau=0.08), and Ruby=Live / Teal=Paused stop switch.",
      href: "#workstation-cad",
      cta: "Test Pilot Gate Below"
    },
    {
      cat: "cli",
      code: "9 STANDALONE LAUNCHERS",
      badge: "UEFI · PIXEL 7 · ACOUSTIC",
      title: "Workstation CLI Orchestration Suite",
      desc: "Nine single-command scripts: zoe-os, zoe-phone, zoe-ablation-pixel, zoe-wake, zoe-ears-mouth-sign, zoe-browser, zoe-frontier, zoe-beta-check, and zoe-backup.",
      href: "#cli-suite",
      cta: "Inspect All 9 CLI Scripts"
    },
    {
      cat: "math",
      code: "A(S) · A_tau(p) · K_phi(p)",
      badge: "21 SYMPY THEOREMS",
      title: "Kloster Autonomy Equation & Operational Metacognition",
      desc: "Originated March 6, 2026 in exploration with Claude (KLOSTER_AUTONOMY_EQUATION_MARCH_2026.md). Cuts live Qwen2.5-0.5B error from 56.7% to 30.0% at 50% coverage with 0/200 null false alarms across 21 SymPy-proved theorems.",
      href: "../partner/index.html",
      cta: "Inspect 21 Theorems & Papers"
    },
    {
      cat: "math",
      code: "THEOREM 15 · ZOESAFETYNET",
      badge: "MODEL TRAINING · NON-AFFILIATED",
      title: "9-Sister Anti-Echo-Chamber & Fail-Closed Containment",
      desc: "Theorem 15 diverse Brier calibration paired with ZoeSafetyNet (NFKD homoglyph filter, untrusted binary fencing, zero-leak DLP, shell=False, SHA-384 Merkle receipts). Not employed by Anthropic.",
      href: "#anthropic-claude",
      cta: "Read Model Training Case"
    }
  ];

  var CAD_MODULES = [
    {
      id: "01",
      file: "01_biomimetic_twistlock.scad",
      title: "01 · Biomimetic Twist-Lock Coupler",
      stls: ["01_twistlock_puck_male.stl (73.1 x 73.1 x 17.0 mm, 1,884 tris)", "02_twistlock_receiver_female.stl (82.0 x 82.0 x 14.5 mm, 3,004 tris)"],
      notes: "72 mm OD 3-lug helical bayonet flange + 82 mm OD female dock with 4x M4 bosses at 83.0 mm PCD and 18 mm coaxial pass-through bore. Watertight manifold verified."
    },
    {
      id: "02",
      file: "02_penclicker_thrust_cam.scad",
      title: "02 · Pen-Clicker Latching Thrust Cam",
      stls: ["03_penclicker_barrel.stl (42.0 x 24.0 x 56.0 mm, 2,520 tris)", "04_penclicker_plunger_crown.stl (19.8 x 19.8 x 26.45 mm, 1,168 tris)", "05_penclicker_indexing_rotor.stl (19.7 x 19.7 x 35.6 mm, 1,104 tris)"],
      notes: "24 mm OD slotted barrel with 33.0 mm M3 ear span, 4-tooth 45-degree sawtooth plunger driver, and 45-deg/click indexing cam with 7.4 mm spring-guide stem."
    },
    {
      id: "03",
      file: "03_telescoping_stand_v0.scad",
      title: "03 · 3-Stage Telescoping Mast & Base Nest",
      stls: ["06_telescoping_mast_and_base.stl (140.0 x 143.8 x 72.0 mm, 1,620 tris)"],
      notes: "Stage-3 D-flat anti-rotation tube (19.6 mm OD / 17.2 mm flat-to-flat) nesting cleanly into a 40 mm base channel."
    },
    {
      id: "04",
      file: "04_center_oled_cradle.scad",
      title: "04 · Center OLED Chassis Cradle",
      stls: ["07_center_oled_chassis_cradle.stl (168.0 x 126.0 x 31.1 mm benchtop / 328 x 252 mm 1:1 ref, 4,472 tris)"],
      notes: "Scalloped 82 mm Twist-Lock pad at origin, 33 mm Pen-Clicker M3 counterbore mount, 20 x 17.6 mm D-flat mast yoke, 32 mm M3 hinge cleats, and dual N52 closed-retention bezel pockets."
    },
    {
      id: "05",
      file: "05_armored_wing_doors.scad",
      title: "05 · Armored Wing Doors (Left & Right)",
      stls: ["08_armored_wing_door_left.stl (83.0 x 126.0 x 11.4 mm, 1,048 tris)", "09_armored_wing_door_right.stl (83.0 x 126.0 x 11.4 mm, 1,048 tris)"],
      notes: "Symmetric tri-screen folding wing doors (1.0 mm center seam allowance, 163 x 252 mm 1:1 reference) with 32 mm M3 hinge tabs, N52 alignment magnets, and top-inner latch catches."
    },
    {
      id: "06",
      file: "06_magnetic_detent_wing_hinges.scad",
      title: "06 · 15/25-Deg Magnetic Detent Wing Hinges",
      stls: ["10_wing_hinge_15_25_detent_left.stl (85.57 x 64.0 x 38.0 mm, 1,956 tris)", "11_wing_hinge_15_25_detent_right.stl (85.57 x 64.0 x 38.0 mm, 1,956 tris)"],
      notes: "Coaxial Z-split stator/rotor hinge with 7.0 mm ID hollow flex cable barrel, dual-track opposing N52 detent seats (0 / 15 / 25 deg), continuous 0..180 deg fold, and V-ridge alignment stops."
    },
    {
      id: "07",
      file: "07_rear_compute_blade.scad",
      title: "07 · Rear Compute Blade Enclosure",
      stls: ["12_rear_compute_blade_enclosure.stl (116.0 x 94.0 x 36.0 mm, 4,112 tris)"],
      notes: "Modular rear SBC blade with integrated 72 mm 3-lead Biomimetic Twist-Lock boss, 18 mm coaxial bore, 58 x 49 mm Pi/CM5 M2.5 standoffs, 6x rear exhaust louvers, and dual side USB-C/HDMI/Ethernet bays."
    },
    {
      id: "08",
      file: "08_folding_battery_base.scad",
      title: "08 · Weighted 75 Wh Folding Base Shell",
      stls: ["13_weighted_folding_base_shell.stl (168.0 x 126.0 x 26.0 mm benchtop / 328 x 252 mm 1:1 ref, 1,660 tris)"],
      notes: "Flush sub-keyboard armored base mate to the center cradle with 40 mm telescoping mast nest channel, twin M5 mast-pivot clevis ears (90-deg upright stop), twin 54 x 112 mm 75 Wh battery bays, and USB-C charge cutout."
    }
  ];

  var CLI_SCRIPTS = [
    {
      name: "zoe-os",
      badge: "UEFI x86_64 KVM",
      summary: "One-step bare-metal UEFI KVM launcher for Zoe-GEM OS with full desktop, 50/50 split, portrait monitor, phone touch, LTS hardware ISO, 2-node BAR2 SHM cluster, and read-only USB Stage-2 guide.",
      command: "~/zoe-os [full | split | portrait | phone | lts | cluster | usb]"
    },
    {
      name: "zoe-phone",
      badge: "PIXEL 7 · 127.0.0.1:8774",
      summary: "Ensures local loopback Rome server (127.0.0.1:8774) is healthy, establishes USB ADB reverse tunnel, syncs the single-word zoe helper script, and opens Zoe-GEM Mobile on Pixel 7.",
      command: "~/zoe-phone"
    },
    {
      name: "zoe-ablation-pixel",
      badge: "ABLATION BRIDGE · 8778",
      summary: "Starts the loopback Ablation Pixel Bridge (127.0.0.1:8778), runs adb reverse tcp:8778, and launches AblationActivity on the connected Android Pixel 7 device.",
      command: "~/zoe-ablation-pixel"
    },
    {
      name: "zoe-wake",
      badge: "SYSTEMD USER DAEMONS",
      summary: "Controls the 24/7 local voice stack and wake-word systemd user units (zoe-247-stack.service and zoe-wake-word.service) with live journalctl log inspection.",
      command: "~/zoe-wake [start | stop | restart | status | log]"
    },
    {
      name: "zoe-ears-mouth-sign",
      badge: "WAYLAND ACOUSTIC SIGN",
      summary: "Launches the local acoustic bridge (ears/mouth/sign) with Wayland and Xwayland display environment wiring, keeping audio and sign rendering strictly offline.",
      command: "~/zoe-ears-mouth-sign"
    },
    {
      name: "zoe-browser",
      badge: "BRAVE MV3 · 127.0.0.1:8781",
      summary: "Manages the Zoe Native Browser Pilot daemon and installs the Brave Manifest V3 unpacked extension with per-install 0600 256-bit loopback bearer token.",
      command: "~/zoe-browser install-extension"
    },
    {
      name: "zoe-frontier",
      badge: "FRONTIER OS CLI",
      summary: "Direct Python launcher into zoe_frontier_os.cli for Zoe Creative Intelligence Frontier OS and desktop studio modules.",
      command: "~/zoe-frontier"
    },
    {
      name: "zoe-beta-check",
      badge: "RELEASE MANIFEST GATE",
      summary: "Runs build_beta_release_manifest on zoe-monorepo, verifying all beta gates, FreeGEM archive counts, and live Pixel 7 telemetry.",
      command: "~/zoe-beta-check"
    },
    {
      name: "zoe-backup",
      badge: "SHA-256 NON-DESTRUCTIVE",
      summary: "Stages release manifests, scripts, HAL honesty matrix, and ARM64 initramfs snapshots into a timestamped staging directory, writes SHA256SUMS.txt, and copies without deletions.",
      command: "~/zoe-backup"
    }
  ];

  var activeCategory = "all";
  var searchQuery = "";
  var activeCadId = "01";
  var activeCliName = "zoe-os";
  var pilotMode = "paused";

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function applyRoomMood(moodId, fromExternalTheme) {
    var mood = ROOM_MOODS[0];
    for (var i = 0; i < ROOM_MOODS.length; i += 1) {
      if (ROOM_MOODS[i].id === moodId) {
        mood = ROOM_MOODS[i];
        break;
      }
    }
    if (document.body) {
      document.body.setAttribute("data-room-mood", mood.id);
      if (!fromExternalTheme && window.ZoeTheme && typeof window.ZoeTheme.apply === "function") {
        window.ZoeTheme.apply(mood.theme);
      }
    }
    var buttons = document.querySelectorAll("[data-nick-mood]");
    for (var j = 0; j < buttons.length; j += 1) {
      var on = buttons[j].getAttribute("data-nick-mood") === mood.id;
      buttons[j].classList.toggle("is-active", on);
      buttons[j].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function buildMoodBar() {
    var bar = document.getElementById("nickMoodBar");
    if (!bar) return;
    bar.textContent = "";
    var initialTheme = document.body ? document.body.getAttribute("data-theme") : "nocturnal";
    var initialMood = initialTheme === "vellum" ? "vellum" : "ocean";

    bar.appendChild(el("span", "nr-mood-label", "Lighting:"));

    ROOM_MOODS.forEach(function (m) {
      var btn = el("button", "nr-mood-btn", m.label);
      btn.type = "button";
      btn.setAttribute("data-nick-mood", m.id);
      var on = m.id === initialMood;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.addEventListener("click", function () {
        applyRoomMood(m.id, false);
      });
      bar.appendChild(btn);
    });

    if (document.body) {
      document.body.setAttribute("data-room-mood", initialMood);
    }

    window.addEventListener("zoe-theme-change", function (ev) {
      var nextTheme = ev && ev.detail && ev.detail.theme ? ev.detail.theme : null;
      if (nextTheme === "vellum") {
        applyRoomMood("vellum", true);
      } else if (nextTheme === "nocturnal") {
        var curMood = document.body ? document.body.getAttribute("data-room-mood") : "ocean";
        applyRoomMood(curMood === "vellum" ? "ocean" : curMood, true);
      }
    });
  }

  function renderWorkbench() {
    var grid = document.getElementById("nickWorkbenchGrid");
    var status = document.getElementById("nickBenchCount");
    if (!grid) return;
    grid.textContent = "";

    var q = searchQuery.trim().toLowerCase();
    var shown = 0;

    WORKBENCH_ITEMS.forEach(function (item) {
      if (activeCategory !== "all" && item.cat !== activeCategory) return;
      if (q) {
        var hay = (item.code + " " + item.badge + " " + item.title + " " + item.desc).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      }
      shown += 1;

      var card = el("article", "nr-card");
      var body = el("div");
      var top = el("div", "nr-card-top");
      top.appendChild(el("code", "nr-card-code", item.code));
      top.appendChild(el("span", "nr-card-badge", item.badge));
      body.appendChild(top);
      body.appendChild(el("h3", "", item.title));
      body.appendChild(el("p", "", item.desc));
      card.appendChild(body);

      if (item.href && item.cta) {
        var link = el("a", "nr-card-link", item.cta + " ->");
        link.href = item.href;
        if (item.href.indexOf("https://") === 0) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        card.appendChild(link);
      }

      grid.appendChild(card);
    });

    if (shown === 0) {
      var empty = el("p", "nr-status-line", "No matching bench records for the current filter.");
      grid.appendChild(empty);
    }

    if (status) {
      status.textContent = "Showing " + shown + " of " + WORKBENCH_ITEMS.length + " verified Nick's Room records";
    }
  }

  function initWorkbenchControls() {
    var buttons = document.querySelectorAll("[data-nr-cat]");
    for (var i = 0; i < buttons.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          for (var k = 0; k < buttons.length; k += 1) {
            var on = buttons[k] === btn;
            buttons[k].classList.toggle("is-active", on);
            buttons[k].setAttribute("aria-pressed", on ? "true" : "false");
          }
          activeCategory = btn.getAttribute("data-nr-cat") || "all";
          renderWorkbench();
        });
      })(buttons[i]);
    }

    var searchInput = document.getElementById("nickBenchSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value || "";
        renderWorkbench();
      });
    }
    renderWorkbench();
  }

  function renderCadInspector() {
    var list = document.getElementById("nickCadModuleList");
    var detail = document.getElementById("nickCadDetail");
    if (!list || !detail) return;

    list.textContent = "";
    var selected = CAD_MODULES[0];
    CAD_MODULES.forEach(function (mod) {
      if (mod.id === activeCadId) selected = mod;
      var btn = el("button", "nr-cad-tab", mod.id + " · " + mod.file.replace(".scad", ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      var on = mod.id === activeCadId;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.addEventListener("click", function () {
        activeCadId = mod.id;
        renderCadInspector();
      });
      list.appendChild(btn);
    });

    detail.textContent = "";
    detail.appendChild(el("h4", "", selected.title));
    detail.appendChild(el("p", "", "OpenSCAD source: " + selected.file));
    detail.appendChild(el("p", "", selected.notes));
    var ul = el("ul");
    selected.stls.forEach(function (stlLine) {
      ul.appendChild(el("li", "", stlLine));
    });
    detail.appendChild(ul);
  }

  function initPilotSimulator() {
    var box = document.getElementById("nickPilotBox");
    var label = document.getElementById("nickPilotStateLabel");
    var desc = document.getElementById("nickPilotStateDesc");
    var toggleBtn = document.getElementById("nickPilotToggleBtn");
    var abstainBtn = document.getElementById("nickPilotAbstainBtn");
    if (!box || !label || !desc || !toggleBtn || !abstainBtn) return;

    function syncPilot() {
      box.setAttribute("data-pilot-state", pilotMode);
      if (pilotMode === "live") {
        label.textContent = "Ruby = Live (127.0.0.1:8781 Armed)";
        desc.textContent = "Single-element target passed A_tau(p) at tau = 0.08 with 256-bit loopback bearer token. Password, 2FA/OTP, and CAPTCHA surfaces remain strictly non-interactive.";
        toggleBtn.textContent = "Emergency-Stop: Teal = Paused";
        toggleBtn.setAttribute("aria-pressed", "true");
      } else if (pilotMode === "abstain") {
        label.textContent = "Gold = Abstain (ABSTAIN_AMBIGUOUS_TARGET)";
        desc.textContent = "Simulated two buttons surviving threshold tau = 0.08 (A_tau(p) = 2 > 1) or CAPTCHA/password detection. Pilot immediately halts and awaits human selection.";
        toggleBtn.textContent = "Switch Pilot: Ruby = Live";
        toggleBtn.setAttribute("aria-pressed", "false");
      } else {
        label.textContent = "Teal = Paused (Safe Standby)";
        desc.textContent = "Emergency-Stop / Pause toggle defaults to Teal (Paused). Toggle to preview Live mode (Ruby) or simulate an abstention gate when CAPTCHA, password/OTP, or ambiguous targets (A_tau(p) > 1 at tau = 0.08) appear.";
        toggleBtn.textContent = "Switch Pilot: Ruby = Live";
        toggleBtn.setAttribute("aria-pressed", "false");
      }
    }

    toggleBtn.addEventListener("click", function () {
      pilotMode = pilotMode === "live" ? "paused" : "live";
      syncPilot();
    });

    abstainBtn.addEventListener("click", function () {
      pilotMode = "abstain";
      syncPilot();
    });

    syncPilot();
  }

  function renderCliInspector() {
    var list = document.getElementById("nickCliList");
    var reader = document.getElementById("nickCliReader");
    if (!list || !reader) return;

    list.textContent = "";
    var selected = CLI_SCRIPTS[0];
    CLI_SCRIPTS.forEach(function (item) {
      if (item.name === activeCliName) selected = item;
      var btn = el("button", "nr-cli-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      var on = item.name === activeCliName;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.appendChild(el("span", "", item.name));
      btn.appendChild(el("span", "", item.badge));
      btn.addEventListener("click", function () {
        activeCliName = item.name;
        renderCliInspector();
      });
      list.appendChild(btn);
    });

    reader.textContent = "";
    reader.appendChild(el("span", "nr-kicker", selected.badge));
    reader.appendChild(el("h3", "", selected.name));
    reader.appendChild(el("p", "", selected.summary));
    var pre = el("pre", "nr-cli-cmd");
    pre.appendChild(el("code", "", selected.command));
    reader.appendChild(pre);
  }

  function initCashtagCopy() {
    var btn = document.getElementById("nickCopyCashtag");
    var status = document.getElementById("nickCashtagStatus");
    if (!btn || !status) return;
    btn.addEventListener("click", function () {
      var tag = "$nicholaskloster2";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tag).then(function () {
          status.textContent = "Copied $nicholaskloster2 (strictly optional goodwill support).";
        }).catch(function () {
          status.textContent = "Optional Cash App: $nicholaskloster2 (https://cash.app/$nicholaskloster2)";
        });
      } else {
        status.textContent = "Optional Cash App: $nicholaskloster2 (https://cash.app/$nicholaskloster2)";
      }
    });
  }

  function init() {
    buildMoodBar();
    initWorkbenchControls();
    renderCadInspector();
    initPilotSimulator();
    renderCliInspector();
    initCashtagCopy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
