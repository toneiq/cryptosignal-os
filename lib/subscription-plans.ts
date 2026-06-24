export const SUBSCRIPTION_PLANS = ["free", "starter", "pro", "institutional"] as const;
export type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];
export type PaidSubscriptionPlan = Exclude<SubscriptionPlan, "free">;

export const ACTIVE_BILLING_STATUSES = ["active", "trialing"] as const;
export const INACTIVE_BILLING_STATUSES = ["canceled", "unpaid", "incomplete_expired", "deleted"] as const;
export const PAST_DUE_BILLING_STATUS = "past_due";

export type AppSubscriptionStatus = "active" | "inactive" | "past_due";

export const PLAN_RANK: Record<SubscriptionPlan, number> = {
  free: 0,
  starter: 1,
  pro: 2,
  institutional: 3
};

export const BILLING_PLANS: Array<{
  id: PaidSubscriptionPlan;
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  priceEnv: "STRIPE_STARTER_PRICE_ID" | "STRIPE_PRO_PRICE_ID" | "STRIPE_INSTITUTIONAL_PRICE_ID";
  highlighted: boolean;
}> = [
  {
    id: "starter",
    name: "Starter",
    price: "$49",
    cadence: "per month",
    description: "Basic intelligence access for market scanning, watchlists, and limited AI research briefs.",
    features: ["Dashboard", "Basic Market Radar", "Watchlist", "Limited AI briefs"],
    cta: "Start Now",
    priceEnv: "STRIPE_STARTER_PRICE_ID",
    highlighted: false
  },
  {
    id: "pro",
    name: "Pro",
    price: "$149",
    cadence: "per month",
    description: "Full signal workflow for opportunity scoring, risk review, alerts, and AI Signal Briefs™.",
    features: ["Signal Feed™", "Opportunity Score™", "Risk Shield™", "Alerts", "AI Signal Briefs™"],
    cta: "Start Now",
    priceEnv: "STRIPE_PRO_PRICE_ID",
    highlighted: true
  },
  {
    id: "institutional",
    name: "Institutional",
    price: "$499",
    cadence: "per month",
    description: "Complete terminal access with institutional research layers, scenario labs, and reports.",
    features: [
      "Full terminal",
      "Scenario Lab™",
      "Monte Carlo Lab™",
      "Institutional Intelligence Layer™",
      "Portfolio Exposure Engine™",
      "Admin-grade reports"
    ],
    cta: "Start Now",
    priceEnv: "STRIPE_INSTITUTIONAL_PRICE_ID",
    highlighted: false
  }
];

export const ROUTE_PLAN_REQUIREMENTS: Array<{ prefix: string; plan: PaidSubscriptionPlan }> = [
  { prefix: "/dashboard", plan: "starter" },
  { prefix: "/watchlist", plan: "starter" },
  { prefix: "/news", plan: "starter" },
  { prefix: "/signals", plan: "pro" },
  { prefix: "/undervalued", plan: "pro" },
  { prefix: "/risk", plan: "pro" },
  { prefix: "/alerts", plan: "pro" },
  { prefix: "/narrative-radar", plan: "pro" },
  { prefix: "/tradeability", plan: "pro" },
  { prefix: "/timing", plan: "pro" },
  { prefix: "/performance", plan: "pro" },
  { prefix: "/ingestion", plan: "institutional" },
  { prefix: "/command-center", plan: "institutional" },
  { prefix: "/cio", plan: "institutional" },
  { prefix: "/institutional", plan: "institutional" },
  { prefix: "/model-lab", plan: "institutional" },
  { prefix: "/ops-center", plan: "institutional" },
  { prefix: "/delivery", plan: "institutional" },
  { prefix: "/access-control", plan: "institutional" },
  { prefix: "/data-quality", plan: "institutional" },
  { prefix: "/moat-lab", plan: "institutional" },
  { prefix: "/admin", plan: "institutional" }
];

export function normalizeSubscriptionPlan(plan?: string | null): SubscriptionPlan {
  if (plan === "starter" || plan === "pro" || plan === "institutional") return plan;
  return "free";
}

export function normalizeAppSubscriptionStatus(status?: string | null): AppSubscriptionStatus {
  if (status === "active" || status === "trialing") return "active";
  if (status === "past_due") return "past_due";
  return "inactive";
}

export function subscriptionStatusFromStripeStatus(status?: string | null): AppSubscriptionStatus {
  if (!status) return "inactive";
  if ((ACTIVE_BILLING_STATUSES as readonly string[]).includes(status)) return "active";
  if (status === PAST_DUE_BILLING_STATUS) return "past_due";
  if ((INACTIVE_BILLING_STATUSES as readonly string[]).includes(status)) return "inactive";
  return "inactive";
}

export function hasRequiredPlan(
  plan: string | null | undefined,
  status: string | null | undefined,
  minimumPlan: PaidSubscriptionPlan
) {
  return normalizeAppSubscriptionStatus(status) === "active" && PLAN_RANK[normalizeSubscriptionPlan(plan)] >= PLAN_RANK[minimumPlan];
}

export function requiredPlanForPath(pathname: string) {
  return ROUTE_PLAN_REQUIREMENTS.find(({ prefix }) => pathname === prefix || pathname.startsWith(`${prefix}/`))?.plan ?? null;
}
