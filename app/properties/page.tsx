import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertiesExplorer from "@/components/PropertiesExplorer";
import { BUILDINGS } from "@/lib/buildings";
import { FIRM } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Properties for Rent & Sale in Pune | Commercial & Residential",
  description:
    "Browse commercial buildings for lease & sale across Pune — Kharadi, Magarpatta, Viman Nagar, Koregaon Park & more. Sunshine Properties specialises in NRI clients, corporate offices and residential rent/sale all over Pune.",
  keywords: [
    "properties in Pune",
    "commercial office lease Pune",
    "office for sale Pune",
    "NRI property Pune",
    "residential rent Pune",
    "Kharadi office",
    "Magarpatta commercial",
    "Sunshine Properties",
  ],
  openGraph: {
    title: "Properties | Sunshine Properties Pune",
    description:
      "Corporate offices (leasing & sales) and residential rent/sale across Pune. NRI specialists.",
    type: "website",
  },
};

export default function PropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <header className="mb-10 max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-widest2 text-gold-300">
              Properties
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl md:text-6xl">
              Find your next
              <span className="text-gold-gradient"> property in Pune</span>
            </h1>
            <p className="mt-4 text-lg text-ivory/70">
              {BUILDINGS.length}+ commercial buildings on our working list —
              plus residential rent &amp; sale support all over Pune.{" "}
              {FIRM.name} specialises in{" "}
              <strong className="font-bold text-ivory">NRI clients</strong>,
              corporate office leasing &amp; sales, and homes for rent or sale.
              Tap any listing for clear insights on WhatsApp.
            </p>
          </header>

          <Suspense
            fallback={
              <p className="text-ivory/50">Loading properties…</p>
            }
          >
            <PropertiesExplorer />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
