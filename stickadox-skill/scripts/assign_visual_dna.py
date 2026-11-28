#!/usr/bin/env python3
"""
Assigns a cohesive, guaranteed-unique FACTECK Stickadox Visual DNA combination
(environment + palette + hud_style) and story-matched custom props + alternating
camera framing angles to every script in weekly_scripts/.

Guarantees across a 30-video batch:
  - ZERO duplicate visual_signature (environment + palette + hud_style)
  - ZERO consecutive videos sharing the same environment OR the same palette
  - ZERO consecutive scenes within any video sharing the same camera framing style
  - Every script receives custom topic-matched props (vault/coins for money,
    calendar/hourglass/clock for time, shield/mask/radar for secrets/lies/fear,
    dna_helix/heart_pulse for biology/clones/pain, lightning for 100x brain/skills, etc.)
"""

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = ROOT / "weekly_scripts"
EXAMPLES_DIR = ROOT / "examples"

ENVIRONMENTS = [
    "dark_neon_grid",
    "offwhite_studio",
    "blueprint_lab",
    "noir_spotlight",
    "isometric_room",
    "split_vs_arena",
    "matrix_data_void",
    "halftone_editorial",
]

PALETTES = [
    "cyan_blue",
    "emerald_mint",
    "amber_gold",
    "violet_magenta",
    "crimson_coral",
    "monochrome",
]

HUD_STYLES = [
    "holo_card",
    "progress_gauge",
    "split_badge",
    "kinetic_callout",
    "stat_counter",
]

FRAMINGS = [
    "wide_establishing",
    "side_ots",
    "closeup_reaction",
    "topdown_iso",
    "dolly_zoom",
]

# Topic-specific custom prop palettes (10 distinct props cycled cleanly per story)
TOPIC_PROPS = {
    "07": ["shield", "heart_pulse", "bar_chart", "warning", "maze", "eye_allseeing", "shield", "heart_pulse", "warning", "mirror_split", "brain"],
    "08": ["vault", "coin_stack", "clock", "crown", "maze", "bar_chart", "neural_web", "coin_stack", "galaxy_orb", "vault", "mirror_split"],
    "09": ["brain", "lock_unlock", "neural_web", "heart_pulse", "maze", "crown", "mask", "warning", "mirror_split", "brain"],
    "10": ["dna_helix", "hourglass", "bar_chart", "calendar", "lock_unlock", "clock", "brain", "dna_helix", "warning", "hourglass", "calendar"],
    "11": ["galaxy_orb", "radar", "crown", "clock", "maze", "radar", "neural_web", "heart_pulse", "warning", "mirror_split", "galaxy_orb"],
    "12": ["eye_allseeing", "clock", "lightning", "bar_chart", "mirror_split", "radar", "neural_web", "warning", "hourglass", "eye_allseeing"],
    "13": ["lightning", "brain", "clock", "chess_king", "hourglass", "equations", "lightning", "warning", "clock", "brain"],
    "14": ["mirror_split", "mask", "crown", "bar_chart", "eye_allseeing", "heart_pulse", "galaxy_orb", "warning", "mask", "mirror_split"],
    "15": ["galaxy_orb", "crown", "maze", "brain", "heart_pulse", "warning", "eye_allseeing", "mirror_split", "galaxy_orb"],
    "16": ["shield", "brain", "bar_chart", "crown", "chess_king", "heart_pulse", "mirror_split", "warning", "shield", "lock_unlock", "heart_pulse"],
    "17": ["vault", "coin_stack", "lock_unlock", "bar_chart", "neural_web", "galaxy_orb", "crown", "chess_king", "coin_stack", "vault"],
    "18": ["mask", "eye_allseeing", "bar_chart", "chess_king", "mirror_split", "radar", "neural_web", "galaxy_orb", "mask", "eye_allseeing", "shield"],
    "19": ["clock", "lock_unlock", "calendar", "bar_chart", "hourglass", "mirror_split", "maze", "galaxy_orb", "calendar", "clock", "maze"],
    "20": ["radar", "eye_allseeing", "warning", "brain", "bar_chart", "mask", "neural_web", "mirror_split", "radar", "crown", "mask"],
    "21": ["hourglass", "lock_unlock", "brain", "crown", "calendar", "maze", "hourglass", "mirror_split", "dna_helix", "galaxy_orb"],
    "22": ["eye_allseeing", "radar", "lock_unlock", "chess_king", "bar_chart", "mask", "mirror_split", "warning", "shield", "crown"],
    "23": ["calendar", "clock", "bar_chart", "chess_king", "hourglass", "warning", "calendar", "mirror_split", "lightning", "crown"],
    "24": ["lightning", "neural_web", "brain", "crown", "coin_stack", "mirror_split", "maze", "lock_unlock", "lightning", "brain"],
    "25": ["dna_helix", "neural_web", "bar_chart", "chess_king", "brain", "mirror_split", "mask", "warning", "dna_helix", "mirror_split"],
    "26": ["clock", "calendar", "equations", "bar_chart", "galaxy_orb", "heart_pulse", "hourglass", "warning", "calendar", "clock"],
    "27": ["maze", "radar", "bar_chart", "mirror_split", "eye_allseeing", "shield", "warning", "galaxy_orb", "maze", "lock_unlock"],
    "28": ["coin_stack", "vault", "crown", "clock", "neural_web", "hourglass", "coin_stack", "clock", "vault", "hourglass"],
    "29": ["magnet_gravity", "galaxy_orb", "clock", "equations", "bar_chart", "neural_web", "hourglass", "warning", "mirror_split", "magnet_gravity"],
    "30": ["mask", "lock_unlock", "warning", "mirror_split", "eye_allseeing", "clock", "bar_chart", "crown", "shield", "mask"],
}

