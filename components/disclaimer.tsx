import { ShieldAlert } from "lucide-react";

import { GLOBAL_DISCLAIMER, SIGNAL_DISCLAIMER } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Disclaimer({ signal = false, className }: { signal?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.035] p-4 text-sm text-terminal-muted",
        className
      )}
    >
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terminal-amber" aria-hidden="true" />
      <p>{signal ? SIGNAL_DISCLAIMER : GLOBAL_DISCLAIMER}</p>
    </div>
  );
}
