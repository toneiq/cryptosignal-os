import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { getDefiLlamaMoneyFlowSnapshot } from "@/lib/defillama";
import { rateLimit, requestIp } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const limited = rateLimit(`money-flow-live:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  const snapshot = await getDefiLlamaMoneyFlowSnapshot();

  return NextResponse.json({
    data: snapshot,
    labels: {
      data_may_be_delayed: true,
      decision_support_only: true,
      no_auto_trading: true
    },
    disclaimer: GLOBAL_DISCLAIMER
  });
}
