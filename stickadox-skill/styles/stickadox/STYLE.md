# FACTECK Stickman Visual Style Guide (v5.0 — 10 Point-to-Point Templates)

> **PERMANENTLY LOCKED:** The legacy single dark-neon wireframe template is **retired and blocked** in code (`renderer/scene.html` & `scripts/tts.py`). Every FACTECK Short MUST use one of the **10 distinct point-to-point Stickman templates (`T01`–`T10`)** in strict round-robin order (`T01 → T10 → T01`) so **no template repeats within 10 consecutive scheduled days**.

---

## Non-Negotiable Visual Laws (All 10 Templates)

1. **Multi-Character Visual Storytelling (Solo-Stickman Scenes BANNED):**
   - Every scene features **2 to 5+ distinct role-coded characters (or crowds of 3–6 users)** interacting with each other and the central literal prop.
   - **Role Markers:** Founder/Engineer (glasses, startup hoodie, laptop), Executive/Rival CEO (business tie, briefcase, optional golden crown, taller silhouette), Scientist/Specialist (white lab coat, comms headset, clipboard), Crowd/Users (3–5 smaller stickmen cheering or holding smartphones).
   - **Color-Coded Sides & Role Pills:** Distinct side accent colors (blue/emerald for founders/challengers vs. crimson for rival CEOs) + crisp unflipped role pills under characters.
   - **Interaction Presets:** `pitch_to_ceo`, `david_vs_goliath`, `engineers_collab`, `crowd_migration`, `rivalry_clash`, `facts_crew`, plus team `split_vs_visual`.
2. **100% Rock-Solid Static Camera:**
   - **Zero** full-frame zooming, **zero** FFmpeg `zoompan`, **zero** camera pan, **zero** sine-wave wobble or jitter.
   - Background canvas, top progress bar, masthead, callout anchor, caption box, and watermark stay 100% locked pixel-for-pixel.
   - Motion lives **strictly on scene elements**: smooth `easeOutCubic` entrances, purposeful multi-character arm/head gestures, live-drawing charts, animated pulse waves, and ticking kinetic counters.
3. **Literal Story-Matched Vector Props (18 Props):**
   - Every scene pairs the interacting cast with a crisp, recognizable vector prop matching the spoken beat (`rejected_check`, `blockbuster_store`, `red_dvd_envelope`, `cash_late_fees`, `couch_tv_play`, `falling_chart`, `rising_rocket_chart`, `gpu_chip`, `undersea_cable`, `satellite_orbit`, `sound_waves_cancel`, `dennys_booth`, `server_rack`, `sand_to_silicon`, `youtube_heart_video`, `noodle_to_phone`, `playing_card_console`, `split_vs_visual`).
4. **Strict Technical Envelope:**
   - `1080×1920`, `30 fps`, `H.264 (yuv420p)` + `AAC 96k / 48 kHz`, `28–38s`, strictly **`< 3.8 MB`** per `.mp4`.

---

## Detailed Specification of All 10 Templates

### `T01_editorial_paper` — Clean Editorial Daylight
- **Canvas:** Warm cream/off-white subtle grid paper (`#F7F3EA`), crimson/navy geometric paper block, top magazine rule (`FACTECK · REPORT`), solid parchment ground band.
- **Stickman:** Bold matte-black ink silhouette (`#111827`) with crisp white eyes and crimson tie accent.
- **Typography:** `Roboto Slab` serif headlines + `Inter` clean body/captions.
- **Callout & Captions:** Crisp white editorial card (`border-top: 10px solid accent`, hard offset shadow); matte-black editorial caption bar with gold active highlight.

### `T02_chalkboard_academy` — Chalkboard Explainer
- **Canvas:** Deep matte classroom green slate (`#18342B`), deterministic soft chalk-dust smudges & speckles, realistic wooden chalk tray with white/yellow chalk sticks and felt eraser.
- **Stickman:** Double-pass sketchy white & pastel-yellow chalk strokes (`#F8FAFC` / `#FEF08A`), hollow slate head, and hand-drawn curved chalk arrow pointing directly at the prop.
- **Typography:** `Humor Sans` hand-drawn chalk lettering.
- **Callout & Captions:** Hand-drawn dashed yellow chalk oval (`= LESSON X =`) and dashed chalk-bordered slate captions with pastel-yellow active highlight.

