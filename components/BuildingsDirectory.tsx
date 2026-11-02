"use client";

import Link from "next/link";
import { useMemo } from "react";
import { orderedZonesFor, zoneLabel } from "@/lib/zones";
import { byNewest } from "@/lib/freshness";
import Reveal from "./Reveal";
import { usePropertyListings } from "@/hooks/usePropertyListings";
import PropertyListingCard from "./PropertyListingCard";

interface Props {
  activeZone: string | null;
  onZoneChange: (zone: string | null) => void;
}

const PREVIEW_LIMIT = 6;

/** Home portfolio teaser — limited cards + See more → /properties */
export default function BuildingsDirectory({ activeZone, onZoneChange }: Props) {
  const { properties, loading } = usePropertyListings();

  const hubs = useMemo(
    () => orderedZonesFor(properties.map((p) => p.zoneId)),
    [properties]
  );

  const inZone = useMemo(() => {
    const base = activeZone
      ? properties.filter((b) => b.zoneId === activeZone)
      : properties;
    // Surface the freshest additions first so daily posts show on the home teaser.
    return [...base].sort(byNewest);
  }, [activeZone, properties]);

  const preview = inZone.slice(0, PREVIEW_LIMIT);
  const total = inZone.length;
  const remaining = Math.max(0, total - preview.length);
  const activeZoneName = activeZone ? zoneLabel(activeZone) : null;

  const seeMoreHref = activeZone
    ? `/properties?zone=${activeZone}`
    : "/properties";

  return (
    <section id="portfolio" className="relative bg-charcoal-950 py-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
              Working locations
            </span>
            <h2 className="mt-4 max-w-xl font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl">
              Commercial buildings
              <span className="text-gold-gradient"> we cover.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-ivory/60">
            A quick look at our stock. Tap a building for clear insights on
            WhatsApp — or browse the full list with filters.
          </p>
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2">
          <FilterChip
            label="All hubs"
            active={!activeZone}
            onClick={() => onZoneChange(null)}
          />
          {hubs.map((z) => (
            <FilterChip
              key={z.id}
              label={z.shortName ?? z.name}
              active={activeZone === z.id}
              onClick={() => onZoneChange(z.id)}
            />
          ))}
        </div>

        {activeZoneName && (
          <p className="mb-5 text-base text-ivory/55">
            Preview of{" "}
            <span className="font-bold text-gold-200">{activeZoneName}</span>
            {" · "}
            {total} building{total === 1 ? "" : "s"}
          </p>
        )}

        {loading ? (
          <p className="py-12 text-center text-ivory/50">Loading properties…</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {preview.map((b, i) => (
              <PropertyListingCard
                key={b.id}
                property={b}
                zoneName={zoneLabel(b.zoneId)}
                accentIndex={i}
                layout={b.imageUrl ? "card" : "row"}
              />
            ))}
          </div>
        )}

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-base text-ivory/55">
            {remaining > 0
              ? `${remaining} more on the properties page`
              : `Browse all ${properties.length} properties with filters`}
          </p>
          <Link
            href={seeMoreHref}
            data-cursor="link"
            className="inline-flex rounded-full bg-gold-sheen px-10 py-3.5 text-base font-bold text-charcoal-950 shadow-lg shadow-gold-500/20 transition-transform hover:scale-[1.02]"
          >
            See more properties →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      data-cursor="link"
      className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active ? "text-charcoal-950" : "text-ivory/60 hover:text-ivory"
      }`}
    >
      {active && (
        <span className="absolute inset-0 -z-10 rounded-full bg-gold-sheen" />
      )}
      <span
        className={`absolute inset-0 -z-20 rounded-full border ${
          active ? "border-transparent" : "border-gold-400/20"
        }`}
      />
      {label}
    </button>
  );
}
