/* ==========================================================================
   nuclide-research.com - Shared Data Hydrator & Home Page Renderer
   100% Vanilla JS | Strict CSP 'self' | Offline file:// Parity Guaranteed
   FALLBACK_DATA matches sisters-data.json identically.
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

  var state = {
    data: FALLBACK_DATA,
    activeAblationMode: "zoe-auto"
  };

  function byId(id) {
    return (typeof document !== "undefined" && document && typeof document.getElementById === "function")
      ? document.getElementById(id)
      : null;
  }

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
    var grid = byId(containerId);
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

      var cta = el("a", "zs-btn zs-btn-ghost", tier.cta_label || "Select Plan");
      cta.href = "./" + String(tier.buy_path || "buy/index.html").replace(/^\.\//, "");
      card.appendChild(cta);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function renderInvariantsBar(containerId) {
    var container = byId(containerId);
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
    var freeHost = byId("ablationModeTabsFree");
    var byoHost = byId("ablationModeTabsByo");
    var cmdOut = byId("abBenchCmd");
    var titleOut = byId("abModeTitle");
    var provOut = byId("abModeProvider");
    var gateOut = byId("abModeGate");
    var sumOut = byId("abModeSummary");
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
    var rootWin = typeof window !== "undefined" ? window : null;
    if (rootWin) {
      rootWin.NUCLIDE_SITE_DATA = state.data;
    }
    renderTierGrid("ablationTiersGrid", state.data.ablation_tiers);
    renderTierGrid("zoeTiersGrid", state.data.zoe_tiers);
    renderInvariantsBar("invariantsGrid");
    renderAblationModes();

    try {
      if (rootWin && typeof rootWin.CustomEvent === "function" && typeof rootWin.dispatchEvent === "function") {
        rootWin.dispatchEvent(new rootWin.CustomEvent("nuclide-data-ready", { detail: state.data }));
      }
    } catch (_err) {
      // CustomEvent unavailable
    }
  }

  function init() {
    renderAll();

    var rootWin = typeof window !== "undefined" ? window : null;
    if (rootWin && rootWin.location && rootWin.location.protocol !== "file:" && typeof rootWin.fetch === "function") {
      var fallbackSerialized = JSON.stringify(FALLBACK_DATA);
      rootWin.fetch("./sisters-data.json")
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

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading" && typeof document.addEventListener === "function") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})();
