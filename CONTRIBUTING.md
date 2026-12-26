# Contributing

Thanks for helping build an open evidence base. Every contribution is checked
against the [Evidence Rubric](docs/EVIDENCE_RUBRIC.md) and the
[Research Charter](docs/RESEARCH_CHARTER.md).

## Ways to contribute

- **Add a primary source** to `data/sources.bib` (DOI or stable URL required).
- **Add or revise an atomic claim** in `data/claims.jsonl`.
- **Add a documented misconduct case** to `data/misconduct_cases.jsonl`
  (adjudicator, date, and primary source required).
- **Challenge a grade** with an issue or PR explaining what evidence was
  overweighted or missed. Disagreement is a feature.
- **Improve scripts/tests** — no third-party dependencies.
- **Submit a dated research brief** to `docs/notes/`.

## Requirements for every PR

1. All claims cite at least one key in `data/sources.bib`.
2. Every grade A/B/C claim has a `falsifier`.
3. On a blog/podcast/video source, label the tier explicitly (S5/S6) and do
   not grade above D on that basis alone.
4. No actionable protocols for human/animal gene therapy or unapproved drugs.
5. No personal contact details, doxxing, or harassment. Do not name an
   individual in `misconduct_cases.jsonl` unless a public adjudicator named
   them.

## Local checks

```sh
python3 scripts/check_claims.py
python3 scripts/report.py
python3 -m unittest discover -s tests -v
```

## Style

Plain UTF-8, LF line endings, one JSON object per line, ISO-8601 dates.
Write for someone who disagrees with you: state the strongest counter-evidence
alongside your claim.
