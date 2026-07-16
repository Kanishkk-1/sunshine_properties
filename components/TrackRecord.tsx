"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";

const STATS = [
  { to: 3.2, decimals: 1, suffix: "M+", label: "Sqft advised" },
  { to: 640, prefix: "₹", suffix: " Cr", label: "Deals closed" },
  { to: 220, suffix: "+", label: "NRI clients served" },
  { to: 40, suffix: "+", label: "Marquee tenants placed" },
];

/**
 * Track-record wall: hard numbers that build instant credibility with a
 * first-time visitor, especially an investor sizing up the firm.
 */
export default function TrackRecord() {
  return (
    <section className="relative overflow-hidden border-y border-gold-400/10 bg-charcoal-900 py-20">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs uppercase tracking-widest2 text-gold-300">
            Our track record
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight text-ivory sm:text-4xl">
            Two decades of East Pune, in numbers
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <div className="font-serif text-4xl text-gold-300 sm:text-5xl">
                <Counter
                  to={s.to}
                  decimals={s.decimals ?? 0}
                  prefix={s.prefix ?? ""}
                  suffix={s.suffix ?? ""}
                />
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-ivory/50">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
