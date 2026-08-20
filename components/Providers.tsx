"use client";

import { ReactNode } from "react";
import { CurrencyProvider } from "./CurrencyProvider";
import { ShortlistProvider } from "./ShortlistProvider";
import ConciergeChat from "./ConciergeChat";
import WhatsAppFloat from "./WhatsAppFloat";
import ShortlistBar from "./ShortlistBar";

/**
 * App-wide client providers + global floating UI (concierge chat, WhatsApp,
 * shortlist bar). Mounted once in the root layout so state persists across routes.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CurrencyProvider>
      <ShortlistProvider>
        {children}
        <ShortlistBar />
        <WhatsAppFloat />
        <ConciergeChat />
      </ShortlistProvider>
    </CurrencyProvider>
  );
}
