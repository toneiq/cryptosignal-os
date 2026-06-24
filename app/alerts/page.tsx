import { AlertPreferencesForm } from "@/components/alert-preferences-form";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";

const triggers = [
  "opportunity_score above user threshold",
  "undervaluation_score above user threshold",
  "risk_score below user max",
  "deviation_score above threshold",
  "watchlist asset triggers",
  "extreme market risk detected"
];

export default function AlertsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Alerts"
        title="Fast research alerts without auto-trading"
        description="Email alerts are first-class. SMS, push, Telegram, and Discord are structured as later channels."
        badge="No auto-trading"
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <AlertPreferencesForm />
        <TerminalPanel title="Alert triggers">
          <div className="grid gap-2">
            {triggers.map((trigger) => (
              <div key={trigger} className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-terminal-text">
                {trigger}
              </div>
            ))}
          </div>
        </TerminalPanel>
      </div>
    </main>
  );
}