### `T03_blueprint_schematic` — Engineering Blueprint
- **Canvas:** Deep Prussian CAD navy (`#0A2548`), minor `24px` + major `96px` engineering grids, corner registration crosshairs, left-edge scale ruler ticks, and bottom-right CAD title block (`FIG 0X · SCALE 1:1 · CAD`).
- **Stickman:** Precision thin-to-medium white/cyan CAD vector lines, hollow geometric compass-circle joints (shoulders, hips, feet), and dashed technical height measurement bracket.
- **Typography:** `JetBrains Mono` monospace everywhere.
- **Callout & Captions:** Dashed cyan CAD datum box (`|<-- DATUM_0X -->|`) + dashed `[ SPEC_0X // CAD ]` prop frame; crisp cyan-bordered monospace captions.

### `T04_comic_halftone` — Comic / Pop-Panel
- **Canvas:** Warm yellow/cream comic panel (`#FFF7D6`) with Ben-Day halftone dot gradients in corners and thick `11px` matte-black comic panel gutter borders.
- **Stickman:** Heavy thick-ink comic stickman (`#111827`) with white comic specular shine line, oversized expressive head, and jagged 14-point yellow/black comic starburst behind the prop.
- **Typography:** `Comic Neue` bold comic lettering.
- **Callout & Captions:** Slightly tilted yellow comic banner with thick `7px` black border and hard `12px` drop shadow; classic yellow-and-black comic narration box captions with crimson active highlight.

### `T05_notebook_doodle` — Ballpoint Notebook
- **Canvas:** College-ruled loose-leaf paper (`#FAF9F3`), pale-blue horizontal rules every `44px`, vertical crimson double-margin line, and 3 punched binder holes along the left edge.
- **Stickman:** Authentic double-traced blue Bic ballpoint-pen stickman (`#1D4ED8`) with hollow notebook-paper head and red/blue pen accents.
- **Typography:** `Humor Sans` handwritten notes + `Inter`.
- **Callout & Captions:** Slightly tilted pinned yellow sticky-note (`📌 NOTE #X`) with a fluorescent yellow highlighter stroke behind the stat; crisp white index-card captions with fluorescent yellow highlighter pill behind the active spoken word.

### `T06_swiss_split` — Bold Swiss Split-Screen
- **Canvas:** High-contrast 50/50 split-color architectural poster canvas alternating between Top/Bottom (bold crimson/cobalt top + cream bottom) and Left/Right 50/50 vertical splits with razor-sharp Swiss grid hairlines.
- **Stickman:** Minimalist Bauhaus/Swiss geometric monochrome stickman with sharp unrounded (`butt`) line caps automatically inverting contrast against light or dark halves.
- **Typography:** Giant oversized `Bebas Neue` (`216px`!) filling 35–40% of the top slab + `Inter`.
- **Callout & Captions:** Borderless giant Swiss poster typography with golden accent rule; zero-radius stark black/gold Swiss captions.

### `T07_pitch_deck` — Modern Corporate Infographic
- **Canvas:** Clean light-gray studio slide canvas (`#F1F5F9`) with crisp top briefing bar (`FACTECK BRIEFING | SLIDE 0X OF 08`) and elevated white shadow slide card (`border-radius: 28px`, subtle chart grid).
- **Stickman:** Sleek corporate navy stickman (`#0F294A`) wearing a crisp business necktie and sleek round sky-blue glasses, paired with a `VISUAL EXHIBIT · DATA MODEL` sub-panel behind the prop.
- **Typography:** `Space Grotesk` executive geometric sans.
- **Callout & Captions:** Elevated white Executive KPI Metric Card (`▲ KEY METRIC · VERIFIED`, left color stripe); frosted dark-navy corporate pill captions with sky-blue active word.

