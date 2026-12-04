/**
 * FACTECK v11.3 — b56_47: 7 Mind-Blowing History Facts About Everyday Tech
 * Custom 3D Sets:
 *   1) Warm Brick Tech History Museum (giant origin display board, workbench desk, historian & inventor)
 *   2) 3D Artifact Showcase Stage (3D Cambridge Coffee Pot + Webcam, 3D Microwave Oven, 3D Yellow Sticky Note Stack!)
 */
import {
  makePlankFloorTex, makeBrickWallTex, makeCheckerFloorTex, makePanelWallTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x261d19);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: WARM TECH HISTORY WORKSHOP (Shots 0, 1, 2, 7) ──
  const shop = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8C5F3C', '#764E31', '#4E331F'),
    wallTex: makeBrickWallTex(makeCanvasTexture, '#7C3A2D', '#4A241C'),
    ceilColor: 0x3b261e, coveColor: 0xfde68a,
    hasDesk: true, deskX: -1.65, deskLabel: 'ARCHIVE', deskColor: 0x452a1b,
    hasRightCab: true,
  });

  const mkScr = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'ACCIDENTAL TECH HISTORY',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 98px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    mkScr('7 ACCIDENTAL TECHS', '#D97706', 'WRONG JOB!', 'INVENTED FOR BIZARRE REASONS'),
    mkScr('FACT #1 · 1991 WEBCAM', '#0284C7', 'COFFEE POT', 'BUILT TO WATCH CAMBRIDGE BREW'),
    mkScr('FACT #2 · BUBBLE WRAP', '#7C3AED', '3D WALLPAPER', '1957 INTERIOR DECOR FLOP!'),
    mkScr('FACT #3 · MICROWAVE', '#EA580C', 'RADAR MELT', 'MELTED A POCKET CHOCOLATE BAR'),
    mkScr('FACT #4 · CHAINSAW', '#DC2626', '1780 SURGERY', 'HAND-CRANKED BONE SAW TOOL'),
    mkScr('FACT #5 · PLAY-DOH', '#16A34A', 'WALL CLEANER', '1930S COAL SOOT PUTTY'),
    mkScr('FACT #6 · POST-IT NOTE', '#CA8A04', 'WEAK GLUE', 'FAILED ADHESIVE BECAME BILLIONS'),
    mkScr('FACT #7 · BLUETOOTH', '#2563EB', 'VIKING KING', 'HARALD BLUETOOTH RUNES LOGO'),
  ];
  shop.screenMat.map = screens[0];

  const historian = createRickCharacterMesh({
    shirtColor: '#D97706', shirtShade: '#B45309', hasTie: true, tieColor: '#1E293B',
    glasses: true, hairStyle: 'parted', hairColor: '#475569', emotion: 'confident',
  }, 3.05);
  historian.position.set(0.20, 0, 1.05);
  shop.group.add(historian);

  const inventor = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', emotion: 'amazed', seated: true,
  }, 2.65);
  inventor.position.set(-1.65, 0.35, -1.25);
  shop.group.add(inventor);
  scene.add(shop.group);

  // ── SET 2: 3D ARTIFACT SHOWCASE STAGE (Shots 3, 4, 5, 6) ──
  const vault = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E293B', 'rgba(250,204,21,0.20)'),
    ceilColor: 0x26334a, coveColor: 0xfacc15,
    hasDesk: false, hasRightCab: false,
  });

  // 3D Microwave Oven Prop (Shot 3)
  const micro = new THREE.Group();
  micro.position.set(0.85, 1.75, -0.45);
  const mBody = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.05, 0.95), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 }));
  const mWin = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.08), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
  mWin.position.set(-0.20, 0, 0.47);
  micro.add(mBody, mWin);
  vault.group.add(micro);

  // 3D Play-Doh Can / Sticky Note Stack (Shots 4, 5, 6)
  const canProp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.52, 1.25, 22),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
  );
  canProp.position.set(0.85, 1.65, -0.45);
  const canLid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.62, 0.18, 22),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
  );
  canLid.position.set(0.85, 2.34, -0.45);
  vault.group.add(canProp, canLid);

  const postIt = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.15, 0.25),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.45 })
  );
  postIt.position.set(0.85, 1.85, -0.45);
  vault.group.add(postIt);

  const guide = createRickCharacterMesh({
    shirtColor: '#D97706', shirtShade: '#B45309', hasTie: true, tieColor: '#1E293B',
    glasses: true, hairStyle: 'parted', hairColor: '#475569', emotion: 'amazed',
  }, 3.00);
  guide.position.set(-0.88, 0, 1.15);
  vault.group.add(guide);

  vault.group.visible = false;
  scene.add(vault.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inShop = [0, 1, 2, 7].includes(scIdx);
    shop.group.visible = inShop;
    vault.group.visible = !inShop;

    if (inShop) {
      scene.background.setHex(0x261d19);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      shop.screenMat.map = screens[scIdx];
      shop.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x38bdf8 : 0xf59e0b); accent.intensity = 11;

      const sip = scIdx === 7 || scIdx === 1 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      historian.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 || scIdx === 1 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      inventor.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.5 });
    } else {
      scene.background.setHex(0x192336);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      vault.screenMat.map = screens[scIdx];
      vault.screenMat.needsUpdate = true;

      micro.visible = scIdx === 3;
      canProp.visible = scIdx === 4 || scIdx === 5;
      canLid.visible = scIdx === 4 || scIdx === 5;
      postIt.visible = scIdx === 6;
      if (scIdx === 6) postIt.rotation.y = Math.sin(t * 2.0) * 0.35;
      accent.color.setHex(scIdx === 3 ? 0xf97316 : scIdx === 4 ? 0xef4444 : 0xfacc15); accent.intensity = 12;

      guide.animate(t, {
        talk: true, emotion: scIdx === 4 ? 'nervous' : 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(239, 68, 68, 0.20)' : 'rgba(250, 204, 21, 0.18)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 20, 'rgba(254, 243, 199, 0.50)');
  }

  return { render3D, renderOverlay };
}
