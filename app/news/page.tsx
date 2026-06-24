import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { newsEvents } from "@/lib/mock-data";
import { shortDate } from "@/lib/utils";

export default function NewsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="News intelligence"
        title="RSS, catalyst, and market-impact classification"
        description="Ingests crypto RSS feeds, exchange announcements, ETF news, regulation, exploits, unlocks, project blogs, and classifies possible market impact."
        badge="OpenAI-ready"
      />
      <div className="grid gap-4">
        {newsEvents.map((event) => (
          <TerminalPanel key={event.id} title={event.source}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <Badge tone={event.sentiment === "bullish" ? "green" : event.sentiment === "bearish" ? "red" : "blue"}>
                    {event.sentiment}
                  </Badge>
                  <Badge tone={event.urgency === "high" ? "red" : "amber"}>{event.urgency} urgency</Badge>
                  <Badge tone="violet">{event.catalyst_type}</Badge>
                </div>
                <h2 className="text-xl font-black text-terminal-text">{event.headline}</h2>
                <p className="mt-3 text-sm leading-6 text-terminal-muted">{event.ai_summary}</p>
              </div>
              <div className="min-w-[180px] rounded-md border border-white/10 bg-black/20 p-3">
                <div className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-terminal-muted">Affected assets</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {event.affected_assets.map((asset) => (
                    <Badge key={asset} tone="blue">
                      {asset}
                    </Badge>
                  ))}
                </div>
                <div className="mt-3 text-xs text-terminal-muted">{shortDate(event.created_at)}</div>
              </div>
            </div>
          </TerminalPanel>
        ))}
      </div>
    </main>
  );
}
