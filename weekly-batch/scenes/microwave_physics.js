/**
 * FACTECK v8.0 — Dedicated Full-Bleed 1080x1920 Custom Scene Module
 * Video: "How Microwave Ovens Heat Food Without Melting The Plate #shorts"
 * Palette: T10 Dark Plum & Warm Peach (#140F1C / #221930 / #FB923C + #F3E8FF)
 *
 * ZERO generic boxed widgets. ZERO 3-box skeleton. ZERO recycled assets from Ariane 5 or Traffic Lights!
 */
(() => {
  const W = 1080, H = 1920;

  function makeRng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function drawPlumKitchenBg(c, counterY = 1230, warmGlow = true) {
    const wall = c.createLinearGradient(0, 0, 0, counterY);
    wall.addColorStop(0, '#0E0A14');
    wall.addColorStop(0.6, '#191224');
    wall.addColorStop(1, '#231833');
    c.fillStyle = wall;
    c.fillRect(0, 0, W, counterY + 8);

    // Subtle dark kitchen subway-tile lines
    c.strokeStyle = 'rgba(243, 232, 255, 0.045)';
    c.lineWidth = 2;
    for (let y = 120; y < counterY; y += 90) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    }

    if (warmGlow) {
      const wg = c.createRadialGradient(540, 740, 40, 540, 780, 620);
      wg.addColorStop(0, 'rgba(251, 146, 60, 0.22)');
      wg.addColorStop(1, 'rgba(251, 146, 60, 0)');
      c.fillStyle = wg;
      c.fillRect(0, 0, W, counterY);
    }

    // Sleek dark slate kitchen countertop
    const cnt = c.createLinearGradient(0, counterY, 0, H);
    cnt.addColorStop(0, '#2B213A');
    cnt.addColorStop(0.08, '#1B1426');
    cnt.addColorStop(1, '#0D0912');
    c.fillStyle = cnt;
    c.fillRect(0, counterY, W, H - counterY);
    c.fillStyle = 'rgba(251, 146, 60, 0.45)';
    c.fillRect(0, counterY, W, 4);
  }

  function drawSteamingBowl(c, cx, baseY, scale, t, hot = true) {
    c.save();
    c.translate(cx, baseY);
    c.scale(scale, scale);

    // Cool ceramic plate underneath
    c.fillStyle = '#E2E8F0';
    c.strokeStyle = '#94A3B8';
    c.lineWidth = 4;
    c.beginPath(); c.ellipse(0, 12, 168, 28, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#CBD5E1';
    c.beginPath(); c.ellipse(0, 8, 128, 18, 0, 0, Math.PI * 2); c.fill();

    // Deep glossy soup bowl
    const bGrad = c.createLinearGradient(-110, -85, 110, 10);
    bGrad.addColorStop(0, '#3B2C52');
    bGrad.addColorStop(0.5, '#543F73');
    bGrad.addColorStop(1, '#261B38');
    c.fillStyle = bGrad;
    c.strokeStyle = '#F3E8FF';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(-112, -84);
    c.quadraticCurveTo(-102, 14, 0, 16);
    c.quadraticCurveTo(102, 14, 112, -84);
    c.closePath();
    c.fill(); c.stroke();

    // Glowing hot soup top surface
    c.fillStyle = hot ? '#FB923C' : '#64748B';
    c.beginPath(); c.ellipse(0, -84, 110, 26, 0, 0, Math.PI * 2); c.fill();
    if (hot) {
      c.fillStyle = '#FDE68A';
      c.beginPath(); c.ellipse(-18, -86, 56, 11, 0, 0, Math.PI * 2); c.fill();
      // Rising animated steam wisps!
      for (let i = -1; i <= 1; i++) {
        const sx = i * 48;
        const phase = (t * 1.4 + (i + 1) * 0.33) % 1;
        const sy = -112 - phase * 125;
        c.strokeStyle = `rgba(255, 245, 235, ${(Math.sin(phase * Math.PI) * 0.85).toFixed(2)})`;
        c.lineWidth = 7;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(sx, sy);
        c.quadraticCurveTo(sx + Math.sin(t * 5 + i) * 22, sy - 38, sx - 8, sy - 78);
        c.stroke();
      }
    }
    c.restore();
  }

  function drawWaterMolecule(c, x, y, r, angle, hotness = 1.0) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);

    // Heat glow aura around spinning H2O molecule
    if (hotness > 0.2) {
      const hg = c.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 2.4);
      hg.addColorStop(0, `rgba(251, 146, 60, ${(0.36 * hotness).toFixed(2)})`);
      hg.addColorStop(1, 'rgba(251, 146, 60, 0)');
      c.fillStyle = hg;
      c.beginPath(); c.arc(0, 0, r * 2.4, 0, Math.PI * 2); c.fill();
    }

    // Bonds to twin Hydrogen atoms (104.5° bond angle!)
    c.strokeStyle = '#F3E8FF';
    c.lineWidth = r * 0.24;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(r * 1.05, -r * 0.78);
    c.moveTo(0, 0); c.lineTo(r * 1.05, r * 0.78);
    c.stroke();

    // Negative Oxygen core (glowing crimson-peach)
    const og = c.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
    og.addColorStop(0, '#FDBA74');
    og.addColorStop(0.55, '#EA580C');
    og.addColorStop(1, '#7C2D12');
    c.fillStyle = og;
    c.strokeStyle = '#FFF7ED';
    c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill(); c.stroke();

    c.fillStyle = '#FFFFFF';
    c.font = `900 ${Math.round(r * 0.75)}px "JetBrains Mono", monospace`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('O⁻', 0, 2);

    // Positive twin Hydrogen spheres (electric cyan-lilac)
    for (const sy of [-r * 0.78, r * 0.78]) {
      const h2g = c.createRadialGradient(r * 0.92, sy - r * 0.15, 2, r * 1.05, sy, r * 0.56);
      h2g.addColorStop(0, '#FFFFFF');
      h2g.addColorStop(0.55, '#38BDF8');
      h2g.addColorStop(1, '#1D4ED8');
      c.fillStyle = h2g;
      c.beginPath(); c.arc(r * 1.05, sy, r * 0.56, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#0F172A';
      c.font = `900 ${Math.round(r * 0.45)}px "JetBrains Mono", monospace`;
      c.fillText('H⁺', r * 1.05, sy + 1);
    }

    c.restore();
  }

  function renderScene({ ctx: c, scIdx, t, sceneT, p, palette, helpers }) {
    const { easeOutCubic, clamp, drawFloatingHeadline, drawRimHead } = helpers;
    const enter = easeOutCubic(clamp(sceneT / 0.34, 0, 1));

    // SCENE 0: Full-Bleed Dark Kitchen — Steaming Soup Bowl Coming Out of Glowing Microwave on Cool Plate!
    if (scIdx === 0) {
      drawPlumKitchenBg(c, 1230, true);

      // Sleek stainless-plum Microwave Oven sitting on kitchen counter
      c.fillStyle = '#1E162B';
      c.strokeStyle = '#FB923C';
      c.lineWidth = 6;
      c.beginPath(); c.roundRect(110, 560, 860, 540, 26); c.fill(); c.stroke();

      // Warm amber illuminated microwave window interior
      const winG = c.createRadialGradient(440, 825, 30, 440, 825, 340);
      winG.addColorStop(0, 'rgba(251, 146, 60, 0.55)');
      winG.addColorStop(0.65, 'rgba(251, 146, 60, 0.22)');
      winG.addColorStop(1, 'rgba(20, 15, 28, 0.92)');
      c.fillStyle = winG;
      c.strokeStyle = '#64748B';
      c.lineWidth = 5;
      c.beginPath(); c.roundRect(156, 610, 575, 435, 18); c.fill(); c.stroke();

      // Steaming hot bowl sitting on cool ceramic plate inside the glowing window!
      drawSteamingBowl(c, 445, 985, 1.05, t, true);

      // Right microwave keypad & glowing digital 0:00 timer
      c.fillStyle = '#110C1A';
      c.fillRect(765, 612, 168, 430);
      c.fillStyle = '#070A10';
      c.fillRect(785, 642, 128, 66);
      c.fillStyle = '#FB923C';
      c.font = '900 42px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('0:00', 849, 688);
      for (let r = 0; r < 4; r++) {
        for (let col = 0; col < 3; col++) {
          c.fillStyle = '#2A203B';
          c.fillRect(788 + col * 42, 742 + r * 52, 34, 34);
        }
      }

      // Cool icy-cyan aura subtly pulsing around the ceramic plate underneath
      c.strokeStyle = '#38BDF8';
      c.lineWidth = 4;
      c.setLineDash([10, 8]);
      c.beginPath(); c.ellipse(445, 998, 195, 38, 0, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);

      // Rim-lit curious character peering in from the left side of the microwave!
      drawRimHead(c, 195, 1265, 68, { rim: '#FB923C', emotion: 'shocked', lookX: 14, lookY: -12, t });

      drawFloatingHeadline(c, 'HOT SOUP', 'ICE-COOL CERAMIC PLATE', 175, palette, enter, '#FB923C');
      return;
    }

    // SCENE 1: Full-Bleed X-Ray Cutaway Inside Microwave — Copper Magnetron Firing 2.45 GHz Waves!
    if (scIdx === 1) {
      drawPlumKitchenBg(c, 1340, false);

      // Giant full-bleed microwave steel cavity X-ray cross-section
      c.fillStyle = '#151021';
      c.strokeStyle = '#94A3B8';
      c.lineWidth = 10;
      c.fillRect(54, 410, 972, 860);
      c.strokeRect(54, 410, 972, 860);

      // Inner metallic reflective chamber wall
      c.fillStyle = '#1D152C';
      c.strokeStyle = '#F3E8FF';
      c.lineWidth = 5;
      c.fillRect(88, 460, 650, 760);
      c.strokeRect(88, 460, 650, 760);

      // Detailed Copper Magnetron Tube mounted in right chassis bay!
      c.fillStyle = '#2B1D14';
      c.strokeStyle = '#FB923C';
      c.lineWidth = 6;
      c.beginPath(); c.roundRect(775, 540, 215, 360, 18); c.fill(); c.stroke();
      // Copper cooling fins
      for (let fy = 575; fy <= 845; fy += 34) {
        c.fillStyle = '#EA8C55';
        c.fillRect(795, fy, 175, 16);
      }
      // Glowing antenna emitter pointing left into waveguide
      c.fillStyle = '#FDE047';
      c.beginPath(); c.arc(772, 655, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FB923C';
      c.font = '900 24px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('MAGNETRON', 882, 946);
      c.fillStyle = '#F3E8FF';
      c.font = '800 22px "JetBrains Mono", monospace';
      c.fillText('2.45 GHz', 882, 980);

      // Glowing peach radio waves firing from magnetron & bouncing off steel cavity walls into soup!
      const drawBounceWave = (x1, y1, x2, y2, freq, amp) => {
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        c.save();
        c.translate(x1, y1);
        c.rotate(ang);
        c.strokeStyle = '#FB923C';
        c.lineWidth = 7;
        c.beginPath();
        for (let d = 0; d <= len; d += 8) {
          const w = Math.sin(d * freq - t * 18) * amp;
          if (d === 0) c.moveTo(d, w); else c.lineTo(d, w);
        }
        c.stroke();
        c.restore();
      };
      drawBounceWave(760, 655, 420, 468, 0.09, 18);
      drawBounceWave(420, 468, 102, 740, 0.09, 18);
      drawBounceWave(102, 740, 415, 1030, 0.09, 20);
      drawBounceWave(760, 655, 440, 1020, 0.09, 20);

      drawSteamingBowl(c, 415, 1140, 1.08, t, true);
      drawFloatingHeadline(c, 'MAGNETRON', 'FIRES 2.45 GHZ RADIO WAVES', 172, palette, enter, '#FB923C');
      return;
    }

    // SCENE 2: Full-Bleed Microscopic Soup World — Polar H2O Water Molecules Flipping 2.45 Billion Times/Sec!
    if (scIdx === 2) {
      const bg = c.createRadialGradient(540, 860, 60, 540, 860, 980);
      bg.addColorStop(0, '#2E182B');
      bg.addColorStop(0.6, '#190F22');
      bg.addColorStop(1, '#0C0812');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      // Sweeping full-bleed electric-field wave oscillating across the entire microscopic frame!
      const fieldSign = Math.sin(t * 11);
      c.save();
      c.strokeStyle = 'rgba(251, 146, 60, 0.52)';
      c.lineWidth = 9;
      c.beginPath();
      for (let x = 0; x <= W; x += 12) {
        const y = 840 + Math.sin(x * 0.014 - t * 11) * 195;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.restore();

      // 7 Large Glossy 3D Water Molecules (H2O) Violently Flipping Back & Forth Creating Friction Heat!
      const mols = [
        [240, 580, 54, 0], [540, 520, 66, 0.4], [830, 610, 52, 0.8],
        [340, 875, 72, 1.2], [730, 895, 68, 1.6],
        [255, 1190, 56, 2.0], [630, 1215, 62, 2.4],
      ];
      for (const [mx, my, mr, ph] of mols) {
        const flipAng = Math.sin(t * 11 + ph * 0.5) * 1.55;
        const jitterX = Math.sin(t * 24 + ph) * 8;
        const jitterY = Math.cos(t * 21 + ph) * 8;
        drawWaterMolecule(c, mx + jitterX, my + jitterY, mr, flipAng, 1.0);
      }

      // Glowing friction heat spark bursts between colliding molecules!
      for (let i = 0; i < 18; i++) {
        const sx = 140 + ((i * 151 + Math.floor(t * 12) * 37) % 800);
        const sy = 440 + ((i * 113 + Math.floor(t * 12) * 53) % 820);
        c.fillStyle = i % 2 === 0 ? '#FDE047' : '#FB923C';
        c.beginPath(); c.arc(sx, sy, 5, 0, Math.PI * 2); c.fill();
      }

      drawFloatingHeadline(c, '2.45 BILLION / SEC', 'WATER MOLECULES SPIN INTO HEAT', 170, palette, enter, '#FB923C');
      return;
    }

    // SCENE 3: Full-Bleed Microscopic Ceramic Plate Cross-Section — Rigid Crystal Lattice Untouched by Waves!
    if (scIdx === 3) {
      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0D1322');
      bg.addColorStop(0.5, '#131C30');
      bg.addColorStop(1, '#0B101C');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      // Ceramic plate translucent crystalline slab spanning full width
      c.fillStyle = 'rgba(56, 189, 248, 0.08)';
      c.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      c.lineWidth = 5;
      c.fillRect(0, 480, W, 760);
      c.beginPath(); c.moveTo(0, 480); c.lineTo(W, 480); c.moveTo(0, 1240); c.lineTo(W, 1240); c.stroke();

      // Rigid locked hexagonal ceramic crystal lattice — ZERO motion!
      const cols = 6, rows = 4;
      const pts = [];
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const px = 115 + col * 170 + (r % 2 === 1 ? 85 : 0);
          const py = 590 + r * 175;
          pts.push([px, py, r, col]);
        }
      }
      // Strong locked molecular bonds
      c.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      c.lineWidth = 6;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 215) {
            c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[j][0], pts[j][1]); c.stroke();
          }
        }
      }
      for (const [px, py] of pts) {
        c.fillStyle = '#1E293B';
        c.strokeStyle = '#38BDF8';
        c.lineWidth = 5;
        c.beginPath(); c.arc(px, py, 26, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#BAE6FD';
        c.beginPath(); c.arc(px - 6, py - 6, 8, 0, Math.PI * 2); c.fill();
      }

      // Peach 2.45 GHz microwaves sailing straight through the locked ceramic plate completely undisturbed!
      for (const wy of [650, 860, 1070]) {
        c.strokeStyle = '#FB923C';
        c.lineWidth = 8;
        c.beginPath();
        for (let x = 0; x <= W; x += 12) {
          const y = wy + Math.sin(x * 0.022 - t * 15) * 34;
          if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }

      drawFloatingHeadline(c, 'ZERO FREE WATER', 'WAVES PASS RIGHT THROUGH CERAMIC', 172, palette, enter, '#38BDF8');
      return;
    }

    // SCENE 4: Full-Bleed Dramatic Inside-Microwave Close-Up — Metal Fork Arcing Electric Plasma Sparks!
    if (scIdx === 4) {
      const bg = c.createRadialGradient(540, 740, 40, 540, 740, 900);
      bg.addColorStop(0, '#2B1836');
      bg.addColorStop(0.55, '#171022');
      bg.addColorStop(1, '#090710');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      // Brushed steel microwave interior walls framing the fork
      c.strokeStyle = 'rgba(243, 232, 255, 0.16)';
      c.lineWidth = 6;
      c.strokeRect(48, 360, W - 96, 980);

      // Ceramic plate base at bottom
      c.fillStyle = '#334155';
      c.beginPath(); c.ellipse(540, 1210, 390, 62, 0, 0, Math.PI * 2); c.fill();

      // Detailed Metallic Silver Fork tilted across center stage!
      c.save();
      c.translate(520, 860);
      c.rotate(-0.34);
      const metalG = c.createLinearGradient(-40, -320, 60, 340);
      metalG.addColorStop(0, '#F8FAFC');
      metalG.addColorStop(0.5, '#94A3B8');
      metalG.addColorStop(1, '#475569');
      c.fillStyle = metalG;
      c.strokeStyle = '#FFFFFF';
      c.lineWidth = 4;

      // Fork handle
      c.beginPath();
      c.roundRect(-22, 20, 44, 340, 20);
      c.fill(); c.stroke();
      // Fork neck & shoulder
      c.beginPath();
      c.moveTo(-22, 25); c.quadraticCurveTo(-72, -10, -76, -78);
      c.lineTo(76, -78); c.quadraticCurveTo(72, -10, 22, 25);
      c.closePath();
      c.fill(); c.stroke();
      // Four sharp metal fork tines!
      for (const tx of [-62, -22, 18, 58]) {
        c.beginPath();
        c.roundRect(tx - 9, -285, 18, 215, 8);
        c.fill(); c.stroke();
      }
      c.restore();

      // Violent Cyan-White Plasma Lightning Arcs snapping off the sharp fork tips!
      const tipX = 442, tipY = 585;
      const arcGlow = c.createRadialGradient(tipX, tipY, 10, tipX, tipY, 260);
      arcGlow.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      arcGlow.addColorStop(0.28, 'rgba(56, 189, 248, 0.65)');
      arcGlow.addColorStop(0.65, 'rgba(251, 146, 60, 0.28)');
      arcGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      c.fillStyle = arcGlow;
      c.beginPath(); c.arc(tipX, tipY, 260, 0, Math.PI * 2); c.fill();

      // Jagged animated plasma bolts!
      const seed = Math.floor(t * 14);
      const rng = makeRng(700 + seed * 31);
      for (let b = 0; b < 5; b++) {
        c.strokeStyle = b % 2 === 0 ? '#FFFFFF' : '#38BDF8';
        c.lineWidth = b % 2 === 0 ? 7 : 4.5;
        c.beginPath();
        let lx = tipX + (b - 2) * 32;
        let ly = tipY + (b - 2) * 12;
        c.moveTo(lx, ly);
        for (let seg = 0; seg < 4; seg++) {
          lx += (rng() - 0.5) * 160;
          ly -= 35 + rng() * 55;
          c.lineTo(lx, ly);
        }
        c.stroke();
      }

      // Rim-lit shocked character peeking in horror from bottom-right corner!
      drawRimHead(c, 855, 1230, 74, { rim: '#38BDF8', emotion: 'shocked', lookX: -14, lookY: -12, t });

      drawFloatingHeadline(c, 'METAL SPARKS!', 'ELECTRONS ARC OFF SHARP TIPS', 172, palette, enter, '#38BDF8');
      return;
    }

    // SCENE 5: Full-Bleed Macro Cross-Section of Black Metal Door Mesh — 12 cm Microwave Blocked vs Visible Light!
    if (scIdx === 5) {
      c.fillStyle = '#120D1A';
      c.fillRect(0, 0, W, H);

      // Left = Inside Microwave (warm peach tint), Right = Kitchen Eye View (cool plum/white)
      const inG = c.createLinearGradient(0, 0, 540, 0);
      inG.addColorStop(0, 'rgba(251, 146, 60, 0.22)');
      inG.addColorStop(1, 'rgba(251, 146, 60, 0.05)');
      c.fillStyle = inG;
      c.fillRect(0, 0, 540, H);

      // Vertical Black Perforated Faraday Steel Mesh Wall down center (x = 540) with 1mm holes!
      c.fillStyle = '#07090F';
      c.fillRect(512, 340, 56, 1080);
      c.strokeStyle = '#94A3B8';
      c.lineWidth = 3;
      c.strokeRect(512, 340, 56, 1080);
      for (let hy = 400; hy <= 1360; hy += 64) {
        c.fillStyle = '#2A213B';
        c.fillRect(512, hy, 56, 22);
      }

      // Giant 12 cm Warm-Peach Microwave Crest slamming into the tiny 1mm mesh and BOUNCING BACK!
      c.strokeStyle = '#FB923C';
      c.lineWidth = 14;
      c.beginPath();
      for (let x = 60; x <= 505; x += 10) {
        const y = 780 + Math.sin(x * 0.016 - t * 10) * 235;
        if (x === 60) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
      c.fillStyle = '#FB923C';
      c.font = '900 32px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('12 CM WAVE', 265, 480);
      c.fillStyle = '#FCA5A5';
      c.font = '800 24px "JetBrains Mono", monospace';
      c.fillText('BLOCKED BY 1MM MESH', 265, 518);

      // Tiny razor-thin Visible Light Rays zipping effortlessly right through the mesh holes to the viewer's eye!
      for (const ly of [665, 793, 921, 1049]) {
        c.strokeStyle = '#FDE047';
        c.lineWidth = 4;
        c.setLineDash([16, 12]);
        c.lineDashOffset = -t * 160;
        c.beginPath(); c.moveTo(120, ly); c.lineTo(845, ly); c.stroke();
      }
      c.setLineDash([]);

      // Rim-lit curious eye/head peering safely from the right side!
      drawRimHead(c, 855, 860, 82, { rim: '#FDE047', emotion: 'confident', glasses: true, lookX: -14, t });
      c.fillStyle = '#FDE047';
      c.font = '900 28px "JetBrains Mono", monospace';
      c.fillText('LIGHT PASSES', 845, 720);

      drawFloatingHeadline(c, 'FARADAY MESH', '120X SMALLER THAN MICROWAVES', 170, palette, enter, '#FDE047');
      return;
    }

    // SCENE 6: Full-Bleed Top-Down Inside Microwave Turntable — Standing Wave Hot Bands vs Spinning Bowl!
    if (scIdx === 6) {
      c.fillStyle = '#140F1D';
      c.fillRect(0, 0, W, H);

      // Standing-wave glowing warm-peach hot bands every 6cm across the cavity floor!
      for (let i = 0; i < 4; i++) {
        const bx = 180 + i * 240;
        const pulse = 0.65 + 0.35 * Math.sin(t * 7 + i * 1.2);
        const bandG = c.createLinearGradient(bx - 75, 0, bx + 75, 0);
        bandG.addColorStop(0, 'rgba(251, 146, 60, 0)');
        bandG.addColorStop(0.5, `rgba(251, 146, 60, ${(0.34 * pulse).toFixed(2)})`);
        bandG.addColorStop(1, 'rgba(251, 146, 60, 0)');
        c.fillStyle = bandG;
        c.fillRect(bx - 75, 360, 150, 1040);
      }

      // Giant top-down glass microwave turntable platter spinning smoothly!
      const tcx = 540, tcy = 885, tr = 370;
      c.fillStyle = 'rgba(243, 232, 255, 0.08)';
      c.strokeStyle = 'rgba(243, 232, 255, 0.45)';
      c.lineWidth = 8;
      c.beginPath(); c.arc(tcx, tcy, tr, 0, Math.PI * 2); c.fill(); c.stroke();

      // Rotating glass radial ridges & bowl orbiting through the hot wave peaks!
      c.save();
      c.translate(tcx, tcy);
      c.rotate(t * 0.95);
      c.strokeStyle = 'rgba(243, 232, 255, 0.16)';
      c.lineWidth = 4;
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ang) * (tr - 20), Math.sin(ang) * (tr - 20)); c.stroke();
      }
      // Top-down plate + steaming orange soup bowl offset on turntable so it sweeps every hot zone!
      c.fillStyle = '#E2E8F0';
      c.beginPath(); c.arc(140, 0, 145, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#4C366B';
      c.beginPath(); c.arc(140, 0, 112, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FB923C';
      c.beginPath(); c.arc(140, 0, 92, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#FDE68A';
      c.beginPath(); c.arc(125, -18, 34, 0, Math.PI * 2); c.fill();
      c.restore();

      c.fillStyle = '#FB923C';
      c.font = '900 26px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.fillText('HOT PEAKS EVERY 6 CM', 540, 1320);

      drawFloatingHeadline(c, 'SPINNING TRAY', 'MOVES FOOD THROUGH HOT SPOTS', 170, palette, enter, '#FB923C');
      return;
    }

    // SCENE 7: Full-Bleed Warm Night Kitchen Finale — Rim-Lit Smiling Person Enjoying Steaming Soup on Cool Plate!
    drawPlumKitchenBg(c, 1210, true);

    // Overhead warm kitchen pendant lamp casting a cozy golden-peach cone
    c.strokeStyle = '#475569';
    c.lineWidth = 6;
    c.beginPath(); c.moveTo(540, 0); c.lineTo(540, 340); c.stroke();
    c.fillStyle = '#221930';
    c.strokeStyle = '#FB923C';
    c.lineWidth = 4;
    c.beginPath(); c.arc(540, 380, 92, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    const cone = c.createLinearGradient(540, 380, 540, 1220);
    cone.addColorStop(0, 'rgba(251, 146, 60, 0.34)');
    cone.addColorStop(1, 'rgba(251, 146, 60, 0)');
    c.fillStyle = cone;
    c.beginPath(); c.moveTo(455, 380); c.lineTo(625, 380); c.lineTo(940, 1220); c.lineTo(140, 1220); c.closePath(); c.fill();

    // Rim-lit breakthrough smiling person behind the kitchen counter holding the cool plate!
    c.save();
    c.translate(540, 1210);
    c.fillStyle = '#2A1D3D';
    c.strokeStyle = '#FB923C';
    c.lineWidth = 5;
    c.beginPath(); c.roundRect(-86, -240, 172, 240, [48, 48, 0, 0]); c.fill(); c.stroke();
    drawRimHead(c, 0, -315, 76, { rim: '#FB923C', emotion: 'breakthrough', glasses: true, lookY: 8, t });
    c.restore();

    // Big hero steaming soup bowl resting on cool ceramic plate in foreground!
    drawSteamingBowl(c, 540, 1225, 1.48, t, true);

    // Subtle rising golden-peach physics sparkles
    for (let i = 0; i < 16; i++) {
      const sx = 120 + ((i * 149) % 840);
      const sy = 1220 - ((t * 95 + i * 79) % 840);
      c.fillStyle = i % 2 === 0 ? 'rgba(251,146,60,0.68)' : 'rgba(243,232,255,0.55)';
      c.beginPath(); c.arc(sx, sy, 4, 0, Math.PI * 2); c.fill();
    }

    drawFloatingHeadline(c, 'QUANTUM KITCHEN', 'PURE PHYSICS IN EVERY BITE', 170, palette, enter, '#FB923C');
  }

  window.FACTECK_CUSTOM_SCENE = { renderScene };
})();
