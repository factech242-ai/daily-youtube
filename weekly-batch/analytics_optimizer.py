#!/usr/bin/env python3
"""
FACTECK Zero-Auth Public Channel Optimizer (yt-dlp powered)
===========================================================
Zero Google Cloud Console, zero OAuth tokens, zero API keys, zero GitHub Secrets.

Fetches the latest 50 public Shorts from https://www.youtube.com/@facteck-o8p/shorts
via `yt-dlp --skip-download --dump-json`, matches mature Shorts (>= 5 days old)
back to `weekly-batch/queue.json` (pillar, template_id, hook_style, runtime_band),
scores each video on composite Viral Score (Reach + Engagement), and updates
`weekly-batch/performance_rules.json`:

  - Boosts dynamic weights for top 20% winning pillars, templates, hooks, runtime bands
  - Flags any template or hook in the bottom 20% 3 times in a row for early retirement
  - Auto-queues 2-3 sequel / spin-off ideas whenever a Short beats channel median views by 2x+

Usage:
  python3 weekly-batch/analytics_optimizer.py
  python3 weekly-batch/analytics_optimizer.py --limit 50 --min-age 5
  python3 weekly-batch/analytics_optimizer.py --self-test
"""

from __future__ import annotations

import argparse
import json
import math
import re
import statistics
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
WEEKLY_DIR = REPO_ROOT / "weekly-batch"
QUEUE_PATH = WEEKLY_DIR / "queue.json"
RULES_PATH = WEEKLY_DIR / "performance_rules.json"

DEFAULT_CHANNEL_URL = "https://www.youtube.com/@facteck-o8p/shorts"
DEFAULT_LIMIT = 50
DEFAULT_MIN_AGE_DAYS = 5
SPINOFF_MULTIPLIER = 2.0
STREAK_RETIRE_THRESHOLD = 3


