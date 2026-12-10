import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { allHtmlFiles, readHtml, $ } from './helpers.mjs';

test('every img has non-empty alt text', () => {
  for (const f of allHtmlFiles()) {
    for (const img of $(readFileSync(f, 'utf8')).querySelectorAll('img')) {
      const alt = img.getAttribute('alt');
      assert.ok(alt && alt.trim().length > 0, `${f}: img ${img.getAttribute('src')} has no alt`);
    }
  }
});

test('project pages show quick facts and a way back home', () => {
  const doc = $(readHtml('/projects/feed-system/'));
  const facts = doc.querySelector('.facts')?.text ?? '';
  for (const label of ['Role', 'Dates', 'Team', 'Tools', 'Status']) assert.match(facts, new RegExp(label));
  assert.ok(doc.querySelector('a[href="/"]'), 'no link back to /');
});

test('gallery images are lazy-loaded', () => {
  const imgs = $(readHtml('/projects/daq-panel/')).querySelectorAll('.gallery img');
  assert.ok(imgs.length >= 10);
  for (const i of imgs) assert.equal(i.getAttribute('loading'), 'lazy');
});
