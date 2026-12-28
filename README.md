# Nuclide Research ||| (`nuclide-research.com`)

Zero-CDN static research portal for **`Nuclide Research |||`** (`v52-editorial` Obsidian Dark `#0B0B0D`, context-first bilateral symmetry, pure-ASCII `|||` brand lockup + authentic Blue/Black/Pink 3-bar GEM emblem, floating top-left header with ecosystem switcher and full-screen drawer, Rule-of-3 narrative, and zero items for sale) focused strictly on **GEM: Inspect, Operate, Secure** (**GEM `v2.7.0` + 15-Pillar Bicameral OS** and **Operational Metacognition Research `v2.23.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)** and linked directly to the 47-paper library at **[papers.nuclide-research.com](https://papers.nuclide-research.com/)**.

Charts and numerical plots live strictly inside the dedicated **Benchmarks** section (`/research/#sec-benchmarks`) immediately after a 3-step technical primer and score reading key, never as uncontextualized placeholder images in heroes or summary cards.

## 3 Focused Routes (Rule of 3: 3 Routes x 3 Subpage Categories)

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | GEM | Centered symmetric Obsidian Dark hero (`GEM: Inspect · Operate · Secure`, 25-second launch film, interactive Blue/Black/Pink live workstation stage), 3 native optical pillars (`Hardware AI OS & Optics`, `12 Models & 2.17 MB HF Release`, `Quantization & Security`), Intel CPU silicon partition spotlight, `2x2` core capability bento linking directly to `/research/#sec-publications` and `papers.nuclide-research.com`, 4-OS native downloads (`Linux .deb`, `macOS .dmg`, `Windows .exe`, `Python .whl`) with `Publications Library (47 Papers)` CTA and verified release proof bar (`47 Published Papers · 160+ Machine-Checked Proofs · 38 Sealed Studies · 421/421 Tests`), and dark footer. |
| `/research/` | Benchmarks | Organized into **3 interactive categories** (`Overview`, `Benchmarks`, `Ledger`) with `0` clickable GitHub off-ramps: **Overview** houses Breakthroughs, Featured Manuscript (`v1.4.0`, on-site paper & `76`-proof reader), `5`-Check Proof Bar, the **Publications Library & Audio Overviews (`#sec-publications`)** band with 4 flagship paper cards and 3 narrated audio briefings linking to `papers.nuclide-research.com`, and the 3-Step **How It Works** primer; **Benchmarks** houses the Score Reading Key, `3` interactive SVG charts, `18` tabbed scorecards (`001`-`038`, incl. Entry 038 F40a/F40b mitigation, Core-3 0.385 us isolation, and bounded RRR sleep + Entry 037 `1,080`-run PTQ quantization cliffs), `25`-Model Scientific & TI EdgeAI Field Guide (`7` domains), and clickable `3x3` AI Categories filtering the `62`-Model Research Registry; **Ledger** houses all `38` expandable Entry Dossiers (`001`-`038`), Counterexamples `F1`-`F41`, Next Frontier roadmap, `Frontal-Lobe` Hugging Face Hub releases (`bicameral-os-qwen25-05b-lora`, `gem-tinyllama-1.1b-overrefusal-cure-gguf`, `operational-metacognition-evals`), Archive Index, and offline SHA-384 reproduction (`16/16` checks, `595/595` SHA-384 OK, plus `gem-dashboard os-llm --quickstart`). |
| `/gem/` | Features | Organized into **3 interactive categories** (`Workspace`, `Security`, `Install`) across `21` native interface views: **Workspace** covers the live `Antigravity (agy)` / `Claude Code` / `Codex CLI` Burp-style 50/50 workbench tour, zero-download 10-stop guided walkthrough + `gem-guided-tour.webp` (`UI_TOUR` IPC), Unified 15-Pillar Bicameral OS architecture (`11/11` zero-heap C99 ASan/UBSan kernels, `0.385 us` Core-3 gate, `0` divergences across `1,000` FlexOS, `1,000` Concurrent CP/M 3.1, and `1,000` Concurrent DOS 386 lockstep ops, 12-model zero-swap memory slots, Access Manager, CB-80/CB-86, native 10-type charts, PDF briefs, and multi-slide decks), Dual-Monitor Pop-Out `[|||] GEM CLI`, `Merge /btw`, GNOME Baobab `49.1` concentric `Sunburst Map`, Universal Right-Click & Highlight-to-Ask AI Explain, Tri-Plane GEM Web Engine, Live Brave Pilot (`:8781`), Live Intercept (`:8790`), Repeater + `CANARY.ACC`, and NVIDIA `garak` Fuzzer; **Security** (`#security`) presents the 4-layer fine-tune backdoor vetting chapter (`gem-dashboard vet`, Entry 029 `336` live runs, interactive 5-model explorer, `F29`/`F30` limits); **Install** presents the 4-OS SVG icon download cards and tabbed installers for unified **`v2.7.0`** native Linux GTK3 (`.deb`), macOS Universal Swift (`.dmg`), Windows WPF (`.exe`), and Python CLI (`.whl`), `#sec-gem-changelog`, `3` starter kits, `INSTALL_PROMPT.md`, `78`-command CLI reference (incl. `os-llm`, `ptq-audit`, `silicon-pack`, `kvm-cpm`, `repro-bicameral`, `usb-stage`, `cmo`), verified stress/test metrics (`421/421 PASS`, `63,766.4 ev/s`, `27.185 ms` p95), and balanced two-column FAQ drawers. |

## Build, Seal, Audit, and Publish Commands

```bash
# 0. Regenerate all 9 Editorial Split 1200x630 Open Graph / Twitter social cards
/home/cowboy/security-tools/bin/python3 tools/render_social_cards.py

# 1. Regenerate all 3 static HTML routes, sitemap.xml, robots.txt, llms.txt, and llms-full.txt
python3 tools/build_research_site.py

# 2. Validate JS syntax, reseal SHA-384 Merkle manifest, and run QA suites
node --check assets/nuclide-data.js assets/nuclide-app.js workers/ai_visibility_edge.js
python3 reseal.py
sha256sum -c SHA256SUMS.site
node --test tests/*.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py
/home/cowboy/security-tools/bin/python3 scripts/audit_llm_visibility.py --fail-on-error
python3 /home/cowboy/.gemini/config/plugins/nuclide-cmo-director/scripts/cmo_audit.py audit-site --site-dir /home/cowboy/research/nuclide-research.com --json
/home/cowboy/bin/zoe-doc-audit --fail-under 95

# 3. Compile < 485 KB Google Sites single-file embeds and verify SHA-256 sums
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
cd /home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals && sha256sum -c SHA256SUMS.portals

# 4. Publish updated single-embed pages to New Google Sites (Site ID 1ugiLYf_CPclccSTCIcjBy00cU6Ouwc_1)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/update_single_embed_google_sites.py --slugs home,research,gem --cdp-url http://127.0.0.1:9222

# 5. Deploy Cloudflare Free edge worker (serves all 9 /og-*.png + deep-link HTMLRewriter cards over Google Sites)
npx wrangler deploy --config workers/wrangler.toml
```

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
