import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { adminEmails, hasSupabaseConfig } from "@/lib/env";
import { PROTECTED_ROUTES } from "@/lib/constants";
import { hasRequiredPlan, requiredPlanForPath } from "@/lib/subscription-plans";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request
  });

  if (!hasSupabaseConfig()) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options as Parameters<typeof response.cookies.set>[2])
          );
        }
      }
    }
  );

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isProtected = PROTECTED_ROUTES.some((route) => path === route || path.startsWith(`${route}/`));

  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (user && path.startsWith("/admin")) {
    const allowed = adminEmails();
    if (allowed.length && !allowed.includes(user.email?.toLowerCase() ?? "")) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  const requiredPlan = requiredPlanForPath(path);
  if (user && requiredPlan && path !== "/account") {
    const { data: profile } = await supabase
      .from("users")
      .select("subscription_plan,subscription_status")
      .eq("id", user.id)
      .maybeSingle();

    if (!hasRequiredPlan(profile?.subscription_plan, profile?.subscription_status, requiredPlan)) {
      const url = request.nextUrl.clone();
      url.pathname = "/pricing";
      url.searchParams.set("locked", path);
      url.searchParams.set("required", requiredPlan);
      return NextResponse.redirect(url);
    }
  }

  return response;
}
