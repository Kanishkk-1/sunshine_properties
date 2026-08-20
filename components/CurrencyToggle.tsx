"use client";

import { motion } from "framer-motion";
import { useCurrency } from "./CurrencyProvider";
import { CURRENCY_META, type Currency } from "@/lib/currency";

const ORDER: Currency[] = ["INR", "USD", "GBP", "AED"];

interface Props {
  compact?: boolean;
}

/**
 * Live currency toggle. Prices across the site flip instantly because every
 * price reads from the CurrencyProvider context.
 */
export default function CurrencyToggle({ compact = false }: Props) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      className={`relative flex items-center gap-1 rounded-full border border-gold-400/20 bg-charcoal-800/60 p-1 ${
        compact ? "" : "shadow-lg"
      }`}
      role="tablist"
      aria-label="Display currency"
    >
      {ORDER.map((c) => {
        const active = c === currency;
        return (
          <button
            key={c}
            role="tab"
            aria-selected={active}
            onClick={() => setCurrency(c)}
            data-cursor="link"
            className={`relative z-10 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              active ? "text-charcoal-950" : "text-ivory/60 hover:text-ivory"
            }`}
          >
            <span aria-hidden>{CURRENCY_META[c].flag}</span>
            <span>{CURRENCY_META[c].label}</span>
            {active && (
              <motion.span
                layoutId="currency-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gold-sheen"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
