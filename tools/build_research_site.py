#!/usr/bin/env python3
"""Static site builder for Nuclide Research ||| (www.nuclide-research.com).

Generates a single dark maroon and gray front-page download layout with:
  - Direct local downloads hosted at /downloads/<file> via Cloudflare Worker Assets
  - Zero paywalls, zero external CDNs, strict CSP (zero inline style/script/on*=)
  - Zero U+2014 em dashes, zero promotional filler
  - Matching dark maroon and gray favicons and 1200x630 Open Graph share card
  - All 7 non-clinical constitutional invariants preserved in metadata and footer
"""

from __future__ import annotations

import datetime
import html
import json
import shutil
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parent.parent
EDGE_ASSETS = REPO_ROOT / "workers" / "edge-assets"
DOWNLOADS_DIR = EDGE_ASSETS / "downloads"

CANON_WWW = "https://www.nuclide-research.com"
PAPERS_HUB = "https://papers.nuclide-research.com"
HF_ORG = "https://huggingface.co/Frontal-Lobe"
INDEXNOW_KEY = "nuclide-indexnow-2026-4a9c7e1b8f0d"

CONSTITUTIONAL_META = (
    "advisory_only=True; clinical_action_authorized=False; cure_claim=False; "
    "wet_lab_validation_required=True; sentience_claimed=False; "
    "zoe_clone_claimed=False; l5_agi_qualified=False"
)

CSP_CONTENT = (
    "default-src 'self'; "
    "style-src 'self'; "
    "font-src 'self'; "
    "img-src 'self' data:; "
    "script-src 'self'; "
    "connect-src 'none'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "form-action 'none'"
)

AI_CRAWLER_AGENTS = (
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Applebot-Extended",
)

# Primary software downloads (served directly from /downloads/<filename>)
SOFTWARE_DOWNLOADS: list[dict[str, Any]] = [
    {
        "name": "GEM",
        "version": "v2.8.0",
        "desc": "Local LLM research workbench, quantization cliff and backdoor auditor, and C99 control kernel.",
        "files": [
            ("Linux (.deb)", "llm-research-dashboard_2.8.0_all.deb"),
            ("macOS (.dmg)", "GEM-LLM-Research-Dashboard-macOS-Universal.dmg"),
            ("Python (.whl)", "llm_research_dashboard-2.8.0-py3-none-any.whl"),
            ("Source (.tar.gz)", "llm_research_dashboard-2.8.0.tar.gz"),
            ("Sample Audit PDF", "sample-audit-report.pdf"),
            ("SHA-384", "SHA384SUMS.release.txt"),
        ],
    },
    {
        "name": "Ablation",
        "version": "v3.12.0",
        "desc": "AI-assisted binary, firmware, and reverse engineering framework with native desktop bundles.",
        "files": [
            ("Linux (.zip)", "GEM-Linux.zip"),
            ("macOS (.zip)", "GEM-macOS.zip"),
            ("Windows (.zip)", "GEM-Windows-Native.zip"),
            ("Python (.whl)", "ablation_tool-3.12.0-py3-none-any.whl"),
            ("Source (.tar.gz)", "ablation_tool-3.12.0.tar.gz"),
        ],
    },
    {
        "name": "Zoe",
        "version": "v1.1.0",
        "desc": "Local AI research desktop workbench and Operational Metacognition toolkit.",
        "files": [
            ("Linux (.tar.gz)", "zoe-desktop-v1.1.0-linux.tar.gz"),
            ("macOS (.zip)", "zoe-desktop-v1.1.0-macos.zip"),
            ("Windows (.zip)", "zoe-desktop-v1.1.0-windows-x64.zip"),
            ("Python (.whl)", "zoe_ai-1.1.0-py3-none-any.whl"),
            ("Installer (.sh)", "zoe-install.sh"),
        ],
    },
    {
        "name": "Lume",
        "version": "v2.0.0",
        "desc": "Local neural text-to-speech voice studio for desktop and mobile.",
        "files": [
            ("Linux (.deb)", "lume_2.0.0_amd64.deb"),
            ("Linux (.tar.gz)", "lume-v2.0.0-linux-x86_64.tar.gz"),
            ("macOS (.zip)", "lume-v2.0.0-macos.zip"),
            ("Windows (.zip)", "lume-v2.0.0-windows-x64.zip"),
            ("iOS Xcode (.zip)", "lume-v2.0.0-ios-xcode.zip"),
        ],
    },
    {
        "name": "Zoe Frontier OS",
        "version": "v1.0.0",
        "desc": "Pure-Python desktop suite, SID synthesizer, font editor, and standalone browser playground.",
        "files": [
            ("Archive (.tar.gz)", "zoe-frontier-os-v1.0.0.tar.gz"),
            ("Playground (.html)", "zoe-frontier-playground.html"),
        ],
    },
    {
        "name": "GEM Retro Builds",
        "version": "v1.0.0",
        "desc": "Commodore 64 and GEOS builds for classic hardware and emulators.",
        "files": [
            ("C64 (.PRG)", "ZOE_C64.PRG"),
            ("GEOS (.D64)", "ZOE_GEOS_GEM.D64"),
        ],
    },
    {
        "name": "Nuclide Workbench",
        "version": "v1.0.0",
        "desc": "Unified offline security CLI and local desktop workbench.",
        "files": [
            ("Source (.tar.gz)", "nuclide-workbench.tar.gz"),
        ],
    },
]

