# nuclide-research.com

Zero-CDN static research portal (`v56-gem-omr` / `v52-editorial` Obsidian Dark `#0B0B0D`, inline optical probability-simplex & Halbwachs `6 -> 3` hero specimen, authentic Blue/Black/Pink 3-bar GEM emblem, floating top-left header with ecosystem switcher and full-screen drawer, Rule-of-3 narrative, and zero items for sale) focused strictly on **Researching LLMs with GEM** (**Operational Metacognition Research `v2.10.0`** and **GEM `v2.4.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

## 3 Focused Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | Inline optical probability-simplex & Halbwachs `6 -> 3` hero specimen (`Researching LLMs with GEM`), Rule-of-3 optical disciplines (`Blue` Proof & Data, `Black` GEM Workbench, `Pink` Cross-Modal Signals), crisp `1240x782` Meet GEM (`v2.4.0`) spotlight, 4-card systems strip with crisp inline SVG diagrams (`GEM`, `Zoe Mode`, `Conformal Routing`, `Evals & LoRA`), 3-card research feed (`Entry 026`, `Entry 025`, `Entry 024`), and dark footer. |
| `/research/` | Research | Organized into six sections plus Next Frontier roadmap: (1) Real-World Scientific & Public-Sector Field Guide covering all 15 Entry 026 checkpoints across 6 plain-English domains (`Government`, `University`, `Satellite`, `Weather`, `Audio`, `Protein`) with `Built by`, `Where used`, `Silent hazard`, and `GEM measured` dossiers; (2) Audited Visual Architecture Map & Briefings featuring the inline CSP-clean 68-node Nuclide Mind Map SVG, Entry 026 Scientific Infographic (`1120x630` WebP with click-to-zoom lightbox and full `2720px` PNG link), and 3 verified slides + corrected briefing links; (3) Nine AI categories in a balanced 3x3 Blue/Black/Pink grid plus searchable 48-checkpoint Research Registry enriched with real-world `Used for:` context (`dense`, `ssm`, `cloud`, `voice`, `embeddings`, `vision`, `earth`, `science`, `lora`, `community` with 5 live sealed indie HF checkpoints); (4) Featured manuscript (`Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs`, `v1.4.0`), 5-Check Proof Bar, and Rule-of-3 pillars; (5) Three interactive inline SVG benchmark charts (Entries `023`-`026`) with tabbed scorecards; (6) Pre-registered Logbook (`Entry 001`-`Entry 026`), Counterexamples Ledger (`F1`-`F25`), Next Frontier roadmap, `Frontal-Lobe` Hugging Face Hub links, and offline reproduction. |
| `/gem/` | GEM | Native Linux GTK3, Apple macOS Universal Swift, and Windows C# WPF workbench (`v2.4.0`, `117/117` tests, `63,766.4 ev/s` SQLite WAL, `27.185 ms` burst p95, `14/14` proofs), OS installers, 3 hardware-matched starter kits, copyable 6-phase `INSTALL_PROMPT.md`, 10 FAQ prompts, 6 live layers, Blue Optics & Halbwachs guide, and 9 lightbox interface views. |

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
