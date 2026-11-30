// Idioma de cada visitante en las direcciones que no lo llevan (/, /contacto, /exito...).
import { elegirIdioma } from '../I18n/idiomas.js';

/** Vercel deduce el país a partir de la IP. No se guarda la IP ni se envía a otros servicios. */
export function idiomaDelVisitante({ cookies, request }) {
  return elegirIdioma({
    elegido: cookies.get('idioma')?.value,
    pais: request.headers.get('x-vercel-ip-country'),
    acceptLanguage: request.headers.get('accept-language') ?? '',
  });
}

/** Envía a la misma página en el idioma del visitante. Sin caché: depende de cada persona. */
export function irAlIdioma(astro, pagina = '') {
  return new Response(null, {
    status: 302,
    headers: { Location: `/${idiomaDelVisitante(astro)}/${pagina}`, 'Cache-Control': 'private, no-store' },
  });
}
