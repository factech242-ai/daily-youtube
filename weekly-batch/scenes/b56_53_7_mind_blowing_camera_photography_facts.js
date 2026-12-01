/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: 7 Mind-Blowing Camera & Photography Facts #shorts
 * Palette: T05 (T05_notebook_doodle) | Pillar: quick_facts
 */
(() => {
  const SPECS = [
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "7 CAMERA FACTS",
    "sub": "PHOTO TECH HISTORY",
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
    "seed": 5300
  },
  {
    "env": "foundry_furnace",
    "subject": "wind_solar_grid",
    "big": "#1 \u00b7 8 HOURS",
    "sub": "FIRST PHOTO \u00b7 1826",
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
    "seed": 5317
  },
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "#2 \u00b7 NO SMILES",
    "sub": "LONG EXPOSURE TIMES",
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
    "seed": 5334
  },
  {
    "env": "laboratory_bench",
    "subject": "wifi_router_tower",
    "big": "#3 \u00b7 1975 KODAK",
    "sub": "SHELVED DIGITAL CAM",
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
    "seed": 5351
  },
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "#4 \u00b7 8 POUNDS",
    "sub": "0.01 MEGAPIXELS",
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
    "seed": 5368
  },
  {
    "env": "laboratory_bench",
    "subject": "fiber_optic_light_pipe",
    "big": "#5 \u00b7 5B+ / DAY",
    "sub": "PHOTOS TAKEN TODAY",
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
    "seed": 5385
  },
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "#6 \u00b7 AI MERGE",
    "sub": "MULTI-FRAME HDR",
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
    "seed": 5402
  },
  {
    "env": "laboratory_bench",
    "subject": "gold_stack_vault",
    "big": "#7 \u00b7 12 CAMERAS",
    "sub": "STILL ON THE MOON",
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
    "seed": 5419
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
