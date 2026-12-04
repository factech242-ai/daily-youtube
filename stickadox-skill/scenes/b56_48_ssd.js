/**
 * FACTECK v11.3 — b56_48: How Solid-State Drives Store Data With Zero Moving Parts
 * Custom 3D Sets:
 *   1) Hardware Lab (3D spinning magnetic Hard Drive platter & fragile needle arm vs sleek NVMe SSD stick)
 *   2) Macro Quantum Floating-Gate Cage (translucent 3D glass oxide barrier + glowing cyan electrons tunneling in & locking!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131d33);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: STORAGE HARDWARE LAB (Shots 0, 1, 2, 7) ──
  const lab = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#CBD5E1', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#172542', 'rgba(56,189,248,0.22)'),
    ceilColor: 0x1e2e4f, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  const scrHdd = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'HDD vs SOLID-STATE', bannerColor: '#0284C7', subLine: 'ZERO SPINNING DISKS // QUANTUM STORAGE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('2 TERABYTES', w / 2, 375);
      c.fillStyle = '#FACC15'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('TRAPPED ELECTRONS INSIDE SILICON', w / 2, 470);
    },
  });
  const scrSsdWin = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'ZERO MOVING PARTS', bannerColor: '#16A34A', subLine: 'NO POWER NEEDED // YEARS OF RETENTION',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('4 BITS / CELL', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('BILLIONS OF SILENT QUANTUM CAGES', w / 2, 470);
    },
  });
  lab.screenMat.map = scrHdd;

  // 3D Spinning Hard Drive Platter & Needle Arm
  const hdd = new THREE.Group();
  hdd.position.set(0.85, 1.55, -0.45);
  const hddCase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 2.2), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }));
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.06, 28), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.15 }));
  platter.position.y = 0.16;
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.10, 16), new THREE.MeshStandardMaterial({ color: 0x64748b }));
  spindle.position.y = 0.18;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.95), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
  arm.position.set(0.45, 0.24, 0.35);
  arm.rotation.y = 0.45;
  hdd.add(hddCase, platter, spindle, arm);
  hdd.rotation.x = 0.45;
  lab.group.add(hdd);

  const hwEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#0284C7',
    glasses: true, hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  hwEng.position.set(-0.88, 0, 1.15);
  lab.group.add(hwEng);
  scene.add(lab.group);

  // ── SET 2: MACRO QUANTUM ELECTRON CAGE STAGE (Shots 3, 4, 5, 6) ──
  const cageStage = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#141E33', ['#38BDF8', '#0F172A', '#818CF8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0E172A', 'rgba(56,189,248,0.24)'),
    ceilColor: 0x15223b, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  const scrQuantum = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'QUANTUM TUNNELING', bannerColor: '#7C3AED', subLine: 'FLOATING-GATE TRANSISTOR CAGE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 88px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('ELECTRONS LOCKED', w / 2, 372);
      c.fillStyle = '#BAE6FD'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('TRAPPED THROUGH SOLID GLASS WALL', w / 2, 466);
    },
  });
  cageStage.screenMat.map = scrQuantum;

  // 3D Glass Silicon Cage + Glowing Blue Electrons
  const cage = new THREE.Group();
  cage.position.set(0.85, 1.75, -0.45);
  const glassBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.45, 1.25),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, roughness: 0.15 })
  );
  const topGate = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.22, 1.32),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.3 })
  );
  topGate.position.y = 0.85;
  const botBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.22, 1.32),
    new THREE.MeshStandardMaterial({ color: 0x475569 })
  );
  botBase.position.y = -0.85;
  cage.add(glassBox, topGate, botBase);

  const electrons = [];
  for (let i = 0; i < 8; i++) {
    const e = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    cage.add(e);
    electrons.push(e);
  }
  cageStage.group.add(cage);

  const qEng = createRickCharacterMesh({
    shirtColor: '#6366F1', shirtShade: '#4338CA', glasses: true, emotion: 'amazed',
  }, 3.00);
  qEng.position.set(-0.88, 0, 1.15);
  cageStage.group.add(qEng);

  cageStage.group.visible = false;
  scene.add(cageStage.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inLab = [0, 1, 2, 7].includes(scIdx);
    lab.group.visible = inLab;
    cageStage.group.visible = !inLab;

    if (inLab) {
      scene.background.setHex(0x131d33);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      lab.screenMat.map = scIdx === 7 ? scrSsdWin : scrHdd;
      lab.screenMat.needsUpdate = true;
      platter.rotation.y = t * 6.0;
      hdd.rotation.z = scIdx === 2 ? Math.sin(t * 18) * 0.14 : 0;
      accent.color.setHex(scIdx === 2 ? 0xef4444 : scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      hwEng.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 2 ? 'panic' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.35, eyeLookX: 0.65, eyeLookY: -0.10,
      });
    } else {
      scene.background.setHex(0x0d1528);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      const tunneling = scIdx === 4;
      electrons.forEach((e, i) => {
        const ang = t * 2.4 + i * 0.85;
        const yOff = tunneling ? -1.15 + helpers.easeOutCubic(Math.min(1, p * 1.4)) * 1.15 + Math.sin(ang) * 0.22 : Math.sin(ang) * 0.38;
        e.position.set(Math.cos(ang) * 0.45, yOff, Math.sin(ang * 1.3) * 0.35);
      });
      accent.color.setHex(scIdx === 4 ? 0xa855f7 : 0x38bdf8); accent.intensity = 13;
      qEng.animate(t, {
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
    fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(168, 85, 247, 0.22)' : 'rgba(56, 189, 248, 0.20)', 650, 1220, 0.06, t);
    if (scIdx === 4) fx.drawSparks(c, 650, 960, t, 18, '#38BDF8');
    else fx.drawDustMotes(c, t, 20, 'rgba(224, 242, 254, 0.50)');
  }

  return { render3D, renderOverlay };
}
