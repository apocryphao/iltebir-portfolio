import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { allHtmlFiles, readHtml } from './helpers.mjs';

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

test('DAQ page mentions the ~$4,000 of sponsorship Iltebir secured', () => {
  assert.match(readHtml('/projects/daq-panel/'), /\$4,000[^<]*sponsor|sponsor[^<]*\$4,000/i);
});
