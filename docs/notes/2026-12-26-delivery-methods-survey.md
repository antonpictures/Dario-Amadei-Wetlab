# Delivery Methods Survey — Getting Reprogramming Factors into the Right Cells

**Date:** 2026-12-26
**Scope:** Complete taxonomy of delivery modalities used for reprogramming
and gene therapy, with evidence status and safety trade-offs.
**Boundary:** Scholarly comparison only. No vector construction protocols,
production recipes, or dosing instructions.

## The four constraints that govern every delivery choice

1. **Cargo:** OSK as a polycistron (~4 kb cDNA) fits in AAV (~4.7 kb) with
   little room; OSKM is tighter; mRNA-LNP can deliver several RNAs but needs
   repeated dosing.
2. **Duration:** Rejuvenation likely requires *transient* expression. Persistent
   OSKM caused neoplasms and death in a mouse heart model at 12 days, while
   6 days was beneficial (`ageRev2026`, citing Chen et al. 2021).
3. **Tropism / anatomical access:** Eye and liver are tractable; brain, muscle,
   pancreas, and whole-body systemic delivery remain hard.
4. **Immunogenicity & reversibility:** Pre-existing anti-AAV neutralizing
   antibodies, anti-capsid T cells, innate responses to mRNA/LNP, and the
   ability to stop expression on demand.

## Modality taxonomy

| Modality | Examples | Cargo / duration | Integration | Status for reprogramming |
| --- | --- | --- | --- | --- |
| **AAV (non-integrating viral)** | AAV2 (intravitreal), AAV9 (systemic), AAV-DJ, engineered BBB capsids | ~4.7 kb; months of episomal expression, Tet-On/Tet-Off controllable | Mostly episomal; low-frequency integration possible | **Most clinically advanced**: Lu 2020 vision; ER-100 Phase 1; Macip 2024 systemic mice (`lu2020`, `macip2024`, `lifeBio2026ind`) |
| **Adenovirus (non-integrating viral)** | Ad5-based | Larger cargo; strong transient expression | Non-integrating | Used in non-integrative reprogramming; higher immunogenicity (`trendsMolMed2026`) |
| **Sendai virus (cytoplasmic RNA)** | SeV-OKSM | Cytoplasmic replication; transient, temperature-sensitive clearance | **None** (never enters nucleus) | Standard for clinical-grade iPSC generation ex vivo (`frontiers2026ipsc`, `trendsMolMed2026`) |
| **Lentivirus / retrovirus (integrating)** | Lentiviral vectors, inducible OSKM | ~8–10 kb; durable | **Integrating** — insertional mutagenesis risk | Widely used ex vivo; in vivo endothelial-targeted `Cdh5`-promoter lentivirus lowered blood pressure in old mice (`ageRev2026`, citing Pernomian 2025) |
| **Episomal plasmid / minicircle / piggyBac** | naked plasmid, minicircle DNA, piggyBac transposon | Large cargo; transient (plasmid) or stable (transposon) | Plasmid/minicircle: none; piggyBac: integrating | Non-viral DNA options; lower efficiency in vivo; transposon carries insertion risk (`pharmRev2025`, `trendsMolMed2026`) |
| **Modified mRNA + LNP** | nucleoside-modified OSKM mRNA-LNP | Multi-RNA; hours-to-days, repeat dosing | **None** | Liver-targeted OSKM mRNA-LNP induced transient hepatocyte dedifferentiation and improved regeneration after acetaminophen injury (`cellRepMed2026`); 4-day OSKMLN mRNA in human cells (`agingCell2025jo`) |
| **Recombinant protein / CPP fusion** | OSKM fused to cell-penetrating peptides | Protein; hours | **None** | DNA-free route; poor intracellular uptake and low efficiency (`trendsMolMed2026`, `ijms2026aav`) |
| **Physical delivery** | electroporation/nucleofection, microinjection, hydrodynamic injection, gene gun, sonoporation, magnetofection | DNA/RNA/protein | Depends on cargo | Mainly ex vivo or local; targeted electroporation is emerging (`pharmRev2025`) |
| **Engineered extracellular vesicles / exosomes** | OSK-loaded exosomes | RNA/protein; transient | **None** | Explored for nucleus pulposus and other local applications (`research2026`) |
| **Small-molecule chemical reprogramming** | 7-compound cocktail (VPA, CHIR99021, RepSox, tranylcypromine, forskolin, TTNPB, DZNep); RepSox + tranylcypromine; VPA/Li₂CO₃/LY2157299 | Orally/intraperitoneally dosed; no genetic material | **None** | No nuclear delivery problem at all; tissue specificity, potency and toxicity remain unresolved (`trendsMolMed2026`, `ageRev2026`, `research2026`) |
| **Ex vivo reprogramming + cell therapy** | transient OSKM in autologous cells, then transplantation | Controlled in dish before reintroduction | Tested before infusion | Avoids systemic exposure; enables release testing of cell identity and tumorigenicity (`agingCell2025jo`) |

## Anatomical targeting: what actually works today

