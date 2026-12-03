// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://<user>.github.io/professional-portfolio/
export default defineConfig({
  site: 'https://diegomurilo85-crujah.github.io',
  base: '/professional-portfolio',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
});
