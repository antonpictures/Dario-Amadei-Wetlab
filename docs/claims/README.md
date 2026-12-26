# Claim Ledger

`data/claims.jsonl` is the single source of truth for graded claims. One JSON
object per line; each claim is **atomic** (one testable proposition).

## Schema

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Stable identifier `CLM-NNN` |
| `track` | `A` \| `B` \| `C` \| `D` | Reprogramming / Viral delivery / Contamination & safety / Research integrity |
| `claim` | string | Atomic, falsifiable statement |
| `grade` | `A` \| `B` \| `C` \| `D` \| `F` | See [Evidence Rubric](../EVIDENCE_RUBRIC.md) |
| `status` | `verified` \| `contested` \| `preliminary` \| `unverified` \| `refuted` | Current state |
| `sources` | string[] | Keys into `data/sources.bib` — must exist |
| `date_added` | `YYYY-MM-DD` | When entered |
| `falsifier` | string | What evidence would downgrade or refute this claim |
| `notes` | string | Context, caveats, statistical details |

`data/misconduct_cases.jsonl` uses the same source-key convention and adds
`name`, `institution`, `role`, `category`, `finding`, `adjudicator`, `date`.

## Validation

```sh
python3 scripts/check_claims.py
python3 scripts/report.py
python3 -m unittest discover -s tests -v
```

CI runs all three on every pull request.
