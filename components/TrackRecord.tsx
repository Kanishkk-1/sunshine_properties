"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";
import { BUILDINGS } from "@/lib/buildings";
import { ZONES } from "@/lib/zones";
import { FIRM } from "@/lib/contact";

const STATS = [
  { to: FIRM.experienceYears, suffix: "", label: "Years in East Pune" },
  { to: BUILDINGS.length, suffix: "+", label: "Buildings we cover" },
  { to: ZONES.length, suffix: "", label: "Key commercial hubs" },
  { to: 2, suffix: "", label: "Resi & commercial" },
];

export default function TrackRecord() {
  return (
    <section className="relative overflow-hidden border-y border-gold-400/10 bg-charcoal-900 py-20">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
            Our track record
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-bold leading-tight text-ivory sm:text-4xl">
            {FIRM.experienceYears} years of East Pune, in numbers
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <div className="font-serif text-4xl font-bold text-gold-300 sm:text-5xl">
                <Counter
                  to={s.to}
                  decimals={0}
                  suffix={s.suffix}
                />
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-widest text-ivory/50">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
