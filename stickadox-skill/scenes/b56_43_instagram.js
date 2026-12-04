/**
 * FACTECK v11.3 — b56_43: How Instagram Sold For $1 Billion With 13 People
 * Custom 3D Sets:
 *   1) San Francisco Brick Startup Loft (2 cofounders, cluttered Burbn board -> 8-week clean code sprint -> $1B deal)
 *   2) First-Person POV Instagram Filter Smartphone (stick hands tapping photo filter!)
 *   3) Overheating Launch-Day Server Rack Room (red alarm glow, 25,000 signups in 24h!)
 */
import {
  makePlankFloorTex, makeBrickWallTex, makeSpeckledFloorTex, makePanelWallTex,
  buildStudioRoom, makeWallScreenTex, drawPovStickHands, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x231b26);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: SAN FRANCISCO STARTUP LOFT (Shots 0, 1, 3, 6, 7) ──
  const loft = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8C5E3C', '#774E31', '#4E321F'),
    wallTex: makeBrickWallTex(makeCanvasTexture, '#7C3A2D', '#4A241C'),
    ceilColor: 0x352522, coveColor: 0xfde68a,
    hasDesk: true, deskX: -1.55, deskLabel: 'SF LOFT', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$1 BILLION · 13 STAFF', bannerColor: '#DB2777', subLine: 'ZERO REVENUE // 2012 FACEBOOK BUYOUT',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 120px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$1,000M', w / 2, 385);
      c.fillStyle = '#FDE68A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ONLY 13 EMPLOYEES ON PAYROLL', w / 2, 478);
    },
  });
  const scrBurbn = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'BURBN (2010) · FLOP', bannerColor: '#DC2626', subLine: 'CLUTTERED CHECK-IN APP // CUT 90% CODE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F87171'; c.font = '900 72px "DejaVu Sans",sans-serif';
      c.fillText('TOO MANY BUTTONS', w / 2, 345);
      c.fillStyle = '#38BDF8'; c.font = '900 58px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('KEEP ONLY PHOTOS!', w / 2, 455);
    },
  });
  const scrDeal = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'WEEKEND DEAL SIGNED', bannerColor: '#16A34A', subLine: '30M USERS · ANDROID LAUNCH SURGE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$1B EXIT!', w / 2, 378);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ONE KILLER FEATURE BEAT EVERYTHING', w / 2, 474);
    },
  });
  loft.screenMat.map = scrIntro;

  const kevin = createRickCharacterMesh({
    shirtColor: '#EC4899', shirtShade: '#BE185D', hasButtons: true,
    hairStyle: 'parted', hairColor: '#292524', emotion: 'confident',
  }, 3.05);
  kevin.position.set(0.25, 0, 1.05);
  loft.group.add(kevin);

  const mike = createRickCharacterMesh({
    shirtColor: '#3B82F6', shirtShade: '#1D4ED8', glasses: true, emotion: 'confident', seated: true,
  }, 2.65);
  mike.position.set(-1.55, 0.35, -1.25);
  loft.group.add(mike);
  scene.add(loft.group);

  // ── SET 2: SERVER MELTDOWN & POV PHONE STAGE (Shots 2, 4, 5) ──
  const srvGroup = new THREE.Group();
  const srvRoom = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#1E293B', ['#F43F5E', '#0F172A', '#38BDF8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#171C2E', 'rgba(244,63,94,0.22)'),
    ceilColor: 0x1e1b2e, coveColor: 0xf43f5e,
    hasDesk: false, hasRightCab: false,
  });
  const scrMelt = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'LAUNCH DAY SURGE!', bannerColor: '#DC2626', subLine: '25,000 SIGNUPS IN 24 HOURS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 102px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('CPU 100%!', w / 2, 375);
      c.fillStyle = '#FCA5A5'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('TINY SERVER RACK MELTING DOWN', w / 2, 470);
    },
  });
  const scr30M = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '30 MILLION USERS', bannerColor: '#7C3AED', subLine: '18 MONTHS LATER // HYPER-GROWTH',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 108px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('30,000,000', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('1 MILLION ON ANDROID DAY ONE', w / 2, 470);
    },
  });
  srvRoom.screenMat.map = scrMelt;
  srvGroup.add(srvRoom.group);

  // 3D Server Rack Towers with glowing LEDs
  const rackLeds = [];
  for (let i = 0; i < 3; i++) {
    const rack = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 2.55, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.35 })
    );
    rack.position.set(-0.35 + i * 1.15, 1.28, -1.25);
    srvGroup.add(rack);
    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.14, 0.08),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    led.position.set(rack.position.x, 2.05, -0.80);
    srvGroup.add(led);
    rackLeds.push(led);
  }

  const srvEng = createRickCharacterMesh({
    shirtColor: '#3B82F6', shirtShade: '#1D4ED8', glasses: true, emotion: 'panic',
  }, 3.00);
  srvEng.position.set(-0.88, 0, 1.15);
  srvGroup.add(srvEng);

  // First-person POV Instagram Photo Filter Phone (Shot 2)
  const igTex = makeCanvasTexture(512, 920, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#F8FAFC'; c.fillRect(28, 70, w - 56, h - 140);
    // Warm sunset square photo
    const g = c.createLinearGradient(0, 160, 0, 580);
    g.addColorStop(0, '#F59E0B'); g.addColorStop(0.55, '#EC4899'); g.addColorStop(1, '#4C1D95');
    c.fillStyle = g; c.fillRect(52, 160, w - 104, 410);
    c.fillStyle = '#FDE047'; c.beginPath(); c.arc(w / 2, 340, 74, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1E293B'; c.font = '900 38px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('1-TAP FILTER', w / 2, 128);
    c.fillStyle = '#DB2777'; c.fillRect(72, 620, w - 144, 88);
    c.fillStyle = '#FFFFFF'; c.font = '900 40px "DejaVu Sans",sans-serif';
    c.fillText('POST PHOTO', w / 2, 678);
  });
  const povIg = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 3.65, 0.14),
    new THREE.MeshBasicMaterial({ map: igTex })
  );
  povIg.position.set(0, 3.10, 2.95);
  povIg.visible = false;
  srvGroup.add(povIg);
  srvGroup.visible = false;
  scene.add(srvGroup);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inLoft = [0, 1, 3, 6, 7].includes(scIdx);
    loft.group.visible = inLoft;
    srvGroup.visible = !inLoft;
    povIg.visible = scIdx === 2;
    srvEng.visible = scIdx !== 2;

    if (inLoft) {
      scene.background.setHex(0x231b26);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      loft.screenMat.map = scIdx === 0 ? scrIntro : scIdx <= 3 ? scrBurbn : scrDeal;
      loft.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx >= 6 ? 0x4ade80 : 0xec4899); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      kevin.animate(t, {
        talk: sip < 0.25,
        emotion: scIdx === 1 ? 'nervous' : scIdx >= 6 ? 'amazed' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx >= 6 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      mike.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: scIdx === 3 ? 1 : 0.45 });
    } else if (scIdx === 2) {
      scene.background.setHex(0x1b1525);
      camera.fov = 44;
      camera.position.set(cfX * 0.4, 2.68 + cfY * 0.4, 8.35 - smoothP * 0.20);
      camera.lookAt(0, 2.68, 2.95);
      accent.color.setHex(0xec4899); accent.intensity = 12;
    } else {
      scene.background.setHex(0x161224);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      srvRoom.screenMat.map = scIdx === 4 ? scrMelt : scr30M;
      srvRoom.screenMat.needsUpdate = true;
      const blink = Math.sin(t * 14) > 0;
      rackLeds.forEach((l) => l.material.color.setHex(scIdx === 4 ? (blink ? 0xef4444 : 0xfacc15) : 0x4ade80));
      accent.color.setHex(scIdx === 4 ? 0xef4444 : 0x4ade80); accent.intensity = 13;
      srvEng.animate(t, {
        talk: true, emotion: scIdx === 4 ? 'panic' : 'amazed',
        leftArm: scIdx === 4 ? 'head_hands' : 'hip', rightArm: scIdx === 4 ? 'head_hands' : 'thumbs_up',
        rightBlend: 1, nervousTremble: scIdx === 4 ? 0.75 : 0,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx, easeOutCubic, clamp } = H;
    if (scIdx === 2) {
      fx.drawRadialBloom(c, 540, 820, 420, 'rgba(236, 72, 153, 0.35)', 'rgba(245, 158, 11, 0.16)', 0.7);
      const tapP = easeOutCubic(clamp((p - 0.18) / 0.28, 0, 1));
      drawPovStickHands(c, { t, tapProgress: tapP, tapX: 540, tapY: 1080, highlightColor: '#EC4899' });
    } else {
      fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(239, 68, 68, 0.22)' : 'rgba(244, 114, 182, 0.18)', 650, 1220, 0.06, t);
      if (scIdx === 4) fx.drawRisingEmbers(c, t, 20, '#F97316');
      else fx.drawDustMotes(c, t, 20, 'rgba(255, 255, 255, 0.45)');
    }
  }

  return { render3D, renderOverlay };
}
