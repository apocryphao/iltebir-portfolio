import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

const PDF = '/docs/moose1-final-design-report.pdf';
const links = (route) => $(readHtml(route)).querySelectorAll('a').map((a) => a.getAttribute('href') ?? '');

test('Moose 1 report is hosted and small enough to open on a phone', () => {
  const p = join(ROOT, 'public', PDF);
  assert.ok(existsSync(p), 'report PDF missing');
  assert.ok(statSync(p).size <= 5_000_000, `report is ${statSync(p).size} bytes`);
});

test('Feed System page links the report, the authors page and the feed section', () => {
  const l = links('/projects/feed-system/');
  for (const h of [PDF, `${PDF}#page=4`, `${PDF}#page=37`]) assert.ok(l.includes(h), `missing link ${h}`);
  assert.match(readHtml('/projects/feed-system/'), /author/i);
});

test('DAQ page links the report\'s DAQ section', () => {
  assert.ok(links('/projects/daq-panel/').includes(`${PDF}#page=47`));
});

test('report button opens in a new tab', () => {
  const a = $(readHtml('/projects/feed-system/')).querySelector(`.links a[href="${PDF}"]`);
  assert.ok(a, 'no report button next to the project facts');
  assert.equal(a.getAttribute('target'), '_blank');
});
