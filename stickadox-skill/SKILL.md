---
name: faceless-shorts
description: Make fast-paced, high-retention FACTECK Stickadox Scene-by-Scene Visual Storytelling YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Every 28-38s Short (75-95 conversational spoken words, 8-10 rapid scenes cutting every 2.5-3.8s) uses natural human storytelling delivery (en-US-AndrewNeural / en-US-BrianNeural at natural +4% to +8% rate, +0Hz pitch, FFmpeg silenceremove trimming >150ms dead gaps, gentle compression + clarity EQ — NEVER robotic +18% over-speeding), switches full-bleed 2.5D layered environments (20 worlds), per-scene lighting grades, real interactive stickman+prop actions (80%+ HUD-free, ZERO generic floating icons), dynamic non-repeating camera shots, HTML5 Canvas + SVG + Headless Chromium piped into FFmpeg (1080x1920, 30fps, libx264 -preset fast -crf 23, yuv420p, AAC 128k, ~4-7 MB), sidechain-ducked BGM, crisp 0.16s SFX, category rotation, and strict gap-free consecutive scheduling (>= 2h earliest-unused-slot guard) in weekly-batch/queue.json. Automatically triggers a 4-video batch when the user types "make 4 videos" or "batch".
---

# Faceless Shorts — FACTECK Stickadox v3.2 (Real-World Facts & Tech + Natural Creator Voice)

