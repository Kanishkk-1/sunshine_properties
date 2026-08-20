"use client";

import EastPuneMap from "./EastPuneMap";
import Reveal from "./Reveal";

interface Props {
  onZoneSelect: (zoneId: string) => void;
}

export default function MapSection({ onZoneSelect }: Props) {
  return (
    <section id="map" className="relative bg-charcoal-950 py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
            The signature
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl md:text-6xl">
            New to East Pune&apos;s business belt?
            <span className="text-gold-gradient"> Let the map brief you.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-ivory/60">
            Hover a hub for building counts and character. Tap to open that
            corridor&apos;s list — then contact us for clear insights on any
            space.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <EastPuneMap onZoneSelect={onZoneSelect} />
        </Reveal>
      </div>
    </section>
  );
}
