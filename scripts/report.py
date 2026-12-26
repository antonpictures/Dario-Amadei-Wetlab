#!/usr/bin/env python3
"""Print a human-readable summary of the claim ledger and integrity register.

Usage: python3 scripts/report.py [repo_root]
"""

from __future__ import annotations

import sys
from collections import Counter
from pathlib import Path

from check_claims import load_jsonl, parse_bib_keys


def _bar(label: str, counter: Counter, order: list[str] | None = None) -> None:
    keys = order or sorted(counter)
    print(f"\n{label}")
    for key in keys:
        if counter.get(key):
            print(f"  {key:<24} {counter[key]:>3}")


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
