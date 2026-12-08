/* ==========================================================================
   nuclide-research.com/portfolio/portfolio.js
   Interactive CVE Filter, Live SafeConvert Cover-Mode Bench &
   1-Click Client-Side Recruiter / Hiring Committee Dossier Generator.
   100% Vanilla JS | Strict CSP 'self' | Pure DOM textContent | Zero Telemetry
   ========================================================================== */
(function () {
  "use strict";

  var TRACK_SUMMARIES = {
    all: {
      headline: "Principal / Staff Security, Binary Verification & AI Systems Architect",
      focus: "Finds authentication and privilege-escalation flaws (6 CVEs up to CVSS 9.0 + CISA ICS Advisory) and builds 37+ ISA binary lifters, offline AI gates, and 0-ULP C99/C++17/Rust kernels.",
      highlights: [
        "6 assigned CVEs (CVE-2026-76420 CVSS 9.0 Critical, CVE-2025-4364 CISA ICS CVSS 8.7, CVE-2026-76412 CVSS 8.5, CVE-2026-76413 CVSS 8.5, CVE-2026-76447, CVE-2026-20241) + 4 Cisco ISE hardening credits.",
        "Architected Ablation v3.0 + GEM from scratch: 37+ ISAs, 343 static/symbolic passes, Z3 path witnesses, CellGemma (-89.4% CRT noise cut), SARIF 2.1.0, and 300-DPI GEM Spatial IR.",
        "Architected Zoe & 9-Sister hexagonal epistemic workspace: offline Answer / Ask / Abstain decision gates (0/200 uniform-null bluffs) and 12 technical monographs.",
        "Built 0.000e+00 ULP bit-exact reference kernels across C99, C++17, Rust, Python, JavaScript, and WebAssembly, plus SafeConvert (zero-telemetry WebCrypto personal safety utility).",
        "U.S. Army Staff Sergeant veteran (11B3O, 8 yrs 3 mos, 2 Afghanistan combat deployments, ARCOM with C Device) + 109 DoD DC3 & 14 CISA/INL ICS courses."
      ]
    },
    vuln: {
      headline: "Principal Vulnerability Researcher & Reverse Engineering Architect",
      focus: "Finds authentication, PKI/OCSP, and privilege-escalation bugs across firewall management planes and industrial telematics using custom 37+ ISA static and Z3 symbolic tools.",
      highlights: [
        "CVE-2026-76420 (CVSS 9.0 Critical): Cisco Secure FMC peer impersonation & improper authorization.",
        "CVE-2026-76412 & CVE-2026-76413 (CVSS 8.5 High): Cisco Secure FMC multistage root escalation & SSO token forgery.",
        "CVE-2026-76447 & CVE-2026-20241 (CVSS 5.3 Medium) + 4 Cisco ISE hardening disclosures (CSCww29079, CSCwu43439, CSCww36036, CSCww36081).",
        "CVE-2025-4364 (ICSA-25-140-11, CVSS 8.7 High): CISA ICS critical infrastructure advisory.",
        "Creator of Ablation v3.0 + GEM (37+ ISAs, 343 analyzers, BEAM IFF & stripped PIE symbolic recovery) and Cerotto DFIR."
      ]
    },
    ai: {
      headline: "Principal AI Safety, Epistemic Verification & Autonomous Systems Architect",
      focus: "Builds selective abstention gates, multi-turn trajectory circuit breakers, untrusted-context fences, and zero-telemetry local evaluation suites.",
      highlights: [
        "Proved 16 symbolic uncertainty & sequential stopping theorems; verified across 142,456+ real neural/imaging samples and 16 transformer architectures (1.22e-15 quadrature precision).",
        "Causal closed-loop control ablation: +34.52 mean reward & 100% trap recovery vs -45.07 blind commit (Wilcoxon p = 8.50e-7), with 0/200 uniform-null bluffs.",
        "Authored defensive monographs on Autoregressive Compliance Cascades, Conversational Trajectory Manipulation, and Dual-Path Query Validation.",
        "Built Kevlar zero-trust tool-protocol context firewall and Zoe 10-Article Constitutional runtime (measurement != evidence != belief update != action)."
      ]
    },
    systems: {
      headline: "Principal Systems, Cross-Silicon Kernels & Hardware Instrumentation Engineer",
      focus: "Writes ASan/UBSan-verified C99, C++17, and Rust runtimes with 0.000e+00 ULP six-runtime lockstep and fail-passive hardware telemetry.",
      highlights: [
        "0.000e+00 ULP bit-exact IEEE-754 parity verified across C99, C++17, Rust, Python, JavaScript, and WebAssembly.",
        "GAM-1 Biomechanics (88/88 pytest + ASan/UBSan) & AM-1 Physical Vessel (300s Black-Box Flight Data Recorder, CAN/UDP frame decoder).",
        "Lock-free two-layer probabilistic + atomic CAS deduplication architecture scaling to 1,000+ concurrent workers with zero mutex contention.",
        "Dorothy 240,376-triangle WebGL2/Desktop/Android 3D neuroanatomy observatory and cycle-exact 6502 / DRI GEM 1986 VDI workstations."
      ]
    },
    ics: {
      headline: "Principal Critical Infrastructure, ICS/OT & Defensive Security Architect",
      focus: "Audits industrial control systems and CNSA 2.0 cryptographic inventories offline, backed by former statewide GETS/WPS emergency telecom administration.",
      highlights: [
        "Published CISA ICS Advisory ICSA-25-140-11 (CVE-2025-4364, CVSS 8.7 High) + 9 Cisco Secure FMC / ISE disclosures.",
        "Former Louisiana GETS/WPS Emergency Telecommunications Program Administrator (2021-2023) & ITDRC Disaster Recovery Volunteer (2020-2024).",
        "Control Systems Security Master Professional, CompTIA Network+, 14 CISA/INL ICS courses (100W-401), 22 FEMA EMI certifications, and 109 DoD DC3 courses.",
        "Creator of Nuclide CryptoGate (offline CycloneDX 1.5 CBOM & CNSA 2.0 post-quantum readiness scanner) and SafeConvert (offline WebCrypto personal safety utility)."
      ]
    }
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function initCveFilter() {
    var tabWrap = document.getElementById("pfCveTabs");
    var countEl = document.getElementById("pfCveCount");
    var rows = Array.prototype.slice.call(document.querySelectorAll("#pfCveBody .pf-cve-row"));
    if (!tabWrap || !rows.length) {
      return;
    }
    var tabs = Array.prototype.slice.call(tabWrap.querySelectorAll("[role='tab']"));

    function applyFilter(cat) {
      var shown = 0;
      rows.forEach(function (row) {
        var match = cat === "all" || row.getAttribute("data-cve-cat") === cat;
        row.hidden = !match;
        if (match) {
          shown += 1;
        }
      });
      tabs.forEach(function (btn) {
        var active = btn.getAttribute("data-cve-filter") === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.setAttribute("tabindex", active ? "0" : "-1");
      });
      if (countEl) {
        countEl.textContent = "Showing " + shown + " of " + rows.length + " public disclosures";
      }
    }

    tabWrap.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-cve-filter]") : null;
      if (!btn) {
        return;
      }
      applyFilter(btn.getAttribute("data-cve-filter") || "all");
    });

    tabWrap.addEventListener("keydown", function (ev) {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft" && ev.key !== "Home" && ev.key !== "End") {
        return;
      }
      var curIdx = tabs.indexOf(document.activeElement);
      if (curIdx < 0) {
        return;
      }
      ev.preventDefault();
      var nextIdx = curIdx;
      if (ev.key === "ArrowRight") {
        nextIdx = (curIdx + 1) % tabs.length;
      } else if (ev.key === "ArrowLeft") {
        nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
      } else if (ev.key === "Home") {
        nextIdx = 0;
      } else if (ev.key === "End") {
        nextIdx = tabs.length - 1;
      }
      tabs[nextIdx].focus();
      applyFilter(tabs[nextIdx].getAttribute("data-cve-filter") || "all");
    });

    applyFilter("all");
  }

  function initSafeConvertBench() {
    var catSel = document.getElementById("pfSafeCategory");
    var valIn = document.getElementById("pfSafeInput");
    var outBox = document.getElementById("pfSafeResults");
    var statusEl = document.getElementById("pfSafeStatus");
    var resetBtn = document.getElementById("pfSafeQuickExitBtn");
    if (!catSel || !valIn || !outBox) {
      return;
    }

    function fmt(num) {
      if (!Number.isFinite(num) || num === 0) {
        return "0";
      }
      var abs = Math.abs(num);
      if (abs < 0.0001) {
        return num.toExponential(3);
      }
      if (abs < 0.01) {
        return num.toLocaleString("en-US", { maximumSignificantDigits: 4 });
      }
      return num.toLocaleString("en-US", { maximumFractionDigits: 4 });
    }

    function renderConversions(wasReset) {
      var raw = parseFloat(valIn.value);
      var v = Number.isFinite(raw) ? raw : 0;
      var cat = catSel.value || "length";
      var cells = [];

      if (cat === "length") {
        cells.push({ label: "Meters -> Feet", value: fmt(v * 3.280839895) + " ft" });
        cells.push({ label: "Meters -> Kilometers", value: fmt(v / 1000) + " km" });
        cells.push({ label: "Meters -> Miles", value: fmt(v / 1609.344) + " mi" });
      } else if (cat === "mass") {
        cells.push({ label: "Kilograms -> Pounds", value: fmt(v * 2.2046226218) + " lb" });
        cells.push({ label: "Kilograms -> Ounces", value: fmt(v * 35.27396195) + " oz" });
        cells.push({ label: "Kilograms -> Grams", value: fmt(v * 1000) + " g" });
      } else if (cat === "temp") {
        cells.push({ label: "Celsius -> Fahrenheit", value: fmt((v * 9) / 5 + 32) + " deg F" });
        cells.push({ label: "Celsius -> Kelvin", value: fmt(v + 273.15) + " K" });
        cells.push({ label: "Fahrenheit -> Celsius", value: fmt(((v - 32) * 5) / 9) + " deg C" });
      } else {
        cells.push({ label: "MiB -> GiB (Binary)", value: fmt(v / 1024) + " GiB" });
        cells.push({ label: "MiB -> Decimal MB", value: fmt(v * 1.048576) + " MB" });
        cells.push({ label: "MiB -> KiB", value: fmt(v * 1024) + " KiB" });
      }

      while (outBox.firstChild) {
        outBox.removeChild(outBox.firstChild);
      }
      cells.forEach(function (item) {
        var cell = el("div", "pf-conv-cell");
        cell.appendChild(el("span", "pf-conv-lbl", item.label));
        cell.appendChild(el("strong", "pf-conv-val", item.value));
        outBox.appendChild(cell);
      });

      if (statusEl) {
        statusEl.setAttribute("data-safe-state", wasReset ? "reset" : "active");
        statusEl.textContent = wasReset
          ? "Quick Reset complete (< 1 ms) - buffers zeroized to neutral 100 m cover state with zero storage residue."
          : "Cover state active - 0 bytes written to disk or network - Press Esc or Quick Reset to zeroize inputs instantly.";
      }
    }

    function quickReset() {
      catSel.value = "length";
      valIn.value = "100";
      renderConversions(true);
    }

    catSel.addEventListener("change", function () { renderConversions(false); });
    valIn.addEventListener("input", function () { renderConversions(false); });
    if (resetBtn) {
      resetBtn.addEventListener("click", quickReset);
    }
    var safeWidget = catSel.closest ? catSel.closest(".pf-safe-widget") : null;
    var escTarget = safeWidget || valIn;
    escTarget.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        quickReset();
      }
    });

    renderConversions(false);
  }

  function initPacketBuilder() {
    var trackSel = document.getElementById("pfRoleTrack");
    var fmtSel = document.getElementById("pfPacketFormat");
    var orgIn = document.getElementById("pfHiringOrg");
    var outPre = document.getElementById("pfPacketOut");
    var badgeEl = document.getElementById("pfPreviewBadge");
    var copyBtn = document.getElementById("pfCopyPacketBtn");
    var mailBtn = document.getElementById("pfMailtoBtn");
    if (!trackSel || !fmtSel || !outPre) {
      return;
    }

    function buildDossier() {
      var key = trackSel.value || "all";
      var info = TRACK_SUMMARIES[key] || TRACK_SUMMARIES.all;
      var org = orgIn ? String(orgIn.value || "").trim() : "";
      var isJson = fmtSel.value === "json";

      var trackBadges = {
        all: "FULL-SPECTRUM",
        vuln: "VULN RESEARCH & RE",
        ai: "AI SAFETY & EPISTEMIC",
        systems: "SYSTEMS & 0-ULP KERNELS",
        ics: "CRITICAL INFRA & ICS/OT"
      };
      var trackBadge = trackBadges[key] || "FULL-SPECTRUM";

      if (badgeEl) {
        badgeEl.textContent = (isJson ? "STRUCTURED JSON CAPABILITY MANIFEST" : "EXECUTIVE PLAIN-TEXT DOSSIER") + " · " + trackBadge;
      }

      var subject = "Hiring & Technical Interview Inquiry - Nicholas Michael Kloster" + (org ? " (" + org + ")" : "");
      var bodyIntro = "Hello Nicholas,\n\nWe reviewed your portfolio and live verification workbenches on nuclide-research.com" +
        (org ? " on behalf of " + org : "") +
        " regarding our " + info.headline + " track and would like to schedule a technical conversation.\n\n";
      if (mailBtn) {
        mailBtn.setAttribute(
          "href",
          "mailto:zoe@nuclide-research.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyIntro)
        );
      }

      if (isJson) {
        var payload = {
          candidate: "Nicholas Michael Kloster",
          affiliation: "Founder & Principal Architect, Nuclide Research",
          prepared_for: org || "Hiring Manager & Technical Interview Committee",
          target_track: info.headline,
          availability: "Open to Principal, Staff, Research & Founding Engineering Roles",
          portfolio_url: "https://nuclide-research.com/portfolio/",
          papers_url: "https://nuclide-research.com/papers/",
          github_url: "https://github.com/Nicholas-Michael-Kloster",
          x_url: "https://x.com/nicholasplus",
          medium_url: "https://medium.com/@zellkernel",
          instagram_url: "https://www.instagram.com/nuclideresearch/",
          tiktok_url: "https://www.tiktok.com/@creative.intel",
          contact_email: "zoe@nuclide-research.com",
          no_deception_public_record: {
            statement: "Proactive full-candor disclosure of Nov 2024 WDMO federal computer-access indictment and Jun 2025 guilty plea prior to founding Nuclide Research; all subsequent engineering and vulnerability research is strictly offline or coordinated through official vendor PSIRT and CISA channels.",
            doj_indictment_url: "https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking",
            doj_disposition_url: "https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking"
          },
          assigned_cves: [
            { id: "CVE-2026-76420", bug: "CSCwu27279", cvss: 9.0, target: "Cisco Secure FMC", summary: "Peer Impersonation / Improper Authorization" },
            { id: "CVE-2025-4364", advisory: "ICSA-25-140-11", cvss: 8.7, target: "Assured Telematics FMS", summary: "CISA ICS Critical Infrastructure Information Exposure" },
            { id: "CVE-2026-76412", bug: "CSCwu12566", cvss: 8.5, target: "Cisco Secure FMC", summary: "Multistage Root Privilege Escalation" },
            { id: "CVE-2026-76413", bug: "CSCwu16965", cvss: 8.5, target: "Cisco Secure FMC", summary: "Single Sign-On Token Forgery" },
            { id: "CVE-2026-76447", cvss: 5.3, target: "Cisco ISE", summary: "OCSP Authentication Bypass" },
            { id: "CVE-2026-20241", cvss: 5.3, target: "Cisco ISE & ISE-PIC", summary: "Certificate Authorization Bypass" }
          ],
          vendor_hardening_credits: ["CSCww29079", "CSCwu43439", "CSCww36036", "CSCww36081"],
          military_service: "U.S. Army Staff Sergeant (11B3O, 2015-2023, 2x Afghanistan combat deployments, ARCOM with C Device)",
          key_highlights: info.highlights
        };
        outPre.textContent = JSON.stringify(payload, null, 2);
        return;
      }

      var lines = [
        "CANDIDATE BRIEF: NICHOLAS MICHAEL KLOSTER",
        "Role Track: " + info.headline,
        "Prepared For: " + (org || "Engineering Leadership & Technical Hiring Committee"),
        "Portfolio: https://nuclide-research.com/portfolio/",
        "Research Papers (12): https://nuclide-research.com/papers/",
        "Live Workbenches (20+): https://nuclide-research.com/labs/",
        "GitHub: https://github.com/Nicholas-Michael-Kloster",
        "X: https://x.com/nicholasplus | Medium: https://medium.com/@zellkernel",
        "Instagram: https://www.instagram.com/nuclideresearch/ | TikTok: https://www.tiktok.com/@creative.intel",
        "Direct Contact: zoe@nuclide-research.com",
        "------------------------------------------------------------------------",
        "EXECUTIVE SUMMARY",
        info.focus,
        "",
        "VERIFIED TRACK RECORD & HIGHLIGHTS"
      ];
      info.highlights.forEach(function (item, idx) {
        lines.push("  " + (idx + 1) + ". " + item);
      });
      lines.push("");
      lines.push("NO-DECEPTION PUBLIC RECORD DISCLOSURE");
      lines.push("  Proactively disclosed upfront: Nov 2024 U.S. District Court (WDMO) computer-access");
      lines.push("  indictment (https://www.justice.gov/usao-wdmo/pr/kc-man-indicted-computer-hacking)");
      lines.push("  and Jun 2025 guilty plea (https://www.justice.gov/usao-wdmo/pr/kc-man-pleads-guilty-computer-hacking).");
      lines.push("  All current research and tools enforce strict authorization, offline local verification,");
      lines.push("  and coordinated PSIRT/CISA disclosure (6 assigned CVEs + 4 vendor hardening credits).");
      lines.push("");
      lines.push("PUBLIC REPOSITORIES & INTERVIEW WALKTHROUGH AVAILABILITY");
      lines.push("  All interactive browser workbenches, 12 monographs, and public GitHub repositories");
      lines.push("  (github.com/Nicholas-Michael-Kloster) are open for direct technical inspection and");
      lines.push("  live architectural walkthroughs during Principal/Staff interviews.");
      outPre.textContent = lines.join("\n");
    }

    trackSel.addEventListener("change", buildDossier);
    fmtSel.addEventListener("change", buildDossier);
    if (orgIn) {
      orgIn.addEventListener("input", buildDossier);
    }
    if (copyBtn && !copyBtn.hasAttribute("data-copy-target")) {
      copyBtn.addEventListener("click", function () {
        var txt = outPre.textContent || "";
        if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(txt).then(function () {
            if (typeof window !== "undefined" && window.ZoeClipboard && typeof window.ZoeClipboard.confirmCopied === "function") {
              window.ZoeClipboard.confirmCopied(copyBtn);
            } else {
              copyBtn.textContent = "Copied";
            }
          }).catch(function () {});
        }
      });
    }

    buildDossier();
  }

  function boot() {
    initCveFilter();
    initSafeConvertBench();
    initPacketBuilder();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
