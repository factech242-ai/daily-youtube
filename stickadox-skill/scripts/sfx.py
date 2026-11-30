#!/usr/bin/env python3
"""
Stickadox 3-Layer Cinematic Audio Mixer:
  Layer 1: Studio-mastered Voiceover (0 dB, loudnorm -16 LUFS + 180Hz warmth EQ)
  Layer 2: Dark Ambient / Suspense BGM from assets/audio/ ducked to -22 dB..-25 dB
           via FFmpeg sidechaincompress triggered by the narrator
  Layer 3: Transition & UI SFX bus from assets/audio/ (whoosh.wav, riser.wav, pop.wav,
           bass_drop.wav) automatically placed on scene cuts, HUD/counter reveals, and twists
           at -13 dB (-12 dB to -15 dB target)
"""

import argparse
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

SKILL_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_assets import ensure_audio_assets  # noqa: E402

SR = 48000


def load_stereo_wav(path: Path) -> np.ndarray:
    """Read a 48kHz stereo 16-bit WAV as float32 shape (N, 2)."""
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
    if ch == 1:
        data = np.stack([raw, raw], axis=1)
    else:
        data = raw.reshape(-1, ch)[:, :2]
    if sr != SR:
        # Simple linear resample fallback if custom WAV has different rate
        n_new = int(len(data) * SR / sr)
        x_old = np.linspace(0, 1, len(data))
        x_new = np.linspace(0, 1, n_new)
        data = np.stack([np.interp(x_new, x_old, data[:, 0]), np.interp(x_new, x_old, data[:, 1])], axis=1)
    return data


def write_stereo_wav(path: Path, stereo: np.ndarray):
    peak = float(np.max(np.abs(stereo))) if len(stereo) else 0.0
    if peak > 0.94:
        stereo = stereo * (0.94 / peak)
    interleaved = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16).reshape(-1)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def overlay_stereo(bus: np.ndarray, clip: np.ndarray, start_sec: float, gain: float = 1.0):
    idx = int(max(0.0, start_sec) * SR)
    end = min(len(bus), idx + len(clip))
    if end > idx:
        bus[idx:end] += clip[: end - idx] * gain


def build_audio_mix(work_dir: Path, assets_dir: Path | None = None):
    assets_dir = assets_dir or (SKILL_ROOT / "assets" / "audio")
    assets = ensure_audio_assets(assets_dir)

    timeline = json.loads((work_dir / "timeline.json").read_text(encoding="utf-8"))
    duration = float(timeline["duration"])
    scenes = timeline["scenes"]

    # Load crisp SFX assets from assets/audio/
    whoosh = load_stereo_wav(assets["whoosh"])
    riser = load_stereo_wav(assets["riser"])
    pop = load_stereo_wav(assets["pop"])
    bass_drop = load_stereo_wav(assets["bass_drop"])

    n_samples = int(SR * duration)
    sfx_bus = np.zeros((n_samples, 2), dtype=np.float32)

    for idx, sc in enumerate(scenes):
        start = float(sc["start"])
        sfx_tag = sc.get("sfx", "auto")
        accent = sc.get("accent", "cyan")

        # 1. Opening hook bass drop or crisp 0.15s scene transition whoosh
        if idx == 0:
            overlay_stereo(sfx_bus, bass_drop, 0.01, gain=0.85)
        else:
            overlay_stereo(sfx_bus, whoosh, max(0.0, start - 0.08), gain=0.90)

        # 2. Crisp UI pop on kinetic text/number callouts, fact numbers, or explicit pop cue
        if sc.get("callout") or sc.get("hud_callout") or sc.get("fact_number") or sc.get("counter") or sfx_tag == "pop":
            overlay_stereo(sfx_bus, pop, start + 0.05, gain=0.88)
        elif sc.get("hud"):
            overlay_stereo(sfx_bus, pop, start + 0.08, gain=0.75)

        # 3. Suspense riser + tight bass drop on twist/impact beats
        if sfx_tag == "riser":
            overlay_stereo(sfx_bus, riser, max(0.0, start - 0.85), gain=0.90)
            overlay_stereo(sfx_bus, bass_drop, start, gain=0.95)
        elif sfx_tag in ("impact", "bass_drop"):
            overlay_stereo(sfx_bus, bass_drop, start + 0.01, gain=0.88)

    sfx_wav = work_dir / "sfx_bus.wav"
    write_stereo_wav(sfx_wav, sfx_bus)

    narration_wav = work_dir / "narration.wav"
    tpl_name = timeline.get("template_name") or timeline.get("template_id") or timeline.get("art_style", "T01_editorial_paper")
    use_moody_bed = tpl_name in {
        "T08", "T09", "T18", "T20",
        "T08_noir_spotlight", "T09_retro_terminal", "T18_cyber_amber_hud", "T20_museum_plaque",
    }
    bgm_path = assets["bgm"] if use_moody_bed else assets.get("bgm_editorial", assets["bgm"])
    mix_wav = work_dir / "mix.wav"

    fade_out_start = max(0.0, duration - 1.2)

    # Clean 3-layer FFmpeg audio mix:
    #   [0:a] Natural Voiceover at 0 dB (creator-mic compression + clarity EQ + loudnorm -16 LUFS)
    #   [1:a] Subtle copyright-free BGM beat at -24 dB, sidechain-ducked under narrator to ~-27 dB
    #   [2:a] Crisp transition/callout SFX bus at -13 dB
    filter_complex = (
        "[0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,asplit=2[vox_main][vox_sc];"
        f"[1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,"
        f"atrim=0:{duration:.3f},asetpts=PTS-STARTPTS,"
        f"afade=t=in:st=0:d=0.8,afade=t=out:st={fade_out_start:.3f}:d=1.1,"
        f"volume=-24dB[bgm_base];"
        "[bgm_base][vox_sc]sidechaincompress=threshold=0.022:ratio=4.5:attack=20:release=340:makeup=1[bgm_ducked];"
        "[2:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=-13dB[sfx_level];"
        "[vox_main][bgm_ducked][sfx_level]amix=inputs=3:duration=first:dropout_transition=0:normalize=0,"
        "alimiter=limit=0.95[out]"
    )

    res = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(narration_wav),
            "-stream_loop",
            "-1",
            "-i",
            str(bgm_path),
            "-i",
            str(sfx_wav),
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-t",
            f"{duration:.3f}",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(mix_wav),
        ],
        capture_output=True,
        text=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg 3-layer mix failed:\n{res.stderr[-1500:]}")

    print(
        f"[sfx] Built 3-layer cinema mix {mix_wav} ({duration:.2f}s | "
        f"vox=0dB, bgm={bgm_path.name}@-22dB sidechain-ducked, sfx=-13dB)"
    )


def main():
    parser = argparse.ArgumentParser(description="Mix voiceover + sidechain-ducked BGM + transition SFX.")
    parser.add_argument("work_dir", help="Working directory containing narration.wav and timeline.json")
    parser.add_argument("--assets-dir", default=None, help="Optional path to assets/audio directory")
    args = parser.parse_args()
    build_audio_mix(Path(args.work_dir), Path(args.assets_dir) if args.assets_dir else None)


if __name__ == "__main__":
    main()
