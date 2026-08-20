"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ImmersiveGallery from "./ImmersiveGallery";
import Price from "./Price";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Counter from "./Counter";
import YieldCalculator from "./YieldCalculator";
import SaveButton from "./SaveButton";
import type { Property } from "@/lib/properties";
import { buildingWhatsAppMessage, whatsappHref } from "@/lib/contact";

export default function PropertyDetail({ property }: { property: Property }) {
  const isLease = property.deal === "lease";
  const wa = whatsappHref(
    buildingWhatsAppMessage(property.title, property.zoneName)
  );
  const specs = [
    { label: "Chargeable area", value: `${property.areaSqft.toLocaleString("en-IN")} sqft` },
    { label: "Carpet area", value: `${property.carpetSqft.toLocaleString("en-IN")} sqft` },
    { label: "Floor", value: property.floor },
    { label: "Building grade", value: `Grade ${property.grade}` },
    { label: "Fit-out", value: property.fitOut },
    { label: "Availability", value: property.availability },
    { label: property.footfall ? "Footfall" : "Capacity", value: property.footfall ?? property.capacity ?? "On request" },
    { label: "Parking", value: property.parking },
    { label: "Space type", value: property.type },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-6 pb-4 pt-2 text-sm text-ivory/45">
          <Link href="/" className="hover:text-ivory">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/#portfolio" className="hover:text-ivory">
            Spaces
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gold-300">{property.title}</span>
        </div>

        <ImmersiveGallery images={property.images} title={property.title} />

        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
            {/* LEFT: story + specs + neighbourhood */}
            <div>
              <Reveal>
                <span className="text-xs uppercase tracking-widest2 text-gold-300">
                  {property.zoneName} | {property.type}
                </span>
                <h1 className="mt-3 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
                  {property.title}
                </h1>
                <p className="mt-2 text-lg italic text-ivory/60">
                  {property.tagline}
                </p>
                <p className="mt-1 text-sm text-ivory/45">{property.address}</p>
                <p className="mt-6 max-w-2xl text-ivory/70">
                  {property.description}
                </p>
              </Reveal>

              {/* Specs */}
              <Reveal className="mt-10">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-gold-400/10 sm:grid-cols-3">
                  {specs.map((s) => (
                    <div key={s.label} className="bg-charcoal-900 p-5">
                      <div className="text-[11px] uppercase tracking-wide text-ivory/40">
                        {s.label}
                      </div>
                      <div className="mt-1 font-serif text-lg text-ivory">
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Amenities */}
              <Reveal className="mt-12">
                <h2 className="font-serif text-2xl text-ivory">Specification highlights</h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {property.amenities.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-gold-400/20 bg-charcoal-800/60 px-4 py-2 text-sm text-ivory/75"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Investment calculator */}
              <Reveal className="mt-14">
                <YieldCalculator property={property} />
              </Reveal>

              {/* Micro-market / occupiers */}
              <Reveal className="mt-14">
                <h2 className="font-serif text-2xl text-ivory">
                  The micro-market
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <NeighbourCard
                    icon="🏢"
                    title="Business district"
                    lines={[property.neighborhood.itPark]}
                  />
                  <NeighbourCard
                    icon="✈️"
                    title="Airport"
                    lines={[`${property.neighborhood.commuteAirportMin} min drive`]}
                  />
                  <NeighbourCard
                    icon="🏦"
                    title="Marquee occupiers"
                    lines={property.neighborhood.anchors}
                  />
                  <NeighbourCard
                    icon="🚇"
                    title="Connectivity"
                    lines={property.neighborhood.connectivity}
                  />
                </div>
              </Reveal>

              {/* 360 placeholder */}
              <Reveal className="mt-14">
                <div className="relative flex aspect-[16/7] items-center justify-center overflow-hidden rounded-3xl glass-strong text-center">
                  <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
                  <div className="relative">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold-sheen text-2xl text-charcoal-950">
                      ◑
                    </div>
                    <p className="font-serif text-2xl text-ivory">
                      Take the 360° virtual walkthrough
                    </p>
                    <p className="mt-1 text-sm text-ivory/55">
                      Inspect the floor, the frontage and the views from anywhere
                      in the world.
                    </p>
                    <button
                      data-cursor="link"
                      className="mt-5 rounded-full border border-gold-400/40 px-6 py-2.5 text-sm text-gold-200 transition-colors hover:bg-gold-400/10"
                    >
                      Launch walkthrough
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT: sticky sales panel */}
            <div className="lg:relative">
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:sticky lg:top-28"
              >
                <div className="glass-strong rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                        isLease
                          ? "bg-gold-sheen text-charcoal-950"
                          : "border border-gold-400/40 text-gold-200"
                      }`}
                    >
                      {isLease ? "For Lease" : "For Sale"}
                    </span>
                    <span className="text-[11px] font-semibold text-gold-200">
                      {property.rentalYieldPct}% gross yield
                    </span>
                  </div>

                  <div className="mt-4 text-[11px] uppercase tracking-wide text-ivory/45">
                    {isLease ? "Monthly rent" : "Guide price"}
                  </div>
                  <div className="mt-1 font-serif text-4xl text-gold-300">
                    <Price inr={isLease ? property.rentPerMonthInr : property.priceInr} />
                    {isLease && (
                      <span className="text-base font-normal text-ivory/50"> /mo</span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-ivory/60">
                    <span>
                      ₹{property.rentPerSqftInr}/sqft rent
                    </span>
                    <span>
                      ₹{property.pricePerSqftInr.toLocaleString("en-IN")}/sqft capital
                    </span>
                  </div>

                  <div className="my-6 hairline" />

                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[
                      [property.areaSqft.toLocaleString("en-IN"), "Sqft"],
                      [`Grade ${property.grade}`, "Building"],
                      [property.floor.split(" ")[0], "Floor"],
                    ].map(([v, l]) => (
                      <div key={l}>
                        <div className="font-serif text-lg text-ivory">{v}</div>
                        <div className="text-[10px] uppercase tracking-wide text-ivory/40">
                          {l}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-col gap-3">
                    <Magnetic
                      as="a"
                      href={wa}
                      cursor="link"
                      className="w-full rounded-full bg-[#25D366] px-6 py-3.5 text-center text-sm font-bold text-white"
                    >
                      WhatsApp for clear insights
                    </Magnetic>
                    <Link
                      href="/contact"
                      data-cursor="link"
                      className="w-full rounded-full border border-ivory/20 px-6 py-3.5 text-center text-sm font-bold text-ivory transition-colors hover:bg-ivory/5"
                    >
                      Contact us
                    </Link>
                    <SaveButton id={property.id} variant="full" className="w-full" />
                    <a
                      href={`/spaces/${property.id}/brochure`}
                      data-cursor="link"
                      className="w-full rounded-full border border-gold-400/30 px-6 py-3 text-center text-sm font-medium text-gold-200 transition-colors hover:bg-gold-400/10"
                    >
                      Download brochure (PDF)
                    </a>
                  </div>

                  <p className="mt-5 text-center text-xs text-ivory/40">
                    Pricing & photos confirmed personally — ask for clear insights
                  </p>
                </div>

                {/* mini trust stat */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-3xl glass p-5 text-center">
                    <div className="font-serif text-2xl text-gold-300">
                      <Counter to={property.rentalYieldPct} decimals={1} suffix="%" />
                    </div>
                    <div className="text-xs text-ivory/50">gross yield p.a.</div>
                  </div>
                  <div className="rounded-3xl glass p-5 text-center">
                    <div className="font-serif text-2xl text-gold-300">
                      <Counter to={property.neighborhood.commuteAirportMin} /> min
                    </div>
                    <div className="text-xs text-ivory/50">to airport</div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function NeighbourCard({
  icon,
  title,
  lines,
}: {
  icon: string;
  title: string;
  lines: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-gold-400/10 bg-charcoal-900/60 p-5"
    >
      <div className="mb-2 text-2xl">{icon}</div>
      <div className="text-[11px] uppercase tracking-wide text-gold-300/70">
        {title}
      </div>
      <div className="mt-1 space-y-0.5">
        {lines.map((l) => (
          <p key={l} className="text-sm text-ivory/75">
            {l}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
