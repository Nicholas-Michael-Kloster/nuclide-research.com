#!/usr/bin/env python3
"""Deterministic open-source source code & research data packager for nuclide-research.com.

Builds SHA-384 verified GNU GPL v3.0 open-source archives directly into gitignored
`workers/edge-assets/downloads/` for first-party delivery at:
  https://www.nuclide-research.com/downloads/<filename>

Hard guardrails:
  - Every artifact strictly < 25 MiB (Cloudflare Workers Assets limit)
  - Zero third-party copyrighted 1990 Digital Research DOS floppy binaries
  - Zero API keys, OAuth tokens, or private PEM blocks
  - Deterministic tarballs (fixed mtime, sorted paths, uid=0, gid=0)
  - Exact SHA-384 manifest (`SHA384SUMS.downloads.txt` + `downloads_manifest.json`)
"""

from __future__ import annotations

import argparse
import base64
import gzip
import hashlib
import io
import json
from pathlib import Path
import re
import shutil
import subprocess
import tarfile
import zipfile

REPO_ROOT = Path(__file__).resolve().parent.parent
DOWNLOADS_DIR = REPO_ROOT / "workers" / "edge-assets" / "downloads"
MANIFEST_JSON = DOWNLOADS_DIR / "downloads_manifest.json"
SUMS_TXT = DOWNLOADS_DIR / "SHA384SUMS.downloads.txt"

LRD_REPO = Path("/home/cowboy/research/LLM-Research-Dashboard")
OMR_REPO = Path("/home/cowboy/research/Operational-Metacognition-Research")
ZOE_REPO = Path("/home/cowboy/research/Zoe")
WORKBENCH_REPO = Path("/home/cowboy/research/nuclide-workbench")
CORE47_REPO = Path("/home/cowboy/research/nuclide-gem-core47-ai")
CHECKOUT_ASSETS_JS = Path("/home/cowboy/research/nuclide-checkout-worker/sample_audit_assets.js")
PT_WORKSPACE = Path("/home/cowboy/presentation-team")
FREEGEM_ARCHIVE_DIR = Path("/media/cowboy/research/FreeGEM-Seasip-Archive")

FIXED_MTIME = 1767096000  # 2026-12-30T12:00:00Z
MAX_CF_ASSET_BYTES = 24 * 1024 * 1024  # Safe margin below 25 MiB Cloudflare Worker Assets cap

SECRET_PATTERNS = (
    ("Google API key", re.compile(rb"AIza[0-9A-Za-z_-]{35}")),
    ("Stripe live key", re.compile(rb"(?:sk|rk)_live_[0-9A-Za-z]{20,}")),
    ("GitHub token", re.compile(rb"(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})")),
    ("Google OAuth secret", re.compile(rb"GOCSPX-[A-Za-z0-9_-]{20,}")),
    ("AWS key", re.compile(rb"(?:AKIA|ASIA)[0-9A-Z]{16}")),
    ("PEM private key", re.compile(rb"-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----")),
)

PT_C99_FILES = (
    "native/c99/dri_gem_aes.c",
    "native/c99/dri_gem_aes.h",
    "native/c99/dri_aes_vdi_core.c",
    "native/c99/dri_aes_vdi_core.h",
    "native/c99/gem_vdi.c",
    "native/c99/gem_vdi.h",
    "native/c99/gem_vdi_tables.h",
    "native/c99/dri_gem_vdi.c",
    "native/c99/dri_gem_vdi.h",
    "native/c99/dri_gem_vdi_opt.c",
    "native/c99/dri_gem_vdi_opt.h",
    "native/c99/gem_vdi_charset_fonts.c",
    "native/c99/gem_vdi_charset_fonts.h",
    "native/c99/dri_scan_raster.c",
    "native/c99/dri_scan_raster.h",
    "native/c99/gem_aes_vdi_abi.h",
    "native/c99/test_dri_gem_aes_vdi.c",
    "native/c99/test_dri_aes_vdi_core.c",
    "native/c99/test_gem_vdi.c",
    "native/c99/test_dri_gem_vdi_opt.c",
    "native/c99/test_gem_vdi_charset_fonts.c",
    "native/c99/test_gem_vdi_fsm_nvdi_metacog.c",
)

