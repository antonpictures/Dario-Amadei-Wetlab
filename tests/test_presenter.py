"""Tests for the Amadei Evidence Presenter exporter and bridge."""

import datetime as dt
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.check_claims import load_jsonl  # noqa: E402
from scripts.export_presenter import build_export  # noqa: E402


class TestPresenter(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.today = dt.date(2026, 12, 26)
        cls.export = build_export(ROOT, cls.today)
        cls.live = load_jsonl(ROOT / "data" / "claims.jsonl")

    def test_committed_export_matches_current_ledger(self):
        committed = json.loads(
            (ROOT / "app" / "presenter" / "data" / "ledger.json").read_text(encoding="utf-8")
        )
        self.assertEqual([c["id"] for c in committed["claims"]], [c["id"] for c in self.live])
        fields = ("track", "claim", "grade", "status", "sources", "as_of", "recheck_by", "contradicts")
        for exported, live in zip(committed["claims"], self.live):
            for field in fields:
                self.assertEqual(exported.get(field), live.get(field), f"{exported['id']} {field}")
        self.assertEqual(committed["meta"]["claims"], len(self.live))
        self.assertEqual(committed["meta"]["sources"], self.export["meta"]["sources"])

    def test_enrichment_flags_sponsor_only_and_staleness(self):
        sponsor = [c["id"] for c in self.export["claims"] if c["sponsor_only"]]
        self.assertEqual(
            sponsor,
            ["CLM-111", "CLM-112", "CLM-113", "CLM-114", "CLM-115", "CLM-117"],
        )
        self.assertEqual(self.export["meta"]["overdue_claims"], 0)
        later = build_export(ROOT, dt.date(2027, 4, 1))
        self.assertGreater(later["meta"]["overdue_claims"], 0)
        clm116 = next(c for c in self.export["claims"] if c["id"] == "CLM-116")
        self.assertEqual(clm116["tier_label"], "REGISTRY + SPONSOR + THIRD_PARTY")
        self.assertEqual(clm116["recheck_by"], "2027-01-31")

    def test_static_presenter_assets_and_paths(self):
        presenter = ROOT / "app" / "presenter"
        index = (presenter / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="./styles.css"', index)
        self.assertIn('src="./static-engine.js"', index)
        self.assertIn('src="./app.js"', index)
        self.assertNotIn('href="/styles.css"', index)
        self.assertIn("window.AmadeiStatic", (presenter / "static-engine.js").read_text(encoding="utf-8"))
        self.assertTrue((ROOT / ".github" / "workflows" / "pages.yml").is_file())

    def test_bridge_answers_and_refuses_without_mutation(self):
        from app.presenter.bridge import _ask_response, _today

        before = (ROOT / "data" / "claims.jsonl").read_bytes()
        sponsor = _ask_response("Which claims are sponsor-only?", self.today)
        self.assertEqual(sponsor["status"], "ok")
        self.assertEqual(len(sponsor["claim_ids"]), 6)
        self.assertTrue(sponsor["badge"]["sponsor_only"])
        centered = _ask_response("Explain the CellGemma benchmark", self.today)
        self.assertEqual(centered["primary_claim"], "CLM-129")
        self.assertIn("cg-benchmark", centered["highlight_targets"])
        conflict = _ask_response("What would flip CLM-116?", self.today)
        self.assertEqual(conflict["primary_claim"], "CLM-116")
        self.assertIn("CLM-117", conflict["claim_ids"])
        self.assertTrue(conflict["draft_patch"].startswith("# DRAFT VERIFICATION PATCH"))
        missing = _ask_response("zxqv nonexistent topic", self.today)
        self.assertEqual(missing["status"], "missing_anchor")
        self.assertTrue(missing["missing_anchor"])
        stale = _ask_response("Which claims are overdue?", _today("2027-04-01"))
        self.assertEqual(stale["status"], "ok")
        self.assertGreater(len(stale["claim_ids"]), 0)
        after = (ROOT / "data" / "claims.jsonl").read_bytes()
        self.assertEqual(before, after)
        self.assertEqual(_today("2026-12-26"), dt.date(2026, 12, 26))


if __name__ == "__main__":
    unittest.main()
