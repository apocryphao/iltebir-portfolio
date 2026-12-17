import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHtml, $ } from './helpers.mjs';

const page = () => $(readHtml('/projects/tvc/'));
const REPO = 'https://github.com/apocryphao/fp_tvc_model_rocket';

test('TVC page walks through the control loop step by step, each with an explanation', () => {
  const steps = page().querySelectorAll('section.walk li.step');
  assert.ok(steps.length >= 7, `only ${steps.length} steps`);
  for (const s of steps) {
    assert.ok(s.querySelector('h3')?.text.trim(), 'step without a title');
    assert.ok((s.querySelector('p')?.text.length ?? 0) > 60, `step "${s.querySelector('h3')?.text}" has no real explanation`);
  }
});

test('walkthrough covers the README sections, in loop order', () => {
  const titles = page().querySelectorAll('section.walk li.step h3').map((h) => h.text.toLowerCase()).join(' | ');
  const order = ['simulink', 'attitude error', 'swing', 'axis', 'controller', 'actuator', 'mass'];
  let at = -1;
  for (const k of order) {
    const i = titles.indexOf(k, at + 1);
    assert.ok(i > at, `"${k}" missing or out of order in: ${titles}`);
    at = i;
  }
});

test('diagrams open in one lightbox sequence and are shown whole', () => {
  const grid = page().querySelectorAll('section.walk .grid');
  assert.equal(grid.length, 1);
  const frames = grid[0].querySelectorAll('a.frame');
  assert.ok(frames.length >= 9, `only ${frames.length} diagrams`);
  for (const f of frames) assert.ok(f.closest('figure').querySelector('figcaption')?.text.trim(), 'diagram without a label');
});

test('ends with a link to read the full write-up on GitHub', () => {
  const a = page().querySelector('section.walk a.more');
  assert.ok(a, 'no read-more link');
  assert.equal(a.getAttribute('href'), REPO);
  assert.equal(a.getAttribute('target'), '_blank');
  assert.match(a.text, /read/i);
});

test('the old loose 3-image gallery is gone from TVC', () => {
  assert.equal(page().querySelectorAll('section.gallery').length, 0);
});
