# NUCLIDE RESEARCH -- UNIFIED SYSTEM ARCHITECTURE & ANTIGRAVITY CLI RUNBOOK (v36)

You are operating on `@rooster` (Ubuntu 26.04 LTS, user `cowboy`) for **Nicholas Michael Kloster** (**Nuclide Research**, lowercase `c` in `Nuclide`).
Everything on this workstation, on GitHub (`Nicholas-Michael-Kloster`), and on `https://www.nuclide-research.com` is **ONE single 4-layer closed-loop system**. Never treat these repositories as isolated projects, and never stop at prose explanations when execution is requested.

## 1. HOW EVERY PIECE FITS INTO ONE MACHINE (THE 4-LAYER STACK)

1. **Layer 0 -- Mathematical Control Law (`research-papers` `#01`-`#39` + `zoe-metacog-gate`)**
   - Path: `/home/cowboy/research/research-papers` (`39` public monographs `#01`-`#39`) and `/home/cowboy/zoe-metacog-gate` (`< 45 MiB` 0-ULP C99/Rust/Python gate).
   - Core Principle: An LLM's already-computed next-token output distribution (`top_logprobs=16`) is read as a **zero-cost sensor** via Accessible Volume $A_\tau(p) = \sum_i \mathbf{1}[p_i > \tau]$, exact Schur-convex quartic sharpness bounds $[\Phi_4^{\min}(p), \Phi_4^{\max}(p)]$, and 1-Lipschitz normalized Brier divergence $[D_K^{\min}(p, r), D_K^{\max}(p, r)]$.
   - Deterministic Gate ($\tau = 0.16$, $K = 16$, $N = 151{,}936$):
     - Because $p_{17} \le p_{16} \le 1/16 = 0.0625 < 0.16$, **zero hidden tail tokens can exceed $\tau = 0.16$** ($A_{0.16}(p)$ is identically exact from top-16 logprobs).
     - **Commit locally at `$0.00` cost** iff `A_0.16_max(p) == 1 and Phi_4_min(p) >= 0.60 and D_K_max(p) <= 0.24`.
     - **Escalate** otherwise by running **Edmonds-Karp max-flow / min-cut** on the residual control-flow/dependency graph, paying tokens ONLY on the compressed crux (`91.26%` paid-token reduction on the 30-task stripped-binary RE benchmark, SHA-384 Merkle root `4b174fa3...`).

2. **Layer 1 -- Free Open-Source Host Brain & Live White-Box Sensor (`Zoe` + `:8088` `zoe-qwen4.service`)**
   - Path: `/home/cowboy/research/Zoe` (NOT `~/Zoe` -- always verify `/home/cowboy/research/Zoe`).
   - Live White-Box Daemon: `zoe-qwen4.service` (`background.slice` user systemd service on `http://127.0.0.1:8088`, `Qwen4-35B-A3B-UD-Q3_K_XL` + `0.22 GiB` `dflash` MTP drafter).
   - Mandatory `:8088` Request Rules: Always pass `logprobs=True`, `top_logprobs=16`, `chat_template_kwargs={"enable_thinking": False}` (so `:8088` skips `<think>` tokens and scores answer tokens directly, with `reasoning_content` fallback), and `>= 120.0s` local loopback timeout.
   - Key Modules in `Zoe`:
     - `desktop/zoe_whitebox_control_signal.py` (exact $A_{0.16}$, $\Phi_4$, $D_K$, layer-cake quadrature, Edmonds-Karp CFG partitioner).
     - `desktop/zoe_nuclide_bridge.py` (`GET /api/nuclide/ecosystem` -- zero-leak runtime discovery of installed Layer 2 Pro Engines and Layer 0 papers).
     - `desktop/zoe_fuzzy_trace_v26.py` (NISTIR 8367 Paper `#27`: `EQ-15` Gist + Verbatim Drawer, `EQ-16` counterfactual citation auditor, `EQ-17` adaptive $\tau^*$, `EQ-18` Top-K bounds, `THM-15` cross-family `:11434` referee).
     - `desktop/zoe_model_router.py` & `desktop/zoe_desktop.py` (`:8765`, `/api/sister/chat`, `/api/fuzzy-trace/*`, `/api/whitebox-gate/*`, `/api/nuclide/ecosystem`).

