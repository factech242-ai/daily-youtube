/**
 * FACTECK v12.0 — "Why Switzerland Accidentally Invaded Its Neighbor 3 Times" (2007 Liechtenstein)
 * Misty Emerald Alpine Forest & Cozy European Chalet Comedy across 3 Handcrafted 3D Worlds (9 Shots):
 *   1) Stormy Misty Alpine Pine Mountain Pass (snow peaks, emerald pines, rain, unmarked border post, Swiss soldiers marching!)
 *   2) Cozy Lantern-Lit Liechtenstein Alpine Village (red-roof timber chalets, street sign, baffled troops + waving local farmer!)
 *   3) Sunny Diplomatic Apology Office (Swiss & Liechtenstein flags, embarrassed Swiss General + laughing Liechtenstein official!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f2922);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  const hemi = new THREE.HemisphereLight(0xd1fae5, 0x064e3b, 1.1);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.0);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x6ee7b7, 1.15);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0x34d399, 13, 24);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  const SWISS_LEAD = {
    shirtColor: '#4D5D3B', shirtShade: '#364129',
    hasBelt: true, hasButtons: true,
    hatStyle: 'army_helmet', hatColor: '#4D5D3B', mustache: true, hairColor: '#292524', badgeText: 'CH',
  };
  const SWISS_TROOP = {
    shirtColor: '#556B3E', shirtShade: '#3B4B2A',
    hasBelt: true, hasButtons: false,
    hatStyle: 'army_helmet', hatColor: '#4D5D3B', glasses: true, hairColor: '#451A03',
  };
  const FARMER_OPTS = {
    shirtColor: '#B45309', shirtShade: '#78350F',
    hasBelt: true, hasButtons: false, stripeColor: '#FDE68A',
    hairStyle: 'tuft', hairColor: '#78350F', mustache: true,
  };
  const DIPLOMAT_OPTS = {
    shirtColor: '#1D4ED8', shirtShade: '#1E3A8A',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#DC2626',
    glasses: true, hairStyle: 'parted', hairColor: '#475569', badgeText: 'LI',
  };

  function buildPineTree(h = 3.2) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.20, h * 0.35, 8),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 })
    );
    trunk.position.y = h * 0.175;
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.85 });
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.92, h * 0.55, 10), leafMat);
    c1.position.y = h * 0.48;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.68, h * 0.48, 10), leafMat);
    c2.position.y = h * 0.78;
    g.add(trunk, c1, c2);
    return g;
  }

  // ============================================================================
  // WORLD 1: STORMY MISTY ALPINE PINE MOUNTAIN PASS (Shots 0, 1, 2, 5)
  // ============================================================================
  const passWorld = new THREE.Group();
  const alpineSkyTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0F172A'); g.addColorStop(0.55, '#1E3A3A'); g.addColorStop(1, '#334E4E');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Distant snow-capped Alpine peaks!
    c.fillStyle = '#1E293B';
    c.beginPath(); c.moveTo(0, 420); c.lineTo(140, 190); c.lineTo(270, 360); c.lineTo(395, 165); c.lineTo(512, 420); c.closePath(); c.fill();
    c.fillStyle = '#E2E8F0';
    c.beginPath(); c.moveTo(140, 190); c.lineTo(105, 245); c.lineTo(175, 245); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(395, 165); c.lineTo(356, 228); c.lineTo(434, 228); c.closePath(); c.fill();
  });
  const passBg = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), new THREE.MeshBasicMaterial({ map: alpineSkyTex }));
  passBg.position.set(0, 9.0, -12);
  const muddyTrail = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 18),
    new THREE.MeshStandardMaterial({ color: 0x1e3a28, roughness: 0.9 })
  );
  muddyTrail.rotation.x = -Math.PI / 2;
  const dirtPath = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 16),
    new THREE.MeshStandardMaterial({ color: 0x4b3b2c, roughness: 0.95 })
  );
  dirtPath.rotation.x = -Math.PI / 2; dirtPath.position.y = 0.02;
  passWorld.add(passBg, muddyTrail, dirtPath);

  for (const [tx, tz, th] of [[-2.6, -4.5, 3.8], [2.7, -4.8, 4.1], [-1.9, -2.5, 3.1], [2.1, -2.2, 3.4], [-3.2, -1.2, 3.5]]) {
    const tr = buildPineTree(th); tr.position.set(tx, 0, tz); passWorld.add(tr);
  }

  // Tall Wooden Alpine Border Post cleanly visible above marching soldiers!
  const borderPost = new THREE.Group();
  const bPole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 4.4, 10), new THREE.MeshStandardMaterial({ color: 0x78350f }));
  bPole.position.y = 2.2;
  const bSignTex = makeCanvasTexture(384, 150, (c, w, h) => {
    c.fillStyle = '#FEF3C7'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#78350F'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#DC2626'; c.font = '900 30px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('<-- SWITZERLAND', w / 2, 58);
    c.fillStyle = '#1D4ED8';
    c.fillText('LIECHTENSTEIN -->', w / 2, 114);
  });
  const bSign = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.90, 0.08), new THREE.MeshBasicMaterial({ map: bSignTex }));
  bSign.position.set(0, 4.25, 0.05); bSign.rotation.z = -0.04;
  borderPost.add(bPole, bSign);
  borderPost.position.set(0, 0, -2.8);
  passWorld.add(borderPost);

  const passLead = createCinemaCharacter(SWISS_LEAD, 3.05);
  const passTroop = createCinemaCharacter(SWISS_TROOP, 2.95);
  passWorld.add(passLead, passTroop);
  scene.add(passWorld);

  // ============================================================================
  // WORLD 2: COZY LANTERN-LIT LIECHTENSTEIN ALPINE VILLAGE (Shots 3, 4)
  // ============================================================================
  const villageWorld = new THREE.Group();
  const vSky = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), new THREE.MeshBasicMaterial({ map: alpineSkyTex }));
  vSky.position.set(0, 9.0, -13);
  const cobbleTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#334155'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 48) {
        c.fillStyle = ((x + y) % 64 === 0) ? '#475569' : '#3F4E63';
        c.fillRect(x + 3 + (y % 64 === 0 ? 12 : 0), y + 3, 42, 26);
      }
    }
  });
  cobbleTex.wrapS = cobbleTex.wrapT = THREE.RepeatWrapping; cobbleTex.repeat.set(6, 6);
  const vFloor = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.8 }));
  vFloor.rotation.x = -Math.PI / 2;
  villageWorld.add(vSky, vFloor);

  // Two Cozy Alpine Timber Chalets with Glowing Warm Windows & Red Pitched Roofs!
  function buildChalet(xPos) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.2), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 }));
    base.position.y = 1.3;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.5, 4), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.65 }));
    roof.rotation.y = Math.PI / 4; roof.position.y = 3.35;
    const winMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    const w1 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.65), winMat); w1.position.set(-0.55, 1.55, 1.12);
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.65), winMat); w2.position.set(0.55, 1.55, 1.12);
    g.add(base, roof, w1, w2);
    g.position.set(xPos, 0, -4.5);
    return g;
  }
  villageWorld.add(buildChalet(-2.1), buildChalet(2.1));

  // Crisp Village Welcome Sign ("WELCOME TO LIECHTENSTEIN · POP 35,000")
  const villSignTex = makeCanvasTexture(512, 160, (c, w, h) => {
    c.fillStyle = '#1D4ED8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#DC2626'; c.fillRect(0, h / 2, w, h / 2);
    c.strokeStyle = '#FACC15'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FFFFFF'; c.font = '900 36px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('LIECHTENSTEIN', w / 2, 62);
    c.fillStyle = '#FEF08A'; c.font = '900 28px "DejaVu Sans",sans-serif';
    c.fillText('NO ARMY SINCE 1868!', w / 2, 126);
  });
  const villSign = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), new THREE.MeshBasicMaterial({ map: villSignTex }));
  villSign.position.set(0, 4.75, -3.5);
  villageWorld.add(villSign);

  const villLead = createCinemaCharacter(SWISS_LEAD, 3.02);
  const villFarmer = createCinemaCharacter(FARMER_OPTS, 3.00);
  villageWorld.add(villLead, villFarmer);
  scene.add(villageWorld);

  // ============================================================================
  // WORLD 3: SUNNY DIPLOMATIC APOLOGY OFFICE (Shots 6, 7, 8)
  // ============================================================================
  const dipWorld = new THREE.Group();
  const dWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 })
  );
  dWall.position.set(0, 5.2, -3.4);
  const dFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.55 })
  );
  dFloor.rotation.x = -Math.PI / 2;
  dipWorld.add(dWall, dFloor);

  // Framed Swiss Flag (left) + Liechtenstein Flag (right) + "3RD TIME!" Chalkboard Banner!
  const swissFlagTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#DC2626'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFFFFF'; c.fillRect(100, 48, 56, 160); c.fillRect(48, 100, 160, 56);
    c.strokeStyle = '#1E293B'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
  });
  const liFlagTex = makeCanvasTexture(256, 180, (c, w, h) => {
    c.fillStyle = '#1D4ED8'; c.fillRect(0, 0, w, h / 2);
    c.fillStyle = '#DC2626'; c.fillRect(0, h / 2, w, h / 2);
    c.fillStyle = '#FACC15'; c.beginPath(); c.arc(58, 46, 20, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#1E293B'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
  });
  const fSwiss = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: swissFlagTex }));
  fSwiss.position.set(-1.15, 4.35, -3.32);
  const fLi = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.05), new THREE.MeshBasicMaterial({ map: liFlagTex }));
  fLi.position.set(1.15, 4.35, -3.32);

  const tallyTex = makeCanvasTexture(512, 120, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 8; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#FACC15'; c.font = '900 30px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('ACCIDENTAL INVASIONS: 3', w / 2, 72);
  });
  const tallySign = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 0.78), new THREE.MeshBasicMaterial({ map: tallyTex }));
  tallySign.position.set(0, 5.55, -3.30);
  dipWorld.add(fSwiss, fLi, tallySign);

  const dipGeneral = createCinemaCharacter(SWISS_LEAD, 3.05);
  const dipLi = createCinemaCharacter(DIPLOMAT_OPTS, 3.05);
  dipWorld.add(dipGeneral, dipLi);
  scene.add(dipWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (9 SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, p }) {
    passWorld.visible = (scIdx === 0 || scIdx === 1 || scIdx === 2 || scIdx === 5);
    villageWorld.visible = (scIdx === 3 || scIdx === 4);
    dipWorld.visible = (scIdx === 6 || scIdx === 7 || scIdx === 8);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0 || scIdx === 1 || scIdx === 2) {
      scene.background.setHex(0x132727);
      camera.fov = 47;
      camera.position.set(-0.15 + smoothP * 0.30, 2.55, 7.20 - smoothP * 0.40);
      camera.lookAt(0, 2.25, -0.5);
      accentLight.color.setHex(0x6ee7b7); accentLight.intensity = 12;

      const stride = p * 1.15;
      passLead.position.set(-0.65 + stride * 0.65, 0, 0.55);
      passTroop.position.set(-1.45 + stride * 0.55, 0, -0.25);
      passLead.animate(t, {
        turn: 0.65, emotion: scIdx === 2 ? 'skeptical' : 'deadpan',
        walkAmp: 0.78, walkPhase: t * 7.2,
        leftArm: 'hips', rightArm: 'hold_prop', heldProp: 'compass_map', heldHand: 'right',
      });
      passTroop.animate(t, {
        turn: 0.65, emotion: scIdx === 1 ? 'wince' : 'deadpan',
        walkAmp: 0.78, walkPhase: t * 7.2 + 1.2,
        leftArm: 'rest', rightArm: 'rest',
      });
    } else if (scIdx === 5) {
      // Shot 5: Embarrassed Swiss troops turn around and jog sheepishly back left to Switzerland!
      scene.background.setHex(0x16312d);
      camera.fov = 47;
      camera.position.set(0.20 - smoothP * 0.40, 2.55, 7.10 - smoothP * 0.35);
      camera.lookAt(0, 2.25, -0.5);
      passLead.position.set(0.85 - smoothP * 1.35, 0, 0.55);
      passTroop.position.set(1.55 - smoothP * 1.25, 0, -0.15);
      passLead.animate(t, {
        turn: -0.78, emotion: 'wince', sweat: true,
        walkAmp: 0.95, walkPhase: t * 10.5,
        leftArm: 'head_clutch', rightArm: 'rest',
      });
      passTroop.animate(t, {
        turn: -0.78, emotion: 'wide_shock', sweat: true,
        walkAmp: 0.95, walkPhase: t * 10.5 + 1.4,
        leftArm: 'rest', rightArm: 'rest',
      });
    } else if (scIdx === 3 || scIdx === 4) {
      scene.background.setHex(0x162638);
      camera.fov = 47;
      camera.position.set(0, 2.60, 7.25 - smoothP * 0.40);
      camera.lookAt(0, 2.45, -0.8);
      accentLight.color.setHex(0xfde047); accentLight.intensity = 14;

      villLead.position.set(-0.78, 0, 0.65);
      villFarmer.position.set(0.84, 0, 0.55);
      villLead.animate(t, {
        turn: 0.68,
        emotion: scIdx === 4 ? 'wide_shock' : 'skeptical',
        sweat: scIdx === 4,
        leftArm: 'hips', rightArm: 'hold_prop', heldProp: 'compass_map', heldHand: 'right',
      });
      villFarmer.animate(t, {
        turn: -0.68,
        emotion: 'happy_closed',
        leftArm: 'wave_off', rightArm: 'hips',
      });
    } else if (scIdx === 6 || scIdx === 7 || scIdx === 8) {
      scene.background.setHex(0x1e293b);
      camera.fov = scIdx === 8 ? 44 : 47;
      camera.position.set(0, 2.55, (scIdx === 8 ? 6.55 : 7.05) - smoothP * 0.35);
      camera.lookAt(0, 2.45, -0.5);
      accentLight.color.setHex(0xfef3c7); accentLight.intensity = 15;

      dipGeneral.position.set(-0.82, 0, 0.55);
      dipLi.position.set(0.82, 0, 0.55);
      dipGeneral.animate(t, {
        turn: 0.68,
        emotion: scIdx === 6 ? 'wince' : 'deadpan',
        sweat: true,
        leftArm: 'clasp', rightArm: scIdx === 6 ? 'salute' : 'clasp',
      });
      dipLi.animate(t, {
        turn: -0.68,
        emotion: 'happy_closed',
        leftArm: 'wave_off', rightArm: 'hips',
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 1 || scIdx === 2) {
      fx.drawRain(c, t, 42, -120);
      fx.drawGasClouds(c, t, 0.52, 'rgba(203, 213, 225, 0.36)');
    } else if (scIdx === 3 || scIdx === 4) {
      fx.drawRadialBloom(c, 320, 620, 320, 'rgba(253, 224, 71, 0.24)', 'rgba(234, 179, 8, 0.08)', 0.60);
    } else if (scIdx === 6 || scIdx === 7 || scIdx === 8) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.18)', 560, 1180, 0.03, t);
    }
  }

  return { render3D, renderOverlay };
}
