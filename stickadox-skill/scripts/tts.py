#!/usr/bin/env python3
"""
Natural, conversational human English YouTube-creator storytelling voiceover via edge-tts
(en-US-AndrewNeural / en-US-BrianNeural, rate="+6%", pitch="+0Hz" — NO robotic over-speeding),
with FFmpeg dead-air silence stripping (>150ms via silenceremove),
creator-mic mastering (gentle compression + warmth/clarity EQ + loudnorm),
and exact post-trim word alignment for FACTECK Stickadox captions.
"""

import argparse
import asyncio
import json
import os
import re
import subprocess
import wave
from pathlib import Path

import edge_tts
import numpy as np

DEFAULT_VOICE = "en-US-AndrewNeural"
VOICE_FALLBACK_CHAIN = [
    "en-US-AndrewNeural",
    "en-US-BrianNeural",
    "en-US-BrianMultilingualNeural",
    "en-US-ChristopherNeural",
]
DEFAULT_RATE = "+6%"
DEFAULT_PITCH = "+0Hz"
SCENE_GAP_SEC = 0.03


def probe_duration(audio_path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def detect_speech_bounds(wav_path: Path, total_dur: float) -> tuple[float, float]:
    try:
        with wave.open(str(wav_path), "rb") as wf:
            sr = wf.getframerate()
            ch = wf.getnchannels()
            raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        mono = raw.reshape(-1, ch).mean(axis=1) if ch > 1 else raw
        win = max(1, int(sr * 0.02))
        n_win = len(mono) // win
        if n_win < 2:
            return 0.0, max(0.15, total_dur)
        rms = np.sqrt(np.mean(mono[: n_win * win].reshape(n_win, win) ** 2, axis=1))
        thresh = max(0.010, float(np.max(rms)) * 0.05)
        voiced = np.where(rms > thresh)[0]
        if len(voiced) == 0:
            return 0.0, max(0.15, total_dur)
        start_s = max(0.0, float(voiced[0]) * 0.02 - 0.01)
        end_s = min(total_dur, float(voiced[-1] + 1) * 0.02 + 0.02)
        return start_s, max(start_s + 0.12, end_s)
    except Exception:
        return 0.0, max(0.15, total_dur)


def word_weight(tok: str) -> tuple[float, float]:
    clean = re.sub(r"[^\w']", "", tok)
    spoken = max(1.6, len(clean) * 0.85 + 0.9)
    pause = 0.0
    if "..." in tok or "…" in tok:
        pause = 1.1
    elif "—" in tok or "--" in tok:
        pause = 0.9
    elif tok.endswith((".", "!", "?")):
        pause = 1.0
    elif tok.endswith((",", ";", ":")):
        pause = 0.55
    return spoken, pause


def align_words_to_window(text: str, start_s: float, end_s: float) -> list[dict]:
    tokens = [w for w in text.strip().split() if w]
    if not tokens:
        return []
    weights = [word_weight(w) for w in tokens]
    total_units = sum(sw + (pw if i < len(weights) - 1 else 0.0) for i, (sw, pw) in enumerate(weights))
    usable = max(0.12, end_s - start_s)
    cursor = start_s
    out = []
    for i, (tok, (sw, pw)) in enumerate(zip(tokens, weights)):
        wdur = usable * (sw / max(1e-6, total_units))
        display_word = tok.strip("—") if tok != "—" else tok
        if display_word:
            out.append(
                {
                    "word": display_word,
                    "start": cursor,
                    "end": cursor + max(0.05, wdur),
                }
            )
        cursor += wdur
        if i < len(weights) - 1:
            cursor += usable * (pw / max(1e-6, total_units))
    return out


async def synth_scene_once(text: str, out_mp3: Path, voice: str, rate: str, pitch: str, boundary: str):
    communicate = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        boundary=boundary,
    )
    audio_chunks = bytearray()
    async for chunk in communicate.stream():
        if chunk.get("type") == "audio":
            audio_chunks.extend(chunk["data"])
    if not audio_chunks:
        raise RuntimeError(f"No audio bytes received for voice={voice}")
    out_mp3.write_bytes(audio_chunks)