def normalize_title(text: str) -> str:
    """Strip #shorts, emojis, and punctuation for robust title matching."""
    t = (text or "").lower()
    t = re.sub(r"#\w+", " ", t)
    t = re.sub(r"[^a-z0-9\s]", " ", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def clean_subject_from_title(title: str) -> str:
    """Extract a clean human-readable topic subject for spin-off generation."""
    t = re.sub(r"#\w+", "", title or "")
    t = re.sub(r"[^\x20-\x7E]", "", t)  # strip emojis
    t = re.sub(r"\s+", " ", t).strip(" -:?!.")
    t = re.sub(r"^(how|why|the|what if|7 mind[- ]blowing|7 insane|7 crazy|7 surprising)\s+", "", t, flags=re.IGNORECASE)
    return t[:64].strip() or "This Tech Breakthrough"


def parse_upload_date(raw: str | None) -> datetime | None:
    if not raw:
        return None
    s = str(raw).strip()
    for fmt in ("%Y%m%d", "%Y-%m-%d", "%Y-%m-%dT%H:%M:%SZ"):
        try:
            dt = datetime.strptime(s[:len(fmt) + 2] if fmt == "%Y-%m-%dT%H:%M:%SZ" else s, fmt)
            return dt.replace(tzinfo=timezone.utc)
        except ValueError:
            continue
    try:
        return datetime.fromisoformat(s.replace("Z", "+00:00"))
    except ValueError:
        return None


def fetch_public_shorts(channel_url: str = DEFAULT_CHANNEL_URL, limit: int = DEFAULT_LIMIT) -> list[dict[str, Any]]:
    """Fetch public metadata for the latest N Shorts using zero-auth yt-dlp."""
    cmd = [
        "yt-dlp",
        "--skip-download",
        "--dump-json",
        "--playlist-end", str(limit),
        "--no-warnings",
        "--ignore-errors",
        channel_url,
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    videos: list[dict[str, Any]] = []
    for line in proc.stdout.splitlines():
        line = line.strip()
        if not line.startswith("{"):
            continue
        try:
            raw = json.loads(line)
        except json.JSONDecodeError:
            continue
        vid_id = str(raw.get("id") or "").strip()
        title = str(raw.get("title") or "").strip()
        if not vid_id and not title:
            continue
        videos.append({
            "id": vid_id,
            "title": title,
            "view_count": int(raw.get("view_count") or 0),
            "like_count": int(raw.get("like_count") or 0),
            "comment_count": int(raw.get("comment_count") or 0),
            "upload_date": str(raw.get("upload_date") or "").strip(),
            "duration": int(raw.get("duration") or 0),
        })
    if not videos and proc.returncode != 0:
        raise RuntimeError(f"yt-dlp failed (exit {proc.returncode}): {proc.stderr.strip()[:400]}")
    return videos


def default_rules() -> dict[str, Any]:
    return {
        "schema_version": "2.0",
        "engine": "zero_auth_yt_dlp_public_optimizer",
        "channel_url": DEFAULT_CHANNEL_URL,
        "last_updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "allocation_policy": {
            "proven_winners_and_spinoffs_pct": 50,
            "standard_rotation_pct": 30,
            "wildcard_experiments_pct": 20,
        },
        "min_video_age_days": DEFAULT_MIN_AGE_DAYS,
        "underperform_streak_threshold": STREAK_RETIRE_THRESHOLD,
        "spinoff_median_multiplier": SPINOFF_MULTIPLIER,
        "viral_score_weights": {
            "reach_vs_median_views": 0.50,
            "like_rate": 0.30,
            "comment_rate": 0.20,
        },
        "pillar_weights": {
            "journey": 1.0,
            "quick_facts": 1.0,
            "tech_explainer": 1.0,
        },
        "template_weights": {f"T{i:02d}": 1.0 for i in range(1, 11)},
        "hook_structure_weights": {
            "shock_number": 1.0,
            "paradox": 1.0,
            "rivalry_twist": 1.0,
            "myth_buster": 1.0,
            "rapid_countdown": 1.0,
        },
        "runtime_band_weights": {
            "22-30s": 1.0,
            "31-44s": 1.0,
        },
        "underperform_streaks": {
            "templates": {},
            "hooks": {},
        },
        "flagged_for_retirement": {
            "templates": [],
            "hooks": [],
        },
        "winning_patterns": [],
        "banned_patterns": [],
        "spinoff_queue": [],
        "public_snapshot": {},
        "history": [],
    }


def load_rules(path: Path = RULES_PATH) -> dict[str, Any]:
    base = default_rules()
    if not path.exists():
        return base
    existing = json.loads(path.read_text(encoding="utf-8"))
    for k, v in base.items():
        existing.setdefault(k, v)
    existing["schema_version"] = "2.0"
    existing["engine"] = "zero_auth_yt_dlp_public_optimizer"
    existing["channel_url"] = DEFAULT_CHANNEL_URL
    existing["min_video_age_days"] = DEFAULT_MIN_AGE_DAYS
    existing["viral_score_weights"] = base["viral_score_weights"]
    existing.pop("metric_weights_2026", None)
    return existing


def match_queue_entry(video: dict[str, Any], queue: list[dict[str, Any]]) -> dict[str, Any] | None:
    vid_id = video.get("id", "")
    norm_t = normalize_title(video.get("title", ""))
    vid_tokens = set(norm_t.split())

    # 1. Exact youtube_id match
    if vid_id:
        for q in queue:
            if str(q.get("youtube_id") or "").strip() == vid_id:
                return q

    # 2. Exact normalized title match
    for q in queue:
        if normalize_title(q.get("title", "")) == norm_t and norm_t:
            return q

    # 3. High-confidence token Jaccard match (>= 0.78) to handle minor emoji/subtitle edits
    best_q = None
    best_sim = 0.0
    for q in queue:
        q_tokens = set(normalize_title(q.get("title", "")).split())
        if not q_tokens or not vid_tokens:
            continue
        inter = len(vid_tokens & q_tokens)
        union = len(vid_tokens | q_tokens)
        sim = inter / union
        if sim > best_sim:
            best_sim = sim
            best_q = q
    if best_sim >= 0.78:
        return best_q
    return None


def generate_spinoffs(title: str, pillar: str, template_id: str, hook_style: str) -> list[dict[str, Any]]:
    subj = clean_subject_from_title(title)
    if pillar == "journey":
        ideas = [
            f"The Hidden Turning Point Behind {subj} Nobody Talks About #shorts",
            f"The Rival Who Almost Destroyed {subj} Before It Blew Up #shorts",
            f"How One Risky Bet Made {subj} Unstoppable #shorts",
        ]
    elif pillar == "quick_facts":
        ideas = [
            f"Part 2: 7 More Insane Facts About {subj} #shorts",
            f"The Wildest Hidden Detail Behind {subj} #shorts",
            f"5 Counterintuitive Tech Numbers About {subj} #shorts",
        ]
    else:
        ideas = [
            f"The Secret Failure Mode Inside {subj} Engineers Fear Most #shorts",
            f"What Happens Inside {subj} In One Millisecond #shorts",
            f"How Engineers Upgraded {subj} 100x Smaller And Faster #shorts",
        ]
    return [
        {
            "idea": idea,
            "source_winner": title,
            "recommended_pillar": pillar,
            "recommended_template": template_id,
            "recommended_hook": hook_style,
            "created_at": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            "status": "pending",
        }
        for idea in ideas
    ]


def clamp_weight(w: float) -> float:
    return round(max(0.25, min(3.0, w)), 3)


def compute_viral_scores(records: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], dict[str, float]]:
    """
    Composite Viral Score (0-100):
      - Reach (50%): view_count relative to channel median (capped at 3.0x median = 100)
      - Like Rate (30%): (like_count / view_count) relative to channel median like rate (capped at 2.5x = 100)
      - Comment Rate (20%): (comment_count / view_count) relative to channel median comment rate (or 0.005 baseline)
    """
    if not records:
        return [], {"median_views": 0.0, "median_like_rate": 0.0, "median_comment_rate": 0.0}

    views_list = [max(1, r["view_count"]) for r in records]
    like_rates = [r["like_count"] / max(1, r["view_count"]) for r in records]
    comment_rates = [r["comment_count"] / max(1, r["view_count"]) for r in records]

    med_views = max(1.0, float(statistics.median(views_list)))
    med_like = max(0.01, float(statistics.median(like_rates)))
    nonzero_cr = [c for c in comment_rates if c > 0]
    med_comment = float(statistics.median(nonzero_cr)) if nonzero_cr else 0.005

    scored: list[dict[str, Any]] = []
    for r in records:
        v = max(1, r["view_count"])
        lr = r["like_count"] / v
        cr = r["comment_count"] / v

        reach_ratio = v / med_views
        reach_score = min(reach_ratio / 3.0, 1.0) * 100.0
        like_score = min((lr / med_like) / 2.5, 1.0) * 100.0
        comment_score = min((cr / max(med_comment, 0.001)) / 2.5, 1.0) * 100.0

        viral_score = round(0.50 * reach_score + 0.30 * like_score + 0.20 * comment_score, 2)
        item = dict(r)
        item.update({
            "reach_vs_median": round(reach_ratio, 2),
            "like_rate_pct": round(lr * 100.0, 2),
            "comment_rate_pct": round(cr * 100.0, 3),
            "viral_score": viral_score,
        })
        scored.append(item)

    scored.sort(key=lambda x: x["viral_score"], reverse=True)
    medians = {
        "median_views": round(med_views, 1),
        "median_like_rate_pct": round(med_like * 100.0, 2),
        "median_comment_rate_pct": round(med_comment * 100.0, 3),
    }
    return scored, medians


