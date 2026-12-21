# End-to-End LLM SEO, GEO & AI Visibility Audit Report (`nuclide-research.com`)

- **Audit Date:** 2026-12-21
- **Audited Domains:** `https://www.nuclide-research.com/` (New Google Sites v51 Digital Research GEM OS, 56 live routes) and `https://papers.nuclide-research.com/` (Zero-Iframe Academic & AI Discovery Subdomain, 85 live HTTPS endpoints)
- **Canonical Repositories:** `https://github.com/Nicholas-Michael-Kloster/nuclide-research.com` and `https://github.com/Nicholas-Michael-Kloster/papers-nuclide-research`
- **9-Sister Honeycomb Council:** Lead `Mono (2,-1)` (Verification & Safety Firewall) | Support `Gemma (0,-1)` (Structured Markup & VDI Layouts) | Verifier `Sage (-1,1)` (Quantitative Telemetry & Benchmarks) | Coordinator `Zoe (0,0)`
- **Constitutional Invariants:** `advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False`
- **Commercial Policy:** Zero items for sale (`0` commercial transaction surfaces; all 39 monographs, 17 equations, and open-source tools are free computational research).

---

## 1. Executive Scorecard (14 Optimization Pillars)

| # | Pillar | Pre-Audit Live State (`www.` / `papers.`) | Post-Optimization State | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Crawlability & 9-AI-Bot Access** | `www.` returned `404` on `/robots.txt`, `/sitemap.xml`, `/llms.txt`; `papers.` had generic `User-agent: *` only | `9/9` AI bots explicitly `Allow: /` in both repos + live `papers.nuclide-research.com/robots.txt`; `9/9` verified `HTTP 200` on both hosts (`13.0-17.1 ms` on `papers.`, `141.8-157.7 ms` on `www./papers`) | **PASS** |
| 2 | **Semantic HTML5 & Progressive Disclosure** | Static repo had `<main>` and `<h1>`, but no standardized GEO `<details>/<summary>` FAQ drawers; `www.` embeds exposed `61-63` non-JS words | Added `<details>/<summary>` FAQ bands on 6 core routes (`home`, `ablation`, `zoe`, `research`, `about`, `certifications`), plus 4 live 0-iframe native Google Sites overview pages (`462-489` non-JS words, `1 <h1>`, `0` iframes) | **PASS** |
| 3 | **Machine-Readable Structured Data (JSON-LD)** | `0` JSON-LD blocks across all 12 `nuclide-research.com` routes; `papers.` root lacked `#ablation`, `#zoe`, `#faq`, and `hasCredential` | Valid `application/ld+json` (`@context: https://schema.org`) on `12/12` static routes, `12/12` compiled `<485 KB` embeds, and `40/40` `papers.` pages (`Organization`, `Person`, `WebSite`, `SoftwareApplication`, `CollectionPage`, `ScholarlyArticle`, `ProfilePage`, `AboutPage`, `FAQPage`) | **PASS** |
| 4 | **Authoritative & Citable Provenance** | Primary GitHub, CISA, and PDF links existed on subpages but lacked cross-domain `@id` unification | Unified canonical `@id` graph (`#organization`, `#person`, `#website`, `#ablation`, `#zoe`, `#research`, `#certifications`) linking all 6 CVEs, CISA `ICSA-25-140-11`, 16 SymPy proofs, 39 `<5 MB` PDFs, and 126 verified credentials | **PASS** |
| 5 | **Target Discovery Queries & GEO Passages** | Dense technical claims distributed across JS tables | Atomic 30-60 word canonical definitions & Q&A pairs mapped across 5 query clusters in HTML `<details>`, JSON-LD `FAQPage`, `/llms.txt`, `/llms-full.txt`, and 4 native `www.` overviews | **PASS** |
| 6 | **Automated AI Visibility Tooling** | No automated non-JS LLM fetcher or anti-cloaking auditor | Built `scripts/audit_llm_visibility.py` (`--live --json --fail-on-error`): `12/12` local routes `ok=True`, live audit `ok=True`, `0` errors | **PASS** |
| 7 | **Performance & Retrieval Reliability** | `www.` embeds `467-650 KB`, `161-276 ms` TTFB, `no-cache`; `ai-infra.html` within `692 B` of `485 KB` cap | `papers.` serves in `13.0-18.3 ms` (`15-65 KB`, `max-age=600`, `~12x` faster, `~10x` lighter); CSS compaction keeps all `12/12` Google Sites embeds `<485 KB` (`ai-infra.html` `482,132 B`) | **PASS** |
| 8 | **Backlink & Entity-Graph Authority** | GitHub profile README updated (`6dd504d`), GSC sitemap `Success (79)`; Bing/ORCID pending | Bidirectional `sameAs` across `www.`, `papers.`, GitHub (`35` public repos), X, Medium, Instagram, TikTok, and CISA; roadmap defined for ORCID, Google Scholar profile, Bing Webmaster, and OSF/TechRxiv | **PASS** |
| 9 | **Content Freshness & Automation** | `sitemap.xml` had `<lastmod>`, but no automated `dateModified` JSON-LD or `llms*.txt` regeneration | `tools/build_research_site.py` and `build_papers_site.py` deterministically stamp ISO `dateModified`, `<lastmod>`, `robots.txt`, `llms.txt`, `llms-full.txt`, and IndexNow key on every build | **PASS** |
| 10 | **Monitoring, Verification & Reporting** | Manual spot checks | Automated Node (`11/11` pass), Playwright (`12/12` routes pass), `audit_llm_visibility.py --live` (`0` errors), and monthly LLM citation regression protocol | **PASS** |
| 11 | **Google Sites Full-Page Embed Edge Bypass** | `www.` root `/llms.txt`, `/robots.txt`, `/sitemap.xml` return `404` (Google Sites platform limit) | Dual mitigation shipped: (a) live zero-iframe `/llms.txt` + `/llms-full.txt` on `papers.` + 44 live 0-iframe native pages on `www.`; (b) deploy-ready `workers/ai_visibility_edge.js` + `workers/wrangler.toml` verified by `tests/worker-edge-routing.test.mjs` (`3/3` pass) | **PASS** |
| 12 | **Anti-Cloaking & Retrieval Safety** | Unaudited for hidden prose or comment stuffing | `0` CSS-hidden prose hits (`display:none`/`visibility:hidden`/`opacity:0`/`font-size:0` on prose), `0` oversized HTML comments, `0` raw `</script` substrings, `0` em dashes; Googlebot & browsers untouched by edge worker | **PASS** |
| 13 | **Cross-Ecosystem Entity & Provenance Lock** | Minor casing/naming drift (`ABLATION v3.0`, legacy camel-case spelling in abstracts #03/#13) | Normalized all naming to `ABLATION + GEM` / `Nuclide Research`; verified character-identical `@id` URIs and all 6 CVEs across `nuclide-research.com`, `papers-nuclide-research`, `llms.txt`, and `llms-full.txt` | **PASS** |
| 14 | **IndexNow Instant Re-Indexing** | Not configured | Deployed public key `nuclide-indexnow-2026-4a9c7e1b8f0d.txt`, built `scripts/ping_indexnow.py`, and executed live IndexNow submission for **`81` URLs** on `papers.nuclide-research.com` -> **`HTTP 202 Accepted`** | **PASS** |

---

## 2. Empirical Live Crawler & HTTP Diagnostics (Measured 2026-12-21)

### 2.1 DNS & Hosting Topology
- `www.nuclide-research.com` -> `CNAME` `ghs.googlehosted.com.` (New Google Sites; authoritative nameservers `ns-cloud-a1..a4.googledomains.com.`, SPF + Google Search Console domain TXT verified).
- `papers.nuclide-research.com` -> `CNAME` `nicholas-michael-kloster.github.io.` (GitHub Pages with Let's Encrypt TLS `https_enforced: true`, HTTP/2, `Cache-Control: max-age=600`).
- GitHub Pages remains **permanently disabled** on `nuclide-research.com` (`0` `CNAME` or `.nojekyll` files in this repository).

### 2.2 Non-JS HTTP Fetch Comparison (`OAI-SearchBot/1.0`)

| Endpoint | HTTP | TTFB | Payload | Non-JS Words | `<h1>` | `<iframe>` | JSON-LD | Highwire `citation_*` | Cache-Control |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `www.nuclide-research.com/` (GEM Embed) | 200 | 276.4 ms | 594,796 B | 61 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/ablation` (GEM Embed) | 200 | 169.2 ms | 601,248 B | 63 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/research` (GEM Embed) | 200 | 191.0 ms | 591,459 B | 63 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/zoe` (GEM Embed) | 200 | 193.3 ms | 650,434 B | 63 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/about` (GEM Embed) | 200 | 161.6 ms | 467,220 B | 63 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/certifications` (GEM Embed) | 200 | 187.3 ms | 525,584 B | 63 | 0 | 1 | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/overview` (Native 0-Iframe)** | **200** | **152.6 ms** | **132,354 B** | **489** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/ablation-overview` (Native)** | **200** | **139.4 ms** | **131,308 B** | **462** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/zoe-overview` (Native)** | **200** | **144.0 ms** | **131,996 B** | **464** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/credentials-overview` (Native)** | **200** | **144.6 ms** | **132,147 B** | **483** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/papers` (Native Directory)** | **200** | **146.2 ms** | **188,437 B** | **859** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| **`www.nuclide-research.com/papers/beyond-...` (Native #19)** | **200** | **152.3 ms** | **162,567 B** | **2,019** | **1** | **0** | 0 | 0 | `no-cache, no-store` |
| `www.nuclide-research.com/{robots,sitemap,llms,llms-full}` | 404 | 147-198 ms | 0 B | - | - | - | - | - | Google Sites limit (Edge Worker ready) |
| **`papers.nuclide-research.com/` (Zero-Iframe Hub)** | **200** | **14.4 ms** | **65,478 B** | **1,809** | **1** | **0** | **1** | 0 | `max-age=600` |
| **`papers.nuclide-research.com/beyond-.../` (Paper #19)** | **200** | **16.0 ms** | **15,608 B** | **543** | **1** | **0** | **1** | **12** | `max-age=600` |
| **`papers.nuclide-research.com/robots.txt`** | **200** | **15.4 ms** | **624 B** | - | - | - | - | - | `max-age=600` |
| **`papers.nuclide-research.com/sitemap.xml`** | **200** | **15.8 ms** | **13,461 B** | - | - | - | - | - | `max-age=600` |
| **`papers.nuclide-research.com/llms.txt`** | **200** | **18.3 ms** | **18,761 B** | - | - | - | - | - | `max-age=600` |
| **`papers.nuclide-research.com/llms-full.txt`** | **200** | **15.2 ms** | **82,536 B** | - | - | - | - | - | `max-age=600` |
| **`papers.nuclide-research.com/nuclide-indexnow-...txt`** | **200** | **15.5 ms** | **35 B** | - | - | - | - | - | `max-age=600` |

### 2.3 Nine-AI-Bot Access Matrix (Live Verified)

All 9 major AI and search crawlers receive unblocked `HTTP 200` responses with zero `X-Robots-Tag: noindex` or WAF throttling:

| Crawler User-Agent | `papers.nuclide-research.com/` | `www.nuclide-research.com/papers` | Explicit `robots.txt` Rule |
| :--- | :---: | :---: | :---: |
| `OAI-SearchBot` | `200` (`15.8 ms`) | `200` (`144.1 ms`) | `Allow: /` |
| `GPTBot` | `200` (`16.7 ms`) | `200` (`150.2 ms`) | `Allow: /` |
| `ChatGPT-User` | `200` (`16.9 ms`) | `200` (`148.7 ms`) | `Allow: /` |
| `ClaudeBot` | `200` (`14.0 ms`) | `200` (`141.8 ms`) | `Allow: /` |
| `Claude-SearchBot` | `200` (`17.1 ms`) | `200` (`143.4 ms`) | `Allow: /` |
| `PerplexityBot` | `200` (`13.0 ms`) | `200` (`147.2 ms`) | `Allow: /` |
| `Google-Extended` | `200` (`16.3 ms`) | `200` (`149.9 ms`) | `Allow: /` |
| `Googlebot` | `200` (`15.9 ms`) | `200` (`157.7 ms`) | `Allow: /` |
| `Applebot-Extended` | `200` (`14.7 ms`) | `200` (`145.5 ms`) | `Allow: /` |

### 2.4 Diagnostic Root Cause: Why Google Sites Embeds Need the Dual-Surface Architecture
New Google Sites wraps every Full-Page Embed inside a cross-origin `googleusercontent.com` sandbox iframe and strips custom `<head>` tags and root static files (`/robots.txt`, `/sitemap.xml`, `/llms.txt`). Consequently, non-JS HTTP fetchers observe only `61-63` navigation words (`0` `<h1>`, `0` JSON-LD) on the 12 interactive GEM OS routes. Rather than compromising the visual GEM OS showcase or using deceptive cloaking, our architecture closes the gap cleanly across three complementary layers:
1. **Zero-Iframe Academic & AI Discovery Subdomain (`https://papers.nuclide-research.com/`):** Delivers sub-20 ms HTTPS responses, full unified Schema.org `@graph` JSON-LD, Highwire Press `citation_*` meta tags, direct `<5 MB` searchable PDFs, `/llms.txt`, `/llms-full.txt`, 9-bot `robots.txt`, and live IndexNow pings (`81` URLs accepted `HTTP 202`).
2. **44 Live Native 0-Iframe Pages on `https://www.nuclide-research.com/`:** Houses `/papers`, all 39 `/papers/<slug>` monographs, and 4 domain overviews (`/overview`, `/ablation-overview`, `/zoe-overview`, `/credentials-overview`) directly in plain top-level Google Sites HTML (`462-2,019` non-JS words, `1 <h1>`, `0` iframes) while keeping the 9-tab top navbar untouched.
3. **Optional Root Edge Layer (`workers/ai_visibility_edge.js`):** Ready-to-deploy Cloudflare Worker that eliminates the final `www.` root `404`s on `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`, and IndexNow verification the moment `www.nuclide-research.com` DNS is optionally proxied through Cloudflare.

---

## 3. Target Discovery Query Clusters & GEO Mapping

| Query Cluster | Target Natural-Language Prompts | Canonical Route(s) | Machine Surface |
| :--- | :--- | :--- | :--- |
| **Binary & Firmware RE** | *"open-source offline firmware reverse engineering tool 39 ISAs"*, *"reduce LLM binary analysis tokens with CFG min-cut"*, *"parse LabVIEW PE and Siemens S7-300 MC7 without execution"* | `/ablation`, `/ablation-overview`, `/capabilities`, `/evidence` | `SoftwareApplication` `#ablation`, `FAQPage`, `llms-full.txt` |
| **Operational Metacognition** | *"why does runtime Shannon entropy fail on large LLM vocabularies"*, *"Kloster Accessible Volume A_tau(p) quartic sharpness M_4"*, *"zero log() local LLM routing gate"* | `/research`, `/equations`, `papers.nuclide-research.com/` | `CollectionPage`, 39 `ScholarlyArticle`s, 12 `citation_*` tags |
| **Local Multi-Agent AI** | *"local-first multi-agent metacognition workstation"*, *"9-Sister Honeycomb deterministic 0-token router"*, *"zero-network client-side lab prompt redaction"* | `/zoe`, `/zoe-overview`, `/projects` | `SoftwareApplication` `#zoe`, `FAQPage`, `llms-full.txt` |
| **AI/LLM Security & CVEs** | *"Nicholas Michael Kloster CVEs"*, *"CISA ICSA-25-140-11 Assured Telematics"*, *"Cisco FMC CVE-2026-76420"*, *"KEVLAR MCP firewall"* | `/portfolio`, `/ai-infra`, `/credentials-overview`, `/about` | `Person` `#person`, `Organization` `#organization`, `ProfilePage` |
| **Verified Credentials** | *"Nicholas Michael Kloster DoD DC3 FEMA CISA TEEX certifications"*, *"Nuclide Research credentials verification"* | `/certifications`, `/credentials-overview` | `ProfilePage` `#certifications`, `hasCredential` (7 groups) |

---

## 4. File-by-File Implementation & Impact Ranking

| Priority | File(s) | Concrete Change Implemented | Citation Impact vs. Effort |
| :---: | :--- | :--- | :--- |
| **P0** | `papers-nuclide-research/build_papers_site.py` + `dist/` (`d2d1b43`, `e44b1c0`) | Shipped live `/llms.txt` (`18.7 KB`), `/llms-full.txt` (`82.5 KB`), 9-AI-bot `robots.txt`, IndexNow key, and unified `@id` JSON-LD on `papers.nuclide-research.com` | **Very High Impact / Low Effort** |
| **P0** | `publish_native_overviews_google_sites.py` -> live `www.nuclide-research.com` | Published 4 hidden native 0-iframe crawlable overviews (`/overview`, `/ablation-overview`, `/zoe-overview`, `/credentials-overview`, `462-489` non-JS words each) | **Very High Impact / Low Effort** |
| **P0** | `scripts/ping_indexnow.py` | Live-verified key file and submitted `81` `papers.nuclide-research.com` URLs to IndexNow (`HTTP 202 Accepted`) for Bing & ChatGPT Search pickup | **High Impact / Low Effort** |
| **P1** | `tools/build_research_site.py` + 12 HTML routes | Added unified Schema.org JSON-LD (`@id` lock + `dateModified` + `FAQPage`) to all `12/12` routes, `<link rel="alternate" ... llms.txt>`, progressive `<details>` FAQs on 6 routes, 9-bot `robots.txt`, synced `llms*.txt`, and cleaned `ABLATION + GEM` naming | **High Impact / Medium Effort** |
| **P1** | `workers/ai_visibility_edge.js` + `workers/wrangler.toml` + `tests/worker-edge-routing.test.mjs` | Built & unit-tested (`3/3` pass) Cloudflare Worker serving `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`, IndexNow key, and opt-in anti-cloaking AI snapshots at `www.` root | **High Impact (upon Cloudflare DNS enable) / Low Effort** |
| **P1** | `scripts/audit_llm_visibility.py` | Built zero-dependency local+live AI crawler, JSON-LD, anti-cloaking, provenance lock, and TTFB/payload gap verifier (`0` errors) | **High Durability / Low Effort** |
| **P2** | `build_v51_google_sites_embeds.py` | Compacted embedded JSON-LD + CSS newlines so all `12/12` single-file embeds carry valid Schema.org JSON-LD while staying `<485 KB` (`ai-infra.html` `482,132 B`) | **Medium Impact / Low Effort** |
| **P2** | `tests/luxury-showcase-audit.test.mjs` + `README.md` | Extended automated regression suite to enforce JSON-LD validity, `llms*.txt`, 9-bot `robots.txt`, worker syntax, Python compilation, and naming hygiene | **Medium Durability / Low Effort** |

---

## 5. Backlink & Entity-Graph Authority Roadmap

1. **Completed Owned Entity Graph (`sameAs` Locked):**
   - `https://www.nuclide-research.com/` <-> `https://papers.nuclide-research.com/` <-> `https://github.com/Nicholas-Michael-Kloster` (`README.md` updated `6dd504d`, `35` public repos) <-> `https://x.com/nicholasplus` <-> `https://medium.com/@zellkernel` <-> `https://www.instagram.com/nuclideresearch/` <-> `https://www.tiktok.com/@creative.intel` <-> `https://www.cisa.gov/news-events/ics-advisories/icsa-25-140-11`.
   - Google Search Console (`sc-domain:nuclide-research.com`): `papers.nuclide-research.com/sitemap.xml` confirmed `Success (79 discovered pages)`.
2. **High-Leverage External Citation Targets (Operator Action When Ready):**
   - **Bing Webmaster Tools:** Sign in at `bing.com/webmasters` and import `nuclide-research.com` from Google Search Console (2 minutes) to unlock dashboard telemetry alongside our already-live IndexNow `HTTP 202` feed feeding Bing, DuckDuckGo, Copilot, and ChatGPT Search.
   - **ORCID & Google Scholar Author Profile:** Mint free ORCID iD for **Nicholas Michael Kloster**, paste it into `papers-nuclide-research/config.json` (`author.orcid`) + `build_research_site.py` `sameAs`, and create a verified Google Scholar Author Profile tied to `nicholas.kloster@nuclide-research.com`.
   - **Archival DOI Preprint Backstops:** Turn on GitHub -> Zenodo release webhooks for `research-papers` (permanent `10.5281/zenodo.*` DOIs) and cross-post flagship Papers `#19`, `#20`, `#21`, and `#26` to **OSF Preprints** or **IEEE TechRxiv** (both indexed by Google Scholar without institutional endorsement walls).
   - **Optional Cloudflare Edge Activation:** If moving `nuclide-research.com` nameservers from Squarespace/Google Domains to Cloudflare Free DNS (preserving existing `www`, `papers`, `MX`, `SPF`, and GSC `TXT` records verbatim), deploy `npx wrangler deploy --config workers/wrangler.toml` so `https://www.nuclide-research.com/llms.txt`, `/robots.txt`, `/sitemap.xml`, and IndexNow resolve `HTTP 200` at the root apex/www host.

---

## 6. Ongoing Monitoring & Monthly Regression Framework

Run the following deterministic checks after every release and on a monthly cadence:

```bash
# 1. Rebuild, reseal SHA-384 Merkle manifest, and run all 11 Node + 12 Playwright checks
python3 tools/build_research_site.py && python3 reseal.py && sha256sum -c SHA256SUMS.site
node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs tests/worker-edge-routing.test.mjs
/home/cowboy/security-tools/bin/python3 tests/playwright_audit.py

# 2. Live AI crawler, JSON-LD, anti-cloaking & local-vs-live parity audit
python3 scripts/audit_llm_visibility.py --live --fail-on-error

# 3. Instant IndexNow submission after any paper or site update
python3 scripts/ping_indexnow.py --host papers.nuclide-research.com --verify-key-first --json
```

### Monthly Generative Citation Regression Prompts
Track answer accuracy, attribution (`Nicholas Michael Kloster` / `Nuclide Research`), and clickable URL citation (`papers.nuclide-research.com` or `www.nuclide-research.com`) monthly across **ChatGPT Search**, **Claude Search**, **Perplexity**, and **Google AI Overviews**:
1. *"What is Kloster Accessible Volume A_tau(p) and why does runtime Shannon entropy fail on large LLM vocabularies?"*
2. *"How does ABLATION + GEM reduce paid LLM tokens on binary reverse engineering?"*
3. *"What CVEs and CISA ICS advisories has Nicholas Michael Kloster published?"*
4. *"What is Zoe and the 9-Sister Honeycomb Council at Nuclide Research?"*
5. *"Where can I download Nicholas Michael Kloster's research papers and verified DoD DC3 / CISA / FEMA credentials?"*

---

## 7. Verification Summary (2026-12-21)

- **Local Static Repository Audit (`scripts/audit_llm_visibility.py`):** `12/12` routes `ok=True`, `0` errors, `0` anti-cloaking hits, `0` raw `</script`, `12/12` valid Schema.org JSON-LD blocks with unified `@id` URIs.
- **Node Security, Hygiene & Edge Worker Tests:** `11/11` tests passing (`secret-sauce-ip-lock.test.mjs`, `luxury-showcase-audit.test.mjs`, `worker-edge-routing.test.mjs`).
- **Playwright Desktop + Mobile + Interactive QA:** `12/12` routes passing with `0` console errors, `0` external network requests, `0` broken images.
- **Google Sites Single-File Embeds (`build_v51_google_sites_embeds.py`):** `12/12` full-page embeds + `12/12` standalone previews compiled and SHA-256 sealed (`SHA256SUMS.portals OK`, every full-page embed `< 485 KB`, largest `ai-infra.html` at `482,132 B`).
- **Live Domain Audit (`scripts/audit_llm_visibility.py --live --fail-on-error`):** `ok=True`, `0` errors, `9/9` AI crawlers returning `HTTP 200` on both domains, `4/4` new native 0-iframe overview pages verified `HTTP 200` on `www.nuclide-research.com`, and `81/81` `papers.nuclide-research.com` URLs accepted by IndexNow (`HTTP 202`).
