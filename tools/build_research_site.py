#!/usr/bin/env python3
"""Build the v43 commercial website and Google Sites Full-Page Embeds.

Pure Python 3 standard library. Plain-English sales focus: Nuclide Workbench and
Zoe for Research Labs. Zero research papers, zero SafeConvert, zero CDNs, zero em dashes.
"""

from __future__ import annotations

import argparse
import datetime
import html
import json
from pathlib import Path
import re

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PORTALS = Path("/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals")
LIVE_BASE = "https://www.nuclide-research.com"
CONTACT = "ablation@nuclide-research.com"

CONSTITUTIONAL = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)
REPO_CSP = (
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; "
    "font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';"
)
EMBED_CSP = (
    "default-src 'self'; script-src 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    "font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';"
)

NAV_ITEMS = [
    ("home", "Home"),
    ("ablation", "Pricing"),
    ("zoe", "Zoe for Labs"),
    ("about", "About"),
]

PAGES = [
    ("home", "index.html", "home",
     "Nuclide Research",
     "Private local AI for research labs and security software for engineering teams."),
    ("ablation", "ablation/index.html", "ablation",
     "Pricing · Nuclide Workbench",
     "License Nuclide Workbench: $299 Individual Pro, $1,995/yr Team or Lab (5 seats), $6,000/yr Enterprise (25 seats), or book an on-site setup."),
    ("store", "store/index.html", "ablation",
     "Pricing · Nuclide Workbench",
     "Buy Nuclide Workbench Pro ($299), Team/Lab ($1,995/yr), Enterprise ($6,000/yr), or On-Site Setup Sprint."),
    ("pricing", "pricing/index.html", "ablation",
     "Pricing · Nuclide Workbench",
     "Compare Individual Pro ($299), Team/Lab ($1,995/yr), and Enterprise ($6,000/yr) plans."),
    ("download", "download/index.html", "ablation",
     "Pricing · Nuclide Workbench",
     "License and download Nuclide Workbench for your workstation, team, or research lab."),
    ("projects", "projects/index.html", "ablation",
     "Pricing · Nuclide Workbench",
     "Nuclide Workbench plans for individual engineers, 5-seat teams or labs, and 25-seat enterprise sites."),
    ("zoe", "zoe/index.html", "zoe",
     "Zoe for Labs · Private Local AI",
     "Use AI in your research lab without uploading unpublished work to cloud AI providers. Local workspaces plus selective redaction."),
    ("research", "research/index.html", "zoe",
     "Zoe for Labs · Private Local AI",
     "Private local AI for research labs with isolated per-researcher workspaces and selective redaction."),
    ("about", "about/index.html", "about",
     "About & Contact",
     "Independent software studio building local-first AI for labs and offline security tools."),
    ("capabilities", "capabilities/index.html", "about",
     "About & Contact",
     "Independent software studio building local-first AI for labs and offline security tools."),
    ("evidence", "evidence/index.html", "about",
     "About & Contact",
     "Track record, Cisco PSIRT disclosures, and direct purchasing contact."),
]

EMBLEM_PATHS = (
    '<rect width="1000" height="1000" rx="220" fill="#0E1012" stroke="rgba(255,255,255,0.12)" stroke-width="22"/>'
    '<g transform="translate(90, 90) scale(0.82)"><g stroke-width="13.5">'
    '<ellipse cx="500" cy="500" rx="460.00" ry="170.00" stroke="#2E6E86"/>'
    '<ellipse cx="500" cy="500" rx="440.67" ry="189.33" stroke="#33768F"/>'
    '<ellipse cx="500" cy="500" rx="421.33" ry="208.67" stroke="#397D97"/>'
    '<ellipse cx="500" cy="500" rx="402.00" ry="228.00" stroke="#3E85A0"/>'
    '<ellipse cx="500" cy="500" rx="382.67" ry="247.33" stroke="#438DA8"/>'
    '<ellipse cx="500" cy="500" rx="363.33" ry="266.67" stroke="#4995B1"/>'
    '<ellipse cx="500" cy="500" rx="344.00" ry="286.00" stroke="#4E9CB9"/>'
    '<ellipse cx="500" cy="500" rx="324.67" ry="305.33" stroke="#53A4C2"/>'
    '<ellipse cx="500" cy="500" rx="305.33" ry="324.67" stroke="#60ACC7"/>'
    '<ellipse cx="500" cy="500" rx="286.00" ry="344.00" stroke="#73B4C9"/>'
    '<ellipse cx="500" cy="500" rx="266.67" ry="363.33" stroke="#87BCCA"/>'
    '<ellipse cx="500" cy="500" rx="247.33" ry="382.67" stroke="#9BC4CC"/>'
    '<ellipse cx="500" cy="500" rx="228.00" ry="402.00" stroke="#AECBCE"/>'
    '<ellipse cx="500" cy="500" rx="208.67" ry="421.33" stroke="#C2D3D0"/>'
    '<ellipse cx="500" cy="500" rx="189.33" ry="440.67" stroke="#D5DBD1"/>'
    '<ellipse cx="500" cy="500" rx="170.00" ry="460.00" stroke="#E9E3D3"/>'
    '</g></g>'
)