def run_optimizer(
    public_videos: list[dict[str, Any]],
    queue: list[dict[str, Any]],
    rules: dict[str, Any],
    min_age_days: int = DEFAULT_MIN_AGE_DAYS,
    now_utc: datetime | None = None,
) -> tuple[dict[str, Any], dict[str, Any]]:
    now = now_utc or datetime.now(timezone.utc)
    cutoff = now - timedelta(days=min_age_days)

    matched_mature: list[dict[str, Any]] = []
    matched_total = 0
    for v in public_videos:
        q = match_queue_entry(v, queue)
        if not q:
            continue
        matched_total += 1
        up_dt = parse_upload_date(v.get("upload_date")) or parse_upload_date(q.get("publish_at"))
        if min_age_days > 0 and up_dt and up_dt > cutoff:
            continue
        age_days = (now - up_dt).days if up_dt else min_age_days
        dur = q.get("duration_sec") or v.get("duration") or 34
        runtime_band = q.get("runtime_band") or ("22-30s" if float(dur) <= 30.5 else "31-44s")
        matched_mature.append({
            "id": v["id"],
            "title": q.get("title") or v["title"],
            "public_title": v["title"],
            "upload_date": v.get("upload_date", ""),
            "age_days": age_days,
            "view_count": v["view_count"],
            "like_count": v["like_count"],
            "comment_count": v["comment_count"],
            "pillar": q.get("category") or "tech_explainer",
            "template_id": q.get("template_id") or "T01",
            "hook_style": q.get("hook_structure") or q.get("hook_style") or "shock_number",
            "runtime_band": runtime_band,
        })

    # Always record a clean public snapshot even when channel is brand-new (<5 days old)
    all_views = [v["view_count"] for v in public_videos]
    rules["last_updated"] = now.strftime("%Y-%m-%dT%H:%M:%SZ")
    rules["public_snapshot"] = {
        "fetched_shorts": len(public_videos),
        "matched_to_queue": matched_total,
        "mature_eligible": len(matched_mature),
        "min_age_days": min_age_days,
        "channel_median_views_all": round(float(statistics.median(all_views)), 1) if all_views else 0.0,
        "top_public_short": (
            {
                "id": max(public_videos, key=lambda x: x["view_count"])["id"],
                "title": max(public_videos, key=lambda x: x["view_count"])["title"],
                "view_count": max(public_videos, key=lambda x: x["view_count"])["view_count"],
                "like_count": max(public_videos, key=lambda x: x["view_count"])["like_count"],
                "comment_count": max(public_videos, key=lambda x: x["view_count"])["comment_count"],
            }
            if public_videos
            else None
        ),
    }

    if not matched_mature:
        summary = {
            "fetched": len(public_videos),
            "matched_total": matched_total,
            "mature_scored": 0,
            "winners": 0,
            "bottom": 0,
            "spinoffs_added": 0,
            "retired_templates": rules["flagged_for_retirement"]["templates"],
            "retired_hooks": rules["flagged_for_retirement"]["hooks"],
        }
        return rules, summary

    scored, medians = compute_viral_scores(matched_mature)
    n = len(scored)
    top_k = max(1, math.ceil(n * 0.20))
    bot_k = max(1, math.ceil(n * 0.20))

    winners = scored[:top_k]
    bottoms = scored[-bot_k:] if n >= 2 else []
    bottom_ids = {b["id"] for b in bottoms}

    # 1. Boost weights for top 20% winning pillars, templates, hooks, runtime bands
    for w in winners:
        p = w["pillar"]
        t = w["template_id"]
        h = w["hook_style"]
        rb = w["runtime_band"]
        rules["pillar_weights"][p] = clamp_weight(rules["pillar_weights"].get(p, 1.0) + 0.18)
        rules["template_weights"][t] = clamp_weight(rules["template_weights"].get(t, 1.0) + 0.18)
        rules["hook_structure_weights"][h] = clamp_weight(rules["hook_structure_weights"].get(h, 1.0) + 0.18)
        rules["runtime_band_weights"][rb] = clamp_weight(rules["runtime_band_weights"].get(rb, 1.0) + 0.12)

    # 2. Penalize bottom 20% & track 3-in-a-row underperformance streaks chronologically
    chrono = sorted(scored, key=lambda x: (x.get("upload_date") or "", x.get("id") or ""))
    tpl_streaks: dict[str, int] = dict(rules.get("underperform_streaks", {}).get("templates", {}))
    hook_streaks: dict[str, int] = dict(rules.get("underperform_streaks", {}).get("hooks", {}))

    for item in chrono:
        t = item["template_id"]
        h = item["hook_style"]
        if item["id"] in bottom_ids:
            tpl_streaks[t] = tpl_streaks.get(t, 0) + 1
            hook_streaks[h] = hook_streaks.get(h, 0) + 1
            rules["template_weights"][t] = clamp_weight(rules["template_weights"].get(t, 1.0) - 0.14)
            rules["hook_structure_weights"][h] = clamp_weight(rules["hook_structure_weights"].get(h, 1.0) - 0.14)
        else:
            tpl_streaks[t] = 0
            hook_streaks[h] = 0

    rules["underperform_streaks"] = {"templates": tpl_streaks, "hooks": hook_streaks}
    retired_t = sorted({t for t, s in tpl_streaks.items() if s >= STREAK_RETIRE_THRESHOLD} | set(rules["flagged_for_retirement"].get("templates", [])))
    retired_h = sorted({h for h, s in hook_streaks.items() if s >= STREAK_RETIRE_THRESHOLD} | set(rules["flagged_for_retirement"].get("hooks", [])))
    rules["flagged_for_retirement"] = {"templates": retired_t, "hooks": retired_h}

    # 3. Record winning_patterns (top 20%) & banned_patterns (bottom 20%)
    rules["winning_patterns"] = [
        {
            "id": w["id"],
            "title": w["title"],
            "pillar": w["pillar"],
            "template_id": w["template_id"],
            "hook_style": w["hook_style"],
            "view_count": w["view_count"],
            "like_rate_pct": w["like_rate_pct"],
            "comment_rate_pct": w["comment_rate_pct"],
            "viral_score": w["viral_score"],
        }
        for w in winners
    ]
    rules["banned_patterns"] = [
        {
            "id": b["id"],
            "title": b["title"],
            "pillar": b["pillar"],
            "template_id": b["template_id"],
            "hook_style": b["hook_style"],
            "view_count": b["view_count"],
            "viral_score": b["viral_score"],
        }
        for b in bottoms
    ]

    # 4. Auto-generate 2-3 spin-off ideas for any Short beating channel median views by >= 2.0x
    existing_ideas = {normalize_title(x.get("idea", "")) for x in rules.get("spinoff_queue", [])}
    spinoffs_added = 0
    for item in scored:
        if item["reach_vs_median"] >= SPINOFF_MULTIPLIER:
            for cand in generate_spinoffs(item["title"], item["pillar"], item["template_id"], item["hook_style"]):
                key = normalize_title(cand["idea"])
                if key not in existing_ideas:
                    rules["spinoff_queue"].append(cand)
                    existing_ideas.add(key)
                    spinoffs_added += 1

    # Keep history compact (last 20 weekly runs)
    rules["history"].append({
        "run_at": rules["last_updated"],
        "mature_scored": n,
        "medians": medians,
        "top_viral_score": scored[0]["viral_score"],
        "spinoffs_added": spinoffs_added,
    })
    rules["history"] = rules["history"][-20:]

    summary = {
        "fetched": len(public_videos),
        "matched_total": matched_total,
        "mature_scored": n,
        "medians": medians,
        "winners": len(winners),
        "bottom": len(bottoms),
        "spinoffs_added": spinoffs_added,
        "retired_templates": retired_t,
        "retired_hooks": retired_h,
    }
    return rules, summary


