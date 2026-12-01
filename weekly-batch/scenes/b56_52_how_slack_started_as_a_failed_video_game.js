/**
 * FACTECK v9.5 — Dedicated Full-Bleed 1080x1920 Multi-Shot Custom Scene Module
 * Video: How Slack Started As A Failed Video Game #shorts
 * Palette: T04 (T04_comic_halftone) | Pillar: journey
 */
(() => {
  const SPECS = [
  {
    "env": "keynote_stage",
    "subject": "handheld_switch_console",
    "shot": "wide",
    "big": "$27.7 BILLION",
    "sub": "FROM A FAILED GAME",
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
    "seed": 5200
  },
  {
    "env": "garage_workshop",
    "subject": "globe_internet_web",
    "shot": "ensemble",
    "big": "2009 GLITCH",
    "sub": "MULTIPLAYER GAME",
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
    "seed": 5217
  },
  {
    "env": "keynote_stage",
    "subject": "handheld_switch_console",
    "shot": "topdown",
    "big": "2012 SHUTDOWN",
    "sub": "GAME COULDN'T GROW",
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
    "seed": 5234
  },
  {
    "env": "space_orbit",
    "subject": "globe_internet_web",
    "shot": "pov",
    "big": "INTERNAL CHAT",
    "sub": "REPLACED MESSY EMAIL",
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
    "seed": 5251
  },
  {
    "env": "keynote_stage",
    "subject": "handheld_switch_console",
    "shot": "closeup_left",
    "big": "THE TURNING POINT",
    "sub": "WAIT FOR THIS PART",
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
    "seed": 5268
  },
  {
    "env": "garage_workshop",
    "subject": "camera_aperture_lens",
    "shot": "wide",
    "big": "EIGHT THOUSAND",
    "sub": "COMPANIES IN 24 HRS",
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
    "seed": 5285
  },
  {
    "env": "keynote_stage",
    "subject": "handheld_switch_console",
    "shot": "closeup_right",
    "big": "$27.7B EXIT",
    "sub": "BOUGHT BY SALESFORCE",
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
    "seed": 5302
  },
  {
    "env": "garage_workshop",
    "subject": "gold_stack_vault",
    "shot": "ensemble",
    "big": "DONE TWICE",
    "sub": "FLICKR & SLACK",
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
    "seed": 5319
  }
];

  function drawActor(c, helpers, pal, a, x, y, scale, idx, scIdx, t, enter, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    const outCol = idx % 2 === 0 ? pal.accent : (pal.secondary || pal.accent2);
    const capCol = a.cap === 'accent' ? pal.accent : a.cap === 'secondary' ? (pal.secondary || pal.accent) : null;
    helpers.drawStickadoxActor(c, x, y, scale, {
      flip: a.flip,
      outfit: a.outfit,
      outfitColor: outCol,
      rim: idx % 2 === 0 ? pal.accent : pal.accent2,
      gesture: a.gesture,
      emotion: a.emotion,
      glasses: Boolean(a.glasses),
      cap: capCol,
      headset: Boolean(a.headset),
      crown: Boolean(a.crown),
      backpack: Boolean(a.backpack),
      t,
      phase: idx + scIdx * 0.7,
      enter,
    });
    c.restore();
  }

  function renderScene({ ctx: c, scIdx, t, sceneT, p, palette: pal, helpers, art }) {
    const spec = SPECS[Math.min(scIdx, SPECS.length - 1)];
    const enter = helpers.easeOutCubic(helpers.clamp(sceneT / 0.30, 0, 1));
    const shot = spec.shot || 'wide';

    if (shot === 'topdown') {
      // 90-degree overhead architectural workbench / blueprint view
      art.drawTopDownTableBackdrop(c, pal, t, spec.seed);
      art.drawSubject(c, spec.subject, 540, 820, 1.38, pal, t, p, { sceneT });
    } else if (shot === 'pov') {
      // First-person macro POV insert with optical corner reticles & foreground hand
      art.drawPovInsertBackdrop(c, spec.env, pal, t, spec.seed);
      art.drawSubject(c, spec.subject, 540, 815, 1.34, pal, t, p, { sceneT });
      art.drawPovForegroundOverlay(c, pal, t);
    } else if (shot === 'closeup_left' || shot === 'closeup_right') {
      // Shallow-DOF blurred-background dramatic close-up (ZERO overlap with captions!)
      art.drawBlurredCloseupBackdrop(c, spec.env, pal, t, spec.seed);
      const isLeft = shot === 'closeup_left';
      const subjX = isLeft ? 755 : 325;
      const actorX = isLeft ? 305 : 775;
      art.drawSubject(c, spec.subject, subjX, 780, 0.96, pal, t, p, { sceneT });

      // Clipped studio waist-up close-up actor (head, neck, shoulders, torso, expressive hands, bright rim-light)
      const hero = spec.actors[isLeft ? 0 : Math.min(1, spec.actors.length - 1)];
      c.save();
      c.beginPath();
      c.rect(0, 260, 1080, 1095);
      c.clip();
      drawActor(c, helpers, pal, {
        ...hero,
        flip: isLeft ? 1 : -1,
        emotion: scIdx === 4 ? 'shocked' : 'breakthrough',
        gesture: scIdx === 4 ? 'shock' : 'point_up',
      }, actorX, 1650, 1.48, isLeft ? 0 : 1, scIdx, t, enter, 1.0);
      c.restore();

      // Soft bottom fade under close-up waist so it dissolves seamlessly above lower-third captions
      const fade = c.createLinearGradient(0, 1210, 0, 1380);
      fade.addColorStop(0, 'rgba(6, 10, 18, 0)');
      fade.addColorStop(1, 'rgba(6, 10, 18, 0.92)');
      c.fillStyle = fade;
      c.fillRect(0, 1210, 1080, 175);
    } else if (shot === 'ensemble') {
      // 5-character multi-depth studio crowd / team / boardroom shot
      art.drawEnvironment(c, spec.env, pal, t, spec.seed);
      const bgCast = [
        { x: 310, flip: 1, outfit: 'suit', gesture: 'arms_crossed', emotion: 'focused', glasses: true },
        { x: 540, flip: 1, outfit: 'lab_coat', gesture: 'hold_clipboard', emotion: 'confident', headset: true },
        { x: 770, flip: -1, outfit: 'hoodie', gesture: scIdx >= 6 ? 'celebrate' : 'point_up', emotion: scIdx >= 6 ? 'breakthrough' : 'shocked' },
      ];
      for (let b = 0; b < bgCast.length; b++) {
        drawActor(c, helpers, pal, bgCast[b], bgCast[b].x, 1252, 0.60, b + 2, scIdx, t, enter, 0.62);
      }
      art.drawSubject(c, spec.subject, 540, 675, 1.02, pal, t, p, { sceneT });
      for (let i = 0; i < spec.actors.length; i++) {
        const a = spec.actors[i];
        const fx = i === 0 ? 175 : 905;
        drawActor(c, helpers, pal, a, fx, 1335, 0.85, i, scIdx, t, enter, 1.0);
      }
    } else {
      // Grounded 3-character wide establishing shot
      art.drawEnvironment(c, spec.env, pal, t, spec.seed);
      const midSpec = { x: 540, flip: scIdx % 2 === 0 ? 1 : -1, outfit: 'cleanroom_suit', gesture: 'hold_tablet', emotion: 'focused', headset: true };
      drawActor(c, helpers, pal, midSpec, 540, 1246, 0.62, 2, scIdx, t, enter, 0.62);
      art.drawSubject(c, spec.subject, 540, 725, 1.12, pal, t, p, { sceneT });
      for (let i = 0; i < spec.actors.length; i++) {
        const a = spec.actors[i];
        drawActor(c, helpers, pal, a, a.x, 1325, 0.84, i, scIdx, t, enter, 1.0);
      }
    }

    // Palette-styled borderless floating top headline (ZERO chrome box!)
    helpers.drawFloatingHeadline(c, spec.big, spec.sub, 168, pal, enter);
  }

  window.FACTECK_CUSTOM_SCENE = { renderScene };
})();
