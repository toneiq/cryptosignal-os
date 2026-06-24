import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { getProductionSetupStatus } from "@/lib/production-setup";
import { rateLimit, requestIp } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const limited = rateLimit(`setup-status:${requestIp(request)}`, 30, 60_000);
  if (limited) return limited;

  const status = await getProductionSetupStatus();

  return NextResponse.json({
    data: status,
    disclaimer: GLOBAL_DISCLAIMER
  });
}