def run_self_test() -> None:
    now = datetime(2026, 12, 20, 12, 0, tzinfo=timezone.utc)
    fake_queue = [
        {"title": "How NVIDIA Almost Died Before Becoming A $3T Giant #shorts", "category": "journey", "template_id": "T06", "hook_structure": "shock_number", "duration_sec": 34.0},
        {"title": "How Fiber Optics Move Data At Light Speed #shorts", "category": "tech_explainer", "template_id": "T03", "hook_structure": "paradox", "duration_sec": 31.0},
        {"title": "7 Insane Human Brain Facts #shorts", "category": "quick_facts", "template_id": "T01", "hook_structure": "rapid_countdown", "duration_sec": 36.0},
        {"title": "Old Flop A #shorts", "category": "tech_explainer", "template_id": "T08", "hook_structure": "myth_buster", "duration_sec": 39.0},
        {"title": "Old Flop B #shorts", "category": "tech_explainer", "template_id": "T08", "hook_structure": "myth_buster", "duration_sec": 38.0},
        {"title": "Old Flop C #shorts", "category": "tech_explainer", "template_id": "T08", "hook_structure": "myth_buster", "duration_sec": 40.0},
        {"title": "Too New Video #shorts", "category": "journey", "template_id": "T02", "hook_structure": "rivalry_twist", "duration_sec": 33.0},
    ]
    fake_public = [
        {"id": "v1", "title": "How NVIDIA Almost Died Before Becoming A $3T Giant #shorts", "view_count": 48000, "like_count": 3200, "comment_count": 180, "upload_date": "20261201"},
        {"id": "v2", "title": "How Fiber Optics Move Data At Light Speed #shorts", "view_count": 12000, "like_count": 500, "comment_count": 20, "upload_date": "20261202"},
        {"id": "v3", "title": "7 Insane Human Brain Facts #shorts", "view_count": 11500, "like_count": 480, "comment_count": 18, "upload_date": "20261203"},
        {"id": "v4", "title": "Old Flop A #shorts", "view_count": 450, "like_count": 8, "comment_count": 0, "upload_date": "20261204"},
        {"id": "v5", "title": "Old Flop B #shorts", "view_count": 410, "like_count": 7, "comment_count": 0, "upload_date": "20261205"},
        {"id": "v6", "title": "Old Flop C #shorts", "view_count": 390, "like_count": 6, "comment_count": 0, "upload_date": "20261206"},
        {"id": "v7", "title": "Too New Video #shorts", "view_count": 200, "like_count": 5, "comment_count": 0, "upload_date": "20261218"},
    ]
    # Run 3 bottom-20% streaks cleanly by having 15 mature items where 3 bottom items are T08+myth_buster
    for k in range(1, 10):
        t = f"Mid Video {k} #shorts"
        fake_queue.append({"title": t, "category": "journey", "template_id": f"T0{(k % 5) + 1}", "hook_structure": "paradox", "duration_sec": 33.0})
        fake_public.append({"id": f"m{k}", "title": t, "view_count": 10000 + k * 200, "like_count": 400, "comment_count": 12, "upload_date": f"202612{k:02d}"})

    rules, summary = run_optimizer(fake_public, fake_queue, default_rules(), min_age_days=5, now_utc=now)
    assert summary["mature_scored"] == 15, f"Expected 15 mature videos (excluding 2-day-old v7), got {summary['mature_scored']}"
    assert rules["template_weights"]["T06"] > 1.0, "Top winner T06 should be boosted"
    assert "T08" in rules["flagged_for_retirement"]["templates"], f"Expected T08 retired: {rules['flagged_for_retirement']}"
    assert "myth_buster" in rules["flagged_for_retirement"]["hooks"], f"Expected myth_buster retired: {rules['flagged_for_retirement']}"
    assert summary["spinoffs_added"] >= 3, f"Expected >=3 spin-offs for 4.8x median winner, got {summary['spinoffs_added']}"
    print("[analytics-self-test] PASS!")
    print("  Summary:", json.dumps(summary, indent=2))
    print("  Sample spin-off:", rules["spinoff_queue"][0]["idea"])


