#!/usr/bin/env python3
"""1-command Stripe Payment Link & Cloudflare Worker activator for nuclide-research.com.

Strictly validates https://buy.stripe.com/... and https://*.workers.dev URLs,
updates checkout-config.json (nuclide-store-checkout/v3), rebuilds static pages
and Google Sites embeds (tools/build_research_site.py), reseals cryptographic
manifests (reseal.py), and prints exact next git/publish steps.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import subprocess
import sys

REPO_ROOT = Path(__file__).resolve().parents[1]
CONFIG_PATH = REPO_ROOT / "checkout-config.json"

STRIPE_PAYMENT_LINK_RE = re.compile(
    r"^https://buy\.stripe\.com/[A-Za-z0-9_-]{6,128}(?:\?[A-Za-z0-9_=&%.-]*)?$"
)
CLOUDFLARE_WORKER_RE = re.compile(
    r"^https://[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.workers\.dev(?:/[A-Za-z0-9_./-]*)?$"
)

SKU_ARG_MAP = (
    ("pro", "workbench-pro", "Nuclide Workbench Pro ($299 one-time)"),
    ("team", "workbench-team", "Nuclide Workbench Team ($1,995/yr)"),
    ("enterprise", "workbench-enterprise", "Nuclide Workbench Enterprise ($6,000/yr)"),
    ("sprint", "audit-sprint", "Air-Gapped AI Audit Sprint ($5,000 deposit)"),
)


def validate_stripe_link(url: str, label: str) -> str:
    cleaned = url.strip()
    if not cleaned:
        return ""
    if not STRIPE_PAYMENT_LINK_RE.match(cleaned):
        raise ValueError(
            f"Invalid {label} URL: {cleaned!r}. "
            "Must start with https://buy.stripe.com/ followed by a valid Stripe Payment Link slug."
        )
    return cleaned


def validate_worker_url(url: str) -> str:
    cleaned = url.strip()
    if not cleaned:
        return ""
    if not CLOUDFLARE_WORKER_RE.match(cleaned):
        raise ValueError(
            f"Invalid --worker URL: {cleaned!r}. "
            "Must be an HTTPS Cloudflare Workers URL matching https://<name>.<subdomain>.workers.dev[/path]."
        )
    return cleaned


def load_config(path: Path) -> dict[str, object]:
    if not path.is_file():
        raise FileNotFoundError(f"Missing checkout config at {path}")
    return json.loads(path.read_text(encoding="utf-8"))


def apply_updates(
    cfg: dict[str, object],
    *,
    pro: str | None = None,
    team: str | None = None,
    enterprise: str | None = None,
    sprint: str | None = None,
    worker: str | None = None,
    clear: bool = False,
) -> tuple[dict[str, object], list[str]]:
    links = cfg.get("stripe_links")
    if not isinstance(links, dict):
        links = {}
    else:
        links = dict(links)

    changes: list[str] = []

    if clear:
        for _flag, sku, label in SKU_ARG_MAP:
            links[sku] = ""
            changes.append(f"Cleared {sku} ({label})")
        cfg["stripe_payment_link"] = ""
        cfg["checkout_worker_url"] = ""
        changes.append("Cleared checkout_worker_url")

    provided = {
        "pro": pro,
        "team": team,
        "enterprise": enterprise,
        "sprint": sprint,
    }
    for flag, sku, label in SKU_ARG_MAP:
        raw_val = provided[flag]
        if raw_val is not None:
            validated = validate_stripe_link(raw_val, f"--{flag}")
            links[sku] = validated
            changes.append(f"Set {sku} ({label}) -> {validated or '<cleared>'}")

    if worker is not None:
        validated_worker = validate_worker_url(worker)
        cfg["checkout_worker_url"] = validated_worker
        changes.append(f"Set checkout_worker_url -> {validated_worker or '<cleared>'}")

    # Keep canonical default stripe_payment_link aligned with workbench-pro
    cfg["stripe_links"] = {
        "workbench-pro": str(links.get("workbench-pro", "")),
        "workbench-team": str(links.get("workbench-team", "")),
        "workbench-enterprise": str(links.get("workbench-enterprise", "")),
        "audit-sprint": str(links.get("audit-sprint", "")),
    }
    cfg["stripe_payment_link"] = cfg["stripe_links"]["workbench-pro"]
    return cfg, changes


def run_step(cmd: list[str], cwd: Path) -> None:
    print(f"\n[RUN] {' '.join(cmd)}")
    proc = subprocess.run(cmd, cwd=str(cwd), check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"Command exited with code {proc.returncode}: {' '.join(cmd)}")


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    ap = argparse.ArgumentParser(
        description="Validate and activate live Stripe Payment Links or Cloudflare Worker checkout on nuclide-research.com."
    )
    ap.add_argument("--pro", help="Stripe Payment Link for Nuclide Workbench Pro ($299 one-time)")
    ap.add_argument("--team", help="Stripe Payment Link for Nuclide Workbench Team ($1,995/yr)")
    ap.add_argument("--enterprise", help="Stripe Payment Link for Nuclide Workbench Enterprise ($6,000/yr)")
    ap.add_argument("--sprint", help="Stripe Payment Link for Air-Gapped AI Audit Sprint ($5,000 deposit)")
    ap.add_argument("--worker", help="Cloudflare Worker checkout endpoint (https://<name>.<subdom>.workers.dev/api/checkout)")
    ap.add_argument("--clear", action="store_true", help="Clear all configured Stripe links and worker URL")
    ap.add_argument("--dry-run", action="store_true", help="Validate URLs and print planned changes without modifying files")
    ap.add_argument("--no-build", action="store_true", help="Skip tools/build_research_site.py")
    ap.add_argument("--no-reseal", action="store_true", help="Skip reseal.py")
    ap.add_argument("--config", type=Path, default=CONFIG_PATH, help="Path to checkout-config.json")
    return ap.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    if not any([args.pro is not None, args.team is not None, args.enterprise is not None, args.sprint is not None, args.worker is not None, args.clear]):
        print("No URL flags provided. Pass at least one of --pro, --team, --enterprise, --sprint, --worker, or --clear.", file=sys.stderr)
        return 2

    try:
        cfg = load_config(args.config)
        updated, changes = apply_updates(
            cfg,
            pro=args.pro,
            team=args.team,
            enterprise=args.enterprise,
            sprint=args.sprint,
            worker=args.worker,
            clear=args.clear,
        )
    except (ValueError, FileNotFoundError) as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    print("[VALIDATED] Stripe Checkout Activation Plan:")
    for line in changes:
        print(f"  - {line}")

    if args.dry_run:
        print("\n[DRY-RUN] No files written.")
        print(json.dumps(updated, indent=2))
        return 0

    args.config.write_text(json.dumps(updated, indent=2) + "\n", encoding="utf-8")
    print(f"\n[SAVED] Updated {args.config}")

    if not args.no_build:
        run_step([sys.executable, str(REPO_ROOT / "tools" / "build_research_site.py")], REPO_ROOT)
    if not args.no_reseal:
        run_step([sys.executable, str(REPO_ROOT / "reseal.py")], REPO_ROOT)

    active_links = updated.get("stripe_links", {})
    worker_url = updated.get("checkout_worker_url", "")
    live_count = sum(1 for v in active_links.values() if isinstance(v, str) and v.startswith("https://")) if isinstance(active_links, dict) else 0

    print("\n=== Activation Summary ===")
    print(f"Stripe Account:   {updated.get('stripe_account_id', 'acct_1UiPEa2MZSYvNNCq')}")
    print(f"Active Links:     {live_count}/4 SKUs populated")
    print(f"Checkout Worker:  {worker_url or '(not set; using Payment Links)'}")
    print("\n=== Next Steps to Go Live ===")
    print(f"1. cd {REPO_ROOT}")
    print("2. sha256sum -c SHA256SUMS.site")
    print("3. node --test tests/secret-sauce-ip-lock.test.mjs tests/luxury-showcase-audit.test.mjs")
    print("4. git add checkout-config.json index.html store/ ablation/ pricing/ research/ projects/ evidence/ zoe/ download/ about/ capabilities/ sitemap.xml integrity.json SHA256SUMS.site")
    print('5. git commit -m "chore(store): activate live Stripe checkout links for Nuclide Workbench v1.0.0"')
    print("6. git push origin main")
    print("7. Fast-forward /media/cowboy/research/nuclide-research.com and publish updated embeds to Google Sites.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
