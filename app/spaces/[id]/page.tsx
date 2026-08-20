import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProperty, PROPERTIES } from "@/lib/properties";
import PropertyDetail from "@/components/PropertyDetail";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) return { title: "Space not found | Sunshine Properties" };
  return {
    title: `${property.title}, ${property.zoneName} | Sunshine Properties`,
    description: property.description,
    openGraph: {
      title: `${property.title}, ${property.zoneName}`,
      description: property.tagline,
      images: [property.hero],
      type: "website",
    },
  };
}

export default async function SpacePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) notFound();
  return <PropertyDetail property={property} />;
}
