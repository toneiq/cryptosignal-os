import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
};

const variants = {
  primary:
    "border-terminal-green/50 bg-terminal-green text-black shadow-glow hover:bg-[#75ffc1]",
  secondary:
    "border-white/15 bg-white/5 text-terminal-text hover:border-terminal-blue/40 hover:bg-terminal-blue/10",
  danger: "border-terminal-red/40 bg-terminal-red/10 text-terminal-red hover:bg-terminal-red/15"
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-bold transition",
        variants[variant],
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