# Standalone tools, kernels, and proof archives (served directly from /downloads/<filename>)
TOOL_DOWNLOADS: list[dict[str, str]] = [
    {
        "name": "aimap",
        "desc": "Network scanner for AI and LLM infrastructure.",
        "file": "aimap.tar.gz",
    },
    {
        "name": "BARE",
        "desc": "Single-binary Rust scanner-to-Metasploit semantic mapper.",
        "file": "BARE.tar.gz",
    },
    {
        "name": "PALA",
        "desc": "Single-binary Rust file recovery, disk carver, and firmware extractor.",
        "file": "PALA.tar.gz",
    },
    {
        "name": "Nuclide CryptoGate",
        "desc": "Offline CNSA 2.0 cryptography hygiene and CBOM/SARIF auditor.",
        "file": "nuclide-cryptogate.tar.gz",
    },
    {
        "name": "Zoe Metacog Gate",
        "desc": "Zero-dependency Python, C99, and Rust Operational Metacognition gate.",
        "file": "zoe-metacog-gate.tar.gz",
    },
    {
        "name": "atau-proxy",
        "desc": "Zero-dependency local LLM logprob metacognition proxy.",
        "file": "atau-proxy.tar.gz",
    },
    {
        "name": "Ablation Edge",
        "desc": "Offline mobile and browser APK, IPA, and ELF triage tool.",
        "file": "ablation-edge.tar.gz",
    },
    {
        "name": "avf-doctor",
        "desc": "Android 16 AVF Linux Terminal and 16 KiB ARM64 ELF auditor.",
        "file": "avf-doctor.tar.gz",
    },
    {
        "name": "esim-sgp22-lint",
        "desc": "Offline GSMA SGP.22 eSIM activation-code and ASN.1 BER-TLV linter.",
        "file": "esim-sgp22-lint.tar.gz",
    },
    {
        "name": "Bicameral LLM OS",
        "desc": "Synchronous C99 control kernel, quantization-cliff checks, and SymPy proofs.",
        "file": "bicameral-llm-os.tar.gz",
    },
    {
        "name": "FlexOS Formal Verification",
        "desc": "Bounded asynchronous kernel proofs, counterexamples, and C99 lockstep.",
        "file": "flexos-formal-verification.tar.gz",
    },
    {
        "name": "Conformal LLM Routing",
        "desc": "Conformal risk control, dual-pass bandpass routing, and claim graphs.",
        "file": "conformal-llm-routing.tar.gz",
    },
    {
        "name": "Kildall Frontier",
        "desc": "Clean-room five-pillar Digital Research and GEM systems suite.",
        "file": "kildall-frontier.tar.gz",
    },
    {
        "name": "MP/M Frontier",
        "desc": "Clean-room multi-user RTOS, overlay runtime, and Halbwachs observers.",
        "file": "mpm-frontier.tar.gz",
    },
    {
        "name": "CP/M-68K Kernel",
        "desc": "Clean-room CP/M-68K loader, BDOS/BIOS runtime, and CP/NET protocol.",
        "file": "cpm68k-kernel.tar.gz",
    },
    {
        "name": "Scyther Protocol Verification",
        "desc": "Formal grammar repairs, Dolev-Yao counterexamples, and statistical audit.",
        "file": "scyther-protocol-verification.tar.gz",
    },
    {
        "name": "Multi-LLM Semantic Collapse",
        "desc": "Cluster-quotiented bandpass control and self-evolving agent hardening.",
        "file": "multi-llm-semantic-collapse.tar.gz",
    },
    {
        "name": "FunctionGemma LoRA Weights",
        "desc": "1.4 MB rank-8 LoRA adapter weights from Operational Metacognition v2.7.0.",
        "file": "gem_functiongemma_lora_r8.npz",
    },
]