ARROW = (
    '<svg class="btn-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" '
    'focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" fill="none" stroke="currentColor" '
    'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
)
CHECK = (
    '<svg class="chk-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" '
    'focusable="false" xmlns="http://www.w3.org/2000/svg">'
    '<path d="M3 8.5 6.4 12 13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" '
    'stroke-linecap="round" stroke-linejoin="round"/></svg>'
)

WORKBENCH_TIERS = [
    {
        "id": "workbench-pro",
        "badge": "INDIVIDUAL",
        "platform": "1 Seat",
        "title": "Nuclide Workbench Pro",
        "price_display": "$299",
        "unit": "one-time",
        "note": "Includes 1 year of updates + Zoe extras",
        "hook": "For solo engineers and researchers who want the complete local suite.",
        "dark": False,
        "featured": True,
        "cta_label": "Buy Pro · $299",
        "stripe_cta_label": "Checkout · $299",
        "secondary_label": "Configure Order",
        "bullets": [
            "All 6 tools: Binary Analysis, AI Tool Firewall, Agent Forensics, Encryption Auditor, Private Lab Vault, and Zoe Local Assistant.",
            "Includes Zoe mobile and desktop extras.",
            "Runs locally on Linux, macOS, and Windows with no internet required.",
            "1 seat with 12 months of updates.",
        ],
    },
    {
        "id": "workbench-team",
        "badge": "MOST POPULAR",
        "platform": "5 Seats",
        "title": "Team / Research Lab",
        "price_display": "$1,995",
        "unit": "/ year",
        "note": "For security teams or 5-person research labs",
        "hook": "Give 5 team members or lab scientists private local tools and shared security checks.",
        "dark": True,
        "featured": True,
        "cta_label": "Order Team · $1,995/yr",
        "stripe_cta_label": "Subscribe · $1,995/yr",
        "secondary_label": "Configure / Copy Quote",
        "bullets": [
            "5 seats for Nuclide Workbench desktop and command-line tools.",
            "5 isolated Zoe Lab Vault workspaces with local redaction and audit logs.",
            "Automated security and encryption checks for your build pipeline.",
            "Priority email support and team release packages.",
        ],
    },
    {
        "id": "workbench-enterprise",
        "badge": "SITE LICENSE",
        "platform": "25 Seats",
        "title": "Enterprise / Institute",
        "price_display": "$6,000",
        "unit": "/ year",
        "note": "Net-30 invoicing & direct onboarding",
        "hook": "For research institutes and security organizations deploying strictly on-premises.",
        "dark": False,
        "featured": False,
        "cta_label": "Order Enterprise · $6,000/yr",
        "stripe_cta_label": "Subscribe · $6,000/yr",
        "secondary_label": "Generate Net-30 Quote",
        "bullets": [
            "Up to 25 seats (expandable) for security teams or multi-lab institutes.",
            "Custom redaction wordlists and custom file-format support.",
            "Direct onboarding support and vendor security documentation.",
            "Pay by Net-30 purchase order, invoice, wire, or card.",
        ],
    },
]

WORKBENCH_MODULES = [
    ("01", "Binary Analysis (ABLATION)",
     "Inspect firmware and compiled programs locally to locate security bugs and lower cloud AI review costs."),
    ("02", "AI Tool Firewall (KEVLAR)",
     "Sits between your AI assistant and third-party tools to block prompt injections and stop credential leaks."),
    ("03", "Agent & Host Forensics (CEROTTO)",
     "Shows what an AI agent and computer actually ran on one clear, verifiable timeline."),
    ("04", "Encryption Auditor (CryptoGate)",
     "Finds weak or outdated encryption across code and documents before compliance audits."),
    ("05", "Private Lab Vault (Zoe Lab Vault)",
     "Local workspaces for every scientist in the lab, plus local redaction before sharing selected text with external AI."),
    ("06", "Zoe Local Assistant",
     "Run local AI workflows on your own machines with no cloud accounts, no per-seat cloud fees, and zero telemetry."),
]

