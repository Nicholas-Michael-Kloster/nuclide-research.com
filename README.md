<p align="center">
  <img src="assets/brand/nuclide-lockup-horizontal-dark.svg" width="520" alt="Nuclide Research Astroidal Caustic Lockup">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/release-v36-53A4C2?style=flat-square&labelColor=0E1012" alt="Release v36">
  <img src="https://img.shields.io/badge/routes-11%20static%20%2B%2022%20embeds-E9E3D3?style=flat-square&labelColor=0E1012" alt="11 static routes and 22 Google Sites embeds">
  <img src="https://img.shields.io/badge/integrity-SHA--384%20Merkle-53A4C2?style=flat-square&labelColor=0E1012" alt="SHA-384 Merkle integrity">
  <img src="https://img.shields.io/badge/external%20CDNs-0-2E6E86?style=flat-square&labelColor=0E1012" alt="Zero external CDNs">
</p>

# nuclide-research.com

Zero-dependency static web generator, Option-A public documentation publisher, and cryptographic SHA-384 Merkle sealer powering **[www.nuclide-research.com](https://www.nuclide-research.com/)** on Google Sites (`#070709` dark-only Obsidian & Archival Bone canvas, `0` external CDNs, stateless client interaction).

---

## Quickstart & Verification

```bash
# 1. Regenerate all 11 static routes and 22 single-file Google Sites embeds
python3 tools/build_research_site.py

# 2. Audit strict CSP, zero-CDN, and zero-em-dash rules and reseal SHA-384 Merkle + SHA-256 sums
python3 reseal.py

# 3. Verify cryptographic manifest and run IP-lock + showcase audit suites (7/7 tests)
sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs

# 4. Run 11-route headless Playwright viewport + WCAG contrast audit (desktop & mobile)
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
```

---

## Architecture & Build Pipeline

`tools/build_research_site.py` compiles a single verified content graph into two strict CSP targets via `Ctx("repo")` and `Ctx("embed")` mode branching:

```text
tools/build_research_site.py
  |
  +-- Ctx("repo")  ---> 11 static HTML5 routes (/, /ablation, /research, /zoe, /about, + 6 legacy zero-404)
  |                     linked to luxury.css, assets/nuclide-app.js, assets/papers-corpus.js,
  |                     assets/brand/* (16-curve/8-curve/5-curve SVGs), and assets/docs/*.pdf
  |
  +-- Ctx("embed") ---> 22 self-contained single-file Google Sites embeds (inline CSS/JS/gzip corpus,
  |                     zero relative assets/docs URLs, <= 260 KB store embeds, <= 520 KB all embeds)
  |
  v
reseal.py ------------> SHA-384 Merkle root (integrity.json) + SHA256SUMS.site + CSP/em-dash gate
```

---

## Portal Surfaces & Public Assets

| Surface / Route | Navigation | Contents & Verification Scope |
| :--- | :--- | :--- |
| **Home (`/`)** | Visible (`1/5`) | Portfolio overview, Astroidal Caustic hero stage, and coordinated vulnerability disclosure drawers (`CVE-2026-76420`, `CVE-2026-76412`, `CVE-2026-76413`, `CVE-2026-76447`). |
| **Store (`/ablation`)** | Visible (`2/5`) | Perpetual offline engineering workbench & suite checkout builder (`$200`, `$149`, `$99`, `$79`, `$59`, `$39`, `$399`, `$449`), ROI calculator, and Option-A public evaluator PDF & 10-slide architecture deck (`assets/docs/`). |
| **Research (`/research`)** | Visible (`3/5`) | All 39 open research monographs (`#01`-`#39`) via compressed `assets/papers-corpus.js`, live search filter, interactive Manuscript Reader modal, and SHA-256 dataset indices. |
| **Zoe (`/zoe`)** | Visible (`4/5`) | Free local-first AI assistant studio (`$0.00`), optional `127.0.0.1:8088` local bridge, SafeConvert personal-safety widget, and direct local script downloads. |
| **About (`/about`)** | Visible (`5/5`) | Lab background, `#sec-about-branding` official Astroidal Caustic vector brand kit (`16-curve`, `8-curve`, `5-curve`, Saffron & Cobalt-Carmine colorways), and disclosures. |
| **Legacy Zero-404 Routes** | Hidden (`6`) | Preserves clean continuity on `/store`, `/pricing`, `/download`, `/capabilities`, `/evidence`, and `/projects`. |

---

## Repository Layout

```text
assets/
  brand/                  16-curve, 8-curve, and 5-curve Astroidal Caustic SVGs & colorways
  docs/                   Option-A evaluator guide PDF, architecture deck PDF, and 10 slide PNGs
  nuclide-app.js          Zero-CDN client interactions, checkout math, paper reader, SafeConvert demo
  papers-corpus.js        Compressed 39-monograph abstract and citation dataset
luxury.css                Dark-only #070709 Obsidian & #E9E3D3 Archival Bone design system
reseal.py                 Deterministic SHA-384 Merkle manifest generator and CSP/hygiene gate
tools/                    Static + Google Sites single-file embed compiler (build_research_site.py)
tests/                    IP-lock test, showcase audit suite, and 11-route Playwright audit
```

---

## Constitutional & Hygiene Notice

All computational research tools, monographs, and portal workflows operate under non-clinical research and strict privacy invariants:
`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.

Zero `CNAME` or `.nojekyll` files (canonical site is hosted on Google Sites), zero external CDN loads, zero `U+2014` em dashes, and zero proprietary implementation details.
