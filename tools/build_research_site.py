#!/usr/bin/env python3
"""Build the v48 commercial website and Google Sites Full-Page Embeds.

Pure Python 3 standard library. Nuclide emblem, 26 product images across Home, Features,
Pricing, and Zoe for Labs, live Stripe Checkout, click-to-zoom lightbox, and local redaction demo.
"""

from __future__ import annotations

import argparse
import base64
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
    ("projects", "Features"),
    ("ablation", "Pricing"),
    ("zoe", "Zoe for Labs"),
    ("about", "About"),
]

PAGES = [
    ("home", "index.html", "home",
     "Nuclide Research",
     "Nuclide Workbench: side-by-side Security Operating System combining GEM OS, Zoe (91.26% lower cloud AI token spend), ABLATION, CEROTTO, KEVLAR, and BYO-AI."),
    ("projects", "projects/index.html", "projects",
     "Features",
     "Nuclide Workbench side-by-side Security OS: GEM OS isolation plane, Zoe local AI, ABLATION binary explorer, KEVLAR MCP firewall, CEROTTO forensics, CryptoGate, and BYO-AI."),
    ("ablation", "ablation/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench Security OS pricing: $299 Pro, $1,995/yr Team / Lab (5 seats), $6,000/yr Enterprise (25 seats)."),
    ("store", "store/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench Security OS pricing: $299 Pro, $1,995/yr Team / Lab, $6,000/yr Enterprise."),
    ("pricing", "pricing/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench Security OS pricing: $299 Pro, $1,995/yr Team / Lab, $6,000/yr Enterprise."),
    ("download", "download/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench Security OS plans and ordering."),
    ("zoe", "zoe/index.html", "zoe",
     "Zoe for Labs",
     "Run AI locally across your lab and redact sensitive terms before sharing anything with external AI."),
    ("research", "research/index.html", "zoe",
     "Zoe for Labs",
     "Run AI locally across your lab and redact sensitive terms before sharing anything with external AI."),
    ("about", "about/index.html", "about",
     "About",
     "Nuclide Research contact and track record."),
    ("capabilities", "capabilities/index.html", "about",
     "Technical Case Studies · Nuclide Research",
     "Four flagship cyber-physical reverse-engineering case studies across SCADA and PLC, 0x8765 wire forensics, ZynqMP AXI/UIO and Wupper PCIe DMA, and 4-SLR Versal ACAP silicon."),
    ("evidence", "evidence/index.html", "about",
     "Technical Case Studies · Nuclide Research",
     "Four flagship cyber-physical reverse-engineering case studies across SCADA and PLC, 0x8765 wire forensics, ZynqMP AXI/UIO and Wupper PCIe DMA, and 4-SLR Versal ACAP silicon."),
]

MONO_NON_AFFILIATION_NOTICE = (
    "Independent reverse-engineering validation performed on publicly archived open detector "
    "and accelerator artifacts; not affiliated with, sponsored by, or endorsed by CERN."
)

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

MARK_16CURVE_LIGHT_INNER = (
    '<g stroke-width="8.8">'
    '<ellipse cx="500" cy="500" rx="460.00" ry="170.00" stroke="#0E1012"/>'
    '<ellipse cx="500" cy="500" rx="440.67" ry="189.33" stroke="#12181E"/>'
    '<ellipse cx="500" cy="500" rx="421.33" ry="208.67" stroke="#15212A"/>'
    '<ellipse cx="500" cy="500" rx="402.00" ry="228.00" stroke="#182A36"/>'
    '<ellipse cx="500" cy="500" rx="382.67" ry="247.33" stroke="#1B3342"/>'
    '<ellipse cx="500" cy="500" rx="363.33" ry="266.67" stroke="#1E3C4E"/>'
    '<ellipse cx="500" cy="500" rx="344.00" ry="286.00" stroke="#21465A"/>'
    '<ellipse cx="500" cy="500" rx="324.67" ry="305.33" stroke="#245066"/>'
    '<ellipse cx="500" cy="500" rx="305.33" ry="324.67" stroke="#275A72"/>'
    '<ellipse cx="500" cy="500" rx="286.00" ry="344.00" stroke="#2B647C"/>'
    '<ellipse cx="500" cy="500" rx="266.67" ry="363.33" stroke="#2E6E86"/>'
    '<ellipse cx="500" cy="500" rx="247.33" ry="382.67" stroke="#367992"/>'
    '<ellipse cx="500" cy="500" rx="228.00" ry="402.00" stroke="#40859F"/>'
    '<ellipse cx="500" cy="500" rx="208.67" ry="421.33" stroke="#4991AC"/>'
    '<ellipse cx="500" cy="500" rx="189.33" ry="440.67" stroke="#53A4C2"/>'
    '<ellipse cx="500" cy="500" rx="170.00" ry="460.00" stroke="#2E6E86"/>'
    '</g>'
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
        "title": "Pro",
        "price_display": "$299",
        "unit": "one-time",
        "note": "1 year of updates included",
        "hook": "Complete Side-by-Side Security OS and Nuclide Workbench for one engineer or researcher.",
        "dark": False,
        "featured": True,
        "cta_label": "Buy Pro · $299",
        "stripe_cta_label": "Checkout · $299",
        "secondary_label": "Configure Order",
        "bullets": [
            "Side-by-side Security OS: GEM OS (UEFI/KVM + shared-memory airlock), ABLATION, KEVLAR, CEROTTO, CryptoGate, and Private Lab Vault.",
            "Zoe local AI intelligence cuts paid cloud AI token usage by 91.26% and works alongside any BYO AI (Claude, OpenAI, Gemini, Codex, Bedrock, Ollama).",
            "Runs locally beside Linux, macOS, and Windows.",
            "1 seat.",
        ],
    },
    {
        "id": "workbench-team",
        "badge": "MOST POPULAR",
        "platform": "5 Seats",
        "title": "Team / Lab",
        "price_display": "$1,995",
        "unit": "/ year",
        "note": "Security team or 5-person lab",
        "hook": "5 seats with Side-by-Side Security OS, isolated lab workspaces, redaction logs, and CI checks.",
        "dark": True,
        "featured": True,
        "cta_label": "Buy Team · $1,995/yr",
        "stripe_cta_label": "Subscribe · $1,995/yr",
        "secondary_label": "Request Quote",
        "bullets": [
            "5 seats for the full Side-by-Side Security OS (GEM OS, ABLATION, KEVLAR, CEROTTO, CryptoGate, Zoe).",
            "5 isolated Zoe Lab Vault workspaces with local redaction and 91.26% lower cloud token usage.",
            "Automated security, MCP firewall, and encryption scans in CI.",
            "Priority email support.",
        ],
    },
    {
        "id": "workbench-enterprise",
        "badge": "SITE LICENSE",
        "platform": "25 Seats",
        "title": "Enterprise",
        "price_display": "$6,000",
        "unit": "/ year",
        "note": "Net-30 invoice or card",
        "hook": "25 on-premises Security OS seats with custom redaction lists, KEVLAR policy packs, and direct onboarding.",
        "dark": False,
        "featured": False,
        "cta_label": "Order Enterprise · $6,000/yr",
        "stripe_cta_label": "Subscribe · $6,000/yr",
        "secondary_label": "Net-30 Quote",
        "bullets": [
            "25 seats (expandable) for organizations and research institutes running Side-by-Side Security OS on-premises.",
            "Custom redaction wordlists, KEVLAR MCP policy packs, and file-format support.",
            "Direct onboarding and vendor security docs.",
            "Net-30 PO, invoice, wire, or card.",
        ],
    },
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


def load_shot_data_uri(filename: str) -> str:
    raw = (REPO_ROOT / "assets" / "screenshots" / filename).read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:image/webp;base64,{b64}"


def emblem(cls: str, size: int) -> str:
    return (
        f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
        f'aria-hidden="true" focusable="false" data-nuclide-brand="16curve-caustic" '
        f'xmlns="http://www.w3.org/2000/svg">{EMBLEM_PATHS}</svg>'
    )


def emblem_light(cls: str, size: int) -> str:
    return (
        f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
        f'role="img" aria-label="Nuclide emblem" data-nuclide-brand="16curve-caustic" '
        f'xmlns="http://www.w3.org/2000/svg"><title>Nuclide</title>{MARK_16CURVE_LIGHT_INNER}</svg>'
    )


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}{icon}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False) -> str:
    cls = "card card-featured" if featured else "card"
    return f'<div class="{cls}"><h3>{title}</h3><p>{body}</p>{extra}</div>'


def band(heading: str, desc: str, inner: str, hid: str) -> str:
    d = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (
        f'<section class="band" id="sec-{hid}" aria-labelledby="{hid}">'
        f'<div class="band-head"><h2 id="{hid}">{heading}</h2>{d}</div>'
        f'{inner}</section>'
    )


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


def shot_card(src: str, width: int, height: int, alt: str, title: str, desc: str, cat: str = "") -> str:
    cat_attr = f' data-shot-cat="{esc(cat)}"' if cat else ""
    return (
        f'<div class="shot-card"{cat_attr}>'
        f'<div class="app-shot-frame"><img src="{src}" width="{width}" height="{height}" alt="{esc(alt)}"></div>'
        f'<h3>{esc(title)}</h3>'
        f'<p>{esc(desc)}</p>'
        '</div>'
    )


def render_security_os_cards() -> str:
    return '<div class="grid-3">' + "".join([
        card(
            "GEM OS · Side-by-Side Isolation",
            "Bootable UEFI/KVM security workspace running beside your host OS over an audited 4 MB shared-memory airlock, paired with native host GEM OS and Frontier OS.",
            featured=True,
        ),
        card(
            "Zoe Intelligence · 91.26% Lower Token Spend",
            "Handles routine binary and forensic reasoning locally at zero cloud cost, forwarding only the minimal ambiguous slice to your chosen AI.",
            featured=True,
        ),
        card(
            "ABLATION + GEM · Unified Workbench",
            "39-ISA + container parity reverse engineering tree (including OpenVMS EIHD/IHD/PCSI/BACKUP and DEC VAX; Sequent DYNIX/ptx .Z/cpio/COFF; IBM 4690 / FlexOS .286/.DAT/.386; IBM POWER UI3/LID/STB/pSeries and IBM Z IBMSecEx P-521; Windows NT Alpha PE32 0x0184; Tandem NonStop PAK + Code 100/700 MIPS32-BE ELF across 2.85M words; PCI/PnP Option ROMs and x86-16 reset-vector ROMs; structural AIX BFF 60011/60012 Huffman across 113/113 VIOS packages; Apple XAR .pkg with nested CPIO; and z/OS multi-CSECT S/390 OMF static link-editing), Spatial IR/VDI views, Zoe terminal, live voice and camera tab, and Security OS control plane in one native window.",
        ),
        card(
            "CEROTTO + GEM · Forensic Flight Recorder",
            "C11 SQLite case ledger linking AI tool calls, Linux audit logs, encrypted vault sensors, and SHA-256 origin verification into one replayable timeline.",
        ),
        card(
            "KEVLAR · Zero-Trust MCP Firewall",
            "Fail-closed Content Disarm &amp; Reconstruction and egress DLP proxy sitting between Zoe or any BYO AI and every downstream MCP tool server.",
        ),
        card(
            "Bring Your Own AI · BYO-AI Ready",
            "Connect Claude, OpenAI, Gemini, Codex, Bedrock, Antigravity, or local Ollama behind KEVLAR protection and Zoe local token partitioning.",
        ),
    ]) + "</div>"


