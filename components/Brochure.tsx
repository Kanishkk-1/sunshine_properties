"use client";

import { useEffect } from "react";
import Image from "next/image";
import { formatMoney } from "@/lib/currency";
import type { Property } from "@/lib/properties";

/**
 * Auto-generated one-page brochure. Uses a print-optimised layout; the
 * "Download PDF" button triggers the browser's print dialog (Save as PDF).
 * Currency is fixed to INR here for a clean, consistent printed sheet.
 */
export default function Brochure({ property }: { property: Property }) {
  // Optional: auto-open print dialog when arriving with ?print=1
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("print") === "1") {
      const t = setTimeout(() => window.print(), 600);
      return () => clearTimeout(t);
    }
  }, []);

  const inr = (n: number) => formatMoney(n, "INR");

  return (
    <div className="min-h-screen bg-charcoal-900 py-8 print:bg-white print:py-0">
      {/* Toolbar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-[820px] items-center justify-between px-6 print:hidden">
        <a href={`/spaces/${property.id}`} className="text-sm text-ivory/60 hover:text-ivory">
          ← Back to listing
        </a>
        <button
          onClick={() => window.print()}
          className="rounded-full bg-gold-sheen px-6 py-2.5 text-sm font-semibold text-charcoal-950"
        >
          Download PDF
        </button>
      </div>

      {/* A4-ish sheet */}
      <article className="mx-auto max-w-[820px] bg-white text-charcoal-950 shadow-2xl print:max-w-none print:shadow-none">
        {/* Header */}
        <header className="flex items-center justify-between border-b-2 border-gold-400 px-10 py-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-400 font-serif text-lg font-bold text-charcoal-950">
              S
            </span>
            <div className="leading-tight">
              <div className="font-serif text-xl font-semibold">Sunshine Properties</div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-gold-600">
                East Pune
              </div>
            </div>
          </div>
          <div className="text-right text-xs text-charcoal-600">
            <div>+91 98232 43444</div>
            <div>Kalyani Nagar, Pune</div>
          </div>
        </header>

        {/* Hero image */}
        <div className="relative aspect-[16/7] w-full">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes="820px"
            className="object-cover"
          />
          <div className="absolute left-6 top-6 flex gap-2">
            <span className="rounded-full bg-gold-400 px-3 py-1 text-[11px] font-bold uppercase text-charcoal-950">
              {property.deal === "lease" ? "For Lease" : "For Sale"}
            </span>
            <span className="rounded-full bg-charcoal-950/80 px-3 py-1 text-[11px] font-semibold text-white">
              Grade {property.grade}
            </span>
          </div>
        </div>

        {/* Title + price band */}
        <div className="grid grid-cols-3 gap-6 px-10 py-6">
          <div className="col-span-2">
            <h1 className="font-serif text-3xl">{property.title}</h1>
            <p className="mt-1 italic text-charcoal-600">{property.tagline}</p>
            <p className="mt-1 text-sm text-charcoal-500">{property.address}</p>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wide text-charcoal-500">
              {property.deal === "lease" ? "Monthly rent" : "Guide price"}
            </div>
            <div className="font-serif text-2xl text-gold-600">
              {property.deal === "lease"
                ? `${inr(property.rentPerMonthInr)}/mo`
                : inr(property.priceInr)}
            </div>
            <div className="mt-1 text-xs font-semibold text-charcoal-700">
              {property.rentalYieldPct}% gross yield
            </div>
          </div>
        </div>

        {/* Spec grid */}
        <div className="grid grid-cols-4 gap-px border-y border-charcoal-200 bg-charcoal-200 px-0">
          {[
            ["Chargeable", `${property.areaSqft.toLocaleString("en-IN")} sqft`],
            ["Carpet", `${property.carpetSqft.toLocaleString("en-IN")} sqft`],
            ["Floor", property.floor],
            ["Fit-out", property.fitOut],
            ["Rent / sqft", `₹${property.rentPerSqftInr}`],
            ["Capital / sqft", `₹${property.pricePerSqftInr.toLocaleString("en-IN")}`],
            ["Availability", property.availability],
            ["Parking", property.parking],
          ].map(([l, v]) => (
            <div key={l} className="bg-white p-4">
              <div className="text-[10px] uppercase tracking-wide text-charcoal-400">
                {l}
              </div>
              <div className="mt-0.5 font-serif text-sm">{v}</div>
            </div>
          ))}
        </div>

        {/* Description + amenities */}
        <div className="grid grid-cols-3 gap-8 px-10 py-6">
          <div className="col-span-2">
            <h2 className="font-serif text-lg">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
              {property.description}
            </p>
            <h2 className="mt-5 font-serif text-lg">Specification highlights</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-charcoal-700">
              {property.amenities.map((a) => (
                <li key={a} className="flex items-start gap-1.5">
                  <span className="text-gold-600">•</span> {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-lg">Micro-market</h2>
            <div className="mt-2 space-y-3 text-sm text-charcoal-700">
              <div>
                <div className="text-[10px] uppercase tracking-wide text-charcoal-400">
                  Business district
                </div>
                {property.neighborhood.itPark}
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wide text-charcoal-400">
                  Marquee occupiers
                </div>
                {property.neighborhood.anchors.join(", ")}
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wide text-charcoal-400">
                  Connectivity
                </div>
                {property.neighborhood.connectivity.join(", ")}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between border-t-2 border-gold-400 px-10 py-4 text-xs text-charcoal-500">
          <span>NRI-friendly · Title verified · RERA registered</span>
          <span>wa.me/919823243444</span>
        </footer>
      </article>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            background: #fff !important;
          }
          .grain::before {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
