import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, allHtmlFiles, walk, DIST, $ } from './helpers.mjs';

const allCss = () =>
  walk(join(DIST, '_astro')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n') +
  allHtmlFiles().map((f) => $(readFileSync(f, 'utf8')).querySelectorAll('style').map((s) => s.text).join('\n')).join('\n');

const PROJECTS = ['daq-panel', 'circuit-boards', 'feed-system', 'tvc', 'sar-radar'];

test('project pages have a photo viewer with close, previous and next buttons', () => {
  for (const s of PROJECTS) {
    const doc = $(readHtml(`/projects/${s}/`));
    const dlg = doc.querySelector('dialog.lightbox');
    assert.ok(dlg, `${s}: no lightbox dialog`);
    for (const label of ['Close', 'Previous image', 'Next image']) {
      assert.ok(dlg.querySelector(`button[aria-label="${label}"]`), `${s}: no "${label}" button`);
    }
  }
});

test('photo links still point at the full image (works without JavaScript)', () => {
  const frames = $(readHtml('/projects/daq-panel/')).querySelectorAll('a.frame');
  assert.ok(frames.length >= 10);
  for (const a of frames) assert.match(a.getAttribute('href'), /\.(webp|svg)$/);
});

test('drawings and diagrams are shown whole, not cropped', () => {
  const doc = $(readHtml('/projects/daq-panel/'));
  const fig = doc.querySelectorAll('.gallery figure').find((f) => /panel layout drawing/i.test(f.text));
  assert.ok(fig, 'panel layout drawing figure missing');
  assert.ok(fig.querySelector('a.frame').classList.contains('whole'), 'layout drawing frame is cropped');
  const photo = doc.querySelectorAll('.gallery figure').find((f) => /test site/i.test(f.text));
  assert.ok(!photo.querySelector('a.frame').classList.contains('whole'), 'photos should still fill their frame');
});

test('external links open in a new tab safely', () => {
  for (const f of allHtmlFiles()) {
    for (const a of $(readFileSync(f, 'utf8')).querySelectorAll('a[href^="http"]')) {
      assert.equal(a.getAttribute('target'), '_blank', `${f}: ${a.getAttribute('href')} has no target`);
      assert.match(a.getAttribute('rel') ?? '', /noopener/, `${f}: ${a.getAttribute('href')} has no rel=noopener`);
    }
  }
});

test('homepage tile tags never show a half-cut second line', () => {
  assert.match(allCss(), /\.medium[^{,]*\.tags[^{]*\{[^}]*max-height/);
});