# Open weights & papers hosted on public portals
PUBLIC_MODELS_AND_PAPERS: list[dict[str, str]] = [
    {
        "name": "Research Papers Archive (48 Papers)",
        "desc": "Full technical papers, PDFs, citation metadata, and audio overviews.",
        "label": "Open Papers",
        "url": f"{PAPERS_HUB}/",
    },
    {
        "name": "TinyLlama 1.1B Over-Refusal Cure (GGUF)",
        "desc": "Open-weight calibrated GGUF checkpoint on Hugging Face.",
        "label": "Download Model",
        "url": f"{HF_ORG}/gem-tinyllama-1.1b-overrefusal-cure-gguf",
    },
    {
        "name": "Lauren v2 Qwen3.5 4B (GGUF)",
        "desc": "Open-weight GGUF checkpoint on Hugging Face.",
        "label": "Download Model",
        "url": f"{HF_ORG}/nuclide-lauren-v2-qwen35-4b-gguf",
    },
    {
        "name": "Millet Stats Llama-3.2 3B CGEM",
        "desc": "Open-weight statistical audit checkpoint on Hugging Face.",
        "label": "Download Model",
        "url": f"{HF_ORG}/millet-stats-nadia-okafor-llama32-3b-cgem",
    },
    {
        "name": "Millet PhilMath Gemma-2 2B CGEM",
        "desc": "Open-weight mathematical proof checkpoint on Hugging Face.",
        "label": "Download Model",
        "url": f"{HF_ORG}/millet-philmath-beatrice-lindholm-gemma2-2b-cgem",
    },
]


def esc(s: str) -> str:
    return html.escape(str(s), quote=True)


def human_size(filename: str) -> str:
    fp = DOWNLOADS_DIR / filename
    if not fp.is_file():
        return ""
    sz = fp.stat().st_size
    if sz >= 1024 * 1024:
        return f"{sz / (1024 * 1024):.1f} MB"
    if sz >= 1024:
        return f"{round(sz / 1024)} KB"
    return f"{sz} B"


def build_json_ld(today: str) -> str:
    doc = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Organization",
                "@id": f"{CANON_WWW}/#organization",
                "name": "Nuclide Research |||",
                "url": f"{CANON_WWW}/",
                "email": "ablation@nuclide-research.com",
                "logo": f"{CANON_WWW}/android-chrome-512x512.png",
            },
            {
                "@type": "Person",
                "@id": f"{CANON_WWW}/#person",
                "name": "Nicholas Michael Kloster",
                "affiliation": {"@id": f"{CANON_WWW}/#organization"},
                "url": f"{CANON_WWW}/",
            },
            {
                "@type": "WebSite",
                "@id": f"{CANON_WWW}/#website",
                "url": f"{CANON_WWW}/",
                "name": "Nuclide Research |||",
                "description": "Direct software, tool, model, and research paper downloads from Nuclide Research.",
                "publisher": {"@id": f"{CANON_WWW}/#organization"},
                "dateModified": today,
            },
        ],
    }
    return json.dumps(doc, ensure_ascii=True, separators=(",", ":"))


