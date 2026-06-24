import Stripe from "stripe";

import type { PaidSubscriptionPlan } from "@/lib/subscription-plans";

let stripe: Stripe | null = null;

export function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return null;
  }

  stripe ??= new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-02-24.acacia",
    typescript: true
  });

  return stripe;
}

export function priceIdForPlan(plan: string) {
  if (plan === "starter") return process.env.STRIPE_STARTER_PRICE_ID;
  if (plan === "pro") return process.env.STRIPE_PRO_PRICE_ID;
  if (plan === "institutional") return process.env.STRIPE_INSTITUTIONAL_PRICE_ID;
  return null;
}

export function planForPriceId(priceId?: string | null): PaidSubscriptionPlan | null {
  if (!priceId) return null;
  if (priceId === process.env.STRIPE_STARTER_PRICE_ID) return "starter";
  if (priceId === process.env.STRIPE_PRO_PRICE_ID) return "pro";
  if (priceId === process.env.STRIPE_INSTITUTIONAL_PRICE_ID) return "institutional";
  return null;
}
