/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How Pixar Went From Failed Hardware To Animation King #shorts
 * Palette: T07 (T07_pitch_deck) | Pillar: journey
 */
(() => {
  const SPECS = [
  {
    "env": "keynote_stage",
    "subject": "pixar_studio_lamp",
    "big": "$135,000 PC",
    "sub": "PIXAR IN 1986",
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
    "seed": 2500
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "$10 MILLION",
    "sub": "STEVE JOBS BUYOUT",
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
    "seed": 2517
  },
  {
    "env": "keynote_stage",
    "subject": "pixar_studio_lamp",
    "big": "THEIR HUNDRED-THOUSAND-DOLLAR",
    "sub": "COMPUTERS SOLD",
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
    "seed": 2534
  },
  {
    "env": "keynote_stage",
    "subject": "wifi_router_tower",
    "big": "TIN TOY \u00b7 1988",
    "sub": "WON AN OSCAR",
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
    "seed": 2551
  },
  {
    "env": "keynote_stage",
    "subject": "pixar_studio_lamp",
    "big": "$50 MILLION",
    "sub": "ALL-IN ON TOY STORY",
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
    "seed": 2568
  },
  {
    "env": "datacenter_aisle",
    "subject": "amazon_box_warehouse",
    "big": "1995 TOY STORY",
    "sub": "#1 AT BOX OFFICE",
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
    "seed": 2585
  },
  {
    "env": "keynote_stage",
    "subject": "pixar_studio_lamp",
    "big": "$7.4 BILLION",
    "sub": "DISNEY ACQUISITION",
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
    "seed": 2602
  },
  {
    "env": "keynote_stage",
    "subject": "gold_stack_vault",
    "big": "20+ OSCARS",
    "sub": "BORN FROM A DEMO",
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
    "seed": 2619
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
