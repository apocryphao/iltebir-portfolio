import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readHtml, $, ROOT } from './helpers.mjs';

const page = () => readHtml('/projects/circuit-boards/');
const row = () => $(page()).querySelector('section.timelapse');
const assets = (ext) => readdirSync(join(ROOT, 'dist/_astro')).filter((f) => f.endsWith(ext)).map((f) => readFileSync(join(ROOT, 'dist/_astro', f), 'utf8')).join('\n');
const inline = (tag) => [...page().matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) => m[1]).join('\n');

test('Assembly row: the board timelapse, then the pad, ground and onboard launch clips', () => {
  const vids = row().querySelectorAll('video').map((v) => v.getAttribute('src'));
  assert.deepEqual(vids, ['/video/goose4-assembly-timelapse.mp4', '/video/launch-pad.mp4', '/video/launch-ground.mp4', '/video/launch-onboard.mp4']);
  assert.match(row().querySelector('h2').text, /launch/i);
});

test('every clip is muted, inline, looping, has a poster, and waits to download until in view', () => {
  for (const v of row().querySelectorAll('video')) {
    for (const a of ['muted', 'playsinline', 'loop', 'poster']) assert.ok(v.hasAttribute(a), `${v.getAttribute('src')} missing ${a}`);
    assert.equal(v.getAttribute('preload'), 'none');
    assert.ok((v.getAttribute('aria-label') ?? '').length > 20);
  }
});

test('every clip has its own full-screen button, and the script plays them together and opens full screen', () => {
  const figs = row().querySelectorAll('figure');
  assert.equal(figs.length, 4);
  for (const f of figs) {
    const b = f.querySelector('button.fs');
    assert.ok(b, 'missing full-screen button');
    assert.match(b.getAttribute('aria-label') ?? '', /full screen/i);
  }
  const js = inline('script') + assets('.js');
  for (const w of ['requestFullscreen', 'webkitEnterFullscreen', 'IntersectionObserver']) assert.ok(js.includes(w), `script missing ${w}`);
});

test('hovering a clip expands it slightly; in full screen the whole frame shows', () => {
  const css = inline('style') + assets('.css');
  assert.match(css, /\.clips[^{]*:hover[^{]*\.frame[^{]*\{[^}]*transform:[^}]*scale\(1\.0\d/);
  assert.match(css, /video[^{]*:fullscreen[^{]*\{[^}]*object-fit:\s*contain/);
});

test('launch clips stay within budget', () => {
  const size = (f) => statSync(join(ROOT, 'public/video', f)).size;
  assert.ok(size('launch-pad.mp4') <= 2_000_000);
  assert.ok(size('launch-ground.mp4') <= 5_000_000);
  assert.ok(size('launch-onboard.mp4') <= 6_000_000);
});
