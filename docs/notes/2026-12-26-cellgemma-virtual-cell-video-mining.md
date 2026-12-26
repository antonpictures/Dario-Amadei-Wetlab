# Dirt Mining — "An AI Found Cancer's Weak Spot" (Robert Lufkin MD, 2026-12-15)

**Source tier:** S6 video transcript + description (67,048 views, 621 likes
at capture; 12 chapters). Used as a **lead generator**; every substantive
claim is checked against primary sources dated 2025–2026. **Track E
(translational & regulatory evidence)**; all results here are **preclinical /
in vitro / computational**, not clinical efficacy or safety evidence.

**Boundary:** no medical advice, no dosing, no patient-care recommendations.
CellGemma's own model card says it is research-only and not for clinical
diagnosis, patient care, or medical decision-making.

---

## Bottom line

1. **The core science is real but preliminary.** CellGemma is an open
   (Apache 2.0) model built on Gemma 4 E4B (8B total, 4.5B effective
   parameters), trained on more than 564 million single-cell profiles and
   fine-tuned across 10 perturbation datasets. The report is a
   **preprint/technical report, not peer-reviewed**, with benchmarks run by
   the authors (CLM-128, CLM-133).
2. **The benchmark headline is narrower than it sounds.** On the authors'
   metric (normalized recovery of Pearson delta across 32 held-out settings),
   CellGemma scored **48.9%** vs **32.7%** for a mean-shift baseline and
   **30.8%** for TxPert; all seven published learned/foundation models
   averaged below the baseline. That is real progress against a strong
   baseline, **not** "49% accuracy" and not clinical benefit (CLM-129).
3. **The lab result is a cell-line proof of concept.** Virtual screens of
   19,880 genes and 15,000 compounds nominated five drugs; three raised
   surface GPNMB in at least one of three thyroid carcinoma lines
   (B-CPAP, IHH-4, TPC-1), and NVP-BHG712 enhanced GPNMB CAR T-cell killing
   in B-CPAP and IHH-4 but **not** TPC-1 (CLM-130, CLM-131). No animal or
   human data; normal-tissue effects untested (CLM-134).
4. **One concrete video imprecision:** the narration says pre-treated cells
   were "wiped out within 48 hours." The 48 hours is the **drug pretreatment
   duration**, not the killing timecourse; the preprint describes 48-hour
   pretreatment, washout, CAR T addition and live imaging over 72 hours
   (CLM-132).
5. **The honest caveats in the video mostly match the record**: dish not
   body, preprint not peer-reviewed, effects vary by cell line, model card
   bars clinical use. That is better than most hype videos.
6. **Isomorphic Labs funding:** $5 billion Series C announced 2026-11-17,
   but still no announced first clinical trial date or drug dosed in humans
   as of mid-December 2026; earlier end-2025/end-2026 trial targets slipped
   (CLM-138). This corrects the false "January 2026 clearance" claim from the
   earlier AI-longevity video (`CLM-062`).

---

## Nugget ledger

| # | Video claim (~chapter) | Grade / status | Verification and notes |
| --- | --- | --- | --- |
| 1 | Google ran over a million virtual experiments on cancer cells without touching a cell; model picked drugs, then lab tested (Ch. 1) | **C / preliminary** | `cellgemmaReport2026`, `cellgemmaBlog2026`. Virtual screens: 19,880 genes × 15,000 compounds across three thyroid carcinoma lines, >1 million predicted profiles. These are **predictions/simulations**, not physical experiments; actual testing was 5 compounds in cell lines. (CLM-130) |
| 2 | CellGemma learned from 564M+ cell states; small enough for one workstation GPU; free and open (Ch. 3) | **C / preliminary** | `cellgemmaReport2026`, `cellgemmaBlog2026`, `cellgemmaModelCard2026`. >564 million single-cell profiles/500B tokens; Gemma 4 E4B 8B total / 4.5B effective; Apache 2.0; Google says single modern workstation GPU. (CLM-128) |
| 3 | Thyroid cancer cells hide GPNMB; model screens ~20,000 genes and 15,000 drugs; several raised target; pretreated cells cleared by CAR T; without drug couldn't clear (Ch. 4) | **C / preliminary** | `cellgemmaReport2026`, `cellgemmaBlog2026`. 5 compounds tested; 3 raised surface GPNMB in ≥1 line (NVP-BHG712 all 3; marimastat, DMH-1 B-CPAP only; tesaglitazar, TGX-221 none). NVP-BHG712 enhanced CAR T killing in B-CPAP and IHH-4; TPC-1 stayed refractory despite antigen increase. In vitro only. (CLM-130, CLM-131, CLM-134) |
| 4 | "CART cells wiped them out within 48 hours" (Ch. 4) | **C / preliminary — timing catch** | 48 h = drug pretreatment, then washout and CAR T co-culture with 72 h live imaging; preprint captions report tumor area ~49 h after CAR T addition. Company blog says "eliminated"; preprint captions do not use that word. (CLM-132) |
| 5 | Earlier Google/Yale model predicted silmitasertib + low-dose interferon would make tumors more visible; lab raised signal ~50% (Ch. 5) | **C / preliminary** | `c2sScaleBlog2025`, `c2sScalePaper2025`. C2S-Scale 27B (2025), human neuroendocrine cell models unseen in training; combination gave roughly 50% increase in antigen presentation in vitro; silmitasertib alone had no effect. (CLM-135) |
| 6 | All seven published AI models scored below average; CellGemma beat average in all 32 tests; ~49% vs ~33% (Ch. 8) | **C / preliminary** | `cellgemmaReport2026`. 48.9% vs 32.7% mean-shift vs 30.8% TxPert; all seven learned models averaged below mean shift; CellGemma 32/32. Self-reported benchmark on one normalized metric; some margins small; Rhaister summary baseline beats mean shift on a subset. (CLM-129) |
| 7 | 2026 Arc Virtual Cell Challenge: winner used best data/statistical method built on real experiments; score 44% of way from mean to replicate; Arc says long way to go (Ch. 9) | **B / verified** | `arcVirtualCell2026`. Winner BioInsight AI Lab (Illumina) CellularAI = 0.4399; scale 0 = cell-context mean, 1 = independent replicate; 300 CRISPRi knockdowns, 3 held-out lines; 44% coverage **not accuracy**; runner-up FlowState 0.3348, Xaira X-team 0.3263. Winner was a statistical-transfer pipeline, not an end-to-end large model. (CLM-136, CLM-137) |
| 8 | Isomorphic Labs raised $5B and hasn't put a single drug into a human; target slipped from end-2025 to end-2026 (Ch. 7) | **B / verified** | `isomorphicSeriesC2026`, `techcrunchIsomorphic2026`, `reuters2026`, `lifeSciDaily2026`. $5B Series C 2026-11-17 (after $2.1B May 2026); no trial start date announced and no dosed patient as of mid-Dec 2026; Hassabis declined new timeline in Nov 2026. (CLM-138; extends `CLM-062`) |
| 9 | Dish is not a body; preprint not peer reviewed; model card research only; healthy-cell effects untested; effects varied by cell line (Ch. 10) | **B / verified (caveats)** | `cellgemmaReport2026`, `cellgemmaModelCard2026`, `lufkinCellGemma2026`. All experiments in cultured cancer cell lines; no animals/patients; model card: not for clinical use, predictions require independent laboratory validation. (CLM-133, CLM-134, CLM-139) |

