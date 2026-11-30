#!/usr/bin/env node
/**
 * Render 1 full-resolution (1080x1920) PNG showcase frame from each of the 10 FACTECK v5.0 templates
 * (T01..T10) + a crisp 5x2 comparison contact sheet for instant visual QA.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'output', 'template_showcase_10');
fs.mkdirSync(OUT_DIR, { recursive: true });

const SHOWCASE_SPECS = [
  {
    id: 'T01', name: 'T01_editorial_paper',
    title: 'How Netflix Destroyed Blockbuster',
    scene: {
      start: 0, end: 4, prop: 'rejected_check', prop_label: '$50,000,000',
      layout: 'actor_left', gesture: 'point_prop', emotion: 'shocked',
      callout: { big: '$50M', sub: 'OFFER REJECTED · 2000' },
      words: [
        { word: 'BLOCKBUSTER', start: 0.0, end: 0.5 },
        { word: 'LAUGHED', start: 0.5, end: 1.0 },
        { word: 'AT', start: 1.0, end: 1.3 },
        { word: 'NETFLIX', start: 1.3, end: 1.8 },
        { word: 'FOR', start: 1.8, end: 2.1 },
        { word: '$50M', start: 2.1, end: 3.0 },
      ],
    },
  },
  {
    id: 'T02', name: 'T02_chalkboard_academy',
    title: 'How Noise-Canceling Headphones Erase Sound',
    scene: {
      start: 0, end: 4, prop: 'sound_waves_cancel', prop_label: 'ANTI-WAVE',
      layout: 'actor_left', gesture: 'explain', emotion: 'confident',
      callout: { big: '180°', sub: 'INVERTED SOUND WAVE' },
      words: [
        { word: 'OPPOSITE', start: 0.0, end: 0.6 },
        { word: 'WAVES', start: 0.6, end: 1.3 },
        { word: 'CANCEL', start: 1.3, end: 2.2 },
        { word: 'NOISE', start: 2.2, end: 3.0 },
      ],
    },
  },
  {
    id: 'T03', name: 'T03_blueprint_schematic',
    title: 'How TSMC Controls 90% Of Advanced Chips',
    scene: {
      start: 0, end: 4, prop: 'gpu_chip', prop_label: '3NM CHIP',
      layout: 'actor_right', gesture: 'point_prop', emotion: 'focused',
      callout: { big: '90%', sub: 'ADVANCED SILICON SHARE' },
      words: [
        { word: 'TSMC', start: 0.0, end: 0.5 },
        { word: 'PRINTS', start: 0.5, end: 1.1 },
        { word: '3NM', start: 1.1, end: 1.8 },
        { word: 'CHIPS', start: 1.8, end: 2.8 },
      ],
    },
  },
  {
    id: 'T04', name: 'T04_comic_halftone',
    title: '7 Wild Tech Facts In 30 Seconds',
    scene: {
      start: 0, end: 4, prop: 'red_dvd_envelope', prop_label: 'DVD MAIL',
      fact_number: 3,
      layout: 'actor_left', gesture: 'celebrate', emotion: 'shocked',
      callout: { big: '$0 FEES', sub: 'DISRUPTED RENTALS' },
      words: [
        { word: 'ZERO', start: 0.0, end: 0.5 },
        { word: 'LATE', start: 0.5, end: 1.1 },
        { word: 'FEES', start: 1.1, end: 1.8 },
        { word: 'FOREVER!', start: 1.8, end: 2.8 },
      ],
    },
  },
  {
    id: 'T05', name: 'T05_notebook_doodle',
    title: 'How NVIDIA Started In A Dennys Booth',
    scene: {
      start: 0, end: 4, prop: 'dennys_booth', prop_label: "DENNY'S · 1993",
      layout: 'actor_left', gesture: 'explain', emotion: 'curious',
      callout: { big: '$3T', sub: 'FROM ONE NAPKIN SKETCH' },
      words: [
        { word: 'THREE', start: 0.0, end: 0.5 },
        { word: 'FOUNDERS', start: 0.5, end: 1.2 },
        { word: 'SKETCHED', start: 1.2, end: 2.0 },
        { word: 'NVIDIA', start: 2.0, end: 3.0 },
      ],
    },
  },
  {
    id: 'T06', name: 'T06_swiss_split',
    title: 'How Undersea Cables Carry 99% Of The Internet',
    scene: {
      start: 0, end: 4, prop: 'undersea_cable', prop_label: 'FIBER',
      layout: 'actor_right', gesture: 'point_prop', emotion: 'intense',
      callout: { big: '99% DATA', sub: 'UNDERWATER FIBER CABLES' },
      words: [
        { word: 'NOT', start: 0.0, end: 0.4 },
        { word: 'SATELLITES', start: 0.4, end: 1.3 },
        { word: 'OCEAN', start: 1.3, end: 2.0 },
        { word: 'CABLES', start: 2.0, end: 2.9 },
      ],
    },
  },
  {
    id: 'T07', name: 'T07_pitch_deck',
    title: 'How Amazon Built AWS Into A $100B Cash Machine',
    scene: {
      start: 0, end: 4, prop: 'rising_rocket_chart', prop_label: 'AWS GROWTH',
      layout: 'actor_left', gesture: 'point_prop', emotion: 'confident',
      callout: { big: '$100B/YR', sub: 'CLOUD INFRASTRUCTURE ARR' },
      words: [
        { word: 'RENTING', start: 0.0, end: 0.6 },
        { word: 'SPARE', start: 0.6, end: 1.2 },
        { word: 'SERVERS', start: 1.2, end: 2.0 },
        { word: 'WON', start: 2.0, end: 2.8 },
      ],
    },
  },
  {
    id: 'T08', name: 'T08_noir_spotlight',
    title: 'How Blockbuster Collapsed To Bankruptcy',
    scene: {
      start: 0, end: 4, prop: 'falling_chart', prop_label: 'BANKRUPT',
      layout: 'actor_left', gesture: 'shock', emotion: 'overwhelmed',
      callout: { big: '9,000 → 1', sub: 'STORES LEFT STANDING' },
      words: [
        { word: 'TEN', start: 0.0, end: 0.5 },
        { word: 'YEARS', start: 0.5, end: 1.2 },
        { word: 'LATER', start: 1.2, end: 1.9 },
        { word: 'BANKRUPT', start: 1.9, end: 2.9 },
      ],
    },
  },
  {
    id: 'T09', name: 'T09_retro_terminal',
    title: 'How Encryption Keeps Messages Private',
    scene: {
      start: 0, end: 4, prop: 'server_rack', prop_label: 'AES-256',
      layout: 'actor_right', gesture: 'explain', emotion: 'focused',
      callout: { big: '256-BIT', sub: 'ZERO-KNOWLEDGE LOCK' },
      words: [
        { word: 'SERVERS', start: 0.0, end: 0.6 },
        { word: 'ONLY', start: 0.6, end: 1.1 },
        { word: 'SEE', start: 1.1, end: 1.6 },
        { word: 'CIPHERTEXT', start: 1.6, end: 2.8 },
      ],
    },
  },
  {
    id: 'T10', name: 'T10_flat_pop_studio',
    title: 'How YouTube Started As A Dating Site',
    scene: {
      start: 0, end: 4, prop: 'youtube_heart_video', prop_label: 'PIVOT',
      layout: 'actor_left', gesture: 'celebrate', emotion: 'confident',
      callout: { big: '$1.65B', sub: 'GOOGLE ACQUISITION · 2006' },
      words: [
        { word: 'FROM', start: 0.0, end: 0.5 },
        { word: 'DATING', start: 0.5, end: 1.2 },
        { word: 'FLOP', start: 1.2, end: 1.9 },
        { word: 'TO', start: 1.9, end: 2.3 },
        { word: 'YOUTUBE', start: 2.3, end: 3.1 },
      ],
    },
  },
];

const chromePath = ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
const sceneUrl = pathToFileURL(path.join(ROOT, 'renderer', 'scene.html')).href;

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none', '--window-size=1080,1920'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
await page.goto(sceneUrl, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);

const pngPaths = [];
for (const spec of SHOWCASE_SPECS) {
  const manifest = {
    title: spec.title,
    template_id: spec.id,
    template_name: spec.name,
    duration: 4.0,
    scenes: [spec.scene],
  };
  await page.evaluate((m) => {
    window.loadManifest(m);
    window.renderFrame(54, 120, 30); // t = 1.8s (fully entered, active word highlighted!)
  }, manifest);

  const outPng = path.join(OUT_DIR, `${spec.name}.png`);
  await page.screenshot({ path: outPng, type: 'png' });
  pngPaths.push(outPng);
  console.log(`[showcase] Rendered ${spec.name}.png`);
}

await browser.close();

// Build a crisp 5x2 showcase montage (2700x1920 -> 540x960 per tile!)
const montagePath = path.join(OUT_DIR, 'all_10_templates_showcase.jpg');
const inputs = pngPaths.flatMap((p) => ['-i', p]);
const scales = pngPaths.map((_, i) => `[${i}:v]scale=432:768[v${i}]`).join(';');
const stackIn = pngPaths.map((_, i) => `[v${i}]`).join('');
const layout = pngPaths.map((_, i) => `${(i % 5) * 432}_${Math.floor(i / 5) * 768}`).join('|');
execFileSync('ffmpeg', [
  '-y', ...inputs,
  '-filter_complex', `${scales};${stackIn}xstack=inputs=10:layout=${layout}:fill=0x0F172A[out]`,
  '-map', '[out]', '-frames:v', '1', '-q:v', '2', montagePath,
], { stdio: 'pipe' });

console.log(`[showcase] Saved 5x2 showcase sheet: ${montagePath}`);
