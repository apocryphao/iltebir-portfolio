import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iltebir-danwar-portfolio.vercel.app',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
