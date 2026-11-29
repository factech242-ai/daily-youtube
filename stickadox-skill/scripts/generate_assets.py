#!/usr/bin/env python3
"""
Generate copyright-free Stickadox cinematic audio assets into assets/audio/:
  - dark_ambient_bgm.wav : 64s dark ambient / suspenseful synth pad + subtle cinematic pulse
  - whoosh.wav           : stereo air-sweep scene transition whoosh
  - riser.wav            : ascending suspense synth + shimmer riser
  - pop.wav              : crisp modern UI pop for HUD cards & rolling counters
  - bass_drop.wav        : warm cinematic sub-bass drop for hooks, peaks & final twist
"""

import argparse
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, lfilter

SR = 48000


def lowpass(sig: np.ndarray, cutoff: float, order: int = 3) -> np.ndarray:
    nyq = 0.5 * SR
    b, a = butter(order, min(0.98, max(0.001, cutoff / nyq)), btype="low")
    return lfilter(b, a, sig)


def bandpass(sig: np.ndarray, low: float, high: float, order: int = 2) -> np.ndarray:
    nyq = 0.5 * SR
    b, a = butter(
        order,
        [max(0.001, low / nyq), min(0.98, high / nyq)],
        btype="band",
    )
    return lfilter(b, a, sig)


def normalize_stereo(left: np.ndarray, right: np.ndarray, target_peak: float = 0.88):
    peak = max(float(np.max(np.abs(left))), float(np.max(np.abs(right))), 1e-9)
    gain = target_peak / peak
    return left * gain, right * gain


def write_stereo_wav(path: Path, left: np.ndarray, right: np.ndarray, target_peak: float = 0.88):
    left, right = normalize_stereo(left, right, target_peak)
    interleaved = np.empty(len(left) * 2, dtype=np.int16)
    interleaved[0::2] = np.clip(left * 32767.0, -32768, 32767).astype(np.int16)
    interleaved[1::2] = np.clip(right * 32767.0, -32768, 32767).astype(np.int16)
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def generate_dark_ambient_bgm(path: Path, duration: float = 64.0):
    """Deep sub-bass C-minor dark ambient pad + subtle 64-BPM cinematic suspense pulse."""
    rng = np.random.default_rng(10000000)
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)

    # Slow organic modulation cycles (integer cycles over 64s for seamless loop)
    lfo_a = 0.5 + 0.5 * np.sin(2 * np.pi * (2.0 / duration) * t)
    lfo_b = 0.5 + 0.5 * np.sin(2 * np.pi * (3.0 / duration) * t + 1.4)
    lfo_c = 0.5 + 0.5 * np.sin(2 * np.pi * (5.0 / duration) * t + 2.7)

    # Wide stereo detuned C-minor9 dark pad (C2, G2, Bb2, D3, Eb3)
    def pad_channel(detune: float):
        c2 = np.sin(2 * np.pi * (65.406 + detune * 0.15) * t) * 0.44
        sub = np.sin(2 * np.pi * 32.703 * t) * 0.22
        g2 = np.sin(2 * np.pi * (97.999 - detune * 0.22) * t + 0.5) * (0.24 + 0.10 * lfo_a)
        bb2 = np.sin(2 * np.pi * (116.541 + detune * 0.28) * t + 1.1) * (0.14 + 0.08 * lfo_b)
        d3 = np.sin(2 * np.pi * (146.832 - detune * 0.30) * t + 2.0) * (0.10 + 0.07 * lfo_c)
        eb3 = np.sin(2 * np.pi * (155.563 + detune * 0.26) * t + 0.8) * (0.13 + 0.09 * (1.0 - lfo_a))
        shimmer = np.sin(2 * np.pi * (261.626 + detune * 0.45) * t) * (0.04 + 0.03 * lfo_b)
        raw = c2 + sub + g2 + bb2 + d3 + eb3 + shimmer
        return lowpass(raw, 420.0, order=3)

    left = pad_channel(+0.35)
    right = pad_channel(-0.35)

    # Subtle cinematic heartbeat / suspense synth pulse every 1.0s (60 BPM)
    beat_phase = t % 1.0
    pulse_env = np.minimum(1.0, beat_phase / 0.025) * np.exp(-beat_phase * 5.5)
    # Soft double-pulse accent every 4 beats for tension
    bar_accent = np.where((t % 4.0) < 1.0, 1.22, 0.88)
    pulse = np.sin(2 * np.pi * 65.406 * t) * pulse_env * bar_accent * 0.22
    pulse = lowpass(pulse, 160.0, order=2)

    # Faint dark atmospheric room air (keeps silence feeling cinematic, well below vocal band)
    air_l = bandpass(rng.standard_normal(n), 180.0, 620.0, order=2) * 0.018
    air_r = bandpass(rng.standard_normal(n), 180.0, 620.0, order=2) * 0.018

    left = left + pulse + air_l
    right = right + pulse + air_r

    # Smooth 0.4s crossfade boundary edges so looping never clicks
    fade_n = int(SR * 0.4)
    ramp = np.linspace(0.0, 1.0, fade_n)
    left[:fade_n] *= ramp
    right[:fade_n] *= ramp
    left[-fade_n:] *= ramp[::-1]
    right[-fade_n:] *= ramp[::-1]

    write_stereo_wav(path, left, right, target_peak=0.82)


