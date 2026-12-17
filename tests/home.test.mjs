import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, DIST } from './helpers.mjs';

const SLUGS = ['daq-panel', 'circuit-boards', 'feed-system', 'tvc', 'sar-radar'];

test('home links all projects in Layout A order', () => {
  const hrefs = $(readHtml('/')).querySelectorAll('.tiles a.tile').map((a) => a.getAttribute('href'));
  assert.deepEqual(hrefs, SLUGS.map((s) => `/projects/${s}/`));
});

test('cad loop video is lazy, muted and never autoplays from markup', () => {
  const v = $(readHtml('/')).querySelector('video.cad-loop');
  assert.ok(v, 'no CAD loop on home');
  for (const a of ['muted', 'playsinline', 'loop', 'poster']) assert.ok(v.hasAttribute(a), `missing ${a}`);
  assert.equal(v.getAttribute('preload'), 'none');
  assert.equal(v.hasAttribute('autoplay'), false);
});

test('home weight (html + css + eager images) is under 1 MB', () => {
  const html = readHtml('/');
  const doc = $(html);
  let bytes = Buffer.byteLength(html);
  const files = [
    ...doc.querySelectorAll('link[rel="stylesheet"]').map((l) => l.getAttribute('href')),
    ...doc.querySelectorAll('img').filter((i) => i.getAttribute('loading') !== 'lazy').map((i) => i.getAttribute('src')),
    ...doc.querySelectorAll('video[poster]').map((v) => v.getAttribute('poster')),
  ];
  for (const f of files) bytes += statSync(join(DIST, decodeURI(f.split('?')[0]))).size;
  assert.ok(bytes < 1_000_000, `home is ${bytes} bytes`);
});

test('home shows a skills row', () => {
  assert.match($(readHtml('/')).querySelector('.skills')?.text ?? '', /Altium/);
});

test('cad loop starts even if the load event already fired', () => {
  for (const route of ['/', '/projects/feed-system/']) {
    const js = $(readHtml(route)).querySelectorAll('script').map((s) => s.text).join('\n');
    assert.match(js, /readyState/, `${route}: CadLoop script only waits for "load"`);
  }
});
