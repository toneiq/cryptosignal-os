import { NextResponse } from "next/server";
import { z } from "zod";

import { defaultAlertPreferences } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireActiveSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";
import { createClient } from "@/lib/supabase/server";

const preferencesSchema = z.object({
  min_opportunity_score: z.number().int().min(0).max(100),
  min_undervaluation_score: z.number().int().min(0).max(100),
  max_risk_score: z.number().int().min(0).max(100),
  alert_email_enabled: z.boolean(),
  alert_sms_enabled: z.boolean(),
  alert_push_enabled: z.boolean()
});

export async function GET(request: Request) {
  const limited = rateLimit(`alerts:get:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ data: defaultAlertPreferences, mode: "mock" });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await requireActiveSubscription(user.id, "pro");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { data, error } = await supabase.from("alert_preferences").select("*").eq("user_id", user.id).single();

  if (error) {
    return NextResponse.json({ data: defaultAlertPreferences, warning: error.message });
  }

  return NextResponse.json({ data });
}

export async function PATCH(request: Request) {
  const limited = rateLimit(`alerts:patch:${requestIp(request)}`, 30, 60_000);
  if (limited) return limited;

  const parsed = preferencesSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ data: parsed.data, mode: "mock" });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await requireActiveSubscription(user.id, "pro");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { data, error } = await supabase
    .from("alert_preferences")
    .upsert({ ...parsed.data, user_id: user.id }, { onConflict: "user_id" })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}
