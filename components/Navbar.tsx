"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "./Magnetic";
import CurrencyToggle from "./CurrencyToggle";

const LINKS = [
  { label: "The Map", href: "/#map" },
  { label: "Properties", href: "/properties" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          scrolled
            ? "rounded-full glass mx-4 md:mx-auto md:max-w-6xl py-2.5"
            : ""
        }`}
      >
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5" data-cursor="link">
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-gold-sheen opacity-90" />
            <span className="relative font-serif text-lg font-bold text-charcoal-950">
              S
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-wide text-ivory">
              Sunshine
            </span>
            <span className="text-[10px] uppercase tracking-widest2 text-gold-300/80">
              Properties
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-cursor="link"
              className="group relative text-sm text-ivory/70 transition-colors hover:text-ivory"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <CurrencyToggle compact />
          <Magnetic
            as="a"
            href="/contact"
            cursor="link"
            className="rounded-full bg-gold-sheen px-5 py-2.5 text-sm font-bold text-charcoal-950 shadow-lg shadow-gold-500/20"
          >
            Talk to us
          </Magnetic>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-ivory transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-ivory transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-ivory transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden rounded-3xl glass-strong md:hidden"
          >
            <div className="flex flex-col gap-1 p-6">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-ivory/80 transition-colors hover:bg-charcoal-700/50 hover:text-ivory"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex justify-center">
                <CurrencyToggle />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
