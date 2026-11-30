// Interruptor de la tienda. En local (astro dev) se puede comprar, pero solo con claves de prueba.
// Cualquier build, también en Vercel, sale cerrada. Abrirla exige cambiar esta línea y revisar el cambio.
export const VENTAS_ABIERTAS = import.meta.env.DEV;
