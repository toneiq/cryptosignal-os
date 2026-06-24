import { FORBIDDEN_SIGNAL_COPY } from "@/lib/constants";

export function assertCompliantCopy(value: string) {
  const lower = value.toLowerCase();
  const forbidden = FORBIDDEN_SIGNAL_COPY.find((phrase) => lower.includes(phrase));

  if (forbidden) {
    throw new Error(`Signal copy contains prohibited phrase: ${forbidden}`);
  }
}

export function sanitizeNewsText(value: string) {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 4000);
}
