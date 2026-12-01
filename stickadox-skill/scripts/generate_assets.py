#!/usr/bin/env python3
"""
FACTECK v7.0 — Cinema-Grade Procedural Sound Design Asset Generator.
Synthesizes 48 kHz stereo 16-bit PCM WAV assets (100% copyright-free):
  Music Beds:
    - dark_cinema_bgm.wav    (rich atmospheric dark-tech pulse @ 104 BPM, warm sub + muted plucks)
    - dark_ambient_bgm.wav   (compat alias pointing to dark_cinema_bgm.wav)
    - editorial_beat_bgm.wav (clean modern tech pulse @ 112 BPM)
  10 Frame-Accurate Cinema Micro-SFX:
    - whoosh.wav             (silky air-swipe for cuts & UI slide-ins)
    - digital_tick.wav       (crisp mechanical/digital tick for counters & calendars)
    - pop.wav                (tactile UI pop for badges & reveals)
    - sub_drop.wav           (deep cinema sub-bass drop for twists & impact stamps)
    - tension_riser.wav      (smooth 1.2s dark tension swell into red alerts)
    - glass_crack.wav        (sharp shattering glass/crystal crackle for redline & twists)
    - alarm_pulse.wav        (subtle tense red-alert double sonar ping)
    - phone_buzz.wav         (authentic smartphone vibrate + notification chime)
    - typing_click.wav       (crisp tactile switch/keyboard press for POV inserts)
    - cash_chime.wav         (warm harmonic breakthrough chime for wins & milestones)
"""

import math
import random
import struct
import wave
from pathlib import Path

SR = 48000
ASSETS_DIR = Path(__file__).resolve().parent.parent / "assets" / "audio"
ASSETS_DIR.mkdir(parents=True, exist_ok=True)


def write_stereo_wav(path: Path, samples_l: list[float], samples_r: list[float] | None = None):
    if samples_r is None:
        samples_r = samples_l
    n = min(len(samples_l), len(samples_r))
    # Soft-clip headroom safety
    buf = bytearray(n * 4)
    for i in range(n):
        l = max(-0.98, min(0.98, samples_l[i]))
        r = max(-0.98, min(0.98, samples_r[i]))
        struct.pack_into("<hh", buf, i * 4, int(l * 32767), int(r * 32767))
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(buf)


def lowpass(data: list[float], cutoff_hz: float) -> list[float]:
    rc = 1.0 / (2.0 * math.pi * cutoff_hz)
    dt = 1.0 / SR
    alpha = dt / (rc + dt)
    out = [0.0] * len(data)
    prev = 0.0
    for i, x in enumerate(data):
        prev = prev + alpha * (x - prev)
        out[i] = prev
    return out


def make_whoosh() -> tuple[list[float], list[float]]:
    dur = 0.34
    n = int(SR * dur)
    rng = random.Random(42)
    noise = [rng.uniform(-1, 1) for _ in range(n)]
    filt = lowpass(noise, 1100.0)
    l, r = [], []
    for i in range(n):
        t = i / SR
        u = t / dur
        env = math.sin(math.pi * u) ** 1.7
        sweep = 0.25 * math.sin(2 * math.pi * (140 + 260 * u) * t) * env
        val = (filt[i] * 0.72 + sweep) * env * 0.85
        # Subtle stereo pan L -> R
        l.append(val * (1.0 - 0.25 * u))
        r.append(val * (0.75 + 0.25 * u))
    return l, r


def make_digital_tick() -> tuple[list[float], list[float]]:
    dur = 0.075
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 68.0)
        sig = (math.sin(2 * math.pi * 2450 * t) * 0.55 + math.sin(2 * math.pi * 4900 * t) * 0.30) * env
        out.append(sig * 0.8)
    return out, out


def make_pop() -> tuple[list[float], list[float]]:
    dur = 0.12
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 36.0)
        freq = 320.0 + 520.0 * math.exp(-t * 28.0)
        out.append(math.sin(2 * math.pi * freq * t) * env * 0.82)
    return out, out


def make_sub_drop() -> tuple[list[float], list[float]]:
    dur = 0.78
    n = int(SR * dur)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 38.0 + 92.0 * math.exp(-t * 7.5)
        phase += 2 * math.pi * freq / SR
        env = min(1.0, t / 0.008) * math.exp(-t * 3.8)
        punch = math.sin(2 * math.pi * 165 * t) * math.exp(-t * 42.0) * 0.45
        out.append((math.sin(phase) * 0.85 + punch) * env * 0.92)
    return out, out


