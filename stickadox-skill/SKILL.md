---
name: faceless-shorts
description: Make monetization-ready, Stickadox-grade FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Permanently retires the legacy dark-neon wireframe template and enforces strict 10-template Designer Dark-Theme round-robin rotation (T01 Obsidian & Burnished Gold through T10 Dark Plum & Warm Peach — ZERO flat #000000 voids, ZERO repeats within 10 consecutive scheduled days, automatic 45-day seasonal evolution). Every 28-38s Short (85-110 conversational spoken words, 8-10 rapid scenes) uses a 100% rock-solid static camera (ZERO zoom, pan, zoompan, or wobble), 5 static-per-cut cinematic shot framings (wide, closeup, topdown, pov, ui_cutaway), rim-lit multi-character casts in distinct outfits (hoodies, lab coats, suits, caps, backpacks, glasses) with animated facial acting, 3-4 bespoke precision visual modules, 3-layer dark scenery, natural creator voiceover (en-US-AndrewNeural / en-US-BrianNeural at +4% to +8% rate, +0Hz, FFmpeg silenceremove >150ms, -14 LUFS broadcast master), 10 beat-synced cinema micro-SFX + subtle sidechain-ducked dark cinema pulse (-23 dB), strict <3.8 MB H.264/AAC compression (Make.com 512 MB/month cap), and gap-free 8/day scheduling in weekly-batch/queue.json. Automatically triggers a batch when the user asks to generate videos.
---

# FACTECK Faceless Shorts Engine (v7.0 — Stickadox-Grade Dark Studio System)

Build monetization-ready, Stickadox-grade vertical Shorts (`1080×1920`, `30 fps`, `28–38s`, strictly `< 3.8 MB` each) for **FACTECK** using **10 Designer Dark-Theme Studio Palettes** (`T01` through `T10`, with zero flat `#000000` voids and the legacy wireframe template permanently retired and blocked).

---

## 1. Content & Topic Rules (Real-World Facts & Tech ONLY)

### Strictly Banned Topics (NEVER Generate)
- **ZERO weird, abstract, or sci-fi "What If" hypotheticals** (e.g., *"What if you felt zero pain"*, *"What if you could read every lie"*, supernatural powers, bizarre dystopian scenarios).
- Every script must be **100% real-world, verified Facts & Tech**.

### Approved 3 Rotating FACTECK Pillars (Rotate Evenly — Zero Back-to-Back Pillar Repeats)
1. **Pillar A — Tech & Company Journeys (`journey`):** Fast-paced 30–38s origin stories, pivots, disasters, and rivalries of real tech/business icons (*Knight Capital $440M in 45 Minutes, NVIDIA from Denny's booth to $3T, How TSMC controls 90% of advanced chips, How Netflix destroyed Blockbuster, How YouTube started as a dating site, Samsung from noodles to smartphones*).
2. **Pillar B — Rapid-Fire Quick Facts (`quick_facts`):** Ultra-snappy numbered countdowns (`7 Wild Tech Facts`, `7 Crazy AI Facts`, `7 Engineering Facts`) with animated `#1..#7` badges and 1 punchy verified sentence per fact (~3.5s/fact).
3. **Pillar C — How Real Tech & Hidden Systems Work (`tech_explainer`):** Crystal-clear visual explainers of everyday & hidden infrastructure (*Undersea internet cables, GPS with zero internet, Noise-canceling headphones, Microchips from sand, Face ID infrared dots, Encryption*).

### Deep Pre-Production Topic Research (MANDATORY Before Writing Any Script)
- **Never pick generic, surface-level, or overused topics.** Before generating any batch or single Short, execute `scripts/topic_research.py`:
  1. **Hunt for Hidden Twists & Real Numbers:** Prioritize stories with a shocking turning point, massive financial stake, fierce rivalry, or counterintuitive engineering breakthrough — backed by verified dates, dollar figures, and real names.
  2. **Score & Filter 3–5 Candidates per Slot:** Brainstorm at least **3–5 candidate angles**, verify every claim/number, and select only the top scorer based on: (a) instant 2-second curiosity hook, (b) high multi-character visual storytelling potential, and (c) **zero overlap** with anything already in `weekly-batch/queue.json`.
  3. **Log `research_brief` Metadata:** Store `candidates_evaluated` (≥ 3 scored angles), `verified_facts` (key dates/numbers/names), and `source_angle` directly in every script JSON (enforced by `topic_research.validate_script_brief()`).

---

## 2. Non-Negotiable Core Visual & Technical Quality Rules (v7.0 Stickadox-Grade Dark Studio)

1. **Stickadox-Grade Rim-Lit Multi-Character Acting (Solo-Stickman Permanently BANNED):**
   - **Styled Silhouettes (Not Bare Stick Figures):** Every scene features **2 to 5+ role-coded characters** (or crowds) in crisp outfits: hoodies (`founder`/`engineer`/`challenger`), lab coats + headsets (`scientist`/`specialist`), tailored suits + ties + crowns + briefcases (`ceo`/`rival`/`giant_ceo`), baseball caps (`has_cap`), backpacks (`has_backpack`), glasses, laptops, clipboards, and smartphones.
   - **Glowing Directional Rim-Lighting:** Every character head, shoulder, and limb carries a luminous colored rim-light contour (`2–5px` bright edge + soft outer halo) shifting dynamically by scene mood (`mood_light`: `warm_gold`, `cool_cyan`, `tense_red`, `emerald_win`).
   - **Animated Facial Expressions & Micro-Acting:** Never freeze a blank face. Sync expressive eyes, eyebrows, and mouths to narration beats: `confident` talking smile, `shocked` (`O`-mouth + animated sweat drop), `worried`/`overwhelmed` (wavy squiggle mouth), `crying` (animated cascading tears!), `smirk` (cocky angled smirk), `focused` (furrowed concentration), and `breakthrough` (glowing golden eyes + burst).
2. **5 Cinematic Static-Per-Cut Shot Framings (Cycle So No Two Consecutive Scenes Match):**
   1. **`wide`** — 3-layer grounded dark scenery (`setting`: `office_skyline`, `trading_floor`, `datacenter`, `lab` with distant silhouettes + glowing floor sheen) + interacting 2–5 character cast + central bespoke diagram/prop.
   2. **`closeup`** — Dramatic rim-lit reaction close-up (`2.05×` head & shoulders, cleanly clipped above captions) over a **cached softly blurred DOF background** (`blur(7px)`) + UI alert or slamming impact stamp.
   3. **`topdown`** — Bird's-eye strategic view (`topdown_server_grid`, `world_radar_map`, overhead maps/grids/crowds).
   4. **`pov`** — First-person hands-on insert over blurred DOF backdrop with rim-lit hands slamming a deploy/kill-switch button, console, or smartphone.
   5. **`ui_cutaway`** — Full-stage elevated dark frosted-glass motion-graphic / telemetry cutaway (`dual_crossing_graph`, `speedometer_gauge`, `neural_circuit_net`, `world_radar_map`, etc.) filling the center canvas with zero clutter.
3. **Custom Per-Video Precision Motion Graphics (`renderer/cinema_fx.js` — ≥ 3–4 Bespoke Modules per Video):**
   - **Precision Gauges & Meters:** `speedometer_gauge` (sweeping needle + redline shatter cracks), `stability_meter`, `dual_bar_compare`, ticking numeric counters.
   - **Bespoke Technical & Story Diagrams:** `dual_crossing_graph` (crossing curves + glowing milestone ring), `world_radar_map` (vector landmasses + radar rings + trajectory arc), `topdown_server_grid` (8-node grid w/ pulsing rogue server), `neural_circuit_net`, `flip_calendar`.
   - **Authentic In-World UI Overlays & Tactile Micro-Effects:** `overlay: "cctv"` (`● REC` + `CAM-04` + live `HH:MM:SS:FF` timecode + viewfinder brackets), `phone_notification_ui`, `impact_stamp` (`WIPEOUT`, `REJECTED`, `BANKRUPT`, `SOLVED`, `THREAT`), `shatter_cracks: true`, and `particle_burst: true`.
4. **Cinematic 2D Dark Lighting & Atmosphere (Bitrate-Safe):**
   - Rich radial depth gradients (NEVER flat `#000000` voids), soft volumetric window/overhead light shafts, cached background DOF blur (`blur(7px)`) on `closeup`/`pov`/`ui_cutaway`, and 12 slow-drifting ambient dust motes (ZERO noisy film grain).
5. **100% Rock-Solid Static Camera:**
   - **ZERO** full-frame zooming, **ZERO** FFmpeg `zoompan`, **ZERO** panning, **ZERO** sine-wave camera wobble or pixel jitter (`#camera-rig { transform: none !important; }`). Dynamism comes strictly from clean shot cuts and smoothly eased scene elements.
6. **Strict `< 3.8 MB` File-Size Cap (Make.com 512 MB/month Limit):**
   - `1080×1920`, `30 fps`, `libx264` (`-crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`) + `aac` `96k` `48 kHz` + `-movflags +faststart`. Every `.mp4` must pass `scripts/verify.py` (`28–38s`, strictly `< 3.8 MB`).

---

## 3. The 10 Designer Dark-Theme Palettes (Strict Round-Robin `T01 → T10 → T01`)

Every template has a completely distinct **designer dark color world, surface texture, typography, callout card, and caption bar design** — ZERO flat black voids, ZERO light/white glare:

| ID | Template Name | Designer Dark Color World | Base / Surface / Accents | Typography | Signature Visual Identity |
| --- | --- | --- | --- | --- | --- |
| **`T01`** | `T01_editorial_paper` | **Obsidian & Burnished Gold** | `#0D0F14` / `#181C24` / `#F5B942` + `#FFF5E1` | `Roboto Slab` + `Inter` | Architectural gold grid, gold masthead rule, obsidian editorial KPI card & gold-bordered captions |
| **`T02`** | `T02_chalkboard_academy` | **Deep Forest Slate & Amber** | `#0C1814` / `#152922` / `#FBBF24` + `#D1FAE5` | `Humor Sans` | Emerald chalkboard dust, walnut chalk tray, dashed amber chalk oval & chalk-mint captions |
| **`T03`** | `T03_blueprint_schematic` | **Midnight Blueprint Navy** | `#0A1628` / `#132642` / `#38BDF8` + `#E2E8F0` | `JetBrains Mono` | Major/minor CAD grid, registration crosshairs, scale rulers, `[ SPEC_0X // CAD ]` frames |
| **`T04`** | `T04_comic_halftone` | **Charcoal & Editorial Crimson** | `#141416` / `#222226` / `#EF4444` + `#F8FAFC` | `Comic Neue` | Matte charcoal graphic-novel panel, crimson Ben-Day halftone dots, dark crimson starburst |
| **`T05`** | `T05_notebook_doodle` | **Espresso & Copper** | `#16110E` / `#241C17` / `#EA8C55` + `#FEF3C7` | `Humor Sans` + `Inter` | Warm dark espresso ledger lines, copper double-margin & binder rings, copper-highlighted captions |
| **`T06`** | `T06_swiss_split` | **Graphite & Cobalt** | `#13161C` / `#1D4ED8` split / `#F8FAFC` + `#FACC15` | `Bebas Neue` (`210px`!) | Bold 50/50 cobalt/graphite split poster, giant architectural typography, zero-radius captions |
| **`T07`** | `T07_pitch_deck` | **Carbon & Electric Teal** | `#0F1419` / `#1B242D` glass / `#14B8A6` + `#F97316` | `Space Grotesk` | Elevated frosted dark-glass slide deck, electric teal accent bar, telemetry KPI card |
| **`T08`** | `T08_noir_spotlight` | **Gunmetal Noir & Spotlight Ivory** | `#111318` / `#1C1F28` / `#F5B942` + `#FAF5E8` | `Roboto Slab` + `Inter` | Velvet gunmetal stage, warm gold overhead volumetric spotlight cone, ivory rim-lit cast |
| **`T09`** | `T09_retro_terminal` | **Deep Indigo & Mint** | `#0C0F24` / `#161B3B` / `#34D399` + `#FBBF24` | `JetBrains Mono` | Deep indigo CRT console, mint scanlines, live amber `[████████░░]` ASCII progress meter |
| **`T10`** | `T10_flat_pop_studio` | **Dark Plum & Warm Peach** | `#140F1C` / `#221930` / `#FB923C` + `#F3E8FF` | `Montserrat` | Moody plum cyclorama arch, warm peach rim accents, rounded plum/peach studio pill captions |

### Strict 10-Day Rotation & Automatic 45-Day Template Refresh (`weekly-batch/style_state.json`)
- Every script JSON and `weekly-batch/queue.json` entry MUST include `template_id`, `template_name`, and `style_season` (`"S1"`, `"S2"`, etc.) rotating strictly across the 10 `active_templates` (zero repeats in 10 consecutive days, enforced by `validate_queue()`).
- At the start of every batch (`scripts/style_evolution.py`), check `(current_date - last_refresh_date) >= 45 days`. When triggered, automatically swap 4–5 most-used templates into `retired_templates`, activate 4–5 designer dark reserve templates from `T11`–`T20`, evolve `season_overrides` for the remaining 5–6, increment `current_season`, and keep all core quality & `< 3.8 MB` guardrails locked.

---

## 4. Natural Human Voiceover & Cinema-Grade Layered Sound Design (v7.0)
- **Voice (`scripts/tts.py`):** `en-US-AndrewNeural` (primary) / `en-US-BrianNeural` (fallback) at natural **`+4%` to `+8%`** rate, **`+0Hz`** pitch (NEVER robotic `+18%`).
- **Voice Mastering:** FFmpeg `silenceremove` trimming dead-air pauses `> 150ms` + high-pass filter (`85 Hz`) + gentle `acompressor` + vocal presence EQ + **`loudnorm I=-14 TP=-1.0`** broadcast loudness.
- **10 Beat-Synced Cinema Micro-SFX (`scripts/generate_assets.py` & `scripts/sfx.py`):**
  1. `whoosh.wav` (scene cuts & prop entrances)
  2. `digital_tick.wav` (KPI counters & metric reveals)
  3. `pop.wav` (speech badges & UI pop-ins)
  4. `sub_drop.wav` (dramatic twists & shock close-ups)
  5. `tension_riser.wav` (build-up into climax/failure beats)
  6. `glass_crack.wav` (speedometer redline crack & `shatter_cracks`)
  7. `alarm_pulse.wav` (rogue server / critical error / CCTV alert)
  8. `phone_buzz.wav` (smartphone push alert / incoming call UI)
  9. `typing_click.wav` (code deploy / POV console button press)
  10. `cash_chime.wav` (financial figures, breakthroughs & resolutions)
- **Atmospheric Dark Cinema Pulse Bed:** `dark_cinema_bgm.wav` (`104 BPM` dark atmospheric pulse) mixed at **`-23 dB`** and **sidechain-ducked** under narration (`sidechaincompress`), followed by final **`-14 LUFS, TP=-1.0`** broadcast mastering.

---

## 5. Daily 8/Day Drip Pipeline & Scheduling (`factech242-ai/daily-youtube`)
- **`weekly-batch/upload_drip.py`:** `BATCH_SIZE = 8`, `time.sleep(240)` between POSTs (skipped after 8th), chronological sorting of `uploaded: false`, `now_utc + 2 hours` safety buffer (reassigns to earliest unused future `11:30:00Z` slot — never jumps to end of queue), `"privacy_status": "private"`, and pre/post `validate_queue()` (zero duplicate dates, strict `YYYY-MM-DDT11:30:00Z`, zero unintentional gaps, zero `template_id` repeats in any 10 consecutive days).
- **`.github/workflows/daily-drip.yml`:** `timeout-minutes: 45`.
- **Commands:**
  - Synthesize all 10 cinema SFX + dark cinema pulse BGM: `python3 scripts/generate_assets.py`
  - Check / auto-refresh 45-day style season: `python3 scripts/style_evolution.py`
  - Render 10-dark-palette showcase sheet: `node scripts/render_10_template_preview.mjs`
  - Render single Short: `node scripts/render.mjs <script.json> <output.mp4> --workers 2 --rate +8% --contact-sheet <qa.jpg>`
  - Verify strict compliance: `python3 scripts/verify.py <output.mp4>`
