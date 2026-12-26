# Research Integrity Register — Documented Misconduct & Fake Scientists

**Date:** 2026-12-26
**Machine-readable register:** `data/misconduct_cases.jsonl`
**Sources:** `data/sources.bib`

## Why this track exists

Bad actors in biomedical publishing distort the evidence base that longevity
research depends on. If we are going to evaluate claims about age reversal or
pharmaceutical safety honestly, we need to know which published bodies of work
have been adjudicated as fabricated, which credentials are fake, and which
"scientists" are personas or fronts for paper mills.

**Rules for this register (non-negotiable):**
1. **Only documented cases.** An ORI/Federal Register finding, an institutional
   investigation report, a retraction notice, or a documented regulatory /
   police action. Popular suspicion is not enough.
2. **Adjudicator and status always stated.** "Under investigation" is never
   presented as a conviction.
3. **Never list identities of people whose names were withheld**, and never list
   victims of impersonation as perpetrators.
4. **No harassment, no doxxing, no contact details, no personal speculation.**
   Report through journals, ORI, funders, and institutional review channels.
5. **Distinguish misconduct from overstatement.** An exaggerated claim or a
   statistical error is not fraud. See the final section.

## Adjudicated fabrication / falsification (highest confidence)

| ID | Name | Institution | Finding | Grade |
| --- | --- | --- | --- | --- |
| INT-001 | **Ariel Fernandez** | Rice University (former) | ORI: fabricated 6 chemical syntheses, blots, microscopy and assay data across 12 papers, 4 manuscripts, 1 presentation, 3 grant applications; 15-year debarment | A |
| INT-002 | **Daniel Andrade** | Univ. of Oklahoma Health Sciences Center (former) | ORI: relabeled cell-line exosome data as patient-organoid data; spliced blots; misrepresented TEM image in 2 NIH grant apps | A |
| INT-003 | **Chen-Yeh ("George") Ke** | Mount Sinai (former postdoc) | ORI: falsified Western blot and microscopy images in an unpublished manuscript and 2 federal grant progress reports | A |
| INT-004 | **Ryan Evanoff** | Washington State Univ. (former) | ORI: fabricated/falsified DNA sequencing data in NIH-funded research; 3-year debarment | A |
| INT-005 | **Eliezer Masliah** | NIA / NIH (former Division of Neuroscience director) | NIH misconduct finding (Sept 2024) for figure-panel reuse/relabeling; 32 retractions by Nov 2026 — directly relevant to Alzheimer's/aging literature | A |
| INT-006 | **Kevin Ng** | Francis Crick Institute (former) | Crick: sole responsibility for falsification/fabrication in PMID 37046094 and *Sci Transl Med* 2022 (PMID 35895836); admitted | A |
| INT-007 | **Yukihiro Hiramatsu** | Osaka University (former) | Osaka inquiry found data manipulation in 7 papers; ≥4 retractions. Name matched by Retraction Watch, not named in university notice | B |
| INT-008 | **Maihulan Maimaiti** | Chiba University (former) | Chiba: image falsification (flipped/cut-paste and non-authentic figures) in 2 medical papers | A |
| INT-009 | **"Xavier"** | NIMS, Japan (former) | NIMS: fabricated/falsified SEM, AFM and electrochemical microscopy images in 7 papers; self-plagiarism in 6; deliberate image manipulation | A |
| INT-010 | **Unnamed Kyoto Univ. professor** | Kyoto University | MEXT notice 2025-10: falsification of 2 figures in a 2021 cell-biology paper; appeal rejected. Name withheld officially | A |
| INT-011 | **Unnamed researcher** | University of Borås (former) | 5 retractions; referred to Swedish National Board for Assessment of Research Misconduct; suspected (not yet adjudicated) | C |

**Aging-field relevance:** Masliah (INT-005) held a senior leadership position at
the National Institute on Aging, and his retracted corpus spans 2008–2022 in
neurodegeneration research. The 2026 antibody audit (below) also touches cell
ageing papers. Anyone building a longevity literature review must screen
citations against retraction databases, not just Google Scholar.

## Credential fraud & fake personas

| ID | Name / entity | Finding | Grade |
| --- | --- | --- | --- |
| INT-012 | **Guo (郭某)**, Jiangsu Univ. of Science and Technology | Fabricated PhD, SCI publication record (180 papers), academy memberships and exam ranking; dismissed and criminally detained Nov 2025 | B |
| INT-013 | **Zhihao Lei**, Cornell | Falsely claimed a Ph.D. in ≥8 journal letters; 2 *JAMA* retractions in June 2026; ≥6 others uncorrected | A |
| INT-014 | **Oday A. Al-Owaedi**, Univ. of Babylon | Iraqi ministerial dismissal for publishing scam (collecting fees for forged publications on fake websites); later claimed false Columbia affiliation | B |
| INT-015 | **Sham scientific societies (network)** | *Nature* Sept 2026: dozens of look-alike academies selling honorifics and listing real scientists without consent | B |

