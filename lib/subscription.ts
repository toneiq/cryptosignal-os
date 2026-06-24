import { createAdminClient, createClient, getUser } from "@/lib/supabase/server";
import {
  hasRequiredPlan,
  normalizeAppSubscriptionStatus,
  normalizeSubscriptionPlan,
  type AppSubscriptionStatus,
  type PaidSubscriptionPlan,
  type SubscriptionPlan
} from "@/lib/subscription-plans";

export type SubscriptionEntitlement = {
  userId: string;
  plan: SubscriptionPlan;
  status: AppSubscriptionStatus;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  source: "supabase_admin" | "supabase_user" | "mock";
};

type ProfileSubscriptionRow = {
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_status: string | null;
  subscription_plan: string | null;
  subscription_current_period_end: string | null;
  subscription_cancel_at_period_end: boolean | null;
};

export class SubscriptionAccessError extends Error {
  constructor(
    message: string,
    readonly code: "unauthorized" | "inactive" | "insufficient_plan" | "unconfigured",
    readonly requiredPlan: PaidSubscriptionPlan,
    readonly entitlement?: SubscriptionEntitlement
  ) {
    super(message);
  }
}

export function profileRowToEntitlement(userId: string, row: Partial<ProfileSubscriptionRow>, source: SubscriptionEntitlement["source"]) {
  return {
    userId,
    plan: normalizeSubscriptionPlan(row.subscription_plan),
    status: normalizeAppSubscriptionStatus(row.subscription_status),
    stripeCustomerId: row.stripe_customer_id ?? null,
    stripeSubscriptionId: row.stripe_subscription_id ?? null,
    currentPeriodEnd: row.subscription_current_period_end ?? null,
    cancelAtPeriodEnd: Boolean(row.subscription_cancel_at_period_end),
    source
  } satisfies SubscriptionEntitlement;
}

function mockEntitlement(userId = "mock-user"): SubscriptionEntitlement {
  return {
    userId,
    plan: "institutional",
    status: "active",
    stripeCustomerId: null,
    stripeSubscriptionId: null,
    currentPeriodEnd: null,
    cancelAtPeriodEnd: false,
    source: "mock"
  };
}

export async function getSubscriptionForUser(userId: string): Promise<SubscriptionEntitlement> {
  const admin = createAdminClient();

  if (admin) {
    const { data, error } = await admin
      .from("users")
      .select(
        "stripe_customer_id,stripe_subscription_id,subscription_status,subscription_plan,subscription_current_period_end,subscription_cancel_at_period_end"
      )
      .eq("id", userId)
      .maybeSingle<ProfileSubscriptionRow>();

    if (error || !data) {
      return profileRowToEntitlement(userId, {}, "supabase_admin");
    }

    return profileRowToEntitlement(userId, data, "supabase_admin");
  }

  const supabase = await createClient();
  if (!supabase) return mockEntitlement(userId);

  const { data, error } = await supabase
    .from("users")
    .select(
      "stripe_customer_id,stripe_subscription_id,subscription_status,subscription_plan,subscription_current_period_end,subscription_cancel_at_period_end"
    )
    .eq("id", userId)
    .maybeSingle<ProfileSubscriptionRow>();

  if (error || !data) return profileRowToEntitlement(userId, {}, "supabase_user");
  return profileRowToEntitlement(userId, data, "supabase_user");
}

export async function getCurrentUserEntitlement() {
  const user = await getUser();
  if (!user) return null;
  return getSubscriptionForUser(user.id);
}

export async function requireActiveSubscription(userId: string, minimumPlan: PaidSubscriptionPlan = "starter") {
  const entitlement = await getSubscriptionForUser(userId);

  if (!hasRequiredPlan(entitlement.plan, entitlement.status, minimumPlan)) {
    throw new SubscriptionAccessError(
      entitlement.status !== "active"
        ? "An active subscription is required for this feature."
        : `${minimumPlan} access or higher is required for this feature.`,
      entitlement.status !== "active" ? "inactive" : "insufficient_plan",
      minimumPlan,
      entitlement
    );
  }

  return entitlement;
}

export async function requireCurrentUserSubscription(minimumPlan: PaidSubscriptionPlan = "starter") {
  const user = await getUser();
  if (!user) {
    throw new SubscriptionAccessError("Sign in before using this feature.", "unauthorized", minimumPlan);
  }

  return requireActiveSubscription(user.id, minimumPlan);
}