CVES = [
    ("CVE-2026-76420", "Critical", True, "Cisco Secure FMC", "Peer impersonation"),
    ("CVE-2026-76412", "High", False, "Cisco Secure FMC", "Privilege escalation"),
    ("CVE-2026-76413", "High", False, "Cisco Secure FMC", "SSO token forgery"),
    ("CVE-2026-76447", "Medium", False, "Cisco ISE", "Authentication bypass"),
]


class Ctx:
    def __init__(self, mode: str, depth: int) -> None:
        self.mode = mode
        self.depth = depth

    def page(self, slug: str) -> str:
        if self.mode == "embed":
            return f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
        prefix = "../" * self.depth or "./"
        return prefix if slug == "home" else f"{prefix}{slug}/"

    def internal_attrs(self) -> str:
        return ' target="_blank" rel="noopener noreferrer"' if self.mode == "embed" else ""


def esc(s: str) -> str:
    return html.escape(s, quote=True)


def load_checkout_config() -> dict[str, object]:
    cfg_p = REPO_ROOT / "checkout-config.json"
    if cfg_p.is_file():
        return json.loads(cfg_p.read_text(encoding="utf-8"))
    return {"stripe_payment_link": "", "stripe_links": {}, "sales_email": CONTACT}


def emblem(cls: str, size: int) -> str:
    return (
        f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
        f'aria-hidden="true" focusable="false" data-nuclide-brand="16curve-caustic" '
        f'xmlns="http://www.w3.org/2000/svg">{EMBLEM_PATHS}</svg>'
    )


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}{icon}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False) -> str:
    cls = "card card-featured" if featured else "card"
    return f'<div class="{cls}"><h3>{title}</h3><p>{body}</p>{extra}</div>'


def band(label: str, heading: str, desc: str, inner: str, hid: str) -> str:
    d = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (
        f'<section class="band" id="sec-{hid}" aria-labelledby="{hid}">'
        f'<div class="band-head"><p class="band-label">{label}</p><h2 id="{hid}">{heading}</h2>{d}</div>'
        f'{inner}</section>'
    )


def hero(eyebrow: str, h1: str, sub: str, ctas: str = "", stage_html: str = "") -> str:
    row = f'<div class="cta-row">{ctas}</div>' if ctas else ""
    inner = (
        f'<div class="hero-split"><div class="hero-copy"><p class="eyebrow">{eyebrow}</p>'
        f'<h1>{h1}</h1><p class="hero-sub">{sub}</p>{row}</div>{stage_html}</div>'
        if stage_html
        else f'<p class="eyebrow">{eyebrow}</p><h1>{h1}</h1><p class="hero-sub">{sub}</p>{row}'
    )
    return f'<section class="hero"><div class="hero-frame"><div class="hero-frame-main">{inner}</div></div></section>'


def render_tier_card(tier: dict[str, object], stripe_links: dict[str, str], worker_url: str) -> str:
    tid = str(tier["id"])
    is_dark = bool(tier.get("dark"))
    is_featured = bool(tier.get("featured"))
    card_cls = "card product-card card-featured-dark" if is_dark else ("card product-card card-featured" if is_featured else "card product-card")
    badge_cls = "tier-badge" if is_dark else ("tier-badge tier-badge-accent" if is_featured else "tier-badge")
    bullets = "".join(f"<li>{CHECK}<span>{esc(b)}</span></li>" for b in tier["bullets"])  # type: ignore[index]
    direct_link = str(stripe_links.get(tid, "") or "").strip()
    has_live = direct_link.startswith("https://") or worker_url.startswith("https://")
    primary_lbl = str(tier["stripe_cta_label"] if has_live else tier["cta_label"])
    primary_cls = "btn btn-on-dark" if is_dark else "btn btn-primary"
    secondary_cls = "btn btn-on-dark-outline" if is_dark else "btn btn-secondary"
    return (
        f'<div class="{card_cls}" id="tier-{esc(tid)}" data-tier-card="{esc(tid)}">'
        f'<div class="product-top"><span class="{badge_cls}">{esc(str(tier["badge"]))}</span>'
        f'<span class="platform-pill">{esc(str(tier["platform"]))}</span></div>'
        f'<h3>{esc(str(tier["title"]))}</h3>'
        f'<div class="price-line"><span class="price-num">{esc(str(tier["price_display"]))}</span>'
        f'<span class="price-unit">{esc(str(tier["unit"]))}</span></div>'
        f'<p class="price-note">{esc(str(tier["note"]))}</p>'
        f'<p class="why-hook">{esc(str(tier["hook"]))}</p>'
        f'<ul class="feature-list">{bullets}</ul>'
        f'<div class="card-foot">'
        f'<button type="button" class="{primary_cls}" data-checkout-sku="{esc(tid)}">{esc(primary_lbl)} {ARROW}</button>'
        f'<button type="button" class="{secondary_cls}" data-select-tier="{esc(tid)}">{esc(str(tier["secondary_label"]))}</button>'
        f'</div></div>'
    )


