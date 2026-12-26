# Track A — Aging Reversal & Partial Epigenetic Reprogramming

**Date:** 2026-12-26
**Status:** Living brief; update as primary data appear.

## The core idea

The **Information Theory of Aging** (Sinclair) proposes that aging is driven in
part by the progressive loss of epigenetic information — chemical marks
(DNA methylation, histone modifications) that tell a cell which genes to
express. In this view, a cell retains a "backup copy" of its youthful
epigenetic program, and transient reactivation of reprogramming factors can
restore it without erasing cell identity.

This is a **hypothesis with supporting animal evidence**, not settled fact.
Critics argue that some observed effects may reflect injury response, stress,
or selection artifacts rather than true age reversal. Epigenetic clock changes
in humans remain investigational proxies: they do not by themselves prove
longer healthspan or lifespan.

## Foundational primary literature

| Year | Study | Model | Result | Key |
| --- | --- | --- | --- | --- |
| 2006 | Takahashi & Yamanaka, *Cell* | Mouse fibroblasts | OSKM (Oct4, Sox2, Klf4, c-Myc) induces pluripotent stem cells | `takahashi2006` |
| 2016 | Ocampo et al., *Cell* | LAKI progeria mice, cyclic OSKM (2 d on / 5 d off) | **33% median** and **18% maximum** lifespan increase in homozygous LAKI mice; improved regeneration in wild-type mice | `ocampo2016` |
| 2020 | Lu et al., *Nature* | Aged / optic-nerve-injured mice, AAV-OSK in retinal ganglion cells | Restored youthful DNA methylation patterns and transcriptomes, promoted axon regeneration, reversed vision loss in glaucoma model and aged mice | `lu2020` |

Note the factor set: full reprogramming uses OSKM; the eye/ER-100 approach uses
**OSK** (omitting c-Myc, an oncogene) under **transient, inducible** control to
reduce teratoma and dedifferentiation risk.

## Clinical translation: ER-100 (Life Biosciences)

**Verified (grade A/B):**
- FDA cleared the IND for ER-100 on **2026-01-28**; Phase 1 first-in-human trial
  **NCT07290244** in open-angle glaucoma (OAG) and non-arteritic anterior
  ischemic optic neuropathy (NAION). ([lifeBio2026ind](../../data/sources.bib);
  independently confirmed by [natBiotech2026](../../data/sources.bib) and
  [regalado2026jan](../../data/sources.bib))
- Delivery: single **intravitreal AAV-2** injection carrying OSK under a
  **doxycycline-inducible switch**; patients take oral doxycycline for ~8 weeks
  (56 days), plus a prednisolone taper to limit AAV-2 inflammation.
  ([regalado2026jan](../../data/sources.bib), [lifeBio2026interim](../../data/sources.bib))
- First participant dosed **2026-06-09**. ([lifeBio2026firstdose](../../data/sources.bib))
- Interim first-in-human data announced **2026-10-08**: 3 OAG participants at
  Dose Level 1 (2×10¹¹ vg), well tolerated through Day 56, no dose-limiting
  toxicities or serious adverse events; ≥28% of visual-field points improved by
  >4 dB in 2 of 3 participants. DSMB recommended escalation to Dose Level 2
  (6×10¹¹ vg). ([lifeBio2026interim](../../data/sources.bib))

**Caveats (grade A):**
- n = 3, open-label, no control arm, company-reported, Day 56 only. Not proof
  of efficacy. ER-100 is **not FDA-approved**; safety and effectiveness are
  not established.
- The doxycycline switch uses components derived from *E. coli* and herpesvirus
  and has not previously been used in humans; immune reaction is a theoretical
  risk flagged by researchers quoted in MIT Technology Review.
- OSK can activate hundreds of downstream genes; sustained or misregulated
  expression carries tumor risk.

## Unpublished / contested: SL-100 (oral chemical cocktail)

**What is actually documented:**
- Sinclair confirmed to MIT Technology Review (June 2026) that SL-100 is an
  oral three-molecule cocktail whose composition is "highly, highly
  confidential," with plans to test it in volunteers via the XPrize Healthspan
  competition. ([regalado2026jun](../../data/sources.bib))
- At ARDD on 2026-10-01, Sinclair's student Christopher Petty presented pilot
  LAKI mouse data. Conflicting numbers were reported: Sinclair posted **>33%
  maximum lifespan** (some treated mice still alive); a journalist in the room
  reported **15.4% median lifespan gain, not statistically significant**, in a
  small, unfinished, **unblinded** experiment. Other figures in circulation:
  25% (conference recap) and 35% (podcast). ([ardd2026petty](../../data/sources.bib),
  [nrb2026sl100](../../data/sources.bib))
- No preprint, no peer-reviewed paper, no named compounds, no public dataset,
  and no registered human trial located as of 2026-12-26.

**Assessment:** Grade **C** for "suggestive preliminary mouse signal, composition
undisclosed"; **D** for "reverses human aging" or "35% lifespan extension
proven." Maximum lifespan in a group of 5–6 mice where some animals are still
alive is a number that can only increase. Compare Ocampo 2016: 33% *median*
and 18% *maximum* under cyclic genetic OSKM — different intervention, different
metric.

**Falsifier:** Publication of the full dataset showing no significant median or
maximum lifespan effect in normally aged mice, or identification of toxicology
at proposed doses.

## Open research questions for this repo

1. **Delivery beyond the eye:** what tissue tropism do AAV serotypes achieve
   systemically, and can inducible expression be made organ-specific without
   germline or off-target exposure? (See Track B.)
2. **Chemical mimic reproducibility:** can independent labs reproduce published
   "epigenetic age-reversal cocktails" (e.g. the 2024 six-factor cocktail
   referenced by Sinclair) with pre-registered protocols and blinded analysis?
3. **Clocks as endpoints:** which epigenetic clocks predict *healthspan* rather
   than just chronological age or intervention exposure? A 2026 review by
   Johnson & Sinclair identified 41 human studies reporting clock responses,
   but heterogeneous clock behavior is not proof of rejuvenation.
4. **Tumorigenicity surveillance:** what longitudinal imaging / biomarkers are
   needed to detect dysplasia after transient OSK expression?
5. **Literature hygiene:** screen all aging-citation sets against the
   [Research Integrity Register](2026-12-26-research-integrity-register.md)
   (e.g. Masliah's 32 retractions; the 2026 wrong-antibody audit).
