"use client";

import Image from "next/image";
import Link from "next/link";
import { FIRM, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";
import Reveal from "./Reveal";

/** Principal / owner introduction on the home page. */
export default function OwnerSection() {
  return (
    <section id="principal" className="relative overflow-hidden border-y border-gold-400/10 bg-charcoal-900 py-24">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
            <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-3xl border border-gold-400/20 sm:w-64 lg:mx-0 lg:w-full">
              <Image
                src={FIRM.ownerImage}
                alt={`${FIRM.owner}, ${FIRM.ownerTitle}`}
                fill
                sizes="280px"
                className="object-cover object-top"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
                Meet the principal
              </span>
              <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl">
                {FIRM.owner}
              </h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-gold-300">
                {FIRM.ownerTitle}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/60">
                {FIRM.experienceYears} years advising on residential and
                commercial property across East Pune — from Kalyani Nagar and
                Viman Nagar to Kharadi, Magarpatta, Koregaon Park and beyond.
                Based at Hermes Paras Society, Kalyani Nagar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white"
                >
                  WhatsApp {FIRM.owner}
                </a>
                <Link
                  href="/contact"
                  data-cursor="link"
                  className="rounded-full border border-gold-400/30 px-6 py-3 text-sm font-bold text-ivory hover:bg-gold-400/10"
                >
                  Visit / contact
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
