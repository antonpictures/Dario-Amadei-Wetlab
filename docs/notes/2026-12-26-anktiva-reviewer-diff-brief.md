# Public Reviewer Diff-Brief — Anktiva Evidence Cluster (2026-12-26)

**Purpose:** a one-page, shareable brief for external reviewers (meta-researchers,
regulatory scientists, clinicians, evidence-synthesis groups). It isolates only
what is uncommon in this repository and lists the six claims that still need
non-sponsor anchors before their recheck date.

**What this is not:** not clinical guidance, not a dosing protocol, and not a
claim that a GitHub repository can validate a drug or change care. It is an
evidence-audit and provenance exercise. PR: https://github.com/antonpictures/Dario-Amadei-Wetlab/pull/4

---

## 1. Only the novel mechanics

The claim *content* is a structured case study; the novel part is the
machinery that keeps the evidence trail honest over time.

| Mechanism | What it does | Where to inspect |
| --- | --- | --- |
| **Typed contradiction edges** | Grade-F/refuted claims use **one-way directed refutation** (false claim → claim that refutes it, e.g. CLM-125 → CLM-121). Two non-F claims in conflict must be **reciprocal** (CLM-116 ↔ CLM-117). The validator rejects dangling, self-referential, or half-edited edges. | `scripts/check_claims.py`; test `test_mutual_contradiction_requires_reverse_edge` |
| **Sponsor-dependency audit** | Classifies sources by provenance tier (regulator, registry, independent press, third-party tracker, sponsor) and prints which claims rely **only** on sponsor or sponsor-linked material. Current result: 6 of 21 Anktiva claims are sponsor-only. | `scripts/report.py` (`SOURCE_TIERS`, `_source_tier_audit`) |
| **Time-bounded verification** | `as_of` records when the sources were last checked; `recheck_by` sets a re-verification deadline. All Track E claims and all `ctgov*` registry claims must carry both. `--strict` turns a lapsed recheck into a failing signal. | `scripts/check_claims.py`, `scripts/check_staleness.py`, tests `test_track_e_claims_carry_verification_window`, `test_registry_claims_have_verification_timestamp` |

Supporting invariants: dates cannot run backwards (`recheck_by >= as_of`),
contradiction targets must exist, every source key must resolve in
`data/sources.bib`, and grade-F claims must be `refuted`. CI runs the
validator, report, and 10 tests on each PR.

## 2. The six sponsor-only claims (independent anchors wanted)

