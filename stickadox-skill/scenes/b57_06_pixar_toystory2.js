/**
 * FACTECK v12.0 — "How One Command Almost Deleted Toy Story 2 Forever" (1998 Pixar True Story)
 * Bright Creative Studio + Cobalt Linux Server Vault + Warm Home Rescue across 4 Handcrafted 3D Worlds (9 Shots):
 *   1) Bright Pixar Animation Studio (warm wood walls, giant 3D render screen showing cowboy hat & rocket vanishing!)
 *   2) Cobalt Blue Master Linux Server Room (towering blinking server racks, `rm -r -f *` terminal, panicked engineers!)
 *   3) Red-Lit Failed Backup Tape Vault (spinning tape reels flashing `BACKUP FAILED — 0 FILES`!)
 *   4) Cozy Sunny Home Living Room (Galyn Susman proudly holding beige `TOY 2` desktop PC tower saving $500M movie!)
 */

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  const hemi = new THREE.HemisphereLight(0xfef3c7, 0x1e293b, 1.1);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.05);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0x60a5fa, 14, 24);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  const ENG_OPTS = {
    shirtColor: '#2563EB', shirtShade: '#1D4ED8',
    hasBelt: true, hasButtons: false, glasses: true,
    hairStyle: 'tuft', hairColor: '#292524', badgeText: 'DEV',
  };
  const ARTIST_OPTS = {
    shirtColor: '#D97706', shirtShade: '#B45309',
    hasBelt: true, hasButtons: false,
    hairStyle: 'parted', hairColor: '#78350F', badgeText: 'ART',
  };
  const HERO_OPTS = {
    shirtColor: '#16A34A', shirtShade: '#15803D',
    hasBelt: true, hasButtons: false,
    hairStyle: 'parted', hairColor: '#451A03', badgeText: 'TD',
  };

  // ============================================================================
  // WORLD 1: BRIGHT PIXAR ANIMATION STUDIO (Shots 0, 2, 8)
  // ============================================================================
  const studioWorld = new THREE.Group();
  const sWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 })
  );
  sWall.position.set(0, 5.2, -3.5);
  const sFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65 })
  );
  sFloor.rotation.x = -Math.PI / 2;
  studioWorld.add(sWall, sFloor);

  // Dynamic 3D Pixar Render Monitor showing Cowboy Hat, Star Badge & Progress (Vanishing or Restored!)
  const renCanvas = document.createElement('canvas');
  renCanvas.width = 512; renCanvas.height = 300;
  const renCtx = renCanvas.getContext('2d');
  const renTex = new THREE.CanvasTexture(renCanvas);
  renTex.colorSpace = THREE.SRGBColorSpace;
  function updateRenderScreen(mode, pct) {
    const c = renCtx, w = 512, h = 300;
    c.fillStyle = mode === 'erasing' ? '#1E1B4B' : '#0284C7'; c.fillRect(0, 0, w, h);
    // Iconic Pixar blue sky & white clouds wallpaper!
    c.fillStyle = 'rgba(255,255,255,0.65)';
    for (const [cx, cy] of [[95, 75], [395, 65], [250, 120]]) {
      c.beginPath(); c.ellipse(cx, cy, 52, 22, 0, 0, Math.PI * 2); c.fill();
    }
    // Stylized cowboy hat + star badge (fading/glitching out during delete!)
    const alpha = mode === 'erasing' ? Math.max(0.05, 1 - pct) : 1.0;
    c.save(); c.globalAlpha = alpha;
    c.fillStyle = '#B45309'; c.strokeStyle = '#111827'; c.lineWidth = 6;
    c.beginPath(); c.ellipse(256, 178, 108, 28, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(192, 92, 128, 86, 26); c.fill(); c.stroke();
    c.fillStyle = '#FACC15'; c.beginPath(); c.arc(256, 152, 20, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();
    // Bottom status bar
    c.fillStyle = mode === 'erasing' ? '#DC2626' : '#16A34A';
    c.fillRect(20, 232, w - 40, 48);
    c.fillStyle = '#FFFFFF'; c.font = '900 30px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    if (mode === 'erasing') {
      c.fillText(`DELETING FILES... ${Math.round(pct * 90)}% GONE!`, w / 2, 266);
    } else if (mode === 'restored') {
      c.fillText('TOY STORY 2 · 100% RESTORED!', w / 2, 266);
    } else {
      c.fillText('TOY STORY 2 · MASTER RENDER', w / 2, 266);
    }
    renTex.needsUpdate = true;
  }
  updateRenderScreen('normal', 0);

  const monFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 2.05, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 })
  );
  monFrame.position.set(0, 4.88, -3.28);
  const monFace = new THREE.Mesh(new THREE.PlaneGeometry(3.20, 1.85), new THREE.MeshBasicMaterial({ map: renTex }));
  monFace.position.set(0, 4.88, -3.17);
  studioWorld.add(monFrame, monFace);

  // Studio Desk
  const stDesk = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 1.24, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })
  );
  stDesk.position.set(0, 0.62, 0.95);
  studioWorld.add(stDesk);

  const stArtist = createCinemaCharacter({ ...ARTIST_OPTS, inBoat: true }, 3.05);
  const stHero = createCinemaCharacter({ ...HERO_OPTS, inBoat: true }, 3.05);
  stArtist.position.set(-0.78, 0.94, -0.15);
  stHero.position.set(0.82, 0.94, -0.15);
  studioWorld.add(stArtist, stHero);
  scene.add(studioWorld);

  // ============================================================================
  // WORLD 2: COBALT BLUE MASTER LINUX SERVER ROOM (Shots 1, 3)
  // ============================================================================
  const serverWorld = new THREE.Group();
  const svBack = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
  );
  svBack.position.set(0, 5.2, -3.8);
  const svFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  svFloor.rotation.x = -Math.PI / 2;
  serverWorld.add(svBack, svFloor);

  // Towering 3D Linux Server Racks with Glowing LEDs!
  const rackLeds = [];
  for (const rx of [-2.2, 2.2]) {
    const rack = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 5.2, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 })
    );
    rack.position.set(rx, 2.6, -2.5);
    serverWorld.add(rack);
    for (let y = 0; y < 8; y++) {
      const lm = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const ld = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.08), lm);
      ld.position.set(rx + (rx < 0 ? 0.35 : -0.35), 1.0 + y * 0.52, -1.82);
      serverWorld.add(ld);
      rackLeds.push(ld);
    }
  }

  // Huge Terminal Console Overhead Showing `rm -r -f *`!
  const cmdTex = makeCanvasTexture(512, 180, (c, w, h) => {
    c.fillStyle = '#020617'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#EF4444'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#94A3B8'; c.font = '800 26px "DejaVu Sans Mono",monospace'; c.textAlign = 'left';
    c.fillText('pixar@master:/toystory2$', 30, 56);
    c.fillStyle = '#EF4444'; c.font = '900 58px "DejaVu Sans Mono",monospace'; c.textAlign = 'center';
    c.fillText('rm -r -f *', w / 2, 136);
  });
  const cmdBoard = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.15), new THREE.MeshBasicMaterial({ map: cmdTex }));
  cmdBoard.position.set(0, 4.45, -3.15);
  serverWorld.add(cmdBoard);

  const svEng = createCinemaCharacter(ENG_OPTS, 3.05);
  serverWorld.add(svEng);
  scene.add(serverWorld);

  // ============================================================================
  // WORLD 3: RED-LIT FAILED BACKUP TAPE VAULT (Shots 4, 5 — Re-Hook!)
  // ============================================================================
  const tapeWorld = new THREE.Group();
  const tpWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0x1f0a0e, roughness: 0.7 })
  );
  tpWall.position.set(0, 5.2, -3.5);
  const tpFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 })
  );
  tpFloor.rotation.x = -Math.PI / 2;
  tapeWorld.add(tpWall, tpFloor);

  // Giant Retro Magnetic Tape Drive Unit + Two Spinning Tape Reels!
  const driveBox = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 4.4, 1.3),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 })
  );
  driveBox.position.set(0, 2.2, -2.5);
  const reelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7, roughness: 0.25 });
  const reelL = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 10, 24), reelMat);
  reelL.position.set(-0.72, 3.35, -1.80);
  const reelR = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 10, 24), reelMat);
  reelR.position.set(0.72, 3.35, -1.80);
  const failTex = makeCanvasTexture(512, 130, (c, w, h) => {
    c.fillStyle = '#450A0A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#EF4444'; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#FFFFFF'; c.font = '900 40px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('BACKUP FAILED!', w / 2, 58);
    c.fillStyle = '#FCA5A5'; c.font = '900 28px "DejaVu Sans Mono",monospace';
    c.fillText('DRIVE FULL · 0 SAVED', w / 2, 104);
  });
  const failSign = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.78), new THREE.MeshBasicMaterial({ map: failTex }));
  failSign.position.set(0, 4.88, -2.20);
  tapeWorld.add(driveBox, reelL, reelR, failSign);

  const tpEng = createCinemaCharacter(ENG_OPTS, 3.05);
  const tpArtist = createCinemaCharacter(ARTIST_OPTS, 3.05);
  tpEng.position.set(-0.82, 0, 0.55);
  tpArtist.position.set(0.84, 0, 0.55);
  tapeWorld.add(tpEng, tpArtist);
  scene.add(tapeWorld);

  // ============================================================================
  // WORLD 4: COZY SUNNY HOME LIVING ROOM RESCUE (Shots 6, 7)
  // ============================================================================
  const homeWorld = new THREE.Group();
  const hmWall = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.75 })
  );
  hmWall.position.set(0, 5.2, -3.5);
  const hmFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 14),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65 })
  );
  hmFloor.rotation.x = -Math.PI / 2;
  homeWorld.add(hmWall, hmFloor);

  // Sunny Suburban Window & Potted Green Plant
  const sunWinTex = makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#7DD3FC'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FEF08A'; c.beginPath(); c.arc(195, 58, 36, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#22C55E'; c.fillRect(0, 185, w, 71);
    c.strokeStyle = '#FFFFFF'; c.lineWidth = 14; c.strokeRect(0, 0, w, h);
    c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
  });
  const hmWin = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), new THREE.MeshBasicMaterial({ map: sunWinTex }));
  hmWin.position.set(0, 4.15, -3.40);
  homeWorld.add(hmWin);

  const hmHero = createCinemaCharacter(HERO_OPTS, 3.05);
  const hmEng = createCinemaCharacter(ENG_OPTS, 3.05);
  homeWorld.add(hmHero, hmEng);
  scene.add(homeWorld);

  // ============================================================================
  // MASTER SHOT-DIRECTOR CHOREOGRAPHY (9 SHOTS)
  // ============================================================================
  function render3D({ scIdx, t, p }) {
    studioWorld.visible = (scIdx === 0 || scIdx === 2 || scIdx === 8);
    serverWorld.visible = (scIdx === 1 || scIdx === 3);
    tapeWorld.visible = (scIdx === 4 || scIdx === 5);
    homeWorld.visible = (scIdx === 6 || scIdx === 7);

    const smoothP = helpers.easeInOutCubic(p);

    if (scIdx === 0 || scIdx === 2 || scIdx === 8) {
      scene.background.setHex(scIdx === 2 ? 0x1e1b4b : 0x262119);
      camera.fov = 46;
      camera.position.set(0, 2.65, 6.95 - smoothP * 0.40);
      camera.lookAt(0, 2.55, -0.4);
      updateRenderScreen(scIdx === 2 ? 'erasing' : (scIdx === 8 ? 'restored' : 'normal'), p);
      accentLight.color.setHex(scIdx === 2 ? 0xef4444 : 0xfef08a); accentLight.intensity = 15;

      stArtist.animate(t, {
        turn: 0.45,
        emotion: scIdx === 2 ? 'teeth_panic' : 'happy_closed',
        sweat: scIdx === 2, tremble: scIdx === 2 ? 0.75 : 0,
        leftArm: scIdx === 2 ? 'head_clutch' : 'type_desk',
        rightArm: scIdx === 2 ? 'head_clutch' : 'type_desk',
      });
      stHero.animate(t, {
        turn: -0.45,
        emotion: scIdx === 2 ? 'wide_shock' : 'proud',
        sweat: scIdx === 2,
        leftArm: scIdx === 8 ? 'hold_prop' : 'hips',
        rightArm: scIdx === 2 ? 'head_clutch' : 'hips',
        heldProp: scIdx === 8 ? 'pc_tower' : null, heldHand: 'left',
      });
    } else if (scIdx === 1 || scIdx === 3) {
      scene.background.setHex(scIdx === 3 ? 0x240b10 : 0x071426);
      camera.fov = 47;
      camera.position.set(0, 2.55, 7.05 - smoothP * 0.40);
      camera.lookAt(0, 2.40, -0.6);
      const alarm = scIdx === 3 && Math.sin(t * 16) > 0;
      rackLeds.forEach((ld, i) => {
        ld.material.color.setHex(scIdx === 3 ? (alarm ? 0xef4444 : 0x450a0a) : ((i + Math.floor(t * 8)) % 3 === 0 ? 0xef4444 : 0x38bdf8));
      });
      accentLight.color.setHex(scIdx === 3 ? 0xef4444 : 0x38bdf8); accentLight.intensity = 16;

      if (scIdx === 1) {
        svEng.position.set(0, 0, 0.55);
        svEng.animate(t, {
          turn: 0.15, emotion: p > 0.55 ? 'wide_shock' : 'deadpan', sweat: p > 0.55,
          leftArm: 'type_desk', rightArm: 'slam_button', pressAmount: p,
        });
      } else {
        svEng.position.set(-0.75 + smoothP * 1.45, 0, 0.55);
        svEng.animate(t, {
          turn: 0.78, emotion: 'teeth_panic', sweat: true,
          walkAmp: 0.95, walkPhase: t * 11,
          leftArm: 'reach', rightArm: 'reach',
        });
      }
    } else if (scIdx === 4 || scIdx === 5) {
      scene.background.setHex(0x1f0a0e);
      camera.fov = 47;
      camera.position.set(0, 2.60, 7.15 - smoothP * 0.40);
      camera.lookAt(0, 2.45, -0.5);
      reelL.rotation.z = Math.sin(t * 20) * 0.08;
      reelR.rotation.z = -Math.sin(t * 20) * 0.08;
      accentLight.color.setHex(0xef4444); accentLight.intensity = 17;

      tpEng.animate(t, {
        turn: 0.55, emotion: 'teeth_panic', sweat: true, tremble: 0.75,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
      });
      tpArtist.animate(t, {
        turn: -0.55, emotion: 'wince', sweat: true,
        leftArm: 'head_clutch', rightArm: 'head_clutch',
      });
    } else if (scIdx === 6 || scIdx === 7) {
      scene.background.setHex(0x362413);
      camera.fov = 46;
      camera.position.set(0, 2.55, 6.95 - smoothP * 0.40);
      camera.lookAt(0, 2.40, -0.4);
      accentLight.color.setHex(0xfef08a); accentLight.intensity = 15;

      hmHero.position.set(-0.72 + (scIdx === 7 ? smoothP * 0.45 : 0), 0, 0.55);
      hmEng.position.set(0.84, 0, 0.55);
      hmHero.animate(t, {
        turn: 0.65, emotion: 'happy_closed',
        walkAmp: scIdx === 7 ? 0.65 : 0, walkPhase: t * 6.5,
        leftArm: 'hips', rightArm: 'hold_prop', heldProp: 'pc_tower', heldHand: 'right',
      });
      hmEng.animate(t, {
        turn: -0.68, emotion: scIdx === 6 ? 'wide_shock' : 'proud',
        leftArm: 'clasp', rightArm: 'clasp',
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    if (scIdx === 2 || scIdx === 3 || scIdx === 4) {
      if (Math.sin(t * 14) > 0) {
        fx.drawRadialBloom(c, 540, 380, 440, 'rgba(239, 68, 68, 0.36)', 'rgba(220, 38, 38, 0.12)', 0.70);
      }
    } else if (scIdx === 6 || scIdx === 7 || scIdx === 8) {
      fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.22)', 560, 1180, 0.04, t);
      fx.drawDustMotes(c, t, 18, 'rgba(254, 240, 138, 0.45)');
    }
  }

  return { render3D, renderOverlay };
}
