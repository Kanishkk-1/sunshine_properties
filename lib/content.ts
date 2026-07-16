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
  { label: "MahaRERA Registered", value: "A52100012345" },
  { label: "Years in East Pune", value: "20+" },
  { label: "Sqft advised", value: "3M+" },
  { label: "NRI clients", value: "220+" },
];

export interface Insight {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMins: number;
  date: string;
  image: string;
  body: string[];
}

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const INSIGHTS: Insight[] = [
  {
    slug: "east-pune-office-yields-2026",
    title: "East Pune office yields in 2026: where the value is",
    excerpt:
      "Why Kharadi and Hadapsar continue to outperform, and what an NRI investor should look for in a Grade A office floor this year.",
    category: "Market Report",
    readMins: 6,
    date: "2026-06-18",
    image: img("1486406146926-c627a92ad1ab"),
    body: [
      "East Pune has quietly become one of India's most dependable commercial rental markets. Anchored by EON Free Zone, the World Trade Center and the Magarpatta / Amanora SEZ cluster, the corridor pairs deep occupier demand with a steady pipeline of Grade A supply.",
      "For 2026, gross office yields in the belt are averaging between 7.5% and 8.5%, with the strongest covenants concentrated in Kharadi. Warehousing on the Wagholi corridor is pushing higher still, on the back of e-commerce and 3PL expansion.",
      "For an NRI buyer, the checklist is simple but non-negotiable: verify the title and RERA status, understand the existing lease covenant (tenant grade, tenure, escalation and lock-in), and model the yield net of taxes and void periods, not just the headline rent.",
      "The takeaway: buy the covenant, not just the carpet. A Grade A floor pre-leased to a marquee occupier at a fair escalation is worth more than a cheaper, vacant one.",
    ],
  },
  {
    slug: "nri-guide-buying-commercial-india",
    title: "The NRI guide to buying commercial property in India",
    excerpt:
      "FEMA rules, repatriation, NRE/NRO accounts and remote registration, explained simply for buyers living abroad.",
    category: "NRI Playbook",
    readMins: 8,
    date: "2026-05-30",
    image: img("1554469384-e58fac16e23a"),
    body: [
      "Good news first: NRIs and OCIs can freely buy commercial and residential property in India. The only restriction is on agricultural land, plantation property and farmhouses, none of which apply to offices, retail or warehousing.",
      "Funds should flow through your NRE or NRO account, or via normal banking channels. Rental income is fully repatriable after applicable taxes; capital proceeds are repatriable within defined limits per financial year.",
      "The entire transaction can be handled remotely. A registered Power of Attorney lets a trusted representative sign and register on your behalf, while video KYC and digital signing cover the rest. You never need to board a flight.",
      "Tax note: rental income is taxable in India, with TDS applied, and you may be able to claim relief under the DTAA between India and your country of residence. Always take professional advice for your specific situation.",
    ],
  },
  {
    slug: "lease-vs-buy-commercial-pune",
    title: "Lease or buy? A framework for East Pune occupiers",
    excerpt:
      "When it makes sense to own your office outright versus lease, and how to think about it as a growing business.",
    category: "Occupier Insight",
    readMins: 5,
    date: "2026-05-08",
    image: img("1524758631624-e2822e304c36"),
    body: [
      "For a fast-scaling team, leasing keeps capital free and gives you the flexibility to expand or relocate. Managed and warm-shell offices let you move in within weeks, not months.",
      "Owning makes sense when you have a stable headcount, a long horizon and the desire for a branded, permanent address, or when you want the asset itself as an appreciating investment on your balance sheet.",
      "A useful rule of thumb: if your business will outgrow the space within three years, lease. If you expect to stay five years or more and value the asset, model an outright purchase against the total lease cost over the same period.",
      "Either way, the location logic is the same, proximity to talent, the airport and the metro, is what keeps both rents and resale values firm in East Pune.",
    ],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}
