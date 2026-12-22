#!/usr/bin/env python3
"""Ultra Media Pipeline for nuclide-research.com (Nano Banana 3 + Google Flow / Veo 3.1).

Processes raw high-DPI PNG/JPG artwork and 4K MP4/MOV/WEBM ambient motion loops
from `assets/raw/` into web-ready `.webp`, `.webm` (VP9), and `.mp4` (H.264)
assets in `assets/ultra-media/`, generates matching first-frame `.webp` posters,
optionally synthesizes a seamless breathing-halo hero video loop from `hero-ring.png`
when `hero-ring.mp4` is not yet present, syncs to `papers.nuclide-research.com/media/`,
and writes `assets/ultra-media/manifest.json`.

Usage:
  python3 scripts/optimize_ultra_media.py
  python3 scripts/optimize_ultra_media.py --sync-papers-media
  python3 scripts/optimize_ultra_media.py --watch --sync-papers-media
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
import math
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time

from PIL import Image, ImageEnhance, ImageOps

REPO_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = REPO_ROOT / "assets" / "raw"
OUT_DIR = REPO_ROOT / "assets" / "ultra-media"
PAPERS_MEDIA_DIR = Path("/home/cowboy/research/papers-nuclide-research/assets/media")
CDN_BASE = "https://papers.nuclide-research.com/media"

MAX_VIDEO_BYTES = 2_500_000

# Canonical slots, target dimensions, and usage metadata
SLOTS: dict[str, dict[str, object]] = {
    "hero-ring": {
        "role": "hero",
        "size": (1200, 1200),
        "video_size": (720, 720),
        "aspect": "1:1",
        "description": "Operational Metacognition hero ambient luminous magenta ring loop (Flow / Omni 4K MP4 or Nano Banana 3 PNG)",
    },
    "sys-ablation": {
        "role": "system_card",
        "size": (1200, 1500),
        "video_size": (720, 900),
        "aspect": "4:5",
        "description": "ABLATION carousel card media (Nano Banana 3 4:5 PNG or Flow MP4)",
    },
    "sys-zoe": {
        "role": "system_card",
        "size": (1200, 1500),
        "video_size": (720, 900),
        "aspect": "4:5",
        "description": "Zoe carousel card media (Nano Banana 3 4:5 PNG or Flow MP4)",
    },
    "sys-gemos": {
        "role": "system_card",
        "size": (1200, 1500),
        "video_size": (720, 900),
        "aspect": "4:5",
        "description": "GEM OS carousel card media (Nano Banana 3 4:5 PNG or Flow MP4)",
    },
    "sys-kevlar": {
        "role": "system_card",
        "size": (1200, 1500),
        "video_size": (720, 900),
        "aspect": "4:5",
        "description": "Kevlar & CEROTTO carousel card media (Nano Banana 3 4:5 PNG or Flow MP4)",
    },
    "res-collapse": {
        "role": "research_card",
        "size": (1200, 1200),
        "video_size": (720, 720),
        "aspect": "1:1",
        "description": "Latest research card 1: Resolving multi-LLM semantic collapse in skill agents",
    },
    "res-volume": {
        "role": "research_card",
        "size": (1200, 1200),
        "video_size": (720, 720),
        "aspect": "1:1",
        "description": "Latest research card 2: Measuring pre-selection geometry via Accessible Volume",
    },
    "res-entropy": {
        "role": "research_card",
        "size": (1200, 1200),
        "video_size": (720, 720),
        "aspect": "1:1",
        "description": "Latest research card 3: Beyond neural scaling limits and Shannon entropy",
    },
}

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp"}
VIDEO_EXTS = {".mp4", ".mov", ".webm", ".mkv"}


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _run(cmd: list[str]) -> None:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Command failed ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr[-800:]}")


def _save_webp(img: Image.Image, dest: Path, size: tuple[int, int], quality: int = 86) -> dict[str, object]:
    fitted = ImageOps.fit(img.convert("RGB"), size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    cwebp_bin = shutil.which("cwebp")
    if cwebp_bin:
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
            tmp_path = Path(tmp.name)
        try:
            fitted.save(tmp_path, format="PNG")
            _run([cwebp_bin, "-q", str(quality), "-m", "6", str(tmp_path), "-o", str(dest)])
        finally:
            tmp_path.unlink(missing_ok=True)
    else:
        fitted.save(dest, format="WEBP", quality=quality, method=6)
    return {
        "file": dest.name,
        "url": f"{CDN_BASE}/{dest.name}",
        "bytes": dest.stat().st_size,
        "width": size[0],
        "height": size[1],
        "sha256": _sha256(dest),
    }


def _transcode_video(src: Path, stem: str, target_wh: tuple[int, int], poster_wh: tuple[int, int]) -> dict[str, object]:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg is required for video transcoding")
    w, h = target_wh
    vf = (
        f"scale={w}:{h}:force_original_aspect_ratio=increase,"
        f"crop={w}:{h},fps=30,format=yuv420p"
    )
    mp4_out = OUT_DIR / f"{stem}.mp4"
    webm_out = OUT_DIR / f"{stem}.webm"
    poster_out = OUT_DIR / f"{stem}-poster.webp"

    # H.264 MP4 (stripped audio, faststart, <= 2.5 MB)
    for crf in (22, 26, 30):
        _run([
            ffmpeg, "-y", "-i", str(src), "-an", "-t", "8",
            "-vf", vf, "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
            "-profile:v", "high", "-level", "4.0", "-movflags", "+faststart",
            str(mp4_out),
        ])
        if mp4_out.stat().st_size <= MAX_VIDEO_BYTES:
            break

    # VP9 WebM (stripped audio, <= 2.5 MB)
    for crf in (26, 32, 36):
        _run([
            ffmpeg, "-y", "-i", str(src), "-an", "-t", "8",
            "-vf", vf, "-c:v", "libvpx-vp9", "-crf", str(crf), "-b:v", "0",
            "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
            str(webm_out),
        ])
        if webm_out.stat().st_size <= MAX_VIDEO_BYTES:
            break

    # Extract first frame as crisp WebP poster
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tmp:
        tmp_png = Path(tmp.name)
    try:
        _run([ffmpeg, "-y", "-i", str(src), "-frames:v", "1", str(tmp_png)])
        with Image.open(tmp_png) as frame:
            poster_meta = _save_webp(frame, poster_out, poster_wh, quality=86)
    finally:
        tmp_png.unlink(missing_ok=True)

    return {
        "mp4": {
            "file": mp4_out.name,
            "url": f"{CDN_BASE}/{mp4_out.name}",
            "bytes": mp4_out.stat().st_size,
            "width": w,
            "height": h,
            "sha256": _sha256(mp4_out),
        },
        "webm": {
            "file": webm_out.name,
            "url": f"{CDN_BASE}/{webm_out.name}",
            "bytes": webm_out.stat().st_size,
            "width": w,
            "height": h,
            "sha256": _sha256(webm_out),
        },
        "poster": poster_meta,
    }


def _synthesize_ambient_loop(src_png: Path, stem: str, target_wh: tuple[int, int]) -> dict[str, object]:
    """Synthesize a seamless 6s breathing-halo ambient loop from a Nano Banana PNG until a Flow MP4 is supplied."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg is required for ambient loop synthesis")
    w, h = target_wh
    fps = 24
    total_frames = fps * 6  # exact 6-second seamless sinusoidal cycle

    with Image.open(src_png) as raw:
        base = ImageOps.fit(raw.convert("RGB"), (w, h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))

    with tempfile.TemporaryDirectory(prefix="nuclide_loop_") as tmp_dir:
        tmp_path = Path(tmp_dir)
        for i in range(total_frames):
            phase = 2.0 * math.pi * (i / total_frames)
            # Gentle organic optical breath (scale 1.000 -> 1.032, subtle luminance pulse 0.96 -> 1.07)
            scale = 1.0 + 0.016 * (1.0 - math.cos(phase))
            lum = 1.015 + 0.055 * math.sin(phase)
            nw, nh = int(round(w * scale)), int(round(h * scale))
            zoomed = base.resize((nw, nh), Image.Resampling.BILINEAR)
            left = (nw - w) // 2
            top = (nh - h) // 2
            cropped = zoomed.crop((left, top, left + w, top + h))
            frame = ImageEnhance.Brightness(cropped).enhance(lum)
            frame.save(tmp_path / f"f_{i:04d}.jpg", quality=92)

        mp4_out = OUT_DIR / f"{stem}.mp4"
        webm_out = OUT_DIR / f"{stem}.webm"

        _run([
            ffmpeg, "-y", "-framerate", str(fps), "-i", str(tmp_path / "f_%04d.jpg"),
            "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "22",
            "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart",
            str(mp4_out),
        ])
        _run([
            ffmpeg, "-y", "-framerate", str(fps), "-i", str(tmp_path / "f_%04d.jpg"),
            "-an", "-c:v", "libvpx-vp9", "-crf", "28", "-b:v", "0",
            "-pix_fmt", "yuv420p", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
            str(webm_out),
        ])

    return {
        "mp4": {
            "file": mp4_out.name,
            "url": f"{CDN_BASE}/{mp4_out.name}",
            "bytes": mp4_out.stat().st_size,
            "width": w,
            "height": h,
            "sha256": _sha256(mp4_out),
        },
        "webm": {
            "file": webm_out.name,
            "url": f"{CDN_BASE}/{webm_out.name}",
            "bytes": webm_out.stat().st_size,
            "width": w,
            "height": h,
            "sha256": _sha256(webm_out),
        },
        "synthesized_from_still": True,
    }


