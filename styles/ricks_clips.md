# Rick's Clips Visual & Production Style Blueprint (`styles/ricks_clips.md`)

> Reverse-engineered frame-by-frame via `skills/watch` + `skills/rea-video` from the 3 flagship `1080×1920 @ 30 fps` reference Shorts in `refs/ricks_clips/`:
> 1. `why_samurai_feared_the_flying_thunder.mp4` (`59.07s`, `1080×1920 @ 30fps`) — `refs/ricks_clips/frames/01_samurai_*.jpg`
> 2. `the_prisoner_who_tunneled_into_a_bank1.mp4` (`55.30s`, `1080×1920 @ 30fps`) — `refs/ricks_clips/frames/02_prisoner_*.jpg`
> 3. `why_astronauts_cant_flush_in_space.mp4` (`61.20s`, `1080×1920 @ 30fps`) — `refs/ricks_clips/frames/03_astronauts_*.jpg`

---

## 1. Core Aesthetic DNA (The "1:1 Parity" Signature)

Rick's Clips is **NOT** dark neon silhouettes on an empty void and **NOT** 2D boxed motion-graphics slides. Its signature viral look is:

- **Full-Color, Fully-Dressed 3D Architectural Sets (`threejs-skills`):** Every beat takes place inside a rich, brightly legible, story-specific 3D world with real walls, ceilings, textured floors, furniture, in-world signage/telemetry monitors, and warm-vs-cool lighting.
- **2D White-Faced Bold-Ink Cartoon Stickman Characters Embedded *Inside* 3D Space:** Expressive, high-contrast 2D characters (large pure-white round heads with soft edge shading, thick dark ink outlines, vibrant colored rounded-torso outfits, thin solid-black stick limbs) rendered as **3D planar cards / meshes placed physically inside the Three.js 3D scene** so they sit *behind* 3D desks/tables, poke out of 3D floor holes, and cast grounded shadows onto 3D floors.
- **Zero Chrome Clutter:** No permanent top banners, no boxed frames, no progress bars, no corner watermarks. All storytelling lives inside the 3D set (in-world screens like `"OFF COURSE"`, `"NO FLUSHING TONIGHT"`, `"LANE 2 STAFF SCREENING"`, `"GUIDO"`, `"NO GO"`).

---

## 2. 3D Environments & Lighting (`skills/threejs-*`)

| Element | Verified Reference Evidence | Three.js Implementation Spec |
|---|---|---|
| **Set Architecture** | Full enclosed rooms & exterior vistas: Mission Control (`03_astronauts_02`), 2-tier Prison Cellblock (`02_prisoner_04`), Marble Bank Vault (`02_prisoner_02`), Samurai Command Tent & Moonlit Camp (`01_samurai_02`), Underground Cross-Section (`02_prisoner_storyboard`), Space Orbit (`03_astronauts_storyboard`) | Every scene builds full floor, walls/skybox, ceiling/horizon, and ≥5 story-literal 3D props (desks, monitors, racks, machinery, doors, tiles, consoles) — **NEVER** a floating prop in empty void. |
| **Floor & Surface Textures** | Checkered black-and-white spaceship tiles, speckled blue-gray mission control carpet, patterned crimson-and-gold tent rug, polished tan marble vault floor with gold medallion | Procedural `CanvasTexture` mapped onto PBR `MeshStandardMaterial` floors/walls (`roughness: 0.35–0.75`, `metalness: 0.15–0.85` for brass/steel). |
| **Warm-vs-Cool Lighting** | Warm overhead spotlight pool on prison table (`02_prisoner_04`), warm orange campfire vs indigo moonlit sky (`01_samurai_storyboard`), crisp cyan ceiling light + warm red/amber telemetry consoles (`03_astronauts_02`) | `HemisphereLight` (bright legible fill, `intensity >= 0.9`) + directional key light (`intensity 1.8–2.6`, warm `#FFF3D6` or cool `#E0F2FE`) + contrasting accent `PointLight` / `SpotLight` + subtle `FogExp2` (`0.015–0.032`) for atmospheric depth. |
| **In-World UI & Diegetic Screens** | `"OFF COURSE"` trajectory monitor + amber digital clocks (`MET 012:04:17:55`), `"NO GO"` red button pedestal, `"CURRENCY 97%"` X-ray monitor, Apple Maps `"Home / Directions"` phone screen | Render live crisp high-res 2D `CanvasTexture` onto 3D monitor planes, wall signs, buttons, and handheld 3D phones inside the Three.js scene! |
| **Color Grading & Exposure** | Clean, vibrant, mid-to-bright tonal range with deep shadows — never crushed near-black mud | `THREE.ACESFilmicToneMapping`, `toneMappingExposure: 1.18–1.28`, crisp dark shadows without crushing character/set readability. |

---

## 3. 2D Stickman Characters Inside 3D Space

