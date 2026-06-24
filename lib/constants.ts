import { BILLING_PLANS } from "@/lib/subscription-plans";

export const APP_NAME = "CryptoSignal OS™";
export const POWERED_BY = "Alignyx™";
export const OWNER_NAME = "Globerian Financial Group LLC";
export const PRODUCT_FULL_NAME = `${APP_NAME} powered by ${POWERED_BY}`;
export const COPYRIGHT_LINE = `© 2026 ${OWNER_NAME}. All rights reserved.`;
export const TRADEMARK_NOTICE = `${APP_NAME} and ${POWERED_BY} are trademarks or claimed marks of ${OWNER_NAME}.`;
export const APP_TAGLINE = "24/7 AI crypto market intelligence.";
export const APP_SUBTAGLINE =
  "Detect money-flow shifts, undervalued assets, risk spikes, and high-probability setups before most retail investors notice.";

export const GLOBAL_DISCLAIMER =
  "CryptoSignal OS™ provides research and market intelligence only. Nothing on this site is financial advice.";

export const PAYMENTS_COMPLIANCE_COPY =
  `${PRODUCT_FULL_NAME} is a market intelligence and decision-support platform only. It does not provide financial advice, does not guarantee profits, and does not execute autonomous trades. All signals, simulations, rankings, and AI outputs are probabilistic and may be incorrect. Past performance does not guarantee future results. ${COPYRIGHT_LINE}`;

export const SIGNAL_DISCLAIMER =
  "Decision-support only. Data may be delayed. Nothing on this page is financial advice.";

export const FORBIDDEN_SIGNAL_COPY = [
  "buy now",
  "guaranteed profit",
  "will go up",
  "risk-free",
  "best investment"
];

export const PROTECTED_ROUTES = [
  "/dashboard",
  "/ingestion",
  "/command-center",
  "/cio",
  "/institutional",
  "/narrative-radar",
  "/tradeability",
  "/timing",
  "/performance",
  "/model-lab",
  "/ops-center",
  "/delivery",
  "/access-control",
  "/data-quality",
  "/moat-lab",
  "/signals",
  "/undervalued",
  "/risk",
  "/news",
  "/watchlist",
  "/alerts",
  "/account",
  "/admin"
];

export const PRICING_PLANS = BILLING_PLANS;