def body_home(ctx: Ctx) -> str:
    shot_triage = load_shot_data_uri("workbench-binary-triage.webp")
    shot_ring = load_shot_data_uri("workbench-binary-explorer.webp")
    shot_tree = load_shot_data_uri("workbench-binary-treemap.webp")
    shot_fw_crit = load_shot_data_uri("workbench-firewall-critical.webp")
    shot_dfir = load_shot_data_uri("workbench-forensics.webp")
    shot_crypto = load_shot_data_uri("workbench-crypto.webp")
    shot_lab = load_shot_data_uri("workbench-lab-vault.webp")
    shot_cli_re = load_shot_data_uri("cli-security-triage.webp")
    shot_3d = load_shot_data_uri("dorothy-3d-tissue.webp")
    shot_zoe_desk = load_shot_data_uri("zoe-desktop-home.webp")
    shot_zoe_mob = load_shot_data_uri("zoe-mobile-showcase.webp")

    top = (
        '<section class="page-top">'
        '<div class="home-top-row">'
        '<div class="home-top-copy">'
        '<h1>Nuclide Workbench</h1>'
        '<p>Side-by-side Security Operating System and private local AI workbench: GEM OS, Zoe (91.26% lower cloud token spend), ABLATION, CEROTTO forensics, and KEVLAR tool firewall on your own hardware.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Pricing", "btn-primary")}{btn(ctx, "projects", "Features", "btn-secondary")}{btn(ctx, "zoe", "Zoe for Labs", "btn-secondary")}</div>'
        '</div>'
        f'<div class="home-emblem-wrap">{emblem_light("home-emblem-svg", 196)}</div>'
        '</div>'
        f'<div class="app-shot-frame"><img src="{shot_triage}" width="920" height="589" alt="Nuclide Workbench v1.1.0 desktop app running read-only binary static triage"></div>'
        '</section>'
    )

    shots_grid = '<div class="grid-2">' + "".join([
        shot_card(
            shot_ring, 760, 396,
            "ABLATION desktop ring graph showing binary and codebase structure",
            "Binary Explorer: Ring Map (ABLATION)",
            "Interactive ring map for navigating firmware and codebases locally.",
        ),
        shot_card(
            shot_tree, 760, 396,
            "ABLATION desktop treemap showing repository modules and review status",
            "Binary Explorer: Treemap (ABLATION)",
            "Subtree treemap showing module layout and review status across a project.",
        ),
        shot_card(
            shot_fw_crit, 700, 448,
            "KEVLAR MCP Firewall flagging critical shell wrapper, root mount, and unpinned package calls",
            "AI Tool Firewall (KEVLAR)",
            "Catch hardcoded credentials, shell wrappers, broad filesystem mounts, and unpinned MCP tool calls.",
        ),
        shot_card(
            shot_dfir, 700, 448,
            "CEROTTO Forensic Case Ledger showing verified hash-chained investigation timeline",
            "Forensic Case Ledger (CEROTTO)",
            "Tamper-evident investigation timeline uniting binary triage, firewall audits, and notes.",
        ),
        shot_card(
            shot_crypto, 700, 448,
            "CryptoGate CNSA 2.0 Encryption Auditor flagging MD5 and legacy TLS with CBOM output",
            "Encryption Auditor (CryptoGate)",
            "Scan source code and TLS configs for weak ciphers, post-quantum gaps, CBOM, and SARIF.",
        ),
        shot_card(
            shot_lab, 860, 551,
            "Zoe Lab Vault redacting gene targets, compound IDs, and sequences locally before cloud AI",
            "Private Lab Vault (Zoe)",
            "Redact sequences, compound IDs, IRB codes, and paths locally before using external AI.",
        ),
    ]) + '</div>'

    extra_grid = '<div class="grid-2">' + "".join([
        shot_card(
            shot_cli_re, 700, 448,
            "Nuclide CLI running nuclide status across all 6 local engines and static binary triage",
            "Nuclide CLI",
            "Every desktop capability also ships as a scriptable local CLI for pipelines and terminal workflows.",
        ),
        shot_card(
            shot_3d, 640, 410,
            "Dorothy 3D Brain Observatory displaying 240,376-triangle ICBM152 cortex with synchronized MNI152 T1-MRI slices",
            "Dorothy 3D Brain Observatory",
            "Offline 3D brain explorer with synchronized MNI152 T1-MRI slices, deep nuclei X-ray, and neural circuits.",
        ),
        shot_card(
            shot_zoe_desk, 720, 462,
            "Zoe desktop application showing Dorothy 3D Brain and offline research tools",
            "Zoe Desktop",
            "Local desktop interface with the 3D Brain atlas, offline reference plates, and research Q&A.",
        ),
        shot_card(
            shot_zoe_mob, 720, 447,
            "Zoe mobile app on Google Pixel showing 3D brain, MNI152 MRI slices, Q&A, and video gallery",
            "Zoe Mobile (Android & iOS)",
            "3D cortex, MNI152 MRI slices, offline Q&A, and research videos on Android and iOS.",
        ),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "Explore All Features", "btn-primary")}{btn(ctx, "ablation", "Pricing", "btn-secondary")}</div>'

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">' + "".join(
        f'<div class="proof-card {"proof-card-crit" if crit else "proof-card-high"}">'
        f'<div class="proof-kicker"><span>{cve}</span><span class="{"cvss-pill cvss-crit" if crit else "cvss-pill"}">{sev}</span></div>'
        f'<p class="proof-title">{product}</p><p class="proof-meta">{what}</p></div>'
        for cve, sev, crit, product, what in CVES
    ) + "</div>"

    return "\n".join([
        top,
        band(
            "Side-by-Side Security Operating System",
            "Sits alongside your existing Linux, macOS, or Windows desktop. Combine Zoe with any AI you already use while keeping 91.26% of token usage local.",
            render_security_os_cards(),
            "home-security-os",
        ),
        band("Inside Nuclide Workbench", "One desktop app and CLI.", shots_grid, "home-shots"),
        band(
            "Cyber-Physical Reverse Engineering & Case Studies",
            "Pure-stdlib static verification from SCADA Windows PE heaps and S7-300 MC7 PLC bytecode down to ZynqMP AXI overlays, PCIe DMA drivers, and 4-SLR Versal stacked silicon.",
            render_case_study_overview_cards(ctx, show_explorer_cta=True),
            "home-case-studies",
        ),
        band("Command Line & Included Zoe Apps", "CLI, 3D Brain Observatory, desktop, and mobile apps included with your license.", extra_grid, "home-zoe-apps"),
        band("Cisco PSIRT Disclosures", "Six vulnerabilities reported and coordinated; adopted internally by Cisco PSIRT.", proofs, "home-trust"),
    ])


