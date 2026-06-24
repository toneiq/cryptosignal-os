"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";

import { PAYMENTS_COMPLIANCE_COPY, PRICING_PLANS } from "@/lib/constants";
import type { PaidSubscriptionPlan } from "@/lib/subscription-plans";
import { cn } from "@/lib/utils";

const paymentLinks: Record<PaidSubscriptionPlan, string | undefined> = {
  starter: process.env.NEXT_PUBLIC_STRIPE_STARTER_PAYMENT_LINK,
  pro: process.env.NEXT_PUBLIC_STRIPE_PRO_PAYMENT_LINK,
  institutional: process.env.NEXT_PUBLIC_STRIPE_INSTITUTIONAL_PAYMENT_LINK
};

function isPaidPlan(plan?: string | null): plan is PaidSubscriptionPlan {
  return plan === "starter" || plan === "pro" || plan === "institutional";
}

export function PricingCards({
  selectedPlan,
  autoCheckout = false
}: {
  selectedPlan?: string | null;
  autoCheckout?: boolean;
}) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const autoStarted = useRef(false);

  const checkout = useCallback(async (plan: PaidSubscriptionPlan) => {
    setLoadingPlan(plan);
    setStatus(null);

    const response = await fetch("/api/stripe/create-checkout-session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ plan })
    });

    const data = (await response.json()) as { url?: string; error?: string; missing_configuration?: string[] };
    setLoadingPlan(null);

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    if (response.status === 401) {
      window.location.href = `/login?next=${encodeURIComponent(`/pricing?selected=${plan}&checkout=start`)}`;
      return;
    }

    const paymentLink = paymentLinks[plan];
    if (paymentLink) {
      window.location.href = paymentLink;
      return;
    }

    const missing = data.missing_configuration?.length
      ? ` Missing: ${data.missing_configuration.join(", ")}.`
      : "";

    setStatus(
      `${data.error ?? "Stripe checkout is not configured in this environment."}${missing} Add Stripe Price IDs for Checkout Sessions or add NEXT_PUBLIC_STRIPE_*_PAYMENT_LINK URLs for immediate payment links.`
    );
  }, []);

  useEffect(() => {
    if (!autoCheckout || autoStarted.current || !isPaidPlan(selectedPlan)) return;
    autoStarted.current = true;
    void checkout(selectedPlan);
  }, [autoCheckout, checkout, selectedPlan]);

  return (
    <div>
      <div className="mb-5 rounded-lg border border-terminal-green/25 bg-terminal-green/10 p-4">
        <div className="text-xs font-bold uppercase tracking-[0.12em] text-terminal-green">Payment plans</div>
        <p className="mt-2 text-sm leading-6 text-terminal-muted">
          Choose Starter, Pro, or Institutional. Checkout opens on Stripe, and access activates only after the signed
          Stripe webhook confirms the subscription.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "glass-panel flex flex-col rounded-lg p-5",
              plan.highlighted && "border-terminal-green/50 shadow-glow"
            )}
          >
            <div className="mb-5">
              <h3 className="text-xl font-black text-terminal-text">{plan.name}</h3>
              <div className="mt-3 flex items-end gap-2">
                <span className="font-mono text-3xl font-black text-terminal-text">{plan.price}</span>
                <span className="pb-1 text-sm text-terminal-muted">{plan.cadence}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-terminal-muted">{plan.description}</p>
            </div>
            <ul className="mb-5 grid gap-2 text-sm text-terminal-muted">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-terminal-green" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mb-5 rounded-md border border-white/10 bg-black/20 p-3 text-xs leading-5 text-terminal-muted">
              {PAYMENTS_COMPLIANCE_COPY}
            </div>
            <button
              type="button"
              onClick={() => checkout(plan.id)}
              className={cn(
                "mt-auto inline-flex items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-black transition",
                plan.highlighted
                  ? "border-terminal-green/50 bg-terminal-green text-black"
                  : "border-white/15 bg-white/5 text-terminal-text hover:border-terminal-blue/40"
              )}
            >
              {loadingPlan === plan.id ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
      {status ? (
        <div className="mt-4 rounded-md border border-terminal-amber/30 bg-terminal-amber/10 p-4 text-sm text-terminal-amber">
          {status}
        </div>
      ) : null}
    </div>
  );
}
