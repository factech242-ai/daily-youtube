# FACTECK Stickman Visual Style Guide (v7.0 — Stickadox-Grade Dark Studio)

> **PERMANENTLY LOCKED:** The legacy single dark-neon wireframe template is **retired and blocked** in code (`renderer/scene.html` & `scripts/tts.py`). Every FACTECK Short MUST use one of the **10 Designer Dark-Theme Studio Palettes (`T01`–`T10`)** in strict round-robin order (`T01 → T10 → T01`) — **ZERO flat `#000000` voids** and **zero template repeats within 10 consecutive scheduled days**.

---

## Non-Negotiable Studio Laws (v7.0 — Apply to ALL 10 Dark Worlds)

1. **Stickadox-Grade Rim-Lit Styled Characters (Solo-Stickman BANNED):**
   - Every scene stages **2 to 5+ interacting characters** (or crowds) wearing distinct styled outfits: hoodies, lab coats + headsets, tailored suits + ties + crowns + briefcases, baseball caps (`has_cap`), backpacks (`has_backpack`), glasses, laptops, clipboards, and smartphones.
   - **Glowing Directional Rim-Light:** Crisp `2–5px` bright contour + soft outer halo on every character's head, shoulder, and limbs, shifting dynamically with scene mood (`warm_gold`, `cool_cyan`, `tense_red`, `emerald_win`).
   - **Animated Facial Acting:** Sync expressive eyes, brows, and mouths to narration beats (`confident`, `shocked` + sweat drop, `worried`/`overwhelmed` squiggle mouth, `crying` animated tears, `smirk`, `focused`, `breakthrough` glowing golden eyes).
2. **5 Cinematic Static-Per-Cut Shot Framings (Never Repeat Back-to-Back):**
   - `wide` — 3-layer dark environment (`office_skyline`, `trading_floor`, `datacenter`, `lab`) + interacting multi-character cast + bespoke prop/diagram.
   - `closeup` — `2.05×` rim-lit reaction close-up (clipped cleanly above captions) over cached blurred DOF backdrop (`blur(7px)`).
   - `topdown` — Bird's-eye strategic view (`topdown_server_grid`, `world_radar_map`, overhead crowds/grids).
   - `pov` — First-person hands-on insert over blurred DOF backdrop (pressing deploy/kill-switch console or holding phone).
   - `ui_cutaway` — Full-stage elevated dark frosted-glass motion-graphic / telemetry cutaway (`dual_crossing_graph`, `speedometer_gauge`, `neural_circuit_net`, etc.).
3. **Custom Per-Video Precision Motion Graphics (≥ 3–4 Bespoke Modules per Short):**
   - Built into `renderer/cinema_fx.js`: `speedometer_gauge` (sweeping needle + redline shatter cracks), `dual_crossing_graph`, `dual_bar_compare`, `stability_meter`, `phone_notification_ui`, `world_radar_map`, `topdown_server_grid`, `neural_circuit_net`, `flip_calendar`, authentic `cctv` (`● REC` + timecode) overlays, and tactile `impact_stamp` / `shatter_cracks` / `particle_burst` FX.
4. **100% Rock-Solid Static Camera & Bitrate-Safe Dark Atmosphere:**
   - **Zero** full-frame zooming, **zero** `zoompan`, **zero** camera pan or sine-wave wobble.
   - Soft volumetric light shafts + cached DOF blur + 12 gentle floating dust motes (zero heavy noise grain).
5. **Cinema-Grade Audio & Strict `< 3.8 MB` Compression:**
   - Natural human voiceover (`+4%` to `+8%`, `+0Hz`, `silenceremove >150ms`) + 10 beat-synced cinema micro-SFX (`whoosh`, `digital_tick`, `pop`, `sub_drop`, `tension_riser`, `glass_crack`, `alarm_pulse`, `phone_buzz`, `typing_click`, `cash_chime`) + `-23 dB` sidechain-ducked `dark_cinema_bgm.wav` + **`-14 LUFS / TP=-1.0`** broadcast master.
   - `1080×1920`, `30 fps`, `H.264 (yuv420p)` + `AAC 96k / 48 kHz`, `28–38s`, strictly **`< 3.8 MB`** per `.mp4`.

---

## Detailed Specification of All 10 Designer Dark-Theme Palettes

### `T01_editorial_paper` — Obsidian & Burnished Gold
- **Palette:** `#0D0F14` deep obsidian base, `#181C24` elevated surfaces, `#F5B942` burnished gold + `#FFF5E1` ivory accents.
- **Identity:** Subtle gold architectural grid, gold top masthead rule (`FACTECK · REPORT`), 3-layer dark skyline/datacenter backdrop, obsidian editorial KPI card, gold-bordered captions. `Roboto Slab` + `Inter`.

### `T02_chalkboard_academy` — Deep Forest Slate & Amber
- **Palette:** `#0C1814` dark emerald slate, `#152922` depth, `#FBBF24` warm amber + `#D1FAE5` mint-chalk accents.
- **Identity:** Soft deterministic chalk dust, dark walnut chalk tray with chalk & eraser, rim-lit sketchy chalk characters, dashed amber chalk oval (`= LESSON X =`). `Humor Sans`.

