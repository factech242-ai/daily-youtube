# FACTECK v4.0 — Multi-Style Kinetic Visual Storytelling Style Guide

Monetization-ready vertical (`1080x1920`, `30fps`, **strictly `< 3.8 MB`**) visual system engineered for **real-world Facts & Tech** Shorts (`journey`, `quick_facts`, `tech_explainer`), rotating cleanly across **4 distinct visual art styles** with continuous motion, literal story-matched props, animated kinetic callouts, natural human creator voiceover, and ducked sound design.

---

## 1. 4 Rotating Visual Art Styles (`manifest.art_style`)

**Never use the same `art_style` on two consecutive videos** (`dark_neon` capped at ~25% of batch):

| Art Style Key | Aesthetic & Palette | BGM Bed |
|---|---|---|
| `editorial_daylight` | **Clean Editorial Daylight (Vox / Kurzgesagt-lite):** Crisp off-white/cream paper (`#F7F4EC`), shifting pastel geometric bands, matte ink-black (`#111827`) vector character, bold crimson/cobalt/amber/emerald flat shapes & solid drop-shadow callouts | `editorial_beat_bgm.wav` (`-24 dB` ducked) |
| `dark_neon` | **Dark Neon Tech (~25% max):** Deep midnight radial stage (`#091122` / `#12091E` / `#081814`), luminous neon rim character & glowing props | `dark_ambient_bgm.wav` (`-24 dB` ducked) |
| `blueprint_sketch` | **Blueprint / Technical Sketch:** Engineering navy (`#0B2545`) or chalkboard green (`#113327`), white drafting grid, dashed yellow/white schematic callouts | `editorial_beat_bgm.wav` (`-24 dB` ducked) |
| `color_pop` | **Bold Split-Color Pop:** Saturated full-screen color backdrops (deep teal, crimson, warm amber, cobalt, emerald, plum) that **snap-change color on every cut** | `editorial_beat_bgm.wav` (`-24 dB` ducked) |

---

## 2. Continuous Kinetic Motion (Zero Frozen Slideshow Frames)

- **Camera Rig (`scene.shot`):** Smooth Ken Burns zoom (`0.94 → 1.09`), pan sweep (`±42px`), gentle roll, plus a rhythmic `+0.022` micro punch-in whenever a new caption chunk hits! Shots alternate every cut (`wide_env`, `punch_in`, `low_angle`, `side_profile`, `split_screen`).
- **Active Character Rig (`scene.gesture`):** Continuous dual-harmonic arm gestures (`explain`, `point_prop`, `walk`, `celebrate`, `shock`, `hold_prop`, `kneel`), expressive talking head nods (`±5.5°`), blinking eyes, and torso weight sway on every single frame.
- **Live Animated Props & Counters:** Flying envelopes, slamming `"REJECTED"` stamp, live drawing crash/rocket charts (`p: 0→1`), pulsing Play buttons, ticking clocks, streaking laser light packets, and animated ticking number counters (`callout.count_to`).

---

## 3. 18 Literal Story-Matched Vector Props (`scene.prop`)

Zero generic icons — props depict the exact physical subject spoken by the narrator:
- **Business & Tech Journeys:** `rejected_check` · `blockbuster_store` · `red_dvd_envelope` · `cash_late_fees` · `couch_tv_play` · `falling_chart` · `rising_rocket_chart` · `dennys_booth` · `youtube_heart_video` · `noodle_to_phone` · `playing_card_console` · `split_vs_visual`
- **How Real Tech Works & Quick Facts:** `gpu_chip` · `undersea_cable` · `satellite_orbit` · `sound_waves_cancel` · `sand_to_silicon` · `server_rack`

---

## 4. Kinetic On-Screen Callouts, Natural Audio & `< 3.8 MB` Encoding

- **Kinetic Callouts (`scene.callout`):** `{ "big": "$800M/YR", "sub": "FROM LATE FEES" }` or ticking `{ "count_to": 9000, "sub": "STORES WORLDWIDE" }` popping on beat with `pop.wav` SFX.
- **Natural Voiceover (`scripts/tts.py`):** `en-US-AndrewNeural` (fallback `en-US-BrianNeural`), natural **`+6%`** rate (`+4%`–`+8%`), `+0Hz` pitch, FFmpeg `silenceremove` (`>150ms`), creator-mic compression (`acompressor`) + warmth/clarity EQ + `loudnorm -16 LUFS`.
- **Sound Design (`scripts/sfx.py`):** Subtle copyright-free beat at `-24 dB` sidechain-ducked under voice (`~-27 dB`) + crisp `whoosh` on scene cuts, `pop` on callouts/numbers, `bass_drop` on twists (`-13 dB`).
- **Strict File-Size Cap (`scripts/render.mjs` & `scripts/verify.py`):** `libx264 -preset fast -crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`, `aac -b:a 96k`, `-movflags +faststart`, auto `< 3.70 MB` clamp — **100% strictly `< 3.8 MB`**.
