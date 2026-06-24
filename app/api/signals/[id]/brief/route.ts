import { NextResponse } from "next/server";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { moneyFlowSignals, narrativeMomentum, newsEvents, signals, undervaluationSignals } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireCurrentUserSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const limited = rateLimit(`brief:${requestIp(request)}`, 120, 60_000);
  if (limited) return limited;

  try {
    await requireCurrentUserSubscription("pro");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { id } = await params;
  const signal = signals.find((item) => item.id === id);

  if (!signal) {
    return NextResponse.json({ error: "Signal not found" }, { status: 404 });
  }

  const flow = moneyFlowSignals.find((item) => item.asset_symbol === signal.asset_symbol);
  const news = newsEvents.find((item) => item.affected_assets.includes(signal.asset_symbol));
  const undervaluation = undervaluationSignals.find((item) => item.asset_symbol === signal.asset_symbol);
  const narrative = narrativeMomentum.find((item) =>
    [...item.top_assets, ...item.rising_assets, ...item.weakening_assets].includes(signal.asset_symbol)
  );

  return NextResponse.json({
    Asset: `${signal.asset_name} (${signal.asset_symbol})`,
    Signal: signal.signal_type,
    "Why it matters": signal.summary,
    "What changed": signal.ai_brief,
    "Money flow": flow?.explanation ?? "No active money-flow confirmation attached.",
    "Narrative momentum": narrative
      ? `${narrative.narrative_name} is ${narrative.state} with a Narrative Momentum Score of ${narrative.narrative_momentum_score}/100. ${narrative.ai_explanation}`
      : "No active narrative momentum confirmation attached.",
    "News catalyst": news?.ai_summary ?? "No high-urgency news catalyst attached.",
    "Undervaluation case": undervaluation?.explanation ?? "No potentially undervalued model confirmation attached.",
    Risk: `Risk score ${signal.risk_score}/100`,
    "Watch zone": signal.watch_zone,
    Invalidation: signal.invalidation_zone,
    "Time horizon": signal.time_horizon,
    Confidence: `${signal.confidence_score}/100`,
    "Plain-English summary": signal.ai_brief,
    source: signal.source,
    data_timestamp: signal.created_at,
    data_status: "Data may be delayed",
    disclaimer: GLOBAL_DISCLAIMER
  });
}
