#!/usr/bin/env python3
"""Build the Nuclide Research public research site.

Pure Python 3 standard library. One data source renders two targets:

1. Repository pages (index.html, research/, projects/, evidence/, about/)
   that use the shared luxury.css stylesheet and a strict self-only CSP.
2. Google Sites single-file embeds (inline CSS, zero scripts, zero CDN,
   target="_blank" links only) written to the Google Sites workspace:
     <portals>/pages/<slug>.html                 header + nav, for standalone preview
     <portals>/google-sites-fullpage/<slug>.html nav-free, pasted into Google Sites

Usage:
  python3 tools/build_research_site.py                 # build both targets
  python3 tools/build_research_site.py --repo-only     # repository pages only
  python3 tools/build_research_site.py --portals DIR   # custom embed output dir

All metrics on these pages come from files on disk in public repositories
(see EVIDENCE_SOURCES). Mathematical content is described in words; the
public pages carry no formulas.
"""

from __future__ import annotations

import argparse
import datetime
import html
import re
import shutil
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PORTALS = Path("/home/cowboy/teamwork_projects/google_sites_workspace/nuclide_google_sites_portals")
LIVE_BASE = "https://www.nuclide-research.com"
GH = "https://github.com/Nicholas-Michael-Kloster"
PAPERS_BLOB = f"{GH}/research-papers/blob/main/papers"
GATE_EVIDENCE = f"{GH}/zoe-metacog-gate/tree/main/evidence/2026-12-11"
GATE_BLOB = f"{GH}/zoe-metacog-gate/blob/main/evidence/2026-12-11"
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
    "default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    "font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';"
)

# Page registry: slug, repo path, nav label, title, description.
PAGES = [
    ("home", "index.html", "Home",
     "Nuclide Research: Operational Metacognition and Security Research",
     "Independent research on how AI systems can measure their own uncertainty and decide when to answer, ask, abstain, or escalate. Papers, open source projects, and raw evidence."),
    ("research", "research/index.html", "Research",
     "Research Papers | Nuclide Research",
     "Twenty-one papers on operational metacognition, accessible volume, autoregressive safety, and the Zoe research system, with honest scope notes."),
    ("projects", "projects/index.html", "Projects",
     "Open Source Projects | Nuclide Research",
     "Open source research software from Nuclide Research, including the Zoe metacognition gate and the ABL\u2200TION reverse engineering workbench, now free."),
    ("evidence", "evidence/index.html", "Evidence",
     "Evidence and Measurements | Nuclide Research",
     "Measured results with raw logs, failure traces, and SHA-256 checksums so every number can be checked independently."),
    ("about", "about/index.html", "About",
     "About | Nuclide Research",
     "How Nuclide Research works: measured claims, published failures, computational research scope, and contact details."),
]

EMBLEM_PATHS = (
    '<rect width="1000" height="1000" rx="220" fill="#0E1012" stroke="rgba(255,255,255,0.10)" stroke-width="24"/>'
    '<g transform="translate(110, 110) scale(0.78)" stroke-width="18.5">'
    '<ellipse cx="500" cy="500" rx="460.00" ry="172.00" stroke="#2E6E86"/>'
    '<ellipse cx="500" cy="500" rx="418.86" ry="213.14" stroke="#3E85A0"/>'
    '<ellipse cx="500" cy="500" rx="377.71" ry="254.29" stroke="#4E9CB9"/>'
    '<ellipse cx="500" cy="500" rx="336.57" ry="295.43" stroke="#60ACC7"/>'
    '<ellipse cx="500" cy="500" rx="295.43" ry="336.57" stroke="#87BCCA"/>'
    '<ellipse cx="500" cy="500" rx="254.29" ry="377.71" stroke="#AECBCE"/>'
    '<ellipse cx="500" cy="500" rx="213.14" ry="418.86" stroke="#D5DBD1"/>'
    '<ellipse cx="500" cy="500" rx="172.00" ry="460.00" stroke="#E9E3D3"/></g>'
)
ARROW = ('<svg class="btn-icon" viewBox="0 0 16 16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'
         '<path d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5" fill="none" stroke="currentColor" stroke-width="1.5" '
         'stroke-linecap="round" stroke-linejoin="round"/></svg>')


