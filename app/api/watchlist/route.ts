import { NextResponse } from "next/server";
import { z } from "zod";

import { GLOBAL_DISCLAIMER } from "@/lib/constants";
import { watchlistAssets } from "@/lib/mock-data";
import { rateLimit, requestIp } from "@/lib/rate-limit";
import { requireActiveSubscription } from "@/lib/subscription";
import { subscriptionErrorResponse } from "@/lib/subscription-response";
import { createClient } from "@/lib/supabase/server";

const watchlistSchema = z.object({
  asset_symbol: z.string().min(1).max(16).transform((value) => value.toUpperCase()),
  asset_name: z.string().min(1).max(80)
});

export async function GET(request: Request) {
  const limited = rateLimit(`watchlist:get:${requestIp(request)}`, 60, 60_000);
  if (limited) return limited;

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ data: watchlistAssets, mode: "mock", disclaimer: GLOBAL_DISCLAIMER });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await requireActiveSubscription(user.id, "starter");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { data, error } = await supabase
    .from("watchlists")
    .select("id, asset_symbol, asset_name, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data, disclaimer: GLOBAL_DISCLAIMER });
}

export async function POST(request: Request) {
  const limited = rateLimit(`watchlist:post:${requestIp(request)}`, 30, 60_000);
  if (limited) return limited;

  const parsed = watchlistSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ data: { id: crypto.randomUUID(), ...parsed.data }, mode: "mock" });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await requireActiveSubscription(user.id, "starter");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { data, error } = await supabase
    .from("watchlists")
    .insert({ ...parsed.data, user_id: user.id })
    .select("id, asset_symbol, asset_name, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: Request) {
  const limited = rateLimit(`watchlist:delete:${requestIp(request)}`, 30, 60_000);
  if (limited) return limited;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, mode: "mock" });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await requireActiveSubscription(user.id, "starter");
  } catch (error) {
    return subscriptionErrorResponse(error);
  }

  const { error } = await supabase.from("watchlists").delete().eq("id", id).eq("user_id", user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
