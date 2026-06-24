import Link from "next/link";
import {
  Activity,
  Bell,
  BrainCircuit,
  CreditCard,
  Crosshair,
  DatabaseZap,
  Gauge,
  KeyRound,
  LayoutDashboard,
  Newspaper,
  Radar,
  Shield,
  Smartphone,
  Target,
  Timer,
  User,
  WalletCards
} from "lucide-react";

import { APP_NAME, POWERED_BY } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/scanner", label: "Scanner", icon: Radar },
  { href: "/setup", label: "Setup", icon: KeyRound },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ingestion", label: "Ingestion", icon: Activity },
  { href: "/command-center", label: "Command", icon: Crosshair },
  { href: "/cio", label: "CIO", icon: BrainCircuit },
  { href: "/institutional", label: "Institutional", icon: BrainCircuit },
  { href: "/narrative-radar", label: "Narratives", icon: Radar },
  { href: "/signals", label: "Signals", icon: Radar },
  { href: "/undervalued", label: "Undervalued", icon: Activity },
  { href: "/risk", label: "Risk", icon: Shield },
  { href: "/tradeability", label: "Tradeability", icon: Target },
  { href: "/timing", label: "Timing", icon: Timer },
  { href: "/performance", label: "Performance", icon: Gauge },
  { href: "/model-lab", label: "Model Lab", icon: Gauge },
  { href: "/ops-center", label: "Ops", icon: Shield },
  { href: "/delivery", label: "Delivery", icon: Smartphone },
  { href: "/access-control", label: "Access", icon: KeyRound },
  { href: "/data-quality", label: "Quality", icon: DatabaseZap },
  { href: "/moat-lab", label: "Moat", icon: BrainCircuit },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/watchlist", label: "Watchlist", icon: WalletCards },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/pricing", label: "Pricing", icon: CreditCard },
  { href: "/account", label: "Account", icon: User }
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020403]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="min-w-fit">
          <div className="font-mono text-sm font-black tracking-wide text-terminal-text">{APP_NAME}</div>
          <div className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-terminal-muted">
            powered by {POWERED_BY}
          </div>
        </Link>
        <nav className="hidden items-center gap-1 overflow-x-auto lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-terminal-muted transition hover:bg-white/5 hover:text-terminal-text"
              )}
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/login"
          className="rounded-md border border-terminal-green/40 px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-terminal-green transition hover:bg-terminal-green/10"
        >
          Sign in
        </Link>
      </div>
      <div className="scrollbar-thin flex gap-1 overflow-x-auto border-t border-white/5 px-4 py-2 lg:hidden">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex min-w-fit items-center gap-2 rounded-md px-3 py-2 text-xs font-bold text-terminal-muted"
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