| Organ / tissue | Leading routes | Evidence & obstacle |
| --- | --- | --- |
| **Retina / optic nerve** | Intravitreal or subretinal AAV2 | Strongest human translation (ER-100, NCT07290244); local immune privilege and measurable endpoints (`lu2020`, `lifeBio2026interim`) |
| **Liver** | Hepatocyte-targeted mRNA-LNP; AAV8 | LNP OSKM mRNA improved regeneration in mice without overt innate immune activation (`cellRepMed2026`); high-dose AAV liver toxicity is a known risk |
| **Brain / CNS** | Intrathecal, intracerebroventricular, intraparenchymal, intranasal; **FUS-BBBO** (focused ultrasound + microbubbles) opening the BBB; BBB-penetrant AAV capsids (AAV9, engineered variants); receptor-mediated transcytosis (TfR, LRP1, GLUT1) | FUS-BBBO with engineered AAV capsids gave >10-fold improvement in on-target neuronal transduction and reduced peripheral transduction in mice (`natComm2024fus`, `pmc11892011`, `medX2023`); no single capsid/route solves all CNS indications (`cellRepMed2026cns`) |
| **Blood vessels** | IV lentivirus with endothelial-specific `Cdh5` promoter | Reduced blood pressure and senescence in old hypertensive mice (`ageRev2026`, citing Pernomian 2025) |
| **Heart** | AAV / doxycycline-inducible OSKM | *Duration is decisive*: 6 days improved function; 12 days caused neoplasms and death (`ageRev2026`, citing Chen et al. 2021) |
| **Spleen / liver (inflammation)** | Single IV AAV-DJ carrying `Cdkn2a`-OSK | Reduced fibrosis and neutrophil infiltration (`ageRev2026`, citing Sahu et al. 2024) |
| **Pancreas, intestine, lung** | Transgenic cyclic OSKM (dox 2 d on / 5 d off) | Improved injury repair in mice (`ageRev2026` summarizing Ocampo 2016, Kim 2023, Guo 2018) |
| **Whole body / systemic rejuvenation** | Systemic AAV9-OSK or oral small molecules | **Unsolved.** Macip 2024 extended lifespan in 124-week-old mice with systemic AAV9, but tumor risk scales with the number of transduced proliferative cells; no safe whole-body human protocol exists (`macip2024`, `agingCell2025jo`, `regalado2026jun`) |

## Expression-control architectures

- **Tet-On / Tet-Off (doxycycline):** `rtTA` or `tTA` + `TRE3G` promoter; used in `lu2020` and `macip2024` and in ER-100. Bounded exposure is the core safety mechanism. Unresolved in humans: switch immunogenicity (E. coli TetR / HSV VP16), basal leakiness, and doxycycline pharmacology (`regalado2026jan`, `lifeBio2026interim`).
- **Tissue-specific promoters:** e.g. `Cdh5` (endothelium), hepatocyte or neuronal promoters — restrict *where* even if delivery is systemic.
- **Self-limited cargo:** modified mRNA and proteins decay within hours-to-days, giving intrinsic reversibility at the cost of repeat administration.
- **miRNA-based detargeting:** incorporate target sites for miRNAs abundant in off-target tissues to suppress expression there (standard AAV design practice).

## Cross-modal risk matrix

| Risk | Highest concern | Lower concern |
| --- | --- | --- |
| Insertional mutagenesis | Lentivirus, retrovirus, piggyBac | AAV, mRNA, protein, small molecules |
| Tumorigenicity from OSK/OSKM | Prolonged or systemic expression in proliferative tissue | Local, transient, inducible expression in post-mitotic tissue |
| Innate / adaptive immunogenicity | Adenovirus, high-dose systemic AAV, unmodified mRNA/LNP | Local AAV with steroid cover, small molecules |
| Pre-existing immunity | AAV serotypes (anti-capsid nAbs) | Non-viral LNP, small molecules |
| Manufacturing / residual DNA | 293T-produced AAV (SV40T history), plasmid DNA templates | Synthetic mRNA, chemically synthesized molecules |
| Reversibility | Integrating or long-lived episomal vectors | mRNA / protein / small molecules |

## Honest bottom line

The field has **solved local, transient delivery to the eye** well enough for a
Phase 1 trial, and has promising **liver mRNA-LNP** and **CNS FUS-BBBO**
preclinical results. It has **not** solved safe whole-body delivery, durable
expression control in humans, or tumor surveillance. Anyone promising
"immortality in a pill tomorrow" is describing a goal, not a result — and our
claim ledger grades such statements accordingly (`CLM-006`–`CLM-008`,
`CLM-014`).

## Concrete open research projects for this repo

1. **Systematic review + forest plot** of all in-vivo partial reprogramming
   studies, stratified by delivery modality, tissue, induction duration,
   blinding, and tumor incidence.
2. **Duration-safety table**: compile every published "N days on" regimen and
   its adverse-event threshold (e.g. Chen 2021 heart: 6 d vs 12 d).
3. **Immunogenicity comparator**: anti-capsid seroprevalence and T-cell response
   rates by AAV serotype vs LNP vs small molecule.
4. **Delivery-disclosure tracker**: for each clinical gene-therapy IND, record
   capsid, promoter, regulatory elements (including SV40pA), producer cell
   line, and residual-DNA testing disclosed — applying the same standard to
   longevity vectors and vaccines.
5. **In-silico capsid/tropism benchmarking** using public AAV capsid datasets,
   with pre-registered splits and open weights.

## Key reviews for further reading

`trendsMolMed2026`, `agingCell2024paine`, `agingCell2025jo`, `pharmRev2025`,
`ijms2026aav`, `research2026`, `ageRev2026`, `natComm2024fus`, `medX2023`,
`pmc11892011`, `cellRepMed2026cns`.
