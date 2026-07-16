import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Providers from "@/components/Providers";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunshine Commercial | East Pune Offices, Retail & Warehousing",
  description:
    "A cinematic, investor-first way to lease or buy premium commercial spaces across East Pune: Grade A offices, high-street retail, mall units and warehousing in Kharadi, Viman Nagar, Hadapsar and beyond.",
  keywords: [
    "East Pune commercial property",
    "office space for lease Kharadi",
    "retail shops Viman Nagar",
    "warehouse Wagholi",
    "NRI commercial investment Pune",
  ],
  openGraph: {
    title: "Sunshine Commercial | East Pune Offices, Retail & Warehousing",
    description:
      "Lease or own income-producing commercial spaces across East Pune, with a cinematic, investor-first experience built for NRIs.",
    type: "website",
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
        <CustomCursor />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
