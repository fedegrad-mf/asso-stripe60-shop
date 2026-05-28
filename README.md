# asso-stripe60-shop

Ecommerce Astro per vendere prodotti e abbonamenti digitali Asso360 usando Stripe Subscription.

## Setup

1. Copia `.env.example` in `.env`
2. Configura le chiavi Stripe (test mode in sviluppo)
3. Installa dipendenze:

```bash
npm install
```

4. Avvio locale:

```bash
npm run dev
```

## API routes

- `GET /api/products` recupera i prodotti/prezzi ricorrenti da Stripe
- `POST /api/checkout` crea Checkout Session con `mode: subscription`
- `POST /api/webhooks` valida firma Stripe e gestisce `checkout.session.completed` + `invoice.paid`
- `POST /api/portal` crea sessione Customer Portal
- `GET /api/auth` restituisce stato autenticazione/subscription per customer Stripe
