import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import { featureEntitlements, subscriptionGateChecks } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { getUser } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const limited = rateLimit(`access-entitlements:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    const user = await getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    data: {
      entitlements: featureEntitlements,
      gate_checks: subscriptionGateChecks
    },
    summary: {
      enforced_entitlements: featureEntitlements.filter((item) => item.status === "enforced").length,
      mock_entitlements: featureEntitlements.filter((item) => item.status === "mock").length,
      server_verified_gates: subscriptionGateChecks.filter((check) => check.server_verified).length,
      client_trust_allowed: subscriptionGateChecks.filter((check) => check.client_trust_allowed).length
    },
    labels: {
      never_trust_client_subscription_status: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
