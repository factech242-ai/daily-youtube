/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: 7 Mind-Blowing Engineering Facts #shorts
 * Palette: T02 (T02_chalkboard_academy) | Pillar: quick_facts
 */
(() => {
  const SPECS = [
  {
    "env": "foundry_furnace",
    "subject": "microchip_die",
    "big": "7 ENGINEERING",
    "sub": "MIND-BLOWING FACTS",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_up",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "shock",
        "emotion": "shocked",
        "cap": "secondary"
      }
    ],
    "seed": 2000
  },
  {
    "env": "foundry_furnace",
    "subject": "molten_furnace_crucible",
    "big": "#1 \u00b7 +6 INCHES",
    "sub": "EIFFEL TOWER IN SUMMER",
    "actors": [
      {
        "x": 200,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "headset": true
      },
      {
        "x": 880,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "hold_phone",
        "emotion": "shocked",
        "backpack": true
      }
    ],
    "seed": 2017
  },
  {
    "env": "airport_runway",
    "subject": "airplane_wing_lift",
    "big": "#2 \u00b7 ABOVE MELTING",
    "sub": "AIR-COOLED BLADES",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_up",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "shock",
        "emotion": "shocked",
        "cap": "secondary"
      }
    ],
    "seed": 2034
  },
  {
    "env": "foundry_furnace",
    "subject": "wifi_router_tower",
    "big": "#3 \u00b7 BUILT TO SWAY",
    "sub": "PREVENTS SNAPPING",
    "actors": [
      {
        "x": 200,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "headset": true
      },
      {
        "x": 880,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "hold_phone",
        "emotion": "shocked",
        "backpack": true
      }
    ],
    "seed": 2051
  },
  {
    "env": "foundry_furnace",
    "subject": "quantum_chandelier",
    "big": "#4 \u00b7 2,000 YEARS",
    "sub": "SELF-HEALING CONCRETE",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_up",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "shock",
        "emotion": "shocked",
        "cap": "secondary"
      }
    ],
    "seed": 2068
  },
  {
    "env": "foundry_furnace",
    "subject": "camera_aperture_lens",
    "big": "#5 \u00b7 BIRD BEAK",
    "sub": "QUIET BULLET TRAINS",
    "actors": [
      {
        "x": 200,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "headset": true
      },
      {
        "x": 880,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "hold_phone",
        "emotion": "shocked",
        "backpack": true
      }
    ],
    "seed": 2085
  },
  {
    "env": "airport_runway",
    "subject": "airplane_wing_lift",
    "big": "#6 \u00b7 BLEED HOLE",
    "sub": "BALANCES PRESSURE",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_up",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "shock",
        "emotion": "shocked",
        "cap": "secondary"
      }
    ],
    "seed": 2102
  },
  {
    "env": "datacenter_aisle",
    "subject": "fiber_optic_light_pipe",
    "big": "#7 \u00b7 8X SAFETY",
    "sub": "ELEVATOR CABLES",
    "actors": [
      {
        "x": 200,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "celebrate",
        "emotion": "breakthrough",
        "glasses": true,
        "cap": "accent"
      },
      {
        "x": 880,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "point_prop",
        "emotion": "smirk",
        "headset": true
      }
    ],
    "seed": 2119
  }
];

  function renderScene({ ctx: c, scIdx, t, sceneT, p, palette: pal, helpers, art }) {
    const spec = SPECS[Math.min(scIdx, SPECS.length - 1)];
    const enter = helpers.easeOutCubic(helpers.clamp(sceneT / 0.30, 0, 1));

    // 1. Full-bleed palette-reactive grounded environment
    art.drawEnvironment(c, spec.env, pal, t, spec.seed);

    // 2. Hero shaded literal physical subject cleanly centered in open mid-stage (ZERO overlap!)
    art.drawSubject(c, spec.subject, 540, 745, 1.12, pal, t, p, { sceneT });

    // 3. Full-body rim-lit Stickadox actors grounded on stage floor (ZERO floating heads / capsules!)
    const floorY = 1320;
    for (let i = 0; i < spec.actors.length; i++) {
      const a = spec.actors[i];
      const outCol = i === 0 ? pal.accent : (pal.secondary || pal.accent2);
      const capCol = a.cap === 'accent' ? pal.accent : a.cap === 'secondary' ? (pal.secondary || pal.accent) : null;
      helpers.drawStickadoxActor(c, a.x, floorY, 0.84, {
        flip: a.flip,
        outfit: a.outfit,
        outfitColor: outCol,
        rim: i === 0 ? pal.accent : pal.accent2,
        gesture: a.gesture,
        emotion: a.emotion,
        glasses: Boolean(a.glasses),
        cap: capCol,
        headset: Boolean(a.headset),
        crown: Boolean(a.crown),
        backpack: Boolean(a.backpack),
        t,
        phase: i + scIdx * 0.7,
        enter,
      });
    }

    // 4. Palette-styled borderless floating top headline (ZERO chrome box!)
    helpers.drawFloatingHeadline(c, spec.big, spec.sub, 168, pal, enter);
  }

  window.FACTECK_CUSTOM_SCENE = { renderScene };
})();
