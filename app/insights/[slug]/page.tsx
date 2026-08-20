import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { INSIGHTS, getInsight } from "@/lib/content";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return { title: "Insight not found" };
  return {
    title: a.title,
    description: a.excerpt,
    keywords: [a.category, "Pune real estate", "Sunshine Properties", "NRI"],
    openGraph: { title: a.title, description: a.excerpt, images: [a.image] },
    alternates: { canonical: `/insights/${a.slug}` },
  };
}

export default async function InsightArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();

  const more = INSIGHTS.filter((i) => i.slug !== a.slug).slice(0, 2);
  const dateLabel = new Date(a.date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.excerpt,
            image: [a.image],
            datePublished: a.date,
            author: { "@type": "Organization", name: "Sunshine Properties" },
            publisher: {
              "@type": "Organization",
              name: "Sunshine Properties",
              address: "Kalyani Nagar, Pune",
            },
            mainEntityOfPage: `https://www.sprcaltys.com/insights/${a.slug}`,
          }),
        }}
      />
      <Navbar />
      <main className="pt-28">
        <article className="mx-auto max-w-3xl px-6">
          <Link href="/insights" className="text-sm text-ivory/50 hover:text-ivory">
            ← All insights
          </Link>
          <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-wide text-gold-300">
            {a.category} · {a.readMins} min read · {dateLabel}
          </div>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl">
            {a.title}
          </h1>
          <p className="mt-4 text-xl text-ivory/70">{a.excerpt}</p>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl">
            <Image
              src={a.image}
              alt={a.title}
              fill
              priority
              sizes="768px"
              className="object-cover"
            />
          </div>

          <div className="prose-invert mt-10 space-y-6">
            {a.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-ivory/85 sm:text-xl">
                {p}
              </p>
            ))}
          </div>

          <div className="my-14 rounded-3xl glass-strong p-8 text-center">
            <h2 className="font-serif text-2xl font-bold text-ivory">
              Need clear insights on a Pune property?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-base text-ivory/60">
              Browse commercial buildings or WhatsApp Sanjay for residential
              rent/sale and NRI advisory across Pune.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/properties"
                className="inline-block rounded-full bg-gold-sheen px-7 py-3 text-sm font-bold text-charcoal-950"
              >
                View properties
              </Link>
              <Link
                href="/contact"
                className="inline-block rounded-full border border-gold-400/30 px-7 py-3 text-sm font-bold text-ivory"
              >
                Contact us
              </Link>
            </div>
          </div>
        </article>

        {/* More */}
        <div className="mx-auto max-w-5xl px-6 pb-8">
          <h3 className="mb-6 font-serif text-2xl text-ivory">Keep reading</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {more.map((m) => (
              <Link
                key={m.slug}
                href={`/insights/${m.slug}`}
                className="group flex gap-4 overflow-hidden rounded-2xl bg-charcoal-800 p-3"
              >
                <div className="relative h-20 w-24 flex-none overflow-hidden rounded-xl">
                  <Image src={m.image} alt={m.title} fill sizes="96px" className="object-cover" />
                </div>
                <div className="py-1">
                  <div className="text-[11px] uppercase tracking-wide text-gold-300">
                    {m.category}
                  </div>
                  <div className="mt-1 font-serif text-ivory group-hover:text-gold-200">
                    {m.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
