import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iltebir-danwar-portfolio.vercel.app',
  trailingSlash: 'ignore',
  // CSS is small (~13 KB), so inline it: no render-blocking request before first paint.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Fetch each project page's HTML as its link scrolls into view, so opening it feels instant.
  // (Astro skips this on data-saver and slow connections.)
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
