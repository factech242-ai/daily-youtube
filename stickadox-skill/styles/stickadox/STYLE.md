# Stickadox Motion-Graphics Style Guide (`stickadox`)

High-contrast, dark-navy motion-graphics aesthetic modeled on **Stickadox** (*"What If You Had an IQ of 10,000,000"*). Every frame is rendered through **HTML5 Canvas + inline SVG + CSS Glow Filters** inside **Headless Chromium (Puppeteer)** and piped directly into **FFmpeg** (`1080x1920`, `30fps`, `libx264`, `-pix_fmt yuv420p`, `AAC 192k`, `+faststart`).

---

## 1. Color Palette & Lighting

| Token | Hex | Usage |
|---|---|---|
| Midnight Navy (Edge) | `#0A0E1A` | Deep studio backdrop perimeter & vignette |
| Royal Midnight (Core) | `#141C33` | Upper-center radial backdrop illumination |
| Obsidian Fill | `#0B1224` | Stickman head & torso interior fill |
| Neon Rim White | `#F0F8FF` | Character head/limb outline core + eyes & eyebrows |
| Electric Cyan (Default) | `#38BDF8` | Volumetric spotlight cones, rim aura, default HUD & counters |
| Cyber Teal (Escalation) | `#14F1D9` | Breakthrough / mastery stages, solved mazes, energy rings |
| Signal Gold (Peak) | `#FBBF24` | Active spoken caption highlight, crowns, hourglasses, peak counters |
| Alert Coral (Twist) | `#FF5A5F` | Warnings, cognitive overload, psychological twist endings |

- **Lighting stack:** Radial midnight gradient → faint perspective floor grid → 3 sweeping screen-blended volumetric spotlight cones → 72 deterministic parallax dust particles → subtle cinema vignette.
- **Glow:** Real Chromium SVG `<filter>` + CSS `drop-shadow` + `text-shadow` blooms — never flat unlit shapes.

---

## 2. Character Spec (Rim-Lit Vector Stickman)

Never draw raw 2px PIL lines. Every character is a sculptural, glowing rim-lit vector figure:
- **Head:** Dark radial-shaded obsidian sphere (`r=78`) with 5.5px `#F0F8FF` neon rim, outer accent halo, and upper-left specular crescent.
- **Eyes & Eyebrows:** Pure glowing white oval/almond eyes with periodic natural blinks (~3.4s cycle), directional gaze (`lookAt`), and floating animated eyebrows.
- **Body & Limbs:** Tapered dark-filled capsule torso + double-stroked rounded Bezier limbs (bright neon rim outside, `#0B1224` core inside) with subtle breathing idle motion.

### Supported Poses (`scene.pose`)
`idle_think` · `explain` · `point_up` · `shock` · `levitate` · `overwhelmed` · `confident` · `hold_prop` · `walk_forward` · `closeup_dramatic`

### Supported Emotions (`scene.emotion`)
`curious` · `thinking` · `focused` · `intense` · `confident` · `smirk` · `shocked` · `awe` · `overwhelmed` · `transcend` · `twist`

### Supported Accent Props (`scene.prop`)
`brain` · `neural_web` · `equations` · `hourglass` · `eye_allseeing` · `chess_king` · `galaxy_orb` · `warning` · `bar_chart` · `clock` · `lock_unlock` · `crown` · `maze` · `mirror_split` · `none`

---

## 3. Motion, HUD, Counters & Safe Zones

| Vertical Band (`y` px) | Element | Rules |
|---|---|---|
| `44–60` | Progress bar | Thin glowing accent bar tracking total short progress |
| `84–148` | Stage pill | e.g., `STAGE 03 // 100,000 IQ` with pulsing status dot |
| `175–365` | Rolling number counter | `tabular-nums`, cubic-bezier / log count-up (`from` → `to`), peak scale pulse |
| `386–575` | Glowing HUD / data card | Glassmorphic dark-navy card with corner brackets, 2 telemetry boxes, animated fill bar |
| `610–1390` | Stage (Stickman + Prop) | Camera-rigged zone (`zoomFrom/To`, `panX/Y`, 180ms entry punch + subtle flash cut) |
| `1480–1660` | Word-highlighted captions | Mobile-safe zone cleanly below stickman feet; 2–3 words per beat, 76px Inter Black uppercase, active word popped & lit |
| `1780–1820` | Subtle footer tag | Optional muted channel handle |

- **Never let props, HUD cards, or limbs collide with the caption zone (`y: 1480–1660`).**
- **Camera motion:** Every scene smoothly eases (`easeInOutCubic`) from `zoomFrom` → `zoomTo` and `panXFrom/panYFrom` → `panXTo/panYTo`, with an exponential entry punch on each cut.

---

## 4. Fast-Paced Voiceover, Cinema BGM & Crisp 0.15s SFX

