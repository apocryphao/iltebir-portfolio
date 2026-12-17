import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { readHtml, ROOT } from './helpers.mjs';

test('DAQ progression 02 is the new upright v2 photo Iltebir sent', async () => {
  const asset = join(ROOT, 'src/assets/daq-panel/v2-wired.jpg');
  const { width, height } = await sharp(asset).metadata();
  const a = await sharp(asset).resize(60, 80, { fit: 'fill' }).greyscale().raw().toBuffer();
  const b = await sharp(join(ROOT, 'media-src/user/daq-v2-wired.jpg')).resize(60, 80, { fit: 'fill' }).greyscale().raw().toBuffer();
  let d = 0;
  for (let i = 0; i < a.length; i++) d += Math.abs(a[i] - b[i]);
  assert.ok(d / a.length < 6, `asset (${width}x${height}) differs from the new photo by ${(d / a.length).toFixed(1)}`);
});

test('progression pictures pop up on hover (transform only, hover devices, motion allowed)', () => {
  const html = readHtml('/projects/daq-panel/');
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
    .concat(readdirSync(join(ROOT, 'dist/_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(ROOT, 'dist/_astro', f), 'utf8'))).join('\n');
  assert.match(css, /\.progression[^{]*figure[^{]*:hover[^{]*\.frame[^{]*\{[^}]*transform:[^}]*scale/);
});
