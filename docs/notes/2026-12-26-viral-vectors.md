# Track B — Viral Delivery of Reprogramming Factors to Specific Organs

**Date:** 2026-12-26
**Scope:** Scholarly analysis of vector classes, tissue targeting, and risk.
**Boundary:** This repo does **not** provide vector construction protocols,
production methods, or dosing instructions for human or animal use.

## Why delivery is the central engineering problem

Partial epigenetic reprogramming requires getting OSK (or OSKM) genes into the
right cells, at the right dose, for a bounded time. Too little expression does
nothing; too much or too long risks dedifferentiation, loss of cell identity,
and tumors. Systemic delivery to "immortality for body parts" is therefore
much harder than a local eye injection.

## Vector classes relevant to age reversal

| Vector | Key properties | Advantages | Principal risks |
| --- | --- | --- | --- |
| **AAV (adeno-associated virus)** | ~4.7 kb cargo; mostly episomal; multiple serotypes with differing tropism | Low pathogenicity, long-lived expression in post-mitotic tissue, clinical track record; used in ER-100 (AAV-2, intravitreal) | Pre-existing neutralizing antibodies exclude many patients; anti-capsid T-cell responses; dose-dependent liver toxicity and complement activation; limited cargo; shedding |
| **Lentivirus** | ~8–10 kb cargo; integrates into host genome | Efficient transduction, usable ex vivo | Insertional mutagenesis / oncogenesis risk; more complex biosafety; generally ex vivo in current clinical practice |
| **Adenovirus** | Larger cargo; strong transient expression | High transduction, non-integrating | Strong innate/adaptive immunogenicity; safer at low dose but historically problematic |
| **Polyomavirus / SV40-derived elements** | SV40 promoter/enhancer/ori are common plasmid tools; SV40 capsid studied as a vector platform | Strong mammalian promoter, nuclear-targeting properties in the enhancer | Large T antigen is oncogenic; history of contamination in 1955–1963 polio vaccine; not used as a licensed human vector |

## Inducible control: the doxycycline / Tet-On switch

ER-100 places OSK under a doxycycline-inducible promoter: the vector is
delivered once, and OSK expression is turned on only while the patient takes
oral doxycycline (~8 weeks in the Phase 1 protocol). This bounds exposure,
which is the main safety argument for partial reprogramming.
([regalado2026jan](../../data/sources.bib), [lifeBio2026interim](../../data/sources.bib))

**Open safety questions:**
- The switch components derive from *E. coli* (TetR) and herpesvirus (VP16
  transactivator) and have not been used in humans before; immunogenicity is
  an unresolved concern raised by researchers outside Life Biosciences.
- Leaky ("basal") expression in the off state has not been characterized in
  humans.
- Doxycycline itself has microbiome and pharmacokinetic effects that could
  confound trial endpoints.

## Organ-specific delivery: problem map

| Target | Route candidates | Specific obstacles |
| --- | --- | --- |
| **Retina / optic nerve** | Intravitreal (ER-100), subretinal | Established preclinical proof; local immune privilege; measurable visual endpoints |
| **Brain / CNS** | Intrathecal, intracerebroventricular, AAV9-like tropism | Blood-brain barrier; widespread neuronal vs glial targeting; long-lived expression makes shutoff hard; tumor surveillance |
| **Liver** | Systemic IV | Easily transduced but high dose toxicity; durable expression complicates reversibility |
| **Muscle** | Systemic / intramuscular | Large tissue mass; pre-existing anti-AAV immunity; mosaic transduction |
| **Ovaries / reproductive tissue** | Local or systemic | Germline safety, off-target effects, ethical and regulatory constraints |
| **Whole body** | Systemic viral or chemical (SL-100-like) | No solved control problem; tumor risk scales with number of transduced proliferative cells |

## Risk framework for evaluating any claim

1. **Biodistribution:** where does the vector go, and at what copy number per
   cell? Require quantitative tissue-level data, not just a signal in one organ.
2. **Expression kinetics:** on/off dynamics, leakiness, and reversibility.
3. **Oncogenicity:** longitudinal tumor incidence in at least two species,
   including normally aged (not only progeroid) animals.
4. **Immunogenicity:** neutralizing antibodies, T-cell responses, and
   corticosteroid requirements.
5. **Cell-identity preservation:** transcriptome and methylation checks that
   the cell has not lost its specialized function.
6. **Endpoint validity:** functional outcomes (vision, frailty, cognition), not
   epigenetic clock scores alone.

## Key primary references

- `lu2020` — first in-vivo OSK optic-nerve regeneration and vision recovery in mice.
- `ocampo2016` — cyclic OSKM in LAKI progeria mice; 33% median / 18% maximum
  lifespan gain, with a review of subsequent replication in
  [Paine et al., *Aging Cell* 2024, doi:10.1111/acel.14039](https://doi.org/10.1111/acel.14039).
- `natBiotech2026`, `regalado2026jan`, `lifeBio2026interim` — ER-100 translation.
