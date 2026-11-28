# FACTECK Stickadox — Modular Visual DNA Style Guide (`stickadox`)

Cohesive, high-contrast **FACTECK Stickadox** motion-graphics identity engineered so every Short is unmistakably part of the same channel (sculptural stickman character, bold word-highlighted captions, snappy 28–38s pacing) while **never repeating the exact same scenario or visual combination across a 28-video batch**.

Every frame renders via **HTML5 Canvas + inline SVG + CSS Glow** in **Headless Chromium (Puppeteer)** piped directly into **FFmpeg** (`1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p`, `aac -b:a 128k`, `-movflags +faststart`, `~4–7 MB`).

---

## 1. Modular Visual DNA System (4 Independent Layers = 240+ Unique Looks)

Every video logs its **`visual_signature`** (`"<environment> + <palette> + <hud_style>"`) in `weekly-batch/queue.json`. Across any 28-video batch: **zero duplicate signatures** and **zero back-to-back repeated environments or palettes**.

### Layer A — 8 Rotating Environments (`environment`)
| Key | Look & Atmosphere |
|---|---|
| `dark_neon_grid` | Midnight-blue radial gradient (`#0A0E1A`→`#141C33`), neon perspective floor grid, sweeping spotlights, bokeh dust |
| `offwhite_studio` | Clean architectural off-white studio (`#FFFFFF`→`#CBD5E1`), dark ink stickman with accent rim, high-contrast frosted dark caption pill |
| `blueprint_lab` | Deep engineering navy (`#041124`→`#103460`), fine + major technical gridlines, corner registration crosshairs |
| `noir_spotlight` | Warm dark tungsten noir stage (`#231B15`→`#060504`), dramatic overhead spotlight cone, glossy stage floor reflection |
| `isometric_room` | Minimalist 3D geometric studio corner with twin angled walls, glowing center light strip, isometric floor tiles |
| `split_vs_arena` | High-contrast diagonal split-screen arena with electric glowing divider beam |
| `matrix_data_void` | Deep cyber void (`#03080B`→`#0B1D22`) with gently falling vertical telemetry/binary data streams & scanlines |
| `halftone_editorial` | Bold graphic-editorial backdrop (`#15162C`→`#1D1A3B`), Ben-Day halftone dot matrices, diagonal graphic band & framed border |

### Layer B — 6 Rotating Accent Color Palettes (`palette`)
- `cyan_blue` (`#38BDF8` / `#0EA5E9`)
- `crimson_coral` (`#FF5A5F` / `#F43F5E`)
- `emerald_mint` (`#10B981` / `#14F1D9`)
- `amber_gold` (`#FBBF24` / `#F59E0B`)
- `violet_magenta` (`#C084FC` / `#EC4899`)
- `monochrome` (`#F8FAFC` / `#FFFFFF` high-contrast stark editorial; paired only with dark stages)

### Layer C — 5 Dynamic Camera & Framing Styles (`scene.framing`)
**Never hold the same framing for two consecutive scenes:**
- `wide_establishing` — Full-body wide composition showing full stage architecture (`scale 0.90`)
- `side_ots` — Dynamic 3/4 over-the-shoulder foreground/midground split with `-1.6°` tilt (`scale 1.20`)
- `closeup_reaction` — Punchy reaction close-up spotlighting eyes & eyebrows (`scale 1.32`, safely above captions)
- `topdown_iso` — Elevated isometric angle with concentric elliptical stage rings under feet
- `dolly_zoom` — Dramatic smooth push-in zoom (`0.90 → 1.14`) locking onto the beat climax

### Layer D — 5 Rotating HUD & Graphic Overlays (`hud_style`)
- `stat_counter` — Hero rolling tabular-nums counter + sleek compact metric chips
- `progress_gauge` — 12-segment glowing meter bar + animated percentage readout
- `holo_card` — Glassmorphic corner-bracketed dual-metric holographic card
- `split_badge` — High-contrast left-vs-right comparison cards with glowing `VS` emblem
- `kinetic_callout` — Floating kinetic callout banner with animated dashed SVG pointer arrow aimed at the prop

---

## 2. Story-Matched Custom Props & Character Rig

- **Cohesive Stickman Brand:** Sculptural dark-obsidian circular head (`r=78`), bold neon/ink rim outline, expressive blinking white eyes & dynamic floating eyebrows, smooth breathing & arm gesture sway.
- **Poses (`scene.pose`):** `idle_think` · `explain` · `point_up` · `shock` · `levitate` · `overwhelmed` · `confident` · `hold_prop` · `walk_forward` · `closeup_dramatic`
- **Emotions (`scene.emotion`):** `curious` · `thinking` · `focused` · `intense` · `confident` · `smirk` · `shocked` · `awe` · `overwhelmed` · `transcend` · `twist`
- **24 Story-Matched Custom Props (`scene.prop`):**
  - *Time / Aging / Dates:* `clock`, `hourglass`, `calendar`
  - *Money / Wealth / Markets:* `vault`, `coin_stack`, `bar_chart`, `crown`
  - *Psychology / Mind / Memory:* `brain`, `neural_web`, `maze`, `mirror_split`
  - *Secrets / Lies / Fear / Protection:* `lock_unlock`, `shield`, `mask`, `radar`, `eye_allseeing`, `warning`
  - *Science / Speed / Biology / Power:* `dna_helix`, `heart_pulse`, `lightning`, `magnet_gravity`, `galaxy_orb`, `equations`, `chess_king`

---

## 3. Safe Zones, Audio & Fast-Paced Retention

- **Vertical Safe Zones:** Progress bar (`y: 44`), Stage pill (`y: 82`), Rolling counter (`y: 170–360`), Modular HUD (`y: 374–565`), Stage (`y: 610–1390`), Word-highlighted captions (`y: 1480–1660`), Footer watermark (`y: 1785`).
- **Voiceover (`scripts/tts.py`):** `en-US-BrianMultilingualNeural` / `en-US-AndrewMultilingualNeural`, `--rate=+18%`, `--pitch=-2Hz`, FFmpeg `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`, warmth EQ `equalizer=f=180:t=q:w=1:g=2`, and `loudnorm=I=-16:TP=-1.5:LRA=11`.
- **3-Layer Cinema Mix (`scripts/sfx.py`):** Voiceover `0 dB` + sidechain-ducked dark ambient synth BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.
- **Target Specs:** `28–38s`, `85–110 words`, `9–12 rapid scenes` (2.5–3.5s/cut), `libx264 -preset fast -crf 23 -pix_fmt yuv420p` + `aac 128k` (`~4–7 MB`).
