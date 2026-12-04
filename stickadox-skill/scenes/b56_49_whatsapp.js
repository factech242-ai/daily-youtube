/**
 * FACTECK v11.3 — b56_49: How WhatsApp Built A $19 Billion App With 55 People
 * Custom 3D Sets:
 *   1) Startup Engineering Office ("NO ADS, NO GAMES, NO GIMMICKS" giant yellow sticky wall + $19B readout!)
 *   2) First-Person POV WhatsApp Smartphone (clean green chat bubbles surging to 50B messages/day!)
 *   3) Lean Erlang Server Room (32 engineers running 450M users on ultra-clean glowing racks!)
 */
import {
  makePlankFloorTex, makePanelWallTex, makeSpeckledFloorTex,
  buildStudioRoom, makeWallScreenTex, drawPovStickHands, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x162620);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: WHATSAPP LEAN OFFICE (Shots 0, 1, 2, 4, 6, 7) ──
  const office = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8B6240', '#775335', '#523620'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#163026', 'rgba(74,222,128,0.20)'),
    ceilColor: 0x1a382c, coveColor: 0x4ade80,
    hasDesk: true, deskX: -1.60, deskLabel: 'NO ADS!', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$19 BILLION · 55 STAFF', bannerColor: '#16A34A', subLine: '450 MILLION USERS // ZERO MARKETING',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 124px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$19,000M', w / 2, 385);
      c.fillStyle = '#FDE68A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ONLY 55 EMPLOYEES WORLDWIDE', w / 2, 478);
    },
  });
  const scrReject = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'FACEBOOK: REJECTED', bannerColor: '#DC2626', subLine: '2009 JOB INTERVIEW // TURNED AWAY',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F87171'; c.font = '900 92px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('NOT HIRED', w / 2, 370);
      c.fillStyle = '#CBD5E1'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('5 YEARS LATER THEY PAID $19B', w / 2, 468);
    },
  });
  const scrNote = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'DESK RULE #1', bannerColor: '#CA8A04', subLine: 'TAPED TO JAN KOUM’S MONITOR',
    bg: '#FEF08A', borderColor: '#CA8A04',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#1E293B'; c.font = '900 72px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('NO ADS!', w / 2, 300);
      c.fillText('NO GAMES!', w / 2, 405);
      c.fillText('NO GIMMICKS!', w / 2, 510);
    },
  });
  const scrDeal = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$19B DEAL SIGNED', bannerColor: '#16A34A', subLine: 'SIGNED OUTSIDE WELFARE OFFICE',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('FULL CIRCLE', w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('PURE FOCUS BEAT EVERY RIVAL', w / 2, 470);
    },
  });
  office.screenMat.map = scrIntro;

  const jan = createRickCharacterMesh({
    shirtColor: '#16A34A', shirtShade: '#15803D', hasButtons: true,
    hairStyle: 'parted', hairColor: '#292524', emotion: 'confident',
  }, 3.05);
  jan.position.set(0.20, 0, 1.05);
  office.group.add(jan);

  const brian = createRickCharacterMesh({
    shirtColor: '#0284C7', shirtShade: '#0369A1', glasses: true, emotion: 'confident', seated: true,
  }, 2.65);
  brian.position.set(-1.60, 0.35, -1.25);
  office.group.add(brian);
  scene.add(office.group);

  // ── SET 2: POV PHONE & ERLANG SERVER STAGE (Shots 3, 5) ──
  const techGroup = new THREE.Group();
  const techRoom = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#142620', ['#4ADE80', '#0F172A', '#38BDF8']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#0F201A', 'rgba(74,222,128,0.22)'),
    ceilColor: 0x162b23, coveColor: 0x4ade80,
    hasDesk: false, hasRightCab: false,
  });
  const scrErlang = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '32 ENGINEERS · 50B MSGS', bannerColor: '#16A34A', subLine: 'ERLANG CONCURRENCY // ZERO BLOAT',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 100px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('50 BILLION/DAY', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ULTRA-LEAN SERVER ARCHITECTURE', w / 2, 470);
    },
  });
  techRoom.screenMat.map = scrErlang;
  techGroup.add(techRoom.group);

  for (let i = 0; i < 3; i++) {
    const rack = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 2.55, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.35 })
    );
    rack.position.set(-0.35 + i * 1.15, 1.28, -1.25);
    techGroup.add(rack);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    led.position.set(rack.position.x, 2.05, -0.80);
    techGroup.add(led);
  }

  const erlEng = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#16A34A',
    glasses: true, emotion: 'amazed',
  }, 3.00);
  erlEng.position.set(-0.88, 0, 1.15);
  techGroup.add(erlEng);

  // First-person POV WhatsApp Smartphone (Shot 3)
  const waTex = makeCanvasTexture(512, 920, (c, w, h) => {
    c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#075E54'; c.fillRect(24, 56, w - 48, 110);
    c.fillStyle = '#FFFFFF'; c.font = '900 44px "Montserrat","DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('WhatsApp', w / 2, 128);
    c.fillStyle = '#ECE5DD'; c.fillRect(24, 166, w - 48, h - 222);
    // Green chat bubbles
    c.fillStyle = '#DCF8C6'; c.fillRect(110, 230, 340, 110);
    c.fillStyle = '#1E293B'; c.font = '800 32px "DejaVu Sans",sans-serif'; c.textAlign = 'left';
    c.fillText('Free texts anywhere!', 130, 296);
    c.fillStyle = '#FFFFFF'; c.fillRect(58, 390, 340, 110);
    c.fillStyle = '#1E293B';
    c.fillText('No SMS fees?!', 78, 456);
    c.fillStyle = '#25D366'; c.fillRect(88, 590, w - 176, 95);
    c.fillStyle = '#FFFFFF'; c.font = '900 38px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
    c.fillText('INSTANT PUSH ✓✓', w / 2, 650);
  });
  const povWa = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 3.65, 0.14),
    new THREE.MeshBasicMaterial({ map: waTex })
  );
  povWa.position.set(0, 3.10, 2.95);
  povWa.visible = false;
  techGroup.add(povWa);
  techGroup.visible = false;
  scene.add(techGroup);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inTech = scIdx === 3 || scIdx === 5;
    office.group.visible = !inTech;
    techGroup.visible = inTech;
    povWa.visible = scIdx === 3;
    erlEng.visible = scIdx !== 3;

    if (!inTech) {
      scene.background.setHex(0x162620);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      office.screenMat.map = scIdx === 0 ? scrIntro : scIdx === 1 || scIdx === 2 ? scrReject : scIdx === 4 ? scrNote : scrDeal;
      office.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 1 ? 0xef4444 : scIdx === 4 ? 0xfacc15 : 0x4ade80); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      jan.animate(t, {
        talk: sip < 0.25,
        emotion: scIdx === 1 ? 'nervous' : scIdx >= 6 ? 'amazed' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx >= 6 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      brian.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: 0.7 });
    } else if (scIdx === 3) {
      scene.background.setHex(0x10201a);
      camera.fov = 44;
      camera.position.set(cfX * 0.4, 2.68 + cfY * 0.4, 8.35 - smoothP * 0.20);
      camera.lookAt(0, 2.68, 2.95);
      accent.color.setHex(0x25d366); accent.intensity = 12;
    } else {
      scene.background.setHex(0x0f1f19);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      accent.color.setHex(0x4ade80); accent.intensity = 12;
      erlEng.animate(t, {
        talk: true, emotion: 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1, pointAngle: -0.25,
        eyeLookX: 0.72, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const { fx, easeOutCubic, clamp } = H;
    if (scIdx === 3) {
      fx.drawRadialBloom(c, 540, 820, 420, 'rgba(37, 211, 102, 0.36)', 'rgba(56, 189, 248, 0.14)', 0.7);
      const tapP = easeOutCubic(clamp((p - 0.18) / 0.28, 0, 1));
      drawPovStickHands(c, { t, tapProgress: tapP, tapX: 540, tapY: 1060, highlightColor: '#25D366' });
    } else {
      fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(250, 204, 21, 0.20)' : 'rgba(74, 222, 128, 0.20)', 650, 1220, 0.06, t);
      fx.drawDustMotes(c, t, 20, 'rgba(220, 252, 231, 0.48)');
    }
  }

  return { render3D, renderOverlay };
}
