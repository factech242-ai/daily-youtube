#!/usr/bin/env node
/**
 * Stickadox Motion-Graphics Renderer
 * Pipeline: script.json -> edge-tts (tts.py) -> procedural SFX mix (sfx.py)
 *           -> Headless Chromium (Puppeteer, multi-browser pool) HTML5 Canvas + SVG + CSS Glow
 *           -> FFmpeg stdin pipe -> 1080x1920, 30fps, libx264, yuv420p, AAC +faststart MP4
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, '..');

function findChrome() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome/Chromium binary. Set PUPPETEER_EXECUTABLE_PATH.');
}

function parseArgs(argv) {
  const opts = {
    script: null,
    output: null,
    fps: 30,
    voice: process.env.STICKADOX_VOICE || 'en-US-AndrewNeural',
    rate: process.env.STICKADOX_RATE || '+6%',
    pitch: process.env.STICKADOX_PITCH || '+0Hz',
    format: 'jpeg', // 'jpeg' (q=93, fast) or 'png' (lossless)
    workers: Math.min(3, Math.max(1, os.cpus().length)),
    contactSheet: null,
    keepWork: false,
    maxSec: null,
    sceneModule: null,
  };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--fps') opts.fps = Number(argv[++i]);
    else if (a === '--voice') opts.voice = argv[++i];
    else if (a === '--rate') opts.rate = argv[++i];
    else if (a === '--pitch') opts.pitch = argv[++i];
    else if (a === '--format') opts.format = argv[++i];
    else if (a === '--workers') opts.workers = Math.max(1, Number(argv[++i]));
    else if (a === '--contact-sheet') opts.contactSheet = argv[++i];
    else if (a === '--keep-work') opts.keepWork = true;
    else if (a === '--max-sec') opts.maxSec = Number(argv[++i]);
    else if (a === '--scene-module') opts.sceneModule = argv[++i];
    else positional.push(a);
  }
  opts.script = positional[0];
  opts.output = positional[1];
  if (!opts.script || !opts.output) {
    console.error('Usage: node scripts/render.mjs <script.json> <output.mp4> [--scene-module scenes/<slug>.js] [--fps 30] [--workers 2] [--rate +8%] [--contact-sheet qa.jpg]');
    process.exit(1);
  }
  return opts;
}

function resolveSceneModule(scriptPath, rawModule) {
  if (!rawModule) {
    throw new Error(
      '[FACTECK v8.0] Generic widget slideshow renderer is permanently retired. ' +
      'Every script JSON MUST specify a dedicated custom "scene_module" (or pass --scene-module <path.js>) drawing literal full-bleed 1080x1920 scenes.'
    );
  }
  const candidates = [
    path.isAbsolute(rawModule) ? rawModule : null,
    path.resolve(path.dirname(scriptPath), rawModule),
    path.resolve(SKILL_ROOT, rawModule),
    path.resolve('/home/antigravity/daily-youtube', rawModule),
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error(`[FACTECK v8.0] Custom scene_module not found: ${rawModule} (checked: ${candidates.join(', ')})`);
}

function makeContactSheet(framePaths, outPath) {
  if (!framePaths.length) return;
  const cols = Math.min(4, framePaths.length);
  const rows = Math.ceil(framePaths.length / cols);
  const inputs = [];
  for (const fp of framePaths) inputs.push('-i', fp);
  const scaleFilters = framePaths.map((_, i) => `[${i}:v]scale=360:640[v${i}]`).join(';');
  const stackInputs = framePaths.map((_, i) => `[v${i}]`).join('');
  const filter = `${scaleFilters};${stackInputs}xstack=inputs=${framePaths.length}:layout=${
    framePaths
      .map((_, i) => `${(i % cols) * 360}_${Math.floor(i / cols) * 640}`)
      .join('|')
  }:fill=0x0A0E1A[out]`;

  execFileSync(
    'ffmpeg',
    ['-y', ...inputs, '-filter_complex', filter, '-map', '[out]', '-frames:v', '1', outPath],
    { stdio: 'pipe' }
  );
  console.log(`[qa] Saved contact sheet (${cols}x${rows}): ${outPath}`);
}

async function launchWorker(chromePath, sceneUrl, sceneModulePath, timeline) {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu-sandbox',
      '--font-render-hinting=none',
      '--window-size=1080,1920',
    ],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto(sceneUrl, { waitUntil: 'load' });
  await page.addScriptTag({ path: sceneModulePath });
  await page.evaluate((manifest) => window.loadManifest(manifest), timeline);
  const client = await page.createCDPSession();
  return { browser, page, client };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const scriptPath = path.resolve(opts.script);
  const outputPath = path.resolve(opts.output);
  const scriptJson = JSON.parse(fs.readFileSync(scriptPath, 'utf8'));
  const sceneModulePath = resolveSceneModule(scriptPath, opts.sceneModule || scriptJson.scene_module);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const slug = path.basename(outputPath, path.extname(outputPath));
  const workDir = path.join(path.dirname(outputPath), `.work_${slug}`);
  fs.mkdirSync(workDir, { recursive: true });

  const t0 = Date.now();
  console.log(`[render] Script: ${scriptPath}`);
  console.log(`[render] Custom Scene Module: ${sceneModulePath}`);
  console.log(`[render] Output: ${outputPath} (1080x1920 @ ${opts.fps}fps, workers=${opts.workers})`);

  // 1. Voiceover + dead-air removal + studio mic mastering + pause-aware word timings
  execFileSync(
    'python3',
    [
      path.join(SKILL_ROOT, 'scripts', 'tts.py'),
      scriptPath,
      workDir,
      `--voice=${opts.voice}`,
      `--rate=${opts.rate}`,
      `--pitch=${opts.pitch}`,
    ],
    { stdio: 'inherit' }
  );

  // 2. Procedural SFX + dark-ambient bed + FFmpeg sidechain mix
  execFileSync(
    'python3',
    [path.join(SKILL_ROOT, 'scripts', 'sfx.py'), workDir],
    { stdio: 'inherit' }
  );

  const timeline = JSON.parse(fs.readFileSync(path.join(workDir, 'timeline.json'), 'utf8'));
  const mixWav = path.join(workDir, 'mix.wav');
  const fullDuration = Number(timeline.duration);
  const renderDuration = opts.maxSec ? Math.min(fullDuration, opts.maxSec) : fullDuration;
  const totalFrames = Math.max(1, Math.ceil(renderDuration * opts.fps));
  console.log(`[render] Duration: ${renderDuration.toFixed(2)}s -> ${totalFrames} frames`);

  // 3. Launch independent Headless Chromium browser instances with per-video custom scene module
  const chromePath = findChrome();
  const sceneUrl = pathToFileURL(path.join(SKILL_ROOT, 'renderer', 'scene.html')).href;
  const workers = await Promise.all(
    Array.from({ length: opts.workers }, () => launchWorker(chromePath, sceneUrl, sceneModulePath, timeline))
  );

  // 4. Spawn FFmpeg receiver (lightweight CRF 23 + AAC 128k + faststart -> ~4-8 MB per Short)
  const vcodecIn = opts.format === 'png' ? 'png' : 'mjpeg';
  const metaTitle = String(timeline.title || slug).slice(0, 100);
  const metaTags = Array.isArray(timeline.tags)
    ? timeline.tags.map((t) => (t.startsWith('#') ? t : `#${t}`)).join(' ')
    : '';
  const metaDesc = [timeline.description || '', metaTags].filter(Boolean).join('\n').trim();

  const ffmpegArgs = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', vcodecIn,
    '-framerate', String(opts.fps),
    '-i', 'pipe:0',
    '-i', mixWav,
    '-map', '0:v:0',
    '-map', '1:a:0',
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', '21',
    '-maxrate', '950k',
    '-bufsize', '1900k',
    '-r', String(opts.fps),
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '96k',
    '-ar', '48000',
    '-metadata', `title=${metaTitle}`,
    '-metadata', `description=${metaDesc}`,
    '-metadata', `comment=${metaDesc}`,
    '-movflags', '+faststart',
    '-shortest',
    outputPath,
  ];

  const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'pipe', 'pipe'] });
  let ffmpegStderr = '';
  ffmpeg.stderr.on('data', (chunk) => {
    ffmpegStderr += chunk.toString();
  });

  const ffmpegDone = new Promise((resolve, reject) => {
    ffmpeg.on('error', reject);
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}:\n${ffmpegStderr.slice(-1200)}`));
    });
  });

  const qaIndices = new Set();
  const qaMap = new Map();
  if (opts.contactSheet) {
    const sampleCount = Math.min(8, totalFrames);
    for (let i = 0; i < sampleCount; i++) {
      qaIndices.add(Math.floor(((i + 0.5) / sampleCount) * totalFrames));
    }
  }

  const captureOpts =
    opts.format === 'png'
      ? { format: 'png' }
      : { format: 'jpeg', quality: 92, optimizeForSpeed: true };

  try {
    const tRender = Date.now();
    const batchSize = workers.length;
    for (let base = 0; base < totalFrames; base += batchSize) {
      const tasks = [];
      for (let w = 0; w < batchSize && base + w < totalFrames; w++) {
        const frameIdx = base + w;
        const { page, client } = workers[w];
        tasks.push(
          (async () => {
            if (opts.format === 'jpeg') {
              const dataUrl = await page.evaluate(
                (idx, total, fps) => window.renderFrameDataUrl(idx, total, fps, 0.90),
                frameIdx,
                totalFrames,
                opts.fps
              );
              const b64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
              return { frameIdx, buf: Buffer.from(b64, 'base64') };
            }
            await page.evaluate(
              (idx, total, fps) => window.renderFrame(idx, total, fps),
              frameIdx,
              totalFrames,
              opts.fps
            );
            const { data } = await client.send('Page.captureScreenshot', captureOpts);
            return { frameIdx, buf: Buffer.from(data, 'base64') };
          })()
        );
      }

      const results = await Promise.all(tasks);
      for (const { frameIdx, buf } of results) {
        if (qaIndices.has(frameIdx)) {
          const qaFile = path.join(workDir, `qa_${String(frameIdx).padStart(5, '0')}.${opts.format === 'png' ? 'png' : 'jpg'}`);
          fs.writeFileSync(qaFile, buf);
          qaMap.set(frameIdx, qaFile);
        }
        if (!ffmpeg.stdin.write(buf)) {
          await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
        }
        if ((frameIdx + 1) % 150 === 0 || frameIdx === totalFrames - 1) {
          const elapsed = (Date.now() - tRender) / 1000;
          const fpsRate = ((frameIdx + 1) / Math.max(0.1, elapsed)).toFixed(1);
          const pct = (((frameIdx + 1) / totalFrames) * 100).toFixed(0);
          console.log(`[render] Frame ${frameIdx + 1}/${totalFrames} (${pct}%) - ${elapsed.toFixed(1)}s (${fpsRate} fps)`);
        }
      }
    }

    ffmpeg.stdin.end();
    await ffmpegDone;

    if (opts.contactSheet && qaMap.size) {
      const sortedQa = [...qaMap.entries()].sort((a, b) => a[0] - b[0]).map((e) => e[1]);
      makeContactSheet(sortedQa, path.resolve(opts.contactSheet));
    }
  } finally {
    await Promise.all(workers.map((w) => w.browser.close().catch(() => {})));
  }

  // Strict <= 4.50 MB target (hard ceiling 4.60 MB) 2-pass slow clamp
  const MAX_SAFE_BYTES = Math.floor(4.50 * 1024 * 1024);
  if (fs.statSync(outputPath).size > MAX_SAFE_BYTES) {
    const tmpSmall = path.join(workDir, 'clamped.mp4');
    const passLog = path.join(workDir, 'ff2pass');
    const targetBits = 4.30 * 1024 * 1024 * 8;
    const audioBps = 96_000;
    const videoKbps = Math.max(320, Math.floor((targetBits / Math.max(10, renderDuration) - audioBps) / 1000));
    console.log(`[render] 2-pass libx264 slow clamp <= 4.5 MB (target video=${videoKbps}k)...`);
    execFileSync(
      'ffmpeg',
      [
        '-y', '-i', outputPath,
        '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p',
        '-b:v', `${videoKbps}k`, '-maxrate', `${Math.round(videoKbps * 1.15)}k`, '-bufsize', `${videoKbps * 2}k`,
        '-pass', '1', '-passlogfile', passLog, '-an', '-f', 'mp4', '/dev/null',
      ],
      { stdio: 'pipe' }
    );
    execFileSync(
      'ffmpeg',
      [
        '-y', '-i', outputPath,
        '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p',
        '-b:v', `${videoKbps}k`, '-maxrate', `${Math.round(videoKbps * 1.15)}k`, '-bufsize', `${videoKbps * 2}k`,
        '-pass', '2', '-passlogfile', passLog,
        '-c:a', 'aac', '-b:a', '96k', '-ar', '48000',
        '-movflags', '+faststart',
        tmpSmall,
      ],
      { stdio: 'pipe' }
    );
    fs.renameSync(tmpSmall, outputPath);
  }

  if (!opts.keepWork) {
    fs.rmSync(workDir, { recursive: true, force: true });
  }

  const totalSec = ((Date.now() - t0) / 1000).toFixed(1);
  const sizeMB = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2);
  console.log(`[render] Done: ${outputPath} (${sizeMB} MB in ${totalSec}s)`);
}

main().catch((err) => {
  console.error('[render] ERROR:', err);
  process.exit(1);
});
