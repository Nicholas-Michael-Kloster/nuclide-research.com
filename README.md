# nuclide-research.com

Zero-CDN Digital Research GEM OS Master Portfolio and Research Observatory (`v51`) for **Nicholas Michael Kloster** at **[www.nuclide-research.com](https://www.nuclide-research.com/)** (hosted on **New Google Sites** via single-file zero-CDN full-page embeds; GitHub Pages permanently disabled, zero items for sale).

Built directly with real extracted 1985 Digital Research GEM `.woff2` webfonts (`gem-system-8x16.woff2`, `gem-sanserif.woff2`, `gem-roman.woff2`, `gem-viewmax.woff2`), authentic `DESKHI.ICN` 32x32 1-bit pixel icons, a live **3-Way Hardware Monitor Switcher** (`1: GEM/3 EGA Teal`, `2: Atari ST SM124 1-Bit Mono`, `3: Phosphor CRT Dark`), and a **4-Mode GEM Font Switcher**.

## 12 GEM OS Routes (`GEM:\` + Drives `A:` through `K:`)

| GEM Drive | Route | Focus |
| :--- | :--- | :--- |
| `GEM:\DESKTOP.SYS` | `/` | Master GEM OS Desktop, 3-Monitor & 4-Font hardware switchers, AES pull-down menus, verified social strip, and Quick-Preview tabs. |
| `A:\PORTFOLIO.APP` | `/portfolio/` | Nicholas Michael Kloster Principal Portfolio: 6 assigned CVEs (up to CVSS 9.0 Critical) + CISA ICS `ICSA-25-140-11` + 4 Cisco ISE credits, U.S. Army SSG (`11B3O`) combat record, 126 verified credentials summary, upfront No-Deception DOJ public-record disclosure, SafeConvert `<1 ms` zeroization bench, and 1-click Hiring Dossier builder. |
| `B:\SOFTWARE.DIR` | `/projects/` | Complete 144-Program & Software Explorer (34 Public GitHub repositories + 110 Google Drive vaults, 1,008 indexed creations), Unified 5-Plane Side-by-Side Security OS (`91.26%` CFG min-cut simulator), 12-server loopback table, and 26-screenshot gallery. |
| `C:\AI_INFRA.APP` | `/ai-infra/` | AI & LLM Infrastructure Exposure Atlas: 33 categories, 111 surveyed platforms, 12 full-length Nuclide Wires deep dives, and 515 searchable field reports. |
| `D:\ABLATION.PRG` | `/ablation/` | `ABLATION + GEM` 39-ISA static/symbolic dissector, interactive 6-layer cyber-physical stack explorer, and `646/646` unit tests. |
| `E:\ZOE_9SIS.APP` | `/zoe/` | Interactive 9-Sister Honeycomb SVG hex map & 0-token task router, Dorothy 3D Brain Observatory, and client-side Lab Vault redaction demo. |
| `F:\39_PAPERS.DIR` | `/research/` | Searchable open archive of all 39 Nuclide Research monographs (`#01`-`#39` + `CTM` companion paper) linking to native `www.nuclide-research.com/papers/<slug>` pages, `papers.nuclide-research.com` Google Scholar landing pages, direct `<5 MB` PDFs, and BibTeX copy. |
| `G:\17_EQUAT.PRG` | `/equations/` | Interactive Equation Lab (`#equation-lab`) covering all 17 unified equations (`eq01`-`eq17`) with 5 live solvers and dynamic SVG waterline plots. |
| `H:\EVIDENCE.DOC` | `/evidence/` | Four flagship cyber-physical case studies, AI/LLM gate benchmarks with preserved negative controls, and SHA-384 Merkle verification commands. |
| `I:\39_ISA_HW.SYS` | `/capabilities/` | Complete 39-ISA and binary container matrix alongside `SafeConvert` and `maison-zoe-hardware` open assistive CAD kits (`109/109` tests). |
| `J:\SOCIALS.ACC` | `/about/` | All 5 verified social media channels (`GitHub`, `X`, `Medium`, `Instagram`, `TikTok`), direct emails, GEM archival provenance, and constitutional scope. |
| `K:\CERTS.DIR` | `/certifications/` | Central Credentials & Transcript Archive: 126 verified completed credentials (`62` DoD DC3 across `109` rows [`56` scored `100`], `17` CISA/INL ICS, `22` FEMA EMI [`6.90` CEUs], `6` certified TEEX, `7` DoD/DCSA/CDSE/DAU/CompTIA/EC-Council, `12` U.S. Army SSG & emergency-telecom affiliations) plus `42` transparently badged enrolled/in-progress rows (`27` DC3 + `15` TEEX), zero personal IDs. |

## Verified Social Channels & Public GitHub Profile

- **GitHub (All 34 Public Repositories):** `https://github.com/Nicholas-Michael-Kloster`
- **X (Twitter):** `https://x.com/nicholasplus`
- **Medium:** `https://medium.com/@zellkernel`
- **Instagram:** `https://www.instagram.com/nuclideresearch/`
- **TikTok:** `https://www.tiktok.com/@creative.intel`
- **Direct Emails:** `ablation@nuclide-research.com` and `zoe@nuclide-research.com`

## Build, Seal, Audit & Google Sites Publish Commands

```bash
# 1. Extract real DRI GEM WOFF2 fonts, DESKHI.ICN icons, certifications corpus, and repo / report catalogs
/home/cowboy/security-tools/bin/python3 tools/extract_gem_assets.py
python3 tools/build_repos_catalog.py
python3 tools/build_certifications_data.py

# 2. Rebuild all 12 static GEM OS HTML routes (with Schema.org JSON-LD + FAQ drawers), sitemap.xml, robots.txt, llms.txt, llms-full.txt & IndexNow key
python3 tools/build_research_site.py

# 3. Validate JS syntax, reseal SHA-384 Merkle manifest, and run Node, Playwright & LLM Visibility QA suites
node --check assets/nuclide-data.js assets/nuclide-repos-catalog.js assets/nuclide-ai-infra.js assets/nuclide-certifications.js assets/nuclide-app.js workers/ai_visibility_edge.js
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs tests/worker-edge-routing.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
python3 scripts/audit_llm_visibility.py --live --fail-on-error
python3 scripts/ping_indexnow.py --host papers.nuclide-research.com --verify-key-first

# 4. Compile & seal all 12 single-file (< 485 KB) Google Sites embeds and publish live via Brave CDP (:9222)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/publish_nuclide_google_sites.py
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/publish_native_papers_google_sites.py
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/publish_native_overviews_google_sites.py
```

## AI Visibility, GEO & Edge Routing Artifacts

- **`llms.txt` & `llms-full.txt`:** Standardized AI discovery summaries synced identically with `https://papers.nuclide-research.com/llms.txt` and `https://papers.nuclide-research.com/llms-full.txt`.
- **`robots.txt` & `sitemap.xml`:** Explicit `Allow: /` rules for all 9 AI crawlers (`OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Googlebot`, `Applebot-Extended`) plus automated `<lastmod>` freshness stamps.
- **`workers/ai_visibility_edge.js` & `workers/wrangler.toml`:** Ready-to-deploy Cloudflare Worker serving `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`, and `/nuclide-indexnow-2026-4a9c7e1b8f0d.txt` directly on `https://www.nuclide-research.com/` with opt-in non-JS AI bot semantic snapshot passthrough and zero cloaking.
- **`scripts/audit_llm_visibility.py` & `scripts/ping_indexnow.py`:** Automated local+live AI visibility verifier and IndexNow submission pipeline.
- **`docs/LLM_VISIBILITY_AUDIT_REPORT.md`:** Empirical 14-pillar Principal Search Systems diagnostic scorecard and ongoing monitoring framework.

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
