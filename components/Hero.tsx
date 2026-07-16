"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";
import Counter from "./Counter";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax + fade as you scroll away from the hero.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden"
    >
      {/* Ken Burns backdrop */}
      <motion.div
        style={{ y: imgY, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="animate-kenburns absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80"
            alt="East Pune commercial skyline at golden hour"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* Cinematic grade overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/40 to-charcoal-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 via-transparent to-charcoal-950/50" />
        <div className="absolute inset-0 bg-radial-glow" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-6 text-xs uppercase tracking-widest2 text-gold-300/90"
        >
          East Pune | Offices | Retail | Malls | Warehousing
        </motion.p>

        <h1 className="font-serif text-5xl font-medium leading-[1.05] text-ivory sm:text-6xl md:text-7xl lg:text-8xl">
          {["Own commercial", "the ", "addresses that work."].map((line, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1,
                delay: 0.5 + i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block"
            >
              {i === 1 ? (
                <>
                  addresses that <span className="italic text-gold-gradient">work.</span>
                </>
              ) : i === 2 ? null : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mx-auto mt-7 max-w-xl text-base text-ivory/70 sm:text-lg"
        >
          Grade A offices, high-street retail, mall anchors and warehousing
          across Kharadi, Viman Nagar and beyond, leased and sold for investors
          who want income, not just an address.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Magnetic
            as="a"
            href="#map"
            cursor="link"
            className="rounded-full bg-gold-sheen px-8 py-4 text-sm font-semibold text-charcoal-950 shadow-xl shadow-gold-500/25"
          >
            Explore the map
          </Magnetic>
          <Magnetic
            as="a"
            href="#portfolio"
            cursor="link"
            className="rounded-full border border-ivory/25 px-8 py-4 text-sm font-semibold text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/5"
          >
            View the portfolio
          </Magnetic>
        </motion.div>

        {/* Trust stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-ivory/10 pt-6"
        >
          {[
            { v: <Counter to={2.4} decimals={1} prefix="" suffix="M" />, l: "Sqft transacted" },
            { v: <Counter to={9} suffix="%" />, l: "Avg. rental yield" },
            { v: <Counter to={17} suffix="+" />, l: "Countries of NRIs" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-2xl text-gold-300 sm:text-3xl">
                {s.v}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-widest text-ivory/50">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest2 text-ivory/50">
            Scroll
          </span>
          <div className="flex h-10 w-6 justify-center rounded-full border border-ivory/30 p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-1 rounded-full bg-gold-300"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
