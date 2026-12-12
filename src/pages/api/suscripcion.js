import { randomBytes } from 'node:crypto';
import { getSecret } from 'astro:env/server';
import {
  TIENDA,
  crearStripe,
  origenDeLaTienda,
  registrarErrorStripe,
} from '../../server/pago.js';

export const prerender = false;

const responder = (cuerpo, status) => new Response(JSON.stringify(cuerpo), { status });

export async function POST({ request }) {
  const tienda = origenDeLaTienda();
  if (!tienda) {
    console.error('Suscripción no disponible: SITE_URL falta o no es válida');
    return responder({ error: 'error_servidor' }, 500);
  }

  const origin = request.headers.get('origin');
  if (origin !== null && origin !== tienda) {
    return responder({ error: 'origen_no_permitido' }, 403);
  }

  const data = await request.json().catch(() => null);
  const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return responder({ error: 'email_invalido' }, 400);
  }

  const cuponId = (
    getSecret('STRIPE_CUPON_BIENVENIDA') ||
    process.env.STRIPE_CUPON_BIENVENIDA ||
    import.meta.env.STRIPE_CUPON_BIENVENIDA ||
    ''
  ).trim();

  if (!cuponId) {
    console.error('Falta la variable de entorno STRIPE_CUPON_BIENVENIDA');
    return responder({ error: 'error_servidor' }, 500);
  }

  try {
    const stripe = crearStripe();
    if (!stripe) {
      return responder({ error: 'error_servidor' }, 500);
    }

    const clientes = await stripe.customers.list({ email, limit: 1 });
    let cliente = clientes.data[0] ?? null;

    if (cliente) {
      const pagos = await stripe.paymentIntents.list({ customer: cliente.id, limit: 5 });
      if (pagos.data.some((p) => p.status === 'succeeded')) {
        return responder({ error: 'ya_usado' }, 409);
      }

      const codigoPrevio = cliente.metadata?.codigo_bienvenida;
      if (codigoPrevio) {
        const promos = await stripe.promotionCodes.list({ code: codigoPrevio, limit: 1 });
        const promoExistente = promos.data[0];

        if (promoExistente) {
          if (promoExistente.times_redeemed > 0 || !promoExistente.active) {
            return responder({ error: 'ya_usado' }, 409);
          }
          return responder({ code: promoExistente.code, existente: true }, 200);
        }
      }
    } else {
      cliente = await stripe.customers.create({
        email,
        metadata: { tienda: TIENDA, origen: 'popup_bienvenida' },
      });
    }

    const codigoUnico = `GOLD-${randomBytes(3).toString('hex').toUpperCase()}`;

    const promo = await stripe.promotionCodes.create({
      promotion: {
        type: 'coupon',
        coupon: cuponId,
      },
      code: codigoUnico,
      max_redemptions: 1,
      restrictions: {
        first_time_transaction: true,
      },
      metadata: {
        tienda: TIENDA,
        email,
      },
    });

    await stripe.customers.update(cliente.id, {
      metadata: {
        ...cliente.metadata,
        tienda: TIENDA,
        codigo_bienvenida: promo.code,
      },
    });

    return responder({ code: promo.code }, 200);
  } catch (error) {
    registrarErrorStripe(error);
    return responder({ error: 'error_servidor' }, 500);
  }
}