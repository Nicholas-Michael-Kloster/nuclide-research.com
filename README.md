# Nuclide Research ||| (`www.nuclide-research.com`)

Single-page dark maroon and gray download site for **`Nuclide Research |||`**, serving direct software installers, standalone tools, model weights, and research paper links from Cloudflare Worker Assets with strict CSP, zero external CDNs, and SHA-384 verification manifests.

## Build & Verify

```bash
python3 tools/build_research_site.py
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/*.test.mjs
python3 scripts/audit_llm_visibility.py --fail-on-error
```

## Deploy to Cloudflare Edge

```bash
npx wrangler deploy --config workers/wrangler.toml
```

## Constitutional Scope

Computational research and software tools only (`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`).