def optimize_once(sync_papers_media: bool = False) -> dict[str, object]:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    manifest_slots: dict[str, dict[str, object]] = {}

    for stem, spec in SLOTS.items():
        size = spec["size"]  # type: ignore[assignment]
        vsize = spec["video_size"]  # type: ignore[assignment]
        entry: dict[str, object] = {
            "slot": stem,
            "role": spec["role"],
            "aspect": spec["aspect"],
            "target_image_px": list(size),
            "target_video_px": list(vsize),
            "description": spec["description"],
            "raw_drop_filenames": [f"assets/raw/{stem}.png", f"assets/raw/{stem}.mp4"],
        }

        raw_img = next((RAW_DIR / f"{stem}{ext}" for ext in (".png", ".webp", ".jpg", ".jpeg") if (RAW_DIR / f"{stem}{ext}").is_file()), None)
        raw_vid = next((RAW_DIR / f"{stem}{ext}" for ext in (".mp4", ".mov", ".webm") if (RAW_DIR / f"{stem}{ext}").is_file()), None)

        if raw_img:
            with Image.open(raw_img) as im:
                entry["image"] = _save_webp(im, OUT_DIR / f"{stem}.webp", size, quality=86)
            entry["raw_image_source"] = raw_img.name

        if raw_vid:
            entry["video"] = _transcode_video(raw_vid, stem, vsize, size)
            entry["raw_video_source"] = raw_vid.name
        elif stem == "hero-ring" and raw_img:
            # Always keep hero ambient video loop ready even before a Flow 4K MP4 is dropped in assets/raw/
            v_info = _synthesize_ambient_loop(raw_img, stem, vsize)
            v_info["poster"] = entry["image"]
            entry["video"] = v_info

        manifest_slots[stem] = entry

    # Process any extra user-supplied raw files not in SLOTS
    for fpath in sorted(RAW_DIR.iterdir()):
        if not fpath.is_file() or fpath.stem in SLOTS or fpath.name.lower() == "readme.md":
            continue
        ext = fpath.suffix.lower()
        if ext in IMAGE_EXTS:
            with Image.open(fpath) as im:
                manifest_slots[fpath.stem] = {
                    "slot": fpath.stem,
                    "role": "extra_image",
                    "image": _save_webp(im, OUT_DIR / f"{fpath.stem}.webp", (1200, 1200), quality=86),
                    "raw_image_source": fpath.name,
                }
        elif ext in VIDEO_EXTS:
            manifest_slots[fpath.stem] = {
                "slot": fpath.stem,
                "role": "extra_video",
                "video": _transcode_video(fpath, fpath.stem, (720, 720), (1200, 1200)),
                "raw_video_source": fpath.name,
            }

    manifest = {
        "pipeline": "nuclide-ultra-media-v1",
        "generated_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "cdn_base": CDN_BASE,
        "max_video_bytes": MAX_VIDEO_BYTES,
        "slots": manifest_slots,
    }
    (OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    if sync_papers_media:
        PAPERS_MEDIA_DIR.mkdir(parents=True, exist_ok=True)
        for item in sorted(OUT_DIR.iterdir()):
            if item.is_file() and item.suffix.lower() in {".webp", ".webm", ".mp4", ".json"}:
                shutil.copy2(item, PAPERS_MEDIA_DIR / item.name)

    return manifest


def _raw_fingerprint() -> dict[str, tuple[int, int]]:
    if not RAW_DIR.is_dir():
        return {}
    return {
        p.name: (p.stat().st_mtime_ns, p.stat().st_size)
        for p in sorted(RAW_DIR.iterdir())
        if p.is_file() and p.suffix.lower() in (IMAGE_EXTS | VIDEO_EXTS)
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Optimize Nano Banana 3 and Google Flow assets for nuclide-research.com")
    parser.add_argument("--sync-papers-media", action="store_true", help="Mirror optimized assets into papers.nuclide-research.com/assets/media/")
    parser.add_argument("--watch", action="store_true", help="Watch assets/raw/ for new Nano Banana 3 PNGs or Flow 4K MP4 exports")
    parser.add_argument("--interval", type=float, default=2.0, help="Watch poll interval in seconds")
    args = parser.parse_args()

    manifest = optimize_once(sync_papers_media=args.sync_papers_media)
    print(json.dumps(manifest, indent=2))

    if args.watch:
        prev = _raw_fingerprint()
        print(f"Watching {RAW_DIR} (Ctrl+C to stop)...", file=sys.stderr)
        try:
            while True:
                time.sleep(args.interval)
                cur = _raw_fingerprint()
                if cur != prev:
                    prev = cur
                    manifest = optimize_once(sync_papers_media=args.sync_papers_media)
                    print(f"[{manifest['generated_utc']}] Rebuilt {len(manifest['slots'])} ultra-media slots.", file=sys.stderr)
        except KeyboardInterrupt:
            return 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
