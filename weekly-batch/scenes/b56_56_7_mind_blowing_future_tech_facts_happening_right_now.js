/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: 7 Mind-Blowing Future Tech Facts Happening Right Now #shorts
 * Palette: T08 (T08_noir_spotlight) | Pillar: quick_facts
 */
(() => {
  const SPECS = [
  {
    "env": "space_orbit",
    "subject": "quantum_chandelier",
    "big": "7 REAL BREAKTHROUGHS",
    "sub": "WORKING RIGHT NOW",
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
    "seed": 5600
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "big": "#1 \u00b7 DNA STORAGE",
    "sub": "LASTS 1,000+ YEARS",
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
    "seed": 5617
  },
  {
    "env": "city_skyline",
    "subject": "ev_lidar_vehicle",
    "big": "#2 \u00b7 100K+ / WK",
    "sub": "DRIVERLESS RIDES",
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
    "seed": 5634
  },
  {
    "env": "space_orbit",
    "subject": "quantum_chandelier",
    "big": "#3 \u00b7 CRISPR CURE",
    "sub": "FDA APPROVED",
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
    "seed": 5651
  },
  {
    "env": "space_orbit",
    "subject": "camera_aperture_lens",
    "big": "#4 \u00b7 NERVE-LINKED",
    "sub": "FEELING BIONIC HANDS",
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
    "seed": 5668
  },
  {
    "env": "space_orbit",
    "subject": "spacex_falcon_landing",
    "big": "#5 \u00b7 ORBITAL WEB",
    "sub": "EVERY CORNER OF EARTH",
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
    "seed": 5685
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "#6 \u00b7 200M PROTEINS",
    "sub": "ALPHAFOLD NOBEL PRIZE",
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
    "seed": 5702
  },
  {
    "env": "foundry_furnace",
    "subject": "wind_solar_grid",
    "big": "#7 \u00b7 FUSION IGNITION",
    "sub": "ACHIEVED IN LABS",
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
    "seed": 5719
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
