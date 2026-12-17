import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHtml, $ } from './helpers.mjs';

const tileTags = (slug) => $(readHtml('/')).querySelectorAll(`a[href="/projects/${slug}/"] .tags li`).map((l) => l.text.trim());

test('DAQ tile tags: LabJack (one item, no T7), Actuation, PLC', () => {
  const t = tileTags('daq-panel');
  assert.deepEqual(t.slice(0, 3), ['LabJack', 'Actuation', 'PLC']);
  assert.ok(!t.some((x) => /T7/.test(x)));
});

test('Feed System tags: SolidWorks, NASA GFSSP, P&ID, High-pressure plumbing', () => {
  assert.deepEqual(tileTags('feed-system'), ['SolidWorks', 'NASA GFSSP', 'P&ID', 'High-pressure plumbing']);
});

const boards = () => $(readHtml('/projects/circuit-boards/'));
const boardItem = (name) => boards().querySelectorAll('.prose ol li').map((l) => l.text).find((t) => t.startsWith(name)) ?? '';

test('Saber Lite is a TVC board with TVC outputs and no LoRa, Jan–Aug 2025, not finished', () => {
  const t = boardItem('Saber Lite');
  assert.ok(t, 'Saber Lite entry missing');
  assert.ok(!/LoRa|RFM/.test(t), `still mentions LoRa: ${t}`);
  assert.match(t, /TVC/);
  assert.match(t, /Jan–Aug 2025/);
  assert.match(t, /not finished/);
  const img = boards().querySelectorAll('img').find((i) => /Saber Lite/.test(i.getAttribute('alt') ?? '') && /3D render/.test(i.getAttribute('alt')));
  assert.ok(img && !/LoRa/.test(img.getAttribute('alt')), 'Saber Lite render alt still mentions LoRa');
});

test('Rocket DAQ board: on the rocket propulsion, reads thermocouples and pressure transducers, a separate board actuates', () => {
  const t = boardItem('Rocket DAQ board');
  for (const w of ['propulsion', 'thermocouples', 'pressure transducers', 'separate board']) assert.ok(t.includes(w), `missing "${w}" in: ${t}`);
});

test('Circuit Boards photos keep the Goose 4 board-stack CAD, without repeating the bay photos from the Goose 4 row', () => {
  const hrefs = boards().querySelectorAll('section.gallery a.frame').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.some((h) => /goose4-stack-cad/.test(h)), 'stack CAD missing');
  assert.ok(!hrefs.some((h) => /goose4-(bay-assembly|avionics-bay)/.test(h)), 'bay photos still in the gallery');
});

test('Goose 4 row: breadboard to rocket, six photos in order, no renders strip', () => {
  const sec = boards().querySelector('section.cad');
  assert.ok(sec, 'Goose 4 row missing');
  assert.match(sec.querySelector('h2').text, /Goose 4/);
  const hrefs = sec.querySelectorAll('.steps a.frame').map((a) => a.getAttribute('href'));
  const order = ['goose4-breadboard', 'goose4-layout', 'goose4-boards', 'goose4-bay-assembly', 'goose4-avionics-bay', 'goose4-bay-recovery'];
  assert.equal(hrefs.length, 6);
  order.forEach((n, k) => assert.match(hrefs[k], new RegExp(n), `step ${k + 1} should be ${n}`));
  assert.equal(sec.querySelectorAll('.renders').length, 0);
  assert.match(sec.querySelectorAll('figcaption')[0].text, /[Bb]readboard/);
});

test('Progression 02 and 03 captions no longer say "not finished"', () => {
  const caps = boards().querySelectorAll('section.progression figcaption').map((c) => c.text);
  assert.match(caps[1], /Saber Lite/);
  assert.match(caps[2], /TVC flight computer/);
  for (const c of caps.slice(1, 3)) assert.doesNotMatch(c, /not finished/i);
});

test('Goose 4 booth photo sits in its own full-width row under the cards, in the same lightbox group', () => {
  const sec = boards().querySelector('section.cad');
  const after = sec.querySelector('.grid > figure.after');
  assert.ok(after, 'booth row missing');
  assert.match(after.querySelector('a.frame').getAttribute('href'), /goose4-booth/);
  assert.match(after.querySelector('figcaption').text, /booth/);
  const kids = sec.querySelector('.grid').childNodes.filter((n) => n.tagName);
  assert.ok(kids.indexOf(after) > kids.findIndex((n) => n.classList?.contains('steps')), 'booth row should come after the cards');
});
