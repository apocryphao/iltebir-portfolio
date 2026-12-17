import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { allHtmlFiles, readHtml, $ } from './helpers.mjs';

export const SLUGS = ['daq-panel', 'circuit-boards', 'feed-system', 'tvc', 'sar-radar'];

test('no placeholder copy or phone number anywhere', () => {
  const bad = /\bTODO\b|\bTBD\b|lorem|placeholder|546-9383|\(647\)/i;
  for (const f of allHtmlFiles()) {
    const m = readFileSync(f, 'utf8').match(bad);
    assert.equal(m, null, `${f} contains "${m?.[0]}"`);
  }
});

test('five project pages exist', () => {
  for (const s of SLUGS) assert.match(readHtml(`/projects/${s}/`), /<h1/);
});

test('v2 DAQ software is described as led, not written', () => {
  const html = readHtml('/projects/daq-panel/');
  assert.doesNotMatch(html, /\b(I )?wrote the (PLC|v2|Python)/i);
  assert.match(html, /architect/i);
});

test('current role is Electrical Ground Station Equipment Lead, not Vehicle Integration Lead', () => {
  for (const f of allHtmlFiles()) assert.ok(!/Vehicle Integration/i.test(readFileSync(f, 'utf8')), `${f} still says Vehicle Integration`);
  assert.match(readHtml('/'), /Electrical Ground Station Equipment Lead/);
});

const sponsorLine = (route) => $(readHtml(route)).querySelectorAll('.prose li').map((l) => l.text).find((t) => /^Sponsorship\./.test(t)) ?? '';

test('DAQ sponsorship line says what the ~$4,000 covered', () => {
  const t = sponsorLine('/projects/daq-panel/');
  for (const w of ['$4,000', 'LabJack', 'AutomationDirect', 'PLC', 'connectors', 'wir']) assert.ok(t.includes(w), `missing "${w}" in: ${t}`);
});

test('Feed System sponsorship line: ~$3,000 for regulators and discounts on fittings and sensors', () => {
  const t = sponsorLine('/projects/feed-system/');
  for (const w of ['$3,000', 'regulators', 'fittings', 'sensors']) assert.ok(t.includes(w), `missing "${w}" in: ${t}`);
});

test('DAQ page role is only Electrical Ground Station Equipment Lead at Arbalest', () => {
  const html = readHtml('/projects/daq-panel/');
  assert.ok(!/Fluid &amp; DAQ|Fluid & DAQ|DAQ Systems Lead/.test(html), 'old DAQ role still shown');
  const facts = $(html).querySelectorAll('dd, td, .facts *').map((e) => e.text).join(' | ');
  assert.match(facts, /Electrical Ground Station Equipment Lead\s*·\s*Arbalest Rocketry/);
});

test('DAQ page says Iltebir mentored the two people who wrote the v2 software', () => {
  const li = $(readHtml('/projects/daq-panel/')).querySelectorAll('.prose li').map((l) => l.text).find((t) => /^Mentor/.test(t)) ?? '';
  for (const w of ['two', 'architecture', 'valve', 'sensor', 'GUI', 'review']) assert.ok(li.includes(w), `missing "${w}" in: ${li}`);
  assert.match(li, /didn['’]t write|did not write/);
});
