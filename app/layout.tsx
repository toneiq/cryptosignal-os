import type { Metadata } from "next";

import "@/app/globals.css";
import { Disclaimer } from "@/components/disclaimer";
import { Nav } from "@/components/nav";
import {
  APP_NAME,
  APP_TAGLINE,
  COPYRIGHT_LINE,
  GLOBAL_DISCLAIMER,
  PRODUCT_FULL_NAME,
  TRADEMARK_NOTICE
} from "@/lib/constants";

export const metadata: Metadata = {
  title: PRODUCT_FULL_NAME,
  description: `${APP_TAGLINE} ${GLOBAL_DISCLAIMER}`,
  applicationName: APP_NAME,
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="terminal-shell">
          <Nav />
          {children}
          <footer className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <Disclaimer />
            <div className="mt-4 flex flex-col gap-2 text-xs text-terminal-muted md:flex-row md:items-center md:justify-between">
              <span>
                {PRODUCT_FULL_NAME}
              </span>
              <span>Research, education, and decision-support only. No auto-trading.</span>
            </div>
            <div className="mt-3 grid gap-1 text-xs text-terminal-muted">
              <span>{COPYRIGHT_LINE}</span>
              <span>{TRADEMARK_NOTICE}</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
