# FACTECK Stickman Visual Style Guide (v9.0 — Stickadox Studio Art & Analytics-Driven)

> **PERMANENTLY LOCKED:** The generic 8-widget slideshow renderer, 3-box chrome skeleton, disembodied floating heads, and armless capsules are **permanently banned**. Every FACTECK Short renders **full-bleed `1080×1920` layered studio vector art** via its own dedicated `weekly-batch/scenes/<video_slug>.js` module, guided by the **50% / 30% / 20% Self-Optimizing Analytics Feedback Engine** (`weekly-batch/performance_rules.json`).

---

## Non-Negotiable Visual Laws (FACTECK v9.0)

1. **Full-Body Rim-Lit Stickadox Characters (ZERO Floating Heads / Armless Capsules):**
   - Rendered via `helpers.drawStickadoxActor`: proportional head, neck, sloped shoulders, shaded outfit torso (`hoodie`, `lab_coat`, `suit`, `cleanroom_suit`), articulated elbows/arms, expressive hands/gestures (`point_prop`, `point_up`, `explain`, `celebrate`, `shock`, `hold_laptop`, `hold_phone`, `hold_clipboard`, `arms_crossed`), grounded legs/shoes, soft floor contact shadow, and crisp directional **rim-light edge**.
2. **Layered Studio Shading & Grounded Full-Bleed Environments:**
   - Soft linear/radial gradients, specular highlights, glowing floor reflections, atmospheric volumetric light, contact shadows, and 14 grounded palette-reactive environments (`desert_dunes`, `foundry_furnace`, `cleanroom_fab`, `neural_cosmos`, `studio_cabin`, `street_storefront`, `datacenter_aisle`, `laboratory_bench`, `space_orbit`, `ocean_abyss`, `keynote_stage`, `garage_workshop`, `airport_runway`, `city_skyline`).
3. **10 Distinct Dark-Theme Color Worlds + 10 Distinct Top Title Treatments (`T01`–`T10`):**
   - Never default consecutive videos to the same dark-navy + orange look. Each palette transforms sky/room depth, floor sheen, rim-light hue, caption highlight color, and borderless top title typography:
     - `T01` Obsidian & Burnished Gold (`Roboto Slab` + gold underline rule)
     - `T02` Deep Forest Slate & Amber (`Space Grotesk` + dashed amber rule)
     - `T03` Midnight Blueprint Navy (`JetBrains Mono` `[ BRACKET ]` title)
     - `T04` Charcoal & Editorial Crimson (`Bebas Neue` oversized + crimson accent slash)
     - `T05` Espresso & Copper (`Roboto Slab` + vintage copper double rule)
     - `T06` Graphite & Cobalt (`Bebas Neue` bold Swiss title in sharp yellow/white)
     - `T07` Carbon & Electric Teal (`Space Grotesk` + twin glowing telemetry dots)
     - `T08` Gunmetal Noir & Spotlight Ivory (`Roboto Slab` ivory/gold spotlight)
     - `T09` Deep Indigo & Mint (`JetBrains Mono` `> ` terminal command title)
     - `T10` Dark Plum & Warm Peach (`Montserrat` warm peach display title)
4. **Zero Overlap & Guaranteed Crisp Caption Word Spacing:**
   - Direct Canvas borderless floating kinetic captions (`60px` uppercase, `32px` explicit word spacing so strokes never merge, `11px` crisp dark outline + drop shadow, active word glowing in palette accent).
5. **100% Rock-Solid Static Camera, Cinema Audio (`-14 LUFS`), and Strict `< 4.5 MB` Cap (`4.6 MB` hard ceiling, `-c:v libx264 -preset slow -pix_fmt yuv420p`).**
