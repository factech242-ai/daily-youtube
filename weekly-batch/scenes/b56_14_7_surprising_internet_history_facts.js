/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: 7 Surprising Internet History Facts #shorts
 * Palette: T06 (T06_swiss_split) | Pillar: quick_facts
 */
(() => {
  const SPECS = [
  {
    "env": "datacenter_aisle",
    "subject": "microchip_die",
    "big": "7 WEB FACTS",
    "sub": "TRUE TECH HISTORY",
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
    "seed": 1400
  },
  {
    "env": "garage_workshop",
    "subject": "retro_crt_tv",
    "big": "#1 \u00b7 1991",
    "sub": "STILL ONLINE TODAY",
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
    "seed": 1417
  },
  {
    "env": "datacenter_aisle",
    "subject": "sleek_smartphone",
    "big": "#2 \u00b7 1969: 'LO'",
    "sub": "CRASHED ON LOGIN",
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
    "seed": 1434
  },
  {
    "env": "garage_workshop",
    "subject": "retro_crt_tv",
    "big": "#3 \u00b7 COFFEE POT",
    "sub": "FIRST WEBCAM \u00b7 1991",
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
    "seed": 1451
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "big": "#4 \u00b7 300B+ / DAY",
    "sub": "EMAILS WORLDWIDE",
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
    "seed": 1468
  },
  {
    "env": "datacenter_aisle",
    "subject": "camera_aperture_lens",
    "big": "#5 \u00b7 18 SECONDS",
    "sub": "ME AT THE ZOO",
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
    "seed": 1485
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "big": "#6 \u00b7 GIVEN FREE",
    "sub": "NO WEB PATENT",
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
    "seed": 1502
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "#7 \u00b7 5B+ USERS",
    "sub": "CONNECTED PLANET",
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
    "seed": 1519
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
