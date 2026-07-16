"use client";

import Link from "next/link";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-400/10 bg-charcoal-950 pt-20">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 pb-16 md:flex-row md:items-end">
            <div className="max-w-md">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-sheen font-serif text-lg font-bold text-charcoal-950">
                  S
                </span>
                <span className="font-serif text-2xl text-ivory">
                  Sunshine Commercial
                </span>
              </div>
              <p className="text-ivory/55">
                Grade A offices, retail, malls and warehousing across East Pune.
                Leased and sold to investors and occupiers, from anywhere in the
                world.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm">
              <div className="flex flex-col gap-3">
                <span className="mb-1 text-xs uppercase tracking-widest text-gold-300/70">
                  Explore
                </span>
                <Link href="/#map" className="text-ivory/60 hover:text-ivory">
                  The East Pune Map
                </Link>
                <Link href="/#portfolio" className="text-ivory/60 hover:text-ivory">
                  Portfolio
                </Link>
                <Link href="/insights" className="text-ivory/60 hover:text-ivory">
                  Insights
                </Link>
                <Link href="/team" className="text-ivory/60 hover:text-ivory">
                  About & team
                </Link>
                <Link href="/#nri" className="text-ivory/60 hover:text-ivory">
                  Invest from abroad
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <span className="mb-1 text-xs uppercase tracking-widest text-gold-300/70">
                  Reach us
                </span>
                <a href="tel:+912012345678" className="text-ivory/60 hover:text-ivory">
                  +91 20 1234 5678
                </a>
                <a
                  href="mailto:care@sunshineproperties.in"
                  className="text-ivory/60 hover:text-ivory"
                >
                  care@sunshineproperties.in
                </a>
                <span className="text-ivory/60">Kharadi, Pune 411014</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="hairline" />

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-ivory/40 md:flex-row">
          <p>© {new Date().getFullYear()} Sunshine Commercial. Crafted with care in Pune.</p>
          <div className="flex gap-6">
            <span className="hover:text-ivory/70">Privacy</span>
            <span className="hover:text-ivory/70">Terms</span>
            <span className="hover:text-ivory/70">RERA</span>
          </div>
        </div>
      </div>

      {/* Oversized wordmark watermark */}
      <div className="pointer-events-none select-none overflow-hidden">
        <p className="translate-y-8 text-center font-serif text-[16vw] font-black leading-none text-ivory/[0.03]">
          SUNSHINE
        </p>
      </div>
    </footer>
  );
}
