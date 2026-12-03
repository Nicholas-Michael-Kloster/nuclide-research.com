(function () {
  "use strict";

  var REPO_URL = "https://github.com/Nicholas-Michael-Kloster/nuclide-cryptogate";

  var AUDIT_TIERS = [
    {
      id: "open-core-cli",
      badge: "OPEN RESEARCH · STDLIB CLI",
      name: "Browser Crypto Lab & CryptoGate CLI",
      scope: "Open Stdlib",
      cadence: "zero-dependency Python 3.10+ · zero cloud telemetry",
      highlight: true,
      features: [
        "Pure Python 3.10+ stdlib nuclide-cryptogate CLI & GitHub Action (140/140 pytest, 0 strict mypy issues)",
        "NCG-001..NCG-015 scanner (incl. Secret-Prefix Hash MAC + SHA3-384/512, SHAKE256, KMAC256, BLAKE3, LMS, XMSS)",
        "Active zero-bluff ECB, CTR, LCG, RSA Fermat & verify sha512-lenext verifiers",
        "CycloneDX 1.5 CBOM, SARIF 2.1.0, dual SHA-384 Vault & single-pass 67.5 MB/s (80.19 ms mean) Merkle site-integrity seal",
        "Full 6-lab zero-install Browser Crypto Lab playground"
      ],
      primary_label: "Open Browser Crypto Lab",
      primary_href: "../crypto-lab/index.html",
      secondary_label: "Public GitHub Repository",
      secondary_href: REPO_URL
    },
    {
      id: "lab-kit",
      badge: "ACADEMIC WORKBOOK · 8 LABS",
      name: "Applied Cryptanalysis & CNSA 2.0 Lab Kit",
      scope: "8 Offline Labs",
      cadence: "open curriculum for classrooms, labs & security researchers",
      highlight: false,
      features: [
        "8 structured labs: ECB, CTR crib, LCG, RSA Fermat, CBC-MAC, CNSA 2.0, Round-Diffusion, Zero-Bluff CI",
        "Paired negative controls preventing false-positive bluffing",
        "Deterministic pure-stdlib lab_grader.py (8/8 offline check)",
        "SHA256SUMS.lab sealed workbook & reproducible reference solutions",
        "Self-contained offline verification with zero network calls"
      ],
      primary_label: "Launch Browser Crypto Lab",
      primary_href: "../crypto-lab/index.html",
      secondary_label: "Open Artifact Archive",
      secondary_href: "../shop/index.html"
    },
    {
      id: "cicd-cbom",
      badge: "CI/CD AUTOMATION · CBOM",
      name: "NuClide CryptoGate CI/CD & CBOM",
      scope: "SARIF + CBOM",
      cadence: "reproducible static gates · SARIF 2.1.0 & CycloneDX 1.5",
      highlight: false,
      features: [
        "Pure-stdlib CLI & GitHub Action running entirely inside local runners",
        "Deterministic SARIF 2.1.0 code-scanning gates & CycloneDX 1.5 CBOM exports",
        "Air-gapped offline execution + reproducible SHA-256 verification",
        "Configurable NCG CNSA 2.0 transition policy thresholds",
        "Cross-referenced with Cisco Foundation-sec & Fortinet defensive taxonomies"
      ],
      primary_label: "Open Artifact Archive",
      primary_href: "../shop/index.html",
      secondary_label: "Reproducibility Guide",
      secondary_href: "../support/index.html"
    },
    {
      id: "readiness-audit",
      badge: "SELF-SERVICE PROTOCOL",
      name: "72-Hour Air-Gapped CNSA 2.0 Playbook",
      scope: "72h Protocol",
      cadence: "complete 0-24h / 24-48h / 48-72h engineering guide",
      highlight: false,
      features: [
        "Step-by-step 72-hour offline cryptographic inventory & weak-primitive triage",
        "Active zero-bluff proof-of-weakness methodology with 0% bluffing",
        "Full CycloneDX 1.5 CBOM + GitHub SARIF 2.1.0 artifact verification",
        "Sample Executive Scorecard with SHA-256 provenance seal below",
        "Prioritized 0-24h / 24-48h / 48-72h CNSA 2.0 remediation roadmap"
      ],
      primary_label: "Inspect Sample Scorecard",
      primary_href: "#scorecard",
      secondary_label: "Verify Site Merkle Root",
      secondary_href: "../vault/index.html#panel-integrity"
    }
  ];

  /* Grounded verbatim from nuclide-cryptogate examples/demo_fintech_repo/generated_scorecard/ */
  var SAMPLE_SCORECARD = {
    contract: "nuclide-cryptogate.scorecard.v1",
    project_name: "demo_fintech_repo",
    generated_at: "2026-12-02T23:53:38Z",
    grade: "F",
    cnsa2_readiness_pct: 0.0,
    files_scanned: 3,
    severity_counts: { CRITICAL: 5, HIGH: 8, MEDIUM: 0, LOW: 0 },
    cwe_breakdown: { "CWE-326": 1, "CWE-327": 4, "CWE-328": 4, "CWE-329": 1, "CWE-338": 2, "CWE-798": 1 },
    report_sha256: "df443ab7f6b91c0e4658fbe01af7efb7b5d386ae3f083cd30cbaebfcce9690da",
    primary_source_findings: [
      { file: "legacy_payments.py", line: 7, rule_id: "NCG-010", cwe: "CWE-798", severity: "CRITICAL", algorithm: "Hardcoded Key" },
      { file: "legacy_payments.py", line: 8, rule_id: "NCG-009", cwe: "CWE-329", severity: "CRITICAL", algorithm: "Static IV" },
      { file: "legacy_payments.py", line: 9, rule_id: "NCG-006", cwe: "CWE-327", severity: "CRITICAL", algorithm: "AES-ECB" },
      { file: "legacy_payments.py", line: 10, rule_id: "NCG-008", cwe: "CWE-327", severity: "HIGH", algorithm: "Weak TLS/SSL" },
      { file: "legacy_payments.py", line: 14, rule_id: "NCG-001", cwe: "CWE-328", severity: "HIGH", algorithm: "MD5" },
      { file: "legacy_payments.py", line: 14, rule_id: "NCG-002", cwe: "CWE-328", severity: "HIGH", algorithm: "SHA-1" },
      { file: "legacy_payments.py", line: 15, rule_id: "NCG-001", cwe: "CWE-328", severity: "HIGH", algorithm: "MD5" },
      { file: "legacy_payments.py", line: 16, rule_id: "NCG-002", cwe: "CWE-328", severity: "HIGH", algorithm: "SHA-1" },
      { file: "legacy_payments.py", line: 21, rule_id: "NCG-011", cwe: "CWE-338", severity: "HIGH", algorithm: "Non-CSPRNG" },
      { file: "legacy_payments.py", line: 22, rule_id: "NCG-011", cwe: "CWE-338", severity: "HIGH", algorithm: "Non-CSPRNG" },
      { file: "legacy_rsa_config.json", line: 3, rule_id: "NCG-008", cwe: "CWE-327", severity: "HIGH", algorithm: "Weak TLS/SSL" },
      { file: "legacy_rsa_config.json", line: 4, rule_id: "NCG-007", cwe: "CWE-326", severity: "CRITICAL", algorithm: "RSA (<2048)" },
      { file: "legacy_rsa_config.json", line: 5, rule_id: "NCG-003", cwe: "CWE-327", severity: "CRITICAL", algorithm: "3DES" }
    ],
    verifications: [
      {
        mode: "ecb",
        status: "DECIDE_SIGNAL",
        z_score: 291.9298,
        m2_unbiased: 0.546099,
        evidence_summary: "Detected 1 identical 16-byte block collision pair(s) across 3 blocks (2 unique)."
      },
      {
        mode: "ecb",
        status: "ABSTAIN_INSUFFICIENT_EVIDENCE",
        z_score: -2.1032,
        m2_unbiased: 0.0,
        evidence_summary: "Abstaining: 3 unique 16-byte blocks with 0 collision pairs."
      },
      {
        mode: "ctr",
        status: "DECIDE_SIGNAL",
        z_score: 16.6132,
        m2_unbiased: 0.032609,
        evidence_summary: "CTR nonce reuse confirmed: ASCII ratio=1.000, ascii_z=16.61, z_diff=4.75, z_pt2=7.64."
      },
      {
        mode: "ctr",
        status: "ABSTAIN_INSUFFICIENT_EVIDENCE",
        z_score: 3.7845,
        m2_unbiased: 0.018116,
        evidence_summary: "Abstaining: candidate PT2 lacks non-uniform plaintext structure (ascii_ratio=0.375, ascii_z=0.36, z_diff=0.89)."
      },
      {
        mode: "lcg",
        status: "DECIDE_SIGNAL",
        z_score: 6.0,
        m2_unbiased: 1.0,
        evidence_summary: "Exact LCG state recovered and verified over 6 outputs (m=2147483648, g=1)."
      },
      {
        mode: "rsa",
        status: "DECIDE_SIGNAL",
        z_score: 1.0,
        m2_unbiased: 1.0,
        evidence_summary: "Fermat factorization succeeded in 1 step(s); close-prime RSA key recovered."
      },
      {
        mode: "rsa",
        status: "ABSTAIN_INSUFFICIENT_EVIDENCE",
        z_score: 0.0,
        m2_unbiased: 0.0,
        evidence_summary: "Abstaining: Fermat search exhausted max_steps=100 without factoring n."
      },
      {
        mode: "sha512-lenext",
        status: "DECIDE_SIGNAL",
        z_score: 64.0,
        m2_unbiased: 1.0,
        evidence_summary: "FIPS 180-4 SHA-512 length extension succeeded on sha512_prefix_mac (guessed_key_len=16, glue_pad_bytes=103)."
      },
      {
        mode: "sha512-lenext",
        status: "REFUSED_IMPOSSIBLE",
        z_score: 0.0,
        m2_unbiased: 0.0,
        evidence_summary: "Refused (hmac_sha512): HMAC-SHA-512 wraps the inner hash inside an outer keyed compression H((K^opad) || inner), preventing Merkle-Damgard state continuation."
      }
    ],
    roadmap_72h: [
      {
        window: "0-24 Hours (Containment)",
        actions: [
          "Eliminate CRITICAL weaknesses (3DES, AES-ECB, Hardcoded Key, RSA (<2048), Static IV): remove hardcoded keys, zero/static IVs, ECB mode, RC4/3DES/DES, and RSA < 2048."
        ]
      },
      {
        window: "24-48 Hours (Hardening)",
        actions: [
          "Remediate HIGH findings (MD5, Non-CSPRNG, SHA-1, Weak TLS/SSL): upgrade MD5/SHA-1 to SHA-384, enforce TLS 1.3, and replace non-CSPRNG calls with secrets."
        ]
      },
      {
        window: "48-72 Hours (CNSA 2.0 Gate)",
        actions: [
          "Publish signed CycloneDX 1.5 CBOM and SARIF 2.1.0 gate into CI/CD."
        ]
      }
    ]
  };

  var SAMPLE_CBOM = {
    bomFormat: "CycloneDX",
    specVersion: "1.5",
    serialNumber: "urn:uuid:e30347e0-b467-5c23-8b08-95ed831b4f57",
    version: 1,
    metadata: {
      timestamp: "2026-12-02T14:46:57Z",
      tools: [{ vendor: "NuClide Research", name: "nuclide-cryptogate", version: "0.1.0" }],
      component: { type: "application", name: "demo_fintech_repo" },
      properties: [
        { name: "nuclide:cnsa2_readiness_pct", value: "0.0" },
        { name: "nuclide:grade", value: "F" },
        { name: "nuclide:advisory_only", value: "true" }
      ]
    },
    components: [
      { type: "cryptographic-asset", "bom-ref": "crypto-1-aes-256-gcm", name: "AES-256-GCM", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "block-cipher", parameterSetIdentifier: "AES-256-GCM" } }, properties: [{ name: "nuclide:cnsa2_status", value: "COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "pqc_gateway.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-2-ml-dsa-87", name: "ML-DSA-87", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "signature", parameterSetIdentifier: "ML-DSA-87" } }, properties: [{ name: "nuclide:cnsa2_status", value: "COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "pqc_gateway.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-3-ml-kem-1024", name: "ML-KEM-1024", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "kem", parameterSetIdentifier: "ML-KEM-1024" } }, properties: [{ name: "nuclide:cnsa2_status", value: "COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "pqc_gateway.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-4-sha-384", name: "SHA-384", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "hash", parameterSetIdentifier: "SHA-384" } }, properties: [{ name: "nuclide:cnsa2_status", value: "COMPLIANT" }, { name: "nuclide:occurrences", value: "3" }, { name: "nuclide:files", value: "pqc_gateway.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-5-3des", name: "3DES", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "block-cipher", parameterSetIdentifier: "3DES" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "legacy_rsa_config.json" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-6-aes-ecb", name: "AES-ECB", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "block-cipher", parameterSetIdentifier: "AES-ECB" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-7-hardcoded-key", name: "Hardcoded Key", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "other", parameterSetIdentifier: "Hardcoded Key" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-8-md5", name: "MD5", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "hash", parameterSetIdentifier: "MD5" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "2" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-9-non-csprng", name: "Non-CSPRNG", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "drbg", parameterSetIdentifier: "Non-CSPRNG" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "2" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-10-rsa---2048", name: "RSA (<2048)", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "pke", parameterSetIdentifier: "RSA (<2048)" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "legacy_rsa_config.json" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-11-sha-1", name: "SHA-1", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "hash", parameterSetIdentifier: "SHA-1" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "2" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-12-static-iv", name: "Static IV", cryptoProperties: { assetType: "algorithm", algorithmProperties: { primitive: "other", parameterSetIdentifier: "Static IV" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "1" }, { name: "nuclide:files", value: "legacy_payments.py" }] },
      { type: "cryptographic-asset", "bom-ref": "crypto-13-weak-tls-ssl", name: "Weak TLS/SSL", cryptoProperties: { assetType: "protocol", protocolProperties: { type: "tls", version: "Weak TLS/SSL" } }, properties: [{ name: "nuclide:cnsa2_status", value: "NON_COMPLIANT" }, { name: "nuclide:occurrences", value: "2" }, { name: "nuclide:files", value: "legacy_payments.py, legacy_rsa_config.json" }] }
    ]
  };

  var SAMPLE_SARIF_SNIPPET = {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "NuClide CryptoGate",
            version: "0.1.0",
            informationUri: "https://nuclide-research.com/audit/",
            rules: [
              { id: "NCG-001", name: "MD5", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-328", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-002", name: "SHA-1", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-328", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-003", name: "3DES", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-327", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-006", name: "AES-ECB", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-327", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-007", name: "RSA (<2048)", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-326", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-008", name: "Weak TLS/SSL", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-327", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-009", name: "Static IV", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-329", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-010", name: "Hardcoded Key", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-798", cnsa2_status: "NON_COMPLIANT" } },
              { id: "NCG-011", name: "Non-CSPRNG", defaultConfiguration: { level: "error" }, properties: { cwe: "CWE-338", cnsa2_status: "NON_COMPLIANT" } }
            ]
          }
        },
        results: [
          { ruleId: "NCG-010", level: "error", message: { text: "[CRITICAL] Hardcoded Key (CWE-798, NON_COMPLIANT): Remove hardcoded symmetric key literals and provision keys via hardware-backed KMS." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 7 } } }] },
          { ruleId: "NCG-009", level: "error", message: { text: "[CRITICAL] Static IV (CWE-329, NON_COMPLIANT): Generate a fresh unpredictable CSPRNG nonce/IV per encryption operation." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 8 } } }] },
          { ruleId: "NCG-006", level: "error", message: { text: "[CRITICAL] AES-ECB (CWE-327, NON_COMPLIANT): Replace ECB mode with authenticated encryption (AES-256-GCM) and unique nonces." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 9 } } }] },
          { ruleId: "NCG-008", level: "error", message: { text: "[HIGH] Weak TLS/SSL (CWE-327, NON_COMPLIANT): Enforce TLS 1.3 (or minimum TLS 1.2) and disable SSLv2/SSLv3/TLSv1.0/TLSv1.1." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 10 } } }] },
          { ruleId: "NCG-001", level: "error", message: { text: "[HIGH] MD5 (CWE-328, NON_COMPLIANT): Replace MD5 with SHA-384 or SHA-512 for CNSA 2.0 compliance." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 14 } } }] },
          { ruleId: "NCG-002", level: "error", message: { text: "[HIGH] SHA-1 (CWE-328, NON_COMPLIANT): Replace SHA-1 with SHA-384 or SHA-512 for CNSA 2.0 compliance." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 14 } } }] },
          { ruleId: "NCG-001", level: "error", message: { text: "[HIGH] MD5 (CWE-328, NON_COMPLIANT): Replace MD5 with SHA-384 or SHA-512 for CNSA 2.0 compliance." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 15 } } }] },
          { ruleId: "NCG-002", level: "error", message: { text: "[HIGH] SHA-1 (CWE-328, NON_COMPLIANT): Replace SHA-1 with SHA-384 or SHA-512 for CNSA 2.0 compliance." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 16 } } }] },
          { ruleId: "NCG-011", level: "error", message: { text: "[HIGH] Non-CSPRNG (CWE-338, NON_COMPLIANT): Use the Python stdlib secrets module or OS CSPRNG instead of Mersenne Twister / Math.random." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 21 } } }] },
          { ruleId: "NCG-011", level: "error", message: { text: "[HIGH] Non-CSPRNG (CWE-338, NON_COMPLIANT): Use the Python stdlib secrets module or OS CSPRNG instead of Mersenne Twister / Math.random." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_payments.py" }, region: { startLine: 22 } } }] },
          { ruleId: "NCG-008", level: "error", message: { text: "[HIGH] Weak TLS/SSL (CWE-327, NON_COMPLIANT): Enforce TLS 1.3 (or minimum TLS 1.2) and disable SSLv2/SSLv3/TLSv1.0/TLSv1.1." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_rsa_config.json" }, region: { startLine: 3 } } }] },
          { ruleId: "NCG-007", level: "error", message: { text: "[CRITICAL] RSA (<2048) (CWE-326, NON_COMPLIANT): Eliminate RSA moduli under 2048 bits immediately and transition to ML-KEM-1024 / ML-DSA-87." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_rsa_config.json" }, region: { startLine: 4 } } }] },
          { ruleId: "NCG-003", level: "error", message: { text: "[CRITICAL] 3DES (CWE-327, NON_COMPLIANT): Remove 3DES/DES 64-bit block cipher and adopt AES-256-GCM." }, locations: [{ physicalLocation: { artifactLocation: { uri: "legacy_rsa_config.json" }, region: { startLine: 5 } } }] }
        ]
      }
    ]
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

  function renderTiers() {
    var grid = document.getElementById("auditTiersGrid");
    if (!grid) {
      return;
    }
    grid.textContent = "";

    var frag = document.createDocumentFragment();
    AUDIT_TIERS.forEach(function (t) {
      var card = el("article", { className: "tier-card" + (t.highlight ? " is-featured" : "") });
      card.appendChild(el("span", { className: "tier-badge" }, t.badge));
      card.appendChild(el("h4", null, t.name));
      card.appendChild(el("div", { className: "tier-price" }, t.scope));
      card.appendChild(el("div", { className: "tier-cadence" }, t.cadence));

      var ul = el("ul", { className: "tier-features" });
      t.features.forEach(function (f) {
        ul.appendChild(el("li", null, f));
      });
      card.appendChild(ul);

      var ctaBox = el("div", { className: "audit-tier-cta-stack" });
      ctaBox.appendChild(el("a", linkAttrs("btn " + (t.highlight ? "btn-ruby" : "btn-teal"), t.primary_href), t.primary_label));
      ctaBox.appendChild(el("a", linkAttrs("btn btn-ghost btn-sm", t.secondary_href), t.secondary_label));
      card.appendChild(ctaBox);

      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function renderScorecard() {
    var sc = SAMPLE_SCORECARD;
    var projectEl = document.getElementById("scProject");
    var contractEl = document.getElementById("scContract");
    var genEl = document.getElementById("scGenerated");
    var sealEl = document.getElementById("scSeal");
    var gradeEl = document.getElementById("scGrade");
    var readyEl = document.getElementById("scReadiness");
    var filesEl = document.getElementById("scFiles");
    var sevEl = document.getElementById("scSevSummary");

    if (projectEl) { projectEl.textContent = sc.project_name; }
    if (contractEl) { contractEl.textContent = sc.contract; }
    if (genEl) { genEl.textContent = sc.generated_at; }
    if (sealEl) { sealEl.textContent = sc.report_sha256; }
    if (gradeEl) { gradeEl.textContent = sc.grade; }
    if (readyEl) { readyEl.textContent = sc.cnsa2_readiness_pct.toFixed(1) + "%"; }
    if (filesEl) { filesEl.textContent = String(sc.files_scanned); }
    if (sevEl) {
      sevEl.textContent =
        sc.severity_counts.CRITICAL + "C / " +
        sc.severity_counts.HIGH + "H / " +
        sc.severity_counts.MEDIUM + "M / " +
        sc.severity_counts.LOW + "L";
    }

    var verifBody = document.getElementById("scVerifBody");
    if (verifBody) {
      verifBody.textContent = "";
      var vFrag = document.createDocumentFragment();
      sc.verifications.forEach(function (v) {
        var tr = el("tr");
        var tdMode = el("td", { "data-label": "Mode" });
        tdMode.appendChild(el("code", null, v.mode));
        tr.appendChild(tdMode);

        var tdStat = el("td", { "data-label": "Status" });
        var isSignal = v.status === "DECIDE_SIGNAL";
        tdStat.appendChild(el("span", {
          className: "sc-badge " + (isSignal ? "sc-badge-signal" : "sc-badge-abstain")
        }, v.status));
        tr.appendChild(tdStat);

        tr.appendChild(el("td", { "data-label": "Z-Score" }, v.z_score.toFixed(4)));
        tr.appendChild(el("td", { "data-label": "M2" }, v.m2_unbiased.toFixed(6)));
        tr.appendChild(el("td", { "data-label": "Evidence Summary" }, v.evidence_summary));
        vFrag.appendChild(tr);
      });
      verifBody.appendChild(vFrag);
    }

    var findBody = document.getElementById("scFindingsBody");
    if (findBody) {
      findBody.textContent = "";
      var fFrag = document.createDocumentFragment();
      sc.primary_source_findings.forEach(function (f) {
        var tr = el("tr");
        var tdRule = el("td", { "data-label": "Rule" });
        tdRule.appendChild(el("code", null, f.rule_id));
        tr.appendChild(tdRule);

        var tdSev = el("td", { "data-label": "Severity" });
        tdSev.appendChild(el("span", {
          className: "sc-badge " + (f.severity === "CRITICAL" ? "sc-badge-crit" : "sc-badge-high")
        }, f.severity));
        tr.appendChild(tdSev);

        tr.appendChild(el("td", { "data-label": "Algorithm" }, f.algorithm + " (" + f.cwe + ")"));

        var tdLoc = el("td", { "data-label": "Location" });
        tdLoc.appendChild(el("code", null, f.file + ":" + f.line));
        tr.appendChild(tdLoc);

        fFrag.appendChild(tr);
      });
      findBody.appendChild(fFrag);
    }

    var cbomPre = document.getElementById("scCbomPre");
    if (cbomPre) {
      cbomPre.textContent = JSON.stringify(SAMPLE_CBOM, null, 2);
    }

    var sarifPre = document.getElementById("scSarifPre");
    if (sarifPre) {
      sarifPre.textContent = JSON.stringify(SAMPLE_SARIF_SNIPPET, null, 2);
    }

    var roadmapGrid = document.getElementById("scRoadmapGrid");
    if (roadmapGrid) {
      roadmapGrid.textContent = "";
      var rFrag = document.createDocumentFragment();
      sc.roadmap_72h.forEach(function (phase) {
        var card = el("article", { className: "roadmap-card" });
        card.appendChild(el("h4", null, phase.window));
        var ul = el("ul");
        phase.actions.forEach(function (act) {
          ul.appendChild(el("li", null, act));
        });
        card.appendChild(ul);
        rFrag.appendChild(card);
      });
      roadmapGrid.appendChild(rFrag);
    }
  }

  function bindTabs() {
    var panels = {
      summary: document.getElementById("scPanelSummary"),
      cbom: document.getElementById("scPanelCbom"),
      sarif: document.getElementById("scPanelSarif"),
      roadmap: document.getElementById("scPanelRoadmap")
    };

    var btns = document.querySelectorAll(".sc-tab-btn");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-sc-tab");
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        Object.keys(panels).forEach(function (k) {
          if (panels[k]) {
            if (k === target) {
              panels[k].removeAttribute("hidden");
            } else {
              panels[k].setAttribute("hidden", "");
            }
          }
        });
      });
    });

    var dlBtn = document.getElementById("downloadSampleCbomBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        var payload = JSON.stringify(SAMPLE_CBOM, null, 2) + "\n";
        var blob = new Blob([payload], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "demo_fintech_repo_cbom_cyclonedx_1_5.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    }
  }

  function init() {
    renderTiers();
    renderScorecard();
    bindTabs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
