/** Single source of truth for Sunshine Properties contact details. */

export const FIRM = {
  name: "Sunshine Properties",
  tagline: "NRI specialists · Residential & Commercial · All over Pune",
  owner: "Sanjay",
  ownerTitle: "Founder & Property Consultant",
  experienceYears: 18,
  phoneDisplay: "+91 98232 43444",
  phoneE164: "919823243444",
  email: "care@sunshineproperties.in",
  addressLines: [
    "Bldg No. 44/A, Office No. 1 & 2",
    "Hermes Paras Society, Central Avenue Road",
    "Opp. Kalyani Veg Restaurant",
    "Kalyani Nagar, Pune 411006",
  ],
  addressShort: "Hermes Paras Society, Kalyani Nagar, Pune 411006",
  landmark: "Above Amritsari Kulcha Hotel",
  mapsUrl: "https://maps.app.goo.gl/N3QNFofJHNJPpvTY6?g_st=ac",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Hermes+Paras+Society+Central+Avenue+Road+Kalyani+Nagar+Pune+411006&z=16&output=embed",
  ownerImage: "/images/sanjay-owner.jpg",
} as const;

/** Social profiles. Leave a value empty to hide that icon everywhere. */
export const SOCIAL = {
  instagram: "https://www.instagram.com/sunshinepropertiespune",
  facebook: "https://www.facebook.com/share/18oNijPHxb/",
} as const;

export function whatsappHref(message: string): string {
  return `https://wa.me/${FIRM.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Sanjay, I'd like to know more about properties in Pune (residential / commercial). Please share availability and clear insights.";

export function buildingWhatsAppMessage(buildingName: string, zoneName: string): string {
  return `Hi Sanjay, I'm interested in *${buildingName}* (${zoneName}). Please share availability, pricing, and clear insights / photos for this property.`;
}

export function contactFormWhatsAppMessage(fields: {
  name: string;
  phone?: string;
  email?: string;
  interest?: string;
  message?: string;
}): string {
  const lines = [
    "Hi Sanjay — new enquiry from the Sunshine Properties website:",
    "",
    `Name: ${fields.name}`,
    fields.phone ? `Phone: ${fields.phone}` : null,
    fields.email ? `Email: ${fields.email}` : null,
    fields.interest ? `Looking for: ${fields.interest}` : null,
    fields.message ? `Message: ${fields.message}` : null,
    "",
    "Please share clear insights and availability.",
  ].filter(Boolean);
  return lines.join("\n");
}
