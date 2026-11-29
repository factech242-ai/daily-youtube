---
name: faceless-shorts
description: Make fast-paced, high-retention FACTECK Stickadox Scene-by-Scene Visual Storytelling YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Every 28-38s Short (85-110 words, 9-11 rapid scenes cutting every 2.5-3.8s) switches full-bleed 2.5D layered environments (20 illustrated worlds including diner_booth, chip_cleanroom, server_datacenter, stock_skyrocket, subsea_ocean, office_desk, bank_vault, city_street, split_comparison, rooftop_edge), per-scene lighting grades, real interactive stickman+prop actions (ZERO generic floating icons, 80%+ HUD-free), dynamic non-repeating camera shots, HTML5 Canvas + SVG + Headless Chromium piped into FFmpeg (1080x1920, 30fps, libx264 -preset fast -crf 23, yuv420p, AAC 128k, ~4-7 MB), natural edge-tts (+18% rate, -2Hz pitch, silenceremove), sidechain-ducked BGM, crisp 0.16s SFX, and category rotation tracking in weekly-batch/queue.json. Automatically triggers a 4-video batch when the user types "make 4 videos" or "batch".
---

# Faceless Shorts — FACTECK Stickadox v3.1 (Real-World Facts & Tech Edition)

Create snappy, high-retention vertical `1080x1920` `30fps` Shorts strictly dedicated to **real-world Facts & Tech** using true **Scene-by-Scene Visual Storytelling** — where every 2.5–3.8 second cut switches to a distinct full-bleed illustrated world, lighting grade, camera angle, and physical prop interaction.

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (synced to `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for the complete 20-world environment catalog, 20 interactive stickman+prop rigs, 8 camera shots, and audio mastering specs.

---

## 1. Strict Topic Selection & Content Pillar Rules

### Banned Topics (NEVER Generate These Again)
- **STRICTLY BANNED:** Weird, abstract, supernatural, or sci-fi **"What If" hypotheticals** (e.g., *"What if you felt zero pain"*, *"What if you could read every lie"*, superpowers, time-freeze fantasies, or bizarre dystopian scenarios).

### 3 Approved FACTECK Content Pillars (`category` — Rotate Evenly, Zero Consecutive Repeats)
Every video **MUST** belong to one of these 3 real-world, high-interest formats and log its `"category"` in `weekly-batch/queue.json`:

1. **`journey` — Tech & Company Journeys (Rise, Pivot, or Rivalry):**
   Fast-paced 30–38s origin stories, pivots, near-death turnarounds, and rivalries of real tech & business giants (e.g., *NVIDIA from a 1993 Denny's booth to \$3 trillion*, *How TSMC controls 90% of advanced chips*, *How Netflix destroyed Blockbuster*, *How YouTube started as a dating site*, *Samsung's pivot from noodles to smartphones*, *Nintendo from 1889 playing cards to Switch*).
2. **`quick_facts` — Rapid-Fire Quick Facts ("10 Quick Facts" / "7 Mind-Blowing Tech Facts"):**
   Ultra-snappy, numbered countdowns of real, verified facts about tech, AI, space, science, human psychology, or history. Keep each fact to **1 punchy sentence (~3 seconds per fact)** with big animated on-screen numbers (`"fact_number": 1..10`) so a 7–10 fact Short stays tight within **30–38 seconds**.
3. **`tech_explainer` — How Real Tech & Hidden Systems Work:**
   Bite-sized visual explainers of fascinating real-world engineering and science (e.g., *How undersea cables carry 99% of the internet*, *How GPS works with zero internet*, *Why microchips are made from ordinary sand*, *How noise-canceling headphones erase sound*, *How Wi-Fi sends movies through invisible air*).

### Script & Factual Accuracy Rules
- **Instant 2-Second Hook:** Open immediately with a real-world stake, date, number, or curiosity hook (e.g., *"NVIDIA was 30 days from bankruptcy in 1996 — here's how it hit \$3 trillion"* or *"8 wild tech facts in 35 seconds — number 6 sounds fake"*).
- **100% Real, Verified Facts:** Use real dates, real figures, real people, and verified engineering/science — **NEVER invent or fabricate statistics**.
- **Category Rotation Enforcement (`scripts/build_drip_queue.py`):** Every entry in `weekly-batch/queue.json` logs `"category": "journey" | "quick_facts" | "tech_explainer"`, and consecutive days **always rotate categories** (zero back-to-back identical formats).

---

## 2. Scene-by-Scene Visual Storytelling Rules (v3.1)

1. **Ban the Static Single-Background Layout:** Every scene cut (every **2.5–3.8s**) **MUST** switch `scene.setting` AND `scene.palette` to visually illustrate that exact beat (e.g., `diner_booth` for 1993 Denny's → `office_desk` for 1996 crisis → `chip_cleanroom` for GPU breakthrough → `server_datacenter` for AI boom → `stock_skyrocket` for \$3T surge).
2. **80%+ HUD-Free Full-Screen Canvas:** Keep `scene.show_hud: false` on at least **80% of scenes**. Only enable the compact floating stat badge (`hud_callout: { value, label }`) on **1–2 key numeric scenes** (or use `fact_number` stamps on `quick_facts` countdowns).
3. **Real Interactive Props — ZERO Generic Floating Icons:** Every scene uses an integrated character + prop action rig (`scene.action`: `diner_sketch`, `chip_hold`, `server_inspect`, `chart_climb`, `desk_work`, `hold_cash_vault`, `mirror_gaze`, `split_dual`, `face_closeup`, `xray_zoom`, etc.) inside a 3-layer parallax world.
4. **Dynamic Non-Repeating Camera Framing:** Never hold the same `scene.shot` or center-standing pose for two consecutive scenes (`wide_env` → `low_angle` → `side_profile` → `closeup_object` → `xray_diagram` → `ots_mirror` → `split_screen` → `closeup_face`).

---

## 3. Fast-Paced Audio & Lightweight Encoding Specs

- **Runtime & Pace:** `28–38s` target (`85–115 words`, `9–11 rapid scenes`).
- **Voiceover (`scripts/tts.py`):** `edge-tts` (`en-US-BrianMultilingualNeural`, `--rate=+18%`, `--pitch=-2Hz`), FFmpeg `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`, warmth EQ (`180Hz +2dB`), and `loudnorm=I=-16:TP=-1.5:LRA=11`.
- **3-Layer Cinema Audio (`scripts/sfx.py`):** Voiceover `0 dB` + sidechain-ducked dark ambient BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.
- **Video Output (`scripts/render.mjs`):** `1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 128k` (`~4–7 MB`).
- **Safe Scheduling (`weekly-batch/upload_drip.py`):** Strict `>= 24h` future UTC `publish_at` safeguard, explicit `"privacy_status": "private"`, 4-minute spacing (`time.sleep(240)`) between Zapier posts.

---

## Quick Command Trigger: `"make 4 videos"` or `"batch"`

Whenever the user types **`make 4 videos`** or **`batch`**, automatically:
1. Write 4 unique, verified **Facts & Tech** scripts rotating across `journey`, `quick_facts`, and `tech_explainer` (zero banned "What If" topics, `9–11 rapid scenes`, unique per-scene environments/palettes/shots/actions, 80%+ HUD-free).
2. Render all 4 videos into `output/` via `scripts/render.mjs` / `scripts/weekly_batch.mjs`.
3. Verify every `.mp4` with `scripts/verify.py` (`h264 1080x1920@30fps yuv420p` + `aac`, `> 1 MB`, `22–42s`) and inspect QA contact sheets.
4. Push verified `.mp4` files and updated `weekly-batch/queue.json` (with `"category"` rotation verified and strictly future ISO-8601 UTC `publish_at` dates) to `factech242-ai/daily-youtube` `main`.
