import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, walk } from './helpers.mjs';

test('cad loop is small enough for the homepage', () => {
  const p = join(ROOT, 'public/video/cad-loop.mp4');
  assert.ok(existsSync(p), 'cad-loop.mp4 missing');
  assert.ok(statSync(p).size <= 1_572_864, `cad-loop.mp4 is ${statSync(p).size} bytes`);
});

test('every prepared asset is under 600 KB', () => {
  const files = walk(join(ROOT, 'src/assets'));
  assert.ok(files.length >= 30, `only ${files.length} assets prepared`);
  for (const f of files) assert.ok(statSync(f).size <= 600 * 1024, `${f} is ${statSync(f).size} bytes`);
});

test('hotfire charts exist for both Nov 15 runs', () => {
  for (const n of ['hotfire-1655.svg', 'hotfire-1922.svg'])
    assert.ok(existsSync(join(ROOT, 'src/assets/charts', n)), `${n} missing`);
});
