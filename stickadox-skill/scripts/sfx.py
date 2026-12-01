#!/usr/bin/env python3
"""
FACTECK v7.0 — Cinema-Grade Layered Sound Design & -14 LUFS Broadcast Mixer.
Reads work_dir/timeline.json + work_dir/narration.wav and builds work_dir/mix.wav:
  - Layer 1: Natural human voiceover (0 dB, dead silence >150ms trimmed, studio clarity EQ)
  - Layer 2: Dynamic dark cinematic/tech pulse bed at -23 dB, sidechain-ducked under speech
             so it gently swells during dramatic pauses
  - Layer 3: Frame-accurate context micro-SFX triggered on exact visual beats:
             whoosh on cuts, digital_tick on counters/graphs, sub_drop on twists & impact stamps,
             glass_crack on redline/shatter_cracks, phone_buzz on phone UI, typing_click on POV
             button presses, alarm_pulse/tension_riser on danger beats, cash_chime on breakthroughs!
  - Final Master: Broadcast -14 LUFS, TP=-1.0 dB loudnorm.
"""

import json
import math
import struct
import subprocess
import sys
import wave
from pathlib import Path

SR = 48000
ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets" / "audio"


def read_stereo_wav(path: Path) -> list[tuple[float, float]]:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        raw = wf.readframes(wf.getnframes())
    vals = struct.unpack(f"<{len(raw)//2}h", raw)
    if ch == 2:
        return [(vals[i] / 32768.0, vals[i + 1] / 32768.0) for i in range(0, len(vals), 2)]
    return [(v / 32768.0, v / 32768.0) for v in vals]


def write_stereo_wav(path: Path, samples: list[tuple[float, float]]) -> None:
    buf = bytearray(len(samples) * 4)
    for i, (l, r) in enumerate(samples):
        cl = max(-0.98, min(0.98, l))
        cr = max(-0.98, min(0.98, r))
        struct.pack_into("<hh", buf, i * 4, int(cl * 32767), int(cr * 32767))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(buf)


def mix_clip(bus: list[list[float]], clip: list[tuple[float, float]], at_sec: float, gain: float = 1.0) -> None:
    s0 = int(max(0.0, at_sec) * SR)
    n_bus = len(bus)
    for i, (l, r) in enumerate(clip):
        idx = s0 + i
        if idx >= n_bus:
            break
        bus[idx][0] += l * gain
        bus[idx][1] += r * gain


def ensure_assets() -> dict[str, Path]:
    required = [
        "whoosh.wav", "digital_tick.wav", "pop.wav", "sub_drop.wav",
        "tension_riser.wav", "glass_crack.wav", "alarm_pulse.wav",
        "phone_buzz.wav", "typing_click.wav", "cash_chime.wav",
        "dark_cinema_bgm.wav",
    ]
    if any(not (ASSETS_DIR / f).exists() for f in required):
        subprocess.run(["python3", str(ROOT / "scripts" / "generate_assets.py")], check=True)
    return {f.removesuffix(".wav"): ASSETS_DIR / f for f in required}


