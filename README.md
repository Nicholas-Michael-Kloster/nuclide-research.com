# nuclide-research.com

Zero-CDN static research portal (`v52-editorial` Obsidian Dark `#0B0B0D`, context-first bilateral symmetry, authentic Blue/Black/Pink 3-bar GEM emblem, floating top-left header with ecosystem switcher and full-screen drawer, Rule-of-3 narrative, and zero items for sale) focused strictly on **GEM: Inspect, Operate, Secure** (**GEM `v2.6.4` + 10-Pillar Bicameral OS** and **Operational Metacognition Research `v2.20.0`**), hosted on **New Google Sites** at **[www.nuclide-research.com](https://www.nuclide-research.com/)**.

Charts and numerical plots live strictly inside the dedicated **Benchmarks** section (`/research/#sec-benchmarks`) immediately after a plain-English 3-step primer and score reading key, never as uncontextualized placeholder images in heroes or summary cards.

## 3 Focused Routes (Rule of 3: 3 Routes x 3 Subpage Categories)

| Route | Title | Focus |
| :--- | :--- | :--- |
| `/` | Home | Centered symmetric Obsidian Dark hero (`Researching LLMs with GEM`, zero chart placeholders), Rule-of-3 optical disciplines (`Blue` Proof & Data, `Black` GEM Workbench, `Pink` Cross-Modal Signals), triad-snapped Golden Section (`31fr:19fr`) Meet GEM (`v2.6.0` / `v2.6.1`) desktop spotlight with live `Antigravity (agy)` beside the Burp-style 50/50 workbench and direct OS icon downloads (`Linux .deb`, `macOS .dmg`, `Windows .exe`), symmetric `2x2` typographic systems bento (`GEM`, `Zoe Mode`, `Conformal Routing`, `Evals & LoRA`), `3`-card plain-English research feed (`Entry 032`, `Entry 029 -> /gem/#security`, `Entry 031`), and dark footer. |
| `/research/` | Benchmarks | Organized into **3 interactive categories** (`Overview`, `Benchmarks`, `Ledger`) with `0` clickable GitHub off-ramps: **Overview** houses Breakthroughs, Featured Manuscript (`v1.4.0`, on-site paper & `73`-proof reader), `5`-Check Proof Bar, and the 3-Step **How It Works** primer; **Benchmarks** houses the Score Reading Key, `3` interactive SVG charts, `17` tabbed scorecards (`001`-`037`, incl. Entry 037 `1,080`-run PTQ quantization cliffs across Dense, Mamba-2 SSM, and Edge PLE), `25`-Model Scientific & TI EdgeAI Field Guide (`7` domains), and clickable `3x3` AI Categories filtering the `60`-Model Research Registry; **Ledger** houses all `37` expandable Entry Dossiers (`001`-`037`), Counterexamples `F1`-`F40`, Next Frontier roadmap, `Frontal-Lobe` Hugging Face Hub releases, Archive Index, and offline SHA-384 reproduction (`15/15` checks, `585/585` SHA-384 OK). |
| `/gem/` | Features | Organized into **3 interactive categories** (`Workspace`, `Security`, `Install`) across `16` interface views: **Workspace** covers the live `Antigravity (agy)` / `Claude Code` / `Codex CLI` Burp-style 50/50 workbench tour, zero-download 10-stop guided walkthrough + `gem-guided-tour.webp` (`UI_TOUR` IPC), Unified Bicameral OS architecture (`25.43 us` SHA-NI hot gate, `0` divergences across `1,000` FlexOS, `1,000` Concurrent CP/M 3.1, and `1,000` Concurrent DOS 386 C99 lockstep ops, Draughts bitboard `draughts-trunk-21`, Method-3 XIOS/ESC! firewall/queue serial/1984 `in_8087` fix/BDOS 3.1, Pillar 11 `dri_cdos386` `MWD`/`MPAD` EMM Interceptor + `8192`-port BMI2 `IOPB` + `PCMODE`/`CHSET`/`PIFED`/`CSPOOL`, live `quorum-5` / `max-pack-12` / Core-0 FlexOS, CCP/M 3.1 & Concurrent DOS 386 2.0 `CR0=0x80000011` KVM proofs), Dual-Monitor Pop-Out `[|||] GEM CLI`, `Merge /btw`, GNOME Baobab `49.1` concentric `Sunburst Map`, Universal Right-Click & Highlight-to-Ask AI Explain, Tri-Plane GEM Web Engine, Live Brave Pilot (`:8781`), Live Intercept (`:8790`), Repeater + `CANARY.ACC`, and NVIDIA `garak` Fuzzer; **Security** (`#security`) presents the 4-layer open-weight fine-tune backdoor vetting chapter (`gem-dashboard vet`, Entry 029 `336` live runs, interactive 5-model explorer, `F29`/`F30` limits); **Install** presents the 4-OS SVG icon download cards and tabbed installers for unified **`v2.6.4`** native Linux GTK3 (`.deb`), macOS Universal Swift (`.dmg`), Windows WPF (`.exe`), and Python CLI (`.whl`), `#sec-gem-changelog`, `3` starter kits, `INSTALL_PROMPT.md`, `60`-command CLI reference (incl. `ptq-audit`, `os-llm`, `silicon-pack`, `kvm-cpm`, `repro-bicameral`, `usb-stage`), verified stress/test metrics (`348/348 PASS`, `63,766.4 ev/s`, `27.185 ms` p95), and balanced two-column FAQ drawers. |

## Build, Seal, Audit, and Publish Commands

```bash
# 0. Regenerate all 3 Editorial Split 1200x630 Open Graph / Twitter social cards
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
/home/cowboy/bin/zoe-doc-audit --fail-under 95

# 3. Compile < 485 KB Google Sites single-file embeds and verify SHA-256 sums
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/build_v51_google_sites_embeds.py
cd /home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals && sha256sum -c SHA256SUMS.portals

# 4. Publish updated single-embed pages to New Google Sites (Site ID 1ugiLYf_CPclccSTCIcjBy00cU6Ouwc_1)
/home/cowboy/security-tools/bin/python3 /home/cowboy/teamwork_projects/google_sites_workspace/scripts/update_single_embed_google_sites.py --slugs home,research,gem --cdp-url http://127.0.0.1:9222

# 5. Deploy Cloudflare Free edge worker (serves /og-*.png + HTMLRewriter social cards over Google Sites)
npx wrangler deploy --config workers/wrangler.toml
```

## Constitutional Boundaries

`advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.
