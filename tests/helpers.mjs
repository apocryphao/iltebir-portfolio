import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

export const ROOT = new URL('..', import.meta.url).pathname;
export const DIST = join(ROOT, 'dist');
export const SITE = 'https://iltebir-danwar-portfolio.vercel.app';

export function readHtml(route) {
  const p = join(DIST, route, route.endsWith('.html') ? '' : 'index.html');
  if (!existsSync(p)) throw new Error(`missing built page: ${route}`);
  return readFileSync(p, 'utf8');
}

export function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

export function allHtmlFiles() {
  return walk(DIST).filter((f) => f.endsWith('.html'));
}

export const $ = (html) => parse(html);