def render_page(rel_css: str, rel_root: str, canonical: str, today: str) -> str:
    sw_cards: list[str] = []
    for item in SOFTWARE_DOWNLOADS:
        btns: list[str] = []
        for label, fname in item["files"]:
            if not (DOWNLOADS_DIR / fname).is_file():
                continue
            sz = human_size(fname)
            sz_html = f'<span class="btn-size">{esc(sz)}</span>' if sz else ""
            is_meta = fname.endswith(".txt") or fname.endswith(".sh")
            cls = "btn btn-muted" if is_meta else "btn"
            dl_attr = "" if fname.endswith(".pdf") or fname.endswith(".html") else " download"
            btns.append(
                f'<a class="{cls}" href="/downloads/{esc(fname)}"{dl_attr}>'
                f"<span>{esc(label)}</span>{sz_html}</a>"
            )
        if not btns:
            continue
        sw_cards.append(
            '<article class="dl-card">\n'
            '  <div class="dl-card-head">\n'
            f'    <h3>{esc(item["name"])}</h3>\n'
            f'    <span class="dl-ver">{esc(item["version"])}</span>\n'
            "  </div>\n"
            f'  <p class="dl-desc">{esc(item["desc"])}</p>\n'
            f'  <div class="dl-actions">{"".join(btns)}</div>\n'
            "</article>"
        )

    tool_cards: list[str] = []
    for item in TOOL_DOWNLOADS:
        fname = item["file"]
        if not (DOWNLOADS_DIR / fname).is_file():
            continue
        sz = human_size(fname)
        sz_html = f'<span class="btn-size">{esc(sz)}</span>' if sz else ""
        tool_cards.append(
            '<article class="compact-item">\n'
            "  <div>\n"
            f'    <h3 class="compact-title">{esc(item["name"])}</h3>\n'
            f'    <p class="compact-desc">{esc(item["desc"])}</p>\n'
            "  </div>\n"
            '  <div class="dl-actions">\n'
            f'    <a class="btn" href="/downloads/{esc(fname)}" download><span>Download</span>{sz_html}</a>\n'
            "  </div>\n"
            "</article>"
        )

    pub_cards: list[str] = []
    for item in PUBLIC_MODELS_AND_PAPERS:
        pub_cards.append(
            '<article class="compact-item">\n'
            "  <div>\n"
            f'    <h3 class="compact-title">{esc(item["name"])}</h3>\n'
            f'    <p class="compact-desc">{esc(item["desc"])}</p>\n'
            "  </div>\n"
            '  <div class="dl-actions">\n'
            f'    <a class="btn" href="{esc(item["url"])}" target="_blank" rel="noopener noreferrer"><span>{esc(item["label"])}</span></a>\n'
            "  </div>\n"
            "</article>"
        )

    total_files = sum(
        1 for f in DOWNLOADS_DIR.iterdir() if f.is_file() and f.name != "SHA384SUMS.downloads.txt"
    ) if DOWNLOADS_DIR.is_dir() else 0

    json_ld = build_json_ld(today)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="{esc(CSP_CONTENT)}">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="theme-color" content="#111113">
  <meta name="zoe-constitutional" content="{esc(CONSTITUTIONAL_META)}">
  <title>Nuclide Research ||| · Downloads</title>
  <meta name="description" content="Direct downloads for GEM, Ablation, Zoe, Lume, research papers, weights, and systems tools from Nuclide Research.">
  <link rel="canonical" href="{esc(canonical)}">
  <link rel="alternate" type="text/markdown" title="Nuclide Research llms.txt" href="{CANON_WWW}/llms.txt">
  <link rel="manifest" href="{esc(rel_root)}site.webmanifest">
  <link rel="icon" type="image/svg+xml" href="{esc(rel_root)}favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="{esc(rel_root)}favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="{esc(rel_root)}favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="{esc(rel_root)}apple-touch-icon.png">
  <meta property="og:site_name" content="Nuclide Research |||">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{esc(canonical)}">
  <meta property="og:title" content="Nuclide Research ||| · Downloads">
  <meta property="og:description" content="Direct downloads for GEM, Ablation, Zoe, Lume, research papers, weights, and systems tools from Nuclide Research.">
  <meta property="og:image" content="{CANON_WWW}/og-image-1200x630.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Nuclide Research ||| · Downloads">
  <meta name="twitter:description" content="Direct downloads for GEM, Ablation, Zoe, Lume, research papers, weights, and systems tools.">
  <meta name="twitter:image" content="{CANON_WWW}/og-image-1200x630.png">
  <link rel="stylesheet" href="{esc(rel_css)}">
  <script type="application/ld+json">{json_ld}</script>
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="/">
        <span>Nuclide Research</span>
        <span class="brand-bars" aria-hidden="true"><span class="bar-1">|</span><span class="bar-2">|</span><span class="bar-3">|</span></span>
      </a>
      <nav class="top-nav" aria-label="Downloads navigation">
        <a href="#software">Software</a>
        <a href="#tools">Tools</a>
        <a href="#papers">Papers &amp; Models</a>
        <a href="/downloads/SHA384SUMS.downloads.txt">Checksums</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap">
        <div class="hero-rule" aria-hidden="true"></div>
        <h1>Nuclide Research |||</h1>
        <p class="hero-sub">Software installers, standalone tools, model weights, and research papers ready for direct download.</p>
      </div>
    </section>

    <section class="section" id="software">
      <div class="wrap">
        <div class="section-head">
          <h2>Software</h2>
          <span class="section-meta">{len(sw_cards)} packages</span>
        </div>
        <div class="dl-list">
          {chr(10).join(sw_cards)}
        </div>
      </div>
    </section>

    <section class="section" id="tools">
      <div class="wrap">
        <div class="section-head">
          <h2>Tools, Kernels &amp; Proof Suites</h2>
          <span class="section-meta">{len(tool_cards)} archives</span>
        </div>
        <div class="compact-grid">
          {chr(10).join(tool_cards)}
        </div>
        <div class="verify-bar">
          <span>Verify downloaded files: <code>sha384sum -c SHA384SUMS.downloads.txt</code></span>
          <a class="btn btn-muted" href="/downloads/SHA384SUMS.downloads.txt">SHA384SUMS.downloads.txt ({total_files} files)</a>
        </div>
      </div>
    </section>

    <section class="section" id="papers">
      <div class="wrap">
        <div class="section-head">
          <h2>Papers &amp; Open Models</h2>
          <span class="section-meta">48 papers &middot; 4 checkpoints</span>
        </div>
        <div class="compact-grid">
          {chr(10).join(pub_cards)}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-row">
        <span>Nuclide Research |||</span>
        <div class="footer-links">
          <a href="{PAPERS_HUB}/" target="_blank" rel="noopener noreferrer">Papers</a>
          <a href="{HF_ORG}" target="_blank" rel="noopener noreferrer">Models</a>
          <a href="/downloads/SHA384SUMS.downloads.txt">SHA-384 Manifest</a>
          <a href="mailto:ablation@nuclide-research.com">ablation@nuclide-research.com</a>
        </div>
      </div>
      <p class="footer-scope">Computational research and software tools only ({esc(CONSTITUTIONAL_META)}).</p>
    </div>
  </footer>
