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

const feed = () => $(readHtml('/projects/feed-system/'));

test('key numbers: no feed-line ΔP row; lines are ½" gas/pressurant and ¾" run lines', () => {
  const rows = feed().querySelectorAll('.prose tr').map((r) => r.text);
  assert.ok(!rows.some((r) => /Feed-line/.test(r)), 'feed-line ΔP row still there');
  const lines = rows.find((r) => /^\s*Lines/.test(r)) ?? '';
  assert.match(lines, /½″?"?[^,]*(gas|pressurant)/i);
  assert.match(lines, /¾″?"?[^,]*run lines/i);
});

test('the DAQ panel is described as running this system, not as something this work fed into', () => {
  const html = readHtml('/projects/feed-system/');
  assert.ok(!/fed straight into/.test(html));
  const li = feed().querySelectorAll('.prose li').map((l) => l.text).find((t) => /control and DAQ panel/.test(t)) ?? '';
  assert.match(li, /actuat|fires|runs/);
});

test('explains the custom double-acting pneumatic cylinders that open and close the valves', () => {
  const li = feed().querySelectorAll('.prose li').map((l) => l.text).find((t) => /^Valve actuation/.test(t)) ?? '';
  for (const w of ['pneumatic cylinder', 'solenoid', 'double-acting', 'open', 'close']) assert.ok(li.includes(w), `missing "${w}" in: ${li}`);
});

test('DAQ photos include the top-down v1 shot, right after "v1 on the bench"', () => {
  const figs = $(readHtml('/projects/daq-panel/')).querySelectorAll('section.gallery figure');
  const i = figs.findIndex((f) => /v1-top/.test(f.querySelector('a.frame').getAttribute('href')));
  assert.ok(i > 0, 'v1 top-down photo missing');
  assert.match(figs[i - 1].querySelector('figcaption').text, /v1 on the bench/);
});
