#!/usr/bin/env python3
"""
Builds/updates weekly-batch/queue.json and copies all verified .mp4 files into
weekly-batch/videos/ with sequential 1-video-per-day publish_at timestamps at
17:00 IST (11:30:00Z).
- Never touches already uploaded (uploaded=True) entries.
- Replaces any existing unuploaded (uploaded=False) MP4s in place (preserving publish_at)
  when newer renders exist in manifest.
- Appends brand-new videos sequentially starting the day after the latest publish_at.
"""

import argparse
import json
import re
import shutil
from datetime import datetime, timedelta, timezone
from pathlib import Path


def safe_repo_filename(idx: int, title: str) -> str:
    clean = re.sub(r"#shorts\b", "", title, flags=re.IGNORECASE)
    clean = re.sub(r"[^A-Za-z0-9]+", "_", clean).strip("_")[:64]
    return f"{idx:02d}_{clean}.mp4"


def next_start_date(existing_items: list[dict]) -> datetime:
    latest = None
    for item in existing_items:
        raw = item.get("publish_at", "")
        if not raw:
            continue
        try:
            dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
            if latest is None or dt > latest:
                latest = dt
        except ValueError:
            pass
    if latest is not None:
        return (latest + timedelta(days=1)).replace(hour=11, minute=30, second=0, microsecond=0)
    return datetime(2026, 11, 29, 11, 30, 0, tzinfo=timezone.utc)


def main():
    parser = argparse.ArgumentParser(description="Populate/refresh weekly-batch/videos/ and weekly-batch/queue.json.")
    parser.add_argument("manifest", help="Path to output/weekly-batch/weekly_manifest.json")
    parser.add_argument("repo_dir", help="Target Git repository root directory")
    args = parser.parse_args()

    manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
    repo_dir = Path(args.repo_dir)
    videos_dir = repo_dir / "weekly-batch" / "videos"
    queue_path = repo_dir / "weekly-batch" / "queue.json"
    videos_dir.mkdir(parents=True, exist_ok=True)

    existing = []
    if queue_path.exists():
        loaded = json.loads(queue_path.read_text(encoding="utf-8"))
        existing = loaded if isinstance(loaded, list) else loaded.get("videos", [])

    by_title = {item.get("title"): item for item in existing}
    cursor_dt = next_start_date(existing)
    added = 0
    replaced = 0

    for v in manifest.get("videos", []):
        title = v["title"]
        src_mp4 = Path(v["mp4_path"])
        if not src_mp4.exists():
            continue

        if title in by_title:
            item = by_title[title]
            if item.get("uploaded", False):
                continue
            # Refresh unuploaded MP4 in place while preserving publish_at and index
            dst_mp4 = videos_dir / item["filename"]
            shutil.copy2(src_mp4, dst_mp4)
            item["description"] = v["description"]
            item["size_mb"] = v.get("ffprobe", {}).get("size_mb")
            item["duration_sec"] = v.get("ffprobe", {}).get("duration_sec")
            replaced += 1
            continue

        repo_fname = safe_repo_filename(v["index"], title)
        dst_mp4 = videos_dir / repo_fname
        shutil.copy2(src_mp4, dst_mp4)

        entry = {
            "index": len(existing) + 1,
            "title": title,
            "description": v["description"],
            "filename": repo_fname,
            "publish_at": cursor_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "uploaded": False,
            "size_mb": v.get("ffprobe", {}).get("size_mb"),
            "duration_sec": v.get("ffprobe", {}).get("duration_sec"),
        }
        existing.append(entry)
        by_title[title] = entry
        cursor_dt += timedelta(days=1)
        added += 1

    queue_path.write_text(json.dumps(existing, indent=2) + "\n", encoding="utf-8")
    print(f"[queue] Updated {queue_path}: added={added}, replaced_unuploaded={replaced}, total={len(existing)}")


if __name__ == "__main__":
    main()
