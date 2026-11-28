#!/usr/bin/env python3
"""
Converts Stickadox weekly scripts into tight, high-retention 28-38 second scripts:
  - 9-11 rapid scenes (2.5-3.5s each, alternating poses/props/camera moves on every cut)
  - 85-108 words max (zero filler, punchy sentences)
  - Designed for edge-tts --rate=+18% + FFmpeg silenceremove dead-air stripping
"""

import json
import re
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent.parent / "weekly_scripts"

ALT_POSES = {
    "closeup_dramatic": "explain",
    "confident": "point_up",
    "explain": "confident",
    "idle_think": "walk_forward",
    "point_up": "explain",
    "shock": "overwhelmed",
    "levitate": "point_up",
    "overwhelmed": "closeup_dramatic",
    "walk_forward": "confident",
    "hold_prop": "explain",
}

ALT_PROPS = {
    "brain": "neural_web",
    "clock": "hourglass",
    "bar_chart": "equations",
    "maze": "lock_unlock",
    "warning": "mirror_split",
    "eye_allseeing": "galaxy_orb",
    "crown": "chess_king",
    "chess_king": "crown",
    "hourglass": "clock",
    "neural_web": "brain",
    "galaxy_orb": "eye_allseeing",
    "mirror_split": "warning",
    "lock_unlock": "maze",
    "equations": "bar_chart",
}

CAM_PRESETS = [
    {"zoomFrom": 0.96, "zoomTo": 1.07, "panXFrom": 0, "panXTo": 0, "panYFrom": 10, "panYTo": -10},
    {"zoomFrom": 1.06, "zoomTo": 0.97, "panXFrom": -12, "panXTo": 12, "panYFrom": -6, "panYTo": 6},
    {"zoomFrom": 0.95, "zoomTo": 1.06, "panXFrom": 12, "panXTo": -12, "panYFrom": 6, "panYTo": -8},
    {"zoomFrom": 1.05, "zoomTo": 0.96, "panXFrom": 0, "panXTo": 10, "panYFrom": -8, "panYTo": 8},
    {"zoomFrom": 0.94, "zoomTo": 1.08, "panXFrom": -10, "panXTo": 0, "panYFrom": 12, "panYTo": -12},
]


def split_into_punchy_beats(text: str) -> list[str]:
    """Split a scene narration into crisp 1-sentence / 6-12 word rapid beats."""
    # Split on sentence boundaries . ? !
    raw_sents = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]
    beats = []
    for sent in raw_sents:
        words = sent.split()
        if len(words) > 14 and "—" in sent:
            parts = [p.strip() for p in sent.split("—", 1) if p.strip()]
            if len(parts) == 2 and len(parts[0].split()) >= 4 and len(parts[1].split()) >= 4:
                beats.extend(parts)
                continue
        beats.append(sent)
    return beats


