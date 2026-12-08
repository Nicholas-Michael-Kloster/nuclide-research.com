# Nuclide Research (`nuclide-research.com`)

`nuclide-research.com` is an ultra-minimalist, single-theme dark luxury (`#070709`) **Google Sites** flagship product showcase.

Nothing is hosted on GitHub Pages (`CNAME`, `.nojekyll`, and GitHub Pages serving have been retired). Source templates and self-contained Google Sites bundles are maintained locally and synchronized to Google Drive (`Google-Sites-Portals/nuclide-research/latest/`) for native Google Sites assembly and custom domain serving.

## Strict 4-Page Showcase Scope
1. **Nuclide Research** (`/`)
2. **Zoe** (`/zoe/`)
3. **ABL∀TION** (`/ablation/`)
4. **GEM OS** (`/gem-os/`)

## Verification Commands
```bash
python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_nuclide_google_sites_bundle.py
python3 /media/cowboy/research/nuclide-research.com/reseal.py
cd /media/cowboy/research/nuclide-research.com && sha256sum -c SHA256SUMS.site
node --test /media/cowboy/research/nuclide-research.com/tests/luxury-showcase-audit.test.mjs /media/cowboy/research/nuclide-research.com/tests/secret-sauce-ip-lock.test.mjs
python3 /media/cowboy/research/nuclide-research.com/tests/playwright_audit.py
```

## Constitutional Guardrails
Non-clinical computational research showcase only: `advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
