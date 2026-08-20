import { redirect } from "next/navigation";
import { PROPERTIES } from "@/lib/properties";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

// The business is commercial: this legacy path now redirects to /spaces/[id].
export default async function ResidenceRedirect({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/spaces/${id}`);
}
