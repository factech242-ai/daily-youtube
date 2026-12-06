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
    c.fillStyle = style === 'paper' ? '#334155' : '#FFFFFF';
    c.font = '900 44px "DejaVu Sans Mono",monospace';
    c.fillText(boardSpec.line1 || '', w / 2, 165);
    c.fillStyle = style === 'paper' ? '#B91C1C' : '#FCA5A5';
    c.font = '900 48px "DejaVu Sans Mono",monospace';
    c.fillText(boardSpec.line2 || '', w / 2, 245);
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
