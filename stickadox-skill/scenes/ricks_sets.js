/**
 * FACTECK v11.3 — Rick's Clips 1:1 3D Architectural Set & Prop Kit
 *
 * Shared studio-grade Three.js environment builders so every FACTECK Short renders inside
 * bright, full-color, fully-dressed 3D sets with grounded contact shadows, real 3D desk/prop
 * occlusion, readable diegetic screens, and zero flat 2D boxes or unlit voids.
 */

export function makeSpeckledFloorTex(makeCanvasTexture, base = '#4B648D', dots = ['#93C5FD', '#334155', '#CBD5E1']) {
  const tex = makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 480; i++) {
      const x = (i * 73) % w, y = (i * 139) % h;
      c.fillStyle = dots[i % dots.length];
      c.fillRect(x, y, 5 + (i % 5), 4);
    }
  });
  return tex;
}

export function makePlankFloorTex(makeCanvasTexture, c1 = '#9A6B43', c2 = '#855834', seam = '#5C3A21') {
  return makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = c1; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) {
      c.fillStyle = (y / 64) % 2 === 0 ? c1 : c2;
      c.fillRect(0, y, w, 64);
      c.strokeStyle = seam; c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
      const sx = ((y * 3) % 256) + 96;
      c.beginPath(); c.moveTo(sx, y); c.lineTo(sx, y + 64); c.stroke();
    }
  });
}

export function makeCheckerFloorTex(makeCanvasTexture, light = '#E2E8F0', dark = '#475569') {
  return makeCanvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = light; c.fillRect(0, 0, w, h);
    c.fillStyle = dark;
    c.fillRect(0, 0, w / 2, h / 2);
    c.fillRect(w / 2, h / 2, w / 2, h / 2);
  });
}

export function makePanelWallTex(makeCanvasTexture, base = '#1E2D4E', grid = 'rgba(148,163,184,0.22)', step = 64) {
  return makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    c.strokeStyle = grid; c.lineWidth = 3;
    for (let x = 0; x <= w; x += step) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += step) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
}

export function makeBrickWallTex(makeCanvasTexture, base = '#7C3A2D', mortar = '#4A241C') {
  return makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = mortar; c.fillRect(0, 0, w, h);
    const bh = 32, bw = 80;
    for (let row = 0; row < h / bh; row++) {
      const off = (row % 2) * (bw / 2);
      for (let x = -bw; x < w + bw; x += bw) {
        const shade = ((row * 7 + Math.round(x / bw) * 13) % 3);
        c.fillStyle = shade === 0 ? base : shade === 1 ? '#8E4434' : '#6D3226';
        c.fillRect(x + off + 3, row * bh + 3, bw - 6, bh - 6);
      }
    }
  });
}

/**
 * Build a complete, brightly-lit 3D Rick's Clips architectural room (floor, 3 walls, acoustic ceiling,
 * glowing ceiling cove strip, top status bar, giant swappable wall display, and optional 3D occlusion desk).
 */
export function buildStudioRoom({
  THREE, makeCanvasTexture,
  floorTex, floorRepeat = 6,
  wallTex, ceilColor = 0x33476b,
  coveColor = 0xbae6fd,
  hasDesk = true, deskX = -1.68, deskLabel = 'LAB 01', deskColor = 0x334155,
  hasRightCab = true,
}) {
  const grp = new THREE.Group();

  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(floorRepeat, floorRepeat);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.62, metalness: 0.08 })
  );
  floor.rotation.x = -Math.PI / 2;
  grp.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.78 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), wallMat);
  backWall.position.set(0, 5.5, -4.6);
  grp.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-6.5, 5.5, 1.5);
  grp.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(16, 11), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(6.5, 5.5, 1.5);
  grp.add(rightWall);

  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 16),
    new THREE.MeshStandardMaterial({ color: ceilColor, roughness: 0.84 })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, 7.65, 0);
  grp.add(ceil);

  const cove = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.14, 0.24),
    new THREE.MeshBasicMaterial({ color: coveColor })
  );
  cove.position.set(0, 6.88, -4.32);
  grp.add(cove);

  // Giant diegetic wall screen (exact 9:16 uncropped calibration!)
  const screenMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.65, 3.45), screenMat);
  screenMesh.position.set(0, 4.15, -4.45);
  const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(5.90, 3.70, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.4 })
  );
  frameMesh.position.set(0, 4.15, -4.53);
  grp.add(frameMesh, screenMesh);

  let desk = null;
  if (hasDesk) {
    desk = new THREE.Group();
    desk.position.set(deskX, 0, -0.35);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 1.45, 1.25),
      new THREE.MeshStandardMaterial({ color: deskColor, roughness: 0.45, metalness: 0.25 })
    );
    body.position.y = 0.725;
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(3.0, 0.12, 1.40),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
    );
    top.position.y = 1.50;
    const lblTex = makeCanvasTexture(256, 64, (c, w, h) => {
      c.fillStyle = '#0F172A'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#FFFFFF'; c.font = '900 32px "DejaVu Sans",sans-serif'; c.textAlign = 'center';
      c.fillText(deskLabel, w / 2, 43);
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.30), new THREE.MeshBasicMaterial({ map: lblTex }));
    sign.position.set(0, 1.15, 0.64);
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.09, 0.38), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    kb.position.set(0, 1.60, 0.16);
    desk.add(body, top, sign, kb);
    grp.add(desk);
  }

  if (hasRightCab) {
    const cab = new THREE.Group();
    cab.position.set(2.35, 0, -1.55);
    const cBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 1.55, 1.20),
      new THREE.MeshStandardMaterial({ color: deskColor, roughness: 0.45, metalness: 0.25 })
    );
    cBody.position.y = 0.775;
    const cTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.12, 1.34),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
    );
    cTop.position.y = 1.60;
    cab.add(cBody, cTop);
    [0xf8fafc, 0xef4444, 0xfacc15, 0x3b82f6].forEach((col, i) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.66, 0.46), new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }));
      b.position.set(-0.35 + i * 0.20, 2.0, -0.15);
      cab.add(b);
    });
    grp.add(cab);
  }

  return { group: grp, screenMat, screenMesh, desk };
}

