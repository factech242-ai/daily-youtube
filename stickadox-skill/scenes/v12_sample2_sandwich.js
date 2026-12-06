/**
 * FACTECK v12.0 — "Why NASA Banned Sandwiches In Space Forever" (1965 Gemini 3 True Story)
 *
 * ZERO PowerPoint wall slides. ZERO flapping 17Hz mouths. ZERO generic box rooms.
 * 6 Handcrafted Cinematic 3D Worlds across 10 Fast Story Shots (~38s):
 *   1) Cape Canaveral Suit-Up Hall (checkered floor, launchpad window with Titan II rocket, Inspector + Young sneaking sandwich into suit pocket!)
 *   2) Earth Orbit Exterior (starfield, glowing blue curved 3D Earth with clouds, conical Gemini 3 spacecraft gliding in orbit!)
 *   3) Gemini 3 Dual-Seat Spaceship Cockpit (curved gunmetal capsule, orbital window, 3D toggle switches, Young biting sandwich as Grissom stares in shock!)
 *   4) Macro Zero-G Exposed Electronics Panel (3D toggle switches, copper relays, tumbling rye crumbs triggering cyan short-circuit arcs!)
 *   5) 1965 Houston Mission Control (green orbital trajectory consoles, headset Flight Director clutching his head in disbelief!)
 *   6) Modern Zero-G Space Station Galley (round Earth cupola window, bolted "NO BREAD · TORTILLAS ONLY" plate, astronauts floating weightlessly eating foil tortillas!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1628);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  // Studio warm-vs-cool lighting rig
  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.1);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.05);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.2);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0x38bdf8, 13, 24);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  // ── SHARED PROCEDURAL TEXTURES ──
  const checkerFloorTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#334155';
    c.fillRect(0, 0, w / 2, h / 2);
    c.fillRect(w / 2, h / 2, w / 2, h / 2);
    c.strokeStyle = '#94A3B8'; c.lineWidth = 4; c.strokeRect(0, 0, w, h);
  });
  checkerFloorTex.wrapS = checkerFloorTex.wrapT = THREE.RepeatWrapping;
  checkerFloorTex.repeat.set(6, 6);

  const hullPanelTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 128) {
      c.fillStyle = (y / 128) % 2 === 0 ? '#273549' : '#1E293B';
      c.fillRect(0, y, w, 128);
      c.strokeStyle = '#0F172A'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      for (let x = 24; x < w; x += 64) {
        c.fillStyle = '#475569'; c.beginPath(); c.arc(x, y + 16, 4.5, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(x, y + 112, 4.5, 0, Math.PI * 2); c.fill();
      }
    }
  });
  hullPanelTex.wrapS = hullPanelTex.wrapT = THREE.RepeatWrapping;
  hullPanelTex.repeat.set(3, 2);

  const issWallTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#94A3B8'; c.lineWidth = 6;
    for (let y = 0; y < h; y += 128) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
    for (let x = 0; x < w; x += 128) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke();
    }
    // Blue NASA handrail accents
    c.fillStyle = '#2563EB';
    c.fillRect(28, 56, 72, 14); c.fillRect(284, 312, 72, 14);
  });
  issWallTex.wrapS = issWallTex.wrapT = THREE.RepeatWrapping;
  issWallTex.repeat.set(3, 2);

  // Consistent Cast Across ALL Worlds!
  const YOUNG_OPTS = {
    shirtColor: '#F1F5F9', shirtShade: '#CBD5E1',
    hasButtons: false, hasBelt: false, collarRing: true, nasaPatch: true,
    hairStyle: 'tuft', hairColor: '#451A03',
  };
  const GRISSOM_OPTS = {
    shirtColor: '#E2E8F0', shirtShade: '#94A3B8',
    hasButtons: false, hasBelt: false, collarRing: true, nasaPatch: true,
    hairStyle: 'parted', hairColor: '#292524', mustache: true,
  };
  const INSPECTOR_OPTS = {
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#1E293B',
    glasses: true, hairStyle: 'parted', hairColor: '#334155', badgeText: 'NASA',
  };
  const DIRECTOR_OPTS = {
    shirtColor: '#FEF3C7', shirtShade: '#D6C7A3',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#B91C1C',
    headset: true, mustache: true, hairStyle: 'parted', hairColor: '#1E293B', badgeText: 'FLIGHT',
  };

  // ============================================================================
  // WORLD 1: CAPE CANAVERAL SUIT-UP & LAUNCH CORRIDOR (Shots 0, 1)
  // ============================================================================
  const padWorld = new THREE.Group();
  const padWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6 })
  );
  padWall.position.set(0, 5.2, -3.5);
  const padFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ map: checkerFloorTex, roughness: 0.45 })
  );
  padFloor.rotation.x = -Math.PI / 2;
  padWorld.add(padWall, padFloor);

  // Panoramic Glass Launchpad Window showing Titan II Gemini Rocket on Gantry at Florida Dawn!
  const padWinTex = makeCanvasTexture(512, 384, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0EA5E9'); g.addColorStop(0.62, '#7DD3FC'); g.addColorStop(1, '#FDE68A');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Warm clouds
    c.fillStyle = 'rgba(255,255,255,0.65)';
    c.beginPath(); c.ellipse(110, 140, 75, 22, 0, 0, Math.PI * 2); c.ellipse(390, 110, 88, 26, 0, 0, Math.PI * 2); c.fill();
    // Red Launch Gantry Tower
    c.strokeStyle = '#DC2626'; c.lineWidth = 8;
    c.strokeRect(180, 90, 52, 260);
    for (let y = 90; y < 350; y += 44) {
      c.beginPath(); c.moveTo(180, y); c.lineTo(232, y + 44); c.moveTo(232, y); c.lineTo(180, y + 44); c.stroke();
    }
    // Gleaming White Titan II + Dark Gemini Capsule Rocket!
    c.fillStyle = '#F8FAFC'; c.strokeStyle = '#1E293B'; c.lineWidth = 5;
    c.fillRect(256, 126, 42, 224); c.strokeRect(256, 126, 42, 224);
    c.fillStyle = '#1E293B';
    c.beginPath(); c.moveTo(256, 126); c.lineTo(277, 64); c.lineTo(298, 126); c.closePath(); c.fill();
    // Launch pad horizon & vapor plumes
    c.fillStyle = '#334155'; c.fillRect(0, 344, w, 40);
    c.strokeStyle = '#334155'; c.lineWidth = 18; c.strokeRect(0, 0, w, h);
  });
  const padWin = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.9), new THREE.MeshBasicMaterial({ map: padWinTex }));
  padWin.position.set(0, 3.65, -3.42);
  padWorld.add(padWin);

  // Overhead NASA Cape Canaveral Header Plaque
  const padSignTex = makeCanvasTexture(512, 116, (c, w, h) => {
    c.fillStyle = '#1E3A8A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#F8FAFC'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FFFFFF'; c.font = '900 32px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('NASA · GEMINI 3 LAUNCH', w / 2, 70);
  });
  const padSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.78), new THREE.MeshBasicMaterial({ map: padSignTex }));
  padSign.position.set(0, 5.58, -3.40);
  padWorld.add(padSign);

  // Side NASA Gear Lockers framing corridor
  const lockerMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.45 });
  for (const lx of [-2.85, 2.85]) {
    const lk = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 1.1), lockerMat);
    lk.position.set(lx, 1.8, -2.55);
    padWorld.add(lk);
  }

  // Characters in Launch Corridor: Inspector (left) + Astronaut John Young (right)
  const padInspector = createCinemaCharacter(INSPECTOR_OPTS, 3.05);
  const padYoung = createCinemaCharacter(YOUNG_OPTS, 3.05);
  padWorld.add(padInspector, padYoung);
  scene.add(padWorld);

  // ============================================================================
  // WORLD 2: EARTH ORBIT EXTERIOR (Shot 2)
  // ============================================================================
  const orbitWorld = new THREE.Group();
  const starTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#030712'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const sx = (i * 97 + 19) % w;
      const sy = (i * 137 + 43) % h;
      const r = (i % 4 === 0) ? 2.6 : 1.3;
      c.fillStyle = i % 7 === 0 ? '#BAE6FD' : '#FFFFFF';
      c.beginPath(); c.arc(sx, sy, r, 0, Math.PI * 2); c.fill();
    }
  });
  const starBg = new THREE.Mesh(new THREE.PlaneGeometry(46, 38), new THREE.MeshBasicMaterial({ map: starTex }));
  starBg.position.set(0, 4, -20);
  orbitWorld.add(starBg);

  // Luminous Curved 3D Blue Earth Globe with Swirling Clouds!
  const earthTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0284C7'); g.addColorStop(0.5, '#1D4ED8'); g.addColorStop(1, '#0F172A');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Stylized continents
    c.fillStyle = '#15803D';
    c.beginPath(); c.ellipse(150, 210, 95, 58, 0.3, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(380, 290, 110, 68, -0.25, 0, Math.PI * 2); c.fill();
    // Swirling white cloud bands
    c.fillStyle = 'rgba(255,255,255,0.68)';
    for (let i = 0; i < 14; i++) {
      c.beginPath(); c.ellipse((i * 89) % w, 75 + (i * 41) % 360, 88, 16, 0.12, 0, Math.PI * 2); c.fill();
    }
  });
  const earthSphere = new THREE.Mesh(
    new THREE.SphereGeometry(7.2, 36, 28),
    new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.55, metalness: 0.1 })
  );
  earthSphere.position.set(0, -6.2, -7.2);
  orbitWorld.add(earthSphere);

  // Detailed 3D Gemini 3 Conical Spacecraft Model!
  const gemini = new THREE.Group();
  const darkTi = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.32 });
  const whiteAd = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.25 });
  const goldFoil = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.22 });
  // White Service Adapter (rear frustum)
  const gAdapter = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 1.55, 24), whiteAd);
  gAdapter.rotation.z = -Math.PI / 2; gAdapter.position.x = -1.15;
  // Dark Titanium Re-Entry Cabin Cone (front)
  const gCabin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.95, 1.85, 24), darkTi);
  gCabin.rotation.z = -Math.PI / 2; gCabin.position.x = 0.55;
  // Nose Rendezvous Cap
  const gNose = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.52, 20), goldFoil);
  gNose.rotation.z = -Math.PI / 2; gNose.position.x = 1.72;
  // Glowing Cyan Triangular Crew Window on Cabin
  const gWin = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.28),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
  );
  gWin.position.set(0.62, 0.46, 0.54); gWin.rotation.set(-0.35, 0.32, 0.18);
  // Subtle red/blue NASA markings band on white adapter
  const gStripe = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.16, 0.22, 24), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
  gStripe.rotation.z = -Math.PI / 2; gStripe.position.x = -1.2;
  gemini.add(gAdapter, gCabin, gNose, gWin, gStripe);
  gemini.position.set(0, 2.95, -2.5);
  orbitWorld.add(gemini);
  scene.add(orbitWorld);

  // ============================================================================
  // WORLD 3: GEMINI 3 DUAL-SEAT SPACESHIP COCKPIT (Shots 3, 4, 6)
  // ============================================================================
  const cockpitWorld = new THREE.Group();
  // Curved Dark Capsule Hull Interior
  const capHull = new THREE.Mesh(
    new THREE.CylinderGeometry(4.4, 4.4, 10, 24, 1, true, Math.PI * 0.55, Math.PI * 0.9),
    new THREE.MeshStandardMaterial({ map: hullPanelTex, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.45 })
  );
  capHull.rotation.z = Math.PI / 2;
  capHull.position.set(0, 3.0, -1.8);
  const capBack = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshStandardMaterial({ map: hullPanelTex, roughness: 0.6 })
  );
  capBack.position.set(0, 3.8, -3.2);
  cockpitWorld.add(capHull, capBack);

  // Curved Earth Viewport Window Behind/Above Astronauts!
  const viewTex = makeCanvasTexture(512, 280, (c, w, h) => {
    c.fillStyle = '#030712'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = '#FFFFFF'; c.fillRect((i * 73) % w, (i * 31) % 140, 3, 3);
    }
    const eg = c.createRadialGradient(w / 2, h + 150, 170, w / 2, h + 150, 290);
    eg.addColorStop(0, '#1D4ED8'); eg.addColorStop(0.7, '#38BDF8'); eg.addColorStop(1, 'rgba(56,189,248,0)');
    c.fillStyle = eg; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#334155'; c.lineWidth = 18; c.strokeRect(0, 0, w, h);
  });
  const capWin = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.55), new THREE.MeshBasicMaterial({ map: viewTex }));
  capWin.position.set(0, 4.35, -3.12);
  cockpitWorld.add(capWin);

  // Overhead Dynamic MASTER CAUTION Cockpit Warning Panel (Two flashing red bulbs flanking text cleanly!)
  const cautMat = new THREE.MeshBasicMaterial({ color: 0x334155 });
  const cautTex = makeCanvasTexture(512, 100, (c, w, h) => {
    c.fillStyle = '#111827'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#EF4444'; c.font = '900 38px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('! MASTER CAUTION !', w / 2, 64);
  });
  const cautSign = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.50), new THREE.MeshBasicMaterial({ map: cautTex }));
  cautSign.position.set(0, 5.42, -2.85);
  const cautLightL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), cautMat);
  cautLightL.position.set(-1.48, 5.42, -2.75);
  const cautLightR = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), cautMat);
  cautLightR.position.set(1.48, 5.42, -2.75);
  cockpitWorld.add(cautSign, cautLightL, cautLightR);

  // Foreground 3D Spaceship Console Dashboard Covered With Silver Toggle Switches & Dials!
  const dashBody = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.24, 1.45),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.38 })
  );
  dashBody.position.set(0, 0.62, 1.15);
  const dashSlope = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.20, 1.15),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 })
  );
  dashSlope.position.set(0, 1.32, 1.08); dashSlope.rotation.x = 0.22;
  cockpitWorld.add(dashBody, dashSlope);

  // Rows of gleaming 3D Toggle Switches + Glowing Warning LEDs right along the cockpit dash!
  const dashLeds = [];
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  for (let i = -5; i <= 5; i++) {
    const sw = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.20, 8), silverMat);
    sw.position.set(i * 0.36, 1.48, 0.96); sw.rotation.x = (i % 2 === 0) ? 0.35 : -0.25;
    const ledM = new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0x22c55e : 0xfacc15 });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), ledM);
    led.position.set(i * 0.36, 1.42, 1.24);
    cockpitWorld.add(sw, led);
    dashLeds.push(led);
  }

  // 28 Physical 3D Floating Zero-G Rye Bread & Pink Corned Beef Crumbs Inside Cockpit (Shots 4 & 6)!
  const cockpitCrumbs = [];
  const crumbMats = [
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.7 }),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.75 }),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.6 }),
  ];
  for (let i = 0; i < 28; i++) {
    const cr = new THREE.Mesh(new THREE.DodecahedronGeometry(0.075 + (i % 3) * 0.025, 0), crumbMats[i % 3]);
    cockpitWorld.add(cr);
    cockpitCrumbs.push({
      mesh: cr,
      ang: (i / 28) * Math.PI * 2,
      spd: 0.55 + (i % 5) * 0.22,
      yBias: ((i % 7) - 3) * 0.32,
      zBias: -0.2 + (i % 4) * 0.42,
    });
  }

  // Young (left seat) & Commander Grissom (right seat) elevated cleanly above cockpit console so hands & sandwich shine!
  const capYoung = createCinemaCharacter({ ...YOUNG_OPTS, inBoat: true }, 3.05);
  const capGrissom = createCinemaCharacter({ ...GRISSOM_OPTS, inBoat: true }, 3.05);
  capYoung.position.set(-0.78, 0.92, -0.30);
  capGrissom.position.set(0.84, 0.92, -0.30);
  cockpitWorld.add(capYoung, capGrissom);
  scene.add(cockpitWorld);

  // ============================================================================
  // WORLD 4: MACRO ZERO-G EXPOSED ELECTRONICS & CRUMB SHORT CIRCUIT (Shot 5 — Re-Hook!)
  // ============================================================================
  const crumbWorld = new THREE.Group();
  const pcbTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#064E3B'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#D97706'; c.lineWidth = 6;
    for (let i = 36; i < w; i += 64) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke();
      c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke();
      c.fillStyle = '#FACC15'; c.beginPath(); c.arc(i, i, 10, 0, Math.PI * 2); c.fill();
    }
  });
  const pcbBack = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 8.2, 0.4),
    new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.45, metalness: 0.35 })
  );
  pcbBack.position.set(0, 2.6, -1.6);
  crumbWorld.add(pcbBack);

  // Large 3D Metallic Toggle Switches, Copper Relay Coils & Exposed Live Contacts!
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.85, roughness: 0.22 });
  const macroSwitches = [];
  for (let row = 0; row < 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.28, 16), silverMat);
      base.rotation.x = Math.PI / 2;
      base.position.set(col * 1.15, 1.55 + row * 1.75, -1.25);
      const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.72, 12), silverMat);
      lever.rotation.x = Math.PI / 2 + 0.3;
      lever.position.set(col * 1.15, 1.65 + row * 1.75, -0.92);
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.08, 10, 20), copperMat);
      coil.position.set(col * 1.15, 1.55 + row * 1.75, -1.30);
      crumbWorld.add(base, lever, coil);
      macroSwitches.push(base);
    }
  }
  const shortSignTex = makeCanvasTexture(512, 110, (c, w, h) => {
    c.fillStyle = '#111827'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#EF4444'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#EF4444'; c.font = '900 38px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('SHORT CIRCUIT RISK!', w / 2, 68);
  });
  const shortSign = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 0.60), new THREE.MeshBasicMaterial({ map: shortSignTex }));
  shortSign.position.set(0, 4.38, -1.32);
  crumbWorld.add(shortSign);

  // 14 Oversized 3D Floating Crumbs Drifting Straight Into Live Relays!
  const macroCrumbs = [];
  for (let i = 0; i < 14; i++) {
    const mc = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + (i % 3) * 0.06, 0), crumbMats[i % 3]);
    crumbWorld.add(mc);
    macroCrumbs.push({
      mesh: mc,
      startX: ((i % 5) - 2) * 0.95,
      startY: 0.8 + (i % 4) * 1.05,
      targetX: ((i % 3) - 1) * 1.15,
      targetY: 1.55 + (i % 2) * 1.75,
    });
  }
  scene.add(crumbWorld);

  // ============================================================================
  // WORLD 5: 1965 HOUSTON MISSION CONTROL (Shot 7)
  // ============================================================================
  const houstonWorld = new THREE.Group();
  const hBack = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.7 })
  );
  hBack.position.set(0, 5.2, -3.5);
  const hFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 })
  );
  hFloor.rotation.x = -Math.PI / 2;
  houstonWorld.add(hBack, hFloor);

  // Iconic Green Orbital Map Back Wall Display (Physical Hardware Frame!)
  const mapTex = makeCanvasTexture(512, 220, (c, w, h) => {
    c.fillStyle = '#062019'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#334155'; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
    // Green latitude/longitude grid + sinusoidal Gemini orbital path!
    c.strokeStyle = 'rgba(34, 197, 94, 0.25)'; c.lineWidth = 2;
    for (let x = 40; x < w; x += 48) { c.beginPath(); c.moveTo(x, 12); c.lineTo(x, h - 12); c.stroke(); }
    for (let y = 36; y < h; y += 36) { c.beginPath(); c.moveTo(12, y); c.lineTo(w - 12, y); c.stroke(); }
    c.strokeStyle = '#4ADE80'; c.lineWidth = 5;
    c.beginPath();
    for (let x = 24; x < w - 24; x += 8) {
      const y = h / 2 + Math.sin(x * 0.025) * 58;
      if (x === 24) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
    c.fillStyle = '#FACC15'; c.font = '900 26px "DejaVu Sans Mono",monospace'; c.textAlign = 'center';
    c.fillText('HOUSTON · GEMINI 3 ORBIT', w / 2, 46);
  });
  const mapWall = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.72), new THREE.MeshBasicMaterial({ map: mapTex }));
  mapWall.position.set(0, 4.55, -3.40);
  houstonWorld.add(mapWall);

  // Retro NASA Flight Director Console Desk (lowered cleanly so head-clutching arms & paper slip show!)
  const fDesk = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.24, 1.55),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.5 })
  );
  fDesk.position.set(0, 0.62, 0.88);
  houstonWorld.add(fDesk);

  const houstonDir = createCinemaCharacter({ ...DIRECTOR_OPTS, inBoat: true }, 3.12);
  const houstonInsp = createCinemaCharacter({ ...INSPECTOR_OPTS, inBoat: true }, 3.05);
  houstonDir.position.set(-0.66, 0.94, -0.05);
  houstonInsp.position.set(0.84, 0.94, -0.15);
  houstonWorld.add(houstonDir, houstonInsp);
  scene.add(houstonWorld);

  // ============================================================================
  // WORLD 6: MODERN ZERO-G SPACE STATION GALLEY (Shots 8, 9 — Tortilla Punchline!)
  // ============================================================================
  const galleyWorld = new THREE.Group();
  const gWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ map: issWallTex, roughness: 0.5 })
  );
  gWall.position.set(0, 5.2, -3.4);
  const gFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55 })
  );
  gFloor.rotation.x = -Math.PI / 2;
  galleyWorld.add(gWall, gFloor);

  // Round Space Station Cupola Window Showing Glowing Blue Earth!
  const cupTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#030712'; c.fillRect(0, 0, w, h);
    const eg = c.createRadialGradient(128, 220, 40, 128, 220, 155);
    eg.addColorStop(0, '#1D4ED8'); eg.addColorStop(0.65, '#38BDF8'); eg.addColorStop(1, 'rgba(56,189,248,0)');
    c.fillStyle = eg; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.6)';
    c.beginPath(); c.ellipse(110, 175, 48, 12, 0.2, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#334155'; c.lineWidth = 22;
    c.beginPath(); c.arc(128, 128, 118, 0, Math.PI * 2); c.stroke();
  });
  const cupola = new THREE.Mesh(new THREE.CircleGeometry(1.08, 32), new THREE.MeshBasicMaterial({ map: cupTex }));
  cupola.position.set(0, 3.62, -3.30);
  galleyWorld.add(cupola);

  // Bolted Yellow/Black Metal NASA Bulkhead Plate: "NO BREAD · TORTILLAS ONLY"
  const noBreadTex = makeCanvasTexture(512, 140, (c, w, h) => {
    c.fillStyle = '#FACC15'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#111827'; c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.fillStyle = '#DC2626'; c.font = '900 42px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('NO BREAD IN SPACE', w / 2, 62);
    c.fillStyle = '#111827'; c.font = '900 32px "Montserrat","DejaVu Sans",sans-serif';
    c.fillText('TORTILLAS ONLY!', w / 2, 110);
  });
  const noBreadPlate = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 0.94), new THREE.MeshBasicMaterial({ map: noBreadTex }));
  noBreadPlate.position.set(0, 5.26, -3.28);
  galleyWorld.add(noBreadPlate);

  // Two Weightless Floating Astronauts Happily Eating Sealed Silver-Foil NASA Tortillas!
  const issAstro1 = createCinemaCharacter({ ...YOUNG_OPTS, zeroG: true }, 3.00);
  const issAstro2 = createCinemaCharacter({ ...GRISSOM_OPTS, zeroG: true }, 3.00);
  galleyWorld.add(issAstro1, issAstro2);
  scene.add(galleyWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (10 TIGHT SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, sceneT, p }) {
    padWorld.visible = (scIdx === 0 || scIdx === 1);
    orbitWorld.visible = (scIdx === 2);
    cockpitWorld.visible = (scIdx === 3 || scIdx === 4 || scIdx === 6);
    crumbWorld.visible = (scIdx === 5);
    houstonWorld.visible = (scIdx === 7);
    galleyWorld.visible = (scIdx === 8 || scIdx === 9);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0) {
      // SHOT 0 (HOOK): Launch Corridor — Stern Inspector checks clipboard while Young sneaks corned beef sandwich into suit pocket!
      scene.background.setHex(0x1e293b);
      camera.fov = 47;
      camera.position.set(-0.10 + smoothP * 0.25, 2.55, 7.15 - smoothP * 0.40);
      camera.lookAt(0, 2.35, -0.5);
      accentLight.color.setHex(0xfde68a); accentLight.intensity = 13;
      keyLight.color.setHex(0xfff7ed);

      padInspector.position.set(-0.88, 0, 0.35);
      padYoung.position.set(0.84, 0, 0.55);

      padInspector.animate(t, {
        turn: -0.45, // looking down at clipboard, missing the sneak!
        emotion: 'deadpan', eyeLookY: 0.35,
        leftArm: 'hips', rightArm: 'hold_prop',
        heldProp: 'clipboard', heldHand: 'right',
        lightSide: -1,
      });

      const sneakU = helpers.clamp((p - 0.12) / 0.72, 0, 1);
      padYoung.animate(t, {
        turn: -0.55, // glancing nervously/smugly at Inspector while tucking sandwich!
        emotion: 'smug', eyeLookX: -0.65,
        leftArm: 'sneak_pocket', rightArm: 'hips',
        sneakAmount: sneakU,
        heldProp: 'sandwich', heldHand: 'left',
        lightSide: 1,
      });
    } else if (scIdx === 1) {
      // SHOT 1: Inspector Approves — Young Proudly Salutes & Walks Toward Gemini Launch Pad!
      scene.background.setHex(0x1e293b);
      camera.fov = 46;
      camera.position.set(0.15 - smoothP * 0.20, 2.55, 6.85 - smoothP * 0.35);
      camera.lookAt(0, 2.35, -0.5);
      accentLight.color.setHex(0x7dd3fc); accentLight.intensity = 13;

      padInspector.position.set(-0.92, 0, 0.35);
      padInspector.animate(t, {
        turn: 0.65, emotion: 'happy_closed',
        leftArm: 'point', rightArm: 'hold_prop',
        pointAngle: -0.15, heldProp: 'clipboard', heldHand: 'right',
      });

      const walkU = helpers.easeOutCubic(p);
      padYoung.position.set(0.24 + walkU * 0.48, 0, 0.62);
      padYoung.animate(t, {
        turn: 0.42, emotion: 'proud',
        walkAmp: 0.72 * (1 - walkU * 0.25), walkPhase: t * 7.2,
        leftArm: 'hips', rightArm: 'salute',
      });
    } else if (scIdx === 2) {
      // SHOT 2: Earth Orbit Exterior — Full Iconic Gemini 3 Capsule Gliding Above Curved Blue Earth!
      scene.background.setHex(0x030712);
      camera.fov = 45;
      camera.position.set(-0.25 + smoothP * 0.55, 2.85, 7.35 - smoothP * 0.55);
      camera.lookAt(0, 2.55, -4.0);
      accentLight.color.setHex(0x38bdf8); accentLight.intensity = 16;
      keyLight.color.setHex(0xffffff);

      gemini.scale.setScalar(0.74);
      gemini.position.set(-0.55 + smoothP * 1.10, 3.05 + Math.sin(t * 1.6) * 0.14, -4.15);
      gemini.rotation.set(0.14, -0.35 + smoothP * 0.20, 0.22 + Math.sin(t * 1.2) * 0.04);
      earthSphere.rotation.y = t * 0.04;
    } else if (scIdx === 3) {
      // SHOT 3: Gemini 3 Cockpit — Young Happily Takes Huge Bite of Sandwich While Grissom Freezes In Shock!
      scene.background.setHex(0x0a1424);
      camera.fov = 46;
      camera.position.set(0, 2.65, 6.75 - smoothP * 0.40);
      camera.lookAt(0, 2.55, -0.35);
      cautMat.color.setHex(0x334155);
      accentLight.color.setHex(0x38bdf8); accentLight.intensity = 13;

      cockpitCrumbs.forEach((cr) => { cr.mesh.visible = false; });

      const biteU = helpers.clamp((p - 0.10) / 0.55, 0, 1);
      capYoung.animate(t, {
        turn: 0.35,
        emotion: biteU > 0.6 ? 'happy_closed' : 'smug',
        leftArm: 'hips', rightArm: 'bite_prop',
        biteAmount: biteU,
        heldProp: 'sandwich', heldHand: 'right',
        lightSide: -1,
      });
      capGrissom.animate(t, {
        turn: -0.78, // turns 3/4 left staring straight at Young's sandwich!
        emotion: biteU > 0.35 ? 'wide_shock' : 'skeptical',
        sweat: biteU > 0.45,
        eyeLookX: -0.75,
        leftArm: 'crossed', rightArm: 'hips',
        lightSide: 1,
      });
    } else if (scIdx === 4) {
      // SHOT 4: Rye Bread Explodes Into Weightless Floating Crumb Cloud Everywhere!
      scene.background.setHex(0x0b1628);
      camera.fov = 47;
      camera.position.set(0.08 - smoothP * 0.16, 2.65, 6.65 - smoothP * 0.30);
      camera.lookAt(0, 2.52, -0.2);
      cautMat.color.setHex(0xfacc15);
      accentLight.color.setHex(0xfde68a); accentLight.intensity = 14;

      const burstU = helpers.easeOutCubic(p);
      cockpitCrumbs.forEach((cr, idx) => {
        cr.mesh.visible = true;
        const dist = 0.25 + burstU * (1.25 + cr.spd * 0.95);
        cr.mesh.position.set(
          -0.45 + Math.cos(cr.ang + t * 0.6) * dist * 1.15,
          2.35 + Math.sin(cr.ang + t * 0.5) * dist * 0.85 + cr.yBias * burstU,
          0.35 + cr.zBias * burstU
        );
        cr.mesh.rotation.set(t * 2 + idx, t * 1.5, idx);
      });

      capYoung.animate(t, {
        turn: 0.45, emotion: 'wide_shock', sweat: true,
        leftArm: 'reach', rightArm: 'hold_prop',
        leftTarget: [105, 18 + Math.sin(t * 9) * 24],
        heldProp: 'sandwich', heldHand: 'right',
      });
      capGrissom.animate(t, {
        turn: -0.68, emotion: 'wince', sweat: true,
        torsoLean: 0.14,
        leftArm: 'shield_blast', rightArm: 'shield_blast',
      });
    } else if (scIdx === 5) {
      // SHOT 5 (MIDPOINT RE-HOOK!): Macro Zero-G Floating Crumbs Drifting Straight Into Live Cockpit Relays & Sparking!
      scene.background.setHex(0x071a14);
      camera.fov = 45;
      const zapShake = p > 0.52 ? Math.sin(t * 48) * 0.05 : 0;
      camera.position.set(zapShake, 2.60 + zapShake * 0.5, 6.05 - smoothP * 0.65);
      camera.lookAt(0, 2.52, -1.2);
      accentLight.color.setHex(p > 0.52 ? 0x38bdf8 : 0xfacc15);
      accentLight.intensity = p > 0.52 ? 19 : 13;

      const driftU = helpers.easeInOutCubic(p);
      macroCrumbs.forEach((mc, i) => {
        mc.mesh.position.set(
          helpers.lerp(mc.startX, mc.targetX, driftU) + Math.sin(t * 2.2 + i) * 0.12,
          helpers.lerp(mc.startY, mc.targetY, driftU) + Math.cos(t * 1.8 + i) * 0.10,
          helpers.lerp(1.45, -0.95, driftU)
        );
        mc.mesh.rotation.set(t * 1.8 + i, t * 2.1, i);
      });
    } else if (scIdx === 6) {
      // SHOT 6: Cockpit Panic — Red MASTER CAUTION Strobing, Sparks Flying, Both Astronauts Scrambling!
      scene.background.setHex(0x1f0b10);
      camera.fov = 47;
      const shake = Math.sin(t * 42) * 0.06;
      camera.position.set(shake, 2.65 + Math.cos(t * 36) * 0.04, 6.68 - smoothP * 0.30);
      camera.lookAt(0, 2.52, -0.2);

      const alarmOn = Math.sin(t * 14) > 0;
      cautMat.color.setHex(alarmOn ? 0xef4444 : 0x450a0a);
      accentLight.color.setHex(alarmOn ? 0xef4444 : 0x38bdf8);
      accentLight.intensity = 17;

      dashLeds.forEach((led, idx) => {
        led.material.color.setHex((idx + Math.floor(t * 10)) % 2 === 0 ? 0xef4444 : 0xfacc15);
      });
      cockpitCrumbs.forEach((cr, idx) => {
        cr.mesh.visible = true;
        cr.mesh.position.set(
          Math.sin(cr.ang + t * 1.4) * 1.45,
          2.28 + Math.cos(cr.ang * 1.3 + t) * 0.95,
          0.45 + Math.sin(t + idx) * 0.35
        );
        cr.mesh.rotation.set(t * 3 + idx, t * 2, idx);
      });

      capYoung.animate(t, {
        turn: 0.35, emotion: 'teeth_panic', sweat: true, tremble: 0.75,
        leftArm: 'head_clutch', rightArm: 'reach',
        rightTarget: [110, 32 + Math.sin(t * 12) * 28],
      });
      capGrissom.animate(t, {
        turn: -0.45, emotion: 'teeth_panic', sweat: true, tremble: 0.80,
        leftArm: 'shield_blast', rightArm: 'head_clutch',
      });
    } else if (scIdx === 7) {
      // SHOT 7: 1965 Houston Mission Control — Furious Headset Flight Director Clutching Head In Disbelief!
      scene.background.setHex(0x0f1a29);
      camera.fov = 46;
      camera.position.set(-0.08 + smoothP * 0.16, 2.68, 6.75 - smoothP * 0.40);
      camera.lookAt(0, 2.60, -0.4);
      accentLight.color.setHex(0x4ade80); accentLight.intensity = 12;
      keyLight.color.setHex(0xfff3d6);

      houstonDir.animate(t, {
        turn: 0.45,
        emotion: p < 0.45 ? 'angry' : 'wince',
        sweat: true, tremble: 0.45,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
        lightSide: -1,
      });
      houstonInsp.animate(t, {
        turn: -0.68, emotion: 'wide_shock', sweat: true,
        leftArm: 'hold_prop', rightArm: 'point',
        pointAngle: -0.18,
        heldProp: 'paper_slip', heldHand: 'left',
        lightSide: 1,
      });
    } else if (scIdx === 8 || scIdx === 9) {
      // SHOTS 8 & 9: Modern Zero-G Space Station Galley — Uncropped Floating Astronauts Eating Sealed Foil Tortillas!
      scene.background.setHex(0x16243a);
      const isClose = scIdx === 9;
      camera.fov = isClose ? 45 : 47;
      camera.position.set(0, 2.72, (isClose ? 6.60 : 7.05) - smoothP * 0.35);
      camera.lookAt(0, 2.75, -0.4);
      accentLight.color.setHex(0xbae6fd); accentLight.intensity = 15;
      keyLight.color.setHex(0xffffff);

      issAstro1.position.set(-0.78, 0.55 + Math.sin(t * 1.7) * 0.16, 0.35);
      issAstro2.position.set(0.80, 0.64 + Math.cos(t * 1.5) * 0.16, 0.25);

      const bite1 = 0.55 + 0.40 * Math.sin(t * 2.4);
      issAstro1.animate(t, {
        turn: 0.35, emotion: 'happy_closed',
        leftArm: 'zeroG_float', rightArm: 'bite_prop',
        biteAmount: isClose ? 0.90 : bite1,
        heldProp: 'tortilla', heldHand: 'right',
        leanZ: Math.sin(t * 1.3) * 0.06,
      });
      issAstro2.animate(t, {
        turn: -0.45, emotion: 'proud',
        leftArm: 'bite_prop', rightArm: 'zeroG_float',
        biteAmount: 0.78,
        heldProp: 'tortilla', heldHand: 'left',
        leanZ: -Math.cos(t * 1.2) * 0.06,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 1) {
      fx.drawGodRays(c, 540, 80, 'rgba(254, 243, 199, 0.18)', 560, 1180, 0.04, t);
    } else if (scIdx === 2) {
      fx.drawRadialBloom(c, 540, 1380, 560, 'rgba(56, 189, 248, 0.32)', 'rgba(29, 78, 216, 0.12)', 0.72);
    } else if (scIdx === 4) {
      fx.drawFloatingCrumbs(c, t, 26, 480, 920);
    } else if (scIdx === 5) {
      fx.drawFloatingCrumbs(c, t, 18, 540, 880);
      if (p > 0.45) {
        fx.drawElectricArcs(c, 540, 980, t, 6, '#38BDF8');
        fx.drawRadialBloom(c, 540, 980, 440, 'rgba(56, 189, 248, 0.38)', 'rgba(14, 165, 233, 0.14)', 0.76);
      }
    } else if (scIdx === 6) {
      fx.drawFloatingCrumbs(c, t, 24, 540, 920);
      fx.drawElectricArcs(c, 540, 1260, t, 5, '#38BDF8');
      if (Math.sin(t * 14) > 0) {
        fx.drawRadialBloom(c, 540, 340, 480, 'rgba(239, 68, 68, 0.42)', 'rgba(220, 38, 38, 0.15)', 0.78);
      }
    } else if (scIdx === 7) {
      fx.drawRadialBloom(c, 540, 480, 380, 'rgba(74, 222, 128, 0.22)', 'rgba(34, 197, 94, 0.08)', 0.58);
    } else if (scIdx === 8 || scIdx === 9) {
      fx.drawDustMotes(c, t, 16, 'rgba(186, 230, 253, 0.45)');
      fx.drawRadialBloom(c, 540, 680, 380, 'rgba(186, 230, 253, 0.22)', 'rgba(56, 189, 248, 0.08)', 0.58);
    }
  }

  return { render3D, renderOverlay };
}
