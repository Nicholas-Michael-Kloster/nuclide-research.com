# nuclide-research.com

Zero-CDN static research portal (`v55-gem-obsidian`, permanent Obsidian Dark `#0B0B0D`, unified `1120px` structural grid, architectural GEM tri-bar emblem, interactive 9-view GEM Studio, tabbed Benchmark Observatory, and zero items for sale) focused strictly on **Researching LLMs with GEM** (**Operational Metacognition Research**, Entries `001-025`, `F1-F20`, and **GEM `v2.4.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

## 3 Focused Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | Luminous GEM tri-bar prism hero (`Researching LLMs with GEM`), 4-tile Measured Record strip, live GEM `v2.4.0` three-column spotlight, balanced `2x2` core repositories grid, 3-up latest verified entries (`Entry 025`, `Entry 024`, `Entries 014-017 & 023`), and Obsidian Dark footer. |
| `/research/` | Research | Featured manuscript (`Conformal Risk Control for Black-Box LLM Routing over Static Program-Analysis Graphs`, `v1.4.0`) paired with the Five-Check Proof Bar, tabbed Benchmark Observatory (`Entry 025` Voice ASR, `Entry 024` Dense vs. Mamba-2 SSM, `Entry 023` HF, `Entries 014-022`), searchable Logbook (`Entries 001-025`), filterable Counterexamples (`F1-F20`), `Frontal-Lobe` Hugging Face Hub links, and 1-command SHA-384 reproduction. |
| `/gem/` | GEM | Interactive 9-view GEM Studio Stage with lightbox zoom, Blue / Black / Pink three-column anatomy, OS installers (`Linux GTK3`, `macOS Swift`, `Windows WPF`, `Python CLI`), hardware-matched starter kits, collapsible `INSTALL_PROMPT.md`, 4-tile Stress KPI strip, tabbed Technical Reference (`6 Live Layers`, `Optics & Halbwachs`, `CLI`, `Metrics`), and 2-column Prompt-Powered FAQ (10 guides). |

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
