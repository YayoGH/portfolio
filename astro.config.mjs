import { defineConfig } from 'astro/config';

// Vercel define el dominio de producción durante el build.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4321',
  build: { inlineStylesheets: 'always' },
});
