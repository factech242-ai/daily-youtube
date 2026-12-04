/**
 * FACTECK v11.3 — b56_55: How ASML Built A $350M Machine Nobody Can Copy
 * Custom 3D Sets:
 *   1) ASML Ultra-Bright White/Blue Semiconductor Cleanroom (bunny-suit engineers, "$350M MONOPOLY" display)
 *   2) Inside the EUV Vacuum Chamber (falling molten tin droplets zapped 50,000×/s by glowing laser plasma bouncing off Zeiss mirrors!)
 */
import {
  makeCheckerFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16243b);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: ASML DUTCH CLEANROOM (Shots 0, 1, 2, 3, 7) ──
  const clean = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#475569'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1E3A5F', 'rgba(186,230,253,0.24)'),
    ceilColor: 0x264873, coveColor: 0x7dd3fc,
    hasDesk: true, deskX: -1.65, deskLabel: 'ASML EUV', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$350M MONOPOLY', bannerColor: '#0284C7', subLine: 'VELDHOVEN, NETHERLANDS // 100% MARKET SHARE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#38BDF8'; c.font = '900 104px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('2-NM CHIPS', w / 2, 375);
      c.fillStyle = '#FACC15'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('NO RIVAL NATION CAN COPY IT', w / 2, 470);
    },
  });
  const scrShed = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '1984: LEAKY SHED', bannerColor: '#EA580C', subLine: '31 ENGINEERS · 0 CUSTOMERS · 30-YEAR BET',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('EUV GAMBLE', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('EVERY COMPETITOR GAVE UP', w / 2, 470);
    },
  });
  const scrKing = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '3 BOEING 747s TO SHIP', bannerColor: '#16A34A', subLine: 'EVERY AI CHIP & IPHONE DEPENDS ON ASML',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 104px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('UNBEATABLE', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('MASTERED EXTREME UV LIGHT', w / 2, 470);
    },
  });
  clean.screenMat.map = scrIntro;

  const chief = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#0284C7',
    glasses: true, hardHat: '#38BDF8', emotion: 'confident',
  }, 3.05);
  chief.position.set(0.20, 0, 1.05);
  clean.group.add(chief);

  const opticsEng = createRickCharacterMesh({
    shirtColor: '#E0F2FE', shirtShade: '#BAE6FD', glasses: true, emotion: 'amazed', seated: true,
  }, 2.65);
  opticsEng.position.set(-1.65, 0.35, -1.25);
  clean.group.add(opticsEng);
  scene.add(clean.group);

  // ── SET 2: EUV TIN-PLASMA LASER CHAMBER (Shots 4, 5, 6) ──
  const euv = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#141B2D', ['#C084FC', '#38BDF8', '#0F172A']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0E1424', 'rgba(192,132,252,0.24)'),
    ceilColor: 0x161d33, coveColor: 0xc084fc,
    hasDesk: false, hasRightCab: false,
  });

  const scrLaser = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '50,000 BLASTS / SEC', bannerColor: '#7C3AED', subLine: '40× HOTTER THAN THE SUN // ZEISS MIRRORS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#C084FC'; c.font = '900 92px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('TIN → PLASMA', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 32px "DejaVu Sans Mono",monospace';
      c.fillText('13.5 NM EXTREME UV LITHOGRAPHY', w / 2, 468);
    },
  });
  euv.screenMat.map = scrLaser;

  // 3D Molten Tin Droplet + CO2 Laser Beam + Zeiss Mirror Dish + Silicon Wafer
  const tinDrop = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.1 })
  );
  tinDrop.position.set(0.85, 2.05, -0.45);
  const plasmaGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.75 })
  );
  plasmaGlow.position.set(0.85, 2.05, -0.45);
  const laserBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 2.4, 10),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  laserBeam.rotation.z = Math.PI / 2;
  laserBeam.position.set(1.95, 2.05, -0.45);
  const wafer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.75, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.85, roughness: 0.15 })
  );
  wafer.position.set(0.85, 0.75, -0.45);
  euv.group.add(tinDrop, plasmaGlow, laserBeam, wafer);

  const euvEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hardHat: '#38BDF8', glasses: true, emotion: 'amazed',
  }, 3.00);
  euvEng.position.set(-0.88, 0, 1.15);
  euv.group.add(euvEng);

  euv.group.visible = false;
  scene.add(euv.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inEuv = scIdx >= 4 && scIdx <= 6;
    clean.group.visible = !inEuv;
    euv.group.visible = inEuv;

    if (!inEuv) {
      scene.background.setHex(0x16243b);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      clean.screenMat.map = scIdx === 0 ? scrIntro : scIdx <= 3 ? scrShed : scrKing;
      clean.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 7 ? 0x4ade80 : 0x38bdf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      chief.animate(t, {
        talk: sip < 0.25, emotion: 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      opticsEng.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.7 });
    } else {
      scene.background.setHex(0x0d1224);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      const pulse = 0.7 + Math.abs(Math.sin(t * 22)) * 0.85;
      plasmaGlow.scale.setScalar(pulse);
      wafer.rotation.y = t * 1.6;
      accent.color.setHex(0xc084fc); accent.intensity = 14;
      euvEng.animate(t, {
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
    if (scIdx >= 4 && scIdx <= 6) {
      fx.drawRadialBloom(c, 650, 920, 420, 'rgba(192, 132, 252, 0.44)', 'rgba(56, 189, 248, 0.20)', 0.75);
      fx.drawSparks(c, 650, 920, t, 22, '#E879F9');
    } else {
      fx.drawGodRays(c, 540, 80, 'rgba(56, 189, 248, 0.20)', 650, 1220, 0.06, t);
      fx.drawDustMotes(c, t, 20, 'rgba(224, 242, 254, 0.50)');
    }
  }

  return { render3D, renderOverlay };
}
