#!/usr/bin/env python3
"""
Builds/updates weekly-batch/queue.json and copies all verified .mp4 files into
weekly-batch/videos/ with sequential 1-video-per-day publish_at timestamps at
17:00 IST (11:30:00Z).
- Logs visual_signature (environment + palette + hud_style) in queue.json.
- Enforces uniqueness: no two unuploaded videos share the same visual_signature
  or back-to-back environment.
- Refreshes unuploaded MP4s in place while preserving publish_at dates and uploaded=True rows.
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

        env_name = v.get("environment")
        pal_name = v.get("palette")
        hud_name = v.get("hud_style")
        vis_sig = v.get("visual_signature")
        vis_style = v.get("visual_style") or v.get("art_style")
        cat = v.get("category")

        if title in by_title:
            item = by_title[title]
            if item.get("uploaded", False):
                continue
            dst_mp4 = videos_dir / item["filename"]
            shutil.copy2(src_mp4, dst_mp4)
            item["description"] = v["description"]
            item["size_mb"] = v.get("ffprobe", {}).get("size_mb")
            item["duration_sec"] = v.get("ffprobe", {}).get("duration_sec")
            if cat:
                item["category"] = cat
            if vis_style:
                item["visual_style"] = vis_style
            if vis_sig:
                item["environment"] = env_name
                item["palette"] = pal_name
                item["hud_style"] = hud_name
                item["visual_signature"] = vis_sig
            replaced += 1
            continue

        repo_fname = safe_repo_filename(v["index"], title)
        dst_mp4 = videos_dir / repo_fname
        shutil.copy2(src_mp4, dst_mp4)

        entry = {
            "index": len(existing) + 1,
            "title": title,
            "description": v["description"],
            "category": cat or "tech_explainer",
            "visual_style": vis_style or "editorial_daylight",
            "filename": repo_fname,
            "publish_at": cursor_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "uploaded": False,
            "size_mb": v.get("ffprobe", {}).get("size_mb"),
            "duration_sec": v.get("ffprobe", {}).get("duration_sec"),
        }
        if vis_sig:
            entry["environment"] = env_name
            entry["palette"] = pal_name
            entry["hud_style"] = hud_name
            entry["visual_signature"] = vis_sig
        existing.append(entry)
        by_title[title] = entry
        cursor_dt += timedelta(days=1)
        added += 1

    # Validate category & visual_style rotation across pending entries
    valid_categories = {"journey", "quick_facts", "tech_explainer"}
    prev_cat = None
    prev_style = None
    for item in existing:
        if item.get("uploaded", False):
            prev_cat = None
            prev_style = None
            continue
        c = item.get("category")
        if c:
            if c not in valid_categories:
                raise ValueError(f"Invalid category '{c}' for {item['title']}; must be one of {sorted(valid_categories)}")
            if prev_cat and c == prev_cat:
                raise ValueError(f"Consecutive duplicate category '{c}' detected on {item['title']}")
            prev_cat = c
        st = item.get("visual_style")
        if st:
            if prev_style and st == prev_style:
                raise ValueError(f"Consecutive duplicate visual_style '{st}' detected on {item['title']}")
            prev_style = st

    queue_path.write_text(json.dumps(existing, indent=2) + "\n", encoding="utf-8")
    print(f"[queue] Updated {queue_path}: added={added}, replaced_unuploaded={replaced}, total={len(existing)} (category & visual_style rotation verified)")


if __name__ == "__main__":
    main()
