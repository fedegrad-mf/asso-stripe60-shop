/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly STRIPE_SECRET_KEY: string;
  readonly STRIPE_WEBHOOK_SECRET: string;
  readonly STRIPE_PUBLISHABLE_KEY: string;
  readonly STRIPE_SUCCESS_URL?: string;
  readonly STRIPE_CANCEL_URL?: string;
  readonly STRIPE_RETURN_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
