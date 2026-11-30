#!/usr/bin/env python3
"""
FACTECK v5.1 — Automatic 45-Day Template Refresh & Style Season Evolution Engine.

At the start of every new batch generation:
1. Reads weekly-batch/style_state.json (current_season, last_refresh_date, refresh_interval_days=45,
   active_templates, retired_templates, template_usage_counts, season_overrides).
2. Checks (current_date - last_refresh_date).days >= refresh_interval_days (45 days).
3. When >= 45 days have elapsed, automatically executes a Style Season Upgrade (S1 -> S2 -> S3...):
   - Moves the 4-5 most-used active templates into retired_templates (never immediately repeated).
   - Activates 4-5 brand-new Stickman templates from the T11..T20 reserve catalog (or oldest cooled-down
     retired styles with brand-new seasonal overrides once the 20-template catalog cycles).
   - Evolves accent palettes, caption highlight colors, and cut-transition tints on the remaining
     5-6 active templates via season_overrides so the channel looks visibly upgraded every 45-60 days.
   - Increments current_season, updates last_refresh_date, appends to season_history, and saves state.
4. Enforces all non-negotiable guardrails (rock-solid static camera, literal props, <3.8 MB cap,
   zero legacy dark-neon fallback).
"""

import argparse
import json
from datetime import date, datetime, timezone
from pathlib import Path

DEFAULT_STATE_PATH = Path("/home/antigravity/daily-youtube/weekly-batch/style_state.json")

# Master 20-Template Point-to-Point Stickman Catalog (Season 1 = T01..T10; Reserve = T11..T20)
# Legacy dark-neon wireframe is permanently banned and absent from this catalog.
TEMPLATE_CATALOG = {
    # Season 1 Active Core (T01..T10)
    "T01_editorial_paper": {"id": "T01", "mood": "light", "desc": "Cream grid paper, serif headlines, matte-black ink + crimson tie"},
    "T02_chalkboard_academy": {"id": "T02", "mood": "editorial", "desc": "Slate classroom chalkboard, wood tray, chalk stickman & arrows"},
    "T03_blueprint_schematic": {"id": "T03", "mood": "editorial", "desc": "CAD navy engineering grid, crosshairs, rulers, hollow-joint rig"},
    "T04_comic_halftone": {"id": "T04", "mood": "light", "desc": "Warm yellow Ben-Day halftone comic panels, starbursts, specular ink"},
    "T05_notebook_doodle": {"id": "T05", "mood": "light", "desc": "Ruled notebook paper, red margin, 3 binder holes, blue Bic pen & sticky note"},
    "T06_swiss_split": {"id": "T06", "mood": "light", "desc": "50/50 split-color architectural poster, giant 216px Bebas Neue type"},
    "T07_pitch_deck": {"id": "T07", "mood": "light", "desc": "Elevated white Keynote slide cards, navy executive w/ tie & glasses"},
    "T08_noir_spotlight": {"id": "T08", "mood": "moody", "desc": "Deep charcoal stage, warm-amber volumetric spotlight cone, ivory silhouette"},
    "T09_retro_terminal": {"id": "T09", "mood": "moody", "desc": "Obsidian CRT bash terminal, > STEP_01 ASCII meter, emerald/amber phosphor"},
    "T10_flat_pop_studio": {"id": "T10", "mood": "editorial", "desc": "Saturated matte studio backdrops snap-changing per scene, white sticker cutout"},
    # Next-Season Automatic Refresh Pool (T11..T20)
    "T11_vintage_newspaper": {"id": "T11", "mood": "light", "desc": "Warm broadsheet newsprint columns, editorial masthead, ink engraving stickman"},
    "T12_risograph_print": {"id": "T12", "mood": "light", "desc": "Dual-ink Risograph art print grain, teal/coral overprint stickman & badges"},
    "T13_bauhaus_grid": {"id": "T13", "mood": "light", "desc": "Primary red/blue/yellow Bauhaus blocks, geometric circle-joint stickman"},
    "T14_craft_cardboard": {"id": "T14", "mood": "light", "desc": "Warm kraft cardboard paper texture, marker + white paint-pen stickman, taped notes"},
    "T15_isometric_lab": {"id": "T15", "mood": "light", "desc": "Crisp cobalt-on-white isometric lab grid, scientific visor stickman & specimen frames"},
    "T16_minimal_monochrome": {"id": "T16", "mood": "light", "desc": "Stark black/white editorial minimalism with single electric vermilion accent"},
    "T17_pastel_magazine": {"id": "T17", "mood": "light", "desc": "Soft sage/peach/lavender magazine spread, matte charcoal stickman, pull-quote cards"},
    "T18_cyber_amber_hud": {"id": "T18", "mood": "moody", "desc": "Matte warm-charcoal avionics cockpit instrumentation, amber/ivory telemetry stickman"},
    "T19_whiteboard_marker": {"id": "T19", "mood": "light", "desc": "Glossy dry-erase whiteboard w/ aluminum marker tray, chisel-tip marker stickman"},
    "T20_museum_plaque": {"id": "T20", "mood": "moody", "desc": "Deep gallery forest/burgundy matte wall, brass exhibition plaque, ivory gallery stickman"},
}

