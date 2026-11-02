import { countBuildingsByZone, getBuildingsByZone } from "./buildings";

export interface Zone {
  id: string;
  name: string;
  /** SVG polygon points within a 1000 x 640 viewBox */
  points: string;
  /** Label anchor within the same viewBox */
  labelX: number;
  labelY: number;
  vibe: string;
  /** Short label for crowded map */
  shortName?: string;
}

/**
 * Editorial map of Sunshine's working corridors across East / central Pune.
 * Layout mirrors real geography roughly: VN north, Kharadi east, Magarpatta SE,
 * KP / DP Rd / Camp toward the west-centre.
 */
export const ZONES: Zone[] = [
  {
    id: "viman-nagar",
    name: "Viman Nagar",
    shortName: "Viman Nagar",
    points: "200,40 400,35 420,160 220,175 180,100",
    labelX: 300,
    labelY: 100,
    vibe: "Airport-side offices & business parks",
  },
  {
    id: "kalyani-nagar",
    name: "Kalyani Nagar",
    shortName: "Kalyani Nagar",
    points: "400,50 560,70 570,190 420,160 400,35",
    labelX: 485,
    labelY: 115,
    vibe: "Our home base — boutique commercial hub",
  },
  {
    id: "kharadi",
    name: "Kharadi",
    points: "560,80 780,90 800,250 580,260 570,190",
    labelX: 680,
    labelY: 170,
    vibe: "Grade A office corridor",
  },
  {
    id: "koregaon-park",
    name: "Koregaon Park",
    shortName: "KP",
    points: "280,175 420,160 450,300 300,310 260,240",
    labelX: 355,
    labelY: 240,
    vibe: "Premium offices & business addresses",
  },
  {
    id: "dhole-patil",
    name: "Dhole Patil Rd",
    shortName: "DP Road",
    points: "120,200 280,175 300,310 140,340 90,270",
    labelX: 195,
    labelY: 255,
    vibe: "DP Road & Boat Club commercial belt",
  },
  {
    id: "camp-station",
    name: "Camp & Station",
    shortName: "Camp",
    points: "40,300 140,340 160,480 50,500 20,400",
    labelX: 95,
    labelY: 400,
    vibe: "Camp, Mangaldas & Station Road",
  },
  {
    id: "magarpatta",
    name: "Magarpatta",
    points: "480,320 720,300 760,520 500,540 450,420",
    labelX: 610,
    labelY: 420,
    vibe: "IT / SEZ campus & commercial towers",
  },
];

export function getZone(id: string): Zone | undefined {
  return ZONES.find((z) => z.id === id);
}

export function isKnownZone(id: string): boolean {
  return ZONES.some((z) => z.id === id);
}

/** Turn a typed area name into a stable id, e.g. "Hinjewadi Phase 1" → "hinjewadi-phase-1". */
export function slugifyZone(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Rebuild a readable name from a slug, e.g. "baner" → "Baner". */
export function titleCaseSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Display name for any zone id — curated name for known hubs, else derived from the slug. */
export function zoneLabel(id: string): string {
  return getZone(id)?.name ?? titleCaseSlug(id);
}

/** Short chip label for any zone id. */
export function zoneShortLabel(id: string): string {
  const z = getZone(id);
  return z?.shortName ?? z?.name ?? titleCaseSlug(id);
}

/** Tagline for any zone id — curated for known hubs, generic for custom areas. */
export function zoneVibe(id: string): string {
  return (
    getZone(id)?.vibe ??
    "New area — contact for availability, pricing and clear insights"
  );
}

export interface DisplayZone {
  id: string;
  name: string;
  shortName?: string;
  vibe: string;
}

export function toDisplayZone(id: string): DisplayZone {
  const z = getZone(id);
  if (z) return { id: z.id, name: z.name, shortName: z.shortName, vibe: z.vibe };
  return { id, name: titleCaseSlug(id), vibe: zoneVibe(id) };
}

/**
 * Ordered, de-duplicated display zones present in a set of zone ids:
 * curated hubs first (in map order), then any custom areas alphabetically.
 */
export function orderedZonesFor(zoneIds: Iterable<string>): DisplayZone[] {
  const present = new Set<string>();
  for (const id of zoneIds) if (id) present.add(id);

  const known = ZONES.filter((z) => present.has(z.id)).map((z) =>
    toDisplayZone(z.id)
  );
  const custom = [...present]
    .filter((id) => !isKnownZone(id))
    .sort((a, b) => titleCaseSlug(a).localeCompare(titleCaseSlug(b)))
    .map(toDisplayZone);

  return [...known, ...custom];
}

export function getZoneCount(id: string): number {
  return countBuildingsByZone(id);
}

export function getZonePeekName(id: string): string | undefined {
  return getBuildingsByZone(id)[0]?.name;
}
