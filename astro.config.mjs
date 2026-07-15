// astro.config.mjs — Template standalone para webs de clientes
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// El dominio se lee de config.json en build time
import config from './src/data/config.json' with { type: 'json' };

export default defineConfig({
  output: 'static',
  site: config.site.domain,
  trailingSlash: 'never',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap(),
    mdx(),
  ],
  vite: {
    envPrefix: 'PUBLIC_',
  },
});
