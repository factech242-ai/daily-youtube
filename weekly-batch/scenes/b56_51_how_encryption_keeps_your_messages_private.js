/**
 * FACTECK v9.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: How Encryption Keeps Your Messages Private #shorts
 * Palette: T03 (T03_blueprint_schematic) | Pillar: tech_explainer
 */
(() => {
  const SPECS = [
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "PUBLIC WI-FI",
    "sub": "HOW PRIVACY WORKS",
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
    "seed": 5100
  },
  {
    "env": "datacenter_aisle",
    "subject": "encryption_padlock_keys",
    "big": "PUBLIC KEY",
    "sub": "GENIUS MATH LOCK",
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
    "seed": 5117
  },
  {
    "env": "datacenter_aisle",
    "subject": "sleek_smartphone",
    "big": "IMAGINE HANDING",
    "sub": "REAL-WORLD TECH",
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
    "seed": 5134
  },
  {
    "env": "datacenter_aisle",
    "subject": "wifi_router_tower",
    "big": "LOCKED FIRST",
    "sub": "BEFORE LEAVING PHONE",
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
    "seed": 5151
  },
  {
    "env": "city_skyline",
    "subject": "sleek_smartphone",
    "big": "END-TO-END",
    "sub": "SERVERS SEE GIBBERISH",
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
    "seed": 5168
  },
  {
    "env": "datacenter_aisle",
    "subject": "camera_aperture_lens",
    "big": "PRIVATE KEY",
    "sub": "ONLY ON YOUR DEVICE",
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
    "seed": 5185
  },
  {
    "env": "datacenter_aisle",
    "subject": "fiber_optic_light_pipe",
    "big": "2^256 KEYS",
    "sub": "UNBREAKABLE BY BRUTE FORCE",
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
    "seed": 5202
  },
  {
    "env": "datacenter_aisle",
    "subject": "gold_stack_vault",
    "big": "PURE MATH",
    "sub": "GUARDS THE INTERNET",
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
    "seed": 5219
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
