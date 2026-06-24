import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { priceIdForPlan, getStripe } from "@/lib/stripe";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import type { PaidSubscriptionPlan } from "@/lib/subscription-plans";

const checkoutSchema = z.object({
  plan: z.enum(["starter", "pro", "institutional"])
});

const priceEnvForPlan: Record<PaidSubscriptionPlan, string> = {
  starter: "STRIPE_STARTER_PRICE_ID",
  pro: "STRIPE_PRO_PRICE_ID",
  institutional: "STRIPE_INSTITUTIONAL_PRICE_ID"
};

function appUrl(request: Request) {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  return new URL(request.url).origin;
}

export async function POST(request: Request) {
  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase Auth is required before checkout." }, { status: 503 });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "Sign in before starting checkout." }, { status: 401 });
  }

  const price = priceIdForPlan(parsed.data.plan);
  const missingConfiguration = [
    !process.env.STRIPE_SECRET_KEY ? "STRIPE_SECRET_KEY" : null,
    !price ? priceEnvForPlan[parsed.data.plan] : null
  ].filter(Boolean);

  if (missingConfiguration.length) {
    return NextResponse.json(
      {
        error: `Stripe checkout is missing required configuration: ${missingConfiguration.join(", ")}.`,
        missing_configuration: missingConfiguration
      },
      { status: 503 }
    );
  }

  const checkoutPrice = price;
  if (!checkoutPrice) {
    return NextResponse.json({ error: "Stripe price ID could not be resolved." }, { status: 503 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe client could not be initialized." }, { status: 503 });
  }

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Supabase service role is required for checkout fulfillment." }, { status: 503 });
  }

  const { data: profile } = await admin
    .from("users")
    .select("stripe_customer_id,full_name")
    .eq("id", user.id)
    .maybeSingle<{ stripe_customer_id: string | null; full_name: string | null }>();

  let stripeCustomerId = profile?.stripe_customer_id ?? null;

  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      name: profile?.full_name ?? (user.user_metadata?.full_name as string | undefined),
      metadata: {
        user_id: user.id
      }
    });

    stripeCustomerId = customer.id;

    await admin.from("users").upsert(
      {
        id: user.id,
        email: user.email,
        full_name: (user.user_metadata?.full_name as string | undefined) ?? profile?.full_name ?? null,
        stripe_customer_id: stripeCustomerId,
        subscription_plan: "free",
        subscription_status: "inactive"
      },
      { onConflict: "id" }
    );
  }

  const baseUrl = appUrl(request);
  const headerStore = await headers();
  const origin = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? headerStore.get("origin") ?? baseUrl;
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: stripeCustomerId,
    client_reference_id: user.id,
    line_items: [{ price: checkoutPrice, quantity: 1 }],
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancelled`,
    allow_promotion_codes: true,
    metadata: {
      user_id: user.id,
      plan: parsed.data.plan
    },
    subscription_data: {
      metadata: {
        user_id: user.id,
        plan: parsed.data.plan
      }
    }
  });

  return NextResponse.json({ url: session.url });
}
