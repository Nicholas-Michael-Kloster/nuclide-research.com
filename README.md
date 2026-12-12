# Nuclide Research Site Source (`nuclide-research.com`)

![](https://komarev.com/ghpvc/?username=Ablation-Tool&color=grey)

Source for the **Nuclide Research** public research site, hosted live on **Google Sites** at `https://www.nuclide-research.com/` (GitHub Pages is disabled). This repository holds the canonical HTML/CSS, the generator, and the tests. The Google Sites pages are single-file embeds produced by the same generator.

Since 2026-12-11 the site is a research site. ABL∀TION is now a free side project (GPL-3.0-or-later); existing commercial license holders keep their original terms. The retired commercial pages (`pricing/`, `download/`, `capabilities/`, `assets/checkout.js`) remain available in git history.

## Pages
| Page | File | Content |
| :--- | :--- | :--- |
| Home | `index.html` | Lab mission, latest measured result (Zoe metacognition gate), research areas, 4 published Cisco CVEs |
| Research | `research/index.html` | All 21 papers in 4 groups, each linking to its PDF in `research-papers`, with scope notes |
| Projects | `projects/index.html` | 9 public repositories, including ABL∀TION v2.95.0 (now free) and the Zoe metacognition gate |
| Evidence | `evidence/index.html` | Gate benchmark, speculative decoding, 100-prompt routing benchmark, 6 live traces (2 failures), `sha256sum -c` instructions |
| About | `about/index.html` | Principles, boundaries, contact |

Every metric is taken from a file in a public repository; the generator lists the source file beside each data block. Mathematics is described in words only (enforced by `tests/secret-sauce-ip-lock.test.mjs`).

## Build
```bash
python3 tools/build_research_site.py              # repo pages + Google Sites embeds
python3 tools/build_research_site.py --repo-only  # repo pages only
python3 tools/build_research_site.py --portals DIR
```
Embeds are written to `/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals/`:
- `google-sites-fullpage/<slug>.html`: nav-free, inline CSS, zero scripts. Paste into Google Sites (Insert, Embed, Embed code).
- `pages/<slug>.html`: same content with header and footer, for standalone preview.
- Retired commercial embeds are moved to `archive-commercial-<date>/`, not deleted.

## Verify
```bash
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/*.mjs
python3 tests/playwright_audit.py   # desktop 1440x900 and mobile 390x844 layout checks
```

## Brand system
Parametric astroidal caustic mark (`#0E1012` obsidian with the `#2E6E86` to `#E9E3D3` caustic ramp). Root icons, `og-image-1200x630.png`, `site.webmanifest`, and `assets/brand/*.svg` lockups for Nuclide Research and ABL∀TION.

Contact: `ablation@nuclide-research.com`
