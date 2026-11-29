---
name: faceless-shorts
description: Make fast-paced, high-retention FACTECK Stickadox Scene-by-Scene Visual Storytelling YouTube Shorts / TikToks / Reels ("What If" & psychology thought experiments, 28-38 seconds, 85-110 words, 9-12 rapid scenes cutting every 2.5-3.8s) where EVERY single scene switches to a distinct full-bleed 2.5D layered environment (16 illustrated worlds like gym_floor, kitchen_stove, xray_anatomy, bedroom_night, bathroom_mirror, bank_vault, city_street, split_comparison, rooftop_edge), a distinct per-scene lighting/color grade, real interactive stickman+prop actions (lifting barbells, touching glowing hot pans, X-ray anatomy zoom, mirror reflection, macro hand close-ups, split-screen duals — ZERO generic floating icons, ZERO static dark-blue HUD dashboards), dynamic non-repeating camera shots (wide -> low-angle -> X-ray -> side-profile -> macro close-up -> OTS mirror -> split-screen -> face close-up), minimal HUD on at most 1-2 numeric scenes (80%+ HUD-free), HTML5 Canvas + SVG + Headless Chromium piped into FFmpeg (1080x1920, 30fps, libx264 -preset fast -crf 23, yuv420p, AAC 128k, ~4-7 MB), natural studio-mastered edge-tts (+18% rate, -2Hz pitch, silenceremove dead-air stripping), sidechain-ducked BGM, and crisp 0.16s SFX. Automatically triggers a 4-video batch when the user types "make 4 videos" or "batch".
---

# Faceless Shorts — FACTECK Stickadox v3.0 (Scene-by-Scene Visual Storytelling)

Create snappy, high-retention vertical `1080x1920` `30fps` Shorts using true **Scene-by-Scene Visual Storytelling** — where every 2.5–3.8 second cut transports the viewer into a **new full-screen illustrated environment**, a **new lighting/color palette**, a **new camera framing**, and **real physical prop interaction** (zero static HUD dashboards, zero centered idle stickman, zero generic floating icons).

- **Skill root (`SKILL`):** `/home/antigravity/faceless-shorts` (synced to `factech242-ai/daily-youtube` under `stickadox-skill/`).
- **Style manual:** Read [`styles/stickadox/STYLE.md`](styles/stickadox/STYLE.md) for the complete 16-world environment library, 16 interactive stickman+prop rigs, 8 camera shots, and audio mastering specs.

---

## 1. Non-Negotiable Visual Storytelling Rules (v3.0)

1. **Ban the Static Single-Background Layout:**
   - **NEVER** keep the same background, lighting grade, or layout across an entire video or across two consecutive scenes.
   - Every scene cut (every **2.5–3.8s**) **MUST** switch `scene.setting` AND `scene.palette` to match the literal action of the script line (e.g., `gym_floor` + `warm_amber` for a gym beat → `xray_anatomy` + `medical_xray` for muscle/nerve tears → `kitchen_stove` + `crimson_alert` for a hot-pan burn → `bedroom_night` + `midnight_indigo` for sleep → `bathroom_mirror` + `mint_bathroom` for reflection).
2. **80%+ HUD-Free Full-Screen Storytelling:**
   - **NEVER** render a permanent top HUD dashboard box or stage pill across the video.
   - Keep `scene.show_hud: false` on at least **80% of scenes** so the full 9:16 screen is pure visual storytelling.
   - Only enable a compact floating stat badge (`show_hud: true`, `hud_callout: { value, label }`) on **1–2 key scenes** where a concrete number genuinely amplifies the hook or twist.
3. **Real Interactive Props — ZERO Generic Floating Icons:**
   - **BANNED:** Placing generic floating icons (bar charts, shields, warning triangles, random eyes) beside a centered idle stickman.
   - **REQUIRED:** Every scene uses an integrated **character + prop interaction rig** (`scene.action`) inside a 3-layer parallax world (far architectural backdrop, midground character physically lifting/touching/looking into/running through the prop, foreground atmospheric lighting/smoke/particles).
4. **Dynamic Non-Repeating Camera Framing on Every Cut:**
   - **NEVER** place the stickman in the same center-standing pose or hold the same `scene.shot` for two consecutive scenes.
   - Continuously alternate shots: `wide_env` → `low_angle` → `xray_diagram` → `side_profile` → `closeup_object` → `ots_mirror` → `split_screen` → `closeup_face`, with smooth camera push-in, pan, parallax drift, and crisp `0.12s` cut transitions.

---

## 2. Script Schema & Fast-Paced Retention Specs

Every script JSON contains **9–12 rapid scenes** (`85–110 words` total, `28–38s` final runtime). Each scene defines:
```json
{
  "narration": "Hour two, you hit the gym and pile on impossible weight like a superhero.",
  "setting": "gym_floor",
  "palette": "warm_amber",
  "shot": "low_angle",
  "action": "lift_barbell",
  "emotion": "confident",
  "show_hud": true,
  "hud_callout": { "value": "315 LBS", "label": "ZERO MUSCLE BURN" },
  "sfx": "whoosh"
}
```

- **Fast Natural Voiceover + Zero Dead Air (`scripts/tts.py`):** `edge-tts` (`en-US-BrianMultilingualNeural`, `--rate=+18%`, `--pitch=-2Hz`), FFmpeg `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`, studio warmth EQ (`180Hz +2dB`), and `loudnorm=I=-16:TP=-1.5:LRA=11`.
- **3-Layer Cinema Audio (`scripts/sfx.py`):** Voiceover `0 dB` + sidechain-ducked dark ambient BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.
- **Lightweight Encoding (`scripts/render.mjs`):** `1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 128k` (`~4–7 MB`).

---

## Quick Command Trigger: `"make 4 videos"` or `"batch"`

Whenever the user types **`make 4 videos`** or **`batch`**, automatically:
1. Write 4 unique English "What If" / psychology scripts (`85–110 words`, `9–12 rapid scenes`, per-scene `setting`, `palette`, `shot`, and interactive `action` with **80%+ HUD-free** scenes and zero consecutive repeats).
2. Render all 4 videos into `output/` via `scripts/render.mjs` / `scripts/weekly_batch.mjs`.
3. Verify every `.mp4` with `scripts/verify.py` (`h264 1080x1920@30fps yuv420p` + `aac`, `> 1 MB`, `22–40s`) and inspect multi-timestamp QA keyframes to confirm every scene changes environment, prop interaction, and framing.
4. Push verified `.mp4` files and updated `weekly-batch/queue.json` (strictly future ISO-8601 UTC `publish_at` dates, `>= 24h` ahead, `"privacy_status": "private"`) to `factech242-ai/daily-youtube` `main`.
