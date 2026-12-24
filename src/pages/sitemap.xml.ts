import type { APIRoute } from 'astro';

const rutas = ['/', '/proyectos/top/', '/proyectos/fumigamerica/'];

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rutas
      .map((ruta) => `<url><loc>${new URL(ruta, site)}</loc></url>`)
      .join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
