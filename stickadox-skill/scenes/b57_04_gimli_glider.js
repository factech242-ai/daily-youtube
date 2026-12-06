/**
 * FACTECK v12.0 — "The Pilot Who Landed A Dead Jet On A Racetrack" (1983 Gimli Glider)
 * Warm Golden-Hour Aviation Thriller across 4 Handcrafted 3D Worlds (9 Shots):
 *   1) Sunlit Airport Tarmac & Metric-vs-Pounds Fuel Truck
 *   2) 41,000ft Golden Sunset Sky & 3D Twin-Engine Boeing 767 (Engines Flame Out + Sideways Slip!)
 *   3) Boeing 767 Dark Glass Cockpit (All Displays Black, Calm Glider Captain Bob Pearson!)
 *   4) Sunlit Manitoba Asphalt Racetrack (Checkered Gantry, Tire Barriers, Spectators Diving Aside!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1e3a5f);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  const hemi = new THREE.HemisphereLight(0xffedd5, 0x1e293b, 1.15);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.1);
  keyLight.position.set(-5, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xf97316, 1.25);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0xfbbf24, 14, 24);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  const PILOT_OPTS = {
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#0F172A',
    epaulets: true, hatStyle: 'pilot_cap', mustache: true, hairColor: '#334155', badgeText: 'CAPT',
  };
  const COPILOT_OPTS = {
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#1E3A8A',
    epaulets: true, hatStyle: 'pilot_cap', glasses: true, hairColor: '#451A03', badgeText: 'F/O',
  };
  const CREW_OPTS = {
    shirtColor: '#EA580C', shirtShade: '#9A3412',
    hasBelt: true, hasButtons: false,
    hatStyle: 'hard_hat', hatColor: '#FACC15', hairColor: '#292524', badgeText: 'FUEL',
  };
  const FAN_OPTS = {
    shirtColor: '#DC2626', shirtShade: '#991B1B',
    hasBelt: true, hasButtons: false,
    hatStyle: 'beanie', hatColor: '#1E293B', hairColor: '#292524',
  };

  // Reusable 3D Boeing 767 Airliner Model!
  function buildBoeing767() {
    const g = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.25 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 });
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.44, 5.2, 20), whiteMat);
    fuse.rotation.z = Math.PI / 2;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 16), whiteMat);
    nose.scale.set(1.5, 1, 1); nose.position.x = 2.6;
    const tailCone = new THREE.Mesh(new THREE.ConeGeometry(0.44, 1.4, 16), whiteMat);
    tailCone.rotation.z = Math.PI / 2; tailCone.position.x = -3.2;
    // Red Canadian airline stripe & vertical tail fin!
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.45, 4.9, 20), redMat);
    stripe.rotation.z = Math.PI / 2; stripe.scale.set(1, 0.22, 1.02);
    const vFin = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 0.10), redMat);
    vFin.position.set(-2.55, 0.85, 0); vFin.rotation.z = 0.28;
    // Swept Wings
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.10, 3.1), whiteMat);
    wingL.position.set(0.1, -0.08, 1.65); wingL.rotation.y = -0.35;
    const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.10, 3.1), whiteMat);
    wingR.position.set(0.1, -0.08, -1.65); wingR.rotation.y = 0.35;
    const hStab = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 2.2), whiteMat);
    hStab.position.set(-2.7, 0.1, 0);
    // Twin Under-Wing Jet Engines
    const engL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.92, 14), metalMat);
    engL.rotation.z = Math.PI / 2; engL.position.set(0.45, -0.34, 1.25);
    const engR = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.92, 14), metalMat);
    engR.rotation.z = Math.PI / 2; engR.position.set(0.45, -0.34, -1.25);
    // Cockpit glass band
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.56), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    glass.position.set(2.55, 0.18, 0);
    g.add(fuse, nose, tailCone, stripe, vFin, wingL, wingR, hStab, engL, engR, glass);
    return g;
  }

  // ============================================================================
  // WORLD 1: SUNLIT AIRPORT FUEL TARMAC (Shot 1)
  // ============================================================================
  const tarmacWorld = new THREE.Group();
  const daySkyTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0284C7'); g.addColorStop(0.6, '#7DD3FC'); g.addColorStop(1, '#FEF3C7');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 6; i++) {
      c.beginPath(); c.ellipse(70 + i * 95, 110 + (i % 3) * 55, 85, 24, 0, 0, Math.PI * 2); c.fill();
    }
  });
  const tSky = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshBasicMaterial({ map: daySkyTex }));
  tSky.position.set(0, 8.5, -10);
  const tFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 18),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 })
  );
  tFloor.rotation.x = -Math.PI / 2;
  tarmacWorld.add(tSky, tFloor);

  // Red Airport Fuel Tanker Truck with giant "KG vs LBS" Confusion Gauge!
  const truckGrp = new THREE.Group();
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.85, 3.2, 18),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
  );
  tank.rotation.z = Math.PI / 2; tank.position.set(0, 1.55, 0);
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.55, 1.6), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  chassis.position.set(0, 0.65, 0);
  const gaugeTex = makeCanvasTexture(512, 200, (c, w, h) => {
    c.fillStyle = '#FEFCE8'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.fillStyle = '#DC2626'; c.font = '900 48px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('LBS  !=  KG !!', w / 2, 82);
    c.fillStyle = '#0F172A'; c.font = '900 38px "DejaVu Sans Mono",monospace';
    c.fillText('ONLY 45% FUEL', w / 2, 148);
  });
  const truckSign = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 1.05), new THREE.MeshBasicMaterial({ map: gaugeTex }));
  truckSign.position.set(0, 4.18, 0.25);
  const signPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  signPost.position.set(0, 2.75, 0.15);
  for (const wx of [-1.2, 1.2]) {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.8, 16), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    wh.rotation.x = Math.PI / 2; wh.position.set(wx, 0.42, 0);
    truckGrp.add(wh);
  }
  truckGrp.add(tank, chassis, signPost, truckSign);
  truckGrp.position.set(0, 0, -2.55);
  tarmacWorld.add(truckGrp);

  const tarCrew = createCinemaCharacter(CREW_OPTS, 3.00);
  const tarPilot = createCinemaCharacter(PILOT_OPTS, 3.05);
  tarCrew.position.set(-0.85, 0, 0.55);
  tarPilot.position.set(0.85, 0, 0.55);
  tarmacWorld.add(tarCrew, tarPilot);
  scene.add(tarmacWorld);

  // ============================================================================
  // WORLD 2: 41,000FT GOLDEN SUNSET CLOUDSCAPE EXTERIOR (Shots 0, 5)
  // ============================================================================
  const skyWorld = new THREE.Group();
  const sunsetTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0F172A'); g.addColorStop(0.38, '#1D4ED8'); g.addColorStop(0.72, '#F97316'); g.addColorStop(1, '#FDE047');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    const sg = c.createRadialGradient(256, 360, 18, 256, 360, 180);
    sg.addColorStop(0, '#FEFCE8'); sg.addColorStop(0.45, 'rgba(251,146,60,0.45)'); sg.addColorStop(1, 'rgba(251,146,60,0)');
    c.fillStyle = sg; c.fillRect(0, 160, w, 350);
  });
  const skyBg = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshBasicMaterial({ map: sunsetTex }));
  skyBg.position.set(0, 4.5, -18);
  skyWorld.add(skyBg);

  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffedd5, roughness: 0.9 });
  for (let i = 0; i < 12; i++) {
    const cl = new THREE.Mesh(new THREE.SphereGeometry(1.1 + (i % 3) * 0.45, 12, 10), cloudMat);
    cl.scale.set(1.8, 0.55, 1.0);
    cl.position.set(((i * 3.7) % 16) - 8, -0.8 + (i % 4) * 1.4, -8 - (i % 3) * 2.5);
    skyWorld.add(cl);
    clouds.push(cl);
  }

  const skyJet = buildBoeing767();
  skyJet.scale.setScalar(0.56);
  skyWorld.add(skyJet);
  scene.add(skyWorld);

  // ============================================================================
  // WORLD 3: BOEING 767 FLIGHT DECK COCKPIT (Shots 2, 3, 4)
  // ============================================================================
  const deckWorld = new THREE.Group();
  const dBack = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 })
  );
  dBack.position.set(0, 4.8, -3.2);
  deckWorld.add(dBack);

  // Wide Cockpit Windshield showing Golden Sunset Sky & Horizon!
  const windWin = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.65), new THREE.MeshBasicMaterial({ map: sunsetTex }));
  windWin.position.set(0, 4.28, -3.12);
  deckWorld.add(windWin);

  // Overhead Dynamic FUEL / ENGINE Warning Annunciator!
  const warnCanvas = document.createElement('canvas');
  warnCanvas.width = 512; warnCanvas.height = 104;
  const warnCtx = warnCanvas.getContext('2d');
  const warnTex = new THREE.CanvasTexture(warnCanvas);
  warnTex.colorSpace = THREE.SRGBColorSpace;
  function updateDeckBanner(mode) {
    const c = warnCtx, w = 512, h = 104;
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = mode === 'glide' ? '#38BDF8' : '#EF4444'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = mode === 'glide' ? '#7DD3FC' : '#EF4444';
    c.font = '900 36px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText(mode === 'glide' ? 'GLIDER MODE · 0 POWER' : 'FUEL ZERO · BOTH OUT!', w / 2, 66);
    warnTex.needsUpdate = true;
  }
  updateDeckBanner('out');
  const deckBanner = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 0.58), new THREE.MeshBasicMaterial({ map: warnTex }));
  deckBanner.position.set(0, 5.42, -3.05);
  deckWorld.add(deckBanner);

  // Foreground Flight Deck Dashboard & Dual Control Yokes!
  const dConsole = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.24, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 })
  );
  dConsole.position.set(0, 0.62, 1.15);
  deckWorld.add(dConsole);
  // Dead black avionics screens on dash
  for (const sx of [-1.0, 0, 1.0]) {
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.34, 0.08), new THREE.MeshBasicMaterial({ color: 0x020617 }));
    scr.position.set(sx, 1.38, 1.12); scr.rotation.x = -0.35;
    deckWorld.add(scr);
  }

  const deckCapt = createCinemaCharacter({ ...PILOT_OPTS, inBoat: true }, 3.05);
  const deckFO = createCinemaCharacter({ ...COPILOT_OPTS, inBoat: true }, 3.05);
  deckCapt.position.set(-0.78, 0.96, -0.30);
  deckFO.position.set(0.82, 0.96, -0.30);
  deckWorld.add(deckCapt, deckFO);
  scene.add(deckWorld);

  // ============================================================================
  // WORLD 4: SUNLIT MANITOBA RACETRACK LANDING (Shots 6, 7, 8)
  // ============================================================================
  const trackWorld = new THREE.Group();
  const rSky = new THREE.Mesh(new THREE.PlaneGeometry(42, 26), new THREE.MeshBasicMaterial({ map: daySkyTex }));
  rSky.position.set(0, 9.5, -14);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(44, 28), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 }));
  grass.rotation.x = -Math.PI / 2; grass.position.y = -0.03;
  const asphaltTex = makeCanvasTexture(256, 512, (c, w, h) => {
    c.fillStyle = '#334155'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FACC15';
    for (let y = 16; y < h; y += 64) c.fillRect(w / 2 - 8, y, 16, 36);
    // Red & white racetrack curbs along both edges!
    for (let y = 0; y < h; y += 48) {
      c.fillStyle = (y / 48) % 2 === 0 ? '#DC2626' : '#F8FAFC';
      c.fillRect(0, y, 20, 48); c.fillRect(w - 20, y, 20, 48);
    }
  });
  asphaltTex.wrapS = asphaltTex.wrapT = THREE.RepeatWrapping; asphaltTex.repeat.set(1, 4);
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 26), new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.8 }));
  runway.rotation.x = -Math.PI / 2;
  trackWorld.add(rSky, grass, runway);

  // Overhead Racetrack Start/Finish Gantry Bridge ("GIMLI DRAGWAY")!
  const gantryMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  for (const gx of [-2.45, 2.45]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.6, 0.24), gantryMat);
    post.position.set(gx, 2.3, -4.5);
    trackWorld.add(post);
  }
  const gantryTex = makeCanvasTexture(512, 128, (c, w, h) => {
    c.fillStyle = '#111827'; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) {
      c.fillStyle = (x / 32) % 2 === 0 ? '#FFFFFF' : '#111827';
      c.fillRect(x, 0, 32, 22); c.fillRect(x, h - 22, 32, 22);
    }
    c.fillStyle = '#FACC15'; c.font = '900 42px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('GIMLI RACETRACK', w / 2, 78);
  });
  const gantryBanner = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.95, 0.24), new THREE.MeshBasicMaterial({ map: gantryTex }));
  gantryBanner.position.set(0, 4.65, -4.5);
  trackWorld.add(gantryBanner);

  const trackJet = buildBoeing767();
  trackJet.scale.setScalar(0.58);
  trackWorld.add(trackJet);

  const trackFan = createCinemaCharacter(FAN_OPTS, 2.95);
  const trackCapt = createCinemaCharacter(PILOT_OPTS, 3.05);
  trackWorld.add(trackFan, trackCapt);
  scene.add(trackWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (9 SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, p }) {
    skyWorld.visible = (scIdx === 0 || scIdx === 5);
    tarmacWorld.visible = (scIdx === 1);
    deckWorld.visible = (scIdx === 2 || scIdx === 3 || scIdx === 4);
    trackWorld.visible = (scIdx === 6 || scIdx === 7 || scIdx === 8);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0 || scIdx === 5) {
      scene.background.setHex(0x1d4ed8);
      camera.fov = 45;
      camera.position.set(-0.2 + smoothP * 0.4, 2.55, 7.10 - smoothP * 0.55);
      camera.lookAt(0, 2.35, -3.5);
      accentLight.color.setHex(0xf97316); accentLight.intensity = 15;
      clouds.forEach((cl, i) => { cl.position.x = (((cl.position.x - 0.04 + 12) % 24) - 12); });
      if (scIdx === 0) {
        skyJet.position.set(-0.6 + smoothP * 1.2, 2.65 - smoothP * 0.45, -3.8);
        skyJet.rotation.set(0.08, -0.32, -0.14 - smoothP * 0.08);
      } else {
        // Dramatic 45-degree sideways "Forward Slip" glider bank!
        const slip = helpers.easeInOutCubic(p);
        skyJet.position.set(-0.3 + smoothP * 0.6, 2.85 - smoothP * 0.75, -3.6);
        skyJet.rotation.set(0.58 * slip, -0.52, -0.26);
      }
    } else if (scIdx === 1) {
      scene.background.setHex(0x38bdf8);
      camera.fov = 47;
      camera.position.set(0, 2.55, 7.10 - smoothP * 0.35);
      camera.lookAt(0, 2.35, -0.6);
      accentLight.color.setHex(0xfef3c7); accentLight.intensity = 14;
      tarCrew.animate(t, {
        turn: 0.65, emotion: 'happy_closed',
        leftArm: 'hips', rightArm: 'hold_prop', heldProp: 'clipboard', heldHand: 'right',
      });
      tarPilot.animate(t, {
        turn: -0.60, emotion: 'smug',
        leftArm: 'salute', rightArm: 'hips',
      });
    } else if (scIdx === 2 || scIdx === 3 || scIdx === 4) {
      scene.background.setHex(scIdx === 4 ? 0x0f1f33 : 0x1e0e14);
      camera.fov = 46;
      const shake = scIdx === 2 ? Math.sin(t * 40) * 0.05 : 0;
      camera.position.set(shake, 2.62, 6.75 - smoothP * 0.40);
      camera.lookAt(0, 2.52, -0.35);
      updateDeckBanner(scIdx === 4 ? 'glide' : 'out');
      accentLight.color.setHex(scIdx === 4 ? 0x38bdf8 : 0xef4444); accentLight.intensity = 15;

      deckCapt.animate(t, {
        turn: scIdx === 4 ? 0.35 : 0.15,
        emotion: scIdx === 4 ? 'smug' : (scIdx === 2 ? 'wide_shock' : 'deadpan'),
        sweat: scIdx !== 4,
        leftArm: scIdx === 4 ? 'grip_wheel' : 'head_clutch',
        rightArm: scIdx === 4 ? 'grip_wheel' : 'reach',
        wheelAngle: Math.sin(t * 2.5) * 0.45,
      });
      deckFO.animate(t, {
        turn: -0.55,
        emotion: scIdx === 2 ? 'teeth_panic' : (scIdx === 3 ? 'wince' : 'wide_shock'),
        sweat: true, tremble: scIdx === 2 ? 0.75 : 0.35,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
      });
    } else if (scIdx === 6) {
      // Shot 6: Racetrack fan waving checkered flag spots giant silent jet overhead!
      scene.background.setHex(0x38bdf8);
      camera.fov = 47;
      camera.position.set(0, 2.45, 7.15 - smoothP * 0.40);
      camera.lookAt(0, 2.35, -1.5);
      trackJet.visible = true; trackCapt.visible = false; trackFan.visible = true;
      trackJet.position.set(0, 3.65 - smoothP * 1.15, -7.8 + smoothP * 3.0);
      trackJet.rotation.set(0.08, -Math.PI / 2, -0.05);
      trackFan.position.set(0.45, 0, 0.85);
      trackFan.animate(t, {
        turn: -0.30, emotion: p > 0.35 ? 'wide_shock' : 'happy_closed',
        sweat: p > 0.35, eyeLookY: -0.45,
        leftArm: 'hips', rightArm: 'hold_prop', heldProp: 'flag', heldHand: 'right',
      });
    } else if (scIdx === 7) {
      // Shot 7: Jet touches down safely on racetrack while fan leaps aside!
      scene.background.setHex(0x38bdf8);
      camera.fov = 47;
      camera.position.set(0.15, 2.55, 7.35 - smoothP * 0.40);
      camera.lookAt(0, 2.0, -1.5);
      trackJet.visible = true; trackCapt.visible = false; trackFan.visible = true;
      const slideU = helpers.easeOutCubic(p);
      trackJet.position.set(0, 1.35 - slideU * 0.65, -7.2 + slideU * 5.2);
      trackJet.rotation.set(0, -Math.PI / 2, 0.08 * (1 - slideU));
      trackFan.position.set(0.55 + slideU * 1.05, 0, 1.15);
      trackFan.animate(t, {
        turn: 0.75, emotion: 'teeth_panic', sweat: true,
        walkAmp: 0.9, walkPhase: t * 11,
        leftArm: 'shield_blast', rightArm: 'shield_blast',
      });
    } else if (scIdx === 8) {
      // Shot 8: Safe Hero Finale — Captain Pearson standing proudly in front of parked 767 on racetrack!
      scene.background.setHex(0x38bdf8);
      camera.fov = 45;
      camera.position.set(0, 2.45, 6.45 - smoothP * 0.45);
      camera.lookAt(0, 2.25, -0.4);
      trackJet.visible = true; trackCapt.visible = true; trackFan.visible = false;
      trackJet.position.set(0.15, 0.72, -3.5);
      trackJet.rotation.set(0, -0.45, 0);
      trackCapt.position.set(0, 0, 0.75);
      trackCapt.animate(t, {
        turn: 0.10, emotion: 'proud',
        leftArm: 'hips', rightArm: 'salute',
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 5) {
      fx.drawRadialBloom(c, 540, 1180, 460, 'rgba(251, 146, 60, 0.30)', 'rgba(234, 88, 12, 0.10)', 0.65);
    } else if (scIdx === 2 && Math.sin(t * 14) > 0) {
      fx.drawRadialBloom(c, 540, 340, 440, 'rgba(239, 68, 68, 0.38)', 'rgba(220, 38, 38, 0.14)', 0.72);
    } else if (scIdx === 7 || scIdx === 8) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.20)', 560, 1200, 0.04, t);
    }
  }

  return { render3D, renderOverlay };
}