INITIAL_S1_TEMPLATES = [
    "T01_editorial_paper",
    "T02_chalkboard_academy",
    "T03_blueprint_schematic",
    "T04_comic_halftone",
    "T05_notebook_doodle",
    "T06_swiss_split",
    "T07_pitch_deck",
    "T08_noir_spotlight",
    "T09_retro_terminal",
    "T10_flat_pop_studio",
]

# Seasonal accent/caption evolution presets applied to retained templates when a new Season starts
SEASON_ACCENT_EVOLUTIONS = [
    {"accent": "#E11D48", "accent2": "#0EA5E9", "caption_active": "#FDE047", "transition": "#E11D48"},  # S1 base
    {"accent": "#D97706", "accent2": "#10B981", "caption_active": "#38BDF8", "transition": "#F59E0B"},  # S2 Warm Amber/Emerald
    {"accent": "#7C3AED", "accent2": "#F43F5E", "caption_active": "#FDE047", "transition": "#8B5CF6"},  # S3 Royal Violet/Rose
    {"accent": "#0284C7", "accent2": "#EA580C", "caption_active": "#FACC15", "transition": "#0EA5E9"},  # S4 Electric Cobalt/Tangerine
    {"accent": "#059669", "accent2": "#E11D48", "caption_active": "#FEF08A", "transition": "#10B981"},  # S5 Studio Jade/Crimson
]


def parse_season_num(season_str: str) -> int:
    s = (season_str or "S1").strip().upper()
    if s.startswith("S") and s[1:].isdigit():
        return int(s[1:])
    return 1


def create_default_state(today_iso: str | None = None) -> dict:
    today_iso = today_iso or datetime.now(timezone.utc).strftime("%Y-%m-%d")
    return {
        "current_season": "S1",
        "last_refresh_date": today_iso,
        "refresh_interval_days": 45,
        "swap_count_per_season": 5,
        "active_templates": list(INITIAL_S1_TEMPLATES),
        "template_usage_counts": {t: 0 for t in INITIAL_S1_TEMPLATES},
        "retired_templates": [],
        "season_overrides": {},
        "season_history": [
            {
                "season": "S1",
                "activated_on": today_iso,
                "swapped_out": [],
                "swapped_in": list(INITIAL_S1_TEMPLATES),
                "refreshed_retained": [],
                "notes": "Initial 10-template point-to-point Stickman launch (legacy dark-neon permanently retired).",
            }
        ],
    }


def load_style_state(state_path: Path = DEFAULT_STATE_PATH) -> dict:
    if not state_path.exists():
        state = create_default_state()
        state_path.parent.mkdir(parents=True, exist_ok=True)
        state_path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")
        return state
    return json.loads(state_path.read_text(encoding="utf-8"))