def generate_whoosh(path: Path, duration: float = 0.16):
    rng = np.random.default_rng(101)
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    p = t / duration
    env = (np.sin(np.pi * p) ** 1.4) * np.exp(-((p - 0.45) ** 2) * 2.0)

    noise_l = rng.standard_normal(n)
    noise_r = rng.standard_normal(n)

    low_l = bandpass(noise_l, 180.0, 950.0, order=2) * 0.80
    low_r = bandpass(noise_r, 180.0, 950.0, order=2) * 0.80
    air_l = bandpass(noise_l, 1100.0, 3400.0, order=2) * (0.30 + 0.60 * p) * 0.48
    air_r = bandpass(noise_r, 1100.0, 3400.0, order=2) * (0.30 + 0.60 * p) * 0.48

    pan_l = np.cos(p * np.pi * 0.35)
    pan_r = np.sin((p * 0.7 + 0.3) * np.pi * 0.5)

    left = (low_l + air_l) * env * pan_l
    right = (low_r + air_r) * env * pan_r
    write_stereo_wav(path, left, right, target_peak=0.88)


def generate_riser(path: Path, duration: float = 0.90):
    rng = np.random.default_rng(202)
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    p = t / duration

    env = (p ** 2.0) * np.minimum(1.0, (duration - t) / 0.035)
    freq = 105.0 * (2.0 ** (p * 1.65))
    phase_l = 2 * np.pi * np.cumsum(freq) / SR
    phase_r = 2 * np.pi * np.cumsum(freq * 1.004) / SR

    tone_l = (np.sin(phase_l) * 0.62 + np.sin(phase_l * 1.5) * 0.24 + np.sin(phase_l * 2.0) * 0.14) * env
    tone_r = (np.sin(phase_r) * 0.62 + np.sin(phase_r * 1.5) * 0.24 + np.sin(phase_r * 2.0) * 0.14) * env

    shimmer_l = bandpass(rng.standard_normal(n), 950.0, 3600.0, order=2) * (p ** 2.4) * env * 0.32
    shimmer_r = bandpass(rng.standard_normal(n), 950.0, 3600.0, order=2) * (p ** 2.4) * env * 0.32

    write_stereo_wav(path, tone_l + shimmer_l, tone_r + shimmer_r, target_peak=0.88)


def generate_pop(path: Path, duration: float = 0.075):
    """Crisp soft glass UI pop for rapid scene cuts, HUD cards, and rolling counters."""
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    p = t / duration

    freq = 560.0 + 560.0 * (1.0 - np.exp(-p * 10.0))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.minimum(1.0, t / 0.003) * np.exp(-t * 62.0)

    body = np.sin(phase) * env * 0.78
    tick = np.sin(2 * np.pi * 2200.0 * t) * np.exp(-t * 120.0) * 0.22
    sig = body + tick
    write_stereo_wav(path, sig, sig * 0.96, target_peak=0.84)


def generate_bass_drop(path: Path, duration: float = 0.52):
    """Tight cinematic sub-bass drop for opening hook, peak stages, and twist reveal."""
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)

    freq = 112.0 * np.exp(-t * 6.5) + 36.0
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.minimum(1.0, t / 0.008) * np.exp(-t * 5.2)

    sub = np.sin(phase) * env
    warm_harm = np.tanh(np.sin(phase * 2.0) * 1.4) * np.exp(-t * 10.0) * 0.24
    punch = np.sin(2 * np.pi * 170.0 * t) * np.exp(-t * 42.0) * 0.22
    sig = lowpass(sub + warm_harm + punch, 290.0, order=2)
    write_stereo_wav(path, sig, sig, target_peak=0.92)


