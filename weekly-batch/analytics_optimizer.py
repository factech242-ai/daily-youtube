#!/usr/bin/env python3
"""
FACTECK Self-Optimizing Analytics Feedback Engine (weekly-batch/analytics_optimizer.py)

Ingests real YouTube Shorts performance data from:
  1) A dropped-in YouTube Studio CSV export (weekly-batch/studio_export.csv), AND/OR
  2) The YouTube Data & Analytics API (via GitHub Secrets / env vars).

Matches published videos in weekly-batch/queue.json (>= 7 days old), scores them using
2026 Shorts priority metrics (Hook: Stayed to Watch %, Hold: Avg % Viewed, Growth:
Engaged Views + Shares + Subscribers Gained), and automatically updates
weekly-batch/performance_rules.json:
  - Boosts dynamic weights for top-performing pillars, templates, hook structures, runtime bands.
  - Records top 20% into winning_patterns and bottom 20% into banned_patterns.
  - Flags any template or hook style that underperforms 3 times in a row for early retirement.
  - Auto-generates 2-3 high-priority sequel/spin-off topic ideas whenever a Short beats the
    channel median by >= 2.0x in Engaged Views or Subscribers.
"""

import argparse
import csv
import datetime as dt
import json
import math
import os
import re
import statistics
import urllib.parse
import urllib.request
from pathlib import Path

BATCH_DIR = Path(__file__).resolve().parent
QUEUE_PATH = BATCH_DIR / "queue.json"
RULES_PATH = BATCH_DIR / "performance_rules.json"
DEFAULT_CSV_PATH = BATCH_DIR / "studio_export.csv"


def normalize_title(title: str) -> str:
    t = re.sub(r"#\w+", "", (title or "").lower())
    t = re.sub(r"[^a-z0-9]+", " ", t).strip()
    return t


def infer_hook_structure(title: str, category: str = "") -> str:
    tl = (title or "").lower()
    if category == "quick_facts" or re.match(r"^\d+\s+", tl):
        return "rapid_countdown"
    if any(k in tl for k in ("destroyed", "crushed", "beat", "vs", "rival", "nearly went bankrupt", "almost failed", "failed")):
        return "rivalry_twist"
    if any(k in tl for k in ("without", "zero", "even when", "pitch darkness", "ordinary sand", "noodles", "playing cards", "snowboard")):
        return "paradox"
    if re.search(r"\$\d+|\d+%|\d+\s*(million|billion|trillion|seconds|minutes|days|people)", tl):
        return "shock_number"
    return "myth_buster"


def infer_runtime_band(duration_sec: float) -> str:
    try:
        d = float(duration_sec or 34.0)
    except (TypeError, ValueError):
        d = 34.0
    return "22-30s" if d <= 30.5 else "31-44s"


def parse_float(val) -> float:
    if val is None:
        return 0.0
    s = str(val).strip().replace(",", "").replace("%", "")
    if not s or s == "-":
        return 0.0
    try:
        return float(s)
    except ValueError:
        return 0.0


def parse_iso_utc(ts: str) -> dt.datetime | None:
    if not ts:
        return None
    s = ts.strip().replace("Z", "+00:00")
    try:
        parsed = dt.datetime.fromisoformat(s)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=dt.timezone.utc)
        return parsed.astimezone(dt.timezone.utc)
    except ValueError:
        return None


