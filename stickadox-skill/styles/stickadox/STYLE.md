# FACTECK Stickman Visual Style Guide (v8.0 — Full-Bleed Per-Video Custom Scenes)

> **PERMANENTLY LOCKED:** The generic 8-widget slideshow renderer (`cinema_fx.js`) and the 3-box layout (`Top Header Box + Center Bordered Widget Frame + Bottom Caption Box`) are **permanently deleted and blocked in code**. Every FACTECK Short MUST render **full-bleed `1080×1920` edge-to-edge custom scenes** via its own dedicated `weekly-batch/scenes/<video_slug>.js` module drawing the **literal physical subjects and environments** described in the narration.

---

## Non-Negotiable Visual Laws (FACTECK v8.0)

1. **Full-Bleed `1080×1920` Edge-to-Edge Worlds (ZERO 3-Box Skeleton):**
   - No `FACTECK REPORT 01 / PART 01/08` chrome headers.
   - No giant empty margins or bordered center widget frames.
   - Use subtle 6px top progress hairline + clean borderless floating headlines integrated into open sky/negative space when a key number or phrase needs emphasis.
2. **Clean Borderless Floating Kinetic Captions:**
   - Bold uppercase (`64px`) floating near `y: 1515` over a soft bottom dark gradient scrim.
   - Thick dark stroke (`-webkit-text-stroke: 11px rgba(6,10,18,0.96); paint-order: stroke fill;`) + crisp dark drop-shadow; active spoken word lights up in the active palette's accent color (`scale(1.06)`). **ZERO rectangular caption box.**
3. **Draw the LITERAL Physical Subjects (Zero Widget Recycling):**
   - Every scene module (`weekly-batch/scenes/<video_slug>.js`) is handcrafted for that single video's exact physical world (e.g., night street intersection + glowing traffic light + saw-cut asphalt copper coil + rolling car with eddy currents + roadside NEMA cabinet + carbon-fiber road bike & frustrated cyclist).
   - Never substitute a generic widget (speedometer, 8-dot button, REC X-graph, neural net, world map, phone card) for a real-world object, and never copy-paste visual assets across consecutive videos.
4. **Rim-Lit Expressive Stickadox Characters Integrated Into the Scene:**
   - Characters live *inside* the physical environment (driving the car, riding the bicycle, standing on a launchpad or datacenter floor) with crisp glowing directional rim-lighting, styled outfits (helmets, hoodies, backpacks, lab coats, suits, caps, glasses), and synced animated facial expressions (`confident`, `focused`, `shocked`, `frustrated`, `crying`, `breakthrough`).
5. **10 Rotating Designer Dark-Theme Palettes (`T01`–`T10`, ZERO Flat `#000000` Voids):**
   - `T01` Obsidian & Burnished Gold (`#0D0F14` / `#F5B942`)
   - `T02` Deep Forest Slate & Amber (`#0C1814` / `#FBBF24`)
   - `T03` Midnight Blueprint Navy (`#0A1628` / `#38BDF8`)
   - `T04` Charcoal & Editorial Crimson (`#141416` / `#EF4444`)
   - `T05` Espresso & Copper (`#16110E` / `#EA8C55`)
   - `T06` Graphite & Cobalt (`#13161C` / `#60A5FA`)
   - `T07` Carbon & Electric Teal (`#0F1419` / `#14B8A6`)
   - `T08` Gunmetal Noir & Spotlight Ivory (`#111318` / `#F5B942`)
   - `T09` Deep Indigo & Mint (`#0C0F24` / `#34D399`)
   - `T10` Dark Plum & Warm Peach (`#140F1C` / `#FB923C`)
6. **100% Rock-Solid Static Camera & `< 3.8 MB` Compression:**
   - Zero `zoompan`, zero full-frame zooming, zero camera wobble.
   - `1080×1920`, `30 fps`, `H.264 (yuv420p)` + `AAC 96k / 48 kHz`, `28–38s`, strictly **`< 3.8 MB`** per `.mp4`, mastered to **`-14 LUFS`** with `-23 dB` sidechain-ducked dark cinema pulse and beat-synced custom `sfx_cues`.
