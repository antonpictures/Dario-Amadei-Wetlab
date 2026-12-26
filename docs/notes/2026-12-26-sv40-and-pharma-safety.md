# Track C — SV40, Residual DNA, and Pharmaceutical Safety Claims

**Date:** 2026-12-26
**Claim ledger:** `data/claims.jsonl`
**Guiding rule:** split compound claims into atomic claims before grading.
"SV40" in a press release may mean a live polyomavirus, a 100–300 bp
regulatory DNA sequence, or an antibody-positive finding. These are not the
same thing.

## 1. Documented historical contamination (Grade A)

- SV40 (simian virus 40) was discovered in 1960 in rhesus monkey kidney cell
  cultures used to produce poliovirus vaccine (Sweet & Hilleman). It was soon
  shown to induce tumors in hamsters and transform human cells in culture.
- From **1955 to 1963**, an estimated **10–30% of US polio vaccine doses** were
  contaminated with SV40; ~98 million Americans were vaccinated, with an
  estimated **10–30 million exposed** to live SV40, primarily via inactivated
  polio vaccine (IPV). Most contamination was in IPV; ~10,000 clinical-trial
  recipients of experimental OPV in 1959–1961 were also exposed.
  ([iom2004](../../data/sources.bib), [cdc2024](../../data/sources.bib))
- **Regulatory failure worth studying:** the US required SV40-free testing for
  *new* lots starting in 1961, but **previously approved contaminated lots were
  not recalled** and may have remained in use until early 1963. Stored 1955
  samples showed variable contamination, and no lot-level records exist for
  1956–1963 doses. ([iom2004](../../data/sources.bib))
- Modern polio vaccines are tested for SV40 by cell culture and PCR; three
  laboratories using sensitive PCR found no SV40 sequences in vaccine bulks
  and seeds. ([ema2002](../../data/sources.bib), [cdc2024](../../data/sources.bib))

## 2. Did contaminated polio vaccine cause cancer? (Contested / Grade B–C)

- A >30-year follow-up of US recipients found **no significantly increased
  rates** of ependymomas, other brain cancers, osteosarcomas, or mesotheliomas.
  ([jama1998](../../data/sources.bib))
- The Institute of Medicine concluded the epidemiologic studies were
  sufficiently flawed that the evidence was **inadequate to conclude either
  causation or absence of causation**, while recommending continued biological
  research. ([iom2004](../../data/sources.bib))
- SV40 DNA has been detected in some human tumors, but detection is not proof
  of causation, and results conflict across studies.

**Honest summary:** real exposure, biologically plausible oncogenic mechanism,
epidemiology does not establish a causal increase in cancer. This is a
legitimate open scientific question, not a settled verdict in either direction.

## 3. SV40 regulatory elements in mRNA COVID-19 vaccines (Presence: Grade A; Risk: Contested)

**What is established:**
- The production plasmid for Comirnaty (Pfizer/BioNTech) contains SV40-derived
  regulatory sequences — **promoter, enhancer, origin of replication (*ori*),
  and polyA signal** — used in plasmid propagation / selectable-marker
  expression. These are DNA *elements*, not the SV40 virus; no SV40 proteins
  are encoded. ([royalCommissionNZ](../../data/sources.bib),
  [fda2023](../../data/sources.bib), [tga2024](../../data/sources.bib))
- Speicher et al. (2025) reported detecting residual plasmid DNA and
  SV40 promoter-enhancer-*ori* sequences in Ontario-sourced Pfizer and Moderna
  vials; SV40 promoter-enhancer-*ori* was detected only in Pfizer vials, and
  2/6 Pfizer lots exceeded the regulatory limit by ~2-fold by their qPCR
  assay. ([speicher2025](../../data/sources.bib))
- Regulators (FDA, TGA) state no SV40 proteins are encoded and residual DNA is
  fragmented by DNase treatment; FDA argues cytosolic fragments are implausibly
  able to reach the nucleus and integrate. ([fda2023](../../data/sources.bib),
  [tga2024](../../data/sources.bib))

**What is contested:**
- **Quantity and methodology.** Achs et al. (2025, *npj Vaccines*) used four
  orthogonal methods on 15 Comirnaty/Spikevax batches and concluded residual
  DNA is short, plasmid-derived, and below approved limits (DNA:RNA mass ratio
  ~1:1000). ([achs2025](../../data/sources.bib)) Speicher et al. and a 2026
  *Oncotarget* critique dispute Achs's fragmentation and amplicon-size
  assumptions. ([speicherCritique2026](../../data/sources.bib))
- **Mechanistic risk hypotheses** (SV40 enhancer nuclear-targeting sequence,
  p53 sequestration, APOBEC/AID recruitment, integration) are discussed in the
  critical literature as *potential* mechanisms, not demonstrated clinical
  harm at vaccine doses. ([speicherCritique2026](../../data/sources.bib))
- **Disclosure gap:** Speicher et al. note the SV40 promoter-enhancer element
  was absent from required disclosures in EMA regulatory documents. That is a
  specific, checkable transparency question worth pursuing.

## 4. Claims we grade F or D (do not amplify without evidence)

| Claim | Grade | Why |
| --- | --- | --- |
| "Current COVID-19 mRNA vaccines contain live SV40 virus" | **F** | No SV40 particles or SV40 proteins are encoded/present; detected sequence is a small plasmid regulatory element ([fda2023](../../data/sources.bib), [tga2024](../../data/sources.bib), [achs2025](../../data/sources.bib)) |
| "SV40 in vaccines is proven to cause 'turbo cancer'" | **F** | No controlled evidence establishes a cancer increase from mRNA vaccination; conflates historical polio exposure with plasmid DNA elements |
| "Drug companies are deliberately poisoning the population with SV40" | **D** | No documented evidence of intentional harm via SV40; documented problems are contamination, assay/disclosure gaps, and regulatory failures that should be investigated through primary records |
| "SV40 contaminated polio vaccine caused a hidden cancer epidemic" | **C** | Real contamination, IOM found evidence inadequate; US cohort data do not support a large effect |

## 5. Legitimate investigations to pursue next

1. **Assay harmonization:** pre-registered, blinded, multi-lab comparison of
   residual DNA quantification (fluorometry vs qPCR vs long-read sequencing)
   using the same reference standards and spike-recovery controls.
2. **Disclosure audit:** compare EMA/FDA product-information documents and
   manufacturing descriptions against reconstructed plasmid maps for
   Comirnaty/Spikevax; document exactly which elements were disclosed.
3. **Limit-legality question:** clarify whether the 10 ng/dose residual DNA
   threshold applies to total DNA, specific fragments, or DNA encapsulated in
   LNPs, and how it is enforced in lot release.
4. **Historical accountability:** reconstruct the 1961 non-recall decision and
   the lot-tracking gap of 1956–1963 from FDA/CDC archives.
5. **Conflict-of-interest mapping:** funding sources of both the critics and
   the defenders of residual-DNA safety, and of the journals publishing them.
