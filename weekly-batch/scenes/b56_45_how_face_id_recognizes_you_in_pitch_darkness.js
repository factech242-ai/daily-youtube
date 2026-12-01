/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How Face ID Recognizes You In Pitch Darkness #shorts
 * Palette: T07 (T07_pitch_deck) | Pillar: tech_explainer
 */
(() => {
  const SPECS = [
  {
    "env": "laboratory_bench",
    "subject": "face_id_dot_projector",
    "big": "PITCH DARK",
    "sub": "HOW FACE ID WORKS",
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
    "seed": 4500
  },
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "INFRARED",
    "sub": "INVISIBLE TO HUMANS",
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
    "seed": 4517
  },
  {
    "env": "laboratory_bench",
    "subject": "face_id_dot_projector",
    "big": "PROJECTOR BLASTS",
    "sub": "INVISIBLE 3D DOTS",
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
    "seed": 4534
  },
  {
    "env": "laboratory_bench",
    "subject": "camera_aperture_lens",
    "big": "3D DEPTH MAP",
    "sub": "READS REAL CONTOURS",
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
    "seed": 4551
  },
  {
    "env": "laboratory_bench",
    "subject": "face_id_dot_projector",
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
    "seed": 4568
  },
  {
    "env": "cleanroom_fab",
    "subject": "microchip_die",
    "big": "NEURAL ENGINE",
    "sub": "ADAPTS TO GLASSES",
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
    "seed": 4585
  },
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "ON-DEVICE ONLY",
    "sub": "ZERO CLOUD UPLOAD",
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
    "seed": 4602
  },
  {
    "env": "city_skyline",
    "subject": "gold_stack_vault",
    "big": "1 IN 1,000,000",
    "sub": "SECURITY PRECISION",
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
    "seed": 4619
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
