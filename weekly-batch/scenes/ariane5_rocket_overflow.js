/**
 * FACTECK v8.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: "How One Number Overflow Destroyed A $370 Million Rocket #shorts"
 * Palette: T01 Obsidian & Burnished Gold (#0D0F14 / #181C24 / #F5B942 + #FFF5E1)
 *
 * ZERO generic boxed widgets. ZERO 3-box skeleton. 100% literal Ariane 5 aerospace artwork!
 */
(() => {
  const W = 1080, H = 1920;

  function makeRng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function drawObsidianSky(c, horizonY, mode = 'dusk', t = 0) {
    const g = c.createLinearGradient(0, 0, 0, horizonY);
    if (mode === 'space') {
      g.addColorStop(0, '#05070B');
      g.addColorStop(0.6, '#0C111C');
      g.addColorStop(1, '#1A2639');
    } else if (mode === 'fire') {
      g.addColorStop(0, '#0B0B10');
      g.addColorStop(0.55, '#241214');
      g.addColorStop(1, '#3D1914');
    } else if (mode === 'dawn') {
      g.addColorStop(0, '#0A0D14');
      g.addColorStop(0.55, '#1D1814');
      g.addColorStop(1, '#3B2816');
    } else {
      g.addColorStop(0, '#090B10');
      g.addColorStop(0.6, '#141820');
      g.addColorStop(1, '#261E18');
    }
    c.fillStyle = g;
    c.fillRect(0, 0, W, horizonY + 12);

    const rng = makeRng(1996);
    for (let i = 0; i < 46; i++) {
      const sx = rng() * W;
      const sy = 36 + rng() * (horizonY * 0.65);
      const tw = 0.3 + 0.5 * Math.sin(t * 2.4 + i);
      c.fillStyle = `rgba(255, 245, 225, ${tw.toFixed(2)})`;
      c.beginPath(); c.arc(sx, sy, 1.3 + rng() * 1.8, 0, Math.PI * 2); c.fill();
    }
  }

  // Detailed Ariane 5 Rocket (Orange Cryogenic Core + Twin White Solid Boosters + Payload Fairing + Flame!)
  function drawAriane5Rocket(c, cx, cy, scale, opts = {}) {
    const {
      tiltRad = 0,
      nozzleDeflectRad = 0,
      flamePower = 1.0,
      boosterSplit = 0, // 0..1 tear-apart separation!
      t = 0,
      rim = '#F5B942',
    } = opts;

    c.save();
    c.translate(cx, cy);
    c.rotate(tiltRad);
    c.scale(scale, scale);

    // Fiery exhaust plumes beneath core + twin boosters
    if (flamePower > 0.05) {
      const flick = 0.88 + 0.12 * Math.sin(t * 28);
      for (const [fx, fy, fw, fh] of [
        [-68 - boosterSplit * 45, 196, 36, 220 * flamePower * flick],
        [68 + boosterSplit * 45, 196, 36, 220 * flamePower * flick],
        [0, 205, 44, 270 * flamePower * flick],
      ]) {
        c.save();
        c.translate(fx, fy);
        c.rotate(nozzleDeflectRad);
        const fl = c.createLinearGradient(0, 0, 0, fh);
        fl.addColorStop(0, '#FFFFFF');
        fl.addColorStop(0.22, '#FDE047');
        fl.addColorStop(0.55, '#F97316');
        fl.addColorStop(1, 'rgba(239, 68, 68, 0)');
        c.fillStyle = fl;
        c.beginPath();
        c.moveTo(-fw * 0.6, 0);
        c.quadraticCurveTo(-fw * 0.9, fh * 0.45, 0, fh);
        c.quadraticCurveTo(fw * 0.9, fh * 0.45, fw * 0.6, 0);
        c.closePath();
        c.fill();
        c.restore();
      }
    }

    // Twin White Solid Rocket Boosters (EAP P241)
    for (const side of [-1, 1]) {
      c.save();
      c.translate(side * (68 + boosterSplit * 48), boosterSplit * 22);
      c.rotate(side * boosterSplit * 0.32);

      // Booster nosecone
      c.fillStyle = '#E2E8F0';
      c.strokeStyle = '#334155';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(-22, -78); c.quadraticCurveTo(0, -142, 22, -78); c.closePath();
      c.fill(); c.stroke();

      // Booster cylinder body
      const bGrad = c.createLinearGradient(-22, 0, 22, 0);
      bGrad.addColorStop(0, '#CBD5E1');
      bGrad.addColorStop(0.5, '#F8FAFC');
      bGrad.addColorStop(1, '#94A3B8');
      c.fillStyle = bGrad;
      c.fillRect(-22, -78, 44, 248);
      c.strokeRect(-22, -78, 44, 248);

      // Orange/dark striping bands
      c.fillStyle = '#0F172A';
      c.fillRect(-22, -40, 44, 14);
      c.fillStyle = '#EA580C';
      c.fillRect(-22, 118, 44, 18);

      // Gimbaled booster nozzle
      c.save();
      c.translate(0, 170);
      c.rotate(nozzleDeflectRad);
      c.fillStyle = '#334155';
      c.beginPath();
      c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(24, 30); c.lineTo(-24, 30); c.closePath();
      c.fill();
      c.restore();
      c.restore();
    }

    // Iconic Orange-Bronze Cryogenic Core Stage (EPC)
    const coreG = c.createLinearGradient(-40, 0, 40, 0);
    coreG.addColorStop(0, '#9A3412');
    coreG.addColorStop(0.45, '#EA580C');
    coreG.addColorStop(1, '#7C2D12');
    c.fillStyle = coreG;
    c.strokeStyle = rim;
    c.lineWidth = 3;
    c.fillRect(-38, -110, 76, 285);
    c.strokeRect(-38, -110, 76, 285);

    // Core Vulcain Engine Nozzle (gimbaled!)
    c.save();
    c.translate(0, 175);
    c.rotate(nozzleDeflectRad * 1.15);
    c.fillStyle = '#1E293B';
    c.strokeStyle = '#94A3B8';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-20, 0); c.lineTo(20, 0); c.lineTo(32, 34); c.lineTo(-32, 34); c.closePath();
    c.fill(); c.stroke();
    c.restore();

    // Sleek White Upper Payload Fairing (Ogive Nosecone)
    const fairG = c.createLinearGradient(-40, 0, 40, 0);
    fairG.addColorStop(0, '#CBD5E1');
    fairG.addColorStop(0.48, '#FFFFFF');
    fairG.addColorStop(1, '#94A3B8');
    c.fillStyle = fairG;
    c.strokeStyle = rim;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-38, -110);
    c.lineTo(-38, -210);
    c.quadraticCurveTo(-36, -295, 0, -340);
    c.quadraticCurveTo(36, -295, 38, -210);
    c.lineTo(38, -110);
    c.closePath();
    c.fill(); c.stroke();

    // Crisp blue/gold ESA & Ariane 5 fairing emblem markings
    c.fillStyle = '#1D4ED8';
    c.fillRect(-38, -162, 76, 16);
    c.fillStyle = '#F5B942';
    c.font = '900 22px "JetBrains Mono", monospace';
    c.textAlign = 'center';
    c.fillText('A5', 0, -184);

    c.restore();
  }

  function renderScene({ ctx: c, scIdx, t, sceneT, p, palette, helpers }) {
    const { easeOutCubic, clamp, drawFloatingHeadline, drawRimHead } = helpers;
    const enter = easeOutCubic(clamp(sceneT / 0.34, 0, 1));

    // SCENE 0: Full-Bleed Kourou Launchpad Liftoff — Towering Ariane 5 Rising Through Exhaust Clouds!
    if (scIdx === 0) {
      drawObsidianSky(c, 1340, 'dusk', t);

      // Launchpad flame trench & concrete apron
      c.fillStyle = '#12151C';
      c.fillRect(0, 1340, W, H - 1340);
      c.fillStyle = '#252A36';
      c.fillRect(140, 1310, 800, 62);

      // Tall steel umbilical launch tower on left of pad
      c.strokeStyle = '#3F4859';
      c.lineWidth = 10;
      c.strokeRect(185, 490, 118, 825);
      c.lineWidth = 4;
      for (let y = 520; y < 1300; y += 78) {
        c.beginPath();
        c.moveTo(185, y); c.lineTo(303, y + 78);
        c.moveTo(303, y); c.lineTo(185, y + 78);
        c.stroke();
      }
      // Retracting umbilical arms
      c.strokeStyle = '#64748B';
      c.lineWidth = 9;
      for (const ay of [690, 870, 1060]) {
        c.beginPath(); c.moveTo(303, ay); c.lineTo(440 - p * 45, ay); c.stroke();
      }

      // Massive warm exhaust light wash lighting up the launchpad
      const liftoff = easeOutCubic(clamp(p, 0, 1)) * 185;
      const glow = c.createRadialGradient(540, 1290, 30, 540, 1290, 560);
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
      glow.addColorStop(0.35, 'rgba(249, 115, 22, 0.42)');
      glow.addColorStop(1, 'rgba(249, 115, 22, 0)');
      c.fillStyle = glow;
      c.fillRect(0, 740, W, 920);

      // Ariane 5 rising smoothly off the pad!
      drawAriane5Rocket(c, 540, 1020 - liftoff, 1.38, { flamePower: 1.35, t, rim: '#F5B942' });

      // Volumetric billowing golden-ivory exhaust smoke puffs rolling across pad floor
      for (let i = 0; i < 12; i++) {
        const dir = i % 2 === 0 ? -1 : 1;
        const spread = (i * 42 + t * 85) % 440;
        const sx = 540 + dir * spread;
        const sy = 1320 - Math.sin((spread / 440) * Math.PI) * 75 + (i % 3) * 18;
        const sr = 72 + (i % 4) * 24;
        const sg = c.createRadialGradient(sx, sy, 10, sx, sy, sr);
        sg.addColorStop(0, 'rgba(255, 245, 225, 0.65)');
        sg.addColorStop(0.5, 'rgba(245, 185, 66, 0.28)');
        sg.addColorStop(1, 'rgba(24, 28, 36, 0)');
        c.fillStyle = sg;
        c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.fill();
      }

      drawFloatingHeadline(c, '$370 MILLION', 'DESTROYED IN 37 SECONDS · 1996', 165, palette, enter, '#F5B942');
      return;
    }

    // SCENE 1: Full-Bleed Aerospace Engineering Bunker — Copying Ariane 4 Code Straight Into Ariane 5!
    if (scIdx === 1) {
      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0B0E14');
      bg.addColorStop(1, '#161B24');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      // Subtle architectural gold drafting grid across full wall
      c.strokeStyle = 'rgba(245, 185, 66, 0.08)';
      c.lineWidth = 1.5;
      for (let x = 0; x <= W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1340); c.stroke(); }
      for (let y = 0; y <= 1340; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

      // Left: Older smaller Ariane 4 blueprint silhouette
      c.save();
      c.globalAlpha = 0.72;
      drawAriane5Rocket(c, 260, 810, 0.78, { flamePower: 0, t, rim: '#94A3B8' });
      c.restore();
      c.fillStyle = '#94A3B8';
      c.font = '900 32px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('ARIANE 4', 260, 1085);
      c.font = '700 22px "JetBrains Mono", monospace';
      c.fillText('OLDER · SLOWER', 260, 1120);

      // Right: Towering new Ariane 5 rocket
      drawAriane5Rocket(c, 810, 740, 1.12, { flamePower: 0, t, rim: '#F5B942' });
      c.fillStyle = '#F5B942';
      c.font = '900 34px "JetBrains Mono", monospace';
      c.fillText('ARIANE 5', 810, 1085);
      c.font = '700 22px "JetBrains Mono", monospace';
      c.fillText('10 YEARS · NEW', 810, 1120);

      // Glowing golden code stream bridge copying old V4 software straight into Ariane 5 nosecone!
      c.strokeStyle = '#F5B942';
      c.lineWidth = 8;
      c.setLineDash([18, 12]);
      c.lineDashOffset = -t * 140;
      c.beginPath();
      c.moveTo(310, 620);
      c.quadraticCurveTo(540, 490, 760, 560);
      c.stroke();
      c.setLineDash([]);

      // Animated code packet traveling along the bridge
      const u = (t * 0.85) % 1;
      const bx = (1 - u) * (1 - u) * 310 + 2 * (1 - u) * u * 540 + u * u * 760;
      const by = (1 - u) * (1 - u) * 620 + 2 * (1 - u) * u * 490 + u * u * 560;
      c.fillStyle = '#FFF5E1';
      c.beginPath(); c.arc(bx, by, 13, 0, Math.PI * 2); c.fill();

      c.fillStyle = '#FFF5E1';
      c.font = '900 26px "JetBrains Mono", monospace';
      c.fillText('COPY OLD CODE', 540, 520);

      // Dark bunker floor + two rim-lit aerospace engineers discussing in foreground
      c.fillStyle = '#090B0F';
      c.fillRect(0, 1310, W, H - 1310);
      c.fillStyle = '#F5B942';
      c.fillRect(0, 1308, W, 4);

      for (const [ex, flip, roleCol, emo] of [[370, 1, '#38BDF8', 'focused'], [700, -1, '#F5B942', 'confident']]) {
        c.save();
        c.translate(ex, 1310);
        // Shoulders & lab jacket silhouette
        c.fillStyle = '#1E2430';
        c.strokeStyle = roleCol;
        c.lineWidth = 4;
        c.beginPath(); c.roundRect(-42, -165, 84, 165, [28, 28, 0, 0]); c.fill(); c.stroke();
        drawRimHead(c, 0, -210, 46, { rim: roleCol, emotion: emo, glasses: true, lookX: flip * 8, t });
        c.restore();
      }

      drawFloatingHeadline(c, '10 YEARS BUILT', 'REUSED OLD ROCKET CODE', 165, palette, enter, '#F5B942');
      return;
    }

    // SCENE 2: Full-Bleed Supersonic Upper-Atmosphere Ascent — Steep Accelerating Trajectory!
    if (scIdx === 2) {
      drawObsidianSky(c, H, 'space', t);

      // Curved glowing golden-blue Earth atmosphere horizon at bottom
      const earthG = c.createRadialGradient(540, 2450, 920, 540, 2450, 1320);
      earthG.addColorStop(0, '#0F223A');
      earthG.addColorStop(0.75, '#1E3A5F');
      earthG.addColorStop(0.92, 'rgba(245, 185, 66, 0.55)');
      earthG.addColorStop(1, 'rgba(245, 185, 66, 0)');
      c.fillStyle = earthG;
      c.beginPath(); c.arc(540, 2450, 1320, 0, Math.PI * 2); c.fill();

      // Sweeping incandescent rocket exhaust trail curving diagonally across the sky
      const climb = easeOutCubic(clamp(p, 0, 1));
      const rx = 270 + climb * 380;
      const ry = 1140 - climb * 440;

      const trailG = c.createLinearGradient(120, 1450, rx, ry);
      trailG.addColorStop(0, 'rgba(245, 185, 66, 0)');
      trailG.addColorStop(0.55, 'rgba(249, 115, 22, 0.45)');
      trailG.addColorStop(1, 'rgba(255, 245, 225, 0.92)');
      c.strokeStyle = trailG;
      c.lineWidth = 34;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(90, 1460);
      c.quadraticCurveTo(260, 1180, rx, ry);
      c.stroke();

      // Supersonic aerodynamic Mach shockwave rings peeling off nosecone!
      c.save();
      c.translate(rx, ry);
      c.rotate(0.54);
      for (let r = 0; r < 3; r++) {
        const off = ((t * 120 + r * 55) % 160);
        c.strokeStyle = `rgba(255, 245, 225, ${clamp(0.55 - off / 280, 0, 0.55).toFixed(2)})`;
        c.lineWidth = 4;
        c.beginPath();
        c.arc(0, -240 + off, 55 + off * 0.65, Math.PI * 1.15, Math.PI * 1.85);
        c.stroke();
      }
      c.restore();

      // Ariane 5 climbing fast at 31-degree angle!
      drawAriane5Rocket(c, rx, ry, 1.05, { tiltRad: 0.54, flamePower: 1.5, t, rim: '#F5B942' });

      // Live T+ clock & surging horizontal velocity vector arrow drawn in open space
      const sec = Math.round(12 + climb * 24);
      c.fillStyle = '#F5B942';
      c.font = '900 44px "JetBrains Mono", monospace';
      c.textAlign = 'left';
      c.fillText(`T + 00:${sec}`, 88, 430);
      c.fillStyle = '#FFF5E1';
      c.font = '800 28px "JetBrains Mono", monospace';
      c.fillText(`SIDEWAYS SPEED >>>`, 88, 478);

      drawFloatingHeadline(c, 'MUCH FASTER', 'HORIZONTAL VELOCITY SURGING', 175, palette, enter, '#F5B942');
      return;
    }

    // SCENE 3: Full-Bleed Inside Ariane 5 Flight Computer (64-Bit Float Overflowing 16-Bit 32,767 Limit!)
    if (scIdx === 3) {
      const crashed = p >= 0.48;
      // Dark aerospace circuit-board full-bleed background
      c.fillStyle = crashed ? '#1A0D11' : '#0B0F17';
      c.fillRect(0, 0, W, H);

      // Full-bleed golden PCB traces radiating across the entire 1080x1920 background
      c.strokeStyle = crashed ? 'rgba(239,68,68,0.22)' : 'rgba(245,185,66,0.16)';
      c.lineWidth = 4;
      for (let i = 0; i < 14; i++) {
        const y = 260 + i * 95;
        c.beginPath();
        c.moveTo(0, y); c.lineTo(180 + (i % 3) * 80, y);
        c.lineTo(240 + (i % 3) * 80, y + 40); c.lineTo(W, y + 40);
        c.stroke();
      }

      // Upper 64-BIT FLOAT Register (huge wide golden bar) pouring down into tiny 16-BIT INT slot!
      const val = Math.round(28400 + easeOutCubic(clamp(p / 0.52, 0, 1)) * 6800);
      c.fillStyle = 'rgba(24, 28, 36, 0.92)';
      c.strokeStyle = '#F5B942';
      c.lineWidth = 5;
      c.beginPath(); c.roundRect(84, 410, 912, 230, 22); c.fill(); c.stroke();

      c.fillStyle = '#F5B942';
      c.font = '800 28px "JetBrains Mono", monospace';
      c.textAlign = 'left';
      c.fillText('64-BIT FLOAT REGISTER (VELOCITY)', 124, 466);
      c.fillStyle = '#FFF5E1';
      c.font = '900 96px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText(`${val.toLocaleString()}.84`, W / 2, 576);

      // Downward funneling data arrow into tiny 16-bit box
      c.strokeStyle = crashed ? '#EF4444' : '#F5B942';
      c.lineWidth = 10;
      c.beginPath(); c.moveTo(540, 645); c.lineTo(540, 800); c.stroke();
      c.fillStyle = crashed ? '#EF4444' : '#F5B942';
      c.beginPath(); c.moveTo(540, 822); c.lineTo(516, 782); c.lineTo(564, 782); c.closePath(); c.fill();

      // Tiny narrow 16-BIT SIGNED INTEGER Slot (Max 32,767) cracking violently on overflow!
      c.fillStyle = crashed ? 'rgba(127, 29, 29, 0.88)' : 'rgba(24, 28, 36, 0.94)';
      c.strokeStyle = crashed ? '#EF4444' : '#38BDF8';
      c.lineWidth = 7;
      c.beginPath(); c.roundRect(235, 835, 610, 250, 20); c.fill(); c.stroke();

      c.fillStyle = crashed ? '#FCA5A5' : '#38BDF8';
      c.font = '800 26px "JetBrains Mono", monospace';
      c.fillText('16-BIT INTEGER BOX (MAX 32,767)', W / 2, 892);

      c.fillStyle = crashed ? '#EF4444' : '#FFFFFF';
      c.font = '900 76px "JetBrains Mono", monospace';
      c.fillText(crashed ? 'OVERFLOW!' : `${Math.min(val, 32767).toLocaleString()}`, W / 2, 995);

      // Crisp shattering fracture cracks & red sparks bursting out of the 16-bit box!
      if (crashed) {
        c.strokeStyle = '#FFFFFF';
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(235, 920); c.lineTo(340, 960); c.lineTo(290, 1020);
        c.moveTo(845, 890); c.lineTo(720, 945); c.lineTo(785, 1040);
        c.moveTo(540, 1085); c.lineTo(585, 1185); c.moveTo(540, 1085); c.lineTo(475, 1165);
        c.stroke();

        // Shocked rim-lit engineer reacting below the overflowing register!
        drawRimHead(c, 540, 1300, 74, { rim: '#EF4444', emotion: 'shocked', glasses: true, lookY: -12, t });
      }

      drawFloatingHeadline(
        c,
        crashed ? 'OVERFLOW > 32,767' : '64-BIT TO 16-BIT',
        crashed ? 'FLIGHT COMPUTER CRASHED AT T+36.7S' : 'STUFFING HUGE NUMBER IN TINY BOX',
        168,
        palette,
        enter,
        crashed ? '#EF4444' : '#F5B942'
      );
      return;
    }

    // SCENE 4: Full-Bleed Cutaway Inside Rocket Nosecone — Twin Main & Backup SRI Computers Dying 50ms Apart!
    if (scIdx === 4) {
      drawObsidianSky(c, H, 'space', t);

      // Giant sleek rocket nosecone hull cutaway framing the entire full-bleed viewport!
      c.fillStyle = '#141923';
      c.strokeStyle = '#64748B';
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(95, H);
      c.lineTo(95, 620);
      c.quadraticCurveTo(115, 220, 540, 95);
      c.quadraticCurveTo(965, 220, 985, 620);
      c.lineTo(985, H);
      c.closePath();
      c.fill();
      c.stroke();

      // Interior structural bulkheads
      c.strokeStyle = 'rgba(245, 185, 66, 0.18)';
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(110, 1180); c.lineTo(970, 1180); c.stroke();

      const dead1 = p >= 0.25;
      const dead2 = p >= 0.48;

      // Twin Avionics Hardware Units: SRI-1 (BACKUP) & SRI-2 (MAIN)
      for (const [bx, label, sub, isDead] of [
        [200, 'SRI-1', 'BACKUP', dead1],
        [580, 'SRI-2', 'MAIN', dead2],
      ]) {
        c.fillStyle = isDead ? '#2B1014' : '#11221C';
        c.strokeStyle = isDead ? '#EF4444' : '#10B981';
        c.lineWidth = 7;
        c.beginPath(); c.roundRect(bx, 590, 300, 420, 20); c.fill(); c.stroke();

        // Hardware rack vents & status bars
        c.fillStyle = '#FFFFFF';
        c.font = '900 44px "JetBrains Mono", monospace';
        c.textAlign = 'center';
        c.fillText(label, bx + 150, 665);
        c.fillStyle = isDead ? '#FCA5A5' : '#6EE7B7';
        c.font = '800 24px "JetBrains Mono", monospace';
        c.fillText(sub, bx + 150, 704);

        // Status screen inside each computer
        c.fillStyle = '#070A10';
        c.fillRect(bx + 32, 745, 236, 140);
        c.fillStyle = isDead ? '#EF4444' : '#10B981';
        c.font = '900 34px "JetBrains Mono", monospace';
        c.fillText(isDead ? 'HALTED' : 'ONLINE', bx + 150, 818);
        c.font = '700 20px "JetBrains Mono", monospace';
        c.fillText(isDead ? 'ERR: 0x7FFF' : 'CODE V4 OK', bx + 150, 858);

        // Electric failure sparks arcing off dead hardware
        if (isDead) {
          c.strokeStyle = '#FBBF24';
          c.lineWidth = 4;
          c.beginPath();
          c.moveTo(bx + 150, 590); c.lineTo(bx + 125, 535); c.lineTo(bx + 168, 500);
          c.moveTo(bx + 260, 620); c.lineTo(bx + 315, 585);
          c.stroke();
        }
      }

      // Red garbage diagnostic data pouring down the central steering bus cable!
      c.strokeStyle = dead2 ? '#EF4444' : '#F5B942';
      c.lineWidth = 12;
      c.beginPath();
      c.moveTo(350, 1010); c.lineTo(350, 1110); c.lineTo(540, 1110);
      c.moveTo(730, 1010); c.lineTo(730, 1110); c.lineTo(540, 1110);
      c.lineTo(540, 1420);
      c.stroke();
      if (dead2) {
        c.fillStyle = '#EF4444';
        c.font = '900 30px "JetBrains Mono", monospace';
        c.textAlign = 'center';
        c.fillText('GARBAGE DATA >>> NOZZLES', 540, 1280);
      }

      drawFloatingHeadline(c, '50 MILLISECONDS', 'BOTH COMPUTERS DIED TOGETHER', 225, palette, enter, '#EF4444');
      return;
    }

    // SCENE 5: Full-Bleed High-Altitude Disaster — Rocket Tilting Hard Sideways & Boosters Ripping Loose!
    if (scIdx === 5) {
      drawObsidianSky(c, H, 'fire', t);

      // High-altitude racing wind / aerodynamic shear streaks
      c.strokeStyle = 'rgba(255, 245, 225, 0.14)';
      c.lineWidth = 4;
      for (let i = 0; i < 16; i++) {
        const wy = ((i * 125 + t * 520) % 1650);
        const wx = (i * 193) % W;
        c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx - 40, wy + 130); c.stroke();
      }

      const tiltProg = easeOutCubic(clamp(p / 0.72, 0, 1));
      const tiltRad = 0.25 + tiltProg * 0.92; // pitches violently sideways!
      const splitProg = clamp((p - 0.45) / 0.45, 0, 1);

      // Glowing crimson aerodynamic stress shockwave slamming against the rocket's side!
      c.save();
      c.translate(540, 860);
      c.rotate(tiltRad);
      const stressG = c.createRadialGradient(-65, -80, 10, -65, -80, 260);
      stressG.addColorStop(0, 'rgba(239, 68, 68, 0.65)');
      stressG.addColorStop(1, 'rgba(239, 68, 68, 0)');
      c.fillStyle = stressG;
      c.beginPath(); c.arc(-65, -80, 260, 0, Math.PI * 2); c.fill();
      c.restore();

      // Ariane 5 pitching violently sideways with nozzles slammed hard over!
      drawAriane5Rocket(c, 540, 880, 1.42, {
        tiltRad,
        nozzleDeflectRad: -0.45,
        flamePower: 1.45,
        boosterSplit: splitProg,
        t,
        rim: '#EF4444',
      });

      // Crisp floating tilt angle readout in open sky
      const deg = Math.round(tiltRad * 57.3);
      c.fillStyle = '#EF4444';
      c.font = '900 48px "JetBrains Mono", monospace';
      c.textAlign = 'left';
      c.fillText(`TILT: ${deg}°`, 82, 430);
      c.fillStyle = '#FCA5A5';
      c.font = '800 26px "JetBrains Mono", monospace';
      c.fillText('NOZZLES SLAMMED HARD-OVER', 82, 474);

      drawFloatingHeadline(c, 'HARD SIDEWAYS', 'AERODYNAMIC FORCES TORE IT APART', 168, palette, enter, '#EF4444');
      return;
    }

    // SCENE 6: Full-Bleed Dramatic Mid-Air Fireball Explosion & Falling Debris + Horrified Director!
    if (scIdx === 6) {
      drawObsidianSky(c, 1380, 'fire', t);

      const exp = easeOutCubic(clamp(p / 0.65, 0.08, 1));
      const bx = 540, by = 710;

      // Expanding outer shockwave rings
      for (let r = 1; r <= 3; r++) {
        const rad = 120 + exp * (310 + r * 115);
        c.strokeStyle = r === 1 ? '#FDE047' : '#EF4444';
        c.lineWidth = 6 - r;
        c.globalAlpha = clamp(0.85 - exp * 0.65, 0.1, 0.85);
        c.beginPath(); c.arc(bx, by, rad, 0, Math.PI * 2); c.stroke();
      }
      c.globalAlpha = 1;

      // Blazing layered mid-air fireball blast!
      const blast = c.createRadialGradient(bx, by, 25, bx, by, 440 * (0.65 + exp * 0.55));
      blast.addColorStop(0, '#FFFFFF');
      blast.addColorStop(0.22, '#FDE047');
      blast.addColorStop(0.50, '#F97316');
      blast.addColorStop(0.78, 'rgba(220, 38, 38, 0.68)');
      blast.addColorStop(1, 'rgba(220, 38, 38, 0)');
      c.fillStyle = blast;
      c.beginPath(); c.arc(bx, by, 460 * (0.65 + exp * 0.55), 0, Math.PI * 2); c.fill();

      // Secondary billowing smoke & fire clouds
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const dist = 85 + exp * 145;
        const fx = bx + Math.cos(a) * dist;
        const fy = by + Math.sin(a) * dist;
        c.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.55)' : 'rgba(253, 224, 71, 0.45)';
        c.beginPath(); c.arc(fx, fy, 75 + (i % 3) * 28, 0, Math.PI * 2); c.fill();
      }

      // Arcing falling debris chunks with smoke trails!
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const spd = 220 + (i % 4) * 95;
        const dx = bx + Math.cos(ang) * spd * exp;
        const dy = by + Math.sin(ang) * spd * exp + exp * exp * 290;
        c.strokeStyle = 'rgba(255, 245, 225, 0.45)';
        c.lineWidth = 5;
        c.beginPath(); c.moveTo(bx + Math.cos(ang) * 90, by + Math.sin(ang) * 90); c.lineTo(dx, dy); c.stroke();
        c.fillStyle = i % 2 === 0 ? '#F8FAFC' : '#EA580C';
        c.save();
        c.translate(dx, dy);
        c.rotate(t * 4 + i);
        c.fillRect(-16, -8, 32, 16);
        c.restore();
      }

      // Mission Control observation window sill + devastated rim-lit Flight Director silhouette in foreground!
      c.fillStyle = '#090B0F';
      c.fillRect(0, 1280, W, H - 1280);
      c.fillStyle = '#EF4444';
      c.fillRect(0, 1278, W, 4);

      c.save();
      c.translate(220, 1290);
      c.fillStyle = '#151922';
      c.strokeStyle = '#EF4444';
      c.lineWidth = 4;
      c.beginPath(); c.roundRect(-55, -145, 110, 155, [34, 34, 0, 0]); c.fill(); c.stroke();
      drawRimHead(c, 0, -198, 56, { rim: '#EF4444', emotion: 'crying', lookX: 12, lookY: -12, t });
      c.restore();

      drawFloatingHeadline(c, 'SELF-DESTRUCT', 'T+39 SECONDS · $370M VAPORIZED', 165, palette, enter, '#EF4444');
      return;
    }

    // SCENE 7: Full-Bleed Dawn Aerospace Finale — Modern Verified Rocket Soaring Straight Into Orbit!
    drawObsidianSky(c, 1340, 'dawn', t);

    // Golden launch horizon glow
    const sunG = c.createRadialGradient(540, 1340, 40, 540, 1340, 640);
    sunG.addColorStop(0, 'rgba(245, 185, 66, 0.42)');
    sunG.addColorStop(1, 'rgba(245, 185, 66, 0)');
    c.fillStyle = sunG;
    c.fillRect(0, 740, W, 720);

    // Clean straight golden contrail soaring upward!
    const soar = easeOutCubic(clamp(p, 0, 1));
    const rocketY = 1040 - soar * 420;
    const beamG = c.createLinearGradient(540, rocketY + 180, 540, 1440);
    beamG.addColorStop(0, 'rgba(255, 245, 225, 0.92)');
    beamG.addColorStop(0.45, 'rgba(245, 185, 66, 0.45)');
    beamG.addColorStop(1, 'rgba(245, 185, 66, 0)');
    c.fillStyle = beamG;
    c.beginPath();
    c.moveTo(516, rocketY + 180); c.lineTo(564, rocketY + 180);
    c.lineTo(630, 1440); c.lineTo(450, 1440);
    c.closePath();
    c.fill();

    // Twin independent verification arcs flanking the rising rocket
    for (const [sx, col, lbl] of [[240, '#F5B942', '64-BIT SAFE'], [840, '#10B981', 'DUAL BACKUP']]) {
      c.strokeStyle = col;
      c.lineWidth = 4;
      c.setLineDash([12, 10]);
      c.beginPath(); c.moveTo(sx, 1280); c.lineTo(sx, 560); c.stroke();
      c.setLineDash([]);
      c.fillStyle = col;
      c.font = '900 24px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText(lbl, sx, 535);
    }

    drawAriane5Rocket(c, 540, rocketY, 1.08, { tiltRad: 0, flamePower: 1.35, t, rim: '#F5B942' });

    // Ground observation deck + two celebrating rim-lit aerospace engineers!
    c.fillStyle = '#0A0D12';
    c.fillRect(0, 1340, W, H - 1340);
    c.fillStyle = '#F5B942';
    c.fillRect(0, 1338, W, 4);

    for (const [ex, col, emo] of [[245, '#F5B942', 'breakthrough'], [835, '#10B981', 'confident']]) {
      c.save();
      c.translate(ex, 1340);
      c.fillStyle = '#181D28';
      c.strokeStyle = col;
      c.lineWidth = 4;
      c.beginPath(); c.roundRect(-42, -155, 84, 155, [28, 28, 0, 0]); c.fill(); c.stroke();
      drawRimHead(c, 0, -200, 46, { rim: col, emotion: emo, hat: col, lookY: -10, t });
      c.restore();
    }

    drawFloatingHeadline(c, '1 LINE OF CODE', 'REWRITTEN SPACE ENGINEERING', 165, palette, enter, '#F5B942');
  }

  window.FACTECK_CUSTOM_SCENE = { renderScene };
})();