## Paper mills and systemic publication fraud

| ID | Network | Finding | Grade |
| --- | --- | --- | --- |
| INT-016 | Caucasus fake-company network | ~60 Elsevier retractions; nonexistent employer companies + authorship-for-sale revisions | B |
| INT-017 | *Global International Journal of Innovative Research* | TU Delft: 48/53 least-cited articles appeared AI-generated; fabricated authors including deceased researchers | B |
| INT-018 | Fake preprint citation-inflation network | Plagiarized arXiv/SSRN papers attributed to nonexistent authors to inflate citation counts; uploaders unidentified | C |

## AI-assisted literature audits (screening tools, not adjudications)

These are aggregate screening outputs, not documented misconduct findings.
They are listed here so contributors know to cross-check citations against
them; **no individual or paper is added to `misconduct_cases.jsonl` on the
basis of an audit flag alone.** See
[2026-12-26-ai-audit-of-scientific-literature.md](2026-12-26-ai-audit-of-scientific-literature.md).

| Audit | Reported scale | Source |
| --- | --- | --- |
| Image-duplication audit (audit.science) | 3,600+ apparent image-duplication cases | [auditScience2026](../../data/sources.bib) |
| Cancer-focused image audit (strangemodels.com) | 1,000+ cases in cancer research | [strangeModelsCancer2026](../../data/sources.bib) |
| RNG-data audit (blacklight.science) | 500 papers with data likely generated by RNGs | [blacklightRngData2026](../../data/sources.bib) |
| Duplicated-image tracker (rtrd.dev) | Ongoing index of flagged papers | [rtrdDuped2026](../../data/sources.bib) |

Many flagged papers passed peer review in reputable journals, including
*Nature*. Treat every entry above as a lead requiring adjudication.

## Pattern: researcher impersonation (victims, NOT offenders)

In 2025–2026, *Retraction Watch* documented sham journals publishing papers
under real researchers' names without consent — e.g. Anna Bratt and Cecilia
Fagerström (Linnaeus University), and a Ph.D. student impersonated at an
economics conference. Fake editorial boards and ISSNs registered in unrelated
countries are common markers. If you discover a paper bearing your name that
you did not write, treat it as identity theft and contact the journal, your
institution, and the ISSN/crossref registrar — **never** list the victim in
`misconduct_cases.jsonl`.

## Overstatement & methodological error — NOT misconduct findings

This section exists so we stay credible. These are documented criticisms of
claims or methods, with **no adjudicated finding of fabrication or fraud**:

- **SL-100 lifespan numbers (Oct 2026):** Sinclair claimed >33% maximum
  lifespan in LAKI progeria mice; MIT Technology Review's Antonio Regalado,
  in the same room, reported 15.4% median gain, not statistically significant,
  in a small unfinished unblinded study with undisclosed compounds. Multiple
  conflicting percentages (>33%, 25%, 15.4%, 35%) circulate. Unpublished claim,
  not a misconduct finding. ([ardd2026petty](../../data/sources.bib),
  [nrb2026sl100](../../data/sources.bib))
- **2024 dog-supplement claim:** Matt Kaeberlein and others criticized a press
  release describing a Sinclair-affiliated supplement as "the first clinically
  proven supplement to reverse aging in dogs." That is disputed marketing /
  overstatement, not an ORI finding. ([kaeberlein2025](../../data/sources.bib))
- **Wrong antibody in cell-ageing studies (Aug 2026):** *Nature* reported a
  sleuth's finding that 50+ papers on cell ageing appear to have used
  *E. coli* β-galactosidase antibodies instead of mammalian ones. The impact on
  conclusions is unclear and no misconduct finding was announced.
  ([nature2026antibody](../../data/sources.bib))
- **Evidence audit of "Hallmarks of Aging: An Expanding Universe" (Cell 2023):**
  A Dec 2026 independent audit alleges misrepresentation of human clinical
  evidence (including CANTOS interpretation) and explicitly states it "makes no
  allegation of deliberate misconduct." Track as a correction request.
  ([zenodo2026hallmarks](../../data/sources.bib))

## Monthly sweep — 2026-12-26

Sources checked: ORI Case Summaries index, Federal Register "Findings of
Research Misconduct" (2025–2026), Retraction Watch (Nov–Dec 2026). Result:
**8 new cases added** (INT-019–INT-026), **1 upgraded from B to A**
(INT-004 Evanoff, primary ORI summary located). Register now has **26 cases**.

