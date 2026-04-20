import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Update SITE to the final production URL when the domain is purchased.
const SITE = 'https://villa-douaisienne.fr';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'nl'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-GB', nl: 'nl-NL' },
      },
      lastmod: new Date(),
      changefreq: 'monthly',
      priority: 0.9,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
