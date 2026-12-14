import { getSecret } from 'astro:env/server';
import { crearStripe, registrarErrorStripe } from '../../server/pago.js';
import { descontarStockVendido } from '../../server/stock.js';

export const prerender = false;

function leerClave(nombre) {
  const valor = getSecret(nombre) || process.env[nombre] || import.meta.env[nombre] || '';
  return typeof valor === 'string' ? valor.trim() : '';
}

export async function POST({ request }) {
  const sig = request.headers.get('stripe-signature');
  const webhookSecret = leerClave('STRIPE_WEBHOOK_SECRET');
  const packlinkKey = leerClave('PACKLINK_API_KEY');

  if (!sig || !webhookSecret || !packlinkKey) {
    console.error('Faltan variables de entorno para webhook-stripe');
    return new Response('Configuración incompleta', { status: 500 });
  }

  const stripe = crearStripe();
  if (!stripe) {
    return new Response('Stripe no disponible', { status: 500 });
  }

  const rawBody = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    console.error('Firma de webhook Stripe inválida:', err?.message);
    return new Response(`Webhook Error: ${err?.message ?? 'firma inválida'}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    // 1. Descuenta automáticamente el stock en Stripe
    await descontarStockVendido(stripe, session.metadata?.productos, session.id);

    // 2. Crea el borrador de envío en Packlink PRO
    const shipping = session.collected_information?.shipping_details || session.shipping_details;
    const customer = session.customer_details;

    if (shipping?.address && customer) {
      const partesNombre = (shipping.name || customer.name || 'Cliente').trim().split(/\s+/);
      const nombre = partesNombre[0];
      const apellidos = partesNombre.slice(1).join(' ') || '.';

      try {
        const resPacklink = await fetch('https://api.packlink.com/v1/shipments', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: packlinkKey,
          },
          body: JSON.stringify({
            from: {
              name: 'JOSE DANIEL',
              surname: 'ENRIQUEZ',
              street1: 'CALLE ANGEL 2, 3C EL CARMEN, MURCIA',
              zip_code: '30002',
              city: 'Murcia',
              country: 'ES',
              phone: '653356356',
              email: 'laboutique18k@gmail.com',
            },
            to: {
              name: nombre,
              surname: apellidos,
              street1: shipping.address.line1,
              street2: shipping.address.line2 || '',
              zip_code: shipping.address.postal_code,
              city: shipping.address.city,
              country: shipping.address.country,
              phone: customer.phone || '000000000',
              email: customer.email,
            },
            packages: [
              {
                width: 12,
                height: 4,
                length: 15,
                weight: 0.15,
              },
            ],
            content: 'Pulsera joyeria oro 18K',
            contentvalue: (session.amount_subtotal || 15900) / 100,
            shipment_custom_reference: session.id,
          }),
        });

        const respuestaTexto = await resPacklink.text();
        if (!resPacklink.ok) {
          console.error('Error Packlink PRO:', resPacklink.status, respuestaTexto);
        }
      } catch (error) {
        registrarErrorStripe(error);
      }
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}s