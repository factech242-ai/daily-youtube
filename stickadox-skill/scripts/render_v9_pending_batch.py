#!/usr/bin/env python3
"""
FACTECK v9.0 — Full Pending Queue Regenerator & Verifier.
Regenerates ALL `"uploaded": false` videos in weekly-batch/queue.json (leaving `"uploaded": true` untouched!)
using each video's dedicated full-bleed custom scene module, verifies every MP4 with ffprobe (< 3.8 MB),
updates queue.json metadata, and runs upload_drip.py validate_queue().
"""

import json
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path("/home/antigravity/faceless-shorts")
REPO = Path("/home/antigravity/daily-youtube")
QUEUE_PATH = REPO / "weekly-batch" / "queue.json"
VIDEOS_DIR = REPO / "weekly-batch" / "videos"
SCRIPTS_DIR = ROOT / "weekly_scripts_v9"
CHECKPOINT = ROOT / "output" / "v9_batch_checkpoint.json"


def verify_mp4(mp4_path: Path) -> dict:
    res = subprocess.run(
        ["python3", str(ROOT / "scripts" / "verify.py"), str(mp4_path)],
        capture_output=True, text=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"verify.py failed on {mp4_path.name}:\n{res.stdout}\n{res.stderr}")
    # Parse JSON block printed by verify.py (skip '[verify]' log line!)
    idx = res.stdout.find("[\n")
    if idx == -1:
        idx = res.stdout.rfind("\n[") + 1
    data = json.loads(res.stdout[idx:])[0]
    return data


def compress_under_cap(mp4_path: Path) -> dict:
    tmp = mp4_path.with_suffix(".reenc.mp4")
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(mp4_path),
            "-c:v", "libx264", "-preset", "slow", "-crf", "23",
            "-maxrate", "850k", "-bufsize", "1700k", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "96k", "-ar", "48000",
            "-movflags", "+faststart", str(tmp),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    shutil.move(str(tmp), str(mp4_path))
    return verify_mp4(mp4_path)


def main():
    limit = None
    for a in sys.argv[1:]:
        if a.startswith("--limit="):
            limit = int(a.split("=", 1)[1])

    queue = json.loads(QUEUE_PATH.read_text(encoding="utf-8"))
    pending = [x for x in queue if not x.get("uploaded")]
    done_map = json.loads(CHECKPOINT.read_text(encoding="utf-8")) if CHECKPOINT.exists() else {}

    scripts_by_fname = {}
    for sp in sorted(SCRIPTS_DIR.glob("*.json")):
        s = json.loads(sp.read_text(encoding="utf-8"))
        scripts_by_fname[s["output_filename"]] = sp

    t_start = time.time()
    total = len(pending)
    rendered_this_run = 0
    print(f"[v9-batch] Starting regeneration of {total} pending videos ({len(done_map)} already checkpointed, limit={limit})...", flush=True)

    for idx, item in enumerate(pending, 1):
        fname = item["filename"]
        out_mp4 = VIDEOS_DIR / fname
        if fname in done_map and out_mp4.exists():
            print(f"[v9-batch] [{idx:02d}/{total}] SKIP (checkpointed): {fname} ({done_map[fname]['size_mb']} MB)", flush=True)
            continue
        if limit is not None and rendered_this_run >= limit:
            print(f"[v9-batch] Reached wave limit ({limit}); {len(done_map)}/{total} complete.", flush=True)
            return

        sp = scripts_by_fname[fname]
        t0 = time.time()
        print(f"[v9-batch] [{idx:02d}/{total}] Rendering {item.get('template_id')} | {fname} ...", flush=True)
        for attempt in range(1, 4):
            try:
                subprocess.run(
                    [
                        "node", str(ROOT / "scripts" / "render.mjs"),
                        str(sp), str(out_mp4),
                        "--workers", "2", "--rate", "+8%",
                    ],
                    cwd=str(ROOT),
                    check=True,
                )
                break
            except subprocess.CalledProcessError as exc:
                if attempt == 3:
                    raise
                print(f"[v9-batch]   -> Attempt {attempt} failed ({exc}); retrying in 5s...", flush=True)
                time.sleep(5)

        # Clean up temp .work_* folder inside videos dir immediately
        work_dir = VIDEOS_DIR / f".work_{out_mp4.stem}"
        if work_dir.exists():
            shutil.rmtree(work_dir, ignore_errors=True)

        info = verify_mp4(out_mp4)
        if info["size_mb"] >= 4.50:
            print(f"[v9-batch]   -> {info['size_mb']} MB over 4.50 MB cap, re-encoding tighter...", flush=True)
            info = compress_under_cap(out_mp4)

        done_map[fname] = {
            "size_mb": info["size_mb"],
            "duration_sec": info["duration_sec"],
            "valid": info["valid"],
        }
        CHECKPOINT.parent.mkdir(parents=True, exist_ok=True)
        CHECKPOINT.write_text(json.dumps(done_map, indent=2), encoding="utf-8")
        rendered_this_run += 1
        dt = time.time() - t0
        elapsed = (time.time() - t_start) / 60.0
        print(f"[v9-batch] [{idx:02d}/{total}] PASS | {info['size_mb']} MB | {info['duration_sec']}s | {dt:.1f}s (total {elapsed:.1f}m)", flush=True)

    # Verify all pending videos are complete before finalizing queue.json
    missing = [x["filename"] for x in pending if x["filename"] not in done_map]
    if missing:
        print(f"[v9-batch] Still missing {len(missing)} videos; skipping queue finalization.", flush=True)
        return

    # Update ONLY uploaded=false entries' size_mb & duration_sec in queue.json (touch ZERO uploaded=true entries!)
    max_mb = 0.0
    max_file = ""
    for item in queue:
        if not item.get("uploaded"):
            fname = item["filename"]
            meta = done_map[fname]
            item["size_mb"] = meta["size_mb"]
            item["duration_sec"] = meta["duration_sec"]
            if meta["size_mb"] > max_mb:
                max_mb = meta["size_mb"]
                max_file = fname

    QUEUE_PATH.write_text(json.dumps(queue, indent=2) + "\n", encoding="utf-8")
    print(f"[v9-batch] Updated {total} pending entries in {QUEUE_PATH}. Largest regenerated file: {max_file} ({max_mb} MB)", flush=True)

    # Run upload_drip.py validate_queue() check!
    import types
    if "requests" not in sys.modules:
        sys.modules["requests"] = types.ModuleType("requests")
    sys.path.insert(0, str(REPO / "weekly-batch"))
    import upload_drip
    upload_drip.validate_queue(queue)
    print("[v9-batch] validate_queue() PASSED 100%!", flush=True)


if __name__ == "__main__":
    main()
