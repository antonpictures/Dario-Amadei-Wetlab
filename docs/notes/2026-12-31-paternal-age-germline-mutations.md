# Paternal Age, Sperm Donation, and Germline De Novo Mutations (2026-12-31)

**Question:** Is the claim true that a man's sperm accumulates more new mutations
with age (extra mutations per year, a mutation rate that is mostly paternal),
and how does that relate to sperm-bank age limits, compensation, and the legal
position on private sperm donation?

**Status:** Track A (germline/ageing biology) plus Track E (ASRM guidance,
bank policies, and Florida law). This is a literature and primary-record
review. **Claims:** `CLM-164`–`CLM-185` (22 new claims). No new misconduct
cases: the studies below are peer-reviewed and widely replicated; all 17 cited
DOIs returned `is_retracted: false` in OpenAlex on 2026-12-31, and no
integrity finding was located.

**Boundary:** literature analysis only, not medical or legal advice. No
dosing, no infertility or fertility treatment guidance, no advice about
conceiving.

---

## Bottom line

1. **The core research is real and the numbers are quoted correctly.**
   Kong et al. (Nature 2012, 78 Icelandic trios) found **+2.01 de novo
   mutations per year of father's age** (SE 0.17, P = 3.6 x 10^-19) and
   an average of 63.2 de novo mutations per trio (`CLM-164`). Jónsson et al.
   (Nature 2017, 1,548 trios) found **+1.51 per paternal year** (95% CI
   1.45-1.57) and **+0.37 per maternal year** (0.32-0.43) (`CLM-165`).
2. **About 80% of a child's new germline mutations are paternal**
   (`CLM-166`): 55.4 paternal vs 14.2 maternal in the 5 phased Kong trios;
   1.51/(1.51+0.37) = 80.3% of the age-dependent increment in Jónsson 2017;
   75-81% of all germline de novo mutations in the four-generation CEPH 1463
   pedigree (Porubsky et al., Nature 2025).
