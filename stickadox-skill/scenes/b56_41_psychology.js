/**
 * FACTECK v11.3 — b56_41: 7 Mind-Blowing Psychology Facts
 * Custom 3D Sets:
 *   1) Bright Behavioral Psychology Studio (giant brain/fact readout board, clipboard desk, subjects)
 *   2) Optical & Social Experiment Room (giant 3D dilating pupil eye model + 3 laughing friends + voice waveform)
 */
import {
  makeSpeckledFloorTex, makePanelWallTex, makePlankFloorTex,
  buildStudioRoom, makeWallScreenTex, addStudioLights,
} from './ricks_sets.js';

export function createThreeScene({ THREE, renderer, width, height, helpers }) {
  const { createRickCharacterMesh, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1b263b);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
  const { accent } = addStudioLights(THREE, scene);

  // ── SET 1: PSYCHOLOGY STUDIO (Shots 0, 1, 2, 3, 7) ──
  const lab = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makePlankFloorTex(makeCanvasTexture, '#8B6240', '#775335', '#523620'),
    wallTex: makePanelWallTex(makeCanvasTexture, '#24344D', 'rgba(186,230,253,0.18)'),
    ceilColor: 0x2f4361, coveColor: 0xfde68a,
    hasDesk: true, deskX: -1.65, deskLabel: 'PSYCH LAB', deskColor: 0x334155,
    hasRightCab: true,
  });

  const makeFactScreen = (banner, color, big, sub) => makeWallScreenTex(makeCanvasTexture, {
    bannerText: banner, bannerColor: color, subLine: 'HUMAN BRAIN EXPERIMENT',
    drawBody(c, w) {
      c.textAlign = 'center';
      c.fillStyle = '#FACC15'; c.font = '900 104px "Montserrat","DejaVu Sans",sans-serif';
      c.fillText(big, w / 2, 375);
      c.fillStyle = '#E2E8F0'; c.font = '800 34px "DejaVu Sans Mono",monospace';
      c.fillText(sub, w / 2, 470);
    },
  });

  const screens = [
    makeFactScreen('7 PSYCHOLOGY FACTS', '#7C3AED', 'BRAIN HACKS', 'SECRETS BEHIND YOUR CHOICES'),
    makeFactScreen('FACT #1 · FIRST LOOK', '#2563EB', '100 MS', 'INSTANT TRUST JUDGMENT'),
    makeFactScreen('FACT #2 · ZEIGARNIK', '#EA580C', '2× MEMORY', 'UNFINISHED TASKS HAUNT YOU'),
    makeFactScreen('FACT #3 · BEN FRANKLIN', '#16A34A', 'TINY FAVOR', 'MAKES THEM LIKE YOU MORE'),
    makeFactScreen('FACT #4 · GROUP LAUGH', '#DB2777', 'EYE GLANCE', 'LOOK AT FAVORITE PERSON FIRST'),
    makeFactScreen('FACT #5 · PUPIL DILATION', '#0284C7', '+45% WIDER', 'WHEN LOOKING AT SOMEONE LOVED'),
    makeFactScreen('FACT #6 · SKULL VOICE', '#7C3AED', 'BONE SOUND', 'WHY RECORDINGS SOUND WEIRD'),
    makeFactScreen('FACT #7 · SELF TALK', '#16A34A', '+FOCUS BOOST', 'TALKING ALOUD SHARPENS BRAIN'),
  ];
  lab.screenMat.map = screens[0];

  const doc = createRickCharacterMesh({
    shirtColor: '#F8FAFC', shirtShade: '#CBD5E1', hasTie: true, tieColor: '#7C3AED',
    glasses: true, hairStyle: 'parted', hairColor: '#1E293B', emotion: 'confident',
  }, 3.05);
  doc.position.set(0.15, 0, 1.05);
  lab.group.add(doc);

  const subject = createRickCharacterMesh({
    shirtColor: '#3B82F6', shirtShade: '#1D4ED8', emotion: 'amazed', seated: true,
  }, 2.65);
  subject.position.set(-1.65, 0.35, -1.25);
  lab.group.add(subject);
  scene.add(lab.group);

  // ── SET 2: OPTICAL & SOCIAL EXPERIMENT STAGE (Shots 4, 5, 6) ──
  const exp = buildStudioRoom({
    THREE, makeCanvasTexture,
    floorTex: makeSpeckledFloorTex(makeCanvasTexture, '#2A3A59', ['#93C5FD', '#1E293B', '#C084FC']),
    wallTex: makePanelWallTex(makeCanvasTexture, '#1A2642', 'rgba(192,132,252,0.22)'),
    ceilColor: 0x223052, coveColor: 0xc084fc,
    hasDesk: false, hasRightCab: false,
  });

  // Giant 3D Eye with live dilating pupil (Shot 5)
  const eyeGroup = new THREE.Group();
  eyeGroup.position.set(0.65, 2.05, -0.45);
  const sclera = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
  );
  const iris = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.54, 0.08, 24),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  iris.rotation.x = Math.PI / 2; iris.position.z = 0.88;
  const pupil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.10, 24),
    new THREE.MeshBasicMaterial({ color: 0x050507 })
  );
  pupil.rotation.x = Math.PI / 2; pupil.position.z = 0.91;
  eyeGroup.add(sclera, iris, pupil);
  exp.group.add(eyeGroup);

  // 3D Soundwave bars for Shot 6 (Voice recording)
  const voiceBars = [];
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 1.2, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x7c3aed, emissiveIntensity: 0.65 })
    );
    b.position.set(-0.35 + i * 0.30, 1.5, -0.45);
    exp.group.add(b);
    voiceBars.push(b);
  }

  const friendL = createRickCharacterMesh({
    shirtColor: '#F43F5E', shirtShade: '#BE123C', hairStyle: 'parted', hairColor: '#292524', emotion: 'amazed',
  }, 2.95);
  friendL.position.set(-0.85, 0, 1.15);
  exp.group.add(friendL);

  const friendR = createRickCharacterMesh({
    shirtColor: '#10B981', shirtShade: '#047857', glasses: true, emotion: 'confident',
  }, 2.95);
  friendR.position.set(0.90, 0, 0.95);
  exp.group.add(friendR);

  exp.group.visible = false;
  scene.add(exp.group);

  function render3D({ scIdx, t, p }) {
    const smoothP = helpers.easeInOutCubic(p);
    const cfX = Math.sin(t * 1.1) * 0.025, cfY = Math.cos(t * 0.9) * 0.018;

    const inExp = scIdx >= 4 && scIdx <= 6;
    lab.group.visible = !inExp;
    exp.group.visible = inExp;

    if (!inExp) {
      scene.background.setHex(0x1b263b);
      camera.fov = 48;
      camera.position.set(cfX, 2.75 + cfY, 7.65 - smoothP * 0.22);
      camera.lookAt(0, 3.05, -2.0);
      lab.screenMat.map = screens[scIdx];
      lab.screenMat.needsUpdate = true;
      accent.color.setHex(scIdx === 2 ? 0xf97316 : scIdx === 7 ? 0x4ade80 : 0x818cf8); accent.intensity = 11;

      const sip = scIdx === 7 ? helpers.smoothstep(0.24, 0.48, p) * (1 - helpers.smoothstep(0.74, 0.94, p)) : 0;
      doc.animate(t, {
        talk: sip < 0.25,
        emotion: scIdx === 2 ? 'nervous' : 'confident',
        leftArm: scIdx === 7 ? 'mug' : 'hip', leftBlend: 1, sipAmount: sip,
        rightArm: scIdx === 7 ? 'thumbs_up' : 'point', rightBlend: helpers.smoothstep(0.12, 0.34, p),
        pointAngle: -0.78, eyeLookX: 0.45, eyeLookY: -0.45,
      });
      subject.animate(t, { leftArm: 'type', rightArm: 'type', typeActive: scIdx === 2 ? 1 : 0.4 });
    } else {
      scene.background.setHex(0x171f38);
      camera.fov = 47;
      camera.position.set(cfX, 2.75 + cfY, 7.55 - smoothP * 0.24);
      camera.lookAt(0, 2.85, -1.2);
      exp.screenMat.map = screens[scIdx];
      exp.screenMat.needsUpdate = true;

      eyeGroup.visible = scIdx === 5;
      voiceBars.forEach((b, i) => {
        b.visible = scIdx === 6;
        if (scIdx === 6) {
          const h = 0.55 + Math.abs(Math.sin(t * 7 + i * 0.7)) * 1.45;
          b.scale.y = h; b.position.y = 1.0 + h * 0.5;
        }
      });
      friendR.visible = scIdx === 4;

      if (scIdx === 5) {
        const dilate = 1.0 + helpers.smoothstep(0.18, 0.65, p) * 0.68;
        pupil.scale.set(dilate, 1, dilate);
      }
      accent.color.setHex(scIdx === 4 ? 0xf43f5e : scIdx === 5 ? 0x38bdf8 : 0xc084fc); accent.intensity = 12;

      friendL.animate(t, {
        talk: true, emotion: 'amazed',
        leftArm: 'hip', rightArm: 'point', rightBlend: 1,
        pointAngle: scIdx === 4 ? -0.15 : -0.35,
        eyeLookX: 0.85, eyeLookY: 0,
      });
      if (scIdx === 4) {
        friendR.animate(t, {
          talk: false, emotion: 'confident',
          leftArm: 'thumbs_up', leftBlend: 1, rightArm: 'hip',
          eyeLookX: -0.85, eyeLookY: 0,
        });
      }
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, helpers: H }) {
    const { fx } = H;
    fx.drawGodRays(c, 540, 80, scIdx === 4 ? 'rgba(244, 63, 94, 0.20)' : 'rgba(167, 139, 250, 0.20)', 650, 1220, 0.06, t);
    fx.drawDustMotes(c, t, 20, 'rgba(241, 245, 249, 0.48)');
  }

  return { render3D, renderOverlay };
}
