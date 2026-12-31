# Dario Amadei's Wetlab

**▶ Live Evidence Presenter:** [https://antonpictures.github.io/Dario-Amadei-Wetlab/](https://antonpictures.github.io/Dario-Amadei-Wetlab/)

An **open-source, MIT-licensed** research project studying (1) biological age
reversal via partial epigenetic reprogramming and targeted viral delivery, and
(2) evidence-based investigation of pharmaceutical contamination, manufacturing
failures, and public-health safety claims.

The premise is simple: the most consequential biology of this decade is being
built behind closed doors and paywalls. We believe the competitive advantage in
longevity research should be **open methods, primary sources, reproducible
analysis, and honest uncertainty** — not secrecy.

> **What this repo is:** a structured, machine-readable evidence base plus
> literature reviews, claim grading, and open verification tooling.
> **What this repo is not:** a clinic, a drug manufacturer, a source of human
> dosing instructions, or a vehicle for unproven accusations. See
> [Research Charter](docs/RESEARCH_CHARTER.md).

---

## Research tracks

| Track | Question | Starting point |
| --- | --- | --- |
| **A — Epigenetic reprogramming** | Can aged cells be reset to a youthful state without losing identity or causing cancer? | [Aging reprogramming landscape](docs/notes/2026-12-26-aging-reprogramming-landscape.md) · [Where is the epigenome backup?](docs/notes/2026-12-26-where-is-the-epigenome-backup.md) · [StarTalk transcript mining](docs/notes/2026-12-26-startalk-transcript-mining.md) · [AI-longevity video mining](docs/notes/2026-12-26-ai-longevity-video-mining.md) · [Quanta biology video mining](docs/notes/2026-12-26-quanta-biology-video-mining.md) · [Immortal jellyfish mining](docs/notes/2026-12-27-immortal-jellyfish-video-mining.md) · [Paternal age & sperm donation](docs/notes/2026-12-31-paternal-age-germline-mutations.md) |
| **B — Targeted viral delivery** | How do AAV / lentiviral / polyomavirus-derived vectors reach specific organs, and what are the risks? | [Viral delivery vectors](docs/notes/2026-12-26-viral-vectors.md) · [Hayflick, SV40 & OSK delivery](docs/notes/2026-12-26-hayflick-sv40-and-osk-delivery.md) · [Complete delivery-methods survey](docs/notes/2026-12-26-delivery-methods-survey.md) · [SV40 DTS, SV40 vectors & BBC nuggets](docs/notes/2026-12-26-sv40-delivery-and-bbc-nuggets.md) |
| **C — Contamination & safety** | What pharmaceutical contamination, promotion, and safety claims are documented, disputed, or false? | [SV40 & pharma safety](docs/notes/2026-12-26-sv40-and-pharma-safety.md) · [Lanmaoa & unexplained toxins](docs/notes/2026-12-26-lanmaoa-and-unexplained-perception.md) · [Anktiva: promotion & safety](docs/notes/2026-12-26-anktiva-regulatory-divergence.md) |
| **D — Research integrity** | Which "scientists" and findings have been exposed by formal investigations, retractions, credential fraud, or flagged by AI literature audits? | [Research Integrity Register](docs/notes/2026-12-26-research-integrity-register.md) · [AI audit of the literature](docs/notes/2026-12-26-ai-audit-of-scientific-literature.md) |
| **E — Translational & regulatory evidence** | When trials, surrogate endpoints, and approvals diverge from the evidence — and what does promotion claim? | [Anktiva: Saudi lung approval vs US bladder-only](docs/notes/2026-12-26-anktiva-regulatory-divergence.md) · [Reviewer diff-brief](docs/notes/2026-12-26-anktiva-reviewer-diff-brief.md) · [CellGemma virtual-cell video mining](docs/notes/2026-12-26-cellgemma-virtual-cell-video-mining.md) |

### Why SV40 sits at the intersection of A and C

SV40 is both a **real tool of molecular biology** (its promoter/enhancer and
origin of replication are workhorse elements in gene-therapy and mRNA
production plasmids) and the subject of a **documented historical vaccine
contamination** (1955–1963 polio vaccine). That dual role is why it is a
recurring flashpoint. Our position is to follow the primary literature:

- **Established:** 10–30% of US polio vaccine doses in 1955–1963 were
  contaminated with live SV40 from monkey kidney cell cultures; ~98 million
  people were vaccinated, with an estimated 10–30 million exposed
  ([IOM Immunization Safety Review](https://www.ncbi.nlm.nih.gov/books/NBK221118/),
  [CDC](https://www.cdc.gov/vaccine-safety/historical-concerns/)). Existing
  lots were not recalled; mandatory screening began in 1961.
- **Established:** some commercial mRNA COVID-19 vaccine batches contain
  residual plasmid DNA including SV40 promoter/enhancer sequences, and
  analytical methods disagree on quantity and risk
  ([Speicher et al., 2025, *Autoimmunity*](https://doi.org/10.1080/08916934.2025.2551517),
  [Achs et al., 2025, *npj Vaccines*](https://doi.org/10.1038/s41541-025-01304-9),
  [FDA response](https://www.fda.gov/media/174875/download)).
- **Not established / contradicted:** that current vaccines contain
  replication-competent SV40 virus, encode SV40 proteins, or are proven to
  cause cancer. This distinction matters; conflating a 100–300 bp
  *regulatory DNA element* with an oncogenic *virus* is the most common error
  in the material circulating online.

Every claim in the ledger is graded against the
[Evidence Rubric](docs/EVIDENCE_RUBRIC.md), not against its popularity.

### Research integrity / fake scientists

Track D maintains a structured register of **26 documented cases** — ORI and
Federal Register findings, institutional misconduct determinations, credential
fraud, and paper-mill networks — plus an explicit "overstatement, not
misconduct" section. Headline entries include Ariel Fernandez (15-year ORI
debarment), Daniel Andrade, Chen-Yeh Ke, Eliezer Masliah (32 retractions,
former NIA neuroscience division director), Kevin Ng (Crick), Maihulan
Maimaiti (Chiba), Guo 郭某 (fabricated credentials, dismissed and detained in
China), Zhihao Lei (false Cornell Ph.D. in journal letters), and Oday
Al-Owaedi (Iraqi publishing scam).

**Standing rule:** only cases with a named public adjudicator or retraction
notice enter the register. Suspicions stay in the investigation queue; victims
of impersonation are never listed as perpetrators. See
[the full register](docs/notes/2026-12-26-research-integrity-register.md) and
`data/misconduct_cases.jsonl`.

---

## Repository layout

```
docs/
  RESEARCH_CHARTER.md      mission, boundaries, conflict-of-interest policy
  EVIDENCE_RUBRIC.md       A–F grading, source hierarchy, replication states
  METHODS.md               how to add a claim, verify a source, run a review
  ROADMAP.md               tracks and next experiments (in silico / literature)
  notes/                   dated research briefs with inline citations
  claims/README.md         how to read and contribute to the claim ledger
data/
  claims.jsonl             structured claim ledger (machine-readable)
  misconduct_cases.jsonl   documented research-integrity / fraud register
  sources.bib              BibTeX bibliography of primary sources (48 entries)
  timeline.csv             dated events with source keys
scripts/
  check_claims.py          schema + integrity validation of the ledger
  report.py                summary report by grade, track, and status
  check_staleness.py       recheck-date reporter / --strict gate
  export_presenter.py      read-only JSON exporter for the presenter
app/
  presenter/               interactive graph + experiment scene + talking guide
tests/
  test_claims.py           unit tests for ledger validation
  test_presenter.py        export freshness + grounded bridge tests
.github/
  ISSUE_TEMPLATE/          evidence submission and claim verification templates
  workflows/ci.yml         validates ledger and bibliography on every PR
```

## Quick start

```sh
git clone https://github.com/<owner>/Dario-Amadei-Wetlab.git
cd Dario-Amadei-Wetlab
python3 scripts/check_claims.py
python3 scripts/report.py
python3 -m unittest discover -s tests -v
```

No third-party dependencies: Python 3.9+ standard library only.

## Interactive evidence presenter

Inside this repo: a read-only web app that lets researchers talk to the ledger
through a claim graph, experiment visuals and a talking guide (no external
dependencies, no network calls, no autonomous edits).

```sh
python3 app/presenter/bridge.py
# open http://127.0.0.1:8765/
```

See [`app/presenter/README.md`](app/presenter/README.md) for endpoints,
visual scenes, source-tier badges, staleness warnings and the missing-anchor /
draft-patch rules. The page also runs **fully static** from
`data/ledger.json` (`static-engine.js`) and can be deployed to GitHub Pages via
`.github/workflows/pages.yml`.

## Humans needed

Real progress needs molecular biologists, viral-vector/CMC specialists,
clinicians, biostatisticians, regulatory experts, integrity investigators,
bioethicists, and translators — working openly under IRB/IACUC oversight.
See [docs/COLLABORATION.md](docs/COLLABORATION.md) for roles and boundaries.

## Contributing

We welcome primary-source citations, replications, corrections, and
disagreements — especially from people who think a claim here is graded too
generously or too harshly. Read [CONTRIBUTING.md](CONTRIBUTING.md) and
[EVIDENCE_RUBRIC.md](docs/EVIDENCE_RUBRIC.md) first. Every PR that adds a claim
must cite a primary source and include its evidence grade.

## Safety and legal boundary

This project publishes **analysis, literature synthesis, and open audit
tooling**. It does **not** publish vector construction recipes, dosing
regimens, or instructions for administering investigational gene therapies or
unapproved drug cocktails to humans or animals. Nothing here is medical
advice. Contamination and misconduct investigations are conducted through
documented evidence and legitimate regulatory channels, never harassment or
threats against individuals.

## License

[MIT](LICENSE) — including the data, notes, and scripts. Scientific claims are
not copyrighted; citations are to the original authors.
