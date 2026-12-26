#!/usr/bin/env python3
"""Report claims whose recheck_by date has passed.

Usage: python3 scripts/check_staleness.py [repo_root] [--today YYYY-MM-DD] [--strict]
Exits 0 by default; with --strict exits 1 if any claim is past due.
"""

from __future__ import annotations

import argparse
import datetime as dt
from pathlib import Path

from check_claims import load_jsonl


def find_overdue(claims: list[dict], today: dt.date) -> list[tuple[dt.date, dict]]:
    overdue: list[tuple[dt.date, dict]] = []
    for claim in claims:
        value = claim.get("recheck_by")
        if not isinstance(value, str):
            continue
        try:
            due = dt.date.fromisoformat(value)
        except ValueError:
            continue
        if due < today:
            overdue.append((due, claim))
    overdue.sort(key=lambda item: (item[0], item[1].get("id", "")))
    return overdue


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "root",
        nargs="?",
        default=str(Path(__file__).resolve().parent.parent),
        help="Repository root (default: parent of scripts/)",
    )
    parser.add_argument(
        "--today",
        default=None,
        help="Override today's date (YYYY-MM-DD) for testing",
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Exit non-zero if any claim is past its recheck_by date",
    )
    args = parser.parse_args(argv)

    if args.today:
        today = dt.date.fromisoformat(args.today)
    else:
        today = dt.date.today()

    claims = load_jsonl(Path(args.root) / "data" / "claims.jsonl")
    monitored = [c for c in claims if c.get("recheck_by")]
    overdue = find_overdue(claims, today)
    print(
        f"Claims with recheck_by: {len(monitored)}/{len(claims)}; "
        f"overdue as of {today.isoformat()}: {len(overdue)}"
    )
    for due, claim in overdue:
        print(
            f"  [{claim.get('track', '?')}] {claim.get('id', '?')} "
            f"due {due.isoformat()}: {claim.get('claim', '')[:110]}"
        )
    return 1 if (args.strict and overdue) else 0


if __name__ == "__main__":
    raise SystemExit(main())
