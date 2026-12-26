#!/usr/bin/env python3
"""Validate the claim ledger, integrity register, and bibliography.

Usage: python3 scripts/check_claims.py [repo_root]
Exits 0 if clean, 1 otherwise. Standard library only.
"""

from __future__ import annotations

import datetime as dt
import json
import re
import sys
from pathlib import Path

TRACKS = {"A", "B", "C", "D", "E"}
GRADES = {"A", "B", "C", "D", "F"}
STATUSES = {"verified", "contested", "preliminary", "unverified", "refuted"}
CATEGORIES = {
    "fabrication_falsification",
    "credential_fraud",
    "publication_scam",
    "paper_mill",
    "institutional_fraud",
}
CASE_GRADES = {"A", "B", "C"}
CASE_STATUSES = {"adjudicated", "retracted", "under_investigation", "reported"}

CLAIM_FIELDS = {
    "id", "track", "claim", "grade", "status", "sources",
    "date_added", "falsifier", "notes",
}
CASE_FIELDS = {
    "id", "name", "institution", "role", "category", "finding",
    "adjudicator", "status", "grade", "date", "sources", "notes",
}
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def parse_bib_keys(text: str) -> set[str]:
    """Return all entry keys from a BibTeX string."""
    return set(re.findall(r"^\s*@\w+\s*\{\s*([^,\s]+)\s*,", text, re.MULTILINE))


def load_jsonl(path: Path) -> list[dict]:
    """Load JSON Lines; raise ValueError with line number on bad syntax."""
    rows: list[dict] = []
    for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        try:
            obj = json.loads(line)
        except json.JSONDecodeError as exc:
            raise ValueError(f"{path.name}:{lineno}: invalid JSON: {exc}") from exc
        if not isinstance(obj, dict):
            raise ValueError(f"{path.name}:{lineno}: expected an object")
        rows.append(obj)
    return rows


def _check_date(value: str, label: str, errors: list[str]) -> None:
    if not DATE_RE.match(value):
        errors.append(f"{label}: invalid date '{value}' (expected YYYY-MM-DD)")
        return
    try:
        dt.date.fromisoformat(value)
    except ValueError:
        errors.append(f"{label}: impossible date '{value}'")


def validate_claims(claims: list[dict], bib_keys: set[str]) -> list[str]:
    errors: list[str] = []
    seen_ids: set[str] = set()
    for row in claims:
        label = row.get("id", "<no id>")
        missing = CLAIM_FIELDS - set(row)
        extra = set(row) - CLAIM_FIELDS
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unexpected fields {sorted(extra)}")
        if label in seen_ids:
            errors.append(f"{label}: duplicate claim id")
        seen_ids.add(label)
        if row.get("track") not in TRACKS:
            errors.append(f"{label}: invalid track {row.get('track')!r}")
        if row.get("grade") not in GRADES:
            errors.append(f"{label}: invalid grade {row.get('grade')!r}")
        if row.get("status") not in STATUSES:
            errors.append(f"{label}: invalid status {row.get('status')!r}")
        if not isinstance(row.get("claim"), str) or len(row["claim"]) < 15:
            errors.append(f"{label}: claim missing or too short")
        sources = row.get("sources", [])
        if not isinstance(sources, list) or not sources:
            errors.append(f"{label}: sources must be a non-empty list")
        else:
            unknown = sorted(set(sources) - bib_keys)
            if unknown:
                errors.append(f"{label}: unknown source keys {unknown}")
        if isinstance(row.get("date_added"), str):
            _check_date(row["date_added"], label, errors)
        if row.get("grade") in {"C", "B", "A"} and not row.get("falsifier"):
            errors.append(f"{label}: grade {row['grade']} requires a falsifier")
        if (row.get("grade") == "F") != (row.get("status") == "refuted"):
            errors.append(f"{label}: grade F and status refuted should agree")
    return errors


def validate_cases(cases: list[dict], bib_keys: set[str]) -> list[str]:
    errors: list[str] = []
    seen_ids: set[str] = set()
    for row in cases:
        label = row.get("id", "<no id>")
        missing = CASE_FIELDS - set(row)
        extra = set(row) - CASE_FIELDS
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unexpected fields {sorted(extra)}")
        if label in seen_ids:
            errors.append(f"{label}: duplicate case id")
        seen_ids.add(label)
        if row.get("category") not in CATEGORIES:
            errors.append(f"{label}: invalid category {row.get('category')!r}")
        if row.get("grade") not in CASE_GRADES:
            errors.append(f"{label}: invalid grade {row.get('grade')!r}")
        if row.get("status") not in CASE_STATUSES:
            errors.append(f"{label}: invalid status {row.get('status')!r}")
        for field in ("name", "institution", "finding", "adjudicator"):
            if not isinstance(row.get(field), str) or not row[field].strip():
                errors.append(f"{label}: {field} must be non-empty")
        if row.get("status") == "under_investigation" and row.get("grade") == "A":
            errors.append(f"{label}: under_investigation cannot be grade A")
        sources = row.get("sources", [])
        if not isinstance(sources, list) or not sources:
            errors.append(f"{label}: sources must be a non-empty list")
        else:
            unknown = sorted(set(sources) - bib_keys)
            if unknown:
                errors.append(f"{label}: unknown source keys {unknown}")
        if isinstance(row.get("date"), str):
            _check_date(row["date"], label, errors)
    return errors


def main(root: Path) -> int:
    data = root / "data"
    bib = (data / "sources.bib").read_text(encoding="utf-8")
    bib_keys = parse_bib_keys(bib)
    claims = load_jsonl(data / "claims.jsonl")
    cases = load_jsonl(data / "misconduct_cases.jsonl")
    errors = validate_claims(claims, bib_keys) + validate_cases(cases, bib_keys)
    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        print(f"{len(errors)} validation error(s)", file=sys.stderr)
        return 1
    print(
        f"OK: {len(claims)} claims, {len(cases)} integrity cases, "
        f"{len(bib_keys)} bibliography entries"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent))
