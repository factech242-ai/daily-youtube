---
name: faceless-shorts
description: Make monetization-ready, high-retention FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Permanently retires the legacy dark-neon wireframe template and enforces strict 10-template point-to-point Stickman round-robin rotation (T01_editorial_paper through T10_flat_pop_studio — ZERO repeats within 10 consecutive scheduled days). Every 28-38s Short (85-110 conversational spoken words, 8-10 rapid scenes) uses a 100% rock-solid static camera (ZERO zoom, pan, zoompan, or wobble), 18 literal story-matched vector props, natural creator voiceover (en-US-AndrewNeural / en-US-BrianNeural at +4% to +8% rate, +0Hz, FFmpeg silenceremove >150ms), subtle sidechain-ducked music (-24 dB) + crisp SFX, strict <3.8 MB H.264/AAC compression (Make.com 512 MB/month cap), and gap-free 8/day scheduling in weekly-batch/queue.json. Automatically triggers a batch when the user asks to generate videos.
---

# FACTECK Faceless Shorts Engine (v5.0 — 10-Template Point-to-Point Stickman System)

Build monetization-ready, documentary-grade vertical Shorts (`1080×1920`, `30 fps`, `28–38s`, strictly `< 3.8 MB` each) for **FACTECK** using **10 completely distinct, point-to-point Stickman templates** (`T01` through `T10`) — with the old single-template dark-neon wireframe permanently retired and blocked.

---

## 1. Content & Topic Rules (Real-World Facts & Tech ONLY)

### Strictly Banned Topics (NEVER Generate)
- **ZERO weird, abstract, or sci-fi "What If" hypotheticals** (e.g., *"What if you felt zero pain"*, *"What if you could read every lie"*, supernatural powers, bizarre dystopian scenarios).
- Every script must be **100% real-world, verified Facts & Tech**.

