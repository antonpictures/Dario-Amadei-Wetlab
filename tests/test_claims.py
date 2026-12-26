"""Unit tests for ledger validation."""

import unittest
from pathlib import Path

from scripts.check_claims import (
    parse_bib_keys,
    validate_cases,
    validate_claims,
)

ROOT = Path(__file__).resolve().parent.parent


class TestValidation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.bib_keys = parse_bib_keys((ROOT / "data" / "sources.bib").read_text(encoding="utf-8"))

    def test_bibtex_keys_parsed(self):
        self.assertIn("lu2020", self.bib_keys)
        self.assertIn("oriFernandez2026", self.bib_keys)
        self.assertGreater(len(self.bib_keys), 30)

    def test_current_ledger_is_clean(self):
        from scripts.check_claims import load_jsonl

        claims = load_jsonl(ROOT / "data" / "claims.jsonl")
        cases = load_jsonl(ROOT / "data" / "misconduct_cases.jsonl")
        self.assertEqual(validate_claims(claims, self.bib_keys), [])
        self.assertEqual(validate_cases(cases, self.bib_keys), [])

    def test_unknown_source_rejected(self):
        claim = {
            "id": "CLM-TEST", "track": "A", "claim": "A test claim that is long enough.",
            "grade": "A", "status": "verified", "sources": ["nonexistentKey"],
            "date_added": "2026-12-26", "falsifier": "A contrary result", "notes": "",
        }
        errors = validate_claims([claim], self.bib_keys)
        self.assertTrue(any("unknown source keys" in e for e in errors))

    def test_grade_a_requires_falsifier(self):
        claim = {
            "id": "CLM-TEST", "track": "A", "claim": "A test claim that is long enough.",
            "grade": "A", "status": "verified", "sources": ["lu2020"],
            "date_added": "2026-12-26", "falsifier": "", "notes": "",
        }
        errors = validate_claims([claim], self.bib_keys)
        self.assertTrue(any("requires a falsifier" in e for e in errors))

    def test_track_e_accepted(self):
        claim = {
            "id": "CLM-TEST", "track": "E", "claim": "A regulatory evidence test claim.",
            "grade": "B", "status": "verified", "sources": ["lu2020"],
            "date_added": "2026-12-26", "falsifier": "A contrary result", "notes": "",
        }
        self.assertEqual(validate_claims([claim], self.bib_keys), [])

    def test_optional_metadata_validated(self):
        claim = {
            "id": "CLM-TEST", "track": "E", "claim": "A regulatory evidence test claim.",
            "grade": "B", "status": "verified", "sources": ["lu2020"],
            "date_added": "2026-12-26", "falsifier": "A contrary result", "notes": "",
            "as_of": "2026-12-26", "recheck_by": "2026-01-01",
            "contradicts": ["CLM-NOPE"],
        }
        errors = validate_claims([claim], self.bib_keys)
        self.assertTrue(any("recheck_by is before as_of" in e for e in errors))
        self.assertTrue(any("contradicts unknown claim" in e for e in errors))

    def test_track_e_claims_carry_verification_window(self):
        from scripts.check_claims import load_jsonl

        claims = load_jsonl(ROOT / "data" / "claims.jsonl")
        track_e = [c for c in claims if c["track"] == "E"]
        self.assertTrue(track_e)
        for claim in track_e:
            self.assertTrue(claim.get("as_of"), claim["id"])
            self.assertTrue(claim.get("recheck_by"), claim["id"])

    def test_mutual_contradiction_requires_reverse_edge(self):
        def claim(cid, grade, status, contradicts=None):
            row = {
                "id": cid, "track": "E", "claim": "A test claim that is long enough.",
                "grade": grade, "status": status, "sources": ["lu2020"],
                "date_added": "2026-12-26", "falsifier": "A contrary result",
                "notes": "", "as_of": "2026-12-26", "recheck_by": "2027-01-31",
            }
            if contradicts:
                row["contradicts"] = contradicts
            return row

        one_sided = [claim("CLM-A", "B", "verified", ["CLM-B"]), claim("CLM-B", "B", "verified")]
        errors = validate_claims(one_sided, self.bib_keys)
        self.assertTrue(any("requires reverse edge" in e for e in errors))

        directed_refutation = [
            claim("CLM-F", "F", "refuted", ["CLM-B"]),
            claim("CLM-B", "B", "verified"),
        ]
        self.assertEqual(validate_claims(directed_refutation, self.bib_keys), [])

        reciprocal = [
            claim("CLM-A", "B", "verified", ["CLM-B"]),
            claim("CLM-B", "B", "verified", ["CLM-A"]),
        ]
        self.assertEqual(validate_claims(reciprocal, self.bib_keys), [])

    def test_registry_claims_have_verification_timestamp(self):
        from scripts.check_claims import load_jsonl

        claims = load_jsonl(ROOT / "data" / "claims.jsonl")
        for claim in claims:
            if any(key.startswith("ctgov") for key in claim["sources"]):
                self.assertTrue(claim.get("as_of"), claim["id"])
                self.assertTrue(claim.get("recheck_by"), claim["id"])

    def test_under_investigation_cannot_be_grade_a(self):
        case = {
            "id": "INT-TEST", "name": "Test", "institution": "Test U",
            "role": "Researcher", "category": "fabrication_falsification",
            "finding": "Something is alleged.", "adjudicator": "None yet",
            "status": "under_investigation", "grade": "A", "date": "2026-12-26",
            "sources": ["crick2026"], "notes": "",
        }
        errors = validate_cases([case], self.bib_keys)
        self.assertTrue(any("cannot be grade A" in e for e in errors))


if __name__ == "__main__":
    unittest.main()
