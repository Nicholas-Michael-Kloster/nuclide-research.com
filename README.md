# Nuclide Research ||| (`nuclide-research.com`)

Zero-CDN static research and product portal for **`Nuclide Research |||`** (`Adapt · Advance · Surpass`), built on Obsidian Dark (`#0B0B0D` / `#14161D` / `#F8F9FA`) with Blue / Black / Pink optical identity, strict CSP, zero items for sale on the main site, and a **100% Made-Inside-GEM visual canon** (`31` native PyCairo charts, WordCharts, Artline vector diagrams, and live GEM captures). Hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**, linked to the 48-paper library at **[papers.nuclide-research.com](https://papers.nuclide-research.com/)** and commercial licensing at **[buy.nuclide-research.com](https://buy.nuclide-research.com/)**.

## Architecture & Routes

All three static entrypoints (`/`, `/gem/`, `/research/`) render the unified 5-tab **`GEM-47`** experience (`Home | GEM-47 | GEM Studio | Security | Research`) initialized to the matching route tab with a single `<h1>` per page, visible top-left `Nuclide Research |||` brand button, `pushState` tab history, zero-CLS locked media stages, and zero clickable GitHub links:

| Route | Default Active Tab | Highlights |
| :--- | :--- | :--- |
| `/` | **Home** | **`GEM: A Research Facility for AI and Human`** across 4 calm editorial bands: interactive live GEM Research Facility (`Inspect · Operate · Secure`) and 50/50 Antigravity + Lume split switcher, 4 shared research rooms, 47.8 KB Core-47 Technical OS spec, and 36-App Spatial Library spotlight. |
| `/gem/` | **GEM Studio** | All 24 native GEM instruments grouped across 4 suites (`Diagnostics`, `OS & Comms`, `Publishing` incl. Presentation Team v2.0 cockpit, `Security & RF`), interactive Loopback Voice AI `S0-S3` dead-mic veto simulator (`1.0000 AUROC`), RF Tracking matrix, and 4-OS 60-second quickstart (`gem-dashboard os-llm --quickstart`). |
| `/research/` | **Research** | Full-width switchable 62-model cross-domain and 2-bit PTQ PyCairo charts, searchable 17-row benchmark ledger (including Entry 040 Lexeme-Complete & Clause-Gated Chimera Splicing, CERN HCI & Operational Metacognition 12-Track Hardware Suite covering `1,464` HDL files / `1,309` VHDL / `13,342` `std_logic` / `11` stuck-at-zero incl. `lcb_decoder.vhd::k3_in_progress` + `8` unguarded resets, `8/8` live Icarus Verilog hardware proofs incl. K3 `1/4 -> 4/4`, `6/6` SPECS & ALICE DDL `FECTRL 0xC4` `pre(arm)` blocking `3/3` unauth resets, `212,418`-frame strobe sweep at `1.39e-17` quadrature error & MAC-demux `300 -> 0` gaps with `Delta A_0.12 = -1` / `Delta Phi_4 = +0.1498`, `1,294` ITSDAQ `.bit` bitstreams, `41` LTX hubs, `32` FELIX builds `26` failed / `6` met, `21` ABCN captures `420` chips / `53,760` strips, `7+422` ELFs -> Core47 BAR0 `0x44524931`, `6`/`16`-slide `CERNHCI.PTP`/`CERNALL.PTP` across `15` findings, and zero-PII `nuclide-cern-diagnostics-kit-v1.0.tar.gz` `verify_all.sh` PASS, Hardware-to-Diagnostics 4-Layer X-Ray Verification for CERN ATLAS ITk / FELIX 8b/6b with `544/544` 1-bit caught vs `1,056/1,088` `97.06%` 2-bit silent alias, coprime 24-link FLINT `A_0.03` `18/24 -> 24/24`, Fubini `<= 1.11e-16`, `0.0` MCP parity, `53/53` pytest, `580/580` `SHA384SUMS.txt`, and C99 GEM VDI 3.1 / `EXPOXRAY.PTP`, Claire v1 K=5 Karcher SLERP isotope fusion, Native CERN HCI `:8774`, `atau-proxy` 3-pane HUD, `spectral`/`VisorBishop`/`VisorGraph`/`visorbait` security suite, and the Five-Pillar Frontier Systems Suite: `GEM-Zero`, `DRI-Bench`, `SyncGEM`, `HexNet-DRI`, `GEM-Proof`, `44/44` tests + `100%` `bench-all`), and expandable static archive of **62 tested models**, **40 sealed studies (001-040)**, **82 zero-residual SymPy proofs**, and **43 logged counterexample families (F1-F43c)** with `0` external GitHub redirects. |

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
