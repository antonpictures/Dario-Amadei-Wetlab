#!/usr/bin/env python3
"""Reproduce the paternal-age de novo mutation arithmetic used in CLM-177.

Inputs are the published effect sizes from:
  - Kong et al., Nature 488:471-475 (2012), doi:10.1038/nature11396
  - Jonsson et al., Nature 549:519-522 (2017), doi:10.1038/nature24018

These are linear extrapolations of published cohort averages, not individual
predictions. Standard library only.

Usage: python3 scripts/paternal_age_model.py
"""

from __future__ import annotations

# Kong et al. 2012 (78 Icelandic trios)
KONG_MEAN_PATERNAL_AGE = 29.7
KONG_MEAN_TOTAL_DNMS = 63.2       # average de novo mutations per trio
KONG_TOTAL_SLOPE = 2.01           # de novo mutations per paternal year (SE 0.17)
KONG_PATERNAL_AVG = 55.4          # paternal mutations, 5 phased trios
KONG_MATERNAL_AVG = 14.2          # maternal mutations, 5 phased trios

# Jonsson et al. 2017 (1,548 Icelandic trios)
JONSSON_PATERNAL_SLOPE = 1.51     # 95% CI 1.45-1.57
JONSSON_MATERNAL_SLOPE = 0.37     # 95% CI 0.32-0.43


def total_dnms_kong(age: float) -> float:
    """Total de novo mutations in the child, Kong 2012 linear model."""
    return KONG_MEAN_TOTAL_DNMS + KONG_TOTAL_SLOPE * (age - KONG_MEAN_PATERNAL_AGE)


def paternal_dnms_kong(age: float) -> float:
    """Paternal-only de novo mutations, Kong 2012 slope from the 5 phased trios."""
    return KONG_PATERNAL_AVG + KONG_TOTAL_SLOPE * (age - KONG_MEAN_PATERNAL_AGE)


def paternal_dnms_jonsson(age: float) -> float:
    """Paternal-only de novo mutations, Jonsson 2017 slope from the 5 phased trios."""
    return KONG_PATERNAL_AVG + JONSSON_PATERNAL_SLOPE * (age - KONG_MEAN_PATERNAL_AGE)


def model(age: float) -> dict:
    total = total_dnms_kong(age)
    paternal_kong = paternal_dnms_kong(age)
    paternal_jonsson = paternal_dnms_jonsson(age)
    return {
        "age": age,
        "total_kong": round(total, 1),
        "paternal_kong": round(paternal_kong, 1),
        "paternal_jonsson": round(paternal_jonsson, 1),
        "maternal_remainder": round(total - paternal_kong, 1),
    }


def main() -> int:
    ages = [20, 30, 34, 40, 49, 50]
    print("| Paternal age | Total DNMs (Kong linear) | Paternal-only (Kong slope) | Paternal-only (Jonsson slope) |")
    print("| --- | --- | --- | --- |")
    for age in ages:
        row = model(age)
        print(
            f"| {age} | {row['total_kong']:.1f} | {row['paternal_kong']:.1f} | "
            f"{row['paternal_jonsson']:.1f} |"
        )
    print()
    print(
        f"Paternal share of age-dependent increment (Jonsson): "
        f"{JONSSON_PATERNAL_SLOPE / (JONSSON_PATERNAL_SLOPE + JONSSON_MATERNAL_SLOPE):.1%}"
    )
    print(
        f"Predicted total DNMs 20->50 (Kong): "
        f"{total_dnms_kong(20):.1f} -> {total_dnms_kong(50):.1f} "
        f"(+{total_dnms_kong(50) - total_dnms_kong(20):.1f})"
    )
    print(
        f"Predicted total DNMs 34->49 (Kong): "
        f"{total_dnms_kong(34):.1f} -> {total_dnms_kong(49):.1f} "
        f"(+{total_dnms_kong(49) - total_dnms_kong(34):.1f})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