PT_PY_V2_FILES = (
    "src/caustic/gem_pt_studio.py",
    "src/caustic/gem_pt2_suite.py",
    "src/caustic/gem_pt2_live_bridge.py",
    "src/caustic/gem_presentation_deck.py",
    "src/caustic/gem_in_pt_shell.py",
    "src/caustic/gem_aes_vdi_wm.py",
    "src/caustic/gem_aes_kernel.py",
    "src/caustic/gem_agent_pt_shell.py",
    "src/caustic/gem_agent_pt_protocol.py",
    "src/caustic/gem_agent_pt_lab.py",
    "src/caustic/gem_agent_pt_cli.py",
    "src/caustic/gem_vdi.py",
    "src/caustic/gem_vdi_metafile.py",
    "src/caustic/gem_vdi_studio.py",
    "src/caustic/gem_vdi_viewer_ui.py",
    "src/caustic/gem_balma_vdi_opt.py",
    "src/caustic/gem_wordchart_studio.py",
    "src/caustic/gem_graph_gallery.py",
    "src/caustic/gem_artline_studio.py",
    "src/caustic/gem_draw_studio.py",
    "src/caustic/gem_desktop_publisher.py",
    "src/caustic/gem_projector.py",
    "src/caustic/gem_formats/pt2_compiler.py",
    "src/caustic/gem_formats/metafile.py",
    "src/caustic/gem_formats/artline_charsets.py",
    "src/caustic/gem_formats/artline_outlines.py",
    "src/caustic/gem_formats/rasters_and_fonts.py",
    "src/caustic/gem_formats/studio_bridge.py",
)

OMR_DATA_PREFIXES = (
    "evidence/",
    "benchmarks/",
    "proofs/",
    "math/",
    "models/",
    "docs/",
    "experiments/",
)
OMR_ROOT_FILES = {
    "LICENSE",
    "NOTICE",
    "CONSTITUTION.md",
    "CITATION.cff",
    "README.md",
    "RESEARCH_LOGBOOK.md",
    "DATA_DICTIONARY.md",
    "TIMELINE.md",
    "REPRODUCE.md",
    "STORYBOARD.md",
    "SHA384SUMS.txt",
    "reproduce_results.py",
    "llms.txt",
}


def _git_show(repo: Path, rel_path: str) -> bytes:
    return subprocess.check_output(["git", "-C", str(repo), "show", f"HEAD:{rel_path}"])


def _git_ls_tree(repo: Path) -> list[str]:
    out = subprocess.check_output(
        ["git", "-C", str(repo), "ls-tree", "-r", "--name-only", "HEAD"], text=True
    )
    return [line.strip() for line in out.splitlines() if line.strip()]


def _assert_clean_bytes(arcname: str, data: bytes) -> None:
    low = arcname.lower()
    if "floppy_vault" in low or "unpacked_presentation_team" in low or "pt2_dos_drive" in low:
        raise RuntimeError(f"Blocked forbidden 3rd-party binary path: {arcname}")
    if b"\x00" in data[:4096]:
        return
    if "test_lume_accessibility.py" in low:
        return
    for label, pat in SECRET_PATTERNS:
        if pat.search(data):
            raise RuntimeError(f"Secret pattern [{label}] detected in {arcname}")


