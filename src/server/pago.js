// Configuración del pago compartida por api/checkout.js y exito.astro. Solo para el servidor.
// Las variables se leen al ejecutar (getSecret) para que no queden escritas en la build.
import { getSecret } from 'astro:env/server';
import Stripe from 'stripe';

// Países a los que se envía. ES incluye también Canarias, Ceuta y Melilla.
export const PAISES_ENVIO = ['ES'];

// Marca que se guarda en cada sesión de pago para reconocer las de esta tienda
export const TIENDA = 'la-boutique-18k';

/** Origen de la tienda según SITE_URL, o null si falta o no es válido. */
export function origenDeLaTienda() {
  const valor = getSecret('SITE_URL') || (import.meta.env.DEV ? 'http://localhost:4321' : '');

  try {
    const url = new URL(valor);
    const protocoloValido = url.protocol === 'https:' || (import.meta.env.DEV && url.protocol === 'http:');
    // Solo el dominio: sin usuario, ruta, parámetros ni ancla
    const soloOrigen = url.href === `${url.origin}/`;
    return protocoloValido && soloOrigen ? url.origin : null;
  } catch {
    return null;
  }
}

/** Producción de Vercel. Si falta VERCEL_ENV en una build, se trata como producción. */
export function esProduccion() {
  const entorno = getSecret('VERCEL_ENV');
  if (entorno === 'production') return true;
  return !import.meta.env.DEV && entorno !== 'preview' && entorno !== 'development';
}

/** Cliente de Stripe. En producción solo admite claves reales y fuera de ella, solo de prueba; si no, null. */
export function crearStripe() {
  const clave = getSecret('STRIPE_SECRET_KEY');
  const claveValida = esProduccion() ? /^(sk|rk)_live_/ : /^(sk|rk)_test_/;
  if (!clave || !claveValida.test(clave)) return null;
  return new Stripe(clave, { timeout: 8000, maxNetworkRetries: 1 });
}

/** Céntimos de un precio del catálogo, o null si no es un número positivo de 2 decimales como máximo. */
export function precioEnCentimos(precio) {
  // Se comprueba cómo se escribe el número para evitar errores de coma flotante
  if (typeof precio !== 'number' || !(precio > 0) || !/^\d+(\.\d{1,2})?$/.test(String(precio))) return null;
  return Math.round(precio * 100);
}

/** Del error solo se registran datos que no revelan configuración ni clientes. */
export function registrarErrorStripe(error) {
  console.error('Error de Stripe', {
    type: error?.type,
    code: error?.code,
    requestId: error?.requestId,
  });
}

/** true solo si la sesión es de esta tienda y está pagada (en producción, con dinero real). */
export async function pagoConfirmado(sessionId) {
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sessionId ?? '')) return false;

  try {
    const stripe = crearStripe();
    if (!stripe) return false;

    const sesion = await stripe.checkout.sessions.retrieve(sessionId);
    if (esProduccion() && sesion.livemode !== true) return false;
    return sesion.metadata?.tienda === TIENDA && sesion.payment_status === 'paid';
  } catch (error) {
    registrarErrorStripe(error);
    return false;
  }
}