def trim_to_word_budget(beats_with_meta: list[dict], max_words: int = 104) -> list[dict]:
    """Tighten verbose filler phrases while keeping all 9-11 punchy scenes intact."""
    fillers = [
        (r"\bAnd here is the (terrifying |chilling |liberating |heartbreaking |real )?twist\.\.\.\s*", "The twist? "),
        (r"\bThen comes the (terrifying |chilling |real |heartbreaking )?(twist|moment)\.\.\.\s*", "The twist? "),
        (r"\bHere is the (terrifying |chilling |liberating |real )?twist\.\.\.\s*", "The twist? "),
        (r"\bNow here is the twist\.\.\.\s*", "The twist? "),
        (r"\bHere is Plato's chilling twist\.\.\.\s*", "Plato's twist? "),
        (r"\bBecause here is the paradox\.\.\.\s*", "The paradox? "),
        (r"\bcompletely\b", ""),
        (r"\bactually\b", ""),
        (r"\bsimply\b", ""),
        (r"\bliterally\b", ""),
        (r"\bquietly\b", ""),
        (r"\bsuddenly\b", ""),
        (r"\binstantly\b", "fast"),
        (r"\s{2,}", " "),
    ]
    for item in beats_with_meta:
        txt = item["narration"]
        for pat, rep in fillers:
            txt = re.sub(pat, rep, txt, flags=re.IGNORECASE).strip()
        txt = re.sub(r"\s+([,.;!?])", r"\1", txt)
        item["narration"] = txt

    def total_words():
        return sum(len(x["narration"].split()) for x in beats_with_meta)

    # If still > max_words, trim the longest middle beat (preserving hook and last 2 twist beats)
    while total_words() > max_words and len(beats_with_meta) > 9:
        # Remove the shortest redundant mid-scene beat between index 2 and len-3
        mid_indices = list(range(2, len(beats_with_meta) - 2))
        drop_idx = min(mid_indices, key=lambda idx: len(beats_with_meta[idx]["narration"].split()))
        beats_with_meta.pop(drop_idx)

    # Ensure max 11 scenes (merge shortest adjacent pair if > 11)
    while len(beats_with_meta) > 11:
        best_i = min(
            range(1, len(beats_with_meta) - 2),
            key=lambda idx: len(beats_with_meta[idx]["narration"].split()) + len(beats_with_meta[idx + 1]["narration"].split()),
        )
        beats_with_meta[best_i]["narration"] = (
            beats_with_meta[best_i]["narration"].rstrip() + " " + beats_with_meta[best_i + 1]["narration"].lstrip()
        )
        beats_with_meta.pop(best_i + 1)

    return beats_with_meta


def tighten_script(data: dict) -> dict:
    expanded = []
    for s_idx, sc in enumerate(data["scenes"]):
        beats = split_into_punchy_beats(sc["narration"])
        for b_idx, beat_txt in enumerate(beats):
            clone = json.loads(json.dumps(sc))
            clone["narration"] = beat_txt
            if b_idx > 0:
                # Fresh rapid-cut visual on sub-beat so no pose holds statically
                clone["pose"] = ALT_POSES.get(sc["pose"], "explain")
                clone["prop"] = ALT_PROPS.get(sc.get("prop", "brain"), "neural_web")
                clone["sfx"] = "auto"
                if clone.get("counter"):
                    # Keep counter on beat 0; beat 1 showcases HUD + action cleanly
                    clone["counter"] = None
            expanded.append(clone)

    tight = trim_to_word_budget(expanded, max_words=104)

    # Re-assign dynamic alternating cameras, crisp counter durations, and smooth progress bars
    n = len(tight)
    for i, sc in enumerate(tight):
        sc["camera"] = CAM_PRESETS[i % len(CAM_PRESETS)]
        if sc.get("counter"):
            sc["counter"]["duration"] = min(1.35, float(sc["counter"].get("duration", 1.35)))
        if sc.get("hud"):
            sc["hud"]["progress"] = round(min(1.0, (i + 1) / n) if i < n - 1 else 0.08, 2)
        if i == 0:
            sc["sfx"] = "bass_drop"
        elif i == n - 2:
            sc["sfx"] = "riser"
        elif i == n - 1:
            sc["sfx"] = "bass_drop"

    out = dict(data)
    out["scenes"] = tight
    return out


def main():
    files = sorted(SCRIPTS_DIR.glob("*.json"))
    for fp in files:
        data = json.loads(fp.read_text(encoding="utf-8"))
        # Skip already tightened (>= 9 scenes and <= 112 words)
        wc0 = sum(len(s["narration"].split()) for s in data["scenes"])
        if len(data["scenes"]) >= 9 and wc0 <= 112:
            print(f"  [ok] {fp.name}: {len(data['scenes'])} scenes, {wc0} words")
            continue
        new_data = tighten_script(data)
        wc = sum(len(s["narration"].split()) for s in new_data["scenes"])
        fp.write_text(json.dumps(new_data, indent=2) + "\n", encoding="utf-8")
        print(f"  [tightened] {fp.name}: {len(data['scenes'])}->{len(new_data['scenes'])} scenes, {wc0}->{wc} words")


if __name__ == "__main__":
    main()
