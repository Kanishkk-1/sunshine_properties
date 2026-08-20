"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type { Currency } from "@/lib/currency";

interface CurrencyCtx {
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const Ctx = createContext<CurrencyCtx | null>(null);

const STORAGE_KEY = "sp-currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("INR");

  // Restore last choice + best-effort geo guess for NRIs.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Currency | null;
    if (saved) {
      setCurrencyState(saved);
      return;
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
      if (tz.includes("Dubai") || tz.includes("Abu")) setCurrencyState("AED");
      else if (tz.includes("London") || tz.includes("Europe/London"))
        setCurrencyState("GBP");
      else if (tz.startsWith("America/")) setCurrencyState("USD");
    } catch {
      /* noop */
    }
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    localStorage.setItem(STORAGE_KEY, c);
  };

  return (
    <Ctx.Provider value={{ currency, setCurrency }}>{children}</Ctx.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
