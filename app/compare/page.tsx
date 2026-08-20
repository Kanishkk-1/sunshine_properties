"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Price from "@/components/Price";
import SaveButton from "@/components/SaveButton";
import { useShortlist } from "@/components/ShortlistProvider";
import { PROPERTIES } from "@/lib/properties";

export default function ComparePage() {
  const { ids } = useShortlist();
  const selected = PROPERTIES.filter((p) => ids.includes(p.id));

  const rows: { label: string; render: (p: (typeof PROPERTIES)[number]) => React.ReactNode }[] = [
    { label: "Deal", render: (p) => (p.deal === "lease" ? "For Lease" : "For Sale") },
    { label: "Type", render: (p) => p.type },
    { label: "Grade", render: (p) => `Grade ${p.grade}` },
    { label: "Zone", render: (p) => p.zoneName },
    {
      label: "Rent / month",
      render: (p) => <Price inr={p.rentPerMonthInr} />,
    },
    {
      label: "Asset value",
      render: (p) => <Price inr={p.priceInr} />,
    },
    { label: "Rent / sqft", render: (p) => `₹${p.rentPerSqftInr}` },
    {
      label: "Gross yield",
      render: (p) => <span className="text-gold-300">{p.rentalYieldPct}%</span>,
    },
    { label: "Chargeable area", render: (p) => `${p.areaSqft.toLocaleString("en-IN")} sqft` },
    { label: "Carpet area", render: (p) => `${p.carpetSqft.toLocaleString("en-IN")} sqft` },
    { label: "Floor", render: (p) => p.floor },
    { label: "Fit-out", render: (p) => p.fitOut },
    { label: "Availability", render: (p) => p.availability },
    { label: "Parking", render: (p) => p.parking },
    {
      label: "To airport",
      render: (p) => `${p.neighborhood.commuteAirportMin} min`,
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-[70svh] pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <span className="text-xs uppercase tracking-widest2 text-gold-300">
              Side by side
            </span>
            <h1 className="mt-3 font-serif text-4xl text-ivory sm:text-5xl">
              Compare your shortlist
            </h1>
            <p className="mt-3 max-w-xl text-ivory/55">
              A clear, numbers-first view so you can weigh yield, ticket size and
              location at a glance.
            </p>
          </div>

          {selected.length === 0 ? (
            <div className="rounded-3xl glass-strong p-14 text-center">
              <p className="font-serif text-2xl text-ivory">
                Your shortlist is empty
              </p>
              <p className="mx-auto mt-2 max-w-md text-ivory/55">
                Tap the heart on any space to save it here, then compare up to
                several side by side.
              </p>
              <Link
                href="/#portfolio"
                className="mt-6 inline-block rounded-full bg-gold-sheen px-7 py-3 text-sm font-semibold text-charcoal-950"
              >
                Browse the portfolio
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto pb-4">
              <table className="w-full min-w-[640px] border-separate border-spacing-x-4">
                <thead>
                  <tr>
                    <th className="w-40" />
                    {selected.map((p) => (
                      <th key={p.id} className="align-top">
                        <motion.div
                          layout
                          className="overflow-hidden rounded-2xl bg-charcoal-800 text-left"
                        >
                          <div className="relative aspect-[4/3] w-full">
                            <Image
                              src={p.images[0]}
                              alt={p.title}
                              fill
                              sizes="240px"
                              className="object-cover"
                            />
                            <div className="absolute right-2 top-2">
                              <SaveButton id={p.id} />
                            </div>
                          </div>
                          <div className="p-4">
                            <p className="font-serif text-lg text-ivory">
                              {p.title}
                            </p>
                            <Link
                              href={`/spaces/${p.id}`}
                              className="mt-1 inline-block text-xs text-gold-300 hover:underline"
                            >
                              View details →
                            </Link>
                          </div>
                        </motion.div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={row.label}>
                      <td className="py-3 text-xs uppercase tracking-wide text-ivory/40">
                        {row.label}
                      </td>
                      {selected.map((p) => (
                        <td
                          key={p.id}
                          className={`rounded-xl px-4 py-3 text-sm text-ivory/85 ${
                            i % 2 === 0 ? "bg-charcoal-900/60" : ""
                          }`}
                        >
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
