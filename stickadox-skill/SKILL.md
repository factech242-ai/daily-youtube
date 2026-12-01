---
name: faceless-shorts
description: Make monetization-ready, Stickadox-grade FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Permanently kills the generic 8-widget slideshow renderer and 3-box chrome skeleton (Top Header Box + Center Bordered Frame + Bottom Caption Box). Every single 28-38s Short MUST have its own dedicated per-video custom scene module (weekly-batch/scenes/<video_slug>.js) rendering full-bleed 1080x1920 edge-to-edge artwork that draws the LITERAL physical subjects and environments from the narration (rockets, cars, asphalt cutaways, traffic lights, cyclists, microchips, cables) with ZERO widget recycling across videos. Combines 10 rotating Designer Dark-Theme color worlds (T01-T10, zero flat #000000 voids), borderless floating kinetic captions (crisp dark stroke + shadow, active word lit in palette accent), rim-lit expressive Stickadox characters inside the physical scenes, 100% rock-solid static camera (ZERO zoom/pan/zoompan/wobble), natural human voiceover (en-US-AndrewNeural at +4% to +8%, +0Hz, silenceremove >150ms, 25s timeout), 10 beat-synced cinema micro-SFX + -23 dB ducked dark cinema pulse (-14 LUFS broadcast master), strict <3.8 MB H.264/AAC compression, and gap-free 8/day scheduling in weekly-batch/queue.json.
---

# FACTECK Faceless Shorts Engine (v8.0 — Full-Bleed Per-Video Custom Scene Architecture)

Build monetization-ready, Stickadox-grade vertical Shorts (`1080×1920`, `30 fps`, `28–38s`, strictly `< 3.8 MB` each) for **FACTECK** using **dedicated per-video full-bleed custom scene modules** (`weekly-batch/scenes/<video_slug>.js`) — with the legacy generic 8-widget slideshow renderer and 3-box skeleton **permanently deleted and blocked in code**.

---

## 1. Content & Topic Rules (Real-World Facts & Tech ONLY)

### Strictly Banned Topics (NEVER Generate)
- **ZERO weird, abstract, or sci-fi "What If" hypotheticals.** Every script must be **100% real-world, verified Facts & Tech**.

### Approved 3 Rotating FACTECK Pillars (Rotate Evenly — Zero Back-to-Back Pillar Repeats)
1. **Pillar A — Tech & Company Journeys (`journey`):** Fast-paced 30–38s origin stories, disasters, pivots, and rivalries (*Ariane 5 \$370M overflow, Knight Capital \$440M in 45 min, NVIDIA from Denny's to \$3T, TSMC 90% chips, Netflix vs Blockbuster*).
2. **Pillar B — Rapid-Fire Quick Facts (`quick_facts`):** Ultra-snappy numbered countdowns with distinct custom illustrated physical scenes per fact.
3. **Pillar C — How Real Tech & Hidden Systems Work (`tech_explainer`):** Crystal-clear visual explainers of hidden engineering (*Traffic Light Magnetic Loops, Undersea Internet Cables, GPS, Noise-Canceling Headphones, Microchips from Sand, Face ID*).

### Deep Pre-Production Topic Research (MANDATORY Before Writing Any Script)
- Before generating any Short, run `scripts/topic_research.py`: hunt for hidden twists & verified numbers/dates/names, score 3–5 candidate angles, verify **zero overlap** with `weekly-batch/queue.json`, and store `research_brief` inside the script JSON.

---

## 2. Non-Negotiable Architecture Rules (FACTECK v8.0 — PERMANENTLY LOCKED)

### 1. Generic Widget Switcher & 3-Box Skeleton PERMANENTLY KILLED
- **DELETED & BLOCKED IN CODE:** `renderer/cinema_fx.js` (the fixed pool of generic `speedometer_gauge`, `8-dot POV button`, `REC crossing X-graph`, `neural_circuit_net`, `world_radar_map`, `phone_notification_ui` widgets) is **permanently deleted**. NEVER substitute an unrelated widget for a real subject (e.g., never draw a neural net for a magnetic field, or a world map for an asphalt road).
- **NO 3-Box Skeleton:** Permanently removed the `Top Header Chrome Box` (`FACTECK REPORT 01 / PART 01/08`), the `Center Bordered Widget Frame`, and the `Rectangular Caption Box`.
- **Full-Bleed `1080×1920` Edge-to-Edge Canvas:** Every scene fills the entire `1080×1920` frame edge-to-edge with atmospheric dark lighting, sky/ground/architecture depth, and clean borderless floating headlines when needed.
- **Borderless Floating Kinetic Captions:** Bold uppercase display text (`64px`, `paint-order: stroke fill`, thick dark outline + layered drop-shadow, active spoken word glowing in the palette's accent color) floating cleanly over a subtle bottom readability gradient — **ZERO rectangular box around captions**.

### 2. Mandatory Per-Video Custom Scene Modules (`weekly-batch/scenes/<video_slug>.js`)
- `scripts/render.mjs` and `renderer/scene.html` **HARD-REQUIRE** a dedicated `"scene_module": "weekly-batch/scenes/<video_slug>.js"` in every script JSON and **refuse to render** without one.
- Every custom scene module draws the **LITERAL physical subjects and environments** described in the narration:
  - *Traffic Light Magnetic Loops* → Moody night street intersection with real glowing RED/GREEN traffic lights, top-down saw-cut asphalt rectangle revealing coiled copper wire, asphalt/gravel cutaway with arching magnetic flux lines, a real car rolling over the loop with swirling eddy currents inside its steel chassis, a roadside NEMA steel controller cabinet pulsing a signal up the pole, and a rim-lit cyclist on a carbon-fiber road bike stuck waiting at a red light.
  - *Ariane 5 Overflow* → Towering rocket on launchpad with exhaust smoke, flight computer screen overflowing `32,767`, rocket tilting sideways mid-air, dramatic mid-air breakup and falling debris.
- **Zero Widget Recycling Across Consecutive Videos:** Never copy-paste visual scenes, diagrams, or UI screens from one video into the next.

### 3. Locked Core Studio Standards (Keep Everything That Works Great)
- **100% Rock-Solid Static Camera:** ZERO full-frame zoom, ZERO FFmpeg `zoompan`, ZERO panning, ZERO sine-wave wobble (`#stage { transform: none !important; }`). Motion lives strictly on smooth float-coordinate scene elements (cars driving, wheels spinning, magnetic waves pulsing, traffic lights flipping).
- **Rim-Lit Expressive Stickadox Characters Inside the World:** Shared `window.FACTECK_HELPERS.drawRimHead(...)` puts rim-lit expressive faces & styled outfits (helmets, hoodies, backpacks, glasses, hats, animated eyes/mouths/sweat drops) directly inside the real scene (driver inside a car, cyclist on a bike, engineers at a site).
- **10 Rotating Designer Dark-Theme Palettes (`T01`–`T10`):** Zero flat `#000000` voids; strict 10-day round-robin rotation (`weekly-batch/style_state.json`, automatic 45-day seasonal refresh).
- **Natural Voiceover & Cinema Audio (`scripts/tts.py`, `scripts/sfx.py`):** `en-US-AndrewNeural` (`+4%` to `+8%`, `+0Hz`, `silenceremove >150ms`, `25s` WebSocket timeout) + frame-accurate custom `sfx_cues` across all 10 micro-SFX WAVs + `-23 dB` sidechain-ducked `dark_cinema_bgm.wav` + **`-14 LUFS`** broadcast master.
- **Strict `< 3.8 MB` Cap:** `1080×1920`, `30 fps`, `libx264` (`-crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`) + `aac 96k 48 kHz` + `-movflags +faststart`. Every `.mp4` must pass `scripts/verify.py`.

---

## 3. Commands & Workflow
- Render a custom-scene Short: `node scripts/render.mjs <script.json> <output.mp4> --workers 2 --rate +8% --contact-sheet <qa.jpg>`
- Verify strict compliance: `python3 scripts/verify.py <output.mp4>`
- Daily 8/day drip (`weekly-batch/upload_drip.py`): `BATCH_SIZE = 8`, `time.sleep(240)`, chronological `uploaded: false`, `now_utc + 2h` buffer, `"privacy_status": "private"`, strict `validate_queue()`.