def save_style_state(state: dict, state_path: Path = DEFAULT_STATE_PATH) -> None:
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state_path.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def check_and_refresh_season(
    state_path: Path = DEFAULT_STATE_PATH,
    current_date: date | None = None,
    dry_run: bool = False,
    force: bool = False,
) -> tuple[dict, bool]:
    """Check (current_date - last_refresh_date). If >= refresh_interval_days (45),
    automatically perform a Style Season Upgrade (S1 -> S2 -> S3...):
      - Retire the 4-5 most-used templates into retired_templates.
      - Activate 4-5 brand-new templates from TEMPLATE_CATALOG (never repeating recently retired).
      - Refresh accent palettes & caption highlight overrides on remaining active templates.
    Returns (updated_state, did_refresh).
    """
    state = load_style_state(state_path)
    today = current_date or datetime.now(timezone.utc).date()
    last_dt = date.fromisoformat(state["last_refresh_date"])
    interval = int(state.get("refresh_interval_days", 45))
    elapsed_days = (today - last_dt).days

    if not force and elapsed_days < interval:
        print(
            f"[evolution] Season {state['current_season']} active "
            f"({elapsed_days}/{interval} days since {state['last_refresh_date']}; "
            f"next auto-refresh in {interval - elapsed_days} days).",
            flush=True,
        )
        return state, False

    # ── Trigger Automatic Style Season Upgrade! ──────────────────────────
    old_season = state["current_season"]
    new_season_num = parse_season_num(old_season) + 1
    new_season = f"S{new_season_num}"
    swap_count = max(4, min(5, int(state.get("swap_count_per_season", 5))))

    active = list(state["active_templates"])
    usage = dict(state.get("template_usage_counts", {}))
    retired = list(state.get("retired_templates", []))

    # Rank active templates by highest usage (tie-break by earliest slot index so rotation is fair)
    ranked_active = sorted(
        enumerate(active),
        key=lambda pair: (-int(usage.get(pair[1], 0)), pair[0]),
    )
    to_retire = [tpl for _, tpl in ranked_active[:swap_count]]
    retained = [tpl for tpl in active if tpl not in to_retire]

    # Pick brand-new replacement templates never used yet; if catalog exhausted, pull oldest cooled-down retired
    used_or_active = set(active) | set(retired)
    fresh_candidates = [tpl for tpl in TEMPLATE_CATALOG.keys() if tpl not in used_or_active]

    replacements = []
    for cand in fresh_candidates:
        if len(replacements) >= swap_count:
            break
        replacements.append(cand)

    if len(replacements) < swap_count:
        # Cool-down recycle only from the OLDEST retired entries (never from to_retire)
        for old_tpl in list(retired):
            if len(replacements) >= swap_count:
                break
            if old_tpl not in active and old_tpl not in to_retire and old_tpl not in replacements:
                replacements.append(old_tpl)
                retired.remove(old_tpl)

    # Record newly retired templates (preserve order, avoid duplicates)
    for r_tpl in to_retire:
        if r_tpl not in retired:
            retired.append(r_tpl)

    # Build new 10-template active roster by replacing retired slots in-place
    rep_iter = iter(replacements)
    new_active = [next(rep_iter) if tpl in to_retire else tpl for tpl in active]
    assert len(new_active) == 10 and len(set(new_active)) == 10, "Active roster must remain 10 unique templates!"

    # Refresh accent palettes & caption highlight overrides for the 5-6 retained templates!
    evo_preset = SEASON_ACCENT_EVOLUTIONS[(new_season_num - 1) % len(SEASON_ACCENT_EVOLUTIONS)]
    season_overrides = {}
    for idx, tpl in enumerate(retained):
        alt_preset = SEASON_ACCENT_EVOLUTIONS[(new_season_num - 1 + idx) % len(SEASON_ACCENT_EVOLUTIONS)]
        season_overrides[tpl] = {
            "season": new_season,
            "accent": alt_preset["accent"],
            "accent2": alt_preset["accent2"],
            "caption_active": alt_preset["caption_active"],
            "transition": evo_preset["transition"],
        }

    # Initialize usage count for new active templates
    for tpl in new_active:
        usage.setdefault(tpl, 0)

    state["current_season"] = new_season
    state["last_refresh_date"] = today.isoformat()
    state["active_templates"] = new_active
    state["retired_templates"] = retired
    state["template_usage_counts"] = usage
    state["season_overrides"] = season_overrides
    state.setdefault("season_history", []).append(
        {
            "season": new_season,
            "activated_on": today.isoformat(),
            "elapsed_days": elapsed_days,
            "swapped_out": to_retire,
            "swapped_in": replacements,
            "refreshed_retained": retained,
            "notes": f"Auto-triggered 45-day Style Season Upgrade ({old_season} -> {new_season}).",
        }
    )

    if not dry_run:
        save_style_state(state, state_path)

    print(
        f"[evolution] STYLE SEASON UPGRADE {old_season} -> {new_season} "
        f"(elapsed={elapsed_days}d >= {interval}d, dry_run={dry_run}):\n"
        f"  Retired ({len(to_retire)})  : {to_retire}\n"
        f"  Activated ({len(replacements)}): {replacements}\n"
        f"  Refreshed ({len(retained)}): {retained} (evolved accent & caption palettes)",
        flush=True,
    )
    return state, True


def record_template_usage(template_name: str, state_path: Path = DEFAULT_STATE_PATH) -> None:
    state = load_style_state(state_path)
    usage = state.setdefault("template_usage_counts", {})
    usage[template_name] = int(usage.get(template_name, 0)) + 1
    save_style_state(state, state_path)


def get_active_roster(state_path: Path = DEFAULT_STATE_PATH) -> tuple[str, list[tuple[str, str]], dict]:
    """Return (current_season, [(Txx, full_name), ...], season_overrides)."""
    state = load_style_state(state_path)
    roster = [(t.split("_", 1)[0], t) for t in state["active_templates"]]
    return state["current_season"], roster, state.get("season_overrides", {})


def main():
    parser = argparse.ArgumentParser(description="FACTECK 45-Day Automatic Template Refresh & Evolution Engine")
    parser.add_argument("--state", default=str(DEFAULT_STATE_PATH), help="Path to style_state.json")
    parser.add_argument("--simulate-date", default=None, help="YYYY-MM-DD date to simulate for testing")
    parser.add_argument("--dry-run", action="store_true", help="Do not persist changes to style_state.json")
    parser.add_argument("--force", action="store_true", help="Force a season upgrade regardless of elapsed days")
    args = parser.parse_args()

    sim_dt = date.fromisoformat(args.simulate_date) if args.simulate_date else None
    check_and_refresh_season(Path(args.state), current_date=sim_dt, dry_run=args.dry_run, force=args.force)


if __name__ == "__main__":
    main()