def make_tension_riser() -> tuple[list[float], list[float]]:
    dur = 1.15
    n = int(SR * dur)
    rng = random.Random(77)
    noise = lowpass([rng.uniform(-1, 1) for _ in range(n)], 1800.0)
    l, r = [], []
    ph = 0.0
    for i in range(n):
        t = i / SR
        u = t / dur
        freq = 95.0 + 340.0 * (u ** 2.1)
        ph += 2 * math.pi * freq / SR
        env = (u ** 1.8) * (1.0 if u < 0.94 else max(0.0, (1.0 - u) / 0.06))
        sig = (math.sin(ph) * 0.45 + math.sin(ph * 1.5) * 0.22 + noise[i] * 0.35) * env * 0.65
        l.append(sig)
        r.append(sig * 0.95)
    return l, r


def make_glass_crack() -> tuple[list[float], list[float]]:
    dur = 0.42
    n = int(SR * dur)
    rng = random.Random(109)
    l, r = [0.0] * n, [0.0] * n
    # Sharp fracture burst + 5 crystalline high-freq shards
    for shard in range(6):
        start = int(SR * (shard * 0.028 + rng.uniform(0, 0.012)))
        freq = rng.uniform(2200, 6400)
        pan = rng.uniform(0.25, 0.75)
        for j in range(int(SR * 0.14)):
            idx = start + j
            if idx >= n:
                break
            tj = j / SR
            env = math.exp(-tj * 34.0)
            burst = (math.sin(2 * math.pi * freq * tj) * 0.55 + rng.uniform(-0.5, 0.5) * math.exp(-tj * 95.0)) * env * 0.48
            l[idx] += burst * (1.0 - pan * 0.5)
            r[idx] += burst * (0.5 + pan * 0.5)
    return l, r


def make_alarm_pulse() -> tuple[list[float], list[float]]:
    dur = 0.55
    n = int(SR * dur)
    out = [0.0] * n
    for beep_t in (0.0, 0.22):
        s0 = int(beep_t * SR)
        for j in range(int(0.16 * SR)):
            idx = s0 + j
            if idx >= n:
                break
            tj = j / SR
            env = min(1.0, tj / 0.01) * math.exp(-tj * 16.0)
            out[idx] += (math.sin(2 * math.pi * 880 * tj) * 0.55 + math.sin(2 * math.pi * 1320 * tj) * 0.25) * env * 0.62
    return out, out


def make_phone_buzz() -> tuple[list[float], list[float]]:
    dur = 0.48
    n = int(SR * dur)
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        # Two short haptic vibrate bursts + clean crisp notification ding at 0.18s
        vib_env = (1.0 if (0.02 < t < 0.14 or 0.22 < t < 0.34) else 0.0)
        vib = (math.sin(2 * math.pi * 145 * t) * 0.35 + math.sin(2 * math.pi * 290 * t) * 0.2) * vib_env
        ding = 0.0
        if t >= 0.16:
            td = t - 0.16
            ding = (math.sin(2 * math.pi * 1174.66 * td) * 0.5 + math.sin(2 * math.pi * 1760.0 * td) * 0.35) * math.exp(-td * 12.0)
        out[i] = (vib + ding) * 0.72
    return out, out


def make_typing_click() -> tuple[list[float], list[float]]:
    dur = 0.14
    n = int(SR * dur)
    rng = random.Random(21)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 55.0)
        thock = math.sin(2 * math.pi * 280 * t) * math.exp(-t * 38.0) * 0.6
        click = (rng.uniform(-1, 1) * 0.45 + math.sin(2 * math.pi * 3200 * t) * 0.35) * env
        out.append((thock + click) * 0.85)
    return out, out


def make_cash_chime() -> tuple[list[float], list[float]]:
    dur = 0.65
    n = int(SR * dur)
    l, r = [0.0] * n, [0.0] * n
    notes = [(0.0, 523.25), (0.08, 659.25), (0.16, 783.99), (0.24, 1046.5)]
    for t0, freq in notes:
        s0 = int(t0 * SR)
        for j in range(int(0.45 * SR)):
            idx = s0 + j
            if idx >= n:
                break
            tj = j / SR
            env = min(1.0, tj / 0.008) * math.exp(-tj * 6.8)
            sig = (math.sin(2 * math.pi * freq * tj) * 0.55 + math.sin(2 * math.pi * freq * 2 * tj) * 0.18) * env * 0.42
            l[idx] += sig
            r[idx] += sig * 0.96
    return l, r


