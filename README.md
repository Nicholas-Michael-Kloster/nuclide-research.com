<p align="center">
  <img src="assets/brand/nuclide-lockup-horizontal-light.svg" width="520" alt="Nuclide Research Astroidal Caustic Lockup">
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=Ablation-Tool&color=grey" alt="Profile views">
</p>

# nuclide-research.com

Zero-dependency static site builder and SHA-384 Merkle sealer for **[www.nuclide-research.com](https://www.nuclide-research.com/)** on Google Sites (`v41` `#FFFFFF` light canvas, **Nuclide Workbench v1.1.0** 5-module Store, **Zoe Lab Vault** redaction demo, **SafeConvert + Zoe** real-plate walkthrough, `0` CDNs).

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

# 4. Run 11-route headless Playwright viewport + layout audit (desktop & mobile)
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py

# 5. Activate live Stripe Payment Links or Cloudflare Worker checkout in one command
python3 tools/set_stripe_links.py --pro "https://buy.stripe.com/..." --team "https://buy.stripe.com/..." --enterprise "https://buy.stripe.com/..."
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
| **Store (`/ablation`)** | Visible (`2/5`) | **Nuclide Workbench v1.1.0** (`$299` Pro + Creator Pack, `$1,995/yr` Team 5 seats + CI/CD, `$6,000/yr` Enterprise 25 air-gapped seats), 5 modules (`ABLATION`, `KEVLAR`, `CEROTTO`, `CryptoGate`, `Zoe Lab Vault`), `$5,000-$15,000` Air-Gapped Audit/Lab Sprints, ROI calculator, Order/PO builder, and 10-slide deck. |
| **Research (`/research`)** | Visible (`3/5`) | 39 monographs (`#01`-`#39`) via compressed `assets/papers-corpus.js`, search, Manuscript Reader, BibTeX/HTML export, and SHA-256 dataset indices. |
| **Zoe (`/zoe`)** | Visible (`4/5`) | **Zoe Lab Vault** (isolated 9-Sister lab cells + live zero-network Sister Mono redaction/re-hydration demo), **SafeConvert + Zoe** (3 real WebP app plates, `MobileDigestionBundle` firewall isolation, live 8-category demo), Zoe Co-Pilot (`:8088`), and standalone downloads. |
| **About (`/about`)** | Visible (`5/5`) | Lab background, `#sec-about-branding` official Astroidal Caustic vector brand kit (`16-curve`, `8-curve`, `5-curve`, Saffron & Cobalt-Carmine colorways), and disclosures. |
| **Legacy Zero-404 Routes** | Hidden (`6`) | Preserves clean continuity on `/store`, `/pricing`, `/download`, `/capabilities`, `/evidence`, and `/projects`. |

---

## Repository Layout

```text
assets/
  brand/                  16-curve, 8-curve, and 5-curve Astroidal Caustic SVGs & colorways
  docs/                   Option-A evaluator guide PDF, architecture deck PDF, and 10 slide PNGs
  plates/                 SafeConvert v2 retina WebP plates (inlined into static & Google Sites embeds)
  nuclide-app.js          Zero-CDN client JS: Store, Lab Vault redaction demo, SafeConvert, Zoe Co-Pilot, Paper Reader
  papers-corpus.js        Compressed 39-monograph corpus
luxury.css                v41 #FFFFFF light canvas + #141518 dark bands + #2E6E86 Mineral Teal system
reseal.py                 Deterministic SHA-384 Merkle manifest generator and CSP/hygiene gate
tools/                    Static + Google Sites embed compiler (build_research_site.py) & Stripe activator (set_stripe_links.py)
tests/                    IP-lock test, showcase audit suite, and 11-route Playwright audit
```

---

## Constitutional & Hygiene Notice

All computational research tools, monographs, and portal workflows operate under non-clinical research and strict privacy invariants:
`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.

Zero `CNAME` or `.nojekyll` files (canonical site is hosted on Google Sites), zero external CDN loads, zero `U+2014` em dashes, and zero proprietary implementation details.
