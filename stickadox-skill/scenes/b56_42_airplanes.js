/**
 * FACTECK v11.3 — b56_42: How Airplanes Actually Stay In The Air
 * Custom 3D Sets:
 *   1) Bright Aerospace Hangar (3D jet airliner nose & wings, "500 TONS IN THE SKY" display, flight engineer)
 *   2) High-Speed Wind Tunnel Lab (sculpted 3D tilted airfoil wing + animated blue top suction & orange bottom air streams + downward air deflection!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16263f);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: AEROSPACE HANGAR (Shots 0, 1, 7) ──
  const hangar = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#CBD5E1', '#475569'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E3354', 'rgba(186,230,253,0.22)'),
    ceilColor: 0x263e63, coveColor: 0x7dd3fc,
    hasDesk: false, hasRightCab: false,
  });

  const scrHangarIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '500 TONS FLYING', bannerColor: '#0284C7', subLine: 'CRUISING ALTITUDE: 36,000 FT',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 104px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('TWO FORCES', w / 2, 375);
      c.fillStyle = '#FACC15'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('PRESSURE SUCTION + DOWNWASH', w / 2, 470);
    },
  });
  const scrHangarWin = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'LIFT SOLVED!', bannerColor: '#16A34A', subLine: 'BERNOULLI SUCTION + NEWTON 3RD LAW',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('UPWARD LIFT', w / 2, 372);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('AIR SHOVED DOWN = JET PUSHED UP', w / 2, 468);
    },
  });
  hangar.screenMat.map = scrHangarIntro;

  // 3D Stylized Jet Airliner Model on Hangar Floor
  const jet = new THREE.Group();
  jet.position.set(0.85, 1.35, -0.75);
  jet.rotation.y = -0.35;
  const fuse = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 3.2, 20),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.2 })
  );
  fuse.rotation.z = Math.PI / 2;
  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  nose.position.x = -1.6;
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.08, 3.1),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.4 })
  );
  wing.position.set(0.1, -0.1, 0);
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.95, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  tail.position.set(1.35, 0.55, 0);
  jet.add(fuse, nose, wing, tail);
  hangar.group.add(jet);

  const aeroEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#0284C7',
    hardHat: '#FACC15', glasses: true, emotion: 'confident',
  }, 3.05);
  aeroEng.position.set(-0.88, 0, 1.15);
  hangar.group.add(aeroEng);
  scene.add(hangar.group);

  // ── SET 2: HIGH-SPEED WIND TUNNEL (Shots 2, 3, 4, 5, 6) ──
  const tunnel = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#1E293B', ['#38BDF8', '#0F172A', '#94A3B8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0F1E36', 'rgba(56,189,248,0.22)'),
    ceilColor: 0x16243d, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  const scrPressure = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'LOW PRESSURE ABOVE', bannerColor: '#0284C7', subLine: 'FASTER TOP AIR = UPWARD SUCTION',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 84px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('SUCTION LIFT ↑', w / 2, 370);
      c.fillStyle = '#CBD5E1'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('TOP STREAM RACES FASTER', w / 2, 465);
    },
  });
  const scrNewton = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'ANGLE OF ATTACK', bannerColor: '#EA580C', subLine: 'NEWTON 3RD LAW // EQUAL & OPPOSITE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 84px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('AIR DOWN → JET UP', w / 2, 370);
      c.fillStyle = '#E2E8F0'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('TONS OF AIR DEFLECTED DOWNWARD', w / 2, 465);
    },
  });
  tunnel.screenMat.map = scrPressure;

  // 3D Sculpted Airfoil Cross-Section Wing
  const airfoilGroup = new THREE.Group();
  airfoilGroup.position.set(0.55, 1.95, -0.45);
  const foilMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.16, 2.2, 20),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.45, roughness: 0.25 })
  );
  foilMesh.rotation.z = Math.PI / 2;
  foilMesh.scale.set(1.0, 1.0, 2.2);
  airfoilGroup.add(foilMesh);
  tunnel.group.add(airfoilGroup);

  // Animated 3D Wind Stream Pellets (Cyan fast over top, Orange slower under bottom)
  const topStreams = [];
  const botStreams = [];
  for (let i = 0; i < 8; i++) {
    const tp = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.08, 0.10),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    tunnel.group.add(tp);
    topStreams.push(tp);

    const bp = new THREE.Mesh(
      new THREE.BoxGeometry(0.40, 0.08, 0.10),
      new THREE.MeshBasicMaterial({ color: 0xf97316 })
    );
    tunnel.group.add(bp);
    botStreams.push(bp);
  }

  const tunnelEng = createRickCharacterMesh({
    shirtColor: '#2563EB', shirtShade: '#1D4ED8', glasses: true, headset: true, emotion: 'amazed',
  }, 3.00);
  tunnelEng.position.set(-0.90, 0, 1.15);
  tunnel.group.add(tunnelEng);

  tunnel.group.visible = false;
  scene.add(tunnel.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inHangar = [0, 1, 7].includes(scIdx);
    hangar.group.visible = inHangar;
    tunnel.group.visible = !inHangar;

    if (inHangar) {
      scene.background.setHex(0x16263f);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      hangar.screenMat.map = scIdx === 7 ? scrHangarWin : scrHangarIntro;
      hangar.screenMat.needsUpdate = true;
      jet.position.y = 1.35 + Math.sin(t * 2.2) * 0.12;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      aeroEng.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 1 ? 'nervous' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.35, eyeLookX: 0.65, eyeLookY: -0.1,
      });
    } else {
      scene.background.setHex(0x0f1c33);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      const isNewton = scIdx >= 4;
      tunnel.screenMat.map = isNewton ? scrNewton : scrPressure;
      tunnel.screenMat.needsUpdate = true;
      airfoilGroup.rotation.z = isNewton ? 0.24 : 0.06;
      accent.color.setHex(isNewton ? 0xf97316 : 0x38bdf8); accent.intensity = 12;

      topStreams.forEach((tp, i) => {
        const u = ((t * 1.45 + i / 8) % 1);
        const x = -1.2 + u * 3.8;
        const arcY = 2.45 + Math.sin(u * Math.PI) * 0.42 - (isNewton && u > 0.55 ? (u - 0.55) * 1.4 : 0);
        tp.position.set(x, arcY, -0.25);
        tp.rotation.z = isNewton && u > 0.55 ? -0.42 : 0;
      });
      botStreams.forEach((bp, i) => {
        const u = ((t * 0.95 + i / 8) % 1);
        const x = -1.2 + u * 3.8;
        const y = 1.45 - (isNewton && u > 0.45 ? (u - 0.45) * 1.25 : 0);
        bp.position.set(x, y, -0.25);
        bp.rotation.z = isNewton && u > 0.45 ? -0.38 : 0;
      });

      tunnelEng.animate(t, {
        talk: true, emotion: scIdx === 4 ? 'amazed' : 'confident',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.22,
        eyeLookX: 0.72, eyeLookY: -0.1,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, scIdx >= 4 && scIdx <= 6 ? 'rgba(251, 146, 60, 0.20)' : 'rgba(56, 189, 248, 0.20)', 640, 1200, 0.06, t);
    fx.drawDustMotes(c, t, 22, 'rgba(224, 242, 254, 0.52)');
  }

  return { render3D, renderOverlay };
}
