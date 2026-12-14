import { defineConfig } from 'astro/config';

// Static output only. No server, no adapter, no runtime API.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  site: process.env.SITE_URL || undefined,
});
