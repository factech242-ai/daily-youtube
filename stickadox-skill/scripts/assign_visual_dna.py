#!/usr/bin/env python3
"""
FACTECK v5.0 — Strict 10-Template Round-Robin Assigner (T01 -> T02 -> ... -> T10 -> T01).
Retires all legacy dark-neon wireframe fallbacks and enforces zero template repeats within
any 10 consecutive scheduled videos.
"""

import json
import sys
from pathlib import Path

TEMPLATES = [
    ("T01", "T01_editorial_paper"),
    ("T02", "T02_chalkboard_academy"),
    ("T03", "T03_blueprint_schematic"),
    ("T04", "T04_comic_halftone"),
    ("T05", "T05_notebook_doodle"),
    ("T06", "T06_swiss_split"),
    ("T07", "T07_pitch_deck"),
    ("T08", "T08_noir_spotlight"),
    ("T09", "T09_retro_terminal"),
    ("T10", "T10_flat_pop_studio"),
]


def assign_directory(target_dir: Path, start_offset: int = 0) -> None:
    files = sorted(target_dir.glob("*.json"))
    if not files:
        print(f"[assign] No JSON scripts found in {target_dir}")
        return

    for idx, fpath in enumerate(files):
        data = json.loads(fpath.read_text(encoding="utf-8"))
        tpl_id, tpl_name = TEMPLATES[(idx + start_offset) % len(TEMPLATES)]
        data["template_id"] = tpl_id
        data["template_name"] = tpl_name
        data["art_style"] = tpl_name
        data["visual_style"] = tpl_name
        cat = data.get("category", "tech_explainer")
        data["visual_signature"] = f"{tpl_name} + {cat}"
        # Remove retired legacy fields if present
        for legacy in ("environment", "palette", "hud_style"):
            data.pop(legacy, None)
        fpath.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        print(f"[assign] {fpath.name:58s} -> {tpl_id} ({tpl_name})")


def main():
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "weekly_scripts_v4"
    offset = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    assign_directory(target, offset)


if __name__ == "__main__":
    main()
