"use client";

import Reveal from "./Reveal";
import Globe from "./Globe";
import TimezoneCallback from "./TimezoneCallback";
import RemoteBuyingTimeline from "./RemoteBuyingTimeline";
import CurrencyToggle from "./CurrencyToggle";

/**
 * The NRI investor trust layer: a globe of where our investors live, a live
 * currency toggle, a timezone-aware callback and the remote-buying timeline.
 * Trust, built into the design rather than bolted on.
 */
export default function NRISection() {
  return (
    <section id="nri" className="relative overflow-hidden bg-charcoal-900 py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-16 text-center">
          <span className="text-xs uppercase tracking-widest2 text-gold-300">
            The NRI trust layer
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight text-ivory sm:text-5xl">
            Own an income asset in India,
            <span className="text-gold-gradient"> from anywhere in the world.</span>
          </h2>
        </Reveal>

        {/* Top row: globe + currency */}
        <div className="mb-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <Globe />
              <p className="mt-6 text-center text-sm text-ivory/55">
                Investors from <span className="text-gold-300">17+ countries</span>{" "}
                already earn rent from an East Pune commercial address.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass rounded-3xl p-8">
              <h3 className="font-serif text-2xl text-ivory">
                See every price in your currency
              </h3>
              <p className="mt-3 text-ivory/60">
                No mental math, no surprises. Flip between ₹, $, £ and AED and
                every rent, price and yield on the site updates instantly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CurrencyToggle />
                <span className="text-sm text-ivory/45">Try it, it&apos;s live.</span>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-ivory/10 pt-6 text-center">
                {[
                  ["7-10%", "Gross yields"],
                  ["Title", "Verified & RERA"],
                  ["End-to-end", "Leasing managed"],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="font-serif text-2xl text-gold-300">{v}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-wide text-ivory/50">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom row: timeline + timezone callback */}
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-8 font-serif text-2xl text-ivory">
              Your journey, from screen to signed lease
            </h3>
            <RemoteBuyingTimeline />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="lg:sticky lg:top-28">
              <TimezoneCallback />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
