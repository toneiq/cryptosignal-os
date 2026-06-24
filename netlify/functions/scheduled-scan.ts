export default async function scheduledScan() {
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || process.env.URL || process.env.DEPLOY_PRIME_URL || "").replace(/\/$/, "");

  if (!appUrl) {
    return new Response(JSON.stringify({ error: "NEXT_PUBLIC_APP_URL or Netlify URL is required." }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }

  const response = await fetch(`${appUrl}/api/cron/scan`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(process.env.CRON_SECRET ? { "x-cron-secret": process.env.CRON_SECRET } : {})
    }
  });

  const body = await response.text();

  return new Response(body, {
    status: response.status,
    headers: { "content-type": response.headers.get("content-type") ?? "application/json" }
  });
}

export const config = {
  schedule: "*/15 * * * *"
};
