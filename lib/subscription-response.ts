import { NextResponse } from "next/server";

import { SubscriptionAccessError } from "@/lib/subscription";

export function subscriptionErrorResponse(error: unknown) {
  if (error instanceof SubscriptionAccessError) {
    const status = error.code === "unauthorized" ? 401 : 402;

    return NextResponse.json(
      {
        error: error.message,
        code: error.code,
        required_plan: error.requiredPlan,
        current_plan: error.entitlement?.plan ?? "free",
        current_status: error.entitlement?.status ?? "inactive"
      },
      { status }
    );
  }

  throw error;
}