3. **The mechanism is replication plus selection** (`CLM-167`, `CLM-174`).
   Spermatogonial stem cells divide about 23 times per year from puberty:
   roughly 150 divisions by age 20 and 840 by age 50 (Goriely & Wilkie 2012;
   Goriely et al. 2013), while oocytes do their ~22 mitotic divisions in
   utero. Some mutated spermatogonia acquire a clonal advantage ("selfish
   spermatogonial selection"), which is why conditions such as achondroplasia
   (FGFR3 Gly380Arg) rise steeply with paternal age.
4. **Newer, direct measurements strengthen the conclusion (`CLM-168`-
   `CLM-173`).** NanoSeq duplex sequencing of sperm (Neville et al., Nature
   2025; 81 samples, ages 24-75) measures **1.67 mutations per year per
   haploid genome** (95% CI 1.41-1.92) and 40 genes under positive selection
   (31 new). Seplyarskiy et al. (Nature 2025) independently found 23
   loss-of-function and 17 missense clonal-expansion driver genes. The
   accompanying News & Views reports the share of sperm carrying a
   disease-causing mutation rising from **~2% at age 30 to up to 4.5% at age
   70**. Shoag et al. (Nature Communications 2025) sequenced paired sperm
   samples banked 10-33 years apart and found burden increasing in every one
   of 23 donors.
5. **The "44 at 20 vs 104 at 50" figure is right for TOTAL mutations, not
   sperm-only** (`CLM-177`). Kong's linear model gives ~44 total de novo
   mutations at paternal age 20, ~72 at 34, ~102 at 49 and ~104 at 50.
   Paternal-only estimates are ~36 at 20, ~64 at 34, ~94 at 49 and ~96 at 50
   using Kong's slope, or ~41, ~62, ~85 and ~86 using Jónsson's paternal
   slope. Kong noted that 76 of 78 fathers were 18-40.5 and that an
   exponential model (doubling every 16.5 years) fits better, so the
   age-49/50 values are extrapolations.
6. **The claim that these mutations are "good for adaptation" is not
   supported** (`CLM-178`, grade D; `CLM-179`, grade B). De novo mutations
   are the raw material of evolution, but for the individual child: most are
   neutral, a tiny fraction beneficial, and a larger number harmful (de
   Manuel et al., PLoS Biology 2026). The wetlab ledger already grades the
   related "acquired intelligence is inherited epigenetically in humans"
   claim as **F, refuted** (`CLM-049`).
7. **Disease risk is clearest for Mendelian paternal-age-effect disorders and
   modest for psychiatric outcomes** (`CLM-174`-`CLM-176`). Meta-analyses
   associate +10 paternal years with ~21% higher autism risk (Wu 2017) and
   give schizophrenia relative risks of 1.06 (30-34) up to 1.66 (50+) versus
   25-29 (Miller 2011). These are observational; Gratten et al. (Nature
   Genetics 2016) modelled that de novo mutations are unlikely to explain
   much of the psychiatric risk and that familial liability/delayed parenthood
   is a credible confounder.
8. **The sperm-bank and legal claims also check out**
   (`CLM-181`-`CLM-185`). Fairfax Cryobank: ages 18-39. California Cryobank:
   19-38. Cryos International: 18-44, requires living or working within about
   one hour of Orlando (FL), Raleigh (NC) or Dallas (TX), and advertises up to
   USD 90 per approved donation (USD 35 on the day + USD 30 if approved +
   USD 25 banked), up to USD 720/month. Florida Statutes s. 742.14 makes a
   donor relinquish parental rights; the Florida Supreme Court held on
   December 30, 2025 (SC2024-1184 & SC2024-1190) that this provision does
   **not** apply to at-home insemination, because that is not laboratory
   ART.

---

## 1. The two anchor trio studies

| Study | Design | Key numbers | Claim |
| --- | --- | --- | --- |
| [Kong et al. 2012, Nature 488:471-475](https://doi.org/10.1038/nature11396) (`kong2012`) | 78 Icelandic trios, high-coverage WGS | 4,933 de novo mutations; 63.2 per trio; +2.01/yr paternal (SE 0.17; P = 3.6 x 10^-19); 5 phased trios: 55.4 paternal vs 14.2 maternal; paternal doubling every 16.5 years | `CLM-164`, `CLM-166` |
| [Jónsson et al. 2017, Nature 549:519-522](https://doi.org/10.1038/nature24018) (`jonsson2017`) | 1,548 Icelandic trios, 35x | 108,778 de novo mutations; 42,961 phased; +1.51/yr paternal (95% CI 1.45-1.57); +0.37/yr maternal (95% CI 0.32-0.43) | `CLM-165`, `CLM-166` |

Notes on precision:

- Kong 2012 states an average de novo rate of 1.20 x 10^-8 per nucleotide per
  generation at mean paternal age 29.7.
- "Father's age explains nearly all the remaining variation" is a direct
  statement in the Kong 2012 abstract ("after accounting for random Poisson
  variation, father's age is estimated to explain nearly all of the remaining
  variation in the de novo mutation counts").
- "About 80% of new mutations come from the father" is a population figure.
  It is also approximately the share of the age-dependent increment
  (1.51/1.88 = 80.3%).

## 2. Mechanism: replication, then positive selection

- **Replication.** Spermatogonial stem cells replicate at about 23 divisions
  per year after puberty; ~150 divisions by age 20 and 840 by age 50
  (`goriely2012`, `goriely2013`). Female germ cells complete ~22 mitotic
  divisions in utero and do not divide postnatally. Kong 2012 interprets the
  father's age effect as the accumulation of replication errors; Jónsson 2017
  specifically attributes the paternal slope to repeated mitosis of
  spermatogonia.
- **Selfish spermatogonial selection.** Certain mutations confer a growth
  advantage on mutant spermatogonial stem cells, so their clone expands and
  the mutation recurs in sperm more often than background rates predict
  (`goriely2012`, `CLM-174`). This was first recognized from Apert syndrome
  recurrences.
- **Not the whole story.** Wood and Goriely (2022) and other reviews argue
  that DNA repair, apoptosis, and oxidative mechanisms also shape the observed
  paternal age curve; the simple division count is a model, not a directly
  observed count (`CLM-167`).

## 3. Direct sperm sequencing and high-resolution pedigrees (2025-2026)

| Study | Method and sample | Key findings | Claim |
| --- | --- | --- | --- |
| [Shoag et al. 2025, Nat Commun 16:2546](https://doi.org/10.1038/s41467-025-57507-0) (`shoag2025`) | Duplex sequencing of paired sperm samples from 23 donors, 10-33 years apart | Mutation burden increased between samples in every individual; rates and spectra consistent with trio studies | `CLM-169` |
| [Porubsky et al. 2025, Nature 643:427-436](https://doi.org/10.1038/s41586-025-08922-2) (`porubsky2025`) | 28-member, four-generation CEPH 1463 family; five short/long-read technologies | 98-206 de novo mutations per transmission (average 152); 75-81% paternal; +1.55 SNVs/yr with paternal age (P = 0.013); 16% of de novo SNVs postzygotic | `CLM-168` |
| [Neville et al. 2025, Nature 647:421-428](https://doi.org/10.1038/s41586-025-09448-3) (`neville2025`) | NanoSeq duplex sequencing of 81 bulk sperm samples, ages 24-75 | +1.67 mutations/yr/haploid genome (95% CI 1.41-1.92); 40 positively selected genes (31 new); 2-3-fold increased risk; 3-5% of sperm in middle-aged to older men carry a pathogenic exome mutation | `CLM-170` |
| [Seplyarskiy et al. 2025, Nature 647:429-435](https://doi.org/10.1038/s41586-025-09579-7) (`seplyarskiy2025`) | 54,715 case trios, 6,065 control trios, 807,162 population individuals | 23 LoF and 17 missense clonal-expansion driver candidates; ~17-fold (LoF) and ~500-fold (pooled GOF) mutation-rate increases in sperm; CES can cause false-positive disease associations | `CLM-171` |
| [Qin et al. 2026, Nat Med 32:3842-3852](https://doi.org/10.1038/s41591-026-04585-2) (`qin2026`) | 24,030 individuals from 7,851 parent-offspring families | 390,924 de novo SNVs, 28,032 de novo indels; 1.14 x 10^-8 per nucleotide per generation; maternal DNM accumulation accelerates at advanced ages; ICSI associated with more paternal DNMs, ovarian stimulation with more maternal DNMs | `CLM-172` |
| [Neville et al. 2026, Cell Genomics 6:101362](https://doi.org/10.1016/j.xgen.2026.101362) (`neville2026xgen`) | 167 trio families + sperm NanoSeq of 127 fathers | ~74% of aggregated pathogenic burden from other rare age-accumulating variants, ~18% from known positively selected drivers, ~8% from early mosaics (6 fathers, VAF 0.7-14.8%) | `CLM-173` |

**What is new relative to the 2012-2017 trio papers:** the paternal age signal
is no longer only an inference from family sequencing. It is measured in
sperm directly, and the positive selection of disease-causing mutations in
the testis is now quantified gene by gene.

## 4. Disease risk: Mendelian versus psychiatric

- **Paternal-age-effect disorders (`CLM-174`, grade A).** Achondroplasia
  (FGFR3 Gly380Arg), Apert/Crouzon/Pfeiffer (FGFR2), Noonan (PTPN11),
  Costello (HRAS), MEN2B (RET) and others are recurrent gain-of-function
  mutations that arise overwhelmingly on paternal chromosomes and increase
  with paternal age through selfish spermatogonial selection (Goriely &
  Wilkie, AJHG 2012).
- **Psychiatric associations (`CLM-175`, grade C, preliminary).** Observational
  meta-analyses find modest associations: +10 paternal years ~21% higher
  autism risk (Wu et al. 2017, 27 studies); schizophrenia relative risk 1.06
  at 30-34 up to 1.66 at 50+ versus 25-29 (Miller et al. 2011); pooled odds
  ratios 1.28 (35+), 1.38 (45+), 2.22 (55+) with fathers 55+ being 0.6% of
  births (Torrey et al. 2009).
- **Counterpoint (`CLM-176`, grade B).** Gratten et al. (Nature Genetics
  2016) modelled that de novo mutations are unlikely to explain much of the
  increased psychiatric risk in children of older fathers, and that a weak
  correlation between age at first child and liability to psychiatric illness
  is a credible alternative.
- **ASRM's own wording (`CLM-180`, grade B).** The ASRM Ethics Committee
  (2025) says increasing paternal age is associated with declines in semen
  volume, motility and morphology, increases in DNA fragmentation and de novo
  germline mutations, possible lower conception rates after IUI/IVF, and no
  consensus on the exact definition of advanced reproductive age. It cites
  data suggesting no association with embryo aneuploidy.

## 5. "Are the extra mutations good for adaptation?"

- **Population level:** de novo mutations are the source of heritable
  variation; without them there is no adaptation. That is a statement about
  many generations and a population, not about one child.
- **Individual level:** most de novo mutations have no fitness effect; a tiny
  fraction are advantageous; a larger number are harmful (`CLM-179`). The
  paternal-age increment is accompanied by positive selection of pathogenic
  drivers in the testis (`CLM-170`, `CLM-171`).
- **Verdict for the specific claim "the extra paternal-age mutations are on
  balance beneficial":** grade **D, unverified** (`CLM-178`) - no primary
  evidence supports net benefit, and existing evidence points the other way
  for individual risk.
- **Adjacent wetlab claim:** `CLM-049` ("increasing one's intelligence or
  fitness during life can be passed to children via epigenetic inheritance in
  humans") is already graded **F (refuted)**.

## 6. Sperm banks, compensation, and legal parentage

| Item | Finding | Source | Claim |
| --- | --- | --- | --- |
| Cryos International | Ages 18-44; must live/work within ~1 hour of Orlando FL, Raleigh NC or Dallas TX; no Jacksonville site | `cryosRequirements` | `CLM-181` |
| Fairfax Cryobank | Ages 18-39 | `fairfaxDonorCategories` | `CLM-181` |
| California Cryobank | Ages 19-38; lists a Jacksonville, FL location | `californiaCryobankDonor` | `CLM-181` |
| Cryos pay | USD 35 on the day + USD 30 if approved + USD 25 banked per approved donation = up to USD 90 per approved donation; up to USD 720/month at twice a week | `cryosPay` | `CLM-182` |
| California Cryobank pay | Up to USD 2,400/month at the maximum 3 donations/week | `californiaCryobankDonor` | `CLM-182` |
| ASRM gamete donation guidance (2024; replaces 2013) | Donor should be legal adult, ideally 21+, and "should ideally be young enough that the risks to offspring associated with increased paternal age, such as autism, are minimized" | `asrmGameteDonation2024` | `CLM-183` |
| ASRM Ethics Committee (2025) | No consensus on the definition of advanced reproductive age; presents arguments for and against age limits | `asrmEthicsPaternalAge2025` | `CLM-183` |
| Fla. Stat. s. 742.14 (2025) | A donor (other than the commissioning couple or a father under a preplanned adoption agreement) "shall relinquish all maternal or paternal rights and obligations"; only reasonable compensation permitted | `flStat742_14` | `CLM-184` |
| Florida Supreme Court, Dec. 30, 2025 | In Brito v. Salas / Rivera v. Salas (SC2024-1184 & SC2024-1190), s. 742.14 applies only when conception occurs through ART involving laboratory handling; at-home insemination does not automatically extinguish the sperm provider's rights; the Second District was quashed | `flSupCt2025Brito` | `CLM-185` |

Caveats:

- These policies are commercial policies, not biological thresholds. ASRM
  sets no hard upper age limit, and its 2024 guidance is advisory.
- The legal position varies by state and by whether a clinic/physician or
  at-home route is used. The Florida decision answers only whether the
  automatic relinquishment in s. 742.14 applies; it is not legal advice.
- The full text of s. 742.14 is quoted in the claim notes; the case is
  available from the Florida Supreme Court media page.

## 7. The 34-versus-49 arithmetic (reproducible)

Run `python3 scripts/paternal_age_model.py` to regenerate:

| Paternal age | Total DNMs (Kong linear) | Paternal-only (Kong slope) | Paternal-only (Jónsson slope) |
| --- | --- | --- | --- |
| 20 | 43.7 | 35.9 | 40.8 |
| 30 | 63.8 | 56.0 | 55.9 |
| 34 | 71.8 | 64.0 | 61.9 |
| 40 | 83.9 | 76.1 | 71.0 |
| 49 | 102.0 | 94.2 | 84.5 |
| 50 | 104.0 | 96.2 | 86.1 |

Script output also reports an 80.3% paternal share of the Jónsson
age-dependent increment, and predicted total DNMs of 43.7 -> 104.0 (+60.3)
from age 20 to 50 and 71.8 -> 102.0 (+30.1) from age 34 to 49.

- Total DNMs: `63.2 + 2.01 * (age - 29.7)` (Kong 2012).
- Kong paternal-only: `55.4 + 2.01 * (age - 29.7)` (55.4 from 5 phased trios).
- Jónsson paternal-only: `55.4 + 1.51 * (age - 29.7)`.

The upper-age values are extrapolations from cohort averages and should be read
as order of magnitude, not individual predictions.

---

## What would change the grades

- **Downgrade `CLM-164`/`CLM-165`:** a reanalysis of the Icelandic trios, or a
  larger cohort, showing a materially different paternal slope.
- **Downgrade `CLM-170`/`CLM-171`:** independent sperm sequencing that fails
  to find positive selection or that attributes the 1.67/yr slope to artefact.
- **Downgrade `CLM-175`:** sibling/within-family designs finding no
  association after controlling for familial liability.
- **Upgrade `CLM-178`:** direct evidence that the paternal-age mutation
  increment increases offspring fitness - none exists as of 2026-12-31.
- **Change `CLM-181`-`CLM-185`:** bank policy changes, ASRM revisions, or
  new Florida legislation/case law (recheck by 2027-06-30).

## Sources

`kong2012`, `jonsson2017`, `porubsky2025`, `shoag2025`, `neville2025`,
`seplyarskiy2025`, `watson2025`, `qin2026`, `neville2026xgen`, `goriely2012`,
`goriely2013`, `gratten2016`, `wu2017`, `miller2011`, `torrey2009`,
`deManuel2026`, `wood2022`, `asrmGameteDonation2024`,
`asrmEthicsPaternalAge2025`, `cryosRequirements`, `cryosPay`,
`fairfaxDonorCategories`, `californiaCryobankDonor`, `flStat742_14`,
`flSupCt2025Brito`.

Retraction screen: OpenAlex `is_retracted` was false for all 17 DOIs
(10.1038/nature11396, 10.1038/nature24018, 10.1038/s41586-025-08922-2,
10.1038/s41467-025-57507-0, 10.1038/s41586-025-09448-3,
10.1038/s41586-025-09579-7, 10.1038/d41586-025-02976-y,
10.1038/s41591-026-04585-2, 10.1016/j.xgen.2026.101362,
10.1016/j.ajhg.2011.12.017, 10.1176/appi.ajp.2013.12101352,
10.1038/ng.3577, 10.1111/acps.12666, 10.1093/schbul/sbq011,
10.1016/j.schres.2009.06.017, 10.1371/journal.pbio.3003799,
10.1016/j.fertnstert.2022.10.017), checked 2026-12-31. Policy, guidance and
statute entries are pages and documents, not journal articles.