/**
 * Build a crisp, 9:16-readable diegetic wall screen CanvasTexture with bold header banner & custom body drawing.
 */
export function makeWallScreenTex(makeCanvasTexture, {
  bannerText, bannerColor = '#2563EB', subLine = '', bg = '#121826', borderColor = '#38BDF8', drawBody,
}) {
  return makeCanvasTexture(1024, 620, (c, w, h) => {
    c.fillStyle = '#1E293B'; c.fillRect(0, 0, w, h);
    c.fillStyle = bannerColor; c.fillRect(20, 20, w - 40, 128);
    c.fillStyle = '#FFFFFF';
    c.font = '900 68px "Montserrat","DejaVu Sans",sans-serif';
    c.textAlign = 'center';
    c.fillText(bannerText, w / 2, 110);

    c.fillStyle = bg; c.fillRect(34, 172, w - 68, 414);
    c.strokeStyle = borderColor; c.lineWidth = 4; c.strokeRect(34, 172, w - 68, 414);

    if (subLine) {
      c.textAlign = 'left';
      c.fillStyle = '#94A3B8';
      c.font = '700 24px "DejaVu Sans Mono",monospace';
      c.fillText(subLine, 58, 214);
    }
    if (typeof drawBody === 'function') drawBody(c, w, h);
  });
}

/**
 * Draw crisp first-person POV solid-black stick hands gripping a 3D handheld device/clipboard
 * with optional logical right-hand tap/point gesture (zero weird random waving!).
 */
export function drawPovStickHands(c, { t, tapProgress = 0, tapX = 540, tapY = 960, highlightColor = '#38BDF8' }) {
  const dy = Math.sin(t * 2.0) * 4;
  c.save();
  c.strokeStyle = '#111318';
  c.fillStyle = '#111318';
  c.lineWidth = 38;
  c.lineCap = 'round';
  // Left hand holds object steadily
  c.beginPath(); c.moveTo(-20, 1940); c.lineTo(222, 1140 + dy); c.stroke();
  c.beginPath(); c.arc(232, 1120 + dy, 40, 0, Math.PI * 2); c.fill();

  // Right hand either holds right edge or smoothly reaches in to tap a specific logical target!
  const reach = Math.max(0, Math.min(1, tapProgress));
  const rx = 858 + (tapX - 858) * reach;
  const ry = 1145 + (tapY - 1145) * reach;
  c.beginPath(); c.moveTo(1100, 1940); c.lineTo(rx, ry); c.stroke();
  c.beginPath(); c.arc(rx - 8, ry - 8, 38, 0, Math.PI * 2); c.fill();

  if (reach > 0.85) {
    c.strokeStyle = highlightColor;
    c.lineWidth = 8;
    const pulseR = 52 + ((t * 90) % 36);
    c.globalAlpha = Math.max(0, 1 - ((t * 90) % 36) / 36);
    c.beginPath(); c.arc(tapX - 18, tapY - 18, pulseR, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
}

/**
 * Standard warm-vs-cool 3D studio light rig matching Rick's Clips brightness & contrast.
 */
export function addStudioLights(THREE, scene) {
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 1.08);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff5e4, 2.0);
  key.position.set(5, 10, 8);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x7dd3fc, 0.95);
  fill.position.set(-7, 6, 4);
  scene.add(fill);
  const accent = new THREE.PointLight(0x38bdf8, 8, 22, 1.5);
  accent.position.set(1.5, 4.2, 2.0);
  scene.add(accent);
  return { hemi, key, fill, accent };
}
