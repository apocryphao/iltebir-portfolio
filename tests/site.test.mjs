import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readHtml } from './helpers.mjs';

test('home renders name', () => {
  const html = readHtml('/');
  assert.match(html, /Iltebir Danwar/);
  assert.match(html, /<html lang="en"/);
});
