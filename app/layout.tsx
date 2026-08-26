import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sprcaltys.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default:
      "Sunshine Properties Pune | NRI · Commercial Offices · Residential",
    template: "%s | Sunshine Properties Pune",
  },
  description:
    "Sunshine Properties specialises in NRI clients across Pune, corporate office leasing & sales all over Pune, and residential rent & sale citywide. 18 years · Kalyani Nagar.",
  keywords: [
    "Sunshine Properties Pune",
    "NRI property consultant Pune",
    "NRI real estate Pune",
    "corporate office lease Pune",
    "commercial property sale Pune",
    "office for rent Kharadi",
    "Magarpatta commercial",
    "residential rent Pune",
    "flat for sale Pune",
    "Kalyani Nagar property consultant",
    "Viman Nagar office",
    "Koregaon Park commercial",
    "buy sell lease property Pune",
    "rental and resale Pune",
    "new booking pre-launch Pune",
  ],
  authors: [{ name: "Sunshine Properties" }],
  creator: "Sunshine Properties",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE,
    siteName: "Sunshine Properties",
    title: "Sunshine Properties Pune | NRI · Commercial · Residential",
    description:
      "NRI specialists. Corporate offices (leasing & sales) and residential rent/sale — all over Pune.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunshine Properties Pune",
    description:
      "NRI · Corporate commercial leasing & sales · Residential rent/sale — all over Pune.",
  },
  alternates: {
    canonical: SITE,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="grain font-sans antialiased">
        <JsonLd />
        <CustomCursor />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
