import productos from '../data/productos.json';
import { TIENDA, crearStripe, registrarErrorStripe } from './pago.js';

/**
 * Devuelve el inventario real desde Stripe: { [id]: { stripeId, stock, ultimaSesion } }.
 * Si una joya de productos.json aún no existe en Stripe, la crea automáticamente.
 */
export async function obtenerMapaStock(stripeArg = null) {
  const stripe = stripeArg ?? crearStripe();
  const mapa = {};

  for (const p of productos) {
    mapa[p.id] = {
      stripeId: null,
      stock: Number(p.stock ?? 0),
      ultimaSesion: '',
    };
  }

  if (!stripe) return mapa;

  try {
    const lista = await stripe.products.list({ limit: 100, active: true });
    const deEstaTienda = lista.data.filter(
      (prod) => prod.metadata?.tienda === TIENDA && prod.metadata?.producto_id,
    );

    for (const p of productos) {
      const existente = deEstaTienda.find((sp) => sp.metadata.producto_id === p.id);
      if (existente) {
        mapa[p.id] = {
          stripeId: existente.id,
          stock: Number(existente.metadata.stock ?? p.stock ?? 0),
          ultimaSesion: existente.metadata.ultima_sesion ?? '',
        };
      } else {
        const creado = await stripe.products.create({
          name: p.nombre,
          metadata: {
            tienda: TIENDA,
            producto_id: p.id,
            stock: String(Number(p.stock ?? 0)),
          },
        });
        mapa[p.id] = {
          stripeId: creado.id,
          stock: Number(p.stock ?? 0),
          ultimaSesion: '',
        };
      }
    }
  } catch (error) {
    registrarErrorStripe(error);
  }

  return mapa;
}

/**
 * Resta en Stripe las unidades vendidas al confirmarse el pago.
 * resumenProductos tiene el formato "pulsera-de-bolasx1,pulsera-cordon-orox2".
 */
export async function descontarStockVendido(stripe, resumenProductos, sessionId) {
  if (!stripe || typeof resumenProductos !== 'string' || !resumenProductos.trim()) return;

  const mapa = await obtenerMapaStock(stripe);
  const entradas = resumenProductos.split(',').map((parte) => {
    const [id, cantStr] = parte.split('x');
    return { id: id?.trim(), cantidad: Math.max(1, Number(cantStr ?? 1)) };
  });

  for (const { id, cantidad } of entradas) {
    if (!id || !mapa[id]?.stripeId) continue;
    // Evita descontar dos veces si Stripe reintenta el mismo evento
    if (sessionId && mapa[id].ultimaSesion === sessionId) continue;

    const nuevoStock = Math.max(0, mapa[id].stock - cantidad);
    try {
      await stripe.products.update(mapa[id].stripeId, {
        metadata: {
          tienda: TIENDA,
          producto_id: id,
          stock: String(nuevoStock),
          ultima_sesion: sessionId ?? '',
        },
      });
    } catch (error) {
      registrarErrorStripe(error);
    }
  }
}