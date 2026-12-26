# Methods

## Adding a claim

1. **Atomize.** Break "X is fake and poisoning everyone" into separate
   claims about exposure, mechanism, dose, outcome, and intent.
2. **Locate the primary source.** Prefer DOI, PubMed/PMC, ClinicalTrials.gov,
   Federal Register, ORI case summaries, institutional PDFs, or retraction
   notices. Assign a tier from `EVIDENCE_RUBRIC.md`.
3. **Add a BibTeX entry** to `data/sources.bib` with a stable key.
4. **Assign grade and status** using the rubric; record a `falsifier`.
5. **Check for counter-evidence** before submitting. If credible contrary
   primary evidence exists, set `status: contested` and cite both sides.
6. **Run validation** (`scripts/check_claims.py`, `scripts/report.py`, unit
   tests) and include their clean output in the PR.

## Adding a misconduct case

Required: named adjudicator, date, specific finding, and at least one primary
or high-quality secondary source. Never add a case based solely on PubPeer,
social media, or a preprint accusing an individual. Never list a victim of
identity theft as a perpetrator; if a public notice withholds a name, keep it
withheld.

## Literature review protocol

- **Search sources:** PubMed, Crossref, ClinicalTrials.gov, Retraction Watch
  Database, ORI Federal Register notices, PubMed Commons/PubPeer (leads only),
  and national misconduct portals (MEXT, ORI, UKRI, DFG, Swedish National
  Board).
- **Screen for integrity:** before citing any paper, check the Retraction Watch
  Database and PubPeer for that DOI and for the senior author's corpus.
- **Extract structured data:** model, n, blinding, dose, duration, primary
  endpoint, effect size, confidence interval or p-value, funding sources.
- **Separate statistics:** never pool median, mean, and maximum lifespan into a
  single percentage; never treat an unfinished maximum as final.
- **Record negatives:** an independent failure to reproduce is a result and
  belongs in the ledger.

## Reproducibility standard

All scripts use the Python standard library. Data are plain UTF-8 JSON Lines
and CSV. No network calls are required to validate or report; every external
claim carries a BibTeX key with a DOI or URL for manual verification.