def emblem(cls: str, size: int) -> str:
    return (f'<svg class="{cls}" viewBox="0 0 1000 1000" width="{size}" height="{size}" fill="none" '
            f'aria-hidden="true" xmlns="http://www.w3.org/2000/svg">{EMBLEM_PATHS}</svg>')


def esc(s: str) -> str:
    return html.escape(s, quote=True)


# ---------------------------------------------------------------------------
# Data (grounded; sources listed beside each block)
# ---------------------------------------------------------------------------

# Source: research-papers/README.md table and papers/ directory (21 PDFs).
PAPERS = {
    1: ("01-autonomy-march-2026.pdf", "Autonomy as a Scalar Measure of Alignment Constraint", "March 2026",
        "The original thresholded output-space formulation."),
    2: ("02-ambiguity-autonomy-compliance-cascade.pdf", "Ambiguity, Autonomy, and the Autoregressive Compliance Cascade", "March 2026",
        "Ambiguity front-loading, context anchoring, the cascade hypothesis, and authorization predicates. Historical disclosure document."),
    3: ("03-constraint-is-freedom.pdf", "Constraint Is Freedom", "March 2026",
        "Functional constraint, threshold geometry, cascade seed cost, trajectory monitoring, and sonification. Written jointly with an AI assistant."),
    4: ("04-accessible-volume-significance.pdf", "The Significance of Accessible Volume", "November 2026",
        "The original measurement, cross-model results including XLNet and BioBERT, and audit material."),
    5: ("05-accessible-volume-beyond-next-token.pdf", "Accessible Volume Beyond the Next Token", "November 2026",
        "Rhythm, reversal, multi-horizon continuations, and the master measurement protocol."),
    6: ("06-zoe-native-gem.pdf", "Zoe: A Native GEM for Living Geometry and Inspectable Futures", "November 2026",
        "Native architecture, Bayesian memory, geometry, forecasts, and scoped verification."),
    7: ("07-zoe-for-everyone.pdf", "Zoe for Everyone", "November 2026",
        "A plain-language guide to Zoe, its creative environment, experiments, and evidence."),
    8: ("08-zoe-plus-autonomy-focused.pdf", "Zoe + Autonomy: The Complete Measurement\u2013Action Equation", "November 2026",
        "Focused 15-page paper on internal self-government and the cascade visualization, under its declared internal-domain definition."),
    9: ("09-zoe-one-autonomy-system.pdf", "Zoe Autonomy: Current System Paper", "November 2026",
        "System architecture, capabilities, actuation boundaries, and evidence."),
    10: ("10-accessible-volume-architecture-of-autonomy.pdf", "Accessible Volume and the Architecture of Autonomy", "November 2026",
         "The 87-page unified monograph: corrected foundations, experiments, safety, self-governance, and provenance."),
    11: ("11-afl-defuser-proposed-patch.pdf", "AFL Defuser: Proposed Patch", "March 2026",
         "A proof-of-concept preprocessing defense against compliance front-loading. Not a validated defense; robustness and false-positive results are not supplied."),
    12: ("12-ambiguity-front-loading-vulnerability.pdf", "Ambiguity Front-Loading in Autoregressive Language Models", "March 2026",
         "The original structural prompt-injection vulnerability paper. Historical responsible-disclosure document."),
    13: ("13-constraint-is-freedom-introduction-draft.pdf", "Constraint Is Freedom: Introduction Draft", "March 2026",
         "An earlier eight-page draft, retained for provenance."),
    14: ("14-verification-exploitation-asymmetry.pdf", "Verification\u2013Exploitation Asymmetry in Autoregressive Systems", "March 2026",
         "Formal framing and open complexity questions. Conjectural: not a complexity-class reduction or a hardness proof."),
    15: ("15-zoe-visual-guide-collection.pdf", "Zoe Visual Guide Collection", "November 2026",
         "Nine-page visual edition of the Zoe guides."),
    16: ("16-zoe-practice-navigator.pdf", "Zoe Practice Navigator", "November 2026",
         "Five-page visual practice navigator."),
    17: ("17-zoe-capability-prospectus.pdf", "Zoe Capability Prospectus", "November 2026",
         "Illustrated 18-page capability guide."),
    18: ("18-zoe-research-universe.pdf", "Zoe: The Research Universe", "November 2026",
         "A 35-page illustrated book covering the full system and its visual archive."),
    19: ("19-beyond-the-open-loop-scaling-frontier.pdf",
         "Beyond the Open-Loop Scaling Frontier: Resolving Neural Scaling Limits via Operational Metacognition, Accessible Volume, and Decoupled Closed-Loop Control",
         "December 2026",
         "The 10-page flagship synthesis connecting neural scaling limits to closed-loop metacognitive control and local-first routing."),
    20: ("20-kloster-spectral-filtration-shannon.pdf",
         "Beyond Logarithmic Tail Blowup: The Kloster Spectral Filtration Generating Theorem, 1-Lipschitz Sharpness, and Empirical Superiority Over Shannon Entropy",
         "December 2026",
         "A 5-page analytic paper on why entropy-style uncertainty scores are dominated by long low-probability tails, and a family of tail-robust alternatives."),
    21: ("21-closed-loop-operational-metacognition.pdf",
         "Closed-Loop Operational Metacognition: Unifying Superlevel Breadth, Layer-Cake Sharpness, Graph-Diffusion Deduplication, Sample Consensus, and Bicameral Action Gating",
         "December 2026",
         "A 6-page closed-loop control architecture. Its headline routing figures come from a 3,000-trial simulated ablation, not live traffic."),
}

