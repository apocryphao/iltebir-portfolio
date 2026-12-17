import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import sharp from 'sharp';
import { readHtml, ROOT } from './helpers.mjs';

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
