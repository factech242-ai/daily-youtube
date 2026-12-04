/**
 * FACTECK v11.3 — b56_50: 7 Mind-Blowing Energy & Electricity Facts
 * Custom 3D Sets:
 *   1) High-Voltage Physics Lab (giant power readout board, copper Tesla busbars, electrical engineer)
 *   2) 3D Energy Prop Stage (3D glowing 20W lightbulb brain, 3D glowing green uranium fuel pellet, 3D lightning bolt arc!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x161d30);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: HIGH-VOLTAGE PHYSICS LAB (Shots 0, 1, 2, 3, 7) ──
  const lab = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#CBD5E1', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1A243B', 'rgba(250,204,21,0.20)'),
    ceilColor: 0x24314f, coveColor: 0xfacc15,
    hasDesk: true, deskX: -1.65, deskLabel: 'HV LAB', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const mkScr = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'ENERGY & ELECTRICITY PHYSICS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    mkScr('7 ELECTRICITY FACTS', '#CA8A04', 'PURE POWER', 'WHAT YOU PICTURE IS WRONG'),
    mkScr('FACT #1 · ELECTRON DRIFT', '#0284C7', 'SNAIL PACE', 'ELECTRONS CREEP · EM WAVE RACES'),
    mkScr('FACT #2 · LIGHTNING', '#EA580C', '5× THE SUN', '50,000°F IN ONE FLASH'),
    mkScr('FACT #3 · SOLAR ENERGY', '#D97706', '1 HOUR = 1 YR', 'SUNLIGHT BEATS ALL HUMAN DEMAND'),
    mkScr('FACT #4 · HUMAN BRAIN', '#7C3AED', '20 WATTS', 'DIMMER THAN A FRIDGE BULB'),
    mkScr('FACT #5 · ELECTRIC EEL', '#0284C7', '860 VOLTS', 'LIVING BIOLOGICAL BATTERY'),
    mkScr('FACT #6 · URANIUM PELLET', '#16A34A', '1 TON COAL', 'INSIDE ONE GUMMY-SIZED PELLET'),
    mkScr('FACT #7 · ICELAND GRID', '#16A34A', '~100% CLEAN', 'VOLCANO & HYDRO POWER'),
  ];
  lab.screenMat.map = screens[0];

  const phys = createRickCharacterMesh({
    shirtColor: '#FACC15', shirtShade: '#CA8A04', hasTie: true, tieColor: '#1E293B',
    glasses: true, hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  phys.position.set(0.20, 0, 1.05);
  lab.group.add(phys);

  const tech = createRickCharacterMesh({
    shirtColor: '#2563EB', shirtShade: '#1D4ED8', hardHat: '#FACC15', emotion: 'amazed', seated: true,
  }, 2.65);
  tech.position.set(-1.65, 0.35, -1.25);
  lab.group.add(tech);
  scene.add(lab.group);

  // ── SET 2: 3D ENERGY PROP STAGE (Shots 4, 5, 6) ──
  const stage = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#171E30', ['#FACC15', '#4ADE80', '#38BDF8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#101829', 'rgba(250,204,21,0.22)'),
    ceilColor: 0x192338, coveColor: 0xfacc15,
    hasDesk: false, hasRightCab: false,
  });

  // 3D Glowing 20W Lightbulb (Shot 4)
  const bulbGroup = new THREE.Group();
  bulbGroup.position.set(0.85, 1.85, -0.45);
  const glass = new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.85, roughness: 0.2 })
  );
  const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.45, 16), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 }));
  screw.position.y = -0.78;
  bulbGroup.add(glass, screw);
  stage.group.add(bulbGroup);

  // 3D Electric Voltage Rings (Shot 5)
  const eelRings = [];
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.45 + i * 0.22, 0.05, 10, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    r.position.set(0.85, 1.85, -0.45);
    stage.group.add(r);
    eelRings.push(r);
  }

  // 3D Glowing Green Uranium Fuel Pellet (Shot 6)
  const pellet = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.65, 20),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x4ade80, emissiveIntensity: 1.0, roughness: 0.2 })
  );
  pellet.position.set(0.85, 1.85, -0.45);
  stage.group.add(pellet);

  const stageEng = createRickCharacterMesh({
    shirtColor: '#FACC15', shirtShade: '#CA8A04', hasTie: true, tieColor: '#1E293B',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  stageEng.position.set(-0.88, 0, 1.15);
  stage.group.add(stageEng);

  stage.group.visible = false;
  scene.add(stage.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inProps = scIdx >= 4 && scIdx <= 6;
    lab.group.visible = !inProps;
    stage.group.visible = inProps;

    if (!inProps) {
      scene.background.setHex(0x161d30);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      lab.screenMat.map = screens[scIdx];
      lab.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 2 ? 0xf97316 : scIdx === 7 ? 0x4ade80 : 0xfacc15); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      phys.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      tech.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.6 });
    } else {
      scene.background.setHex(0x101728);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      stage.screenMat.map = screens[scIdx];
      stage.screenMat.needsUpdate = true;

      bulbGroup.visible = scIdx === 4;
      eelRings.forEach((r, i) => {
        r.visible = scIdx === 5;
        if (scIdx === 5) {
          r.rotation.x = t * 2.2 + i; r.rotation.y = t * 1.8 - i;
        }
      });
      pellet.visible = scIdx === 6;
      if (scIdx === 6) {
        pellet.rotation.y = t * 1.8;
        pellet.position.y = 1.85 + Math.sin(t * 2.5) * 0.14;
      }
      accent.color.setHex(scIdx === 4 ? 0xfacc15 : scIdx === 5 ? 0x38bdf8 : 0x4ade80); accent.intensity = 13;

      stageEng.animate(t, {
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
    const col = scIdx === 6 ? 'rgba(74, 222, 128, 0.22)' : scIdx === 5 ? 'rgba(56, 189, 248, 0.22)' : 'rgba(250, 204, 21, 0.20)';
    fx.drawGodRays(c, 540, 80, col, 650, 1220, 0.06, t);
    if (scIdx === 2 || scIdx === 5) fx.drawSparks(c, 640, 960, t, 20, '#38BDF8');
    else fx.drawDustMotes(c, t, 20, 'rgba(254, 249, 195, 0.50)');
  }

  return { render3D, renderOverlay };
}
