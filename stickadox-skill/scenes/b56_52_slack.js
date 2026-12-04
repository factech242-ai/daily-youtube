/**
 * FACTECK v11.3 — b56_52: How Slack Started As A Failed Video Game
 * Custom 3D Sets:
 *   1) Vancouver Game Studio ("GLITCH — $17M BURNED" -> shutdown panic -> Slack channel chat pivot!)
 *   2) Bright Slack HQ Launch Stage (8,000 companies in 24h -> $27.7 Billion Salesforce acquisition!)
 */
import {
  makePlankFloorTex, makeBrickWallTex, makeCheckerFloorTex, makePanelWallTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x211829);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: VANCOUVER GAME STUDIO (Shots 0, 1, 2, 3, 4) ──
  const studio = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8C5F3C', '#774F31', '#4E331F'),
    wallTex: makeBrickWallTex(makeCanvasTexture, '#6D2E46', '#3D1A28'),
    ceilColor: 0x331c2a, coveColor: 0xf472b6,
    hasDesk: true, deskX: -1.60, deskLabel: 'TINY SPECK', deskColor: 0x1e293b,
    hasRightCab: true,
  });

  const scrIntro = makeWallScreenTex(makeCanvasTexture, {
    bannerText: '$27.7B FROM A FLOP', bannerColor: '#7C3AED', subLine: 'STARTED AS A FAILED ONLINE GAME',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 112px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$27.7 BILLION', w / 2, 385);
      c.fillStyle = '#FDE68A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ACCIDENTAL SIDE TOOL BECAME SLACK', w / 2, 478);
    },
  });
  const scrGlitch = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'GLITCH (2009–2012)', bannerColor: '#DC2626', subLine: '$17 MILLION RAISED // GAME SHUTDOWN',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#F87171'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('BLEEDING CASH', w / 2, 375);
      c.fillStyle = '#CBD5E1'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('ONLY $5M LEFT IN THE BANK', w / 2, 470);
    },
  });
  const scrPivot = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'WAIT — WHAT IS THAT?', bannerColor: '#CA8A04', subLine: 'INTERNAL TEAM CHAT TOOL // ZERO EMAIL',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 96px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('#CHANNELS', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('BUILT JUST TO TALK BETWEEN OFFICES', w / 2, 470);
    },
  });
  studio.screenMat.map = scrIntro;

  const stewart = createRickCharacterMesh({
    shirtColor: '#7C3AED', shirtShade: '#5B21B6', glasses: true,
    hairStyle: 'parted', hairColor: '#292524', emotion: 'confident',
  }, 3.05);
  stewart.position.set(0.20, 0, 1.05);
  studio.group.add(stewart);

  const coder = createRickCharacterMesh({
    shirtColor: '#EC4899', shirtShade: '#BE185D', headset: true, emotion: 'nervous', seated: true,
  }, 2.65);
  coder.position.set(-1.60, 0.35, -1.25);
  studio.group.add(coder);
  scene.add(studio.group);

  // ── SET 2: SLACK LAUNCH & $27.7B HQ STAGE (Shots 5, 6, 7) ──
  const hq = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeCheckerFloorTex(makeCanvasTexture, '#E2E8F0', '#4C1D95'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#2E1065', 'rgba(56,189,248,0.22)'),
    ceilColor: 0x3b0764, coveColor: 0x38bdf8,
    hasDesk: false, hasRightCab: false,
  });

  const scrLaunch = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'SLACK LAUNCHED!', bannerColor: '#16A34A', subLine: '8,000 COMPANIES IN 24 HOURS',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 108px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('8,000 TEAMS', w / 2, 375);
      c.fillStyle = '#BAE6FD'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('SEARCHABLE CHANNELS KILLED EMAIL', w / 2, 470);
    },
  });
  const scrExit = makeWallScreenTex(makeCanvasTexture, {
    bannerText: 'SALESFORCE BUYOUT', bannerColor: '#0284C7', subLine: 'WILDEST STARTUP PIVOT IN HISTORY',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#4ADE80'; c.font = '900 116px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText('$27.7B EXIT', w / 2, 380);
      c.fillStyle = '#FDE68A'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText('FAILED GAME → WORKPLACE GIANT', w / 2, 474);
    },
  });
  hq.screenMat.map = scrLaunch;

  // 3D Iconic 4-Color Slack Hashtag Blocks on Floor Right!
  const hashColors = [0x36c5f0, 0x2eb67d, 0xecb22e, 0xe01e5a];
  const hashBlocks = [];
  for (let i = 0; i < 4; i++) {
    const blk = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.55, 0.55),
      new THREE.MeshStandardMaterial({ color: hashColors[i], roughness: 0.3 })
    );
    blk.position.set(0.55 + (i % 2) * 0.72, 1.35 + Math.floor(i / 2) * 0.72, -0.45);
    hq.group.add(blk);
    hashBlocks.push(blk);
  }

  const hqCeo = createRickCharacterMesh({
    shirtColor: '#7C3AED', shirtShade: '#5B21B6', glasses: true,
    hairStyle: 'parted', hairColor: '#292524', emotion: 'amazed',
  }, 3.05);
  hqCeo.position.set(-0.88, 0, 1.15);
  hq.group.add(hqCeo);

  hq.group.visible = false;
  scene.add(hq.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inHq = scIdx >= 5;
    studio.group.visible = !inHq;
    hq.group.visible = inHq;

    if (!inHq) {
      scene.background.setHex(0x211829);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      studio.screenMat.map = scIdx === 0 ? scrIntro : scIdx <= 3 ? scrGlitch : scrPivot;
      studio.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 3 ? 0xef4444 : scIdx === 4 ? 0xfacc15 : 0xc084fc); accent.intensity = 11;

      stewart.animate(t, {
        talk: true,
        emotion: scIdx === 3 ? 'panic' : scIdx === 4 ? 'amazed' : 'confident',
        leftArm: scIdx === 3 ? 'head_hands' : 'hip',
        rightArm: scIdx === 3 ? 'head_hands' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
        nervousTremble: scIdx === 3 ? 0.7 : 0,
      });
      coder.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: scIdx === 3 ? 0 : 0.75 });
    } else {
      scene.background.setHex(0x1f0d42);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.45 - smoothP * 0.24);
      camera.lookAt(0, 2.75, -1.0);
      hq.screenMat.map = scIdx === 7 ? scrExit : scrLaunch;
      hq.screenMat.needsUpdate = true;
      hashBlocks.forEach((b, i) => {
        b.rotation.y = t * 1.4 + i;
        b.position.y = (1.35 + Math.floor(i / 2) * 0.72) + Math.sin(t * 2.5 + i) * 0.08;
      });
      accent.color.setHex(scIdx === 7 ? 0x38bdf8 : 0x4ade80); accent.intensity = 12;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      hqCeo.animate(t, {
        talk: sip < 0.25, emotion: 'amazed',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: 'thumbs_up', rightBlend: 1,
        eyeLookX: 0.65, eyeLookY: -0.05,
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, scIdx === 3 ? 'rgba(239, 68, 68, 0.20)' : 'rgba(56, 189, 248, 0.20)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 20, 'rgba(241, 245, 249, 0.48)');
  }

  return { render3D, renderOverlay };
}