---

## Overstatement / precision catches

1. **"Within 48 hours" is the wrong clock.** The 48 h belongs to the drug
   pretreatment; the preprint's killing assay uses a 48 h pretreatment, a
   washout, CAR T co-culture, and live-cell imaging over 72 h (CLM-132).
   The video's own description compresses this to "cleared in 48 hours."
2. **"Google ran a million experiments"** is a simulation count (virtual
   perturbation profiles), not a million wet-lab experiments. Only five
   compounds were prospectively tested; the rest were computational
   predictions (CLM-130).
3. **"49%" is not accuracy or response rate.** It is normalized recovery of
   differential-expression correlation against the population-average
   baseline, self-reported by the authors in a non-peer-reviewed preprint
   (CLM-129, CLM-133). Keep it as a *model benchmark*, never as clinical
   efficacy.
4. **"Wiped out"** is the company blog's wording; the preprint captions
   report tumor-area ratios and show TPC-1 remained refractory. Use the
   preprint numbers (CLM-131, CLM-132).
5. **The video's honest caveats are accurate** (dish ≠ body, preprint,
   cell-line variation, model card bars clinical use), so the main errors
   are timing compression and simulation vs. experiment framing, not
   fabricated results.

---

## Persistent scientific boundary

- All CellGemma, C2S-Scale, Arc Virtual Cell Challenge and Isomorphic claims
  are **non-clinical Track E** claims. None is graded as clinical efficacy or
  safety.
- **In vitro / preprint signal ≠ clinical or regulatory proof.**
  CellGemma's model card explicitly says research-only and not for clinical
  decision-making (CLM-139). The earlier C2S-Scale and current CellGemma
  results are hypothesis-generating leads for laboratory validation, not
  treatments or cures.
- **Isomorphic Labs funding** is not evidence of clinical efficacy; the
  company still has no disclosed first-in-human trial date as of mid-Dec 2026
  (CLM-138).

---

## Research leads and follow-up checks

1. **Independent replication of CellGemma's benchmarks** on the 32 settings
   with a pre-registered protocol; include mean-shift and summary-statistic
   baselines (Rhaister) and report confidence intervals (grade C → B would
   require outside replication).
2. **Generalization beyond cell lines:** test prioritized compounds in
   primary human thyroid cells, 3D organoids, and animal models; include
   normal-tissue GPNMB counter-screens. Follow-up phenotype: NVP-BHG712's
   EPHA2 vs off-target mechanism; DMH-1 BMP–SMAD route; why TPC-1 remains
   refractory despite antigen increase.
3. **Prospective validation registry:** log virtual-cell predictions before
   wet-lab tests (e.g., number needed to test, hit rate, effect sizes) so
   future claims can be graded prospectively rather than after the fact.
4. **Watch two dates:** Isomorphic Labs first-in-human trial announcement
   (recheck by 2027-01-31; CLM-138); CellGemma peer-reviewed publication or
   independent evaluation (recheck by 2027-03-26; CLM-129, CLM-133).
5. **Methodology rule for this repo:** any computational-biology claim must
   state (a) what baseline was beaten, (b) whether the evaluation was
   self-run, (c) whether validation was in vitro / animal / human, and (d)
   the exact date the model/data were accessed.

---

## Sources

`lufkinCellGemma2026`, `cellgemmaReport2026`, `cellgemmaBlog2026`,
`cellgemmaModelCard2026`, `arcVirtualCell2026`, `arcVirtualCellX2026`,
`c2sScaleBlog2025`, `c2sScalePaper2025`, `isomorphicSeriesC2026`,
`techcrunchIsomorphic2026`, `reuters2026`, `lifeSciDaily2026`.
