import type { APIRoute } from 'astro';
import { getStripeClient } from '../../../lib/stripe';

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const priceId = body?.priceId;
    const customerId = body?.customerId;
    const customerEmail = body?.customerEmail;

    if (!priceId || typeof priceId !== 'string') {
      return new Response(JSON.stringify({ error: 'priceId mancante o non valido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const stripe = getStripeClient();
    const successUrl = import.meta.env.STRIPE_SUCCESS_URL || `${url.origin}/?checkout=success`;
    const cancelUrl = import.meta.env.STRIPE_CANCEL_URL || `${url.origin}/?checkout=cancel`;

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer: typeof customerId === 'string' ? customerId : undefined,
      customer_email: typeof customerEmail === 'string' ? customerEmail : undefined,
      allow_promotion_codes: true
    });

    return new Response(JSON.stringify({ url: session.url, id: session.id }), {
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
