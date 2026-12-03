// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import rehypeSlug from 'rehype-slug';

import alpinejs from '@astrojs/alpinejs';

// https://astro.build/config
export default defineConfig({
  site: 'https://impurrfect-bar.meowracle.space',
  integrations: [sitemap({
    namespaces: { news: false, xhtml: false, video: false },
    // /menu-preview, /menu-v0, /ops-finance and /handbook are noindex routes —
    // keep them out of the sitemap.
    filter: (page) =>
      !page.includes('/menu-preview') &&
      !page.includes('/menu-v0') &&
      !page.includes('/ops-finance') &&
      !page.includes('/handbook'),
  }), alpinejs({ entrypoint: '/src/alpine.ts' })],
  markdown: {
    // Heading ids for the /handbook table of contents anchors.
    rehypePlugins: [rehypeSlug],
  },
  vite: {
    plugins: [tailwindcss()]
  }
});