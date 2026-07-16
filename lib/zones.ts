export interface Zone {
  id: string;
  name: string;
  /** SVG polygon points within a 1000 x 640 viewBox */
  points: string;
  /** Label anchor within the same viewBox */
  labelX: number;
  labelY: number;
  count: number;
  avgRentInr: number; // representative monthly rent
  avgYieldPct: number; // typical gross yield
  vibe: string;
  peekPropertyId: string;
}

/**
 * Stylised abstraction of East Pune's commercial belt, an editorial map of the
 * business hubs rather than a survey drawing. Zones tile across a 1000 x 640
 * canvas so hover / flyTo feels spatial.
 */
export const ZONES: Zone[] = [
  {
    id: "viman-nagar",
    name: "Viman Nagar",
    points: "150,70 340,60 360,190 190,220 130,150",
    labelX: 250,
    labelY: 140,
    count: 2,
    avgRentInr: 477000,
    avgYieldPct: 10.1,
    vibe: "Airport-close high-street retail",
    peekPropertyId: "the-galleria-viman-nagar",
  },
  {
    id: "kalyani-nagar",
    name: "Kalyani Nagar",
    points: "360,60 520,80 540,200 360,190 340,60",
    labelX: 445,
    labelY: 135,
    count: 2,
    avgRentInr: 457500,
    avgYieldPct: 7.5,
    vibe: "Boutique offices & managed suites",
    peekPropertyId: "brasstone-house-kalyani-nagar",
  },
  {
    id: "kharadi",
    name: "Kharadi",
    points: "540,110 760,120 780,300 560,320 540,200",
    labelX: 655,
    labelY: 215,
    count: 1,
    avgRentInr: 807500,
    avgYieldPct: 8.4,
    vibe: "Pune's Grade A+ office core, EON & WTC",
    peekPropertyId: "vertex-one-kharadi",
  },
  {
    id: "wagholi",
    name: "Wagholi",
    points: "760,120 950,150 930,360 780,300",
    labelX: 850,
    labelY: 235,
    count: 1,
    avgRentInr: 1280000,
    avgYieldPct: 9.1,
    vibe: "Grade A warehousing & logistics",
    peekPropertyId: "aurum-logistics-wagholi",
  },
  {
    id: "mundhwa",
    name: "Mundhwa",
    points: "360,190 560,320 540,470 350,450 340,300",
    labelX: 450,
    labelY: 360,
    count: 1,
    avgRentInr: 825000,
    avgYieldPct: 9.5,
    vibe: "Marquee mall & anchor retail",
    peekPropertyId: "solaris-mall-anchor-mundhwa",
  },
  {
    id: "hadapsar",
    name: "Hadapsar",
    points: "560,320 780,300 800,520 570,560 540,470",
    labelX: 665,
    labelY: 430,
    count: 1,
    avgRentInr: 1170000,
    avgYieldPct: 7.9,
    vibe: "IT / SEZ campuses by Magarpatta",
    peekPropertyId: "cyber-nucleus-hadapsar",
  },
];

export function getZone(id: string): Zone | undefined {
  return ZONES.find((z) => z.id === id);
}
