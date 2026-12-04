/**
 * FACTECK v11.3 — b56_53: 7 Mind-Blowing Camera & Photography Facts
 * Custom 3D Sets:
 *   1) Bright Photography Optics Studio (giant readout screen, studio softbox, photographer)
 *   2) 3D Lens & Sensor Lab (floating magnetic OIS lens assembly, 3D RGB Bayer color filter matrix, Lunar Hasselblad camera!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x192030);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: PHOTOGRAPHY STUDIO (Shots 0, 1, 2, 7) ──
  const studio = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E293B', 'rgba(186,230,253,0.20)'),
    ceilColor: 0x26334a, coveColor: 0x7dd3fc,
    hasDesk: true, deskX: -1.65, deskLabel: 'OPTICS', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const mkScr = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'CAMERA & OPTICS PHYSICS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    mkScr('7 CAMERA SECRETS', '#0284C7', 'OPTICAL MAGIC', 'INSANE TECH INSIDE YOUR LENS'),
    mkScr('FACT #1 · 1826 PHOTO', '#D97706', '8-HOUR SHOT', 'FIRST PHOTO NEEDED ALL DAYLIGHT'),
    mkScr('FACT #2 · MAGNETIC LENS', '#2563EB', 'FLOATS ON AIR', 'TINY MAGNETS CANCEL HAND SHAKE'),
    mkScr('FACT #3 · COLORBLIND', '#7C3AED', 'RGB FILTERS', 'SENSORS ONLY MEASURE BRIGHTNESS'),
    mkScr('FACT #4 · HUMAN EYE', '#16A34A', '576 MP', 'RAW BIOLOGICAL DETAIL'),
    mkScr('FACT #5 · APOLLO MOON', '#EA580C', '12 CAMERAS', 'LEFT ON MOON TO SAVE WEIGHT'),
    mkScr('FACT #6 · CHILE TELESCOPE', '#4F46E5', '3.2 BILLION PX', 'WORLDS LARGEST DIGITAL CAMERA'),
    mkScr('FACT #7 · DAILY PHOTOS', '#16A34A', '5 BILLION/DAY', 'SNAPPED EVERY SINGLE 24 HOURS'),
  ];
  studio.screenMat.map = screens[0];

  const photog = createRickCharacterMesh({
    shirtColor: '#0284C7', shirtShade: '#0369A1', hasButtons: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  photog.position.set(0.20, 0, 1.05);
  studio.group.add(photog);

  const assist = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', glasses: true, emotion: 'amazed', seated: true,
  }, 2.65);
  assist.position.set(-1.65, 0.35, -1.25);
  studio.group.add(assist);
  scene.add(studio.group);

  // ── SET 2: 3D LENS & SENSOR LAB (Shots 3, 4, 5, 6) ──
  const lab = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#172033', ['#38BDF8', '#4ADE80', '#F43F5E']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#101829', 'rgba(56,189,248,0.22)'),
    ceilColor: 0x192338, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  // 3D Bayer RGB Color Filter Grid (Shot 3)
  const bayer = new THREE.Group();
  bayer.position.set(0.85, 1.85, -0.45);
  const bCols = [0xef4444, 0x22c55e, 0x22c55e, 0x3b82f6];
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      const col = bCols[(gx % 2) + (gy % 2) * 2];
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.32, 0.14),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45 })
      );
      tile.position.set(-0.52 + gx * 0.35, -0.52 + gy * 0.35, 0);
      bayer.add(tile);
    }
  }
  lab.group.add(bayer);

  // 3D Giant Cinema Camera Lens Barrel (Shots 4, 5, 6)
  const lensGroup = new THREE.Group();
  lensGroup.position.set(0.85, 1.85, -0.45);
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.72, 1.35, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.25 })
  );
  barrel.rotation.x = Math.PI / 2;
  const glassFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.64, 0.64, 0.12, 24),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55, roughness: 0.1 })
  );
  glassFront.rotation.x = Math.PI / 2; glassFront.position.z = 0.68;
  lensGroup.add(barrel, glassFront);
  lab.group.add(lensGroup);

  const labEng = createRickCharacterMesh({
    shirtColor: '#0284C7', shirtShade: '#0369A1', glasses: true, emotion: 'amazed',
  }, 3.00);
  labEng.position.set(-0.88, 0, 1.15);
  lab.group.add(labEng);

  lab.group.visible = false;
  scene.add(lab.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inLab = scIdx >= 3 && scIdx <= 6;
    studio.group.visible = !inLab;
    lab.group.visible = inLab;

    if (!inLab) {
      scene.background.setHex(0x192030);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      studio.screenMat.map = screens[scIdx];
      studio.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      photog.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      assist.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.6 });
    } else {
      scene.background.setHex(0x101728);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      lab.screenMat.map = screens[scIdx];
      lab.screenMat.needsUpdate = true;

      bayer.visible = scIdx === 3;
      lensGroup.visible = scIdx >= 4;
      if (scIdx === 3) bayer.rotation.y = Math.sin(t * 1.5) * 0.3;
      if (scIdx >= 4) lensGroup.rotation.y = Math.sin(t * 1.5) * 0.35;
      accent.color.setHex(scIdx === 4 ? 0x4ade80 : 0x38bdf8); accent.intensity = 12;

      labEng.animate(t, {
        talk: true, emotion: 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, 'rgba(56, 189, 248, 0.20)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 20, 'rgba(224, 242, 254, 0.48)');
  }

  return { render3D, renderOverlay };
}
