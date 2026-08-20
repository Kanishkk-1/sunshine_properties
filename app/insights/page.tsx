import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { INSIGHTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights, Market Reports & NRI Guides",
  description:
    "35+ articles on Pune real estate: NRI investing, corporate office leasing, residential rent & sale, RERA, Magarpatta, Kharadi and more — from Sunshine Properties.",
  keywords: [
    "Pune real estate news",
    "NRI property guide India",
    "commercial leasing Pune",
    "residential rent Pune",
    "RERA Maharashtra",
    "Kharadi office market",
  ],
  openGraph: {
    title: "Insights | Sunshine Properties Pune",
    description:
      "Research briefs and guides for NRI buyers, corporate occupiers and residential clients across Pune.",
  },
};

export default function InsightsPage() {
  const [lead, ...rest] = INSIGHTS;

  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs uppercase tracking-widest2 text-gold-300">
              Insights
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold text-ivory sm:text-5xl">
              Market reports, NRI playbooks &amp; research
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-ivory/65">
              Guides for NRI clients, corporate office leasing &amp; sales, and
              residential rent/sale across Pune — written to help you decide
              with clear insights.
            </p>
          </div>

          {/* Lead article */}
          <Reveal>
            <Link
              href={`/insights/${lead.slug}`}
              className="group grid gap-8 overflow-hidden rounded-3xl bg-charcoal-800 md:grid-cols-2"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={lead.image}
                  alt={lead.title}
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8">
                <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-gold-300">
                  {lead.category} · {lead.readMins} min read
                </div>
                <h2 className="mt-3 font-serif text-3xl text-ivory">
                  {lead.title}
                </h2>
                <p className="mt-3 text-ivory/60">{lead.excerpt}</p>
                <span className="mt-5 text-sm font-semibold text-gold-300">
                  Read the report →
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-8 grid gap-6 pb-8 md:grid-cols-3">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08}>
                <Link
                  href={`/insights/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-charcoal-800"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-xs uppercase tracking-wide text-gold-300">
                      {a.category} · {a.readMins} min
                    </div>
                    <h3 className="mt-2 font-serif text-xl text-ivory">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm text-ivory/55">{a.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
