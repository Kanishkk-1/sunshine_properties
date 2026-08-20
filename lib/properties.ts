export type Deal = "lease" | "sale";
export type SpaceType =
  | "Office"
  | "Retail"
  | "Mall Unit"
  | "Coworking"
  | "Warehouse";

export interface Property {
  id: string;
  title: string;
  zone: string; // matches Zone.id
  zoneName: string;
  address: string;
  deal: Deal; // primary transaction type
  type: SpaceType;
  grade: "A+" | "A" | "B";
  priceInr: number; // capital / asset value (total)
  rentPerMonthInr: number; // total monthly rent
  rentPerSqftInr: number; // monthly rent per sqft
  pricePerSqftInr: number; // capital value per sqft
  areaSqft: number; // chargeable / built-up
  carpetSqft: number;
  floor: string; // e.g. "14 of 22"
  rentalYieldPct: number; // gross annual yield
  tagline: string;
  description: string;
  amenities: string[];
  images: string[];
  hero: string;
  availability: string; // "Ready to occupy" / "Q2 2027"
  fitOut: string; // "Warm shell" / "Bare shell" / "Fully fitted"
  capacity?: string; // "~140 workstations" / "90 seats"
  footfall?: string; // for retail / mall
  parking: string;
  featured?: boolean;
  neighborhood: {
    itPark: string;
    commuteAirportMin: number;
    anchors: string[]; // marquee occupiers / brands nearby
    connectivity: string[];
  };
}

