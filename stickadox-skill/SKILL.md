---
name: faceless-shorts
description: "Studio-grade automated FACTECK YouTube Shorts pipeline matching Rick's Clips 1:1 visual parity (styles/ricks_clips.md) using our 5 installed skills (skills/threejs-* + skills/shot-director + skills/rea-video + skills/watch + skills/webapp-testing). Strictly real-world Facts & Tech across 3 rotating pillars (journey, quick_facts, tech_explainer) — NEVER weird or sci-fi What If hypotheticals. Permanently retires all legacy 2D widget-switcher rules, flat boxed slides, and unlit void backgrounds. Renders full-color, fully-dressed Three.js 3D architectural sets with expressive white-faced bold-ink-outlined 2D cartoon stickman characters placed physically INSIDE the 3D scene (grounded contact shadows, real 3D furniture occlusion, warm-vs-cool lighting, in-world 3D screens/props, 2.0-3.5s Shot-Director cuts, clean 1-3 word bold white/black-outlined captions, zero chrome clutter), verified side-by-side against refs/ricks_clips/frames/ with watch + webapp-testing. Keeps 100% unchanged: .github/workflows/, Zero-Auth yt-dlp Channel Optimizer (weekly-batch/analytics_optimizer.py + performance_rules.json), weekly-batch/videos/ output path, consecutive publish_at queue.json scheduling + validate_queue(), natural human neural voiceover (+6% to +8%, +0Hz, <50ms seamless-loop tail) + layered SFX (-14 LUFS), and strict <4.5 MB H.264/AAC cap (libx264 -preset slow -pix_fmt yuv420p, hard ceiling 4.6 MB)."
---

# FACTECK Faceless Shorts Engine (v11.0 — Rick's Clips 1:1 Parity: 3D Sets + Embedded 2D Cartoon Stickmen)

Build monetization-ready, studio-grade vertical Shorts (`1080×1920`, `30 fps`, `libx264 -preset slow -pix_fmt yuv420p`, strictly **`< 4.5 MB`** target / `4.6 MB` hard ceiling) for **FACTECK** following the exact reverse-engineered visual blueprint in **[`styles/ricks_clips.md`](../styles/ricks_clips.md)** and verified against `refs/ricks_clips/frames/`.

> **#1 RULE (1:1 VISUAL PARITY):** Every generated video MUST match the 3D environment depth, rich color & warm-vs-cool atmospheric lighting, white-faced bold-ink 2D cartoon stickman characters embedded physically inside 3D space, dynamic 2.0–3.5s camera cuts, and clean caption style of **Rick's Clips** (`styles/ricks_clips.md`). All legacy 2D widget-switcher rules, flat boxed slides, neon-void silhouettes, and repetitive chrome banners are **permanently retired**.

---

## 1. Zero-Auth Public Channel Optimizer (100% UNCHANGED — MANDATORY Before Every New Batch)

Runs automatically every **Sunday at 12:00 UTC** via `.github/workflows/weekly-analytics.yml` using **`yt-dlp` on `https://www.youtube.com/@facteck-o8p/shorts`** with **ZERO Google Cloud Console, ZERO OAuth tokens, ZERO API keys, and ZERO GitHub Secrets**. Read **`weekly-batch/performance_rules.json`** before every new batch:

- **50% Proven Winners & Spin-Offs** (`winning_patterns` + `spinoff_queue` from `>= 2.0×` median view winners)
- **30% Standard Rotation** (balanced coverage across `journey`, `quick_facts`, `tech_explainer` + varied sets/lighting/camera angles so consecutive Shorts never look identical)
- **20% Wild-Card Experiments** (fresh hooks, angles, and framing beats)
- Never reuse templates/hooks listed in `flagged_for_retirement` (3 consecutive bottom-20% finishes).

---

## 2. Retention & Seamless-Loop Script Structure (100% LOCKED)

- **100% Real-World Verified Facts & Tech** across 3 rotating pillars (`journey`, `quick_facts`, `tech_explainer`) — **ZERO weird or sci-fi "What If" hypotheticals**.
- **0–2s Shock Hook:** Open immediately on Frame 0 (poster-worthy 3D frame) with a shocking outcome, paradox, or concrete number — NEVER slow background intros (*"In 1996..."*, *"Have you ever wondered..."*).
- **12–18s Midpoint Re-Hook:** Sharp tension pivot (`is_rehook: true`) synced with a dramatic camera cut/close-up and a crisp **`sub_drop` SFX** hit.
- **True Seamless Loop (`< 50ms` Tail):** Closing line bridges grammatically straight back into Sentence 1 (`scripts/tts.py` trims final trailing silence to `30ms`, `scripts/sfx.py` uses `40ms` loop-ready BGM edges).

