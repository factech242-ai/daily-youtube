---
name: faceless-shorts
description: Make monetization-ready, high-retention FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Rotates every video across 4 completely different visual art styles (editorial_daylight Vox/Kurzgesagt-lite cream paper + matte ink, dark_neon ~25% max, blueprint_sketch engineering navy/chalkboard, and color_pop bold snap-changing saturated backdrops — NEVER repeating the same art style back-to-back). Every 28-38s Short (85-110 conversational spoken words, 8-10 rapid scenes) uses a 100% rock-solid static frame (ZERO camera wobble, zoom, pan, or zoompan; locked background, headers, badges, captions, and progress bar) with smooth anti-aliased element-only animation (clean ease-out slide-ins/pop-ins, purposeful character gestures, live-drawing charts, ticking counters), 18 literal story-matched vector props, natural creator voiceover (en-US-AndrewNeural / en-US-BrianNeural at +4% to +8% rate, +0Hz, FFmpeg silenceremove >150ms, gentle compression + clarity EQ), subtle copyright-free ducked beat (-24 dB) + crisp SFX, strict <3.8 MB H.264/AAC compression (Make.com 512 MB/month cap), and gap-free 8/day scheduling in weekly-batch/queue.json. Automatically triggers a 4-video batch when the user types "make 4 videos" or "batch".
---

# Faceless Shorts — FACTECK v4.0 (Monetization-Ready Multi-Style Facts & Tech)

