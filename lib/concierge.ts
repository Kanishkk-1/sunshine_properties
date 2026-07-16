import { PROPERTIES, SPACE_TYPES } from "./properties";
import { ZONES } from "./zones";
import { formatMoney } from "./currency";

export interface BotReply {
  text: string;
  links?: { label: string; href: string }[];
}

const inr = (n: number) => formatMoney(n, "INR");

/**
 * A lightweight, deterministic concierge "brain" that answers common questions
 * from the live property + zone data. It is intentionally dependency-free so it
 * runs instantly, 24/7, with no API key. To upgrade to a true LLM concierge,
 * forward the message (and this data as context) to your model of choice and
 * return the completion here instead.
 */
export function getConciergeReply(raw: string): BotReply {
  const q = raw.toLowerCase().trim();

  const mentionsZone = ZONES.find((z) => q.includes(z.name.toLowerCase()));
  const mentionsType = SPACE_TYPES.find((t) => q.includes(t.toLowerCase()));

  // Greeting
  if (/^(hi|hello|hey|namaste|salaam|helo)\b/.test(q)) {
    return {
      text: "Namaste! I'm the Sunshine concierge. Ask me about yields, rents, a specific hub like Kharadi, or the best options for an NRI investor.",
    };
  }

  // Yield questions
  if (q.includes("yield") || q.includes("return") || q.includes("roi")) {
    if (mentionsZone) {
      const zoneProps = PROPERTIES.filter((p) => p.zone === mentionsZone.id);
      const avg =
        zoneProps.reduce((s, p) => s + p.rentalYieldPct, 0) / zoneProps.length;
      return {
        text: `In ${mentionsZone.name}, gross yields average about ${avg.toFixed(
          1
        )}% p.a. across ${zoneProps.length} space${
          zoneProps.length > 1 ? "s" : ""
        }. ${mentionsZone.vibe}.`,
        links: [{ label: `See ${mentionsZone.name} spaces`, href: "/#portfolio" }],
      };
    }
    const top = [...PROPERTIES].sort((a, b) => b.rentalYieldPct - a.rentalYieldPct)[0];
    return {
      text: `Our commercial yields run roughly 7-10.5% p.a. The highest right now is ${top.title} in ${top.zoneName} at ${top.rentalYieldPct}%. Every listing has a live ROI calculator.`,
      links: [{ label: `View ${top.title}`, href: `/spaces/${top.id}` }],
    };
  }

  // Price / rent / budget questions
  if (
    q.includes("cheap") ||
    q.includes("lowest") ||
    q.includes("budget") ||
    q.includes("affordable") ||
    q.includes("starting")
  ) {
    const cheapest = [...PROPERTIES].sort((a, b) => a.priceInr - b.priceInr)[0];
    return {
      text: `The most accessible ticket is ${cheapest.title} in ${cheapest.zoneName}: ${inr(
        cheapest.rentPerMonthInr
      )}/mo rent (asset value ${inr(cheapest.priceInr)}), at a ${cheapest.rentalYieldPct}% yield.`,
      links: [{ label: `View ${cheapest.title}`, href: `/spaces/${cheapest.id}` }],
    };
  }

  // Type-specific
  if (mentionsType) {
    const list = PROPERTIES.filter((p) => p.type === mentionsType);
    if (list.length) {
      return {
        text: `We have ${list.length} ${mentionsType.toLowerCase()} option${
          list.length > 1 ? "s" : ""
        }: ${list
          .map((p) => `${p.title} (${p.zoneName}, ${p.rentalYieldPct}%)`)
          .join("; ")}.`,
        links: [{ label: "Filter the portfolio", href: "/#portfolio" }],
      };
    }
  }

  // Zone overview
  if (mentionsZone) {
    return {
      text: `${mentionsZone.name}: ${mentionsZone.vibe}. Typical rent around ${inr(
        mentionsZone.avgRentInr
      )}/mo and ~${mentionsZone.avgYieldPct}% gross yield.`,
      links: [{ label: `Explore ${mentionsZone.name}`, href: "/#map" }],
    };
  }

  // NRI questions
  if (
    q.includes("nri") ||
    q.includes("abroad") ||
    q.includes("dubai") ||
    q.includes("remote") ||
    q.includes("foreign") ||
    q.includes("overseas")
  ) {
    return {
      text: "Absolutely, most of our buyers are NRIs. We handle everything remotely: video walkthroughs at your timezone, independent title & lease due diligence, and registration via Power of Attorney. Prices show in ₹/$/£/AED.",
      links: [{ label: "How investing from abroad works", href: "/#nri" }],
    };
  }

  // Lease vs buy
  if (q.includes("lease") || q.includes("rent")) {
    const leases = PROPERTIES.filter((p) => p.deal === "lease");
    return {
      text: `We have ${leases.length} spaces available for lease across offices, retail, mall units, coworking and warehousing. Want me to point you to a hub?`,
      links: [{ label: "Browse for-lease spaces", href: "/#portfolio" }],
    };
  }
  if (q.includes("buy") || q.includes("sale") || q.includes("own") || q.includes("purchase")) {
    const sales = PROPERTIES.filter((p) => p.deal === "sale");
    return {
      text: sales.length
        ? `For outright purchase, look at ${sales
            .map((p) => `${p.title} (${p.zoneName}, ${inr(p.priceInr)})`)
            .join("; ")}.`
        : "Most stock is for lease, but several assets are available for outright purchase, ask and I'll share the current list.",
      links: [{ label: "View the portfolio", href: "/#portfolio" }],
    };
  }

  // Contact
  if (q.includes("contact") || q.includes("call") || q.includes("visit") || q.includes("talk")) {
    return {
      text: "Happy to connect you. Tap below to request a timezone-friendly callback, or WhatsApp us directly.",
      links: [
        { label: "Request a callback", href: "/#nri" },
        { label: "WhatsApp", href: "https://wa.me/912012345678" },
      ],
    };
  }

  // Fallback
  return {
    text: "I can help with yields, rents, specific hubs (Kharadi, Viman Nagar, Hadapsar…), space types (office, retail, warehouse) or investing as an NRI. What would you like to know?",
    links: [{ label: "See all spaces", href: "/#portfolio" }],
  };
}

export const CONCIERGE_SUGGESTIONS = [
  "What's the yield on Kharadi offices?",
  "Cheapest option?",
  "I'm an NRI in Dubai",
  "Show me warehouses",
];
