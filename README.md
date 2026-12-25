# ricardodulanto.com

Sitio personal bilingüe (ES/EN) de Ricardo Dulanto: consultoría y liderazgo en IA, Machine Learning y Gobierno de Datos.

- **Stack:** [Astro](https://astro.build) 7, TypeScript y CSS propio, sin base de datos. Las páginas son archivos estáticos; un Worker pequeño (`worker/index.ts`) atiende solo `/api/*`.
- **Hosting:** Cloudflare Workers con archivos estáticos (`wrangler.jsonc`: comando `npm run build`, carpeta `dist`, despliegue `npx wrangler deploy`; las cabeceras de seguridad están en `public/_headers`). `npm start` sirve `dist/` en cualquier otro servidor con `serve.json`. Si cambias una cabecera, cámbiala en los dos archivos.
- **Analítica:** GA4 cargado solo con consentimiento. El ID de medición es público por diseño y está en `src/config.ts`.
- **Seguridad:** cabeceras CSP, HSTS, X-Frame-Options, COOP y Referrer-Policy en `public/_headers` y `serve.json`. El único script en línea va por hash y `scripts/check-csp.mjs` lo comprueba en cada build. No hay secretos en el repositorio.
- **Privacidad:** `/privacidad/` y `/en/privacy/` (texto en `src/data/privacy.ts`). Si cambia qué datos pasan por el sitio, actualiza ese texto. Los registros del Worker guardan solo errores, sin datos de visitantes.
- **Imágenes:** los originales van en `originales/` (no se publican) y `npm run img` crea las versiones ligeras en `public/img/`.
- **Asistente:** `worker/index.ts` atiende `/api/chat` y responde solo con el texto del sitio, que `scripts/build-kb.mjs` extrae de `dist/` en cada build. Usa Workers AI (`@cf/google/gemma-4-26b-a4b-it`) dentro de la cuota gratuita diaria de Cloudflare (10 000 neuronas, unas 60 preguntas); al agotarse, muestra el botón de agendar hasta las 00:00 UTC. Si se define el secreto `ANTHROPIC_API_KEY` en Cloudflare (Worker → Settings → Variables and Secrets), pasa a usar Claude (de pago). Límite de 8 preguntas por minuto por IP; no guarda conversaciones.
- **Recados:** en el chat, el visitante puede dejarle un recado a Ricardo (`/api/recado`). Workers AI arma una ficha (tipo, urgencia, resumen) y el Worker la envía con Email Routing (gratis) a la dirección verificada del secreto `RECADO_TO`, con "Responder a" apuntando al visitante. No se guarda nada; trampa para bots y límite de 3 por minuto por IP. Requiere Email Routing activo en el dominio.
- **IA:** `public/robots.txt` bloquea el entrenamiento de modelos (GPTBot, ClaudeBot, CCBot, Google-Extended y otros) y permite los buscadores.

## Publicar un proyecto nuevo

1. Crea `src/content/projects/es/<slug>.md` y `src/content/projects/en/<slug>.md` con el mismo valor en `ref` (así se enlazan la versión en español y en inglés). Usa los existentes como plantilla; el campo `demo` es el enlace al dashboard en Railway.
2. Agrega el dashboard en `originales/<nombre>-dashboard.png` y corre `npm run img`; en el `.md` usa `/img/<nombre>-dashboard.webp`.
3. Haz push a `main`. Cloudflare compila y publica solo.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build && npm start
```
