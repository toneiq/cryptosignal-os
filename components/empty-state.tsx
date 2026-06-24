import { SearchX } from "lucide-react";

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-white/[0.025] p-8 text-center">
      <SearchX className="mb-4 h-10 w-10 text-terminal-muted" aria-hidden="true" />
      <h3 className="text-lg font-black text-terminal-text">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-terminal-muted">{message}</p>
    </div>
  );
}
