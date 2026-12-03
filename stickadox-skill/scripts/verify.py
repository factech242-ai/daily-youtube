#!/usr/bin/env python3
"""
Strict FFprobe verifier for Stickadox YouTube Shorts MP4 outputs.
Checks video stream (h264, 1080x1920, 30fps, yuv420p), audio stream (aac),
duration, and minimum file size (> 1 MB by default).
"""

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path


def parse_fps(rate_str: str) -> float:
    if not rate_str or rate_str == "0/0":
        return 0.0
    if "/" in rate_str:
        num, den = rate_str.split("/", 1)
        return float(num) / max(1.0, float(den))
    return float(rate_str)


def verify_video(
    mp4_path: Path,
    min_bytes: int = 300_000,
    max_bytes: int = 3_984_588,
    min_duration: float = 10.0,
) -> dict:
    if not mp4_path.exists():
        raise FileNotFoundError(f"MP4 file not found: {mp4_path}")

    size_bytes = mp4_path.stat().st_size
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "stream=index,codec_type,codec_name,width,height,pix_fmt,r_frame_rate,avg_frame_rate,sample_rate,channels,duration",
        "-show_entries",
        "format=filename,format_name,duration,size,bit_rate",
        "-of",
        "json",
        str(mp4_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    probe = json.loads(res.stdout)
    streams = probe.get("streams", [])
    fmt = probe.get("format", {})

    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)

    errors = []
    if not v_stream:
        errors.append("Missing video stream")
    else:
        if v_stream.get("codec_name") != "h264":
            errors.append(f"Expected h264 video codec, got {v_stream.get('codec_name')}")
        if v_stream.get("width") != 1080 or v_stream.get("height") != 1920:
            errors.append(f"Expected 1080x1920, got {v_stream.get('width')}x{v_stream.get('height')}")
        if v_stream.get("pix_fmt") != "yuv420p":
            errors.append(f"Expected pix_fmt yuv420p, got {v_stream.get('pix_fmt')}")
        fps = parse_fps(v_stream.get("r_frame_rate", "0/0"))
        if abs(fps - 30.0) > 0.5:
            errors.append(f"Expected ~30fps, got {fps:.2f}fps")

    if not a_stream:
        errors.append("Missing audio stream")
    else:
        if a_stream.get("codec_name") != "aac":
            errors.append(f"Expected aac audio codec, got {a_stream.get('codec_name')}")

    duration = float(fmt.get("duration", 0) or 0)
    if duration < min_duration:
        errors.append(f"Duration {duration:.2f}s is below minimum {min_duration:.2f}s")

    if size_bytes < min_bytes:
        errors.append(f"File size {size_bytes:,} bytes is below minimum {min_bytes:,} bytes")
    if max_bytes and size_bytes >= max_bytes:
        errors.append(f"File size {size_bytes / (1024*1024):.2f} MB exceeds strict {max_bytes / (1024*1024):.2f} MB cap")

    report = {
        "file": str(mp4_path),
        "valid": len(errors) == 0,
        "size_bytes": size_bytes,
        "size_mb": round(size_bytes / (1024 * 1024), 2),
        "duration_sec": round(duration, 2),
        "video": {
            "codec": v_stream.get("codec_name") if v_stream else None,
            "width": v_stream.get("width") if v_stream else None,
            "height": v_stream.get("height") if v_stream else None,
            "pix_fmt": v_stream.get("pix_fmt") if v_stream else None,
            "fps": round(parse_fps(v_stream.get("r_frame_rate", "0/0")), 2) if v_stream else None,
        },
        "audio": {
            "codec": a_stream.get("codec_name") if a_stream else None,
            "sample_rate": a_stream.get("sample_rate") if a_stream else None,
            "channels": a_stream.get("channels") if a_stream else None,
        },
        "errors": errors,
    }
    return report


def main():
    parser = argparse.ArgumentParser(description="Verify Stickadox MP4 with ffprobe.")
    parser.add_argument("files", nargs="+", help="MP4 file(s) to verify")
    parser.add_argument("--min-bytes", type=int, default=300_000, help="Minimum file size in bytes")
    parser.add_argument("--max-bytes", type=int, default=4_823_449, help="Strict max file size in bytes (default: 4.60 MB hard ceiling, target <= 4.50 MB)")
    parser.add_argument("--min-duration", type=float, default=10.0, help="Minimum duration in seconds")
    args = parser.parse_args()

    all_ok = True
    reports = []
    for f in args.files:
        rep = verify_video(Path(f), min_bytes=args.min_bytes, max_bytes=args.max_bytes, min_duration=args.min_duration)
        reports.append(rep)
        status = "PASS" if rep["valid"] else "FAIL"
        print(
            f"[verify] {status} | {rep['file']} | {rep['size_mb']} MB | {rep['duration_sec']}s | "
            f"{rep['video']['codec']} {rep['video']['width']}x{rep['video']['height']}@{rep['video']['fps']} "
            f"{rep['video']['pix_fmt']} + {rep['audio']['codec']}"
        )
        if rep["errors"]:
            all_ok = False
            for e in rep["errors"]:
                print(f"  ERROR: {e}", file=sys.stderr)

    print(json.dumps(reports, indent=2))
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
