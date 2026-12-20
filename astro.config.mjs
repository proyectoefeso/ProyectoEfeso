// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

// En GitHub Pages el sitio vive en https://proyectoefeso.github.io/<repo>/,
// así que el workflow pasa SITE y BASE. Con dominio propio, BASE queda en "/".
const base = process.env.BASE || '/';

/* Las imágenes que se suben desde Pages CMS quedan como "/uploads/...".
   Este plugin les agrega la base del sitio dentro del texto de los artículos. */
function rehypeBase() {
  const prefijo = base.replace(/\/$/, '');
  const recorrer = (nodo) => {
    if (nodo.type === 'element' && nodo.tagName === 'img') {
      const src = nodo.properties?.src;
      if (typeof src === 'string' && src.startsWith('/') && !src.startsWith('//') && prefijo && !src.startsWith(prefijo + '/')) {
        nodo.properties.src = prefijo + src;
      }
    }
    (nodo.children || []).forEach(recorrer);
  };
  return (arbol) => recorrer(arbol);
}

export default defineConfig({
  site: process.env.SITE || 'https://proyectoefeso.github.io',
  base,
  markdown: { processor: unified({ rehypePlugins: [rehypeBase] }) },
});
