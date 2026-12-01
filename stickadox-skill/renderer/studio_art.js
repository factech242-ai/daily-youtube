/**
 * FACTECK v9.0 — Stickadox-Level Studio Art Library
 * 14 Palette-Adaptive Grounded Environments + 48 Layered, Shaded Literal Physical Subjects.
 *
 * ZERO generic 8-widget cards. ZERO flat geometric placeholders.
 * Every environment & object dynamically adopts the active T01..T10 dark palette!
 */
(() => {
  const W = 1080, H = 1920;

  function makeRng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function hexToRgba(hex, a) {
    const h = (hex || '#38BDF8').replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((x) => x + x).join('') : h, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return `rgba(${r},${g},${b},${a})`;
  }

  // ── 14 Palette-Adaptive Full-Bleed Grounded Environments ────────────────────
  function drawEnvironment(c, env, pal, t = 0, seed = 101) {
    const floorY = 1295;
    const sky = c.createLinearGradient(0, 0, 0, floorY);
    sky.addColorStop(0, pal.bgTop);
    sky.addColorStop(0.58, pal.bgMid);
    sky.addColorStop(1, pal.bgLow);
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H);

    // Subtle atmospheric radial glow behind hero zone (palette-specific!)
    const atm = c.createRadialGradient(540, 740, 40, 540, 760, 720);
    atm.addColorStop(0, hexToRgba(pal.accent, 0.17));
    atm.addColorStop(0.55, hexToRgba(pal.secondary || pal.accent, 0.06));
    atm.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = atm;
    c.fillRect(0, 0, W, floorY + 180);

    // Floor base & specular horizon line
    const fl = c.createLinearGradient(0, floorY, 0, H);
    fl.addColorStop(0, pal.bgLow);
    fl.addColorStop(0.14, pal.floor);
    fl.addColorStop(1, '#05070B');
    c.fillStyle = fl;
    c.fillRect(0, floorY, W, H - floorY);

    if (env === 'desert_dunes') {
      const rng = makeRng(seed + 11);
      for (let i = 0; i < 38; i++) {
        c.fillStyle = `rgba(255,255,255,${(0.25 + 0.45 * Math.sin(t * 2 + i)).toFixed(2)})`;
        c.beginPath(); c.arc(rng() * W, 40 + rng() * 720, 1.3 + rng() * 1.8, 0, Math.PI * 2); c.fill();
      }
      // Layered desert sand dunes with warm moonlit rim edges
      for (const [dy, amp, ph, col] of [[1040, 85, 0.2, hexToRgba(pal.accent, 0.14)], [1145, 70, 2.1, hexToRgba(pal.accent, 0.24)], [1240, 55, 4.0, pal.bgLow]]) {
        c.fillStyle = col;
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W; x += 40) c.lineTo(x, dy + Math.sin(x * 0.005 + ph) * amp);
        c.lineTo(W, H); c.closePath(); c.fill();
      }
    } else if (env === 'foundry_furnace') {
      // Steel industrial beams + glowing molten furnace chamber in back
      const fg = c.createRadialGradient(540, 960, 30, 540, 960, 520);
      fg.addColorStop(0, hexToRgba(pal.accent, 0.36));
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fg; c.fillRect(0, 420, W, 920);
      c.fillStyle = 'rgba(0,0,0,0.34)';
      for (const bx of [65, 945]) c.fillRect(bx, 0, 70, floorY);
      c.strokeStyle = hexToRgba(pal.accent, 0.22); c.lineWidth = 4;
      for (let y = 180; y < floorY; y += 160) {
        c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
      }
    } else if (env === 'cleanroom_fab') {
      // Overhead HEPA light panels + cleanroom perspective wall tiles + glossy reflective floor!
      for (const lx of [220, 540, 860]) {
        const lg = c.createLinearGradient(lx, 120, lx, 820);
        lg.addColorStop(0, hexToRgba(pal.accent, 0.26));
        lg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = lg;
        c.beginPath(); c.moveTo(lx - 75, 0); c.lineTo(lx + 75, 0); c.lineTo(lx + 190, floorY); c.lineTo(lx - 190, floorY); c.closePath(); c.fill();
      }
      c.strokeStyle = hexToRgba(pal.accent, 0.12); c.lineWidth = 2;
      for (let x = 90; x < W; x += 180) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, floorY); c.stroke(); }
      for (let y = 240; y < floorY; y += 180) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    } else if (env === 'datacenter_aisle') {
      // Receding silhouetted server racks with subtle glowing palette LEDs
      for (let i = 0; i < 6; i++) {
        const rx = 68 + i * 164;
        c.fillStyle = 'rgba(0,0,0,0.32)';
        c.fillRect(rx, 290, 124, floorY - 290);
        c.strokeStyle = hexToRgba(pal.accent, 0.16); c.lineWidth = 2;
        c.strokeRect(rx, 290, 124, floorY - 290);
        for (let ry = 340; ry < floorY - 40; ry += 62) {
          c.fillStyle = ((i + ry) % 3 === 0) ? hexToRgba(pal.accent, 0.45) : 'rgba(255,255,255,0.12)';
          c.fillRect(rx + 18, ry, 12, 8);
          c.fillRect(rx + 40, ry + 2, 64, 4);
        }
      }
    } else if (env === 'space_orbit') {
      const rng = makeRng(seed + 77);
      for (let i = 0; i < 54; i++) {
        c.fillStyle = `rgba(255,255,255,${(0.28 + 0.55 * Math.sin(t * 2.4 + i)).toFixed(2)})`;
        c.beginPath(); c.arc(rng() * W, 30 + rng() * 1160, 1.2 + rng() * 2.1, 0, Math.PI * 2); c.fill();
      }
      // Glowing curved Earth atmospheric horizon
      const eg = c.createRadialGradient(540, 2320, 920, 540, 2320, 1340);
      eg.addColorStop(0, pal.bgMid);
      eg.addColorStop(0.84, hexToRgba(pal.accent, 0.42));
      eg.addColorStop(0.95, hexToRgba(pal.accent2, 0.18));
      eg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = eg;
      c.beginPath(); c.arc(540, 2320, 1340, 0, Math.PI * 2); c.fill();
    } else if (env === 'ocean_abyss') {
      // Sunlit ocean surface volumetric rays piercing deep dark water + seabed silhouette
      for (let i = 0; i < 4; i++) {
        const bx = 180 + i * 240;
        const rg = c.createLinearGradient(bx, 0, bx + 110, floorY);
        rg.addColorStop(0, hexToRgba(pal.accent, 0.24));
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = rg;
        c.beginPath(); c.moveTo(bx - 50, 0); c.lineTo(bx + 70, 0); c.lineTo(bx + 210, floorY); c.lineTo(bx + 20, floorY); c.closePath(); c.fill();
      }
      // Rising bubbles
      for (let i = 0; i < 16; i++) {
        const bx = 80 + ((i * 137) % 920);
        const by = floorY - ((t * 65 + i * 92) % (floorY - 140));
        c.strokeStyle = hexToRgba(pal.accent2, 0.36); c.lineWidth = 2;
        c.beginPath(); c.arc(bx, by, 4 + (i % 4) * 3, 0, Math.PI * 2); c.stroke();
      }
    } else if (env === 'keynote_stage') {
      // Dramatic overhead volumetric spotlight cone & floor pool!
      const cone = c.createLinearGradient(540, 0, 540, floorY + 80);
      cone.addColorStop(0, hexToRgba(pal.accent, 0.34));
      cone.addColorStop(0.65, hexToRgba(pal.accent, 0.11));
      cone.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = cone;
      c.beginPath(); c.moveTo(395, 0); c.lineTo(685, 0); c.lineTo(990, floorY + 60); c.lineTo(90, floorY + 60); c.closePath(); c.fill();
      const pool = c.createRadialGradient(540, floorY + 12, 20, 540, floorY + 12, 420);
      pool.addColorStop(0, hexToRgba(pal.accent, 0.32));
      pool.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = pool;
      c.beginPath(); c.ellipse(540, floorY + 14, 430, 58, 0, 0, Math.PI * 2); c.fill();
    } else if (env === 'garage_workshop' || env === 'laboratory_bench') {
      // Pegboard / tiled laboratory wall + warm overhead pendant lamp cone + grounded workbench ledge
      c.strokeStyle = hexToRgba(pal.accent2, 0.06); c.lineWidth = 2;
      for (let y = 180; y < floorY; y += 72) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      c.strokeStyle = '#475569'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(540, 0); c.lineTo(540, 290); c.stroke();
      c.fillStyle = pal.bgMid; c.strokeStyle = pal.accent; c.lineWidth = 3.5;
      c.beginPath(); c.arc(540, 326, 76, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
      const lamp = c.createLinearGradient(540, 326, 540, floorY);
      lamp.addColorStop(0, hexToRgba(pal.accent, 0.25));
      lamp.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = lamp;
      c.beginPath(); c.moveTo(470, 326); c.lineTo(610, 326); c.lineTo(960, floorY); c.lineTo(120, floorY); c.closePath(); c.fill();
    } else if (env === 'street_storefront' || env === 'city_skyline') {
      const bldgs = [[0, 145, 340], [130, 125, 460], [240, 140, 290], [365, 155, 510], [505, 120, 360], [610, 150, 530], [745, 130, 390], [865, 140, 440], [990, 110, 310]];
      for (let i = 0; i < bldgs.length; i++) {
        const [bx, bw, bh] = bldgs[i];
        c.fillStyle = 'rgba(0,0,0,0.34)';
        c.fillRect(bx, floorY - bh, bw, bh);
        c.strokeStyle = hexToRgba(pal.accent, 0.12); c.lineWidth = 2;
        c.strokeRect(bx, floorY - bh, bw, bh);
        for (let wy = floorY - bh + 28; wy < floorY - 36; wy += 36) {
          for (let wx = bx + 18; wx < bx + bw - 22; wx += 28) {
            if ((wx * 3 + wy * 5 + i * 7) % 5 === 0) {
              c.fillStyle = hexToRgba(pal.accent, 0.28);
              c.fillRect(wx, wy, 12, 16);
            }
          }
        }
      }
    } else if (env === 'airport_runway') {
      // Perspective glowing runway lights receding into horizon
      c.strokeStyle = hexToRgba(pal.accent, 0.35); c.lineWidth = 4;
      c.beginPath(); c.moveTo(540, 860); c.lineTo(90, H); c.moveTo(540, 860); c.lineTo(990, H); c.stroke();
      for (let i = 0; i < 8; i++) {
        const f = i / 7;
        const ry = 900 + f * 620;
        const lx = 540 - 40 - f * 410, rx = 540 + 40 + f * 410;
        c.fillStyle = pal.accent;
        c.beginPath(); c.arc(lx, ry, 4 + f * 7, 0, Math.PI * 2); c.arc(rx, ry, 4 + f * 7, 0, Math.PI * 2); c.fill();
      }
    } else {
      // neural_cosmos / studio_cabin — soft atmospheric bokeh depth + architectural framing
      const rng = makeRng(seed + 303);
      for (let i = 0; i < 14; i++) {
        const bx = rng() * W, by = 180 + rng() * 1020, br = 40 + rng() * 110;
        const bg = c.createRadialGradient(bx, by, 4, bx, by, br);
        bg.addColorStop(0, hexToRgba(i % 2 === 0 ? pal.accent : pal.secondary || pal.accent2, 0.14));
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = bg; c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill();
      }
    }

    // Crisp specular floor horizon sheen
    c.fillStyle = hexToRgba(pal.accent, 0.42);
    c.fillRect(0, floorY, W, 3);
    const sheen = c.createLinearGradient(0, floorY, 0, floorY + 140);
    sheen.addColorStop(0, hexToRgba(pal.accent, 0.16));
    sheen.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = sheen;
    c.fillRect(0, floorY, W, 140);

    // 10 Subtle drifting ambient dust motes (bitrate-safe)
    for (let i = 0; i < 10; i++) {
      const px = 80 + ((i * 197 + 60) % 920) + Math.sin(t + i) * 14;
      const py = 160 + ((1140 - ((t * (16 + (i % 4) * 6) + i * 117) % 1080)));
      c.fillStyle = hexToRgba(pal.accent2, 0.30);
      c.beginPath(); c.arc(px, py, 2.5 + (i % 3), 0, Math.PI * 2); c.fill();
    }
  }

  // ── Layered, Shaded Literal Physical Subjects Library ───────────────────────
  function drawSubject(c, kind, cx, cy, scale, pal, t = 0, p = 0.5, opts = {}) {
    const enter = 1 - Math.pow(1 - Math.max(0, Math.min(1, (opts.sceneT ?? 0.5) / 0.30)), 3);
    const slideY = (1 - enter) * 28;
    const sc = scale * (0.93 + enter * 0.07);

    c.save();
    c.globalAlpha = Math.min(1, enter * 1.4);
    c.translate(cx, cy + slideY);
    c.scale(sc, sc);

    // Subtle luminous backdrop halo behind hero physical object
    const halo = c.createRadialGradient(0, 0, 20, 0, 0, 260);
    halo.addColorStop(0, hexToRgba(pal.accent, 0.26));
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = halo;
    c.beginPath(); c.arc(0, 0, 260, 0, Math.PI * 2); c.fill();

    // Helper: Metallic 3D rounded box
    const draw3DDevice = (w, h, r, topCol, botCol, borderCol) => {
      c.fillStyle = 'rgba(0,0,0,0.48)';
      c.beginPath(); c.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, r); c.fill();
      const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
      g.addColorStop(0, topCol); g.addColorStop(1, botCol);
      c.fillStyle = g; c.strokeStyle = borderCol; c.lineWidth = 5;
      c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, r); c.fill(); c.stroke();
    };

    if (kind === 'quartz_sand_dune') {
      // Shaded quartz sand mound + glistening faceted SiO2 crystal prism rising out of it!
      const dg = c.createLinearGradient(-220, 40, 220, 175);
      dg.addColorStop(0, '#D97706'); dg.addColorStop(0.5, '#F5B942'); dg.addColorStop(1, '#78350F');
      c.fillStyle = dg;
      c.beginPath(); c.moveTo(-250, 165); c.quadraticCurveTo(0, -15, 250, 165); c.closePath(); c.fill();
      // Faceted glowing quartz crystal prism
      const cg = c.createLinearGradient(-55, -180, 55, 70);
      cg.addColorStop(0, '#FFFFFF'); cg.addColorStop(0.45, pal.accent); cg.addColorStop(1, '#1E293B');
      c.fillStyle = cg; c.strokeStyle = '#FFFFFF'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, -195); c.lineTo(68, -95); c.lineTo(52, 85); c.lineTo(-52, 85); c.lineTo(-68, -95); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.moveTo(0, -195); c.lineTo(0, 85); c.stroke();
    } else if (kind === 'molten_furnace_crucible') {
      // Industrial smelting crucible pouring glowing white-hot molten silicon!
      draw3DDevice(280, 220, 32, '#334155', '#0F172A', pal.accent);
      const mg = c.createRadialGradient(0, -90, 10, 0, -80, 145);
      mg.addColorStop(0, '#FFFFFF'); mg.addColorStop(0.35, '#FDE047'); mg.addColorStop(0.75, '#F97316'); mg.addColorStop(1, 'rgba(239,68,68,0)');
      c.fillStyle = mg; c.beginPath(); c.ellipse(0, -95, 130, 55, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FDE047'; c.beginPath(); c.ellipse(0, -98, 102, 26, 0, 0, Math.PI * 2); c.fill();
      // Rising heat sparks
      for (let i = 0; i < 8; i++) {
        const sy = -110 - ((t * 140 + i * 32) % 120);
        c.fillStyle = i % 2 === 0 ? '#FEF08A' : '#F97316';
        c.beginPath(); c.arc((i - 3.5) * 28, sy, 5, 0, Math.PI * 2); c.fill();
      }
    } else if (kind === 'silicon_wafer_mirror' || kind === 'silicon_ingot') {
      // Shimmering iridescent silicon wafer disc etched with micro-die grid + specular gleam!
      const wg = c.createLinearGradient(-175, -175, 175, 175);
      wg.addColorStop(0, '#1E293B'); wg.addColorStop(0.35, pal.accent); wg.addColorStop(0.52, '#FFFFFF'); wg.addColorStop(0.75, '#334155'); wg.addColorStop(1, '#0F172A');
      c.fillStyle = wg; c.strokeStyle = '#F8FAFC'; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 175, 0, Math.PI * 2); c.fill(); c.stroke();
      c.save(); c.beginPath(); c.arc(0, 0, 168, 0, Math.PI * 2); c.clip();
      c.strokeStyle = 'rgba(15,23,42,0.45)'; c.lineWidth = 2.5;
      for (let g = -150; g <= 150; g += 38) {
        c.beginPath(); c.moveTo(g, -175); c.lineTo(g, 175); c.moveTo(-175, g); c.lineTo(175, g); c.stroke();
      }
      // Animated scanning specular reflection sweep
      const sx = -240 + ((t * 210) % 480);
      c.fillStyle = 'rgba(255,255,255,0.22)';
      c.beginPath(); c.moveTo(sx, -180); c.lineTo(sx + 56, -180); c.lineTo(sx - 20, 180); c.lineTo(sx - 76, 180); c.closePath(); c.fill();
      c.restore();
    } else if (kind === 'euv_laser_machine' || kind === 'asml_euv_tin_droplet_machine') {
      // Precision EUV lithography lens column firing an intense purple-cyan laser onto a silicon wafer!
      draw3DDevice(260, 120, 18, '#334155', '#0F172A', '#94A3B8');
      c.fillStyle = '#1E293B'; c.strokeStyle = pal.accent; c.lineWidth = 4;
      c.fillRect(-55, -205, 110, 145); c.strokeRect(-55, -205, 110, 145);
      // Focused EUV laser beam converging onto silicon wafer stage
      const beam = c.createLinearGradient(0, -60, 0, 130);
      beam.addColorStop(0, '#FFFFFF'); beam.addColorStop(0.5, pal.accent); beam.addColorStop(1, '#A855F7');
      c.fillStyle = beam;
      c.beginPath(); c.moveTo(-34, -60); c.lineTo(34, -60); c.lineTo(8, 130); c.lineTo(-8, 130); c.closePath(); c.fill();
      // Glowing wafer stage below
      c.fillStyle = '#0F172A'; c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath(); c.ellipse(0, 135, 175, 42, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      const sp = c.createRadialGradient(0, 132, 4, 0, 132, 65);
      sp.addColorStop(0, '#FFFFFF'); sp.addColorStop(0.4, pal.accent); sp.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = sp; c.beginPath(); c.arc(0, 132, 65, 0, Math.PI * 2); c.fill();
    } else if (kind === 'microchip_die' || kind === 'transistor_gates' || kind === 'ssd_flash_memory') {
      // Macro 3D silicon processor package with gold contact pins & illuminated die circuit traces
      for (let i = -5; i <= 5; i++) {
        c.strokeStyle = '#F5B942'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(i * 26, -152); c.lineTo(i * 26, -188);
        c.moveTo(i * 26, 152); c.lineTo(i * 26, 188);
        c.moveTo(-152, i * 26); c.lineTo(-188, i * 26);
        c.moveTo(152, i * 26); c.lineTo(188, i * 26);
        c.stroke();
      }
      draw3DDevice(304, 304, 28, '#1E293B', '#090D16', pal.accent);
      draw3DDevice(166, 166, 16, pal.accent, '#0F172A', '#FFFFFF');
      // Pulsing microscopic logic gates inside die
      for (let gx = -56; gx <= 56; gx += 28) {
        for (let gy = -56; gy <= 56; gy += 28) {
          const lit = ((Math.floor(t * 7) + gx + gy) % 3) === 0;
          c.fillStyle = lit ? '#FFFFFF' : 'rgba(15,23,42,0.65)';
          c.fillRect(gx - 8, gy - 8, 16, 16);
        }
      }
    } else if (kind === 'glowing_human_brain' || kind === 'sleeping_brain_waves') {
      // Sculpted glowing anatomical brain silhouette with pulsing neural synaptic pathways!
      const bg = c.createRadialGradient(-20, -25, 20, 0, 0, 185);
      bg.addColorStop(0, pal.accent); bg.addColorStop(0.65, '#334155'); bg.addColorStop(1, '#0F172A');
      c.fillStyle = bg; c.strokeStyle = pal.accent2; c.lineWidth = 6;
      c.beginPath();
      c.arc(-72, -35, 92, Math.PI * 0.55, Math.PI * 1.9);
      c.arc(20, -78, 96, Math.PI * 1.05, Math.PI * 2.02);
      c.arc(98, -10, 82, Math.PI * 1.4, Math.PI * 0.6);
      c.quadraticCurveTo(30, 112, -55, 86);
      c.closePath();
      c.fill(); c.stroke();
      // Animated firing neural arcs across cortex
      for (let i = 0; i < 6; i++) {
        const ax = -90 + i * 36, ay = -60 + (i % 3) * 48;
        const pulse = 0.4 + 0.6 * Math.sin(t * 6 + i * 1.3);
        c.fillStyle = hexToRgba('#FFFFFF', pulse);
        c.beginPath(); c.arc(ax, ay, 8, 0, Math.PI * 2); c.fill();
        if (i > 0) {
          c.strokeStyle = hexToRgba(pal.accent, 0.72); c.lineWidth = 3.5;
          c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax - 36, -60 + ((i - 1) % 3) * 48); c.stroke();
        }
      }
    } else if (kind === 'warm_lightbulb_20w') {
      // Realistic glass incandescent bulb with glowing tungsten filament!
      const glow = c.createRadialGradient(0, -45, 10, 0, -45, 210);
      glow.addColorStop(0, 'rgba(253,224,71,0.85)'); glow.addColorStop(0.4, hexToRgba(pal.accent, 0.35)); glow.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = glow; c.beginPath(); c.arc(0, -45, 210, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(254,240,138,0.28)'; c.strokeStyle = '#FEF08A'; c.lineWidth = 6;
      c.beginPath(); c.arc(0, -52, 112, Math.PI * 0.72, Math.PI * 0.28, false);
      c.lineTo(54, 96); c.lineTo(-54, 96); c.closePath(); c.fill(); c.stroke();
      // Glowing zig-zag filament
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-24, 65); c.lineTo(-24, -45); c.lineTo(-10, -68); c.lineTo(0, -40); c.lineTo(10, -68); c.lineTo(24, -45); c.lineTo(24, 65); c.stroke();
      // Threaded metallic screw base
      c.fillStyle = '#64748B'; c.strokeStyle = '#CBD5E1'; c.lineWidth = 4;
      c.beginPath(); c.roundRect(-48, 96, 96, 68, 12); c.fill(); c.stroke();
    } else if (kind === 'overear_headphones') {
      // Sculpted studio over-ear ANC headphones with pulsing acoustic cancellation rings!
      c.strokeStyle = '#CBD5E1'; c.lineWidth = 22; c.lineCap = 'round';
      c.beginPath(); c.arc(0, 15, 158, Math.PI, 0); c.stroke();
      c.strokeStyle = pal.accent; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 15, 158, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      for (const s of [-1, 1]) {
        c.fillStyle = '#1E293B'; c.strokeStyle = pal.accent; c.lineWidth = 5;
        c.beginPath(); c.roundRect(s * 155 - 38, -28, 76, 155, 34); c.fill(); c.stroke();
        c.fillStyle = '#0F172A';
        c.beginPath(); c.roundRect(s * 124 - 16, -16, 32, 130, 16); c.fill();
      }
      // Anti-phase sound waves canceling in center
      c.strokeStyle = '#EF4444'; c.lineWidth = 6; c.beginPath();
      for (let x = -110; x <= 110; x += 8) { const y = 20 + Math.sin(x * 0.08 - t * 10) * 34; if (x === -110) c.moveTo(x, y); else c.lineTo(x, y); }
      c.stroke();
      c.strokeStyle = pal.accent; c.lineWidth = 6; c.beginPath();
      for (let x = -110; x <= 110; x += 8) { const y = 20 - Math.sin(x * 0.08 - t * 10) * 34; if (x === -110) c.moveTo(x, y); else c.lineTo(x, y); }
      c.stroke();
    } else if (kind === 'canceling_waves_pair' || kind === 'shazam_audio_peaks' || kind === 'bluetooth_hop_antennas') {
      // Clean full-bleed acoustic / frequency waves with glowing interference nodes (NO box!)
      for (let k = 0; k < 3; k++) {
        c.strokeStyle = k === 0 ? '#EF4444' : k === 1 ? pal.accent : '#10B981';
        c.lineWidth = k === 2 ? 7 : 6;
        c.beginPath();
        for (let x = -280; x <= 280; x += 10) {
          const amp = k === 2 ? 8 : 54;
          const sign = k === 1 ? -1 : 1;
          const y = (k - 1) * 90 + sign * Math.sin(x * 0.032 - t * 10) * amp;
          if (x === -280) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
    } else if (kind === 'sleek_smartphone' || kind === 'face_id_dot_projector' || kind === 'touchscreen_finger_grid' || kind === 'whatsapp_chat_bubbles') {
      // Glossy edge-to-edge titanium smartphone with glowing OLED display
      draw3DDevice(236, 430, 38, '#1E293B', '#090D16', '#94A3B8');
      c.fillStyle = '#070B14';
      c.beginPath(); c.roundRect(-102, -198, 204, 396, 26); c.fill();
      c.fillStyle = '#020617'; c.beginPath(); c.roundRect(-36, -184, 72, 18, 9); c.fill();
      if (kind === 'face_id_dot_projector') {
        // 30,000 IR infrared dot mesh projected onto a 3D face grid!
        for (let r = -4; r <= 4; r++) {
          for (let col = -3; col <= 3; col++) {
            const dist = Math.hypot(col * 22, r * 24);
            if (dist < 88) {
              c.fillStyle = pal.accent;
              c.beginPath(); c.arc(col * 22, r * 24 + 10, 3.8, 0, Math.PI * 2); c.fill();
            }
          }
        }
      } else if (kind === 'touchscreen_finger_grid') {
        c.strokeStyle = hexToRgba(pal.accent, 0.35); c.lineWidth = 2;
        for (let x = -80; x <= 80; x += 26) { c.beginPath(); c.moveTo(x, -150); c.lineTo(x, 160); c.stroke(); }
        for (let y = -130; y <= 140; y += 26) { c.beginPath(); c.moveTo(-88, y); c.lineTo(88, y); c.stroke(); }
        const rad = 20 + ((t * 55) % 52);
        c.strokeStyle = pal.accent; c.lineWidth = 5;
        c.beginPath(); c.arc(12, 10, rad, 0, Math.PI * 2); c.stroke();
      } else {
        // Glowing animated chat/app bars inside display
        for (let i = 0; i < 4; i++) {
          const isL = i % 2 === 0;
          c.fillStyle = isL ? pal.accent : '#1E293B';
          c.beginPath(); c.roundRect(isL ? -82 : -22, -120 + i * 74, 106, 48, 14); c.fill();
        }
      }
    } else if (kind === 'lithium_battery_cell') {
      // Translucent cutaway cylindrical/prismatic lithium-ion battery with glowing ions streaming between electrodes!
      draw3DDevice(360, 220, 26, '#1E293B', '#0B111E', pal.accent);
      c.fillStyle = '#94A3B8'; c.fillRect(180, -45, 24, 90); // positive terminal nub
      // Anode (left) & Cathode (right) glowing electrode chambers
      c.fillStyle = 'rgba(56,189,248,0.22)'; c.fillRect(-162, -92, 145, 184);
      c.fillStyle = hexToRgba(pal.accent, 0.28); c.fillRect(18, -92, 145, 184);
      c.strokeStyle = '#FFFFFF'; c.lineWidth = 4; c.setLineDash([12, 8]);
      c.beginPath(); c.moveTo(0, -94); c.lineTo(0, 94); c.stroke(); c.setLineDash([]);
      // Animated Li+ ions shuttling across separator!
      for (let i = 0; i < 9; i++) {
        const ix = -130 + ((t * 190 + i * 52) % 260);
        const iy = -64 + (i % 3) * 64;
        c.fillStyle = '#FEF08A';
        c.beginPath(); c.arc(ix, iy, 10, 0, Math.PI * 2); c.fill();
      }
    } else if (kind === 'fiber_optic_light_pipe') {
      // Glass cylindrical fiber cable with laser pulse bouncing via total internal reflection!
      c.fillStyle = '#1E293B'; c.strokeStyle = '#94A3B8'; c.lineWidth = 6;
      c.beginPath(); c.roundRect(-270, -72, 540, 144, 72); c.fill(); c.stroke();
      c.fillStyle = 'rgba(56,189,248,0.16)';
      c.beginPath(); c.roundRect(-245, -42, 490, 84, 42); c.fill();
      // Zig-zag total-internal-reflection laser beam!
      c.strokeStyle = pal.accent; c.lineWidth = 7; c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(-235, 0); c.lineTo(-150, -38); c.lineTo(-65, 38); c.lineTo(20, -38); c.lineTo(105, 38); c.lineTo(190, -38); c.lineTo(245, 0);
      c.stroke();
      const px = -230 + ((t * 420) % 460);
      c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(px, Math.sin(px * 0.04) * 32, 11, 0, Math.PI * 2); c.fill();
    } else if (kind === 'spacex_falcon_landing') {
      // Tall white Falcon 9 booster descending vertically onto glowing ocean drone ship with landing legs deployed!
      // Ocean drone ship barge
      c.fillStyle = '#1E293B'; c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-220, 155); c.lineTo(220, 155); c.lineTo(195, 195); c.lineTo(-195, 195); c.closePath(); c.fill(); c.stroke();
      const desc = (1 - Math.min(1, p / 0.78)) * 135;
      // Landing burn exhaust flame
      const fl = c.createLinearGradient(0, 115 - desc, 0, 175);
      fl.addColorStop(0, '#FFFFFF'); fl.addColorStop(0.4, '#FDE047'); fl.addColorStop(1, 'rgba(249,115,22,0)');
      c.fillStyle = fl; c.beginPath(); c.moveTo(-22, 115 - desc); c.lineTo(22, 115 - desc); c.lineTo(48, 175); c.lineTo(-48, 175); c.closePath(); c.fill();
      // Booster body + carbon grid fins + deployed landing legs
      c.fillStyle = '#F8FAFC'; c.strokeStyle = '#334155'; c.lineWidth = 4;
      c.fillRect(-26, -195 - desc, 52, 310); c.strokeRect(-26, -195 - desc, 52, 310);
      c.fillStyle = '#0F172A'; c.fillRect(-38, -172 - desc, 14, 24); c.fillRect(24, -172 - desc, 14, 24);
      // Carbon landing legs opening smoothly
      c.strokeStyle = '#0F172A'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-26, 70 - desc); c.lineTo(-82, 148 - desc);
      c.moveTo(26, 70 - desc); c.lineTo(82, 148 - desc);
      c.stroke();
    } else if (kind === 'airplane_wing_lift') {
      // Sculpted metallic airfoil cross-section with high-speed top airflow & upward Bernoulli lift arrows!
      // Streamlines curving cleanly over cambered wing
      for (const oy of [-115, -72, 82, 122]) {
        c.strokeStyle = oy < 0 ? pal.accent : '#94A3B8';
        c.lineWidth = 5; c.setLineDash([22, 14]); c.lineDashOffset = -t * (oy < 0 ? 210 : 120);
        c.beginPath();
        c.moveTo(-260, oy); c.quadraticCurveTo(0, oy + (oy < 0 ? -42 : 12), 260, oy);
        c.stroke();
      }
      c.setLineDash([]);
      // Sleek aluminum airfoil profile
      const wg = c.createLinearGradient(-180, -45, 180, 45);
      wg.addColorStop(0, '#F8FAFC'); wg.addColorStop(0.5, '#94A3B8'); wg.addColorStop(1, '#334155');
      c.fillStyle = wg; c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath();
      c.moveTo(-195, 12);
      c.bezierCurveTo(-185, -62, 20, -68, 205, 18);
      c.quadraticCurveTo(20, 38, -195, 12);
      c.closePath(); c.fill(); c.stroke();
    } else if (kind === 'qr_code_laser_scan') {
      // Crisp high-contrast QR matrix with glowing finder squares & scanning laser bar!
      draw3DDevice(290, 290, 22, '#F8FAFC', '#E2E8F0', pal.accent);
      c.fillStyle = '#0F172A';
      for (const [fx, fy] of [[-110, -110], [42, -110], [-110, 42]]) {
        c.fillRect(fx, fy, 68, 68);
        c.fillStyle = '#F8FAFC'; c.fillRect(fx + 12, fy + 12, 44, 44);
        c.fillStyle = '#0F172A'; c.fillRect(fx + 22, fy + 22, 24, 24);
      }
      for (let i = 0; i < 18; i++) {
        const bx = -24 + ((i * 29) % 130), by = -24 + ((i * 47) % 130);
        c.fillRect(bx, by, 18, 18);
      }
      // Animated scanning laser beam
      const ly = -128 + ((t * 190) % 256);
      c.strokeStyle = pal.accent; c.lineWidth = 6;
      c.beginPath(); c.moveTo(-140, ly); c.lineTo(140, ly); c.stroke();
    } else if (kind === 'emv_credit_card_chip' || kind === 'cyber_shield_vault' || kind === 'encryption_padlock_keys') {
      if (kind === 'emv_credit_card_chip') {
        draw3DDevice(390, 245, 24, '#1E293B', '#090D16', pal.accent);
        // Brushed gold EMV cryptographic chip!
        const cg = c.createLinearGradient(-135, -35, -55, 35);
        cg.addColorStop(0, '#FEF08A'); cg.addColorStop(0.5, '#F59E0B'); cg.addColorStop(1, '#B45309');
        c.fillStyle = cg; c.strokeStyle = '#FFFBEB'; c.lineWidth = 3;
        c.beginPath(); c.roundRect(-142, -40, 86, 68, 12); c.fill(); c.stroke();
        c.fillStyle = pal.accent; c.font = '900 28px "JetBrains Mono", monospace'; c.textAlign = 'left';
        c.fillText('AES-256 · EMV', -30, 12);
      } else {
        // Shaded glowing cryptographic padlock shield!
        c.strokeStyle = pal.accent2; c.lineWidth = 20; c.lineCap = 'round';
        c.beginPath(); c.arc(0, -82, 74, Math.PI, 0); c.stroke();
        draw3DDevice(230, 196, 28, '#1E293B', '#090D16', pal.accent);
        c.fillStyle = pal.accent; c.beginPath(); c.arc(0, -10, 26, 0, Math.PI * 2); c.fill();
        c.fillRect(-10, 6, 20, 48);
      }
    } else if (kind === 'colorful_lego_bricks') {
      // Interlocking 3D shaded LEGO bricks!
      const bricks = [[-95, 55, '#EF4444'], [75, 55, '#3B82F6'], [-10, -45, '#FACC15']];
      for (const [bx, by, col] of bricks) {
        c.fillStyle = col; c.strokeStyle = '#0F172A'; c.lineWidth = 5;
        c.beginPath(); c.roundRect(bx - 88, by - 46, 176, 92, 10); c.fill(); c.stroke();
        for (const sx of [-54, -18, 18, 54]) {
          c.fillStyle = col; c.fillRect(bx + sx - 13, by - 64, 26, 18); c.strokeRect(bx + sx - 13, by - 64, 26, 18);
        }
      }
    } else if (kind === 'oled_rgb_pixels') {
      // Macro OLED self-emitting RGB subpixels against true pitch-black unlit pixels!
      draw3DDevice(360, 260, 22, '#090B10', '#030407', '#475569');
      const cols = ['#EF4444', '#10B981', '#38BDF8'];
      for (let r = 0; r < 2; r++) {
        for (let g = 0; g < 3; g++) {
          const lit = !(r === 1 && g === 1); // center dark pixel = true black OFF!
          for (let s = 0; s < 3; s++) {
            const px = -142 + g * 102 + s * 28;
            const py = -88 + r * 102;
            c.fillStyle = lit ? cols[s] : '#06080C';
            c.strokeStyle = lit ? '#FFFFFF' : '#1E293B'; c.lineWidth = 2;
            c.beginPath(); c.roundRect(px, py, 20, 74, 8); c.fill(); c.stroke();
          }
        }
      }
    } else if (kind === 'camera_aperture_lens') {
      // Precision multi-blade camera lens aperture opening & closing smoothly!
      const og = c.createRadialGradient(0, 0, 120, 0, 0, 190);
      og.addColorStop(0, '#1E293B'); og.addColorStop(1, '#090D16');
      c.fillStyle = og; c.strokeStyle = pal.accent; c.lineWidth = 8;
      c.beginPath(); c.arc(0, 0, 182, 0, Math.PI * 2); c.fill(); c.stroke();
      const iris = 54 + Math.sin(t * 2.5) * 24;
      c.fillStyle = '#060912'; c.strokeStyle = '#94A3B8'; c.lineWidth = 4;
      c.beginPath(); c.arc(0, 0, 140, 0, Math.PI * 2); c.fill(); c.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        c.strokeStyle = pal.accent; c.lineWidth = 4;
        c.beginPath(); c.moveTo(Math.cos(a) * iris, Math.sin(a) * iris); c.lineTo(Math.cos(a + 0.65) * 140, Math.sin(a + 0.65) * 140); c.stroke();
      }
      const glass = c.createRadialGradient(-25, -25, 4, 0, 0, iris);
      glass.addColorStop(0, 'rgba(255,255,255,0.65)'); glass.addColorStop(0.5, hexToRgba(pal.accent, 0.45)); glass.addColorStop(1, '#050810');
      c.fillStyle = glass; c.beginPath(); c.arc(0, 0, iris, 0, Math.PI * 2); c.fill();
    } else if (kind === 'wireless_charging_coils') {
      // Glowing copper transmitter pad coil inductively coupling energy up to smartphone receiver coil!
      for (const [cyPos, col, rCount] of [[95, '#EA8C55', 5], [-95, pal.accent, 4]]) {
        for (let i = 1; i <= rCount; i++) {
          c.strokeStyle = col; c.lineWidth = 5;
          c.beginPath(); c.ellipse(0, cyPos, i * 34, i * 11, 0, 0, Math.PI * 2); c.stroke();
        }
      }
      // Rising inductive energy rings transferring power wirelessly!
      for (let k = 0; k < 4; k++) {
        const fy = 85 - ((t * 140 + k * 45) % 170);
        c.strokeStyle = hexToRgba(pal.accent2, 0.72); c.lineWidth = 4;
        c.beginPath(); c.ellipse(0, fy, 92, 22, 0, 0, Math.PI * 2); c.stroke();
      }
    } else if (kind === 'deep_sea_submarine') {
      // Glowing deep-ocean research submersible with warm searchlight beam!
      const beam = c.createLinearGradient(120, 10, 340, 80);
      beam.addColorStop(0, 'rgba(254,240,138,0.55)'); beam.addColorStop(1, 'rgba(254,240,138,0)');
      c.fillStyle = beam;
      c.beginPath(); c.moveTo(135, -18); c.lineTo(340, -90); c.lineTo(340, 110); c.lineTo(135, 32); c.closePath(); c.fill();
      c.fillStyle = pal.accent; c.strokeStyle = '#FFFFFF'; c.lineWidth = 5;
      c.beginPath(); c.ellipse(0, 10, 165, 86, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillRect(-45, -108, 72, 42);
      c.fillStyle = '#0F172A'; c.strokeStyle = '#BAE6FD'; c.lineWidth = 6;
      c.beginPath(); c.arc(68, 6, 46, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (kind === 'wind_solar_grid') {
      // Glowing modern wind turbine spinning smoothly beside solar array!
      c.strokeStyle = '#E2E8F0'; c.lineWidth = 14; c.beginPath(); c.moveTo(-75, 175); c.lineTo(-75, -55); c.stroke();
      c.save(); c.translate(-75, -55); c.rotate(t * 2.4);
      for (let i = 0; i < 3; i++) {
        c.rotate((Math.PI * 2) / 3);
        c.fillStyle = '#F8FAFC'; c.strokeStyle = pal.accent; c.lineWidth = 3;
        c.beginPath(); c.moveTo(-8, 0); c.lineTo(8, 0); c.lineTo(2, -135); c.lineTo(-2, -135); c.closePath(); c.fill(); c.stroke();
      }
      c.fillStyle = pal.accent; c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 2); c.fill();
      c.restore();
      // Angled glossy solar panel
      c.fillStyle = '#1D4ED8'; c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath(); c.moveTo(35, 130); c.lineTo(225, 130); c.lineTo(195, 25); c.lineTo(65, 25); c.closePath(); c.fill(); c.stroke();
    } else if (kind === 'handheld_switch_console' || kind === 'slack_game_controller') {
      // Sleek dual-tone gaming handheld with glowing screen & joysticks!
      draw3DDevice(380, 195, 36, '#1E293B', '#0F172A', '#E2E8F0');
      c.fillStyle = '#EF4444'; c.beginPath(); c.roundRect(-190, -97, 68, 194, [36, 0, 0, 36]); c.fill();
      c.fillStyle = '#38BDF8'; c.beginPath(); c.roundRect(122, -97, 68, 194, [0, 36, 36, 0]); c.fill();
      c.fillStyle = '#070B14'; c.fillRect(-108, -76, 216, 152);
      c.fillStyle = pal.accent; c.beginPath(); c.arc(-156, -24, 18, 0, Math.PI * 2); c.arc(156, 24, 18, 0, Math.PI * 2); c.fill();
    } else if (kind === 'pixar_studio_lamp') {
      // Iconic articulated Pixar desk lamp casting a warm volumetric light cone!
      const lg = c.createLinearGradient(50, -90, 210, 165);
      lg.addColorStop(0, 'rgba(254,240,138,0.65)'); lg.addColorStop(1, 'rgba(254,240,138,0)');
      c.fillStyle = lg; c.beginPath(); c.moveTo(40, -85); c.lineTo(225, 165); c.lineTo(-20, 165); c.closePath(); c.fill();
      c.fillStyle = '#E2E8F0'; c.strokeStyle = '#334155'; c.lineWidth = 5;
      c.beginPath(); c.ellipse(-75, 150, 74, 20, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#F8FAFC'; c.lineWidth = 14; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-75, 145); c.lineTo(-120, 15); c.lineTo(15, -105); c.stroke();
      c.fillStyle = '#F8FAFC'; c.strokeStyle = pal.accent; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-5, -135); c.lineTo(85, -80); c.lineTo(42, -32); c.lineTo(-24, -82); c.closePath(); c.fill(); c.stroke();
    } else if (kind === 'wifi_router_tower' || kind === 'cloud_server_tower' || kind === 'amazon_box_warehouse') {
      if (kind === 'amazon_box_warehouse') {
        for (const [bx, by] of [[-85, 65], [85, 65], [0, -55]]) {
          c.fillStyle = '#B45309'; c.strokeStyle = '#FEF3C7'; c.lineWidth = 4;
          c.beginPath(); c.roundRect(bx - 76, by - 58, 152, 116, 10); c.fill(); c.stroke();
          c.fillStyle = '#F59E0B'; c.fillRect(bx - 16, by - 58, 32, 116);
        }
      } else {
        draw3DDevice(230, 340, 22, '#1E293B', '#090D16', pal.accent);
        for (let i = 0; i < 5; i++) {
          const y = -132 + i * 62;
          c.fillStyle = '#0F172A'; c.fillRect(-92, y, 184, 42);
          c.fillStyle = ((Math.floor(t * 6) + i) % 2 === 0) ? pal.accent : pal.ok;
          c.beginPath(); c.arc(-68, y + 21, 8, 0, Math.PI * 2); c.fill();
          c.fillStyle = '#334155'; c.fillRect(-44, y + 15, 118, 12);
        }
        // Radiating wireless signal arcs above router/server
        for (let r = 1; r <= 3; r++) {
          const op = 0.35 + 0.55 * Math.sin(t * 5 - r);
          c.strokeStyle = hexToRgba(pal.accent, op); c.lineWidth = 6; c.lineCap = 'round';
          c.beginPath(); c.arc(0, -175, 42 + r * 34, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
        }
      }
    } else if (kind === 'quantum_chandelier') {
      // Gleaming golden dilution refrigerator quantum computer chandelier!
      for (let tier = 0; tier < 4; tier++) {
        const ty = -145 + tier * 76;
        const tw = 165 - tier * 24;
        const gg = c.createLinearGradient(-tw, ty, tw, ty);
        gg.addColorStop(0, '#92400E'); gg.addColorStop(0.5, '#FDE047'); gg.addColorStop(1, '#B45309');
        c.fillStyle = gg; c.strokeStyle = '#FFFBEB'; c.lineWidth = 3;
        c.beginPath(); c.roundRect(-tw, ty, tw * 2, 26, 8); c.fill(); c.stroke();
        if (tier < 3) {
          c.strokeStyle = '#F59E0B'; c.lineWidth = 4;
          for (const sx of [-tw * 0.6, 0, tw * 0.6]) {
            c.beginPath(); c.moveTo(sx, ty + 26); c.lineTo(sx * 0.85, ty + 76); c.stroke();
          }
        }
      }
      // Glowing qubit processor core at very bottom
      const qg = c.createRadialGradient(0, 140, 4, 0, 140, 68);
      qg.addColorStop(0, '#FFFFFF'); qg.addColorStop(0.4, pal.accent); qg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = qg; c.beginPath(); c.arc(0, 140, 68, 0, Math.PI * 2); c.fill();
    } else if (kind === 'globe_internet_web' || kind === 'flying_mail_globe') {
      // Shaded glowing dark-ocean planet Earth with animated orbital data arcs!
      const eg = c.createRadialGradient(-45, -45, 20, 0, 0, 170);
      eg.addColorStop(0, '#1E40AF'); eg.addColorStop(0.65, '#0F172A'); eg.addColorStop(1, '#020617');
      c.fillStyle = eg; c.strokeStyle = pal.accent; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 168, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = hexToRgba(pal.accent, 0.35); c.lineWidth = 2.5;
      for (const rx of [55, 115]) { c.beginPath(); c.ellipse(0, 0, rx, 168, 0, 0, Math.PI * 2); c.stroke(); }
      for (const ry of [-70, 0, 70]) { c.beginPath(); c.ellipse(0, ry, Math.sqrt(168 * 168 - ry * ry), 24, 0, 0, Math.PI * 2); c.stroke(); }
      // Orbiting bright data packet
      const ang = t * 2.2;
      c.fillStyle = pal.accent2; c.beginPath(); c.arc(Math.cos(ang) * 185, Math.sin(ang) * 72, 11, 0, Math.PI * 2); c.fill();
    } else if (kind === 'gold_stack_vault' || kind === 'paypal_mobile_beam') {
      // Shaded glowing bullion gold stacks & rising valuation bars!
      for (let col = -1; col <= 1; col++) {
        const cnt = col === 1 ? 7 : col === 0 ? 5 : 3;
        for (let s = 0; s < cnt; s++) {
          const bx = col * 135 - 56, by = 130 - s * 34;
          const bg = c.createLinearGradient(bx, by, bx + 112, by + 26);
          bg.addColorStop(0, '#FDE047'); bg.addColorStop(0.5, pal.accent); bg.addColorStop(1, '#92400E');
          c.fillStyle = bg; c.strokeStyle = '#FFFBEB'; c.lineWidth = 3;
          c.beginPath(); c.roundRect(bx, by, 112, 26, 6); c.fill(); c.stroke();
        }
      }
    } else if (kind === 'ev_lidar_vehicle') {
      // Modern dark EV sedan silhouette with spinning roof LiDAR scanner beams!
      c.fillStyle = '#1E293B'; c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath();
      c.moveTo(-210, 65); c.lineTo(-195, 5); c.lineTo(-95, -55); c.lineTo(70, -55); c.lineTo(155, 5); c.lineTo(215, 28); c.lineTo(215, 65); c.closePath();
      c.fill(); c.stroke();
      // Spinning roof LiDAR turret + sweeping laser fan
      c.fillStyle = pal.accent; c.fillRect(-16, -80, 32, 25);
      const fan = c.createLinearGradient(0, -70, 260, -140);
      fan.addColorStop(0, hexToRgba(pal.accent, 0.55)); fan.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fan;
      c.beginPath(); c.moveTo(0, -70); c.lineTo(250, -145); c.lineTo(250, -5); c.closePath(); c.fill();
      for (const wx of [-125, 125]) {
        c.fillStyle = '#0F172A'; c.strokeStyle = '#E2E8F0'; c.lineWidth = 6;
        c.beginPath(); c.arc(wx, 65, 38, 0, Math.PI * 2); c.fill(); c.stroke();
      }
    } else if (kind === 'noodle_stall_shop' || kind === 'snowboard_storefront') {
      // Cozy nocturnal storefront awning with glowing warm shop window!
      draw3DDevice(340, 250, 18, '#241C17', '#110C0A', pal.accent);
      // Striped shop awning
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 === 0 ? pal.accent : '#F8FAFC';
        c.fillRect(-180 + i * 60, -145, 60, 52);
      }
      // Warm illuminated interior shop window
      const wg = c.createLinearGradient(0, -80, 0, 80);
      wg.addColorStop(0, '#FEF08A'); wg.addColorStop(1, '#F59E0B');
      c.fillStyle = wg; c.beginPath(); c.roundRect(-130, -68, 260, 138, 10); c.fill();
    } else if (kind === 'retro_crt_tv' || kind === 'first_website_crt' || kind === 'apple_vintage_mac' || kind === 'coffee_pot_webcam') {
      // Classic sculpted retro CRT monitor / vintage Macintosh with glowing phosphor screen!
      draw3DDevice(320, 275, 28, '#334155', '#1E293B', pal.accent);
      c.fillStyle = '#070E14'; c.strokeStyle = '#64748B'; c.lineWidth = 5;
      c.beginPath(); c.roundRect(-126, -108, 252, 180, 18); c.fill(); c.stroke();
      // Glowing phosphor scan text/lines on CRT glass
      c.fillStyle = pal.accent;
      for (let i = 0; i < 4; i++) c.fillRect(-98, -74 + i * 32, 130 + (i % 2) * 52, 12);
      c.fillStyle = '#F8FAFC'; c.beginPath(); c.arc(110, 102, 10, 0, Math.PI * 2); c.fill();
    } else if (kind === 'vinyl_to_stream_disc' || kind === 'hanafuda_playing_cards' || kind === 'polaroid_camera_lens') {
      // Glossy spinning vinyl / streaming disc with glowing grooves!
      const vg = c.createRadialGradient(0, 0, 20, 0, 0, 175);
      vg.addColorStop(0, '#1E293B'); vg.addColorStop(0.7, '#090B10'); vg.addColorStop(1, '#1E293B');
      c.fillStyle = vg; c.strokeStyle = pal.accent; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 172, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 2.5;
      for (const r of [90, 118, 146]) { c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = pal.accent; c.beginPath(); c.arc(0, 0, 56, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#090B10'; c.beginPath(); c.arc(0, 0, 14, 0, Math.PI * 2); c.fill();
    } else if (kind === 'bonfire_phones') {
      // Dramatic glowing bonfire flame symbolizing Samsung's 1995 quality shock!
      const fg = c.createRadialGradient(0, 10, 20, 0, 10, 210);
      fg.addColorStop(0, '#FFFFFF'); fg.addColorStop(0.28, '#FDE047'); fg.addColorStop(0.65, '#F97316'); fg.addColorStop(1, 'rgba(239,68,68,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(0, 10, 210, 0, Math.PI * 2); c.fill();
      for (let i = -2; i <= 2; i++) {
        c.fillStyle = '#1E293B'; c.strokeStyle = '#94A3B8'; c.lineWidth = 3;
        c.save(); c.translate(i * 42, 115); c.rotate(i * 0.22);
        c.fillRect(-18, -32, 36, 64); c.strokeRect(-18, -32, 36, 64);
        c.restore();
      }
    } else {
      // Sleek high-craft geometric precision sculpture fallback (glowing orb + orbital rings)
      const og = c.createRadialGradient(-30, -30, 12, 0, 0, 145);
      og.addColorStop(0, '#FFFFFF'); og.addColorStop(0.35, pal.accent); og.addColorStop(1, '#0F172A');
      c.fillStyle = og; c.strokeStyle = pal.accent2; c.lineWidth = 5;
      c.beginPath(); c.arc(0, 0, 132, 0, Math.PI * 2); c.fill(); c.stroke();
      c.save(); c.rotate(t * 0.9);
      c.strokeStyle = pal.accent; c.lineWidth = 5;
      c.beginPath(); c.ellipse(0, 0, 205, 58, 0.35, 0, Math.PI * 2); c.stroke();
      c.restore();
    }

    c.restore();
  }

  // ── v9.5 Cinematic Shot Backdrops (Shallow-DOF Close-Up, Top-Down Overhead, First-Person POV) ──
  function drawBlurredCloseupBackdrop(c, env, pal, t = 0, seed = 202) {
    // Rich out-of-focus studio gradient + soft bokeh discs + volumetric lens vignette (100% static camera!)
    const bg = c.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, pal.bgTop);
    bg.addColorStop(0.5, pal.bgMid);
    bg.addColorStop(1, '#05070B');
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // Warm/cool directional studio backlight bloom
    const glow = c.createRadialGradient(340, 740, 40, 420, 760, 780);
    glow.addColorStop(0, hexToRgba(pal.accent, 0.28));
    glow.addColorStop(0.5, hexToRgba(pal.secondary || pal.accent2, 0.11));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow;
    c.fillRect(0, 0, W, H);

    // Soft layered depth-of-field bokeh orbs (distinct from sharp wide-shot scenery!)
    const rng = makeRng(seed + 77);
    for (let i = 0; i < 18; i++) {
      const bx = rng() * W;
      const by = 180 + rng() * 1240;
      const br = 36 + rng() * 92;
      const col = i % 3 === 0 ? pal.accent : (i % 3 === 1 ? (pal.secondary || pal.accent2) : '#FFFFFF');
      const alpha = 0.045 + rng() * 0.095 + 0.02 * Math.sin(t * 1.4 + i);
      const bk = c.createRadialGradient(bx, by, br * 0.15, bx, by, br);
      bk.addColorStop(0, hexToRgba(col, alpha));
      bk.addColorStop(0.75, hexToRgba(col, alpha * 0.55));
      bk.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = bk;
      c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill();
    }

    // Soft out-of-focus architectural bands in far background
    c.fillStyle = 'rgba(0,0,0,0.22)';
    for (let i = 0; i < 4; i++) {
      const rx = 60 + i * 270;
      c.fillRect(rx, 0, 120, H);
    }

    // Cinematic shallow-DOF edge vignette
    const vig = c.createRadialGradient(W / 2, 820, 320, W / 2, 820, 920);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(3,5,10,0.62)');
    c.fillStyle = vig;
    c.fillRect(0, 0, W, H);
  }

  function drawTopDownTableBackdrop(c, pal, t = 0, seed = 303) {
    // 90-degree overhead architectural workbench / dark blueprint surface
    const bg = c.createRadialGradient(W / 2, 820, 60, W / 2, 820, 980);
    bg.addColorStop(0, pal.bgMid);
    bg.addColorStop(0.55, pal.bgTop);
    bg.addColorStop(1, '#05070B');
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    // Overhead precision cutting-mat / blueprint grid
    c.save();
    c.strokeStyle = hexToRgba(pal.accent, 0.11);
    c.lineWidth = 1.5;
    for (let x = 60; x < W; x += 72) {
      c.beginPath(); c.moveTo(x, 260); c.lineTo(x, 1400); c.stroke();
    }
    for (let y = 260; y <= 1400; y += 72) {
      c.beginPath(); c.moveTo(60, y); c.lineTo(W - 60, y); c.stroke();
    }

    // Overhead circular measurement rings around workbench center (540, 820)
    c.strokeStyle = hexToRgba(pal.accent, 0.24);
    c.lineWidth = 2.5;
    c.setLineDash([14, 10]);
    c.beginPath(); c.arc(W / 2, 820, 310, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    c.strokeStyle = hexToRgba(pal.secondary || pal.accent2, 0.18);
    c.lineWidth = 2;
    c.beginPath(); c.arc(W / 2, 820, 395, 0, Math.PI * 2); c.stroke();

    // Overhead ruler ticks on left & right workbench borders
    c.strokeStyle = hexToRgba(pal.accent2 || '#E2E8F0', 0.28);
    c.lineWidth = 2;
    for (let y = 340; y <= 1300; y += 24) {
      const len = y % 96 === 0 ? 28 : 13;
      c.beginPath(); c.moveTo(48, y); c.lineTo(48 + len, y); c.stroke();
      c.beginPath(); c.moveTo(W - 48, y); c.lineTo(W - 48 - len, y); c.stroke();
    }

    // Soft overhead pool of desk-lamp light + central drop shadow under macro object
    const lamp = c.createRadialGradient(W / 2, 820, 40, W / 2, 820, 440);
    lamp.addColorStop(0, hexToRgba(pal.accent, 0.20));
    lamp.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = lamp;
    c.fillRect(0, 260, W, 1140);

    // Subtle overhead rim-lit sleeved arms entering from bottom-left & top-right corners (human scale!)
    const drawOverheadHand = (sx, sy, ex, ey, sleeveCol) => {
      c.save();
      c.strokeStyle = '#070A12';
      c.lineWidth = 54;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
      c.strokeStyle = sleeveCol;
      c.lineWidth = 44;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
      // Rim-lit gloved hand pointing toward center subject
      c.fillStyle = '#0F172A';
      c.strokeStyle = pal.accent;
      c.lineWidth = 4;
      c.beginPath(); c.arc(ex, ey, 24, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    };
    const wobble = Math.sin(t * 2.2) * 8;
    drawOverheadHand(-30, 1280, 210 + wobble, 1085, hexToRgba(pal.accent, 0.72));
    drawOverheadHand(W + 30, 430, 870 - wobble, 565, hexToRgba(pal.secondary || pal.accent2, 0.65));
    c.restore();
  }

  function drawPovInsertBackdrop(c, env, pal, t = 0, seed = 404) {
    // First-person POV macro studio environment with deep blurred background + instrument illumination
    drawBlurredCloseupBackdrop(c, env, pal, t, seed);

    // Subtle horizontal scanlines / optical glass sheen
    c.save();
    const beam = c.createLinearGradient(0, 320, W, 1320);
    beam.addColorStop(0, 'rgba(255,255,255,0)');
    beam.addColorStop(0.48, hexToRgba(pal.accent, 0.07));
    beam.addColorStop(0.52, hexToRgba('#FFFFFF', 0.05));
    beam.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = beam;
    c.fillRect(0, 280, W, 1100);
    c.restore();
  }

  function drawPovForegroundOverlay(c, pal, t = 0) {
    // First-person POV optical corner reticles + sleek lower-left silhouetted gloved hand (well above captions!)
    c.save();
    const x0 = 78, y0 = 315, x1 = W - 78, y1 = 1325, arm = 54;
    c.strokeStyle = hexToRgba(pal.accent, 0.62);
    c.lineWidth = 4;
    c.lineCap = 'round';
    // 4 clean optical viewfinder corner brackets
    for (const [cx, cy, dx, dy] of [
      [x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1],
    ]) {
      c.beginPath();
      c.moveTo(cx + dx * arm, cy);
      c.lineTo(cx, cy);
      c.lineTo(cx, cy + dy * arm);
      c.stroke();
    }
    // Subtle center focus crosshairs near top/bottom of POV frame
    c.strokeStyle = hexToRgba(pal.accent2 || '#E2E8F0', 0.35);
    c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(W / 2 - 22, y0 + 10); c.lineTo(W / 2 + 22, y0 + 10); c.stroke();
    c.beginPath(); c.moveTo(W / 2 - 22, y1 - 10); c.lineTo(W / 2 + 22, y1 - 10); c.stroke();

    // Crisp POV micro-telemetry badge in top-left of optical frame
    const pulse = 0.55 + 0.45 * Math.sin(t * 4.5);
    c.fillStyle = hexToRgba(pal.accent, pulse);
    c.beginPath(); c.arc(x0 + 28, y0 + 30, 7, 0, Math.PI * 2); c.fill();
    c.font = `800 22px ${pal.bodyFont || 'sans-serif'}`;
    c.fillStyle = hexToRgba(pal.accent2 || '#E2E8F0', 0.72);
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('POV // MACRO FOCUS', x0 + 48, y0 + 31);

    // Subtle first-person rim-lit foreground hand silhouette reaching from bottom-left (above y=1355!)
    const dy = Math.sin(t * 2.0) * 6;
    c.fillStyle = '#090D16';
    c.strokeStyle = pal.accent;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, 1345);
    c.quadraticCurveTo(115, 1185 + dy, 215, 1150 + dy);
    c.quadraticCurveTo(260, 1138 + dy, 274, 1175 + dy);
    c.quadraticCurveTo(235, 1235 + dy, 175, 1345);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }

  window.FACTECK_STUDIO_ART = {
    drawEnvironment,
    drawBlurredCloseupBackdrop,
    drawTopDownTableBackdrop,
    drawPovInsertBackdrop,
    drawPovForegroundOverlay,
    drawSubject,
    hexToRgba,
  };
})();
