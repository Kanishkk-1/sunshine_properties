"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROPERTIES, SPACE_TYPES, type SpaceType } from "@/lib/properties";
import { getZone } from "@/lib/zones";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";

interface Props {
  activeZone: string | null;
  onZoneChange: (zone: string | null) => void;
}

type DealFilter = "all" | "lease" | "sale";

export default function ResidencesSection({ activeZone, onZoneChange }: Props) {
  const [typeFilter, setTypeFilter] = useState<SpaceType | "all">("all");
  const [dealFilter, setDealFilter] = useState<DealFilter>("all");

  const filtered = PROPERTIES.filter(
    (p) =>
      (!activeZone || p.zone === activeZone) &&
      (typeFilter === "all" || p.type === typeFilter) &&
      (dealFilter === "all" || p.deal === dealFilter)
  );

  const noFilters =
    !activeZone && typeFilter === "all" && dealFilter === "all";
  const activeZoneName = activeZone ? getZone(activeZone)?.name : null;

  return (
    <section id="portfolio" className="relative bg-charcoal-950 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs uppercase tracking-widest2 text-gold-300">
              The portfolio
            </span>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-ivory sm:text-5xl">
              Commercial spaces
              <span className="text-gold-gradient"> built to earn.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-ivory/55">
            Offices, retail, mall units and warehousing across East Pune. Filter
            by type or deal, or tap a hub on the map above.
          </p>
        </Reveal>

        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterChip
              label="All spaces"
              active={typeFilter === "all"}
              onClick={() => setTypeFilter("all")}
            />
            {SPACE_TYPES.map((t) => (
              <FilterChip
                key={t}
                label={t}
                active={typeFilter === t}
                onClick={() => setTypeFilter(t)}
              />
            ))}
          </div>

          {/* Lease / Buy segmented toggle */}
          <div className="flex items-center gap-1 self-start rounded-full border border-gold-400/20 bg-charcoal-800/60 p-1 lg:self-auto">
            {(
              [
                ["all", "All"],
                ["lease", "For Lease"],
                ["sale", "For Sale"],
              ] as [DealFilter, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setDealFilter(val)}
                data-cursor="link"
                className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  dealFilter === val
                    ? "text-charcoal-950"
                    : "text-ivory/60 hover:text-ivory"
                }`}
              >
                {dealFilter === val && (
                  <motion.span
                    layoutId="deal-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gold-sheen"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active zone pill from the map */}
        <AnimatePresence>
          {activeZoneName && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <button
                onClick={() => onZoneChange(null)}
                data-cursor="link"
                className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-sm text-gold-200 transition-colors hover:bg-gold-400/20"
              >
                Hub: {activeZoneName}
                <span className="text-gold-300">✕</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asymmetric grid */}
        <motion.div
          layout
          className="grid auto-rows-auto grid-cols-1 gap-6 md:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <PropertyCard
                key={p.id}
                property={p}
                featured={noFilters && i === 0}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-ivory/50">
            No spaces match these filters yet. Try widening your search.
          </p>
        )}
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
      className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        active ? "text-charcoal-950" : "text-ivory/60 hover:text-ivory"
      }`}
    >
      {active && (
        <motion.span
          layoutId="zone-chip"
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
