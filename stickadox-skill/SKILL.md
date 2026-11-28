---
name: faceless-shorts
description: Make fast-paced, high-retention FACTECK Stickadox motion-graphics YouTube Shorts / TikToks / Reels ("What If" & psychology thought experiments, 28-38 seconds, 85-110 words, 9-12 rapid scenes cutting every 2.5-3.5s) using our Modular Visual DNA System (8 rotating environments x 6 accent palettes x 5 non-repeating camera framings x 5 HUD overlay modes + 24 story-matched custom props = 240+ unique looks with one cohesive brand) in HTML5 Canvas + SVG + Headless Chromium piped into FFmpeg (1080x1920, 30fps, libx264 -preset fast -crf 23, yuv420p, AAC 128k, ~4-7 MB) with snappy natural studio-mastered edge-tts narration (+18% rate, -2Hz pitch, silenceremove dead-air stripping), sidechain-ducked dark ambient BGM, crisp 0.16s whoosh/pop SFX, and visual_signature uniqueness tracking in weekly-batch/queue.json. Automatically triggers a 4-video batch when the user types "make 4 videos" or "batch".
---

# Faceless Shorts — FACTECK Stickadox Modular Visual DNA Edition

Create snappy, high-retention vertical `1080x1920` `30fps` motion-graphics Shorts with one cohesive **FACTECK Stickadox** character & caption identity—while **never repeating the exact same scenario or look across a 28-video batch**.

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (also synced to `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for the complete 4-layer Modular Visual DNA catalog, 24 story-matched props, framing rules, and audio mastering specs.

---

## 1. Modular Visual DNA System (240+ Unique Looks, One Cohesive Brand)

Every video combines **4 independent layers** logged as `visual_signature` (`"<environment> + <palette> + <hud_style>"`) in `weekly-batch/queue.json`:

1. **Environments (8 rotating backdrops — NEVER repeat back-to-back):**
   `dark_neon_grid` · `offwhite_studio` · `blueprint_lab` · `noir_spotlight` · `isometric_room` · `split_vs_arena` · `matrix_data_void` · `halftone_editorial`
2. **Accent Color Palettes (6 rotating themes — NEVER repeat back-to-back):**
   `cyan_blue` · `crimson_coral` · `emerald_mint` · `amber_gold` · `violet_magenta` · `monochrome`
3. **Camera & Framing Styles (5 dynamic angles — NEVER hold the same framing on consecutive scenes):**
   `wide_establishing` · `side_ots` · `closeup_reaction` · `topdown_iso` · `dolly_zoom`
4. **HUD & Graphic Overlays (5 rotating modes):**
   `stat_counter` · `progress_gauge` · `holo_card` · `split_badge` · `kinetic_callout`

**Uniqueness Enforcement (`scripts/assign_visual_dna.py` & `scripts/build_drip_queue.py`):**
- No two videos in a 28-video batch may share the exact same `visual_signature`.
- No two consecutive videos may share the same `environment` or `palette`.
- No two consecutive scenes inside any video may share the same `framing`.

---

## 2. Story-Matched Custom Props & Fast-Paced Retention Rules

- **Custom Topic-Matched Props (24 vector props):** Match props directly to the story rather than generic poses—e.g., `vault` / `coin_stack` / `bar_chart` for money; `calendar` / `hourglass` / `clock` for time & aging; `brain` / `maze` / `neural_web` for psychology & memory; `shield` / `lock_unlock` / `mask` / `radar` for secrets, lies, fear & opinions; `dna_helix` / `heart_pulse` for biology, sleep & clones; `magnet_gravity` / `galaxy_orb` for physics; `lightning` / `equations` for high-IQ & skill downloads.
- **Tight Runtime (`28–38s` max) & Concise Script (`85–110 words`, `9–12 rapid scenes`):** Cut every **2.5–3.5 seconds** with fresh pose, framing, prop, and animated HUD/counter motion.
- **Fast Natural Voiceover + Zero Dead Air (`scripts/tts.py`):** `edge-tts` (`en-US-BrianMultilingualNeural` / `en-US-AndrewMultilingualNeural`, `--rate=+18%`, `--pitch=-2Hz`), FFmpeg `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`, studio warmth EQ (`180Hz +2dB`), and `loudnorm=I=-16:TP=-1.5:LRA=11`.
- **3-Layer Cinema Audio (`scripts/sfx.py`):** Voiceover `0 dB` + sidechain-ducked dark ambient BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.
- **Lightweight Encoding (`scripts/render.mjs`):** `1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 128k` (`~4–7 MB` per Short).

---

## Quick Command Trigger: `"make 4 videos"` or `"batch"`

Whenever the user types **`make 4 videos`** or **`batch`**, automatically:
1. Write 4 unique English "What If" / psychology scripts (`85–110 words`, `9–12 rapid scenes`, custom story-matched props, unique `environment + palette + hud_style` combinations, alternating scene `framing`).
2. Render all 4 videos into `output/` via `scripts/batch.mjs` (or `scripts/weekly_batch.mjs`).
3. Verify every `.mp4` with `scripts/verify.py` (`h264 1080x1920@30fps yuv420p` + `aac`, `> 1 MB`, `22–40s`) and inspect QA contact sheets.
4. Publish/schedule via Zapier MCP, or push to `factech242-ai/daily-youtube` (`weekly-batch/videos/` + `weekly-batch/queue.json` with `visual_signature`) for automated GitHub Actions daily drip.
