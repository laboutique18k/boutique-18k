import productos from '../../data/productos.json';
import { VENTAS_ABIERTAS } from '../../data/tienda.js';
import { esIdioma } from '../../I18n/idiomas.js';
import { useTranslations } from '../../I18n/ui.js';
import { obtenerMapaStock } from '../../server/stock.js';
import {
  TIENDA,
  crearStripe,
  origenDeLaTienda,
  precioEnCentimos,
  registrarErrorStripe,
} from '../../server/pago.js';

export const prerender = false;

const PAISES_EUROPA = [
  'FR', 'IT', 'DE', 'BE', 'NL', 'AT', 'IE', 'LU', 'GR', 'PL', 'SE', 'DK', 'FI',
];

const responder = (cuerpo, status) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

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
  const items = Array.isArray(data?.items) ? data.items : [];
  if (items.length === 0) {
    return responder({ error: 'La cesta está vacía.' }, 400);
  }

  const lang = esIdioma(data?.lang) ? data.lang : 'es';
  const t = useTranslations(lang);
  const lineItems = [];
  const resumenIds = [];
  let subtotalCentimos = 0;
  const mapaStock = await obtenerMapaStock();

  for (const item of items) {
    const joya = productos.find((p) => p.id === item?.id);
    if (!joya) {
      return responder({ error: 'Producto no válido' }, 400);
    }

    const stockReal = mapaStock[joya.id]?.stock ?? Number(joya.stock ?? 0);
    if (stockReal <= 0) {
      return responder({ error: `Agotado (OUT OF STOCK): ${joya.nombre}` }, 400);
    }

    const maxPermitido = Math.min(stockReal, Number(joya.maxPorPedido ?? 2), 2);
    const cantidadSegura = Math.min(Math.max(1, Number(item.cantidad ?? 1)), maxPermitido);

    const centimos = precioEnCentimos(joya.precio);
    if (centimos === null) {
      console.error('Pago no disponible: precio no válido en el catálogo', { id: joya.id });
      return errorDePago('Precio no válido en el catálogo');
    }

    subtotalCentimos += centimos * cantidadSegura;

    lineItems.push({
      price_data: {
        currency: 'eur',
        product_data: {
          name: t(`producto.${joya.id}`, joya.nombre),
        },
        unit_amount: centimos,
      },
      quantity: cantidadSegura,
    });

    resumenIds.push(`${joya.id}x${cantidadSegura}`);
  }

  const esEuropa = data?.zone === 'EU';
  const esGratis = esEuropa
    ? subtotalCentimos >= 25000 // Gratis en Europa desde 250 €
    : subtotalCentimos >= 10000; // Gratis en España y Portugal desde 100 €

  const costeEnvioCentimos = esGratis ? 0 : esEuropa ? 795 : 350;
  const nombreEnvio = esGratis
    ? esEuropa
      ? 'Envío certificado GRATUITO Unión Europea (3-5 días)'
      : 'Envío certificado GRATUITO España y Portugal (24/48h)'
    : esEuropa
      ? 'Envío certificado Unión Europea (3-5 días)'
      : 'Envío certificado España y Portugal (24/48h)';

  try {
    const stripe = crearStripe();
    if (!stripe) {
      console.error('Pago no disponible: STRIPE_SECRET_KEY falta o no sirve en este entorno');
      return errorDePago('STRIPE_SECRET_KEY no cargada o no válida');
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      allow_promotion_codes: true,
      line_items: lineItems,
      mode: 'payment',
      phone_number_collection: { enabled: true },
      shipping_address_collection: {
        allowed_countries: esEuropa ? PAISES_EUROPA : ['ES', 'PT'],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: costeEnvioCentimos,
              currency: 'eur',
            },
            display_name: nombreEnvio,
          },
        },
      ],
      metadata: {
        tienda: TIENDA,
        productos: resumenIds.join(','),
      },
      success_url: `${tienda}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${tienda}/${lang}/catalogo`,
    });

    return responder({ url: session.url }, 200);
  } catch (error) {
    registrarErrorStripe(error);
    return errorDePago(error?.message);
  }
}