These claims currently cite only ImmunityBio materials (company release or
10-K, the manufacturer's KSA HCP page, or company-linked conference abstracts).
None is classified as false; the issue is **provenance independence**.

| Claim | Claim in one line | Current sponsor-linked source(s) | Independent anchor sought | Recheck by |
| --- | --- | --- | --- | --- |
| **CLM-111** | QUILT-3.055 phase 2b (n=86): mOS 14.1 mo (95% CI 11.7–17.4); 57% / 34% alive at 12 / 18 mo. | JTO 2024 abstract OA06.05; ImmunityBio WCLC 2024 release. | Full peer-reviewed QUILT-3.055 report; SFDA assessment report; registry results. | 2027-03-26 |
| **CLM-112** | QUILT-3.055 AE profile: injection-site 91%, fatigue 53%, chills 42%; grade ≥3 41%; 13% discontinued. | JTO 2024 abstract only. | Full publication or regulatory safety table; direct SFDA SmPC PDF (label tabulates NAI-related AEs, n=147). | 2027-03-26 |
| **CLM-113** | KSA SmPC Table 3: on-treatment ALC ≥1000 (N=61) vs <1000 (N=18), mOS 16.2 vs 11.8 mo; HR 0.52 (0.28–0.97), p=0.0369. | Manufacturer KSA HCP page quoting SmPC. | Direct SFDA SmPC PDF or assessment report to confirm numbers and wording; independent statistical appraisal of on-treatment responder bias. | 2027-03-26 |
| **CLM-114** | ALC ≥1200 and sustained >1500 (N=44): 21.1 vs 11.5 mo; HR 0.33, p=0.0009; company labels it exploratory post hoc, not in label, no multiplicity adjustment. | Manufacturer KSA HCP page. | WCLC 2024 poster/presentation or primary analysis; direct SFDA/SmPC; independent multiplicity and selection-bias review. | 2027-03-26 |
| **CLM-115** | Company compares QUILT-3.055 ~14 mo mOS with historical 6.1 and 7.5 mo comparators. | ImmunityBio 10-K, KSA HCP page, JTO abstract. | Independent methodological review; verify comparator citations (Freeman 2020; Brueckl 2021); external benchmark analysis. | 2027-03-26 |
| **CLM-117** | 2026 ASCO abstract exploratory analysis: Cohort A N=63 ALC p=0.0065; TPS ≥50% N=45 PFS 7.0 vs 2.2 mo (HR 0.40, 0.17–0.94); pooled cohorts N=36 OS 34.7 vs 20.2 mo (HR 0.38, 0.15–0.98). | ASCO 2026 abstract (sponsor-funded) only. | Full publication; ClinicalTrials.gov results; reconcile "ongoing" language with terminated registry status; protocol/SAP for subgroup and multiplicity rules. | 2027-03-26 |

## 3. Already anchored to official documents

- **FDA warning letter (2026-03-13)** — primary regulator document underlying
  CLM-120, 121, 124 and the refuted promotional claims CLM-125–127.
- **FDA approvals and label/review** — 2024 NMIBC approval and 2026
  papillary-only expansion (CLM-108, 109, 122, 123).
- **SFDA notice (2026-01-16)** — confirms the Saudi bladder and conditional
  lung approvals (CLM-107, and corroborates CLM-110 alongside the KSA label).
- **ClinicalTrials.gov** — registry snapshots for QUILT-2.023 (CLM-116) and
  ResQ201A (CLM-118).
- **Reuters (2023-05-11)** — independent press corroboration of the 2023
  manufacturing/CMC complete response letter (CLM-122).

## 4. Open discrepancy and verification queue

| Priority | Question | Owner / deadline |
| --- | --- | --- |
| **P0** | Can anyone supply a direct SFDA SmPC PDF or assessment report for the January 2026 Anktiva NSCLC approval? Current quotes come via the manufacturer's KSA HCP page. | Recheck 2027-01-31 (`CLM-110`) |
| **P0** | Reconcile CLM-116 (registry: **Terminated**, 102 enrolled, no results posted) with CLM-117 (June 2026 ASCO abstract: calls trial "ongoing", reports exploratory data from 98 subjects). | Recheck 2027-01-31 |
| **P1** | Is there a full peer-reviewed QUILT-3.055 publication with survival and safety tables? | Recheck 2027-03-26 (`CLM-111`, `CLM-112`) |
| **P1** | Has QUILT-2.023 posted results, a protocol/SAP, or an explanation for the status conflict? | Recheck 2027-01-31 |
| **P1** | Any independent replication, statistical critique, or regulatory review of the ALC-surrogate and historical-control comparisons? | Recheck 2027-03-26 (`CLM-113`–`CLM-115`) |

## 5. How to challenge or contribute

1. Pick a claim ID (e.g. CLM-113) and point to a dated, accessible primary
   artifact that supports, strengthens, or refutes it.
2. Open an issue or PR against this repository. State the evidence grade you
   propose (A–F) and a falsifier. For track E, include `as_of` and `recheck_by`.
3. Run locally:
   ```sh
   python3 scripts/check_claims.py
   python3 scripts/report.py
   python3 scripts/check_staleness.py
   python3 -m unittest discover -s tests -v
   ```
4. Disagreements about `SOURCE_TIERS` are welcome too: if a source belongs in a
   different tier, say why; tier is provenance, not claim grade.

**Boundary:** no clinical advice, no dosing, no contact or harassment of
individuals. The public documents and claim IDs are the interface.
