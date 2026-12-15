import type { Metadata } from "next";
import { Montserrat, Bebas_Neue, Inter } from "next/font/google";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = "The Carrillo Agency | Mortgage Protection in San Antonio, Texas";
const defaultDescription = "Independent life insurance brokerage in San Antonio, Texas. Mortgage protection, final expense, and life insurance guidance from Pio Carrillo. Pricing and coverage are subject to approval by the carrier.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { absolute: defaultTitle },
  description: defaultDescription,
  applicationName: siteConfig.name,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    url: siteConfig.url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "The Carrillo Agency — mortgage protection in San Antonio, Texas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/icon-192.png?v=carrillo", type: "image/png", sizes: "192x192" }],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${bebasNeue.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
