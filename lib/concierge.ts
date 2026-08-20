import { BUILDINGS, getBuildingsByZone } from "./buildings";
import { ZONES } from "./zones";
import { DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from "./contact";

export interface BotReply {
  text: string;
  links?: { label: string; href: string }[];
}

/**
 * Lightweight concierge over the live building inventory. Pushes visitors to
 * WhatsApp / contact for pricing and photos (shared personally).
 */
export function getConciergeReply(raw: string): BotReply {
  const q = raw.toLowerCase().trim();

  const mentionsZone = ZONES.find(
    (z) =>
      q.includes(z.name.toLowerCase()) ||
      (z.shortName && q.includes(z.shortName.toLowerCase())) ||
      (z.id === "dhole-patil" && (q.includes("dp road") || q.includes("boat club"))) ||
      (z.id === "camp-station" && (q.includes("camp") || q.includes("mangaldas") || q.includes("station"))) ||
      (z.id === "koregaon-park" && (q.includes("koregaon") || q.includes(" kp")))
  );

  const mentionsBuilding = BUILDINGS.find((b) =>
    q.includes(b.name.toLowerCase())
  );

  if (/^(hi|hello|hey|namaste|salaam|helo)\b/.test(q)) {
    return {
      text: "Namaste! I'm the Sunshine Properties concierge. Ask about a hub (Kharadi, Magarpatta, KP…) or a building name — for pricing and photos, we'll connect you on WhatsApp for clear insights.",
    };
  }

  if (mentionsBuilding) {
    const zone = ZONES.find((z) => z.id === mentionsBuilding.zoneId);
    return {
      text: `${mentionsBuilding.name} is on our working list in ${zone?.name ?? "East Pune"}. Availability, rent/sale terms and photos are shared personally — contact us for clear insights.`,
      links: [
        { label: "WhatsApp about this building", href: whatsappHref(
          `Hi Sanjay, I'm interested in *${mentionsBuilding.name}* (${zone?.name ?? ""}). Please share availability, pricing and photos.`
        )},
        { label: "Contact page", href: "/contact" },
      ],
    };
  }

  if (mentionsZone) {
    const list = getBuildingsByZone(mentionsZone.id);
    const sample = list
      .slice(0, 4)
      .map((b) => b.name)
      .join(", ");
    return {
      text: `${mentionsZone.name}: ${mentionsZone.vibe}. We cover ${list.length} building${list.length === 1 ? "" : "s"} here${sample ? ` — including ${sample}` : ""}${list.length > 4 ? " and more" : ""}. Tap WhatsApp for current availability and clear insights.`,
      links: [
        { label: `See ${mentionsZone.name} list`, href: "/#portfolio" },
        { label: "WhatsApp us", href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE) },
      ],
    };
  }

  if (
    q.includes("nri") ||
    q.includes("abroad") ||
    q.includes("dubai") ||
    q.includes("remote") ||
    q.includes("overseas")
  ) {
    return {
      text: "We regularly work with NRIs and remote buyers. Currency view, timezone-friendly calls, and WhatsApp updates. Tell us the hub or building — Sanjay will share clear insights.",
      links: [
        { label: "Invest from abroad", href: "/#nri" },
        { label: "Contact", href: "/contact" },
      ],
    };
  }

  if (
    q.includes("price") ||
    q.includes("rent") ||
    q.includes("yield") ||
    q.includes("rate") ||
    q.includes("cost") ||
    q.includes("budget")
  ) {
    return {
      text: "Pricing and yields change with availability — we don't publish stale figures online. Message us with the building or area you like and we'll share clear, current insights on WhatsApp.",
      links: [
        { label: "WhatsApp for pricing", href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE) },
        { label: "Browse buildings", href: "/#portfolio" },
      ],
    };
  }

  if (q.includes("photo") || q.includes("picture") || q.includes("image")) {
    return {
      text: "We share building photos and walkthroughs on request so you get the latest view of the space. Tell us which building — we'll send them on WhatsApp.",
      links: [{ label: "Request photos", href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE) }],
    };
  }

  if (q.includes("contact") || q.includes("call") || q.includes("visit") || q.includes("talk") || q.includes("office")) {
    return {
      text: "Our office is at Hermes Paras Society, Central Avenue Road, Kalyani Nagar, Pune. Call or WhatsApp Sanjay anytime.",
      links: [
        { label: "Contact & map", href: "/contact" },
        { label: "WhatsApp", href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE) },
      ],
    };
  }

  if (q.includes("sanjay") || q.includes("owner") || q.includes("who")) {
    return {
      text: "Sunshine Properties is led by Sanjay — 18 years in residential & commercial across East Pune. Happy to connect you directly.",
      links: [
        { label: "Meet Sanjay", href: "/#principal" },
        { label: "WhatsApp Sanjay", href: whatsappHref(DEFAULT_WHATSAPP_MESSAGE) },
      ],
    };
  }

  return {
    text: `We cover ${BUILDINGS.length}+ commercial buildings across Viman Nagar, Kalyani Nagar, Kharadi, Magarpatta, Koregaon Park, DP Road and Camp. Name a hub or building — or contact us for clear insights.`,
    links: [
      { label: "See all buildings", href: "/#portfolio" },
      { label: "Contact", href: "/contact" },
    ],
  };
}

export const CONCIERGE_SUGGESTIONS = [
  "Buildings in Kharadi?",
  "Magarpatta options",
  "I'm an NRI in Dubai",
  "How do I contact Sanjay?",
];
