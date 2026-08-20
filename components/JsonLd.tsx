import { FIRM } from "@/lib/contact";

/** JSON-LD for LocalBusiness + RealEstateAgent — improves local SEO. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "LocalBusiness"],
        "@id": "https://www.sprcaltys.com/#business",
        name: FIRM.name,
        description:
          "Sunshine Properties specialises in NRI clients across Pune, corporate office leasing & sales all over Pune, and residential rent & sale citywide. 18 years of advisory from Kalyani Nagar.",
        url: "https://www.sprcaltys.com",
        telephone: `+${FIRM.phoneE164}`,
        image: `https://www.sprcaltys.com${FIRM.ownerImage}`,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Bldg 44/A, Office 1 & 2, Hermes Paras Society, Central Avenue Road",
          addressLocality: "Kalyani Nagar, Pune",
          postalCode: "411006",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 18.5484,
          longitude: 73.9016,
        },
        areaServed: {
          "@type": "City",
          name: "Pune",
        },
        knowsAbout: [
          "NRI property investment Pune",
          "Corporate office leasing Pune",
          "Commercial property sale Pune",
          "Residential rent Pune",
          "Residential sale Pune",
        ],
        founder: {
          "@type": "Person",
          name: FIRM.owner,
          jobTitle: FIRM.ownerTitle,
        },
        priceRange: "$$",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.sprcaltys.com/#website",
        url: "https://www.sprcaltys.com",
        name: FIRM.name,
        publisher: { "@id": "https://www.sprcaltys.com/#business" },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://www.sprcaltys.com/properties?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