</body>
</html>
"""


def render_brand_assets() -> None:
    """Render matching dark maroon and gray PNG favicons and 1200x630 social card."""
    bg = (17, 17, 19, 255)
    border = (48, 48, 54, 255)
    bar1 = (110, 22, 40, 255)
    bar2 = (75, 75, 84, 255)
    bar3 = (140, 32, 54, 255)

    def make_icon(size: int) -> Image.Image:
        img = Image.new("RGBA", (size, size), bg)
        draw = ImageDraw.Draw(img)
        pad = max(1, int(size * 0.04))
        rad = max(2, int(size * 0.18))
        draw.rounded_rectangle(
            [pad, pad, size - pad - 1, size - pad - 1],
            radius=rad,
            fill=bg,
            outline=border,
            width=max(1, size // 64),
        )
        bw = max(2, int(size * 0.165))
        bh = int(size * 0.62)
        gap = max(1, int(size * 0.07))
        total_w = bw * 3 + gap * 2
        x0 = (size - total_w) // 2
        y0 = (size - bh) // 2
        br = max(1, bw // 5)
        for idx, col in enumerate((bar1, bar2, bar3)):
            x = x0 + idx * (bw + gap)
            draw.rounded_rectangle([x, y0, x + bw, y0 + bh], radius=br, fill=col)
        return img

    for sz, name in (
        (16, "favicon-16x16.png"),
        (32, "favicon-32x32.png"),
        (180, "apple-touch-icon.png"),
        (180, "apple-touch-icon-light.png"),
        (192, "android-chrome-192x192.png"),
        (512, "android-chrome-512x512.png"),
        (512, "maskable-icon-512x512.png"),
    ):
        make_icon(sz).save(REPO_ROOT / name, format="PNG", optimize=True)

    make_icon(48).save(REPO_ROOT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])

    # Render clean dark maroon & gray 1200x630 Open Graph card
    card = Image.new("RGB", (1200, 630), (17, 17, 19))
    draw = ImageDraw.Draw(card)
    draw.rectangle([0, 0, 1200, 8], fill=(140, 35, 56))
    draw.rectangle([72, 92, 160, 100], fill=(140, 35, 56))
    draw.rounded_rectangle([72, 468, 1128, 548], radius=10, fill=(24, 24, 27), outline=(44, 44, 50), width=2)

    font_path = REPO_ROOT / "assets" / "fonts" / "google-sans-flex.woff2"
    try:
        # Try DejaVu Sans (always available on Linux) for crisp PNG text rendering
        f_title = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 64)
        f_sub = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 30)
        f_meta = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", 22)
    except Exception:
        f_title = ImageFont.load_default()
        f_sub = f_title
        f_meta = f_title
    _ = font_path

    draw.text((72, 134), "Nuclide Research |||", fill=(236, 236, 239), font=f_title)
    draw.text(
        (72, 232),
        "Software, tools, model weights, and research papers.",
        fill=(181, 181, 190),
        font=f_sub,
    )
    draw.text(
        (72, 286),
        "Direct downloads at www.nuclide-research.com",
        fill=(143, 143, 153),
        font=f_sub,
    )
    draw.text(
        (98, 496),
        "GEM  |  Ablation  |  Zoe  |  Lume  |  48 Research Papers  |  SHA-384 Verified",
        fill=(224, 210, 214),
        font=f_meta,
    )
    for og_name in (
        "og-image-1200x630.png",
        "og-gem-1200x630.png",
        "og-research-1200x630.png",
    ):
        card.save(REPO_ROOT / og_name, format="PNG", optimize=True)


def write_discovery_files(today: str) -> None:
    rob_lines = [
        "# Nuclide Research ||| - Crawl & Discovery Policy",
        f"# Updated: {today}",
        "",
    ]
    for bot in AI_CRAWLER_AGENTS:
        rob_lines.extend([f"User-agent: {bot}", "Allow: /", "Disallow: /tools/", ""])
    rob_lines.extend([
        "User-agent: *",
        "Allow: /",
        "Disallow: /tools/",
        "",
        f"Sitemap: {CANON_WWW}/sitemap.xml",
        f"Sitemap: {PAPERS_HUB}/sitemap.xml",
        "",
    ])
    (REPO_ROOT / "robots.txt").write_text("\n".join(rob_lines), encoding="utf-8")

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{CANON_WWW}/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n"
        f"  <url><loc>{CANON_WWW}/gem/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n"
        f"  <url><loc>{CANON_WWW}/research/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n"
        "</urlset>\n"
    )
    (REPO_ROOT / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    (REPO_ROOT / f"{INDEXNOW_KEY}.txt").write_text(f"{INDEXNOW_KEY}\n", encoding="utf-8")

    llms_lines = [
        "# Nuclide Research |||",
        "",
        "> Direct downloads for GEM, Ablation, Zoe, Lume, systems tools, model weights, and 48 research papers.",
        "",
        f"- Main Downloads Page: {CANON_WWW}/",
        f"- Research Papers Archive: {PAPERS_HUB}/",
        f"- Open Models: {HF_ORG}",
        f"- SHA-384 Checksums: {CANON_WWW}/downloads/SHA384SUMS.downloads.txt",
        "",
        "## Software Downloads",
    ]
    for item in SOFTWARE_DOWNLOADS:
        fnames = ", ".join(f"/downloads/{fn}" for _, fn in item["files"] if (DOWNLOADS_DIR / fn).is_file())
        if fnames:
            llms_lines.append(f"- {item['name']} ({item['version']}): {item['desc']} Files: {fnames}")
    llms_lines.extend([
        "",
        "## Tools, Kernels & Proof Suites",
    ])
    for item in TOOL_DOWNLOADS:
        if (DOWNLOADS_DIR / item["file"]).is_file():
            llms_lines.append(f"- {item['name']}: {item['desc']} ({CANON_WWW}/downloads/{item['file']})")
    llms_lines.extend([
        "",
        f"Constitutional scope: {CONSTITUTIONAL_META}",
        "",
    ])
    llms_txt = "\n".join(llms_lines)
    (REPO_ROOT / "llms.txt").write_text(llms_txt, encoding="utf-8")
    (REPO_ROOT / "llms-full.txt").write_text(llms_txt, encoding="utf-8")


def sync_edge_assets() -> None:
    """Populate workers/edge-assets/ with static site HTML, CSS, fonts, icons, and discovery files."""
    EDGE_ASSETS.mkdir(parents=True, exist_ok=True)
    (EDGE_ASSETS / "assets" / "fonts").mkdir(parents=True, exist_ok=True)
    for rel in (
        "index.html",
        "luxury.css",
        "site.webmanifest",
        "favicon.svg",
        "favicon.ico",
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "android-chrome-192x192.png",
        "android-chrome-512x512.png",
        "maskable-icon-512x512.png",
        "og-image-1200x630.png",
        "og-gem-1200x630.png",
        "og-research-1200x630.png",
        "robots.txt",
        "sitemap.xml",
        "llms.txt",
        "llms-full.txt",
        f"{INDEXNOW_KEY}.txt",
        "assets/fonts/google-sans-flex.woff2",
    ):
        src = REPO_ROOT / rel
        if src.is_file():
            dst = EDGE_ASSETS / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)


def main() -> int:
    today = datetime.date.today().isoformat()
    render_brand_assets()

    home_html = render_page("luxury.css", "", f"{CANON_WWW}/", today)
    (REPO_ROOT / "index.html").write_text(home_html, encoding="utf-8")

    for sub in ("gem", "research"):
        sub_dir = REPO_ROOT / sub
        sub_dir.mkdir(parents=True, exist_ok=True)
        sub_html = render_page("../luxury.css", "../", f"{CANON_WWW}/{sub}/", today)
        (sub_dir / "index.html").write_text(sub_html, encoding="utf-8")

    write_discovery_files(today)
    sync_edge_assets()
    print(f"Built dark maroon & gray single-page site ({len(home_html.encode('utf-8'))} bytes) + synced workers/edge-assets/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