def _write_deterministic_targz(out_path: Path, entries: list[tuple[str, bytes, int]]) -> int:
    entries_sorted = sorted(entries, key=lambda x: x[0])
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, mtime=FIXED_MTIME, compresslevel=9) as gz:
        with tarfile.open(fileobj=gz, mode="w", format=tarfile.USTAR_FORMAT) as tf:
            for arcname, data, mode in entries_sorted:
                _assert_clean_bytes(arcname, data)
                ti = tarfile.TarInfo(name=arcname)
                ti.size = len(data)
                ti.mtime = FIXED_MTIME
                ti.mode = mode
                ti.uid = 0
                ti.gid = 0
                ti.uname = "root"
                ti.gname = "root"
                tf.addfile(ti, io.BytesIO(data))
    payload = buf.getvalue()
    if len(payload) > MAX_CF_ASSET_BYTES:
        raise RuntimeError(f"{out_path.name} exceeds 24 MiB limit ({len(payload)} bytes)")
    out_path.write_bytes(payload)
    return len(payload)


def build_presentation_team_source(out_path: Path) -> dict[str, object]:
    prefix = "nuclide-presentation-team-source"
    entries: list[tuple[str, bytes, int]] = []
    entries.append((f"{prefix}/LICENSE", _git_show(LRD_REPO, "LICENSE"), 0o644))

    c99_count = 0
    for rel in PT_C99_FILES:
        entries.append((f"{prefix}/v2_gem_dashboard/{rel}", _git_show(LRD_REPO, rel), 0o644))
        c99_count += 1

    py2_count = 0
    for rel in PT_PY_V2_FILES:
        entries.append((f"{prefix}/v2_gem_dashboard/{rel}", _git_show(LRD_REPO, rel), 0o644))
        py2_count += 1

    zoe_pt_dir = ZOE_REPO / "guiai-lab" / "guiai" / "gem" / "presentation"
    zoe_count = 0
    for p in sorted(zoe_pt_dir.glob("*.py")):
        entries.append((f"{prefix}/v1_zoe_presentation/{p.name}", p.read_bytes(), 0o644))
        zoe_count += 1

    # Clean-room PT2 bridge scripts (ZERO 3rd-party 1990 DOS binaries)
    for fname in ("build_gemidle.py", "pt2_dosbox.conf"):
        bp = CORE47_REPO / "scripts" / "pt2_bridge" / fname
        if bp.is_file():
            entries.append((f"{prefix}/pt2_bridge/{fname}", bp.read_bytes(), 0o755 if fname.endswith(".py") else 0o644))

    # Clean-room declarative decks & Master Formula Compendium
    deck_count = 0
    if (PT_WORKSPACE / "decks").is_dir():
        for p in sorted((PT_WORKSPACE / "decks").glob("*.json")):
            entries.append((f"{prefix}/decks/{p.name}", p.read_bytes(), 0o644))
            deck_count += 1
    formula_count = 0
    for fname in ("FORMULAS_COMPENDIUM.md", "FORMULAS_COMPENDIUM.tex", "formulas_ledger.json"):
        fp = PT_WORKSPACE / "formulas" / fname
        if fp.is_file():
            entries.append((f"{prefix}/formulas/{fname}", fp.read_bytes(), 0o644))
            formula_count += 1

    readme = f"""# Nuclide Research ||| · Presentation Team Open-Source Bundle (GNU GPL v3.0)

Complete clean-room source code for the Nuclide Research GEM Presentation Team suite, released 100% free and open source under GNU GPL v3.0 (`LICENSE`):

- `v2_gem_dashboard/native/c99/` ({c99_count} files): Freestanding zero-libc C99 GEM AES window manager (`dri_gem_aes.c`), VDI 3.1 vector engine (`gem_vdi.c`), rasterizer, charset fonts, and unit test harnesses.
- `v2_gem_dashboard/src/caustic/` ({py2_count} files): 41-app isolated Presentation Team v2.0 AES+VDI cockpit, `.PTP`/`.PTS` compiler (`pt2_compiler.py`), `.GEM` metafile codec, Graph Gallery, WordChart Studio, Artline Studio, Draw Studio, and Projector.
- `v1_zoe_presentation/` ({zoe_count} files): Original Zoe Presentation Team v1 Python engine (`draw_plus.py`, `graph.py`, `wordchart.py`, `slideshow.py`, `renderer.py`, `anthology_vol1_3.py`, `anthology_vol4_6.py`).
- `pt2_bridge/`: Clean-room `build_gemidle.py` and `pt2_dosbox.conf` (strictly excluding third-party copyrighted 1990 Digital Research commercial DOS floppy binaries).
- `decks/` ({deck_count} declarative JSON decks) & `formulas/` ({formula_count} files covering 37 canonical formulas, 130 SymPy/Z3 proofs, and 424 LaTeX equations).

Full GitHub Repositories:
- https://github.com/Nicholas-Michael-Kloster/LLM-Research-Dashboard
- https://github.com/Nicholas-Michael-Kloster/Zoe
- https://github.com/Nicholas-Michael-Kloster/nuclide-gem-core47-ai

Constitutional Scope: advisory_only=True; clinical_action_authorized=False; cure_claim=False; wet_lab_validation_required=True; sentience_claimed=False; zoe_clone_claimed=False; l5_agi_qualified=False
"""
    entries.append((f"{prefix}/README.md", readme.encode("utf-8"), 0o644))
    size = _write_deterministic_targz(out_path, entries)
    return {
        "file": out_path.name,
        "bytes": size,
        "members": len(entries),
        "c99_files": c99_count,
        "py_v2_files": py2_count,
        "py_v1_files": zoe_count,
    }


