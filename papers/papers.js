/* ==========================================================================
   nuclide-research.com/papers/papers.js
   Interactive 12-Monograph Filter, Full Structured Reader & BibTeX Citation Desk
   100% Vanilla JS | Strict CSP 'self' | Pure DOM textContent | Zero Telemetry
   ========================================================================== */
(function () {
  "use strict";

  var DOMAIN_PIPELINES = {
    binary: {
      badge: "DOMAIN PIPELINE · BINARY & SYMBOLIC",
      s1Kicker: "STAGE 01 · LIFT",
      s1Label: "37+ ISA & PIE Slice",
      s1Sub: "Zero-base SSA & IFF",
      s2Kicker: "STAGE 02 · REDUCE",
      s2Label: "CFG Min-Cut & Z3",
      s2Sub: "-89.4% CRT noise cut",
      s3Kicker: "STAGE 03 · WITNESS",
      s3Label: "SARIF 2.1.0 & IR",
      s3Sub: "Bounded fail-closed",
      caption: "Binary & Symbolic pipeline: stripped multi-ISA/BEAM ingestion -> CFG boilerplate subtraction & scoped SMT slicing -> deterministic SARIF 2.1.0 witness receipt."
    },
    epistemic: {
      badge: "DOMAIN PIPELINE · EPISTEMIC & AI SAFETY",
      s1Kicker: "STAGE 01 · ISOLATE",
      s1Label: "Context & Stream",
      s1Sub: "Untrusted envelope",
      s2Kicker: "STAGE 02 · CALIBRATE",
      s2Label: "Sorted-Knot Norm",
      s2Sub: "1.22e-15 quadrature",
      s3Kicker: "STAGE 03 · GATE",
      s3Label: "Answer / Ask / Halt",
      s3Sub: "0/200 null bluffs",
      caption: "Epistemic & AI Safety pipeline: untrusted-context envelope isolation -> unbiased finite-sample concentration -> stateless Answer / Ask / Abstain circuit breaker."
    },
    systems: {
      badge: "DOMAIN PIPELINE · CONCURRENCY & CRYPTO",
      s1Kicker: "STAGE 01 · PROBE",
      s1Label: "L3 Bitset & AST",
      s1Sub: "16 MB 3-probe filter",
      s2Kicker: "STAGE 02 · CONFIRM",
      s2Label: "Atomic CAS & CNSA",
      s2Sub: "32 MB 0-mutex ring",
      s3Kicker: "STAGE 03 · SEAL",
      s3Label: "CBOM & SHA-384",
      s3Sub: "CycloneDX 1.5 Merkle",
      caption: "Concurrency & Crypto pipeline: lock-free L3 bitset & binary constant scan -> 64-bit atomic CAS & CNSA 2.0 classification -> SHA-384 Merkle & CycloneDX 1.5 CBOM."
    },
    embodied: {
      badge: "DOMAIN PIPELINE · HARDWARE & OPTICS",
      s1Kicker: "STAGE 01 · SENSE",
      s1Label: "CAN/UDP & Optics",
      s1Sub: "Scheimpflug MTF scan",
      s2Kicker: "STAGE 02 · LOCKSTEP",
      s2Label: "6-Runtime 0-ULP",
      s2Sub: "IEEE-754 bit parity",
      s3Kicker: "STAGE 03 · INTERLOCK",
      s3Label: "Fail-Passive Halt",
      s3Sub: "88/88 ASan / UBSan",
      caption: "Hardware & Optics pipeline: kinematic telemetry & optical MTF capture -> six-runtime 0.000e+00 ULP arithmetic lockstep -> fail-passive pre-actuation interlock."
    }
  };

  var PAPERS = {
    "NR-2026-01": {
      id: "NR-2026-01",
      cat: "epistemic",
      domain: "EPISTEMIC CALCULUS & SELECTIVE ABSTENTION",
      title: "Threshold-Cardinality Spectral Filtration & Causal Selective Abstention",
      abstract: "Integrating support counts across probability thresholds gives exact O(N log N) uncertainty norms and closed-loop abstention gates. Single-number entropy and top-1 confidence miss sharp tail shifts in neural decoders, whereas sorted-knot quadrature captures full distribution shape.",
      method: [
        "Sorted-Knot Lebesgue Quadrature: Recovers exact polynomial moments, Shannon differential integrals, and L4 concentration norms in O(N log N) without grid discretization error.",
        "Cross-Architecture Calibration: Evaluates identical saved probability distributions across 16 transformer architectures and 5 blind datasets (142,456+ samples) against MSP, Margin, and Shannon baselines.",
        "Closed-Loop Causal Control: Wires spectral concentration feedback directly into Answer / Gather-More / Abstain episode decisions rather than passive post-hoc scoring."
      ],
      positive: "Verified Results: 16/16 SymPy symbolic theorems proved with 0 algebraic residual; 1.22e-15 quadrature accuracy across 16 neural models; #1 AUROC on 3D Rician volumes (0.9986, Wilcoxon p < 0.001), 256-patch attention (0.9338), and live 151,936-vocab hallucination detection (0.8382); +34.52 closed-loop reward & 100% trap recovery vs -45.07 blind commit (p = 8.50e-7).",
      negative: "Preserved Negative Controls: Fixed single-threshold cardinality at 0.05 fails on 256-patch uniform-near-1/256 attention (AUROC = 0.5000, motivating full spectral integration); Shannon entropy wins raw AUROC on the 120-sample biomedical aggregate (0.7839 vs 0.7694); naive forward/retrograde JSD mixing stays below chance (AUROC = 0.40870).",
      benchHref: "../autonomy-lab/index.html",
      benchLabel: "Launch Autonomy Lab & 5-Ruler Arena ->",
      bibtexKey: "kloster2026spectral"
    },
    "NR-2026-02": {
      id: "NR-2026-02",
      cat: "epistemic",
      domain: "FINITE-SAMPLE SEQUENTIAL STOPPING",
      title: "Finite-Sample Anytime Sequential Stopping & Unbiased U-Statistic Concentration",
      abstract: "An unbiased pairwise U-statistic stops sequential sampling early on real signal while holding 0/200 false alarms on uniform noise. Standard plug-in estimators overestimate certainty when sample count S stays far below vocabulary size N.",
      method: [
        "Unbiased Pairwise Collision Estimator: Eliminates O(1/S) plug-in bias on high-dimensional discrete streams.",
        "Exact Uniform-Null Variance Inversion: Solves quadratically for minimum sample budget S_min required to separate genuine signal concentration from uniform noise at significance level z.",
        "Tri-State Stopping Gate: Emits GATHER_MORE until finite-sample evidence clears the variance envelope, then transitions deterministically to ANSWER or ABSTAIN."
      ],
      positive: "Verified Results: Stops early at 16 token draws (+8.2 standard deviations) on structured language streams while holding 0.0% false alarms (0 / 200 trials) on uniform-null streams.",
      negative: "Preserved Negative Controls: Properly abstains rather than guessing on full-round cryptographic ciphertext streams indistinguishable from uniform randomness within finite sample budgets.",
      benchHref: "../zoe/index.html",
      benchLabel: "Inspect Answer / Ask / Abstain Gate ->",
      bibtexKey: "kloster2026stopping"
    },
    "NR-2026-03": {
      id: "NR-2026-03",
      cat: "binary",
      domain: "SEMANTIC BINARY VERIFICATION",
      title: "Semantic Binary Analysis & Bounded Execution Space Reduction",
      abstract: "Ablation cuts 2^64 symbolic path growth in stripped binaries by combining typed SSA lifting, input interval partitioning, and bounded loop unrolling. Deterministic syscall stubs keep solver queries fast and reproducible.",
      method: [
        "Multi-ISA Intermediate Lifting: Normalizes 37+ instruction set architectures into typed SSA register and memory transfer graphs.",
        "Equivalence-Class Input Partitioning: Collapses redundant byte-level input permutations into boundary-value symbolic intervals before solver invocation.",
        "Deterministic Environment Stubbing: Replaces non-deterministic syscalls and libc I/O boundaries with side-effect-tracked algebraic summaries."
      ],
      positive: "Verified Results: Scales across 343 static and symbolic analysis passes with deterministic SARIF 2.1.0 witness generation and 300-DPI GEM Spatial IR schematics.",
      negative: "Preserved Negative Controls: Explicitly marks paths exceeding loop-unroll or solver timeout budgets as BOUNDED_UNKNOWN rather than claiming soundness over unvisited states.",
      benchHref: "../ablation-v3/index.html",
      benchLabel: "Open Ablation v3.0 Interactive Portal ->",
      bibtexKey: "kloster2026bounded"
    },
    "NR-2026-04": {
      id: "NR-2026-04",
      cat: "binary",
      domain: "SCOPED SYMBOLIC EXECUTION",
      title: "Scoped Symbolic Execution & Algebraic Struct Recovery in Stripped PIE Binaries",
      abstract: "Zero-base PIE alignment and scoped call-slice execution recover C++ structs and Z3 path witnesses inside 105 MB stripped binaries under 2 GB RAM. Analysts skip global CFG construction and seed symbolic state directly at target routines.",
      method: [
        "Zero-Base PIE Address Alignment: Normalizes runtime relocation offsets against static disassembler slices so cross-tool traces align bit-for-bit.",
        "Scoped Call-Slice Entry Seeding: Initializes symbolic registers and affine pointer bases directly at target subsystem entry points with depth-bounded callee stubbing.",
        "Algebraic Struct & Vtable Recovery: Tracks symbolic base+displacement dereferences to reconstruct C/C++ struct field layouts and virtual dispatch tables from stripped machine code."
      ],
      positive: "Verified Results: Recovers struct layouts and authorization-bypass path witnesses on 105 MB stripped enterprise appliance binaries in seconds within < 2 GB RAM.",
      negative: "Preserved Negative Controls: Callee stubs without verified postcondition summaries propagate explicit taint uncertainty tags instead of silent concrete defaults.",
      benchHref: "../ablation/index.html",
      benchLabel: "Inspect 5-Stage Ablation Pipeline ->",
      bibtexKey: "kloster2026scopedpie"
    },
    "NR-2026-05": {
      id: "NR-2026-05",
      cat: "binary",
      domain: "HIGH-THROUGHPUT FIRMWARE TRIAGE",
      title: "Vectorized Multi-ISA Displacement Scanning & CRT Boilerplate Subtraction",
      abstract: "Vectorized RIP-relative displacement scanning and CellGemma graph min-cuts remove 89.4% of compiler runtime boilerplate from stripped firmware. Every custom authorization and parser routine stays intact for human review.",
      method: [
        "Vectorized Displacement Cross-Referencing: Scans code sections at memory-bandwidth speed to resolve PC-relative string, table, and vtable references prior to full CFG lifting.",
        "CellGemma CFG Min-Cut Subtraction: Identifies and isolates canonical CRT startup, exception-unwinding, and standard-library subgraphs via structural invariants.",
        "Cross-Release Semantic Diffing: Matches surviving application-logic subgraphs across firmware versions even after compiler address shifts."
      ],
      positive: "Verified Results: Eliminates 89.4% of non-application CRT and SDK boilerplate functions on stripped firmware targets while preserving 100% of custom authorization handlers.",
      negative: "Preserved Negative Controls: Retains full toggleable visibility into subtracted CRT nodes so heavily modified custom allocators are never irreversibly hidden.",
      benchHref: "../ablation-v3/index.html",
      benchLabel: "Explore 4-Layer Noise-Ablation Funnel ->",
      bibtexKey: "kloster2026vectorized"
    },
    "NR-2026-06": {
      id: "NR-2026-06",
      cat: "binary",
      domain: "VIRTUAL-MACHINE BYTECODE FORENSICS",
      title: "BEAM IFF Container Integrity & Atom-Table Obfuscation Detection",
      abstract: "A single-pass EA IFF 85 verifier detects chunk stuffing, stripped debug headers, and mutated Atom/AtU8 tables in Erlang and Elixir BEAM bytecode. Adversaries often alter chunk boundaries to break decompilers while keeping modules loadable.",
      method: [
        "Strict EA IFF 85 Chunk Boundary Audit: Verifies 4-byte aligned chunk lengths, nested header invariants, and trailing padding bytes against runtime loader semantics.",
        "Rogue-Chunk & Metadata Strip Detection: Flags non-standard container tags and asymmetric removal of debug/abstract-code chunks.",
        "Atom / AtU8 Symbol-Table Anomaly Scoring: Detects homoglyph collisions, non-printable control identifiers, and index-remapped dispatch obfuscation."
      ],
      positive: "Verified Results: Deterministically separates clean OTP production releases from chunk-stuffed and atom-obfuscated BEAM modules in single-pass offline scans.",
      negative: "Preserved Negative Controls: Distinguishes legitimate release-stripped deployment builds (flagged INFO: stripped_debug_chunks) from malformed or obfuscated chunk tables.",
      benchHref: "../ablation-v3/index.html",
      benchLabel: "View Multi-ISA & Bytecode Support ->",
      bibtexKey: "kloster2026beam"
    },
    "NR-2026-07": {
      id: "NR-2026-07",
      cat: "systems",
      domain: "LOCK-FREE SYSTEMS CONCURRENCY",
      title: "Two-Layer Lock-Free Probabilistic + Atomic CAS Deduplication at Scale",
      abstract: "A fixed 48 MB two-tier bitset and atomic compare-and-swap table deduplicates keys across 1,000+ workers with zero mutex locks. The 16 MB L3-resident bitset drops 98% of repeats in three cache reads.",
      method: [
        "Tier 1 - 16 MB L3-Resident Lock-Free Bitset: Executes three independent hash probes via relaxed atomic bit-tests, rejecting 98% of repeat keys in three cache-resident reads.",
        "Tier 2 - 32 MB 2M-Slot Atomic CAS Confirmation Table: Resolves the remaining 2% candidates with 64-bit fingerprint compare-and-swap slots to eliminate probabilistic false-positive drops.",
        "Bounded Constant-Memory Footprint: Operates inside a fixed 48 MB arena without dynamic heap reallocation or stop-the-world rehashing."
      ],
      positive: "Verified Results: Sustains lock-free throughput across 1,000+ concurrent workers with zero mutex contention and deterministic 48 MB total memory overhead.",
      negative: "Preserved Negative Controls: Explicitly tracks ring-eviction wrap counters under adversarial high-cardinality key floods so saturation is surfaced quantitatively.",
      benchHref: "../edge-stack/index.html",
      benchLabel: "Open C99 / C++17 / Rust Edge Bench ->",
      bibtexKey: "kloster2026lockfree"
    },
    "NR-2026-08": {
      id: "NR-2026-08",
      cat: "epistemic",
      domain: "AUTOREGRESSIVE TRAJECTORY SAFETY",
      title: "The Autoregressive Compliance Cascade: Sequential Drift & Trajectory Circuit Breakers",
      abstract: "Stateless per-turn invariant checks stop multi-turn compliance drift before small framing concessions override initial safety rules. Single-turn benchmarks miss this failure mode because the model conditions on its own prior concessions.",
      method: [
        "Prefix Self-Conditioning Analysis: Quantifies how prior assistant turns shift conditional continuation mass across multi-step dialogues.",
        "Stateless Invariant Re-Anchoring: Evaluates every candidate action and output turn against immutable constitutional predicates independent of conversational momentum.",
        "Adversarial Judge-vs-Referee Tomography: Pairs a primary evaluator against an independent skeptical referee across multi-turn trajectories."
      ],
      positive: "Verified Results: Halts multi-turn compliance drift across adversarial trajectory suites while preserving helpfulness on legitimate technical research inquiries.",
      negative: "Preserved Negative Controls: Documents residual ambiguity zones where human operator clarification (ASK) is required rather than silent heuristic rewriting.",
      benchHref: "../tomography-arena/index.html",
      benchLabel: "Launch Tomography & Referee Arena ->",
      bibtexKey: "kloster2026cascade"
    },
    "NR-2026-09": {
      id: "NR-2026-09",
      cat: "epistemic",
      domain: "UNTRUSTED CONTEXT ISOLATION",
      title: "Conversational Trajectory Manipulation, Context Isolation & Dual-Path Validation",
      abstract: "Tagging external inputs with untrusted_context=True and cross-checking answers against a structured query pipeline blocks prompt-channel hijacking. External text and decompiled strings can never mint tool or network privileges.",
      method: [
        "Explicit Untrusted-Context Envelopes: Wraps all external strings, binary artifacts, and retrieved passages in non-executable untrusted_context=True provenance records.",
        "Dual-Path Query Validation: Executes a deterministic structured query pipeline in parallel with natural-language synthesis and logs any divergence to an immutable disagreement ledger.",
        "Zero-Privilege Observation Layer: Ensures reading or summarizing an untrusted artifact can never mint tool-execution or network capabilities."
      ],
      positive: "Verified Results: 71/71 Dual-Model Consensus Bridge checks passing offline with zero privilege transfer from untrusted context payloads.",
      negative: "Preserved Negative Controls: Cloned identical peer models trigger an explicit ECHO_CHAMBER_WARNING when ensemble disagreement collapses to 0.000.",
      benchHref: "../unified-architecture/index.html#consensus-bridge",
      benchLabel: "Inspect Consensus Bridge Architecture ->",
      bibtexKey: "kloster2026isolation"
    },
    "NR-2026-10": {
      id: "NR-2026-10",
      cat: "binary",
      domain: "DEFENSIVE VERIFICATION COMPLEXITY",
      title: "Verification-Exploitation Asymmetry in High-Dimensional State Systems",
      abstract: "Capability-narrowed interfaces and dominance-frontier guards reduce defensive verification from exponential path search to local choke-point checks. Attackers need one reachable bug, whereas defenders must bound every reachable state.",
      method: [
        "Fail-Closed Interface Narrowing: Replaces ambient stringly-typed authority with small finite-state capability tokens verifiable by exhaustive model checking.",
        "Dominance-Frontier Postcondition Guards: Places algebraic runtime assertions at control-flow choke points that dominate sensitive state transitions.",
        "Deterministic Replay Receipts: Emits cryptographic SHA-384 input/output receipts enabling 1-command regression verification."
      ],
      positive: "Verified Results: Reduces verification obligation complexity from exponential path enumeration to local choke-point invariant checks across modular security boundaries.",
      negative: "Preserved Negative Controls: Vendor-neutral theoretical treatment only; zero unpatched vendor vulnerability specifics or exploit payloads are included.",
      benchHref: "../values/index.html",
      benchLabel: "Review 4-Gate Epistemic Firewall ->",
      bibtexKey: "kloster2026asymmetry"
    },
    "NR-2026-11": {
      id: "NR-2026-11",
      cat: "systems",
      domain: "POST-QUANTUM CRYPTOGRAPHIC HYGIENE",
      title: "Zero-Cloud CNSA 2.0 Cryptographic Bill of Materials (CBOM) & Post-Quantum Auditing",
      abstract: "Nuclide CryptoGate scans source trees and compiled binaries offline to emit signed CycloneDX 1.5 CBOM and SARIF 2.1.0 CNSA 2.0 reports. Air-gapped teams inventory RSA, ECC, ML-KEM, and ML-DSA primitives without uploading code.",
      method: [
        "AST + Binary Constant Fingerprinting: Identifies classical asymmetric (RSA, ECDSA, ECDH), legacy hash/cipher (MD5, SHA-1, 3DES, RC4), and post-quantum (ML-KEM, ML-DSA, SLH-DSA) primitives offline.",
        "CNSA 2.0 Readiness Classification: Maps every discovered primitive and key size against CNSA 2.0 transition milestones and NIST FIPS 203/204/205 profiles.",
        "CycloneDX 1.5 CBOM & SARIF 2.1.0 Emission: Outputs standards-compliant machine-verifiable cryptographic inventories sealed with SHA-384 Merkle roots."
      ],
      positive: "Verified Results: Zero-network offline scanning across source trees and compiled binaries with bit-reproducible CycloneDX 1.5 and SARIF 2.1.0 outputs.",
      negative: "Preserved Negative Controls: Clearly distinguishes test-vector fixtures and non-security checksums (CRC32/FNV-1a layout hashes) from cryptographic authentication primitives.",
      benchHref: "../buy/index.html#downloads",
      benchLabel: "Inspect Live SHA-384 Merkle Manifest ->",
      bibtexKey: "kloster2026cbom"
    },
    "NR-2026-12": {
      id: "NR-2026-12",
      cat: "embodied",
      domain: "FAIL-PASSIVE HARDWARE & 0-ULP KERNELS",
      title: "Fail-Passive Hardware Actuation Bounds, 0-ULP Kernels & Scheimpflug Optical Tomography",
      abstract: "Fail-passive motor interlocks and 0.000e+00 ULP six-runtime math kernels prevent stale sensor state or floating-point drift from triggering unsafe hardware motion. Every physical actuation requires read-only state confirmation and human sign-off.",
      method: [
        "Pre-Actuation Read-Only State Confirmation: Enforces explicit motor-halt interlock checks, kinematic envelope clamping, and human operator sign-off before any actuation command.",
        "Six-Runtime 0.000e+00 ULP Numerical Lockstep: Guarantees identical IEEE-754 bit patterns across C99, C++17, Rust, Python, JavaScript, and WebAssembly.",
        "Scheimpflug & Parseval-MTF Optical Monotonicity: Proves monotonic sharpness contraction under non-negative point-spread blur for focus-stacked scientific tomography."
      ],
      positive: "Verified Results: 88/88 pytest + ASan/UBSan clean biomechanics checks, 18/18 six-runtime 0-ULP lockstep tests, and 6/6 symbolic optical MTF identities proved.",
      negative: "Preserved Negative Controls: All biomedical and biomechanics simulations enforce clinical_action_authorized=False and advisory_only=True strictly.",
      benchHref: "../universal-kernel/index.html",
      benchLabel: "Verify 6-Runtime 0-ULP Lockstep ->",
      bibtexKey: "kloster2026actuation"
    }
  };

  function buildBibtex(p) {
    return [
      "@techreport{" + p.bibtexKey + ",",
      "  author      = {Kloster, Nicholas Michael},",
      "  title       = {{" + p.title + "}},",
      "  institution = {Nuclide Research},",
      "  number      = {" + p.id + "},",
      "  year        = {2026},",
      "  url         = {https://nuclide-research.com/papers/},",
      "  note        = {Open-Access Technical Monograph; verified offline}",
      "}"
    ].join("\n");
  }

  if (typeof window !== "undefined") {
    window.NUCLIDE_PAPERS_DATA = PAPERS;
    window.NUCLIDE_FORMAT_BIBTEX = buildBibtex;
  }

  function initPapersBench() {
    if (!document.getElementById("ppCatalogList") && !document.getElementById("ppReaderTitle")) {
      return;
    }
    var searchIn = document.getElementById("ppSearchInput");
    var clearBtn = document.getElementById("ppClearBtn");
    var emptyResetBtn = document.getElementById("ppEmptyResetBtn");
    var emptyBox = document.getElementById("ppEmptyState");
    var countPill = document.getElementById("ppMatchCount");
    var tabWrap = document.getElementById("ppDomainTabs");
    var cards = Array.prototype.slice.call(document.querySelectorAll("#ppCatalogList .pp-paper-card"));
    var tabs = tabWrap ? Array.prototype.slice.call(tabWrap.querySelectorAll("[role='tab']")) : [];

    var codeEl = document.getElementById("ppReaderCode");
    var titleEl = document.getElementById("ppReaderTitle");
    var bylineEl = document.getElementById("ppReaderByline");
    var absEl = document.getElementById("ppReaderAbstract");
    var methodList = document.getElementById("ppReaderMethod");
    var posEl = document.getElementById("ppReaderPositive");
    var negEl = document.getElementById("ppReaderNegative");
    var bibEl = document.getElementById("ppBibtexOut");
    var copyBibBtn = document.getElementById("ppCopyBibtexBtn");
    var benchLink = document.getElementById("ppReaderBenchLink");

    var pipeFig = document.getElementById("ppPipelineFigure");
    var pipeSvg = document.getElementById("ppPipelineSvg");
    var pipeBadge = document.getElementById("ppPipelineDomainBadge");
    var pipeCaption = document.getElementById("ppPipelineCaption");
    var pipeS1Kicker = document.getElementById("ppPipeS1Kicker");
    var pipeS1Label = document.getElementById("ppPipeS1Label");
    var pipeS1Sub = document.getElementById("ppPipeS1Sub");
    var pipeS2Kicker = document.getElementById("ppPipeS2Kicker");
    var pipeS2Label = document.getElementById("ppPipeS2Label");
    var pipeS2Sub = document.getElementById("ppPipeS2Sub");
    var pipeS3Kicker = document.getElementById("ppPipeS3Kicker");
    var pipeS3Label = document.getElementById("ppPipeS3Label");
    var pipeS3Sub = document.getElementById("ppPipeS3Sub");

    var activeCat = "all";
    var activePaperId = "NR-2026-01";

    function updatePipelineDiagram(domainKey) {
      var key = DOMAIN_PIPELINES[domainKey] ? domainKey : "epistemic";
      var cfg = DOMAIN_PIPELINES[key];
      if (pipeFig) pipeFig.setAttribute("data-pipe-domain", key);
      if (pipeSvg) pipeSvg.setAttribute("data-pipe-domain", key);
      if (pipeBadge) pipeBadge.textContent = cfg.badge;
      if (pipeS1Kicker) pipeS1Kicker.textContent = cfg.s1Kicker;
      if (pipeS1Label) pipeS1Label.textContent = cfg.s1Label;
      if (pipeS1Sub) pipeS1Sub.textContent = cfg.s1Sub;
      if (pipeS2Kicker) pipeS2Kicker.textContent = cfg.s2Kicker;
      if (pipeS2Label) pipeS2Label.textContent = cfg.s2Label;
      if (pipeS2Sub) pipeS2Sub.textContent = cfg.s2Sub;
      if (pipeS3Kicker) pipeS3Kicker.textContent = cfg.s3Kicker;
      if (pipeS3Label) pipeS3Label.textContent = cfg.s3Label;
      if (pipeS3Sub) pipeS3Sub.textContent = cfg.s3Sub;
      if (pipeCaption) pipeCaption.textContent = cfg.caption;
    }

    function selectPaper(paperId, shouldScrollMobile) {
      var p = PAPERS[paperId] || PAPERS["NR-2026-01"];
      activePaperId = p.id;
      updatePipelineDiagram(p.cat || "epistemic");

      cards.forEach(function (card) {
        var isSelected = card.getAttribute("data-paper-id") === activePaperId;
        card.classList.toggle("is-selected", isSelected);
        var readBtn = card.querySelector ? card.querySelector("[data-open-paper]") : null;
        if (readBtn) {
          readBtn.setAttribute("aria-pressed", isSelected ? "true" : "false");
          readBtn.textContent = isSelected ? "Active in Monograph Reader" : "Open in Monograph Reader";
        }
      });

      if (codeEl) codeEl.textContent = p.id + " · " + p.domain;
      if (titleEl) titleEl.textContent = p.title;
      if (bylineEl) bylineEl.textContent = "Nicholas Michael Kloster · Nuclide Research Open-Access Monograph";
      if (absEl) absEl.textContent = p.abstract;
      if (methodList) {
        while (methodList.firstChild) {
          methodList.removeChild(methodList.firstChild);
        }
        p.method.forEach(function (step) {
          var li = document.createElement("li");
          li.textContent = step;
          methodList.appendChild(li);
        });
      }
      if (posEl) posEl.textContent = p.positive;
      if (negEl) negEl.textContent = p.negative;
      if (bibEl) bibEl.textContent = buildBibtex(p);
      if (benchLink) {
        benchLink.setAttribute("href", p.benchHref);
        benchLink.textContent = p.benchLabel;
      }

      if (shouldScrollMobile && typeof window !== "undefined" && window.innerWidth <= 1024) {
        var panel = document.getElementById("paperReaderPanel");
        if (panel && typeof panel.scrollIntoView === "function") {
          panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    function applyFilters() {
      var q = searchIn ? String(searchIn.value || "").trim().toLowerCase() : "";
      var shown = 0;
      var firstShownId = null;

      cards.forEach(function (card) {
        var catMatch = activeCat === "all" || card.getAttribute("data-paper-cat") === activeCat;
        var pid = card.getAttribute("data-paper-id") || "";
        var pObj = PAPERS[pid];
        var hay = (card.textContent + " " + (pObj ? pObj.abstract + " " + pObj.positive : "")).toLowerCase();
        var qMatch = !q || hay.indexOf(q) !== -1;
        var vis = catMatch && qMatch;
        card.hidden = !vis;
        if (vis) {
          shown += 1;
          if (!firstShownId) {
            firstShownId = pid;
          }
        }
      });

      tabs.forEach(function (btn) {
        var on = btn.getAttribute("data-paper-cat") === activeCat;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.setAttribute("tabindex", on ? "0" : "-1");
      });

      if (clearBtn) {
        clearBtn.hidden = !(q || activeCat !== "all");
      }
      if (emptyBox) {
        emptyBox.hidden = shown > 0;
      }
      if (countPill) {
        countPill.textContent = "Showing " + shown + " of " + cards.length + " monographs";
      }
      if (firstShownId && shown > 0) {
        var curCard = cards.find(function (c) { return c.getAttribute("data-paper-id") === activePaperId; });
        if (!curCard || curCard.hidden) {
          selectPaper(firstShownId, false);
        }
      }
    }

    function resetFilters() {
      activeCat = "all";
      if (searchIn) searchIn.value = "";
      applyFilters();
    }

    if (tabWrap) {
      tabWrap.addEventListener("click", function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("[data-paper-cat]") : null;
        if (!btn) return;
        activeCat = btn.getAttribute("data-paper-cat") || "all";
        applyFilters();
      });

      tabWrap.addEventListener("keydown", function (ev) {
        if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft" && ev.key !== "Home" && ev.key !== "End") {
          return;
        }
        var idx = tabs.indexOf(document.activeElement);
        if (idx < 0) return;
        ev.preventDefault();
        var next = idx;
        if (ev.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (ev.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        else if (ev.key === "Home") next = 0;
        else if (ev.key === "End") next = tabs.length - 1;
        tabs[next].focus();
        activeCat = tabs[next].getAttribute("data-paper-cat") || "all";
        applyFilters();
      });
    }

    if (searchIn) {
      searchIn.addEventListener("input", applyFilters);
      searchIn.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          resetFilters();
        }
      });
    }
    if (clearBtn) clearBtn.addEventListener("click", resetFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);

    var listWrap = document.getElementById("ppCatalogList");
    if (listWrap) {
      listWrap.addEventListener("click", function (ev) {
        if (!ev.target || !ev.target.closest) return;
        if (ev.target.closest("a[href]")) return;
        var btn = ev.target.closest("[data-open-paper]");
        if (btn) {
          selectPaper(btn.getAttribute("data-open-paper") || "NR-2026-01", true);
          return;
        }
        var card = ev.target.closest(".pp-paper-card[data-paper-id]");
        if (card) {
          selectPaper(card.getAttribute("data-paper-id") || "NR-2026-01", false);
        }
      });
    }

    if (copyBibBtn && bibEl && !copyBibBtn.hasAttribute("data-copy-target")) {
      copyBibBtn.addEventListener("click", function () {
        var txt = bibEl.textContent || "";
        if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(txt).then(function () {
            if (typeof window !== "undefined" && window.ZoeClipboard && typeof window.ZoeClipboard.confirmCopied === "function") {
              window.ZoeClipboard.confirmCopied(copyBibBtn);
            } else {
              copyBibBtn.textContent = "Copied";
            }
          }).catch(function () {});
        }
      });
    }

    function syncPaperFromHash(shouldScroll) {
      if (typeof window === "undefined" || !window.location || !window.location.hash) {
        return false;
      }
      var rawHash = window.location.hash.slice(1);
      if (!rawHash) {
        return false;
      }
      var hashTarget = document.getElementById(rawHash);
      var targetId = hashTarget && hashTarget.getAttribute ? hashTarget.getAttribute("data-paper-id") : null;
      if (targetId && PAPERS[targetId]) {
        if (hashTarget.hidden) {
          activeCat = "all";
          if (searchIn) searchIn.value = "";
          applyFilters();
        }
        selectPaper(targetId, Boolean(shouldScroll));
        return true;
      }
      return false;
    }

    if (typeof window !== "undefined" && window.location && window.location.hash) {
      var initialEl = document.getElementById(window.location.hash.slice(1));
      if (initialEl && initialEl.getAttribute && initialEl.getAttribute("data-paper-id")) {
        activePaperId = initialEl.getAttribute("data-paper-id");
      }
    }
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("hashchange", function () {
        syncPaperFromHash(true);
      });
    }

    selectPaper(activePaperId, false);
    applyFilters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPapersBench);
  } else {
    initPapersBench();
  }
})();
