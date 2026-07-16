"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TenantMarquee from "@/components/TenantMarquee";
import MapSection from "@/components/MapSection";
import CinematicJourney from "@/components/CinematicJourney";
import ResidencesSection from "@/components/ResidencesSection";
import InvestmentHighlights from "@/components/InvestmentHighlights";
import TrackRecord from "@/components/TrackRecord";
import Testimonials from "@/components/Testimonials";
import NRISection from "@/components/NRISection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeZone, setActiveZone] = useState<string | null>(null);

  // Map click -> filter residences + fly the page down to them.
  const handleZoneSelect = useCallback((zoneId: string) => {
    setActiveZone(zoneId);
    requestAnimationFrame(() => {
      document
        .getElementById("portfolio")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TenantMarquee />
        <MapSection onZoneSelect={handleZoneSelect} />
        <CinematicJourney />
        <ResidencesSection activeZone={activeZone} onZoneChange={setActiveZone} />
        <InvestmentHighlights />
        <TrackRecord />
        <Testimonials />
        <NRISection />
      </main>
      <Footer />
    </>
  );
}
