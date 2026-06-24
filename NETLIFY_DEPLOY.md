# Netlify Deploy Notes

This is a Next.js App Router application with serverless API routes, middleware, Stripe webhooks, Supabase auth, and cron endpoints. Deploy it as a source project so Netlify can run the Next.js build.

## Build Settings

- Build command: `pnpm build`
- Publish directory: `.next`
- Node version: `20`
- Netlify plugin: `@netlify/plugin-nextjs`

These are already configured in `netlify.toml`.

## Production Verification

After deploy, open `/setup`. It shows whether Stripe, Supabase, webhook activation, market data, OpenAI, DefiLlama, and cron scans are configured without exposing secret values.

## Required Environment Variables

Set these in Netlify before deploying production:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_STARTER_PRICE_ID=
STRIPE_PRO_PRICE_ID=
STRIPE_INSTITUTIONAL_PRICE_ID=
NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK=
NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK=
NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK=
NEXT_PUBLIC_APP_URL=
OPENAI_API_KEY=
COINGECKO_API_KEY=
COINMARKETCAP_API_KEY=
DEFILLAMA_BASE_URL=
CRON_SECRET=
ADMIN_EMAILS=
```

## Supabase

Run every SQL file in `migrations/` in order before using production auth, watchlists, alerts, performance tracking, or admin features.

## Stripe

Create three recurring monthly prices in Stripe:

- Starter: `$49/month`
- Pro: `$149/month`
- Institutional: `$499/month`

Add those Price IDs to `STRIPE_STARTER_PRICE_ID`, `STRIPE_PRO_PRICE_ID`, and `STRIPE_INSTITUTIONAL_PRICE_ID`.

Create a Stripe webhook endpoint pointing to:

```text
https://YOUR_DOMAIN/api/stripe/webhook
```

Enable these events:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

Paste the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## Cron

The Netlify scheduled function at `netlify/functions/scheduled-scan.ts` runs every 15 minutes and calls `/api/cron/scan`. Set `CRON_SECRET` so external scan calls are protected.

## Legal Positioning

Owner: Globerian Financial Group LLC.

© 2026 Globerian Financial Group LLC. All rights reserved.

CryptoSignal OS™ and Alignyx™ are trademarks or claimed marks of Globerian Financial Group LLC.

CryptoSignal OS™ powered by Alignyx™ provides research and market intelligence only. It is not a broker, exchange, auto-trading system, or financial adviser.