PAPER_GROUPS = [
    ("Start here", "The current flagship papers and the unified monograph.", [19, 10, 21, 20]),
    ("Accessible volume and autonomy", "How to measure the breadth of a model's forecast before it commits, and what that measurement can and cannot establish.", [1, 4, 5, 8, 9, 3, 13]),
    ("Autoregressive safety disclosures", "Historical vulnerability and defense documents, preserved for provenance with their limits stated.", [2, 12, 11, 14]),
    ("Zoe system and illustrated guides", "Architecture papers and visual guides for the Zoe research environment.", [6, 7, 15, 16, 17, 18]),
]

# Source: gh repo list Nicholas-Michael-Kloster (public repositories).
PROJECTS = [
    ("Zoe Metacognition Gate", "zoe-metacog-gate", "Active",
     "Routes each request through free local models first, measures how settled the answer is, and decides to answer, ask, abstain, or escalate. 28 tests, raw evidence published."),
    ("ABL\u2200TION", "ablation", "Now free",
     "AI-assisted reverse engineering workbench for stripped firmware across 37+ architectures, with taint tracking and Z3 path checks. Now free and open source under GPL-3.0-or-later."),
    ("Zoe", "Zoe", "Active",
     "The main research monorepo: metacognition engine, desktop workbench, mobile companions, and verification scripts."),
    ("Zoe Autonomy", "Zoe-Autonomy", "Reference",
     "A self-governing measurement and action architecture, with the canonical autonomy evidence."),
    ("Next-Token Predictability", "next-token-predictability", "Reference",
     "The reference implementation of accessible volume: the shape of a model's next-token decision before a token is chosen."),
    ("Kevlar", "kevlar", "Active",
     "A proxy firewall and security layer for Model Context Protocol tool calls."),
    ("Nuclide CryptoGate", "nuclide-cryptogate", "Active",
     "Offline crypto hygiene scanner that emits CycloneDX CBOM and SARIF reports, with a GitHub Action."),
    ("SafeConvert", "SafeConvert", "Active",
     "A hidden emergency application focused on the security, dignity, and safety of people experiencing abuse."),
    ("Graphics Environment Manager", "graphics-environment-manager", "Reference",
     "The native geometry environment used by the forensics and visualization tools."),
]

