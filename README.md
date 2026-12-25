# nuclide-research.com

Zero-CDN static research portal (`v52-editorial` Obsidian Dark `#0B0B0D`, context-first bilateral symmetry, authentic Blue/Black/Pink 3-bar GEM emblem, floating top-left header with ecosystem switcher and full-screen drawer, Rule-of-3 narrative, and zero items for sale) focused strictly on **Researching LLMs with GEM** (**Operational Metacognition Research `v2.12.0`** and **GEM `v2.4.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

Charts and numerical plots live strictly inside the dedicated **Benchmarks** section (`/research/#sec-benchmarks`) immediately after a plain-English 3-step primer and score reading key, never as uncontextualized placeholder images in heroes or summary cards.

## 3 Focused Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | Centered symmetric Obsidian Dark hero (`Researching LLMs with GEM`, zero chart placeholders), Rule-of-3 optical disciplines (`Blue` Proof & Data, `Black` GEM Workbench, `Pink` Cross-Modal Signals), authentic `1240x782` Meet GEM (`v2.4.0`) desktop spotlight with live `Antigravity (agy)` in the center terminal, symmetric `2x2` typographic systems bento (`GEM`, `Zoe Mode`, `Conformal Routing`, `Evals & LoRA`), `3`-card plain-English research feed (`Entry 029`, `Entry 028`, `Entry 027`), and dark footer. |
| `/research/` | Research | Context-first progressive-disclosure hierarchy with scroll-spy wayfinding pills: (1) Breakthroughs, Featured Manuscript (`Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs`, `v1.4.0`) with At-a-Glance Findings ledger, `5`-Check Proof Bar, Rule-of-3 pillars, and `3` plain-English breakthrough cards; (2) Plain-English 3-Step **How It Works** primer (`A_tau`/`1 - Phi_4`, Cross-Family `VPIN`, Bounded Containment, and Complementarity Law `F25`); (3) **Benchmarks & Interactive Observatory** opening with a plain-English Score Reading Key (`AUROC`, `Blind-Guess Rate`, `Holm p-value`), `3` interactive SVG charts, and `9` tabbed scorecards (Entries `001`-`029`); (4) `25`-Model Scientific, Public-Sector & TI EdgeAI Field Guide across `7` domains (`2x3` flagship view expandable to all `25`); (5) Clickable `3x3` AI Categories bento filtering the `60`-Model Research Registry (`3x3` flagship view expandable to all `60`, including `12` TI EdgeAI ONNX models and `5` sealed indie HF checkpoints); (6) Pre-registered Logbook (`29` entries: `001`-`029`, expandable dossiers) and Counterexamples Ledger (`F1`-`F30`, `3x3` expandable); (7) Next Frontier roadmap, `Frontal-Lobe` Hugging Face Hub releases, and one-command SHA-384 reproduction. |
| `/gem/` | GEM | Native Linux GTK3, Apple macOS Universal Swift, and Windows C# WPF workbench (`v2.4.0`, `126/126` tests, `41` CLI commands including `gem-dashboard vet`, `63,766.4 ev/s` SQLite WAL, `27.185 ms` burst p95, `14/14` proofs), live `Antigravity (agy)` three-column workspace tour with Shared UI / Collaborative Research Partner callout, OS installers, `3` hardware-matched starter kits, copyable `6`-phase `INSTALL_PROMPT.md`, `10` interface views, `6` live layers, Blue Optics & Halbwachs guide, and balanced two-column FAQ ledger. |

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
