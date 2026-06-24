import { createAdminClient } from "@/lib/supabase/server";

export type SetupState = "ready" | "warning" | "missing";

export type SetupCheck = {
  key: string;
  label: string;
  state: SetupState;
  detail: string;
  required: string[];
};

function present(value?: string | null) {
  return Boolean(value && value.trim());
}

function stateFor(required: Array<string | undefined | null>, fallbackOk = false): SetupState {
  if (required.every(present)) return "ready";
  return fallbackOk ? "warning" : "missing";
}

export async function getProductionSetupStatus() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") || "";
  const paymentLinkFallbackReady = [
    process.env.NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK,
    process.env.NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK,
    process.env.NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK
  ].every(present);

  const stripeCheckoutRequired = [
    process.env.STRIPE_SECRET_KEY,
    process.env.STRIPE_STARTER_PRICE_ID,
    process.env.STRIPE_PRO_PRICE_ID,
    process.env.STRIPE_INSTITUTIONAL_PRICE_ID,
    process.env.NEXT_PUBLIC_APP_URL
  ];

  const supabaseRequired = [
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  ];

  const checks: SetupCheck[] = [
    {
      key: "stripe_checkout",
      label: "Stripe Checkout",
      state: stateFor(stripeCheckoutRequired, paymentLinkFallbackReady),
      detail: paymentLinkFallbackReady
        ? "Stripe Payment Links are configured as a same-day fallback. Server-created Checkout Sessions still need Stripe secret and Price IDs."
        : "Configure Stripe secret key, all three subscription Price IDs, and NEXT_PUBLIC_APP_URL.",
      required: [
        "STRIPE_SECRET_KEY",
        "STRIPE_STARTER_PRICE_ID",
        "STRIPE_PRO_PRICE_ID",
        "STRIPE_INSTITUTIONAL_PRICE_ID",
        "NEXT_PUBLIC_APP_URL"
      ]
    },
    {
      key: "stripe_payment_links",
      label: "Stripe Payment Links",
      state: stateFor(
        [
          process.env.NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK,
          process.env.NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK,
          process.env.NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK
        ],
        true
      ),
      detail: "Optional fallback for immediate payments when server-created Checkout Sessions are not ready.",
      required: [
        "NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK",
        "NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK",
        "NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK"
      ]
    },
    {
      key: "stripe_webhook",
      label: "Stripe Webhook",
      state: stateFor([process.env.STRIPE_WEBHOOK_SECRET, process.env.NEXT_PUBLIC_APP_URL]),
      detail: appUrl ? `Create a Stripe webhook endpoint at ${appUrl}/api/stripe/webhook.` : "Set NEXT_PUBLIC_APP_URL, then create a Stripe webhook endpoint.",
      required: ["STRIPE_WEBHOOK_SECRET", "Stripe Dashboard webhook to /api/stripe/webhook"]
    },
    {
      key: "supabase",
      label: "Supabase Auth + Postgres",
      state: stateFor(supabaseRequired),
      detail: "Configure Supabase URL, anon key, service role key, auth redirects, and run all migrations.",
      required: ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "migrations/*.sql"]
    },
    {
      key: "market_data",
      label: "Live Market Scanner",
      state: stateFor([process.env.COINGECKO_API_KEY || process.env.COINMARKETCAP_API_KEY], true),
      detail: "CoinGecko is primary; CoinMarketCap is supported as fallback. Without either, scanner uses launch-safe fallback data.",
      required: ["COINGECKO_API_KEY or COINMARKETCAP_API_KEY"]
    },
    {
      key: "openai",
      label: "AI News + Signal Summaries",
      state: stateFor([process.env.OPENAI_API_KEY], true),
      detail: "Without OPENAI_API_KEY, RSS/news ingestion still works but uses non-AI classification fallback.",
      required: ["OPENAI_API_KEY"]
    },
    {
      key: "defillama",
      label: "DefiLlama Money Flow",
      state: stateFor([process.env.DEFILLAMA_BASE_URL || "https://api.llama.fi"]),
      detail: "DefiLlama base URL is configured. The money-flow endpoint uses stablecoins, chain TVL, and DEX volume.",
      required: ["DEFILLAMA_BASE_URL"]
    },
    {
      key: "cron",
      label: "Cron Scans",
      state: stateFor([process.env.CRON_SECRET], true),
      detail: "Set CRON_SECRET for protected scheduled scans. Netlify scheduled function and API route are included.",
      required: ["CRON_SECRET"]
    }
  ];

  const admin = createAdminClient();
  let supabase_database_status: "not_configured" | "reachable" | "error" = "not_configured";

  if (admin) {
    const { error } = await admin.from("users").select("id", { count: "exact", head: true });
    supabase_database_status = error ? "error" : "reachable";
  }

  const ready = checks.filter((check) => check.state === "ready").length;
  const missing = checks.filter((check) => check.state === "missing").length;
  const warning = checks.filter((check) => check.state === "warning").length;

  return {
    ready_for_public_preview: checks.find((check) => check.key === "market_data")?.state !== "missing",
    ready_for_paid_launch:
      checks.find((check) => check.key === "supabase")?.state === "ready" &&
      checks.find((check) => check.key === "stripe_webhook")?.state === "ready" &&
      (checks.find((check) => check.key === "stripe_checkout")?.state === "ready" || paymentLinkFallbackReady),
    webhook_url: appUrl ? `${appUrl}/api/stripe/webhook` : null,
    cron_url: appUrl ? `${appUrl}/api/cron/scan` : null,
    supabase_database_status,
    summary: {
      ready,
      warning,
      missing,
      total: checks.length
    },
    checks
  };
}
