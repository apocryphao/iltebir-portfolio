import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

const PAGES = ['/', ...['daq-panel', 'circuit-boards', 'feed-system', 'tvc', 'sar-radar'].map((s) => `/projects/${s}/`)];
const js = () => readdirSync(join(ROOT, 'dist/_astro')).filter((f) => f.endsWith('.js')).map((f) => readFileSync(join(ROOT, 'dist/_astro', f), 'utf8')).join('\n');

test('no render-blocking stylesheet: each page carries its CSS inline', () => {
  for (const p of PAGES) {
    const r = $(readHtml(p));
    assert.equal(r.querySelectorAll('link[rel="stylesheet"]').length, 0, `${p} still links a stylesheet`);
    assert.ok(r.querySelectorAll('style').length > 0, `${p} has no inline CSS`);
  }
});

test('project pages are fetched ahead of the click (Astro prefetch on every internal link)', () => {
  const all = PAGES.map(readHtml).join('\n') + js();
  assert.match(all, /data-astro-prefetch|astro-prefetch|prefetch/);
  const cfg = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
  assert.match(cfg, /prefetchAll:\s*true/);
});

test('Vercel caches hashed assets for a year and videos for a day', () => {
  const v = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
  const rule = (src) => v.headers.find((h) => h.source === src)?.headers.find((x) => x.key.toLowerCase() === 'cache-control')?.value ?? '';
  assert.match(rule('/_astro/(.*)'), /max-age=31536000.*immutable/);
  assert.match(rule('/video/(.*)'), /max-age=86400/);
});
