import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import WhatsAppContactForm from "@/components/WhatsAppContactForm";
import SocialLinks from "@/components/SocialLinks";
import { FIRM, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact | Sunshine Properties",
  description:
    "Visit Sunshine Properties at Hermes Paras Society, Kalyani Nagar, Pune — or WhatsApp Sanjay for clear insights on commercial spaces.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest2 text-gold-300">
              Contact
            </span>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-ivory sm:text-5xl">
              Talk to us for
              <span className="text-gold-gradient"> clear insights.</span>
            </h1>
            <p className="mt-4 text-ivory/60">
              Availability, pricing and photos are shared personally — so you
              always get current information on the buildings we cover across
              East Pune.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="space-y-8">
                <div className="rounded-3xl border border-gold-400/15 bg-charcoal-900 p-8">
                  <h2 className="font-serif text-2xl font-bold text-ivory">
                    Office
                  </h2>
                  <div className="mt-4 space-y-1 text-sm leading-relaxed text-ivory/70">
                    {FIRM.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                    <div className="pt-2 text-ivory/45">{FIRM.landmark}</div>
                  </div>
                  <div className="mt-6 space-y-3 text-sm">
                    <a
                      href={`tel:+${FIRM.phoneE164}`}
                      className="block font-semibold text-gold-300 hover:text-gold-200"
                    >
                      {FIRM.phoneDisplay}
                    </a>
                    <a
                      href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      WhatsApp now
                    </a>
                    <a
                      href={FIRM.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-ivory/55 underline-offset-2 hover:text-ivory hover:underline"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                  <div className="mt-6 border-t border-gold-400/10 pt-5">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-300/70">
                      Follow us
                    </span>
                    <SocialLinks className="mt-3" />
                  </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-gold-400/15">
                  <iframe
                    title="Sunshine Properties office map"
                    src={FIRM.mapsEmbedUrl}
                    className="h-72 w-full grayscale-[30%] contrast-125"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl glass-strong p-8 lg:p-10">
                <h2 className="font-serif text-2xl font-bold text-ivory">
                  Send an enquiry
                </h2>
                <p className="mt-2 text-sm text-ivory/55">
                  Fill in your details — we open WhatsApp with a ready message
                  for Sanjay.
                </p>
                <div className="mt-6">
                  <WhatsAppContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