def main() -> None:
    parser = argparse.ArgumentParser(description="FACTECK Zero-Auth Public Channel Optimizer (yt-dlp)")
    parser.add_argument("--channel-url", default=DEFAULT_CHANNEL_URL, help="Public YouTube Shorts channel URL")
    parser.add_argument("--limit", type=int, default=DEFAULT_LIMIT, help="Number of latest Shorts to inspect")
    parser.add_argument("--min-age", type=int, default=DEFAULT_MIN_AGE_DAYS, help="Minimum video age in days")
    parser.add_argument("--dry-run", action="store_true", help="Print results without writing performance_rules.json")
    parser.add_argument("--self-test", action="store_true", help="Run offline synthetic verification test")
    args = parser.parse_args()

    if args.self_test:
        run_self_test()
        return

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8")) if QUEUE_PATH.exists() else []
    rules = load_rules(RULES_PATH)

    print(f"[analytics] Fetching latest {args.limit} public Shorts via yt-dlp from {args.channel_url} ...", flush=True)
    public_videos = fetch_public_shorts(args.channel_url, args.limit)
    print(f"[analytics] Fetched {len(public_videos)} public Shorts (zero auth).", flush=True)

    updated_rules, summary = run_optimizer(public_videos, queue, rules, min_age_days=args.min_age)
    print(f"[analytics] Summary: {json.dumps(summary)}", flush=True)

    if not args.dry_run:
        RULES_PATH.write_text(json.dumps(updated_rules, indent=2) + "\n", encoding="utf-8")
        print(f"[analytics] Saved updated rules to {RULES_PATH}", flush=True)


if __name__ == "__main__":
    main()
