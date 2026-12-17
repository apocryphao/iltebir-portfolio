import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHtml, $ } from './helpers.mjs';

test('SAR photos lead with the combined map of all antenna stops, full width', () => {
  const figs = $(readHtml('/projects/sar-radar/')).querySelectorAll('section.gallery figure');
  const first = figs[0];
  assert.match(first.querySelector('a.frame').getAttribute('href'), /object-map/);
  assert.ok(first.classList.contains('wide'), 'combined map should span the full grid');
  assert.match(first.querySelector('figcaption').text, /all five antenna stops/i);
});