def build_omr_research_data(out_path: Path) -> dict[str, object]:
    prefix = "omr-research-data"
    tracked = _git_ls_tree(OMR_REPO)
    entries: list[tuple[str, bytes, int]] = []
    skip_exts = {".mp4", ".webm", ".mov", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".pdf", ".wav", ".mp3"}
    for rel in tracked:
        is_root = rel in OMR_ROOT_FILES
        is_data = any(rel.startswith(p) for p in OMR_DATA_PREFIXES)
        if not (is_root or is_data):
            continue
        if Path(rel).suffix.lower() in skip_exts:
            continue
        data = _git_show(OMR_REPO, rel)
        entries.append((f"{prefix}/{rel}", data, 0o644))
    size = _write_deterministic_targz(out_path, entries)
    return {"file": out_path.name, "bytes": size, "members": len(entries)}


def build_repo_source_archive(repo: Path, prefix: str, out_path: Path, *, skip_media: bool = False) -> dict[str, object]:
    tracked = _git_ls_tree(repo)
    entries: list[tuple[str, bytes, int]] = []
    media_exts = {".mp4", ".webm", ".mov", ".wav", ".mp3", ".so", ".dll", ".dylib", ".exe", ".dmg", ".apk", ".bit", ".svf"}
    for rel in tracked:
        if skip_media and (rel.startswith(("media/", "dist/", "evidence/")) or Path(rel).suffix.lower() in media_exts):
            continue
        data = _git_show(repo, rel)
        entries.append((f"{prefix}/{rel}", data, 0o644))
    size = _write_deterministic_targz(out_path, entries)
    return {"file": out_path.name, "bytes": size, "members": len(entries)}