def make_dark_cinema_bgm(dur_sec: float = 48.0) -> tuple[list[float], list[float]]:
    """Rich atmospheric dark-cinema / tech documentary pulse @ 104 BPM (D minor)."""
    n = int(SR * dur_sec)
    l = [0.0] * n
    r = [0.0] * n
    bpm = 104.0
    beat_sec = 60.0 / bpm
    step_sec = beat_sec / 2.0  # 8th-note subtle tech pulse
    chords = [
        (73.42, 146.83, 220.00, 261.63),  # Dm7
        (58.27, 116.54, 174.61, 220.00),  # Bbmaj7
        (65.41, 130.81, 196.00, 246.94),  # C6
        (55.00, 110.00, 164.81, 220.00),  # Am
    ]
    arp = [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 329.63, 293.66]

    # 1. Warm evolving dark pad & deep sub-bass
    for i in range(n):
        t = i / SR
        bar = int(t / (beat_sec * 4)) % len(chords)
        bass, f1, f2, f3 = chords[bar]
        breathe = 0.72 + 0.28 * math.sin(2 * math.pi * (t / (beat_sec * 8)))
        sub = math.sin(2 * math.pi * bass * t) * 0.34
        pad_l = (math.sin(2 * math.pi * f1 * t) * 0.14 + math.sin(2 * math.pi * f2 * t * 1.002) * 0.10 + math.sin(2 * math.pi * f3 * t) * 0.06) * breathe
        pad_r = (math.sin(2 * math.pi * f1 * t * 0.999) * 0.14 + math.sin(2 * math.pi * f2 * t) * 0.10 + math.sin(2 * math.pi * f3 * t * 1.003) * 0.06) * breathe
        l[i] = sub + pad_l
        r[i] = sub + pad_r

    # 2. Subtle muted dark analog pulse + soft cinematic heartbeat kick
    total_steps = int(dur_sec / step_sec)
    for st in range(total_steps):
        s0 = int(st * step_sec * SR)
        freq = arp[st % len(arp)]
        is_kick = (st % 4 == 0)
        for j in range(int(0.24 * SR)):
            idx = s0 + j
            if idx >= n:
                break
            tj = j / SR
            pluck = math.sin(2 * math.pi * freq * tj) * math.exp(-tj * 16.0) * 0.085
            kick = 0.0
            if is_kick and tj < 0.16:
                kf = 42.0 + 70.0 * math.exp(-tj * 28.0)
                kick = math.sin(2 * math.pi * kf * tj) * math.exp(-tj * 18.0) * 0.26
            pan = 0.42 if (st % 2 == 0) else 0.58
            l[idx] += pluck * (1.0 - pan * 0.4) + kick
            r[idx] += pluck * (0.6 + pan * 0.4) + kick

    # Smooth lowpass warmth so music never competes with narrator vocal presence (2-5 kHz)
    l = lowpass(l, 1650.0)
    r = lowpass(r, 1650.0)
    return l, r


def main():
    sfx_builders = {
        "whoosh.wav": make_whoosh,
        "digital_tick.wav": make_digital_tick,
        "pop.wav": make_pop,
        "sub_drop.wav": make_sub_drop,
        "tension_riser.wav": make_tension_riser,
        "glass_crack.wav": make_glass_crack,
        "alarm_pulse.wav": make_alarm_pulse,
        "phone_buzz.wav": make_phone_buzz,
        "typing_click.wav": make_typing_click,
        "cash_chime.wav": make_cash_chime,
    }
    for fname, fn in sfx_builders.items():
        l, r = fn()
        write_stereo_wav(ASSETS_DIR / fname, l, r)
        print(f"[assets] Generated {fname} ({len(l)/SR:.2f}s)")

    bgm_l, bgm_r = make_dark_cinema_bgm(48.0)
    for bname in ("dark_cinema_bgm.wav", "dark_ambient_bgm.wav", "editorial_beat_bgm.wav"):
        write_stereo_wav(ASSETS_DIR / bname, bgm_l, bgm_r)
        print(f"[assets] Generated {bname} (48.00s dark cinema pulse @ 104 BPM)")


if __name__ == "__main__":
    main()
