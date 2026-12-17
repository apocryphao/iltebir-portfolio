import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

const daq = () => $(readHtml('/projects/daq-panel/'));

test('hotfire clip is small enough for a phone connection', () => {
  const p = join(ROOT, 'public/video/hotfire.mp4');
  assert.ok(existsSync(p), 'public/video/hotfire.mp4 missing');
  assert.ok(statSync(p).size <= 1_572_864, `hotfire.mp4 is ${statSync(p).size} bytes`);
});

test('DAQ page shows the hotfire clip with the test data, before the write-up', () => {
  const html = readHtml('/projects/daq-panel/');
  const doc = daq();
  const v = doc.querySelector('section.data video');
  assert.ok(v, 'no video in the Test data section');
  assert.equal(v.getAttribute('src'), '/video/hotfire.mp4');
  for (const a of ['controls', 'muted', 'playsinline', 'poster']) assert.ok(v.hasAttribute(a), `video missing ${a}`);
  assert.equal(v.getAttribute('preload'), 'none');
  assert.ok(!v.hasAttribute('autoplay'), 'must not autoplay (reduced motion / data)');
  assert.ok(html.indexOf('aria-label="Test data"') < html.indexOf('What I did'), 'test data should come before the write-up');
});

test('hotfire clip has a caption and a text description', () => {
  const fig = daq().querySelector('section.data figure.clip');
  assert.ok(fig, 'no clip figure');
  assert.ok(fig.querySelector('figcaption').text.trim().length > 20);
  assert.ok((fig.querySelector('video').getAttribute('aria-label') ?? '').length > 20);
});

test('hotfire clip is the full video, not a cut of the end', async () => {
  const { spawnSync } = await import('node:child_process');
  const ffmpeg = (await import('ffmpeg-static')).default;
  const out = spawnSync(ffmpeg, ['-i', join(ROOT, 'public/video/hotfire.mp4')], { encoding: 'utf8' }).stderr;
  const [, h, m, s] = out.match(/Duration: (\d+):(\d+):([\d.]+)/);
  assert.ok(+h * 3600 + +m * 60 + +s >= 11.5, `clip is only ${s} s`);
});
