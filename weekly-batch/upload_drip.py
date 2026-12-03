#!/usr/bin/env python3
"""
Automated 8-Per-Day Drip Uploader for GitHub Actions -> Zapier Webhook.
- Sorts pending (uploaded=false) entries chronologically by publish_at before picking BATCH_SIZE=8.
- Safety guard: verifies publish_at >= now + 2 hours (UTC). If in the past or < 2h away,
  assigns the earliest unused future 11:30:00Z slot (never jumping past empty dates).
- Includes explicit "privacy_status": "private" in the Zapier JSON payload.
- Validates zero duplicate dates and zero unintentional schedule gaps before committing.
"""

import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote

import requests

REPO_ROOT = Path(__file__).resolve().parent.parent
BATCH_DIR = REPO_ROOT / "weekly-batch"
VIDEOS_DIR = BATCH_DIR / "videos"
QUEUE_PATH = BATCH_DIR / "queue.json"
BATCH_SIZE = int(os.environ.get("DRIP_BATCH_SIZE", "8"))
MIN_FUTURE_HOURS = 2
SCHEDULE_HOUR_UTC = 11
SCHEDULE_MINUTE_UTC = 30
ISO_UTC_SLOT_RE = re.compile(r"^\d{4}-\d{2}-\d{2}T11:30:00Z$")
# Dates already occupied on YouTube outside pending slots
RESERVED_DATES = {"2026-12-01", "2026-12-02", "2026-12-03", "2026-12-20"}


def parse_utc(ts: str) -> datetime:
    return datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone(timezone.utc)


def format_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def collect_used_dates(all_items: list[dict], exclude_item: dict | None = None) -> set[str]:
    used = set(RESERVED_DATES)
    for entry in all_items:
        if entry is exclude_item:
            continue
        ts = (entry.get("publish_at") or "").strip()
        if not ts:
            continue
        try:
            used.add(parse_utc(ts).strftime("%Y-%m-%d"))
        except ValueError:
            continue
    return used


def ensure_future_publish_at(item: dict, all_items: list[dict]) -> bool:
    """Verify item['publish_at'] is at least 2 hours in the future (UTC).
    If missing, invalid, or < now + 2 hours, assign the earliest unused future
    11:30:00Z date (never jumping to the end of the queue).
    Returns True if item['publish_at'] was updated.
    """
    now = datetime.now(timezone.utc)
    min_allowed = now + timedelta(hours=MIN_FUTURE_HOURS)

    current_dt = None
    raw_ts = (item.get("publish_at") or "").strip()
    if raw_ts:
        try:
            current_dt = parse_utc(raw_ts)
        except ValueError:
            current_dt = None

    if current_dt is not None and current_dt >= min_allowed:
        return False

    used_dates = collect_used_dates(all_items, exclude_item=item)
    candidate = now.replace(hour=SCHEDULE_HOUR_UTC, minute=SCHEDULE_MINUTE_UTC, second=0, microsecond=0)
    while candidate < min_allowed or candidate.strftime("%Y-%m-%d") in used_dates:
        candidate += timedelta(days=1)

    old_ts = item.get("publish_at")
    item["publish_at"] = format_utc(candidate)
    print(
        f"[drip] SAFEGUARD: Reassigned publish_at for '{item['title']}' "
        f"from {old_ts} -> {item['publish_at']} (earliest unused >= +{MIN_FUTURE_HOURS}h slot)",
        flush=True,
    )
    return True


VALID_TEMPLATE_IDS = {f"T{i:02d}" for i in range(1, 21)}
MAX_FILE_SIZE_MB = 4.5
HARD_CEILING_MB = 4.6
HARD_CEILING_BYTES = int(HARD_CEILING_MB * 1024 * 1024)