// Curated commercial imagery (Unsplash, remote-friendly).
const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const PROPERTIES: Property[] = [
  {
    id: "vertex-one-kharadi",
    title: "Vertex One",
    zone: "kharadi",
    zoneName: "Kharadi",
    address: "Opposite EON Free Zone, WTC Avenue, Kharadi",
    deal: "lease",
    type: "Office",
    grade: "A+",
    priceInr: 114750000, // ~11.48 Cr asset value
    rentPerMonthInr: 807500,
    rentPerSqftInr: 95,
    pricePerSqftInr: 13500,
    areaSqft: 8500,
    carpetSqft: 6120,
    floor: "14 of 22",
    rentalYieldPct: 8.4,
    tagline: "A Grade A+ headquarters floor above EON",
    description:
      "A full, column-free floor with double-glazed curtain glass, 100% power backup and a private lift lobby. Vertex One is the address you hand out on a business card and watch faces change.",
    amenities: [
      "Column-free floor plate",
      "100% DG power backup",
      "Private lift lobby",
      "Double-glazed facade",
      "3-tier security",
      "EV-ready basement parking",
    ],
    images: [
      img("1486406146926-c627a92ad1ab"),
      img("1497366754035-f200968a6e72"),
      img("1497366811353-6870744d04b2"),
      img("1568992687947-868a62a9f521"),
    ],
    hero: img("1486406146926-c627a92ad1ab", 2000),
    availability: "Ready to occupy",
    fitOut: "Warm shell",
    capacity: "~140 workstations",
    parking: "1 / 250 sqft",
    featured: true,
    neighborhood: {
      itPark: "EON Free Zone & World Trade Center",
      commuteAirportMin: 18,
      anchors: ["Barclays", "Credit Suisse", "Allstate", "Vodafone"],
      connectivity: ["Pune-Ahmednagar Hwy", "Upcoming Metro", "Airport 18 min"],
    },
  },
  {
    id: "the-galleria-viman-nagar",
    title: "The Galleria",
    zone: "viman-nagar",
    zoneName: "Viman Nagar",
    address: "Main high-street, opposite Phoenix Marketcity, Viman Nagar",
    deal: "lease",
    type: "Retail",
    grade: "A",
    priceInr: 70400000, // ~7.04 Cr
    rentPerMonthInr: 576000,
    rentPerSqftInr: 180,
    pricePerSqftInr: 22000,
    areaSqft: 3200,
    carpetSqft: 2560,
    floor: "Ground + Mezzanine",
    rentalYieldPct: 9.8,
    tagline: "Flagship frontage on Pune's busiest high-street",
    description:
      "A double-height storefront with 40 ft of glass frontage on the Viman Nagar boulevard. Built for a flagship brand that wants to be seen by every car, every evening.",
    amenities: [
      "40 ft glass frontage",
      "Double-height display",
      "High footfall corridor",
      "Signage rights",
      "Dedicated customer parking",
      "24x7 access",
    ],
    images: [
      img("1441986300917-64674bd600d8"),
      img("1567958451986-2de427a4a0be"),
      img("1519567241046-7f570eee3ce6"),
      img("1554469384-e58fac16e23a"),
    ],
    hero: img("1441986300917-64674bd600d8", 2000),
    availability: "Ready to occupy",
    fitOut: "Bare shell",
    footfall: "12,000+ / day",
    parking: "Valet + 40 bays",
    featured: true,
    neighborhood: {
      itPark: "Weikfield IT Park",
      commuteAirportMin: 8,
      anchors: ["Phoenix Marketcity", "Starbucks", "Apple Premium", "Zara"],
      connectivity: ["Airport 8 min", "Nagar Road", "Metro feeder"],
    },
  },
  {
    id: "cyber-nucleus-hadapsar",
    title: "Cyber Nucleus",
    zone: "hadapsar",
    zoneName: "Hadapsar",
    address: "Magarpatta SEZ fringe, Hadapsar",
    deal: "lease",
    type: "Office",
    grade: "A",
    priceInr: 177000000, // 17.7 Cr
    rentPerMonthInr: 1170000,
    rentPerSqftInr: 78,
    pricePerSqftInr: 11800,
    areaSqft: 15000,
    carpetSqft: 11250,
    floor: "6 of 12",
    rentalYieldPct: 7.9,
    tagline: "A campus-scale IT / SEZ floor for scaling teams",
    description:
      "Fifteen thousand square feet of efficient, IT-ready floor plate inside a SEZ-benefit campus. Fibre-redundant, chiller-cooled and built for teams that plan to double.",
    amenities: [
      "SEZ tax benefits",
      "Fibre redundancy",
      "Central chiller HVAC",
      "Cafeteria & creche",
      "Shuttle connectivity",
      "24x7 IT operations",
    ],
    images: [
      img("1497366754035-f200968a6e72"),
      img("1522071820081-009f0129c71c"),
      img("1531973576160-7125cd663d86"),
      img("1497366216548-37526070297c"),
    ],
    hero: img("1497366754035-f200968a6e72", 2000),
    availability: "Q2 2027",
    fitOut: "Warm shell",
    capacity: "~260 workstations",
    parking: "1 / 300 sqft",
    neighborhood: {
      itPark: "Magarpatta & Amanora SEZ",
      commuteAirportMin: 22,
      anchors: ["Accenture", "Amdocs", "John Deere", "Mastercard"],
      connectivity: ["Hadapsar Metro", "Solapur Road", "Ring Road"],
    },
  },
  {
    id: "brasstone-house-kalyani-nagar",
    title: "Brasstone House",
    zone: "kalyani-nagar",
    zoneName: "Kalyani Nagar",
    address: "Riverside Avenue, Kalyani Nagar",
    deal: "sale",
    type: "Office",
    grade: "A",
    priceInr: 89000000, // 8.9 Cr outright
    rentPerMonthInr: 558000,
    rentPerSqftInr: 90,
    pricePerSqftInr: 14350,
    areaSqft: 6200,
    carpetSqft: 4650,
    floor: "Standalone G + 4",
    rentalYieldPct: 7.5,
    tagline: "Own a boutique office building outright",
    description:
      "A rare freehold, standalone office building on a tree-lined riverside avenue. Buy the whole address, lease it out, or make it your own headquarters. Freehold commercial like this seldom trades.",
    amenities: [
      "Freehold / outright sale",
      "Standalone identity",
      "Terrace garden",
      "Naming & branding rights",
      "Basement + surface parking",
      "Backup power",
    ],
    images: [
      img("1554469384-e58fac16e23a"),
      img("1503389152951-9f343605f61e"),
      img("1524758631624-e2822e304c36"),
      img("1568992687947-868a62a9f521"),
    ],
    hero: img("1554469384-e58fac16e23a", 2000),
    availability: "Ready to occupy",
    fitOut: "Fully fitted",
    capacity: "~110 workstations",
    parking: "38 bays",
    neighborhood: {
      itPark: "Commerzone Yerawada (10 min)",
      commuteAirportMin: 12,
      anchors: ["Koregaon Park", "Boat Club", "Fine-dine district"],
      connectivity: ["Airport 12 min", "Bund Garden Rd", "Metro 6 min"],
    },
  },
  {
    id: "aurum-logistics-wagholi",
    title: "Aurum Logistics Park",
    zone: "wagholi",
    zoneName: "Wagholi",
    address: "Bakori Road logistics corridor, Wagholi",
    deal: "lease",
    type: "Warehouse",
    grade: "A",
    priceInr: 168000000, // 16.8 Cr
    rentPerMonthInr: 1280000,
    rentPerSqftInr: 32,
    pricePerSqftInr: 4200,
    areaSqft: 40000,
    carpetSqft: 38000,
    floor: "Ground, 12 m clear height",
    rentalYieldPct: 9.1,
    tagline: "Grade A warehousing on the growth corridor",
    description:
      "Forty thousand square feet of column-optimised warehousing with 12 m clear height, dock levellers and heavy-vehicle movement. Built for 3PL, e-commerce and distribution at scale.",
    amenities: [
      "12 m clear height",
      "Dock levellers",
      "Heavy-vehicle yard",
      "Fire hydrant & sprinklers",
      "FM-2 grade flooring",
      "24x7 gated security",
    ],
    images: [
      img("1553413077-190dd305871c"),
      img("1586528116311-ad8dd3c8310d"),
      img("1494412574643-ff11b0a5c1c3"),
      img("1581091226825-a6a2a5aee158"),
    ],
    hero: img("1553413077-190dd305871c", 2000),
    availability: "Ready to occupy",
    fitOut: "Bare shell",
    capacity: "18 docks",
    parking: "Trailer + staff parking",
    neighborhood: {
      itPark: "Kharadi IT hub (15 min)",
      commuteAirportMin: 25,
      anchors: ["Amazon", "Flipkart", "Delhivery", "DHL"],
      connectivity: ["Nagar Road", "Ring Road", "Expressway access"],
    },
  },
  {
    id: "solaris-mall-anchor-mundhwa",
    title: "Solaris Mall | Anchor Unit",
    zone: "mundhwa",
    zoneName: "Mundhwa",
    address: "Riverside retail corridor, Mundhwa",
    deal: "lease",
    type: "Mall Unit",
    grade: "A+",
    priceInr: 104500000, // 10.45 Cr
    rentPerMonthInr: 825000,
    rentPerSqftInr: 150,
    pricePerSqftInr: 19000,
    areaSqft: 5500,
    carpetSqft: 4400,
    floor: "Level 1, atrium-facing",
    rentalYieldPct: 9.5,
    tagline: "Anchor visibility inside a marquee mall",
    description:
      "A prime, atrium-facing anchor unit inside Solaris Mall. Escalator drop-off, full-height glass and the weekend footfall of the entire riverside catchment.",
    amenities: [
      "Atrium-facing frontage",
      "Escalator drop-off",
      "Full-height glass",
      "Mall marketing support",
      "Central HVAC",
      "Ample multi-level parking",
    ],
    images: [
      img("1519567241046-7f570eee3ce6"),
      img("1567958451986-2de427a4a0be"),
      img("1441986300917-64674bd600d8"),
      img("1560179707-f14e90ef3623"),
    ],
    hero: img("1519567241046-7f570eee3ce6", 2000),
    availability: "Q4 2026",
    fitOut: "Warm shell",
    footfall: "35,000+ / weekend",
    parking: "Multi-level, 600 bays",
    neighborhood: {
      itPark: "Kharadi EON (10 min)",
      commuteAirportMin: 16,
      anchors: ["PVR", "Lifestyle", "Shoppers Stop", "H&M"],
      connectivity: ["Riverside Rd", "Kharadi bypass", "Metro 8 min"],
    },
  },
  {
    id: "highstreet-boulevard-viman-nagar",
    title: "Highstreet Boulevard",
    zone: "viman-nagar",
    zoneName: "Viman Nagar",
    address: "Boulevard shops, Viman Nagar",
    deal: "lease",
    type: "Retail",
    grade: "A",
    priceInr: 43200000, // 4.32 Cr
    rentPerMonthInr: 378000,
    rentPerSqftInr: 210,
    pricePerSqftInr: 24000,
    areaSqft: 1800,
    carpetSqft: 1440,
    floor: "Ground",
    rentalYieldPct: 10.5,
    tagline: "Boutique F&B / retail on the boulevard",
    description:
      "Compact, high-yield boulevard shops perfect for a cafe, patisserie or boutique. The lowest ticket, the highest footfall, the fastest to fit out and open.",
    amenities: [
      "Alfresco seating rights",
      "Grease trap ready",
      "High evening footfall",
      "Signage rights",
      "Power upgrade available",
      "Quick fit-out",
    ],
    images: [
      img("1567958451986-2de427a4a0be"),
      img("1550966871-3ed3cdb5ed0c"),
      img("1441986300917-64674bd600d8"),
      img("1554469384-e58fac16e23a"),
    ],
    hero: img("1567958451986-2de427a4a0be", 2000),
    availability: "Ready to occupy",
    fitOut: "Bare shell",
    footfall: "15,000+ / day",
    parking: "Street + valet",
    neighborhood: {
      itPark: "Weikfield IT Park",
      commuteAirportMin: 8,
      anchors: ["Cafe culture", "Symbiosis", "Phoenix", "Aga Khan Palace"],
      connectivity: ["Airport 8 min", "Nagar Road", "Metro feeder"],
    },
  },
  {
    id: "nexus-managed-suites-kalyani-nagar",
    title: "Nexus Managed Suites",
    zone: "kalyani-nagar",
    zoneName: "Kalyani Nagar",
    address: "Business avenue, Kalyani Nagar",
    deal: "lease",
    type: "Coworking",
    grade: "A",
    priceInr: 58000000, // 5.8 Cr
    rentPerMonthInr: 357000,
    rentPerSqftInr: 85,
    pricePerSqftInr: 13800,
    areaSqft: 4200,
    carpetSqft: 3360,
    floor: "3 of 7",
    rentalYieldPct: 7.4,
    tagline: "Plug-and-play managed office, move in tomorrow",
    description:
      "A fully-fitted, plug-and-play managed floor: cabins, meeting rooms, phone booths and a barista pantry, all done. Sign today, seat your team tomorrow.",
    amenities: [
      "Fully furnished",
      "Meeting rooms & booths",
      "Barista pantry",
      "High-speed leased line",
      "Reception & IT support",
      "Flexible lock-in",
    ],
    images: [
      img("1524758631624-e2822e304c36"),
      img("1522071820081-009f0129c71c"),
      img("1497366811353-6870744d04b2"),
      img("1531973576160-7125cd663d86"),
    ],
    hero: img("1524758631624-e2822e304c36", 2000),
    availability: "Ready to occupy",
    fitOut: "Fully fitted",
    capacity: "90 seats, plug & play",
    parking: "1 / 400 sqft",
    neighborhood: {
      itPark: "Commerzone Yerawada",
      commuteAirportMin: 12,
      anchors: ["Koregaon Park", "Startup cluster", "Boat Club"],
      connectivity: ["Airport 12 min", "Bund Garden Rd", "Metro 6 min"],
    },
  },
];

export const SPACE_TYPES: SpaceType[] = [
  "Office",
  "Retail",
  "Mall Unit",
  "Coworking",
  "Warehouse",
];

export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}

export function getPropertiesByZone(zoneId: string): Property[] {
  return PROPERTIES.filter((p) => p.zone === zoneId);
}