| ID | Name / network | Adjudicator | Finding | Grade |
| --- | --- | --- | --- | --- |
| INT-019 | **Gregory Wyant** (MIT/Whitehead, 2018 *Science*) | Joint MIT/Whitehead investigation + *Science* retraction | Solely and fully responsible for problematic ribophagy data; co-authors including Sabatini cleared | A |
| INT-020 | **Chandra Prakash Prasad** (Lund, former) | Swedish NPOF | Falsified breast-cancer figure + gross negligence; 3 colleagues cleared; appeal pending | B |
| INT-021 | **Armin Attar** (Shiraz Univ. of Medical Sciences) | *Stem Cell Research & Therapy* retraction | Cardiac stem cell paper: patient counts 70 vs 65, source data unavailable, undisclosed third-party stats; author disagrees | B |
| INT-022 | **Michela Giorcelli** (UCLA) | *American Economic Review* retraction | 9 "1950s archival" images contained modern digital fonts; author disagrees; other papers under question | B |
| INT-023 | **Vijayasimha** | 2 *Journal of Hospital Infection* retractions + Elsevier investigations | 137 letters in 2026; AI-generated content suspected; only 2 letters retracted so far | B |
| INT-024 | **Biomedicine and Pharmacotherapy** network | Elsevier integrity review | 136 retractions in 2026 (71 image, 48 reference concerns) | B |
| INT-025 | **Environmental Research** authorship-replacement network | Elsevier retraction (2026-09-26) | Original 11 authors replaced by a different 11-person cohort during revision, then affiliations changed again | B |
| INT-026 | **Liping Zhang** (Baylor, former) | ORI + Federal Register (2025-03-19) | Falsified/fabricated 26 figures across 3 unpublished manuscripts + 4 NIH grant apps; 2-year debarment | A |

**Deliberately NOT added (due process):**
- A 2025 *Nature* DNA-repair paper with 165 pairs of matching numerical values
  flagged on PubPeer — *Nature* is investigating; no adjudication yet.
- **Norman Wang** (University of Pittsburgh / *JAHA*): retraction was **reversed**
  on 2026-12-04 as part of a court settlement with a public apology. This is a
  positive-control example of why we require adjudication before listing anyone.
- Ariel Fernandez's 2026 Federal Register notice was corrected on 2026-02-24
  for a date typo (December 8, 2024 → December 8, 2025); the finding itself is
  unchanged.

## How to find more (active investigation queue)

These are the search channels that produced the entries above; contributors
should run them monthly and file verified additions as PRs:

1. **ORI case summaries & Federal Register "Findings of Research Misconduct"** —
   `ori.hhs.gov/research-misconduct/case-summaries`, `federalregister.gov`
   (authoritative US findings).
2. **Retraction Watch Database** — filter by institution, field (geroscience,
   neuroscience, virology, vaccine safety), and retraction reason
   ("Falsification/Fabrication of Data", "Plagiarism", "Authorship Irregularities").
3. **MEXT / national research-misconduct portals** (Japan, Sweden's National
   Board for Assessment of Research Misconduct, UKRI, German DFG) — many
   findings are published only in the local language and in institutional PDFs.
4. **PubPeer + image-duplication audits** — leads, not verdicts. Only promote a
   PubPeer thread into the register after an institutional finding or retraction.
5. **Journal retraction notices** — especially publishers with high retraction
   volume and paper-mill patterns (Elsevier, Taylor & Francis, Wiley, SAGE).
6. **Credential verification** — ORCID affiliation history, institutional
   faculty directories, degree-issuing registries, and publication-count
   anomalies (e.g. 180 SCI papers by a "chief scientist" with no verifiable
   prior record). *Nature*'s 2025 feature on spotting fake authors gives
   concrete red flags.
7. **Sham-venue checks** — ISSN portal, DOAJ, COPE membership, fake editorial
   boards, office addresses that resolve to co-working or rental agencies.
8. **AI-assisted literature audits** — audit.science, strangemodels.com/cancer/,
   blacklight.science, rtrd.dev/duped/ — screening leads only; never a verdict.

## Open leads to verify (do not add to the register until confirmed)

- Primary university/police announcement for Guo (郭某) — upgrade INT-012 to A.
- Primary ORI case summary for Ryan Evanoff — upgrade INT-004 to A.
- Final Swedish National Board determination for the Borås case (INT-011).
- Per-paper authorship audit of the ~60 Caucasus-linked Elsevier retractions
  (INT-016) to identify named individuals with documented findings.
- Cross-reference all citations in our aging / SV40 notes against Retraction
  Watch Database and PubPeer.
