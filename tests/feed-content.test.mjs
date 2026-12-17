import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import sharp from 'sharp';
import { readHtml, ROOT, $ } from './helpers.mjs';

test('feed page drops the photos Iltebir asked to remove (one was not the team\'s)', () => {
  const html = readHtml('/projects/feed-system/');
  for (const c of ['Fittings close-up', 'Braided flex lines', 'Plumbing routing in SolidWorks', 'Pressure-drop budget']) {
    assert.ok(!html.includes(c), `still shows "${c}"`);
  }
});

test('feed P&ID is the Arbalest diagram with the legend (831x537)', async () => {
  const m = await sharp(join(ROOT, 'src/assets/feed-system/pid.png')).metadata();
  assert.deepEqual([m.width, m.height], [831, 537]);
});

test('DAQ photos include the shot of me at the panel on the test site', () => {
  const hrefs = $(readHtml('/projects/daq-panel/')).querySelectorAll('.gallery a.frame').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.some((h) => /at-test-site/.test(h)));
});

test('Feed photos include the engine-on-stand render', () => {
  const hrefs = $(readHtml('/projects/feed-system/')).querySelectorAll('.gallery a.frame').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.some((h) => /engine-on-stand-render/.test(h)));
});

test('DAQ photos drop the ones Iltebir asked to remove (the ground-station plots were not the team\'s)', () => {
  const html = readHtml('/projects/daq-panel/');
  for (const c of ['Live sensor plots', 'New connector plate', 'Elk sensor and valve map', 'System block diagram', 'v1 enclosure CAD', 'First breadboard tests']) {
    assert.ok(!html.includes(c), `still shows "${c}"`);
  }
  assert.ok(html.includes('DIN-rail modules and terminal blocks'), 'DIN-rail photo should stay');
});

test('Launch Canada photo is cropped to the v1 box and stand (no longer a tall portrait)', async () => {
  const m = await sharp(join(ROOT, 'src/assets/daq-panel/v1-launch-canada.jpg')).metadata();
  assert.ok(m.width >= m.height, `still ${m.width}x${m.height}`);
});
