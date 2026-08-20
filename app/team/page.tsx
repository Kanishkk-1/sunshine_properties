import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WhatsAppContactForm from "@/components/WhatsAppContactForm";
import { FIRM, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";
import { BUILDINGS } from "@/lib/buildings";
import { CREDENTIALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "About | Sunshine Properties",
  description:
    "Sunshine Properties — Sanjay, 18 years in residential & commercial across East Pune. Office at Hermes Paras Society, Kalyani Nagar.",
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 grid items-center gap-10 lg:grid-cols-[260px_1fr]">
            <div className="relative mx-auto aspect-[4/5] w-52 overflow-hidden rounded-3xl border border-gold-400/20 lg:mx-0 lg:w-full">
              <Image
                src={FIRM.ownerImage}
                alt={FIRM.owner}
                fill
                sizes="260px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
                About us
              </span>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl">
                {FIRM.name}
                <span className="text-gold-gradient"> · East Pune.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-ivory/65">
                Led by {FIRM.owner} — {FIRM.experienceYears} years advising on
                residential and commercial property across Pune. We specialise
                in <strong className="text-ivory">NRI clients</strong>,{" "}
                <strong className="text-ivory">
                  corporate office leasing &amp; sales
                </strong>{" "}
                all over Pune, and residential rent / sale citywide. Clear
                insights on {BUILDINGS.length}+ commercial buildings on request.
              </p>
            </div>
          </div>

          <Reveal className="mb-16">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-gold-400/10 lg:grid-cols-4">
              {CREDENTIALS.map((c) => (
                <div key={c.label} className="bg-charcoal-900 p-6 text-center">
                  <div className="font-serif text-2xl font-bold text-gold-300 sm:text-3xl">
                    {c.value}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-ivory/50">
                    {c.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="my-16">
            <div className="grid items-center gap-10 rounded-3xl glass-strong p-8 lg:grid-cols-2 lg:p-12">
              <div>
                <h2 className="font-serif text-3xl font-bold text-ivory">
                  Talk to {FIRM.owner}
                </h2>
                <p className="mt-3 text-ivory/60">
                  Tell us the building or area you&apos;re looking at. We reply
                  on WhatsApp with clear, current insights.
                </p>
                <div className="mt-6 space-y-2 text-sm text-ivory/70">
                  <div className="font-semibold">{FIRM.phoneDisplay}</div>
                  <div className="max-w-sm leading-relaxed">
                    {FIRM.addressLines.join(", ")}
                  </div>
                  <a
                    href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex pt-2 font-bold text-[#25D366]"
                  >
                    WhatsApp now →
                  </a>
                </div>
              </div>
              <WhatsAppContactForm cta="Continue on WhatsApp" />
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
