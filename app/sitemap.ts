import type { MetadataRoute } from "next";
import { INSIGHTS } from "@/lib/content";
import { BUILDINGS } from "@/lib/buildings";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sprcaltys.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/properties",
    "/insights",
    "/contact",
    "/team",
    "/compare",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/properties" || path === "/insights" ? 0.9 : 0.7,
  }));

  const insights = INSIGHTS.map((a) => ({
    url: `${BASE}/insights/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Buildings are WhatsApp CTAs, not separate routes — still list properties hub
  void BUILDINGS;

  return [...staticRoutes, ...insights];
}
