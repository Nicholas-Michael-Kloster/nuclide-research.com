#!/usr/bin/env python3
"""Maintain and compile the dated & timed ABLATION Updates feed (`assets/nuclide-ablation-updates.js`).

Usage (append a new dated & timed update automatically and rebuild JS):
  python3 tools/log_ablation_update.py \
    --version v2.99.0 --session "Session 107" --category modules \
    --title "New module added" --summary "Exact verified description" \
    --modules "ablation/foo.py,tests/test_foo.py" --metrics "120 passed"

Usage (compile existing tools/ablation_updates.json -> assets/nuclide-ablation-updates.js):
  python3 tools/log_ablation_update.py --build-only
"""
from __future__ import annotations

import argparse
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
UPDATES_JSON = REPO_ROOT / "tools" / "ablation_updates.json"
OUT_JS = REPO_ROOT / "assets" / "nuclide-ablation-updates.js"


def build_js() -> Path:
    items = json.loads(UPDATES_JSON.read_text(encoding="utf-8"))
    payload = {
        "contract": "nuclide-ablation-updates/v1",
        "count": len(items),
        "latest_version": items[0]["version"] if items else "v2.98.0",
        "latest_timestamp_utc": items[0]["timestamp_utc"] if items else "",
        "items": items,
    }
    js_str = (
        "/* Nuclide Research v51 - Dated & Timed ABLATION Software Updates Feed */\n"
        "window.NUCLIDE_ABLATION_UPDATES = "
        + json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        + ";\n"
    )
    OUT_JS.write_text(js_str, encoding="utf-8")
    print(f"Built {OUT_JS.relative_to(REPO_ROOT)} ({len(js_str.encode('utf-8')):,} bytes, {len(items)} updates)")
    return OUT_JS


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--build-only", action="store_true")
    ap.add_argument("--version", default="v2.98.0")
    ap.add_argument("--session", default="")
    ap.add_argument("--category", default="modules", choices=("tool-gaps", "cern-re", "security-audit", "modules", "models-ai", "isa-formats", "benchmarks"))
    ap.add_argument("--title", default="")
    ap.add_argument("--summary", default="")
    ap.add_argument("--modules", default="")
    ap.add_argument("--metrics", default="")
    ap.add_argument("--commit", default="")
    args = ap.parse_args()

    if not args.build_only and args.title.strip():
        now_utc = datetime.now(timezone.utc)
        now_cst = now_utc - timedelta(hours=6)
        entry = {
            "id": f"upd-{now_utc.strftime('%Y-%m-%d-%H%M')}",
            "date": now_cst.strftime("%Y-%m-%d"),
            "time_cst": now_cst.strftime("%H:%M CST"),
            "timestamp_utc": now_utc.strftime("%Y-%m-%dT%H:%MZ"),
            "version": args.version.strip(),
            "session": args.session.strip() or "Live Release",
            "category": args.category,
            "title": args.title.replace("\u2014", " - ").strip(),
            "summary": args.summary.replace("\u2014", " - ").strip(),
            "modules": [m.strip() for m in args.modules.split(",") if m.strip()],
            "metrics": args.metrics.replace("\u2014", " - ").strip(),
            "commit": args.commit.strip(),
        }
        items = json.loads(UPDATES_JSON.read_text(encoding="utf-8"))
        items.insert(0, entry)
        UPDATES_JSON.write_text(json.dumps(items, indent=2, ensure_ascii=True) + "\n", encoding="utf-8")

    build_js()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
