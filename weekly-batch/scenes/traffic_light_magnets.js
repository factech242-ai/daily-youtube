/**
 * FACTECK v8.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: "How Traffic Lights Know Your Car Is Waiting At Night #shorts"
 * Palette: T03 Midnight Blueprint Navy (#0A1628 / #132642 / #38BDF8) + Real Traffic Glows
 *
 * ZERO generic boxed widgets. ZERO 3-box skeleton. 100% literal physical subjects full-bleed!
 */
(() => {
  const W = 1080, H = 1920;

  // Deterministic pseudo-random stars / asphalt aggregate
  function makeRng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  // ── Shared Environment Builders (Night Sky, City Skyline, Traffic Signal, Detailed Car, Road Bike) ──
  function drawNightSkyAndCity(c, horizonY, tint = 'navy', t = 0) {
    const sky = c.createLinearGradient(0, 0, 0, horizonY);
    if (tint === 'crimson') {
      sky.addColorStop(0, '#091020');
      sky.addColorStop(0.55, '#191426');
      sky.addColorStop(1, '#261420');
    } else if (tint === 'emerald') {
      sky.addColorStop(0, '#071324');
      sky.addColorStop(0.6, '#0C2434');
      sky.addColorStop(1, '#0F3038');
    } else {
      sky.addColorStop(0, '#060E1D');
      sky.addColorStop(0.55, '#0C1C36');
      sky.addColorStop(1, '#142B4F');
    }
    c.fillStyle = sky;
    c.fillRect(0, 0, W, horizonY + 10);

    // Subtle crisp stars
    const rng = makeRng(4211);
    for (let i = 0; i < 42; i++) {
      const sx = rng() * W;
      const sy = 40 + rng() * (horizonY * 0.58);
      const sr = 1.2 + rng() * 1.9;
      const tw = 0.35 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
      c.fillStyle = `rgba(226, 232, 240, ${tw.toFixed(2)})`;
      c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.fill();
    }

    // Distant nocturnal city skyline silhouettes with warm glowing windows
    const bldgs = [
      [0, 140, 260], [125, 115, 340], [228, 130, 230], [345, 150, 390],
      [485, 110, 290], [585, 145, 420], [720, 125, 310], [835, 135, 365], [960, 125, 250],
    ];
    for (let i = 0; i < bldgs.length; i++) {
      const [bx, bw, bh] = bldgs[i];
      const by = horizonY - bh;
      c.fillStyle = '#091324';
      c.fillRect(bx, by, bw, bh + 10);
      c.strokeStyle = 'rgba(56, 189, 248, 0.10)';
      c.lineWidth = 2;
      c.strokeRect(bx, by, bw, bh);

      // Scattered warm & cool office window lights
      for (let wy = by + 24; wy < horizonY - 26; wy += 32) {
        for (let wx = bx + 16; wx < bx + bw - 22; wx += 26) {
          if ((wx * 3 + wy * 5 + i * 7) % 5 === 0) {
            c.fillStyle = (wx + wy) % 3 === 0 ? 'rgba(251, 191, 36, 0.34)' : 'rgba(125, 211, 252, 0.24)';
            c.fillRect(wx, wy, 12, 16);
          }
        }
      }
    }
  }

  function drawTrafficLightHead(c, cx, cy, scale, active = 'red', t = 0) {
    // active: 'red' | 'amber' | 'green'
    c.save();
    c.translate(cx, cy);
    c.scale(scale, scale);

    // Housing shadow & dark steel casing
    c.fillStyle = '#0B101A';
    c.strokeStyle = '#475569';
    c.lineWidth = 5;
    c.beginPath();
    c.roundRect(-56, -158, 112, 316, 26);
    c.fill();
    c.stroke();

    // Subtle yellow/steel signal trim
    c.strokeStyle = '#F59E0B';
    c.lineWidth = 3;
    c.strokeRect(-48, -148, 96, 296);

    const lights = [
      { id: 'red',   y: -92, on: '#EF4444', core: '#FCA5A5', off: '#3B1115', glow: 'rgba(239,68,68,' },
      { id: 'amber', y: 0,   on: '#F59E0B', core: '#FDE68A', off: '#3B280D', glow: 'rgba(245,158,11,' },
      { id: 'green', y: 92,  on: '#10B981', core: '#A7F3D0', off: '#0D3326', glow: 'rgba(16,185,129,' },
    ];

    for (const L of lights) {
      const isOn = active === L.id;
      // Overhead metal visor hood
      c.fillStyle = '#060A12';
      c.beginPath();
      c.arc(0, L.y, 38, Math.PI, 0);
      c.fill();

      if (isOn) {
        const pulse = 0.88 + 0.12 * Math.sin(t * 5);
        const halo = c.createRadialGradient(0, L.y, 12, 0, L.y, 240);
        halo.addColorStop(0, `${L.glow}${(0.62 * pulse).toFixed(2)})`);
        halo.addColorStop(0.35, `${L.glow}${(0.24 * pulse).toFixed(2)})`);
        halo.addColorStop(1, `${L.glow}0)`);
        c.fillStyle = halo;
        c.beginPath(); c.arc(0, L.y, 240, 0, Math.PI * 2); c.fill();
      }

      c.fillStyle = isOn ? L.on : L.off;
      c.beginPath(); c.arc(0, L.y, 32, 0, Math.PI * 2); c.fill();

      if (isOn) {
        c.fillStyle = L.core;
        c.beginPath(); c.arc(-6, L.y - 6, 14, 0, Math.PI * 2); c.fill();
      }
    }
    c.restore();
  }

  function drawDetailedSedan(c, cx, wheelY, scale, opts = {}) {
    const {
      rim = '#38BDF8',
      bodyColor = '#1E3A5F',
      wheelSpin = 0,
      xrayChassis = false,
      headlights = true,
      driverEmotion = 'confident',
      t = 0,
      helpers = null,
    } = opts;

    c.save();
    c.translate(cx, wheelY);
    c.scale(scale, scale);

    // Volumetric warm headlight beam projecting right
    if (headlights) {
      const hGrad = c.createLinearGradient(255, -78, 760, -20);
      hGrad.addColorStop(0, 'rgba(254, 243, 199, 0.44)');
      hGrad.addColorStop(0.55, 'rgba(254, 243, 199, 0.14)');
      hGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
      c.fillStyle = hGrad;
      c.beginPath();
      c.moveTo(252, -92);
      c.lineTo(740, -180);
      c.lineTo(740, 12);
      c.lineTo(252, -46);
      c.closePath();
      c.fill();
    }

    // Ground contact shadow
    c.fillStyle = 'rgba(0, 0, 0, 0.65)';
    c.beginPath(); c.ellipse(0, 4, 265, 22, 0, 0, Math.PI * 2); c.fill();

    // Car lower body & sculpted hood/trunk silhouette
    c.fillStyle = xrayChassis ? 'rgba(15, 29, 52, 0.80)' : bodyColor;
    c.strokeStyle = rim;
    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(-252, -32);
    c.lineTo(-244, -104);
    c.quadraticCurveTo(-210, -118, -142, -122);
    c.lineTo(-78, -196);
    c.quadraticCurveTo(10, -210, 96, -194);
    c.lineTo(162, -120);
    c.quadraticCurveTo(234, -114, 260, -82);
    c.lineTo(264, -34);
    c.quadraticCurveTo(260, -22, 238, -22);
    c.lineTo(-234, -22);
    c.quadraticCurveTo(-254, -22, -252, -32);
    c.closePath();
    c.fill();
    c.stroke();

    // Cabin glass window cutout revealing rim-lit Stickadox driver!
    c.fillStyle = '#0A1424';
    c.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-118, -122);
    c.lineTo(-68, -182);
    c.lineTo(82, -182);
    c.lineTo(136, -122);
    c.closePath();
    c.fill();
    c.stroke();

    // Rim-lit driver inside cabin looking forward
    if (helpers) {
      c.save();
      c.beginPath();
      c.moveTo(-116, -122); c.lineTo(-68, -180); c.lineTo(82, -180); c.lineTo(134, -122);
      c.closePath();
      c.clip();
      // Driver torso & steering wheel
      c.fillStyle = '#1E293B';
      c.fillRect(-20, -142, 46, 40);
      c.strokeStyle = '#94A3B8';
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(64, -142); c.lineTo(46, -116); c.stroke();
      helpers.drawRimHead(c, 4, -154, 24, { rim, emotion: driverEmotion, lookX: 6, lookY: -2, t });
      c.restore();
    }

    // Optional X-ray metallic engine block & steel undercarriage frame!
    if (xrayChassis) {
      c.strokeStyle = '#38BDF8';
      c.fillStyle = 'rgba(56, 189, 248, 0.16)';
      c.lineWidth = 3;
      // Steel frame rails + front engine block
      c.fillRect(-195, -56, 390, 22);
      c.strokeRect(-195, -56, 390, 22);
      c.fillRect(110, -108, 118, 52);
      c.strokeRect(110, -108, 118, 52);
    }

    // Glowing headlight & red taillight lenses
    c.fillStyle = '#FEF08A';
    c.beginPath(); c.roundRect(236, -92, 24, 22, 6); c.fill();
    c.fillStyle = '#EF4444';
    c.beginPath(); c.roundRect(-252, -96, 18, 28, 5); c.fill();
    // Red taillight glow halo
    const tGlow = c.createRadialGradient(-252, -82, 4, -252, -82, 62);
    tGlow.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
    tGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    c.fillStyle = tGlow;
    c.beginPath(); c.arc(-252, -82, 62, 0, Math.PI * 2); c.fill();

    // Spinning Detailed Alloy Wheels
    for (const wx of [-152, 152]) {
      c.save();
      c.translate(wx, -34);
      // Wheel arch shadow
      c.fillStyle = '#060A12';
      c.beginPath(); c.arc(0, 0, 56, Math.PI, 0); c.fill();
      // Tire
      c.fillStyle = '#0F172A';
      c.strokeStyle = '#64748B';
      c.lineWidth = 5;
      c.beginPath(); c.arc(0, 0, 48, 0, Math.PI * 2); c.fill(); c.stroke();
      // Rim + rotating spokes
      c.fillStyle = '#1E293B';
      c.strokeStyle = '#E2E8F0';
      c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, 28, 0, Math.PI * 2); c.fill(); c.stroke();
      c.rotate(wheelSpin);
      c.strokeStyle = '#94A3B8';
      c.lineWidth = 4;
      for (let s = 0; s < 5; s++) {
        const a = (s / 5) * Math.PI * 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 26, Math.sin(a) * 26); c.stroke();
      }
      c.fillStyle = rim;
      c.beginPath(); c.arc(0, 0, 7, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    c.restore();
  }

  function drawRoadBikeAndCyclist(c, cx, groundY, scale, opts = {}) {
    const {
      rim = '#EF4444',
      emotion = 'frustrated',
      waveHand = true,
      wheelSpin = 0,
      t = 0,
      helpers = null,
    } = opts;

    c.save();
    c.translate(cx, groundY);
    c.scale(scale, scale);

    // Shadow under bike
    c.fillStyle = 'rgba(0,0,0,0.62)';
    c.beginPath(); c.ellipse(0, 6, 175, 18, 0, 0, Math.PI * 2); c.fill();

    // Two detailed spoked road wheels
    for (const wx of [-120, 120]) {
      c.save();
      c.translate(wx, -78);
      c.strokeStyle = '#111827';
      c.lineWidth = 13;
      c.beginPath(); c.arc(0, 0, 72, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#94A3B8';
      c.lineWidth = 4;
      c.beginPath(); c.arc(0, 0, 64, 0, Math.PI * 2); c.stroke();
      c.rotate(wheelSpin);
      c.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      c.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 62, Math.sin(a) * 62); c.stroke();
      }
      c.fillStyle = '#E2E8F0';
      c.beginPath(); c.arc(0, 0, 9, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // Matte Carbon-Fiber Diamond Bike Frame
    c.strokeStyle = '#334155';
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(-120, -78); c.lineTo(-10, -78); // chainstay
    c.lineTo(78, -172); c.lineTo(-55, -178); c.closePath(); // main triangle
    c.moveTo(-120, -78); c.lineTo(-55, -178); // seatstay
    c.moveTo(120, -78); c.lineTo(72, -198); // front fork
    c.stroke();

    // Rim highlight on carbon top tube
    c.strokeStyle = rim;
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(-55, -182); c.lineTo(78, -176); c.stroke();

    // Saddle & Drop Handlebars
    c.strokeStyle = '#F8FAFC';
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(-55, -178); c.lineTo(-65, -214); // seatpost
    c.moveTo(-88, -216); c.lineTo(-42, -216); // saddle
    c.moveTo(72, -198); c.lineTo(108, -196);
    c.arc(108, -178, 18, -Math.PI / 2, Math.PI / 2); // aero drop bar
    c.stroke();

    // Glowing red rear bike LED taillight
    c.fillStyle = '#EF4444';
    c.beginPath(); c.arc(-68, -192, 7, 0, Math.PI * 2); c.fill();
    const rGlow = c.createRadialGradient(-68, -192, 2, -68, -192, 34);
    rGlow.addColorStop(0, 'rgba(239,68,68,0.65)');
    rGlow.addColorStop(1, 'rgba(239,68,68,0)');
    c.fillStyle = rGlow;
    c.beginPath(); c.arc(-68, -192, 34, 0, Math.PI * 2); c.fill();

    // Rim-lit Expressive Stickadox Cyclist!
    // Legs (one foot planted on asphalt, one on pedal)
    c.strokeStyle = '#E2E8F0';
    c.lineWidth = 20;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-55, -218); c.quadraticCurveTo(-30, -145, -14, -76); // pedal leg
    c.moveTo(-55, -218); c.quadraticCurveTo(-78, -110, -72, -4); // planted foot
    c.stroke();
    c.strokeStyle = '#151B28';
    c.lineWidth = 14;
    c.stroke();

    // Backpack behind cyclist
    c.fillStyle = '#1E293B';
    c.strokeStyle = rim;
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(-108, -330, 44, 96, 16);
    c.fill(); c.stroke();

    // Hoodie torso leaning forward
    c.fillStyle = '#0EA5E9';
    c.strokeStyle = rim;
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-70, -218);
    c.lineTo(-34, -342);
    c.lineTo(20, -332);
    c.lineTo(-16, -216);
    c.closePath();
    c.fill(); c.stroke();

    // Arms: right hand on handlebars, left hand optionally raised exasperated at red light!
    c.strokeStyle = '#E2E8F0';
    c.lineWidth = 18;
    c.beginPath();
    c.moveTo(4, -318); c.quadraticCurveTo(64, -264, 102, -198);
    c.stroke();
    c.strokeStyle = '#151B28';
    c.lineWidth = 12;
    c.stroke();

    if (waveHand) {
      const wOff = Math.sin(t * 7) * 18;
      c.strokeStyle = '#E2E8F0';
      c.lineWidth = 18;
      c.beginPath();
      c.moveTo(-24, -320); c.quadraticCurveTo(-78, -372, -48 + wOff, -432);
      c.stroke();
      c.strokeStyle = '#151B28';
      c.lineWidth = 12;
      c.stroke();
    }

    if (helpers) {
      helpers.drawRimHead(c, 4, -386, 48, {
        rim,
        emotion,
        helmet: '#38BDF8',
        lookX: 10,
        lookY: waveHand ? -14 : 2,
        t,
      });
    }

    c.restore();
  }

  function drawMagneticArches(c, cx, baseY, count, maxRx, maxRy, t, color = '#38BDF8', compressY = 1.0) {
    c.save();
    for (let i = 0; i < count; i++) {
      const phase = ((t * 0.72 + i / count) % 1);
      const rx = 70 + phase * (maxRx - 70);
      const ry = (55 + phase * (maxRy - 55)) * compressY;
      const alpha = Math.sin(phase * Math.PI) * 0.82;
      c.strokeStyle = color;
      c.globalAlpha = alpha;
      c.lineWidth = 4.5;
      c.setLineDash([18, 12]);
      c.lineDashOffset = -t * 75;
      c.beginPath();
      c.ellipse(cx, baseY, rx, ry, 0, Math.PI, 0);
      c.stroke();
    }
    c.setLineDash([]);
    c.restore();
  }

  function drawAsphaltCutaway(c, roadY, coilX, t, coilGlow = '#F59E0B', pulseColor = '#38BDF8') {
    // Asphalt top layer
    const asph = c.createLinearGradient(0, roadY, 0, roadY + 230);
    asph.addColorStop(0, '#1E2736');
    asph.addColorStop(0.18, '#141B26');
    asph.addColorStop(1, '#0F141D');
    c.fillStyle = asph;
    c.fillRect(0, roadY, W, 230);

    // Specular horizon sheen on road surface
    c.fillStyle = 'rgba(56, 189, 248, 0.25)';
    c.fillRect(0, roadY, W, 5);

    // Compacted gravel & subterranean soil strata below asphalt
    const soil = c.createLinearGradient(0, roadY + 230, 0, H);
    soil.addColorStop(0, '#1C1816');
    soil.addColorStop(0.25, '#131112');
    soil.addColorStop(1, '#080A10');
    c.fillStyle = soil;
    c.fillRect(0, roadY + 230, W, H - (roadY + 230));

    // Gravel aggregate pebbles in sub-base layer
    const rng = makeRng(8842);
    for (let i = 0; i < 120; i++) {
      const gx = rng() * W;
      const gy = roadY + 245 + rng() * 190;
      const gr = 3 + rng() * 7;
      c.fillStyle = i % 3 === 0 ? 'rgba(148,163,184,0.16)' : 'rgba(120,113,108,0.18)';
      c.beginPath(); c.ellipse(gx, gy, gr * 1.4, gr, rng(), 0, Math.PI * 2); c.fill();
    }

    // Saw-cut tar channel inside asphalt containing glowing 4-strand copper wire coil!
    const slotW = 360;
    const slotX = coilX - slotW / 2;
    c.fillStyle = '#07090E';
    c.fillRect(slotX - 8, roadY, slotW + 16, 128);
    c.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    c.lineWidth = 3;
    c.strokeRect(slotX - 8, roadY, slotW + 16, 128);

    // Glowing copper coil cross-section bars + pulsing AC charge
    const glowGrad = c.createRadialGradient(coilX, roadY + 78, 12, coilX, roadY + 78, 220);
    glowGrad.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
    glowGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.16)');
    glowGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    c.fillStyle = glowGrad;
    c.beginPath(); c.arc(coilX, roadY + 78, 220, 0, Math.PI * 2); c.fill();

    for (let r = 0; r < 4; r++) {
      const wy = roadY + 46 + r * 20;
      c.strokeStyle = coilGlow;
      c.lineWidth = 8;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(slotX + 16, wy); c.lineTo(slotX + slotW - 16, wy); c.stroke();

      // Animated AC current spark racing along copper strand
      const px = slotX + 20 + (((t * 420 + r * 85) % (slotW - 40)));
      c.fillStyle = pulseColor;
      c.beginPath(); c.arc(px, wy, 7, 0, Math.PI * 2); c.fill();
    }

    // Crisp blueprint label integrated directly into underground cutaway (NO box!)
    c.fillStyle = '#F59E0B';
    c.font = '800 26px "JetBrains Mono", monospace';
    c.textAlign = 'center';
    c.fillText('BURIED COPPER INDUCTIVE LOOP', coilX, roadY + 178);
  }

  // ── 8 Full-Bleed Custom Illustrated Scenes ──────────────────────────────────
  function renderScene({ ctx: c, scIdx, sc, t, sceneT, p, palette, helpers }) {
    const { easeOutCubic, clamp, drawFloatingHeadline, drawRimHead } = helpers;
    const enter = easeOutCubic(clamp(sceneT / 0.35, 0, 1));

    // SCENE 0: Full-Bleed Moody Night Intersection + Glowing Red Traffic Light + Waiting Car
    if (scIdx === 0) {
      drawNightSkyAndCity(c, 920, 'navy', t);

      // Perspective dark midnight asphalt road
      const roadGrad = c.createLinearGradient(0, 920, 0, H);
      roadGrad.addColorStop(0, '#0E1726');
      roadGrad.addColorStop(0.35, '#131E30');
      roadGrad.addColorStop(1, '#090F1A');
      c.fillStyle = roadGrad;
      c.fillRect(0, 920, W, H - 920);

      // Soft red light reflection shimmer on wet asphalt
      const ref = c.createRadialGradient(540, 1140, 20, 540, 1140, 460);
      ref.addColorStop(0, 'rgba(239, 68, 68, 0.22)');
      ref.addColorStop(1, 'rgba(239, 68, 68, 0)');
      c.fillStyle = ref;
      c.fillRect(0, 920, W, 620);

      // Streetlamp on left casting warm amber pool
      c.strokeStyle = '#334155';
      c.lineWidth = 14;
      c.beginPath(); c.moveTo(86, 1280); c.lineTo(86, 510); c.quadraticCurveTo(86, 460, 175, 460); c.stroke();
      const lamp = c.createRadialGradient(175, 468, 8, 175, 780, 340);
      lamp.addColorStop(0, 'rgba(254, 243, 199, 0.36)');
      lamp.addColorStop(1, 'rgba(254, 243, 199, 0)');
      c.fillStyle = lamp;
      c.beginPath(); c.moveTo(150, 468); c.lineTo(200, 468); c.lineTo(390, 1250); c.lineTo(-40, 1250); c.closePath(); c.fill();

      // Overhead cantilevered steel traffic signal gantry
      c.strokeStyle = '#334155';
      c.lineWidth = 22;
      c.beginPath();
      c.moveTo(960, 1340); c.lineTo(960, 320); c.quadraticCurveTo(960, 268, 890, 268);
      c.lineTo(210, 268);
      c.stroke();
      drawTrafficLightHead(c, 540, 420, 0.92, 'red', t);

      // Crisp white crosswalk stripes & stop line
      c.fillStyle = 'rgba(226, 232, 240, 0.72)';
      c.fillRect(720, 1080, 30, 340); // white stop bar
      for (let i = 0; i < 4; i++) {
        c.fillStyle = 'rgba(226, 232, 240, 0.45)';
        c.fillRect(805, 1085 + i * 88, 145, 44);
      }

      // Faint glowing subterranean copper loop X-ray peeking under car tires!
      const loopOp = 0.35 + 0.35 * Math.sin(t * 4.5);
      c.save();
      c.strokeStyle = `rgba(56, 189, 248, ${loopOp.toFixed(2)})`;
      c.lineWidth = 6;
      c.setLineDash([16, 10]);
      c.beginPath();
      c.moveTo(220, 1280); c.lineTo(660, 1280); c.lineTo(710, 1390); c.lineTo(170, 1390); c.closePath();
      c.stroke();
      c.setLineDash([]);
      c.restore();

      // Car sliding smoothly up to the white stop line and waiting
      const carX = 290 + enter * 135;
      drawDetailedSedan(c, carX, 1338, 1.02, {
        rim: '#EF4444',
        wheelSpin: (1 - enter) * 8,
        driverEmotion: 'focused',
        t,
        helpers,
      });

      drawFloatingHeadline(c, 'NO WEIGHT SCALES', 'HIDDEN UNDERGROUND SENSOR', 142, palette, enter, '#38BDF8');
      return;
    }

    // SCENE 1: Full-Bleed Top-Down Bird's-Eye Street — Saw-Cut Asphalt Rectangles & Buried Copper Coil
    if (scIdx === 1) {
      // Full-bleed dark asphalt surface
      c.fillStyle = '#131A26';
      c.fillRect(0, 0, W, H);
      const rng = makeRng(2291);
      for (let i = 0; i < 260; i++) {
        c.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.18)';
        c.fillRect(rng() * W, rng() * H, 4, 4);
      }

      // Right concrete sidewalk curb
      c.fillStyle = '#1E293B';
      c.fillRect(905, 0, 175, H);
      c.fillStyle = '#475569';
      c.fillRect(892, 0, 16, H);

      // Double yellow centerline on left edge
      c.fillStyle = '#F59E0B';
      c.fillRect(88, 0, 18, H);
      c.fillRect(122, 0, 18, H);

      // Thick white zebra crosswalk + stop bar across upper road
      c.fillStyle = 'rgba(241, 245, 249, 0.85)';
      c.fillRect(160, 410, 710, 42);
      for (let x = 185; x < 840; x += 126) {
        c.fillStyle = 'rgba(241, 245, 249, 0.55)';
        c.fillRect(x, 145, 76, 220);
      }

      // Black tar-sealed octagonal saw-cut groove in center of lane
      const lx = 265, ly = 560, lw = 480, lh = 760, ch = 72;
      c.strokeStyle = '#05080F';
      c.lineWidth = 34;
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(lx + ch, ly); c.lineTo(lx + lw - ch, ly);
      c.lineTo(lx + lw, ly + ch); c.lineTo(lx + lw, ly + lh - ch);
      c.lineTo(lx + lw - ch, ly + lh); c.lineTo(lx + ch, ly + lh);
      c.lineTo(lx, ly + lh - ch); c.lineTo(lx, ly + ch);
      c.closePath();
      c.stroke();

      // Lead-in saw-cut trench running straight to the right sidewalk curb
      c.beginPath();
      c.moveTo(lx + lw, ly + lh * 0.5); c.lineTo(935, ly + lh * 0.5);
      c.stroke();

      // X-Ray reveal of 4 glowing coiled copper wire turns inside the tar groove!
      const xray = easeOutCubic(clamp((p - 0.14) / 0.35, 0, 1));
      if (xray > 0.02) {
        c.save();
        c.globalAlpha = xray;
        for (let k = 0; k < 4; k++) {
          const ins = (k - 1.5) * 7;
          c.strokeStyle = k % 2 === 0 ? '#F59E0B' : '#EA8C55';
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(lx + ch, ly + ins); c.lineTo(lx + lw - ch, ly + ins);
          c.lineTo(lx + lw - ins, ly + ch); c.lineTo(lx + lw - ins, ly + lh - ch);
          c.lineTo(lx + lw - ch, ly + lh - ins); c.lineTo(lx + ch, ly + lh - ins);
          c.lineTo(lx + ins, ly + lh - ch); c.lineTo(lx + ins, ly + ch);
          c.closePath();
          c.stroke();
        }
        // Glowing copper lead-in feed to roadside controller
        c.strokeStyle = '#F59E0B';
        c.lineWidth = 8;
        c.beginPath(); c.moveTo(lx + lw, ly + lh * 0.5); c.lineTo(960, ly + lh * 0.5); c.stroke();

        // Electric AC sparks racing around the copper rectangle!
        for (let s = 0; s < 6; s++) {
          const u = ((t * 0.55 + s / 6) % 1);
          const perim = u * 4;
          let px, py;
          if (perim < 1) { px = lx + perim * lw; py = ly; }
          else if (perim < 2) { px = lx + lw; py = ly + (perim - 1) * lh; }
          else if (perim < 3) { px = lx + lw - (perim - 2) * lw; py = ly + lh; }
          else { px = lx; py = ly + lh - (perim - 3) * lh; }
          const g = c.createRadialGradient(px, py, 2, px, py, 32);
          g.addColorStop(0, '#FFFFFF');
          g.addColorStop(0.35, '#38BDF8');
          g.addColorStop(1, 'rgba(56,189,248,0)');
          c.fillStyle = g;
          c.beginPath(); c.arc(px, py, 32, 0, Math.PI * 2); c.fill();
        }

        // Architectural road-chalk style callout inside the loop (NO box!)
        c.fillStyle = '#FBBF24';
        c.font = '900 44px "JetBrains Mono", monospace';
        c.textAlign = 'center';
        c.fillText('COPPER COIL', lx + lw / 2, ly + lh / 2 - 14);
        c.fillStyle = '#38BDF8';
        c.font = '800 28px "JetBrains Mono", monospace';
        c.fillText('2 INCHES BELOW ASPHALT', lx + lw / 2, ly + lh / 2 + 34);
        c.restore();
      }

      drawFloatingHeadline(c, 'SAW-CUT GROOVE', 'HIDES COILED COPPER WIRE', 122, palette, enter, '#FBBF24');
      return;
    }

    // SCENE 2: Full-Bleed Asphalt Cross-Section Cutaway — 200 kHz AC Current & Rising Magnetic Field Arches
    if (scIdx === 2) {
      drawNightSkyAndCity(c, 1020, 'navy', t);
      drawAsphaltCutaway(c, 1020, 540, t, '#F59E0B', '#38BDF8');

      // Towering glowing 3D cyan magnetic flux field arches rising out of the road!
      drawMagneticArches(c, 540, 1020, 6, 470, 580, t, '#38BDF8', 1.0);

      // Subtle rising electromagnetic flux particles
      for (let i = 0; i < 16; i++) {
        const px = 220 + ((i * 89 + 41) % 640);
        const py = 1010 - ((t * 110 + i * 73) % 620);
        const op = clamp(1 - (1010 - py) / 620, 0, 0.85);
        c.fillStyle = `rgba(56, 189, 248, ${op.toFixed(2)})`;
        c.beginPath(); c.arc(px, py, 4.5, 0, Math.PI * 2); c.fill();
      }

      // Live borderless oscillating 200 kHz AC sine wave floating softly across upper-mid sky
      c.save();
      c.strokeStyle = '#38BDF8';
      c.lineWidth = 6;
      c.beginPath();
      for (let x = 140; x <= 940; x += 8) {
        const y = 370 + Math.sin((x * 0.032) - t * 12) * 34;
        if (x === 140) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.restore();

      drawFloatingHeadline(c, '200 kHz FIELD', 'INVISIBLE MAGNETIC LOOP', 175, palette, enter, '#38BDF8');
      return;
    }

    // SCENE 3: Full-Bleed Car Rolling Over Cutaway Copper Loop + Swirling Golden Eddy Currents!
    if (scIdx === 3) {
      drawNightSkyAndCity(c, 1020, 'navy', t);
      drawAsphaltCutaway(c, 1020, 540, t, '#F59E0B', '#FBBF24');

      // Car smoothly glides from left until its steel engine/chassis sits right over the coil!
      const driveP = easeOutCubic(clamp(p / 0.55, 0, 1));
      const carX = 80 + driveP * 440; // arrives at 520 directly over x=540 coil!
      const overLoop = clamp((carX - 280) / 240, 0, 1);

      // Magnetic field arches visibly compress as the car's steel chassis absorbs flux!
      drawMagneticArches(c, 540, 1020, 5, 420, 380, t, overLoop > 0.5 ? '#FBBF24' : '#38BDF8', 1.0 - overLoop * 0.45);

      // Detailed side-profile car with translucent X-ray metallic chassis
      drawDetailedSedan(c, carX, 1022, 1.38, {
        rim: overLoop > 0.5 ? '#FBBF24' : '#38BDF8',
        wheelSpin: driveP * 14,
        xrayChassis: true,
        driverEmotion: 'confident',
        t,
        helpers,
      });

      // Swirling golden Eddy Current vortices inside the car's metallic engine/undercarriage!
      if (overLoop > 0.15) {
        c.save();
        c.globalAlpha = overLoop;
        for (const [ex, ey, er] of [[carX - 80, 962, 46], [carX + 45, 956, 54], [carX + 185, 935, 62]]) {
          c.save();
          c.translate(ex, ey);
          c.rotate(t * 7.5);
          c.strokeStyle = '#FBBF24';
          c.lineWidth = 6;
          c.setLineDash([28, 14]);
          c.beginPath(); c.arc(0, 0, er, 0, Math.PI * 2); c.stroke();
          c.strokeStyle = '#FFFFFF';
          c.lineWidth = 3;
          c.beginPath(); c.arc(0, 0, er * 0.58, 0, Math.PI * 1.4); c.stroke();
          c.restore();
        }
        c.restore();
      }

      // Live borderless frequency wave in upper sky tightening dramatically as car enters loop!
      const freq = 0.024 + overLoop * 0.048;
      c.save();
      c.strokeStyle = overLoop > 0.5 ? '#FBBF24' : '#38BDF8';
      c.lineWidth = 6.5;
      c.beginPath();
      for (let x = 130; x <= 950; x += 6) {
        const y = 395 + Math.sin(x * freq - t * 14) * 42;
        if (x === 130) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.restore();

      drawFloatingHeadline(
        c,
        overLoop > 0.5 ? 'FREQ SPIKE!' : 'EDDY CURRENTS',
        overLoop > 0.5 ? 'INDUCTANCE DROPS · SIGNAL SENT' : 'SWIRLING INSIDE METAL CHASSIS',
        175,
        palette,
        enter,
        overLoop > 0.5 ? '#FBBF24' : '#38BDF8'
      );
      return;
    }

    // SCENE 4: Full-Bleed Roadside NEMA Signal Controller Cabinet + Traffic Light Flipping RED -> GREEN!
    if (scIdx === 4) {
      const flipped = p >= 0.44;
      drawNightSkyAndCity(c, 1180, flipped ? 'emerald' : 'crimson', t);

      // Wet midnight sidewalk & curb
      c.fillStyle = '#182232';
      c.fillRect(0, 1180, W, H - 1180);
      c.fillStyle = '#334155';
      c.fillRect(0, 1180, W, 16);

      // Tall steel traffic signal pole rising on right-center up to massive close-up signal head
      c.fillStyle = '#1E293B';
      c.strokeStyle = '#64748B';
      c.lineWidth = 4;
      c.fillRect(685, 290, 38, 920);
      c.strokeRect(685, 290, 38, 920);
      // Horizontal mast arm holding signal head
      c.fillRect(590, 440, 120, 26);

      // Underground glowing conduit from road into cabinet -> up the steel pole!
      c.strokeStyle = flipped ? '#10B981' : '#38BDF8';
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(0, 1340); c.lineTo(270, 1340); c.lineTo(270, 1160);
      c.moveTo(390, 1080); c.lineTo(704, 1080); c.lineTo(704, 460);
      c.stroke();

      // Traveling bright electric pulse racing from cabinet up pole to flip the light!
      const pulseFrac = clamp(p / 0.44, 0, 1);
      if (!flipped) {
        const py = 1080 - pulseFrac * 620;
        const pg = c.createRadialGradient(704, py, 4, 704, py, 48);
        pg.addColorStop(0, '#FFFFFF');
        pg.addColorStop(0.4, '#38BDF8');
        pg.addColorStop(1, 'rgba(56,189,248,0)');
        c.fillStyle = pg;
        c.beginPath(); c.arc(704, py, 48, 0, Math.PI * 2); c.fill();
      }

      // Detailed Brushed-Steel Roadside NEMA Traffic Controller Cabinet on concrete pad!
      c.fillStyle = '#475569';
      c.fillRect(104, 1155, 326, 42); // concrete pad
      const cabGrad = c.createLinearGradient(122, 680, 412, 1155);
      cabGrad.addColorStop(0, '#334155');
      cabGrad.addColorStop(1, '#1E293B');
      c.fillStyle = cabGrad;
      c.strokeStyle = flipped ? '#10B981' : '#94A3B8';
      c.lineWidth = 5;
      c.beginPath(); c.roundRect(124, 685, 286, 470, 14); c.fill(); c.stroke();

      // Open interior electronics rack inside controller cabinet
      c.fillStyle = '#0A1220';
      c.fillRect(150, 725, 234, 395);
      for (let r = 0; r < 5; r++) {
        const ry = 745 + r * 72;
        c.fillStyle = '#162235';
        c.fillRect(166, ry, 202, 52);
        // Blinking controller LEDs
        for (let l = 0; l < 4; l++) {
          const lit = ((Math.floor(t * 6) + r + l) % 3) === 0;
          c.fillStyle = flipped ? (lit ? '#10B981' : '#065F46') : (l === 0 ? '#EF4444' : lit ? '#38BDF8' : '#1E3A5F');
          c.beginPath(); c.arc(190 + l * 28, ry + 26, 7, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#334155';
        c.fillRect(306, ry + 14, 46, 24);
      }

      // Massive Hero Traffic Light Head flipping RED -> GREEN!
      drawTrafficLightHead(c, 704, 570, 1.55, flipped ? 'green' : 'red', t);

      drawFloatingHeadline(
        c,
        flipped ? 'GREEN IN 50 MS' : 'SIGNAL DETECTED',
        flipped ? 'CONTROLLER FLIPS YOUR LIGHT' : 'ROADSIDE BOX READS FREQUENCY',
        165,
        palette,
        enter,
        flipped ? '#10B981' : '#38BDF8'
      );
      return;
    }

    // SCENE 5: Full-Bleed Night Intersection — Rim-Lit Cyclist on Carbon-Fiber Bike Stuck at Red Light!
    if (scIdx === 5) {
      drawNightSkyAndCity(c, 920, 'crimson', t);

      // Dark asphalt street bathed in crimson red-light reflections
      const road = c.createLinearGradient(0, 920, 0, H);
      road.addColorStop(0, '#161422');
      road.addColorStop(0.5, '#121520');
      road.addColorStop(1, '#090B12');
      c.fillStyle = road;
      c.fillRect(0, 920, W, H - 920);

      // Overhead gantry + stubborn RED traffic light glowing brightly
      c.strokeStyle = '#334155';
      c.lineWidth = 20;
      c.beginPath(); c.moveTo(975, 1340); c.lineTo(975, 290); c.lineTo(240, 290); c.stroke();
      drawTrafficLightHead(c, 770, 445, 0.92, 'red', t);

      // Saw-cut loop outline under the bike + undisturbed magnetic arches passing right through carbon frame!
      c.strokeStyle = '#06080E';
      c.lineWidth = 14;
      c.beginPath();
      c.moveTo(220, 1265); c.lineTo(750, 1265); c.lineTo(815, 1385); c.lineTo(155, 1385); c.closePath();
      c.stroke();
      c.strokeStyle = 'rgba(245, 158, 11, 0.55)';
      c.lineWidth = 4;
      c.stroke();

      // Undisturbed cyan magnetic arches sailing straight through the non-metallic bike!
      drawMagneticArches(c, 485, 1320, 4, 290, 310, t, '#38BDF8', 1.0);

      // Rim-lit exasperated Stickadox cyclist straddling detailed carbon-fiber road bike!
      drawRoadBikeAndCyclist(c, 470, 1320, 1.24, {
        rim: '#EF4444',
        emotion: 'frustrated',
        waveHand: true,
        wheelSpin: 0,
        t,
        helpers,
      });

      drawFloatingHeadline(c, 'ZERO METAL', 'CARBON BIKES STAY INVISIBLE', 155, palette, enter, '#EF4444');
      return;
    }

    // SCENE 6: Full-Bleed Low-Angle Pro-Tip Close-Up — Bike Wheel Rim Aligning on Saw-Cut Wire Groove!
    if (scIdx === 6) {
      const triggered = p >= 0.45;
      drawNightSkyAndCity(c, 920, triggered ? 'emerald' : 'navy', t);

      // Distant blurred-feel night traffic light in upper right flipping RED -> GREEN!
      c.strokeStyle = '#273549';
      c.lineWidth = 12;
      c.beginPath(); c.moveTo(910, 960); c.lineTo(910, 340); c.lineTo(760, 340); c.stroke();
      drawTrafficLightHead(c, 815, 455, 0.72, triggered ? 'green' : 'red', t);

      // Close-up foreground road surface + huge glowing saw-cut copper wire groove!
      c.fillStyle = '#121926';
      c.fillRect(0, 920, W, H - 920);
      c.fillStyle = '#06090F';
      c.fillRect(0, 1185, W, 38);
      // Glowing copper conductor inside groove
      c.strokeStyle = triggered ? '#10B981' : '#F59E0B';
      c.lineWidth = 10;
      c.beginPath(); c.moveTo(0, 1204); c.lineTo(W, 1204); c.stroke();

      // Traveling emerald trigger wave down groove once aligned!
      if (triggered) {
        const waveX = 520 + ((p - 0.45) / 0.55) * 620;
        const wg = c.createRadialGradient(waveX, 1204, 6, waveX, 1204, 110);
        wg.addColorStop(0, '#FFFFFF');
        wg.addColorStop(0.4, '#10B981');
        wg.addColorStop(1, 'rgba(16,185,129,0)');
        c.fillStyle = wg;
        c.beginPath(); c.arc(waveX, 1204, 110, 0, Math.PI * 2); c.fill();
      }

      // Giant Hero Close-Up of Bicycle Front Wheel rolling directly onto the saw-cut groove!
      const alignP = easeOutCubic(clamp(p / 0.45, 0, 1));
      const wheelX = 320 + alignP * 200; // rolls onto x=520 right on the glowing seam!
      const wheelY = 985;
      const wheelR = 215;

      c.save();
      c.translate(wheelX, wheelY);
      // Tire & metal alloy rim
      c.strokeStyle = '#0B111C';
      c.lineWidth = 34;
      c.beginPath(); c.arc(0, 0, wheelR, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = triggered ? '#10B981' : '#38BDF8';
      c.lineWidth = 12;
      c.beginPath(); c.arc(0, 0, wheelR - 20, 0, Math.PI * 2); c.stroke();

      // Rotating spokes
      c.rotate(alignP * 3.2);
      c.strokeStyle = '#E2E8F0';
      c.lineWidth = 4;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * (wheelR - 22), Math.sin(a) * (wheelR - 22)); c.stroke();
      }
      c.fillStyle = '#F8FAFC';
      c.beginPath(); c.arc(0, 0, 22, 0, Math.PI * 2); c.fill();
      c.restore();

      // Carbon fork holding the wheel
      c.strokeStyle = '#334155';
      c.lineWidth = 26;
      c.lineCap = 'round';
      c.beginPath(); c.moveTo(wheelX, wheelY); c.lineTo(wheelX - 110, wheelY - 340); c.stroke();

      // Golden-emerald eddy spark ring flaring right where the metal rim meets the groove!
      if (triggered) {
        for (let r = 1; r <= 3; r++) {
          const rad = ((t * 140 + r * 48) % 150) + 22;
          c.strokeStyle = r % 2 === 0 ? '#FBBF24' : '#10B981';
          c.lineWidth = 5;
          c.globalAlpha = clamp(1 - rad / 172, 0, 0.95);
          c.beginPath(); c.arc(wheelX, 1204, rad, 0, Math.PI * 2); c.stroke();
        }
        c.globalAlpha = 1;
      }

      // Rim-lit Cyclist breakthrough reaction peeking cleanly on upper-left!
      drawRimHead(c, 225, 515, 78, {
        rim: triggered ? '#10B981' : '#FBBF24',
        emotion: triggered ? 'breakthrough' : 'focused',
        helmet: '#38BDF8',
        lookX: 16,
        lookY: -4,
        t,
      });

      drawFloatingHeadline(
        c,
        triggered ? 'LOOP TRIGGERED!' : 'PARK ON THE CUT',
        triggered ? 'STRONGEST MAGNETIC EDGE' : 'ALIGN WHEEL WITH WIRE GROOVE',
        155,
        palette,
        enter,
        triggered ? '#10B981' : '#FBBF24'
      );
      return;
    }

    // SCENE 7: Full-Bleed Finale — Car & Cyclist Cruising Through Green Light Under Glowing Night City!
    drawNightSkyAndCity(c, 920, 'emerald', t);

    const roadFin = c.createLinearGradient(0, 920, 0, H);
    roadFin.addColorStop(0, '#0D1E26');
    roadFin.addColorStop(0.4, '#11222C');
    roadFin.addColorStop(1, '#081018');
    c.fillStyle = roadFin;
    c.fillRect(0, 920, W, H - 920);

    // Emerald floor light pool reflection
    const gPool = c.createRadialGradient(540, 1120, 20, 540, 1120, 520);
    gPool.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
    gPool.addColorStop(1, 'rgba(16, 185, 129, 0)');
    c.fillStyle = gPool;
    c.fillRect(0, 920, W, 620);

    // Overhead gantry with blazing EMERALD GREEN traffic light!
    c.strokeStyle = '#334155';
    c.lineWidth = 22;
    c.beginPath(); c.moveTo(960, 1340); c.lineTo(960, 290); c.lineTo(200, 290); c.stroke();
    drawTrafficLightHead(c, 540, 440, 0.96, 'green', t);

    // Glowing emerald-cyan subterranean copper loop beneath the cruising traffic
    c.strokeStyle = 'rgba(16, 185, 129, 0.72)';
    c.lineWidth = 6;
    c.setLineDash([16, 10]);
    c.beginPath();
    c.moveTo(190, 1275); c.lineTo(650, 1275); c.lineTo(700, 1390); c.lineTo(140, 1390); c.closePath();
    c.stroke();
    c.setLineDash([]);

    // Car & Cyclist smoothly cruising forward through the green light!
    const cruise = easeOutCubic(clamp(p, 0, 1));
    drawDetailedSedan(c, 420 + cruise * 260, 1260, 0.94, {
      rim: '#10B981',
      wheelSpin: t * 10,
      driverEmotion: 'breakthrough',
      t,
      helpers,
    });
    drawRoadBikeAndCyclist(c, 180 + cruise * 340, 1375, 0.88, {
      rim: '#10B981',
      emotion: 'breakthrough',
      waveHand: false,
      wheelSpin: t * 11,
      t,
      helpers,
    });

    // Subtle rising golden-emerald sparks across the night sky
    for (let i = 0; i < 18; i++) {
      const sx = 90 + ((i * 137) % 900);
      const sy = 1320 - ((t * 95 + i * 83) % 980);
      c.fillStyle = i % 2 === 0 ? 'rgba(16,185,129,0.65)' : 'rgba(251,191,36,0.58)';
      c.beginPath(); c.arc(sx, sy, 3.8, 0, Math.PI * 2); c.fill();
    }

    drawFloatingHeadline(c, 'ELECTROMAGNETISM', 'SILENTLY READING EVERY STREET', 148, palette, enter, '#10B981');
  }

  window.FACTECK_CUSTOM_SCENE = { renderScene };
})();
