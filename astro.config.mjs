// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Astro 7 cambió el default a 'jsx' (quita espacios entre texto y elementos en
  // línea, como React). true conserva el comportamiento de Astro 6.
  compressHTML: true,
    site: 'https://pantalla-led.com',
    output: 'static',
    cacheDir: './.astro/cache',
    vite: {
        cacheDir: '.astro/vite',
    },
    integrations: [sitemap()],
});
