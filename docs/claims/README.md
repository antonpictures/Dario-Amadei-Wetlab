# Claim Ledger

`data/claims.jsonl` is the single source of truth for graded claims. One JSON
object per line; each claim is **atomic** (one testable proposition).

## Schema

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Stable identifier `CLM-NNN` |
| `track` | `A` \| `B` \| `C` \| `D` \| `E` | Reprogramming / Viral delivery / Contamination, promotion & safety / Research integrity / Translational & regulatory evidence |
| `claim` | string | Atomic, falsifiable statement |
| `grade` | `A` \| `B` \| `C` \| `D` \| `F` | See [Evidence Rubric](../EVIDENCE_RUBRIC.md) |
| `status` | `verified` \| `contested` \| `preliminary` \| `unverified` \| `refuted` | Current state |
| `sources` | string[] | Keys into `data/sources.bib` — must exist |
| `date_added` | `YYYY-MM-DD` | When entered |
| `falsifier` | string | What evidence would downgrade or refute this claim |
| `notes` | string | Context, caveats, statistical details |
| `as_of` *(optional)* | `YYYY-MM-DD` | When the cited sources were last checked; must pair with `recheck_by` |
| `recheck_by` *(optional)* | `YYYY-MM-DD` | Date by which the claim should be re-verified; must not precede `as_of` |
| `contradicts` *(optional)* | string[] | Other claim IDs in evidential tension; every target must exist |

**Regulatory/trial claims:** all Track E claims and any claim citing a
`ctgov*` registry source must carry `as_of` and `recheck_by`.
`recheck_by` is a maintenance trigger, not part of the evidence grade.
`contradicts` is directed: a **grade-F / refuted** claim points one-way to
the claim that refutes it (for example, a false promotional claim → the FDA
finding). When **both** endpoints are non-F, a contradiction must be
**bidirectional**; the validator requires the reverse edge so silent one-sided
conflicts cannot survive a merge. A paired status conflict (for example, a
terminated registry entry paired with an abstract describing the trial as
ongoing) should be linked from both claims.

`data/misconduct_cases.jsonl` uses the same source-key convention and adds
`name`, `institution`, `role`, `category`, `finding`, `adjudicator`, `date`.

## Validation

```sh
python3 scripts/check_claims.py
python3 scripts/report.py
python3 scripts/check_staleness.py          # report past-due rechecks
python3 scripts/check_staleness.py --strict # exit 1 if any claim is past due
python3 -m unittest discover -s tests -v
```

CI runs the validator, report, and unit tests on every pull request. The
staleness reporter can be run on a schedule or with `--strict` to gate a PR
when recheck dates lapse.
