"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BUILDINGS, buildingInitials, type Building } from "@/lib/buildings";
import { ZONES, getZone } from "@/lib/zones";
import {
  buildingWhatsAppMessage,
  whatsappHref,
  DEFAULT_WHATSAPP_MESSAGE,
} from "@/lib/contact";

type SegmentFilter = "all" | "commercial" | "residential";
type DealFilter = "all" | "lease" | "sale";

const ZONE_ACCENTS = [
  "from-gold-400/25 to-charcoal-800",
  "from-amber-500/20 to-charcoal-800",
  "from-yellow-600/20 to-charcoal-800",
  "from-orange-400/15 to-charcoal-800",
  "from-gold-300/20 to-charcoal-800",
];

/**
 * Full properties catalogue with search + segment / deal / zone filters.
 */
export default function PropertiesExplorer() {
  const searchParams = useSearchParams();
  const zoneFromUrl = searchParams.get("zone");
  const validZone =
    zoneFromUrl && ZONES.some((z) => z.id === zoneFromUrl) ? zoneFromUrl : null;

  const [query, setQuery] = useState("");
  const [zoneId, setZoneId] = useState<string | null>(validZone);
  const [segment, setSegment] = useState<SegmentFilter>("all");
  const [deal, setDeal] = useState<DealFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUILDINGS.filter((b) => {
      if (zoneId && b.zoneId !== zoneId) return false;
      if (segment !== "all" && b.segment !== segment) return false;
      if (deal !== "all" && !b.deals.includes(deal)) return false;
      if (!q) return true;
      const zone = getZone(b.zoneId)?.name ?? "";
      return (
        b.name.toLowerCase().includes(q) ||
        zone.toLowerCase().includes(q) ||
        (b.road?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, zoneId, segment, deal]);

  const grouped = useMemo(() => {
    const order = zoneId
      ? ZONES.filter((z) => z.id === zoneId)
      : ZONES.filter((z) => filtered.some((b) => b.zoneId === z.id));
    return order.map((z) => ({
      zone: z,
      buildings: filtered.filter((b) => b.zoneId === z.id),
    }));
  }, [filtered, zoneId]);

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
          {ZONES.map((z) => (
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
        <span className="font-bold text-ivory">{BUILDINGS.length}</span>{" "}
        commercial buildings · Residential rent / sale available on request
        across Pune
      </p>

      {segment === "residential" && filtered.length === 0 && (
        <div className="mb-10 rounded-3xl border border-gold-400/20 bg-charcoal-900 p-8 text-center">
          <h3 className="font-serif text-2xl font-bold text-ivory">
            Residential rent & sale — all over Pune
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-base text-ivory/60">
            We advise on flats and homes across Pune for NRI and local clients.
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
                  <PropertyRow
                    key={b.id}
                    building={b}
                    zoneName={zone.name}
                    accent={ZONE_ACCENTS[(gi + i) % ZONE_ACCENTS.length]}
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

function PropertyRow({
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="group flex items-stretch overflow-hidden rounded-2xl border border-gold-400/10 bg-charcoal-800/90 transition-colors hover:border-gold-400/40"
    >
      <div
        className={`flex w-20 shrink-0 items-center justify-center bg-gradient-to-b ${accent}`}
      >
        <span className="font-serif text-xl font-bold tracking-wide text-gold-200">
          {buildingInitials(building.name)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4">
        <h3 className="font-serif text-xl font-bold leading-snug tracking-tight text-ivory group-hover:text-gold-200 sm:text-[1.35rem]">
          {building.name}
        </h3>
        <p className="mt-1 text-sm text-ivory/55 sm:text-base">
          {building.road ? `${building.road} · ` : ""}
          {zoneName} · Commercial
        </p>
        <p className="mt-2 text-sm font-bold text-gold-300">
          Contact for clear insights →
        </p>
      </div>
    </motion.a>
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
