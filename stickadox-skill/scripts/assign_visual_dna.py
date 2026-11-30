#!/usr/bin/env python3
"""
FACTECK v5.1 — Strict 10-Template Round-Robin Assigner with Automatic 45-Day Season Evolution.
Automatically checks weekly-batch/style_state.json at batch start; if >= 45 days have elapsed
since last_refresh_date, triggers a Style Season Upgrade (S1 -> S2 -> S3...), swaps 4-5 most-used
templates into retired_templates, activates 4-5 brand-new templates, evolves retained accents,
and assigns the 10 active templates strictly round-robin with zero repeats in 10 consecutive days.
"""

import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import style_evolution  # noqa: E402


def assign_directory(target_dir: Path, start_offset: int = 0) -> None:
    # Step 1: Run automatic 45-day Style Season check BEFORE assigning templates!
    state, did_refresh = style_evolution.check_and_refresh_season()
    season = state["current_season"]
    roster = [(t.split("_", 1)[0], t) for t in state["active_templates"]]
    overrides = state.get("season_overrides", {})

    files = sorted(target_dir.glob("*.json"))
    if not files:
        print(f"[assign] No JSON scripts found in {target_dir}")
        return

    for idx, fpath in enumerate(files):
        data = json.loads(fpath.read_text(encoding="utf-8"))
        tpl_id, tpl_name = roster[(idx + start_offset) % len(roster)]
        data["template_id"] = tpl_id
        data["template_name"] = tpl_name
        data["style_season"] = season
        if tpl_name in overrides:
            data["season_override"] = overrides[tpl_name]
        else:
            data.pop("season_override", None)
        data["art_style"] = tpl_name
        data["visual_style"] = tpl_name
        cat = data.get("category", "tech_explainer")
        data["visual_signature"] = f"{season} + {tpl_name} + {cat}"
        for legacy in ("environment", "palette", "hud_style"):
            data.pop(legacy, None)
        fpath.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        print(f"[assign] [{season}] {fpath.name:54s} -> {tpl_id} ({tpl_name})")

    if did_refresh:
        print(f"[assign] Auto-refreshed into Style Season {season} across {len(files)} scripts!")


def main():
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent / "weekly_scripts_v4"
    offset = int(sys.argv[2]) if len(sys.argv) > 2 else 0
    assign_directory(target, offset)


if __name__ == "__main__":
    main()