def render_home_price_card(ctx: Ctx) -> str:
    return (
        '<aside class="store-spec-card" aria-label="Plans at a glance">'
        '<div class="store-spec-head"><strong>Plans</strong><span>Pricing</span></div>'
        '<ul class="store-spec-list">'
        '<li><span class="store-spec-k">Pro (1 Seat)</span><span class="store-spec-v">$299 one-time</span></li>'
        '<li><span class="store-spec-k">Team / Lab (5 Seats)</span><span class="store-spec-v">$1,995 / year</span></li>'
        '<li><span class="store-spec-k">Enterprise (25 Seats)</span><span class="store-spec-v">$6,000 / year</span></li>'
        '<li><span class="store-spec-k">On-Site Setup</span><span class="store-spec-v">$5,000 - $15,000</span></li>'
        '</ul>'
        '<div class="store-spec-foot">'
        '<span>Runs locally on your machine</span>'
        f'<a class="btn-inline-sm" href="{ctx.page("ablation")}"{ctx.internal_attrs()}>Compare Plans</a>'
        '</div></aside>'
    )


def body_home(ctx: Ctx) -> str:
    out = [hero(
        "Local-First AI &amp; Security Software",
        "Keep sensitive work on your own machines.",
        "Nuclide Workbench gives security teams local analysis tools and gives research labs private local AI with controlled redaction before using external AI.",
        btn(ctx, "ablation", "See Pricing", "btn-primary")
        + btn(ctx, "zoe", "Zoe for Labs", "btn-secondary"),
        stage_html=render_home_price_card(ctx),
    )]

    products = '<div class="grid-2">' + "".join([
        card("Nuclide Workbench",
             "Binary analysis, AI tool firewall, agent forensics, encryption auditing, and private lab workspaces in one local package. Starts at $299.",
             f'<div class="card-foot">{btn(ctx, "ablation", "View Pricing & Buy", "btn-primary")}</div>',
             featured=True),
        card("Zoe for Research Labs",
             "Let every scientist in the lab use local AI without handing unpublished research to Anthropic, Google, or OpenAI. Redact sensitive terms before sharing anything outside.",
             f'<div class="card-foot">{btn(ctx, "zoe", "Try Lab Redaction Demo", "btn-secondary")}</div>',
             featured=True),
    ]) + "</div>"
    out.append(band("Products", "What we build.", "", products, "home-products"))

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">' + "".join(
        f'<div class="proof-card {"proof-card-crit" if crit else "proof-card-high"}">'
        f'<div class="proof-kicker"><span>{cve}</span><span class="{"cvss-pill cvss-crit" if crit else "cvss-pill"}">{sev}</span></div>'
        f'<p class="proof-title">{product}</p><p class="proof-meta">{what}</p></div>'
        for cve, sev, crit, product, what in CVES
    ) + "</div>"
    out.append(band(
        "Track Record",
        "Adopted internally by Cisco PSIRT.",
        "Six security vulnerabilities found with our tools and coordinated with Cisco PSIRT.",
        proofs,
        "home-trust",
    ))
    return "\n".join(out)


