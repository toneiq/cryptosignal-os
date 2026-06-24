import { Badge } from "@/components/badge";
import { TerminalPanel } from "@/components/terminal-panel";

type Engine = {
  phase: string;
  name: string;
  layer: string;
  status: "existing" | "added";
  purpose: string;
};

export function EngineMatrix({ engines }: { engines: Engine[] }) {
  return (
    <TerminalPanel title="Institutional engine matrix">
      <div className="grid gap-3">
        {engines.map((engine) => (
          <div
            key={`${engine.phase}-${engine.name}`}
            className="grid gap-3 rounded-md border border-white/10 bg-black/20 p-3 md:grid-cols-[92px_1fr_150px]"
          >
            <div className="font-mono text-xs font-black uppercase tracking-[0.1em] text-terminal-muted">
              {engine.phase}
            </div>
            <div>
              <div className="font-bold text-terminal-text">{engine.name}</div>
              <p className="mt-1 text-sm leading-6 text-terminal-muted">{engine.purpose}</p>
            </div>
            <div className="flex flex-wrap items-start gap-2 md:justify-end">
              <Badge tone={engine.status === "existing" ? "blue" : "green"}>
                {engine.status === "existing" ? "Existing" : "Added"}
              </Badge>
              <Badge tone="muted">{engine.layer}</Badge>
            </div>
          </div>
        ))}
      </div>
    </TerminalPanel>
  );
}
