// @ts-check
import { defineConfig } from 'astro/config';

// Your GitHub Pages address.
// The repository must be named exactly <username>.github.io so the site
// is served at the root (no extra `base` path needed).
export default defineConfig({
  site: 'https://sachmii.github.io',
  // Pre-render every page to plain HTML at build time (no server needed).
  output: 'static',
  // Inline small stylesheets into the HTML: one request fewer, faster first paint.
  build: { inlineStylesheets: 'auto' },
  // Hide Astro's floating dev toolbar during npm run dev.
  devToolbar: { enabled: false },
});
