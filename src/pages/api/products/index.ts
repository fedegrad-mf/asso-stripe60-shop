import type { APIRoute } from 'astro';
import { fetchDisplayProducts } from '../../../lib/products';
import { getPublicStripeConfig } from '../../../lib/stripe';

export const GET: APIRoute = async () => {
  try {
    const products = await fetchDisplayProducts();

    return new Response(
      JSON.stringify({
        products,
        stripe: getPublicStripeConfig()
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=300, s-maxage=300'
        }
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore interno';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};
