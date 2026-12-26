/* Static fallback engine for GitHub Pages / offline hosting.
   Mirrors the read-only parts of bridge.py: source-tier enrichment, staleness,
   claim explanations, deterministic keyword/intent answers, and draft patches.
   It never mutates the ledger. */
(function () {
  "use strict";

  const SCENE_RANGES = [
    [107, 127, "anktiva"],
    [128, 139, "cellgemma"],
  ];
  const HIGHLIGHTS = {
    "CLM-107": ["sfda"],
    "CLM-108": ["fda", "fda-not-lung"],
    "CLM-109": ["quilt3032"],
    "CLM-110": ["ksa-label", "alc-bar"],
    "CLM-111": ["quilt3055", "os-bars"],
    "CLM-112": ["quilt3055", "safety"],
    "CLM-113": ["ksa-label", "alc-bar"],
    "CLM-114": ["alc-exploratory"],
    "CLM-115": ["historical-bars"],
    "CLM-116": ["quilt2023", "term-status", "conflict"],
    "CLM-117": ["quilt2023", "ongoing-status", "conflict"],
    "CLM-118": ["resq"],
    "CLM-119": ["resq", "resq-mismatch"],
    "CLM-120": ["warning", "promo"],
    "CLM-121": ["warning", "single-arm"],
    "CLM-122": ["crl"],
    "CLM-123": ["il15"],
    "CLM-124": ["warning", "form2253"],
    "CLM-125": ["promo", "promo-vaccine"],
    "CLM-126": ["promo", "promo-allcancers"],
    "CLM-127": ["promo", "promo-prevention"],
    "CLM-128": ["cg-model"],
    "CLM-129": ["cg-benchmark"],
    "CLM-130": ["cg-screen"],
    "CLM-131": ["cg-cart"],
    "CLM-132": ["cg-timing", "cg-cart"],
    "CLM-133": ["cg-boundary"],
    "CLM-134": ["cg-boundary", "cg-cart"],
    "CLM-135": ["c2s"],
    "CLM-136": ["arc-gauge"],
    "CLM-137": ["arc-transfer"],
    "CLM-138": ["isomorphic"],
    "CLM-139": ["cg-boundary"],
  };
  const OPEN_QUESTIONS = [
    { id: "Q1", label: "Direct SFDA SmPC", question: "Can anyone supply a direct SFDA SmPC PDF or assessment report for the January 2026 Anktiva NSCLC approval?", claim_ids: ["CLM-110", "CLM-113"] },
    { id: "Q2", label: "QUILT-3.055 tables", question: "Is there a full peer-reviewed QUILT-3.055 publication with survival and safety tables?", claim_ids: ["CLM-111", "CLM-112"] },
    { id: "Q3", label: "QUILT-2.023 status", question: "Reconcile the terminated registry entry for QUILT-2.023 with the June 2026 ASCO abstract describing it as ongoing.", claim_ids: ["CLM-116", "CLM-117"] },
    { id: "Q4", label: "ALC-surrogate critique", question: "Any independent statistical critique of the ALC-surrogate and historical-control comparisons?", claim_ids: ["CLM-110", "CLM-113", "CLM-114", "CLM-115"] },
  ];
  const PATCH_HINTS = {
    "CLM-110": "Attach a dated direct SFDA SmPC PDF or assessment report (not only the manufacturer HCP page); verify the baseline-ALC limitation wording and recheck_by.",
    "CLM-113": "Attach the direct SFDA SmPC or assessment report, and an independent statistical appraisal of on-treatment ALC responder bias.",
    "CLM-114": "Attach the WCLC 2024 presentation/poster or primary analysis; document the post hoc, no-multiplicity-adjustment caveat.",
    "CLM-115": "Verify the Freeman 2020 and Brueckl 2021 historical comparator citations in independent sources; add an independent methodological review.",
    "CLM-111": "Add a full peer-reviewed QUILT-3.055 publication or regulatory assessment with survival tables; otherwise keep source tier sponsor-only.",
    "CLM-112": "Add full peer-reviewed safety tables or a dated direct SFDA SmPC safety section.",
    "CLM-116": "Post QUILT-2.023 results on ClinicalTrials.gov (NCT03520686) or in a peer-reviewed paper; document why the registry says Terminated while the June 2026 ASCO abstract says ongoing.",
    "CLM-117": "Reconcile the ASCO abstract with registry status; attach the full paper/protocol/SAP and check subgroup multiplicity rules.",
    "CLM-129": "Independent replication of the 32-setting benchmark, including mean-shift and Rhaister baselines, before upgrading from preliminary preprint.",
    "CLM-133": "Track peer-reviewed publication and independent replication; update model-card limitation wording if revised.",
    "CLM-138": "Check Isomorphic Labs releases and ClinicalTrials.gov for a dated first-in-human trial; no funding-to-efficacy inference.",
  };
  const STOPWORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has",
    "have", "how", "in", "is", "it", "of", "on", "or", "that", "the", "this",
    "to", "was", "what", "when", "where", "which", "who", "why", "with", "you",
    "your", "can", "does", "do", "did", "about", "into", "than", "then", "them",
    "these", "those", "will", "would", "could", "should", "please", "tell",
    "show", "explain", "give", "need", "needs", "more", "some", "any", "all",
    "not", "but", "if", "on", "up", "out", "so", "we", "i", "me", "my", "our",
  ]);

  const localToday = () => {
    const d = new Date();
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };

  function tierFields(claim, tierMap) {
    const sources = claim.sources || [];
    const tiers = Array.from(new Set(sources.map((s) => tierMap[s] || "unclassified"))).sort();
    const mapped = sources.filter((s) => Object.prototype.hasOwnProperty.call(tierMap, s));
    const sponsorOnly = sources.length > 0 && mapped.length === sources.length && sources.every((s) => tierMap[s] === "sponsor");
    const known = tiers.filter((t) => t !== "unclassified");
    let tierLabel;
    if (sponsorOnly) tierLabel = "SPONSOR-ONLY";
    else if (known.length) tierLabel = known.map((t) => t.toUpperCase()).join(" + ") + (tiers.includes("unclassified") ? " + UNCLASSIFIED" : "");
    else tierLabel = "UNCLASSIFIED";
    return { tiers, tier_label: tierLabel, sponsor_only: sponsorOnly };
  }

  function prepare(ledger, todayParam) {
    const today = todayParam || localToday();
    const tierMap = ledger.source_tiers || {};
    const claims = (ledger.claims || []).map((c) => {
      const tf = tierFields(c, tierMap);
      const recheck = c.recheck_by || null;
      const hasWindow = Boolean(c.as_of && recheck);
      const stale = Boolean(recheck && recheck < today);
      const staleness = stale ? "stale" : (hasWindow ? "scheduled" : "unmonitored");
      return {
        ...c,
        ...tf,
        stale,
        has_recheck_window: hasWindow,
        staleness,
        days_overdue: stale && recheck ? Math.floor((Date.parse(today) - Date.parse(recheck)) / 86400000) : 0,
      };
    });
    const meta = { ...(ledger.meta || {}) };
    meta.generated_at = meta.generated_at || today;
    meta.claims = claims.length;
    meta.sources = meta.sources || Object.keys(ledger.source_tiers || {}).length;
    meta.monitored_claims = claims.filter((c) => c.has_recheck_window).length;
    meta.overdue_claims = claims.filter((c) => c.stale).length;
    return { ...ledger, meta, claims, _today: today };
  }

  const sceneFor = (id) => {
    const n = parseInt(String(id).split("-")[1], 10);
    for (const [lo, hi, scene] of SCENE_RANGES) {
      if (n >= lo && n <= hi) return scene;
    }
    return "claim";
  };

  const brief = (c) => ({
    id: c.id, track: c.track, claim: c.claim, grade: c.grade, status: c.status,
    source_tier: c.tier_label, sponsor_only: c.sponsor_only, stale: c.stale,
    staleness: c.staleness, as_of: c.as_of || null, recheck_by: c.recheck_by || null,
    notes: c.notes || "", sources: c.sources || [],
  });

  function badge(c, multi) {
    if (c) {
      return {
        tier_label: c.tier_label,
        sponsor_only: c.sponsor_only,
        stale: c.stale,
        staleness: c.staleness,
        as_of: c.as_of || null,
        recheck_by: c.recheck_by || null,
        grade: c.grade,
        status: c.status,
        is_multi: false,
      };
    }
    if (multi && multi.length) {
      const sponsorOnly = multi.every((x) => x.sponsor_only);
      const stale = multi.some((x) => x.stale);
      const labels = Array.from(new Set(multi.map((x) => x.tier_label))).sort();
      const rechecks = multi.map((x) => x.recheck_by || "9999-12-31").sort();
      const asOf = multi.map((x) => x.as_of || "").sort().slice(-1)[0] || null;
      return {
        tier_label: sponsorOnly ? "SPONSOR-ONLY" : labels.join(" + "),
        sponsor_only: sponsorOnly,
        stale,
        staleness: stale ? "stale" : "multi",
        as_of: asOf,
        recheck_by: rechecks[0] || null,
        grade: Array.from(new Set(multi.map((x) => x.grade))).sort().join("/"),
        status: Array.from(new Set(multi.map((x) => x.status))).sort().join("/"),
        is_multi: true,
      };
    }
    return {
      tier_label: "NO CLAIM SELECTED", sponsor_only: false, stale: false,
      staleness: "none", as_of: null, recheck_by: null, grade: null,
      status: null, is_multi: false,
    };
  }

  function related(c, byId) {
    const out = (c.contradicts || []).filter((id) => byId[id]).map((id) => byId[id]);
    const incoming = Object.values(byId).filter((x) => (x.contradicts || []).includes(c.id));
    return { out, in: incoming };
  }

  function draftPatch(primary, rel) {
    const cid = primary.id;
    const hint = PATCH_HINTS[cid];
    if (!hint && !(rel.out.length || rel.in.length)) return null;
    const lines = [
      "# DRAFT VERIFICATION PATCH — NOT APPLIED",
      "# Human review required. No ledger file was modified by this presenter.",
      `claim_id: ${cid}`,
      `current_grade_status: ${primary.grade} / ${primary.status}`,
      `recheck_by: ${primary.recheck_by || "not set"}`,
      `needed_primary_artifact: ${hint || "A dated primary artifact that directly addresses the claim or resolves the linked contradiction."}`,
    ];
    if (rel.out.length || rel.in.length) {
      const edgeIds = Array.from(new Set([...rel.out.map((x) => x.id), ...rel.in.map((x) => x.id)])).sort();
      lines.push(`related_edges: ${cid} <-> ${edgeIds.join(", ")}`);
    }
    lines.push(
      "suggested_procedure:",
      "  1. Add the dated primary artifact to data/sources.bib (or link the existing one).",
      "  2. Update the claim only after evidence lands; keep grade/status aligned with docs/EVIDENCE_RUBRIC.md.",
      "  3. Set as_of to the retrieval date and recheck_by to the next review date.",
      "  4. Run: python3 scripts/check_claims.py && python3 scripts/report.py && python3 scripts/check_staleness.py && python3 -m unittest discover -s tests -v"
    );
    if (cid === "CLM-116" || cid === "CLM-117") {
      lines.push("conflict_note: CLM-116 (registry: terminated, no results posted) vs CLM-117 (ASCO 2026: 'ongoing', exploratory analysis). Both edges are reciprocal in the ledger.");
    }
    return lines.join("\n");
  }

  function spokenFor(c, rel) {
    const parts = [];
    if (c.stale) parts.push(`Warning: this claim is stale — it passed its recheck-by date of ${c.recheck_by}.`);
    if (c.sponsor_only) parts.push(`Source warning: ${c.id} is sponsor-only; it still needs an independent anchor.`);
    parts.push(`${c.id} is a Track ${c.track} claim, grade ${c.grade}, status ${c.status}: ${c.claim}`);
    if (rel.out.length || rel.in.length) {
      const edges = [];
      for (const x of rel.out.slice(0, 3)) edges.push(`points to ${x.id} (${x.grade}/${x.status}): ${x.claim}`);
      for (const x of rel.in.slice(0, 3)) edges.push(`is pointed to by ${x.id} (${x.grade}/${x.status}): ${x.claim}`);
      parts.push("Contradiction edge: " + edges.slice(0, 3).join("; ") + ".");
    }
    if (c.notes) parts.push("Caveat: " + (c.notes.length > 300 ? c.notes.slice(0, 300) + "…" : c.notes));
    if (c.recheck_by) parts.push(`Next recheck: ${c.recheck_by}.`);
    return parts.join(" ");
  }

  function explainResponse(c, byId, query) {
    const rel = related(c, byId);
    const scene = sceneFor(c.id);
    const highlights = HIGHLIGHTS[c.id] || ["claim-card"];
    const ids = [c.id, ...Array.from(new Set([...rel.out.map((x) => x.id), ...rel.in.map((x) => x.id)])).sort()];
    const draft = c.grade !== "F" ? draftPatch(c, rel) : null;
    return {
      status: "ok",
      query: query || null,
      spoken_text: spokenFor(c, rel),
      claim_ids: ids,
      primary_claim: c.id,
      scene,
      highlight_targets: highlights,
      badge: badge(c),
      claim: c,
      results: [brief(c), ...rel.out.map(brief), ...rel.in.map(brief)],
      related: { out: rel.out.map(brief), in: rel.in.map(brief) },
      draft_patch: draft,
      missing_anchor: false,
    };
  }

  function explain(claimId, ledger) {
    const byId = Object.fromEntries(ledger.claims.map((c) => [c.id, c]));
    const c = byId[claimId];
    if (!c) return missingResponse("explain " + claimId);
    return explainResponse(c, byId, "explain " + claimId);
  }

  function tokenize(q) {
    return (String(q || "").toLowerCase().match(/[a-z0-9][a-z0-9-]{1,}/g) || []).filter((w) => !STOPWORDS.has(w));
  }

  function keywordRank(q, claims) {
    const tokens = tokenize(q);
    if (!tokens.length) return [];
    const scored = [];
    for (const c of claims) {
      const fields = [
        [String(c.claim || "").toLowerCase(), 4],
        [String(c.notes || "").toLowerCase(), 3],
        [String(c.id || "").toLowerCase(), 3],
      ];
      let score = 0;
      for (const tok of tokens) {
        for (const [text, weight] of fields) {
          let idx = 0;
          while ((idx = text.indexOf(tok, idx)) !== -1) { score += weight; idx += tok.length; }
        }
      }
      if (score) scored.push([score, c]);
    }
    scored.sort((a, b) => (b[0] - a[0]) || a[1].id.localeCompare(b[1].id));
    return scored;
  }

  function missingResponse(q) {
    return {
      status: "missing_anchor",
      query: q || null,
      spoken_text: "I can only answer from the ledger. I found no anchored claim for that question, so this is a missing-anchor state. Try a claim ID such as CLM-116, or one of the open-question chips.",
      claim_ids: [],
      primary_claim: null,
      scene: "claim",
      highlight_targets: [],
      badge: { tier_label: "MISSING ANCHOR", sponsor_only: false, stale: false, staleness: "missing", as_of: null, recheck_by: null, grade: null, status: null, is_multi: false },
      claim: null,
      results: [],
      related: { out: [], in: [] },
      draft_patch: null,
      missing_anchor: true,
    };
  }

  function ask(q, ledger) {
    const claims = ledger.claims || [];
    const byId = Object.fromEntries(claims.map((c) => [c.id, c]));
    const query = String(q || "").trim();
    if (!query) return missingResponse(query);
    const today = ledger._today || localToday();
    const ids = Array.from(new Set((query.match(/CLM-\d+/gi) || []).map((x) => x.toUpperCase()))).filter((id) => byId[id]);
    if (ids.length) {
      const primary = byId[ids[0]];
      if (ids.length >= 2) {
        const second = byId[ids[1]];
        const linked = (primary.contradicts || []).includes(second.id) || (second.contradicts || []).includes(primary.id);
        const relation = linked ? "is linked by a contradiction edge to" : "does not directly link to";
        const text = `${primary.id} ${relation} ${second.id}. ${primary.id}: ${primary.claim} ${second.id}: ${second.claim} Recheck dates: ${primary.recheck_by || "not set"} and ${second.recheck_by || "not set"}.`;
        const rel = related(primary, byId);
        return {
          status: "ok", query, spoken_text: text, claim_ids: ids,
          primary_claim: primary.id, scene: sceneFor(primary.id),
          highlight_targets: Array.from(new Set([...(HIGHLIGHTS[primary.id] || ["claim-card"]), ...(HIGHLIGHTS[second.id] || [])])).sort(),
          badge: { ...badge(primary, [primary, second]), is_multi: true },
          claim: primary, results: [brief(primary), brief(second)],
          related: { out: rel.out.map(brief), in: rel.in.map(brief) },
          draft_patch: draftPatch(primary, rel), missing_anchor: false,
        };
      }
      return explainResponse(primary, byId, query);
    }
    if (/sponsor|provenance|dependency|independent anchor|source tier/i.test(query)) {
      const hits = claims.filter((c) => c.sponsor_only);
      if (hits.length) {
        const names = hits.map((c) => c.id).join(", ");
        const highlights = Array.from(new Set(hits.flatMap((c) => HIGHLIGHTS[c.id] || []))).sort();
        return {
          status: "ok", query,
          spoken_text: `${hits.length} Anktiva-cluster claims are sponsor-only: ${names}. They rely only on sponsor-linked or company sources and need independent anchors before their 2027-03-26 recheck.`,
          claim_ids: hits.map((c) => c.id), primary_claim: hits[0].id,
          scene: sceneFor(hits[0].id), highlight_targets: highlights,
          badge: badge(null, hits), claim: hits[0], results: hits.map(brief),
          related: { out: [], in: [] }, draft_patch: null, missing_anchor: false,
        };
      }
    }
    if (/stale|overdue|recheck|past due/i.test(query)) {
      const overdue = claims.filter((c) => c.stale);
      const monitored = claims.filter((c) => c.has_recheck_window);
      if (overdue.length) {
        const names = overdue.map((c) => c.id).join(", ");
        const highlights = Array.from(new Set(overdue.flatMap((c) => HIGHLIGHTS[c.id] || ["claim-card"]))).sort();
        return {
          status: "ok", query,
          spoken_text: `As of ${today}, ${overdue.length} monitored claim(s) are past recheck_by: ${names}. Do not summarize them as current.`,
          claim_ids: overdue.map((c) => c.id), primary_claim: overdue[0].id,
          scene: sceneFor(overdue[0].id), highlight_targets: highlights,
          badge: { ...badge(overdue[0], overdue), is_multi: true }, claim: overdue[0],
          results: overdue.map(brief), related: { out: [], in: [] }, draft_patch: null, missing_anchor: false,
        };
      }
      return {
        status: "ok", query,
        spoken_text: `As of ${today}, ${monitored.length} claims carry as_of/recheck_by windows and 0 are overdue. The earliest recheck dates are 2027-01-31 (time-sensitive regulatory claims) and 2027-03-26.`,
        claim_ids: [], primary_claim: null, scene: "claim", highlight_targets: [],
        badge: { tier_label: `${monitored.length} MONITORED · 0 OVERDUE`, sponsor_only: false, stale: false, staleness: "scheduled", as_of: today, recheck_by: null, grade: null, status: null, is_multi: true },
        claim: null, results: [], related: { out: [], in: [] }, draft_patch: null, missing_anchor: false,
      };
    }
    if (/open question|missing|gap|anchor|unknown|what would|flip|resolve/i.test(query)) {
      const relatedClaim = byId["CLM-116"];
      const rel = relatedClaim ? related(relatedClaim, byId) : { out: [], in: [] };
      const draft = relatedClaim ? draftPatch(relatedClaim, rel) : null;
      const allIds = Array.from(new Set(OPEN_QUESTIONS.flatMap((x) => x.claim_ids))).sort();
      return {
        status: "ok", query,
        spoken_text: "Open anchor requests from the reviewer brief: " + OPEN_QUESTIONS.map((x) => `${x.id}: ${x.question}`).join(" "),
        claim_ids: allIds, primary_claim: "CLM-116", scene: "anktiva",
        highlight_targets: ["quilt2023", "conflict", "ksa-label", "quilt3055", "alc-bar"],
        badge: badge(relatedClaim), claim: relatedClaim,
        results: allIds.filter((id) => byId[id]).map((id) => brief(byId[id])),
        related: { out: rel.out.map(brief), in: [] },
        draft_patch: draft, missing_anchor: false,
      };
    }
    const ranked = keywordRank(query, claims);
    if (!ranked.length) return missingResponse(query);
    const topScore = ranked[0][0];
    const threshold = Math.max(1, Math.floor(topScore * 0.5));
    const hits = ranked.filter(([score]) => score >= threshold).slice(0, 4).map(([, c]) => c);
    if (!hits.length) return missingResponse(query);
    const primary = hits[0];
    const rel = related(primary, byId);
    if (hits.length === 1) {
      const response = explainResponse(primary, byId, query);
      response.query = query;
      return response;
    }
    const text = `Matched ${hits.length} ledger claims: ` + hits.map((c) => `${c.id} (${c.grade}/${c.status}): ${c.claim}`).join(" | ") + ` Next recheck: ${primary.recheck_by || "not set"}.`;
    return {
      status: "ok", query, spoken_text: text, claim_ids: hits.map((c) => c.id),
      primary_claim: primary.id, scene: sceneFor(primary.id),
      highlight_targets: Array.from(new Set(hits.flatMap((c) => HIGHLIGHTS[c.id] || ["claim-card"]))).sort(),
      badge: { ...badge(primary, hits), is_multi: true }, claim: primary,
      results: hits.map(brief), related: { out: rel.out.map(brief), in: rel.in.map(brief) },
      draft_patch: draftPatch(primary, rel), missing_anchor: false,
    };
  }

  window.AmadeiStatic = { prepare, explain, ask, OPEN_QUESTIONS };
})();
