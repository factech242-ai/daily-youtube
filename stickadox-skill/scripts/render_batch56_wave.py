#!/usr/bin/env python3
"""Render a wave of batch-56 videos, ffprobe-verify (28-38s, <3.8 MB), and sync to daily-youtube main."""

import argparse
import json
import shutil
import subprocess
import sys
import types
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "weekly_scripts_v4"
OUT_DIR = ROOT / "output" / "batch56"
REPO_DIR = Path("/home/antigravity/daily-youtube")


def run_verify(mp4_path: Path) -> dict:
    res = subprocess.run(
        ["python3", str(ROOT / "scripts" / "verify.py"), str(mp4_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    idx = res.stdout.find("\n[")
    if idx == -1:
        idx = res.stdout.find("[")
    return json.loads(res.stdout[idx:])[0]


def sync_to_repo(commit_msg: str, push: bool = True):
    # Ensure repo is up to date
    subprocess.run(["git", "-C", str(REPO_DIR), "pull", "--rebase", "origin", "main"], check=True)

    qpath = REPO_DIR / "weekly-batch" / "queue.json"
    vdir = REPO_DIR / "weekly-batch" / "videos"
    vdir.mkdir(parents=True, exist_ok=True)

    existing = json.loads(qpath.read_text(encoding="utf-8"))
    uploaded_rows = [x for x in existing if x.get("uploaded", False)]

    # Remove any old unuploaded non-b56 videos from weekly-batch/videos/
    for old_mp4 in vdir.glob("*.mp4"):
        if not old_mp4.name.startswith("b56_"):
            old_mp4.unlink()

    # Load all rendered & verified b56 entries in order
    manifest_path = OUT_DIR / "batch56_manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}

    pending_rows = []
    next_idx = len(uploaded_rows) + 1
    for sf in sorted(SCRIPTS_DIR.glob("*.json")):
        meta = json.loads(sf.read_text(encoding="utf-8"))
        b_idx = str(meta["batch_index"])
        if b_idx not in manifest:
            continue
        rec = manifest[b_idx]
        src_mp4 = Path(rec["mp4_path"])
        if not src_mp4.exists():
            continue
        dst_mp4 = vdir / meta["repo_filename"]
        if not dst_mp4.exists() or dst_mp4.stat().st_size != src_mp4.stat().st_size:
            shutil.copy2(src_mp4, dst_mp4)

        pending_rows.append(
            {
                "index": next_idx,
                "title": meta["title"],
                "description": meta["description"],
                "category": meta["category"],
                "template_id": meta["template_id"],
                "template_name": meta["template_name"],
                "style_season": meta.get("style_season", "S1"),
                "visual_style": meta["template_name"],
                "visual_signature": meta["visual_signature"],
                "filename": meta["repo_filename"],
                "publish_at": meta["publish_at"],
                "uploaded": False,
                "size_mb": rec["size_mb"],
                "duration_sec": rec["duration_sec"],
            }
        )
        next_idx += 1

    merged = uploaded_rows + pending_rows
    merged.sort(key=lambda x: x.get("publish_at", "9999-99-99T00:00:00Z"))

    # Validate using upload_drip.validate_queue()
    sys.modules["requests"] = types.ModuleType("requests")
    sys.path.insert(0, str(REPO_DIR / "weekly-batch"))
    import upload_drip  # noqa: E402

    upload_drip.validate_queue(merged)
    pycache = REPO_DIR / "weekly-batch" / "__pycache__"
    if pycache.exists():
        shutil.rmtree(pycache)

    qpath.write_text(json.dumps(merged, indent=2) + "\n", encoding="utf-8")
    print(f"[sync] queue.json updated: uploaded={len(uploaded_rows)}, pending={len(pending_rows)}, total={len(merged)}")

    subprocess.run(["git", "-C", str(REPO_DIR), "add", "-A", "weekly-batch/"], check=True)
    diff = subprocess.run(["git", "-C", str(REPO_DIR), "diff", "--cached", "--quiet"])
    if diff.returncode == 0:
        print("[sync] No git diff to commit.")
        return
    subprocess.run(["git", "-C", str(REPO_DIR), "commit", "-m", commit_msg], check=True)
    if push:
        subprocess.run(["git", "-C", str(REPO_DIR), "push", "origin", "main"], check=True)
        print("[sync] Pushed cleanly to origin/main!")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--start", type=int, required=True, help="1-based start video index (1..56)")
    parser.add_argument("--count", type=int, default=5, help="Number of videos to render in this wave")
    parser.add_argument("--workers", type=int, default=2)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--no-push", action="store_true")
    args = parser.parse_args()

    # Automatic 45-Day Style Season Refresh check at the start of every batch run!
    sys.path.insert(0, str(ROOT / "scripts"))
    import style_evolution  # noqa: E402
    state, did_refresh = style_evolution.check_and_refresh_season(REPO_DIR / "weekly-batch" / "style_state.json")
    if did_refresh:
        import assign_visual_dna  # noqa: E402
        assign_visual_dna.assign_directory(SCRIPTS_DIR, 0)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    qa_dir = OUT_DIR / "_qa"
    qa_dir.mkdir(exist_ok=True)
    manifest_path = OUT_DIR / "batch56_manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}

    all_scripts = sorted(SCRIPTS_DIR.glob("*.json"))
    slice_scripts = all_scripts[args.start - 1 : args.start - 1 + args.count]

    import topic_research  # noqa: E402
    for sf in slice_scripts:
        meta = json.loads(sf.read_text(encoding="utf-8"))
        b_idx = meta["batch_index"]
        out_mp4 = OUT_DIR / meta["repo_filename"]
        qa_jpg = qa_dir / f"{b_idx:02d}_qa.jpg"

        if not args.force and str(b_idx) in manifest and out_mp4.exists():
            print(f"[wave] SKIP #{b_idx:02d} (already verified): {meta['title']}")
            continue

        # Permanent Pre-Production Gate: Deep Research Brief + Multi-Character Cast (Zero Solo-Stickman!)
        gate_errors = topic_research.validate_script_brief(meta, check_overlap=False)
        if gate_errors:
            raise ValueError(f"[gate] Script #{b_idx:02d} failed research/multi-character gate: {gate_errors}")

        print(f"\n=== [{b_idx:02d}/56] {meta['visual_style']} | {meta['category']} | {meta['title']} ===", flush=True)
        subprocess.run(
            [
                "node",
                str(ROOT / "scripts" / "render.mjs"),
                str(sf),
                str(out_mp4),
                "--workers",
                str(args.workers),
                "--rate",
                "+8%",
                "--contact-sheet",
                str(qa_jpg),
            ],
            check=True,
        )
        rep = run_verify(out_mp4)
        dur = rep["duration_sec"]
        sz = rep["size_mb"]
        if sz >= 3.8:
            raise RuntimeError(f"Video #{b_idx:02d} exceeded 3.8 MB cap: {sz} MB")
        print(f"[wave] PASS [{b_idx:02d}/56]: {out_mp4.name} | {sz} MB | {dur}s", flush=True)

        manifest[str(b_idx)] = {
            "batch_index": b_idx,
            "title": meta["title"],
            "category": meta["category"],
            "visual_style": meta["visual_style"],
            "publish_at": meta["publish_at"],
            "mp4_path": str(out_mp4),
            "size_mb": sz,
            "duration_sec": dur,
        }
        manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    end_idx = args.start + len(slice_scripts) - 1
    sync_to_repo(
        f"Add batch-56 Facts & Tech videos {args.start:02d}-{end_idx:02d} (4 art styles, rock-solid frame, <3.8 MB)",
        push=not args.no_push,
    )


if __name__ == "__main__":
    main()
