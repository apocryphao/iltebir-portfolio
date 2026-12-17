import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

test('timelapse files stay within budget', () => {
  assert.ok(statSync(join(ROOT, 'public/video/daq-build-preview.mp4')).size <= 450_000, 'hover preview too big');
  assert.ok(statSync(join(ROOT, 'public/video/daq-build-timelapse.mp4')).size <= 2_500_000, 'full timelapse too big');
});

test('DAQ tile has a hover preview that downloads nothing until hovered', () => {
  const tile = $(readHtml('/')).querySelector('a[href="/projects/daq-panel/"]');
  const peek = tile.querySelector('.peek');
  assert.ok(peek, 'no hover preview on the DAQ tile');
  assert.equal(peek.getAttribute('aria-hidden'), 'true');
  const v = peek.querySelector('video');
  assert.equal(v.getAttribute('data-src'), '/video/daq-build-preview.mp4');
  assert.ok(!v.hasAttribute('src'), 'preview must not load with the page');
  assert.ok(!v.hasAttribute('poster'), 'preview poster would load with the page');
  for (const a of ['muted', 'playsinline', 'loop']) assert.ok(v.hasAttribute(a), `preview missing ${a}`);
  assert.ok(!v.hasAttribute('autoplay'));
});

test('only the DAQ tile gets a hover preview', () => {
  assert.equal($(readHtml('/')).querySelectorAll('.peek').length, 1);
});

test('DAQ page ends with the build timelapse, after the photos', () => {
  const html = readHtml('/projects/daq-panel/');
  const sec = $(html).querySelector('section.timelapse');
  assert.ok(sec, 'no timelapse section');
  const v = sec.querySelector('video');
  assert.equal(v.getAttribute('src'), '/video/daq-build-timelapse.mp4');
  for (const a of ['controls', 'muted', 'playsinline', 'poster']) assert.ok(v.hasAttribute(a), `video missing ${a}`);
  assert.equal(v.getAttribute('preload'), 'none');
  assert.ok((v.getAttribute('aria-label') ?? '').length > 20);
  const gallery = html.search(/aria-label="Photos (&amp;|&#38;) drawings"/);
  assert.ok(gallery > 0 && gallery < html.indexOf('class="figs timelapse'), 'timelapse should come after the photos');
  assert.ok(html.indexOf('class="figs timelapse') < html.indexOf('class="pager'), 'timelapse should be the last section');
});

test('homepage grid holds only the five tiles (anything else shifts the layout)', () => {
  const kids = $(readHtml('/')).querySelector('.tiles').childNodes.filter((n) => n.nodeType === 1);
  assert.deepEqual(kids.map((k) => `${k.rawTagName}.${k.classList.contains('tile')}`), Array(5).fill('a.true'));
});
