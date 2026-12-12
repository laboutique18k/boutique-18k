import productos from '../../data/productos.json';
import { VENTAS_ABIERTAS } from '../../data/tienda.js';
import { esIdioma } from '../../I18n/idiomas.js';
import { useTranslations } from '../../I18n/ui.js';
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
const errorDePago = (detalle) =>
  responder(
    {
      error:
        import.meta.env.DEV && detalle
          ? detalle
          : 'No se ha podido iniciar el pago. Inténtalo de nuevo.',
    },
    500,
  );

export async function POST({ request }) {
  if (!VENTAS_ABIERTAS) {
    return responder({ error: 'La compra no está disponible.' }, 503);
  }

  const tienda = origenDeLaTienda();
  if (!tienda) {
    console.error('Pago no disponible: SITE_URL falta o no es válida');
    return errorDePago('SITE_URL falta o no es válida');
  }

  const origin = request.headers.get('origin');
  if (origin !== null && origin !== tienda) {
    return responder({ error: 'Origen no permitido' }, 403);
  }

  const data = await request.json().catch(() => null);
  const joya = productos.find((p) => p.id === data?.id);

  if (!joya) {
    return responder({ error: 'Producto no válido' }, 400);
  }

  const lang = esIdioma(data.lang) ? data.lang : 'es';
  const t = useTranslations(lang);

  const centimos = precioEnCentimos(joya.precio);
  if (centimos === null) {
    console.error('Pago no disponible: precio no válido en el catálogo', { id: joya.id });
    return errorDePago('Precio no válido en el catálogo');
  }

  try {
    const stripe = crearStripe();
    if (!stripe) {
      console.error('Pago no disponible: STRIPE_SECRET_KEY falta o no sirve en este entorno');
      return errorDePago('STRIPE_SECRET_KEY no cargada o no válida');
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      allow_promotion_codes: true,
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: t(`producto.${joya.id}`, joya.nombre),
            },
            unit_amount: centimos,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      shipping_address_collection: { allowed_countries: PAISES_ENVIO },
      metadata: { tienda: TIENDA, producto: joya.id },
      success_url: `${tienda}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${tienda}/${lang}/catalogo`,
    });

    return responder({ url: session.url }, 200);
  } catch (error) {
    registrarErrorStripe(error);
    return errorDePago(error?.message);
  }
}