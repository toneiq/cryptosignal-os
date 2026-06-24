import { Badge } from "@/components/badge";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { SignalCard } from "@/components/signal-card";
import { institutionalScores, signals } from "@/lib/mock-data";

const filters = ["all", "Deviation alert", "Undervaluation alert", "News catalyst", "Risk spike", "Breakout watch"];

export default async function SignalsPage({
  searchParams
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  const active = params?.type ?? "all";
  const visible = active === "all" ? signals : signals.filter((signal) => signal.signal_type === active);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Signal feed"
        title="Real-time-looking AI signal feed"
        description="Filtered research alerts with asset tags, confidence scores, risk beside opportunity, and AI brief access."
        badge="Research only"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <a
            key={filter}
            href={filter === "all" ? "/signals" : `/signals?type=${encodeURIComponent(filter)}`}
            className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-2 text-sm font-bold text-terminal-muted transition hover:border-terminal-green/30 hover:text-terminal-text"
          >
            {filter}
          </a>
        ))}
        <Badge tone="blue">{visible.length} signals</Badge>
      </div>

      {visible.length ? (
        <div className="grid gap-4">
          {visible.map((signal) => (
            <SignalCard
              key={signal.id}
              signal={signal}
              institutionalScore={institutionalScores.find((score) => score.signal_id === signal.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No signals match this filter"
          message="Adjust the feed filter or lower your alert thresholds to see more research signals."
        />
      )}
    </main>
  );
}
