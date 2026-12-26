# Dirt Mining — "Please Don't Die In The Next 5 Years" (There's An AI For That, 2026-08-24)

**Source tier:** S6 video + description + comments (1.38M views). The video's
description links genuine primary sources; the narration and comments mix
accurate reporting with overstatement. Used as a **lead generator**, graded
only against primary literature.
**Credit where due:** the narration explicitly states *"nobody has added a
single day to a human life yet"* and devotes 5 minutes to failures
(resveratrol, NAD boosters, Unity's senolytic flop, epigenetic clock limits).
That is unusually honest for this genre and aligns with `CLM-008`, `CLM-010`,
`CLM-014`. Our job is to check the remaining claims.

## Nugget ledger

| # | Video claim (~time) | Grade | Verification / nugget |
| --- | --- | --- | --- |
| 1 | 2020 Harvard/OSK restored sight in blind mice; "telling cells to act young" (0:24) | **A** | `lu2020` (already in ledger, `CLM-002`). |
| 2 | "Last year [2025] an AI built by OpenAI redesigned two of the [reprogramming] genes and made them work dramatically better in weeks" (1:04) | **C** | `openaiRetro2025`: GPT-4b micro redesigned SOX2/KLF4 → **>50-fold higher expression of stem-cell reprogramming markers in vitro**, replicated across donors/cell types/delivery methods by the companies. MIT Technology Review called the measures preliminary; **no peer-reviewed publication located as of 2026-12**. Company blog = S5. |
| 3 | Evo (Arc Institute) designed a functional gene editor unknown in nature, working on the 11th attempt (3:47–4:14) | **A** | `evo2024` (*Science*, 2024-11-15): **EvoCas9-1**, ~73% sequence identity to SpCas9, comparable in vitro activity, validated after 11 designs. Note it is a *novel Cas9 variant*, not an entirely new class of editor; Evo could not predict mutation effects on human proteins. |
| 4 | "$3B Altos Labs", "$180M OpenAI→Retro", "~$8.5B into aging companies in 2024" (4:40–5:19) | **B/C** | Funding figures plausible and consistent with reporting, but require primary Crunchbase/SEC/press verification before grading A. Note naming error: **Altos Labs** (video ASR "Altus Labs"). |
| 5 | Insilico Medicine AI-discovered target + AI-designed drug showed a signal in 71 IPF patients (*Nature Medicine* 2025) (7:03–7:44) | **A (trial) / B (interpretation)** | `rentosertib2025`: **rentosertib (ISM001-055)**, TNIK inhibitor, 71 patients, 12 wk, 60 mg QD FVC **+98.4 mL** vs placebo **−20.3 mL**; primary endpoint was **safety**, QoL inconclusive, all 22 sites in China, larger trials needed. Correctly described as a signal, not a cure. |
| 6 | "Late 2023 regulators approved CASGAV [Casgevy] for sickle cell disease" (7:55) | **A** | Exagamglogene autotemcel (Casgevy), CRISPR-based, UK MHRA Nov 2023 / FDA Dec 2023. ASR mangled the name. |
| 7 | "Towana Looney received a 10-edited pig kidney in Nov 2024, lived 130 days; all recipients eventually failed" (8:20–8:44) | **B** | Consistent with NYU Langone reporting (`nyulangone2026`); requires primary case report for grade A. Honest about failure. |
| 8 | "ER-100 first partial reprogramming therapy put into a human in June 2026" (8:53) | **A** | `lifeBio2026firstdose` (2026-06-09, NCT07290244). Consistent with `CLM-003`–`CLM-005`. |
| 9 | "Resveratrol... proven to not work; supplement industry still selling it" (9:58–10:25) | **C / F** | The **yeast SIRT1 lifespan claim** (`howitz2003`) failed replication in independent labs (`kaeberlein2005`) — grade **C/B** for that specific claim. Blanket **"proven to not work"** for all resveratrol biology in humans is **F**: human trials of metabolic endpoints are limited/mixed, not uniformly null. Another example of overstating a negative. |
| 10 | "NAD boosters: real biology, small or mixed human trials" (10:25–10:39) | **B** | Matches our `CLM-047`/`CLM-048` (NAD⁺ rises B; broad health benefit C/D). Accurate. |
| 11 | "Unity Biotechnology's senolytic failed; no better than placebo" (10:39–11:12) | **A** | `unity2020` / `unity2021`: UBX0101, **183 patients**, Phase 2 knee osteoarthritis, WOMAC-A p = 0.52 / 0.81 / 0.99 vs placebo; program dropped, shares fell 55%. First-class negative result — add to ledger. |
| 12 | "Mayo AI-ECG detects hidden atrial fibrillation years ahead" (12:39–13:07) and "MASAI >100,000 women, AI caught way more cancers, fewer interval cancers" (13:14–13:39) | **A (ECG) / C (MASAI framing)** | `mayo2019` (*Lancet*): retrospective AI-ECG flagged occult AF, validated in later prospective work. `masai2023` (*Lancet Oncology*): the **2023 prespecified clinical safety analysis (~80,000 women)** found **similar cancer detection rate** and lower reading workload — *not* "way more cancers." Later follow-up reports (2025) found more interval cancers detected and fewer screen-interval cancers; **no demonstrated mortality reduction** in the first analysis. Another concrete video overstatement. |
| 13 | "2016 Nature team argued a hard limit ~115; others pushed back; nobody has settled this" (15:20–15:47) | **C (contested, methodology criticized)** | `dong2016` was met with multiple 2017 *Nature* Breakthroughs of Concern (`brown2017`, `newman2017`): data-driven 1995 split, regressions on **n = 21 and n = 12**, **log(0) vs log(1)** error, and the plateau driven almost entirely by **Jeanne Calment's single 122-year point**. "Nobody has settled this" understates how weak the 115-year claim is. |
| 14 | **"In January of this year [2026], regulators cleared [Isomorphic's] first drug for human testing, a cancer drug drawn by AI" (17:39–17:47)** | **D / F** | **Concrete factual catch.** Reuters (2026-01-20) reported Hassabis **delayed** Isomorphic's first clinical trials from end-2025 to **end-2026**; Nov 2026 reporting says programs remain **preclinical** with **no trial registration and no dosed patient** (`reuters2026`, `lifeSciDaily2026`). Some low-quality aggregators claim an "FDA clearance for ISM8969 on 2026-01-28" but no company, FDA, or ClinicalTrials.gov confirmation exists. Do not repeat this claim. |
| 15 | "AI-designed drugs are being put into patients right now in trials all around the world" (17:55) | **B** | True for **Insilico's rentosertib** and other AI-assisted molecules in China/US, but not for Isomorphic Labs specifically. |

## Where the video's own framing is right

- **"Almost everything happened in mice... the mouse-to-human gap is where most of this field is going to die."** Supported by Unity's failure, SL-100's unpublished state, and ER-100's n=3 Day 56 safety readout.
- **"Biological age blood tests predict mortality well, but nobody has proven improving the score adds a year of life."** Exactly `CLM-010`: clocks are a mirror, not a lever.
- **"None of these actually extended anyone's life. Yet."** Consistent with our entire ledger.

## Comment-section dirt (S6, scam/hype filter)

| Comment | Grade | Why |
| --- | --- | --- |
| "Most experts predict longevity escape velocity by 2035–2055... majority of people reading this will live indefinitely" (426 likes, 100 replies) | **D** | No validated predictive model supports a dated LEV arrival; extrapolation of 20th-century life-expectancy gains confuses *period life expectancy* with *maximum lifespan*. Especially notable next to the video's own "115 ceiling" segment. |
| Pinned comment funneling to a separate "AI invented a medicine that worked on a woman's cancer" video | **D** | Engagement bait / affiliate-style content funnel; a single anecdote is not clinical evidence. Verify any such claim via registry or publication before believing it. |
| "Biggest cause of death in 2126: running out of life extension therapy subscription" (2.3K likes) | **F (as a factual prediction)** | Comedy, but reflects a real monetisation fear: if rejuvenation becomes a paid recurring therapy, access inequality becomes a political question worth studying openly. |

## Pattern: honest science communication still drifts

This video is *better* than the StarTalk and BBC material — it cites primary
sources and foregrounds failures — yet it still slipped on **three specific
overclaims** (Isomorphic's January 2026 "clearance," resveratrol "proven to not
work," and MASAI "caught way more cancers" in the 2023 safety analysis) and
**one understatement** (the weakness of Dong et al.'s 115-year ceiling). That
is precisely why our workflow is: mine the dirt → locate the primary record →
grade atomically → record the falsifier.

## Sources

`lu2020`, `openaiRetro2025`, `regalado2025gpt4b`, `evo2024`, `rentosertib2025`,
`casgevy2023`, `unity2020`, `unity2021`, `howitz2003`, `kaeberlein2005`,
`mayo2019`, `masai2023`, `dong2016`, `brown2017`, `newman2017`, `reuters2026`,
`lifeSciDaily2026`, `lifeBio2026firstdose`, `aiVideo2026`.
