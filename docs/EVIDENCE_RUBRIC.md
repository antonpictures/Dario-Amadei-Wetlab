# Evidence Rubric

Every entry in `data/claims.jsonl` carries an evidence grade and a status.
Grades describe **the quality of the supporting evidence**, not whether the
claim is popular, alarming, or aligned with our hopes.

## Source hierarchy (strongest first)

| Tier | Example | Notes |
| --- | --- | --- |
| S1 | Registered clinical trial with published results; systematic review / meta-analysis of controlled studies; regulator inspection report | Highest weight for human efficacy/safety |
| S2 | Peer-reviewed controlled animal or in-vitro study with full methods and data | Strong for mechanism, weak for human outcomes |
| S3 | Peer-reviewed observational / epidemiologic study; analytical method comparison | Confounding and measurement bias must be stated |
| S4 | Regulatory guidance, official lab reporting, disclosed manufacturing documents | Useful for what is *required* or *declared*, not proof of compliance |
| S5 | Preprint, conference abstract, company press release, journalist eyewitness report | Flag peer-review status explicitly |
| S6 | Podcast statement, social media post, video commentary, unverified secondhand claim | Never sufficient alone for a grade above D |

## Evidence grades

| Grade | Meaning | Bar |
| --- | --- | --- |
| **A** | Established fact | Multiple independent S1–S3 sources agree; no credible contradictory primary evidence |
| **B** | Strong support | At least one S1–S3 source plus consistent corroboration; residual uncertainty named |
| **C** | Supported but contested / preliminary | Primary evidence exists but is limited (small n, unblinded, conflicting assays, or unpublished) |
| **D** | Unsupported or unresolved | Only S5–S6 sources, or primary evidence explicitly fails to establish the claim |
| **F** | Contradicted | High-quality primary evidence directly refutes the claim as stated |

## Status field

- `verified` — grade A/B and no active dispute
- `contested` — credential primary evidence on both sides
- `preliminary` — early or unpublished data, pending replication
- `unverified` — no primary evidence located yet
- `refuted` — grade F

## Special rules

- **Statistical discipline.** Report median vs. mean vs. maximum lifespan
  separately; report n, blinding, and p-value. A maximum-lifespan number in
  an unfinished cohort is not final.
- **Assay discipline.** qPCR, fluorometry, and sequencing measure different
  things. Never convert "DNA sequence detected" into "live virus present"
  without direct evidence.
- **Temporal discipline.** Date-stamp every claim. A 1955–1963 contamination
  fact does not describe a 2026 product.
- **Conflict-of-interest disclosure.** Note funding and commercial ties for
  S5 sources (especially company press releases and funded advocacy).
- **Falsification.** Every `C` or higher claim should state what observation
  would downgrade or refute it.

## Worked example

> "Pfizer/BioNTech COVID-19 vaccine vials contain SV40 promoter-enhancer DNA
> sequences."

- Evidence: qPCR detection of SV40 promoter-enhancer-*ori* in 2/6 lots tested
  (Speicher et al., 2025, S3); acknowledged in regulatory documents (S4);
  disputed on *quantity* by Achs et al., 2025 (S3) but not on *presence* of
  plasmid-derived SV40 regulatory elements.
- Grade: **A** for presence of the DNA element; **C** for exceeding limits or
  posing oncogenic risk; **F** for "contains SV40 virus".

Splitting a compound claim into atomic claims is mandatory. This is the single
most important habit in this project.
