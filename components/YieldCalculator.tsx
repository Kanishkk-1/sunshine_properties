"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Price from "./Price";
import type { Property } from "@/lib/properties";

/**
 * Investment / ROI calculator for a commercial space. Shows monthly and annual
 * rental income, gross yield, and a projected asset value at an appreciation
 * rate the investor can dial in. Numbers update live and are currency-aware.
 */
export default function YieldCalculator({ property }: { property: Property }) {
  const [apprec, setApprec] = useState(8); // % annual appreciation
  const [years, setYears] = useState(5);

  const annualRent = property.rentPerMonthInr * 12;
  const grossYield = (annualRent / property.priceInr) * 100;
  const projectedValue = property.priceInr * Math.pow(1 + apprec / 100, years);
  const capitalGain = projectedValue - property.priceInr;
  const totalRentOverHorizon = annualRent * years;
  const totalReturn = capitalGain + totalRentOverHorizon;
  const totalReturnPct = (totalReturn / property.priceInr) * 100;

  return (
    <div className="overflow-hidden rounded-3xl glass-strong">
      <div className="border-b border-gold-400/10 p-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-sheen text-sm text-charcoal-950">
            %
          </span>
          <h3 className="font-serif text-xl text-ivory">Investment calculator</h3>
        </div>
        <p className="mt-2 text-sm text-ivory/55">
          A working view of what this asset could return, on rent today and on
          value tomorrow.
        </p>
      </div>

      <div className="grid gap-px bg-gold-400/10 sm:grid-cols-3">
        {[
          {
            l: "Monthly income",
            node: <Price inr={property.rentPerMonthInr} />,
          },
          { l: "Annual income", node: <Price inr={annualRent} /> },
          {
            l: "Gross yield",
            node: (
              <span className="text-gold-300">{grossYield.toFixed(1)}% p.a.</span>
            ),
          },
        ].map((s) => (
          <div key={s.l} className="bg-charcoal-900 p-5">
            <div className="text-[11px] uppercase tracking-wide text-ivory/40">
              {s.l}
            </div>
            <div className="mt-1 font-serif text-xl text-ivory">{s.node}</div>
          </div>
        ))}
      </div>

      <div className="space-y-6 p-6">
        {/* appreciation slider */}
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-ivory/60">Expected appreciation</span>
            <span className="font-semibold text-gold-300">{apprec}% / yr</span>
          </div>
          <input
            type="range"
            min={4}
            max={14}
            step={0.5}
            value={apprec}
            onChange={(e) => setApprec(Number(e.target.value))}
            className="accent-gold-400 w-full"
            aria-label="Expected annual appreciation"
          />
        </div>

        {/* horizon slider */}
        <div>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-ivory/60">Holding period</span>
            <span className="font-semibold text-gold-300">{years} years</span>
          </div>
          <input
            type="range"
            min={3}
            max={15}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="accent-gold-400 w-full"
            aria-label="Holding period in years"
          />
        </div>

        {/* projected outcome */}
        <motion.div
          key={`${apprec}-${years}`}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          className="rounded-2xl border border-gold-400/20 bg-charcoal-900/60 p-5"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-ivory/60">
              Projected value in {years} yrs
            </span>
            <span className="font-serif text-2xl text-gold-300">
              <Price inr={projectedValue} />
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-ivory/10 pt-4 text-sm">
            <div>
              <div className="text-[11px] uppercase tracking-wide text-ivory/40">
                Rental income
              </div>
              <div className="mt-0.5 font-semibold text-ivory">
                <Price inr={totalRentOverHorizon} />
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-ivory/40">
                Total return
              </div>
              <div className="mt-0.5 font-semibold text-gold-300">
                +{totalReturnPct.toFixed(0)}%
              </div>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-[11px] text-ivory/35">
          Indicative only. Not investment advice. Figures exclude taxes, fees and
          void periods.
        </p>
      </div>
    </div>
  );
}