def generate_editorial_beat_bgm(path: Path, duration: float = 32.0):
    """Clean, subtle modern explainer beat (105 BPM muted kick + soft Rhodes chords + gentle shaker)."""
    rng = np.random.default_rng(20261129)
    n = int(SR * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)

    # 4-bar chord progression (Am7 -> Fmaj7 -> Cmaj7 -> G6) every 2 seconds = 8s cycle
    beat_len = 60.0 / 105.0
    chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
    ]
    bar_len = beat_len * 4.0
    pad_l = np.zeros(n, dtype=np.float64)
    pad_r = np.zeros(n, dtype=np.float64)
    for bi in range(int(duration / bar_len) + 1):
        i0 = int(bi * bar_len * SR)
        i1 = min(n, int((bi + 1) * bar_len * SR))
        if i0 >= n:
            break
        seg_t = t[i0:i1] - bi * bar_len
        env = np.minimum(1.0, seg_t / 0.08) * np.exp(-seg_t * 0.55)
        freqs = chords[bi % len(chords)]
        sig_l = sum(np.sin(2 * np.pi * (f * 1.001) * seg_t) for f in freqs) * 0.14 * env
        sig_r = sum(np.sin(2 * np.pi * (f * 0.999) * seg_t) for f in freqs) * 0.14 * env
        pad_l[i0:i1] += sig_l
        pad_r[i0:i1] += sig_r

    pad_l = lowpass(pad_l, 820.0, order=2)
    pad_r = lowpass(pad_r, 820.0, order=2)

    # Soft muted lo-fi kick on beats 1 and 3, light pluck pulse on every beat
    b_phase = t % beat_len
    kick_mask = ((np.floor(t / beat_len) % 2) == 0).astype(np.float64)
    kick_f = 95.0 * np.exp(-b_phase * 22.0) + 46.0
    kick_ph = 2 * np.pi * np.cumsum(kick_f) / SR
    kick = np.sin(kick_ph) * np.exp(-b_phase * 14.0) * kick_mask * 0.34
    kick = lowpass(kick, 220.0, order=2)

    # Subtle crisp shaker on off-beats
    half_phase = (t + beat_len * 0.5) % beat_len
    shaker_env = np.exp(-half_phase * 48.0)
    shaker_l = bandpass(rng.standard_normal(n), 3200.0, 6800.0, order=2) * shaker_env * 0.045
    shaker_r = bandpass(rng.standard_normal(n), 3200.0, 6800.0, order=2) * shaker_env * 0.045

    left = pad_l + kick + shaker_l
    right = pad_r + kick + shaker_r

    fade_n = int(SR * 0.25)
    ramp = np.linspace(0.0, 1.0, fade_n)
    left[:fade_n] *= ramp
    right[:fade_n] *= ramp
    left[-fade_n:] *= ramp[::-1]
    right[-fade_n:] *= ramp[::-1]

    write_stereo_wav(path, left, right, target_peak=0.80)


def ensure_audio_assets(assets_dir: Path, force: bool = False) -> dict:
    assets_dir.mkdir(parents=True, exist_ok=True)
    specs = {
        "bgm": (assets_dir / "dark_ambient_bgm.wav", generate_dark_ambient_bgm),
        "bgm_editorial": (assets_dir / "editorial_beat_bgm.wav", generate_editorial_beat_bgm),
        "whoosh": (assets_dir / "whoosh.wav", generate_whoosh),
        "riser": (assets_dir / "riser.wav", generate_riser),
        "pop": (assets_dir / "pop.wav", generate_pop),
        "bass_drop": (assets_dir / "bass_drop.wav", generate_bass_drop),
    }

    # Respect user-provided custom BGM track (bgm.mp3 or bgm.wav) if placed in assets/audio/
    custom_bgm = None
    for name in ("bgm.mp3", "bgm.wav", "dark_ambient_bgm.mp3"):
        cand = assets_dir / name
        if cand.exists() and cand.stat().st_size > 10_000:
            custom_bgm = cand
            break

    out = {}
    for key, (fpath, fn) in specs.items():
        if key == "bgm" and custom_bgm is not None:
            out[key] = custom_bgm
            continue
        if force or not fpath.exists() or fpath.stat().st_size < 1000:
            fn(fpath)
            print(f"[assets] Generated {fpath}")
        out[key] = fpath
    return out


def main():
    parser = argparse.ArgumentParser(description="Generate Stickadox cinematic BGM and SFX assets.")
    parser.add_argument(
        "--dir",
        default=str(Path(__file__).resolve().parent.parent / "assets" / "audio"),
        help="Output assets/audio directory",
    )
    parser.add_argument("--force", action="store_true", help="Regenerate even if files exist")
    args = parser.parse_args()
    assets = ensure_audio_assets(Path(args.dir), force=args.force)
    for k, v in assets.items():
        print(f"  {k}: {v} ({v.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