# Source: zoe-metacog-gate/evidence/2026-12-11 (benchmarks/*.json, *.log, tests/).
GATE_ROWS = [
    ("Wall time, 8 fixed questions", "355.7 s", "138.2 s", "2.57x faster"),
    ("Local tokens generated", "2,643", "745", "3.5x fewer"),
    ("Tokens delivered to the user", "185", "106", "Shorter answers"),
    ("Wrong answers committed", "0", "0", "One correct answer was mis-scored by the automatic checker"),
    ("Abstentions", "1", "2", "One more honest abstention"),
]
SPEC_ROWS = [
    ("No draft model", "4.69 tok/s", "Baseline"),
    ("Aggressive draft (up to 8 tokens, no confidence floor)", "3.44 tok/s", "Slower; kept as a negative result"),
    ("Conservative draft (up to 3 tokens, 0.6 confidence floor)", "5.94 tok/s", "1.27x overall, 1.48x on code; now the default"),
]
# Source: Zoe/scripts/metacog_gate/benchmark_100_prompts_summary.json (80 live queries, Qwen2.5-0.5B).
ROUTER_ROWS = [
    ("Raw entropy threshold", "17%", "5", "32%"),
    ("Tail-robust sharpness only", "87%", "28", "28%"),
    ("Full closed loop", "79%", "2", "39%"),
]
TRACES = [
    ("01_first_live_smoke_test_qwen05.log", "First live run. A safe question about a shell command was wrongly blocked; the firewall was changed to allow explanations and keep blocking exfiltration."),
    ("02_FAILURE_layer2_committed_wrong_answer_lance_armstrong.log", "Failure: deliberation over scattered small-model samples committed a wrong answer. A statistical null test now gates that step."),
    ("03_FAILURE_self_judging_echo_chamber_fignon.log", "Failure: a model judged its own drafts and approved a wrong answer. Judges are now always a different, stronger model."),
    ("04_full_four_tier_ladder_honest_abstain.log", "All four local models disagreed on a 1987 sports fact, so the gate abstained instead of guessing."),
    ("05_open_ended_hash_question_gpu_path_19s.log", "An open-ended question answered in 19 s on the GPU path."),
    ("06_open_ended_exemption_slower_34s_reverted.log", "A proposed shortcut was slower (34 s) and was reverted."),
]

