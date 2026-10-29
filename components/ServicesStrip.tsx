"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { whatsappHref } from "@/lib/contact";

const NEW_BOOKING_MSG =
  "Hi Sanjay, I'm interested in *new bookings / new project launches* in Pune. Please share current pre-launch options and clear insights.";

interface Service {
  title: string;
  tags: string;
  copy: string;
  href: string;
  external?: boolean;
  cta: string;
}

const SERVICES: Service[] = [
  {
    title: "New Booking",
    tags: "Pre-launch · New projects",
    copy: "First access to new launches and under-construction bookings across Pune, with honest guidance on the right buy.",
    href: whatsappHref(NEW_BOOKING_MSG),
    external: true,
    cta: "Enquire on WhatsApp",
  },
  {
    title: "Rental",
    tags: "Rent · Lease",
    copy: "Ready-to-move homes and offices for rent and lease across East Pune's prime hubs.",
    href: "/properties?deal=lease",
    cta: "Browse rentals",
  },
  {
    title: "Resale",
    tags: "Ready · Resale",
    copy: "Verified resale homes and commercial spaces available for immediate purchase.",
    href: "/properties?deal=sale",
    cta: "Browse resale",
  },
  {
    title: "Buy · Sell · Lease",
    tags: "Full-service advisory",
    copy: "End-to-end advisory whether you're buying, selling or leasing — residential and commercial, all over Pune.",
    href: "/properties",
    cta: "See all properties",
  },
];

export default function ServicesStrip() {
  return (
    <section id="services" className="relative bg-charcoal-950 py-24">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <span className="text-xs uppercase tracking-widest2 text-gold-300">
            How we help
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
            Buy, sell, rent or lease —
            <span className="text-gold-gradient"> handled end to end.</span>
          </h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Buy", "Sell", "Lease", "Rental", "Resale", "New Booking"].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-gold-400/25 px-4 py-1.5 text-sm font-semibold uppercase text-ivory/70"
                >
                  {t}
                </span>
              )
            )}
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* NRI highlight card */}
          <Reveal className="lg:row-span-2">
            <a
              href="#nri"
              className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gold-400/30 bg-gold-sheen p-8 text-charcoal-950 transition-transform hover:-translate-y-1"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-charcoal-950/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                  ★ NRI Specialists
                </span>
                <h3 className="mt-6 font-serif text-3xl font-bold leading-tight">
                  Buying from abroad?
                </h3>
                <p className="mt-4 text-charcoal-950/80">
                  Our dedicated NRI desk handles everything remotely — currency,
                  timezone-friendly calls, documentation and a guided
                  remote-buying journey end to end.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
                Explore the NRI desk
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </Reveal>

          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={0.05 * (i + 1)}>
              <ServiceCard service={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const inner = (
    <>
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-300/80">
          {service.tags}
        </span>
        <h3 className="mt-3 font-serif text-2xl font-bold text-ivory">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ivory/60">
          {service.copy}
        </p>
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-300 group-hover:text-gold-200">
        {service.cta}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </>
  );

  const cls =
    "group flex h-full flex-col justify-between rounded-3xl border border-gold-400/15 bg-charcoal-900 p-7 transition-transform hover:-translate-y-1 hover:border-gold-400/40";

  if (service.external) {
    return (
      <a href={service.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={service.href} className={cls}>
      {inner}
    </Link>
  );
}
