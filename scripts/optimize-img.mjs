// Prepara para la web las imágenes grandes. Los originales viven en originales/ (no se publican).
// Se corre a mano al agregar o cambiar una: npm run img
// Por cada original deja en public/img el tamaño grande y dos copias (-480 y -800); las páginas eligen
// con srcset (ver src/lib/img.ts). Los dashboards llevan además un .jpg para compartir en redes (-og).
import { mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const SRC = 'originales';
const OUT = 'public/img';
mkdirSync(`${OUT}/ilus`, { recursive: true });

async function sizes(file, out, max, opts) {
  const webp = (w) => sharp(file).resize(w, null, { withoutEnlargement: true }).webp({ effort: 6, ...opts });
  await Promise.all([webp(max).toFile(`${out}.webp`), webp(800).toFile(`${out}-800.webp`), webp(480).toFile(`${out}-480.webp`)]);
}

for (const f of readdirSync(`${SRC}/ilus`)) {
  await sizes(`${SRC}/ilus/${f}`, `${OUT}/ilus/${f.replace(/\.\w+$/, '')}`, 1200, { quality: 72, alphaQuality: 70 });
}
for (const f of readdirSync(SRC).filter((x) => x.includes('-dashboard'))) {
  const out = `${OUT}/${f.replace(/\.\w+$/, '')}`;
  await sizes(`${SRC}/${f}`, out, 1600, { quality: 82 });
  await sharp(`${SRC}/${f}`).flatten({ background: '#fff' }).resize(1200).jpeg({ quality: 78, mozjpeg: true }).toFile(`${out}-og.jpg`);
}
await sharp(`${SRC}/portada-trazos.webp`).webp({ quality: 60, alphaQuality: 60, effort: 6 }).toFile(`${OUT}/portada-trazos.webp`);