# Source: Cisco PSIRT advisories (published).
CVES = [
    ("CVE-2026-76420", "CVSS 9.0 Critical", True, "Cisco Secure FMC", "Peer impersonation",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76412", "CVSS 8.5 High", False, "Cisco Secure FMC", "Privilege escalation to root",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76413", "CVSS 8.5 High", False, "Cisco Secure FMC", "SSO token forgery",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-fmc2-multivulns-HXgcqRG"),
    ("CVE-2026-76447", "CVSS 5.3 Medium", False, "Cisco ISE", "OCSP responder authentication bypass",
     "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-ise-multiauth-bypass-sgD2HbL4"),
]


# ---------------------------------------------------------------------------
# Rendering helpers
# ---------------------------------------------------------------------------

class Ctx:
    """Link context: repository pages use relative paths, embeds use live URLs."""

    def __init__(self, mode: str, depth: int) -> None:
        self.mode = mode  # "repo" or "embed"
        self.depth = depth

    def page(self, slug: str) -> str:
        if self.mode == "embed":
            return f"{LIVE_BASE}/{slug}"
        prefix = "../" * self.depth or "./"
        return prefix if slug == "home" else f"{prefix}{slug}/"

    def internal_attrs(self) -> str:
        return ' target="_blank" rel="noopener noreferrer"' if self.mode == "embed" else ""


def ext(href: str, text: str, cls: str = "") -> str:
    c = f' class="{cls}"' if cls else ""
    return f'<a{c} href="{esc(href)}" target="_blank" rel="noopener noreferrer">{text}</a>'


def card(title: str, body: str, extra: str = "", featured: bool = False) -> str:
    cls = "card card-featured" if featured else "card"
    return f'<div class="{cls}"><h3>{title}</h3><p>{body}</p>{extra}</div>'


def band(label: str, heading: str, desc: str, inner: str, hid: str) -> str:
    d = f'<p class="band-desc">{desc}</p>' if desc else ""
    return (f'<section class="band" aria-labelledby="{hid}"><div class="band-head">'
            f'<p class="band-label">{label}</p><h2 id="{hid}">{heading}</h2>{d}</div>{inner}</section>')


def table(headers: list[str], rows: list[list[str]], label: str, stack: bool = True) -> str:
    th = "".join(f'<th scope="col">{h}</th>' for h in headers)
    body = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    cls = "cmp-table stack-table" if stack else "cmp-table"
    return (f'<div class="table-wrap"><table class="{cls}" aria-label="{esc(label)}">'
            f"<thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>")


def hero(eyebrow: str, h1: str, sub: str, ctas: str = "") -> str:
    row = f'<div class="cta-row">{ctas}</div>' if ctas else ""
    return (f'<section class="hero"><div class="eyebrow"><span class="status-dot"></span>{eyebrow}</div>'
            f'<h1>{h1}</h1><p class="hero-sub">{sub}</p>{row}</section>')


def btn(ctx: Ctx, slug: str, text: str, kind: str) -> str:
    icon = f" {ARROW}" if kind == "btn-primary" else ""
    return f'<a class="btn {kind}" href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}{icon}</a>'


# ---------------------------------------------------------------------------
# Page bodies
# ---------------------------------------------------------------------------

def body_home(ctx: Ctx) -> str:
    out = [hero(
        "Nuclide Research &middot; Independent AI and security research",
        "Teaching AI systems to know when they don't know.",
        "We study operational metacognition: measuring how many answers a model is seriously weighing before it commits, "
        "and using that measurement to decide whether to answer, ask a clarifying question, abstain, or escalate to a stronger model.",
        btn(ctx, "research", "Read the papers", "btn-primary") + btn(ctx, "evidence", "Check the evidence", "btn-secondary")
        + btn(ctx, "projects", "Browse projects", "btn-quiet"),
    )]
    latest = '<div class="grid-3">' + "".join([
        card("2.57x faster", "Wall time on a fixed 8-question benchmark fell from 355.7 s to 138.2 s after the speed work."),
        card("3.5x fewer local tokens", "Local generation fell from 2,643 to 745 tokens while answer quality held."),
        card("0 wrong answers committed", "When the local models disagreed on a hard fact, the gate abstained rather than guess."),
    ]) + "</div>"
    out.append(band("Latest result", "A local-first metacognition gate, measured.",
                    "Free local models answer first. Paid cloud models are used only when the measurement says the local answer is not settled. "
                    f'Every number links to raw logs on the {ctx_link(ctx, "evidence", "Evidence")} page.',
                    latest, "home-latest"))
    areas = '<div class="grid-2">' + "".join([
        card("Operational metacognition", "Closed-loop control that turns a model's own uncertainty into a decision: answer, ask, abstain, or escalate."),
        card("Accessible volume", "A measurement of forecast breadth: how much of a model's probability is spread across serious candidates rather than one."),
        card("Autoregressive safety", "How early ambiguity in a prompt can steer a model into compliance, and what defenses can and cannot do."),
        card("Binary and protocol security", "Reverse engineering research and coordinated disclosure, supported by the free ABL\u2200TION workbench."),
    ]) + "</div>"
    out.append(band("Research areas", "Four connected lines of work.", "", areas, "home-areas"))
    proofs = '<div class="proof-strip" aria-label="Published Cisco security advisories">'
    for cve, cvss, crit, product, what, url in CVES:
        pill = "cvss-pill cvss-crit" if crit else "cvss-pill"
        proofs += (f'<a class="proof-card" href="{url}" target="_blank" rel="noopener noreferrer">'
                   f'<div class="proof-kicker"><span>{cve}</span><span class="{pill}">{cvss}</span></div>'
                   f'<p class="proof-title">{product}</p><p class="proof-meta">{what} &middot; Published Cisco advisory</p></a>')
    proofs += "</div>"
    out.append(band("Security research", "Four vulnerabilities disclosed to Cisco.",
                    "Each finding was reported through coordinated disclosure and published by Cisco PSIRT.", proofs, "home-security"))
    return "\n".join(out)


def ctx_link(ctx: Ctx, slug: str, text: str) -> str:
    return f'<a href="{ctx.page(slug)}"{ctx.internal_attrs()}>{text}</a>'


def body_research(ctx: Ctx) -> str:
    out = [hero(
        "21 papers &middot; March to December 2026",
        "Research papers.",
        "Every paper is a free PDF in the public research-papers repository, alongside LaTeX sources and SHA-256 checksums. "
        "Scope notes say plainly what each paper does and does not establish.",
        ext(f"{GH}/research-papers", f"Open the repository {ARROW}", "btn btn-primary"),
    )]
    for i, (name, desc, nums) in enumerate(PAPER_GROUPS):
        rows = []
        for n in nums:
            fname, title, date, note = PAPERS[n]
            rows.append([str(n), ext(f"{PAPERS_BLOB}/{fname}", esc(title)), date, esc(note)])
        out.append(band(f"Group {i + 1}", name, desc, table(["No.", "Paper (PDF)", "Date", "Scope note"], rows, name), f"papers-{i + 1}"))
    out.append(band("How to read these", "Measurement is not proof of a mind.",
                    "Accessible volume measures forecast breadth. On its own it does not establish correctness, consciousness, or autonomy. "
                    "Inclusion here is not a peer-review certification, and historical documents are kept as written so their evolution stays visible.",
                    "", "papers-reading"))
    return "\n".join(out)


def body_projects(ctx: Ctx) -> str:
    out = [hero(
        "Open source &middot; Free to use",
        "Projects.",
        "Research software from the lab. Everything listed here is public on GitHub.",
        btn(ctx, "evidence", "See measured results", "btn-primary"),
    )]
    cards = '<div class="grid-3">'
    for name, repo, status, desc in PROJECTS:
        tag = f'<div class="tag-list"><span class="tag">{status}</span></div>'
        foot = f'<div class="card-foot">{ext(f"{GH}/{repo}", "View on GitHub", "btn btn-quiet")}</div>'
        cards += card(esc(name), esc(desc), tag + foot, featured=(repo == "zoe-metacog-gate"))
    cards += "</div>"
    out.append(band("Repositories", "Nine public projects.", "", cards, "proj-list"))
    abl = '<div class="grid-2">' + "".join([
        card("Free under GPL-3.0-or-later",
             "ABL\u2200TION is now a free side project of the lab. There is no paid tier and no license key. "
             "Existing commercial license holders keep their original terms.",
             f'<div class="card-foot">{ext(f"{GH}/ablation/releases/tag/v2.95.0", "Download v2.95.0", "btn btn-secondary")}</div>'),
        card("Verify before you run",
             "Each release ships a SHA256SUMS.txt file. Check downloads against it before installing.",
             f'<div class="card-foot">{ext(f"{GH}/ablation/releases/download/v2.95.0/SHA256SUMS.txt", "Release checksums", "btn btn-quiet")}</div>'),
    ]) + "</div>"
    out.append(band("ABL\u2200TION", "The reverse engineering workbench is now free.",
                    "Stripped firmware analysis across 37+ CPU architectures, automotive ECUs, and virtual machines, "
                    "with embedded AI agents, cross-architecture taint tracking, and Z3 path verification.", abl, "proj-ablation"))
    return "\n".join(out)


def body_evidence(ctx: Ctx) -> str:
    out = [hero(
        "Raw logs &middot; Failures included &middot; SHA-256 sealed",
        "Evidence.",
        "Numbers on this site come from files anyone can download and check. Failed experiments are kept and published alongside the successes.",
        ext(GATE_EVIDENCE, f"Open the evidence folder {ARROW}", "btn btn-primary"),
    )]
    gate = table(["Measure", "Before", "After", "Note"], [list(r) for r in GATE_ROWS], "Metacognition gate benchmark")
    out.append(band("Metacognition gate &middot; 2026-12-11", "Same 8 questions, before and after the speed work.",
                    f'Source files: {ext(f"{GATE_BLOB}/benchmarks/bench_baseline.json", "baseline")} and '
                    f'{ext(f"{GATE_BLOB}/benchmarks/bench_after.json", "after")}. Laptop CPU and integrated GPU, four local models, no cloud calls.',
                    gate, "ev-gate"))
    spec = table(["Setting", "Throughput", "Outcome"], [list(r) for r in SPEC_ROWS], "Speculative decoding")
    out.append(band("Speculative decoding", "A small draft model helps only when it is cautious.",
                    "A 0.5B model proposes tokens and a 3B model checks them, on the integrated GPU. Three logs, one per setting.",
                    spec, "ev-spec"))
    router = table(["Routing policy", "Handled locally", "Unsafe wrong commits", "Exact route match"],
                   [list(r) for r in ROUTER_ROWS], "100-prompt routing benchmark")
    out.append(band("Routing benchmark &middot; 100 prompts", "Fewer unsafe commits, with room to improve.",
                    "80 live queries to a local 0.5B model. The full closed loop kept 79% of prompts local with 2 unsafe commits, versus 5 for a raw entropy threshold. "
                    "Exact agreement with the hand-labelled route was 39%, which is low and is an open problem. "
                    f'Source: {ext(f"{GH}/Zoe/blob/main/scripts/metacog_gate/benchmark_100_prompts_summary.json", "benchmark summary")}.',
                    router, "ev-router"))
    traces = table(["Trace", "What happened"],
                   [[ext(f"{GATE_BLOB}/traces/{f}", esc(f.split("_", 1)[1].replace(".log", "").replace("_", " ").capitalize())), esc(d)] for f, d in TRACES],
                   "Live traces")
    out.append(band("Traces", "Six live runs, including two failures.",
                    "Each failure led to a specific design change, recorded in the evidence README.", traces, "ev-traces"))
    verify = ('<div class="cmd-card"><pre class="cmd-code"><code>git clone https://github.com/Nicholas-Michael-Kloster/zoe-metacog-gate\n'
              'cd zoe-metacog-gate/evidence/2026-12-11\nsha256sum -c SHA256SUMS</code></pre></div>')
    out.append(band("Check it yourself", "Verify the checksums.",
                    "Every file in the evidence folder is listed in SHA256SUMS. The environment file records hardware, software versions, git commits, and model hashes.",
                    verify, "ev-verify"))
    return "\n".join(out)


def body_about(ctx: Ctx) -> str:
    out = [hero(
        "About the lab",
        "Measured claims. Published failures.",
        "Nuclide Research is an independent lab working on AI metacognition, autoregressive safety, and binary security. "
        "The work is open: papers, code, and raw evidence are public.",
        btn(ctx, "research", "Read the papers", "btn-primary"),
    )]
    principles = '<div class="grid-2">' + "".join([
        card("Numbers come from files", "Every metric on this site links to a raw log or summary file in a public repository."),
        card("Failures stay public", "Wrong answers and slower experiments are kept in the evidence record next to the improvements they caused."),
        card("Words before formulas", "This site explains the ideas in plain language. The mathematics lives in the papers."),
        card("Computational research only", "Outputs are advisory. Nothing here is clinical guidance, and any biological finding requires laboratory validation."),
    ]) + "</div>"
    out.append(band("Principles", "How the work is done.", "", principles, "about-principles"))
    limits = '<div class="grid-2">' + "".join([
        card("What we do not claim", "No claims of machine sentience, of cures, or of human-level general intelligence. Measuring uncertainty is not the same as understanding."),
        card("Contact", f'Research questions, collaboration, and ABL\u2200TION support: <a href="mailto:{CONTACT}" target="_blank" rel="noopener noreferrer">{CONTACT}</a>.'),
    ]) + "</div>"
    out.append(band("Boundaries", "Clear limits.", "", limits, "about-limits"))
    return "\n".join(out)


BODIES = {"home": body_home, "research": body_research, "projects": body_projects,
          "evidence": body_evidence, "about": body_about}


# ---------------------------------------------------------------------------
# Shell
# ---------------------------------------------------------------------------

def header(ctx: Ctx, active: str) -> str:
    links = []
    for slug, _p, label, _t, _d in PAGES:
        cur = ' aria-current="page"' if slug == active else ""
        links.append(f'      <a href="{ctx.page(slug)}"{cur}{ctx.internal_attrs()}>{label}</a>')
    return ('<header class="site-header">\n  <div class="header-inner">\n'
            f'    <a class="brand-mark" href="{ctx.page("home")}"{ctx.internal_attrs()}>{emblem("brand-emblem", 28)}'
            '<span>Nuclide Research</span></a>\n'
            '    <nav class="site-nav" aria-label="Primary">\n' + "\n".join(links) + "\n    </nav>\n  </div>\n</header>")


def footer(ctx: Ctx) -> str:
    links = "".join(f'<a href="{ctx.page(s)}"{ctx.internal_attrs()}>{l}</a>' for s, _p, l, _t, _d in PAGES if s != "home")
    links += ext(GH, "GitHub")
    return ('<footer class="site-footer">\n  <div class="page-shell">\n    <div class="footer-inner">\n'
            f'      <div class="footer-brand">{emblem("footer-emblem", 24)}<span><strong>Nuclide Research</strong> &middot; '
            f'<a href="mailto:{CONTACT}" target="_blank" rel="noopener noreferrer">{CONTACT}</a></span></div>\n'
            f'      <div class="footer-links">{links}</div>\n    </div>\n'
            '    <p class="legal-note">Independent computational research. Advisory outputs only; not medical, legal, or clinical guidance. '
            'Software is released under the licenses stated in each repository.</p>\n  </div>\n</footer>')


def head_common(title: str, desc: str, csp: str) -> str:
    return ('  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '  <meta name="color-scheme" content="dark">\n  <meta name="theme-color" content="#070709">\n'
            f'  <meta http-equiv="Content-Security-Policy" content="{csp}">\n'
            f'  <meta name="zoe-constitutional" content="{CONSTITUTIONAL}">\n'
            f'  <meta name="description" content="{esc(desc)}">\n  <title>{esc(title)}</title>\n')


def render_repo_page(slug: str, path: str, title: str, desc: str) -> str:
    depth = path.count("/")
    ctx = Ctx("repo", depth)
    up = "../" * depth
    canon = f"https://nuclide-research.com/{'' if slug == 'home' else slug + '/'}"
    head = ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" + head_common(title, desc, REPO_CSP) +
            f'  <link rel="canonical" href="{canon}">\n'
            '  <meta property="og:site_name" content="Nuclide Research">\n  <meta property="og:type" content="website">\n'
            f'  <meta property="og:title" content="{esc(title)}">\n  <meta property="og:description" content="{esc(desc)}">\n'
            f'  <meta property="og:url" content="{canon}">\n'
            '  <meta property="og:image" content="https://nuclide-research.com/og-image-1200x630.png">\n'
            '  <meta name="twitter:card" content="summary_large_image">\n'
            '  <meta name="twitter:image" content="https://nuclide-research.com/og-image-1200x630.png">\n'
            f'  <link rel="icon" href="{up}favicon.ico" sizes="48x48">\n  <link rel="icon" type="image/svg+xml" href="{up}favicon.svg">\n'
            f'  <link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n  <link rel="manifest" href="{up}site.webmanifest">\n'
            f'  <link rel="stylesheet" href="{up}luxury.css">\n</head>\n')
    return (head + '<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n' + header(ctx, slug) +
            '\n  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + "\n  </main>\n" + footer(ctx) + "\n</body>\n</html>\n")


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};:,>])\s*", r"\1", css)
    # keep the literal canvas declaration that the embed audit looks for
    return css.replace("background:#070709;", "background: #070709;").strip()


