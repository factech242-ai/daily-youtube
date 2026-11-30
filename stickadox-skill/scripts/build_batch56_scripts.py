#!/usr/bin/env python3
"""Materialize and validate all 56 FACTECK Facts & Tech scripts into weekly_scripts_v4/."""

import json
import re
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

from batch56_part1 import PART1
from batch56_part2 import PART2

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "weekly_scripts_v4"
SKIP_DATES = {"2026-12-20"}


def slugify(title: str) -> str:
    s = re.sub(r"#shorts\b", "", title, flags=re.IGNORECASE)
    s = re.sub(r"[^A-Za-z0-9]+", "_", s).strip("_")[:56]
    return s


def main():
    scripts = PART1 + PART2
    assert len(scripts) == 56, f"Expected 56 scripts, got {len(scripts)}"

    if OUT_DIR.exists():
        for f in OUT_DIR.glob("*.json"):
            f.unlink()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    titles = set()
    prev_cat = None
    prev_style = None
    cat_counts = Counter()
    style_counts = Counter()

    cursor = datetime(2026, 12, 4, 11, 30, 0, tzinfo=timezone.utc)
    word_counts = []

    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import style_evolution
    state, _ = style_evolution.check_and_refresh_season()
    season = state["current_season"]
    TEMPLATES = [(t.split("_", 1)[0], t) for t in state["active_templates"]]
    overrides = state.get("season_overrides", {})

    for i, sc in enumerate(scripts, start=1):
        title = sc["title"]
        assert "what if" not in title.lower(), f"Banned What-If topic: {title}"
        assert title not in titles, f"Duplicate title: {title}"
        titles.add(title)

        cat = sc["category"]
        tpl_id, tpl_name = TEMPLATES[(i - 1) % 10]
        assert cat in {"journey", "quick_facts", "tech_explainer"}, cat
        assert cat != prev_cat, f"Back-to-back category at #{i}: {cat}"
        assert tpl_id != prev_style, f"Back-to-back template at #{i}: {tpl_id}"
        prev_cat = cat
        prev_style = tpl_id
        cat_counts[cat] += 1
        style_counts[tpl_id] += 1

        while cursor.strftime("%Y-%m-%d") in SKIP_DATES:
            cursor += timedelta(days=1)
        pub_at = cursor.strftime("%Y-%m-%dT%H:%M:%SZ")
        cursor += timedelta(days=1)

        words = sum(len(s["narration"].split()) for s in sc["scenes"])
        word_counts.append((i, words, title))

        payload = dict(sc)
        payload["batch_index"] = i
        payload["template_id"] = tpl_id
        payload["template_name"] = tpl_name
        payload["style_season"] = season
        if tpl_name in overrides:
            payload["season_override"] = overrides[tpl_name]
        payload["art_style"] = tpl_name
        payload["visual_style"] = tpl_name
        payload["visual_signature"] = f"{season} + {tpl_name} + {cat} + {slugify(title).lower()}"
        payload["publish_at"] = pub_at
        payload["repo_filename"] = f"b56_{i:02d}_{slugify(title)}.mp4"

        out_path = OUT_DIR / f"{i:02d}_{slugify(title)}.json"
        out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")

    print(f"[batch56] Wrote 56 validated scripts to {OUT_DIR}")
    print(f"  Categories : {dict(cat_counts)}")
    print(f"  Art Styles : {dict(style_counts)}")
    print(f"  Word range : min={min(w[1] for w in word_counts)}, max={max(w[1] for w in word_counts)}, avg={sum(w[1] for w in word_counts)/56:.1f}")
    first_dt = json.loads(sorted(OUT_DIR.glob("*.json"))[0].read_text())["publish_at"]
    last_dt = json.loads(sorted(OUT_DIR.glob("*.json"))[-1].read_text())["publish_at"]
    print(f"  Date range : {first_dt} -> {last_dt} (skipping 2026-12-20)")


if __name__ == "__main__":
    main()
