/** Property listing managed via admin panel + shown on /properties */

export type PropertySegment = "commercial" | "residential";
export type PropertyDeal = "lease" | "sale";

export interface PropertyListing {
  id: string;
  name: string;
  zoneId: string;
  road?: string;
  segment: PropertySegment;
  deals: PropertyDeal[];
  /** Short public blurb (optional) */
  description?: string;
  /** Public image path e.g. /uploads/properties/abc.jpg */
  imageUrl?: string;
  /** Show on website */
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PropertyListingInput = Omit<
  PropertyListing,
  "id" | "createdAt" | "updatedAt"
> & { id?: string };
