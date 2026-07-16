import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { TEAM, CREDENTIALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "About & Team | Sunshine Commercial",
  description:
    "Meet the Sunshine Commercial team: MahaRERA-registered advisors with two decades in East Pune commercial real estate and a dedicated NRI desk.",
};

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6">
          {/* Intro */}
          <div className="mb-14 max-w-2xl">
            <span className="text-xs uppercase tracking-widest2 text-gold-300">
              About us
            </span>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
              Real people, real registration,
              <span className="text-gold-gradient"> real accountability.</span>
            </h1>
            <p className="mt-4 text-ivory/60">
              Sunshine Commercial is a MahaRERA-registered advisory focused
              entirely on East Pune commercial real estate. We are especially
              proud of the trust NRIs place in us, buying and leasing from across
              the world, sight unseen, with confidence.
            </p>
          </div>

          {/* Credentials band */}
          <Reveal className="mb-16">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-gold-400/10 lg:grid-cols-4">
              {CREDENTIALS.map((c) => (
                <div key={c.label} className="bg-charcoal-900 p-6 text-center">
                  <div className="font-serif text-2xl text-gold-300 sm:text-3xl">
                    {c.value}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wide text-ivory/50">
                    {c.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Team grid */}
          <div className="grid gap-6 pb-8 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-charcoal-800 p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-sheen font-serif text-xl font-bold text-charcoal-950">
                    {m.initials}
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-ivory">{m.name}</h3>
                  <div className="text-sm text-gold-300">{m.role}</div>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/55">
                    {m.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Contact */}
          <Reveal className="my-16">
            <div className="grid items-center gap-10 rounded-3xl glass-strong p-8 lg:grid-cols-2 lg:p-12">
              <div>
                <h2 className="font-serif text-3xl text-ivory">
                  Talk to the NRI desk
                </h2>
                <p className="mt-3 text-ivory/60">
                  Tell us what you&apos;re looking for and your timezone. Aisha
                  and the team will reach out at a time that suits you, never at
                  2am your time.
                </p>
                <div className="mt-6 space-y-2 text-sm text-ivory/70">
                  <div>📞 +91 20 1234 5678</div>
                  <div>✉️ care@sunshineproperties.in</div>
                  <div>📍 Kharadi, Pune 411014</div>
                  <div className="text-ivory/40">MahaRERA: A52100012345</div>
                </div>
              </div>
              <EnquiryForm source="team-page" cta="Request a callback" />
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
