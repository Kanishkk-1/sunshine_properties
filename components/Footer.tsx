"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import { FIRM, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-400/10 bg-charcoal-950 pt-20">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 pb-16 md:flex-row md:items-end">
            <div className="max-w-md">
              <div className="mb-5 flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gold-400/30">
                  <Image
                    src={FIRM.ownerImage}
                    alt={FIRM.owner}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <span className="font-serif text-2xl font-bold text-ivory">
                    {FIRM.name}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-300/80">
                    {FIRM.owner} · {FIRM.experienceYears} yrs
                  </p>
                </div>
              </div>
              <p className="text-ivory/55">
                Residential & commercial property across East Pune — Viman
                Nagar, Kalyani Nagar, Kharadi, Magarpatta, Koregaon Park, DP
                Road and Camp. Contact us for clear insights on every listing.
              </p>
              <SocialLinks className="mt-6" />
            </div>

            <div className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm sm:grid-cols-3">
              <div className="flex flex-col gap-3">
                <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-300/70">
                  Services
                </span>
                <a
                  href={whatsappHref(
                    "Hi Sanjay, I'm interested in *new bookings / new project launches* in Pune. Please share current options."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 hover:text-ivory"
                >
                  New Booking
                </a>
                <Link href="/properties?deal=lease" className="text-ivory/60 hover:text-ivory">
                  Rental
                </Link>
                <Link href="/properties?deal=sale" className="text-ivory/60 hover:text-ivory">
                  Resale
                </Link>
                <Link href="/properties" className="text-ivory/60 hover:text-ivory">
                  Buy · Sell · Lease
                </Link>
                <Link href="/#nri" className="text-gold-300/80 hover:text-gold-200">
                  NRI Desk
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-300/70">
                  Explore
                </span>
                <Link href="/#map" className="text-ivory/60 hover:text-ivory">
                  The Map
                </Link>
                <Link href="/properties" className="text-ivory/60 hover:text-ivory">
                  Properties
                </Link>
                <Link href="/insights" className="text-ivory/60 hover:text-ivory">
                  Insights
                </Link>
                <Link href="/team" className="text-ivory/60 hover:text-ivory">
                  About
                </Link>
                <Link href="/contact" className="text-ivory/60 hover:text-ivory">
                  Contact
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-300/70">
                  Reach us
                </span>
                <a
                  href={`tel:+${FIRM.phoneE164}`}
                  className="font-semibold text-ivory/60 hover:text-ivory"
                >
                  {FIRM.phoneDisplay}
                </a>
                <a
                  href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 hover:text-ivory"
                >
                  WhatsApp Sanjay
                </a>
                <address className="max-w-[16rem] not-italic leading-relaxed text-ivory/50">
                  {FIRM.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1 block text-ivory/40">
                    {FIRM.landmark}
                  </span>
                </address>
                <a
                  href={FIRM.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-300/80 hover:text-gold-200"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="hairline" />

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-xs text-ivory/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} {FIRM.name}. Kalyani Nagar, Pune.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-ivory/70">
              Contact
            </Link>
            <a
              href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ivory/70"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
