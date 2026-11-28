# Faceless Shorts — Stickadox Motion-Graphics Edition

High-contrast dark-navy motion-graphics YouTube Shorts (`1080x1920`, `30fps`, `libx264`, `yuv420p`, `AAC`) built with **HTML5 Canvas + SVG + Headless Chromium (Puppeteer)** piped directly into **FFmpeg**, paired with **studio-mastered natural `edge-tts` narration** (`en-US-BrianMultilingualNeural` / `en-US-AndrewMultilingualNeural`, `rate="-4%"`, `pitch="-2Hz"`) and a **3-layer sidechain-ducked cinema audio mix** (`assets/audio/` dark ambient BGM + transition/UI SFX).

## Quick Commands

- **In chat:** Type **`make 4 videos`** or **`batch`** to automatically write 4 "What If" / psychology thought-experiment scripts (45–60s each), render all 4 into `output/`, verify every `.mp4` with `ffprobe` (`> 1 MB`), and publish/schedule via Zapier MCP (or save to Google Drive / GitHub `batch/`).
- **Generate/refresh audio assets:**
  ```bash
  python3 scripts/generate_assets.py
  ```
- **Single render (CLI):**
  ```bash
  node scripts/render.mjs examples/iq_10_million.json output/iq_10_million.mp4 --contact-sheet output/iq_10_million_qa.jpg
  python3 scripts/verify.py output/iq_10_million.mp4
  ```
- **Batch render (CLI):**
  ```bash
  node scripts/batch.mjs <scripts_dir> --out output/
  ```

## Layout
- `SKILL.md` — Agent skill workflow & `"make 4 videos"` / `"batch"` trigger
- `styles/stickadox/STYLE.md` — Visual aesthetic, character rig, props, HUD, counters, voiceover pacing & 3-layer audio mix spec
- `renderer/scene.html` — 1080×1920 HTML5 Canvas + SVG + CSS Glow motion-graphics renderer
- `assets/audio/` — Copyright-free dark ambient synth BGM (`dark_ambient_bgm.wav`) & transition SFX (`whoosh.wav`, `riser.wav`, `pop.wav`, `bass_drop.wav`)
- `scripts/generate_assets.py` — Synthesizes `assets/audio/` BGM and SFX cleanly if missing
- `scripts/tts.py` — Natural MultilingualNeural `edge-tts` storytelling voiceover + FFmpeg studio warmth EQ & `-16 LUFS` loudnorm + pause-aware word timings
- `scripts/sfx.py` — 3-layer FFmpeg cinema mixer (voiceover `0 dB` + sidechain-ducked BGM `-22 dB..-25 dB` + SFX `-13 dB`)
- `scripts/render.mjs` — Headless Chromium (Puppeteer) → FFmpeg direct stdin pipe
- `scripts/verify.py` — Strict `ffprobe` validator
- `scripts/batch.mjs` — 4-video batch orchestrator + manifest generator
- `examples/iq_10_million.json` — Complete flagship example script
