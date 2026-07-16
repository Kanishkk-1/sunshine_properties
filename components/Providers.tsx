"use client";

import { ReactNode } from "react";
import { CurrencyProvider } from "./CurrencyProvider";
import { ShortlistProvider } from "./ShortlistProvider";
import ConciergeChat from "./ConciergeChat";
import ShortlistBar from "./ShortlistBar";

/**
 * App-wide client providers + global floating UI (concierge chat, shortlist
 * bar). Mounted once in the root layout so state persists across routes.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CurrencyProvider>
      <ShortlistProvider>
        {children}
        <ShortlistBar />
        <ConciergeChat />
      </ShortlistProvider>
    </CurrencyProvider>
  );
}
