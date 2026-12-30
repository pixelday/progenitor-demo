import { defineConfig } from 'astro/config';

export default defineConfig({
  // Static output is the default. There is no adapter on purpose.
  site: 'https://progenitor.pixelday.com',
  // 'preserve' would build about.astro as about.html, which the host serves at /about.
  build: { format: 'preserve' },
});
