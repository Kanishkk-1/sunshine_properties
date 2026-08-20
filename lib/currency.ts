export type Currency = "INR" | "USD" | "GBP" | "AED";

export const CURRENCY_META: Record<
  Currency,
  { symbol: string; label: string; flag: string; rateFromInr: number }
> = {
  // Indicative conversion rates from 1 INR. Purely illustrative for the sample.
  INR: { symbol: "₹", label: "INR", flag: "🇮🇳", rateFromInr: 1 },
  USD: { symbol: "$", label: "USD", flag: "🇺🇸", rateFromInr: 0.012 },
  GBP: { symbol: "£", label: "GBP", flag: "🇬🇧", rateFromInr: 0.0094 },
  AED: { symbol: "د.إ", label: "AED", flag: "🇦🇪", rateFromInr: 0.044 },
};

/**
 * Format an INR base amount into the target currency with compact,
 * human-friendly notation (Cr / L for INR, M / K for others).
 */
export function formatMoney(inrAmount: number, currency: Currency): string {
  const { symbol, rateFromInr } = CURRENCY_META[currency];
  const value = inrAmount * rateFromInr;

  if (currency === "INR") {
    if (inrAmount >= 1_00_00_000) {
      return `${symbol}${(inrAmount / 1_00_00_000).toFixed(2)} Cr`;
    }
    if (inrAmount >= 1_00_000) {
      return `${symbol}${(inrAmount / 1_00_000).toFixed(2)} L`;
    }
    return `${symbol}${Math.round(inrAmount).toLocaleString("en-IN")}`;
  }

  if (value >= 1_000_000) {
    return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${symbol}${(value / 1_000).toFixed(0)}K`;
  }
  return `${symbol}${Math.round(value).toLocaleString("en-US")}`;
}
