import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ricardodulanto.com',
  trailingSlash: 'ignore',
  // El CSS va dentro de cada página: una descarga menos antes de poder pintar.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Sin fuentes incrustadas como data: (la CSP solo permite fuentes del propio sitio).
  vite: { build: { assetsInlineLimit: 0 } },
});
