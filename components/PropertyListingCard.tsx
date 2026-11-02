"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { buildingInitials } from "@/lib/buildings";
import { buildingWhatsAppMessage, whatsappHref } from "@/lib/contact";
import { isFresh, listedLabel } from "@/lib/freshness";
import type { PropertyListing } from "@/lib/property-types";

const ZONE_ACCENTS = [
  "from-gold-400/25 to-charcoal-800",
  "from-amber-500/20 to-charcoal-800",
  "from-yellow-600/20 to-charcoal-800",
  "from-orange-400/15 to-charcoal-800",
  "from-gold-300/20 to-charcoal-800",
];

interface Props {
  property: PropertyListing;
  zoneName: string;
  accentIndex?: number;
  layout?: "row" | "card";
}

/** Property card — shows photo when available, initials fallback otherwise. */
export default function PropertyListingCard({
  property,
  zoneName,
  accentIndex = 0,
  layout = "row",
}: Props) {
  const href = whatsappHref(
    buildingWhatsAppMessage(property.name, zoneName)
  );
  const accent = ZONE_ACCENTS[accentIndex % ZONE_ACCENTS.length];
  const segmentLabel =
    property.segment === "commercial" ? "Commercial" : "Residential";
  const fresh = isFresh(property.createdAt);

  if (layout === "card" && property.imageUrl) {
    return (
      <motion.a
        layout
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="group flex flex-col overflow-hidden rounded-2xl border border-gold-400/10 bg-charcoal-800/90 transition-colors hover:border-gold-400/40"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal-900">
          <Image
            src={property.imageUrl}
            alt={property.name}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
          {fresh && <NewBadge className="absolute left-3 top-3" />}
        </div>
        <CardBody
          property={property}
          zoneName={zoneName}
          segmentLabel={segmentLabel}
          fresh={fresh}
        />
      </motion.a>
    );
  }

  return (
    <motion.a
      layout
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group flex items-stretch overflow-hidden rounded-2xl border border-gold-400/10 bg-charcoal-800/90 transition-colors hover:border-gold-400/40"
    >
      {property.imageUrl ? (
        <div className="relative w-24 shrink-0 sm:w-28">
          <Image
            src={property.imageUrl}
            alt={property.name}
            fill
            sizes="112px"
            className="object-cover"
          />
          {fresh && <NewBadge className="absolute left-1.5 top-1.5" compact />}
        </div>
      ) : (
        <div
          className={`relative flex w-20 shrink-0 items-center justify-center bg-gradient-to-b sm:w-24 ${accent}`}
        >
          <span className="font-serif text-xl font-bold tracking-wide text-gold-200">
            {buildingInitials(property.name)}
          </span>
          {fresh && <NewBadge className="absolute left-1.5 top-1.5" compact />}
        </div>
      )}
      <CardBody
        property={property}
        zoneName={zoneName}
        segmentLabel={segmentLabel}
        fresh={fresh}
      />
    </motion.a>
  );
}

function CardBody({
  property,
  zoneName,
  segmentLabel,
  fresh,
}: {
  property: PropertyListing;
  zoneName: string;
  segmentLabel: string;
  fresh: boolean;
}) {
  const listed = fresh ? listedLabel(property.createdAt) : "";
  return (
    <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4">
      <h3 className="font-serif text-xl font-bold leading-snug tracking-tight text-ivory group-hover:text-gold-200 sm:text-[1.35rem]">
        {property.name}
      </h3>
      <p className="mt-1 text-sm text-ivory/55 sm:text-base">
        {property.road ? `${property.road} · ` : ""}
        {zoneName} · {segmentLabel}
      </p>
      {property.description ? (
        <p className="mt-2 line-clamp-2 text-sm text-ivory/45">
          {property.description}
        </p>
      ) : null}
      <div className="mt-2 flex items-center gap-2">
        <p className="text-sm font-bold text-gold-300">
          Contact for clear insights →
        </p>
        {listed && (
          <span className="text-xs font-semibold text-emerald-300/80">
            · {listed}
          </span>
        )}
      </div>
    </div>
  );
}

/** Small "NEW" badge for recently listed properties. */
function NewBadge({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`z-10 inline-flex items-center gap-1 rounded-full bg-emerald-500 font-bold uppercase tracking-wider text-white shadow-md shadow-emerald-900/40 ${
        compact ? "px-1.5 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]"
      } ${className}`}
    >
      {!compact && (
        <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
      )}
      New
    </span>
  );
}
