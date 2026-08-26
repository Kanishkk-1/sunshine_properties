"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TenantMarquee from "@/components/TenantMarquee";
import ServicesStrip from "@/components/ServicesStrip";
import MapSection from "@/components/MapSection";
import CinematicJourney from "@/components/CinematicJourney";
import BuildingsDirectory from "@/components/BuildingsDirectory";
import InvestmentHighlights from "@/components/InvestmentHighlights";
import TrackRecord from "@/components/TrackRecord";
import OwnerSection from "@/components/OwnerSection";
import Testimonials from "@/components/Testimonials";
import NRISection from "@/components/NRISection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeZone, setActiveZone] = useState<string | null>(null);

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
        <ServicesStrip />
        <MapSection onZoneSelect={handleZoneSelect} />
        <CinematicJourney />
        <BuildingsDirectory activeZone={activeZone} onZoneChange={setActiveZone} />
        <InvestmentHighlights />
        <TrackRecord />
        <OwnerSection />
        <Testimonials />
        <NRISection />
      </main>
      <Footer />
    </>
  );
}
