# Amadei Evidence Presenter

A small, read-only web presenter **inside this repository** (not a separate
repo, not `imperialdaily.com`). It turns the claim ledger into an interactive
experiment scene, claim graph, and a talking ledger guide that answers only
from `data/claims.jsonl`.

**Boundary:** research/evidence navigation only. No clinical advice, no
dosing, no live claim mutations, no network calls, no LLM required.

---

## Run it

### Local (with the Python bridge)

From the repository root (Python 3.9+ standard library only):

```sh
python3 app/presenter/bridge.py
# open http://127.0.0.1:8765/
```

or:

```sh
make -C app/presenter serve
```

### Static / GitHub Pages (no server needed)

The same page falls back automatically to a **fully static snapshot**
(`data/ledger.json` + `static-engine.js`) when `/api/*` is unavailable. That
means it can be hosted on GitHub Pages or any static file host:

- Push to `main` touches `app/presenter/**`, and
  `.github/workflows/pages.yml` deploys the `app/presenter/` folder to Pages
  (enable **Settings → Pages → Source: GitHub Actions** if not already on).
- Expected URL for this repository:
  `https://antonpictures.github.io/Dario-Amadei-Wetlab/`
- Test locally without Python bridge:
  `cd app/presenter && python3 -m http.server 8766` → `http://127.0.0.1:8766/`
- The header pill shows `· static` in this mode. Claim answers, graph clicking,
  voice, draft patches, and `?today=YYYY-MM-DD` staleness preview all work;
  only the live bridge's API is replaced by the static engine.
- When the ledger changes, run `python3 scripts/export_presenter.py` to refresh
  `data/ledger.json` before merging.

The local server exposes:

| Endpoint | Purpose |
| --- | --- |
| `/` | Single-page presenter (graph + experiment scene + character + chat) |
| `/api/ledger` | Read-only enriched export of claims, edges, source tiers and staleness |
| `/api/explain?claim_id=CLM-116` | Grounded explanation of one claim, related contradiction edges, scene highlights, badge data, draft verification patch |
| `/api/ask?q=...` | Deterministic keyword/claim-id lookup; returns `missing_anchor` when nothing is grounded |
| `/api/meta` | Export metadata and reviewer open questions |

Add `?today=YYYY-MM-DD` to preview a different date (for example
`http://127.0.0.1:8765/?today=2027-04-01`) and see the **STALE /
RECHECK DUE** state. Without it, the bridge uses the computer's current date.
The committed export is refreshed with:

```sh
python3 scripts/export_presenter.py          # writes app/presenter/data/ledger.json
```

`python3 -m unittest discover -s tests -v` checks that the committed export
still matches the live ledger and that the staleness/source-tier enrichment
works.

---

## What the guide does

- **Graph-to-voice pointing.** Clicking a graph node (for example `CLM-116`
  or `CLM-117`) fetches `/api/explain`, zooms the visual scene to the relevant
  experiment/regulatory target, and has the character state the exact claim,
  contradiction edge, `source_tier`, and `recheck_by` deadline.
- **Sponsor-dependency and staleness badges.** The character badge is locked to
  the claim's `source_tier` (for example **SPONSOR-ONLY** for the six Anktiva
  claims) and its `as_of`/`recheck_by` status. If a claim is past its
  `recheck_by` date it shows **STALE / RECHECK DUE** and the guide prefixes
  the warning; claims without a recheck window show **UNMONITORED**.
- **Prebuilt question chips.** The four open reviewer questions (direct SFDA
  SmPC, QUILT-3.055 tables, QUILT-2.023 status reconciliation, ALC-surrogate
  critique) plus sponsor-only / CellGemma / open-anchor shortcuts.
- **Refusal instead of invention.** Unknown questions return a
  **MISSING ANCHOR** state and the guide says it could only answer from the
  ledger. No free-form LLM is involved.
- **Draft patch for human review.** Contradiction and verification questions
  produce a copyable draft patch / PR checklist in the chat panel. The server
  never writes to `data/claims.jsonl`, `data/sources.bib`, or any ledger file.

---

## Visual scenes

- **Anktiva** (`CLM-107`–`CLM-127`): US bladder-only approvals vs Saudi
  conditional NSCLC approval, single-arm trials, ALC surrogate bars,
  QUILT-2.023 terminated-vs-ongoing conflict, ResQ201A mismatch, 2023 CRL,
  N-803 mechanism, and the 2026 FDA warning letter with refuted promotional
  pills.
- **CellGemma** (`CLM-128`–`CLM-139`): open model facts, virtual screen,
  benchmark bars (48.9% vs 32.7% mean-shift baseline), dish-only CAR T
  co-culture (B-CPAP/IHH-4 vs refractory TPC-1), 48-hour pretreatment timing
  correction, Arc Virtual Cell Challenge gauge, Isomorphic Labs funding
  timeline, and the explicit **Dish ≠ body / preprint / not for clinical use**
  boundary.
- **Claim card**: generic scene for all other claims, with source-tier chips
  and contradiction edges.

The face sprite sheet lives at `assets/amadei-face-sheet.webp` (10 expressions:
neutral, open, smile closed, smile big, surprise, blink, curious, concerned,
playful, tired). The lipsync is a lightweight alternating-sprite animation
synchronised with optional browser speech synthesis; the transcript is always
shown in the speech bubble.

---

## Files

- `bridge.py` — static server + deterministic grounded Q&A API (stdlib only)
- `index.html`, `styles.css`, `app.js` — presenter UI (no external JS/CSS/CDN)
- `static-engine.js` — client-side copy of the read-only logic; loads
  `data/ledger.json` and enables GitHub Pages / static hosting without a server
- `assets/amadei-face-sheet.webp` — character expression sheet
- `data/ledger.json` — committed read-only export generated by
  `scripts/export_presenter.py`
- `Makefile` — `serve`, `export`, `check`

Related repo files: `scripts/export_presenter.py` (exporter),
`scripts/check_claims.py` (schema/validator), `scripts/report.py`
(`SOURCE_TIERS` + source-tier audit), `scripts/check_staleness.py`
(recheck-date gate).
