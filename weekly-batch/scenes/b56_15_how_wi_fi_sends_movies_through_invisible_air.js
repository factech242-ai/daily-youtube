/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How Wi-Fi Sends Movies Through Invisible Air #shorts
 * Palette: T07 (T07_pitch_deck) | Pillar: tech_explainer
 */
(() => {
  const SPECS = [
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "INVISIBLE AIR",
    "sub": "HOW WI-FI WORKS",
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
    "seed": 1500
  },
  {
    "env": "datacenter_aisle",
    "subject": "globe_internet_web",
    "big": "RADIO WAVES",
    "sub": "2.4 & 5 GHZ BANDS",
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
    "seed": 1517
  },
  {
    "env": "studio_cabin",
    "subject": "canceling_waves_pair",
    "big": "1s AND 0s",
    "sub": "SHAPED INTO WAVES",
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
    "seed": 1534
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "big": "5 BILLION / S",
    "sub": "WAVE OSCILLATIONS",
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
    "seed": 1551
  },
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "THE HIDDEN PHYSICS",
    "sub": "WAIT FOR THIS PART",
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
    "seed": 1568
  },
  {
    "env": "datacenter_aisle",
    "subject": "camera_aperture_lens",
    "big": "MICRO ANTENNA",
    "sub": "DECODES INSTANTLY",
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
    "seed": 1585
  },
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "MICRO-TURNS",
    "sub": "ZERO COLLISIONS",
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
    "seed": 1602
  },
  {
    "env": "datacenter_aisle",
    "subject": "gold_stack_vault",
    "big": "GIGABITS / S",
    "sub": "THROUGH SOLID WALLS",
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
    "seed": 1619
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
