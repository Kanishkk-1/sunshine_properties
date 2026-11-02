"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { orderedZonesFor, zoneLabel } from "@/lib/zones";
import { whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";
import { isFresh, byNewest, freshCount } from "@/lib/freshness";
import { usePropertyListings } from "@/hooks/usePropertyListings";
import PropertyListingCard from "@/components/PropertyListingCard";

const JUST_LISTED_LIMIT = 6;

type SegmentFilter = "all" | "commercial" | "residential";
type DealFilter = "all" | "lease" | "sale";

export default function PropertiesExplorer() {
  const searchParams = useSearchParams();
  const dealFromUrl = searchParams.get("deal");
  const initialDeal: DealFilter =
    dealFromUrl === "lease" || dealFromUrl === "sale" ? dealFromUrl : "all";

  const segmentFromUrl = searchParams.get("segment");
  const initialSegment: SegmentFilter =
    segmentFromUrl === "commercial" || segmentFromUrl === "residential"
      ? segmentFromUrl
      : "all";

  const { properties, loading } = usePropertyListings();
  const [query, setQuery] = useState("");
  const [zoneId, setZoneId] = useState<string | null>(
    searchParams.get("zone") || null
  );
  const [segment, setSegment] = useState<SegmentFilter>(initialSegment);
  const [deal, setDeal] = useState<DealFilter>(initialDeal);

  // All hubs that actually have listings (curated + any custom areas added via admin).
  const hubs = useMemo(
    () => orderedZonesFor(properties.map((p) => p.zoneId)),
    [properties]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((b) => {
      if (zoneId && b.zoneId !== zoneId) return false;
      if (segment !== "all" && b.segment !== segment) return false;
      if (deal !== "all" && !b.deals.includes(deal)) return false;
      if (!q) return true;
      const zone = zoneLabel(b.zoneId);
      return (
        b.name.toLowerCase().includes(q) ||
        zone.toLowerCase().includes(q) ||
        (b.road?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [properties, query, zoneId, segment, deal]);

  const grouped = useMemo(() => {
    const zones = orderedZonesFor(filtered.map((b) => b.zoneId));
    const order = zoneId ? zones.filter((z) => z.id === zoneId) : zones;
    return order.map((z) => ({
      zone: z,
      buildings: filtered
        .filter((b) => b.zoneId === z.id)
        .sort(byNewest),
    }));
  }, [filtered, zoneId]);

  // "Just listed" strip — newest additions, only on the unfiltered default view.
  const isDefaultView =
    !query.trim() && !zoneId && segment === "all" && deal === "all";
  const justListed = useMemo(() => {
    if (!isDefaultView) return [];
    return properties
      .filter((p) => isFresh(p.createdAt))
      .sort(byNewest)
      .slice(0, JUST_LISTED_LIMIT);
  }, [properties, isDefaultView]);
  const freshTotal = useMemo(() => freshCount(properties), [properties]);

  if (loading) {
    return <p className="py-12 text-center text-ivory/50">Loading properties…</p>;
  }

  return (
    <div>
      <div className="mb-8 space-y-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, location, or keyword…"
          className="w-full rounded-2xl border border-gold-400/20 bg-charcoal-900/70 px-5 py-3.5 text-base text-ivory placeholder:text-ivory/40 outline-none focus:border-gold-400/50"
        />

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "All"],
              ["lease", "Rent / Lease"],
              ["sale", "Buy / Sale"],
            ] as [DealFilter, string][]
          ).map(([val, label]) => (
            <Pill key={val} active={deal === val} onClick={() => setDeal(val)}>
              {label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "All types"],
              ["commercial", "Commercial"],
              ["residential", "Residential"],
            ] as [SegmentFilter, string][]
          ).map(([val, label]) => (
            <Pill
              key={val}
              active={segment === val}
              onClick={() => setSegment(val)}
            >
              {label}
            </Pill>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Pill active={!zoneId} onClick={() => setZoneId(null)}>
            All hubs
          </Pill>
          {hubs.map((z) => (
            <Pill
              key={z.id}
              active={zoneId === z.id}
              onClick={() => setZoneId(z.id)}
            >
              {z.shortName ?? z.name}
            </Pill>
          ))}
        </div>
      </div>

      <p className="mb-6 text-base text-ivory/65">
        Showing{" "}
        <span className="font-bold text-ivory">{filtered.length}</span> of{" "}
        <span className="font-bold text-ivory">{properties.length}</span>{" "}
        properties · Residential rent / sale available on request across Pune
      </p>

      {justListed.length > 0 && (
        <div className="mb-12 rounded-3xl border border-emerald-400/25 bg-emerald-500/[0.06] p-5 sm:p-6">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <h2 className="font-serif text-2xl font-bold text-ivory sm:text-3xl">
                Just listed
              </h2>
            </div>
            <span className="shrink-0 text-sm font-bold uppercase tracking-widest text-emerald-300/90">
              {freshTotal} new recently
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {justListed.map((b, i) => (
              <PropertyListingCard
                key={`fresh-${b.id}`}
                property={b}
                zoneName={zoneLabel(b.zoneId)}
                accentIndex={i}
                layout={b.imageUrl ? "card" : "row"}
              />
            ))}
          </div>
        </div>
      )}

      {segment === "residential" && filtered.length === 0 && (
        <div className="mb-10 rounded-3xl border border-gold-400/20 bg-charcoal-900 p-8 text-center">
          <h3 className="font-serif text-2xl font-bold text-ivory">
            Residential rent & sale — all over Pune
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-base text-ivory/60">
            Tell Sanjay your budget, area and rent-or-buy preference for clear
            insights and options.
          </p>
          <a
            href={whatsappHref(
              "Hi Sanjay, I'm looking for *residential* property in Pune (rent / sale). Please share clear insights and options."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-[#25D366] px-7 py-3 text-base font-bold text-white"
          >
            WhatsApp for residential
          </a>
        </div>
      )}

      <div className="space-y-12">
        {grouped.map(({ zone, buildings }, gi) => (
          <div key={zone.id}>
            <div className="mb-4 flex items-end justify-between gap-4 border-b border-gold-400/15 pb-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-ivory sm:text-3xl">
                  {zone.name}
                </h2>
                <p className="mt-1 text-base text-ivory/50">{zone.vibe}</p>
              </div>
              <span className="shrink-0 text-sm font-bold uppercase tracking-widest text-gold-300/90">
                {buildings.length}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {buildings.map((b, i) => (
                  <PropertyListingCard
                    key={b.id}
                    property={b}
                    zoneName={zone.name}
                    accentIndex={gi + i}
                    layout={b.imageUrl ? "card" : "row"}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && segment !== "residential" && (
        <p className="py-16 text-center text-lg text-ivory/55">
          No matches. Try another filter — or{" "}
          <a
            href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
            className="font-bold text-gold-300 underline-offset-2 hover:underline"
          >
            WhatsApp Sanjay
          </a>{" "}
          for a personal shortlist.
        </p>
      )}
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-bold transition-colors sm:text-base ${
        active
          ? "bg-gold-sheen text-charcoal-950"
          : "border border-gold-400/25 text-ivory/70 hover:border-gold-400/50 hover:text-ivory"
      }`}
    >
      {children}
    </button>
  );
}
