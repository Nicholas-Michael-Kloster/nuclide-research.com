# nuclide-research.com

Zero-CDN static research portal (`v56-gem-omr` / `v52-editorial` Obsidian Dark `#0B0B0D`, inline optical probability-simplex & Halbwachs `6 -> 3` hero specimen, authentic Blue/Black/Pink 3-bar GEM emblem, floating top-left header with ecosystem switcher and full-screen drawer, Rule-of-3 narrative, and zero items for sale) focused strictly on **Researching LLMs with GEM** (**Operational Metacognition Research `v2.10.0`** and **GEM `v2.4.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

## 3 Focused Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | Bilateral `1320px` plumb-line layout: inline probability-simplex bandpass & Halbwachs `6 -> 3` synchronous quotient hero figure (`Researching LLMs with GEM`), Rule-of-3 optical disciplines (`Blue` Proof & Data, `Black` GEM Workbench, `Pink` Cross-Modal Signals), `1240x782` Meet GEM (`v2.4.0`) spotlight, symmetric `2x2` systems bento with calibrated vector figures (`GEM`, `Zoe Mode`, `Conformal Routing`, `Evals & LoRA`), `3`-card research feed (`Entry 026`, `Entry 025`, `Entry 024`), and dark footer. |
| `/research/` | Research | Curiosity-first progressive-disclosure hierarchy with scroll-spy wayfinding pills: (1) Breakthroughs, Featured Manuscript (`Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs`, `v1.4.0`), `5`-Check Proof Bar, and Rule-of-3 pillars; (2) Interactive Benchmark Observatory with `3` calibrated SVG coordinate charts and `6` tabbed scorecards (Entries `023`-`026`); (3) `1:1` Visual Architecture Atlas pairing `entry026-tomography-matrix.svg` (4-panel cross-modal tomography across `15` models and `1,100` probes) with `omr-architecture-taxonomy.svg` (`6`-layer GEM & Halbwachs `P'` stack), expandable in the vector lightbox; (4) `15`-Model Scientific & Public-Sector Field Guide across `6` domains (`2x3` flagship view expandable to all `15`); (5) Clickable `3x3` AI Categories Bento filtering the `48`-Model Research Registry (`3x3` flagship view expandable to all `48`, including `5` sealed indie HF checkpoints); (6) Pre-registered Logbook (`Entry 001`-`Entry 026`, `2x4` expandable) and Counterexamples Ledger (`F1`-`F25`, `3x3` expandable); (7) Next Frontier roadmap, `Frontal-Lobe` Hugging Face Hub releases, and one-command SHA-384 reproduction. |
| `/gem/` | GEM | Native Linux GTK3, Apple macOS Universal Swift, and Windows C# WPF workbench (`v2.4.0`, `117/117` tests, `63,766.4 ev/s` SQLite WAL, `27.185 ms` burst p95, `14/14` proofs), OS installers, `3` hardware-matched starter kits, copyable `6`-phase `INSTALL_PROMPT.md`, `3x3` lightbox interface views, `6` live layers, Blue Optics & Halbwachs guide, and balanced `2x6` two-column FAQ ledger. |

## Build, Seal, Audit, and Publish Commands

```bash
# 1. Regenerate all 3 static HTML routes, sitemap.xml, robots.txt, llms.txt, and llms-full.txt
python3 tools/build_research_site.py

# 2. Validate JS syntax, reseal SHA-384 Merkle manifest, and run QA suites
node --check assets/nuclide-data.js assets/nuclide-app.js workers/ai_visibility_edge.js
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/*.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
/home/cowboy/security-tools/bin/python3 scripts/audit_llm_visibility.py --fail-on-error
/home/cowboy/bin/zoe-doc-audit --fail-under 95

# 3. Compile < 485 KB Google Sites single-file embeds and verify SHA-256 sums
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
cd /home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals && sha256sum -c SHA256SUMS.portals

# 4. Publish updated single-embed pages to New Google Sites (Site ID 1ugiLYf_CPclccSTCIcjBy00cU6Ouwc_1)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/update_single_embed_google_sites.py --slugs home,research,gem --cdp-url http://127.0.0.1:9222
```

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