### Approved 3 Rotating FACTECK Pillars (Rotate Evenly — Zero Back-to-Back Pillar Repeats)
1. **Pillar A — Tech & Company Journeys (`journey`):** Fast-paced 30–38s origin stories, pivots, and rivalries of real tech/business icons (*NVIDIA from Denny's booth to $3T, How TSMC controls 90% of advanced chips, How Netflix destroyed Blockbuster, How YouTube started as a dating site, Samsung from noodles to smartphones*).
2. **Pillar B — Rapid-Fire Quick Facts (`quick_facts`):** Ultra-snappy numbered countdowns (`7 Wild Tech Facts`, `7 Crazy AI Facts`, `7 Engineering Facts`) with animated `#1..#7` badges and 1 punchy verified sentence per fact (~3.5s/fact).
3. **Pillar C — How Real Tech & Hidden Systems Work (`tech_explainer`):** Crystal-clear visual explainers of everyday & hidden infrastructure (*Undersea internet cables, GPS with zero internet, Noise-canceling headphones, Microchips from sand, Face ID infrared dots, Encryption*).

### Deep Pre-Production Topic Research (MANDATORY Before Writing Any Script)
- **Never pick generic, surface-level, or overused topics.** Before generating any batch or single Short, execute `scripts/topic_research.py`:
  1. **Hunt for Hidden Twists & Real Numbers:** Prioritize stories with a shocking turning point, massive financial stake, fierce rivalry, or counterintuitive engineering breakthrough — backed by verified dates, dollar figures, and real names.
  2. **Score & Filter 3–5 Candidates per Slot:** Brainstorm at least **3–5 candidate angles**, verify every claim/number, and select only the top scorer based on: (a) instant 2-second curiosity hook, (b) high multi-character visual storytelling potential, and (c) **zero overlap** with anything already in `weekly-batch/queue.json`.
  3. **Log `research_brief` Metadata:** Store `candidates_evaluated` (≥ 3 scored angles), `verified_facts` (key dates/numbers/names), and `source_angle` directly in every script JSON (enforced by `topic_research.validate_script_brief()`).

---

## 2. Non-Negotiable Core Visual & Technical Quality Rules (Apply to ALL 10 Templates)

1. **Multi-Character Cast & Interactions (Solo-Stickman Videos Permanently BANNED):**
   - **ZERO solo-stickman scenes.** Every scene MUST feature **2 to 5+ distinct role-coded characters (or crowds of 3–6 users)** actively interacting with each other and the central literal prop (`renderer/scene.html` + `topic_research.py` enforce this in code).
   - **Clear Role Visual Markers:**
     - **Founder / Engineer (`founder`, `engineer`, `challenger`):** Glasses, startup hoodie accent, laptop/wrench prop.
     - **Executive / Rival CEO (`ceo`, `rival`, `giant_ceo`):** Business tie, leather briefcase, optional golden crown, taller/larger silhouette.
     - **Scientist / Tech Specialist (`scientist`, `specialist`):** White lab coat, comms headset, clipboard.
     - **Users / Customers / Crowd (`crowd` / `user`):** Groups of 3–5 smaller stickmen cheering, holding glowing smartphones, or migrating together.
     - **Color-Coded Sides:** Distinct accent colors & crisp unflipped role pills (e.g., Founder/Challenger in blue/emerald vs. Rival CEO in crimson) so viewers instantly follow opposing sides.
   - **6 Built-In Multi-Character Interaction Presets (`sc.interaction` or explicit `sc.cast`):** `pitch_to_ceo`, `david_vs_goliath`, `engineers_collab`, `crowd_migration`, `rivalry_clash`, `facts_crew` (plus role-coded team `split_vs_visual`).
2. **100% Rock-Solid Static Camera:**
   - **ZERO** full-frame zooming, **ZERO** FFmpeg `zoompan`, **ZERO** panning, **ZERO** sine-wave camera wobble or pixel jitter.
   - Lock the background canvas, top masthead/progress bar, headers, captions, and watermark 100% steady (`#camera-rig { transform: none !important; }`).
   - Animate **ONLY** scene elements (multi-character gestures/entrances, literal props, live-drawing charts, ticking kinetic numbers) using smooth anti-aliased ease-out float-coordinate motion (`easeOutCubic` / `easeOutBack`).
3. **Literal Story-Matched Vector Props (18 Bespoke Props):**
   - Draw recognizable visual props matching the exact words spoken: `rejected_check`, `blockbuster_store`, `red_dvd_envelope`, `cash_late_fees`, `couch_tv_play`, `falling_chart`, `rising_rocket_chart`, `gpu_chip`, `undersea_cable`, `satellite_orbit`, `sound_waves_cancel`, `dennys_booth`, `server_rack`, `sand_to_silicon`, `youtube_heart_video`, `noodle_to_phone`, `playing_card_console`, `split_vs_visual`. Never substitute generic boxes or squiggly lines.
4. **Zero Legacy Dark-Neon Fallback:**
   - The legacy `dark_neon` / `dark_neon_grid` / `holo_card` renderer is permanently deleted and rejected. Both `scripts/tts.py` and `renderer/scene.html` throw an immediate hard error if any legacy or invalid template is passed.
5. **Strict `< 3.8 MB` File-Size Cap (Make.com 512 MB/month Limit):**
   - `1080×1920`, `30 fps`, `libx264` (`-crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`) + `aac` `96k` `48 kHz` + `-movflags +faststart`.
   - Every `.mp4` must pass `scripts/verify.py` (`ffprobe` valid video/audio, `28–38s`, strictly `< 3.8 MB` — typical output `1.4–2.1 MB`).

---

## 3. The 10 Point-to-Point Stickman Templates (Strict Round-Robin `T01 → T10 → T01`)

Every template has its own unique **background texture/canvas, stickman drawing style, typography, callout/badge layout, caption bar design, and scene framing** (NOT color swaps):

| ID | Template Name | Canvas & Texture | Stickman Drawing Style | Typography | Callout & Captions |
| --- | --- | --- | --- | --- | --- |
| **`T01`** | `T01_editorial_paper` | Cream/off-white subtle grid paper, crimson/navy editorial block & top magazine rule | Bold matte-black ink silhouette + crimson tie accent | `Roboto Slab` + `Inter` | Hard-shadow editorial stat card; dark ink caption bar w/ gold highlight |
| **`T02`** | `T02_chalkboard_academy` | Matte classroom green chalkboard, chalk-dust smudges, wooden tray w/ chalk & eraser | Sketchy white/pastel-yellow chalk strokes + hand-drawn chalk arrow | `Humor Sans` | Dashed chalk oval/equation callout; chalk-bordered slate captions |
| **`T03`** | `T03_blueprint_schematic` | Deep CAD navy, 24px/96px technical grid, crosshairs, margin rulers & title block | Precision white/cyan CAD drafting lines, hollow compass joints & height bracket | `JetBrains Mono` | Dashed CAD bracket readout + `[ SPEC_0X // CAD ]` prop frame; cyan-bordered captions |
| **`T04`** | `T04_comic_halftone` | Warm yellow/cream Ben-Day halftone dots + thick `11px` black comic panel borders | Heavy matte-black comic ink w/ white specular shine + jagged action starburst | `Comic Neue` | Tilted comic banner w/ hard black drop shadow; yellow comic narration captions |
| **`T05`** | `T05_notebook_doodle` | College-ruled notebook paper, red double margin line & 3 punched binder holes | Double-traced blue Bic ballpoint-pen stickman w/ hollow paper head | `Humor Sans` + `Inter` | Tilted pinned yellow sticky-note + fluorescent highlighter behind stat & active caption word |
| **`T06`** | `T06_swiss_split` | High-contrast 50/50 split-color canvas (alternating Top/Bottom & Left/Right splits) | Minimalist Bauhaus/Swiss geometric monochrome stickman (sharp unrounded caps) | `Bebas Neue` (`216px`!) | Giant oversized kinetic poster typography filling 35–40% of frame; zero-radius Swiss captions |
| **`T07`** | `T07_pitch_deck` | Clean light-gray executive canvas w/ elevated white Keynote shadow slide cards | Sleek corporate navy stickman w/ colored necktie & round glasses | `Space Grotesk` | Executive KPI metric card (`▲ KEY METRIC`); frosted navy corporate pill captions |
| **`T08`** | `T08_noir_spotlight` | Deep matte charcoal stage + warm-amber overhead volumetric spotlight cone & floor pool | High-contrast warm-ivory silhouette stickman w/ gold rim-light & stage shadow | `Roboto Slab` + `Inter` | Borderless cinematic metallic-gold typography; sleek gold-hairline subtitle bar |
| **`T09`** | `T09_retro_terminal` | Matte obsidian CRT screen, traffic-light terminal chrome, subtle static scanlines | Crisp emerald-green phosphor outline stickman w/ amber visor eyes & `[ACTOR::LIVE]` | `JetBrains Mono` | `> STEP_0X :: EXEC` command box + live `[████████░░]` ASCII meter; `>` prompt captions |
| **`T10`** | `T10_flat_pop_studio` | Rich matte Teal, Coral, Indigo, Ochre, Plum studio backdrops snap-changing per scene | Matte-black smooth stickman wrapped in thick `14px` crisp white studio sticker cutout | `Montserrat` | Chunky rounded white studio pill-badge counter & rounded white pill captions |

### Strict 10-Day Rotation & Queue Enforcement
- Every script JSON and every entry in `weekly-batch/queue.json` MUST include `template_id` (`"T01"`–`"T20"`), `template_name`, and `style_season` (`"S1"`, `"S2"`, etc.).
- Assign strictly round-robin across the 10 `active_templates` in `weekly-batch/style_state.json`.
- `weekly-batch/upload_drip.py` `validate_queue()` rejects any queue where a `template_id` repeats within **10 consecutive pending days**!

### Automatic 45-Day Template Refresh & Evolution System (`weekly-batch/style_state.json`)
- State file `weekly-batch/style_state.json` tracks: `current_season` (starting at `S1`), `last_refresh_date`, `refresh_interval_days: 45`, `active_templates` (10 active IDs), `template_usage_counts`, `retired_templates`, `season_overrides`, and `season_history`.
- **Mandatory Batch Start Check:** At the start of every new batch (`scripts/style_evolution.py`, called automatically by `assign_visual_dna.py`, `build_batch56_scripts.py`, and `render_batch56_wave.py`), evaluate `(current_date - last_refresh_date) >= 45 days`.
- **Automatic Style Season Upgrade (`S1 → S2 → S3 …`):** Whenever `>= 45` days have passed, automatically:
  1. **Swap Out 4–5 Most-Used Templates:** Move the 4–5 highest-usage active templates into `retired_templates` (so they are never immediately repeated) and activate 4–5 brand-new Stickman templates from the `T11`–`T20` next-season catalog (`T11_vintage_newspaper`, `T12_risograph_print`, `T13_bauhaus_grid`, `T14_craft_cardboard`, `T15_isometric_lab`, `T16_minimal_monochrome`, `T17_pastel_magazine`, `T18_cyber_amber_hud`, `T19_whiteboard_marker`, `T20_museum_plaque`).
  2. **Evolve Remaining 5–6 Templates:** Generate fresh `season_overrides` (evolved accent colors, caption highlight tints, and cut-transition accents) applied live by `renderer/scene.html` so the channel visibly levels up every 45–60 days.
  3. **Preserve All Core Quality Guardrails:** Every auto-refreshed template strictly obeys (a) 100% rock-solid static camera (zero zoom/pan/wobble), (b) literal story-matched props, (c) natural human voiceover + subtle `-24 dB` music/SFX, and (d) `< 3.8 MB` file-size cap.
  4. **Update State & Queue Logs:** Increment `current_season`, update `last_refresh_date` in `weekly-batch/style_state.json`, and log `style_season` on every entry in `weekly-batch/queue.json`.

---

## 4. Natural Human Voiceover & Cinema Audio Mix
- **Voice:** `en-US-AndrewNeural` (primary) / `en-US-BrianNeural` (fallback) at natural **`+4%` to `+8%`** rate, **`+0Hz`** pitch (NEVER robotic `+18%`).
- **Pacing & Mastering (`scripts/tts.py`):** FFmpeg `silenceremove` trimming dead-air pauses `> 150ms` + gentle `acompressor` + warm clarity EQ + `loudnorm I=-16 TP=-1.5`.
- **3-Layer Mix (`scripts/sfx.py`):** Voiceover `0 dB` + subtle copyright-free music bed at **`-24 dB`** sidechain-ducked under narration (`dark_ambient_bgm.wav` for moody templates `T08`/`T09`/`T18`/`T20`; `editorial_beat_bgm.wav` for all others) + crisp transition/reveal SFX at `-13 dB`.

---

## 5. Daily 8/Day Drip Pipeline & Scheduling (`factech242-ai/daily-youtube`)
- **`weekly-batch/upload_drip.py`:** `BATCH_SIZE = 8`, `time.sleep(240)` between POSTs (skipped after 8th), chronological sorting of `uploaded: false`, `now_utc + 2 hours` safety buffer (reassigns to earliest unused future `11:30:00Z` slot — never jumps to end of queue), `"privacy_status": "private"`, and pre/post `validate_queue()` (zero duplicate dates, strict `YYYY-MM-DDT11:30:00Z`, zero unintentional gaps, zero `template_id` repeats in any 10 consecutive days).
- **`.github/workflows/daily-drip.yml`:** `timeout-minutes: 45`.
- **Commands:**
  - Check / auto-refresh 45-day style season: `python3 scripts/style_evolution.py` (test future season: `--simulate-date YYYY-MM-DD --dry-run`)
  - Assign active seasonal 10-template rotation: `python3 scripts/assign_visual_dna.py weekly_scripts_v4 0`
  - Render 10-template PNG showcase: `node scripts/render_10_template_preview.mjs`
  - Render single Short: `node scripts/render.mjs <script.json> <output.mp4> --workers 2 --rate +8%`
  - Verify strict compliance: `python3 scripts/verify.py <output.mp4>`
