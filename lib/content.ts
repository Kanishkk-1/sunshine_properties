export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  location: string;
  flag: string;
  dealHighlight: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I bought a Kharadi office floor without flying down once. Sunshine ran the video tour at 8am Dubai time, handled the title check, and had it leased to a fintech within the month.",
    name: "Rohan Mehta",
    role: "IT Director",
    location: "Dubai, UAE",
    flag: "🇦🇪",
    dealHighlight: "Grade A+ office, now leased at 8.4% yield",
  },
  {
    quote:
      "As an NRI I was nervous about buying commercial in India. The document vault and RERA verification made it feel safe. The rent hits my NRO account every month like clockwork.",
    name: "Priya Nair",
    role: "Physician",
    location: "London, UK",
    flag: "🇬🇧",
    dealHighlight: "Viman Nagar retail, 9.8% gross yield",
  },
  {
    quote:
      "We needed a warehouse for our 3PL expansion. Sunshine understood commercial, not just square footage. Dock levellers, clear height, tenant covenants: they briefed us on all of it.",
    name: "Arjun & Kavita Rao",
    role: "Logistics founders",
    location: "Singapore",
    flag: "🇸🇬",
    dealHighlight: "40,000 sqft Grade A warehouse leased",
  },
  {
    quote:
      "The currency toggle and timezone callback are small things that made a big difference. It felt like they were built for people like me, living abroad, investing back home.",
    name: "Sameer Kapoor",
    role: "Investment banker",
    location: "New York, USA",
    flag: "🇺🇸",
    dealHighlight: "Kalyani Nagar office, outright purchase",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const TEAM: TeamMember[] = [
  {
    name: "Vikram Sunderrajan",
    role: "Founder & Principal",
    bio: "Two decades in Pune commercial real estate. Has advised on over 3 million sqft of office and retail transactions across the eastern corridor.",
    initials: "VS",
  },
  {
    name: "Aisha Merchant",
    role: "Head of NRI Desk",
    bio: "Specialises in remote transactions, FEMA/RBI compliance and repatriation. Your single point of contact from first tour to signed lease.",
    initials: "AM",
  },
  {
    name: "Nikhil Deshpande",
    role: "Leasing & Occupier Solutions",
    bio: "Places tenants and negotiates covenants. Relationships with the IT, BFSI and retail occupiers that anchor East Pune.",
    initials: "ND",
  },
  {
    name: "Fatima Shaikh",
    role: "Legal & Due Diligence",
    bio: "Empanelled advocate leading title verification, RERA checks and registration, so every asset is clean before you commit.",
    initials: "FS",
  },
];

export const CREDENTIALS = [
  { label: "Years in East Pune", value: "18" },
  { label: "Commercial buildings", value: "55+" },
  { label: "Focus", value: "Resi + Comm" },
  { label: "Based in", value: "Kalyani Nagar" },
];

export type { Insight } from "./content-types";
export { SEO_INSIGHTS as INSIGHTS } from "./insights-articles";
import { SEO_INSIGHTS } from "./insights-articles";

export function getInsight(slug: string) {
  return SEO_INSIGHTS.find((i) => i.slug === slug);
}
