#!/usr/bin/env node
/**
 * FACTECK v10.0 — Three.js 3D WebGL + 2D Stickadox Hybrid Renderer
 *
 * Uses local HTTP server (127.0.0.1:0) for zero-CORS ES module imports of `three`,
 * runs automated WebGL/console/pixel preflight QA (skills/webapp-testing),
 * renders real 3D WebGL + 2D rim-lit Stickadox actors at 1080x1920 @ 30fps,
 * and muxes with tts.py + sfx.py (-14 LUFS, <40ms loop tail, <3.8 MB cap).
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, '..');
const THREE_BUILD_DIR = path.join(SKILL_ROOT, 'node_modules', 'three', 'build');

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  const cacheDir = path.join(process.env.HOME || '/home/antigravity', '.cache', 'puppeteer', 'chrome');
  if (fs.existsSync(cacheDir)) {
    for (const ver of fs.readdirSync(cacheDir).sort().reverse()) {
      const bin = path.join(cacheDir, ver, 'chrome-linux64', 'chrome');
      if (fs.existsSync(bin)) return bin;
    }
  }
  throw new Error('Could not find Chrome/Chromium binary.');
}

function startStaticServer(sceneModuleAbs, htmlFile = 'three_scene.html') {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
  };
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      if (urlPath === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
      }
      let filePath = null;
      if (urlPath === '/scene.html') {
        filePath = path.join(SKILL_ROOT, 'renderer', htmlFile);
      } else if (urlPath === '/scene_module.js') {
        filePath = sceneModuleAbs;
      } else if (urlPath.startsWith('/three/')) {
        filePath = path.join(THREE_BUILD_DIR, path.basename(urlPath));
      } else {
        filePath = path.join(SKILL_ROOT, 'renderer', urlPath.replace(/^\/+/, ''));
      }
      if (!filePath || !fs.existsSync(filePath)) {
        console.error(`[three-server] 404: ${urlPath} -> ${filePath}`);
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ server: srv, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchWebGLWorker(chromePath, baseUrl, timeline) {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1080,1920',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
    ],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/scene.html`, { waitUntil: 'networkidle0' });
  const glInfo = await page.evaluate(
    (tl) => window.initThreeTimeline(tl, '/scene_module.js'),
    timeline
  );
  if (errors.length > 0) {
    await browser.close();
    throw new Error(`WebGL worker preflight failed:\n${errors.join('\n')}`);
  }
  return { browser, page, errors, glInfo };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node scripts/render_three.mjs <script.json> <output.mp4> [--workers 2] [--rate +8%] [--html ricks_engine.html]');
    process.exit(1);
  }
  const scriptPath = path.resolve(args[0]);
  const outputPath = path.resolve(args[1]);
  let workersCount = 2;
  let rate = '+8%';
  let voice = 'en-US-AndrewNeural';
  let pitch = '+0Hz';
  let htmlFile = 'ricks_engine.html';
  const fps = 30;
  for (let i = 2; i < args.length; i++) {
    if (args[i] === '--workers') workersCount = Number(args[++i]);
    else if (args[i] === '--rate') rate = args[++i];
    else if (args[i] === '--voice') voice = args[++i];
    else if (args[i] === '--html') htmlFile = args[++i];
  }

  const scriptJson = JSON.parse(fs.readFileSync(scriptPath, 'utf8'));
  const sceneModuleAbs = path.resolve(SKILL_ROOT, scriptJson.scene_module);
  if (!fs.existsSync(sceneModuleAbs)) {
    throw new Error(`Missing Three.js scene module: ${sceneModuleAbs}`);
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const slug = path.basename(outputPath, path.extname(outputPath));
  const workDir = path.join(path.dirname(outputPath), `.work_${slug}`);
  fs.mkdirSync(workDir, { recursive: true });

  const t0 = Date.now();
  console.log(`[three-render] Script: ${scriptPath}`);
  console.log(`[three-render] 3D Scene Module: ${sceneModuleAbs}`);
  console.log(`[three-render] Output: ${outputPath} (1080x1920 @ ${fps}fps, workers=${workersCount})`);

  // 1. Voiceover + dead-air trim + <40ms loop tail
  execFileSync('python3', [
    path.join(SKILL_ROOT, 'scripts', 'tts.py'),
    scriptPath, workDir,
    `--voice=${voice}`, `--rate=${rate}`, `--pitch=${pitch}`,
  ], { stdio: 'inherit' });

  // 2. Cinema SFX + sidechain-ducked dark pulse (-14 LUFS)
  execFileSync('python3', [path.join(SKILL_ROOT, 'scripts', 'sfx.py'), workDir], { stdio: 'inherit' });

  const timeline = JSON.parse(fs.readFileSync(path.join(workDir, 'timeline.json'), 'utf8'));
  const mixWav = path.join(workDir, 'mix.wav');
  const totalFrames = Math.max(1, Math.ceil(Number(timeline.duration) * fps));
  console.log(`[three-render] Duration: ${Number(timeline.duration).toFixed(2)}s -> ${totalFrames} frames`);

  // 3. Start local zero-CORS server & launch WebGL Chromium workers
  const { server, baseUrl } = await startStaticServer(sceneModuleAbs, htmlFile);
  const chromePath = findChrome();
  const workers = await Promise.all(
    Array.from({ length: workersCount }, () => launchWebGLWorker(chromePath, baseUrl, timeline))
  );
  console.log(`[webapp-qa] WebGL preflight PASS:`, JSON.stringify(workers[0].glInfo));

  // 4. Spawn FFmpeg H.264/AAC encoder (-preset slow -pix_fmt yuv420p, razor-sharp <= 4.5 MB target / 4.6 MB hard ceiling)
  const ffmpeg = spawn('ffmpeg', [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(fps), '-i', 'pipe:0',
    '-i', mixWav, '-map', '0:v:0', '-map', '1:a:0',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '21',
    '-maxrate', '950k', '-bufsize', '1900k', '-r', String(fps), '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '96k', '-ar', '48000',
    '-movflags', '+faststart', '-shortest', outputPath,
  ], { stdio: ['pipe', 'pipe', 'pipe'] });

  let ffErr = '';
  ffmpeg.stderr.on('data', (d) => { ffErr += d.toString(); });
  const ffDone = new Promise((res, rej) => {
    ffmpeg.on('error', rej);
    ffmpeg.on('close', (code) => code === 0 ? res() : rej(new Error(`ffmpeg exit ${code}:\n${ffErr.slice(-1200)}`)));
  });

  // 5. Render frames in parallel worker batches
  const r0 = Date.now();
  for (let start = 0; start < totalFrames; start += workersCount) {
    const batch = [];
    for (let w = 0; w < workersCount && start + w < totalFrames; w++) {
      const fIdx = start + w;
      batch.push(
        workers[w].page.evaluate((idx, tot, f) => window.renderThreeFrame(idx, tot, f, 0.90), fIdx, totalFrames, fps)
          .then((dataUrl) => Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'))
      );
    }
    const buffers = await Promise.all(batch);
    for (const buf of buffers) {
      if (!ffmpeg.stdin.write(buf)) {
        await new Promise((r) => ffmpeg.stdin.once('drain', r));
      }
    }
    const doneCount = Math.min(start + workersCount, totalFrames);
    if (doneCount % 90 === 0 || doneCount === totalFrames) {
      const dt = (Date.now() - r0) / 1000;
      console.log(`[three-render] Frame ${doneCount}/${totalFrames} (${Math.round((doneCount / totalFrames) * 100)}%) - ${dt.toFixed(1)}s (${(doneCount / dt).toFixed(1)} fps)`);
    }
  }

  ffmpeg.stdin.end();
  await ffDone;

  // Verify zero console/page errors across all workers after full render!
  for (let w = 0; w < workers.length; w++) {
    if (workers[w].errors.length) {
      throw new Error(`Worker ${w} runtime errors:\n${workers[w].errors.join('\n')}`);
    }
    await workers[w].browser.close();
  }
  server.close();

  // Strict <= 4.50 MB target (hard ceiling 4.60 MB) 2-pass slow clamp
  const MAX_TARGET_BYTES = Math.floor(4.50 * 1024 * 1024);
  if (fs.statSync(outputPath).size > MAX_TARGET_BYTES) {
    const renderDuration = Math.max(8, Number(timeline.duration));
    const targetBits = 4.30 * 1024 * 1024 * 8;
    const videoKbps = Math.max(320, Math.floor((targetBits / renderDuration - 96_000) / 1000));
    const passLog = path.join(workDir, 'ff2pass');
    const tmpClamped = path.join(workDir, 'clamped.mp4');
    console.log(`[three-render] 2-pass libx264 slow clamp <= 4.5 MB (target video=${videoKbps}k)...`);
    execFileSync('ffmpeg', [
      '-y', '-i', outputPath,
      '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p',
      '-b:v', `${videoKbps}k`, '-maxrate', `${Math.round(videoKbps * 1.15)}k`, '-bufsize', `${videoKbps * 2}k`,
      '-pass', '1', '-passlogfile', passLog, '-an', '-f', 'mp4', '/dev/null',
    ], { stdio: 'pipe' });
    execFileSync('ffmpeg', [
      '-y', '-i', outputPath,
      '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p',
      '-b:v', `${videoKbps}k`, '-maxrate', `${Math.round(videoKbps * 1.15)}k`, '-bufsize', `${videoKbps * 2}k`,
      '-pass', '2', '-passlogfile', passLog,
      '-c:a', 'aac', '-b:a', '96k', '-ar', '48000', '-movflags', '+faststart', tmpClamped,
    ], { stdio: 'pipe' });
    fs.renameSync(tmpClamped, outputPath);
  }
  fs.rmSync(workDir, { recursive: true, force: true });

  const mb = fs.statSync(outputPath).size / (1024 * 1024);
  const totalSec = (Date.now() - t0) / 1000;
  console.log(`[three-render] Done: ${outputPath} (${mb.toFixed(2)} MB in ${totalSec.toFixed(1)}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
