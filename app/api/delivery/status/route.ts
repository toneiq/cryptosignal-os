import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import { alertDeliveryChannels, alertDeliveryEvents, mobileAlertProfiles } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`delivery-status:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("institutional");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  return NextResponse.json({
    data: {
      channels: alertDeliveryChannels,
      events: alertDeliveryEvents,
      mobile_profiles: mobileAlertProfiles
    },
    summary: {
      live_channels: alertDeliveryChannels.filter((channel) => channel.status === "live").length,
      sent_events: alertDeliveryEvents.filter((event) => event.status === "sent").length,
      queued_events: alertDeliveryEvents.filter((event) => event.status === "queued").length,
      mobile_profiles: mobileAlertProfiles.length
    },
    labels: {
      no_auto_trading: true,
      decision_support_only: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
