/* ==========================================================================
   nuclide-research.com/portfolio/portfolio.js
   Interactive Security Disclosures, Multi-Arch Portfolio & CashApp Copy Helper
   ========================================================================== */
(function () {
  "use strict";

  var FINDINGS_AND_SYSTEMS = [
    {
      cat: "cve",
      id: "CVE-2026-76420 / 76412 / 76413",
      badge: "CVSS 9.0 CRITICAL",
      title: "Cisco Secure Firewall Management Center (FMC) RCE Chain",
      desc: "Coordinated disclosure (cisco-sa-fmc2-multivulns-HXgcqRG, 2026): unauthenticated remote code execution chain across enterprise firewall management infrastructure."
    },
    {
      cat: "cve",
      id: "CVE-2026-76447 (Solo Credit)",
      badge: "CISCO PSIRT",
      title: "Cisco Identity Services Engine (ISE) MFA Bypass",
      desc: "Solo-credited multi-factor authentication bypass advisory (cisco-sa-ise-multiauth-bypass-sgD2HbL4, September 2026)."
    },
    {
      cat: "cve",
      id: "CVE-2025-4364 (ICSA-25-140-11)",
      badge: "CISA ICS",
      title: "Industrial Control Systems Remote Code Execution",
      desc: "Coordinated critical-infrastructure vulnerability disclosure with CISA (ICSA-25-140-11, 2025)."
    },
    {
      cat: "cve",
      id: "AI & Cloud VRP Disclosures",
      badge: "VRP / PSIRT",
      title: "Anthropic Claude 4.6, Amazon RXVM & Google VRP",
      desc: "Coordinated behavioral and infrastructure vulnerability reports accepted across Anthropic, Amazon RXVM, and the Google Vulnerability Reward Program."
    },
    {
      cat: "firmware",
      id: "13 Cross-ISA Firmware Audits",
      badge: "8 CPU ARCHS",
      title: "LoongArch64, PPC32/64, ARM64, RISC-V, x86-64 & WDM",
      desc: "100% completed reverse-engineering engagements across TencentOS 4.6 LA64 (172 findings incl. GCC compiler root cause), Cisco ASA lina, Huawei CE6810/NE8000/WS63, IBM xCAT/EKM/AIX, HPE MSA, and Windows WDM drivers."
    },
    {
      cat: "platform",
      id: "Ablation v2.96 & CryptoGate",
      badge: "642 MODULES",
      title: "From-Scratch 37-ISA Reverse Engineering & CNSA 2.0",
      desc: "Open-core Python RE workbench (BinaryLifter, HypothesisEngine, CppVtableReconstructor, 53 vuln signatures, GEM Spatial IR) + 140/140 pytest PQC hygiene scanner."
    },
    {
      cat: "math",
      id: "Theorems 1-21 & K_NMK(phi; t)",
      badge: "21 SYMPY PROOFS",
      title: "Operational Metacognition & Pan-CNS Master Equation",
      desc: "Originated A_tau(p) (March 6, 2026) and proved 21 symbolic theorems uniting spectral information geometry, CellGemma receptor SSMs, and Duhamel-Ito Pan-CNS dynamics."
    },
    {
      cat: "os",
      id: "Zoe GEM OS + Mobile OS & App",
      badge: "DESKTOP + PHONE",
      title: "55-Unit Workstation GEM OS & 120Hz Mobile Companion",
      desc: "300-DPI Gary Kildall GEM VDI Carbon desktop paired with Zoe Mobile OS (15 zero-cloud ZApps, Kevlar URI firewall, 162 JUnit + 50 Pixel 7 Espresso tests)."
    },
    {
      cat: "hardware",
      id: "Maison Zoe & D'Manus-5",
      badge: "19 CAD KITS",
      title: "Printable Titanium Prosthetics & Smart-Glasses Jewelry",
      desc: "114 watertight STEP/3MF/STL files ($0 Humanitarian CAD): 16-DoF Ti-6Al-4V D'Manus-5 hand, MZ-01 spinal lattice, MZ-09 ocular shells, and PRL-01/AUR-01 glasses bridge."
    },
    {
      cat: "platform",
      id: "AI-Infra OSINT & Red-Team Suite",
      badge: "376 CASE STUDIES",
      title: "aimap, ATCG, BARE, cortex-framework & VisorAgent",
      desc: "218-fingerprint AI infrastructure scanner (aimap), Chrome MV3 LLM fingerprinter (ATCG), behavioral RE engine (BARE), and OWASP LLM Top 10 assessment suite."
    }
  ];

  var activeCat = "all";

  function makeEl(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function renderGrid() {
    var grid = document.getElementById("pfPortfolioGrid");
    if (!grid) return;
    grid.textContent = "";
    FINDINGS_AND_SYSTEMS.forEach(function (item) {
      if (activeCat !== "all" && item.cat !== activeCat) return;
      var card = makeEl("article", "pf-cve-item");
      var top = makeEl("div", "pf-cve-top");
      top.appendChild(makeEl("code", "", item.id));
      top.appendChild(makeEl("span", "pf-sev", item.badge));
      card.appendChild(top);
      card.appendChild(makeEl("h3", "", item.title));
      card.appendChild(makeEl("p", "", item.desc));
      grid.appendChild(card);
    });
  }

  function init() {
    renderGrid();
    document.querySelectorAll("[data-pf-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-pf-cat]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        activeCat = btn.getAttribute("data-pf-cat") || "all";
        renderGrid();
      });
    });

    var copyBtn = document.getElementById("btnCopyCashtag");
    var statusEl = document.getElementById("cashtagCopyStatus");
    if (copyBtn && statusEl) {
      copyBtn.addEventListener("click", function () {
        var tag = "$nicholasplus";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(tag).then(function () {
            statusEl.textContent = "Copied $nicholasplus to clipboard -- thank you for supporting independent research!";
          }).catch(function () {
            statusEl.textContent = "Cash App Cashtag: $nicholasplus (https://cash.app/$nicholasplus)";
          });
        } else {
          statusEl.textContent = "Cash App Cashtag: $nicholasplus (https://cash.app/$nicholasplus)";
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
