import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "green" | "blue" | "violet" | "amber" | "red" | "muted";
  className?: string;
};

const tones = {
  green: "border-terminal-green/30 bg-terminal-green/10 text-terminal-green",
  blue: "border-terminal-blue/30 bg-terminal-blue/10 text-terminal-blue",
  violet: "border-terminal-violet/30 bg-terminal-violet/10 text-terminal-violet",
  amber: "border-terminal-amber/30 bg-terminal-amber/10 text-terminal-amber",
  red: "border-terminal-red/30 bg-terminal-red/10 text-terminal-red",
  muted: "border-white/10 bg-white/5 text-terminal-muted"
};

export function Badge({ children, tone = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border px-2 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
