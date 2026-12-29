// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// No adapter: every page is prerendered, so the site deploys as an
// assets-only Worker (see wrangler.jsonc) with no server bundle. If a
// dynamic route ever appears, re-add @astrojs/cloudflare here and restore
// main/binding in wrangler.jsonc.
export default defineConfig({
  output: 'static',
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements (nav links and inline text ran together). true is the
  // HTML-aware compression Astro 6 used.
  compressHTML: true,
  site: 'https://chrisdlg.com',
  integrations: [
    sitemap(),
  ],
  vite: {
    build: {
      // Never inline component <script>s into HTML — external files let
      // the _headers CSP stay at script-src 'self' (no unsafe-inline).
      assetsInlineLimit: 0,
    },
  },
});