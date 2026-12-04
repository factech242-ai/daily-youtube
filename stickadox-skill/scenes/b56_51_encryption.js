/**
 * FACTECK v11.3 — b56_51: How Encryption Keeps Your Messages Private
 * Custom 3D Sets:
 *   1) Cybersecurity Network Room (hacker eavesdropping on router traffic vs end-to-end 256-bit padlock)
 *   2) Diffie-Hellman 3D Paint-Mixing Studio (3D public yellow bucket + Alice's cyan + Bob's red paint buckets -> identical secret brown-gold key!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131b2e);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: CYBERSECURITY ROOM (Shots 0, 1, 2, 7) ──
  const cyber = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#1E293B', ['#38BDF8', '#0F172A', '#4ADE80']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#121C33', 'rgba(56,189,248,0.22)'),
    ceilColor: 0x1a2642, coveColor: 0x4ade80,
    hasDesk: true, deskX: -1.65, deskLabel: 'NET OPS', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrSniff = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'PUBLIC WI-FI SNIFFER', bannerColor: '#DC2626', subLine: 'HACKER WATCHING EVERY SINGLE BYTE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F87171'; c.font = '900 92px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('ZERO LEAKS', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('SECRET KEY MADE IN PLAIN SIGHT', w / 2, 470);
    },
  });
  const scrLocked = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'END-TO-END LOCKED', bannerColor: '#16A34A', subLine: 'AES-256 KEY // BILLIONS OF YEARS TO CRACK',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('UNBREAKABLE', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('EVEN THE APP COMPANY CAN’T READ IT', w / 2, 470);
    },
  });
  cyber.screenMat.map = scrSniff;

  const defender = createRickCharacterMesh({
    shirtColor: '#16A34A', shirtShade: '#15803D', glasses: true,
    hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  defender.position.set(0.20, 0, 1.05);
  cyber.group.add(defender);

  const spy = createRickCharacterMesh({
    shirtColor: '#1E293B', shirtShade: '#0F172A', capColor: '#111827', emotion: 'nervous', seated: true,
  }, 2.65);
  spy.position.set(-1.65, 0.35, -1.25);
  cyber.group.add(spy);
  scene.add(cyber.group);

  // ── SET 2: DIFFIE-HELLMAN 3D PAINT-MIXING LAB (Shots 3, 4, 5, 6) ──
  const mix = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#334155'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1A243B', 'rgba(250,204,21,0.22)'),
    ceilColor: 0x24314f, coveColor: 0xfacc15,
    hasDesk: false, hasRightCab: false,
  });

  const scrPaint = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'DIFFIE-HELLMAN MATH', bannerColor: '#CA8A04', subLine: 'EASY TO MIX · IMPOSSIBLE TO UNMIX',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 84px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('YELLOW + SECRET', w / 2, 372);
      c.fillStyle = '#4ADE80'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('BOTH PHONES GET IDENTICAL 256-BIT KEY', w / 2, 466);
    },
  });
  mix.screenMat.map = scrPaint;

  // 3D Paint Buckets (Alice Left, Public Center, Bob Right)
  const makeBucket = (col, x) => {
    const g = new THREE.Group();
    g.position.set(x, 0.65, -0.45);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 0.95, 20),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4, roughness: 0.3 })
    );
    const paintMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.25 });
    const paint = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.14, 20), paintMat);
    paint.position.y = 0.45;
    g.add(body, paint);
    g.userData = { paintMat };
    return g;
  };
  const bAlice = makeBucket(0x38bdf8, -0.35);
  const bPub = makeBucket(0xfacc15, 0.65);
  const bBob = makeBucket(0xf43f5e, 1.65);
  mix.group.add(bAlice, bPub, bBob);

  const cryptoEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#16A34A',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  cryptoEng.position.set(-0.92, 0, 1.15);
  mix.group.add(cryptoEng);

  mix.group.visible = false;
  scene.add(mix.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inCyber = [0, 1, 2, 7].includes(scIdx);
    cyber.group.visible = inCyber;
    mix.group.visible = !inCyber;

    if (inCyber) {
      scene.background.setHex(0x131b2e);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      cyber.screenMat.map = scIdx === 7 ? scrLocked : scrSniff;
      cyber.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 2 ? 0xef4444 : 0x4ade80); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      defender.animate(t, {
        talk: sip < 0.25, emotion: scIdx === 2 ? 'nervous' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      spy.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: scIdx === 7 ? 0 : 0.9 });
    } else {
      scene.background.setHex(0x162038);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.24);
      camera.lookAt(0.2, 2.65, -1.0);

      // Animate buckets swapping in Shot 5 and turning identical gold-green key in Shot 6!
      if (scIdx === 5) {
        const swap = helpers.easeInOutCubic(p);
        bAlice.position.x = -0.35 + swap * 2.0;
        bBob.position.x = 1.65 - swap * 2.0;
      } else {
        bAlice.position.x = -0.35; bBob.position.x = 1.65;
      }
      if (scIdx === 6) {
        bAlice.userData.paintMat.color.setHex(0x4ade80); bAlice.userData.paintMat.emissive.setHex(0x16a34a);
        bBob.userData.paintMat.color.setHex(0x4ade80); bBob.userData.paintMat.emissive.setHex(0x16a34a);
      } else {
        bAlice.userData.paintMat.color.setHex(scIdx >= 4 ? 0x22c55e : 0x38bdf8);
        bBob.userData.paintMat.color.setHex(scIdx >= 4 ? 0xf97316 : 0xf43f5e);
      }
      accent.color.setHex(scIdx === 6 ? 0x4ade80 : 0xfacc15); accent.intensity = 12;

      cryptoEng.animate(t, {
        talk: true, emotion: 'amazed',
        leftArm: 'hip', rightArm: scIdx === 6 ? 'thumbs_up' : 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, scIdx >= 6 ? 'rgba(74, 222, 128, 0.22)' : 'rgba(250, 204, 21, 0.18)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 20, 'rgba(220, 252, 231, 0.48)');
  }

  return { render3D, renderOverlay };
}
