"""Unit tests for the paternal-age de novo mutation model."""

import unittest

from scripts import paternal_age_model as model


class TestPaternalAgeModel(unittest.TestCase):
    def test_kong_anchor_values(self):
        # Kong et al. 2012: 63.2 DNMs at mean paternal age 29.7, +2.01/year.
        self.assertAlmostEqual(model.total_dnms_kong(29.7), 63.2, places=6)
        self.assertAlmostEqual(model.total_dnms_kong(30.7), 65.21, places=6)
        self.assertAlmostEqual(model.total_dnms_kong(20), 43.703, places=3)
        self.assertAlmostEqual(model.total_dnms_kong(50), 104.003, places=3)

    def test_paternal_only_slopes(self):
        self.assertAlmostEqual(model.paternal_dnms_kong(29.7), 55.4, places=6)
        self.assertAlmostEqual(model.paternal_dnms_jonsson(29.7), 55.4, places=6)
        # 15 paternal years (34 -> 49)
        self.assertAlmostEqual(
            model.paternal_dnms_kong(49) - model.paternal_dnms_kong(34), 30.15, places=6
        )
        self.assertAlmostEqual(
            model.paternal_dnms_jonsson(49) - model.paternal_dnms_jonsson(34), 22.65, places=6
        )

    def test_paternal_share_of_jonsson_increment(self):
        share = model.JONSSON_PATERNAL_SLOPE / (
            model.JONSSON_PATERNAL_SLOPE + model.JONSSON_MATERNAL_SLOPE
        )
        self.assertAlmostEqual(share, 0.803191, places=5)


if __name__ == "__main__":
    unittest.main()