async def synth_scene_with_fallback(text: str, out_mp3: Path, preferred_voice: str, rate: str, pitch: str):
    candidates = [preferred_voice] + [v for v in VOICE_FALLBACK_CHAIN if v != preferred_voice]
    last_err = None
    for voice in candidates:
        boundaries = ["SentenceBoundary"] if "Multilingual" in voice else ["WordBoundary", "SentenceBoundary"]
        for boundary in boundaries:
            for attempt in range(1, 3):
                try:
                    await asyncio.wait_for(
                        synth_scene_once(text, out_mp3, voice, rate, pitch, boundary),
                        timeout=25.0,
                    )
                    return voice
                except Exception as exc:
                    last_err = exc
                    await asyncio.sleep(0.6 * attempt)
    raise RuntimeError(f"All edge-tts voices failed: {last_err}")


async def build_narration(script_path: Path, work_dir: Path, voice: str, rate: str, pitch: str):
    script = json.loads(script_path.read_text(encoding="utf-8"))
    scenes = script.get("scenes", [])
    if not scenes:
        raise ValueError("Script JSON must contain a non-empty 'scenes' array.")

    work_dir.mkdir(parents=True, exist_ok=True)
    clips_dir = work_dir / "tts_clips"
    clips_dir.mkdir(exist_ok=True)

    # Micro 30ms breath gap only between cuts (zero dead air)
    gap_wav = clips_dir / "gap.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
            "-t", f"{SCENE_GAP_SEC:.3f}", "-c:a", "pcm_s16le", str(gap_wav),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )

    concat_list = []
    timeline_scenes = []
    cursor = 0.0
    used_voice = voice

    # Strip leading silence + any internal dead-air pauses > 0.15s below -40dB
    silence_filter = (
        "silenceremove="
        "start_periods=1:start_silence=0.03:start_threshold=-40dB:"
        "stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB"
    )

    for idx, sc in enumerate(scenes):
        narration = sc["narration"].strip()
        raw_mp3 = clips_dir / f"scene_{idx:02d}.mp3"
        trimmed_wav = clips_dir / f"scene_{idx:02d}.wav"

        used_voice = await synth_scene_with_fallback(narration, raw_mp3, used_voice, rate, pitch)

        # Decode + strip dead-air silence directly per scene clip
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(raw_mp3),
                "-af", silence_filter,
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
                str(trimmed_wav),
            ],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
        )

        dur = probe_duration(trimmed_wav)
        if dur < 0.25:
            # Safety fallback if silenceremove over-trimmed a very short exclamation
            subprocess.run(
                [
                    "ffmpeg", "-y", "-i", str(raw_mp3),
                    "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
                    str(trimmed_wav),
                ],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
            )
            dur = probe_duration(trimmed_wav)

        # Re-align words tightly to the actual trimmed speech envelope
        s0, s1 = detect_speech_bounds(trimmed_wav, dur)
        words = align_words_to_window(narration, s0, s1)

        shifted_words = [
            {
                "word": w["word"],
                "start": round(cursor + w["start"], 4),
                "end": round(cursor + w["end"], 4),
            }
            for w in words
        ]

        scene_entry = dict(sc)
        scene_entry["start"] = round(cursor, 4)
        scene_entry["end"] = round(cursor + dur + (SCENE_GAP_SEC if idx < len(scenes) - 1 else 0.0), 4)
        scene_entry["speechEnd"] = round(cursor + dur, 4)
        scene_entry["words"] = shifted_words
        timeline_scenes.append(scene_entry)

        concat_list.append(trimmed_wav)
        cursor += dur
        if idx < len(scenes) - 1:
            concat_list.append(gap_wav)
            cursor += SCENE_GAP_SEC

    # Seamless Loop Audio Engineering: strip all trailing silence on final scene (< 50ms loop gap!)
    if concat_list:
        last_clip = concat_list[-1]
        trimmed_end = clips_dir / "scene_last_looptrim.wav"
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(last_clip),
                "-af", "areverse,silenceremove=start_periods=1:start_silence=0.015:start_threshold=-38dB,areverse",
                "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(trimmed_end),
            ],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
        )
        new_last_dur = probe_duration(trimmed_end)
        if new_last_dur >= 0.30:
            old_last_dur = probe_duration(last_clip)
            concat_list[-1] = trimmed_end
            cursor = max(0.30, cursor - (old_last_dur - new_last_dur))

    # Ultra-tight 0.03s (30ms < 50ms) loop-safe click-free pad!
    tail_wav = clips_dir / "tail.wav"
    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
            "-t", "0.03", "-c:a", "pcm_s16le", str(tail_wav),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    concat_list.append(tail_wav)
    cursor += 0.03
    if timeline_scenes:
        timeline_scenes[-1]["end"] = round(cursor, 4)

    list_file = clips_dir / "concat.txt"
    list_file.write_text(
        "\n".join(f"file '{p.resolve()}'" for p in concat_list) + "\n",
        encoding="utf-8",
    )

    raw_narration_wav = work_dir / "narration_raw.wav"
    narration_wav = work_dir / "narration.wav"

    subprocess.run(
        [
            "ffmpeg", "-y", "-f", "concat", "-safe", "0",
            "-i", str(list_file), "-c:a", "pcm_s16le", str(raw_narration_wav),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )

    # Creator-mic mastering: clean low-cut + gentle compression + warmth/clarity EQ + loudnorm (-16 LUFS)
    master_filter = (
        "highpass=f=70,"
        "acompressor=threshold=-20dB:ratio=2.8:attack=12:release=140:makeup=2,"
        "equalizer=f=180:t=q:w=1.1:g=1.8,"
        "equalizer=f=3400:t=q:w=1.2:g=1.8,"
        "loudnorm=I=-14:TP=-1.0:LRA=9"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(raw_narration_wav),
            "-af", master_filter,
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
            str(narration_wav),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )

    actual_dur = probe_duration(narration_wav)
    if timeline_scenes:
        timeline_scenes[-1]["end"] = round(actual_dur, 4)

    TEMPLATE_MAP = {
        "T01": "T01_editorial_paper",
        "T02": "T02_chalkboard_academy",
        "T03": "T03_blueprint_schematic",
        "T04": "T04_comic_halftone",
        "T05": "T05_notebook_doodle",
        "T06": "T06_swiss_split",
        "T07": "T07_pitch_deck",
        "T08": "T08_noir_spotlight",
        "T09": "T09_retro_terminal",
        "T10": "T10_flat_pop_studio",
        "T11": "T11_vintage_newspaper",
        "T12": "T12_risograph_print",
        "T13": "T13_bauhaus_grid",
        "T14": "T14_craft_cardboard",
        "T15": "T15_isometric_lab",
        "T16": "T16_minimal_monochrome",
        "T17": "T17_pastel_magazine",
        "T18": "T18_cyber_amber_hud",
        "T19": "T19_whiteboard_marker",
        "T20": "T20_museum_plaque",
    }
    raw_tpl = script.get("template_id") or script.get("template_name") or script.get("art_style") or ""
    if raw_tpl in TEMPLATE_MAP:
        tpl_id, tpl_name = raw_tpl, TEMPLATE_MAP[raw_tpl]
    elif raw_tpl in TEMPLATE_MAP.values():
        tpl_name = raw_tpl
        tpl_id = raw_tpl.split("_", 1)[0]
    else:
        raise ValueError(
            f"[tts] Legacy or missing template_id '{raw_tpl}' rejected! "
            f"Must specify an active template from T01..T20."
        )

    manifest = {
        "title": script.get("title", "Untitled Short"),
        "description": script.get("description", ""),
        "category": script.get("category", "tech_explainer"),
        "template_id": tpl_id,
        "template_name": tpl_name,
        "style_season": script.get("style_season", "S1"),
        "season_override": script.get("season_override"),
        "research_brief": script.get("research_brief"),
        "art_style": tpl_name,
        "tags": script.get("tags", []),
        "handle": script.get("handle", "FACTECK"),
        "visual_signature": script.get("visual_signature", f"{tpl_name} + {script.get('category', 'tech_explainer')}"),
        "voice": used_voice,
        "rate": rate,
        "pitch": pitch,
        "duration": round(actual_dur, 4),
        "scenes": timeline_scenes,
    }

    timeline_path = work_dir / "timeline.json"
    timeline_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(
        f"[tts] Mastered fast-paced {narration_wav} ({actual_dur:.2f}s, {len(timeline_scenes)} scenes, "
        f"voice={used_voice}, rate={rate}, pitch={pitch}, silenceremove=ON)"
    )


def main():
    parser = argparse.ArgumentParser(description="Synthesize fast-paced natural edge-tts narration + dead-air removal.")
    parser.add_argument("script", help="Path to script JSON")
    parser.add_argument("work_dir", help="Working directory for narration.wav and timeline.json")
    parser.add_argument("--voice", default=os.environ.get("STICKADOX_VOICE", DEFAULT_VOICE))
    parser.add_argument("--rate", default=os.environ.get("STICKADOX_RATE", DEFAULT_RATE))
    parser.add_argument("--pitch", default=os.environ.get("STICKADOX_PITCH", DEFAULT_PITCH))
    args = parser.parse_args()

    asyncio.run(build_narration(Path(args.script), Path(args.work_dir), args.voice, args.rate, args.pitch))


if __name__ == "__main__":
    main()