---

## 3. Studio Rendering Pipeline (`threejs-skills` + `shot-director` + `styles/ricks_clips.md`)

Installed project skills live in **`skills/`** (`threejs-*`, `shot-director`, `still-to-film`, `rea-video`, `watch`, `webapp-testing`).

1. **Per-Video Custom 3D/2D Scene Module:**
   - Build a dedicated Three.js scene module for every Short rendering **complete, brightly legible, fully-dressed 3D architectural sets** (real walls, textured floors via `CanvasTexture`, ceilings/skies, desks, machinery, in-world telemetry screens/signs, and warm-vs-cool 3-point lighting with `ACESFilmicToneMapping`).
   - Rotate environments, lighting moods, and camera angles across consecutive videos so no two Shorts look identical.
2. **2D Cartoon Stickman Characters Inside 3D Space:**
   - Render expressive characters following `styles/ricks_clips.md` (**large pure-white round heads `#FFFFFF` with subtle rim shading, bold `#111318` ink outlines, vibrant story-specific outfits with buttons/ties/badges/hats/headsets, thin solid-black stick arms & legs, expressive faces/sweat drops**) onto high-res transparent `CanvasTexture` planes placed **physically at `(x, y, z)` coordinates INSIDE the Three.js 3D scene** — grounded with floor shadow discs and naturally occluded behind 3D desks, tables, and props.
3. **Shot-Director Camera Grammar & Clean Captions:**
   - Cut every **2.0–3.5s** across wide establishing 3D sets, over-desk/seated ensembles, tight expressive character close-ups, 3D cutaway/prop hero inserts, and first-person POV stick-hand inserts (e.g., holding a detailed 3D phone/screen).
   - **Zero chrome clutter** (no permanent top title banners, no boxed frames, no progress bars). Render crisp **1–3 word bold white `#FFFFFF` sentence-case captions with thick solid black outlines** centered at `y ≈ 68%` (`y = 1320–1360` on `1080×1920`).

---

## 4. Mandatory Quality-Parity QA Gate (`watch` + `webapp-testing`)

NEVER approve or commit any rendered `.mp4` until BOTH checks pass:
1. **`webapp-testing` Runtime Preflight:** Zero JS `pageerror`, zero `console.error`, active `WebGL2` context, non-black Frame 0.
2. **`watch` Side-by-Side Parity Audit:** Run `python3 skills/watch/scripts/watch.py "<video.mp4>" --engine local --no-whisper --detail balanced --resolution 768` and visually inspect extracted frames side-by-side against `refs/ricks_clips/frames/` across all 5 criteria:
   - **(1) 3D depth & warm-vs-cool lighting**
   - **(2) Character grounding, white-face/ink design & acting**
   - **(3) Shot-Director camera framing & variety**
   - **(4) Literal story accuracy & in-world props/screens**
   - **(5) Clean non-overlapping 1–3 word captions**
   - If any check falls short, diagnose, fix the scene/lighting code, and re-render (up to 3 iterations) before saving.

---

## 5. Locked Audio, Encoding & GitHub Automation Guardrails (100% UNCHANGED)

- **Audio:** Natural `en-US-AndrewNeural` (`+6%` to `+8%`, `+0Hz`, `silenceremove >150ms`, `25s` timeout, `< 50ms` final loop tail) + frame-accurate layered SFX + subtle ducked music bed mastered to **`-14 LUFS`**.
- **Video & Size Cap:** `1080×1920 @ 30 fps`, **`-c:v libx264 -preset slow -pix_fmt yuv420p`** (CRF 21 / automatic 2-pass slow clamp) + `AAC 96k / 48 kHz`, strictly **`< 4.5 MB`** target (**`4.6 MB` hard ceiling**), verified via `scripts/verify.py` and `upload_drip.validate_queue()`.
- **Protected Automation (DO NOT MODIFY):**
  - NEVER touch `.github/workflows/`, `weekly-batch/analytics_optimizer.py`, or any `"uploaded": true` entries in `weekly-batch/queue.json`.
  - Output path remains `weekly-batch/videos/`, strictly consecutive `publish_at` (`YYYY-MM-DDT11:30:00Z`), pushed to `origin main` in `factech242-ai/daily-youtube`.
