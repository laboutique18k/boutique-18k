// @ts-check
import { defineConfig } from 'astro/config';
import { readFile, writeFile } from 'node:fs/promises';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// Cabeceras de seguridad para Vercel, en páginas estáticas y de servidor. Se añaden a
// .vercel/output/config.json cuando el adaptador termina de escribirlo.
// /exito conserva su propio "Referrer-Policy: no-referrer".
const CABECERAS = [
  {
    src: '^/.*$',
    headers: { 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "frame-ancestors 'none'" },
    continue: true,
  },
  {
    src: '^/(?!exito(?:/|$)).*$',
    headers: { 'Referrer-Policy': 'strict-origin-when-cross-origin' },
    continue: true,
  },
];

function conCabeceras(adaptador) {
  const terminar = adaptador.hooks['astro:build:done'];
  adaptador.hooks['astro:build:done'] = async (opciones) => {
    await terminar(opciones);
    const archivo = new URL('./.vercel/output/config.json', import.meta.url);
    const salida = JSON.parse(await readFile(archivo, 'utf8'));
    salida.routes.unshift(...CABECERAS);
    await writeFile(archivo, JSON.stringify(salida, null, '\t'));
  };
  return adaptador;
}

// Las antiguas páginas de pulseras y cadenas ahora son filtros de la colección.
// 302 (temporal): así se podrían recuperar si algún día hay suficientes piezas.
const redirects = Object.fromEntries(
  ['es', 'fr', 'it', 'en', 'nl', 'pt'].flatMap((lang) =>
    ['pulseras', 'cadenas'].map((tipo) => [
      `/${lang}/${tipo}`,
      { status: /** @type {const} */ (302), destination: `/${lang}/catalogo?tipo=${tipo}` },
    ]),
  ),
);

// https://astro.build/config
export default defineConfig({
  redirects,

  vite: {
    plugins: [tailwindcss()]
  },

  adapter: conCabeceras(vercel())
});