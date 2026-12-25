// Imágenes con copias de 480 y 800 px (las crea scripts/optimize-img.mjs): ilustraciones y dashboards.
const hasCopies = (src: string) => src.startsWith('/img/ilus/') || /-dashboard[\w-]*\.webp$/.test(src);

export function srcset(src: string): string | undefined {
  if (!hasCopies(src)) return undefined;
  const max = src.startsWith('/img/ilus/') ? 1200 : 1600;
  const base = src.replace(/\.webp$/, '');
  return `${base}-480.webp 480w, ${base}-800.webp 800w, ${src} ${max}w`;
}

/** Versión .jpg de un dashboard para la vista previa en redes; las demás imágenes se comparten tal cual. */
export const ogImage = (src: string) => (hasCopies(src) ? src.replace(/\.webp$/, '-og.jpg') : src);