def body_screenshots(ctx: Ctx) -> str:
    shots = [
        ("workbench", "workbench-binary-triage.webp", 920, 589,
         "Nuclide Workbench Tab 1 inspecting ELF64 x86_64 binary headers and entropy",
         "Binary Static Triage (ELF64)",
         "Read-only ELF header, SHA-256, SHA-384, and entropy triage without executing the target."),
        ("workbench", "workbench-binary-pe.webp", 700, 448,
         "Nuclide Workbench Tab 1 inspecting Windows PE32+ executable headers",
         "Multi-Format Triage (Windows PE32+)",
         "Inspect ELF, Windows PE/PE32+ (including Windows NT Alpha 0x0184), Mach-O, OpenVMS EIHD/IHD, Sequent DYNIX/ptx COFF/.Z/cpio, IBM 4690 / FlexOS .286/.386/.DAT, IBM POWER UI3/STB/pSeries, IBM Z OMF/IBMSecEx, Tandem NonStop PAK/Code 700, structural AIX BFF, Apple XAR .pkg, PCI/PnP and x86-16 ROMs, WASM, and DEX binaries from one local tab."),
        ("workbench", "workbench-firewall.webp", 700, 448,
         "KEVLAR MCP Firewall auditing single-server npx MCP JSON configuration",
         "MCP Firewall: Unpinned Package Audit",
         "Flags unpinned npx/uvx commands and provides exact KEVLAR strict proxy wrap commands."),
        ("workbench", "workbench-firewall-critical.webp", 700, 448,
         "KEVLAR MCP Firewall flagging critical shell wrapper, root mount, and wildcard auto-approve",
         "MCP Firewall: Critical Multi-Server Audit",
         "Catches shell wrappers, 0.0.0.0 network binds, broad root mounts, and wildcard tool approvals."),
        ("workbench", "workbench-forensics.webp", 700, 448,
         "CEROTTO Forensic Case Ledger showing verified 4-entry SHA-384 hash chain",
         "Forensic Case Ledger (CEROTTO)",
         "Append-only SHA-384 chained timeline recording triage, firewall audits, crypto scans, and notes."),
        ("workbench", "workbench-crypto.webp", 700, 448,
         "CryptoGate CNSA 2.0 Encryption Auditor flagging MD5 and legacy TLS with CycloneDX CBOM",
         "Encryption & PQC Auditor (CryptoGate)",
         "Grades CNSA 2.0 readiness and outputs CycloneDX 1.5 CBOM plus SARIF 2.1.0 security reports."),
        ("workbench", "workbench-lab-vault.webp", 860, 551,
         "Zoe Lab Vault redacting gene targets, compound IDs, IRB codes, and sequences locally",
         "Private Lab Vault & Cloud Handoff",
         "Scans and redacts unpublished research locally, then restores real names on your machine."),
        ("cli", "cli-security-triage.webp", 700, 448,
         "Nuclide CLI running nuclide status across 6 local engines and nuclide re triage",
         "CLI: Engine Status & Binary Triage",
         "Verify all 6 local engines and run read-only ELF/PE/Mach-O header triage from the terminal."),
        ("cli", "cli-lab-vault.webp", 700, 448,
         "Nuclide CLI creating isolated researcher cell and generating redacted cloud handoff",
         "CLI: Lab Vault & Redacted Handoff",
         "Create per-researcher vault cells and generate zero-leak redacted prompts from scripts."),
        ("cli", "cli-ci-gate.webp", 700, 448,
         "Nuclide CLI running CNSA 2.0 crypto scan and KEVLAR MCP firewall audit in CI",
         "CLI: Automated CI Security Gate",
         "Fail builds automatically on weak cryptography, legacy TLS, or unsafe MCP server configs."),
        ("ablation", "workbench-binary-explorer.webp", 760, 396,
         "ABLATION desktop dark interface showing interactive radial ring map",
         "ABLATION: Interactive Ring Map",
         "Native GTK3 radial hierarchy explorer for inspecting firmware and codebases."),
        ("ablation", "workbench-binary-treemap.webp", 760, 396,
         "ABLATION desktop dark interface showing color-coded subtree treemap",
         "ABLATION: Subtree Treemap View",
         "Visualizes repository layout, subtree density, and per-node review status."),
        ("zoe", "zoe-desktop-home.webp", 720, 462,
         "Zoe Desktop home interface with Dorothy 3D Brain and offline research tools",
         "Zoe Desktop Workspace",
         "Local desktop interface linking the 3D Brain atlas, verified plates, and offline Q&A."),
        ("zoe", "zoe-mobile-showcase.webp", 720, 447,
         "Zoe Mobile 4-screen showcase on Google Pixel showing 3D brain, MRI, Q&A, and videos",
         "Zoe Mobile: 3D Brain & Research Partner",
         "3D cortex, MNI152 MRI strip, offline Q&A, and research videos on mobile."),
        ("zoe", "zoe-mobile-suite.webp", 720, 306,
         "Zoe Mobile 4-screen suite showing Zoe Explore, Chat, Creative Studio, and Privacy Vault",
         "Zoe Mobile: Explore, Chat, Studio & Vault",
         "Hands-free voice explore, hybrid local/web chat, offline studio, and encrypted vault."),
        ("zoe", "zoe-mobile-chat-vault.webp", 720, 461,
         "Zoe Mobile side-by-side Local/Web Chat with citations and Hardware AES-256-GCM Privacy Vault",
         "Zoe Mobile: Hybrid Chat & AES-256-GCM Vault",
         "On-device local model chat paired with hardware-backed AES-256-GCM encrypted note sealing."),
    ]

    filter_bar = (
        '<div class="gallery-filter-bar" data-gallery-bar="all-screenshots-grid" role="group" aria-label="Filter product features">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="workbench" aria-pressed="false">Workbench</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="cli" aria-pressed="false">CLI</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="ablation" aria-pressed="false">Binary Explorer</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="zoe" aria-pressed="false">Zoe Apps</button>'
        '</div>'
    )

    grid = '<div id="all-screenshots-grid" class="grid-2">' + "".join(
        shot_card(load_shot_data_uri(fn), w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in shots
    ) + '</div>'

    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Features</h1></div>'
        '<p>Side-by-side Security Operating System: GEM OS isolation, Zoe local AI (91.26% lower cloud token spend), ABLATION binary explorer, CEROTTO forensics, KEVLAR MCP firewall, and BYO-AI support.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Pricing", "btn-primary")}{btn(ctx, "zoe", "Zoe for Labs", "btn-secondary")}</div>'
        '</section>'
    )

    more_card = (
        '<div class="card">'
        '<h3>3D Brain Observatory &amp; Private Lab Vault</h3>'
        '<p>Explore the ICBM152 3D cortex, Glass X-Ray deep nuclei, live MNI152 MRI slicing, neural circuits, anatomical plates, 52 Brodmann areas, and the local redaction demo.</p>'
        f'<div class="cta-row">{btn(ctx, "zoe", "Zoe for Labs", "btn-primary")}{btn(ctx, "ablation", "Pricing", "btn-secondary")}</div>'
        '</div>'
    )

    return "\n".join([
        top,
        band(
            "Side-by-Side Security Operating System",
            "Five local planes working together in one native window alongside your existing OS and preferred AI models.",
            render_security_os_cards(),
            "features-security-os",
        ),
        band("Nuclide Workbench, CLI & Zoe Apps", "", filter_bar + grid, "gallery-workbench"),
        band(
            "Interactive 6-Layer Cyber-Physical Stack Explorer",
            "Static pure-stdlib analysis from supervisory Windows PE heaps and S7-300 MC7 bytecode down to 4-SLR Versal ACAP stacked silicon. Select any layer to inspect the architecture, CLI command, and verified JSON receipt.",
            render_cyber_physical_explorer(ctx),
            "features-cyber-physical",
        ),
        band(
            "Flagship Technical Case Studies",
            "Four end-to-end hardware, OT/SCADA, packet-capture, and multi-die FPGA investigations executed with zero vendor EDA or PLC SDKs.",
            render_case_study_overview_cards(ctx, show_explorer_cta=False),
            "features-case-studies",
        ),
        band("Research & 3D Brain Suite", "", more_card, "gallery-more"),
    ])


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
        "Opens Stripe Checkout for card payment."
        if has_online
        else f"Opens a pre-filled email to {esc(sales_email)} for Stripe invoice or Net-30 billing."
    )

    pricing_cards = '<div class="grid-3 pricing-ladder">' + "".join(
        render_tier_card(tier, stripe_links, worker_url) for tier in WORKBENCH_TIERS
    ) + "</div>"

    top = (
        '<section class="page-top" id="sec-store-pricing">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Pricing</h1></div>'
        '<p>Every plan includes the complete Side-by-Side Security OS (GEM OS, Zoe 91.26% local token partitioning, ABLATION, CEROTTO, KEVLAR, CryptoGate, and BYO-AI support) running locally on your hardware.</p>'
        f'{pricing_cards}'
        '</section>'
    )

    sprint_link = stripe_links.get("audit-sprint", "")
    sprint_live = sprint_link.startswith("https://") or worker_url.startswith("https://")
    sprint_cta = "Pay $5,000 Deposit" if sprint_live else "Book Setup ($5,000 Deposit)"
    sprint_card = (
        '<div class="card product-card card-featured" id="tier-audit-sprint" data-tier-card="audit-sprint">'
        '<div class="product-top"><span class="tier-badge tier-badge-accent">DIRECT INSTALLATION</span><span class="platform-pill">1-2 Weeks</span></div>'
        '<h3>On-Site Setup Sprint</h3>'
        '<div class="price-line"><span class="price-num">$5,000 - $15,000</span><span class="price-unit">fixed scope</span></div>'
        '<p class="why-hook">Hands-on installation of Nuclide Workbench, local AI models, and custom lab redaction lists on your hardware.</p>'
        '<div class="card-foot">'
        f'<button type="button" class="btn btn-primary" data-checkout-sku="audit-sprint">{esc(sprint_cta)} {ARROW}</button>'
        '<button type="button" class="btn btn-secondary" data-select-tier="audit-sprint">Request Quote</button>'
        '</div></div>'
    )

    tier_chips_html = "".join([
        '<button type="button" class="cart-chip is-active" data-tier-toggle="workbench-pro" aria-pressed="true"><span>Pro (1 Seat)</span><span class="cart-chip-price">$299</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="workbench-team" aria-pressed="false"><span>Team / Lab (5 Seats)</span><span class="cart-chip-price">$1,995/yr</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="workbench-enterprise" aria-pressed="false"><span>Enterprise (25 Seats)</span><span class="cart-chip-price">$6,000/yr</span></button>',
        '<button type="button" class="cart-chip" data-tier-toggle="audit-sprint" aria-pressed="false"><span>On-Site Setup (Deposit)</span><span class="cart-chip-price">$5,000</span></button>',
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
    <div class="summary-row"><span>Includes</span><strong id="summary-scope">1 seat · Security OS (GEM OS, Zoe, ABLATION, CEROTTO, KEVLAR, CryptoGate)</strong></div>
    <div class="summary-total"><span id="summary-total-label">One-Time Total</span><span id="summary-total-amount" class="total-amount">$299 USD</span></div>
    <button type="button" id="btn-buy-ablation" class="btn btn-primary">Buy Pro &middot; $299 {ARROW}</button>
    <button type="button" id="btn-copy-ablation-quote" class="btn btn-secondary">Copy $299 Quote / PO</button>
    <p class="proof-meta">{mode_note}</p>
    <div id="store-checkout-status" class="copy-feedback" role="status" aria-live="polite"></div>
  </div>
</div>"""

    included_shots = '<div class="grid-3">' + "".join([
        shot_card(
            load_shot_data_uri("workbench-binary-triage.webp"), 920, 589,
            "Nuclide Workbench desktop app running static binary triage",
            "Nuclide Workbench Desktop",
            "Binary triage, MCP firewall, forensic ledger, encryption scanner, and lab vault in one local app.",
        ),
        shot_card(
            load_shot_data_uri("workbench-firewall-critical.webp"), 700, 448,
            "KEVLAR MCP Firewall flagging critical shell wrapper and root mount",
            "AI Tool Firewall (KEVLAR)",
            "Audit MCP configs for hardcoded secrets, shell wrappers, and unpinned commands.",
        ),
        shot_card(
            load_shot_data_uri("workbench-crypto.webp"), 700, 448,
            "CryptoGate CNSA 2.0 Encryption Auditor generating CBOM and SARIF reports",
            "Encryption Auditor (CryptoGate)",
            "CNSA 2.0 post-quantum readiness grades, CycloneDX 1.5 CBOM, and SARIF 2.1.0.",
        ),
        shot_card(
            load_shot_data_uri("workbench-binary-treemap.webp"), 760, 396,
            "ABLATION desktop treemap view showing repository modules and status",
            "ABLATION Visual Explorer",
            "Native treemap and ring explorer for inspecting large codebases and firmware locally.",
        ),
        shot_card(
            load_shot_data_uri("cli-lab-vault.webp"), 700, 448,
            "Nuclide CLI creating isolated researcher cell and redacting prompts locally",
            "Nuclide CLI & Lab Vault",
            "Scriptable command line for CI checks, isolated lab cells, and redacted handoffs.",
        ),
        shot_card(
            load_shot_data_uri("zoe-mobile-suite.webp"), 720, 306,
            "Zoe mobile app showing Zoe Explore, Chat, Creative Studio, and Privacy Vault",
            "Zoe Desktop & Mobile",
            "Private local lab AI plus Zoe desktop, 3D brain atlas, and mobile apps included.",
        ),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "Explore All Features", "btn-secondary")}</div>'

    return "\n".join([
        top,
        band(
            "Interactive 6-Layer Cyber-Physical Stack Explorer",
            "Static pure-stdlib analysis from supervisory Windows PE heaps and S7-300 MC7 bytecode down to 4-SLR Versal ACAP stacked silicon. Select any layer to inspect the architecture, CLI command, and verified JSON receipt.",
            render_cyber_physical_explorer(ctx),
            "cyber-physical-showcase",
        ),
        band("What You Get", "", included_shots, "store-screenshots"),
        band("On-Site Setup", "", sprint_card, "store-sprint"),
        band("Checkout", "", checkout_html, "store-checkout"),
    ])


def body_zoe_labs(ctx: Ctx) -> str:
    shot_lab = load_shot_data_uri("workbench-lab-vault.webp")

    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Zoe for Labs</h1></div>'
        '<p>Give every scientist in your lab a local AI workspace. Keep unpublished data in-house, and redact sensitive terms before sharing anything with Anthropic, Google, or OpenAI.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#lab-handoff-demo">Try Redaction Demo {ARROW}</a>{btn(ctx, "ablation", "Lab Pricing ($1,995/yr)", "btn-secondary")}</div>'
        f'<div class="app-shot-frame"><img src="{shot_lab}" width="860" height="551" alt="Zoe Lab Vault running locally inside Nuclide Workbench"></div>'
        '</section>'
    )

    zoe_shots = [
        ("3d", "dorothy-3d-tissue.webp", 640, 410,
         "Dorothy 3D Brain Observatory rendering ICBM152 cortex with synchronized MNI152 T1-MRI slices",
         "3D Cortex & Live MNI152 MRI",
         "240,376-triangle ICBM152 human cortex synced with axial, coronal, and sagittal T1-MRI slices."),
        ("3d", "dorothy-xray-nuclei.webp", 640, 410,
         "Glass X-Ray cortical shader revealing CIT168 deep subcortical nuclei and DTI white-matter tracts",
         "Glass X-Ray: Deep Nuclei & Tracts",
         "Translucent cortical view inspecting basal ganglia, thalamus, hippocampus, ventricles, and DTI tracts."),
        ("3d", "dorothy-3d-mri-slice.webp", 640, 410,
         "Interactive 3D axial MNI152 T1-MRI clipping plane slicing live through the 3D cortex",
         "Live 3D MRI Clipping Planes",
         "Slice through the 3D brain in real time along axial, coronal, or sagittal MNI152 coordinates."),
        ("3d", "dorothy-language-circuit.webp", 640, 410,
         "Functional neural circuit view highlighting the Language Loop pathway in 3D",
         "Functional Neural Circuits",
         "Trace Language Loop, Visual Pathway, Motor/BG Loop, and Papez Memory pathways in 3D."),
        ("3d", "dorothy-connectome-neon.webp", 640, 410,
         "Connectome Neon rendering mode highlighting white-matter tractography and subcortical pathways",
         "Connectome Neon Tractography",
         "High-contrast neural tract visualization paired with stereotaxic coordinate lookup."),
        ("3d", "dorothy-cad-wireframe.webp", 640, 410,
         "CAD Engineering Wireframe mode inspecting underlying brain surface mesh geometry",
         "CAD Engineering Mesh Wireframe",
         "Inspect surface topology directly alongside .OBJ, .PLY, .STL, and Blender 4/5 mesh exports."),
        ("atlas", "dorothy-plates-atlas.webp", 640, 410,
         "Verified anatomical illustration plates and 4800x3200 printable human brain wall chart",
         "Verified Anatomical Plates & Wall Chart",
         "Public-domain and audited vector neuroanatomy plates with printable 4800x3200 reference poster."),
        ("atlas", "dorothy-neuro-atlas.webp", 640, 410,
         "Complete 52 Brodmann cytoarchitectonic area reference table with MNI coordinates and Fly to 3D buttons",
         "52 Brodmann Areas Reference Atlas",
         "Searchable MNI152 coordinates for every Brodmann area with one-click Fly to 3D navigation."),
        ("qa", "dorothy-ask-zoe.webp", 700, 448,
         "Ask Zoe local neuroanatomy Q&A interface with one-click region prompts",
         "Ask Zoe: Local Research Q&A",
         "Query brain structures, Brodmann areas, cranial nerves, and circuits locally with zero cloud uploads."),
        ("qa", "zoe-mobile-brain-qa.webp", 720, 461,
         "Zoe mobile app on Google Pixel showing 3D brain cortex with MNI152 MRI and local Broca's Area Q&A",
         "Zoe Mobile: 3D Brain & Local Q&A",
         "Run the 3D brain, live MRI slices, and offline Q&A directly on Android and iOS devices."),
    ]

    zoe_filter = (
        '<div class="gallery-filter-bar" data-gallery-bar="zoe-screenshots-grid" role="group" aria-label="Filter Zoe features">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="3d" aria-pressed="false">3D Brain</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="atlas" aria-pressed="false">Plates &amp; Atlas</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="qa" aria-pressed="false">Ask Zoe &amp; Mobile</button>'
        '</div>'
    )

    zoe_gallery = zoe_filter + '<div id="zoe-screenshots-grid" class="grid-2">' + "".join(
        shot_card(load_shot_data_uri(fn), w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in zoe_shots
    ) + '</div>'

    steps = '<div class="grid-3">' + "".join([
        card("1. Isolated Local Workspaces",
             "Every person in the lab runs Zoe and 9 specialized helpers locally for sequences, 3D imaging, math, optics, privacy checks, figures, and notes, with built-in workstation health checks that verify local storage, mounts, and desktop responsiveness in under a second, plus structural inverse-reasoning pre-compression (up to 96.28% local token savings; 72.02% measured input reduction on live stripped firmware graphs across 6 engines in 59.4 ms), prime-tree structural decomposition with range-overlap unstructuredness and representational measurement scale verification, deterministic derandomized sparse-support compression (81.25% live support reduction at zero measured relative error; 84.38% automaton trajectory compression), compartmentalized cell-inspired isolation, two-hop optical transpose routing (verified exact across 256 processors), logarithmic-depth straight-line folding (5,774x to 7,249x warmed / 62,506x vs. reasoning-mode speedup at 0 tokens), multi-rate pipeline retiming, erasure-coded fault-tolerant dispersal (byte-exact recovery in 2.45-3.10 ms from 33.3% share loss), static parallel effect isolation, and causal SHA-384 receipts."),
        card("2. Controlled Teammate Sharing",
             "Combine chosen summaries for shared lab meetings without mixing individual notebooks."),
        card("3. Redact Before Cloud AI",
             "Replace sequences, compound IDs, sample IDs, file paths, and custom lab names with placeholders locally, then swap real names back locally when the reply returns."),
    ]) + "</div>"

    lab_demo_html = """<div id="lab-handoff-demo" class="lab-demo-panel" aria-label="Interactive Lab Redaction Demo">
  <span class="tier-badge tier-badge-accent">LIVE BROWSER DEMO &middot; ZERO NETWORK CALLS</span>
  <h3>Test Local Redaction</h3>
  <div class="lab-demo-grid">
    <div>
      <div class="field-group">
        <label class="field-label" for="lab-protected-terms">Protected Words (comma-separated)</label>
        <input id="lab-protected-terms" class="text-input" type="text" value="GENE-NOVEL-42, Assay-X7">
      </div>
      <div class="field-group">
        <label class="field-label" for="lab-draft-input">Raw Draft (stays local)</label>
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
      <span class="field-label">Clean Prompt (safe for external AI)</span>
      <pre id="lab-sanitized-output" class="lab-output-box"></pre>
      <div id="lab-redaction-stats" class="lab-stat-row" aria-live="polite"></div>
      <div class="cta-row">
        <button type="button" id="lab-copy-sanitized-btn" class="btn btn-secondary">Copy Redacted Prompt</button>
        <button type="button" id="lab-rehydrate-btn" class="btn btn-quiet">Restore Real Names Locally</button>
      </div>
      <div id="lab-rehydrate-wrap" class="lab-rehydrate-box is-hidden">
        <span class="field-label">Restored Reply</span>
        <pre id="lab-rehydrated-output" class="lab-output-box"></pre>
      </div>
    </div>
  </div>
</div>"""

    cta_cards = '<div class="grid-3">' + "".join([
        card("Pro ($299)", "1 seat, one-time.", f'<div class="card-foot">{btn(ctx, "ablation", "Buy Pro", "btn-secondary")}</div>'),
        card("Team / Lab ($1,995/yr)", "5 lab seats + audit logs.", f'<div class="card-foot">{btn(ctx, "ablation", "Buy Team", "btn-primary")}</div>', featured=True),
        card("Enterprise ($6,000/yr)", "25 seats + custom redaction lists + Net-30 PO.", f'<div class="card-foot">{btn(ctx, "ablation", "Order Site", "btn-secondary")}</div>'),
    ]) + "</div>"

    return "\n".join([
        top,
        band("3D Brain Observatory & Research Apps", "", zoe_gallery, "zoe-apps"),
        band("How It Works", "", steps + lab_demo_html, "zoe-lab-vault"),
        band("Lab Plans", "", cta_cards, "zoe-lab-pricing"),
    ])


def body_about(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>About</h1></div>'
        '<p>Founded by Nicholas Michael Kloster. Local security analysis and private lab AI software.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Pricing", "btn-primary")}<a class="btn btn-secondary" href="mailto:{CONTACT}">Email Sales</a></div>'
        '</section>'
    )

    cards = '<div class="grid-3">' + "".join([
        card("Track Record",
             "Reported 6 vulnerabilities to Cisco PSIRT (including Critical flaws), followed by internal adoption by Cisco PSIRT."),
        card("Contact",
             f'Licensing, Net-30 purchase orders, and on-site setup: <a href="mailto:{CONTACT}">{CONTACT}</a>.'),
        card("Scope",
             "Advisory software only. Not medical, clinical, or legal advice. Biological models require independent lab validation."),
    ]) + "</div>"
    return "\n".join([top, band("Company", "", cards, "about-info")])


def _cp_svg_box(x: int, y: int, w: int, h: int, title: str, l1: str, l2: str, accent: str = "#2E6E86") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    sans = "-apple-system, BlinkMacSystemFont, Inter, Segoe UI, sans-serif"
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="#1D1F24" stroke="{accent}" stroke-width="1.6"/>'
        f'<text x="{x + 16}" y="{y + 28}" fill="#53A4C2" font-family="{mono}" font-size="11" font-weight="600">{esc(title)}</text>'
        f'<text x="{x + 16}" y="{y + 54}" fill="#F8FAFC" font-family="{sans}" font-size="13.5" font-weight="600">{esc(l1)}</text>'
        f'<text x="{x + 16}" y="{y + 78}" fill="#A1A8B3" font-family="{mono}" font-size="11.5">{esc(l2)}</text>'
    )


def _cp_svg_arrow(x1: int, y1: int, x2: int, y2: int, label: str = "") -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    mx = (x1 + x2) // 2
    lbl = (
        f'<text x="{mx}" y="{y1 - 10}" text-anchor="middle" fill="#8CD3B5" font-family="{mono}" font-size="10.5" font-weight="600">{esc(label)}</text>'
        if label else ""
    )
    return (
        f'<line x1="{x1}" y1="{y1}" x2="{x2 - 7}" y2="{y2}" stroke="#53A4C2" stroke-width="1.8"/>'
        f'<polygon points="{x2},{y2} {x2 - 9},{y2 - 5} {x2 - 9},{y2 + 5}" fill="#53A4C2"/>'
        + lbl
    )


def _cp_svg_wrap(title: str, header_left: str, header_right: str, inner: str, footer_text: str) -> str:
    mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    return (
        '<svg class="cp-arch-svg" viewBox="0 0 880 226" width="880" height="226" role="img" '
        f'aria-label="{esc(title)}" xmlns="http://www.w3.org/2000/svg">'
        f'<title>{esc(title)}</title>'
        '<rect x="1" y="1" width="878" height="224" rx="12" fill="#141518" stroke="#2B2E36" stroke-width="1.5"/>'
        f'<text x="22" y="28" fill="#53A4C2" font-family="{mono}" font-size="11.5" font-weight="600">{esc(header_left)}</text>'
        f'<text x="858" y="28" text-anchor="end" fill="#A1A8B3" font-family="{mono}" font-size="11">{esc(header_right)}</text>'
        '<line x1="20" y1="40" x2="860" y2="40" stroke="#262932" stroke-width="1"/>'
        + inner
        + '<line x1="20" y1="190" x2="860" y2="190" stroke="#262932" stroke-width="1"/>'
        f'<text x="22" y="210" fill="#D4D4D8" font-family="{mono}" font-size="11">{esc(footer_text)}</text>'
        '</svg>'
    )


CP_STACK_LAYERS: list[dict[str, object]] = [
    {
        "key": "ics",
        "kicker": "Layer 1 · OT / Control",
        "label": "SCADA & PLC",
        "heading": "Supervisory LabVIEW 8.2 PE Heaps to Siemens S7-300 MC7 Bytecode",
        "summary": (
            "Unpacks compiled LabVIEW 8.2 Windows PE executables (LVAR resource forks and zlib-compressed DFDS default data heaps) "
            "without executing VICD machine code, extracts TCP/102 RFC 1006 COTP CR plus Siemens S5 FETCH/WRITE telegrams (DB10/DB20), "
            "and joins STEP 7 dBase III/IV tables to disassemble S7-300 OB1 -> UC FC 1 MC7 bytecode mapping PIW 272..286 and 13-bit BCD RF words on PQW 10."
        ),
        "cmd": "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "case_anchor": "case-study-1",
        "metrics": [
            ("18 VIs + PE", "LVAR DFDS zlib heaps decoded"),
            ("TCP/102 TSAP", "RFC 1006 CR + S5 DB10 / DB20"),
            ("19 S7 Blocks", "30 symbols · 12 MC7 call edges"),
            ("118 / 118", "Unit tests · commit aa21afef01a0"),
        ],
        "svg": _cp_svg_wrap(
            "SCADA and PLC cross-layer control-flow diagram",
            "LAYER 1 // ABLATION LABVIEW + ABLATION STEP7",
            "READ-ONLY STATIC PARSE · 0 EXEC",
            _cp_svg_box(22, 58, 250, 114, "1. LABVIEW 8.2 PE (.EXE)", "RSRC LVAR -> DFDS Heap", "zlib <=64MiB · BDPW MD5 check")
            + _cp_svg_arrow(272, 115, 316, 115, "TCP/102")
            + _cp_svg_box(316, 58, 248, 114, "2. RFC 1006 + S5 PDU", "COTP CR + FETCH / WRITE", "Targets DB10 (Cmd) & DB20 (Stat)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "MC7")
            + _cp_svg_box(608, 58, 250, 114, "3. SIEMENS S7-300 CPU", "OB1 -> UC FC 1 Disassembly", "PIW 272..286 <-> PQW 10 (13b BCD)", "#8CD3B5"),
            "Verified: ISCOOL (065ecdf289c3) + HRS Slit Control (009556219900) · automatic creator-name redaction",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation labview", "ablation step7"],\n'
            '  "pe_container": {"magic": "RSRC", "archive": "LVAR", "heap": "DFDS", "vis_recovered": 18},\n'
            '  "wire_telegrams": {"port": 102, "transport": "RFC1006_COTP_CR", "s5_ops": ["FETCH DB20", "WRITE DB10"]},\n'
            '  "plc_mc7": {"entry": "OB1 -> UC FC 1", "analog_in": "PIW 272..286", "rf_bcd_out": "PQW 10 (13-bit)"},\n'
            '  "verified_tests": "118/118 PASS (aa21afef01a0)"\n'
            '}'
        ),
    },
    {
        "key": "wire",
        "kicker": "Layer 2 · L2 Ethernet",
        "label": "Wire Forensics",
        "heading": "EtherType 0x8765 Packet-5740 Race & 212,418-Frame GMII Byte-Slip Dissection",
        "summary": (
            "Solves the 2,001-frame EtherType 0x8765 capture (slice 4000..6000) via the exact sequence invariant "
            "N_orig = hsio_seq + host_seq + 1 (mapping saved packet #1741 to live Frame 5740), isolating a 77 us FPGA 0xd000 pre-ACK FIFO flush race "
            "that shifts Stream 0x01 +1 event ahead across 15 bursts, while streaming 212,418 strobe_delay frames to catch 6 GMII byte-slips."
        ),
        "cmd": "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "case_anchor": "case-study-2",
        "metrics": [
            ("Frame 5740", "Saved #1741 · 77 us 0xd000 race"),
            ("Stream 0x01 +1", "Event skew across 15 bursts"),
            ("212,418 Frames", "6 GMII 0x6501 / 0x87ee slips"),
            ("83 / 83", "Unit tests · commit 62ebc564eca6"),
        ],
        "svg": _cp_svg_wrap(
            "EtherType 0x8765 packet race and GMII byte-slip diagram",
            "LAYER 2 // ABLATION DAQ (ETHERTYPE 0x8765)",
            "CRC-16 CCITT 0x1021 (SEED 0x8765) · 100% VALID",
            _cp_svg_box(22, 58, 250, 114, "1. SEQUENCE INVARIANT", "N_orig = hsio_seq + host_seq + 1", "2,001 frames · #1741 == Frame 5740")
            + _cp_svg_arrow(272, 115, 316, 115, "+77 us")
            + _cp_svg_box(316, 58, 248, 114, "2. 0xD000 FIFO FLUSH RACE", "Unsolicited Pre-ACK Flush", "Stream 0x01 shifted +1 (15 bursts)", "#F59E0B")
            + _cp_svg_arrow(564, 115, 608, 115, "212.4k")
            + _cp_svg_box(608, 58, 250, 114, "3. GMII & ASIC BITSTREAM", "6x 0x6501/0x87ee Byte-Slips", "ABCN/BCC 11,434 FET -> ABC130+HCC", "#53A4C2"),
            "Verified: wireshark_funny_packet_5740.pcap (d5242173f9bf) + strobe_delay.txt.gz (44 SCTDAQ runs)",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation daq",\n'
            '  "ethertype": "0x8765",\n'
            '  "invariant": "N_orig = hsio_seq + host_seq + 1",\n'
            '  "root_cause": {"saved_idx": 1741, "live_frame": 5740, "delta_us": 77, "opcode": "0xd000", "stream_01_skew": "+1"},\n'
            '  "strobe_stream": {"frames": 212418, "gmii_byte_slips": 6, "ethertypes_seen": ["0x6501", "0x87ee"]}\n'
            '}'
        ),
    },
    {
        "key": "rootfs",
        "kicker": "Layer 3 · Embedded Linux",
        "label": "ZynqMP Rootfs & Boot",
        "heading": "Zero-Unpack 4.32 GB ZynqMP Rootfs Streaming, XCZU4EG PL Diff & I2C Bus Recovery",
        "summary": (
            "Streams a 4.32 GB (122,813-entry) Zynq UltraScale+ rootfs tar archive in bounded memory without disk extraction, "
            "verifies a 2,090,907-byte raw XCZU4EG programmable-logic payload diff between BOOT.BIN and hot-loaded .bit.bin, "
            "audits unsigned U-Boot FIT images, and recovers /dev/i2c-13 Si5345 clock and /dev/i2c-5 SFP+ optical bus topologies."
        ),
        "cmd": "ablation rootfs emp_rootfs.tar --inventory --json && ablation fit image.ub --json && ablation hwmap usr/local/bin/emp-tool --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("4.32 GB Tar", "122,813 entries · 0 disk unpack"),
            ("2,090,907 B", "Raw XCZU4EG PL BOOT.BIN diff"),
            ("Unsigned FIT", "U-Boot FDT / DTBO boot audit"),
            ("I2C-13 & I2C-5", "Si5345 clock + SFP+ optics"),
        ],
        "svg": _cp_svg_wrap(
            "ZynqMP streaming rootfs, PL bitstream diff, and I2C bus recovery diagram",
            "LAYER 3 // ABLATION ROOTFS + ABLATION FIT + ABLATION HWMAP",
            "BOUNDED MEMORY STREAM · ZERO TEMP UNPACK",
            _cp_svg_box(22, 58, 250, 114, "1. STREAMING ROOTFS TAR", "4.32 GB · 122,813 Entries", "383 inventory + 39 userland ELFs")
            + _cp_svg_arrow(272, 115, 316, 115, "PL Diff")
            + _cp_svg_box(316, 58, 248, 114, "2. XCZU4EG BOOT & FIT", "2,090,907 B Bitstream Diff", "BOOT.BIN vs .bit.bin · Unsigned FIT", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ioctl")
            + _cp_svg_box(608, 58, 250, 114, "3. HW BUS TOPOLOGY", "/dev/i2c-13 & /dev/i2c-5", "Si5345 PLL + SFP+ Optical Transceiver", "#8CD3B5"),
            "Verified: ZynqMP XCZU4EG TE0807 · 3-way FPGA Manager hot-load + HwBusMapper ioctl/mmap recovery",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation rootfs", "ablation fit", "ablation hwmap"],\n'
            '  "rootfs_stream": {"bytes_gb": 4.32, "tar_entries": 122813, "disk_unpack_bytes": 0, "elf_total": 422},\n'
            '  "pl_bitstream_diff": {"part": "XCZU4EG", "raw_payload_bytes": 2090907, "fit_signed": false},\n'
            '  "i2c_buses": {"/dev/i2c-13": "Si5345 jitter attenuator", "/dev/i2c-5": "SFP+ transceiver monitor"}\n'
            '}'
        ),
    },
    {
        "key": "axi",
        "kicker": "Layer 4 · Hardware / DTBO",
        "label": "4-Layer AXI & UIO",
        "heading": "Exact 13/13 Four-Layer Vivado BD, VHDL Regmap, DTBO generic-uio & ELF Reconciliation",
        "summary": (
            "Cross-checks Vivado .bd JSON and Tcl address segments against IEEE 1685 IP-XACT / VHDL register packages, "
            "Linux .dtbo generic-uio overlays (0xA0000000..0xA00C0000, GIC SPI 89..108), and 422 rootfs ARM64 ELFs "
            "(libuio.so, AMAC_Test, PeekPokeUio, endeavourTest), catching /root/s-EMPT chmod go+rw /dev/uio* world-writable MMIO."
        ),
        "cmd": "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --dtbo emp_TE0807.dtbo --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("13 / 13 UIO", "0 unmapped · 13/13 GIC SPI match"),
            ("0xA000..A00C", "12x emp_lpgbt + 1x itkspp2 MMIO"),
            ("422 ARM64 ELFs", "383 inventory + 39 UIO consumers"),
            ("93 / 93", "Unit tests · commit ca6282b49133"),
        ],
        "svg": _cp_svg_wrap(
            "Four-layer AXI, VHDL register map, Linux DTBO generic-uio, and ARM64 ELF correlation diagram",
            "LAYER 4 // ABLATION AXIMAP (4-LAYER RECONCILIATION)",
            "13/13 APERTURES · 13/13 GIC SPI 89..108",
            _cp_svg_box(22, 58, 250, 114, "1. VIVADO .BD + VHDL REGS", "M_AXI_HPM0_FPD + airhdl", "0xA0000000..0xA00C0000 (12x GTHE4)")
            + _cp_svg_arrow(272, 115, 316, 115, "13/13")
            + _cp_svg_box(316, 58, 248, 114, "2. LINUX .DTBO OVERLAY", "generic-uio + GIC SPI 89..108", "12 emp_lpgbt + emp_itkspp2_interface", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "mmap")
            + _cp_svg_box(608, 58, 250, 114, "3. 422 ELFS & /ROOT/S-EMPT", "libuio.so · PeekPokeUio", "chmod go+rw /dev/uio* (0666 MMIO)", "#F59E0B"),
            "Verified: 0 aperture truncations · 0 unmapped DTBO nodes · 10.24 Gbps lpGBT channels reconciled",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation aximap",\n'
            '  "apertures": {"range": "0xA0000000..0xA00C0000", "matched_dtbo_uio": "13/13", "gic_spi": "89..96, 104..108"},\n'
            '  "elf_consumers": ["libuio.so", "AMAC_Test", "PeekPokeUio", "endeavourTest"],\n'
            '  "finding": {"severity": "HIGH", "source": "/root/s-EMPT", "rule": "chmod go+rw /dev/uio0..12"},\n'
            '  "verified_tests": "93/93 PASS (ca6282b49133)"\n'
            '}'
        ),
    },
    {
        "key": "pcie",
        "kicker": "Layer 5 · Ring-0 & Debug",
        "label": "PCIe DMA & Debug Hubs",
        "heading": "Wupper PCIe BAR Register Maps, Unchecked remap_pfn_range() & Versal LTX VIO Injection",
        "summary": (
            "Parses FELIX/Wupper YAML schemas without PyYAML (v5.5: 1,412 BAR0/1/2 registers, 4,924 bitfields), flags wupper_mmap() "
            "unvalidated remap_pfn_range() (/dev/mem equivalent) and 0666 /dev/wupper + /dev/cmem_rcc nodes, and audits 35 Track 4 "
            ".ltx/.cdc debug manifests exposing 8,684 internal RTL bits plus 40 runtime-writable AXIS_VIO_V1 injection nets at 0x000003FFC0000000."
        ),
        "cmd": "ablation daq felix-wupper-tree --json && ablation ltx fpga_manifests_dir --json",
        "case_anchor": "case-study-3",
        "metrics": [
            ("1,412 BAR Regs", "4,924 bitfields across 37 schemas"),
            ("0666 + PFN mmap", "Unchecked remap_pfn_range()"),
            ("35 LTX / CDC", "8,684 RTL bits · 40 writable VIO"),
            ("163 / 163", "LTX fleet tests · d9ba018d2d44"),
        ],
        "svg": _cp_svg_wrap(
            "Wupper PCIe DMA ring-0 mmap audit and Versal NoC debug hub VIO injection diagram",
            "LAYER 5 // ABLATION DAQ (WUPPER) + ABLATION LTX",
            "870 HDL FILES · 1,294 ITSDAQ .BIT · 492 HSIO PROM/BIT",
            _cp_svg_box(22, 58, 250, 114, "1. FELIX REGMAP v5.5 YAML", "1,412 BAR0/1/2 Registers", "4,924 bitfields · 37 schema versions")
            + _cp_svg_arrow(272, 115, 316, 115, "Ring-0")
            + _cp_svg_box(316, 58, 248, 114, "2. WUPPER & CMEM_RCC KO", "Unchecked remap_pfn_range()", "0666 /dev/wupper · cross-PID DMA", "#EF4444")
            + _cp_svg_arrow(564, 115, 608, 115, "NoC Hub")
            + _cp_svg_box(608, 58, 250, 114, "3. 35 .LTX / .CDC PROBES", "8,684 Tapped RTL Bits", "40 AXIS_VIO_V1 @ 0x000003FFC0000000", "#F59E0B"),
            "Verified: 22 kernel driver findings + 40.079679 MHz LHC clock + 100% Virtex-4 PROM bit-reversal parity",
        ),
        "json": (
            '{\n'
            '  "analyzers": ["ablation daq", "ablation ltx"],\n'
            '  "wupper_regmap_v5_5": {"bar_registers": 1412, "bitfields": 4924, "driver_findings": 22},\n'
            '  "critical_finding": "DAQ-DRV-ARBITRARY-PHYS-MMAP (wupper_mmap unchecked remap_pfn_range on 0666 node)",\n'
            '  "debug_fabric": {"manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40, "noc_hub": "0x000003FFC0000000"}\n'
            '}'
        ),
    },
    {
        "key": "silicon",
        "kicker": "Layer 6 · Stacked Silicon",
        "label": "4-SLR Versal Silicon",
        "heading": "4-SLR Versal xcvp1802 XSA, 21 SsitSyncSlaves Barriers & Dual MicroBlaze PLM/PSM CFG",
        "summary": (
            "Dissects 4-SLR xcvp1802 system.xsa archives across 31,256 CDO v2.0 commands and 21 SsitSyncSlaves inter-die barriers, "
            "tracks IPbus scaling from 0x201_0000_0000 (2 SLR0 RAMB36) to 4-SLR ipb_axi_slr0..3 (410 Core1990 RAMB36 in .mmi), "
            "and recovers dual EM_MICROBLAZE CFGs across plm.elf (99.88% .text, 366 CFG funcs) and psm_fw.elf (100.00% .text, 187 CFG funcs)."
        ),
        "cmd": "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "case_anchor": "case-study-4",
        "metrics": [
            ("31,256 CDO Cmds", "21 SsitSyncSlaves 4-SLR barriers"),
            ("2 -> 410 RAMB36", "4x per-SLR ipb_axi_slr0..3 NoC"),
            ("99.88% / 100%", "plm.elf + psm_fw.elf CFG decode"),
            ("189 / 189", "Unit tests · commit 85de4c23b839"),
        ],
        "svg": _cp_svg_wrap(
            "4-SLR Versal xcvp1802 stacked silicon CDO barriers, NoC IPbus scaling, and MicroBlaze PLM/PSM CFG diagram",
            "LAYER 6 // ABLATION XSA (4-SLR VERSAL XCVP1802 SSIT)",
            "XXE-SAFE XSA/HWH/BDA/MMI · PURE-PYTHON EM_MICROBLAZE",
            _cp_svg_box(22, 58, 250, 114, "1. 4-SLR PDI & CDO v2.0", "31,256 Commands Parsed", "21 SsitSyncSlaves across SLR0..SLR3")
            + _cp_svg_arrow(272, 115, 316, 115, "NoC/MMI")
            + _cp_svg_box(316, 58, 248, 114, "2. NOC IPBUS & BRAM MMI", "0x201_0000_0000 -> 4x SLR", "2 -> 410 RAMB36 (SLR0 / SLR2 / SLR3)", "#53A4C2")
            + _cp_svg_arrow(564, 115, 608, 115, "ELF32")
            + _cp_svg_box(608, 58, 250, 114, "3. DUAL MICROBLAZE CFG", "plm.elf 99.88% · psm 100%", "722 syms · 366+187 CFG · 63 crypto", "#8CD3B5"),
            "Verified: VPK180 project-spec.tar.gz (ccbec5f2a75c) + 4x Vivado 2025.2 gcm4_*.xsa (948.51 MB)",
        ),
        "json": (
            '{\n'
            '  "analyzer": "ablation xsa",\n'
            '  "device": "xcvp1802 (4-SLR SSIT)",\n'
            '  "cdo_stream": {"commands": 31256, "ssit_sync_barriers": 21, "ipbus_scaling": "0x20100000000 -> ipb_axi_slr0..3"},\n'
            '  "mmi_bram": {"vpk180_ramb36": 2, "gcm4_ramb36": 410},\n'
            '  "microblaze_cfg": {"plm_elf": "99.88% (366 funcs)", "psm_fw_elf": "100.00% (187 funcs)"}\n'
            '}'
        ),
    },
]


def render_cyber_physical_explorer(ctx: Ctx) -> str:
    tabs_html: list[str] = []
    panels_html: list[str] = []
    for idx, layer in enumerate(CP_STACK_LAYERS):
        key = str(layer["key"])
        is_first = idx == 0
        act_cls = "cp-tab-btn is-active" if is_first else "cp-tab-btn"
        aria_sel = "true" if is_first else "false"
        tab_idx = "0" if is_first else "-1"
        tabs_html.append(
            f'<button type="button" role="tab" id="cp-tab-{esc(key)}" class="{act_cls}" '
            f'data-cp-tab="{esc(key)}" aria-controls="cp-panel-{esc(key)}" '
            f'aria-selected="{aria_sel}" tabindex="{tab_idx}">'
            f'<span class="cp-tab-kicker">{esc(str(layer["kicker"]))}</span>'
            f'<span class="cp-tab-label">{esc(str(layer["label"]))}</span>'
            '</button>'
        )

        metrics_tiles = "".join(
            f'<div class="cp-metric-tile"><strong>{esc(m_val)}</strong><span>{esc(m_lbl)}</span></div>'
            for m_val, m_lbl in layer["metrics"]  # type: ignore[index]
        )
        cmd_str = str(layer["cmd"])
        anchor = str(layer["case_anchor"])
        ev_href = f'{ctx.page("evidence")}#sec-{anchor}'
        panel_cls = "cp-panel" if is_first else "cp-panel is-hidden"
        hidden_attr = "" if is_first else " hidden"

        panels_html.append(
            f'<div id="cp-panel-{esc(key)}" class="{panel_cls}" role="tabpanel" '
            f'aria-labelledby="cp-tab-{esc(key)}" data-cp-panel="{esc(key)}"{hidden_attr}>'
            f'<div class="cp-diagram-frame">{layer["svg"]}</div>'
            f'<div class="cp-cmd-bar">'
            f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
            f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy Command</button>'
            '</div>'
            '<div class="cp-detail-grid">'
            '<div class="cp-summary-card">'
            f'<h3>{esc(str(layer["heading"]))}</h3>'
            f'<p>{esc(str(layer["summary"]))}</p>'
            f'<div class="cp-metric-grid">{metrics_tiles}</div>'
            f'<a class="editorial-link" href="{ev_href}"{ctx.internal_attrs()}>Read Full Case-Study Writeup {ARROW}</a>'
            '</div>'
            '<div class="cp-json-card">'
            '<div class="cp-json-head"><span>VERIFIED JSON RECEIPT</span><span>PURE PYTHON STDLIB</span></div>'
            f'<pre class="cp-json-box"><code>{esc(str(layer["json"]))}</code></pre>'
            '</div>'
            '</div>'
            '</div>'
        )

    return (
        '<div id="cyber-physical-stack-explorer" class="cp-explorer">'
        '<div class="cp-tablist" role="tablist" aria-label="Six-layer cyber-physical stack explorer">'
        + "".join(tabs_html)
        + '</div>'
        + "".join(panels_html)
        + f'<div class="mono-disclaimer-banner">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        + '</div>'
    )


def render_case_study_overview_cards(ctx: Ctx, show_explorer_cta: bool = False) -> str:
    items = [
        (
            "OT / SCADA & PLC · ABLATION LABVIEW + STEP7",
            "1. Unpacking LabVIEW PE Heaps & Matching TCP/102 to S7-300 MC7",
            "Extracts 18 embedded VIs from compiled ISCOOL.exe LVAR overlays, recovers ISO-on-TCP RFC 1006 TSAP and Siemens S5 FETCH/WRITE DB10/DB20 frames, and verifies OB1 -> UC FC 1 PIW 272..286 and PQW 10 BCD I/O across dBase IV MC7 blocks.",
            "sec-case-study-1",
        ),
        (
            "WIRE FORENSICS · ABLATION DAQ (ETHERTYPE 0x8765)",
            "2. Solving Packet-5740: A 77-Microsecond FPGA FIFO Flush Race",
            "Proves the dual-sequence invariant N_orig = hsio_seq + host_seq + 1 across 2,001 raw Ethernet frames to isolate an unsolicited 0xd000 pre-ACK flush shifting Stream 0x01 +1 event ahead, plus 6 GMII byte-slips across 212,418 frames.",
            "sec-case-study-2",
        ),
        (
            "EMBEDDED & PCIE DMA · AXIMAP + ROOTFS + LTX",
            "3. 4-Layer ZynqMP 13-UIO AXI Reconciliation & Wupper BAR Audit",
            "Streams a 4.32 GB rootfs tar without disk unpack, matches 13/13 DTBO generic-uio apertures (0xA0000000..0xA00C0000) to Vivado .bd and 422 ELFs, flags unchecked wupper_mmap remap_pfn_range on 0666 nodes, and maps 40 writable AXIS_VIO_V1 nets.",
            "sec-case-study-3",
        ),
        (
            "4-SLR STACKED SILICON · ABLATION XSA + MICROBLAZE",
            "4. 4-SLR Versal xcvp1802 Boot CDOs, MMI Tiles & Dual MicroBlaze PLM/PSM",
            "Audits 31,256 CDO v2.0 commands with 21 SsitSyncSlaves barriers, 4-SLR IPbus NoC scaling (0x201_0000_0000 to ipb_axi_slr0..3), 2-to-410 RAMB36 MMI tile maps, and MicroBlaze plm.elf (99.88% .text) + psm_fw.elf (100.00% .text) CFGs.",
            "sec-case-study-4",
        ),
    ]
    cards = []
    for kicker, title, desc, anchor in items:
        href = f'{ctx.page("evidence")}#{anchor}'
        cards.append(
            '<div class="card">'
            f'<div class="proof-kicker"><span>{esc(kicker)}</span></div>'
            f'<h3>{esc(title)}</h3>'
            f'<p>{esc(desc)}</p>'
            f'<a class="editorial-link" href="{href}"{ctx.internal_attrs()}>Read Full Case Study {ARROW}</a>'
            '</div>'
        )
    ctas = (
        f'{btn(ctx, "projects", "Interactive 6-Layer Explorer", "btn-primary")}'
        f'{btn(ctx, "evidence", "Read All 4 Case Studies", "btn-secondary")}'
        if show_explorer_cta
        else f'{btn(ctx, "evidence", "Read All 4 Technical Case Studies", "btn-primary")}'
             f'{btn(ctx, "ablation", "View Pricing & Checkout", "btn-secondary")}'
    )
    return (
        '<div class="grid-2">'
        + "".join(cards)
        + '</div>'
        + f'<div class="mono-disclaimer-banner mt-20">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        + f'<div class="cta-row mt-20">{ctas}</div>'
    )


def _render_case_table(headers: list[str], rows: list[list[tuple[str, bool]]]) -> str:
    th_html = "".join(f'<th scope="col">{esc(h)}</th>' for h in headers)
    tr_list: list[str] = []
    for row in rows:
        tds = "".join(
            f'<td class="mono-cell">{esc(val)}</td>' if is_mono else f'<td>{esc(val)}</td>'
            for val, is_mono in row
        )
        tr_list.append(f"<tr>{tds}</tr>")
    return (
        '<div class="table-wrap"><table class="cmp-table stack-table">'
        f"<thead><tr>{th_html}</tr></thead>"
        f'<tbody>{"".join(tr_list)}</tbody>'
        "</table></div>"
    )


def _render_case_study(
    badges: list[str],
    p1: str,
    p2: str,
    table_html: str,
    cmd_str: str,
    receipt_title: str,
    receipt_text: str,
) -> str:
    pills = "".join(f'<span class="module-meta-pill">{esc(b)}</span>' for b in badges)
    return (
        '<article class="case-study-block">'
        f'<div class="case-study-meta-row">{pills}</div>'
        f'<div class="case-study-prose"><p>{esc(p1)}</p><p>{esc(p2)}</p></div>'
        f"{table_html}"
        '<div class="cp-cmd-bar">'
        f'<code class="cp-cmd-code">$ {esc(cmd_str)}</code>'
        f'<button type="button" class="btn btn-secondary cp-copy-btn" data-copy-cmd="{esc(cmd_str)}">Copy Command</button>'
        '</div>'
        '<div class="cp-json-card">'
        f'<div class="cp-json-head"><span>{esc(receipt_title)}</span><span>READ-ONLY STATIC RECEIPT</span></div>'
        f'<pre class="cp-json-box"><code>{esc(receipt_text)}</code></pre>'
        '</div>'
        '</article>'
    )


def body_evidence(ctx: Ctx) -> str:
    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Technical Case Studies</h1></div>'
        '<p>Four deep-dive cyber-physical reverse-engineering case studies spanning supervisory Windows PE binaries, '
        'Siemens S7-300 MC7 PLC bytecode, EtherType 0x8765 packet captures, ZynqMP 13-UIO AXI maps, ring-0 PCIe DMA kernel modules, '
        'and 4-SLR Versal ACAP stacked silicon.</p>'
        f'<div class="mono-disclaimer-banner mb-20">{esc(MONO_NON_AFFILIATION_NOTICE)}</div>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Explore Interactive 6-Layer Stack", "btn-primary")}<a class="btn btn-secondary" href="mailto:{CONTACT}">Request Custom Audit</a></div>'
        '<div class="quick-jump" role="navigation" aria-label="Case study sections">'
        '<span class="quick-jump-label">Jump to</span>'
        '<a class="jump-pill" href="#sec-case-study-1">1. SCADA &amp; S7-300 MC7</a>'
        '<a class="jump-pill" href="#sec-case-study-2">2. 0x8765 Packet-5740 Race</a>'
        '<a class="jump-pill" href="#sec-case-study-3">3. ZynqMP UIO, Wupper &amp; LTX</a>'
        '<a class="jump-pill" href="#sec-case-study-4">4. 4-SLR Versal &amp; MicroBlaze</a>'
        '<a class="jump-pill" href="#sec-five-track-matrix">5-Track Matrix</a>'
        '</div>'
        '</section>'
    )

    cs1 = _render_case_study(
        [
            "CASE STUDY 01 · OT / SCADA & PLC",
            "ARCHIVES 065ecdf289c3 & 009556219900",
            "ABLATION LABVIEW + STEP7",
            "118 / 118 TESTS PASS · aa21afef01a0",
        ],
        (
            "Compiled National Instruments LabVIEW 8.2 Windows PE executables formed by Application Builder strip graphical BDHb block-diagram heaps "
            "while embedding an LVAR resource archive inside the PE overlay. Using bounded zlib stream decompression (64 MiB ceiling, zero VICD native execution), "
            "ablation labview unpacks 18 embedded VIs from ISCOOL.exe (065ecdf289c3), verifies 48-byte BDPW lock records against MD5(''), and recovers constant "
            "ISO-on-TCP RFC 1006 TPKT/COTP Connection Request TSAP frames paired with Siemens S5 FETCH and WRITE telegrams targeting DB10 and DB20 directly from DFDS heaps."
        ),
        (
            "On the PLC side, ablation step7 joins dBase III/IV relational tables (SYMLIST.DBF, SUBBLK.DBF/.DBT 0x8B memo streams, and BSTCNTOF.DBF vs BSTCNTON.DBF "
            "online/offline block containers) in memory without disk extraction while redacting engineer creator names automatically. Across HRS slit control "
            "(009556219900, 19 blocks, 30 symbols, 12 MC7 call edges), bounded S7-300 MC7 disassembly traces OB1 -> UC FC 1 across 70 0B area-pointer descriptors, "
            "reconciling analog position channels PIW 272..286 and 13-bit BCD RF frequency words written to PQW 10 alongside passive TCP/102 TSAP listeners and minimal OB86/OB122 fault handlers."
        ),
        _render_case_table(
            ["Artifact / Layer", "Container / Section", "Recovered Structure or Opcode", "Verified Target / I/O Mapping"],
            [
                [("ISCOOL.exe (LabVIEW 8.2 PE)", True), ("PE .rsrc / LVAR -> DFDS", True), ("Bounded zlib heap + BDPW MD5 check", False), ("18 VIs recovered; 0 native bytes executed", False)],
                [("Open_RFC1006.vi -> DFDS", True), ("TCP/102 TPKT + COTP CR", True), ("03 00 00 16 ... E0 (TSAP handshake)", True), ("Passive ISO-on-TCP PLC session setup", False)],
                [("S5_FetchWrite.vi -> DFDS", True), ("Siemens S5-on-TCP PDU", True), ("Opcode 0x03 WRITE / 0x05 FETCH", True), ("DB10 setpoint writes; DB20 readback", True)],
                [("SUBBLK.DBF / SUBBLK.DBT", True), ("dBase IV 0x8B MC7 Memo", True), ("OB1 -> UC FC 1 (skip 70 0B ptrs)", True), ("19 blocks, 30 symbols, 12 call edges", False)],
                [("FC 1 Peripheral I/O & Drift", True), ("S7-300 Process / Periph", True), ("L PIW 272..286 / T PQW 10", True), ("13-bit BCD RF frequency + BSTCNTON drift", False)],
            ],
        ),
        "ablation labview ISCOOL.exe --json && ablation step7 hrs_slit_s7.zip --json",
        "CASE STUDY 01 CLI VERIFICATION RECEIPT (COMMIT aa21afef01a0)",
        (
            '{\n'
            '  "case_study": "01_scada_labview_to_step7_mc7",\n'
            '  "labview_pe": {"archive_prefix": "065ecdf289c3", "vis": 18, "heaps": ["LVAR", "UCRF", "DFDS", "BDPW"], "tcp_102_pdus": ["COTP_CR", "S5_WRITE_DB10", "S5_FETCH_DB20"]},\n'
            '  "step7_plc": {"archive_prefix": "009556219900", "blocks": 19, "symbols": 30, "mc7_edges": 12, "call_chain": "OB1 -> UC FC 1", "io": {"inputs": "PIW 272..286", "rf_bcd_output": "PQW 10"}},\n'
            '  "privacy_redaction": {"redact_names": true, "leaked_personal_names": 0},\n'
            '  "unit_tests": "118/118 PASS"\n'
            '}'
        ),
    )

    cs2 = _render_case_study(
        [
            "CASE STUDY 02 · LAYER-2 WIRE FORENSICS",
            "CAPTURE d5242173f9bf · 2,001 & 212,418 FRAMES",
            "ABLATION DAQ (ETHERTYPE 0x8765)",
            "83 / 83 TESTS PASS · 62ebc564eca6",
        ],
        (
            "Custom detector readout benches transmit raw Ethernet II frames using EtherType 0x8765 between FPGA MAC e0:dd:cc:bb:aa:00 and host NICs without TCP/IP headers. "
            "When dissecting wireshark_funny_packet_5740.pcap (d5242173f9bf, 2,001 frames sliced from live capture indices 4000..6000), ablation daq establishes the exact "
            "bidirectional counter invariant N_orig = hsio_seq + host_seq + 1, proving saved packet #1741 corresponds to live Frame 5740."
        ),
        (
            "Every frame in the capture passes CCITT 0x1021 CRC-16 verification (seeded with 0x8765), eliminating physical bit errors. Sub-record timing isolation proves "
            "that Frame 5740 arrives 77 us early as the sole unsolicited 0xd000 pre-ACK FPGA FIFO flush, shifting Stream 0x01 +1 event ahead of sibling streams across all "
            "15 subsequent readout bursts. Across the companion 212,418-frame strobe_delay.txt.gz capture (44 SCTDAQ runs), streaming dissection decodes 16-bit ABCN/BCC "
            "command bitstreams (11,434-MOSFET ABCN/BCC to 130nm ABC130+HCC) and isolates 6 physical GMII 0x6501 / 0x87ee byte-slips."
        ),
        _render_case_table(
            ["Capture / Frame", "Wire Header & Sequence", "CRC-16 / Opcode State", "Forensic Root Cause & Impact"],
            [
                [("Slice #1..#1740 (Live 4000..5739)", True), ("EtherType 0x8765 · lockstep", True), ("CCITT 0x1021 CRC OK", True), ("N_orig = hsio_seq + host_seq + 1 holds exactly", False)],
                [("Saved #1741 (Live Frame 5740)", True), ("e0:dd:cc:bb:aa:00 -> Host", True), ("0xd000 UNSOLICITED_PRE_ACK", True), ("77 us FPGA FIFO flush race before host ACK", False)],
                [("Saved #1742..#2001 (15 Bursts)", True), ("Stream 0x01 vs Sibling Streams", True), ("CCITT 0x1021 CRC OK", True), ("Stream 0x01 permanently shifted +1 event ahead", False)],
                [("strobe_delay.txt.gz (212,418 frms)", True), ("6 frames w/ 0x6501 or 0x87ee", True), ("GMII_MAC_ETHERTYPE_SLIP", True), ("1-byte physical GMII RX clock-domain byte-slip", False)],
                [("ABCN / BCC Serialized Stream", True), ("110 L1A · 101 0111 Slow Write", True), ("Calib_StrobeDelay / Threshold", True), ("44 runs · 11,434-FET ABCN/BCC -> 130nm ABC130+HCC", False)],
            ],
        ),
        "ablation daq wireshark_funny_packet_5740.pcap --json && ablation daq strobe_delay.txt.gz --max-packets 128 --json",
        "CASE STUDY 02 CLI VERIFICATION RECEIPT (COMMIT 62ebc564eca6)",
        (
            '{\n'
            '  "case_study": "02_hsio_0x8765_packet_5740_and_gmii_slips",\n'
            '  "pcap_digest": "d5242173f9bf",\n'
            '  "frames_analyzed": 2001,\n'
            '  "sequence_formula": "N_orig = hsio_seq + host_seq + 1",\n'
            '  "anomalous_frame": {"saved_packet": 1741, "live_frame": 5740, "inter_frame_us": 77, "opcode": "0xd000", "anomaly": "UNSOLICITED_PRE_ACK_DATA", "stream_01_offset": "+1 across 15 bursts"},\n'
            '  "strobe_delay_stream": {"total_frames": 212418, "gmii_slips": 6, "slipped_ethertypes": ["0x6501", "0x87ee"]},\n'
            '  "unit_tests": "83/83 PASS"\n'
            '}'
        ),
    )

    cs3 = _render_case_study(
        [
            "CASE STUDY 03 · ZYNQMP, AXI/UIO & RING-0 PCIE DMA",
            "4.32 GB ROOTFS · 13/13 UIO · 1,412 BAR REGS · 35 LTX",
            "FIT + ROOTFS + HWMAP + AXIMAP + DAQ + LTX",
            "93/93 & 163/163 TESTS PASS",
        ],
        (
            "Across the Zynq UltraScale+ XCZU4EG EMP TE0807 embedded Linux stack, ablation rootfs, fit, and hwmap stream a 4.32 GB (122,813-entry) rootfs tar archive "
            "without unpacking to disk, isolating a 2,090,907-byte raw PL bitstream payload delta between BOOT.BIN and hot-loaded .bit.bin, flagging unsigned U-Boot FIT "
            "configurations, and recovering /dev/i2c-13 (Si5345 clock) and /dev/i2c-5 (SFP+ transceiver) buses. Four-layer ablation aximap correlation reconciles 13/13 "
            "Linux .dtbo generic-uio nodes (12 emp_lpgbt 10.24 Gbps GTHE4 links at 0xA0000000..0xA00B0000 + emp_itkspp2_interface at 0xA00C0000, GIC SPI 89..108) against "
            "Vivado .bd JSON, VHDL register banks, 422 rootfs ELFs, and /root/s-EMPT executing chmod go+rw /dev/uio*."
        ),
        (
            "Extending into host PCIe readout and silicon debug fabrics, ablation daq parses 37 FELIX regmap YAML schemas without PyYAML (v5.5: 1,412 BAR0/1/2 registers, "
            "4,924 bitfields across 870 HDL files) and audits wupper / cmem_rcc Linux kernel drivers, uncovering unvalidated remap_pfn_range() physical PFN mapping in "
            "wupper_mmap() (a ring-0 /dev/mem equivalent on world-writable 0666 device nodes) plus cross-PID DMA pool access and KASLR pointer leaks. In parallel, "
            "ablation ltx audits 35 Track 4 Vivado/ChipScope .ltx/.cdc manifests (41 fleet-wide), recovering 8,684 internal RTL bits (40.079679 MHz LHC clock) and "
            "40 runtime-writable AXIS_VIO_V1 injection nets mapped at Versal NoC debug hub 0x000003FFC0000000."
        ),
        _render_case_table(
            ["Subsystem / Target", "Physical Aperture or Bus", "Scale / Verified Count", "Security or Architectural Finding"],
            [
                [("ZynqMP Rootfs & XCZU4EG PL", True), ("BOOT.BIN vs .bit.bin + FIT", True), ("4.32 GB · 122,813 entries", True), ("2,090,907-byte raw PL diff; unsigned FIT image.ub", False)],
                [("EMP I2C Hardware Buses", True), ("/dev/i2c-13 & /dev/i2c-5", True), ("422 ARM64 ELFs scanned", True), ("Si5345 PLL clock tree + SFP+ optical monitoring", False)],
                [("12x emp_lpgbt + itkspp2", True), ("0xA0000000..0xA00C0000", True), ("13/13 DTBO UIO & GIC 89..108", True), ("/root/s-EMPT runs chmod go+rw /dev/uio* (0666)", False)],
                [("FELIX / Wupper Regmap v5.5", True), ("PCIe BAR0 / BAR1 / BAR2", True), ("1,412 regs · 4,924 bitfields", True), ("37 YAML schemas + 870 HDL files audited in stdlib", False)],
                [("wupper.ko & cmem_rcc.ko", True), ("/dev/wupper & /dev/cmem_rcc", True), ("22 kernel driver findings", True), ("Unchecked remap_pfn_range() on 0666 nodes + KASLR leak", False)],
                [("Vivado LTX & ChipScope CDC", True), ("0x000003FFC0000000 NoC Hub", True), ("35 manifests · 8,684 RTL bits", True), ("40 runtime-writable AXIS_VIO_V1 control injection nets", False)],
            ],
        ),
        "ablation aximap emp_rootfs.tar --prefix home/dummyuser/emp-firmware --json && ablation daq felix-source --json && ablation ltx fpga_dir --json",
        "CASE STUDY 03 CLI VERIFICATION RECEIPT (COMMITS ca6282b49133, d9ba018d2d44, 62ebc564eca6)",
        (
            '{\n'
            '  "case_study": "03_zynqmp_uio_wupper_dma_and_ltx_debug_hubs",\n'
            '  "zynqmp_rootfs": {"tar_gb": 4.32, "entries": 122813, "pl_diff_bytes": 2090907, "i2c": ["/dev/i2c-13 (Si5345)", "/dev/i2c-5 (SFP+)"]},\n'
            '  "axi_uio_reconciliation": {"matched": "13/13", "unmapped": 0, "range": "0xA0000000..0xA00C0000", "gic_spi": "89..108", "elfs": 422, "uio_mode": "0666 via /root/s-EMPT"},\n'
            '  "wupper_pcie_dma": {"bar_registers": 1412, "bitfields": 4924, "findings": 22, "critical": "DAQ-DRV-ARBITRARY-PHYS-MMAP"},\n'
            '  "ltx_debug_probes": {"track4_manifests": 35, "rtl_bits": 8684, "writable_vio_nets": 40, "noc_debug_hub": "0x000003FFC0000000"}\n'
            '}'
        ),
    )

    cs4 = _render_case_study(
        [
            "CASE STUDY 04 · 4-SLR VERSAL ACAP SILICON",
            "VPK180 ccbec5f2a75c & 4x GCM4 XSA (948.51 MB)",
            "ABLATION XSA (XCVP1802 SSIT + MICROBLAZE)",
            "189 / 189 TESTS PASS · 85de4c23b839",
        ],
        (
            "Versal Premium xcvp1802 ACAP designs distribute programmable logic, NoC routers, and GTM transceivers across four Stacked Silicon Interconnect (SSIT) "
            "Super Logic Regions (SLR0..SLR3). Streaming VPK180 project-spec.tar.gz (ccbec5f2a75c, 92.15 MB, 147 files, xcvp1802-lsvc4072) and four Vivado 2025.2 "
            "production gcm4_*.xsa containers (948.51 MB uncompressed, xcvp1802-vsva5601) with DTD/XXE-safe XML parsers, ablation xsa reconciles 31,256 CDO v2.0 "
            "configuration commands and 21 SsitSyncSlaves master-to-slave die synchronization barriers."
        ),
        (
            "Comparing hardware handoffs reveals exact architectural scaling from single-SLR bring-up (64 KiB ipb_axi at 0x201_0000_0000 and 2 SLR0 RAMB36 blocks at "
            "X2Y48..49) to full 4-SLR production readout (4x per-SLR ipb_axi_slr0..3 endpoints at 0x202_0000_0000..0x203_0000_0000 and 410 Core1990 240-link RAMB36 "
            "FIFOs placed across SLR0, SLR2, and SLR3 in dual-schema .mmi maps). Because Capstone 5 lacks MicroBlaze support, ablation xsa includes a pure-stdlib "
            "EM_MICROBLAZE decoder and recursive-descent CFG builder, recovering 99.88% of plm.elf .text (0xF0200000, 722 symbols, 366 CFG functions, 21 SSIT + 63 "
            "hardware crypto routines) and 100.00% of psm_fw.elf .text (0xFFC00000, 187 CFG functions), alongside 6 PetaLinux boot and rootfs findings."
        ),
        _render_case_table(
            ["Versal Layer / Artifact", "Target Address or Die", "VPK180 Baseline (ccbec5f2a75c)", "Production 4x GCM4 Scaling / Audit"],
            [
                [("Silicon & SSIT CDO v2.0", True), ("SLR0..SLR3 (xcvp1802)", True), ("31,256 CDO cmds · 21 SsitSyncSlaves", True), ("4x Vivado 2025.2 XSA (948.51 MB uncompressed)", False)],
                [("64-Bit NoC IPbus Apertures", True), ("0x201_0000_0000 -> 0x203_...", True), ("1x 64 KiB ipb_axi @ 0x20100000000", True), ("4x ipb_axi_slr0..3 @ 0x20200000000..0x20300000000", True)],
                [("Dual-Schema .mmi BRAM Map", True), ("RAMB36 Tile Coordinates", True), ("2 RAMB36 in SLR0 (X2Y48..X2Y49)", True), ("410 Core1990 240-link RAMB36 across SLR0/2/3", False)],
                [("PMC PLM Firmware (plm.elf)", True), ("0xF0200000 (EM_MICROBLAZE)", True), ("99.88% .text · 722 syms · 366 CFG", True), ("21 XPlmi_Ssit* barriers + 63 XSecure_* routines", False)],
                [("FPD PSM Firmware (psm_fw.elf)", True), ("0xFFC00000 (EM_MICROBLAZE)", True), ("100.00% .text decode · 187 CFG funcs", True), ("Complete power/domain IPI handler CFG recovery", False)],
                [("PetaLinux project-spec Audit", True), ("BIF / inetd / U-Boot env", True), ("6 static boot & rootfs findings", True), ("Unauth BIF, root telnetd/ftpd -w, sysmon override", False)],
            ],
        ),
        "ablation xsa project-spec.tar.gz --json && ablation xsa gcm4_xcvp1802.xsa --json",
        "CASE STUDY 04 CLI VERIFICATION RECEIPT (COMMIT 85de4c23b839)",
        (
            '{\n'
            '  "case_study": "04_versal_4slr_xcvp1802_ssit_and_microblaze_plm_psm",\n'
            '  "vpk180_archive": {"digest": "ccbec5f2a75c", "size_mb": 92.15, "files": 147, "cdo_commands": 31256, "ssit_sync_slaves": 21},\n'
            '  "noc_and_mmi_scaling": {"vpk180": "1x ipb_axi @ 0x20100000000 (2 RAMB36)", "gcm4_fleet": "4x ipb_axi_slr0..3 @ 0x20200000000..0x20300000000 (410 RAMB36)"},\n'
            '  "microblaze_firmware": {"plm_elf": {"ram": "0xF0200000", "decode_pct": 99.88, "symbols": 722, "cfg_funcs": 366}, "psm_fw_elf": {"ram": "0xFFC00000", "decode_pct": 100.0, "cfg_funcs": 187}},\n'
            '  "petalinux_findings": 6,\n'
            '  "unit_tests": "189/189 PASS"\n'
            '}'
        ),
    )

    matrix_cards = '<div class="grid-3">' + "".join([
        card("Track 1 · Versal 4-SLR XSA & PLM (ablation xsa)",
             "4-SLR xcvp1802 system.xsa, 31,256 CDO v2.0 commands, 21 SsitSyncSlaves barriers, 2 -> 410 RAMB36 .mmi placement, and dual MicroBlaze plm.elf (99.88%) + psm_fw.elf (100%) CFG recovery (189/189 tests)."),
        card("Track 2 · SCADA LabVIEW & STEP 7 (ablation step7 / labview)",
             "LabVIEW 8.2 PE LVAR/DFDS zlib heap recovery -> TCP/102 RFC 1006 CR + S5 FETCH/WRITE (DB10/DB20) -> S7-300 OB1 -> UC FC 1 MC7 disassembly across PIW 272..286 and PQW 10 (118/118 tests)."),
        card("Track 3 · ZynqMP 13-UIO AXI & 4.32 GB Rootfs (ablation aximap)",
             "Zero-unpack 122,813-entry rootfs tar audit, 2,090,907-byte XCZU4EG PL diff, /dev/i2c-13 & /dev/i2c-5 recovery, and 13/13 DTBO generic-uio reconciliation across 422 ARM64 ELFs (93/93 tests)."),
        card("Track 4 · FPGA Fleets & LTX Debug Fabric (ablation ltx)",
             "41/41 Vivado .ltx and ChipScope .cdc manifests (8,684 Track 4 RTL bits, 40 writable VIO nets at 0x000003FFC0000000), 1,294 ITSDAQ bitstreams, and 492-file Virtex-4 PROM equivalence (163/163 tests)."),
        card("Track 5 · 0x8765 Wire & Wupper PCIe DMA (ablation daq)",
             "Frame 5740 77 us 0xd000 pre-ACK FIFO race (Stream 0x01 +1 skew), 212,418-frame GMII byte-slip audit, 1,412 Wupper BAR registers, and ring-0 remap_pfn_range() driver audit (83/83 tests)."),
        card("Scope & Independence Notice",
             MONO_NON_AFFILIATION_NOTICE),
    ]) + "</div>"

    return "\n".join([
        top,
        band("Case Study 1: Supervisory LabVIEW 8.2 PE Heaps to Siemens S7-300 MC7 Bytecode", "End-to-end control-plane reconstruction from stripped Windows PE runtime heaps to PLC peripheral I/O.", cs1, "case-study-1"),
        band("Case Study 2: EtherType 0x8765 Frame-5740 FIFO Race & 212,418-Frame GMII Forensics", "Mathematical sequence invariant derivation and microsecond FPGA FIFO flush isolation on raw layer-2 detector Ethernet.", cs2, "case-study-2"),
        band("Case Study 3: ZynqMP 4.32 GB Rootfs, 13/13 UIO AXI Map & Ring-0 Wupper/LTX Audit", "Zero-unpack embedded Linux streaming, 4-layer FPGA-to-ELF MMIO correlation, PCIe BAR/mmap auditing, and silicon VIO injection.", cs3, "case-study-3"),
        band("Case Study 4: 4-SLR Versal xcvp1802 SSIT Silicon & Dual MicroBlaze PLM/PSM CFG Recovery", "Multi-die CDO barrier synchronization, 64-bit NoC IPbus & BRAM scaling, and pure-Python MicroBlaze firmware control-flow recovery.", cs4, "case-study-4"),
        band("Five-Track Campaign Verification Summary", "646/646 cumulative pure-stdlib unit tests passing across all six deterministic CLI analyzers.", matrix_cards, "five-track-matrix"),
    ])


BODIES = {
    "home": body_home,
    "projects": body_screenshots,
    "ablation": body_store,
    "store": body_store,
    "pricing": body_store,
    "download": body_store,
    "zoe": body_zoe_labs,
    "research": body_zoe_labs,
    "about": body_about,
    "capabilities": body_evidence,
    "evidence": body_evidence,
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
        + '\n  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v48">\n'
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


def sanitize_embed_data_uris(html_doc: str) -> str:
    def _fix(match: re.Match[str]) -> str:
        return re.sub(r"1//(?=[A-Za-z0-9_-]{20,})", "1/\n/", match.group(0))

    return re.sub(r"data:image/webp;base64,[A-Za-z0-9+/=]+", _fix, html_doc)


def render_embed(slug: str, active_nav: str, title: str, desc: str, css: str, app_js: str, with_nav: bool) -> str:
    ctx = Ctx("embed", 0)
    nav = header(ctx, active_nav) + "\n" if with_nav else ""
    foot = footer(ctx)
    canon = f"{LIVE_BASE}/" if slug == "home" else f"{LIVE_BASE}/{slug}"
    body_html = sanitize_embed_data_uris(BODIES[slug](ctx))
    return (
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n'
        + head_common(title, desc, EMBED_CSP)
        + f'  <meta name="nuclide-canonical" content="{canon}">\n'
        + f"  <style>{css}</style>\n</head>\n<body>\n{nav}"
        + '  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v48">\n'
        + body_html
        + f"\n  </main>\n{foot}\n  <script>{safe_inline_script(app_js)}</script>\n</body>\n</html>\n"
    )


def write_sitemap(today: str) -> None:
    primary_slugs = ["home", "projects", "ablation", "zoe", "about"]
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
