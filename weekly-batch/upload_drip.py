#!/usr/bin/env python3
"""
Automated 4-Per-Day Drip Uploader for GitHub Actions -> Zapier Webhook.
Reads weekly-batch/queue.json, sends the next 4 videos with uploaded=false
to ZAPIER_WEBHOOK_URL, marks them uploaded=true, removes the uploaded .mp4 files
from weekly-batch/videos/ to keep the repo lightweight, and saves queue.json.
"""

import json
import os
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
BATCH_SIZE = int(os.environ.get("DRIP_BATCH_SIZE", "4"))
MIN_FUTURE_HOURS = 24
SCHEDULE_HOUR_UTC = 11
SCHEDULE_MINUTE_UTC = 30


def parse_utc(ts: str) -> datetime:
    return datetime.fromisoformat(ts.replace("Z", "+00:00")).astimezone(timezone.utc)


def format_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def ensure_future_publish_at(item: dict, all_items: list[dict]) -> bool:
    """Verify item['publish_at'] is at least 24 hours in the future (UTC).
    If not, bump it to the next available daily 11:30:00Z slot strictly after
    the latest publish_at in queue.json (and >= now + 24h).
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

    latest_dt = None
    for entry in all_items:
        ts = (entry.get("publish_at") or "").strip()
        if not ts:
            continue
        try:
            dt = parse_utc(ts)
            if latest_dt is None or dt > latest_dt:
                latest_dt = dt
        except ValueError:
            continue

    if latest_dt is not None:
        candidate = (latest_dt + timedelta(days=1)).replace(
            hour=SCHEDULE_HOUR_UTC, minute=SCHEDULE_MINUTE_UTC, second=0, microsecond=0
        )
    else:
        candidate = min_allowed.replace(
            hour=SCHEDULE_HOUR_UTC, minute=SCHEDULE_MINUTE_UTC, second=0, microsecond=0
        )

    while candidate < min_allowed:
        candidate += timedelta(days=1)

    old_ts = item.get("publish_at")
    item["publish_at"] = format_utc(candidate)
    print(
        f"[drip] SAFEGUARD: Bumped publish_at for '{item['title']}' "
        f"from {old_ts} -> {item['publish_at']} (>= {MIN_FUTURE_HOURS}h in future)",
        flush=True,
    )
    return True


def detect_repo_slug() -> str:
    slug = os.environ.get("GITHUB_REPOSITORY", "").strip()
    if slug:
        return slug
    # Fallback: parse git remote origin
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

    batch = pending[:BATCH_SIZE]
    repo_slug = detect_repo_slug()
    # Pin to current commit SHA if available so raw URL remains downloadable even after main deletes the MP4
    git_ref = os.environ.get("GITHUB_SHA", "").strip() or "main"

    print(f"[drip] Found {len(pending)} pending videos; sending next {len(batch)} via {repo_slug}@{git_ref[:12]}...")

    uploaded_titles = []
    files_to_delete = []

    for idx, item in enumerate(batch):
        filename = item["filename"]
        video_path = VIDEOS_DIR / filename
        if not video_path.exists():
            print(f"[drip] WARNING: Local file missing for {filename}; skipping.", file=sys.stderr)
            continue

        if ensure_future_publish_at(item, items):
            # Persist bumped future publish_at before posting to Zapier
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

    # Save updated queue.json and remove uploaded MP4s from main branch
    QUEUE_PATH.write_text(json.dumps(queue, indent=2) + "\n", encoding="utf-8")
    for vp in files_to_delete:
        if vp.exists():
            vp.unlink()
            print(f"[drip] Deleted uploaded MP4 from working tree: {vp.name}")

    git_commit_and_push(uploaded_titles)
    print(f"[drip] Done! Uploaded {len(uploaded_titles)} videos; {len(pending) - len(uploaded_titles)} remaining in queue.")


if __name__ == "__main__":
    main()
