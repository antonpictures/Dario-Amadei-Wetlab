/* Amadei Evidence Presenter — read-only, deterministic UI over the claim ledger.
   No external dependencies. All answers and highlights come from bridge.py. */
(() => {
  "use strict";

  const TRACK_ORDER = ["A", "B", "C", "D", "E"];
  const TRACK_LABEL = {
    A: "A · reprogramming",
    B: "B · delivery",
    C: "C · safety",
    D: "D · integrity",
    E: "E · translational",
  };
  const TRACK_COLOR = {
    A: "#29b6a6",
    B: "#69c779",
    C: "#f2b84b",
    D: "#ef6f6c",
    E: "#9b8cff",
  };
  const FACE_NAMES = [
    "neutral", "open", "smileClosed", "smileBig", "surprise",
    "blink", "curious", "concerned", "playful", "tired",
  ];
  const FACE_INDEX = Object.fromEntries(FACE_NAMES.map((name, i) => [name, i]));
  const CLUSTERS = {
    all: { label: "All", test: () => true },
    anktiva: { label: "Anktiva", test: (n) => n >= 107 && n <= 127 },
    cellgemma: { label: "CellGemma", test: (n) => n >= 128 && n <= 139 },
    lanmaoa: { label: "Lanmaoa", test: (n) => n >= 84 && n <= 106 },
  };
  const SUGGESTIONS = [
    { label: "Flip CLM-116?", q: "What would flip CLM-116?" },
    { label: "SFDA SmPC?", q: "Where is the direct SFDA SmPC for CLM-110?" },
    { label: "QUILT-3.055 tables", q: "Show QUILT-3.055 tables" },
    { label: "ALC critique", q: "Critique the ALC surrogate for CLM-113" },
    { label: "Sponsor-only claims", q: "Which claims are sponsor-only?" },
    { label: "CellGemma benchmark", q: "Explain the CellGemma benchmark" },
    { label: "Open questions", q: "Show open questions / missing anchors" },
  ];
  const state = {
    data: null,
    claims: [],
    byId: {},
    sourceTiers: {},
    filters: { track: "all", cluster: "all", q: "" },
    selected: null,
    highlights: new Set(),
    sceneTargets: [],
    response: null,
    voiceOn: true,
    speaking: false,
    baseExpression: "curious",
    timers: [],
    today: null,
    mode: "bridge",
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  function claimNumber(claim) {
    const m = /^CLM-(\d+)$/.exec(claim.id || "");
    return m ? parseInt(m[1], 10) : -1;
  }

  function wrapText(text, maxChars = 92) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";
    for (const word of words) {
      if (!current) current = word;
      else if ((current + " " + word).length <= maxChars) current += " " + word;
      else { lines.push(current); current = word; }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  }

  function filteredClaims() {
    const q = state.filters.q.toLowerCase();
    const cluster = CLUSTERS[state.filters.cluster] || CLUSTERS.all;
    return state.claims.filter((c) => {
      if (state.filters.track !== "all" && c.track !== state.filters.track) return false;
      if (!cluster.test(claimNumber(c))) return false;
      if (!q) return true;
      const hay = [c.id, c.claim, c.notes || "", c.track, c.grade, c.status, (c.sources || []).join(" ")].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  function ensureVisible(id) {
    if (!id || !state.byId[id]) return;
    const visible = new Set(filteredClaims().map((c) => c.id));
    if (visible.has(id)) return;
    state.filters.track = "all";
    state.filters.cluster = "all";
    state.filters.q = "";
    $("#searchInput").value = "";
  }

  /* ---------------- SVG scenes ---------------- */

  function sceneAnktiva() {
    return `
<svg viewBox="0 0 960 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anktiva regulatory and trial evidence scene">
  <g font-family="Inter, Arial, sans-serif" fill="#dce9f4">
    <g class="hit" data-target="fda fda-not-lung">
      <rect x="24" y="24" width="300" height="116" rx="12" fill="#101f2e" stroke="#2f5a7a" stroke-width="1.2"/>
      <text x="38" y="45" font-size="13" font-weight="800" fill="#8bc8ff">US FDA · bladder-only</text>
      <text x="38" y="64" font-size="11">2024: NMIBC CIS ± papillary + BCG</text>
      <text x="38" y="81" font-size="11">2026: expanded to papillary-only NMIBC</text>
      <text x="38" y="98" font-size="11" fill="#ffc2c2">NOT approved: NSCLC · all cancers · prevention</text>
      <text x="38" y="118" font-size="10.5" fill="#8fa2b8">US label: intravesical only</text>
    </g>
    <text x="480" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#f2b84b">regulatory divergence</text>
    <text x="480" y="78" text-anchor="middle" font-size="10.5" fill="#8fa2b8">different evidence basis</text>
    <g class="hit" data-target="sfda">
      <rect x="636" y="24" width="300" height="116" rx="12" fill="#102a26" stroke="#2b776d" stroke-width="1.2"/>
      <text x="650" y="45" font-size="13" font-weight="800" fill="#7ff3e6">Saudi SFDA · Jan 2026</text>
      <text x="650" y="64" font-size="11">NMIBC CIS + BCG approved</text>
      <text x="650" y="81" font-size="11">NSCLC: conditional/accelerated approval</text>
      <text x="650" y="98" font-size="11">Anktiva + checkpoint inhibitor (SC)</text>
      <text x="650" y="118" font-size="10.5" fill="#9ab3c8">first NSCLC approval globally</text>
    </g>

    <g class="hit" data-target="quilt3032">
      <rect x="24" y="154" width="220" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="36" y="175" font-size="12" font-weight="800">QUILT-3.032 · single-arm n=77</text>
      <text x="36" y="194" font-size="10.5">Complete response 62% (95% CI 51–73)</text>
      <text x="36" y="211" font-size="10.5">DOR ≥12 mo 58% · ≥24 mo 40%</text>
      <text x="36" y="228" font-size="10.5" fill="#ffd78a">no comparator; single-arm DFS uninterpretable</text>
      <text x="36" y="249" font-size="10" fill="#8fa2b8">papillary component resected → only CIS observed</text>
    </g>

    <g class="hit" data-target="quilt3055 os-bars historical-bars safety">
      <rect x="256" y="154" width="232" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="268" y="175" font-size="12" font-weight="800">QUILT-3.055 · single-arm n=86</text>
      <text x="268" y="193" font-size="10.5">mOS 14.1 mo (95% CI 11.7–17.4)</text>
      <text x="268" y="210" font-size="10.5">historical controls: 6.1 / 7.5 mo*</text>
      <text x="268" y="227" font-size="10.5">ALC ≥1000: 16.2 vs 11.8 mo (HR 0.52)*</text>
      <text x="268" y="244" font-size="10" fill="#ffd78a">*not randomized; association ≠ causation</text>
      <text x="268" y="261" font-size="9.5" fill="#8fa2b8">AE: inj-site 91% · fatigue 53% · chills 42%</text>
    </g>

    <g class="hit" data-target="ksa-label alc-bar alc-exploratory">
      <rect x="500" y="154" width="194" height="118" rx="12" fill="#102a26" stroke="#2b776d" stroke-width="1.2"/>
      <text x="512" y="174" font-size="11.5" font-weight="800" fill="#7ff3e6">KSA label · ALC surrogate</text>
      <rect x="512" y="188" width="70" height="11" rx="3" fill="#3dd6c6"/>
      <text x="588" y="198" font-size="9.5" fill="#dce9f4">≥1000: 16.2 mo (N=61)</text>
      <rect x="512" y="206" width="51" height="11" rx="3" fill="#5f8299"/>
      <text x="588" y="216" font-size="9.5" fill="#dce9f4">&lt;1000: 11.8 mo (N=18)</text>
      <text x="512" y="237" font-size="9.3" fill="#ffd78a">post hoc ≥1200: 21.1 vs 11.5 mo</text>
      <text x="512" y="251" font-size="9.3" fill="#ffd78a">HR 0.33 · no multiplicity control</text>
      <text x="512" y="264" font-size="9" fill="#8fa2b8">not in label; baseline ALC limit exists</text>
    </g>

    <g class="hit" data-target="warning promo single-arm form2253">
      <rect x="706" y="154" width="230" height="118" rx="12" fill="#2a1c22" stroke="#6c3a46" stroke-width="1.2"/>
      <text x="718" y="174" font-size="11.5" font-weight="800" fill="#ffc2c2">FDA warning letter · 2026-03-13</text>
      <text x="718" y="192" font-size="10">TV ad + podcast: false/misleading</text>
      <text x="718" y="208" font-size="10">misbranded Anktiva; not a vaccine</text>
      <text x="718" y="224" font-size="10">not all cancers · not prevention</text>
      <g class="hit" data-target="promo-vaccine"><rect x="718" y="235" width="62" height="18" rx="9" fill="#3b2028" stroke="#8d4a59"/><text x="749" y="248" text-anchor="middle" font-size="9" fill="#ffc2c2">vaccine ✗</text></g>
      <g class="hit" data-target="promo-allcancers"><rect x="785" y="235" width="69" height="18" rx="9" fill="#3b2028" stroke="#8d4a59"/><text x="819" y="248" text-anchor="middle" font-size="9" fill="#ffc2c2">all cancers ✗</text></g>
      <g class="hit" data-target="promo-prevention"><rect x="859" y="235" width="67" height="18" rx="9" fill="#3b2028" stroke="#8d4a59"/><text x="892" y="248" text-anchor="middle" font-size="9" fill="#ffc2c2">prevention ✗</text></g>
      <text x="718" y="266" font-size="8.5" fill="#8fa2b8">earlier untitled letters: 2025-09-09, 2026-01-07</text>
    </g>

    <g class="hit" data-target="quilt2023 term-status ongoing-status conflict">
      <rect x="24" y="286" width="300" height="118" rx="12" fill="#241d12" stroke="#8d6a2b" stroke-width="1.4"/>
      <text x="36" y="307" font-size="12" font-weight="800" fill="#ffd78a">QUILT-2.023 · randomized 1L · CONFLICT</text>
      <text x="36" y="326" font-size="10.5" fill="#ffc2c2">Registry: TERMINATED · n=102 · no results</text>
      <text x="36" y="343" font-size="10.5" fill="#9beab0">ASCO 2026 abstract: “ongoing” · n=98</text>
      <text x="36" y="361" font-size="10">PFS 7.0 vs 2.2 mo in TPS ≥50% (N=45)</text>
      <text x="36" y="378" font-size="10" fill="#ffd78a">recheck CLM-116 ↔ CLM-117 by 2027-01-31</text>
    </g>

    <g class="hit" data-target="resq resq-mismatch">
      <rect x="336" y="286" width="214" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="348" y="307" font-size="11.5" font-weight="800">ResQ201A · NCT06745908</text>
      <text x="348" y="326" font-size="10">Anktiva + tislelizumab + docetaxel</text>
      <text x="348" y="342" font-size="10">vs docetaxel monotherapy</text>
      <text x="348" y="359" font-size="10">OS primary · est. completion 2028</text>
      <text x="348" y="379" font-size="9.5" fill="#ffd78a">not a direct test of KSA chemo-free regimen</text>
    </g>

    <g class="hit" data-target="crl">
      <rect x="562" y="286" width="168" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="574" y="307" font-size="11.5" font-weight="800">2023 FDA CRL</text>
      <text x="574" y="326" font-size="10">manufacturing / CMC / assays</text>
      <text x="574" y="344" font-size="10">no new efficacy trials asked</text>
      <text x="574" y="362" font-size="10" fill="#9beab0">not clinical futility</text>
      <text x="574" y="381" font-size="9" fill="#8fa2b8">BLA 761336 · Reuters 2023-05-11</text>
    </g>

    <g class="hit" data-target="il15">
      <rect x="742" y="286" width="194" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="754" y="307" font-size="11.5" font-weight="800">N-803 mechanism</text>
      <text x="754" y="326" font-size="10">IL-15R agonist · NK / CD8 / memory T</text>
      <text x="754" y="344" font-size="10">Treg-sparing · not a vaccine</text>
      <text x="754" y="362" font-size="10">US approved: NMIBC only</text>
      <text x="754" y="381" font-size="9" fill="#8fa2b8">label + FDA review</text>
    </g>
    <text x="24" y="415" font-size="9" fill="#64758a">Track E · as_of 2026-12-26 · primary artifacts: FDA approval/label/review/warning letter · SFDA notice · CT.gov · KSA HCP page quoting SmPC</text>
  </g>
</svg>`;
  }

  function sceneCellGemma() {
    return `
<svg viewBox="0 0 960 432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CellGemma virtual-cell evidence scene">
  <g font-family="Inter, Arial, sans-serif" fill="#dce9f4">
    <g class="hit" data-target="cg-model">
      <rect x="24" y="24" width="232" height="118" rx="12" fill="#161b2d" stroke="#4c4b8a" stroke-width="1.2"/>
      <text x="36" y="45" font-size="12.5" font-weight="800" fill="#c2b5ff">CellGemma · open model</text>
      <text x="36" y="64" font-size="10.5">Apache 2.0 · Gemma 4 E4B</text>
      <text x="36" y="81" font-size="10.5">8B total / 4.5B effective params</text>
      <text x="36" y="98" font-size="10.5">564M+ single-cell profiles</text>
      <text x="36" y="118" font-size="10" fill="#ffd78a">technical report / preprint</text>
      <text x="36" y="132" font-size="9.5" fill="#ffd78a">not peer-reviewed</text>
    </g>

    <g class="hit" data-target="cg-screen">
      <rect x="268" y="24" width="252" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="280" y="45" font-size="12" font-weight="800">Virtual screen · in silico</text>
      <text x="280" y="64" font-size="10.5">19,880 genes × 15,000 compounds</text>
      <text x="280" y="81" font-size="10.5">× 3 thyroid carcinoma cell lines</text>
      <text x="280" y="98" font-size="10.5">&gt;1M predicted profiles → 5 tested</text>
      <text x="280" y="118" font-size="10" fill="#ffd78a">prediction ≠ wet-lab experiment</text>
      <text x="280" y="132" font-size="9.5" fill="#8fa2b8">B-CPAP · IHH-4 · TPC-1</text>
    </g>

    <g class="hit" data-target="cg-benchmark">
      <rect x="532" y="24" width="404" height="118" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="544" y="45" font-size="12" font-weight="800">Benchmark · authors' own (preprint)</text>
      <rect x="544" y="57" width="186" height="12" rx="3" fill="#9b8cff"/>
      <text x="738" y="68" font-size="10">CellGemma 48.9%</text>
      <rect x="544" y="76" width="124" height="12" rx="3" fill="#5f8299"/>
      <text x="676" y="87" font-size="10">mean-shift baseline 32.7%</text>
      <rect x="544" y="95" width="117" height="12" rx="3" fill="#3d5266"/>
      <text x="669" y="106" font-size="10">TxPert 30.8%</text>
      <text x="544" y="125" font-size="9.5" fill="#ffd78a">normalized Pearson-delta recovery ≠ accuracy</text>
      <text x="544" y="137" font-size="9" fill="#8fa2b8">32 held-out settings · all 7 learned models averaged below baseline</text>
    </g>

    <g class="hit" data-target="cg-cart cg-timing">
      <rect x="24" y="156" width="420" height="130" rx="12" fill="#102a26" stroke="#2b776d" stroke-width="1.3"/>
      <text x="36" y="177" font-size="12" font-weight="800" fill="#7ff3e6">CAR T co-culture · dish only</text>
      <text x="36" y="196" font-size="10.5">48 h drug pretreatment → washout → GPNMB CAR T (2 donors) → 72 h imaging</text>
      <text x="36" y="215" font-size="10.5">B-CPAP: tumor area 8.8% vs 80.5% vehicle</text>
      <text x="36" y="232" font-size="10.5">IHH-4: enhanced killing to 62.0% (previously resistant)</text>
      <text x="36" y="249" font-size="10.5" fill="#ffc2c2">TPC-1: refractory despite increased surface GPNMB</text>
      <text x="36" y="268" font-size="9.5" fill="#ffd78a">video's “within 48 h” = pretreatment clock, not clearance time</text>
      <text x="36" y="281" font-size="9" fill="#8fa2b8">3 of 5 prioritized compounds raised GPNMB in ≥1 line</text>
    </g>

    <g class="hit" data-target="cg-boundary">
      <rect x="456" y="156" width="246" height="130" rx="12" fill="#2a1c22" stroke="#6c3a46" stroke-width="1.3"/>
      <text x="468" y="177" font-size="12" font-weight="800" fill="#ffc2c2">Dish ≠ body</text>
      <text x="468" y="196" font-size="10.5">no animals · no patients</text>
      <text x="468" y="213" font-size="10.5">normal-tissue safety untested</text>
      <text x="468" y="230" font-size="10.5">model card: not for clinical use</text>
      <text x="468" y="247" font-size="10.5">predictions need lab validation</text>
      <text x="468" y="268" font-size="9.5" fill="#ffd78a">preprint · not peer-reviewed</text>
      <text x="468" y="281" font-size="9" fill="#8fa2b8">effects varied by compound and cell line</text>
    </g>

    <g class="hit" data-target="c2s">
      <rect x="714" y="156" width="222" height="130" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="726" y="177" font-size="11.5" font-weight="800">C2S-Scale 27B · 2025</text>
      <text x="726" y="196" font-size="10">Google / Yale · 27B model</text>
      <text x="726" y="213" font-size="10">silmitasertib + low-dose interferon</text>
      <text x="726" y="230" font-size="10">→ ~50% antigen presentation ↑</text>
      <text x="726" y="247" font-size="10">human neuroendocrine cells in vitro</text>
      <text x="726" y="268" font-size="9.5" fill="#ffd78a">preclinical only · silmitasertib alone: no effect</text>
    </g>

    <g class="hit" data-target="arc-gauge arc-transfer">
      <rect x="24" y="300" width="520" height="104" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="36" y="321" font-size="12" font-weight="800">Arc Virtual Cell Challenge 2026 · 805 teams</text>
      <text x="36" y="340" font-size="10.5">Winner: Illumina BioInsight · CellularAI · score 0.4399</text>
      <rect x="36" y="351" width="230" height="12" rx="6" fill="#223142"/>
      <rect x="36" y="351" width="101" height="12" rx="6" fill="#3dd6c6"/>
      <text x="276" y="361" font-size="9.5" fill="#7ff3e6">44% of distance: mean 0 → replicate 1</text>
      <text x="36" y="381" font-size="10" fill="#ffd78a">Arc: “does not represent accuracy” · statistical-transfer pipeline (not end-to-end foundation model)</text>
      <text x="36" y="395" font-size="9" fill="#8fa2b8">300 CRISPRi knockdowns · 3 held-out cell lines · six metrics averaged</text>
    </g>

    <g class="hit" data-target="isomorphic">
      <rect x="556" y="300" width="380" height="104" rx="12" fill="#121b28" stroke="#304259" stroke-width="1.2"/>
      <text x="568" y="321" font-size="12" font-weight="800">Isomorphic Labs · $5B Series C (2026-11-17)</text>
      <text x="568" y="340" font-size="10.5">no first-in-human trial date (mid-Dec 2026)</text>
      <text x="568" y="357" font-size="10.5">no reported drug dosed in humans</text>
      <text x="568" y="374" font-size="10" fill="#ffd78a">funding ≠ clinical efficacy · earlier 2025 → 2026 targets slipped</text>
      <text x="568" y="391" font-size="9" fill="#8fa2b8">company release + TechCrunch + Reuters/Life Science Daily</text>
    </g>
    <text x="24" y="425" font-size="9" fill="#64758a">Track E · all non-clinical · CellGemma report: preprint, authors' own benchmark, in vitro only · no clinical efficacy/safety claims</text>
  </g>
</svg>`;
  }

  function sceneMissing(message) {
    const lines = wrapText(message, 86).slice(0, 5);
    return `
<svg viewBox="0 0 960 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Missing anchor">
  <g class="hit" data-target="claim-card" font-family="Inter, Arial, sans-serif">
    <rect x="24" y="24" width="912" height="250" rx="16" fill="#171425" stroke="#6b5a9b" stroke-width="1.5"/>
    <text x="48" y="60" font-size="18" font-weight="800" fill="#d7c5ff">MISSING ANCHOR</text>
    <text x="48" y="84" font-size="12" fill="#b8a8d9">No grounded answer in data/claims.jsonl — the guide refuses to invent one.</text>
    ${lines.map((line, i) => `<text x="48" y="${120 + i * 24}" font-size="13" fill="#e9e2fb">${esc(line)}</text>`).join("")}
    <text x="48" y="254" font-size="10.5" fill="#8fa2b8">Try a claim ID (CLM-116), a topic chip, or the reviewer open questions.</text>
  </g>
</svg>`;
  }

  function sceneGeneric(claim) {
    if (!claim) return sceneMissing("No claim selected.");
    const lines = wrapText(claim.claim, 88).slice(0, 8);
    const relatedOut = (claim.contradicts || []).filter((id) => state.byId[id]);
    const tierColor = claim.sponsor_only ? "#f2b84b" : (claim.grade === "F" ? "#ef6f6c" : TRACK_COLOR[claim.track] || "#3dd6c6");
    const sources = (claim.sources || []).slice(0, 5).map((s, i) => {
      const tier = (state.sourceTiers || {})[s] || "unclassified";
      const col = { regulator: "#3dd6c6", registry: "#8bc8ff", sponsor: "#f2b84b", independent_press: "#9beab0", third_party: "#c2b5ff" }[tier] || "#64758a";
      const x = 48 + i * 168;
      return `<g><rect x="${x}" y="258" width="158" height="24" rx="12" fill="#111a24" stroke="${col}" stroke-width="1"/><text x="${x + 79}" y="274" text-anchor="middle" font-size="9.5" fill="${col}">${esc(s.slice(0, 20))} · ${esc(tier)}</text></g>`;
    }).join("");
    const meta = `grade ${claim.grade} · ${claim.status} · source tier ${claim.tier_label} · as_of ${claim.as_of || "not set"} · recheck ${claim.recheck_by || "not set"}`;
    return `
<svg viewBox="0 0 960 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Claim card for ${esc(claim.id)}">
  <g font-family="Inter, Arial, sans-serif" fill="#dce9f4">
    <g class="hit" data-target="claim-card">
      <rect x="24" y="24" width="912" height="350" rx="16" fill="#111a24" stroke="${tierColor}" stroke-width="1.4"/>
      <rect x="48" y="44" width="8" height="46" rx="4" fill="${TRACK_COLOR[claim.track] || "#3dd6c6"}"/>
      <text x="68" y="62" font-size="18" font-weight="800" fill="#ffffff">${esc(claim.id)}</text>
      <text x="160" y="62" font-size="12" fill="#9ab3c8">${esc(TRACK_LABEL[claim.track] || claim.track)} · ${esc(claim.tier_label)}</text>
      <text x="68" y="84" font-size="11" fill="#f2b84b">${esc(meta)}</text>
      ${lines.map((line, i) => `<text x="48" y="${128 + i * 24}" font-size="14" fill="#e9f1f8">${esc(line)}</text>`).join("")}
      ${claim.notes ? `<text x="48" y="${128 + lines.length * 24 + 10}" font-size="10.5" fill="#8fa2b8">${esc(wrapText(claim.notes, 110)[0] || "")}</text>` : ""}
      <text x="48" y="242" font-size="10" fill="#8fa2b8">sources (tier):</text>
      ${sources || `<text x="48" y="274" font-size="10" fill="#64758a">unclassified</text>`}
      ${relatedOut.length ? `<text x="48" y="310" font-size="10.5" fill="#ffd78a">contradiction edge → ${esc(relatedOut.join(", "))} · recheck ${esc(claim.recheck_by || "not set")}</text>` : ""}
      <text x="48" y="340" font-size="9.5" fill="#64758a">Generic scene for claims outside the Anktiva / CellGemma visuals · click a graph node or ask the guide</text>
    </g>
  </g>
</svg>`;
  }

  function renderScene(scene, claim, targets) {
    const title = $("#sceneTitle");
    const sub = $("#sceneSub");
    const sceneEl = $("#scene");
    const targetSet = new Set(targets || []);
    let svg = "";
    if (scene === "anktiva") {
      title.textContent = "Anktiva · regulatory divergence & evidence";
      sub.textContent = "click targets glow · conflict CLM-116 ↔ CLM-117 · sponsor-only claims flagged";
      svg = sceneAnktiva();
    } else if (scene === "cellgemma") {
      title.textContent = "CellGemma · virtual screen → dish-only proof of concept";
      sub.textContent = "preprint + in vitro boundary · 49% vs baseline ≠ accuracy";
      svg = sceneCellGemma();
    } else if (!claim) {
      title.textContent = "Missing anchor";
      sub.textContent = "no grounded claim matched — refusing to invent";
      svg = sceneMissing(state.response ? state.response.spoken_text : "No anchored answer.");
    } else {
      title.textContent = `Claim card · ${claim.id}`;
      sub.textContent = "generic scene for non-Anktiva / CellGemma claims";
      svg = sceneGeneric(claim);
    }
    sceneEl.innerHTML = svg;
    $$("[data-target]", sceneEl).forEach((el) => {
      const tokens = (el.getAttribute("data-target") || "").split(/\s+/).filter(Boolean);
      el.classList.toggle("active", tokens.some((t) => targetSet.has(t)));
    });
  }

  /* ---------------- Graph ---------------- */

  function renderGraph() {
    const svg = $("#graph");
    const visible = filteredClaims();
    const width = 1020;
    const height = 560;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    const groups = { A: [], B: [], C: [], D: [], E: [] };
    for (const c of visible) groups[c.track].push(c);
    const xs = { A: 96, B: 304, C: 512, D: 720, E: 924 };
    const positions = new Map();
    for (const track of TRACK_ORDER) {
      const list = groups[track];
      const n = list.length;
      const top = 62;
      const bottom = 528;
      const spacing = n > 1 ? Math.min(19, (bottom - top) / (n - 1)) : 0;
      const radius = n > 1 ? Math.max(3.2, Math.min(6, spacing * 0.37)) : 5;
      list.forEach((c, i) => {
        const y = n === 1 ? (top + bottom) / 2 : top + i * spacing;
        positions.set(c.id, { x: xs[track], y, r: radius });
      });
    }
    let html = "";
    for (const track of TRACK_ORDER) {
      const x = xs[track];
      html += `<line class="lane-line" x1="${x}" y1="44" x2="${x}" y2="544"/>`;
      html += `<text class="lane-label" x="${x}" y="28">${esc(TRACK_LABEL[track].toUpperCase())} · ${groups[track].length}</text>`;
    }
    // edges: draw contradictions between visible claims
    for (const c of visible) {
      for (const target of c.contradicts || []) {
        if (!positions.has(target)) continue;
        const a = positions.get(c.id);
        const b = positions.get(target);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const bend = Math.min(26, len * 0.12) * (c.id < target ? 1 : -1);
        const mx = (a.x + b.x) / 2 + (-dy / len) * bend;
        const my = (a.y + b.y) / 2 + (dx / len) * bend;
        const active = state.highlights.has(c.id) && state.highlights.has(target);
        html += `<path class="edge ${c.grade === "F" ? "refute" : ""} ${active ? "active" : ""}" d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" marker-end="url(#arrow)"/>`;
      }
    }
    // nodes
    for (const c of visible) {
      const pos = positions.get(c.id);
      const active = state.highlights.has(c.id) || state.selected === c.id;
      const dim = state.highlights.size > 0 && !active;
      const refuted = c.grade === "F";
      const fill = refuted ? "#e05252" : (TRACK_COLOR[c.track] || "#3dd6c6");
      const cls = ["node", active ? "active" : "", dim ? "dim" : "", c.sponsor_only ? "sponsor" : "", c.stale ? "stale" : ""].join(" ");
      const label = `${c.id} · ${c.grade}/${c.status} · ${c.tier_label}`;
      const shortLabel = `${c.id}`;
      const labelX = pos.x + pos.r + 5;
      const labelY = pos.y + 3.5;
      html += `<g class="${cls}" data-id="${esc(c.id)}" role="button" tabindex="0" aria-label="${esc(label)}">
        <title>${esc(label)}\n${esc(c.claim)}</title>
        <circle class="hit-ring" cx="${pos.x}" cy="${pos.y}" r="${pos.r + 4}"/>
        <circle class="main" cx="${pos.x}" cy="${pos.y}" r="${pos.r}" fill="${fill}"/>
        <text class="node-label" x="${labelX}" y="${labelY}" text-anchor="start">${esc(shortLabel)}</text>
      </g>`;
    }
    if (!visible.length) {
      html += `<text x="510" y="290" text-anchor="middle" fill="#64758a" font-size="13">No claims match the current filter.</text>`;
    }
    svg.innerHTML = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#3dd6c6"/></marker></defs>${html}`;
  }

  /* ---------------- Sidebar / chips ---------------- */

  function renderFilters() {
    const trackCounts = { all: state.claims.length };
    for (const t of TRACK_ORDER) trackCounts[t] = state.claims.filter((c) => c.track === t).length;
    $("#trackFilters").innerHTML = ["all", ...TRACK_ORDER].map((t) => {
      const label = t === "all" ? `All ${trackCounts.all}` : `${t} · ${trackCounts[t]}`;
      return `<button type="button" class="chip ${state.filters.track === t ? "active" : ""}" data-track="${t}">${esc(label)}</button>`;
    }).join("");
    const clusterCounts = {};
    for (const key of Object.keys(CLUSTERS)) {
      clusterCounts[key] = state.claims.filter((c) => CLUSTERS[key].test(claimNumber(c))).length;
    }
    $("#clusterFilters").innerHTML = Object.entries(CLUSTERS).map(([key, item]) => {
      const label = key === "all" ? `${item.label} ${clusterCounts[key]}` : `${item.label} ${clusterCounts[key]}`;
      return `<button type="button" class="chip ${state.filters.cluster === key ? "active" : ""}" data-cluster="${key}">${esc(label)}</button>`;
    }).join("");
  }

  function renderSidebar() {
    const visible = filteredClaims();
    $("#listCount").textContent = `${visible.length} / ${state.claims.length} shown`;
    const list = $("#claimList");
    list.innerHTML = visible.map((c) => {
      const cls = ["claim-item", state.selected === c.id ? "active" : ""].join(" ");
      const badges = [
        `<span class="mini-badge g-${esc(c.grade)}">${esc(c.grade)}</span>`,
        c.sponsor_only ? `<span class="mini-badge sponsor">SPONSOR</span>` : "",
        c.stale ? `<span class="mini-badge stale">STALE</span>` : "",
      ].join("");
      return `<button type="button" class="${cls}" data-claim="${esc(c.id)}" role="option" aria-selected="${state.selected === c.id}">
        <span class="ci-top"><span class="mini-dot" style="background:${TRACK_COLOR[c.track] || "#3dd6c6"}"></span><span class="ci-id">${esc(c.id)}</span>${badges}</span>
        <span class="ci-text">${esc(c.claim)}</span>
      </button>`;
    }).join("") || `<div class="muted" style="padding:10px">No claims match this filter.</div>`;
  }

  function renderSuggestionChips() {
    $("#chips").innerHTML = SUGGESTIONS.map((s) => `<button type="button" class="chip" data-q="${esc(s.q)}">${esc(s.label)}</button>`).join("");
  }

  /* ---------------- Character / badges / speaking ---------------- */

  function setFace(name) {
    const index = FACE_INDEX[name] ?? 0;
    const col = index % 5;
    const row = Math.floor(index / 5);
    const face = $("#face");
    face.style.backgroundPosition = `${col * 25}% ${row * 100}%`;
  }

  function cancelSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    for (const t of state.timers) { clearTimeout(t); clearInterval(t); }
    state.timers = [];
    state.speaking = false;
    const face = $("#face");
    face.classList.remove("speaking");
  }

  function expressionFor(resp) {
    if (!resp) return "neutral";
    if (resp.missing_anchor) return "curious";
    if (resp.badge && resp.badge.stale) return "concerned";
    const c = resp.claim;
    if (!c) return resp.badge && resp.badge.is_multi ? "curious" : "neutral";
    if (c.grade === "F") return "concerned";
    if (c.sponsor_only) return "curious";
    if (["preliminary", "contested", "unverified"].includes(c.status)) return "curious";
    if (c.status === "verified") return "smileClosed";
    return "neutral";
  }

  function updateCharState(label, mode = "") {
    const el = $("#charState");
    el.textContent = label;
    el.className = `char-state ${mode ? `${mode}-state` : ""}`.trim();
  }

  function badgeHtml(resp) {
    const items = [];
    const badge = resp.badge || {};
    if (resp.missing_anchor) {
      items.push(`<span class="badge missing">MISSING ANCHOR</span>`);
    } else {
      const tier = badge.tier_label || "UNCLASSIFIED";
      const sponsor = badge.sponsor_only || /SPONSOR/.test(tier);
      items.push(`<span class="badge tier ${sponsor ? "tier-sponsor" : ""}">${esc(tier)}</span>`);
      if (badge.grade) {
        items.push(`<span class="badge ${badge.status === "preliminary" ? "prelim" : ""}">${esc(badge.grade)} · ${esc(badge.status)}</span>`);
      }
      if (badge.as_of) items.push(`<span class="badge">as_of ${esc(badge.as_of)}</span>`);
      if (badge.recheck_by) {
        items.push(`<span class="badge ${badge.stale ? "stale" : ""}">recheck ${esc(badge.recheck_by)}</span>`);
      } else if (resp.claim) {
        items.push(`<span class="badge unmonitored">no recheck window</span>`);
      }
      if (badge.stale) items.push(`<span class="badge stale">STALE / RECHECK DUE</span>`);
      else if (resp.claim && resp.claim.staleness === "unmonitored") items.push(`<span class="badge unmonitored">UNMONITORED</span>`);
    }
    return items.join("");
  }

  function renderCharacter(resp) {
    const panel = $("#characterPanel");
    const face = $("#face");
    const base = expressionFor(resp);
    state.baseExpression = base;
    setFace(base);
    face.classList.toggle("stale-face", Boolean(resp.badge && resp.badge.stale));
    face.classList.toggle("missing-face", Boolean(resp.missing_anchor));
    panel.classList.toggle("stale", Boolean(resp.badge && resp.badge.stale));
    $("#badgeRow").innerHTML = badgeHtml(resp);
    if (resp.missing_anchor) updateCharState("MISSING ANCHOR", "missing");
    else if (resp.badge && resp.badge.stale) updateCharState("STALE / RECHECK DUE", "stale");
    else if (resp.claim && resp.claim.staleness === "unmonitored") updateCharState("READY · UNMONITORED", "missing");
    else updateCharState("READY");
  }

  function stopSpeakingVisuals() {
    state.speaking = false;
    clearInterval(state.mouthTimer);
    state.mouthTimer = null;
    const face = $("#face");
    face.classList.remove("speaking");
    setFace(state.baseExpression);
    restoreIdleState();
  }

  function speak(text, allowVoice = true, animate = true) {
    cancelSpeech();
    const bubble = $("#speechBubble");
    bubble.textContent = text || "";
    bubble.scrollTop = 0;
    if (!animate) {
      setFace(state.baseExpression);
      restoreIdleState();
      return;
    }
    const face = $("#face");
    face.classList.add("speaking");
    state.speaking = true;
    if (state.response && state.response.missing_anchor) updateCharState("MISSING ANCHOR", "missing");
    else if (state.response && state.response.badge && state.response.badge.stale) updateCharState("STALE · SPEAKING", "stale");
    else updateCharState("SPEAKING", "speaking");
    let tick = 0;
    state.mouthTimer = setInterval(() => {
      if (!state.speaking) return;
      tick += 1;
      if (tick % 2 === 0) setFace(state.baseExpression);
      else setFace(state.baseExpression === "open" ? "neutral" : "open");
    }, 150);
    const finish = () => { clearInterval(state.mouthTimer); state.mouthTimer = null; stopSpeakingVisuals(); };
    const estMs = Math.min(14000, Math.max(1800, (text || "").length * 54));
    if (allowVoice && state.voiceOn && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(text || "");
      utter.lang = "en-US";
      utter.rate = 1.03;
      utter.pitch = 1.0;
      utter.onend = finish;
      utter.onerror = finish;
      try { window.speechSynthesis.speak(utter); } catch (_) { state.timers.push(setTimeout(finish, estMs)); }
      // safety net if browser never fires onend
      state.timers.push(setTimeout(() => { if (state.speaking) finish(); }, estMs + 4000));
    } else {
      state.timers.push(setTimeout(finish, Math.min(8000, estMs)));
    }
  }

  function restoreIdleState() {
    if (!state.response) { updateCharState("READY"); return; }
    if (state.response.missing_anchor) updateCharState("MISSING ANCHOR", "missing");
    else if (state.response.badge && state.response.badge.stale) updateCharState("STALE / RECHECK DUE", "stale");
    else if (state.response.claim && state.response.claim.staleness === "unmonitored") updateCharState("READY · UNMONITORED", "missing");
    else updateCharState("READY");
  }

  /* ---------------- Answer presentation ---------------- */

  function renderAnswerMeta(resp, autoOpen = false) {
    const toggle = resp.draft_patch
      ? `<button type="button" class="chip draft-toggle" id="draftToggle">${autoOpen ? "Hide draft patch" : "Draft patch"}</button>`
      : "";
    $("#answerMeta").innerHTML = badgeHtml(resp) + toggle;
  }

  function renderResults(resp) {
    const el = $("#results");
    if (!resp.results || !resp.results.length) {
      el.innerHTML = resp.missing_anchor
        ? `<div class="result"><div class="result-claim">No grounded match in the ledger. This is a missing-anchor state; try a specific claim ID or one of the chips above.</div></div>`
        : "";
      return;
    }
    el.innerHTML = resp.results.map((c) => {
      const cls = ["result", state.selected === c.id ? "active" : ""].join(" ");
      return `<button type="button" class="${cls}" data-result="${esc(c.id)}">
        <div class="result-top"><span class="mini-badge g-${esc(c.grade)}">${esc(c.grade)}</span><span class="result-id">${esc(c.id)}</span><span class="badge ${c.sponsor_only ? "tier-sponsor" : "tier"}">${esc(c.source_tier || "UNCLASSIFIED")}</span>${c.stale ? `<span class="badge stale">STALE</span>` : ""}</div>
        <div class="result-claim">${esc(c.claim)}</div>
        <div class="result-meta">${esc(c.status)} · as_of ${esc(c.as_of || "—")} · recheck ${esc(c.recheck_by || "not set")}</div>
      </button>`;
    }).join("");
  }

  function renderDraft(resp, autoOpen = false) {
    const panel = $("#draftPanel");
    if (resp.draft_patch) {
      panel.hidden = !autoOpen;
      $("#draftText").textContent = resp.draft_patch;
    } else {
      panel.hidden = true;
      $("#draftText").textContent = "";
    }
  }

  function presentResponse(resp, opts = {}) {
    const autoOpen = Boolean(
      opts.speak !== false && resp.query &&
      /flip|resolve|what would|patch|draft|change|reconcile/i.test(resp.query)
    );
    state.response = resp;
    if (resp.primary_claim && state.byId[resp.primary_claim]) {
      ensureVisible(resp.primary_claim);
      state.selected = resp.primary_claim;
    } else if (!resp.missing_anchor) {
      state.selected = null;
    } else {
      state.selected = null;
    }
    state.highlights = new Set(resp.claim_ids || []);
    state.sceneTargets = resp.highlight_targets || [];
    if (resp.missing_anchor) {
      state.highlights = new Set();
      state.sceneTargets = [];
    }
    renderScene(resp.scene || "claim", resp.claim || (resp.primary_claim ? state.byId[resp.primary_claim] : null), state.sceneTargets);
    renderCharacter(resp);
    renderFilters();
    renderSidebar();
    renderGraph();
    renderAnswerMeta(resp, autoOpen);
    renderResults(resp);
    renderDraft(resp, autoOpen);
    speak(resp.spoken_text || "", opts.speak !== false, opts.speak !== false);
  }

  async function selectClaim(id) {
    try {
      let data;
      if (state.mode === "static" && window.AmadeiStatic) {
        data = window.AmadeiStatic.explain(id, state.data);
      } else {
        const today = state.today ? `&today=${encodeURIComponent(state.today)}` : "";
        const res = await fetch(`/api/explain?claim_id=${encodeURIComponent(id)}${today}`);
        if (!res.ok) throw new Error(`explain ${res.status}`);
        data = await res.json();
      }
      presentResponse(data, { speak: true });
    } catch (err) {
      presentError(err);
    }
  }

  async function ask(q) {
    const query = (q || "").trim();
    if (!query) return;
    try {
      let data;
      if (state.mode === "static" && window.AmadeiStatic) {
        data = window.AmadeiStatic.ask(query, state.data);
      } else {
        const today = state.today ? `&today=${encodeURIComponent(state.today)}` : "";
        const res = await fetch(`/api/ask?q=${encodeURIComponent(query)}${today}`);
        if (!res.ok) throw new Error(`ask ${res.status}`);
        data = await res.json();
      }
      presentResponse(data, { speak: true });
    } catch (err) {
      presentError(err);
    }
  }

  function presentError(err) {
    const msg = `${state.mode === "static" ? "Static ledger" : "Local ledger bridge"} did not answer (${err.message || err}). Check that app/presenter/bridge.py is running or data/ledger.json exists.`;
    state.response = {
      missing_anchor: true,
      spoken_text: msg,
      claim_ids: [],
      primary_claim: null,
      scene: "claim",
      highlight_targets: [],
      badge: { tier_label: "BRIDGE OFFLINE", sponsor_only: false, stale: false, staleness: "missing", as_of: null, recheck_by: null, grade: null, status: null, is_multi: false },
      claim: null,
      results: [],
      related: { out: [], in: [] },
      draft_patch: null,
    };
    state.selected = null;
    state.highlights = new Set();
    state.sceneTargets = [];
    renderScene("claim", null, []);
    renderCharacter(state.response);
    renderSidebar();
    renderGraph();
    renderAnswerMeta(state.response);
    renderResults(state.response);
    renderDraft(state.response);
    speak(msg, false, false);
  }

  /* ---------------- Events & init ---------------- */

  function bindEvents() {
    $("#trackFilters").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-track]");
      if (!btn) return;
      state.filters.track = btn.dataset.track;
      renderFilters(); renderSidebar(); renderGraph();
    });
    $("#clusterFilters").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-cluster]");
      if (!btn) return;
      state.filters.cluster = btn.dataset.cluster;
      renderFilters(); renderSidebar(); renderGraph();
    });
    $("#searchInput").addEventListener("input", (ev) => {
      state.filters.q = ev.target.value.trim();
      renderSidebar(); renderGraph();
    });
    $("#claimList").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-claim]");
      if (btn) selectClaim(btn.dataset.claim);
    });
    const graph = $("#graph");
    graph.addEventListener("click", (ev) => {
      const node = ev.target.closest(".node");
      if (node) selectClaim(node.dataset.id);
    });
    graph.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      const node = ev.target.closest(".node");
      if (!node) return;
      ev.preventDefault();
      selectClaim(node.dataset.id);
    });
    $("#results").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-result]");
      if (btn) selectClaim(btn.dataset.result);
    });
    $("#answerMeta").addEventListener("click", (ev) => {
      if (ev.target && ev.target.id === "draftToggle") {
        const panel = $("#draftPanel");
        panel.hidden = !panel.hidden;
        ev.target.textContent = panel.hidden ? "Draft patch" : "Hide draft patch";
      }
    });
    $("#chips").addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-q]");
      if (!btn) return;
      ask(btn.dataset.q);
    });
    $("#askForm").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const input = $("#askInput");
      const q = input.value.trim();
      if (!q) return;
      input.value = "";
      ask(q);
    });
    $("#voiceToggle").addEventListener("click", () => {
      state.voiceOn = !state.voiceOn;
      const btn = $("#voiceToggle");
      btn.textContent = `Voice: ${state.voiceOn ? "on" : "off"}`;
      btn.setAttribute("aria-pressed", String(state.voiceOn));
      if (!state.voiceOn) {
        cancelSpeech();
        state.speaking = true; // force stopSpeakingVisuals to restore state text
        stopSpeakingVisuals();
        state.speaking = false;
      }
    });
    $("#resetBtn").addEventListener("click", () => {
      $("#searchInput").value = "";
      $("#askInput").value = "";
      state.filters = { track: "all", cluster: "all", q: "" };
      cancelSpeech();
      selectClaim("CLM-116");
    });
    $("#copyDraft").addEventListener("click", async () => {
      const text = $("#draftText").textContent;
      try {
        await navigator.clipboard.writeText(text);
        const btn = $("#copyDraft");
        const old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = old; }, 1400);
      } catch (_) { $("#copyDraft").textContent = "Select & copy"; }
    });
    // Idle blink
    setInterval(() => {
      if (state.speaking || !state.response) return;
      if (state.response.missing_anchor || (state.response.badge && state.response.badge.stale)) return;
      setFace("blink");
      setTimeout(() => { if (!state.speaking) setFace(state.baseExpression); }, 130);
    }, 4700);
  }

  async function init() {
    const params = new URLSearchParams(location.search);
    state.today = params.get("today");
    if (state.today) {
      const dateInput = document.createElement("input");
      dateInput.type = "date";
      dateInput.value = state.today;
      dateInput.title = "Preview date override (QA only)";
      dateInput.style.cssText = "position:fixed;bottom:8px;right:8px;z-index:99;opacity:.22;font-size:10px;padding:2px 4px;border-radius:5px;border:1px solid #263649;background:#0b121a;color:#8fa2b8;";
      dateInput.addEventListener("change", () => { const u = new URL(location.href); if (dateInput.value) u.searchParams.set("today", dateInput.value); else u.searchParams.delete("today"); location.href = u.toString(); });
      document.body.appendChild(dateInput);
    }
    if (!("speechSynthesis" in window)) {
      state.voiceOn = false;
      $("#voiceToggle").textContent = "Voice: n/a";
      $("#voiceToggle").disabled = true;
    }
    renderSuggestionChips();
    bindEvents();
    try {
      const todayQuery = state.today ? `?today=${encodeURIComponent(state.today)}` : "";
      const explainUrl = `/api/explain?claim_id=CLM-116${state.today ? `&today=${encodeURIComponent(state.today)}` : ""}`;
      const forceStatic = params.get("static") === "1";
      const forceBridge = params.get("bridge") === "1";
      const localPage = location.hostname === "127.0.0.1" || location.hostname === "localhost";
      const tryBridge = forceBridge || (!forceStatic && localPage && (location.port === "8765" || forceBridge));
      let ledger = null;
      let initial = null;
      let mode = "static";
      if (tryBridge) {
        try {
          const [ledgerRes, initialRes] = await Promise.all([
            fetch(`/api/ledger${todayQuery}`, { cache: "no-store" }),
            fetch(explainUrl, { cache: "no-store" }),
          ]);
          if (!ledgerRes.ok || !initialRes.ok) throw new Error("bridge unavailable");
          ledger = await ledgerRes.json();
          initial = await initialRes.json();
          mode = "bridge";
        } catch (_bridgeUnavailable) {
          ledger = null;
          initial = null;
        }
      }
      if (!ledger) {
        // Static fallback: works on GitHub Pages / plain `python3 -m http.server`.
        const raw = await fetch("./data/ledger.json", { cache: "no-store" });
        if (!raw.ok) throw new Error(`ledger fetch ${raw.status}`);
        const exported = await raw.json();
        if (!window.AmadeiStatic) throw new Error("static engine missing");
        ledger = window.AmadeiStatic.prepare(exported, state.today);
        initial = window.AmadeiStatic.explain("CLM-116", ledger);
        mode = "static";
      }
      state.mode = mode;
      const prepared = window.AmadeiStatic ? window.AmadeiStatic.prepare(ledger, state.today) : ledger;
      state.data = prepared;
      state.claims = prepared.claims || [];
      state.byId = Object.fromEntries(state.claims.map((c) => [c.id, c]));
      state.sourceTiers = prepared.source_tiers || {};
      const meta = prepared.meta || {};
      $("#metaPill").textContent = `${meta.claims} claims · ${meta.sources} sources · ${meta.overdue_claims} overdue${mode === "static" ? " · static" : ""}`;
      renderFilters();
      renderSidebar();
      renderGraph();
      presentResponse(initial, { speak: false });
    } catch (err) {
      $("#metaPill").textContent = "ledger unavailable";
      presentError(err);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