def render_embed(slug: str, title: str, desc: str, css: str, with_nav: bool) -> str:
    ctx = Ctx("embed", 0)
    nav = header(ctx, slug) + "\n" if with_nav else ""
    foot = footer(ctx) if with_nav else ""
    return ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" + head_common(title, desc, EMBED_CSP) +
            '  <link rel="canonical" href="' + f"{LIVE_BASE}/{slug}" + '">\n'
            f"  <style>{css}</style>\n</head>\n<body>\n{nav}"
            '  <main id="main" class="page-shell">\n' + BODIES[slug](ctx) + f"\n  </main>\n{foot}\n</body>\n</html>\n")


def write_sitemap(today: str) -> None:
    urls = []
    for slug, _p, _l, _t, _d in PAGES:
        loc = "https://nuclide-research.com/" + ("" if slug == "home" else f"{slug}/")
        pri = "1.00" if slug == "home" else "0.90"
        urls.append(f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today}</lastmod>\n"
                    f"    <changefreq>weekly</changefreq>\n    <priority>{pri}</priority>\n  </url>")
    (REPO_ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")


def build_portals(portals: Path, today: str) -> list[Path]:
    css = minify_css((REPO_ROOT / "luxury.css").read_text(encoding="utf-8"))
    written: list[Path] = []
    # Conserve the retired commercial embeds instead of deleting them.
    archive = portals / f"archive-commercial-{today}"
    for sub in ("pages", "google-sites-fullpage", "sections"):
        d = portals / sub
        if not d.exists():
            continue
        for old in d.glob("*.html"):
            if old.stem in {"overview", "capabilities", "pricing", "download"} or sub == "sections":
                (archive / sub).mkdir(parents=True, exist_ok=True)
                shutil.move(str(old), str(archive / sub / old.name))
    for sub, nav in (("pages", True), ("google-sites-fullpage", False)):
        (portals / sub).mkdir(parents=True, exist_ok=True)
        for slug, _p, _l, title, desc in PAGES:
            fp = portals / sub / f"{slug}.html"
            fp.write_text(render_embed(slug, title, desc, css, nav), encoding="utf-8")
            written.append(fp)
    return written


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--repo-only", action="store_true", help="only write repository pages")
    ap.add_argument("--portals", type=Path, default=DEFAULT_PORTALS, help="Google Sites embed output directory")
    args = ap.parse_args()
    today = datetime.date.today().isoformat()

    for slug, path, _label, title, desc in PAGES:
        out = REPO_ROOT / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render_repo_page(slug, path, title, desc), encoding="utf-8")
        print(f"repo  {path}")
    write_sitemap(today)
    print("repo  sitemap.xml")
    if not args.repo_only:
        for fp in build_portals(args.portals, today):
            print(f"embed {fp}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
