/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How SpaceX Landed Rockets Everyone Said Were Impossible #shorts
 * Palette: T08 (T08_noir_spotlight) | Pillar: journey
 */
(() => {
  const SPECS = [
  {
    "env": "space_orbit",
    "subject": "spacex_falcon_landing",
    "big": "60 YEARS",
    "sub": "DISPOSABLE ROCKETS",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "glasses": true,
        "backpack": true
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "suit",
        "gesture": "arms_crossed",
        "emotion": "frustrated",
        "crown": false
      }
    ],
    "seed": 4600
  },
  {
    "env": "ocean_abyss",
    "subject": "deep_sea_submarine",
    "big": "$60M+ LOST",
    "sub": "EVERY SINGLE LAUNCH",
    "actors": [
      {
        "x": 205,
        "flip": 1,
        "outfit": "suit",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true
      },
      {
        "x": 875,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "hold_clipboard",
        "emotion": "confident",
        "headset": true
      }
    ],
    "seed": 4617
  },
  {
    "env": "space_orbit",
    "subject": "spacex_falcon_landing",
    "big": "2002 GOAL",
    "sub": "REUSABLE BOOSTERS",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "hold_laptop",
        "emotion": "confident",
        "glasses": true,
        "backpack": false
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "suit",
        "gesture": "arms_crossed",
        "emotion": "frustrated",
        "crown": false
      }
    ],
    "seed": 4634
  },
  {
    "env": "foundry_furnace",
    "subject": "bonfire_phones",
    "big": "3 FAILURES",
    "sub": "1 LAST SHOT IN 2008",
    "actors": [
      {
        "x": 205,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "explain",
        "emotion": "focused",
        "glasses": true
      },
      {
        "x": 875,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "hold_clipboard",
        "emotion": "confident",
        "headset": true
      }
    ],
    "seed": 4651
  },
  {
    "env": "space_orbit",
    "subject": "spacex_falcon_landing",
    "big": "2008 ORBIT",
    "sub": "NASA LIFELINE",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "point_prop",
        "emotion": "confident",
        "glasses": true,
        "backpack": false
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "suit",
        "gesture": "shock",
        "emotion": "shocked",
        "crown": true
      }
    ],
    "seed": 4668
  },
  {
    "env": "space_orbit",
    "subject": "camera_aperture_lens",
    "big": "DEC 2015",
    "sub": "FIRST ORBITAL LANDING",
    "actors": [
      {
        "x": 205,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "celebrate",
        "emotion": "breakthrough",
        "glasses": true
      },
      {
        "x": 875,
        "flip": -1,
        "outfit": "lab_coat",
        "gesture": "hold_clipboard",
        "emotion": "confident",
        "headset": true
      }
    ],
    "seed": 4685
  },
  {
    "env": "space_orbit",
    "subject": "spacex_falcon_landing",
    "big": "20+ REFLIGHTS",
    "sub": "PER ROCKET BOOSTER",
    "actors": [
      {
        "x": 195,
        "flip": 1,
        "outfit": "hoodie",
        "gesture": "hold_laptop",
        "emotion": "confident",
        "glasses": true,
        "backpack": false
      },
      {
        "x": 885,
        "flip": -1,
        "outfit": "suit",
        "gesture": "shock",
        "emotion": "shocked",
        "crown": true
      }
    ],
    "seed": 4702
  },
  {
    "env": "space_orbit",
    "subject": "gold_stack_vault",
    "big": "10X CHEAPER",
    "sub": "NEW SPACE AGE",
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
    "seed": 4719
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
