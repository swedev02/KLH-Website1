import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/config/site';

/**
 * The public address of the website, used for link previews (WhatsApp,
 * LinkedIn, X, Facebook…), which need full https:// image URLs.
 * Order: siteUrl in src/config/site.ts, then a SITE_URL environment variable,
 * then the production domain Vercel provides automatically.
 */
function resolveSiteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = site.siteUrl || process.env.SITE_URL || (vercel ? `https://${vercel}` : '');
  return url.replace(/\/+$/, '');
}

/** Fills __SITE_URL__ in index.html; drops the tags that need it when no address is known. */
function siteUrlPlugin(): Plugin {
  return {
    name: 'klh-site-url',
    transformIndexHtml(html) {
      const url = resolveSiteUrl();
      if (url) return html.replaceAll('__SITE_URL__', url);
      return html
        .replace(/<!-- needs-site-url -->[\s\S]*?<!-- \/needs-site-url -->\s*/g, '')
        .replaceAll('__SITE_URL__/', './');
    },
  };
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
  // Relative asset paths so the built site works from any folder or sub-path
  // (e.g. https://example.edu/lecture-studio/).
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
  },
});
