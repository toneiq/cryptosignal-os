import { cn } from "@/lib/utils";

type TerminalPanelProps = {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function TerminalPanel({ title, action, children, className }: TerminalPanelProps) {
  return (
    <section className={cn("glass-panel rounded-lg", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          {title ? (
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-terminal-muted">
              {title}
            </h2>
          ) : null}
          {action}
        </div>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}