### `T08_noir_spotlight` — Dramatic Story Spotlight
- **Canvas:** Velvety deep matte charcoal stage (`#101217`) illuminated by a clean warm-amber overhead volumetric spotlight cone casting an elliptical golden light pool onto the stage floor.
- **Stickman:** High-contrast warm-ivory stage silhouette stickman (`#FAF5E8`) with subtle warm-gold rim-light highlight and elongated dramatic stage shadow.
- **Typography:** `Roboto Slab` metallic gold (`#F5B041`) + `Inter`.
- **Callout & Captions:** Borderless cinematic gold stat typography floating inside the upper amber beam; sleek translucent black cinema subtitle bar with thin gold border.

### `T09_retro_terminal` — Tech Terminal / Hacker UI
- **Canvas:** Matte obsidian CRT console (`#070D0A`) with macOS/Unix terminal window bar (`● ● ●  facteck@sys:~/briefing — bash`), ultra-subtle static scanlines, crisp emerald border, and bottom `SYS::OK | MEM: 64TB` bar.
- **Stickman:** Emerald-green phosphor vector stickman (`#22C55E`) with dark obsidian core, square amber pixel/visor eyes (`#F59E0B`), and `[ACTOR::LIVE]` status readout.
- **Typography:** `JetBrains Mono` monospace everywhere.
- **Callout & Captions:** `> STEP_0X :: EXEC` command header with live-filling ASCII block meter (`[████████░░] 82%`) + `> RENDER_MODULE.BIN` prop frame; `>` prompt obsidian terminal captions with amber active word.

### `T10_flat_pop_studio` — Vibrant Flat Vector Pop
- **Canvas:** Rich matte saturated studio backdrops (`#0D6E6E` Teal, `#C84630` Coral, `#3730A3` Royal Indigo, `#B45309` Ochre, `#6D28D9` Plum, `#047857` Emerald) that snap-change every scene cut, paired with flat geometric cyclorama arches & deeper studio floor.
- **Stickman:** Bold matte-black smooth-stroke stickman wrapped in a thick `14px` crisp white studio sticker cutout contour so it pops explosively off every saturated backdrop.
- **Typography:** `Montserrat` ExtraBold/Black geometric display.
- **Callout & Captions:** Chunky rounded white studio pill-badge counter (`border-radius: 999px`) and rounded white pill captions with solid studio-color highlight pill on the active word.

---

## Automatic 45-Day Style Season Refresh & Reserve Catalog (`S1 → S2 → S3 …`)

Tracked automatically in `weekly-batch/style_state.json` and executed by `scripts/style_evolution.py` at the start of every new batch whenever `(current_date - last_refresh_date) >= 45 days`:
- **Swap Out 4–5 Most-Used Templates:** Retires the top 4–5 highest-usage templates into `retired_templates` so they do not immediately repeat.
- **Activate 4–5 Brand-New Next-Season Templates (`T11`–`T20`):**
  - `T11_vintage_newspaper` — Broadsheet newsprint columns, double editorial masthead, classic serif headlines
  - `T12_risograph_print` — Dual-ink teal/coral Risograph art print overprint & grain
  - `T13_bauhaus_grid` — Bold primary red/blue/yellow Bauhaus architectural blocks & geometric stickman
  - `T14_craft_cardboard` — Warm kraft-paper cardboard texture, bold black marker & taped note cards
  - `T15_isometric_lab` — Crisp cobalt-on-white 30° isometric laboratory grid & technical readouts
  - `T16_minimal_monochrome` — Stark black-and-white editorial minimalism with single electric vermilion accent
  - `T17_pastel_magazine` — Soft sage/peach/lavender editorial digest spread & rounded pull-quote cards
  - `T18_cyber_amber_hud` — Matte warm-charcoal avionics cockpit telemetry (NOT legacy dark-neon)
  - `T19_whiteboard_marker` — Bright glossy dry-erase whiteboard with aluminum tray & chisel-tip marker stickman
  - `T20_museum_plaque` — Deep matte gallery wall with warm brass molding & gallery exhibition plaques
- **Evolve Remaining 5–6 Templates:** Writes fresh seasonal `season_overrides` (evolved accent colors, caption highlights, and cut-transition tints) rendered live by `renderer/scene.html`.
- **Guardrails Locked Forever:** Every auto-refreshed template enforces 100% rock-solid static camera, literal story-matched props, natural voiceover + `-24 dB` ducked audio, and `< 3.8 MB` file-size cap.

