---
name: faceless-shorts
description: "Make monetization-ready, Stickadox-grade FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi What If hypotheticals. Permanently retires the old 2D Python widget renderer, generic 8-widget slideshow, 3-box chrome skeleton, disembodied floating heads, and armless capsules. Uses our installed video-production skills (skills/threejs-* + skills/shot-director + skills/rea-video + skills/watch + skills/webapp-testing) to render real 3D Three.js WebGL environments with 2D rim-lit Stickadox stickman/silhouette characters at 1080x1920, visually inspected frame-by-frame with watch + webapp-testing before saving. Keeps 100% unchanged: GitHub Actions workflows, Zero-Auth yt-dlp Channel Optimizer (weekly-batch/analytics_optimizer.py + performance_rules.json), weekly-batch/videos/ output path, consecutive publish_at queue.json scheduling + validate_queue(), natural human voiceover (+4% to +8%, +0Hz, silenceremove >150ms, 25s timeout) + layered cinema SFX (-14 LUFS), Viral Retention & Seamless-Loop rules (<50ms loop tail + comment trigger), and strict <4.5 MB H.264/AAC cap (4.6 MB hard ceiling, libx264 -preset slow -pix_fmt yuv420p)."
---

# FACTECK Faceless Shorts Engine (v10.0 — Three.js 3D + Shot Director + 2D Stickman Hybrid + Watch QA)

Build monetization-ready, cinema-grade vertical Shorts (`1080×1920`, `30 fps`, strictly `< 4.5 MB` target / `4.6 MB` hard ceiling) for **FACTECK** by combining **real 3D Three.js WebGL environments** (`skills/threejs-*`) and **film-director shot planning** (`skills/shot-director`) with **expressive 2D rim-lit Stickadox silhouettes** and mandatory **frame-by-frame visual QA** (`skills/watch` + `skills/webapp-testing`).

> **PERMANENTLY RETIRED:** The legacy 2D Python widget renderer, generic 8-widget slideshow switcher, 3-box chrome skeleton, disembodied floating heads, and armless capsules are **permanently retired** and must NEVER be used again.

---

## 1. Zero-Auth Public Channel Optimizer (100% UNCHANGED — MANDATORY Before Every New Batch)

Runs automatically every **Sunday at 12:00 UTC** via `.github/workflows/weekly-analytics.yml` using **`yt-dlp` on `https://www.youtube.com/@facteck-o8p/shorts`** with **ZERO Google Cloud Console, ZERO OAuth tokens, ZERO API keys, and ZERO GitHub Secrets**. Before generating ANY new batch of Shorts, read **`weekly-batch/performance_rules.json`**:

1. **50% / 30% / 20% Batch Allocation Law (PERMANENTLY LOCKED):**
   - **50% Proven Winners & Spin-Offs:** Top-weighted pillar, template, hook structure, runtime band (`22-30s` vs `31-44s`), and sequel ideas from `performance_rules.json -> spinoff_queue` (auto-generated for `>= 2.0×` median view winners).
   - **30% Standard Rotation:** Balanced coverage across all 3 real-world FACTECK pillars and active `T01`–`T10` dark palettes (zero template repeats within 10 consecutive scheduled days).
   - **20% Wild-Card Experiments:** Test fresh hooks, shot choreography, and emerging real-world tech angles.
2. **Composite Viral Score (`weekly-batch/analytics_optimizer.py`):**
   - Scores mature published Shorts (`>= 5 days old`) on **Reach** (`view_count` vs median, 50%) + **Engagement** (`like_count / view_count` 30% + `comment_count / view_count` 20%).
   - Boosts top 20% winners (`winning_patterns`), flags 3-strike bottom-20% templates/hooks (`flagged_for_retirement`), and queues 2–3 spin-offs for `2×+` winners.

---

## 2. Content, Topic & Viral Retention / Seamless-Loop Engine (100% UNCHANGED)

- **ZERO weird, abstract, or sci-fi "What If" hypotheticals.** Every script must be **100% real-world, verified Facts & Tech**.
- **3 Rotating Pillars:** Tech & Company Journeys (`journey`), Rapid-Fire Quick Facts (`quick_facts`), How Real Tech & Hidden Systems Work (`tech_explainer`).
- **Deep Pre-Production Topic Research (`scripts/topic_research.py`):** Score 3–5 candidate angles, verify dates/dollar figures/names, guarantee **zero overlap** with `weekly-batch/queue.json`, and log `research_brief` + `hook_structure` + `runtime_band`.
- **Viral Retention & Seamless-Loop Architecture (PERMANENTLY LOCKED):**
  1. **2-Second Shock Hook (Ban Slow Intros):** NEVER start with dates, definitions, or slow context (*"In 1996..."*, *"Have you ever wondered..."*, *"Here's a wild fact..."*). Sentence 1 MUST hit within 2 seconds with a shocking outcome, massive dollar figure, or paradox paired with the poster-worthy Frame 0.
  2. **Mid-Video Re-Hook (`12–18s` Mark):** Include a deliberate tension pivot halfway through flagged `is_rehook: true` and synced with a crisp **`sub_drop` SFX** (`scripts/sfx.py`) + dramatic camera/shot cut.
  3. **True Seamless Loop (`< 50ms` Audio Tail):** Final line bridges grammatically straight into Sentence 1; `scripts/tts.py` trims final trailing silence to `30ms` (`< 50ms`), and `scripts/sfx.py` uses `40ms` loop-ready BGM edges.
  4. **Built-In Comment Trigger:** Clean borderless debate prompt (`comment_trigger`) rendered above lower-third captions on the closing scene.

