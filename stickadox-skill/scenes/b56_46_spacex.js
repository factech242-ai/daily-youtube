/**
 * FACTECK v11.3 — b56_46: How SpaceX Landed Rockets Everyone Said Were Impossible
 * Custom 3D Sets:
 *   1) SpaceX Hawthorne Mission Control (blue telemetry wall, flight director & console operator)
 *   2) Ocean Drone Ship / Landing Zone 1 (3D Falcon 9 14-story white booster with titanium grid fins,
 *      retractable landing legs, fiery orange hover-slam engine plume, fireball crash -> soft touchdown!)
 */
import {
  makeSpeckledFloorTex, makePanelWallTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x162238);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: SPACEX MISSION CONTROL (Shots 0, 1, 2, 7) ──
  const ctrl = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#2A3A59', ['#93C5FD', '#1E293B', '#E2E8F0']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#172540', 'rgba(147,197,253,0.22)'),
    ceilColor: 0x1e2e4d, coveColor: 0x38bdf8,
    hasDesk: true, deskX: -1.65, deskLabel: 'FLIGHT 01', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrThrow = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$50M LOST PER FLIGHT', bannerColor: '#DC2626', subLine: '60 YEARS OF DISPOSABLE ROCKETS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F87171'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('IMPOSSIBLE?', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('14-STORY BOOSTER · REVERSE LANDING', w / 2, 470);
    },
  });
  const scrReuse = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'THE FALCON HAS LANDED', bannerColor: '#16A34A', subLine: 'BOOSTER B1019 // REUSABLE ERA',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 108px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('20+ FLIGHTS', w / 2, 375);
      c.fillStyle = '#FDE68A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('SAVING BILLIONS IN SPACEFLIGHT', w / 2, 470);
    },
  });
  ctrl.screenMat.map = scrThrow;

  const director = createRickCharacterMesh({
    shirtColor: '#1E293B', shirtShade: '#0F172A', headset: true,
    hairStyle: 'parted', hairColor: '#292524', emotion: 'confident',
  }, 3.05);
  director.position.set(0.20, 0, 1.05);
  ctrl.group.add(director);

  const gnc = createRickCharacterMesh({
    shirtColor: '#2563EB', shirtShade: '#1D4ED8', headset: true, glasses: true, emotion: 'nervous', seated: true,
  }, 2.65);
  gnc.position.set(-1.65, 0.35, -1.25);
  ctrl.group.add(gnc);
  scene.add(ctrl.group);

  // ── SET 2: LANDING PAD / OCEAN DRONE SHIP STAGE (Shots 3, 4, 5, 6) ──
  const padGroup = new THREE.Group();
  const skyPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 24),
    new THREE.MeshBasicMaterial({ color: 0x1e3a5f })
  );
  skyPlane.position.set(0, 6, -12);
  padGroup.add(skyPlane);

  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 26),
    new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.45, metalness: 0.2 })
  );
  ocean.rotation.x = -Math.PI / 2;
  padGroup.add(ocean);

  // Autonomous Spaceport Drone Ship Deck with painted "X"
  const deckTex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#334155'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#FACC15'; c.lineWidth = 22;
    c.strokeRect(24, 24, w - 48, h - 48);
    c.beginPath(); c.arc(w / 2, h / 2, 160, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#FFFFFF'; c.lineWidth = 28;
    c.beginPath(); c.moveTo(150, 150); c.lineTo(362, 362); c.moveTo(362, 150); c.lineTo(150, 362); c.stroke();
  });
  const barge = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.35, 4.6),
    new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.6 })
  );
  barge.position.set(0.55, 0.18, -1.45);
  padGroup.add(barge);

  // 3D Falcon 9 First-Stage Booster
  const rocket = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.34, 3.6, 18),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.15 })
  );
  body.position.y = 2.05;
  const interstage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.33, 0.33, 0.65, 18),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  interstage.position.y = 3.95;
  // Titanium grid fins
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.32, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7 })
    );
    const ang = (i * Math.PI) / 2;
    fin.position.set(Math.cos(ang) * 0.42, 3.78, Math.sin(ang) * 0.42);
    fin.rotation.y = -ang;
    rocket.add(fin);
  }
  // 4 Landing Legs
  const legs = [];
  for (let i = 0; i < 4; i++) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.10, 0.95, 0.10),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    leg.position.set(Math.cos(ang) * 0.50, 0.55, Math.sin(ang) * 0.50);
    leg.rotation.z = -Math.cos(ang) * 0.45;
    leg.rotation.x = Math.sin(ang) * 0.45;
    rocket.add(leg);
    legs.push(leg);
  }
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.34, 1.55, 14),
    new THREE.MeshBasicMaterial({ color: 0xf97316 })
  );
  flame.rotation.x = Math.PI;
  flame.position.y = -0.35;
  rocket.add(body, interstage, flame);
  rocket.position.set(0.55, 0.45, -1.45);
  padGroup.add(rocket);

  const padEng = createRickCharacterMesh({
    shirtColor: '#F97316', shirtShade: '#C2410C', hardHat: '#F8FAFC', headset: true, emotion: 'amazed',
  }, 2.85);
  padEng.position.set(-0.88, 0.25, 1.45);
  padGroup.add(padEng);

  padGroup.visible = false;
  scene.add(padGroup);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inCtrl = [0, 1, 2, 7].includes(scIdx);
    ctrl.group.visible = inCtrl;
    padGroup.visible = !inCtrl;

    if (inCtrl) {
      scene.background.setHex(0x162238);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      ctrl.screenMat.map = scIdx === 7 ? scrReuse : scrThrow;
      ctrl.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      director.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 2 ? 'nervous' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      gnc.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.8 });
    } else {
      scene.background.setHex(scIdx === 3 ? 0x26181a : 0x162c4d);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.85 - smoothP * 0.25);
      camera.lookAt(0.2, 2.55, -1.45);

      if (scIdx === 3) {
        // Early failed tilted slam!
        rocket.position.set(0.55, 1.9 - smoothP * 1.45, -1.45);
        rocket.rotation.z = -0.15 - smoothP * 0.72;
        flame.visible = true; flame.scale.setScalar(1.3 + Math.sin(t * 25) * 0.2);
      } else if (scIdx === 4 || scIdx === 5) {
        // Controlled Hover-Slam vertical descent!
        rocket.position.set(0.55, 2.65 - smoothP * 1.95, -1.45);
        rocket.rotation.z = Math.sin(t * 4) * 0.04 * (1 - smoothP);
        flame.visible = true; flame.scale.set(1.1, 1.0 + Math.sin(t * 28) * 0.25, 1.1);
      } else {
        // Shot 6: Soft upright touchdown on LZ-1!
        const td = helpers.easeOutCubic(Math.min(1, p * 1.4));
        rocket.position.set(0.55, 1.25 - td * 0.90, -1.45);
        rocket.rotation.z = 0;
        flame.visible = p < 0.72;
        flame.scale.setScalar(Math.max(0.1, (1 - p) * 1.3));
      }
      accent.color.setHex(scIdx === 3 ? 0xef4444 : 0xf97316); accent.intensity = 13;

      padEng.animate(t, {
        talk: true,
        emotion: scIdx === 3 ? 'panic' : scIdx === 6 ? 'amazed' : 'confident',
        leftArm: scIdx === 3 ? 'head_hands' : 'hip',
        rightArm: scIdx === 3 ? 'head_hands' : scIdx === 6 ? 'thumbs_up' : 'point',
        rightBlend: 1, pointAngle: -0.45,
        eyeLookX: 0.72, eyeLookY: -0.25,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx } = H;
    if (scIdx === 3) {
      fx.drawRadialBloom(c, 640, 1020, 480, 'rgba(249, 115, 22, 0.45)', 'rgba(239, 68, 68, 0.22)', 0.8);
      fx.drawRisingEmbers(c, t, 26, '#F97316');
    } else if (scIdx >= 4 && scIdx <= 6) {
      fx.drawRadialBloom(c, 620, 1060, 400, 'rgba(251, 146, 60, 0.38)', 'rgba(250, 204, 21, 0.16)', 0.7);
      fx.drawSparks(c, 620, 1100, t, 18, '#FACC15');
    } else {
      fx.drawGodRays(c, 540, 80, 'rgba(56, 189, 248, 0.18)', 640, 1200, 0.06, t);
      fx.drawDustMotes(c, t, 20, 'rgba(224, 242, 254, 0.48)');
    }
  }

  return { render3D, renderOverlay };
}