### `T03_blueprint_schematic` — Midnight Blueprint Navy
- **Palette:** `#0A1628` midnight navy, `#132642` technical surface, `#38BDF8` electric cyan + `#E2E8F0` crisp white accents.
- **Identity:** Major/minor CAD grids, corner registration crosshairs, left-edge ruler ticks, CAD title block, hollow compass joints on characters, dashed `[ SPEC_0X // CAD ]` frames. `JetBrains Mono`.

### `T04_comic_halftone` — Charcoal & Editorial Crimson
- **Palette:** `#141416` matte charcoal, `#222226` comic panel cards, `#EF4444` editorial crimson + `#F8FAFC` / `#FACC15` highlights.
- **Identity:** Dark graphic-novel crimson panel border, crimson & gold Ben-Day halftone dot sweeps, dark crimson jagged starburst backplate, tilted charcoal-crimson stat banner. `Comic Neue`.

### `T05_notebook_doodle` — Espresso & Copper
- **Palette:** `#16110E` warm dark espresso, `#241C17` ledger cards, `#EA8C55` burnished copper + `#FEF3C7` cream accents.
- **Identity:** Warm copper ruled ledger lines, double copper margin & recessed metallic binder rings, copper-rim sketched characters, dark espresso `FIELD NOTE` card & copper-highlighted active caption word. `Humor Sans` + `Inter`.

### `T06_swiss_split` — Graphite & Cobalt
- **Palette:** `#13161C` deep graphite + `#1D4ED8` architectural cobalt 50/50 split, `#F8FAFC` pure white + `#FACC15` sharp yellow accents.
- **Identity:** High-contrast Top/Bottom or Left/Right split poster, giant `210px` `Bebas Neue` poster typography, unrounded Bauhaus geometric characters, zero-radius cobalt-bordered captions. `Bebas Neue` + `Inter`.

### `T07_pitch_deck` — Carbon & Electric Teal
- **Palette:** `#0F1419` deep carbon base, `#1B242D` frosted dark-glass slide panels, `#14B8A6` electric teal + `#F97316` vibrant orange accents.
- **Identity:** Frosted executive briefing slide card with glowing teal top bar, subtle dark telemetry grid, `▲ KEY METRIC · VERIFIED` dark-glass KPI card, rim-lit suited/hoodie characters. `Space Grotesk`.

### `T08_noir_spotlight` — Gunmetal Noir & Spotlight Ivory
- **Palette:** `#111318` velvet gunmetal, `#1C1F28` shadow depth, `#F5B942` metallic gold + `#FAF5E8` spotlight ivory.
- **Identity:** Overhead warm-gold volumetric spotlight beam casting an elliptical floor pool, high-contrast ivory silhouettes with warm gold rim-lighting, borderless cinematic gold stat titles. `Roboto Slab` + `Inter`.

### `T09_retro_terminal` — Deep Indigo & Mint
- **Palette:** `#0C0F24` deep indigo CRT console, `#161B3B` window chrome, `#34D399` crisp mint + `#FBBF24` amber accents.
- **Identity:** Unix/macOS phosphor terminal bar, subtle mint scanlines, live-filling amber ASCII progress meter (`[████████░░]`), `>` prompt terminal captions. `JetBrains Mono`.

### `T10_flat_pop_studio` — Dark Plum & Warm Peach
- **Palette:** `#140F1C` dark plum base, `#221930` cyclorama studio arch, `#FB923C` warm peach + `#F3E8FF` lilac accents.
- **Identity:** Moody plum studio backdrop with glowing peach rim cyclorama, rim-lit expressive characters, rounded plum/peach studio pill callout & pill captions. `Montserrat`.

---

## Automatic 45-Day Style Season Refresh & Reserve Dark Catalog (`S1 → S2 → S3 …`)

Tracked automatically in `weekly-batch/style_state.json` and executed by `scripts/style_evolution.py` whenever `(current_date - last_refresh_date) >= 45 days`:
- **Swap Out 4–5 Most-Used Templates:** Retires the top 4–5 highest-usage active templates into `retired_templates` so they do not repeat immediately.
- **Activate 4–5 Brand-New Designer Dark Reserve Templates (`T11`–`T20`):** All 10 reserve templates (`T11_vintage_newspaper` through `T20_museum_plaque`) are tuned to rich designer dark palettes (`#171512` broadsheet noir, `#0E1A1E` dark risograph, `#15161A` dark bauhaus, `#1B1510` dark kraft, `#0C1424` isometric indigo lab, `#121214` obsidian monochrome, `#141A1C` slate editorial, `#161513` amber avionics HUD, `#12171E` dark slate marker board, `#1B2A24` deep gallery green & brass).
- **Evolve Remaining 5–6 Templates:** Generates fresh seasonal `season_overrides` applied live by `renderer/scene.html` while keeping all rock-solid camera, dark-studio lighting, `-14 LUFS` cinema audio, and `< 3.8 MB` guardrails locked forever.