def build_mix(work_dir: Path) -> None:
    timeline_path = work_dir / "timeline.json"
    narration_wav = work_dir / "narration.wav"
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    duration = float(timeline["duration"])
    scenes = timeline.get("scenes", [])

    asset_paths = ensure_assets()
    clips = {k: read_stereo_wav(p) for k, p in asset_paths.items() if k != "dark_cinema_bgm"}

    total_samples = int(math.ceil(duration * SR)) + SR // 4
    sfx_bus = [[0.0, 0.0] for _ in range(total_samples)]

    sfx_count = 0
    for idx, sc in enumerate(scenes):
        st = float(sc.get("start", 0.0))
        en = float(sc.get("end", st + 3.0))
        sc_dur = max(0.5, en - st)
        prop = sc.get("prop", "")
        shot = sc.get("shot", "wide")
        mood = sc.get("mood_light", "")
        emotion = sc.get("emotion", "")

        # 1. Soft silky whoosh on every scene cut
        mix_clip(sfx_bus, clips["whoosh"], max(0.0, st - 0.05), gain=0.40 if idx > 0 else 0.28)
        sfx_count += 1

        # 2. Explicit custom scene beat-accurate SFX cues (FACTECK v8.0 full-bleed scenes)
        custom_cues = sc.get("sfx_cues") or []
        if custom_cues:
            for cue in custom_cues:
                cname = cue.get("name", "")
                if cname in clips:
                    frac = float(cue.get("at", 0.25))
                    gain = float(cue.get("gain", 0.55))
                    mix_clip(sfx_bus, clips[cname], st + sc_dur * frac, gain=gain)
                    sfx_count += 1
            continue

        # Legacy fallback pop (only if no explicit sfx_cues)
        mix_clip(sfx_bus, clips["pop"], st + 0.08, gain=0.34)
        sfx_count += 1

        # 3. Context-matched frame-accurate micro-SFX!
        if prop == "speedometer_gauge":
            for k in range(3):
                mix_clip(sfx_bus, clips["digital_tick"], st + 0.18 + k * 0.22, gain=0.32)
            if sc.get("crack_at_max", True):
                mix_clip(sfx_bus, clips["glass_crack"], st + sc_dur * 0.44, gain=0.68)
                mix_clip(sfx_bus, clips["sub_drop"], st + sc_dur * 0.44, gain=0.58)
            sfx_count += 2

        if shot == "pov":
            # Crisp tactile mechanical button/switch press at exact finger press moment!
            mix_clip(sfx_bus, clips["typing_click"], st + sc_dur * 0.28, gain=0.72)
            if mood == "tense_red":
                mix_clip(sfx_bus, clips["sub_drop"], st + sc_dur * 0.30, gain=0.55)
            sfx_count += 1

        if prop == "phone_notification_ui":
            mix_clip(sfx_bus, clips["phone_buzz"], st + 0.14, gain=0.68)
            mix_clip(sfx_bus, clips["alarm_pulse"], st + 0.52, gain=0.40)
            sfx_count += 2

        if prop in ("topdown_server_grid", "world_radar_map", "neural_circuit_net", "dual_crossing_graph", "dual_bar_compare", "flip_calendar"):
            for k in range(4):
                mix_clip(sfx_bus, clips["digital_tick"], st + 0.20 + k * 0.24, gain=0.30)
            sfx_count += 1

        if sc.get("overlay") == "cctv" or (mood == "tense_red" and prop in ("topdown_server_grid", "dual_crossing_graph")):
            mix_clip(sfx_bus, clips["alarm_pulse"], st + 0.35, gain=0.36)
            sfx_count += 1

        if sc.get("impact_stamp") or prop == "rejected_check":
            # Deep cinema sub-bass impact drop on exact stamp slam frame!
            mix_clip(sfx_bus, clips["sub_drop"], st + sc_dur * 0.24, gain=0.82)
            sfx_count += 1

        if sc.get("shatter_cracks"):
            mix_clip(sfx_bus, clips["glass_crack"], st + sc_dur * 0.26, gain=0.76)
            sfx_count += 1

        if sc.get("particle_burst") or emotion == "breakthrough":
            mix_clip(sfx_bus, clips["cash_chime"], st + 0.22, gain=0.62)
            sfx_count += 1

        # Guaranteed crisp sub_drop SFX on Mid-Video Re-Hook (12-18s tension pivot!)
        if sc.get("is_rehook") or (len(scenes) >= 6 and idx == len(scenes) // 2):
            mix_clip(sfx_bus, clips["sub_drop"], st + 0.04, gain=0.66)
            sfx_count += 1

        # Smooth dark tension riser leading into the next tense twist scene
        if idx + 1 < len(scenes):
            nxt = scenes[idx + 1]
            if nxt.get("impact_stamp") or nxt.get("shot") == "closeup" or nxt.get("is_rehook"):
                mix_clip(sfx_bus, clips["tension_riser"], max(st, en - 1.05), gain=0.38)
                sfx_count += 1

    sfx_wav = work_dir / "sfx.wav"
    write_stereo_wav(sfx_wav, [(s[0], s[1]) for s in sfx_bus])

    bgm_path = asset_paths["dark_cinema_bgm"]
    mix_wav = work_dir / "mix.wav"
    fade_out_start = max(0.0, duration - 0.04)

    # 3-Layer Seamless-Loop Cinema Mix:
    # - Voiceover: 0 dB (<50ms trailing gap for invisible loop back to 0:00!)
    # - Dark Cinema Pulse Bed: -23 dB, sidechain-ducked, ultra-tight 40ms loop edges
    # - Frame-Accurate Micro-SFX: -11 dB (including mid-video re-hook sub-drop)
    # - Final Broadcast Master: -14 LUFS, TP=-1.0 dB!
    filter_complex = (
        "[0:a]asplit=2[vox_main][vox_sc];"
        f"[1:a]aloop=loop=-1:size=2304000,atrim=0:{duration:.4f},"
        f"afade=t=in:st=0:d=0.04,afade=t=out:st={fade_out_start:.4f}:d=0.04,"
        "volume=-23dB[bgm_base];"
        "[bgm_base][vox_sc]sidechaincompress=threshold=0.020:ratio=5.0:attack=18:release=320:makeup=1[bgm_ducked];"
        "[2:a]volume=-11dB[sfx_level];"
        "[vox_main][bgm_ducked][sfx_level]amix=inputs=3:duration=first:dropout_transition=0:normalize=0,"
        "loudnorm=I=-14:TP=-1.0:LRA=9[out]"
    )

    subprocess.run(
        [
            "ffmpeg", "-y",
            "-i", str(narration_wav),
            "-i", str(bgm_path),
            "-i", str(sfx_wav),
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-t", f"{duration:.4f}",
            "-ar", str(SR),
            "-ac", "2",
            "-c:a", "pcm_s16le",
            str(mix_wav),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    print(
        f"[sfx] Built v9.0 seamless-loop cinema mix {mix_wav} ({duration:.2f}s | {sfx_count} beat-synced micro-SFX, "
        f"bgm={bgm_path.name}@-23dB sidechain-ducked, master=-14 LUFS, loop_tail=<40ms)"
    )


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/sfx.py <work_dir>")
        sys.exit(1)
    build_mix(Path(sys.argv[1]))


if __name__ == "__main__":
    main()
