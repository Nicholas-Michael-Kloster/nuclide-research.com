# nuclide-research.com

Zero-CDN static research site (`v52-editorial`, permanent obsidian dark `#0B0B0D`, edge-to-edge `100dvh` ambient video hero, floating top-left header with ecosystem switcher and 4-row full-screen drawer, swipeable systems carousel, `1:1` diffused research feed, and zero items for sale) for **Nuclide Research**, hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

## 12 Editorial Routes

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Operational Metacognition | Edge-to-edge ambient video hero, swipeable `Latest systems` carousel (`ABLATION`, `Zoe`, `GEM OS`, `Kevlar & CEROTTO`), `1:1` `Latest research` editorial feed, and clean dark footer. |
| `/portfolio/` | Security and AI Systems Portfolio | Six assigned CVEs (up to CVSS 9.0 Critical), CISA ICS advisory `ICSA-25-140-11`, four Cisco hardening credits, searchable 210-certification Master Certifications directory (`89` DoD DC3, `50` FEMA EMI, `46` CISA/INL, `6` TEEX, `7` DoD/Industry, `12` U.S. Army/Public Safety), public legal record, SafeConvert converter, and hiring dossier builder. |
| `/projects/` | Tools | Searchable directory of 180 security and AI tools, Security OS CFG min-cut simulator, local services, and interface views. |
| `/ai-infra/` | AI Security | AI Attack Surface Management uniting 37 discovery and defense tools with 12 Nuclide Wire threat briefings, 537 redacted field reports, 111 surveyed platforms, and 33 attack surface domains. |
| `/ablation/` | Ablation | Ablation 39-ISA static and symbolic analyzer, release log, and interactive cyber-physical stack explorer. |
| `/zoe/` | Zoe | Interactive 9-Sister Honeycomb router, Dorothy 3D Brain Observatory gallery, assistive hardware repositories, and client-side Lab Vault redaction. |
| `/research/` | Papers | Searchable archive of 40 research papers (`#01`-`#40` plus `CTM`) linking to `papers.nuclide-research.com` and BibTeX citations. |
| `/equations/` | Equations | Interactive equation lab covering 17 formulations (`eq01`-`eq17`) with six live solvers and SVG waterline plots. |
| `/evidence/` | Benchmarks | Four cyber-physical reverse-engineering case studies (646 tests), AI gate benchmarks with preserved negative controls, and SHA-384 Merkle verification. |
| `/capabilities/` | Capabilities | 39-ISA binary format matrix, 0-ULP six-runtime reference kernels, SafeConvert safety tool, and `maison-zoe-hardware` assistive CAD kits. |
| `/about/` | Channels, Governance, and Contact | Five verified public channels, direct email addresses, editorial architecture notes, and non-clinical scope boundaries. |
| `/certifications/` | Certifications and Training Archive | 210 verified credentials across the DoD Cyber Crime Center (89), FEMA Emergency Management Institute (50), CISA and INL (46), TEEX, DCSA, DAU, CompTIA, and the United States Army, with personal IDs excluded. |

## Ultra Media Pipeline (`assets/raw/` -> `assets/ultra-media/`)

Drop Nano Banana 3 `.png` cards or Google Flow (Veo 3.1 / Omni) 4K `.mp4` exports into `assets/raw/` (gitignored; see `assets/raw/README.md` for exact slot names and target dimensions) and run:

```bash
# One-shot convert + sync to papers.nuclide-research.com/media/ CDN
/home/cowboy/security-tools/bin/python3 scripts/optimize_ultra_media.py --sync-papers-media

# Watch assets/raw/ continuously for new exports
/home/cowboy/security-tools/bin/python3 scripts/optimize_ultra_media.py --watch --sync-papers-media
```

Outputs stripped-audio ambient `.webm` (VP9) and `.mp4` (H.264, CRF 22, `< 2.5 MB`) loops with matching first-frame `.webp` posters, plus `1200x1200` (`1:1`) and `1200x1500` (`4:5`) `.webp` cards indexed in `assets/ultra-media/manifest.json`. Google Sites Full-Page Embeds stream Ultra Media over HTTPS from `https://papers.nuclide-research.com/media/` to stay well under Google Sites' `485 KB` inline HTML limit.

## Google Sites Hosting & Deployment

