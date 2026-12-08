// Ilustraciones a plumón (public/img/ilus/*.webp, transparentes, generadas con Higgsfield y elegidas por Rick).
// Se muestran con la clase .draw: se "dibujan" al entrar en pantalla y se invierten en modo oscuro.
export const ILUS = { w: 1400, h: 930 };

/** Portada de cada artículo del blog, por su `ref` (igual en ES y EN). */
export const noteCovers: Record<string, string> = {
  'agentes-banca': '/img/ilus/blog-agentes.webp',
  'gobierno-ia-generativa': '/img/ilus/blog-gobierno-genai.webp',
  'ley-31814': '/img/ilus/blog-ley-ia.webp',
  'recomendador-aprendizajes': '/img/ilus/blog-recomendador.webp',
};

/** Ilustración de cabecera de cada consultoría, por su `id`. */
export const serviceIlus: Record<string, string> = {
  gov: '/img/ilus/antes-despues.webp',
  ml: '/img/ilus/fabrica.webp',
};
