import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://www.compacct.cloud';
// Build date, used as <lastmod> in the sitemap.
const lastmod = new Date().toISOString();

// Page addresses end with a slash: /about-us/, /compacct-erp/ ...
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    preact(),
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const depth = path.split('/').filter(Boolean).length;
        item.lastmod = lastmod;
        if (path === '/') { item.priority = 1.0; item.changefreq = 'weekly'; }
        else if (path.startsWith('/blogs/')) { item.priority = 0.6; item.changefreq = 'weekly'; }
        else if (/^\/(privacy-policy|terms-and-conditions)\/$/.test(path)) { item.priority = 0.3; item.changefreq = 'yearly'; }
        else { item.priority = depth === 1 ? 0.8 : 0.7; item.changefreq = 'monthly'; }
        return item;
      },
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
