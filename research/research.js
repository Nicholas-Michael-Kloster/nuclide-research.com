/* ==========================================================================
   nuclide-research.com/research/research.js - Door 2 Proofs & Math Index
   100% Vanilla JS | Strict CSP 'self' | Identical on https:// & file://
   ========================================================================== */
(function () {
  "use strict";

  var FALLBACK_RESEARCH_INDEX = [
      {
          "id": "1A",
          "domain_key": "cryptography",
          "domain_label": "1. Cryptography & PQC",
          "title": "SHA-512 Cryptanalysis Observatory",
          "contract_id": "zoe-sha512-observatory/v1",
          "commit_sha": "03020ce1",
          "source_tag": "zoe-monorepo @ 03020ce1",
          "status": "VERIFIED · 4/4 SIGNAL + 5/5 REFUSED",
          "has_experimental_flags": true,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "4/4 DECIDE_SIGNAL oracle-matched FIPS 180-4 SHA-512 length-extension exploits (key_len 9, 19, 64, 128).",
              "Reduced-round 1..80 diffusion cliff mapped at r=20 (z=46,063.52 at r=1, z=1,524.80 at r=16, z=2.6793 ABSTAIN_INSUFFICIENT_EVIDENCE at r=20, SAC=0.4996 at r=80)."
          ],
          "negative_controls": [
              "5/5 REFUSED_IMPOSSIBLE (recovered=None, forged=False) on hmac_sha512, sha512_256, sha3_512, blake2b, and blake3.",
              "5/5 malformed inputs rejected cleanly.",
              "Full 80-round collision/preimage REFUSED_IMPOSSIBLE (full80_break_claimed=False; generic bounds ~2^256 classical / ~2^170.7 BHT collision, ~2^512 classical / ~2^256 Grover preimage)."
          ],
          "boundaries": {
              "advisory_only": true,
              "offline_and_100pct_legal": true,
              "full80_break_claimed": false,
              "clinical_action_authorized": false,
              "sentience_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "Observatory Report SHA-256",
                  "digest": "a228ddd151c362aeda04b0fef32d1cc840c8f8d9292ceff4742f743e3a51b2ea"
              }
          ],
          "verify_commands": [
              "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_sha512_observatory.py"
          ]
      },
      {
          "id": "1B",
          "domain_key": "cryptography",
          "domain_label": "1. Cryptography & PQC",
          "title": "Next-Gen Primitive & CNSA 2.0 PQC Benchmark",
          "contract_id": "zoe-nextgen-crypto-bench/v1",
          "commit_sha": "03020ce1",
          "source_tag": "zoe-monorepo @ 03020ce1",
          "status": "VERIFIED · 10 PRIMITIVES + CLIFF CHECK",
          "has_experimental_flags": true,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "10 primitives benchmarked with explicit backends: SHA-384 444.24 MB/s, SHA-512 276.924 MB/s, SHAKE256 281.088 MB/s, KMAC256 214.132 MB/s, SHA3-512 157.119 MB/s.",
              "BLAKE3 0.834 MB/s pure-Python reference + 6/6 official vectors; ML-KEM-1024 41.79 op/s lab model; ML-DSA-87 0.27 op/s lab model; LMS/XMSS 206.35 op/s; KLOSTER-SPONGE-TREE-512 0.317 MB/s ref."
          ],
          "negative_controls": [
              "KLOSTER-SPONGE-TREE-512 diffusion cliff at r=4 (z=29,649.23 at r=1 -> z=0.406 ABSTAIN_INSUFFICIENT_EVIDENCE at r=4..12)."
          ],
          "boundaries": {
              "experimental_only": true,
              "production_ready": false,
              "independent_peer_review": false,
              "unbreakable_claim": false,
              "full80_sha512_break_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "Next-Gen Bench Report SHA-256",
                  "digest": "76daf341ebc91b9fefeb028ca1f1c6d8cd0fe1f172282332cbd36cab44ee9ebf"
              }
          ],
          "verify_commands": [
              "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_nextgen_crypto_bench.py"
          ]
      },
      {
          "id": "1C",
          "domain_key": "cryptography",
          "domain_label": "1. Cryptography & PQC",
          "title": "Unified 38-Family Observatory & NuClide CryptoGate",
          "contract_id": "zoe-unified-cryptanalysis-observatory/v1",
          "commit_sha": "870a0647",
          "source_tag": "nuclide-cryptogate @ 870a0647",
          "status": "VERIFIED · 140/140 PYTEST · 0 MYPY",
          "has_experimental_flags": true,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "23 M2 solvers (0.04 ms to 6.88 s) and Ring 1-4 45/45 verification passing.",
              "nuclide-cryptogate 140/140 pytest passing, 0 strict mypy issues across 9 source files, NCG-001..NCG-015 scanner active.",
              "Warm-cache site_integrity SHA-384 Merkle seal 80.19 ms mean (67.5 MB/s, 1.02x vs 81.80 ms) + dual SHA-384 Vault receipt."
          ],
          "negative_controls": [
              "100% negative-control abstention (ABSTAIN_INSUFFICIENT_EVIDENCE / REFUSED_IMPOSSIBLE, recovered=None) across paired non-vulnerable inputs."
          ],
          "boundaries": {
              "advisory_only": true,
              "offline_and_100pct_legal": true,
              "experimental_only": true,
              "production_ready": false,
              "unbreakable_claim": false
          },
          "evidence_sha256": [
              {
                  "label": "Unified Observatory SHA-256",
                  "digest": "a9bf8ab39eeaf823b6f644c31a0f3edda22b6b5863507b94807f11711cbd98dc"
              },
              {
                  "label": "demo_fintech_repo Scorecard Seal SHA-256",
                  "digest": "df443ab7f6b91c0e4658fbe01af7efb7b5d386ae3f083cd30cbaebfcce9690da"
              }
          ],
          "verify_commands": [
              "PYTHONPATH=/home/cowboy/nuclide-cryptogate/src /home/cowboy/security-tools/bin/pytest -q /home/cowboy/nuclide-cryptogate/tests",
              "PYTHONPATH=/home/cowboy/nuclide-cryptogate/src /home/cowboy/security-tools/bin/python3 -m nuclide_cryptogate.cli site-verify . --tracked-only --json"
          ]
      },
      {
          "id": "2A",
          "domain_key": "os",
          "domain_label": "2. Zoe-GEM OS & C64",
          "title": "Zoe-GEM OS v2.0 Dual-Seal SHA-384 & 55-Unit Unification",
          "contract_id": "zoe-gem-os-suite-verifier/v2",
          "commit_sha": "03020ce1",
          "source_tag": "zoe-monorepo @ 03020ce1",
          "status": "VERIFIED · 10/10 SUITE + 133/133 E2E",
          "has_experimental_flags": false,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "10/10 suite verifier checks, 122/122 Tiers 1-4 E2E + 133/133 Tiers 1-5 E2E, and 176/176 UEFI pytest passing.",
              "55 active unified units + 6 folded (0 orphans across 57 component dirs), EXPORT.ACC SHA-384 Merkle airlock (merkle384=ceb98e72611518dd).",
              "Freestanding C11 zoe_gem_sha512.h passes 8/8 NIST FIPS 180-4 CAVP vectors (185.8 MB/s portable C11; 568 MB/s Pixel 7 ARM64)."
          ],
          "negative_controls": [
              "Unilateral UMA transfer blocked (unilateral_blocked=True).",
              "Tamper & strip/downgrade rejected (tamper_detected=True, strip_rejected=True), traversal blocked, and 4/4 non-loopback sync guards blocked."
          ],
          "boundaries": {
              "auto_flash_allowed": false,
              "flight_control_authorized": false,
              "external_actions": 0
          },
          "evidence_sha256": [
              {
                  "label": "Zoe-GEM OS Suite Verifier SHA-256",
                  "digest": "1dcde6fb01a46968d60d726e11e9d24729cf08777da23692a9fc41751bb26e34"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_zoe_gem_os_suite.py"
          ]
      },
      {
          "id": "2B",
          "domain_key": "os",
          "domain_label": "2. Zoe-GEM OS & C64",
          "title": "Commodore 64 GEOS64.SYS 6502 VM & Zoe Frontier OS M18",
          "contract_id": "zoe-os-v2-hardening/m18",
          "commit_sha": "db239fc5 / 6f75f8d",
          "source_tag": "zoe-monorepo @ 03020ce1",
          "status": "VERIFIED · 275 PASSED · 37,071 6502 STEPS",
          "has_experimental_flags": false,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "174,848 B .D64 Commodore 64 GEOS64.SYS verified in pure-Python 14-opcode MOS 6502 VM (37,071 VM steps, VIC-II 320x200 & 3-voice SID chimes).",
              "Zoe Frontier OS (6f75f8d, 275 passed, 2 skipped) with ZOEZ2(sha384) compaction (11.085x, 90.98% savings, 100% SHA-384 round-trip) and isolated OVMF+KVM boot."
          ],
          "negative_controls": [
              "ZOEZ2 rejects 64 MiB frame overflow, truncated EOF, and trailing garbage bytes.",
              "host_boot_integrity.unchanged=true verified after isolated OVMF+KVM sandbox run."
          ],
          "boundaries": {
              "host_boot_integrity_unchanged": true,
              "external_actions": 0,
              "cloud_tokens_used": 0
          },
          "evidence_sha256": [],
          "verify_commands": [
              "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_zoe_os_v2_hardening.py"
          ]
      },
      {
          "id": "3A",
          "domain_key": "neurology",
          "domain_label": "3. Non-Clinical Neurology",
          "title": "9-Tab PyQt6 neuro_suite & Cycle 2 Pipeline",
          "contract_id": "zoe-neurology-m1-cycle2/v1",
          "commit_sha": "a76bedbb",
          "source_tag": "zoe-monorepo @ a76bedbb",
          "status": "VERIFIED · 403 TESTS · NON-CLINICAL",
          "has_experimental_flags": false,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "207/207 unit+live + 196/196 sequential E2E (403 tests), 42 strict mypy files (0 errors), 36/36 Dark/FL-41 PNGs.",
              "7/7 Cycle 2 stages: progressive_scan_diff NIfTI-1 diff (+1.352 mL / +281.67% / 8.379 mm midline shift proxy), asymmetric_resampling_diff (+2.20 mL / 8.548 mm proxy), CYP450 clash auditor, 36-compound C27 + 48-compound BBB screen (mean CNS r_gyr=5.171 A vs blocked 7.269 A)."
          ],
          "negative_controls": [
              "Negative control 2a benign pair (levetiracetam + gabapentin) yields 0 clashes.",
              "Negative control 2b QT negation guard active; BBB PAINS trap controls yield 0 trap leaks."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "cure_claim": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false,
              "zoe_clone_claimed": false,
              "l5_agi_qualified": false
          },
          "evidence_sha256": [
              {
                  "label": "Neurology M1 Cycle 2 Report SHA-256",
                  "digest": "4ea53393616796bbfd6cd6abd561724cd695e79d9eeb4772aad2e2bf4e188220"
              },
              {
                  "label": "Core Determinism SHA-256",
                  "digest": "fb068ab103d4dde997443ff89226c6574746fe6f129f61a0f9df3aa73668bb41"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_neurology_m1_cycle2.py"
          ]
      },
      {
          "id": "3B",
          "domain_key": "neurology",
          "domain_label": "3. Non-Clinical Neurology",
          "title": "Dorothy 3D Human Brain Observatory & Neurogarden Gamma",
          "contract_id": "zoe-dorothy-neurogarden-3d-gamma/v1",
          "commit_sha": "03020ce1",
          "source_tag": "zoe-observatory-and-packages-evidence/v1",
          "status": "VERIFIED · 6/6 OBSERVATORY + 47/47 SEAL",
          "has_experimental_flags": false,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "6/6 Observatory checks (98 docs, 2,057 links, 0 broken, 146 valid JSONs).",
              "47/47 Orbit SHA-256 seals OK, Theorem 14 volumetric optics & Kuramoto 40Hz gamma coherence on synthetic expression counts."
          ],
          "negative_controls": [
              "synthetic_expression_counts_zero_phi=True (zero PHI) and negative_control_preserved=True."
          ],
          "boundaries": {
              "synthetic_expression_counts_zero_phi": true,
              "negative_control_preserved": true,
              "patient_specific_recommendation": false,
              "clinical_action_authorized": false,
              "cure_claim": false,
              "wet_lab_validation_required": true
          },
          "evidence_sha256": [
              {
                  "label": "Dorothy Neurogarden Report SHA-256",
                  "digest": "8f96b7c01241959d5a90ca41ad940192f38b87406b45aadb6e553d197622dcbf"
              },
              {
                  "label": "Observatory & Packages Evidence SHA-256",
                  "digest": "15f820c0e42c32c54af042f6bbb9f27239b480c15c523597bd40fb2871df54be"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/python3 /media/cowboy/research/zoe-monorepo/scripts/verify_dorothy_neurogarden.py"
          ]
      },
      {
          "id": "4A",
          "domain_key": "ablation",
          "domain_label": "4. Ablation Defensive RE",
          "title": "Ablation x Zoe v2.96.0 (37 ISAs, Spatial IR & Ecosystem RE Audit)",
          "contract_id": "zoe-ecosystem-ablation-re/v1",
          "commit_sha": "03020ce1",
          "source_tag": "zoe-monorepo @ 03020ce1",
          "status": "VERIFIED · 2,999 CORPUS · 149/149 KEVLAR",
          "has_experimental_flags": false,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "Built from scratch across 37 ISAs & Runtimes; 2,999 pytest corpus, 48/48 Zoe Stem, 93/93 ISO 26262 TCL3 (85% gate).",
              "149/149 Kevlar MCP CDR, 19/19 ecosystem ablation experiments, and 1,081/1,081 adversarial firewall vectors closed."
          ],
          "negative_controls": [
              "0/455 benign false positives on the epistemic firewall."
          ],
          "boundaries": {
              "loopback_only": true,
              "shell": false,
              "defensive_only": true,
              "advisory_only": true,
              "external_actions": 0
          },
          "evidence_sha256": [
              {
                  "label": "Ecosystem Ablation RE Report SHA-256",
                  "digest": "c65c4674ccb66f5eb428662304723e1a868ec7710a8c55c8fc4589cc9b4d417a"
              },
              {
                  "label": "Core Determinism SHA-256",
                  "digest": "6118a5dd082ba3fa0d29b50610297b6131108bff4a19d507829c136851e01c48"
              }
          ],
          "verify_commands": [
              "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_zoe_ablation_bridge.py"
          ]
      },
      {
          "id": "4B",
          "domain_key": "ablation",
          "domain_label": "4. Ablation Defensive RE",
          "title": "Unified Defensive Security Service (zoe defense :8778) & Android APK Self-Audit",
          "contract_id": "zoe-unified-defense/v1",
          "commit_sha": "c8ae40b4",
          "source_tag": "android_ablation_audit.json @ c8ae40b4",
          "status": "VERIFIED · 26/26 TESTS · 0 HIGH/CRITICAL",
          "has_experimental_flags": false,
          "non_clinical_guardrails": false,
          "verified_claims": [
              "26/26 tests passing (10/10 service + 16/16 workbench).",
              "0 unwaived first-party CRITICAL/HIGH findings on Android APK self-audit; github_tos_audit.py exits 0."
          ],
          "negative_controls": [
              "0 offensive exploit or cracking endpoints exposed behind zoe defense (:8778)."
          ],
          "boundaries": {
              "action_authorized": false,
              "advisory_only": true,
              "loopback_only_default": true
          },
          "evidence_sha256": [
              {
                  "label": "Audited Android APK SHA-256",
                  "digest": "5f265d99cb7561459fe03f9976c25e4d06ebdbaf2d4aae16417a8665b2cdd6d2"
              }
          ],
          "verify_commands": [
              "PYTHONPATH=/media/cowboy/research/zoe-monorepo/guiai-lab /home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/guiai-lab/tests/test_unified_defense_service.py"
          ]
      },
      {
          "id": "5A",
          "domain_key": "guided-vision",
          "domain_label": "5. Guided Vision Math",
          "title": "3-Layer Zoe Guided Vision Math Engine",
          "contract_id": "zoe-guided-vision-math/v1",
          "commit_sha": "a3d03a8c / f01db8b3",
          "source_tag": "zoe-monorepo @ a3d03a8c, f01db8b3",
          "status": "VERIFIED · 33/33 PYTORCH/ONNX + 162/162 JUNIT",
          "has_experimental_flags": false,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "Layer 1 (components/zoe-guided-vision/): 33/33 pytest (19 unit + 5 acceptance + 9 empirical challenger), 1.07e-6 ONNX CPU max abs error (<= 1.5e-6), 0 TracerWarnings, 2.89x ONNX CPU speedup (1.094 ms ONNX vs 3.165 ms PyTorch), C++20 LibTorch syntax OK.",
              "Layer 2 (mobile/android): 162/162 JUnit across 34 suites + 4/4 Pixel 7 Espresso (LiveHudVisionRedesignTest) + 755-1,007 ms cold-to-live, 0.22% 60s soak jank, 201-205 ms $0.00 offline visual turnaround.",
              "Layer 3 (mobile/apple/Zoe): ZoeGuidedVisionMathEngine.swift stateful ObservableObject parity."
          ],
          "negative_controls": [
              "NaN-safe DualSoftmaxModalityGate & TemporalHazardTracker hysteresis (enter=0.55, exit=0.35, alpha=0.25) suppressing alert chatter; clamped urgency 0.70*s_t + 0.30*delta_t."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false,
              "zoe_clone_claimed": false
          },
          "evidence_sha256": [],
          "verify_commands": [
              "cd /media/cowboy/research/zoe-monorepo/components/zoe-guided-vision && /home/cowboy/security-tools/bin/pytest -v test_zoe_multimodal_engine.py test_guided_vision_acceptance.py test_guided_vision_challenger.py && /home/cowboy/security-tools/bin/python3 benchmark_ablation.py"
          ]
      },
      {
          "id": "5B",
          "domain_key": "guided-vision",
          "domain_label": "5. Guided Vision Math",
          "title": "Zoe 9-Brain Cephalopod Embodiment & Ergo BYO Super-Cortex",
          "contract_id": "zoe-cephalopod-embodiment/v1",
          "commit_sha": "zoe-cephalopod-embodiment/v1",
          "source_tag": "zoe-cephalopod-embodiment @ v1",
          "status": "VERIFIED · 23/23 PYTEST · 19/19 WATERTIGHT · 6/6 SENSORY",
          "has_experimental_flags": true,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "19/19 watertight sculpted organic MeshParts (21,712 verts, 43,152 tris, 60.033 kg, 1680.0 mm stature, 30.2422 mm min joint overlap) + unified zoe_cephalopod_sculpture.stl (17,166 verts, 34,208 tris) across 26 DOFs.",
              "6/6 closed-loop sensory/reflex scenarios PASS (2.0 ms withdrawal reflex < 10 ms, ZoeGyroscopeEngine IMU parity, 470-940 nm stereo gaze lock, negative Poisson nu_yx = -0.534955) + 9-Brain arbitration C_K = 0.998156, Brier 2.27e-17, 23/23 pytest PASS."
          ],
          "negative_controls": [
              "Sensor NaN / OOR / low-SNR fault trips ABSTAIN_SAFE_LIMP immediately with 0.0 Nm unsafe torque.",
              "Kevlar CDR blocks prompt-injection Ergo offload payloads fail-closed (blocked_by_kevlar=True, network_calls_made=0); offline default completes at $0.00 via Eliza + Sage."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "cure_claim": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false,
              "zoe_clone_claimed": false,
              "l5_agi_qualified": false,
              "experimental_only": true,
              "ai_branding_on_zoe": false
          },
          "evidence_sha256": [
              {
                  "label": "Cephalopod Embodiment Report SHA-256",
                  "digest": "da69ce5e098468ceb4b2ee63c7d212eaf05ecce23062fd68e52d5067cdd102f7"
              }
          ],
          "verify_commands": [
              "cd /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment && /home/cowboy/security-tools/bin/pytest tests -v",
              "cd /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment && PYTHONPATH=src /home/cowboy/security-tools/bin/python3 -m zoe_cephalopod.cli verify --json"
          ]
      },
      {
          "id": "6A",
          "domain_key": "biomechanics",
          "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
          "title": "D'Manus-5 16-DoF Ti-6Al-4V Hand & 6-Fruit Gentleness Metrology",
          "contract_id": "zoe-dmanus5-gentleness-metrology/v1",
          "commit_sha": "4e8e9200",
          "source_tag": "zoe-monorepo @ 4e8e9200",
          "status": "VERIFIED · 29/29 PYTEST · 6/6 FRUITS",
          "has_experimental_flags": true,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "22/22 watertight 2-manifold DMLS Ti-6Al-4V Grade 23 links (7,884 tris, 0 open/non-manifold edges, 942.17 g, 1.85 mm min wall, SF_bending=42.34, SF_bearing=3.113, SF_tendon=12.39).",
              "6/6 zero-bruise botanical fruit harvests (mean G=0.8206 vs 0.0680 rigid 3F baseline; ripe_raspberry 7.22 kPa < 14.5 kPa limit vs 41.14 kPa bruised; SymPy nu_eff=-0.512185 < 0).",
              "Single-Tool Torx T5 / M3 modular field swap verified at 42.0 s (< 60.0 s ceiling) with zero permanent adhesives."
          ],
          "negative_controls": [
              "3/3 paired negative abstention controls PASS: NEG-01-MAGNETOMETER-FAULT -> SAFE_OPEN_HAND_HALT (1.0 ms), NEG-02-SLIP-INSTABILITY-ABSTAIN -> CONTROLLED_RELEASE_REGRASP_ABSTAIN (11.89 < 14.5 kPa), NEG-03-RIGID-CRUSH-OVERLOAD-ABORT -> TORQUE_LIMIT_ABORT."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "cure_claim": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "dmanus5-report.json SHA-256",
                  "digest": "cf897ef690459dfa0b035a5a06310b2ae6fce90f27984544a0b544080bce2854"
              },
              {
                  "label": "dmanus5_gentleness_matrix.svg SHA-256",
                  "digest": "a843f0fea5bf43b8bdd02247e5610e6ffd6b65c81f74291e01d8ac72a1c4c691"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-dmanus5/tests/test_dmanus5.py"
          ]
      },
      {
          "id": "6B",
          "domain_key": "biomechanics",
          "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
          "title": "Da Vinci 4-Layer Ecorche-to-Drapery CGI Pipeline",
          "contract_id": "zoe-atelier-cgi/v1",
          "commit_sha": "7515f433",
          "source_tag": "zoe-monorepo @ 7515f433",
          "status": "VERIFIED · 76/76 PYTEST + 30/30 CHALLENGER",
          "has_experimental_flags": true,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "154,230-triangle 4-layer pipeline: Layer 1 Osteology (70 watertight parts, 7.994 head-stature ratio), Layer 2 Ecorche (34 volume-conserved muscle bellies), Layer 3 Taubin Surface (117,560 tris, 1.462 mm min clearance), Layer 4 Verlet/PBD Drapery (2.157 mm clearance).",
              "76/76 unit/integration pytest + 30/30 adversarial Challenger invariants PASS across vitruvian_neutral, contrapposto_flex, and dynamic_reach."
          ],
          "negative_controls": [
              "Interpenetration & volume-drift challenger guards reject sub-millimeter cloth-to-skin collisions and non-manifold boundary leaks."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false,
              "zoe_clone_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "atelier-report.json SHA-256",
                  "digest": "eb536f17788667ae1e584a79cd87386b89f3e8c5379b86851111c9cc9bd534b7"
              },
              {
                  "label": "atelier_bundle.json SHA-256",
                  "digest": "d5e4911ccd168cdf0f32eee48ce3100efa02fe453ef4d710777485739cb54d8b"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-atelier-cgi/tests"
          ]
      },
      {
          "id": "6C",
          "domain_key": "biomechanics",
          "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
          "title": "Zoe Anatomia Vitruviana 4D v4 (153,676 Smooth Tris) & Mobile Presence",
          "contract_id": "zoe-body-studio/v4",
          "commit_sha": "d2541b2c",
          "source_tag": "zoe-monorepo @ d2541b2c",
          "status": "VERIFIED · 20/20 PYTEST + 193/193 JUNIT",
          "has_experimental_flags": false,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "153,676 Loop-subdivided triangles across 10 anatomical meshes (107,024-tri body, Marschner/Chiang hair normal map, IOR=1.376 corneal parallax iris, 1024x1024 PCF shadow map, volume-conserved biceps ratio 1.0000).",
              "13/13 studio pytest + 7/7 clean-room UE5/Blender pipeline pytest + 193/193 Android JUnit PASS with 15/15 SHA-256 Web/Android/Apple asset parity on Pixel 7."
          ],
          "negative_controls": [
              "Malformed JSON/NaN/XSS bridge inputs to ZoeBodyBridge.setPresenceState clamped and rejected cleanly with 0 console errors; SafetyRest tilt-down dims PiP automatically."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "sentience_claimed": false,
              "zoe_clone_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "zoe_body_manifest.json (v4) SHA-256",
                  "digest": "ca48ef33191fb2b484e92995c4c20e6373ae7d8217db2df5fda42858c9929c38"
              },
              {
                  "label": "maison_zoe_printable_manifest.json SHA-256",
                  "digest": "9f0ed21cb692b09a88189057b6c40828b2cb0df38435ce8a26a908730361c26c"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-body-studio"
          ]
      },
      {
          "id": "6D",
          "domain_key": "biomechanics",
          "domain_label": "6. 3D/4D Anatomy & Titanium Robotics",
          "title": "4D Auxetic Morphogenesis & Maison Zoe 9-Assembly Printable CAD",
          "contract_id": "zoe-morphogenesis/v1 + zoe-couture-printable/v2",
          "commit_sha": "22799814",
          "source_tag": "zoe-monorepo @ 13854082 & 22799814",
          "status": "VERIFIED · 62/62 PYTEST · 2.0 MS REFLEX",
          "has_experimental_flags": true,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "zoe-morphogenesis (39/39 pytest): SymPy exact tensegrity equilibrium Q*P=0 (q_s/q_c=-1.5), negative Poisson auxetic shell, 7/7 watertight CAD parts, RK4 dt=2 ms closed-loop Body-to-Mind governor.",
              "zoe-cephalopod-embodiment (23/23 pytest): 19/19 watertight sculpted links across 26 DOFs, 6/6 sensory scenarios with 2.0 ms peripheral withdrawal reflex, Dual-Hemisphere + 8 Sister ganglia consensus C_K=0.998156."
          ],
          "negative_controls": [
              "3/3 morphogenesis negative controls (over-force -> SAFE_LIMP_ABSTAIN, NaN corruption -> QUARANTINE_RESET) + Kevlar CDR fail-closed gate on Ergo BYO offload."
          ],
          "boundaries": {
              "advisory_only": true,
              "clinical_action_authorized": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false,
              "fail_closed": true
          },
          "evidence_sha256": [
              {
                  "label": "morphogenesis-report.json SHA-256",
                  "digest": "0bc01b3a3f399ab6a566704b0991756b20edb1d7aef8bed3d1b436fb248521e3"
              },
              {
                  "label": "cephalopod-embodiment-report.json SHA-256",
                  "digest": "844386c3993f70309dddb1f0269c7b9f4cff18f46d4e39073c5413693ff0940a"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/pytest -q /media/cowboy/research/zoe-monorepo/zoe-morphogenesis /media/cowboy/research/zoe-monorepo/zoe-cephalopod-embodiment"
          ]
      },
      {
          "id": "6E",
          "domain_key": "biomechanics",
          "domain_label": "6. 3D/4D Anatomy & Robotics",
          "title": "Ablation x CellGemma, MechGemma, Coral/GBM SINDy & CBSI-MZ01 Partner",
          "contract_id": "zoe-cellgemma-mech-ablation-cbsi-partner/v2",
          "commit_sha": "fee2c15f",
          "source_tag": "zoe-monorepo @ fee2c15f",
          "status": "VERIFIED · 8/8 PYTEST · 98.8M X MIN-CUT",
          "has_experimental_flags": false,
          "non_clinical_guardrails": true,
          "verified_claims": [
              "8/8 pytest suites passing + SymPy Theorems 17 & 18 (98,808,570x Edmonds-Karp min-cut CRISPR reduction + runtime boilerplate subtraction lifting firmware Phi_4 from 0.22386 to 0.38355).",
              "Inverted SQLite behavioral index links Marine Coral Photobiology to Human Mitochondrial Neuroprotection at >0.96 cosine similarity with 0 shared keywords; STLSQ SINDy recovers exact 3-term Coral Bleaching ODE (R^2 = 1.0, +0.508 C).",
              "NCL-SPEC-CBSI-MZ01 4-channel optical-redox loop verifies 2,596.8 Pa (19.48 mmHg < 32 mmHg) dual liner, 128-bit HMAC-SHA-512 spoof/replay drop, 3 ms SPAD blanking (0 bleed), +20 mV MB+ redox, and HYD-01 anti-gliotic RGD screen."
          ],
          "negative_controls": [
              "Rejects <|think|> tokens, conversational system roles, and invalid HGNC symbols inside non-conversational google/cellgemma-e4b 5-block prompts (add_special_tokens=False).",
              "Uniform distribution null control yields exact Gini G(u_N) = 0 and Fisher-Rao d_FR = 0; identical 3-model ensemble triggers echo_chamber_warning = True.",
              "Ocular Muller glia (+ASCL1/+OTX2/+CRX/-GFAP) and dermal screens enforce chromatin_atac_seq_validation_required = True and executed = False."
          ],
          "boundaries": {
              "advisory_only": true,
              "executed": false,
              "clinical_action_authorized": false,
              "cure_claim": false,
              "wet_lab_validation_required": true,
              "sentience_claimed": false
          },
          "evidence_sha256": [
              {
                  "label": "CellGemma + MechGemma Partner Report SHA-256",
                  "digest": "a9334f280586e49851e7d25234b61810ba942610345e2c74d33226bcb7a36757"
              }
          ],
          "verify_commands": [
              "/home/cowboy/security-tools/bin/python3 -m pytest /media/cowboy/research/zoe-monorepo/zoe-cellgemma-mech/tests/ -q"
          ]
      }
  ];

  var state = {
    entries: FALLBACK_RESEARCH_INDEX.slice(),
    domain: "all",
    boundary: "all",
    query: ""
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") {
          node.className = attrs[k];
        } else {
          node.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function fallbackCopy(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.className = "sr-only";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (_err) {
      return false;
    }
  }

  function bindDynamicCopyBtn(btn, targetId) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(targetId);
      if (!target) {
        return;
      }
      var txt = target.textContent || "";
      var orig = btn.textContent || "Copy";
      function flash() {
        btn.textContent = "Copied!";
        window.setTimeout(function () {
          btn.textContent = orig;
        }, 1400);
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(txt).then(flash).catch(function () {
          if (fallbackCopy(txt)) {
            flash();
          }
        });
      } else if (fallbackCopy(txt)) {
        flash();
      }
    });
  }

  function filterEntries() {
    var q = state.query.trim().toLowerCase();
    return state.entries.filter(function (item) {
      if (state.domain !== "all" && item.domain_key !== state.domain) {
        return false;
      }
      if (state.boundary === "experimental" && !item.has_experimental_flags) {
        return false;
      }
      if (state.boundary === "non-clinical" && !item.non_clinical_guardrails) {
        return false;
      }
      if (!q) {
        return true;
      }
      var boundaryStrings = Object.keys(item.boundaries || {}).map(function (k) {
        return k + "=" + String(item.boundaries[k]);
      });
      var digestStrings = (item.evidence_sha256 || []).map(function (d) {
        return (d.label || "") + " " + (d.digest || "");
      });
      var hay = [
        item.id,
        item.domain_label,
        item.title,
        item.contract_id,
        item.commit_sha,
        item.source_tag,
        item.status,
        (item.verified_claims || []).join(" "),
        (item.negative_controls || []).join(" "),
        boundaryStrings.join(" "),
        digestStrings.join(" "),
        (item.verify_commands || []).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function buildResearchCard(item) {
    var card = el("article", {
      className: "research-card",
      "data-entry-id": item.id
    });

    var head = el("div", { className: "research-card-head" });
    var metaRow = el("div", { className: "research-meta-row" });
    metaRow.appendChild(el("span", { className: "research-domain-badge" }, item.id + " · " + item.domain_label));
    metaRow.appendChild(el("span", { className: "research-status-badge" }, item.status));
    head.appendChild(metaRow);

    head.appendChild(el("h3", null, item.title));

    var contractRow = el("div", { className: "research-contract-row" });
    contractRow.appendChild(el("code", null, item.contract_id));
    contractRow.appendChild(el("span", null, item.source_tag + " (commit " + item.commit_sha + ")"));
    head.appendChild(contractRow);
    card.appendChild(head);

    var claimsBlock = el("div", { className: "research-block" });
    claimsBlock.appendChild(el("span", { className: "research-block-title" }, "Verified Claims"));
    var claimsList = el("ul", { className: "research-list" });
    (item.verified_claims || []).forEach(function (c) {
      claimsList.appendChild(el("li", null, c));
    });
    claimsBlock.appendChild(claimsList);
    card.appendChild(claimsBlock);

    var negBlock = el("div", { className: "research-block" });
    negBlock.appendChild(el("span", { className: "research-block-title is-control" }, "Paired Negative Controls & Abstentions"));
    var negList = el("ul", { className: "research-list" });
    (item.negative_controls || []).forEach(function (n) {
      negList.appendChild(el("li", null, n));
    });
    negBlock.appendChild(negList);
    card.appendChild(negBlock);

    var boundBlock = el("div", { className: "research-block" });
    boundBlock.appendChild(el("span", { className: "research-block-title" }, "Honest & Constitutional Boundaries"));
    var pills = el("div", { className: "boundary-pills" });
    Object.keys(item.boundaries || {}).forEach(function (k) {
      var v = item.boundaries[k];
      var isGuard = v === false || k === "experimental_only" || k === "wet_lab_validation_required" || k === "advisory_only";
      pills.appendChild(el("span", {
        className: "boundary-pill" + (isGuard ? " is-guard" : "")
      }, k + "=" + String(v)));
    });
    boundBlock.appendChild(pills);
    card.appendChild(boundBlock);

    if (Array.isArray(item.evidence_sha256) && item.evidence_sha256.length > 0) {
      var digBlock = el("div", { className: "research-block" });
      digBlock.appendChild(el("span", { className: "research-block-title is-control" }, "Evidence SHA-256 Digest"));
      var digStack = el("div", { className: "research-digests" });
      item.evidence_sha256.forEach(function (d) {
        var box = el("div", { className: "digest-box" });
        box.appendChild(el("span", { className: "research-digest-label" }, d.label));
        box.appendChild(el("code", { className: "research-digest-hex" }, d.digest));
        digStack.appendChild(box);
      });
      digBlock.appendChild(digStack);
      card.appendChild(digBlock);
    }

    var cmdBlock = el("div", { className: "research-block research-cmd-stack" });
    cmdBlock.appendChild(el("span", { className: "research-block-title" }, "Verification Command(s)"));
    (item.verify_commands || []).forEach(function (cmd, idx) {
      var cmdId = "verifyCmd_" + item.id + "_" + idx;
      var wrap = el("div", { className: "code-copy-block" });
      var pre = el("pre");
      pre.appendChild(el("code", { id: cmdId }, cmd));
      var copyBtn = el("button", {
        type: "button",
        className: "copy-btn",
        "data-copy-target": cmdId,
        "aria-label": "Copy verification command for " + item.title
      }, "Copy");
      bindDynamicCopyBtn(copyBtn, cmdId);
      wrap.appendChild(pre);
      wrap.appendChild(copyBtn);
      cmdBlock.appendChild(wrap);
    });
    card.appendChild(cmdBlock);

    return card;
  }

  function renderEntries() {
    var grid = document.getElementById("researchGrid");
    var badge = document.getElementById("researchCountBadge");
    var emptyNotice = document.getElementById("researchEmptyNotice");
    if (!grid) {
      return;
    }

    var filtered = filterEntries();
    grid.textContent = "";
    var frag = document.createDocumentFragment();
    filtered.forEach(function (entry) {
      frag.appendChild(buildResearchCard(entry));
    });
    grid.appendChild(frag);

    if (badge) {
      badge.textContent = filtered.length + " of " + state.entries.length + " evidence entries";
    }
    if (emptyNotice) {
      emptyNotice.hidden = filtered.length > 0;
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-domain]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.domain = btn.getAttribute("data-domain") || "all";
        document.querySelectorAll("[data-domain]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderEntries();
      });
    });

    document.querySelectorAll("[data-boundary]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.boundary = btn.getAttribute("data-boundary") || "all";
        document.querySelectorAll("[data-boundary]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderEntries();
      });
    });

    var searchInput = document.getElementById("researchSearch");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value || "";
        renderEntries();
      });
    }
  }

  function syncRemoteIndexIfOnline() {
    if (window.location.protocol === "file:" || typeof fetch !== "function") {
      return;
    }
    fetch("../sisters-data.json", { cache: "no-store" })
      .then(function (resp) {
        return resp.ok ? resp.json() : null;
      })
      .then(function (json) {
        if (!json || !Array.isArray(json.research_index) || !json.research_index.length) {
          return;
        }
        if (JSON.stringify(json.research_index) === JSON.stringify(state.entries)) {
          return;
        }
        state.entries = json.research_index;
        renderEntries();
      })
      .catch(function () {
        // Keep embedded fallback index cleanly
      });
  }

  function init() {
    bindEvents();
    renderEntries();
    syncRemoteIndexIfOnline();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