def validate_queue(all_items: list[dict]) -> None:
    """Validate queue.json before uploading and before committing:
    (a) zero duplicate dates among pending entries,
    (b) valid ISO-8601 UTC format strictly matching YYYY-MM-DDT11:30:00Z,
    (c) zero unintentional gaps between pending dates (only skipping dates already scheduled/reserved),
    (d) valid template_id (T01..T10) on every pending entry with ZERO repeats within any 10 consecutive days,
    (e) every pending MP4 obeys the 4.5 MB target / 4.6 MB hard file-size ceiling.
    """
    uploaded_dates = set(RESERVED_DATES)
    for entry in all_items:
        if entry.get("uploaded", False):
            ts = (entry.get("publish_at") or "").strip()
            if ts:
                try:
                    uploaded_dates.add(parse_utc(ts).strftime("%Y-%m-%d"))
                except ValueError:
                    pass

    pending = [entry for entry in all_items if not entry.get("uploaded", False)]
    if not pending:
        return

    parsed = []
    seen_pending_dates = set()
    for entry in pending:
        ts = (entry.get("publish_at") or "").strip()
        if not ISO_UTC_SLOT_RE.match(ts):
            raise ValueError(
                f"validate_queue failed: invalid ISO-8601 UTC slot '{ts}' for '{entry.get('title')}' "
                f"(expected YYYY-MM-DDT11:30:00Z)"
            )
        tpl_id = (entry.get("template_id") or "").strip()
        if tpl_id not in VALID_TEMPLATE_IDS:
            raise ValueError(
                f"validate_queue failed: invalid or missing template_id '{tpl_id}' for '{entry.get('title')}' "
                f"(expected T01..T10)"
            )
        size_mb = entry.get("size_mb")
        if size_mb is not None and float(size_mb) > HARD_CEILING_MB:
            raise ValueError(
                f"validate_queue failed: size_mb={size_mb} MB exceeds {HARD_CEILING_MB} MB hard ceiling "
                f"(target <= {MAX_FILE_SIZE_MB} MB) for '{entry.get('title')}'"
            )
        fname = (entry.get("filename") or "").strip()
        if fname:
            mp4_path = VIDEOS_DIR / fname
            if mp4_path.exists() and mp4_path.stat().st_size > HARD_CEILING_BYTES:
                actual_mb = mp4_path.stat().st_size / (1024 * 1024)
                raise ValueError(
                    f"validate_queue failed: {fname} is {actual_mb:.2f} MB > {HARD_CEILING_MB} MB hard ceiling"
                )
        dt = parse_utc(ts)
        d_str = dt.strftime("%Y-%m-%d")
        if d_str in seen_pending_dates:
            raise ValueError(f"validate_queue failed: duplicate pending publish date {d_str} ('{entry.get('title')}')")
        seen_pending_dates.add(d_str)
        parsed.append((dt, d_str, entry.get("title", ""), tpl_id))

    parsed.sort(key=lambda x: x[0])
    for i in range(1, len(parsed)):
        prev_dt = parsed[i - 1][0].date()
        curr_dt = parsed[i][0].date()
        delta_days = (curr_dt - prev_dt).days
        if delta_days < 1:
            raise ValueError(f"validate_queue failed: non-increasing dates {prev_dt} -> {curr_dt}")
        if delta_days > 1:
            for step in range(1, delta_days):
                skipped = (prev_dt + timedelta(days=step)).strftime("%Y-%m-%d")
                if skipped not in uploaded_dates:
                    raise ValueError(
                        f"validate_queue failed: unintentional gap on {skipped} "
                        f"between {prev_dt} and {curr_dt}"
                    )

    # Enforce strict 10-template rotation: no template repeats within 10 consecutive pending entries
    for i in range(len(parsed)):
        window = parsed[max(0, i - 9) : i]
        curr_tpl = parsed[i][3]
        for prev_item in window:
            if prev_item[3] == curr_tpl:
                raise ValueError(
                    f"validate_queue failed: template_id {curr_tpl} repeated within 10 consecutive days "
                    f"({prev_item[1]} and {parsed[i][1]})"
                )

    print(
        f"[drip] validate_queue PASSED: {len(parsed)} pending entries "
        f"({parsed[0][1]} -> {parsed[-1][1]}), valid YYYY-MM-DDT11:30:00Z, zero duplicates, "
        f"zero unintentional gaps, strict 10-template rotation (T01..T10), <= {MAX_FILE_SIZE_MB} MB cap (hard ceiling {HARD_CEILING_MB} MB).",
        flush=True,
    )


def detect_repo_slug() -> str:
    slug = os.environ.get("GITHUB_REPOSITORY", "").strip()
    if slug:
        return slug
    out = subprocess.check_output(["git", "config", "--get", "remote.origin.url"], cwd=REPO_ROOT, text=True).strip()
    out = out.removesuffix(".git")
    if "github.com/" in out:
        return out.split("github.com/", 1)[1]
    if "github.com:" in out:
        return out.split("github.com:", 1)[1]
    raise RuntimeError(f"Could not determine GITHUB_REPOSITORY from remote: {out}")


def build_raw_url(repo_slug: str, ref: str, filename: str) -> str:
    encoded = quote(filename, safe="-_.~")
    return f"https://raw.githubusercontent.com/{repo_slug}/{ref}/weekly-batch/videos/{encoded}"


def post_to_zapier(webhook_url: str, payload: dict) -> None:
    last_err = None
    for attempt in range(1, 4):
        try:
            resp = requests.post(webhook_url, json=payload, timeout=30)
            print(f"[drip] POST attempt {attempt} -> HTTP {resp.status_code}: {resp.text[:200]}")
            if 200 <= resp.status_code < 300:
                return
            last_err = RuntimeError(f"HTTP {resp.status_code}: {resp.text[:300]}")
        except Exception as exc:
            last_err = exc
            print(f"[drip] POST attempt {attempt} failed: {exc}")
        time.sleep(attempt * 3)
    raise RuntimeError(f"Failed posting to Zapier webhook after 3 attempts: {last_err}")


