/**
 * FACTECK v11.3 — b56_45: How Face ID Recognizes You In Pitch Darkness
 * Custom 3D Sets:
 *   1) Dim Midnight Bedroom / Security Lab (nightstand, glowing phone, "30,000 IR DOTS" wall screen)
 *   2) 3D Infrared Dot-Projector Depth Stage (3D sculpted head mesh covered in glowing IR dots vs flat fake photo rejected!)
 *   3) First-Person POV Face ID Unlock Smartphone (padlock snapping open in pitch darkness!)
 */
import {
  makePlankFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, drawPovStickHands, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: MIDNIGHT BEDROOM / OPTICS STUDIO (Shots 0, 1, 2, 7) ──
  const room = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#47362A', '#3B2D23', '#271D17'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#162038', 'rgba(148,163,184,0.16)'),
    ceilColor: 0x131b30, coveColor: 0x818cf8,
    hasDesk: true, deskX: -1.65, deskLabel: 'NIGHT LAB', deskColor: 0x1e293b,
    hasRightCab: false,
  });

  const scrNight = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'PITCH DARK UNLOCK', bannerColor: '#4F46E5', subLine: 'NO VISIBLE FLASH // INFRARED SPECTRUM',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#C084FC'; c.font = '900 104px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('30,000 DOTS', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('INVISIBLE INFRARED LASER GRID', w / 2, 470);
    },
  });
  const scrSecure = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'ENCRYPTED MATCH', bannerColor: '#16A34A', subLine: 'NEURAL ENGINE // 1 IN 1,000,000 ODDS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 102px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('UNLOCKED', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('3D DEPTH MAP VERIFIED IN MS', w / 2, 470);
    },
  });
  room.screenMat.map = scrNight;

  const user = createRickCharacterMesh({
    shirtColor: '#4F46E5', shirtShade: '#3730A3', hasButtons: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  user.position.set(0.20, 0, 1.05);
  room.group.add(user);

  const tech = createRickCharacterMesh({
    shirtColor: '#0EA5E9', shirtShade: '#0369A1', glasses: true, emotion: 'amazed', seated: true,
  }, 2.65);
  tech.position.set(-1.65, 0.35, -1.25);
  room.group.add(tech);
  scene.add(room.group);

  // ── SET 2: 3D INFRARED DEPTH MAPPING STAGE (Shots 3, 4, 5, 6) ──
  const irGroup = new THREE.Group();
  const irRoom = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#171C30', ['#C084FC', '#38BDF8', '#0F172A']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0F1426', 'rgba(192,132,252,0.22)'),
    ceilColor: 0x14182b, coveColor: 0xc084fc,
    hasDesk: false, hasRightCab: false,
  });
  const scrDepth = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '3D DEPTH SCANNER', bannerColor: '#9333EA', subLine: 'FLAT PHOTO = REJECTED // REAL 3D = PASS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F472B6'; c.font = '900 88px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('30,000 IR DOTS', w / 2, 372);
      c.fillStyle = '#BAE6FD'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('NOSE BRIDGE · CHEEKS · EYE SOCKETS', w / 2, 466);
    },
  });
  irRoom.screenMat.map = scrDepth;
  irGroup.add(irRoom.group);

  // 3D Sculpted Face Bust covered with glowing magenta IR dots!
  const bust = new THREE.Group();
  bust.position.set(0.85, 2.05, -0.55);
  const headSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45 })
  );
  const noseCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.42, 12),
    new THREE.MeshStandardMaterial({ color: 0x475569 })
  );
  noseCone.rotation.x = Math.PI / 2; noseCone.position.set(0, -0.05, 0.85);
  bust.add(headSphere, noseCone);
  // 28 glowing IR dots wrapped across front hemisphere
  for (let i = 0; i < 28; i++) {
    const phi = -0.8 + (i % 7) * 0.27;
    const theta = -0.55 + Math.floor(i / 7) * 0.36;
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xe879f9 })
    );
    dot.position.set(Math.sin(phi) * Math.cos(theta) * 0.85, Math.sin(theta) * 0.85, Math.cos(phi) * Math.cos(theta) * 0.85);
    bust.add(dot);
  }
  irGroup.add(bust);

  // Flat printed fake photo card (Shot 4 red X reject)
  const fakePhoto = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.45, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  fakePhoto.position.set(0.85, 2.05, -0.45);
  fakePhoto.visible = false;
  irGroup.add(fakePhoto);

  const irEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#9333EA',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  irEng.position.set(-0.88, 0, 1.15);
  irGroup.add(irEng);

  // First-person POV Face ID Smartphone (Shot 6)
  const facePhoneTex = makeCanvasTexture(512, 920, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#4ADE80'; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28);
    c.strokeStyle = '#4ADE80'; c.lineWidth = 16;
    c.strokeRect(w / 2 - 75, 290, 150, 130);
    c.beginPath(); c.arc(w / 2, 290, 52, Math.PI, 0); c.stroke();
    c.textAlign = 'center';
    c.fillStyle = '#4ADE80'; c.font = '900 50px "Montserrat","DejaVu Sans",sans-serif';
    c.fillText('FACE ID MATCH', w / 2, 540);
    c.fillStyle = '#E879F9'; c.font = '800 32px "DejaVu Sans Mono",monospace';
    c.fillText('30,000 IR DOTS OK', w / 2, 620);
    c.fillStyle = '#94A3B8'; c.font = '700 26px "DejaVu Sans",sans-serif';
    c.fillText('SECURE ENCLAVE · 0.2s', w / 2, 690);
  });
  const povFace = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 3.65, 0.14),
    new THREE.MeshBasicMaterial({ map: facePhoneTex })
  );
  povFace.position.set(0, 3.10, 2.95);
  povFace.visible = false;
  irGroup.add(povFace);
  irGroup.visible = false;
  scene.add(irGroup);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inRoom = [0, 1, 2, 7].includes(scIdx);
    room.group.visible = inRoom;
    irGroup.visible = !inRoom;
    povFace.visible = scIdx === 6;
    irEng.visible = scIdx !== 6;

    if (inRoom) {
      scene.background.setHex(0x0f172a);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      room.screenMat.map = scIdx === 7 ? scrSecure : scrNight;
      room.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0xc084fc); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      user.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 1 ? 'nervous' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      tech.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.6 });
    } else if (scIdx === 6) {
      scene.background.setHex(0x0a0f1e);
      camera.fov = 44;
      camera.position.set(cfX * 0.4, 2.68 + cfY * 0.4, 8.35 - smoothP * 0.20);
      camera.lookAt(0, 2.68, 2.95);
      accent.color.setHex(0x4ade80); accent.intensity = 12;
    } else {
      scene.background.setHex(0x0d1224);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      bust.visible = scIdx !== 4;
      fakePhoto.visible = scIdx === 4;
      bust.rotation.y = Math.sin(t * 1.4) * 0.45;
      accent.color.setHex(scIdx === 4 ? 0xef4444 : 0xe879f9); accent.intensity = 13;
      irEng.animate(t, {
        talk: true, emotion: scIdx === 4 ? 'nervous' : 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx, easeOutCubic, clamp } = H;
    if (scIdx === 6) {
      fx.drawRadialBloom(c, 540, 820, 420, 'rgba(74, 222, 128, 0.36)', 'rgba(232, 121, 249, 0.16)', 0.7);
      const tapP = easeOutCubic(clamp((p - 0.18) / 0.28, 0, 1));
      drawPovStickHands(c, { t, tapProgress: tapP, tapX: 540, tapY: 880, highlightColor: '#4ADE80' });
    } else {
      fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(239, 68, 68, 0.20)' : 'rgba(232, 121, 249, 0.22)', 650, 1220, 0.06, t);
      fx.drawDustMotes(c, t, 22, 'rgba(245, 208, 254, 0.50)');
    }
  }

  return { render3D, renderOverlay };
}