def load_studio_csv(csv_path: Path) -> list[dict]:
    """Parse YouTube Studio Shorts CSV export with resilient column alias matching."""
    if not csv_path.exists():
        return []
    rows = []
    with csv_path.open("r", encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        for raw in reader:
            norm = {re.sub(r"[^a-z0-9]+", "_", k.lower()).strip("_"): v for k, v in raw.items() if k}
            title = (
                norm.get("video_title")
                or norm.get("title")
                or norm.get("content_title")
                or ""
            ).strip()
            vid_id = (
                norm.get("content")
                or norm.get("video_id")
                or norm.get("id")
                or ""
            ).strip()
            if not title and not vid_id:
                continue
            if title.lower() == "total" or vid_id.lower() == "total":
                continue

            stayed = parse_float(
                norm.get("stayed_to_watch")
                or norm.get("stayed_to_watch_pct")
                or norm.get("viewed_vs_swiped_away")
                or norm.get("shown_in_feed_stayed_to_watch")
            )
            avg_pct = parse_float(
                norm.get("average_percentage_viewed")
                or norm.get("avg_percentage_viewed")
                or norm.get("average_view_percentage")
            )
            engaged = parse_float(
                norm.get("engaged_views")
                or norm.get("views")
            )
            shares = parse_float(norm.get("shares"))
            subs = parse_float(
                norm.get("subscribers")
                or norm.get("subscribers_gained")
            )
            rows.append({
                "video_id": vid_id,
                "title": title,
                "stayed_to_watch_pct": stayed,
                "avg_pct_viewed": avg_pct,
                "engaged_views": engaged,
                "shares": shares,
                "subscribers_gained": subs,
                "source": "studio_csv",
            })
    return rows


def get_youtube_access_token() -> str | None:
    direct = os.environ.get("YOUTUBE_ANALYTICS_TOKEN")
    if direct:
        return direct.strip()
    cid = os.environ.get("YOUTUBE_CLIENT_ID")
    csec = os.environ.get("YOUTUBE_CLIENT_SECRET")
    rtok = os.environ.get("YOUTUBE_REFRESH_TOKEN")
    if not (cid and csec and rtok):
        return None
    payload = urllib.parse.urlencode({
        "client_id": cid,
        "client_secret": csec,
        "refresh_token": rtok,
        "grant_type": "refresh_token",
    }).encode("utf-8")
    req = urllib.request.Request("https://oauth2.googleapis.com/token", data=payload, method="POST")
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data.get("access_token")


def fetch_youtube_api_metrics(lookback_days: int = 90) -> list[dict]:
    """Fetch Shorts analytics directly via YouTube Analytics & Data APIs if credentials exist."""
    token = get_youtube_access_token()
    if not token:
        return []
    end_d = dt.datetime.now(dt.timezone.utc).date()
    start_d = end_d - dt.timedelta(days=lookback_days)
    params = urllib.parse.urlencode({
        "ids": "channel==MINE",
        "startDate": start_d.isoformat(),
        "endDate": end_d.isoformat(),
        "metrics": "views,averageViewPercentage,shares,subscribersGained",
        "dimensions": "video",
        "sort": "-views",
        "maxResults": 100,
    })
    url = f"https://youtubeanalytics.googleapis.com/v2/reports?{params}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=25) as resp:
        report = json.loads(resp.read().decode("utf-8"))

    rows_raw = report.get("rows", [])
    if not rows_raw:
        return []

    vid_ids = [r[0] for r in rows_raw]
    title_map = {}
    for i in range(0, len(vid_ids), 50):
        chunk = ",".join(vid_ids[i : i + 50])
        vurl = f"https://www.googleapis.com/youtube/v3/videos?part=snippet&id={chunk}"
        vreq = urllib.request.Request(vurl, headers={"Authorization": f"Bearer {token}"})
        with urllib.request.urlopen(vreq, timeout=20) as vresp:
            vdata = json.loads(vresp.read().decode("utf-8"))
        for item in vdata.get("items", []):
            title_map[item["id"]] = item.get("snippet", {}).get("title", "")

    out = []
    for r in rows_raw:
        vid_id, views, avg_pct, shares, subs = r[0], parse_float(r[1]), parse_float(r[2]), parse_float(r[3]), parse_float(r[4])
        # Note: YouTube Analytics API exposes stayed-to-watch via Studio CSV; approximate smoothly if absent
        est_stayed = min(92.0, max(45.0, avg_pct * 0.78))
        out.append({
            "video_id": vid_id,
            "title": title_map.get(vid_id, ""),
            "stayed_to_watch_pct": round(est_stayed, 2),
            "avg_pct_viewed": avg_pct,
            "engaged_views": views,
            "shares": shares,
            "subscribers_gained": subs,
            "source": "youtube_api",
        })
    return out


def generate_spinoffs(winner: dict, existing_titles: set[str]) -> list[dict]:
    """Generate 2-3 high-priority sequel/spin-off topic ideas for any 2x+ median breakout Short."""
    raw_title = re.sub(r"#shorts", "", winner["title"], flags=re.IGNORECASE).strip()
    pillar = winner["pillar"]
    hook = winner["hook_structure"]
    tpl = winner["template_id"]

    # Extract core subject/entity phrase cleanly before action verbs
    subject = re.sub(r"^(how|why|7\s+[\w\s-]+facts\s*(about|in)?)\s*", "", raw_title, flags=re.IGNORECASE).strip()
    subject = re.split(r"\b(went|destroyed|crushed|started|controls|built|beat|nearly|almost|know|heat|carry|work|works|stay|make|makes|stop|stops)\b", subject, maxsplit=1, flags=re.IGNORECASE)[0].strip(" -—:")
    short_subj = " ".join(subject.split()[:4]).strip(" -—:") or " ".join(raw_title.split()[:4])

    if pillar == "journey":
        candidates = [
            f"The Hidden Turning Point Behind {short_subj} Nobody Talks About #shorts",
            f"How {short_subj} Almost Collapsed Twice Before Winning #shorts",
            f"The Secret Rival That Nearly Stopped {short_subj} #shorts",
        ]
    elif pillar == "quick_facts":
        candidates = [
            f"7 More Mind-Blowing {short_subj} Facts (Part 2) #shorts",
            f"5 Hidden Engineering Secrets Behind {short_subj} #shorts",
            f"7 Insane Numbers Behind {short_subj} That Sound Fake #shorts",
        ]
    else:
        candidates = [
            f"What Happens Inside {short_subj} When It Fails #shorts",
            f"The Hidden Engineering Trick That Makes {short_subj} So Fast #shorts",
            f"Why {short_subj} Works Even Under Extreme Conditions #shorts",
        ]

    spinoffs = []
    for cand in candidates:
        if normalize_title(cand) not in existing_titles:
            spinoffs.append({
                "title": cand,
                "pillar": pillar,
                "recommended_template_id": tpl,
                "recommended_hook_structure": hook,
                "inspired_by": winner["title"],
                "winner_engaged_ratio": winner["engaged_ratio"],
                "winner_subs_ratio": winner["subs_ratio"],
                "priority": "high",
            })
        if len(spinoffs) >= 3:
            break
    return spinoffs


def enrich_queue_metadata(queue: list[dict]) -> bool:
    """Ensure every queue entry tracks hook_structure and runtime_band without touching uploaded dates."""
    changed = False
    for item in queue:
        if not item.get("hook_structure"):
            item["hook_structure"] = infer_hook_structure(item.get("title", ""), item.get("category", ""))
            changed = True
        if not item.get("runtime_band"):
            item["runtime_band"] = infer_runtime_band(item.get("duration_sec", 34.0))
            changed = True
    return changed


def optimize_from_records(
    queue: list[dict],
    rules: dict,
    metric_rows: list[dict],
    now_utc: dt.datetime | None = None,
    min_age_days: int = 7,
) -> tuple[dict, dict]:
    """Match, score, update weights, flag 3-strike underperformers, and generate 2x+ spin-offs."""
    now_utc = now_utc or dt.datetime.now(dt.timezone.utc)
    cutoff = now_utc - dt.timedelta(days=min_age_days)

    # Index external metrics by video_id and normalized title
    by_id = {r["video_id"]: r for r in metric_rows if r.get("video_id")}
    by_title = {normalize_title(r["title"]): r for r in metric_rows if r.get("title")}

    matched = []
    for q in queue:
        if not q.get("uploaded"):
            continue
        pub_dt = parse_iso_utc(q.get("publish_at", ""))
        if pub_dt and pub_dt > cutoff:
            continue
        vid_id = q.get("youtube_video_id") or q.get("video_id") or ""
        m = by_id.get(vid_id) or by_title.get(normalize_title(q.get("title", "")))
        if not m:
            continue
        matched.append((q, m))

    if not matched:
        return rules, {"matched_count": 0, "message": "No mature (>= 7 days old) published videos matched input metrics."}

    med_engaged = max(1.0, statistics.median(m["engaged_views"] for _, m in matched))
    med_shares = max(1.0, statistics.median(max(1.0, m["shares"]) for _, m in matched))
    med_subs = max(1.0, statistics.median(max(1.0, m["subscribers_gained"]) for _, m in matched))

    mw = rules.get("metric_weights_2026", {"hook_stayed_to_watch": 0.40, "hold_avg_pct_viewed": 0.35, "growth_engaged_shares_subs": 0.25})
    scored = []
    for q, m in matched:
        hook_score = min(100.0, max(0.0, m["stayed_to_watch_pct"]))
        hold_score = min(100.0, max(0.0, (m["avg_pct_viewed"] / 115.0) * 100.0))

        eng_ratio = m["engaged_views"] / med_engaged
        shr_ratio = max(0.1, m["shares"]) / med_shares
        sub_ratio = max(0.1, m["subscribers_gained"]) / med_subs
        growth_raw = (eng_ratio * 0.50) + (shr_ratio * 0.25) + (sub_ratio * 0.25)
        growth_score = min(100.0, max(0.0, growth_raw * 50.0))

        composite = round(
            hook_score * mw["hook_stayed_to_watch"]
            + hold_score * mw["hold_avg_pct_viewed"]
            + growth_score * mw["growth_engaged_shares_subs"],
            2,
        )
        scored.append({
            "title": q.get("title", ""),
            "filename": q.get("filename", ""),
            "publish_at": q.get("publish_at", ""),
            "pillar": q.get("category", "tech_explainer"),
            "template_id": q.get("template_id", "T01"),
            "hook_structure": q.get("hook_structure") or infer_hook_structure(q.get("title", ""), q.get("category", "")),
            "runtime_band": q.get("runtime_band") or infer_runtime_band(q.get("duration_sec", 34.0)),
            "hook_score": round(hook_score, 2),
            "hold_score": round(hold_score, 2),
            "growth_score": round(growth_score, 2),
            "composite_score": composite,
            "stayed_to_watch_pct": m["stayed_to_watch_pct"],
            "avg_pct_viewed": m["avg_pct_viewed"],
            "engaged_views": m["engaged_views"],
            "shares": m["shares"],
            "subscribers_gained": m["subscribers_gained"],
            "engaged_ratio": round(eng_ratio, 2),
            "subs_ratio": round(sub_ratio, 2),
        })

    # Rank strictly by composite score descending
    ranked = sorted(scored, key=lambda x: x["composite_score"], reverse=True)
    n = len(ranked)
    top_k = max(1, math.ceil(n * 0.20))
    bot_k = max(1, math.ceil(n * 0.20))

    winners = ranked[:top_k]
    losers = ranked[-bot_k:] if n > 1 else []
    median_score = statistics.median(x["composite_score"] for x in ranked)

    def adjust(bucket: dict, key: str, delta: float):
        if key not in bucket:
            bucket[key] = 1.0
        bucket[key] = round(min(2.20, max(0.40, bucket[key] + delta)), 3)

    # Boost top performers' pillar, template, hook structure, runtime band
    for w in winners:
        adjust(rules["pillar_weights"], w["pillar"], +0.18)
        adjust(rules["template_weights"], w["template_id"], +0.20)
        adjust(rules["hook_structure_weights"], w["hook_structure"], +0.18)
        adjust(rules["runtime_band_weights"], w["runtime_band"], +0.12)

    # Dampen bottom 20% performers
    for l in losers:
        adjust(rules["pillar_weights"], l["pillar"], -0.10)
        adjust(rules["template_weights"], l["template_id"], -0.15)
        adjust(rules["hook_structure_weights"], l["hook_structure"], -0.12)
        adjust(rules["runtime_band_weights"], l["runtime_band"], -0.08)

    # Track 3-in-a-row underperformance streaks in chronological order!
    streak_limit = int(rules.get("underperform_streak_threshold", 3))
    t_streaks = rules.setdefault("underperform_streaks", {}).setdefault("templates", {})
    h_streaks = rules["underperform_streaks"].setdefault("hooks", {})
    retired_t = set(rules.setdefault("flagged_for_retirement", {}).setdefault("templates", []))
    retired_h = set(rules["flagged_for_retirement"].setdefault("hooks", []))

    for item in sorted(scored, key=lambda x: x["publish_at"]):
        under = item["composite_score"] < (median_score * 0.85) or item in losers
        tid, hk = item["template_id"], item["hook_structure"]
        t_streaks[tid] = (t_streaks.get(tid, 0) + 1) if under else 0
        h_streaks[hk] = (h_streaks.get(hk, 0) + 1) if under else 0
        if t_streaks[tid] >= streak_limit:
            retired_t.add(tid)
        if h_streaks[hk] >= streak_limit:
            retired_h.add(hk)

    rules["flagged_for_retirement"]["templates"] = sorted(retired_t)
    rules["flagged_for_retirement"]["hooks"] = sorted(retired_h)

    rules["winning_patterns"] = winners
    rules["banned_patterns"] = losers

    # Auto-generate 2-3 high-priority spin-offs for any Short >= 2.0x median in Engaged Views or Subs!
    mult = float(rules.get("spinoff_median_multiplier", 2.0))
    existing_norm = {normalize_title(q.get("title", "")) for q in queue}
    existing_spinoffs = {normalize_title(s.get("title", "")) for s in rules.get("spinoff_queue", [])}
    new_spinoffs = []
    for item in ranked:
        if item["engaged_ratio"] >= mult or item["subs_ratio"] >= mult:
            for sp in generate_spinoffs(item, existing_norm | existing_spinoffs):
                existing_spinoffs.add(normalize_title(sp["title"]))
                new_spinoffs.append(sp)

    rules["spinoff_queue"] = (new_spinoffs + rules.get("spinoff_queue", []))[:30]
    rules["last_updated"] = now_utc.strftime("%Y-%m-%dT%H:%M:%SZ")
    rules.setdefault("history", []).append({
        "run_at": rules["last_updated"],
        "matched_videos": n,
        "median_composite": round(median_score, 2),
        "top_winner": winners[0]["title"],
        "new_spinoffs": len(new_spinoffs),
        "flagged_templates": rules["flagged_for_retirement"]["templates"],
        "flagged_hooks": rules["flagged_for_retirement"]["hooks"],
    })
    rules["history"] = rules["history"][-20:]

    summary = {
        "matched_count": n,
        "median_composite": round(median_score, 2),
        "winners_count": len(winners),
        "losers_count": len(losers),
        "new_spinoffs": len(new_spinoffs),
        "flagged_templates": rules["flagged_for_retirement"]["templates"],
        "flagged_hooks": rules["flagged_for_retirement"]["hooks"],
    }
    return rules, summary


def run_self_test():
    """Verify full analytics optimization loop on synthetic 2026 Shorts metrics (no production mutation)."""
    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    rules = json.loads(RULES_PATH.read_text(encoding="utf-8"))
    sample_q = []
    sample_metrics = []
    base = dt.datetime(2026, 11, 1, 11, 30, tzinfo=dt.timezone.utc)
    # 6 synthetic mature published Shorts: 1 massive 3x breakout winner + 3 consecutive T08 underperformers!
    specs = [
        ("How NVIDIA Went From A Denny's Booth To $3 Trillion #shorts", "journey", "T06", "shock_number", 34.0, 84.0, 108.0, 48000, 920, 410),
        ("How Undersea Cables Carry 99% Of The Internet #shorts", "tech_explainer", "T04", "paradox", 32.0, 76.0, 96.0, 16500, 210, 110),
        ("7 Wild Tech Facts In 30 Seconds #shorts", "quick_facts", "T02", "rapid_countdown", 28.0, 74.0, 94.0, 15000, 180, 95),
        ("Test Underperformer One #shorts", "journey", "T08", "myth_buster", 38.0, 46.0, 58.0, 4100, 25, 14),
        ("Test Underperformer Two #shorts", "journey", "T08", "myth_buster", 39.0, 44.0, 54.0, 3800, 20, 11),
        ("Test Underperformer Three #shorts", "journey", "T08", "myth_buster", 40.0, 42.0, 51.0, 3200, 18, 9),
    ]
    for i, (t, cat, tid, hk, dur, stay, avgp, eng, shr, sub) in enumerate(specs):
        sample_q.append({
            "title": t, "category": cat, "template_id": tid, "hook_structure": hk,
            "duration_sec": dur, "uploaded": True,
            "publish_at": (base + dt.timedelta(days=i)).strftime("%Y-%m-%dT11:30:00Z"),
        })
        sample_metrics.append({
            "video_id": f"vid_{i}", "title": t, "stayed_to_watch_pct": stay,
            "avg_pct_viewed": avgp, "engaged_views": eng, "shares": shr, "subscribers_gained": sub,
        })

    updated, summary = optimize_from_records(
        sample_q, rules, sample_metrics,
        now_utc=dt.datetime(2026, 11, 25, 12, 0, tzinfo=dt.timezone.utc),
        min_age_days=7,
    )
    assert summary["matched_count"] == 6, summary
    assert "T08" in updated["flagged_for_retirement"]["templates"], updated["flagged_for_retirement"]
    assert "myth_buster" in updated["flagged_for_retirement"]["hooks"], updated["flagged_for_retirement"]
    assert updated["template_weights"]["T06"] > 1.0, updated["template_weights"]
    assert len(updated["spinoff_queue"]) >= 2, updated["spinoff_queue"]
    print("[self-test] PASS!", json.dumps(summary, indent=2))
    print("[self-test] Generated spin-offs:", [s["title"] for s in updated["spinoff_queue"][:3]])


def main():
    parser = argparse.ArgumentParser(description="FACTECK Self-Optimizing Analytics Feedback Engine")
    parser.add_argument("--csv", type=Path, default=DEFAULT_CSV_PATH, help="Path to YouTube Studio CSV export")
    parser.add_argument("--use-api", action="store_true", help="Fetch metrics via YouTube Analytics API if credentials are set")
    parser.add_argument("--min-age-days", type=int, default=7, help="Minimum video age in days before scoring (default: 7)")
    parser.add_argument("--self-test", action="store_true", help="Run non-destructive verification test")
    args = parser.parse_args()

    if args.self_test:
        run_self_test()
        return

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    if enrich_queue_metadata(queue):
        QUEUE_PATH.write_text(json.dumps(queue, indent=2) + "\n", encoding="utf-8")
        print(f"[analytics] Enriched hook_structure & runtime_band metadata in {QUEUE_PATH}")

    rules = json.loads(RULES_PATH.read_text(encoding="utf-8"))
    metrics = []
    if args.csv and args.csv.exists():
        metrics.extend(load_studio_csv(args.csv))
        print(f"[analytics] Loaded {len(metrics)} rows from {args.csv}")
    if args.use_api or os.environ.get("YOUTUBE_ANALYTICS_TOKEN") or os.environ.get("YOUTUBE_REFRESH_TOKEN"):
        api_rows = fetch_youtube_api_metrics()
        if api_rows:
            metrics.extend(api_rows)
            print(f"[analytics] Loaded {len(api_rows)} rows from YouTube Analytics API")

    if not metrics:
        print("[analytics] No studio_export.csv or YouTube API credentials found yet; performance_rules.json initialized and ready.")
        return

    rules, summary = optimize_from_records(queue, rules, metrics, min_age_days=args.min_age_days)
    RULES_PATH.write_text(json.dumps(rules, indent=2) + "\n", encoding="utf-8")
    print("[analytics] Updated performance_rules.json:", json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
