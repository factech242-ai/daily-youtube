/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How Fiber Optics Move Data At Light Speed #shorts
 * Palette: T06 (T06_swiss_split) | Pillar: tech_explainer
 */
(() => {
  const SPECS = [
  {
    "env": "datacenter_aisle",
    "subject": "fiber_optic_light_pipe",
    "big": "FIBER OPTICS",
    "sub": "LIGHT-SPEED DATA",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true,
        "headset": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "cap": "accent"
      }
    ],
    "seed": 2400
  },
  {
    "env": "datacenter_aisle",
    "subject": "globe_internet_web",
    "big": "OLD COPPER",
    "sub": "LOSES SIGNAL FAST",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "hold_laptop",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "cleanroom_suit",
        "gesture": "point_up",
        "emotion": "breakthrough"
      }
    ],
    "seed": 2417
  },
  {
    "env": "cleanroom_fab",
    "subject": "euv_laser_machine",
    "big": "PURE GLASS",
    "sub": "PULSES OF LASER LIGHT",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true,
        "headset": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "cap": "accent"
      }
    ],
    "seed": 2434
  },
  {
    "env": "datacenter_aisle",
    "subject": "fiber_optic_light_pipe",
    "big": "CURVED LIGHT",
    "sub": "HOW DOES IT BEND?",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "hold_laptop",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "cleanroom_suit",
        "gesture": "shock",
        "emotion": "shocked"
      }
    ],
    "seed": 2451
  },
  {
    "env": "datacenter_aisle",
    "subject": "quantum_chandelier",
    "big": "TOTAL REFLECTION",
    "sub": "TRAPPED INSIDE GLASS",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true,
        "headset": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "cap": "accent"
      }
    ],
    "seed": 2468
  },
  {
    "env": "cleanroom_fab",
    "subject": "euv_laser_machine",
    "big": "ENGINEERS SHOOT",
    "sub": "REAL-WORLD TECH",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "hold_laptop",
        "emotion": "confident",
        "glasses": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "cleanroom_suit",
        "gesture": "point_up",
        "emotion": "breakthrough"
      }
    ],
    "seed": 2485
  },
  {
    "env": "datacenter_aisle",
    "subject": "fiber_optic_light_pipe",
    "big": "100+ CHANNELS",
    "sub": "ONE GLASS HAIR",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "lab_coat",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true,
        "headset": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "cap": "accent"
      }
    ],
    "seed": 2502
  },
  {
    "env": "datacenter_aisle",
    "subject": "gold_stack_vault",
    "big": "124,000 MI/S",
    "sub": "LIGHT IN GLASS",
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
    "seed": 2519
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