- **Storytelling Voice (`scripts/tts.py`):** Warm, natural English storytelling voice via `edge-tts` — **`en-US-BrianMultilingualNeural`** or **`en-US-AndrewMultilingualNeural`** (with automatic fallback chain to `en-US-AndrewNeural` / `en-US-BrianNeural`), tuned for snappy high-retention pacing (**`rate="+18%"`**, **`pitch="-2Hz"`**).
- **Zero Dead-Air Silence (`scripts/tts.py`):**
  - Strip leading and internal pauses cleanly per scene via FFmpeg:
    `silenceremove=start_periods=1:start_silence=0.03:start_threshold=-40dB:stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB`
  - Only a micro `30ms` breath gap separates cuts so every sentence flows straight into the next.
- **Tight Script Formatting (`85–110 words` max, `28–38 seconds` total):**
  - Zero filler lines or repetitive examples — every single scene is 1 short punchy sentence (`8–12 words`, ~`2.5–3.5 seconds`).
  - Use `...` and `—` sparingly for sharp hook emphasis; write numbers as spoken (`"ten million"`).
- **Studio Microphone Mastering (`scripts/tts.py`):**
  - `highpass=f=65`, warmth EQ **`equalizer=f=180:t=q:w=1:g=2`**, presence `3200Hz +1.2dB`, and broadcast loudness normalization **`loudnorm=I=-16:TP=-1.5:LRA=11`**.
- **Cinematic Audio Assets (`assets/audio/`, auto-generated by `scripts/generate_assets.py`):**
  - `dark_ambient_bgm.wav` — 64s loopable dark-ambient / suspenseful C-minor synth pad + subtle 60-BPM pulse (or custom `bgm.mp3`/`bgm.wav`).
  - `whoosh.wav` (`0.16s`) — Crisp stereo snap-whoosh for rapid scene cuts.
  - `pop.wav` (`0.075s`) — Crisp glass UI pop on HUD card & counter reveals.
  - `riser.wav` (`0.90s`) & `bass_drop.wav` (`0.52s`) — Tight suspense swell and sub-bass punch for hooks, peaks, and twist reveals.
- **3-Layer FFmpeg Cinema Mix (`scripts/sfx.py` via `sidechaincompress` + `amix`):**
  - **Voiceover:** `0 dB` (studio-mastered, loud & clear).
  - **Background ambient music:** `-22 dB` base, sidechain-ducked by narrator down to **`-22 dB` to `-25 dB`**.
  - **Transition & UI SFX:** `-13 dB` (`-12 dB` to `-15 dB` target), clean limiter (`alimiter=limit=0.95`).
- **Lightweight Output Encoding (`scripts/render.mjs`):**
  - `1080x1920`, `30fps`, `libx264 -preset fast -crf 23 -pix_fmt yuv420p -movflags +faststart`, `aac -b:a 128k` → **`~4–8 MB` per Short**.
- **Rapid-Cut Retention Structure (`28–38s`, `9–12 scenes`, max `3.5s` per scene):**
  1. **Scenes 1–2 (Hook, 0–6s, `cyan`):** Instant "What if..." hook + immediate first visual payoff (`bass_drop`, dramatic close-up + counter).
  2. **Scenes 3–7 (Rapid Escalation, `cyan` → `teal`):** Fast 2.5–3.5s cuts climbing through quantifiable stages (`whoosh` + `pop`, rolling counters, changing poses & props).
  3. **Scene 8 (Peak, `gold`):** Extreme climax (`levitate` + `bass_drop`).
  4. **Scenes 9–10 (Twist + Loop, `coral`):** Chilling psychological twist (`riser` → `bass_drop`) + sharp closing line that loops back to the hook.

---

## 5. Script JSON Schema

```json
{
  "slug": "iq_10_million",
  "title": "What If You Had an IQ of 10,000,000? #shorts",
  "description": "What actually happens as your IQ climbs from 100 to 10,000,000? #shorts #psychology #whatif",
  "tags": ["shorts", "psychology", "whatif", "iq", "thoughtexperiment"],
  "category_id": "27",
  "handle": "",
  "scenes": [
    {
      "stage": "HOOK // BASELINE",
      "accent": "cyan",
      "narration": "What if you woke up tomorrow with an IQ of ten million?",
      "pose": "closeup_dramatic",
      "emotion": "curious",
      "lookAt": "center",
      "prop": "brain",
      "crowd": false,
      "sfx": "impact",
      "counter": { "label": "IQ LEVEL", "from": 100, "to": 10000000, "scale": "log", "duration": 2.4 },
      "hud": {
        "title": "COGNITIVE BASELINE",
        "badge": "ANOMALY",
        "progress": 0.15,
        "metrics": [
          { "label": "HUMAN AVG", "value": "100 IQ" },
          { "label": "TARGET", "value": "10,000,000" }
        ]
      },
      "camera": { "zoomFrom": 0.96, "zoomTo": 1.07, "panXFrom": 0, "panXTo": 0, "panYFrom": 10, "panYTo": -12 }
    }
  ]
}
```
