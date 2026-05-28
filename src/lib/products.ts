import type Stripe from 'stripe';
import { getStripeClient } from './stripe';
import type { DisplayProduct } from '../types/product';

export async function fetchDisplayProducts(): Promise<DisplayProduct[]> {
  const stripe = getStripeClient();

  const pricesResponse = await stripe.prices.list({
    active: true,
    type: 'recurring',
    expand: ['data.product'],
    limit: 100
  });

  const products = pricesResponse.data
    .filter((price) => price.recurring)
    .map((price) => {
      const product = price.product as Stripe.Product;
      return {
        id: product.id,
        name: product.name,
        description: product.description,
        image: product.images?.[0] ?? null,
        priceId: price.id,
        unitAmount: price.unit_amount,
        currency: price.currency,
        interval: price.recurring?.interval ?? null
      } satisfies DisplayProduct;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return products;
}
