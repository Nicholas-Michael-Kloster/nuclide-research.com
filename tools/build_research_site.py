#!/usr/bin/env python3
"""Build the v47 commercial website and Google Sites Full-Page Embeds.

Pure Python 3 standard library. Nuclide emblem, 26 real product screenshots across Home,
Screenshots, Pricing, and Zoe for Labs, click-to-zoom lightbox, immediate pricing, and
interactive local redaction demo.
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
    ("projects", "Screenshots"),
    ("ablation", "Pricing"),
    ("zoe", "Zoe for Labs"),
    ("about", "About"),
]

PAGES = [
    ("home", "index.html", "home",
     "Nuclide Research",
     "Nuclide Workbench: local security analysis and private local AI for engineering teams and research labs."),
    ("projects", "projects/index.html", "projects",
     "Screenshots",
     "Product screenshots of Nuclide Workbench, CLI, ABLATION, KEVLAR, CEROTTO, CryptoGate, Zoe Lab Vault, and Zoe Mobile."),
    ("ablation", "ablation/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench pricing: $299 Pro, $1,995/yr Team / Lab (5 seats), $6,000/yr Enterprise (25 seats)."),
    ("store", "store/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench pricing: $299 Pro, $1,995/yr Team / Lab, $6,000/yr Enterprise."),
    ("pricing", "pricing/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench pricing: $299 Pro, $1,995/yr Team / Lab, $6,000/yr Enterprise."),
    ("download", "download/index.html", "ablation",
     "Pricing",
     "Nuclide Workbench plans and ordering."),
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
     "About",
     "Nuclide Research contact and track record."),
    ("evidence", "evidence/index.html", "about",
     "About",
     "Nuclide Research contact and track record."),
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
        "hook": "Complete Nuclide Workbench for one engineer or researcher.",
        "dark": False,
        "featured": True,
        "cta_label": "Buy Pro · $299",
        "stripe_cta_label": "Checkout · $299",
        "secondary_label": "Configure Order",
        "bullets": [
            "Binary Analysis, AI Tool Firewall, Forensics Ledger, Encryption Auditor, and Private Lab Vault.",
            "Includes Zoe desktop and mobile extras.",
            "Runs locally on Linux, macOS, and Windows.",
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
        "hook": "5 seats with isolated lab workspaces, redaction audit logs, and CI checks.",
        "dark": True,
        "featured": True,
        "cta_label": "Buy Team · $1,995/yr",
        "stripe_cta_label": "Subscribe · $1,995/yr",
        "secondary_label": "Request Quote",
        "bullets": [
            "5 seats for Nuclide Workbench desktop and CLI.",
            "5 isolated Zoe Lab Vault workspaces with local redaction.",
            "Automated security and encryption scans in CI.",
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
        "hook": "25 on-premises seats with custom redaction lists and direct onboarding.",
        "dark": False,
        "featured": False,
        "cta_label": "Order Enterprise · $6,000/yr",
        "stripe_cta_label": "Subscribe · $6,000/yr",
        "secondary_label": "Net-30 Quote",
        "bullets": [
            "25 seats (expandable) for organizations and research institutes.",
            "Custom redaction wordlists and file-format support.",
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
        '<p>Local security analysis and private lab AI that runs on your own hardware.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Pricing", "btn-primary")}{btn(ctx, "projects", "Screenshots (26)", "btn-secondary")}{btn(ctx, "zoe", "Zoe for Labs", "btn-secondary")}</div>'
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
            "Live mobile captures showing the 3D cortex, MNI152 MRI slices, offline Q&A, and video gallery.",
        ),
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "View All 26 Screenshots", "btn-primary")}{btn(ctx, "ablation", "See Pricing", "btn-secondary")}</div>'

    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">' + "".join(
        f'<div class="proof-card {"proof-card-crit" if crit else "proof-card-high"}">'
        f'<div class="proof-kicker"><span>{cve}</span><span class="{"cvss-pill cvss-crit" if crit else "cvss-pill"}">{sev}</span></div>'
        f'<p class="proof-title">{product}</p><p class="proof-meta">{what}</p></div>'
        for cve, sev, crit, product, what in CVES
    ) + "</div>"

    return "\n".join([
        top,
        band("Inside Nuclide Workbench", "One desktop app and CLI. Click any screenshot to enlarge.", shots_grid, "home-shots"),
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
         "Inspect ELF, Windows PE/PE32+, Mach-O, WASM, and DEX binaries from one local tab."),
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
         "Live Google Pixel captures of the 3D cortex, MNI152 MRI strip, Q&A, and offline videos."),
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
        '<div class="gallery-filter-bar" data-gallery-bar="all-screenshots-grid" role="group" aria-label="Filter product screenshots">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All (16)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="workbench" aria-pressed="false">Workbench GUI (7)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="cli" aria-pressed="false">CLI (3)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="ablation" aria-pressed="false">Binary Explorer (2)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="zoe" aria-pressed="false">Zoe Desktop &amp; Mobile (4)</button>'
        '</div>'
    )

    grid = '<div id="all-screenshots-grid" class="grid-2">' + "".join(
        shot_card(load_shot_data_uri(fn), w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in shots
    ) + '</div>'

    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Screenshots</h1></div>'
        '<p>Real captures from Nuclide Workbench v1.1.0, CLI, ABLATION, and Zoe Desktop and Mobile. Click any screenshot to view full size.</p>'
        f'<div class="cta-row">{btn(ctx, "ablation", "Pricing ($299+)", "btn-primary")}{btn(ctx, "zoe", "10 More 3D Brain & Lab Screenshots", "btn-secondary")}</div>'
        '</section>'
    )

    more_card = (
        '<div class="card">'
        '<h3>Looking for the 3D Brain Observatory &amp; Lab Vault captures?</h3>'
        '<p>Zoe for Labs includes 10 additional live screenshots covering the 3D cortex, Glass X-Ray deep nuclei, live MNI152 MRI slicing, Language Loop circuits, Connectome Neon, CAD Wireframe, anatomical plates, 52 Brodmann areas, and the live redaction demo.</p>'
        f'<div class="cta-row">{btn(ctx, "zoe", "Open Zoe for Labs (11 Screenshots)", "btn-primary")}{btn(ctx, "ablation", "Buy Nuclide Workbench", "btn-secondary")}</div>'
        '</div>'
    )

    return "\n".join([
        top,
        band("Workbench, CLI, Binary Explorer & Mobile", "", filter_bar + grid, "gallery-workbench"),
        band("3D Brain & Lab Observatory", "", more_card, "gallery-more"),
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
        '<p>Every plan includes all Nuclide Workbench tools and runs locally on your machines.</p>'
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
    <div class="summary-row"><span>Includes</span><strong id="summary-scope">1 seat · All 6 tools + Zoe extras</strong></div>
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
    ]) + f'</div><div class="cta-row mt-20">{btn(ctx, "projects", "See All 26 Screenshots", "btn-secondary")}</div>'

    return "\n".join([
        top,
        band("What You Get", "Click any screenshot to enlarge.", included_shots, "store-screenshots"),
        band("On-Site Setup", "", sprint_card, "store-sprint"),
        band("Checkout", "", checkout_html, "store-checkout"),
    ])


def body_zoe_labs(ctx: Ctx) -> str:
    shot_lab = load_shot_data_uri("workbench-lab-vault.webp")

    top = (
        '<section class="page-top">'
        f'<div class="page-title-row">{emblem("page-title-emblem", 42)}<h1>Zoe for Labs</h1></div>'
        '<p>Give every scientist in your lab a local AI workspace. Keep unpublished data in-house, and redact sensitive terms before sharing anything with Anthropic, Google, or OpenAI.</p>'
        f'<div class="cta-row"><a class="btn btn-primary" href="#lab-handoff-demo">Try Redaction Demo {ARROW}</a>{btn(ctx, "ablation", "Lab Pricing ($1,995/yr)", "btn-secondary")}{btn(ctx, "projects", "More Workbench Screenshots", "btn-secondary")}</div>'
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
        '<div class="gallery-filter-bar" data-gallery-bar="zoe-screenshots-grid" role="group" aria-label="Filter Zoe screenshots">'
        '<button type="button" class="filter-pill is-active" data-gallery-filter="all" aria-pressed="true">All (10)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="3d" aria-pressed="false">3D Brain Modes (6)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="atlas" aria-pressed="false">Plates &amp; Atlas (2)</button>'
        '<button type="button" class="filter-pill" data-gallery-filter="qa" aria-pressed="false">Ask Zoe &amp; Mobile (2)</button>'
        '</div>'
    )

    zoe_gallery = zoe_filter + '<div id="zoe-screenshots-grid" class="grid-2">' + "".join(
        shot_card(load_shot_data_uri(fn), w, h, alt, title, desc, cat=cat)
        for cat, fn, w, h, alt, title, desc in zoe_shots
    ) + '</div>'

    steps = '<div class="grid-3">' + "".join([
        card("1. Isolated Local Workspaces",
             "Every person in the lab runs Zoe and 9 specialized helpers locally for sequences, 3D imaging, math, optics, privacy checks, figures, and notes."),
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
        band("3D Brain Observatory & Research Apps", "Click any screenshot to enlarge.", zoe_gallery, "zoe-apps"),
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


def body_evidence(ctx: Ctx) -> str:
    ics_cards = '<div class="grid-3">' + "".join([
        card("Siemens STEP 7 & MC7 (ablation step7)",
             "Pure-Python dBase III/IV (.DBF/.DBT) and bounded S7-300/400 MC7 bytecode analyzer recovering symbols, inter-block call graphs, peripheral I/O, NetPro TSAPs, WinCC HMI surfaces, and online/offline container drift."),
        card("NI LabVIEW RSRC & PE (ablation labview)",
             "Pure-Python big-endian RSRC (.vi/.ctl/.llb) and standalone Windows PE LVAR executable analyzer with bounded zlib heap decompression, BDPW lock checks, subVI dependency graphs, and RFC 1006 frame extraction."),
        card("CERN ISOLDE Archive Verification",
             "Verified read-only across HRS slit control (009556219900, 19 blocks, 30 symbols, 12 MC7 call edges) and ISCOOL RFQ control (065ecdf289c3, 18 VIs, TCP/102 RFC 1006 FETCH/WRITE to DB10/DB20; Ablation commit aa21afef01a0, 118/118 tests passing)."),
    ]) + "</div>"
    fpga_cards = '<div class="grid-3">' + "".join([
        card("Xilinx LTX & ChipScope CDC (ablation ltx)",
             "Pure-Python Vivado JSON/XML .ltx and ISE ChipScope .cdc debug-probe analyzer recovering RTL bus slices, 64-bit Versal AXI_DEBUG_HUB_V1 NoC MMIO windows, runtime-writable VIO control injection nets, reference clock domains, and sibling .bit/.pdi correlations."),
        card("ITSDAQ & GEP Versal Fleet Audit",
             "Verified read-only across 41/41 debug-probe manifests (0 errors, 8,684 Track 4 RTL bits, 40 writable VIO probes at 0x3FFC0000000, 40.079679 MHz LHC clock), 1,294 ITSDAQ bitstreams + 22 .mcs PROMs (3 flash bus modes), and 85 GEP Versal tarballs, 19 PDIs, and 12 streamed .wic.gz images."),
        card("HSIO Virtex-4 Streaming Verification",
             "Bounded streaming verification of hsio_all.tar.gz (ec27b926fbc0, 492 files: 309 .bit + 183 .mcs, 2.20 GB) across Virtex-4 XC4VFX60 (0x01EB4093) and XC4VFX100 (0x01EE4093) with 100% bit-reversed PROM equivalence (Ablation commit d9ba018d2d44, 163/163 tests passing)."),
    ]) + "</div>"
    axi_cards = '<div class="grid-3">' + "".join([
        card("Xilinx AXI & DTBO UIO (ablation aximap)",
             "Pure-Python Vivado .bd JSON/XML, .tcl address-segment, IEEE 1685 IP-XACT component.xml, VHDL/Verilog AXI-Lite register-package, and Linux .dtbo generic-uio correlator with userland ELF consumer linkage."),
        card("EMP TE0807 13-UIO AXI Reconciliation",
             "Verified read-only across 13/13 DTBO generic-uio apertures (0 unmapped, 13/13 GIC SPI matches: 12 emp_lpgbt channels at 0xA0000000..0xA00B0000 on 12 GTHE4 10.24 Gbps links + emp_itkspp2_interface at 0xA00C0000) and 3-way XCZU4EG FPGA Manager hot-load."),
        card("422-ELF Rootfs & Custom ARM64 Audit",
             "Partitioned 383 inventory ELFs (290 vendor agent + 90 device blobs + 3 /usr/local/bin) plus 39 userland ELFs across libuio.so, AMAC_Test, PeekPokeUio, and endeavourTest, flagging world-writable /dev/uio0..12 MMIO (Ablation commit ca6282b49133, 93/93 tests passing)."),
    ]) + "</div>"
    daq_cards = '<div class="grid-3">' + "".join([
        card("HSIO 0x8765 & Wupper DAQ (ablation daq)",
             "Pure-Python CERN HSIO EtherType 0x8765 PCAP and Wireshark .txt/.txt.gz dissector with CCITT 0x1021 CRC-16 and ABCN/BCC bitstream decoding, paired with a pure-stdlib FELIX regmap YAML and Linux PCIe/DMA driver ioctl/mmap auditor."),
        card("Wire Capture & GMII FIFO Forensics",
             "Solved wireshark_funny_packet_5740.pcap (d5242173f9bf, 2,001 frames, slice 4000..6000: saved #1741 = live Frame 5740, sole unsolicited 0xd000 pre-ACK flush shifting Stream 1 +1 across 15 bursts) and 212,418-frame strobe_delay.txt.gz (6 GMII 0x6501/0x87ee byte-slips)."),
        card("FELIX/Wupper DMA & Strip ASIC Lineage",
             "Audited 37 regmap schemas (v5.5: 1,412 BAR0/1/2 regs, 4,924 bitfields), 870 HDL files, and 22 wupper/cmem_rcc findings (unchecked remap_pfn_range and 0666 DMA/XVC nodes), plus 44 ABCNx* SCTDAQ runs and ABCN/BCC (11,434 MOSFETs) to 130nm ABC130+HCC (Ablation commit 62ebc564eca6, 83/83 tests passing)."),
    ]) + "</div>"
    xsa_cards = '<div class="grid-3">' + "".join([
        card("Versal XSA, MMI & PLM/PSM (ablation xsa)",
             "Pure-Python DTD/XXE-safe Xilinx .xsa/.hwh/.bda NoC/AXI mapper, dual-schema .mmi BRAM placer, little/big-endian EM_MICROBLAZE plm.elf and psm_fw.elf CFG analyzer, 4-SLR SSIT PDI/CDO/RNPI/RCDO reconciler, and PetaLinux project-spec security auditor."),
        card("VPK180 4-SLR SSI & MicroBlaze Audit",
             "Verified read-only across project-spec.tar.gz (ccbec5f2a75c, 92.15 MB, 147 files, xcvp1802-lsvc4072, 64 KiB ipb_axi at 0x20100000000, 2 SLR0 RAMB36 at X2Y48..49, 31,256 CDO commands with 21 SsitSyncSlaves barriers), plm.elf (722 funcs, 366 CFG funcs, 21 SSIT + 63 crypto routines), psm_fw.elf (100% decode, 187 CFG funcs), and 6 PetaLinux findings."),
        card("GEP GCM4 Fleet & 5-Track Completion",
             "Compared VPK180 against 4 Vivado 2025.2 gcm4_*.xsa archives (948.51 MB uncompressed, xcvp1802-vsva5601, 4x per-SLR ipb_axi_slr0..3 at 0x20200000000..0x20300000000, 410 Core1990 240-link RAMB36 FIFOs across SLR0/2/3), completing all 5 sequential tracks and 6 pure-stdlib CLI analyzers (Ablation commit 85de4c23b839, 189/189 tests passing)."),
    ]) + "</div>"
    return "\n".join([
        body_about(ctx),
        band("Industrial Control & Archive Verification", "Static PLC and supervisory binary verification with automatic personal-name redaction.", ics_cards, "ics-verification"),
        band("FPGA Debug-Probe & Fleet Verification", "Read-only bitstream, Versal PDI, U-Boot FIT, and debug-fabric auditing across multi-generation detector electronics.", fpga_cards, "fpga-verification"),
        band("ZynqMP AXI UIO & Rootfs Verification", "Four-layer Vivado Block Design, IP-XACT/VHDL register map, DTBO overlay, and custom ARM64 ELF correlation.", axi_cards, "axi-uio-verification"),
        band("HSIO Wire Protocol, Wupper PCIe DMA & Strip ASIC Verification", "Layer-2 0x8765 Ethernet capture forensics, ring-0 PCIe DMA kernel-driver auditing, and front-end silicon evolution.", daq_cards, "hsio-wupper-verification"),
        band("Versal 4-SLR XSA, MicroBlaze PLM/PSM & 5-Track Campaign Verification", "Multi-SLR hardware-handoff reconciliation, MicroBlaze platform-management CFG recovery, and full five-track campaign sign-off.", xsa_cards, "versal-xsa-verification"),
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
        + '\n  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v47">\n'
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
        + '  <main id="main" class="page-shell" data-nuclide-release="v35" data-nuclide-build="v47">\n'
        + BODIES[slug](ctx)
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
