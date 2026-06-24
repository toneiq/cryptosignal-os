import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

export function scoreTone(score: number, inverse = false) {
  const value = inverse ? 100 - score : score;
  if (value >= 75) return "text-terminal-green";
  if (value >= 55) return "text-terminal-amber";
  return "text-terminal-red";
}

export function riskTone(levelOrScore: string | number) {
  const value =
    typeof levelOrScore === "number"
      ? levelOrScore >= 80
        ? "extreme"
        : levelOrScore >= 65
          ? "high"
          : levelOrScore >= 40
            ? "medium"
            : "low"
      : levelOrScore;

  if (value === "low") return "border-terminal-green/30 bg-terminal-green/10 text-terminal-green";
  if (value === "medium") return "border-terminal-amber/30 bg-terminal-amber/10 text-terminal-amber";
  return "border-terminal-red/30 bg-terminal-red/10 text-terminal-red";
}
