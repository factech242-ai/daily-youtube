/**
 * FACTECK v12.0 — Modular True Story Cinema 3D World & Choreography Kit
 *
 * 16+ Handcrafted 3D Architectural Worlds + Custom 3D Hero Props + Rick's Clips 3/4-Turn 2-Bone IK Acting.
 * Every Short picks 3–4 distinct worlds, custom character casts, animated 3D hero props, and clean
 * elevated in-world signage so consecutive Shorts NEVER look alike and EVERY shot passes 9:16 Watch QA.
 */

export function buildV12StoryScene({ THREE, renderer, width, height, helpers, spec }) {
  const { createCinemaCharacter, makeCanvasTexture } = helpers;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 160);

  const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x0f172a, 1.15);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff5e0, 2.05);
  keyLight.position.set(-4, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.15);
  rimLight.position.set(6, 5, -5);
  scene.add(rimLight);
  const accentLight = new THREE.PointLight(0xfbbf24, 14, 26);
  accentLight.position.set(0, 4.2, 2.8);
  scene.add(accentLight);

  // Shared high-contrast procedural textures
  const skyCache = new Map();
  function getSkyTex(top, mid, bot, sunColor = null, stars = false) {
    const key = `${top}|${mid}|${bot}|${sunColor}|${stars}`;
    if (skyCache.has(key)) return skyCache.get(key);
    const tex = makeCanvasTexture(512, 512, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      if (stars) {
        for (let i = 0; i < 95; i++) {
          c.fillStyle = i % 6 === 0 ? '#BAE6FD' : '#FFFFFF';
          c.beginPath(); c.arc((i * 97 + 19) % w, (i * 131 + 29) % h, i % 4 === 0 ? 2.4 : 1.3, 0, Math.PI * 2); c.fill();
        }
      }
      if (sunColor) {
        const sg = c.createRadialGradient(256, 330, 14, 256, 330, 175);
        sg.addColorStop(0, '#FEFCE8'); sg.addColorStop(0.45, sunColor); sg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = sg; c.fillRect(0, 120, w, 390);
      }
    });
    skyCache.set(key, tex);
    return tex;
  }

  function makeSignMesh(line1, line2 = '', theme = 'gold', wUnits = 3.1, hUnits = 0.82) {
    const themes = {
      gold: { bg: '#0F172A', border: '#FACC15', t1: '#FACC15', t2: '#FEF3C7' },
      red: { bg: '#1F070A', border: '#EF4444', t1: '#FFFFFF', t2: '#FCA5A5' },
      blue: { bg: '#1E3A8A', border: '#F8FAFC', t1: '#FFFFFF', t2: '#BAE6FD' },
      yellow: { bg: '#FACC15', border: '#111827', t1: '#111827', t2: '#B91C1C' },
      green: { bg: '#062019', border: '#22C55E', t1: '#4ADE80', t2: '#DCFCE7' },
      chalk: { bg: '#143326', border: '#92400E', t1: '#F8FAFC', t2: '#FDE047' },
      cream: { bg: '#FEFCE8', border: '#DC2626', t1: '#DC2626', t2: '#111827' },
    };
    const th = themes[theme] || themes.gold;
    const tex = makeCanvasTexture(512, 136, (c, w, h) => {
      c.fillStyle = th.bg; c.fillRect(0, 0, w, h);
      c.strokeStyle = th.border; c.lineWidth = 10; c.strokeRect(6, 6, w - 12, h - 12);
      c.textAlign = 'center';
      if (line2) {
        c.fillStyle = th.t1;
        const sz1 = line1.length > 20 ? 28 : (line1.length > 16 ? 32 : 36);
        c.font = `900 ${sz1}px "Montserrat","DejaVu Sans",sans-serif`;
        c.fillText(line1, w / 2, 58);
        c.fillStyle = th.t2;
        const sz2 = line2.length > 22 ? 24 : 28;
        c.font = `900 ${sz2}px "DejaVu Sans Mono","DejaVu Sans",sans-serif`;
        c.fillText(line2, w / 2, 106);
      } else {
        c.fillStyle = th.t1;
        const sz1 = line1.length > 20 ? 30 : 38;
        c.font = `900 ${sz1}px "Montserrat","DejaVu Sans",sans-serif`;
        c.fillText(line1, w / 2, 82);
      }
    });
    return new THREE.Mesh(new THREE.PlaneGeometry(wUnits, hUnits), new THREE.MeshBasicMaterial({ map: tex }));
  }

  // Reusable Chalkboard / Blueprint Dynamic Canvas (for animated red circles on typos/math!)
  const dynCanvas = document.createElement('canvas');
  dynCanvas.width = 576; dynCanvas.height = 384;
  const dynCtx = dynCanvas.getContext('2d');
  const dynTex = new THREE.CanvasTexture(dynCanvas);
  dynTex.colorSpace = THREE.SRGBColorSpace;
  function drawDynamicBoard(boardSpec, p) {
    const c = dynCtx, w = 576, h = 384;
    const style = boardSpec.style || 'chalk';
    c.fillStyle = style === 'paper' ? '#FEFCE8' : (style === 'terminal' ? '#041B11' : '#143326');
    c.fillRect(0, 0, w, h);
    c.strokeStyle = style === 'paper' ? '#1E293B' : (style === 'terminal' ? '#22C55E' : '#92400E');
    c.lineWidth = 14; c.strokeRect(7, 7, w - 14, h - 14);
    c.textAlign = 'center';
    c.fillStyle = style === 'paper' ? '#0F172A' : (style === 'terminal' ? '#4ADE80' : '#FEF08A');
    c.font = '900 32px "Montserrat","DejaVu Sans",sans-serif';
    c.fillText(boardSpec.header || '', w / 2, 68);
    const l1 = boardSpec.line1 || '';
    const l2 = boardSpec.line2 || '';
    c.fillStyle = style === 'paper' ? '#334155' : '#FFFFFF';
    c.font = `900 ${l1.length > 19 ? 34 : (l1.length > 16 ? 38 : 42)}px "DejaVu Sans Mono",monospace`;
    c.fillText(l1, w / 2, 165);
    c.fillStyle = style === 'paper' ? '#B91C1C' : '#FCA5A5';
    c.font = `900 ${l2.length > 18 ? 34 : (l2.length > 15 ? 38 : 44)}px "DejaVu Sans Mono",monospace`;
    c.fillText(l2, w / 2, 245);
    if (boardSpec.footer) {
      c.fillStyle = style === 'paper' ? '#15803D' : '#7DD3FC';
      c.font = '800 26px "DejaVu Sans",sans-serif';
      c.fillText(boardSpec.footer, w / 2, 326);
    }
    if (boardSpec.circle && p > 0.18) {
      const u = helpers.easeOutCubic(helpers.clamp((p - 0.18) / 0.45, 0, 1));
      c.save();
      c.strokeStyle = '#EF4444'; c.lineWidth = 11; c.lineCap = 'round';
      c.beginPath();
      c.ellipse(w / 2, 230, 185, 48, -0.03, -Math.PI * 0.85, -Math.PI * 0.85 + u * Math.PI * 2.1);
      c.stroke();
      c.restore();
    }
    dynTex.needsUpdate = true;
  }

  // ── BUILD ON-DEMAND 3D ARCHITECTURAL WORLDS (Only construct worlds used in spec.shots!) ──
  const usedWorlds = new Set(spec.shots.map((s) => s.world));
  const worlds = {};
  const worldState = {};

  function addWorld(name, buildFn) {
    if (!usedWorlds.has(name)) return;
    const g = new THREE.Group();
    worldState[name] = buildFn(g) || {};
    g.visible = false;
    scene.add(g);
    worlds[name] = g;
  }

  // 1. MARS DEEP SPACE & 3D ORBITER
  addWorld('mars_space', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), new THREE.MeshBasicMaterial({ map: getSkyTex('#030712', '#0B1020', '#1A0B0E', null, true) }));
    bg.position.set(0, 4, -20);
    const marsTex = makeCanvasTexture(512, 512, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#EA580C'); gr.addColorStop(0.5, '#C2410C'); gr.addColorStop(1, '#7C2D12');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(124,45,18,0.45)';
      for (let i = 0; i < 16; i++) {
        c.beginPath(); c.arc((i * 83) % w, (i * 61) % h, 18 + (i % 4) * 14, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = 'rgba(254,243,199,0.5)'; c.fillRect(0, 0, w, 34);
    });
    const mars = new THREE.Mesh(new THREE.SphereGeometry(6.2, 32, 24), new THREE.MeshStandardMaterial({ map: marsTex, roughness: 0.7 }));
    mars.position.set(0, -5.2, -7.2);
    // 3D Gold-Foil NASA Mars Climate Orbiter with Solar Wing & Dish!
    const probe = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.22 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.5, roughness: 0.3 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.95), goldMat);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.72), panelMat);
    wing.position.set(1.65, 0, 0);
    const dish = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6 }));
    dish.position.set(0, 0.58, 0); dish.rotation.x = Math.PI;
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 });
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.82, 14, 14), flameMat);
    flame.scale.set(1.3, 0.9, 1.3); flame.visible = false;
    probe.add(body, wing, dish, flame);
    probe.position.set(0, 3.0, -4.0);
    g.add(bg, mars, probe);
    return { mars, probe, flame };
  });

  // 2. LAUNCHPAD & 3D ROCKET LIFTOFF
  addWorld('launchpad', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#7DD3FC', '#FDE68A', 'rgba(253,224,71,0.45)') }));
    bg.position.set(0, 9.5, -14);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 }));
    pad.rotation.x = -Math.PI / 2;
    // Red steel launch gantry tower
    const gantry = new THREE.Mesh(new THREE.BoxGeometry(0.85, 5.4, 0.85), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 }));
    gantry.position.set(-1.35, 2.7, -4.4);
    // Gleaming 3D White Rocket + Exhaust Plume!
    const rocket = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 3.4, 18), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.35, roughness: 0.3 }));
    rBody.position.y = 1.9;
    const rNose = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.95, 18), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    rNose.position.y = 4.05;
    const rBand = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.35, 18), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
    rBand.position.y = 2.85;
    const exhaust = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.9, 14), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    exhaust.rotation.x = Math.PI; exhaust.position.y = -0.65;
    rocket.add(rBody, rNose, rBand, exhaust);
    rocket.position.set(0.35, 0, -4.4);
    g.add(bg, pad, gantry, rocket);
    return { rocket, exhaust };
  });

  // 3. BAYOU LAKE + 3D OIL RIG + GIANT WHIRLPOOL
  addWorld('bayou_lake', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0369A1', '#38BDF8', '#FEF3C7', 'rgba(254,240,138,0.35)') }));
    bg.position.set(0, 9.5, -14);
    const lakeTex = makeCanvasTexture(512, 512, (c, w, h) => {
      c.fillStyle = '#0E7490'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(186,230,253,0.35)'; c.lineWidth = 6;
      for (let r = 36; r < 245; r += 34) {
        c.beginPath(); c.arc(256, 256, r, 0, Math.PI * 1.65); c.stroke();
      }
    });
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshStandardMaterial({ map: lakeTex, roughness: 0.35 }));
    lake.rotation.x = -Math.PI / 2;
    // 3D Oil Drilling Rig Derrick!
    const rig = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.32, 1.8), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 }));
    deck.position.y = 0.85;
    const tower = new THREE.Mesh(new THREE.ConeGeometry(0.68, 3.2, 4), new THREE.MeshStandardMaterial({ color: 0xdc2626, wireframe: false, roughness: 0.5 }));
    tower.position.y = 2.6;
    const drillPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 3.2, 10), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 }));
    drillPipe.position.y = 0.2;
    rig.add(deck, tower, drillPipe);
    rig.position.set(0, 0, -3.5);
    // Spinning 3D Whirlpool Funnel!
    const vortex = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.55 + i * 0.45, 0.11, 10, 28),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xe0f2fe : 0x0284c7 })
      );
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.08 + i * 0.05;
      vortex.add(ring);
    }
    vortex.position.set(0, 0.05, -2.2); vortex.visible = false;
    g.add(bg, lake, rig, vortex);
    return { rig, vortex, lake };
  });

  // 4. UNDERGROUND SALT MINE CAVERN (Flooding!)
  addWorld('salt_mine', (g) => {
    const wallTex = makeCanvasTexture(512, 512, (c, w, h) => {
      c.fillStyle = '#E2E8F0'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 45; i++) {
        c.fillStyle = i % 2 === 0 ? '#CBD5E1' : '#F8FAFC';
        c.fillRect((i * 73) % w, (i * 53) % h, 58, 38);
      }
    });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.85 }));
    back.position.set(0, 5.0, -3.6);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2;
    // Wooden mine timber arches
    const timberMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    for (const tx of [-2.4, 2.4]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.38, 6.2, 0.38), timberMat);
      post.position.set(tx, 3.1, -2.5);
      g.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.42, 0.42), timberMat);
    beam.position.set(0, 5.8, -2.5);
    const waterfall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.72, 6.2, 16),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 })
    );
    waterfall.position.set(0, 3.1, -2.8);
    g.add(back, floor, beam, waterfall);
    return { waterfall };
  });

  // 5. AUSTRALIAN OUTBACK DESERT + 3D EMUS!
  addWorld('outback_desert', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#F59E0B', '#FEF08A', 'rgba(253,224,71,0.45)') }));
    bg.position.set(0, 9.5, -14);
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.9 }));
    sand.rotation.x = -Math.PI / 2;
    // Red Outback Mesas
    const mesaMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.85 });
    for (const [mx, mz, mw, mh] of [[-3.2, -7.5, 4.2, 2.4], [3.5, -8.2, 4.8, 2.9]]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(mw * 0.4, mw * 0.6, mh, 6), mesaMat);
      m.position.set(mx, mh / 2, mz); g.add(m);
    }
    // 3 Stylized 3D Cartoon Emus running!
    const emus = [];
    const emuMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 });
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xfacc15 });
    for (let i = 0; i < 3; i++) {
      const emu = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), emuMat);
      body.scale.set(1.3, 0.9, 0.85); body.position.y = 1.05;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.85, 8), emuMat);
      neck.position.set(0.38, 1.55, 0); neck.rotation.z = -0.22;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), emuMat);
      head.position.set(0.50, 1.98, 0);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 8), beakMat);
      beak.rotation.z = -Math.PI / 2; beak.position.set(0.72, 1.96, 0);
      const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), beakMat); leg1.position.set(-0.08, 0.48, 0.12);
      const leg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), beakMat); leg2.position.set(0.12, 0.48, -0.12);
      emu.add(body, neck, head, beak, leg1, leg2);
      emu.position.set(-2.2 + i * 1.8, 0, -2.8 - i * 0.6);
      g.add(emu);
      emus.push(emu);
    }
    g.add(bg, sand);
    return { emus };
  });

  // 6. EUROPEAN SNOWY COBBLESTONE STREET (Oslo / Classic Town)
  addWorld('oslo_street', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0F172A', '#1E3A5F', '#334155', null, true) }));
    bg.position.set(0, 9.0, -13);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2;
    for (const [bx, col] of [[-2.4, 0x991b1b], [2.4, 0x1e40af]]) {
      const house = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.8, 2.4), new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 }));
      house.position.set(bx, 1.9, -4.6);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.4, 4), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
      roof.rotation.y = Math.PI / 4; roof.position.set(bx, 4.5, -4.6);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.95), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
      win.position.set(bx, 2.2, -3.38);
      g.add(house, roof, win);
    }
    // Giant Gleaming 3D Silver Paperclip Prop (toggled when needed!)
    const clipGrp = new THREE.Group();
    const silverMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
    const outerLoop = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.11, 12, 28), silverMat);
    outerLoop.scale.set(0.58, 1.55, 1);
    const innerLoop = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.09, 12, 24), silverMat);
    innerLoop.scale.set(0.55, 1.45, 1); innerLoop.position.y = -0.15;
    clipGrp.add(outerLoop, innerLoop);
    clipGrp.scale.setScalar(0.75);
    clipGrp.position.set(0, 2.72, -2.2); clipGrp.visible = false;
    g.add(bg, floor, clipGrp);
    return { clipGrp };
  });

  // 7. WAREHOUSE & SHIPPING CRATES / FORKLIFT
  addWorld('warehouse', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 }));
    wall.position.set(0, 5.2, -3.6);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 16), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 }));
    floor.rotation.x = -Math.PI / 2;
    const crateTex = makeCanvasTexture(256, 256, (c, w, h) => {
      c.fillStyle = '#B45309'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#78350F'; c.lineWidth = 18; c.strokeRect(9, 9, w - 18, h - 18);
      c.beginPath(); c.moveTo(12, 12); c.lineTo(w - 12, h - 12); c.stroke();
      c.fillStyle = '#FEFCE8'; c.fillRect(46, 88, 164, 72);
      c.fillStyle = '#111827'; c.font = '900 28px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
      c.fillText('US MAIL', w / 2, 134);
    });
    const crateMat = new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.75 });
    const heroCrate = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.55, 1.55), crateMat);
    heroCrate.position.set(-0.95, 0.78, -1.65);
    const bgCrate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), crateMat);
    bgCrate.position.set(1.85, 0.75, -2.4);
    g.add(wall, floor, heroCrate, bgCrate);
    return { heroCrate };
  });

  // 8. SUNLIT TUSCAN PIAZZA & 3D MARBLE LEANING TOWER OF PISA!
  addWorld('pisa_piazza', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#1D4ED8', '#F97316', '#FEF08A', 'rgba(253,224,71,0.45)') }));
    bg.position.set(0, 9.5, -14);
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.9 }));
    lawn.rotation.x = -Math.PI / 2;
    // Detailed Multi-Tiered 3D White Marble Leaning Tower of Pisa!
    const towerPivot = new THREE.Group();
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38, metalness: 0.12 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45 });
    for (let tier = 0; tier < 6; tier++) {
      const r = 0.72 - tier * 0.025;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.78, 18), marbleMat);
      cyl.position.y = 0.42 + tier * 0.80;
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.08, r + 0.08, 0.12, 18), trimMat);
      ring.position.y = 0.82 + tier * 0.80;
      towerPivot.add(cyl, ring);
    }
    const bellTop = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.75, 16), marbleMat);
    bellTop.position.y = 5.25;
    towerPivot.add(bellTop);
    towerPivot.scale.setScalar(0.76);
    towerPivot.position.set(0, 0.02, -4.6);
    g.add(bg, lawn, towerPivot);
    return { towerPivot };
  });

  // 9. GEOLOGICAL SOIL CROSS-SECTION (Sinking Clay Cutaway!)
  addWorld('soil_cutaway', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(38, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#7DD3FC', '#BAE6FD') }));
    bg.position.set(0, 9.0, -12);
    const grassStrip = new THREE.Mesh(new THREE.BoxGeometry(10, 0.45, 2.2), new THREE.MeshStandardMaterial({ color: 0x16a34a }));
    grassStrip.position.set(0, 2.35, -2.5);
    const rockLeft = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.4, 2.1), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    rockLeft.position.set(-2.5, 0.95, -2.5);
    const softClay = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.4, 2.1), new THREE.MeshStandardMaterial({ color: 0x475569 }));
    softClay.position.set(2.5, 0.95, -2.5);
    const foundation = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 1.6), new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }));
    foundation.position.set(0, 3.05, -2.35);
    g.add(bg, grassStrip, rockLeft, softClay, foundation);
    return { foundation };
  });

  // 10. MISSION CONTROL / ENGINEERING DESK (With Emergency Red Button!)
  addWorld('mission_control', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75 }));
    floor.rotation.x = -Math.PI / 2;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.24, 1.55), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }));
    desk.position.set(0, 0.62, 0.85);
    const btnBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.30, 0.85), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
    btnBase.position.set(0.68, 1.38, 0.85);
    const btnCap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.28, 20), new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.9 }));
    btnCap.position.set(0.68, 1.62, 0.85);
    g.add(wall, floor, desk, btnBase, btnCap);
    return { btnCap };
  });

  // 11. ENGINEERING LAB / CHALKBOARD STUDIO (Animated Red Circle Board!)
  addWorld('lab_chalkboard', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.75 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 }));
    floor.rotation.x = -Math.PI / 2;
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 2.30), new THREE.MeshBasicMaterial({ map: dynTex }));
    board.position.set(0, 4.68, -3.35);
    g.add(wall, floor, board);
    return { board };
  });

  // 12. PARLIAMENT / COURTROOM HALL
  addWorld('parliament_hall', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.68 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 }));
    floor.rotation.x = -Math.PI / 2;
    const pilMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.5 });
    for (const px of [-2.4, 2.4]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.40, 7.2, 14), pilMat);
      pil.position.set(px, 3.6, -3.1); g.add(pil);
    }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.24, 1.4), new THREE.MeshStandardMaterial({ color: 0x2d160a, roughness: 0.5 }));
    bench.position.set(0, 0.62, 0.85);
    g.add(wall, floor, bench);
    return {};
  });

  // 13. HIGHWAY ROADSIDE / RUNWAY
  addWorld('roadside', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#7DD3FC', '#FEF3C7') }));
    bg.position.set(0, 9.5, -14);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(42, 24), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.9 }));
    grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02;
    const road = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 24), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 }));
    road.rotation.x = -Math.PI / 2;
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 22), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    stripe.rotation.x = -Math.PI / 2; stripe.position.y = 0.02;
    g.add(bg, grass, road, stripe);
    return {};
  });

  // 14. MARBLE BANK / HQ HALL
  addWorld('marble_hq', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.5 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 }));
    floor.rotation.x = -Math.PI / 2;
    for (const px of [-2.4, 2.4]) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 7.2, 14), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }));
      pil.position.set(px, 3.6, -3.1); g.add(pil);
    }
    g.add(wall, floor);
    return {};
  });

  // 15. OPEN OCEAN SHIP / NAVY / ICEBERG (Titanic, Pepsi Navy, Unsinkable Sam, Ducks, Sealand)
  addWorld('ocean_ship', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), new THREE.MeshBasicMaterial({ map: getSkyTex('#020617', '#0F172A', '#1E3A5F', null, true) }));
    bg.position.set(0, 9.5, -15);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.3, metalness: 0.2 }));
    sea.rotation.x = -Math.PI / 2;
    const ship = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.05, 1.35), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }));
    hull.position.y = 0.55;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.55, 1.05), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 }));
    deck.position.y = 1.32;
    ship.add(hull, deck);
    for (const sx of [-0.75, 0, 0.75]) {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 1.15, 12), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
      stack.position.set(sx, 2.1, 0);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.25, 12), new THREE.MeshStandardMaterial({ color: 0x111827 }));
      band.position.set(sx, 2.55, 0);
      ship.add(stack, band);
    }
    ship.position.set(-0.35, 0, -4.4);
    const iceberg = new THREE.Mesh(new THREE.ConeGeometry(1.45, 2.6, 5), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.25 }));
    iceberg.position.set(2.25, 1.1, -5.2); iceberg.visible = false;
    g.add(bg, sea, ship, iceberg);
    return { ship, iceberg };
  });

  // 16. RAILWAY PLATFORM & 3D TRAIN (Yamaguchi, Secret NYC Train, Sweden Switch)
  addWorld('train_station', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#1D4ED8', '#60A5FA', '#FDE68A', 'rgba(254,240,138,0.4)') }));
    bg.position.set(0, 9.5, -14);
    const plat = new THREE.Mesh(new THREE.PlaneGeometry(36, 22), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 }));
    plat.rotation.x = -Math.PI / 2;
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.28), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
    stripe.rotation.x = -Math.PI / 2; stripe.position.set(0, 0.02, -1.8);
    const train = new THREE.Group();
    const loco = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.85, 1.45), new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.4, metalness: 0.35 }));
    loco.position.y = 1.05;
    const band = new THREE.Mesh(new THREE.BoxGeometry(4.64, 0.32, 1.48), new THREE.MeshStandardMaterial({ color: 0xfacc15 }));
    band.position.y = 1.15;
    const headLight = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    headLight.position.set(2.35, 1.2, 0);
    train.add(loco, band, headLight);
    train.position.set(-0.5, 0, -4.1);
    g.add(bg, plat, stripe, train);
    return { train };
  });

  // 17. SCIENCE / CHEMISTRY LAB (Post-It, Penicillin, Microwave, Super Glue, WD-40, Play-Doh)
  addWorld('chemistry_lab', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.6 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    const bench = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.24, 1.55), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 }));
    bench.position.set(0, 0.62, 0.85);
    const flask1 = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.68, 14), new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.45, roughness: 0.2 }));
    flask1.position.set(-1.35, 1.58, 0.82);
    const flask2 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.60, 14), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.2 }));
    flask2.position.set(1.38, 1.54, 0.82);
    const stickyCube = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.5 }));
    stickyCube.position.set(0, 1.53, 0.82); stickyCube.visible = false;
    g.add(wall, floor, bench, flask1, flask2, stickyCube);
    return { flask1, flask2, stickyCube };
  });

  // 18. SUNNY SMALL TOWN MAIN STREET + 3D MAYOR DOG (Duke the Dog, Pet Rock, Popsicle)
  addWorld('small_town', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#7DD3FC', '#FEF3C7', 'rgba(253,224,71,0.45)') }));
    bg.position.set(0, 9.5, -14);
    const lawn = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.88 }));
    lawn.rotation.x = -Math.PI / 2;
    const hall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.6, 2.4), new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 }));
    hall.position.set(0, 1.8, -5.2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.5, 4), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.7 }));
    roof.rotation.y = Math.PI / 4; roof.position.set(0, 4.35, -5.2);
    const dog = new THREE.Group();
    const fur = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
    const dBody = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 12), fur); dBody.scale.set(1.35, 0.9, 0.9); dBody.position.y = 0.72;
    const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), fur); dHead.position.set(0.55, 1.15, 0);
    const dNose = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), new THREE.MeshStandardMaterial({ color: 0x111827 })); dNose.position.set(0.84, 1.12, 0);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.36), new THREE.MeshStandardMaterial({ color: 0xdc2626 })); tie.position.set(0.42, 0.86, 0);
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.45, 8), fur); tail.position.set(-0.62, 0.95, 0); tail.rotation.z = 0.65;
    for (const [lx, lz] of [[-0.28, 0.18], [-0.28, -0.18], [0.28, 0.18], [0.28, -0.18]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8), fur); leg.position.set(lx, 0.28, lz); dog.add(leg);
    }
    dog.add(dBody, dHead, dNose, tie, tail);
    dog.position.set(0, 0, -2.35); dog.visible = false;
    g.add(bg, lawn, hall, roof, dog);
    return { dog, tail };
  });

  // 19. VINTAGE MAINFRAME COMPUTER ROOM + 3D MOTH (1947 Bug, Google Typo, Coffee Webcam, Petrov)
  addWorld('vintage_computer', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 }));
    floor.rotation.x = -Math.PI / 2;
    const reels = [];
    for (const rx of [-1.85, 1.85]) {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4.4, 1.1), new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5, roughness: 0.4 }));
      rack.position.set(rx, 2.2, -2.7);
      const reel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 10, 20), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.6 }));
      reel.position.set(rx, 3.2, -2.1);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
      led.position.set(rx, 2.2, -2.12);
      g.add(rack, reel, led);
      reels.push(reel);
    }
    const moth = new THREE.Group();
    const mBody = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    mBody.rotation.z = Math.PI / 2;
    const wMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 });
    const wL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.46), wMat); wL.position.set(0, 0, 0.25);
    const wR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.46), wMat); wR.position.set(0, 0, -0.25);
    moth.add(mBody, wL, wR);
    moth.position.set(0, 3.1, -1.6); moth.visible = false;
    g.add(wall, floor, moth);
    return { reels, moth, wL, wR };
  });

  // 20. MEDIEVAL CASTLE / GREAT WALL FORTRESS (Constantinople Gate, Great Wall Sticky Rice)
  addWorld('castle_walls', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#1E1B4B', '#C2410C', '#FDE047', 'rgba(251,146,60,0.5)') }));
    bg.position.set(0, 9.5, -14);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(36, 22), new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.9 }));
    ground.rotation.x = -Math.PI / 2;
    const stone = new THREE.MeshStandardMaterial({ color: 0xa8a29e, roughness: 0.85 });
    const wallL = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.6, 1.4), stone); wallL.position.set(-2.3, 2.3, -4.4);
    const wallR = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.6, 1.4), stone); wallR.position.set(2.3, 2.3, -4.4);
    const topWall = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.8, 1.4), stone); topWall.position.set(0, 3.7, -4.4);
    const gatePivot = new THREE.Group();
    const gate = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.75, 0.22), new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.8 }));
    gate.position.set(0.71, 1.38, 0);
    gatePivot.add(gate);
    gatePivot.position.set(-0.71, 0, -4.35);
    g.add(bg, ground, wallL, wallR, topWall, gatePivot);
    return { gatePivot };
  });

  // 21. ART MUSEUM GALLERY (Mona Lisa Heist, Vintage Auctions)
  addWorld('museum_gallery', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.65 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.65, 0.16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 }));
    frame.position.set(0, 3.35, -3.35);
    const artTex = makeCanvasTexture(256, 320, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#60A5FA'); gr.addColorStop(0.55, '#65A30D'); gr.addColorStop(1, '#3F6212');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1E293B'; c.beginPath(); c.ellipse(128, 250, 74, 95, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FDE68A'; c.beginPath(); c.arc(128, 130, 44, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#111827'; c.beginPath(); c.arc(114, 122, 5, 0, Math.PI * 2); c.arc(142, 122, 5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#78350F'; c.lineWidth = 4; c.beginPath(); c.arc(128, 140, 16, 0.15, Math.PI - 0.15); c.stroke();
    });
    const painting = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.25), new THREE.MeshBasicMaterial({ map: artTex }));
    painting.position.set(0, 3.35, -3.24);
    g.add(wall, floor, frame, painting);
    return { frame, painting };
  });

  // 22. VOLCANO OCEAN ISLAND (Tambora 1816, Surtsey Island 1963)
  addWorld('volcano_island', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0F172A', '#7C2D12', '#F97316', 'rgba(249,115,22,0.55)') }));
    bg.position.set(0, 9.5, -14);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(40, 26), new THREE.MeshStandardMaterial({ color: 0x0c4a6e, roughness: 0.35 }));
    sea.rotation.x = -Math.PI / 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.4, 14), new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.9 }));
    cone.position.set(0, 1.65, -5.2);
    const lava = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    lava.position.set(0, 3.35, -5.2); lava.visible = false;
    g.add(bg, sea, cone, lava);
    return { cone, lava };
  });

  // 23. OLYMPIC STADIUM / RACE ARENA (1904 Marathon, Sports History)
  addWorld('stadium_arena', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0284C7', '#7DD3FC', '#FEF3C7', 'rgba(253,224,71,0.4)') }));
    bg.position.set(0, 9.5, -14);
    const track = new THREE.Mesh(new THREE.PlaneGeometry(36, 22), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.88 }));
    track.rotation.x = -Math.PI / 2;
    const stand = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 2.2), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 }));
    stand.position.set(0, 1.6, -5.8);
    const finishTape = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.16, 0.06), new THREE.MeshBasicMaterial({ color: 0xfefce8 }));
    finishTape.position.set(0, 1.55, -2.0);
    g.add(bg, track, stand, finishTape);
    return { finishTape };
  });

  // 24. ARCTIC / ANTARCTICA ICE SHELF + 3D ATM (Antarctica ATMs, Greenland/Iceland)
  addWorld('arctic_ice', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(42, 28), new THREE.MeshBasicMaterial({ map: getSkyTex('#0F172A', '#0284C7', '#BAE6FD', null, true) }));
    bg.position.set(0, 9.5, -14);
    const snow = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7 }));
    snow.rotation.x = -Math.PI / 2;
    const peakL = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 5), new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.4 }));
    peakL.position.set(-2.9, 1.8, -6.5);
    const peakR = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4.1, 5), new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.4 }));
    peakR.position.set(3.0, 2.0, -7.0);
    const atm = new THREE.Group();
    const atmBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.15, 0.95), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35 }));
    atmBody.position.y = 1.08;
    const atmScr = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.52), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
    atmScr.position.set(0, 1.48, 0.49);
    atm.add(atmBody, atmScr);
    atm.position.set(0, 0, -2.6); atm.visible = false;
    g.add(bg, snow, peakL, peakR, atm);
    return { atm };
  });

  // 25. RETRO KITCHEN / DINER COUNTER (Potato Chips 1853, Popsicles, Microwave, Coffee Pot)
  addWorld('kitchen_diner', (g) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.65 }));
    wall.position.set(0, 5.2, -3.5);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.24, 1.55), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 }));
    counter.position.set(0, 0.62, 0.85);
    const top = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.14, 1.65), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 }));
    top.position.set(0, 1.30, 0.85);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.55, 14), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.3 }));
    pot.position.set(1.15, 1.64, 0.85);
    g.add(wall, floor, counter, top, pot);
    return { pot };
  });

  // 26. PARTICLE ACCELERATOR / FUTURISTIC TUNNEL (LHC Baguette, Deep Cables, Cyber)
  addWorld('particle_tunnel', (g) => {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(36, 26), new THREE.MeshBasicMaterial({ map: getSkyTex('#020617', '#0F172A', '#1E3A8A') }));
    bg.position.set(0, 6.0, -14);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 20), new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }));
    floor.rotation.x = -Math.PI / 2;
    const rings = [];
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.85, 0.18, 12, 32),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x2563eb : 0x38bdf8, emissive: 0x1d4ed8, emissiveIntensity: 0.45 })
      );
      ring.position.set(0, 2.95, -2.5 - i * 2.2);
      g.add(ring);
      rings.push(ring);
    }
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 10, 16), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.7, roughness: 0.25 }));
    pipe.rotation.x = Math.PI / 2; pipe.position.set(0, 1.15, -7.8);
    g.add(bg, floor, pipe);
    return { rings };
  });

  // Shared Elevated In-World Header Sign (positioned cleanly at y=5.15 so heads NEVER overlap it!)
  const signGroup = new THREE.Group();
  scene.add(signGroup);
  const shotSigns = spec.shots.map((s) => {
    if (!s.sign) return null;
    const m = makeSignMesh(s.sign[0], s.sign[1] || '', s.sign[2] || 'gold', s.signW || 3.15, s.signH || 0.84);
    m.position.set(0, s.signY ?? 5.15, -3.10);
    m.visible = false;
    signGroup.add(m);
    return m;
  });

  // Create Cast Characters once and reuse across shots!
  const cast = {};
  for (const [id, opts] of Object.entries(spec.cast || {})) {
    const ch = createCinemaCharacter(opts, opts.height || 3.05);
    ch.visible = false;
    scene.add(ch);
    cast[id] = ch;
  }

  function render3D({ scIdx, t, p }) {
    const shot = spec.shots[Math.min(scIdx, spec.shots.length - 1)];
    const smoothP = helpers.easeInOutCubic(p);

    for (const [wName, grp] of Object.entries(worlds)) {
      grp.visible = (wName === shot.world);
    }
    shotSigns.forEach((m, i) => { if (m) m.visible = (i === scIdx); });
    for (const ch of Object.values(cast)) ch.visible = false;

    scene.background.setHex(shot.bgHex ?? 0x0f172a);
    accentLight.color.setHex(shot.accentHex ?? 0xfbbf24);
    accentLight.intensity = shot.accentInt ?? 14;
    keyLight.color.setHex(shot.keyHex ?? 0xfff5e0);

    // Camera choreography
    const shakeAmt = shot.shake ? Math.sin(t * 42) * shot.shake : 0;
    const camZ = (shot.camZ ?? 7.05) - smoothP * (shot.zoom ?? 0.40);
    const camX = (shot.camX ?? 0) + (shot.panX ?? 0) * smoothP + shakeAmt;
    camera.fov = shot.fov ?? 46;
    camera.position.set(camX, (shot.camY ?? 2.60) + shakeAmt * 0.4, camZ);
    camera.lookAt(shot.lookX ?? 0, shot.lookY ?? 2.48, shot.lookZ ?? -0.5);

    // Dynamic world prop animations!
    const ws = worldState[shot.world] || {};
    if (shot.world === 'mars_space' && ws.probe) {
      ws.mars.rotation.y = t * 0.06;
      const burn = shot.action === 'orbiter_burn';
      ws.probe.position.set(-0.55 + smoothP * 1.10, burn ? 3.25 - smoothP * 1.55 : 3.05 + Math.sin(t * 2) * 0.12, -3.9);
      ws.probe.rotation.set(burn ? t * 4.5 : 0.15, -0.35 + smoothP * 0.4, burn ? t * 3.5 : 0.15);
      ws.flame.visible = burn && p > 0.28;
      if (ws.flame.visible) ws.flame.scale.setScalar(0.85 + Math.sin(t * 24) * 0.25);
    }
    if (shot.world === 'launchpad' && ws.rocket) {
      const lift = shot.action === 'rocket_launch' || shot.action === 'rocket_veer';
      ws.exhaust.visible = lift;
      ws.rocket.scale.setScalar(0.72);
      if (shot.action === 'rocket_launch') {
        ws.rocket.position.set(0.25, 0.2 + smoothP * 1.9, -4.4);
        ws.rocket.rotation.z = 0;
      } else if (shot.action === 'rocket_veer') {
        ws.rocket.position.set(0.05 + smoothP * 0.95, 0.8 + smoothP * 1.35, -4.4);
        ws.rocket.rotation.z = -0.52 * smoothP;
      } else {
        ws.rocket.position.set(0.25, 0, -4.4);
        ws.rocket.rotation.z = 0;
      }
    }
    if (shot.world === 'bayou_lake' && ws.rig) {
      const spin = shot.action === 'whirlpool';
      ws.vortex.visible = spin;
      ws.vortex.rotation.y = t * 4.8;
      if (spin) {
        ws.rig.position.set(0, -smoothP * 1.45, -3.4);
        ws.rig.rotation.z = smoothP * 0.48;
      } else {
        ws.rig.position.set(0, 0, -3.5);
        ws.rig.rotation.z = 0;
      }
    }
    if (shot.world === 'salt_mine' && ws.waterfall) {
      ws.waterfall.scale.x = 0.85 + Math.sin(t * 22) * 0.20;
    }
    if (shot.world === 'outback_desert' && ws.emus) {
      ws.emus.forEach((em, idx) => {
        const dir = shot.action === 'emu_chase' ? 1 : -1;
        em.position.x = -2.0 + idx * 1.3 + Math.sin(t * 3.2 + idx * 1.5) * 0.85 * dir;
        em.position.y = Math.abs(Math.sin(t * 9.5 + idx)) * 0.28;
      });
    }
    if (shot.world === 'oslo_street' && ws.clipGrp) {
      ws.clipGrp.visible = (shot.action === 'paperclip_spin');
      ws.clipGrp.rotation.y = t * 1.8;
    }
    if (shot.world === 'pisa_piazza' && ws.towerPivot) {
      const tiltTarget = shot.action === 'tower_straight' ? 0 : (shot.action === 'tower_tilting' ? -0.18 * smoothP : -0.18);
      ws.towerPivot.rotation.z = tiltTarget;
    }
    if (shot.world === 'soil_cutaway' && ws.foundation) {
      ws.foundation.rotation.z = -0.22 * smoothP;
      ws.foundation.position.y = 3.05 - 0.35 * smoothP;
    }
    if (shot.world === 'warehouse' && ws.heroCrate) {
      ws.heroCrate.position.x = shot.action === 'crate_roll' ? -1.4 + smoothP * 2.8 : -0.95;
    }
    if (shot.world === 'mission_control' && ws.btnCap) {
      ws.btnCap.position.y = (shot.action === 'button_slam' && p > 0.5) ? 1.50 : 1.62;
    }
    if (shot.world === 'lab_chalkboard' && shot.board) {
      drawDynamicBoard(shot.board, p);
    }
    if (shot.world === 'ocean_ship' && ws.ship) {
      ws.iceberg.visible = (shot.action === 'iceberg_hit' || shot.action === 'ship_tilt');
      ws.ship.position.y = Math.sin(t * 2.2) * 0.12 - (shot.action === 'ship_tilt' ? smoothP * 0.55 : 0);
      ws.ship.position.x = shot.action === 'ship_sail' ? -1.4 + smoothP * 2.4 : -0.35;
      ws.ship.rotation.z = shot.action === 'ship_tilt' ? -0.28 * smoothP : Math.sin(t * 1.6) * 0.04;
    }
    if (shot.world === 'train_station' && ws.train) {
      ws.train.position.x = shot.action === 'train_arrive' ? -4.5 + smoothP * 4.2 : (shot.action === 'train_depart' ? -0.3 + smoothP * 4.5 : -0.35);
    }
    if (shot.world === 'chemistry_lab' && ws.stickyCube) {
      ws.stickyCube.visible = (shot.action === 'sticky_note');
      ws.stickyCube.rotation.y = t * 1.4;
      ws.flask1.scale.y = 1 + Math.sin(t * 8) * 0.06;
      ws.flask2.scale.y = 1 + Math.cos(t * 7) * 0.06;
    }
    if (shot.world === 'small_town' && ws.dog) {
      ws.dog.visible = (shot.action === 'dog_mayor');
      ws.tail.rotation.z = 0.65 + Math.sin(t * 14) * 0.35;
      ws.dog.position.y = Math.abs(Math.sin(t * 4.5)) * 0.10;
    }
    if (shot.world === 'vintage_computer' && ws.reels) {
      ws.reels.forEach((r, idx) => { r.rotation.z = t * (idx === 0 ? 3.2 : -2.6); });
      ws.moth.visible = (shot.action === 'moth_flutter');
      ws.moth.position.y = 2.95 + Math.sin(t * 6.5) * 0.25;
      ws.moth.position.x = Math.sin(t * 2.4) * 0.65;
      ws.wL.rotation.x = Math.sin(t * 28) * 0.65;
      ws.wR.rotation.x = -Math.sin(t * 28) * 0.65;
    }
    if (shot.world === 'castle_walls' && ws.gatePivot) {
      ws.gatePivot.rotation.y = shot.action === 'gate_ajar' ? -0.78 * smoothP : 0;
    }
    if (shot.world === 'museum_gallery' && ws.painting) {
      ws.painting.visible = (shot.action !== 'painting_gone');
    }
    if (shot.world === 'volcano_island' && ws.lava) {
      const er = shot.action === 'volcano_erupt';
      ws.lava.visible = er;
      if (er) ws.lava.scale.setScalar(0.85 + Math.sin(t * 16) * 0.32);
    }
    if (shot.world === 'arctic_ice' && ws.atm) {
      ws.atm.visible = (shot.action === 'atm_glow');
    }
    if (shot.world === 'particle_tunnel' && ws.rings) {
      ws.rings.forEach((r, idx) => { r.rotation.z = t * (idx % 2 === 0 ? 1.5 : -1.5); });
    }

    // Animate Actors for this shot!
    for (const act of (shot.actors || [])) {
      const ch = cast[act.id];
      if (!ch) continue;
      ch.visible = true;
      const x = (act.x ?? 0) + (act.moveX ?? 0) * smoothP;
      const y = act.y ?? (act.behindDesk ? 0.94 : 0);
      const z = act.z ?? 0.55;
      ch.position.set(x, y, z);

      const dyn = {};
      if (act.slamButton) dyn.pressAmount = helpers.clamp((p - 0.15) / 0.45, 0, 1);
      if (act.walk) { dyn.walkAmp = 0.80; dyn.walkPhase = t * 7.8; }
      const late = p > 0.45;
      const emotion = (late && act.emotionLate) ? act.emotionLate : (act.emotion || 'deadpan');
      ch.animate(t, {
        ...act.pose,
        ...dyn,
        inBoat: !!act.behindDesk,
        emotion,
        turn: act.turn ?? 0,
        sweat: act.sweat ?? (late && !!act.sweatLate),
      });
    }

    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function renderOverlay({ ctx: c, scIdx, t, p, helpers: H }) {
    const shot = spec.shots[Math.min(scIdx, spec.shots.length - 1)];
    const { fx } = H;
    if (shot.fx === 'rain') fx.drawRain(c, t, 36, -120);
    else if (shot.fx === 'godrays') fx.drawGodRays(c, 540, 60, 'rgba(254, 243, 199, 0.18)', 540, 1150, 0.04, t);
    else if (shot.fx === 'alarm' && Math.sin(t * 14) > 0) fx.drawRadialBloom(c, 540, 360, 440, 'rgba(239, 68, 68, 0.36)', 'rgba(220, 38, 38, 0.12)', 0.72);
    else if (shot.fx === 'fire') fx.drawRadialBloom(c, 540, 920, 460, 'rgba(249, 115, 22, 0.36)', 'rgba(239, 68, 68, 0.14)', 0.72);
    else if (shot.fx === 'spray') fx.drawWaterSpray(c, 540, 980, t, 36);
    else if (shot.fx === 'sparks') fx.drawElectricArcs(c, 540, 1000, t, 5, '#38BDF8');
    else if (shot.fx === 'gold') fx.drawDustMotes(c, t, 16, 'rgba(254, 240, 138, 0.45)');
  }

  return { render3D, renderOverlay };
}
