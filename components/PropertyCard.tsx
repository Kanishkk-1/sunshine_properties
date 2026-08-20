"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import Price from "./Price";
import SaveButton from "./SaveButton";
import type { Property } from "@/lib/properties";

interface Props {
  property: Property;
  featured?: boolean;
}

export default function PropertyCard({ property, featured = false }: Props) {
  const isLease = property.deal === "lease";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={featured ? "md:col-span-2 md:row-span-2" : ""}
    >
      <Link href={`/spaces/${property.id}`} className="block h-full">
        <TiltCard
          className="group flex h-full flex-col overflow-hidden rounded-3xl bg-charcoal-800"
          max={featured ? 6 : 9}
        >
          {/* IMAGE: only badges overlaid, kept fully readable */}
          <div
            className={`relative w-full overflow-hidden ${
              featured ? "aspect-[16/10]" : "aspect-[4/3]"
            }`}
            data-cursor="view"
            data-cursor-label="View"
          >
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              sizes={featured ? "(max-width:768px) 100vw, 66vw" : "(max-width:768px) 100vw, 33vw"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* light top scrim purely so the badges read, image stays clear */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-charcoal-950/60 to-transparent" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
              <div className="flex flex-col gap-1.5">
                <span
                  className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                    isLease
                      ? "bg-gold-sheen text-charcoal-950"
                      : "bg-charcoal-950/70 text-gold-200 backdrop-blur-sm"
                  }`}
                >
                  {isLease ? "For Lease" : "For Sale"}
                </span>
                <span className="w-fit rounded-full glass px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-gold-200">
                  {property.zoneName}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <SaveButton id={property.id} />
                <span className="flex items-center gap-1 rounded-full bg-charcoal-950/60 px-2.5 py-1 text-[11px] font-semibold text-ivory/85 backdrop-blur-sm">
                  <span className="text-gold-300">Grade</span> {property.grade}
                </span>
                <span className="rounded-full bg-charcoal-950/60 px-3 py-1 text-[11px] font-medium text-ivory/80 backdrop-blur-sm">
                  {property.availability}
                </span>
              </div>
            </div>
          </div>

          {/* DETAILS: solid attached palette below the image */}
          <div className="flex flex-1 flex-col border-t border-gold-400/10 bg-charcoal-800 p-5">
            <div className="mb-1.5 flex items-center gap-2">
              <p className="text-[11px] uppercase tracking-widest text-gold-300/80">
                {property.type}
              </p>
              <span className="h-1 w-1 rounded-full bg-ivory/30" />
              <p className="text-[11px] uppercase tracking-wide text-gold-200">
                {property.rentalYieldPct}% yield
              </p>
            </div>

            <h3
              className={`font-serif text-ivory ${
                featured ? "text-3xl" : "text-2xl"
              }`}
            >
              {property.title}
            </h3>
            <p className="mt-1 text-sm text-ivory/55">{property.tagline}</p>

            <div className="mt-5 flex items-end justify-between border-t border-ivory/10 pt-4">
              <div>
                <div className="text-[11px] uppercase tracking-wide text-ivory/45">
                  {isLease ? "Rent" : "Guide price"}
                </div>
                <div className="font-serif text-xl text-gold-300">
                  <Price inr={isLease ? property.rentPerMonthInr : property.priceInr} />
                  {isLease && (
                    <span className="text-sm font-normal text-ivory/50"> /mo</span>
                  )}
                </div>
                <div className="mt-0.5 text-[11px] text-ivory/40">
                  ₹{property.rentPerSqftInr}/sqft rent
                </div>
              </div>
              <div className="flex gap-4 text-sm text-ivory/70">
                <span className="flex flex-col items-center">
                  <span className="font-semibold text-ivory">
                    {property.areaSqft.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] uppercase text-ivory/40">Sqft</span>
                </span>
                <span className="flex flex-col items-center">
                  <span className="font-semibold text-ivory">
                    {property.floor.split(" ")[0]}
                  </span>
                  <span className="text-[10px] uppercase text-ivory/40">Floor</span>
                </span>
              </div>
            </div>
          </div>
        </TiltCard>
      </Link>
    </motion.div>
  );
}
