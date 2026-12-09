# ABL∀TION Commercial Site Source (`nuclide-research.com`)

Canonical zero-CDN dark luxury HTML/CSS/JS source repository for the **ABL∀TION** commercial sales website hosted live on **Google Sites** at `https://www.nuclide-research.com/` (GitHub Pages is disabled).

## Official Nuclide Research Logo & Icon System
- **Mark:** Parametric 16-Ellipse Astroidal Caustic Mark (`viewBox="0 0 1000 1000"`), with responsive `16-curve`, `8-curve` (navbar/UI), and `5-curve` (favicon) optical cuts.
- **Root Web Icons & Social Metadata:** `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-icon-512x512.png`, `og-image-1200x630.png`, and `site.webmanifest`.
- **Lightweight Vector Marks & Lockups:** `assets/brand/*.svg` (Obsidian Ink, Archival Bone, Mineral-to-Bone Caustic, `currentColor`, dark/light horizontal & stacked wordmark lockups, and squircle app badges).

## Pages
- `index.html` (`Overview`): Product positioning, Cisco PSIRT adoption, 4 published Cisco CVEs, GUIAI schematic, competitor benchmark
- `capabilities/index.html` (`Capabilities`): 37+ CPUs, automotive ECUs, VMs, Z3 taint solver, Fieldglass mobile-to-workstation bridge, 29/29 NIST SP 800-218 SSDF / CISA / MIL-HDBK-115C standards
- `pricing/index.html` (`Pricing`): Dual-licensed Precision Value Wedge (`$0` Community GPLv3, `$790/yr` Pro, `$1,950/seat/yr` Team with Perpetual Fallback, `$14,500+/yr` Enterprise) + interactive seat/PO/checkout calculator (`assets/checkout.js`)
- `download/index.html` (`Download`): Direct SHA-256 verified `v2.95.0` release downloads (`GEM-Linux.zip`, `GEM-Windows-Native.zip`, `GEM-macOS.zip`, `forall.py`, wheel, `SHA256SUMS.txt`) + Fieldglass bridge repositories

## Verification & Integrity
```bash
python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_nuclide_google_sites_bundle.py
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs
python3 tests/playwright_audit.py
```

Procurement & commercial licensing contact: `ablation@nuclide-research.com`
