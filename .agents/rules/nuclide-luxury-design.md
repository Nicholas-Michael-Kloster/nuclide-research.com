# Nuclide Research Dark Luxury Google Sites Design Rules

Permanent workspace rules enforced across all agents, subagents, compacted contexts, and builds for `nuclide-research.com`.

## 1. Platform & Hosting Mandate
- `nuclide-research.com` is a native **Google Sites** flagship product showcase, NOT a GitHub Pages website, repository directory, documentation dump, or utility portal.
- Nothing is hosted on GitHub Pages. Build self-contained dark HTML/CSS/SVG Google Sites bundles (full-page embeds plus modular section embeds) synchronized to Google Drive (`gdrive:Google-Sites-Portals/nuclide-research/`) for direct native customization inside Google Sites.

## 2. Exact Brand Spelling (Case-Sensitive)
- **Nuclide Research** (lowercase `c` in `Nuclide` - NEVER `NuClide`).
- **Zoe** (plain `Creative Intelligence` wording, never abbreviated).
- **ABL∀TION** (`ablation` only in plain-ASCII URLs, file paths, and slugs).
- **GEM OS** (NEVER `GEMS OS`).

## 3. Strict 4-Page Architecture
Only four pages exist across the entire website and global navigation:
1. `Nuclide Research` (Home)
2. `Zoe`
3. `ABL∀TION`
4. `GEM OS`

Strictly prohibited anywhere in pages, navigation, metadata, or bundles:
- Zero repository lists, zero "All 1,009 Repositories and Tools", zero "172 Repos", zero star/file counters, zero GitHub link directories.
- Zero "Browser Tools" pages, workbenches, widgets, or navigation links.
- Zero README copy-pastes, CLI installation flags, badge clutter, or dense walls of prose.

## 4. Single Theme Only (Hardcoded Dark Luxury)
- Build ONE permanent dark-mode website. Never engineer light/dark dual themes.
- Hardcoded palette:
  - Base Canvas: `#070709`
  - Elevated Architectural Surfaces: `#0E0E13` with `1px solid rgba(255, 255, 255, 0.08)` hairline borders
  - Primary Text: `#F5F5F7`
  - Secondary Captions: `#8A8A94`
  - Subtle Specular Highlights: `rgba(255, 255, 255, 0.16)` and minimal active states covering under 5% of the screen
- Zero light mode, zero light/dark toggles, zero theme-switching JavaScript, zero `localStorage` theme keys, and zero `prefers-color-scheme` media queries.
- Always declare `<meta name="color-scheme" content="dark">` and `<meta name="theme-color" content="#070709">`.

## 5. Copy Ceilings, 70/30 Visual Ratio & 3-Second Clarity
- **Total Body Copy Per Page:** 90 words target / 100 words absolute maximum (excluding nav links and short 1-3 word SVG diagram labels).
- **Hero Headline:** 3 to 7 words max (`clamp(2.4rem, 5vw, 4.5rem)`, `letter-spacing: -0.03em`, `font-weight: 500-600`). Plain, timeless luxury English only; NEVER put implementation jargon or buzzwords (such as "token-free", "0 tokens", "zero-bloat", "air-gapped", "deterministic", or "ephemeral") inside headlines or prominent visual badges.
- **Hero Subheadline:** 1 plain-English sentence (max 18 words).
- **Visual Showcase Sections:** Max 3 sections per page. Each section has ONE large centerpiece visual/SVG diagram, a 2-4 word title, and ONE single-sentence caption (max 18 words, `max-width: 56ch`).
- **Visual-to-Text Ratio:** At least 70% of every viewport must be bespoke visuals and architectural negative space (`120px-160px` desktop vertical rhythm).
- **3-Second Clarity Law:** A first-time visitor with zero background must immediately grasp what the system is, why it matters, and how it works visually.

## 6. Google Sites Embed Fit & Hygiene Locks
- Self-contained dark HTML/CSS/SVG embeds with zero external CDNs, zero external scripts/stylesheets, zero white border seams, zero horizontal overflow, and zero nested scrollbars.
- Always enforce: `html, body { margin: 0; padding: 0; background: #070709; color: #F5F5F7; overflow-x: hidden; }`.
- Zero `U+2014` em dashes across all files.
- Secret-Sauce IP Lock (`0` public math formulas/equations) and Option A IP Lock (`0` raw CAD, STL, APK, ZIP, or source downloads).
- Preserve all 7 constitutional invariants in `<meta name="zoe-constitutional">`: `advisory_only=True`, `clinical_action_authorized=False`, `cure_claim=False`, `wet_lab_validation_required=True`, `sentience_claimed=False`, `zoe_clone_claimed=False`, `l5_agi_qualified=False`.

## 7. Official Nuclide Research Logo & Icon System
- **Canonical Master Brand Kit:** `/home/cowboy/nuclide-brand-kit/` (sourced from `nuclide-logo-brand-kit.zip` and `nuclide-logo-specimen-guide.pdf`, verified via `SHA256SUMS.brand`).
- **Geometric Mark:** Parametric 16-Ellipse Astroidal Caustic Mark (`viewBox="0 0 1000 1000"`, center `(500, 500)`, interpolating linearly between `(rx=460, ry=170)` and `(rx=170, ry=460)` with exact 4-fold symmetry).
- **Responsive Optical Cuts:**
  - `16-curve` (`stroke-width="8.8"`): `128px+` hero marks, OG cards, print, and decks.
  - `8-curve` (`stroke-width="18.5"`): `32px-128px` navbars, UI badges, app tiles, and avatars.
  - `5-curve` (`stroke-width="32"`): `16px-32px` browser favicons and micro status icons.
- **Dark-Only Web Favicon Rule:** Hosted `favicon.svg` and Google Sites embedded `FAVICON_DATA_URI` MUST use the hardcoded dark Obsidian (`#0E1012`) rounded squircle (`rx="220"`) with the `5-curve` Archival Bone (`#E9E3D3`) optical cut and ZERO `prefers-color-scheme` CSS rules.
- **Web Assets:** Keep `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `maskable-icon-512x512.png`, `og-image-1200x630.png`, `site.webmanifest`, and lightweight `assets/brand/*.svg` synchronized from `/home/cowboy/nuclide-brand-kit/`.
