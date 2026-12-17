import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHtml, $ } from './helpers.mjs';

const page = () => $(readHtml('/projects/feed-system/'));
const hrefs = (sel) => page().querySelectorAll(sel).map((a) => a.getAttribute('href'));

test('Feed System has a CAD progression section right after Photos & drawings', () => {
  const sections = page().querySelectorAll('main section').map((s) => s.classList.value.join(' '));
  const g = sections.findIndex((c) => /gallery/.test(c));
  assert.ok(g >= 0, 'no gallery');
  assert.match(sections[g + 1] ?? '', /\bcad\b/, `section after the gallery is "${sections[g + 1]}"`);
});

test('first row: the five CAD design steps, in the order Iltebir sent them', () => {
  const h = hrefs('section.cad .steps a.frame');
  assert.equal(h.length, 5);
  h.forEach((x, i) => assert.match(x, new RegExp(`cad-step-${i + 1}\\.`)));
});

test('second row: the three final renders, as their own row', () => {
  const h = hrefs('section.cad .renders a.frame');
  assert.equal(h.length, 3);
  h.forEach((x, i) => assert.match(x, new RegExp(`cad-render-${i + 1}\\.`)));
});

test('both rows open in one lightbox sequence (steps then renders)', () => {
  const grids = page().querySelectorAll('section.cad .grid');
  assert.equal(grids.length, 1);
  assert.equal(grids[0].querySelectorAll('a.frame').length, 8);
});

test('the old CAD renders are gone from Photos & drawings', () => {
  const caps = page().querySelectorAll('section.gallery figcaption').map((f) => f.text);
  for (const c of caps) assert.ok(!/render/i.test(c), `gallery still has "${c}"`);
  assert.ok(caps.includes('P&ID.'), 'P&ID should stay in the gallery');
});