- **GitHub Pages (Actions):** `.github/workflows/deploy-pages.yml` stages the static web root and deploys via `actions/deploy-pages@v4`.
- **Cloudflare Pages:** Connect the repository with build output directory `.` (uses `_headers` for strict CSP, cache control, and `text/plain` discovery MIME types).
- **Vercel:** Connect the repository directly (`vercel.json` enforces `cleanUrls`, `trailingSlash`, strict headers, and apex-to-`www` redirect).

## Public Channels

- **GitHub:** `https://github.com/Nicholas-Michael-Kloster`
- **X:** `https://x.com/nicholasplus`
- **Medium:** `https://medium.com/@zellkernel`
- **Instagram:** `https://www.instagram.com/nuclideresearch/`
- **TikTok:** `https://www.tiktok.com/@creative.intel`
- **Email:** `ablation@nuclide-research.com` and `zoe@nuclide-research.com`

## Build, Seal, Audit, and Publish Commands

```bash
# 1. Regenerate software catalog, ablation updates, and all 12 static HTML routes
python3 tools/build_repos_catalog.py
python3 tools/log_ablation_update.py --build-only
python3 tools/build_research_site.py

# 2. Validate JS syntax, reseal SHA-384 Merkle manifest, and run QA suites
node --check assets/nuclide-data.js assets/nuclide-repos-catalog.js assets/nuclide-ai-infra.js assets/nuclide-certifications.js assets/nuclide-ablation-updates.js assets/nuclide-app.js workers/ai_visibility_edge.js
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/*.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
/home/cowboy/security-tools/bin/python3 scripts/audit_llm_visibility.py --fail-on-error

# 3. Compile < 485 KB Google Sites embeds and publish non-destructively via Chrome/Brave CDP (:9222)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/update_single_embed_google_sites.py \
  --slugs home,portfolio,projects,ai-infra,ablation,zoe,research,equations,about,capabilities,evidence,certifications \
  --launch-chrome-cdp
# update_single_embed_google_sites.py flags:
#   --slugs             Comma-separated route slugs (default: ablation,home)
#   --strip-chrome / --no-strip-chrome  Strip native outer Google Sites chrome before publishing (default: True)
#   --cdp-url           Chrome/Brave CDP endpoint (default: http://127.0.0.1:9222)
#   --launch-chrome-cdp Launch Chrome on :9222 from a read-only /tmp/ profile snapshot if CDP is unreachable
#   --nav-mode          Navigation mode: Top or Side (default: Top)
#   --nav-color         Navigation color: Transparent or Black (default: Transparent)
#   --skip-live-verify  Skip post-publish live .QTKDff absence verification

# 4. Standalone Google Sites outer-chrome stripper and live verification
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/strip_google_sites_chrome.py \
  --publish --launch-chrome-cdp --verify-live
# strip_google_sites_chrome.py flags:
#   --publish           Publish via safe_publish_and_confirm after stripping chrome
#   --cdp-url           Chrome/Brave CDP endpoint (default: http://127.0.0.1:9222)
#   --launch-chrome-cdp Launch Chrome on :9222 from a read-only /tmp/ profile snapshot if CDP is unreachable
#   --nav-mode          Navigation mode: Top or Side (default: Top)
#   --nav-color         Navigation color: Transparent or Black (default: Transparent)
#   --verify-live       Verify live https://www.nuclide-research.com/ DOM after stripping/publishing
#   --log-dir           Diagnostics and publish screenshot directory (default: /tmp/nuclide-sites-publish-v51)
```

Use `update_single_embed_google_sites.py` rather than full-purge `publish_nuclide_google_sites.py` so native `/papers/*` and overview routes remain intact. Both `update_single_embed_google_sites.py` and `strip_google_sites_chrome.py` publish via `safe_publish_and_confirm`, which never re-injects native `Site name` or Logo chrome.

## AI Discovery Files

- **`llms.txt` & `llms-full.txt`:** Plain-text discovery summaries synced with `https://papers.nuclide-research.com/llms.txt` and `https://papers.nuclide-research.com/llms-full.txt`.
- **`robots.txt` & `sitemap.xml`:** Explicit `Allow: /` rules for major AI and search crawlers alongside `<lastmod>` route entries.
- **`workers/ai_visibility_edge.js` & `workers/wrangler.toml`:** Cloudflare Worker serving discovery files and non-JS snapshots with zero cloaking.
- **`scripts/audit_llm_visibility.py` & `scripts/ping_indexnow.py`:** Local and live AI visibility checks and IndexNow ping script.

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
