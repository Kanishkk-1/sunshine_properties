"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/content";

/**
 * NRI testimonials / case studies carousel. Social proof is the single biggest
 * conversion lever for remote buyers.
 */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const go = (dir: number) =>
    setI((p) => (p + dir + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="stories" className="relative overflow-hidden bg-charcoal-900 py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <span className="text-xs uppercase tracking-widest2 text-gold-300">
            Client stories
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight text-ivory sm:text-5xl">
            Investors abroad,
            <span className="text-gold-gradient"> earning back home.</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mx-auto max-w-3xl font-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-8 flex flex-col items-center gap-1">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-sheen text-2xl">
                  {t.flag}
                </div>
                <div className="mt-2 font-semibold text-ivory">{t.name}</div>
                <div className="text-sm text-ivory/55">
                  {t.role} · {t.location}
                </div>
                <div className="mt-2 rounded-full border border-gold-400/20 bg-gold-400/5 px-4 py-1 text-xs text-gold-200">
                  {t.dealHighlight}
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            data-cursor="link"
            aria-label="Previous story"
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-ivory transition-transform hover:scale-110"
          >
            ‹
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Story ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === i ? "w-6 bg-gold-400" : "w-2 bg-ivory/25"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            data-cursor="link"
            aria-label="Next story"
            className="flex h-11 w-11 items-center justify-center rounded-full glass text-ivory transition-transform hover:scale-110"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
