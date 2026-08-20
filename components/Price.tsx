"use client";

import { useCurrency } from "./CurrencyProvider";
import { formatMoney } from "@/lib/currency";
import { AnimatePresence, motion } from "framer-motion";

interface PriceProps {
  inr: number;
  className?: string;
  /** Show the "per month" style flip for EMI, etc. */
  suffix?: string;
}

/**
 * A price that re-renders (with a subtle flip) whenever the global currency
 * changes. Reads the base INR figure and converts on the fly.
 */
export default function Price({ inr, className = "", suffix }: PriceProps) {
  const { currency } = useCurrency();
  const text = formatMoney(inr, currency);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={currency + text}
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
      {suffix && <span className="ml-1 text-sm opacity-60">{suffix}</span>}
    </span>
  );
}
