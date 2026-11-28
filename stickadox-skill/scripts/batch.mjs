#!/usr/bin/env node
/**
 * Stickadox 4-Video Batch Orchestrator
 * Renders a batch of script JSON files into output/01_<slug>.mp4 ... output/04_<slug>.mp4,
 * verifies every MP4 with ffprobe (valid video + audio streams, >1MB), and writes
 * output/batch_manifest.json with staggered YouTube scheduling metadata.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, '..');

function slugify(str) {
  return String(str || 'short')
    .toLowerCase()
    .replace(/#shorts/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48) || 'short';
}

function main() {
  const args = process.argv.slice(2);
  let scriptsDir = null;
  let outDir = path.resolve(process.cwd(), 'output');
  let voice = process.env.STICKADOX_VOICE || 'en-US-BrianMultilingualNeural';
  let minBytes = 1_048_576;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--out') outDir = path.resolve(args[++i]);
    else if (args[i] === '--voice') voice = args[++i];
    else if (args[i] === '--min-bytes') minBytes = Number(args[++i]);
    else scriptsDir = path.resolve(args[i]);
  }

  if (!scriptsDir || !fs.existsSync(scriptsDir)) {
    console.error('Usage: node scripts/batch.mjs <scripts_dir> [--out output/] [--voice en-US-BrianMultilingualNeural]');
    process.exit(1);
  }

  const scriptFiles = fs
    .readdirSync(scriptsDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => path.join(scriptsDir, f));

  if (!scriptFiles.length) {
    console.error(`No .json script files found in ${scriptsDir}`);
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });
  const results = [];
  const now = new Date();

  for (let i = 0; i < scriptFiles.length; i++) {
    const sf = scriptFiles[i];
    const data = JSON.parse(fs.readFileSync(sf, 'utf8'));
    const idxStr = String(i + 1).padStart(2, '0');
    const slug = slugify(data.slug || data.title || path.basename(sf, '.json'));
    const mp4Path = path.join(outDir, `${idxStr}_${slug}.mp4`);
    const qaPath = path.join(outDir, `${idxStr}_${slug}_qa.jpg`);

    console.log(`\n=== [${idxStr}/${String(scriptFiles.length).padStart(2, '0')}] Rendering: ${data.title || slug} ===`);
    execFileSync(
      'node',
      [
        path.join(SKILL_ROOT, 'scripts', 'render.mjs'),
        sf,
        mp4Path,
        '--voice', voice,
        '--contact-sheet', qaPath,
      ],
      { stdio: 'inherit' }
    );

    const verifyOut = execFileSync(
      'python3',
      [
        path.join(SKILL_ROOT, 'scripts', 'verify.py'),
        mp4Path,
        '--min-bytes', String(minBytes),
      ],
      { encoding: 'utf8' }
    );

    // Extract JSON array printed at end of verify.py output
    const marker = verifyOut.indexOf('\n[');
    const jsonText = marker !== -1 ? verifyOut.slice(marker + 1) : verifyOut.slice(verifyOut.lastIndexOf('['));
    const probeReport = JSON.parse(jsonText)[0];

    // Stagger scheduled publish times (+6 hours apart starting +2 hours from now)
    const schedTime = new Date(now.getTime() + (2 + i * 6) * 3600 * 1000).toISOString();

    results.push({
      index: i + 1,
      script: sf,
      mp4: mp4Path,
      qa_contact_sheet: qaPath,
      title: data.title,
      description: data.description,
      tags: data.tags || ['shorts', 'psychology', 'whatif', 'stickadox'],
      category_id: data.category_id || '27',
      suggested_publish_at: schedTime,
      ffprobe: probeReport,
    });
  }

  const manifestPath = path.join(outDir, 'batch_manifest.json');
  fs.writeFileSync(
    manifestPath,
    JSON.stringify({ created_at: now.toISOString(), count: results.length, videos: results }, null, 2),
    'utf8'
  );
  console.log(`\n[batch] All ${results.length} videos rendered & verified! Manifest: ${manifestPath}`);
}

main();
