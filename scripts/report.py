#!/usr/bin/env python3
"""Print a human-readable summary of the claim ledger and integrity register.

Usage: python3 scripts/report.py [repo_root]
"""

from __future__ import annotations

import sys
from collections import Counter
from pathlib import Path

from check_claims import load_jsonl, parse_bib_keys

# Source-provenance tiers for the Anktiva cluster (extend as clusters are
# added). A tier classifies the artifact, not the claim grade. "sponsor"
# covers manufacturer pages, company filings/releases, and sponsor-funded
# conference abstracts; "regulator" covers agency documents and labels;
# "registry" covers trial-registry records; "third_party" is an independent
# tracker; "independent_press" is a news outlet.
SOURCE_TIERS = {
    "fdaAnktiva2024": "regulator",
    "fdaAnktiva2026expand": "regulator",
    "fdaAnktivaLabel2024": "regulator",
    "fdaAnktivaReview2024": "regulator",
    "fdaWarningAnktiva2026": "regulator",
    "sfdaAnktiva2026": "regulator",
    "ctgovQuilt2023": "registry",
    "ctgovResq201a": "registry",
    "immunitybioSfdaNSCLC2026": "sponsor",
    "immunitybioWclc2024": "sponsor",
    "immunitybio10k2026": "sponsor",
    "immunitybioJan2026": "sponsor",
    "asco2026quilt2023": "sponsor",
    "asco2026resq": "sponsor",
    "ksaAnktivaLung2026": "sponsor",
    "wrangle2024jto": "sponsor",
    "reutersAnktivaCRL2023": "independent_press",
    "arcaQuilt2023": "third_party",
}
TIER_ORDER = ["regulator", "registry", "independent_press", "third_party", "sponsor"]


def _bar(label: str, counter: Counter, order: list[str] | None = None) -> None:
    keys = order or sorted(counter)
    print(f"\n{label}")
    for key in keys:
        if counter.get(key):
            print(f"  {key:<24} {counter[key]:>3}")


def _source_tier_audit(claims: list[dict]) -> None:
    mapped = [c for c in claims if any(s in SOURCE_TIERS for s in c["sources"])]
    if not mapped:
        return
    print(f"\nSource-tier audit ({len(mapped)} mapped claims; tier is not grade)")
    for tier in TIER_ORDER:
        ids = [
            c["id"] for c in mapped
            if tier in {SOURCE_TIERS.get(s, "unclassified") for s in c["sources"]}
        ]
        if ids:
            print(f"  {tier:<18} {len(ids):>3}  {', '.join(ids)}")
    sponsor_only = [
        c["id"] for c in mapped
        if all(SOURCE_TIERS.get(s, "unclassified") == "sponsor" for s in c["sources"])
    ]
    print(
        f"  sponsor-only claims: {len(sponsor_only)}"
        + (f"  {', '.join(sponsor_only)}" if sponsor_only else "")
    )


def main(root: Path) -> None:
    data = root / "data"
    claims = load_jsonl(data / "claims.jsonl")
    cases = load_jsonl(data / "misconduct_cases.jsonl")
    bib_keys = parse_bib_keys((data / "sources.bib").read_text(encoding="utf-8"))

    print("=== Dario Amadei's Wetlab — Evidence Summary ===")
    print(f"Claims: {len(claims)} | Integrity cases: {len(cases)} | Sources: {len(bib_keys)}")
    _bar("Claims by track", Counter(c["track"] for c in claims), ["A", "B", "C", "D", "E"])
    _bar("Claims by grade", Counter(c["grade"] for c in claims), ["A", "B", "C", "D", "F"])
    _bar("Claims by status", Counter(c["status"] for c in claims))
    verified = [c for c in claims if c.get("as_of")]
    links = [(c["id"], target) for c in claims for target in c.get("contradicts", [])]
    print(
        f"\nVerification metadata: {len(verified)} claims with as_of/recheck_by; "
        f"{len(links)} contradiction links"
    )
    for cid, target in links:
        print(f"  {cid} -> {target}")
    due = sorted(c["recheck_by"] for c in claims if c.get("recheck_by"))
    if due:
        print(f"Recheck window: {due[0]} to {due[-1]}")
    _source_tier_audit(claims)

    print("\nContested or preliminary claims")
    for c in claims:
        if c["status"] in {"contested", "preliminary", "unverified"}:
            print(f"  [{c['grade']}/{c['status']}] {c['id']}: {c['claim'][:100]}")

    _bar("Integrity cases by grade", Counter(c["grade"] for c in cases), ["A", "B", "C"])
    _bar("Integrity cases by category", Counter(c["category"] for c in cases))
    print("\nIntegrity register")
    for c in cases:
        print(f"  [{c['grade']}/{c['status']}] {c['id']} {c['name']} — {c['institution']}")


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent)