def body_store(ctx: Ctx) -> str:
    cfg = load_checkout_config()
    stripe_url = str(cfg.get("stripe_payment_link", "") or "").strip()
    worker_url = str(cfg.get("checkout_worker_url", "") or "").strip()
    sales_email = str(cfg.get("sales_email", CONTACT) or CONTACT).strip()
    raw_links = cfg.get("stripe_links", {})
    stripe_links = {k: str(v or "").strip() for k, v in raw_links.items()} if isinstance(raw_links, dict) else {}
    stripe_links_json = json.dumps(stripe_links, separators=(",", ":"))
    has_online = any(v.startswith("https://") for v in stripe_links.values()) or worker_url.startswith("https://")
    mode_note = (
        "Opens Stripe Checkout for immediate card payment."
        if has_online
        else f"Opens a pre-filled order email to {esc(sales_email)} for Stripe invoice or Net-30 billing."
    )

    out = [hero(
        "Nuclide Workbench",
        "Buy once for yourself, or license your team.",
        "Every plan includes all six local tools with no tracking or cloud lock-in.",
        '<a class="btn btn-primary" href="#sec-store-pricing">Choose a Plan ' + ARROW + "</a>"
        + '<a class="btn btn-secondary" href="#ablation-store-checkout">Request Invoice</a>',
    )]

    pricing_cards = '<div class="grid-3 pricing-ladder">' + "".join(
        render_tier_card(tier, stripe_links, worker_url) for tier in WORKBENCH_TIERS
    ) + "</div>"
    out.append(band("Pricing", "Plans.", "", pricing_cards, "store-pricing"))

    mod_cards = '<div class="grid-2">' + "".join(
        f'<div class="card"><span class="tier-badge">TOOL {num}</span><h3>{title}</h3><p>{desc}</p></div>'
        for num, title, desc in WORKBENCH_MODULES
    ) + "</div>"
    out.append(band("Included in Every Plan", "Six tools in one package.", "", mod_cards, "store-modules"))

    sprint_link = stripe_links.get("audit-sprint", "")
    sprint_live = sprint_link.startswith("https://") or worker_url.startswith("https://")
    sprint_cta = "Pay $5,000 Deposit" if sprint_live else "Book Setup Sprint ($5,000 Deposit)"
    sprint_card = (
        '<div class="card product-card card-featured" id="tier-audit-sprint" data-tier-card="audit-sprint">'
        '<div class="product-top"><span class="tier-badge tier-badge-accent">HANDS-ON SETUP</span><span class="platform-pill">1-2 Weeks</span></div>'
        '<h3>On-Site Setup Sprint</h3>'
        '<div class="price-line"><span class="price-num">$5,000 - $15,000</span><span class="price-unit">fixed scope</span></div>'
        '<p class="why-hook">Direct installation for security teams or research labs moving sensitive AI work onto local hardware.</p>'
        '<ul class="feature-list">'
        f'<li>{CHECK}<span>Install Nuclide Workbench and local AI models on your machines.</span></li>'
        f'<li>{CHECK}<span>Configure custom redaction wordlists for your lab or security workflow.</span></li>'
        f'<li>{CHECK}<span>Hands-on training and full handoff for your team.</span></li>'
        '</ul>'
        '<div class="card-foot">'
        f'<button type="button" class="btn btn-primary" data-checkout-sku="audit-sprint">{esc(sprint_cta)} {ARROW}</button>'
        '<button type="button" class="btn btn-secondary" data-select-tier="audit-sprint">Request Quote</button>'
        '</div></div>'
    )
    out.append(band("Direct Setup", "Hands-on installation.", "", sprint_card, "store-sprint"))

    tier_chips_html = "".join([
        '<button type="button" class="cart-chip is-active" data-tier-toggle="workbench-pro" aria-pressed="true"><span>Pro (1 Seat)</span><span class="cart-chip-price">$299</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="workbench-team" aria-pressed="false"><span>Team / Lab (5 Seats)</span><span class="cart-chip-price">$1,995/yr</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="workbench-enterprise" aria-pressed="false"><span>Enterprise (25 Seats)</span><span class="cart-chip-price">$6,000/yr</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="audit-sprint" aria-pressed="false"><span>Setup Sprint (Deposit)</span><span class="cart-chip-price">$5,000</span></button>',
    ])

    checkout_html = f"""<div id="ablation-store-checkout" class="checkout-panel" data-stripe-url="{esc(stripe_url)}" data-worker-url="{esc(worker_url)}" data-stripe-links="{esc(stripe_links_json)}" data-sales-email="{esc(sales_email)}">
  <div>
    <h3>Order or Request Invoice</h3>
    <div class="field-group">
      <span class="field-label">1. Plan</span>
      <div class="cart-chip-grid" role="group" aria-label="Select plan">{tier_chips_html}</div>
    </div>
    <div class="field-group">
      <label class="field-label" for="buyer-email">2. Work Email</label>
      <input id="buyer-email" class="text-input" type="email" placeholder="you@company.com" autocomplete="email">
    </div>
    <div class="field-group">
      <label class="field-label" for="buyer-org">3. Company or Lab Name (Optional)</label>
      <input id="buyer-org" class="text-input" type="text" placeholder="Team or Research Lab">
    </div>
    <div class="field-group mb-0">
      <label class="field-label" for="buyer-github">4. PO Number or Notes (Optional)</label>
      <input id="buyer-github" class="text-input" type="text" placeholder="Optional PO number or OS">
    </div>
  </div>
  <div class="quote-summary" aria-label="Order summary">
    <div class="summary-row"><span>Plan</span><strong id="summary-product">Nuclide Workbench Pro</strong></div>
    <div class="summary-row"><span>Includes</span><strong id="summary-scope">1 seat · All 6 tools + Zoe extras</strong></div>
    <div class="summary-total"><span id="summary-total-label">One-Time Total</span><span id="summary-total-amount" class="total-amount">$299 USD</span></div>
    <button type="button" id="btn-buy-ablation" class="btn btn-primary">Buy Pro &middot; $299 {ARROW}</button>
    <button type="button" id="btn-copy-ablation-quote" class="btn btn-secondary">Copy $299 Quote / PO</button>
    <p class="proof-meta">{mode_note}</p>
    <div id="store-checkout-status" class="copy-feedback" role="status" aria-live="polite"></div>
  </div>
</div>"""
    out.append(band("Checkout", "Buy online or request a Net-30 invoice.", "", checkout_html, "store-checkout"))
    return "\n".join(out)


