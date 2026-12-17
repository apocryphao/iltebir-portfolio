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

test('final renders sit on a dark gradient that fades to the page black at every edge', async () => {
  const sharp = (await import('sharp')).default;
  const { join } = await import('node:path');
  const { ROOT } = await import('./helpers.mjs');
  for (let k = 1; k <= 3; k++) {
    const { data, info } = await sharp(join(ROOT, `src/assets/feed-system/cad-render-${k}.jpg`)).greyscale().raw().toBuffer({ resolveWithObject: true });
    const px = (x, y) => data[y * info.width + x];
    const W = info.width - 1, H = info.height - 1;
    for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H], [W >> 1, 0], [0, H >> 1], [W, H >> 1]]) {
      assert.ok(px(x, y) <= 6, `render ${k} edge (${x},${y}) is ${px(x, y)}, not black`);
    }
  }
});

const builtCss = async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const { join } = await import('node:path');
  const { ROOT } = await import('./helpers.mjs');
  const dir = join(ROOT, 'dist/_astro');
  const inline = [...readHtml('/projects/feed-system/').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
  return [...inline, ...readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8'))].join('\n');
};

test('opening a photo does not shift the page sideways (scrollbar space is reserved)', async () => {
  assert.match(await builtCss(), /html\{[^}]*scrollbar-gutter:stable/);
});

test('CAD cards are straight: no rotation anywhere in the CAD section styles', async () => {
  const cadRules = (await builtCss()).match(/[^}]*\.(steps|renders)[^{]*\{[^}]*\}/g) ?? [];
  assert.ok(cadRules.length > 0, 'CAD styles not found');
  for (const r of cadRules) assert.ok(!/rotate\(/.test(r), `rotated: ${r}`);
});

test('each CAD step card has its photo\'s own shape, so no edge is cropped', () => {
  for (const a of page().querySelectorAll('section.cad .steps a.frame')) {
    const img = a.querySelector('img');
    const want = Number(img.getAttribute('width')) / Number(img.getAttribute('height'));
    const m = (a.getAttribute('style') ?? '').match(/aspect-ratio:\s*([\d.]+)\s*\/\s*([\d.]+)/);
    assert.ok(m, `no aspect-ratio on ${a.getAttribute('href')}`);
    assert.ok(Math.abs(m[1] / m[2] - want) < 0.01, `${a.getAttribute('href')}: ${m[1]}/${m[2]} vs ${want}`);
  }
});
