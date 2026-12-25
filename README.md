# nuclide-research.com

Zero-CDN static research portal (`v52-editorial`, permanent Obsidian Dark `#0B0B0D`, 16-ellipse luminous caustic hero, floating top-left header with ecosystem switcher and full-screen drawer, swipeable systems carousel, `1:1` research feed, and zero items for sale) focused strictly on **Researching LLMs with GEM** (**Operational Metacognition Research `v2.8.0`** and **GEM `v2.4.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

## 3 Focused Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | 16-ellipse luminous caustic hero (`Researching LLMs with GEM`), 4-card swipeable systems carousel (`GEM`, `Zoe Mode`, `Conformal Routing`, `Evals & LoRA`), `1:1` 3-card research feed (`Entry 024`, `Entry 023`, `Entries 014-017`), and dark footer. |
| `/research/` | Research | Featured manuscript (`Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs`, `v1.4.0`), Entry `024` (`N = 200` Dense vs. Mamba-2 SSM, Holm `p = 0.0381` vs. placebo, LoRA v2 `61/100 -> 0/100`) & Entry `023` (`0.9688` VPIN AUROC vs. *Nature* SE `0.6917`) & steering benchmark tables, searchable 24-entry logbook (`Entry 001`-`Entry 024`), filterable Counterexamples Registry (`F1`-`F18`), `Frontal-Lobe` Hugging Face Hub links, `52` SymPy proofs reproduction, and research scope/contact. |
| `/gem/` | GEM | Native Linux GTK3, Apple macOS Universal Swift, and Windows C# WPF workbench (`v2.4.0`, `117/117` tests, `63,766 ev/s` SQLite WAL), OS installers, 3 hardware-matched starter kits, copyable 6-phase `INSTALL_PROMPT.md`, 10 FAQ prompts, 6 live layers, Blue Optics & Halbwachs guide, and 9 lightbox interface views. |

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

# 3. Compile < 485 KB Google Sites single-file embeds and verify SHA-256 sums
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
cd /home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals && sha256sum -c SHA256SUMS.portals

# 4. Clean-slate publish all 3 routes to New Google Sites (Site ID 1ugiLYf_CPclccSTCIcjBy00cU6Ouwc_1)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/publish_nuclide_google_sites.py --launch-chrome-cdp
```

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
