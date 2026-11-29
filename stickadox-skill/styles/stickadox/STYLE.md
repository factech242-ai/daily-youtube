# FACTECK Stickadox v3.0 — Scene-by-Scene Visual Storytelling Style Guide (`stickadox`)

High-retention vertical (`1080x1920`, `30fps`) motion-graphics visual system where **every single scene cut (every 2.5–3.8 seconds)** changes the illustrated environment, lighting/color grade, camera angle, and physical prop interaction — permanently banning static single-background layouts, permanent top HUD boxes, and generic floating icons.

---

## 1. Core Visual Architecture (3-Layer Depth Per Scene)

Every scene renders on **HTML5 Canvas + inline SVG** in **Headless Chromium (Puppeteer)** piped directly into **FFmpeg** (`libx264 -preset fast -crf 26 -maxrate 680k -bufsize 1360k -pix_fmt yuv420p`, `aac -b:a 96k`, `-movflags +faststart`, **strictly `< 3.8 MB`** per Short for Make.com's 512 MB/month free transfer limit):

1. **Far Parallax Environment Layer (`scene.setting` + `scene.palette`):** Full-bleed illustrated room, street, vault, kitchen, gym, X-ray scanner, bedroom, bathroom, rooftop, or split-screen moving at `0.35x` camera parallax.
2. **Midground Interactive Actor + Prop Layer (`scene.action`):** Our signature sculptural dark-obsidian FACTECK stickman with luminous rim lighting and blinking expressive eyes **physically engaging with the environment** (lifting a bending steel barbell, touching a glowing red stove pan, gazing into a beveled mirror with independent reflection, lying twisted in bed beside a `03:14` clock, sprinting down a neon avenue, etc.).
3. **Foreground Atmosphere & Cut Transitions:** Volumetric light cones, animated rising smoke/steam, floating gym chalk, sparks, MRI scanlines, shallow vignette, and crisp `0.12s` accent cut-flashes synced to `whoosh`/`pop` SFX.

**HUD Discipline:** `show_hud` is **`false` on 80%+ of scenes**. Only **1–2 key numeric scenes per video** display a minimal compact stat callout (`hud_callout: { value, label }`), keeping the entire 9:16 screen devoted to visual storytelling.

---

## 2. 16 Full-Bleed Illustrated Environments (`scene.setting`)

Never hold the same environment on two consecutive scenes:

| Setting Key | Visual World & Architectural Storytelling |
|---|---|
| `gym_floor` | Industrial gym: brick wall, overhead tungsten cones, squat rack silhouette, weight plates, perspective rubber floor tiles |
| `kitchen_stove` | Moody kitchen: subway tile backsplash, range hood light wash, hanging utensils, granite counter, stainless stove with red knob |
| `xray_anatomy` | Medical radiograph lab: diagnostic teal grid, concentric MRI rings, registration crosshairs, glowing internal scan backlight |
| `bedroom_night` | Moonlit indigo bedroom: Venetian-blind window with glowing moon, angled moonlight shafts across wall, hardwood floor |
| `bathroom_mirror` | Cool mint ceramic tiled bathroom, glowing vanity sconce bulbs, beveled mirror frame, marble sink counter |
| `city_street` | Atmospheric twilight metropolis: towering lit skyscrapers, glowing streetlamps with bokeh halos, wet reflective crosswalk asphalt |
| `crowd_street` | Dense metropolitan avenue / plaza filled with animated commuter silhouettes isolating the illuminated hero stickman |
| `bank_vault` | Reinforced steel chamber with massive circular spoke vault door in background and marble floor |
| `office_desk` | Corner glass office with twilight window panels and sleek executive / trading desk foreground |
| `spotlight_stage` | High-contrast theatrical noir stage with dramatic volumetric overhead spotlight cone and glowing floor pool |
| `rooftop_edge` | Epic sunset coral-violet skyscraper rooftop overlooking glowing horizon sun and city skyline silhouettes |
| `cosmic_void` | Deep space nebula with glowing curved planetary horizon below for zero-gravity / cosmic beats |
| `clockwork_chamber` | Surreal bronze mechanical clock interior with giant dial ring, sweeping tick marks, and warm gear glow |
| `mind_labyrinth` | Receding Escher-style geometric perspective corridors for psychology, memory, and consciousness beats |
| `courtroom_spotlight` | Stark interrogation / boardroom spotlight with harsh overhead lamp cone and dark metal table |
| `split_comparison` | High-contrast 50/50 split-screen (Cool Cyan left vs Crimson Alert right) with central glowing divider beam & dual headers |
| `diner_booth` | Warm 1990s neon retro diner booth with red vinyl seats, glowing window neon strip, and tabletop (startup origin stories!) |
| `chip_cleanroom` | Futuristic semiconductor silicon fab cleanroom with glowing PCB traces and giant translucent silicon wafer disc |
| `server_datacenter` | Towering perspective AI GPU server racks with blinking status LEDs and glowing fiber-optic data aisle |
| `stock_skyrocket` | Dramatic market chart grid with colossal glowing exponential green growth curve surging across the backdrop |
| `subsea_ocean` | Deep ocean floor pierced by top sunlight shafts with glowing armored transoceanic fiber-optic cable snaking across seabed |

---

## 3. 11 Per-Scene Lighting & Color Grades (`scene.palette`)

Never repeat the same color grade on consecutive scenes:
- `warm_amber` · `crimson_alert` · `cool_cyan` · `medical_xray` · `emerald_neon` · `sunset_coral` · `violet_dream` · `noir_gold` · `mint_bathroom` · `midnight_indigo` · `clean_daylight`

---

## 4. 20 Interactive Character + Prop Action Rigs (`scene.action`)

Zero generic floating icons — the stickman directly interacts with physical objects (plus optional big animated `fact_number` badge `#1`..`#10` for `quick_facts` countdowns):
- `diner_sketch` — Two co-founders seated across a retro diner booth leaning over steaming coffee & a glowing sketched napkin blueprint
- `chip_hold` — Hero cradling a gleaming, pulsing GPU/microchip package with gold IC pins & custom `prop_label` (`GPU`, `3nm`, `AI`)
- `chart_climb` — Confident hero pointing up alongside a colossal animated glowing exponential growth arrow
- `server_inspect` — Hero standing inside a glowing AI datacenter aisle with live fiber data packets streaking past
- `lift_barbell` — Athletic wide stance pressing a heavy flexing steel barbell with stacked weight plates overhead
- `touch_hot_pan` — Side-profile reaching over kitchen counter to grip a glowing cherry-red sizzling skillet with rising smoke
- `hand_closeup` — Macro close-up of oversized forearm & hand hovering/touching glowing red coils with dense rising smoke plumes
- `xray_zoom` — Full-screen translucent skeletal/internal diagram with live sweeping scanline and pulsing hotspots
- `sleep_bed` — Stickman in bed beside glowing `03:14` digital nightstand clock
- `mirror_gaze` — Over-the-shoulder foreground silhouette staring into steamy beveled mirror while independent reflection reacts inside
- `split_dual` — Two contrasting stickmen side-by-side across the 50/50 split screen (e.g., `CPU` vs `GPU` or `1996` vs `2024`)
- `face_closeup` — Extreme cinematic close-up (`r=210` head + soft radial backlight aura) spotlighting intense eyes & brows
- `desk_work` — Seated leaning over glowing dual monitor terminal displaying live animated waveforms
- `hold_cash_vault` — Holding glowing gold/cash bar flanked by towering stacks of cash and gold inside vault
- `sprint_action` — Leaning side-profile high-speed sprint with pumping limbs and horizontal speed streaks
- `push_clock_gears` — Bracing both hands against a giant rotating bronze clockwork gear
- `float_zero_g` — Tilted weightless zero-gravity float surrounded by drifting objects
- `crowd_standout` — Illuminated hero isolated amidst animated silhouette commuters
- `collapse_kneel` — Dramatic low-angle kneeling/crisis beat (e.g., near-bankruptcy turning point)
- `walk_corridor` — Dynamic striding silhouette advancing through an environmental corridor, street, or rooftop

---

## 5. 8 Dynamic Non-Repeating Camera Shots (`scene.shot`)

Alternate shots on every single cut:
- `wide_env` — Wide establishing pan + subtle zoom showing full architecture
- `low_angle` — Dramatic `-1.35°` upward crane angle for heroic or ominous beats
- `side_profile` — Horizontal tracking pan (`-22px → +22px`) accentuating left-to-right interaction
- `closeup_object` — Tight macro push-in (`1.00 → 1.11`) on hand + interactive object
- `closeup_face` — Intimate slow push-in (`0.98 → 1.08`) locking onto expressive eyes
- `ots_mirror` — Over-the-shoulder depth framing (large foreground silhouette + sharp midground reflection)
- `xray_diagram` — Smooth diagnostic zoom (`0.97 → 1.06`) over translucent internal anatomy
- `split_screen` — Locked high-contrast 50/50 side-by-side comparison

---

## 6. Safe Zones, Captions & Natural Creator Audio Mastering

- **Vertical Safe Zones:** Top progress hairline (`y: 26`), optional minimal stat callout on 1–2 scenes (`y: 78–200`), full visual storytelling stage (`y: 60–1480`), high-contrast 3-word highlighted captions with dark readability gradient (`y: 1515–1685`), subtle `FACTECK` watermark (`y: 1835`).
- **Natural Voiceover (`scripts/tts.py`):** `en-US-AndrewNeural` (fallback `en-US-BrianNeural`), natural **`--rate=+6%`** (`+4%` to `+8%` max — NEVER robotic `+18%`), `--pitch=+0Hz`, FFmpeg `silenceremove` stripping dead gaps `> 150ms`, creator-mic mastering (`highpass=f=70`, gentle `acompressor=threshold=-20dB:ratio=2.8`, warmth EQ `180Hz +1.8dB`, clarity EQ `3400Hz +1.6dB`, `loudnorm=I=-16:TP=-1.5:LRA=11`).
- **Spoken Delivery:** Write conversational scripts (`75–95 words` -> `28–38s`) with contractions (*"didn't"*, *"that's"*, *"here's"*), casual transitions (*"And get this —"*, *"Turns out..."*), and natural punctuation so the voice breathes like a real creator.
- **3-Layer Cinema Mix (`scripts/sfx.py`):** Voice `0 dB` + sidechain-ducked dark ambient BGM (`-22 dB..-25 dB`) + crisp `0.16s` `whoosh.wav` / `0.075s` `pop.wav` / `riser.wav` / `bass_drop.wav` at `-13 dB`.
