/* ==========================================================================
   nuclide-research.com/shop/shop.js
   6-Pillar NuClide Pricing Catalog, EVE/Margin/FAR Calculators & 10-Book Digest
   ========================================================================== */
(function () {
  "use strict";

  var CATALOG = [
    // Pillar 1: Reverse Engineering & Cyber Defense
    { sku: "ABL-OPEN-CORE", cat: "re", free: true, pillar: "1. Reverse Engineering & Cyber", name: "Ablation Community CLI & CryptoGate Core", displayPrice: "$0 Free", billing: "GPL-3.0 Open Core · Academic & Personal", cm: "Humanitarian / Open Fence", fence: "Core Ablation CLI, Zoe Zero-Cloud Gear-1/Qwen mode (0 cloud tokens), ELF/PE/Mach-O static triage & SARIF 2.1.0 exports.", href: "../ablation/index.html", cta: "Open Ablation ->" },
    { sku: "ABL-PRO-SEAT", cat: "re", free: false, pillar: "1. Reverse Engineering & Cyber", name: "Ablation Pro 37-ISA Workstation", displayPrice: "$149 / mo", billing: "or $1,490 / yr per seat (Save 17%)", cm: "97.0% Contribution Margin", fence: "All 642 modules across 37 ISAs (LoongArch64, PPC32/64, Versal PDI/CDO, WDM, DEX-to-JNI), GEM 3-Pane VDI GUI & commercial copyleft exemption.", href: "https://x.com/nicholasplus", cta: "License via @nicholasplus" },
    { sku: "ABL-ENT-AIRGAP", cat: "re", free: false, pillar: "1. Reverse Engineering & Cyber", name: "Ablation + Unified Defense Team (5 Seats)", displayPrice: "$6,500 / yr", billing: "Includes 5 seats (+$1,100/yr additional)", cm: "96.6% Contribution Margin", fence: "Air-gapped offline bundle, Cerotto C11 incident forensics, Kevlar MCP CDR firewall (:8778), CycloneDX 1.5 CBOM CI gates & priority SLA.", href: "https://x.com/nicholasplus", cta: "Request Enterprise Quote" },

    // Pillar 2: Security Audits & Firmware Advisory
    { sku: "SVC-AUDIT-72H", cat: "services", free: false, pillar: "2. Security Audits & Services", name: "72-Hour CNSA 2.0 & AI-Infra Readiness Audit", displayPrice: "$4,800", billing: "Firm-Fixed-Price (FFP) per repo / enclave", cm: "87.5% Contribution Margin", fence: "Air-gapped static & active zero-bluff cryptographic verification, CycloneDX 1.5 CBOM, SARIF 2.1.0 & prioritized 72-hour migration roadmap.", href: "../audit/index.html", cta: "Inspect Sample Scorecard ->" },
    { sku: "SVC-FW-DEEP", cat: "services", free: false, pillar: "2. Security Audits & Services", name: "Deep Multi-Arch Firmware & Appliance RE Audit", displayPrice: "$24,000", billing: "$18,500 - $45,000 FFP (or $275/hr Oyer T&M)", cm: "88.3% Contribution Margin", fence: "2-4 week deep binary/firmware audit led personally by 5-CVE author Nicholas Michael Kloster across x86-64, ARM64, LA64, PPC, RISC-V & ICS.", href: "../portfolio/index.html", cta: "View 5-CVE Track Record ->" },

    // Pillar 3: Zoe Collaborative Partner LLM & Bio-Math
    { sku: "ZOE-LLM-LOCAL", cat: "llm", free: true, pillar: "3. Zoe Partner LLM & Math", name: "Zoe Local Partner Model & 21 SymPy Theorems", displayPrice: "$0 Free", billing: "100% Local Offline Execution", cm: "Open Science Fence", fence: "Full local ZoeCarbonModel, Theorem 21 Pan-CNS Master Equation solver, all 21 typeset PDFs & 0-token local inference.", href: "../talk/index.html", cta: "Launch Talk Studio ->" },
    { sku: "ZOE-PARTNER-PRO", cat: "llm", free: false, pillar: "3. Zoe Partner LLM & Math", name: "Zoe Partner Pro & 9-Sister KV Shard Burst", displayPrice: "$29 / mo", billing: "or $290 / yr (40% off-peak Sen discount)", cm: "86.9% Contribution Margin", fence: "Hosted 4-lane 19.06x frozen KV-prefix CellGemma/MechGemma queue, synced SHA-384 Vault & multi-paper synthesis.", href: "https://x.com/nicholasplus", cta: "Join Partner Pro" },
    { sku: "ZOE-BIOLAB-SEAT", cat: "llm", free: false, pillar: "3. Zoe Partner LLM & Math", name: "Zoe Preclinical Perturbation R&D Lab Suite", displayPrice: "$399 / mo", billing: "or $3,990 / yr per biotech lab seat", cm: "92.2% Contribution Margin", fence: "Private VPC deployment, batch CellGemma + MechGemma + SINDy perturbation screens & audit-sealed non-clinical receipts.", href: "../partner/index.html", cta: "Open Partner Bench ->" },

    // Pillar 4: Desktop OS (Zoe GEM OS Carbon v5.0)
    { sku: "OS-GEM-OPEN", cat: "desktop_os", free: true, pillar: "4. Computer OS (Zoe GEM OS)", name: "Zoe GEM OS Carbon v5.0 Maker Edition", displayPrice: "$0 Free", billing: "Open ISO & Python/VDI Source", cm: "Community Adoption Fence", fence: "300-DPI Gary Kildall GEM VDI desktop uniting 55 active OS units across 6 non-overlapping workspaces for students & makers.", href: "../systems/index.html#gem-os", cta: "Try GEM OS Live ->" },
    { sku: "OS-GEM-PRO", cat: "desktop_os", free: false, pillar: "4. Computer OS (Zoe GEM OS)", name: "Zoe GEM OS Workstation Pro (Perpetual v5)", displayPrice: "$99", billing: "One-time perpetual v5 workstation license", cm: "96.0% Contribution Margin", fence: "Pre-tuned sovereign RE & mathematical research image, signed SHA-384 updates & hardware driver profile support.", href: "https://x.com/nicholasplus", cta: "Acquire Pro License" },
    { sku: "OS-GEM-FLEET", cat: "desktop_os", free: false, pillar: "4. Computer OS (Zoe GEM OS)", name: "Zoe GEM OS Enterprise Air-Gap Fleet", displayPrice: "$45 / mo", billing: "$540 / yr per managed endpoint", cm: "93.5% Contribution Margin", fence: "CNSA 2.0 hardened fleet policy, offline repository mirror, and centralized cryptographic attestation.", href: "https://x.com/nicholasplus", cta: "Inquire for Fleet" },

    // Pillar 5: Mobile OS & Mobile App
    { sku: "MOB-APP-FREE", cat: "mobile", free: true, pillar: "5. Phone OS & Mobile App", name: "Zoe Mobile Companion App (Android & iOS)", displayPrice: "$0 Free", billing: "Zero Ads · Zero Telemetry", cm: "Universal Pocket Access", fence: "Pocket Talk to Zoe, SafeConvert (24 domains), SHA-384 Vault, Voronoi Sketch & Smart-Glasses Accessibility Bridge.", href: "../systems/index.html#mobile-os", cta: "Preview Mobile App ->" },
    { sku: "MOB-FIELD-PRO", cat: "mobile", free: false, pillar: "5. Phone OS & Mobile App", name: "Zoe Mobile Field Kit Pro + Workstation Sync", displayPrice: "$79 / yr", billing: "$9.99 / mo, $79 / yr, or $199 Lifetime", cm: "92.4% Contribution Margin", fence: "Guided Vision Live HUD, APK DEX-to-JNI inspector, Preclinical SMILES triage & live USB/LAN Workstation L5 Digestion.", href: "../systems/index.html#mobile-os", cta: "Explore Field Kit ->" },
    { sku: "MOB-OS-OEM", cat: "mobile", free: false, pillar: "5. Phone OS & Mobile App", name: "Zoe Mobile OS Provisioned Phone & OEM", displayPrice: "$149", billing: "$0 Open Build | $149 Provisioning | $12/u OEM", cm: "87.9% Contribution Margin", fence: "120Hz LTPO battery-aware Kloster stem governor & Kevlar URI firewall flashed onto supported hardware or licensed to OEMs.", href: "https://x.com/nicholasplus", cta: "OEM / Provision Inquiry" },

    // Pillar 6: Prosthetics & Assistive Couture Hardware
    { sku: "CAD-HUMANITARIAN", cat: "hardware", free: true, pillar: "6. Prosthetics & Wearables", name: "All 19 Maison Zoe & D'Manus-5 CAD Kits", displayPrice: "$0 Forever", billing: "Purpose-Driven Humanitarian Open Release", cm: "100% Patient & Maker Access", fence: "All 114 .STEP, .3MF, .STL files, shaded ISO 128 blueprints, IEEE 315 flex-PCB & C99 firmware free forever for individuals & hospitals.", href: "../couture/index.html", cta: "Download 114 CAD Files ->" },
    { sku: "HW-ORIS-DEVKIT", cat: "hardware", free: false, pillar: "6. Prosthetics & Wearables", name: "PRL-01 / AUR-01 Smart-Glasses Assistive Kit", displayPrice: "$349", billing: "Machined Grade 23 Ti-6Al-4V + Flashed PCB", cm: "63.3% Contribution Margin", fence: "Pre-fabricated extra-oral titanium lip/ear jewelry, Glass-Pod-01 BLE 5.4 temple bridge & calibration jig for assistive R&D labs.", href: "../couture/index.html#specimen-dossier", cta: "Inspect ISO 128 Spec ->" },
    { sku: "HW-DMANUS5-KIT", cat: "hardware", free: false, pillar: "6. Prosthetics & Wearables", name: "D'Manus-5 16-DoF Titanium Hand Research Kit", displayPrice: "$2,850", billing: "Assembled DMLS Ti-6Al-4V + 72 ReSkin Sensors", cm: "60.0% Contribution Margin", fence: "Saves >$20,000 vs $25k+ legacy lab hands (Nagle EVE) while cross-subsidizing $0 humanitarian prosthetic CAD access.", href: "../dmanus5/index.html", cta: "Open Hand Showroom ->" },
    { sku: "HW-OEM-LICENSE", cat: "hardware", free: false, pillar: "6. Prosthetics & Wearables", name: "Maison Zoe Commercial Manufacturing OEM", displayPrice: "$15,000 / yr", billing: "+ 4.5% commercial net unit royalty", cm: "97.0% Contribution Margin", fence: "Dual-license required only for commercial corporations manufacturing and selling physical Maison Zoe hardware at volume.", href: "https://x.com/nicholasplus", cta: "OEM Licensing Desk" }
  ];

  var BOOKS_10 = [
    { rank: "START HERE #1", starter: true, title: "1. The Strategy and Tactics of Pricing (7th Ed., Jul 2023)", authors: "Thomas T. Nagle, Georg Muller, Evert Gruyaert · 360p", isbn: "9781000915969", law: "EVE = P_reference + Delta_V_positive - Delta_V_negative", app: "Master B2B value-based framework: anchors D'Manus-5 ($2,850 vs $25k reference) and Ablation Pro ($1,490/yr) with clean academic/commercial price fences." },
    { rank: "START HERE #2", starter: true, title: "2. Digital Pricing Strategy (Jun 2023)", authors: "Stephan M. Liozu, Andreas Hinterhuber · 340p", isbn: "9781000892888", law: "Good-Better-Best SaaS: Free Core -> Pro ($29-$149/mo) -> Air-Gap ($6,500/yr)", app: "Governs subscription, seat, and API packaging across Zoe Partner LLM, GEM OS, Mobile Field Kit Pro, and Ablation CI/CD." },
    { rank: "START HERE #3", starter: true, title: "3. Purpose-Driven Pricing (Jul 2024)", authors: "Saloni Firasta-Vastani, Jagdish N. Sheth · 178p", isbn: "9781040038970", law: "P_humanitarian_CAD = $0 Forever; Enterprise/OEM cross-subsidy", app: "Aligns pricing with human dignity: patients, amputees, and students get all 19 prosthetic/wearable CAD kits free forever, funded by B2B/OEM licenses." },
    { rank: "PHASE 2 · FOUNDER", starter: false, title: "4. Double Your Price (Mar 2023)", authors: "David Falzani · 250p", isbn: "9781292426358", law: "Price = Reference + gamma * Prevented_Breach_Risk (gamma = 15%-25%)", app: "Eliminates founder underpricing on 5-CVE-caliber deep firmware engagements ($18,500-$45,000 FFP based on enterprise risk reduction)." },
    { rank: "PHASE 2 · PLAYBOOK", starter: false, title: "5. The Pricing Playbook (Apr 2026)", authors: "Ingo Reinhardt · 304p", isbn: "9781394396900", law: "Unified 6-Pillar, 18-SKU CPQ Matrix & <= 30% Discount Cap", app: "Translates scattered inventions (Desktop OS, Phone OS, App, LLM, RE, Prosthetics) into one coherent, non-overlapping product catalog." },
    { rank: "PHASE 3 · MARGIN", starter: false, title: "6. Setting Profitable Prices (Jan 2013)", authors: "Marlene Jensen · 186p", isbn: "9781118502662", law: "CM = (P - VC)/P; Break-Even Hurdle %dQ = -%dP / (CM + %dP)", app: "Verifies >= 60% hardware contribution margin on machined Ti-6Al-4V D'Manus-5 and Smart-Glasses kits before manufacturing." },
    { rank: "PHASE 3 · GOV/CISA", starter: false, title: "7. Cost-Based Pricing (Oct 2012)", authors: "Darrell J. Oyer · 376p", isbn: "9781567263718", law: "R_bill = Direct * (1+Fringe) * (1+OH) * (1+G&A) * (1+Fee) = $275/hr", app: "Provides compliant cost-plus / FFP rate justification for CISA, defense, and critical-infrastructure engagements." },
    { rank: "PHASE 4 · COMPUTE", starter: false, title: "8. Smart Data Pricing (Sep 2014)", authors: "Soumya Sen, Carlee Joe-Wong, Sangtae Ha, Mung Chiang · 536p", isbn: "9781118611661", law: "p(u) = p_0 * (1 + beta * max(0, u - u_0)^2) + 40% Off-Peak + $0 Edge", app: "Prices cloud GPU shard bursts dynamically while rewarding local $0 Eliza/Qwen offload and 9.06x Tosi KV-prefix caching." },
    { rank: "PHASE 4 · SMART", starter: false, title: "9. Smart Pricing (Mar 2010)", authors: "Jagmohan Raju, Z. John Zhang · 224p", isbn: "9780137071920", law: "Voluntary Community Patronage ($nicholasplus) + Enterprise SLA", app: "Combines friction-free open adoption and voluntary Cash App ($nicholasplus) backing with high-assurance B2B contracts." },
    { rank: "ARCHIVE REF", starter: false, title: "10. The Strategy and Tactics of Pricing (5th Ed., Aug 2016)", authors: "Thomas T. Nagle, John Hogan, Joseph Zale · 352p", isbn: "9781351969505", law: "Pocket Price Waterfall: List -> Invoice -> Net Pocket Margin", app: "Historical baseline superseded by the 7th Edition above; retained for strict pocket-price waterfall auditing." }
  ];

  var activeCat = "all";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function renderSkus() {
    var grid = document.getElementById("prSkuGrid");
    if (!grid) return;
    grid.textContent = "";
    CATALOG.forEach(function (item) {
      if (activeCat === "free" && !item.free) return;
      if (activeCat !== "all" && activeCat !== "free" && item.cat !== activeCat) return;

      var card = el("article", "pr-sku-card" + (item.free ? " is-free" : ""));
      var top = el("div", "");
      top.appendChild(el("div", "pr-sku-pillar", item.pillar + " · " + item.sku));
      top.appendChild(el("h3", "", item.name));
      top.appendChild(el("div", "pr-sku-price", item.displayPrice));
      top.appendChild(el("div", "pr-sku-billing", item.billing));
      top.appendChild(el("p", "pr-sku-fence", item.fence));

      var foot = el("div", "pr-sku-foot");
      foot.appendChild(el("span", "", item.cm));
      var link = el("a", "zc-mini-link", item.cta);
      link.href = item.href;
      if (item.href.indexOf("http") === 0) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      foot.appendChild(link);

      card.appendChild(top);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  function renderBooks() {
    var grid = document.getElementById("prBooksGrid");
    if (!grid) return;
    grid.textContent = "";
    BOOKS_10.forEach(function (b) {
      var card = el("article", "pr-book-card" + (b.starter ? " is-starter" : ""));
      var head = el("div", "pr-book-head");
      head.appendChild(el("strong", "", b.rank));
      var a = el("a", "", "O'Reilly ISBN " + b.isbn + " ->");
      a.href = "https://learning.oreilly.com/library/view/-/" + b.isbn + "/";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      head.appendChild(a);

      card.appendChild(head);
      card.appendChild(el("h3", "", b.title));
      card.appendChild(el("div", "zc-kicker-tag", b.authors));
      card.appendChild(el("div", "pr-book-law", b.law));
      card.appendChild(el("p", "pr-sku-fence", b.app));
      grid.appendChild(card);
    });
  }

  function updateCalculators() {
    var ref = parseFloat(document.getElementById("inEveRef").value);
    var diff = parseFloat(document.getElementById("inEveDiff").value);
    var vc = parseFloat(document.getElementById("inJensenVc").value);
    var share = parseFloat(document.getElementById("inCaptureShare").value) / 100.0;

    document.getElementById("valEveRef").textContent = "$" + ref.toLocaleString();
    document.getElementById("valEveDiff").textContent = "+$" + diff.toLocaleString();
    document.getElementById("valJensenVc").textContent = "$" + vc.toLocaleString();
    document.getElementById("valCaptureShare").textContent = Math.round(share * 100) + "%";

    var eve = ref + diff;
    var recPrice = Math.max(vc + 50, Math.round(ref * 0.25 + share * diff));
    var cm = (recPrice - vc) / recPrice;
    var beDrop15 = (-(-0.15) / Math.max(0.05, cm - 0.15)) * 100.0;

    document.getElementById("outTotalEve").textContent = "$" + eve.toLocaleString();
    document.getElementById("outRecPrice").textContent = "$" + recPrice.toLocaleString();
    document.getElementById("outJensenCm").textContent = (cm * 100).toFixed(1) + "%";
    document.getElementById("outJensenBe").textContent = "+" + beDrop15.toFixed(1) + "% vol req.";

    // Calculator B: Oyer Gov Rate + Sen Congestion
    var dl = parseFloat(document.getElementById("inOyerDirect").value);
    var fee = parseFloat(document.getElementById("inOyerFee").value) / 100.0;
    var util = parseFloat(document.getElementById("inSenUtil").value) / 100.0;

    document.getElementById("valOyerDirect").textContent = "$" + dl + "/hr";
    document.getElementById("valOyerFee").textContent = Math.round(fee * 100) + "%";
    document.getElementById("valSenUtil").textContent = Math.round(util * 100) + "%";

    var costLoaded = dl * 1.28 * 1.35 * 1.18;
    var billRate = costLoaded * (1.0 + fee);
    var ffp2Wk = Math.round(billRate * 80);
    var excess = Math.max(0, util - 0.70);
    var burstRate = 0.80 * (1.0 + 3.5 * excess * excess) * (util < 0.40 ? 0.60 : 1.0) / 9.06;

    document.getElementById("outOyerRate").textContent = "$" + billRate.toFixed(0) + " / hr";
    document.getElementById("outOyer2Wk").textContent = "$" + ffp2Wk.toLocaleString();
    document.getElementById("outSenEdge").textContent = "$0.00 (Local)";
    document.getElementById("outSenBurst").textContent = "$" + burstRate.toFixed(3) + " / 1k";
  }

  function init() {
    renderSkus();
    renderBooks();
    updateCalculators();

    document.querySelectorAll("[data-pr-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-pr-cat]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        activeCat = btn.getAttribute("data-pr-cat") || "all";
        renderSkus();
      });
    });

    ["inEveRef", "inEveDiff", "inJensenVc", "inCaptureShare", "inOyerDirect", "inOyerFee", "inSenUtil"].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.addEventListener("input", updateCalculators);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
