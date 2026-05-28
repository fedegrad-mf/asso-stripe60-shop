import type { APIRoute } from 'astro';
import { getStripeClient } from '../../../lib/stripe';

export const GET: APIRoute = async ({ request, url }) => {
  const authHeader = request.headers.get('authorization');
  const queryCustomerId = url.searchParams.get('customerId');

  const customerId = queryCustomerId || (authHeader?.startsWith('Bearer ') ? authHeader.replace('Bearer ', '') : null);

  if (!customerId) {
    return new Response(
      JSON.stringify({
        authenticated: false,
        subscriptions: []
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  try {
    const stripe = getStripeClient();
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: 'all',
      limit: 20
    });

    return new Response(
      JSON.stringify({
        authenticated: true,
        customerId,
        subscriptions: subscriptions.data.map((subscription) => ({
          id: subscription.id,
          status: subscription.status,
          current_period_end: subscription.items.data[0]?.current_period_end ?? null,
          priceId: subscription.items.data[0]?.price.id ?? null
        }))
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore autenticazione';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
