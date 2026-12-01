/**
 * FACTECK v6.0 — Stickadox-Level Cinema Precision Modules, Volumetric Atmosphere,
 * Multi-Shot Framing (wide / closeup / topdown / pov), Rim-Lit Expressive Acting,
 * Authentic In-World UI Overlays, and Tactile Micro-Effects.
 *
 * 100% Rock-Solid Static Camera Per Cut — ZERO zoompan, ZERO camera wobble!
 */
(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function easeOutCubic(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); }
  function easeOutBack(x) {
    const c1 = 1.70158, c3 = c1 + 1, t = clamp(x, 0, 1);
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function el(tag, attrs = {}, parent = null) {
    const n = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    if (parent) parent.appendChild(n);
    return n;
  }

  const MOOD_RIM = {
    warm_gold: '#FBBF24',
    cool_cyan: '#38BDF8',
    tense_red: '#FB7185',
    emerald_win: '#34D399',
  };

  function getRimColor(sc, th) {
    if (sc && sc.mood_light && MOOD_RIM[sc.mood_light]) return MOOD_RIM[sc.mood_light];
    if (sc && (sc.emotion === 'shocked' || sc.emotion === 'overwhelmed' || sc.emotion === 'worried')) return '#FB7185';
    if (sc && sc.emotion === 'breakthrough') return '#FBBF24';
    return th.isLight ? th.accent : '#38BDF8';
  }

  // ── 0. 3-Layer Moody Dark Environment Scenery (Baked into Cached Canvas -> Auto-Blurs in Close-Ups!) ──
  function drawDarkEnvironmentLayer(c, setting, th, scIdx) {
    const W = 1080, H = 1920;
    const mode = setting || (scIdx % 3 === 0 ? 'office_skyline' : scIdx % 3 === 1 ? 'datacenter' : 'lab');
    const accent = th.accent || '#38BDF8';

    c.save();
    if (mode === 'office_skyline' || mode === 'trading_floor') {
      // Distant nocturnal city skyline silhouettes through tall executive windows
      c.fillStyle = 'rgba(255,255,255,0.035)';
      const bldgs = [
        [70, 560, 110, 710], [195, 440, 130, 830], [345, 610, 95, 660],
        [465, 390, 145, 880], [635, 510, 120, 760], [775, 420, 135, 850], [925, 580, 95, 690]
      ];
      for (const [bx, by, bw, bh] of bldgs) {
        c.fillRect(bx, by, bw, bh);
        // Soft distant glowing skyscraper window specks
        c.fillStyle = 'rgba(255,245,220,0.08)';
        for (let wy = by + 24; wy < 1220; wy += 36) {
          for (let wx = bx + 16; wx < bx + bw - 20; wx += 28) {
            if (((wx * 7 + wy * 3 + scIdx) % 5) === 0) {
              c.fillRect(wx, wy, 12, 16);
            }
          }
        }
        c.fillStyle = 'rgba(255,255,255,0.035)';
      }
      // Subtle architectural window mullions
      c.strokeStyle = 'rgba(255,255,255,0.06)';
      c.lineWidth = 4;
      for (const mx of [360, 720]) {
        c.beginPath(); c.moveTo(mx, 96); c.lineTo(mx, 1265); c.stroke();
      }
    } else if (mode === 'datacenter') {
      // Silhouetted server aisle racks receding cleanly with subtle glowing status LEDs
      for (let i = 0; i < 6; i++) {
        const rx = 75 + i * 162;
        c.fillStyle = 'rgba(255,255,255,0.035)';
        c.fillRect(rx, 320, 118, 940);
        c.strokeStyle = 'rgba(255,255,255,0.06)';
        c.lineWidth = 2;
        c.strokeRect(rx, 320, 118, 940);
        for (let ry = 360; ry < 1210; ry += 64) {
          c.fillStyle = (i + ry) % 3 === 0 ? accent : 'rgba(255,255,255,0.14)';
          c.globalAlpha = 0.25;
          c.fillRect(rx + 18, ry, 10, 10);
          c.fillRect(rx + 38, ry + 3, 62, 4);
          c.globalAlpha = 1.0;
        }
      }
    } else {
      // Moody dark research lab / studio bay with glowing overhead light fixture
      const lg = c.createRadialGradient(540, 220, 30, 540, 420, 620);
      lg.addColorStop(0, 'rgba(255,255,255,0.065)');
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = lg;
      c.fillRect(0, 96, W, 1180);
      c.strokeStyle = 'rgba(255,255,255,0.055)';
      c.lineWidth = 3;
      c.strokeRect(92, 340, W - 184, 520);
    }

    // Subtle glowing floor reflection sheen along horizon
    const fg = c.createLinearGradient(0, 1260, 0, 1440);
    fg.addColorStop(0, 'rgba(255,255,255,0.07)');
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = fg;
    c.fillRect(0, 1260, W, 180);
    c.restore();
  }

  // ── 1. Cinematic Volumetric Light Shafts & Gentle Ambient Dust Particles ──
  function drawAtmosphere(backG, fgG, th, tpl, sc, t, sceneT) {
    const moodCol = getRimColor(sc, th);

    // A. Soft Volumetric Light Shafts (overhead spotlight cones or angled window beams — zero bitrate bloat!)
    if (tpl !== 'T08_noir_spotlight') {
      const defs = el('defs', {}, backG);
      const gid = `vol_shaft_${Math.floor(t * 10)}`;
      const lg = el('linearGradient', { id: gid, x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
      el('stop', { offset: '0%', 'stop-color': moodCol, 'stop-opacity': '0.22' }, lg);
      el('stop', { offset: '62%', 'stop-color': moodCol, 'stop-opacity': '0.07' }, lg);
      el('stop', { offset: '100%', 'stop-color': moodCol, 'stop-opacity': '0' }, lg);

      if (tpl === 'T01_editorial_paper' || tpl === 'T05_notebook_doodle' || tpl === 'T07_pitch_deck') {
        // Angled architectural window light beams sweeping across dark studio
        el('polygon', { points: '110,0 385,0 795,1340 420,1340', fill: `url(#${gid})` }, backG);
        el('polygon', { points: '520,0 730,0 1060,1340 835,1340', fill: `url(#${gid})`, opacity: 0.65 }, backG);
      } else {
        // Overhead volumetric stage beam cone
        el('polygon', { points: '340,0 740,0 1000,1340 80,1340', fill: `url(#${gid})` }, backG);
      }
    }

    // B. Gentle Floating Ambient Dust Motes / Subtle Sparks (12 crisp low-opacity circles)
    const particleCol = moodCol;
    for (let i = 0; i < 12; i++) {
      const seedX = ((i * 197 + 83) % 940) + 70;
      const seedY = ((i * 263 + 120) % 1160) + 120;
      const driftY = (seedY - (t * (14 + (i % 4) * 5))) % 1180;
      const py = driftY < 100 ? driftY + 1180 : driftY;
      const px = seedX + Math.sin(t * 0.8 + i * 1.7) * 14;
      const r = 2.4 + (i % 3) * 1.4;
      const op = 0.30 * (0.55 + 0.45 * Math.sin(t * 1.6 + i));
      el('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: r.toFixed(1), fill: particleCol, opacity: op.toFixed(3) }, fgG);
    }
  }

  // ── 2. Expressive Face Library (Glowing Directional Rim-Light, Talking Mouth, Tears, Sweat, Glowing Eyes!) ──
  function drawExpressiveFaceOverlay(hGroup, opts, th, t, sceneT, headR, isDarkFace) {
    const { emotion = 'confident', mood_light = null, isTalking = true, phase = 0 } = opts;
    const rimCol = MOOD_RIM[mood_light] || (emotion === 'shocked' || emotion === 'worried' || emotion === 'overwhelmed' || emotion === 'crying' ? '#EF4444' : emotion === 'breakthrough' ? '#F5B942' : th.accent || '#38BDF8');

    // A. Crisp Glowing Directional Rim-Light Contour (outer soft glow + razor-sharp 3px inner edge!)
    const rimArc = `M ${(headR * 0.05).toFixed(1)} ${(-headR + 2).toFixed(1)} A ${headR - 1} ${headR - 1} 0 0 1 ${(headR - 2).toFixed(1)} ${(headR * 0.38).toFixed(1)}`;
    el('path', { d: rimArc, stroke: rimCol, 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round', opacity: 0.28 }, hGroup);
    el('path', { d: rimArc, stroke: rimCol, 'stroke-width': 5.5, fill: 'none', 'stroke-linecap': 'round', opacity: 0.96 }, hGroup);

    // B. Glowing Eyes Halo for 'breakthrough' emotion!
    if (emotion === 'breakthrough') {
      for (const s of [-1, 1]) {
        el('circle', { cx: s * 25, cy: -4, r: 24, fill: '#F5B942', opacity: 0.42 }, hGroup);
        el('circle', { cx: s * 25, cy: -4, r: 14, fill: '#FEF08A' }, hGroup);
      }
      const sp = 0.78 + 0.22 * Math.sin(t * 8);
      const sg = el('g', { transform: `translate(${headR + 18}, ${-headR + 18}) scale(${sp.toFixed(2)})` }, hGroup);
      el('path', { d: 'M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z', fill: '#F5B942', stroke: '#0D0F14', 'stroke-width': 2.5 }, sg);
    }

    // C. Crisp Animated Mouth Synced to Emotion & Speech!
    const mouthCol = isDarkFace ? '#F8FAFC' : '#111827';
    const talkOpen = isTalking ? (0.45 + 0.55 * Math.abs(Math.sin(sceneT * 11.5 + phase))) : 0.15;

    if (emotion === 'shocked') {
      el('ellipse', { cx: 0, cy: 36, rx: 14, ry: 18 * (0.85 + talkOpen * 0.2), fill: '#EF4444', stroke: mouthCol, 'stroke-width': 4.5 }, hGroup);
    } else if (emotion === 'worried' || emotion === 'overwhelmed' || emotion === 'crying') {
      el('path', { d: 'M -24 38 Q -12 28 0 38 Q 12 48 24 38', stroke: mouthCol, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, hGroup);
    } else if (emotion === 'smirk' || emotion === 'skeptical') {
      el('path', { d: 'M -18 38 Q 6 38 24 24', stroke: mouthCol, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, hGroup);
    } else if (emotion === 'focused' || emotion === 'intense') {
      el('path', { d: 'M -18 36 L 18 36', stroke: mouthCol, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, hGroup);
    } else {
      const drop = 44 + talkOpen * 12;
      el('path', {
        d: `M -24 30 Q 0 ${drop.toFixed(1)} 24 30`,
        stroke: mouthCol, 'stroke-width': 6, fill: talkOpen > 0.72 ? 'rgba(255,255,255,0.22)' : 'none', 'stroke-linecap': 'round'
      }, hGroup);
    }

    // D. Animated Glistening Tears for 'crying' emotion!
    if (emotion === 'crying') {
      for (const s of [-1, 1]) {
        const ty = 12 + ((sceneT * 34 + (s > 0 ? 12 : 0)) % 34);
        el('path', {
          d: `M ${s * 24} ${ty} Q ${s * 24 + 8} ${ty + 14} ${s * 24} ${ty + 20} Q ${s * 24 - 8} ${ty + 14} ${s * 24} ${ty} Z`,
          fill: '#38BDF8', stroke: '#0A1628', 'stroke-width': 2.5
        }, hGroup);
      }
    }

    // E. Animated Sweat Drop on shocked / worried / overwhelmed emotions!
    if (emotion === 'shocked' || emotion === 'worried' || emotion === 'overwhelmed') {
      const dropY = -28 + ((sceneT * 18) % 28);
      el('path', {
        d: `M ${headR - 6} ${dropY} Q ${headR + 8} ${dropY + 20} ${headR - 6} ${dropY + 28} Q ${headR - 20} ${dropY + 20} ${headR - 6} ${dropY} Z`,
        fill: '#38BDF8', stroke: '#0F172A', 'stroke-width': 3.5
      }, hGroup);
    }
  }

  // ── 3. Precision Per-Video Visual Modules (12 Bespoke Stickadox-Grade Widgets!) ──
  function drawPrecisionWidget(g, propName, cx, cy, scale, th, tpl, t, p, sc, sceneT) {
    const enter = easeOutCubic(clamp(sceneT / 0.28, 0, 1));
    const slideY = (1 - enter) * 28;
    const enterScale = scale * (0.92 + enter * 0.08);
    const root = el('g', {
      transform: `translate(${cx.toFixed(2)}, ${(cy + slideY).toFixed(2)}) scale(${enterScale.toFixed(4)})`,
      opacity: clamp(enter * 1.4, 0, 1).toFixed(3),
    }, g);

    const cardFill = th.isLight ? '#FFFFFF' : '#0F172A';
    const inkStroke = th.isLight ? '#111827' : '#F8FAFC';
    const subInk = th.isLight ? '#475569' : '#CBD5E1';

    // W1. PRECISION SPEEDOMETER GAUGE (Sweeping Needle + Glow Arc + Cracking Glass at Max!)
    if (propName === 'speedometer_gauge') {
      el('circle', { cx: 0, cy: 20, r: 215, fill: '#0F172A', stroke: inkStroke, 'stroke-width': 9 }, root);
      el('circle', { cx: 0, cy: 20, r: 192, fill: '#1E293B', stroke: '#334155', 'stroke-width': 3 }, root);
      // Colored gauge arc segments (Green -> Amber -> Crimson Redline)
      el('path', { d: 'M -150 90 A 168 168 0 0 1 -78 -126', stroke: '#10B981', 'stroke-width': 22, fill: 'none', 'stroke-linecap': 'round' }, root);
      el('path', { d: 'M -62 -134 A 168 168 0 0 1 68 -132', stroke: '#F59E0B', 'stroke-width': 22, fill: 'none', 'stroke-linecap': 'round' }, root);
      el('path', { d: 'M 84 -124 A 168 168 0 0 1 150 90', stroke: '#EF4444', 'stroke-width': 24, fill: 'none', 'stroke-linecap': 'round' }, root);
      // Precision tick marks
      for (let i = 0; i <= 10; i++) {
        const a = (-215 + i * 25) * Math.PI / 180;
        el('line', {
          x1: (Math.cos(a) * 144).toFixed(1), y1: (20 + Math.sin(a) * 144).toFixed(1),
          x2: (Math.cos(a) * 168).toFixed(1), y2: (20 + Math.sin(a) * 168).toFixed(1),
          stroke: '#FFFFFF', 'stroke-width': i % 2 === 0 ? 5 : 2.5
        }, root);
      }
      // Sweeping needle slamming to max!
      const prog = easeOutCubic(clamp(p / 0.55, 0.05, 1));
      const targetFrac = typeof sc.gauge_max === 'number' ? sc.gauge_max : 0.96;
      const needleDeg = -215 + prog * targetFrac * 250;
      const ng = el('g', { transform: `translate(0, 20) rotate(${(needleDeg + 90).toFixed(2)})` }, root);
      // Subtle motion afterimage trail behind needle while sweeping
      if (prog < 0.92) {
        el('polygon', { points: '-8,18 8,18 2,-142 -2,-142', fill: '#EF4444', opacity: 0.25, transform: 'rotate(-14)' }, ng);
        el('polygon', { points: '-8,18 8,18 2,-142 -2,-142', fill: '#EF4444', opacity: 0.14, transform: 'rotate(-28)' }, ng);
      }
      el('polygon', { points: '-10,22 10,22 3,-148 -3,-148', fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ng);
      el('circle', { cx: 0, cy: 0, r: 22, fill: '#F8FAFC', stroke: '#0F172A', 'stroke-width': 6 }, ng);
      // Digital readout pill
      el('rect', { x: -115, y: 108, width: 230, height: 64, rx: 12, fill: '#020617', stroke: prog > 0.8 ? '#EF4444' : '#38BDF8', 'stroke-width': 4 }, root);
      const rt = el('text', { x: 0, y: 152, 'text-anchor': 'middle', fill: prog > 0.8 ? '#FB7185' : '#38BDF8', 'font-family': "'JetBrains Mono', monospace", 'font-size': 34, 'font-weight': 900 }, root);
      rt.textContent = sc.prop_label || 'OVERLOAD';
      // Shattering crack lines when needle slams redline!
      if (sc.crack_at_max !== false && prog > 0.82) {
        const cr = el('g', { stroke: '#FFFFFF', 'stroke-width': 4, fill: 'none', opacity: clamp((prog - 0.82) * 5.5, 0, 0.92) }, root);
        el('path', { d: 'M 110 -35 L 62 -10 L 82 28 L 24 44' }, cr);
        el('path', { d: 'M 110 -35 L 152 -78 M 62 -10 L 18 -64 M 82 28 L 146 66' }, cr);
      }
      return true;
    }

    // W2. DUAL CROSSING LINE GRAPH (Two Opposing Curves Crossing at Dramatic Milestone!)
    if (propName === 'dual_crossing_graph') {
      el('rect', { x: -265, y: -190, width: 530, height: 380, rx: 20, fill: cardFill, stroke: inkStroke, 'stroke-width': 7 }, root);
      for (let y = -120; y <= 120; y += 60) {
        el('line', { x1: -230, y1: y, x2: 230, y2: y, stroke: 'rgba(148,163,184,0.28)', 'stroke-width': 2.5 }, root);
      }
      const prog = easeOutCubic(clamp(p / 0.62, 0.06, 1));
      const upPts = [[-215, 130], [-115, 108], [-15, 35], [75, -45], [165, -112], [218, -148]];
      const dnPts = [[-215, -125], [-115, -112], [-15, -30], [75, 48], [165, 112], [218, 145]];
      function trace(pts) {
        const seg = prog * (pts.length - 1);
        let d = `M ${pts[0][0]} ${pts[0][1]}`, lx = pts[0][0], ly = pts[0][1];
        for (let i = 1; i < pts.length; i++) {
          if (i <= seg) { d += ` L ${pts[i][0]} ${pts[i][1]}`; lx = pts[i][0]; ly = pts[i][1]; }
          else if (i - 1 < seg) {
            const f = seg - (i - 1);
            lx = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f;
            ly = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f;
            d += ` L ${lx.toFixed(1)} ${ly.toFixed(1)}`;
          }
        }
        return { d, lx, ly };
      }
      const u = trace(upPts), dn = trace(dnPts);
      el('path', { d: u.d, stroke: '#10B981', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, root);
      el('path', { d: dn.d, stroke: '#EF4444', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, root);
      el('circle', { cx: u.lx, cy: u.ly, r: 12, fill: '#10B981', stroke: '#FFFFFF', 'stroke-width': 4 }, root);
      el('circle', { cx: dn.lx, cy: dn.ly, r: 12, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 4 }, root);
      // Glowing Crossover Intersection Ring!
      if (prog > 0.52) {
        const ringOp = clamp((prog - 0.52) * 3, 0, 1);
        el('circle', { cx: 18, cy: 2, r: 30, fill: '#FBBF24', opacity: (0.28 * ringOp).toFixed(2) }, root);
        el('circle', { cx: 18, cy: 2, r: 14, fill: '#FBBF24', stroke: '#111827', 'stroke-width': 4, opacity: ringOp.toFixed(2) }, root);
      }
      // Legend badges
      const lA = sc.line_a_label || 'ORDERS SPIKE';
      const lB = sc.line_b_label || 'STOCK -75%';
      el('rect', { x: -230, y: -172, width: 205, height: 42, rx: 10, fill: '#10B981' }, root);
      const tA = el('text', { x: -127, y: -144, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 22, 'font-weight': 900 }, root);
      tA.textContent = lA;
      el('rect', { x: 25, y: 126, width: 205, height: 42, rx: 10, fill: '#EF4444' }, root);
      const tB = el('text', { x: 127, y: 154, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 22, 'font-weight': 900 }, root);
      tB.textContent = lB;
      return true;
    }

    // W3. DUAL-BAR COMPARISON (Animated Precision Time/Cost/Scale Bars!)
    if (propName === 'dual_bar_compare') {
      el('rect', { x: -255, y: -195, width: 510, height: 390, rx: 22, fill: cardFill, stroke: inkStroke, 'stroke-width': 7 }, root);
      el('line', { x1: -210, y1: 115, x2: 210, y2: 115, stroke: subInk, 'stroke-width': 4 }, root);
      const prog = easeOutCubic(clamp(p / 0.58, 0.05, 1));
      const b1 = sc.bar_left || { label: 'UPDATED', val: '7 SERVERS', pct: 0.88, color: '#10B981' };
      const b2 = sc.bar_right || { label: 'MISSED', val: '1 SERVER', pct: 0.24, color: '#EF4444' };
      for (const [bx, bar] of [[-110, b1], [110, b2]]) {
        const bh = Math.max(24, bar.pct * 245 * prog);
        el('rect', { x: bx - 68, y: 115 - bh, width: 136, height: bh, rx: 14, fill: bar.color, stroke: '#111827', 'stroke-width': 5 }, root);
        const vt = el('text', { x: bx, y: 100 - bh, 'text-anchor': 'middle', fill: bar.color, 'font-size': 30, 'font-weight': 900 }, root);
        vt.textContent = bar.val;
        const lt = el('text', { x: bx, y: 156, 'text-anchor': 'middle', fill: inkStroke, 'font-size': 25, 'font-weight': 900 }, root);
        lt.textContent = bar.label;
      }
      return true;
    }

    // W4. VERTICAL STABILITY / POWER METER
    if (propName === 'stability_meter') {
      el('rect', { x: -225, y: -190, width: 450, height: 380, rx: 22, fill: '#0F172A', stroke: inkStroke, 'stroke-width': 7 }, root);
      const prog = easeOutCubic(clamp(p / 0.62, 0.05, 1));
      const dropping = sc.meter_mode !== 'rising';
      const level = dropping ? (1 - prog * 0.92) : prog;
      const segs = 10;
      for (let i = 0; i < segs; i++) {
        const frac = (i + 1) / segs;
        const lit = frac <= level + 0.05;
        const col = i < 3 ? '#EF4444' : i < 6 ? '#F59E0B' : '#10B981';
        el('rect', {
          x: -175, y: 125 - i * 28, width: 130, height: 21, rx: 5,
          fill: lit ? col : '#1E293B', stroke: lit ? '#FFFFFF' : '#334155', 'stroke-width': 2
        }, root);
      }
      const pctNum = Math.round(level * 100);
      const pt = el('text', { x: 82, y: 10, 'text-anchor': 'middle', fill: pctNum < 30 ? '#EF4444' : '#10B981', 'font-family': "'JetBrains Mono', monospace", 'font-size': 74, 'font-weight': 900 }, root);
      pt.textContent = `${pctNum}%`;
      const st = el('text', { x: 82, y: 66, 'text-anchor': 'middle', fill: '#E2E8F0', 'font-size': 24, 'font-weight': 800, 'letter-spacing': 2 }, root);
      st.textContent = sc.prop_label || 'SYSTEM HEALTH';
      return true;
    }

    // W5. AUTHENTIC SMARTPHONE CALL / CRITICAL ALERT UI
    if (propName === 'phone_notification_ui') {
      el('rect', { x: -168, y: -230, width: 336, height: 460, rx: 38, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 8 }, root);
      el('rect', { x: -148, y: -206, width: 296, height: 412, rx: 26, fill: '#1E293B' }, root);
      // Dynamic Island notch + status time
      el('rect', { x: -46, y: -194, width: 92, height: 22, rx: 11, fill: '#020617' }, root);
      const tm = el('text', { x: -124, y: -177, fill: '#E2E8F0', 'font-size': 18, 'font-weight': 800 }, root);
      tm.textContent = sc.phone_time || '09:41';
      // Sliding critical alert card inside phone!
      const drop = easeOutBack(clamp(p / 0.28, 0, 1));
      const ay = -140 + (1 - drop) * -45;
      el('rect', { x: -134, y: ay, width: 268, height: 158, rx: 18, fill: '#FEF2F2', stroke: '#EF4444', 'stroke-width': 5 }, root);
      el('rect', { x: -116, y: ay + 16, width: 120, height: 30, rx: 8, fill: '#EF4444' }, root);
      const ab = el('text', { x: -56, y: ay + 37, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 18, 'font-weight': 900 }, root);
      ab.textContent = sc.alert_badge || 'CRITICAL';
      const at = el('text', { x: 0, y: ay + 96, 'text-anchor': 'middle', fill: '#991B1B', 'font-size': 42, 'font-weight': 900 }, root);
      at.textContent = sc.alert_title || '-$170M';
      const asub = el('text', { x: 0, y: ay + 136, 'text-anchor': 'middle', fill: '#475569', 'font-size': 21, 'font-weight': 800 }, root);
      asub.textContent = sc.alert_body || 'ROGUE TRADES LIVE';
      // Pulsing emergency call bar at bottom of phone
      const pulse = 0.94 + 0.06 * Math.sin(t * 8);
      const bg = el('g', { transform: `translate(0, 118) scale(${pulse.toFixed(3)})` }, root);
      el('rect', { x: -118, y: -32, width: 236, height: 64, rx: 32, fill: '#EF4444' }, bg);
      const bt = el('text', { x: 0, y: 10, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 26, 'font-weight': 900, 'letter-spacing': 2 }, bg);
      bt.textContent = sc.phone_cta || 'EMERGENCY HALT';
      return true;
    }

    // W6. WORLD / OCEAN RADAR MAP WITH PULSING RINGS & TRAJECTORY ARC
    if (propName === 'world_radar_map') {
      el('rect', { x: -275, y: -185, width: 550, height: 370, rx: 22, fill: '#081B33', stroke: '#38BDF8', 'stroke-width': 6 }, root);
      // Latitude / Longitude radar grid
      for (let x = -220; x <= 220; x += 55) el('line', { x1: x, y1: -175, x2: x, y2: 175, stroke: 'rgba(56,189,248,0.16)', 'stroke-width': 1.5 }, root);
      for (let y = -120; y <= 120; y += 60) el('line', { x1: -265, y1: y, x2: 265, y2: y, stroke: 'rgba(56,189,248,0.16)', 'stroke-width': 1.5 }, root);
      // Stylized clean vector landmass silhouettes
      el('path', { d: 'M -230 -80 L -130 -110 L -95 -20 L -145 55 L -215 20 Z', fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, root);
      el('path', { d: 'M 40 -105 L 185 -95 L 225 10 L 145 95 L 65 45 Z', fill: '#1E3A5F', stroke: '#38BDF8', 'stroke-width': 3 }, root);
      // Pulsing radar rings at target beacon
      for (let r = 1; r <= 3; r++) {
        const rad = ((t * 52 + r * 36) % 108) + 14;
        const op = clamp(1 - rad / 122, 0.05, 0.85);
        el('circle', { cx: -145, cy: -15, r: rad.toFixed(1), fill: 'none', stroke: '#EF4444', 'stroke-width': 4, opacity: op.toFixed(2) }, root);
      }
      // Animated trajectory arc with glowing packet + trail!
      el('path', { d: 'M -145 -15 Q 0 -155 145 -10', stroke: '#FBBF24', 'stroke-width': 7, fill: 'none', 'stroke-dasharray': '14 8' }, root);
      const u = (t * 0.75) % 1;
      const qx = (1 - u) * (1 - u) * (-145) + 2 * (1 - u) * u * 0 + u * u * 145;
      const qy = (1 - u) * (1 - u) * (-15) + 2 * (1 - u) * u * (-155) + u * u * (-10);
      el('circle', { cx: qx.toFixed(1), cy: qy.toFixed(1), r: 12, fill: '#FFFFFF', stroke: '#FBBF24', 'stroke-width': 5 }, root);
      el('circle', { cx: -145, cy: -15, r: 11, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 3 }, root);
      el('circle', { cx: 145, cy: -10, r: 11, fill: '#10B981', stroke: '#FFFFFF', 'stroke-width': 3 }, root);
      return true;
    }

    // W7. TOP-DOWN / BIRD'S-EYE 8-SERVER DATACENTER GRID (Rogue Node Pulsing!)
    if (propName === 'topdown_server_grid') {
      el('rect', { x: -340, y: -235, width: 680, height: 470, rx: 24, fill: '#0B1324', stroke: '#38BDF8', 'stroke-width': 6 }, root);
      // Blueprint datacenter floor grid
      for (let x = -300; x <= 300; x += 60) el('line', { x1: x, y1: -220, x2: x, y2: 220, stroke: 'rgba(56,189,248,0.12)', 'stroke-width': 2 }, root);
      for (let y = -180; y <= 180; y += 60) el('line', { x1: -325, y1: y, x2: 325, y2: y, stroke: 'rgba(56,189,248,0.12)', 'stroke-width': 2 }, root);
      const rogueIdx = typeof sc.rogue_idx === 'number' ? sc.rogue_idx : 7;
      for (let i = 0; i < 8; i++) {
        const col = i % 4, row = Math.floor(i / 4);
        const sx = -225 + col * 150, sy = -95 + row * 190;
        const isRogue = i === rogueIdx;
        if (isRogue) {
          for (let r = 1; r <= 3; r++) {
            const rad = ((t * 68 + r * 38) % 120) + 42;
            el('circle', { cx: sx, cy: sy, r: rad.toFixed(1), fill: 'none', stroke: '#EF4444', 'stroke-width': 4, opacity: clamp(1 - rad / 162, 0.05, 0.85).toFixed(2) }, root);
          }
        }
        el('rect', { x: sx - 52, y: sy - 58, width: 104, height: 116, rx: 14, fill: isRogue ? '#7F1D1D' : '#064E3B', stroke: isRogue ? '#EF4444' : '#10B981', 'stroke-width': 6 }, root);
        const lbl = el('text', { x: sx, y: sy - 6, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-family': "'JetBrains Mono', monospace", 'font-size': 26, 'font-weight': 900 }, root);
        lbl.textContent = `S-0${i + 1}`;
        const st = el('text', { x: sx, y: sy + 32, 'text-anchor': 'middle', fill: isRogue ? '#FCA5A5' : '#6EE7B7', 'font-family': "'JetBrains Mono', monospace", 'font-size': 18, 'font-weight': 800 }, root);
        st.textContent = isRogue ? 'OLD CODE' : 'UPDATED';
      }
      return true;
    }

    // W8. NEURAL / CIRCUIT NETWORK WITH LIVE FIRING PULSES
    if (propName === 'neural_circuit_net') {
      el('rect', { x: -265, y: -185, width: 530, height: 370, rx: 22, fill: '#091122', stroke: '#38BDF8', 'stroke-width': 6 }, root);
      const layers = [
        [[-185, -95], [-185, 0], [-185, 95]],
        [[0, -115], [0, -38], [0, 38], [0, 115]],
        [[185, -60], [185, 60]],
      ];
      let edgeIdx = 0;
      for (let l = 0; l < 2; l++) {
        for (const a of layers[l]) {
          for (const b of layers[l + 1]) {
            el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'rgba(56,189,248,0.32)', 'stroke-width': 4 }, root);
            const u = (t * 0.9 + edgeIdx * 0.17) % 1;
            const px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u;
            el('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 5.5, fill: '#FBBF24' }, root);
            edgeIdx++;
          }
        }
      }
      for (let l = 0; l < 3; l++) {
        for (const n of layers[l]) {
          el('circle', { cx: n[0], cy: n[1], r: 22, fill: l === 2 ? '#10B981' : '#0EA5E9', stroke: '#FFFFFF', 'stroke-width': 4 }, root);
        }
      }
      return true;
    }

    // W9. FLIPPING MECHANICAL CALENDAR / CLOCK CARD
    if (propName === 'flip_calendar') {
      el('rect', { x: -210, y: -175, width: 420, height: 350, rx: 24, fill: '#111827', stroke: '#FFFFFF', 'stroke-width': 7 }, root);
      el('rect', { x: -185, y: -145, width: 370, height: 132, rx: 14, fill: '#1E293B' }, root);
      el('rect', { x: -185, y: 12, width: 370, height: 132, rx: 14, fill: '#0F172A' }, root);
      const fromV = typeof sc.flip_from === 'number' ? sc.flip_from : 0;
      const toV = typeof sc.flip_to === 'number' ? sc.flip_to : 45;
      const curV = Math.round(fromV + (toV - fromV) * easeOutCubic(clamp(p / 0.65, 0, 1)));
      const ft = el('text', { x: 0, y: 38, 'text-anchor': 'middle', fill: '#FBBF24', 'font-family': "'JetBrains Mono', monospace", 'font-size': 124, 'font-weight': 900 }, root);
      ft.textContent = `${curV}${sc.flip_suffix || 'm'}`;
      el('line', { x1: -195, y1: 0, x2: 195, y2: 0, stroke: '#020617', 'stroke-width': 8 }, root);
      return true;
    }

    return false;
  }

  // ── 4. First-Person POV Hands-On Insert Renderer (Press Button / Kill-Switch / Document!) ──
  function drawPovHandsShot(g, sc, th, tpl, t, p, sceneT) {
    const rimCol = getRimColor(sc, th);
    const enter = easeOutCubic(clamp(sceneT / 0.25, 0, 1));
    const pressProg = easeOutCubic(clamp((p - 0.24) / 0.20, 0, 1));

    // Console Desk Surface in Lower-Mid Stage
    el('rect', { x: 110, y: 540, width: 860, height: 610, rx: 34, fill: '#0F172A', stroke: rimCol, 'stroke-width': 7 }, g);
    el('rect', { x: 144, y: 574, width: 792, height: 542, rx: 22, fill: '#1E293B' }, g);

    // Console Header Telemetry Strip
    const hdr = el('text', { x: 540, y: 636, 'text-anchor': 'middle', fill: '#94A3B8', 'font-family': "'JetBrains Mono', monospace", 'font-size': 28, 'font-weight': 800, 'letter-spacing': 3 }, g);
    hdr.textContent = sc.pov_header || 'PRODUCTION SERVER CONSOLE';

    // Giant Tactile Illuminated Button (DEPLOY / KILL SWITCH)
    const btnCol = sc.pov_button_color || '#EF4444';
    const btnY = 825 + pressProg * 14;
    el('ellipse', { cx: 540, cy: 862, rx: 185, ry: 88, fill: '#020617', stroke: '#475569', 'stroke-width': 6 }, g);
    el('ellipse', { cx: 540, cy: btnY, rx: 162, ry: 74, fill: btnCol, stroke: '#FFFFFF', 'stroke-width': 7 }, g);
    const bt = el('text', { x: 540, y: btnY + 14, 'text-anchor': 'middle', fill: '#FFFFFF', 'font-size': 42, 'font-weight': 900, 'letter-spacing': 3 }, g);
    bt.textContent = sc.pov_button_label || 'DEPLOY';

    // Status LED indicators along console
    for (let i = 0; i < 8; i++) {
      const lx = 225 + i * 90;
      const isBad = sc.pov_bad_led === i;
      const lit = pressProg > 0.35;
      el('circle', { cx: lx, cy: 1035, r: 18, fill: lit ? (isBad ? '#EF4444' : '#10B981') : '#334155', stroke: '#FFFFFF', 'stroke-width': 3 }, g);
    }

    // Two Rim-Lit Expressive Stickman Hands Reaching Up from Bottom Frame Edge!
    const handY = 1280 - enter * 290 + pressProg * 42;
    // Right pressing hand + forearm
    const rh = el('g', { transform: `translate(640, ${handY.toFixed(1)})` }, g);
    el('path', { d: 'M 170 420 Q 110 210 20 20', stroke: rimCol, 'stroke-width': 56, fill: 'none', 'stroke-linecap': 'round' }, rh);
    el('path', { d: 'M 170 420 Q 110 210 20 20', stroke: '#111827', 'stroke-width': 44, fill: 'none', 'stroke-linecap': 'round' }, rh);
    // Pointing index finger pressing directly onto the glowing button!
    el('circle', { cx: 14, cy: 8, r: 34, fill: '#111827', stroke: rimCol, 'stroke-width': 6 }, rh);
    el('path', { d: 'M 4 -12 L -48 -115', stroke: rimCol, 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round' }, rh);
    el('path', { d: 'M 4 -12 L -48 -115', stroke: '#111827', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, rh);

    // Impact ripple ring when finger presses button!
    if (pressProg > 0.65) {
      const rRad = 55 + (pressProg - 0.65) * 320;
      el('circle', { cx: 565, cy: btnY - 8, r: rRad.toFixed(1), fill: 'none', stroke: '#FFFFFF', 'stroke-width': 7, opacity: clamp(1 - (pressProg - 0.65) * 2.6, 0, 0.9).toFixed(2) }, g);
    }
  }

  // ── 5. Authentic In-World UI Overlays (CCTV ● REC + Timestamp) & Tactile Micro-Effects ──
  function drawInWorldOverlayAndFX(fgG, sc, th, t, p, sceneT) {
    // A. Authentic CCTV Security Camera Frame (`● REC` + live timecode + viewfinder brackets!)
    if (sc.overlay === 'cctv') {
      const frameCol = 'rgba(248,250,252,0.85)';
      const corners = [
        'M 72 455 L 72 390 L 138 390',
        'M 1008 455 L 1008 390 L 942 390',
        'M 72 1265 L 72 1330 L 138 1330',
        'M 1008 1265 L 1008 1330 L 942 1330',
      ];
      for (const d of corners) {
        el('path', { d, stroke: th.isLight ? '#111827' : frameCol, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'square' }, fgG);
      }
      // Blinking ● REC pill top-left inside stage
      const blink = Math.floor(t * 2.5) % 2 === 0;
      el('rect', { x: 92, y: 406, width: 144, height: 46, rx: 8, fill: 'rgba(15,23,42,0.88)', stroke: '#EF4444', 'stroke-width': 3 }, fgG);
      if (blink) el('circle', { cx: 118, cy: 429, r: 9, fill: '#EF4444' }, fgG);
      const rt = el('text', { x: 138, y: 438, fill: '#FFFFFF', 'font-family': "'JetBrains Mono', monospace", 'font-size': 25, 'font-weight': 900 }, fgG);
      rt.textContent = 'REC';
      // Live ticking timecode / feed label top-right inside stage
      const secs = Math.floor(t);
      const frames = Math.floor((t - secs) * 30);
      const tc = `09:30:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
      el('rect', { x: 742, y: 406, width: 246, height: 46, rx: 8, fill: 'rgba(15,23,42,0.88)' }, fgG);
      const tt = el('text', { x: 865, y: 438, 'text-anchor': 'middle', fill: '#F8FAFC', 'font-family': "'JetBrains Mono', monospace", 'font-size': 22, 'font-weight': 800 }, fgG);
      tt.textContent = sc.cctv_label || tc;
    }

    // B. Slamming Tactile Impact Stamp (SOLVED / REJECTED / THREAT / BANKRUPT / WIPEOUT!)
    if (sc.impact_stamp) {
      const sp = easeOutBack(clamp((p - 0.24) / 0.16, 0, 1));
      if (sp > 0.01) {
        const sCol = sc.stamp_color || '#EF4444';
        const sy = sc.shot === 'closeup' ? 620 : 815;
        const sg = el('g', {
          transform: `translate(540, ${sy}) rotate(-9) scale(${(1.55 - sp * 0.55).toFixed(3)})`,
          opacity: clamp(sp * 1.4, 0, 1).toFixed(3)
        }, fgG);
        const txt = String(sc.impact_stamp).toUpperCase();
        const boxW = Math.max(360, txt.length * 46 + 90);
        el('rect', { x: -boxW / 2, y: -56, width: boxW, height: 112, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: sCol, 'stroke-width': 11 }, sg);
        const st = el('text', { x: 0, y: 20, 'text-anchor': 'middle', fill: sCol, 'font-size': 60, 'font-weight': 900, 'letter-spacing': 6 }, sg);
        st.textContent = txt;
      }
    }

    // C. Shattering / Cracking Vector Lines on Dramatic Twists!
    if (sc.shatter_cracks && p > 0.26) {
      const op = clamp((p - 0.26) * 4, 0, 0.85);
      const cy = sc.shot === 'closeup' ? 620 : 620;
      const cg = el('g', { stroke: th.isLight ? '#111827' : '#FFFFFF', 'stroke-width': 5, fill: 'none', opacity: op.toFixed(2) }, fgG);
      el('path', { d: `M 540 ${cy} L 420 ${cy - 125} L 340 ${cy - 175} M 420 ${cy - 125} L 390 ${cy - 230}` }, cg);
      el('path', { d: `M 540 ${cy} L 690 ${cy - 95} L 790 ${cy - 140} M 690 ${cy - 95} L 750 ${cy - 30}` }, cg);
      el('path', { d: `M 540 ${cy} L 650 ${cy + 115} L 735 ${cy + 165} M 540 ${cy} L 395 ${cy + 95} L 310 ${cy + 150}` }, cg);
    }

    // D. Smooth Radial Particle Burst on Breakthroughs / Wins!
    if (sc.particle_burst && p > 0.18 && p < 0.85) {
      const bp = easeOutCubic(clamp((p - 0.18) / 0.45, 0, 1));
      const op = clamp(1 - bp * 0.9, 0, 0.95);
      const cols = ['#FBBF24', '#38BDF8', '#10B981', '#FB7185', '#FFFFFF'];
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const dist = 60 + bp * (240 + (i % 3) * 65);
        const px = 540 + Math.cos(ang) * dist;
        const py = 620 + Math.sin(ang) * dist;
        el('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: (9 - bp * 5).toFixed(1), fill: cols[i % cols.length], opacity: op.toFixed(2) }, fgG);
      }
    }
  }

  window.FACTECK_CINEMA = {
    getRimColor,
    drawDarkEnvironmentLayer,
    drawAtmosphere,
    drawExpressiveFaceOverlay,
    drawPrecisionWidget,
    drawPovHandsShot,
    drawInWorldOverlayAndFX,
  };
})();
