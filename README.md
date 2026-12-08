# ABL∀TION Commercial Site Source (`nuclide-research.com`)

Canonical zero-CDN dark luxury HTML/CSS/JS source repository for the **ABL∀TION** commercial sales website hosted live on **Google Sites** at `https://www.nuclide-research.com/` (GitHub Pages is disabled).

## Pages
- `index.html` (`Overview`): Product positioning, Cisco PSIRT adoption, 4 published Cisco CVEs, GUIAI schematic, competitor benchmark
- `capabilities/index.html` (`Capabilities`): 37+ CPUs, automotive ECUs, VMs, Z3 taint solver, 29/29 NIST SP 800-218 SSDF / CISA / MIL-HDBK-115C standards
- `pricing/index.html` (`Pricing`): Dual-licensed Precision Value Wedge (`$0` Community GPLv3, `$790/yr` Pro, `$1,950/seat/yr` Team with Perpetual Fallback, `$14,500+/yr` Enterprise) + interactive seat/PO/checkout calculator (`assets/checkout.js`)
- `download/index.html` (`Download`): Direct SHA-256 verified `v2.95.0` release downloads (`GEM-Linux.zip`, `GEM-Windows-Native.zip`, `GEM-macOS.zip`, `forall.py`, wheel, `SHA256SUMS.txt`)

## Verification & Integrity
```bash
python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_nuclide_google_sites_bundle.py
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs
python3 tests/playwright_audit.py
```

Procurement & commercial licensing contact: `ablation@nuclide-research.com`
