// Comprueba que cada script en línea de dist/ esté permitido por su hash en la CSP de public/_headers y serve.json.
// Si cambias el script del tema en src/layouts/Base.astro, copia aquí el hash nuevo que muestra este aviso.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const hashes = new Set();
for (const f of readdirSync('dist', { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  for (const [, attrs, code] of readFileSync(join('dist', f), 'utf8').matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=|application\/(ld\+)?json/.test(attrs) || !code.trim()) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
}
const bad = ['public/_headers', 'serve.json'].flatMap((file) => {
  const csp = readFileSync(file, 'utf8');
  return [...hashes].filter((h) => !csp.includes(h)).map((h) => `${file}: falta ${h}`);
});
if (bad.length) {
  console.error(`La CSP bloquearía un script en línea:\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`CSP: ${hashes.size} script(s) en línea, todos con su hash.`);