| Feature | Exact Reference Specification |
|---|---|
| **Head** | Large circular/slightly-ovoid **pure white (`#FFFFFF`)** head with soft subtle cool/warm bottom-right interior shading crescent and thick **solid dark charcoal/black ink outline (`#111318`, ~7–9px at 512px sprite scale)**. Head-to-torso height ratio ≈ `1 : 1.05`. |
| **Face & Acting** | Bold, hyper-readable 2D cartoon expressions: wide round white eyes with black outlines & tiny dot pupils (shock/panic), half-lidded horizontal eyebrows (deadpan/skeptical), clenched toothy grin (nervous/awkward), open dark-maroon mouth (excited/yelling), blue teardrop sweat drops, glasses, sunglasses, headsets, caps, helmets, hair tufts. Swap expressions on story beats! |
| **Torso & Outfits** | Rounded capsule/bean torso (**filled with vibrant story-accurate clothing**, thick `#111318` ink outline, crisp buttons/collar/tie/badge/armor lines): white NASA button-up + tie (`03_astronauts_02`), yellow jumpsuit + `"NEW GUY"` badge, orange prison uniform + buttons, dark guard uniform + badge, purple/teal layered tunics. |
| **Limbs & Hands** | Clean **thin solid-black stick arms and legs** (`#111318`, constant stroke weight, rounded caps, smooth curved elbows/knees, **NO glowing neon limbs**). Expressive hand poses: pointing, holding coffee mug/phone/cards/clipboard, hands raised in panic, hands on hips, bowing. |
| **3D Scene Grounding (CRITICAL)** | Render each character on a high-res transparent `CanvasTexture` (`512×768`) mounted on a **3D `THREE.Mesh` plane (`alphaTest: 0.1`, `transparent: true`) positioned at real `(x, y, z)` coordinates inside the 3D scene** — standing on the 3D floor with a soft dark floor contact shadow disc directly under their feet, naturally occluded behind 3D tables/desks/props, and subtly scaled by real 3D camera perspective! **ZERO floating or clipping.** |

---

## 4. Camera Grammar & Pacing (`skills/shot-director`)

- **Shot Length:** Crisp **2.0–3.5 second** beats (~10–14 shots per 32–36s Short). Cut cleanly on narration beat/clause boundaries and SFX hits.
- **Framing Rotation (Mandatory Across Every Short):**
  1. **Wide 3D Establishing Shot:** Full room/facility/exterior showing architectural geography, scale, and 2–4 characters placed at multiple `z`-depths.
  2. **Medium Over-Desk / Seated Ensemble Shot:** Characters positioned *behind* a 3D desk/console/table with foreground props (coffee mug, keyboard, glowing button, telemetry screen behind them).
  3. **Dramatic Character Close-Up:** Tight camera push/cut onto a single hero character's expressive white cartoon face (40–50% of frame height) with shallow background separation (`z`-depth).
  4. **3D Hero Prop / Diagram / Cutaway Insert:** Camera frames a literal 3D physical mechanism, cross-section cutaway, giant wall telemetry screen, or mechanical detail (vault dial, `"NO GO"` button, rocket stage, chip wafer).
  5. **First-Person POV Insert:** Two thin black stick arms/hands entering from lower-left & lower-right holding a detailed 3D smartphone, map, blueprint, or instrument against the 3D background (`03_astronauts_05`).
- **Camera Motion:** Primarily rock-solid locked static cuts OR ultra-subtle sealed 3D camera drift/dolly (`<= 0.35` world units over a beat) for real 3D parallax — **NEVER** flat 2D `zoompan`, never jerky wobble. Frame 0 opens immediately composed as the thumbnail poster.

---

## 5. Captions & Audio Sync

- **Caption Typography & Placement:**
  - **1–3 words** per beat (single short line whenever possible), **bold geometric sans-serif** (`Montserrat ExtraBold` / `DejaVu Sans Bold`), **Sentence case** (natural casing like `"the vault"`, `"the new guy"`, `"Congrats."`, `"You're"`, `"And"` — NOT giant screaming 2-line ALL-CAPS blocks).
  - **Crisp pure white (`#FFFFFF`)** fill with **thick solid black outline (`13–15px`)** + subtle soft drop shadow (`rgba(0,0,0,0.85)`). Optional subtle warm yellow/cyan accent pop only on key punch words.
  - **Placement:** Centered horizontally at **`y ≈ 67%–72%` of frame (`y = 1300–1370` on `1080×1920`)** — sitting cleanly in the visual sweet spot right below the character's chest/action focal point and well above YouTube's bottom Shorts UI bar!
  - **ZERO caption background box, ZERO top title banner chrome, ZERO watermark overlays.**
- **Audio & SFX Sync:**
  - Natural, conversational human neural voiceover (`en-US-AndrewNeural`, `+6%` to `+8%`, `+0Hz`, tight dead-air trim `>150ms`, `< 50ms` seamless-loop final tail).
  - Frame-accurate layered SFX synced to visual events (whoosh on cuts, sub-drop on midpoint re-hook/twist, metallic click/button press, alarm pulse, chime) + subtle sidechain-ducked background bed mastered to **`-14 LUFS`**.
