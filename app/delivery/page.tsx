import { Bell, Mail, Smartphone, Zap } from "lucide-react";

import { Badge } from "@/components/badge";
import { Disclaimer } from "@/components/disclaimer";
import { PageHeader } from "@/components/page-header";
import { TerminalPanel } from "@/components/terminal-panel";
import { alertDeliveryChannels, alertDeliveryEvents, mobileAlertProfiles } from "@/lib/mock-data";

export default function DeliveryPage() {
  const liveChannels = alertDeliveryChannels.filter((channel) => channel.status === "live").length;
  const sentEvents = alertDeliveryEvents.filter((event) => event.status === "sent").length;
  const avgLatency = Math.round(
    alertDeliveryEvents
      .filter((event) => event.delivery_latency_seconds > 0)
      .reduce((total, event, _, rows) => total + event.delivery_latency_seconds / rows.length, 0)
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Phase 25"
        title="Real Alert Delivery"
        description="Email-first alert delivery, mobile escalation profiles, channel readiness, delivery latency, and suppression rules for decision-support notifications."
        badge="Alert operations"
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Metric icon={Mail} label="Live Channels" value={`${liveChannels}/${alertDeliveryChannels.length}`} detail="email is production path" />
        <Metric icon={Bell} label="Sent Events" value={`${sentEvents}/${alertDeliveryEvents.length}`} detail="latest alert sample" />
        <Metric icon={Zap} label="Avg Latency" value={`${avgLatency}s`} detail="sent delivery events" />
        <Metric icon={Smartphone} label="Mobile Profiles" value={String(mobileAlertProfiles.length)} detail="priority routing rules" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <TerminalPanel title="Delivery Channels">
          <div className="grid gap-3">
            {alertDeliveryChannels.map((channel) => (
              <div key={channel.id} className="rounded-md border border-white/10 bg-black/20 p-3">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge tone={statusTone(channel.status)}>{channel.status}</Badge>
                  <Badge tone="blue">{channel.channel}</Badge>
                  <Badge tone="muted">{channel.provider}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-3">
                  <Mini label="SLA" value={`${channel.delivery_sla_seconds}s`} />
                  <Mini label="Success" value={`${channel.success_rate.toFixed(1)}%`} />
                  <Mini label="Tested" value="current" />
                </div>
                <p className="mt-3 text-sm leading-6 text-terminal-muted">{channel.notes}</p>
              </div>
            ))}
          </div>
        </TerminalPanel>

        <TerminalPanel title="Alert Event Tape">
          <div className="scrollbar-thin overflow-x-auto">
            <table className="terminal-table">
              <thead>
                <tr>
                  <th>Segment</th>
                  <th>Asset</th>
                  <th>Trigger</th>
                  <th>Channel</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Latency</th>
                </tr>
              </thead>
              <tbody>
                {alertDeliveryEvents.map((event) => (
                  <tr key={event.id}>
                    <td className="font-bold text-terminal-text">{event.user_segment}</td>
                    <td>{event.asset_symbol}</td>
                    <td>{event.trigger_type}</td>
                    <td>{event.channel}</td>
                    <td>
                      <Badge tone={event.priority === "extreme" ? "red" : event.priority === "high" ? "amber" : "blue"}>
                        {event.priority}
                      </Badge>
                    </td>
                    <td>
                      <Badge tone={event.status === "sent" ? "green" : event.status === "failed" ? "red" : "amber"}>
                        {event.status}
                      </Badge>
                    </td>
                    <td>{event.delivery_latency_seconds ? `${event.delivery_latency_seconds}s` : "n/a"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TerminalPanel>
      </div>

      <TerminalPanel title="Mobile-First Alert Profiles" className="mt-6">
        <div className="grid gap-3 md:grid-cols-2">
          {mobileAlertProfiles.map((profile) => (
            <div key={profile.id} className="rounded-md border border-white/10 bg-black/20 p-3">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge tone="green">{profile.profile_name}</Badge>
                <Badge tone="muted">{profile.priority_filter}</Badge>
                <Badge tone={profile.watchlist_first ? "blue" : "muted"}>watchlist first</Badge>
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <Mini label="Quiet Hours" value={profile.quiet_hours} />
                <Mini label="Digest" value={profile.digest_enabled ? "on" : "off"} />
                <Mini label="Escalation" value={profile.escalation_path.join(" > ")} />
              </div>
            </div>
          ))}
        </div>
      </TerminalPanel>

      <div className="mt-6 rounded-md border border-terminal-amber/20 bg-terminal-amber/10 p-4 text-sm leading-6 text-terminal-amber">
        Alerts are research notifications only. They do not place orders, execute trades, or remove the need for independent review.
      </div>

      <Disclaimer className="mt-6" />
    </main>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  detail
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="glass-panel rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.1em] text-terminal-muted">{label}</span>
        <Icon className="h-5 w-5 text-terminal-green" aria-hidden />
      </div>
      <div className="font-mono text-2xl font-black text-terminal-text">{value}</div>
      <div className="mt-2 text-sm leading-5 text-terminal-muted">{detail}</div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-white/10 bg-white/[0.03] p-2">
      <div className="text-[0.62rem] font-bold uppercase tracking-[0.08em] text-terminal-muted">{label}</div>
      <div className="mt-1 font-mono text-sm font-black text-terminal-text">{value}</div>
    </div>
  );
}

function statusTone(status: string): "green" | "blue" | "violet" | "amber" | "red" | "muted" {
  if (status === "live") return "green";
  if (status === "queued") return "amber";
  if (status === "planned") return "blue";
  if (status === "disabled") return "red";
  return "muted";
}
