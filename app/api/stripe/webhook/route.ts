import { NextResponse } from "next/server";
import type Stripe from "stripe";

import { createAdminClient } from "@/lib/supabase/server";
import { getStripe, planForPriceId } from "@/lib/stripe";
import {
  normalizeSubscriptionPlan,
  subscriptionStatusFromStripeStatus,
  type PaidSubscriptionPlan
} from "@/lib/subscription-plans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type StripeSubscriptionShape = Stripe.Subscription & {
  current_period_end?: number | null;
  cancel_at_period_end?: boolean | null;
};

function customerIdFrom(value: string | Stripe.Customer | Stripe.DeletedCustomer | null | undefined) {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

function subscriptionIdFrom(value: string | Stripe.Subscription | null | undefined) {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

function planFromMetadataOrPrice(subscription?: StripeSubscriptionShape | null, plan?: string | null): PaidSubscriptionPlan | null {
  const normalized = normalizeSubscriptionPlan(plan ?? subscription?.metadata?.plan);
  if (normalized !== "free") return normalized;
  const priceId = subscription?.items?.data?.[0]?.price?.id;
  return planForPriceId(priceId);
}

async function resolveUserId(
  admin: NonNullable<ReturnType<typeof createAdminClient>>,
  customerId: string | null,
  customerEmail?: string | null,
  metadataUserId?: string | null
) {
  if (metadataUserId) return metadataUserId;

  if (customerId) {
    const { data } = await admin.from("users").select("id").eq("stripe_customer_id", customerId).maybeSingle<{ id: string }>();
    if (data?.id) return data.id;
  }

  if (customerEmail) {
    const { data } = await admin
      .from("users")
      .select("id")
      .ilike("email", customerEmail)
      .maybeSingle<{ id: string }>();
    if (data?.id) return data.id;
  }

  return null;
}

async function retrieveSubscription(stripe: NonNullable<ReturnType<typeof getStripe>>, subscriptionId: string | null) {
  if (!subscriptionId) return null;
  return (await stripe.subscriptions.retrieve(subscriptionId)) as StripeSubscriptionShape;
}

async function persistSubscriptionState({
  admin,
  userId,
  customerId,
  customerEmail,
  subscriptionId,
  plan,
  stripeStatus,
  currentPeriodEnd,
  cancelAtPeriodEnd
}: {
  admin: NonNullable<ReturnType<typeof createAdminClient>>;
  userId: string | null;
  customerId: string | null;
  customerEmail?: string | null;
  subscriptionId: string | null;
  plan: PaidSubscriptionPlan | null;
  stripeStatus: string;
  currentPeriodEnd?: number | null;
  cancelAtPeriodEnd?: boolean | null;
}) {
  const resolvedUserId = await resolveUserId(admin, customerId, customerEmail, userId);
  if (!resolvedUserId) return;

  const appStatus = subscriptionStatusFromStripeStatus(stripeStatus);
  const periodEndIso = currentPeriodEnd ? new Date(currentPeriodEnd * 1000).toISOString() : null;
  const profileUpdate = {
    stripe_customer_id: customerId,
    stripe_subscription_id: subscriptionId,
    subscription_status: appStatus,
    subscription_plan: plan ?? "free",
    subscription_current_period_end: periodEndIso,
    subscription_cancel_at_period_end: Boolean(cancelAtPeriodEnd)
  };

  await admin.from("users").update(profileUpdate).eq("id", resolvedUserId);

  if (subscriptionId) {
    await admin.from("subscriptions").upsert(
      {
        user_id: resolvedUserId,
        stripe_customer_id: customerId,
        stripe_subscription_id: subscriptionId,
        plan_name: plan ?? "free",
        status: appStatus,
        current_period_end: periodEndIso,
        cancel_at_period_end: Boolean(cancelAtPeriodEnd)
      },
      { onConflict: "stripe_subscription_id" }
    );
  }
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const signature = request.headers.get("stripe-signature");

  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET || !signature) {
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid webhook signature" },
      { status: 400 }
    );
  }

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ received: true, warning: "Supabase admin client not configured." });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const customerId = customerIdFrom(session.customer);
    const subscriptionId = subscriptionIdFrom(session.subscription);
    const subscription = await retrieveSubscription(stripe, subscriptionId);
    const plan = planFromMetadataOrPrice(subscription, session.metadata?.plan);

    await persistSubscriptionState({
      admin,
      userId: session.client_reference_id ?? session.metadata?.user_id ?? subscription?.metadata?.user_id ?? null,
      customerId,
      customerEmail: session.customer_details?.email ?? session.customer_email ?? null,
      subscriptionId,
      plan,
      stripeStatus: subscription?.status ?? "active",
      currentPeriodEnd: subscription?.current_period_end,
      cancelAtPeriodEnd: subscription?.cancel_at_period_end
    });
  }

  if (
    event.type === "customer.subscription.created" ||
    event.type === "customer.subscription.updated" ||
    event.type === "customer.subscription.deleted"
  ) {
    const subscription = event.data.object as StripeSubscriptionShape;
    const customerId = customerIdFrom(subscription.customer);
    const plan = planFromMetadataOrPrice(subscription);

    await persistSubscriptionState({
      admin,
      userId: subscription.metadata?.user_id ?? null,
      customerId,
      subscriptionId: subscription.id,
      plan,
      stripeStatus: event.type === "customer.subscription.deleted" ? "deleted" : subscription.status,
      currentPeriodEnd: subscription.current_period_end,
      cancelAtPeriodEnd: subscription.cancel_at_period_end
    });
  }

  if (event.type === "invoice.payment_succeeded" || event.type === "invoice.payment_failed") {
    const invoice = event.data.object as Stripe.Invoice & {
      subscription?: string | Stripe.Subscription | null;
    };
    const customerId = customerIdFrom(invoice.customer);
    const subscription = await retrieveSubscription(stripe, subscriptionIdFrom(invoice.subscription));
    const plan = planFromMetadataOrPrice(subscription);

    await persistSubscriptionState({
      admin,
      userId: subscription?.metadata?.user_id ?? null,
      customerId,
      subscriptionId: subscription?.id ?? subscriptionIdFrom(invoice.subscription),
      plan,
      stripeStatus: event.type === "invoice.payment_failed" ? "past_due" : subscription?.status ?? "active",
      currentPeriodEnd: subscription?.current_period_end,
      cancelAtPeriodEnd: subscription?.cancel_at_period_end
    });
  }

  return NextResponse.json({ received: true });
}
