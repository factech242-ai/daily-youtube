/**
 * FACTECK v11.3 — b56_56: 7 Mind-Blowing Future Tech Facts Happening Right Now
 * Custom 3D Sets:
 *   1) Real-World Frontier R&D Studio (bright cyan-white futuristic lab, giant fact readout board, scientist)
 *   2) 3D Breakthrough Prototype Stage (3D DNA Helix Storage Drive, 3D Glowing Neural Implant Ring, 3D Orbital Laser Satellite Globe!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x132036);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: FRONTIER R&D STUDIO (Shots 0, 1, 2, 3, 7) ──
  const lab = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#162A45', 'rgba(56,189,248,0.24)'),
    ceilColor: 0x1e3859, coveColor: 0x38bdf8,
    hasDesk: true, deskX: -1.65, deskLabel: 'R&D LAB', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const mkScr = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'REAL LAB TECH WORKING TODAY',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    mkScr('7 REAL FUTURE TECHS', '#0284C7', 'ALREADY REAL', 'WORKING IN REAL LABS TODAY'),
    mkScr('FACT #1 · DNA STORAGE', '#7C3AED', '1,000+ YEARS', 'MOVIES ENCODED IN SYNTHETIC DNA'),
    mkScr('FACT #2 · SOLID-STATE EV', '#16A34A', '80% IN 10 MIN', 'NEXT-GEN SAFE BATTERY PACKS'),
    mkScr('FACT #3 · ROBOT SURGEON', '#0284C7', 'SUB-MM STEADY', 'STITCHING MICRO BLOOD VESSELS'),
    mkScr('FACT #4 · BRAIN IMPLANT', '#DB2777', 'PURE THOUGHT', 'PARALYZED PATIENTS PLAY CHESS'),
    mkScr('FACT #5 · SOLAR WINDOWS', '#D97706', 'CLEAR GLASS', 'SKYSCRAPERS GENERATE POWER'),
    mkScr('FACT #6 · SPACE LASERS', '#4F46E5', 'ORBIT FIBER', 'SATELLITE LASER INTERNET LINKS'),
    mkScr('FACT #7 · 3D PRINTED HOME', '#16A34A', '48 HOURS', 'CONCRETE ROBOTS BUILD HOUSES'),
  ];
  lab.screenMat.map = screens[0];

  const lead = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#0284C7',
    glasses: true, hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  lead.position.set(0.20, 0, 1.05);
  lab.group.add(lead);

  const researcher = createRickCharacterMesh({
    shirtColor: '#10B981', shirtShade: '#047857', glasses: true, emotion: 'amazed', seated: true,
  }, 2.65);
  researcher.position.set(-1.65, 0.35, -1.25);
  lab.group.add(researcher);
  scene.add(lab.group);

  // ── SET 2: 3D PROTOTYPE STAGE (Shots 4, 5, 6) ──
  const proto = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#141D30', ['#38BDF8', '#EC4899', '#4ADE80']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0E172A', 'rgba(56,189,248,0.24)'),
    ceilColor: 0x16223b, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  // 3D Neural Ring Brain Interface (Shot 4)
  const neural = new THREE.Group();
  neural.position.set(0.85, 1.90, -0.45);
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xbe185d, emissiveIntensity: 0.65 })
  );
  const nRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.06, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  neural.add(core, nRing);
  proto.group.add(neural);

  // 3D Transparent Solar Skyscraper Panel (Shot 5)
  const tower = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 2.35, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, transparent: true, opacity: 0.72 })
  );
  tower.position.set(0.85, 1.55, -0.45);
  proto.group.add(tower);

  // 3D Orbital Laser Earth Globe (Shot 6)
  const globeGroup = new THREE.Group();
  globeGroup.position.set(0.85, 1.85, -0.45);
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
  );
  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.08, 0.04, 10, 32),
    new THREE.MeshBasicMaterial({ color: 0x4ade80 })
  );
  orbitRing.rotation.x = 1.1;
  globeGroup.add(earth, orbitRing);
  proto.group.add(globeGroup);

  const protoEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#0284C7',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  protoEng.position.set(-0.88, 0, 1.15);
  proto.group.add(protoEng);

  proto.group.visible = false;
  scene.add(proto.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inProto = scIdx >= 4 && scIdx <= 6;
    lab.group.visible = !inProto;
    proto.group.visible = inProto;

    if (!inProto) {
      scene.background.setHex(0x132036);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      lab.screenMat.map = screens[scIdx];
      lab.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 2 || scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      lead.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      researcher.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.65 });
    } else {
      scene.background.setHex(0x0d1528);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      proto.screenMat.map = screens[scIdx];
      proto.screenMat.needsUpdate = true;

      neural.visible = scIdx === 4;
      tower.visible = scIdx === 5;
      globeGroup.visible = scIdx === 6;
      if (scIdx === 4) { nRing.rotation.x = t * 2.0; nRing.rotation.y = t * 1.5; }
      if (scIdx === 5) tower.rotation.y = Math.sin(t * 1.4) * 0.35;
      if (scIdx === 6) { earth.rotation.y = t * 1.0; orbitRing.rotation.z = t * 2.2; }
      accent.color.setHex(scIdx === 4 ? 0xec4899 : scIdx === 5 ? 0xfacc15 : 0x4ade80); accent.intensity = 13;

      protoEng.animate(t, {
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
    fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(236, 72, 153, 0.20)' : 'rgba(56, 189, 248, 0.20)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 22, 'rgba(224, 242, 254, 0.50)');
  }

  return { render3D, renderOverlay };
}
