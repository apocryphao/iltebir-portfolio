import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { allHtmlFiles, $, SITE, DIST } from './helpers.mjs';

test('every page has link-preview tags with absolute URLs', () => {
  for (const f of allHtmlFiles()) {
    const doc = $(readFileSync(f, 'utf8'));
    for (const p of ['og:title', 'og:description', 'og:image'])
      assert.ok(doc.querySelector(`meta[property="${p}"]`)?.getAttribute('content'), `${f} missing ${p}`);
    assert.ok(doc.querySelector('meta[property="og:image"]').getAttribute('content').startsWith(SITE + '/'), `${f} og:image not absolute`);
    assert.ok(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')?.startsWith(SITE), `${f} no canonical`);
  }
});

test('404 page and favicon exist', () => {
  assert.ok(existsSync(join(DIST, '404.html')), 'no 404.html');
  assert.ok(existsSync(join(DIST, 'favicon.svg')), 'no favicon');
});
