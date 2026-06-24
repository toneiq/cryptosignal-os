import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { hasSupabaseConfig } from "@/lib/env";
import { scanNewsFeeds } from "@/lib/news";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request) {
  const limited = rateLimit(`news:get:${requestIp(request)}`, 30, 60_000);
  if (limited) return limited;

  if (hasSupabaseConfig()) {
    try {
      await requireCurrentUserSubscription("starter");
    } catch (error) {
      return subscriptionErrorResponse(error);
    }
  }

  const events = await scanNewsFeeds();

  return NextResponse.json({
    data: events,
    disclaimer: GLOBAL_DISCLAIMER
  });
}

export async function POST(request: Request) {
  const secret = request.headers.get("x-cron-secret");
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const events = await scanNewsFeeds();

  return NextResponse.json({
    scanned: events.length,
    data: events,
    disclaimer: GLOBAL_DISCLAIMER
  });
}
