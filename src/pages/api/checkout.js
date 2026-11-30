import productos from '../../data/productos.json';
import { VENTAS_ABIERTAS } from '../../data/tienda.js';
import { esIdioma } from '../../I18n/idiomas.js';
import {
  PAISES_ENVIO,
  TIENDA,
  crearStripe,
  origenDeLaTienda,
  precioEnCentimos,
  registrarErrorStripe,
} from '../../server/pago.js';

export const prerender = false;

const responder = (cuerpo, status) => new Response(JSON.stringify(cuerpo), { status });
const errorDePago = () => responder({ error: "No se ha podido iniciar el pago. Inténtalo de nuevo." }, 500);

export async function POST({ request }) {
  // Tienda cerrada: no se lee la petición ni la clave, y no se contacta con Stripe
  if (!VENTAS_ABIERTAS) {
    return responder({ error: "La compra no está disponible." }, 503);
  }

  // La dirección de la tienda es fija: nunca se toma de la petición
  const tienda = origenDeLaTienda();
  if (!tienda) {
    console.error("Pago no disponible: SITE_URL falta o no es válida");
    return errorDePago();
  }

  const origin = request.headers.get('origin');
  if (origin !== null && origin !== tienda) {
    return responder({ error: "Origen no permitido" }, 403);
  }

  // El navegador solo dice QUÉ joya quiere; nombre y precio salen del catálogo del servidor
  const data = await request.json().catch(() => null);
  const joya = productos.find((p) => p.id === data?.id);

  if (!joya) {
    return responder({ error: "Producto no válido" }, 400);
  }

  // Si cancela, vuelve al catálogo en su idioma
  const lang = esIdioma(data.lang) ? data.lang : 'es';

  const centimos = precioEnCentimos(joya.precio);
  if (centimos === null) {
    console.error("Pago no disponible: precio no válido en el catálogo", { id: joya.id });
    return errorDePago();
  }

  try {
    const stripe = crearStripe();
    if (!stripe) {
      console.error("Pago no disponible: STRIPE_SECRET_KEY falta o no sirve en este entorno");
      return errorDePago();
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: joya.nombre,
            },
            unit_amount: centimos,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      shipping_address_collection: { allowed_countries: PAISES_ENVIO },
      metadata: { tienda: TIENDA, producto: joya.id },
      // Stripe sustituye {CHECKOUT_SESSION_ID}: las llaves van sin codificar
      success_url: `${tienda}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${tienda}/${lang}/catalogo`,
    });

    return responder({ url: session.url }, 200);
  } catch (error) {
    registrarErrorStripe(error);
    return errorDePago();
  }
}