Create snappy, high-retention vertical `1080x1920` `30fps` Shorts strictly dedicated to **real-world Facts & Tech** using true **Scene-by-Scene Visual Storytelling** and **100% natural, human YouTube-creator voiceover delivery**.

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (synced to `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for the complete 20-world environment catalog, 20 interactive stickman+prop rigs, 8 camera shots, and audio mastering specs.

---

## 1. Strict Topic Selection & Content Pillar Rules

### Banned Topics (NEVER Generate These Again)
- **STRICTLY BANNED:** Weird, abstract, supernatural, or sci-fi **"What If" hypotheticals** (e.g., *"What if you felt zero pain"*, *"What if you could read every lie"*, superpowers, time-freeze fantasies, or bizarre dystopian scenarios).

### 3 Approved FACTECK Content Pillars (`category` — Rotate Evenly, Zero Consecutive Repeats)
Every video **MUST** belong to one of these 3 real-world formats and log `"category"` in `weekly-batch/queue.json`:

1. **`journey` — Tech & Company Journeys (Rise, Pivot, or Rivalry):**
   Fast-paced 28–38s origin stories, pivots, near-death turnarounds, and rivalries of real tech & business giants (e.g., *NVIDIA from a 1993 Denny's booth to \$3 trillion*, *How TSMC controls 90% of advanced chips*, *How Netflix destroyed Blockbuster*, *How YouTube started as a dating site*, *Samsung from noodles to smartphones*).
2. **`quick_facts` — Rapid-Fire Quick Facts ("7 Quick Tech Facts" / "10 Mind-Blowing Facts"):**
   Ultra-snappy, numbered countdowns of real, verified facts about tech, AI, space, science, psychology, or history. Keep each fact to **1 short punchy spoken sentence (~3s per fact)** with big animated on-screen numbers (`"fact_number": 1..10`) so the Short stays tight within **28–38 seconds**.
3. **`tech_explainer` — How Real Tech & Hidden Systems Work:**
   Bite-sized visual explainers of fascinating real-world engineering and science (e.g., *How undersea cables carry 99% of the internet*, *How GPS works with zero internet*, *Why microchips are made from sand*, *How noise-canceling headphones erase sound*).

---

## 2. Natural Human Voiceover & Spoken Script Delivery Rules

### Spoken YouTube-Creator Scriptwriting (NOT Robotic Essays)
- **Write the way a real human talks on YouTube Shorts:**
  - Always use natural contractions (*"didn't"*, *"that's"*, *"here's"*, *"it's"*, *"they're"*).
  - Use casual, human storytelling transitions (*"And get this —"*, *"Turns out..."*, *"Here's the crazy part —"*, *"Wait until you see this."*).
  - Vary sentence lengths: mix punchy 4-word hits with smooth 10–12 word storytelling beats.
  - Use natural punctuation (em-dashes `—`, commas, short periods) so the neural voice breathes and emphasizes key words naturally instead of droning in a flat monotone.
- **Target Word Count (`75–95 words` for `28–38s` at natural speed):** Keep every script tight and conversational so it lands squarely inside **28–38 seconds** WITHOUT speeding up the voice.
- **100% Real, Verified Facts:** Use real dates, real figures, and verified engineering/science — **NEVER invent fake stats**.

### Natural TTS & Creator-Mic Audio Mastering (`scripts/tts.py` & `scripts/sfx.py`)
- **NEVER Over-Speed the TTS:** Banned `+18%` robotic speedups! Use a natural conversational rate of **`+4%` to `+8%` max** (default `+6%`, pitch `+0Hz`).
- **Voice Selection:** Use warm, conversational neural voices — **`en-US-AndrewNeural`** (default) or **`en-US-BrianNeural`** (fallback).
- **Fast Pacing via Dead-Air Trimming:** Strip silence gaps `> 150ms` between sentences using FFmpeg (`silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`) so delivery stays relaxed and human while pacing stays ultra-snappy.
- **Creator-Mic Mastering:** `highpass=f=70`, gentle broadcast compression (`acompressor=threshold=-20dB:ratio=2.8:attack=12:release=140:makeup=2`), warmth EQ (`180Hz +1.8dB`), clarity EQ (`3400Hz +1.6dB`), and `loudnorm=I=-16:TP=-1.5:LRA=11`.
- **3-Layer Cinema Mix:** Voiceover `0 dB` + sidechain-ducked ambient BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.

---

## 3. Scene-by-Scene Visual Storytelling Rules (v3.2)

1. **Ban the Static Single-Background Layout:** Every scene cut (every **2.5–3.8s**) **MUST** switch `scene.setting` AND `scene.palette` to visually illustrate that exact line (20 full-bleed environments).
2. **80%+ HUD-Free Full-Screen Canvas:** Keep `scene.show_hud: false` on at least **80% of scenes**. Only enable the compact floating stat badge (`hud_callout: { value, label }`) on **1–2 key numeric scenes** (or `fact_number` stamps on `quick_facts`).
3. **Real Interactive Props — ZERO Generic Floating Icons:** Every scene uses an integrated character + prop action rig (`scene.action`) inside a 3-layer parallax world.
4. **Dynamic Non-Repeating Camera Framing:** Never hold the same `scene.shot` or center-standing pose for two consecutive scenes.
5. **Strict `< 3.8 MB` Compression Cap (`scripts/render.mjs` & `scripts/verify.py`):** Every `1080x1920`, `30fps` H.264/AAC `.mp4` MUST stay **strictly under `3.8 MB`** (`libx264 -preset fast -crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 96k`, plus automatic `< 3.70 MB` clamp) so Make.com never rejects a file and 56 videos stay well inside the 512 MB/month free transfer cap.

---

## 4. Strict Consecutive 8-Per-Day Scheduling & Drip Upload Rules (`weekly-batch/upload_drip.py`)

- **8 Videos/Day + Zero Throttling:** `BATCH_SIZE = 8` with `time.sleep(240)` (4 minutes) between webhook POSTs (except after the 8th video) and `timeout-minutes: 45` in `.github/workflows/daily-drip.yml`.
- **Chronological Selection:** Always sort `"uploaded": false` entries chronologically by `publish_at` before picking `BATCH_SIZE = 8`.
- **2-Hour Future Safety Guard (Earliest Unused Slot):** Verify `publish_at >= now + 2 hours` (UTC). If a date is ever in the past or `< 2h` away, assign the **earliest unused future `11:30:00Z` date** (NEVER jump it to the end of the month).
- **Explicit Private Scheduling:** Always include `"privacy_status": "private"` in the Zapier/Make.com webhook JSON payload.
- **Pre-Commit Validation:** Validate zero duplicate pending dates, zero unintentional gaps between consecutive pending dates, zero consecutive duplicate `category` values, and unique `visual_signature` across consecutive videos before committing `weekly-batch/queue.json`.

---

## Quick Command Trigger: `"make 4 videos"` or `"batch"`

Whenever the user types **`make 4 videos`** or **`batch`**, automatically:
1. Write 4 unique, verified, conversational **Facts & Tech** scripts (`75–95 words`, `8–10 rapid scenes`) rotating across `journey`, `quick_facts`, and `tech_explainer` with zero banned "What If" topics.
2. Render all 4 videos via `scripts/render.mjs` / `scripts/weekly_batch.mjs` using natural `en-US-AndrewNeural` at `+6%` rate + `silenceremove` + creator-mic mastering.
3. Verify every `.mp4` with `scripts/verify.py` (`h264 1080x1920@30fps yuv420p` + `aac`, `> 1 MB`, `26–40s`) and inspect QA contact sheets.
4. Push verified `.mp4` files and validated gap-free `weekly-batch/queue.json` to `factech242-ai/daily-youtube` `main`.