def body_zoe_labs(ctx: Ctx) -> str:
    out = [hero(
        "Zoe for Research Labs",
        "Use AI in your lab without uploading unpublished research.",
        "Give every person in the lab a private local AI workspace powered by Zoe and the 9 Sisters. Keep raw data on lab hardware, and redact sensitive terms locally before sharing only selected parts with external AI.",
        '<a class="btn btn-primary" href="#sec-zoe-lab-vault">Try Redaction Demo ' + ARROW + "</a>"
        + btn(ctx, "ablation", "Lab Pricing ($1,995/yr)", "btn-secondary"),
    )]

    steps = '<div class="grid-3">' + "".join([
        card("1. Private Workspace Per Person",
             "Every scientist works locally with Zoe and 9 specialized helpers covering sequences, 3D imaging, math, optics, privacy checks, figures, and local notes. Nothing uploads silently."),
        card("2. Share Only With Chosen Teammates",
             "Combine selected summaries into a shared lab meeting view when collaborating, then split back to private notebooks with no data bleed."),
        card("3. Redact Before Using External AI",
             "Need Anthropic, Google, or OpenAI to fix a script or edit a paragraph? Redact sequences, compound IDs, sample IDs, file paths, and custom lab names locally first, copy only the clean prompt, then swap your real names back locally."),
    ]) + "</div>"

    lab_demo_html = """<div id="lab-handoff-demo" class="lab-demo-panel" aria-label="Interactive Lab Redaction Demo">
  <span class="tier-badge tier-badge-accent">LIVE DEMO &middot; RUNS LOCALLY IN YOUR BROWSER</span>
  <h3>Test Local Redaction &amp; Re-Hydration</h3>
  <p class="band-desc mb-20">Edit the protected words or draft text on the left. Nothing leaves your computer.</p>
  <div class="lab-demo-grid">
    <div>
      <div class="field-group">
        <label class="field-label" for="lab-protected-terms">Lab Protected Words (comma-separated)</label>
        <input id="lab-protected-terms" class="text-input" type="text" value="GENE-NOVEL-42, Assay-X7">
      </div>
      <div class="field-group">
        <label class="field-label" for="lab-draft-input">Your Raw Draft (stays on your machine)</label>
        <textarea id="lab-draft-input" class="lab-textarea" rows="5">Fix our Python chart script for GENE-NOVEL-42 in Assay-X7.
Data file: /home/researcher/bench/plate7_assay.csv (IRB-2026-0412).
Compound CMPD-8841 tested on &gt;seq_target_01 ACGTACGTACGTACGTACGTAGG.</textarea>
      </div>
      <div class="cta-row">
        <button type="button" id="lab-scan-btn" class="btn btn-primary">Redact Locally</button>
        <button type="button" id="lab-sample-btn" class="btn btn-secondary">Reset Sample</button>
      </div>
    </div>
    <div>
      <span class="field-label">Clean Version (safe to paste into external AI)</span>
      <pre id="lab-sanitized-output" class="lab-output-box"></pre>
      <div id="lab-redaction-stats" class="lab-stat-row" aria-live="polite"></div>
      <div class="cta-row">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted Prompt</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Real Names Locally</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden">
        <span class="field-label">Restored Reply (tokens swapped back locally)</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    out.append(band("How It Works", "Local-first by default. External AI only when you approve.", "", steps + lab_demo_html, "zoe-lab-vault"))

    cta_cards = '<div class="grid-3">' + "".join([
        card("Individual Pro ($299)", "1 researcher seat, one-time payment.", f'<div class="card-foot">{btn(ctx, "ablation", "Buy Pro", "btn-secondary")}</div>'),
        card("Research Lab Team ($1,995/yr)", "5 isolated researcher seats + audit logs.", f'<div class="card-foot">{btn(ctx, "ablation", "Order Team", "btn-primary")}</div>', featured=True),
        card("Institute Site ($6,000/yr)", "25 on-prem seats + custom redaction lists + Net-30 PO.", f'<div class="card-foot">{btn(ctx, "ablation", "Order Site", "btn-secondary")}</div>'),
    ]) + "</div>"
    out.append(band("Lab Licensing", "Bring Zoe to your lab.", "", cta_cards, "zoe-lab-pricing"))
    return "\n".join(out)


def body_about(ctx: Ctx) -> str:
    out = [hero(
        "About",
        "Private AI and security software.",
        "Founded by Nicholas Michael Kloster. We build practical local-first tools for security engineers and independent research labs.",
        btn(ctx, "ablation", "See Pricing", "btn-primary")
        + f'<a class="btn btn-secondary" href="mailto:{CONTACT}">Email Sales</a>',
    )]

    cards = '<div class="grid-3">' + "".join([
        card("Security Track Record",
             "Reported 6 vulnerabilities to Cisco PSIRT (including Critical flaws), followed by internal adoption by Cisco PSIRT."),
        card("Direct Sales &amp; Invoices",
             f'Questions, Net-30 purchase orders, and on-site lab setup requests: <a href="mailto:{CONTACT}">{CONTACT}</a>.'),
        card("Clear Boundaries",
             "Advisory software only. Not medical, clinical, or legal advice. Biological models require independent lab validation."),
    ]) + "</div>"
    out.append(band("Company", "Straightforward software, direct support.", "", cards, "about-info"))
    return "\n".join(out)


BODIES = {
    "home": body_home,
    "ablation": body_store,
    "store": body_store,
    "pricing": body_store,
    "download": body_store,
    "projects": body_store,
    "zoe": body_zoe_labs,
    "research": body_zoe_labs,
    "about": body_about,
    "capabilities": body_about,
    "evidence": body_about,
}


def header(ctx: Ctx, active_nav: str) -> str:
    links = []
    for nav_slug, label in NAV_ITEMS:
        cur = ' aria-current="page"' if nav_slug == active_nav else ""
        links.append(f'      <a href="{ctx.page(nav_slug)}"{cur}{ctx.internal_attrs()}>{label}</a>')
    return (
        '<header class="site-header">\n  <div class="header-inner">\n'
        f'    <a class="brand-mark" href="{ctx.page("home")}"{ctx.internal_attrs()}>{emblem("brand-emblem", 30)}'
        '<span>Nuclide Research</span></a>\n'
        '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + '\n    </nav>\n  </div>\n'
        '</header>'
    )


def footer(ctx: Ctx) -> str:
    links = "".join(f'<a href="{ctx.page(s)}"{ctx.internal_attrs()}>{l}</a>' for s, l in NAV_ITEMS if s != "home")
    return (
        '<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
        f'      <div class="footer-brand">{emblem("footer-emblem", 28)}<a class="footer-mail" href="mailto:{CONTACT}">{CONTACT}</a></div>\n'
        f'      <div class="footer-links">{links}</div>\n    </div>\n'
        '    <p class="legal-note">&copy; 2026 Nuclide Research. Advisory software only; not medical, legal, or clinical advice.</p>\n  </div>\n</footer>'
    )


def head_common(title: str, desc: str, csp: str) -> str:
    return (
        '  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '  <meta name="color-scheme" content="light">\n  <meta name="theme-color" content="#FFFFFF">\n'
        f'  <meta http-equiv="Content-Security-Policy" content="{csp}">\n'
        f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
        f'  <meta name="description" content="{esc(desc)}">\n  <title>{esc(title)}</title>\n'
    )


def safe_inline_script(js: str) -> str:
    return re.sub(r"</(script)", r"<\/\1", js, flags=re.I)


def render_repo_page(slug: str, path: str, active_nav: str, title: str, desc: str) -> str:
    depth = path.count("/")
    ctx = Ctx("repo", depth)
    up = "../" * depth
    canon = f"https://nuclide-research.com/{'' if slug == 'home' else slug + '/'}"
    head = (
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n'
        + head_common(title, desc, REPO_CSP)
        + f'  <link rel="canonical" href="{canon}">\n'
        + '  <meta property="og:site_name" content="Nuclide Research">\n  <meta property="og:type" content="website">\n'
        + f'  <meta property="og:title" content="{esc(title)}">\n  <meta property="og:description" content="{esc(desc)}">\n'
        + f'  <meta property="og:url" content="{canon}">\n'
        + '  <meta property="og:image" content="https://nuclide-research.com/og-image-1200x630.png">\n'
        + f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n  <link rel="icon" type="image/png" sizes="32x32" href="{up}favicon-32x32.png">\n'
        + f'  <link rel="icon" type="image/png" sizes="16x16" href="{up}favicon-16x16.png">\n  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
        + f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n  <link rel="manifest" href="{up}site.webmanifest">\n'
        + f'  <link rel="stylesheet" href="{up}luxury.css">\n'
        + f'  <script src="{up}assets/nuclide-app.js" defer></script>\n</head>\n'
    )
    return (
        head
        + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n'
        + header(ctx, active_nav)
        + '\n  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v43">\n'
        + BODIES[slug](ctx)
        + "\n  </main>\n"
        + footer(ctx)
        + "\n</body>\n</html>\n"
    )


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};:,>])\s*", r"\1", css)
    return css.replace("background:#FFFFFF;", "background: #FFFFFF;").strip()


def compact_js_for_embed(js: str) -> str:
    out_lines = []
    for ln in js.splitlines():
        s = ln.strip()
        if not s or s.startswith("//"):
            continue
        out_lines.append(s)
    return safe_inline_script("\n".join(out_lines))


def render_embed(slug: str, active_nav: str, title: str, desc: str, css: str, app_js: str, with_nav: bool) -> str:
    ctx = Ctx("embed", 0)
    nav = header(ctx, active_nav) + "\n" if with_nav else ""
    foot = footer(ctx)
    canon = f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
    return (
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n'
        + head_common(title, desc, EMBED_CSP)
        + f'  <link rel="canonical" href="{canon}">\n'
        + f"  <style>{css}</style>\n</head>\n<body>\n{nav}"
        + '  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v43">\n'
        + BODIES[slug](ctx)
        + f"\n  </main>\n{foot}\n  <script>{safe_inline_script(app_js)}</script>\n</body>\n</html>\n"
    )


def write_sitemap(today: str) -> None:
    primary_slugs = ["home", "ablation", "zoe", "about"]
    urls = []
    for slug in primary_slugs:
        loc = "https://nuclide-research.com/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug in {"home", "ablation", "zoe"} else "0.85"
        urls.append(
            f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
            f"    <changefreq>weekly</changefreq>\n    <priority>{pri}</priority>\n  </url>"
        )
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n",
        encoding="utf-8",
    )


def build_portals(portals: Path) -> list[Path]:
    css = minify_css((REPO_ROOT / "luxury.css").read_text(encoding="utf-8"))
    app_js = compact_js_for_embed((REPO_ROOT / "assets" / "nuclide-app.js").read_text(encoding="utf-8"))
    written: list[Path] = []
    for sub, nav in (("pages", True), ("google-sites-fullpage", False)):
        (portals / sub).mkdir(parents=True, exist_ok=True)
        for slug, _p, active_nav, title, desc in PAGES:
            fp = portals / sub / f"{slug}.html"
            fp.write_text(render_embed(slug, active_nav, title, desc, css, app_js, nav), encoding="utf-8")
            written.append(fp)
    return written


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--repo-only", action="store_true", help="only write repository pages")
    ap.add_argument("--portals", type=Path, default=DEFAULT_PORTALS, help="Google Sites embed output directory")
    args = ap.parse_args()
    today = datetime.date.today().isoformat()

    for slug, path, active_nav, title, desc in PAGES:
        out = REPO_ROOT / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_repo_page(slug, path, active_nav, title, desc), encoding="utf-8")
        print(f"repo  {path}")
    write_sitemap(today)
    print("repo  sitemap.xml")
    if not args.repo_only:
        for fp in build_portals(args.portals):
            print(f"embed {fp} ({fp.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
