/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How LEGO Nearly Went Bankrupt Then Built An Empire #shorts
 * Palette: T03 (T03_blueprint_schematic) | Pillar: journey
 */
(() => {
  const SPECS = [
  {
    "env": "garage_workshop",
    "subject": "colorful_lego_bricks",
    "big": "$800M DEBT",
    "sub": "LEGO CRISIS \u00b7 2003",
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
    "seed": 3100
  },
  {
    "env": "street_storefront",
    "subject": "noodle_stall_shop",
    "big": "1932",
    "sub": "WOODEN TOY SHOP",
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
    "seed": 3117
  },
  {
    "env": "garage_workshop",
    "subject": "colorful_lego_bricks",
    "big": "1958 PATENT",
    "sub": "STILL FITS TODAY",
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
    "seed": 3134
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "2003,",
    "sub": "BLOATED PART SHAPES",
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
    "seed": 3151
  },
  {
    "env": "garage_workshop",
    "subject": "colorful_lego_bricks",
    "big": "50% SIMPLER",
    "sub": "BACK TO THE BRICK",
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
    "seed": 3168
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "big": "2014 MOVIE",
    "sub": "GLOBAL COMEBACK",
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
    "seed": 3185
  },
  {
    "env": "garage_workshop",
    "subject": "colorful_lego_bricks",
    "big": "36B+ BRICKS",
    "sub": "MADE EVERY YEAR",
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
    "seed": 3202
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "#1 TOY MAKER",
    "sub": "BACK FROM THE BRINK",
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
    "seed": 3219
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
