/**
 * FACTECK v12.0 — "The Conman Who Sold The Eiffel Tower Twice" (1925 Victor Lustig Paris Heist)
 * Golden Sunset Paris & Crimson-Gold 1925 Luxury Hotel across 3 Handcrafted 3D Worlds (9 Shots):
 *   1) Golden-Hour Paris Champ de Mars & Iconic 3D Lattice Eiffel Tower!
 *   2) Ornate Crimson-and-Gold 1925 Hotel Crillon Suite (top-hat Victor Lustig + gullible beret scrap dealer handing over cash briefcase!)
 *   3) 1925 Parisian Steam Train Platform (Lustig escaping smugly with cash suitcase while shocked dealer realizes the tower is still standing!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a1810);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  const hemi = new THREE.HemisphereLight(0xfef3c7, 0x29150b, 1.15);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xffe7b3, 2.15);
  keyLight.position.set(-5, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.25);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0xfbbf24, 14, 24);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  const LUSTIG_OPTS = {
    shirtColor: '#1E293B', shirtShade: '#0F172A',
    hasBelt: true, hasButtons: true, hasTie: true, tieColor: '#DC2626',
    hatStyle: 'top_hat', hatColor: '#111827', hatAccent: '#DC2626',
    mustache: true, hairColor: '#1E293B', badgeText: 'VIP',
  };
  const DEALER_OPTS = {
    shirtColor: '#78350F', shirtShade: '#451A03',
    hasBelt: true, hasButtons: true,
    hatStyle: 'beret', hatColor: '#7F1D1D', glasses: true, mustache: true, hairColor: '#451A03',
  };

  // Reusable 3D Stylized Eiffel Tower Model!
  function buildEiffelTower() {
    const g = new THREE.Group();
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x785a40, metalness: 0.65, roughness: 0.4 });
    // 4 Slanted Corner Legs
    for (const [lx, lz] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.4, 0.28), ironMat);
      leg.position.set(lx * 0.72, 1.1, lz * 0.72);
      leg.rotation.z = lx > 0 ? 0.24 : -0.24;
      leg.rotation.x = lz > 0 ? -0.24 : 0.24;
      g.add(leg);
    }
    // 1st & 2nd Observation Decks
    const d1 = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 1.75), ironMat); d1.position.y = 2.05;
    const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 1.9, 4), ironMat); mid.rotation.y = Math.PI / 4; mid.position.y = 3.1;
    const d2 = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.18, 1.02), ironMat); d2.position.y = 4.05;
    // Iconic Tapering Spire + Top Antenna!
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.42, 2.5, 4), ironMat); spire.rotation.y = Math.PI / 4; spire.position.y = 5.3;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.85, 8), ironMat); tip.position.y = 6.85;
    g.add(d1, mid, d2, spire, tip);
    return g;
  }

  // ============================================================================
  // WORLD 1: GOLDEN SUNSET PARIS & 3D EIFFEL TOWER (Shots 0, 1, 6, 7)
  // ============================================================================
  const parisWorld = new THREE.Group();
  const parisSkyTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4C1D95'); g.addColorStop(0.42, '#BE185D'); g.addColorStop(0.75, '#F59E0B'); g.addColorStop(1, '#FEF08A');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const sg = c.createRadialGradient(256, 360, 16, 256, 360, 190);
    sg.addColorStop(0, '#FEFCE8'); sg.addColorStop(0.4, 'rgba(253,224,71,0.45)'); sg.addColorStop(1, 'rgba(253,224,71,0)');
    c.fillStyle = sg; c.fillRect(0, 150, w, 362);
  });
  const pSky = new THREE.Mesh(new THREE.PlaneGeometry(42, 30), new THREE.MeshBasicMaterial({ map: parisSkyTex }));
  pSky.position.set(0, 9.5, -14);
  const pGround = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 24),
    new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 })
  );
  pGround.rotation.x = -Math.PI / 2;
  const pWalk = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 22),
    new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85 })
  );
  pWalk.rotation.x = -Math.PI / 2; pWalk.position.y = 0.02;
  parisWorld.add(pSky, pGround, pWalk);

  const eiffel = buildEiffelTower();
  eiffel.position.set(0, 0, -5.8);
  eiffel.scale.setScalar(0.88);
  parisWorld.add(eiffel);

  // Dynamic Hanging "FOR SALE — SCRAP METAL!" Sign on Eiffel Tower (visible in Shot 0 & Shot 7!)
  const saleTex = makeCanvasTexture(512, 140, (c, w, h) => {
    c.fillStyle = '#FEFCE8'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#DC2626'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.fillStyle = '#DC2626'; c.font = '900 38px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('FOR SALE · SCRAP!', w / 2, 70);
    c.fillStyle = '#111827'; c.font = '900 28px "DejaVu Sans",sans-serif';
    c.fillText('PARIS · 1925', w / 2, 114);
  });
  const saleSign = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 0.78), new THREE.MeshBasicMaterial({ map: saleTex }));
  saleSign.position.set(0, 4.95, -3.95);
  parisWorld.add(saleSign);

  const parisLustig = createCinemaCharacter(LUSTIG_OPTS, 3.05);
  const parisDealer = createCinemaCharacter(DEALER_OPTS, 3.00);
  parisWorld.add(parisLustig, parisDealer);
  scene.add(parisWorld);

  // ============================================================================
  // WORLD 2: ORNATE CRIMSON & GOLD 1925 HOTEL CRILLON SUITE (Shots 2, 3, 4)
  // ============================================================================
  const hotelWorld = new THREE.Group();
  const wallDamaskTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#5B111A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(250, 204, 21, 0.35)'; c.lineWidth = 5;
    for (let x = 24; x < w; x += 128) c.strokeRect(x, 24, 80, h - 48);
  });
  wallDamaskTex.wrapS = wallDamaskTex.wrapT = THREE.RepeatWrapping; wallDamaskTex.repeat.set(3, 1.5);
  const hWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ map: wallDamaskTex, roughness: 0.65 }));
  hWall.position.set(0, 5.2, -3.5);
  const hFloor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.55 }));
  hFloor.rotation.x = -Math.PI / 2;
  hotelWorld.add(hWall, hFloor);

  // Framed Gold Hotel Header Plaque ("HOTEL DE CRILLON · SECRET AUCTION")
  const hotelSignTex = makeCanvasTexture(512, 130, (c, w, h) => {
    c.fillStyle = '#1E1B18'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FACC15'; c.font = '900 34px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('HOTEL DE CRILLON', w / 2, 56);
    c.fillStyle = '#FEF3C7'; c.font = '800 26px "DejaVu Sans",sans-serif';
    c.fillText('SECRET TOWER AUCTION', w / 2, 102);
  });
  const hotelSign = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.84), new THREE.MeshBasicMaterial({ map: hotelSignTex }));
  hotelSign.position.set(0, 4.78, -3.40);
  hotelWorld.add(hotelSign);

  // Polished Mahogany Deal Table
  const dealTable = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 1.24, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x3b1f0e, roughness: 0.45 })
  );
  dealTable.position.set(0, 0.62, 0.85);
  hotelWorld.add(dealTable);

  const htLustig = createCinemaCharacter({ ...LUSTIG_OPTS, inBoat: true }, 3.05);
  const htDealer = createCinemaCharacter({ ...DEALER_OPTS, inBoat: true }, 3.00);
  htLustig.position.set(-0.82, 0.94, -0.15);
  htDealer.position.set(0.84, 0.94, -0.15);
  hotelWorld.add(htLustig, htDealer);
  scene.add(hotelWorld);

  // ============================================================================
  // WORLD 3: 1925 PARISIAN STEAM TRAIN ESCAPE PLATFORM (Shots 5, 8)
  // ============================================================================
  const trainWorld = new THREE.Group();
  const tWall = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 })
  );
  tWall.position.set(0, 5.5, -5.5);
  const tFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
  );
  tFloor.rotation.x = -Math.PI / 2;
  trainWorld.add(tWall, tFloor);

  // Hanging Overhead Station Departure Board ("PARIS --> VIENNA") cleanly above Lustig's top hat!
  const destTex = makeCanvasTexture(512, 110, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = '#FACC15'; c.font = '900 36px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('PARIS  -->  VIENNA', w / 2, 70);
  });
  const destSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.72), new THREE.MeshBasicMaterial({ map: destTex }));
  destSign.position.set(0, 4.78, -2.55);
  trainWorld.add(destSign);

  // Vintage Dark Green & Gold Steam Train Express Car!
  const trainCar = new THREE.Group();
  const carBody = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 2.4, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.45, metalness: 0.3 })
  );
  carBody.position.y = 1.65;
  const carRoof = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.28, 1.9), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  carRoof.position.y = 2.95;
  for (let wx = -2.1; wx <= 2.1; wx += 1.4) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.75), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    win.position.set(wx, 1.55, 0.92);
    trainCar.add(win);
  }
  trainCar.add(carBody, carRoof);
  trainCar.position.set(0, 0, -2.55);
  trainWorld.add(trainCar);

  const trLustig = createCinemaCharacter(LUSTIG_OPTS, 3.05);
  trainWorld.add(trLustig);
  scene.add(trainWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (9 SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, p }) {
    parisWorld.visible = (scIdx === 0 || scIdx === 1 || scIdx === 6 || scIdx === 7);
    hotelWorld.visible = (scIdx === 2 || scIdx === 3 || scIdx === 4);
    trainWorld.visible = (scIdx === 5 || scIdx === 8);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0 || scIdx === 1 || scIdx === 7) {
      scene.background.setHex(0x4c1d95);
      camera.fov = 47;
      camera.position.set(-0.15 + smoothP * 0.30, 2.55, 7.25 - smoothP * 0.45);
      camera.lookAt(0, 2.45, -1.8);
      accentLight.color.setHex(0xfbbf24); accentLight.intensity = 15;
      saleSign.visible = (scIdx === 0 || scIdx === 7);
      parisLustig.visible = true; parisDealer.visible = false;
      parisLustig.position.set(scIdx === 7 ? -0.35 + smoothP * 0.55 : 0, 0, 0.65);
      parisLustig.animate(t, {
        turn: scIdx === 1 ? -0.25 : 0.25,
        emotion: 'smug',
        walkAmp: scIdx === 7 ? 0.65 : 0, walkPhase: t * 6.8,
        leftArm: 'hips',
        rightArm: scIdx === 1 ? 'hold_prop' : 'point',
        pointAngle: -0.42,
        heldProp: scIdx === 1 ? 'paper_slip' : null, heldHand: 'right',
      });
    } else if (scIdx === 6) {
      // Shot 6: Humiliated scrap dealer staring up at the still-standing Eiffel Tower!
      scene.background.setHex(0x3b185f);
      camera.fov = 46;
      camera.position.set(0, 2.50, 6.95 - smoothP * 0.35);
      camera.lookAt(0, 2.45, -1.5);
      saleSign.visible = false;
      parisLustig.visible = false; parisDealer.visible = true;
      parisDealer.position.set(0, 0, 0.72);
      parisDealer.animate(t, {
        turn: -0.15, emotion: 'wince', sweat: true,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
      });
    } else if (scIdx === 2 || scIdx === 3 || scIdx === 4) {
      scene.background.setHex(0x2a0a0f);
      camera.fov = 46;
      camera.position.set(0, 2.65, 6.85 - smoothP * 0.40);
      camera.lookAt(0, 2.55, -0.4);
      accentLight.color.setHex(0xfacc15); accentLight.intensity = 15;

      htLustig.animate(t, {
        turn: 0.68,
        emotion: scIdx === 4 ? 'happy_closed' : 'smug',
        leftArm: 'hips',
        rightArm: scIdx === 3 ? 'point' : 'hold_prop',
        pointAngle: -0.12,
        heldProp: scIdx === 4 ? 'briefcase' : 'paper_slip', heldHand: 'right',
      });
      htDealer.animate(t, {
        turn: -0.68,
        emotion: scIdx === 4 ? 'proud' : 'wide_shock',
        leftArm: scIdx === 4 ? 'hold_prop' : 'clasp',
        rightArm: 'hips',
        heldProp: scIdx === 4 ? 'cash_bag' : null, heldHand: 'left',
      });
    } else if (scIdx === 5 || scIdx === 8) {
      scene.background.setHex(0x111827);
      camera.fov = 47;
      camera.position.set(-0.2 + smoothP * 0.4, 2.50, 7.10 - smoothP * 0.40);
      camera.lookAt(0, 2.30, -0.6);
      accentLight.color.setHex(0xfde047); accentLight.intensity = 14;
      trainCar.position.x = -0.35 + smoothP * 1.15;

      trLustig.position.set(-0.65 + smoothP * 1.45, 0, 0.65);
      trLustig.animate(t, {
        turn: 0.72, emotion: 'smug',
        walkAmp: 0.85, walkPhase: t * 8.5,
        leftArm: 'wave_off', rightArm: 'hold_prop',
        heldProp: 'briefcase', heldHand: 'right',
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 1 || scIdx === 6 || scIdx === 7) {
      fx.drawRadialBloom(c, 540, 1020, 460, 'rgba(253, 224, 71, 0.30)', 'rgba(245, 158, 11, 0.10)', 0.66);
      fx.drawDustMotes(c, t, 18, 'rgba(254, 240, 138, 0.45)');
    } else if (scIdx === 2 || scIdx === 3 || scIdx === 4) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.22)', 560, 1150, 0.02, t);
    } else if (scIdx === 5 || scIdx === 8) {
      fx.drawGasClouds(c, t, 0.55, 'rgba(226, 232, 240, 0.38)');
    }
  }

  return { render3D, renderOverlay };
}