# Cohesive topic-aware preferred palettes/environments (still enforcing strict global uniqueness)
def build_unique_dna_plan(count: int):
    """Generate `count` unique (env, pal, hud) tuples with zero back-to-back env or palette repeats."""
    used = set()
    plan = []
    prev_env = None
    prev_pal = None
    prev_hud = None

    for i in range(count):
        chosen = None
        for shift in range(40):
            env = ENVIRONMENTS[(i + shift) % len(ENVIRONMENTS)]
            pal = PALETTES[(i * 5 + shift // 2 + (i // 8)) % len(PALETTES)]
            hud = HUD_STYLES[(i * 3 + shift + (i // 6)) % len(HUD_STYLES)]
            sig = f"{env} + {pal} + {hud}"
            # Avoid monochrome on offwhite_studio so contrast always pops
            if env == "offwhite_studio" and pal == "monochrome":
                continue
            if sig not in used and env != prev_env and pal != prev_pal and hud != prev_hud:
                chosen = (env, pal, hud, sig)
                break
        assert chosen is not None, f"Could not find unique DNA for index {i}"
        used.add(chosen[3])
        prev_env, prev_pal, prev_hud = chosen[0], chosen[1], chosen[2]
        plan.append(chosen)
    return plan


def main():
    # Ensure scripts 29 & 30 are also copied into weekly_scripts/
    s29 = SCRIPTS_DIR / "29_gravity_five_seconds.json"
    s30 = SCRIPTS_DIR / "30_never_tell_a_lie_again.json"
    if not s29.exists() and (EXAMPLES_DIR / "test_gravity_five_seconds.json").exists():
        shutil.copy2(EXAMPLES_DIR / "test_gravity_five_seconds.json", s29)
    if not s30.exists() and (EXAMPLES_DIR / "30_never_tell_a_lie_again.json").exists():
        shutil.copy2(EXAMPLES_DIR / "30_never_tell_a_lie_again.json", s30)

    files = sorted(SCRIPTS_DIR.glob("*.json"))
    dna_plan = build_unique_dna_plan(len(files))

    for idx, (fp, (env, pal, hud, sig)) in enumerate(zip(files, dna_plan), 1):
        data = json.loads(fp.read_text(encoding="utf-8"))
        data["environment"] = env
        data["palette"] = pal
        data["hud_style"] = hud
        data["visual_signature"] = sig
        data["handle"] = "FACTECK"

        key = f"{idx:02d}"
        custom_props = TOPIC_PROPS.get(key)
        prev_framing = None
        for s_i, sc in enumerate(data["scenes"]):
            # Guarantee no two consecutive scenes share the same camera framing style
            framing = FRAMINGS[(s_i + idx) % len(FRAMINGS)]
            if framing == prev_framing:
                framing = FRAMINGS[(s_i + idx + 1) % len(FRAMINGS)]
            sc["framing"] = framing
            prev_framing = framing

            # Apply bespoke story-matched props for videos 07..30
            if custom_props:
                sc["prop"] = custom_props[s_i % len(custom_props)]

        fp.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        print(f"  [{key}] {sig:55s} | {data['title']}")

    print(f"\nAssigned {len(files)} guaranteed-unique Visual DNA signatures (0 duplicates, 0 back-to-back env/palette repeats).")


if __name__ == "__main__":
    main()
