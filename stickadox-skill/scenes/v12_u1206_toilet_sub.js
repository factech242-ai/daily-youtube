/**
 * FACTECK v12.0 — "Why One Flush Sank A German Submarine" (1945 U-1206 True Story)
 *
 * ZERO PowerPoint TV screens. ZERO flapping 17Hz mouths. ZERO generic box rooms.
 * 5 Handcrafted Cinematic 3D Worlds across 12 Fast Story Shots (~34s):
 *   1) Moonlit Stormy North Sea Exterior (3D U-1206 stealth hull, foaming waves, British patrol bomber, yellow lifeboat)
 *   2) Cylindrical Steel U-Boat Control Room (curved pressure hull + arched ribs, brass depth gauge, WC oval hatch, emergency lever)
 *   3) Cramped Checkered Submarine Toilet Room (3D porcelain marine toilet, brass plumbing, 3 spoked 3D valve wheels, pressurized geyser!)
 *   4) 3D Hull & Ocean Cross-Section Cutaway (crushing deep sea -> red sliding sea-valve -> curved brass pipe blasting upward!)
 *   5) Below-Deck Submarine Battery Vault (metal grate waterfall -> sparking lead-acid battery cells -> toxic neon-green chlorine gas!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1628);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  // Studio warm-vs-cool cinema lighting rig
  const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x0f172a, 1.05);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.05);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.15);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0x38bdf8, 12, 24);
  accentLight.position.set(0, 4.5, 2.5);
  scene.add(accentLight);

  // ── SHARED PROCEDURAL TEXTURES (Rich Steel, Rivets, Checkered Grate, Analog Gauges, Ocean) ──
  const rivetSteelTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#334155'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 128) {
      c.fillStyle = (y / 128) % 2 === 0 ? '#374860' : '#2E3D52';
      c.fillRect(0, y, w, 128);
      c.strokeStyle = '#1E293B'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      for (let x = 20; x < w; x += 48) {
        c.fillStyle = '#1E293B'; c.beginPath(); c.arc(x, y + 14, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#64748B'; c.beginPath(); c.arc(x - 1, y + 13, 3.5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#1E293B'; c.beginPath(); c.arc(x, y + 114, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#64748B'; c.beginPath(); c.arc(x - 1, y + 113, 3.5, 0, Math.PI * 2); c.fill();
      }
    }
    // Subtle brushed rust & wear streaks
    c.fillStyle = 'rgba(120, 53, 15, 0.14)';
    for (let i = 0; i < 18; i++) {
      c.fillRect((i * 89) % w, (i * 53) % h, 14, 48 + (i % 3) * 24);
    }
  });
  rivetSteelTex.wrapS = rivetSteelTex.wrapT = THREE.RepeatWrapping;
  rivetSteelTex.repeat.set(3, 2);

  const grateFloorTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#475569'; c.lineWidth = 10;
    for (let i = 0; i <= w; i += 32) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
    }
    c.fillStyle = '#64748B';
    for (let x = 16; x < w; x += 32) {
      for (let y = 16; y < h; y += 32) {
        c.fillRect(x - 4, y - 4, 8, 8);
      }
    }
  });
  grateFloorTex.wrapS = grateFloorTex.wrapT = THREE.RepeatWrapping;
  grateFloorTex.repeat.set(6, 6);

  const checkerTileTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#334155';
    c.fillRect(0, 0, w / 2, h / 2);
    c.fillRect(w / 2, h / 2, w / 2, h / 2);
    c.strokeStyle = '#1E293B'; c.lineWidth = 4;
    c.strokeRect(0, 0, w, h);
  });
  checkerTileTex.wrapS = checkerTileTex.wrapT = THREE.RepeatWrapping;
  checkerTileTex.repeat.set(5, 5);

  const depthGaugeTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FEF3C7'; c.beginPath(); c.arc(128, 128, 112, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#B45309'; c.lineWidth = 14; c.stroke();
    // Red danger arc
    c.strokeStyle = '#DC2626'; c.lineWidth = 14;
    c.beginPath(); c.arc(128, 128, 88, -0.4, 0.9); c.stroke();
    // Ticks
    c.strokeStyle = '#0F172A'; c.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      const a = -Math.PI * 1.2 + (i / 11) * Math.PI * 1.6;
      c.beginPath();
      c.moveTo(128 + Math.cos(a) * 76, 128 + Math.sin(a) * 76);
      c.lineTo(128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96);
      c.stroke();
    }
    c.fillStyle = '#0F172A'; c.font = '900 28px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('DEPTH', 128, 92);
    c.fillStyle = '#DC2626'; c.font = '900 34px "DejaVu Sans Mono",monospace';
    c.fillText('200 FT', 128, 184);
    // Needle pointing deep into red zone
    c.strokeStyle = '#DC2626'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(128, 128); c.lineTo(202, 118); c.stroke();
    c.fillStyle = '#0F172A'; c.beginPath(); c.arc(128, 128, 12, 0, Math.PI * 2); c.fill();
  });

  const signPlateTex = makeCanvasTexture(512, 200, (c, w, h) => {
    c.fillStyle = '#FACC15'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827'; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16);
    // Hazard stripes top & bottom
    c.fillStyle = '#111827';
    for (let x = 0; x < w; x += 48) { c.fillRect(x, 8, 24, 20); c.fillRect(x + 24, h - 28, 24, 20); }
    c.fillStyle = '#111827'; c.textAlign = 'center';
    c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif';
    c.fillText('WARNING · WC', w / 2, 92);
    c.fillStyle = '#B91C1C'; c.font = '900 34px "DejaVu Sans",sans-serif';
    c.fillText('CALL SPECIALIST!', w / 2, 146);
  });

  // Reusable 3D Spoked Valve Wheel builder!
  function buildValveWheel(colorHex, radius = 0.42) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.45, roughness: 0.3 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.065, 12, 24), mat);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.14, 14), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 }));
    hub.rotation.x = Math.PI / 2;
    g.add(rim, hub);
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, radius * 1.9, 8), mat);
      sp.rotation.z = (i * Math.PI) / 4;
      g.add(sp);
    }
    return g;
  }

  // Character base definitions (consistent across ALL 5 worlds!)
  const CAPTAIN_OPTS = {
    shirtColor: '#1E293B', shirtShade: '#0F172A', beltColor: '#111827',
    hasBelt: true, hasButtons: true, epaulets: true,
    hatStyle: 'captain_cap', hatColor: '#F8FAFC', hatAccent: '#FACC15',
    mustache: true, hairColor: '#292524', badgeText: 'CAPT',
  };
  const MECH_OPTS = {
    shirtColor: '#475569', shirtShade: '#334155', stripeColor: '#CBD5E1',
    hasBelt: true, hasButtons: false, epaulets: false,
    hatStyle: 'beanie', hatColor: '#1D4ED8', glasses: true,
    hairColor: '#451A03', badgeText: 'SPEC',
  };

  // ============================================================================
  // WORLD 1: MOONLIT STORMY NORTH SEA EXTERIOR (Shots 0, 9, 10, 11)
  // ============================================================================
  const seaWorld = new THREE.Group();
  const skyTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#071024');
    g.addColorStop(0.55, '#132744');
    g.addColorStop(1, '#1E3A5F');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Moonlit cloud streaks
    c.fillStyle = 'rgba(148, 163, 184, 0.14)';
    for (let i = 0; i < 9; i++) {
      c.beginPath(); c.ellipse((i * 85) % w, 120 + (i % 4) * 55, 110, 22, 0, 0, Math.PI * 2); c.fill();
    }
    // Crisp glowing full moon
    const mg = c.createRadialGradient(360, 115, 12, 360, 115, 110);
    mg.addColorStop(0, '#FEFCE8'); mg.addColorStop(0.32, '#E0F2FE'); mg.addColorStop(1, 'rgba(224,242,254,0)');
    c.fillStyle = mg; c.fillRect(220, 0, 280, 240);
    c.fillStyle = '#FEFCE8'; c.beginPath(); c.arc(360, 115, 34, 0, Math.PI * 2); c.fill();
  });
  const skyBack = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshBasicMaterial({ map: skyTex }));
  skyBack.position.set(0, 10.5, -18);
  seaWorld.add(skyBack);

  const oceanTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#0C3454'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      c.fillStyle = y % 48 === 0 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.35)';
      c.fillRect(0, y, w, 10);
    }
    c.fillStyle = 'rgba(224, 242, 254, 0.26)';
    for (let i = 0; i < 40; i++) {
      c.fillRect((i * 73) % w, (i * 41) % h, 42 + (i % 4) * 18, 4);
    }
  });
  oceanTex.wrapS = oceanTex.wrapT = THREE.RepeatWrapping;
  oceanTex.repeat.set(8, 8);
  const oceanPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 42),
    new THREE.MeshStandardMaterial({ map: oceanTex, roughness: 0.38, metalness: 0.25 })
  );
  oceanPlane.rotation.x = -Math.PI / 2;
  oceanPlane.position.y = 0;
  seaWorld.add(oceanPlane);

  // Rolling 3D dark wave ridges for cinematic parallax!
  const waveRidges = [];
  for (let i = 0; i < 5; i++) {
    const wr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.55, 26, 12),
      new THREE.MeshStandardMaterial({ color: 0x0e3b5e, roughness: 0.35, metalness: 0.2 })
    );
    wr.rotation.z = Math.PI / 2;
    wr.position.set(0, -0.18, -7.5 + i * 3.2);
    seaWorld.add(wr);
    waveRidges.push(wr);
  }

  // Detailed 3D German U-1206 Submarine Model!
  const uboat = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.38 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 });
  const mainHull = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.88, 6.2, 20), hullMat);
  mainHull.rotation.z = Math.PI / 2;
  const bowCone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 2.2, 20), hullMat);
  bowCone.rotation.z = Math.PI / 2; bowCone.position.x = -4.2;
  const sternCone = new THREE.Mesh(new THREE.ConeGeometry(0.88, 2.0, 20), hullMat);
  sternCone.rotation.z = -Math.PI / 2; sternCone.position.x = 4.1;
  const deckTop = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.22, 0.85), darkSteel);
  deckTop.position.y = 0.72;
  // Conning Tower + stenciled "U-1206" badge + Periscope
  const tower = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.35, 0.72), hullMat);
  tower.position.set(-0.25, 1.38, 0);
  const uNumTex = makeCanvasTexture(256, 96, (c, w, h) => {
    c.fillStyle = '#334155'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#F8FAFC'; c.font = '900 54px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('U-1206', w / 2, 68);
  });
  const uBadge = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.52), new THREE.MeshBasicMaterial({ map: uNumTex }));
  uBadge.position.set(-0.25, 1.48, 0.37);
  const periscope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.15, 10), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8 }));
  periscope.position.set(-0.55, 2.45, 0);
  const foamWake = new THREE.Mesh(
    new THREE.RingGeometry(0.6, 2.8, 24),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  foamWake.rotation.x = -Math.PI / 2; foamWake.position.set(-0.5, 0.08, 0);
  uboat.add(mainHull, bowCone, sternCone, deckTop, tower, uBadge, periscope, foamWake);
  uboat.position.set(0.3, 0.15, -3.5);
  seaWorld.add(uboat);

  // 3D British Twin-Engine Patrol Bomber with nacelles, spinning props & RAF roundels (Shot 9!)
  const bomber = new THREE.Group();
  const planeMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.3 });
  const pFuse = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 3.0, 12), planeMat);
  pFuse.rotation.z = Math.PI / 2;
  const pWing = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 4.8), planeMat);
  const pTail = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.72, 0.08), planeMat);
  pTail.position.set(1.35, 0.36, 0);
  const roundelL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.10, 16), new THREE.MeshBasicMaterial({ color: 0x2563eb }));
  roundelL.position.set(0, -0.02, 1.65);
  const roundelLIn = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  roundelLIn.position.set(0, -0.02, 1.65);
  const roundelR = roundelL.clone(); roundelR.position.z = -1.65;
  const roundelRIn = roundelLIn.clone(); roundelRIn.position.z = -1.65;
  for (const ez of [-0.95, 0.95]) {
    const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 10), darkSteel);
    eng.rotation.z = Math.PI / 2; eng.position.set(-0.25, -0.10, ez);
    const prop = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
    prop.rotation.y = Math.PI / 2; prop.position.set(-0.70, -0.10, ez);
    bomber.add(eng, prop);
  }
  bomber.add(pFuse, pWing, pTail, roundelL, roundelLIn, roundelR, roundelRIn);
  bomber.position.set(-2.5, 6.4, -5.5);
  bomber.visible = false;
  seaWorld.add(bomber);

  // 3D Yellow Rubber Lifeboat with real front-rim occlusion so characters sit INSIDE the boat!
  const lifeboat = new THREE.Group();
  const raftMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42 });
  const raftRim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.42, 14, 28), raftMat);
  raftRim.rotation.x = Math.PI / 2; raftRim.scale.set(1.25, 0.72, 1);
  raftRim.position.y = 0.25;
  const raftFloor = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.18, 24), new THREE.MeshStandardMaterial({ color: 0xa16207 }));
  raftFloor.scale.set(1.18, 1, 0.68); raftFloor.position.y = -0.15;
  lifeboat.add(raftRim, raftFloor);
  const boatCapt = createCinemaCharacter({ ...CAPTAIN_OPTS, inBoat: true }, 2.75);
  boatCapt.position.set(0.68, -0.42, -0.05);
  const boatMech = createCinemaCharacter({ ...MECH_OPTS, inBoat: true }, 2.65);
  boatMech.position.set(-0.72, -0.42, -0.05);
  lifeboat.add(boatCapt, boatMech);
  lifeboat.position.set(0, 0.35, 1.45);
  lifeboat.visible = false;
  seaWorld.add(lifeboat);

  scene.add(seaWorld);

  // ============================================================================
  // WORLD 2: CYLINDRICAL RIVETED STEEL U-BOAT CONTROL ROOM (Shots 1, 2, 8)
  // ============================================================================
  const ctrlWorld = new THREE.Group();
  const hullCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 5.2, 18, 28, 1, true),
    new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65, metalness: 0.35, side: THREE.BackSide })
  );
  hullCyl.rotation.x = Math.PI / 2;
  hullCyl.position.set(0, 3.2, -1);
  ctrlWorld.add(hullCyl);

  const backBulkhead = new THREE.Mesh(
    new THREE.CircleGeometry(5.4, 28),
    new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65, metalness: 0.35 })
  );
  backBulkhead.position.set(0, 3.2, -5.2);
  ctrlWorld.add(backBulkhead);

  const ironDeck = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 16),
    new THREE.MeshStandardMaterial({ map: grateFloorTex, roughness: 0.55, metalness: 0.45 })
  );
  ironDeck.rotation.x = -Math.PI / 2;
  ctrlWorld.add(ironDeck);

  for (let rz = -4.2; rz <= 3.0; rz += 2.2) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(4.95, 0.18, 10, 28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.4 })
    );
    rib.position.set(0, 3.2, rz);
    ctrlWorld.add(rib);
  }

  const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
  for (const lz of [-3.0, 0.2]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), lampBulbMat);
    lamp.position.set(0, 6.25, lz);
    ctrlWorld.add(lamp);
  }
  const alarmBeaconMat = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });
  const alarmBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.32, 14), alarmBeaconMat);
  alarmBeacon.position.set(0, 5.85, -4.85);
  ctrlWorld.add(alarmBeacon);

  const periCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 7.5, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.78, roughness: 0.22 })
  );
  periCol.position.set(-2.35, 3.75, -1.6);
  ctrlWorld.add(periCol);

  const gaugeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.96, 0.18, 28),
    new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.75, roughness: 0.28 })
  );
  gaugeMesh.rotation.x = Math.PI / 2;
  gaugeMesh.position.set(-1.15, 4.15, -5.05);
  const gaugeFace = new THREE.Mesh(new THREE.CircleGeometry(0.84, 28), new THREE.MeshBasicMaterial({ map: depthGaugeTex }));
  gaugeFace.position.set(-1.15, 4.15, -4.95);
  ctrlWorld.add(gaugeMesh, gaugeFace);

  const wcDoor = new THREE.Group();
  wcDoor.position.set(1.45, 2.35, -5.02);
  const doorOuter = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 3.65, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 })
  );
  const wcSignTex = makeCanvasTexture(256, 128, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FACC15'; c.font = '900 72px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('WC', w / 2, 88);
  });
  const wcBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.46), new THREE.MeshBasicMaterial({ map: wcSignTex }));
  wcBadge.position.set(0, 0.95, 0.10);
  const doorWheel = buildValveWheel(0x94a3b8, 0.34);
  doorWheel.position.set(-0.42, -0.15, 0.16);
  wcDoor.add(doorOuter, wcBadge, doorWheel);
  ctrlWorld.add(wcDoor);

  // Emergency Blow Ballast Lever Pedestal positioned cleanly inside 9:16 safe margin!
  const leverPed = new THREE.Group();
  leverPed.position.set(1.02, 0, 0.85);
  const pedBox = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.55, 0.72), darkSteel);
  pedBox.position.y = 0.775;
  const blowSignTex = makeCanvasTexture(256, 96, (c, w, h) => {
    c.fillStyle = '#DC2626'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFFFFF'; c.font = '900 30px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('BLOW TANKS', w / 2, 60);
  });
  const blowSign = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.28), new THREE.MeshBasicMaterial({ map: blowSignTex }));
  blowSign.position.set(0, 1.25, 0.38);
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, 1.55, 0);
  const leverRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.95, 10), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8 }));
  leverRod.position.y = 0.45;
  const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.25 }));
  leverKnob.position.y = 0.95;
  leverPivot.add(leverRod, leverKnob);
  leverPed.add(pedBox, blowSign, leverPivot);
  ctrlWorld.add(leverPed);

  const ctrlMech = createCinemaCharacter(MECH_OPTS, 3.00);
  ctrlMech.position.set(-0.98, 0, 0.45);
  const ctrlCapt = createCinemaCharacter(CAPTAIN_OPTS, 3.18);
  ctrlCapt.position.set(0.88, 0, 0.55);
  ctrlWorld.add(ctrlMech, ctrlCapt);
  ctrlWorld.visible = false;
  scene.add(ctrlWorld);

  // ============================================================================
  // WORLD 3: SUBMARINE TOILET ROOM WITH 3D PORCELAIN TOILET & 3 VALVES (Shots 3, 4, 6)
  // ============================================================================
  const wcWorld = new THREE.Group();
  const wcFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshStandardMaterial({ map: checkerTileTex, roughness: 0.4, metalness: 0.15 })
  );
  wcFloor.rotation.x = -Math.PI / 2;
  wcWorld.add(wcFloor);

  const wcBack = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 9),
    new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.6, metalness: 0.35 })
  );
  wcBack.position.set(0, 4.5, -2.6);
  const wcLeft = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65 }));
  wcLeft.rotation.y = Math.PI / 2; wcLeft.position.set(-3.4, 4.5, 1.5);
  const wcRight = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65 }));
  wcRight.rotation.y = -Math.PI / 2; wcRight.position.set(3.4, 4.5, 1.5);
  const wcCeil = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  wcCeil.rotation.x = Math.PI / 2; wcCeil.position.set(0, 7.2, 0);
  wcWorld.add(wcBack, wcLeft, wcRight, wcCeil);

  // Unblocked Yellow Bulkhead Warning Plate mounted cleanly ABOVE all pipes!
  const warnPlate = new THREE.Mesh(new THREE.PlaneGeometry(2.40, 0.94), new THREE.MeshBasicMaterial({ map: signPlateTex }));
  warnPlate.position.set(0.35, 4.48, -2.28);
  wcWorld.add(warnPlate);

  // Brass & Copper Plumbing Manifold stopping cleanly below the warning plate (zero occlusion!)
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.75, roughness: 0.25 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.7, roughness: 0.3 });
  const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 4.4, 14), brassMat);
  pipeH.rotation.z = Math.PI / 2; pipeH.position.set(0.35, 3.25, -2.35);
  const pipeV1 = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 3.25, 14), copperMat);
  pipeV1.position.set(0.75, 1.62, -2.35);
  const pipeV2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.25, 14), brassMat);
  pipeV2.position.set(-0.25, 1.62, -2.35);
  // Standoff stem projecting the HERO RED VALVE out toward the Captain's hands!
  const redStem = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.65, 12), copperMat);
  redStem.rotation.x = Math.PI / 2; redStem.position.set(0.68, 1.98, -1.55);
  wcWorld.add(pipeH, pipeV1, pipeV2, redStem);

  const valveYellow = buildValveWheel(0xfacc15, 0.32);
  valveYellow.position.set(-0.45, 3.25, -2.14);
  const valveBlue = buildValveWheel(0x38bdf8, 0.32);
  valveBlue.position.set(0.45, 3.25, -2.14);
  // HERO RED SEA-VALVE positioned at exact Captain chest/hand reach height!
  const valveRed = buildValveWheel(0xef4444, 0.42);
  valveRed.position.set(0.68, 1.98, -0.72);
  wcWorld.add(valveYellow, valveBlue, valveRed);

  // 3D Sculpted Porcelain Submarine Toilet
  const toilet = new THREE.Group();
  toilet.position.set(1.18, 0, -0.55);
  const porcMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.08 });
  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.65, 18), porcMat);
  tBase.position.y = 0.325;
  const tBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.32, 0.48, 20), porcMat);
  tBowl.position.y = 0.85;
  const tWater = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  tWater.rotation.x = -Math.PI / 2; tWater.position.y = 1.095;
  const tTank = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.95, 0.42), porcMat);
  tTank.position.set(0, 1.48, -0.45);
  const tLid = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.08, 20), porcMat);
  tLid.rotation.x = Math.PI / 2 - 0.15; tLid.position.set(0, 1.45, -0.22);
  toilet.add(tBase, tBowl, tWater, tTank, tLid);
  wcWorld.add(toilet);

  const geyserCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.34, 6.2, 18),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.88 })
  );
  geyserCol.position.set(1.18, 4.15, -0.55);
  const geyserCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 6.2, 14),
    new THREE.MeshBasicMaterial({ color: 0xf0f9ff })
  );
  geyserCore.position.set(1.18, 4.15, -0.55);
  const floodWater = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.65, 10),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.72, roughness: 0.15 })
  );
  floodWater.position.set(0, -0.35, 0);
  geyserCol.visible = false; geyserCore.visible = false; floodWater.visible = false;
  wcWorld.add(geyserCol, geyserCore, floodWater);

  const wcCapt = createCinemaCharacter(CAPTAIN_OPTS, 3.10);
  wcCapt.position.set(-0.45, 0, 0.55);
  wcWorld.add(wcCapt);
  wcWorld.visible = false;
  scene.add(wcWorld);

  // ============================================================================
  // WORLD 4: 3D HULL & NORTH SEA CROSS-SECTION CUTAWAY (Shot 5 — Re-Hook!)
  // ============================================================================
  const cutWorld = new THREE.Group();
  const deepSeaTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0284C7'); g.addColorStop(0.5, '#0369A1'); g.addColorStop(1, '#082F49');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(224,242,254,0.28)';
    for (let i = 0; i < 36; i++) {
      c.beginPath(); c.arc((i * 73) % w, (i * 59) % h, 5 + (i % 5) * 3, 0, Math.PI * 2); c.fill();
    }
  });
  // Left half strictly bright North Sea cutaway; Right half riveted steel submarine hull interior!
  const deepSeaBg = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 14), new THREE.MeshBasicMaterial({ map: deepSeaTex }));
  deepSeaBg.position.set(-3.15, 3.2, -2.8);
  const subInnerBg = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 14), new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65 }));
  subInnerBg.position.set(2.35, 3.2, -2.8);
  const hullDivider = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 11.5, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.75, roughness: 0.35 })
  );
  hullDivider.position.set(-0.40, 3.2, -2.0);
  // Brass Intake Pipe cutting straight through hull into upward toilet riser
  const cutPipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 2.8, 16), brassMat);
  cutPipeH.rotation.z = Math.PI / 2; cutPipeH.position.set(0.05, 2.15, -1.6);
  const cutPipeV = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 4.4, 16), brassMat);
  cutPipeV.position.set(1.25, 4.15, -1.6);
  // Pressurized translucent water stream core filling the pipes!
  const streamH = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.8, 12), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
  streamH.rotation.z = Math.PI / 2; streamH.position.set(0.05, 2.15, -1.25);
  const streamV = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 4.4, 12), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
  streamV.position.set(1.25, 4.15, -1.25);
  // Sliding Red Sea-Valve Gate inside the hull!
  const seaGate = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 1.15, 0.85),
    new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.4, roughness: 0.3 })
  );
  seaGate.position.set(-0.40, 2.15, -1.10);
  const jetBolts = [];
  for (let i = 0; i < 8; i++) {
    const jb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14 + (i % 3) * 0.04, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    cutWorld.add(jb);
    jetBolts.push(jb);
  }
  const seaLblTex = makeCanvasTexture(384, 180, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#FFFFFF'; c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('NORTH SEA', w / 2, 62);
    c.fillStyle = '#FACC15'; c.font = '900 38px "DejaVu Sans Mono",monospace';
    c.fillText('200 FT DEEP', w / 2, 118);
    c.fillStyle = '#BAE6FD'; c.font = '900 32px "DejaVu Sans",sans-serif';
    c.fillText('100 PSI →', w / 2, 164);
  });
  const seaLbl = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 1.05), new THREE.MeshBasicMaterial({ map: seaLblTex, transparent: true }));
  seaLbl.position.set(-1.55, 4.55, -1.2);
  cutWorld.add(deepSeaBg, subInnerBg, hullDivider, cutPipeH, cutPipeV, streamH, streamV, seaGate, seaLbl);
  cutWorld.visible = false;
  scene.add(cutWorld);

  // ============================================================================
  // WORLD 5: BELOW-DECK SUBMARINE BATTERY VAULT (Shot 7)
  // ============================================================================
  const batWorld = new THREE.Group();
  const batFloor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ color: 0x111a2c, roughness: 0.65 }));
  batFloor.rotation.x = -Math.PI / 2;
  const batWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ map: rivetSteelTex, roughness: 0.65 }));
  batWall.position.set(0, 4.5, -3.4);
  const ceilGrate = new THREE.Mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ map: grateFloorTex, roughness: 0.5, metalness: 0.5, side: THREE.DoubleSide }));
  ceilGrate.rotation.x = Math.PI / 2; ceilGrate.position.set(0, 5.4, -0.6);
  const hvTex = makeCanvasTexture(512, 128, (c, w, h) => {
    c.fillStyle = '#FACC15'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#111827'; c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('HIGH VOLTAGE BATTERIES', w / 2, 80);
  });
  const hvSign = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 0.62), new THREE.MeshBasicMaterial({ map: hvTex }));
  hvSign.position.set(0, 3.85, -3.28);
  batWorld.add(batFloor, batWall, ceilGrate, hvSign);

  const batTerminals = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const cell = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 1.55, 1.02),
        new THREE.MeshStandardMaterial({ color: 0x263449, roughness: 0.4, metalness: 0.35 })
      );
      cell.position.set(-1.55 + col * 1.04, 0.78, -1.55 + row * 1.38);
      const busbar = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.14), copperMat);
      busbar.position.set(cell.position.x, 1.62, cell.position.z);
      const term = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.26, 12),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0x4ade80, emissiveIntensity: 0.65, metalness: 0.7 })
      );
      term.position.set(cell.position.x, 1.74, cell.position.z);
      batWorld.add(cell, busbar, term);
      batTerminals.push(term);
    }
  }
  const fallStreams = [];
  for (let i = 0; i < 4; i++) {
    const fs = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.14, 3.8, 10),
      new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.68 })
    );
    fs.position.set(-1.1 + i * 0.74, 3.65, -0.45);
    batWorld.add(fs);
    fallStreams.push(fs);
  }
  batWorld.visible = false;
  scene.add(batWorld);

  // ============================================================================
  // CINEMATIC 12-SHOT DIRECTOR & NATURAL ACTING CHOREOGRAPHY
  // ============================================================================
  function render3D({ scIdx, t, sceneT, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const outP = helpers.easeOutCubic(p);

    seaWorld.visible = [0, 9, 10, 11].includes(scIdx);
    ctrlWorld.visible = [1, 2, 8].includes(scIdx);
    wcWorld.visible = [3, 4, 6].includes(scIdx);
    cutWorld.visible = scIdx === 5;
    batWorld.visible = scIdx === 7;

    if (scIdx === 0) {
      scene.background.setHex(0x0b1628);
      camera.fov = 48;
      camera.position.set(-0.9 + smoothP * 0.85, 3.05 - smoothP * 0.25, 9.2 - smoothP * 1.1);
      camera.lookAt(0, 1.45, -3.5);
      bomber.visible = false; lifeboat.visible = false; uboat.visible = true;
      uboat.position.set(0.3 - smoothP * 0.75, 0.14 + Math.sin(t * 2.2) * 0.10, -3.5);
      uboat.rotation.set(Math.sin(t * 1.8) * 0.03, 0.22, Math.cos(t * 2.0) * 0.03);
      oceanTex.offset.x = t * 0.18;
      accentLight.color.setHex(0x60a5fa); accentLight.intensity = 10;
    } else if (scIdx === 1) {
      scene.background.setHex(0x111a2b);
      camera.fov = 48;
      camera.position.set(0, 2.75, 7.25 - smoothP * 0.45);
      camera.lookAt(0, 2.70, -2.5);
      leverPed.visible = false;
      alarmBeaconMat.color.setHex(0x7f1d1d);
      lampBulbMat.color.setHex(0xfef3c7);
      accentLight.color.setHex(0xfde68a); accentLight.intensity = 12;

      ctrlMech.position.set(-0.92, 0, 0.55);
      ctrlCapt.position.set(0.88, 0, 0.65);
      ctrlMech.animate(t, {
        turn: 0.65, emotion: 'skeptical', sweat: true,
        leftArm: 'hold_prop', heldProp: 'manual', heldHand: 'left',
        rightArm: 'point', rightBlend: helpers.smoothstep(0.08, 0.32, p), pointAngle: -0.78,
        eyeLookX: 0.35, eyeLookY: -0.35,
      });
      ctrlCapt.animate(t, {
        turn: -0.65, emotion: 'smug',
        leftArm: 'hips', rightArm: 'wave_off', rightBlend: helpers.smoothstep(0.18, 0.45, p),
        torsoLean: -0.05,
      });
    } else if (scIdx === 2) {
      scene.background.setHex(0x111a2b);
      camera.fov = 42;
      camera.position.set(0.10, 2.58, 5.25 - smoothP * 0.35);
      camera.lookAt(0.05, 2.48, 0.3);
      leverPed.visible = false;
      alarmBeaconMat.color.setHex(0x7f1d1d);
      accentLight.color.setHex(0xfde68a); accentLight.intensity = 12;

      ctrlMech.position.set(-0.78, 0, 0.55);
      ctrlCapt.position.set(0.74, 0, 0.60);
      ctrlMech.animate(t, {
        turn: 0.72, emotion: 'wide_shock', sweat: true,
        leftArm: 'hold_prop', rightArm: 'hold_prop', heldProp: 'manual', heldHand: 'both',
        torsoLean: 0.06,
      });
      ctrlCapt.animate(t, {
        turn: -0.35 + smoothP * 0.70,
        emotion: 'smug',
        leftArm: 'crossed', rightArm: 'crossed',
        eyeLookX: 0.55,
      });
    } else if (scIdx === 3) {
      scene.background.setHex(0x141d2e);
      camera.fov = 47;
      camera.position.set(0.15, 2.65, 6.15 - smoothP * 0.35);
      camera.lookAt(0.25, 2.48, -1.2);
      geyserCol.visible = false; geyserCore.visible = false; floodWater.visible = false;
      valveRed.rotation.z = 0;
      accentLight.color.setHex(0xfef08a); accentLight.intensity = 13;

      const walkU = helpers.easeOutCubic(helpers.clamp(p / 0.52, 0, 1));
      const isWalking = p < 0.52;
      wcCapt.position.set(-1.55 + walkU * 1.05, 0, 0.35);
      wcCapt.animate(t, {
        turn: 0.72,
        emotion: p < 0.55 ? 'smug' : 'skeptical',
        walkPhase: walkU * Math.PI * 3.0,
        walkAmp: isWalking ? (1 - walkU * 0.3) : 0,
        leftArm: isWalking ? 'rest' : 'hips',
        rightArm: isWalking ? 'rest' : 'hips',
        eyeLookX: 0.65, eyeLookY: -0.15,
      });
    } else if (scIdx === 4) {
      // SHOT 4: Exact hand-on-wheel alignment! Captain leans in and cranks the 3D red spoked valve wheel!
      scene.background.setHex(0x141d2e);
      camera.fov = 41;
      camera.position.set(0.18, 2.45, 4.55 - smoothP * 0.42);
      camera.lookAt(0.22, 2.25, -0.8);
      geyserCol.visible = false; geyserCore.visible = false; floodWater.visible = false;
      accentLight.color.setHex(0xf87171); accentLight.intensity = 13;

      const crank = helpers.easeInOutCubic(helpers.clamp((p - 0.14) / 0.76, 0, 1));
      const wheelRot = crank * Math.PI * 1.65;
      valveRed.rotation.z = -wheelRot;
      wcCapt.position.set(-0.18, 0, -0.52);
      wcCapt.animate(t, {
        turn: 0.85,
        emotion: p < 0.68 ? 'smug' : 'wince',
        torsoLean: 0.08 + crank * 0.08,
        leftArm: 'grip_wheel', rightArm: 'grip_wheel',
        wheelAngle: wheelRot,
        eyeLookX: 0.5, eyeLookY: -0.05,
      });
    } else if (scIdx === 5) {
      // SHOT 5 (RE-HOOK): Crisp Split-World Hull Cross-Section Cutaway!
      scene.background.setHex(0x072038);
      camera.fov = 48;
      camera.position.set(-0.15, 3.15, 7.65 - smoothP * 0.45);
      camera.lookAt(-0.15, 2.95, -1.6);
      const gateOpen = helpers.easeOutCubic(helpers.clamp((p - 0.08) / 0.32, 0, 1));
      seaGate.position.y = 2.15 + gateOpen * 1.25;
      streamH.visible = gateOpen > 0.18;
      streamV.visible = gateOpen > 0.28;
      accentLight.color.setHex(0x38bdf8); accentLight.intensity = 14;

      jetBolts.forEach((jb, i) => {
        const u = ((t * 1.9 + i / jetBolts.length) % 1);
        if (gateOpen < 0.18) {
          jb.position.set(-2.1 - (i % 3) * 0.4, 2.15 + Math.sin(t * 5 + i) * 0.16, -1.1);
        } else if (u < 0.55) {
          const hu = u / 0.55;
          jb.position.set(-2.2 + hu * 3.45, 2.15 + Math.sin(u * 25 + i) * 0.10, -1.1);
        } else {
          const vu = (u - 0.55) / 0.45;
          jb.position.set(1.25 + Math.sin(u * 28 + i) * 0.10, 2.15 + vu * 4.4, -1.1);
        }
      });
    } else if (scIdx === 6) {
      // SHOT 6: Bathroom Geyser Climax — Captain fully inside 9:16 frame recoiling from pressurized geyser!
      scene.background.setHex(0x0c243c);
      camera.fov = 48;
      const shakeX = Math.sin(t * 42) * 0.06 * (1 - p * 0.5);
      const shakeY = Math.cos(t * 36) * 0.04 * (1 - p * 0.5);
      camera.position.set(0.10 + shakeX, 2.60 + shakeY, 6.75 - smoothP * 0.20);
      camera.lookAt(0.15, 2.40, -0.8);

      const blastU = helpers.easeOutCubic(helpers.clamp(p / 0.22, 0, 1));
      geyserCol.visible = true; geyserCore.visible = true; floodWater.visible = true;
      geyserCol.scale.set(1 + Math.sin(t * 30) * 0.14, blastU, 1 + Math.sin(t * 30) * 0.14);
      geyserCore.scale.set(1, blastU, 1);
      floodWater.position.y = -0.35 + outP * 0.85;
      accentLight.color.setHex(0x38bdf8); accentLight.intensity = 15;

      wcCapt.position.set(-0.28 - outP * 0.44, 0, 0.55);
      wcCapt.animate(t, {
        turn: 0.72,
        emotion: p < 0.35 ? 'wince' : 'teeth_panic',
        sweat: true,
        torsoLean: -0.20 * blastU,
        crouch: 0.24 * blastU,
        leftArm: 'shield_blast', rightArm: 'shield_blast',
        tremble: 0.80,
      });
    } else if (scIdx === 7) {
      scene.background.setHex(0x082218);
      camera.fov = 47;
      camera.position.set(0.20 - smoothP * 0.30, 3.25 - smoothP * 0.35, 5.95 - smoothP * 0.30);
      camera.lookAt(0, 1.75, -1.2);
      fallStreams.forEach((fs, i) => { fs.scale.x = 0.85 + Math.sin(t * 22 + i) * 0.25; });
      batTerminals.forEach((tm, i) => {
        const spark = Math.sin(t * 28 + i * 2.1) > 0.25;
        tm.material.emissive.setHex(spark ? 0x4ade80 : 0x38bdf8);
        tm.material.emissiveIntensity = spark ? 1.5 : 0.45;
      });
      accentLight.color.setHex(0x4ade80); accentLight.intensity = 16;
    } else if (scIdx === 8) {
      // SHOT 8: Control Room Chaos — Uncropped BLOW TANKS lever, coughing Mechanic & panicked Captain!
      scene.background.setHex(0x0c2419);
      camera.fov = 48;
      camera.position.set(0.08, 2.65, 7.25 - smoothP * 0.30);
      camera.lookAt(0.08, 2.45, -0.5);
      leverPed.visible = true;
      const alarmFlash = Math.sin(t * 14) > 0;
      alarmBeaconMat.color.setHex(alarmFlash ? 0xef4444 : 0x450a0a);
      lampBulbMat.color.setHex(0x86efac);
      accentLight.color.setHex(alarmFlash ? 0xef4444 : 0x4ade80); accentLight.intensity = 15;

      const pull = helpers.easeInOutCubic(helpers.clamp((p - 0.16) / 0.44, 0, 1));
      leverPivot.rotation.z = -0.35 + pull * 1.15;

      ctrlMech.position.set(-1.02, 0, 0.55);
      ctrlCapt.position.set(0.20, 0, 0.65);
      ctrlMech.animate(t, {
        turn: 0.45, emotion: 'choking', greenTint: 1, crouch: 0.16,
        leftArm: 'cover_nose', rightArm: 'cover_nose', tremble: 0.55,
      });
      ctrlCapt.animate(t, {
        turn: 0.72, emotion: 'teeth_panic', greenTint: 1, sweat: true,
        torsoLean: 0.10 * pull,
        leftArm: 'hips', rightArm: 'pull_lever', leverPull: pull, tremble: 0.75,
      });
    } else if (scIdx === 9) {
      scene.background.setHex(0x132642);
      camera.fov = 48;
      camera.position.set(0.25, 3.10, 8.65 - smoothP * 0.45);
      camera.lookAt(0, 2.35, -3.8);
      uboat.visible = true; bomber.visible = true; lifeboat.visible = false;
      const breach = helpers.easeOutBack(helpers.clamp(p / 0.55, 0, 1));
      uboat.position.set(-0.35, -0.45 + breach * 1.15, -3.6);
      uboat.rotation.set(0.05, 0.18, -0.28 + breach * 0.10);
      bomber.position.set(-3.8 + p * 7.6, 5.75 - Math.sin(p * Math.PI) * 0.75, -5.6);
      bomber.rotation.set(0.32, 0.15, -0.18);
      oceanTex.offset.x = t * 0.25;
      accentLight.color.setHex(0xf97316); accentLight.intensity = 13;
    } else if (scIdx === 10 || scIdx === 11) {
      scene.background.setHex(0x0f223b);
      const isTight = scIdx === 11;
      camera.fov = isTight ? 39 : 46;
      camera.position.set(isTight ? 0.52 : 0, isTight ? 2.10 : 2.45, (isTight ? 5.25 : 6.95) - smoothP * 0.35);
      camera.lookAt(isTight ? 0.52 : 0, 1.75, 0.5);
      uboat.visible = true; bomber.visible = false; lifeboat.visible = true;
      const sinkP = scIdx === 10 ? p * 0.55 : 0.55 + p * 0.45;
      uboat.position.set(-0.2, 0.55 - sinkP * 1.65, -5.5);
      uboat.rotation.set(0, 0.25, 0.52 + sinkP * 0.25);

      lifeboat.position.set(0, 0.35 + Math.sin(t * 2.4) * 0.08, 1.45);
      lifeboat.rotation.z = Math.sin(t * 1.9) * 0.04;
      oceanTex.offset.x = t * 0.10;
      accentLight.color.setHex(0x93c5fd); accentLight.intensity = 11;

      boatMech.animate(t, {
        turn: 0.78, emotion: 'angry',
        leftArm: 'crossed', rightArm: 'crossed',
        eyeLookX: 0.65,
      });
      boatCapt.animate(t, {
        turn: scIdx === 10 ? 0.35 : -0.10,
        emotion: scIdx === 10 ? 'wide_shock' : 'wince',
        sweat: true,
        leftArm: 'clasp', rightArm: 'clasp',
        eyeLookX: 0.75, eyeLookY: -0.15,
      });
    }

    if (seaWorld.visible) {
      waveRidges.forEach((wr, i) => {
        wr.position.y = -0.22 + Math.sin(t * 2.2 + i * 1.3) * 0.14;
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 9) {
      fx.drawRain(c, t, 46, -150);
      fx.drawRadialBloom(c, 740, 320, 320, 'rgba(224, 242, 254, 0.26)', 'rgba(56, 189, 248, 0.10)', 0.65);
      if (scIdx === 9) {
        fx.drawRadialBloom(c, 540, 520, 380, 'rgba(249, 115, 22, 0.34)', 'rgba(239, 68, 68, 0.14)', 0.75);
      }
    } else if (scIdx === 1 || scIdx === 2) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.18)', 580, 1150, 0.05, t);
      fx.drawDustMotes(c, t, 18, 'rgba(254, 243, 199, 0.42)');
    } else if (scIdx === 3 || scIdx === 4) {
      fx.drawGodRays(c, 540, 50, scIdx === 4 ? 'rgba(248, 113, 113, 0.18)' : 'rgba(254, 243, 199, 0.16)', 520, 1100, 0.04, t);
    } else if (scIdx === 5) {
      fx.drawRadialBloom(c, 540, 960, 420, 'rgba(56, 189, 248, 0.32)', 'rgba(14, 165, 233, 0.14)', 0.70);
    } else if (scIdx === 6) {
      fx.drawWaterSpray(c, 690, 820, t, 48);
      fx.drawRadialBloom(c, 680, 840, 420, 'rgba(224, 242, 254, 0.36)', 'rgba(56, 189, 248, 0.18)', 0.75);
    } else if (scIdx === 7) {
      fx.drawElectricArcs(c, 540, 1080, t, 6, '#38BDF8');
      fx.drawGasClouds(c, t, 0.95, 'rgba(74, 222, 128, 0.56)');
      fx.drawRadialBloom(c, 540, 1060, 460, 'rgba(74, 222, 128, 0.36)', 'rgba(34, 197, 94, 0.14)', 0.72);
    } else if (scIdx === 8) {
      fx.drawGasClouds(c, t, 1.15, 'rgba(74, 222, 128, 0.52)');
      if (Math.sin(t * 14) > 0) {
        fx.drawRadialBloom(c, 540, 260, 460, 'rgba(239, 68, 68, 0.42)', 'rgba(220, 38, 38, 0.14)', 0.75);
      }
    } else if (scIdx === 10 || scIdx === 11) {
      fx.drawRain(c, t, 28, -90);
    }
  }

  return { render3D, renderOverlay };
}
