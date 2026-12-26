#!/usr/bin/env python3
"""Read-only local bridge for the Amadei Evidence Presenter.

Serves the single-page presenter in app/presenter/ plus a deterministic,
ledger-grounded Q&A API. No mutations, no external network calls, no LLM
required. Run from the repository root:

    python3 app/presenter/bridge.py
    # then open http://127.0.0.1:8765/

API:
  GET /api/ledger?today=YYYY-MM-DD
  GET /api/explain?claim_id=CLM-116&today=YYYY-MM-DD
  GET /api/ask?q=...&today=YYYY-MM-DD
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

PRESENTER = Path(__file__).resolve().parent
ROOT = PRESENTER.parents[1]
SCRIPTS = ROOT / "scripts"
for path in (str(ROOT), str(SCRIPTS)):
    if path not in sys.path:
        sys.path.insert(0, path)

from check_claims import load_jsonl, parse_bib_keys  # noqa: E402
from export_presenter import build_export, enrich_claim  # noqa: E402
from report import SOURCE_TIERS  # noqa: E402

# Scene routing and highlight targets. Anything not mapped gets the generic
# claim-card scene.
SCENE_BY_RANGE = (
    (107, 127, "anktiva"),
    (128, 139, "cellgemma"),
)
HIGHLIGHTS = {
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
}

OPEN_QUESTIONS = [
    {
        "id": "Q1",
        "label": "Direct SFDA SmPC",
        "question": "Can anyone supply a direct SFDA SmPC PDF or assessment report for the January 2026 Anktiva NSCLC approval?",
        "claim_ids": ["CLM-110", "CLM-113"],
    },
    {
        "id": "Q2",
        "label": "QUILT-3.055 tables",
        "question": "Is there a full peer-reviewed QUILT-3.055 publication with survival and safety tables?",
        "claim_ids": ["CLM-111", "CLM-112"],
    },
    {
        "id": "Q3",
        "label": "QUILT-2.023 status",
        "question": "Reconcile the terminated registry entry for QUILT-2.023 with the June 2026 ASCO abstract describing it as ongoing.",
        "claim_ids": ["CLM-116", "CLM-117"],
    },
    {
        "id": "Q4",
        "label": "ALC-surrogate critique",
        "question": "Any independent statistical critique of the ALC-surrogate and historical-control comparisons?",
        "claim_ids": ["CLM-110", "CLM-113", "CLM-114", "CLM-115"],
    },
]

PATCH_HINTS = {
    "CLM-110": "Attach a dated direct SFDA SmPC PDF or assessment report (not only the manufacturer HCP page); verify the baseline-ALC limitation wording and recheck_by.",
    "CLM-113": "Attach the direct SFDA SmPC or assessment report, and an independent statistical appraisal of on-treatment ALC responder bias.",
    "CLM-114": "Attach the WCLC 2024 presentation/poster or primary analysis; document the post hoc, no-multiplicity-adjustment caveat.",
    "CLM-115": "Verify the Freeman 2020 and Brueckl 2021 historical comparator citations in independent sources; add an independent methodological review.",
    "CLM-111": "Add a full peer-reviewed QUILT-3.055 publication or regulatory assessment with survival tables; otherwise keep source tier sponsor-only.",
    "CLM-112": "Add full peer-reviewed safety tables or a dated direct SFDA SmPC safety section.",
    "CLM-116": "Post QUILT-2.023 results on ClinicalTrials.gov (NCT03520686) or in a peer-reviewed paper; document why the registry says Terminated while the June 2026 ASCO abstract says ongoing.",
    "CLM-117": "Reconcile the stress-test abstract with registry status; attach the full paper/protocol/SAP and check subgroup multiplicity rules.",
    "CLM-129": "Independent replication of the 32-setting benchmark, including mean-shift and Rhaister baselines, before upgrading from preliminary preprint.",
    "CLM-133": "Track peer-reviewed publication and independent replication; update model-card limitation wording if revised.",
    "CLM-138": "Check Isomorphic Labs releases and ClinicalTrials.gov for a dated first-in-human trial; no funding-to-efficacy inference.",
}

STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has",
    "have", "how", "in", "is", "it", "of", "on", "or", "that", "the", "this",
    "to", "was", "what", "when", "where", "which", "who", "why", "with", "you",
    "your", "can", "does", "do", "did", "about", "into", "than", "then", "them",
    "these", "those", "will", "would", "could", "should", "please", "tell",
    "show", "explain", "give", "need", "needs", "more", "some", "any", "all",
    "not", "but", "if", "on", "up", "out", "so", "we", "i", "me", "my", "our",
}


def _today(value: str | None) -> dt.date:
    if not value:
        return dt.date.today()
    try:
        return dt.date.fromisoformat(value)
    except ValueError:
        return dt.date.today()


def _scene_for(cid: str) -> str:
    try:
        n = int(cid.split("-")[1])
    except (IndexError, ValueError):
        return "claim"
    for lo, hi, scene in SCENE_BY_RANGE:
        if lo <= n <= hi:
            return scene
    return "claim"


def _brief(c: dict) -> dict:
    return {
        "id": c["id"],
        "track": c["track"],
        "claim": c["claim"],
        "grade": c["grade"],
        "status": c["status"],
        "source_tier": c["tier_label"],
        "sponsor_only": c["sponsor_only"],
        "stale": c["stale"],
        "staleness": c["staleness"],
        "as_of": c.get("as_of"),
        "recheck_by": c.get("recheck_by"),
        "notes": c.get("notes", ""),
        "sources": c.get("sources", []),
    }


def _badge(c: dict | None, multi: list[dict] | None = None) -> dict:
    if c is not None:
        return {
            "tier_label": c["tier_label"],
            "sponsor_only": c["sponsor_only"],
            "stale": c["stale"],
            "staleness": c["staleness"],
            "as_of": c.get("as_of"),
            "recheck_by": c.get("recheck_by"),
            "grade": c["grade"],
            "status": c["status"],
            "is_multi": False,
        }
    if multi:
        sponsor_only = all(x["sponsor_only"] for x in multi)
        stale = any(x["stale"] for x in multi)
        labels = sorted({x["tier_label"] for x in multi})
        return {
            "tier_label": "SPONSOR-ONLY" if sponsor_only else " + ".join(labels),
            "sponsor_only": sponsor_only,
            "stale": stale,
            "staleness": "stale" if stale else "multi",
            "as_of": max((x.get("as_of") or "") for x in multi) or None,
            "recheck_by": min((x.get("recheck_by") or "9999-12-31") for x in multi),
            "grade": "/".join(sorted({x["grade"] for x in multi})),
            "status": "/".join(sorted({x["status"] for x in multi})),
            "is_multi": True,
        }
    return {
        "tier_label": "NO CLAIM SELECTED",
        "sponsor_only": False,
        "stale": False,
        "staleness": "none",
        "as_of": None,
        "recheck_by": None,
        "grade": None,
        "status": None,
        "is_multi": False,
    }


def _draft_patch(primary: dict, related: dict, query: str) -> str | None:
    cid = primary["id"]
    hint = PATCH_HINTS.get(cid)
    if not hint and not (related.get("out") or related.get("in")):
        return None
    lines = [
        "# DRAFT VERIFICATION PATCH — NOT APPLIED",
        "# Human review required. No ledger file was modified by this presenter.",
        f"claim_id: {cid}",
        f"current_grade_status: {primary['grade']} / {primary['status']}",
        f"recheck_by: {primary.get('recheck_by') or 'not set'}",
        f"needed_primary_artifact: {hint or 'A dated primary artifact that directly addresses the claim or resolves the linked contradiction.'}",
    ]
    if related.get("out") or related.get("in"):
        edge_ids = sorted({*(x["id"] for x in related.get("out", [])), *(x["id"] for x in related.get("in", []))})
        lines.append(f"related_edges: {cid} <-> {', '.join(edge_ids)}")
    lines += [
        "suggested_procedure:",
        "  1. Add the dated primary artifact to data/sources.bib (or link the existing one).",
        "  2. Update the claim only after evidence lands; keep grade/status aligned with docs/EVIDENCE_RUBRIC.md.",
        "  3. Set as_of to the retrieval date and recheck_by to the next review date.",
        "  4. Run: python3 scripts/check_claims.py && python3 scripts/report.py && python3 scripts/check_staleness.py && python3 -m unittest discover -s tests -v",
    ]
    if cid in {"CLM-116", "CLM-117"}:
        lines.append("conflict_note: CLM-116 (registry: terminated, no results posted) vs CLM-117 (ASCO 2026: 'ongoing', exploratory analysis). Both edges are reciprocal in the ledger.")
    return "\n".join(lines)


def _related(c: dict, by_id: dict[str, dict]) -> dict:
    out_ids = [x for x in c.get("contradicts", []) if x in by_id]
    incoming = [x for x in by_id.values() if c["id"] in x.get("contradicts", [])]
    return {
        "out": [by_id[x] for x in out_ids],
        "in": incoming,
    }


def _spoken_for(c: dict, related: dict) -> str:
    parts: list[str] = []
    if c["stale"]:
        parts.append(
            f"Warning: this claim is stale — it passed its recheck-by date of {c.get('recheck_by')}."
        )
    if c["sponsor_only"]:
        parts.append(
            f"Source warning: {c['id']} is sponsor-only; it still needs an independent anchor."
        )
    parts.append(
        f"{c['id']} is a Track {c['track']} claim, grade {c['grade']}, status {c['status']}: {c['claim']}"
    )
    out = related.get("out", [])
    incoming = related.get("in", [])
    if out or incoming:
        edges = []
        for x in out:
            edges.append(f"points to {x['id']} ({x['grade']}/{x['status']}): {x['claim']}")
        for x in incoming:
            edges.append(f"is pointed to by {x['id']} ({x['grade']}/{x['status']}): {x['claim']}")
        parts.append("Contradiction edge: " + "; ".join(edges[:3]) + ".")
    if c.get("notes"):
        notes = c["notes"]
        parts.append("Caveat: " + (notes[:300] + ("…" if len(notes) > 300 else "")))
    if c.get("recheck_by"):
        parts.append(f"Next recheck: {c['recheck_by']}.")
    return " ".join(parts)


def _explain_response(c: dict, by_id: dict[str, dict], query: str = "") -> dict:
    related = _related(c, by_id)
    scene = _scene_for(c["id"])
    highlights = HIGHLIGHTS.get(c["id"], ["claim-card"])
    claim_ids = [c["id"], *sorted({x["id"] for x in related["out"] + related["in"]})]
    draft = None
    if not c["grade"] == "F":
        draft = _draft_patch(c, related, query)
    return {
        "status": "ok",
        "query": query or None,
        "spoken_text": _spoken_for(c, related),
        "claim_ids": claim_ids,
        "primary_claim": c["id"],
        "scene": scene,
        "highlight_targets": highlights,
        "badge": _badge(c),
        "claim": c,
        "results": [_brief(c), *[_brief(x) for x in related["out"] + related["in"]]],
        "related": {
            "out": [_brief(x) for x in related["out"]],
            "in": [_brief(x) for x in related["in"]],
        },
        "draft_patch": draft,
        "missing_anchor": False,
    }


def _tokenize(text: str) -> list[str]:
    return [w for w in re.findall(r"[a-z0-9][a-z0-9\-]{1,}", text.lower()) if w not in STOPWORDS]


def _keyword_rank(q: str, claims: list[dict]) -> list[tuple[int, dict]]:
    tokens = _tokenize(q)
    if not tokens:
        return []
    scored: list[tuple[int, dict]] = []
    for c in claims:
        fields = (
            (c.get("claim", "").lower(), 4),
            (c.get("notes", "").lower(), 3),
            (c["id"].lower(), 3),
        )
        score = 0
        for tok in tokens:
            for text, weight in fields:
                score += weight * text.count(tok)
        if score:
            scored.append((score, c))
    scored.sort(key=lambda item: (-item[0], item[1]["id"]))
    return scored


def _missing_response(q: str, today: dt.date) -> dict:
    return {
        "status": "missing_anchor",
        "query": q or None,
        "spoken_text": (
            "I can only answer from the ledger. I found no anchored claim for that question, "
            "so this is a missing-anchor state. Try a claim ID such as CLM-116, or one of the "
            "open-question chips."
        ),
        "claim_ids": [],
        "primary_claim": None,
        "scene": "claim",
        "highlight_targets": [],
        "badge": {
            "tier_label": "MISSING ANCHOR",
            "sponsor_only": False,
            "stale": False,
            "staleness": "missing",
            "as_of": None,
            "recheck_by": None,
            "grade": None,
            "status": None,
            "is_multi": False,
        },
        "claim": None,
        "results": [],
        "related": {"out": [], "in": []},
        "draft_patch": None,
        "missing_anchor": True,
    }


def _ask_response(q: str, today: dt.date) -> dict:
    claims = [enrich_claim(c, today) for c in load_jsonl(ROOT / "data" / "claims.jsonl")]
    by_id = {c["id"]: c for c in claims}
    q = (q or "").strip()
    if not q:
        return _missing_response(q, today)

    ids = [m.upper() for m in re.findall(r"CLM-\d+", q, re.IGNORECASE)]
    ids = [i for i in dict.fromkeys(ids) if i in by_id]

    if ids:
        primary = by_id[ids[0]]
        if len(ids) >= 2:
            second = by_id[ids[1]]
            relation = "does not directly link to" if second["id"] not in primary.get("contradicts", []) and primary["id"] not in second.get("contradicts", []) else "is linked by a contradiction edge to"
            text = (
                f"{primary['id']} {relation} {second['id']}. "
                f"{primary['id']}: {primary['claim']} "
                f"{second['id']}: {second['claim']} "
                f"Recheck dates: {primary.get('recheck_by') or 'not set'} and {second.get('recheck_by') or 'not set'}."
            )
            related = _related(primary, by_id)
            draft = _draft_patch(primary, related, q)
            return {
                "status": "ok",
                "query": q,
                "spoken_text": text,
                "claim_ids": ids,
                "primary_claim": primary["id"],
                "scene": _scene_for(primary["id"]),
                "highlight_targets": sorted(set(HIGHLIGHTS.get(primary["id"], ["claim-card"]) + HIGHLIGHTS.get(second["id"], []))),
                "badge": _badge(primary, multi=[primary, second]),
                "claim": primary,
                "results": [_brief(primary), _brief(second)],
                "related": {"out": [_brief(x) for x in related["out"]], "in": [_brief(x) for x in related["in"]]},
                "draft_patch": draft,
                "missing_anchor": False,
            }
        return _explain_response(primary, by_id, query=q)

    if re.search(r"sponsor|provenance|dependency|independent anchor|source tier", q, re.IGNORECASE):
        hits = [c for c in claims if c["sponsor_only"]]
        if hits:
            names = ", ".join(c["id"] for c in hits)
            text = (
                f"{len(hits)} Anktiva-cluster claims are sponsor-only: {names}. "
                "They rely only on sponsor-linked or company sources and need independent anchors before their 2027-03-26 recheck."
            )
            return {
                "status": "ok",
                "query": q,
                "spoken_text": text,
                "claim_ids": [c["id"] for c in hits],
                "primary_claim": hits[0]["id"],
                "scene": _scene_for(hits[0]["id"]),
                "highlight_targets": sorted({t for c in hits for t in HIGHLIGHTS.get(c["id"], [])}),
                "badge": _badge(None, multi=hits),
                "claim": hits[0],
                "results": [_brief(c) for c in hits],
                "related": {"out": [], "in": []},
                "draft_patch": None,
                "missing_anchor": False,
            }

    if re.search(r"stale|overdue|recheck|past due", q, re.IGNORECASE):
        overdue = [c for c in claims if c["stale"]]
        monitored = [c for c in claims if c["has_recheck_window"]]
        if overdue:
            names = ", ".join(c["id"] for c in overdue)
            text = f"As of {today.isoformat()}, {len(overdue)} monitored claim(s) are past recheck_by: {names}. Do not summarize them as current."
            return {
                "status": "ok",
                "query": q,
                "spoken_text": text,
                "claim_ids": [c["id"] for c in overdue],
                "primary_claim": overdue[0]["id"],
                "scene": _scene_for(overdue[0]["id"]),
                "highlight_targets": sorted({t for c in overdue for t in HIGHLIGHTS.get(c["id"], ["claim-card"])}),
                "badge": _badge(overdue[0], multi=overdue),
                "claim": overdue[0],
                "results": [_brief(c) for c in overdue],
                "related": {"out": [], "in": []},
                "draft_patch": None,
                "missing_anchor": False,
            }
        text = (
            f"As of {today.isoformat()}, {len(monitored)} claims carry as_of/recheck_by windows and 0 are overdue. "
            "The earliest recheck dates are 2027-01-31 (time-sensitive regulatory claims) and 2027-03-26."
        )
        return {
            "status": "ok",
            "query": q,
            "spoken_text": text,
            "claim_ids": [],
            "primary_claim": None,
            "scene": "claim",
            "highlight_targets": [],
            "badge": {
                "tier_label": f"{len(monitored)} MONITORED · 0 OVERDUE",
                "sponsor_only": False,
                "stale": False,
                "staleness": "scheduled",
                "as_of": today.isoformat(),
                "recheck_by": None,
                "grade": None,
                "status": None,
                "is_multi": True,
            },
            "claim": None,
            "results": [],
            "related": {"out": [], "in": []},
            "draft_patch": None,
            "missing_anchor": False,
        }

    if re.search(r"open question|missing|gap|anchor|unknown|what would|flip|resolve", q, re.IGNORECASE):
        related_claim = by_id.get("CLM-116")
        draft = _draft_patch(related_claim, _related(related_claim, by_id), q) if related_claim else None
        open_text = "Open anchor requests from the reviewer brief: " + " ".join(
            f"{x['id']}: {x['question']}" for x in OPEN_QUESTIONS
        )
        return {
            "status": "ok",
            "query": q,
            "spoken_text": open_text,
            "claim_ids": sorted({cid for x in OPEN_QUESTIONS for cid in x["claim_ids"]}),
            "primary_claim": "CLM-116",
            "scene": "anktiva",
            "highlight_targets": ["quilt2023", "conflict", "ksa-label", "quilt3055", "alc-bar"],
            "badge": _badge(related_claim),
            "claim": related_claim,
            "results": [_brief(by_id[cid]) for cid in sorted({cid for x in OPEN_QUESTIONS for cid in x["claim_ids"]}) if cid in by_id],
            "related": {"out": [_brief(x) for x in _related(related_claim, by_id)["out"]] if related_claim else [], "in": []},
            "draft_patch": draft,
            "missing_anchor": False,
        }

    ranked = _keyword_rank(q, claims)
    if not ranked:
        return _missing_response(q, today)
    # Keep only meaningfully matched claims (top score at least 1; group close).
    top_score = ranked[0][0]
    hits = [c for score, c in ranked if score >= max(1, int(top_score * 0.5))][:4]
    if not hits:
        return _missing_response(q, today)
    primary = hits[0]
    related = _related(primary, by_id)
    if len(hits) == 1:
        resp = _explain_response(primary, by_id, query=q)
        resp["query"] = q
        return resp
    text = (
        f"Matched {len(hits)} ledger claims: "
        + " | ".join(f"{c['id']} ({c['grade']}/{c['status']}): {c['claim']}" for c in hits)
        + f" Next recheck: {primary.get('recheck_by') or 'not set'}."
    )
    return {
        "status": "ok",
        "query": q,
        "spoken_text": text,
        "claim_ids": [c["id"] for c in hits],
        "primary_claim": primary["id"],
        "scene": _scene_for(primary["id"]),
        "highlight_targets": sorted({t for c in hits for t in HIGHLIGHTS.get(c["id"], ["claim-card"])}),
        "badge": _badge(primary, multi=hits),
        "claim": primary,
        "results": [_brief(c) for c in hits],
        "related": {"out": [_brief(x) for x in related["out"]], "in": [_brief(x) for x in related["in"]]},
        "draft_patch": _draft_patch(primary, related, q),
        "missing_anchor": False,
    }


class PresenterHandler(BaseHTTPRequestHandler):
    server_version = "AmadeiPresenter/0.1"

    def log_message(self, fmt: str, *args) -> None:  # noqa: N802
        if self.server.verbose:  # type: ignore[attr-defined]
            super().log_message(fmt, *args)

    def _send(self, status: int, body: bytes, content_type: str, cache: bool = False) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        if not cache:
            self.send_header("Cache-Control", "no-store")
        else:
            self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(body)

    def _json(self, payload: dict, status: int = 200) -> None:
        self._send(status, json.dumps(payload, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        today = _today((params.get("today") or [None])[0])
        path = unquote(parsed.path)

        if path == "/api/ledger":
            self._json(build_export(ROOT, today))
            return
        if path == "/api/explain":
            cid = (params.get("claim_id") or [""])[0].upper()
            claims = load_jsonl(ROOT / "data" / "claims.jsonl")
            by_id = {c["id"]: enrich_claim(c, today) for c in claims}
            if cid not in by_id:
                self._json({"error": "unknown claim_id", "claim_id": cid}, status=404)
                return
            self._json(_explain_response(by_id[cid], by_id, query=f"explain {cid}"))
            return
        if path == "/api/ask":
            q = (params.get("q") or [""])[0]
            self._json(_ask_response(q, today))
            return
        if path == "/api/meta":
            export = build_export(ROOT, today)
            self._json({"meta": export["meta"], "open_questions": OPEN_QUESTIONS})
            return
        if path == "/favicon.ico":
            self._send(204, b"", "image/x-icon")
            return

        rel = "index.html" if path in {"/", ""} else path.lstrip("/")
        if rel.startswith("app/presenter/"):
            rel = rel[len("app/presenter/"):]
        file_path = (PRESENTER / rel).resolve()
        try:
            file_path.relative_to(PRESENTER.resolve())
        except ValueError:
            self._send(403, b"forbidden", "text/plain; charset=utf-8")
            return
        if not file_path.is_file():
            self._send(404, b"not found", "text/plain; charset=utf-8")
            return
        ctype = {
            ".html": "text/html; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".js": "application/javascript; charset=utf-8",
            ".json": "application/json; charset=utf-8",
            ".webp": "image/webp",
            ".png": "image/png",
            ".svg": "image/svg+xml",
            ".md": "text/markdown; charset=utf-8",
        }.get(file_path.suffix.lower(), "application/octet-stream")
        self._send(200, file_path.read_bytes(), ctype, cache=True)


class PresenterServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

    def __init__(self, addr, handler, verbose: bool = False):
        self.verbose = verbose
        super().__init__(addr, handler)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--verbose", action="store_true")
    args = parser.parse_args(argv)

    server = PresenterServer((args.host, args.port), PresenterHandler, verbose=args.verbose)
    url = f"http://{args.host}:{args.port}/"
    print(f"Amadei Evidence Presenter — read-only ledger bridge")
    print(f"Open: {url}")
    print("API: /api/ledger, /api/explain?claim_id=CLM-116, /api/ask?q=sponsor-only")
    print("Ctrl-C to stop. No claim files are written by this server.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
