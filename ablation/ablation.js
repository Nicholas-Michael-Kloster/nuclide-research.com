/* ==========================================================================
   nuclide-research.com/ablation - Ablation v3.0 + GEM Showcase Client
   100% Vanilla JS | Zero External CDNs | Offline file:// Parity Guaranteed
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_DATA = {
    "contract": "nuclide-research-zoe-ablation/v5.0",
    "updated_at": "2026-12-07T22:24:00Z",
    "profile": {
      "name": "Zoe",
      "subtitle": "Creative Intelligence",
      "tagline": "Zoe (Creative Intelligence) and Ablation v3.0 + GEM: transparent research partnership that knows when to answer, ask, or abstain, deterministic 37+ ISA binary analysis, shared GEM visual workspace, and strict No-Deception values.",
      "architecture": "Who is Zoe? Creative Intelligence: a research partner that separates observations from guesses, compares competing explanations, and abstains honestly when evidence is missing. GEM (Graphics Environment Manager) provides a deterministic Spatial IR workspace (gem state -> gem begin -> gem emit). Ablation v3.0 + GEM unites 37+ ISA static & symbolic binary analysis, CellGemma CFG min-cut boilerplate subtraction, live Alt+M AST-gated modules, and fail-closed ZoeSafetyNet fencing.",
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
        "abstention_gate": "ZoeSafetyNet DLP + Answer / Ask / Abstain Gate",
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
        "badge": "INDIVIDUAL \u00b7 NON-COMMERCIAL",
        "name": "Ablation Home",
        "tagline": "Private non-commercial workstation license for independent binary verification.",
        "price": "$2,499 / yr",
        "price_usd": 2499,
        "access": "$2,499 / yr",
        "billing": "Annual named-computer license \u00b7 Non-commercial individual research",
        "unit": "per year",
        "cadence": "Named individual workstation (1 seat locked) \u00b7 Linux, Windows & macOS GEM Workbench",
        "highlight": false,
        "non_commercial": true,
        "seats_locked": 1,
        "details_label": "Included in Ablation Home",
        "features": [
          "37+ ISA disassemblers plus core desktop & mobile lifters",
          "Unified Ablation + GEM workbench (gem state/begin/emit) & CLI",
          "Local offline ZoeSafetyNet with [UNTRUSTED_BINARY_CONTEXT] binary fencing",
          "Live Alt+M AST-validated Custom Module Builder"
        ],
        "cta_label": "Configure Ablation Home ($2,499)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Home%20License%20(%242%2C499%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-home"
      },
      {
        "id": "tier-ablation-essential",
        "badge": "COMMERCIAL \u00b7 NAMED SEAT",
        "name": "Ablation Essential",
        "tagline": "Commercial workstation license with 2 local decompiler & taint packs.",
        "price": "$6,999 / yr",
        "price_usd": 6999,
        "access": "$6,999 / yr",
        "billing": "Annual named-user commercial license \u00b7 2 architecture-family lifter packs",
        "unit": "per seat / yr",
        "cadence": "Named commercial workstation \u00b7 Includes 2 local decompiler & taint packs",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Essential",
        "features": [
          "Commercial 37+ ISA disassemblers plus 2 decompiler packs",
          "Shared 300-DPI GEM Visual Workbench across three OSes",
          "BYO endpoint routing behind DLP & SHA-384 receipts",
          "SARIF 2.1.0, YARA generation & WCAG --accessible CLI"
        ],
        "cta_label": "Configure Essential ($6,999)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Essential%20License%20(%246%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-essential"
      },
      {
        "id": "tier-ablation-expert",
        "badge": "MOST POPULAR \u00b7 AIR-GAPPED PRO",
        "name": "Ablation Expert",
        "tagline": "Air-gapped commercial workstation with 6 local decompiler, ECU & Z3 taint packs.",
        "price": "$19,999 / yr",
        "price_usd": 19999,
        "access": "$19,999 / yr",
        "billing": "Annual commercial local workstation \u00b7 6 local architecture & ECU packs",
        "unit": "per seat / yr",
        "cadence": "100% local air-gapped execution \u00b7 Eligible for Teams (+$4,999/yr) & Floating (+$9,999/yr)",
        "highlight": true,
        "non_commercial": false,
        "details_label": "Included in Ablation Expert",
        "features": [
          "6 local decompiler & interprocedural Z3 taint packs",
          "CellGemma boilerplate subtraction & Edmonds-Karp CFG min-cut",
          "Automotive XDF/A2L, CAN DBC & ISO 26262 TCL3",
          "FORGE two-pass AST modules with SHA-256 registry pinning"
        ],
        "cta_label": "Configure Expert ($19,999)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Expert%20License%20(%2419%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-expert"
      },
      {
        "id": "tier-ablation-ultimate",
        "badge": "ALL 37+ ISAS & FLEET CI/CD",
        "name": "Ablation Ultimate",
        "tagline": "All 37+ local ISA lifters unlocked plus unrestricted Headless SARIF CI/CD automation.",
        "price": "$39,999 / yr",
        "price_usd": 39999,
        "access": "$39,999 / yr",
        "billing": "Annual unrestricted commercial license \u00b7 Eligible for Teams (+$4,999/yr) & Floating (+$9,999/yr)",
        "unit": "per seat / yr",
        "cadence": "All 37+ local ISAs unlocked \u00b7 HeadlessEngine CI/CD \u00b7 Teams & Floating eligible",
        "highlight": false,
        "non_commercial": false,
        "details_label": "Included in Ablation Ultimate",
        "features": [
          "All 37+ local ISA lifters unlocked across architectures",
          "Unrestricted HeadlessEngine Python API & CI/CD batch CLI",
          "NIST SP 800-218 SSDF, MIL-HDBK-115C & CycloneDX SBOM",
          "Teams (+$4,999/yr) & Floating Server (+$9,999/yr) eligible"
        ],
        "cta_label": "Configure Ultimate ($39,999)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Ablation%20Ultimate%20License%20(%2439%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-ablation-ultimate"
      }
    ],
    "zoe_tiers": [
      {
        "id": "tier-zoe-atelier",
        "badge": "PRIVATE \u00b7 1 SEAT",
        "name": "Zoe Atelier",
        "tagline": "Private workstation license for deterministic Gear-1 research and Creative Director review.",
        "price": "$1,999 / yr",
        "price_usd": 1999,
        "access": "$1,999 / yr",
        "billing": "Private individual license (1 seat locked) \u00b7 15% bundle credit with paid Ablation",
        "unit": "per year",
        "cadence": "1 private seat \u00b7 Offline deterministic Gear-1 runtime \u00b7 Answer / Ask / Abstain gate",
        "highlight": false,
        "non_commercial": true,
        "seats_locked": 1,
        "details_label": "Included in Zoe Atelier",
        "features": [
          "100% offline deterministic Gear-1 research partner workspace",
          "Interactive Answer, Ask, or Abstain uncertainty gate",
          "Full Epistemic Firewall enforcement across every session",
          "Aesthetics Extractor, 10-law Creative Director & 10 Articles"
        ],
        "cta_label": "Select Zoe Atelier ($1,999)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Atelier%20(%241%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-atelier"
      },
      {
        "id": "tier-zoe-partner-pro",
        "badge": "COMMERCIAL \u00b7 INDIVIDUAL RESEARCHER",
        "name": "Zoe Partner Pro",
        "tagline": "Individual commercial research partner seat with GEM Spatial IR & negative-control ledger.",
        "price": "$4,999 / yr",
        "price_usd": 4999,
        "access": "$4,999 / yr",
        "billing": "Annual commercial seat ($4,999 * seats) \u00b7 15% bundle credit with paid Ablation",
        "unit": "per seat / yr",
        "cadence": "Individual commercial researcher seat \u00b7 Full local multi-turn workspace",
        "highlight": true,
        "non_commercial": false,
        "details_label": "Included in Zoe Partner Pro",
        "features": [
          "Local multi-turn workspace with negative-control hypothesis ledger",
          "GEM Spatial IR bridge for synchronized research artifacts",
          "Loopback local runtime behind ZoeSafetyNet DLP fencing",
          "15% bundle credit paired with any Ablation edition"
        ],
        "cta_label": "Select Zoe Partner Pro ($4,999)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Partner%20Pro%20(%244%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-partner-pro"
      },
      {
        "id": "tier-zoe-research-lab",
        "badge": "TEAM \u00b7 5-SEAT PACK",
        "name": "Zoe Research Lab",
        "tagline": "Shared team research license priced per 5-seat pack with reproducible SHA-384 session receipts.",
        "price": "$19,999 / yr",
        "price_usd": 19999,
        "access": "$19,999 / yr per 5-seat pack",
        "billing": "Annual team pack (Math.ceil(seats / 5) * $19,999) \u00b7 15% bundle credit with paid Ablation",
        "unit": "per 5-seat pack / yr",
        "cadence": "Up to 5 seats per pack \u00b7 Shared epistemic blackboard & counterexample tracker",
        "highlight": false,
        "non_commercial": false,
        "seats_per_pack": 5,
        "details_label": "Included in Zoe Research Lab",
        "features": [
          "Shared epistemic blackboard separating observations and hypotheses",
          "Multi-perspective deliberation & automated counterexample confounder tracker",
          "Reproducible SHA-384 session receipts for auditable peer review",
          "15% bundle credit paired with commercial Ablation editions"
        ],
        "cta_label": "Select Zoe Research Lab ($19,999)",
        "cta_href": "mailto:zoe@nuclide-research.com?subject=Zoe%20Research%20Lab%20(%2419%2C999%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-zoe-research-lab"
      }
    ],
    "ablation_addons": [
      {
        "id": "addon-teams",
        "key": "teams",
        "name": "Teams Collaboration",
        "price": "+$4,999 / yr",
        "price_usd": 4999,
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
        "price": "+$9,999 / yr",
        "price_usd": 9999,
        "billing": "Flat annual organization add-on",
        "eligible_tiers": [
          "tier-ablation-expert",
          "tier-ablation-ultimate"
        ],
        "description": "Air-gapped concurrent license lease manager for distributed labs and CI worker pools."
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
    },
    "research_slides": {
      "contract": "nuclide-research-slides-manifest/v1",
      "deck_count": 9,
      "total_slides": 60,
      "route": "slides/index.html",
      "areas": [
        {
          "order": 1,
          "id": "algorithms-info-theory",
          "title": "Algorithms & Information Theory",
          "sister_lead": "sage",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 2,
          "id": "machine-intelligence-calibration",
          "title": "Machine Intelligence & Calibration",
          "sister_lead": "zoe",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 3,
          "id": "systems-os-infrastructure",
          "title": "Systems & OS Infrastructure",
          "sister_lead": "tosi",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 4,
          "id": "formal-verification-safety",
          "title": "Formal Verification, Binary Analysis & Safety",
          "sister_lead": "mono",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 5,
          "id": "computational-biology-proteomics",
          "title": "Computational Biology & Structural Proteomics",
          "sister_lead": "flora",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 6,
          "id": "spatial-geometry-biomechanics",
          "title": "Spatial Geometry & Biomechanics",
          "sister_lead": "tetra",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 7,
          "id": "optics-audio-multimodal",
          "title": "Optics, Audio & Multimodal Perception",
          "sister_lead": "lumen",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        },
        {
          "order": 8,
          "id": "human-ai-creative-design",
          "title": "Human-AI Creative Design & Editorial Craft",
          "sister_lead": "gemma",
          "slide_count": 6,
          "nda_licensing_path": "buy/index.html"
        }
      ],
      "nda_licensing_path": "buy/index.html"
    },
    "zoe_swellmark": {
      "contract": "nuclide-zoe-swellmark-summary/v1",
      "source_commit": "7b7ba8711946af2c642e451a04ed5ede285d6b15",
      "verification": {
        "tests_passed": "99/99",
        "test_breakdown": "52/52 global + 47/47 core",
        "max_quadrature_error": "1.510e-14",
        "slsqp_overrides": "0/30",
        "zipfian_pareto_win": {
          "tail_leak": "0.0%",
          "expected_q": 1.447,
          "bandpass_window_score": 0.892
        },
        "variational_kkt_failures": "0/277"
      },
      "poetic_resonance": {
        "engine": "Proprietary clean-room prosodic resonance and surprise-balance engine"
      },
      "creative_director": {
        "design_laws": 10,
        "critique_template_parts": 4,
        "density_dial_modes": [
          "luxury",
          "editorial",
          "utility"
        ]
      },
      "honeycomb_council": {
        "lead": "Zoe (0,0)",
        "support": "Sage (-1,1)",
        "verifier": "Mono (2,-1)"
      }
    },
    "autonomy_lab": {
      "contract": "nuclide-zoe-autonomy-lab/v1",
      "route": "autonomy-lab/index.html",
      "tests_passed": "113/113",
      "pytest_duration_s": 6.12,
      "normalized_rulers": 5,
      "normalization_bounds": "0 to 1 calibrated bounds",
      "max_quadrature_error_vs_decimal50": "3.331e-16",
      "tomography_grid": "6 core domains x 4 difficulties + invariance & counterfactual Behavioral Tomography Scanner",
      "arena_and_debate": "Multi-Backend Simultaneous Arena + Primary Judge & Skeptical Referee debate"
    },
    "autonomy_tiers": [
      {
        "id": "tier-autonomy-lab",
        "badge": "COMMERCIAL \u00b7 1 SEAT",
        "name": "Swellmark Autonomy Lab License",
        "tagline": "Single-seat workstation license for normalized layer-cake evaluation rulers, Behavioral Tomography, and multi-backend arena audits.",
        "price": "$7,500 / yr",
        "price_usd": 7500,
        "access": "$7,500 / yr",
        "billing": "Annual commercial single-seat license (1 seat locked)",
        "unit": "per year",
        "cadence": "1 seat locked \u00b7 5 normalized layer-cake rulers & Behavioral Tomography suite",
        "highlight": false,
        "non_commercial": false,
        "seats_locked": 1,
        "pack_type": null,
        "features": [
          "All 5 normalized layer-cake evaluation rulers with < 1e-12 parity",
          "Primary Judge and Skeptical Referee disagreement audit logs",
          "6-domain x 4-difficulty Behavioral Tomography heatmaps and radar exports",
          "100% offline deterministic verification with zero external telemetry"
        ],
        "cta_label": "Select Autonomy Lab ($7,500)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Swellmark%20Autonomy%20Lab%20License%20(%247%2C500%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-autonomy-lab"
      },
      {
        "id": "tier-autonomy-edge-pro",
        "badge": "MOST POPULAR \u00b7 PER BENCH SEAT",
        "name": "GAM-1 Edge SDK & C++/C99/Rust License",
        "tagline": "Commercial bench seat for deterministic biomechanics, bandpass kernels, and cross-language C++/C99/Rust parity libraries.",
        "price": "$18,500 / yr",
        "price_usd": 18500,
        "access": "$18,500 / yr per bench seat",
        "billing": "Annual commercial bench seat ($18,500 * seats)",
        "unit": "per bench seat / yr",
        "cadence": "Scales per bench seat \u00b7 C99/C++17/Rust parity libraries (< 1e-12)",
        "highlight": true,
        "non_commercial": false,
        "seats_locked": null,
        "pack_type": null,
        "features": [
          "Production C99/C++17/Rust crates with < 1e-12 cross-language parity",
          "ASan/UBSan-verified GAM-1 spatial biomechanics and kinematics kernels",
          "Proprietary bandpass optimizer and clean-room prosodic resonance module",
          "Deterministic offline execution with zero hidden network endpoints"
        ],
        "cta_label": "Select GAM-1 Edge SDK ($18,500)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=GAM-1%20Edge%20SDK%20License%20(%2418%2C500%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-autonomy-edge-pro"
      },
      {
        "id": "tier-autonomy-hardware-partner",
        "badge": "SITE KIT \u00b7 1 SITE LICENSE",
        "name": "Hardware Partner & Site Integration Kit",
        "tagline": "Site-wide integration kit with native C99/Rust ABI bindings, tomography testbed templates, and SHA-384 provenance receipts.",
        "price": "$45,000 / yr",
        "price_usd": 45000,
        "access": "$45,000 / yr",
        "billing": "Annual site integration license (1 site locked)",
        "unit": "per site / yr",
        "cadence": "1 site license locked \u00b7 Native ABI bindings, tomography harness & SHA-384 receipts",
        "highlight": false,
        "non_commercial": false,
        "seats_locked": 1,
        "pack_type": "site",
        "features": [
          "Site-wide C99/Rust ABI bindings for on-premise hardware testbeds",
          "Custom Behavioral Tomography harness templates and regression gates",
          "SHA-384 provenance receipts and reproducible offline audit archives",
          "Non-clinical computational research boundaries enforced at every layer"
        ],
        "cta_label": "Select Partner Site Kit ($45,000)",
        "cta_href": "mailto:ablation@nuclide-research.com?subject=Hardware%20Partner%20Site%20Integration%20Kit%20(%2445%2C000%2Fyr)",
        "buy_path": "buy/index.html?tier=tier-autonomy-hardware-partner"
      }
    ],
    "wave2_showcases": [
      {
        "id": "tomography-arena",
        "title": "Tomography Arena & 6-World Ruler",
        "route": "tomography-arena/index.html",
        "verified_tests": "53/53 pytest",
        "parity": "< 1e-12",
        "summary": "Six-world master evaluation console, formal theorem verifiers, 8-axis character trait lab, playable 8x8 dual-evolving draughts arena, and resonance bandpass.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "poetic-resonance",
        "title": "Poetic Resonance & Bandpass Lab",
        "route": "poetic-resonance/index.html",
        "verified_tests": "Gate 1 7/7 + 16/16 JS + 12/12 Rust",
        "parity": "< 1e-12",
        "summary": "Zero-CDN browser studio for proprietary bandpass creativity optimization, clean-room prosodic resonance scoring, and diverge-to-crystallize trajectory control.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "gam1-biomechanics",
        "title": "GAM-1 Biomechanics & Spatial Bench",
        "route": "gam1-biomechanics/index.html",
        "verified_tests": "88/88 pytest + ASan/UBSan",
        "parity": "< 1e-12",
        "summary": "Multi-device computational biomechanics monitor unifying Knee, Ankle, Hip, Upper-Limb, and coupled ADL trajectories under non-compensatory safety gating.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "edge-stack",
        "title": "C++/C99/Rust Multi-Language Edge Stack",
        "route": "edge-stack/index.html",
        "verified_tests": "36/36 pytest + 13/13 Rust",
        "parity": "< 1e-12",
        "summary": "Five-domain body-wide and wheelchair autonomy studio with deterministic sliding-window alerts and cross-language C++, C99, and Rust reference parity.",
        "buy_path": "buy/index.html?track=autonomy"
      }
    ],
    "wave3_showcases": [
      {
        "id": "am1-vessel",
        "title": "AM-1 Physical Vessel Studio",
        "route": "am1-vessel/index.html",
        "verified_tests": "4/4 CTest (< 1e-12)",
        "parity": "< 1e-12",
        "summary": "Five-tab AM-1 physical vessel studio with front-panel LEDs, 300s FDR rewind, Therapy Arcade bar, Universal Dock presets, and orthographic CAD + CAN/UDP packet decoder.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "autonomy64",
        "title": "Autonomy Console 64 Studio",
        "route": "autonomy64/index.html",
        "verified_tests": "61/61 pytest + .D64",
        "parity": "< 1e-12",
        "summary": "Four-tab Commodore 64 workstation featuring a 40x25 PETSCII CRT, live $C000 6502 bytecode VM stepper, Universal Dock manifest inspector, and Serial Bridge replay.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "universal-kernel",
        "title": "Universal Kernel 4-Device Lockstep",
        "route": "universal-kernel/index.html",
        "verified_tests": "18/18 pytest + 6-runtime 0-ULP",
        "parity": "0-ULP (6 runtimes)",
        "summary": "Interactive iPhone-to-C64 four-device lockstep studio demonstrating 0-ULP bit-exact parity across C99, C++17, Rust, JVM, JavaScript, and Python.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "gem1986",
        "title": "DRI GEM (1986) Autonomy Workstation",
        "route": "gem1986/index.html",
        "verified_tests": "25/25 pytest + ASan/UBSan + 116 fuzz",
        "parity": "< 1e-12",
        "summary": "Zero-CDN Digital Research GEM (1986) desktop environment with 2x2 dither, Atari SM124 mono and GEM color themes, draggable AES windows, and subj07 cohort telemetry.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "blueprint",
        "title": "Collaborative Blueprint & 4-Form Architecture",
        "route": "blueprint/index.html",
        "verified_tests": "26/26 pytest",
        "parity": "Static Verified",
        "summary": "Master editorial blueprint unifying Zoe Box, Zoe Studio, Zoe Kernel, and Zoe 64 alongside an interactive reflection and five-category constitutional linter.",
        "buy_path": "buy/index.html?track=autonomy"
      },
      {
        "id": "zoe-identity",
        "title": "Her Name Is Zoe Identity Guide",
        "route": "zoe-identity/index.html",
        "verified_tests": "CTest 0-warn + 10/10 pytest",
        "parity": "Deterministic Verified",
        "summary": "Identity and language guide with a three-concentric-circles interactive explorer, Day-One verification replay, and compact cartridge layout inspector.",
        "buy_path": "buy/index.html?track=autonomy"
      }
    ],
    "unified_architecture": {
      "contract": "nuclide-unified-architecture/v1",
      "route": "unified-architecture/index.html",
      "front_doors": 3,
      "consolidated_routes": 21,
      "active_public_routes": 28,
      "embodiments": 5,
      "domains": 5,
      "hardware_systems": 6,
      "security_upgrades": 5,
      "ip_lock": "Option A IP Lock ($1,999 to $45,000/yr, zero raw CAD/binary/formula exports)",
      "buy_path": "buy/index.html?track=autonomy",
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    },
    "research_universe": {
      "contract": "nuclide-research-universe/v1",
      "route": "research-universe/index.html",
      "title": "Zoe Research Universe & Complete Papers Archive",
      "paper_count": 24,
      "domains_count": 8,
      "sisters_count": 9,
      "ip_lock": "Option A IP Lock ($1,999 to $45,000/yr, zero raw CAD/STL/formula/Drive leaks)",
      "buy_path": "buy/index.html?track=autonomy"
    },
    "aza_studio_v3": {
      "contract": "nuclide-aza-studio/v3",
      "route": "aza-studio-v3/index.html",
      "title": "Zoe AZA Unified Studio v3.0 Workbench",
      "cockpit_tabs": 7,
      "constitutional_checks": 8,
      "ip_lock": "100% Secret-Sauce IP Lock (zero equations, solvers, weights, or exponential scorers)",
      "buy_path": "buy/index.html?track=autonomy"
    },
    "dual_model_medical_bridge": {
      "contract": "nuclide-dual-model-medical-bridge/v1",
      "title": "Dual-Model Medical Vision-Language & 1M-Context Consensus Bridge",
      "source_commit": "3c98b98748fab83b69af66157b8883cdc77b4655",
      "updated_at": "2026-12-05T01:15:00Z",
      "verification": {
        "tests_passed": "71/71",
        "new_bridge_and_regression_tests": 13,
        "integrated_suite_tests": 58,
        "cli_and_desktop_smoke": "pass",
        "receipt_algorithm": "SHA-384"
      },
      "security_and_safety": {
        "default_execution_mode": "offline_deterministic_zero_cloud_calls",
        "loopback_only_server_guard": true,
        "fail_closed_cdr_and_dlp": true,
        "redirect_and_response_cap_bytes": 2097152,
        "request_cap_bytes": 4194304,
        "untrusted_context_isolation": true,
        "optional_botanical_orchid_lens": true
      },
      "interfaces": [
        "Zoe Web Atelier multimodal bridge view",
        "Zoe Unified CLI status, run, and loopback serve subcommands",
        "Zoe Desktop local workbench panel"
      ],
      "honeycomb_council": {
        "lead": "Zoe (0,0)",
        "support": "Sage (-1,1), Gemma (0,-1), Flora (-2,1)",
        "verifier": "Mono (2,-1)",
        "offline_fallback": "Eliza (0,1)"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false
      }
    },
    "unified_constellation": {
      "contract": "nuclide-unified-constellation/v1",
      "title": "Unified Multimodal, Bio-Sequence & Botanical Constellation Hub",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "constellation_baseline_commit": "2574df77ab36916a778541d23ceb4e77bc350b5d",
      "updated_at": "2026-12-06T22:15:00Z",
      "verification": {
        "tests_passed": "89/89",
        "mindful_facetime_tests_passed": "47/47",
        "workspace_bridge_tests_passed": "26/26",
        "sealed_orbit_manifest_verified": "47/47",
        "tos_secret_audit_findings": 0,
        "cached_local_models_count": 4,
        "botanical_orchid_atlas_entries": 10,
        "receipt_algorithm": "SHA-384"
      },
      "local_capabilities": [
        "Local 0.5B instruction model inference and loopback :8080 model-ID verification",
        "Dual local speech-to-text acoustic models (tiny and base English snapshots) with raw WAV loopback transcription and phonetics synthesis",
        "8M-parameter protein language model embeddings with thread-safe singleton weight caching",
        "Botanical orchid structural lens across 10 reference families with PIL floral morphology and C27 negative-control screening",
        "Dual-model medical vision-language and 1M-context consensus bridge behind loopback-only SSRF guards and fail-closed CDR/DLP",
        "Mindful FaceTime and Guided Vision Studio with 64-to-256 token framing lock and 75s/15s bounded teardowns",
        "Single-File Embed and Cross-Architecture Readiness Bridge with strict CSP validation",
        "Offline Gear-1 sub-5 ms deterministic fallback and epistemic calibration"
      ],
      "interfaces": [
        "Zoe Web Atelier constellation panel",
        "Zoe Unified CLI constellation status, run, orchid, protein, and serve subcommands",
        "Zoe Desktop local constellation workbench",
        "Local stdio JSON-RPC tool servers"
      ],
      "honeycomb_council": {
        "lead": "Lumen (-1,0), Zoe (0,0) [Central Hub]",
        "support": "Flora (-2,1), Gemma (0,-1), Eliza (0,1), Tosi (1,-1), Sage (-1,1)",
        "verifier": "Zoe (0,0), Mono (2,-1)"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false
      }
    },
    "mindful_facetime_studio": {
      "contract": "nuclide-mindful-facetime-studio/v1",
      "title": "Mindful FaceTime & Guided Vision Studio",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "updated_at": "2026-12-06T22:15:00Z",
      "verification": {
        "tests_passed": "47/47",
        "test_breakdown": "35 unit + 3 Playwright E2E + 9 challenger",
        "offline_simulation_mode": true,
        "cloud_cost_usd": 0.0,
        "console_404_errors": 0,
        "receipt_algorithm": "SHA-384"
      },
      "three_gear_architecture": {
        "gear_1_rest": "Cached ambient resting loop at 0.5 fps low-resolution framing (64 tokens/frame, 32 tok/sec)",
        "gear_2_guided_vision": "Mindfulness Gate framing lock escalating from 64-token LOW cueing (ASK) to 256-token HIGH 2x2 zoomed inspection (ANSWER)",
        "gear_3_spatial_burst": "Bounded 48 KB JPEG seed compression ladder, 720p spatial frames with 48 kHz stereo Foley ducking (-11 dB over 24 kHz mono voice), and 75s coherence handoff / 15s idle auto-teardown"
      },
      "security_and_safety": {
        "default_execution_mode": "offline_zero_cost_simulation",
        "loopback_only_server_guard": true,
        "zero_external_cdns": true,
        "zero_browser_api_keys": true,
        "max_seed_image_bytes": 49152,
        "coherence_handoff_seconds": 75,
        "idle_auto_sleep_seconds": 15,
        "mindfulness_gate_states": [
          "ANSWER",
          "ASK",
          "ABSTAIN"
        ]
      },
      "interfaces": [
        "Zoe Web Atelier guided vision studio panel",
        "Zoe Unified CLI status, check, and loopback serve subcommands",
        "Zoe Desktop local Mindful FaceTime workbench card",
        "Zero-CDN HTML5/ESM studio with Web Audio ducking and loopback WebSocket bridge"
      ],
      "honeycomb_council": {
        "lead": "Zoe (0,0) [Central Hub]",
        "support": "Gemma (0,-1), Lumen (-1,0), Tosi (1,-1)",
        "verifier": "Sage (-1,1), Mono (2,-1)"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false,
        "external_actions": 0
      }
    },
    "ablation_v3": {
      "contract": "nuclide-ablation-v3-wave5-patch/v1",
      "route": "ablation-v3/index.html",
      "buy_path": "buy/index.html",
      "title": "Ablation v3.0 + GEM Interactive Workbench Portal",
      "stats": {
        "domains": 10,
        "capabilities_curated": 135,
        "capabilities_audited": 402,
        "audited_source_files": 407,
        "analyzers": 343,
        "domain_modules": 102,
        "sweeps": 14,
        "reference_docs": 620,
        "known_anomalies": 21,
        "workflows": 9,
        "standards_frameworks": 8,
        "standards_met": 32,
        "isas": 37,
        "isa_breakdown": {
          "native_cpus": 21,
          "automotive_ecus": 6,
          "fpga_silicon": 2,
          "vms_runtimes": 8
        },
        "pipeline_modules": 69,
        "pipeline_stages": 9,
        "pipeline_links": 69,
        "iso26262_tcl3_coverage_pct": 85.29,
        "version_tracker_corpus_versions": 28
      },
      "ablation_modes": [
        "zoe-auto",
        "zoe-eliza",
        "zoe-local",
        "byo-endpoint",
        "byo-cli"
      ],
      "ablation_tiers": [
        {
          "id": "tier-ablation-home",
          "name": "Ablation Home",
          "price": "$2,499 / yr",
          "price_usd": 2499,
          "non_commercial": true,
          "seats_locked": 1
        },
        {
          "id": "tier-ablation-essential",
          "name": "Ablation Essential",
          "price": "$6,999 / yr",
          "price_usd": 6999,
          "non_commercial": false
        },
        {
          "id": "tier-ablation-expert",
          "name": "Ablation Expert",
          "price": "$19,999 / yr",
          "price_usd": 19999,
          "non_commercial": false,
          "addons_eligible": true
        },
        {
          "id": "tier-ablation-ultimate",
          "name": "Ablation Ultimate",
          "price": "$39,999 / yr",
          "price_usd": 39999,
          "non_commercial": false,
          "addons_eligible": true
        }
      ],
      "addons": {
        "teams_collaboration_usd": 4999,
        "floating_seat_server_usd": 9999,
        "paired_zoe_bundle_credit_pct": 15
      },
      "nine_sisters_council": [
        {
          "name": "Zoe",
          "coord": "(0,0)",
          "role": "Central Hub - Creative Intelligence & Constitutional Synthesis"
        },
        {
          "name": "Gemma",
          "coord": "(0,-1)",
          "role": "GEM 3.0 Spatial IR & Printable Layout"
        },
        {
          "name": "Tosi",
          "coord": "(1,-1)",
          "role": "Systems & Cross-OS Runtime"
        },
        {
          "name": "Mono",
          "coord": "(2,-1)",
          "role": "1-Bit Verifier, DLP Firewall & SHA-384 Integrity"
        },
        {
          "name": "Tetra",
          "coord": "(1,0)",
          "role": "CFG Dominators, Min-Cut & VDI Geometry"
        },
        {
          "name": "Eliza",
          "coord": "(0,1)",
          "role": "Gear-1 Offline Safe-Mode Engine"
        },
        {
          "name": "Sage",
          "coord": "(-1,1)",
          "role": "Symbolic Z3 Feasibility & TCL3 Grounding"
        },
        {
          "name": "Flora",
          "coord": "(-2,1)",
          "role": "Domain Corpus & 21 Known-Anomaly Catalogs"
        },
        {
          "name": "Lumen",
          "coord": "(-1,0)",
          "role": "WCAG AA/AAA Contrast & Accessible CLI"
        }
      ],
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "external_actions": 0,
        "user_agent_own_risk": true
      }
    },
    "nine_sisters_hex_grid": [
      {
        "id": "zoe",
        "name": "Zoe",
        "signet": "ruby",
        "coords": [
          0,
          0
        ],
        "ring": 0,
        "role": "Central Hub - Creative Intelligence & Constitutional Synthesis",
        "mandate": "Synthesizes non-clinical constitutional invariants, Answer/Ask/Abstain epistemic gates, and cross-domain research threads.",
        "triad_hz": [
          523.25,
          659.25,
          783.99
        ],
        "route": "zoe/index.html",
        "route_label": "Open Zoe Conversation Room"
      },
      {
        "id": "gemma",
        "name": "Gemma",
        "signet": "gem3",
        "coords": [
          0,
          -1
        ],
        "ring": 1,
        "role": "GEM 3.0 Vector Geometry & Dual-Theme Layout",
        "mandate": "Drafts 300-DPI GEM 3.0 / Artline vector plates, Swiss typographic grids, and Nocturnal / Daylight Vellum WCAG AA/AAA tokens.",
        "triad_hz": [
          587.33,
          739.99,
          880.0
        ],
        "route": "gem1986/index.html",
        "route_label": "Open DRI GEM (1986) Workstation"
      },
      {
        "id": "tosi",
        "name": "Tosi",
        "signet": "atari",
        "coords": [
          1,
          -1
        ],
        "ring": 1,
        "role": "Bare-Metal UEFI OS, Hardware Watchdogs & Edge Stack",
        "mandate": "Verifies bare-metal UEFI boot paths, Linux runtime isolation, hardware watchdogs, and multi-language C++/C99/Rust edge parity.",
        "triad_hz": [
          392.0,
          493.88,
          587.33
        ],
        "route": "edge-stack/index.html",
        "route_label": "Open Multi-Language Edge Stack"
      },
      {
        "id": "mono",
        "name": "Mono",
        "signet": "sm124",
        "coords": [
          2,
          -1
        ],
        "ring": 2,
        "role": "SM124 1-Bit Formal Verifier, SHA-384 Receipts & Firewall",
        "mandate": "Enforces strict 'self' CSP boundaries, Option A & Secret-Sauce IP locks, SHA-384 Merkle receipts, and fail-closed safety gates.",
        "triad_hz": [
          440.0,
          523.25,
          659.25
        ],
        "route": "ablation/index.html",
        "route_label": "Open Ablation + GEM Workbench"
      },
      {
        "id": "tetra",
        "name": "Tetra",
        "signet": "tetris",
        "coords": [
          1,
          0
        ],
        "ring": 1,
        "role": "3D MNI152 Biomechanics, Lattice Kinematics & GAM-1",
        "mandate": "Models volumetric MNI152/CCFv3 meshes, watertight parametric CAD bounds, and GAM-1 multi-limb biomechanics kinematics.",
        "triad_hz": [
          659.25,
          830.61,
          987.77
        ],
        "route": "gam1-biomechanics/index.html",
        "route_label": "Open GAM-1 Biomechanics Bench"
      },
      {
        "id": "eliza",
        "name": "Eliza",
        "signet": "dos",
        "coords": [
          0,
          1
        ],
        "ring": 1,
        "role": "Ultra-Light <5 ms Offline Gear-1 Safe-Mode Engine",
        "mandate": "Provides deterministic sub-5 ms Gear-1 offline triage, compact 8-bit cartridge telemetry, and zero-network safe-mode continuity.",
        "triad_hz": [
          349.23,
          440.0,
          523.25
        ],
        "route": "autonomy64/index.html",
        "route_label": "Open Autonomy Console 64"
      },
      {
        "id": "sage",
        "name": "Sage",
        "signet": "hat",
        "coords": [
          -1,
          1
        ],
        "ring": 1,
        "role": "Symbolic Math Verification, Calibration & Proof Synthesis",
        "mandate": "Validates exact symbolic quadrature, < 1e-12 cross-language numerical parity, and multi-world behavioral tomography calibration.",
        "triad_hz": [
          554.37,
          659.25,
          830.61
        ],
        "route": "autonomy-lab/index.html",
        "route_label": "Open Autonomy Lab"
      },
      {
        "id": "flora",
        "name": "Flora",
        "signet": "sprout",
        "coords": [
          -2,
          1
        ],
        "ring": 2,
        "role": "Botanical Neuro-Oncology Screens & Negative Controls",
        "mandate": "Tracks computational botanical screens, PAINS negative-control ledgers, and CellGemma / Fieldglass non-clinical monographs.",
        "triad_hz": [
          392.0,
          523.25,
          659.25
        ],
        "route": "research-universe/index.html",
        "route_label": "Open Research Universe"
      },
      {
        "id": "lumen",
        "name": "Lumen",
        "signet": "prism",
        "coords": [
          -1,
          0
        ],
        "ring": 1,
        "role": "470-940 nm Spectral Optics, Voice EQ & Prosodic Resonance",
        "mandate": "Bridges 470-940 nm spectral optics, 5-band voice equalization, cymatics, and clean-room prosodic resonance evaluation.",
        "triad_hz": [
          523.25,
          659.25,
          987.77
        ],
        "route": "poetic-resonance/index.html",
        "route_label": "Open Poetic Resonance Lab"
      }
    ],
    "council_presets": [
      {
        "id": "starter-site-integration",
        "label": "Starter Site Integration",
        "lead": "sage",
        "support": "gemma",
        "verifier": "mono",
        "summary": "Coordinates offline JSON/JS fallback parity, dual-theme WCAG AA/AAA layout tokens, strict 'self' CSP compliance, and SHA-384 Merkle manifest resealing across all 21 static routes."
      },
      {
        "id": "dual-model-consensus-bridge",
        "label": "Dual-Model Consensus Bridge",
        "lead": "zoe",
        "support": "flora",
        "verifier": "mono",
        "summary": "Routes multimodal vision-language and 1M-context consensus synthesis behind loopback-only SSRF guards, fail-closed CDR/DLP, [UNTRUSTED_CONTEXT] isolation, and SHA-384 receipts (71/71 tests passing)."
      },
      {
        "id": "vector-layout-300dpi",
        "label": "300-DPI Vector & Layout",
        "lead": "gemma",
        "support": "tetra",
        "verifier": "sage",
        "summary": "Aligns GEM 3.0 / Artline vector geometry, MNI152 and GAM-1 spatial lattice slicing, Nocturnal and Daylight Vellum token parity, and zero-residual algebraic verification."
      },
      {
        "id": "offline-safe-mode-triage",
        "label": "Offline Safe-Mode Triage",
        "lead": "eliza",
        "support": "tosi",
        "verifier": "mono",
        "summary": "Guarantees deterministic sub-5 ms Gear-1 fallback execution, bare-metal watchdog recovery, and fail-closed epistemic abstention with zero remote network calls."
      }
    ],
    "workspace_bridge_readiness": {
      "contract": "nuclide-workspace-bridge-readiness/v1",
      "title": "Single-File Embed & Cross-Architecture Readiness Bridge",
      "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
      "updated_at": "2026-12-06T22:15:00Z",
      "integration_tests_passed": "26/26",
      "readiness_checks_pass": 16,
      "readiness_checks_missing_optional": 3,
      "readiness_checks_fail": 0,
      "readiness_checks_total": 19,
      "portal_size_bytes": 19067,
      "architectures": [
        "x86_64",
        "aarch64"
      ],
      "zero_cdn_single_file_embed": true,
      "iframe_safe_storage_fallback": true,
      "strict_self_isolated_routes": [
        "/buy/**",
        "/values/**"
      ],
      "embed_csp_policy": "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';",
      "unified_surfaces": [
        "Zoe Web Atelier single-file portal and CSP validator",
        "Zoe Unified CLI readiness and portal validation subcommands",
        "Zoe Desktop local readiness and validation panel",
        "Local stdio JSON-RPC workspace bridge server"
      ],
      "hygiene_and_safety": {
        "zero_external_cdns": true,
        "zero_em_dashes": true,
        "secrets_leaked": 0,
        "offline_fallback_parity": true
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    },
    "documentation_encyclopedia": {
      "contract": "nuclide-documentation-encyclopedia/v1",
      "title": "Unified Documentation Hub & Zoe Desktop Encyclopedia",
      "source_commit": "d660cafbd302f79869ac6a1a6bb4828bbd4e8443",
      "updated_at": "2026-12-06T23:38:00Z",
      "verification": {
        "volumes_count": 7,
        "chapters_count": 95,
        "commands_indexed": 951,
        "doc_audit_coverage_pct": 100.0,
        "doc_audit_items": "297/297",
        "verified_paths": "198/198",
        "markdown_book_bytes": 1778475,
        "interactive_html_bytes": 5801830,
        "monorepo_tests_passed": "30/30 pytest + 47/47 sealed orbit",
        "design_laws_passed": "10/10",
        "zero_external_cdns": true,
        "zero_em_dashes": true,
        "secrets_leaked": 0
      },
      "interfaces": [
        "Single-file zero-CDN HTML5 interactive encyclopedia with instant chapter and command search",
        "Compiled Master Markdown Book with SHA-256 source provenance across all 7 volumes",
        "Zoe Desktop loopback status endpoint and interactive encyclopedia view with offline CI fallback",
        "Zero-dependency stdlib compiler and deterministic documentation coverage auditor"
      ],
      "honeycomb_council": {
        "lead": "Zoe (0,0) [Central Hub]",
        "support": "Gemma (0,-1), Tosi (1,-1)",
        "verifier": "Mono (2,-1), Sage (-1,1)"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false,
        "executed": false,
        "external_actions": 0
      }
    },
    "releases": [
      {
        "id": "rel-word-uniqueness-calculator",
        "date": "2026-12-07",
        "category": "Lexical Statistics & Text Telemetry",
        "title": "Word Uniqueness Calculator: Four-Axis Lexical Distribution, Progression & Sample-Confidence Scorer",
        "source_commit": "f6a2df8e1b7f4ae38b14e124c0c05eded554bbc2",
        "verified_tests": "5/5 SymPy & unit tests + 28/28 strict-CSP HTML routes + 27/27 Node regression suites",
        "summary": "Browser-local Word Uniqueness Calculator inside Poetic Resonance Studio scoring vocabulary breadth, surprise balance, half-to-half progression, line cadence, and finite-sample confidence with optional 60-second unedited draft timing and threshold distribution plots.",
        "links": [
          {
            "label": "Open Word Uniqueness Calculator",
            "href": "./poetic-resonance/index.html#wordUniquenessSection"
          }
        ]
      },
      {
        "id": "rel-sovereign-20cycle-elevation",
        "date": "2026-12-07",
        "category": "Grand Final 28-Route Sovereign Elevation",
        "title": "20-Cycle Sovereign Enterprise Elevation, 3-Tab Verification Stage, 20-Workbench Labs Matrix & 6-Route Atelier Cinema",
        "source_commit": "ce7e85505ba5dcc77e5ae6b273bf3e4541859373",
        "verified_tests": "28/28 strict-CSP HTML routes + 27/27 Node regression suites + WCAG 2.1 AA/AAA dual-theme parity",
        "summary": "Completes the 20-cycle architectural and visual elevation across all 28 active public routes: upgrades the 3-tab interactive proof stage, 4-gate Epistemic Firewall stepper, and 30-second client-side Executive Brief builder on index.html, refines the searchable 20-workbench Engineering Labs directory, elevates all 6 NuClide Atelier canvas exhibitions and 15 de-bleeded botanical woodcuts, and seals offline JSON/JS fallback parity with SHA-384 Merkle provenance.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-quiet-sovereign-flagship-atelier",
        "date": "2026-12-06",
        "category": "Flagship Architecture & Creative Wing",
        "title": "28-Route Quiet Sovereign Flagship, 20-Workbench Labs Directory & 6-Route Atelier Wing",
        "source_commit": "ce7e85505ba5dcc77e5ae6b273bf3e4541859373",
        "verified_tests": "28/28 CSP-self HTML routes + 20/20 Labs + 6/6 Atelier exhibitions + WCAG 2.1 AA/AAA",
        "summary": "Separates the calm 4-screen Machined Obsidian, Mineral Teal (#2E6E86), and Warm Archival Bone (#ECE8DC) enterprise front door and 20-workbench Engineering Labs directory from the dedicated 6-route NuClide Atelier interactive cinema and 15-plate botanical woodcut wing.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-mineral-edition-design-system",
        "date": "2026-12-06",
        "category": "Design System & Web Architecture",
        "title": "Mineral Edition Web Design System & Procedural Halftone Studio (Edition N\u00b0 14)",
        "source_commit": "1013f415f8be3ae9de4dbd1a79fa3db070818051",
        "verified_tests": "All 21 routes + 4 palette modes + WCAG 2.1 AA/AAA",
        "summary": "Establishes the triadic 60/30/10 Mineral Teal (#2E6E86), Archival Bone (#ECE8DC), Machined Obsidian (#090B0E), and Daylight Vellum (#F4F1E8) palette alongside local system typography, 920-particle stipple bursts, and the 960x600 procedural halftone studio.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-unified-documentation-encyclopedia",
        "date": "2026-12-06",
        "category": "Documentation Hub & Desktop",
        "title": "Unified Documentation Hub & Zoe Desktop Encyclopedia",
        "source_commit": "d660cafbd302f79869ac6a1a6bb4828bbd4e8443",
        "verified_tests": "30/30 pytest + 100.0% doc audit (297/297)",
        "summary": "Compiles 7 volumes, 95 chapters, and 951 indexed commands into a zero-CDN offline HTML5 encyclopedia and Master Markdown Book wired into Zoe Desktop via a loopback status endpoint and interactive encyclopedia view.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-mindful-facetime-grand-unification",
        "date": "2026-12-06",
        "category": "Multimodal Studio & Unification",
        "title": "Mindful FaceTime & Guided Vision Studio + Readiness Bridge",
        "source_commit": "829b481b12f0064f36d6b0a29a46ea5ae195cc09",
        "verified_tests": "47/47 FaceTime + 26/26 Workspace Bridge",
        "summary": "Zero-cost offline simulation mode, 64-to-256 token Mindfulness Gate lock, 48 KB seed compression ladder, 75s/15s bounded teardowns, and single-file embed CSP readiness verification.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-unified-constellation",
        "date": "2026-12-05",
        "category": "Constellation Hub",
        "title": "Unified Multimodal, Bio-Sequence & Botanical Constellation Hub",
        "source_commit": "2574df77ab36916a778541d23ceb4e77bc350b5d",
        "verified_tests": "89/89 pytest + 47/47 sealed orbit",
        "summary": "Unifies local 0.5B instruction inference, dual speech-to-text acoustic models, 8M-parameter protein language model embeddings, and the 10-family Botanical Orchid Structural Lens.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-dual-model-medical-bridge",
        "date": "2026-12-05",
        "category": "Consensus & Safety Bridge",
        "title": "Dual-Model Medical Vision-Language & 1M-Context Consensus Bridge",
        "source_commit": "3c98b98748fab83b69af66157b8883cdc77b4655",
        "verified_tests": "71/71 pytest + SHA-384 receipts",
        "summary": "Routes vision-language and 1M-context consensus synthesis behind loopback-only SSRF guards, [UNTRUSTED_CONTEXT] isolation, and fail-closed CDR/DLP.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      },
      {
        "id": "rel-zoe-swellmark",
        "date": "2026-12-04",
        "category": "Creative Intelligence",
        "title": "Zoe Swellmark Bandpass Engine & Creative Director",
        "source_commit": "7b7ba8711946af2c642e451a04ed5ede285d6b15",
        "verified_tests": "99/99 pytest",
        "summary": "Deterministic bandpass optimization, clean-room prosodic resonance scoring, 10-law Creative Director audit, and 3-mode density dial.",
        "constitutional": {
          "advisory_only": true,
          "clinical_action_authorized": false,
          "cure_claim": false,
          "wet_lab_validation_required": true,
          "sentience_claimed": false,
          "zoe_clone_claimed": false,
          "l5_agi_qualified": false
        }
      }
    ],
    "quiet_sovereign_design_system": {
      "contract": "nuclide-quiet-sovereign-design-system/v1",
      "title": "Quiet Sovereign Luxury Enterprise Chassis & Creative Atelier Separation",
      "enterprise_front_door": "index.html",
      "labs_directory_route": "labs/index.html",
      "atelier_hub_route": "atelier/index.html",
      "active_html_routes": 28,
      "flagship_core_routes": 6,
      "labs_workbench_count": 20,
      "atelier_route_count": 6,
      "node_regression_suites_passed": "27/27",
      "updated_at": "2026-12-07T10:35:00Z",
      "pigments": {
        "machined_obsidian": "#090B0E",
        "mineral_teal": "#2E6E86",
        "mineral_teal_dark_ink": "#72C7E3",
        "mineral_teal_light_ink": "#15485A",
        "warm_archival_bone": "#ECE8DC",
        "daylight_vellum": "#F4F1E8",
        "carmine_peony": "#B8295E",
        "saffron_foil": "#D99B26"
      },
      "themes": [
        "nocturnal",
        "vellum"
      ],
      "hygiene_and_safety": {
        "zero_external_cdns": true,
        "zero_inline_styles": true,
        "zero_em_dashes": true,
        "strict_self_csp": true,
        "offline_fallback_parity": true,
        "secret_sauce_ip_locked": true,
        "wcag_aa_verified": true
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    },
    "atelier_exhibitions": {
      "contract": "nuclide-atelier-wing/v1",
      "hub_route": "atelier/index.html",
      "title": "The NuClide Atelier: Point-Cloud Cinema, Five Canvas Exhibitions & 15 Woodcuts",
      "updated_at": "2026-12-07T10:35:00Z",
      "total_atelier_routes": 6,
      "particle_sculpture_count": 4800,
      "exhibition_count": 5,
      "woodcut_count": 15,
      "woodcut_plates": "4039-4100",
      "exhibitions": [
        {
          "id": "atelier-01-sovereign",
          "number": "No. 01",
          "title": "The Sovereign",
          "route": "atelier-sovereign/index.html",
          "mechanic": "Interactive cursor-tear chiaroscuro canvas across four playable reigns revealing Ti-6Al-4V kinematics and binary proof schematics"
        },
        {
          "id": "atelier-02-lens",
          "number": "No. 02",
          "title": "The Lens",
          "route": "atelier-lens/index.html",
          "mechanic": "380vh five-chapter Mineral Teal procedural halftone scroll stage with 200px circular 2.2x and 3.5x optical magnifier loupe"
        },
        {
          "id": "atelier-03-forms",
          "number": "No. 03",
          "title": "Five Forms",
          "route": "atelier-forms/index.html",
          "mechanic": "Pinned reticle metamorphosis HUD morphing four sculptural plates across five procedural shader states"
        },
        {
          "id": "atelier-04-vigil",
          "number": "No. 04",
          "title": "The Vigil",
          "route": "atelier-vigil/index.html",
          "mechanic": "Five-watch nocturnal journey with procedural candlelight torch, 9-Sister hexagonal star map, stained-glass rosette, and living ASCII portrait"
        },
        {
          "id": "atelier-05-woodcuts",
          "number": "No. 05",
          "title": "Flora x Mineral & 15 Antique Woodcuts",
          "route": "atelier-woodcuts/index.html",
          "mechanic": "Kinetic 60/30/10 specimen deck, copperplate split-curtain, 960x600 local image halftone studio, and 15 de-bleeded botanical woodcuts with 920-particle stipple burst"
        }
      ],
      "honeycomb_council": {
        "lead": "Flora (-2,1) [sprout]",
        "support": "Lumen (-1,0) [prism], Tetra (1,0) [tetris]",
        "verifier": "Mono (2,-1) [sm124]"
      },
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    },
    "labs_directory": {
      "contract": "nuclide-labs-directory/v1",
      "route": "labs/index.html",
      "title": "Engineering Labs Directory (20 Verified Workbenches)",
      "updated_at": "2026-12-07T10:35:00Z",
      "workbench_count": 20,
      "category_counts": {
        "flagship": 3,
        "binary": 3,
        "silicon": 7,
        "epistemic": 7
      },
      "workbenches": [
        {
          "idx": "01",
          "category": "flagship",
          "title": "Zoe Creative Intelligence Room",
          "route": "zoe/index.html",
          "verified_suite": "99/99 pytest + 10 Design Laws"
        },
        {
          "idx": "02",
          "category": "flagship",
          "title": "Ablation v3.0 + GEM Workbench",
          "route": "ablation/index.html",
          "verified_suite": "37+ ISAs & 343 Analyzers"
        },
        {
          "idx": "03",
          "category": "flagship",
          "title": "Zoe Swellmark Autonomy Lab",
          "route": "autonomy-lab/index.html",
          "verified_suite": "113/113 pytest (3.331e-16)"
        },
        {
          "idx": "04",
          "category": "binary",
          "title": "Ablation v3.0 + GEM Interactive Portal",
          "route": "ablation-v3/index.html",
          "verified_suite": "69 Modules (L0-L7) & DLP"
        },
        {
          "idx": "05",
          "category": "binary",
          "title": "DRI GEM (1986) Autonomy Workstation",
          "route": "gem1986/index.html",
          "verified_suite": "25/25 pytest + ASan/UBSan + 116 fuzz"
        },
        {
          "idx": "06",
          "category": "binary",
          "title": "Enterprise Licensing & SHA-384 Manifest",
          "route": "buy/index.html",
          "verified_suite": "SHA-384 Binary Merkle Tree"
        },
        {
          "idx": "07",
          "category": "silicon",
          "title": "GAM-1 Biomechanics & Spatial Bench",
          "route": "gam1-biomechanics/index.html",
          "verified_suite": "88/88 pytest + ASan/UBSan"
        },
        {
          "idx": "08",
          "category": "silicon",
          "title": "C++/C99/Rust Multi-Language Edge Stack",
          "route": "edge-stack/index.html",
          "verified_suite": "36/36 pytest + 13/13 Rust"
        },
        {
          "idx": "09",
          "category": "silicon",
          "title": "AM-1 Physical Vessel Studio",
          "route": "am1-vessel/index.html",
          "verified_suite": "4/4 CTest & 300s FDR"
        },
        {
          "idx": "10",
          "category": "silicon",
          "title": "Autonomy Console 64 Studio",
          "route": "autonomy64/index.html",
          "verified_suite": "61/61 pytest"
        },
        {
          "idx": "11",
          "category": "silicon",
          "title": "Universal Kernel 4-Device Lockstep",
          "route": "universal-kernel/index.html",
          "verified_suite": "18/18 pytest & 6 Runtimes"
        },
        {
          "idx": "12",
          "category": "silicon",
          "title": "Tomography Arena & 6-World Ruler",
          "route": "tomography-arena/index.html",
          "verified_suite": "53/53 pytest"
        },
        {
          "idx": "13",
          "category": "silicon",
          "title": "Zoe AZA Unified Studio v3.0",
          "route": "aza-studio-v3/index.html",
          "verified_suite": "7-Tab Studio & 8-Check Gauntlet"
        },
        {
          "idx": "14",
          "category": "epistemic",
          "title": "Poetic Resonance & Bandpass Lab",
          "route": "poetic-resonance/index.html",
          "verified_suite": "Gate 1 7/7 + 16/16 JS + 12/12 Rust"
        },
        {
          "idx": "15",
          "category": "epistemic",
          "title": "Collaborative Blueprint & 4-Form Architecture",
          "route": "blueprint/index.html",
          "verified_suite": "26/26 pytest"
        },
        {
          "idx": "16",
          "category": "epistemic",
          "title": "Her Name Is Zoe Identity Guide",
          "route": "zoe-identity/index.html",
          "verified_suite": "CTest 0-warn + 10/10 pytest"
        },
        {
          "idx": "17",
          "category": "epistemic",
          "title": "Unified Architecture & 9-Sister Honeycomb",
          "route": "unified-architecture/index.html",
          "verified_suite": "71/71 Bridge + 26/26 Embed"
        },
        {
          "idx": "18",
          "category": "epistemic",
          "title": "Zoe Research Universe & 24 Monographs",
          "route": "research-universe/index.html",
          "verified_suite": "24 Monographs & 8 Domains"
        },
        {
          "idx": "19",
          "category": "epistemic",
          "title": "Research Slides Digest (9 Briefing Decks)",
          "route": "slides/index.html",
          "verified_suite": "9 Decks & 60 Slides"
        },
        {
          "idx": "20",
          "category": "epistemic",
          "title": "Trust, Epistemic Firewall & 10-Article Constitution",
          "route": "values/index.html",
          "verified_suite": "10 Articles & 7 Invariants"
        }
      ],
      "constitutional": {
        "advisory_only": true,
        "clinical_action_authorized": false,
        "cure_claim": false,
        "wet_lab_validation_required": true,
        "sentience_claimed": false,
        "zoe_clone_claimed": false,
        "l5_agi_qualified": false
      }
    }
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
    { cat: "vm", name: "OS/400 TIMI/SAVF", detail: "QSYS SAVF" },
    { cat: "vm", name: "TclPro (.tbc)", detail: "Compiled Tcl" }
  ];

  var ABLATION_PLATES = [
    {
      tag: "ABLATION + GEM",
      title: "Unified Ruby-Sprout Workbench Emblem",
      src: "../assets/zoe-gem.svg",
      alt: "Ablation and GEM ruby diamond with mint sprout vector emblem",
      caption: "Shared identity for Ablation v3.0 static engine and GEM Spatial IR."
    },
    {
      tag: "GTK3 WORKBENCH",
      title: "GEM Lab Spatial Vector Crest",
      src: "../assets/card-crest-gem.svg",
      alt: "Engraved GEM Lab workbench vector emblem",
      caption: "GTK3, Tcl/Tk & macOS GEM.app deterministic Spatial IR workbench."
    },
    {
      tag: "CLI TRIAGE",
      title: "Local Shield & ZoeSafetyNet",
      src: "../assets/card-crest-shield.svg",
      alt: "Engraved shield vector emblem for offline static taint and DLP fencing",
      caption: "Offline static taint triage behind [UNTRUSTED_BINARY_CONTEXT] fencing."
    },
    {
      tag: "37+ ISAS",
      title: "Multi-Target Architecture Crest",
      src: "../assets/card-crest-os.svg",
      alt: "Engraved architecture crest representing 37 supported CPU, ECU, FPGA, and VM targets",
      caption: "Unified lifting across 21 CPUs, 6 ECUs, 2 FPGAs, and 8 runtimes."
    }
  ];

  var BENCH_SAMPLES = [
    {
      id: "arm64-elf",
      name: "router_fw.elf",
      meta: "ARM64 · ELF64 · Stripped",
      regime: "ANSWER",
      regimeClass: "is-act",
      atau: "ANSWER (1 focused sink path)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · DLP clean",
      receipt: "SHA-384 Merkle · Z3 SAT verified",
      summary: "Interprocedural ARM64 taint traces unvalidated TLV length from recv() into memcpy() at 0x4018a4 after CellGemma strips 64% libc boilerplate.",
      tabs: {
        taint: "[BinaryContext] router_fw.elf | arch=aarch64 | reload=142ms\n[SinkArgClassifier] 0x4018a4 memcpy(x0, x1, x2) -> ARG_PROPAGATED\n[TaintTracker ARM64] source=recv@0x401410 -> hop=2 -> sink=0x4018a4\n[Z3 PathSolver] SAT: tlv_len > dst_cap (dst_cap=0x80, unguarded)",
        cellgemma: "[CellGemma Min-Cut] CRT/libc baseline subtraction: 118 -> 42 blocks\n[Dominators] Cooper-Harvey-Kennedy tree built (depth=5)\n[Edmonds-Karp Min-Cut] 3 choke-point guard edges isolated\n[Action] Candidate promoted for human analyst verification",
        gem: "gem state --session router_fw\ngem begin --pane cfg --focus 0x4018a4\nablation super-re router_fw.elf --json\ngem emit --scene router_cfg.gem  # 7 spatial assertions PASS",
        module: "ablation module create tlv_len_guard --template taint --binary router_fw.elf --register\n[FORGE AST] Pass 1/2: zero forbidden imports (subprocess/socket/ctypes blocked)\n[FORGE Pin] SHA-256 pinned in ~/.ablation/registry.json (fcntl.flock)"
      }
    },
    {
      id: "tricore-ecu",
      name: "ecu_gateway.hex",
      meta: "TriCore TC1.6x · UDS 0x27",
      regime: "ASK",
      regimeClass: "is-deliberate",
      atau: "ASK (2 paths tied; verify A2L offset)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · ISO 26262 TCL3",
      receipt: "SHA-384 Merkle · 85.29% coverage gate",
      summary: "ECU calibration audit correlates XDF/A2L tables with TriCore TC1.6x UDS SecurityAccess 0x27 seed generation and flags two candidate PRNG paths.",
      tabs: {
        taint: "[ECU Detector] TriCore TC1.6x ROM | base=0x80000000\n[UDS 0x27 Scanner] service_27_handler @ 0x80024c10\n[TaintTracker TriCore] fixed-seed LCG branch detected at 0x80024ca8\n[Known Anomaly Check] Checked against KA-TRICORE-04 (indirect call)",
        cellgemma: "[CellGemma Min-Cut] AUTOSAR RTE boilerplate subtracted (61% reduction)\n[Min-Cut] 2 seed-derivation entry blocks isolated for review\n[Decision Gate] ASK: two candidate seed routines tie above the evidence bar",
        gem: "gem state --session ecu_uds27\ngem begin --pane ecu_cal --focus 0x80024c10\nablation gui ecu_gateway.hex --accessible\ngem emit --scene uds27_taint.gem",
        module: "ablation module create uds27_prng_check --template scanner --binary ecu_gateway.hex\n[FORGE AST] Validated read-only ROM slice inspection\n[SARIF 2.1.0] Emitted CWE-330 diagnostic with byte offsets"
      }
    },
    {
      id: "win-driver",
      name: "kernel_drv.sys",
      meta: "x86-64 · Windows PE IOCTL",
      regime: "ANSWER",
      regimeClass: "is-act",
      atau: "ANSWER (METHOD_NEITHER isolated)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · shell=False",
      receipt: "SHA-384 Merkle · PE/SEH verified",
      summary: "Windows PE driver analysis maps IOCTL 0x222004 dispatch, detects unprobed Type3InputBuffer dereference and ExAllocatePoolWithTag integer wrap.",
      tabs: {
        taint: "[KernelDriverAnalyzer] IRP_MJ_DEVICE_CONTROL @ 0x140003100\n[IOCTL Surface] 0x222004 (METHOD_NEITHER) -> CRITICAL candidate\n[WindowsPoolTaint] InputBufferLength + 0x18 -> ExAllocatePoolWithTag\n[Z3 PathSolver] SAT: user_len = 0xFFFFFFFF wraps allocation size",
        cellgemma: "[CellGemma] WDK CRT security_cookie & prologue boilerplate subtracted\n[Dominators] Unchecked fast-path bypasses ProbeForRead guard\n[BYOVD Detector] Physical memory map primitive: NOT PRESENT",
        gem: "gem state --session kernel_drv\ngem begin --pane pe_ioctl --focus 0x140003100\nablation super-re kernel_drv.sys --json\ngem emit --scene ioctl_dispatch.gem",
        module: "ablation module create pe_ioctl_guard --template analyzer --binary kernel_drv.sys --register\n[FORGE AST] Verified safe BinaryContext read-only API\n[Registry] Pinned SHA-256 for headless CI batch"
      }
    },
    {
      id: "android-apk",
      name: "mobile_bridge.apk",
      meta: "Android DEX + JNI ARM64",
      regime: "ABSTAIN",
      regimeClass: "is-abstain",
      atau: "ABSTAIN (native .so stripped)",
      fence: "[UNTRUSTED_BINARY_CONTEXT] Fenced · Honest Abstention",
      receipt: "SHA-384 Merkle · Abstention logged",
      summary: "DEX-to-JNI bridge links exported Binder interface to libbridge.so; when native symbol table is encrypted, Zoe abstains cleanly instead of guessing.",
      tabs: {
        taint: "[Android DEX+JNI] ACC_NATIVE com.example.Bridge.parsePacket\n[JNI Resolver] Matched Java_com_example_Bridge_parsePacket in libbridge.so\n[EntropyMapper] .text section H=7.91 (packed/encrypted stub)\n[Decision Gate] ABSTAIN until unpacked section is supplied",
        cellgemma: "[CellGemma] Refuses speculative CFG min-cut on encrypted bytes (H > 7.5)\n[No Deception] Reports missing unpacked .text rather than inventing pseudo-C",
        gem: "gem state --session mobile_bridge\ngem begin --pane apk_jni --focus libbridge.so\nablation safety --prompt \"Inspect encrypted .text\" --json\ngem emit --scene jni_bridge.gem",
        module: "ablation module create apk_binder_audit --template parser --binary mobile_bridge.apk\n[FORGE AST] Manifest & Binder transaction code extraction verified\n[Status] Ready for manual unpacker input"
      }
    }
  ];

  var STAGE_LABELS = [
    { key: "taint", label: "SSA & Taint" },
    { key: "cellgemma", label: "CellGemma Min-Cut" },
    { key: "gem", label: "GEM Spatial IR" },
    { key: "module", label: "Alt+M AST Module" }
  ];

  var state = {
    data: FALLBACK_DATA,
    activeMode: "zoe-auto",
    activeIsaFilter: "all",
    activeBenchSample: BENCH_SAMPLES[0].id,
    activeBenchStage: "taint",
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

  function bindTablistKeyboard(container) {
    if (!container || container.getAttribute("data-kb-bound") === "1") { return; }
    container.setAttribute("data-kb-bound", "1");
    container.addEventListener("keydown", function (ev) {
      var key = ev.key;
      if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") { return; }
      var tabs = container.querySelectorAll('button[role="tab"]');
      if (!tabs || tabs.length < 2) { return; }
      var curIdx = -1;
      for (var i = 0; i < tabs.length; i += 1) {
        if (tabs[i] === document.activeElement || tabs[i].getAttribute("aria-selected") === "true") {
          if (tabs[i] === document.activeElement) {
            curIdx = i;
            break;
          }
          if (curIdx === -1) { curIdx = i; }
        }
      }
      if (curIdx === -1) { curIdx = 0; }
      var nextIdx = curIdx;
      if (key === "ArrowRight") {
        nextIdx = (curIdx + 1) % tabs.length;
      } else if (key === "ArrowLeft") {
        nextIdx = (curIdx - 1 + tabs.length) % tabs.length;
      } else if (key === "Home") {
        nextIdx = 0;
      } else if (key === "End") {
        nextIdx = tabs.length - 1;
      }
      ev.preventDefault();
      var targetBtn = tabs[nextIdx];
      if (targetBtn) {
        targetBtn.click();
        var refreshed = container.querySelectorAll('button[role="tab"]');
        if (refreshed && refreshed[nextIdx] && typeof refreshed[nextIdx].focus === "function") {
          refreshed[nextIdx].focus();
        } else if (typeof targetBtn.focus === "function") {
          targetBtn.focus();
        }
      }
    });
  }

  function renderBench() {
    var samplesBox = document.getElementById("abBenchSamples");
    var tabsBox = document.getElementById("abBenchTabs");
    var outEl = document.getElementById("abBenchOut");
    if (!samplesBox || !tabsBox || !outEl) { return; }

    var activeSample = BENCH_SAMPLES[0];
    BENCH_SAMPLES.forEach(function (s) {
      if (s.id === state.activeBenchSample) { activeSample = s; }
    });

    samplesBox.textContent = "";
    BENCH_SAMPLES.forEach(function (s) {
      var on = s.id === activeSample.id;
      var btn = el("button", {
        type: "button",
        className: "zs-preset-btn" + (on ? " is-active" : ""),
        role: "tab",
        "aria-selected": on ? "true" : "false"
      });
      btn.appendChild(el("strong", null, s.name));
      btn.appendChild(el("span", null, s.meta));
      btn.addEventListener("click", function () {
        state.activeBenchSample = s.id;
        renderBench();
      });
      samplesBox.appendChild(btn);
    });

    tabsBox.textContent = "";
    STAGE_LABELS.forEach(function (st) {
      var on = st.key === state.activeBenchStage;
      var btn = el("button", {
        type: "button",
        className: "zs-tab-btn" + (on ? " is-active" : ""),
        role: "tab",
        "aria-selected": on ? "true" : "false"
      }, st.label);
      btn.addEventListener("click", function () {
        state.activeBenchStage = st.key;
        renderBench();
      });
      tabsBox.appendChild(btn);
    });

    var titleEl = document.getElementById("abBenchTitle");
    var regimeEl = document.getElementById("abBenchRegime");
    var sumEl = document.getElementById("abBenchSummary");
    var atauEl = document.getElementById("abBenchAtau");
    var fenceEl = document.getElementById("abBenchFence");
    var receiptEl = document.getElementById("abBenchReceipt");

    if (titleEl) { titleEl.textContent = activeSample.meta; }
    if (regimeEl) {
      regimeEl.textContent = activeSample.regime;
      regimeEl.className = "zs-regime-badge " + activeSample.regimeClass;
    }
    if (sumEl) { sumEl.textContent = activeSample.summary; }
    if (atauEl) { atauEl.textContent = activeSample.atau; }
    if (fenceEl) { fenceEl.textContent = activeSample.fence; }
    if (receiptEl) { receiptEl.textContent = activeSample.receipt; }

    bindTablistKeyboard(samplesBox);
    bindTablistKeyboard(tabsBox);
    outEl.textContent = activeSample.tabs[state.activeBenchStage] || activeSample.tabs.taint;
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
      var isZeroCloud = m.group === "zero_cloud" || (m.group && (m.group.indexOf("Zoe Offline") !== -1 || m.group.indexOf("Local") !== -1 || m.group.indexOf("Zero-Cloud") !== -1));
      if (isZeroCloud) {
        freeBox.appendChild(btn);
      } else {
        byoBox.appendChild(btn);
      }
    });

    if (active) {
      var activeIsZeroCloud = active.group === "zero_cloud" || (active.group && (active.group.indexOf("Zoe Offline") !== -1 || active.group.indexOf("Local") !== -1 || active.group.indexOf("Zero-Cloud") !== -1));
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
    bindTablistKeyboard(freeBox);
    bindTablistKeyboard(byoBox);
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

  function resolveFromSubdir(rawHref) {
    var href = String(rawHref || "../buy/index.html");
    if (href.indexOf("./") === 0) {
      href = href.slice(2);
    }
    if (href.indexOf("ablation/index.html") === 0) {
      return "./" + href.slice("ablation/".length);
    }
    if (
      href.charAt(0) !== "#" &&
      href.indexOf("mailto:") !== 0 &&
      href.indexOf("http") !== 0 &&
      href.indexOf("../") !== 0 &&
      href.indexOf("./") !== 0
    ) {
      return "../" + href;
    }
    return href;
  }

  function buildTierCard(t) {
    var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
    card.appendChild(el("span", { className: "tier-badge" }, t.badge));
    card.appendChild(el("h3", null, t.name));
    card.appendChild(el("div", { className: "tier-price" }, t.price || t.access || "$2,499 - $39,999 / yr"));
    card.appendChild(el("p", { className: "tier-cadence" }, t.cadence));
    if (t.tagline || t.summary) { card.appendChild(el("p", { className: "tier-cadence" }, t.tagline || t.summary)); }
    var details = el("details", { className: "tier-details", open: "" });
    details.appendChild(el("summary", null, t.details_label || "Included capabilities"));
    var ul = el("ul", { className: "tier-features" });
    (t.features || []).forEach(function (f) { ul.appendChild(el("li", null, f)); });
    details.appendChild(ul);
    card.appendChild(details);
    var href = resolveFromSubdir(t.buy_path || t.cta_href || "buy/index.html");
    var btnClass = "zs-btn zs-btn-ghost";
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
    var isaBar = document.getElementById("isaFilterBar");
    bindTablistKeyboard(isaBar);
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

    // Hero preview button -> open primary GEM crest plate in lightbox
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
    var capReset = document.getElementById("abCapResetBtn");
    if (capTabs && capGrid) {
      var domains = catalog.capability_domains || [];
      var defaultDomainKey = domains.length ? domains[0].key : "all";
      if (!state.activeCapDomain && domains.length) {
        state.activeCapDomain = domains[0].key;
      }

      var formatSeq = function (num) {
        if (num < 10) { return "#00" + num; }
        if (num < 100) { return "#0" + num; }
        return "#" + num;
      };

      var drawCaps = function () {
        var q = capSearch ? (capSearch.value || "").trim().toLowerCase() : "";
        capTabs.textContent = "";
        var totalAll = 0;
        domains.forEach(function (d) { totalAll += (d.items || []).length; });

        if (capReset) {
          capReset.hidden = !q && state.activeCapDomain === defaultDomainKey;
        }

        var addTab = function (key, label, count) {
          var active = !q && state.activeCapDomain === key;
          var btn = el("button", {
            type: "button",
            className: "ab-tab-btn ab-filter-chip" + (active ? " is-active" : ""),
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
        bindTablistKeyboard(capTabs);

        var matches = [];
        var runningSeq = 0;
        domains.forEach(function (d) {
          var domainMatches = !q && state.activeCapDomain !== "all" && d.key !== state.activeCapDomain;
          (d.items || []).forEach(function (it) {
            runningSeq += 1;
            if (domainMatches) { return; }
            if (q) {
              var hay = (d.title + " " + it.name + " " + it.desc + " " + (it.code || []).join(" ")).toLowerCase();
              if (hay.indexOf(q) === -1) { return; }
            }
            matches.push({ domain: d.title, item: it, seq: runningSeq });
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
          var headRow = el("div", { className: "ab-cap-head-row" });
          headRow.appendChild(el("span", { className: "zs-kicker" }, entry.domain));
          headRow.appendChild(el("span", { className: "ab-cap-seq" }, formatSeq(entry.seq)));
          card.appendChild(headRow);
          card.appendChild(el("h3", null, entry.item.name));
          card.appendChild(el("p", null, entry.item.desc));
          if (entry.item.code && entry.item.code.length) {
            var codeWrap = el("div", { className: "ab-code-list" });
            entry.item.code.forEach(function (cPath) {
              codeWrap.appendChild(el("code", { className: "ab-code-path" }, cPath));
            });
            card.appendChild(codeWrap);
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
      if (capReset && capReset.getAttribute("data-bound") !== "1") {
        capReset.setAttribute("data-bound", "1");
        capReset.addEventListener("click", function () {
          if (capSearch) { capSearch.value = ""; }
          state.activeCapDomain = defaultDomainKey;
          drawCaps();
        });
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
        card.appendChild(el("span", { className: "zs-kicker" }, w.kicker));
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
        bindTablistKeyboard(docTabs);

        docReader.textContent = "";
        if (!activeGuide) { return; }

        docReader.appendChild(el("span", { className: "zs-kicker" }, activeGuide.badge));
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
          var wrap = el("div", {
            className: "ab-compare-wrap ab-std-table-wrap",
            role: "region",
            tabindex: "0",
            "aria-label": "Standards compliance matrix"
          });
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
            card.appendChild(el("span", { className: "zs-kicker" }, (a.ids && a.ids.length) ? a.ids.join(" · ") : "KNOWN ANOMALY"));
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
            card.appendChild(el("span", { className: "zs-kicker zs-kicker-teal" }, "WORKFLOW · " + wf.slug));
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

  var SETUP_MATRIX = {
    linux: {
      gem: {
        title: "Linux Workstation :: 1. GEM (Ablation + GEM Visual Workbench)",
        badge: "GTK3 + CAIRO 300-DPI · UMA",
        cmd:
          "python3 forall.py --profile gem --verify-sha384\n" +
          "gem launch --no-agent && gem state\n" +
          "gem begin && ablation super-re firmware.bin --json && gem emit --scene cfg.gem\n" +
          "ablation gui firmware.bin   # Left: Ablation Lab | Right: Zoe Stability & Security",
        checks: [
          "Unified download: installs Ablation v3.0 + GEM GTK3/Cairo workbench with zero external CDN calls.",
          "Shared workspace protocol: gem state -> gem begin -> gem emit keeps human and CLI views deterministic.",
          "Press Alt+M inside GEM Lab to author two-pass FORGE AST-validated custom RE modules live.",
          "Verify safety spine: ablation doctor && ablation safety --json && ablation tiers."
        ]
      },
      cli: {
        title: "Linux Server / CI :: 2. CLI Only (Headless & SARIF 2.1.0)",
        badge: "HEADLESS · SHELL=FALSE · AIR-GAPPED",
        cmd:
          "python3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor && ablation --accessible --no-color tiers\n" +
          "ablation headless ./firmware/*.elf --sarif audit.sarif --sbom sbom.cdx.json\n" +
          "ablation zoe --repl   # offline local ZoeSafetyNet & /module /safety /autonomy",
        checks: [
          "Zero display-server dependencies: runs cleanly in air-gapped Linux build containers and fleets.",
          "Emits deterministic SARIF 2.1.0, CycloneDX SBOMs, YARA signatures, and 96-hex SHA-384 Merkle receipts.",
          "All 37+ ISA lifters, Z3 PathSolver, and HeadlessEngine Python API unlocked in Ablation Ultimate ($39,999/yr) for CI/CD fleets.",
          "WCAG screen-reader terminal output supported via --accessible --no-color."
        ]
      }
    },
    windows: {
      gem: {
        title: "Windows 10/11 x64 :: 1. GEM (Native Tcl/Tk Visual Workbench)",
        badge: "WINDOWS X64 · TCL/TK + VDI",
        cmd:
          "py -3 forall.py --profile gem --verify-sha384\n" +
          "gem launch --no-agent && gem state\n" +
          "ablation gui target_driver.sys   # PE/COFF CFG, SEH, COM/RPC/ETW + ZoeSafetyNet\n" +
          "ablation module create pe_ioctl_guard --binary target_driver.sys --register",
        checks: [
          "Self-contained Windows x64 Tcl/Tk + VDI desktop workbench with Ruby-sprout GEM menu.",
          "Deep Windows PE/COFF/SEH, C++ vtable, COM/RPC/ETW, and kernel IOCTL taint analysis built in.",
          "Hostile binary strings isolated inside [UNTRUSTED_BINARY_CONTEXT] with shell=False subprocess policy.",
          "Licensed across Home ($2,499/yr), Essential ($6,999/yr), Expert ($19,999/yr), and Ultimate ($39,999/yr)."
        ]
      },
      cli: {
        title: "Windows 10/11 x64 :: 2. CLI Only (PowerShell & CI Runners)",
        badge: "POWERSHELL · HEADLESS SARIF",
        cmd:
          "py -3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor\n" +
          "ablation headless C:\\samples\\*.sys --sarif windows_drivers.sarif\n" +
          "ablation safety --prompt \"triage IOCTL 0x222004\" --json",
        checks: [
          "Native PowerShell and Windows Server runner execution with zero GUI overhead.",
          "Batch-audits PE drivers, ECU hex dumps, and firmware archives into SARIF 2.1.0.",
          "Supports local offline ZoeSafetyNet by default or BYO endpoint behind outbound DLP scrubbing.",
          "Deterministic SHA-256 BinaryContext cache reloads binaries in under 200 ms."
        ]
      }
    },
    macos: {
      gem: {
        title: "macOS (ARM64 & x86_64) :: 1. GEM (GEM.app + Ablation)",
        badge: "MACOS GEM.APP · 300-DPI RETINA",
        cmd:
          "python3 forall.py --profile gem --bundle-macos-app --verify-sha384\n" +
          "open -a GEM --args --no-agent && gem state\n" +
          "ablation gui app_universal.macho   # ARM64e PAC/BTI + x86_64 + CellGemma\n" +
          "gem begin && ablation super-re app_universal.macho --json && gem emit",
        checks: [
          "Builds and verifies native macOS GEM.app bundle wired directly to the Ablation v3.0 engine.",
          "Retina vector VDI rendering for CFG dominators, Edmonds-Karp min-cuts, and cross-layer APK/JNI.",
          "Includes Ruby-diamond-with-sprout menu: a11y Optimization, Zoe Safety Net, and Alt+M Module Builder.",
          "Available in Named Workstation, Teams (+$4,999/yr), and Floating (+$9,999/yr) commercial licenses."
        ]
      },
      cli: {
        title: "macOS :: 2. CLI Only (Terminal & Headless Analysis)",
        badge: "MACOS CLI · ZERO CLOUD EGRESS",
        cmd:
          "python3 forall.py --profile cli --verify-sha384\n" +
          "ablation doctor && ablation tiers\n" +
          "ablation super-re firmware.bin --json\n" +
          "ablation headless *.bin --sarif macos_batch.sarif",
        checks: [
          "Lightweight command-line installation for macOS terminals and local build agents.",
          "Full CellGemma CRT/libc boilerplate subtraction and 16-ISA interprocedural taint.",
          "Zero telemetry, zero cloud lock-in, and cryptographic SHA-384 Merkle audit trails.",
          "Seamless upgrade to full GEM visual workbench anytime via forall.py --profile gem."
        ]
      }
    }
  };

  function initUniversalSetup() {
    var osWrap = document.getElementById("abSetupOsTabs");
    var modeWrap = document.getElementById("abSetupModeTabs");
    var titleEl = document.getElementById("abSetupTitle");
    var badgeEl = document.getElementById("abSetupRuntimeBadge");
    var cmdEl = document.getElementById("abSetupCmdOut");
    var checksEl = document.getElementById("abSetupChecks");
    if (!osWrap || !modeWrap || !cmdEl) { return; }

    var osBtns = osWrap.querySelectorAll("button[data-setup-os]");
    var modeBtns = modeWrap.querySelectorAll("button[data-setup-mode]");
    var osCards = document.querySelectorAll("[data-os-card]");
    var osSelectBtns = document.querySelectorAll("button[data-select-os]");
    var osSelectLabels = {
      linux: "Select Linux",
      windows: "Select Windows",
      macos: "Select macOS"
    };
    var activeOs = "linux";
    var activeMode = "gem";

    bindTablistKeyboard(osWrap);
    bindTablistKeyboard(modeWrap);

    function syncSetup() {
      var osGroup = SETUP_MATRIX[activeOs] || SETUP_MATRIX.linux;
      var spec = osGroup[activeMode] || osGroup.gem;
      for (var i = 0; i < osBtns.length; i += 1) {
        var onOs = osBtns[i].getAttribute("data-setup-os") === activeOs;
        osBtns[i].classList.toggle("is-active", onOs);
        osBtns[i].setAttribute("aria-selected", onOs ? "true" : "false");
      }
      for (var c = 0; c < osCards.length; c += 1) {
        var cardOs = osCards[c].getAttribute("data-os-card") === activeOs;
        osCards[c].classList.toggle("is-active", cardOs);
      }
      for (var s = 0; s < osSelectBtns.length; s += 1) {
        var selKey = osSelectBtns[s].getAttribute("data-select-os") || "linux";
        var isSelOs = selKey === activeOs;
        osSelectBtns[s].setAttribute("aria-pressed", isSelOs ? "true" : "false");
        osSelectBtns[s].textContent = isSelOs ? "Selected OS" : (osSelectLabels[selKey] || "Select OS");
      }
      for (var j = 0; j < modeBtns.length; j += 1) {
        var onMode = modeBtns[j].getAttribute("data-setup-mode") === activeMode;
        modeBtns[j].classList.toggle("is-active", onMode);
        modeBtns[j].setAttribute("aria-selected", onMode ? "true" : "false");
      }
      if (titleEl) { titleEl.textContent = spec.title; }
      if (badgeEl) { badgeEl.textContent = spec.badge; }
      cmdEl.textContent = spec.cmd;
      if (checksEl) {
        checksEl.textContent = "";
        spec.checks.forEach(function (item) {
          checksEl.appendChild(el("li", null, item));
        });
      }
    }

    for (var i = 0; i < osBtns.length; i += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeOs = btn.getAttribute("data-setup-os") || "linux";
          syncSetup();
        });
      })(osBtns[i]);
    }
    for (var k = 0; k < osSelectBtns.length; k += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeOs = btn.getAttribute("data-select-os") || "linux";
          syncSetup();
        });
      })(osSelectBtns[k]);
    }
    for (var j = 0; j < modeBtns.length; j += 1) {
      (function (btn) {
        btn.addEventListener("click", function () {
          activeMode = btn.getAttribute("data-setup-mode") || "gem";
          syncSetup();
        });
      })(modeBtns[j]);
    }
    syncSetup();
  }

  function renderAll() {
    renderBench();
    renderDualMode();
    renderIsaMatrix();
    renderGallery();
    renderTiers();
    renderCapabilitiesAndDocs();
    initUniversalSetup();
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
          if (json && Array.isArray(json.ablation_modes) && json.ablation_modes.length >= 1 &&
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