---

## 3. New Rendering Pipeline: Three.js 3D + Shot Director + 2D Stickman Hybrid + Watch QA

Installed project skills live in **`skills/`**:
- `skills/threejs-*` (13 Three.js WebGL/PBR/lighting/geometry/shader/animation/postprocessing skills)
- `skills/shot-director` & `skills/still-to-film` (cinematic shot planning, 9:16 vertical blocking, sealed camera specs, sequence review)
- `skills/rea-video` (video production guidance)
- `skills/watch` (frame-by-frame video inspection via `skills/watch/scripts/watch.py`)
- `skills/webapp-testing` (automated headless Chromium/Playwright runtime & DOM/WebGL QA)

### Mandatory Production Steps for Every Short (`1080×1920 @ 30 fps`)
1. **Plan Shots Like a Director (`skills/shot-director`):**
   - Build a scene-by-scene shot list before rendering: `Beat / Purpose`, `Size · Angle · Lens`, `3D Geography & Scale Reference`, `Camera Framing / Sealed Move`, `Holds`, and `Cut Cue`.
   - Frame strictly for vertical `9:16` (`1080×1920`): Frame 0 is the poster; keep top title zone (`y: 110–270`) and lower-third caption/trigger safe zones (`y: 1390–1780`) completely unobstructed.
   - Use clean editorial cuts across varied 3D camera angles (low-angle hero wide, multi-character ensemble, overhead 90° top-down, POV macro insert, shallow-DOF dramatic close-up) with physically grounded parallax—NEVER fake 2D `zoompan` or unmotivated wobble.
2. **Render Real 3D Environments + 2D Rim-Lit Stickman Characters (`skills/threejs-*` + `renderer/three_scene.html`):**
   - Render real **Three.js WebGL 3D environments** (perspective camera, exponential fog, 3-point + rim directional/point lighting, ACES Filmic tone mapping, PBR metallic/roughness hero 3D props, grounded reflective floors, volumetric light shafts, particle fields) strictly rotating across our **10 Designer Dark-Theme palettes (`T01`–`T10`, zero flat `#000000` voids)** or distinct per-video worlds.
   - Composite crisp **2D full-body rim-lit Stickadox stickman/silhouette characters** (proportional head, neck, shoulders, distinct outfits, articulated arms/hands, expressive eyes/mouths, contact shadows—NEVER disembodied floating heads or armless capsules) plus borderless Canvas kinetic captions (`32px` word gap, zero merged words, zero caption box) cleanly over the WebGL 3D stage.
3. **Mandatory Frame-by-Frame Visual QA (`skills/watch` + `skills/webapp-testing`):**
   - Verify zero JS/WebGL console errors and clean Canvas/WebGL initialization via headless browser checks (`skills/webapp-testing`).
   - Run `python3 skills/watch/scripts/watch.py "<rendered.mp4>" --engine local --no-whisper --detail balanced --resolution 768` and visually inspect EVERY extracted frame before saving or committing.
   - Fix any broken geometry, black frames, overlapping labels/characters, merged captions, or repetitive shots BEFORE approving the `.mp4`.

---

## 4. Locked Audio, File Cap & Scheduling Guardrails (100% UNCHANGED)

- **Voiceover & Cinema Audio:** Natural `en-US-AndrewNeural` (`+4%` to `+8%`, `+0Hz`, `silenceremove >150ms`, `25s` timeout) + beat-synced custom `sfx_cues` + `-23 dB` sidechain-ducked `dark_cinema_bgm.wav` + **`-14 LUFS`** broadcast master + `< 50ms` seamless loop tail.
- **Strict File Cap & Encoding:** `1080×1920`, `30 fps`, **`-c:v libx264 -preset slow -pix_fmt yuv420p`** (CRF 21 / 2-pass slow clamp) + `AAC 96k / 48 kHz`, strictly **`< 4.5 MB`** target (**`4.6 MB` hard ceiling**) per `.mp4`, verified via `scripts/verify.py` (`ffprobe`) and `upload_drip.validate_queue()`.
- **Protected Files & Queue Rules (DO NOT BREAK):**
  - **NEVER modify** `.github/workflows/`, `weekly-batch/analytics_optimizer.py`, or any `"uploaded": true` entry in `weekly-batch/queue.json`.
  - Output path remains **`weekly-batch/videos/`**, `publish_at` dates remain strictly consecutive (`YYYY-MM-DDT11:30:00Z`, zero gaps/duplicates), validated via `upload_drip.validate_queue()`, and pushed to `origin main` in `factech242-ai/daily-youtube`.
