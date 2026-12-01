/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How TSMC Controls 90% Of Advanced Chips #shorts
 * Palette: T02 (T02_chalkboard_academy) | Pillar: journey
 */
(() => {
  const SPECS = [
  {
    "env": "cleanroom_fab",
    "subject": "microchip_die",
    "big": "90% SHARE",
    "sub": "ADVANCED MICROCHIPS",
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
    "seed": 1000
  },
  {
    "env": "cleanroom_fab",
    "subject": "globe_internet_web",
    "big": "1987",
    "sub": "THE FOUNDRY IDEA",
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
    "seed": 1017
  },
  {
    "env": "cleanroom_fab",
    "subject": "microchip_die",
    "big": "BEFORE GIANTS",
    "sub": "REAL-WORLD TECH",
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
    "seed": 1034
  },
  {
    "env": "cleanroom_fab",
    "subject": "wifi_router_tower",
    "big": "ZERO RIVALRY",
    "sub": "TRUSTED BY EVERYONE",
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
    "seed": 1051
  },
  {
    "env": "cleanroom_fab",
    "subject": "quantum_chandelier",
    "big": "$30B+ / YR",
    "sub": "CLEANROOM INVEST",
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
    "seed": 1068
  },
  {
    "env": "cleanroom_fab",
    "subject": "microchip_die",
    "big": "3 NANOMETERS",
    "sub": "CUTTING-EDGE SILICON",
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
    "seed": 1085
  },
  {
    "env": "city_skyline",
    "subject": "sleek_smartphone",
    "big": "24 / 7 FABS",
    "sub": "POWERING BIG TECH",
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
    "seed": 1102
  },
  {
    "env": "cleanroom_fab",
    "subject": "gold_stack_vault",
    "big": "$800B+ GIANT",
    "sub": "SILENT BACKBONE",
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
    "seed": 1119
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