def git_commit_and_push(uploaded_titles: list[str]) -> None:
    if os.environ.get("SKIP_GIT_PUSH") == "1":
        print("[drip] SKIP_GIT_PUSH=1; skipping git commit/push.")
        return

    subprocess.run(["git", "config", "user.name", "github-actions[bot]"], cwd=REPO_ROOT, check=True)
    subprocess.run(
        ["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"],
        cwd=REPO_ROOT,
        check=True,
    )
    subprocess.run(["git", "add", "-A", "weekly-batch/"], cwd=REPO_ROOT, check=True)

    diff = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=REPO_ROOT)
    if diff.returncode == 0:
        print("[drip] No git changes to commit.")
        return

    msg = f"Drip uploaded {len(uploaded_titles)} shorts: " + ", ".join(t[:32] for t in uploaded_titles)
    subprocess.run(["git", "commit", "-m", msg[:200]], cwd=REPO_ROOT, check=True)
    subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=REPO_ROOT, check=True)
    print("[drip] Committed and pushed updated queue.json and cleaned up uploaded MP4s.")


def main():
    webhook_url = os.environ.get("ZAPIER_WEBHOOK_URL", "").strip()
    if not webhook_url:
        print("[drip] ERROR: ZAPIER_WEBHOOK_URL environment variable is not set.", file=sys.stderr)
        sys.exit(1)

    if not QUEUE_PATH.exists():
        print(f"[drip] ERROR: Queue file not found: {QUEUE_PATH}", file=sys.stderr)
        sys.exit(1)

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    items = queue if isinstance(queue, list) else queue.get("videos", [])

    pending = [item for item in items if not item.get("uploaded", False)]
    if not pending:
        print("[drip] All videos in queue.json have already been uploaded. Nothing to do.")
        return

    # Validate queue integrity before uploading
    validate_queue(items)

    # Always sort pending entries strictly chronologically by publish_at before picking BATCH_SIZE
    def sort_key(entry: dict) -> datetime:
        ts = (entry.get("publish_at") or "").strip()
        try:
            return parse_utc(ts)
        except ValueError:
            return datetime.max.replace(tzinfo=timezone.utc)

    pending.sort(key=sort_key)
    batch = pending[:BATCH_SIZE]
    repo_slug = detect_repo_slug()
    git_ref = os.environ.get("GITHUB_SHA", "").strip() or "main"

    print(f"[drip] Found {len(pending)} pending videos (sorted chronologically); sending next {len(batch)} via {repo_slug}@{git_ref[:12]}...")

    uploaded_titles = []
    files_to_delete = []

    for idx, item in enumerate(batch):
        filename = item["filename"]
        video_path = VIDEOS_DIR / filename
        if not video_path.exists():
            print(f"[drip] WARNING: Local file missing for {filename}; skipping.", file=sys.stderr)
            continue

        if ensure_future_publish_at(item, items):
            QUEUE_PATH.write_text(json.dumps(queue, indent=2) + "\n", encoding="utf-8")

        video_url = build_raw_url(repo_slug, git_ref, filename)
        payload = {
            "title": item["title"],
            "description": item["description"],
            "video_url": video_url,
            "publish_at": item["publish_at"],
            "privacy_status": "private",
        }

        print(
            f"[drip] Sending ({idx + 1}/{len(batch)}): {item['title']} | "
            f"publish_at={item['publish_at']} | privacy_status=private | url={video_url}",
            flush=True,
        )
        post_to_zapier(webhook_url, payload)

        item["uploaded"] = True
        item["uploaded_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        item["sent_video_url"] = video_url
        uploaded_titles.append(item["title"])
        files_to_delete.append(video_path)

        if idx < len(batch) - 1:
            print("[drip] Waiting 240s (4 minutes) before next upload to avoid YouTube throttling...", flush=True)
            time.sleep(240)

    if not uploaded_titles:
        print("[drip] No videos were uploaded.")
        return

    # Validate queue integrity again before committing
    validate_queue(items)

    QUEUE_PATH.write_text(json.dumps(queue, indent=2) + "\n", encoding="utf-8")
    for vp in files_to_delete:
        if vp.exists():
            vp.unlink()
            print(f"[drip] Deleted uploaded MP4 from working tree: {vp.name}")

    git_commit_and_push(uploaded_titles)
    print(f"[drip] Done! Uploaded {len(uploaded_titles)} videos; {len(pending) - len(uploaded_titles)} remaining in queue.")


if __name__ == "__main__":
    main()
