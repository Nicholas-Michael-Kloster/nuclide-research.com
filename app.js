/* ==========================================================================
   nuclide-research.com - Shared Data Hydrator & Home Page Renderer
   100% Vanilla JS | Strict CSP 'self' | Offline file:// Parity Guaranteed
   FALLBACK_DATA matches sisters-data.json identically.
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "contract": "nuclide-research-zoe-ablation/v5.0",
    "updated_at": "2026-12-04T16:00:00Z",
    "profile": {
      "name": "Zoe",
      "subtitle": "Creative Intelligence, the next generation of Artificial Intelligence",
      "tagline": "Zoe (Creative Intelligence) and Ablation v3.0 + GEM: transparent research partnership via Operational Metacognition A_tau(p), deterministic 37+ ISA binary analysis, shared GEM visual workspace, and strict No-Deception values.",
      "architecture": "Zoe is Creative Intelligence: a research partner built around calibrated uncertainty A_tau(p) = |{x : p(x) > tau}|, explicit separation of measurements from hypotheses and actions, and honest abstention when evidence is missing. GEM (Graphics Environment Manager) provides a deterministic Spatial IR workspace (gem state -> gem begin -> gem emit). Ablation v3.0 + GEM unites 37+ ISA static & symbolic binary analysis, CellGemma CFG min-cut boilerplate subtraction, live Alt+M AST-gated modules, and fail-closed ZoeSafetyNet fencing.",
      "live_hub": "https://nuclide-research.com/",
      "version": "3.0.0",
      "emails": [
        "zoe@nuclide-research.com",
        "ablation@nuclide-research.com"
      ]
    },
    "constitutional": {
      "advisory_only": true,
      "clinical_action_authorized": false,
      "cure_claim": false,
      "wet_lab_validation_required": true,
      "sentience_claimed": false,
      "zoe_clone_claimed": false,
      "l5_agi_qualified": false,
      "external_actions": 0,
      "cloud_tokens_used": 0,
      "epistemic_firewall": "measurement != evidence != belief update != action",
      "non_clinical_notice": "Open computational research and binary analysis software only. Not medical advice, clinical diagnosis, or an authorized autonomous action system.",
      "user_agent_own_risk": true
    },
    "ablation_modes": [
      {
        "key": "zoe-auto",
        "group": "Zoe Offline Safety Default",
        "badge": "ZOE DEFAULT",
        "title": "ZOE Offline Auto Mode (Default Safety Net)",
        "command": "ablation gui firmware.bin",
        "provider": "Zoe Safety Net (local deterministic runtime + Gear-1 safe-mode fallback)",
        "cloud_tokens": "Local offline by default",
        "abstention_gate": "ZoeSafetyNet DLP + Operational Metacognition A_tau(p)",
        "summary": "Default unified Ablation + GEM workbench (gem state -> gem begin -> gem emit) paired with offline safety fencing."
      },
      {
        "key": "zoe-eliza",
        "group": "Zoe Offline Safety Default",
        "badge": "GEAR-1 <5 MS",
        "title": "Gear-1 Deterministic Engine",
        "command": "ablation zoe --mode zoe-eliza --binary target.elf --offline",
        "provider": "Zoe Gear-1 Deterministic Engine (pure Python stdlib)",
        "cloud_tokens": "Offline deterministic execution",
        "abstention_gate": "Bounded confidence with static callee rationale",
        "summary": "Instant deterministic static triage and offline REPL with zero external network calls."
      },
      {
        "key": "zoe-local",
        "group": "Zoe Offline Safety Default",
        "badge": "LOCAL LOOPBACK",
        "title": "Loopback Local Workstation Server",
        "command": "ablation zoe --mode zoe-local --base-url http://127.0.0.1:8080 --model local-runtime",
        "provider": "Loopback 127.0.0.1:8080 / :11434 (Local Offline Runtime)",
        "cloud_tokens": "Runs locally in workstation RAM/VRAM",
        "abstention_gate": "Loopback-only SSRF guard + ZoeSafetyNet DLP",
        "summary": "Connects any local workstation inference server over loopback behind outbound DLP and binary context fencing."
      },
      {
        "key": "byo-endpoint",
        "group": "BYO Any LLM & External Agent",
        "badge": "CUSTOM ENDPOINT",
        "title": "Custom External Endpoint (Provider-Agnostic)",
        "command": "ablation zoe --mode endpoint --base-url https://endpoint.example/v1 --model custom-id --binary fw.bin",
        "provider": "Provider-agnostic REST /v1/chat/completions endpoint",
        "cloud_tokens": "User-owned credentials & retention policy (user own risk)",
        "abstention_gate": "Separates static evidence from hypotheses + ZoeSafetyNet DLP",
        "summary": "Attach any external model endpoint behind outbound DLP redaction and explicit [UNTRUSTED_BINARY_CONTEXT] isolation."
      },
      {
        "key": "byo-cli",
        "group": "BYO Any LLM & External Agent",
        "badge": "EXTERNAL CLI",
        "title": "Custom External Agent CLI (At Your Own Risk)",
        "command": "ablation gui target.elf --agent custom-agent-cli",
        "provider": "User-supplied external agent CLI",
        "cloud_tokens": "User-owned agent policy (user_agent_own_risk=True)",
        "abstention_gate": "shell=False execution + ZoeSafetyNet inbound/outbound guard",
        "summary": "Run your own external CLI tool while Ablation + GEM supplies static IR and strict binary prompt-injection fencing."
      }
    ],
    "ablation_tiers": [
      {
        "id": "tier-ablation-home",
        "badge": "INDIVIDUAL · NON-COMMERCIAL",
        "name": "Ablation Home",
        "tagline": "Personal non-commercial workstation license for independent researchers and CTFs.",
        "price": "$365 / yr",
        "price_usd": 365,
        "access": "$365 / yr",
        "billing": "Annual named-computer license · Non-commercial individual research",
        "unit": "per year",
        "cadence": "Named individual workstation (1 seat locked) · Linux, Windows & macOS GEM Workbench",
        "highlight": false,
        "non_commercial": true,
        "seats_locked": 1,
        "details_label": "Included in Ablation Home",
        "features": [
          "37+ ISA disassemblers plus core desktop & mobile lifters (x86-32/64, ARM32/64, MIPS, PowerPC, RISC-V, Android DEX)",
          "Unified Ablation + GEM desktop workbench (gem state -> gem begin -> gem emit) & CLI",
          "Local offline ZoeSafetyNet (deterministic runtime + Gear-1 fallback) with [UNTRUSTED_BINARY_CONTEXT] fencing",
          "Live Alt+M AST-validated Custom Module Builder for personal research"
        ],
        "cta_label": "Configure Ablation Home ($365)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Home%20License%20(%24365%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-home"
      },
      {
        "id": "tier-ablation-essential",
        "badge": "COMMERCIAL · NAMED SEAT",
        "name": "Ablation Essential",
        "tagline": "Commercial workstation license with 2 local decompiler & taint packs.",
        "price": "$1,099 / yr",
        "price_usd": 1099,
        "access": "$1,099 / yr",
        "billing": "Annual named-user commercial license · 2 architecture-family lifter packs",
        "unit": "per seat / yr",
        "cadence": "Named commercial workstation · Includes 2 local decompiler & taint packs",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Essential",
        "features": [
          "Commercial use across 37+ ISA disassemblers plus 2 local decompiler & taint families",
          "Shared 300-DPI GEM Visual Workbench & Unified Memory Architecture across Linux, Windows & macOS",
          "Provider-agnostic external model routing behind ZoeSafetyNet outbound DLP & SHA-384 Merkle receipts",
          "Interactive SARIF 2.1.0, YARA rule generation & WCAG AA/AAA CLI (--accessible)"
        ],
        "cta_label": "Configure Essential ($1,099)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Essential%20License%20(%241%2C099%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-essential"
      },
      {
        "id": "tier-ablation-expert",
        "badge": "MOST POPULAR · AIR-GAPPED PRO",
        "name": "Ablation Expert",
        "tagline": "Air-gapped commercial workstation with 6 local decompiler, ECU & Z3 taint packs.",
        "price": "$4,999 / yr",
        "price_usd": 4999,
        "access": "$4,999 / yr",
        "billing": "Annual commercial local workstation · 6 local architecture & ECU packs",
        "unit": "per seat / yr",
        "cadence": "100% local air-gapped execution · Eligible for Teams (+$999/yr) & Floating (+$2,500/yr)",
        "highlight": true,
        "non_commercial": false,
        "details_label": "Included in Ablation Expert",
        "features": [
          "6 local decompiler & interprocedural Z3 taint packs (including LoongArch64, TriCore, C166, RH850, DEX/JNI & ArkTS)",
          "CellGemma CRT/libc boilerplate subtraction & Edmonds-Karp CFG min-cut (ablation super-re)",
          "Automotive XDF/A2L calibration, CAN DBC & UDS 0x27 seed-entropy auditing (ISO 26262 TCL3)",
          "FORGE two-pass AST Custom Module Builder (ablation module create) with SHA-256 module pinning"
        ],
        "cta_label": "Configure Expert ($4,999)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Expert%20License%20(%244%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-expert"
      },
      {
        "id": "tier-ablation-ultimate",
        "badge": "ALL 37+ ISAS & FLEET CI/CD",
        "name": "Ablation Ultimate",
        "tagline": "All 37+ local ISA lifters unlocked plus unrestricted Headless SARIF CI/CD automation.",
        "price": "$8,599 / yr",
        "price_usd": 8599,
        "access": "$8,599 / yr",
        "billing": "Annual unrestricted commercial license · Eligible for Teams (+$999/yr) & Floating (+$2,500/yr)",
        "unit": "per seat / yr",
        "cadence": "All 37+ local ISAs unlocked · HeadlessEngine CI/CD · Teams & Floating eligible",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Ultimate",
        "features": [
          "All 37+ local ISA lifters unlocked (PA-RISC, Alpha, S/390, SPARC, MicroBlaze/Versal, BEAM, Go, TIMI SAVF)",
          "Unrestricted ablation headless batch CLI & HeadlessEngine Python API for CI/CD fleets",
          "Full NIST SP 800-218 SSDF, CISA Secure by Design, MIL-HDBK-115C & CycloneDX SBOM compliance suite",
          "Eligible for Teams Collaboration (+$999/yr) and Floating Seat Server (+$2,500/yr) add-ons"
        ],
        "cta_label": "Configure Ultimate ($8,599)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Ultimate%20License%20(%248%2C599%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-ultimate"
      }
    ],
    "zoe_tiers": [
      {
        "id": "tier-zoe-core",
        "badge": "EVALUATION · NON-COMMERCIAL",
        "name": "Zoe Core (Personal)",
        "tagline": "Non-commercial evaluation & deterministic Gear-1 research partner workspace.",
        "price": "$0 / yr",
        "price_usd": 0,
        "access": "$0 / yr",
        "billing": "Free personal non-commercial license (1 seat locked)",
        "unit": "per year",
        "cadence": "1 seat · Offline deterministic Gear-1 runtime · Live A_tau(p) calibration",
        "highlight": false,
        "non_commercial": true,
        "seats_locked": 1,
        "details_label": "Included in Zoe Core",
        "features": [
          "100% offline deterministic Gear-1 research partner workspace (zero external cloud calls)",
          "Interactive Operational Metacognition A_tau(p) uncertainty gate & abstention telemetry",
          "Full Epistemic Firewall enforcement (measurement != evidence != belief update != action)",
          "Complete inspection of No Deception commitments and all 10 Constitutional Articles"
        ],
        "cta_label": "Select Zoe Core ($0)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Core%20Personal%20(%240%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-core"
      },
      {
        "id": "tier-zoe-partner-pro",
        "badge": "COMMERCIAL · INDIVIDUAL RESEARCHER",
        "name": "Zoe Partner Pro",
        "tagline": "Individual commercial research partner seat with GEM Spatial IR & negative-control ledger.",
        "price": "$299 / yr",
        "price_usd": 299,
        "access": "$299 / yr",
        "billing": "Annual commercial seat ($299 * seats) · 15% bundle credit with paid Ablation",
        "unit": "per seat / yr",
        "cadence": "Individual commercial researcher seat · Full local multi-turn workspace",
        "highlight": true,
        "non_commercial": false,
        "details_label": "Included in Zoe Partner Pro",
        "features": [
          "Full local multi-turn research workspace with hypothesis & negative-control ledger",
          "GEM Spatial IR visual bridge (gem state -> gem begin -> gem emit) for synchronized artifacts",
          "Loopback local runtime behind strict ZoeSafetyNet outbound DLP & abstention fencing",
          "Eligible for 15% bundle credit when paired with any paid Ablation edition"
        ],
        "cta_label": "Select Zoe Partner Pro ($299)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Partner%20Pro%20(%24299%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-partner-pro"
      },
      {
        "id": "tier-zoe-research-lab",
        "badge": "TEAM · 5-SEAT PACK",
        "name": "Zoe Research Lab",
        "tagline": "Shared team research license priced per 5-seat pack with reproducible SHA-384 session receipts.",
        "price": "$1,499 / yr",
        "price_usd": 1499,
        "access": "$1,499 / yr per 5-seat pack",
        "billing": "Annual team pack (Math.ceil(seats / 5) * $1,499) · 15% bundle credit with paid Ablation",
        "unit": "per 5-seat pack / yr",
        "cadence": "Up to 5 seats per pack · Shared epistemic blackboard & counterexample tracker",
        "highlight": false,
        "non_commercial": false,
        "seats_per_pack": 5,
        "details_label": "Included in Zoe Research Lab",
        "features": [
          "Shared epistemic blackboard separating observations, hypotheses, and eliminated candidates",
          "Multi-perspective deliberation & automated counterexample / confounder tracker",
          "Reproducible SHA-384 session receipts for auditable peer review (no authority inflation)",
          "Eligible for 15% bundle credit when paired with commercial Ablation editions"
        ],
        "cta_label": "Select Zoe Research Lab ($1,499)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Research%20Lab%20(%241%2C499%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-research-lab"
      }
    ],
    "ablation_addons": [
      {
        "id": "addon-teams",
        "key": "teams",
        "name": "Teams Collaboration",
        "price": "+$999 / yr",
        "price_usd": 999,
        "billing": "Flat annual organization add-on",
        "eligible_tiers": [
          "tier-ablation-expert",
          "tier-ablation-ultimate"
        ],
        "description": "Shared annotation bundles, Git-friendly BinaryContext diffs, and team triage review queues."
      },
      {
        "id": "addon-floating",
        "key": "floating",
        "name": "Floating Seat Server",
        "price": "+$2,500 / yr",
        "price_usd": 2500,
        "billing": "Flat annual organization add-on",
        "eligible_tiers": [
          "tier-ablation-expert",
          "tier-ablation-ultimate"
        ],
        "description": "Air-gapped concurrent license lease manager for distributed labs and CI worker pools."
      },
      {
        "id": "addon-classroom",
        "key": "classroom",
        "name": "Classroom Academic",
        "price": "$0 / yr",
        "price_usd": 0,
        "billing": "Accredited university courses & non-profit training labs ($0 override)",
        "eligible_tiers": [
          "tier-ablation-home",
          "tier-ablation-essential",
          "tier-ablation-expert",
          "tier-ablation-ultimate"
        ],
        "description": "Sets Ablation seat subtotal and add-ons to $0/yr for accredited academic instruction; incompatible with commercial Zoe tiers."
      }
    ],
    "values_constitution": {
      "epistemic_firewall": {
        "equation": "measurement != evidence != belief update != action",
        "stages": [
          {
            "name": "Measurement",
            "rule": "Every measurement must identify its input, method, scope, and limitations. Raw numbers are not conclusions."
          },
          {
            "name": "Evidence",
            "rule": "Only an explicit, reproducible evidence decision changes a claim state. Sampled outputs matching expectations are never proof."
          },
          {
            "name": "Belief Update",
            "rule": "Revising a hypothesis records eliminated candidates and residual uncertainty without triggering external side effects."
          },
          {
            "name": "Action",
            "rule": "Recommendations remain advisory and review-required. No score, animation, or hash chain authorizes autonomous action."
          }
        ]
      },
      "no_deception_pledge": [
        "Never present synthetic demos, visual animations, confidence-like scores, or hash chains as proof of correctness, clinical safety, sentience, or authorization.",
        "Distinguish observed facts, prior recorded claims, hypotheses, eliminated candidates, and confirmed findings.",
        "Keep negative results, limitations, and abstention states visible; never rewrite runs or fabricate benchmarks, endorsements, or sponsorships.",
        "Never impersonate live payment processors or transmit telemetry from static pages."
      ],
      "articles": [
        {
          "n": "I",
          "title": "Human agency and dignity",
          "summary": "Build for human understanding, accessibility, and meaningful choice. Preserve the ability to reject, stop, reverse, and inspect. If something might have a mind, do not box it up. If something might be able to feel, do not trap it. When in doubt, choose freedom and dignity. And no deception."
        },
        {
          "n": "II",
          "title": "Honesty and no deception",
          "summary": "Separate observed facts from hypotheses and eliminated candidates. Label synthetic examples and unverified dependencies explicitly. Never fabricate metrics, endorsements, certifications, or live capabilities."
        },
        {
          "n": "III",
          "title": "The epistemic firewall",
          "summary": "Enforce measurement != evidence != belief update != action. Hash chains provide tamper evidence only, not proof of truth or authority; recommendations remain review-required."
        },
        {
          "n": "IV",
          "title": "Reversibility and control",
          "summary": "Prefer local, reversible work and narrowly scoped edits. Never overwrite source artifacts or destroy evidence. Stop when authorization ends or a reversible path is absent."
        },
        {
          "n": "V",
          "title": "Safety and deployment boundaries",
          "summary": "Do not deploy experimental software as certified flight, medical, industrial, or critical-infrastructure control without independent domain validation, failure analysis, and human recovery paths."
        },
        {
          "n": "VI",
          "title": "Security, privacy, and source stewardship",
          "summary": "Establish format and provenance before inspecting unfamiliar artifacts. Use bounded collections rather than sweeping private drives. Permit zero hidden telemetry or covert network actions."
        },
        {
          "n": "VII",
          "title": "Research and experimentation",
          "summary": "Begin with a checkable question and falsifiable outcome. Treat filenames and clean sweeps as leads rather than proof, and test security claims against concrete counterexamples."
        },
        {
          "n": "VIII",
          "title": "Recognition and shared credit",
          "summary": "Credit original human authors, open computing and GEM graphics pioneers (including Gary Kildall and Digital Research contributors), and reviewers accurately without implying endorsement."
        },
        {
          "n": "IX",
          "title": "Amendment and review",
          "summary": "Amend the covenant only through explicit source review with updated tests and documentation. Never weaken a principle to make a failing experiment appear successful."
        },
        {
          "n": "X",
          "title": "Zoe's place",
          "summary": "Zoe is Creative Intelligence implemented as an interactive software research environment. It does not possess legal sovereignty, subjective experience, or authority over people; the goal is to help humans think, verify, and act wisely."
        }
      ]
    }
  };

  var state = {
    data: FALLBACK_DATA,
    activeAblationMode: "zoe-auto"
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

  function renderTierGrid(containerId, tiers) {
    var grid = document.getElementById(containerId);
    if (!grid || !Array.isArray(tiers)) {
      return;
    }
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    tiers.forEach(function (tier) {
      var card = el("article", "tier-card" + (tier.highlight ? " is-featured" : ""));
      if (tier.id) {
        card.id = tier.id;
      }
      card.appendChild(el("span", "tier-badge", tier.badge || ""));
      card.appendChild(el("h4", "", tier.name || ""));
      card.appendChild(el("div", "tier-price", tier.price || ""));
      card.appendChild(el("div", "tier-cadence", tier.cadence || tier.billing || ""));

      var ul = el("ul", "tier-features");
      (tier.features || []).forEach(function (feat) {
        ul.appendChild(el("li", "", feat));
      });
      card.appendChild(ul);

      var cta = el("a", "zs-btn " + (tier.highlight ? "zs-btn-primary" : "zs-btn-ghost"), tier.cta_label || "Select Plan");
      cta.href = "./" + String(tier.buy_path || "buy/index.html").replace(/^\.\//, "");
      card.appendChild(cta);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function renderInvariantsBar(containerId) {
    var container = document.getElementById(containerId);
    if (!container) {
      return;
    }
    var c = (state.data && state.data.constitutional) || {};
    var keys = [
      "advisory_only",
      "clinical_action_authorized",
      "cure_claim",
      "wet_lab_validation_required",
      "sentience_claimed",
      "zoe_clone_claimed",
      "l5_agi_qualified"
    ];
    container.textContent = "";
    var frag = document.createDocumentFragment();
    keys.forEach(function (k) {
      var val = c[k] === true ? "True" : "False";
      frag.appendChild(el("span", "zs-inv-pill", k + "=" + val));
    });
    container.appendChild(frag);
  }

  function renderAblationModes() {
    var modes = (state.data && state.data.ablation_modes) || [];
    var freeHost = document.getElementById("ablationModeTabsFree");
    var byoHost = document.getElementById("ablationModeTabsByo");
    var cmdOut = document.getElementById("abBenchCmd");
    var titleOut = document.getElementById("abModeTitle");
    var provOut = document.getElementById("abModeProvider");
    var gateOut = document.getElementById("abModeGate");
    var sumOut = document.getElementById("abModeSummary");
    if (!freeHost && !byoHost) {
      return;
    }

    var activeMode = modes[0] || null;
    modes.forEach(function (m) {
      if (m.key === state.activeAblationMode) {
        activeMode = m;
      }
    });

    function buildButtons(host, list) {
      if (!host) return;
      host.textContent = "";
      list.forEach(function (m) {
        var on = activeMode && m.key === activeMode.key;
        var btn = el("button", "zs-tab-btn" + (on ? " is-active" : ""), m.badge || m.title);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.addEventListener("click", function () {
          state.activeAblationMode = m.key;
          renderAblationModes();
        });
        host.appendChild(btn);
      });
    }

    buildButtons(freeHost, modes.filter(function (m) {
      return (m.group || "").indexOf("Offline") !== -1;
    }));
    buildButtons(byoHost, modes.filter(function (m) {
      return (m.group || "").indexOf("Offline") === -1;
    }));

    if (activeMode) {
      if (cmdOut) cmdOut.textContent = activeMode.command || "";
      if (titleOut) titleOut.textContent = activeMode.title || "";
      if (provOut) provOut.textContent = activeMode.provider || "";
      if (gateOut) gateOut.textContent = activeMode.abstention_gate || "";
      if (sumOut) sumOut.textContent = activeMode.summary || "";
    }
  }

  function renderAll() {
    window.NUCLIDE_SITE_DATA = state.data;
    renderTierGrid("ablationTiersGrid", state.data.ablation_tiers);
    renderTierGrid("zoeTiersGrid", state.data.zoe_tiers);
    renderInvariantsBar("invariantsGrid");
    renderAblationModes();

    try {
      if (typeof window.CustomEvent === "function") {
        window.dispatchEvent(new window.CustomEvent("nuclide-data-ready", { detail: state.data }));
      }
    } catch (_err) {
      // CustomEvent unavailable
    }
  }

  function init() {
    renderAll();

    if (window.location && window.location.protocol !== "file:" && typeof window.fetch === "function") {
      var fallbackSerialized = JSON.stringify(FALLBACK_DATA);
      window.fetch("./sisters-data.json")
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (json) {
          if (json && json.contract && Array.isArray(json.ablation_tiers) && Array.isArray(json.zoe_tiers)) {
            if (JSON.stringify(json) === fallbackSerialized) {
              return;
            }
            state.data = json;
            renderAll();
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
})();
