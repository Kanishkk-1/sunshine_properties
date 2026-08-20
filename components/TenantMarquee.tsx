"use client";

import { useReducedMotion } from "framer-motion";

// Marquee occupiers already anchored across East Pune's business belt.
const BRANDS = [
  "Barclays",
  "Accenture",
  "Credit Suisse",
  "Amazon",
  "Mastercard",
  "Vodafone",
  "John Deere",
  "Zara",
  "PVR",
  "Amdocs",
  "Allstate",
  "H&M",
  "Delhivery",
  "Shoppers Stop",
];

/**
 * An infinite, GPU-friendly marquee of marquee occupiers. Duplicated track for
 * a seamless loop; pauses on hover; freezes under reduced-motion.
 */
export default function TenantMarquee() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Marquee occupiers across East Pune"
      className="relative border-y border-gold-400/10 bg-charcoal-900/60 py-8"
    >
      <p className="mb-5 text-center text-[11px] uppercase tracking-widest2 text-ivory/40">
        The companies who already call East Pune work
      </p>

      <div className="group relative overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-charcoal-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-charcoal-950 to-transparent" />

        <div
          className="flex w-max gap-14 whitespace-nowrap will-change-transform"
          style={
            reduce
              ? undefined
              : {
                  animation: "sp-marquee 38s linear infinite",
                }
          }
        >
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="font-serif text-2xl text-ivory/35 transition-colors hover:text-gold-300"
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes sp-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .group:hover div[style] {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
