#!/usr/bin/env python3
"""Read-only JSON exporter for the Amadei Evidence Presenter.

Usage:
  python3 scripts/export_presenter.py [--root .] [--today YYYY-MM-DD] [--out PATH]

Reads data/claims.jsonl, data/misconduct_cases.jsonl and data/sources.bib, and
writes app/presenter/data/ledger.json. No network, no mutations, stdlib only.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS = ROOT / "scripts"
if str(SCRIPTS) not in sys.path:
    sys.path.insert(0, str(SCRIPTS))

from check_claims import load_jsonl, parse_bib_keys  # noqa: E402
from report import SOURCE_TIERS  # noqa: E402


def enrich_claim(claim: dict, today: dt.date) -> dict:
    """Add derived source-tier and staleness fields without mutating the base ledger."""
    sources = claim.get("sources", [])
    tiers = sorted({SOURCE_TIERS.get(s, "unclassified") for s in sources})
    mapped = [s for s in sources if s in SOURCE_TIERS]
    sponsor_only = (
        bool(sources)
        and len(mapped) == len(sources)
        and all(SOURCE_TIERS[s] == "sponsor" for s in sources)
    )
    known = [t for t in tiers if t != "unclassified"]
    has_unclassified = "unclassified" in tiers
    if sponsor_only:
        tier_label = "SPONSOR-ONLY"
    elif known:
        tier_label = " + ".join(t.upper() for t in known)
        if has_unclassified:
            tier_label += " + UNCLASSIFIED"
    else:
        tier_label = "UNCLASSIFIED"

    recheck_raw = claim.get("recheck_by")
    due: dt.date | None = None
    if isinstance(recheck_raw, str):
        try:
            due = dt.date.fromisoformat(recheck_raw)
        except ValueError:
            due = None
    has_window = bool(claim.get("as_of")) and due is not None
    stale = due is not None and due < today
    if stale:
        staleness = "stale"
    elif has_window:
        staleness = "scheduled"
    else:
        staleness = "unmonitored"

    return {
        **claim,
        "tiers": tiers,
        "tier_label": tier_label,
        "sponsor_only": sponsor_only,
        "stale": stale,
        "has_recheck_window": has_window,
        "staleness": staleness,
        "days_overdue": (today - due).days if (stale and due) else 0,
    }


def build_export(root: Path | None = None, today: dt.date | None = None) -> dict:
    root = root or ROOT
    today = today or dt.date.today()
    data = root / "data"
    claims = load_jsonl(data / "claims.jsonl")
    cases = load_jsonl(data / "misconduct_cases.jsonl")
    bib_keys = parse_bib_keys((data / "sources.bib").read_text(encoding="utf-8"))
    enriched = [enrich_claim(c, today) for c in claims]
    edges = [
        {"source": c["id"], "target": target, "kind": "contradicts"}
        for c in claims
        for target in c.get("contradicts", [])
    ]
    monitored = [c for c in enriched if c["has_recheck_window"]]
    return {
        "meta": {
            "title": "Dario Amadei's Wetlab — Evidence Presenter export",
            "generated_at": today.isoformat(),
            "claims": len(enriched),
            "integrity_cases": len(cases),
            "sources": len(bib_keys),
            "mapped_source_tiers": len(SOURCE_TIERS),
            "monitored_claims": len(monitored),
            "overdue_claims": sum(1 for c in enriched if c["stale"]),
        },
        "source_tiers": dict(SOURCE_TIERS),
        "claims": enriched,
        "edges": edges,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=str(ROOT), help="Repository root")
    parser.add_argument("--today", default=None, help="Override today (YYYY-MM-DD)")
    parser.add_argument(
        "--out",
        default=None,
        help="Output path (default: app/presenter/data/ledger.json under root)",
    )
    args = parser.parse_args(argv)
    root = Path(args.root).resolve()
    today = dt.date.fromisoformat(args.today) if args.today else dt.date.today()
    out = Path(args.out) if args.out else root / "app" / "presenter" / "data" / "ledger.json"
    payload = build_export(root, today)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"Wrote {out} — {payload['meta']['claims']} claims, "
        f"{payload['meta']['sources']} sources, {payload['meta']['overdue_claims']} overdue"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
