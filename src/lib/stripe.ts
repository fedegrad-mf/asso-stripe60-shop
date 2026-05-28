import Stripe from 'stripe';

let stripeClient: Stripe | undefined;

export function getStripeClient() {
  if (stripeClient) {
    return stripeClient;
  }

  const stripeSecretKey = import.meta.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    throw new Error('STRIPE_SECRET_KEY non configurata');
  }

  stripeClient = new Stripe(stripeSecretKey, {
    apiVersion: '2025-04-30.basil'
  });

  return stripeClient;
}

export function getPublicStripeConfig() {
  return {
    publishableKey: import.meta.env.STRIPE_PUBLISHABLE_KEY ?? ''
  };
}
