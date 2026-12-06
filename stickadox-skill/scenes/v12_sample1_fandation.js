/**
 * FACTECK v12.0 — "The $1 Billion Bank Heist Ruined By One Typo" (2016 Bangladesh Bank True Story)
 *
 * ZERO PowerPoint wall slides. ZERO flapping 17Hz mouths. ZERO generic box rooms.
 * 5 Handcrafted Cinematic 3D Worlds across 10 Fast Story Shots (~37s):
 *   1) Dark 3 AM Hacker Loft (brick wall, venetian blinds, 3 curved glowing monitors, hoodie hacker)
 *   2) Bangladesh Central Bank Midnight Printer Room (mahogany walls, banker's lamp, jammed dot-matrix printer, clueless guard sipping coffee)
 *   3) Grand Marble New York Federal Reserve Vault (fluted marble pillars, giant spoked brass gear vault door, gold stacks, rolling $81M cash carts)
 *   4) Dramatic Close-Up 3D SWIFT Wire Transfer Slip (warm compliance desk, crisp paper transfer form + animated bright red circle around "FANDATION"!)
 *   5) Compliance Desk Emergency Freeze Station (classic Wall Street desk, big glowing red FREEZE button slammed by sharp-eyed clerk!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a131f);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  // Studio warm-vs-cool lighting rig
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.05);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff3d6, 2.0);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.15);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0x22c55e, 14, 24);
  accentLight.position.set(0, 3.8, 2.8);
  scene.add(accentLight);

  // ── SHARED PROCEDURAL TEXTURES ──
  const brickTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#181E2B'; c.fillRect(0, 0, w, h);
    const bh = 42, bw = 104;
    for (let row = 0; row < h / bh + 1; row++) {
      const off = (row % 2) * (bw / 2);
      for (let col = -1; col < w / bw + 2; col++) {
        const shade = ((row * 17 + col * 31) % 3);
        c.fillStyle = shade === 0 ? '#2C2229' : (shade === 1 ? '#36272D' : '#251D24');
        c.fillRect(col * bw + off + 4, row * bh + 4, bw - 8, bh - 8);
      }
    }
  });
  brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
  brickTex.repeat.set(3, 2.4);

  const woodPanelTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#3B2314'; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 128) {
      c.fillStyle = '#4A2B18'; c.fillRect(x + 12, 16, 104, h - 32);
      c.strokeStyle = '#26140B'; c.lineWidth = 6; c.strokeRect(x + 12, 16, 104, h - 32);
      c.strokeStyle = '#6B3E26'; c.lineWidth = 2; c.strokeRect(x + 22, 26, 84, h - 52);
    }
  });
  woodPanelTex.wrapS = woodPanelTex.wrapT = THREE.RepeatWrapping;
  woodPanelTex.repeat.set(3, 1.5);

  const marbleFloorTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1E293B';
    c.fillRect(0, 0, w / 2, h / 2);
    c.fillRect(w / 2, h / 2, w / 2, h / 2);
    // Subtle marble gold veins
    c.strokeStyle = 'rgba(217, 179, 86, 0.35)'; c.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      c.beginPath(); c.moveTo((i * 73) % w, 0); c.quadraticCurveTo((i * 119) % w, h / 2, (i * 47) % w, h); c.stroke();
    }
    c.strokeStyle = '#94A3B8'; c.lineWidth = 4; c.strokeRect(0, 0, w, h);
  });
  marbleFloorTex.wrapS = marbleFloorTex.wrapT = THREE.RepeatWrapping;
  marbleFloorTex.repeat.set(6, 6);

  const creamMarbleTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#CBD5E1'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 128) {
      c.strokeStyle = '#94A3B8'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
    c.strokeStyle = 'rgba(100, 116, 139, 0.25)'; c.lineWidth = 3;
    for (let i = 0; i < 10; i++) {
      c.beginPath(); c.moveTo(0, i * 52); c.bezierCurveTo(180, i * 52 + 30, 340, i * 52 - 30, w, i * 52 + 12); c.stroke();
    }
  });
  creamMarbleTex.wrapS = creamMarbleTex.wrapT = THREE.RepeatWrapping;
  creamMarbleTex.repeat.set(3, 2);

  // Reusable Cash Bundle texture
  const cashStackTex = makeCanvasTexture(256, 128, (c, w, h) => {
    c.fillStyle = '#15803D'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#22C55E'; c.fillRect(8, 8, w - 16, h - 16);
    c.strokeStyle = '#14532D'; c.lineWidth = 6; c.strokeRect(12, 12, w - 24, h - 24);
    c.fillStyle = '#FEF08A'; c.fillRect(w / 2 - 22, 0, 44, h);
    c.fillStyle = '#14532D'; c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('$', w / 2, 82);
  });

  // Consistent Cast Across ALL 5 Worlds!
  const HACKER_OPTS = {
    shirtColor: '#1E293B', shirtShade: '#0F172A',
    hasButtons: false, hasBelt: false,
    hatStyle: 'hoodie', hatColor: '#1E293B',
    sunglasses: true, hairStyle: 'none',
  };
  const GUARD_OPTS = {
    shirtColor: '#1E3A5F', shirtShade: '#0F172A',
    hasBelt: true, hasButtons: true,
    hatStyle: 'guard_cap', hatColor: '#1E3A5F',
    mustache: true, hairColor: '#292524', badgeText: 'SEC',
  };
  const CLERK_OPTS = {
    shirtColor: '#E2E8F0', shirtShade: '#94A3B8',
    hasBelt: true, hasButtons: false, hasTie: true, tieColor: '#B91C1C',
    glasses: true, hairStyle: 'parted', hairColor: '#451A03', badgeText: 'FED',
  };

  // ============================================================================
  // WORLD 1: DARK 3 AM HACKER LOFT (Shots 0, 1, 9)
  // ============================================================================
  const hackerWorld = new THREE.Group();
  const hWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.85 })
  );
  hWall.position.set(0, 5.2, -3.2);
  const hFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 })
  );
  hFloor.rotation.x = -Math.PI / 2;
  hackerWorld.add(hWall, hFloor);

  // Night city window with slanted venetian blinds on upper-left wall!
  const blindsTex = makeCanvasTexture(256, 320, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0F172A'); g.addColorStop(1, '#1E3A5F');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    // Distant glowing skyscraper windows
    c.fillStyle = '#FDE68A';
    for (let i = 0; i < 18; i++) {
      c.fillRect(28 + (i * 37) % 190, 90 + (i * 29) % 190, 10, 14);
    }
    // Venetian blind slats
    c.fillStyle = 'rgba(15, 23, 42, 0.78)';
    for (let y = 0; y < h; y += 22) c.fillRect(0, y, w, 12);
    c.strokeStyle = '#334155'; c.lineWidth = 14; c.strokeRect(0, 0, w, h);
  });
  const loftWin = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.7), new THREE.MeshBasicMaterial({ map: blindsTex }));
  loftWin.position.set(-2.0, 4.35, -3.12);
  hackerWorld.add(loftWin);

  // Industrial steel conduit pipe + wall router box with glowing green fiber cable!
  const hPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
  );
  hPipe.rotation.z = Math.PI / 2; hPipe.position.set(0, 6.2, -2.95);
  hackerWorld.add(hPipe);

  // Heavy dark hacker desk (foreground occlusion in front of seated Hacker!)
  const hDeskTop = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.16, 1.85),
    new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.65 })
  );
  hDeskTop.position.set(0, 1.32, 0.78);
  const hDeskFront = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 1.28, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.75 })
  );
  hDeskFront.position.set(0, 0.64, 1.55);
  hackerWorld.add(hDeskTop, hDeskFront);

  // Dynamic Monitor Texture Canvas (switches cleanly between emerald HACKED $1B and crimson FROZEN TYPO!)
  const monCanvas = document.createElement('canvas');
  monCanvas.width = 512; monCanvas.height = 300;
  const monCtx = monCanvas.getContext('2d');
  const monTex = new THREE.CanvasTexture(monCanvas);
  monTex.colorSpace = THREE.SRGBColorSpace;
  function updateHackerMonitor(mode, t) {
    const c = monCtx, w = 512, h = 300;
    if (mode === 'frozen') {
      const flash = Math.sin(t * 14) > 0;
      c.fillStyle = flash ? '#450A0A' : '#1F070A'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#EF4444'; c.lineWidth = 10; c.strokeRect(10, 10, w - 20, h - 20);
      c.fillStyle = '#EF4444'; c.fillRect(28, 28, w - 56, 54);
      c.fillStyle = '#FFFFFF'; c.font = '900 34px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
      c.fillText('ALL WIRES FROZEN!', w / 2, 66);
      c.fillStyle = '#FCA5A5'; c.font = '900 32px "DejaVu Sans Mono",monospace';
      c.fillText('TYPO: "FANDATION"', w / 2, 156);
      c.fillStyle = '#FACC15'; c.font = '900 40px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$919M BLOCKED', w / 2, 234);
    } else {
      c.fillStyle = '#041B11'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#22C55E'; c.lineWidth = 8; c.strokeRect(8, 8, w - 16, h - 16);
      c.fillStyle = '#14532D'; c.fillRect(20, 20, w - 40, 42);
      c.fillStyle = '#4ADE80'; c.font = '900 24px "DejaVu Sans Mono",monospace'; c.textAlign = 'left';
      c.fillText('> SWIFT NETWORK :: ROOT', 32, 49);
      c.fillStyle = '#86EFAC'; c.font = '900 48px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
      c.fillText('$1,000,000,000', w / 2, 140);
      // Animated green transfer progress bar
      const pct = 0.25 + ((t * 0.22) % 0.72);
      c.fillStyle = '#064E3B'; c.fillRect(46, 182, 420, 30);
      c.fillStyle = '#22C55E'; c.fillRect(46, 182, 420 * pct, 30);
      c.strokeStyle = '#4ADE80'; c.lineWidth = 3; c.strokeRect(46, 182, 420, 30);
      c.fillStyle = '#BBF7D0'; c.font = '700 22px "DejaVu Sans Mono",monospace';
      c.fillText('35 TRANSFERS QUEUED...', w / 2, 254);
    }
    monTex.needsUpdate = true;
  }
  updateHackerMonitor('hack', 0);

  // 3 Angled Glowing Monitors sitting on the desk! (Center + Left + Right curved rig)
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 });
  const sideMonTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#03170E'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#22C55E'; c.font = '700 18px "DejaVu Sans Mono",monospace';
    for (let i = 0; i < 11; i++) {
      c.fillText(`0x${(i * 491 + 104).toString(16).toUpperCase()} SWIFT OK`, 14, 28 + i * 21);
    }
  });
  function buildDeskMonitor(wM, hM, mapTex) {
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(wM + 0.14, hM + 0.14, 0.10), bezelMat);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(wM, hM), new THREE.MeshBasicMaterial({ map: mapTex }));
    scr.position.z = 0.056;
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.12), bezelMat);
    stand.position.y = -(hM / 2 + 0.20);
    g.add(frame, scr, stand);
    return g;
  }
  const mainMon = buildDeskMonitor(2.25, 1.32, monTex);
  mainMon.position.set(0.0, 4.32, -2.55);
  const leftMon = buildDeskMonitor(1.12, 0.74, sideMonTex);
  leftMon.position.set(-1.42, 1.88, 0.65); leftMon.rotation.y = 0.55;
  const rightMon = buildDeskMonitor(1.12, 0.74, sideMonTex);
  rightMon.position.set(1.42, 1.88, 0.65); rightMon.rotation.y = -0.55;
  // Glowing green mechanical keyboard + energy drink can on desk
  const keyboard = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.06, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x16a34a, emissiveIntensity: 0.5 })
  );
  keyboard.position.set(0, 1.44, 0.82);
  const canMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.10, 0.10, 0.34, 12),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, metalness: 0.6, roughness: 0.25 })
  );
  canMesh.position.set(0.82, 1.58, 0.92);
  hackerWorld.add(mainMon, leftMon, rightMon, keyboard, canMesh);

  // Glowing green data packet spheres zipping along wall fiber conduit (Shot 1!)
  const dataPackets = [];
  for (let i = 0; i < 8; i++) {
    const dp = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x4ade80 })
    );
    hackerWorld.add(dp);
    dataPackets.push(dp);
  }

  // Hacker seated behind desk (inBoat hides lower legs cleanly behind the 3D wood desk!)
  const loftHacker = createCinemaCharacter({ ...HACKER_OPTS, inBoat: true }, 3.15);
  loftHacker.position.set(0, 0.86, -0.30);
  hackerWorld.add(loftHacker);
  scene.add(hackerWorld);

  // ============================================================================
  // WORLD 2: BANGLADESH CENTRAL BANK MIDNIGHT PRINTER ROOM (Shot 2)
  // ============================================================================
  const printerWorld = new THREE.Group();
  const pBack = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ map: woodPanelTex, roughness: 0.72 })
  );
  pBack.position.set(0, 5.0, -3.4);
  const pFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x292019, roughness: 0.78 })
  );
  pFloor.rotation.x = -Math.PI / 2;
  printerWorld.add(pBack, pFloor);

  // Tall steel filing cabinet + framed wall clock showing 3:15 AM
  const cabinet = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 3.3, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.55 })
  );
  cabinet.position.set(-2.15, 1.65, -2.55);
  printerWorld.add(cabinet);

  const clockTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#3B2314'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FEF3C7'; c.beginPath(); c.arc(128, 128, 112, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#78350F'; c.lineWidth = 14; c.stroke();
    c.strokeStyle = '#0F172A'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(128, 128); c.lineTo(192, 128); c.stroke(); // 3
    c.beginPath(); c.moveTo(128, 128); c.lineTo(128, 56); c.stroke();  // 12
    c.fillStyle = '#DC2626'; c.font = '900 26px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('3:00 AM', 128, 198);
  });
  const wallClock = new THREE.Mesh(new THREE.CircleGeometry(0.58, 24), new THREE.MeshBasicMaterial({ map: clockTex }));
  wallClock.position.set(-0.95, 4.45, -3.32);
  printerWorld.add(wallClock);

  // Physical 3D Vintage Dot-Matrix SWIFT Receipt Printer on metal stand!
  const printerGrp = new THREE.Group();
  const pStand = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.55, 1.15),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 })
  );
  pStand.position.y = 0.775;
  const pBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.68, 1.05),
    new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.5 })
  );
  pBody.position.y = 1.88;
  // Jammed crumpled SWIFT paper sticking out of printer slot!
  const jamPaperTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#FEFCE8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#DCFCE7';
    for (let y = 0; y < h; y += 36) c.fillRect(0, y, w, 16);
    c.fillStyle = '#DC2626'; c.font = '900 34px "DejaVu Sans Mono",monospace'; c.textAlign = 'center';
    c.fillText('PAPER JAM', w / 2, 110);
    c.fillStyle = '#1E293B'; c.font = '800 24px "DejaVu Sans Mono",monospace';
    c.fillText('SWIFT LOG', w / 2, 165);
    c.fillText('OFFLINE!!', w / 2, 205);
  });
  const jamPaper = new THREE.Mesh(
    new THREE.BoxGeometry(1.08, 0.85, 0.06),
    new THREE.MeshBasicMaterial({ map: jamPaperTex })
  );
  jamPaper.position.set(0, 2.52, -0.05); jamPaper.rotation.x = 0.22; jamPaper.rotation.z = -0.10;
  const pLedMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const pLed = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), pLedMat);
  pLed.position.set(0.58, 2.15, 0.53);
  // Green banker's desk lamp beside printer
  const lampShade = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.20, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x15803d, emissive: 0x16a34a, emissiveIntensity: 0.55 })
  );
  lampShade.position.set(1.25, 2.25, -0.15);
  const lampPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.05, 0.72, 10),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 })
  );
  lampPole.position.set(1.25, 1.88, -0.15);
  printerGrp.add(pStand, pBody, jamPaper, pLed, lampShade, lampPole);
  printerGrp.position.set(-0.92, 0, -1.05);
  printerWorld.add(printerGrp);

  // Clueless Night Guard strolling right past with steaming coffee!
  const bankGuard = createCinemaCharacter(GUARD_OPTS, 3.05);
  bankGuard.position.set(0.75, 0, 0.65);
  printerWorld.add(bankGuard);
  scene.add(printerWorld);

  // ============================================================================
  // WORLD 3: GRAND MARBLE NY FEDERAL RESERVE BANK VAULT (Shots 3, 4, 8)
  // ============================================================================
  const vaultWorld = new THREE.Group();
  const vWall = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 13),
    new THREE.MeshStandardMaterial({ map: creamMarbleTex, roughness: 0.52 })
  );
  vWall.position.set(0, 5.5, -4.4);
  const vFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 16),
    new THREE.MeshStandardMaterial({ map: marbleFloorTex, roughness: 0.28, metalness: 0.15 })
  );
  vFloor.rotation.x = -Math.PI / 2;
  vaultWorld.add(vWall, vFloor);

  // Neoclassical Fluted Marble Pillars flanking the colossal vault!
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.45 });
  for (const px of [-2.85, 2.85]) {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.50, 7.6, 16), pillarMat);
    pil.position.set(px, 3.8, -3.55);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.35, 1.15), pillarMat);
    cap.position.set(px, 7.5, -3.55);
    vaultWorld.add(pil, cap);
  }

  // Brass NY FEDERAL RESERVE Lintel Plaque + Dynamic Status Light (APPROVED / LOCKED)
  const fedSignCanvas = document.createElement('canvas');
  fedSignCanvas.width = 512; fedSignCanvas.height = 148;
  const fedSignCtx = fedSignCanvas.getContext('2d');
  const fedSignTex = new THREE.CanvasTexture(fedSignCanvas);
  fedSignTex.colorSpace = THREE.SRGBColorSpace;
  function updateFedSign(mode) {
    const c = fedSignCtx, w = 512, h = 148;
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#EAB308'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#FACC15'; c.font = '900 32px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('NY FEDERAL RESERVE', w / 2, 56);
    if (mode === 'locked') {
      c.fillStyle = '#DC2626'; c.fillRect(68, 76, 376, 48);
      c.fillStyle = '#FFFFFF'; c.font = '900 30px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('VAULT LOCKED · $919M SAFE', w / 2, 111);
    } else if (mode === 'approved') {
      c.fillStyle = '#16A34A'; c.fillRect(92, 76, 328, 48);
      c.fillStyle = '#FFFFFF'; c.font = '900 30px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('4 WIRES CLEARED · $81M', w / 2, 111);
    } else {
      c.fillStyle = '#1E3A5F'; c.fillRect(92, 76, 328, 48);
      c.fillStyle = '#93C5FD'; c.font = '900 28px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('GOLD & SWIFT VAULT', w / 2, 110);
    }
    fedSignTex.needsUpdate = true;
  }
  updateFedSign('vault');
  const fedSign = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 1.05), new THREE.MeshBasicMaterial({ map: fedSignTex }));
  fedSign.position.set(0, 5.18, -3.72);
  vaultWorld.add(fedSign);

  // Dark Interior Gold Vault Chamber behind the circular armored door!
  const vaultRoomBg = new THREE.Mesh(
    new THREE.CircleGeometry(2.1, 32),
    new THREE.MeshBasicMaterial({ color: 0x0b1120 })
  );
  vaultRoomBg.position.set(0, 2.35, -4.25);
  vaultWorld.add(vaultRoomBg);

  // Towering gleaming 3D Gold Bullion Stacks inside the open vault!
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.82, roughness: 0.22 });
  for (let row = 0; row < 4; row++) {
    for (let col = -2; col <= 2; col++) {
      if (row === 3 && Math.abs(col) > 1) continue;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.90), goldMat);
      bar.position.set(col * 0.50, 0.45 + row * 0.29, -3.55);
      vaultWorld.add(bar);
    }
  }

  // Outer Armored Steel Ring Frame
  const vaultRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.28, 16, 36),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.28 })
  );
  vaultRing.position.set(0, 2.35, -3.85);
  vaultWorld.add(vaultRing);

  // Pivoting Colossal Circular Gear-Toothed Brass & Steel Vault Door!
  const vaultDoorPivot = new THREE.Group();
  vaultDoorPivot.position.set(-2.1, 2.35, -3.70);
  const vDoorSlab = new THREE.Mesh(
    new THREE.CylinderGeometry(2.02, 2.02, 0.38, 32),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.30 })
  );
  vDoorSlab.rotation.x = Math.PI / 2;
  vDoorSlab.position.x = 2.1;
  // Brass locking bolts around rim
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.22 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.45, 10), brassMat);
    bolt.position.set(2.1 + Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0);
    bolt.rotation.z = a + Math.PI / 2;
    vaultDoorPivot.add(bolt);
  }
  // Spinning 3D Brass Spoked Vault Wheel on door face!
  const vaultWheel = new THREE.Group();
  vaultWheel.position.set(2.1, 0, 0.28);
  const vwRim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.085, 12, 28), brassMat);
  const vwHub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.20, 16), brassMat);
  vwHub.rotation.x = Math.PI / 2;
  vaultWheel.add(vwRim, vwHub);
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.72, 8), brassMat);
    sp.rotation.z = (i * Math.PI) / 6;
    vaultWheel.add(sp);
  }
  vaultDoorPivot.add(vDoorSlab, vaultWheel);
  vaultWorld.add(vaultDoorPivot);

  // Rolling Steel Cash Carts loaded with $81M cash bundles (Shot 4!)
  const cashCarts = [];
  const cashMat = new THREE.MeshStandardMaterial({ map: cashStackTex, roughness: 0.55 });
  for (let k = 0; k < 2; k++) {
    const cart = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.14, 1.05), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 }));
    deck.position.y = 0.42;
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.96), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 }));
    handle.position.set(-0.72, 0.95, 0);
    cart.add(deck, handle);
    for (const wx of [-0.52, 0.52]) {
      for (const wz of [-0.42, 0.42]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.10, 14), new THREE.MeshStandardMaterial({ color: 0x111827 }));
        wh.rotation.x = Math.PI / 2; wh.position.set(wx, 0.18, wz);
        cart.add(wh);
      }
    }
    // Stacked cash bundles
    for (let r = 0; r < 3; r++) {
      for (let c = -1; c <= 1; c++) {
        const bdl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.72), cashMat);
        bdl.position.set(c * 0.42, 0.62 + r * 0.26, 0);
        cart.add(bdl);
      }
    }
    vaultWorld.add(cart);
    cashCarts.push(cart);
  }
  scene.add(vaultWorld);

  // ============================================================================
  // WORLD 4: DRAMATIC CLOSE-UP 3D SWIFT WIRE TRANSFER SLIP (Shots 5, 6 — Re-Hook!)
  // ============================================================================
  const slipWorld = new THREE.Group();
  const sDesk = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.5, 10),
    new THREE.MeshStandardMaterial({ color: 0x3b2314, roughness: 0.55 })
  );
  sDesk.position.set(0, -0.25, 0);
  const sBackWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ map: woodPanelTex, roughness: 0.78 })
  );
  sBackWall.position.set(0, 5.0, -3.5);
  slipWorld.add(sDesk, sBackWall);

  // Dynamic 3D Physical SWIFT Paper Transfer Form with Animated Red Circle Around "FANDATION"!
  const slipCanvas = document.createElement('canvas');
  slipCanvas.width = 640; slipCanvas.height = 760;
  const slipCtx = slipCanvas.getContext('2d');
  const slipTex = new THREE.CanvasTexture(slipCanvas);
  slipTex.colorSpace = THREE.SRGBColorSpace;
  function updateSwiftSlip(circleU) {
    const c = slipCtx, w = 640, h = 760;
    // Aged cream banking paper with crisp border
    c.fillStyle = '#FEFCE8'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#1E293B'; c.lineWidth = 10; c.strokeRect(18, 18, w - 36, h - 36);
    // Header navy bar
    c.fillStyle = '#0F172A'; c.fillRect(30, 30, w - 60, 92);
    c.fillStyle = '#FACC15'; c.font = '900 34px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('SWIFT WIRE ORDER #05', w / 2, 88);

    // Form fields
    c.textAlign = 'left';
    c.fillStyle = '#475569'; c.font = '800 24px "DejaVu Sans",sans-serif';
    c.fillText('AMOUNT:', 52, 182);
    c.fillStyle = '#15803D'; c.font = '900 50px "Montserrat","DejaVu Sans",sans-serif';
    c.fillText('$20,000,000.00', 52, 240);

    c.strokeStyle = '#CBD5E1'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(46, 272); c.lineTo(w - 46, 272); c.stroke();

    c.fillStyle = '#475569'; c.font = '800 24px "DejaVu Sans",sans-serif';
    c.fillText('BENEFICIARY ORGANIZATION:', 52, 326);
    c.fillStyle = '#0F172A'; c.font = '900 44px "DejaVu Sans Mono",monospace';
    c.fillText('SHALIKA', 52, 392);
    // The infamous typo line!
    c.fillStyle = circleU > 0.1 ? '#B91C1C' : '#0F172A';
    c.font = '900 58px "DejaVu Sans Mono",monospace';
    c.fillText('FANDATION', 52, 466);

    c.strokeStyle = '#CBD5E1'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(46, 514); c.lineTo(w - 46, 514); c.stroke();

    c.fillStyle = '#475569'; c.font = '800 22px "DejaVu Sans",sans-serif';
    c.fillText('ROUTING: NY FED -> SRI LANKA', 52, 566);
    c.fillText('STATUS: PENDING REVIEW', 52, 610);

    // Animated hand-drawn red compliance marker circle + "TYPO!" stamp!
    if (circleU > 0.02) {
      const angSpan = Math.min(1, circleU) * Math.PI * 2.12;
      c.save();
      c.strokeStyle = '#DC2626'; c.lineWidth = 14; c.lineCap = 'round';
      c.beginPath();
      c.ellipse(216, 446, 188, 56, -0.04, -Math.PI * 0.85, -Math.PI * 0.85 + angSpan);
      c.stroke();
      if (circleU > 0.72) {
        c.translate(458, 588); c.rotate(-0.18);
        c.strokeStyle = '#DC2626'; c.lineWidth = 10;
        c.strokeRect(-115, -42, 230, 84);
        c.fillStyle = '#DC2626'; c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
        c.fillText('TYPO!!', 0, 16);
      }
      c.restore();
    }
    slipTex.needsUpdate = true;
  }
  updateSwiftSlip(0);

  const slipCard = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 3.15, 0.05),
    [
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }),
      new THREE.MeshBasicMaterial({ map: slipTex }),
      new THREE.MeshStandardMaterial({ color: 0xfefce8 }),
    ]
  );
  slipCard.position.set(0, 2.35, -0.4);
  slipWorld.add(slipCard);

  // Brass magnifying glass resting/drifting beside the typo slip!
  const magGrp = new THREE.Group();
  const magRim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 12, 28), brassMat);
  const magLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 24),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.25 })
  );
  const magHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 0.95, 12),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.5 })
  );
  magHandle.position.set(0.68, -0.68, 0); magHandle.rotation.z = Math.PI / 4;
  magGrp.add(magRim, magLens, magHandle);
  magGrp.position.set(0.92, 2.15, 0.22);
  slipWorld.add(magGrp);

  // Sharp-eyed Compliance Clerk inspecting slip in Shot 6!
  const slipClerk = createCinemaCharacter({ ...CLERK_OPTS, inBoat: true }, 3.15);
  slipClerk.position.set(-0.85, 0.45, -1.35);
  slipWorld.add(slipClerk);
  scene.add(slipWorld);

  // ============================================================================
  // WORLD 5: COMPLIANCE DESK EMERGENCY FREEZE STATION (Shot 7)
  // ============================================================================
  const clerkWorld = new THREE.Group();
  const cWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ map: woodPanelTex, roughness: 0.72 })
  );
  cWall.position.set(0, 5.2, -3.4);
  const cFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
  );
  cFloor.rotation.x = -Math.PI / 2;
  clerkWorld.add(cWall, cFloor);

  // Compliance wall plaque "WIRE COMPLIANCE · NY"
  const compSignTex = makeCanvasTexture(512, 130, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#EF4444'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FFFFFF'; c.font = '900 34px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('SWIFT COMPLIANCE', w / 2, 56);
    c.fillStyle = '#FCA5A5'; c.font = '900 28px "DejaVu Sans Mono",monospace';
    c.fillText('WIRE HOLD PROTOCOL', w / 2, 102);
  });
  const compSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.86), new THREE.MeshBasicMaterial({ map: compSignTex }));
  compSign.position.set(0, 4.55, -3.30);
  clerkWorld.add(compSign);

  // Heavy Compliance Desk (lowered cleanly so slamming hand & big red FREEZE button shine!)
  const cDesk = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.24, 1.60),
    new THREE.MeshStandardMaterial({ color: 0x2d1b10, roughness: 0.6 })
  );
  cDesk.position.set(0, 0.62, 0.78);
  clerkWorld.add(cDesk);

  // Chunky 3D Glowing Red "FREEZE" Emergency Button Box on the right half of desk!
  const btnPed = new THREE.Group();
  const btnBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.34, 0.95),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
  );
  const btnCapMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85, roughness: 0.25 });
  const btnCap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.40, 0.32, 24), btnCapMat);
  btnCap.position.y = 0.27;
  const freezeLblTex = makeCanvasTexture(256, 80, (c, w, h) => {
    c.fillStyle = '#111827'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FACC15'; c.font = '900 40px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('FREEZE', w / 2, 54);
  });
  const freezeLbl = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.28), new THREE.MeshBasicMaterial({ map: freezeLblTex }));
  freezeLbl.position.set(0, 0, 0.485);
  btnPed.add(btnBase, btnCap, freezeLbl);
  btnPed.position.set(0.68, 1.41, 0.85);
  clerkWorld.add(btnPed);

  // Compliance Clerk standing/leaning behind desk slamming the red FREEZE button!
  const deskClerk = createCinemaCharacter({ ...CLERK_OPTS, inBoat: true }, 3.15);
  deskClerk.position.set(-0.42, 0.96, 0.05);
  clerkWorld.add(deskClerk);
  scene.add(clerkWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (10 TIGHT SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, sceneT, p }) {
    hackerWorld.visible = (scIdx === 0 || scIdx === 1 || scIdx === 9);
    printerWorld.visible = (scIdx === 2);
    vaultWorld.visible = (scIdx === 3 || scIdx === 4 || scIdx === 8);
    slipWorld.visible = (scIdx === 5 || scIdx === 6);
    clerkWorld.visible = (scIdx === 7);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0 || scIdx === 1) {
      // SHOTS 0 & 1: 3 AM Hacker Loft — Emerald monitor glow, typing visibly onto glowing keyboard, green packets zipping out!
      scene.background.setHex(0x07131a);
      camera.fov = scIdx === 0 ? 46 : 44;
      const camZ = scIdx === 0 ? 6.85 - smoothP * 0.40 : 6.45 - smoothP * 0.35;
      camera.position.set(scIdx === 0 ? -0.12 + smoothP * 0.24 : 0.20 - smoothP * 0.30, 2.78, camZ);
      camera.lookAt(0, 2.65, -0.8);
      updateHackerMonitor('hack', t);
      accentLight.color.setHex(0x22c55e); accentLight.intensity = 15;
      keyLight.color.setHex(0xd1fae5);

      dataPackets.forEach((dp, i) => {
        dp.visible = (scIdx === 1);
        const u = ((t * 0.95 + i * 0.14) % 1);
        dp.position.set(-4.5 + u * 9.0, 6.2, -2.75);
      });

      loftHacker.position.set(0, 0.86, -0.30);
      loftHacker.animate(t, {
        turn: scIdx === 0 ? 0.12 : 0.25,
        sunglasses: true,
        emotion: 'smug',
        torsoLean: 0.05,
        leftArm: 'type_desk', rightArm: 'type_desk',
        lightSide: 1, rimTint: 'rgba(74, 222, 128, 0.24)',
      });
    } else if (scIdx === 2) {
      // SHOT 2: Bangladesh Central Bank Printer Room — Clueless Guard sipping coffee past jammed printer!
      scene.background.setHex(0x1b140f);
      camera.fov = 47;
      camera.position.set(0.10 - smoothP * 0.20, 2.55, 7.05 - smoothP * 0.35);
      camera.lookAt(-0.02, 2.20, -0.6);
      accentLight.color.setHex(0xfde68a); accentLight.intensity = 13;
      keyLight.color.setHex(0xfff1d6);

      printerGrp.position.x = -0.68;
      // Blinking red printer error LED + slight paper jam jitter!
      pLedMat.color.setHex(Math.sin(t * 10) > 0 ? 0xef4444 : 0x450a0a);
      jamPaper.rotation.z = -0.10 + Math.sin(t * 16) * 0.03;

      const walkU = helpers.easeOutCubic(helpers.clamp(p / 0.55, 0, 1));
      const walking = p < 0.55 ? (1 - walkU * 0.4) : 0;
      bankGuard.position.set(1.20 - walkU * 0.48, 0, 0.72);
      bankGuard.animate(t, {
        turn: -0.35,
        emotion: 'happy_closed',
        walkAmp: walking,
        walkPhase: t * 6.5,
        leftArm: 'hips', rightArm: 'hold_prop',
        heldProp: 'coffee', heldHand: 'right',
        lightSide: -1,
      });
    } else if (scIdx === 3) {
      // SHOT 3: Grand Marble NY Fed Vault — Giant brass spoked wheel spins & heavy vault door swings open!
      scene.background.setHex(0x101c2d);
      camera.fov = 47;
      camera.position.set(0.35 - smoothP * 0.45, 2.75, 7.60 - smoothP * 0.65);
      camera.lookAt(0, 2.45, -3.5);
      updateFedSign('vault');
      accentLight.color.setHex(0xfacc15); accentLight.intensity = 15;
      keyLight.color.setHex(0xfff7ed);

      const spinU = helpers.easeInOutCubic(helpers.clamp(p / 0.45, 0, 1));
      const openU = helpers.easeOutCubic(helpers.clamp((p - 0.35) / 0.60, 0, 1));
      vaultWheel.rotation.z = -spinU * Math.PI * 2.2;
      vaultDoorPivot.rotation.y = -openU * 1.48;
      cashCarts.forEach((c) => { c.visible = false; });
    } else if (scIdx === 4) {
      // SHOT 4: $81M Cash Carts Rolling Right Out of Open NY Fed Vault!
      scene.background.setHex(0x0f1f2b);
      camera.fov = 47;
      camera.position.set(-0.18 + smoothP * 0.32, 2.60, 7.75 - smoothP * 0.35);
      camera.lookAt(0, 2.05, -1.6);
      updateFedSign('approved');
      accentLight.color.setHex(0x4ade80); accentLight.intensity = 15;
      vaultDoorPivot.rotation.y = -1.52;
      vaultWheel.rotation.z = 0;

      cashCarts.forEach((cart, idx) => {
        cart.visible = true;
        const zPos = -3.4 + ((p * 0.92 + idx * 0.42) % 1.05) * 5.8;
        cart.position.set(idx === 0 ? -0.58 : 0.58, 0, zPos);
        cart.rotation.y = idx === 0 ? 0.14 : -0.14;
      });
    } else if (scIdx === 5) {
      // SHOT 5 (MIDPOINT RE-HOOK!): Unoccluded Push-In on 3D SWIFT Slip — Bright Red Circle Snaps Around "FANDATION"!
      scene.background.setHex(0x1f140d);
      camera.fov = 44;
      camera.position.set(0, 2.48, 6.65 - smoothP * 0.65);
      camera.lookAt(0, 2.38, -0.35);
      accentLight.color.setHex(0xfef08a); accentLight.intensity = 14;
      keyLight.color.setHex(0xfff3d6);

      const circleU = helpers.easeOutCubic(helpers.clamp((p - 0.20) / 0.52, 0, 1));
      updateSwiftSlip(circleU);
      slipCard.scale.setScalar(0.95);
      slipCard.position.set(0, 2.52, -0.35);
      slipCard.rotation.set(-0.06, Math.sin(t * 0.9) * 0.03, 0);
      // Magnifying glass cleanly poised at upper-right corner without touching any text!
      magGrp.visible = true;
      magGrp.scale.setScalar(0.72);
      magGrp.position.set(1.26, 3.92 + Math.sin(t * 2) * 0.04, 0.25);
      slipClerk.visible = false;
    } else if (scIdx === 6) {
      // SHOT 6: Clerk Peering Over The Typo Slip in Real-Time Shock (ZERO Overlap!)
      scene.background.setHex(0x1b140f);
      camera.fov = 47;
      camera.position.set(0.0, 2.65, 6.95 - smoothP * 0.35);
      camera.lookAt(0, 2.45, -0.4);
      accentLight.color.setHex(0xfca5a5); accentLight.intensity = 13;
      updateSwiftSlip(1.0);
      slipCard.scale.setScalar(0.62);
      slipCard.position.set(0.66, 2.15, 0.45);
      slipCard.rotation.set(-0.10, -0.22, 0.02);
      magGrp.visible = false;

      slipClerk.visible = true;
      slipClerk.position.set(-0.84, 0.96, -0.45);
      const shock = p > 0.30;
      slipClerk.animate(t, {
        turn: 0.72,
        emotion: shock ? 'wide_shock' : 'skeptical',
        sweat: shock,
        eyeLookX: 0.65, eyeLookY: 0.15,
        torsoLean: shock ? -0.06 : 0.08,
        leftArm: 'hips', rightArm: shock ? 'point' : 'clasp',
        pointAngle: 0.12,
        lightSide: 1,
      });
    } else if (scIdx === 7) {
      // SHOT 7: Compliance Clerk Raises Hand & Slams Down Directly Onto The Glowing Red FREEZE Button!
      scene.background.setHex(0x210d12);
      camera.fov = 46;
      const slamU = helpers.clamp((p - 0.16) / 0.42, 0, 1);
      const hitShake = (p > 0.54 && p < 0.74) ? Math.sin(t * 52) * 0.09 * (1 - (p - 0.54) / 0.20) : 0;
      camera.position.set(0.06 + hitShake, 2.60 + hitShake * 0.5, 6.75 - smoothP * 0.35);
      camera.lookAt(0.06, 2.35, 0.1);

      const slammed = p >= 0.54;
      btnCap.position.y = slammed ? 0.15 : 0.27;
      btnCapMat.emissiveIntensity = slammed ? 2.2 : 0.75;
      accentLight.color.setHex(slammed ? 0xef4444 : 0xfef08a);
      accentLight.intensity = slammed ? 18 : 12;

      deskClerk.position.set(-0.16, 0.96, 0.12);
      deskClerk.animate(t, {
        turn: 0.78,
        emotion: slammed ? 'angry' : 'wide_shock',
        sweat: true,
        torsoLean: slamU * 0.14,
        leftArm: 'hips', rightArm: 'slam_button',
        pressAmount: slamU,
        lightSide: 1,
      });
    } else if (scIdx === 8) {
      // SHOT 8: Colossal Armored NY Fed Vault Door SLAMS SHUT — Saving $919 Million!
      scene.background.setHex(0x141b29);
      camera.fov = 47;
      const slamClose = helpers.easeInCubic(helpers.clamp(p / 0.42, 0, 1));
      const locked = p >= 0.42;
      const impactShake = (p >= 0.42 && p < 0.65) ? Math.sin(t * 58) * 0.11 * (1 - (p - 0.42) / 0.23) : 0;
      camera.position.set(impactShake, 2.55 + impactShake * 0.6, 7.35 - smoothP * 0.50);
      camera.lookAt(0, 2.45, -3.5);
      updateFedSign(locked ? 'locked' : 'vault');
      accentLight.color.setHex(locked ? 0xef4444 : 0xfacc15); accentLight.intensity = 16;

      vaultDoorPivot.rotation.y = -1.48 * (1 - slamClose);
      const lockSpin = helpers.easeOutCubic(helpers.clamp((p - 0.45) / 0.45, 0, 1));
      vaultWheel.rotation.z = lockSpin * Math.PI * 2.0;
      cashCarts.forEach((c) => { c.visible = false; });
    } else if (scIdx === 9) {
      // SHOT 9 (FINALE MELTDOWN): Back to Hacker Loft — Screens Blazing Red "FROZEN · TYPO", Hacker Shades OFF Clutching Head!
      scene.background.setHex(0x1d080c);
      camera.fov = 45;
      const shake = Math.sin(t * 36) * 0.04;
      camera.position.set(shake, 2.78, 6.45 - smoothP * 0.45);
      camera.lookAt(0, 2.68, -0.5);
      updateHackerMonitor('frozen', t);
      accentLight.color.setHex(0xef4444); accentLight.intensity = 18;
      keyLight.color.setHex(0xfecaca);
      dataPackets.forEach((dp) => { dp.visible = false; });

      loftHacker.position.set(0, 0.86, -0.30);
      loftHacker.animate(t, {
        turn: 0.0,
        sunglasses: false,
        emotion: 'teeth_panic',
        sweat: true,
        torsoLean: -0.05,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
        tremble: 0.85,
        lightSide: -1, rimTint: 'rgba(248, 113, 113, 0.30)',
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx } = H;
    if (scIdx === 0 || scIdx === 1) {
      fx.drawRadialBloom(c, 540, 480, 420, 'rgba(74, 222, 128, 0.28)', 'rgba(34, 197, 94, 0.10)', 0.65);
      fx.drawDustMotes(c, t, 18, 'rgba(134, 239, 172, 0.42)');
    } else if (scIdx === 2) {
      fx.drawGodRays(c, 340, 120, 'rgba(254, 243, 199, 0.16)', 480, 1100, 0.08, t);
      fx.drawElectricArcs(c, 360, 1020, t, 3, '#FCA5A5');
    } else if (scIdx === 3 || scIdx === 4) {
      fx.drawGodRays(c, 540, 60, scIdx === 4 ? 'rgba(74, 222, 128, 0.18)' : 'rgba(254, 240, 138, 0.20)', 560, 1200, 0.03, t);
      fx.drawDustMotes(c, t, 20, 'rgba(254, 240, 138, 0.45)');
    } else if (scIdx === 5 || scIdx === 6) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.22)', 520, 1150, 0.0, t);
      if (scIdx === 5 && p > 0.35) {
        fx.drawRadialBloom(c, 540, 960, 380, 'rgba(239, 68, 68, 0.24)', 'rgba(220, 38, 38, 0.08)', 0.62);
      }
    } else if (scIdx === 7) {
      if (p >= 0.56) {
        fx.drawRadialBloom(c, 700, 1060, 480, 'rgba(239, 68, 68, 0.46)', 'rgba(220, 38, 38, 0.16)', 0.80);
      }
    } else if (scIdx === 8) {
      if (p >= 0.42) {
        fx.drawRadialBloom(c, 540, 740, 460, 'rgba(239, 68, 68, 0.34)', 'rgba(220, 38, 38, 0.12)', 0.72);
      }
    } else if (scIdx === 9) {
      if (Math.sin(t * 14) > 0) {
        fx.drawRadialBloom(c, 540, 520, 520, 'rgba(239, 68, 68, 0.44)', 'rgba(220, 38, 38, 0.15)', 0.78);
      }
    }
  }

  return { render3D, renderOverlay };
}
