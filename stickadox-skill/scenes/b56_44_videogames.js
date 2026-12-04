/**
 * FACTECK v11.3 — b56_44: 7 Crazy Video Game Facts
 * Custom 3D Sets:
 *   1) Bright Retro Game Dev Studio (CRT monitor desk, Mario pixel board, Space Invaders speed chart, GTA police stars)
 *   2) 3D Voxel & Arcade Prop Lab (3D green Creeper glitch morphing from pink Pig, 3D Pac-Man pizza wheel, Silent Hill volumetric fog!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16192e);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: RETRO GAME DEV STUDIO (Shots 0, 1, 2, 3, 7) ──
  const studio = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#A5B4FC', '#312E81'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E1B4B', 'rgba(165,180,252,0.22)'),
    ceilColor: 0x26215c, coveColor: 0x38bdf8,
    hasDesk: true, deskX: -1.65, deskLabel: 'DEV KIT', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const mkScr = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'VIDEO GAME CODING SECRET',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    mkScr('7 GAMING SECRETS', '#7C3AED', 'CODE HACKS', 'ACCIDENTS THAT MADE HISTORY'),
    mkScr('FACT #1 · MARIO 1981', '#DC2626', '8-BIT PIXELS', 'HAT & MUSTACHE HID HAIR & MOUTH'),
    mkScr('FACT #2 · SAME SPRITE', '#16A34A', 'CLOUD = BUSH', 'EXACT SAME SHAPE RECOLORED'),
    mkScr('FACT #3 · SPACE INVADERS', '#0284C7', 'CPU SPEEDUP', 'FEWER ALIENS = FASTER CLOCK'),
    mkScr('FACT #4 · MINECRAFT', '#15803D', 'GLITCHED PIG', 'CREEPER SWAPPED HEIGHT & LENGTH'),
    mkScr('FACT #5 · PAC-MAN', '#EA580C', 'MISSING SLICE', 'INSPIRED BY ONE PIZZA PIE'),
    mkScr('FACT #6 · SILENT HILL', '#475569', 'DRAW LIMIT', 'SPOOKY FOG HID PS1 POP-IN'),
    mkScr('FACT #7 · GTA POLICE', '#2563EB', 'AI PATH BUG', 'ACCIDENTAL CHAOS BECAME LEGEND'),
  ];
  studio.screenMat.map = screens[0];

  const dev = createRickCharacterMesh({
    shirtColor: '#7C3AED', shirtShade: '#5B21B6', headset: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  dev.position.set(0.18, 0, 1.05);
  studio.group.add(dev);

  const tester = createRickCharacterMesh({
    shirtColor: '#EF4444', shirtShade: '#B91C1C', capColor: '#DC2626', emotion: 'amazed', seated: true,
  }, 2.65);
  tester.position.set(-1.65, 0.35, -1.25);
  studio.group.add(tester);
  scene.add(studio.group);

  // ── SET 2: 3D VOXEL & ARCADE PROP STAGE (Shots 4, 5, 6) ──
  const propStage = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#1E293B', ['#4ADE80', '#FACC15', '#38BDF8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#132030', 'rgba(74,222,128,0.22)'),
    ceilColor: 0x1b2b3d, coveColor: 0x4ade80,
    hasDesk: false, hasRightCab: false,
  });

  // 3D Voxel Creeper (tall green stacked boxes with pixel face!) for Shot 4
  const creeper = new THREE.Group();
  creeper.position.set(0.75, 0, -0.45);
  const cMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.4 });
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.45, 0.48), cMat);
  cBody.position.y = 1.15;
  const cHead = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), cMat);
  cHead.position.y = 2.25;
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.08), new THREE.MeshBasicMaterial({ color: 0x050507 }));
  eyeL.position.set(-0.20, 2.34, 0.43);
  const eyeR = eyeL.clone(); eyeR.position.x = 0.20;
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.08), new THREE.MeshBasicMaterial({ color: 0x050507 }));
  mouth.position.set(0, 2.02, 0.43);
  const feet = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.48, 0.88), cMat);
  feet.position.y = 0.24;
  creeper.add(cBody, cHead, eyeL, eyeR, mouth, feet);
  propStage.group.add(creeper);

  // 3D Pac-Man / Pizza Wedge Cylinder for Shot 5
  const pacman = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.05, 0.35, 28, 1, false, 0.45, Math.PI * 2 - 0.9),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, emissive: 0xca8a04, emissiveIntensity: 0.3 })
  );
  pacman.rotation.x = Math.PI / 2;
  pacman.position.set(0.75, 1.95, -0.45);
  propStage.group.add(pacman);

  // Silent Hill Street Lamp Prop for Shot 6
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0.85, 0, -0.65);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 3.6, 10), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  pole.position.y = 1.8;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  bulb.position.y = 3.65;
  lampGroup.add(pole, bulb);
  propStage.group.add(lampGroup);

  const stageDev = createRickCharacterMesh({
    shirtColor: '#7C3AED', shirtShade: '#5B21B6', headset: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'amazed',
  }, 3.00);
  stageDev.position.set(-0.88, 0, 1.15);
  propStage.group.add(stageDev);

  propStage.group.visible = false;
  scene.add(propStage.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inProps = scIdx >= 4 && scIdx <= 6;
    studio.group.visible = !inProps;
    propStage.group.visible = inProps;

    if (!inProps) {
      scene.background.setHex(0x16192e);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      studio.screenMat.map = screens[scIdx];
      studio.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 1 ? 0xef4444 : scIdx === 2 ? 0x22c55e : 0x818cf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      dev.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 3 ? 'amazed' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      tester.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.7 });
    } else {
      scene.background.setHex(scIdx === 6 ? 0x2a3342 : 0x131d2c);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      propStage.screenMat.map = screens[scIdx];
      propStage.screenMat.needsUpdate = true;

      creeper.visible = scIdx === 4;
      pacman.visible = scIdx === 5;
      lampGroup.visible = scIdx === 6;
      if (scIdx === 4) creeper.rotation.y = Math.sin(t * 2.0) * 0.35;
      if (scIdx === 5) pacman.rotation.y = Math.sin(t * 2.2) * 0.45;
      accent.color.setHex(scIdx === 4 ? 0x22c55e : scIdx === 5 ? 0xfacc15 : 0x94a3b8); accent.intensity = 12;

      stageDev.animate(t, {
        talk: true, emotion: scIdx === 6 ? 'nervous' : 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    if (scIdx === 6) {
      // Soft Silent Hill volumetric fog mist!
      fx.drawRadialBloom(c, 540, 1080, 620, 'rgba(203, 213, 225, 0.32)', 'rgba(148, 163, 184, 0.16)', 0.75);
    } else {
      fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(74, 222, 128, 0.20)' : 'rgba(129, 140, 248, 0.20)', 650, 1220, 0.06, t);
    }
    fx.drawDustMotes(c, t, 20, 'rgba(241, 245, 249, 0.48)');
  }

  return { render3D, renderOverlay };
}
