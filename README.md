# Nuclide Research ||| (`nuclide-research.com`)

Zero-CDN static research and product portal for **`Nuclide Research |||`** (`Adapt · Advance · Surpass`), built on Obsidian Dark (`#0B0B0D` / `#14161D` / `#F8F9FA`) with Blue / Black / Pink optical identity, strict CSP, zero items for sale on the main site, and a **100% Made-Inside-GEM visual canon** (`23` native PyCairo charts, WordCharts, Artline vector diagrams, and live GEM captures). Hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**, linked to the 47-paper library at **[papers.nuclide-research.com](https://papers.nuclide-research.com/)** and commercial licensing at **[buy.nuclide-research.com](https://buy.nuclide-research.com/)**.

## Architecture & Routes

All three static entrypoints (`/`, `/gem/`, `/research/`) render the unified 5-tab **`GEM-47`** experience (`Home | GEM-47 | GEM Studio | Security | Research`) initialized to the matching route tab with a single `<h1>` per page and zero clickable GitHub links:

| Route | Default Active Tab | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | **`GEM: A Research Facility for AI and Human`**, promoting your AI Assistant to Collaborator, Partner, Colleague, and Research Scientist, interactive live GEM Research Facility (`Inspect · Operate · Secure`) and 50/50 Antigravity + Lume split switcher, 4 shared research rooms, 24-instrument visual atlas, and 36-App Spatial Library spotlight. |
| `/gem/` | **GEM Studio** | All 16 native GEM capabilities filtered across 4 engineering suites (`Diagnostics`, `Runtime & Comms`, `Charts & Publishing`, `Security & Proxy`), interactive Loopback Voice AI `S0-S3` dead-mic veto simulator (`1.0000 AUROC`), and 4-OS quickstart commands. |
| `/research/` | **Research** | 62-model cross-domain PyCairo chart (`NOAA`, `NASA SMD`, `ESA Sentinel-2`, `TI EdgeAI`, Voice ASR, PTQ cliffs), searchable benchmark study table, expandable static archive of all **62 tested models**, **38 sealed studies (001-038)**, and **41 logged counterexamples (F1-F41)** with `0` external GitHub redirects. |

## Build, Verify & Reseal

```bash
# 1. Regenerate static HTML routes, sitemap.xml, robots.txt, llms.txt, llms-full.txt
python3 tools/build_research_site.py

# 2. Re-render all 9 1200x630 Open Graph / Twitter social cards
/home/cowboy/security-tools/bin/python3 tools/render_social_cards.py

# 3. Reseal SHA-384 Merkle manifest & verify SHA-256 checksums
python3 reseal.py && sha256sum -c SHA256SUMS.site

# 4. Run Node structure, IP-lock, edge-routing, Playwright QA, and LLM visibility suites
node --test tests/*.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
python3 scripts/audit_llm_visibility.py --fail-on-error
```

## Constitutional & Hygiene Invariants

- Strict CSP (`default-src 'self'`, zero inline `<style>`, `style=`, or `on*=`), zero external CDNs, zero `U+2014` em dashes, zero `<ellipse>`, zero `CNAME` or `.nojekyll`.
- Non-clinical computational research and verification software only: `advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False`.
