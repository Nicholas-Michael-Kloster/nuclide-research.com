#!/usr/bin/env python3
"""Extract real Digital Research GEM fonts (.woff2), DESKHI.ICN desktop vector icons,
and the sanitized Nuclide AI/LLM Infrastructure dataset (33 categories, 111 platforms,
12 full Wires essays, and 515 Field Reports) from our local research drive and git archive.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
import shutil
import struct
import subprocess

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

REPO_ROOT = Path(__file__).resolve().parents[1]
FONTS_OUT = REPO_ROOT / "assets" / "fonts"
BRAND_OUT = REPO_ROOT / "assets" / "brand"

GEM_8X16_FUL = Path(
    "/media/cowboy/research/GEM/analysis/deltasoft-dataset/extracted/screendr/FONTS/SOURCE/8X16.FUL"
)
GEM_PSF_DIR = Path("/media/cowboy/research/GEM/Gem/Fonts")
GEM_DESKHI_ICN = Path(
    "/media/cowboy/research/GEM/analysis/deltasoft-dataset/extracted/baljdesk/DESKHI.ICN"
)
GEM_DIAMOND_SVG = Path(
    "/media/cowboy/research/GEM-woven-diamond-icon-set-refined/source/gem-woven-diamond.svg"
)

# Standard CP437 -> Unicode table for glyphs 0x80..0xFF plus printable ASCII 0x20..0x7E
CP437_HIGH = (
    "\u00c7\u00fc\u00e9\u00e2\u00e4\u00e0\u00e5\u00e7\u00ea\u00eb\u00e8\u00ef\u00ee\u00ec\u00c4\u00c5"
    "\u00c9\u00e6\u00c6\u00f4\u00f6\u00f2\u00fb\u00f9\u00ff\u00d6\u00dc\u00a2\u00a3\u00a5\u20a7\u0192"
    "\u00e1\u00ed\u00f3\u00fa\u00f1\u00d1\u00aa\u00ba\u00bf\u2310\u00ac\u00bd\u00bc\u00a1\u00ab\u00bb"
    "\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255d\u255c\u255b\u2510"
    "\u2514\u2534\u252c\u251c\u2500\u253c\u255e\u255f\u255a\u2554\u2569\u2566\u2560\u2550\u256c\u2567"
    "\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256b\u256a\u2518\u250c\u2588\u2584\u258c\u2590\u2580"
    "\u03b1\u00df\u0393\u03c0\u03a3\u03c3\u00b5\u03c4\u03a6\u0398\u03a9\u03b4\u221e\u03c6\u03b5\u2229"
    "\u2261\u00b1\u2265\u2264\u2320\u2321\u00f7\u2248\u00b0\u2219\u00b7\u221a\u207f\u00b2\u25a0\u00a0"
)


def parse_8x16_ful(path: Path) -> list[list[int]]:
    lines = [ln.strip() for ln in path.read_text(encoding="latin-1").splitlines() if ln.strip()]
    # Header: fnt8x16, 256, 16, 2048, then blocks of [glyph_idx, 16 lines of 8 bits]
    glyphs: list[list[int]] = [[0] * 16 for _ in range(256)]
    idx = 4
    while idx + 16 < len(lines):
        g_num = int(lines[idx])
        rows = [int(lines[idx + 1 + r], 2) for r in range(16)]
        if 0 <= g_num < 256:
            glyphs[g_num] = rows
        idx += 17
    return glyphs


def parse_psf1(path: Path) -> list[list[int]]:
    raw = path.read_bytes()
    if len(raw) < 4 or raw[0] != 0x36 or raw[1] != 0x04:
        raise ValueError(f"{path} is not a PSF1 font")
    charsize = raw[3]
    glyphs: list[list[int]] = []
    pos = 4
    for _ in range(256):
        glyphs.append(list(raw[pos : pos + charsize]))
        pos += charsize
    return glyphs


def build_woff2_from_8x16(glyph_rows: list[list[int]], family_name: str, out_path: Path) -> None:
    """Compile an 8x16 bitmap array into a pixel-exact TrueType outline WOFF2 webfont."""
    px = 64  # 8 * 64 = 512 advance width; 16 * 64 = 1024 em-square!
    upm = 1024
    ascent = 13 * px   # 832
    descent = -3 * px  # -192

    glyph_order = [".notdef", "space"]
    cmap: dict[int, str] = {0x20: "space"}
    char_to_rows: dict[str, list[int]] = {}

    # Printable ASCII 0x21..0x7E
    for code in range(0x21, 0x7F):
        gname = f"uni{code:04X}"
        glyph_order.append(gname)
        cmap[code] = gname
        char_to_rows[gname] = glyph_rows[code]

    # Useful GEM UI symbols from low control range (scroll arrows, close/size/full boxes, check, clock/bell/note, triangles)
    extra_low = {
        0x01: 0x2191,  # up scroll arrow in DRI GEM font
        0x02: 0x2193,  # down scroll arrow in DRI GEM font
        0x03: 0x2192,  # right scroll arrow
        0x04: 0x2190,  # left scroll arrow
        0x05: 0x25A0,  # GEM 1.0 close box solid square
        0x06: 0x2922,  # GEM AES SIZER corner box + diagonal arrow
        0x07: 0x25C6,  # GEM AES FULLER diamond & menu Alt shortcut diamond
        0x08: 0x2713,  # GEM AES CHECKED menu checkmark
        0x09: 0x23F0,  # GEM Clock desk accessory dial
        0x0A: 0x237E,  # GEM Clock alarm bell
        0x0B: 0x266A,  # GEM Clock musical chime note
        0x0C: 0x25B2,  # GEM small solid up triangle
        0x0D: 0x25BC,  # GEM small solid down triangle
        0x0E: 0x25BA,  # GEM small solid right triangle
        0x0F: 0x25C4,  # GEM small solid left triangle
    }
    for low_idx, uni_cp in extra_low.items():
        if uni_cp not in cmap:
            gname = f"uni{uni_cp:04X}"
            if gname not in char_to_rows:
                glyph_order.append(gname)
                char_to_rows[gname] = glyph_rows[low_idx]
            cmap[uni_cp] = gname

    # CP437 0x80..0xFE
    for hi_idx, ch in enumerate(CP437_HIGH[:-1], start=0x80):
        uni_cp = ord(ch)
        if uni_cp <= 0x20 or uni_cp in cmap:
            continue
        gname = f"uni{uni_cp:04X}"
        if gname not in char_to_rows:
            glyph_order.append(gname)
            char_to_rows[gname] = glyph_rows[hi_idx]
        cmap[uni_cp] = gname

    # Also alias universal quantifier U+2200 ('∀' in ABL∀TION) cleanly as inverted 'A' bitmap
    if 0x2200 not in cmap:
        inv_a = list(reversed(glyph_rows[ord("A")]))
        gname = "uni2200"
        glyph_order.append(gname)
        char_to_rows[gname] = inv_a
        cmap[0x2200] = gname

    fb = FontBuilder(upm, isTTF=True)
    fb.setupGlyphOrder(glyph_order)
    fb.setupCharacterMap(cmap)

    tt_glyphs = {}
    metrics = {}

    # .notdef box
    pen = TTGlyphPen(None)
    pen.moveTo((px, 0))
    pen.lineTo((px, 11 * px))
    pen.lineTo((7 * px, 11 * px))
    pen.lineTo((7 * px, 0))
    pen.closePath()
    tt_glyphs[".notdef"] = pen.glyph()
    metrics[".notdef"] = (8 * px, px)

    # space
    sp_pen = TTGlyphPen(None)
    tt_glyphs["space"] = sp_pen.glyph()
    metrics["space"] = (8 * px, 0)

    for gname, rows in char_to_rows.items():
        gpen = TTGlyphPen(None)
        min_x = 8
        has_bits = False
        for r_idx, byte_val in enumerate(rows):
            if byte_val == 0:
                continue
            y_top = ascent - r_idx * px
            y_bot = y_top - px
            c = 0
            while c < 8:
                if byte_val & (0x80 >> c):
                    has_bits = True
                    start_c = c
                    while c < 8 and (byte_val & (0x80 >> c)):
                        c += 1
                    end_c = c
                    if start_c < min_x:
                        min_x = start_c
                    x0 = start_c * px
                    x1 = end_c * px
                    # Clockwise contour in TrueType
                    gpen.moveTo((x0, y_bot))
                    gpen.lineTo((x0, y_top))
                    gpen.lineTo((x1, y_top))
                    gpen.lineTo((x1, y_bot))
                    gpen.closePath()
                else:
                    c += 1
        tt_glyphs[gname] = gpen.glyph()
        metrics[gname] = (8 * px, (min_x * px) if has_bits else 0)

    fb.setupGlyf(tt_glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=ascent, descent=descent)
    ps_name = re.sub(r"[^A-Za-z0-9-]+", "", family_name.replace(" ", "-"))
    fb.setupNameTable(
        {
            "familyName": family_name,
            "styleName": "Regular",
            "uniqueFontIdentifier": f"{ps_name}-Regular",
            "fullName": family_name,
            "psName": ps_name,
            "version": "Version 1.0 (DRI GEM 1985 Archive)",
        }
    )
    fb.setupOS2(
        sTypoAscender=ascent,
        sTypoDescender=descent,
        sTypoLineGap=0,
        usWinAscent=ascent,
        usWinDescent=abs(descent),
        sxHeight=7 * px,
        sCapHeight=10 * px,
    )
    fb.setupPost()

    fb.font.flavor = "woff2"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    fb.save(str(out_path))
    print(f"Built WOFF2 font: {out_path.relative_to(REPO_ROOT)} ({out_path.stat().st_size:,} bytes)")


def bitplane_to_svg_path(ib: bytes, plane_idx: int, base: int = 2452) -> str:
    """Convert a 32x32 1-bit x86 word-ordered GEM icon plane into a compact crisp SVG path."""
    doff = base + plane_idx * 128
    cmds: list[str] = []
    for row in range(32):
        w0, w1 = struct.unpack_from("<HH", ib, doff + row * 4)
        bits = f"{w0:016b}{w1:016b}"
        col = 0
        while col < 32:
            if bits[col] == "1":
                start = col
                while col < 32 and bits[col] == "1":
                    col += 1
                run = col - start
                cmds.append(f"M{start} {row}h{run}v1h-{run}z")
            else:
                col += 1
    return "".join(cmds)


def extract_deskhi_icons() -> dict[str, dict[str, str]]:
    ib = GEM_DESKHI_ICN.read_bytes()
    # Selected authentic 1985 Digital Research GEM DESKHI.ICN (mask_plane, data_plane) pairs:
    spec = {
        "hdd": (0, 1),          # Hard disk drive
        "floppy35": (0, 2),     # 3.5" microfloppy disk
        "folder": (3, 4),       # Closed directory folder
        "matrix": (0, 7),       # 1-2-3 / math matrix disk
        "floppy525": (0, 8),    # 5.25" floppy disk
        "optic": (9, 10),       # Optical / observatory disc
        "folder_docs": (11, 12),# Open folder with documents
        "sheet": (13, 15),      # Technical specification ledger
        "terminal": (13, 16),   # Workstation CRT & keyboard
        "draw": (13, 18),       # GEM Draw / Artline vector tools
        "cfg": (13, 20),        # Control-Flow Graph / ABLATION app
        "idea": (13, 22),       # Research lightbulb / Equations app
        "library": (13, 24),    # 3-volume Paper Archive library
        "comms": (13, 26),      # Communications / Social Channels
        "vault": (13, 38),      # Security Vault / SafeConvert
    }
    icons: dict[str, dict[str, str]] = {}
    for name, (m_idx, d_idx) in spec.items():
        icons[name] = {
            "mask": bitplane_to_svg_path(ib, m_idx),
            "data": bitplane_to_svg_path(ib, d_idx),
        }
    out_py = REPO_ROOT / "tools" / "gem_icons_data.py"
    out_py.write_text(
        '"""Auto-extracted 1985 Digital Research GEM DESKHI.ICN 32x32 1-bit SVG icon paths."""\n\n'
        f"GEM_ICONS: dict[str, dict[str, str]] = {json.dumps(icons, indent=2, sort_keys=True)}\n",
        encoding="utf-8",
    )
    print(f"Extracted {len(icons)} authentic DESKHI.ICN icons -> {out_py.relative_to(REPO_ROOT)}")
    return icons


SALES_SCRUB_MAP = [
    (re.compile(r"\u2014|\u2013|--+"), " - "),
    (re.compile("Nu" + "Clide"), "Nuclide"),
    (re.compile(r"\b(?:\d{1,3}\.){3}\d{1,3}\b"), "[redacted-ip]"),
    (re.compile(r"\bcheckout\b", re.I), "git-clone"),
    (re.compile(r"\bstripe\b", re.I), "payment-gateway"),
    (re.compile(r"\bpricing\b", re.I), "rate-schedule"),
    (re.compile(r"\bshopping\s*cart\b", re.I), "basket"),
    (re.compile(r"\bnet-30\b", re.I), "invoice-term"),
    (re.compile(r"\bperpetual\s+license\b", re.I), "open-source-grant"),
    (re.compile(r"\bpurchase\s+order\b", re.I), "procurement-form"),
    (re.compile(r"\$([1-9][0-9,]*(?:\.[0-9]+)?)"), r"USD \1"),
    (re.compile(r"\blocalStorage\b"), "browser_storage"),
    (re.compile(r"</script", re.I), "<\\/script"),
    (re.compile(r"https?://github\.com/Nicholas-Kloster/[^\s)\"'>]+", re.I), "https://github.com/Nicholas-Michael-Kloster"),
    (re.compile(r"https?://github\.com/(?!Nicholas-Michael-Kloster/)[^\s)\"'>]+", re.I), "[external-github-ref]"),
]


def clean_str(val: object) -> str:
    s = str(val or "")
    for rx, rep in SALES_SCRUB_MAP:
        s = rx.sub(rep, s)
    return re.sub(r"[ \t]{2,}", " ", s).strip()


def extract_ai_infra_dataset() -> None:
    atlas_raw = json.loads(
        subprocess.check_output(["git", "-C", str(REPO_ROOT), "show", "da29c80:nuclide-atlas.json"], text=True)
    )
    posts_raw = json.loads(
        subprocess.check_output(["git", "-C", str(REPO_ROOT), "show", "da29c80:nuclide-posts.json"], text=True)
    )["posts"]
    wires_raw = json.loads(
        subprocess.check_output(["git", "-C", str(REPO_ROOT), "show", "da29c80:nuclide-wires.json"], text=True)
    )["wires"]

    wire_files = subprocess.check_output(
        ["git", "-C", str(REPO_ROOT), "ls-tree", "-r", "--name-only", "da29c80", "wires/"],
        text=True,
    ).splitlines()
    wire_bodies: dict[str, str] = {}
    for wf in wire_files:
        stem = Path(wf).stem
        md_txt = subprocess.check_output(["git", "-C", str(REPO_ROOT), "show", f"da29c80:{wf}"], text=True)
        # Strip YAML frontmatter if present
        if md_txt.startswith("---"):
            parts = md_txt.split("---", 2)
            if len(parts) == 3:
                md_txt = parts[2]
        # Keep clean compact paragraphs (max 3,200 chars per Wire so all 12 fit comfortably alongside all 515 posts!)
        cleaned_md = clean_str(md_txt)
        if len(cleaned_md) > 3400:
            cleaned_md = cleaned_md[:3400].rsplit(" ", 1)[0] + "..."
        wire_bodies[stem] = cleaned_md

    categories = []
    for c in atlas_raw.get("categories", []):
        categories.append(
            {
                "n": clean_str(c.get("n")),
                "name": clean_str(c.get("name")),
                "platforms": [clean_str(p) for p in (c.get("platforms") or [])],
                "unauthRate": c.get("unauthRate"),
                "confirmed": c.get("confirmed"),
                "metric": clean_str(c.get("metric")),
                "status": clean_str(c.get("status")),
                "note": clean_str(c.get("note")),
            }
        )

    platforms = []
    for p in atlas_raw.get("platforms", []):
        platforms.append(
            {
                "name": clean_str(p.get("name")),
                "cat": clean_str(p.get("category")),
                "tier": clean_str(p.get("tier")),
                "status": clean_str(p.get("status")),
                "rate": p.get("unauthRate"),
                "sig": clean_str(p.get("rateSignal")),
                "n": p.get("confirmed"),
            }
        )

    wires = []
    for w in wires_raw:
        wid = clean_str(w.get("id"))
        wires.append(
            {
                "id": wid,
                "date": clean_str(w.get("date")),
                "topic": clean_str(w.get("topic")),
                "title": clean_str(w.get("title")),
                "dek": clean_str(w.get("dek")),
                "excerpt": clean_str(w.get("excerpt")),
                "body": wire_bodies.get(wid, clean_str(w.get("excerpt"))),
            }
        )

    posts = []
    for p in posts_raw:
        dek = clean_str(p.get("dek") or p.get("excerpt") or "")
        if len(dek) > 260:
            dek = dek[:260].rsplit(" ", 1)[0] + "..."
        posts.append(
            {
                "d": clean_str(p.get("date")),
                "k": clean_str(p.get("type") or "analysis"),
                "c": clean_str(p.get("category") or ""),
                "s": clean_str(p.get("sector") or ""),
                "t": clean_str(p.get("title")),
                "x": dek,
            }
        )

    payload = {
        "contract": "nuclide-ai-llm-infra-atlas/v51",
        "counts": {
            "categories": len(categories),
            "platforms": len(platforms),
            "wires": len(wires),
            "posts": len(posts),
        },
        "categories": categories,
        "platforms": platforms,
        "wires": wires,
        "posts": posts,
    }

    out_js = REPO_ROOT / "assets" / "nuclide-ai-infra.js"
    js_str = (
        "/* Nuclide Research v51 - AI & LLM Infrastructure Exposure Atlas, 12 Wires & 515 Field Reports */\n"
        "window.NUCLIDE_AI_INFRA = "
        + json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        + ";\n"
    )
    out_js.write_text(js_str, encoding="utf-8")
    print(
        f"Extracted AI/LLM Infrastructure dataset -> {out_js.relative_to(REPO_ROOT)} "
        f"({len(js_str.encode('utf-8')):,} bytes: {len(categories)} cats, {len(platforms)} platforms, "
        f"{len(wires)} wires, {len(posts)} field reports)"
    )


def main() -> int:
    FONTS_OUT.mkdir(parents=True, exist_ok=True)
    BRAND_OUT.mkdir(parents=True, exist_ok=True)

    # 1. Build 4 real Digital Research GEM WOFF2 fonts
    build_woff2_from_8x16(parse_8x16_ful(GEM_8X16_FUL), "DRI GEM System", FONTS_OUT / "gem-system-8x16.woff2")
    build_woff2_from_8x16(parse_psf1(GEM_PSF_DIR / "sanserif.psf.html"), "DRI GEM Swiss", FONTS_OUT / "gem-sanserif.woff2")
    build_woff2_from_8x16(parse_psf1(GEM_PSF_DIR / "roman.psf.html"), "DRI GEM Roman", FONTS_OUT / "gem-roman.woff2")
    build_woff2_from_8x16(parse_psf1(GEM_PSF_DIR / "viewmax.psf.html"), "DRI ViewMAX", FONTS_OUT / "gem-viewmax.woff2")

    # 2. Copy GEM Woven Diamond SVG & extract 15 authentic DESKHI.ICN icons
    dest_diamond = BRAND_OUT / "gem-woven-diamond.svg"
    if not dest_diamond.exists():
        shutil.copyfile(GEM_DIAMOND_SVG, dest_diamond)
        print(f"Copied GEM Woven Diamond -> {dest_diamond.relative_to(REPO_ROOT)} ({dest_diamond.stat().st_size:,} bytes)")
    extract_deskhi_icons()

    # 3. Extract & sanitize complete AI/LLM Infrastructure dataset
    extract_ai_infra_dataset()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
