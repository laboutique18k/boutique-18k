// Configuración del pago compartida por api/checkout.js y exito.astro. Solo para el servidor.
// Las variables se leen al ejecutar (getSecret) para que no queden escritas en la build.
import { getSecret } from 'astro:env/server';
import Stripe from 'stripe';

// Países a los que se envía. ES incluye también Canarias, Ceuta y Melilla.
export const PAISES_ENVIO = ['ES'];

// Marca que se guarda en cada sesión de pago para reconocer las de esta tienda
export const TIENDA = 'la-boutique-18k';

function leerVariable(nombre, respaldo) {
  const valor = getSecret(nombre) || respaldo || '';
  return typeof valor === 'string' ? valor.trim() : '';
}

/** Origen de la tienda según SITE_URL, o null si falta o no es válido. */
export function origenDeLaTienda() {
  const valor =
    leerVariable('SITE_URL', import.meta.env.SITE_URL) ||
    (import.meta.env.DEV ? 'http://localhost:4321' : '');

  try {
    const url = new URL(valor);
    const protocoloValido =
      url.protocol === 'https:' || (import.meta.env.DEV && url.protocol === 'http:');
    // Solo el dominio: sin usuario, ruta, parámetros ni ancla
    const soloOrigen = url.href === `${url.origin}/`;
    return protocoloValido && soloOrigen ? url.origin : null;
  } catch {
    return null;
  }
}

/** Producción de Vercel. Si falta VERCEL_ENV en una build, se trata como producción. */
export function esProduccion() {
  const entorno = leerVariable('VERCEL_ENV', import.meta.env.VERCEL_ENV);
  if (entorno === 'production') return true;
  return !import.meta.env.DEV && entorno !== 'preview' && entorno !== 'development';
}

/** Cliente de Stripe. En producción solo admite claves reales y fuera de ella, solo de prueba; si no, null. */
export function crearStripe() {
  const clave = leerVariable('STRIPE_SECRET_KEY', import.meta.env.STRIPE_SECRET_KEY);
  const claveValida = esProduccion() ? /^(sk|rk)_live_/ : /^(sk|rk)_test_/;
  if (!clave || !claveValida.test(clave)) return null;
  return new Stripe(clave, { timeout: 8000, maxNetworkRetries: 1 });
}

/** Precio en céntimos (entero positivo) o null si el catálogo trae un valor no válido. */
export function precioEnCentimos(precio) {
  const numero = Number(precio);
  if (!Number.isFinite(numero) || numero <= 0) return null;
  return Math.round(numero * 100);
}

/** Registra solo tipo y código de un error de Stripe, sin volcar datos de la petición ni claves. */
export function registrarErrorStripe(error) {
  const resumen = {
    tipo: error?.type ?? 'desconocido',
    codigo: error?.code ?? 'sin_codigo',
    estado: error?.statusCode ?? 0,
  };
  console.error('Error de Stripe', resumen);
}