Create snappy, high-retention vertical `1080x1920` `30fps` Shorts strictly dedicated to **real-world Facts & Tech** with **4 rotating visual art styles**, **continuous kinetic motion**, **literal story-matched props + animated callouts**, **natural human creator voiceover**, and **strict `< 3.8 MB`** compression.

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (synced to `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for all 4 art styles, 18 literal story-matched props, continuous motion specs, and sound design details.

---

## 1. Break the Dark Neon Template — 4 Rotating Visual Art Styles (`art_style`)

**NEVER** render consecutive videos in the same art style, and use `dark_neon` on **at most ~25% of videos**:

1. **`editorial_daylight` (Style 1 — Clean Editorial Daylight):** Crisp warm cream/off-white editorial paper (`#F7F4EC`), bold matte ink-black (`#111827`) vector characters, pastel geometric backdrops shifting per scene, vibrant crimson/navy/amber/emerald solid shapes (Vox / Kurzgesagt-lite feel).
2. **`dark_neon` (Style 2 — Dark Neon Tech, ~25% max):** Sleek midnight tech backdrop with luminous neon rim accents.
3. **`blueprint_sketch` (Style 3 — Blueprint / Technical Sketch):** Deep blueprint navy (`#0B2545`) or chalkboard green (`#113327`) with crisp white & chalk-yellow technical grids, dashed callout frames, and schematic illustrations.
4. **`color_pop` (Style 4 — Bold Split-Color Pop):** Saturated solid-color backdrops (deep teal, crimson, warm amber, cobalt, emerald, plum) that **snap-change color on every single scene cut**.

Log both `"category"` and `"visual_style"` (plus `"visual_signature"`) in `weekly-batch/queue.json` and enforce zero back-to-back repeats.

---

## 2. Strict Real-World Facts & Tech Content Pillars (`category`)

- **STRICTLY BANNED:** Weird, supernatural, or sci-fi **"What If" hypotheticals** (zero pain, reading lies, time-freeze fantasies, superpowers).
- **Rotate Evenly Across 3 Approved Pillars (zero consecutive repeats):**
  1. **`journey`** — Tech & Company Journeys (NVIDIA, TSMC, Netflix vs Blockbuster, YouTube's dating-site pivot, Samsung noodles→smartphones, Nintendo cards→Switch, Apple 1997 turnaround, etc.).
  2. **`quick_facts`** — Rapid-Fire Quick Facts (7–10 verified punchy 1-sentence facts with big animated `#1`..`#10` stamps, `28–38s`).
  3. **`tech_explainer`** — How Real Tech & Hidden Systems Work (undersea cables, GPS without internet, microchips from sand, noise-canceling headphones, Wi-Fi, lithium batteries, etc.).
- **100% Real, Verified Facts:** Real dates, real numbers, verified engineering/history — never fabricate stats.

---

## 3. Rock-Solid Static Frame, Literal Props & Smooth Element Motion

- **100% Rock-Solid Frame (ZERO Camera Wobble, Zoom, Pan, or `zoompan`):**
  - **STRICTLY BANNED:** Oscillating/sine-wave zoom, camera shake, full-frame panning, word-beat zoom bumps, or FFmpeg `zoompan` filters on the full frame.
  - Lock the **background canvas, top header, badges, captions, and progress bar 100% static** at exact 1:1 pixel alignment (`transform: none`, `drawImage(bg, 0, 0)`). Active caption words highlight by color only (zero scale/margin layout shift).
  - Keep motion **strictly on scene elements** (characters, literal props, live charts, ticking counters) using smooth, anti-aliased float-coordinate animations (clean `easeOutCubic` slide-ins/pop-ins, deliberate arm gestures, natural blinking, live-drawing chart curves, and ticking counters) so every frame looks razor-crisp and completely stable.
- **Literal Story-Matched Props (`scene.prop` — ZERO generic icons):** Use literal props that directly depict the spoken line (`rejected_check`, `blockbuster_store`, `red_dvd_envelope`, `cash_late_fees`, `couch_tv_play`, `falling_chart`, `rising_rocket_chart`, `split_vs_visual`, `dennys_booth`, `gpu_chip`, `undersea_cable`, `satellite_orbit`, `sound_waves_cancel`, `sand_to_silicon`, `youtube_heart_video`, `noodle_to_phone`, `playing_card_console`, `server_rack`).
- **Animated Kinetic Text/Number Callouts (`scene.callout`):** Clean one-time ease-out entrance for bold editorial numbers/dates (`"$50 MILLION"`, `"9,000 STORES"`, `"$800M / YR"`, `"2007"`, `"$300B+"`), supporting live numeric count-up (`count_to`), then 100% locked static.

---

## 4. Natural Human Voiceover, Sound Design & Strict `< 3.8 MB` Cap

- **Spoken Creator Scripts (`85–110 words` → `28–38s`):** Write like a real YouTube creator talking — contractions (*"didn't"*, *"that's"*, *"here's"*, *"could've"*), casual transitions (*"And get this —"*, *"Turns out..."*, *"Here's the crazy part —"*), varied sentence lengths, and natural em-dash/comma rhythm.
- **Natural TTS (`scripts/tts.py`):** **`en-US-AndrewNeural`** (fallback `en-US-BrianNeural`), natural **`+4%` to `+8%`** rate (default **`+6%`**, `+0Hz` pitch — **NEVER** robotic `+18%`), FFmpeg `silenceremove` stripping dead silence `> 150ms`, creator-mic mastering (`highpass=f=70`, gentle `acompressor`, warmth `180Hz` + clarity `3400Hz` EQ, `loudnorm -16 LUFS`).
- **Sound Design (`scripts/sfx.py`):** Subtle copyright-free beat (`editorial_beat_bgm.wav` for daylight/blueprint/color-pop; `dark_ambient_bgm.wav` for dark-neon) at **`-24 dB` sidechain-ducked** under narrator (`~-27 dB`), plus crisp `whoosh` on transitions, `pop` on kinetic callouts/numbers, and `bass_drop` on twists (`-13 dB`).
- **Strict `< 3.8 MB` Cap (`scripts/render.mjs` & `scripts/verify.py`):** `1080x1920 @ 30fps`, `libx264 -preset fast -crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`, `aac -b:a 96k`, `-movflags +faststart`, plus automatic `< 3.70 MB` clamp — guaranteed strictly `< 3.8 MB` for Make.com's 512 MB/month free transfer cap.

---

## 5. Gap-Free 8/Day Drip Scheduling & Future Batch Rule (`weekly-batch/upload_drip.py`)

- `BATCH_SIZE = 8`, `time.sleep(240)` spacing between posts (skip sleep after the 8th video), `timeout-minutes: 45` in `.github/workflows/daily-drip.yml`.
- Always filter `"uploaded": false` entries and sort strictly chronologically by `publish_at` before picking the next 8 videos.
- Enforce **2-hour earliest-unused-future-slot guard** (`now_utc + 2 hours`, never jumping to the end of the queue) and include `"privacy_status": "private"` in every webhook payload.
- Run `validate_queue()` both **before uploading** and **before committing** `weekly-batch/queue.json` to confirm: (a) zero duplicate dates, (b) valid ISO-8601 UTC format (`YYYY-MM-DDT11:30:00Z`), and (c) zero unintentional gaps between pending dates.
- **Future Batch Rule:** Whenever a new batch is generated, read the latest `publish_at` date in `weekly-batch/queue.json` and start on the very next calendar day at `11:30:00Z` (automatically skipping any already-occupied dates) with zero gaps or overlaps.
