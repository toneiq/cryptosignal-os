import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_STARTER_PRICE_ID: z.string().optional(),
  STRIPE_PRO_PRICE_ID: z.string().optional(),
  STRIPE_INSTITUTIONAL_PRICE_ID: z.string().optional(),
  NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_APP_URL: z.string().url().optional().or(z.literal("")),
  OPENAI_API_KEY: z.string().optional(),
  COINGECKO_API_KEY: z.string().optional(),
  COINMARKETCAP_API_KEY: z.string().optional(),
  DEFILLAMA_BASE_URL: z.string().url().optional().default("https://api.llama.fi"),
  CRON_SECRET: z.string().optional(),
  ADMIN_EMAILS: z.string().optional()
});

export const env = envSchema.parse(process.env);

export function hasSupabaseConfig() {
  return Boolean(env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function hasSupabaseAdminConfig() {
  return hasSupabaseConfig() && Boolean(env.SUPABASE_SERVICE_ROLE_KEY);
}

export function adminEmails() {
  return (env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}
