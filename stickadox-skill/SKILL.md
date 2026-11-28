---
name: faceless-shorts
description: Make fast-paced, high-retention dark-navy Stickadox motion-graphics YouTube Shorts / TikToks / Reels ("What If" & psychology thought experiments, 28-38 seconds, 85-110 words, 9-12 rapid scenes cutting every 2.5-3.5s) in code using HTML5 Canvas + SVG + Headless Chromium (Puppeteer) piped into FFmpeg (1080x1920, 30fps, libx264 -preset fast -crf 23, yuv420p, AAC 128k, ~4-8 MB) with snappy natural studio-mastered edge-tts narration (en-US-BrianMultilingualNeural / en-US-AndrewMultilingualNeural, rate +18%, pitch -2Hz, FFmpeg silenceremove dead-air stripping), sidechain-ducked dark ambient synth BGM, crisp 0.15s whoosh/pop SFX transitions, word-highlighted captions, rolling counters, and glowing HUD cards. Automatically triggers a full 4-video batch render, FFprobe verification, and YouTube upload/scheduling (via Zapier MCP or GitHub daily-drip / Google Drive fallback) whenever the user types "make 4 videos" or "batch".
---

# Faceless Shorts — Fast-Paced Stickadox Motion-Graphics Edition

Create snappy, high-retention vertical `1080x1920` `30fps` dark-navy motion-graphics Shorts modeled on **Stickadox** (*"What If You Had an IQ of 10,000,000"*), engineered for **28–38 seconds max** with **9–12 rapid scenes (2.5–3.5s each)** and lightweight `~4–8 MB` MP4 output. Every frame is rendered with **HTML5 Canvas + inline SVG + real CSS glow filters** in **Headless Chromium (Puppeteer)** and piped directly into **FFmpeg** (`libx264 -preset fast -crf 23 -pix_fmt yuv420p`, `aac -b:a 128k`, `-movflags +faststart`).

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (also mirrored in `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for palette, character poses, emotions, props, HUD cards, rolling counters, rapid-cut pacing, voiceover mastering, and 3-layer cinema audio mix specs.

---

## Mandatory Fast-Paced Retention Rules (Apply to Every Video)

1. **Tight Runtime (`28–38 seconds` max) & Concise Script (`85–110 words` max):**
   - Zero filler lines, zero repetitive examples, zero slow buildup. Every single sentence must escalate the premise or deliver a visual punch.
   - Use short, punchy lines (`8–12 words` per scene) formatted for natural conversational emphasis (`...`, `—`).
2. **Fast Natural Voiceover + Zero Dead Air (`scripts/tts.py`):**
   - Voice: **`en-US-BrianMultilingualNeural`** or **`en-US-AndrewMultilingualNeural`** in `edge-tts` (with resilient fallback to `en-US-AndrewNeural` / `en-US-BrianNeural`), **`--rate=+18%`**, **`--pitch=-2Hz`**.
   - Strip all dead-air silence between and inside sentences via FFmpeg:
     `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`
   - Master like a studio microphone: `highpass=f=65`, warmth EQ `equalizer=f=180:t=q:w=1:g=2`, presence `equalizer=f=3200:t=q:w=1.2:g=1.2`, and `loudnorm=I=-16:TP=-1.5:LRA=11`.
3. **Rapid Dynamic Visuals (`9–12 scenes`, max `3.5s` per scene):**
   - Never hold one static pose for 6–8 seconds. Cut every **2.5–3.5 seconds** with a fresh pose, emotion, prop, HUD readout, or rolling counter.
   - Continuous smooth motion every frame: stickman idle breathing/gestures, animated HUD counters/bars, smooth camera zoom/pan micro-movements, and crisp **`0.15s` whoosh/pop SFX transitions** (`assets/audio/{whoosh,pop,riser,bass_drop}.wav`) over sidechain-ducked dark ambient synth BGM (`-22 dB` to `-25 dB`).
4. **Lightweight Encoding (`~4–8 MB` per `.mp4`):**
   - `1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 128k`.

---

## Quick Command Trigger: `"make 4 videos"` or `"batch"`

Whenever the user simply types **`make 4 videos`** or **`batch`** (with no long prompt required), **execute the entire 4-video pipeline automatically without asking clarifying questions**:

### Step 1 — Write 4 Unique High-Retention Scripts (`28–38s`, `85–110 words`, `9–12 scenes`)
Create a fresh batch folder (`batch_scripts/<YYYYMMDD_HHMM>/`) containing `01_<slug>.json` through `04_<slug>.json`:
- **Topics:** 4 distinct curiosity-driven English **"What If"** / psychology thought experiments (never repeat existing topics).
- **Structure (9–12 rapid cuts, 2.5–3.5s each):**
  - Scenes 1–2 (`cyan`): Instant hook + first consequence (`bass_drop` + dramatic close-up / counter jump)
  - Scenes 3–6 (`cyan` → `teal`): Rapid escalating stages with rolling counters, HUD cards, and changing poses/props (`whoosh` + `pop` on every cut)
  - Scenes 7–8 (`gold`): Peak extreme / breaking point (`levitate` / `awe` + `bass_drop`)
  - Scenes 9–10 (`coral`): Psychological twist (`riser` → `bass_drop`, `overwhelmed`/`twist`) + punchy loopable final line
- **Metadata:** `slug`, `title` (≤ 70 chars ending with `#shorts`), `description` (2 crisp sentences + `#shorts` + 4–6 tags), `tags`, `category_id` (`"27"`).

### Step 2 — Render All 4 Videos into `output/`
```bash
node /home/antigravity/faceless-shorts/scripts/batch.mjs batch_scripts/<run_id> --out output/
```
Each video renders in ~2–2.5 minutes at `~4–8 MB` with embedded MP4 `title`/`description`/`comment` metadata and a 4×2 QA contact sheet.

### Step 3 — Verify Every `.mp4` with `ffprobe` & Visual QA
```bash
python3 /home/antigravity/faceless-shorts/scripts/verify.py output/0*.mp4 --min-bytes 1048576 --min-duration 22
```
Every file MUST pass: valid `h264 1080x1920 @ 30fps yuv420p` + `aac`, duration `25–42s` (target `28–38s`), file size `> 1 MB` (~4–8 MB), and visual inspection of QA contact sheets.

### Step 4 — Upload & Schedule (Zapier MCP / GitHub Daily-Drip / Google Drive)
- **Path A — Zapier MCP YouTube Upload** (when Zapier plugin is connected): host each verified MP4 on a temp direct host, verify HTTP 200, and schedule via Zapier YouTube `upload_video`.
- **Path B — GitHub Daily-Drip Repo (`factech242-ai/daily-youtube`)**: copy verified MP4s into `weekly-batch/videos/`, append to `weekly-batch/queue.json` via `scripts/build_drip_queue.py`, and push to `main` so `.github/workflows/daily-drip.yml` drips 4 videos/day to `ZAPIER_WEBHOOK_URL`.
- **Path C — Google Drive fallback**: if `gdrive` is connected, upload to `Weekly-Shorts-Queue`.

---

## Single-Video Usage
```bash
node /home/antigravity/faceless-shorts/scripts/render.mjs <slug>.json output/<slug>.mp4 --contact-sheet output/<slug>_qa.jpg
python3 /home/antigravity/faceless-shorts/scripts/verify.py output/<slug>.mp4 --min-duration 22
```
