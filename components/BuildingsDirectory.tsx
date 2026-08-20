"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { BUILDINGS, buildingInitials, type Building } from "@/lib/buildings";
import { ZONES, getZone } from "@/lib/zones";
import { buildingWhatsAppMessage, whatsappHref } from "@/lib/contact";
import Reveal from "./Reveal";

interface Props {
  activeZone: string | null;
  onZoneChange: (zone: string | null) => void;
}

const PREVIEW_LIMIT = 6;

const ZONE_ACCENTS = [
  "from-gold-400/25 to-charcoal-800",
  "from-amber-500/20 to-charcoal-800",
  "from-yellow-600/20 to-charcoal-800",
  "from-orange-400/15 to-charcoal-800",
  "from-gold-300/20 to-charcoal-800",
];

/** Home portfolio teaser — limited cards + See more → /properties */
export default function BuildingsDirectory({ activeZone, onZoneChange }: Props) {
  const inZone = useMemo(() => {
    if (!activeZone) return BUILDINGS;
    return BUILDINGS.filter((b) => b.zoneId === activeZone);
  }, [activeZone]);

  const preview = inZone.slice(0, PREVIEW_LIMIT);
  const total = inZone.length;
  const remaining = Math.max(0, total - preview.length);
  const activeZoneName = activeZone ? getZone(activeZone)?.name : null;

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
          {ZONES.map((z) => (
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
            Showing a preview of{" "}
            <span className="font-bold text-gold-200">{activeZoneName}</span>
            {" · "}
            {total} building{total === 1 ? "" : "s"} in this hub
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((b, i) => {
            const zone = getZone(b.zoneId);
            return (
              <BuildingCard
                key={b.id}
                building={b}
                zoneName={zone?.name ?? ""}
                accent={ZONE_ACCENTS[i % ZONE_ACCENTS.length]}
              />
            );
          })}
        </div>

        {preview.length === 0 && (
          <p className="py-12 text-center text-ivory/50">
            No buildings in this hub yet.{" "}
            <Link href="/contact" className="font-semibold text-gold-300">
              Contact us
            </Link>
          </p>
        )}

        <Reveal className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-base text-ivory/55">
            {remaining > 0
              ? `${remaining} more building${remaining === 1 ? "" : "s"} on the full properties page`
              : `${BUILDINGS.length}+ buildings with filters for rent, buy, commercial & residential`}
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

function BuildingCard({
  building,
  zoneName,
  accent,
}: {
  building: Building;
  zoneName: string;
  accent: string;
}) {
  const href = whatsappHref(buildingWhatsAppMessage(building.name, zoneName));

  return (
    <motion.a
      layout
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      data-cursor="link"
      className="group flex items-stretch overflow-hidden rounded-2xl border border-gold-400/10 bg-charcoal-800/80 transition-colors hover:border-gold-400/35 hover:bg-charcoal-800"
    >
      <div
        className={`flex w-[4.5rem] shrink-0 items-center justify-center bg-gradient-to-b ${accent}`}
      >
        <span className="font-serif text-lg font-bold text-gold-200">
          {buildingInitials(building.name)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3.5">
        <h4 className="truncate font-serif text-xl font-bold tracking-tight text-ivory group-hover:text-gold-200 sm:text-[1.35rem]">
          {building.name}
        </h4>
        <p className="mt-0.5 truncate text-sm text-ivory/55 sm:text-base">
          {building.road ? `${building.road} · ` : ""}
          {zoneName}
        </p>
        <p className="mt-2 text-sm font-bold text-gold-300">
          Contact for clear insights →
        </p>
      </div>
    </motion.a>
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
        <motion.span
          layoutId="building-zone-chip"
          className="absolute inset-0 -z-10 rounded-full bg-gold-sheen"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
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
