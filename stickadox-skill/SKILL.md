---
name: faceless-shorts
description: Make monetization-ready, Stickadox-grade FACTECK YouTube Shorts / TikToks / Reels strictly focused on real-world Facts & Tech across 3 rotating pillars — Tech & Company Journeys (journey), Rapid-Fire Quick Facts (quick_facts), and How Real Tech & Hidden Systems Work (tech_explainer) — NEVER weird or sci-fi "What If" hypotheticals. Permanently kills the generic 8-widget slideshow renderer, 3-box chrome skeleton, disembodied floating heads, and armless capsules. Every Short MUST have its own dedicated per-video custom scene module (weekly-batch/scenes/<video_slug>.js) rendering full-bleed 1080x1920 layered vector art with grounded scenery, full-body rim-lit Stickadox silhouettes (proportional head, neck, shoulders, torso, arms, hands, legs, distinct outfits), 10 strictly rotating Designer Dark-Theme palettes (T01-T10, varied title styling, zero flat #000000 voids), borderless floating kinetic captions with generous word spacing, 100% rock-solid static camera, natural human voiceover (+4% to +8%, +0Hz, silenceremove >150ms, 25s timeout), 10 beat-synced cinema micro-SFX + -23 dB ducked dark cinema pulse (-14 LUFS), strict <3.8 MB H.264/AAC cap, gap-free 8/day scheduling in weekly-batch/queue.json, and a Self-Optimizing Analytics Feedback Engine (weekly-batch/analytics_optimizer.py + performance_rules.json: 50% proven winners/spin-offs, 30% standard rotation, 20% wild-card experiments).
---

# FACTECK Faceless Shorts Engine (v9.0 — Stickadox Studio Art + Self-Optimizing Analytics Engine)

Build monetization-ready, Stickadox-grade vertical Shorts (`1080×1920`, `30 fps`, `28–44s`, strictly `< 3.8 MB` each) for **FACTECK** using **dedicated per-video full-bleed custom scene modules** (`weekly-batch/scenes/<video_slug>.js`) backed by **layered studio vector art**, **full-body rim-lit characters**, **10 rotating Designer Dark-Theme palettes**, and an automatic **Self-Optimizing Analytics Feedback Engine**.

---

## 1. Zero-Auth Public Channel Optimizer (MANDATORY Before Every New Batch)

Runs automatically every **Sunday at 12:00 UTC** via `.github/workflows/weekly-analytics.yml` using **`yt-dlp` on `https://www.youtube.com/@facteck-o8p/shorts`** with **ZERO Google Cloud Console, ZERO OAuth tokens, ZERO API keys, and ZERO GitHub Secrets**. Before generating ANY new batch of Shorts, run `python3 weekly-batch/analytics_optimizer.py` (or read the latest committed **`weekly-batch/performance_rules.json`**):

1. **50% / 30% / 20% Batch Allocation Law (PERMANENTLY LOCKED):**
   - **50% Proven Winners & Spin-Offs:** Allocate half of every new batch to the top-weighted pillar, template, hook structure, runtime band (`22-30s` vs `31-44s`), and high-priority sequel ideas in `performance_rules.json -> spinoff_queue` (auto-generated whenever a Short beats channel median views by `>= 2.0×`).
   - **30% Standard Rotation:** Maintain balanced coverage across all 3 real-world FACTECK pillars and active `T01`–`T10` dark palettes (zero template repeats within 10 consecutive scheduled days).
   - **20% Wild-Card Experiments:** Reserve 20% of slots to test fresh hook structures, visual framing twists, and emerging real-world tech angles to discover the next viral breakout format.
2. **Composite Viral Score (`weekly-batch/analytics_optimizer.py`):**
   - Fetches the latest 50 published Shorts' public metadata (`id`, `title`, `view_count`, `like_count`, `comment_count`, `upload_date`) via `yt-dlp --skip-download --dump-json`.
   - Matches each published Short (**at least 5 days old**) back to `weekly-batch/queue.json` (by ID or normalized title) to resolve `pillar`, `template_id`, `hook_style`, and `runtime_band`.
   - Scores every mature Short on **Reach** (`view_count` vs channel median, 50%) + **Engagement** (`like_count / view_count` 30% + `comment_count / view_count` 20%).
   - Boosts weights for top 20% winners (`winning_patterns`), logs bottom 20% (`banned_patterns`), **flags any template or hook that lands in the bottom 20% three times in a row** into `flagged_for_retirement`, and auto-adds 2–3 sequel/spin-off ideas for any Short beating channel median views by `2×+`.

---

## 2. Content, Topic & Viral Retention / Seamless-Loop Engine (MANDATORY)
- **ZERO weird, abstract, or sci-fi "What If" hypotheticals.** Every script must be **100% real-world, verified Facts & Tech**.
- **3 Rotating Pillars:** Tech & Company Journeys (`journey`), Rapid-Fire Quick Facts (`quick_facts`), How Real Tech & Hidden Systems Work (`tech_explainer`).
- **Deep Pre-Production Topic Research (`scripts/topic_research.py`):** Score 3–5 candidate angles, verify dates/dollar figures/names, ensure **zero overlap** with `weekly-batch/queue.json`, and log `research_brief` + `hook_structure` + `runtime_band`.
- **Viral Retention & Seamless-Loop Architecture (PERMANENTLY LOCKED):**
  1. **2-Second Shock Hook (Ban Slow Intros):** NEVER start with dates, definitions, or slow context (*"In 1996..."*, *"Have you ever wondered..."*, *"Here's a wild fact..."*). Sentence 1 MUST hit within 2 seconds with a shocking outcome, massive dollar figure, or paradox paired with the most dramatic visual frame.
  2. **Mid-Video Re-Hook (`12–18s` Mark / Scene 4):** Include a deliberate tension pivot halfway through (*"But here's the crazy part..."*, *"Until one engineer noticed..."*) flagged `is_rehook: true` and synced with a crisp **`sub_drop` SFX** (`scripts/sfx.py`) + clean visual shift to reset attention.
  3. **True Seamless Loop (Audio + Visual `< 50ms` Tail):** Write the final line so it grammatically flows straight back into Sentence 1 with zero break (e.g., *"...and that's how"* → *"...one line of code blew up a $370M rocket."*). `scripts/tts.py` strips ALL trailing silence off the final scene (`areverse,silenceremove`) leaving only a `30ms` (`< 50ms`) micro-tail, and `scripts/sfx.py` uses `40ms` loop-ready BGM edges so looping back to `0:00` feels completely invisible.
  4. **Built-In Comment Trigger:** Every Short includes a punchy debate/engagement prompt (`comment_trigger` rendered cleanly above captions on the final scene in `renderer/scene.html`) to drive comments while the video loops.

---

## 3. Non-Negotiable Visual & Studio Art Rules (FACTECK v9.0 — PERMANENTLY LOCKED)

1. **Ban Disembodied Floating Heads & Armless Capsules:**
   - Every character MUST use full-body Stickadox silhouettes (`helpers.drawStickadoxActor`): proportional head, neck, sloped shoulders, tailored outfit torso (`hoodie`, `lab_coat`, `suit`, `cleanroom_suit`), articulated elbows/arms, expressive hands/gestures, grounded legs/shoes, floor contact shadow, and crisp directional **rim-light edge**.
2. **Layered Studio Shading, Grounded Scenery & Literal Physical Subjects:**
   - Permanently deleted the legacy generic 8-widget pool (`cinema_fx.js`) and 3-box skeleton (`Top Header Box + Center Bordered Widget Frame + Bottom Caption Box`).
   - Every Short MUST have its own dedicated `weekly-batch/scenes/<video_slug>.js` module (`render.mjs` refuses to render without it) drawing **full-bleed `1080×1920` edge-to-edge worlds** with soft gradients, specular highlights, glowing reflections, contact shadows, and grounded environments (`renderer/studio_art.js` + bespoke per-video canvases).
3. **Strict 10 Dark-Theme Palette Diversity (`T01`–`T10`, ZERO Flat `#000000` Voids):**
   - Never default consecutive videos to the same dark-navy + orange look. Rotate strictly across all 10 designer dark worlds (`T01` Obsidian/Gold, `T02` Forest Slate/Amber, `T03` Blueprint Navy/Cyan, `T04` Charcoal/Crimson, `T05` Espresso/Copper, `T06` Graphite/Cobalt, `T07` Carbon/Teal, `T08` Gunmetal Noir/Ivory, `T09` Indigo/Mint, `T10` Plum/Peach), each with its own **distinct borderless top title styling** (`drawFloatingHeadline`) and automatic 45-day seasonal evolution (`weekly-batch/style_state.json`).
4. **Zero Overlap & Crisp Borderless Floating Kinetic Captions:**
   - Captions render directly on Canvas with generous `32px` word spacing (`drawCanvasCaptions` — ZERO merged words like `"ONE-MILLIMETERHOLES"`), thick dark stroke + drop shadow, and active spoken word lit in the palette's accent color — **ZERO rectangular caption box**.
   - Characters, props, steam/effects, and floating titles NEVER overlap.
5. **100% Rock-Solid Static Camera, Natural Voiceover, Cinema Audio & `< 3.8 MB` Cap:**
   - ZERO full-frame zoom, ZERO `zoompan`, ZERO camera wobble.
   - Natural `en-US-AndrewNeural` (`+4%` to `+8%`, `+0Hz`, `silenceremove >150ms`, `25s` timeout) + beat-synced custom `sfx_cues` + `-23 dB` sidechain-ducked `dark_cinema_bgm.wav` + **`-14 LUFS`** broadcast master.
   - `1080×1920`, `30 fps`, `H.264 (yuv420p)` + `AAC 96k / 48 kHz`, strictly **`< 3.8 MB`** per `.mp4`, verified by `scripts/verify.py`.

---

## 4. Pipeline Commands (`factech242-ai/daily-youtube`)
- Run analytics optimizer: `python3 weekly-batch/analytics_optimizer.py` (self-test: `--self-test`)
- Render custom-scene Short: `node scripts/render.mjs <script.json> <output.mp4> --workers 2 --rate +8% --contact-sheet <qa.jpg>`
- Verify MP4 compliance: `python3 scripts/verify.py <output.mp4>`
- Daily 8/day drip (`weekly-batch/upload_drip.py`): `BATCH_SIZE = 8`, `time.sleep(240)`, chronological `uploaded: false`, `now_utc + 2h` buffer, `"privacy_status": "private"`, strict `validate_queue()`.
