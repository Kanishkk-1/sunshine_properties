import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProperty, PROPERTIES } from "@/lib/properties";
import Brochure from "@/components/Brochure";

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
  return {
    title: property
      ? `${property.title} | Brochure`
      : "Brochure | Sunshine Properties",
  };
}

export default async function BrochurePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) notFound();
  return <Brochure property={property} />;
}