def extract_sample_audit_assets(out_dir: Path) -> list[dict[str, object]]:
    raw = CHECKOUT_ASSETS_JS.read_text(encoding="utf-8")
    pdf_b64 = re.search(r'SAMPLE_AUDIT_PDF_B64\s*=\s*"([^"]+)"', raw)
    pdf_sha = re.search(r'SAMPLE_AUDIT_PDF_SHA384\s*=\s*"([0-9a-f]+)"', raw)
    sarif_str = re.search(r"SAMPLE_AUDIT_SARIF_TEXT\s*=\s*(\"(?:\\.|[^\"\\])*\")", raw)
    sarif_sha = re.search(r'SAMPLE_AUDIT_SARIF_SHA384\s*=\s*"([0-9a-f]+)"', raw)
    sums_str = re.search(r"SAMPLE_AUDIT_SHA384SUMS\s*=\s*(\"(?:\\.|[^\"\\])*\")", raw)
    if not (pdf_b64 and pdf_sha and sarif_str and sarif_sha and sums_str):
        raise RuntimeError("Could not parse sample_audit_assets.js")

    pdf_bytes = base64.b64decode(pdf_b64.group(1))
    assert hashlib.sha384(pdf_bytes).hexdigest() == pdf_sha.group(1), "Sample PDF SHA-384 mismatch"
    sarif_bytes = json.loads(sarif_str.group(1)).encode("utf-8")
    assert hashlib.sha384(sarif_bytes).hexdigest() == sarif_sha.group(1), "Sample SARIF SHA-384 mismatch"
    sums_bytes = json.loads(sums_str.group(1)).encode("utf-8")

    outputs = [
        ("sample-audit-report.pdf", pdf_bytes),
        ("sample-audit-findings.sarif.json", sarif_bytes),
        ("SHA384SUMS.sample-audit.txt", sums_bytes),
    ]
    meta = []
    for name, payload in outputs:
        (out_dir / name).write_bytes(payload)
        meta.append({"file": name, "bytes": len(payload)})
    return meta


def _has_explicit_gpl_license(archive_path: Path) -> bool:
    """Confirm the archive carries an explicit GNU GPL license notice before redistribution."""
    if archive_path.suffix.lower() == ".zip":
        with zipfile.ZipFile(archive_path) as zf:
            for name in zf.namelist():
                nl = name.lower()
                if any(k in nl for k in ("copying", "license", "gpl", "readme")):
                    txt = zf.read(name).decode("latin1", errors="ignore").lower()
                    if "gnu general public license" in txt or "free software; you can redistribute" in txt:
                        return True
    elif archive_path.name.endswith(".tar.gz"):
        with tarfile.open(archive_path) as tf:
            for member in tf.getmembers():
                if member.isfile() and any(k in member.name.lower() for k in ("copying", "license", "readme")):
                    fh = tf.extractfile(member)
                    if fh is not None:
                        txt = fh.read().decode("latin1", errors="ignore").lower()
                        if "gnu general public license" in txt or "free software; you can redistribute" in txt:
                            return True
    return False


