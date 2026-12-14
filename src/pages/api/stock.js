import { obtenerMapaStock } from '../../server/stock.js';

export const prerender = false;

export async function GET() {
  const mapa = await obtenerMapaStock();
  const stockPorId = Object.fromEntries(
    Object.entries(mapa).map(([id, info]) => [id, info.stock]),
  );

  return new Response(JSON.stringify(stockPorId), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}