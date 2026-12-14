# nuclide-research.com

Static website builder and Google Sites embed compiler for **[www.nuclide-research.com](https://www.nuclide-research.com/)** (`v46`, Nuclide emblem, 9 real Nuclide Workbench and Zoe product screenshots, zero CDNs, zero external tracking).

## Pages

| Nav Tab | Route | Focus |
| :--- | :--- | :--- |
| **Home** | `/` | Overview of Nuclide Workbench, Zoe for Labs, pricing summary, and Cisco PSIRT track record. |
| **Pricing** | `/ablation` (aliases `/store`, `/pricing`, `/download`, `/projects`) | Individual Pro (`$299`), Team / Lab (`$1,995/yr`), Enterprise (`$6,000/yr`), On-Site Setup Sprint (`$5,000 - $15,000`), and checkout / invoice form. |
| **Zoe for Labs** | `/zoe` (alias `/research`) | Private local AI for research labs plus interactive browser redaction and local re-hydration demo. |
| **About** | `/about` (aliases `/capabilities`, `/evidence`) | Company background, Cisco PSIRT track record, and direct sales contact (`ablation@nuclide-research.com`). |

## Commands

```bash
# Rebuild all static pages and Google Sites embeds
python3 tools/build_research_site.py

# Audit CSP and reseal SHA256SUMS.site + integrity.json
python3 reseal.py

# Verify checksums and tests
sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs
python3 tests/playwright_audit.py

# Activate live Stripe Payment Links
python3 tools/set_stripe_links.py --pro "https://buy.stripe.com/..." --team "https://buy.stripe.com/..." --enterprise "https://buy.stripe.com/..."
```

## Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