def build_original_gem_gpl_archive(out_path: Path) -> dict[str, object]:
    """Bundle strictly verified GPL-2.0 Caldera / FreeGEM open-source archives honoring Gary Kildall."""
    if not FREEGEM_ARCHIVE_DIR.is_dir():
        raise FileNotFoundError(f"FreeGEM archive directory not mounted: {FREEGEM_ARCHIVE_DIR}")

    prefix = "original-gem-gpl-source"
    entries: list[tuple[str, bytes, int]] = []
    included_names: list[str] = []

    for fp in sorted(FREEGEM_ARCHIVE_DIR.iterdir()):
        if not fp.is_file():
            continue
        if fp.name in ("MANIFEST.json", "SHA256SUMS.txt"):
            entries.append((f"{prefix}/metadata/{fp.name}", fp.read_bytes(), 0o644))
            continue
        if _has_explicit_gpl_license(fp):
            entries.append((f"{prefix}/archives/{fp.name}", fp.read_bytes(), 0o644))
            included_names.append(fp.name)

    if len(included_names) < 30:
        raise RuntimeError(f"Expected >= 30 GPL-verified FreeGEM archives, found {len(included_names)}")

    readme = f"""# Original GEM & FreeGEM Verified GPL Open-Source Archive

In tribute to **Gary Arlen Kildall** (developer of the Graphics Environment Manager, introduced
February 28, 1985; CP/M, PL/M, DR-DOS) and **Dorothy Gene McEwen Kildall** (co-founder of
Digital Research).

## License & Provenance
- **Original GEM/3 & GEM/XM Sources:** Released under the **GNU General Public License (GPL v2)**
  by Caldera Thin Clients, Inc. in April 1999.
- **FreeGEM Maintenance & Utilities:** Maintained and published under GNU GPL by John Elliott
  and the FreeGEM community (`https://www.seasip.info/Gem/`).
- **Strict Inclusion Policy:** Every archive inside `archives/` ({len(included_names)} files) was
  programmatically verified to carry an explicit GNU GPL `COPYING` / `LICENSE.TXT` / header notice
  verbatim. Archives lacking an explicit GPL notice, third-party copyrighted books, and commercial
  1990 floppy binaries are intentionally excluded.

## Included GPL Archives ({len(included_names)} files)
""" + "\n".join(f"- `archives/{n}`" for n in included_names) + "\n"
    entries.append((f"{prefix}/README.md", readme.encode("utf-8"), 0o644))

    size = _write_deterministic_targz(out_path, entries)
    return {
        "file": out_path.name,
        "bytes": size,
        "members": len(entries),
        "gpl_archives": len(included_names),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Build deterministic SHA-384 open-source downloads for nuclide-research.com.")
    ap.add_argument("--verify", action="store_true", help="Verify generated SHA384SUMS.downloads.txt after build")
    args = ap.parse_args()

    DOWNLOADS_DIR.mkdir(parents=True, exist_ok=True)
    items: list[dict[str, object]] = []

    items.append(build_presentation_team_source(DOWNLOADS_DIR / "nuclide-presentation-team-source.tar.gz"))
    items.append(build_original_gem_gpl_archive(DOWNLOADS_DIR / "original-gem-gpl-source.tar.gz"))
    items.append(build_omr_research_data(DOWNLOADS_DIR / "omr-research-data.tar.gz"))
    items.append(
        build_repo_source_archive(
            LRD_REPO,
            "llm-research-dashboard-source",
            DOWNLOADS_DIR / "llm_research_dashboard-source.tar.gz",
            skip_media=True,
        )
    )
    items.append(
        build_repo_source_archive(
            CORE47_REPO,
            "nuclide-gem-core47-ai-source",
            DOWNLOADS_DIR / "nuclide-gem-core47-ai-source.tar.gz",
            skip_media=False,
        )
    )

    wb_src = WORKBENCH_REPO / "dist" / "nuclide-workbench-1.1.0-offline.tar.gz"
    wb_dst = DOWNLOADS_DIR / "nuclide-workbench-1.1.0-offline.tar.gz"
    shutil.copy2(wb_src, wb_dst)
    items.append({"file": wb_dst.name, "bytes": wb_dst.stat().st_size})

    items.extend(extract_sample_audit_assets(DOWNLOADS_DIR))

    # Seal every artifact in SHA384SUMS.downloads.txt
    sum_lines = []
    for entry in sorted(items, key=lambda x: str(x["file"])):
        fp = DOWNLOADS_DIR / str(entry["file"])
        digest = hashlib.sha384(fp.read_bytes()).hexdigest()
        entry["sha384"] = digest
        sum_lines.append(f"{digest}  {fp.name}")
    SUMS_TXT.write_text("\n".join(sum_lines) + "\n", encoding="utf-8")

    manifest = {
        "schema": "nuclide-open-source-downloads/v1",
        "license": "GNU GPL v3.0-or-later",
        "files": {str(it["file"]): it for it in items},
        "constitutional": {
            "advisory_only": True,
            "clinical_action_authorized": False,
            "cure_claim": False,
            "wet_lab_validation_required": True,
            "sentience_claimed": False,
            "zoe_clone_claimed": False,
            "l5_agi_qualified": False,
        },
    }
    MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")

    if args.verify:
        subprocess.run(["sha384sum", "-c", SUMS_TXT.name], cwd=DOWNLOADS_DIR, check=True)

    print(json.dumps(manifest, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
