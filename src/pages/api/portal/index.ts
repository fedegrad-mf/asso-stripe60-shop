import type { APIRoute } from 'astro';
import { getStripeClient } from '../../../lib/stripe';

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const customerId = body?.customerId;

    if (!customerId || typeof customerId !== 'string') {
      return new Response(JSON.stringify({ error: 'customerId mancante o non valido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const stripe = getStripeClient();
    const returnUrl = import.meta.env.STRIPE_RETURN_URL || `${url.origin}/`;

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Errore interno';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
