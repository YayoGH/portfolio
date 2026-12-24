# Portafolio de Yael Ochoa

Sitio estático hecho con Astro y CSS propio, sin JavaScript en el navegador.

## Uso

1. Copia `.env.example` a `.env` y escribe tu correo en `PUBLIC_CORREO`. En Vercel, define la misma variable.
2. `npm install`
3. `npm run dev` muestra también las notas «Pendiente», que nunca se publican.
4. `npm run check` revisa los tipos y `npm run build` genera `dist/`.

## Dónde cambiar cada cosa

- Enlaces y contacto: `src/datos.ts`.
- Textos: `src/pages/`.
- Capturas: `src/assets/`. La imagen para redes es `public/og.png`.
