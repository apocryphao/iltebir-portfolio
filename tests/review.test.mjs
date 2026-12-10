import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import sharp from 'sharp';
import { readHtml, $, SITE, DIST } from './helpers.mjs';

test('no unconfirmed flight claim for Goose 4', () => {
  assert.doesNotMatch(readHtml('/projects/circuit-boards/'), /flown/i);
});

test('link-preview images are 1.91:1 landscape, at least 600 px wide, on every project page', async () => {
  for (const s of ['daq-panel', 'circuit-boards', 'feed-system', 'tvc', 'sar-radar']) {
    const url = $(readHtml(`/projects/${s}/`)).querySelector('meta[property="og:image"]').getAttribute('content');
    const meta = await sharp(join(DIST, url.replace(SITE, ''))).metadata();
    assert.ok(meta.width >= 600 && Math.abs(meta.width / meta.height - 1200 / 630) < 0.01, `${s} og image is ${meta.width}x${meta.height}`);
  }
});
