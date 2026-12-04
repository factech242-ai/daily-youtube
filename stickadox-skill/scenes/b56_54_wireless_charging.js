/**
 * FACTECK v11.3 — b56_54: How Wireless Charging Sends Power Without Wires
 * Custom 3D Sets:
 *   1) Bright Electronics Bench ("NO METAL PINS · PURE MAGNETISM", charging pad + phone charging up)
 *   2) Macro 3D Copper Induction Coil Stage (bottom copper spiral coil beaming glowing magnetic rings upward through glass into receiver coil!)
 */
import {
  makePlankFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x162236);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: ELECTRONICS BENCH (Shots 0, 1, 7) ──
  const bench = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8C5F3C', '#774F31', '#4E331F'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E2D47', 'rgba(56,189,248,0.20)'),
    ceilColor: 0x263959, coveColor: 0x38bdf8,
    hasDesk: true, deskX: -1.65, deskLabel: 'POWER LAB', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'ZERO METAL PINS', bannerColor: '#0284C7', subLine: 'ELECTRICITY BEAMED THROUGH SOLID GLASS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('100,000 Hz', w / 2, 375);
      c.fillStyle = '#FACC15'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('MAGNETIC INDUCTION COILS', w / 2, 470);
    },
  });
  const scrDone = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'BATTERY 100% FULL', bannerColor: '#16A34A', subLine: 'AC FIELD → COIL → CLEAN DC POWER',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 102px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('CHARGED!', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('TWO COPPER COILS · ZERO WIRES', w / 2, 470);
    },
  });
  bench.screenMat.map = scrIntro;

  const eng = createRickCharacterMesh({
    shirtColor: '#0284C7', shirtShade: '#0369A1', glasses: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  eng.position.set(0.20, 0, 1.05);
  bench.group.add(eng);

  const tech = createRickCharacterMesh({
    shirtColor: '#F59E0B', shirtShade: '#D97706', emotion: 'amazed', seated: true,
  }, 2.65);
  tech.position.set(-1.65, 0.35, -1.25);
  bench.group.add(tech);
  scene.add(bench.group);

  // ── SET 2: MACRO 3D COPPER COIL INDUCTION STAGE (Shots 2, 3, 4, 5, 6) ──
  const coilStage = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#141D30', ['#F97316', '#38BDF8', '#0F172A']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0E172A', 'rgba(249,115,22,0.22)'),
    ceilColor: 0x162138, coveColor: 0xf97316,
    hasDesk: false, hasRightCab: false,
  });

  const scrCoil = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'COPPER COIL PAIR', bannerColor: '#EA580C', subLine: 'FLESH IGNORES MAGNETISM · COPPER CATCHES IT',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 84px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('MAGNETIC BRIDGE', w / 2, 372);
      c.fillStyle = '#4ADE80'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('TRANSMITTER PAD → PHONE RECEIVER', w / 2, 466);
    },
  });
  coilStage.screenMat.map = scrCoil;

  // Bottom Copper Transmitter Coil + Top Phone Copper Receiver Coil + Rising Magnetic Flux Rings
  const coilGroup = new THREE.Group();
  coilGroup.position.set(0.85, 0.95, -0.45);
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.8, roughness: 0.25 });
  for (let r = 0; r < 3; r++) {
    const botC = new THREE.Mesh(new THREE.TorusGeometry(0.32 + r * 0.22, 0.06, 10, 28), copperMat);
    botC.rotation.x = Math.PI / 2;
    coilGroup.add(botC);

    const topC = new THREE.Mesh(new THREE.TorusGeometry(0.32 + r * 0.22, 0.06, 10, 28), copperMat);
    topC.rotation.x = Math.PI / 2; topC.position.y = 1.65;
    coilGroup.add(topC);
  }
  // Translucent glass barrier between coils
  const glassPlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.08, 1.45),
    new THREE.MeshStandardMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.35 })
  );
  glassPlate.position.y = 0.85;
  coilGroup.add(glassPlate);

  const fluxRings = [];
  for (let i = 0; i < 4; i++) {
    const fr = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.04, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    fr.rotation.x = Math.PI / 2;
    coilGroup.add(fr);
    fluxRings.push(fr);
  }
  coilStage.group.add(coilGroup);

  const coilEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#EA580C',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  coilEng.position.set(-0.88, 0, 1.15);
  coilStage.group.add(coilEng);

  coilStage.group.visible = false;
  scene.add(coilStage.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inBench = [0, 1, 7].includes(scIdx);
    bench.group.visible = inBench;
    coilStage.group.visible = !inBench;

    if (inBench) {
      scene.background.setHex(0x162236);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      bench.screenMat.map = scIdx === 7 ? scrDone : scrIntro;
      bench.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      eng.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      tech.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.6 });
    } else {
      scene.background.setHex(0x0f172a);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.65, -1.0);
      fluxRings.forEach((fr, i) => {
        const u = ((t * 1.3 + i / 4) % 1);
        fr.position.y = u * 1.65;
        fr.scale.setScalar(0.85 + Math.sin(u * Math.PI) * 0.45);
        fr.material.color.setHex(scIdx === 6 ? 0x4ade80 : 0x38bdf8);
      });
      accent.color.setHex(scIdx === 6 ? 0x4ade80 : 0xf97316); accent.intensity = 13;
      coilEng.animate(t, {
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
    fx.drawGodRays(c, 540, 80, scIdx >= 2 && scIdx <= 6 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(251, 146, 60, 0.18)', 650, 1220, 0.06, t);
    if (scIdx >= 3 && scIdx <= 6) fx.drawSparks(c, 650, 960, t, 16, '#38BDF8');
    else fx.drawDustMotes(c, t, 20, 'rgba(224, 242, 254, 0.48)');
  }

  return { render3D, renderOverlay };
}
