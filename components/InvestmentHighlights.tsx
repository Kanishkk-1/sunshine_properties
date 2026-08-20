"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";
import TiltCard from "./TiltCard";

const HIGHLIGHTS = [
  {
    icon: "📈",
    stat: <Counter to={9} suffix="%" />,
    label: "Gross rental yields",
    body: "East Pune commercial rents outpace residential many times over, for the same ticket size.",
  },
  {
    icon: "🏗️",
    stat: <Counter to={35} suffix="M+" />,
    label: "Sqft of Grade A stock",
    body: "A deep, liquid office and retail market anchored by global occupiers and IT / SEZ demand.",
  },
  {
    icon: "✈️",
    stat: <Counter to={8} suffix=" min" />,
    label: "To Pune airport",
    body: "The best hubs sit minutes from the airport and the upcoming metro, driving tenant demand.",
  },
  {
    icon: "🛡️",
    stat: "RERA",
    label: "Every asset, verified",
    body: "Title, approvals and existing leases are diligenced before a single rupee changes hands.",
  },
];

/**
 * "Why East Pune commercial" — an investment-thesis band with animated stats
 * and tilt cards. Speaks to the yield-and-growth mindset of commercial buyers.
 */
export default function InvestmentHighlights() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-24">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <span className="text-xs uppercase tracking-widest2 text-gold-300">
            The investment case
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
            Why smart money is moving
            <span className="text-gold-gradient"> to East Pune.</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <TiltCard
                className="h-full rounded-3xl bg-charcoal-800/80 p-7"
                max={8}
                glare={false}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal-900 text-2xl">
                  {h.icon}
                </div>
                <div className="font-serif text-3xl text-gold-300">{h.stat}</div>
                <div className="mt-1 text-sm font-semibold text-ivory">
                  {h.label}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">
                  {h.body}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
