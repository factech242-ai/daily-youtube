/**
 * FACTECK v11.0 — Rick's Clips 1:1 Flagship Parity Test Scene Module
 * Topic: "How One Missing Hyphen Blew Up An $18.5M NASA Rocket" (Mariner 1, July 22 1962)
 *
 * Built strictly from styles/ricks_clips.md:
 *   - 4 Complete, brightly-lit, full-color 3D architectural sets (NASA Mission Control,
 *     Cape Canaveral Dawn Launch Pad, 1962 IBM Tape-Drive Mainframe Room, Upper-Atmosphere Sky & Earth)
 *   - Expressive white-faced bold-ink-outlined 2D cartoon stickmen placed PHYSICALLY INSIDE 3D space
 *     (occluded behind 3D desks/consoles, casting grounded floor shadow discs, swapping faces on beat)
 *   - Diegetic in-world 3D monitors/clocks/buttons ("OFF COURSE", "MET 00:04:53", "DESTRUCT", "GUIDO")
 *   - First-person POV solid-black stick hands holding a detailed 3D Fortran code clipboard
 *   - Zero chrome clutter, 10 distinct Shot-Director cuts (2.5–3.5s each)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1b2640);
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);

  // Warm-vs-Cool Studio Lighting (brightly legible, rich contrast — zero muddy voids!)
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.05);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
  keyLight.position.set(5, 10, 8);
  scene.add(keyLight);

  const coolFill = new THREE.DirectionalLight(0x7dd3fc, 0.95);
  coolFill.position.set(-7, 6, 4);
  scene.add(coolFill);

  const accentPt = new THREE.PointLight(0xf59e0b, 8, 22, 1.5);
  accentPt.position.set(1.5, 4.2, 2.0);
  scene.add(accentPt);

  // ═══════════════════════════════════════════════════════════════════════════
  // SET 1: NASA MISSION CONTROL ROOM (Shots 0, 2, 3, 7, 9 — matches 03_astronauts_02!)
  // ═══════════════════════════════════════════════════════════════════════════
  const mcGroup = new THREE.Group();

  // Speckled blue-gray Mission Control floor texture (authentic Rick's Clips detail!)
  const floorTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#4B648D';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 480; i++) {
      const x = (i * 73) % w, y = (i * 139) % h;
      c.fillStyle = i % 3 === 0 ? '#93C5FD' : i % 3 === 1 ? '#334155' : '#CBD5E1';
      c.fillRect(x, y, 5 + (i % 5), 4);
    }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(6, 6);
  const mcFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.62, metalness: 0.08 })
  );
  mcFloor.rotation.x = -Math.PI / 2;
  mcGroup.add(mcFloor);

  // Navy acoustic-tile back wall + side walls + ceiling with glowing cyan strip light!
  const wallTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#1E2D4E';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(148, 163, 184, 0.20)';
    c.lineWidth = 3;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.78 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), wallMat);
  backWall.position.set(0, 5.5, -4.6);
  mcGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-6.5, 5.5, 1.5);
  mcGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(6.5, 5.5, 1.5);
  mcGroup.add(rightWall);

  // Ceiling with acoustic grid + bright cyan horizontal cove light strip!
  const ceilTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#3B4F75';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(203, 213, 225, 0.25)';
    c.lineWidth = 4;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 16),
    new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.82 })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 7.65, 0);
  mcGroup.add(ceil);

  const cyanStrip = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.14, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd })
  );
  cyanStrip.position.set(0, 6.88, -4.32);
  mcGroup.add(cyanStrip);

  // Amber LED Mission Clock Bar above the giant wall screen ("MET 00:04:53") — sized for 9:16 uncropped readability!
  const clockTex = makeCanvasTexture(1024, 128, (c, w, h) => {
    c.fillStyle = '#0B1120';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#334155'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
    const cols = [
      ['MET', '00:04:53'],
      ['GMT', '09:21:14'],
      ['STATUS', 'OFF NOMINAL'],
    ];
    cols.forEach(([lbl, val], i) => {
      const x = 42 + i * 338;
      c.fillStyle = '#94A3B8'; c.font = '700 22px "DejaVu Sans",sans-serif';
      c.fillText(lbl, x, 34);
      c.fillStyle = '#FACC15'; c.font = '900 44px "DejaVu Sans Mono",monospace';
      c.fillText(val, x, 96);
    });
  });
  const clockBar = new THREE.Mesh(
    new THREE.BoxGeometry(5.65, 0.62, 0.22),
    new THREE.MeshBasicMaterial({ map: clockTex })
  );
  clockBar.position.set(0, 6.18, -4.42);
  mcGroup.add(clockBar);

  // Giant Wall Telemetry Screen (3 swappable diegetic textures: OFF COURSE, SIGNAL LOST, COST OF 1 HYPHEN!)
  function makeBigScreenTex(bannerText, bannerCol, subLine, graphMode) {
    return makeCanvasTexture(1024, 620, (c, w, h) => {
      c.fillStyle = '#3B1D36';
      c.fillRect(0, 0, w, h);
      // Hazard banner top bar
      c.fillStyle = bannerCol;
      c.fillRect(22, 20, w - 44, 134);
      c.fillStyle = '#FACC15';
      for (let sx = 36; sx < 140; sx += 24) {
        c.beginPath(); c.moveTo(sx, 20); c.lineTo(sx + 12, 20); c.lineTo(sx, 50); c.lineTo(sx - 12, 50); c.fill();
      }
      c.fillStyle = '#FFFFFF';
      c.font = '900 76px "Montserrat","DejaVu Sans",sans-serif';
      c.textAlign = 'center';
      c.fillText(bannerText, w / 2, 124);

      // Dark telemetry chart box
      c.fillStyle = '#141724';
      c.fillRect(36, 178, w - 72, 404);
      c.strokeStyle = '#F87171'; c.lineWidth = 4; c.strokeRect(36, 178, w - 72, 404);

      c.textAlign = 'left';
      c.fillStyle = '#E2E8F0'; c.font = '700 26px "DejaVu Sans Mono",monospace';
      c.fillText(subLine, 60, 222);

      if (graphMode === 'offcourse') {
        // Dashed planned trajectory vs sharp veering red actual curve!
        c.strokeStyle = '#E2E8F0'; c.lineWidth = 8; c.setLineDash([18, 14]);
        c.beginPath(); c.moveTo(85, 510); c.quadraticCurveTo(460, 360, 910, 250); c.stroke();
        c.setLineDash([]);
        c.strokeStyle = '#EF4444'; c.lineWidth = 11;
        c.beginPath(); c.moveTo(85, 510); c.quadraticCurveTo(360, 425, 480, 395);
        c.quadraticCurveTo(640, 360, 740, 535); c.stroke();
        c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(740, 535, 14, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#FCA5A5'; c.font = '800 30px "DejaVu Sans",sans-serif';
        c.fillText('PLANNED', 110, 465);
        c.fillStyle = '#EF4444';
        c.fillText('VEERING!', 660, 475);
      } else if (graphMode === 'signal') {
        c.strokeStyle = '#38BDF8'; c.lineWidth = 8;
        c.beginPath();
        for (let x = 75; x < 540; x += 10) {
          const y = 400 + Math.sin(x * 0.085) * 62;
          if (x === 75) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
        c.strokeStyle = '#EF4444'; c.lineWidth = 8;
        c.beginPath(); c.moveTo(540, 400); c.lineTo(940, 400); c.stroke();
        c.fillStyle = '#EF4444'; c.font = '900 44px "DejaVu Sans Mono",monospace';
        c.textAlign = 'center';
        c.fillText('NO RADAR LOCK', 740, 340);
      } else {
        c.textAlign = 'center';
        c.fillStyle = '#FACC15'; c.font = '900 112px "Montserrat","DejaVu Sans",sans-serif';
        c.fillText('$18,500,000', w / 2, 382);
        c.fillStyle = '#CBD5E1'; c.font = '800 32px "DejaVu Sans Mono",monospace';
        c.fillText('MARINER 1 LOSS · MISSING OVERBAR (-)', w / 2, 478);
      }
    });
  }
  const scrTexOffCourse = makeBigScreenTex('OFF COURSE', '#DC2626', 'MARINER 1 // TRAJ PLAN VS ACTUAL', 'offcourse');
  const scrTexSignal = makeBigScreenTex('SIGNAL LOST', '#D97706', 'GROUND RADAR TELEMETRY // LINK DOWN', 'signal');
  const scrTexCost = makeBigScreenTex('1 MISSING HYPHEN', '#2563EB', 'POST-FLIGHT AUDIT // JULY 1962', 'cost');

  const bigScreenMat = new THREE.MeshBasicMaterial({ map: scrTexOffCourse });
  const bigScreen = new THREE.Mesh(new THREE.PlaneGeometry(5.65, 3.45), bigScreenMat);
  bigScreen.position.set(0, 4.02, -4.45);
  mcGroup.add(bigScreen);

  // Side Telemetry Monitor on right wall
  const sideMonTex = makeCanvasTexture(256, 384, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#38BDF8'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8);
    c.strokeStyle = '#FACC15'; c.lineWidth = 4;
    c.beginPath();
    for (let x = 18; x < w - 18; x += 8) {
      const y = 90 + Math.sin(x * 0.14) * 28;
      if (x === 18) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
    c.fillStyle = '#38BDF8';
    for (let i = 0; i < 10; i++) c.fillRect(24, 165 + i * 18, 90 + (i * 37) % 110, 9);
  });
  const sideMon = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.0, 0.14), new THREE.MeshBasicMaterial({ map: sideMonTex }));
  sideMon.position.set(3.65, 4.02, -4.4);
  mcGroup.add(sideMon);

  // 3D "GUIDO" Mission Control Console Desk (Left) — occludes seated controllers!
  const deskMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.3 });
  const deskTopMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 });
  const guidoTex = makeCanvasTexture(256, 64, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFFFFF'; c.font = '900 34px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('GUIDO', w / 2, 44);
  });
  const leftDesk = new THREE.Group();
  leftDesk.position.set(-1.68, 0, -0.35);
  const deskBody = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.45, 1.25), deskMat);
  deskBody.position.y = 0.725;
  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.90, 0.12, 1.40), deskTopMat);
  deskTop.position.y = 1.50;
  const guidoSign = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.30), new THREE.MeshBasicMaterial({ map: guidoTex }));
  guidoSign.position.set(0, 1.15, 0.64);
  // Keyboards on desk
  const kb1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.10, 0.38), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  kb1.position.set(-0.58, 1.60, 0.16);
  const kb2 = kb1.clone(); kb2.position.x = 0.58;
  leftDesk.add(deskBody, deskTop, guidoSign, kb1, kb2);
  mcGroup.add(leftDesk);

  // Right Side Console Cabinet + Colorful Binders (matching 03_astronauts_02!)
  const rightDesk = new THREE.Group();
  rightDesk.position.set(2.35, 0, -1.55);
  const rBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.55, 1.25), deskMat);
  rBody.position.y = 0.775;
  const rTop = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.12, 1.38), deskTopMat);
  rTop.position.y = 1.60;
  const binderCols = [0xf8fafc, 0xef4444, 0xfacc15, 0x3b82f6];
  binderCols.forEach((col, i) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.68, 0.48), new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }));
    b.position.set(-0.35 + i * 0.20, 2.0, -0.15);
    rightDesk.add(b);
  });
  rightDesk.add(rBody, rTop);
  mcGroup.add(rightDesk);

  // Physical 3D "DESTRUCT" Red Button Pedestal with Flipped-Up Yellow Safety Guard!
  const btnPedestal = new THREE.Group();
  btnPedestal.position.set(1.36, 0, 0.68);
  const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.10, 32), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6 }));
  pedBase.position.y = 0.05;
  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.038, 12, 32), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
  pedRing.rotation.x = Math.PI / 2; pedRing.position.y = 0.08;
  const pedPole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.65, 18), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7 }));
  pedPole.position.y = 0.90;
  const btnHead = new THREE.Group();
  btnHead.position.set(0, 1.82, 0);
  btnHead.rotation.x = 0.36;
  const btnBox = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.30, 0.74), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 }));
  const destructLbl = makeCanvasTexture(256, 64, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#DC2626'; c.font = '900 38px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('DESTRUCT', w / 2, 44);
  });
  const btnLabel = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.16), new THREE.MeshBasicMaterial({ map: destructLbl }));
  btnLabel.rotation.x = -Math.PI / 2; btnLabel.position.set(0, 0.155, 0.25);
  const redDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.65, roughness: 0.2 })
  );
  redDome.position.set(0, 0.14, -0.05);
  // Translucent yellow flip-up safety guard!
  const safetyGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.60, 0.54, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.35, transparent: true, opacity: 0.82 })
  );
  safetyGuard.position.set(0, 0.42, -0.33);
  btnHead.add(btnBox, btnLabel, redDome, safetyGuard);
  btnPedestal.add(pedBase, pedRing, pedPole, btnHead);
  mcGroup.add(btnPedestal);

  // Embedded 2D Cartoon NASA Characters Physically Placed Inside 3D Mission Control!
  // Seated engineers behind GUIDO desk (z = -1.25 -> naturally occluded behind desk at z = -0.35!)
  const eng1 = createRickCharacterMesh({
    shirtColor: '#3B82F6', shirtShade: '#1D4ED8', hasButtons: true, hairStyle: 'parted', hairColor: '#92400E',
    headset: true, emotion: 'nervous', pose: 'sit_type', seated: true,
  }, 2.65);
  eng1.position.set(-2.22, 0.35, -1.25);
  mcGroup.add(eng1);

  const eng2 = createRickCharacterMesh({
    shirtColor: '#64748B', shirtShade: '#475569', hasButtons: true, hairStyle: 'parted', hairColor: '#1E293B',
    headset: true, emotion: 'shocked', sweat: true, pose: 'sit_type', seated: true,
  }, 2.65);
  eng2.position.set(-1.12, 0.35, -1.25);
  mcGroup.add(eng2);

  // Foreground Flight Director variants (swapped cleanly per shot emotion — zero frozen faces!)
  const dirShocked = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#1E3A8A', hasButtons: true,
    hairStyle: 'parted', hairColor: '#292524', headset: true, emotion: 'shocked', sweat: true, pose: 'stand',
  }, 3.10);
  dirShocked.position.set(-0.05, 0, 1.05);
  mcGroup.add(dirShocked);

  const dirConfident = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#1E3A8A', hasButtons: true,
    hairStyle: 'parted', hairColor: '#292524', headset: true, emotion: 'confident', pose: 'point_right',
  }, 3.10);
  dirConfident.position.set(-0.05, 0, 1.05);
  dirConfident.visible = false;
  mcGroup.add(dirConfident);

  const dirDeadpan = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#1E3A8A', hasButtons: true,
    hairStyle: 'parted', hairColor: '#292524', headset: true, emotion: 'deadpan', pose: 'mug',
  }, 3.10);
  dirDeadpan.position.set(-0.18, 0, 1.05);
  dirDeadpan.visible = false;
  mcGroup.add(dirDeadpan);

  const safetyOfficer = createRickCharacterMesh({
    shirtColor: '#E2E8F0', shirtShade: '#94A3B8', hasTie: true, tieColor: '#991B1B', badgeText: 'RSO',
    hairStyle: 'parted', hairColor: '#1E293B', glasses: true, mustache: true, emotion: 'panic', sweat: true, pose: 'button_hover',
  }, 3.10);
  safetyOfficer.position.set(0.24, 0, 0.72);
  safetyOfficer.visible = false;
  mcGroup.add(safetyOfficer);

  // Sticky note prop on right side for Shot 9 comedy punchline ("CHECK THE HYPHENS!")
  const noteTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#FEF08A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#CA8A04'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = '#B91C1C'; c.font = '900 38px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('CHECK', w / 2, 84);
    c.fillText('THE', w / 2, 134);
    c.fillText('HYPHENS!', w / 2, 184);
  });
  const stickyNote = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshBasicMaterial({ map: noteTex }));
  stickyNote.position.set(1.62, 2.75, -0.45);
  stickyNote.rotation.z = -0.08;
  stickyNote.visible = false;
  mcGroup.add(stickyNote);

  scene.add(mcGroup);

  // ═══════════════════════════════════════════════════════════════════════════
  // SET 2: CAPE CANAVERAL DAWN LAUNCH PAD (Shot 1)
  // ═══════════════════════════════════════════════════════════════════════════
  const padGroup = new THREE.Group();
  const padFloorTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#78716C'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#57534E'; c.lineWidth = 4;
    for (let i = 0; i < w; i += 64) { c.strokeRect(i, 0, 64, h); }
    c.fillStyle = '#FACC15'; c.fillRect(0, 230, w, 16);
  });
  padFloorTex.wrapS = padFloorTex.wrapT = THREE.RepeatWrapping;
  padFloorTex.repeat.set(5, 5);
  const padFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshStandardMaterial({ map: padFloorTex, roughness: 0.85 })
  );
  padFloor.rotation.x = -Math.PI / 2;
  padGroup.add(padFloor);

  // Sunlit dawn sky dome backdrop with soft clouds
  const dawnTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1D4ED8'); g.addColorStop(0.55, '#60A5FA'); g.addColorStop(0.84, '#FDBA74'); g.addColorStop(1, '#FED7AA');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (const [cx, cy, r] of [[95, 130, 38], [130, 125, 48], [168, 134, 34], [360, 175, 42], [402, 170, 52], [442, 180, 34]]) {
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
    }
  });
  const padSky = new THREE.Mesh(new THREE.PlaneGeometry(42, 26), new THREE.MeshBasicMaterial({ map: dawnTex }));
  padSky.position.set(0, 11, -14);
  padGroup.add(padSky);

  // Red & White 3D Lattice Launch Gantry Tower
  const gantry = new THREE.Group();
  gantry.position.set(-1.75, 0, -3.5);
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
  for (const [px, pz] of [[-0.65, -0.65], [0.65, -0.65], [-0.65, 0.65], [0.65, 0.65]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 9.5, 0.18), redMat);
    leg.position.set(px, 4.75, pz);
    gantry.add(leg);
  }
  for (let y = 1.2; y <= 8.8; y += 1.5) {
    const tier = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 1.5), y % 3 < 1.5 ? whiteMat : redMat);
    tier.position.y = y;
    gantry.add(tier);
  }
  padGroup.add(gantry);

  // Sleek 3D Atlas-Agena Mariner 1 Rocket + Bright Exhaust Flame Cone!
  function buildAtlasRocket() {
    const r = new THREE.Group();
    const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.65, roughness: 0.25 });
    const darkBand = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 4.6, 28), silverMat);
    body.position.y = 2.6;
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.51, 0.55, 28), darkBand);
    stripe.position.y = 3.55;
    const stripe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.54, 0.32, 28), redMat);
    stripe2.position.y = 1.55;
    const fairing = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.55, 28), whiteMat);
    fairing.position.y = 5.65;
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.46, 0.55, 20), darkBand);
    nozzle.position.y = 0.05;
    const flameOuter = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 2.8, 24),
      new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.88 })
    );
    flameOuter.rotation.x = Math.PI; flameOuter.position.y = -1.45;
    const flameInner = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 1.85, 20),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    flameInner.rotation.x = Math.PI; flameInner.position.y = -1.05;
    r.add(body, stripe, stripe2, fairing, nozzle, flameOuter, flameInner);
    r.userData.flameOuter = flameOuter;
    return r;
  }
  const padRocket = buildAtlasRocket();
  padRocket.position.set(0.35, 1.5, -3.4);
  padGroup.add(padRocket);

  // Exhaust Cloud Cluster at Launch Pad Base
  const smokeSpheres = [];
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(0.55 + (i % 4) * 0.24, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.95 })
    );
    s.position.set(-2.1 + i * 0.38, 0.4 + (i % 3) * 0.35, -3.2 + ((i % 3) - 1) * 0.7);
    padGroup.add(s);
    smokeSpheres.push(s);
  }

  // 2 Hard-Hat NASA Launch Pad Engineers in Foreground — cleanly inside 9:16 frame!
  const padEng1 = createRickCharacterMesh({
    shirtColor: '#F97316', shirtShade: '#C2410C', hardHat: '#FACC15',
    emotion: 'amazed', pose: 'point_right',
  }, 2.55);
  padEng1.position.set(-1.12, 0, 2.5);
  padGroup.add(padEng1);

  const padEng2 = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hardHat: '#FACC15',
    glasses: true, emotion: 'confident', pose: 'stand', facing: -1,
  }, 2.55);
  padEng2.position.set(1.20, 0, 2.75);
  padGroup.add(padEng2);

  padGroup.visible = false;
  scene.add(padGroup);

  // ═══════════════════════════════════════════════════════════════════════════
  // SET 3: 1962 IBM TAPE-DRIVE MAINFRAME ROOM (Shot 5)
  // ═══════════════════════════════════════════════════════════════════════════
  const ibmGroup = new THREE.Group();
  const tileTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#475569';
    c.fillRect(0, 0, w / 2, h / 2); c.fillRect(w / 2, h / 2, w / 2, h / 2);
  });
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
  tileTex.repeat.set(9, 9);
  const ibmFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 22),
    new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.35 })
  );
  ibmFloor.rotation.x = -Math.PI / 2;
  ibmGroup.add(ibmFloor);

  const ibmBack = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 10),
    new THREE.MeshStandardMaterial({ color: 0x2a3b55, roughness: 0.75 })
  );
  ibmBack.position.set(0, 5, -4.2);
  ibmGroup.add(ibmBack);

  const ibmBadgeTex = makeCanvasTexture(256, 64, (c, w, h) => {
    c.fillStyle = '#CBD5E1'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1E3A8A'; c.font = '900 36px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('IBM 7090', w / 2, 44);
  });

  // 4 Towering 3D IBM 7090 Tape-Drive Cabinets with Spinning Reels!
  const tapeReels = [];
  const cabBlue = new THREE.MeshStandardMaterial({ color: 0x3b6ea5, metalness: 0.45, roughness: 0.38 });
  const cabPanel = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });
  for (let i = 0; i < 4; i++) {
    const cab = new THREE.Group();
    cab.position.set(-3.15 + i * 2.1, 0, -2.5);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 5.2, 1.35), cabBlue);
    body.position.y = 2.6;
    const windowBox = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.85, 0.12), cabPanel);
    windowBox.position.set(0, 3.55, 0.66);
    const badge = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.32), new THREE.MeshBasicMaterial({ map: ibmBadgeTex }));
    badge.position.set(0, 4.78, 0.69);
    cab.add(body, windowBox, badge);
    // Dual Spinning Tape Reels!
    for (const rx of [-0.35, 0.35]) {
      const reel = new THREE.Group();
      reel.position.set(rx, 3.62, 0.76);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.08, 24), whiteMat);
      disc.rotation.x = Math.PI / 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.11), redMat);
      reel.add(disc, spoke);
      cab.add(reel);
      tapeReels.push(reel);
    }
    // Blinking Error LEDs
    for (let k = 0; k < 5; k++) {
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.12, 0.08),
        new THREE.MeshBasicMaterial({ color: k % 2 === 0 ? 0xef4444 : 0xfacc15 })
      );
      led.position.set(-0.5 + k * 0.25, 2.25, 0.68);
      cab.add(led);
    }
    ibmGroup.add(cab);
  }

  // Overhead Red Alarm Beacon!
  const beacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.48, 20),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  beacon.position.set(0, 5.85, -1.6);
  ibmGroup.add(beacon);

  // Panicked Programmer with NASA Coffee Mug standing inside the Mainframe Room!
  const progPanic = createRickCharacterMesh({
    shirtColor: '#FEF3C7', shirtShade: '#FDE68A', hasTie: true, tieColor: '#DC2626',
    hairStyle: 'tuft', hairColor: '#451A03', glasses: true, emotion: 'panic', sweat: true, pose: 'mug',
  }, 3.05);
  progPanic.position.set(0.05, 0, 1.35);
  ibmGroup.add(progPanic);

  ibmGroup.visible = false;
  scene.add(ibmGroup);

  // ═══════════════════════════════════════════════════════════════════════════
  // SET 4: UPPER-ATMOSPHERE SKY & CURVED EARTH (Shots 6 & 8)
  // ═══════════════════════════════════════════════════════════════════════════
  const skyGroup = new THREE.Group();
  const spaceGradTex = makeCanvasTexture(512, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#070E20'); g.addColorStop(0.55, '#173062'); g.addColorStop(1, '#2563EB');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFFFFF';
    for (let i = 0; i < 110; i++) {
      c.beginPath(); c.arc((i * 89) % w, (i * 53) % (h * 0.70), 1.2 + (i % 2), 0, Math.PI * 2); c.fill();
    }
  });
  const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshBasicMaterial({ map: spaceGradTex }));
  skyPlane.position.set(0, 5, -14);
  skyGroup.add(skyPlane);

  // Textured Curved Earth Horizon Sphere below with clouds & continents (like 03_astronauts_storyboard!)
  const earthTex = makeCanvasTexture(512, 256, (c, w, h) => {
    c.fillStyle = '#0284C7'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#22C55E';
    for (const [x, y, rx, ry] of [[110, 90, 65, 36], [280, 110, 85, 42], [430, 85, 58, 34]]) {
      c.beginPath(); c.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = 'rgba(255,255,255,0.68)';
    for (const [x, y, rx, ry] of [[80, 75, 55, 16], [230, 65, 70, 18], [375, 105, 65, 16], [160, 135, 60, 15]]) {
      c.beginPath(); c.ellipse(x, y, rx, ry, -0.1, 0, Math.PI * 2); c.fill();
    }
  });
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(14, 48, 32),
    new THREE.MeshStandardMaterial({ map: earthTex, emissive: 0x0369a1, emissiveIntensity: 0.25, roughness: 0.65 })
  );
  earth.position.set(0, -14.0, -5);
  skyGroup.add(earth);

  // Glowing cyan atmospheric horizon rim around Earth!
  const atmoRim = new THREE.Mesh(
    new THREE.SphereGeometry(14.35, 48, 32),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.28, side: THREE.BackSide })
  );
  atmoRim.position.copy(earth.position);
  skyGroup.add(atmoRim);

  const skyRocket = buildAtlasRocket();
  skyRocket.scale.setScalar(0.46);
  skyRocket.position.set(0.1, 3.6, -1.5);
  skyGroup.add(skyRocket);

  // Green Dashed Expected-Path Markers + Red Veering Trail Dots
  const pathDots = [];
  for (let i = 0; i < 8; i++) {
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.34, 0.13), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    d.position.set(-1.35 + i * 0.28, 1.3 + i * 0.68, -1.7);
    d.rotation.z = -0.36;
    skyGroup.add(d);
    pathDots.push(d);
  }

  const fireballGroup = new THREE.Group();
  fireballGroup.position.set(0.0, 3.7, -1.2);
  const fbWhite = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const fbCore = new THREE.Mesh(new THREE.SphereGeometry(1.45, 24, 24), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.92 }));
  const fbMid = new THREE.Mesh(new THREE.SphereGeometry(2.05, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.72 }));
  const fbRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.12, 14, 48), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.78 }));
  fireballGroup.add(fbWhite, fbCore, fbMid, fbRing);
  const debrisShards = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.42 + (i % 3) * 0.22, 14, 14),
      new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xef4444 : i % 3 === 1 ? 0xfb923c : 0x475569, transparent: true, opacity: 0.85 })
    );
    puff.position.set(Math.cos(a) * 1.65, Math.sin(a) * 1.65, ((i % 3) - 1) * 0.35);
    fireballGroup.add(puff);

    const shard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.10, 0.10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    shard.userData = { vx: Math.cos(a + 0.3), vy: Math.sin(a + 0.3) };
    fireballGroup.add(shard);
    debrisShards.push(shard);
  }
  fireballGroup.visible = false;
  skyGroup.add(fireballGroup);

  // 3 Stunned Foreground Controllers watching explosion in Shot 8 — ALL 3 100% uncropped!
  const obs1 = createRickCharacterMesh({ shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, headset: true, emotion: 'amazed', pose: 'hands_up' }, 2.25);
  obs1.position.set(-1.12, -1.10, 2.65);
  const obs2 = createRickCharacterMesh({ shirtColor: '#3B82F6', shirtShade: '#1D4ED8', headset: true, emotion: 'shocked', sweat: true, pose: 'panic_head' }, 2.25);
  obs2.position.set(0.0, -1.10, 2.80);
  const obs3 = createRickCharacterMesh({ shirtColor: '#64748B', shirtShade: '#475569', glasses: true, emotion: 'amazed', pose: 'hands_up', facing: -1 }, 2.25);
  obs3.position.set(1.12, -1.10, 2.65);
  const obsGroup = new THREE.Group();
  obsGroup.add(obs1, obs2, obs3);
  obsGroup.visible = false;
  skyGroup.add(obsGroup);

  skyGroup.visible = false;
  scene.add(skyGroup);

  // ═══════════════════════════════════════════════════════════════════════════
  // SHOT 4 PROP: 3D FORTRAN CODE CLIPBOARD FOR FIRST-PERSON POV INSERT!
  // ═══════════════════════════════════════════════════════════════════════════
  const clipTex = makeCanvasTexture(680, 900, (c, w, h) => {
    // Warm wooden clipboard border + crisp cream Fortran engineering sheet
    c.fillStyle = '#92400E'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#451A03'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = '#FFFBEB'; c.fillRect(36, 76, w - 72, h - 112);
    // Silver metallic top clip
    c.fillStyle = '#94A3B8'; c.strokeStyle = '#1E293B'; c.lineWidth = 6;
    c.beginPath(); c.roundRect(w / 2 - 110, 14, 220, 74, 14); c.fill(); c.stroke();

    c.fillStyle = '#1E293B'; c.font = '900 36px "DejaVu Sans Mono",monospace';
    c.fillText('NASA MARINER 1', 72, 154);
    c.fillStyle = '#64748B'; c.font = '700 24px "DejaVu Sans Mono",monospace';
    c.fillText('GUIDANCE EQ. SPEC (1962)', 72, 196);
    c.strokeStyle = '#CBD5E1'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(64, 218); c.lineTo(w - 64, 218); c.stroke();

    // Handwritten spec (WITH overbar hyphen)
    c.fillStyle = '#15803D'; c.font = '900 28px "DejaVu Sans",sans-serif';
    c.fillText('SPEC (CORRECT):', 72, 286);
    c.fillStyle = '#0F172A'; c.font = '900 72px "DejaVu Serif",serif';
    c.fillText('R', 96, 396);
    // Crisp bold green overbar hyphen above R!
    c.fillStyle = '#16A34A'; c.fillRect(94, 310, 56, 13);
    c.fillStyle = '#0F172A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
    c.fillText('= SMOOTH VELOCITY', 170, 386);

    // Typed Fortran punch card (MISSING overbar hyphen!)
    c.fillStyle = '#DC2626'; c.font = '900 28px "DejaVu Sans",sans-serif';
    c.fillText('TYPED CODE (BUG!):', 72, 505);
    c.fillStyle = '#0F172A'; c.font = '900 72px "DejaVu Serif",serif';
    c.fillText('R', 96, 616);
    c.fillStyle = '#0F172A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
    c.fillText('= RAW NOISE!!', 170, 606);

    // Bold red hand-drawn circle + callout highlighting the missing overbar!
    c.strokeStyle = '#EF4444'; c.lineWidth = 10;
    c.beginPath(); c.ellipse(122, 540, 52, 34, -0.08, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#DC2626'; c.font = '900 32px "DejaVu Sans",sans-serif';
    c.fillText('MISSING HYPHEN!', 195, 550);

    // Punch card holes strip at bottom
    c.fillStyle = '#334155';
    for (let hx = 74; hx < w - 74; hx += 34) c.fillRect(hx, 735, 18, 38);
  });
  const povClipboard = new THREE.Mesh(
    new THREE.BoxGeometry(2.30, 3.05, 0.08),
    new THREE.MeshBasicMaterial({ map: clipTex })
  );
  povClipboard.position.set(0, 3.12, 2.85);
  povClipboard.rotation.set(-0.04, 0.02, 0.015);
  povClipboard.visible = false;
  mcGroup.add(povClipboard);

  function render3D({ scIdx, t, sceneT, p }) {
    // Toggle active 3D set cleanly per Shot-Director cut
    mcGroup.visible = [0, 2, 3, 4, 7, 9].includes(scIdx);
    padGroup.visible = scIdx === 1;
    ibmGroup.visible = scIdx === 5;
    skyGroup.visible = scIdx === 6 || scIdx === 8;

    // Reset Mission Control character & prop visibility
    dirShocked.visible = scIdx === 0;
    dirConfident.visible = scIdx === 3;
    dirDeadpan.visible = scIdx === 9;
    safetyOfficer.visible = scIdx === 7;
    povClipboard.visible = scIdx === 4;
    stickyNote.visible = scIdx === 9;

    // Swap diegetic wall screen texture based on story beat
    bigScreenMat.map = scIdx === 2 ? scrTexSignal : scIdx === 9 ? scrTexCost : scrTexOffCourse;
    bigScreenMat.needsUpdate = true;

    // Reset dynamic button dome height before per-shot acting
    redDome.position.y = 0.14;

    // Subtle organic handheld cinema float (silky smooth, zero mechanical stiffness!)
    const cfX = Math.sin(t * 1.45) * 0.045;
    const cfY = Math.cos(t * 1.15) * 0.032;
    const smoothP = helpers.easeInOutCubic(p);

    // ── Shot-Director 10-Cut Camera + LIVE Smooth Character Acting Choreography! ──
    if (scIdx === 0) {
      // Shot 0: Wide NASA Mission Control — Smooth camera dolly + Director smoothly raises arms into alarm!
      scene.background.setHex(0x1b2640);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.72 - smoothP * 0.34);
      camera.lookAt(0.0, 3.05, -2.0);
      accentPt.color.setHex(0xef4444); accentPt.intensity = 9 + Math.sin(t * 8) * 3;

      const alarmRaise = helpers.smoothstep(0.38, 0.62, p);
      dirShocked.position.set(-0.08 + Math.sin(t * 3.0) * 0.15, 0, 1.05 + helpers.easeOutCubic(Math.min(1, p * 1.3)) * 0.20);
      dirShocked.animate(t, {
        talk: true,
        pose: 'stand',
        armRaise: alarmRaise,
        gestureAmp: 1.25,
        panicShake: 0.25 + alarmRaise * 0.30,
        eyeLookX: Math.sin(t * 4.0) * 0.65,
        eyeLookY: -0.45 + Math.sin(t * 2.8) * 0.30,
      });
      eng1.animate(t, { pose: 'sit_type', gestureAmp: 1.2, eyeLookX: 0.4, eyeLookY: -0.5, phaseOffset: 0.2 });
      eng2.animate(t, { pose: 'sit_type', talk: true, gestureAmp: 1.3, panicShake: 0.30, eyeLookX: -0.3, eyeLookY: -0.6, phaseOffset: 1.4 });
    } else if (scIdx === 1) {
      // Shot 1: Cape Canaveral Dawn Launch Pad — Smooth upward tilt tracking rocket + cheering/pointing crew!
      scene.background.setHex(0x3b82f6);
      camera.fov = 48;
      const rumble = Math.sin(t * 36) * 0.025 * (0.4 + p * 0.6);
      camera.position.set(cfX + rumble, 2.55 + cfY + rumble, 8.95 - smoothP * 0.25);
      camera.lookAt(0.0, 3.35 + smoothP * 1.05, -3.4);
      padRocket.position.y = 1.45 + helpers.easeInOutCubic(p) * 4.1;
      padRocket.userData.flameOuter.scale.set(1, 0.92 + Math.sin(t * 28) * 0.22, 1);
      smokeSpheres.forEach((s, i) => { s.scale.setScalar(1.0 + smoothP * 0.48 + Math.sin(t * 6 + i) * 0.07); });
      accentPt.color.setHex(0xf97316); accentPt.intensity = 15;

      padEng1.position.set(-1.24 + smoothP * 0.24, 0, 2.5);
      padEng1.animate(t, {
        pose: 'point_right',
        talk: true,
        walkSpeed: 7.5,
        gestureAmp: 1.3,
        eyeLookX: 0.55,
        eyeLookY: -0.2 - smoothP * 0.75,
        leanZ: -0.05 - smoothP * 0.04,
      });
      padEng2.position.set(1.26 - smoothP * 0.14, 0, 2.75);
      padEng2.animate(t, {
        pose: 'stand',
        armRaise: helpers.smoothstep(0.25, 0.48, p),
        talk: true,
        gestureAmp: 1.25,
        eyeLookX: 0.35,
        eyeLookY: -0.25 - smoothP * 0.7,
        phaseOffset: 0.9,
      });
    } else if (scIdx === 2) {
      // Shot 2: Medium Over-Desk GUIDO Console — Frantic typing smoothly erupts into raised hands!
      scene.background.setHex(0x1b2640);
      camera.fov = 48;
      camera.position.set(-1.15 + cfX, 2.60 + cfY, 5.02 - smoothP * 0.22);
      camera.lookAt(-0.95, 3.00, -2.8);
      accentPt.color.setHex(0xf59e0b); accentPt.intensity = 10;

      const panicRaise1 = helpers.smoothstep(0.40, 0.62, p);
      eng1.animate(t, {
        pose: 'sit_type',
        armRaise: panicRaise1,
        emotion: p > 0.52 ? 'shocked' : 'nervous',
        talk: true,
        gestureAmp: 1.35,
        panicShake: 0.15 + panicRaise1 * 0.45,
        eyeLookX: helpers.lerp(Math.sin(t * 4.5) * 0.45, 0.6, panicRaise1),
        eyeLookY: helpers.lerp(0.15, -0.65, panicRaise1),
        phaseOffset: 0.1,
      });
      const panicRaise2 = helpers.smoothstep(0.52, 0.74, p);
      eng2.animate(t, {
        pose: 'sit_type',
        armRaise: panicRaise2,
        emotion: 'shocked',
        talk: true,
        gestureAmp: 1.4,
        panicShake: 0.45 + panicRaise2 * 0.40,
        eyeLookX: -0.45 + Math.sin(t * 6.5) * 0.35,
        eyeLookY: -0.55,
        phaseOffset: 1.1,
      });
    } else if (scIdx === 3) {
      // Shot 3: Medium Close-Up — Confident Flight Director strides smoothly & gestures!
      scene.background.setHex(0x1b2640);
      camera.fov = 38;
      camera.position.set(-0.05 + cfX * 0.7, 2.42 + cfY * 0.7, 5.20 - smoothP * 0.26);
      camera.lookAt(-0.05, 2.25, 1.05);
      accentPt.color.setHex(0x38bdf8); accentPt.intensity = 9;

      dirConfident.position.set(-0.14 + helpers.easeOutCubic(p) * 0.20, 0, 1.05);
      dirConfident.animate(t, {
        pose: p > 0.50 ? 'point_right' : 'stand',
        talk: true,
        walkSpeed: p < 0.45 ? 6.5 : 0,
        gestureAmp: 1.3,
        eyeLookX: Math.sin(t * 3.2) * 0.35,
        eyeLookY: -0.05,
      });
      eng2.animate(t, { pose: 'sit_type', gestureAmp: 1.05, eyeLookX: 0.5, phaseOffset: 0.7 });
    } else if (scIdx === 4) {
      // Shot 4 (Midpoint Re-Hook): First-Person POV Insert — 3D Fortran Clipboard smoothly tilted & tapped!
      scene.background.setHex(0x1b2640);
      camera.fov = 44;
      camera.position.set(cfX * 0.5, 2.68 + cfY * 0.5, 8.42 - smoothP * 0.22);
      camera.lookAt(0, 2.68, 2.85);
      povClipboard.rotation.z = Math.sin(t * 2.8) * 0.032;
      povClipboard.position.y = 3.12 + Math.sin(t * 3.8) * 0.045;
      accentPt.color.setHex(0xfff5e4); accentPt.intensity = 10;
      eng1.animate(t, { pose: 'sit_type', gestureAmp: 1.0 });
    } else if (scIdx === 5) {
      // Shot 5: 1962 IBM 7090 Tape-Drive Mainframe Room — Panicked coder paces smoothly under rotating alarm sweep!
      scene.background.setHex(0x1e293b);
      camera.fov = 46;
      camera.position.set(0.05 + cfX, 2.75 + cfY, 7.32 - smoothP * 0.25);
      camera.lookAt(0.0, 2.85, -1.8);
      tapeReels.forEach((r, idx) => { r.rotation.z = t * (idx % 2 === 0 ? 9.5 : -7.8); });
      const alarmFlash = 0.5 + 0.5 * Math.sin(t * 14);
      beacon.material.color.setHex(alarmFlash > 0.5 ? 0xef4444 : 0x7f1d1d);
      accentPt.color.setHex(0xef4444); accentPt.intensity = 7 + alarmFlash * 13;

      const paceX = Math.sin(p * Math.PI * 2.1) * 0.70;
      const paceDir = Math.cos(p * Math.PI * 2.1) >= 0 ? 1 : -1;
      progPanic.position.set(paceX, 0, 1.35 + Math.cos(p * Math.PI * 2) * 0.14);
      progPanic.animate(t, {
        pose: 'mug',
        facing: paceDir,
        talk: true,
        walkSpeed: 12.5,
        gestureAmp: 1.4,
        panicShake: 0.85,
        eyeLookX: paceDir * 0.55,
        eyeLookY: -0.35 + Math.sin(t * 8) * 0.25,
      });
    } else if (scIdx === 6) {
      // Shot 6: Upper-Atmosphere Sky — Smooth arcing pitch-over with fiery exhaust & glowing Earth!
      scene.background.setHex(0x173062);
      fireballGroup.visible = false;
      obsGroup.visible = false;
      skyRocket.visible = true;
      pathDots.forEach((d) => { d.visible = true; });
      camera.fov = 46;
      camera.position.set(cfX, 3.2 + cfY, 9.25 - smoothP * 0.35);
      camera.lookAt(0.0, 3.0, -1.5);
      skyRocket.position.set(-0.6 + smoothP * 1.65, 4.4 - smoothP * 1.45 + Math.sin(t * 12) * 0.12, -1.5);
      skyRocket.rotation.z = -0.30 - smoothP * 1.48 + Math.sin(t * 16) * 0.14;
      skyRocket.userData.flameOuter.scale.set(1, 0.92 + Math.sin(t * 28) * 0.26, 1);
      accentPt.color.setHex(0xf97316); accentPt.intensity = 12;
    } else if (scIdx === 7) {
      // Shot 7: Hero 3D Prop Shot — Panicked RSO trembles then SLAMS red DESTRUCT dome down with impact recoil!
      scene.background.setHex(0x1b2640);
      camera.fov = 42;
      const press = helpers.smoothstep(0.54, 0.72, p);
      const impactRecoil = press > 0.1 && press < 0.98 ? Math.sin(press * Math.PI) * 0.12 : 0;
      camera.position.set(0.84 + cfX * 0.6 + impactRecoil * 0.5, 2.30 + cfY * 0.6 - impactRecoil, 5.48 - smoothP * 0.32);
      camera.lookAt(0.82, 2.00, 0.68);
      redDome.position.y = 0.14 - press * 0.11;
      redDome.material.emissiveIntensity = press > 0.5 ? 2.0 : 0.75 + 0.5 * Math.sin(t * 12);
      accentPt.color.setHex(0xef4444); accentPt.intensity = press > 0.5 ? 24 : 12;

      safetyOfficer.position.set(0.42 + press * 0.16, 0, 0.96);
      safetyOfficer.animate(t, {
        pose: 'button_hover',
        talk: true,
        pressAmount: press,
        panicShake: press > 0.5 ? 0.35 : 0.92,
        gestureAmp: 1.35,
        eyeLookX: 0.75,
        eyeLookY: press > 0.5 ? 0.45 : -0.15 + Math.sin(t * 8) * 0.28,
        leanZ: -press * 0.12,
      });
    } else if (scIdx === 8) {
      // Shot 8: Wide Twilight Sky Fireball Explosion — Damped shockwave camera shake + 3 recoiling controllers!
      scene.background.setHex(0x0f172a);
      skyRocket.visible = false;
      pathDots.forEach((d) => { d.visible = false; });
      fireballGroup.visible = true;
      obsGroup.visible = true;
      camera.fov = 46;
      const shake = Math.pow(1 - helpers.clamp(p * 1.8, 0, 1), 2) * 0.18;
      camera.position.set(Math.sin(t * 46) * shake, 1.45 + Math.cos(t * 40) * shake, 8.70 - smoothP * 0.25);
      camera.lookAt(0.0, 2.05, -1.0);
      const exScale = 0.68 + helpers.easeOutCubic(p) * 0.56;
      fireballGroup.scale.setScalar(exScale);
      fbRing.scale.setScalar(0.85 + p * 0.95);
      debrisShards.forEach((sh) => {
        sh.position.set(sh.userData.vx * (1.4 + p * 2.4), sh.userData.vy * (1.4 + p * 2.4), 0.2);
        sh.rotation.z = t * 6;
      });
      accentPt.color.setHex(0xf97316); accentPt.intensity = 20;

      const recoil = Math.sin(Math.min(1, p * 3.2) * Math.PI) * -0.18;
      obs1.position.set(-1.12 - smoothP * 0.12, -1.10 + recoil, 2.65);
      obs1.animate(t, { pose: 'hands_up', talk: true, gestureAmp: 1.5, panicShake: 0.7, eyeLookX: 0.3, eyeLookY: -0.75, phaseOffset: 0.0 });
      obs2.position.set(0.0, -1.10 + recoil * 1.2, 2.80);
      obs2.animate(t, { pose: 'panic_head', talk: true, gestureAmp: 1.55, panicShake: 0.9, eyeLookX: 0, eyeLookY: -0.8, phaseOffset: 0.6 });
      obs3.position.set(1.12 + smoothP * 0.12, -1.10 + recoil, 2.65);
      obs3.animate(t, { pose: 'hands_up', talk: true, gestureAmp: 1.5, panicShake: 0.7, eyeLookX: 0.3, eyeLookY: -0.75, phaseOffset: 1.3 });
    } else {
      // Shot 9 (Seamless Loop Epilogue): Smooth coffee sip + calm volumetric cyan Mission Control light!
      scene.background.setHex(0x1b2640);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.68 - smoothP * 0.16);
      camera.lookAt(0.0, 3.05, -2.0);
      accentPt.color.setHex(0x38bdf8); accentPt.intensity = 9;

      const sip = helpers.smoothstep(0.20, 0.44, p) * (1 - helpers.smoothstep(0.70, 0.94, p));
      dirDeadpan.position.set(-0.18, 0, 1.05);
      dirDeadpan.animate(t, {
        pose: 'mug',
        talk: sip < 0.35,
        sipAmount: sip,
        gestureAmp: 0.75,
        eyeLookX: sip > 0.3 ? 0.75 : Math.sin(t * 2.5) * 0.3,
        eyeLookY: -0.05,
        leanZ: sip * 0.04,
      });
      eng1.animate(t, { pose: 'panic_head', emotion: 'deadpan', gestureAmp: 0.85, eyeLookX: 0.4, phaseOffset: 0.3 });
      eng2.animate(t, { pose: 'sit_type', emotion: 'nervous', gestureAmp: 0.9, eyeLookX: 0.2, eyeLookY: -0.4, phaseOffset: 1.2 });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  // ── Native 1080x1920 Studio Post-Processing FX & Foreground POV Overlays! ──
  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx, smoothstep, easeOutCubic, clamp } = H;

    if (scIdx === 0) {
      // Mission Control Wide: Cool cyan volumetric ceiling god-rays + red telemetry bloom + drifting air dust motes!
      fx.drawGodRays(c, 540, 110, 'rgba(125, 211, 252, 0.20)', 720, 1200, 0.06, t);
      fx.drawRadialBloom(c, 540, 480, 440, 'rgba(239, 68, 68, 0.34)', 'rgba(220, 38, 38, 0.14)', 0.55 + Math.sin(t * 7) * 0.12);
      fx.drawRadialBloom(c, 915, 1140, 190, 'rgba(248, 113, 113, 0.42)', 'rgba(250, 204, 21, 0.14)', 0.55);
      fx.drawDustMotes(c, t, 24, 'rgba(186, 230, 253, 0.55)');
    } else if (scIdx === 1) {
      // Cape Canaveral Dawn Launch Pad: Warm golden sunbeams + fiery rocket exhaust bloom + rising glowing embers!
      fx.drawGodRays(c, 820, -40, 'rgba(254, 215, 170, 0.24)', 680, 1400, -0.26, t);
      const exhaustY = 1220 - easeOutCubic(p) * 320;
      fx.drawRadialBloom(c, 595, exhaustY, 390, 'rgba(254, 240, 138, 0.72)', 'rgba(249, 115, 22, 0.36)', 0.85 + Math.sin(t * 26) * 0.1);
      fx.drawRisingEmbers(c, 595, 1360, 210, t, 32);
    } else if (scIdx === 2) {
      // GUIDO Over-Desk: Overhead cyan shafts + amber SIGNAL LOST glow + dust motes
      fx.drawGodRays(c, 480, 80, 'rgba(125, 211, 252, 0.18)', 640, 1100, 0.08, t);
      fx.drawRadialBloom(c, 680, 440, 380, 'rgba(251, 191, 36, 0.32)', 'rgba(217, 119, 6, 0.12)', 0.65);
      fx.drawDustMotes(c, t, 20, 'rgba(186, 230, 253, 0.50)');
    } else if (scIdx === 3) {
      // Flight Director Close-Up: Soft studio cyan backlight shafts + subtle rim sheen + dust motes
      fx.drawGodRays(c, 540, 40, 'rgba(147, 197, 253, 0.22)', 620, 1250, -0.08, t);
      fx.drawRadialBloom(c, 540, 480, 420, 'rgba(239, 68, 68, 0.24)', 'rgba(56, 189, 248, 0.10)', 0.55);
      fx.drawDustMotes(c, t, 18, 'rgba(224, 242, 254, 0.50)');
    } else if (scIdx === 4) {
      // Shot 4 POV Clipboard: Warm spotlight glow + animated POV stick hands tapping MISSING HYPHEN!
      fx.drawRadialBloom(c, 540, 740, 620, 'rgba(255, 251, 235, 0.18)', 'rgba(254, 240, 138, 0.06)', 0.75);

      const dy = Math.sin(t * 3.0) * 7;
      const reach = easeOutCubic(clamp((p - 0.18) / 0.28, 0, 1));
      const tapSin = Math.sin(t * 17);
      const tap = reach > 0.8 ? tapSin * 16 : 0;

      // Glowing red pulse halo right on the missing overbar hyphen when tapped!
      if (reach > 0.75) {
        fx.drawRadialBloom(c, 305, 868, 135, 'rgba(248, 113, 113, 0.55)', 'rgba(239, 68, 68, 0.20)', 0.45 + Math.max(0, tapSin) * 0.45);
      }

      c.save();
      c.strokeStyle = '#111318';
      c.fillStyle = '#111318';
      c.lineWidth = 38;
      c.lineCap = 'round';
      // Left stick arm + circular cartoon hand gripping left edge of clipboard
      c.beginPath(); c.moveTo(-20, 1940); c.lineTo(222, 1130 + dy); c.stroke();
      c.beginPath(); c.arc(232, 1110 + dy, 42, 0, Math.PI * 2); c.fill();

      // Right stick arm smoothly lifts off edge and taps right below the red MISSING HYPHEN circle!
      const rx = 858 + (370 - 858) * reach + tap * 0.4;
      const ry = 1140 + (1015 - 1140) * reach - Math.abs(tap);
      c.beginPath(); c.moveTo(1100, 1940); c.lineTo(rx, ry); c.stroke();
      c.beginPath(); c.arc(rx - 10, ry - 10, 40, 0, Math.PI * 2); c.fill();

      if (reach > 0.85 && tapSin > 0.35) {
        c.strokeStyle = '#EF4444';
        c.lineWidth = 10;
        for (const ang of [-2.4, -1.7, -0.9]) {
          c.beginPath();
          c.moveTo(295 + Math.cos(ang) * 75, 865 + Math.sin(ang) * 75);
          c.lineTo(295 + Math.cos(ang) * 115, 865 + Math.sin(ang) * 115);
          c.stroke();
        }
      }
      c.restore();
    } else if (scIdx === 5) {
      // 1962 IBM 7090 Mainframe Room: Rotating volumetric RED ALARM LIGHT SWEEP + beacon bloom + dust motes!
      const sweepAng = Math.sin(t * 5.2) * 0.65;
      const pulse = 0.55 + 0.45 * Math.sin(t * 14);
      fx.drawGodRays(c, 540, 210, `rgba(239, 68, 68, ${(0.22 + pulse * 0.16).toFixed(3)})`, 520, 1450, sweepAng, t);
      fx.drawRadialBloom(c, 540, 215, 320, 'rgba(254, 202, 202, 0.72)', 'rgba(239, 68, 68, 0.35)', 0.65 + pulse * 0.3);
      fx.drawDustMotes(c, t, 24, 'rgba(254, 202, 202, 0.55)');
    } else if (scIdx === 6) {
      // Upper-Atmosphere Sky: Glowing cyan Earth atmosphere rim bloom + fiery rocket exhaust bloom & sparks!
      fx.drawRadialBloom(c, 540, 1660, 680, 'rgba(125, 211, 252, 0.45)', 'rgba(56, 189, 248, 0.18)', 0.72);
      const rX = 420 + H.easeInOutCubic(p) * 260;
      const rY = 760 + H.easeInOutCubic(p) * 220;
      fx.drawRadialBloom(c, rX - 85, rY + 85, 230, 'rgba(254, 240, 138, 0.75)', 'rgba(249, 115, 22, 0.35)', 0.85);
      fx.drawRisingEmbers(c, rX - 95, rY + 135, 95, t * 1.4, 20);
    } else if (scIdx === 7) {
      // Hero DESTRUCT Button Slam: Pulsing red dome bloom + EXPANDING CRIMSON SHOCKWAVE & FLASH on press!
      fx.drawGodRays(c, 680, 80, 'rgba(248, 113, 113, 0.16)', 560, 1200, 0.10, t);
      const press = smoothstep(0.54, 0.72, p);
      const postSlam = clamp((p - 0.60) / 0.38, 0, 1);
      fx.drawRadialBloom(c, 745, 975, 280 + press * 180, 'rgba(254, 202, 202, 0.68)', 'rgba(239, 68, 68, 0.36)', 0.52 + press * 0.48);
      if (postSlam > 0.01) {
        fx.drawShockwaveRing(c, 745, 975, 60 + easeOutCubic(postSlam) * 560, 22 * (1 - postSlam * 0.7), '#FCA5A5', (1 - postSlam) * 0.92);
        fx.drawSparks(c, 745, 975, t, postSlam, 18, '#FEF08A', '#EF4444');
      }
      fx.drawDustMotes(c, t, 18, 'rgba(254, 202, 202, 0.45)');
    } else if (scIdx === 8) {
      // Cinema Volumetric Fireball Explosion: Incandescent white-hot bloom + double shockwaves + 44 streaked sparks + orange spill on observers!
      const blastP = clamp(p * 1.05, 0, 1);
      fx.drawRadialBloom(c, 540, 620, 620 + easeOutCubic(blastP) * 280, 'rgba(255, 255, 240, 0.88)', 'rgba(249, 115, 22, 0.45)', clamp(1.0 - blastP * 0.25, 0.55, 1));
      fx.drawShockwaveRing(c, 540, 620, 90 + easeOutCubic(blastP) * 760, 26 * (1 - blastP * 0.75), '#FEF08A', (1 - blastP) * 0.95);
      const ring2 = clamp((blastP - 0.12) / 0.88, 0, 1);
      if (ring2 > 0) {
        fx.drawShockwaveRing(c, 540, 620, 70 + easeOutCubic(ring2) * 620, 16 * (1 - ring2 * 0.7), '#FB923C', (1 - ring2) * 0.80);
      }
      fx.drawSparks(c, 540, 620, t, blastP, 44, '#FEF08A', '#F97316');
      // Warm orange explosion light spill washing softly across the 3 stunned foreground observers!
      fx.drawRadialBloom(c, 540, 1520, 640, 'rgba(251, 146, 60, 0.28)', 'rgba(234, 88, 12, 0.12)', 0.65);
    } else {
      // Shot 9 Epilogue: Calm cyan volumetric ceiling shafts + warm golden $18,500,000 glow + gentle dust motes!
      fx.drawGodRays(c, 540, 100, 'rgba(125, 211, 252, 0.22)', 720, 1220, 0.05, t);
      fx.drawRadialBloom(c, 540, 560, 420, 'rgba(250, 204, 21, 0.26)', 'rgba(59, 130, 246, 0.14)', 0.60);
      fx.drawDustMotes(c, t, 24, 'rgba(186, 230, 253, 0.55)');
    }
  }

  return { render3D, renderOverlay };
}
