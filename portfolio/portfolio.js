/* ==========================================================================
   nuclide-research.com/portfolio/portfolio.js
   99% Zoe & Creative Intelligence Spotlight + Supported by Nicholas Michael Kloster
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var PORTFOLIO_ITEMS = [
    {
      cat: "zoe",
      id: "Zoe Constitution & Safety Net",
      badge: "7 CONSTITUTIONAL FLAGS",
      title: "Zoe Stability, Ethics & BYO-Agent Containment",
      desc: "Personification of stability and security across 8,810 tracked files and 89 verification scripts: NFKD homoglyph firewall, untrusted binary fencing, outbound DLP redaction, loopback SSRF guards, SHA-384 Merkle receipt chains, BYO-agent own-risk notice, and all 7 constitutional invariants.",
      href: "../index.html#zoe-frontier",
      cta: "Inspect Zoe Safety Net"
    },
    {
      cat: "zoe",
      id: "Ablation v3.0.0 + GEM Lab + zoe/",
      badge: "37+ ISAs · FREE & OPEN",
      title: "Ablation Reverse Engineering & Live Module Builder",
      desc: "343 analyzers, 102 domain modules, 14 sweeps, 620 module docs, 21 known-anomaly catalogs, ISO 26262 TCL3 (32/32 control rows), AST-validated live module builder, WCAG AA/AAA GEM Lab, and the 9-component zoe/ hub.",
      href: "../ablation/index.html",
      cta: "Open Ablation Studio"
    },
    {
      cat: "os",
      id: "Zoe-GEM OS v2, Mobile & Frontier OS",
      badge: "55 OS MODULES",
      title: "Sovereign Workstation, 120Hz Mobile & Bare-Metal Systems",
      desc: "55-unit Zoe-GEM OS v2 desktop, Zoe Mobile OS v1.0.0 (15 zero-cloud ZApps), Zoe Frontier OS (ZOEZ2 sha384 compaction), zoe-voice 5-band audio, safeconvert (24 SI domains), det, ftools, wupper, and felix-tdaq-drivers.",
      href: "../systems/index.html",
      cta: "Open Systems Studio"
    },
    {
      cat: "cad",
      id: "Da Vinci Atelier & Anatomia 4D v4",
      badge: "CREATIVE WEBGL2",
      title: "Fine-Art Computational Anatomy, Hair & Drapery Pipeline",
      desc: "154,230-triangle Da Vinci 4-layer osteology-to-drapery pipeline paired with 153,676-triangle Anatomia Vitruviana 4D v4 (Marschner hair normal maps, corneal parallax iris, PCF shadows, and 15/15 cross-platform parity).",
      href: "../atelier/index.html",
      cta: "Launch Da Vinci Atelier"
    },
    {
      cat: "cad",
      id: "Maison Zoe CAD, D'Manus-5 & 4D",
      badge: "ASSISTIVE HARDWARE",
      title: "Watertight Titanium Prosthetics, Smart Glasses & Cephalopod",
      desc: "D'Manus-5 16-DoF Ti-6Al-4V hand with ReSkin fingertips and zero-bruise metrology, 19 watertight Maison Zoe assemblies (MZ-01..MZ-19, PRL-01/AUR-01), 4D Auxetic Morphogenesis, and 9-Brain Cephalopod embodiment.",
      href: "../couture/index.html",
      cta: "Open Maison Zoe CAD"
    },
    {
      cat: "zoe",
      id: "CellGemma, Dorothy 3D & Fieldglass",
      badge: "NON-CLINICAL · 386/386 NEURO",
      title: "Bio-Computational & Neurological Research Observatories",
      desc: "Advisory-only computational research benches: 386/386 neuro checks across 9-tab neuro_suite (403 tests), Dorothy 3D Human Brain Observatory (47/47 seals), CellGemma / MechGemma receptor signaling, 149/149 Kevlar CDR, and Fieldglass 31-specimen catalog.",
      href: "../research/index.html",
      cta: "Inspect 17 Proof Contracts"
    },
    {
      cat: "math",
      id: "Autonomy A(S), A_tau(p) & 21 Theorems",
      badge: "MODEL TRAINING METRICS",
      title: "Kloster Autonomy Equation A(S), A_tau(p) & Theorem 15 Council",
      desc: "Originated March 6, 2026 in exploration with Anthropic Claude and formalized across 21 SymPy-proved theorems (98.7% A(S) seal): A_tau(p) cuts live Qwen2.5-0.5B error from 56.7% to 30.0% at 50% coverage (0/200 null false alarms), paired with 9-Sister Theorem 15 Brier diversity and 17 SHA-256 contracts.",
      href: "../partner/index.html",
      cta: "Open 21 Theorems & Papers"
    },
    {
      cat: "security",
      id: "CryptoGate, aimap, BARE & Audits",
      badge: "OPEN BENCH",
      title: "Zero-Bluff Cryptography, AI Infra & Hygiene Scanners",
      desc: "Pure-stdlib NuClide CryptoGate (140/140 pytest, CNSA 2.0 CBOM + SARIF), aimap AI infrastructure scanner, BARE behavioral adversarial RE engine, github-tos-audit hygiene gate, and 6-lab Browser Crypto Lab.",
      href: "../crypto-lab/index.html",
      cta: "Launch Crypto Lab"
    },
    {
      cat: "cve",
      id: "5 CVEs & AI / Cloud VRP Reports",
      badge: "CVSS 9.0 · CISA ICS",
      title: "Coordinated Infrastructure & Frontier AI Disclosures",
      desc: "CVE-2025-4364 (CISA ICSA-25-140-11 ICS RCE), CVE-2026-76420 / 76412 / 76413 (CVSS 9.0 firewall management chain), CVE-2026-76447 (solo-credit identity OCSP bypass), plus accepted Anthropic (Claude 4.6/4.7), Amazon RXVM, and Google VRP reports.",
      href: "https://medium.com/@zellkernel",
      cta: "Read Medium Write-Ups"
    },
    {
      cat: "cve",
      id: "13 Cross-ISA Firmware Audits",
      badge: "8 CPU ARCHS",
      title: "LoongArch64, ARM64, PPC32/64, RISC-V, x86-64, Java & WDM",
      desc: "13 completed cross-architecture firmware and kernel audits across 8 CPU architectures, including 172 LoongArch64 findings with GCC compiler bug root-cause isolation, ARM64, PPC32/64, RISC-V rv32gc, x86-64, Java, and Windows WDM.",
      href: "../ablation/index.html#documentation",
      cta: "View 620 Ablation Docs"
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
    var countEl = document.getElementById("pfCountStatus");
    if (!grid) return;
    grid.textContent = "";
    var shown = 0;

    PORTFOLIO_ITEMS.forEach(function (item) {
      if (activeCat !== "all" && item.cat !== activeCat) return;
      shown += 1;
      var card = makeEl("article", "pf-cve-item");

      var body = makeEl("div");
      var top = makeEl("div", "pf-cve-top");
      top.appendChild(makeEl("code", "", item.id));
      top.appendChild(makeEl("span", "pf-sev", item.badge));
      body.appendChild(top);
      body.appendChild(makeEl("h3", "", item.title));
      body.appendChild(makeEl("p", "", item.desc));
      card.appendChild(body);

      if (item.href && item.cta) {
        var link = makeEl("a", "pf-card-link", item.cta + " ->");
        link.href = item.href;
        if (item.href.indexOf("https://") === 0) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        card.appendChild(link);
      }

      grid.appendChild(card);
    });

    if (countEl) {
      countEl.textContent = "Showing " + shown + " of " + PORTFOLIO_ITEMS.length + " verified works";
    }
  }

  function init() {
    renderGrid();

    document.querySelectorAll("[data-pf-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-pf-cat]").forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        activeCat = btn.getAttribute("data-pf-cat") || "all";
        renderGrid();
      });
    });

    var copyBtn = document.getElementById("btnCopyCashtag");
    var statusEl = document.getElementById("cashtagCopyStatus");
    if (copyBtn && statusEl) {
      copyBtn.addEventListener("click", function () {
        var tag = "$nicholaskloster2";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(tag).then(function () {
            statusEl.textContent = "Copied $nicholaskloster2 to clipboard (strictly optional voluntary support).";
          }).catch(function () {
            statusEl.textContent = "Optional Cash App Cashtag: $nicholaskloster2 (https://cash.app/$nicholaskloster2)";
          });
        } else {
          statusEl.textContent = "Optional Cash App Cashtag: $nicholaskloster2 (https://cash.app/$nicholaskloster2)";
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
