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

test('Circuit Boards photos include the Goose 4 board-stack CAD, after the airframe fit photo', () => {
  const figs = boards().querySelectorAll('section.gallery figure');
  const i = figs.findIndex((f) => /goose4-stack-cad/.test(f.querySelector('a.frame').getAttribute('href')));
  assert.ok(i >= 0, 'stack CAD missing');
  assert.match(figs[i - 1].querySelector('figcaption').text, /airframe/);
  assert.match(figs[i].querySelector('figcaption').text, /SolidWorks/);
});
