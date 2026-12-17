import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

const size = (f) => statSync(join(ROOT, 'public/video', f)).size;
const CLIPS = { 'daq-panel': 'daq-build', 'circuit-boards': 'goose4-assembly' };

test('build clips stay within budget', () => {
  assert.ok(size('daq-build-preview.mp4') <= 800_000, 'DAQ hover preview too big');
  assert.ok(size('daq-build-timelapse.mp4') <= 2_500_000, 'DAQ timelapse too big');
  assert.ok(size('goose4-assembly-preview.mp4') <= 600_000, 'Goose 4 hover preview too big');
  assert.ok(size('goose4-assembly-timelapse.mp4') <= 1_500_000, 'Goose 4 clip too big');
});

test('DAQ and Circuit Boards tiles play their clip inside the tile picture, downloading nothing until hovered', () => {
  const home = $(readHtml('/'));
  for (const [slug, clip] of Object.entries(CLIPS)) {
    const peek = home.querySelector(`a[href="/projects/${slug}/"] .media .peek`);
    assert.ok(peek, `${slug}: no hover clip inside the tile picture`);
    assert.equal(peek.getAttribute('aria-hidden'), 'true');
    const v = peek.querySelector('video');
    assert.equal(v.getAttribute('data-src'), `/video/${clip}-preview.mp4`);
    assert.ok(!v.hasAttribute('src'), `${slug}: preview must not load with the page`);
    assert.ok(!v.hasAttribute('poster'), `${slug}: a poster would load with the page`);
    for (const a of ['muted', 'playsinline', 'loop']) assert.ok(v.hasAttribute(a), `${slug}: preview missing ${a}`);
    assert.ok(!v.hasAttribute('autoplay'));
  }
});

test('DAQ, Circuit Boards and Feed System are the only tiles with a hover reveal', () => {
  assert.equal($(readHtml('/')).querySelectorAll('.peek').length, 3);
});

test('Feed System tile crossfades to a photo on hover, downloaded only when hovered', () => {
  const peek = $(readHtml('/')).querySelector('a[href="/projects/feed-system/"] .media .peek');
  assert.ok(peek, 'no hover photo on the Feed System tile');
  assert.equal(peek.getAttribute('aria-hidden'), 'true');
  assert.ok(!peek.querySelector('video'), 'Feed System should show a photo, not a clip');
  const img = peek.querySelector('img');
  assert.match(img.getAttribute('data-src') ?? '', /tank-in-lab.*\.webp/);
  assert.match(img.getAttribute('data-srcset') ?? '', /\d+w/);
  assert.ok(!img.hasAttribute('src') && !img.hasAttribute('srcset'), 'hover photo must not load with the page');
});

test('DAQ and Circuit Boards pages end with their build clip, after the photos', () => {
  for (const [slug, clip] of Object.entries(CLIPS)) {
    const html = readHtml(`/projects/${slug}/`);
    const sec = $(html).querySelector('section.timelapse');
    assert.ok(sec, `${slug}: no timelapse section`);
    const v = sec.querySelector('video');
    assert.equal(v.getAttribute('src'), `/video/${clip}-timelapse.mp4`);
    for (const a of ['muted', 'playsinline', 'poster']) assert.ok(v.hasAttribute(a), `${slug}: video missing ${a}`);
    assert.ok(v.hasAttribute('controls') || sec.querySelector('button.fs'), `${slug}: no way to get controls or full screen`);
    assert.equal(v.getAttribute('preload'), 'none');
    assert.ok((v.getAttribute('aria-label') ?? '').length > 20);
    const gallery = html.search(/aria-label="Photos (&amp;|&#38;) drawings"/);
    assert.ok(gallery > 0 && gallery < html.indexOf('class="figs timelapse'), `${slug}: clip should come after the photos`);
    assert.ok(html.indexOf('class="figs timelapse') < html.indexOf('class="pager'), `${slug}: clip should be the last section`);
  }
});

test('homepage grid holds only the five tiles (anything else shifts the layout)', () => {
  const kids = $(readHtml('/')).querySelector('.tiles').childNodes.filter((n) => n.nodeType === 1);
  assert.deepEqual(kids.map((k) => `${k.rawTagName}.${k.classList.contains('tile')}`), Array(5).fill('a.true'));
});
