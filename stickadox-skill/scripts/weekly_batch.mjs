#!/usr/bin/env node
/**
 * Resumable 28-Video Weekly Stickadox Batch Runner (4 videos/day x 7 days)
 * - Names every MP4 with its clean, catchy YouTube Short title (including #shorts, no unsafe symbols)
 * - Embeds title + description + hashtags in MP4 container metadata
 * - Verifies every single MP4 with ffprobe (valid h264 1080x1920@30fps yuv420p + aac, >1MB)
 * - Automatically re-renders any file that fails verification (up to 2 retries)
 * - Resumable: skips already-verified MP4 files so interrupted runs continue seamlessly
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, '..');

function sanitizeFilename(title) {
  let clean = String(title || 'Untitled Short #shorts')
    .replace(/[\\/:*?"<>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!/#shorts\b/i.test(clean)) clean = `${clean} #shorts`;
  return clean.slice(0, 95).trim();
}

function tryVerify(mp4Path, minBytes, minDuration) {
  if (!fs.existsSync(mp4Path)) return null;
  try {
    const out = execFileSync(
      'python3',
      [
        path.join(SKILL_ROOT, 'scripts', 'verify.py'),
        mp4Path,
        '--min-bytes', String(minBytes),
        '--min-duration', String(minDuration),
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
    );
    const marker = out.indexOf('\n[');
    const jsonText = marker !== -1 ? out.slice(marker + 1) : out.slice(out.lastIndexOf('['));
    const rep = JSON.parse(jsonText)[0];
    return rep && rep.valid ? rep : null;
  } catch (err) {
    console.error(`[weekly] verify.py error for ${mp4Path}: ${err.stderr || err.message}`);
    return null;
  }
}

function main() {
  const args = process.argv.slice(2);
  let scriptsDir = path.join(SKILL_ROOT, 'weekly_scripts');
  let outDir = path.join(SKILL_ROOT, 'output', 'weekly-batch');
  let voice = process.env.STICKADOX_VOICE || 'en-US-BrianMultilingualNeural';
  let workers = 2;
  let minBytes = 1_048_576;
  let minDuration = 22;
  let maxRetries = 2;
  let startIdx = 1;
  let limit = null;
  let forceRender = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--scripts') scriptsDir = path.resolve(args[++i]);
    else if (args[i] === '--out') outDir = path.resolve(args[++i]);
    else if (args[i] === '--voice') voice = args[++i];
    else if (args[i] === '--workers') workers = Number(args[++i]);
    else if (args[i] === '--min-bytes') minBytes = Number(args[++i]);
    else if (args[i] === '--min-duration') minDuration = Number(args[++i]);
    else if (args[i] === '--start') startIdx = Math.max(1, Number(args[++i]));
    else if (args[i] === '--limit') limit = Math.max(1, Number(args[++i]));
    else if (args[i] === '--force') forceRender = true;
  }

  if (!fs.existsSync(scriptsDir)) {
    console.error(`Scripts directory not found: ${scriptsDir}`);
    process.exit(1);
  }

  const allScriptFiles = fs
    .readdirSync(scriptsDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => path.join(scriptsDir, f));

  if (!allScriptFiles.length) {
    console.error(`No script JSON files found in ${scriptsDir}`);
    process.exit(1);
  }

  const sliceStart = startIdx - 1;
  const sliceEnd = limit ? Math.min(allScriptFiles.length, sliceStart + limit) : allScriptFiles.length;
  const scriptFiles = allScriptFiles.slice(sliceStart, sliceEnd);

  fs.mkdirSync(outDir, { recursive: true });
  const qaDir = path.join(outDir, '_qa');
  fs.mkdirSync(qaDir, { recursive: true });

  const manifestPath = path.join(outDir, 'weekly_manifest.json');
  const existingMap = new Map();
  if (fs.existsSync(manifestPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      for (const v of prev.videos || []) existingMap.set(v.index, v);
    } catch {}
  }
  const startDate = new Date();
  const dailyHoursUTC = [12, 16, 20, 23]; // 4 slots per day

  for (let i = 0; i < scriptFiles.length; i++) {
    const sf = scriptFiles[i];
    const data = JSON.parse(fs.readFileSync(sf, 'utf8'));
    const globalZero = sliceStart + i;
    const globalNum = globalZero + 1;
    const idxStr = String(globalNum).padStart(2, '0');
    const cleanTitle = sanitizeFilename(data.title);
    const mp4Path = path.join(outDir, `${cleanTitle}.mp4`);
    const qaPath = path.join(qaDir, `${idxStr}_qa.jpg`);

    // Schedule: 4 videos/day for 7 days
    const dayOffset = Math.floor(globalZero / 4) + 1;
    const slotHour = dailyHoursUTC[globalZero % 4];
    const pubDate = new Date(Date.UTC(
      startDate.getUTCFullYear(),
      startDate.getUTCMonth(),
      startDate.getUTCDate() + dayOffset,
      slotHour, 0, 0
    ));

    let probeReport = forceRender ? null : tryVerify(mp4Path, minBytes, minDuration);
    if (probeReport) {
      console.log(`[weekly] [${idxStr}/${allScriptFiles.length}] SKIP (already verified): ${path.basename(mp4Path)} (${probeReport.size_mb} MB, ${probeReport.duration_sec}s)`);
    } else {
      for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
        console.log(`\n=== [${idxStr}/${allScriptFiles.length}] Rendering (attempt ${attempt}): ${cleanTitle} ===`);
        try {
          execFileSync(
            'node',
            [
              path.join(SKILL_ROOT, 'scripts', 'render.mjs'),
              sf,
              mp4Path,
              '--voice', voice,
              '--workers', String(workers),
              '--contact-sheet', qaPath,
            ],
            { stdio: 'inherit' }
          );
          probeReport = tryVerify(mp4Path, minBytes, minDuration);
          if (probeReport) {
            console.log(`[weekly] PASS [${idxStr}/${allScriptFiles.length}]: ${path.basename(mp4Path)} (${probeReport.size_mb} MB, ${probeReport.duration_sec}s)`);
            break;
          }
          console.error(`[weekly] FFprobe failed for ${mp4Path} on attempt ${attempt}; re-rendering...`);
          fs.rmSync(mp4Path, { force: true });
        } catch (err) {
          console.error(`[weekly] Render error on attempt ${attempt}: ${err.message}`);
          fs.rmSync(mp4Path, { force: true });
        }
      }
      if (!probeReport) {
        throw new Error(`Video [${idxStr}] failed rendering/ffprobe verification after ${maxRetries + 1} attempts: ${cleanTitle}`);
      }
    }

    const hashtags = (data.tags || []).map((t) => (t.startsWith('#') ? t : `#${t}`)).join(' ');
    const fullDesc = data.description.includes('#shorts')
      ? data.description
      : `${data.description} ${hashtags}`.trim();

    const TPLS = [
      ['T01', 'T01_editorial_paper'],
      ['T02', 'T02_chalkboard_academy'],
      ['T03', 'T03_blueprint_schematic'],
      ['T04', 'T04_comic_halftone'],
      ['T05', 'T05_notebook_doodle'],
      ['T06', 'T06_swiss_split'],
      ['T07', 'T07_pitch_deck'],
      ['T08', 'T08_noir_spotlight'],
      ['T09', 'T09_retro_terminal'],
      ['T10', 'T10_flat_pop_studio'],
    ];
    const [defId, defName] = TPLS[globalZero % 10];
    const tplId = data.template_id || defId;
    const tplName = data.template_name || defName;
    existingMap.set(globalNum, {
      index: globalNum,
      day: dayOffset,
      slot_of_day: (globalZero % 4) + 1,
      publish_at: pubDate.toISOString(),
      filename: `${cleanTitle}.mp4`,
      mp4_path: mp4Path,
      qa_sheet: qaPath,
      title: cleanTitle,
      description: fullDesc,
      category: data.category || 'tech_explainer',
      tags: data.tags || ['shorts', 'tech', 'facts'],
      category_id: data.category_id || '28',
      template_id: tplId,
      template_name: tplName,
      visual_signature: data.visual_signature || `${tplName} + ${data.category || 'tech_explainer'}`,
      ffprobe: probeReport,
    });

    const merged = [...existingMap.values()].sort((a, b) => a.index - b.index);
    fs.writeFileSync(
      manifestPath,
      JSON.stringify({ updated_at: new Date().toISOString(), total: merged.length, videos: merged }, null, 2),
      'utf8'
    );
  }

  const finalCount = existingMap.size;
  console.log(`\n[weekly] Batch slice complete! Total verified videos in manifest: ${finalCount}`);
  console.log(`[weekly] Manifest: ${manifestPath}`);
}

main();
