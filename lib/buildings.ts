/**
 * Working inventory from Sunshine Properties — building names & localities.
 * Photos / rents arrive later; CTA is always WhatsApp / contact for insights.
 */

export interface Building {
  id: string;
  name: string;
  zoneId: string;
  road?: string;
  segment: "commercial" | "residential";
  deals: Array<"lease" | "sale">;
}

export const BUILDINGS: Building[] = [
  // Viman Nagar
  { id: "dnk-square", name: "DNK Square", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "nyati-empress", name: "Nyati Empress", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "nyati-millennium", name: "Nyati Millennium", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "sky-vista", name: "Sky Vista", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "lunkad-sky-station", name: "Lunkad Sky Station", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "solitaire-business-hub-vn", name: "Solitaire Business Hub", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "giga-space", name: "Giga Space", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "east-court", name: "East Court", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "10-biz-park", name: "10 Biz Park", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gagan-truno", name: "Gagan Truno", zoneId: "viman-nagar", segment: "commercial", deals: ["lease", "sale"] },

  // Kalyani Nagar
  { id: "cerebrum-it-park", name: "Cerebrum IT Park", zoneId: "kalyani-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "solitaire-business-hub-kn", name: "Solitaire Business Hub", zoneId: "kalyani-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gera-77", name: "Gera 77", zoneId: "kalyani-nagar", segment: "commercial", deals: ["lease", "sale"] },
  { id: "bramha-business-park-kn", name: "Bramha Business Park", zoneId: "kalyani-nagar", segment: "commercial", deals: ["lease", "sale"] },

  // Kharadi
  { id: "platinum-towers", name: "The Platinum Towers", zoneId: "kharadi", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gera-imperium-alpha", name: "Gera Imperium Alpha", zoneId: "kharadi", segment: "commercial", deals: ["lease", "sale"] },
  { id: "kolte-city-vista", name: "Kolte City Vista", zoneId: "kharadi", segment: "commercial", deals: ["lease", "sale"] },

  // Magarpatta
  { id: "capita-magarpatta", name: "Capita", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "marvel-fuego", name: "Marvel Fuego", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "destination-centre", name: "Destination Centre", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "the-atrium", name: "The Atrium", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "tower-15", name: "Tower 15", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "msquare", name: "Msquare", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },
  { id: "matrix-forex", name: "Matrix Forex Services", zoneId: "magarpatta", segment: "commercial", deals: ["lease", "sale"] },

  // Koregaon Park
  { id: "platinum-capital", name: "Platinum Capital", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "jewel-tower", name: "Jewel Tower", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "power-point", name: "Power Point", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "the-greens", name: "The Greens", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "liberty-kp", name: "Liberty Phase I & II", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "ganga-cascade", name: "Ganga Cascade", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "green-terrace", name: "Green Terrace", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "verdant-84", name: "Verdant 84", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "omicron", name: "Omicron", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "merlin", name: "Merlin", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gera-garden", name: "Gera Garden", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gera-sterling", name: "Gera Sterling", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },
  { id: "godrej-millennium", name: "Godrej Millennium", zoneId: "koregaon-park", segment: "commercial", deals: ["lease", "sale"] },

  // Dhole Patil / Boat Club
  { id: "manikchand-icon", name: "Manikchand Icon", zoneId: "dhole-patil", road: "Dhole Patil Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "akshay-complex", name: "Akshay Complex", zoneId: "dhole-patil", road: "Dhole Patil Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "millennium-dp", name: "Millennium", zoneId: "dhole-patil", road: "Dhole Patil Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "gagan-uno", name: "Gagan Uno", zoneId: "dhole-patil", road: "Dhole Patil Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "desai-house", name: "Desai House", zoneId: "dhole-patil", road: "Dhole Patil Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "city-tower", name: "City Tower", zoneId: "dhole-patil", road: "Boat Club Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "city-point", name: "City Point", zoneId: "dhole-patil", road: "Boat Club Road", segment: "commercial", deals: ["lease", "sale"] },

  // Camp / Station / Mangaldas
  { id: "nucleus-mall-camp", name: "Nucleus Mall", zoneId: "camp-station", road: "Camp", segment: "commercial", deals: ["lease", "sale"] },
  { id: "bramha-boulevard", name: "Bramha Boulevard", zoneId: "camp-station", road: "Camp", segment: "commercial", deals: ["lease", "sale"] },
  { id: "connaught-place", name: "Connaught Place", zoneId: "camp-station", road: "Mangaldas Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "metro-house", name: "Metro House", zoneId: "camp-station", road: "Mangaldas Road", segment: "commercial", deals: ["lease", "sale"] },
  { id: "sohrab-hall", name: "Sohrab Hall", zoneId: "camp-station", road: "Pune Station Road", segment: "commercial", deals: ["lease", "sale"] },
];

export function getBuilding(id: string): Building | undefined {
  return BUILDINGS.find((b) => b.id === id);
}

export function getBuildingsByZone(zoneId: string): Building[] {
  return BUILDINGS.filter((b) => b.zoneId === zoneId);
}

export function countBuildingsByZone(zoneId: string): number {
  return BUILDINGS.filter((b) => b.zoneId === zoneId).length;
}

export function buildingInitials(name: string): string {
  const parts = name.replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