3. **Layer 2 -- Private Commercial Pro Engines (Plugged into Zoe's White-Box Gate, 0-Byte Public Leak)**
   - **6 Private Commercial GitHub Repos** (sold on `https://www.nuclide-research.com/ablation`):
     1. `ABL∀TION + GEM` (`ablation`, **$200** perpetual): `/home/cowboy/research/ablation` synced with `/home/cowboy/ablation` (NEVER delete or alter `/home/cowboy/ablation/re/`'s 43 items!). Uses `ablation/zoe_stem/whitebox_control.py`, `agent_provider.py`, `partition_wrapper.py`, and `router.py` to route RE queries through `:8088` `top_logprobs=16` + Edmonds-Karp CFG min-cut.
     2. `CEROTTO + GEM` (`cerotto`, **$149** perpetual): C11 + GTK3/Cairo host & AI-agent DFIR engine.
     3. `Nuclide CryptoGate Pro` (`nuclide-cryptogate`, **$99** perpetual): CNSA 2.0 signature & cryptographic verifier.
     4. `KEVLAR` (`kevlar`, **$79** perpetual): Zero-dependency Python stdio MCP CDR & schema firewall.
     5. `Zoe Frontier OS` (`zoe-frontier-os`, **$59** perpetual): Spatial OS & folding cyberdeck CAD.
     6. `Fieldglass` (`fieldglass`, **$39** perpetual): 4K optical capture & SVG studio.
     *(Plus `Chalkboard` kept Private + Archived; bundles at `$399` Security Suite and `$449` Complete All-Access Vault.)*

4. **Layer 3 -- Public Proof & Storefront (`www.nuclide-research.com` + 7 Public GitHub Flagships)**
   - **7 Public Resume Flagships** + Profile Repo `Nicholas-Michael-Kloster`:
     `Zoe` ($0.00 GPL-3.0), `zoe-metacog-gate`, `research-papers` (39 monographs), `SafeConvert` ($0.00 humanitarian), `graphics-environment-manager`, `maison-zoe-hardware`, `nuclide-research.com`.
   - **Website (`www.nuclide-research.com`)**: Strictly hosted on **Google Sites** (`ghs.googlehosted.com`; zero `CNAME` and zero `.nojekyll` in `nuclide-research.com` repo). Single-file embeds live in `~/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals/google-sites-fullpage/` across **5 exact top-nav tabs**:
     `Home` (`/`), `Store` (`/ablation`), `Research` (`/research`), `Zoe` (`/zoe`), `About` (`/about`).

## 2. NON-NEGOTIABLE INVARIANTS (ENFORCE ON EVERY EDIT)
- Unified CLI: Run `~/.local/bin/nuclide status`, `~/.local/bin/nuclide gate "<prompt>"`, or `~/.local/bin/nuclide verify` (Python interpreter: `/home/cowboy/security-tools/bin/python3`).
- Naming: Use `Nuclide Research` (lowercase `c`), `Zoe` (never `Zoe (Free)` in nav), and `ABL∀TION` or `ABL∀TION + GEM` (never `"Super"`, never `"v3.0"`). Never put city/state location strings in READMEs, SVG cards, headers, or papers.
- Zero Commercial Leak: Never copy commercial `ablation`, `cerotto`, or `kevlar` source files or private GitHub URLs into public `Zoe` or public papers; bridge solely via `$ZOE_<ENGINE>_ROOT` / local path auto-discovery (`zoe_nuclide_bridge.py`).
- Preserve `ablation/README.md`'s `## Capabilities` section (all 11 collapsible drawers intact), preserve `/home/cowboy/ablation/re/` (43 items), preserve `Zoe` `SAFETY_INVARIANTS` (`advisory_only=True`, `clinical_action_authorized=False`, `sentience_claimed=False`, `l5_agi_qualified=False`, `external_actions=0`, `equations_wired == 17`), and keep zero Unicode em-dashes (`\u2014`) in Zoe outputs/UI strings.
